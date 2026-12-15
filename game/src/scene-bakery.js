// Scene 2 — Morning on Mabel's Street. Nine differences, smaller than the
// harbour's: a clock hand, one awning stripe, a missing loaf.
import { hash, rr, circle, ellipse, poly, line, text, cloud, gull, cat, bunting, windowLit, plant } from './draw-helpers.js';

export const bakery = {
  id: 'bakery',
  title: "Morning on Mabel's Street",
  subtitle: 'Postcard two — the first loaves are out',
  time: 170,
  hints: 3,
  diffs: [
    { x: 118, y: 66, r: 38, label: 'a bunting flag is missing' },
    { x: 302, y: 104, r: 40, label: 'the clock tells another time' },
    { x: 82, y: 188, r: 42, label: 'the curtains changed colour' },
    { x: 158, y: 262, r: 40, label: 'the pretzel sign became a baguette' },
    { x: 246, y: 268, r: 40, label: 'one awning stripe changed' },
    { x: 338, y: 356, r: 42, label: 'a loaf is missing from the shelf' },
    { x: 404, y: 372, r: 36, label: 'the door number changed' },
    { x: 456, y: 440, r: 42, label: "the cat's bow changed colour" },
    { x: 522, y: 420, r: 42, label: 'the bicycle flowers changed colour' },
  ],
  draw(ctx, W, H, twin, t) {
    const sky = ctx.createLinearGradient(0, 0, 0, 300);
    sky.addColorStop(0, '#a8d3d8');
    sky.addColorStop(0.7, '#e9e3c8');
    sky.addColorStop(1, '#f4dfba');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    circle(ctx, 536, 56, 30, '#ffd98c');
    circle(ctx, 536, 56, 23, '#ffe9b0');
    cloud(ctx, 30, 40, 0.75, 'rgba(255,252,244,0.9)');
    cloud(ctx, 400, 30, 0.6, 'rgba(255,252,244,0.8)');
    gull(ctx, 210, 52, 0.8, '#4a6b72', Math.sin(t * 2) * 2);
    gull(ctx, 244, 70, 0.6, '#5d7d84', -Math.sin(t * 2) * 2);

    // Bunting across the street. Difference 1: one flag missing in the twin.
    bunting(ctx, 8, 44, 250, 84, 34, ['#c4503c', '#e9a13b', '#2e7f7a', '#f4ead8'], twin ? 3 : -1);
    bunting(ctx, 340, 84, 582, 40, 34, ['#2e7f7a', '#f4ead8', '#c4503c', '#e9a13b']);

    // Left house — sage green, steep roof.
    ctx.fillStyle = '#7d9b76'; ctx.fillRect(0, 150, 176, 318);
    poly(ctx, [[-8, 154], [88, 84], [184, 154]], '#5d4a3a');
    for (let i = 0; i < 5; i++) line(ctx, 6 + i * 4, 146 - i * 13, 170 - i * 4, 146 - i * 13, 'rgba(0,0,0,0.18)', 3);
    ctx.fillStyle = '#8a6242'; ctx.fillRect(128, 92, 22, 44); // chimney
    smoke(ctx, 139, 84, t, 1);
    // Difference 3: curtain colour.
    curtainedWindow(ctx, 52, 168, 60, 76, twin ? '#2e7f7a' : '#c4503c');
    curtainedWindow(ctx, 52, 282, 60, 76, '#e9a13b');
    shutterWindow(ctx, 126, 196, 40, 56);
    ctx.fillStyle = '#4a5d43'; ctx.fillRect(118, 372, 46, 96);
    circle(ctx, 156, 420, 3.4, '#e9a13b');
    windowLit(ctx, 128, 386, 26, 34, '#f4ead8', '#ffe3a0');
    plant(ctx, 30, 466, 0.9, '#4a7d4f', '#38603e', '#c4503c');
    plant(ctx, 96, 470, 0.75, '#5d8f5a', '#42684a', '#e9a13b');

    // Centre bakery — cream, big sign, clock, awning, display window.
    ctx.fillStyle = '#f0dfC0'; ctx.fillRect(176, 132, 244, 336);
    ctx.fillStyle = '#e6d2ac'; ctx.fillRect(176, 132, 244, 14);
    poly(ctx, [[168, 136], [298, 78], [428, 136]], '#a8503c');
    for (let i = 0; i < 4; i++) line(ctx, 190 + i * 6, 128 - i * 13, 406 - i * 6, 128 - i * 13, 'rgba(0,0,0,0.16)', 3);
    ctx.fillStyle = '#8a6242'; ctx.fillRect(368, 84, 22, 40);
    smoke(ctx, 379, 76, t, 2);
    // Sign board.
    rr(ctx, 196, 146, 204, 44, 8);
    ctx.fillStyle = '#33414a'; ctx.fill();
    ctx.strokeStyle = '#e9a13b'; ctx.lineWidth = 2.5; ctx.stroke();
    text(ctx, "MABEL'S BAKERY", 298, 162, '700 24px Georgia, serif', '#f4ead8');
    text(ctx, 'baked at dawn since 1962', 298, 180, 'italic 12px Georgia, serif', '#e9c98a');
    // Difference 2: clock hands.
    circle(ctx, 302, 104, 27, '#f4ead8');
    ctx.beginPath(); ctx.arc(302, 104, 27, 0, Math.PI * 2);
    ctx.strokeStyle = '#33414a'; ctx.lineWidth = 4; ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(ctx, 302 + Math.cos(a) * 21, 104 + Math.sin(a) * 21, 302 + Math.cos(a) * 24, 104 + Math.sin(a) * 24, '#33414a', 2);
    }
    const hourA = twin ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 1.15; // ~5:00 vs ~2:10
    const minA = twin ? -Math.PI / 2 + 0.2 : -Math.PI / 2 + 1.05;
    line(ctx, 302, 104, 302 + Math.cos(hourA) * 13, 104 + Math.sin(hourA) * 13, '#33414a', 4);
    line(ctx, 302, 104, 302 + Math.cos(minA) * 19, 104 + Math.sin(minA) * 19, '#c4503c', 3);
    circle(ctx, 302, 104, 3, '#33414a');
    curtainedWindow(ctx, 204, 202, 44, 54, '#2e7f7a');
    curtainedWindow(ctx, 352, 202, 44, 54, '#c4503c');

    // Awning. Difference 5: one stripe changes colour.
    const awnY = 292, awnH = 44;
    for (let i = 0; i < 8; i++) {
      const x = 192 + i * 27;
      let col = i % 2 ? '#f4ead8' : '#c4503c';
      if (twin && i === 2) col = '#e9a13b';
      poly(ctx, [[x, awnY - 34], [x + 27, awnY - 34], [x + 30, awnY], [x - 3, awnY]], col);
      ctx.beginPath(); ctx.ellipse(x + 13.5, awnY, 13.5, 6.5, 0, 0, Math.PI); ctx.fillStyle = col; ctx.fill();
    }
    line(ctx, 188, awnY - 36, 412, awnY - 36, '#8a6242', 4);

    // Display window with shelves of bread. Difference 6: a loaf missing.
    ctx.fillStyle = '#5d4630'; ctx.fillRect(196, 306, 164, 140);
    const glass = ctx.createLinearGradient(196, 306, 360, 446);
    glass.addColorStop(0, '#ffe9c4'); glass.addColorStop(1, '#f2cd96');
    ctx.fillStyle = glass; ctx.fillRect(204, 314, 148, 124);
    for (const shelfY of [356, 398, 436]) {
      ctx.fillStyle = '#8a6242'; ctx.fillRect(204, shelfY, 148, 6);
    }
    loaf(ctx, 232, 344, 1); loaf(ctx, 272, 344, 1.1); loaf(ctx, 314, 344, 0.95);
    loaf(ctx, 230, 386, 1.05);
    if (!twin) loaf(ctx, 276, 386, 1);
    loaf(ctx, 322, 386, 1.1);
    // Bottom shelf: croissants and a cake stand.
    for (let i = 0; i < 3; i++) croissant(ctx, 228 + i * 34, 426, 1);
    cakeStand(ctx, 330, 424);
    // Glass shine.
    poly(ctx, [[214, 438], [262, 314], [288, 314], [240, 438]], 'rgba(255,255,255,0.20)');
    line(ctx, 278, 314, 278, 438, '#5d4630', 5);

    // Bakery door. Difference 7: number 12 becomes 21.
    ctx.fillStyle = '#2e7f7a'; rr(ctx, 372, 318, 44, 128, 6); ctx.fill();
    windowLit(ctx, 380, 330, 28, 44, '#f4ead8', '#ffe3a0');
    circle(ctx, 394, 392, 13, '#f4ead8');
    text(ctx, twin ? '21' : '12', 394, 393, '700 17px Georgia, serif', '#33414a');
    circle(ctx, 408, 404, 3.4, '#e9a13b');
    // Chalkboard menu on the pavement.
    poly(ctx, [[368, 446], [414, 446], [420, 492], [362, 492]], '#33414a');
    ctx.strokeStyle = '#8a6242'; ctx.lineWidth = 4; ctx.stroke();
    text(ctx, 'today', 391, 458, 'italic 13px Georgia, serif', '#f4ead8');
    text(ctx, 'sourdough 4', 391, 474, '11px Georgia, serif', '#d9e4e0');
    text(ctx, 'rye · plum tart', 391, 487, '11px Georgia, serif', '#d9e4e0');

    // Hanging sign. Difference 4: pretzel vs baguette.
    line(ctx, 176, 222, 138, 222, '#33414a', 4);
    line(ctx, 146, 222, 146, 238, '#33414a', 2.5);
    line(ctx, 168, 222, 168, 238, '#33414a', 2.5);
    circle(ctx, 157, 264, 27, '#f4ead8');
    ctx.beginPath(); ctx.arc(157, 264, 27, 0, Math.PI * 2);
    ctx.strokeStyle = '#a8503c'; ctx.lineWidth = 4; ctx.stroke();
    if (!twin) pretzel(ctx, 157, 264, 1);
    else baguette(ctx, 157, 264, 1);

    // Right house — brick, shutters, window boxes.
    ctx.fillStyle = '#b4705a'; ctx.fillRect(420, 164, 170, 304);
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 6; col++) {
        const bx = 424 + col * 28 + (row % 2) * 14, by = 172 + row * 18;
        if (bx > 578) continue;
        ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(bx, by, 24, 3);
      }
    }
    poly(ctx, [[412, 168], [505, 108], [598, 168]], '#4a3a34');
    shutterWindow(ctx, 444, 196, 44, 62);
    shutterWindow(ctx, 522, 196, 44, 62);
    windowBox(ctx, 444, 262, 44);
    windowBox(ctx, 522, 262, 44);
    shutterWindow(ctx, 452, 300, 40, 56);
    ctx.fillStyle = '#5d3d4a'; rr(ctx, 528, 348, 46, 118, 6); ctx.fill();
    windowLit(ctx, 538, 362, 26, 40, '#f4ead8', '#ffe3a0');
    circle(ctx, 538, 420, 3.4, '#e9a13b');
    // Step with the cat. Difference 8: bow colour.
    ctx.fillStyle = '#9a8d7d'; ctx.fillRect(440, 462, 96, 12);
    ctx.fillStyle = '#857768'; ctx.fillRect(448, 474, 80, 10);
    plant(ctx, 432, 468, 0.8, '#4a7d4f', '#38603e', '#e9a13b');

    // Street: cobbles, kerb, puddle.
    ctx.fillStyle = '#c9b896'; ctx.fillRect(0, 468, W, 72);
    ctx.fillStyle = '#b3a180'; ctx.fillRect(0, 468, W, 8);
    for (let i = 0; i < 60; i++) {
      const x = hash(i * 3) * W, y = 486 + hash(i * 7) * 48;
      ellipse(ctx, x, y, 15 + hash(i) * 10, 5.5, i % 2 ? 'rgba(120,104,78,0.35)' : 'rgba(255,248,230,0.35)');
    }
    ellipse(ctx, 120, 512, 52, 10, 'rgba(140,190,196,0.55)');
    ellipse(ctx, 106, 510, 26, 5, 'rgba(255,255,255,0.5)');

    // Lamppost and bicycle. Difference 9: basket flower colour.
    ctx.fillStyle = '#33414a'; ctx.fillRect(548, 300, 6, 172);
    poly(ctx, [[536, 302], [566, 302], [558, 272], [544, 272]], '#ffd968');
    ctx.strokeStyle = '#33414a'; ctx.lineWidth = 3; ctx.stroke();
    circle(ctx, 551, 266, 5, '#33414a');
    bicycle(ctx, 516, 452, twin ? '#e9a13b' : '#c4503c');
    // The step cat, drawn last so the bicycle never hides her.
    cat(ctx, 452, 448, 1.0, '#e8e0d0', '#33414a');
    const bow = twin ? '#2e7f7a' : '#c4503c';
    poly(ctx, [[462, 422], [474, 415], [474, 429]], bow);
    poly(ctx, [[462, 422], [450, 415], [450, 429]], bow);
    circle(ctx, 462, 422, 3.4, bow);

    // Bread crates by the bakery door.
    ctx.fillStyle = '#a87c50'; ctx.fillRect(196, 452, 52, 34);
    ctx.strokeStyle = '#6e4c30'; ctx.lineWidth = 2.5; ctx.strokeRect(197.5, 453.5, 49, 31);
    baguette(ctx, 214, 448, 0.8, -0.5); baguette(ctx, 232, 448, 0.8, -0.25);
    plant(ctx, 262, 484, 0.7, '#5d8f5a', '#42684a', '#c4503c');
  },
};

