// Everything around the pictures: masthead, the big counter, timer bar,
// progress pips, buttons, markers and overlays. One palette, paper and ink.
import { rr, circle, line, text, star4 } from './draw-helpers.js';
import { PANEL_W, PANEL_H } from './differences.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANELS = [
  { x: 24, y: 146, w: PANEL_W, h: PANEL_H, label: 'the original' },
  { x: 666, y: 146, w: PANEL_W, h: PANEL_H, label: 'the twin' },
];

export const BUTTONS = {
  hint: { x: 452, y: 712, w: 128, h: 46 },
  pause: { x: 592, y: 712, w: 104, h: 46 },
  restart: { x: 708, y: 712, w: 118, h: 46 },
  sound: { x: 838, y: 712, w: 104, h: 46 },
};
export const TABS = [0, 1, 2].map((i) => ({ x: 980 + i * 94, y: 92, w: 86, h: 34 }));
export const OVERLAY_BUTTON = { x: 490, y: 556, w: 300, h: 58 };
export const OVERLAY_BUTTON_2 = { x: 490, y: 626, w: 300, h: 46 };

const INK = '#26313d';
const PAPER = '#f3e9d2';
const CORAL = '#c4503c';
const TEAL = '#2e7f7a';
const MUSTARD = '#e9a13b';
const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '"Avenir Next", "Segoe UI", system-ui, sans-serif';

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function drawBackdrop(ctx) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = 'rgba(120,96,64,0.10)';
  for (let x = 14; x < VIEW_W; x += 28) {
    for (let y = 12; y < VIEW_H; y += 28) {
      ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(7.5, 7.5, VIEW_W - 15, VIEW_H - 15);
}

export function drawHeader(ctx, state, scene) {
  text(ctx, 'TWINLIGHT', 28, 38, `700 41px ${SERIF}`, INK, 'left');
  text(ctx, 'spot the difference, postcard by postcard', 30, 68, `italic 16.5px ${SERIF}`, '#7a6248', 'left');

  // The counter: the one number that matters, set huge in the middle.
  const left = scene.diffs.length - state.found.size;
  rr(ctx, 492, 14, 296, 66, 33);
  ctx.fillStyle = INK; ctx.fill();
  text(ctx, String(left), 560, 49, `700 52px ${SERIF}`, '#ffd968');
  text(ctx, left === 1 ? 'difference' : 'differences', 602, 38, `600 17px ${SANS}`, PAPER, 'left');
  text(ctx, 'left to find', 602, 60, `600 17px ${SANS}`, PAPER, 'left');

  text(ctx, 'score', 1010, 30, `600 14px ${SANS}`, '#7a6248', 'right');
  text(ctx, String(state.score), 1010, 58, `700 34px ${SERIF}`, INK, 'right');
  const urgent = state.timeLeft <= 30 && state.mode === 'play';
  text(ctx, 'time', 1252, 30, `600 14px ${SANS}`, urgent ? CORAL : '#7a6248', 'right');
  text(ctx, formatTime(state.timeLeft), 1252, 58, `700 34px ${SERIF}`, urgent ? CORAL : INK, 'right');
}

export function drawSubBar(ctx, state, scene, scenes) {
  text(ctx, scene.title, 28, 104, `700 21px ${SERIF}`, INK, 'left');
  text(ctx, scene.subtitle, 28, 126, `italic 14.5px ${SERIF}`, '#7a6248', 'left');

  // Progress pips, one per difference.
  const total = scene.diffs.length;
  const startX = 640 - ((total - 1) * 34) / 2;
  for (let i = 0; i < total; i++) {
    const x = startX + i * 34;
    if (state.found.has(i)) {
      circle(ctx, x, 108, 11, TEAL);
      line(ctx, x - 5, 108, x - 1.5, 112, PAPER, 3);
      line(ctx, x - 1.5, 112, x + 5.5, 103, PAPER, 3);
    } else {
      ctx.beginPath(); ctx.arc(x, 108, 11, 0, Math.PI * 2);
      ctx.strokeStyle = '#b39b72'; ctx.lineWidth = 2.5; ctx.stroke();
      text(ctx, '?', x, 109, `700 13px ${SERIF}`, '#b39b72');
    }
  }
  if (state.streak >= 2) {
    const sx = startX + total * 34 + 6;
    text(ctx, `streak ×${state.streak}`, sx, 109, `700 15px ${SANS}`, CORAL, 'left');
  }

  // Scene tabs.
  scenes.forEach((s, i) => {
    const tab = TABS[i];
    const active = i === state.sceneIndex;
    rr(ctx, tab.x, tab.y, tab.w, tab.h, 17);
    ctx.fillStyle = active ? TEAL : 'rgba(255,252,244,0.7)';
    ctx.fill();
    ctx.strokeStyle = active ? TEAL : '#b39b72';
    ctx.lineWidth = 2; ctx.stroke();
    text(ctx, `${i + 1} · ${['Harbour', 'Bakery', 'Garden'][i]}`, tab.x + tab.w / 2, tab.y + tab.h / 2 + 1,
      `600 14.5px ${SANS}`, active ? PAPER : INK);
  });

  // Timer bar: drains left to right, turns coral and pulses under 30s.
  const frac = Math.max(0, Math.min(1, state.timeLeft / scene.time));
  rr(ctx, 24, 136, VIEW_W - 48, 7, 3.5);
  ctx.fillStyle = 'rgba(120,96,64,0.25)'; ctx.fill();
  if (frac > 0) {
    const urgent = state.timeLeft <= 30 && state.mode === 'play';
    const pulse = urgent ? 0.72 + 0.28 * Math.sin(state.now * 9) : 1;
    ctx.save();
    ctx.globalAlpha = pulse;
    rr(ctx, 24, 136, Math.max(7, (VIEW_W - 48) * frac), 7, 3.5);
    ctx.fillStyle = urgent ? CORAL : TEAL;
    ctx.fill();
    ctx.restore();
  }
}

export function drawPanelFrame(ctx, panel) {
  ctx.save();
  ctx.shadowColor = 'rgba(60,44,26,0.35)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 5;
  rr(ctx, panel.x - 5, panel.y - 5, panel.w + 10, panel.h + 10, 12);
  ctx.fillStyle = '#fffaf0';
  ctx.fill();
  ctx.restore();
  rr(ctx, panel.x - 5, panel.y - 5, panel.w + 10, panel.h + 10, 12);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
}

// Label tag tucked into the top-left corner of each picture; drawn after
// the scene so the picture never paints over it.
export function drawPanelLabel(ctx, panel) {
  const w = panel.label === 'the original' ? 112 : 82;
  rr(ctx, panel.x + 12, panel.y + 12, w, 30, 15);
  ctx.fillStyle = 'rgba(38,49,61,0.88)'; ctx.fill();
  text(ctx, panel.label, panel.x + 12 + w / 2, panel.y + 28, `600 15px ${SANS}`, PAPER);
}

export function drawMarkers(ctx, state, scene) {
  // Hint box on both panels, dashed and breathing.
  if (state.hint && state.now < state.hint.until) {
    const box = state.hint.box;
    for (const panel of PANELS) {
      ctx.save();
      ctx.setLineDash([12, 8]);
      ctx.lineDashOffset = -state.now * 26;
      ctx.strokeStyle = MUSTARD;
      ctx.lineWidth = 4.5;
      rr(ctx, panel.x + box.x, panel.y + box.y, box.w, box.h, 14);
      ctx.stroke();
      ctx.fillStyle = 'rgba(233,161,59,0.10)';
      ctx.fill();
      ctx.restore();
    }
  }

  // Found rings on both panels, popping in when first marked.
  scene.diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    const age = state.now - (state.foundAt.get(i) ?? 0);
    const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.45 : 1;
    for (const panel of PANELS) {
      const x = panel.x + d.x, y = panel.y + d.y, r = d.r * pop;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,250,240,0.92)'; ctx.lineWidth = 9; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = CORAL; ctx.lineWidth = 5; ctx.stroke();
      star4(ctx, x + r * 0.72, y - r * 0.72, 10, MUSTARD);
    }
  });

  // On time-up, the ones that got away pulse in teal.
  if (state.mode === 'timeup') {
    scene.diffs.forEach((d, i) => {
      if (state.found.has(i)) return;
      const r = d.r * (1 + 0.08 * Math.sin(state.now * 5));
      for (const panel of PANELS) {
        ctx.beginPath(); ctx.arc(panel.x + d.x, panel.y + d.y, r, 0, Math.PI * 2);
        ctx.setLineDash([8, 7]);
        ctx.strokeStyle = TEAL; ctx.lineWidth = 4.5; ctx.stroke();
        ctx.setLineDash([]);
      }
    });
  }

  // Wrong-click crosses, fading out.
  for (const mark of state.wrongMarks) {
    const age = state.now - mark.at;
    if (age > 0.9) continue;
    const panel = PANELS[mark.panel];
    const x = panel.x + mark.x, y = panel.y + mark.y;
    ctx.save();
    ctx.globalAlpha = 1 - age / 0.9;
    line(ctx, x - 15, y - 15, x + 15, y + 15, CORAL, 7);
    line(ctx, x + 15, y - 15, x - 15, y + 15, CORAL, 7);
    ctx.restore();
  }

  // Keyboard crosshair.
  if (state.crosshair.visible && state.mode === 'play') {
    const panel = PANELS[state.crosshair.panel];
    const x = panel.x + state.crosshair.x, y = panel.y + state.crosshair.y;
    ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,250,240,0.9)'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, x - 30, y, x - 12, y, INK, 3);
    line(ctx, x + 12, y, x + 30, y, INK, 3);
    line(ctx, x, y - 30, x, y - 12, INK, 3);
    line(ctx, x, y + 12, x, y + 30, INK, 3);
    circle(ctx, x, y, 2.6, CORAL);
  }

  // Spark particles from a fresh find.
  for (const p of state.particles) {
    const age = state.now - p.at;
    if (age > 0.75) continue;
    const x = p.x + p.vx * age, y = p.y + p.vy * age + 130 * age * age;
    ctx.save();
    ctx.globalAlpha = 1 - age / 0.75;
    star4(ctx, x, y, 6.5, p.color);
    ctx.restore();
  }
}

