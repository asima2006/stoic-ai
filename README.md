# Stoic.ai — An Audience with Marcus Aurelius

**[Live Demo →](https://stoic-ai-mu.vercel.app/)**

---

## What I Built

A chatbot where you speak directly with **Marcus Aurelius** — Roman Emperor, Stoic philosopher, and author of the *Meditations*.

This is not a generic chat wrapper. Every design decision — typography, color, layout, loading states — was made to make the experience feel like a real audience with the Emperor, not a chat app with a personality prompt bolted on.

---

## Why This Topic

I picked Stoic philosophy for three reasons:

1. **Defined knowledge base** — The *Meditations*, Epictetus, Seneca, and Stoic doctrine give the model a clear frame with low hallucination risk.
2. **Universal relevance** — Questions about anger, suffering, purpose, and death are timeless. Any user can walk in with a real question.
3. **Strong UI narrative** — The Roman aesthetic is immediately legible: dark marble, gold, period typography. The design writes itself.

---

## Design Decisions

| Decision | Reasoning |
|---|---|
| Typewriter quote on landing | Sets tone before user even clicks. Makes the first 4 seconds count. |
| Full-screen dark marble on landing | Not a hero section. An entrance. |
| "The Emperor reflects..." loading | Personality in every state, not just happy path. |
| Italic attribution at end of each message | Makes it feel like reading the actual *Meditations*, not a chatbot. |
| Suggested questions as empty state | Guides new users, reduces blank-page paralysis. |
| Error state with Stoic quote | On-brand even when things break — "Confine yourself to the present." |
| IM Fell English + Cinzel fonts | Period-appropriate. Nobody else will use these. Memorable. |
| Grain texture + vignette in CSS | Atmosphere without images. Loads instantly. |

---

## Tech Stack

- **Next.js 14** (App Router)
- **Vercel AI SDK** (`useChat`, streaming)
- **OpenRouter** (OpenAI-compatible API, free-model fallback enabled)
- **Tailwind CSS** + custom CSS variables
- **Google Fonts** — Cinzel, IM Fell English

---

## Setup

```bash
git clone https://github.com/asima2006/stoic-ai
cd stoic-ai
npm install

cp .env.example .env.local
# Add your OPENROUTER_API_KEY

npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Deploy:**
```bash
vercel deploy
# Add OPENROUTER_API_KEY in Vercel → Settings → Environment Variables
```

---

## The Prompt Design

Marcus Aurelius is prompted to:
- Speak from his private journal voice — personal, not lecturing
- Acknowledge his own failures (anger, distraction) — makes him relatable
- Reference specific Books of the Meditations in citations
- Translate modern questions into timeless Stoic wisdom
- Never break character — even for questions about being an AI

---

*Built for the Thinkly Labs SDE Assignment, March 2026.*