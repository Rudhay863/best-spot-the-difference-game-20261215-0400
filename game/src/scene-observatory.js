// Scene 3 — The Observatory Garden at midnight. Ten differences, the
// subtlest set: a flipped moon, a missing star, an owl blinking.
import { hash, rr, circle, ellipse, poly, line, text, star4, lantern, plant } from './draw-helpers.js';

export const observatory = {
  id: 'observatory',
  title: 'The Observatory Garden',
  subtitle: 'Postcard three — midnight, and the stars are out',
  time: 190,
  hints: 3,
  diffs: [
    { x: 502, y: 72, r: 42, label: 'the moon flipped over' },
    { x: 122, y: 88, r: 40, label: 'a constellation star is missing' },
    { x: 332, y: 82, r: 42, label: 'the ringed planet lost its ring' },
    { x: 294, y: 188, r: 44, label: 'the telescope lens changed colour' },
    { x: 148, y: 316, r: 38, label: 'a round window went dark' },
    { x: 472, y: 214, r: 40, label: 'the owl closed its eyes' },
    { x: 92, y: 438, r: 42, label: 'the founding year changed' },
    { x: 392, y: 468, r: 40, label: 'the toadstool lost its spots' },
    { x: 296, y: 472, r: 40, label: 'the watering can changed colour' },
    { x: 522, y: 398, r: 38, label: 'a fence picket is missing' },
  ],
  draw(ctx, W, H, twin, t) {
    const sky = ctx.createLinearGradient(0, 0, 0, 420);
    sky.addColorStop(0, '#14283e');
    sky.addColorStop(0.65, '#1d3d4a');
    sky.addColorStop(1, '#26504e');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

    // Milky way band of faint stars, then bright field stars (deterministic).
    for (let i = 0; i < 130; i++) {
      const u = hash(i * 3);
      const x = u * W + (hash(i * 7) - 0.5) * 70;
      const y = 300 - u * 300 + (hash(i * 11) - 0.5) * 90;
      if (y < 4 || y > 330) continue;
      circle(ctx, x, y, 0.8 + hash(i) * 1.3, `rgba(230,240,255,${0.16 + hash(i * 5) * 0.3})`);
    }
    for (let i = 0; i < 90; i++) {
      const x = hash(i * 13 + 40) * W, y = hash(i * 17 + 9) * 320;
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.3 + i * 1.7));
      circle(ctx, x, y, 1 + hash(i * 2) * 1.6, `rgba(255,246,220,${tw})`);
    }
    star4(ctx, 66, 190, 8, 'rgba(255,240,200,0.9)');
    star4(ctx, 420, 150, 7, 'rgba(255,240,200,0.8)');
    star4(ctx, 556, 196, 6, 'rgba(255,240,200,0.75)');

    // Constellation "the Kite". Difference 2: its tail star is missing.
    const kite = [[84, 66], [122, 88], [158, 62], [146, 112], [108, 124]];
    ctx.beginPath();
    kite.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.strokeStyle = 'rgba(180,220,235,0.5)'; ctx.lineWidth = 1.8; ctx.stroke();
    line(ctx, 108, 124, 122, 88, 'rgba(180,220,235,0.5)', 1.8);
    kite.forEach(([x, y], i) => {
      if (twin && i === 1) return;
      star4(ctx, x, y, 9, '#ffe9b0');
      circle(ctx, x, y, 2.6, '#fff6e0');
    });

    // Ringed planet. Difference 3: ring present vs gone.
    if (!twin) {
      ctx.beginPath();
      ctx.ellipse(332, 82, 44, 13, -0.32, 0, Math.PI * 2);
      ctx.strokeStyle = '#e9c98a'; ctx.lineWidth = 6; ctx.stroke();
    }
    circle(ctx, 332, 82, 21, '#d99a52');
    ctx.save();
    ctx.beginPath(); ctx.arc(332, 82, 21, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#c4503c'; ctx.fillRect(308, 74, 48, 7);
    ctx.fillStyle = '#eab26a'; ctx.fillRect(308, 88, 48, 6);
    ctx.restore();
    if (!twin) { // front arc of the ring, over the planet
      ctx.beginPath();
      ctx.ellipse(332, 82, 44, 13, -0.32, Math.PI * 0.08, Math.PI * 0.92);
      ctx.strokeStyle = '#f2d9a0'; ctx.lineWidth = 6; ctx.stroke();
    }
    circle(ctx, 392, 118, 7, '#9fc6c2'); // little moonlet
    circle(ctx, 390, 116, 2, '#7fa8a4');

    // Crescent moon. Difference 1: it flips in the twin.
    const mx = 502, my = 72;
    const mg = ctx.createRadialGradient(mx, my, 8, mx, my, 74);
    mg.addColorStop(0, 'rgba(255,240,200,0.4)');
    mg.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 74, 0, Math.PI * 2); ctx.fill();
    circle(ctx, mx, my, 34, '#f7ead0');
    circle(ctx, mx + (twin ? -15 : 15), my - 7, 29, '#182f42');
    circle(ctx, mx + (twin ? 16 : -16), my + 12, 4.5, 'rgba(200,180,150,0.55)');
    circle(ctx, mx + (twin ? 22 : -22), my - 4, 3.2, 'rgba(200,180,150,0.55)');

    // A slow comet, identical in both.
    const cx = 210 + Math.sin(t * 0.11) * 26, cy = 128 + Math.cos(t * 0.09) * 8;
    const tail = ctx.createLinearGradient(cx, cy, cx - 86, cy - 34);
    tail.addColorStop(0, 'rgba(190,235,235,0.85)');
    tail.addColorStop(1, 'rgba(190,235,235,0)');
    poly(ctx, [[cx, cy - 4], [cx - 88, cy - 38], [cx - 78, cy - 16], [cx, cy + 5]], tail);
    circle(ctx, cx, cy, 5.5, '#eafcff');

    // Hills and the observatory.
    poly(ctx, [[0, 392], [120, 338], [300, 372], [470, 340], [590, 378], [590, 470], [0, 470]], '#1c4038');
    poly(ctx, [[0, 430], [200, 398], [420, 424], [590, 404], [590, 540], [0, 540]], '#17352e');

    // Observatory tower with dome and slit.
    ctx.fillStyle = '#d8cdb4'; ctx.fillRect(96, 286, 150, 158);
    ctx.fillStyle = '#c4b694'; ctx.fillRect(96, 286, 150, 12);
    for (let i = 0; i < 7; i++) line(ctx, 96, 312 + i * 19, 246, 312 + i * 19, 'rgba(120,104,78,0.35)', 2);
    ctx.beginPath(); ctx.arc(171, 288, 82, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#3d6b6e'; ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(171, 288, 82, Math.PI, 0); ctx.closePath(); ctx.clip();
    for (let i = 0; i < 6; i++) { // dome ribs
      ctx.beginPath();
      ctx.ellipse(171, 288, 14 + i * 14, 82, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = 'rgba(16,40,44,0.4)'; ctx.lineWidth = 2.4; ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,240,200,0.14)';
    ctx.beginPath(); ctx.ellipse(138, 246, 34, 52, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Dome slit, open toward the telescope.
    poly(ctx, [[196, 288], [212, 214], [238, 222], [230, 288]], '#101f2c');
    circle(ctx, 171, 200, 6, '#e9a13b');
    line(ctx, 171, 206, 171, 214, '#e9a13b', 3);

    // Telescope poking from the slit. Difference 4: lens colour.
    ctx.save();
    ctx.translate(224, 238); ctx.rotate(-0.62);
    rr(ctx, -14, -13, 96, 26, 9);
    ctx.fillStyle = '#b97c3a'; ctx.fill();
    ctx.fillStyle = '#8a5a28'; ctx.fillRect(18, -13, 9, 26); ctx.fillRect(52, -13, 9, 26);
    rr(ctx, 78, -16, 20, 32, 6);
    ctx.fillStyle = '#33414a'; ctx.fill();
    ellipse(ctx, 97, 0, 5, 13, twin ? '#7fd4c9' : '#ffd968');
    rr(ctx, -30, -6, 18, 12, 4);
    ctx.fillStyle = '#33414a'; ctx.fill();
    ctx.restore();
    line(ctx, 214, 252, 196, 288, '#33414a', 5);
    line(ctx, 214, 252, 234, 288, '#33414a', 5);

    // Round windows. Difference 5: the left one dark in the twin.
    roundWindow(ctx, 148, 316, 17, twin ? '#33505a' : '#ffd968');
    roundWindow(ctx, 200, 316, 17, '#ffd968');
    roundWindow(ctx, 174, 366, 14, '#ffe3a0');
    // Arched door with lanterns.
    ctx.beginPath();
    ctx.moveTo(152, 444); ctx.lineTo(152, 402);
    ctx.arc(171, 402, 19, Math.PI, 0);
    ctx.lineTo(190, 444); ctx.closePath();
    ctx.fillStyle = '#5d3d28'; ctx.fill();
    line(ctx, 171, 384, 171, 444, '#3d2817', 3);
    circle(ctx, 182, 420, 3.2, '#e9a13b');
    lantern(ctx, 132, 404, 0.95, '#ffd968', t, 3);
    lantern(ctx, 212, 404, 0.95, '#ffd968', t, 4);
    // Side annex with a lit square window.
    ctx.fillStyle = '#cbbd9e'; ctx.fillRect(246, 352, 74, 92);
    poly(ctx, [[240, 354], [283, 326], [326, 354]], '#33414a');
    ctx.fillStyle = '#ffd968'; ctx.fillRect(264, 372, 34, 40);
    ctx.strokeStyle = '#5d4630'; ctx.lineWidth = 3.5; ctx.strokeRect(264, 372, 34, 40);
    line(ctx, 281, 372, 281, 412, '#5d4630', 3);
    line(ctx, 264, 392, 298, 392, '#5d4630', 3);

    // Old tree with the owl. Difference 6: eyes open vs shut.
    ctx.strokeStyle = '#3d2c20'; ctx.lineCap = 'round';
    ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(492, 452); ctx.quadraticCurveTo(484, 380, 470, 318); ctx.stroke();
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(478, 356); ctx.quadraticCurveTo(438, 316, 404, 306); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(474, 330); ctx.quadraticCurveTo(516, 296, 548, 292); ctx.stroke();
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(470, 318); ctx.quadraticCurveTo(452, 272, 428, 252); ctx.stroke();
    for (let i = 0; i < 26; i++) { // canopy blobs
      const a = hash(i * 3) * Math.PI * 2, rad = 26 + hash(i * 7) * 66;
      const x = 478 + Math.cos(a) * rad * 1.25, y = 252 + Math.sin(a) * rad * 0.72;
      circle(ctx, x, y, 20 + hash(i) * 17, i % 3 ? '#1f4a3c' : '#2a5d47');
    }
    for (let i = 0; i < 12; i++) { // canopy highlights
      const a = hash(i * 5 + 2) * Math.PI * 2, rad = 20 + hash(i * 9) * 58;
      circle(ctx, 478 + Math.cos(a) * rad * 1.2, 246 + Math.sin(a) * rad * 0.66, 9 + hash(i) * 8, 'rgba(90,160,120,0.5)');
    }
    owl(ctx, 472, 214, twin);

    // Fence along the back of the garden. Difference 10: a picket missing.
    for (let i = 0; i < 9; i++) {
      const x = 356 + i * 27;
      if (twin && i === 6) continue;
      ctx.fillStyle = '#6e5638';
      poly(ctx, [[x, 388], [x + 7, 376], [x + 14, 388], [x + 14, 424], [x, 424]], '#6e5638');
    }
    ctx.fillStyle = '#5d4630';
    ctx.fillRect(352, 394, 240, 6); ctx.fillRect(352, 412, 240, 6);

    // Garden foreground: path, beds, pond.
    ctx.fillStyle = '#14302a'; ctx.fillRect(0, 444, W, 96);
    for (let i = 0; i < 7; i++) { // stepping stones from the door
      ellipse(ctx, 176 + i * 8 + (i % 2) * 14, 458 + i * 12, 24 - i, 7.5, '#8a97a0');
      ellipse(ctx, 176 + i * 8 + (i % 2) * 14, 456 + i * 12, 19 - i, 5.5, '#a7b4ba');
    }
    plant(ctx, 52, 500, 1.15, '#2a6b4f', '#1f4a3c', '#e88ca0');
    plant(ctx, 116, 516, 0.95, '#35755a', '#26543f', '#f2c14e');
    plant(ctx, 348, 512, 1.05, '#2a6b4f', '#1f4a3c', '#e88ca0');
    plant(ctx, 556, 508, 1.1, '#35755a', '#26543f', null);
    plant(ctx, 470, 524, 0.85, '#2a6b4f', '#1f4a3c', '#f2c14e');
    // Pond with lily pads and a frog.
    ellipse(ctx, 472, 486, 74, 24, '#1d4a52');
    ellipse(ctx, 472, 483, 66, 20, '#26606a');
    for (let i = 0; i < 4; i++) {
      const x = 430 + hash(i * 7) * 84, y = 476 + hash(i * 3) * 16;
      ctx.beginPath(); ctx.arc(x, y, 10 + hash(i) * 5, 0.4, Math.PI * 1.85);
      ctx.lineTo(x, y); ctx.closePath();
      ctx.fillStyle = '#35755a'; ctx.fill();
    }
    circle(ctx, 498, 472, 5, '#e88ca0'); circle(ctx, 498, 472, 2.2, '#f2c14e');
    frog(ctx, 446, 478);
    ellipse(ctx, 520, 490, 20, 4, 'rgba(255,240,200,0.35)');

    // Sign. Difference 7: EST. 1897 becomes 1891.
    ctx.fillStyle = '#5d4630'; ctx.fillRect(88, 452, 8, 48);
    rr(ctx, 26, 416, 132, 44, 7);
    ctx.fillStyle = '#f0e4c8'; ctx.fill();
    ctx.strokeStyle = '#33414a'; ctx.lineWidth = 3.5; ctx.stroke();
    text(ctx, 'OBSERVATORY', 92, 432, '700 13.5px Georgia, serif', '#33414a');
    text(ctx, twin ? 'est. 1891' : 'est. 1897', 92, 449, 'italic 13.5px Georgia, serif', '#8a6242');

    // Watering can. Difference 9: colour.
    wateringCan(ctx, 296, 474, twin ? '#c4503c' : '#2e7f7a');
    // Toadstools. Difference 8: spots present vs gone.
    toadstool(ctx, 392, 482, 1.25, !twin);
    toadstool(ctx, 424, 494, 0.8, true);
    toadstool(ctx, 366, 498, 0.65, true);

    // Bench, telescope-on-tripod decoy, fireflies.
    ctx.fillStyle = '#6e5638';
    ctx.fillRect(238, 496, 64, 7); ctx.fillRect(238, 482, 64, 6);
    ctx.fillRect(244, 488, 6, 26); ctx.fillRect(290, 488, 6, 26);
    for (let i = 0; i < 22; i++) {
      const x = 30 + hash(i * 7) * 530 + Math.sin(t * 0.9 + i * 2.3) * 9;
      const y = 400 + hash(i * 11) * 116 + Math.cos(t * 1.1 + i * 1.9) * 7;
      const glow = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.6 + i * 2.7));
      circle(ctx, x, y, 5.5, `rgba(255,224,130,${0.16 * glow})`);
      circle(ctx, x, y, 2, `rgba(255,236,170,${glow})`);
    }
    lantern(ctx, 338, 446, 0.9, '#ffd968', t, 5);
    ctx.fillStyle = '#3d2c20'; ctx.fillRect(335, 456, 6, 40);
  },
};

