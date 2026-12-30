# Project State — `naba-birthday-v2`

- **Updated:** 2026-12-30 (V3 — Photorealistic Dreamy Midnight Fantasy)
- **Live URL:** `https://akade364-glitch.github.io/naba-birthday-v2/` (isolated Stage 6 game: `game.html`)
- **Scope:** Main site **Stages 1–5** transformed into **Photorealistic Dreamy Midnight Fantasy** (`#040B1A`→`#0B2246`, silver-blue moonlight `#6EC6FF`/`#DCEEFF`, pinpoint gold `#F2C97D`); **Stage 6** remains strictly isolated in standalone `game.html` + `game.js` (zero links or asset fetches from `index.html`).
- **Kitten Rig Status:** Existing 7-pose kitten (`assets/kitten*.webp`) preserved intact (user has not finalized 2.5D vs 3D cat format) and harmonized to moonlight / warm candlelight (`body.stage3-candles-lit`).
- **Done & Verified (V3):**
  - `assets/`: 7 new photorealistic WebPs (`field_bg.webp` 1080×1920, `room_bg.webp` 1080×1920, `luxury_cake.webp` 640×853 with exactly 5 unlit candles, `envelope.webp`, `joy_jar.webp`, `gift_box.webp`, `tulip_secret.webp`) with zero-halo BFS alpha cutouts and exact Kasa-fitted moon & 5 wick coordinates.
  - `styles.css`: quiet frosted Glassmorphism (`#DCEEFF22` borders), `#field-bg-layer`, `#room-moon-veil` cool shift on `.candles-out`, `@starting-style` dialogs, moonlit cotton vellum `.parchment-card`, `.secret-tulip-btn` organic tilt/glow, `.table-tabpanel`, mobile-safe `.finale-dock`, `.bf-result-overlay`.
  - `painterly-canvas.js`: cover-crop sync, breathing moon corona, drifting nocturnal mist, 3-layer bokeh/fireflies, lantern tulip reflections, translucent glass-silk butterflies, and `renderMidnightKeepsakeCard` (`1080×1440`).
  - `audio-engine.js`: unconditional `muted` sync, same-track re-select guard, `duckMusic` hold, click-free `visibilitychange` resume, `baseRate` pitch param, and `playGlassChime()`.
  - `index.html` / `app.js`: WAI-ARIA `tablist`/`tabpanel` + RTL arrow keys, `fetchpriority="high/low"` (no `loading="lazy"` on hidden fixed images), `hintDialog` close trap fix, hardened mic lifecycle (`dt` `blowAccum`, disconnect, double-click & `visibilitychange` guards), `kAnimTimer` & candle/envelope/jar timer cleanup, `pointercancel` handlers, `#wish-input` Enter key, full `ar`/`ckb`/`en` `a11y` localization, typo & stray `!` fixes.
  - `game.html` / `game.js`: midnight favicon, `.bf-result-overlay`, `'joy'` default track label, balloon cap/cleanup, `needTulips` toast, butterfly canvas resize handler, strict `ckb`/digit/copy audit (0 errors).
- **Remaining:** Real iOS Safari speaker/mic hardware untested in Linux sandbox; ~24–25h before `2027-01-01` target; final cat decision (2.5D vs 3D) pending user choice.
