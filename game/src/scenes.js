// scenes.js — the six hand-drawn twin pictures of Lantern Twins.
// Each scene paints a rich base picture, then its differences: every difference
// knows its centre (panel space 560x440), its click radius, a name for the
// "found it" toast, and how to paint itself in the original (v=0) and in the
// twin (v=1). Differences hide inside crowds of repeated detail — windows,
// lanterns, crates, stars — so they are fair, but never the first thing seen.

import {
  PW, PH, rr, fillRR, circ, ring, ell, tri, poly, line, curve, skyGrad, glow,
  star, cloud, gull, lantern, litWindow, crate, barrel, pine, text, seeded,
} from './paint.js';

const D = (x, y, label, paint, r = 30) => ({ x, y, r, label, paint });

/* ------------------------------------------------ 1 · Harbor Dawn ------- */
function harborBase(c) {
  skyGrad(c, [[0, '#2e4a7a'], [0.45, '#e8836b'], [0.72, '#f7c873'], [1, '#f7c873']]);
  glow(c, 392, 196, 120, 'rgba(255,214,130,0.55)');
  circ(c, 392, 196, 34, '#ffe9b0');
  cloud(c, 110, 58, 1, 'rgba(255,220,200,0.85)');
  cloud(c, 300, 42, 0.75, 'rgba(255,205,190,0.7)');
  cloud(c, 492, 84, 0.85, 'rgba(255,220,200,0.8)');
  gull(c, 84, 116, 0.9, '#33415e'); gull(c, 196, 92, 0.7, '#33415e');
  gull(c, 452, 52, 0.8, '#33415e');
  poly(c, [[0, 252], [120, 206], [250, 244], [360, 218], [560, 252], [560, 300], [0, 300]], '#5d5a7d');
  // sea
  const g = c.createLinearGradient(0, 268, 0, PH);
  g.addColorStop(0, '#e8976a'); g.addColorStop(0.25, '#7d7fa8'); g.addColorStop(1, '#33477a');
  c.fillStyle = g; c.fillRect(0, 268, PW, PH - 268);
  const rnd = seeded(7);
  for (let i = 0; i < 46; i++) {
    const y = 278 + rnd() * 140, x = rnd() * PW, w = 14 + rnd() * 42;
    line(c, x, y, x + w, y, rnd() > 0.55 ? 'rgba(255,220,160,0.5)' : 'rgba(190,205,240,0.35)', 2.5);
  }
  // lighthouse rock + tower (band is a difference)
  poly(c, [[428, 300], [470, 262], [522, 262], [548, 300]], '#4a4258');
  poly(c, [[462, 266], [468, 150], [500, 150], [506, 266]], '#f2ead8');
  poly(c, [[465, 222], [503, 222], [505, 248], [463, 248]], '#c94f38');
  fillRR(c, 464, 128, 40, 24, 3, '#33415e');
  circ(c, 484, 140, 8, '#ffe9a0'); glow(c, 484, 140, 44, 'rgba(255,230,150,0.6)');
  tri(c, 458, 130, 510, 130, 484, 106, '#c94f38');
  litWindow(c, 477, 196, 13, 17, true);
  // harbour houses, left
  const houses = [[8, 196, 74, 76, '#e8b07d', '#8a4a3a'], [86, 212, 62, 60, '#d98d68', '#6e3b4a']];
  for (const [x, y, w, h, wall, roof] of houses) {
    fillRR(c, x, y, w, h, 3, wall);
    tri(c, x - 6, y + 2, x + w + 6, y + 2, x + w / 2, y - 30, roof);
  }
  litWindow(c, 22, 214, 15, 19, true); litWindow(c, 52, 214, 15, 19, false);
  litWindow(c, 100, 228, 14, 18, true); litWindow(c, 124, 228, 14, 18, true);
  fillRR(c, 34, 244, 17, 28, 7, '#5b3d26');
  // string of lanterns over the dock
  curve(c, 150, 150, 300, 196, 452, 142, 'rgba(40,30,40,0.7)', 2);
  const lampCols = ['#ffb84d', '#ff7d6b', '#ffd98a', '#ff9d5c', '#ffb84d', '#ff7d6b'];
  lampCols.forEach((col, i) => {
    const t = 0.08 + i * 0.17;
    const x = 150 + (452 - 150) * t;
    const y = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 196 + t * t * 142;
    if (i !== 3) lantern(c, x, y + 14, 10, col);
  });
  // fishing boat (sail emblem + mast flag are differences)
  poly(c, [[168, 336], [268, 336], [248, 366], [188, 366]], '#7d3b2e');
  fillRR(c, 164, 328, 108, 10, 3, '#a9743f');
  line(c, 218, 330, 218, 222, '#5b3d26', 5);
  poly(c, [[224, 238], [224, 322], [266, 322]], '#f6ecd8');
  poly(c, [[212, 248], [212, 322], [182, 322]], '#e8d9bc');
  line(c, 218, 330, 262, 344, 'rgba(60,40,30,0.6)', 2);
  circ(c, 196, 348, 5, '#ffd98a'); circ(c, 218, 350, 5, '#ffd98a'); circ(c, 240, 348, 5, '#ffd98a');
  // small boat right
  poly(c, [[330, 372], [404, 372], [390, 392], [344, 392]], '#3e5c76');
  line(c, 367, 370, 367, 306, '#5b3d26', 4);
  poly(c, [[372, 316], [372, 366], [398, 366]], '#dfe8f2');
  // dock foreground
  c.fillStyle = '#6e4a2f'; c.fillRect(0, 398, PW, 42);
  for (let x = 6; x < PW; x += 46) line(c, x, 400, x, 438, 'rgba(40,24,14,0.55)', 3);
  line(c, 0, 398, PW, 398, '#8a5f3a', 5);
  crate(c, 150, 362, 38); crate(c, 160, 330, 32, '#b9834c');
  barrel(c, 472, 368, 34, 44); barrel(c, 508, 374, 30, 38, '#7d5228');
  circ(c, 306, 414, 13, '#c9b18a'); ring(c, 306, 414, 9, '#a98f63', 3); ring(c, 306, 414, 5, '#a98f63', 2.5);
}

