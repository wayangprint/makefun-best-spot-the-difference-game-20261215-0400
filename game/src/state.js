// state.js — progression, coins and shop upgrades for Lantern Twins.
// Saved to localStorage when the browser allows it; the game plays exactly
// the same when storage is unavailable (private mode, file://, sandbox).

const KEY = 'lantern-twins-v1';

export const SHOP = [
  { id: 'hint', name: 'Extra Hint', desc: '+1 hint every level', cost: 60, max: 3 },
  { id: 'charm', name: 'Time Charm', desc: '+15 seconds every level', cost: 120, max: 2 },
  { id: 'lens', name: 'Wide Lens', desc: 'Forgiving clicks', cost: 90, max: 2 },
];

export function freshSave() {
  return {
    unlocked: 1,          // story levels unlocked (1..6)
    stars: {},            // sceneId -> 0..3
    coins: 40,
    upgrades: { hint: 0, charm: 0, lens: 0 },
    bestEndless: 0,
    bestBlitz: 0,
    muted: false,
  };
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshSave();
    const parsed = JSON.parse(raw);
    const base = freshSave();
    return {
      ...base, ...parsed,
      upgrades: { ...base.upgrades, ...(parsed.upgrades || {}) },
      stars: parsed.stars || {},
    };
  } catch {
    return freshSave();
  }
}

export function storeSave(save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* play on */ }
}

/** Stars for a finished story level: speed and accuracy both count. */
export function starsFor(timeLeft, timeTotal, misses) {
  const frac = timeTotal > 0 ? timeLeft / timeTotal : 0;
  if (frac >= 0.42 && misses <= 1) return 3;
  if (frac >= 0.18 && misses <= 4) return 2;
  return 1;
}
