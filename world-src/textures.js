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

  const traceForewing = () => {
    ctx.beginPath();
    ctx.moveTo(6, 126);
    ctx.bezierCurveTo(22, 28, 148, 2, 232, 42);
    ctx.bezierCurveTo(256, 58, 246, 92, 218, 108);
    ctx.bezierCurveTo(192, 124, 152, 134, 106, 132);
    ctx.lineTo(14, 130);
    ctx.closePath();
  };
  const traceHindwing = () => {
    ctx.beginPath();
    ctx.moveTo(10, 132);
    ctx.bezierCurveTo(92, 130, 174, 144, 178, 182);
    ctx.bezierCurveTo(182, 206, 154, 218, 142, 224);
    ctx.bezierCurveTo(132, 244, 104, 250, 92, 234);
    ctx.bezierCurveTo(68, 244, 38, 210, 10, 132);
    ctx.closePath();
  };

  [traceForewing, traceHindwing].forEach((trace, wIdx) => {
    ctx.save();
    trace();
    const g = ctx.createRadialGradient(34, wIdx === 0 ? 114 : 148, 8, 122, wIdx === 0 ? 86 : 186, 198);
    g.addColorStop(0.0, 'rgba(255, 252, 246, 0.96)');
    g.addColorStop(0.45, 'rgba(250, 228, 222, 0.86)');
    g.addColorStop(0.78, 'rgba(232, 192, 186, 0.80)');
    g.addColorStop(1.0, 'rgba(130, 88, 92, 0.86)');
    ctx.fillStyle = g;
    ctx.fill();

    ctx.clip();
    // Delicate satin rose-velvet scalloped rim
    trace();
    ctx.strokeStyle = 'rgba(116, 74, 80, 0.82)';
    ctx.lineWidth = 10;
    ctx.stroke();

    // Iridescent lace highlight inside rim
    trace();
    ctx.strokeStyle = 'rgba(255, 244, 224, 0.56)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([4, 7]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Fine golden filigree veins
    ctx.strokeStyle = 'rgba(244, 208, 148, 0.68)';
    ctx.lineWidth = 1.5;
    const veins = wIdx === 0
      ? [
        [10, 126, 98, 42, 218, 44],
        [12, 126, 118, 66, 232, 74],
        [12, 128, 114, 92, 208, 102],
        [12, 128, 88, 112, 152, 124]
      ]
      : [
        [12, 134, 96, 154, 168, 178],
        [12, 136, 78, 178, 142, 214],
        [12, 136, 52, 192, 96, 228]
      ];
    veins.forEach(([x0, y0, cx, cy, x1, y1]) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.stroke();
    });
    ctx.restore();
  });

  // Pearlescent wing lace dots
  ctx.fillStyle = 'rgba(255, 250, 242, 0.88)';
  [[212, 54, 3.8], [224, 74, 3.2], [202, 98, 2.8], [156, 178, 3.2], [126, 214, 2.8], [94, 228, 2.4]].forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Sharp astronomical 4-point diamond star flare (zero cloudy bloom bloat).
 */