const harbor = {
  id: 'harbor', name: 'Harbor Dawn', sub: 'First light over the fishing boats',
  time: 150, count: 5, accent: '#ffb84d',
  base: harborBase,
  diffs: [
    D(150, 74, 'An extra gull joined the sky', (c, v) => { if (v) gull(c, 150, 74, 0.85, '#33415e'); }),
    D(484, 168, 'The lighthouse band changed colour', (c, v) => {
      poly(c, [[467, 156], [501, 156], [502, 182], [466, 182]], v ? '#2e8b8b' : '#c94f38');
    }),
    D(238, 292, 'The sail emblem is not the same', (c, v) => {
      if (v) star(c, 238, 292, 13, '#c94f38'); else circ(c, 238, 292, 11, '#2e6b8b');
      if (!v) circ(c, 238, 292, 5, '#f6ecd8');
    }),
    D(62, 382, 'The crate stencil changed', (c, v) => {
      crate(c, 40, 360, 44);
      if (v) { // anchor
        line(c, 62, 368, 62, 394, '#f2ead8', 4); ring(c, 62, 366, 5, '#f2ead8', 3);
        curve(c, 48, 386, 62, 400, 76, 386, '#f2ead8', 4);
      } else { // fish
        ell(c, 60, 382, 14, 7, '#f2ead8'); tri(c, 72, 382, 82, 374, 82, 390, '#f2ead8');
        circ(c, 52, 380, 2.2, '#7d5228');
      }
    }),
    D(122, 246, 'A cottage window went dark', (c, v) => litWindow(c, 114, 236, 16, 20, !v)),
    D(341, 190, 'One dock lantern changed colour', (c, v) => lantern(c, 341, 190, 10, v ? '#ff6fa5' : '#ff9d5c')),
    D(428, 388, 'A barrel vanished from the dock', (c, v) => { if (!v) barrel(c, 412, 366, 33, 44); }),
    D(232, 228, 'The mast flag changed', (c, v) => {
      if (v) poly(c, [[218, 220], [250, 226], [218, 234]], '#2e6b8b');
      else poly(c, [[218, 220], [244, 227], [218, 234]], '#c94f38');
    }),
  ],
};

/* ------------------------------------------------ 2 · Night Market ------ */
function marketBase(c) {
  skyGrad(c, [[0, '#141b3d'], [0.55, '#2b2a5e'], [1, '#4a2f5e']]);
  const rnd = seeded(21);
  for (let i = 0; i < 70; i++) circ(c, rnd() * PW, rnd() * 190, rnd() * 1.7 + 0.6, 'rgba(255,244,214,0.8)');
  glow(c, 74, 62, 70, 'rgba(255,240,200,0.35)');
  circ(c, 74, 62, 26, '#f6ecd0'); circ(c, 86, 54, 22, '#1d2450');
  poly(c, [[0, 250], [140, 214], [300, 242], [440, 210], [560, 244], [560, 440], [0, 440]], '#241d42');
  // rooftops silhouette
  poly(c, [[0, 268], [60, 238], [120, 268], [180, 240], [250, 268], [330, 236], [410, 268], [480, 242], [560, 268], [560, 300], [0, 300]], '#1a1533');
  for (let i = 0; i < 12; i++) litWindow(c, 18 + i * 46, 262 + (i % 3) * 4, 10, 13, i % 4 !== 2, '#120e26');
  // two strings of festival bulbs
  for (const [y0, sag] of [[96, 44], [140, 52]]) {
    curve(c, -6, y0, PW / 2, y0 + sag * 2, PW + 6, y0 - 8, 'rgba(10,8,24,0.8)', 2);
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = -6 + (PW + 12) * t;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
      if (y0 === 140 && i === 10) continue; // difference bulb
      circ(c, x, y + 7, 4.6, ['#ffb84d', '#ff7d6b', '#7dd8c9', '#ffd98a'][i % 4]);
      glow(c, x, y + 7, 15, 'rgba(255,190,100,0.28)');
    }
  }
  // ground
  c.fillStyle = '#33264f'; c.fillRect(0, 392, PW, 48);
  for (let x = 10; x < PW; x += 52) ell(c, x, 416, 22, 5, 'rgba(255,210,150,0.10)');
  // left stall (awning + sign are differences)
  fillRR(c, 36, 300, 150, 96, 4, '#5e3a4a');
  fillRR(c, 48, 318, 126, 52, 3, '#2b1d33');
  for (let i = 0; i < 5; i++) lantern(c, 66 + i * 26, 338, 9, ['#ff8a5c', '#ffd98a', '#ff6fa5'][i % 3]);
  fillRR(c, 44, 372, 134, 12, 3, '#7d5228');
  crate(c, 52, 384, 30, '#8a5a33'); crate(c, 140, 386, 28, '#8a5a33');
  // middle stall, fruit (pile colour is a difference)
  fillRR(c, 216, 306, 140, 90, 4, '#3f4a6e');
  poly(c, [[206, 308], [366, 308], [344, 272], [228, 272]], '#2e8b8b');
  for (let i = 0; i < 6; i++) poly(c, [[222 + i * 22, 306], [233 + i * 22, 306], [230 + i * 22, 278], [226 + i * 22, 278]], i % 2 ? '#f2ead8' : '#2e8b8b');
  fillRR(c, 224, 356, 124, 12, 3, '#7d5228');
  for (const [x, col] of [[244, '#e85d4a'], [286, '#ffb84d'], [328, '#9ed16b']]) {
    for (let i = 0; i < 6; i++) circ(c, x + (i % 3) * 13 - 13, 348 - Math.floor(i / 3) * 11, 7.5, col);
  }
  lantern(c, 232, 326, 10, '#ffd98a'); lantern(c, 342, 326, 10, '#ff8a5c');
  // right stall (curtain window is a difference)
  fillRR(c, 392, 298, 140, 98, 4, '#6e3b4a');
  poly(c, [[382, 300], [542, 300], [518, 262], [406, 262]], '#c94f38');
  for (let i = 0; i < 6; i++) poly(c, [[390 + i * 24, 298], [402 + i * 24, 298], [400 + i * 24, 268], [394 + i * 24, 268]], i % 2 ? '#f6ecd8' : '#c94f38');
  fillRR(c, 402, 368, 120, 12, 3, '#7d5228');
  for (let i = 0; i < 4; i++) { fillRR(c, 414 + i * 28, 340, 16, 28, 4, ['#7dd8c9', '#ffb84d', '#ff6fa5', '#9ed16b'][i]); }
  lantern(c, 404, 322, 10, '#ff6fa5'); lantern(c, 520, 322, 10, '#ffd98a');
  // hanging lantern column centre-top
  lantern(c, 286, 196, 15, '#ff8a5c'); lantern(c, 286, 238, 12, '#ffd98a');
  line(c, 286, 150, 286, 180, 'rgba(10,8,24,0.8)', 2);
  // crowd silhouettes
  for (const [x, s] of [[196, 1], [372, 0.9], [108, 0.8]]) {
    circ(c, x, 398, 9 * s, '#17122c');
    poly(c, [[x - 13 * s, 440], [x - 9 * s, 406], [x + 9 * s, 406], [x + 13 * s, 440]], '#17122c');
  }
}

