import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const TAU = Math.PI * 2;
const MODEL_SCALE = 1.05;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (cur, target, rate, dt) => lerp(cur, target, 1 - Math.exp(-rate * dt));
const smoothstep = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

function pawCycle(phase) {
  const p = ((phase % 1) + 1) % 1;
  const support = 0.72;
  if (p < support) return { z: 0.105 - (0.21 * p) / support, lift: 0, stance: true };
  const k = (p - support) / (1 - support);
  return { z: -0.105 + 0.21 * smoothstep(k), lift: 0.056 * Math.sin(Math.PI * k), stance: false };
}

function createHeartSpriteTexture() {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = '#F6A6B8';
  ctx.shadowColor = 'rgba(246, 166, 184, 0.75)';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(32, 52);
  ctx.bezierCurveTo(10, 38, 6, 18, 20, 14);
  ctx.bezierCurveTo(27, 12, 32, 18, 32, 23);
  ctx.bezierCurveTo(32, 18, 37, 12, 44, 14);
  ctx.bezierCurveTo(58, 18, 54, 38, 32, 52);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const FACE_DELTAS = {
  Jaw_M: new THREE.Vector3(-0.0019, -0.0040, 0.0),
  LipDn_M_M: new THREE.Vector3(-0.0211, -0.0031, 0.0),
  LipDn1_R_L: new THREE.Vector3(-0.0182, -0.0033, 0.0),
  LipDn1_R_R: new THREE.Vector3(-0.0178, -0.0035, 0.0),
  LipDn2_R_L: new THREE.Vector3(-0.0158, -0.0035, 0.0),
  LipDn2_R_R: new THREE.Vector3(-0.0158, -0.0035, 0.0),
  LipDn3_R_L: new THREE.Vector3(-0.0138, -0.0031, 0.0),
  LipDn3_R_R: new THREE.Vector3(-0.0138, -0.0031, 0.0),
  LipUp_M_M: new THREE.Vector3(0.0018, -0.0003, 0.0),
  LipUp1_R_L: new THREE.Vector3(0.0016, 0.0002, 0.0),
  LipUp1_R_R: new THREE.Vector3(0.0016, 0.0002, 0.0),
  LipUp2_R_L: new THREE.Vector3(0.0016, -0.0002, 0.0),
  LipUp2_R_R: new THREE.Vector3(0.0016, -0.0002, 0.0),
  LipUp3_R_L: new THREE.Vector3(0.0038, -0.0002, 0.0),
  LipUp3_R_R: new THREE.Vector3(0.0042, -0.0002, 0.0),
  EyeLidUp1_R_L: new THREE.Vector3(-0.0044, 0.0009, -0.0005),
  EyeLidUp1_R_R: new THREE.Vector3(-0.0042, 0.0009, -0.0005),
  EyeLidUp2_R_L: new THREE.Vector3(-0.0036, 0.0034, -0.0004),
  EyeLidUp2_R_R: new THREE.Vector3(-0.0034, 0.0033, -0.0004),
  EyeLidDn1_R_L: new THREE.Vector3(0.0058, 0.0034, 0.0),
  EyeLidDn1_R_R: new THREE.Vector3(0.0058, 0.0034, 0.0),
  EyeLidDn2_R_L: new THREE.Vector3(0.0112, 0.0028, 0.0004),
  EyeLidDn2_R_R: new THREE.Vector3(0.0116, 0.0026, 0.0004)
};

function makeKnitTextures() {
  const cBump = document.createElement('canvas');
  cBump.width = 128; cBump.height = 128;
  const bCtx = cBump.getContext('2d');
  bCtx.fillStyle = '#5f5f5f';
  bCtx.fillRect(0, 0, 128, 128);

  const cMap = document.createElement('canvas');
  cMap.width = 128; cMap.height = 128;
  const mCtx = cMap.getContext('2d');
  mCtx.fillStyle = '#b95871';
  mCtx.fillRect(0, 0, 128, 128);

  for (let y = 0; y < 128; y += 10) {
    const stripe = (Math.floor(y / 20) % 2) === 0;
    for (let x = 0; x < 128; x += 8) {
      bCtx.strokeStyle = '#efefef';
      bCtx.lineWidth = 2.6;
      bCtx.beginPath();
      bCtx.moveTo(x + 1, y + 1);
      bCtx.lineTo(x + 4, y + 8);
      bCtx.lineTo(x + 7, y + 1);
      bCtx.stroke();

      mCtx.strokeStyle = stripe ? '#e39bae' : '#cf7088';
      mCtx.lineWidth = 2.5;
      mCtx.beginPath();
      mCtx.moveTo(x + 1, y + 1);
      mCtx.lineTo(x + 4, y + 8);
      mCtx.lineTo(x + 7, y + 1);
      mCtx.stroke();
    }
  }
  const map = new THREE.CanvasTexture(cMap);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(7, 2);
  map.colorSpace = THREE.SRGBColorSpace;
  const bump = new THREE.CanvasTexture(cBump);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(7, 2);
  return { map, bump };
}

function buildScarfProp() {
  const group = new THREE.Group();
  const { map, bump } = makeKnitTextures();
  const yarnMat = new THREE.MeshStandardMaterial({
    map,
    color: 0xffffff,
    roughness: 0.95,
    bumpMap: bump,
    bumpScale: 0.0045
  });
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.0115, 14, 34), yarnMat);
  collar.rotation.x = Math.PI / 2;
  collar.scale.set(0.96, 1.12, 1.0);
  collar.castShadow = true;
  group.add(collar);

  const trimRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.0585, 0.0032, 8, 34),
    new THREE.MeshStandardMaterial({ color: 0xf4e3e7, roughness: 0.96 })
  );
  trimRing.rotation.x = Math.PI / 2;
  trimRing.scale.set(0.96, 1.12, 1.0);
  trimRing.position.y = -0.006;
  group.add(trimRing);

  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.0135, 10, 8), yarnMat);
  knot.scale.set(1.15, 0.88, 0.82);
  knot.position.set(0.014, -0.015, 0.060);
  group.add(knot);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0.014, -0.018, 0.064);
  const tailMesh = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.068, 0.007), yarnMat);
  tailMesh.position.set(0, -0.032, 0.003);
  tailMesh.rotation.x = -0.28;
  tailPivot.add(tailMesh);
  group.add(tailPivot);
  return { group, tailPivot };
}

