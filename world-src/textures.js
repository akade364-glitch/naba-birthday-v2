import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Load real Poly Haven CC0 1K PBR WebP maps (with proper sRGB vs linear color spaces).
 */
export async function loadPBRMaps(maxAnisotropy = 4) {
  const loader = new THREE.TextureLoader();
  const aniso = Math.min(Math.max(1, maxAnisotropy), 8);

  const loadTex = (url, isColor, repeatX = 1, repeatY = 1) =>
    new Promise((resolve, reject) => {
      loader.load(
        url,
        (tex) => {
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.repeat.set(repeatX, repeatY);
          tex.anisotropy = aniso;
          tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          tex.needsUpdate = true;
          resolve(tex);
        },
        undefined,
        (err) => reject(err)
      );
    });

  const makeSet = async (prefix, rx, ry) => {
    const [map, normalMap, roughnessMap] = await Promise.all([
      loadTex(`world-assets/${prefix}_diff.webp`, true, rx, ry),
      loadTex(`world-assets/${prefix}_nor.webp`, false, rx, ry),
      loadTex(`world-assets/${prefix}_rough.webp`, false, rx, ry)
    ]);
    return { map, normalMap, roughnessMap };
  };

  const [walnut, stone, velvet] = await Promise.all([
    makeSet('walnut', 2, 2),
    makeSet('stone', 4, 4),
    makeSet('velvet', 2, 2)
  ]);

  return { walnut, stone, velvet };
}

/**
 * Clone a PBR texture set with custom tiling without duplicating GPU images.
 */
export function tilePBR(set, rx, ry) {
  const cloneMap = (t) => {
    const c = t.clone();
    c.repeat.set(rx, ry);
    c.wrapS = THREE.RepeatWrapping;
    c.wrapT = THREE.RepeatWrapping;
    c.needsUpdate = true;
    return c;
  };
  return {
    map: cloneMap(set.map),
    normalMap: cloneMap(set.normalMap),
    roughnessMap: cloneMap(set.roughnessMap)
  };
}

/**
 * High-detail equirectangular lunar surface albedo + crater bump map (512x256).
 */
