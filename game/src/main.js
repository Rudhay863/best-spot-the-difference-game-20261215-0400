// Twinlight — spot the difference across three hand-drawn postcards.
// This file owns the game state and the loop; scenes draw the pictures,
// hud.js draws everything around them, audio.js makes the noises.
import { SCENES, PANEL_W, PANEL_H, hitDifference, alreadyFound, quadrantOf, narrowBoxOf } from './differences.js';
import {
  VIEW_W, VIEW_H, PANELS, BUTTONS, TABS, OVERLAY_BUTTON, OVERLAY_BUTTON_2,
  drawBackdrop, drawHeader, drawSubBar, drawPanelFrame, drawPanelLabel, drawMarkers, drawFooter, drawOverlay,
} from './hud.js';
import { attachInput, inside } from './input.js';
import { sound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  mode: 'title', // title | play | paused | complete | timeup | alldone
  sceneIndex: 0,
  found: new Set(),
  foundAt: new Map(),
  timeLeft: SCENES[0].time,
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: SCENES[0].hints,
  hintsUsed: 0,
  hint: null,
  wrongMarks: [],
  particles: [],
  message: 'Two postcards, nearly twins. Nearly.',
  mouse: { x: -99, y: -99 },
  crosshair: { x: PANEL_W / 2, y: PANEL_H / 2, panel: 0, visible: false },
  shakeUntil: 0,
  stars: 0,
  timeBonus: 0,
  muted: false,
  loupe: true,
  now: 0,
  frozen: false,
  lastTickSecond: -1,
};

const scene = () => SCENES[state.sceneIndex];

function announce(msg) {
  state.message = msg;
  statusEl.textContent = msg;
}

function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.timeLeft = scene().time;
  state.streak = 0;
  state.mistakes = 0;
  state.hintsLeft = scene().hints;
  state.hintsUsed = 0;
  state.hint = null;
  state.wrongMarks = [];
  state.particles = [];
  state.stars = 0;
  state.timeBonus = 0;
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  state.mode = 'play';
  announce(`${scene().title}: ${scene().diffs.length} differences are hiding.`);
}

function burst(panelX, x, y) {
  const colors = ['#c4503c', '#e9a13b', '#2e7f7a', '#ffd968'];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 60 + Math.random() * 130;
    state.particles.push({
      x: panelX + x, y: PANELS[0].y + y,
      vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 60,
      at: state.now, color: colors[i % colors.length],
    });
  }
}

function mark(panelIndex, x, y) {
  if (state.mode !== 'play') return;
  const s = scene();
  const hit = hitDifference(s, x, y, state.found);
  if (hit !== null) {
    state.found.add(hit);
    state.foundAt.set(hit, state.now);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    if (state.hint && state.hint.diff === hit) state.hint = null;
    for (const panel of PANELS) burst(panel.x, s.diffs[hit].x, s.diffs[hit].y);
    sound.found(state.streak);
    const left = s.diffs.length - state.found.size;
    announce(left === 0
      ? `That was the last one — ${s.diffs[hit].label}.`
      : `Found it: ${s.diffs[hit].label}. +${gained}${state.streak >= 2 ? `, streak ×${state.streak}` : ''}. ${left} to go.`);
    if (left === 0) completeScene();
    return;
  }
  if (alreadyFound(s, x, y, state.found)) {
    announce('That one is already ringed. Keep hunting.');
    return;
  }
  state.mistakes += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.wrongMarks.push({ x, y, panel: panelIndex, at: state.now });
  state.shakeUntil = state.now + 0.32;
  sound.wrong();
  announce('No difference there — five seconds gone.');
  if (state.timeLeft <= 0) timeUp();
}