const market = {
  id: 'market', name: 'Night Market', sub: 'Lanterns, fruit stalls and one sly cat',
  time: 140, count: 6, accent: '#ff8a5c',
  base: marketBase,
  diffs: [
    D(404, 176, 'A festival bulb changed colour', (c, v) => {
      const col = v ? '#ff4d6d' : '#7dd8c9';
      circ(c, 404, 176, 5.2, col); glow(c, 404, 176, 18, 'rgba(255,190,100,0.35)');
    }),
    D(111, 284, 'The awning stripes changed', (c, v) => {
      poly(c, [[26, 302], [196, 302], [172, 262], [50, 262]], v ? '#7d4a9e' : '#e8836b');
      for (let i = 0; i < 7; i++) {
        poly(c, [[36 + i * 22, 300], [47 + i * 22, 300], [44 + i * 22, 268], [40 + i * 22, 268]],
          i % 2 ? '#f6ecd8' : (v ? '#7d4a9e' : '#e8836b'));
      }
    }),
    D(111, 240, 'The stall sign glyph changed', (c, v) => {
      line(c, 111, 214, 111, 226, '#120e26', 3);
      fillRR(c, 84, 226, 54, 30, 5, '#f2d492');
      c.strokeStyle = '#8a5a33'; c.lineWidth = 3; rr(c, 84, 226, 54, 30, 5); c.stroke();
      if (v) poly(c, [[111, 232], [122, 241], [111, 250], [100, 241]], '#c94f38');
      else circ(c, 111, 241, 8, '#c94f38');
    }),
    D(286, 340, 'A fruit pile changed colour', (c, v) => {
      const col = v ? '#b678e8' : '#ffb84d';
      for (let i = 0; i < 6; i++) circ(c, 286 + (i % 3) * 13 - 13, 348 - Math.floor(i / 3) * 11, 7.5, col);
      circ(c, 286, 326, 7.5, col);
    }),
    D(462, 330, 'The stall curtain opened', (c, v) => {
      fillRR(c, 436, 310, 52, 42, 3, '#2b1d33');
      if (v) { fillRR(c, 440, 314, 20, 34, 2, '#ffd98a'); glow(c, 450, 331, 30, 'rgba(255,205,110,0.3)'); }
      else { fillRR(c, 440, 314, 44, 34, 2, '#8a4a6e'); line(c, 462, 314, 462, 348, '#6e3b58', 3); }
    }),
    D(516, 404, 'The market cat flicked its tail', (c, v) => {
      ell(c, 512, 412, 17, 11, '#17122c'); circ(c, 496, 402, 9, '#17122c');
      tri(c, 490, 396, 494, 386, 498, 395, '#17122c'); tri(c, 498, 395, 503, 386, 505, 396, '#17122c');
      circ(c, 493, 402, 1.8, '#ffd98a'); circ(c, 499, 402, 1.8, '#ffd98a');
      if (v) curve(c, 528, 410, 544, 398, 540, 382, '#17122c', 6);
      else curve(c, 528, 414, 546, 416, 550, 404, '#17122c', 6);
    }),
    D(74, 62, 'A moon crater appeared', (c, v) => { if (v) circ(c, 64, 70, 5, '#d9c99a'); }),
    D(196, 384, 'A lantern went missing', (c, v) => { if (!v) lantern(c, 196, 384, 11, '#7dd8c9'); }),
  ],
};

