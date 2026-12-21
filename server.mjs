/**
 * Exclusively AI Vidora — guide website server.
 * Serves the static site and a small chat API for the Vidora Helper agent.
 *
 * Chat providers, in order:
 * 1. OpenRouter (if OPENROUTER_API_KEY is set)
 * 2. Pollinations free text API (no key needed, if reachable)
 * 3. Local knowledge base (always works, offline)
 */

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { SYSTEM_PROMPT, isOnTopic, localAnswer } from './lib/knowledge.mjs';

const ROOT = resolve(fileURLToPath(new URL('./public', import.meta.url)));
const portValue = Number(process.env.PORT);
const PORT = Number.isInteger(portValue) && portValue > 0 ? portValue : 3000;
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    ...headers,
  });
  res.end(body);
}

function sendJson(res, status, data) {
  send(res, status, JSON.stringify(data), {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
}

async function readBody(req, limit = 24_000) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error('Body too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/* ---------------- Chat providers ---------------- */

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter((item) => item && (item.role === 'user' || item.role === 'assistant') && typeof item.content === 'string')
    .slice(-8)
    .map((item) => ({ role: item.role, content: item.content.slice(0, 1200) }));
}

async function askOpenRouter(message, history) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 22_000);
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'X-Title': 'Exclusively AI Vidora Guide',
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'openrouter/free',
        temperature: 0.5,
        max_tokens: 420,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...cleanHistory(history),
          { role: 'user', content: message },
        ],
      }),
    });
    if (!response.ok) {
      console.warn('[chat] OpenRouter status', response.status);
      return null;
    }
    const data = await response.json();
    const answer = data?.choices?.[0]?.message?.content;
    return typeof answer === 'string' && answer.trim() ? answer.trim() : null;
  } catch (error) {
    console.warn('[chat] OpenRouter failed:', error.message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function askPollinations(message, history) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);
  try {
    const model = process.env.POLLINATIONS_MODEL || 'openai';
    const response = await fetch('https://text.pollinations.ai/openai', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://exclusively-ai-vidora.example',
      },
      body: JSON.stringify({
        model,
        referrer: 'exclusively-ai-vidora',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...cleanHistory(history),
          { role: 'user', content: message },
        ],
      }),
    });
    if (!response.ok) {
      console.warn('[chat] Pollinations status', response.status);
      return null;
    }
    const data = await response.json();
    const answer = data?.choices?.[0]?.message?.content;
    return typeof answer === 'string' && answer.trim() ? answer.trim() : null;
  } catch (error) {
    console.warn('[chat] Pollinations failed:', error.message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function handleChat(req, res) {
  let payload;
  try {
    payload = JSON.parse(await readBody(req));
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON body.' });
    return;
  }

  const message = String(payload?.message || '').trim().slice(0, 600);
  if (!message) {
    sendJson(res, 400, { error: 'Ask a question about the app.' });
    return;
  }

  if (!isOnTopic(message)) {
    sendJson(res, 200, {
      answer:
        'I only help with Exclusively AI Vidora — the free AI video app. Ask me about sign-in, the four modes, clip length, saving or common errors.',
      source: 'guard',
    });
    return;
  }

  const history = cleanHistory(payload?.history);

  const remote = (await askOpenRouter(message, history)) || (await askPollinations(message, history));
  if (remote) {
    sendJson(res, 200, { answer: remote, source: 'model' });
    return;
  }

  sendJson(res, 200, { answer: localAnswer(message), source: 'guide' });
}

/* ---------------- Static files ---------------- */

async function serveStatic(req, res, pathname) {
  const requested = pathname === '/' ? '/index.html' : pathname;
  const safe = normalize(requested).replace(/^(\.\.[/\\])+/, '');
  const filePath = join(ROOT, safe);

  if (!filePath.startsWith(ROOT)) {
    send(res, 403, 'Forbidden');
    return;
  }

  try {
    const info = await stat(filePath);
    if (info.isDirectory()) {
      send(res, 404, 'Not found');
      return;
    }
    const body = await readFile(filePath);
    const ext = extname(filePath).toLowerCase();
    const cache = ext === '.html' ? 'no-cache' : 'public, max-age=86400';
    send(res, 200, body, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cache });
  } catch {
    // Friendly 404 for a missing page, plain message for a missing asset.
    if (!extname(pathname)) {
      try {
        const html = await readFile(join(ROOT, 'index.html'));
        send(res, 200, html, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' });
        return;
      } catch {
        /* fall through */
      }
    }
    send(res, 404, 'Not found');
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'POST' && url.pathname === '/api/chat') {
    await handleChat(req, res);
    return;
  }
  if (url.pathname === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      model: Boolean(process.env.OPENROUTER_API_KEY) ? 'openrouter' : 'free fallback',
    });
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, 'Method not allowed', { Allow: 'GET, HEAD, POST' });
    return;
  }

  await serveStatic(req, res, decodeURIComponent(url.pathname));
});

server.listen(PORT, HOST, () => {
  const mode = process.env.OPENROUTER_API_KEY ? 'OpenRouter model' : 'free model fallback + guide answers';
  console.log(`Vidora guide site: http://${HOST}:${PORT}`);
  console.log(`Chat agent: ${mode}`);
});
