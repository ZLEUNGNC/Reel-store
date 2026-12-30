// The hand-drawn exam paper for the paper-format reels (OL14A, OL14B; ZL 30 Dec 19:17): the camera lands on a printed question paper and
// everything after that is drawn on it in coloured ink and pencil. Pencil and ink lines "boil" (re-jitter every 0.2 s), nothing pops in:
// words are written out with the nib moving at the edge, lines and circles are drawn along their length, terms slide to where they go.
// Paper space is 1414 x 2000 (A4). The hud draws it every frame through a view (which paper point sits mid-screen, how big, tilt).
import { K } from '../../core/player.mjs';
const { cl, eio, eo, sin, cos, PI, TAU, createCanvas } = K;

export const PW = 1414, PH = 2000;
export const INK = { blue: '#1c47c9', red: '#cc2b2b', green: '#12854a', purple: '#7a3cc6', pencil: '#3b3b45', black: '#1d1a24', orange: '#d9661a' };
const hsh = (a, b = 0, c = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul((b | 0) + 7, 668265263) ^ Math.imul((c | 0) + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const boil = t => Math.floor(t * 5);   // a new wobble five times a second
const lerp = (a, b, k) => a + (b - a) * k;

// ---- the printed sheet, drawn once
export function sheet(print) {
  const c = createCanvas(PW, PH), g = c.getContext('2d');
  g.fillStyle = '#f5efdf'; g.fillRect(0, 0, PW, PH);
  let s = 17; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,100,60' : '255,255,255'},${.03 + r() * .05})`; g.fillRect(r() * PW, r() * PH, 1 + r() * 3, 1 + r() * 3); }
  const v = g.createRadialGradient(PW / 2, PH / 2, PH * .3, PW / 2, PH / 2, PH * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(110,80,30,.16)'); g.fillStyle = v; g.fillRect(0, 0, PW, PH);
  print(g);
  return c;
}
// typed text on the sheet
export const typed = (g, s, x, y, size, al = 'left', c = '#26221f') => { g.font = `${size}px Type`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
export const ruled = (g, y0, y1, gap, x0 = 70, x1 = PW - 70, margin = 170) => {
  g.strokeStyle = 'rgba(70,120,200,.32)'; g.lineWidth = 2.4; for (let y = y0; y <= y1; y += gap) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
  g.strokeStyle = 'rgba(210,70,70,.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(margin, y0 - gap); g.lineTo(margin, y1); g.stroke();
};

// ---- the drawing: a list of strokes, each with a start time t and a duration d
export class Paper {
  constructor() { this.L = []; this.n = 0; this.mg = createCanvas(8, 8).getContext('2d'); }
  add(it) { it.id = ++this.n; it.d ??= .4; it.pen ??= 'ink'; this.L.push(it); return it; }
  // words, written out left to right
  text(s, x, y, o = {}) { const size = o.size || 64, font = o.font || 'Hand'; this.mg.font = `${size}px ${font}`; const w = this.mg.measureText(s).width; const al = o.al || 'left'; const x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
    return this.add({ k: 'text', s, x: x0, y, w, size, font, col: o.col || INK.blue, rot: o.rot || 0, t: o.t, d: o.d ?? cl(.055 * s.length, .22, 1.3), pen: o.pen || (o.col === INK.pencil ? 'pencil' : 'ink'), until: o.until, alpha: o.alpha ?? 1, fly: o.fly }); }
  // any line through points, drawn along its length
  path(pts, o = {}) { const P = resample(pts, 10); return this.add({ k: 'path', P, len: P.at(-1)[2], col: o.col || INK.pencil, w: o.w || 6, t: o.t, d: o.d ?? cl(P.at(-1)[2] / 900, .18, 1.1), pen: o.pen || (o.col && o.col !== INK.pencil ? 'ink' : 'pencil'), head: o.head, hi: o.hi, until: o.until, wob: o.wob ?? (o.hi ? 2 : 2.2) }); }
  line(x0, y0, x1, y1, o = {}) { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 40)); return this.path(Array.from({ length: n + 1 }, (_, i) => [lerp(x0, x1, i / n), lerp(y0, y1, i / n) + (o.sag || 0) * sin(PI * i / n)]), o); }
  arrow(x0, y0, x1, y1, o = {}) { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, bx = -(y1 - y0) * (o.bend ?? .18), by = (x1 - x0) * (o.bend ?? .18); const pts = Array.from({ length: 13 }, (_, i) => { const k = i / 12; return [lerp(lerp(x0, mx + bx, k), lerp(mx + bx, x1, k), k), lerp(lerp(y0, my + by, k), lerp(my + by, y1, k), k)]; }); return this.path(pts, { ...o, head: o.headSize || 30 }); }
  // a loop round something, overshooting where it closes, like a hand does
  ring(cx, cy, rx, ry, o = {}) { const a0 = o.a0 ?? -2.2, sw = TAU * 1.1, pts = Array.from({ length: 61 }, (_, i) => { const a = a0 + sw * i / 60, q = 1 + .035 * sin(i * .4) + .05 * i / 60; return [cx + cos(a) * rx * q, cy + sin(a) * ry * q]; }); return this.path(pts, { d: .55, ...o }); }
  // a fat translucent highlighter stroke
  hilite(x0, x1, y, o = {}) { return this.line(x0, y, x1, y - 4, { col: o.col || 'rgba(255,212,40,.5)', w: o.w || 46, hi: 1, pen: 'none', d: o.d ?? .45, t: o.t }); }
  // a fraction: top, the bar, bottom
  frac(a, b, x, y, o = {}) { const size = o.size || 66, col = o.col || INK.blue; this.mg.font = `${size}px Hand`; const w = Math.max(this.mg.measureText(a).width, this.mg.measureText(b).width) + 26; const t = o.t;
    const A = this.text(a, x, y - size * .52, { size, col, al: 'center', t, d: o.da }); const bar = this.line(x - w / 2, y + 2, x + w / 2, y - 2, { col, w: 5.5, pen: 'ink', t: t + A.d + .03, d: .2 }); const B = this.text(b, x, y + size * .6, { size, col, al: 'center', t: bar.t + bar.d + .03, d: o.db });
    return { A, bar, B, w, end: B.t + B.d }; }

  // where the pen is at time t, and which pen
  tip(t) {
    const L = this.L.filter(q => q.pen !== 'none' && q.t !== undefined && !q.fly).sort((a, b) => a.t - b.t); if (!L.length) return null;
    const at = (q, u) => q.k === 'text' ? [q.x + q.w * u, q.y + q.size * .22 + sin(u * q.s.length * 4.2) * q.size * .16] : pointAt(q.P, q.len * u);
    let prev = null, next = null;
    for (const q of L) { if (t >= q.t && t < q.t + q.d) return { p: at(q, (t - q.t) / q.d), pen: q.pen, lift: 0, col: q.col }; if (q.t + q.d <= t) prev = q; else if (!next) next = q; }
    if (!prev) return next ? { p: at(next, 0), pen: next.pen, lift: 1, col: next.col, k: 0, away: 1 - eio((t - (next.t - .6)) / .6) } : null;
    const e = at(prev, 1);
    if (!next) { const k = eio((t - prev.t - prev.d) / .7); return { p: [e[0] + 260 * k, e[1] + 200 * k], pen: prev.pen, lift: k, col: prev.col, away: k }; }
    const gap = next.t - (prev.t + prev.d), tr = Math.min(.5, gap), k = eio((t - (next.t - tr)) / Math.max(.05, tr)), s = at(next, 0);
    const hover = gap > 1 ? [18 * sin(t * 2.1), 12 * sin(t * 2.9)] : [0, 0];
    return { p: [lerp(e[0] + hover[0] * (1 - k), s[0], k), lerp(e[1] + hover[1] * (1 - k), s[1], k)], pen: k < .5 ? prev.pen : next.pen, lift: Math.max(sin(PI * k), gap > .25 ? .35 * (1 - k) : 0), col: k < .5 ? prev.col : next.col };
  }

  draw(g, t) {
    const b = boil(t);
    for (const q of this.L) {
      if (q.t === undefined || t < q.t) continue; if (q.until !== undefined && t >= q.until + .3) continue;
      const u = cl((t - q.t) / q.d), fade = q.until !== undefined ? 1 - cl((t - q.until) / .3) : 1; g.save(); g.globalAlpha = (q.alpha ?? 1) * fade;
      if (q.k === 'text') drawText(g, q, u, b, t); else drawPath(g, q, u, b);
      g.restore();
    }
  }
}

function resample(pts, step) { const out = [[pts[0][0], pts[0][1], 0]]; let L = 0; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / step)); for (let k = 1; k <= n; k++) { L += d / n; out.push([lerp(x0, x1, k / n), lerp(y0, y1, k / n), L]); } } return out; }
function pointAt(P, s) { if (s <= 0) return [P[0][0], P[0][1]]; for (let i = 1; i < P.length; i++) if (P[i][2] >= s) { const k = (s - P[i - 1][2]) / Math.max(1e-6, P[i][2] - P[i - 1][2]); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; } return [P.at(-1)[0], P.at(-1)[1]]; }

