// Paper, batch 5 (3): a cube-folding craft desk, a campsite and a knight on a board in a farmyard (filter: paper). Runs on core/lesson.mjs
import { G, B, R, C, poly, T, S, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq } from '../../core/base2.mjs'; import { mat } from '../../core/gfx.mjs'; import { lesson, orbit, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
const INK = '#3a2216', COR = '#e8603c';
const look = (bgt, bgb, o = {}) => ({ sun: [-.55, 1, .55], key: [1.26, 1.2, 1.08], sky: [.6, .6, .64], ground: [.44, .4, .36], bgt, bgb, bloom: 0, vig: 0, ao: .7, aor: .18, sat: 1.1, ...o });
const FIN = { ...SK.paper.fin, back: (g, a) => { g.save(); g.translate(0, (1 - a) * 1920); g.drawImage(sky(), -60, -60); cut(g, hill(300, 26, .006, 1), '#fff4dc', { sh: 30 }); g.drawImage(grain(), 0, 0); g.restore(); } }; const skin = { ...SK.paper, fin: FIN }; const F = {};
const soft = (P, n = 6) => P.flatMap((p1, i) => { const p0 = P[(i + P.length - 1) % P.length], p2 = P[(i + 1) % P.length], p3 = P[(i + 2) % P.length]; return N(n, j => { const t = j / n, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3); return [f(0), f(1)]; }); });
const circ = (r, n = 30, w = 0, sd = 0) => N(n, i => { const a = i / n * TAU, q = r * (1 + w * sin(a * 7 + sd)); return [q * cos(a), q * sin(a)]; });
// an upright piece of paper (facing +z) and a flat one lying on the ground
const up = (pts, c, x = 0, y = 0, z = 0, d = .05) => poly(pts, d, c, x, y, z);
const lie = (pts, c, x, y, z, d = .05) => G(poly(pts, d, c).rx(-PI / 2)).at(x, y, z);
const disc = (r, c, x, y, z, d = .05) => C(r, r, d, c, x, y, z, 30);
const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .66, ly: .4 }); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const keys = (at, el, rest, wide, ask, wk) => [[{ t: 0 }, { at, az: 0, el, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { ...rest, h: wide }, 1.7], [ask, { ...rest, h: wide * 1.03 }, 1], [`${wk}+-.8`, rest, 1.1]];
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));
const show = (o, v) => { o.visible = v; return o; };
const pop = (o, k, sc = 1) => { o.visible = k > .01; o.scale.setScalar(Math.max(.01, k >= 1 ? sc : back(k) * sc)); };

