# Project State — `naba-birthday-v2`

- **Updated:** 2026-12-30
- **Live URL:** `https://akade364-glitch.github.io/naba-birthday-v2/` (isolated Stage 6 game: `game.html`)
- **Scope:** Main site **Stages 1–5** redesigned in warm **Semi-Realistic Painterly (`Storybook Keepsake`)** style; **Stage 6** isolated into standalone `game.html` + `game.js` (not linked from `index.html`).
- **Kitten Rig Status:** Upgraded standard 7-pose kitten (`translate3d`, `dt`, `safeZones`, side-anchored speech bubble on Stages 3–4, `applyLanguage()` speech re-translation, locked `idle` keepsake, real `earshot` SFX). Pending user decision on final 2.5D vs 3D cat format.
- **Done & Verified:**
  - `styles.css`: zero Tailwind CDN, logical RTL CSS, `#room-bg-layer` behind `#fx-canvas` (zero balloon/confetti obstruction over text), dynamic `#room-candle-glow`/`#room-dim-veil` on `.candles-out`, native `<dialog>`, `:focus-visible`, `prefers-reduced-motion`, fixed `z-index: 95` `#toast-banner`, vertical centered `.intro-content`, generous Kurdish/Arabic line-height.
  - `audio-engine.js`: Web Audio `GainNode` + `DynamicsCompressorNode` limiter (iOS Safari safe), `trackToken` race guard, global mute, `visibilitychange`, `earshot` cat buffers + positive-phase purr fallback.
  - Audio files normalized to `-16 LUFS` (`warm_ambient`: `-15.04`, `birthday_joy`: `-15.60`, `kurdish_pus_u_pelas` upgraded from HQ Drive `128 kbps`: `-16.05`, `english_sweater_weather`: `-16.11`), all true peaks `<= -1.67 dBTP`, silence trimmed.
  - Images: 13 original assets converted to WebP (`51.0%` smaller) + 3 museum-grade watercolor props (`envelope.webp`, `gift_box.webp`, `joy_jar.webp`).
  - `index.html` / `app.js`: Stages 1–5 only (zero Stage 6 references), inline SVG tulip favicon (0 console 404s), strict `ckb` Unicode, unified digits, 0 `✨` spam, `allTulipsShown` persistence, painterly keepsake PNG verified visually.
  - `game.html` / `game.js`: Isolated 6-step game with all 39+ strings translated (`ar`/`ckb`/`en`), dynamic `mixState`, selected balloon theme lookup, unique SVG clone IDs, and `DPR`+`dt` butterfly field.
  - Local mobile QA (`390×844`): verified visually across all Stages 1–5, all 3 languages (`ar`/`ckb`/`en`), keepsake PNG, and standalone `game.html`.
- **Remaining:** Real iOS Safari speaker/mic hardware untested in Linux sandbox; ~25h before `2027-01-01` target.