function buildCrownProp() {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xdcb054, metalness: 0.86, roughness: 0.22 });
  const pearlMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.18, metalness: 0.08 });
  const rubyMat = new THREE.MeshPhysicalMaterial({ color: 0xc93f5d, roughness: 0.14, clearcoat: 0.8 });

  const band = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.0038, 10, 28), goldMat);
  band.rotation.x = Math.PI / 2;
  band.position.y = 0.0035;
  g.add(band);

  const innerBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.024, 0.006, 16),
    new THREE.MeshStandardMaterial({ color: 0x7a2138, roughness: 0.8 })
  );
  innerBase.position.y = 0.004;
  g.add(innerBase);

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * TAU;
    const h = i === 0 ? 0.026 : 0.019;
    const tine = new THREE.Mesh(new THREE.ConeGeometry(0.0068, h, 4), goldMat);
    tine.position.set(Math.sin(ang) * 0.023, 0.006 + h * 0.45, Math.cos(ang) * 0.023);
    tine.rotation.y = ang;
    g.add(tine);

    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.0032, 8, 6), pearlMat);
    pearl.position.set(Math.sin(ang) * 0.0235, 0.006 + h * 0.92, Math.cos(ang) * 0.0235);
    g.add(pearl);
  }
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.0046, 0), rubyMat);
  gem.position.set(0, 0.006, 0.0275);
  g.add(gem);
  return g;
}

function createSharedCatAudio(isAudioEnabled) {
  let ctx = null;
  const buffers = { purr: null, meow: null };
  const loading = { purr: false, meow: false };
  let purrTimer = null;
  let purrNode = null;

  function getCtx() {
    if (!isAudioEnabled || !isAudioEnabled()) return null;
    try {
      if (!ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        ctx = new Ctx();
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    } catch {
      return null;
    }
  }

  function ensureBuffer(key, urls, c) {
    if (!c || buffers[key] || loading[key]) return;
    loading[key] = true;
    (async () => {
      for (const u of urls) {
        try {
          const r = await fetch(u);
          if (!r.ok) continue;
          const ab = await r.arrayBuffer();
          buffers[key] = await c.decodeAudioData(ab);
          loading[key] = false;
          return;
        } catch {}
      }
      loading[key] = false;
    })();
  }

  function stopPurr() {
    if (purrTimer) { clearTimeout(purrTimer); purrTimer = null; }
    if (purrNode && ctx) {
      try {
        const now = ctx.currentTime;
        purrNode.gain.gain.cancelScheduledValues(now);
        purrNode.gain.gain.setValueAtTime(Math.max(0.0001, purrNode.gain.gain.value), now);
        purrNode.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        purrNode.src.stop(now + 0.28);
      } catch {}
      purrNode = null;
    }
  }

  function playPurr(ms = 2200) {
    const c = getCtx();
    if (!c) return;
    ensureBuffer('purr', ['world-assets/cat_purr.ogg', 'world-assets/cat_purr.mp3'], c);
    if (purrNode || !buffers.purr) return;
    try {
      const now = c.currentTime;
      const gain = c.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.45, now + 0.2);
      const src = c.createBufferSource();
      src.buffer = buffers.purr;
      src.loop = true;
      src.connect(gain);
      gain.connect(c.destination);
      src.start(now);
      purrNode = { src, gain };
      purrTimer = setTimeout(stopPurr, ms);
    } catch {}
  }

  function playMeow() {
    const c = getCtx();
    if (!c) return;
    ensureBuffer('meow', ['world-assets/cat_meow.ogg', 'world-assets/cat_meow.mp3'], c);
    if (buffers.meow) {
      try {
        const g = c.createGain();
        g.gain.value = 0.45;
        const src = c.createBufferSource();
        src.buffer = buffers.meow;
        src.playbackRate.value = 0.96 + Math.random() * 0.08;
        src.connect(g);
        g.connect(c.destination);
        src.start(c.currentTime);
        return;
      } catch {}
    }
    try {
      const now = c.currentTime;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(520, now);
      o.frequency.exponentialRampToValueAtTime(750, now + 0.14);
      o.frequency.exponentialRampToValueAtTime(480, now + 0.48);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.09, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      o.connect(g);
      g.connect(c.destination);
      o.start(now);
      o.stop(now + 0.55);
    } catch {}
  }

  return {
    playPurr,
    playMeow,
    preload: () => {
      const c = getCtx();
      if (c) {
        ensureBuffer('purr', ['world-assets/cat_purr.ogg', 'world-assets/cat_purr.mp3'], c);
        ensureBuffer('meow', ['world-assets/cat_meow.ogg', 'world-assets/cat_meow.mp3'], c);
      }
    }
  };
}

/**
 * Shared-scene 93-bone articulated 3D domestic cat (Stage C enhanced).
 * Full adorable behavior suite: SIT, WALK, PETTING, MEOW, WIND_BLOWN, DANCE,
 * STRETCH (bow + yawn + tongue), GROOM (paw wash), JUMP (joyful hop arc), EAT, SLEEP,
 * autonomous idle charm every 11-18s, floating 3D rose-gold hearts, and guideTo()!
 */
