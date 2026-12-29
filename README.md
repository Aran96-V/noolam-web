# NOOLAM hero (React)

**Just want to look at it?** Open `standalone/index.html` (works straight from the folder).
Rebuild it after editing source: `npm install` then `npm run standalone`.

**Developing:** `npm install` → `npm run dev` (Vite). `npm run build` for production.

three.js is loaded from a CDN `<script>` (r128) in `index.html`; the saree intro falls back to a CSS slide if it can't load.

## Where things are
- `src/config.js` – timings, scroll layout (`SCRUB_VH`, `OVERLAP_VH`), captions, nav, moods
- `src/lib/shaders.js` – silk wave shader (wave strength: `uAmp` in `src/lib/cloth.js`)
- `src/hooks/useSmoothScroll.js` – inertial scrolling (`ease` option = speed, higher = snappier)
- `src/components/Hero.jsx` – pinned hero: video scrub, captions, overlap dimming
- `src/components/Moods.jsx` – the section that slides up over the hero
