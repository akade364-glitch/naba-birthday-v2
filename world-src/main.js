import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { PRESETS, PRESET_ORDER } from './presets.js';
import { loadPBRMaps } from './textures.js';
import { buildWorld } from './world.js';
import { createWorldAudio, createMicBreathDetector } from './audio.js';
import { loadWorldDecor } from './decor.js';
import { createSharedCat } from './cat.js';
import { createCompanions } from './companions.js';
import { createRituals } from './rituals.js';
import { createFireworks } from './fireworks.js';
import { createWorldUI } from './ui.js';
import { SUPPORTED_LANGS, getLocale } from './messages.js';
import { downloadKeepsakeCard, renderKeepsakeCard } from './keepsake.js';

// 7 Named Stations with verified tight zero-dizziness mobile framing
const VISTAS = [
  {
    // 0: الحديقة (Garden entrance, cat, bird on lantern cap, path, pavilion glow)
    portrait: { pos: [0.65, 2.05, 12.2], target: [0.0, 1.35, 6.2] },
    landscape: { pos: [0.75, 2.05, 11.4], target: [0.0, 1.35, 6.0] },
    limits: { minDist: 2.8, maxDist: 9.2, minAz: -0.78, maxAz: 0.78, minPol: 0.62, maxPol: 1.52 }
  },
  {
    // 1: البركة (Pond, 3 distinct sculpted lotuses & koi dead center!)
    portrait: { pos: [-1.15, 2.68, 11.45], target: [-3.35, 0.08, 8.90] },
    landscape: { pos: [-1.55, 2.15, 11.4], target: [-3.1, 0.20, 8.8] },
    limits: { minDist: 2.0, maxDist: 6.8, minAz: -1.15, maxAz: 1.15, minPol: 0.42, maxPol: 1.40 }
  },
  {
    // 2: الطاولة (Tabletop: envelope, jar, cake & velvet music box)
    portrait: { pos: [0.04, 2.44, 4.45], target: [0.0, 1.24, -0.02] },
    landscape: { pos: [0.15, 2.08, 2.95], target: [0.0, 1.24, -0.02] },
    limits: { minDist: 1.8, maxDist: 6.8, minAz: -0.95, maxAz: 0.95, minPol: 0.60, maxPol: 1.50 }
  },
  {
    // 3: الكعكة (Hero cake closeup, candles & porcelain dessert plate)
    portrait: { pos: [0.02, 1.98, 2.02], target: [0.0, 1.28, 0.06] },
    landscape: { pos: [0.04, 1.92, 1.72], target: [0.0, 1.28, 0.06] },
    limits: { minDist: 1.0, maxDist: 3.6, minAz: -1.35, maxAz: 1.35, minPol: 0.50, maxPol: 1.48 }
  },
  {
    // 4: الخريطة (Classic Console & Celestial Star-Map Atlas)
    portrait: { pos: [1.25, 2.18, -1.15], target: [2.75, 1.15, -2.85] },
    landscape: { pos: [1.45, 2.02, -1.45], target: [2.75, 1.15, -2.85] },
    limits: { minDist: 1.25, maxDist: 18.0, minAz: -1.8, maxAz: 1.2, minPol: 0.30, maxPol: 2.24 }
  },
  {
    // 5: الشرفة (Terrace balustrade, Moon Bird, soaring Stork, Moon & Fireworks)
    portrait: { pos: [0.05, 1.82, -4.18], target: [0.55, 2.38, -16.0] },
    landscape: { pos: [0.05, 1.85, -4.35], target: [0.55, 2.38, -16.0] },
    limits: { minDist: 5.5, maxDist: 18.5, minAz: -0.68, maxAz: 0.68, minPol: 0.55, maxPol: 2.24 }
  },
  {
    // 6: الجلسة (Moonlit Tulip & Rose Sanctuary — framed slightly right so Moon & caption never clip!)
    portrait: { pos: [-0.35, 1.88, -8.35], target: [2.15, 2.85, -21.0] },
    landscape: { pos: [-0.35, 1.82, -8.45], target: [2.15, 2.70, -21.0] },
    limits: { minDist: 4.5, maxDist: 17.5, minAz: -1.15, maxAz: 1.15, minPol: 0.45, maxPol: 2.18 }
  }
];

const ARRIVAL_START = { pos: [2.4, 6.8, 19.2], target: [0.0, 2.0, 3.8] };
const GIFT_MACRO = { pos: [0.95, 1.62, 0.62], target: [1.02, 1.24, -0.24] };
const STARMAP_SKY = { pos: [0.10, 2.05, -4.5], target: [4.0, 9.6, -18.0] };
const FIREWORKS_POSE = { pos: [0.0, 2.05, -4.4], target: [0.0, 6.2, -16.0] };
const OVERVIEW = { pos: [8.8, 8.6, 17.2], target: [-0.2, 1.2, 2.2] };

const GLOBAL_MIN_DIST = 0.72;
const GLOBAL_MAX_DIST = 24.0;
const CAKE_POS = new THREE.Vector3(0, 1.4, -0.04);
const CONSOLE_POS = new THREE.Vector3(2.75, 1.1, -2.85);
const MOON_VIEW = new THREE.Vector3(1.6, 2.0, -16.0);
const WISH_START = new THREE.Vector3(0.25, 2.0, -8.8);

function fovForAspect(aspect) {
  return aspect < 0.72 ? 58 : aspect < 1.0 ? 52 : 46;
}

function getVistaPose(index, aspect) {
  const v = VISTAS[index] || VISTAS[0];
  return aspect < 0.75 ? v.portrait : v.landscape;
}

function pickLine(arr, seed = 0) {
  if (!Array.isArray(arr) || arr.length === 0) return '';
  return arr[Math.abs(seed) % arr.length];
}

