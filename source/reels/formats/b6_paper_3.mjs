// Paper, batch 6 (3): a punnet of strawberries, two rows of ice floes and a block of paper hills in the rain (filter: paper). Runs on core/lesson.mjs
import { G, B, C, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, orbit, guest, mouth, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
const INK = '#3a2216', COR = '#e8603c';
const look = (bgt, bgb, o = {}) => ({ sun: [-.55, 1, .55], key: [1.26, 1.2, 1.08], sky: [.6, .6, .64], ground: [.44, .4, .36], bgt, bgb, bloom: 0, vig: 0, ao: .7, aor: .18, sat: 1.1, ...o });
const FIN = { ...SK.paper.fin, back: (g, a) => { g.save(); g.translate(0, (1 - a) * 1920); g.drawImage(sky(), -60, -60); cut(g, hill(300, 26, .006, 1), '#fff4dc', { sh: 30 }); g.drawImage(grain(), 0, 0); g.restore(); } }; const skin = { ...SK.paper, fin: FIN }; const F = {};
const soft = (P, n = 6) => P.flatMap((p1, i) => { const p0 = P[(i + P.length - 1) % P.length], p2 = P[(i + 1) % P.length], p3 = P[(i + 2) % P.length]; return N(n, j => { const t = j / n, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3); return [f(0), f(1)]; }); });
const circ = (r, n = 30, w = 0, sd = 0) => N(n, i => { const a = i / n * TAU, q = r * (1 + w * sin(a * 7 + sd)); return [q * cos(a), q * sin(a)]; });
// an upright piece of paper (facing +z) and a flat one lying on the ground
const up = (pts, c, x = 0, y = 0, z = 0, d = .05) => poly(pts, d, c, x, y, z);
const lie = (pts, c, x, y, z, d = .05) => G(poly(pts, d, c).rx(-PI / 2)).at(x, y, z);
const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), cl(k))).toString(16).padStart(2, '0')).join('');
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .7, ly: .4 }); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const keys = (at, el, rest, first) => [[{ t: 0 }, { at, az: 0, el, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { ...rest, h: first }, 1.7], ['6+-.8', rest, 1.1]];
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));
// piecewise path through [time, value, seconds] points, each move easing into its point
const along = (K, t) => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x, d = .4] = K[i]; if (t >= a) v = lerp(v, x, eio(cl((t - a) / d))); } return v; };
const during = (t, a, b) => t >= a && t < b;

