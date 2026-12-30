/**
 * Painterly Storybook Keepsake Canvas Renderers
 * - Textured watercolor moon with soft maria & atmospheric night scattering halo
 * - Botanical multi-petal shaded tulip blooms (stem, sheathing leaves, 5 petal layers)
 * - Translucent veined silk butterflies with warm restrained halo
 * - Satin matte balloons matched to Storybook Keepsake palette (or game theme)
 * - Warm rice-paper sky lanterns + RTL-safe canvas word wrap
 */

export const TULIP_PALETTES = [
  { outer: '#b85a6f', mid: '#cf7d8f', light: '#ecd0d5', rim: '#fbf6ee' }, // Dusty rose
  { outer: '#a84a5e', mid: '#c96a7b', light: '#e8c0c7', rim: '#faf1eb' }, // Deep tulip rose
  { outer: '#875c78', mid: '#ad829d', light: '#dcc7d3', rim: '#f7eef2' }, // Muted plum-lavender
  { outer: '#b88547', mid: '#d4a359', light: '#ecd5a4', rim: '#fbf6ee' }, // Warm candle gold
  { outer: '#c48374', mid: '#dda594', light: '#f1d9d0', rim: '#fbf6ee' }  // Soft peach blush
];

export const BALLOON_THEMES_PAINTERLY = {
  rose: [
    { main: '#c96a7b', hi: '#ead0d5', rim: '#8f4052' },
    { main: '#d4a359', hi: '#f2e0ba', rim: '#996e31' },
    { main: '#b87686', hi: '#ecd8dc', rim: '#7f4856' }
  ],
  lavender: [
    { main: '#9b83ab', hi: '#e2d7e8', rim: '#695278' },
    { main: '#7a94ab', hi: '#d4e0ea', rim: '#4f6579' },
    { main: '#b395b8', hi: '#ebdced', rim: '#7b5f80' }
  ],
  peach: [
    { main: '#d0947d', hi: '#f2dfd5', rim: '#98634f' },
    { main: '#d4a359', hi: '#f2e1be', rim: '#9a7033' },
    { main: '#c9888b', hi: '#eed6d7', rim: '#8d5558' }
  ]
};

export function createPainterlyMoonCanvas(size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.44;

  // Base warm ivory-to-cool-slate lunar sphere
  const base = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.22, r * 0.08, cx + r * 0.06, cy + r * 0.06, r);
  base.addColorStop(0, '#fff9ee');
  base.addColorStop(0.56, '#efe2ca');
  base.addColorStop(0.86, '#cdbeab');
  base.addColorStop(1, '#9d9692');

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Subtle watercolor lunar maria (organic overlapping blotches, deterministic seed)
  const maria = [
    { x: -0.24, y: -0.14, rx: 0.34, ry: 0.26, rot: -0.35, a: 0.16 },
    { x: -0.02, y: -0.28, rx: 0.24, ry: 0.16, rot: 0.2, a: 0.13 },
    { x: 0.18, y: -0.06, rx: 0.28, ry: 0.22, rot: 0.5, a: 0.15 },
    { x: -0.16, y: 0.24, rx: 0.22, ry: 0.17, rot: -0.2, a: 0.12 },
    { x: 0.22, y: 0.24, rx: 0.20, ry: 0.15, rot: 0.3, a: 0.14 },
    { x: -0.38, y: 0.08, rx: 0.16, ry: 0.22, rot: 0.1, a: 0.11 }
  ];
  for (const m of maria) {
    ctx.save();
    ctx.translate(cx + m.x * r, cy + m.y * r);
    ctx.rotate(m.rot);
    const mg = ctx.createRadialGradient(0, 0, r * 0.03, 0, 0, m.rx * r);
    mg.addColorStop(0, `rgba(116, 108, 104, ${m.a})`);
    mg.addColorStop(0.68, `rgba(130, 122, 118, ${m.a * 0.55})`);
    mg.addColorStop(1, 'rgba(130, 122, 118, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(0, 0, m.rx * r, m.ry * r, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Fine craters with soft sunlit rim
  const craters = [
    [-0.12, 0.34, 0.09], [0.34, -0.18, 0.065], [-0.30, -0.30, 0.055],
    [0.05, 0.05, 0.07], [0.16, -0.35, 0.05], [-0.04, 0.16, 0.045],
    [0.32, 0.10, 0.04], [-0.42, -0.05, 0.05], [0.02, -0.14, 0.035]
  ];
  for (const [ox, oy, cr] of craters) {
    const px = cx + ox * r;
    const py = cy + oy * r;
    const rad = cr * r;
    ctx.fillStyle = 'rgba(108, 98, 96, 0.14)';
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 249, 238, 0.28)';
    ctx.lineWidth = Math.max(0.8, size * 0.005);
    ctx.beginPath();
    ctx.arc(px - rad * 0.12, py - rad * 0.12, rad * 0.85, Math.PI * 0.8, Math.PI * 1.85);
    ctx.stroke();
  }

  // Soft watercolor edge pigment ring
  const limb = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r);
  limb.addColorStop(0, 'rgba(0,0,0,0)');
  limb.addColorStop(1, 'rgba(54, 62, 84, 0.26)');
  ctx.fillStyle = limb;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  return c;
}

