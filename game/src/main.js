// main.js — Lantern Twins: Spot the Odd Detail.
// Two lantern-lit pictures side by side; one detail in the twin has changed.
// Story mode walks six painted scenes to the Observatory boss, Endless Drift
// chains random scenes forever, Blitz races a 60-second clock. Mouse clicks
// either picture; the keyboard drives a crosshair (arrows + Enter, Tab swaps
// picture, H spends a hint, P pauses, M mutes, Esc returns to the menu).

import { PW, PH, fillRR, circ, ring, ell, tri, line, glow, star, lantern, text, seeded } from './paint.js';
import { SCENES, paintPanel } from './scenes.js';
import { SHOP, loadSave, storeSave, starsFor } from './state.js';
import * as sfx from './audio.js';

const W = 1280, H = 720;
const PANEL_Y = 116;
const PANEL_X = [36, W - 36 - PW];
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

let save = loadSave();
sfx.setMuted(!!save.muted);

let screen = 'menu';           // menu | play | win | lose
let paused = false;
let run = null;                // the current hunt
let buttons = [];              // clickable rects, rebuilt every frame
let particles = [];
let hover = { x: -99, y: -99 };
let cross = { panel: 0, x: PW / 2, y: PH / 2, shown: false };
let lastTickSecond = -1;
const shot = new URLSearchParams(location.search).get('shot');

function announce(msg) { if (statusEl) statusEl.textContent = msg; }
function now() { return performance.now() / 1000; }
function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ------------------------------------------------------------ run setup -- */
function pickDiffs(scene, count, random) {
  return random ? shuffle(scene.diffs).slice(0, count) : scene.diffs.slice(0, count);
}

function startRun(mode, levelIdx = 0, staged = null) {
  const scene = mode === 'story' ? SCENES[levelIdx] : SCENES[Math.floor(Math.random() * SCENES.length)];
  const count = mode === 'story' ? scene.count : 6;
  const baseTime = mode === 'blitz' ? 60 : mode === 'endless' ? 95 : scene.time;
  run = {
    mode, levelIdx, scene,
    diffs: pickDiffs(scene, count, mode !== 'story'),
    found: new Map(),           // diff index -> time found (for marker pop)
    timeLeft: baseTime + save.upgrades.charm * 15,
    timeTotal: baseTime + save.upgrades.charm * 15,
    score: 0, combo: 1, misses: 0, finds: 0,
    hints: 3 + save.upgrades.hint,
    hintFx: null, fx: [], toast: null, shakeUntil: 0,
    round: 1, coinsEarned: 0, stars: 0, startedAt: now(),
  };
  if (staged) Object.assign(run, staged);
  screen = 'play'; paused = false; particles = [];
  lastTickSecond = -1;
  announce(`${scene.name}. Find ${run.diffs.length} differences.`);
}

function nextScene() {
  const prev = run.scene;
  let scene = prev;
  while (scene === prev) scene = SCENES[Math.floor(Math.random() * SCENES.length)];
  run.scene = scene;
  run.diffs = pickDiffs(scene, 6, true);
  run.found = new Map();
  run.round++;
  run.hintFx = null;
  run.toast = { text: `${scene.name} — round ${run.round}`, until: now() + 2.2 };
  announce(`${scene.name}, round ${run.round}.`);
}

function remaining() { return run.diffs.length - run.found.size; }

function finishStoryWin() {
  run.stars = starsFor(run.timeLeft, run.timeTotal, run.misses);
  run.coinsEarned = 30 + run.stars * 20 + Math.floor(run.timeLeft / 5);
  save.coins += run.coinsEarned;
  const prev = save.stars[run.scene.id] || 0;
  save.stars[run.scene.id] = Math.max(prev, run.stars);
  save.unlocked = Math.min(SCENES.length, Math.max(save.unlocked, run.levelIdx + 2));
  storeSave(save);
  screen = 'win';
  sfx.sfxWin(); sfx.sfxCoin();
  burst(W / 2, 300, 90);
  announce(`Level complete. ${run.stars} stars, ${run.coinsEarned} coins.`);
}