function smoke(ctx, x, y, t, seed) {
  for (let i = 0; i < 4; i++) {
    const u = ((t * 0.14 + i * 0.25 + seed * 0.37) % 1);
    circle(ctx, x + Math.sin(u * 5 + seed) * 7 + u * 16, y - u * 44, 5 + u * 11, `rgba(255,252,246,${0.55 * (1 - u)})`);
  }
}

function curtainedWindow(ctx, x, y, w, h, curtain) {
  ctx.fillStyle = '#f4ead8'; ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
  ctx.fillStyle = '#cfe4e2'; ctx.fillRect(x, y, w, h);
  poly(ctx, [[x, y], [x + w * 0.34, y], [x + w * 0.2, y + h], [x, y + h]], curtain);
  poly(ctx, [[x + w, y], [x + w * 0.66, y], [x + w * 0.8, y + h], [x + w, y + h]], curtain);
  ctx.fillStyle = curtain; ctx.fillRect(x, y, w, 9);
  line(ctx, x + w / 2, y, x + w / 2, y + h, '#f4ead8', 3.5);
  ctx.fillStyle = '#8a6242'; ctx.fillRect(x - 6, y + h + 4, w + 12, 6);
}

function shutterWindow(ctx, x, y, w, h) {
  ctx.fillStyle = '#38603e'; ctx.fillRect(x - 16, y, 14, h); ctx.fillRect(x + w + 2, y, 14, h);
  for (let i = 0; i < 6; i++) {
    line(ctx, x - 14, y + 6 + i * (h / 6), x - 4, y + 6 + i * (h / 6), 'rgba(0,0,0,0.25)', 2);
    line(ctx, x + w + 4, y + 6 + i * (h / 6), x + w + 14, y + 6 + i * (h / 6), 'rgba(0,0,0,0.25)', 2);
  }
  windowLit(ctx, x, y, w, h, '#f4ead8', '#ffe3a0');
}

