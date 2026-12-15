// Scene 1 — Dusk at Gullwing Harbour. Eight differences, drawn from one
// function: `twin` flips exactly the details listed in `diffs`.
import { hash, rr, circle, ellipse, poly, line, text, cloud, gull, cat, lantern, crate, barrel, bunting, windowLit } from './draw-helpers.js';

export const harbour = {
  id: 'harbour',
  title: 'Dusk at Gullwing Harbour',
  subtitle: 'Postcard one — the boats are coming in',
  time: 150,
  hints: 3,
  diffs: [
    { x: 118, y: 74, r: 40, label: 'a gull has flown off' },
    { x: 512, y: 128, r: 42, label: 'the lighthouse lamp is dark' },
    { x: 172, y: 318, r: 52, label: 'the red sail turned teal' },
    { x: 352, y: 252, r: 38, label: 'the pennant changed colour' },
    { x: 392, y: 408, r: 40, label: 'the buoy lost its white band' },
    { x: 84, y: 452, r: 44, label: 'the pier number changed' },
    { x: 448, y: 428, r: 46, label: 'the harbour cat is gone' },
    { x: 276, y: 424, r: 42, label: 'a hut window went dark' },
  ],
  draw(ctx, W, H, twin, t) {
    // Sky: peach melting into dusty teal.
    const sky = ctx.createLinearGradient(0, 0, 0, 330);
    sky.addColorStop(0, '#7fb3a8');
    sky.addColorStop(0.45, '#e8c39a');
    sky.addColorStop(0.8, '#f2a56b');
    sky.addColorStop(1, '#e8845c');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 340);

    // Low sun with a halo, half behind the headland.
    const halo = ctx.createRadialGradient(300, 292, 10, 300, 292, 150);
    halo.addColorStop(0, 'rgba(255,214,140,0.85)');
    halo.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = halo; ctx.fillRect(140, 130, 320, 220);
    circle(ctx, 300, 292, 46, '#ffd98c');
    circle(ctx, 300, 292, 38, '#ffe9b0');

    cloud(ctx, 40, 58, 1.05, 'rgba(255,240,220,0.9)');
    cloud(ctx, 350, 44, 0.8, 'rgba(255,240,220,0.75)');
    cloud(ctx, 180, 118, 0.62, 'rgba(255,226,196,0.8)');
    cloud(ctx, 452, 196, 0.55, 'rgba(255,226,196,0.65)');

    // Gulls. Difference 1: the lead gull of the left flock is missing in the twin.
    const flap = Math.sin(t * 2.2) * 2;
    if (!twin) gull(ctx, 118, 74, 1.25, '#33555c', flap);
    gull(ctx, 158, 96, 0.95, '#33555c', -flap);
    gull(ctx, 84, 108, 0.8, '#40666e', flap * 0.6);
    gull(ctx, 412, 84, 1.0, '#33555c', -flap);
    gull(ctx, 448, 106, 0.75, '#40666e', flap);
    gull(ctx, 262, 60, 0.7, '#40666e', -flap * 0.5);

    // Far headland and near hill.
    poly(ctx, [[0, 300], [90, 252], [190, 282], [270, 306], [270, 340], [0, 340]], '#5d7d74');
    poly(ctx, [[430, 340], [470, 268], [540, 240], [590, 262], [590, 340]], '#4a6b63');
    for (let i = 0; i < 14; i++) { // pine silhouettes on the hill
      const x = 452 + hash(i * 3) * 128, y = 258 + hash(i * 7) * 52, s = 0.7 + hash(i) * 0.7;
      poly(ctx, [[x, y - 20 * s], [x - 8 * s, y], [x + 8 * s, y]], '#38544c');
      poly(ctx, [[x, y - 30 * s], [x - 6 * s, y - 12 * s], [x + 6 * s, y - 12 * s]], '#38544c');
    }

    // Lighthouse on the point. Difference 2: lamp lit vs dark.
    const lx = 512;
    poly(ctx, [[lx - 26, 300], [lx - 16, 150], [lx + 16, 150], [lx + 26, 300]], '#f4ead8');
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lx - 26, 300); ctx.lineTo(lx - 16, 150); ctx.lineTo(lx + 16, 150); ctx.lineTo(lx + 26, 300);
    ctx.closePath(); ctx.clip();
    ctx.fillStyle = '#c4503c';
    ctx.fillRect(lx - 28, 186, 56, 30);
    ctx.fillRect(lx - 28, 244, 56, 30);
    ctx.restore();
    ctx.fillStyle = '#33414a'; ctx.fillRect(lx - 20, 138, 40, 8);
    if (!twin) {
      const beam = ctx.createLinearGradient(lx, 128, lx - 190, 96);
      beam.addColorStop(0, 'rgba(255,226,150,0.55)');
      beam.addColorStop(1, 'rgba(255,226,150,0)');
      poly(ctx, [[lx - 8, 118], [lx - 196, 84], [lx - 196, 140], [lx - 8, 138]], beam);
      const lg = ctx.createRadialGradient(lx, 128, 2, lx, 128, 40);
      lg.addColorStop(0, 'rgba(255,230,160,0.95)');
      lg.addColorStop(1, 'rgba(255,230,160,0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, 128, 40, 0, Math.PI * 2); ctx.fill();
    }
    rr(ctx, lx - 13, 112, 26, 28, 3);
    ctx.fillStyle = twin ? '#5a6a72' : '#ffd968'; ctx.fill();
    ctx.strokeStyle = '#33414a'; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, lx, 112, lx, 140, '#33414a', 2.5);
    poly(ctx, [[lx - 18, 112], [lx, 88], [lx + 18, 112]], '#33414a');
    circle(ctx, lx, 86, 4, '#c4503c');
    windowLit(ctx, lx - 6, 216, 12, 16, '#33414a', '#ffd968');

    // Sea.
    const sea = ctx.createLinearGradient(0, 330, 0, 470);
    sea.addColorStop(0, '#3e7d7a');
    sea.addColorStop(1, '#2b5f63');
    ctx.fillStyle = sea; ctx.fillRect(0, 330, W, 140);
    // Sun path glitter.
    for (let i = 0; i < 46; i++) {
      const y = 338 + hash(i * 11) * 118;
      const spread = 26 + (y - 330) * 0.55;
      const x = 300 + (hash(i * 5) - 0.5) * 2 * spread + Math.sin(t * 1.6 + i) * 3;
      line(ctx, x - 9 - hash(i) * 12, y, x + 9 + hash(i * 2) * 12, y, 'rgba(255,205,120,0.55)', 2.4);
    }
    for (let i = 0; i < 30; i++) { // wave dashes elsewhere
      const x = hash(i * 13) * W, y = 340 + hash(i * 17) * 118;
      if (Math.abs(x - 300) < 90) continue;
      line(ctx, x, y, x + 16 + hash(i) * 14, y, 'rgba(220,242,238,0.35)', 2);
    }

    // Boats. Difference 3: left boat's sail colour. Difference 4: pennant.
    boat(ctx, 172, 368, 1.12, twin ? '#2e7f7a' : '#c4503c', '#f4ead8', '#7a4a2e', t, 1);
    boat(ctx, 338, 344, 0.92, '#f4ead8', '#e9a13b', '#5d3d28', t, 2, twin ? '#2e7f7a' : '#e9a13b');
    boat(ctx, 462, 386, 0.78, '#e9a13b', '#f4ead8', '#6b4630', t, 3);

    // Buoy. Difference 5: white band present vs gone.
    const bob = Math.sin(t * 1.8) * 3;
    ellipse(ctx, 392, 424 + bob, 30, 7, 'rgba(20,50,52,0.35)');
    poly(ctx, [[374, 424 + bob], [410, 424 + bob], [402, 392 + bob], [382, 392 + bob]], '#c4503c');
    if (!twin) { ctx.fillStyle = '#f4ead8'; ctx.fillRect(379, 404 + bob, 26, 9); }
    circle(ctx, 392, 388 + bob, 6, '#33414a');
    line(ctx, 392, 392 + bob, 392, 388 + bob, '#33414a', 4);

    // Dock foreground.
    ctx.fillStyle = '#8a6242'; ctx.fillRect(0, 462, W, 78);
    for (let i = 0; i < 9; i++) line(ctx, 0, 472 + i * 8, W, 472 + i * 8, 'rgba(70,45,26,0.45)', 2);
    for (let i = 0; i < 12; i++) line(ctx, i * 52 + 10, 462, i * 52 + 10, 540, 'rgba(70,45,26,0.35)', 2);
    ctx.fillStyle = '#6e4c30'; ctx.fillRect(0, 456, W, 10);
    for (const px of [36, 196, 356, 516]) { // mooring posts with rope
      ctx.fillStyle = '#5d3d28'; rr(ctx, px, 436, 14, 40, 4); ctx.fill();
      ellipse(ctx, px + 7, 438, 8, 4, '#7a5236');
    }
    ctx.beginPath();
    ctx.moveTo(43, 446); ctx.quadraticCurveTo(118, 466, 203, 446);
    ctx.quadraticCurveTo(278, 466, 363, 446); ctx.quadraticCurveTo(438, 466, 523, 446);
    ctx.strokeStyle = '#d9c39a'; ctx.lineWidth = 3.5; ctx.stroke();

    // Fisherman's hut. Difference 8: one window dark in the twin.
    ctx.fillStyle = '#41686b'; ctx.fillRect(206, 398, 86, 62);
    poly(ctx, [[198, 400], [249, 366], [300, 400]], '#33414a');
    ctx.fillStyle = '#2e4a4d'; ctx.fillRect(238, 420, 22, 40);
    circle(ctx, 255, 441, 2.6, '#e9a13b');
    windowLit(ctx, 216, 414, 16, 20, '#f4ead8', '#ffd968');
    windowLit(ctx, 268, 414, 16, 20, '#f4ead8', twin ? '#3d565e' : '#ffd968');
    bunting(ctx, 206, 402, 292, 402, 16, ['#c4503c', '#e9a13b', '#2e7f7a', '#f4ead8']);

    // Pier sign. Difference 6: PIER 7 becomes PIER 9.
    ctx.fillStyle = '#5d3d28'; ctx.fillRect(78, 466, 9, 52);
    rr(ctx, 34, 424, 102, 46, 7);
    ctx.fillStyle = '#f4ead8'; ctx.fill();
    ctx.strokeStyle = '#33414a'; ctx.lineWidth = 3.5; ctx.stroke();
    text(ctx, twin ? 'PIER 9' : 'PIER 7', 85, 441, '700 27px Georgia, serif', '#33414a');
    text(ctx, 'fresh fish daily', 85, 460, 'italic 12.5px Georgia, serif', '#8a6242');

    // Crates, barrels, lanterns — and the cat. Difference 7: cat present vs gone.
    crate(ctx, 404, 478, 54, 44, '#a87c50', '#6e4c30');
    crate(ctx, 416, 440, 46, 40, '#b98a5c', '#6e4c30');
    crate(ctx, 462, 486, 48, 38, '#9c7147', '#6e4c30');
    barrel(ctx, 520, 472, 40, 52, '#8a6242', '#4a3423');
    barrel(ctx, 150, 484, 36, 44, '#966e48', '#4a3423');
    // Fish spilling from the top crate.
    for (let i = 0; i < 3; i++) {
      const fx = 428 + i * 13, fy = 436 - (i % 2) * 4;
      ellipse(ctx, fx, fy, 11, 5, '#b9d2d4', -0.4);
      poly(ctx, [[fx - 10, fy], [fx - 17, fy - 6], [fx - 17, fy + 5]], '#8fb4b8');
      circle(ctx, fx + 6, fy - 1, 1.6, '#33414a');
    }
    if (!twin) cat(ctx, 448, 430, 1.05, '#d98a4a', '#33414a');
    lantern(ctx, 330, 452, 1, '#ffd968', t, 1);
    lantern(ctx, 560, 448, 0.9, '#ffd968', t, 2);
    ctx.fillStyle = '#5d3d28'; ctx.fillRect(327, 462, 6, 60); ctx.fillRect(557, 458, 6, 64);
  },
};