function drawPath(g, q, u, b) {
  const L = q.len * u; if (L <= 0) return; const passes = q.pen === 'pencil' ? 2 : 1;
  g.lineCap = q.hi ? 'butt' : 'round'; g.lineJoin = 'round';
  if (q.hi) g.globalCompositeOperation = 'multiply';
  for (let p = 0; p < passes; p++) {
    const ph = hsh(q.id, b, p) * TAU, ph2 = hsh(q.id, b, p + 9) * TAU, A = q.wob * (q.pen === 'pencil' ? 1.25 : 1);
    const J = (x, y, s) => [x + A * sin(s * .021 + ph) + A * .5 * sin(s * .057 + ph2), y + A * cos(s * .019 + ph2) + A * .5 * cos(s * .049 + ph)];
    g.strokeStyle = q.col; g.lineWidth = q.w * (q.pen === 'pencil' ? .82 : 1); g.globalAlpha *= q.pen === 'pencil' ? (p ? .55 : .8) : 1;
    g.beginPath(); let last = null;
    for (const [x, y, s] of q.P) { if (s > L) { const e = pointAt(q.P, L); last = J(e[0], e[1], L); g.lineTo(...last); break; } const j = J(x, y, s); if (s === 0) g.moveTo(...j); else g.lineTo(...j); last = j; }
    g.stroke(); if (p === 0 && q.pen === 'pencil') g.globalAlpha /= .8; else if (q.pen === 'pencil') g.globalAlpha /= .55;
  }
  if (q.head && u > .82) {   // the arrow head, drawn in two flicks
    const k = cl((u - .82) / .18), e = q.P.at(-1), f = pointAt(q.P, q.len - 34), a = Math.atan2(e[1] - f[1], e[0] - f[0]), h = q.head, j = hsh(q.id, b) * 4 - 2;
    g.strokeStyle = q.col; g.lineWidth = q.w; g.beginPath();
    for (const s of [-1, 1]) { const x = e[0] + j, y = e[1] - j * .5; g.moveTo(x, y); g.lineTo(x + cos(a + PI - s * .5) * h * k, y + sin(a + PI - s * .5) * h * k); }
    g.stroke();
  }
}