function windowBox(ctx, x, y, w) {
  ctx.fillStyle = '#6e4c30'; ctx.fillRect(x - 2, y, w + 4, 12);
  for (let i = 0; i < 5; i++) {
    const fx = x + 4 + i * (w / 4.4);
    circle(ctx, fx, y - 4, 7, '#4a7d4f');
    circle(ctx, fx + 2, y - 9, 4.2, i % 2 ? '#e9a13b' : '#c4503c');
  }
}

function loaf(ctx, x, y, s) {
  ellipse(ctx, x, y, 19 * s, 12 * s, '#d99a52');
  ellipse(ctx, x, y - 3 * s, 17 * s, 10 * s, '#eab26a');
  for (let i = -1; i <= 1; i++) {
    line(ctx, x + i * 10 * s - 4 * s, y - 10 * s, x + i * 10 * s + 4 * s, y - 4 * s, '#b97c3a', 2.4 * s);
  }
}

function croissant(ctx, x, y, s) {
  ctx.beginPath();
  ctx.arc(x, y, 13 * s, Math.PI * 0.15, Math.PI * 0.95);
  ctx.strokeStyle = '#d99a52'; ctx.lineWidth = 9 * s; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 13 * s, Math.PI * 0.35, Math.PI * 0.75);
  ctx.strokeStyle = '#b97c3a'; ctx.lineWidth = 2.4 * s; ctx.stroke();
}

