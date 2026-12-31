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
  - `[x]` **Phase 1.5 — 3D Skeletal Cat Integration (Stage A — Complete):** Loaded `world-assets/cat_rigged_3d.glb` (93 bones, ginger coat shader + candlelight Fresnel rim, knitted pink scarf, mini gold crown, 2-bone analytic IK gait, purr/meow SFX) natively inside the **same single shared Three.js scene/renderer** (`world-src/cat.js`).

---

## Stage A + Stage B — Living World, Real Decor, Dual Gifts, Sky Star-Map, Wish Flight & Treasure Hunt (Complete & Live)

- **Updated:** 2026-12-31
- **Live Sandbox URL:** `https://akade364-glitch.github.io/naba-birthday-v2/world-sandbox.html` (`index.html`, `app.js`, `styles.css`, `painterly-canvas.js`, `audio-engine.js`, `game.html`, `game.js`, `assets/`, `audio/` remain strictly untouched).
- **Bundle:** `world-sandbox.bundle.js` (`844.4 KB` minified ESM, `0` syntax errors, `0` NaN normals).
- **New Modular Architecture:**
  - `world-src/decor.js`: `Poly Haven CC0` 1K photogrammetry GLTF models (`Chandelier_02`, 3× `antique_ceramic_vase_01`, `ClassicConsole_01` at Zone 5 with `consoleTopAnchor`), auto `Box3` grounded, WebP-converted (`1.84 MB` total).
  - `world-src/cat.js`: Shared-scene 93-bone Bengal cat (`cat_rigged_3d.glb`, `MODEL_SCALE = 1.05`, enhanced Fresnel rim `0.26`, `walkTo`, `pet`, `reactToWind`, `lookAt`, `getDebugInfo`, audio gated by `isAudioEnabled()`).
  - `world-src/companions.js`: 4 articulated koi fish in moonlit pond, White Moon Bird on terrace balustrade (`PERCH_A (-0.48, 1.13, -8.12)`) hopping to pavilion arch (`PERCH_B`), and Guiding Golden Firefly (`نجمة الدليل`).
  - `world-src/messages.js`: Complete warm Arabic copy (`MAIN_LETTER`, 7 `JAR_NOTES`, `BALLOON_NOTE`, `DEFAULT_WISH`, 6-step `TREASURE_SECRETS`, `UI_TEXT`, Eastern digits `١/١/٢٠٢٧`, zero emojis).
  - `world-src/rituals.js`: Gift #2 Velvet Celestial Star-Map Atlas (wall-clock 3-phase draw → soft `NormalBlending` lift → luminous 3D `CylinderGeometry` star-beams, `TubeGeometry` lunar ring & Arabic constellation labels for Orion, Sirius, Pleiades, Cassiopeia, Ursa Major over Iraq `١/١/٢٠٢٧`) + Dual Wish-Flight Carriers (inscribed Wish Sky Lantern OR flapping Origami Moon Crane with stardust trail).
  - `world-src/ui.js`: Frosted RTL overlay controller (`#btn-journal` `٠/٦`, `#animal-whisper`, `#candle-bar` with live mic breath level bar + tap fallback, `#starmap-bar`, `#wish-drawer` with lantern/crane toggle, `#note-modal`, `#journal-modal`).
  - `world-src/audio.js`: Upgraded with celesta `playMusicBox(on)`, `playBirdChirp()`, and hardened `createMicBreathDetector`.
  - `world-src/world.js`: 880 true 6-petal open-cup silk tulips with stamen cores, 900 grass tufts, 26 nocturnal garden trees (inner rear trees cleared from doorway sightline), Gift #1 **Moonlit Crystal Music Box** inside velvet box (porcelain base, rotating wind-up key, glass dome, crescent moon, 10 orbiting stardust spheres, mini glowing tulip, inner light), `breathLean` flame bending, `extinguishCandles()`, `relightCandles()`, `110×110` horizon-blended terrain, softened `mistMat` (`0.05`), cleared console balloon, widened `giftHit`.
  - `world-src/main.js`: 5 curated vistas (`0` Garden/Pond/Cat/Vases, `1` Entrance/Chandelier, `2` Dining Table/Cake/Music Box, `3` Star-Map Console, `4` Open-Terrace Moon/Bird/Cat/Wish Flight), `maxPolarAngle = 0.68π` (unobstructed upward sky gazing), wall-clock `realDt` camera glide, `finishRisingPaper()` on leaving Vista 3, duration-free tap check (`move < 18px`), 6-secret Animal Treasure Hunt progression.
