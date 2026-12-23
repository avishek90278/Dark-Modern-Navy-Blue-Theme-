# Avishek Sarkar — Minimal Scroll-Cinema Portfolio

A minimal, high-contrast Next.js 15 portfolio built around a smooth 240-frame scroll-scrubbed portrait canvas sequence starting at frame `001`, tuned for instant opening and zero-config Vercel deployment.

## Architecture

- **Ultra-light JS bundle** — Zero heavy animation libraries; damped `requestAnimationFrame` inertia with sub-frame alpha cross-blending renders 240 `1280×720` WebP frames (`4.1 MB` total, down from ~80 MB raw JPEGs).
- **3-Phase Progressive Loader** — Frame `001` paints immediately, keyframes fill in first for instant scrubbing, and the remaining frames stream seamlessly in the background.
- **Minimal Editorial Layout** — Calm single-column expandable Works index, Bangladesh Navy / NIT / DevsAround credentials ledger, motto, and direct contact.

## Development & Deploy

```bash
npm install
npm run dev
npm run lint
npm run build
```

Push to `main` on GitHub and deploy directly on **Vercel** (`vercel.json` configures Next.js preset, 1-year immutable frame caching, and security headers).
