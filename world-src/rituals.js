import * as THREE from 'three';

/**
 * 5 real winter constellations visible over Iraq around midnight on Jan 1, 2027,
 * arranged in a clean astronomical sanctuary AROUND the Moon disc (zero overlap!).
 * Coordinates are normalized parchment/sky-chart space [0..1] x [0..1] where (0.5, 0.5) = Moon center.
 */
const CONSTELLATIONS = [
  {
    key: 'orion',
    name: 'Orion',
    ar: 'الجبّار',
    stars: [[0.18, 0.24], [0.27, 0.26], [0.20, 0.35], [0.23, 0.34], [0.26, 0.33], [0.18, 0.45], [0.28, 0.44]],
    links: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]]
  },
  {
    key: 'pleiades',
    name: 'Pleiades',
    ar: 'الثريّا',
    stars: [[0.33, 0.14], [0.35, 0.12], [0.38, 0.14], [0.37, 0.18], [0.32, 0.18], [0.40, 0.16]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [2, 5]]
  },
  {
    key: 'sirius',
    name: 'Sirius',
    ar: 'الشعرى',
    stars: [[0.27, 0.61], [0.33, 0.68], [0.23, 0.72]],
    links: [[0, 1], [0, 2], [1, 2]]
  },
  {
    key: 'cassiopeia',
    name: 'Cassiopeia',
    ar: 'ذات الكرسي',
    stars: [[0.66, 0.22], [0.70, 0.16], [0.75, 0.23], [0.79, 0.15], [0.84, 0.21]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]]
  },
  {
    key: 'ursaMajor',
    name: 'UrsaMajor',
    ar: 'الدب الأكبر',
    stars: [[0.67, 0.56], [0.72, 0.59], [0.76, 0.62], [0.79, 0.67], [0.86, 0.68], [0.85, 0.74], [0.78, 0.73]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]
  }
];