function cakeStand(ctx, x, y) {
  line(ctx, x, y + 8, x, y + 18, '#8a97a0', 4);
  ellipse(ctx, x, y + 19, 20, 4, '#8a97a0');
  ellipse(ctx, x, y + 7, 24, 5, '#d9e4e0');
  rr(ctx, x - 17, y - 12, 34, 19, 4); ctx.fillStyle = '#f4ead8'; ctx.fill();
  ctx.fillStyle = '#c4503c'; ctx.fillRect(x - 17, y - 12, 34, 7);
  for (let i = 0; i < 3; i++) circle(ctx, x - 10 + i * 10, y - 15, 4.4, '#a83232');
}

function pretzel(ctx, x, y, s) {
  ctx.strokeStyle = '#b97c3a'; ctx.lineWidth = 6.5 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x - 8 * s, y - 5 * s, 8.5 * s, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 8 * s, y - 5 * s, 8.5 * s, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y + 12 * s);
  ctx.quadraticCurveTo(x, y - 8 * s, x + 13 * s, y + 12 * s);
  ctx.stroke();
  for (const [dx, dy] of [[-9, -12], [7, -14], [0, 2], [-13, 4], [12, 5]]) {
    circle(ctx, x + dx * s, y + dy * s, 1.5 * s, '#fff6e0');
  }
}