function useHint() {
  if (state.mode !== 'play' || state.hintsLeft <= 0) return;
  const s = scene();
  const remaining = s.diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!remaining.length) return;
  // Pressing again while a hint is showing narrows the same difference.
  if (state.hint && state.now < state.hint.until && state.hint.level === 1) {
    state.hintsLeft -= 1;
    state.hintsUsed += 1;
    state.score = Math.max(0, state.score - 40);
    state.hint = {
      diff: state.hint.diff, level: 2,
      box: narrowBoxOf(s.diffs[state.hint.diff], state.hint.diff + state.sceneIndex * 7),
      until: state.now + 4,
    };
    sound.hint();
    announce('Narrower now — one difference hides in the dashed box.');
    return;
  }
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 40);
  state.hint = { diff: pick, level: 1, box: quadrantOf(s.diffs[pick]), until: state.now + 4 };
  sound.hint();
  announce('A difference hides in the dashed quarter. Press hint again to narrow it.');
}

function completeScene() {
  const s = scene();
  state.timeBonus = Math.round(state.timeLeft) * 5 + state.hintsLeft * 50;
  state.score += state.timeBonus;
  state.stars = state.mistakes <= 2 && state.hintsUsed <= 1 ? 3
    : state.mistakes <= 5 && state.hintsUsed <= 2 ? 2 : 1;
  state.mode = state.sceneIndex === SCENES.length - 1 ? 'alldone' : 'complete';
  sound.complete();
  announce(`${s.title} complete. Score ${state.score}.`);
}

function timeUp() {
  state.mode = 'timeup';
  state.hint = null;
  sound.timeUp();
  announce('Time up. The hidden differences are ringed in teal.');
}

function togglePause() {
  if (state.mode === 'play') { state.mode = 'paused'; announce('Paused.'); }
  else if (state.mode === 'paused') { state.mode = 'play'; announce('Back to the hunt.'); }
}

function onPointer(x, y) {
  sound.unlock();
  if (state.mode !== 'play') {
    if (inside(x, y, OVERLAY_BUTTON)) {
      sound.click();
      if (state.mode === 'title') startScene(0, false);
      else if (state.mode === 'paused') togglePause();
      else if (state.mode === 'complete') startScene(state.sceneIndex + 1);
      else if (state.mode === 'alldone') startScene(0, false);
      else if (state.mode === 'timeup') startScene(state.sceneIndex);
      return;
    }
    if (state.mode !== 'title' && inside(x, y, OVERLAY_BUTTON_2)) {
      sound.click();
      if (state.mode === 'timeup') startScene((state.sceneIndex + 1) % SCENES.length);
      else startScene(state.sceneIndex);
      return;
    }
    // Tabs still work behind overlays so any postcard is one click away.
    const tab = TABS.findIndex((t) => inside(x, y, t));
    if (tab >= 0) { sound.click(); startScene(tab); }
    return;
  }

  const tab = TABS.findIndex((t) => inside(x, y, t));
  if (tab >= 0) { sound.click(); startScene(tab); return; }
  if (inside(x, y, BUTTONS.hint)) { useHint(); return; }
  if (inside(x, y, BUTTONS.pause)) { sound.click(); togglePause(); return; }
  if (inside(x, y, BUTTONS.restart)) { sound.click(); startScene(state.sceneIndex); return; }
  if (inside(x, y, BUTTONS.sound)) {
    state.muted = sound.toggleMute();
    announce(state.muted ? 'Sound off.' : 'Sound on.');
    return;
  }
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
      state.crosshair = { x: x - p.x, y: y - p.y, panel: i, visible: false };
      mark(i, x - p.x, y - p.y);
      return;
    }
  }
}