// ------------------------------------------------------------------ 160 · strawberries. Bunches 0-1-2, 3-4, 5-6-7-8. Mouldy: 0, 3, 5, 8
const BY = [1.75, 0, -1.75], BS = .9;
const HOME = [[-1.8, 0], [0, 0], [1.8, 0], [-.9, 1], [.9, 1], [-2.7, 2], [-.9, 2], [.9, 2], [2.7, 2]].map(([x, r]) => [x, BY[r], r]);
const DISH = [-3.45, 0], LINK = [[0, 1], [1, 2], [3, 4], [5, 6], [6, 7], [7, 8]], BAD = [0, 3, 5, 8];
const berry = () => {
  const body = c => up(soft([[0, -.62], [.4, -.34], [.57, .1], [.45, .4], [0, .34], [-.45, .4], [-.57, .1], [-.4, -.34]], 6), c, 0, 0, 0, .14);
  const red = body('#e0362c'), rot = body('#8d5a48'), o = G(red, rot, up(soft([[-.4, .16], [-.3, .34], [-.2, .32], [-.3, .1]], 4), '#f2705c', 0, 0, .1, .02));
  [[-.24, .14], [.04, .18], [.3, .1], [-.34, -.08], [-.08, -.06], [.2, -.12], [-.16, -.28], [.1, -.34], [0, -.48], [.38, -.06]].forEach(([x, y]) => o.add(up(soft([[-.022, 0], [0, .045], [.022, 0], [0, -.045]], 3), '#ffd56a', x, y, .1, .02)));
  o.add(up([[-.42, .34], [-.2, .4], [-.3, .58], [-.08, .46], [0, .66], [.09, .46], [.31, .58], [.2, .4], [.42, .34], [.16, .29], [0, .38], [-.16, .29]], '#3f8f3a', 0, 0, .13, .04));
  const fuzz = [[-.22, .1, .22], [.25, -.04, .2], [-.05, -.32, .17], [.18, .27, .12]].map(([x, y, r], i) => { const p = G(up(circ(r, 34, .2, i), '#c8d6c4', 0, 0, 0, .03), up(circ(r * .62, 24, .25, i + 2), '#7f9c86', .02, -.01, .03, .02), up(circ(r * .22, 10), '#4f6b5c', .01, 0, .05, .02)).at(x, y, .16 + i * .004); o.add(p); return p; });
  return { o, red, rot, fuzz };
};
F.QQ160 = lesson({
  skin, n: 15, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.86, .7, .52], [.94, .82, .62], { key: [1.08, 1.04, .98] }), post: paper, music: 'folk*.6', cy: [850, 930, 668], y0: 992, rowZ: 46, rowH: 60,
  cast: { w: ['s3 h:bob/brown t:apron/red l:navy f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, acts: { 14: 'w:smug+hold' },
  facts: [['2@9', '', '9 strawberries'], ['3@4', '', '4 mouldy', 'r'], ['4@1', 'take out', '1', 'g']],
  work: [['8@nothing', 'bunch of 4: saves {r|0}'], ['10@saves', 'bunch of 2: saves {g|1}'], ['11@saves', 'bunch of 3: saves {g|2}'], ['12@biggest#2', 'biggest bunch with {g|1} mouldy']], answer: ['13@0', 'number 0'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a checked cloth, and the punnet
    s.add(up(rect(30, 44), '#f3d9a8', 0, 0, -1.6, .05));
    for (let i = -8; i <= 8; i++) s.add(up(rect(.55, 44), '#ecc489', i * 1.45, 0, -1.55, .02), up(rect(30, .55), '#e9bd80', 0, i * 1.45, -1.52, .02));
    s.add(up(soft([[-4.3, 2.95], [0, 3.02], [4.3, 2.95], [4.36, 0], [4.3, -3.05], [0, -3.12], [-4.3, -3.05], [-4.36, 0]], 8), '#4f9a54', 0, 0, -.7, .2), up(soft([[-4.12, 2.8], [0, 2.86], [4.12, 2.8], [4.18, 0], [4.12, -2.9], [0, -2.96], [-4.12, -2.9], [-4.18, 0]], 8), '#fff4dc', 0, 0, -.45, .1));
    const dish = G(up(circ(.72, 40), '#9db7c9', 0, 0, 0, .06), up(circ(.58, 36), '#dce8ef', 0, 0, .06, .03)).at(DISH[0], DISH[1], -.3); s.add(dish); const td = w(4, 'take', -.2);
    const link = LINK.map(([a, b]) => { const o = up(rect(HOME[b][0] - HOME[a][0] - .9, .15), '#7a5236', (HOME[a][0] + HOME[b][0]) / 2, HOME[a][1], -.2, .06); s.add(o); return o; });
    const rings = HOME.map(() => { const o = G(up(circ(.8, 40), '#ffd23c', 0, 0, 0, .03), up(circ(.7, 40), '#fff4dc', 0, 0, .03, .02)); o.position.z = -.3; s.add(o); return o; });
    const B_ = HOME.map(() => { const b = berry(); s.add(b.o); return b; });
    // ---- the mould. Each berry: [time, how mouldy, seconds]
    const tm = w(3, 'mouldy', -.1), M = N(9, () => [[0, 0]]); BAD.forEach((i, n) => M[i].push([tm + n * .12, 1, .35]));
    const spread = (i, at) => M[i].push([at, 1, .45]), undo = (L, at) => L.forEach(i => M[i].push([at, 0, .4]));
    const sp = w(3, 'spread', -.15); spread(1, sp); spread(4, sp + .1); spread(6, sp + .15); spread(7, sp + .25); spread(2, sp + .55); undo([1, 2, 4, 6, 7], s.u[3].s - .05);
    spread(7, w(6, 'see', -.1)); spread(6, w(6, 'see', .35)); undo([6, 7], s.u[6].s);
    spread(7, w(8, 'other')); spread(6, w(8, 'everybody', -.1)); undo([6, 7], s.u[8].s + .15);
    // ---- taken out to the dish and put back
    const OUT = [[5, w(6, 'take', -.05), s.u[6].s - .1], [5, w(8, 'take', -.05), s.u[8].s + .1], [3, w(10, 'Take', -.05), s.u[10].s - .05], [0, w(11, 'Take', -.05), s.u[11].s + .1]];
    const outK = (i, t) => OUT.reduce((v, [j, a, b]) => j !== i ? v : Math.max(v, eio(cl((t - a) / .55)) * (1 - eio(cl((t - b) / .45)))), 0);
    const mk = (i, t) => along(M[i], t);
    s.T = { outK, mk, tm, td };
    s.sfx.push({ n: 'pop', t: tm, g: .4 }, { n: 'wrong', t: w(8, 'nothing'), g: .35 }, ...OUT.map(o => ({ n: 'swish', t: o[1], g: .35 })), { n: 'ding', t: w(10, 'saves'), g: .4 }, { n: 'ding', t: w(11, 'saves'), g: .5 }, { n: 'slide', t: sp, g: .3 });
    const rest = { at: [0, 0, 0], az: 0, el: 1, fov: 34, h: 16 }; orbit(s, keys([0, 0, 0], 1, rest, 15.4), .05);
    const sg = signboard(s, 'IMC TRADING', 'Saving the strawberries #160', [0, 0, 0], 1);
    // the jam jar she's holding
    const man = s.P.w.root; man.add(G(C(.2, .2, .34, '#c22a3a', 0, 0, 0, 20), C(.215, .215, .09, '#f4e6c8', 0, .34, 0, 20), up(rect(.24, .15), '#fff4dc', 0, .17, .2, .02), up(circ(.045, 12), '#e0362c', 0, .17, .22, .02)).at(.3, .66, .42));
    const come = guest(s, 'w', { x: 330, y: 640, h: 215 });
    return t => { sg(t); dish.visible = t > td;
      HOME.forEach(([x, y], i) => { const b = B_[i], o = outK(i, t), v = mk(i, t), born = cl((t - 1.7 - i * .06) / .35);
        const px = lerp(x, DISH[0], o), py = lerp(y, DISH[1], o) + .5 * sin(PI * o) + (i === 0 || i === 3 || i === 5 || i === 8 ? hop(t, w(4, 'out') + [0, 3, 5, 8].indexOf(i) * .12, .4, .22) : 0);
        b.o.position.set(px, py + hop(t, w(2, '9') + i * .07, .35, .2), .5 * sin(PI * o)); b.o.scale.setScalar(Math.max(.01, born < 1 ? back(born) : 1) * BS * lerp(1, .9, o));
        b.rot.visible = v > .6; b.red.visible = v <= .6; b.fuzz.forEach((f, n) => { const q = cl(v * 1.6 - n * .12); f.visible = q > .01; f.scale.setScalar(Math.max(.01, q)); });
        let ring = false; const L = s.u;
        if (during(t, w(8, 'end', -.5), w(8, 'take'))) ring = i === 5 || i === 8;
        if (during(t, w(9, '1#1', -.2), L[9].s)) ring = i === 0 || i === 3;
        if (during(t, w(11, 'end', -.3), w(11, 'Take'))) ring = i === 0;
        if (during(t, w(13, 'this', -.2), s.gst)) ring = i === 0;
        rings[i].visible = ring; rings[i].position.set(x, y, -.3); rings[i].scale.setScalar(1 + .05 * sin(t * 7)); });
      link.forEach((o, n) => { const [a, b] = LINK[n]; o.visible = t > 2.2 && outK(a, t) < .08 && outK(b, t) < .08; });
      come(t); };
  },
  draw(k) {
    const { t, s, P, g } = k, T = s.T; if (t < 2.4) return; const L = s.u, W = (n, q, o = 0) => s.wt(n, q) + o;
    // only the bunch being talked about stays bright
    let lit = [1, 1, 1];
    if (during(t, W(6, 'biggest', -.15), L[6].s)) lit = [0, 0, 1];
    if (during(t, W(7, 'This#1', -.15), W(7, 'This#2', -.15))) lit = [1, 0, 0];
    if (during(t, W(7, 'This#2', -.15), W(7, 'And', -.1))) lit = [0, 1, 0];
    if (during(t, W(7, 'And', -.1), L[8].s)) lit = [0, 0, 1];
    if (during(t, L[8].s, L[9].s)) lit = [1, 1, 0];
    if (during(t, L[9].s, L[10].s)) lit = [0, 1, 0];
    if (during(t, L[10].s, L[11].s)) lit = [1, 0, 0];
    if (during(t, L[11].s, L[12].s)) lit = t < W(12, 'Go', -.1) ? [0, 0, 1] : [1, 0, 0];
    if (during(t, L[12].s, s.gst)) lit = [1, 0, 0];
    lit.forEach((on, r) => { if (on) return; const a = P([-2.75 + (r === 2 ? -.75 : r === 1 ? 1.05 : .1), BY[r] + .7, .2]), b = P([r === 1 ? 1.75 : r === 0 ? 2.65 : 3.55, BY[r] - .95, .2]); g.save(); g.globalAlpha *= .68; g.fillStyle = '#fff4dc'; g.beginPath(); g.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], 30); g.fill(); g.restore(); });
    // the number of each one, under it
    HOME.forEach(([x, y, r], i) => { const o = T.outK(i, t), gold = i === 0 && t > W(13, '0', -.1), p = P([lerp(x, DISH[0], o), lerp(y, DISH[1], o) - .72, .3]); k.disc(String(i), p[0], p[1], gold ? 38 : 29, gold ? 'g' : T.mk(i, t) > .6 ? '#5f6f62' : '#146f78', { k: cl((t - 2.5 - i * .05) / .3), tc: '#ffffff', a: lit[r] || o > .5 ? 1 : .35 }); });
    const out = [0, 3, 5].reduce((a, i) => Math.max(a, T.outK(i, t)), 0); if (t > T.td) k.tag('taken out', P([DISH[0] + .15, DISH[1] + 1.02, .3]), 'w', { z: 38 });
    // how many in each bunch
    if (during(t, L[6].s, L[7].s)) [[W(7, '3#2'), 0, '3'], [W(7, '2'), 1, '2'], [W(7, '4'), 2, '4']].forEach(([a, r, n]) => { const p = P([3.75, BY[r], .3]); k.disc(n, p[0], p[1], 46, 'n', { k: cl((t - a + .1) / .3), tc: '#ffffff' }); });
    if (during(t, W(7, '3#1', -.1), W(7, 'This#1'))) k.tag('3 bunches', P([2.9, .0, .3]), 'w', { z: 46 });
    // what each try saves
    const say = (a, b, x, y, str, c) => { if (during(t, a, b)) k.tag(str, P([x, y, .5]), c, { z: 48, k: cl((t - a) / .3) }); };
    say(W(8, 'nothing', -.1), L[8].s, 2.75, -.75, 'saves 0', 'r');
    say(W(9, '1#1'), L[9].s, 3, .2, '1 mouldy each', 'g');
    say(W(10, '1#1', -.1), W(10, 'saves', -.1), 2.75, 0, '1 mouldy', 'g'); say(W(10, 'saves', -.1), L[10].s, 2.75, 0, 'saves 1', 'n');
    say(W(11, '1', -.1), W(11, 'saves', -.1), 3.25, 1, '1 mouldy', 'g'); say(W(11, 'saves', -.1), L[11].s, 3.25, 1, 'saves 2', 'n');
    say(W(12, 'just', -.1), L[12].s, 3.2, 1, 'just 1', 'n');
    const tick = (i, a, b) => { if (!during(t, a, b)) return; const p = P([HOME[i][0] + .5, HOME[i][1] + .5, .5]); k.tick(p[0], p[1], 26, 'n', cl((t - a) / .3), 13); };
    tick(4, W(10, 'saves'), L[10].s); tick(1, W(11, 'saves'), L[11].s); tick(2, W(11, 'saves', .2), L[11].s);
    if (during(t, W(9, 'safe', -.1), L[9].s)) [1, 2, 4].forEach(i => tick(i, W(9, 'safe', -.1), L[9].s));
    if (during(t, W(8, 'nothing', -.1), L[8].s)) [6, 7].forEach(i => { const p = P([HOME[i][0] + .5, HOME[i][1] + .5, .5]); k.cross(p[0], p[1], 24, 'r', cl((t - W(8, 'nothing', -.1)) / .3), 11); });
    if (during(t, W(12, 'biggest#1', -.1), W(12, 'Go', -.1))) { const p = P([3.75, -2, .5]); k.cross(p[0], p[1], 36, 'r', cl((t - W(12, 'biggest#1')) / .3), 14); }
  },
});