export function drawPainterlyMoon(ctx, moonCanvas, x, y, r) {
  ctx.save();
  // Soft atmospheric scatter (not a harsh blinding halo)
  const halo = ctx.createRadialGradient(x, y, r * 0.65, x, y, r * 4.2);
  halo.addColorStop(0, 'rgba(244, 230, 200, 0.28)');
  halo.addColorStop(0.28, 'rgba(182, 196, 224, 0.14)');
  halo.addColorStop(0.65, 'rgba(62, 84, 126, 0.05)');
  halo.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 4.2, 0, Math.PI * 2);
  ctx.fill();

  const drawSize = r / 0.44;
  ctx.drawImage(moonCanvas, x - drawSize / 2, y - drawSize / 2, drawSize, drawSize);
  ctx.restore();
}

export function drawPainterlyTulip(ctx, x, baseY, height, scale, palette, sway = 0, shadeMix = 0) {
  const topX = x + sway;
  const topY = baseY - height;
  const s = 12 * scale;

  ctx.save();
  // Tapered sage stem
  const stemGrad = ctx.createLinearGradient(x, baseY, topX, topY);
  stemGrad.addColorStop(0, '#243c30');
  stemGrad.addColorStop(0.55, '#3e6b53');
  stemGrad.addColorStop(1, '#58856c');
  ctx.strokeStyle = stemGrad;
  ctx.lineWidth = Math.max(1.8, 3.0 * scale);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, baseY + 18 * scale);
  ctx.quadraticCurveTo(x + sway * 0.35, baseY - height * 0.52, topX, topY + s * 0.35);
  ctx.stroke();

  // Back sheathing leaf (right)
  ctx.fillStyle = '#2d4f3d';
  ctx.beginPath();
  ctx.moveTo(x + 1 * scale, baseY + 4 * scale);
  ctx.bezierCurveTo(x + 17 * scale, baseY - height * 0.24, x + 22 * scale, baseY - height * 0.54, x + 10 * scale + sway * 0.35, baseY - height * 0.68);
  ctx.bezierCurveTo(x + 11 * scale + sway * 0.2, baseY - height * 0.4, x + 6 * scale, baseY - height * 0.16, x + 1 * scale, baseY + 4 * scale);
  ctx.fill();

  // Front sheathing leaf (left, brighter rim)
  const leafGrad = ctx.createLinearGradient(x - 16 * scale, baseY - height * 0.55, x, baseY);
  leafGrad.addColorStop(0, '#629076');
  leafGrad.addColorStop(0.6, '#3e6b53');
  leafGrad.addColorStop(1, '#264233');
  ctx.fillStyle = leafGrad;
  ctx.beginPath();
  ctx.moveTo(x - 1 * scale, baseY + 6 * scale);
  ctx.bezierCurveTo(x - 19 * scale, baseY - height * 0.22, x - 21 * scale, baseY - height * 0.54, x - 8 * scale + sway * 0.38, baseY - height * 0.72);
  ctx.bezierCurveTo(x - 8 * scale + sway * 0.2, baseY - height * 0.38, x - 4 * scale, baseY - height * 0.14, x - 1 * scale, baseY + 6 * scale);
  ctx.fill();

  // Multi-layered cupped tulip blossom
  ctx.translate(topX, topY);
  ctx.rotate(sway * 0.014);

  // Back center petal
  ctx.fillStyle = palette.outer;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.55);
  ctx.bezierCurveTo(-s * 0.55, s * 0.1, -s * 0.52, -s * 1.15, 0, -s * 1.42);
  ctx.bezierCurveTo(s * 0.52, -s * 1.15, s * 0.55, s * 0.1, 0, s * 0.55);
  ctx.fill();

  // Left outer petal (shaded gradient)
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

  // Right outer petal
  const rpGrad = ctx.createLinearGradient(s, -s * 1.1, 0, s * 0.6);
  rpGrad.addColorStop(0, palette.mid);
  rpGrad.addColorStop(0.6, palette.outer);
  rpGrad.addColorStop(1, '#582936');
  ctx.fillStyle = rpGrad;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.62);
  ctx.bezierCurveTo(s * 1.05, s * 0.45, s * 1.15, -s * 0.72, s * 0.42, -s * 1.32);
  ctx.bezierCurveTo(s * 0.05, -s * 0.85, -s * 0.1, -s * 0.15, 0, s * 0.62);
  ctx.fill();

  // Center overlapping front petal with luminous moonlit lip
  const cpGrad = ctx.createLinearGradient(0, -s * 1.38, 0, s * 0.64);
  cpGrad.addColorStop(0, palette.rim);
  cpGrad.addColorStop(0.26, palette.light);
  cpGrad.addColorStop(0.72, palette.mid);
  cpGrad.addColorStop(1, palette.outer);
  ctx.fillStyle = cpGrad;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.64);
  ctx.bezierCurveTo(-s * 0.68, s * 0.42, -s * 0.62, -s * 0.82, 0, -s * 1.28);
  ctx.bezierCurveTo(s * 0.62, -s * 0.82, s * 0.68, s * 0.42, 0, s * 0.64);
  ctx.fill();

  // Delicate center vein highlight
  ctx.strokeStyle = 'rgba(251, 246, 238, 0.28)';
  ctx.lineWidth = Math.max(0.6, 0.9 * scale);
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.quadraticCurveTo(s * 0.08, -s * 0.3, 0, -s * 1.05);
  ctx.stroke();

  if (shadeMix > 0) {
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = `rgba(15, 23, 42, ${shadeMix})`;
    ctx.fillRect(-s * 1.5, -s * 1.6, s * 3, s * 2.5);
  }
  ctx.restore();
}

