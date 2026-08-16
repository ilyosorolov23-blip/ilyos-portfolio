# Ilyos O'ralov — Portfolio

LLM/AI engineer portfolio. React 19 + Vite + Tailwind CSS + Framer Motion + Lucide icons.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

Deploy `dist/` to Vercel, Netlify, or GitHub Pages — it's a static SPA.

## Content

- `src/components/Hero.jsx` — terminal-style typed intro, headline, resume/contact links
- `src/components/About.jsx` — overview + three pillars
- `src/components/Skills.jsx` — bento-style skills matrix
- `src/components/Projects.jsx` — 6 real project write-ups with metrics
- `src/components/Experience.jsx` — role + achievements
- `src/components/Contact.jsx` — contact cards + mailto form

Resume PDF lives at `public/Ilyos_Oralov_CV.pdf` (linked from the Hero's
"resume.pdf" button) — swap in an updated export any time under the same
filename, or update the `href` in `Hero.jsx`.

Every project GitHub link currently points to the profile
(`github.com/ilyosorolov23-blip`) since individual repo URLs weren't
provided — update `Projects.jsx` with direct repo links once they're public.

## Fix log (2026-08-16)

The initial version imported icons from `lucide-react`, pinned at a version
I couldn't verify against — if that package's export names didn't match what
the code expected, React would throw on render and the whole tree would
unmount, leaving a blank white page with no error shown. Fixed by:

- Removing the `lucide-react` dependency entirely and replacing it with
  `src/components/icons.jsx` — small hand-written inline SVG icons, so
  there's no external icon-package version to go wrong.
- Adding `src/ErrorBoundary.jsx`, wrapping the app in `main.jsx`. If
  anything does throw during render now, you'll see the actual error
  message on screen instead of a blank page.
- Fixing a StrictMode double-invoke bug in the Hero's typing-effect hook
  (harmless, but worth cleaning up).

If you still see a blank page after `npm install && npm run dev`, it will
now show a red error screen with the message instead — send me that text
and I can fix the actual cause directly.