function roundWindow(ctx, x, y, r, glass) {
  circle(ctx, x, y, r + 4, '#f4ead8');
  circle(ctx, x, y, r, glass);
  line(ctx, x - r, y, x + r, y, '#f4ead8', 3);
  line(ctx, x, y - r, x, y + r, '#f4ead8', 3);
}

function owl(ctx, x, y, eyesShut) {
  ellipse(ctx, x, y + 14, 17, 21, '#8a6242');
  ellipse(ctx, x, y + 19, 11, 15, '#d9c39a');
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(x, y + 12 + i * 8, 8 - i, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = '#a87c50'; ctx.lineWidth = 2; ctx.stroke();
  }
  circle(ctx, x, y - 6, 15, '#9c7147');
  poly(ctx, [[x - 13, y - 16], [x - 10, y - 27], [x - 3, y - 18]], '#8a6242');
  poly(ctx, [[x + 13, y - 16], [x + 10, y - 27], [x + 3, y - 18]], '#8a6242');
  circle(ctx, x - 6.5, y - 7, 6.4, '#f4ead8');
  circle(ctx, x + 6.5, y - 7, 6.4, '#f4ead8');
  if (eyesShut) {
    ctx.beginPath(); ctx.arc(x - 6.5, y - 9, 4.6, Math.PI * 0.1, Math.PI * 0.9);
    ctx.strokeStyle = '#33414a'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 6.5, y - 9, 4.6, Math.PI * 0.1, Math.PI * 0.9);
    ctx.strokeStyle = '#33414a'; ctx.lineWidth = 2.4; ctx.stroke();
  } else {
    circle(ctx, x - 6.5, y - 7, 3.4, '#22303a');
    circle(ctx, x + 6.5, y - 7, 3.4, '#22303a');
    circle(ctx, x - 5.4, y - 8.4, 1.2, '#fff');
    circle(ctx, x + 7.6, y - 8.4, 1.2, '#fff');
  }
  poly(ctx, [[x - 3.4, y], [x + 3.4, y], [x, y + 5]], '#e9a13b');
  ellipse(ctx, x - 16, y + 12, 6, 14, '#7a5236', 0.35);
  ellipse(ctx, x + 16, y + 12, 6, 14, '#7a5236', -0.35);
  line(ctx, x - 12, y + 36, x + 12, y + 36, '#3d2c20', 5);
}

