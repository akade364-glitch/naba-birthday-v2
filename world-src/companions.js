import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createKoiScaleTexture } from './textures.js';

const POND_CENTER = new THREE.Vector3(-3.2, -0.035, 8.9);
const PERCHES = [
  new THREE.Vector3(-1.48, 0.72, 6.00),  // 0: Garden left bollard lantern cap (visible on arrival!)
  new THREE.Vector3(-0.72, 1.15, -7.85), // 1: Terrace foreground balustrade
  new THREE.Vector3(-0.88, 1.52, -16.80) // 2: Moonlit Sanctuary rose-vine arch
];

function createPawPrintTexture() {
  const s = 128;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, s, s);

  // Soft outer golden glow
  const g = ctx.createRadialGradient(64, 68, 4, 64, 68, 56);
  g.addColorStop(0, 'rgba(255, 232, 168, 0.85)');
  g.addColorStop(0.55, 'rgba(244, 198, 112, 0.25)');
  g.addColorStop(1, 'rgba(244, 198, 112, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);

  ctx.fillStyle = 'rgba(255, 240, 192, 0.96)';
  // Main pad
  ctx.beginPath();
  ctx.ellipse(64, 78, 22, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  // 4 cute toe beans
  [[38, 48, 10, 13, -0.35], [56, 36, 9, 13, -0.12], [74, 36, 9, 13, 0.12], [90, 49, 10, 13, 0.35]].forEach(([x, y, rx, ry, rot]) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMusicNoteTexture() {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = '#FFE9B5';
  ctx.strokeStyle = '#FFE9B5';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  // Eighth note
  ctx.beginPath();
  ctx.ellipse(24, 46, 9, 7, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(31, 44);
  ctx.lineTo(31, 14);
  ctx.quadraticCurveTo(46, 18, 44, 30);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSculptedKoiGeometry() {
  // Smooth organic carp body (nose along +Z, 24 radial segments)
  const pts = [
    new THREE.Vector2(0.001, -0.135),
    new THREE.Vector2(0.012, -0.110),
    new THREE.Vector2(0.022, -0.075),
    new THREE.Vector2(0.036, -0.030),
    new THREE.Vector2(0.044, 0.022),
    new THREE.Vector2(0.045, 0.056),
    new THREE.Vector2(0.036, 0.092),
    new THREE.Vector2(0.019, 0.118),
    new THREE.Vector2(0.001, 0.130)
  ];
  const body = new THREE.LatheGeometry(pts, 24);
  body.rotateX(Math.PI / 2);
  body.scale(0.68, 0.90, 1.0);
  body.computeVertexNormals();
  return body;
}

function buildVeilTailGeometry() {
  const g = new THREE.PlaneGeometry(0.088, 0.118, 4, 4);
  g.translate(0, -0.059, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = Math.max(0, -p.getY(i)) / 0.118;
    const flare = 0.55 + Math.pow(y, 0.75) * 0.85;
    const notch = Math.pow(Math.min(1, Math.abs(x) / 0.044), 1.4) * y * 0.025;
    p.setX(i, x * flare);
    p.setY(i, p.getY(i) + notch);
    p.setZ(i, Math.sin(y * Math.PI) * 0.012 * Math.sign(x));
  }
  g.computeVertexNormals();
  return g;
}

function buildPectoralFinGeometry() {
  const g = new THREE.PlaneGeometry(0.072, 0.044, 3, 2);
  g.translate(0.036, 0, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = Math.max(0, p.getX(i)) / 0.072;
    const y = p.getY(i);
    p.setY(i, y * (0.45 + Math.sin(u * Math.PI * 0.85) * 0.92));
    p.setZ(i, -Math.pow(u, 1.4) * 0.016);
  }
  g.computeVertexNormals();
  return g;
}

function buildDorsalFinGeometry() {
  const g = new THREE.PlaneGeometry(0.11, 0.036, 4, 1);
  g.translate(0, 0.018, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = THREE.MathUtils.clamp((p.getX(i) + 0.055) / 0.11, 0, 1);
    p.setY(i, p.getY(i) * (0.35 + Math.sin(t * Math.PI) * 0.82));
  }
  g.computeVertexNormals();
  return g;
}

function tintBirdToPearlescent(mesh, blend = 0.72, baseRgb = [0.98, 0.95, 0.89]) {
  const colAttr = mesh.geometry?.attributes?.color;
  if (colAttr) {
    for (let i = 0; i < colAttr.count; i++) {
      const r = colAttr.getX(i);
      const g = colAttr.getY(i);
      const b = colAttr.getZ(i);
      colAttr.setXYZ(
        i,
        THREE.MathUtils.lerp(r, baseRgb[0], blend),
        THREE.MathUtils.lerp(g, baseRgb[1], blend),
        THREE.MathUtils.lerp(b, baseRgb[2], blend)
      );
    }
    colAttr.needsUpdate = true;
  }
  mesh.material = new THREE.MeshStandardMaterial({
    vertexColors: Boolean(colAttr),
    color: colAttr ? '#FFFFFF' : new THREE.Color(baseRgb[0], baseRgb[1], baseRgb[2]),
    emissive: '#EDE0CA',
    emissiveIntensity: 0.26,
    roughness: 0.50,
    metalness: 0.06
  });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
}

/**
 * Stage C2 Living Companions:
 * - 4 sculpted koi fish with mottled scales, barbels, dorsal/pectoral/veil-tail fins & lingering tap attraction
 * - Real MIT morph-target Parrot.glb starting visibly in Garden (0), flying gracefully to Terrace (1) & Sanctuary rose arch (2)
 * - Real MIT morph-target Stork.glb soaring across a scenic figure-8 over Moonlit Terrace & Sanctuary
 * - Glowing Golden Firefly guide orb + Golden Paw-Print trail leading from Cat to next secret!
 */
export function createCompanions({ scene, interactive, preset, glowTex, sparkleTex, getGroundY }) {
  const _tmp = new THREE.Vector3();
  const _target = new THREE.Vector3();
  const _col = new THREE.Color();
  const loader = new GLTFLoader();

  /* --- 1. 4 Sculpted Textured Koi Fish --- */
  const koiScaleTex = createKoiScaleTexture();
  const koiBodyGeo = buildSculptedKoiGeometry();
  const tailFinGeo = buildVeilTailGeometry();
  const sideFinGeo = buildPectoralFinGeometry();
  const dorsalFinGeo = buildDorsalFinGeometry();
  const barbelGeo = new THREE.CylinderGeometry(0.0014, 0.0006, 0.028, 4);
  const eyeGeo = new THREE.SphereGeometry(0.0052, 6, 6);
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#141216' });

  const koiTints = ['#F3A26A', '#FBF5EA', '#EC8D96', '#F2CC7C'];
  const koi = [];

  for (let i = 0; i < 4; i++) {
    const fg = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      map: koiScaleTex,
      color: koiTints[i],
      emissive: koiTints[i],
      emissiveIntensity: 0.24,
      roughness: 0.28,
      metalness: 0.08
    });
    const finMat = new THREE.MeshStandardMaterial({
      color: '#FFF8F0',
      emissive: koiTints[i],
      emissiveIntensity: 0.18,
      roughness: 0.35,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide
    });
    const body = new THREE.Mesh(koiBodyGeo, mat);
    const dorsal = new THREE.Mesh(dorsalFinGeo, finMat);
    dorsal.rotation.y = Math.PI / 2;
    dorsal.position.set(0, 0.032, 0.005);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -0.118);
    const tail = new THREE.Mesh(tailFinGeo, finMat);
    tail.rotation.x = Math.PI / 2;
    tail.rotation.y = Math.PI / 2;
    tailPivot.add(tail);

    const pL = new THREE.Mesh(sideFinGeo, finMat);
    pL.rotation.x = -Math.PI / 2;
    pL.position.set(0.028, -0.006, 0.042);
    pL.rotation.z = -0.32;
    const pR = pL.clone();
    pR.scale.x = -1;
    pR.position.x = -0.028;
    pR.rotation.z = 0.32;

    const eL = new THREE.Mesh(eyeGeo, eyeMat);
    eL.position.set(0.022, 0.012, 0.092);
    const eR = eL.clone();
    eR.position.x = -0.022;

    const bL = new THREE.Mesh(barbelGeo, finMat);
    bL.position.set(0.016, -0.004, 0.125);
    bL.rotation.set(0.6, 0, -0.65);
    const bR = bL.clone();
    bR.position.x = -0.016;
    bR.rotation.z = 0.65;

    fg.add(body, dorsal, tailPivot, pL, pR, eL, eR, bL, bR);
    fg.scale.setScalar(0.96 + (i % 2) * 0.24);
    scene.add(fg);

    koi.push({
      group: fg,
      tailPivot,
      pL,
      pR,
      angle: (i / 4) * Math.PI * 2,
      rx: 0.50 + (i % 3) * 0.33,
      rz: 0.44 + ((i + 1) % 3) * 0.31,
      speed: 0.36 + i * 0.08,
      phase: i * 1.9,
      dir: i % 2 === 0 ? 1 : -1
    });
  }

  let attractPos = null;
  let attractTimer = 0;

  /* --- 2. Real MIT Morph-Target Moon Bird (Parrot.glb) & Soaring Stork (Stork.glb) --- */
  const birdRoot = new THREE.Group();
  birdRoot.position.copy(PERCHES[0]);
  birdRoot.rotation.y = -0.85;
  scene.add(birdRoot);

  const birdHit = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 10, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  birdHit.position.set(0, 0.18, 0);
  birdHit.userData = { interact: 'bird' };
  birdRoot.add(birdHit);
  interactive.push(birdHit);

  let parrotMixer = null;
  let parrotAction = null;
  let parrotLoaded = false;

  loader.loadAsync('world-assets/models/bird/Parrot.glb').then((gltf) => {
    const model = gltf.scene;
    model.traverse((o) => {
      if (o.isMesh) tintBirdToPearlescent(o, 0.72, [0.99, 0.96, 0.90]);
    });
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const span = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 0.68 / span;
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
    birdRoot.add(model);

    if (gltf.animations && gltf.animations.length > 0) {
      parrotMixer = new THREE.AnimationMixer(model);
      parrotAction = parrotMixer.clipAction(gltf.animations[0]);
      parrotAction.play();
      parrotMixer.timeScale = 0.08;
    }
    parrotLoaded = true;
  }).catch((err) => console.warn('Parrot.glb skipped:', err?.message || err));

  // Soaring pearlescent Moon Stork gliding in a scenic figure-8 across Moonlit sky
  const storkPivot = new THREE.Group();
  scene.add(storkPivot);
  let storkMixer = null;
  let storkLoaded = false;

  loader.loadAsync('world-assets/models/bird/Stork.glb').then((gltf) => {
    const model = gltf.scene;
    model.traverse((o) => {
      if (o.isMesh) tintBirdToPearlescent(o, 0.80, [0.97, 0.95, 0.99]);
    });
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const span = Math.max(size.x, size.z, 0.001);
    const scale = 2.2 / span;
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    storkPivot.add(model);

    if (gltf.animations && gltf.animations.length > 0) {
      storkMixer = new THREE.AnimationMixer(model);
      storkMixer.clipAction(gltf.animations[0]).play();
      storkMixer.timeScale = 0.85;
    }
    storkLoaded = true;
  }).catch((err) => console.warn('Stork.glb skipped:', err?.message || err));

  // 6 joyful rising musical notes spawned when the perched bird is tapped or arrives
  const noteTex = createMusicNoteTexture();
  const birdNotes = [];
  for (let i = 0; i < 6; i++) {
    const mat = new THREE.SpriteMaterial({
      map: noteTex,
      color: i % 2 === 0 ? '#FFE8B4' : '#F8C4D2',
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(0.18, 0.18, 1);
    scene.add(sp);
    birdNotes.push({ sprite: sp, mat, age: 99, ox: 0, oy: 0, oz: 0, phase: i * 1.1 });
  }

  let birdPerch = 0;
  const birdFlight = {
    active: false,
    t: 0,
    dur: 4.2,
    from: PERCHES[0].clone(),
    to: PERCHES[1].clone()
  };

  /* --- 3. Guiding Golden Firefly (نجمة الدليل) --- */
  const guideGroup = new THREE.Group();
  const guideTarget = new THREE.Vector3(-1.85, 0.58, 8.55);
  guideGroup.position.copy(guideTarget);

  const guideCoreMat = new THREE.MeshStandardMaterial({
    color: '#FFF4D0',
    emissive: new THREE.Color(preset.fireflyColor),
    emissiveIntensity: 2.2,
    roughness: 0.2
  });
  const guideCore = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), guideCoreMat);
  const guideHaloMat = new THREE.SpriteMaterial({
    map: sparkleTex || glowTex,
    color: new THREE.Color(preset.fireflyColor),
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const guideHalo = new THREE.Sprite(guideHaloMat);
  guideHalo.scale.set(0.42, 0.42, 1);
  guideGroup.add(guideCore, guideHalo);

  const motes = [];
  const moteGeo = new THREE.SphereGeometry(0.0085, 6, 6);
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(moteGeo, guideCoreMat);
    m.userData = { angle: (i / 8) * Math.PI * 2, rad: 0.08 + (i % 3) * 0.045, speed: 1.9 + i * 0.22 };
    guideGroup.add(m);
    motes.push(m);
  }
  scene.add(guideGroup);

  /* --- 4. Twinkling Golden Paw-Print Trail (دليل خطوات القطة) --- */
  const pawTex = createPawPrintTexture();
  const pawGeo = new THREE.PlaneGeometry(0.18, 0.18);
  pawGeo.rotateX(-Math.PI / 2);
  const pawPrints = [];
  for (let i = 0; i < 7; i++) {
    const mat = new THREE.MeshBasicMaterial({
      map: pawTex,
      color: '#FFE6AC',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const mesh = new THREE.Mesh(pawGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    pawPrints.push({ mesh, mat, age: 99, delay: i * 0.18 });
  }

  function showPawTrail(fromVec, toVec) {
    if (!fromVec || !toVec) return;
    const dx = toVec.x - fromVec.x;
    const dz = toVec.z - fromVec.z;
    const len = Math.max(0.01, Math.hypot(dx, dz));
    const nx = -dz / len;
    const nz = dx / len;
    const yaw = Math.atan2(dx, dz);

    pawPrints.forEach((p, i) => {
      const u = (i + 1) / (pawPrints.length + 1);
      const px = THREE.MathUtils.lerp(fromVec.x, toVec.x, u) + nx * (i % 2 === 0 ? 0.09 : -0.09);
      const pz = THREE.MathUtils.lerp(fromVec.z, toVec.z, u) + nz * (i % 2 === 0 ? 0.09 : -0.09);
      const py = (getGroundY ? getGroundY(px, pz) : 0.0) + 0.025;
      p.mesh.position.set(px, py, pz);
      p.mesh.rotation.y = yaw;
      p.mesh.visible = true;
      p.age = 0;
      p.delay = i * 0.22;
      p.mat.opacity = 0;
    });
  }

  function spawnBirdNotes() {
    birdNotes.forEach((bn, i) => {
      bn.ox = birdRoot.position.x + (Math.random() - 0.5) * 0.28;
      bn.oy = birdRoot.position.y + 0.24;
      bn.oz = birdRoot.position.z + (Math.random() - 0.5) * 0.28;
      bn.age = -i * 0.22;
    });
  }

  function attractKoiToPondPoint(worldVec) {
    if (!worldVec) return;
    attractPos = attractPos || new THREE.Vector3();
    attractPos.copy(worldVec);
    attractPos.y = POND_CENTER.y;
    const dx = attractPos.x - POND_CENTER.x;
    const dz = attractPos.z - POND_CENTER.z;
    const d = Math.hypot(dx, dz);
    if (d > 1.28) {
      attractPos.x = POND_CENTER.x + (dx / d) * 1.28;
      attractPos.z = POND_CENTER.z + (dz / d) * 1.28;
    }
    attractTimer = 6.5;
  }

  function flyBirdToPerch(perchIdx, instant = false) {
    const idx = ((Number(perchIdx) || 0) % PERCHES.length + PERCHES.length) % PERCHES.length;
    if (idx === birdPerch && !birdFlight.active && !instant) return;
    birdPerch = idx;
    if (instant) {
      birdFlight.active = false;
      birdRoot.position.copy(PERCHES[idx]);
      if (parrotMixer) parrotMixer.timeScale = 0.08;
      return;
    }
    birdFlight.from.copy(birdRoot.position);
    birdFlight.to.copy(PERCHES[idx]);
    birdFlight.t = 0;
    birdFlight.active = true;
    spawnBirdNotes();
  }

  function hopBird() {
    spawnBirdNotes();
    if (birdFlight.active) return;
    flyBirdToPerch((birdPerch + 1) % PERCHES.length, false);
  }

  function setGuideTarget(vec3) {
    if (!vec3) return;
    if (Array.isArray(vec3)) guideTarget.set(vec3[0], vec3[1], vec3[2]);
    else guideTarget.copy(vec3);
  }

  function setPreset(p, ca = 1.0) {
    _col.set(p.fireflyColor);
    guideCoreMat.emissive.lerp(_col, ca);
    guideHaloMat.color.lerp(_col, ca);
  }

  function update(elapsed, dt) {
    // 1. Koi swimming (smooth ellipse + lingering fingertip ripple attraction + pectoral rowing)
    if (attractTimer > 0) attractTimer = Math.max(0, attractTimer - dt);
    koi.forEach((f, idx) => {
      const a = elapsed * f.speed * f.dir + f.angle;
      let tx = POND_CENTER.x + Math.cos(a) * f.rx;
      let tz = POND_CENTER.z + Math.sin(a * 0.92) * f.rz;
      if (attractTimer > 0 && attractPos && idx < 2) {
        const pull = Math.min(1, attractTimer / 1.8) * 0.72;
        tx = THREE.MathUtils.lerp(tx, attractPos.x + (idx === 0 ? 0.14 : -0.14), pull);
        tz = THREE.MathUtils.lerp(tz, attractPos.z + (idx === 0 ? 0.08 : -0.10), pull);
      }
      _target.set(tx, POND_CENTER.y, tz);
      _tmp.copy(f.group.position);
      if (f.group.position.lengthSq() < 0.01) f.group.position.copy(_target);
      else f.group.position.lerp(_target, 1 - Math.exp(-2.1 * dt));
      const dx = f.group.position.x - _tmp.x;
      const dz = f.group.position.z - _tmp.z;
      if (dx * dx + dz * dz > 1e-7) {
        f.group.rotation.y = Math.atan2(dx, dz);
      }
      const swishFreq = (attractTimer > 0 && idx < 2) ? 9.0 : 5.2;
      const sw = Math.sin(elapsed * swishFreq + f.phase);
      f.tailPivot.rotation.y = sw * 0.42;
      f.pL.rotation.z = -0.32 + sw * 0.16;
      f.pR.rotation.z = 0.32 - sw * 0.16;
    });

    // 2. Real morph-target Parrot perched & flying unhurried 4.2s heart-arc
    if (birdFlight.active) {
      birdFlight.t += dt / birdFlight.dur;
      const u = Math.min(1, birdFlight.t);
      const ease = u * u * (3 - 2 * u);
      _tmp.lerpVectors(birdFlight.from, birdFlight.to, ease);
      _tmp.y += Math.sin(u * Math.PI) * 2.6;
      _tmp.x += Math.sin(u * Math.PI * 2) * 0.9;
      birdRoot.position.copy(_tmp);
      const dx = birdFlight.to.x - birdFlight.from.x;
      const dz = birdFlight.to.z - birdFlight.from.z;
      birdRoot.rotation.y = Math.atan2(dx, dz);
      if (parrotMixer) parrotMixer.timeScale = 1.65;
      if (u >= 1) {
        birdFlight.active = false;
        birdRoot.position.copy(birdFlight.to);
        if (parrotMixer) parrotMixer.timeScale = 0.08;
        spawnBirdNotes();
      }
    } else {
      const baseYaw = birdPerch === 0 ? -0.85 : birdPerch === 1 ? 0.45 : 0.72;
      birdRoot.rotation.y = baseYaw + Math.sin(elapsed * 0.75) * 0.24;
      birdRoot.position.y = PERCHES[birdPerch].y + Math.sin(elapsed * 2.1) * 0.010;
      if (parrotMixer) parrotMixer.timeScale = 0.08;
    }
    if (parrotMixer) parrotMixer.update(dt);

    // 3. Soaring pearlescent Moon Stork figure-8 across moonlit sky
    if (storkLoaded) {
      const sa = elapsed * 0.22;
      const sx = Math.sin(sa) * 9.0;
      const sz = -19.0 + Math.sin(sa * 2.0) * 4.0;
      const sy = 6.0 + Math.cos(sa * 1.5) * 0.8;
      storkPivot.position.set(sx, sy, sz);
      const vx = Math.cos(sa) * 9.0;
      const vz = Math.cos(sa * 2.0) * 8.0;
      storkPivot.rotation.y = Math.atan2(vx, vz);
      storkPivot.rotation.z = Math.cos(sa * 2.0) * 0.14;
      if (storkMixer) storkMixer.update(dt);
    }

    // 4. Bird rising music notes (unhurried 3.8s linger)
    birdNotes.forEach((bn) => {
      if (bn.age < 3.8) {
        bn.age += dt;
        if (bn.age > 0) {
          const f = bn.age / 3.8;
          bn.sprite.position.set(
            bn.ox + Math.sin(elapsed * 2.4 + bn.phase) * 0.22 * f,
            bn.oy + f * 1.15,
            bn.oz + Math.cos(elapsed * 2.0 + bn.phase) * 0.14 * f
          );
          bn.mat.opacity = Math.sin(f * Math.PI) * 0.94;
        }
      } else {
        bn.mat.opacity = 0;
      }
    });

    // 5. Golden paw-print trail fade (unhurried 6.2s)
    pawPrints.forEach((p) => {
      if (p.age < 6.2) {
        p.age += dt;
        const local = p.age - p.delay;
        if (local < 0) {
          p.mat.opacity = 0;
        } else if (local < 4.4) {
          const f = local / 4.4;
          p.mat.opacity = Math.sin(Math.min(1, f * 3.2) * Math.PI * 0.5) * Math.max(0, 1 - f) * 0.88;
        } else {
          p.mat.opacity = 0;
          p.mesh.visible = false;
        }
      }
    });

    // 6. Guiding Golden Firefly gentle orbit & hover
    _target.set(
      guideTarget.x + Math.sin(elapsed * 1.1) * 0.12,
      guideTarget.y + Math.sin(elapsed * 1.7) * 0.08,
      guideTarget.z + Math.cos(elapsed * 0.9) * 0.12
    );
    guideGroup.position.lerp(_target, 1 - Math.exp(-2.6 * dt));
    const pulse = 0.38 + 0.12 * Math.sin(elapsed * 3.2);
    guideHalo.scale.setScalar(pulse);
    guideHaloMat.opacity = 0.50 + 0.14 * Math.sin(elapsed * 3.2);
    motes.forEach((m, i) => {
      const ud = m.userData;
      const a = elapsed * ud.speed + ud.angle;
      m.position.set(
        Math.cos(a) * ud.rad,
        Math.sin(elapsed * 2.3 + i) * 0.05,
        Math.sin(a) * ud.rad
      );
    });
  }

  return {
    update,
    setPreset,
    attractKoiToPondPoint,
    hopBird,
    flyBirdToPerch,
    showPawTrail,
    setGuideTarget,
    getBirdPosition: () => birdRoot.position.clone(),
    getGuidePosition: () => guideGroup.position.clone(),
    getDebugInfo: () => ({ parrotLoaded, storkLoaded, birdPerch })
  };
}