// ------------------------------------------------------------------ 372 · cut out a cube. Every one of the 35 shapes of 6 squares is made here, and folded for real
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]], K2 = c => c[0] + ',' + c[1];
const canon = P => { let best = null; for (let m = 0; m < 8; m++) { let Q = P.map(([x, y]) => { if (m & 4) x = -x; for (let i = 0; i < (m & 3); i++) [x, y] = [-y, x]; return [x, y]; }); const x0 = Math.min(...Q.map(p => p[0])), y0 = Math.min(...Q.map(p => p[1])); const k = Q.map(([x, y]) => `${x - x0}.${y - y0}`).sort().join(' '); if (!best || k < best) best = k; } return best; };
const HEX = (() => { let L = [[[0, 0]]]; for (let n = 1; n < 6; n++) { const seen = new Map(); for (const P of L) { const has = new Set(P.map(K2)); for (const [x, y] of P) for (const [a, b] of DIRS) { const q = [x + a, y + b]; if (!has.has(K2(q))) { const Q = [...P, q]; seen.set(canon(Q), Q); } } } L = [...seen.values()]; } return L; })();
// which side of a cube each square lands on
const faces = P => { const has = new Set(P.map(K2)), neg = v => v.map(a => -a), out = new Map(), walk = (c, n, r, u) => { out.set(K2(c), n.join()); for (const [a, b] of DIRS) { const q = [c[0] + a, c[1] + b]; if (!has.has(K2(q)) || out.has(K2(q))) continue; walk(q, ...(a === 1 ? [r, neg(n), u] : a === -1 ? [neg(r), n, u] : b === 1 ? [u, r, neg(n)] : [neg(u), r, n])); } }; walk(P[0], [0, 0, 1], [1, 0, 0], [0, 1, 0]); return P.map(c => out.get(K2(c))); };
const folds = P => new Set(faces(P)).size === 6;
const size = P => [0, 1].map(i => Math.max(...P.map(p => p[i])) - Math.min(...P.map(p => p[i])) + 1);
const norm = P => { const x0 = Math.min(...P.map(p => p[0])), y0 = Math.min(...P.map(p => p[1])); return P.map(([x, y]) => [x - x0, y - y0]); };
const wide = P => { const [w, h] = size(P); return norm(w >= h ? P : P.map(([x, y]) => [-y, x])); };
const runs = P => { const has = new Set(P.map(K2)); let best = { n: 0, cells: [] }; for (const [a, b] of [[1, 0], [0, 1]]) for (const [x, y] of P) { const L = []; let i = 0; while (has.has(K2([x + a * i, y + b * i]))) { L.push(K2([x + a * i, y + b * i])); i++; } if (i > best.n) best = { n: i, cells: L, flat: a }; } return best; };
// the longest row lies flat
const lay = P => norm(runs(P).flat ? P : P.map(([x, y]) => [-y, x]));
const GOOD = HEX.filter(folds).map(lay), G4 = GOOD.filter(P => runs(P).n === 4), G3 = GOOD.filter(P => runs(P).n === 3), G2 = GOOD.filter(P => runs(P).n === 2);
// a net of squares hinged along their edges. cols(cell) gives the colours it can wear
const net = (s, P, c, cols, root) => {
  const [w, h] = size(P), mid = [(w - 1) / 2, (h - 1) / 2], has = new Map(P.map((p, i) => [K2(p), i])), deg = p => DIRS.filter(([a, b]) => has.has(K2([p[0] + a, p[1] + b]))).length;
  const R0 = root || [...P].sort((a, b) => deg(b) - deg(a) || Math.hypot(a[0] - mid[0], a[1] - mid[1]) - Math.hypot(b[0] - mid[0], b[1] - mid[1]))[0];
  const o = G(), inner = G(), flat = G(o), cells = [], hinges = []; o.add(inner); o.rotation.x = -PI / 2;
  const seen = new Set([K2(R0)]); const build = (p, grp, off) => { const i = has.get(K2(p)), face = G().at(off[0], off[1], 0); const vs = cols(p, i).map(col => { const m = G(B(c * .96, c * .96, c * .07, col, 0, -c * .48, 0)); face.add(m); return m; }); grp.add(face); cells[i] = { p, face, vs }; for (const [a, b] of DIRS) { const q = [p[0] + a, p[1] + b]; if (!has.has(K2(q)) || seen.has(K2(q))) continue; seen.add(K2(q)); const hg = G().at(off[0] + a * c / 2, off[1] + b * c / 2, 0); grp.add(hg); hinges.push({ hg, a, b, from: p, to: q }); build(q, hg, [a * c / 2, b * c / 2]); } };
  const rp = [(R0[0] - mid[0]) * c, (R0[1] - mid[1]) * c]; build(R0, inner, rp); s.add(flat);
  const api = { o: flat, cells, hinges, c, P, root: R0, at(x, z) { flat.position.set(x, .06 + c * .04, z); return api; },
    wear(i, v) { cells[i].vs.forEach((m, j) => { m.visible = j === v; }); }, wearAll(v) { cells.forEach((_, i) => api.wear(i, v)); },
    fold(f) { const fn = typeof f === 'function' ? f : () => f; let sum = 0; for (const h of hinges) { const q = fn(h) * PI / 2; sum += fn(h); h.hg.rotation.set(h.b * q, -h.a * q, 0); } const m = hinges.length ? sum / hinges.length : 0; inner.position.set(-rp[0] * m, -rp[1] * m, 0); },
    // where a square of the flat net lies on the table
    spot(p) { return [flat.position.x + (p[0] - mid[0]) * c * flat.scale.x, .2, flat.position.z - (p[1] - mid[1]) * c * flat.scale.x]; } };
  api.wearAll(0); return api;
};
const CREAM = '#fff4dc', GOLD = '#ffc93c', TEA = '#27958d', CORAL = '#e8603c', RED = '#d92f2f';
F.QQ372 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: look([.66, .46, .3], [.8, .6, .4], { key: [1.14, 1.1, 1.02] }), post: paper, music: 'lofi*.6', cy: [830, 960, 645], y0: 992, rowZ: 46, rowH: 60,
  cast: { k: ['s3 h:pigtails/brown t:tee/teal l:navy f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'show' }] },
  acts: { 12: 'k:sad+show' },
  facts: [['2@6', '', '6 squares'], ['3@35', '', '35 shapes', 'g']],
  work: [['7@6', 'longest row 4: {g|6}'], ['8@4', 'longest row 3: {g|4}'], ['9@1', 'longest row 2: {g|1}'], ['10@6', '6 + 4 + 1 = {g|11}']], answer: ['11@11', '11 shapes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the desk: planks, a cutting mat, and the things somebody has been using
    s.add(B(30, .2, 36, '#a96a35', 0, -.45, 0), ...N(17, i => B(1.55, .2, 36, i % 2 ? '#b9783f' : '#ad6f39', -12.8 + i * 1.6, -.3, 0)));
    s.add(lie(rect(9.8, 10.4), '#2f6f62', 0, -.06, 0, .05), ...N(9, i => lie(rect(.025, 10), '#4c8b7c', -4 + i, -.02, 0, .02)), ...N(9, i => lie(rect(9.4, .025), '#4c8b7c', 0, -.02, -4 + i, .02)));
    const pencil = (x, z, a, c) => G(B(2.2, .18, .2, c, 0, 0, 0), up([[0, 0], [.42, .09], [0, .18]], '#f2d3a0', 1.1, 0, 0, .2), B(.25, .2, .22, '#e58aa8', -1.22, 0, 0)).at(x, 0, z).ry(a);
    const roll = G(T(.5, .17, '#d9b779', 0, .17, 0, 30).rx(PI / 2), T(.34, .04, '#8a6a3a', 0, .2, 0, 30).rx(PI / 2)).at(3.6, 0, -6.4);
    const scis = G(...[-1, 1].map(q => G(lie([[0, -.06], [1.7, -.01], [0, .1]], '#dfe6ee', 0, .05, 0, .05), T(.3, .09, CORAL, -.45, .1, q * .2, 20).rx(PI / 2)).ry(q * .2))).at(-2.6, 0, -6.2);
    s.add(roll, scis, pencil(-5.5, 2, 1.35, GOLD), pencil(5.5, -1, 1.8, TEA), pencil(.6, -6.8, .2, CORAL), pencil(-1, 6.8, -.3, TEA), ...[[5.6, 3.6, CORAL], [-5.7, -3.4, GOLD], [3, 6.6, CREAM], [-3.6, 6, CORAL]].map(([x, z, c], i) => lie(rect(1.3, 1.3), c, x, -.03 + i * .004, z, .03).ry(i + .5)));
    // line 2: one piece, cut out and folded
    const cross = [[1, 0], [1, 1], [1, 2], [1, 3], [0, 2], [2, 2]]; const big = net(s, cross, 1.5, () => [GOLD], [1, 1]).at(0, 0);
    const sheet = lie(rect(5.6, 6.9), CREAM, 0, .01, 0, .03); s.add(sheet);
    // line 3: all of them
    const all = HEX.map(wide).map((P, i) => net(s, P, .31, () => [CREAM, RED]).at((i % 5 - 2) * 1.88, (Math.floor(i / 5) - 3) * 1.27));
    const bad = HEX.map(P => !folds(P));
    // line 6: the two kinds that fail
    const five = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [1, -1]], fn = net(s, norm(five), 1.35, () => [CREAM, RED], norm(five)[2]).at(0, 0);
    const block = norm([[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]]), bl = net(s, block, 1.6, () => [CREAM, RED], block[3]).at(0, 0);
    const FACE = faces(fn.P), twin = FACE.map((f, i) => FACE.indexOf(f) !== i ? i : -1).filter(i => i >= 0), pair = [FACE.indexOf(FACE[twin[0]]), twin[0]];
    // line 7: the row of four, then its six
    const demo = norm([[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [1, -1]]), dm = net(s, demo, 1.7, p => [p[1] === 1 ? GOLD : p[1] === 2 ? CORAL : CORAL], [1, 1]).at(0, 0);
    const demoCol = net(s, demo, 1.7, p => [p[1] === 1 ? GOLD : CORAL], [1, 1]).at(0, 0); dm.o.visible = false;
    const six = G4.map((P, i) => net(s, P, .62, p => [P.filter(q => q[1] === p[1]).length === 4 ? GOLD : CORAL]).at((i % 3 - 1) * 2.75, (i < 3 ? -1 : 1) * 1.3));
    const four = G3.map((P, i) => { const R_ = new Set(runs(P).cells); return net(s, P, .76, p => [R_.has(K2(p)) ? TEA : CREAM]).at((i % 2 ? 1 : -1) * 2.15, (i < 2 ? -1 : 1) * 1.45 + .15); });
    const stair = net(s, G2[0], 1.5, p => [p[1] === 1 ? CREAM : CORAL]).at(0, .35);
    // line 10: the eleven, in their three groups
    const slot = [...N(3, i => [(i - 1) * 2.6, -2.5]), ...N(3, i => [(i - 1) * 2.6, -1.0]), ...N(4, i => [(i - 1.5) * 2.12, .8]), [0, 2.6]];
    const end = [...G4, ...G3, ...G2].map((P, i) => net(s, P, .47, () => [i < 6 ? GOLD : i < 10 ? TEA : CORAL]).at(...slot[i]));
    const t2 = s.u[1].s, cut1 = w(2, 'cut'), fo = w(2, 'fold', -.1), un = w(2, '6', -.35), t3 = s.u[2].s, t6 = s.u[5].s, t5r = w(6, '5', -.5), top = w(6, 'top', -.35), blk = w(6, 'block', -.55), t7 = s.u[6].s, wr = w(7, 'wraps'), lid = w(7, 'lid', -.1), bot = w(7, 'bottom', -.1), giv = w(7, 'gives', -.2), t8 = s.u[7].s, t9 = s.u[8].s, t10 = s.u[9].s, t11 = w(11, '11', -.3);
    s.T = { big, all, bad, fn, bl, pair, demo: demoCol, six, four, stair, end, slot, t2, un, t3, t6, t5r, top, blk, t7, wr, lid, bot, giv, t8, t9, t10, t11, fo };
    s.sfx.push({ n: 'paper', t: cut1, g: .5 }, { n: 'swish', t: fo, g: .4 }, { n: 'paper', t: t3, g: .4 }, { n: 'wrong', t: top + .4, g: .35 }, { n: 'wrong', t: w(6, "doesn't", .2), g: .35 }, { n: 'paper', t: wr, g: .4 }, { n: 'click', t: lid + .4, g: .4 }, { n: 'click', t: bot + .4, g: .4 }, { n: 'swoop', t: t11, g: .4 });
    const rest = { at: [0, 0, 0], az: 0, el: 62, fov: 34, h: 17 }; orbit(s, [...keys([0, .4, 0], 62, rest, 16.8, 4, 6).slice(0, 3), ['6+-.8', { ...rest, h: 15.2 }, 1.1]], .1);
    const sg = signboard(s, 'STANDARD CHARTERED', 'Cut out a cube #372', [0, .4, 0], 62);
    const girl = s.P.k.root; const tape = G(T(.17, .055, '#d9b779', 0, 0, 0, 26), T(.115, .015, '#8a6a3a', 0, 0, .02, 26)).at(.27, .93, .5); girl.add(tape); const come = guest(s, 'k', { x: 540, y: 500, h: 240 });
    return t => { sg(t);
      // the big cross
      sheet.visible = t < cut1 + .2; const kb = t < t3 ? 1 : 1 - cl((t - t3) / .25); big.o.visible = kb > 0; big.o.scale.setScalar(Math.max(.01, kb)); big.fold(eio((t - fo) / .9) * (1 - eio((t - un) / .8)));
      big.o.position.y = .12 + (t < 1.62 ? 0 : hop(t, cut1, .5, .5));
      // thirty five
      all.forEach((n, i) => { const a = cl((t - t3 - .2 - i * .035) / .3), gone = bad[i] ? cl((t - w(6, 'first', -.15) - (i % 7) * .04) / .3) : cl((t - t5r + .25) / .3); pop(n.o, a * (1 - gone)); n.wearAll(bad[i] && t > w(6, 'bad', -.2) ? 1 : 0); });
      // five in a row
      pop(fn.o, cl((t - t5r) / .35) * (1 - cl((t - blk + .25) / .25))); const ff = eio((t - w(6, '2', -.7)) / 1.1); fn.fold(ff); const red = t > top; pair.forEach((i, j) => { fn.wear(i, red ? 1 : 0); fn.cells[i].face.position.z = j && red ? -.16 : 0; });
      // the block of four jams
      pop(bl.o, cl((t - blk) / .35) * (1 - cl((t - t7 + .25) / .25))); const tj = w(6, "doesn't", -.1); bl.fold(.5 * eio((t - w(6, '4', -.1)) / .7) * (1 - .6 * eio((t - tj - .4) / .5))); bl.o.position.x = t > tj && t < tj + .6 ? .12 * sin((t - tj) * 40) : 0; bl.cells.forEach((q, i) => bl.wear(i, q.p[0] < 2 && t > tj - .3 ? 1 : 0));
      // four in a row: round the sides, lid, bottom
      const d = demoCol; pop(d.o, cl((t - t7) / .35) * (1 - cl((t - giv) / .25))); d.fold(h => h.b === 0 ? eio((t - wr) / .9) : h.b > 0 ? eio((t - lid) / .55) : eio((t - bot) / .55));
      six.forEach((n, i) => pop(n.o, cl((t - giv - .25 - i * .1) / .3) * (1 - cl((t - t8 + .1) / .2))));
      four.forEach((n, i) => pop(n.o, cl((t - t8 - .1 - i * .14) / .3) * (1 - cl((t - t9 + .1) / .2))));
      pop(stair.o, cl((t - t9 - .05) / .35) * (1 - cl((t - t10 + .1) / .2))); stair.fold(eio((t - w(9, 'staircase', .35)) / .9));
      // all eleven, then they all become cubes; with no tape, two spring open again
      end.forEach((n, i) => { const at = i < 6 ? w(10, '6', -.15) : i < 10 ? w(10, '4', -.15) : w(10, '1', -.15); let f = eio((t - t11 - i * .05) / .8); if (t > s.gst + .5 && (i === 1 || i === 7 || i === 10 || i === 3)) f *= 1 - .85 * eio((t - s.gst - .6 - (i % 4) * .25) / .5); n.fold(f); pop(n.o, cl((t - at - (i % 4) * .08) / .3), 1 + .55 * eio((t - t11) / .8)); });
      come(t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.3) return; const head = (str, c, z = 56) => k.tag(str, [540, 362], c, { z });
    // count the six squares, then show the joins
    if (t > T.un + .5 && t < T.t3) { T.big.P.forEach((p, i) => { const v = P(T.big.spot(p)); k.disc(String(i + 1), v[0], v[1], 44, 'b', { k: cl((t - T.un - .6 - i * .1) / .25), tc: '#ffffff' }); });
      const j = s.wt(2, 'joined'); T.big.hinges.forEach(h => { const a = T.big.spot(h.from), b = T.big.spot(h.to), m = [(a[0] + b[0]) / 2, .3, (a[2] + b[2]) / 2], d = [-(b[2] - a[2]) * .42, 0, (b[0] - a[0]) * .42]; k.line([m[0] - d[0], .3, m[2] - d[2]], [m[0] + d[0], .3, m[2] + d[2]], 'r', 14, { k: cl((t - j) / .3) }); }); }
    if (t > s.wt(3, '35') - .1 && t < T.t6 - .2 && t < s.u[3].s) head('35 shapes', 'g', 66);
    if (t > T.top && t < T.blk - .25) head('2 squares, 1 spot', 'r');
    if (t > s.wt(6, "doesn't") && t < T.t7) { head("won't fold", 'r'); const v = P([0, .5, 0]); k.cross(v[0], v[1], 110, 'r', cl((t - s.wt(6, "doesn't")) / .3), 26); }
    if (t > T.wr && t < T.giv) head(t < T.lid ? '4 sides' : t < T.bot ? '+ a lid' : '+ a bottom', t < T.lid ? 'g' : 'r');
    if (t > s.wt(7, '6') - .1 && t < T.t8) head('6 shapes', 'g', 66);
    if (t > s.wt(8, '4') - .1 && t < T.t9) head('4 shapes', 'n', 66);
    if (t > s.wt(9, '1') - .1 && t < T.t10) head(t < s.wt(9, 'staircase') ? 'just 1' : 'a staircase', 'r', 62);
    if (t > T.t10 && t < s.gst) head(t < s.wt(10, '4') - .1 ? '6' : t < s.wt(10, '1') - .1 ? '6 + 4' : t < T.t11 ? '6 + 4 + 1' : '11 cubes', 'g', 70);
  },
});

// ------------------------------------------------------------------ 373 · tents. An 8 by 8 field; row 0 is at the back, column 0 on the left
F.QQ373 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: look([.96, .66, .42], [.98, .8, .55], { key: [1.2, 1.08, .94] }), post: paper, music: 'folk*.6', cy: [830, 960, 645], y0: 992, rowZ: 46, rowH: 60,
  cast: { c: ['s2 h:mop/brown t:hoodie/orange l:navy f:brown nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 12: 'c:cringe+point' },
  facts: [['2@8', '', '8 × 8 field'], ['3@touch', 'no', 'touching, even corners', 'r']],
  work: [['7@Cut', 'cut into 2 × 2 blocks'], ['8@never', '1 tent a block, at most'], ['9@most', '{g|16} blocks: 16 at most'], ['10@top', 'top left of each: it works']], answer: ['11@16', '16 tents'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, X = c => c - 3.5, Z = r => r - 3.5;
    s.add(lie(rect(40, 44), '#5f8f4a', 0, -.35, 0), lie(rect(8.5, 8.5), '#e6cf9a', 0, -.12, 0, .06));
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) s.add(B(.93, .08, .93, (r + c) % 2 ? '#a3c865' : '#b3d672', X(c), -.08, Z(r)));
    const q = rng('t373'); for (let i = 0; i < 40; i++) { const x = (q() - .5) * 16, z = (q() - .5) * 18; if (abs(x) < 4.8 && abs(z) < 4.8) continue; s.add(lie(soft(circ(.3 + q() * .6, 9, .2, i), 3), i % 2 ? '#6b9c52' : '#558243', x, -.2 + (i % 5) * .008, z, .03)); }
    const pine = (x, z, k) => { const o = G(B(.16, .35, .12, '#7a4a2a'), ...[0, 1, 2].map(i => up([[-.6 + i * .12, 0], [.6 - i * .12, 0], [0, .68]], i % 2 ? '#2f7a5c' : '#246048', 0, .28 + i * .36, .05 * i))).at(x, -.2, z); o.scale.setScalar(k); o.rotation.x = -.5; s.add(o); };
    for (const [x, z, k] of [[5.2, -3.6, 1], [5.6, -1.6, 1.2], [5.1, .8, .9], [5.5, 3, 1.1], [5, 5.2, 1], [-5.5, .2, 1.1], [-5.2, 2.6, .9], [-5.6, 4.8, 1.2], [-2.6, 5.8, 1], [.4, 6.1, 1.2], [3, 5.9, .9], [3.4, -5.6, 1.1], [1.4, -6, 1.3], [-1, -5.8, .9]]) pine(x, z, k);
    // the toilet block, just off the back left corner
    const loo = G(B(1.25, 1.5, .9, '#e9e1cf'), up([[-.78, 0], [.78, 0], [0, .55]], '#b5493a', 0, 1.5, 0, 1.0), B(.52, 1.05, .05, '#3f7fa8', 0, 0, .46), up(circ(.05, 10), GOLD, .16, .52, .51), texq(.62, .36, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = INK; g.font = `${H * .82}px Bricolage`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WC', W / 2, H * .55); }, 0, 1.29, .47, 0, { res: 500 })).at(-4.75, -.1, -3.9); s.add(loo);
    const tent = (c, c2) => { const o = G(up([[-.45, 0], [.45, 0], [0, .72]], c, 0, 0, 0, .74), up([[-.2, 0], [.2, 0], [0, .46]], c2, 0, 0, .38, .03), up([[-.02, 0], [.02, 0], [0, .46]], CREAM, 0, 0, .4, .03), B(.04, .16, .04, INK, 0, .68, 0), up([[0, 0], [.22, .08], [0, .16]], GOLD, .02, .72, 0, .02)); s.add(o); return o; };
    const COLS = [['#e8603c', '#8a2f1c'], ['#2f8fb0', '#1c4f66'], ['#d9428a', '#7d1f4c'], ['#7a5cc0', '#40307a']];
    // every tent of the answer: top left of each block
    const AT = N(16, i => [Math.floor(i / 4) * 2, (i % 4) * 2]), tents = AT.map(([r, c], i) => { const o = tent(...COLS[(i + Math.floor(i / 4)) % 4]); o.position.set(X(c), 0, Z(r)); return o; });
    const extra = N(4, i => tent(...COLS[i]));
    const red = (r, c, col = '#e0483e') => { const o = lie(rect(.9, .9), col, X(c), .025, Z(r), .02); s.add(o); return o; };
    const around = (r, c) => [-1, -1, -1, 0, 0, 1, 1, 1].map((a, i) => [r + a, c + [-1, 0, 1, -1, 1, -1, 0, 1][i]]);
    const ringA = [[0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1]];
    const blockA = ringA.map(([a, b]) => red(4 + a, 2 + b)), blockB = ringA.map(([a, b]) => red(4 + a, 4 + b)), shared = [-1, 0, 1].map(a => { const o = red(4 + a, 3, GOLD); o.position.y = .05; return o; });
    const gaps = []; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (r % 2 || c % 2) gaps.push([red(r, c, '#f4f0d0'), r + c]);
    // the ropes that cut the field into blocks
    const ropes = N(10, i => { const v = -4 + (i % 5) * 2, o = i < 5 ? B(.11, .09, 8.1, CREAM, v, 0, 0) : B(8.1, .09, .11, CREAM, 0, 0, v); s.add(o); return o; });
    const lit = red(0, 0, GOLD); lit.scale.set(2.2, 1, 2.2);
    const t2 = s.u[1].s, one = w(2, 'tent', -.1), two = w(3, '2', -.2), cor = w(3, 'Not', -.1), t6 = s.u[5].s, blk = w(6, 'blocks', -.1), share = w(6, 'share', -.3), t7 = s.u[6].s, cutw = w(7, 'Cut', -.1), t8 = s.u[7].s, never = w(8, 'never', -.1), t9 = s.u[8].s, t10 = s.u[9].s, put = w(10, 'Put', -.1), none = w(10, 'none', -.2), t11 = s.u[10].s;
    const put_t = i => lerp(put, none - .2, i / 15); const BL = [2, 2];   // the block we look into
    s.T = { X, Z, one, two, cor, t6, blk, share, t7, cutw, t8, never, t9, t10, none, t11, BL };
    s.sfx.push({ n: 'pop', t: one, g: .5 }, { n: 'wrong', t: two + .4, g: .3 }, { n: 'wrong', t: cor + .4, g: .3 }, { n: 'swish', t: cutw, g: .5 }, { n: 'wrong', t: never + .2, g: .3 }, ...N(16, i => ({ n: 'pop', t: put_t(i), g: .25 })), { n: 'ding', t: none + .2, g: .45 });
    const rest = { at: [0, 0, 0], az: 0, el: 55, fov: 34, h: 16.8 }, work = { ...rest, h: 19.2 };
    orbit(s, [...keys([0, .4, 0], 55, rest, 16.8, 4, 6).slice(0, 3), ['6+-.8', work, 1.1], ['8+-.1', { ...rest, at: [X(BL[1]) + .5, 0, Z(BL[0]) + .5], h: 9.5 }, 1], ['9+-.6', work, .7], ['12+-.7', { ...rest, at: [-3.9, .9, -3.05], h: 6.6 }, .9]], .1);
    const sg = signboard(s, 'CITI', 'How many tents? #373', [0, .4, 0], 55);
    const man = s.P.c.root; s.gst = s.u[11].s - .7; s.labA = t => 1 - cl((t - s.gst) / .3);
    const stink = N(3, i => { const o = G(...N(3, j => S(.07, '#b9d94a', sin(j * 2.4) * .1, j * .17, 0, 1))); s.add(o); return o; });
    return t => { sg(t);
      // the demonstrations: one tent, then a neighbour, then a corner neighbour
      extra.forEach(o => { o.visible = false; }); const place_ = (i, r, c, k, lift = 0) => { pop(extra[i], k); extra[i].position.set(X(c), lift, Z(r)); };
      if (t < s.u[3].s) { place_(0, 4, 3, cl((t - one) / .35)); if (t > two && t < cor) place_(1, 4, 4, cl((t - two) / .35), 2 * (1 - eo((t - two) / .4))); if (t > cor) place_(2, 3, 4, cl((t - cor) / .35), 2 * (1 - eo((t - cor) / .4))); }
      // one tent's squares, and two tents sharing
      if (t > t6 && t < t7) { place_(0, 4, 2, cl((t - t6) / .35)); if (t > share) place_(1, 4, 4, cl((t - share) / .35), 2 * (1 - eo((t - share) / .4))); }
      blockA.forEach((o, i) => { o.visible = t > blk + i * .08 && t < t7; }); blockB.forEach((o, i) => { o.visible = t > share + .4 + i * .03 && t < t7; }); shared.forEach((o, i) => { o.visible = t > share + .8 + i * .1 && t < t7; });
      ropes.forEach((o, i) => { const a = cl((t - cutw - (i % 5) * .12) / .35); o.visible = a > 0; o.position.y = .02 + 1.5 * (1 - eo(a)); });
      lit.visible = t > t8 && t < t9; lit.position.set(X(BL[1]) + .5, .03, Z(BL[0]) + .5);
      if (lit.visible) [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([a, b], i) => { const at = i ? w(8, 'never', -.7 + i * .1) : t8 + .2, gone = i ? cl((t - never - .5) / .4) : 0; place_(i, BL[0] + a, BL[1] + b, cl((t - at) / .3) * (1 - gone)); });
      // the answer's sixteen
      tents.forEach((o, i) => { const a = cl((t - put_t(i)) / .35); pop(o, a); o.position.y = (1 - eo(a)) * 1.6 + hop(t, t11 + .1 + (i % 4 + Math.floor(i / 4)) * .09, .45, .5); });
      gaps.forEach(([o, d]) => { const a = t - none - d * .05; o.visible = a > 0 && a < .5; });
      // the camper by the toilets
      const on = t >= s.gst; man.visible = on; if (on) { man.position.set(-3.35, 0, -2.35); man.scale.setScalar(.92); man.rotation.set(-.42, 0, 0); }
      stink.forEach((o, i) => { const f = ((t * .5 + i / 3) % 1); o.visible = on; o.position.set(-5.15 + i * .4 + .1 * sin(t * 3 + i), 1.9 + f * .9, -3.9); o.scale.setScalar(.4 + .8 * sin(PI * f)); }); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { X, Z, BL } = T; if (t < 2.3) return; const head = (str, c, z = 56) => k.tag(str, [540, t > s.u[5].s - .8 && !(t > T.t8 && t < T.t9) ? 316 : 362], c, { z: Math.min(z, 54) });
    if (t > s.wt(2, '8') - .1 && t < s.u[3].s) { const a = [-4, .2, 4.35], b = [4, .2, 4.35]; k.dim(a, b, '8', 'w', { k: cl((t - s.wt(2, '8') + .1) / .4), z: 66 }); k.dim([4.35, .2, 4], [4.35, .2, -4], '8', 'w', { k: cl((t - s.wt(2, '8#2') + .1) / .4), z: 66 }); }
    const cross = (r, c, at, end) => { if (t < at || t > end) return; const v = P([X(c), .4, Z(r)]); k.cross(v[0], v[1], 42, 'r', cl((t - at) / .3), 14); };
    cross(4, 4, T.two + .4, T.cor); cross(3, 4, T.cor + .4, s.u[3].s);
    if (t > T.two + .4 && t < s.u[3].s) head(t < T.cor ? 'too close' : 'corners count too', 'r');
    if (t > T.blk + .5 && t < T.share) head('8 squares blocked', 'r');
    if (t > T.share + .8 && t < T.t7) head('shared gap', 'g');
    if (t > T.t8 && t < T.t9) { const C_ = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [X(BL[1] + b), .1, Z(BL[0] + a)]); const L = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]; if (t < T.never) L.forEach(([a, b], i) => k.line(C_[a], C_[b], 'r', 9, { k: cl((t - s.wt(8, 'touch') + .6 - i * .07) / .25) }));
      if (t > T.never) [1, 2, 3].forEach(i => { const v = P([C_[i][0], .4, C_[i][2]]); k.cross(v[0], v[1], 55, 'r', cl((t - T.never - i * .08) / .25), 18); }); if (t > T.never + .3) head('1 tent', 'g', 66); }
    if (t > T.t9 && t < T.t10 + .2) { for (let i = 0; i < 16; i++) { const v = P([(i % 4) * 2 - 3, .2, Math.floor(i / 4) * 2 - 3]); k.disc(String(i + 1), v[0], v[1], 36, 'g', { k: cl((t - s.wt(9, '16') + .2 - i * .04) / .25) }); } if (t > s.wt(9, 'most') - .3) head('16 at most', 'g', 66); }
    if (t > T.t10 + .2 && t < s.u[11].s) head(t < T.none ? 'top left' : t < T.t11 ? 'none touch' : '16 tents', t < T.none ? 'g' : 'n', 66);
  },
});

// ------------------------------------------------------------------ 415 · corner to corner. A square is [across, up]; (0,0) is front left
const WAY = [[0, 0], [2, 1], [4, 2], [6, 3], [7, 5], [5, 6], [7, 7]], FOUR = [[0, 0], [2, 1], [4, 2], [5, 4], [6, 6]];
F.QQ415 = lesson({
  skin, n: 13, ask: 3, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.52, .7, .86], [.78, .86, .9]), post: paper, music: 'western*.6', cy: [830, 960, 682], y0: 992, rowZ: 46, rowH: 60,
  cast: { h: ['s2 h:side/grey t:shirt/red l:brown f:brown nomark hat:cowboy/brown beard:grey', 0, 0, 0, { to: 'cam', arm: 'present' }] },
  acts: { 12: 'h:worry+present' },
  facts: [['2@2', '', 'jumps: 2, then 1'], ['3@opposite', 'to', 'the opposite corner', 'g']],
  work: [['5@14', '7 across + 7 up = 14'], ['6@12', '4 jumps: 12. so 5 or more'], ['8@even', 'same colour: even jumps'], ['9@6', 'not 5, so {g|6}']], answer: ['11@6', '6 jumps'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, W = (p, y = 0) => [p[0] - 3.5, y, 3.5 - p[1]];
    s.add(lie(rect(40, 44), '#8fb85a', 0, -.4, 0), lie(rect(9, 9), '#5b3a26', 0, -.2, 0, .14));
    for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) s.add(B(.99, .08, .99, (x + y) % 2 ? '#f6e2b0' : '#9a623c', x - 3.5, -.08, 3.5 - y));
    const q = rng('k415'); for (let i = 0; i < 50; i++) { const x = (q() - .5) * 16, z = (q() - .5) * 19; if (abs(x) < 5 && abs(z) < 5) continue; s.add(lie(soft(circ(.25 + q() * .6, 9, .2, i), 3), i % 3 ? '#9ec566' : '#7ea84c', x, -.3 + (i % 5) * .01, z, .03)); }
    // fence, hay and the barn
    for (const x of [-5.2, 5.2]) { s.add(B(.1, .1, 11.5, '#fff4dc', x, .35, 0), B(.1, .1, 11.5, '#fff4dc', x, .65, 0), ...N(10, i => B(.18, .85, .18, '#f3e4c4', x, -.2, -5.6 + i * 1.25))); }
    const bale = (x, z, a) => s.add(G(R(1.3, .7, .8, '#e3b54a', 0, -.1, 0, .14), B(.09, .72, .82, '#a4722c', -.3, -.1, 0), B(.09, .72, .82, '#a4722c', .3, -.1, 0)).at(x, 0, z).ry(a));
    bale(-3.4, 5.9, .2); bale(-1.9, 6.1, -.15); bale(-2.7, 6, .05); bale(4, 5.8, -.3); bale(3.2, -5.8, .1);
    s.add(G(B(2.8, 1.8, .6, '#b5443a'), up([[-1.6, 0], [1.6, 0], [1.0, .7], [0, 1.05], [-1.0, .7]], '#7a2b26', 0, 1.8, 0, .7), B(1.1, 1.2, .05, '#fff4dc', 0, 0, .32), B(.95, 1.1, .05, '#8c2c27', 0, 0, .36), rod([-.45, 0, .4], [.45, 1.1, .4], .04, CREAM), rod([.45, 0, .4], [-.45, 1.1, .4], .04, CREAM)).at(-2.6, -.2, -6.4));
    // the flag in the far corner
    const flag = G(B(.07, 1.35, .07, CREAM), up([[0, 0], [.7, -.22], [0, -.45]], '#ffc93c', .03, 1.35, 0)).at(...W([7.3, 7.35])); s.add(flag);
    const glow = (p, c) => { const o = lie(rect(.96, .96), c, ...W(p, .015), .02); s.add(o); return o; };
    const startG = glow([0, 0], '#ffc93c'), endG = glow([7, 7], '#ffc93c'), land = glow([0, 0], '#4bd0c0');
    // the horse, side on, facing right
    const BAY = '#c05a2c', DK = '#3a2016', horse = G(), body = G(), legs = [-.34, -.2, .24, .38].map((x, i) => { const l = G(up([[-.07, 0], [.07, 0], [.045, -.48], [-.045, -.48]], i % 2 ? BAY : '#9a4522', 0, 0, 0, .08), up([[-.07, -.46], [.075, -.46], [.08, -.57], [-.06, -.57]], DK, 0, 0, 0, .1)).at(x, .6, i % 2 ? .09 : -.09); body.add(l); return l; });
    const shape = soft([[-.5, .66], [-.44, .92], [-.18, .96], [.14, .9], [.3, 1.0], [.42, 1.34], [.55, 1.5], [.6, 1.36], [.92, 1.14], [.88, .98], [.62, 1.06], [.54, .86], [.5, .6], [.2, .48], [-.28, .48]], 5);
    body.add(up(shape, BAY, 0, 0, 0, .18), up([[.4, 1.46], [.45, 1.68], [.56, 1.48]], BAY, 0, 0, .02, .1), up(soft([[.24, .98], [.34, 1.34], [.48, 1.56], [.38, 1.28], [.34, 1.0]], 4), DK, 0, 0, .1, .04), up(soft([[-.46, .9], [-.72, .84], [-.82, .46], [-.7, .26], [-.66, .56], [-.5, .72]], 5), DK, 0, 0, 0, .08), up(circ(.038, 12), '#ffffff', .6, 1.3, .12), up(circ(.022, 10), DK, .61, 1.3, .15), up(circ(.022, 8), DK, .86, 1.07, .12));
    const lids = up(rect(.11, .05), '#8a3c1e', .6, 1.33, .17, .02); body.add(lids);
    horse.add(body); s.add(horse);
    // every jump: [when, from, to, how long]
    const J = [], jump = (t, a, b, d = .42) => J.push([t, a, b, d]);
    const two = w(2, '2', -.1), side = w(2, 'side', -.45), t3 = s.u[2].s, t5 = s.u[4].s, t6 = s.u[5].s, four = w(6, '4', -.15), t7 = s.u[6].s, t8 = s.u[7].s, t9 = s.u[8].s, t10 = s.u[9].s, t11 = s.u[10].s;
    jump(two, [0, 0], [2, 1], Math.max(.8, side - two + .5)); jump(t3, [2, 1], [0, 0], .5);
    const g4 = Math.max(.34, (w(6, '12') - four) / 3.4); [0, 1, 2, 3].forEach(i => jump(four + i * g4, FOUR[i], FOUR[i + 1], g4 * .85));
    jump(t7 - .1, [6, 6], [0, 0], .5); const hops = [w(7, 'Every'), w(7, 'jumps'), w(7, 'lands'), w(7, 'other', .1)]; const P7 = [[0, 0], [1, 2], [3, 3], [4, 5], [2, 4]]; hops.forEach((a, i) => jump(a, P7[i], P7[i + 1], .36)); jump(t8, P7[4], [0, 0], .5);
    const j0 = w(10, "here's", -.1), jg = (t11 + .5 - j0) / 6; [0, 1, 2, 3, 4, 5].forEach(i => jump(j0 + i * jg, WAY[i], WAY[i + 1], Math.min(.42, jg * .9)));
    s.T = { W, J, two, side, t3, t5, t6, four, g4, t7, hops, P7, t8, t9, t10, t11, j0, jg };
    s.sfx.push(...J.map(([t, , , d]) => ({ n: 'thud', t: t + d, g: .3 })), { n: 'ding', t: w(8, 'even', -.1), g: .4 }, { n: 'wrong', t: w(9, '5', .1), g: .3 });
    const rest = { at: [0, 0, 0], az: 0, el: 55, fov: 34, h: 17.7 }, work = { ...rest, h: 20.6 };
    orbit(s, [...keys([0, .4, 0], 55, rest, 17.5, 3, 5).slice(0, 3), ['5+-.8', work, 1.1], ['12+-.75', { ...rest, at: [4.3, .7, -3.3], h: 8.4 }, .9]], .1);
    const sg = signboard(s, 'MAKO', 'Corner to corner #415', [0, .4, 0], 55);
    const man = s.P.h.root; s.gst = s.u[11].s - .65; s.labA = t => 1 - cl((t - s.gst) / .3);
    const stool = G(B(.6, .1, .45, '#a9713f', 0, .42, 0), B(.08, .42, .08, '#8a5a30', -.22, 0, .14), B(.08, .42, .08, '#8a5a30', .22, 0, .14), B(.08, .42, .08, '#8a5a30', -.22, 0, -.14), B(.08, .42, .08, '#8a5a30', .22, 0, -.14)); s.add(stool);
    const puff = N(5, () => { const o = up(circ(.13, 12), '#fff4dc'); s.add(o); return o; });
    return t => { sg(t);
      let at = [0, 0], air = 0, dir = 1, last = -9; for (const [a, p, q_, d] of J) if (t >= a) { const f = cl((t - a) / d), e = eio(f); at = [lerp(p[0], q_[0], e), lerp(p[1], q_[1], e)]; air = sin(PI * f); if (q_[0] !== p[0]) dir = q_[0] > p[0] ? 1 : -1; last = a + d; }
      // the tired horse sits down
      const sit = eio((t - s.u[11].s + .25) / .7); if (t > s.gst) dir = 1;
      horse.position.set(...W(at, air * 1.5 + .02)); horse.rotation.x = -.5; horse.scale.set(dir * 1.08, 1.08 * (1 - .06 * hop(t, last, .25, 1)), 1.08);
      body.rotation.z = .2 * air * (1 - sit) + .42 * sit; body.position.set(-.05 * sit, -.2 * sit, 0);
      legs.forEach((l, i) => { l.rotation.z = (i > 1 ? 1 : -1) * .7 * air + (i < 2 ? sit * 1.15 : -sit * .42); });
      lids.visible = sit > .5;
      puff.forEach((o, i) => { const a = (t - last) / .45; o.visible = a > 0 && a < 1 && t > two; if (o.visible) { const p = W(at, .15); o.position.set(p[0] + (i - 2) * .22 * (1 + a), p[1] + .25 * a, p[2] + .35); o.scale.setScalar(1 - a); } });
      startG.visible = t > w(2, 'corner', -.2) && (t < s.u[5].s || (t > t8 && t < t10)); endG.visible = t > w(3, 'opposite', -.2) && t < s.gst;
      // the colour it lands on
      const hi = t > t7 && t < t8 ? hops.filter((a, i) => t >= a + .36).length : 0; land.visible = hi > 0; if (hi) land.position.set(...W(P7[hi], .02));
      flag.visible = t < s.gst;
      const on = t >= s.gst; man.visible = on; stool.visible = on; if (on) { man.position.set(4.95, 0, -3.25); man.scale.setScalar(.95); man.rotation.set(0, -.25, 0); stool.position.set(4.35, 0, -2.6); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { W } = T; if (t < 2.3) return; const head = (str, c, z = 56) => k.tag(str, [430, 500], c, { z });
    const path = (a, b, c, q, wd = 14) => { if (q <= 0) return; const A = W(a, .1), B_ = W(b, .1), M = Math.abs(b[0] - a[0]) === 2 ? W([b[0], a[1]], .1) : W([a[0], b[1]], .1); k.path([A, M, B_], c, wd, { k: q }); };
    const disc = (n, p, c, q, r = 36) => { const v = P(W(p, .1)); k.disc(String(n), v[0], v[1], r * 1.2, c, { k: q, tc: '#ffffff' }); };
    // the knight's move
    if (t > T.two && t < T.t3) { const q = cl((t - T.two) / Math.max(.7, T.side - T.two + .4)); path([0, 0], [2, 1], 'g', q); disc(1, [1, 0], 'g', cl((t - T.two) / .25), 30); disc(2, [2, 0], 'g', cl((t - T.two - .25) / .25), 30); disc(1, [2, 1], 'b', cl((t - T.side - .2) / .25), 30); }
    if (t > s.wt(3, 'opposite') && t < s.u[3].e) { const v = P(W([7, 7], .3)); k.tag('here?', [v[0] - 40, v[1] - 100], 'g', { z: 58, k: cl((t - s.wt(3, 'opposite')) / .3) }); }
    // 7 across and 7 up
    if (t > T.t5 && t < T.t6) { const a = s.wt(5, '7'), b = s.wt(5, '7#2'); for (let i = 1; i < 8; i++) { disc(i, [i, 0], 'b', cl((t - a + .2 - i * .09) / .2), 34); disc(i, [7, i], 'r', cl((t - b + .2 - i * .09) / .2), 34); } if (t > s.wt(5, '14') - .1) head('7 + 7 = 14', 'g', 66); }
    // each jump covers three
    if (t > T.t6 && t < T.t7 - .1) { FOUR.slice(1).forEach((p, i) => { const q = cl((t - T.four - i * T.g4) / (T.g4 * .85)); path(FOUR[i], p, i % 2 ? 'b' : 'g', q, 12); }); FOUR.slice(1).forEach((p, i) => { if (t >= T.four + i * T.g4 + T.g4 * .85) disc(3 * (i + 1), p, i % 2 ? 'b' : 'g', 1, 38); });
      if (t < T.four) { path([0, 0], [2, 1], 'g', cl((t - s.wt(6, '3') + .5) / .5)); if (t > s.wt(6, '3') - .1) head('1 jump = 3', 'g'); } else head(t < s.wt(6, 'not') ? '4 jumps = 12' : t < s.wt(6, 'least') - .2 ? '12 is not 14' : 'at least 5', t < s.wt(6, 'not') ? 'g' : 'r', 62); }
    // colours
    if (t > T.t7 && t < T.t8) { const n = T.hops.filter(a => t >= a + .36).length, p = T.P7[n]; if (n) { path(T.P7[n - 1], p, 'b', 1, 10); head((p[0] + p[1]) % 2 ? 'light' : 'dark', 'g', 68); } }
    // the run of colours, jump by jump
    if (t > T.t8 && t < T.t10) { if (t < T.t9) for (const p of [[0, 0], [7, 7]]) { const v = P(W(p, .1)); k.pts(N(33, i => [v[0] + 66 * cos(i / 32 * TAU), v[1] + 50 * sin(i / 32 * TAU)]), 'b', 14, { a: cl((t - s.wt(8, 'corners') + .2) / .3) }); if (t > s.wt(8, 'same')) k.tag('dark', [v[0] + (p[0] ? -130 : 130), v[1]], 'w', { z: 50 }); }
      const g = k.g, ev = s.wt(8, 'even') - .1, no = s.wt(9, '5') - .1, six = s.wt(9, '6') - .1; for (let i = 1; i <= 6; i++) { const x = 540 + (i - 3.5) * 118, y = 590, q = cl((t - T.t8 - .2 - i * .12) / .25); if (q <= 0) continue; g.save(); g.fillStyle = '#fff4dc'; g.fillRect(x - 57, y - 57, 114, 114); g.fillStyle = i % 2 ? '#f6e2b0' : '#9a623c'; g.fillRect(x - 50, y - 50, 100, 100); g.font = '58px Bricolage'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = i % 2 ? INK : '#ffffff'; g.fillText(String(i), x, y + 4); g.restore(); if (i % 2 === 0 && t > ev) k.tick(x, y + 92, 28, 'n', cl((t - ev - i * .06) / .3)); if (i === 5 && t > no) k.cross(x, y, 48, 'r', cl((t - no) / .3), 16); if (i === 6 && t > six) k.pts(N(33, j => [x + 76 * cos(j / 32 * TAU), y + 76 * sin(j / 32 * TAU)]), 'n', 14); } }
    // one way to do it
    if (t > T.j0) { WAY.slice(1).forEach((p, i) => { const q = cl((t - T.j0 - i * T.jg) / Math.min(.42, T.jg * .9)); path(WAY[i], p, i % 2 ? 'b' : 'g', q, 11); }); WAY.slice(1).forEach((p, i) => { if (t >= T.j0 + i * T.jg + Math.min(.42, T.jg * .9)) disc(i + 1, p, i % 2 ? 'b' : 'g', 1, 36); }); }
  },
});
export default F;