// ------------------------------------------------------------------ 476 · two rows of floes. Top 1 3 5 4, bottom 1 2 3 7. Only the last pair swaps
const HT = [[1, 3, 5, 4], [1, 2, 3, 7]], WL = [.55, -2.2], FXX = [-2.7, -.9, .9, 2.7], UH = .235, U0 = .12;
const floe = h => { const H = U0 + h * UH, mk = (c, c2, c3) => G(up([[-.72, -.3], [.72, -.3], [.64, H - .1], [.42, H], [.12, H - .06], [-.2, H + .01], [-.5, H - .07], [-.66, H - .02]], c, 0, 0, 0, .2), up([[-.64, H - .09], [-.5, H - .07], [-.2, H + .01], [.12, H - .06], [.42, H], [.64, H - .1], [.34, H - .17], [.1, H - .12], [-.16, H - .2], [-.4, H - .15]], c2, 0, 0, .12, .02), up([[.28, -.3], [.72, -.3], [.64, H - .14], [.4, H - .2]], c3, 0, 0, .11, .02)); const lit = mk('#e8f8ff', '#ffffff', '#b4ddf5'), dim = mk('#6c93b3', '#80a3bf', '#5f86a8'), gold = mk('#ffe08a', '#fff3c4', '#f4c65a'); const o = G(lit, dim, gold); return { o, lit, dim, gold }; };
const penguin = () => {
  const jaw = G(up([[-.13, 0], [.13, 0], [0, -.12]], '#d9781c', 0, 0, 0, .08)).at(0, .93, .3);
  const o = G(up(soft([[-.85, -.22], [-.6, .02], [.55, .03], [.9, -.2], [.4, -.34], [-.4, -.36]], 5), '#d6f0fd', 0, 0, 0, .3), ...[-.6, .2, .7].map((x, i) => up(soft([[-.05, 0], [0, .14], [.05, 0], [0, -.07]], 4), '#7cc4ee', x, -.5 - i % 2 * .18, .1, .03)), up(soft([[-1.0, -.4], [0, -.33], [1.05, -.42], [0, -.56]], 5), '#4a9fd0', 0, 0, -.2, .05),
    up(soft([[-.46, .14], [-.5, .8], [-.34, 1.32], [0, 1.46], [.34, 1.32], [.5, .8], [.46, .14], [0, .02]], 6), '#232c44', 0, 0, .05, .16), up(soft([[-.3, .18], [-.33, .66], [0, .86], [.33, .66], [.3, .18], [0, .1]], 6), '#fff8ea', 0, 0, .18, .03),
    ...[-1, 1].map(q => G(up(circ(.13, 18), '#ffffff', 0, 0, 0, .03), up(circ(.065, 12), '#171a2b', -q * .02, -.01, .03, .02), up(circ(.022, 8), '#ffffff', -.03, .03, .05, .02)).at(q * .17, 1.13, .2)),
    up([[-.15, 0], [0, .09], [.15, 0]], '#f59a23', 0, .93, .3, .08), jaw, ...[-1, 1].map(q => up(soft([[q * .42, .82], [q * .76, .42], [q * .66, .36], [q * .44, .52]], 4), '#232c44', 0, 0, .1, .1)), ...[-1, 1].map(q => up(soft([[q * .06, .1], [q * .38, .02], [q * .08, -.04]], 4), '#f59a23', 0, 0, .24, .06)));
  o.jaw = jaw; return o; };
