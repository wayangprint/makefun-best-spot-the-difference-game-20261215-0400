// audio.js — all sound is synthesised live with WebAudio: no audio files.
// A soft plucked-lantern chime for finds, a dull thud for misses, a little
// arpeggio for wins, and a tick when time runs thin.

let ctx = null;
let muted = false;

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function ac() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', vol = 0.16, slideTo = null) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + at;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(a.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export function sfxFind(combo = 1) {
  const base = 660 + Math.min(combo, 8) * 55;
  tone(base, 0, 0.28, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.34, 'sine', 0.14);
  tone(base * 2, 0.14, 0.4, 'triangle', 0.08);
}
export function sfxMiss() {
  tone(180, 0, 0.22, 'triangle', 0.16, 110);
  tone(90, 0, 0.26, 'sine', 0.12, 70);
}
export function sfxHint() {
  tone(1180, 0, 0.3, 'sine', 0.1);
  tone(1560, 0.1, 0.36, 'sine', 0.09);
}
export function sfxClick() { tone(520, 0, 0.09, 'triangle', 0.07); }
export function sfxTick() { tone(980, 0, 0.07, 'square', 0.035); }
export function sfxWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.5, 'triangle', 0.15));
  tone(262, 0, 0.9, 'sine', 0.08);
}
export function sfxLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.45, 'triangle', 0.13));
}
export function sfxCoin() {
  tone(1320, 0, 0.12, 'square', 0.05);
  tone(1760, 0.07, 0.2, 'square', 0.045);
}
