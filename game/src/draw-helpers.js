// Small canvas drawing primitives shared by every scene.
// All decorative "randomness" is a deterministic hash of an index, so the
// original and its twin always render identical decoration.

export function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

export function text(ctx, str, x, y, font, fill, align = 'center') {
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 22], [24, -7, 17], [48, 0, 20], [24, 6, 19]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  }
  rr(ctx, x - 20 * s, y - 2 * s, 92 * s, 18 * s, 9 * s);
  ctx.fill();
}

export function gull(ctx, x, y, s, stroke, flap = 0) {
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y + flap * s);
  ctx.quadraticCurveTo(x - 5 * s, y - 7 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 7 * s, x + 13 * s, y + flap * s);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function star4(ctx, x, y, r, fill) {
  poly(ctx, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
    [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], fill);
}

export function cat(ctx, x, y, s, body, dark) {
  // Sitting cat, side profile: haunch, chest, head, ears, curled tail.
  ellipse(ctx, x, y, 17 * s, 13 * s, body);
  ellipse(ctx, x + 11 * s, y - 12 * s, 10 * s, 13 * s, body);
  circle(ctx, x + 15 * s, y - 27 * s, 9.5 * s, body);
  poly(ctx, [[x + 8 * s, y - 33 * s], [x + 10 * s, y - 42 * s], [x + 15 * s, y - 35 * s]], body);
  poly(ctx, [[x + 17 * s, y - 35 * s], [x + 22 * s, y - 42 * s], [x + 24 * s, y - 32 * s]], body);
  ctx.beginPath();
  ctx.arc(x - 14 * s, y + 4 * s, 12 * s, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = body; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, x + 19 * s, y - 28 * s, 1.6 * s, dark);
  line(ctx, x + 22 * s, y - 23 * s, x + 30 * s, y - 24 * s, dark, 1.1 * s);
  line(ctx, x + 22 * s, y - 21 * s, x + 29 * s, y - 19 * s, dark, 1.1 * s);
}

export function lantern(ctx, x, y, s, glow, t, seed) {
  const flicker = 0.82 + 0.18 * Math.sin(t * 7 + seed * 13);
  const g = ctx.createRadialGradient(x, y, 2, x, y, 34 * s);
  g.addColorStop(0, `rgba(255,196,92,${0.5 * flicker})`);
  g.addColorStop(1, 'rgba(255,196,92,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, 34 * s, 0, Math.PI * 2); ctx.fill();
  rr(ctx, x - 7 * s, y - 11 * s, 14 * s, 22 * s, 4 * s);
  ctx.fillStyle = glow; ctx.fill();
  ctx.strokeStyle = 'rgba(38,32,24,0.85)'; ctx.lineWidth = 2 * s; ctx.stroke();
  line(ctx, x - 7 * s, y - 3 * s, x + 7 * s, y - 3 * s, 'rgba(38,32,24,0.6)', 1.6 * s);
  line(ctx, x - 7 * s, y + 5 * s, x + 7 * s, y + 5 * s, 'rgba(38,32,24,0.6)', 1.6 * s);
  line(ctx, x, y - 11 * s, x, y - 18 * s, 'rgba(38,32,24,0.85)', 2 * s);
}

export function crate(ctx, x, y, w, h, wood, edge) {
  ctx.fillStyle = wood; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = edge; ctx.lineWidth = 2.5;
  ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  line(ctx, x, y, x + w, y + h, edge, 2);
  line(ctx, x + w, y, x, y + h, edge, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, edge, 1.6);
}

export function barrel(ctx, x, y, w, h, wood, band) {
  ctx.beginPath();
  ctx.moveTo(x + 3, y);
  ctx.quadraticCurveTo(x - 4, y + h / 2, x + 3, y + h);
  ctx.lineTo(x + w - 3, y + h);
  ctx.quadraticCurveTo(x + w + 4, y + h / 2, x + w - 3, y);
  ctx.closePath();
  ctx.fillStyle = wood; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = band;
  ctx.fillRect(x - 5, y + h * 0.16, w + 10, 5);
  ctx.fillRect(x - 5, y + h * 0.78, w + 10, 5);
  ctx.restore();
  ellipse(ctx, x + w / 2, y + 2, w / 2 - 3, 5, band);
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, skip = -1, flipIndex = -1) {
  const n = 9;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(40,34,28,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < n; i++) {
    if (i === skip) continue;
    const u = (i + 0.5) / n;
    const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * (x1 + x2) / 2 + u * u * x2;
    const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
    const col = i === flipIndex ? colors[(i + 2) % colors.length] : colors[i % colors.length];
    poly(ctx, [[px - 11, py], [px + 11, py], [px, py + 24]], col);
  }
}

export function windowLit(ctx, x, y, w, h, frame, glass) {
  ctx.fillStyle = frame; ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
  ctx.fillStyle = glass; ctx.fillRect(x, y, w, h);
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 3);
}

export function plant(ctx, x, y, s, leaf, leafDark, flower) {
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.38;
    const len = (26 + hash(x + i * 7) * 16) * s;
    const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5 - 6 * s, y + Math.sin(a) * len * 0.6, ex, ey);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + 6 * s, y + Math.sin(a) * len * 0.6, x, y);
    ctx.fillStyle = i % 2 ? leaf : leafDark;
    ctx.fill();
  }
  if (flower) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 7 * s, y - 34 * s + Math.sin(a) * 7 * s, 6 * s, flower);
    }
    circle(ctx, x, y - 34 * s, 5 * s, '#f2c14e');
  }
}