export function createSharedCat({ scene, interactive, getGroundY, initialPos, maxAnisotropy = 4, isAudioEnabled }) {
  const catRoot = new THREE.Group();
  if (initialPos) catRoot.position.copy(initialPos);
  catRoot.rotation.y = 0.25;
  scene.add(catRoot);

  const visual = new THREE.Group();
  visual.scale.setScalar(MODEL_SCALE);
  catRoot.add(visual);

  const hitProxy = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.48, 0.76),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitProxy.position.set(0, 0.24, 0);
  hitProxy.userData = { interact: 'cat' };
  catRoot.add(hitProxy);
  interactive.push(hitProxy);

  // 8 floating 3D rose-gold / champagne hearts spawned on pet, guide, or cake celebration
  const heartTex = createHeartSpriteTexture();
  const hearts = [];
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.SpriteMaterial({
      map: heartTex,
      color: i % 2 === 0 ? '#F9AFC2' : '#FFE4AE',
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(0.11, 0.11, 1);
    scene.add(sp);
    hearts.push({ sprite: sp, mat, age: 99, ox: 0, oy: 0, oz: 0, vx: 0, phase: i * 1.3 });
  }

  function spawnHearts(count = 5) {
    const n = Math.min(hearts.length, count);
    for (let i = 0; i < n; i++) {
      const h = hearts[i];
      h.ox = catRoot.position.x + (Math.random() - 0.5) * 0.28;
      h.oy = catRoot.position.y + 0.42;
      h.oz = catRoot.position.z + (Math.random() - 0.5) * 0.24;
      h.vx = (Math.random() - 0.5) * 0.18;
      h.age = -i * 0.12;
    }
  }

  const audio = createSharedCatAudio(isAudioEnabled);
  const bonesByName = new Map();
  let rest = [];
  const prevPose = new Map();
  let chains = [];
  let tailBones = [];
  let rootBone = null;
  let neckBone = null;
  let neck2Bone = null;
  let skullBone = null;
  let scarfTailPivot = null;
  let scarfMount = null;
  let headRestYawOffset = 0;
  let loaded = false;

  const coatUniform = { value: 1.0 };
  const zAxisHead = new THREE.Vector3(0, 0, 1);

  let state = 'SIT';
  let arriveState = 'SIT';
  let mood = 'curious';
  let affection = 35;
  let stateTime = 0;
  let clock = 0;
  let phase = 0;
  let walking = false;
  const walkGoal = new THREE.Vector3().copy(catRoot.position);
  let lookAtPoint = new THREE.Vector3(0.95, 2.25, 13.9);
  const baseWalkSpeed = 1.75;
  let curWalkSpeed = baseWalkSpeed;
  let nextBlinkAt = 2.6 + Math.random() * 2.2;
  let blinkProg = -1;
  let nextTwitchAt = 3.4 + Math.random() * 3.0;
  let twitchProg = -1;
  let nextIdleCharmAt = 11.5 + Math.random() * 6.5;
  let curMouthOpen = 0;
  let curTongueOut = 0;
  let curEyeClose = 0;
  let curHappy = 0;
  let curGrumpy = 0;

  // Interactive Golden-Rose Star-Orb Toy (visible only during play, zero extra PointLight)
  const toyGroup = new THREE.Group();
  toyGroup.visible = false;
  const toyMat = new THREE.MeshStandardMaterial({
    color: '#FFE5AD',
    emissive: '#F8A9B8',
    emissiveIntensity: 1.45,
    roughness: 0.22,
    metalness: 0.4
  });
  const toyOrb = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), toyMat);
  const toyHaloMat = new THREE.SpriteMaterial({
    map: heartTex,
    color: '#FFE4AE',
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const toyHalo = new THREE.Sprite(toyHaloMat);
  toyHalo.scale.set(0.24, 0.24, 1);
  toyGroup.add(toyOrb, toyHalo);
  scene.add(toyGroup);
  const toyState = {
    active: false,
    phase: 'idle', // 'toss' | 'rest'
    t: 0,
    dur: 0.72,
    from: new THREE.Vector3(),
    to: new THREE.Vector3()
  };

  function addAffection(delta = 0) {
    affection = clamp(affection + delta, 0, 100);
    return affection;
  }

  function setMood(nextMood) {
    mood = nextMood || 'curious';
    return mood;
  }

  const jumpArc = { active: false, t: 0, dur: 0.62 };
  const w = { walk: 0, sit: 1, pet: 0, meow: 0, wind: 0, dance: 0, stretch: 0, groom: 0, jump: 0, eat: 0, sleep: 0 };

  const boneByPrefix = (prefix) => {
    for (const [k, b] of bonesByName) if (k.startsWith(prefix)) return b;
    return null;
  };
  const vPoint = (obj) => visual.worldToLocal(obj.getWorldPosition(V()));
  const setVPoint = (obj, p) => {
    obj.position.copy(obj.parent.worldToLocal(visual.localToWorld(p.clone())));
    obj.updateMatrixWorld(true);
  };
  const turnVisual = (b, rx, ry = 0, rz = 0) => {
    if (!b) return;
    b.updateWorldMatrix(true, false);
    const axes = visual.getWorldQuaternion(new THREE.Quaternion());
    const delta = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'));
    delta.premultiply(axes).multiply(axes.clone().invert());
    const world = b.getWorldQuaternion(new THREE.Quaternion()).premultiply(delta);
    b.quaternion.copy(b.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(world));
    b.updateMatrixWorld(true);
  };
  const turnLocalHeading = (b, pitch, yaw = 0, roll = 0, headingYaw = 0) => {
    if (!b) return;
    b.updateWorldMatrix(true, false);
    const axes = visual.getWorldQuaternion(new THREE.Quaternion())
      .multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), headingYaw));
    const delta = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ'));
    delta.premultiply(axes).multiply(axes.clone().invert());
    const world = b.getWorldQuaternion(new THREE.Quaternion()).premultiply(delta);
    b.quaternion.copy(b.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(world));
    b.updateMatrixWorld(true);
  };
  const aimBone = (b, child, targetWorld) => {
    const origin = b.getWorldPosition(V());
    const from = child.getWorldPosition(V()).sub(origin).normalize();
    const to = targetWorld.clone().sub(origin).normalize();
    if (from.lengthSq() < 1e-6 || to.lengthSq() < 1e-6) return;
    const q = new THREE.Quaternion().setFromUnitVectors(from, to).multiply(b.getWorldQuaternion(new THREE.Quaternion()));
    b.quaternion.copy(b.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q));
    b.updateMatrixWorld(true);
  };
  const solveLegIK = (leg, toeTarget, foldAmt = 0) => {
    const fLen = leg.footOffset.length();
    const foldedOffset = V(0, -0.022, fLen);
    const footOffset = leg.footOffset.clone().lerp(foldedOffset, clamp(foldAmt, 0, 1)).normalize().multiplyScalar(fLen);
    const targetWorld = visual.localToWorld(toeTarget.clone().sub(footOffset));
    const a = leg.upper.getWorldPosition(V());
    const b = leg.knee.getWorldPosition(V());
    const c = leg.ankle.getWorldPosition(V());
    const l1 = a.distanceTo(b);
    const l2 = b.distanceTo(c);
    const dir = targetWorld.clone().sub(a);
    const d = clamp(dir.length(), Math.abs(l1 - l2) + 0.0005, l1 + l2 - 0.0005);
    dir.normalize();
    const pole = V(leg.side * 0.12, 0, leg.hind ? 1 : -1).transformDirection(visual.matrixWorld);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const bend = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    const joint = a.clone().addScaledVector(dir, along).addScaledVector(pole, bend);
    aimBone(leg.upper, leg.knee, joint);
    aimBone(leg.knee, leg.ankle, a.clone().addScaledVector(dir, d));
    const footTurn = new THREE.Quaternion().setFromUnitVectors(leg.footOffset.clone().normalize(), footOffset.clone().normalize());
    const q = visual.getWorldQuaternion(new THREE.Quaternion()).multiply(footTurn).multiply(leg.footQ);
    leg.ankle.quaternion.copy(leg.ankle.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q));
    leg.ankle.updateMatrixWorld(true);
  };

  function applyFace(openMouth, tongueOut, eyeClose, happySquint, grumpySquint) {
    const o = clamp(openMouth, 0, 1.5);
    const close = clamp(eyeClose, 0, 1.3);
    const happy = clamp(happySquint, 0, 1.0);
    const grumpy = clamp(grumpySquint, 0, 1.0);

    if (o > 0.001) {
      const jawQ = new THREE.Quaternion().setFromAxisAngle(zAxisHead, o * 0.34);
      ['Jaw_M_', 'LipDn_M_M_', 'LipDn1_R_L_', 'LipDn1_R_R_', 'LipDn2_R_L_', 'LipDn2_R_R_', 'LipDn3_R_L_', 'LipDn3_R_R_'].forEach((prefix) => {
        const b = boneByPrefix(prefix);
        if (!b) return;
        const k = prefix.slice(0, -1);
        if (FACE_DELTAS[k]) b.position.addScaledVector(FACE_DELTAS[k], o);
        b.quaternion.premultiply(jawQ);
      });
      ['LipUp_M_M_', 'LipUp1_R_L_', 'LipUp1_R_R_', 'LipUp2_R_L_', 'LipUp2_R_R_', 'LipUp3_R_L_', 'LipUp3_R_R_'].forEach((prefix) => {
        const b = boneByPrefix(prefix);
        const k = prefix.slice(0, -1);
        if (b && FACE_DELTAS[k]) b.position.addScaledVector(FACE_DELTAS[k], o);
      });
    }
    const tOut = clamp(tongueOut, 0, 1.0);
    if (tOut > 0.001) {
      ['Tongue1_M_M_', 'Tongue2_M_M_', 'Tongue3_M_M_'].forEach((prefix, i) => {
        const b = boneByPrefix(prefix);
        if (!b) return;
        b.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(zAxisHead, (i === 0 ? 0.24 : 0.14 + i * 0.04) * tOut));
        if (i === 0) b.position.y += 0.006 * tOut;
      });
    }
    const upW = clamp(close * 1.18 + grumpy * 0.45 + happy * 0.42, 0, 1.38);
    const dnW = clamp(close * 0.92 + happy * 1.18 + grumpy * 0.25, 0, 1.45);
    ['EyeLidUp1_R_L', 'EyeLidUp1_R_R', 'EyeLidUp2_R_L', 'EyeLidUp2_R_R'].forEach((k) => {
      const b = boneByPrefix(k + '_');
      if (b && FACE_DELTAS[k]) b.position.addScaledVector(FACE_DELTAS[k], upW);
    });
    ['EyeLidDn1_R_L', 'EyeLidDn1_R_R', 'EyeLidDn2_R_L', 'EyeLidDn2_R_R'].forEach((k) => {
      const b = boneByPrefix(k + '_');
      if (b && FACE_DELTAS[k]) b.position.addScaledVector(FACE_DELTAS[k], dnW);
    });
  }

  const loader = new GLTFLoader();
  const ready = loader.loadAsync('world-assets/cat_rigged_3d.glb').then((gltf) => {
    const model = gltf.scene;
    visual.add(model);

    model.traverse((o) => {
      if (o.isBone) bonesByName.set(o.name, o);
      if (!o.isMesh) return;
      o.castShadow = true;
      o.receiveShadow = true;
      o.frustumCulled = false;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const mat of mats) {
        mat.metalness = 0.0;
        mat.roughness = 0.88;
        if (mat.map) mat.map.anisotropy = Math.min(8, maxAnisotropy);
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uCoatGinger = coatUniform;
          shader.fragmentShader = 'uniform float uCoatGinger;\n' + shader.fragmentShader;
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <map_fragment>',
            `#include <map_fragment>
            vec3 rawCol = diffuseColor.rgb;
            float lum = dot(rawCol, vec3(0.2126, 0.7152, 0.0722));
            float eyeMask = smoothstep(0.02, 0.09, rawCol.g - rawCol.r * 0.96) * smoothstep(0.02, 0.14, rawCol.g - rawCol.b);
            float pinkMask = smoothstep(0.09, 0.22, rawCol.r - rawCol.g) * smoothstep(0.06, 0.18, rawCol.r - rawCol.b);
            float preserve = clamp(max(eyeMask, pinkMask), 0.0, 1.0);
            vec3 ginger = vec3(
              pow(max(lum, 0.0001), 0.82) * 1.18 + 0.12,
              pow(max(lum, 0.0001), 0.96) * 0.75 + 0.05,
              pow(max(lum, 0.0001), 1.24) * 0.36 + 0.02
            );
            float belly = smoothstep(0.35, 0.75, lum);
            ginger = mix(ginger, vec3(0.95, 0.84, 0.69), belly * 0.42);
            diffuseColor.rgb = mix(rawCol, clamp(ginger, 0.0, 1.0), uCoatGinger * (1.0 - preserve));`
          );
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <dithering_fragment>',
            `vec3 vN = normalize(normal);
            vec3 vV = normalize(vViewPosition);
            float rimF = pow(max(0.0, 1.0 - max(dot(vN, vV), 0.0)), 3.0);
            gl_FragColor.rgb += rimF * 0.26 * vec3(1.0, 0.86, 0.66);
            #include <dithering_fragment>`
          );
        };
        mat.customProgramCacheKey = () => 'naba-shared-cat-ginger-v3';
        mat.needsUpdate = true;
      }
    });

    catRoot.updateMatrixWorld(true);
    rootBone = boneByPrefix('Root_M_');
    neckBone = boneByPrefix('Neck_M_');
    neck2Bone = boneByPrefix('Neck1_M_');
    skullBone = boneByPrefix('Head_M_');
    tailBones = ['Tail0_M_', 'Tail16_M_', 'Tail17_M_', 'Tail18_M_', 'Tail19_M_', 'Tail20_M_']
      .map(boneByPrefix)
      .filter(Boolean);

    rest = [...bonesByName.values()].map((b) => ({
      bone: b, p: b.position.clone(), q: b.quaternion.clone(), s: b.scale.clone()
    }));

    for (const side of [-1, 1]) {
      for (const hind of [false, true]) {
        const sfx = side === -1 ? 'R_' : 'L_';
        const upper = boneByPrefix((hind ? 'Hip_' : 'Shoulder_') + sfx);
        const knee = boneByPrefix((hind ? 'Knee_' : 'Elbow_') + sfx);
        const ankle = boneByPrefix((hind ? 'Ankle_' : 'Wrist_') + sfx);
        const toe = boneByPrefix((hind ? 'Toes1_' : 'Fingers1_') + sfx);
        if (!upper || !knee || !ankle || !toe) continue;
        const home = vPoint(toe);
        home.x = side * (hind ? 0.056 : 0.052);
        home.y = hind ? 0.032 : 0.028;
        home.z = hind ? -0.25 : 0.23;
        chains.push({
          upper, knee, ankle, toe, side, hind, home,
          offset: hind ? (side === 1 ? 0 : 0.5) : (side === 1 ? 0.25 : 0.75),
          footOffset: vPoint(toe).sub(vPoint(ankle)),
          footQ: visual.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(ankle.getWorldQuaternion(new THREE.Quaternion()))
        });
      }
    }

    const earL = boneByPrefix('Ear1_R_L_');
    const earR = boneByPrefix('Ear1_R_R_');
    const eyeL = boneByPrefix('Eye_L_');
    const eyeR = boneByPrefix('Eye_R_');
    if (skullBone && earL && earR && eyeL && eyeR) {
      const pHead = skullBone.getWorldPosition(V());
      const pEarL = earL.getWorldPosition(V());
      const pEarR = earR.getWorldPosition(V());
      const eyeMid = eyeL.getWorldPosition(V()).add(eyeR.getWorldPosition(V())).multiplyScalar(0.5);
      const earMid = pEarL.clone().add(pEarR).multiplyScalar(0.5);
      const fwdHead = eyeMid.sub(pHead).normalize();
      headRestYawOffset = Math.atan2(fwdHead.x, fwdHead.z);

      const xAxis = pEarL.clone().sub(pEarR).normalize();
      let yAxis = new THREE.Vector3().crossVectors(fwdHead, xAxis).normalize();
      if (yAxis.y < 0) yAxis.negate();
      const zAxis = new THREE.Vector3().crossVectors(xAxis, yAxis).normalize();
      const basisMat = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);

      const headMount = new THREE.Group();
      headMount.position.copy(skullBone.worldToLocal(earMid.addScaledVector(yAxis, 0.011).addScaledVector(zAxis, 0.003)));
      const headWorldQ = skullBone.getWorldQuaternion(new THREE.Quaternion());
      headMount.quaternion.copy(headWorldQ.invert().multiply(new THREE.Quaternion().setFromRotationMatrix(basisMat)));
      const hws = skullBone.getWorldScale(V());
      headMount.scale.set(1 / (hws.x || 1), 1 / (hws.y || 1), 1 / (hws.z || 1));
      headMount.add(buildCrownProp());
      skullBone.add(headMount);

      if (neckBone && neck2Bone) {
        const sc = buildScarfProp();
        scarfMount = sc.group;
        scarfTailPivot = sc.tailPivot;
        const pNeck = neckBone.getWorldPosition(V());
        const pNeck1 = neck2Bone.getWorldPosition(V());
        const neckDir = pHead.sub(pNeck).normalize();
        scarfMount.position.copy(neck2Bone.worldToLocal(pNeck1.addScaledVector(neckDir, 0.004)));
        const sZ = new THREE.Vector3().crossVectors(V(1, 0, 0), neckDir).normalize();
        const sX = new THREE.Vector3().crossVectors(neckDir, sZ).normalize();
        const sMat = new THREE.Matrix4().makeBasis(sX, neckDir, sZ);
        const n1Q = neck2Bone.getWorldQuaternion(new THREE.Quaternion());
        scarfMount.quaternion.copy(n1Q.invert().multiply(new THREE.Quaternion().setFromRotationMatrix(sMat)));
        const n1S = neck2Bone.getWorldScale(V());
        scarfMount.scale.set(1 / (n1S.x || 1), 1 / (n1S.y || 1), 1 / (n1S.z || 1));
        neck2Bone.add(scarfMount);
      }
    }

    loaded = true;
    return true;
  }).catch((err) => {
    console.warn('3D cat failed to load:', err);
    return false;
  });

  function setState(nextState) {
    state = nextState;
    stateTime = 0;
    if (nextState === 'PETTING') {
      mood = 'affectionate';
      addAffection(6);
      audio.playPurr(2800);
      spawnHearts(5);
    }
    if (nextState === 'MEOW') audio.playMeow();
    if (nextState === 'JUMP') { jumpArc.active = true; jumpArc.t = 0; spawnHearts(4); }
    if (nextState === 'DANCE') { mood = 'joyful'; spawnHearts(6); }
  }

  function walkTo(vec3, nextArriveState = 'SIT', nextLookAt = null, speed = baseWalkSpeed) {
    if (!vec3) return;
    walkGoal.copy(vec3);
    arriveState = nextArriveState;
    curWalkSpeed = speed;
    if (nextLookAt) lookAtPoint.copy(nextLookAt);
    walking = true;
    state = 'WALK';
    stateTime = 0;
  }

  function guideTo(anchorVec, nextLookAt = null) {
    if (!anchorVec) return;
    mood = 'curious';
    audio.playMeow();
    jumpArc.active = true;
    jumpArc.t = 0;
    spawnHearts(4);
    walkTo(anchorVec, 'MEOW', nextLookAt);
  }

  function pet() {
    walking = false;
    toyState.active = false;
    toyGroup.visible = false;
    setState('PETTING');
  }

  function playWithStarToy(targetPos = null) {
    mood = 'playful';
    addAffection(7);
    const origin = catRoot.position.clone();
    const gy0 = getGroundY ? getGroundY(origin.x, origin.z) : origin.y;
    origin.y = gy0 + 0.14;
    let dest;
    if (targetPos) {
      dest = targetPos.clone();
    } else {
      const ang = catRoot.rotation.y + (Math.random() - 0.5) * 1.1;
      const dist = 1.15 + Math.random() * 0.45;
      dest = new THREE.Vector3(
        clamp(origin.x + Math.sin(ang) * dist, -4.1, 4.1),
        0,
        clamp(origin.z + Math.cos(ang) * dist, -14.8, 11.4)
      );
    }
    dest.y = (getGroundY ? getGroundY(dest.x, dest.z) : 0) + 0.06;

    toyState.active = true;
    toyState.phase = 'toss';
    toyState.t = 0;
    toyState.from.copy(origin);
    toyState.to.copy(dest);
    toyGroup.position.copy(origin);
    toyGroup.visible = true;

    audio.playMeow();
    jumpArc.active = true;
    jumpArc.t = 0;
    spawnHearts(4);
    walkTo(dest, 'DANCE', dest, 1.35);
    return dest;
  }

  function feedTreat() {
    walking = false;
    toyState.active = false;
    toyGroup.visible = false;
    mood = 'affectionate';
    addAffection(8);
    audio.playPurr(3000);
    spawnHearts(6);
    setState('EAT');
  }

  function cozyRest(anchorVec, nextLookAt = null) {
    mood = 'cozy';
    toyState.active = false;
    toyGroup.visible = false;
    if (anchorVec) walkTo(anchorVec, 'SLEEP', nextLookAt, 1.25);
    else setState('SLEEP');
  }

  function reactToWind() {
    walking = false;
    mood = 'awed';
    setState('WIND_BLOWN');
  }

  function celebrate() {
    walking = false;
    mood = 'joyful';
    addAffection(5);
    setState('DANCE');
  }

  function lookAt(vec3) {
    if (vec3) lookAtPoint.copy(vec3);
  }

  function update(dt) {
    // Update floating hearts even if cat finishes loading slightly after frame 0
    hearts.forEach((h) => {
      if (h.age < 2.8) {
        h.age += dt;
        if (h.age > 0) {
          const f = h.age / 2.8;
          h.sprite.position.set(
            h.ox + h.vx * f + Math.sin(clock * 3.0 + h.phase) * 0.08 * f,
            h.oy + f * 0.85,
            h.oz + Math.cos(clock * 2.2 + h.phase) * 0.06 * f
          );
          h.mat.opacity = Math.sin(f * Math.PI) * 0.94;
          const sc = 0.095 + Math.sin(f * Math.PI) * 0.05;
          h.sprite.scale.set(sc, sc, 1);
        }
      } else {
        h.mat.opacity = 0;
      }
    });

    // Update bouncing golden-rose star-orb toy
    if (toyState.active) {
      if (toyState.phase === 'toss') {
        toyState.t += dt / toyState.dur;
        const u = Math.min(1, toyState.t);
        toyGroup.position.lerpVectors(toyState.from, toyState.to, u);
        toyGroup.position.y += Math.abs(Math.sin(u * Math.PI * 1.5)) * 0.42 * (1 - u * 0.35);
        toyOrb.rotation.y += dt * 5.0;
        if (u >= 1) {
          toyState.phase = 'rest';
          toyGroup.position.copy(toyState.to);
        }
      } else {
        toyGroup.position.y = toyState.to.y + Math.sin(clock * 6.0) * 0.025;
        toyOrb.rotation.y += dt * 3.0;
      }
    }

    if (!loaded) return;
    clock += dt;
    stateTime += dt;

    // Timed behavior transitions (unhurried)
    if (state === 'PETTING' && stateTime > 3.6) setState('SIT');
    if (state === 'MEOW' && stateTime > 2.0) setState('SIT');
    if (state === 'WIND_BLOWN' && stateTime > 2.0) setState('DANCE');
    if (state === 'DANCE' && stateTime > 4.2) setState('SIT');
    if (state === 'STRETCH' && stateTime > 4.4) setState('SIT');
    if (state === 'GROOM' && stateTime > 3.8) setState('SIT');
    if (state === 'EAT' && stateTime > 5.0) setState('SIT');
    if (state === 'SLEEP' && stateTime > 9.5) setState('STRETCH');

    // Autonomous cute idle charm every 11-18s while sitting calmly
    if (!walking && state === 'SIT' && clock >= nextIdleCharmAt) {
      nextIdleCharmAt = clock + 11.0 + Math.random() * 7.0;
      const roll = Math.random();
      if (roll < 0.34) setState('STRETCH');
      else if (roll < 0.68) setState('GROOM');
      else if (roll < 0.88) setState('JUMP');
      else setState('SLEEP');
    }

    if (jumpArc.active) {
      jumpArc.t += dt / jumpArc.dur;
      if (jumpArc.t >= 1) {
        jumpArc.active = false;
        if (state === 'JUMP') setState('SIT');
      }
    }

    let isMoving = false;
    if (walking) {
      const dx = walkGoal.x - catRoot.position.x;
      const dz = walkGoal.z - catRoot.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.08) {
        isMoving = true;
        const tYaw = Math.atan2(dx, dz);
        const diff = Math.atan2(Math.sin(tYaw - catRoot.rotation.y), Math.cos(tYaw - catRoot.rotation.y));
        catRoot.rotation.y += diff * (1 - Math.exp(-7.5 * dt));
        const step = Math.min(dist, curWalkSpeed * dt);
        catRoot.position.x += (dx / dist) * step;
        catRoot.position.z += (dz / dist) * step;
        phase += step / (0.21 * MODEL_SCALE / 0.72);
      } else {
        walking = false;
        if (toyState.active) {
          toyState.active = false;
          toyGroup.visible = false;
          jumpArc.active = true;
          jumpArc.t = 0;
          spawnHearts(6);
        }
        setState(arriveState);
      }
    } else if (lookAtPoint && state !== 'SLEEP') {
      const lx = lookAtPoint.x - catRoot.position.x;
      const lz = lookAtPoint.z - catRoot.position.z;
      if (lx * lx + lz * lz > 0.04) {
        const tYaw = Math.atan2(lx, lz);
        const diff = Math.atan2(Math.sin(tYaw - catRoot.rotation.y), Math.cos(tYaw - catRoot.rotation.y));
        catRoot.rotation.y += diff * (1 - Math.exp(-3.8 * dt));
      }
    }

    // Keep paws strictly grounded + add joyful jump parabolic lift
    const jumpHeight = jumpArc.active ? Math.sin(clamp(jumpArc.t, 0, 1) * Math.PI) * 0.24 : 0;
    if (getGroundY) {
      const targetY = getGroundY(catRoot.position.x, catRoot.position.z) + jumpHeight;
      catRoot.position.y = damp(catRoot.position.y, targetY, jumpArc.active ? 22 : 12, dt);
    }

    const br = 7.2;
    w.walk = damp(w.walk, isMoving ? 1 : 0, br, dt);
    w.sit = damp(w.sit, state === 'SIT' || state === 'GROOM' ? 1 : 0, br, dt);
    w.pet = damp(w.pet, state === 'PETTING' ? 1 : 0, br, dt);
    w.meow = damp(w.meow, state === 'MEOW' ? 1 : 0, 12, dt);
    w.wind = damp(w.wind, state === 'WIND_BLOWN' ? 1 : 0, br, dt);
    w.dance = damp(w.dance, state === 'DANCE' ? 1 : 0, br, dt);
    w.stretch = damp(w.stretch, state === 'STRETCH' ? 1 : 0, 5.5, dt);
    w.groom = damp(w.groom, state === 'GROOM' ? 1 : 0, 6.2, dt);
    w.jump = damp(w.jump, jumpArc.active ? 1 : 0, 12, dt);
    w.eat = damp(w.eat, state === 'EAT' ? 1 : 0, 6.2, dt);
    w.sleep = damp(w.sleep, state === 'SLEEP' ? 1 : 0, 3.8, dt);

    for (const r of rest) {
      r.bone.position.copy(r.p);
      r.bone.quaternion.copy(r.q);
      r.bone.scale.copy(r.s);
    }
    visual.position.set(0, 0, 0);
    visual.rotation.set(0, 0, 0);
    catRoot.updateMatrixWorld(true);

    if (clock >= nextBlinkAt && blinkProg < 0) {
      blinkProg = 0;
      nextBlinkAt = clock + 2.6 + Math.random() * 2.5;
    }
    let blink = 0;
    if (blinkProg >= 0) {
      blinkProg += dt / 0.16;
      if (blinkProg >= 1) blinkProg = -1;
      else blink = Math.sin(blinkProg * Math.PI);
    }
    if (clock >= nextTwitchAt && twitchProg < 0) {
      twitchProg = 0;
      nextTwitchAt = clock + 3.2 + Math.random() * 3.0;
    }
    const twitch = twitchProg >= 0 ? (() => {
      twitchProg += dt / 0.24;
      if (twitchProg >= 1) { twitchProg = -1; return 0; }
      return Math.sin(twitchProg * Math.PI * 2) * 0.22;
    })() : 0;

    // Pose cycle waves (ported directly from cat-rig-3d.js)
    const strCycle = (stateTime % 4.0) / 4.0;
    const strBow = w.stretch * Math.sin(clamp(strCycle / 0.85, 0, 1) * Math.PI);
    const strYawn = w.stretch * Math.max(0, Math.sin(clamp((strCycle - 0.18) / 0.45, 0, 1) * Math.PI));
    const eatWave = Math.sin(clock * 7.8) * 0.5 + 0.5;
    const eatLick = Math.max(0, Math.sin(clock * 9.5));
    const groomWave = Math.sin(clock * 6.8) * 0.5 + 0.5;
    const dBeat = clock * 7.2;
    const dHop = Math.abs(Math.sin(dBeat)) * w.dance;
    const dSway = Math.sin(dBeat * 0.5) * w.dance;
    const breathFreq = w.sleep > 0.3 ? 1.65 : 2.3;
    const breathAmp = w.sleep > 0.3 ? 0.0085 : 0.004;
    const breath = Math.sin(clock * breathFreq) * breathAmp;

    if (rootBone) {
      const pelvis = vPoint(rootBone);
      pelvis.y -= w.sleep * 0.255 + w.sit * 0.22 + w.wind * 0.08 + w.eat * 0.04;
      pelvis.y -= strBow * 0.025;
      pelvis.y += breath + Math.sin(phase * TAU * 2) * 0.009 * w.walk + dHop * 0.055;
      setVPoint(rootBone, pelvis);
      const airSlope = jumpArc.active ? (1 - 2 * clamp(jumpArc.t, 0, 1)) : 0;
      const rootPitch = -w.sit * 0.36 + w.sleep * 0.05 + strBow * 0.34 + w.eat * 0.08 - w.jump * airSlope * 0.32;
      const rootRoll = Math.sin(phase * TAU) * 0.025 * w.walk + w.sleep * -0.04 + dSway * 0.09;
      turnVisual(rootBone, rootPitch, w.sleep * 0.14, rootRoll);
    }

    ['RootPart1_M_', 'RootPart2_M_', 'Spine1_M_', 'Spine2_M_', 'Spine3_M_'].forEach((prefix, i) => {
      const b = boneByPrefix(prefix);
      const spBreath = breath * 1.6 * (i === 2 || i === 3 ? 1 : 0.4);
      const spPitch = -w.sit * 0.02 + strBow * (i < 2 ? 0.04 : 0.09) + w.meow * -0.055 + w.eat * 0.045 + w.sleep * 0.03 - spBreath + w.pet * -0.035;
      const spYaw = w.sleep * 0.075 + Math.sin(phase * TAU - i * 0.4) * 0.02 * w.walk + dSway * 0.05;
      turnVisual(b, spPitch, spYaw, 0);
    });

    const bodyYaw = w.sleep * (0.14 + 0.075 * 5);
    const neckPitch =
      w.sit * 0.26 +
      w.eat * (0.50 + eatWave * 0.08) +
      w.groom * (0.34 + groomWave * 0.08) +
      w.sleep * 0.56 +
      strBow * -0.26 +
      w.pet * -0.14 +
      w.wind * 0.22 +
      Math.sin(clock * 0.8) * 0.02;
    const neckYaw = -headRestYawOffset * 0.55 + w.sleep * 0.20 + w.groom * 0.18 + dSway * 0.12;
    turnLocalHeading(neckBone, neckPitch * 0.65, neckYaw * 0.6, 0, bodyYaw);
    turnLocalHeading(neck2Bone, neckPitch * 0.42, neckYaw * 0.4, w.pet * 0.12, bodyYaw + neckYaw * 0.6);

    const headPitch =
      w.sit * 0.14 +
      w.eat * (0.26 + eatWave * 0.12) +
      w.groom * (0.28 + groomWave * 0.12) +
      w.sleep * 0.30 +
      strBow * -0.18 +
      w.pet * (-0.12 + Math.sin(clock * 3.8) * 0.06) +
      w.meow * -0.16;
    const headYaw = -headRestYawOffset * 0.48 + w.sleep * 0.18 + dSway * -0.16;
    const headRoll = w.pet * 0.18 + dSway * 0.15 + w.sleep * -0.22;
    turnLocalHeading(skullBone, headPitch, headYaw, headRoll, bodyYaw + neckYaw);

    const tailDownW = clamp(w.sleep + w.sit * 0.78, 0, 1);
    const downPitch = [-1.04, -0.25, -0.55, -0.12, 0.42, 0.0];
    tailBones.forEach((b, i) => {
      const tPitch = (w.pet * -0.11 + strBow * -0.14 + w.wind * 0.24) * (1 - tailDownW) + (downPitch[i] || 0) * tailDownW;
      turnVisual(b, tPitch, 0, 0);
    });
    tailBones.forEach((b, i) => {
      const wave = Math.sin(clock * (w.pet > 0.3 || w.dance > 0.3 ? 4.8 : 1.55) - i * 0.48);
      turnVisual(b, 0, wave * (0.08 + w.pet * 0.14 + w.dance * 0.18) - w.sit * 0.20, 0);
    });

    const earFlat = w.wind * 0.55;
    const earAlert = w.meow * -0.16 + w.pet * 0.10 + w.eat * 0.08;
    turnVisual(boneByPrefix('Ear1_R_L_'), -earFlat + earAlert, twitch * -0.9, -w.wind * 0.2);
    turnVisual(boneByPrefix('Ear1_R_R_'), -earFlat + earAlert, twitch * 0.8, w.wind * 0.2);

    const foldAll = clamp(w.sit * 0.5 + w.sleep * 0.85, 0, 1);
    for (const leg of chains) {
      const target = leg.home.clone();
      const cyc = pawCycle(phase + leg.offset);
      target.z += cyc.z * w.walk;
      target.y += cyc.lift * w.walk;
      if (leg.hind) {
        target.x += leg.side * (w.sit * 0.025 + w.sleep * 0.03);
        target.z += w.sit * 0.08 + w.sleep * 0.10;
      } else {
        target.z -= w.sit * 0.045;
        if (w.stretch > 0.02) {
          target.z += strBow * 0.16;
          target.y -= strBow * 0.015;
        }
        if (w.groom > 0.02 && leg.side === 1) {
          target.y += w.groom * (0.14 + groomWave * 0.05);
          target.z += w.groom * 0.08;
          target.x -= w.groom * 0.03;
        }
        if (w.dance > 0.02) {
          const waveArm = Math.max(0, Math.sin(dBeat + (leg.side === 1 ? 0 : Math.PI)));
          target.y += w.dance * waveArm * 0.14;
          target.z += w.dance * waveArm * 0.08;
        }
      }
      solveLegIK(leg, target, leg.hind ? foldAll : w.sleep * 0.72);
    }

    const tMouth = Math.max(
      w.meow * (0.95 * Math.sin(clamp(stateTime / 0.85, 0, 1) * Math.PI)),
      strYawn * 1.15,
      w.eat * eatWave * 0.42
    );
    const tTongue = Math.max(strYawn * 0.75, w.eat * eatLick * 0.65, w.groom * groomWave * 0.55);
    const tEyeClose = Math.max(blink, w.wind * 0.48, w.sleep * 1.0, strYawn * 0.7);
    const tHappy = clamp(w.pet * 1.0 + w.dance * 0.88 + w.groom * 0.35 + w.eat * 0.4, 0, 1);
    curMouthOpen = damp(curMouthOpen, tMouth, 14, dt);
    curTongueOut = damp(curTongueOut, tTongue, 14, dt);
    curEyeClose = damp(curEyeClose, tEyeClose, 18, dt);
    curHappy = damp(curHappy, tHappy, 10, dt);
    curGrumpy = damp(curGrumpy, w.wind * 0.4, 10, dt);
    applyFace(curMouthOpen, curTongueOut, curEyeClose, curHappy, curGrumpy);

    if (scarfTailPivot && scarfMount) {
      scarfTailPivot.rotation.z = Math.sin(clock * 2.5) * 0.06 + dSway * 0.35;
      scarfTailPivot.rotation.x = w.wind * 0.95 + w.walk * 0.25;
    }

    const slerpK = 1 - Math.exp(-20 * dt);
    for (const r of rest) {
      const p = prevPose.get(r.bone);
      if (p) {
        r.bone.quaternion.slerpQuaternions(p.q, r.bone.quaternion.clone(), slerpK);
        r.bone.position.lerpVectors(p.p, r.bone.position, slerpK);
      }
      prevPose.set(r.bone, { p: r.bone.position.clone(), q: r.bone.quaternion.clone() });
    }
    catRoot.updateMatrixWorld(true);
  }

  return {
    ready,
    root: catRoot,
    isLoaded: () => loaded,
    setState,
    walkTo,
    guideTo,
    pet,
    playWithStarToy,
    feedTreat,
    cozyRest,
    setMood,
    getMood: () => mood,
    getAffection: () => affection,
    addAffection,
    celebrate,
    spawnHearts,
    reactToWind,
    lookAt,
    preloadAudio: () => audio.preload(),
    update,
    getPosition: () => catRoot.position.clone(),
    getState: () => state,
    getDebugInfo: () => ({
      loaded,
      state,
      mood,
      affection,
      walking,
      scale: MODEL_SCALE,
      boneCount: bonesByName.size,
      pos: catRoot.position.toArray().map((n) => Number(n.toFixed(2)))
    })
  };
}