async function init() {
  const canvas = document.getElementById('world-canvas');
  const contextLostBtn = document.getElementById('context-lost-btn');
  const audioBtn = document.getElementById('btn-audio');
  const zoomInBtn = document.getElementById('btn-zoom-in');
  const zoomOutBtn = document.getElementById('btn-zoom-out');
  const resetViewBtn = document.getElementById('btn-reset-view');
  const overviewBtn = document.getElementById('btn-overview');
  const presetBtns = Array.from(document.querySelectorAll('[data-preset]'));
  const vistaBtns = Array.from(document.querySelectorAll('[data-vista]'));

  let ui = null;
  const audio = createWorldAudio({
    onMusicChange: (state) => {
      if (ui) ui.syncMusicState(state);
    }
  });

  const w0 = Math.max(1, window.innerWidth);
  const h0 = Math.max(1, window.innerHeight);
  const aspect0 = w0 / h0;
  let dpr = Math.min(window.devicePixelRatio || 1, w0 < 900 ? 1.75 : 2);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false
  });
  renderer.setPixelRatio(dpr);
  renderer.setSize(w0, h0, false);
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 0.96;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PRESETS.orangery.skyZenith);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  let fallbackRT = pmrem.fromScene(roomEnv, 0.04);
  roomEnv.dispose();
  scene.environment = fallbackRT.texture;
  scene.environmentIntensity = 0.20;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(fovForAspect(aspect0), aspect0, 0.1, 140);
  const initialPose = getVistaPose(0, aspect0);
  camera.position.set(...initialPose.pos);

  // Zero-dizziness OrbitControls (no chaotic 2-finger pan, gentle damping & clamped arcs)
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...initialPose.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enableRotate = true;
  controls.rotateSpeed = 0.40;
  controls.enableZoom = true;
  controls.zoomSpeed = 0.78;
  controls.enablePan = false;
  controls.minDistance = 2.8;
  controls.maxDistance = 9.2;
  controls.minPolarAngle = 0.62;
  controls.maxPolarAngle = Math.PI * 0.72;
  controls.touches = {
    ONE: THREE.TOUCH.ROTATE,
    TWO: THREE.TOUCH.DOLLY_ROTATE
  };
  controls.update();

  const renderTarget = new THREE.WebGLRenderTarget(w0, h0, {
    type: THREE.HalfFloatType,
    samples: (renderer.capabilities.isWebGL2 && dpr < 1.5) ? 2 : 0
  });
  const composer = new EffectComposer(renderer, renderTarget);
  composer.setPixelRatio(dpr);
  composer.setSize(w0, h0);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(w0, h0), 0.20, 0.38, 0.98);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  let hdrLoaded = false;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  // Frame 0 instant build: PBR maps load asynchronously without blocking entry
  const world = buildWorld({ scene, pbr: null, initialPresetId: 'orangery' });
  world.setPixelRatioUniform(dpr);
  loadPBRMaps(maxAniso).then((pbr) => {
    world.applyPBRMaps(pbr);
  }).catch(() => {});

  const decor = loadWorldDecor({
    scene,
    preset: PRESETS.orangery,
    createHeroTulipBouquet: world.createHeroTulipBouquet,
    maxAnisotropy: maxAniso,
    autoStart: false
  });
  const cat = createSharedCat({
    scene,
    interactive: world.interactive,
    getGroundY: world.getGroundY,
    initialPos: world.catAnchorPoints.garden,
    maxAnisotropy: maxAniso,
    isAudioEnabled: () => audio.isEnabled()
  });
  const companions = createCompanions({
    scene,
    interactive: world.interactive,
    preset: PRESETS.orangery,
    glowTex: world.glowTex,
    sparkleTex: world.sparkleTex,
    getGroundY: world.getGroundY
  });
  // Seat Moon Bird visibly on Garden bollard lantern cap on arrival
  companions.flyBirdToPerch(0, true);

  const rituals = createRituals({
    scene,
    interactive: world.interactive,
    preset: PRESETS.orangery,
    glowTex: world.glowTex,
    sparkleTex: world.sparkleTex,
    consoleTopAnchor: decor.consoleTopAnchor,
    onStarIgnite: (idx) => audio.playStarSparkle(idx)
  });
  const fireworks = createFireworks({
    scene,
    glowTex: world.glowTex,
    sparkleTex: world.sparkleTex,
    onBurstAudio: (isHero) => audio.playFireworkBurst(isHero),
    onNameFormed: () => world.setButterflyFinale(true)
  });
  decor.ready.then(() => {
    rituals.syncConsoleAnchor(decor.consoleTopAnchor);
  });

  function startDeferredAssets() {
    decor.startLoading();
    const hdrLoader = new HDRLoader();
    hdrLoader.load(
      'world-assets/aarfontein_night_1k.hdr',
      (hdrTex) => {
        hdrTex.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = hdrTex;
        scene.environmentIntensity = 0.34;
        if (fallbackRT) {
          fallbackRT.dispose();
          fallbackRT = null;
        }
        hdrLoaded = true;
      },
      undefined,
      () => {}
    );
  }

  // Language & state
  let currentLang = 'ar';
  try {
    const savedLang = localStorage.getItem('naba_lang');
    if (savedLang && SUPPORTED_LANGS.includes(savedLang)) currentLang = savedLang;
  } catch {}
  let loc = getLocale(currentLang);
  let lastUserWish = '';
  let allSecretsCelebrated = false;

  // Camera choreography & interaction counters
  let currentVista = 0;
  let overviewActive = false;
  let giftMacroActive = false;
  let glideActive = false;
  let jarIdx = 0;
  let starMapTimer = 0;
  let lightSwellTimer = 0;
  let fireworksEndTimer = 0;
  let petCount = 0;
  let playCount = 0;
  let treatCount = 0;
  let heartCount = 0;
  let bfWhisperIdx = 0;
  let meteorWishIdx = 0;
  let meteorSummonCount = 0;
  const foundLotuses = new Set();
  const discovered = new Set();

  function getSecretById(id) {
    return (loc.secrets || []).find((s) => s.id === id) || null;
  }

  const arrivalSwoop = {
    active: false,
    startMs: 0,
    dur: 4000,
    fromPos: new THREE.Vector3(),
    fromTarget: new THREE.Vector3(),
    toPos: new THREE.Vector3(),
    toTarget: new THREE.Vector3()
  };

  const glidePos = new THREE.Vector3().copy(camera.position);
  const glideTarget = new THREE.Vector3().copy(controls.target);
  const _dir = new THREE.Vector3();
  const _hitPt = new THREE.Vector3();
  const _raycaster = new THREE.Raycaster();
  const _ndc = new THREE.Vector2();
  const _touchPlane = new THREE.Plane();
  const _camForward = new THREE.Vector3();
  const _tmpAnchor = new THREE.Vector3();

  let micDetector = null;

  function applyVistaLimits(index, relaxed = false) {
    if (relaxed || overviewActive) {
      controls.minDistance = GLOBAL_MIN_DIST;
      controls.maxDistance = GLOBAL_MAX_DIST;
      controls.minAzimuthAngle = -Infinity;
      controls.maxAzimuthAngle = Infinity;
      controls.minPolarAngle = 0.14;
      controls.maxPolarAngle = Math.PI * 0.72;
      return;
    }
    const lim = (VISTAS[index] || VISTAS[0]).limits;
    controls.minDistance = lim.minDist;
    controls.maxDistance = lim.maxDist;
    controls.minAzimuthAngle = lim.minAz;
    controls.maxAzimuthAngle = lim.maxAz;
    controls.minPolarAngle = lim.minPol;
    controls.maxPolarAngle = lim.maxPol;
  }

  function applyPose(posArr, targetArr, instant = false) {
    glidePos.set(posArr[0], posArr[1], posArr[2]);
    glideTarget.set(targetArr[0], targetArr[1], targetArr[2]);
    if (instant) {
      glideActive = false;
      camera.position.copy(glidePos);
      controls.target.copy(glideTarget);
      controls.update();
    } else {
      glideActive = true;
    }
  }

  function startArrivalSwoop() {
    glideActive = false;
    applyVistaLimits(0, true);
    const dest = getVistaPose(0, camera.aspect);
    arrivalSwoop.fromPos.set(...ARRIVAL_START.pos);
    arrivalSwoop.fromTarget.set(...ARRIVAL_START.target);
    arrivalSwoop.toPos.set(...dest.pos);
    arrivalSwoop.toTarget.set(...dest.target);
    arrivalSwoop.startMs = performance.now();
    arrivalSwoop.active = true;
    camera.position.copy(arrivalSwoop.fromPos);
    controls.target.copy(arrivalSwoop.fromTarget);
    controls.update();
  }

  function syncCatMoodUI() {
    if (ui) ui.updateCatMood(cat.getMood(), cat.getAffection());
  }

  function getNextSecret() {
    return (loc.secrets || []).find((s) => !discovered.has(s.id)) || null;
  }

  function syncGuideFirefly() {
    const next = getNextSecret();
    companions.setGuideTarget(next ? next.guideAnchor : null);
    if (ui) ui.updateDiscoveryCount(discovered.size, loc.secrets.length);
  }

  function setLanguage(lang, persist = true) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : 'ar';
    loc = getLocale(currentLang);
    if (persist) {
      try { localStorage.setItem('naba_lang', currentLang); } catch {}
    }
    if (ui) ui.applyLanguage(currentLang);
    rituals.setLanguage(currentLang, loc.sky);
    fireworks.setNameText(loc.name, currentLang !== 'en');
    world.setPlaqueLanguage({
      title: loc.plaque.title,
      date: loc.plaque.date,
      dir: loc.dir
    });
    syncCatMoodUI();
    syncGuideFirefly();
    syncHud();
  }

  function unlockSecret(id) {
    if (!getSecretById(id)) return false;
    const isNew = !discovered.has(id);
    if (isNew) {
      discovered.add(id);
      syncGuideFirefly();
      if (discovered.size === loc.secrets.length && !allSecretsCelebrated) {
        allSecretsCelebrated = true;
        setTimeout(() => {
          audio.playHeartChime();
          cat.celebrate();
          cat.spawnHearts(8);
          syncCatMoodUI();
          if (ui) ui.showWhisper(loc.catName, loc.ui.allFoundCelebration, 8200);
        }, 900);
      }
    }
    return isNew;
  }

  async function saveKeepsakeFlow() {
    await downloadKeepsakeCard({
      lang: currentLang,
      wishText: lastUserWish || loc.defaultWish,
      discoveredCount: discovered.size,
      totalSecrets: loc.secrets.length,
      presetId: world.state.presetId
    });
    if (ui) ui.showWhisper(loc.keepsake.btnLabel, loc.keepsake.savedToast, 4400);
  }

  function openLotusNote(idx = 0) {
    const notes = loc.lotusNotes;
    const i = ((Number(idx) || 0) % notes.length + notes.length) % notes.length;
    const note = notes[i];
    world.markLotusOpened(i);
    foundLotuses.add(i);
    unlockSecret('lotus');
    audio.playChime(659.25 + i * 75);
    cat.setMood('affectionate');
    cat.addAffection(4);
    syncCatMoodUI();
    if (ui && note) {
      ui.openNote({
        badge: note.badge,
        title: note.title,
        body: note.body
      });
      if (foundLotuses.size === notes.length) {
        ui.showWhisper(loc.ui.koiLabel, loc.ui.lotusAllFound, 6800);
      } else {
        ui.showWhisper(loc.catName, pickLine(loc.catMoodLines.pondReaction, i), 5600);
      }
    }
    return note;
  }

  function syncAudioIcon() {
    const on = audio.isEnabled();
    audioBtn.classList.toggle('is-active', on);
    audioBtn.setAttribute('aria-pressed', String(on));
  }

  function stopMicUI() {
    if (micDetector) micDetector.stop();
    audio.setMusicDucked(world.state.giftOpen);
    if (ui) {
      ui.setMicActive(false);
      ui.setMicLevel(0);
    }
  }

  function syncDimForState() {
    if (currentVista === 3 && !overviewActive && !giftMacroActive && world.state.candlesLit) {
      world.setCeremonyDim(0.86);
      decor.setDimFactor(0.86);
    } else {
      world.setCeremonyDim(0.0);
      decor.setDimFactor(0.0);
    }
  }

  function extinguishCandlesFlow() {
    if (!world.state.candlesLit) return false;
    world.extinguishCandles();
    stopMicUI();
    audio.playWhoosh();
    cat.reactToWind();
    syncCatMoodUI();
    if (lightSwellTimer) clearTimeout(lightSwellTimer);
    world.setCeremonyDim(-0.20);
    decor.setDimFactor(-0.20);
    lightSwellTimer = setTimeout(() => {
      world.setCeremonyDim(0.0);
      decor.setDimFactor(0.0);
    }, 3800);

    const s = getSecretById('candles');
    unlockSecret('candles');
    if (ui && s) ui.showWhisper(s.animalLabel, s.note, 6800);
    syncHud();
    return true;
  }

  function cutCakeFlow() {
    if (currentVista !== 3) setVista(3, false);
    if (world.state.candlesLit) extinguishCandlesFlow();
    world.triggerCakeCut();
    audio.playSliceSound();
    cat.walkTo(world.catAnchorPoints.cake, 'EAT', CAKE_POS);
    cat.spawnHearts(6);
    syncCatMoodUI();
    if (ui) ui.showWhisper(loc.catName, loc.ui.cakeCutWhisper, 6800);
    syncHud();
  }

  function launchFireworksFlow() {
    if (fireworksEndTimer) clearTimeout(fireworksEndTimer);
    arrivalSwoop.active = false;
    giftMacroActive = false;
    world.setGiftOpen(false);
    audio.playMusicBox(false);
    audio.setMusicDucked(false);
    currentVista = 5;
    overviewActive = false;
    world.setCeremonyDim(0.18);
    decor.setDimFactor(0.18);
    audio.setSanctuaryAmbience(false);
    rituals.setAmbientSkyPreview(false, false);
    rituals.setSanctuaryMode(false);
    companions.flyBirdToPerch(1, false);
    applyVistaLimits(5, true);
    applyPose(FIREWORKS_POSE.pos, FIREWORKS_POSE.target, false);
    cat.walkTo(world.catAnchorPoints.terrace, 'DANCE', MOON_VIEW);
    cat.celebrate();
    syncCatMoodUI();
    world.setButterflyFinale(false);
    fireworks.launch();
    if (ui) {
      ui.setCutsceneActive(true);
      ui.showWhisper(loc.ui.fireworksLabel, loc.ui.fireworksWhisper, 6800);
    }
    syncHud();
    fireworksEndTimer = setTimeout(() => {
      world.setButterflyFinale(false);
      world.setCeremonyDim(0.0);
      decor.setDimFactor(0.0);
      if (ui) ui.setCutsceneActive(false);
    }, 22000);
  }

  function openGiftMacroFlow(instant = false) {
    arrivalSwoop.active = false;
    giftMacroActive = true;
    world.setGiftOpen(true);
    if (instant) world.state.giftFactor = 1.0;
    audio.setMusicDucked(true);
    audio.playMusicBox(true);
    audio.playLanternArp();
    applyVistaLimits(2, true);
    applyPose(GIFT_MACRO.pos, GIFT_MACRO.target, instant);
    const mb = getSecretById('musicbox');
    unlockSecret('musicbox');
    if (ui && mb) ui.showWhisper(mb.animalLabel, mb.note, 6400);
    syncHud();
  }

  function closeGiftFlow() {
    giftMacroActive = false;
    world.setGiftOpen(false);
    audio.playMusicBox(false);
    audio.setMusicDucked(false);
    setVista(2, false);
  }

  function openEnvelopeQuickFlow() {
    world.state.envOpen = true;
    audio.playChime(587.33);
    unlockSecret('envelope');
    if (ui) {
      ui.openNote({
        badge: loc.mainLetter.subtitle,
        title: loc.mainLetter.title,
        body: loc.mainLetter.body
      });
    }
  }

  function triggerStarMapRitual() {
    rituals.triggerStarMap();
    audio.playLanternArp();
    const s = getSecretById('starmap');
    unlockSecret('starmap');
    if (ui) {
      ui.setCutsceneActive(true);
      ui.showWhisper(s ? s.animalLabel : loc.ui.birdLabel, loc.ui.starMapRising, 7800);
    }
    syncHud();
    if (starMapTimer) clearTimeout(starMapTimer);
    starMapTimer = setTimeout(() => {
      if (currentVista === 4 && !overviewActive) {
        applyVistaLimits(4, true);
        applyPose(STARMAP_SKY.pos, STARMAP_SKY.target, false);
      }
      setTimeout(() => { if (ui) ui.setCutsceneActive(false); }, 11500);
    }, 3500);
  }

  function launchWishFlow({ text, mode }) {
    const clean = (text || '').trim();
    if (clean) lastUserWish = clean;
    const wishText = clean || loc.defaultWish;
    const carrier = mode === 'crane' ? 'crane' : 'lantern';
    if (currentVista !== 5 && currentVista !== 6) setVista(5, false);
    rituals.launchWish({ text: wishText, mode: carrier, startPos: WISH_START });
    audio.playLanternArp();
    if (ui) {
      ui.showWhisper(
        carrier === 'crane' ? loc.ui.carrierCrane : loc.ui.carrierLantern,
        carrier === 'crane' ? loc.ui.wishLaunchedCrane : loc.ui.wishLaunchedLantern,
        5800
      );
    }
  }

  function followCatFlow() {
    const next = getNextSecret();
    if (!next) {
      setVista(6, false);
      cat.celebrate();
      syncCatMoodUI();
      if (ui) ui.showWhisper(loc.catName, loc.ui.journalAllDone, 6200);
      return;
    }
    if (ui) ui.showWhisper(loc.catName, next.hint, 6800);
    setVista(next.vistaIndex, false);
    _tmpAnchor.set(next.guideAnchor[0], next.guideAnchor[1], next.guideAnchor[2]);
    const destAnchor =
      next.id === 'lotus' ? world.catAnchorPoints.pond :
      next.id === 'candles' ? world.catAnchorPoints.cake :
      next.id === 'starmap' ? world.catAnchorPoints.starmap :
      world.catAnchorPoints.table;
    companions.showPawTrail(cat.getPosition(), destAnchor);
    cat.guideTo(destAnchor, _tmpAnchor);
    world.attractButterfliesToPoint(_tmpAnchor, 4.5);
  }

  function petCatFlow() {
    cat.pet();
    audio.playChime(783.99);
    syncCatMoodUI();
    if (ui) ui.showWhisper(loc.catName, pickLine(loc.catMoodLines.pet, petCount++), 5800);
  }

  function playCatFlow() {
    const dest = cat.playWithStarToy();
    audio.playChime(698.46);
    if (dest) world.attractButterfliesToPoint(dest, 4.5);
    syncCatMoodUI();
    if (ui) ui.showWhisper(loc.catName, pickLine(loc.catMoodLines.play, playCount++), 5800);
  }

  function treatCatFlow() {
    cat.feedTreat();
    audio.playHeartChime();
    syncCatMoodUI();
    if (ui) ui.showWhisper(loc.catName, pickLine(loc.catMoodLines.treat, treatCount++), 5800);
  }

  micDetector = createMicBreathDetector({
    onIntensity: (lv) => {
      world.setBreathLean(lv);
      if (ui) ui.setMicLevel(lv);
    },
    onBlowComplete: () => extinguishCandlesFlow(),
    onDenied: () => {
      stopMicUI();
      if (ui) ui.showWhisper(loc.catName, loc.ui.micDenied, 5600);
    }
  });

  ui = createWorldUI({
    onLanguageChange: (lang) => {
      setLanguage(lang, true);
      audio.playChime(659.25);
    },
    onEnterWorld: () => {
      audio.enable();
      audio.playDramaticArrival();
      audio.selectTrack('joy', true);
      audio.duckMusic(-4.5, 1.6);
      audio.setSanctuaryAmbience(true);
      cat.preloadAudio();
      syncAudioIcon();
      startArrivalSwoop();
      rituals.triggerMeteorShower(1);
      cat.spawnHearts(6);
      cat.walkTo(world.catAnchorPoints.garden, 'DANCE', camera.position);
      syncCatMoodUI();
      setTimeout(() => {
        if (currentVista === 0 && !ui.isModalOpen()) {
          ui.showWhisper(loc.catName, pickLine(loc.catMoodLines.welcome, 0), 6800);
        }
      }, 4200);
    },
    onFollowCat: followCatFlow,
    onCatPet: petCatFlow,
    onCatPlay: playCatFlow,
    onCatTreat: treatCatFlow,
    onCatGuide: followCatFlow,
    onHeartNote: () => {
      audio.playHeartChime();
      cat.setMood('affectionate');
      cat.addAffection(6);
      cat.spawnHearts(6);
      syncCatMoodUI();
      ui.showWhisper(loc.catName, pickLine(loc.catMoodLines.letterReaction, heartCount++), 5600);
    },
    onQuickOpenGift: () => openGiftMacroFlow(false),
    onQuickOpenLetter: openEnvelopeQuickFlow,
    onSummonMeteor: () => {
      rituals.triggerMeteorShower(2);
      audio.playMeteorWish();
      cat.setMood('awed');
      syncCatMoodUI();
      ui.showWhisper(loc.meteorLabel, pickLine(loc.catMoodLines.meteorReaction, meteorSummonCount++), 6200);
    },
    onBlowMic: async () => {
      if (!world.state.candlesLit) return;
      if (micDetector.isActive()) { stopMicUI(); return; }
      audio.setMusicDucked(true);
      ui.setMicActive(true);
      const ok = await micDetector.start();
      if (!ok) {
        ui.setMicActive(false);
        audio.setMusicDucked(world.state.giftOpen);
      }
    },
    onBlowTap: extinguishCandlesFlow,
    onCutCake: cutCakeFlow,
    onRelightCandles: () => {
      world.relightCandles();
      world.resetCakeCut();
      audio.playChime(659.25);
      syncDimForState();
      syncHud();
    },
    onLaunchFireworks: launchFireworksFlow,
    onOpenWish: () => ui.openWishDrawer(),
    onLaunchWish: launchWishFlow,
    onSwitchMelody: () => {
      const next = (audio.getMusicBoxMelody() + 1) % loc.melodies.length;
      audio.setMusicBoxMelody(next);
      world.cycleMusicBoxSpin();
      ui.setGiftBarVisible(true, next);
      ui.showWhisper(loc.ui.musicBoxLabel, `${loc.ui.melodyChangedPrefix}${loc.melodies[next]}`, 4200);
    },
    onCloseGift: closeGiftFlow,
    onOpenSecretFromJournal: (secret) => {
      if (!secret) return;
      setVista(secret.vistaIndex, false);
      if (discovered.has(secret.id)) {
        ui.openNote({
          badge: secret.animalLabel,
          title: secret.title,
          body: secret.id === 'envelope' ? loc.mainLetter.body : secret.note
        });
      } else {
        ui.showWhisper(secret.animalLabel, secret.hint, 6800);
      }
    },
    onOpenStarMap: triggerStarMapRitual,
    onSelectTrack: (trackId) => {
      audio.selectTrack(trackId, true);
      syncAudioIcon();
    },
    onToggleMusicPlay: () => {
      audio.toggleMusicPlay();
      syncAudioIcon();
    },
    onPrevTrack: () => {
      audio.prevTrack();
      syncAudioIcon();
    },
    onNextTrack: () => {
      audio.nextTrack();
      syncAudioIcon();
    },
    onSaveKeepsake: () => {
      saveKeepsakeFlow().catch(() => {});
    }
  });

  ui.setJournalProvider(() => ({
    secrets: loc.secrets,
    discovered,
    nextSecret: getNextSecret()
  }));
  setLanguage(currentLang, false);
  ui.syncMusicState(audio.getMusicState());

  controls.addEventListener('start', () => {
    glideActive = false;
    if (arrivalSwoop.active) {
      arrivalSwoop.active = false;
      if (!overviewActive && !giftMacroActive) applyVistaLimits(currentVista, false);
    }
    if (starMapTimer) {
      clearTimeout(starMapTimer);
      starMapTimer = 0;
    }
  });

  function syncHud() {
    presetBtns.forEach((btn) => {
      const active = btn.dataset.preset === world.state.presetId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    vistaBtns.forEach((btn) => {
      const idx = Number(btn.dataset.vista);
      const active = !overviewActive && idx === currentVista;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    overviewBtn.classList.toggle('is-active', overviewActive);
    overviewBtn.setAttribute('aria-pressed', String(overviewActive));

    const isCakeContext = !overviewActive && currentVista === 3;
    if (ui) {
      ui.setTableBarVisible(!overviewActive && currentVista === 2 && !giftMacroActive);
      ui.setSanctuaryBarVisible(!overviewActive && currentVista === 6 && !giftMacroActive);
      ui.setCandleBarVisible(isCakeContext && world.state.candlesLit && !giftMacroActive);
      ui.setCakeCutBarVisible(isCakeContext && !world.state.candlesLit && !giftMacroActive, world.isCakeCut());
      ui.setGiftBarVisible(giftMacroActive, audio.getMusicBoxMelody());
      ui.setStarMapBarVisible(!overviewActive && currentVista === 4 && !giftMacroActive, rituals.isStarMapOpen());
      ui.setFireworksBarVisible(!overviewActive && currentVista === 5 && !giftMacroActive);
    }
  }

  function setVista(index, instant = false) {
    arrivalSwoop.active = false;
    if (starMapTimer) { clearTimeout(starMapTimer); starMapTimer = 0; }
    currentVista = ((index % VISTAS.length) + VISTAS.length) % VISTAS.length;
    overviewActive = false;
    if (currentVista !== 2 && giftMacroActive) {
      giftMacroActive = false;
      world.setGiftOpen(false);
      audio.playMusicBox(false);
      audio.setMusicDucked(false);
    }
    if (currentVista !== 3) stopMicUI();
    if (currentVista !== 4) rituals.finishRisingPaper();
    if (ui) ui.setCutsceneActive(false);

    applyVistaLimits(currentVista, false);
    const pose = getVistaPose(currentVista, camera.aspect);
    applyPose(pose.pos, pose.target, instant);

    audio.setSanctuaryAmbience(!overviewActive && (currentVista === 6 || currentVista === 0));
    rituals.setAmbientSkyPreview(!overviewActive && currentVista === 6, instant);
    rituals.setSanctuaryMode(!overviewActive && currentVista === 6);

    const ap = world.catAnchorPoints;
    if (currentVista === 0) {
      companions.flyBirdToPerch(0, instant);
      cat.walkTo(ap.garden, 'SIT', camera.position);
    } else if (currentVista === 1) {
      cat.walkTo(ap.pond, 'SIT', new THREE.Vector3(-3.2, 0.2, 8.9));
    } else if (currentVista === 2) {
      cat.walkTo(ap.table, 'SIT', CAKE_POS);
    } else if (currentVista === 3) {
      cat.walkTo(ap.cake, 'SIT', CAKE_POS);
    } else if (currentVista === 4) {
      cat.walkTo(ap.starmap, 'SIT', CONSOLE_POS);
    } else if (currentVista === 5) {
      companions.flyBirdToPerch(1, instant);
      cat.walkTo(ap.terrace, 'SIT', MOON_VIEW);
    } else if (currentVista === 6) {
      companions.flyBirdToPerch(2, instant);
      cat.cozyRest(ap.sanctuary, MOON_VIEW);
      syncCatMoodUI();
      if (!instant && ui && !ui.isWelcomeOpen()) {
        ui.showWhisper(loc.ui.sanctuaryTitle, loc.ui.sanctuaryWhisper, 7000);
      }
    }

    syncDimForState();
    syncHud();
  }

  function setOverview(instant = false) {
    arrivalSwoop.active = false;
    overviewActive = true;
    giftMacroActive = false;
    stopMicUI();
    audio.setSanctuaryAmbience(false);
    rituals.setAmbientSkyPreview(false, instant);
    rituals.setSanctuaryMode(false);
    world.setCeremonyDim(0.0);
    decor.setDimFactor(0.0);
    applyVistaLimits(currentVista, true);
    applyPose(OVERVIEW.pos, OVERVIEW.target, instant);
    syncHud();
  }

  function zoomByFactor(factor, instant = false) {
    arrivalSwoop.active = false;
    _dir.subVectors(camera.position, controls.target);
    const curDist = Math.max(0.01, _dir.length());
    const nextDist = THREE.MathUtils.clamp(curDist * factor, controls.minDistance, controls.maxDistance);
    _dir.normalize().multiplyScalar(nextDist);
    glideTarget.copy(controls.target);
    glidePos.copy(controls.target).add(_dir);
    glidePos.y = Math.max(0.45, glidePos.y);
    if (instant) {
      glideActive = false;
      camera.position.copy(glidePos);
      controls.update();
    } else {
      glideActive = true;
    }
  }

  function setZoomDistance(dist, instant = true) {
    arrivalSwoop.active = false;
    const d = THREE.MathUtils.clamp(dist, GLOBAL_MIN_DIST, GLOBAL_MAX_DIST);
    _dir.subVectors(camera.position, controls.target);
    if (_dir.lengthSq() < 0.0001) _dir.set(0, 0.35, 1);
    _dir.normalize().multiplyScalar(d);
    glideTarget.copy(controls.target);
    glidePos.copy(controls.target).add(_dir);
    glidePos.y = Math.max(0.45, glidePos.y);
    if (instant) {
      glideActive = false;
      camera.position.copy(glidePos);
      controls.update();
    } else {
      glideActive = true;
    }
  }

  function setPreset(id, instant = false) {
    if (!PRESETS[id]) return;
    world.setPreset(id, instant);
    if (instant) {
      decor.setPreset(PRESETS[id], 1.0);
      companions.setPreset(PRESETS[id], 1.0);
      rituals.setPreset(PRESETS[id], 1.0);
    }
    syncHud();
  }

  // Wire HUD controls
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setPreset(btn.dataset.preset, false);
      audio.playChime(btn.dataset.preset === 'orangery' ? 523.25 : btn.dataset.preset === 'courtyard' ? 440.0 : 587.33);
    });
  });

  vistaBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setVista(Number(btn.dataset.vista), false);
      audio.playChime(493.88);
    });
  });

  zoomInBtn.addEventListener('click', () => zoomByFactor(0.68));
  zoomOutBtn.addEventListener('click', () => zoomByFactor(1.42));
  if (resetViewBtn) {
    resetViewBtn.addEventListener('click', () => {
      if (giftMacroActive) applyPose(GIFT_MACRO.pos, GIFT_MACRO.target, false);
      else setVista(currentVista, false);
      audio.playChime(440.0);
    });
  }
  overviewBtn.addEventListener('click', () => {
    if (overviewActive) setVista(currentVista, false);
    else setOverview(false);
    audio.playChime(392.0);
  });

  audioBtn.addEventListener('click', () => {
    const on = audio.toggle();
    if (on) {
      cat.preloadAudio();
      audio.setSanctuaryAmbience(!overviewActive && (currentVista === 6 || currentVista === 0));
    }
    syncAudioIcon();
  });

  // Tap vs Orbit raycasting
  let pDown = null;
  function updateNdc(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    _ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    _ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary) { pDown = null; return; }
    pDown = { x: e.clientX, y: e.clientY, t: performance.now() };
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!e.isPrimary) return;
    updateNdc(e.clientX, e.clientY);
    _raycaster.setFromCamera(_ndc, camera);
    camera.getWorldDirection(_camForward);
    _touchPlane.setFromNormalAndCoplanarPoint(_camForward, controls.target);
    if (_raycaster.ray.intersectPlane(_touchPlane, _hitPt)) {
      world.setTouchPoint(_hitPt, 0.72);
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!e.isPrimary || !pDown || e.target !== canvas || ui.isModalOpen()) {
      pDown = null;
      return;
    }
    const move = Math.hypot(e.clientX - pDown.x, e.clientY - pDown.y);
    pDown = null;
    if (move >= 18) return;

    updateNdc(e.clientX, e.clientY);
    _raycaster.setFromCamera(_ndc, camera);
    const hits = _raycaster.intersectObjects(world.interactive, false);

    if (hits.length > 0) {
      const hit = hits[0];
      const kind = hit.object.userData.interact;
      world.setTouchPoint(hit.point, 1.0);

      if (kind === 'cake') {
        if (world.state.candlesLit) extinguishCandlesFlow();
        else if (!world.isCakeCut()) cutCakeFlow();
        else {
          world.relightCandles();
          world.resetCakeCut();
          audio.playChime(659.25);
          syncDimForState();
          syncHud();
        }
      } else if (kind === 'cat') {
        petCatFlow();
      } else if (kind === 'bird') {
        companions.hopBird();
        audio.playBirdChirp();
        const sm = getSecretById('starmap');
        if (!discovered.has('starmap') && sm) ui.showWhisper(sm.animalLabel, sm.hint, 6400);
        else ui.showWhisper(loc.ui.birdLabel, loc.ui.birdWishHint, 6000);
      } else if (kind === 'envelope') {
        const opened = world.toggleEnvelope();
        audio.playChime(587.33);
        if (opened) {
          unlockSecret('envelope');
          ui.openNote({
            badge: loc.mainLetter.subtitle,
            title: loc.mainLetter.title,
            body: loc.mainLetter.body
          });
        }
      } else if (kind === 'jar') {
        world.triggerJar();
        audio.playChime(783.99);
        const note = loc.jarNotes[jarIdx % loc.jarNotes.length];
        jarIdx++;
        unlockSecret('jar');
        ui.openNote({
          badge: loc.jarBadge,
          title: loc.jarTitle,
          body: note
        });
      } else if (kind === 'gift') {
        if (!world.state.giftOpen) openGiftMacroFlow(false);
        else closeGiftFlow();
      } else if (kind === 'starmap') {
        triggerStarMapRitual();
      } else if (kind === 'balloon') {
        const bIdx = Number(hit.object.userData.idx) || 0;
        world.nudgeBalloon(bIdx);
        audio.playChime(523.25 + (bIdx % 4) * 55);
        ui.showWhisper(loc.balloonLabel, loc.balloonNotes[bIdx % loc.balloonNotes.length], 5800);
      } else if (kind === 'lotus') {
        world.triggerPondRipple(hit.uv, hit.point);
        companions.attractKoiToPondPoint(hit.point);
        world.attractButterfliesToPoint(hit.point, 4.5);
        openLotusNote(hit.object.userData.idx);
      } else if (kind === 'pond') {
        world.triggerPondRipple(hit.uv, hit.point);
        companions.attractKoiToPondPoint(hit.point);
        audio.playChime(392.0);
        ui.showWhisper(loc.ui.koiLabel, loc.ui.pondWhisper, 5400);
      } else if (kind === 'butterfly') {
        world.flutterButterfly(hit.object.userData.idx);
        audio.playButterflyFlutter();
        cat.addAffection(2);
        syncCatMoodUI();
        ui.showWhisper(loc.butterflyLabel, loc.butterflyWhispers[bfWhisperIdx++ % loc.butterflyWhispers.length], 5400);
      } else if (kind === 'meteor') {
        if (rituals.catchMeteor(hit.object.userData.idx)) {
          audio.playMeteorWish();
          cat.setMood('awed');
          cat.addAffection(3);
          syncCatMoodUI();
          ui.showWhisper(loc.meteorLabel, loc.shootingStarWishes[meteorWishIdx++ % loc.shootingStarWishes.length], 6400);
        }
      }
      return;
    }

    _raycaster.ray.at(9.5, _hitPt);
    world.setTouchPoint(_hitPt, 1.0);
    if ((currentVista === 5 || currentVista === 6) && _hitPt.y > 1.4) {
      ui.openWishDrawer();
    } else if (_hitPt.y > 1.8) {
      world.launchLantern(_hitPt.x, Math.max(1.6, _hitPt.y), _hitPt.z);
      audio.playLanternArp();
    }
  });

  canvas.addEventListener('pointercancel', () => { pDown = null; });

  window.addEventListener('resize', () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    dpr = Math.min(window.devicePixelRatio || 1, w < 900 ? 1.75 : 2);
    camera.aspect = aspect;
    camera.fov = fovForAspect(aspect);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
    world.setPixelRatioUniform(dpr);
  });

  let contextLost = false;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    contextLost = true;
    contextLostBtn.hidden = false;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    contextLostBtn.hidden = true;
  });
  contextLostBtn.addEventListener('click', () => window.location.reload());

  applyVistaLimits(0, false);
  syncHud();
  try {
    await renderer.compileAsync(scene, camera);
  } finally {
    ui.setWorldReady(true);
    syncCatMoodUI();
    setTimeout(startDeferredAssets, 250);
  }

  const timer = new THREE.Timer();
  timer.connect(document);
  let lastFrameMs = performance.now();

  function frame() {
    requestAnimationFrame(frame);
    if (contextLost) return;
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.05);
    const nowMs = performance.now();
    const realDt = Math.min(0.35, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;
    const elapsed = timer.getElapsed();

    if (arrivalSwoop.active) {
      const t = Math.min(1, (nowMs - arrivalSwoop.startMs) / arrivalSwoop.dur);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(arrivalSwoop.fromPos, arrivalSwoop.toPos, ease);
      controls.target.lerpVectors(arrivalSwoop.fromTarget, arrivalSwoop.toTarget, ease);
      if (t >= 1) {
        arrivalSwoop.active = false;
        applyVistaLimits(0, false);
      }
    } else if (glideActive) {
      const k = 1 - Math.exp(-4.4 * realDt);
      camera.position.lerp(glidePos, k);
      controls.target.lerp(glideTarget, k);
      if (camera.position.distanceTo(glidePos) < 0.015 && controls.target.distanceTo(glideTarget) < 0.015) {
        camera.position.copy(glidePos);
        controls.target.copy(glideTarget);
        glideActive = false;
      }
    }

    controls.update();
    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -11, 11);
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.12, 14.0);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -26, 14);
    camera.position.y = Math.max(0.45, camera.position.y);

    const activePreset = PRESETS[world.state.presetId];
    const ca = 1 - Math.exp(-3.4 * dt);
    world.update(elapsed, dt);
    decor.setPreset(activePreset, ca);
    companions.setPreset(activePreset, ca);
    rituals.setPreset(activePreset, ca);
    decor.update(elapsed, dt);
    rituals.update(elapsed, dt);
    fireworks.update(elapsed, dt);
    cat.update(dt);
    companions.update(elapsed, dt);
    composer.render();
  }

  requestAnimationFrame(frame);

  window.__WORLD_DEBUG__ = {
    enterWorld: () => {
      arrivalSwoop.active = false;
      ui.hideWelcomeGate();
      setVista(0, true);
      audio.enable();
      cat.preloadAudio();
      syncAudioIcon();
      syncCatMoodUI();
    },
    setVista: (i, instant = true) => setVista(i, instant),
    setPreset: (id, instant = true) => setPreset(id, instant),
    setZoom: (dist) => setZoomDistance(dist, true),
    setOverview: (instant = true) => setOverview(instant),
    openGiftMacro: (instant = true) => { currentVista = 2; openGiftMacroFlow(instant); },
    closeGift: () => closeGiftFlow(),
    tapLotus: (idx = 0) => openLotusNote(idx),
    playWithCat: () => {
      ui.setCatBarVisible(true);
      const d = cat.playWithStarToy();
      if (d) world.attractButterfliesToPoint(d, 4.5);
      syncCatMoodUI();
    },
    previewSanctuaryWithMeteor: () => {
      setVista(6, true);
      cat.root.position.copy(world.catAnchorPoints.sanctuary);
      cat.cozyRest(null, MOON_VIEW);
      syncCatMoodUI();
      rituals.debugSpawnHeroMeteor();
    },
    toggleCandles: () => {
      if (world.state.candlesLit) extinguishCandlesFlow();
      else { world.relightCandles(); world.resetCakeCut(); syncDimForState(); syncHud(); }
      return world.state.candlesLit;
    },
    extinguishCandles: () => extinguishCandlesFlow(),
    cutCake: () => cutCakeFlow(),
    launchFireworks: () => launchFireworksFlow(),
    previewFireworksNaba: () => {
      arrivalSwoop.active = false;
      currentVista = 5;
      overviewActive = false;
      world.setCeremonyDim(0.18);
      decor.setDimFactor(0.18);
      audio.setSanctuaryAmbience(false);
      rituals.setAmbientSkyPreview(false, true);
      rituals.setSanctuaryMode(false);
      applyVistaLimits(5, true);
      applyPose(FIREWORKS_POSE.pos, FIREWORKS_POSE.target, true);
      world.snapButterfliesToFinale();
      fireworks.debugSeek(9.6);
      syncHud();
    },
    triggerStarMap: () => triggerStarMapRitual(),
    finishStarMapInstant: () => {
      rituals.triggerStarMap();
      rituals.finishRisingPaper();
      currentVista = 4;
      applyVistaLimits(4, true);
      applyPose(STARMAP_SKY.pos, STARMAP_SKY.target, true);
      unlockSecret('starmap');
      syncHud();
    },
    showSkyMapPose: () => {
      applyVistaLimits(4, true);
      applyPose(STARMAP_SKY.pos, STARMAP_SKY.target, true);
    },
    setLang: (lang) => setLanguage(lang, false),
    openMusicDrawer: () => ui.openMusicDrawer(),
    closeMusicDrawer: () => ui.closeMusicDrawer(),
    selectTrack: (id, autoPlay = true) => {
      audio.selectTrack(id, autoPlay);
      syncAudioIcon();
    },
    getMusicState: () => audio.getMusicState(),
    renderKeepsakePreview: (opts = {}) =>
      renderKeepsakeCard({
        lang: opts.lang || currentLang,
        wishText: opts.wishText || lastUserWish || loc.defaultWish,
        discoveredCount: opts.discoveredCount ?? discovered.size,
        totalSecrets: loc.secrets.length,
        presetId: opts.presetId || world.state.presetId
      }).toDataURL('image/png'),
    launchWish: (text = loc.defaultWish, mode = 'lantern') => launchWishFlow({ text, mode }),
    openAllProps: () => world.openAllProps(),
    followCat: () => followCatFlow(),
    getPresets: () => [...PRESET_ORDER],
    getStats: () => ({
      lang: currentLang,
      music: audio.getMusicState(),
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      preset: world.state.presetId,
      vista: currentVista,
      overview: overviewActive,
      giftOpen: world.state.giftOpen,
      candlesLit: world.state.candlesLit,
      cakeCut: world.isCakeCut(),
      dimFactor: Number(world.state.dimFactor.toFixed(2)),
      discoveredCount: discovered.size,
      foundLotusesCount: foundLotuses.size,
      meteorCount: rituals.getActiveMeteorCount(),
      starMapOpen: rituals.isStarMapOpen(),
      starMapState: rituals.getStarMapState(),
      fireworks: fireworks.getDebugInfo(),
      companions: companions.getDebugInfo(),
      hdrLoaded,
      catLoaded: cat.isLoaded(),
      catMood: cat.getMood(),
      catAffection: cat.getAffection(),
      catDebug: cat.getDebugInfo(),
      decorLoaded: decor.isLoaded(),
      decorCount: decor.getLoadedCount(),
      welcomeOpen: ui.isWelcomeOpen(),
      cameraDistance: Number(camera.position.distanceTo(controls.target).toFixed(2)),
      viewport: [window.innerWidth, window.innerHeight]
    })
  };
}

init().catch((err) => {
  console.error('3D world init failed:', err);
  const b = document.getElementById('btn-enter-world');
  if (b) {
    b.disabled = false;
    b.dataset.ready = 'true';
  }
});
