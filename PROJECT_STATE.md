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

---

## Phase 1 — Silent 3D Living World Sandbox (Complete & Live)

- **Updated:** 2026-12-31
- **Live Sandbox URL:** `https://akade364-glitch.github.io/naba-birthday-v2/world-sandbox.html` (V3 `index.html` and isolated `game.html` remain completely untouched).
- **Stack:** `Three.js r188` (`AgXToneMapping`, `PCFShadowMap`, `HalfFloat` MSAA `EffectComposer` + `UnrealBloomPass` + `OutputPass`), real `Poly Haven CC0` 1K PBR textures (`walnut`, `stone`, neutralized `velvet` albedo) + `aarfontein_night_1k.hdr` IBL (`RoomEnvironment` Frame-0 fallback), custom GLSL shaders (sky dome with 3-layer stars & tight lunar Mie halo, candle flames, drifting mist, moonlit pond ripples, touch-reactive GPU fireflies), `718.4 KB` minified ESM bundle (`world-sandbox.bundle.js`).
- **Delivered Features (`[x]`):**
  - `[x]` Zero visible text UI (`body.innerText.trim().length === 0`), frosted icon-only HUD with safe-area padding, inline SVG favicon (`0` console errors).
  - `[x]` 3 instant non-blue atmosphere moods (`orangery`, `courtyard`, `botanical`) with smooth color interpolation.
  - `[x]` 1,050 instanced 5-petal 3D tulips + 1,100 swaying 3-blade grass tufts sharing GPU wind sway shader.
  - `[x]` Foreground reflective moonlit pond with lotuses and interactive tap ripple shader.
  - `[x]` Grand arched glass pavilion with open doors, neutral-weave velvet curtains, hanging brass lanterns, and carved terrace balustrade overlooking a fog-free cratered luminous moon.
  - `[x]` Celebration dining table (`ميز الطعام`) with 5 cleanly separated props: 2-tier buttercream cake with 5 GLSL candles (tap to blow out/relight + rising smoke + cool moonlight shift), wax-sealed velvet envelope, crystal firefly jar with 18 golden sparkles, velvet gift box with 5 tucked blooming tulips (hidden until opened), and crystal vase.
  - `[x]` 6 spring-physics satin 3D balloons, 16 articulated flapping silk butterflies, ambient & tap-launched 3D sky lanterns, 220 touch-reactive GPU fireflies, and optional muted-by-default Web Audio nocturne soundscape.
  - `[x]` Full 360° orbit, bounded 3D pan, continuous pinch/wheel zoom (`0.55m` macro close-up to `24m` panoramic overview), 4 curated aspect-aware vistas, aerial overview toggle, and one-handed `+`/`−`/overview side icons.
- **Files Added/Modified (Phase 1 only):** `world-assets/` (10 files, `velvet_diff.webp` normalized to neutral weave), `world-src/` (`presets.js`, `textures.js`, `shaders.js`, `audio.js`, `world.js`, `main.js`), `world-sandbox.html`, `world-sandbox.bundle.js`, `CREDITS.md`, `PROJECT_STATE.md`.
- **Verification Note:** Verified on `390×844` mobile viewport with `0` console errors and `0` visible text across Vista 0 (`orangery`), Vista 2 table (`orangery`), Vista 2 macro (candles out + smoke), and Vista 3 terrace (`botanical`). `v3_overview_courtyard` screenshot capture timed out under headless SwiftShader; real-device 60/120Hz touch/pinch/audio still require testing on flagship phones.
- **Next Resume Milestones:**
  - `[ ]` **Phase 1.5 — 3D Skeletal Cat Integration:** Load `/home/antigravity/akade364-glitch/naba-kitten-25d-preview/assets/cat_rigged_3d.glb` (93 bones, 15 animations, fur shader, scarf, audio) natively inside the **same single shared Three.js scene/renderer** via exported `CAT_ANCHOR_POINTS` (`world-src/world.js`), plus consider sculpting distant botanical tree silhouettes / slight pond-framing polish based on user phone feedback.
  - `[ ]` **Phase 2 — Story, Trilingual Copy & Promotion:** Layer Naba's `1/1` story, RTL/LTR `ar`/`ckb`/`en` copy, normalized `audio/*.mp3`, and keepsake card on top of the approved 3D world and promote to `index.html` (keeping `game.html` strictly isolated).