/* ------------------------------------------------ 3 · Alpine Village ---- */
function alpineBase(c) {
  skyGrad(c, [[0, '#7db8dd'], [0.6, '#cfe8f4'], [1, '#eef6fa']]);
  glow(c, 496, 58, 80, 'rgba(255,240,190,0.7)'); circ(c, 496, 58, 24, '#fff3c4');
  cloud(c, 120, 54, 0.9, 'rgba(255,255,255,0.92)');
  cloud(c, 330, 40, 0.7, 'rgba(255,255,255,0.85)');
  // peaks
  poly(c, [[-20, 280], [110, 96], [240, 280]], '#8fb3cc');
  poly(c, [[70, 156], [110, 96], [152, 156], [128, 140], [110, 158], [92, 140]], '#ffffff');
  poly(c, [[150, 280], [300, 70], [450, 280]], '#7ba3c4');
  poly(c, [[252, 138], [300, 70], [350, 138], [322, 118], [300, 140], [276, 118]], '#ffffff');
  poly(c, [[380, 280], [500, 130], [600, 280]], '#8fb3cc');
  poly(c, [[462, 178], [500, 130], [540, 178], [518, 162], [500, 180], [482, 162]], '#ffffff');
  // snow field
  c.fillStyle = '#f4f9fc'; c.fillRect(0, 272, PW, PH - 272);
  ell(c, 120, 300, 190, 30, '#e6f0f7'); ell(c, 460, 316, 180, 34, '#e9f2f8');
  const rnd = seeded(33);
  for (let i = 0; i < 40; i++) circ(c, rnd() * PW, rnd() * 240, 1.8, 'rgba(255,255,255,0.85)');
  // pines back row
  pine(c, 36, 306, 0.9); pine(c, 522, 300, 1); pine(c, 478, 314, 0.75, '#2a6b52');
  pine(c, 84, 322, 0.65, '#2a6b52');
  // chalets
  function chalet(x, y, w, wall, roof) {
    fillRR(c, x, y, w, 74, 3, wall);
    poly(c, [[x - 14, y + 4], [x + w + 14, y + 4], [x + w / 2, y - 42]], roof);
    poly(c, [[x - 14, y + 4], [x + w + 14, y + 4], [x + w / 2, y - 42], [x + w / 2, y - 30], [x + 6, y + 2]], 'rgba(255,255,255,0.85)');
    fillRR(c, x + w - 26, y - 44, 13, 26, 2, '#8a6a52');
  }
  chalet(120, 272, 128, '#a9743f', '#6e3b2e');
  chalet(330, 284, 112, '#b9834c', '#5d4a6e');
  litWindow(c, 140, 292, 17, 21, true); litWindow(c, 206, 292, 17, 21, true);
  litWindow(c, 348, 302, 16, 20, true); litWindow(c, 404, 302, 16, 20, false);
  fillRR(c, 172, 306, 22, 40, 9, '#5b3d26'); circ(c, 189, 327, 2.6, '#ffd98a');
  fillRR(c, 374, 316, 20, 42, 8, '#4a3423');
  // fence
  for (let x = 16; x < 540; x += 34) fillRR(c, x, 372, 7, 30, 2, '#8a6a52');
  line(c, 8, 380, 552, 380, '#8a6a52', 5); line(c, 8, 394, 552, 394, '#8a6a52', 5);
  // path + footprints
  poly(c, [[238, 440], [262, 356], [300, 356], [348, 440]], '#e2edf5');
  for (let i = 0; i < 5; i++) {
    ell(c, 272 + (i % 2) * 16, 428 - i * 16, 5, 8, '#c8dcea', 0.3);
  }
  // snowman (scarf is a difference)
  circ(c, 486, 398, 24, '#ffffff'); circ(c, 486, 362, 17, '#ffffff'); circ(c, 486, 334, 12.5, '#ffffff');
  circ(c, 482, 332, 1.9, '#33415e'); circ(c, 490, 332, 1.9, '#33415e');
  tri(c, 486, 336, 486, 340, 500, 338, '#e8833a');
  circ(c, 486, 358, 2.4, '#33415e'); circ(c, 486, 368, 2.4, '#33415e');
  line(c, 472, 356, 448, 340, '#7d5228', 4); line(c, 500, 356, 522, 342, '#7d5228', 4);
  // sled + logs
  crate(c, 52, 396, 34, '#9c6b3f');
  for (let i = 0; i < 3; i++) { circ(c, 62 + i * 12, 390, 7, '#c9a06b'); ring(c, 62 + i * 12, 390, 3.5, '#a97e4c', 2); }
  lantern(c, 282, 330, 10, '#ffb84d'); line(c, 282, 300, 282, 318, '#5b3d26', 4);
}

const alpine = {
  id: 'alpine', name: 'Alpine Village', sub: 'Snow, chalets and chimney smoke',
  time: 135, count: 6, accent: '#7db8dd',
  base: alpineBase,
  diffs: [
    D(228, 196, 'A chimney puff went missing', (c, v) => {
      const puffs = v ? [[228, 214, 10], [236, 196, 13]] : [[228, 214, 10], [236, 196, 13], [248, 176, 16]];
      for (const [x, y, r] of puffs) circ(c, x, y, r, 'rgba(255,255,255,0.92)');
    }),
    D(486, 348, 'The snowman swapped his scarf', (c, v) => {
      const col = v ? '#2e8b8b' : '#c94f38';
      fillRR(c, 472, 343, 28, 9, 4, col); fillRR(c, 494, 350, 9, 20, 3, col);
    }),
    D(214, 302, 'A chalet window went dark', (c, v) => litWindow(c, 206, 292, 17, 21, !v)),
    D(36, 214, 'The pine lost its star', (c, v) => { if (!v) star(c, 36, 212, 11, '#ffd94d'); }),
    D(128, 404, 'The sled changed colour', (c, v) => {
      const col = v ? '#2e6b8b' : '#c94f38';
      fillRR(c, 104, 398, 52, 8, 3, col);
      line(c, 102, 416, 160, 416, '#7d5228', 4);
      curve(c, 160, 416, 172, 412, 170, 402, '#7d5228', 4);
      line(c, 112, 406, 112, 415, '#7d5228', 4); line(c, 146, 406, 146, 415, '#7d5228', 4);
    }),
    D(386, 262, 'The icicles grew longer', (c, v) => {
      const len = v ? 26 : 14;
      for (let i = 0; i < 5; i++) tri(c, 352 + i * 17, 290, 360 + i * 17, 290, 356 + i * 17, 290 + len - (i % 2) * 5, '#cfe8f4');
    }, 34),
    D(318, 362, 'A robin landed on the fence', (c, v) => {
      if (!v) return;
      ell(c, 318, 362, 10, 8, '#6e5540'); circ(c, 310, 356, 6.5, '#6e5540');
      circ(c, 312, 360, 5, '#e85d4a'); tri(c, 304, 356, 298, 358, 304, 360, '#e8a33a');
      circ(c, 309, 355, 1.6, '#1c2436'); line(c, 326, 360, 336, 354, '#6e5540', 4);
    }),
    D(96, 348, 'The signpost arrow flipped', (c, v) => {
      fillRR(c, 93, 332, 6, 44, 2, '#7d5228');
      if (v) poly(c, [[70, 330], [104, 330], [114, 338], [104, 346], [70, 346]], '#a9743f');
      else poly(c, [[122, 330], [88, 330], [78, 338], [88, 346], [122, 346]], '#a9743f');
      circ(c, 96, 338, 3, '#5b3d26');
    }),
  ],
};