function finishRun(won) {
  if (run.mode === 'story' && won) return finishStoryWin();
  if (run.mode === 'endless') save.bestEndless = Math.max(save.bestEndless, run.score);
  if (run.mode === 'blitz') save.bestBlitz = Math.max(save.bestBlitz, run.score);
  if (run.mode !== 'story') {
    run.coinsEarned = Math.floor(run.score / 60);
    save.coins += run.coinsEarned;
  }
  storeSave(save);
  screen = won ? 'win' : 'lose';
  if (won) { sfx.sfxWin(); burst(W / 2, 300, 90); } else sfx.sfxLose();
  announce(won ? 'You found them all.' : 'Time is up.');
}

/* -------------------------------------------------------------- actions -- */
function burst(x, y, n, col = '#ffd98a') {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 260;
    particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 90,
      life: 0.7 + Math.random() * 0.8, born: now(),
      r: 2 + Math.random() * 4, col: [col, '#ff8a5c', '#7dd8c9', '#fff3c4'][i % 4],
    });
  }
}

function markAt(panel, px, py) {
  if (screen !== 'play' || paused || !run) return;
  const lens = save.upgrades.lens * 9;
  let best = -1, bestDist = Infinity;
  run.diffs.forEach((d, i) => {
    if (run.found.has(i)) return;
    const dist = Math.hypot(d.x - px, d.y - py);
    if (dist <= d.r + lens && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    const d = run.diffs[best];
    run.found.set(best, now());
    run.finds++;
    const pts = 100 + 25 * Math.min(run.combo - 1, 8);
    run.score += pts;
    run.toast = { text: `Found! ${d.label}  +${pts}`, until: now() + 2.4 };
    run.combo = Math.min(run.combo + 1, 9);
    if (run.mode === 'blitz') run.timeLeft += 3;
    sfx.sfxFind(run.combo);
    burst(PANEL_X[panel] + d.x, PANEL_Y + d.y, 26, run.scene.accent);
    announce(`Found. ${remaining()} remaining.`);
    if (remaining() === 0) {
      if (run.mode === 'story') finishRun(true);
      else {
        run.score += 250;
        run.timeLeft += run.mode === 'endless' ? 28 : 10;
        run.hints = Math.min(run.hints + 1, 6);
        sfx.sfxWin();
        nextScene();
      }
    }
    return;
  }
  // clicking an already-found ring is free; anything else costs time
  const onFound = run.diffs.some((d, i) => run.found.has(i) && Math.hypot(d.x - px, d.y - py) <= d.r + lens);
  if (onFound) return;
  run.misses++;
  run.combo = 1;
  run.score = Math.max(0, run.score - 50);
  run.timeLeft = Math.max(0, run.timeLeft - 5);
  run.shakeUntil = now() + 0.32;
  run.fx.push({ panel, x: px, y: py, until: now() + 0.7 });
  run.toast = { text: 'Not there — minus 5 seconds', until: now() + 1.6 };
  sfx.sfxMiss();
  announce(`Miss. ${remaining()} remaining.`);
}

function useHint() {
  if (screen !== 'play' || paused || !run || run.hints <= 0 || remaining() === 0) return;
  const open = run.diffs.map((d, i) => i).filter((i) => !run.found.has(i));
  const pick = open[Math.floor(Math.random() * open.length)];
  run.hints--;
  run.score = Math.max(0, run.score - 30);
  run.hintFx = { idx: pick, until: now() + 2.4 };
  run.toast = { text: 'The lanterns glow near one difference…', until: now() + 2 };
  sfx.sfxHint();
}

function buy(item) {
  const owned = save.upgrades[item.id];
  if (owned >= item.max || save.coins < item.cost) { sfx.sfxMiss(); return; }
  save.coins -= item.cost;
  save.upgrades[item.id]++;
  storeSave(save);
  sfx.sfxCoin();
  if (run && screen !== 'menu') {
    if (item.id === 'hint') run.hints++;
    if (item.id === 'charm') { run.timeLeft += 15; run.timeTotal += 15; }
  }
}

/* -------------------------------------------------------------- drawing -- */
function button(x, y, w, h, label, action, opts = {}) {
  const hot = hover.x >= x && hover.x <= x + w && hover.y >= y && hover.y <= y + h;
  fillRR(ctx, x, y, w, h, 12, opts.disabled ? '#2c3358' : hot ? '#ffb84d' : (opts.fill || '#39436e'));
  ctx.strokeStyle = hot && !opts.disabled ? '#ffe9b0' : 'rgba(174,191,255,0.4)';
  ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, opts.size || 19,
    opts.disabled ? '#7d88b8' : hot ? '#3a2410' : '#f2ead8');
  if (!opts.disabled) buttons.push({ x, y, w, h, action });
  return hot;
}

function drawBackdrop() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101736'); g.addColorStop(0.6, '#1b2450'); g.addColorStop(1, '#2b2456');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const rnd = seeded(5);
  for (let i = 0; i < 90; i++) circ(ctx, rnd() * W, rnd() * H, rnd() * 1.6 + 0.5, 'rgba(230,238,255,0.5)');
  lantern(ctx, 30, 46, 13, '#ff8a5c'); lantern(ctx, W - 30, 46, 13, '#ffb84d');
  lantern(ctx, 30, H - 40, 11, '#7dd8c9'); lantern(ctx, W - 30, H - 40, 11, '#ff6fa5');
}

