import { getLocale, formatDigits } from './messages.js';
import { PRESETS } from './presets.js';

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawTulipSilhouette(ctx, cx, baseY, h, color, tilt = 0) {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.rotate(tilt);

  // Delicate curved stem
  ctx.strokeStyle = 'rgba(130, 175, 148, 0.55)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(8, -h * 0.45, 0, -h * 0.78);
  ctx.stroke();

  // Leaves
  ctx.fillStyle = 'rgba(84, 134, 108, 0.45)';
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.14);
  ctx.quadraticCurveTo(-34, -h * 0.36, -24, -h * 0.62);
  ctx.quadraticCurveTo(-6, -h * 0.40, 0, -h * 0.14);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -h * 0.18);
  ctx.quadraticCurveTo(32, -h * 0.38, 22, -h * 0.58);
  ctx.quadraticCurveTo(8, -h * 0.36, 0, -h * 0.18);
  ctx.fill();

  // Open tulip blossom
  const by = -h * 0.78;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, by + 6);
  ctx.bezierCurveTo(-28, by - 4, -26, by - 52, -8, by - 64);
  ctx.quadraticCurveTo(0, by - 46, 0, by - 68);
  ctx.quadraticCurveTo(0, by - 46, 8, by - 64);
  ctx.bezierCurveTo(26, by - 52, 28, by - 4, 0, by + 6);
  ctx.fill();

  // Subtle gold inner rim highlight
  ctx.strokeStyle = 'rgba(255, 240, 200, 0.42)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
}

/**
 * Render a 1080x1440 trilingual midnight keepsake card tuned to the active atmosphere preset.
 */
