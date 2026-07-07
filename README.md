# ThePath

Educational institute discovery platform. React + Vite + Tailwind frontend,
deployed on Vercel as a static site with one serverless API route for the
AI Counselor feature.

## Local development

```bash
npm install
npm run dev
```

The AI Counselor chat will work locally too, but only if `GEMINI_API_KEY`
is set — see below. Without it, the chat falls back to a canned response.

## Deploying / updating on Vercel

1. Replace the contents of your existing repo folder (keep the `.git` folder)
   with these files.
2. In the Vercel project dashboard: **Settings → Environment Variables**,
   add:
   - `GEMINI_API_KEY` = your Gemini API key
     (get one at https://aistudio.google.com/apikey)
3. Commit and push:
   ```bash
   git add .
   git commit -m "Deploy ThePath app"
   git push
   ```
4. Vercel will auto-detect this as a Vite project and automatically deploy
   `api/ai/chat.ts` as a serverless function — no extra config needed.

If you don't set `GEMINI_API_KEY`, the site still works fully — the AI
Counselor just replies with a fixed fallback message instead of a live
Gemini response.