function drawPanel(panel) {
  const x = PANEL_X[panel], y = PANEL_Y;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  fillRR(ctx, x - 5, y - 5, PW + 10, PH + 10, 16, '#f2d492');
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, PW, PH, 12); ctx.clip();
  ctx.translate(x, y);
  paintPanel(ctx, run.scene, panel, run.diffs);
  // hint glow
  if (run.hintFx && now() < run.hintFx.until) {
    const d = run.diffs[run.hintFx.idx];
    const pulse = 1 + Math.sin(now() * 9) * 0.14;
    glow(ctx, d.x, d.y, 64 * pulse, 'rgba(255,217,77,0.5)');
    ring(ctx, d.x, d.y, 40 * pulse, '#ffd94d', 4);
    ring(ctx, d.x, d.y, 48 * pulse, 'rgba(255,217,77,0.55)', 3);
  }
  // found markers: double ring + check badge, popping in
  run.diffs.forEach((d, i) => {
    if (!run.found.has(i)) return;
    const age = Math.min(1, (now() - run.found.get(i)) * 3.2);
    const pop = 1 + (1 - age) * 0.55;
    glow(ctx, d.x, d.y, 52, 'rgba(125,216,160,0.35)');
    ring(ctx, d.x, d.y, 30 * pop, '#ffffff', 6);
    ring(ctx, d.x, d.y, 30 * pop, '#2eb872', 3.5);
    circ(ctx, d.x + 24 * pop, d.y - 24 * pop, 13, '#2eb872');
    ring(ctx, d.x + 24 * pop, d.y - 24 * pop, 13, '#ffffff', 3);
    line(ctx, d.x + 18 * pop, d.y - 24 * pop, d.x + 22.5 * pop, d.y - 19.5 * pop, '#ffffff', 4);
    line(ctx, d.x + 22.5 * pop, d.y - 19.5 * pop, d.x + 30 * pop, d.y - 29 * pop, '#ffffff', 4);
  });
  // on a loss, the ones that got away pulse red
  if (screen === 'lose') {
    run.diffs.forEach((d, i) => {
      if (run.found.has(i)) return;
      const pulse = 1 + Math.sin(now() * 6) * 0.1;
      ring(ctx, d.x, d.y, 30 * pulse, '#ff4d6d', 5);
      ring(ctx, d.x, d.y, 37 * pulse, 'rgba(255,77,109,0.5)', 3);
    });
  }
  // miss X flashes
  for (const f of run.fx) {
    if (f.panel !== panel || now() > f.until) continue;
    const a = Math.max(0, (f.until - now()) / 0.7);
    ctx.globalAlpha = a;
    line(ctx, f.x - 15, f.y - 15, f.x + 15, f.y + 15, '#ff4d6d', 7);
    line(ctx, f.x + 15, f.y - 15, f.x - 15, f.y + 15, '#ff4d6d', 7);
    ctx.globalAlpha = 1;
  }
  // keyboard crosshair
  if (cross.shown && cross.panel === panel && screen === 'play') {
    ring(ctx, cross.x, cross.y, 24, 'rgba(255,255,255,0.95)', 3.5);
    ring(ctx, cross.x, cross.y, 24, '#ffb84d', 1.8);
    line(ctx, cross.x - 34, cross.y, cross.x - 14, cross.y, '#ffb84d', 3.5);
    line(ctx, cross.x + 14, cross.y, cross.x + 34, cross.y, '#ffb84d', 3.5);
    line(ctx, cross.x, cross.y - 34, cross.x, cross.y - 14, '#ffb84d', 3.5);
    line(ctx, cross.x, cross.y + 14, cross.x, cross.y + 34, '#ffb84d', 3.5);
    circ(ctx, cross.x, cross.y, 3.5, '#ffb84d');
  }
  ctx.restore();
  // label chip
  const label = panel === 0 ? 'ORIGINAL' : 'THE TWIN';
  fillRR(ctx, x + 14, y + 12, 132, 32, 16, 'rgba(16,20,44,0.82)');
  lantern(ctx, x + 34, y + 28, 8, panel === 0 ? '#ffb84d' : '#7dd8c9');
  text(ctx, label, x + 88, y + 29, 16, '#f6ecd8');
}

