// OL05A/B in the paper format (ZL 30 Dec 19:17-19:39: "just make the paper format OL05"). Shared bits:
// the 3D opening in our normal style (a university gym on a December morning in 1992, rows of desks, the Putnam on the scoreboard),
// the printed question paper, the camera swoop that lands on it, and pencil/ink strokes that move (line boil every 0.2 s, see _paper.mjs).
import { K, PR } from '../../core/player.mjs';
import { PW, PH, INK, boil, sheet, typed, ruled } from './_paper.mjs';
const { G, B, R, C, S, T, Q, texq, rod, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;
export { PW, PH, INK, boil };

// ---- the printed paper: the A6 page, and part 2's working page
const SHEETS = {};
export const page = which => SHEETS[which] ||= sheet(g => {
  typed(g, 'THE WILLIAM LOWELL PUTNAM MATHEMATICAL COMPETITION', PW / 2, 92, 38, 'center');
  typed(g, 'DECEMBER 1992  ·  MORNING SESSION', PW / 2, 146, 34, 'center', '#5a5248');
  g.fillStyle = '#26221f'; g.fillRect(110, 184, PW - 220, 4);
  if (which === 'A6') {
    const L = ['A6.  Four points are chosen at random on the', 'surface of a sphere, independently, with every', 'spot equally likely. What is the probability', 'that the centre of the sphere lies inside the', 'tetrahedron whose corners are the four points?'];
    L.forEach((s, i) => typed(g, s, 120, 262 + i * 64, 46));
    ruled(g, 640, 1960, 72);
  } else {
    typed(g, 'A6  (working)', 120, 262, 46); typed(g, 'page 2', PW - 120, 262, 34, 'right', '#5a5248');
    ruled(g, 360, 1960, 72);
  }
});

// ---- strokes that move: drawn every frame with the same wobble as the Paper's, so a moving line boils like the rest
const hsh = (a, b = 0, c = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul((b | 0) + 7, 668265263) ^ Math.imul((c | 0) + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function wob(g, pts, t, o = {}) {   // pts [[x,y],...]; o: col, w, u (how much is drawn, 0..1), seed, pencil, dash
  const u = o.u ?? 1; if (u <= 0 || pts.length < 2) return; const b = boil(t), seed = o.seed || 1, A = (o.pencil ? 2.6 : 2.1) * (o.amp ?? 1);
  const P = [[pts[0][0], pts[0][1], 0]]; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / 10)); for (let k = 1; k <= n; k++) P.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n, P.at(-1)[2] + d / n]); }
  const L = P.at(-1)[2] * u; g.save(); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = o.col || INK.pencil; if (o.dash) g.setLineDash(o.dash);
  for (let p = 0; p < (o.pencil ? 2 : 1); p++) {
    const ph = hsh(seed, b, p) * TAU, ph2 = hsh(seed, b, p + 9) * TAU, J = (x, y, s) => [x + A * sin(s * .021 + ph) + A * .5 * sin(s * .057 + ph2), y + A * cos(s * .019 + ph2) + A * .5 * cos(s * .049 + ph)];
    g.globalAlpha = (o.alpha ?? 1) * (o.pencil ? (p ? .5 : .8) : 1); g.lineWidth = (o.w || 6) * (o.pencil ? .85 : 1); g.beginPath();
    for (const [x, y, s] of P) { if (s > L) break; const j = J(x, y, s); if (s === 0) g.moveTo(...j); else g.lineTo(...j); }
    g.stroke();
  }
  g.restore();
}
export const arcPts = (cx, cy, r, a0, a1, n = 40) => N(n + 1, i => { const a = (a0 + (a1 - a0) * i / n) * PI / 180; return [cx + r * cos(a), cy - r * sin(a)]; });   // degrees, counter-clockwise on the page
export function dot(g, x, y, t, col, o = {}) { const r = (o.r || 13) * (o.k ?? 1); if (r <= .5) return; const b = boil(t), j = [(hsh(o.seed || 3, b) - .5) * 3, (hsh(o.seed || 3, b, 1) - .5) * 3]; g.save(); g.fillStyle = col; g.beginPath(); g.ellipse(x + j[0], y + j[1], r, r * .9, hsh(o.seed || 3, b, 2), 0, TAU); g.fill(); g.restore(); }
export function hand(g, s, x, y, size, col, o = {}) {   // handwriting that is already there (labels that move with their dot)
  const b = boil(o.t || 0); g.save(); g.translate(x + (hsh(o.seed || 5, b) - .5) * 3, y + (hsh(o.seed || 5, b, 1) - .5) * 3); g.rotate(o.rot || 0); g.font = `${size}px Hand`; g.fillStyle = col; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; g.globalAlpha = o.alpha ?? 1; g.fillText(s, 0, 0); g.restore();
}
export function tick(g, x, y, t, u, col = INK.green, s = 1, seed = 7) { wob(g, [[x - 26 * s, y], [x - 6 * s, y + 22 * s], [x + 34 * s, y - 30 * s]], t, { col, w: 9 * s, u, seed }); }
export function cross(g, x, y, t, u, col = INK.red, s = 1, seed = 8) { wob(g, [[x - 22 * s, y - 22 * s], [x + 22 * s, y + 22 * s]], t, { col, w: 8 * s, u: cl(u * 2), seed }); wob(g, [[x + 22 * s, y - 22 * s], [x - 22 * s, y + 22 * s]], t, { col, w: 8 * s, u: cl(u * 2 - 1), seed: seed + 1 }); }