function baguette(ctx, x, y, s, rot = -0.7) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  rr(ctx, -6 * s, -22 * s, 12 * s, 44 * s, 6 * s);
  ctx.fillStyle = '#e0a55c'; ctx.fill();
  for (let i = 0; i < 3; i++) {
    line(ctx, -4 * s, (-13 + i * 12) * s, 4 * s, (-8 + i * 12) * s, '#b97c3a', 2.4 * s);
  }
  ctx.restore();
}

function bicycle(ctx, x, y, flower) {
  const ink = '#33414a';
  for (const wx of [x - 34, x + 34]) {
    ctx.beginPath(); ctx.arc(wx, y, 24, 0, Math.PI * 2);
    ctx.strokeStyle = ink; ctx.lineWidth = 3.5; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      line(ctx, wx, y, wx + Math.cos(a) * 23, y + Math.sin(a) * 23, 'rgba(51,65,74,0.45)', 1.6);
    }
    circle(ctx, wx, y, 3.4, ink);
  }
  line(ctx, x - 34, y, x - 6, y - 30, '#a8503c', 4);
  line(ctx, x - 6, y - 30, x + 26, y - 32, '#a8503c', 4);
  line(ctx, x + 26, y - 32, x + 34, y, '#a8503c', 4);
  line(ctx, x - 6, y - 30, x + 2, y - 2, '#a8503c', 4);
  line(ctx, x + 2, y - 2, x + 34, y, '#a8503c', 3.4);
  line(ctx, x - 34, y, x + 2, y - 2, '#a8503c', 3.4);
  line(ctx, x - 14, y - 38, x + 2, y - 38, ink, 5); // saddle
  line(ctx, x + 26, y - 32, x + 30, y - 44, ink, 3.6);
  ctx.beginPath(); ctx.arc(x + 34, y - 45, 8, Math.PI * 0.9, Math.PI * 2.1);
  ctx.strokeStyle = ink; ctx.lineWidth = 3.4; ctx.stroke();
  // Basket with flowers on the handlebars.
  poly(ctx, [[x + 22, y - 40], [x + 52, y - 40], [x + 47, y - 18], [x + 27, y - 18]], '#a87c50');
  for (let i = 0; i < 3; i++) line(ctx, x + 27 + i * 8, y - 39, x + 30 + i * 7, y - 19, '#6e4c30', 2);
  for (let i = 0; i < 5; i++) {
    const fx = x + 26 + i * 6, fy = y - 44 - (i % 2) * 5;
    circle(ctx, fx, fy + 4, 5.5, '#4a7d4f');
    circle(ctx, fx, fy, 4.4, flower);
    circle(ctx, fx, fy, 1.7, '#f4ead8');
  }
}