/* ------------------------------------------------ 4 · Desert Oasis ------ */
function oasisBase(c) {
  skyGrad(c, [[0, '#f2a65a'], [0.5, '#f7c873'], [1, '#f9e2ae']]);
  glow(c, 96, 76, 96, 'rgba(255,230,160,0.8)'); circ(c, 96, 76, 30, '#fff0bc');
  cloud(c, 330, 58, 0.8, 'rgba(255,238,210,0.85)');
  cloud(c, 488, 96, 0.65, 'rgba(255,238,210,0.75)');
  gull(c, 250, 92, 0.8, '#8a5a3a'); gull(c, 420, 64, 0.65, '#8a5a3a');
  poly(c, [[0, 250], [160, 196], [340, 244], [560, 200], [560, 440], [0, 440]], '#e8a860');
  poly(c, [[0, 320], [200, 268], [420, 316], [560, 282], [560, 440], [0, 440]], '#dda050');
  const rnd = seeded(47);
  for (let i = 0; i < 26; i++) curve(c, rnd() * PW, 300 + rnd() * 130, rnd() * PW, 296 + rnd() * 130, rnd() * PW, 300 + rnd() * 130, 'rgba(160,100,40,0.25)', 2);
  // pond
  ell(c, 392, 392, 118, 34, '#3e8b9e'); ell(c, 392, 388, 104, 28, '#57b8c4');
  ell(c, 356, 384, 40, 9, 'rgba(255,240,200,0.55)');
  for (const [x, y] of [[330, 398], [452, 404], [410, 378]]) ell(c, x, y, 15, 5, '#2e7d6b');
  // palms (coconuts are a difference on the tall one)
  function palm(x, y, s, lean) {
    curve(c, x, y, x + lean * 20 * s, y - 70 * s, x + lean * 34 * s, y - 118 * s, '#8a5a33', 11 * s);
    const tx = x + lean * 34 * s, ty = y - 118 * s;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.08 + i * 0.14);
      curve(c, tx, ty, tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 40 * s - 8,
        tx + Math.cos(a) * 78 * s, ty - Math.sin(a) * 26 * s + 22 * s, '#2e7d4f', 6 * s);
    }
    return [tx, ty];
  }
  palm(478, 392, 1.05, -1); palm(300, 366, 0.8, 1); palm(64, 340, 0.7, 1);
  // tent (stripe is a difference)
  poly(c, [[96, 376], [150, 288], [204, 376]], '#b5542e');
  poly(c, [[150, 288], [204, 376], [172, 376]], '#9c4526');
  poly(c, [[136, 376], [150, 330], [164, 376]], '#4a2b1c');
  line(c, 150, 288, 150, 266, '#7d5228', 4);
  crate(c, 210, 372, 32, '#a9743f'); barrel(c, 248, 376, 28, 38);
  // camel silhouette (saddle is a difference)
  ell(c, 150, 420, 42, 17, '#8a5a33');
  ell(c, 138, 404, 15, 13, '#8a5a33'); ell(c, 166, 404, 14, 12, '#8a5a33');
  curve(c, 186, 414, 204, 396, 202, 378, '#8a5a33', 13);
  ell(c, 206, 374, 13, 8, '#8a5a33', -0.4);
  for (const x of [122, 142, 168, 184]) line(c, x, 430, x - 2, 440, '#8a5a33', 7);
  curve(c, 108, 414, 98, 428, 100, 440, '#8a5a33', 5);
  circ(c, 210, 372, 2, '#33241a');
  // pots + rocks
  for (const [x, col] of [[64, '#c96f3a'], [88, '#a8542e']]) {
    ell(c, x, 404, 13, 17, col); fillRR(c, x - 7, 384, 14, 7, 2, col);
  }
  poly(c, [[512, 428], [534, 406], [556, 428]], '#b98a5e');
  poly(c, [[16, 434], [36, 416], [56, 434]], '#c49a68');
  lantern(c, 232, 330, 10, '#ffd98a'); line(c, 232, 302, 232, 318, '#7d5228', 4);
}

