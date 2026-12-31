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
import { createWorldAudio } from './audio.js';

const VISTAS = [
  {
    // 0: Moonlit Garden, Pond & Pavilion
    portrait: { pos: [0.95, 2.25, 13.9], target: [-0.45, 1.50, 2.4] },
    landscape: { pos: [0.9, 2.1, 12.4], target: [-0.45, 1.50, 2.4] }
  },
  {
    // 1: Pavilion Entrance Arches & Balloons
    portrait: { pos: [0.0, 2.05, 6.4], target: [0.0, 1.55, 0.0] },
    landscape: { pos: [0.0, 1.92, 5.2], target: [0.0, 1.55, 0.0] }
  },
  {
    // 2: Celebration Dining Table & Props
    portrait: { pos: [0.12, 2.48, 3.85], target: [0.0, 1.24, -0.02] },
    landscape: { pos: [0.15, 2.08, 2.65], target: [0.0, 1.24, -0.02] }
  },
  {
    // 3: Panoramic Sky Terrace, Moon & Lanterns
    portrait: { pos: [0.0, 1.92, -5.2], target: [1.6, 2.35, -16.0] },
    landscape: { pos: [0.0, 1.95, -5.4], target: [1.6, 2.35, -16.0] }
  }
];

const OVERVIEW = { pos: [8.8, 8.6, 17.2], target: [-0.2, 1.2, 2.2] };
const MIN_DIST = 0.55;
const MAX_DIST = 24.0;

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
  controls.maxPolarAngle = Math.PI * 0.488;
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

  let currentVista = 0;
  let overviewActive = false;
  let glideActive = false;
  const glidePos = new THREE.Vector3().copy(camera.position);
  const glideTarget = new THREE.Vector3().copy(controls.target);
  const _dir = new THREE.Vector3();
  const _hitPt = new THREE.Vector3();
  const _raycaster = new THREE.Raycaster();
  const _ndc = new THREE.Vector2();
  const _touchPlane = new THREE.Plane();
  const _camForward = new THREE.Vector3();

  controls.addEventListener('start', () => {
    glideActive = false;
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
    contextBtn.setAttribute('aria-label', isCakeContext ? 'Toggle candles' : 'Launch sky lantern');
    contextBtn.classList.toggle('is-candles-out', isCakeContext && !world.state.candlesLit);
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
    currentVista = ((index % VISTAS.length) + VISTAS.length) % VISTAS.length;
    overviewActive = false;
    const pose = getVistaPose(currentVista, camera.aspect);
    applyPose(pose.pos, pose.target, instant);
    syncHud();
  }

  function setOverview(instant = false) {
    overviewActive = true;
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
    audioBtn.classList.toggle('is-active', on);
    audioBtn.setAttribute('aria-pressed', String(on));
  });

  contextBtn.addEventListener('click', () => {
    if (!overviewActive && currentVista === 2) {
      const lit = world.toggleCandles();
      if (lit) audio.playChime(659.25);
      else audio.playWhoosh();
      syncHud();
    } else {
      const lx = (Math.random() - 0.5) * 4.5;
      const lz = currentVista === 3 ? -10.5 - Math.random() * 4.5 : -6.5 - Math.random() * 4.0;
      world.launchLantern(lx, 1.9 + Math.random() * 1.1, lz);
      audio.playLanternArp();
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
    if (!e.isPrimary || !pDown || e.target !== canvas) {
      pDown = null;
      return;
    }
    const move = Math.hypot(e.clientX - pDown.x, e.clientY - pDown.y);
    const dtMs = performance.now() - pDown.t;
    pDown = null;
    if (move >= 9 || dtMs >= 360) return;

    updateNdc(e.clientX, e.clientY);
    _raycaster.setFromCamera(_ndc, camera);
    const hits = _raycaster.intersectObjects(world.interactive, false);

    if (hits.length > 0) {
      const hit = hits[0];
      const kind = hit.object.userData.interact;
      world.setTouchPoint(hit.point, 1.0);
      if (kind === 'cake') {
        const lit = world.toggleCandles();
        if (lit) audio.playChime(659.25);
        else audio.playWhoosh();
        syncHud();
      } else if (kind === 'envelope') {
        world.toggleEnvelope();
        audio.playChime(587.33);
      } else if (kind === 'jar') {
        world.triggerJar();
        audio.playChime(783.99);
      } else if (kind === 'gift') {
        world.toggleGift();
        audio.playLanternArp();
      } else if (kind === 'balloon') {
        world.nudgeBalloon(hit.object.userData.idx);
        audio.playChime(523.25 + (hit.object.userData.idx % 4) * 55);
      } else if (kind === 'pond') {
        world.triggerPondRipple(hit.uv);
        audio.playChime(392.0);
      }
      return;
    }

    // Open sky / terrace tap launches a floating 3D sky lantern
    _raycaster.ray.at(9.5, _hitPt);
    world.setTouchPoint(_hitPt, 1.0);
    if (_hitPt.y > 1.8 || currentVista === 3) {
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

  const timer = new THREE.Timer();
  timer.connect(document);

  function frame() {
    requestAnimationFrame(frame);
    if (contextLost) return;
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.05);
    const elapsed = timer.getElapsed();

    if (glideActive) {
      const k = 1 - Math.exp(-3.8 * dt);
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
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.42, 4.4);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -11, 14);
    camera.position.y = Math.max(0.45, camera.position.y);

    world.update(elapsed, dt);
    composer.render();
  }

  requestAnimationFrame(frame);

  window.__WORLD_DEBUG__ = {
    setVista: (i, instant = true) => setVista(i, instant),
    setPreset: (id, instant = true) => setPreset(id, instant),
    setZoom: (dist) => setZoomDistance(dist, true),
    setOverview: (instant = true) => setOverview(instant),
    toggleCandles: () => {
      const lit = world.toggleCandles();
      syncHud();
      return lit;
    },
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
      hdrLoaded,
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
