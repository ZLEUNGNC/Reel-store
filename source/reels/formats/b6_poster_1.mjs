// b6 poster 1: a mopped floor, a tiled floor, a family of shapes, boats round a pier. Four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, T, D, poly, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod } from '../../core/base2.mjs'; import { lesson, orbit, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const LOOK = { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.66, .66, .66], ground: [.5, .5, .5], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .2, aor: .2, sat: 1.1 }; const F = {};
// ---- one reel's inks: k dark, a first accent, b second accent, p paper
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const inks = ({ k, a, b, p }) => { const Cc = [rgb(k), rgb(a), rgb(b), rgb(p), rgb(a).map(v => v * .68 | 0)]; let T_ = null; return (out, t, s) => { const w = s.W_ || 1080, h = out.length / 4 / w, n = w * h; if (!T_ || T_.length !== n) T_ = new Uint8Array(n);
  for (let q = 0, i = 0; q < n; q++, i += 4) { const r = out[i], g = out[i + 1], bl = out[i + 2], l = (r * 77 + g * 150 + bl * 29) >> 8; const x = q % w, y = (q / w) | 0; T_[q] = r > 80 && r > g * 1.9 && r > bl * 1.7 ? (r < 118 ? 4 : 1) : r > 130 && g > bl * 1.7 && r > bl * 1.9 ? 2 : l < 70 ? 0 : l < 122 ? ((x + y) % 12 < 6 ? 0 : 3) : 3; }
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) { const m = Cc[T_[q]], c = Cc[T_[x ? q - 1 : q]], d = Cc[T_[y ? q - w : q]], e = Cc[T_[x < w - 1 ? q + 1 : q]], f = Cc[T_[y < h - 1 ? q + w : q]], i = q * 4; out[i] = (m[0] * 4 + c[0] + d[0] + e[0] + f[0]) >> 3; out[i + 1] = (m[1] * 4 + c[1] + d[1] + e[1] + f[1]) >> 3; out[i + 2] = (m[2] * 4 + c[2] + d[2] + e[2] + f[2]) >> 3; } }; };
const headText = (g, s, y, c) => small(g, s, 540, y, 42, c, { font: 'InterX', z: 34, max: 1000 });
const skinOf = ({ k, a, b, p }) => ({ ...SK.poster, col: { w: k, s: k, g: a, b: k, n: k, r: a, p: a }, casing: p, discS: p, discT: p,
  panel(g, x, y, w, h, kind) { g.fillStyle = kind === 'answer' || kind === 'ask' || kind === 'pin' ? a : kind === 'chip' ? k : p; if (kind === 'board') { g.fillRect(0, y, 1080, 1920 - y); g.fillStyle = k; g.fillRect(0, y, 1080, 14); return; } if (kind === 'ask' || kind === 'pin') { const f = g.fillStyle; g.fillStyle = p; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = f; } g.fillRect(x, y, w, h); if (kind === 'chip') { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y + 4, w - 8, h - 8); } },
  ansT: p, askT: p, chipW: p, pauseB: k, pauseI: p, bul: (g, q, x, y, r, on, kk, c) => { g.save(); g.globalAlpha *= kk; g.fillStyle = c || (on ? a : k); g.fillRect(x - r, y - r, r * 2, r * 2); g.font = `${r * 1.35}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = p; g.fillText(q, x, y + r * .06); g.restore(); },
  head: (g, s, y) => { g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); SK.poster.head(g, s, y); g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); headText(g, s, y, k); },
  capt: { ...SK.poster.capt, c: k, c2: a, link: a, plate: g => { g.fillStyle = p; g.fillRect(0, 1484, 1080, 436); } }, capt2: { c: p, link: '#ffffff' },
  fin: { ...SK.poster.fin, w1: p, w2: k, w3: p, bell: p, chip: p, chipT: k, chipI: k, box: p, boxT: k, go: k, back: (g, q) => { g.fillStyle = a; g.fillRect(0, 0, 1080 * eo(q), 1920); } } });
// words drawn straight on the picture
const ink = (g, str, x, y, z, c, q = 1, al = 'center', halo) => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.font = `${z}px InterX`; g.letterSpacing = `${-.035 * z}px`; g.textAlign = al; g.textBaseline = 'middle'; if (halo) { g.lineJoin = 'round'; g.lineWidth = z * .22; g.strokeStyle = halo; g.strokeText(str, 0, z * .03); } g.fillStyle = c; g.fillText(str, 0, z * .03); g.letterSpacing = '0px'; g.restore(); };
const veil = (g, c, x, y, w, h, a) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.fillStyle = c; g.fillRect(x, y, w, h); g.restore(); };
const frame = (g, x, y, w, h, c, lw, q = 1, halo) => { if (q <= 0) return; g.save(); g.globalAlpha *= cl(q); g.lineJoin = 'miter'; if (halo) { g.strokeStyle = halo; g.lineWidth = lw + 10; g.strokeRect(x, y, w, h); } g.strokeStyle = c; g.lineWidth = lw; g.strokeRect(x, y, w, h); g.restore(); };
// the firm's sign lies flat over the scene and slides off the top
const signOn = (s, firm, title, x, z, w, y = 1.4) => { const sg = plate(firm, title, 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: 'InterX', lw: .56, ly: .4, d: .1 }), o = G(sg.rx(-PI / 2)); o.scale.setScalar(w / 8.5); s.add(o); s.bnr = t => { const k = ei((t - 1.15) / 1.0); o.position.set(x, y, z - 30 * k); o.visible = k < 1; }; };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
const top = (h, at = [0, 0, 0]) => ({ at, az: 0, el: 87, fov: 7, h });
// a thing that travels through keys [t, x, z]
const travel = K => t => { let p = [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) { const [t1, x, z] = K[i]; if (t >= t1) { p = [x, z]; continue; } const [t0] = K[i - 1]; const q = eio((t - t0) / (t1 - t0)); return [lerp(p[0], x, q), lerp(p[1], z, q)]; } return p; };

// ------------------------------------------------------------------ 163 · the floor from above. A mop leaves a blue wet trail; then the tiles flip into a chessboard
const I163 = { k: '#14233c', a: '#e0482e', b: '#3aa4d8', p: '#f6efdc' };
const CX = c => c - 1.5, CZ = r => 1.5 - r;
const RUN1 = [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [2, 1], [1, 1], [0, 1], [0, 2], [0, 3], [1, 3], [1, 2], [2, 2], [2, 3], [3, 3]];
const RUN2 = [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [2, 1], [1, 1], [0, 1], [0, 2], [1, 2], [2, 2], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3]];
const RUN3 = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [1, 2], [1, 1], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0]];
F.QQ163 = lesson({
  skin: skinOf(I163), n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I163), music: 'quirky*.45', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 60, ansH: 84,
  facts: [['2@4', '', '4 by 4', 'r'], ['3@once', '', 'each tile once'], ['3@diagonally', '', 'no diagonals']],
  cast: { m: ['s1 h:bun/black t:apron/red l:black f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'm:flat+rest', 14: 'm:angry+hips', 15: 'm:flat+rest' },
  work: [['6@left', 'trying: it never comes out'], ['8@other', 'every step changes colour'], ['9@odd', 'odd = dark, ', '9@even', 'even = light'], ['10@light', '16 is {r|light}', '11@dark', ', corner is {r|dark}']], answer: ['13@no', 'no, it can\u2019t be done'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .1, 40, WHT, 0, -.5, 0), R(4.3, .2, 4.3, BLK, 0, -.3, 0, .05));
    const tiles = N(16, i => { const c = i % 4, r = i / 4 | 0, dark = B(.8, .03, .8, BLK, 0, .0, 0), o = G(B(.95, .1, .95, WHT, 0, -.11, 0), dark); o.position.set(CX(c), 0, CZ(r)); s.add(o); return { o, dark, c, r }; });
    // the mop: a head of strands and a short handle
    const mop = G(B(.46, .1, .26, RED, 0, .04, 0), ...N(6, i => B(.05, .07, .36, YEL, -.2 + i * .08, .02, .08)), rod([0, .1, 0], [.34, .5, -.34], .045, YEL, 8), S(.085, YEL, .34, .5, -.34)); s.add(mop);
    const K = [[0, CX(0), CZ(0)]], runs = [];
    const go = (t0, t1, cells, end) => { const [, px, pz] = K[K.length - 1]; const from = Math.max(K[K.length - 1][0], t0 - .45); K.push([from, px, pz], [t0, CX(cells[0][0]), CZ(cells[0][1])]); const times = cells.map((c, i) => t0 + (t1 - t0) * i / (cells.length - 1)); cells.forEach((c, i) => { if (i) K.push([times[i], CX(c[0]), CZ(c[1])]); }); runs.push({ t0, end, cells, times }); };
    const X = s.X = { grid: w(2, 'floor') - .4, d4: w(2, '4') - .1, d4b: w(2, '4#2') - .1, start: w(2, 'start') - .1, fin: w(2, 'opposite') - .1 };
    X.demo = w(3, 'mop') - .2; X.diag = w(3, 'diagonally') - .35; go(X.demo, X.demo + 1.5, [[0, 0], [1, 0], [2, 0], [2, 1]], X.diag - .5);
    K.push([X.diag - .55, CX(2), CZ(1)], [X.diag, CX(0), CZ(0)], [X.diag + .45, CX(0) + .5, CZ(0) - .5], [X.diag + .9, CX(0), CZ(0)]);
    const t1 = w(6, 'try') - .3, left = w(6, 'left'), or_ = w(6, 'or') - .05, wrong = w(6, 'wrong') + .1;
    go(t1, left - .2, RUN1, or_ + .15); go(or_ + .4, wrong, RUN2, w(7) + .2);
    X.colour = w(7, 'Colour') - .1; const s1 = w(8, 'light') - .45, s2 = w(8, 'light#2') - .1, s3 = w(8, 'always') - .1;
    go(w(7) + .7, w(7) + .71, [[0, 0], [0, 0]], 0); runs.pop();
    K.push([s1, CX(0), CZ(0)], [s1 + .5, CX(1), CZ(0)], [s2, CX(1), CZ(0)], [s2 + .55, CX(1), CZ(1)], [s3, CX(1), CZ(1)], [s3 + .45, CX(2), CZ(1)], [s3 + .9, CX(2), CZ(2)]);
    X.s1 = s1; X.s2 = s2; X.s3 = s3;
    // numbering walk
    const n1 = w(9, '1') - .1, n2 = w(9, '2') - .1, n3 = w(9, '3') - .1, odd = w(9, 'odd') - .2, even = w(9, 'even') - .2;
    K.push([w(9) - .1, CX(2), CZ(2)], [n1 - .15, CX(0), CZ(0)], [n2 - .35, CX(0), CZ(0)], [n2, CX(1), CZ(0)], [n3 - .35, CX(1), CZ(0)], [n3, CX(2), CZ(0)]);
    const nt = [n1, n2, n3]; for (let i = 3; i < 16; i++) nt.push(n3 + .35 + (i - 3) * (odd - n3 - .45) / 13); RUN2.forEach((c, i) => { if (i > 2) K.push([nt[i], CX(c[0]), CZ(c[1])]); }); runs.push({ t0: n1 - .1, end: w(12, 'way') - .5, cells: RUN2, times: nt });
    X.nt = nt; X.odd = odd; X.even = even; X.sixteen = w(10, '16#2') - .1; X.light = w(10, 'light') - .15; X.corner = w(11, 'opposite') - .2; X.cdark = w(11, 'dark') - .1; X.never = w(12, 'never') - .1; X.way = w(12, 'way') - .5;
    const t3 = X.way + .3; go(t3, s.u[12].s - .1, RUN3, s.u[13].s - .5); X.t3 = t3; X.end3 = s.u[12].s - .1; X.quip = s.u[13].s - .5;
    X.try = [left - .1, or_, wrong];
    s.my = { at: travel(K), runs, K };
    s.sfx.push({ n: 'swish', t: X.demo, g: .35 }, { n: 'wrong', t: X.diag + .45, g: .35 }, { n: 'wrong', t: left, g: .35 }, { n: 'wrong', t: wrong + .1, g: .35 }, { n: 'whoosh', t: X.colour, g: .4 }, ...[s1, s2, s3, s3 + .45].map(t => ({ n: 'click', t: t + .4, g: .45 })), ...[n1, n2, n3, X.sixteen].map(t => ({ n: 'pop', t, g: .45 })), { n: 'thud', t: X.never, g: .4 }, { n: 'splash', t: X.quip + .3, g: .3 });
    signOn(s, 'JPMORGAN CHASE', 'Mopping the floor #163', 0, -.7, 6.4);
    orbit(s, [[{ t: 0 }, top(11.6), 0], [{ t: s.wt(4) - .5 }, top(13.6), .9], [{ t: s.wt(6) - .9 }, top(14.2, [0, 0, -.27]), 1], [{ t: X.quip }, top(14.6, [.95, 0, -.27]), .9]], .08);
    const her = guest(s, 'm', { from: 'right', x: 880, y: 600, h: 215, yaw: -.3, keep: 1 }); paint(s, 'm', WHT);
    const pail = G(C(.19, .14, .26, BLK, 0, -.27, 0, 20), C(.165, .165, .02, YEL, 0, -.02, 0, 20), T(.17, .016, BLK, 0, -.01, 0, 16, undefined, PI)); pail.position.set(0, -.02, .05); pail.in(s.P.m.arms[1].grip);
    return t => { her(t);
      const [x, z] = s.my.at(t); mop.position.set(x + .05, .06 + .04 * abs(sin(t * 7)) * (t > X.demo && t < X.quip ? 0 : 1), z + .08); mop.visible = t < X.quip + .1;
      tiles.forEach(q => { const d = X.colour + (q.c + q.r) * .12, on = (q.c + q.r) % 2 === 0; q.dark.visible = on && t > d; const f = cl((t - d) / .35); q.o.position.y = .25 * sin(PI * f); q.o.scale.setScalar(1 - .25 * sin(PI * f)); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I163;
    const o = P([0, 0, 0]), u = P([1, 0, 0])[0] - o[0]; const sc = (c, r) => P([CX(c), .06, CZ(r)]);
    const box_ = (c, r, col, lw = 16, q = 1, pad = 0) => { const v = sc(c, r), h = u * .5 - 4 + pad; frame(g, v[0] - h, v[1] - h, h * 2, h * 2, col, lw, q, I.p); };
    const dimTile = (c, r, a = .72) => { const v = sc(c, r); veil(g, I.p, v[0] - u * .5, v[1] - u * .5, u, u, a); };
    const all = f => N(16, i => [i % 4, i / 4 | 0]).filter(f);
    // the size
    if (past('2@4') && t < X.fin - .15) { k.dim([-2, .1, -2.45], [2, .1, -2.45], '4', 'r', { k: on('2@4', .4), z: 64, w: 10 }); k.dim([-2.45, .1, -2], [-2.45, .1, 2], '4', 'r', { k: on('2@4#2', .4), z: 64, w: 10 }); }
    // start and finish, written outside the floor
    const corners = t > X.start && t < X.colour;
    if (corners) { const a = sc(0, 0); box_(0, 0, I.a, 14, cl((t - X.start) / .25)); if (t < s.wt(6) - .9) k.tag('start', [a[0], a[1] + u * .82], 'w', { k: cl((t - X.start) / .25), z: 50 }); }
    if (t > X.fin && t < X.colour) { const b = sc(3, 3), flash = t > X.try[2] && t < X.try[2] + 1.2 ? .5 + .5 * sin((t - X.try[2]) * 16) : 1; box_(3, 3, I.a, 14, cl((t - X.fin) / .25) * (.4 + .6 * flash)); k.tag('finish', [b[0], b[1] - u * .82], 'r', { k: cl((t - X.fin) / .25), z: 50 }); }
    // the wet trail
    const run = s.my.runs.find(r => t >= r.t0 && t < r.end);
    if (run) { const pos = s.my.at(t); const pts = run.cells.filter((c, i) => t >= run.times[i]).map(c => sc(c[0], c[1])); pts.push(P([pos[0], .06, pos[1]])); const numbered = t > X.nt[0] - .1 && t < X.way; if (!(numbered && t > X.light)) k.pts(pts, 'w', u * .17, { casing: I.p }); g.save(); g.strokeStyle = I.b; g.lineWidth = u * .13; g.lineCap = g.lineJoin = 'round'; if (!(numbered && t > X.light)) { g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); } g.restore(); }
    // the no-diagonals cross, beside the floor tile it tried for
    if (t > X.diag + .35 && t < X.diag + 1.5) { const a = sc(0, 0); const q = cl((t - X.diag - .35) / .3); k.arrow(a[0], a[1], a[0] + u * .8, a[1] - u * .8, 'r', 16, { k: q, h: 40, dash: [22, 16] }); k.cross(a[0] - u * .8, a[1] - u * .5, 40, 'r', q, 18); }
    // one left over, then the wrong place
    if (t > X.try[0] && t < X.try[1] + .2) { box_(3, 2, I.a, 18, cl((t - X.try[0]) / .25)); const v = sc(3, 2); k.tag('left over', [950, v[1]], 'r', { k: cl((t - X.try[0]) / .25), z: 50 }); }
    if (t > X.try[2] && t < X.colour) { const v = sc(0, 3); box_(0, 3, I.k, 16, cl((t - X.try[2]) / .25)); k.tag('ends here', [v[0] + 20, v[1] - u * .82], 'w', { k: cl((t - X.try[2]) / .25), z: 50 }); }
    // each step changes colour: only the tile left and the tile landed on stay bright
    const steps = [[X.s1, [0, 0], [1, 0], 'dark \u2192 light'], [X.s2, [1, 0], [1, 1], 'light \u2192 dark'], [X.s3, [1, 1], [2, 1], 'dark \u2192 light'], [X.s3 + .45, [2, 1], [2, 2], 'light \u2192 dark']];
    const st = steps.filter(q => t >= q[0]).pop();
    if (st && t < s.wt(9) - .1) { all(([c, r]) => !(c === st[1][0] && r === st[1][1]) && !(c === st[2][0] && r === st[2][1])).forEach(([c, r]) => dimTile(c, r, .6)); box_(st[1][0], st[1][1], I.a, 10); box_(st[2][0], st[2][1], I.a, 18); k.tag(st[3], [540, sc(0, 3)[1] - u * .82], 'r', { k: cl((t - st[0]) / .2), z: 58 }); }
    // the numbers
    if (t > X.nt[0] - .1 && t < X.way) {
      const only = t > X.odd && t < X.even ? 1 : t > X.even && t < s.wt(10) ? 0 : -1;
      RUN2.forEach(([c, r], i) => { const q = cl((t - X.nt[i]) / .2); if (q <= 0) return; const v = sc(c, r), big = i === 15 && t > X.sixteen; k.disc(String(i + 1), v[0] - u * .2, v[1] - u * .2, big ? 52 : 37, big ? I.a : I.p, { k: q, tc: big ? I.p : I.k }); });
      if (only >= 0) { all(([c, r]) => (RUN2.findIndex(p => p[0] === c && p[1] === r) + 1) % 2 !== only).forEach(([c, r]) => dimTile(c, r, .8)); k.tag(only ? 'odd: all dark' : 'even: all light', [540, sc(0, 3)[1] - u * .82], 'r', { z: 58 }); }
      if (t > X.sixteen && t < X.corner) { all(([c, r]) => !(c === 0 && r === 3)).forEach(([c, r]) => dimTile(c, r, .72 * cl((t - X.sixteen) / .3))); box_(0, 3, I.a, 18); const v = sc(0, 3); k.tag(t > X.light ? '16: a light one' : 'last one: 16', [v[0] + u * .9, v[1] - u * .82], 'r', { k: cl((t - X.sixteen) / .25), z: 54 }); }
    }
    if (t > X.corner && t < X.way) { all(([c, r]) => !(c === 3 && r === 3) && !(t > X.never && c === 0 && r === 3)).forEach(([c, r]) => dimTile(c, r, .72 * cl((t - X.corner) / .3))); box_(3, 3, I.a, 18); const v = sc(3, 3), lab = v[1] - u * .82; k.tag(t > X.cdark ? 'corner: dark' : 'corner', [v[0] - 20, lab], 'r', { k: cl((t - X.corner) / .25), z: 52 }); if (t > X.never) { box_(0, 3, I.k, 14); k.tag('16: light', [sc(0, 3)[0] + 20, lab], 'w', { z: 52 }); k.cross(540, lab, 36, 'r', cl((t - X.never) / .35), 18); } }
    // any other way: it still ends on a light one
    if (t >= X.way && t < X.quip) { box_(3, 3, I.a, 18); k.tag('corner: dark', [sc(3, 3)[0] - 20, sc(3, 3)[1] - u * .82], 'r', { z: 52 }); RUN3.forEach(([c, r], i) => { if (i % 1 === 0 && t >= X.t3 + (X.end3 - X.t3) * i / 15 && i === 15) { const v = sc(c, r); box_(c, r, I.k, 14); k.disc('16', v[0] - u * .2, v[1] - u * .2, 48, I.a, { tc: I.p }); k.tag('16: light again', [300, sc(3, 3)[1] - u * .82], 'w', { z: 52 }); } }); }
    // footprints over the clean floor
    if (t > X.quip + .1) { const F_ = [[-1.75, 1.6], [-1.25, 1.25], [-1.0, .7], [-.45, .5], [-.3, -.1], [.3, -.25], [.45, -.9], [1.05, -1.0], [1.25, -1.65]]; F_.forEach(([x, z], i) => { const q = cl((t - X.quip - .1 - i * .07) / .15); if (q <= 0) return; const v = P([x, .1, z]); g.save(); g.translate(v[0], v[1]); g.rotate(.75); g.scale(q, q); g.fillStyle = I.a; g.strokeStyle = I.p; g.lineWidth = 8; for (const [dy, rx, ry] of [[-15, 22, 32], [34, 16, 14]]) { g.beginPath(); g.ellipse(0, dy, rx, ry, 0, 0, TAU); g.stroke(); g.fill(); } g.restore(); }); }
  },
});

// ------------------------------------------------------------------ 214 · a floor 13 across and 11 down. Square tiles slide in from the side
const I214 = { k: '#2e1a2e', a: '#12806f', b: '#ffa552', p: '#f4f1e4' };
const GREEDY = [[11, 0, 0], ...N(5, i => [2, 11, i * 2]), [1, 11, 10], [1, 12, 10]];
const BEST = [[7, 0, 0, RED], [6, 7, 0, YEL], [4, 0, 7, YEL], [4, 4, 7, RED], [5, 8, 6, RED], [1, 7, 6, BLK]];
const FIVE = [[8, 0, 0, RED], [5, 8, 0, YEL], [5, 8, 5, RED], [3, 0, 8, YEL], [3, 3, 8, RED]];
F.QQ214 = lesson({
  skin: skinOf(I214), n: 14, ask: 3, feats: ['Brainteasers', 'Quant puzzles', 'Logic games'], mood: 'day', look: LOOK, post: inks(I214), music: 'lofi*.5', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 60, ansH: 84,
  facts: [['2@11', 'floor:', '11 by 13', 'r'], ['2@square', '', 'square tiles only'], ['2@size', '', 'any size']],
  cast: { l: ['s1 h:side/black hat:cap/red t:vest/red l:black f:black nomark mo:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'l:flat+rest', 13: 'l:worry+show', 14: 'l:smile+show' },
  work: [['7@8', 'biggest first: {r|8} tiles'], ['8@7', '7, 6', '9@4', ', 4, 4', '9@5', ', 5', '10@1', ', 1'], ['11@never', 'with 5 it never fits']], answer: ['12@6', '6 tiles'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .1, 60, WHT, 0, -.6, 0), B(13.4, .3, 11.4, BLK, 0, -.42, 0), B(13, .1, 11, WHT, 0, -.2, 0), ...N(12, i => B(.07, .04, 11, YEL, i - 5.5, -.1, 0)), ...N(10, i => B(13, .04, .07, YEL, 0, -.1, i - 4.5)));
    const tile = (n, x, y, col) => { const o = G(B(n - .04, .16, n - .04, BLK, 0, -.08, 0), B(n - .2, .04, n - .2, col, 0, .08, 0)); o.home = [x + n / 2 - 6.5, y + n / 2 - 5.5]; o.n = n; o.col = col; s.add(o); o.visible = false; return o; };
    const gr = GREEDY.map(([n, x, y]) => tile(n, x, y, n === 11 ? RED : n === 2 ? YEL : BLK));
    const best = BEST.map(q => tile(...q)), five = FIVE.map(q => tile(...q));
    const X = s.X = { d11: w(2, '11') - .1, d13: w(2, '13') - .1, sq: w(2, 'square') - .15, size: w(2, 'size') - .5 };
    const two = w(6, 'five') - .1, ones = w(6, '2#3') - .1;
    X.gin = [w(5, '11#2') - .6, ...N(5, i => two + i * .28), ones, ones + .25]; X.strip = w(6, 'strip') - .2; X.wide = w(6, '2') - .1; X.eight = w(7, '8') - .1; X.gap = w(7, 'awkward') - .2; X.clear = w(8) - .1;
    X.bin = [w(8, '7') - .45, w(8, '6') - .45, w(9, '4') - .5, w(9, '4') - .1, w(9, '5') - .45, w(10, '1') - .3];
    X.across = w(8, '13') - .2; X.hole = w(10, 'gap') - .2; X.six = w(11, '6') - .1; X.five = w(11, 'every') - .2; X.never = w(11, 'never') - .1; X.back = w(12) - .15; X.quip = s.u[12].s - .5;
    X.demo = tile(3, 0, 0, RED);
    s.sfx.push(...X.gin.map((t, i) => ({ n: i ? 'click' : 'thud', t: t + .4, g: i ? .4 : .5 })), ...X.bin.map(t => ({ n: 'click', t: t + .4, g: .5 })), { n: 'slide', t: X.clear, g: .4 }, { n: 'wrong', t: X.never, g: .35 }, { n: 'pop', t: X.eight, g: .4 }, { n: 'pop', t: X.six, g: .4 });
    signOn(s, 'BARCLAYS', 'Square tiles only #214', 0, -2, 17);
    orbit(s, [[{ t: 0 }, top(29.5), 0], [{ t: s.wt(3) - .4 }, top(33, [0, 0, 0]), .9], [{ t: s.wt(5) - .9 }, top(36.5, [.85, 0, -.3]), 1], [{ t: X.quip }, top(38, [3.1, 0, -.4]), .9]], .06);
    const man = guest(s, 'l', { from: 'right', x: 880, y: 590, h: 215, yaw: -.35, keep: 1 }); paint(s, 'l', WHT);
    const disc = G(C(.3, .3, .06, BLK, 0, -.03, 0, 36), C(.25, .25, .08, RED, 0, -.04, 0, 36)).rx(PI / 2); disc.position.set(0, .12, .14); disc.in(s.P.l.arms[1].grip);
    return t => { man(t);
      const put = (o, t0, t1) => { const q = eo((t - t0) / .45), out = t1 ? ei((t - t1) / .5) : 0; o.visible = t > t0 && out < 1; o.position.set(o.home[0] + 17 * (1 - q) - 19 * out, .02 + .6 * (1 - q), o.home[1]); };
      gr.forEach((o, i) => put(o, X.gin[i], X.clear + i * .03));
      best.forEach((o, i) => put(o, X.bin[i], null));
      // the five-tile try borrows the floor for a moment
      if (t > X.five && t < X.back + .5) best.forEach((o, i) => { const off = eio((t - X.five) / .4) * (1 - eio((t - X.back) / .45)); o.position.x = o.home[0] - 19 * off; });
      five.forEach((o, i) => put(o, X.five + .25 + i * .15, X.back - .15));
      // a sample square that can be any size
      const d = X.demo, on = t > X.sq && t < s.wt(3) - .15; d.visible = on; if (on) { const q = eo((t - X.sq) / .45), sz = 1 + .7 * sin(cl((t - X.size) / 1.1) * TAU) * (t > X.size ? 1 : 0), out = ei((t - s.wt(3) + .5) / .35); d.position.set(.0 + 13 * (1 - q) + 15 * out, .3, 0); d.scale.set(sz, 1, sz); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I214;
    const o = P([0, 0, 0]), u = P([1, 0, 0])[0] - o[0]; const sc = (x, y, h = .1) => P([x - 6.5, h, y - 5.5]);
    const rect = (x, y, w_, h_) => { const a = sc(x, y), b = sc(x + w_, y + h_); return [a[0], a[1], b[0] - a[0], b[1] - a[1]]; };
    const dim = (x, y, w_, h_, a = .72) => veil(g, I.p, ...rect(x, y, w_, h_), a);
    const num = (n, x, y, col, q = 1) => { if (q <= 0) return; const v = sc(x + n / 2, y + n / 2, .2), z = n >= 4 ? Math.min(76, u * n * .24) : n === 2 ? 56 : 42; ink(g, n >= 4 ? `${n} \u00d7 ${n}` : String(n), v[0], v[1], z, col === YEL ? I.k : I.p, q); };
    if (past('2@11') && t < X.gin[0]) { k.dim([-7.15, .1, -5.5], [-7.15, .1, 5.5], '11', 'r', { k: on('2@11', .4), z: 62, w: 10 }); k.dim([-6.5, .1, -6.2], [6.5, .1, -6.2], '13', 'r', { k: cl((t - X.d13) / .4), z: 62, w: 10 }); }
    const gOn = t < X.clear, bOn = t > X.clear && !(t > X.five && t < X.back + .4);
    if (gOn) GREEDY.forEach(([n, x, y], i) => num(n, x, y, n === 11 ? RED : n === 2 ? YEL : BLK, cl((t - X.gin[i] - .35) / .2)));
    if (bOn) BEST.forEach(([n, x, y, c], i) => num(n, x, y, c, cl((t - X.bin[i] - .35) / .2)));
    if (t > X.five + .7 && t < X.back - .15) FIVE.forEach(([n, x, y, c]) => num(n, x, y, c));
    // the thin strip
    if (t > X.strip && t < X.gin[1]) { dim(0, 0, 11, 11); frame(g, ...rect(11, 0, 2, 11), I.a, 14, 1, I.p); }
    if (t > X.wide && t < X.gin[1]) k.dim([4.5, .2, -6.0], [6.5, .2, -6.0], '2', 'r', { k: cl((t - X.wide) / .3), z: 60, w: 10 });
    if (t > X.gap && t < X.clear) { dim(0, 0, 11, 11, .75 * cl((t - X.gap) / .3)); frame(g, ...rect(11, 0, 2, 11), I.a, 16, 1, I.p); const v = sc(12, 0); k.tag('awkward gap', [v[0] - 40, v[1] - 48], 'r', { k: cl((t - X.gap) / .25), z: 52 }); }
    // tile counter, to the right of the floor
    const count = gOn ? X.gin.filter(q => t > q + .4).length : t > X.five && t < X.back ? 0 : X.bin.filter(q => t > q + .4).length;
    if (count && t > s.wt(5) && t < X.quip) { const hot = (t > X.eight && t < X.gap) || (t > X.six && t < X.five); k.disc(String(count), 966, sc(0, 4.5)[1], hot ? 74 : 54, hot ? I.a : I.k, { tc: I.p }); ink(g, count === 1 ? 'tile' : 'tiles', 966, sc(0, 4.5)[1] + (hot ? 108 : 90), 40, I.k); }
    // thirteen across
    if (t > X.across && t < X.bin[2]) { k.dim([-6.5, .2, -6.15], [.5, .2, -6.15], '7', 'r', { z: 54, k: cl((t - X.across) / .3) }); k.dim([.5, .2, -6.15], [6.5, .2, -6.15], '6', 'r', { z: 54, k: cl((t - X.across) / .3) }); k.tag('7 + 6 = 13', [540, sc(0, 8.8)[1]], 'r', { k: cl((t - X.across - .2) / .25), z: 66 }); }
    // the one tiny gap
    if (t > X.hole && t < X.six) { BEST.slice(0, 5).forEach(([n, x, y]) => dim(x, y, n, n, .7 * cl((t - X.hole) / .3))); frame(g, ...rect(7, 6, 1, 1), I.a, 14, cl((t - X.hole) / .3), I.p); }
    // five tiles leave holes
    if (t > X.never && t < X.back - .15) { const q = cl((t - X.never) / .3), H_ = [[0, 8 + 3, 0, 0], [6, 8, 2, 3], [8, 10, 5, 1]]; frame(g, ...rect(6, 8, 2, 3), I.a, 14, q, I.p); frame(g, ...rect(8, 10, 5, 1), I.a, 14, q, I.p); const v = sc(3, 0); k.tag('5 tiles: holes left', [540, v[1] - 50], 'r', { k: q, z: 52 }); }
  },
});

// ------------------------------------------------------------------ 15 · shapes on a table, grown from one square to five like a family tree
const I15 = { k: '#10262e', a: '#c8385a', b: '#f2b23c', p: '#dff0e4' };
const SQ = [[0, 0]], DOM = [[0, 0], [1, 0]], I3 = [[0, 0], [1, 0], [2, 0]], V3 = [[0, 0], [0, 1], [1, 1]];
const TET = [[[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 2]], [[1, 0], [2, 0], [0, 1], [1, 1]]];
const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const canon = c => { let best = null; for (let f = 0; f < 8; f++) { let q = c.map(([x, y]) => [x, y]); if (f & 1) q = q.map(([x, y]) => [-x, y]); for (let i = 0; i < f >> 1; i++) q = q.map(([x, y]) => [-y, x]); const a = Math.min(...q.map(p => p[0])), b = Math.min(...q.map(p => p[1])); const k = q.map(([x, y]) => `${x - a},${y - b}`).sort().join(' '); if (best === null || k < best) best = k; } return best; };
const nbrs = c => { const has = new Set(c.map(String)), out = new Map(); c.forEach(([x, y]) => N4.forEach(([a, b]) => { const p = [x + a, y + b]; if (!has.has(String(p))) out.set(String(p), p); })); return [...out.values()]; };
const mid = c => [(Math.min(...c.map(p => p[0])) + Math.max(...c.map(p => p[0]))) / 2, (Math.min(...c.map(p => p[1])) + Math.max(...c.map(p => p[1]))) / 2];
const CAND = TET.flatMap((c, i) => nbrs(c).map(p => ({ cells: [...c, p], parent: i, add: p, key: canon([...c, p]) })));
const FIRST = new Map(); CAND.forEach((q, i) => { if (!FIRST.has(q.key)) FIRST.set(q.key, i); });
const KEEP = [...FIRST.values()]; const UKEY = canon([[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]]);
const WZ = y => (y - 645) / 100, WX = x => (x - 540) / 100;
F.QQ15 = lesson({
  skin: skinOf(I15), n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Probability'], mood: 'day', look: LOOK, post: inks(I15), music: 'heist*.45', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 60, ansH: 84,
  facts: [['2@5', '', '5 squares', 'r'], ['2@edge', '', 'edge to edge'], ['3@flip', 'turned or flipped:', 'same']],
  cast: { c: ['s1 h:quiff/black t:shirt/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 13: 'c:happy+point', 14: 'c:smile+rest' },
  work: [['7@3', '1, 2, 3 squares: {r|1, 1, 2}'], ['8@5', '4 squares: {r|5}'], ['10@cross', 'cross out the turned copies'], ['11@12', '5 squares: {r|12}']], answer: ['12@12', '12 shapes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .1, 60, WHT, 0, -.6, 0));
    // a shape: unit tiles, one unit apart, centred. Scale it to the size wanted
    const shape = (cells, col = RED) => { const [mx, my] = mid(cells), o = G(...cells.map(([x, y]) => G(B(1.08, .14, 1.08, BLK, 0, -.1, 0), B(.84, .06, .84, col, 0, .04, 0)).at(x - mx, 0, y - my))); s.add(o); o.visible = false; return o; };
    // place in screen pixels: centre (x, y), cell size z, turn a
    const put = (o, x, y, z, a = 0) => { o.visible = z > .5; o.position.set(WX(x), 0, WZ(y)); o.scale.set(z / 100, z / 100, z / 100); o.rotation.y = a; };
    const X = s.X = { five: w(2, '5') - .15, stick: w(2, 'stick') - .1, edge: w(2, 'edge') - .1, turn: w(3, 'turn') - .1, flip: w(3, 'flip') - .1, same: w(3, 'count') - .35, ask: w(4) - .25 };
    X.draw = w(6, 'start') - .2; X.miss = w(6, 'miss') - .1; X.build = w(6, 'build') - .1;
    X.one = w(7, '1') - .2; X.two = w(7, '2') - .2; X.three = w(7, '3') - .2; X.line = w(7, 'line') - .1; X.corner = w(7, 'corner') - .1;
    X.stick4 = w(8, 'stick') - .1; X.everywhere = w(8, 'everywhere') - .1; X.away = w(8, 'Throw') - .1; X.five4 = w(8, '5') - .2; X.blocks = w(8, 'falling') - .2;
    X.again = w(9) + .1; X.each = w(9, 'each') - .1; X.every = w(9, 'every') - .1; X.lots = w(10, 'lots') - .7; X.most = w(10, 'most') - .1; X.cross = w(10, 'cross') - .1; X.left = w(11, '12') - .9; X.four = w(11, 'because') - .1; X.quip = s.u[12].s - .5;
    // the five loose squares of the facts
    const P5 = [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1]]; const loose = N(5, () => shape(SQ));
    const twin = shape([[0, 0], [0, 1], [0, 2], [1, 2], [0, 3]], YEL), mover = shape([[0, 0], [0, 1], [0, 2], [1, 2], [0, 3]]);
    const doodle = [[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]]].map(c => shape(c, YEL));
    const t1 = shape(SQ), t2 = shape(DOM), t3 = [shape(I3), shape(V3)], t4 = TET.map(c => shape(c, YEL));
    const dups = [shape(TET[2], YEL), shape(TET[3], YEL)];
    const five = CAND.map(q => shape(q.cells));
    const gridAt = j => [165 + (j % 4) * 250, 400 + (j / 4 | 0) * 215];
    const slot = i => [87 + (i % 7) * 151, 500 + (i / 7 | 0) * 86];
    const uj = KEEP.findIndex(i => CAND[i].key === UKEY), ui = KEEP[uj];
    const sofa = canon([[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]]); let ua = 0; { const c = CAND[ui].cells, [mx, my] = mid(c); for (let r = 0; r < 4; r++) { const a = r * PI / 2, q = c.map(([x, y]) => [Math.round((x - mx) * cos(a) + (y - my) * sin(a) + 10), Math.round(-(x - mx) * sin(a) + (y - my) * cos(a) + 10)]); const ys = q.map(p => p[1]), top_ = Math.min(...ys); if (q.filter(p => p[1] === top_).length === 3) { ua = a; break; } } }
    // the boxed copies turn (and flip) until they match the first of them
    const rel = c => { const [mx, my] = mid(c); return c.map(([x, y]) => [x - mx, y - my]); }, str = q => q.map(([x, y]) => `${Math.round(x * 2)},${Math.round(y * 2)}`).sort().join(' ');
    const key3 = CAND[KEEP[3]].key, pair = CAND.map((c, i) => c.key === key3 ? i : -1).filter(i => i >= 0), base = str(rel(CAND[pair[0]].cells));
    const fix = new Map(pair.slice(1).map(i => { for (const f of [1, -1]) for (let r = 0; r < 4; r++) { const a = r * PI / 2; if (str(rel(CAND[i].cells).map(([x, y]) => [x * f * cos(a) + y * sin(a), -x * f * sin(a) + y * cos(a)])) === base) return [i, [f, r > 2 ? a - TAU : a]]; } return [i, [1, 0]]; }));
    s.my = { gridAt, slot, uj };
    s.sfx.push({ n: 'click', t: X.edge, g: .5 }, { n: 'swish', t: X.turn, g: .35 }, { n: 'swish', t: X.flip, g: .35 }, { n: 'wrong', t: X.miss + .3, g: .3 }, ...[X.one, X.two, X.three, X.stick4].map(t => ({ n: 'pop', t, g: .45 })), ...N(5, i => ({ n: 'click', t: X.everywhere + .5 + i * .2, g: .35 })), { n: 'whoosh', t: X.again, g: .4 }, { n: 'slide', t: X.cross, g: .4 }, { n: 'ding', t: X.left + .9, g: .3 });
    signOn(s, 'MAKO', 'Five squares #15', 0, -.6, 8.4);
    orbit(s, [[{ t: 0 }, top(19.2), 0]], .0);
    const man = guest(s, 'c', { from: 'right', x: 850, y: 590, h: 220, yaw: -.35, keep: 1 }); paint(s, 'c', WHT);
    return t => { man(t);
      // five squares come together
      const L = 100, [mx, my] = mid(P5);
      loose.forEach((o, i) => { if (t > X.turn - .5) { o.visible = false; return; } const born = eo((t - .9 - i * .08) / .6), q = eio((t - X.stick - i * .12) / .6); const home = [540 + (P5[i][0] - mx) * L, 560 + (P5[i][1] - my) * L]; let from = [[190, 370], [830, 340], [230, 760], [560, 790], [880, 730]][i]; let x = lerp(from[0], home[0], q), y = lerp(from[1], home[1], q); if (i === 4) { const c = eio((t - X.edge + .45) / .35), e = eio((t - X.edge) / .4); const corner = [540 + (3 - mx) * L + 8, 560 + (2 - my) * L + 8]; const near = [lerp(from[0], corner[0], c), lerp(from[1], corner[1], c)]; x = lerp(near[0], home[0], e); y = lerp(near[1], home[1], e); } put(o, x, y, L * born); });
      // turn and flip: the red one lands on the yellow one
      const pairOn = t > X.turn - .5 && t < X.ask; if (!pairOn) { twin.visible = mover.visible = false; } else { const inn = eo((t - X.turn + .5) / .45); put(twin, 740, 560, 78 * inn); const r = eio((t - X.turn) / .7); const fl = eio((t - X.flip) / .7); const slide = eio((t - X.same) / .6); put(mover, lerp(340, 740, slide), 560, 78 * inn, -PI / 2 * (1 - r)); mover.position.y = .3; mover.scale.x *= t < X.flip ? -1 : -cos(PI * fl); if (Math.abs(mover.scale.x) < .02) mover.scale.x = .02; }
      // the question: one example and the rest unknown
      // drawing them at random misses one
      doodle.forEach((o, i) => { const q = eo((t - X.draw - i * .22) / .3), out = eio((t - X.one + .45) / .35); if (t < X.draw + i * .22 || t > X.one - .1) { o.visible = false; return; } put(o, [200, 540, 860, 330, 640][i], [420, 440, 420, 720, 740][i], 52 * q * (1 - out), [.1, -.2, .15, -.1, .2][i]); });
      const one = shape_ => shape_;
      if (t > X.ask && t < X.draw) { loose.forEach((o, i) => put(o, 540 + (P5[i][0] - mx) * 92, 500 + (P5[i][1] - my) * 92, 92 * eo((t - X.ask) / .4))); }
      // the family tree
      const lift = eio((t - X.again) / .8);
      const born = (T0, d = .4) => eo((t - T0) / d);
      const q1 = born(X.one), q2 = born(X.two), q3 = born(X.three);
      if (t < X.one) t1.visible = false; else put(t1, 540, 345 - 300 * lift, 58 * q1 * (1 - lift));
      if (t < X.two) t2.visible = false; else put(t2, 540, lerp(345, 445, q2) - 340 * lift, 58 * (1 - lift));
      t3.forEach((o, i) => { if (t < X.three + i * .15) { o.visible = false; return; } const q = born(X.three + i * .15); const hop = .2 * sin(PI * cl((t - (i ? X.corner : X.line)) / .5)); put(o, lerp(540, i ? 760 : 320, q), lerp(445, 575, q) - 420 * lift, (58 + 58 * hop) * (1 - lift)); });
      const px = i => [130, 335, 540, 745, 950][i];
      t4.forEach((o, i) => { const T0 = X.everywhere + .5 + i * .2; if (t < T0 || t > X.left + .3) { o.visible = false; return; } const q = born(T0, .5), src = i < 2 ? [i ? 760 : 320, 575] : [540, 575]; const hop = .12 * sin(PI * cl((t - X.blocks - i * .1) / .45)); const out = eio((t - X.most - .9) / .7); put(o, lerp(src[0], px(i), q), lerp(lerp(src[1], 790, q), 360, lift), lerp(46, 34, lift) * (1 + hop) * (1 - (t > X.left - .3 ? eio((t - X.left + .3) / .5) : 0))); });
      dups.forEach((o, j) => { const T0 = X.everywhere + 1.0 + j * .25, T1 = X.away + .5 + j * .15; if (t < T0 || t > T1 + .5) { o.visible = false; return; } const q = born(T0, .45), g_ = eio((t - T1) / .45); put(o, lerp(540, j ? 790 : 620, q), lerp(575, 915, q), 30 * (1 - g_), PI / 2 * (j ? 1 : 2)); });
      // every one of the twelve comes from a four
      five.forEach((o, i) => { const j = KEEP.indexOf(i), T0 = X.lots + i * .025; if (t < T0) { o.visible = false; return; } const q = born(T0, .4), c = CAND[i], src = [px(c.parent), 360], sl = slot(i);
        let x = lerp(src[0], sl[0], q), y = lerp(src[1], sl[1], q), z = 19, a = 0;
        if (j < 0) { const g_ = eio((t - X.cross - .6 - (i % 7) * .06) / .5); z *= 1 - g_; }
        else { const m = eio((t - X.left - j * .03) / .7), [gx, gy] = gridAt(j); x = lerp(x, gx, m); y = lerp(y, gy, m); z = lerp(19, 38, m); if (j === uj) { a = ua * m; const up = eio((t - X.quip) / .6); x = lerp(x, 330, up); y = lerp(y, 640, up); z = lerp(z, 120, up); } else if (t > X.quip) { z *= 1 - eio((t - X.quip) / .4); } }
        put(o, x, y, z, a);
        const fx = fix.get(i); if (fx && t > X.most + .3) { const m = eio((t - X.most - .3) / .7); o.rotation.y = fx[1] * m; const f = fx[0] < 0 ? cos(PI * m) : 1; o.scale.x = (abs(f) < .05 ? .05 : f) * z / 100; } });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I15; const o = P([0, 0, 0]), u = (P([1, 0, 0])[0] - o[0]) / 100; const S_ = (x, y) => P([WX(x), .1, WZ(y)]);
    const txt = (str, x, y, z, c, q = 1) => { const v = S_(x, y); ink(g, str, v[0], v[1], z * u, c, q, 'center', I.p); };
    if (t > X.edge - .1 && t < X.edge + .25) { const v = S_(690, 690); k.cross(v[0] + 20, v[1], 34, 'r', cl((t - X.edge + .1) / .2), 16); }
    if (t > X.same + .5 && t < X.ask) { txt('same shape', 740, 790, 62, I.a, cl((t - X.same - .5) / .25)); }
    if (t > X.turn && t < X.same) txt(t < X.flip ? 'turn it' : 'flip it', 340, 790, 62, I.a, cl((t - X.turn) / .25));
    if (t > X.ask && t < X.draw) { txt('how many like this?', 540, 750, 58, I.a, cl((t - X.ask - .2) / .3)); }
    if (t > X.miss && t < X.one - .25) { const v = S_(880, 730), z = 130 * u; g.save(); g.setLineDash([20, 16]); g.strokeStyle = I.a; g.lineWidth = 10; g.strokeRect(v[0] - z / 2, v[1] - z / 2, z, z); g.restore(); txt('?', 880, 733, 90, I.a); txt('missed one', 880, 860, 48, I.a, cl((t - X.miss) / .25)); }
    // tree branches and counts
    if (t > X.one && t < X.again) {
      const ln = (a, b, T0) => { const q = cl((t - T0) / .35); if (q <= 0) return; const p = S_(...a), r = S_(...b); k.seg(p[0], p[1], lerp(p[0], r[0], q), lerp(p[1], r[1], q), 'w', 7); };
      ln([540, 378], [540, 412], X.two); ln([500, 472], [320, 540], X.three); ln([580, 472], [760, 540], X.three);
      if (t < X.stick4) { txt('1', 250, 345, 60, I.a, cl((t - X.one) / .2)); txt('1', 250, 445, 60, I.a, cl((t - X.two) / .2)); txt('2', 90, 575, 70, I.a, cl((t - X.three) / .2)); }
      if (t > X.line && t < X.corner + .2) txt('a line', 320, 660, 46, I.k); if (t > X.corner && t < X.stick4) txt('a corner', 790, 670, 46, I.k);
    }
    // ghost squares wherever another one could go
    const ghosts = (cells, x, y, z, q) => { if (q <= 0) return; const [mx, my] = mid(cells); nbrs(cells).forEach(([a, b], i) => { const e = cl(q * 2 - i * .08); if (e <= 0) return; const v = S_(x + (a - mx) * z, y + (b - my) * z), h = z * u * .72 * e; g.fillStyle = I.p; g.fillRect(v[0] - h / 2, v[1] - h / 2, h, h); g.strokeStyle = I.a; g.lineWidth = 6; g.strokeRect(v[0] - h / 2, v[1] - h / 2, h, h); }); };
    if (t > X.stick4 && t < X.away) { const q = cl((t - X.stick4) / .7); ghosts(I3, 320, 575, 58, q); ghosts(V3, 760, 575, 58, q); }
    if (t > X.away + .2 && t < X.five4) { k.tag('same, throw away', S_(350, 915), 'r', { z: 44 }); [[620, 915], [790, 915]].forEach(([x, y], j) => { if (t < X.away + .5 + j * .15) { const a = S_(x - 62, y + 30), b = S_(x + 62, y - 30); k.seg(a[0], a[1], b[0], b[1], 'r', 12); } }); }
    if (t > X.five4 && t < X.again) { txt(t > X.blocks ? '5 shapes, the falling blocks' : '5 shapes', 540, 910, 60, I.a, cl((t - X.five4) / .25)); }
    const px = i => [130, 335, 540, 745, 950][i];
    if (t > X.each && t < X.lots) { const i = Math.min(4, Math.floor(cl((t - X.each) / (X.lots - X.each - .1)) * 5)); ghosts(TET[i], px(i), 360, 34, cl((t - X.each) / .3)); const v = S_(px(i), 455); k.arrow(v[0], v[1] + 70, v[0], v[1], 'r', 14, { h: 34 }); txt('add a square on every edge', 540, 660, 54, I.a); }
    if (t > X.lots + .9 && t < X.left) txt(`${CAND.length} of them`, 540, 440, 46, I.a, cl((t - X.lots - .9) / .25));
    // one pair shown, then the rest are struck out
    if (t > X.most && t < X.cross) { const key = CAND[KEEP[3]].key, idx = CAND.map((c, i) => c.key === key ? i : -1).filter(i => i >= 0); idx.forEach(i => { const v = S_(...s.my.slot(i)); frame(g, v[0] - 48 * u, v[1] - 44 * u, 96 * u, 88 * u, I.a, 9, cl((t - X.most) / .2), I.p); }); }
    if (t > X.cross && t < X.cross + 1.2) CAND.forEach((c, i) => { if (KEEP.includes(i)) return; const g_ = eio((t - X.cross - .6 - (i % 7) * .06) / .5); if (g_ >= 1) return; const [x, y] = s.my.slot(i), a = S_(x - 46, y + 30), b = S_(x + 46, y - 30), q = cl((t - X.cross - (i % 7) * .05) / .25); if (q > 0) k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), 'w', 7, { a: 1 - g_ }); });
    if (t > X.left + .8 && t < X.four) txt('12 left', 540, 950, 64, I.a, cl((t - X.left - .8) / .25));
    // take a square off one of them: it is one of the fours
    if (t > X.four && t < X.quip - .1) { const j = 5, c = CAND[KEEP[j]], [x, y] = s.my.gridAt(j), [mx, my] = mid(c.cells), v = S_(x + (c.add[0] - mx) * 38, y + (c.add[1] - my) * 38), h = 38 * u, q = cl((t - X.four) / .3);
      KEEP.forEach((_, n) => { if (n === j) return; const [a, b] = s.my.gridAt(n), w_ = S_(a, b); veil(g, I.p, w_[0] - 122 * u, w_[1] - 105 * u, 244 * u, 210 * u, .7 * q); });
      const e = .6 + .4 * sin((t - X.four) * 9); g.fillStyle = I.p; g.fillRect(v[0] - h / 2, v[1] - h / 2, h, h); g.setLineDash([9, 7]); g.strokeStyle = I.k; g.lineWidth = 6; g.strokeRect(v[0] - h / 2, v[1] - h / 2, h, h); g.setLineDash([]); txt('take one off: a 4', 540, 950, 60, I.a, q); }
  },
});

// ------------------------------------------------------------------ 447 · a round pier from above, ten berths. A red frame of six slides round it
const I447 = { k: '#1c1440', a: '#e2461f', b: '#2f8fd0', p: '#fbf0d9' };
const RING = [1, 1, 0, 0, 1, 0, 1, 1, 0, 1], TH = i => -PI / 2 + i * TAU / 10, RB = 3.25;
F.QQ447 = lesson({
  skin: skinOf(I447), n: 14, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I447), music: 'march*.4', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 60, ansH: 84,
  facts: [['2@10', '', '10 berths', 'r'], ['2@6', '', '6 boats'], ['3@swap', '1 move:', 'swap 2 berths']],
  cast: { a: ['s1 h:crop/black hat:beanie/red t:puffer/black l:black f:black nomark beard:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'a:flat+rest', 13: 'a:angry+point', 14: 'a:flat+rest' },
  work: [['7@frame', 'frame 6 berths in a row'], ['8@1', '1 move for every gap'], ['9@3', 'gaps: 3', '9@2', ', then 2', '11@1', ', then {r|1}']], answer: ['12@1', '1 move'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(70, .1, 70, YEL, 0, -.5, 0));
    // the pier: a ring of planks, finger jetties between the berths, and a walkway to shore
    s.add(...N(40, i => { const a = i / 40 * TAU, o = G(B(.6, .28, .36, WHT, 0, -.4, 0), B(.6, .02, .03, BLK, 0, -.12, .18)); o.position.set(2.2 * cos(a), 0, 2.2 * sin(a)); o.rotation.y = -a; return o; }), ...[1.9, 2.5].map(r => T(r, .05, BLK, 0, -.13, 0, 60).rx(PI / 2)), ...N(10, i => { const a = TH(i) + PI / 10, o = G(B(1.25, .2, .12, BLK, 0, -.36, 0)); o.position.set(3.1 * cos(a), 0, 3.1 * sin(a)); o.rotation.y = -a; return o; }));
    const boat = () => { const hull = poly([[-.72, -.34], [.2, -.36], [.78, 0], [.2, .36], [-.72, .34]], .24, RED).rx(-PI / 2).at(0, -.02, 0), deck = poly([[-.6, -.22], [.18, -.24], [.54, 0], [.18, .24], [-.6, .22]], .04, WHT).rx(-PI / 2).at(0, .13, 0); return G(hull, deck); }; const sailOf = () => { const o = G(poly([[-.6, 0], [0, 0], [0, 1.12]], .05, WHT), poly([[.1, 0], [.5, 0], [.1, .84]], .05, WHT), rod([.05, 0, 0], [.05, 1.22, 0], .04, BLK), rod([-.66, -.01, .03], [.56, -.01, .03], .035, BLK)); o.rotation.x = -.62; s.add(o); return o; };
    const home = [0, 1, 4, 6, 7, 9]; const boats = home.map(i => { const o = boat(); o.scale.setScalar(1.15); o.berth = i; o.sail = sailOf(); s.add(o); return o; });
    const X = s.X = { berths: w(2, '10') - .2, six: w(2, '6') - .2, four: w(2, '4') - .1, next: w(3, 'next') - .2, move: w(3, 'move') - .15, swap: w(3, 'swap') - .1 };
    X.think = w(6, 'end') - .2; X.frame = w(7, 'frame') - .3; X.gap = w(8, 'gap') - .2; X.outside = w(8, 'outside') - .15; X.fill = w(8, 'fill#2') - .1; X.one = w(8, '1') - .1;
    X.g3 = w(9, '3') - .2; X.slide = w(9, 'slide') - .1; X.g2 = w(9, '2') - .1; X.round = w(10, 'keep') - .2; X.here = w(11, 'here') - .9; X.g1 = w(11, '1') - .1; X.take = w(11, 'Take') - .1; X.put = w(11, 'put') - .2; X.quip = s.u[12].s - .5;
    // the frame's first berth, sliding round
    s.my = { at: t => { if (t < X.slide) return 0; if (t < X.round) return 4 * eio((t - X.slide) / Math.max(.8, X.g2 - X.slide)); if (t < X.here) return 4 + eio((t - X.round) / .9); return 5 + eio((t - X.here) / .7); } };
    // where a boat is: angle and radius
    const arc = (i, j, q) => [lerp(TH(i), TH(j), eio(q)), RB + .85 * sin(PI * cl(q))];
    s.my.boat = (b, t) => { let th = TH(b.berth), r = RB;
      if (b.berth === 4) { if (t > X.swap && t < w(4)) { const go = cl((t - X.swap) / .9), ret = cl((t - w(4) + .7) / .65); [th, r] = ret > 0 ? arc(2, 4, ret) : arc(4, 2, go); } if (t > X.put) [th, r] = arc(4, 8, (t - X.put) / 1.5); }
      if (b.berth === 6 && t > X.one && t < s.u[8].s) { const go = cl((t - X.one) / .8), ret = cl((t - s.u[8].s + .6) / .55); const q = go * (1 - ret); th = lerp(TH(6), TH(5), eio(q)); r = RB + 1.2 * sin(PI * cl(q)); }
      return [th, r]; };
    s.sfx.push({ n: 'splash', t: X.six, g: .35 }, { n: 'splash', t: X.swap, g: .3 }, { n: 'slide', t: X.frame, g: .4 }, { n: 'splash', t: X.one, g: .3 }, { n: 'slide', t: X.slide, g: .4 }, { n: 'slide', t: X.round, g: .3 }, { n: 'slide', t: X.here, g: .3 }, { n: 'ding', t: X.g1, g: .35 }, { n: 'splash', t: X.put, g: .4 }, { n: 'thud', t: X.quip + .6, g: .3 });
    signOn(s, 'CITI', 'Boats round the pier #447', 0, -.7, 7.4, 2.4);
    const view_ = (h, at = [0, 0, 0]) => ({ at, az: 0, el: 66, fov: 9, h }); const q9 = [RB * cos(TH(8)), 0, RB * sin(TH(8))];
    orbit(s, [[{ t: 0 }, view_(22, [0, 0, -.3]), 0], [{ t: s.wt(6) - .7 }, view_(23.4, [0, 0, -.35]), 1], [{ t: X.quip }, view_(15.6, [q9[0] + 1.6, 0, q9[2] - .3]), 1.1]], .05);
    const man = guest(s, 'a', { from: 'right', x: 735, y: 570, h: 215, yaw: -.4, keep: 1 }); paint(s, 'a', WHT);
    return t => { man(t);
      boats.forEach((o, n) => { const [th, r] = s.my.boat(o, t), q = eo((t - X.six - n * .1) / .8), rr_ = r + 7 * (1 - q); o.visible = t > X.six + n * .1; o.position.set(rr_ * cos(th), .02 * sin(t * 2.2 + n * 1.7), rr_ * sin(th)); o.rotation.y = PI - th; o.sail.visible = o.visible; o.sail.position.set(o.position.x, .2 + o.position.y, o.position.z); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I447;
    const pt = (th, r, y = 0) => P([r * cos(th), y, r * sin(th)]); const u = P([1, 0, 0])[0] - P([0, 0, 0])[0];
    const sector = (t0, t1, r0, r1) => [...N(25, i => pt(lerp(t0, t1, i / 24), r1)), ...N(25, i => pt(lerp(t1, t0, i / 24), r0))];
    const centre = (big, small_, hot = 1, q = 1) => { if (q <= 0) return; const v = P([0, 0, 0]); k.disc(big, v[0], v[1] - 22, 88, hot ? I.a : I.k, { k: q, tc: I.p }); ink(g, small_, v[0], v[1] + 100, 48, I.k, q, 'center', I.p); };
    const berthMark = (i, col, lw = 9, q = 1, dash = [18, 13]) => { if (q <= 0) return; const th = TH(i), dx = cos(th), dz = sin(th); const Q = [[-.72, -.32], [-.0, -.36], [.66, -.2], [.72, 0], [.66, .2], [0, .36], [-.72, .32]].map(([a, b]) => { const r = RB - a, x = r * dx - b * dz, z = r * dz + b * dx; return P([x, 0, z]); }); k.pts(Q, col, lw, { close: 1, a: q, dash, casing: I.p }); };
    // the berths, numbered on the pier
    if (t > X.berths && t < X.quip) N(10, i => { const q = cl((t - X.berths - i * .08) / .2); if (q <= 0) return; const v = pt(TH(i), 2.2, -.1); ink(g, String(i + 1), v[0], v[1], 36, I.k, q); });
    if (past('2@4') && t < s.wt(3)) [2, 3, 5, 8].forEach((i, n) => berthMark(i, 'r', 11, cl((t - X.four - n * .1) / .2)));
    if (past('2@4') && t < s.wt(3)) centre('4', 'empty', 1, on('2@4', .25)); else if (past('2@6') && t < s.wt(3)) centre('6', 'boats', 1, on('2@6', .25)); else if (past('2@10') && t < s.wt(3)) centre('10', 'berths', 0, on('2@10', .25));
    if (t > X.next && t < X.swap) centre('6', 'side by side', 0, cl((t - X.next) / .25));
    if (t > X.swap && t < s.wt(4) - .1) { centre('1', 'move', 1, cl((t - X.swap) / .25)); const ret = t > s.wt(4) - .7; if (!ret) berthMark(2, 'r', 10); }
    if (past(5) && t < s.wt(6)) { const v = P([0, 0, 0]); ink(g, '?', v[0], v[1], 170, I.a, on(5, .3)); }
    if (t > X.think && t < X.frame) { N(6, i => berthMark(i, 'w', 9, cl((t - X.think - i * .1) / .2))); centre('?', 'end up?', 0, cl((t - X.think) / .25)); }
    // the frame
    if (t > X.frame && t < X.quip) {
      const f = s.my.at(t), q = eo((t - X.frame) / .8), a0 = TH(f) - PI / 10 + .02, a1 = a0 + q * (6 * TAU / 10 - .04), Q = sector(a0, a1, 2.62, 4.12);
      k.pts(Q, 'r', 16, { close: 1, casing: I.p });
      const fi = Math.round(f), inside = N(6, i => (fi + i) % 10), moved = t > X.put + 1.3, occ = i => moved ? (i === 8 || (RING[i] && i !== 4)) : RING[i]; const gaps = inside.filter(i => !occ(i));
      const settled = Math.abs(f - fi) < .2;
      if (t > X.gap && settled && !(t > X.put)) gaps.forEach(i => { if (!(i === 5 && t > X.one + .6 && t < s.u[8].s - .4)) berthMark(i, 'r', 11, 1); });
      if (t < X.gap) centre('6', 'in a row', 0, q >= 1 ? 1 : q);
      else if (moved) centre('0', 'gaps', 1);
      else if (t > X.outside && t < X.one) { [6, 7, 9].forEach((i, n) => berthMark(i, 'w', 12, cl((t - X.outside - n * .15) / .2), null)); centre(String(gaps.length), 'boats outside', 0); }
      else if (t > X.one && t < s.u[8].s) centre('1', 'move', 1);
      else if (t > X.g3 && t < X.slide) centre(String(gaps.length), 'gaps', 1);
      else centre(String(gaps.length), gaps.length === 1 ? 'gap' : 'gaps', gaps.length === 1 ? 1 : 0);
      if (t > X.take && t < X.put) { berthMark(4, 'w', 13, 1, null); }
      if (t > X.take && t < X.put + 1.3) berthMark(8, 'r', 11, 1);
      if (t > X.round && t < X.here) { const p0 = N(14, i => pt(lerp(-PI * .5, PI * .1, i / 13), 1.55)); k.path(N(14, i => [1.6 * cos(lerp(-2.4, -.7, i / 13)), 0, 1.6 * sin(lerp(-2.4, -.7, i / 13))]), 'w', 10); const a = pt(-.85, 1.6), b = pt(-.55, 1.6); k.arrow(a[0], a[1], b[0], b[1], 'w', 10, { h: 30 }); }
    }
    // a scratch down the hull of the boat that moved
    if (t > X.quip + .9) { const th = TH(8), q = cl((t - X.quip - .9) / .35); const at_ = (a, b) => { const r = RB - a; return P([r * cos(th) - b * sin(th), .16, r * sin(th) + b * cos(th)]); }; const L = N(9, i => at_(-.6 + i * .12, (i % 2 ? .13 : -.04))); k.path(N(2, i => [0, 0, 0]), 'w', 0); k.pts(L.slice(0, 2 + Math.floor(q * 7)), 'w', 13, { casing: I.p }); }
  },
});
export default F;
