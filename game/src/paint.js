// paint.js — tiny canvas painting kit for Lantern Twins.
// Every picture in the game is drawn with these primitives: no image files,
// no fonts, no downloads. Coordinates live in "panel space": 560 x 440.

export const PW = 560; // panel width
export const PH = 440; // panel height

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
}
export function fillRR(c, x, y, w, h, r, col) { rr(c, x, y, w, h, r); c.fillStyle = col; c.fill(); }
export function circ(c, x, y, r, col) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill();
}
export function ring(c, x, y, r, col, w = 3) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = col; c.lineWidth = w; c.stroke();
}
export function ell(c, x, y, rx, ry, col, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = col; c.fill();
}
export function tri(c, x1, y1, x2, y2, x3, y3, col) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3);
  c.closePath(); c.fillStyle = col; c.fill();
}
export function poly(c, pts, col) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = col; c.fill();
}
export function line(c, x1, y1, x2, y2, col, w = 3, cap = 'round') {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = cap; c.stroke();
}
export function curve(c, x1, y1, cx, cy, x2, y2, col, w = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function skyGrad(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, PH);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, PW, PH);
}
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function star(c, x, y, r, col, points = 5) {
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fillStyle = col; c.fill();
}
export function cloud(c, x, y, s, col) {
  ell(c, x, y, 34 * s, 15 * s, col);
  ell(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, col);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, col);
  ell(c, x + 2 * s, y - 10 * s, 24 * s, 14 * s, col);
}
export function gull(c, x, y, s, col) {
  curve(c, x - 14 * s, y, x - 6 * s, y - 8 * s, x, y, col, 3 * s);
  curve(c, x, y, x + 6 * s, y - 8 * s, x + 14 * s, y, col, 3 * s);
}
export function lantern(c, x, y, r, col, cap = '#3a2b20') {
  glow(c, x, y, r * 2.6, 'rgba(255,190,90,0.20)');
  ell(c, x, y, r * 0.82, r, col);
  c.strokeStyle = 'rgba(90,40,10,0.35)'; c.lineWidth = 1.6;
  for (const k of [-0.45, 0, 0.45]) {
    c.beginPath(); c.ellipse(x, y, Math.max(2, r * 0.82 * (1 - Math.abs(k))), r, 0, 0, Math.PI * 2); c.stroke();
  }
  fillRR(c, x - r * 0.42, y - r - 4, r * 0.84, 6, 2, cap);
  fillRR(c, x - r * 0.42, y + r - 2, r * 0.84, 6, 2, cap);
  line(c, x, y + r + 4, x, y + r + 13, '#c94f38', 2.5);
}
export function litWindow(c, x, y, w, h, lit, frame = '#4a3423') {
  fillRR(c, x - 3, y - 3, w + 6, h + 6, 3, frame);
  fillRR(c, x, y, w, h, 2, lit ? '#ffd98a' : '#5d6b7d');
  if (lit) glow(c, x + w / 2, y + h / 2, w * 1.5, 'rgba(255,205,110,0.25)');
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 2.5);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 2.5);
}
export function crate(c, x, y, s, col = '#a9743f', edge = '#7d5228') {
  fillRR(c, x, y, s, s, 3, col);
  c.strokeStyle = edge; c.lineWidth = 3; rr(c, x + 2, y + 2, s - 4, s - 4, 3); c.stroke();
  line(c, x + 3, y + 3, x + s - 3, y + s - 3, edge, 2.5);
  line(c, x + s - 3, y + 3, x + 3, y + s - 3, edge, 2.5);
}
export function barrel(c, x, y, w, h, col = '#8a5a33') {
  ell(c, x + w / 2, y + 5, w / 2, 6, '#a9743f');
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x, y + 5);
  c.quadraticCurveTo(x - 4, y + h / 2, x + 2, y + h);
  c.lineTo(x + w - 2, y + h);
  c.quadraticCurveTo(x + w + 4, y + h / 2, x + w, y + 5);
  c.closePath(); c.fill();
  for (const fy of [0.3, 0.72]) {
    c.beginPath();
    c.ellipse(x + w / 2, y + h * fy, w / 2 + 2, 5, 0, 0, Math.PI);
    c.strokeStyle = '#4c3421'; c.lineWidth = 3.5; c.stroke();
  }
}
export function pine(c, x, y, s, col = '#1f5c46', trunk = '#5b3d26') {
  fillRR(c, x - 4 * s, y - 16 * s, 8 * s, 18 * s, 2, trunk);
  tri(c, x - 30 * s, y - 12 * s, x + 30 * s, y - 12 * s, x, y - 58 * s, col);
  tri(c, x - 24 * s, y - 42 * s, x + 24 * s, y - 42 * s, x, y - 84 * s, col);
  tri(c, x - 17 * s, y - 68 * s, x + 17 * s, y - 68 * s, x, y - 106 * s, col);
}
export function text(c, str, x, y, size, col, align = 'center', weight = 800) {
  c.font = `${weight} ${size}px "Trebuchet MS", Verdana, system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = col; c.fillText(str, x, y);
}
export function seeded(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
