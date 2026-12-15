// Generated WebAudio blips — no audio files. The context is created on the
// first user gesture so browsers never block it.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.16, delay = 0, slideTo = null) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sound = {
  unlock() { ensure(); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
  click() { tone(620, 0.07, 'triangle', 0.1); },
  found(streak) {
    const base = 523 * Math.pow(2, Math.min(streak, 8) / 12);
    tone(base, 0.16, 'sine', 0.18);
    tone(base * 1.5, 0.22, 'sine', 0.16, 0.07);
    tone(base * 2, 0.3, 'triangle', 0.1, 0.14);
  },
  wrong() { tone(180, 0.22, 'sawtooth', 0.07, 0, 110); },
  hint() { tone(880, 0.14, 'sine', 0.12); tone(1174, 0.2, 'sine', 0.1, 0.1); },
  tick() { tone(1046, 0.05, 'square', 0.045); },
  complete() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.32, 'triangle', 0.16, i * 0.11));
  },
  timeUp() { tone(392, 0.3, 'triangle', 0.14); tone(311, 0.42, 'triangle', 0.14, 0.2); },
};