function drawHud() {
  const modeName = run.mode === 'story' ? `Level ${run.levelIdx + 1} of 6`
    : run.mode === 'endless' ? `Endless Drift · Round ${run.round}` : 'Blitz · 60 seconds';
  text(ctx, run.scene.name, 64, 34, 30, '#f6ecd8', 'left');
  text(ctx, modeName, 64, 66, 17, '#aebfff', 'left', 700);
  // the counter the whole game is about: huge, centred, always visible
  const rem = remaining();
  const pulse = rem <= 2 && screen === 'play' ? 1 + Math.sin(now() * 7) * 0.04 : 1;
  ctx.save(); ctx.translate(W / 2, 46); ctx.scale(pulse, pulse);
  fillRR(ctx, -168, -34, 336, 68, 34, rem === 0 ? '#2eb872' : '#ffb84d');
  ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-168, -34, 336, 68, 34); ctx.stroke();
  text(ctx, rem === 0 ? 'ALL FOUND!' : `${rem} REMAINING`, 0, 2, 38, '#3a2410');
  ctx.restore();
  text(ctx, `Score ${run.score}`, W - 64, 32, 26, '#f6ecd8', 'right');
  text(ctx, `Combo x${run.combo}   Coins ${save.coins}`, W - 64, 64, 17, '#ffd98a', 'right', 700);
  // timer bar
  const frac = Math.max(0, Math.min(1, run.timeLeft / run.timeTotal));
  fillRR(ctx, 36, 92, W - 72, 14, 7, '#232c52');
  const urgent = run.timeLeft <= 15 && screen === 'play';
  fillRR(ctx, 36, 92, (W - 72) * frac, 14, 7, urgent ? '#ff4d6d' : '#7dd8c9');
  fillRR(ctx, W / 2 - 30, 88, 60, 22, 11, 'rgba(16,20,44,0.9)');
  text(ctx, `${Math.ceil(run.timeLeft)}s`, W / 2, 100, 15, '#f6ecd8');
  // bottom strip: found pips, toast, controls, buttons
  const pipY = PANEL_Y + PH + 34;
  run.diffs.forEach((d, i) => {
    const x = 64 + i * (run.diffs.length > 6 ? 33 : 40);
    if (run.found.has(i)) { circ(ctx, x, pipY, 14, '#2eb872'); ring(ctx, x, pipY, 14, '#ffffff', 2.5); }
    else ring(ctx, x, pipY, 14, 'rgba(174,191,255,0.65)', 3);
    text(ctx, run.found.has(i) ? '✓' : '?', x, pipY + 1, 16, run.found.has(i) ? '#ffffff' : '#aebfff');
  });
  text(ctx, `Found ${run.found.size} of ${run.diffs.length}`, 64, pipY + 36, 17, '#aebfff', 'left', 700);
  if (run.toast && now() < run.toast.until) {
    fillRR(ctx, W / 2 - 330, pipY - 22, 660, 44, 22, 'rgba(16,20,44,0.88)');
    text(ctx, run.toast.text, W / 2, pipY + 1, 20, '#ffe9b0');
  } else {
    text(ctx, 'Click either picture where it differs · wrong clicks cost 5s',
      W / 2, pipY + 1, 18, '#cdd8ff', 'center', 700);
  }
  text(ctx, 'Arrows + Enter mark · Tab swaps picture · H hint · P pause · M mute',
    W / 2, pipY + 36, 15, '#7d88b8', 'center', 600);
  button(W - 64 - 150, pipY - 24, 150, 48, `Hint × ${run.hints}`, useHint,
    { disabled: run.hints <= 0 || screen !== 'play', fill: '#6e4a9e' });
  button(W - 64 - 150, pipY + 34, 70, 40, paused ? 'Resume' : 'Pause',
    () => { paused = !paused; sfx.sfxClick(); }, { size: 16 });
  button(W - 64 - 70, pipY + 34, 70, 40, 'Menu',
    () => { screen = 'menu'; paused = false; sfx.sfxClick(); }, { size: 16 });
}