export function drawPainterlyButterfly(ctx, x, y, size, wingPhase, color, alpha = 1, angle = 0) {
  const flap = Math.abs(Math.sin(wingPhase)) * 0.78 + 0.22;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;

  // Soft muted warm glow (never harsh neon blur)
  const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, size * 1.9);
  glow.addColorStop(0, 'rgba(212, 163, 89, 0.24)');
  glow.addColorStop(1, 'rgba(212, 163, 89, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, size * 1.9, 0, Math.PI * 2);
  ctx.fill();

  const drawWingPair = (side) => {
    ctx.save();
    ctx.scale(side * flap, 1);

    // Forewing (teardrop translucent silk)
    const fg = ctx.createRadialGradient(size * 0.45, -size * 0.25, size * 0.08, size * 0.55, -size * 0.2, size * 1.05);
    fg.addColorStop(0, 'rgba(251, 246, 238, 0.85)');
    fg.addColorStop(0.42, color);
    fg.addColorStop(1, 'rgba(27, 22, 36, 0.35)');
    ctx.fillStyle = fg;
    ctx.globalAlpha = alpha * 0.82;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.08);
    ctx.bezierCurveTo(size * 0.38, -size * 0.92, size * 1.38, -size * 0.88, size * 1.18, -size * 0.05);
    ctx.bezierCurveTo(size * 1.02, size * 0.32, size * 0.36, size * 0.26, 0, size * 0.08);
    ctx.fill();

    // Hindwing
    ctx.globalAlpha = alpha * 0.72;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.06);
    ctx.bezierCurveTo(size * 0.55, size * 0.14, size * 0.86, size * 0.62, size * 0.52, size * 0.88);
    ctx.bezierCurveTo(size * 0.22, size * 0.94, size * 0.04, size * 0.52, 0, size * 0.18);
    ctx.fill();

    // Delicate veins
    ctx.strokeStyle = 'rgba(251, 246, 238, 0.36)';
    ctx.lineWidth = Math.max(0.5, size * 0.055);
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(size * 0.55, -size * 0.45, size * 0.98, -size * 0.32);
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(size * 0.48, -size * 0.08, size * 0.86, size * 0.06);
    ctx.moveTo(0, 0.1); ctx.quadraticCurveTo(size * 0.32, size * 0.42, size * 0.44, size * 0.72);
    ctx.stroke();

    ctx.restore();
  };
  drawWingPair(-1);
  drawWingPair(1);

  // Body & curved antennae
  ctx.fillStyle = '#34211c';
  ctx.beginPath();
  ctx.ellipse(0, size * 0.08, size * 0.11, size * 0.46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 163, 89, 0.72)';
  ctx.lineWidth = Math.max(0.7, size * 0.06);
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
  // Fine gold twine string
  ctx.strokeStyle = 'rgba(212, 163, 89, 0.52)';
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

  // Matte-satin radial balloon shading (natural, soft gloss)
  const bg = ctx.createRadialGradient(
    b.x - b.rx * 0.34, b.y - b.ry * 0.34, b.rx * 0.12,
    b.x + b.rx * 0.08, b.y + b.ry * 0.1, b.ry * 1.18
  );
  bg.addColorStop(0, b.pal.hi);
  bg.addColorStop(0.5, b.pal.main);
  bg.addColorStop(1, b.pal.rim);

  ctx.globalAlpha = 0.86;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(b.x, b.y + b.ry);
  ctx.bezierCurveTo(b.x - b.rx * 1.12, b.y + b.ry * 0.45, b.x - b.rx * 1.08, b.y - b.ry * 0.96, b.x, b.y - b.ry);
  ctx.bezierCurveTo(b.x + b.rx * 1.08, b.y - b.ry * 0.96, b.x + b.rx * 1.12, b.y + b.ry * 0.45, b.x, b.y + b.ry);
  ctx.fill();

  // Soft diffused window highlight
  ctx.globalAlpha = 0.36;
  ctx.fillStyle = '#fbf6ee';
  ctx.beginPath();
  ctx.ellipse(b.x - b.rx * 0.34, b.y - b.ry * 0.36, b.rx * 0.17, b.ry * 0.28, -0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSkyLantern(ctx, l, fontFamily) {
  ctx.save();
  ctx.translate(l.x, l.y);
  ctx.scale(l.scale, l.scale);

  // Soft candlelit paper glow
  const lg = ctx.createRadialGradient(0, 2, 3, 0, 2, 42);
  lg.addColorStop(0, 'rgba(251, 224, 152, 0.78)');
  lg.addColorStop(0.45, 'rgba(212, 148, 74, 0.26)');
  lg.addColorStop(1, 'rgba(212, 148, 74, 0)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.arc(0, 2, 42, 0, Math.PI * 2);
  ctx.fill();

  // Tapered rice-paper lantern body
  const pg = ctx.createLinearGradient(0, -18, 0, 14);
  pg.addColorStop(0, '#c87e41');
  pg.addColorStop(0.55, '#e8b366');
  pg.addColorStop(1, '#fff3cf');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(-10, -17);
  ctx.quadraticCurveTo(0, -21, 10, -17);
  ctx.lineTo(14, 11);
  ctx.quadraticCurveTo(0, 16, -14, 11);
  ctx.closePath();
  ctx.fill();

  // Bamboo ribs
  ctx.strokeStyle = 'rgba(116, 66, 26, 0.28)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, -19); ctx.lineTo(0, 14);
  ctx.moveTo(-12, -3); ctx.quadraticCurveTo(0, 1, 12, -3);
  ctx.stroke();

  if (l.text) {
    ctx.font = `500 13px ${fontFamily}`;
    ctx.fillStyle = 'rgba(251, 246, 238, 0.94)';
    ctx.textAlign = 'center';
    ctx.fillText(l.text.slice(0, 32), 0, -26);
  }
  ctx.restore();
}

export function wrapCanvasText(ctx, text, cx, startY, maxWidth, lineHeight, maxLines = 4) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return startY;
  const lines = [];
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
        break;
      }
    }
  }
  lines.push(cur);
  let y = startY;
  for (const line of lines) {
    ctx.fillText(line, cx, y);
    y += lineHeight;
  }
  return y;
}