function frog(ctx, x, y) {
  ellipse(ctx, x, y, 13, 9, '#4a9b5a');
  circle(ctx, x - 7, y - 8, 5, '#4a9b5a');
  circle(ctx, x + 7, y - 8, 5, '#4a9b5a');
  circle(ctx, x - 7, y - 9, 2.8, '#f4ead8');
  circle(ctx, x + 7, y - 9, 2.8, '#f4ead8');
  circle(ctx, x - 7, y - 9, 1.5, '#22303a');
  circle(ctx, x + 7, y - 9, 1.5, '#22303a');
  ctx.beginPath(); ctx.arc(x, y - 2, 7, Math.PI * 0.2, Math.PI * 0.8);
  ctx.strokeStyle = '#2a6b3c'; ctx.lineWidth = 2; ctx.stroke();
}

function wateringCan(ctx, x, y, color) {
  rr(ctx, x - 20, y - 16, 40, 32, 7);
  ctx.fillStyle = color; ctx.fill();
  ctx.beginPath(); ctx.arc(x + 2, y - 18, 15, Math.PI, 0);
  ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.stroke();
  poly(ctx, [[x - 18, y - 6], [x - 44, y - 24], [x - 38, y - 30], [x - 14, y - 14]], color);
  ellipse(ctx, x - 42, y - 28, 8, 5, color, -0.7);
  ctx.beginPath(); ctx.arc(x + 24, y, 12, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.stroke();
  circle(ctx, x, y, 7, 'rgba(255,255,255,0.35)');
}

function toadstool(ctx, x, y, s, spots) {
  poly(ctx, [[x - 7 * s, y], [x - 5 * s, y - 20 * s], [x + 5 * s, y - 20 * s], [x + 7 * s, y]], '#f0e4c8');
  ctx.beginPath(); ctx.arc(x, y - 18 * s, 19 * s, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#c4503c'; ctx.fill();
  if (spots) {
    for (const [dx, dy, r] of [[-10, -28, 3.6], [2, -34, 4.4], [11, -25, 3], [-2, -23, 2.6]]) {
      circle(ctx, x + dx * s, y + dy * s, r * s, '#f7ead0');
    }
  }
}