function drawParticles(dt) {
  particles = particles.filter((p) => now() - p.born < p.life);
  for (const p of particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 340 * dt;
    ctx.globalAlpha = Math.max(0, 1 - (now() - p.born) / p.life);
    circ(ctx, p.x, p.y, p.r, p.col);
  }
  ctx.globalAlpha = 1;
}

function drawPlay(dt) {
  let shakeX = 0, shakeY = 0;
  if (run.shakeUntil > now()) {
    shakeX = (Math.random() - 0.5) * 10;
    shakeY = (Math.random() - 0.5) * 7;
  }
  ctx.save(); ctx.translate(shakeX, shakeY);
  drawPanel(0); drawPanel(1);
  ctx.restore();
  drawHud();
  drawParticles(dt);
  if (paused && screen === 'play') {
    ctx.fillStyle = 'rgba(10,14,36,0.72)'; ctx.fillRect(0, 0, W, H);
    text(ctx, 'Paused', W / 2, H / 2 - 60, 54, '#f6ecd8');
    text(ctx, 'The lanterns wait for you.', W / 2, H / 2 - 8, 20, '#aebfff', 'center', 700);
    button(W / 2 - 110, H / 2 + 30, 220, 54, 'Keep hunting', () => { paused = false; });
    button(W / 2 - 110, H / 2 + 98, 220, 54, 'Back to menu', () => { screen = 'menu'; paused = false; });
  }
}

function drawShopRow(y, totalW = 900) {
  text(ctx, `Lantern Shop · Coins ${save.coins}`, W / 2, y - 24, 20, '#ffd98a');
  const cardW = (totalW - 40) / 3;
  SHOP.forEach((item, i) => {
    const x = W / 2 - totalW / 2 + i * (cardW + 20), h = 92;
    fillRR(ctx, x, y, cardW, h, 14, 'rgba(27,36,80,0.92)');
    ctx.strokeStyle = 'rgba(174,191,255,0.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, cardW, h, 14); ctx.stroke();
    lantern(ctx, x + 30, y + 28, 12, ['#ffd94d', '#7dd8c9', '#ff6fa5'][i]);
    text(ctx, item.name, x + 54, y + 24, 19, '#f6ecd8', 'left');
    text(ctx, item.desc, x + 18, y + 50, 14.5, '#aebfff', 'left', 600);
    const owned = save.upgrades[item.id];
    for (let k = 0; k < item.max; k++) {
      circ(ctx, x + 24 + k * 20, y + 74, 6, k < owned ? '#ffd94d' : '#39436e');
    }
    const maxed = owned >= item.max;
    button(x + cardW - 96, y + 52, 82, 34, maxed ? 'MAX' : `${item.cost}c`,
      () => buy(item), { disabled: maxed || save.coins < item.cost, size: 17 });
  });
}