- **Verified Fixes & QA Outcomes (`390×844` mobile portrait):**
  - Root-caused & fixed `NaN` vertex normals on `buildMoonBird()` `wingGeo` (`Math.max(0, x)` before `Math.pow(x / 0.18, 1.5)`), eliminating the `HalfFloatType` `UnrealBloomPass` white glare explosion across Vista 4 (`0 NaN positions/normals` asserted in Node).
  - Fixed `OrbitControls.maxPolarAngle` ceiling-clipping teleport and pulled `VISTAS[4]` + sky pose cleanly past `z = -4.0` beam.
  - Verified live: loading veil clear, welcome whisper (`القطة وسمكات الكوي`), tap-to-blow candles (`٠/٦` → `١/٦`), Wish Drawer carrier toggle (`طائر ورقي مضيء`) & crane flight, Gift #1 Music Box unlock (`٠/٦` → `١/٦`), Gift #2 Star-Map Atlas unlock (`١/٦` → `٢/٦`), luminous constellations + Arabic labels (`الجبّار`, `الثريّا`, `ذات الكرسي`, `الدب الأكبر`, `الشعرى`, `سماء ١/١/٢٠٢٧`), clean White Moon Bird tucked wings, zero glare, smooth dark horizon.
  - Console: `0` JS, WebGL, or local asset errors (only expected offline VM proxy error `ERR_TUNNEL_CONNECTION_FAILED` on `fonts.googleapis.com`; non-blocking link + `Noto Sans Arabic` fallback kept for live GitHub Pages).
---

## Stage C — Director's Cut Overhaul (Complete, Verified & Live)