F.QQ476 = lesson({
  skin, n: 15, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: look([.5, .74, .9], [.82, .9, .94], { key: [1.06, 1.06, 1.06] }), post: paper, music: 'surf*.5', cy: [860, 940, 640], y0: 992, rowZ: 46, rowH: 60,
  cast: { y: ['s2 h:crop/black t:tee/white l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  facts: [['2@2', '2 rows of', '4', 'b'], ['3@up', 'each row', 'goes up →', 'g'], ['3@swap', 'swap', 'opposite pairs', 'b']],
  work: [['6@down', 'top: 1 3 5 4 goes {r|down}'], ['9@7', 'swap the last: 1 3 5 {g|7}'], ['10@1', 'bottom: 1 2 3 {g|4}'], ['12@0', '0 swaps: {r|no}']], answer: ['13@1', '1 swap'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.P.y.root.visible = false;
    s.add(up(rect(30, 44), '#3f74a3', 0, 0, -3, .05));
    const ridge = (y, a, p, c, z) => s.add(up([[-9, -14], ...N(37, i => [-9 + i * .5, y + a * sin(i * .55 + p) + a * .5 * sin(i * 1.3 + p)]), [9, -14]], c, 0, 0, z, .06));
    ridge(3.6, .25, 1, '#6d9dc4', -2.6); ridge(2.95, .2, 3, '#4c80ad', -2.3); ridge(-3.3, .14, 2, '#3f8fc0', -1);
    // a strip of sea for each row, in front of the floes' feet
    const sea = (y, z) => { const o = G(up([[-7, -.5], ...N(57, i => [-7 + i * .25, .035 * sin(i * 1.7)]), [7, -.5]], '#2f7fb8', 0, 0, 0, .06), up(rect(14, .05), '#8fd0ee', 0, -.14, .05, .02)).at(0, y, z); s.add(o); return o; };
    const seas = [sea(WL[0], .3), sea(WL[1], .3)];
    const FL = [0, 1].map(r => HT[r].map((h, c) => { const f = floe(h); s.add(f.o); return f; }));
    // ---- the swaps: [column, time it starts, time it goes back]
    const t3 = w(3, 'swap'), sw = [[1, t3, w(3, 'opposite', .55)], [3, w(9, 'swapping', .05), w(12, '0', -.25)], [3, w(13, '1', -.25), 999]];
    const swK = (c, t) => sw.reduce((v, [j, a, b]) => j !== c ? v : Math.max(v, eio(cl((t - a) / .65)) * (1 - eio(cl((t - b) / .55)))), 0);
    s.T = { swK };
    s.sfx.push(...sw.map(q => ({ n: 'splash', t: q[1] + .5, g: .3 })), { n: 'wrong', t: w(6, 'down'), g: .35 }, { n: 'ding', t: w(9, 'way'), g: .4 }, { n: 'ding', t: w(10, 'fine'), g: .4 });
    const rest = { at: [0, 0, 0], az: 0, el: 1, fov: 34, h: 16 }; orbit(s, keys([0, 0, 0], 1, rest, 15.4), .05);
    const sg = signboard(s, 'OLIVER WYMAN', 'Swapping the ice floes #476', [0, 0, 0], 1);
    const pg = penguin(); s.add(pg);
    const come = guest(s, 'y', { obj: pg, x: 320, y: 720, h: 250, unit: 1.4, up: .6, from: 'below' });
    return t => { sg(t); seas.forEach((o, i) => o.position.x = .12 * sin(t * .8 + i * 2));
      // which floes are lit: [row][column] 1 = bright, 2 = gold, 0 = dimmed
      let lit = [[1, 1, 1, 1], [1, 1, 1, 1]]; const L = s.u, only = F_ => lit = [0, 1].map(r => [0, 1, 2, 3].map(c => F_(r, c))), seq = (n, qs) => qs.filter(q => t >= w(n, q) - .08).length;
      if (during(t, L[5].s, L[6].s)) { const n = seq(6, ['1', '3', '5', '4']); if (n) only((r, c) => r ? 0 : c === n - 1 ? 2 : c < n ? 1 : 0); if (t > w(6, 'down', -.1)) only((r, c) => r ? 0 : c > 1 ? 2 : 1); }
      if (during(t, L[6].s, L[7].s)) { const n = seq(7, ['1', '2', '3', '7']); only((r, c) => !r ? 0 : c === n - 1 && t < w(7, 'already') ? 2 : 1); }
      if (during(t, L[7].s, L[8].s)) only((r, c) => !r && (c === 2 || c === 3) ? 2 : t > w(8, 'pairs', -.3) && c > 1 ? 1 : 0);
      if (during(t, L[8].s, L[9].s)) { const n = seq(9, ['1', '3#1', '5', '7#2']); only((r, c) => n ? (r ? 0 : c === n - 1 && t < w(9, 'goes') ? 2 : c < n ? 1 : 0) : c === 3 ? 1 : 0); }
      if (during(t, L[9].s, L[10].s)) { const n = seq(10, ['1', '2', '3', '4']); only((r, c) => !r ? 0 : c === n - 1 && t < w(10, "That's") ? 2 : 1); }
      if (during(t, L[10].s, L[11].s)) only((r, c) => t > w(11, 'every', -.1) && c === 3 ? 2 : 1);
      if (during(t, L[11].s, L[12].s)) only((r, c) => r ? 0 : t > w(12, 'top', -.1) && c > 1 ? 2 : 1);
      FL.forEach((row, r) => row.forEach((f, c) => { const k = swK(c, t), born = cl((t - 1.6 - c * .1 - r * .05) / .5); const y = lerp(WL[r], WL[1 - r], k), bow = (r ? 1 : -1) * .62 * sin(PI * k);
        f.o.position.set(FXX[c] + bow, y - 1.6 * (1 - eo(born)) + .025 * sin(t * 1.8 + c * 1.7 + r), k > .02 && k < .98 ? .65 : 0);
        const v = lit[k > .5 ? 1 - r : r][c]; f.lit.visible = v === 1; f.gold.visible = v === 2; f.dim.visible = v === 0; }));
      s.T.lit = lit; come(t); pg.jaw.position.y = .93 - .13 * mouth(s, 'y', t); s.P.y.root.visible = false; };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.4) return; const L = s.u, W = (n, q, o = 0) => s.wt(n, q) + o, lit = T.lit;
    const at = (r, c, dy) => { const q = T.swK(c, t), bow = (r ? 1 : -1) * .62 * sin(PI * q); return P([FXX[c] + bow, lerp(WL[r], WL[1 - r], q) + U0 + HT[r][c] * UH + dy, .8]); };
    const lv = (r, c) => lit[T.swK(c, t) > .5 ? 1 - r : r][c];
    // the heights, just above each floe
    HT.forEach((row, r) => row.forEach((h, c) => { const p = at(r, c, .34); k.disc(String(h), p[0], p[1], lv(r, c) === 2 ? 40 : 33, lv(r, c) === 2 ? 'g' : '#146f78', { k: cl((t - W(2, 'numbers', -.3) - c * .08) / .3), tc: '#ffffff', a: lv(r, c) ? 1 : .35 }); }));
    // which way is up
    const way = (r, a, col) => { const p = P([-3.1, WL[r] - .34, .8]), q = P([3.1, WL[r] - .34, .8]); k.arrow(p[0], p[1], q[0], q[1], col, 9, { k: a, h: 30 }); };
    const t3 = W(3, 'up', -.2); if (t > t3) [0, 1].forEach(r => way(r, cl((t - t3 - r * .2) / .6), '#ffffff'));
    const mark = (r, ok, a, b, x = 3.72) => { if (!during(t, a, b)) return; const p = P([x, WL[r] + .55, .8]); ok ? k.tick(p[0], p[1], 34, 'n', cl((t - a) / .3), 15) : k.cross(p[0], p[1], 32, 'r', cl((t - a) / .3), 14); };
    mark(0, false, W(6, 'down'), L[6].s); mark(1, true, W(7, 'fine', -.1), L[7].s);
    mark(0, true, W(9, 'way', -.1), L[9].s); mark(1, true, W(10, 'fine', -.1), L[10].s);
    mark(0, true, W(11, 'both#1', -.1), L[11].s); mark(1, true, W(11, 'both#1', .1), L[11].s);
    mark(0, false, W(12, 'wrong', -.1), L[12].s);
    mark(0, true, W(13, '1', .5), s.gst); mark(1, true, W(13, '1', .65), s.gst);
    // a two-headed arrow over a pair that can swap
    const pair = (c, a, b, col = 'g') => { if (!during(t, a, b)) return; const x = FXX[c] + .5, p = P([x, WL[0] + .12, .9]), q = P([x, WL[1] + U0 + HT[1][c] * UH + .05, .9]), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], g_ = cl((t - a) / .3); k.arrow(m[0], m[1], p[0], p[1], col, 11, { k: g_, h: 32 }); k.arrow(m[0], m[1], q[0], q[1], col, 11, { k: g_, h: 32 }); };
    pair(1, W(3, 'swap', -.2), W(3, 'swap', .1));
    pair(2, W(8, 'pairs', -.1), L[8].s); pair(3, W(8, 'pairs', .15), L[8].s);
    pair(3, W(9, 'swapping', -.3), W(9, 'swapping', .05)); pair(3, W(11, 'every', -.1), L[11].s);
    if (during(t, W(6, 'down', -.1), L[6].s)) { const a = at(0, 2, .82), b = at(0, 3, .82); k.arrow(a[0] + 20, a[1], b[0] - 10, b[1] + 6, 'r', 11, { k: cl((t - W(6, 'down', -.1)) / .3), h: 30 }); }
    if (during(t, W(12, '0', -.1), L[12].s)) k.tag('0 swaps', P([0, -.55, 1]), 'r', { z: 48 });
    if (t > W(13, '1', .5) && t < s.gst) k.tag('1 swap', P([0, -.55, 1]), 'n', { z: 54, k: cl((t - W(13, '1', .5)) / .3) });
  },
});

