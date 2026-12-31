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
import { createWorldUI } from './ui.js';
import {
  MAIN_LETTER,
  JAR_NOTES,
  BALLOON_NOTE,
  DEFAULT_WISH,
  TREASURE_SECRETS,
  UI_TEXT
} from './messages.js';

const VISTAS = [
  {
    // 0: Moonlit Garden, Pond, Koi, Cat & Entrance Vases
    portrait: { pos: [0.95, 2.25, 13.9], target: [-0.45, 1.50, 2.4] },
    landscape: { pos: [0.9, 2.1, 12.4], target: [-0.45, 1.50, 2.4] }
  },
  {
    // 1: Pavilion Entrance Arches & Antique Chandelier
    portrait: { pos: [0.0, 2.15, 6.6], target: [0.0, 1.75, 0.0] },
    landscape: { pos: [0.0, 2.0, 5.4], target: [0.0, 1.72, 0.0] }
  },
  {
    // 2: Celebration Dining Table, Cake, Jar, Letter & Crystal Music Box (Gift #1)
    portrait: { pos: [0.04, 2.44, 4.45], target: [0.0, 1.24, -0.02] },
    landscape: { pos: [0.15, 2.08, 2.65], target: [0.0, 1.24, -0.02] }
  },
  {
    // 3: Classic Console & Celestial Star-Map Atlas (Gift #2)
    portrait: { pos: [1.25, 2.18, -1.15], target: [2.75, 1.15, -2.85] },
    landscape: { pos: [1.45, 2.02, -1.45], target: [2.75, 1.15, -2.85] }
  },
  {
    // 4: Panoramic Sky Terrace, White Moon Bird, Cat, Moon & Wish Flight
    portrait: { pos: [0.05, 1.82, -4.18], target: [0.55, 2.38, -16.0] },
    landscape: { pos: [0.05, 1.85, -4.35], target: [0.55, 2.38, -16.0] }
  }
];

const OVERVIEW = { pos: [8.8, 8.6, 17.2], target: [-0.2, 1.2, 2.2] };
const MIN_DIST = 0.55;
const MAX_DIST = 24.0;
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

