# Lantern Twins — Spot the Odd Detail

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wayangprint/makefun-best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wayangprint/makefun-best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

Two lantern-lit pictures hang side by side. They look identical — but in the
twin, a few details have quietly changed: a lantern swapped colour, a gull
joined the sky, a window went dark. Find every difference before the light
runs out.

Every picture is painted in code on a canvas — no image files, no downloads,
no network. The game runs offline in desktop Chrome from plain static files.

## How to play

- **Mouse:** click either picture where it differs from the other. A ring and
  a check mark the find on both pictures; a wrong click costs 5 seconds and
  50 points.
- **Keyboard:** arrow keys move the crosshair, **Enter** marks a spot,
  **Tab** swaps picture, **H** spends a hint, **P** pauses, **M** mutes,
  **Esc** returns to the menu. Number keys pick a story scene in the menu.
- The big counter at the top always shows how many differences remain; the
  pips at the bottom track the ones you have found. Streaks build a combo
  multiplier, and the timer bar turns red in the last seconds.

## Modes and progression

- **Story** — six hand-drawn scenes in order: Harbor Dawn, Night Market,
  Alpine Village, Desert Oasis, Rainforest Temple, and the boss level,
  The Observatory Dome (8 whisper-quiet differences, shortest clock).
  Clearing a scene earns 1–3 stars and coins and unlocks the next.
- **Endless Drift** — random scenes chain forever with a random subset of
  each scene's differences; clearing one adds time and a hint.
- **Blitz** — 60 seconds on the clock, +3 seconds per find, scenes keep
  coming until time dies.
- **Lantern Shop** — spend coins between hunts on Extra Hints, a Time Charm
  (+15 seconds a level) and a Wide Lens (forgiving clicks). Progress, stars,
  coins and best scores persist in the browser.

Hints make the lanterns glow around one unfound difference for a couple of
seconds. All sound — find chimes that rise with your combo, miss thuds, win
arpeggios — is synthesised live with WebAudio.

## Run it

```sh
node serve.ts        # serves game/ on http://localhost:8080
```

Or open `game/index.html` through any static file server. `main.ts` is the
make.fun hand-in program: it copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` there.

## Layout

- `game/src/scenes.js` — the six twin pictures and their difference data
- `game/src/paint.js` — the tiny canvas painting kit every scene is drawn with
- `game/src/main.js` — screens, hunt logic, HUD, input
- `game/src/state.js` — progression, coins, shop upgrades, saving
- `game/src/audio.js` — WebAudio-synthesised sound effects

MIT licensed — see `LICENSE`.