function drawMenu() {
  lantern(ctx, W / 2 - 330, 96, 26, '#ffb84d');
  lantern(ctx, W / 2 + 330, 96, 26, '#7dd8c9');
  text(ctx, 'LANTERN TWINS', W / 2, 84, 66, '#f6ecd8');
  text(ctx, 'Spot the Odd Detail', W / 2, 134, 30, '#ffb84d');
  text(ctx, 'Two lantern-lit pictures, side by side. One detail in the twin has changed — find them all before the light runs out.',
    W / 2, 172, 18, '#cdd8ff', 'center', 600);
  // mode cards
  const modes = [
    ['story', 'Story', '6 scenes to the boss dome'],
    ['endless', 'Endless Drift', `Random scenes · best ${save.bestEndless}`],
    ['blitz', 'Blitz', `60 seconds · best ${save.bestBlitz}`],
  ];
  modes.forEach(([mode, name, desc], i) => {
    const x = W / 2 - 450 + i * 310, y = 200, w = 290, h = 92;
    const hot = hover.x >= x && hover.x <= x + w && hover.y >= y && hover.y <= y + h;
    fillRR(ctx, x, y, w, h, 16, hot ? '#ffb84d' : 'rgba(27,36,80,0.95)');
    ctx.strokeStyle = hot ? '#ffe9b0' : 'rgba(174,191,255,0.4)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.stroke();
    text(ctx, name, x + w / 2, y + 32, 28, hot ? '#3a2410' : '#f6ecd8');
    text(ctx, desc, x + w / 2, y + 64, 16, hot ? '#6e4a26' : '#aebfff', 'center', 700);
    buttons.push({ x, y, w, h, action: () => { sfx.sfxClick(); startRun(mode, Math.min(save.unlocked, 6) - 1); } });
  });
  // level map
  text(ctx, 'Story scenes — clear one to unlock the next', W / 2, 326, 18, '#aebfff', 'center', 700);
  SCENES.forEach((scene, i) => {
    const x = W / 2 - 450 + i * 154, y = 348, w = 140, h = 118;
    const locked = i >= save.unlocked;
    const hot = !locked && hover.x >= x && hover.x <= x + w && hover.y >= y && hover.y <= y + h;
    fillRR(ctx, x, y, w, h, 14, locked ? 'rgba(20,26,56,0.9)' : hot ? '#39436e' : 'rgba(27,36,80,0.95)');
    ctx.strokeStyle = hot ? '#ffe9b0' : 'rgba(174,191,255,0.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.stroke();
    lantern(ctx, x + w / 2, y + 30, 14, locked ? '#39436e' : scene.accent);
    const sceneLabel = locked ? 'Locked' : scene.name.replace('The ', '');
    text(ctx, sceneLabel, x + w / 2, y + 62, sceneLabel.length > 13 ? 13 : 15.5,
      locked ? '#7d88b8' : '#f6ecd8');
    text(ctx, i === 5 ? 'BOSS · 8 diffs' : `${scene.count} diffs · ${scene.time}s`,
      x + w / 2, y + 84, 13.5, i === 5 && !locked ? '#ff8a5c' : '#aebfff', 'center', 700);
    const st = save.stars[scene.id] || 0;
    for (let k = 0; k < 3; k++) star(ctx, x + w / 2 - 24 + k * 24, y + 103, 9, k < st ? '#ffd94d' : '#39436e');
    if (!locked) buttons.push({ x, y, w, h, action: () => { sfx.sfxClick(); startRun('story', i); } });
  });
  drawShopRow(528);
  text(ctx, 'Mouse: click either picture · Keyboard: arrows + Enter, Tab swaps picture, H hint, P pause, M mute',
    W / 2, 662, 16, '#7d88b8', 'center', 600);
  text(ctx, save.muted ? 'Sound off (M)' : 'Sound on (M)', W / 2, 690, 14, '#5d6b9e', 'center', 600);
}