function onKey(event) {
  const key = event.key;
  if (key === '1' || key === '2' || key === '3') {
    sound.unlock(); startScene(Number(key) - 1); return true;
  }
  if (key === 'h' || key === 'H') { sound.unlock(); useHint(); return true; }
  if (key === 'p' || key === 'P' || key === 'Escape') { togglePause(); return true; }
  if (key === 'm' || key === 'M') { state.muted = sound.toggleMute(); return true; }
  if (key === 'z' || key === 'Z') {
    state.loupe = !state.loupe;
    announce(state.loupe ? 'Magnifier on — hover a picture to zoom in.' : 'Magnifier off.');
    return true;
  }
  if (key === 'r' || key === 'R') { startScene(state.sceneIndex); return true; }
  if (key === ' ' && state.mode !== 'play') {
    onPointer(OVERLAY_BUTTON.x + 10, OVERLAY_BUTTON.y + 10);
    return true;
  }
  const step = event.shiftKey ? 44 : 15;
  const c = state.crosshair;
  if (key.startsWith('Arrow')) {
    c.visible = true;
    if (key === 'ArrowLeft') c.x -= step;
    if (key === 'ArrowRight') c.x += step;
    if (key === 'ArrowUp') c.y -= step;
    if (key === 'ArrowDown') c.y += step;
    c.x = Math.max(8, Math.min(PANEL_W - 8, c.x));
    c.y = Math.max(8, Math.min(PANEL_H - 8, c.y));
    return true;
  }
  if (key === 'Tab') { c.panel = 1 - c.panel; c.visible = true; return true; }
  if (key === 'Enter' || key === ' ') {
    sound.unlock();
    c.visible = true;
    mark(c.panel, c.x, c.y);
    return true;
  }
  return false;
}

attachInput(canvas, {
  onPointer,
  onHover: (x, y) => { state.mouse = { x, y }; },
  onKey,
});

// Deterministic screenshot states: ?shot=cover|bakery|hint|complete|title
function setupShot(name) {
  state.frozen = true;
  state.now = 2.4;
  const setFound = (indices) => {
    state.found = new Set(indices);
    state.foundAt = new Map(indices.map((i) => [i, -10]));
  };
  if (name === 'cover' || name === 'play') {
    state.sceneIndex = 0; setFound([0, 2, 6]);
    state.timeLeft = 97; state.score = 725; state.streak = 2; state.bestStreak = 3;
    state.mistakes = 1; state.hintsLeft = 3; state.mode = 'play';
    announce('Found it: the harbour cat is gone. +150, streak ×2. 5 to go.');
  } else if (name === 'bakery') {
    state.sceneIndex = 1; setFound([1, 5, 7]);
    state.timeLeft = 114; state.score = 1080; state.streak = 3; state.bestStreak = 3;
    state.mistakes = 2; state.hintsLeft = 2; state.hintsUsed = 1; state.mode = 'play';
    announce("Found it: the cat's bow changed colour. +150, streak ×3. 6 to go.");
  } else if (name === 'hint' || name === 'observatory') {
    state.sceneIndex = 2; setFound([0, 2, 4, 8]);
    state.timeLeft = 128; state.score = 1640; state.streak = 1; state.bestStreak = 4;
    state.mistakes = 3; state.hintsLeft = 2; state.hintsUsed = 1; state.mode = 'play';
    state.hint = { diff: 5, level: 1, box: quadrantOf(scene().diffs[5]), until: Infinity };
    announce('A difference hides in the dashed quarter. Press hint again to narrow it.');
  } else if (name === 'complete' || name === 'end') {
    state.sceneIndex = 1; setFound(scene().diffs.map((d, i) => i));
    state.timeLeft = 63; state.score = 2215; state.mistakes = 2;
    state.hintsLeft = 2; state.hintsUsed = 1; state.stars = 3; state.timeBonus = 415;
    state.mode = 'complete';
    announce("Morning on Mabel's Street complete. Score 2215.");
  } else if (name === 'title' || name === 'start') {
    state.sceneIndex = 0; state.mode = 'title'; state.timeLeft = scene().time;
  }
}
if (shot) setupShot(shot);