export function renderKeepsakeCard({
  lang = 'ar',
  wishText = '',
  discoveredCount = 0,
  totalSecrets = 6,
  presetId = 'orangery'
} = {}) {
  const loc = getLocale(lang);
  const k = loc.keepsake;
  const preset = PRESETS[presetId] || PRESETS.orangery;
  const W = 1080;
  const H = 1440;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  // 1. Rich nocturnal sky gradient from active preset
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0.0, preset.skyZenith || '#12111D');
  sky.addColorStop(0.48, preset.skyMid || '#241F32');
  sky.addColorStop(0.84, preset.skyHorizon || '#382B3A');
  sky.addColorStop(1.0, '#100E18');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Subtle warm atmospheric glow behind moon
  const moonX = W * 0.5;
  const moonY = 278;
  const moonR = 92;
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.5, moonX, moonY, 310);
  halo.addColorStop(0.0, 'rgba(255, 242, 210, 0.34)');
  halo.addColorStop(0.45, 'rgba(244, 211, 140, 0.12)');
  halo.addColorStop(1.0, 'rgba(244, 211, 140, 0.0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, 620);

  // 2. Deterministic starry dust
  for (let i = 0; i < 130; i++) {
    const sx = ((i * 197 + 47) % (W - 90)) + 45;
    const sy = ((i * 293 + 61) % 920) + 45;
    const sr = 1.0 + (i % 4) * 0.65;
    const alpha = 0.24 + ((i * 17) % 60) / 100;
    ctx.fillStyle = i % 7 === 0 ? `rgba(246, 214, 146, ${alpha})` : `rgba(255, 248, 236, ${alpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Delicate golden constellation arcs flanking the Moon
  const constellations = [
    [[148, 214], [218, 248], [268, 212], [292, 286], [202, 326]],
    [[790, 224], [848, 198], [912, 242], [872, 314], [812, 296]]
  ];
  ctx.save();
  ctx.strokeStyle = 'rgba(244, 211, 140, 0.42)';
  ctx.lineWidth = 1.8;
  constellations.forEach((pts) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    pts.forEach(([x, y]) => {
      ctx.fillStyle = '#FFF5DD';
      ctx.beginPath();
      ctx.arc(x, y, 4.2, 0, Math.PI * 2);
      ctx.fill();
    });
  });
  ctx.restore();

  // 4. Cratered Luminous Full Moon
  ctx.save();
  const mGrad = ctx.createRadialGradient(moonX - 24, moonY - 26, 12, moonX, moonY, moonR);
  mGrad.addColorStop(0.0, '#FFFDF5');
  mGrad.addColorStop(0.68, preset.moonCore || '#F5E7C8');
  mGrad.addColorStop(1.0, '#D7BE92');
  ctx.fillStyle = mGrad;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
  ctx.fill();
  // Soft subtle maria shading
  ctx.fillStyle = 'rgba(155, 134, 108, 0.16)';
  [[moonX - 22, moonY - 12, 22], [moonX + 24, moonY + 14, 18], [moonX - 8, moonY + 26, 14], [moonX + 12, moonY - 28, 11]].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // 5. Fine astrolabe ring & double ornate border frame
  ctx.strokeStyle = 'rgba(244, 211, 140, 0.22)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 152, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(244, 211, 140, 0.44)';
  ctx.lineWidth = 2.4;
  drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 34);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(244, 211, 140, 0.20)';
  ctx.lineWidth = 1.2;
  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 26);
  ctx.stroke();

  // 6. Typography setup
  const isEn = lang === 'en';
  const displayFont = isEn
    ? '"Cormorant Garamond", Georgia, serif'
    : 'Amiri, "Noto Naskh Arabic", Georgia, serif';
  const bodyFont = isEn
    ? '"Plus Jakarta Sans", system-ui, sans-serif'
    : 'Vazirmatn, "Noto Sans Arabic", system-ui, sans-serif';

  ctx.direction = loc.dir;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Date seal pill
  ctx.fillStyle = 'rgba(244, 211, 140, 0.14)';
  ctx.strokeStyle = 'rgba(244, 211, 140, 0.48)';
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, W / 2 - 140, 444, 280, 52, 26);
  ctx.fill();
  ctx.stroke();
  ctx.font = `600 24px ${bodyFont}`;
  ctx.fillStyle = '#F6DDA2';
  ctx.fillText(k.dateSeal, W / 2, 471);

  // Grand Name
  ctx.save();
  ctx.shadowColor = 'rgba(244, 211, 140, 0.40)';
  ctx.shadowBlur = 32;
  ctx.font = `700 ${isEn ? 116 : 122}px ${displayFont}`;
  ctx.fillStyle = '#FFF8EC';
  ctx.fillText(k.name, W / 2, 594);
  ctx.restore();

  // Subtitle heading
  ctx.font = `600 ${isEn ? 36 : 38}px ${displayFont}`;
  ctx.fillStyle = 'rgba(255, 234, 198, 0.94)';
  ctx.fillText(k.heading, W / 2, 686);

  // Frosted Glass Blessing & Wish Card
  const cardX = 110, cardY = 748, cardW = W - 220, cardH = 342;
  ctx.fillStyle = 'rgba(18, 18, 30, 0.62)';
  ctx.strokeStyle = 'rgba(244, 211, 140, 0.32)';
  ctx.lineWidth = 1.8;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fill();
  ctx.stroke();

  ctx.font = `400 ${isEn ? 28 : 30}px ${bodyFont}`;
  ctx.fillStyle = 'rgba(252, 245, 234, 0.92)';
  const blessingLines = wrapCanvasText(ctx, k.blessing, cardW - 96);
  let yCur = cardY + 74;
  blessingLines.slice(0, 3).forEach((ln) => {
    ctx.fillText(ln, W / 2, yCur);
    yCur += 46;
  });

  // Hairline divider
  ctx.strokeStyle = 'rgba(244, 211, 140, 0.30)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 120, cardY + 196);
  ctx.lineTo(W / 2 + 120, cardY + 196);
  ctx.stroke();

  // User Wish
  const finalWish = (wishText || '').trim() || loc.defaultWish;
  ctx.font = `600 22px ${bodyFont}`;
  ctx.fillStyle = 'rgba(244, 211, 140, 0.88)';
  ctx.fillText(k.wishLabel, W / 2, cardY + 232);

  ctx.font = `500 ${isEn ? 28 : 30}px ${displayFont}`;
  ctx.fillStyle = '#FFF6E6';
  const wishLines = wrapCanvasText(ctx, finalWish, cardW - 90);
  wishLines.slice(0, 2).forEach((ln, idx) => {
    ctx.fillText(ln, W / 2, cardY + 276 + idx * 38);
  });

  // Discovery badge
  const discTxt = `${formatDigits(discoveredCount, lang)} / ${formatDigits(totalSecrets, lang)}  •  ${k.footer}`;
  ctx.font = `500 21px ${bodyFont}`;
  ctx.fillStyle = 'rgba(244, 211, 140, 0.78)';
  ctx.fillText(discTxt, W / 2, 1146);

  // 7. Delicate Tulip Bouquet Row along bottom edge
  const tulipCols = preset.tulips || ['#F0A8B8', '#F6DEC6', '#D47284', '#E6B66E', '#C9A8D8'];
  [
    [160, 1405, 190, -0.22],
    [255, 1412, 224, -0.10],
    [360, 1418, 178, -0.05],
    [540, 1420, 232, 0.00],
    [720, 1418, 178, 0.05],
    [825, 1412, 224, 0.10],
    [920, 1405, 190, 0.22]
  ].forEach(([tx, ty, th, tilt], idx) => {
    drawTulipSilhouette(ctx, tx, ty, th, tulipCols[idx % tulipCols.length], tilt);
  });

  return c;
}

export async function downloadKeepsakeCard(opts = {}) {
  if (document.fonts?.ready) {
    try { await document.fonts.ready; } catch {}
  }
  const canvas = renderKeepsakeCard(opts);
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = 'naba-1-1-2027.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
  return dataUrl;
}
