/* Exclusively AI Vidora — website UI and chat agent */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- Year ---------- */
const yearEl = $('#year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------- Mobile nav ---------- */
const navToggle = $('.nav-toggle');
const siteNav = $('#site-nav');
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('a', siteNav).forEach((link) =>
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }),
  );
}

/* ---------- Lightbox ---------- */
const lightbox = $('#lightbox');
const lightboxImg = $('#lightbox-img');
const lightboxCaption = $('#lightbox-caption');
let lastFocus = null;

function openLightbox(src, caption) {
  if (!lightbox) return;
  lastFocus = document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = caption || 'App screenshot';
  lightboxCaption.textContent = caption || '';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  $('.lightbox-close').focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  lightboxImg.src = '';
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}

$$('.shot-btn').forEach((btn) => {
  btn.addEventListener('click', () => openLightbox(btn.dataset.full, btn.dataset.caption));
});
if (lightbox) {
  $('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

/* ---------- Chat agent ---------- */
const fab = $('#chat-fab');
const panel = $('#chat-panel');
const log = $('#chat-log');
const form = $('#chat-form');
const input = $('#chat-input');
const sendBtn = $('#chat-send');
const suggest = $('#chat-suggest');

const history = [];
let busy = false;
let greeted = false;

function scrollLog() {
  log.scrollTop = log.scrollHeight;
}

function addMessage(text, who) {
  const bubble = document.createElement('div');
  bubble.className = `msg ${who}`;
  bubble.innerHTML = formatAnswer(text);
  log.appendChild(bubble);
  scrollLog();
  return bubble;
}

/** Turn simple markdown from the model into safe HTML. */
function formatAnswer(text) {
  const escape = (s) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const lines = String(text).split(/\n+/).filter((line) => line.trim().length);
  const html = [];
  let list = null;

  for (const raw of lines) {
    const line = raw.trim();
    const item = /^[-*•]\s+(.*)$/.exec(line);
    if (item) {
      if (!list) {
        list = [];
        html.push('<ul>__ITEMS__</ul>');
      }
      list.push(`<li>${inline(escape(item[1]))}</li>`);
      continue;
    }
    list = null;
    html.push(`<p>${inline(escape(line))}</p>`);
  }

  if (list) {
    const last = html.lastIndexOf('<ul>__ITEMS__</ul>');
    if (last >= 0) html[last] = `<ul>${list.join('')}</ul>`;
  }
  return html.join('') || '<p></p>';
}

function inline(text) {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`(.+?)`/g, '<code>$1</code>');
}

function showTyping() {
  const bubble = document.createElement('div');
  bubble.className = 'msg bot typing';
  bubble.innerHTML = '<span></span><span></span><span></span>';
  log.appendChild(bubble);
  scrollLog();
  return bubble;
}

function openChat(prefill) {
  panel.hidden = false;
  fab.setAttribute('aria-expanded', 'true');
  fab.style.display = 'none';
  document.body.style.overflow = '';
  if (!greeted) {
    greeted = true;
    addMessage(
      'Hi! I am the Vidora helper. Ask me about sign-in, modes, clip length, saving clips, sharing, errors or prompt ideas.',
      'bot',
    );
  }
  setTimeout(() => input.focus(), 60);
  if (prefill) {
    input.value = prefill;
    form.requestSubmit();
  }
}

function closeChat() {
  panel.hidden = true;
  fab.setAttribute('aria-expanded', 'false');
  fab.style.display = '';
  fab.focus();
}

fab.addEventListener('click', () => openChat());
$('.chat-close').addEventListener('click', closeChat);
$$('[data-open-chat]').forEach((btn) =>
  btn.addEventListener('click', () => openChat(btn.dataset.question || '')),
);
$$('#chat-suggest button').forEach((btn) =>
  btn.addEventListener('click', () => {
    input.value = btn.textContent.trim();
    form.requestSubmit();
  }),
);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLightbox();
    if (!panel.hidden) closeChat();
  }
  // Cmd/Ctrl+K opens the helper
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openChat();
  }
});

input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
});
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

async function askAgent(question) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: question,
      history: history.slice(-10),
    }),
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  const data = await response.json();
  return { answer: String(data.answer || '').trim(), source: data.source || 'local' };
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question || busy) return;

  busy = true;
  sendBtn.disabled = true;
  input.value = '';
  input.style.height = 'auto';
  addMessage(question, 'user');
  if (suggest) suggest.style.display = 'none';
  history.push({ role: 'user', content: question });

  const typing = showTyping();
  try {
    const result = await askAgent(question);
    typing.remove();
    const answer = result.answer || 'Sorry, I did not catch that. Please ask again in other words.';
    addMessage(answer, 'bot');
    history.push({ role: 'assistant', content: answer });
  } catch {
    typing.remove();
    const fallback =
      'I cannot reach the helper right now. Check that the website server is running, or look in the guide above: sign-in, modes, how to use, screenshots and FAQ.';
    addMessage(fallback, 'bot');
    history.push({ role: 'assistant', content: fallback });
  } finally {
    busy = false;
    sendBtn.disabled = false;
    input.focus();
  }
});