function drawEnd(dt) {
  drawPlay(dt);
  ctx.fillStyle = 'rgba(10,14,36,0.62)'; ctx.fillRect(0, 0, W, H);
  const won = screen === 'win';
  const bx = W / 2 - 380, by = 92, bw = 760, bh = 470;
  fillRR(ctx, bx, by, bw, bh, 22, 'rgba(22,30,66,0.97)');
  ctx.strokeStyle = won ? '#ffd94d' : '#ff8a5c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 22); ctx.stroke();
  lantern(ctx, bx + 56, by + 54, 20, won ? '#ffd94d' : '#ff8a5c');
  lantern(ctx, bx + bw - 56, by + 54, 20, won ? '#7dd8c9' : '#ff6fa5');
  const title = won
    ? (run.mode === 'story' && run.levelIdx === 5 ? 'The Dome is yours!' : 'All differences found!')
    : 'The lanterns dimmed…';
  text(ctx, title, W / 2, by + 52, 42, '#f6ecd8');
  text(ctx, won ? run.scene.name : `${run.scene.name} — the red rings show what hid from you`,
    W / 2, by + 94, 19, '#aebfff', 'center', 700);
  if (won && run.mode === 'story') {
    for (let k = 0; k < 3; k++) {
      const big = k < run.stars;
      star(ctx, W / 2 - 74 + k * 74, by + 152, big ? 34 : 26, big ? '#ffd94d' : '#39436e');
    }
  }
  const lines = [
    `Score ${run.score}    Found ${run.finds}    Misses ${run.misses}`,
    run.mode === 'story'
      ? `Time left ${Math.ceil(run.timeLeft)}s    Coins earned +${run.coinsEarned}`
      : `Rounds cleared ${run.round - (won ? 0 : 1)}    Coins earned +${run.coinsEarned}`,
  ];
  lines.forEach((l, i) => text(ctx, l, W / 2, by + 212 + i * 34, 22, i ? '#ffd98a' : '#f6ecd8', 'center', 700));
  drawShopRow(by + 310, 700);
  const hasNext = run.mode === 'story' && run.levelIdx < 5;
  if (won && hasNext) {
    button(W / 2 - 340, by + bh - 66, 210, 50, 'Next scene ▸', () => startRun('story', run.levelIdx + 1));
  } else if (run.mode !== 'story') {
    button(W / 2 - 340, by + bh - 66, 210, 50, 'Play again', () => startRun(run.mode));
  } else {
    button(W / 2 - 340, by + bh - 66, 210, 50, 'Replay', () => startRun('story', run.levelIdx));
  }
  button(W / 2 - 105, by + bh - 66, 210, 50, won ? 'Replay scene' : 'Try again',
    () => startRun(run.mode, run.levelIdx));
  button(W / 2 + 130, by + bh - 66, 210, 50, 'Menu', () => { screen = 'menu'; });
}

