/**
 * Midnight Fantasy FX & Keepsake Canvas Renderers
 * - Exact CSS object-fit: cover coordinate mapping (computeCoverRect)
 * - Realistic silver-blue lunar disc & slow breathing atmospheric corona
 * - Midnight sapphire/cobalt/ice-blue botanical tulips
 * - Translucent moonlit blue-silver silk butterflies
 * - Satin matte midnight balloons & golden flickering sky lanterns
 * - Drifting nocturnal mist, 3-layer bokeh particles & tulip lantern reflections
 * - High-res 1080x1440 photorealistic keepsake card exporter
 */

export const TULIP_PALETTES = [
  { outer: '#0b2563', mid: '#14429e', light: '#3b82e8', rim: '#bcdfff' }, // Deep sapphire blue
  { outer: '#0e2d78', mid: '#1b50bd', light: '#5596f2', rim: '#dceeff' }, // Royal midnight cobalt
  { outer: '#143882', mid: '#2662cc', light: '#6ec6ff', rim: '#eef6ff' }, // Ice-blue moonlight
  { outer: '#0a2054', mid: '#1748a8', light: '#4888e0', rim: '#cce6ff' }, // Twilight cerulean
  { outer: '#12296e', mid: '#2051b3', light: '#5c9df5', rim: '#dceeff' }  // Deep indigo-cobalt
];

export const BALLOON_THEMES_PAINTERLY = {
  rose: [
    { main: '#224d8a', hi: '#8abae6', rim: '#0d2246' }, // Midnight sapphire
    { main: '#6ec6ff', hi: '#eef6ff', rim: '#26689e' }, // Icy silver-blue
    { main: '#f2c97d', hi: '#fff4d8', rim: '#a37832' }  // Champagne gold
  ],
  lavender: [
    { main: '#6b6aa6', hi: '#d6d8f2', rim: '#3c3b6e' }, // Misty twilight-violet
    { main: '#9eb8e2', hi: '#eef6ff', rim: '#58719c' }, // Ice-silver
    { main: '#cbdcf2', hi: '#f6fbff', rim: '#7b95b5' }  // Pearl
  ],
  peach: [
    { main: '#d8b375', hi: '#fff2d8', rim: '#8f6c36' }, // Champagne gold
    { main: '#b57e8e', hi: '#f0d8df', rim: '#6e4250' }, // Dusty moonlight rose
    { main: '#e2d5be', hi: '#fcf7ee', rim: '#998b73' }  // Warm cream
  ]
};

/**
 * Exact CSS `object-fit: cover; object-position: 50% 50%` mapping.
 * Returns source crop (sx, sy, sw, sh), destination rect (dx, dy, dw, dh),
 * and full-image scale/offsets for projecting normalized coordinates.
 */
export function computeCoverRect(imgW, imgH, viewW, viewH) {
  if (!imgW || !imgH || !viewW || !viewH) {
    return { sx: 0, sy: 0, sw: 0, sh: 0, dx: 0, dy: 0, dw: viewW || 0, dh: viewH || 0, scale: 1, offsetX: 0, offsetY: 0 };
  }
  const scale = Math.max(viewW / imgW, viewH / imgH);
  const sw = viewW / scale;
  const sh = viewH / scale;
  const sx = (imgW - sw) * 0.5;
  const sy = (imgH - sh) * 0.5;
  const offsetX = (viewW - imgW * scale) * 0.5;
  const offsetY = (viewH - imgH * scale) * 0.5;
  return { sx, sy, sw, sh, dx: 0, dy: 0, dw: viewW, dh: viewH, scale, offsetX, offsetY };
}