export function createMoonTextures() {
  const w = 512, h = 256;
  const cMap = makeCanvas(w, h);
  const ctx = cMap.getContext('2d');
  const cBump = makeCanvas(w, h);
  const bCtx = cBump.getContext('2d');
  const rng = seededRand(1101);

  ctx.fillStyle = '#E8E2D8';
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  // Soft naturalistic maria basins
  for (let i = 0; i < 28; i++) {
    const x = rng() * w;
    const y = 30 + rng() * (h - 60);
    const rx = 20 + rng() * 58;
    const ry = 14 + rng() * 34;
    const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
    const shade = Math.floor(145 + rng() * 42);
    g.addColorStop(0, `rgba(${shade}, ${shade - 4}, ${shade - 10}, 0.34)`);
    g.addColorStop(1, 'rgba(200,194,185,0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Fine craters for macro realism
  for (let i = 0; i < 190; i++) {
    const x = rng() * w;
    const y = 14 + rng() * (h - 28);
    const r = 1.5 + Math.pow(rng(), 2.2) * 14;
    ctx.fillStyle = `rgba(120,115,108,${(0.08 + rng() * 0.14).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,250,240,0.3)';
    ctx.lineWidth = Math.max(0.6, r * 0.12);
    ctx.beginPath();
    ctx.arc(x, y, r * 0.9, 0, Math.PI * 2);
    ctx.stroke();

    bCtx.fillStyle = 'rgba(70,70,70,0.28)';
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
    bCtx.strokeStyle = 'rgba(220,220,220,0.32)';
    bCtx.lineWidth = Math.max(0.8, r * 0.18);
    bCtx.beginPath();
    bCtx.arc(x, y, r * 0.94, 0, Math.PI * 2);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = THREE.RepeatWrapping;
  return { map, bumpMap };
}

/**
 * Organic buttercream swirl bump map for macro close-up realism on the 2-tier cake.
 */
export function createFrostingBumpTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, s, s);
  const rng = seededRand(3003);

  for (let y = 0; y < s; y += 6) {
    ctx.strokeStyle = `rgba(210,210,210,${(0.18 + rng() * 0.24).toFixed(3)})`;
    ctx.lineWidth = 3 + rng() * 2.5;
    ctx.beginPath();
    const phase = rng() * Math.PI * 2;
    for (let x = 0; x <= s; x += 8) {
      const yy = y + Math.sin(x * 0.049 + phase) * 3.2;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(65,65,65,0.22)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = 0; x <= s; x += 8) {
      const yy = y + 2.4 + Math.sin(x * 0.049 + phase) * 3.2;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

/**
 * Seamless 512x512 organic nocturnal meadow grass/moss albedo and bump maps.
 */
export function createMeadowTextures() {
  const s = 512;
  const cMap = makeCanvas(s, s);
  const ctx = cMap.getContext('2d');
  const cBump = makeCanvas(s, s);
  const bCtx = cBump.getContext('2d');
  const rng = seededRand(4404);

  ctx.fillStyle = '#c8cec4';
  ctx.fillRect(0, 0, s, s);
  bCtx.fillStyle = '#787878';
  bCtx.fillRect(0, 0, s, s);

  // Soft mossy soil patches (wrapped seamlessly)
  for (let i = 0; i < 160; i++) {
    const x = rng() * s;
    const y = rng() * s;
    const r = 18 + rng() * 52;
    const dark = rng() < 0.52;
    const col = dark ? `rgba(92,102,88,${(0.14 + rng() * 0.14).toFixed(3)})` : `rgba(218,224,208,${(0.12 + rng() * 0.12).toFixed(3)})`;
    const bCol = dark ? 'rgba(55,55,55,0.18)' : 'rgba(195,195,195,0.16)';
    for (const ox of [-s, 0, s]) {
      for (const oy of [-s, 0, s]) {
        if (x + ox + r < 0 || x + ox - r > s || y + oy + r < 0 || y + oy - r > s) continue;
        const g = ctx.createRadialGradient(x + ox, y + oy, 2, x + ox, y + oy, r);
        g.addColorStop(0, col);
        g.addColorStop(1, 'rgba(180,190,175,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
        ctx.fill();

        const bg = bCtx.createRadialGradient(x + ox, y + oy, 2, x + ox, y + oy, r);
        bg.addColorStop(0, bCol);
        bg.addColorStop(1, 'rgba(120,120,120,0)');
        bCtx.fillStyle = bg;
        bCtx.beginPath();
        bCtx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
        bCtx.fill();
      }
    }
  }

  // Fine botanical grass strokes (seamless wrap)
  for (let i = 0; i < 2600; i++) {
    const x = rng() * s;
    const y = rng() * s;
    const ang = rng() * Math.PI * 2;
    const len = 5 + rng() * 14;
    const dx = Math.cos(ang) * len;
    const dy = Math.sin(ang) * len;
    const shade = Math.floor(135 + rng() * 105);
    ctx.strokeStyle = `rgba(${shade - 6},${shade},${shade - 12},${(0.24 + rng() * 0.25).toFixed(3)})`;
    ctx.lineWidth = 0.9 + rng() * 1.1;
    bCtx.strokeStyle = `rgba(${shade},${shade},${shade},0.35)`;
    bCtx.lineWidth = 1.0;
    for (const ox of [-s, 0, s]) {
      for (const oy of [-s, 0, s]) {
        const px = x + ox, py = y + oy;
        if (px < -18 || px > s + 18 || py < -18 || py > s + 18) continue;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + dx, py + dy);
        ctx.stroke();
        bCtx.beginPath();
        bCtx.moveTo(px, py);
        bCtx.lineTo(px + dx, py + dy);
        bCtx.stroke();
      }
    }
  }

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(16, 16);

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(16, 16);

  return { map, bumpMap };
}

/**
 * Delicate translucent swallowtail silk butterfly right-wing RGBA texture
 * with warm champagne-ivory inner gradient, dark velvet rim, and golden veins.
 */
export function createButterflyWingTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, s, s);

  const drawShape = () => {
    ctx.beginPath();
    // Graceful swept forewing
    ctx.moveTo(8, 126);
    ctx.bezierCurveTo(26, 22, 168, 4, 236, 46);
    ctx.bezierCurveTo(256, 78, 212, 134, 134, 136);
    ctx.lineTo(18, 132);
    // Tapered hindwing
    ctx.moveTo(12, 132);
    ctx.bezierCurveTo(96, 136, 174, 152, 166, 198);
    ctx.bezierCurveTo(156, 234, 118, 244, 96, 238);
    ctx.lineTo(84, 248);
    ctx.bezierCurveTo(56, 224, 26, 188, 12, 132);
    ctx.closePath();
  };

  ctx.save();
  drawShape();
  const g = ctx.createRadialGradient(42, 118, 10, 118, 114, 198);
  g.addColorStop(0, 'rgba(255, 246, 228, 0.94)');
  g.addColorStop(0.52, 'rgba(232, 202, 168, 0.78)');
  g.addColorStop(0.80, 'rgba(182, 134, 108, 0.72)');
  g.addColorStop(1, 'rgba(42, 26, 22, 0.88)');
  ctx.fillStyle = g;
  ctx.fill();

  ctx.clip();
  // Dark velvet outer wing rim
  drawShape();
  ctx.strokeStyle = 'rgba(36, 22, 18, 0.88)';
  ctx.lineWidth = 14;
  ctx.stroke();

  // Delicate golden silk veins
  ctx.strokeStyle = 'rgba(236, 196, 128, 0.62)';
  ctx.lineWidth = 1.6;
  [
    [12, 126, 112, 46, 222, 52],
    [14, 128, 124, 74, 228, 86],
    [14, 130, 112, 104, 188, 118],
    [14, 132, 88, 158, 154, 190],
    [14, 134, 58, 174, 92, 226]
  ].forEach(([x0, y0, cx, cy, x1, y1]) => {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();
  });

  // Tiny pearlescent edge spots inside dark rim
  ctx.fillStyle = 'rgba(255, 244, 224, 0.78)';
  [[214, 62, 3.6], [220, 82, 3.0], [198, 106, 2.8], [148, 182, 3.0], [124, 212, 2.6]].forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Smooth Gaussian radial sprite for halos, fireflies, candle smoke, and stardust.
 */
export function createSoftGlowTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1.0)');
  g.addColorStop(0.24, 'rgba(255,248,232,0.72)');
  g.addColorStop(0.55, 'rgba(255,235,200,0.20)');
  g.addColorStop(1, 'rgba(255,220,175,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Rounded botanical silk tulip petal albedo + bump maps (256x256).
 * Neutral white-ivory luminance (~185..255) so instanceColor tints cleanly.
 */
export function createTulipPetalTexture() {
  const s = 256;
  const cMap = makeCanvas(s, s);
  const ctx = cMap.getContext('2d');
  const cBump = makeCanvas(s, s);
  const bCtx = cBump.getContext('2d');

  ctx.clearRect(0, 0, s, s);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, s, s);

  const tracePetal = (targetCtx) => {
    targetCtx.beginPath();
    targetCtx.moveTo(128, 248);
    targetCtx.bezierCurveTo(68, 224, 18, 152, 26, 86);
    targetCtx.bezierCurveTo(34, 34, 80, 12, 128, 10);
    targetCtx.bezierCurveTo(176, 12, 222, 34, 230, 86);
    targetCtx.bezierCurveTo(238, 152, 188, 224, 128, 248);
    targetCtx.closePath();
  };

  ctx.save();
  tracePetal(ctx);
  const g = ctx.createLinearGradient(0, 248, 0, 10);
  g.addColorStop(0.0, 'rgba(186, 180, 174, 1.0)');
  g.addColorStop(0.24, 'rgba(226, 223, 218, 1.0)');
  g.addColorStop(0.66, 'rgba(250, 248, 245, 1.0)');
  g.addColorStop(1.0, 'rgba(255, 254, 252, 1.0)');
  ctx.fillStyle = g;
  ctx.fill();

  ctx.clip();
  ctx.strokeStyle = 'rgba(196, 192, 188, 0.36)';
  ctx.lineWidth = 1.6;
  bCtx.strokeStyle = 'rgba(198, 198, 198, 0.44)';
  bCtx.lineWidth = 2.0;
  for (let i = -5; i <= 5; i++) {
    const spread = i * 19;
    ctx.beginPath();
    ctx.moveTo(128 + i * 3.5, 248);
    ctx.bezierCurveTo(128 + spread * 0.72, 170, 128 + spread * 1.15, 92, 128 + spread * 0.58, 16);
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(128 + i * 3.5, 248);
    bCtx.bezierCurveTo(128 + spread * 0.72, 170, 128 + spread * 1.15, 92, 128 + spread * 0.58, 16);
    bCtx.stroke();
  }
  ctx.restore();

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(cBump);
  return { map, bumpMap };
}

/**
 * Layered organic nocturnal cypress/garden foliage cluster alpha texture (256x256).
 */
export function createFoliageClusterTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rng = seededRand(8123);
  ctx.clearRect(0, 0, s, s);

  for (let i = 0; i < 64; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.pow(rng(), 0.7) * 76;
    const cx = 128 + Math.cos(ang) * rad;
    const cy = 128 + Math.sin(ang) * rad * 0.96;
    const rx = 18 + rng() * 22;
    const ry = 10 + rng() * 14;
    const lum = Math.floor(150 + rng() * 90);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rng() * Math.PI * 2);
    ctx.fillStyle = `rgba(${lum - 8}, ${lum}, ${lum - 10}, 0.95)`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