/* --------------------------------------------------------------- input --- */
function toLogical(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) / rect.width * W,
    y: (ev.clientY - rect.top) / rect.height * H,
  };
}
canvas.addEventListener('pointermove', (ev) => { hover = toLogical(ev); });
canvas.addEventListener('pointerdown', (ev) => {
  const p = toLogical(ev);
  hover = p;
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { b.action(); return; }
  }
  if (screen === 'play' && !paused) {
    for (let panel = 0; panel < 2; panel++) {
      const px = p.x - PANEL_X[panel], py = p.y - PANEL_Y;
      if (px >= 0 && px <= PW && py >= 0 && py <= PH) {
        cross = { panel, x: px, y: py, shown: cross.shown };
        markAt(panel, px, py);
        return;
      }
    }
  }
});
window.addEventListener('keydown', (ev) => {
  const k = ev.key;
  if (k === 'm' || k === 'M') {
    save.muted = !save.muted; sfx.setMuted(save.muted); storeSave(save); return;
  }
  if (screen === 'menu') {
    const n = parseInt(k, 10);
    if (n >= 1 && n <= 6 && n <= save.unlocked) startRun('story', n - 1);
    if (k === 'Enter' || k === ' ') startRun('story', Math.min(save.unlocked, 6) - 1);
    return;
  }
  if (screen === 'win' || screen === 'lose') {
    if (k === 'Enter' || k === 'n' || k === 'N') {
      if (screen === 'win' && run.mode === 'story' && run.levelIdx < 5) startRun('story', run.levelIdx + 1);
      else startRun(run.mode, run.levelIdx);
    }
    if (k === 'Escape') screen = 'menu';
    return;
  }
  // play
  const step = ev.shiftKey ? 4 : 16;
  if (k.startsWith('Arrow')) {
    cross.shown = true;
    if (k === 'ArrowLeft') cross.x = Math.max(8, cross.x - step);
    if (k === 'ArrowRight') cross.x = Math.min(PW - 8, cross.x + step);
    if (k === 'ArrowUp') cross.y = Math.max(8, cross.y - step);
    if (k === 'ArrowDown') cross.y = Math.min(PH - 8, cross.y + step);
    ev.preventDefault();
  } else if (k === 'Tab') {
    cross.panel = 1 - cross.panel; cross.shown = true; ev.preventDefault();
  } else if (k === 'Enter' || k === ' ') {
    cross.shown = true; markAt(cross.panel, cross.x, cross.y); ev.preventDefault();
  } else if (k === 'h' || k === 'H') useHint();
  else if (k === 'p' || k === 'P') paused = !paused;
  else if (k === 'Escape') { if (paused) paused = false; else screen = 'menu'; }
});

/* --------------------------------------------------------- staged shots -- */
// ?shot=play|menu|boss|win stages a real mid-game state of the game's own
// code for screenshots; normal play never passes a shot parameter.
function stageShot() {
  save = {
    unlocked: 5, coins: 240, muted: true,
    stars: { harbor: 3, market: 3, alpine: 2, oasis: 2 },
    upgrades: { hint: 1, charm: 1, lens: 1 },
    bestEndless: 3240, bestBlitz: 2180,
  };
  if (shot === 'menu') { screen = 'menu'; return; }
  if (shot === 'boss') {
    startRun('story', 5);
    run.found = new Map([[0, now() - 3], [4, now() - 2]]);
    run.finds = 2; run.score = 1150; run.combo = 3;
    run.timeLeft = 47; run.hints = 2;
    run.toast = { text: 'Found! A path lamp changed colour  +125', until: now() + 999 };
    return;
  }
  startRun('story', 1); // Night Market, the cover
  run.found = new Map([[0, now() - 4], [2, now() - 3], [4, now() - 2]]);
  run.finds = 3; run.score = 1450; run.combo = 4;
  run.timeLeft = 83; run.hints = 3;
  run.toast = { text: 'Found! The stall curtain opened  +150', until: now() + 999 };
  if (shot === 'win') {
    run.found = new Map(run.diffs.map((d, i) => [i, now() - 3]));
    run.finds = run.diffs.length; run.stars = 3; run.coinsEarned = 106;
    run.timeLeft = 83; screen = 'win';
  }
}
if (shot) stageShot();

/* ---------------------------------------------------------------- loop --- */
let lastFrame = now();
function frame() {
  const t = now();
  const dt = Math.min(0.05, t - lastFrame);
  lastFrame = t;
  buttons = [];
  if (screen === 'play' && !paused && !shot) {
    run.timeLeft -= dt;
    const sec = Math.ceil(run.timeLeft);
    if (sec <= 10 && sec >= 1 && sec !== lastTickSecond) { lastTickSecond = sec; sfx.sfxTick(); }
    if (run.timeLeft <= 0) { run.timeLeft = 0; finishRun(false); }
  }
  drawBackdrop();
  if (screen === 'menu') drawMenu();
  else if (screen === 'play') drawPlay(dt);
  else drawEnd(dt);
  canvas.style.cursor = buttons.some((b) =>
    hover.x >= b.x && hover.x <= b.x + b.w && hover.y >= b.y && hover.y <= b.y + b.h)
    ? 'pointer' : 'default';
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// exposed for local logic tests; harmless in play
window.__lanternTwins = { startRun, markAt, useHint, get run() { return run; }, get screen() { return screen; } };
