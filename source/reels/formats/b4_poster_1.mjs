// Poster: Swiss, four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, D, poly, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod, setRod, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const LOOK = { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.66, .66, .66], ground: [.5, .5, .5], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .2, aor: .2, sat: 1.1 }; const F = {};
// ---- one reel's inks: k dark, a first accent, b second accent, p paper
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const inks = ({ k, a, b, p }) => { const Cc = [rgb(k), rgb(a), rgb(b), rgb(p), rgb(a).map(v => v * .68 | 0)]; let T = null; return (out, t, s) => { const w = s.W_ || 1080, h = out.length / 4 / w, n = w * h; if (!T || T.length !== n) T = new Uint8Array(n);
  for (let q = 0, i = 0; q < n; q++, i += 4) { const r = out[i], g = out[i + 1], bl = out[i + 2], l = (r * 77 + g * 150 + bl * 29) >> 8; const x = q % w, y = (q / w) | 0; T[q] = r > 80 && r > g * 1.9 && r > bl * 1.7 ? (r < 118 ? 4 : 1) : r > 130 && g > bl * 1.7 && r > bl * 1.9 ? 2 : l < 70 ? 0 : l < 122 ? ((x + y) % 12 < 6 ? 0 : 3) : 3; }
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) { const m = Cc[T[q]], c = Cc[T[x ? q - 1 : q]], d = Cc[T[y ? q - w : q]], e = Cc[T[x < w - 1 ? q + 1 : q]], f = Cc[T[y < h - 1 ? q + w : q]], i = q * 4; out[i] = (m[0] * 4 + c[0] + d[0] + e[0] + f[0]) >> 3; out[i + 1] = (m[1] * 4 + c[1] + d[1] + e[1] + f[1]) >> 3; out[i + 2] = (m[2] * 4 + c[2] + d[2] + e[2] + f[2]) >> 3; } }; };
const headText = (g, s, y, c) => small(g, s, 540, y, 42, c, { font: 'InterX', z: 34 });
const skinOf = ({ k, a, b, p }) => ({ ...SK.poster, col: { w: k, s: k, g: a, b: k, n: k, r: a, p: a }, casing: p, discS: p, discT: p,
  panel(g, x, y, w, h, kind) { g.fillStyle = kind === 'answer' || kind === 'ask' || kind === 'pin' ? a : kind === 'chip' ? k : p; if (kind === 'board') { g.fillRect(0, y, 1080, 1920 - y); g.fillStyle = k; g.fillRect(0, y, 1080, 14); return; } if (kind === 'ask' || kind === 'pin') { const f = g.fillStyle; g.fillStyle = p; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = f; } g.fillRect(x, y, w, h); if (kind === 'chip') { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y + 4, w - 8, h - 8); } },
  ansT: p, askT: p, chipW: p, pauseB: k, pauseI: p, bul: (g, q, x, y, r, on, kk, c) => { g.save(); g.globalAlpha *= kk; g.fillStyle = c || (on ? a : k); g.fillRect(x - r, y - r, r * 2, r * 2); g.font = `${r * 1.35}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = p; g.fillText(q, x, y + r * .06); g.restore(); },
  head: (g, s, y) => { g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); SK.poster.head(g, s, y); g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); headText(g, s, y, k); },
  capt: { ...SK.poster.capt, c: k, c2: a, link: a, plate: g => { g.fillStyle = p; g.fillRect(0, 1484, 1080, 436); } }, capt2: { c: p, link: '#ffffff' },
  fin: { ...SK.poster.fin, w1: p, w2: k, w3: p, bell: p, chip: p, chipT: k, chipI: k, box: p, boxT: k, go: k, back: (g, q) => { g.fillStyle = a; g.fillRect(0, 0, 1080 * eo(q), 1920); } } });
// words drawn straight on the picture
const ink = (g, str, x, y, z, c, q = 1, al = 'center') => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.font = `${z}px InterX`; g.letterSpacing = `${-.035 * z}px`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, 0, z * .03); g.letterSpacing = '0px'; g.restore(); };
const box = (g, x, y, w, h, fill, line, q = 1) => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.fillStyle = fill; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = line; g.lineWidth = 8; g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); };
// the firm's sign lies flat over the scene and slides off the top
const signOn = (s, firm, title, x, z, y = .9, w = 8.5) => { const sg = plate(firm, title, 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: 'InterX', lw: .56, ly: .4, d: .1 }), o = G(sg.rx(-PI / 2)); o.scale.setScalar(w / 8.5); s.add(o); s.bnr = t => { const k = ei((t - 1.15) / 1.0); o.position.set(x, y, z - 13 * k); o.visible = k < 1; }; };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
const top = (h, at = [0, 0, 0]) => ({ at, az: 0, el: 89.9, fov: 7, h }), tilt = (h, el, at, az = 0, fov = 30) => ({ at, az, el, h, fov });
// a flat shape lying on the ground: points are [x, z], y is its underside
const lay = (pts, y, h, c) => poly(pts.map(p => [p[0], -p[1]]), h, c).rx(-PI / 2).at(0, y + h / 2, 0);
const ring = (pts, y, r, c) => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return rod([p[0], y, p[1]], [q[0], y, q[1]], r, c); });
// turn something about the upright line through (x, z)
const turn = (o, x, z, a, y = 0, dx = 0, dz = 0) => { o.rotation.y = a; o.position.set(x - (x * cos(a) + z * sin(a)) + dx, y, z - (-x * sin(a) + z * cos(a)) + dz); };
const mean = P_ => P_.reduce((a, p) => [a[0] + p[0] / P_.length, a[1] + p[1] / P_.length], [0, 0]);
// ------------------------------------------------------------------ 31 · tile in the middle. It sits on a triangular grid: the big tile's sides are 2 steps one way and 1 the other, so the middle triangle is one cell
const I31 = { k: '#1b1b3a', a: '#6a2c91', b: '#ffbe0b', p: '#fff3dc' };
const R19 = Math.atan2(.866025, 2.5), W31 = ([i, j]) => { const x = i + .5 * j - .5, y = j * .866025 - .288675; return [x * cos(R19) - y * sin(R19), -(x * sin(R19) + y * cos(R19))]; };
const BIG = [[-1, 0], [2, -1], [0, 2]].map(W31), CEN = [[0, 0], [1, 0], [0, 1]].map(W31);
// outside side k of the big tile is where f > 0
const fs = k => { const a = BIG[k], b = BIG[(k + 1) % 3], c = BIG[(k + 2) % 3]; const g = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); const sg = -Math.sign(g(c)); return p => g(p) * sg; };
const clip = (P_, f) => { const o = []; P_.forEach((p, i) => { const q = P_[(i + 1) % P_.length], u = f(p), v = f(q); if (u <= 1e-9) o.push(p); if (u * v < -1e-12) { const k = u / (u - v); o.push([lerp(p[0], q[0], k), lerp(p[1], q[1], k)]); } }); return o; };
const area = P_ => abs(P_.reduce((a, p, i) => { const q = P_[(i + 1) % P_.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// three copies next to the sides of the middle one (half a turn round the middle of that side), three more slid into the corners
const COP = [{ t: [[0, 0], [1, -1], [1, 0]], piv: [[0, 0], [1, 0]] }, { t: [[1, 0], [1, 1], [0, 1]], piv: [[1, 0], [0, 1]] }, { t: [[0, 1], [-1, 1], [0, 0]], piv: [[0, 1], [0, 0]] }, { t: [[1, -1], [2, -1], [1, 0]], mv: [1, -1] }, { t: [[0, 1], [1, 1], [0, 2]], mv: [0, 1] }, { t: [[-1, 0], [0, 0], [-1, 1]], mv: [-1, 0] }].map(q => ({ ...q, W: q.t.map(W31) }));
const MID = k => mean([BIG[k], BIG[(k + 1) % 3]]), half = (p, m) => [2 * m[0] - p[0], 2 * m[1] - p[1]];
// the bit that sticks out over side k: middle of the side, the point, the corner
const BIT = N(3, k => { const f = fs(k), a = BIG[k], b = BIG[(k + 1) % 3], m = MID(k); let v = null; for (const c of COP) for (const p of c.W) if (f(p) > .05) v = p; return [m, v, b]; });
F.QQ31 = lesson({
  skin: skinOf(I31), n: 13, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I31), music: 'heist*.45', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@line', '', '3 lines'], ['2@third', 'each ends', '1/3 along', 'r'], ['3@small', '', '1 small triangle']],
  cast: { c: ['s1 h:flat/black t:apron/red l:black f:black nomark mo:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 12: 'c:sad+hold', 13: 'c:flat+hold' },
  work: [['6@copies', '6 copies round the middle one'], ['8@same', 'bit sticking out = the {r|gap}'], ['9@3', '3 sides: the tile is {r|covered}'], ['10@1', '1 + 6 = {r|7} equal pieces']], answer: ['11@seventh', 'one seventh'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(lay(BIG, -.22, .22, BLK)); const inner = BIG.map(p => [p[0] * .925, p[1] * .925]); s.add(lay(inner, 0, .008, WHT));
    const lines = N(3, k => { const a = BIG[k], d = [0, 1].map(i => lerp(BIG[(k + 1) % 3][i], BIG[(k + 2) % 3][i], 1 / 3)); const r = rod([a[0], .02, a[1]], [d[0], .02, d[1]], .022, BLK); s.add(r); return { r, a, d }; });
    const cen = G(lay(CEN, .012, .04, RED), ...ring(CEN, .055, .018, BLK)); s.add(cen);
    const piece = (P_, y) => { const red = lay(P_, y, .05, RED), yel = lay(P_, y, .05, YEL), o = G(red, yel, ...ring(P_, y + .056, .014, BLK)); s.add(o); o.lit = v => { red.visible = v; yel.visible = !v; }; return o; };
    const parts = []; COP.forEach((c, i) => { let inside = c.W; for (let k = 0; k < 3; k++) inside = clip(inside, fs(k)); parts.push({ o: piece(inside, .07), i, k: -1 }); for (let k = 0; k < 3; k++) { const f = fs(k), out = clip(c.W, p => -f(p)); if (out.length > 2 && area(out) > .003) parts.push({ o: piece(out, .07), i, k }); } });
    const X = s.X = { l: N(3, k => w(2, 'line') - .1 + k * .55), cen: w(3, 'small') - .15, go: N(6, i => w(6, 'copies') - .1 + i * .42), out: w(7, 'stick') - .1, gap: w(7, 'gaps') - .1, side: w(8, 'side') - .15, stick: w(8, 'sticks') - .1, same: w(8, 'same'), cut: w(8, 'cut') - .05, spin: w(8, 'spin') - .05, all: w(9, '3') - .1, one: w(10, '1') - .05, six: w(10, '6') - .1, quip: w(12) - .55 };
    X.sp = [X.spin, X.all, X.all + .55]; X.num = [X.one, ...N(6, i => X.six + i * .2)];
    s.sfx.push(...X.l.map(t => ({ n: 'swish', t, g: .3 })), { n: 'pop', t: X.cen, g: .5 }, ...X.go.map(t => ({ n: 'click', t: t + .3, g: .45 })), { n: 'slide', t: X.cut, g: .35 }, ...X.sp.map(t => ({ n: 'whoosh', t, g: .35 })), ...X.sp.map(t => ({ n: 'click', t: t + .9, g: .6 })), ...X.num.map(t => ({ n: 'tick', t, g: .5 })));
    signOn(s, 'MCKINSEY COMPANY', 'Tile in the middle #31', 0, -5.2, .6, 4.4);
    orbit(s, [[{ t: 0 }, top(9, [0, 0, -3.4]), 0], [{ t: 1.05 }, tilt(7.4, 60, [0, 0, -.1], -12), 1.5], [4, tilt(8.2, 60, [0, 0, -.1], 10), 1], [{ t: s.wt(6) - .3 }, top(8.6, [0, 0, -.1]), .9], [{ t: X.side }, top(8.7, [.1, 0, -.05]), 1.2], [{ t: X.all - .5 }, top(8.6, [0, 0, -.1]), .9], [{ t: X.quip }, tilt(10.4, 46, [-1.15, .3, 0], 14), 1.1]], .15);
    const man = guest(s, 'c', { from: 'left', x: 235, y: 505, h: 215, yaw: .3 }); paint(s, 'c', YEL);
    // the cracked tile he holds
    const CR = [[-.02, .34], [.07, .14], [-.07, .02], [.05, -.13], [-.01, -.28]], tri = [[0, .36], [-.42, -.3], [.42, -.3]], held = G(poly(tri, .08, YEL), ...tri.map((p, i) => rod([p[0], p[1], .05], [tri[(i + 1) % 3][0], tri[(i + 1) % 3][1], .05], .022, BLK)), ...CR.slice(1).map((p, i) => rod([CR[i][0], CR[i][1], .06], [p[0], p[1], .06], .022, BLK))); s.add(held);
    const crack = G(...[[[-.02, -.3], [.09, -.12]], [[.09, -.12], [-.08, .0]], [[-.08, .0], [.06, .1]], [[.06, .1], [-.02, .24]]].map(([a, b]) => rod([a[0], .15, a[1]], [b[0], .15, b[1]], .022, BLK))); s.add(crack);
    return t => { man(t);
      lines.forEach((l, k) => { const q = eio((t - X.l[k]) / .6); l.r.visible = q > 0; setRod(l.r, [l.a[0], .02, l.a[1]], [lerp(l.a[0], l.d[0], q), .02, lerp(l.a[1], l.d[1], q)]); });
      const cq = cl((t - X.cen) / .35); cen.visible = cq > 0; const ask = t > s.wt(4) - .2 && t < s.wt(4) + .9 ? sin(PI * cl((t - s.wt(4) + .2) / 1.1)) : 0; cen.position.y = .35 * sin(PI * cq) + .18 * ask;
      parts.forEach(q => { const c = COP[q.i], o = q.o, go = eio((t - X.go[q.i]) / .5); o.visible = go > 0; if (go <= 0) return; const lift = .3 * sin(PI * go);
        if (go < 1) { if (c.piv) { const m = mean(c.piv.map(W31)); turn(o, m[0], m[1], PI * (1 - go), lift); } else { const d = W31([0, 0]), e = W31(c.mv); turn(o, 0, 0, 0, lift, (d[0] - e[0]) * (1 - go), (d[1] - e[1]) * (1 - go)); } }
        else if (q.k >= 0) { const sp = eio((t - X.sp[q.k]) / .95), m = MID(q.k); turn(o, m[0], m[1], PI * sp, .42 * sin(PI * sp)); if (sp === 0 && t > X.cut && q.k === 0) o.position.z += .05 * eo((t - X.cut) / .3); }
        else turn(o, 0, 0, 0, 0);
        const hot = (q.k === 0 && t > X.stick && t < X.sp[0] + 1.1) || (q.k >= 0 && t > X.out && t < X.gap) || (t > X.num[q.i + 1] && t < X.num[q.i + 1] + .3); o.lit(hot); });
      const onQ = t > X.quip + .15; crack.visible = t > s.wt(12) - .1; held.visible = onQ; if (onQ) { const k = eo((t - s.gst) / .5); place(s, t, held, { x: 290 - 700 * (1 - k), y: 800, h: 235, up: 0, near: .42, roll: .1 }); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I31; const p = (q, y = .14) => P([q[0], y, q[1]]); const dashed = (pts, c, a, lw = 10) => k.pts(pts.map(q => p(q)), 'w', lw, { close: 1, dash: [18, 13], a, casing: null });
    // where each line ends: a third of the way along the far side
    if (past('2@point') && t < at(4) - .1) { const a = BIG[1], b = BIG[2], d = [0, 1].map(i => lerp(a[i], b[i], 1 / 3)); const off = q => [q[0] + .2, q[1] - .11]; k.dim([off(a)[0], .05, off(a)[1]], [off(d)[0], .05, off(d)[1]], '1/3', 'r', { k: on('2@third', .5), z: 62, dx: 74, dy: -18 }); const v = p(d); k.disc('', v[0], v[1], 17, 'r', { k: on('2@point', .3) }); }
    if (past('4@much') && !past(6)) { const c = p([0, 0]); ink(g, '?', c[0], c[1], 130, I.p, on('4@much', .3)); }
    if (past('7@gaps') && t < X.side) { for (let i = 0; i < 3; i++) { const q = BIT[i]; dashed([q[0], half(q[1], q[0]), BIG[i]], 'w', cl((t - X.gap - i * .1) / .25)); } }
    if (t > X.side && t < X.sp[0] + .95) { const q = BIT[0], gp = [q[0], half(q[1], q[0]), BIG[0]]; dashed(gp, 'w', on('8@side', .3) && past('8@sticks') ? cl((t - at('8@gap') + .9) / .3) : 0, 11); const a = p(mean(q)), b = p(mean(gp)); if (t < X.sp[0]) { k.tag('sticks out', [a[0] + 215, a[1] + 5], 'r', { k: on('8@sticks', .3), z: 50 }); k.tag('gap', [b[0] - 195, b[1] + 25], 'w', { k: on('8@gap', .3), z: 50 }); } const m = p(q[0]); k.disc('', m[0], m[1], 18, 'w', { k: on('8@spin', .25) }); if (t > X.cut && t < X.sp[0]) k.line([q[0][0], .2, q[0][1]], [BIG[1][0], .2, BIG[1][1]], 'r', 14, { k: cl((t - X.cut) / .35), dash: [20, 14] }); }
    if (past('9@covered') && t < X.one) k.pts(BIG.map(q => p(q)), 'r', 16, { close: 1, a: on('9@covered', .3), casing: null });
    // one in the middle and six round it
    if (t > X.one && t < X.quip + .2) { N(7, i => { const c = i ? COP[i - 1] : null, q = cl((t - X.num[i]) / .25); if (q <= 0) return; let pos = [0, 0]; if (i) { let inside = c.W; for (let j = 0; j < 3; j++) inside = clip(inside, fs(j)); pos = mean(inside); } const v = p(pos); ink(g, String(i + 1), v[0], v[1], 76, i ? I.k : I.p, q); }); }
  },
});
// ------------------------------------------------------------------ 233 · squares on dots. A black pegboard, 25 white pegs one unit apart, rubber bands stretched round them
const I233 = { k: '#14213d', a: '#d9125f', b: '#17c3d6', p: '#fff0f4' };
const at5 = (x, y) => [x - 2, y - 2]; const sq = (x, y, n) => [[x, y], [x + n, y], [x + n, y + n], [x, y + n]].map(q => at5(...q)); const tl = (x, y, n, d) => [[x + d, y], [x + n, y + d], [x + n - d, y + n], [x, y + n - d]].map(q => at5(...q));
const DUCK = [[2, 0], [3, 0], [3, 1], [4, 1], [3, 2], [4, 3], [3, 4], [1, 4], [0, 2], [1, 3], [2, 2], [2, 1]].map(q => at5(...q));
F.QQ233 = lesson({
  skin: skinOf(I233), n: 13, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Timed OA prep'], mood: 'day', look: LOOK, post: inks(I233), music: 'quirky*.5', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@25', '', '25 dots', 'r'], ['2@5', '', '5 by 5'], ['3@tilted', '', 'tilted counts too']],
  cast: { c: ['s1 h:mop/black t:kit/red/white l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 12: 'c:happy+point', 13: 'c:smile+rest' },
  work: [['6@30', 'straight: 16+9+4+1 = {r|30}'], ['7@inside', 'tilted: inside a straight one'], ['9@9', '9x1 + 4x2 + 1x3', '10@20', ' = {r|20}'], ['10@30', '30 + 20']], answer: ['11@50', '50 squares'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(R(5.2, .3, 5.2, BLK, 0, -.34, 0, .14));
    const pegs = N(25, i => { const x = i % 5 - 2, z = (i / 5 | 0) - 2; const o = G(C(.12, .12, .26, WHT, 0, 0, 0, 18), C(.17, .17, .05, WHT, 0, 0, 0, 18)); o.position.set(x, -.04, z); s.add(o); return o; });
    const mk = (c, r, n = 4) => { const L = N(n, () => rod([0, 0, 0], [1, 0, 0], r, c)), K_ = N(n, () => S(r * 1.25, c, 0, 0, 0, 1)); L.concat(K_).forEach(o => s.add(o)); return (pts, y = .14, q = 1) => { L.concat(K_).forEach(o => { o.visible = !!pts; }); if (!pts) return; const m = mean(pts), P_ = pts.map(p => [lerp(m[0], p[0], q), lerp(m[1], p[1], q)]); L.forEach((o, i) => setRod(o, [P_[i][0], y, P_[i][1]], [P_[(i + 1) % n][0], y, P_[(i + 1) % n][1]])); K_.forEach((o, i) => o.position.set(P_[i][0], y, P_[i][1])); }; };
    const frame = mk(WHT, .034), bands = [mk(RED, .075), mk(YEL, .075), mk(WHT, .075)], duck = mk(YEL, .085, DUCK.length);
    const X = s.X = { peg: w(2, '25') - .3, one: w(3, 'square') - .2, tip: w(3, 'tilted') - .1 };
    // the straight ones: every place each size goes, in turn
    const t6 = [w(6, '16') - .15, w(6, '9') - .1, w(6, '4') - .1, w(6, 'big') - .15, w(6, '30') - .1];
    X.st = t6; X.hop = (i, t) => { const n = i + 1, m = 5 - n, c = m * m, T0 = t6[i], d = (t6[i + 1] - T0 - .05); const j = Math.min(c - 1, Math.floor(cl((t - T0) / d) * c)); return { j, c, pts: sq(j % m, j / m | 0, n) }; };
    X.in = w(7, 'every') - .1; X.edge = w(7, 'corners') - .1; X.two = w(8, '2') - .2; X.three = w(8, '3') - .2; X.big = w(8, 'big') - .2; X.n9 = [w(9, '9') - .15, w(9, '4') - .15, w(9, 'big') - .15]; X.end9 = [w(9, '9#2') + .1, w(9, '8') + .1, w(9, '3#2') + .1]; X.tot = w(10, '20') - .1; X.quip = w(12) - .55;
    X.move = (i, t) => { const n = i + 2, m = 5 - n, c = m * m, d = Math.max(.3, X.end9[i] - X.n9[i] - .25); const j = Math.min(c - 1, Math.floor(cl((t - X.n9[i]) / d) * c)); return { n, m, c, j, x: j % m, y: j / m | 0 }; };
    s.sfx.push({ n: 'pop', t: X.one, g: .5 }, { n: 'slide', t: X.tip, g: .35 }, ...t6.slice(0, 4).map(t => ({ n: 'click', t, g: .5 })), ...N(16, i => ({ n: 'tick', t: t6[0] + i * (t6[1] - t6[0]) / 16, g: .18 })), { n: 'pop', t: X.in, g: .5 }, ...[X.two, X.three, X.big].map(t => ({ n: 'click', t, g: .5 })), ...X.n9.map(t => ({ n: 'slide', t, g: .3 })), { n: 'ding', t: X.tot, g: .35 }, { n: 'swish', t: X.quip + .2, g: .4 });
    signOn(s, 'UBS', 'Squares on dots #233', 0, -6.4, .9, 6.4);
    const view_ = (h, el, az, at = [0, 0, 0]) => tilt(h, el, at, az, 24);
    orbit(s, [[{ t: 0 }, top(13, [0, 0, -5.2]), 0], [{ t: 1.05 }, view_(12.6, 66, 0), 1.6], [4, view_(14.6, 60, 0), 1], [{ t: s.wt(6) - .4 }, view_(16.1, 66, -6, [0, 0, .12]), 1.2], [{ t: X.in }, view_(16.1, 66, 0, [0, 0, .12]), 2.4], [9, view_(16.1, 66, 6, [0, 0, .12]), 8], [11, view_(16.1, 66, 0, [0, 0, .12]), 1.4], [{ t: X.quip }, view_(17.5, 56, -6, [1.55, 0, 0]), 1.1]], .15);
    const kid = guest(s, 'c', { from: 'right', x: 850, y: 540, h: 235, yaw: -.4 }); paint(s, 'c', YEL);
    return t => { kid(t);
      pegs.forEach((o, i) => { const q = cl((t - X.peg - (i / 5 | 0) * .22 - (i % 5) * .03) / .3); const early = t < X.peg - .3; o.scale.y = early ? 1 : Math.max(.01, back(q) || .01); });
      let fr = null, b = [null, null, null], fy = .12, pop = 1; const tq = X;
      if (t > X.one && t < s.wt(4)) { const k = eio((t - X.tip) / .8); b[0] = sq(1, 1, 2).map((p, i) => { const q = tl(1, 1, 2, 1)[i]; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; }); pop = eo((t - X.one) / .35); }
      else if (t >= t6[0] && t < t6[4] + .4) { let i = 0; while (i < 3 && t >= t6[i + 1]) i++; b[0] = X.hop(i, t).pts; }
      else if (t >= X.in && t < X.two) { fr = sq(0, 0, 3); b[0] = tl(0, 0, 3, 1); pop = eo((t - X.in) / .4); }
      else if (t >= X.two && t < s.wt(9) - .1) { if (t < X.three) { fr = sq(1, 1, 2); b[0] = tl(1, 1, 2, 1); } else if (t < X.big) { fr = sq(.0, 0, 3); b = [tl(0, 0, 3, 1), tl(0, 0, 3, 2), null]; } else { fr = sq(0, 0, 4); b = [tl(0, 0, 4, 1), tl(0, 0, 4, 2), tl(0, 0, 4, 3)]; } }
      else if (t >= X.n9[0] && t < X.tot) { let i = 0; while (i < 2 && t >= X.n9[i + 1]) i++; const m = X.move(i, t); fr = sq(m.x, m.y, m.n); b = N(3, d => d < m.n - 1 ? tl(m.x, m.y, m.n, d + 1) : null); }
      frame(fr, fy); bands.forEach((f, i) => f(b[i], .18 + i * .03, i ? 1 : Math.max(.01, pop)));
      const dq = eo((t - X.quip - .15) / .6); duck(t > X.quip + .15 ? DUCK : null, .2, Math.max(.05, dq)); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I233; const p = (q, y = .25) => P([q[0], y, q[1]]);
    if (past('2@5') && !past(3)) { k.dim([-2, .2, -2.95], [2, .2, -2.95], '5', 'r', { k: on('2@5', .5), z: 66, w: 10 }); k.dim([-2.95, .2, -2], [-2.95, .2, 2], '5', 'r', { k: on('2@5#2', .5), z: 66, w: 10 }); }
    if (past('3@4') && !past(4) && t < X.tip) { const u = sq(1, 1, 2); u.forEach((q, i) => { const v = p(q); k.disc(String(i + 1), v[0], v[1], 30, 'r', { k: cl((t - at('3@4') - i * .08) / .2) }); }); }
    // corners on the edges of the straight one
    if (t > X.edge && t < X.two) tl(0, 0, 3, 1).forEach((q, i) => { const v = p(q); k.disc('', v[0], v[1], 24, 'w', { k: cl((t - X.edge - i * .12) / .2) }); });
    // ---- tallies down the two sides: straight on the left, tilted on the right
    const icon = (x, y, n, tilted, q) => { if (q <= 0) return; const r = 18 + n * 6; box(g, x, y, r * 1.5, r * 1.5, I.p, I.k, q); if (tilted) k.pts([[x - r * .25, y - r * .75], [x + r * .75, y - r * .25], [x + r * .25, y + r * .75], [x - r * .75, y + r * .25]], 'r', 8, { close: 1, casing: null, a: q }); };
    const col = (x, str, y, q, hot) => { if (q <= 0) return; if (hot) box(g, x, y, 150, 86, I.a, I.a, q); ink(g, str, x, y, 70, hot ? I.p : I.k, q); };
    if (past('6@straight') && t < X.quip + .3) { ink(g, 'straight', 112, 340, 42, I.k, on('6@straight', .3)); [16, 9, 4, 1].forEach((v, i) => { const T0 = X.st[i]; if (t < T0) return; let n = v; if (t < X.st[i + 1]) n = X.hop(i, t).j + 1; col(112, String(n), 425 + i * 100, cl((t - T0) / .25)); }); if (past('6@30')) { g.fillStyle = I.k; g.fillRect(45, 790, 134, 9); col(112, '30', 862, on('6@30', .3), 1); } }
    if (past('7@tilted') && t < X.quip + .3) { ink(g, 'tilted', 955, 340, 42, I.a, on('7@tilted', .3)); [9, 8, 3].forEach((v, i) => { const T0 = X.n9[i]; if (t < T0) return; const m = X.move(i, t); col(955, String((m.j + 1) * (i + 1)), 425 + i * 100, cl((t - T0) / .25)); }); if (past('10@20')) { g.fillStyle = I.a; g.fillRect(888, 690, 134, 9); col(955, '20', 762, on('10@20', .3), 1); } }
    // how many tilted ones fit in a box this wide
    if (t > X.two && t < s.wt(9) - .1) { const n = t < X.three ? 2 : t < X.big ? 3 : 4; const T0 = n === 2 ? X.two : n === 3 ? X.three : X.big; const q = cl((t - T0) / .3); k.tag(`${n} wide:  ${n - 1} tilted`, [540, 340], 'r', { k: q, z: 54 }); }
    if (past('9@9') && t < X.tot) { let i = 0; while (i < 2 && t >= X.n9[i + 1]) i++; const m = X.move(i, t); k.tag(`${m.j + 1} x ${i + 1}`, [540, 340], 'r', { k: cl((t - X.n9[i]) / .25), z: 60 }); }
    if (past('11@50') && t < X.quip) k.tag('30 + 20 = 50', [540, 340], 'r', { k: on('11@50', .3), z: 60 });
    if (t > X.quip + .6) { const v = p([.5, -1.6]); k.disc('', v[0], v[1], 15, I.b, { k: cl((t - X.quip - .6) / .25) }); }
  },
});
// ------------------------------------------------------------------ 3 · triangles on the floor. A triangle of floor, 5 small ones along every side, pointing away from us
const I3 = { k: '#0b2b26', a: '#b03a14', b: '#b9d63c', p: '#f4f0df' };
const V3 = (i, j) => [i + .5 * j - 2.5, 2.165 - j * .866025];
const UPT = (i, j) => [V3(i, j), V3(i + 1, j), V3(i, j + 1)], DNT = (i, j) => [V3(i + 1, j), V3(i + 1, j + 1), V3(i, j + 1)];
const spots = m => { const o = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= m - j; i++) o.push([i, j]); return o; };
const TILES = [...spots(4).map(([i, j]) => ({ i, j, up: 1, P: UPT(i, j) })), ...spots(3).map(([i, j]) => ({ i, j, up: 0, P: DNT(i, j) }))];
const tri = (up, n, i, j) => up ? [V3(i, j), V3(i + n, j), V3(i, j + n)] : [V3(i + n, j), V3(i + n, j + n), V3(i, j + n)];
const inside = (q, up, n, i, j) => { const a = q.i - i, b = q.j - j; if (up) return a >= 0 && b >= 0 && a + b <= (q.up ? n - 1 : n - 2); return a >= 0 && b >= 0 && a < n && b < n && a + b >= (q.up ? n : n - 1); };
F.QQ3 = lesson({
  skin: skinOf(I3), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I3), music: 'folk*.5', cy: [800, 985, 660], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@5', 'each side:', '5 small triangles', 'r'], ['3@bigger', '', 'bigger ones count']],
  cast: { c: ['s1 h:bun/black t:dress/red l:black f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 12: 'c:smug+hold', 13: 'c:happy+hold' },
  work: [['6@up', 'up: 15', '7@10', ' + 10', '7@6', ' + 6', '7@3', ' + 3', '7@whole', ' + 1'], ['7@35', 'that is {r|35} pointing up'], ['9@10', 'down: 10', '9@3', ' + 3', '10@13', ' = {r|13}'], ['10@35', '35 + 13']], answer: ['11@48', '48 triangles'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(lay([[-2.83, 2.355], [2.83, 2.355], [0, -2.545]], -.4, .38, BLK));
    const tiles = TILES.map(q => { const m = mean(q.P), P_ = q.P.map(p => [lerp(m[0], p[0], .8), lerp(m[1], p[1], .8)]); const a = lay(P_, -.02, .08, WHT), b = lay(P_, -.02, .08, YEL), c = lay(P_, -.02, .08, RED), o = G(a, b, c); s.add(o); o.set = n => { a.visible = n === 0; b.visible = n === 1; c.visible = n === 2; }; return o; });
    const frame = N(3, () => rod([0, 0, 0], [1, 0, 0], .065, RED)), knobs = N(3, () => S(.085, RED, 0, 0, 0, 1)); frame.concat(knobs).forEach(o => s.add(o));
    // one run for each size: up 1 to 5, then down 1 and 2
    const run = (up, n, T0, T1) => ({ up, n, T0, T1, L: spots(up ? 5 - n : 5 - 2 * n) });
    const X = s.X = { big: w(3, 'bigger') - .1, down: w(8, 'down') - .2, quip: w(12) - .55 };
    const a = [w(6, '15') - .5, w(7, '10') - .25, w(7, '6') - .15, w(7, '3') - .12, w(7, 'whole') - .25, w(7, '35')]; const b = [w(9, '10') - .35, w(9, '3') - .15, w(9, 'Any') - .1];
    const RUN = X.run = [run(1, 1, a[0], a[1] - .1), run(1, 2, a[1], a[2] - .05), run(1, 3, a[2], a[3] - .03), run(1, 4, a[3], a[4] - .02), run(1, 5, a[4], a[5] + .5), run(0, 1, b[0], b[1] - .1), run(0, 2, b[1], b[2])];
    X.now = t => { let r = null; for (const q of RUN) if (t >= q.T0 && t < q.T1 + (q.n === 2 && !q.up ? .1 : .35)) r = q; if (!r) return null; const j = Math.min(r.L.length - 1, Math.floor(cl((t - r.T0) / Math.max(.2, (r.T1 - r.T0) * .85)) * r.L.length)); return { r, j, at: r.L[j] }; };
    s.sfx.push(...RUN.flatMap(q => N(Math.min(6, q.L.length), i => ({ n: 'tick', t: q.T0 + i * (q.T1 - q.T0) * .8 / Math.min(6, q.L.length), g: .25 }))), { n: 'swoosh', t: X.down, g: 0 }, { n: 'whoosh', t: X.down, g: .3 }); s.sfx = s.sfx.filter(q => q.n !== 'swoosh');
    signOn(s, 'GOLDMAN SACHS', 'Triangles on the floor #3', 0, -5.4, .9, 6);
    orbit(s, [[{ t: 0 }, tilt(12, 58, [0, 0, -4.4]), 0], [{ t: 1.05 }, tilt(12, 44, [0, 0, 0], -14), 1.7], [3, tilt(12, 54, [0, 0, 0], 12), 4.5], [4, tilt(13.4, 52, [0, 0, 0], 0), 1.2], [{ t: s.wt(6) - .4 }, tilt(12.5, 68, [0, 0, 0]), 1.3], [{ t: X.quip }, tilt(15, 34, [1.75, .3, 0], -12), 1.2]], .2);
    const lady = guest(s, 'c', { from: 'right', x: 855, y: 525, h: 225, yaw: -.3 }); paint(s, 'c', YEL);
    const roll = G(C(.17, .17, 1.3, RED, 0, -.65, 0, 26), ...[-.45, -.15, .15, .45].map(y => C(.178, .178, .11, WHT, 0, y - .055, 0, 26)), C(.13, .13, 1.32, BLK, 0, -.66, 0, 22), C(.09, .09, 1.34, RED, 0, -.67, 0, 18), C(.045, .045, 1.36, BLK, 0, -.68, 0, 12)); s.add(roll);
    return t => { lady(t);
      const now = X.now(t); const bigs = t > X.big && t < s.wt(4) - .1 ? (t < X.big + .8 ? [1, 2, 0, 0] : t < X.big + 1.6 ? [1, 3, 1, 0] : [1, 4, 0, 1]) : null;
      let fr = null; if (bigs) fr = { up: bigs[0], n: bigs[1], i: bigs[2], j: bigs[3] }; else if (now) fr = { up: now.r.up, n: now.r.n, i: now.at[0], j: now.at[1] };
      tiles.forEach((o, m) => { const q = TILES[m]; const intro_ = cl((t - w(2, 'covered') + .25 - (q.j * 2 + (q.up ? 0 : 1)) * .09) / .35); o.position.y = .22 * sin(PI * intro_) + (fr && inside(q, fr.up, fr.n, fr.i, fr.j) ? .09 : 0); let c = fr && inside(q, fr.up, fr.n, fr.i, fr.j) ? (fr.up ? 1 : 2) : 0; if (!fr && t > s.wt(8) - .1 && t < X.run[5].T0 && !q.up) c = t > X.down + (q.j * .12) ? 2 : 0; o.set(c); });
      frame.concat(knobs).forEach(o => { o.visible = !!fr; }); if (fr) { const P_ = tri(fr.up, fr.n, fr.i, fr.j); frame.forEach((o, i) => setRod(o, [P_[i][0], .24, P_[i][1]], [P_[(i + 1) % 3][0], .24, P_[(i + 1) % 3][1]])); knobs.forEach((o, i) => o.position.set(P_[i][0], .24, P_[i][1])); }
      const on = t > X.quip + .15; roll.visible = on; if (on) { const k = eo((t - s.gst) / .5); place(s, t, roll, { x: 665 + 600 * (1 - k), y: 735, h: 220, up: 0, near: .42, roll: .16 }); roll.rotateX(.35); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I3; const p = (q, y = .3) => P([q[0], y, q[1]]);
    if (past('2@5') && !past(3)) { k.dim([-2.5, .1, 2.72], [2.5, .1, 2.72], '', 'w', { k: on('2@5', .5), w: 9 }); N(5, i => { const v = p(V3(i + .5, 0), .1); ink(g, String(i + 1), v[0], v[1] + 92, 56, I.a, cl((t - at('2@5') - i * .12) / .2)); }); }
    if (past('4@altogether') && !past(6)) { const v = p([0, .6]); box(g, v[0], v[1], 170, 190, I.p, I.k, on('4@altogether', .3)); ink(g, '?', v[0], v[1], 160, I.a, on('4@altogether', .3)); }
    // the count of each size, up on the left, down on the right
    const row = (x, y, up, n, v, q, hot) => { if (q <= 0) return; if (hot) box(g, x, y, 214, 80, up ? I.b : I.a, up ? I.b : I.a, q); const c = hot && !up ? I.p : I.k, z = 15 + n * 6, d = up ? 1 : -1; k.pts([[x - 62, y - d * z * .62], [x - 62 + z * .7, y + d * z * .55], [x - 62 - z * .7, y + d * z * .55]], 'w', 7, { close: 1, casing: null, a: q, fill: hot ? undefined : up ? I.b : I.a }); ink(g, String(v), x + 42, y, 62, c, q); };
    const now = X.now(t); const val = r => t >= r.T1 ? r.L.length : now && now.r === r ? now.j + 1 : r.L.length;
    if (t < X.quip + .3) { X.run.forEach(r => { if (t < r.T0) return; const hot = now && now.r === r; if (r.up) row(125, 340 + (r.n - 1) * 88, 1, r.n, val(r), cl((t - r.T0) / .25), hot); else row(930, 340 + (r.n - 1) * 88, 0, r.n, val(r), cl((t - r.T0) / .25), hot); }); }
    if (past('7@35') && t < X.quip + .3) { g.fillStyle = I.k; g.fillRect(30, 776, 150, 9); ink(g, '35', 92, 836, 80, I.k, on('7@35', .3)); }
    if (past('10@13') && t < X.quip + .3) { g.fillStyle = I.a; g.fillRect(842, 512, 180, 9); ink(g, '13', 934, 572, 80, I.a, on('10@13', .3)); }
    if (past('9@bigger#2') && t < at(10) - .1) { ink(g, 'no', 940, 520, 50, I.a, on('9@bigger#2', .3)); ink(g, 'bigger', 940, 574, 50, I.a, on('9@bigger#2', .3)); }
  },
});
// ------------------------------------------------------------------ 76 · mopping the floor. A wet kitchen floor, a big orange mop, and a window for the quip
const I76 = { k: '#171c2b', a: '#0b5fd0', b: '#ff8a1c', p: '#eaf6fa' };
const WET = [[0, 1], [0, 3], [1, 1], [2, 0], [2, 2], [2, 4], [3, 1], [4, 3]], XY = (r, c) => [c - 2, r - 2];
F.QQ76 = lesson({
  skin: skinOf(I76), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: LOOK, post: inks(I76), music: 'surf*.45', cy: [800, 985, 660], y0: 978, rowZ: 45, rowH: 60, ansH: 86,
  facts: [['2@wet', '', '8 wet tiles', 'r'], ['3@row', 'one push:', 'a row'], ['3@column', 'or', 'a column']],
  cast: { m: ['s1 h:side/black t:shirt/white l:red f:black nomark mo:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'm:flat+rest', 12: 'm:happy+present', 13: 'm:smile+present' },
  work: [['6@3', 'row 3, column 2: {r|3} wet each'], ['7@column', 'last 2 share column 4'], ['9@None', '3 tiles share no row or column'], ['10@least', 'so at least {r|3} pushes']], answer: ['11@3', '3 pushes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(R(5.35, .24, 5.35, BLK, 0, -.3, 0, .08)); N(25, i => s.add(R(.94, .08, .94, WHT, i % 5 - 2, -.08, (i / 5 | 0) - 2, .03)));
    const pud = WET.map(([r, c], n) => { const blob = N(18, i => { const a = i * TAU / 18, q = .34 + .07 * sin(a * 3 + n * 2.1) + .03 * sin(a * 5 + n); return [q * cos(a), q * sin(a)]; }); const o = G(lay(blob, 0, .03, RED), D(.07, WHT + '!', -.1, .034, -.11, 16).rx(-PI / 2), D(.035, WHT + '!', .06, .034, -.15, 12).rx(-PI / 2)); const [x, z] = XY(r, c); o.position.set(x, .005, z); s.add(o); return o; });
    // the mop: a wide head, fat strands and a long handle
    const head = G(R(1.0, .14, .26, YEL, 0, .1, 0, .06), ...N(6, i => C(.075, .095, .12, YEL, -.42 + i * .168, 0, .09, 10)), ...N(6, i => C(.075, .095, .12, YEL, -.42 + i * .168, 0, -.09, 10))), stick = rod([0, .2, 0], [0, 1.5, 1.2], .09, BLK), grip = rod([0, 1.15, .89], [0, 1.6, 1.29], .13, YEL), mop = G(head, stick, grip); s.add(mop);
    // the wall and its window, which rise for the quip
    const sash = q => { const o = G(B(.72, 1.36, .07, BLK, -q * .36, 0, 0), B(.56, 1.2, .09, RED, -q * .36, .08, 0), B(.56, .06, .11, BLK, -q * .36, .65, 0)); o.position.set(q * .73, .95, -2.84); return o; }; const sashes = [sash(-1), sash(1)], wall = G(B(7.4, 2.9, .12, YEL, 0, -.1, -3.02), B(1.68, 1.54, .06, BLK, 0, .86, -2.94), B(1.46, 1.36, .03, WHT + '!', 0, .95, -2.905), B(1.9, .1, .3, BLK, 0, .78, -2.82), ...sashes); s.add(wall); const bigger = 1.18; [...wall.children].slice(1).forEach(o => { o.position.x *= bigger; o.position.y = .95 + (o.position.y - .95) * bigger; o.scale.multiplyScalar(bigger); });
    // when each push happens: [row or column, which, start, length]
    const X = s.X = { wet: w(2, 'wet') - .35, demo: w(3, 'push') - .1, p1: w(6, 'row') - .1, p2: w(6, 'column') - .1, p3: w(7, 'So') - .05, wet2: w(8, '2') - .5, mark: w(8, '3') - .15, again: w(11, '3') - .15, quip: w(12) - .55, open: w(12, 'open') - .1 };
    const push = X.push = [{ row: 1, i: 2, t: X.p1, d: .9 }, { row: 0, i: 1, t: X.p2, d: .9 }, { row: 0, i: 3, t: X.p3, d: .8 }, { row: 1, i: 2, t: X.again, d: .5 }, { row: 0, i: 1, t: X.again + .5, d: .5 }, { row: 0, i: 3, t: X.again + 1, d: .5 }];
    s.sfx.push({ n: 'pop', t: X.wet, g: .5 }, ...push.map(q => ({ n: 'slide', t: q.t, g: .4 })), { n: 'pop', t: X.wet2, g: .4 }, { n: 'whoosh', t: X.quip, g: .35 }, { n: 'creak', t: X.open, g: .4 });
    // how dry a tile is: 1 = dry
    const dry = s.dry = (r, c, t) => { let d = 0; for (const q of push) { if (t < q.t) continue; if (t < X.wet2 ? q.t >= X.wet2 : q.t < X.wet2) continue; if ((q.row ? r : c) !== q.i) continue; d = Math.max(d, cl(((t - q.t) / q.d - (q.row ? c : r) * .16 - .12) / .14)); } return d; };
    signOn(s, 'HSBC', 'Mopping the floor #76', 0, -6.3, .9, 6.4);
    const v = (h, el, az, at = [0, 0, 0]) => tilt(h, el, at, az, 24);
    orbit(s, [[{ t: 0 }, top(13, [0, 0, -5.2]), 0], [{ t: 1.05 }, v(13, 56, 24), 1.6], [3, v(13.4, 62, -14), 2.6], [4, v(15.4, 66, 0), 1], [{ t: s.wt(6) - .4 }, v(16, 72, 0), 1.1], [{ t: s.wt(8) - .3 }, v(16, 80, 0), 1], [{ t: X.quip }, v(10.6, 12, 9, [-.5, .95, -1.7]), 1.3]], .15);
    const man = guest(s, 'm', { from: 'left', x: 250, y: 560, h: 200, yaw: .35 }); paint(s, 'm', YEL);
    return t => { man(t);
      pud.forEach((o, n) => { const [r, c] = WET[n]; const q = cl((t - X.wet - n * .07) / .3), back2 = cl((t - X.wet2 - n * .04) / .3); const d = t < X.wet2 ? dry(r, c, t) : 1 - (t < X.again ? back2 : 1 - dry(r, c, t)); const size = (t < X.wet - .1 ? 0 : back(q) || 0) * (1 - d); o.visible = size > .02; o.scale.set(Math.max(.01, size), 1, Math.max(.01, size)); });
      // where the mop is
      let cur = null; push.forEach(q => { if (t >= q.t - .25 && t < q.t + q.d + .1) cur = q; }); const demo = t > X.demo && t < s.wt(4) - .3; if (demo) { const rowQ = t < s.wt(3, 'column') - .2; cur = { row: rowQ ? 1 : 0, i: rowQ ? 0 : 4, t: rowQ ? X.demo : s.wt(3, 'column') - .2, d: .8 }; }
      mop.visible = !!cur && t < X.quip; if (cur) { const k = cl((t - cur.t) / cur.d), a = -2.75 + 5.5 * k; mop.position.set(cur.row ? a : cur.i - 2, .02, cur.row ? cur.i - 2 : a); mop.rotation.y = cur.row ? -PI / 2 : PI; const pop = Math.min(cl((t - cur.t + .25) / .2), 1 - cl((t - cur.t - cur.d) / .1)); mop.scale.setScalar(Math.max(.01, pop * 1.2)); }
      const up = eio((t - X.quip) / .9); wall.visible = up > 0; wall.scale.y = Math.max(.01, up); const op = eio((t - X.open) / .7); sashes[0].rotation.y = -1.25 * op; sashes[1].rotation.y = 1.25 * op; };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I76; const p = (x, z, y = .15) => P([x, y, z]);
    const line = (row, i, a, c = 'r', dash) => { if (a <= 0) return; const q = row ? [[-2.5, i - 2.5], [2.5, i - 2.5], [2.5, i - 1.5], [-2.5, i - 1.5]] : [[i - 2.5, -2.5], [i - 1.5, -2.5], [i - 1.5, 2.5], [i - 2.5, 2.5]]; k.pts(q.map(v => p(...v)), c, 12, { close: 1, a, casing: null, dash }); };
    const count = (cells, t0, c = I.p) => cells.forEach(([r, col], n) => { const v = p(...XY(r, col)); const q = cl((t - t0 - n * .2) / .2); if (q <= 0) return; box(g, v[0], v[1], 70, 70, I.k, I.p, q); ink(g, String(n + 1), v[0], v[1], 48, c, q); });
    if (past(6) && t < X.p1 + .2) { line(1, 2, on('6@busiest', .3)); line(0, 1, on('6@busiest', .3)); }
    if (past('6@row') && t < X.p2 - .1) { line(1, 2, 1); count([[2, 0], [2, 2], [2, 4]], at('6@3') - .25); }
    if (past('6@column') && t < X.p3 - .9) { line(0, 1, on('6@column', .3)); count([[0, 1], [1, 1], [3, 1]], at('6@column')); }
    if (past('7@these') && t < X.p3 + .3) { count([[0, 3], [4, 3]], at('7@these')); line(0, 3, on('7@column', .3)); }
    // how many pushes so far
    const n = t < X.p1 + .9 ? 0 : t < X.p2 + .9 ? 1 : t < X.p3 + .8 ? 2 : 3; if (n && t < X.wet2) k.tag(`${n} push${n > 1 ? 'es' : ''}`, [540, 325], 'r', { k: cl((t - [X.p1, X.p2, X.p3][n - 1] - .8) / .25), z: 56 });
    if (t >= X.wet2 && t < at('8@3')) k.tag('only 2?', [540, 325], 'r', { k: on('8@2', .3), z: 56 });
    // three wet tiles with nothing in common
    const PR3 = [[1, 1], [2, 0], [4, 3]];
    if (t >= X.mark && t < X.again - .1) { PR3.forEach(([r, c], i) => { const q = cl((t - X.mark - i * .18) / .25); if (q <= 0) return; if (past('9@row')) { line(1, r, on('9@row', .3) * (past('10@least') ? 0 : 1), 'w', [14, 12]); line(0, c, on('9@column', .3) * (past('10@least') ? 0 : 1), 'w', [14, 12]); } const [x, z] = XY(r, c); k.pts([[x - .5, z - .5], [x + .5, z - .5], [x + .5, z + .5], [x - .5, z + .5]].map(v => p(...v)), 'r', 16, { close: 1, a: q, casing: I.p }); const v = p(x, z); box(g, v[0], v[1], 74, 74, I.k, I.p, q); ink(g, 'ABC'[i], v[0], v[1], 50, I.p, q); }); }
    if (past('10@1') && t < X.again - .1) PR3.forEach(([r, c], i) => { const [x, z] = XY(r, c), v = p(x, z); k.tag('1 push', [v[0], v[1] - 88], 'r', { k: cl((t - at('10@1') - i * .2) / .25), z: 46 }); });
    if (past('9@never') && t < at(10) - .1) k.tag('1 push: only 1 of them', [540, 325], 'w', { k: on('9@never', .3), z: 46 });
  },
});
export default F;