async function init() {
  const canvas = document.getElementById('world-canvas');
  const loadingVeil = document.getElementById('loading-veil');
  const contextLostBtn = document.getElementById('context-lost-btn');
  const audioBtn = document.getElementById('btn-audio');
  const contextBtn = document.getElementById('btn-context');
  const zoomInBtn = document.getElementById('btn-zoom-in');
  const zoomOutBtn = document.getElementById('btn-zoom-out');
  const overviewBtn = document.getElementById('btn-overview');
  const prevBtn = document.getElementById('btn-prev');
  const nextBtn = document.getElementById('btn-next');
  const presetBtns = Array.from(document.querySelectorAll('[data-preset]'));
  const vistaBtns = Array.from(document.querySelectorAll('[data-vista]'));

  const audio = createWorldAudio();

  const w0 = Math.max(1, window.innerWidth);
  const h0 = Math.max(1, window.innerHeight);
  const aspect0 = w0 / h0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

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

  // Instant RoomEnvironment IBL fallback until real nocturnal HDR finishes loading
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

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...initialPose.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableRotate = true;
  controls.rotateSpeed = 0.68;
  controls.enableZoom = true;
  controls.zoomSpeed = 0.95;
  controls.enablePan = true;
  controls.panSpeed = 0.72;
  controls.screenSpacePanning = false;
  controls.minDistance = MIN_DIST;
  controls.maxDistance = MAX_DIST;
  controls.minPolarAngle = 0.14;
  controls.maxPolarAngle = Math.PI * 0.68;
  controls.touches = {
    ONE: THREE.TOUCH.ROTATE,
    TWO: THREE.TOUCH.DOLLY_PAN
  };
  controls.update();

  // Half-float MSAA post-processing composer (bloom restricted to flames/moon/lanterns)
  const renderTarget = new THREE.WebGLRenderTarget(w0, h0, {
    type: THREE.HalfFloatType,
    samples: renderer.capabilities.isWebGL2 ? 2 : 0
  });
  const composer = new EffectComposer(renderer, renderTarget);
  composer.setPixelRatio(dpr);
  composer.setSize(w0, h0);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(w0, h0), 0.28, 0.45, 0.92);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  let hdrLoaded = false;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const pbr = await loadPBRMaps(maxAniso);
  const world = buildWorld({ scene, pbr, initialPresetId: 'orangery' });
  world.setPixelRatioUniform(dpr);

  const decor = loadWorldDecor({
    scene,
    preset: PRESETS.orangery,
    createHeroTulipBouquet: world.createHeroTulipBouquet,
    maxAnisotropy: maxAniso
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
    glowTex: world.glowTex
  });
  const rituals = createRituals({
    scene,
    interactive: world.interactive,
    preset: PRESETS.orangery,
    glowTex: world.glowTex,
    consoleTopAnchor: decor.consoleTopAnchor
  });
  decor.ready.then(() => {
    rituals.syncConsoleAnchor(decor.consoleTopAnchor);
  });

  // Load real Poly Haven CC0 nocturnal HDRI asynchronously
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
    () => {
      // Keep RoomEnvironment fallback silently if HDR fails to load
    }
  );

  // State & camera glide helpers
  let currentVista = 0;
  let overviewActive = false;
  let glideActive = false;
  let jarIdx = 0;
  let starMapTimer = 0;
  const discovered = new Set();
  const secretById = new Map(TREASURE_SECRETS.map((s) => [s.id, s]));

  const glidePos = new THREE.Vector3().copy(camera.position);
  const glideTarget = new THREE.Vector3().copy(controls.target);
  const _dir = new THREE.Vector3();
  const _hitPt = new THREE.Vector3();
  const _raycaster = new THREE.Raycaster();
  const _ndc = new THREE.Vector2();
  const _touchPlane = new THREE.Plane();
  const _camForward = new THREE.Vector3();

  function getNextSecret() {
    return TREASURE_SECRETS.find((s) => !discovered.has(s.id)) || null;
  }

  let ui = null;
  let micDetector = null;

  function syncGuideFirefly() {
    const next = getNextSecret();
    companions.setGuideTarget(next ? next.guideAnchor : null);
    if (ui) ui.updateDiscoveryCount(discovered.size, TREASURE_SECRETS.length);
  }

  function unlockSecret(id) {
    if (!secretById.has(id)) return false;
    const isNew = !discovered.has(id);
    if (isNew) {
      discovered.add(id);
      syncGuideFirefly();
    }
    return isNew;
  }

  function stopMicUI() {
    if (micDetector) micDetector.stop();
    if (ui) {
      ui.setMicActive(false);
      ui.setMicLevel(0);
    }
  }

  function extinguishCandlesFlow() {
    if (!world.state.candlesLit) return false;
    world.extinguishCandles();
    stopMicUI();
    audio.playWhoosh();
    cat.reactToWind();
    const s = secretById.get('candles');
    unlockSecret('candles');
    if (ui && s) ui.showWhisper(s.animalLabel, s.note, 6200);
    syncHud();
    return true;
  }

  function triggerStarMapRitual() {
    rituals.triggerStarMap();
    audio.playLanternArp();
    const s = secretById.get('starmap');
    unlockSecret('starmap');
    syncHud();
    if (ui) ui.showWhisper(s ? s.animalLabel : 'طائر القمر', UI_TEXT.starMapRising, 6000);
    if (starMapTimer) clearTimeout(starMapTimer);
    starMapTimer = setTimeout(() => {
      if (currentVista === 3 && !overviewActive) {
        applyPose([0.10, 1.92, -4.5], [4.0, 7.6, -18.0], false);
      }
    }, 2200);
  }

  function launchWishFlow({ text, mode }) {
    const wishText = (text || '').trim() || DEFAULT_WISH;
    const carrier = mode === 'crane' ? 'crane' : 'lantern';
    if (currentVista !== 4) setVista(4, false);
    rituals.launchWish({ text: wishText, mode: carrier, startPos: WISH_START });
    audio.playLanternArp();
    if (ui) {
      ui.showWhisper(
        carrier === 'crane' ? UI_TEXT.carrierCrane : UI_TEXT.carrierLantern,
        carrier === 'crane' ? UI_TEXT.wishLaunchedCrane : UI_TEXT.wishLaunchedLantern,
        5200
      );
    }
  }

  micDetector = createMicBreathDetector({
    onIntensity: (lv) => {
      world.setBreathLean(lv);
      if (ui) ui.setMicLevel(lv);
    },
    onBlowComplete: () => {
      extinguishCandlesFlow();
    },
    onDenied: () => {
      stopMicUI();
      if (ui) ui.showWhisper('القطة', UI_TEXT.micDenied, 5200);
    }
  });

  ui = createWorldUI({
    onBlowMic: async () => {
      if (!world.state.candlesLit) return;
      if (micDetector.isActive()) {
        stopMicUI();
        return;
      }
      ui.setMicActive(true);
      const ok = await micDetector.start();
      if (!ok) ui.setMicActive(false);
    },
    onBlowTap: () => {
      extinguishCandlesFlow();
    },
    onOpenStarMap: () => {
      triggerStarMapRitual();
    },
    onLaunchWish: launchWishFlow,
    onOpenSecretFromJournal: (secret) => {
      if (!secret) return;
      setVista(secret.vistaIndex, false);
      if (discovered.has(secret.id)) {
        ui.openNote({
          badge: secret.animalLabel,
          title: secret.title,
          body: secret.id === 'envelope' ? MAIN_LETTER.body : secret.note
        });
      } else {
        ui.showWhisper(secret.animalLabel, secret.hint, 6400);
      }
    }
  });

  ui.setJournalProvider(() => ({
    secrets: TREASURE_SECRETS,
    discovered,
    nextSecret: getNextSecret()
  }));
  syncGuideFirefly();

  controls.addEventListener('start', () => {
    glideActive = false;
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

    const isCakeContext = !overviewActive && currentVista === 2;
    contextBtn.dataset.mode = isCakeContext ? 'candles' : 'lantern';
    contextBtn.setAttribute('aria-label', isCakeContext ? 'إطفاء أو إشعال الشموع' : 'إطلاق أمنية للسماء');
    contextBtn.classList.toggle('is-candles-out', isCakeContext && !world.state.candlesLit);
    if (ui) {
      ui.setCandleBarVisible(isCakeContext && world.state.candlesLit);
      ui.setStarMapBarVisible(!overviewActive && currentVista === 3, rituals.isStarMapOpen());
    }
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

  function setVista(index, instant = false) {
    if (starMapTimer) {
      clearTimeout(starMapTimer);
      starMapTimer = 0;
    }
    currentVista = ((index % VISTAS.length) + VISTAS.length) % VISTAS.length;
    overviewActive = false;
    if (currentVista !== 2) stopMicUI();
    if (currentVista !== 3) rituals.finishRisingPaper();
    const pose = getVistaPose(currentVista, camera.aspect);
    applyPose(pose.pos, pose.target, instant);
    const ap = world.catAnchorPoints;
    if (currentVista === 0) cat.walkTo(ap.garden, 'SIT', camera.position);
    else if (currentVista === 1) cat.walkTo(ap.entrance, 'SIT', camera.position);
    else if (currentVista === 2) cat.walkTo(ap.tableSide, 'SIT', CAKE_POS);
    else if (currentVista === 3) cat.walkTo(ap.lectern, 'SIT', CONSOLE_POS);
    else if (currentVista === 4) cat.walkTo(ap.terrace, 'SIT', MOON_VIEW);
    syncHud();
  }

  function setOverview(instant = false) {
    overviewActive = true;
    stopMicUI();
    applyPose(OVERVIEW.pos, OVERVIEW.target, instant);
    syncHud();
  }

  function zoomByFactor(factor, instant = false) {
    _dir.subVectors(camera.position, controls.target);
    const curDist = Math.max(0.01, _dir.length());
    const nextDist = THREE.MathUtils.clamp(curDist * factor, MIN_DIST, MAX_DIST);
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
    const d = THREE.MathUtils.clamp(dist, MIN_DIST, MAX_DIST);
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

  prevBtn.addEventListener('click', () => {
    setVista(currentVista - 1, false);
    audio.playChime(440.0);
  });
  nextBtn.addEventListener('click', () => {
    setVista(currentVista + 1, false);
    audio.playChime(523.25);
  });

  zoomInBtn.addEventListener('click', () => zoomByFactor(0.64));
  zoomOutBtn.addEventListener('click', () => zoomByFactor(1.52));
  overviewBtn.addEventListener('click', () => {
    if (overviewActive) setVista(currentVista, false);
    else setOverview(false);
    audio.playChime(392.0);
  });

  audioBtn.addEventListener('click', () => {
    const on = audio.toggle();
    if (on) cat.preloadAudio();
    audioBtn.classList.toggle('is-active', on);
    audioBtn.setAttribute('aria-pressed', String(on));
  });

  contextBtn.addEventListener('click', () => {
    if (!overviewActive && currentVista === 2) {
      if (world.state.candlesLit) {
        extinguishCandlesFlow();
      } else {
        world.relightCandles();
        audio.playChime(659.25);
        syncHud();
      }
    } else {
      ui.openWishDrawer();
    }
  });

  // Tap vs Orbit raycasting + organic firefly/butterfly touch trail
  let pDown = null;
  function updateNdc(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    _ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    _ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary) {
      pDown = null;
      return;
    }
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
    const dtMs = performance.now() - pDown.t;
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
        else {
          world.relightCandles();
          audio.playChime(659.25);
          syncHud();
        }
      } else if (kind === 'cat') {
        cat.pet();
        audio.playChime(783.99);
        const next = getNextSecret();
        if (next) ui.showWhisper(next.animalLabel, next.hint, 6000);
        else ui.showWhisper('القطة', UI_TEXT.journalAllDone, 5200);
      } else if (kind === 'bird') {
        companions.hopBird();
        audio.playBirdChirp();
        const sm = secretById.get('starmap');
        if (!discovered.has('starmap') && sm) ui.showWhisper(sm.animalLabel, sm.hint, 6200);
        else ui.showWhisper('طائر القمر', UI_TEXT.birdWishHint, 5800);
      } else if (kind === 'envelope') {
        const opened = world.toggleEnvelope();
        audio.playChime(587.33);
        if (opened) {
          unlockSecret('envelope');
          ui.openNote({
            badge: MAIN_LETTER.subtitle,
            title: MAIN_LETTER.title,
            body: MAIN_LETTER.body
          });
        }
      } else if (kind === 'jar') {
        world.triggerJar();
        audio.playChime(783.99);
        const note = JAR_NOTES[jarIdx % JAR_NOTES.length];
        jarIdx++;
        unlockSecret('jar');
        ui.openNote({
          badge: 'جرة اليراعات',
          title: 'رسالة دافئة',
          body: note
        });
      } else if (kind === 'gift') {
        const opened = world.toggleGift();
        audio.playMusicBox(opened);
        if (opened) {
          audio.playLanternArp();
          const mb = secretById.get('musicbox');
          unlockSecret('musicbox');
          if (mb) ui.showWhisper(mb.animalLabel, mb.note, 6000);
        }
      } else if (kind === 'starmap') {
        triggerStarMapRitual();
      } else if (kind === 'balloon') {
        world.nudgeBalloon(hit.object.userData.idx);
        audio.playChime(523.25 + (hit.object.userData.idx % 4) * 55);
        ui.showWhisper('رسالة البالون', BALLOON_NOTE, 5400);
      } else if (kind === 'lotus') {
        world.triggerPondRipple(hit.uv);
        companions.attractKoiToPondPoint(hit.point);
        audio.playChime(659.25);
        const lt = secretById.get('lotus');
        unlockSecret('lotus');
        if (lt) {
          ui.openNote({
            badge: lt.animalLabel,
            title: lt.title,
            body: lt.note
          });
        }
      } else if (kind === 'pond') {
        world.triggerPondRipple(hit.uv);
        companions.attractKoiToPondPoint(hit.point);
        audio.playChime(392.0);
        ui.showWhisper('سمكات الكوي', UI_TEXT.pondWhisper, 4800);
      }
      return;
    }

    // Open sky tap: open wish drawer on Terrace (Vista 4) or launch gentle ambient sky lantern
    _raycaster.ray.at(9.5, _hitPt);
    world.setTouchPoint(_hitPt, 1.0);
    if (currentVista === 4 && _hitPt.y > 1.4) {
      ui.openWishDrawer();
    } else if (_hitPt.y > 1.8) {
      world.launchLantern(_hitPt.x, Math.max(1.6, _hitPt.y), _hitPt.z);
      audio.playLanternArp();
    }
  });

  canvas.addEventListener('pointercancel', () => {
    pDown = null;
  });

  // Responsive resize
  window.addEventListener('resize', () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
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

  // WebGL context loss / restore safety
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

  syncHud();
  try {
    await renderer.compileAsync(scene, camera);
  } finally {
    loadingVeil.classList.add('is-hidden');
    loadingVeil.dataset.ready = 'true';
  }

  // Opening warm cat welcome whisper gently guiding Naba to the first secret
  setTimeout(() => {
    const first = getNextSecret();
    if (first && currentVista === 0 && !ui.isModalOpen()) {
      ui.showWhisper(first.animalLabel, first.hint, 6800);
    }
  }, 1800);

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

    if (glideActive) {
      const k = 1 - Math.exp(-4.2 * realDt);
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
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.42, 14.0);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -18, 14);
    camera.position.y = Math.max(0.45, camera.position.y);

    const activePreset = PRESETS[world.state.presetId];
    const ca = 1 - Math.exp(-3.4 * dt);
    world.update(elapsed, dt);
    decor.setPreset(activePreset, ca);
    companions.setPreset(activePreset, ca);
    rituals.setPreset(activePreset, ca);
    decor.update(elapsed, dt);
    rituals.update(elapsed, dt);
    cat.update(dt);
    companions.update(elapsed, dt);
    composer.render();
  }

  requestAnimationFrame(frame);

  window.__WORLD_DEBUG__ = {
    setVista: (i, instant = true) => setVista(i, instant),
    setPreset: (id, instant = true) => setPreset(id, instant),
    setZoom: (dist) => setZoomDistance(dist, true),
    setOverview: (instant = true) => setOverview(instant),
    toggleCandles: () => {
      if (world.state.candlesLit) {
        extinguishCandlesFlow();
      } else {
        world.relightCandles();
        syncHud();
      }
      return world.state.candlesLit;
    },
    extinguishCandles: () => extinguishCandlesFlow(),
    triggerStarMap: () => triggerStarMapRitual(),
    launchWish: (text = DEFAULT_WISH, mode = 'lantern') => launchWishFlow({ text, mode }),
    openAllProps: () => world.openAllProps(),
    launchLantern: () => {
      const lx = (Math.random() - 0.5) * 4.2;
      world.launchLantern(lx, 2.2 + Math.random() * 0.9, -10.0 - Math.random() * 3.5);
    },
    getPresets: () => [...PRESET_ORDER],
    getStats: () => ({
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      preset: world.state.presetId,
      vista: currentVista,
      overview: overviewActive,
      candlesLit: world.state.candlesLit,
      discoveredCount: discovered.size,
      starMapOpen: rituals.isStarMapOpen(),
      hdrLoaded,
      catLoaded: cat.isLoaded(),
      catDebug: cat.getDebugInfo(),
      decorLoaded: decor.isLoaded(),
      decorCount: decor.getLoadedCount(),
      cameraDistance: Number(camera.position.distanceTo(controls.target).toFixed(2)),
      viewport: [window.innerWidth, window.innerHeight]
    })
  };
}

init().catch((err) => {
  console.error('World init failed:', err);
  const btn = document.getElementById('context-lost-btn');
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', () => window.location.reload());
  }
});