// ---- the room: a university gym in December, set out as an exam hall. Students face +z (the camera); the scoreboard is high behind them.
export const DESK_Z = 1.6, SEAT_Z = 1.16, PAPER = [0, .742, 1.63];
const SKIN = ['s1', 's2', 's3', 's4', 's5', 's6'], HAIR = ['crop/brown', 'bob/black', 'curly/ginger', 'buzz/black', 'long/black', 'side/brown', 'bun/black', 'afro/black', 'side/blond', 'mop/brown', 'pony/ginger', 'curly/brown'], TOP = ['hoodie/navy', 'sweater/wine', 'shirt/olive', 'hoodie/grey', 'sweater/forest', 'shirt/sky', 'sweater/red', 'sweater/yellow', 'puffer/teal', 'stripe/white'];
export function gym(s, o = {}) {
  const r = rng('gym92' + (o.seed || ''));
  // floor and court lines
  s.add(B(19, .1, 22, '#c99258', 0, -.1, -2), ...N(36, i => B(.018, .004, 22, '#b07c48', -9 + i * .52, 0, -2)), B(.07, .012, 22, '#f2ece0', -7.5, 0, -2), B(.07, .012, 22, '#f2ece0', 7.5, 0, -2), B(15, .012, .07, '#f2ece0', 0, 0, -4.4), B(15, .012, .07, '#2e4f8a', 0, 0, 3.2), T(1.8, .035, '#2e4f8a', 0, .01, -4.4, 40).rx(PI / 2));
  // walls: padded blue band, painted block above, the far wall with its windows and the scoreboard
  s.add(B(19, 9, .2, '#d9d2c0', 0, 0, -5.6), B(19, 1.3, .24, '#2e4f8a', 0, 0, -5.55), ...[-1, 1].map(q => G(B(.2, 9, 22, '#d4cdbb', q * 9.5, 0, -2), B(.24, 1.3, 22, '#2e4f8a', q * 9.45, 0, -2))));
  const snow = (g, W, H, t) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#8fa6c8'); gr.addColorStop(1, '#dfe7f2'); g.fillStyle = gr; g.fillRect(0, 0, W, H); const q = rng('snow'); g.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { const x = (q() * W + 14 * sin(t * .7 + i)) % W, y = (q() * H + t * (22 + q() * 30)) % H; g.beginPath(); g.arc(x, y, 1.6 + q() * 2.4, 0, TAU); g.fill(); } g.fillStyle = '#5a6b80'; g.fillRect(0, H * .82, W, H * .18); g.fillStyle = '#eef2f8'; g.fillRect(0, H * .8, W, H * .06); };
  for (const x of [-7.2, -4.8, 4.8, 7.2]) s.add(texq(1.7, 1.5, snow, x, 6.2, -5.48, 0, { key: t => Math.floor(t * 12), glow: 1, res: 90 }), B(1.86, .1, .1, '#e9e4d6', x, 5.42, -5.44), B(1.86, .1, .1, '#e9e4d6', x, 6.98, -5.44), B(.08, 1.6, .1, '#e9e4d6', x, 5.45, -5.44));
  // the scoreboard: PUTNAM 1992, and the time left running down
  const board = (g, W, H, t) => { g.fillStyle = '#121418'; g.fillRect(0, 0, W, H); g.strokeStyle = '#c9a23a'; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10);
    g.font = `${H * .3}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffb02e'; g.fillText('PUTNAM 1992', W / 2, H * .3);
    const left = 3 * 3600 - 47 - Math.floor(t), hh = Math.floor(left / 3600), mm = Math.floor(left / 60) % 60, ss = left % 60; g.font = `${H * .34}px Mono`; g.fillStyle = '#ff3b2f'; g.fillText(`${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, W / 2, H * .72);
    g.font = `${H * .1}px InterX`; g.fillStyle = '#9aa3b5'; g.fillText('TIME LEFT', W / 2, H * .5); };
  s.add(B(3.5, 1.7, .16, '#23262e', 0, 3.75, -5.5), texq(3.3, 1.5, board, 0, 4.6, -5.4, 0, { key: t => Math.floor(t), glow: 1, res: 160 }));
  // the folded basketball hoop on the side wall, and banners
  s.add(G(B(.08, 1.1, 1.8, '#f4f1ea', 0, 0, 0), B(.1, .45, .6, '#d8452b', .02, .3, 0), T(.24, .025, '#e8641c', .32, .25, 0, 18).rx(PI / 2), rod([-.05, 1.1, 0], [-.6, 2.4, 0], .03, '#7a7f8a')).at(9.3, 4.4, -1.5));
  s.add(...[[-9.35, -3.6, '#7a1f2b'], [-9.35, .2, '#2e4f8a'], [9.35, 2.0, '#7a1f2b']].map(([x, z, c]) => Q(1.2, 2.6, c, x, 4.7, z, x < 0 ? PI / 2 : -PI / 2)));
  // rows of exam desks, papers, pencils; the students in the back rows
  const cols = [-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8], rows = [DESK_Z, DESK_Z - 1.75, DESK_Z - 3.5, DESK_Z - 5.25];
  for (const z of rows) for (const x of cols) {
    s.add(PR.desk(x, z, { w: .95, d: .6, h: .72, c: '#b4875a', ry: PI, drawers: 0 }), PR.chair(x, z - .44, { c: '#3a3f4a', s: '#4a5160', h: .46 }));
    if (!(z === DESK_Z && x === 0)) s.add(B(.21, .004, .297, '#f4efe2', x + (r() - .5) * .1, .72, z + .05).ry((r() - .5) * .3), rod([x + .16, .728, z - .02], [x + .16 + .14 * cos(r() * 3), .728, z + .12], .006, '#f2b81c'));
    const cast = o.seats && o.seats.some(([sx, sz]) => abs(sx - x) < .1 && abs(sz - (z - .44)) < .1);
    if (!cast) s.extra(`${SKIN[Math.floor(r() * 6)]} h:${HAIR[Math.floor(r() * HAIR.length)]} t:${TOP[Math.floor(r() * TOP.length)]} l:navy`, x, z - .46, (r() - .5) * 16, { y: -.4, act: r() < .55 ? 'write' : r() < .5 ? 'still' : 'nod' });
  }
  // the paper on the front desk, where the camera lands
  const pm = G(texq(.21, .297, (g, W, H) => { g.save(); g.translate(W, H); g.rotate(PI); g.drawImage(page(o.page || 'A6'), 0, 0, W, H); g.restore(); }, 0, 0, 0, 0, { res: 2600 })).rx(-PI / 2).at(...PAPER);   // its top is away from the student, so it reads the right way up from behind them
  s.add(pm, rod([.17, .748, 1.52], [.2, .748, 1.74], .006, '#f2b81c'), PR.clock(-3.2, 3.6, -5.44, { r: .38, h: 9, m: 17 }));
  return { pm };
}