- **Updated:** 2026-12-31 (`12:04` Iraq / `09:04 UTC`)
- **Live Sandbox URL:** `https://akade364-glitch.github.io/naba-birthday-v2/world-sandbox.html` (`index.html`, `app.js`, `styles.css`, `painterly-canvas.js`, `audio-engine.js`, `game.html`, `game.js`, `assets/`, `audio/`, `Skills_Library/` strictly untouched).
- **Bundle:** `world-sandbox.bundle.js` (`897.1 KB` minified ESM, `0` syntax errors, `0` unsafe `pow()` calls, all GLB magic headers verified `glTF`).
- **All 12 User Defects / Requests Resolved (`[x]`):**
  - `[x]` **Smooth zero-dizziness controls:** `enablePan = false`, `TWO: DOLLY_ROTATE`, `rotateSpeed = 0.40`, `dampingFactor = 0.08`, per-vista arc/distance clamps, Reset View button, auto-hiding `#zoom-dock` during cutscenes/modals/gate.
  - `[x]` **6 named Arabic stations (single-row mobile RTL):** `الحديقة`, `البركة`, `الطاولة`, `الكعكة`, `الخريطة`, `الشرفة` (`353px <= 390px`), plus `#btn-follow-cat` guide pill.
  - `[x]` **Pond bug + glare fixed:** Carved `-0.22m` basin + dark velvet bed, moved `mistSheets[0]` off pond, softened specular/bloom (`depthWrite: false`, `alpha: 0.56`, `glint * 0.34`, `min(col, 0.72)`), 3 symmetrical 16-petal teardrop-alpha lotuses, notched lily pads, 14 ripple sparkle motes, 4 articulated koi (`LatheGeometry` + scale texture + barbels/fins) clearly visible underwater.
  - `[x]` **Cute real companions & cat guidance:** MIT `Parrot.glb` (pearlescent moon-white resting/flying heart-arc with 6 rising music notes) & soaring `Stork.glb` overhead (`world-assets/models/bird/`); cat cute behavior suite (`SIT`, `WALK`, `PETTING`, `MEOW`, `WIND_BLOWN`, `DANCE`, `STRETCH`, `GROOM`, `JUMP`, `EAT`, `SLEEP`), autonomous idle charm every `11–18s`, floating 3D rose-gold hearts, `guideTo()`, and 7 twinkling golden paw prints (`showPawTrail`).
  - `[x]` **Astronomical Iraq `١/١/٢٠٢٧` star-map framing the Moon:** Non-overlapping Orion, Pleiades, Sirius, Cassiopeia, Ursa Major with pinpoint `sparkleTex` stars, hair-fine progressive `0.018` golden filaments, subtle astrolabe rings (`opacity: 0.18`), crisp Arabic labels (`ذات الكرسي`, `الثريّا`, `الجبّار`, `الشعرى`, `الدب الأكبر`, `سماء العراق — ١/١/٢٠٢٧`), and 5-stage wall-clock reveal choreography.
  - `[x]` **Luxury Gift #1 Music Box:** Velvet box with clean ribbon geometry (zero underside poke-through), crisp upright antique-parchment engraved plaque (`إلى نبأ / ١ / ١ / ٢٠٢٧`), porcelain & brass music box turntable, enlarged glowing blush-rose tulip, tilted waxing crescent, 12 orbiting dome stars, 6 rising sparkle notes, and 3 selectable celesta melodies.
  - `[x]` **Room-dimming cake blow, 3D slice cut & `نبأ` calligraphy fireworks:** Smooth chandelier/room dimming, live mic/tap extinguish with rising smoke, notched `cakeCutGroup` revealing layered vanilla sponge & berry jam walls, matching angled 3D slice seated flush on widened gold-rimmed porcelain plate (`#cake-cut-bar` verified unclipped `44..346px`), rose-gold cake knife animation, 4 celebratory shells + hero **`نبأ`** calligraphy burst (`460` points, champagne gold/rose-blush/ivory, `size: 0.56`, `6.8s` hold), and 12 silk butterflies swirling around her name.
  - `[x]` **Secret-preserving welcome gate & native `<dialog closedby="any">` modals:** `#welcome-gate` (`ادخلي العالم`) hides surprises before entry; `#note-modal`, `#journal-modal`, `#wish-drawer` use native `<dialog>` with `showModal()`, `overscroll-behavior: contain`, `@starting-style`, `allow-discrete`, `prefers-reduced-motion`, and Safari fallback.
  - `[x]` **Strict GLSL safety:** Replaced Milky Way `pow()` with `exp(-(bd*bd))` in `world-src/shaders.js` and clamped `pow()` bases across modules.
- **Files Added/Modified (Stage C):** `CREDITS.md`, `PROJECT_STATE.md`, `world-assets/models/bird/{Parrot,Stork}.glb`, `world-src/{audio,cat,companions,decor,fireworks,main,messages,rituals,shaders,textures,ui,world}.js`, `world-sandbox.html`, `world-sandbox.bundle.js`.
- **Verified Playwright QA (`390×844`, SwiftShader Chrome, all 11 shots inspected visually):**
  - `01_welcome`, `02_garden_cat`, `03_pond_lotus_koi`, `04_lotus_dialog`, `05_table_overview`, `06_gift_macro`, `07_cake_dim`, `08_cake_cut`, `09_fireworks_naba` (captured at peak `hero_holding`, `time: 5.2s`, `460` points — `نبأ` razor-sharp with butterflies), `10_starmap_astro`, `11_terrace_birds`.
  - `CONSOLE_ERRORS: []`, `PAGE_ERRORS: []`, `FAILED_LOCAL: []`.
  - Assets verified: `catLoaded: true (93 bones)`, `decorCount: 3`, `parrotLoaded: true`, `storkLoaded: true`, `hdrLoaded: true`, `JOURNAL_DIALOG_OPEN: true`, `DRAG_CHECK: beforeDist=6.08, afterDist=6.08`.
