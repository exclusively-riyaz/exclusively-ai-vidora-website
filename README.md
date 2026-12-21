# Exclusively AI Vidora — Guide Website

Public guide website for **Exclusively AI Vidora**, the free AI video generator app. It has app screenshots, a full user guide and an AI chat helper.

This is a separate repository from the app. It does not use a framework and needs no build step.

## Run it

```bash
cd website
node server.mjs          # http://127.0.0.1:3000
```

Or with auto-restart while you edit:

```bash
npm run dev
```

Set `PORT` or `HOST` in the environment if you need another address. For a phone on your network, use `HOST=0.0.0.0`.

## Pages

| File | What it is |
| --- | --- |
| `public/index.html` | Single page: hero, features, modes, 6-step guide, screenshot gallery, tips, FAQ |
| `public/styles.css` | Warm cream and orange theme, matches the app. Responsive down to 360 px |
| `public/app.js` | Mobile menu, screenshot lightbox, chat widget |
| `public/assets/screens/` | App screenshots |
| `lib/knowledge.mjs` | App facts for the chat agent |
| `server.mjs` | Static file server + `POST /api/chat` |

## Chat agent

The helper answers any question about the app: sign-in, WhatsApp code, modes, clip length, saving, sharing, errors and prompt ideas.

Provider order:

1. **OpenRouter** — set `OPENROUTER_API_KEY` (and optional `OPENROUTER_MODEL`) in `.env` or the environment.
2. **Pollinations** — free text API, no key. Used when OpenRouter is not set or fails.
3. **Local guide** — `lib/knowledge.mjs` answers from the app facts. Works offline, with no key.

The server keeps keys private. Off-topic questions get a short redirect back to the app.

```bash
curl -X POST http://127.0.0.1:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"How do I sign in?"}'
```

## Update the app facts

When the app changes, edit the `TOPICS` list in `lib/knowledge.mjs` and the page sections in `public/index.html`. To refresh the screenshots, replace the files in `public/assets/screens/` and keep the same names.

## Files

```
server.mjs           static server and chat API
lib/knowledge.mjs    app facts, local answers, model system prompt
public/index.html    the guide page
public/styles.css    styles
public/app.js        page and chat behaviour
public/assets/       logo, recipe art, app screenshots
```