const oasis = {
  id: 'oasis', name: 'Desert Oasis', sub: 'Palms, a patient camel and still water',
  time: 130, count: 7, accent: '#f2a65a',
  base: oasisBase,
  diffs: [
    D(444, 272, 'The palm lost a coconut', (c, v) => {
      circ(c, 436, 276, 8, '#6e4a26'); circ(c, 452, 278, 8, '#7d552c');
      if (!v) circ(c, 444, 264, 8, '#6e4a26');
    }),
    D(150, 322, 'The tent stripe changed', (c, v) => {
      poly(c, [[124, 340], [150, 296], [176, 340], [162, 340], [150, 314], [138, 340]], v ? '#2e8b8b' : '#f2d492');
    }),
    D(152, 400, 'The camel saddle changed colour', (c, v) => {
      fillRR(c, 134, 392, 38, 15, 4, v ? '#7d4a9e' : '#c94f38');
      for (let i = 0; i < 4; i++) circ(c, 142 + i * 9, 400, 2.6, '#f2d492');
    }),
    D(150, 272, 'The tent flag changed', (c, v) => {
      if (v) poly(c, [[150, 266], [176, 271], [150, 278]], '#2e8b8b');
      else poly(c, [[150, 266], [172, 272], [150, 278]], '#f2d492');
    }),
    D(392, 392, 'A ripple ring appeared', (c, v) => {
      if (v) { ell(c, 392, 392, 34, 10, 'rgba(0,0,0,0)'); c.beginPath(); c.ellipse(392, 392, 34, 10, 0, 0, Math.PI * 2); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3; c.stroke(); }
    }),
    D(516, 356, 'The cactus bloomed', (c, v) => {
      fillRR(c, 508, 330, 17, 62, 8, '#2e7d4f');
      fillRR(c, 492, 348, 12, 30, 6, '#2e7d4f'); fillRR(c, 492, 368, 24, 11, 5, '#2e7d4f');
      if (v) { for (let i = 0; i < 5; i++) circ(c, 516 + Math.cos(i * 1.26) * 7, 324 + Math.sin(i * 1.26) * 7, 5.5, '#ff6fa5'); circ(c, 516, 324, 4.5, '#ffd94d'); }
    }),
    D(76, 404, 'A pot pattern changed', (c, v) => {
      if (v) { line(c, 54, 398, 98, 398, '#f2d492', 3.5); line(c, 54, 410, 98, 410, '#f2d492', 3.5); }
      else for (let i = 0; i < 3; i++) circ(c, 64 + i * 12, 404, 3.4, '#f2d492');
    }),
    D(330, 140, 'A desert bird joined', (c, v) => { if (v) gull(c, 330, 140, 0.75, '#8a5a3a'); }),
  ],
};

/* ------------------------------------------------ 5 · Rainforest Temple - */
function templeBase(c) {
  skyGrad(c, [[0, '#bfe3c8'], [0.5, '#7fc48f'], [1, '#4a8b5e']]);
  glow(c, 500, 52, 90, 'rgba(255,248,200,0.75)'); circ(c, 500, 52, 24, '#fff6c8');
  poly(c, [[0, 300], [90, 190], [200, 300]], '#3e7d52');
  poly(c, [[360, 300], [470, 180], [580, 300]], '#35704a');
  // temple pyramid
  const steps = [[150, 392, 260, 34], [172, 358, 216, 34], [194, 324, 172, 34], [216, 290, 128, 34], [238, 256, 84, 34]];
  steps.forEach(([x, y, w, h], i) => {
    fillRR(c, x, y, w, h, 3, i % 2 ? '#9c968a' : '#aca496');
    line(c, x, y + 4, x + w, y + 4, 'rgba(70,64,54,0.5)', 3);
    for (let gx = x + 18; gx < x + w - 8; gx += 34) line(c, gx, y + 8, gx, y + h - 5, 'rgba(70,64,54,0.35)', 2.5);
  });
  fillRR(c, 252, 214, 56, 44, 3, '#8f887a');
  tri(c, 244, 216, 316, 216, 280, 188, '#7d7668');
  fillRR(c, 268, 226, 24, 32, 10, '#2b332a');
  // stairs
  for (let i = 0; i < 6; i++) fillRR(c, 262 - i * 3, 258 + i * 27, 36 + i * 6, 9, 2, '#8f887a');
  // waterfall right
  poly(c, [[452, 250], [492, 250], [500, 420], [444, 420]], '#a8ddef');
  for (let i = 0; i < 4; i++) line(c, 460 + i * 10, 258, 456 + i * 11, 412, 'rgba(255,255,255,0.75)', 4);
  ell(c, 472, 424, 52, 13, '#cfeef7');
  poly(c, [[428, 420], [452, 330], [470, 420]], '#35704a');
  poly(c, [[492, 420], [512, 340], [534, 420]], '#3e7d52');
  // jungle floor + big leaves
  c.fillStyle = '#2e6b42'; c.fillRect(0, 420, PW, 20);
  function leaf(x, y, s, col, rot) { ell(c, x, y, 34 * s, 12 * s, col, rot); }
  leaf(40, 400, 1.2, '#2e7d4f', -0.6); leaf(70, 424, 1.3, '#357f52', -0.2);
  leaf(520, 398, 1.1, '#2e7d4f', 0.6); leaf(120, 428, 1.1, '#2a6b45', -0.35);
  leaf(430, 430, 1.2, '#357f52', 0.25);
  // vines from top
  for (const x of [60, 150, 410, 500]) {
    curve(c, x, 0, x + 16, 70, x - 6, 140, '#2e6b42', 4);
    for (let i = 0; i < 4; i++) ell(c, x + (i % 2 ? 12 : -12), 34 + i * 32, 13, 6, '#3e9e5f', i % 2 ? 0.6 : -0.6);
  }
  // totem left (eye is a difference)
  fillRR(c, 86, 300, 34, 122, 8, '#7d5a38');
  circ(c, 103, 322, 15, '#a9743f');
  ell(c, 103, 352, 13, 10, '#c94f38');
  tri(c, 92, 382, 114, 382, 103, 398, '#2e8b8b');
  fillRR(c, 92, 404, 22, 8, 3, '#f2d492');
  // stone head right of stairs
  fillRR(c, 356, 374, 44, 48, 10, '#9c968a');
  circ(c, 370, 392, 4, '#4a463e'); circ(c, 388, 392, 4, '#4a463e');
  line(c, 368, 408, 390, 408, '#4a463e', 4);
  // flowers + mushrooms
  for (const [x, y, col] of [[150, 420, '#ff6fa5'], [196, 434, '#ffd94d'], [330, 430, '#ff8a5c'], [404, 434, '#ff6fa5']]) {
    for (let i = 0; i < 5; i++) circ(c, x + Math.cos(i * 1.26) * 6, y + Math.sin(i * 1.26) * 6, 5, col);
    circ(c, x, y, 4, '#fff3c4');
  }
  for (const x of [238, 262]) {
    fillRR(c, x - 3, 418, 6, 12, 2, '#f2ead8');
    c.beginPath(); c.arc(x, 418, 11, Math.PI, 0); c.closePath(); c.fillStyle = '#c94f38'; c.fill();
    circ(c, x - 4, 412, 2.4, '#fff'); circ(c, x + 4, 410, 2, '#fff');
  }
  lantern(c, 330, 250, 10, '#ffd98a'); line(c, 330, 222, 330, 238, '#2e6b42', 3);
}