export function createPainterlyMoonCanvas(size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.44;

  // Crisp realistic silver-blue lunar sphere matching midnight mood
  const base = ctx.createRadialGradient(cx + r * 0.24, cy + r * 0.28, r * 0.06, cx - r * 0.08, cy - r * 0.06, r * 1.04);
  base.addColorStop(0, '#eef6ff');
  base.addColorStop(0.48, '#b9dcf8');
  base.addColorStop(0.8, '#6f9bc6');
  base.addColorStop(1, '#3a5d84');

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Subtle cobalt-slate lunar maria (deterministic naturalistic arrangement)
  const maria = [
    { x: -0.26, y: -0.18, rx: 0.34, ry: 0.28, rot: -0.35, a: 0.34 },
    { x: -0.02, y: -0.32, rx: 0.26, ry: 0.16, rot: 0.18, a: 0.28 },
    { x: 0.18, y: -0.12, rx: 0.28, ry: 0.22, rot: 0.48, a: 0.32 },
    { x: -0.18, y: 0.18, rx: 0.26, ry: 0.2, rot: -0.22, a: 0.26 },
    { x: 0.12, y: 0.14, rx: 0.22, ry: 0.16, rot: 0.3, a: 0.22 },
    { x: -0.4, y: 0.12, rx: 0.16, ry: 0.24, rot: 0.12, a: 0.24 },
    { x: 0.38, y: 0.02, rx: 0.14, ry: 0.18, rot: -0.25, a: 0.22 },
    { x: -0.06, y: 0.38, rx: 0.24, ry: 0.14, rot: 0.1, a: 0.2 }
  ];
  for (const m of maria) {
    ctx.save();
    ctx.translate(cx + m.x * r, cy + m.y * r);
    ctx.rotate(m.rot);
    const mg = ctx.createRadialGradient(0, 0, r * 0.02, 0, 0, m.rx * r);
    mg.addColorStop(0, `rgba(34, 68, 114, ${m.a})`);
    mg.addColorStop(0.62, `rgba(56, 94, 142, ${m.a * 0.62})`);
    mg.addColorStop(1, 'rgba(58, 93, 132, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(0, 0, m.rx * r, m.ry * r, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sunlit bright highland crater rays (lower-right, evoking lunar photography)
  const rayX = cx + r * 0.32;
  const rayY = cy + r * 0.34;
  const rayGrad = ctx.createRadialGradient(rayX, rayY, r * 0.02, rayX, rayY, r * 0.42);
  rayGrad.addColorStop(0, 'rgba(238, 246, 255, 0.72)');
  rayGrad.addColorStop(0.38, 'rgba(214, 236, 255, 0.26)');
  rayGrad.addColorStop(1, 'rgba(185, 220, 248, 0)');
  ctx.fillStyle = rayGrad;
  ctx.beginPath();
  ctx.arc(rayX, rayY, r * 0.42, 0, Math.PI * 2);
  ctx.fill();

  // Naturalistic craters with sunlit silver rims
  const craters = [
    [-0.14, 0.32, 0.085], [0.32, -0.2, 0.068], [-0.3, -0.32, 0.055],
    [0.04, 0.04, 0.07], [0.16, -0.36, 0.05], [-0.04, 0.16, 0.045],
    [0.34, 0.12, 0.04], [-0.42, -0.06, 0.05], [0.02, -0.14, 0.036],
    [0.24, 0.32, 0.048], [-0.26, 0.42, 0.038], [0.46, -0.06, 0.032]
  ];
  for (const [ox, oy, cr] of craters) {
    const px = cx + ox * r;
    const py = cy + oy * r;
    const rad = cr * r;
    ctx.fillStyle = 'rgba(30, 58, 98, 0.18)';
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(238, 246, 255, 0.38)';
    ctx.lineWidth = Math.max(0.8, size * 0.005);
    ctx.beginPath();
    ctx.arc(px + rad * 0.1, py + rad * 0.1, rad * 0.84, Math.PI * 0.85, Math.PI * 1.9);
    ctx.stroke();
  }

  // Crisp backlit silver-blue edge limb
  const limb = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r);
  limb.addColorStop(0, 'rgba(0, 0, 0, 0)');
  limb.addColorStop(0.82, 'rgba(28, 56, 98, 0.22)');
  limb.addColorStop(1, 'rgba(220, 238, 255, 0.34)');
  ctx.fillStyle = limb;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  return c;
}

export function drawPainterlyMoon(ctx, moonCanvas, x, y, r) {
  ctx.save();
  const halo = ctx.createRadialGradient(x, y, r * 0.72, x, y, r * 4.0);
  halo.addColorStop(0, 'rgba(220, 238, 255, 0.32)');
  halo.addColorStop(0.24, 'rgba(110, 198, 255, 0.18)');
  halo.addColorStop(0.58, 'rgba(24, 68, 128, 0.08)');
  halo.addColorStop(1, 'rgba(4, 11, 26, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 4.0, 0, Math.PI * 2);
  ctx.fill();

  const drawSize = r / 0.44;
  ctx.drawImage(moonCanvas, x - drawSize / 2, y - drawSize / 2, drawSize, drawSize);
  ctx.restore();
}

/**
 * Slow poetic breathing lunar corona (6–9s cosine wave) layered around the photographic moon.
 * Expects `time` in milliseconds (e.g., requestAnimationFrame timestamp).
 */
export function drawBreathingMoonCorona(ctx, x, y, r, time = 0) {
  if (r <= 0) return;
  const breath = 0.5 + 0.5 * Math.cos(time * 0.00084); // ~7.5s calm cosine cycle

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Wide atmospheric cool-blue scatter
  const outerR = r * (3.15 + breath * 0.42);
  const scatter = ctx.createRadialGradient(x, y, r * 0.85, x, y, outerR);
  scatter.addColorStop(0, `rgba(110, 198, 255, ${(0.18 + breath * 0.06).toFixed(3)})`);
  scatter.addColorStop(0.36, `rgba(54, 132, 224, ${(0.08 + breath * 0.035).toFixed(3)})`);
  scatter.addColorStop(0.7, 'rgba(11, 34, 70, 0.025)');
  scatter.addColorStop(1, 'rgba(4, 11, 26, 0)');
  ctx.fillStyle = scatter;
  ctx.beginPath();
  ctx.arc(x, y, outerR, 0, Math.PI * 2);
  ctx.fill();

  // Crisp #dceeff lunar rim bloom hugging the photographic edge
  const rimOuter = r * (1.28 + breath * 0.08);
  const rim = ctx.createRadialGradient(x, y, r * 0.88, x, y, rimOuter);
  rim.addColorStop(0, `rgba(220, 238, 255, ${(0.22 + breath * 0.08).toFixed(3)})`);
  rim.addColorStop(0.45, `rgba(110, 198, 255, ${(0.14 + breath * 0.05).toFixed(3)})`);
  rim.addColorStop(1, 'rgba(110, 198, 255, 0)');
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(x, y, rimOuter, 0, Math.PI * 2);
  ctx.fill();

  // Whisper-faint celestial halo ring
  ctx.strokeStyle = `rgba(220, 238, 255, ${(0.075 + breath * 0.05).toFixed(3)})`;
  ctx.lineWidth = Math.max(1, r * 0.012);
  ctx.beginPath();
  ctx.arc(x, y, r * (1.56 + breath * 0.08), 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

/**
 * 3 soft overlapping horizontal drifting mist ribbons across y ≈ 52%..68%.
 */
export function drawNocturnalMist(ctx, w, h, time = 0) {
  const t = time * 0.001;
  const ribbons = [
    { yFrac: 0.56, rx: w * 0.58, ry: h * 0.075, speed: 0.055, offset: 0.18, color: '110, 198, 255', alpha: 0.068 },
    { yFrac: 0.62, rx: w * 0.66, ry: h * 0.09, speed: -0.04, offset: 0.62, color: '11, 34, 70', alpha: 0.14 },
    { yFrac: 0.67, rx: w * 0.52, ry: h * 0.065, speed: 0.032, offset: 0.88, color: '140, 208, 255', alpha: 0.046 }
  ];

  ctx.save();
  for (const rb of ribbons) {
    const cx = w * (0.5 + Math.sin(t * rb.speed + rb.offset * Math.PI * 2) * 0.36);
    const cy = h * rb.yFrac + Math.cos(t * Math.abs(rb.speed) * 1.4 + rb.offset * 5) * h * 0.012;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, rb.ry / Math.max(1, rb.rx));
    const g = ctx.createRadialGradient(0, 0, rb.rx * 0.04, 0, 0, rb.rx);
    g.addColorStop(0, `rgba(${rb.color}, ${rb.alpha})`);
    g.addColorStop(0.54, `rgba(${rb.color}, ${(rb.alpha * 0.52).toFixed(4)})`);
    g.addColorStop(1, `rgba(${rb.color}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rb.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Create 3 depth layers of atmospheric particles:
 * - far: tiny crisp silver starlight motes
 * - mid: glowing cyan / pale / rare gold fireflies above & among the tulips
 * - near: large soft out-of-focus foreground bokeh circles
 */
export function createBokehParticles(w, h) {
  const safeW = Math.max(320, w || 800);
  const safeH = Math.max(400, h || 600);
  const particles = [];

  // Far starlight motes (42)
  for (let i = 0; i < 42; i++) {
    particles.push({
      layer: 'far',
      x: Math.random() * safeW,
      y: Math.random() * safeH * 0.62,
      vx: (Math.random() - 0.5) * 3.5,
      vy: (Math.random() - 0.5) * 1.6,
      r: 0.75 + Math.random() * 1.15,
      color: i % 3 === 0 ? '#eef6ff' : '#dceeff',
      baseAlpha: 0.24 + Math.random() * 0.44,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.8 + Math.random() * 1.8,
      driftAmp: 0,
      driftFreq: 0
    });
  }

  // Mid fireflies meandering above & among the tulips (24)
  for (let i = 0; i < 24; i++) {
    const isGold = i % 6 === 0;
    particles.push({
      layer: 'mid',
      x: Math.random() * safeW,
      y: safeH * (0.42 + Math.random() * 0.56),
      vx: (Math.random() - 0.5) * 14,
      vy: -(4 + Math.random() * 8),
      r: isGold ? 2.0 + Math.random() * 1.2 : 1.7 + Math.random() * 1.8,
      color: isGold ? '#f2c97d' : (i % 2 === 0 ? '#6ec6ff' : '#dceeff'),
      baseAlpha: isGold ? 0.62 + Math.random() * 0.24 : 0.42 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 1.4 + Math.random() * 2.2,
      driftAmp: 10 + Math.random() * 14,
      driftFreq: 0.45 + Math.random() * 0.65
    });
  }

  // Near out-of-focus foreground bokeh circles (10)
  for (let i = 0; i < 10; i++) {
    const isGold = i === 2 || i === 7;
    particles.push({
      layer: 'near',
      x: Math.random() * safeW,
      y: safeH * (0.14 + Math.random() * 0.88),
      vx: (Math.random() - 0.5) * 9,
      vy: -(2.5 + Math.random() * 5.5),
      r: 12 + Math.random() * 16,
      color: isGold ? '#f2c97d' : (i % 2 === 0 ? '#6ec6ff' : '#dceeff'),
      baseAlpha: 0.06 + Math.random() * 0.08,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.45 + Math.random() * 0.55,
      driftAmp: 6 + Math.random() * 10,
      driftFreq: 0.28 + Math.random() * 0.3
    });
  }

  return particles;
}

/**
 * Frame-rate independent update + draw pass for 3-layer bokeh particles.
 */
export function updateAndDrawBokeh(ctx, particles, w, h, time = 0, dt = 0.016) {
  if (!particles || !particles.length) return;
  const step = Math.min(0.06, Math.max(0, dt));
  const t = time * 0.001;

  ctx.save();
  for (const p of particles) {
    const wobbleX = p.driftAmp ? Math.sin(t * p.driftFreq + p.phase) * p.driftAmp * step : 0;
    p.x += p.vx * step + wobbleX;
    p.y += p.vy * step;

    const margin = p.r * 2 + 12;
    if (p.layer === 'far') {
      if (p.x < -margin) p.x = w + margin;
      if (p.x > w + margin) p.x = -margin;
      if (p.y < -margin) p.y = h * 0.62;
      if (p.y > h * 0.64) p.y = -margin;
    } else if (p.layer === 'mid') {
      if (p.x < -margin) p.x = w + margin;
      if (p.x > w + margin) p.x = -margin;
      if (p.y < h * 0.36) {
        p.y = h + margin * 0.6;
        p.x = Math.random() * w;
      }
    } else {
      if (p.x < -margin) p.x = w + margin;
      if (p.x > w + margin) p.x = -margin;
      if (p.y < -margin) {
        p.y = h + margin;
        p.x = Math.random() * w;
      }
    }

    const pulse = 0.55 + 0.45 * Math.sin(t * p.twinkleSpeed + p.phase);
    const alpha = p.baseAlpha * pulse;

    if (p.layer === 'far') {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.layer === 'mid') {
      const glowR = p.r * 4.4;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
      g.addColorStop(0, p.color);
      g.addColorStop(0.32, hexWithAlpha(p.color, alpha * 0.55));
      g.addColorStop(1, hexWithAlpha(p.color, 0));
      ctx.globalAlpha = Math.min(1, alpha * 0.92);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = Math.min(1, alpha * 1.15);
      ctx.fillStyle = '#eef6ff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.9, p.r * 0.55), 0, Math.PI * 2);
      ctx.fill();
    } else {
      const g = ctx.createRadialGradient(p.x, p.y, p.r * 0.12, p.x, p.y, p.r);
      g.addColorStop(0, hexWithAlpha(p.color, alpha * 0.85));
      g.addColorStop(0.76, hexWithAlpha(p.color, alpha * 0.65));
      g.addColorStop(0.92, hexWithAlpha('#eef6ff', alpha * 0.9));
      g.addColorStop(1, hexWithAlpha(p.color, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/**
 * For each active rising golden sky lantern, cast a soft warm #f2c97d radial
 * reflection wash across the blue velvet tulip region (y = 56%..100%),
 * fading smoothly as the lantern climbs higher into the night sky.
 */
export function drawLanternTulipReflection(ctx, lanterns, w, h) {
  if (!lanterns || !lanterns.length || !w || !h) return;
  const bandTop = h * 0.56;
  const bandH = h - bandTop;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, bandTop, w, bandH);
  ctx.clip();
  ctx.globalCompositeOperation = 'screen';

  for (const l of lanterns) {
    if (l.y > h * 1.1 || l.y < -h * 0.15) continue;
    const heightFrac = Math.max(0, Math.min(1, l.y / (h * 0.85)));
    const scaleBoost = Math.min(1.4, Math.max(0.7, l.scale || 1));
    const intensity = (0.05 + 0.24 * Math.pow(heightFrac, 1.18)) * (l.alpha ?? 1);
    const radiusX = w * (0.28 + (1 - heightFrac) * 0.16) * scaleBoost;
    const radiusY = bandH * 0.50;
    const cy = bandTop + bandH * 0.52;

    ctx.save();
    ctx.translate(l.x, cy);
    ctx.scale(1, radiusY / Math.max(1, radiusX));
    const g = ctx.createRadialGradient(0, 0, radiusX * 0.04, 0, 0, radiusX);
    g.addColorStop(0, `rgba(242, 201, 125, ${intensity.toFixed(3)})`);
    g.addColorStop(0.38, `rgba(222, 158, 72, ${(intensity * 0.44).toFixed(3)})`);
    g.addColorStop(0.82, `rgba(222, 158, 72, ${(intensity * 0.08).toFixed(3)})`);
    g.addColorStop(1, 'rgba(222, 158, 72, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, radiusX, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function drawPainterlyTulip(ctx, x, baseY, height, scale, palette, sway = 0, shadeMix = 0) {
  const topX = x + sway;
  const topY = baseY - height;
  const s = 12 * scale;

  ctx.save();
  // Tapered midnight emerald-teal stem
  const stemGrad = ctx.createLinearGradient(x, baseY, topX, topY);
  stemGrad.addColorStop(0, '#0d2624');
  stemGrad.addColorStop(0.55, '#2b6e63');
  stemGrad.addColorStop(1, '#3f8a7c');
  ctx.strokeStyle = stemGrad;
  ctx.lineWidth = Math.max(1.8, 3.0 * scale);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, baseY + 18 * scale);
  ctx.quadraticCurveTo(x + sway * 0.35, baseY - height * 0.52, topX, topY + s * 0.35);
  ctx.stroke();

  // Back sheathing leaf (right)
  ctx.fillStyle = '#183f3a';
  ctx.beginPath();
  ctx.moveTo(x + 1 * scale, baseY + 4 * scale);
  ctx.bezierCurveTo(x + 17 * scale, baseY - height * 0.24, x + 22 * scale, baseY - height * 0.54, x + 10 * scale + sway * 0.35, baseY - height * 0.68);
  ctx.bezierCurveTo(x + 11 * scale + sway * 0.2, baseY - height * 0.4, x + 6 * scale, baseY - height * 0.16, x + 1 * scale, baseY + 4 * scale);
  ctx.fill();

  // Front sheathing leaf (left, cool moonlit edge)
  const leafGrad = ctx.createLinearGradient(x - 16 * scale, baseY - height * 0.55, x, baseY);
  leafGrad.addColorStop(0, '#478f82');
  leafGrad.addColorStop(0.58, '#2b6e63');
  leafGrad.addColorStop(1, '#0f2c28');
  ctx.fillStyle = leafGrad;
  ctx.beginPath();
  ctx.moveTo(x - 1 * scale, baseY + 6 * scale);
  ctx.bezierCurveTo(x - 19 * scale, baseY - height * 0.22, x - 21 * scale, baseY - height * 0.54, x - 8 * scale + sway * 0.38, baseY - height * 0.72);
  ctx.bezierCurveTo(x - 8 * scale + sway * 0.2, baseY - height * 0.38, x - 4 * scale, baseY - height * 0.14, x - 1 * scale, baseY + 6 * scale);
  ctx.fill();

  // Multi-layered cupped midnight-blue tulip blossom
  ctx.translate(topX, topY);
  ctx.rotate(sway * 0.014);

  // Back center petal
  ctx.fillStyle = palette.outer;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.55);
  ctx.bezierCurveTo(-s * 0.55, s * 0.1, -s * 0.52, -s * 1.15, 0, -s * 1.42);
  ctx.bezierCurveTo(s * 0.52, -s * 1.15, s * 0.55, s * 0.1, 0, s * 0.55);
  ctx.fill();

  // Left outer petal (moonlit rim gradient)
  const lpGrad = ctx.createLinearGradient(-s, -s * 1.1, 0, s * 0.6);
  lpGrad.addColorStop(0, palette.light);
  lpGrad.addColorStop(0.45, palette.mid);
  lpGrad.addColorStop(1, palette.outer);
  ctx.fillStyle = lpGrad;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.62);
  ctx.bezierCurveTo(-s * 1.05, s * 0.45, -s * 1.15, -s * 0.72, -s * 0.42, -s * 1.32);
  ctx.bezierCurveTo(-s * 0.05, -s * 0.85, s * 0.1, -s * 0.15, 0, s * 0.62);
  ctx.fill();

  // Right outer petal (deep velvet cobalt shadow)
  const rpGrad = ctx.createLinearGradient(s, -s * 1.1, 0, s * 0.6);
  rpGrad.addColorStop(0, palette.mid);
  rpGrad.addColorStop(0.6, palette.outer);
  rpGrad.addColorStop(1, '#061436');
  ctx.fillStyle = rpGrad;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.62);
  ctx.bezierCurveTo(s * 1.05, s * 0.45, s * 1.15, -s * 0.72, s * 0.42, -s * 1.32);
  ctx.bezierCurveTo(s * 0.05, -s * 0.85, -s * 0.1, -s * 0.15, 0, s * 0.62);
  ctx.fill();

  // Center overlapping front petal with luminous silver-blue lip
  const cpGrad = ctx.createLinearGradient(0, -s * 1.38, 0, s * 0.64);
  cpGrad.addColorStop(0, palette.rim);
  cpGrad.addColorStop(0.24, palette.light);
  cpGrad.addColorStop(0.7, palette.mid);
  cpGrad.addColorStop(1, palette.outer);
  ctx.fillStyle = cpGrad;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.64);
  ctx.bezierCurveTo(-s * 0.68, s * 0.42, -s * 0.62, -s * 0.82, 0, -s * 1.28);
  ctx.bezierCurveTo(s * 0.62, -s * 0.82, s * 0.68, s * 0.42, 0, s * 0.64);
  ctx.fill();

  // Delicate cool moonlight center vein highlight
  ctx.strokeStyle = 'rgba(220, 238, 255, 0.34)';
  ctx.lineWidth = Math.max(0.6, 0.9 * scale);
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.quadraticCurveTo(s * 0.08, -s * 0.3, 0, -s * 1.05);
  ctx.stroke();

  if (shadeMix > 0) {
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = `rgba(4, 11, 26, ${shadeMix})`;
    ctx.fillRect(-s * 1.5, -s * 1.6, s * 3, s * 2.5);
  }
  ctx.restore();
}

export function drawPainterlyButterfly(ctx, x, y, size, wingPhase, color = '#6ec6ff', alpha = 1, angle = 0) {
  const flap = Math.abs(Math.sin(wingPhase)) * 0.78 + 0.22;
  const wingTint = color || '#6ec6ff';
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;

  // Soft cool moonlit radial halo
  const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, size * 2.15);
  glow.addColorStop(0, 'rgba(220, 238, 255, 0.30)');
  glow.addColorStop(0.45, 'rgba(110, 198, 255, 0.16)');
  glow.addColorStop(1, 'rgba(110, 198, 255, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, size * 2.15, 0, Math.PI * 2);
  ctx.fill();

  const drawWingPair = (side) => {
    ctx.save();
    ctx.scale(side * flap, 1);

    // Translucent glass-silk forewing reflecting blue moonlight
    const fg = ctx.createRadialGradient(size * 0.42, -size * 0.26, size * 0.06, size * 0.56, -size * 0.2, size * 1.08);
    fg.addColorStop(0, 'rgba(238, 246, 255, 0.90)');
    fg.addColorStop(0.36, 'rgba(220, 238, 255, 0.74)');
    fg.addColorStop(0.68, hexWithAlpha(wingTint, 0.64));
    fg.addColorStop(1, 'rgba(12, 34, 78, 0.44)');
    ctx.fillStyle = fg;
    ctx.globalAlpha = alpha * 0.84;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.08);
    ctx.bezierCurveTo(size * 0.38, -size * 0.92, size * 1.38, -size * 0.88, size * 1.18, -size * 0.05);
    ctx.bezierCurveTo(size * 1.02, size * 0.32, size * 0.36, size * 0.26, 0, size * 0.08);
    ctx.fill();

    // Pearl shimmer along forewing outer rim
    ctx.strokeStyle = 'rgba(238, 246, 255, 0.54)';
    ctx.lineWidth = Math.max(0.6, size * 0.05);
    ctx.stroke();

    // Hindwing
    ctx.globalAlpha = alpha * 0.74;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.06);
    ctx.bezierCurveTo(size * 0.55, size * 0.14, size * 0.86, size * 0.62, size * 0.52, size * 0.88);
    ctx.bezierCurveTo(size * 0.22, size * 0.94, size * 0.04, size * 0.52, 0, size * 0.18);
    ctx.fill();
    ctx.strokeStyle = 'rgba(220, 238, 255, 0.4)';
    ctx.lineWidth = Math.max(0.5, size * 0.04);
    ctx.stroke();

    // Delicate dark-sapphire veins
    ctx.strokeStyle = 'rgba(10, 28, 66, 0.44)';
    ctx.lineWidth = Math.max(0.5, size * 0.05);
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(size * 0.55, -size * 0.45, size * 0.98, -size * 0.32);
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(size * 0.48, -size * 0.08, size * 0.86, size * 0.06);
    ctx.moveTo(0, 0.1); ctx.quadraticCurveTo(size * 0.32, size * 0.42, size * 0.44, size * 0.72);
    ctx.stroke();

    ctx.restore();
  };
  drawWingPair(-1);
  drawWingPair(1);

  // Midnight-sapphire body & silver-blue antennae
  ctx.fillStyle = '#0b1c3a';
  ctx.beginPath();
  ctx.ellipse(0, size * 0.08, size * 0.1, size * 0.46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(220, 238, 255, 0.72)';
  ctx.lineWidth = Math.max(0.65, size * 0.055);
  ctx.beginPath();
  ctx.moveTo(-size * 0.04, -size * 0.32);
  ctx.quadraticCurveTo(-size * 0.28, -size * 0.72, -size * 0.42, -size * 0.66);
  ctx.moveTo(size * 0.04, -size * 0.32);
  ctx.quadraticCurveTo(size * 0.28, -size * 0.72, size * 0.42, -size * 0.66);
  ctx.stroke();

  ctx.restore();
}

export function drawPainterlyBalloon(ctx, b, time) {
  ctx.save();
  // Fine silver-blue twine string
  ctx.strokeStyle = 'rgba(220, 238, 255, 0.46)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(b.x, b.y + b.ry + 3);
  ctx.quadraticCurveTo(b.x + Math.sin(time * 0.0022 + b.swayPhase) * 8, b.y + b.ry + 24, b.x - 2, b.y + b.ry + 46);
  ctx.stroke();

  // Knot
  ctx.fillStyle = b.pal.rim;
  ctx.beginPath();
  ctx.moveTo(b.x - 3, b.y + b.ry + 4);
  ctx.lineTo(b.x + 3, b.y + b.ry + 4);
  ctx.lineTo(b.x, b.y + b.ry - 1);
  ctx.closePath();
  ctx.fill();

  // Matte-satin radial balloon shading (restrained luxury)
  const bg = ctx.createRadialGradient(
    b.x - b.rx * 0.34, b.y - b.ry * 0.34, b.rx * 0.12,
    b.x + b.rx * 0.08, b.y + b.ry * 0.1, b.ry * 1.18
  );
  bg.addColorStop(0, b.pal.hi);
  bg.addColorStop(0.5, b.pal.main);
  bg.addColorStop(1, b.pal.rim);

  ctx.globalAlpha = 0.88;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(b.x, b.y + b.ry);
  ctx.bezierCurveTo(b.x - b.rx * 1.12, b.y + b.ry * 0.45, b.x - b.rx * 1.08, b.y - b.ry * 0.96, b.x, b.y - b.ry);
  ctx.bezierCurveTo(b.x + b.rx * 1.08, b.y - b.ry * 0.96, b.x + b.rx * 1.12, b.y + b.ry * 0.45, b.x, b.y + b.ry);
  ctx.fill();

  // Soft diffused moonlight window highlight
  ctx.globalAlpha = 0.36;
  ctx.fillStyle = '#eef6ff';
  ctx.beginPath();
  ctx.ellipse(b.x - b.rx * 0.34, b.y - b.ry * 0.36, b.rx * 0.17, b.ry * 0.28, -0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSkyLantern(ctx, l, fontFamily) {
  const now = (typeof performance !== 'undefined' && !l.static) ? performance.now() : 0;
  const seed = l.seed ?? ((l.x || 0) * 0.13 + (l.y || 0) * 0.07);
  const flicker = l.static ? 1 : (0.9 + 0.1 * Math.sin(now * 0.0085 + seed) * Math.cos(now * 0.0052 + seed * 1.7));

  ctx.save();
  ctx.translate(l.x, l.y);
  ctx.scale(l.scale, l.scale);

  // Multi-layered warm amber corona contrasting against midnight sapphire sky
  const outerCorona = ctx.createRadialGradient(0, 3, 2, 0, 3, 68 * (0.94 + flicker * 0.08));
  outerCorona.addColorStop(0, `rgba(242, 201, 125, ${(0.34 * flicker).toFixed(3)})`);
  outerCorona.addColorStop(0.42, `rgba(218, 146, 62, ${(0.16 * flicker).toFixed(3)})`);
  outerCorona.addColorStop(1, 'rgba(218, 146, 62, 0)');
  ctx.fillStyle = outerCorona;
  ctx.beginPath();
  ctx.arc(0, 3, 68 * (0.94 + flicker * 0.08), 0, Math.PI * 2);
  ctx.fill();

  const innerCorona = ctx.createRadialGradient(0, 6, 2, 0, 6, 30);
  innerCorona.addColorStop(0, `rgba(255, 246, 214, ${(0.82 * flicker).toFixed(3)})`);
  innerCorona.addColorStop(0.55, `rgba(242, 201, 125, ${(0.42 * flicker).toFixed(3)})`);
  innerCorona.addColorStop(1, 'rgba(242, 201, 125, 0)');
  ctx.fillStyle = innerCorona;
  ctx.beginPath();
  ctx.arc(0, 6, 30, 0, Math.PI * 2);
  ctx.fill();

  // Tapered golden #f2c97d rice-paper lantern body
  const pg = ctx.createLinearGradient(0, -19, 0, 14);
  pg.addColorStop(0, '#ad5f20');
  pg.addColorStop(0.42, '#dc943c');
  pg.addColorStop(0.76, '#f2c97d');
  pg.addColorStop(1, '#fff6da');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(-10, -17);
  ctx.quadraticCurveTo(0, -21, 10, -17);
  ctx.lineTo(14, 11);
  ctx.quadraticCurveTo(0, 16, -14, 11);
  ctx.closePath();
  ctx.fill();

  // Flickering flame core inside base
  ctx.fillStyle = `rgba(255, 253, 242, ${(0.92 * flicker).toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(0, 9, 4.2, 5.2 * flicker, 0, 0, Math.PI * 2);
  ctx.fill();

  // Delicate bamboo ribs
  ctx.strokeStyle = 'rgba(116, 66, 26, 0.28)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, -19); ctx.lineTo(0, 14);
  ctx.moveTo(-12, -3); ctx.quadraticCurveTo(0, 1, 12, -3);
  ctx.stroke();

  if (l.text) {
    const raw = String(l.text).trim().slice(0, 70);
    ctx.font = `500 13px ${fontFamily}`;
    ctx.fillStyle = 'rgba(255, 246, 224, 0.96)';
    ctx.shadowColor = 'rgba(4, 11, 26, 0.85)';
    ctx.shadowBlur = 8;
    ctx.textAlign = 'center';
    if (ctx.measureText(raw).width <= 200) {
      ctx.fillText(raw, 0, -26);
    } else {
      wrapCanvasText(ctx, raw, 0, -42, 200, 17, 2);
    }
  }
  ctx.restore();
}

export function wrapCanvasText(ctx, text, cx, startY, maxWidth, lineHeight, maxLines = 4) {
  const paragraphs = String(text || '').trim().split(/\r?\n/);
  const lines = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (!words.length) continue;
    let cur = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${cur} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        cur = candidate;
      } else {
        lines.push(cur);
        cur = words[i];
        if (lines.length === maxLines - 1) {
          const rest = words.slice(i).join(' ');
          cur = rest;
          if (ctx.measureText(cur).width > maxWidth) {
            while (cur.length > 1 && ctx.measureText(`${cur}…`).width > maxWidth) cur = cur.slice(0, -1);
            cur = `${cur.trim()}…`;
          }
          lines.push(cur);
          cur = '';
          break;
        }
      }
    }
    if (cur && lines.length < maxLines) lines.push(cur);
    if (lines.length >= maxLines) break;
  }

  let y = startY;
  for (const line of lines.slice(0, maxLines)) {
    ctx.fillText(line, cx, y);
    y += lineHeight;
  }
  return y;
}

/**
 * Render photorealistic 1080x1440 Midnight Fantasy Keepsake PNG data URL.
 */
export function renderMidnightKeepsakeCard({
  fieldBgImg = null,
  moonPos = null,
  moonCanvas = null,
  idleKittenImg = null,
  lang = 'ar',
  dir = null,
  name = 'نبأ',
  roomBanner = '',
  wishText = '',
  dateSeal = null,
  displayFont = null,
  bodyFont = null
} = {}) {
  const W = 1080;
  const H = 1440;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  const resolvedDir = dir || (lang === 'en' ? 'ltr' : 'rtl');
  const resolvedDisplay = displayFont || (
    lang === 'en'
      ? '"Cormorant Garamond", Georgia, serif'
      : (lang === 'ckb' ? 'Vazirmatn, Amiri, serif' : 'Amiri, "Noto Naskh Arabic", serif')
  );
  const resolvedBody = bodyFont || (
    lang === 'en'
      ? '"Plus Jakarta Sans", system-ui, sans-serif'
      : (lang === 'ckb' ? 'Vazirmatn, "Noto Sans Arabic", sans-serif' : '"Readex Pro", "Noto Sans Arabic", sans-serif')
  );
  const resolvedSeal = dateSeal || (lang === 'en' ? '1 / 1' : '١ / ١');

  const hasPhoto = Boolean(fieldBgImg && fieldBgImg.complete && fieldBgImg.naturalWidth > 0);
  let mx = W * 0.5;
  let my = H * 0.165;
  let mr = 104;

  if (hasPhoto) {
    const cover = computeCoverRect(fieldBgImg.naturalWidth, fieldBgImg.naturalHeight, W, H);
    ctx.drawImage(fieldBgImg, cover.sx, cover.sy, cover.sw, cover.sh, cover.dx, cover.dy, cover.dw, cover.dh);

    if (moonPos) {
      const rawX = moonPos.nx ?? moonPos.x;
      const rawY = moonPos.ny ?? moonPos.y;
      const rawR = moonPos.nr ?? moonPos.r;
      if (typeof rawX === 'number' && typeof rawY === 'number') {
        if (rawX <= 1.5 && rawY <= 1.5) {
          mx = cover.offsetX + rawX * fieldBgImg.naturalWidth * cover.scale;
          my = cover.offsetY + rawY * fieldBgImg.naturalHeight * cover.scale;
          mr = (typeof rawR === 'number' ? rawR : 0.115) * fieldBgImg.naturalWidth * cover.scale;
        } else {
          mx = rawX;
          my = rawY;
          mr = typeof rawR === 'number' ? rawR : 108;
        }
      }
    } else {
      // Default photographic moon coordinates matching field_bg portrait framing
      mx = cover.offsetX + 0.5 * fieldBgImg.naturalWidth * cover.scale;
      my = cover.offsetY + 0.208 * fieldBgImg.naturalHeight * cover.scale;
      mr = 0.115 * fieldBgImg.naturalWidth * cover.scale;
    }
  } else {
    // Fallback nocturnal sapphire sky + painterly moon + 18 midnight-blue tulips
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#040b1a');
    sky.addColorStop(0.54, '#0b2246');
    sky.addColorStop(0.84, '#061634');
    sky.addColorStop(1, '#040b1a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Deterministic distant stars
    for (let i = 0; i < 120; i++) {
      const sx = ((i * 197 + 41) % (W - 80)) + 40;
      const sy = ((i * 313 + 73) % 860) + 40;
      const sr = 0.9 + (i % 4) * 0.5;
      const sa = 0.25 + ((i * 17) % 58) / 100;
      ctx.fillStyle = i % 9 === 0 ? `rgba(242, 201, 125, ${sa})` : `rgba(220, 238, 255, ${sa})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    const mc = moonCanvas || createPainterlyMoonCanvas(256);
    drawPainterlyMoon(ctx, mc, mx, my, mr);

    // Deep sapphire hillside + 18 midnight-blue tulips
    ctx.fillStyle = '#041226';
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, 1180);
    ctx.quadraticCurveTo(W * 0.5, 1110, W, 1190);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < 18; i++) {
      const tx = 64 + i * 56;
      const baseY = 1396 - (i % 3) * 18;
      const h = 152 + (i % 4) * 32;
      const pal = TULIP_PALETTES[i % TULIP_PALETTES.length];
      const sway = Math.sin(i * 1.3) * 10;
      drawPainterlyTulip(ctx, tx, baseY, h, 1.55 + (i % 3) * 0.24, pal, sway, 0.08);
    }
  }

  // Subtle dark reading scrim along center-lower band without obscuring moon or blue tulips
  const scrim = ctx.createLinearGradient(0, 0, 0, H);
  scrim.addColorStop(0, 'rgba(4, 11, 26, 0.14)');
  scrim.addColorStop(0.24, 'rgba(4, 11, 26, 0.08)');
  scrim.addColorStop(0.42, 'rgba(4, 11, 26, 0.34)');
  scrim.addColorStop(0.68, 'rgba(4, 11, 26, 0.42)');
  scrim.addColorStop(0.84, 'rgba(4, 11, 26, 0.58)');
  scrim.addColorStop(1, 'rgba(4, 11, 26, 0.32)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, W, H);

  // Breathing lunar corona synced to mapped moon position
  drawBreathingMoonCorona(ctx, mx, my, mr, 0);

  // Subtle twinkling starlight specks in upper sky
  for (let i = 0; i < 56; i++) {
    const sx = ((i * 223 + 87) % (W - 140)) + 70;
    const sy = ((i * 149 + 59) % 520) + 64;
    if (Math.hypot(sx - mx, sy - my) < mr * 1.35) continue;
    const sr = 0.8 + (i % 3) * 0.55;
    const sa = 0.28 + ((i * 29) % 52) / 100;
    ctx.fillStyle = i % 10 === 0 ? `rgba(242, 201, 125, ${sa})` : `rgba(238, 246, 255, ${sa})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft drifting nocturnal mist across tulip horizon
  drawNocturnalMist(ctx, W, H, 1800);

  // 1 warm golden sky lantern in upper-left casting subtle #f2c97d reflection onto blue tulips below
  const keepsakeLantern = { x: 204, y: 296, scale: 1.56, static: true };
  drawLanternTulipReflection(ctx, [keepsakeLantern], W, H);
  drawSkyLantern(ctx, keepsakeLantern, resolvedBody);

  // Deterministic delicate fireflies & foreground bokeh motes
  for (let i = 0; i < 20; i++) {
    const px = ((i * 179 + 64) % (W - 120)) + 60;
    const py = 740 + ((i * 131 + 37) % 600);
    const isGold = i % 5 === 0;
    const pr = 2.0 + (i % 3) * 1.1;
    const g = ctx.createRadialGradient(px, py, 0, px, py, pr * 5.2);
    const col = isGold ? '#f2c97d' : (i % 2 === 0 ? '#6ec6ff' : '#dceeff');
    g.addColorStop(0, hexWithAlpha(col, 0.72));
    g.addColorStop(0.4, hexWithAlpha(col, 0.24));
    g.addColorStop(1, hexWithAlpha(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, pr * 5.2, 0, Math.PI * 2);
    ctx.fill();
  }
  const bokehDots = [
    [136, 980, 26, '#6ec6ff', 0.11],
    [942, 860, 22, '#dceeff', 0.09],
    [876, 1210, 30, '#6ec6ff', 0.08],
    [194, 1244, 24, '#f2c97d', 0.09]
  ];
  for (const [bx, by, br, bc, ba] of bokehDots) {
    const bg = ctx.createRadialGradient(bx, by, br * 0.15, bx, by, br);
    bg.addColorStop(0, hexWithAlpha(bc, ba * 0.75));
    bg.addColorStop(0.82, hexWithAlpha(bc, ba));
    bg.addColorStop(1, hexWithAlpha(bc, 0));
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2 translucent moonlit blue-silver butterflies
  drawPainterlyButterfly(ctx, 868, 318, 25, 1.15, '#6ec6ff', 0.9, -0.24);
  drawPainterlyButterfly(ctx, 206, 1004, 18, 0.85, '#dceeff', 0.82, 0.2);

  // Double hairline keepsake frame: outer silver-blue + inner warm gold
  ctx.strokeStyle = 'rgba(220, 238, 255, 0.34)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(46, 46, W - 92, H - 92);
  ctx.strokeStyle = 'rgba(242, 201, 125, 0.42)';
  ctx.lineWidth = 1;
  ctx.strokeRect(60, 60, W - 120, H - 120);

  // Typography in calm sapphire sky band below the moon
  ctx.save();
  ctx.textAlign = 'center';
  ctx.direction = resolvedDir;

  // Date seal
  ctx.fillStyle = '#f2c97d';
  ctx.font = `600 36px ${resolvedBody}`;
  ctx.shadowColor = 'rgba(4, 11, 26, 0.85)';
  ctx.shadowBlur = 12;
  ctx.fillText(resolvedSeal, W / 2, 348);

  // Display name with cool moonlight halo
  ctx.fillStyle = '#eef6ff';
  ctx.font = `700 118px ${resolvedDisplay}`;
  ctx.shadowColor = 'rgba(110, 198, 255, 0.48)';
  ctx.shadowBlur = 32;
  ctx.fillText(String(name || ''), W / 2, 488);

  // Wrapped roomBanner subtitle
  if (roomBanner) {
    ctx.fillStyle = '#dceeff';
    ctx.font = `400 31px ${resolvedBody}`;
    ctx.shadowColor = 'rgba(4, 11, 26, 0.9)';
    ctx.shadowBlur = 16;
    wrapCanvasText(ctx, roomBanner, W / 2, 558, 820, 48, 2);
  }
  ctx.restore();

  // Grounded locked idle kitten pose with subtle cool moon rim & soft shadow
  const kittenFloorY = 958;
  ctx.save();
  const moonRim = ctx.createRadialGradient(W / 2, kittenFloorY - 175, 24, W / 2, kittenFloorY - 175, 220);
  moonRim.addColorStop(0, 'rgba(110, 198, 255, 0.22)');
  moonRim.addColorStop(1, 'rgba(110, 198, 255, 0)');
  ctx.fillStyle = moonRim;
  ctx.beginPath();
  ctx.arc(W / 2, kittenFloorY - 175, 220, 0, Math.PI * 2);
  ctx.fill();

  const shadowGrad = ctx.createRadialGradient(W / 2, kittenFloorY, 18, W / 2, kittenFloorY, 152);
  shadowGrad.addColorStop(0, 'rgba(2, 6, 18, 0.68)');
  shadowGrad.addColorStop(1, 'rgba(2, 6, 18, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(W / 2, kittenFloorY, 152, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (idleKittenImg && idleKittenImg.complete && idleKittenImg.naturalWidth > 0) {
    const kw = 336;
    const kh = kw * (idleKittenImg.naturalHeight / idleKittenImg.naturalWidth);
    ctx.save();
    ctx.shadowColor = 'rgba(2, 6, 18, 0.68)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;
    ctx.drawImage(idleKittenImg, W / 2 - kw / 2, kittenFloorY - kh + 14, kw, kh);
    ctx.restore();
  }

  // Wrapped wish text — strictly NO italic on ar / ckb
  if (wishText) {
    const trimmed = String(wishText).trim();
    const quoted = lang === 'en' ? `"${trimmed}"` : `«${trimmed}»`;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.direction = resolvedDir;
    ctx.fillStyle = '#eef6ff';
    ctx.font = lang === 'en'
      ? `500 38px ${resolvedDisplay}`
      : `400 38px ${resolvedDisplay}`;
    ctx.shadowColor = 'rgba(4, 11, 26, 0.94)';
    ctx.shadowBlur = 18;
    wrapCanvasText(ctx, quoted, W / 2, 1054, 820, 58, 3);
    ctx.restore();
  }

  return c.toDataURL('image/png');
}

function hexWithAlpha(hex, alpha) {
  if (typeof hex !== 'string' || !hex.startsWith('#')) return hex;
  const clean = hex.slice(1);
  if (clean.length !== 6 && clean.length !== 3) return hex;
  const full = clean.length === 3
    ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
    : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}