function drawText(g, q, u, b, t) {
  const jx = (hsh(q.id, b, 1) - .5) * 3.2, jy = (hsh(q.id, b, 2) - .5) * 3.2, jr = (hsh(q.id, b, 3) - .5) * .014;
  g.translate(q.x + jx, q.y + jy); g.rotate(q.rot + jr);
  g.font = `${q.size}px ${q.font}`; g.textAlign = 'left'; g.textBaseline = 'middle';
  if (u < 1) { g.beginPath(); g.rect(-12, -q.size * 1.2, q.w * u + 4, q.size * 2.4); g.clip(); }
  g.fillStyle = q.col;
  if (q.pen === 'pencil') { g.globalAlpha *= .78; g.fillText(q.s, 0, 0); g.globalAlpha *= .55 / .78; g.fillText(q.s, .9, .7); }
  else { g.fillText(q.s, 0, 0); g.globalAlpha *= .22; g.fillText(q.s, .7, .5); }
}

// ---- the pencil and the pen, in paper space; p is the point of the nib
export function tool(g, T, t) {
  if (!T || T.away >= .999) return; const [x, y] = T.p, lift = T.lift || 0, away = T.away || 0;
  g.save(); g.translate(x + away * 420, y + away * 380); const sc = 1 + .05 * lift; g.scale(sc, sc);
  const a = -.98 + .05 * sin(t * 3.1);   // leaning up and to the right, like a right hand holds it
  g.save(); g.translate(16 + lift * 26, 22 + lift * 30); g.rotate(a); g.fillStyle = `rgba(40,30,10,${.18 - .08 * lift})`; g.fillRect(40, -15, 520, 30); g.restore();   // shadow
  g.rotate(a);
  if (T.pen === 'pencil') {
    g.fillStyle = '#e8c08a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(58, -15); g.lineTo(58, 15); g.closePath(); g.fill();
    g.fillStyle = '#2b2b30'; g.beginPath(); g.moveTo(0, 0); g.lineTo(18, -4.6); g.lineTo(18, 4.6); g.closePath(); g.fill();
    g.fillStyle = '#f2b81c'; g.fillRect(58, -15, 380, 30); g.fillStyle = '#d99a0e'; g.fillRect(58, 5, 380, 10); g.fillStyle = '#ffd75a'; g.fillRect(58, -11, 380, 6);
    g.fillStyle = '#b9bcc4'; g.fillRect(438, -16, 40, 32); g.fillStyle = '#8d9099'; for (const k of [446, 458, 470]) g.fillRect(k, -16, 3, 32);
    g.fillStyle = '#ef8aa0'; g.beginPath(); g.moveTo(478, -15); g.lineTo(512, -15); g.quadraticCurveTo(522, 0, 512, 15); g.lineTo(478, 15); g.fill();
  } else {
    const c = T.col && T.col.startsWith('#') ? T.col : '#1c47c9';
    g.fillStyle = '#d8b04a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(46, -13); g.lineTo(52, 0); g.lineTo(46, 13); g.closePath(); g.fill(); g.strokeStyle = '#7a5a10'; g.lineWidth = 2; g.beginPath(); g.moveTo(4, 0); g.lineTo(40, 0); g.stroke();
    g.fillStyle = '#23262e'; g.beginPath(); g.moveTo(46, -15); g.lineTo(120, -19); g.lineTo(120, 19); g.lineTo(46, 15); g.closePath(); g.fill();
    g.fillStyle = c; g.fillRect(120, -19, 330, 38); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(120, -13, 330, 7);
    g.fillStyle = '#d8b04a'; g.fillRect(150, -19, 12, 38); g.fillRect(300, -22, 130, 8);
    g.fillStyle = '#23262e'; g.beginPath(); g.moveTo(450, -19); g.lineTo(478, -16); g.quadraticCurveTo(490, 0, 478, 16); g.lineTo(450, 19); g.fill();
  }
  g.restore();
}