export function drawFooter(ctx, state) {
  let msgSize = 17;
  ctx.font = `italic ${msgSize}px ${SERIF}`;
  while (ctx.measureText(state.message).width > 404 && msgSize > 12.5) {
    msgSize -= 0.5;
    ctx.font = `italic ${msgSize}px ${SERIF}`;
  }
  text(ctx, state.message, 28, 722, `italic ${msgSize}px ${SERIF}`, INK, 'left');
  const bits = [];
  if (state.mistakes) bits.push(`${state.mistakes} miss${state.mistakes === 1 ? '' : 'es'}`);
  if (state.bestStreak >= 2) bits.push(`best streak ×${state.bestStreak}`);
  text(ctx, bits.join('  ·  ') || 'click either picture to mark a difference', 28, 748,
    `14.5px ${SANS}`, '#7a6248', 'left');

  drawButton(ctx, BUTTONS.hint, `Hint · ${state.hintsLeft} left`, state, state.hintsLeft > 0 && state.mode === 'play');
  drawButton(ctx, BUTTONS.pause, state.mode === 'paused' ? 'Resume' : 'Pause', state, true);
  drawButton(ctx, BUTTONS.restart, 'Restart', state, true);
  drawButton(ctx, BUTTONS.sound, state.muted ? 'Sound off' : 'Sound on', state, true);

  text(ctx, 'hover to magnify · Z loupe · H hint · P pause', 1252, 726, `13.5px ${SANS}`, '#7a6248', 'right');
  text(ctx, 'a miss costs 5 seconds', 1252, 748, `13.5px ${SANS}`, '#7a6248', 'right');
}

