import * as THREE from 'three';

/**
 * 5 real winter constellations visible over Iraq around midnight on Jan 1, 2027.
 * Coordinates are normalized parchment space [0..1] x [0..1].
 */
const CONSTELLATIONS = [
  {
    name: 'Orion',
    ar: 'الجبّار',
    stars: [[0.46, 0.36], [0.54, 0.38], [0.47, 0.49], [0.50, 0.48], [0.53, 0.47], [0.45, 0.61], [0.55, 0.60]],
    links: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]]
  },
  {
    name: 'Sirius',
    ar: 'الشعرى',
    stars: [[0.67, 0.66], [0.73, 0.72], [0.64, 0.76]],
    links: [[0, 1], [0, 2], [1, 2]]
  },
  {
    name: 'Pleiades',
    ar: 'الثريّا',
    stars: [[0.28, 0.31], [0.30, 0.29], [0.32, 0.31], [0.31, 0.34], [0.27, 0.34], [0.34, 0.33]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [2, 5]]
  },
  {
    name: 'Cassiopeia',
    ar: 'ذات الكرسي',
    stars: [[0.20, 0.66], [0.24, 0.60], [0.29, 0.65], [0.34, 0.59], [0.38, 0.64]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]]
  },
  {
    name: 'UrsaMajor',
    ar: 'الدب الأكبر',
    stars: [[0.66, 0.26], [0.71, 0.29], [0.75, 0.33], [0.78, 0.39], [0.85, 0.41], [0.84, 0.47], [0.77, 0.45]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]
  }
];