let last = performance.now();
function frame(tms) {
  const dt = Math.min(0.05, (tms - last) / 1000);
  last = tms;
  if (!state.frozen) {
    state.now += dt;
    if (state.mode === 'play') {
      state.timeLeft -= dt;
      const sec = Math.ceil(state.timeLeft);
      if (sec <= 10 && sec > 0 && sec !== state.lastTickSecond) {
        state.lastTickSecond = sec;
        sound.tick();
      }
      if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); }
    }
    state.wrongMarks = state.wrongMarks.filter((m) => state.now - m.at < 1);
    state.particles = state.particles.filter((p) => state.now - p.at < 0.8);
  }
  draw();
  requestAnimationFrame(frame);
}

// Hover magnifier: re-renders the hovered picture at 1.9x inside a brass
// ring floating above the cursor, so small lies can be inspected up close.
function drawLoupe(s) {
  if (!state.loupe || state.mode !== 'play' || state.frozen) return;
  const { x: mx, y: my } = state.mouse;
  const idx = PANELS.findIndex((p) => mx >= p.x && mx <= p.x + p.w && my >= p.y && my <= p.y + p.h);
  if (idx < 0) return;
  const panel = PANELS[idx];
  const R = 82;
  const cx = Math.max(panel.x + R - 8, Math.min(panel.x + panel.w - R + 8, mx));
  const cy = Math.max(150 + R - 30, my - R - 34);
  ctx.save();
  ctx.shadowColor = 'rgba(40,30,16,0.45)';
  ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = '#fffaf0'; ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R - 5, 0, Math.PI * 2); ctx.clip();
  ctx.translate(cx, cy);
  ctx.scale(1.9, 1.9);
  ctx.translate(-(mx - panel.x), -(my - panel.y));
  s.draw(ctx, PANEL_W, PANEL_H, idx === 1, state.now);
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, R - 2.5, 0, Math.PI * 2);
  ctx.strokeStyle = '#b97c3a'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, R + 1.5, 0, Math.PI * 2);
  ctx.strokeStyle = '#26313d'; ctx.lineWidth = 2; ctx.stroke();
  // Little handle down to the cursor point.
  ctx.beginPath();
  ctx.moveTo(cx + R * 0.55, cy + R * 0.8);
  ctx.lineTo(mx, my);
  ctx.strokeStyle = 'rgba(38,49,61,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(mx, my, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#c4503c'; ctx.fill();
}

function draw() {
  const s = scene();
  drawBackdrop(ctx);
  drawHeader(ctx, state, s);
  drawSubBar(ctx, state, s, SCENES);

  const shake = state.now < state.shakeUntil
    ? Math.sin(state.now * 70) * 5 * (state.shakeUntil - state.now) / 0.32 : 0;
  PANELS.forEach((panel, i) => {
    ctx.save();
    ctx.translate(shake * (i ? -1 : 1), 0);
    drawPanelFrame(ctx, panel);
    ctx.save();
    ctx.beginPath();
    ctx.rect(panel.x, panel.y, panel.w, panel.h);
    ctx.clip();
    ctx.translate(panel.x, panel.y);
    s.draw(ctx, PANEL_W, PANEL_H, i === 1, state.now);
    ctx.restore();
    // Postcard vignette: warm darkening toward the picture's edges.
    const vg = ctx.createRadialGradient(
      panel.x + panel.w / 2, panel.y + panel.h / 2, panel.h * 0.42,
      panel.x + panel.w / 2, panel.y + panel.h / 2, panel.h * 0.86);
    vg.addColorStop(0, 'rgba(60,40,20,0)');
    vg.addColorStop(1, 'rgba(60,40,20,0.16)');
    ctx.fillStyle = vg;
    ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
    drawPanelLabel(ctx, panel);
    ctx.restore();
  });

  drawMarkers(ctx, state, s);
  drawLoupe(s);
  drawFooter(ctx, state);
  drawOverlay(ctx, state, s, state.sceneIndex === SCENES.length - 1);
}

requestAnimationFrame(frame);