function drawStarMapCanvas(canvas, progress = 1.0, dateCapText = 'سماء العراق — ١/١/٢٠٢٧', dir = 'rtl') {
  const ctx = canvas.getContext('2d');
  const s = canvas.width;
  ctx.clearRect(0, 0, s, s);

  const bg = ctx.createRadialGradient(s / 2, s / 2, 20, s / 2, s / 2, s * 0.72);
  bg.addColorStop(0, '#FCF6E9');
  bg.addColorStop(0.72, '#EFE0C4');
  bg.addColorStop(1, '#DCC49E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, s, s);

  ctx.strokeStyle = 'rgba(168, 122, 48, 0.75)';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, s - 40, s - 40);
  ctx.lineWidth = 1.4;
  ctx.strokeRect(30, 30, s - 60, s - 60);

  const cx = s / 2, cy = s / 2;
  ctx.save();
  ctx.strokeStyle = 'rgba(176, 132, 58, 0.40)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.40, 0, Math.PI * 2 * Math.min(1, progress * 1.4));
  ctx.stroke();

  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.16, 0, Math.PI * 2 * Math.min(1, progress * 1.25));
  ctx.stroke();
  ctx.setLineDash([]);

  // Delicate crescent Moon emblem at center sanctuary
  ctx.fillStyle = 'rgba(196, 148, 62, 0.72)';
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F7ECDA';
  ctx.beginPath();
  ctx.arc(cx + 6, cy - 4, 15, 0, Math.PI * 2);
  ctx.fill();

  if (progress > 0.12) {
    ctx.globalAlpha = Math.min(1, (progress - 0.12) * 2.2);
    ctx.fillStyle = '#8F6320';
    ctx.direction = dir;
    ctx.font = dir === 'ltr'
      ? '600 24px "Cormorant Garamond", Georgia, serif'
      : 'bold 24px "Amiri", "Noto Naskh Arabic", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(dateCapText, cx, s - 48);
  }
  ctx.restore();

  let totalSegs = 0;
  CONSTELLATIONS.forEach((c) => { totalSegs += c.links.length; });
  const visibleSegs = progress * totalSegs;
  let segIdx = 0;

  CONSTELLATIONS.forEach((con) => {
    con.links.forEach(([i0, i1]) => {
      const segFrac = THREE.MathUtils.clamp(visibleSegs - segIdx, 0, 1);
      segIdx++;
      if (segFrac <= 0) return;
      const p0 = con.stars[i0];
      const p1 = con.stars[i1];
      const x0 = p0[0] * s, y0 = p0[1] * s;
      const x1 = x0 + (p1[0] * s - x0) * segFrac;
      const y1 = y0 + (p1[1] * s - y0) * segFrac;
      ctx.strokeStyle = 'rgba(186, 130, 38, 0.85)';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    });
    con.stars.forEach(([sx, sy], i) => {
      if (progress < 0.08 + i * 0.03) return;
      const px = sx * s, py = sy * s;
      ctx.fillStyle = '#D99E36';
      ctx.beginPath();
      ctx.arc(px, py, i === 0 ? 4.8 : 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF9E8';
      ctx.beginPath();
      ctx.arc(px, py, 1.7, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

function createSkyLabelSprite(text, scaleW = 4.6, fontSize = 24, dir = 'rtl') {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 64;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  function draw(nextText, nextFontSize = fontSize, nextDir = dir) {
    ctx.clearRect(0, 0, 320, 64);
    ctx.font = nextDir === 'ltr'
      ? `600 ${nextFontSize}px "Cormorant Garamond", Georgia, serif`
      : `600 ${nextFontSize}px "Amiri", "Noto Naskh Arabic", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = nextDir;
    ctx.shadowColor = 'rgba(10, 8, 6, 0.90)';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#F6E2B8';
    ctx.fillText(nextText || '', 160, 32);
    tex.needsUpdate = true;
  }

  draw(text, fontSize, dir);

  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    fog: false,
    toneMapped: true
  });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(scaleW, scaleW * 0.2, 1);
  return { sprite: sp, mat, tex, draw };
}

function createWishLanternTexture(wishText) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#FFE4A8');
  g.addColorStop(0.55, '#FFD382');
  g.addColorStop(1, '#F2AE52');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = 'rgba(130, 74, 24, 0.55)';
  ctx.fillRect(0, 12, 512, 6);
  ctx.fillRect(0, 238, 512, 6);

  const text = (wishText || '').trim().slice(0, 88);
  const isRtl = /[\u0600-\u06FF]/.test(text);
  ctx.fillStyle = '#3C1E0B';
  ctx.font = isRtl
    ? 'bold 28px "Amiri", "Vazirmatn", Georgia, serif'
    : '600 26px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = isRtl ? 'rtl' : 'ltr';

  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > 220 && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  const drawLines = lines.slice(0, 3);
  [128, 384].forEach((cx) => {
    const startY = 128 - ((drawLines.length - 1) * 34) / 2;
    drawLines.forEach((ln, idx) => ctx.fillText(ln, cx, startY + idx * 34));
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildOrigamiCraneMesh() {
  const g = new THREE.Group();
  const paperMat = new THREE.MeshStandardMaterial({
    color: '#FFF9EE',
    emissive: '#FFE4A8',
    emissiveIntensity: 0.72,
    roughness: 0.52,
    metalness: 0.05,
    flatShading: true,
    side: THREE.DoubleSide
  });

  const bodyGeo = new THREE.OctahedronGeometry(0.11, 0);
  bodyGeo.scale(0.95, 0.58, 1.55);
  const body = new THREE.Mesh(bodyGeo, paperMat);

  const neck = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.22, 4), paperMat);
  neck.position.set(0, 0.11, 0.18);
  neck.rotation.x = 0.68;
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.09, 3), paperMat);
  beak.position.set(0, 0.175, 0.28);
  beak.rotation.x = 1.9;

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.24, 4), paperMat);
  tail.position.set(0, 0.10, -0.20);
  tail.rotation.x = -0.82;

  const wingGeo = new THREE.BufferGeometry();
  const verts = new Float32Array([
    0.0, 0.0, 0.12,
    0.0, 0.0, -0.10,
    0.42, 0.06, -0.02
  ]);
  wingGeo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  wingGeo.computeVertexNormals();

  const wRPivot = new THREE.Group();
  wRPivot.position.set(0.06, 0.02, 0);
  wRPivot.add(new THREE.Mesh(wingGeo, paperMat));

  const wLPivot = new THREE.Group();
  wLPivot.position.set(-0.06, 0.02, 0);
  const wLMesh = new THREE.Mesh(wingGeo, paperMat);
  wLMesh.scale.x = -1;
  wLPivot.add(wLMesh);

  g.add(body, neck, beak, tail, wRPivot, wLPivot);
  g.scale.setScalar(1.35);
  return { group: g, wLPivot, wRPivot, paperMat };
}

/**
 * Stage C Rituals Module:
 * - True astronomical Celestial Atlas with 5-stage wall-clock choreography:
 *   1) Book opens -> 2) Ink draws -> 3) Parchment dissolves into 60 rising stardust motes
 *   -> 4) Individual stars ignite one-by-one -> 5) Hair-fine golden filaments draw A→B -> Rings/Labels fade in
 * - Dual Wish-Flight Carriers: Inscribed glowing Wish Sky Lantern OR flapping Origami Moon Crane
 */
export function createRituals({ scene, interactive, preset, glowTex, sparkleTex, consoleTopAnchor, onStarIgnite }) {
  const _col = new THREE.Color();
  const UP_AXIS = new THREE.Vector3(0, 1, 0);
  const starMapSpriteTex = sparkleTex || glowTex;

  /* --- 1. Gift #2 — Velvet-Bound Celestial Star-Map Atlas on Console --- */
  const bookGroup = new THREE.Group();
  bookGroup.position.copy(consoleTopAnchor);
  bookGroup.rotation.y = -0.55;

  const velvetBookMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.envelopeColor),
    roughness: 0.85,
    metalness: 0.08
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.cakeFoil),
    metalness: 0.84,
    roughness: 0.24
  });

  const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.048, 0.30), velvetBookMat);
  baseSlab.position.y = 0.024;
  baseSlab.castShadow = true;
  baseSlab.receiveShadow = true;
  bookGroup.add(baseSlab);

  const mapCanvas = document.createElement('canvas');
  mapCanvas.width = 512;
  mapCanvas.height = 512;
  drawStarMapCanvas(mapCanvas, 0.08);
  const mapTex = new THREE.CanvasTexture(mapCanvas);
  mapTex.colorSpace = THREE.SRGBColorSpace;

  const pageMat = new THREE.MeshStandardMaterial({
    map: mapTex,
    emissive: '#FFD982',
    emissiveMap: mapTex,
    emissiveIntensity: 0.16,
    roughness: 0.72
  });
  const pageTop = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.26), pageMat);
  pageTop.rotation.x = -Math.PI / 2;
  pageTop.position.y = 0.050;
  bookGroup.add(pageTop);

  const coverPivot = new THREE.Group();
  coverPivot.position.set(-0.19, 0.052, 0);
  const coverMesh = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.014, 0.30), velvetBookMat);
  coverMesh.position.set(0.19, 0.007, 0);
  coverMesh.castShadow = true;
  const medallion = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.006, 8, 24), goldMat);
  medallion.rotation.x = Math.PI / 2;
  medallion.position.set(0.19, 0.016, 0);
  coverPivot.add(coverMesh, medallion);
  bookGroup.add(coverPivot);

  const bookLight = new THREE.PointLight('#FFD480', 0.0, 2.8, 1.8);
  bookLight.position.set(0, 0.38, 0);
  bookGroup.add(bookLight);

  const bookHit = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.56, 0.78),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  bookHit.position.y = 0.16;
  bookHit.userData = { interact: 'starmap' };
  bookGroup.add(bookHit);
  interactive.push(bookHit);
  scene.add(bookGroup);

  // Soft rising parchment sheet dissolving upward into stardust
  const risingMat = new THREE.MeshBasicMaterial({
    map: mapTex,
    color: '#FFE6AA',
    transparent: true,
    opacity: 0.0,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false
  });
  const risingMapMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.28), risingMat);
  risingMapMesh.visible = false;
  scene.add(risingMapMesh);

  // 60 swirling golden stardust motes launched as the parchment dissolves
  const DUST_COUNT = 60;
  const dustPos = new Float32Array(DUST_COUNT * 3);
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    map: starMapSpriteTex,
    color: '#FFE8B0',
    size: 0.34,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    toneMapped: true
  });
  const dustPts = new THREE.Points(dustGeo, dustMat);
  dustPts.frustumCulled = false;
  scene.add(dustPts);
  const dustMeta = Array.from({ length: DUST_COUNT }, (_, i) => ({
    angle: (i / DUST_COUNT) * Math.PI * 6,
    rad: 0.15 + (i % 7) * 0.24,
    lag: (i / DUST_COUNT) * 0.55,
    endX: -6 + ((i * 19) % 100) / 100 * 18,
    endY: 6.5 + ((i * 31) % 100) / 100 * 11,
    endZ: -20 - ((i * 13) % 100) / 100 * 12
  }));

  // Astronomical Celestial Constellation Dome framing Moon cleanly at (11, 22, -46)
  const skyMapGroup = new THREE.Group();
  const moonDir = new THREE.Vector3(11, 22, -46).normalize();
  const skyRight = new THREE.Vector3().crossVectors(UP_AXIS, moonDir).normalize();
  const skyUp = new THREE.Vector3().crossVectors(moonDir, skyRight).normalize();

  const skyAnchor = (u, v) => {
    const az = (u - 0.5) * 0.58;
    const el = (0.5 - v) * 0.44 + 0.02;
    return moonDir.clone()
      .addScaledVector(skyRight, az)
      .addScaledVector(skyUp, el)
      .normalize()
      .multiplyScalar(39.0);
  };

  // Hair-fine shared filament material (crisp astronomical gold line, zero neon bloom)
  const filamentMat = new THREE.MeshBasicMaterial({
    color: '#F4D68E',
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    fog: false,
    toneMapped: true
  });
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#EAD096',
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    fog: false,
    toneMapped: true
  });

  // Base unit cylinder anchored at y=0 so scaling .y draws cleanly from star A -> star B
  const unitBeamGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.0, 5, 1, true);
  unitBeamGeo.translate(0, 0.5, 0);

  const skyStars = [];
  const skyFilaments = [];
  const skyLabelMats = [];
  const skyLabelRefs = [];
  let currentDateCap = 'سماء العراق — ١/١/٢٠٢٧';
  let currentDir = 'rtl';
  let starCounter = 0;

  CONSTELLATIONS.forEach((con) => {
    const nodes = con.stars.map(([u, v]) => skyAnchor(u, v));
    const centroid = new THREE.Vector3();
    nodes.forEach((pt, idx) => {
      centroid.add(pt);
      const sMat = new THREE.SpriteMaterial({
        map: starMapSpriteTex,
        color: idx === 0 ? '#FFF7DF' : '#FBE4B4',
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
        toneMapped: true
      });
      const sp = new THREE.Sprite(sMat);
      sp.position.copy(pt);
      const sc = idx === 0 ? 1.05 : 0.68;
      sp.scale.set(sc, sc, 1);
      skyMapGroup.add(sp);
      skyStars.push({ sprite: sp, mat: sMat, baseScale: sc, index: starCounter++, phase: idx * 1.1 });
    });
    centroid.divideScalar(nodes.length);

    con.links.forEach(([a, b]) => {
      const pA = nodes[a];
      const pB = nodes[b];
      const dir = new THREE.Vector3().subVectors(pB, pA);
      const len = dir.length();
      if (len < 0.01) return;
      const beam = new THREE.Mesh(unitBeamGeo, filamentMat);
      beam.position.copy(pA);
      beam.quaternion.setFromUnitVectors(UP_AXIS, dir.normalize());
      beam.scale.set(1, 0.001, 1);
      beam.visible = false;
      skyMapGroup.add(beam);
      skyFilaments.push({ mesh: beam, len });
    });

    if (con.ar) {
      const label = createSkyLabelSprite(con.ar, 4.4, 24, 'rtl');
      label.sprite.position.copy(centroid).addScaledVector(skyUp, -1.65);
      skyMapGroup.add(label.sprite);
      skyLabelMats.push(label.mat);
      skyLabelRefs.push({ key: con.key, label, fontSize: 24 });
    }
  });

  // Subtle ultra-fine astrolabe coordinate rings framing Moon sanctuary
  const makeAstroRing = (rx, ry, tubeR) => {
    const pts = [];
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push(skyAnchor(0.5 + Math.cos(a) * rx, 0.5 + Math.sin(a) * ry));
    }
    return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 72, tubeR, 5, true), ringMat);
  };
  skyMapGroup.add(makeAstroRing(0.16, 0.24, 0.016));
  skyMapGroup.add(makeAstroRing(0.39, 0.42, 0.014));

  const dateCap = createSkyLabelSprite(currentDateCap, 6.4, 25, 'rtl');
  dateCap.sprite.position.copy(skyAnchor(0.46, 0.84));
  skyMapGroup.add(dateCap.sprite);
  skyLabelMats.push(dateCap.mat);

  scene.add(skyMapGroup);

  let ritualState = 'closed'; // 'closed' | 'playing' | 'sky'
  let ritualStartMs = 0;
  let lastDrawProg = -1;
  let starsLitCount = 0;
  let ringLabelOpacity = 0;
  let skyFilamentBase = 0;

  // Soft ambient preview (shimmering star-map gently visible in Sanctuary even before console ritual!)
  let ambientSkyPreview = false;
  let ambientPreviewMix = 0;
  let sanctuaryMode = false;

  // 3D Shooting Stars / Meteors Pool (interactive tap-to-catch + automatic nocturnal arcs!)
  const meteorGroup = new THREE.Group();
  scene.add(meteorGroup);
  const mTailCanvas = document.createElement('canvas');
  mTailCanvas.width = 16;
  mTailCanvas.height = 64;
  const mTailCtx = mTailCanvas.getContext('2d');
  const mGrad = mTailCtx.createLinearGradient(0, 0, 0, 64);
  mGrad.addColorStop(0.0, 'rgba(255,255,255,0.98)');
  mGrad.addColorStop(0.22, 'rgba(255,255,255,0.58)');
  mGrad.addColorStop(0.65, 'rgba(255,255,255,0.14)');
  mGrad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  mTailCtx.fillStyle = mGrad;
  mTailCtx.fillRect(0, 0, 16, 64);
  const mTailAlphaTex = new THREE.CanvasTexture(mTailCanvas);

  const meteorTailGeo = new THREE.CylinderGeometry(0.045, 0.004, 4.4, 5, 1, true);
  meteorTailGeo.translate(0, -2.2, 0);
  const meteorHitGeo = new THREE.SphereGeometry(2.4, 8, 8);
  const meteorHitMat = new THREE.MeshBasicMaterial({ visible: false });
  const meteors = [];
  for (let i = 0; i < 4; i++) {
    const mg = new THREE.Group();
    mg.visible = false;
    const headMat = new THREE.SpriteMaterial({
      map: starMapSpriteTex,
      color: '#FFF6DE',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      toneMapped: true
    });
    const head = new THREE.Sprite(headMat);
    head.scale.set(1.05, 1.05, 1);

    const tailMat = new THREE.MeshBasicMaterial({
      color: '#F8DC9E',
      alphaMap: mTailAlphaTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide,
      toneMapped: true
    });
    const tail = new THREE.Mesh(meteorTailGeo, tailMat);

    const hit = new THREE.Mesh(meteorHitGeo, meteorHitMat);
    hit.userData = { interact: 'meteor', idx: i };
    interactive.push(hit);

    mg.add(head, tail, hit);
    meteorGroup.add(mg);
    meteors.push({
      group: mg,
      head,
      headMat,
      tail,
      tailMat,
      active: false,
      age: 0,
      dur: 2.2,
      from: new THREE.Vector3(),
      to: new THREE.Vector3(),
      dir: new THREE.Vector3()
    });
  }

  // Burst sparkles when Naba catches a shooting star
  const mBurstCount = 24;
  const mBurstPos = new Float32Array(mBurstCount * 3);
  const mBurstGeo = new THREE.BufferGeometry();
  mBurstGeo.setAttribute('position', new THREE.BufferAttribute(mBurstPos, 3));
  const mBurstMat = new THREE.PointsMaterial({
    map: starMapSpriteTex,
    color: '#FFE0BA',
    size: 0.72,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
    toneMapped: true
  });
  const mBurstPts = new THREE.Points(mBurstGeo, mBurstMat);
  mBurstPts.frustumCulled = false;
  scene.add(mBurstPts);
  const mBurstVel = Array.from({ length: mBurstCount }, (_, i) => {
    const a = (i / mBurstCount) * Math.PI * 2;
    const sp = 2.0 + (i % 4) * 1.1;
    return [Math.cos(a) * sp, Math.sin(a) * sp, Math.sin(i * 2.1) * 0.8];
  });
  const mBurstOrigin = new THREE.Vector3();
  let mBurstAge = 99;
  let meteorClock = 0;
  let nextAutoMeteorAt = 4.2;

  function spawnShootingStar(customFrom = null, customTo = null, dur = 2.4) {
    const slot = meteors.find((m) => !m.active) || meteors[0];
    if (customFrom && customTo) {
      slot.from.copy(customFrom);
      slot.to.copy(customTo);
    } else {
      const x0 = -12 + Math.random() * 14;
      const y0 = 17 + Math.random() * 5;
      const z0 = -28 - Math.random() * 8;
      slot.from.set(x0, y0, z0);
      slot.to.set(x0 + 13 + Math.random() * 7, y0 - 7.5 - Math.random() * 3.5, z0 - 2.0);
    }
    slot.dir.subVectors(slot.to, slot.from).normalize();
    slot.tail.quaternion.setFromUnitVectors(UP_AXIS, slot.dir);
    slot.age = 0;
    slot.dur = dur;
    slot.active = true;
    slot.group.position.copy(slot.from);
    slot.group.visible = true;
    slot.headMat.opacity = 0;
    slot.tailMat.opacity = 0;
    return slot;
  }

  function triggerMeteorShower(count = 3) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        spawnShootingStar(
          new THREE.Vector3(-10 + i * 4.5, 19.5 + (i % 2) * 2.0, -30 - i * 2),
          new THREE.Vector3(6 + i * 4.0, 10.5 + (i % 2) * 1.5, -32 - i * 2),
          2.6 + i * 0.25
        );
      }, i * 520);
    }
  }

  function catchMeteor(idx) {
    const m = meteors[idx];
    if (!m || !m.active) return false;
    mBurstOrigin.copy(m.group.position);
    mBurstAge = 0;
    m.active = false;
    m.group.visible = false;
    m.headMat.opacity = 0;
    m.tailMat.opacity = 0;
    return true;
  }

  function debugSpawnHeroMeteor() {
    const s = spawnShootingStar(
      new THREE.Vector3(-3.5, 17.8, -29.0),
      new THREE.Vector3(9.5, 10.2, -31.0),
      3.8
    );
    s.age = 1.35;
    const u = s.age / s.dur;
    s.group.position.lerpVectors(s.from, s.to, u);
    s.headMat.opacity = 1.0;
    s.tailMat.opacity = 0.85;
  }

  function setAmbientSkyPreview(active, instant = false) {
    ambientSkyPreview = !!active;
    if (instant) ambientPreviewMix = ambientSkyPreview ? 1.0 : 0.0;
  }

  function setSanctuaryMode(active) {
    sanctuaryMode = !!active;
    if (sanctuaryMode) nextAutoMeteorAt = Math.min(nextAutoMeteorAt, meteorClock + 2.0);
  }

  function triggerStarMap() {
    ritualStartMs = performance.now();
    lastDrawProg = -1;
    starsLitCount = 0;
    ringLabelOpacity = 0;
    skyFilamentBase = 0;
    const wasSky = ritualState === 'sky';
    skyStars.forEach((s) => { s.mat.opacity = 0; s.sprite.scale.setScalar(0.01); });
    skyFilaments.forEach((f) => { f.mesh.visible = false; f.mesh.scale.y = 0.001; });
    skyLabelMats.forEach((m) => { m.opacity = 0; });
    ringMat.opacity = 0;
    ritualState = 'playing';
    return wasSky ? 'replay' : 'start';
  }

  function finishRisingPaper() {
    risingMapMesh.visible = false;
    risingMat.opacity = 0;
    dustMat.opacity = 0;
    if (ritualState === 'playing') {
      ritualState = 'sky';
      coverPivot.rotation.z = 2.15;
      bookLight.intensity = 0.85;
      if (lastDrawProg < 1) {
        lastDrawProg = 1;
        drawStarMapCanvas(mapCanvas, 1.0, currentDateCap, currentDir);
        mapTex.needsUpdate = true;
      }
      pageMat.emissiveIntensity = 0.92;
      skyStars.forEach((s) => {
        s.mat.opacity = 0.95;
        s.sprite.scale.set(s.baseScale, s.baseScale, 1);
      });
      skyFilaments.forEach((f) => {
        f.mesh.visible = true;
        f.mesh.scale.y = f.len;
      });
      skyFilamentBase = 0.72;
      ringLabelOpacity = 1.0;
    }
  }

  function syncConsoleAnchor(vec3) {
    if (vec3) bookGroup.position.copy(vec3);
  }

  /* --- 2. Dual Wish-Flight Carriers (Lantern OR Flapping Origami Crane) --- */
  const wishes = [];
  const moteGeo = new THREE.SphereGeometry(0.016, 6, 6);
  const moteMat = new THREE.MeshBasicMaterial({
    color: '#FFE08A',
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  function disposeWish(w) {
    scene.remove(w.group);
    if (w.disposables) w.disposables.forEach((d) => { if (d && d.dispose) d.dispose(); });
  }

  function launchWish({ text, mode = 'lantern', startPos }) {
    while (wishes.length >= 12) {
      disposeWish(wishes.shift());
    }
    const start = startPos
      ? startPos.clone()
      : new THREE.Vector3((Math.random() - 0.5) * 2.2, 1.85, -8.8);

    const group = new THREE.Group();
    group.position.copy(start);
    const disposables = [];
    let crane = null;

    if (mode === 'crane') {
      crane = buildOrigamiCraneMesh();
      group.add(crane.group);
      disposables.push(crane.paperMat);
    } else {
      const tex = createWishLanternTexture(text);
      const shellGeo = new THREE.CylinderGeometry(0.25, 0.18, 0.52, 14, 1, true);
      const shellMat = new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#FFD07A',
        emissiveMap: tex,
        emissiveIntensity: 1.05,
        roughness: 0.65,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide
      });
      const shell = new THREE.Mesh(shellGeo, shellMat);
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.18, 0.014, 6, 16),
        new THREE.MeshStandardMaterial({ color: '#4A2C1A', roughness: 0.8 })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = -0.25;
      const haloMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: '#FFD07A',
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(1.25, 1.25, 1);
      group.add(shell, rim, halo);
      disposables.push(tex, shellGeo, shellMat, haloMat);
    }

    const trail = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(moteGeo, moteMat);
      m.position.set((Math.random() - 0.5) * 0.28, -0.18 - i * 0.12, (Math.random() - 0.5) * 0.28);
      group.add(m);
      trail.push({ mesh: m, phase: i * 0.9 });
    }

    scene.add(group);
    wishes.push({
      group,
      mode,
      crane,
      trail,
      disposables,
      start: start.clone(),
      age: 0,
      phase: Math.random() * Math.PI * 2
    });
  }

  function setPreset(p, ca = 1.0) {
    _col.set(p.envelopeColor);
    velvetBookMat.color.lerp(_col, ca);
    _col.set(p.cakeFoil);
    goldMat.color.lerp(_col, ca);
  }

  function update(elapsed, dt) {
    // 1. Unhurried 14.5s Star-Map Choreography
    if (ritualState === 'playing') {
      const rt = Math.max(0, (performance.now() - ritualStartMs) / 1000);

      // Stage 1 (0.0..1.6s): velvet cover opens gently
      const openF = THREE.MathUtils.clamp(rt / 1.60, 0, 1);
      const openEase = openF * openF * (3 - 2 * openF);
      coverPivot.rotation.z = openEase * 2.15;
      bookLight.intensity = openEase * 1.35;

      // Stage 2 (1.1..3.8s): ink draws progressively across parchment
      const drawProg = THREE.MathUtils.clamp((rt - 1.10) / 2.70, 0, 1);
      if (Math.abs(drawProg - lastDrawProg) > 0.03 || (drawProg === 1 && lastDrawProg !== 1)) {
        lastDrawProg = drawProg;
        drawStarMapCanvas(mapCanvas, drawProg, currentDateCap, currentDir);
        mapTex.needsUpdate = true;
      }
      pageMat.emissiveIntensity = 0.16 + drawProg * 0.78;

      // Stage 3 (3.6..6.2s): parchment lifts & dissolves into 60 swirling golden stardust motes
      if (rt >= 3.60 && rt < 6.45) {
        const liftF = THREE.MathUtils.clamp((rt - 3.60) / 2.60, 0, 1);
        const liftEase = liftF * liftF * (3 - 2 * liftF);
        risingMapMesh.visible = liftF < 0.85;
        risingMapMesh.position.set(
          THREE.MathUtils.lerp(bookGroup.position.x, 4.2, liftEase),
          THREE.MathUtils.lerp(bookGroup.position.y + 0.08, 7.2, liftEase),
          THREE.MathUtils.lerp(bookGroup.position.z, -14.0, liftEase)
        );
        risingMapMesh.rotation.set(
          THREE.MathUtils.lerp(-Math.PI / 2, -0.32, liftEase),
          THREE.MathUtils.lerp(bookGroup.rotation.y, 0.0, liftEase),
          0
        );
        risingMapMesh.scale.setScalar(1.0 + liftEase * 1.4);
        risingMat.opacity = Math.sin(Math.min(1, liftF / 0.85) * Math.PI) * 0.62;

        const dArr = dustGeo.attributes.position.array;
        for (let i = 0; i < DUST_COUNT; i++) {
          const dm = dustMeta[i];
          const df = THREE.MathUtils.clamp((rt - 3.7 - dm.lag) / 2.0, 0, 1);
          const swirl = dm.rad * (1 + df * 3.5) * Math.sin(df * Math.PI);
          dArr[i * 3] = THREE.MathUtils.lerp(bookGroup.position.x, dm.endX, df) + Math.cos(dm.angle + df * 5.0) * swirl;
          dArr[i * 3 + 1] = THREE.MathUtils.lerp(bookGroup.position.y + 0.14, dm.endY, df);
          dArr[i * 3 + 2] = THREE.MathUtils.lerp(bookGroup.position.z, dm.endZ, df) + Math.sin(dm.angle + df * 5.0) * swirl;
        }
        dustGeo.attributes.position.needsUpdate = true;
        dustMat.opacity = Math.sin(THREE.MathUtils.clamp((rt - 3.6) / 2.85, 0, 1) * Math.PI) * 0.90;
      } else {
        risingMapMesh.visible = false;
        risingMat.opacity = 0;
        dustMat.opacity = 0;
      }

      // Stage 4 (5.6..9.4s): stars ignite sequentially one-by-one
      const starProg = THREE.MathUtils.clamp((rt - 5.6) / 3.8, 0, 1);
      const totalStars = skyStars.length;
      const targetLit = Math.floor(starProg * totalStars + 0.001);
      if (targetLit > starsLitCount) {
        if (onStarIgnite && starsLitCount % 2 === 0) onStarIgnite(starsLitCount);
        starsLitCount = targetLit;
      }
      skyStars.forEach((s, i) => {
        const local = THREE.MathUtils.clamp((starProg * totalStars - i) * 1.4, 0, 1);
        const pop = local * local * (3 - 2 * local);
        const twinkle = 0.88 + 0.12 * Math.sin(elapsed * 2.8 + s.phase);
        s.mat.opacity = pop * 0.95 * twinkle;
        const sc = s.baseScale * (0.25 + pop * 0.75 + Math.sin(local * Math.PI) * 0.25);
        s.sprite.scale.set(sc, sc, 1);
      });

      // Stage 5 (9.0..12.8s): hair-fine golden filaments draw from Star A -> Star B
      const filProg = THREE.MathUtils.clamp((rt - 9.0) / 3.8, 0, 1);
      const totalF = skyFilaments.length;
      skyFilaments.forEach((f, i) => {
        const seg = THREE.MathUtils.clamp(filProg * totalF - i, 0, 1);
        if (seg > 0.001) {
          f.mesh.visible = true;
          f.mesh.scale.y = Math.max(0.001, f.len * seg);
        } else {
          f.mesh.visible = false;
        }
      });
      skyFilamentBase = filProg > 0 ? 0.72 : 0;

      // Stage 6 (12.2..14.5s): subtle astrolabe rings & Arabic labels fade in + celebratory meteor!
      ringLabelOpacity = THREE.MathUtils.clamp((rt - 12.2) / 2.3, 0, 1);

      if (rt >= 14.55) {
        risingMapMesh.visible = false;
        risingMat.opacity = 0;
        dustMat.opacity = 0;
        ritualState = 'sky';
        skyFilamentBase = 0.72;
        ringLabelOpacity = 1.0;
        spawnShootingStar();
      }
      filamentMat.opacity = skyFilamentBase;
      ringMat.opacity = ringLabelOpacity * 0.18;
      const lblOp = ringLabelOpacity * 0.86;
      for (let i = 0; i < skyLabelMats.length; i++) skyLabelMats[i].opacity = lblOp;
    } else if (ritualState === 'sky') {
      coverPivot.rotation.z = THREE.MathUtils.lerp(coverPivot.rotation.z, 2.15, 1 - Math.exp(-3 * dt));
      bookLight.intensity = 0.85 + Math.sin(elapsed * 1.6) * 0.14;
      skyFilamentBase = 0.66 + Math.sin(elapsed * 0.9) * 0.06;
      ringLabelOpacity = THREE.MathUtils.lerp(ringLabelOpacity, 0.95, 1 - Math.exp(-2.5 * dt));
      skyStars.forEach((s) => {
        const twinkle = 0.85 + 0.15 * Math.sin(elapsed * 2.4 + s.phase);
        s.mat.opacity = twinkle;
        s.sprite.scale.set(s.baseScale, s.baseScale, 1);
      });
      filamentMat.opacity = skyFilamentBase;
      ringMat.opacity = ringLabelOpacity * 0.18;
      const lblOp = ringLabelOpacity * 0.86;
      for (let i = 0; i < skyLabelMats.length; i++) skyLabelMats[i].opacity = lblOp;
    } else {
      // Closed ritual: softly shimmer ambient star-map preview when in Sanctuary!
      const tgt = ambientSkyPreview ? 1.0 : 0.0;
      ambientPreviewMix += (tgt - ambientPreviewMix) * (1 - Math.exp(-2.2 * dt));
      if (ambientPreviewMix > 0.008) {
        skyStars.forEach((s) => {
          const twinkle = 0.82 + 0.18 * Math.sin(elapsed * 2.1 + s.phase);
          s.mat.opacity = 0.58 * ambientPreviewMix * twinkle;
          s.sprite.scale.set(s.baseScale * 0.88, s.baseScale * 0.88, 1);
        });
        skyFilaments.forEach((f) => {
          f.mesh.visible = true;
          f.mesh.scale.y = f.len;
        });
        filamentMat.opacity = 0.36 * ambientPreviewMix;
        ringMat.opacity = 0.11 * ambientPreviewMix;
        const lblOp = 0.58 * ambientPreviewMix;
        for (let i = 0; i < skyLabelMats.length; i++) skyLabelMats[i].opacity = lblOp;
      } else {
        filamentMat.opacity = 0;
        ringMat.opacity = 0;
        for (let i = 0; i < skyLabelMats.length; i++) skyLabelMats[i].opacity = 0;
      }
    }

    // 2. Shooting Stars / Meteors auto-schedule & animation (frame-synced clock prevents stacking)
    meteorClock += dt;
    if (meteorClock >= nextAutoMeteorAt) {
      const activeCount = meteors.reduce((acc, m) => acc + (m.active ? 1 : 0), 0);
      const maxAuto = sanctuaryMode ? 2 : 1;
      if (activeCount < maxAuto) spawnShootingStar();
      nextAutoMeteorAt = meteorClock + (sanctuaryMode ? 3.2 + Math.random() * 2.2 : 5.4 + Math.random() * 3.0);
    }
    meteors.forEach((m) => {
      if (!m.active) return;
      m.age += dt;
      const u = m.age / m.dur;
      if (u >= 1.0) {
        m.active = false;
        m.group.visible = false;
        m.headMat.opacity = 0;
        m.tailMat.opacity = 0;
        return;
      }
      m.group.position.lerpVectors(m.from, m.to, u);
      const env = Math.sin(u * Math.PI);
      m.headMat.opacity = Math.min(1, env * 1.45);
      m.tailMat.opacity = env * 0.78;
    });

    if (mBurstAge < 1.6) {
      mBurstAge += dt;
      const f = mBurstAge / 1.6;
      const arr = mBurstGeo.attributes.position.array;
      for (let i = 0; i < mBurstCount; i++) {
        const v = mBurstVel[i];
        arr[i * 3] = mBurstOrigin.x + v[0] * f;
        arr[i * 3 + 1] = mBurstOrigin.y + v[1] * f - f * f * 1.6;
        arr[i * 3 + 2] = mBurstOrigin.z + v[2] * f;
      }
      mBurstGeo.attributes.position.needsUpdate = true;
      mBurstMat.opacity = Math.max(0, 1 - f) * 0.96;
    } else {
      mBurstMat.opacity = 0;
    }

    // 3. Wish Carriers (Unhurried Lanterns & Flapping Origami Moon Cranes)
    for (let i = wishes.length - 1; i >= 0; i--) {
      const w = wishes[i];
      w.age += dt;
      if (w.mode === 'crane' && w.crane) {
        const spiralR = Math.min(2.6, 0.55 + w.age * 0.28);
        const ang = w.age * 0.58 + w.phase;
        w.group.position.x = w.start.x + Math.sin(ang) * spiralR;
        w.group.position.y = w.start.y + w.age * 0.48;
        w.group.position.z = w.start.z - w.age * 0.50 + (Math.cos(ang) - 1) * 0.55;
        w.group.rotation.y = Math.atan2(Math.cos(ang) * spiralR, -0.50 - Math.sin(ang) * 0.55);
        const flap = Math.sin(elapsed * 7.2 + w.phase) * 0.72;
        w.crane.wRPivot.rotation.z = flap;
        w.crane.wLPivot.rotation.z = -flap;
      } else {
        w.group.position.x += Math.sin(elapsed * 0.45 + w.phase) * 0.18 * dt;
        w.group.position.y += 0.42 * dt;
        w.group.position.z -= 0.28 * dt;
        w.group.rotation.y += 0.12 * dt;
      }
      w.trail.forEach((tr) => {
        const cyc = (elapsed * 0.95 + tr.phase) % 1;
        tr.mesh.position.y = -0.18 - cyc * 0.75;
        tr.mesh.scale.setScalar(1 - cyc * 0.65);
      });
      if (w.group.position.y > 32) {
        disposeWish(w);
        wishes.splice(i, 1);
      }
    }
  }

  function setLanguage(lang, skyLabels) {
    if (!skyLabels) return;
    currentDir = lang === 'en' ? 'ltr' : 'rtl';
    currentDateCap = skyLabels.dateCap || currentDateCap;
    skyLabelRefs.forEach(({ key, label, fontSize }) => {
      if (skyLabels[key]) label.draw(skyLabels[key], fontSize, currentDir);
    });
    dateCap.draw(currentDateCap, 25, currentDir);
    drawStarMapCanvas(mapCanvas, Math.max(0.08, lastDrawProg > 0 ? lastDrawProg : 0.08), currentDateCap, currentDir);
    mapTex.needsUpdate = true;
  }

  return {
    update,
    setPreset,
    setLanguage,
    syncConsoleAnchor,
    triggerStarMap,
    finishRisingPaper,
    setAmbientSkyPreview,
    setSanctuaryMode,
    spawnShootingStar,
    triggerMeteorShower,
    catchMeteor,
    debugSpawnHeroMeteor,
    isStarMapOpen: () => ritualState !== 'closed',
    getStarMapState: () => ritualState,
    getActiveMeteorCount: () => meteors.filter((m) => m.active).length,
    launchWish
  };
}