function boat(ctx, x, y, s, sailMain, sailStripe, hull, t, seed, pennantColor = null) {
  const bob = Math.sin(t * 1.4 + seed * 2.1) * 2.5;
  const yy = y + bob;
  ellipse(ctx, x, yy + 26 * s, 58 * s, 8 * s, 'rgba(20,50,52,0.35)');
  // Mast and sails.
  line(ctx, x, yy - 96 * s, x, yy + 8 * s, '#4a3423', 4.5 * s);
  poly(ctx, [[x + 4 * s, yy - 92 * s], [x + 4 * s, yy - 8 * s], [x + 52 * s, yy - 8 * s]], sailMain);
  poly(ctx, [[x - 4 * s, yy - 84 * s], [x - 4 * s, yy - 8 * s], [x - 40 * s, yy - 8 * s]], sailStripe);
  // Sail seam stripes.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 4 * s, yy - 92 * s); ctx.lineTo(x + 4 * s, yy - 8 * s); ctx.lineTo(x + 52 * s, yy - 8 * s);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  for (let i = 0; i < 3; i++) ctx.fillRect(x, yy - 70 * s + i * 24 * s, 60 * s, 8 * s);
  ctx.restore();
  if (pennantColor) {
    const wave = Math.sin(t * 3 + seed) * 3;
    poly(ctx, [[x, yy - 96 * s], [x + 30 * s, yy - 88 * s + wave], [x, yy - 79 * s]], pennantColor);
  } else {
    poly(ctx, [[x, yy - 96 * s], [x + 22 * s, yy - 90 * s], [x, yy - 83 * s]], '#33414a');
  }
  // Hull with a painted stripe and portholes.
  poly(ctx, [[x - 56 * s, yy], [x + 58 * s, yy], [x + 42 * s, yy + 24 * s], [x - 38 * s, yy + 24 * s]], hull);
  ctx.fillStyle = '#f4ead8'; ctx.fillRect(x - 54 * s, yy + 2 * s, 110 * s, 5 * s);
  for (let i = 0; i < 3; i++) circle(ctx, x - 26 * s + i * 26 * s, yy + 15 * s, 4.5 * s, '#ffd968');
  // A fisher silhouette in the stern.
  circle(ctx, x - 34 * s, yy - 16 * s, 7 * s, '#33414a');
  poly(ctx, [[x - 42 * s, yy], [x - 38 * s, yy - 12 * s], [x - 29 * s, yy - 12 * s], [x - 26 * s, yy]], '#c4503c');
  poly(ctx, [[x - 43 * s, yy - 20 * s], [x - 25 * s, yy - 20 * s], [x - 34 * s, yy - 27 * s]], '#e9a13b');
}
