# Izaz Haque — Dual-Mode Portfolio & Interactive Resume

Ultra-fast, zero-cost personal portfolio unifying **Android Security & AI Automation Leadership** and **Creative Engineering (Procedural 3D Shorts, Pipelines & Games)**.

- **Live entry links:**
  - Security & Leadership (default): `https://devizzi.github.io/IZAZ/?mode=security`
  - Creative Lab (Reels & Games): `https://devizzi.github.io/IZAZ/?mode=creative`
  - Unified View: `https://devizzi.github.io/IZAZ/?mode=all`

## Quick Customization (`src/data/portfolioData.ts`)

1. **Profile Portrait:** Place your portrait at `public/avatar.jpg` (automatically falls back to the stylized `IH` monogram when absent).
2. **Resume PDF:** Place your resume at `public/Izaz_Haque_Resume.pdf` and set `siteConfig.resume.enabled = true`.
3. **YouTube Shorts:** Replace `youtubeId: null` under `shortsChannels.fiblets` and `shortsChannels.kisse` with each 11-character YouTube Short ID. Lite embeds only mount `<iframe>` on click.
4. **Playable Web Games:** Set `liveUrl` and `isPlayable: true` on any game entry to activate the full-screen **"Play Now"** modal overlay (with "Open in New Tab" fallback).
5. **Social Handles:** Verify `siteConfig.links` (LinkedIn, Medium, YouTube Fiblets, YouTube Kisse).

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Free GitHub Pages Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, building the static bundle and deploying automatically via GitHub Pages.