// ------------------------------------------------------------------ 225 · the lake. Rows 1 (back) to 5, columns 1 to 5
const HH = [[2, 6, 7, 5, 9], [5, 7, 6, 8, 3], [7, 2, 1, 1, 5], [9, 2, 6, 7, 4], [8, 8, 8, 5, 5]];
const LAKE = [[2, 1], [2, 2], [2, 3], [3, 1]], RIM = [[2, 0], [1, 1], [1, 2], [1, 3], [2, 4]], OTHER = [[3, 0], [3, 2], [3, 3], [4, 1]];
const SP = 1.24, LV = .18, CX = c => (c - 2) * SP, CZ = r => (r - 2) * SP, isIn = (L, r, c) => L.findIndex(q => q[0] === r && q[1] === c);
F.QQ225 = lesson({
  skin, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.44, .54, .7], [.66, .72, .8], { key: [1.06, 1.06, 1.08] }), post: paper, music: 'doc*.6', cy: [840, 930, 660], y0: 992, rowZ: 46, rowH: 60,
  cast: { t: ['s2 h:side/grey t:robe/blue l:navy f:brown nomark beard:grey', 0, 0, 0, { to: 'cam', arm: 'shrug' }] }, acts: { 14: 't:worry+shrug' },
  facts: [['2@rains', 'it keeps', 'raining', 'b'], ['3@diagonally', 'no', 'diagonal leaks', 'r'], ['3@deep', '1 deep', '= 1']],
  work: [['6@joined', 'the dip: 2, 1, 1, 2'], ['8@5', 'lowest gap: {g|5}'], ['10@5', 'water stops at {b|5}'], ['12@14', '3 + 4 + 4 + 3 = 14']], answer: ['13@14', '14'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(lie([[-12, -14], [12, -14], [12, 14], [-12, 14]], '#7f9a78', 0, -.3, 0), lie(soft([[-3.4, -3.4], [0, -3.5], [3.4, -3.4], [3.5, 0], [3.4, 3.4], [0, 3.5], [-3.4, 3.4], [-3.5, 0]], 6), '#6b5236', 0, -.14, 0, .14));
    // the hills: a block of cut paper for each square, in three lights
    const col = h => mixc(mixc('#f1d58c', '#8cbc52', cl((h - 1) / 4)), '#3f7a4a', cl((h - 5) / 4));
    const block = (c, H) => G(B(1.16, H, 1.16, mixc(c, '#3a2a1a', .28), 0, 0, 0), B(1.16, .06, 1.16, c, 0, H, 0), B(1.0, .02, 1.0, mixc(c, '#ffffff', .16), 0, H + .055, 0));
    const T = HH.map((row, r) => row.map((h, c) => { const H = h * LV, lit = block(col(h), H), dim = block(mixc(col(h), '#8d9cab', .72), H), gold = block('#ffca3a', H), o = G(lit, dim, gold).at(CX(c), 0, CZ(r)); s.add(o); return { o, lit, dim, gold }; }));
    // the water in the four low squares: it grows from the ground of the square up to the level
    const water = LAKE.map(([r, c]) => { const body = B(1.2, 1, 1.2, '#2f86c8', 0, 0, 0), top = B(1.2, .03, 1.2, '#63b6e8', 0, 0, 0), glint = B(.34, .02, .07, '#cdeeff', 0, 0, 0), o = G(body, top, glint).at(CX(c), 0, CZ(r)); s.add(o); return { body, top, glint, o, r, c, h: HH[r][c] }; });
    // and what runs out through the 5
    const film = B(1.2, .04, .66, '#63b6e8', CX(4), 5 * LV + .08, CZ(2)), fall = B(.1, 5 * LV + .1, .66, '#4aa6e0', CX(4) + .66, -.05, CZ(2)), pool = lie(soft([[-.3, -.5], [.35, -.8], [.75, -.1], [.55, .7], [-.3, .45]], 5), '#4aa6e0', CX(4) + 1.0, -.04, CZ(2), .03); s.add(film, fall, pool);
    const bridge = B(.1, .04, .66, '#63b6e8', CX(3) + .62, 5 * LV + .04, CZ(2)); s.add(bridge);
    // rain
    const R = rng('rain225'), drops = N(70, () => { const o = B(.035, .34, .035, '#dff2ff', 0, 0, 0), q = { o, x: (R() - .5) * 9.5, z: (R() - .5) * 9, p: R(), v: 5 + R() * 2 }; s.add(o); return q; });
    const tr = w(2, 'rains', -.2), tfill = w(9, 'water', -.1), tfive = w(9, '5#1', .2), tpour = w(9, 'pours', -.1);
    const level = t => along([[0, 0], [tfill, 5, Math.max(.8, tfive - tfill)]], t);
    s.T = { level, tpour };
    s.sfx.push({ n: 'splash', t: tr, g: .25 }, { n: 'whoosh', t: tfill, g: .35 }, { n: 'splash', t: tpour, g: .5 }, { n: 'ding', t: w(8, '5'), g: .5 }, { n: 'ding', t: w(12, '14'), g: .5 });
    const rest = { at: [0, .5, 0], az: 0, el: 70, fov: 34, h: 16.2 }; orbit(s, keys([0, .5, 0], 70, rest, 15.6), .06);
    const sg = signboard(s, 'CITADEL SECURITIES', 'How big is the lake #225', [0, .5, 0], 70);
    const come = guest(s, 't', { x: 340, y: 680, h: 215 });
    return t => { sg(t); const L = s.u;
      // 0 dimmed, 1 bright, 2 gold
      let f = () => 1;
      if (during(t, L[5].s, L[6].s)) { const n = ['2#1', '1#1', '1#2', '2#2'].filter(q => t >= w(6, q) - .08).length, all = t > w(6, '4', -.1); f = (r, c) => { const i = isIn(LAKE, r, c); return i < 0 ? (all ? 0 : 1) : n && i === n - 1 ? 2 : 1; }; }
      if (during(t, L[6].s, L[7].s)) { const gap = t > w(7, 'lowest', -.2), tall = during(t, w(7, 'tall', -.3), w(7, 'All', -.1)); f = (r, c) => isIn(LAKE, r, c) >= 0 ? 1 : tall ? (HH[r][c] >= 8 ? 1 : 0) : gap ? (isIn(RIM, r, c) >= 0 || isIn(OTHER, r, c) >= 0 ? 1 : 0) : 0; }
      if (during(t, L[7].s, L[8].s)) { const q = [w(8, '7#1'), w(8, '7#2'), w(8, '6'), w(8, '8'), w(8, '5')], n = q.filter(x => t >= x - .08).length; f = (r, c) => { if (isIn(LAKE, r, c) >= 0) return 1; const i = isIn(RIM, r, c); if (i >= 0) return n && i === n - 1 ? 2 : 1; return isIn(OTHER, r, c) >= 0 ? 1 : 0; }; }
      if (during(t, L[8].s, L[9].s)) f = (r, c) => isIn(LAKE, r, c) >= 0 ? 1 : r === 2 && c === 4 ? 2 : 0;
      if (during(t, L[9].s, L[12].s)) f = () => 0;
      if (during(t, L[12].s, s.gst)) f = (r, c) => r === 2 && c === 4 ? 2 : 0;
      T.forEach((row, r) => row.forEach((q, c) => { const v = f(r, c), born = cl((t - 1.55 - (r + c) * .06) / .45); q.lit.visible = v === 1; q.dim.visible = v === 0; q.gold.visible = v === 2; q.o.scale.y = Math.max(.02, eo(born)); }));
      const lv = level(t);
      water.forEach((q, i) => { const d = Math.max(0, lv - q.h); q.o.visible = d > .02; q.body.scale.y = Math.max(.001, d * LV); q.body.position.y = q.h * LV + .08 + d * LV / 2; const y = (q.h + d) * LV + .09; q.top.position.y = y; q.glint.position.set(.2 * sin(t * 1.3 + i * 2), y + .03, -.28); });
      const out = eio((t - tpour) / .8); film.visible = bridge.visible = out > 0; film.scale.x = Math.max(.01, out); film.position.x = CX(4) - .6 * (1 - out); fall.visible = pool.visible = out > .6; pool.scale.setScalar(Math.max(.01, eo(cl((t - tpour - .5) / 1.2))));
      const rain = t > tr && (t < L[5].s || t >= s.gst);
      drops.forEach(q => { q.o.visible = rain; const k = (q.p + t * q.v / 7) % 1; q.o.position.set(q.x - k * .4, 7 * (1 - k), q.z); });
      come(t); };
  },
  draw(k) {
    const { t, s, P, g } = k, T = s.T; if (t < 2.4) return; const L = s.u, W = (n, q, o = 0) => s.wt(n, q) + o, lv = T.level(t);
    const top = (r, c, dy = 0) => { const i = isIn(LAKE, r, c), h = i >= 0 ? Math.max(HH[r][c], lv) : HH[r][c]; return P([CX(c), h * LV + .1 + dy, CZ(r)]); };
    // the height of each square
    HH.forEach((row, r) => row.forEach((h, c) => { const lake = isIn(LAKE, r, c) >= 0, rim = isIn(RIM, r, c); let a = 1, big = false;
      if (during(t, L[5].s, L[6].s) && t > W(6, '4', -.1)) a = lake ? 1 : .4;
      if (during(t, L[5].s, L[6].s) && lake) { const n = ['2#1', '1#1', '1#2', '2#2'].filter(q => t >= W(6, q) - .08).length; big = n && isIn(LAKE, r, c) === n - 1; }
      if (during(t, L[6].s, L[7].s)) a = lake || (t > W(7, 'lowest', -.2) && (rim >= 0 || isIn(OTHER, r, c) >= 0)) || (during(t, W(7, 'tall', -.3), W(7, 'All', -.1)) && h >= 8) ? 1 : .35;
      if (during(t, L[7].s, L[8].s)) { a = lake || rim >= 0 || isIn(OTHER, r, c) >= 0 ? 1 : .35; const q = [W(8, '7#1'), W(8, '7#2'), W(8, '6'), W(8, '8'), W(8, '5')], n = q.filter(x => t >= x - .08).length; big = n && rim === n - 1; }
      if (during(t, L[8].s, L[12].s)) a = lake || (r === 2 && c === 4 && t < L[9].s) ? 1 : .3;
      if (during(t, L[12].s, s.gst)) a = r === 2 && c === 4 ? 1 : .3;
      if (during(t, L[8].s, L[9].s) && r === 2 && c === 4) big = true;
      if (lake && lv > h + .3) return; // under water: the number is shown by what's asked for next
      const p = top(r, c); k.disc(String(h), p[0], p[1], big ? 46 : 34, big ? 'g' : lake && t > L[5].s ? '#146f78' : '#3a2216', { k: cl((t - 2.5 - (r + c) * .05) / .3), tc: '#ffffff', a }); }));
    // up, down or sideways, never diagonally
    if (during(t, W(3, 'spills', -.2), L[3].s)) { const o = P([CX(1), 7 * LV + .2, CZ(1)]); const ar = (dx, dz, at, c) => { const q = cl((t - at) / .25); if (q <= 0) return; const p = P([CX(1) + dx * 1.05, 7 * LV + .2, CZ(1) + dz * 1.05]); k.arrow(lerp(o[0], p[0], .4), lerp(o[1], p[1], .4), p[0], p[1], c, 15, { k: q, h: 36 }); return p; };
      [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([x, z], i) => ar(x, z, W(3, 'spills', i * .08), '#1e6fd0')); const p = ar(1, -1, W(3, 'diagonally', -.3), 'r'); if (p) k.cross(p[0], p[1], 34, 'r', cl((t - W(3, 'diagonally')) / .3), 14); }
    if (during(t, W(3, 'fills', -.2), W(3, 'spills', -.2))) k.tag('water fills dips', P([0, 2.2, 0]), 'b', { z: 50 });
    // the walk round the edge
    if (during(t, L[7].s, L[8].s)) { const q = [W(8, '7#1'), W(8, '7#2'), W(8, '6'), W(8, '8'), W(8, '5')], pts = RIM.map(([r, c]) => [CX(c), HH[r][c] * LV + .15, CZ(r)]); const n = q.filter(x => t >= x - .08).length; if (n > 1) k.path(pts.slice(0, n), '#e8603c', 9, { k: 1 }); }
    if (during(t, L[7].s, L[8].s) && t > W(8, '5', -.1)) { const p = top(2, 4); k.tag('lowest', [p[0] - 8, p[1] + 88], 'g', { z: 42, k: cl((t - W(8, '5')) / .3) }); }
    if (during(t, T.tpour + .3, L[9].s)) { const p = P([CX(4), 5 * LV, CZ(2)]); k.tag('spills out', [p[0] - 10, p[1] + 90], 'b', { z: 46, k: cl((t - T.tpour - .3) / .3) }); }
    // the level of the water
    if (during(t, W(9, 'top', -.1), L[10].s)) k.tag(t < L[9].s ? 'top of the lake: 5' : '5 all the way across', P([CX(2), 5 * LV + .2, CZ(1)]), 'b', { z: 48, k: cl((t - W(9, 'top', -.1)) / .3) });
    if (during(t, L[9].s, L[10].s)) LAKE.forEach(([r, c], i) => { const p = top(r, c); k.disc('5', p[0], p[1], 36, 'b', { k: cl((t - W(10, '5', -.3) - i * .1) / .3), tc: '#ffffff' }); });
    // the four squares cut open from the side: ground, water up to 5, and how deep it is
    if (during(t, L[10].s, s.gst)) { const q = cl((t - L[10].s) / .35), x0 = 190, dx = 150, bw = 116, base = 556, u = 40; g.save(); g.globalAlpha *= q; k.S.panel(g, 130, 292, 820, 300, 'board');
      const DEEP = [3, 4, 4, 3], saw = ['2#1', '1#1'], two = W(11, '3', -.15), one = W(11, '4', -.15);
      DEEP.forEach((d, i) => { const h = 5 - d, x = x0 + i * dx, seen = t > (h === 2 ? two : one), said = t > W(12, ['3#1', '4#1', '4#2', '3#2'][i], -.1); g.fillStyle = '#b8863f'; g.fillRect(x, base - h * u, bw, h * u); g.fillStyle = '#2f86c8'; g.fillRect(x, base - 5 * u, bw, d * u); g.strokeStyle = '#8fd0ee'; g.lineWidth = 4; for (let j = 1; j < d; j++) { g.beginPath(); g.moveTo(x, base - h * u - j * u); g.lineTo(x + bw, base - h * u - j * u); g.stroke(); }
        k.disc(String(h), x + bw / 2, base - h * u / 2, Math.min(26, h * u / 2 - 1), '#7a5626', { tc: '#ffffff' }); if (seen) k.disc(String(d), x + bw / 2, base - h * u - d * u / 2, said ? 42 : 34, said ? 'g' : '#146f78', { k: cl((t - (h === 2 ? two : one)) / .3), tc: '#ffffff' }); });
      k.seg(x0 - 16, base - 5 * u, x0 + 3 * dx + bw + 16, base - 5 * u, '#ffffff', 6); k.tag('5', [x0 - 36, base - 5 * u], 'b', { z: 40 });
      if (t > W(12, '14', -.1)) k.tag('= 14', [868, 450], 'g', { z: 64, k: cl((t - W(12, '14', -.1)) / .3) }); g.restore(); }
  },
});

export default F;