const temple = {
  id: 'temple', name: 'Rainforest Temple', sub: 'Stone steps under a green canopy',
  time: 120, count: 7, accent: '#7fc48f',
  base: templeBase,
  diffs: [
    D(180, 240, 'The parrot changed its wing', (c, v) => {
      line(c, 150, 262, 214, 252, '#6e4a26', 6);
      ell(c, 182, 238, 13, 19, '#2eb872', 0.25); circ(c, 190, 218, 10, '#2eb872');
      tri(c, 198, 216, 210, 221, 198, 226, '#f2d492');
      circ(c, 192, 216, 2.2, '#1c2436');
      ell(c, 178, 240, 8, 15, v ? '#3a7bd5' : '#e85d4a', 0.35);
      poly(c, [[172, 254], [182, 254], [176, 282]], v ? '#3a7bd5' : '#e85d4a');
    }),
    D(103, 322, 'The totem eye changed', (c, v) => {
      circ(c, 96, 320, 3.6, '#2b2118'); circ(c, 110, 320, 3.6, v ? '#ffd94d' : '#2b2118');
      curve(c, 94, 332, 103, 338, 112, 332, '#2b2118', 3);
    }),
    D(280, 206, 'A temple glyph appeared', (c, v) => {
      if (v) star(c, 280, 206, 10, '#ffd94d');
      else circ(c, 280, 206, 7, '#6e675c');
    }),
    D(472, 330, 'The waterfall split', (c, v) => {
      if (v) poly(c, [[464, 300], [482, 300], [486, 368], [460, 368]], '#7fc48f');
    }, 36),
    D(410, 150, 'A vine leaf went missing', (c, v) => {
      if (!v) ell(c, 422, 150, 15, 7, '#3e9e5f', 0.6);
    }),
    D(150, 420, 'A flower changed colour', (c, v) => {
      const col = v ? '#7dd8c9' : '#ff6fa5';
      for (let i = 0; i < 5; i++) circ(c, 150 + Math.cos(i * 1.26) * 6, 420 + Math.sin(i * 1.26) * 6, 5, col);
      circ(c, 150, 420, 4, '#fff3c4');
    }),
    D(250, 414, 'A mushroom sprouted', (c, v) => {
      if (!v) return;
      fillRR(c, 247, 416, 6, 12, 2, '#f2ead8');
      c.beginPath(); c.arc(250, 416, 11, Math.PI, 0); c.closePath(); c.fillStyle = '#7d4a9e'; c.fill();
      circ(c, 246, 410, 2.4, '#fff');
    }),
    D(452, 120, 'A butterfly arrived', (c, v) => {
      if (!v) return;
      ell(c, 443, 116, 10, 7, '#ff9d5c', -0.6); ell(c, 461, 116, 10, 7, '#ff9d5c', 0.6);
      ell(c, 445, 126, 8, 6, '#ff6fa5', 0.5); ell(c, 459, 126, 8, 6, '#ff6fa5', -0.5);
      ell(c, 452, 121, 3, 9, '#4a3423');
    }),
  ],
};

/* ------------------------------------------------ 6 · Observatory (boss)  */
function observatoryBase(c) {
  skyGrad(c, [[0, '#0a1030'], [0.6, '#18224e'], [1, '#26336b']]);
  const rnd = seeded(99);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * PW, y = rnd() * 300, r = rnd() * 1.8 + 0.5;
    circ(c, x, y, r, rnd() > 0.85 ? '#ffe9b0' : 'rgba(230,238,255,0.9)');
  }
  glow(c, 488, 64, 76, 'rgba(255,242,205,0.4)');
  circ(c, 488, 64, 25, '#f6ecd0'); circ(c, 478, 56, 5, '#ddd0aa'); circ(c, 496, 74, 4, '#ddd0aa');
  // milky way band
  for (let i = 0; i < 40; i++) {
    const t = rnd();
    circ(c, 40 + t * 430 + (rnd() - 0.5) * 46, 30 + t * 190 + (rnd() - 0.5) * 30, rnd() * 2.4 + 0.7, 'rgba(200,215,255,0.35)');
  }
  // constellation (one star is a difference)
  const pts = [[70, 90], [118, 64], [166, 96], [214, 70], [252, 112]];
  for (let i = 0; i < pts.length - 1; i++) line(c, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 'rgba(170,195,255,0.45)', 2);
  for (const [x, y] of pts) star(c, x, y, 7, '#ffe9b0', 4);
  // hill + pines
  poly(c, [[0, 360], [160, 306], [360, 332], [560, 300], [560, 440], [0, 440]], '#141c3d');
  pine(c, 34, 392, 1.05, '#0f2e2a', '#241a20'); pine(c, 76, 404, 0.8, '#123832', '#241a20');
  pine(c, 522, 388, 1.1, '#0f2e2a', '#241a20'); pine(c, 484, 402, 0.75, '#123832', '#241a20');
  // main dome building (slit + telescope are differences)
  fillRR(c, 196, 300, 168, 104, 6, '#3a4470');
  for (let i = 0; i < 4; i++) fillRR(c, 212 + i * 40, 318, 22, 30, 3, '#2b3358');
  litWindow(c, 216, 322, 15, 21, true, '#1c2344'); litWindow(c, 336, 322, 15, 21, true, '#1c2344');
  fillRR(c, 268, 356, 26, 48, 11, '#1c2344'); circ(c, 288, 381, 2.6, '#ffd98a');
  c.beginPath(); c.arc(280, 302, 86, Math.PI, 0); c.closePath();
  c.fillStyle = '#5d6b9e'; c.fill();
  c.beginPath(); c.arc(280, 302, 86, Math.PI, 0); c.strokeStyle = '#39436e'; c.lineWidth = 4; c.stroke();
  for (const a of [0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45]) {
    line(c, 280, 302, 280 + Math.cos(Math.PI + a) * -86, 302 - Math.sin(a) * 86, 'rgba(40,50,90,0.55)', 2.5);
  }
  // small dome left
  fillRR(c, 104, 344, 72, 60, 5, '#333d66');
  c.beginPath(); c.arc(140, 346, 38, Math.PI, 0); c.closePath(); c.fillStyle = '#4c5a8c'; c.fill();
  litWindow(c, 130, 362, 14, 19, true, '#1c2344');
  // antenna right (beacon is a difference)
  line(c, 440, 404, 440, 300, '#39436e', 6);
  line(c, 416, 404, 440, 340, '#39436e', 4); line(c, 464, 404, 440, 340, '#39436e', 4);
  c.beginPath(); c.arc(440, 322, 30, Math.PI * 0.15, Math.PI * 0.95); c.strokeStyle = '#8fa3d9'; c.lineWidth = 5; c.stroke();
  line(c, 440, 322, 458, 300, '#8fa3d9', 3.5);
  // path + lamps (one lamp colour is a difference)
  poly(c, [[252, 440], [272, 404], [292, 404], [322, 440]], '#232c52');
  for (const [x, y] of [[238, 420], [330, 420], [222, 396]]) {
    line(c, x, y + 14, x, y - 8, '#1c2344', 4);
    circ(c, x, y - 13, 6, '#ffd98a'); glow(c, x, y - 13, 24, 'rgba(255,214,140,0.35)');
  }
  // planet with ring, top-left area is constellation; planet mid-right sky
  circ(c, 392, 128, 17, '#e8a37c');
  ell(c, 392, 128, 17, 6, 'rgba(201,111,58,0.65)');
  c.beginPath(); c.ellipse(392, 130, 32, 9, -0.32, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(242,212,146,0.9)'; c.lineWidth = 4; c.stroke();
}