// ---- the camera on the paper: keys [time, x, y, scale, tilt], eased between, with a slow handheld drift on top
export function view(keys, t, drift = 1) {
  let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  const a = keys[i], b = keys[i + 1]; let v = a.slice(1);
  if (b) { const d = b[5] ?? .9, k = eio((t - (b[0] - d)) / d); if (t > b[0] - d) v = a.slice(1, 5).map((x, j) => lerp(x, b[j + 1], k)); }
  const [x, y, s, r = 0] = v;
  return { x: x + drift * (7 * sin(t * .37) + 4 * sin(t * .83)), y: y + drift * (6 * sin(t * .31 + 1) + 3 * sin(t * .71)), s: s * (1 + drift * .006 * sin(t * .5)), r: r + drift * .004 * sin(t * .27) };
}
export function into(g, v) { g.translate(540, 960); g.rotate(v.r); g.scale(v.s, v.s); g.translate(-v.x, -v.y); }
// the desk round the paper when the view is pulled back
export function desk(g) { g.fillStyle = '#6b4325'; g.fillRect(-3000, -3000, PW + 6000, PH + 6000); g.strokeStyle = 'rgba(40,20,8,.35)'; g.lineWidth = 5; for (let i = -40; i < 80; i++) { g.beginPath(); g.moveTo(-3000, i * 90 + 30 * sin(i)); g.bezierCurveTo(0, i * 90 + 40, PW, i * 90 - 30, PW + 3000, i * 90 + 20 * sin(i * 2)); g.stroke(); } g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(14, 22, PW, PH); }