- **Stage D Roadmap (Pending User Wake-Up & Review):**
  - `[ ]` **Real Flagship Phone Test:** Review touch ergonomics, `120Hz` frame pacing, real mic breath sensitivity, speaker volume balance, and Arabic copy in `world-src/messages.js`.
  - `[ ]` **Final Design, Songs & Music:** Add user-approved soundtrack/songs, optional trilingual (`ar`/`ckb`/`en`) support & keepsake card, and promote `world-sandbox.html` experience to `index.html` while keeping `game.html` strictly isolated.

---

## Stage C2 — Dramatic Arrival, Distinct Lotus Letters, Emotional Cat, Instant Gift & Moonlit Sanctuary (Complete, Verified & Live)

- **Updated:** 2026-12-31 (`12:52` Iraq / `09:52 UTC`)
- **Live Sandbox URL:** `https://akade364-glitch.github.io/naba-birthday-v2/world-sandbox.html` (`index.html`, `app.js`, `styles.css`, `painterly-canvas.js`, `audio-engine.js`, `game.html`, `game.js`, `assets/`, `audio/`, `Skills_Library/` strictly untouched).
- **Bundle:** `world-sandbox.bundle.js` (`934.2 KB` minified ESM, `0` syntax errors, `0` stale refs).
- **All 9 User Feedback Items Resolved (`[x]`):**
  - `[x]` **3 distinct lotus letters (`البركة`):** Separate tinted/haloed lotuses (`دفء حضوركِ`, `أصالتكِ ورقتكِ`, `دعوةٌ لقلبكِ في ١/١`), bloom-on-open scale (`1.14`) + golden halo pulse + heart reaction button.
  - `[x]` **Instant Gift Box (`GIFT_OPEN_JS_MS: 1ms`):** Eliminated mid-interaction shader recompilation by preserving `NUM_POINT_LIGHTS` invariance (`musicBoxGroup.visible = true` tucked at `0.001`, `mbLight` mounted on `giftGroup`, `chandelierLight` mounted on `scene` at Frame 0, lighter porcelain/clearcoat materials).
  - `[x]` **Faster progressive world entry:** Removed `#loading-veil`, added `fetchpriority="high"` on bundle script, synchronous `buildWorld({ pbr: null })` with async `applyPBRMaps`, deferred GLTF decor & HDR IBL `250ms` post-`compileAsync`, capped mobile DPR `1.75`.
  - `[x]` **Dramatic theatrical welcome curtain:** Staggered 4-beat reveal (`ليلة ١ / ١ / ٢٠٢٧`, prelude, glowing `46px` `نبأ`, subtitle/whisper, `افتحي باب الليلة` CTA with fixed opacity/glow chaining), separate `transition-behavior: allow-discrete`, reduced-motion safety, 4.0s camera arrival swoop + welcoming meteor + music swell on real entry.
  - `[x]` **Unhurried cinematic pacing:** `21.8s` fireworks (`نبأ` holds `10.0s`), `14.5s` star-map reveal, `5.6s` cake cut (intact until knife contact at `1.10s`), `5.0s` candle smoke, `3.8s` pond motes & light swell, `2.4` envelope, `2.1` gift, `dt * 0.18` jar burst, `4.2s` bird flights, slower wish carriers.
  - `[x]` **Deeper emotional warmth:** Richer Arabic copy, `#note-heart-btn` (`أحببتُ هذه الكلمات` -> `حُفظت في القلب`) boosting cat affection, `#table-bar` quick actions (`صندوق الهدية`, `الرسالة المختومة`).
  - `[x]` **Emotional Cat Companion, Butterflies & Birds:** Cat Mood pill (`القطة • فضولية` -> `مرحة`/`مُحبّة`/`مندهشة`/`مطمئنة`/`سعيدة`) + `#cat-bar` (`دلّليها`, `العبي معها`, `حلوى`, `دلّيني`), interactive golden-rose star-orb toy, 22 luminous tappable fluttering butterflies with sparkle bursts, real `Parrot.glb` visibly perched across 3 spots (Garden bollard cap, Terrace, Sanctuary arch), figure-8 soaring `Stork.glb`.
  - `[x]` **7th Station — Moonlit Tulip & Rose Sanctuary (`الجلسة`):** Dedicated clearing (`(-0.3, 0, -14.2)`) with velvet blanket, gold trim, 2 cushions, low brass floor lantern, resting cat, curving rose-vine arch + Moon Bird perch, 36 sculpted layered roses, 65 rim tulips, full Moon, shimmering Iraq `١/١/٢٠٢٧` star-map, nightingale ambience, `#sanctuary-bar` (`تمنّي مع شهاب`, `اكتبي أمنية`), and interactive shooting stars.
  - `[x]` **Playful touches & meteor polish:** Tappable shooting stars (`4`-meteor pool with frame-synced `meteorClock`, active cap, slimmer tapered alpha-gradient streaks), tappable butterflies, 6 distinct balloon compliments, star-orb cat play.