const observatory = {
  id: 'observatory', name: 'The Observatory Dome', sub: 'Boss level — eight whispers among the stars',
  time: 110, count: 8, accent: '#aebfff',
  base: observatoryBase,
  diffs: [
    D(166, 96, 'A constellation star faded', (c, v) => {
      if (v) circ(c, 166, 96, 3, 'rgba(230,238,255,0.55)');
      else star(c, 166, 96, 7, '#ffe9b0', 4);
    }),
    D(280, 252, 'The dome slit widened', (c, v) => {
      const w = v ? 30 : 17;
      poly(c, [[280 - w / 2, 302], [280 - w / 2 + 4, 222], [280 + w / 2 - 4, 222], [280 + w / 2, 302]], '#101736');
      line(c, 280 - w / 2, 302, 280 - w / 2 + 4, 222, '#8fa3d9', 3);
      line(c, 280 + w / 2, 302, 280 + w / 2 - 4, 222, '#8fa3d9', 3);
    }, 32),
    D(318, 238, 'The telescope tilted', (c, v) => {
      c.save(); c.translate(292, 262); c.rotate(v ? -0.62 : -0.42);
      fillRR(c, 0, -9, 74, 18, 8, '#c9d4f2');
      fillRR(c, 62, -11, 14, 22, 5, '#8fa3d9');
      fillRR(c, 18, -13, 10, 8, 2, '#5d6b9e');
      c.restore();
      circ(c, 292, 262, 8, '#39436e');
    }, 32),
    D(296, 332, 'An observatory window went dark', (c, v) => litWindow(c, 288, 321, 16, 22, !v, '#1c2344')),
    D(346, 407, 'A path lamp changed colour', (c, v) => {
      line(c, 346, 434, 346, 412, '#1c2344', 4);
      circ(c, 346, 407, 6, v ? '#7dd8c9' : '#ffd98a');
      glow(c, 346, 407, 24, v ? 'rgba(125,216,201,0.35)' : 'rgba(255,214,140,0.35)');
    }),
    D(120, 170, 'The comet grew a longer tail', (c, v) => {
      const len = v ? 74 : 44;
      const g = c.createLinearGradient(150, 158, 150 - len, 158 + len * 0.45);
      g.addColorStop(0, 'rgba(190,225,255,0.95)'); g.addColorStop(1, 'rgba(190,225,255,0)');
      c.strokeStyle = g; c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(150, 158); c.lineTo(150 - len, 158 + len * 0.45); c.stroke();
      circ(c, 150, 158, 6, '#eaf6ff'); glow(c, 150, 158, 26, 'rgba(190,225,255,0.5)');
    }, 36),
    D(392, 128, 'The ringed planet changed hue', (c, v) => {
      circ(c, 392, 128, 17, v ? '#8fd0c9' : '#e8a37c');
      ell(c, 392, 128, 17, 6, v ? 'rgba(46,139,139,0.65)' : 'rgba(201,111,58,0.65)');
      c.beginPath(); c.ellipse(392, 130, 32, 9, -0.32, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(242,212,146,0.9)'; c.lineWidth = 4; c.stroke();
    }),
    D(440, 292, 'The antenna beacon changed', (c, v) => {
      circ(c, 440, 292, 6, v ? '#ff4d6d' : '#7dd87d');
      glow(c, 440, 292, 24, v ? 'rgba(255,77,109,0.4)' : 'rgba(125,216,125,0.35)');
      line(c, 440, 298, 440, 306, '#39436e', 4);
    }),
  ],
};

export const SCENES = [harbor, market, alpine, oasis, temple, observatory];

/** Paint one panel: base picture, then each active difference in its variant. */
export function paintPanel(c, scene, variant, activeDiffs) {
  c.save();
  c.beginPath(); c.rect(0, 0, PW, PH); c.clip();
  scene.base(c);
  for (const d of activeDiffs) d.paint(c, variant);
  c.restore();
}
