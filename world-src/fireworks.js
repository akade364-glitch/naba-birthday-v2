import * as THREE from 'three';

/**
 * Sample crisp 3D target points for the Arabic name "نبأ" rendered on an offscreen canvas.
 * Ensures even distribution, upright orientation facing +Z, and zero NaN coordinates.
 */
function sampleArabicNamePoints(text = 'نبأ', widthM = 7.0, heightM = 3.6, targetCount = 460, isRtl = true) {
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = isRtl ? 'rtl' : 'ltr';
  ctx.font = isRtl
    ? 'bold 156px "Amiri", "Noto Naskh Arabic", "FreeSerif", "DejaVu Sans", Georgia, serif'
    : 'bold 150px "Cormorant Garamond", "FreeSerif", Georgia, serif';
  ctx.fillText(text, w / 2, h / 2 + 6);

  const data = ctx.getImageData(0, 0, w, h).data;
  const pixels = [];
  for (let y = 0; y < h; y += 3) {
    for (let x = 0; x < w; x += 3) {
      const a = data[(y * w + x) * 4 + 3];
      if (a > 128) pixels.push([x, y]);
    }
  }

  // Fallback dots if running in a fontless environment
  if (pixels.length < 40) {
    for (let i = 0; i < 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      pixels.push([w / 2 + Math.cos(a) * 140, h / 2 + Math.sin(a) * 60]);
    }
  }

  // Compute tight bounding box for clean centered scaling
  let minX = w, maxX = 0, minY = h, maxY = 0;
  for (let i = 0; i < pixels.length; i++) {
    const [px, py] = pixels[i];
    if (px < minX) minX = px;
    if (px > maxX) maxX = px;
    if (py < minY) minY = py;
    if (py > maxY) maxY = py;
  }
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const scale = Math.min(widthM / spanX, heightM / spanY);
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;

  // Deterministic stride sampling for crisp even stroke coverage, padded to exact targetCount
  const out = [];
  const step = Math.max(1, pixels.length / targetCount);
  for (let i = 0; i < pixels.length && out.length < targetCount; i += step) {
    const [px, py] = pixels[Math.floor(i)];
    out.push([
      (px - cx) * scale,
      (cy - py) * scale,
      (Math.sin(i * 1.7) * 0.10)
    ]);
  }
  const baseLen = out.length || 1;
  while (out.length < targetCount) {
    const src = out[out.length % baseLen];
    out.push([src[0], src[1], src[2] + ((out.length % 3) - 1) * 0.02]);
  }
  return out;
}

const PALETTE = [
  new THREE.Color('#F9DF9B'), // champagne gold
  new THREE.Color('#F6B3C2'), // rose blush
  new THREE.Color('#FFF7EA'), // pearl ivory
  new THREE.Color('#EAC6A8'), // warm peach gold
  new THREE.Color('#E3C8F4')  // soft moon lilac
];

/**
 * 3D Night-Sky Fireworks Engine with a hero calligraphy burst spelling "نبأ".
 * Wall-clock timed so choreography plays cleanly even under slow mobile/software GPUs.
 */
