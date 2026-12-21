/**
 * App knowledge for the Vidora Helper chat agent.
 * Each entry is one topic. The scoring function picks the best match,
 * so the helper gives a useful answer even with no API key.
 */

export const TOPICS = [
  {
    id: 'what',
    keywords: ['what is', 'what can', 'about', 'vidora', 'overview', 'intro', 'features', 'what does'],
    answer:
      'Exclusively AI Vidora is a free AI video studio for Android, iOS and the web. It turns text, a photo or a short clip into a video. You can also split a story idea into three scenes.\n\n- **Text to Video** — type a scene.\n- **Photo to Video** — make one photo move.\n- **Restyle Video** — give a clip a new look.\n- **Script to Scenes** — split an idea into three shots.\n- **Library** — keep, save and share your clips.\n\nThere is no card and no paid key. It uses the open LTX-Video Fast model on a public Hugging Face Space.',
  },
  {
    id: 'free',
    keywords: ['free', 'cost', 'price', 'pay', 'money', 'credits', 'credit card', 'subscription', 'trial', 'paywall', 'really free'],
    answer:
      'Yes, it is free. There is no card, no credit and no paywall. Renders use free GPU time on a public open model (`Lightricks/ltx-video-distilled`).\n\nThe real limits:\n- Short clips are 2–5 seconds. Long clips are 10, 15, 20, 45 or 60 seconds, built from short parts.\n- The shared queue is often busy, so a clip can take 1–4 minutes.\n- The model itself makes silent video. You can add music and a voice-over in the app.\n\nYou can add your own free Hugging Face read token as `HF_TOKEN` on the server for more daily quota. The app works without it.',
  },
  {
    id: 'sound',
    keywords: ['sound', 'audio', 'music', 'voice', 'voice over', 'voiceover', 'speak', 'spoken', 'volume', 'mute', 'silent', 'no sound', 'hindi', 'language', 'narrator'],
    answer:
      'You can add sound on the Create screen. Scroll to **Sound**:\n\n- **Background music:** Calm, Warm, Cinematic or none.\n- **Voice-over:** turn it on, then type what the voice should say. Tap **Use my prompt as the script** to reuse your idea.\n- **Language:** Hindi, English, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Urdu, Spanish, French, German, Portuguese, Indonesian or Arabic.\n- **Voice model:** Standard voice is free and needs no key. Natural voice needs an ElevenLabs key on the server.\n- **Volume:** separate sliders for music and voice, in steps of 5%.\n\nThe server adds the sound to the video file, so a saved clip keeps it. When you watch a clip you can also change its volume or mute it.',
  },
  {
    id: 'signin',
    keywords: ['sign in', 'sign up', 'signin', 'login', 'log in', 'account', 'otp', 'code', 'whatsapp', 'mobile number', 'phone number', 'verify', 'register', 'signup', 'country code'],
    answer:
      'Sign-in uses a mobile number and a WhatsApp code:\n\n1. Open the app. The login page asks for a country code and a mobile number.\n2. Type a 10-digit number. It cannot start with 0 or use the same digit 10 times.\n3. Tap **Send code**. A 6-digit code goes to that number on WhatsApp. The number must be on WhatsApp.\n4. Type all six digits. **Verify and sign in** turns on.\n5. **Resend code** unlocks after 25 seconds.\n\nEmail sign-in is not available. If the server has no Twilio keys, preview mode shows the test code on screen so you can test the flow.',
  },
  {
    id: 'otp-missing',
    keywords: ['did not arrive', "didn't arrive", 'no code', 'not receiving', 'otp problem', 'code wrong', 'wrong code', 'expired', 'resend', 'whatsapp problem'],
    answer:
      'If the code does not arrive:\n\n1. Check the country code and all 10 digits.\n2. Make sure that exact number has WhatsApp. Codes go to the WhatsApp chat, not by SMS.\n3. Wait for the **Resend code** button (25 seconds), then try again.\n4. Close and open the app, then ask for a new code.\n\nIf the number has no WhatsApp, the app asks you to enter a different number. In preview mode (no server keys), the test code appears on the login screen.',
  },
  {
    id: 'start',
    keywords: ['how to', 'start', 'begin', 'first clip', 'guide', 'steps', 'make a', 'create a', 'make my first'],
    answer:
      'To make your first clip:\n\n1. Sign in with your mobile number and the WhatsApp code.\n2. On Home, tap a mode card: Text, Photo, Restyle or Storyboard.\n3. Write your idea in the prompt box. Tap **Surprise me** for an example.\n4. Choose a **look**, a **shape** and a **length**.\n5. Tap **Create clip** and keep the screen open while it renders.\n6. When it is ready, watch it, then tap **Save** or **Share**.\n\nA short clip usually takes 1–4 minutes in the free queue.',
  },
  {
    id: 'length',
    keywords: ['long clip', 'second clip', 'clip length', 'longer', 'length', 'duration', 'second', 'seconds', 'minute', 'wait', 'slow', 'how much time', 'how long'],
    answer:
      'Clip lengths are 2, 3, 4 or 5 seconds. Long clips are 10, 15, 20, 45 or 60 seconds.\n\n- A short clip often takes **1–4 minutes**.\n- A long clip is made from several 5–7 second parts that the server joins into one file. More parts means more time and more free GPU use.\n- If the queue is very busy, a render may fail or time out. The app then shows a message and a **Try again** button.\n\nKeep the app open while a clip renders.',
  },
  {
    id: 'text',
    keywords: ['text to video', 'prompt', 'write', 'type', 'describe', 'idea', 'words', 'surprise me', 'example'],
    answer:
      'For **Text to Video**:\n\n- Write 3 to 800 characters. Name a subject, an action and a mood.\n- Example: “A tiny paper boat sails across a golden lake at sunrise, gentle ripples, slow camera push in.”\n- Say how the camera moves: “slow push in”, “gentle pan”, “pull back”.\n- Tap **Surprise me** for an idea, or open a **recipe** on Home to start from a ready prompt.\n- Keep one idea per clip. A busy scene gives a messy result.',
  },
  {
    id: 'photo',
    keywords: ['photo', 'image', 'picture', 'jpeg', 'png', 'picture to video', 'upload', 'camera'],
    answer:
      'For **Photo to Video**:\n\n1. Open Create and pick the **Photo** mode.\n2. Tap the photo box and choose one image from your phone or computer. The limit is 10 MB.\n3. Describe the motion, or leave the box empty for gentle natural motion.\n4. Tap **Create clip**.\n\nThe app picks the best shape from your photo: Tall for portraits, Wide for landscapes and Square for square images. Your photo goes to the model only to make the clip.',
  },
  {
    id: 'restyle',
    keywords: ['restyle', 'style', 'anime', 'clay', '3d', 'retro', 'video to video', 'opening frame', 'remix clip', 'change clip'],
    answer:
      'For **Restyle Video**:\n\n1. Pick the **Restyle** mode.\n2. Choose a short clip. The limit is 20 MB and 10 seconds.\n3. The app reads the opening frame of that clip.\n4. Describe the new look, for example anime, claymation, 3D dream or retro film.\n5. Tap **Create clip**.\n\nThe free model cannot run full video-to-video, so the app animates the **opening frame** in the new style. The screen says this before you start.',
  },
  {
    id: 'script',
    keywords: ['script', 'scene', 'storyboard', 'story', 'shots', 'three', 'break', 'split'],
    answer:
      'For **Script to Scenes**:\n\n1. Pick the **Storyboard** mode.\n2. Paste an idea or up to three sentences (at least a few words).\n3. Tap **Break into scenes**. Vidora makes a wide shot, a medium shot and a close-up.\n4. Tap each scene to render it. Each scene is a 2-second text clip.\n5. Finished scenes open in Watch, and all clips stay in Library.\n\nYou can edit the prompt and break it again to get new scenes.',
  },
  {
    id: 'looks',
    keywords: ['look', 'preset', 'style', 'cinematic', 'realistic', 'anime', '3d dream', 'retro film', 'clay', 'recipe'],
    answer:
      'There are six looks:\n\n- **Cinematic** — film still, dramatic light, slow camera.\n- **Realistic** — photoreal, natural light, 35mm lens.\n- **Anime** — hand-drawn style, bright colors.\n- **3D Dream** — playful 3D, soft light.\n- **Retro Film** — 16mm grain, warm nostalgic color.\n- **Clay** — stop-motion claymation.\n\nHome also has three recipes you can remix: **Weightless** (sci-fi), **Midnight Ride** (neon noir) and **Endless Summer** (retro nostalgia).',
  },
  {
    id: 'shape',
    keywords: ['shape', 'aspect', 'ratio', 'size', 'vertical', 'horizontal', 'square', '16:9', '9:16', 'resolution', 'resize'],
    answer:
      'Three shapes:\n\n- **Wide 16:9** — 704 × 384. Good for YouTube and desktop.\n- **Tall 9:16** — 384 × 704. Good for Shorts, Reels and Stories.\n- **Square 1:1** — 512 × 512. Good for feed posts.\n\nPick the shape before you create. For a photo, the app selects the best shape from the photo itself.',
  },
  {
    id: 'save',
    keywords: ['save', 'download', 'photos', 'gallery', 'export', 'keep', 'file', 'where', 'storage'],
    answer:
      'To keep a clip:\n\n- Tap **Save** on the result screen. On a phone, the clip is saved to your photo library. On the web, a download starts.\n- Every clip is also listed in **Library** for your account, with watch, save, share and reuse actions.\n\nRendered files stay on the local video server for **7 days**. Save the clips you want to keep.',
  },
  {
    id: 'share',
    keywords: ['share', 'link', 'send', 'friend', 'copy', 'post', 'social'],
    answer:
      'Tap **Share** on a clip. On a phone the normal share sheet opens. In the browser the app copies the video link to your clipboard.\n\nYou can also open a clip in **Library** and share it from there. Other people need access to the server to open the link.',
  },
  {
    id: 'library',
    keywords: ['library', 'history', 'clips', 'recent', 'delete', 'remove', 'find clip', 'old clip'],
    answer:
      '**Library** keeps the clips for your account. Open it from the bottom bar.\n\n- Tap a clip to watch it.\n- Use the actions to save it, share it or reuse the prompt.\n- The list follows your account, so the same number on another device shows the same clips.\n- Clips stay on the server for 7 days.',
  },
  {
    id: 'account',
    keywords: ['profile', 'name', 'edit details', 'photo profile', 'same account', 'devices', 'browser', 'cookies', 'sync', 'user tab'],
    answer:
      'Your account follows your mobile number:\n\n- Sign in with the same number on the phone and in the browser to see the same name, details and clips.\n- Set your name and photo on the **User** tab with **Edit details**.\n- Each device keeps its own session, so signing out on one device does not sign out the other.\n- On the web, the session is kept in cookies (`eaiv_session` and `eaiv_user`). On a phone, it is kept in app storage.\n- Profile and clip history are saved on the local server in `server/.data/auth.json`.',
  },
  {
    id: 'sound',
    keywords: ['sound', 'audio', 'music', 'voice', 'silent', 'noise', 'speak', 'voiceover'],
    answer:
      'Clips are **silent**. The free model makes video only.\n\nSave the clip, then add music or a voice-over in your own editor. On a phone, most gallery editors can add sound to an MP4.',
  },
  {
    id: 'quality',
    keywords: ['quality', 'blurry', 'bad', 'ugly', 'weird', 'distorted', 'realistic result', 'looks wrong', 'artifact'],
    answer:
      'Quality varies because the shared free GPU model is small and fast. To get better results:\n\n- Use one subject and one clear action.\n- Say how the camera moves.\n- Use a look that matches your scene.\n- Try 2–3 seconds first, then a longer version.\n- Render the same prompt again. The seed changes, so you may get a better clip.',
  },
  {
    id: 'error',
    keywords: ['error', 'fail', 'failed', 'problem', 'not working', 'stuck', 'busy', 'try again', 'offline', 'cannot connect', 'bug'],
    answer:
      'Common fixes:\n\n- **Queue message or failed render** — the free queue is busy. Wait a minute and tap **Try again**.\n- **Server offline** — start the video server with `npm run server`, then reload the app.\n- **Phone cannot reach the server** — set `EXPO_PUBLIC_API_URL=http://YOUR_COMPUTER_IP:8787` in `.env`, allow port 8787 in the firewall, and restart with `npx expo start --clear`.\n- **Photo or video rejected** — the file is too big. Photos must be 10 MB or less, videos 20 MB or less.\n- **Stuck render** — tap **Cancel render**, then start again.',
  },
  {
    id: 'privacy',
    keywords: ['privacy', 'safe', 'data', 'store', 'my data', 'personal', 'delete my', 'permission'],
    answer:
      'Your details and clip history are saved on the app server. Photos and clips you add are sent to the model only to make your video. The session is kept in cookies on the web and in app storage on a phone. Rendered videos stay on the server for 7 days.\n\nDo not add private photos you would not share. The model runs on a public Hugging Face Space.',
  },
  {
    id: 'platforms',
    keywords: ['android', 'ios', 'iphone', 'web', 'browser', 'expo', 'install', 'download app', 'apk', 'device', 'tablet', 'computer'],
    answer:
      'The app runs on Android, iOS and the web from one Expo code base.\n\n- **Phone** — install Expo Go (SDK 57), start the project, then scan the QR code.\n- **Computer** — run `npm run web` or `npm run dev`, then open the printed URL (usually http://localhost:8081).\n- **Android emulator** — the app uses http://10.0.2.2:8787 when no host is set.\n\nThe layout adapts to phones, tablets and desktop screens.',
  },
  {
    id: 'run',
    keywords: ['run', 'setup', 'install', 'npm', 'server', 'env', 'hf_token', 'twilio', 'self host', 'local', 'developer'],
    answer:
      'To run the app yourself:\n\n1. Install Node.js 20 or newer.\n2. Run `npm install`.\n3. Run `npm run server` for the video server on http://127.0.0.1:8787.\n4. Run `npm run web` in a second terminal, or run `npm run dev` for both.\n\nOptional server settings in `.env`:\n- `HF_TOKEN` — your free Hugging Face read token for more GPU quota.\n- `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_VERIFY_SERVICE_SID` — real WhatsApp codes.\n- `EXPO_PUBLIC_API_URL` — the server address for a phone.\n\nWithout Twilio keys, sign-in runs in preview mode and shows the test code.',
  },
  {
    id: 'recipes',
    keywords: ['recipe', 'template', 'weightless', 'midnight ride', 'endless summer', 'remix', 'sample'],
    answer:
      'Home has three recipes. Tap one to open Create with the prompt and look ready:\n\n- **Weightless** — Sci-fi. An astronaut floats above Earth in golden sunrise light.\n- **Midnight Ride** — Neon noir. A motorcycle glides through a rainy neon city.\n- **Endless Summer** — Nostalgia. A vintage convertible on a coastal road in retro film style.\n\nChange the words, then tap **Create clip**.',
  },
  {
    id: 'theme',
    keywords: ['theme', 'dark', 'light', 'settings', 'font', 'appearance'],
    answer:
      'Open **Settings** from the User tab to change the app theme. The app also has an About page that explains how it stays free and shows the video server status.',
  },
  {
    id: 'who',
    keywords: ['who made', 'developer', 'company', 'contact', 'support', 'help me', 'human'],
    answer:
      'Exclusively AI Vidora is a small independent project by Exclusively AI. The app is open for learning and use.\n\nI am an AI helper. I answer from this guide. For account or server problems, check the app About page and the server logs. If you need a person, use the project GitHub page.',
  },
];