function drawStarMapCanvas(canvas, progress = 1.0) {
  const ctx = canvas.getContext('2d');
  const s = canvas.width;
  ctx.clearRect(0, 0, s, s);

  const bg = ctx.createRadialGradient(s / 2, s / 2, 20, s / 2, s / 2, s * 0.72);
  bg.addColorStop(0, '#FCF5E6');
  bg.addColorStop(0.72, '#EFE0C4');
  bg.addColorStop(1, '#DCC49E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, s, s);

  ctx.strokeStyle = 'rgba(168, 122, 48, 0.75)';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, s - 40, s - 40);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(30, 30, s - 60, s - 60);

  const cx = s / 2, cy = s / 2;
  ctx.save();
  ctx.strokeStyle = 'rgba(176, 132, 58, 0.45)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.40, 0, Math.PI * 2 * Math.min(1, progress * 1.4));
  ctx.stroke();

  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.30, 0, Math.PI * 2 * Math.min(1, progress * 1.25));
  ctx.stroke();
  ctx.setLineDash([]);

  if (progress > 0.12) {
    ctx.globalAlpha = Math.min(1, (progress - 0.12) * 2.2);
    ctx.fillStyle = '#8F6320';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('١/١/٢٠٢٧', cx, s - 48);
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
      ctx.strokeStyle = 'rgba(186, 130, 38, 0.90)';
      ctx.lineWidth = 2.4;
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
      ctx.arc(px, py, i === 0 ? 5.6 : 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF9E8';
      ctx.beginPath();
      ctx.arc(px, py, 2.0, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

function createSkyLabelSprite(text, scaleW = 5.4, fontSize = 30) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 64);
  ctx.font = `bold ${fontSize}px "Amiri", "Noto Naskh Arabic", Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';
  ctx.shadowColor = 'rgba(18, 12, 4, 0.85)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = '#FFE9B5';
  ctx.fillText(text, 128, 32);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    fog: false,
    toneMapped: false
  });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(scaleW, scaleW * 0.25, 1);
  return { sprite: sp, mat };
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
  ctx.fillStyle = '#3C1E0B';
  ctx.font = 'bold 28px "Amiri", "Vazirmatn", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';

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
 * Stage B Rituals Module:
 * - Gift #2: Velvet Celestial Atlas drawing Iraq Jan 1, 2027 constellations & projecting glowing 3D star-beams across the night sky dome
 * - Dual Wish-Flight Carriers: Inscribed glowing Wish Sky Lantern OR flapping Origami Moon Crane
 */
export function createRituals({ scene, interactive, preset, glowTex, consoleTopAnchor }) {
  const _col = new THREE.Color();
  const UP_AXIS = new THREE.Vector3(0, 1, 0);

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

  // Soft rising parchment sheet (NormalBlending avoids white glare over terrace)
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

  // Luminous 3D Celestial Constellation Dome centered around Moon (11, 22, -46)
  const skyMapGroup = new THREE.Group();
  const moonDir = new THREE.Vector3(11, 22, -46).normalize();
  const skyBeamMat = new THREE.MeshBasicMaterial({
    color: '#FFE499',
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
    toneMapped: false
  });
  const skyStarMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: '#FFF4D4',
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
    toneMapped: false
  });
  const skyLabelMats = [];

  const skyRight = new THREE.Vector3().crossVectors(UP_AXIS, moonDir).normalize();
  const skyUp = new THREE.Vector3().crossVectors(moonDir, skyRight).normalize();
  const skyAnchor = (u, v) => {
    const az = (u - 0.5) * 0.78;
    const el = (0.5 - v) * 0.46 + 0.02;
    return moonDir.clone()
      .addScaledVector(skyRight, az)
      .addScaledVector(skyUp, el)
      .normalize()
      .multiplyScalar(38.0);
  };

  CONSTELLATIONS.forEach((con) => {
    const nodes = con.stars.map(([u, v]) => skyAnchor(u, v));
    const centroid = new THREE.Vector3();
    nodes.forEach((pt, idx) => {
      centroid.add(pt);
      const sp = new THREE.Sprite(skyStarMat);
      sp.position.copy(pt);
      const sc = idx === 0 ? 2.4 : 1.7;
      sp.scale.set(sc, sc, 1);
      skyMapGroup.add(sp);
    });
    centroid.divideScalar(nodes.length);

    con.links.forEach(([a, b]) => {
      const pA = nodes[a];
      const pB = nodes[b];
      const dir = new THREE.Vector3().subVectors(pB, pA);
      const len = dir.length();
      if (len < 0.01) return;
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, len, 6, 1, true),
        skyBeamMat
      );
      beam.position.addVectors(pA, pB).multiplyScalar(0.5);
      beam.quaternion.setFromUnitVectors(UP_AXIS, dir.normalize());
      skyMapGroup.add(beam);
    });

    if (con.ar) {
      const { sprite, mat } = createSkyLabelSprite(con.ar, 4.8, 28);
      sprite.position.copy(centroid).addScaledVector(skyUp, -1.65);
      skyMapGroup.add(sprite);
      skyLabelMats.push(mat);
    }
  });

  // Glowing 3D lunar ecliptic ring around Moon direction
  const ringPts = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    ringPts.push(skyAnchor(0.5 + Math.cos(a) * 0.14, 0.5 + Math.sin(a) * 0.19));
  }
  const lunarRing = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ringPts, true), 64, 0.055, 6, true),
    skyBeamMat
  );
  skyMapGroup.add(lunarRing);

  const dateCap = createSkyLabelSprite('سماء ١/١/٢٠٢٧', 7.2, 32);
  dateCap.sprite.position.copy(skyAnchor(0.5, 0.86));
  skyMapGroup.add(dateCap.sprite);
  skyLabelMats.push(dateCap.mat);

  scene.add(skyMapGroup);

  let ritualState = 'closed'; // 'closed' | 'playing' | 'sky'
  let ritualStartMs = 0;
  let lastDrawProg = -1;
  let skyOpacity = 0;

  function triggerStarMap() {
    ritualStartMs = performance.now();
    lastDrawProg = -1;
    const wasSky = ritualState === 'sky';
    ritualState = 'playing';
    return wasSky ? 'replay' : 'start';
  }

  function finishRisingPaper() {
    risingMapMesh.visible = false;
    risingMat.opacity = 0;
    if (ritualState === 'playing') {
      ritualState = 'sky';
      skyOpacity = 1.0;
      coverPivot.rotation.z = 2.15;
      bookLight.intensity = 0.85;
      if (lastDrawProg < 1) {
        lastDrawProg = 1;
        drawStarMapCanvas(mapCanvas, 1.0);
        mapTex.needsUpdate = true;
      }
      pageMat.emissiveIntensity = 0.95;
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
    // 1. Star-Map 3-Phase Projection Ritual (wall-clock driven for consistent UX on every GPU)
    if (ritualState === 'playing') {
      const rt = Math.max(0, (performance.now() - ritualStartMs) / 1000);

      // Phase 1 (0.0..0.65s): velvet cover swings open
      const openF = THREE.MathUtils.clamp(rt / 0.65, 0, 1);
      const openEase = openF * openF * (3 - 2 * openF);
      coverPivot.rotation.z = openEase * 2.15;
      bookLight.intensity = openEase * 1.4;

      // Phase 2 (0.40..1.90s): progressive gold ink constellation drawing
      const drawProg = THREE.MathUtils.clamp((rt - 0.40) / 1.50, 0, 1);
      if (Math.abs(drawProg - lastDrawProg) > 0.03 || (drawProg === 1 && lastDrawProg !== 1)) {
        lastDrawProg = drawProg;
        drawStarMapCanvas(mapCanvas, drawProg);
        mapTex.needsUpdate = true;
      }
      pageMat.emissiveIntensity = 0.16 + drawProg * 0.85;

      // Phase 3 (1.60..3.40s): soft parchment lifts upward & away (never crossing Vista 4 camera)
      if (rt >= 1.60 && rt < 3.40) {
        const liftF = THREE.MathUtils.clamp((rt - 1.60) / 1.80, 0, 1);
        const liftEase = liftF * liftF * (3 - 2 * liftF);
        risingMapMesh.visible = true;
        risingMapMesh.position.set(
          THREE.MathUtils.lerp(bookGroup.position.x, 4.6, liftEase),
          THREE.MathUtils.lerp(bookGroup.position.y + 0.08, 8.2, liftEase),
          THREE.MathUtils.lerp(bookGroup.position.z, -14.5, liftEase)
        );
        risingMapMesh.rotation.set(
          THREE.MathUtils.lerp(-Math.PI / 2, -0.35, liftEase),
          THREE.MathUtils.lerp(bookGroup.rotation.y, 0.0, liftEase),
          0
        );
        risingMapMesh.scale.setScalar(1.0 + liftEase * 1.6);
        risingMat.opacity = Math.sin(liftF * Math.PI) * 0.65;
      } else {
        risingMapMesh.visible = false;
        risingMat.opacity = 0;
      }

      // Fade 3D celestial constellations across sky dome (1.75..3.35s)
      if (rt >= 1.75) {
        const skyF = THREE.MathUtils.clamp((rt - 1.75) / 1.60, 0, 1);
        const skyEase = skyF * skyF * (3 - 2 * skyF);
        skyOpacity = Math.max(skyOpacity, skyEase);
      }

      if (rt >= 3.40) {
        risingMapMesh.visible = false;
        risingMat.opacity = 0;
        ritualState = 'sky';
        skyOpacity = 1.0;
      }
    } else if (ritualState === 'sky') {
      coverPivot.rotation.z = THREE.MathUtils.lerp(coverPivot.rotation.z, 2.15, 1 - Math.exp(-3 * dt));
      skyOpacity = THREE.MathUtils.lerp(skyOpacity, 0.92 + Math.sin(elapsed * 0.9) * 0.06, 1 - Math.exp(-2.5 * dt));
      bookLight.intensity = 0.85 + Math.sin(elapsed * 1.6) * 0.18;
    }

    skyBeamMat.opacity = skyOpacity * 0.86;
    skyStarMat.opacity = skyOpacity;
    const lblOp = skyOpacity * 0.92;
    for (let i = 0; i < skyLabelMats.length; i++) {
      skyLabelMats[i].opacity = lblOp;
    }

    // 2. Wish Carriers (Lanterns & Flapping Origami Moon Cranes)
    for (let i = wishes.length - 1; i >= 0; i--) {
      const w = wishes[i];
      w.age += dt;
      if (w.mode === 'crane' && w.crane) {
        const spiralR = Math.min(2.6, 0.55 + w.age * 0.36);
        const ang = w.age * 0.72 + w.phase;
        w.group.position.x = w.start.x + Math.sin(ang) * spiralR;
        w.group.position.y = w.start.y + w.age * 0.88;
        w.group.position.z = w.start.z - w.age * 0.75 + (Math.cos(ang) - 1) * 0.65;
        w.group.rotation.y = Math.atan2(Math.cos(ang) * spiralR, -0.75 - Math.sin(ang) * 0.65);
        const flap = Math.sin(elapsed * 8.5 + w.phase) * 0.72;
        w.crane.wRPivot.rotation.z = flap;
        w.crane.wLPivot.rotation.z = -flap;
      } else {
        w.group.position.x += Math.sin(elapsed * 0.6 + w.phase) * 0.22 * dt;
        w.group.position.y += 0.78 * dt;
        w.group.position.z -= 0.42 * dt;
        w.group.rotation.y += 0.16 * dt;
      }
      w.trail.forEach((tr) => {
        const cyc = (elapsed * 1.3 + tr.phase) % 1;
        tr.mesh.position.y = -0.18 - cyc * 0.75;
        tr.mesh.scale.setScalar(1 - cyc * 0.65);
      });
      if (w.group.position.y > 32) {
        disposeWish(w);
        wishes.splice(i, 1);
      }
    }
  }

  return {
    update,
    setPreset,
    syncConsoleAnchor,
    triggerStarMap,
    finishRisingPaper,
    isStarMapOpen: () => ritualState !== 'closed',
    launchWish
  };
}