function drawButton(ctx, rect, label, state, enabled) {
  const hover = enabled && state.mouse.x >= rect.x && state.mouse.x <= rect.x + rect.w &&
    state.mouse.y >= rect.y && state.mouse.y <= rect.y + rect.h;
  rr(ctx, rect.x, rect.y, rect.w, rect.h, 23);
  ctx.fillStyle = !enabled ? 'rgba(179,155,114,0.35)' : hover ? INK : '#fffaf0';
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  text(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, `600 16.5px ${SANS}`,
    !enabled ? '#8a7a5e' : hover ? PAPER : INK);
}

export function drawOverlay(ctx, state, scene, isLast) {
  if (state.mode === 'play') return;
  ctx.fillStyle = state.mode === 'title' ? 'rgba(30,38,48,0.42)' : 'rgba(30,38,48,0.55)';
  ctx.fillRect(16, 16, VIEW_W - 32, VIEW_H - 32);

  const card = { x: 390, y: 172, w: 500, h: 512 };
  ctx.save();
  ctx.shadowColor = 'rgba(20,16,10,0.45)';
  ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
  rr(ctx, card.x, card.y, card.w, card.h, 20);
  ctx.fillStyle = PAPER; ctx.fill();
  ctx.restore();
  rr(ctx, card.x, card.y, card.w, card.h, 20);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  rr(ctx, card.x + 12, card.y + 12, card.w - 24, card.h - 24, 14);
  ctx.strokeStyle = '#b39b72'; ctx.lineWidth = 1.6; ctx.stroke();

  const cx = VIEW_W / 2;
  if (state.mode === 'title') {
    text(ctx, 'TWINLIGHT', cx, 268, `700 54px ${SERIF}`, INK);
    text(ctx, 'Three postcards. Each has a twin', cx, 316, `19px ${SERIF}`, '#5d4c36');
    text(ctx, 'with small lies tucked inside it.', cx, 344, `19px ${SERIF}`, '#5d4c36');
    text(ctx, 'Find every difference before the light runs out.', cx, 388, `italic 17px ${SERIF}`, TEAL);
    text(ctx, 'A miss costs 5 seconds. Hints narrow the search.', cx, 416, `15.5px ${SANS}`, '#7a6248');
    text(ctx, 'Harbour 8 · Bakery 9 · Observatory garden 10', cx, 452, `600 16px ${SANS}`, INK);
    overlayButton(ctx, OVERLAY_BUTTON, 'Start with the harbour', state, true);
    text(ctx, 'or press 1, 2, 3 to jump to a postcard', cx, 640, `14px ${SANS}`, '#7a6248');
  } else if (state.mode === 'paused') {
    text(ctx, 'Paused', cx, 300, `700 46px ${SERIF}`, INK);
    text(ctx, 'The postcards wait. The light holds.', cx, 352, `italic 18px ${SERIF}`, '#5d4c36');
    text(ctx, `${scene.diffs.length - state.found.size} still hiding in ${scene.title}`, cx, 396, `16.5px ${SANS}`, TEAL);
    overlayButton(ctx, OVERLAY_BUTTON, 'Keep looking', state, true);
    overlayButton(ctx, OVERLAY_BUTTON_2, 'Restart this postcard', state, false);
  } else if (state.mode === 'complete' || state.mode === 'alldone') {
    text(ctx, state.mode === 'alldone' ? 'Every lie found' : 'Postcard complete', cx, 262, `700 42px ${SERIF}`, INK);
    for (let i = 0; i < 3; i++) {
      star(ctx, cx - 64 + i * 64, 322, 27, i < state.stars ? MUSTARD : 'rgba(179,155,114,0.4)');
    }
    const lines = [
      `${scene.title} — all ${scene.diffs.length} differences`,
      `time to spare ${formatTime(state.timeLeft)}  ·  misses ${state.mistakes}  ·  hints used ${state.hintsUsed}`,
      `time bonus +${state.timeBonus}  ·  score ${state.score}`,
    ];
    lines.forEach((s, i) => text(ctx, s, cx, 384 + i * 32, i === 2 ? `700 19px ${SERIF}` : `16.5px ${SANS}`,
      i === 2 ? TEAL : '#5d4c36'));
    overlayButton(ctx, OVERLAY_BUTTON,
      state.mode === 'alldone' ? 'Play the postcards again' : `Next: ${['the bakery', 'the observatory garden', ''][state.sceneIndex]}`, state, true);
    overlayButton(ctx, OVERLAY_BUTTON_2, 'Replay this postcard', state, false);
  } else if (state.mode === 'timeup') {
    text(ctx, 'The light ran out', cx, 272, `700 44px ${SERIF}`, INK);
    const left = scene.diffs.length - state.found.size;
    text(ctx, `${left} difference${left === 1 ? '' : 's'} stayed hidden —`, cx, 330, `18px ${SERIF}`, '#5d4c36');
    text(ctx, 'they are ringed in teal behind this card.', cx, 360, `18px ${SERIF}`, '#5d4c36');
    const hidden = scene.diffs.filter((d, i) => !state.found.has(i)).slice(0, 3).map((d) => d.label);
    hidden.forEach((s, i) => text(ctx, `· ${s}`, cx, 404 + i * 28, `italic 16px ${SERIF}`, TEAL));
    overlayButton(ctx, OVERLAY_BUTTON, 'Try this postcard again', state, true);
    overlayButton(ctx, OVERLAY_BUTTON_2, 'Move to the next postcard', state, false);
  }
}

function overlayButton(ctx, rect, label, state, primary) {
  const hover = state.mouse.x >= rect.x && state.mouse.x <= rect.x + rect.w &&
    state.mouse.y >= rect.y && state.mouse.y <= rect.y + rect.h;
  rr(ctx, rect.x, rect.y, rect.w, rect.h, rect.h / 2);
  ctx.fillStyle = primary ? (hover ? TEAL : CORAL) : (hover ? INK : '#fffaf0');
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  text(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1,
    `700 ${primary ? 20 : 16.5}px ${SANS}`, primary || hover ? PAPER : INK);
}

function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.46 : r;
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = 'rgba(38,49,61,0.55)'; ctx.lineWidth = 2; ctx.stroke();
}