const GREETINGS = ['hi', 'hello', 'hey', 'yo', 'good morning', 'good evening', 'namaste', 'salaam'];
const THANKS = ['thanks', 'thank you', 'ok thanks', 'great', 'nice', 'cool', 'perfect'];

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s:?.*_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Score a topic. Longer, specific keywords win over common short ones. */
function scoreTopic(topic, text) {
  let score = 0;
  let longest = 0;
  for (const keyword of topic.keywords) {
    const pattern = new RegExp(`(^|[^a-z0-9])${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
    if (!pattern.test(text)) continue;
    const weight = keyword.includes(' ') ? 5 : 2;
    score += weight;
    longest = Math.max(longest, keyword.length);
  }
  if (text.includes(topic.id)) score += 3;
  return { score, longest };
}

/** Best local answer for a question. Always returns a string. */
export function localAnswer(question) {
  const text = normalize(question);
  if (!text) {
    return 'Ask me anything about Exclusively AI Vidora: sign-in, modes, clip length, saves, sharing, errors or prompt ideas.';
  }
  if (text.split(' ').length <= 4 && GREETINGS.some((word) => text === word || text.startsWith(`${word} `))) {
    return 'Hello! I can help with sign-in, the four modes, clip length, saving and sharing, and common errors. What do you want to make?';
  }
  if (THANKS.some((word) => text.includes(word)) && text.split(' ').length <= 4) {
    return 'You are welcome. Ask me again any time.';
  }

  let best = null;
  let bestScore = 0;
  let bestLongest = 0;
  for (const topic of TOPICS) {
    const { score, longest } = scoreTopic(topic, text);
    if (score > bestScore || (score === bestScore && score > 0 && longest > bestLongest)) {
      best = topic;
      bestScore = score;
      bestLongest = longest;
    }
  }

  if (best && bestScore >= 2) return best.answer;

  // Fallback: no clear match, offer the guide map.
  return (
    'I am not sure about that one. Here is what I know best:\n\n' +
    '- Sign-in with a WhatsApp code\n' +
    '- Text, Photo, Restyle and Script modes\n' +
    '- Clip length, shapes and looks\n' +
    '- Saving, sharing and the Library\n' +
    '- Common errors and the free queue\n\n' +
    'Ask your question in other words, or read the guide sections above.'
  );
}

export const SYSTEM_PROMPT = `You are "Vidora Helper", the friendly support agent on the website of Exclusively AI Vidora, a free AI video generator app for Android, iOS and the web.

Facts you must use:
- Free: no card, no paywall, no paid API key. It uses the open LTX-Video Fast model (Lightricks/ltx-video-distilled) on a public Hugging Face Space with a shared free GPU quota.
- Modes: Text to Video, Photo to Video (10 MB limit), Restyle Video (20 MB and 10 s limit; the app animates the opening frame because the free model has no full video-to-video), Script to Scenes (an idea becomes three shots: wide, medium, close-up).
- Prompt length 3-800 characters. Looks: Cinematic, Realistic, Anime, 3D Dream, Retro Film, Clay. Shapes: Wide 16:9 (704x384), Tall 9:16 (384x704), Square 1:1 (512x512).
- Lengths: 2, 3, 4, 5 seconds, or long clips at 10, 15, 20, 45, 60 seconds made by joining short parts on the server.
- A short clip often takes 1-4 minutes. Clips are silent. Quality varies.
- Sign-in: country code + 10-digit mobile number that is on WhatsApp. A 6-digit code arrives on WhatsApp. Resend unlocks after 25 seconds. Email sign-in is not available. If server keys are missing, preview mode shows the test code.
- Library keeps clips per account. Rendered files stay on the server 7 days. Save puts a copy in the phone photos, Share opens the share sheet or copies the link.
- Same mobile number on phone and browser gives the same account. Each device has its own session.
- Optional HF_TOKEN on the server gives more free daily quota. Optional Twilio keys send real WhatsApp codes.
- Run locally: npm install, npm run server, npm run web.

Rules:
- Answer in simple English, short sentences. Be warm and direct.
- Use short markdown: **bold** and "- " bullets. No long essays. Keep most answers under 130 words.
- Only give steps about this app. If a question is unrelated, say in one line that you only help with Exclusively AI Vidora and offer a related topic.
- Never invent prices, features, limits or links. Never say you can render a video for the user.
- If you are unsure, say so and point to the guide sections on the page.`;

/** Questions we decline to send to a model: keep the site on topic. */
export function isOnTopic(question) {
  const text = normalize(question);
  const words = text.split(' ').filter(Boolean);
  if (words.length > 60) return false;
  const offTopic = ['president', 'election', 'crypto', 'stock', 'medical', 'medicine', 'doctor', 'homework', 'essay', 'code for me', 'write code', 'politics', 'religion'];
  if (offTopic.some((word) => text.includes(word))) return false;
  const domainWords = [
    ...TOPICS.flatMap((topic) => topic.keywords),
    'video', 'app', 'clip', 'prompt', 'account', 'login', 'library', 'mode', 'render', 'queue', 'vidora',
    'website', 'page', 'free', 'photo', 'save', 'share', 'help', 'how', 'why', 'what', 'can', 'is', 'do',
  ];
  return words.some((word) => domainWords.includes(word) || word.length <= 3);
}