// ---- a smooth camera through keys [t, eye, look, fov] (Catmull-Rom on eye and look, eased in and out at the ends)
export function flight(keys) {
  const cr = (p0, p1, p2, p3, u) => p1.map((_, i) => .5 * ((2 * p1[i]) + (-p0[i] + p2[i]) * u + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * u * u + (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * u * u * u));
  return t => {
    if (t <= keys[0][0]) return { eye: keys[0][1], look: keys[0][2], fov: keys[0][3] };
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const k1 = keys[i], k2 = keys[i + 1]; if (t >= keys.at(-1)[0]) { const k = keys.at(-1); return { eye: k[1], look: k[2], fov: k[3] }; }
    const k0 = keys[Math.max(0, i - 1)], k3 = keys[Math.min(keys.length - 1, i + 2)]; let u = (t - k1[0]) / (k2[0] - k1[0]);
    const g_ = v => v * v * (2 - v), first = i === 0, last = i === keys.length - 2;   // start and finish slowly, keep speed through the middle keys
    u = first && last ? eio(u) : first ? g_(u) : last ? 1 - g_(1 - u) : u;
    return { eye: cr(k0[1], k1[1], k2[1], k3[1], u), look: cr(k0[2], k1[2], k2[2], k3[2], u), fov: k1[3] + (k2[3] - k1[3]) * eio(u) };
  };
}

// ---- the 2D desk round the paper (the same wood as the 3D desk) and the paper itself, through a view {x, y, s, r}
export function deskAndPaper(g, v, which) {
  g.save(); g.fillStyle = '#9c7048'; g.fillRect(0, 0, 1080, 1920); g.translate(540, 960); g.rotate(v.r); g.scale(v.s, v.s); g.translate(-v.x, -v.y);
  g.strokeStyle = 'rgba(70,40,15,.22)'; g.lineWidth = 4; for (let i = -30; i < 60; i++) { g.beginPath(); g.moveTo(-2600, i * 80 + 20 * sin(i)); g.bezierCurveTo(0, i * 80 + 30, PW, i * 80 - 24, PW + 2600, i * 80 + 16 * sin(i * 2)); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(16, 24, PW, PH); g.drawImage(page(which), 0, 0); g.restore();
}
export const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
export const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
export const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };

// ---- small helpers for both parts
export const track = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * eio((t - a) / (b - a)); } return keys.at(-1)[1]; };
export const inside = (a, b, c) => { const p = [a, b, c].map(d => [cos(d * PI / 180), sin(d * PI / 180)]); const x = (u, v) => u[0] * v[1] - u[1] * v[0]; const q = [x(p[0], p[1]), x(p[1], p[2]), x(p[2], p[0])]; return q.every(v => v > 0) || q.every(v => v < 0); };
export const lastFlip = (f, t, back_ = 3) => { const now = f(t); for (let k = 1; k <= back_ * 30; k++) if (f(t - k / 30) !== now) return t - (k - 1) / 30; return -99; };   // when f last changed, looking back up to 3 s
// a dot that is scribbled in (a quick loop that closes into a dot), and can move
export const ddot = (g, x, y, t, t0, col, seed, r = 13) => { if (t < t0) return; const u = cl((t - t0) / .2); if (u < 1) wob(g, arcPts(x, y, r * .55, 90, 90 + 400 * u, 18), t, { col, w: r * 1.1, seed }); else dot(g, x, y, t, col, { r, seed }); };
// handwriting that moves with something, written out left to right
export const label = (g, s, x, y, size, col, t, t0, seed, d = .25) => { if (t < t0) return; const u = cl((t - t0) / d); g.save(); g.font = `${size}px Hand`; const w = g.measureText(s).width; const b = Math.floor(t * 5), j = (k) => ((Math.sin(seed * 91.7 + b * 12.9898 + k * 78.233) * 43758.5453) % 1) * 3; g.translate(x - w / 2 + j(1), y + j(2)); if (u < 1) { g.beginPath(); g.rect(-6, -size, w * u + 6, size * 2); g.clip(); } g.fillStyle = col; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); };