- **Verified Playwright QA (`390×844`, SwiftShader Chrome, all 8 shots inspected visually + re-verified fixes):**
  - `c2_01_dramatic_welcome` (`CTA_OPACITY: 1`, `افتحي باب الليلة` glowing), `c2_02_garden_cat_bird` (7 stations single-row `365px <= 390px`, `scrollW=363 == clientW=363`, `meteorCount=0`), `c2_03_pond_lotus_distinct` (3 unique titles/bodies asserted, `#note-heart-btn` `aria-pressed="true"`, affection `47 -> 53`), `c2_04_gift_instant` (`GIFT_OPEN_MS=1`, music box fully lifted), `c2_05_cat_companion_play` (`mood=playful`, affection `35 -> 42`, `#cat-bar` `287px`), `c2_06_cake_cut_unhurried` (`cakeCut=true`, clean slice on plate), `c2_07_sanctuary_moon_meteors` (`birdPerch=2`, `catMood=cozy` at `[-0.22, 0.01, -14.55]`, blanket/lantern/cat/roses/arch/stork/moon/star-map/meteor all visible), `c2_08_fireworks_naba` (`phase="hero_holding"`, `time=9.6s`, `نبأ` razor-sharp with butterflies).
  - `CONSOLE_ERRORS: []`, `PAGE_ERRORS: []`, `FAILED_LOCAL: []`.
  - Minor residual notes: portrait right edge of Moon/star-map label touches right HUD edge in `الجلسة` (easily panned/zoomed); real flagship phone hardware (`120Hz`, mic, speakers, `ar`/`ckb`/`en`) still pending user test before Stage D promotion to `index.html`.

---

## Stage D — Final Production Release (Complete, Verified & Live)

