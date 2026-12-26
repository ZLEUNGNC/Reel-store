// Model village, fourth batch. Runs on core/lesson.mjs
import { G, B, R, C, S, T, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod } from '../../core/base2.mjs'; import { lesson, view, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LOOK = { sun: [-.7, .95, .5], key: [1.06, 1.0, .88], sky: [.48, .57, .76], ground: [.46, .5, .5], bgt: [.52, .74, .96], bgb: [.78, .9, .99], bloom: .03, vig: .08, sat: 1.18, ao: .85, aor: .3 }; const F = {};
// ---- shared pieces
const lp = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), head = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
// a flat strip from a to b that can grow: set(to, from) as shares of its length
const bar = (s, a, b, w, y, c, h = .012) => { const L = dist(a, b), m = B(w, h, 1, c, 0, y, 0), g = G(m); g.position.set(a[0], 0, a[1]); g.rotation.y = head(a, b); g.set = (k1, k0 = 0) => { g.visible = k1 - k0 > .003; m.position.z = L * (k0 + k1) / 2; m.scale.z = Math.max(.001, L * (k1 - k0)); }; g.set(1); s.add(g); return g; };
const home = (x, z, sc, roof, ry = 0, { wall = '#fff3df', win = '#bfe3ff', snow } = {}) => G(B(.34, .24, .3, wall), poly([[-.22, 0], [.22, 0], [0, .2]], .36, roof, 0, .24, 0), snow && poly([[-.1, .125], [0, .235], [.1, .125], [0, .19]], .38, '#ffffff', 0, .24, 0), B(.07, .13, .02, '#7a4a2c', 0, 0, .155), ...[-1, 1].map(q => B(.07, .07, .02, win, q * .1, .1, .155)), B(.05, .14, .05, '#a5533a', .09, .33, -.05)).at(x, .04, z).ry(ry).sc(sc);
const tree = (x, z, sc, c = '#4fa35a') => G(C(.022, .028, .1, '#8a5a34', 0, 0, 0, 6), S(.11, c, 0, .17, 0, 1), S(.075, shade(c, 1.14), .035, .27, .02, 1)).at(x, .03, z).sc(sc);
const pine = (x, z, sc, c = '#2f7f63') => G(C(.03, .035, .1, '#7a4a2c', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(.0, .17 - i * .04, .2, i % 2 ? shade(c, 1.15) : c, 0, .08 + i * .12, 0, 9)), C(0, .07, .09, '#ffffff', 0, .43, 0, 9)).at(x, .02, z).sc(sc);
const ground = (s, c, w = 16, d = 18) => s.add(B(w, .2, d, c, 0, -.2, 0));
// how far a point is from a road
const off = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], u = cl(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - a[0] - u * dx, z - a[1] - u * dz); };
const scatterTrees = (s, V, E, make, n, rx, rz, cz, seed, clear = .34, bad) => { const r = rng(seed); let k = 0; for (let i = 0; i < 1500 && k < n; i++) { const x = (r() - .5) * rx, z = (r() - .5) * rz + cz; if (Object.values(V).some(v => dist(v, [x, z]) < .6) || E.some(e => off(x, z, V[e[0]], V[e[1]]) < clear) || bad && bad(x, z)) continue; s.add(make(x, z, .7 + r() * .6, i)); k++; } };
// the houses of a village sit in the widest gap between its roads
const gapDir = (V, E, v) => { const A = E.filter(e => e.includes(v)).map(e => head(V[v], V[e[0] === v ? e[1] : e[0]])).sort((a, b) => a - b); let best = [0, 0]; A.forEach((a, i) => { const g = i + 1 < A.length ? A[i + 1] - a : A[0] + TAU - a; if (g > best[0]) best = [g, a + g / 2]; }); return [sin(best[1]), cos(best[1])]; };
const cluster = (s, V, E, v, roof, o = {}, d = .34, sc = .8) => { const [ux, uz] = gapDir(V, E, v), [x, z] = V[v], g = G(...[[d, 0], [d * .55, .24], [d * .55, -.24]].map(([a, b], j) => home(x + ux * a - uz * b, z + uz * a + ux * b, sc * (j ? .82 : 1), roof, (j - 1) * .3, o))); s.add(g); return g; };
const K_ = (w, tx, tz, wd, d, el = 1.0) => { const D = wd / (2 * Math.tan(5 * PI / 180) * .5625); return [w, [tx, D * sin(el), tz + D * cos(el)], [tx, 0, tz], 10, d]; };
const sgn = (firm, title, o) => plate(firm, title, 2.9, 1.62, { bg: '#ffffff', c: '#0f2b57', c2: '#1f6fe0', frame: '#1f6fe0', res: 560, fz: .12, ...o });
const pulse = (t, a, d = .6) => 1 + .14 * sin(PI * cl((t - a) / d));
// ------------------------------------------------------------------ 87 · posts in a field. One metre = U units
const U = .5, FP = [[0, 0], [8, 0], [10, 6], [4, 10], [0, 6]], W = (x, y) => [(x - 5) * U, -(y - 5) * U];
const inField = (x, y) => FP.every(([a, b], i) => { const [c, d] = FP[(i + 1) % 5]; return (c - a) * (y - b) - (d - b) * (x - a) >= 0; });
const onEdge = (x, y) => inField(x, y) && FP.some(([a, b], i) => { const [c, d] = FP[(i + 1) % 5]; return (c - a) * (y - b) - (d - b) * (x - a) === 0; });
// keep the part of a shape on the inner side of the line a to b
const clip = (P, a, b) => { const side = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), o = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = side(p), v = side(q); if (u >= -1e-9) o.push(p); if (u * v < -1e-12) o.push(lp(p, q, u / (u - v))); }); return o; };
F.QQ87 = lesson({
  skin: SK.village, n: 13, ask: 4, feats: ['Brainteasers', 'Mental maths', 'Quant puzzles'], mood: 'day', look: LOOK, music: 'folk*.55', cy: [800, 940, 648], y0: 996,
  facts: [['2@5', 'corners', '5', 'w'], ['3@74', 'area', '74 m²', 'n'], ['3@22', 'on the edge', '22', 'g']],
  cast: { f: ['s3 h:short/grey t:shirt/red l:navy f:brown hat:cowboy/brown beard:grey nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'f:worry+chin', 13: 'f:sad+count' },
  work: [['7@whole', 'inside post = 1 square'], ['8@22', 'edge: 22 halves = ', '8@11', '{g|11}'], ['9@lose', 'the corners lose ', '9@1', '{r|1}'], ['10@74', '74 = inside + ', '10@11', '{g|11}', '10@minus', ' − {r|1}']], answer: ['11@64', '64 posts inside'],
  set(s) {
    ground(s, '#93bd58'); const w = (n, q, o = 0) => s.wt(n, q) + o; const P = FP.map(p => W(...p));
    s.add(poly(P.map(([x, z]) => [x, -z]), .03, '#5f9e38').rx(-PI / 2).at(0, .005, 0));
    P.forEach((a, i) => { const b = P[(i + 1) % 5]; bar(s, a, b, .06, .1, '#8a5a34', .035); s.add(S(.085, '#6e4526', a[0], .14, a[1], 1)); });
    // the rest of the farm
    s.add(home(-3.35, -2.3, 2.1, '#c8382c', .3), home(-3.6, -1.25, 1.2, '#8a5a34', .5));
    const r = rng('farm'); let n = 0; for (let i = 0; i < 900 && n < 46; i++) { const x = (r() - .5) * 11, z = (r() - .5) * 12; if (abs(x) < 3.0 && abs(z) < 3.0 || x < -2.6 && z < -.6 && z > -3) continue; s.add(tree(x, z, 1.1 + r() * .9, r() < .5 ? '#3f9560' : '#57aa55')); n++; }
    for (const [x, z] of [[2.6, -2.4], [3.0, -1.9], [2.35, -2.95], [-3.0, 2.3]]) s.add(C(.2, .2, .3, '#e8c150', 0, 0, 0, 14).rz(PI / 2).at(x, .2, z));
    for (const [x, z, a] of [[3.15, .5, .4], [3.3, 1.3, -.7], [-3.1, .8, 2.3]]) s.add(G(R(.28, .2, .36, '#fbfaf5', 0, .1, 0, .09), R(.14, .14, .14, '#2f2a2a', 0, .18, .2, .05), ...[-1, 1].flatMap(q => [-.1, .1].map(d => B(.04, .12, .04, '#2f2a2a', q * .08, 0, d)))).at(x, 0, z).ry(a).sc(1.2));
    // ---- the posts, and the square of grass each one is given
    s.po = []; for (let y = 0; y <= 10; y++) for (let x = 0; x <= 10; x++) { if (!inField(x, y)) continue; const [X, Z] = W(x, y), edge = onEdge(x, y), mk = (c, t) => G(C(.055, .065, .17, c, 0, 0, 0, 8), S(.078, t, 0, .18, 0, 1)); const g = G(), a = mk('#6e4526', '#a86a35'), b = mk('#c9601a', '#ffab2e'), c = mk('#d9a514', '#fff27a'); g.add(a, b, c); g.position.set(X, .04, Z); s.add(g);
      let T_ = [[x - .5, y - .5], [x + .5, y - .5], [x + .5, y + .5], [x - .5, y + .5]]; const corner = FP.findIndex(p => p[0] === x && p[1] === y); if (edge) FP.forEach((p, i) => { const q = FP[(i + 1) % 5]; if ((q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) === 0) T_ = clip(T_, p, q); });
      const pts = T_.map(([u, v]) => [(u - x) * U * .9, (v - y) * U * .9]), col = corner >= 0 ? '#f0553f' : edge ? '#ffc233' : '#d5f27c', tile = poly(pts, .02, col).rx(-PI / 2), tg = G(tile); tg.position.set(X, .045, Z); s.add(tg); s.po.push({ x, y, X, Z, edge, corner, g, a, b, c, tg }); }
    // the outward turn at each corner: five slices that make one whole turn
    s.wedge = P.map((p, i) => { const a = P[(i + 4) % 5], b = P[(i + 1) % 5], t0 = Math.atan2(-(p[1] - a[1]), p[0] - a[0]), t1 = Math.atan2(-(b[1] - p[1]), b[0] - p[0]); let d = t1 - t0; while (d < 0) d += TAU; const rad = .62, pts = [[0, 0], ...N(13, j => [rad * cos(t0 - PI / 2 + d * j / 12), rad * sin(t0 - PI / 2 + d * j / 12)])]; const g = G(poly(pts, .03, i % 2 ? '#e8402e' : '#ff6a4d').rx(-PI / 2)); s.add(g); return { g, p }; });
    const k0 = intro(s, sgn('MCKINSEY COMPANY', 'Posts in a field #87', { c: '#0f2b57' }), 0, 9, 9, { rx: -.55, up: 12 });
    view(s, [k0, K_({ t: .95 }, 0, 0, 5.9, 1.8, 1.14), K_('4+-.6', 0, 0, 6.3, 1.0, 1.14), K_('7+-.8', 0, .04, 7.15, 1.1, 1.18)], 0);
    const late = guest(s, 'f', { x: 540, y: 560, h: 330 }); s.sfx.push({ n: 'pop', t: w(2, 'every'), g: .4 }, { n: 'whoosh', t: w(9, 'all'), g: .4 });
    const pa = w(2, 'every') - .15, pb = w(2, 'both'), ed = w(3, '22'), sq = w(7, 'square') - .1, half = w(8, 'half') - .15, cor = w(9, 'corners'), fly = w(9, 'all'), qa = w(11, '64'), qt = w(10, 'inside');
    return t => {
      late(t);
      s.po.forEach(o => {
        const up = back(cl((t - pa - o.y * .07) / .3)), hop = sin(PI * cl((t - pb - o.x * .06) / .35)), ask = !o.edge && t > s.M.q && t < s.M.p + 1 ? sin(PI * cl((t - s.M.q - (o.x + o.y) * .04) / .5)) : 0;
        const gold = !o.edge && t > qa + (o.x + o.y) * .02, orange = o.edge && t > ed + (o.x + o.y) * .015; o.g.visible = t > pa + o.y * .07; o.g.scale.setScalar(Math.max(.01, up) * (gold ? 1.35 : orange ? 1.2 : 1)); o.g.position.y = .04 + .22 * hop + .2 * ask; o.a.visible = !gold && !orange; o.b.visible = orange; o.c.visible = gold;
        const t0 = o.corner >= 0 ? half : o.edge ? half : sq + (o.x + 10 - o.y) * .055, k = back(cl((t - t0) / .3)); o.tg.visible = t > t0; const beat = !o.edge ? pulse(t, qt) : o.corner >= 0 ? pulse(t, cor) * pulse(t, w(10, 'minus')) : pulse(t, w(8, '11')) * pulse(t, w(10, '11')); o.tg.scale.set(Math.max(.01, k) * beat, 1, Math.max(.01, k) * beat);
      });
      s.wedge.forEach(({ g, p }, i) => { const k = back(cl((t - w(9, 'bit') + .2 - i * .08) / .35)), m = eio((t - fly - i * .06) / 1.0); g.visible = t > w(9, 'bit') - .2 + i * .08 && t < w(10) - .05; const q = lp(p, [0, 0], m); g.position.set(q[0], .3 + .25 * sin(PI * m), q[1]); g.scale.setScalar(Math.max(.01, k) * (1 + .5 * m) * pulse(t, w(9, '1'))); });
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, c = [0, 0, 0], mid = P(c);
    if (past('2@5') && !past(3)) FP.forEach((p, i) => { const q = W(...p), v = P([q[0], .2, q[1]]), dx = v[0] - mid[0], dy = v[1] - mid[1], l = Math.hypot(dx, dy) || 1; k.disc(String(i + 1), v[0] + dx / l * 46, v[1] + dy / l * 46, 36, 'b', { k: cl((t - at('2@5') - i * .12) / .25), tc: '#ffffff', a: 1 - cl((t - at(3) + .3) / .3) }); });
    if (past('3@74') && !past(4)) k.tag('74 m²', c, 'n', { z: 84, k: on('3@74', .3), dy: -40 });
    if (past('3@22') && !past(6)) k.tag('22 on the edge', c, 'g', { z: 58, k: on('3@22', .3), dy: past(4) ? 0 : 70 });
    if (past(4) && !past(6)) k.tag('inside: ?', c, 'r', { z: 64, k: on(4, .3), dy: -90 });
    if (past(6) && !past(7)) { const n = Math.min(9, Math.floor((t - at(6)) * 7)); for (let i = 1; i <= n; i++) { const q = W(i, 2), v = P([q[0], .3, q[1]]); k.disc(String(i), v[0], v[1] - 22, 24, 'b', { tc: '#ffffff' }); } if (past('6@shortcut')) k.tag('shortcut!', c, 'p', { z: 72, k: on('6@shortcut', .3), dy: -140 }); }
    if (past('7@whole') && !past(8)) k.tag('1 post = 1 m²', c, 'n', { z: 60, k: on('7@whole', .3) });
    if (past('8@22') && !past(9)) k.tag(past('8@11') ? '22 × ½ = 11' : '22 halves', c, 'g', { z: 68, k: on('8@22', .3) });
    if (past('9@all') && !past(10)) { if (past('9@1')) k.tag('1', [0, .6, 0], 'r', { z: 130, k: on('9@1', .3) }); }
    if (past(10) && !past(11)) { const str = past('10@minus') ? 'inside + 11 − 1' : past('10@11') ? 'inside + 11' : past('10@inside') ? 'inside' : '74'; k.tag(str, c, 'w', { z: 68, k: on('10@74', .3) }); }
    if (past('11@64')) k.tag('64', [0, .3, 0], 'r', { z: 170, k: on('11@64', .35) });
  },
});
// ------------------------------------------------------------------ 155 · every road. A grey afternoon seen from straight above, and a yellow plough
const V5 = { A: [-1.8, -1.3], B: [1.15, -1.3], C: [-1.8, 1.3], D: [-.45, 0], E: [2.5, -.3], F: [1.15, 1.3] }, E5 = [['A', 'B', 7], ['A', 'C', 4], ['A', 'D', 9], ['B', 'D', 1], ['B', 'E', 7], ['B', 'F', 4], ['C', 'D', 5], ['C', 'F', 4], ['D', 'F', 6]];
const ROUTE = 'ABEBFBDFCDACA', len5 = (a, b) => E5.find(e => e[0] === a && e[1] === b || e[0] === b && e[1] === a)[2];
const LOOK5 = { sun: [-.5, 1, .4], key: [.72, .74, .8], sky: [.46, .5, .58], ground: [.38, .4, .46], bgt: [.46, .5, .58], bgb: [.6, .64, .7], bloom: .02, vig: .14, sat: .98, ao: .85, aor: .3 };
const flakes = (s, n, seed, cz = 0) => { const r = rng(seed), L = N(n, () => { const m = S(.035, '#ffffff!', 0, 0, 0, 0); m.q = [(r() - .5) * 7, r(), (r() - .5) * 7 + cz, .5 + r() * .6, r() * TAU]; s.add(m); return m; }); return (t, k) => L.forEach((m, i) => { const [x, y, z, v, p] = m.q, u = (z + 40 + t * v * .7 + 3.5) % 7 - 3.5; m.visible = i < k * n; m.position.set(x + .15 * sin(t * 1.4 + p), .5 + y * 1.2, u); }); };
F.QQ155 = lesson({
  skin: SK.village, n: 13, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Logic games'], mood: 'snow', look: LOOK5, music: 'quirky*.5', cy: [800, 930, 648], y0: 996,
  facts: [['3@9', 'roads', '9', 'w'], ['3@47', 'total', '47 km', 'b'], ['2@back', 'finish', 'where it starts', 'n']],
  cast: { d: ['s4 h:short/brown t:puffer/yellow l:navy f:black hat:beanie/orange mo:brown nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'd:sad+shrug', 13: 'd:flat+facepalm' },
  work: [['6@even', 'every junction even: {b|47}'], ['7@4', '4 junctions are odd', { b: '✗', c: '#d0342a' }], ['9@4', 'extra: {g|4}', '9@11', ' + {g|11}'], ['10@47', '47 + 4 + 11 = ', '10@62', '{b|62}']], answer: ['11@62', '62 km'],
  set(s) {
    ground(s, '#9aa4b5'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.roads = E5.map(([a, b]) => { const A = V5[a], Bq = V5[b]; bar(s, A, Bq, .3, .004, '#667186', .01); bar(s, A, Bq, .23, .016, '#eef1f6', .012); return { a, b, fwd: bar(s, A, Bq, .23, .03, '#485166'), rev: bar(s, Bq, A, .23, .032, '#485166'), ex: bar(s, A, Bq, .11, .046, '#ff8a1f'), ex2: bar(s, Bq, A, .11, .047, '#ff8a1f') }; });
    for (const v in V5) { s.add(C(.17, .17, .012, '#eef1f6', V5[v][0], .016, V5[v][1], 26)); cluster(s, V5, E5, v, { A: '#b8483c', B: '#4a78a8', C: '#c88a34', D: '#6f8f5a', E: '#8a5a9a', F: '#b8483c' }[v], { snow: 1, win: '#ffd76a!' }, v === 'D' ? .4 : .37, v === 'D' ? .9 : 1.15); }
    s.jd = Object.fromEntries(Object.keys(V5).map(v => [v, C(.2, .2, .014, '#485166', V5[v][0], .034, V5[v][1], 26)])); for (const v in s.jd) s.add(s.jd[v]);
    scatterTrees(s, V5, E5, (x, z, k) => pine(x, z, k * .8, '#45705f'), 34, 7.4, 7, 0, 'grey', .36);
    // the plough
    const pl = G(R(.2, .13, .26, '#ffc21a', 0, .06, -.05, .03), R(.18, .11, .12, '#ffc21a', 0, .18, .03, .03), B(.15, .06, .02, '#2a3550', 0, .21, .095), S(.03, '#ff7a1f!', 0, .31, .0, 1), ...[-1, 1].flatMap(q => [-.13, .05].map(z => C(.05, .05, .05, '#22262f', 0, 0, 0, 12).rz(PI / 2).at(q * .11 + .025, .06, z))), B(.4, .12, .05, '#ffc21a', 0, .03, .19).ry(-.3), B(.4, .03, .06, '#22262f', 0, .02, .2).ry(-.3)); s.add(pl);
    const k0 = intro(s, sgn('D. E. SHAW', 'Every road in the village #155', { c: '#13315c', frame: '#ffc21a', lw: .7 }), 0, 9, 9, { rx: -.55, up: 12 });
    view(s, [k0, K_({ t: .95 }, .28, -.05, 5.4, 1.8, 1.36), K_('4+-.6', .28, -.05, 5.6, 1.0, 1.36), K_('6+-.8', .27, -.05, 5.5, 1.0, 1.36)], 0);
    const late = guest(s, 'd', { x: 540, y: 560, h: 310 }); const snow = flakes(s, 230, 'f155');
    // demo lap in line 2, then the real trip
    const d0 = w(10, '47') - .15, d1 = w(11, '62#1') + .7; s.T5 = [d0, d1]; const legs = []; { let km = 0; const seen = {}; for (let i = 0; i + 1 < ROUTE.length; i++) { const a = ROUTE[i], b = ROUTE[i + 1], l = len5(a, b), key = [a, b].sort().join(''); legs.push({ a, b, l, km, again: !!seen[key], key }); seen[key] = 1; km += l; } } s.km = t => 62 * cl((t - d0) / (d1 - d0));
    const lap = ['A', 'B', 'D', 'A'], l0 = w(2, 'plough') - .2, l1 = w(2, 'started') + .2; s.sfx.push({ n: 'engine', t: l0, g: .3 }, { n: 'engine', t: d0, g: .35 }, { n: 'wind', t: w(12, 'snowing') - .3, g: .4 });
    const put = (a, b, u) => { const p = lp(V5[a], V5[b], u); pl.position.set(p[0], .045, p[1]); pl.rotation.y = head(V5[a], V5[b]); };
    return t => {
      late(t); const km = s.km(t), sn = cl((t - w(12, 'snowing') + .4) / 1.6); snow(t, t < w(2) ? .2 : .12 + .88 * sn);
      s.roads.forEach(r => { r.fwd.set(0); r.rev.set(0); r.ex.set(0); r.ex2.set(0); });
      if (t >= d0 && sn < 1) legs.forEach(L => { const u = cl((km - L.km) / L.l); if (u <= 0) return; const r = s.roads.find(q => q.a === L.a && q.b === L.b || q.a === L.b && q.b === L.a), f = r.a === L.a, m = L.again ? (f ? r.ex : r.ex2) : f ? r.fwd : r.rev; m.set(u, sn); });
      for (const v in s.jd) s.jd[v].visible = t >= d0 && sn < .5 && (v === 'A' || legs.some(L => L.b === v && km >= L.km + L.l));
      pl.visible = t > w(2) - .2; pl.scale.setScalar(1.8);
      if (t < d0) { const q = cl((t - l0) / (l1 - l0)) * 3, i = Math.min(2, Math.floor(q)); put(lap[i], lap[i + 1], q - i); }
      else { const L = legs.find(q => km <= q.km + q.l) || legs[11]; put(L.a, L.b, cl((km - L.km) / L.l)); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, p3 = v => [V5[v][0], .1, V5[v][1]], mid = (a, b, u = .5) => { const p = lp(V5[a], V5[b], u); return [p[0], .1, p[1]]; };
    const pair = past('9@2'), far = past('9@2#2');
    if (pair && !past(10)) { k.path([p3('A'), p3('C')], 'g', 20, { k: on('9@2', .5) }); if (far) k.path([p3('E'), p3('B'), p3('F')], 'g', 20, { k: on('9@2#2', .7) }); }
    if (past('3@9') && !past(12)) E5.forEach(([a, b, l], i) => { const c0 = at('3@9') + i * .11, hl = pair && !past(10) && (a + b === 'AC' || far && (a + b === 'BE' || a + b === 'BF')); k.tag(`${l} km`, mid(a, b), hl ? 'g' : 'w', { z: 52, k: cl((t - c0) / .25) * 1, a: past(9) && !past(10) && !hl ? .45 : 1 }); });
    if (past('3@47') && !past(4)) k.tag('47 km in all', [.3, .1, 1.8], 'b', { z: 56, k: on('3@47', .3) });
    // one way in, one way out
    if (past('6@One') && !past(7)) { const b = P(p3('B')), a = P(p3('A')), f = P(p3('F')); const go = (p, q, u0, u1) => [lerp(p[0], q[0], u0), lerp(p[1], q[1], u0), lerp(p[0], q[0], u1), lerp(p[1], q[1], u1)]; k.arrow(...go(a, b, .5, .9), 'n', 16, { k: on('6@come', .4), h: 40 }); k.arrow(...go(b, f, .1, .5), 'r', 16, { k: on('6@go#1', .4), h: 40 }); if (past('6@come')) k.tag('in', [b[0] - 60, b[1] - 70], 'n', { z: 46 }); if (past('6@go#1')) k.tag('out', [b[0] - 68, b[1] + 160], 'r', { z: 46 }); }
    if (past('6@even') && !past(10)) Object.keys(V5).forEach((v, i) => { const n = E5.filter(e => e.slice(0, 2).includes(v)).length, odd = n % 2; if (past(7) && !odd) return; const q = P(p3(v)), c = past(7) ? 'r' : 'b', flash = past('7@odd') ? 1 + .14 * abs(sin((t - at('7@odd')) * 6)) * (1 - cl((t - at(8)) / .5)) : 1; k.disc(String(n), q[0], q[1], 34 * flash, c, { k: cl((t - at('6@even') - i * .07) / .25), tc: '#ffffff' }); });
    if (past('8@pairs') && !past(9)) { const u = on('8@pairs', .6); k.path([p3('A'), p3('C')], 'g', 10, { k: u, dash: [6, 22] }); k.path([p3('E'), p3('F')], 'g', 10, { k: u, dash: [6, 22] }); }
    if (pair && !past(10)) k.tag('+4 km', [-1.08, .1, 0], 'g', { z: 50, k: on('9@4', .3) }); if (past('9@11') && !past(10)) k.tag('+11 km', [2.1, .1, .65], 'g', { z: 50, k: on('9@11', .3) });
    if (t > s.T5[0] && !past(12)) k.tag(`${Math.round(s.km(t))} km`, [2.3, .1, .85], 'r', { z: 68, k: on(10, .3) * 1 || 1 });
  },
});
// ------------------------------------------------------------------ 69 · flooded roads. A brown river in flood, three loops and three bridges
const V6 = { A: [-2.5, -1.3], B: [-2.55, .2], C: [-1.5, -.35], D: [-.48, -.35], E: [.17, -1.4], F: [.75, -.2], G: [1.85, -.2], H: [2.45, -1.35], I: [2.65, .22], J: [-2.45, 1.65] };
for (const v in V6) V6[v][1] *= 1.15; const RZ = .95 * 1.15;
const E6 = ['AB', 'BC', 'CA', 'CD', 'DE', 'EF', 'FD', 'FG', 'GH', 'HI', 'IG', 'BJ'].map(e => [e[0], e[1]]);
const LOOPS = [['A', 'B', 'C'], ['D', 'E', 'F'], ['G', 'H', 'I']], LC = [['#3ecf85', 'n'], ['#ffb52e', 'g'], ['#b06ae8', 'p']];
// where each bridge crosses the water, as a share of its road
const BR = { CD: (-.99 - V6.C[0]) / (V6.D[0] - V6.C[0]), FG: (1.3 - V6.F[0]) / (V6.G[0] - V6.F[0]), BJ: (RZ - V6.B[1]) / (V6.J[1] - V6.B[1]) };
F.QQ69 = lesson({
  skin: SK.village, n: 13, ask: 4, feats: ['Logic games', 'Brainteasers', 'HireVue prep'], mood: 'day', look: { ...LOOK, key: [.94, .92, .9], sky: [.5, .56, .68], bgt: [.56, .66, .78], bgb: [.76, .82, .88], sat: 1.1 }, music: 'spy*.55', cy: [800, 930, 650], y0: 996,
  facts: [['2@10', 'villages', '10', 'w'], ['2@12', 'roads', '12', 'b'], ['3@close', 'flood shuts', '1 road', 'r']],
  cast: { v: ['s2 h:side/white t:vest/green l:brown f:green hat:cap/green beard:white nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'v:happy+shrug', 13: 'v:flat+hips' },
  work: [['7@matter', 'on a loop? go round'], ['8@9', '3 loops × 3 = ', '8@9', '{n|9 safe}'], ['9@left', '12 − 9 = ', '9@one', '{r|3} with one way']], answer: ['11@3', '3 roads'],
  set(s) {
    ground(s, '#8dba52'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    // ---- the water: the big river along the bottom, two streams down into it
    const water = [[[-6, RZ], [6, RZ], .56], [[-.99, -4.5], [-.99, RZ], .34], [[1.3, -4.5], [1.3, RZ], .34]].map(([a, b, wd], i) => { const g = bar(s, a, b, 1, .004 + i * .001, '#a6def8', .012), e = bar(s, a, b, 1, .001, '#3f7d2c', .008); const d = bar(s, a, b, 1, .007 + i * .001, '#2387d8', .012); return { g, e, d, wd }; });
    const rr_ = rng('foam'), foam = N(52, i => { const m = G(C(.5, .5, .006, '#ffffff', 0, 0, 0, 10).sc(.1 + .04 * (i % 3), 1, .03)); m.position.y = .02; m.q = [rr_(), i % 3, (rr_() - .5) * .9]; s.add(m); return m; });
    const logs = N(9, i => { const g = G(C(.05, .05, .3, '#c9a06a', 0, 0, 0, 8).rz(PI / 2).at(.15, 0, 0), S(.045, '#3f6b2a', .1, .03, .03, 0)); g.q = [rr_(), i % 3]; s.add(g); return g; });
    // ---- roads. A bridge road has a gap with a wooden deck over it
    s.roads = E6.map(([a, b]) => { const A = V6[a], Bq = V6[b], key = a + b, u = BR[key], L = dist(A, Bq); const seg = (p, q) => { bar(s, p, q, .19, .022, '#f2ead8'); bar(s, p, q, .13, .03, '#5a647a'); }; if (u == null) { seg(A, Bq); return { key }; } const h = (key === 'BJ' ? .42 : .3) / L, p = lp(A, Bq, u - h), q = lp(A, Bq, u + h); seg(A, p); seg(q, Bq); const m = lp(A, Bq, u), span = dist(p, q), deck = G(...[-1, 1].map(j => { const half = G(...N(5, i => B(.2, .04, span / 10 * .82, i % 2 ? '#c98f4e' : '#a9713a', 0, .06, j * (i + .5) * span / 10)), ...[-1, 1].map(z => B(.025, .1, span / 2, '#6e4526', z * .11, .06, j * span / 4))); return half; })); deck.position.set(m[0], 0, m[1]); deck.rotation.y = head(A, Bq); s.add(deck); return { key, deck, m, stream: key !== 'BJ', y: deck.rotation.y }; });
    // coloured loops
    s.col = LOOPS.map((L, i) => { const pts = L.map(v => V6[v]); const fill = poly(pts.map(([x, z]) => [x, -z]), .01, shade(LC[i][0], 1.25)).rx(-PI / 2).at(0, .016, 0); s.add(fill); return { fill, bars: L.map((v, j) => bar(s, V6[v], V6[L[(j + 1) % 3]], .13, .046, LC[i][0])) }; });
    for (const v in V6) { s.add(C(.13, .13, .02, '#5a647a', V6[v][0], .03, V6[v][1], 24)); cluster(s, V6, E6, v, { A: '#e2523f', B: '#f0a030', C: '#c9553d', D: '#4d8fd1', E: '#e2523f', F: '#f0a030', G: '#4d8fd1', H: '#c9553d', I: '#e2523f', J: '#8d63d2' }[v], {}, .3, .72); }
    scatterTrees(s, V6, E6, (x, z, k, i) => tree(x, z, k, i % 2 ? '#3f9560' : '#57aa55'), 60, 9, 8, 0, 'valley', .26, (x, z) => abs(z - RZ) < .55 || abs(x + .99) < .36 || abs(x - 1.3) < .36);
    const car = G(R(.15, .07, .24, '#e2453a', 0, .03, 0, .025), R(.13, .06, .12, '#2a3550', 0, .09, -.01, .02), R(.12, .015, .09, '#e2453a', 0, .145, -.01, .006)); s.add(car);
    const puddle = G(C(.3, .3, .02, '#2387d8', 0, 0, 0, 22)); puddle.position.set((V6.D[0] + V6.F[0]) / 2, .052, (V6.D[1] + V6.F[1]) / 2); s.add(puddle);
    const rn = rng('rain'), rain = N(90, () => { const m = B(.014, .014, .2, '#e8f4ff!', 0, 0, 0); m.q = [(rn() - .5) * 7, rn(), rn() * 7, rn()]; s.add(m); return m; });
    const k0 = intro(s, sgn('BCG', 'Flooded roads #69', { c: '#0f6b3f', c2: '#13315c', frame: '#13315c', lw: .6 }), 0, 9, 9, { rx: -.55, up: 12 });
    view(s, [k0, K_({ t: .95 }, .05, .12, 6.5, 1.8, 1.14), K_('4+-.6', .05, .12, 6.6, 1.0, 1.14), K_('6+-.8', .05, .1, 6.6, 1.0, 1.14)], 0);
    const late = guest(s, 'v', { x: 540, y: 430, h: 205 }); for (const l of s.P.v.legs) l.ft.add(C(.092, .085, .27, '#1f7a43', 0, -.02, -.01, 12), T(.092, .018, '#14532d', 0, .25, -.01, 14).rx(PI / 2));
    const takes = s.takes = [['CD', w(10, 'this')], ['FG', w(10, 'this#2')], ['BJ', w(10, 'this#3')]]; takes.forEach(([, t0]) => s.sfx.push({ n: 'splash', t: t0, g: .55 }));
    s.loopT = [w(8, 'here'), w(8, 'here#2'), w(8, 'here#3')]; s.sfx.push({ n: 'wind', t: w(3, 'flood'), g: .3 }, ...s.loopT.map(t => ({ n: 'pop', t, g: .45 })));
    const det = [w(7, 'losing') - .2, w(7, 'way') + .5]; s.det = det;
    return t => {
      late(t); const fl = eio((t - w(3, 'flood') + .2) / 1.2);
      rain.forEach((m, i) => { const [x, y, z, v] = m.q; m.visible = i < 90 * fl * (1 - cl((t - w(6)) / .6)); m.position.set(x, .6 + y, (z + t * (2.2 + v)) % 7 - 3.5); });
      water.forEach(o => { const wd = o.wd * (.68 + .52 * fl + .03 * sin(t * 3)); o.g.scale.x = wd; o.e.scale.x = wd + .18; o.d.scale.x = wd * .74; });
      logs.forEach(m => { const [u, c] = m.q, v = (u + t * .11) % 1; m.visible = fl > .3; if (c === 0) { m.position.set(-4 + v * 8, .05, RZ + .07); m.rotation.y = .3 * sin(t + u * 9); } else { m.position.set(c === 1 ? -.99 : 1.3, .05, -3.6 + v * (3.6 + RZ)); m.rotation.y = PI / 2 + .3 * sin(t + u * 9); } });
      foam.forEach(m => { const [u, c, d] = m.q, v = (u + t * (.06 + .1 * fl)) % 1; if (c === 0) { m.position.set(-4 + v * 8, .025, RZ + d * .55); m.rotation.y = 0; } else { m.position.set((c === 1 ? -.99 : 1.3) + d * .3, .025, -3.6 + v * (3.6 + RZ)); m.rotation.y = PI / 2; } });
      s.roads.forEach(r => { if (!r.deck) return; const tk = takes.find(x => x[0] === r.key)[1], q = cl((t - tk) / 1.3); r.deck.visible = q < 1; r.deck.children.forEach((h, i) => { const j = i ? 1 : -1; h.position.set(r.stream ? 0 : -j * 0, -.06 * q, j * .12 * q); h.rotation.set(j * .5 * eio(q * 2), j * 1.6 * q, j * .3 * q); }); r.deck.position.set(r.m[0] + (r.stream ? 0 : 1.6 * q * q), 0, r.m[1] + (r.stream ? 1.3 * q * q : 0)); r.deck.scale.setScalar(1 - cl((q - .7) / .3)); });
      s.col.forEach((o, i) => { const t0 = s.loopT[i], k = cl((t - t0 + .15) / .5); o.fill.visible = k > 0 && t < w(11); o.bars.forEach((b, j) => b.set(t < w(11) ? cl(k * 3 - j) : 0)); });
      const p = cl((t - det[0]) / .3) * (1 - cl((t - det[1] - .3) / .3)); puddle.visible = p > 0; puddle.scale.set(Math.max(.01, p), 1, Math.max(.01, p));
      // the car: round a loop to look, then the long way round the flooded road
      let path = null, u = 0; if (t > w(6, 'look') - .3 && t < w(7)) { path = ['A', 'B', 'C', 'A']; u = cl((t - w(6, 'look') + .3) / 1.6); } else if (t > det[0] && t < w(8)) { path = ['D', 'E', 'F']; u = cl((t - w(7, 'go') + .3) / (det[1] - w(7, 'go'))); }
      car.visible = !!path; if (path) { const q = u * (path.length - 1), i = Math.min(path.length - 2, Math.floor(q)), a = V6[path[i]], b = V6[path[i + 1]], v = lp(a, b, q - i); car.position.set(v[0], .06, v[1]); car.rotation.y = head(a, b); car.scale.setScalar(1.35); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, p3 = v => [V6[v][0], .1, V6[v][1]], mid = key => { const u = BR[key] ?? .5, p = lp(V6[key[0]], V6[key[1]], u); return [p[0], .1, p[1]]; };
    if (past('2@10') && !past(3)) Object.keys(V6).forEach((v, i) => { const q = P(p3(v)); k.disc(String(i + 1), q[0], q[1], 32, 'b', { k: cl((t - at('2@10') - i * .07) / .2), tc: '#ffffff', a: 1 - cl((t - at('2@12') + .3) / .3) }); });
    if (past('2@12') && !past(3)) E6.forEach(([a, b], i) => { const q = P(mid(a + b)); k.disc(String(i + 1), q[0], q[1], 30, 'g', { k: cl((t - at('2@12') - i * .06) / .2), tc: '#ffffff' }); });
    // one of them is going to shut: the question mark jumps about
    if (past('3@close') && !past(5)) { const key = E6[Math.floor((t - at('3@close')) * 4) % 12].join(''), q = P(mid(key)); k.disc('?', q[0], q[1], 46, 'r', { tc: '#ffffff' }); }
    if (past(6) && !past(8)) { if (past('6@loops') && !past(7)) k.path(['A', 'B', 'C', 'A'].map(p3), 'g', 16, { k: on('6@loops', .8) }); if (past('7@other')) { k.path(['D', 'E', 'F'].map(p3), 'n', 18, { k: on('7@other', .8) }); k.tag('go round', [.2, .1, .34], 'n', { z: 54, k: on('7@round', .3) }); } if (past('7@losing')) { const q = P(mid('FD')); k.cross(q[0], q[1], 26, 'r', on('7@losing', .3)); } }
    if (past(8) && !past(11)) LOOPS.forEach((L, i) => { if (t < s.loopT[i]) return; const c = L.reduce((a, v) => [a[0] + V6[v][0] / 3, a[1] + V6[v][1] / 3], [0, 0]); k.tag('loop', [c[0], .1, c[1]], LC[i][1], { z: 42, k: cl((t - s.loopT[i]) / .3) }); });
    if (past('8@9') && !past(9)) k.tag('9 safe', [-1.35, .1, -1.45], 'n', { z: 60, k: on('8@9', .3) });
    // the three on their own
    ['CD', 'FG', 'BJ'].forEach((key, i) => { const q = P(mid(key)), tk = s.takes[i][1]; if (past(9) && t < tk) { const f = 1 + .15 * abs(sin((t - at(9)) * 5)); k.disc('?', q[0], q[1], 34 * f, 'g', { k: on(9, .3), tc: '#ffffff' }); } if (t >= tk) { k.cross(q[0], q[1], 34, 'r', cl((t - tk - .1) / .3), 16); if (past(11)) k.disc(String(i + 1), q[0], q[1] - 72, 36, 'r', { k: cl((t - at(11) - i * .15) / .25), tc: '#ffffff' }); } });
    const cut = [['ABCJ', [-1.75, .1, .45]], ['GHI', [2.32, .1, -.66]], ['J', [-1.55, .1, 1.72]]]; cut.forEach(([L, p], i) => { const t0 = s.takes[i][1], t1 = i < 2 ? s.takes[i + 1][1] : at(11); if (t < t0 + .2 || t >= t1) return; [...L].forEach(v => { const q = P(p3(v)); k.pts(N(25, j => [q[0] + 52 * cos(j / 24 * TAU), q[1] + 44 * sin(j / 24 * TAU)]), 'r', 8, {}); }); k.tag('cut off', p, 'r', { z: 52, k: cl((t - t0 - .2) / .25) }); });
  },
});
// ------------------------------------------------------------------ 122 · clearing the snow. Night, lit windows, price signs
const V7 = { A: [-1.55, -1.1], B: [1.55, -1.1], C: [0, -2.05], D: [-2.75, 0], E: [0, 0], F: [1.55, 1.15], G: [-1.55, 1.15] };
const E7 = [['A', 'B', 4], ['A', 'C', 2], ['A', 'D', 9], ['A', 'E', 1], ['A', 'G', 6], ['B', 'C', 6], ['B', 'E', 7], ['B', 'F', 5], ['D', 'G', 9], ['E', 'F', 4], ['E', 'G', 6], ['F', 'G', 7]];
const LOOK7 = { sun: [-.5, .9, .6], key: [.3, .38, .62], sky: [.17, .22, .42], ground: [.12, .14, .26], bgt: [.05, .08, .2], bgb: [.12, .18, .36], bloom: .16, vig: .16, sat: 1.15, ao: .85, aor: .3 };
F.QQ122 = lesson({
  skin: SK.village, n: 14, ask: 5, feats: ['Logic games', 'Quant puzzles', 'Brainteasers'], mood: 'snow', look: LOOK7, music: 'waltz*.5', cy: [800, 940, 648], y0: 996,
  facts: [['2@7', 'villages', '7', 'r'], ['3@thousands', 'prices in', '£ thousands', 'g'], ['4@Every', 'join', 'them all', 'n']],
  cast: { v: ['s2 h:bun/grey t:puffer/red l:navy f:brown hat:beanie/purple nomark lash', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 13: 'v:pout+cross', 14: 'v:sad+shrug' },
  work: [['7@6', '7 villages need 6 roads'], ['8@cheapest', 'cheapest first, no loops'], ['10@1', '1', '10@2', ' + 2', '10@4', ' + 4', '10@4#2', ' + 4', '10@6', ' + 6', '10@9', ' + 9', '11@26', ' = {b|26}']], answer: ['12+.5', '£26,000'],
  set(s) {
    ground(s, '#56679a'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.roads = E7.map(([a, b]) => { const A = V7[a], Bq = V7[b]; bar(s, A, Bq, .25, .004, '#2b3760', .01); bar(s, A, Bq, .19, .016, '#c9d5f4', .012); return { key: a + b, A, Bq, top: bar(s, A, Bq, .19, .03, '#252c44'), line: bar(s, A, Bq, .045, .044, '#ffcf3f!') }; });
    // the last house is up on a hill
    s.add(C(.34, .62, .07, '#8fa0cf', V7.D[0] - .25, 0, V7.D[1], 26));
    for (const v in V7) { s.add(C(.15, .15, .02, '#252c44', V7[v][0], .03, V7[v][1], 24)); if (v === 'D') { s.add(home(V7.D[0] - .34, V7.D[1], 1.25, '#e2523f', .5, { snow: 1, win: '#ffd76a!' }).translateY(.06)); } else cluster(s, V7, E7, v, { A: '#c9453a', B: '#3f78c8', C: '#d8952c', E: '#7a5ab8', F: '#3a9272', G: '#c9453a' }[v], { snow: 1, win: '#ffd76a!', wall: '#e9dcc8' }, v === 'E' ? .33 : .32, v === 'E' ? .66 : .8); }
    scatterTrees(s, V7, E7, (x, z, k) => pine(x, z, k * .8, '#1f5a54'), 36, 8, 7.4, -.3, 'night', .34, (x, z) => dist([x, z], [-3.05, 0]) < .65);
    // street lamps at the villages, and the plough
    for (const v in V7) s.add(C(.012, .012, .24, '#3a4466', V7[v][0] + .17, 0, V7[v][1] + .1, 8), S(.035, '#ffe9a0!', V7[v][0] + .17, .26, V7[v][1] + .1, 1));
    const pl = G(R(.19, .12, .24, '#ff8a1f', 0, .05, -.04, .03), R(.17, .11, .12, '#ff8a1f', 0, .16, .03, .03), B(.14, .06, .02, '#ffe9a0!', 0, .19, .095), S(.035, '#ffb020!', 0, .3, 0, 1), B(.36, .11, .045, '#ffd34d', 0, .03, .16).ry(-.3), ...[-1, 1].flatMap(q => [-.11, .05].map(z => C(.045, .045, .045, '#151925', 0, 0, 0, 12).rz(PI / 2).at(q * .1 + .022, .055, z)))); s.add(pl);
    const r = rng('flk'), fl = N(60, () => { const m = S(.016, '#e8efff!', 0, 0, 0, 0); m.q = [(r() - .5) * 7, r(), (r() - .5) * 7, .4 + r() * .5]; s.add(m); return m; });
    const k0 = intro(s, sgn('ROLAND BERGER', 'Clearing the snow #122', { c: '#13315c', frame: '#ffb020', lw: .7 }), 0, 9, 9, { rx: -.55, up: 12 });
    view(s, [k0, K_({ t: .95 }, -.52, -.4, 5.7, 1.8, 1.15), K_('5+-.6', -.52, -.4, 6.0, 1.0, 1.15), K_('7+-.8', -.52, -.42, 5.9, 1.0, 1.15)], 0);
    const late = guest(s, 'v', { x: 540, y: 600, h: 290 });
    // which road is cleared, and when
    const g1 = w(8, 'cheapest') - .1, g2 = w(8, 'next') - .1, g3 = w(9, 'Keep') - .1, g4 = w(9, 'Keep') + .55, sk = w(9, 'skip'), g5 = w(10, '6') - .5, g6 = w(10, '9') - .5;
    s.take = { AE: g1, AC: g2, AB: g3, EF: g4, AG: g5, AD: g6 }; s.skip = { BF: sk - .7, BC: g5 + .1, EG: g5 + .25, BE: g5 + .45, FG: g5 + .6, DG: g6 + .5 };
    s.sfx.push(...Object.values(s.take).map(t => ({ n: 'engine', t, g: .25 })), { n: 'wrong', t: s.skip.BF + .3, g: .25 }, { n: 'coin', t: w(2, 'money'), g: .4 });
    s.demo = { on: w(7, '6') - .5, extra: w(7, 'more') - .1, off: w(8) - .15, tree: ['AB', 'AC', 'AD', 'BF', 'FG', 'EG'] };
    return t => {
      late(t); fl.forEach(m => { const [x, y, z, v] = m.q; m.position.set(x + .1 * sin(t + z), .4 + y * 1.4, (z + 40 + t * v * .5 + 3.5) % 7 - 3.5); });
      let pos = null, dir = 0;
      s.roads.forEach(o => { let k = 0, gold = 0; const t0 = s.take[o.key]; if (t0 != null && t >= t0) { k = eio((t - t0) / .7); gold = k; if (t < t0 + .75) { pos = lp(o.A, o.Bq, k); dir = head(o.A, o.Bq); } } const D = s.demo, i = D.tree.indexOf(o.key); if (i >= 0 && t > D.on && t < D.off) k = eo((t - D.on - i * .12) / .35); if (o.key === 'BE' && t > D.extra && t < D.off) k = eo((t - D.extra) / .4); o.top.set(k); o.line.set(gold); });
      // line 2: the council tries one road
      const c0 = w(2, 'clear') - .1; if (t >= c0 && t < w(3)) { const o = s.roads.find(q => q.key === 'FG'), k = eio((t - c0) / 1.2); o.top.set(k); pos = lp(o.Bq, o.A, k); dir = head(o.Bq, o.A); o.top.set(1, 1 - k); }
      pl.visible = !!pos; if (pos) { pl.position.set(pos[0], .045, pos[1]); pl.rotation.y = dir; pl.scale.setScalar(1.4); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, p3 = v => [V7[v][0], .1, V7[v][1]], mid = key => { const p = lp(V7[key[0]], V7[key[1]], .5); return [p[0], .1, p[1]]; };
    if (past('2@7') && !past(3)) Object.keys(V7).forEach((v, i) => { const q = P(p3(v)); k.disc(String(i + 1), q[0], q[1], 34, 'b', { k: cl((t - at('2@7') - i * .1) / .2), tc: '#ffffff', a: 1 - cl((t - at(3) + .3) / .3) }); });
    const D = s.demo;
    // all seven joined: a light runs from village to village
    if (past('4@Every') && !past(5)) { const c = ['D', 'A', 'C', 'B', 'E', 'F', 'G']; k.path(c.map(p3), 'n', 12, { k: on('4@Every', 1.8), dash: [6, 20] }); c.forEach((v, i) => { if (t > at('4@Every') + i * .28) { const q = P(p3(v)); k.disc('✓', q[0], q[1], 30, 'n', { tc: '#ffffff' }); } }); }
    if (t > D.extra + .25 && t < D.off) { const L = ['B', 'E', 'G', 'F', 'B']; k.path(L.map(p3), 'r', 18, { k: cl((t - D.extra - .25) / .6) }); k.tag('a loop: wasted', [-2.3, .1, -1.75], 'r', { z: 48, k: cl((t - D.extra - .5) / .3) }); }
    if (t > D.on && t < D.extra) D.tree.forEach((key, i) => { const q = P(mid(key)); k.disc(String(i + 1), q[0], q[1] - 62, 28, 'b', { k: cl((t - D.on - i * .12) / .2), tc: '#ffffff' }); });
    // price signs
    const word = { AE: '10@1', AC: '10@2', AB: '10@4', EF: '10@4#2', AG: '10@6', AD: '10@9' };
    if (past(3) && !past(13)) E7.forEach(([a, b, c], i) => { const key = a + b, t0 = s.take[key], got = t0 != null && t >= t0 + .2, ks = s.skip[key], gone = ks != null && t >= ks; const show = cl((t - at(3) - i * .07) / .25); const z = got && past(10) ? 56 * pulse(t, at(word[key])) : 50; k.tag(`£${c}k`, mid(key), got ? 'n' : gone ? 's' : 'g', { z, k: show, a: gone ? .7 : 1 }); if (gone) { const q = P(mid(key)); k.cross(q[0], q[1], 28, 'r', cl((t - ks) / .25), 11); } });
    if (past('9@skip') && !past(10)) k.tag('joined: skip', [-2.3, .1, -1.75], 'r', { z: 44, k: on('9@skip', .3) });
    if (past('11@26') && !past(13)) k.tag(past(12) ? '£26,000' : '26', [-2.25, .1, -1.7], 'b', { z: 76, k: on('11@26', .3) });
  },
});
export default F;