export function createFireworks({ scene, glowTex, sparkleTex, onBurstAudio, onNameFormed }) {
  const root = new THREE.Group();
  scene.add(root);

  const spriteMap = sparkleTex || glowTex;
  const flashLight = new THREE.PointLight('#FFE2B0', 0, 32, 1.4);
  flashLight.position.set(0, 7.8, -17.5);
  root.add(flashLight);

  // Build 4 opening shells + 2 flanking golden shells + 1 hero "نبأ" burst (~21.8s symphony)
  const BURST_SPECS = [
    { launchAt: 0.0, flightDur: 1.35, from: [-4.4, 0.8, -16.8], apex: [-4.2, 7.2, -18.4], count: 140, color: PALETTE[0], color2: PALETTE[2] },
    { launchAt: 1.5, flightDur: 1.35, from: [4.2, 0.8, -16.6], apex: [4.0, 7.6, -18.2], count: 140, color: PALETTE[1], color2: PALETTE[2] },
    { launchAt: 3.1, flightDur: 1.30, from: [-2.2, 0.8, -17.2], apex: [-2.4, 9.2, -19.0], count: 140, color: PALETTE[4], color2: PALETTE[0] },
    { launchAt: 4.7, flightDur: 1.25, from: [2.8, 0.8, -17.0], apex: [2.9, 8.8, -18.6], count: 140, color: PALETTE[3], color2: PALETTE[1] },
    { launchAt: 8.4, flightDur: 1.30, from: [-5.6, 0.8, -17.0], apex: [-5.4, 8.2, -18.5], count: 130, color: PALETTE[0], color2: PALETTE[1] },
    { launchAt: 11.4, flightDur: 1.30, from: [5.6, 0.8, -17.0], apex: [5.4, 8.4, -18.5], count: 130, color: PALETTE[0], color2: PALETTE[2] }
  ];

  const bursts = BURST_SPECS.map((spec) => {
    const rocketPos = new Float32Array(22 * 3);
    const rocketGeo = new THREE.BufferGeometry();
    rocketGeo.setAttribute('position', new THREE.BufferAttribute(rocketPos, 3));
    const rocketMat = new THREE.PointsMaterial({
      map: glowTex,
      color: '#FFE5B4',
      size: 0.42,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false
    });
    const rocketPts = new THREE.Points(rocketGeo, rocketMat);
    rocketPts.frustumCulled = false;
    root.add(rocketPts);

    const n = spec.count;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const vel = [];
    const seeds = [];
    for (let i = 0; i < n; i++) {
      // Fibonacci sphere + mild organic jitter
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const spd = 2.6 + (Math.sin(i * 12.9898) * 0.5 + 0.5) * 2.2;
      vel.push([
        Math.sin(phi) * Math.cos(theta) * spd,
        Math.cos(phi) * spd,
        Math.sin(phi) * Math.sin(theta) * spd * 0.72
      ]);
      seeds.push((Math.sin(i * 78.233) * 0.5 + 0.5) * Math.PI * 2);
      const c = i % 3 === 0 ? spec.color2 : spec.color;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      map: spriteMap,
      size: 0.52,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
      toneMapped: true
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    root.add(pts);

    return { spec, rocketGeo, rocketMat, rocketPts, geo, mat, pts, vel, seeds, burstPlayed: false };
  });

  // Hero "نبأ" calligraphy firework
  const HERO_ORIGIN = [0, 7.8, -18.2];
  const HERO_LAUNCH_AT = 5.6;
  const HERO_FLIGHT_DUR = 1.6;
  const HERO_BURST_AT = HERO_LAUNCH_AT + HERO_FLIGHT_DUR;
  let currentNameText = 'نبأ';
  let nameTargets = sampleArabicNamePoints(currentNameText, 7.0, 3.6, 460, true);
  const nameCount = nameTargets.length;

  const heroRocketPos = new Float32Array(26 * 3);
  const heroRocketGeo = new THREE.BufferGeometry();
  heroRocketGeo.setAttribute('position', new THREE.BufferAttribute(heroRocketPos, 3));
  const heroRocketMat = new THREE.PointsMaterial({
    map: glowTex,
    color: '#FFEBC4',
    size: 0.50,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false
  });
  const heroRocketPts = new THREE.Points(heroRocketGeo, heroRocketMat);
  heroRocketPts.frustumCulled = false;
  root.add(heroRocketPts);

  const heroPos = new Float32Array(nameCount * 3);
  const heroCol = new Float32Array(nameCount * 3);
  const heroSeeds = new Float32Array(nameCount);
  for (let i = 0; i < nameCount; i++) {
    const t = i / Math.max(1, nameCount - 1);
    const c = t < 0.35 ? PALETTE[0] : t < 0.72 ? PALETTE[1] : PALETTE[2];
    heroCol[i * 3] = c.r;
    heroCol[i * 3 + 1] = c.g;
    heroCol[i * 3 + 2] = c.b;
    heroSeeds[i] = (i * 0.6180339) % 1;
  }
  const heroGeo = new THREE.BufferGeometry();
  heroGeo.setAttribute('position', new THREE.BufferAttribute(heroPos, 3));
  heroGeo.setAttribute('color', new THREE.BufferAttribute(heroCol, 3));
  const heroMat = new THREE.PointsMaterial({
    map: spriteMap,
    size: 0.56,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    toneMapped: true
  });
  const heroPts = new THREE.Points(heroGeo, heroMat);
  heroPts.frustumCulled = false;
  root.add(heroPts);

  // Delicate background shimmer sparkles framing the hero name
  const haloSparkCount = 96;
  const haloPos = new Float32Array(haloSparkCount * 3);
  const haloCol = new Float32Array(haloSparkCount * 3);
  const haloVel = [];
  for (let i = 0; i < haloSparkCount; i++) {
    const ang = (i / haloSparkCount) * Math.PI * 2;
    const spd = 2.8 + (i % 5) * 0.85;
    haloVel.push([Math.cos(ang) * spd * 1.4, Math.sin(ang) * spd * 0.85, (Math.sin(i * 3.1) * 0.6)]);
    const c = i % 2 === 0 ? PALETTE[0] : PALETTE[1];
    haloCol[i * 3] = c.r; haloCol[i * 3 + 1] = c.g; haloCol[i * 3 + 2] = c.b;
  }
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
  haloGeo.setAttribute('color', new THREE.BufferAttribute(haloCol, 3));
  const haloMat = new THREE.PointsMaterial({
    map: glowTex,
    size: 0.36,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false
  });
  const haloPts = new THREE.Points(haloGeo, haloMat);
  haloPts.frustumCulled = false;
  root.add(haloPts);

  let active = false;
  let startMs = 0;
  let heroBurstPlayed = false;
  let nameFormedFired = false;
  let currentPhase = 'idle';
  let lastT = 0;

  function resetVisibility() {
    bursts.forEach((b) => {
      b.rocketMat.opacity = 0;
      b.mat.opacity = 0;
      b.burstPlayed = false;
    });
    heroRocketMat.opacity = 0;
    heroMat.opacity = 0;
    haloMat.opacity = 0;
    flashLight.intensity = 0;
    heroBurstPlayed = false;
    nameFormedFired = false;
  }

  function launch() {
    resetVisibility();
    active = true;
    startMs = performance.now();
    currentPhase = 'launching';
    lastT = 0;
  }

  function update(elapsed) {
    if (!active) return;
    const t = Math.max(0, (performance.now() - startMs) / 1000);
    lastT = t;
    let peakFlash = 0;

    // Regular celebratory shells (unhurried 4.2s graceful droop)
    bursts.forEach((b) => {
      const sp = b.spec;
      const local = t - sp.launchAt;
      if (local < 0) {
        b.rocketMat.opacity = 0;
        b.mat.opacity = 0;
        return;
      }
      if (local < sp.flightDur) {
        const u = local / sp.flightDur;
        const ease = 1 - Math.pow(Math.max(0, 1 - u), 1.8);
        const rArr = b.rocketGeo.attributes.position.array;
        for (let k = 0; k < 22; k++) {
          const lag = k * 0.018;
          const lu = Math.max(0, u - lag);
          const le = 1 - Math.pow(Math.max(0, 1 - lu), 1.8);
          rArr[k * 3] = THREE.MathUtils.lerp(sp.from[0], sp.apex[0], lu) + Math.sin(k * 4.1 + elapsed * 10) * 0.03;
          rArr[k * 3 + 1] = THREE.MathUtils.lerp(sp.from[1], sp.apex[1], le);
          rArr[k * 3 + 2] = THREE.MathUtils.lerp(sp.from[2], sp.apex[2], lu);
        }
        b.rocketGeo.attributes.position.needsUpdate = true;
        b.rocketMat.opacity = 0.85 * Math.sin(Math.min(1, u) * Math.PI);
        b.mat.opacity = 0;
        return;
      }

      // Burst expansion & gentle gravity drift
      b.rocketMat.opacity = 0;
      if (!b.burstPlayed) {
        b.burstPlayed = true;
        if (onBurstAudio) onBurstAudio(false);
      }
      const age = local - sp.flightDur;
      if (age < 4.2) {
        const drag = 1 - Math.exp(-age * 1.15);
        const pArr = b.geo.attributes.position.array;
        for (let i = 0; i < sp.count; i++) {
          const v = b.vel[i];
          pArr[i * 3] = sp.apex[0] + v[0] * drag * 0.96;
          pArr[i * 3 + 1] = sp.apex[1] + v[1] * drag * 0.96 - age * age * 0.24;
          pArr[i * 3 + 2] = sp.apex[2] + v[2] * drag * 0.96;
        }
        b.geo.attributes.position.needsUpdate = true;
        const fade = Math.max(0, 1 - age / 4.2);
        const twinkle = 0.84 + 0.16 * Math.sin(elapsed * 14 + sp.launchAt * 7);
        b.mat.opacity = fade * fade * 0.95 * twinkle;
        if (age < 0.55) peakFlash = Math.max(peakFlash, (1 - age / 0.55) * 3.0);
      } else {
        b.mat.opacity = 0;
      }
    });

    // Hero "نبأ" Calligraphy Firework (~21.8s total with 10s glowing hold!)
    const hLocal = t - HERO_LAUNCH_AT;
    if (hLocal >= 0 && hLocal < HERO_FLIGHT_DUR) {
      currentPhase = 'hero_launch';
      const u = hLocal / HERO_FLIGHT_DUR;
      const rArr = heroRocketGeo.attributes.position.array;
      for (let k = 0; k < 26; k++) {
        const lu = Math.max(0, u - k * 0.015);
        const le = 1 - Math.pow(Math.max(0, 1 - lu), 1.85);
        rArr[k * 3] = Math.sin(elapsed * 14 + k * 0.5) * 0.04;
        rArr[k * 3 + 1] = THREE.MathUtils.lerp(0.8, HERO_ORIGIN[1], le);
        rArr[k * 3 + 2] = HERO_ORIGIN[2];
      }
      heroRocketGeo.attributes.position.needsUpdate = true;
      heroRocketMat.opacity = 0.95;
      heroMat.opacity = 0;
      haloMat.opacity = 0;
    } else if (t >= HERO_BURST_AT) {
      heroRocketMat.opacity = 0;
      if (!heroBurstPlayed) {
        heroBurstPlayed = true;
        if (onBurstAudio) onBurstAudio(true);
      }
      const age = t - HERO_BURST_AT;
      if (age >= 0.75 && !nameFormedFired) {
        nameFormedFired = true;
        if (onNameFormed) onNameFormed();
      }
      if (age < 0.70) peakFlash = Math.max(peakFlash, (1 - age / 0.70) * 3.8);

      const hArr = heroGeo.attributes.position.array;
      const haloArr = haloGeo.attributes.position.array;

      if (age < 14.6) {
        if (age < 1.4) currentPhase = 'hero_forming';
        else if (age < 11.4) currentPhase = 'hero_holding';
        else currentPhase = 'hero_cascading';

        const formEase = 1 - Math.pow(Math.max(0, 1 - Math.min(1, age / 1.4)), 3.0);
        const fallT = Math.max(0, age - 11.4);
        const fade = age < 11.4 ? 1.0 : Math.max(0, 1 - fallT / 3.2);

        for (let i = 0; i < nameCount; i++) {
          const tgt = nameTargets[i];
          const sd = heroSeeds[i];
          const breathe = 1 + Math.sin(elapsed * 2.0 + sd * 6.28) * 0.016;
          const shimmerY = Math.sin(elapsed * 2.8 + sd * 12.0) * 0.045;
          const dropY = fallT * fallT * (0.36 + sd * 0.45);
          const driftX = fallT * Math.sin(sd * 20.0 + elapsed * 1.2) * 0.35;

          hArr[i * 3] = HERO_ORIGIN[0] + tgt[0] * formEase * breathe + driftX;
          hArr[i * 3 + 1] = HERO_ORIGIN[1] + tgt[1] * formEase * breathe + shimmerY - dropY;
          hArr[i * 3 + 2] = HERO_ORIGIN[2] + tgt[2] * formEase;
        }
        heroGeo.attributes.position.needsUpdate = true;
        heroMat.opacity = Math.min(1, age * 3.2) * fade * (0.88 + 0.12 * Math.sin(elapsed * 10.0));

        // Soft outer ring halo sparks around the name
        const hDrag = 1 - Math.exp(-age * 0.85);
        for (let i = 0; i < haloSparkCount; i++) {
          const v = haloVel[i];
          haloArr[i * 3] = HERO_ORIGIN[0] + v[0] * hDrag;
          haloArr[i * 3 + 1] = HERO_ORIGIN[1] + v[1] * hDrag - age * age * 0.06;
          haloArr[i * 3 + 2] = HERO_ORIGIN[2] + v[2] * hDrag;
        }
        haloGeo.attributes.position.needsUpdate = true;
        haloMat.opacity = Math.max(0, 1 - age / 4.8) * 0.72;
      } else {
        heroMat.opacity = 0;
        haloMat.opacity = 0;
        active = false;
        currentPhase = 'done';
      }
    }

    flashLight.intensity = peakFlash;
  }

  function setNameText(text, isRtl = true) {
    currentNameText = String(text || 'نبأ');
    nameTargets = sampleArabicNamePoints(currentNameText, isRtl ? 7.0 : 8.2, 3.6, nameCount, isRtl);
    if (active && currentPhase !== 'done' && currentPhase !== 'idle') {
      const t = Math.max(0, (performance.now() - startMs) / 1000);
      if (t >= HERO_BURST_AT) update(0);
    }
  }

  function debugSeek(sec = 9.6) {
    resetVisibility();
    active = true;
    startMs = performance.now() - Math.max(0, Number(sec) || 0) * 1000;
    update(0);
  }

  return {
    launch,
    debugSeek,
    setNameText,
    update,
    isActive: () => active,
    getPhase: () => currentPhase,
    getDebugInfo: () => ({
      active,
      phase: currentPhase,
      time: Number(lastT.toFixed(2)),
      namePoints: nameCount,
      nameText: currentNameText
    })
  };
}