export function createStarSparkleTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, s, s);
  const half = s / 2;

  // Tight crisp core halo
  const core = ctx.createRadialGradient(half, half, 0, half, half, s * 0.24);
  core.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  core.addColorStop(0.22, 'rgba(255, 246, 220, 0.86)');
  core.addColorStop(0.55, 'rgba(255, 228, 175, 0.16)');
  core.addColorStop(1.0, 'rgba(255, 220, 160, 0.0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(half, half, s * 0.24, 0, Math.PI * 2);
  ctx.fill();

  // Razor-thin orthogonal diffraction spikes
  const drawSpike = (dx, dy, len, width) => {
    const g = ctx.createLinearGradient(half, half, half + dx * len, half + dy * len);
    g.addColorStop(0, 'rgba(255, 252, 240, 0.96)');
    g.addColorStop(0.35, 'rgba(255, 236, 192, 0.42)');
    g.addColorStop(1, 'rgba(255, 228, 170, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(half - dy * width, half + dx * width);
    ctx.lineTo(half + dx * len, half + dy * len);
    ctx.lineTo(half + dy * width, half - dx * width);
    ctx.closePath();
    ctx.fill();
  };
  drawSpike(1, 0, 56, 2.4);
  drawSpike(-1, 0, 56, 2.4);
  drawSpike(0, 1, 56, 2.4);
  drawSpike(0, -1, 56, 2.4);
  drawSpike(0.707, 0.707, 26, 1.2);
  drawSpike(-0.707, 0.707, 26, 1.2);
  drawSpike(0.707, -0.707, 26, 1.2);
  drawSpike(-0.707, -0.707, 26, 1.2);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Mottled pearl/coral/amber overlapping koi carp scale texture (256x128).
 */
export function createKoiScaleTexture() {
  const w = 256, h = 128;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rng = seededRand(6161);

  ctx.fillStyle = '#FBF6EE';
  ctx.fillRect(0, 0, w, h);

  // Soft calico dorsal spots (luminance-balanced so material tint shines through)
  for (let i = 0; i < 12; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 18 + rng() * 34;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const warm = rng() < 0.65;
    g.addColorStop(0, warm ? 'rgba(232, 118, 72, 0.78)' : 'rgba(248, 226, 168, 0.65)');
    g.addColorStop(1, 'rgba(255, 246, 232, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Overlapping translucent fish scales
  ctx.strokeStyle = 'rgba(196, 146, 108, 0.28)';
  ctx.lineWidth = 1.2;
  const rx = 14, ry = 10;
  for (let row = -1; row < h / ry + 2; row++) {
    const ox = (row % 2) * (rx * 0.5);
    for (let col = -1; col < w / rx + 2; col++) {
      ctx.beginPath();
      ctx.arc(col * rx + ox, row * ry, 7.5, Math.PI * 0.12, Math.PI * 0.88);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Layered vanilla sponge, rose-berry jam, and buttercream cake cross-section texture (256x256).
 */
export function createCakeSliceTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rng = seededRand(2727);

  // Outer frosting border
  ctx.fillStyle = '#F7EFE4';
  ctx.fillRect(0, 0, s, s);

  const drawSponge = (y0, h) => {
    ctx.fillStyle = '#ECCD9B';
    ctx.fillRect(10, y0, s - 20, h);
    for (let i = 0; i < 420; i++) {
      const px = 12 + rng() * (s - 24);
      const py = y0 + 2 + rng() * (h - 4);
      ctx.fillStyle = rng() < 0.5 ? 'rgba(202, 152, 92, 0.34)' : 'rgba(255, 240, 206, 0.36)';
      ctx.fillRect(px, py, 2 + rng() * 2.5, 2 + rng() * 2);
    }
  };
  const drawFilling = (y0, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(10, y0, s - 20, h);
  };

  drawSponge(22, 62);
  drawFilling(84, 16, '#FBF6EE');
  drawFilling(100, 12, '#C85E74');
  drawSponge(112, 64);
  drawFilling(176, 14, '#FBF6EE');
  drawFilling(190, 10, '#D46E82');
  drawSponge(200, 44);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Engraved gold-bordered inner lid keepsake plaque for Gift #1 (512x192).
 */
export function drawEngravedPlaque(tex, { title = 'إلى نبأ', date = '١ / ١ / ٢٠٢٧', dir = 'rtl' } = {}) {
  const c = tex.image;
  const w = c.width, h = c.height;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#EFE0BE');
  g.addColorStop(0.5, '#E7CFA1');
  g.addColorStop(1, '#DFC292');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#8C6326';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, w - 24, h - 24);
  ctx.lineWidth = 1.6;
  ctx.strokeRect(22, 22, w - 44, h - 44);

  ctx.fillStyle = '#8C6326';
  [[32, 32], [w - 32, 32], [32, h - 32], [w - 32, h - 32]].forEach(([dx, dy]) => {
    ctx.beginPath();
    ctx.arc(dx, dy, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.direction = dir;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#2B1707';
  const displayFont = dir === 'ltr'
    ? '"Cormorant Garamond", Georgia, serif'
    : '"Amiri", "Noto Naskh Arabic", Georgia, serif';
  ctx.font = `bold 46px ${displayFont}`;
  ctx.fillText(title, w / 2, 78);
  ctx.fillStyle = '#4F3212';
  ctx.font = `600 26px ${displayFont}`;
  ctx.fillText(date, w / 2, 132);
  tex.needsUpdate = true;
}

export function createEngravedPlaqueTexture(opts) {
  const c = makeCanvas(512, 192);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  drawEngravedPlaque(tex, opts);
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