- **Updated:** 2026-12-31 (`17:38` Iraq / `14:38 UTC`) — shipped ahead of midnight `2027-01-01` target.
- **Live URL:** `https://akade364-glitch.github.io/naba-birthday-v2/` (and mirrored `world-sandbox.html`, identical verbatim). Isolated legacy Stage 6 mini-game (`game.html`) and all legacy V3 files (`game.js`, `styles.css`, `audio-engine.js`, `painterly-canvas.js`, `assets/`, existing `audio/*`) remain strictly untouched.
- **Bundle:** `world-sandbox.bundle.js` (`1009.2 KB` minified ESM, `0` syntax errors, built with `esbuild`).
- **Delivered Stage D Features (`[x]`):**
  - `[x]` **Original joyful track composed & mastered:** `audio/naba_midnight_joy.mp3` (`2.8 MB`, D Major, `116 BPM`, 10-track MIDI synthesized via `FluidR3_GM.sf2` + `ffmpeg` EQ/echo/`loudnorm`, `122.2s`, `-17.1 dB` mean).
  - `[x]` **Multi-track playlist drawer (`#music-drawer`) with free switching:** Includes `joy` (`naba_midnight_joy.mp3`), `kurdish` (`drive_pus_u_pelas.mp3` — *Pûş û Pelaş*), `english` (`drive_sweater_weather.mp3` — *Sweater Weather*), and `ambient` (`warm_ambient.mp3`). Per-track loudness normalization (`0.92 / 0.44 / 0.50 / 0.94`), `600ms` crossfade, `trackToken` race guard, `<bdi dir="ltr">` Latin title isolation, auto-ducking during mic listening / celesta music box / arrival arpeggio, `visibilitychange` click-free pause/resume, and all SFX routed through `sfxBus -> limiter -> masterGain`.
  - `[x]` **Full trilingual support (`ar` / `ckb` / `en`):** Complete key parity across UI, welcome pills, 7 station pills, notes/letters/whispers, secrets, `localStorage` persistence (`naba_lang`), logical RTL/LTR CSS (`text-align: start`, flipped mic fill), strict Sorani Kurdish Unicode (`0` forbidden `ك ي ى ة ـ`), plus live 3D localization for 5 constellation labels, Iraq `١/١/٢٠٢٧` sky date caption, engraved gift plaque (`إلى نبأ` / `بۆ نەبە` / `For Naba`), and hero fireworks calligraphy (`نبأ` / `نەبە` / `Naba`).
  - `[x]` **1080×1440 trilingual keepsake card (`world-src/keepsake.js`):** Preset-aware starry moonlit card with date seal, blessing, user wish, discovery badge (`٦ / ٦`), and tulip bouquet row downloadable as `naba-1-1-2027.png` from both `#journal-modal` and `#sanctuary-bar`.
  - `[x]` **Stage C2 visual residuals resolved:** `PERCHES[0]` moved to `(-1.48, 0.72, 6.00)` on Garden arrival; `dateCap` moved to `skyAnchor(0.46, 0.84)` (`width: 6.4`) and Sanctuary `VISTAS[6]` nudged right (`pos: [-0.35, 1.88, -8.35], target: [2.15, 2.85, -21.0]`) so Moon + caption never clip portrait edges.
  - `[x]` **Production polish & OG metadata:** Secret-preserving Open Graph / theme-color metadata, `Cormorant Garamond` font for English headings, 3-button compact top bar (`40px` height) with zero overlap across `ar`/`ckb`/`en`.
- **Verified Playwright QA (`390×844`, SwiftShader Chrome, all 9 shots inspected visually):**
  - `d_01_welcome_ar` (centered 3-lang pills above crescent moon, opaque CTA), `d_02_garden_bird_cat_ar` (zero top-bar overlap, 7 AR stations `356px <= 390px`, `catLoaded=true`, `parrotLoaded=true`, `joy` track auto-started), `d_03_music_drawer_ar` (4 tracks, `<bdi dir="ltr">` Latin titles, switching `kurdish -> english -> ambient -> joy`), `d_04_lang_ckb_sanctuary` (`lang=ckb dir=rtl`, 0 forbidden chars, 7 CKB stations `302px <= 390px`, Moon + `ئاسمانی ١/١/٢٠٢٧` + meteor completely unclipped, 3-button sanctuary bar `370px <= 390px`), `d_05_lang_en_table_note_fixed` (`lang=en dir=ltr`, 7 EN stations `332px <= 390px`, `scrollTop=0`, `badgeTop=22.3px`, `heartFill=rgb(240,140,164)`), `d_06_pond_gift_ar` (3 distinct lotus notes, gift handler `1.30ms`), `d_07_cat_play_cake_cut` (`cakeCut=true`, slice flush on plate), `d_08_fireworks_naba` (`Naba`/`نەبە`/`نبأ` resample verified, hero `نبأ` razor-sharp at `9.6s`), `d_09_keepsake_card` (`1080×1440` PNG verified across `ar`/`ckb`/`en`).
  - `game.html` isolation verified (`0` errors). All 4 MP3s verified `HTTP 200`.
  - `CONSOLE_ERRORS=[]`, `PAGE_ERRORS=[]`, `FAILED_LOCAL=[]`.
- **Hardware Note:** Real iOS/Android speaker balance, live mic breath detection, and 120Hz touch feel cannot be physically verified inside the headless Linux VM; fallback tap-to-blow and Web Audio limiting are in place.

