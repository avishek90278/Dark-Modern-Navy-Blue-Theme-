# Avishek Sarkar — Portfolio & Signal Lab

Interactive 2027 edition of Avishek Sarkar's portfolio — combining Bangladesh Coast Guard marine electrical engineering with full-stack web development, AI automation, and playable creative experiments.

## Stack

- **Next.js 15 (App Router)** + **React 19** + **TypeScript**
- **Vanilla CSS Design System** (`src/app/globals.css`) with 3 curated lighting modes:
  - **Abyssal Navy** (default dark maritime theme)
  - **Chartroom Daylight** (warm editorial paper light mode)
  - **Bridge Night-Vision** (low-light watch red/amber mode)
- **WebGL Bathymetric Shader** (`OceanCanvas.tsx`) with click ripples and Canvas2D fallback
- **Framer Motion** spring transitions & scroll-linked reveals
- **Web Audio API Synthesizer** (`src/lib/sound.ts`, opt-in toggle)

## Interactive Features

- **The Signal Lab** (`#lab`):
  - **Power Bus Simulator** — Toggle shipboard breakers (`BUS-00` through `CB-05`); cutting Main Generator triggers a global *Dark Ship* auxiliary battery state.
  - **Sonar Radar Sweep** — Click anywhere on the rotating phosphor dial to transmit acoustic pings and open project case studies.
  - **Pixel Studio** — Draw light ribbons with symmetry (`1×`, `2×`, `4×`), switch palettes, and export your artwork as PNG.
  - **`avi://shell` Terminal** — Run commands (`help`, `whoami`, `projects`, `open examlense`, `theme daylight`, `ship`, `ping`, `blackout`, `copy`).
- **Command Palette (`⌘K` / `Ctrl+K`)** — Jump anywhere, launch lab experiments, toggle lighting modes, or mute audio.
- **Filterable Selected Works** — Custom glass renders with slide-over Case Study drawers.

## Development & Vercel Deployment

```bash
npm install
npm run dev      # Local development server
npm run lint     # TypeScript strict check
npm run build    # Production build
```

Push to GitHub and import into **Vercel** — zero extra configuration required. The original static HTML/CSS/JS version remains preserved in git history.
