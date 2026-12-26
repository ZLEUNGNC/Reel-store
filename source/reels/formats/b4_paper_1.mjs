// Paper, batch 4: a thawing lake, a tree garden, a wreath of lights and a pantomime stage (filter: paper). Runs on core/lesson.mjs
import { G, B, R, C, S, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, THREE } from '../../core/base2.mjs'; import { mat } from '../../core/gfx.mjs'; import { lesson, orbit, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
const INK = '#3a2216', COR = '#e8603c';
const look = (bgt, bgb, o = {}) => ({ sun: [-.55, 1, .55], key: [1.26, 1.2, 1.08], sky: [.6, .6, .64], ground: [.44, .4, .36], bgt, bgb, bloom: 0, vig: 0, ao: .7, aor: .18, sat: 1.1, ...o });
const FIN = { ...SK.paper.fin, back: (g, a) => { g.save(); g.translate(0, (1 - a) * 1920); g.drawImage(sky(), -60, -60); cut(g, hill(300, 26, .006, 1), '#fff4dc', { sh: 30 }); g.drawImage(grain(), 0, 0); g.restore(); } }; const skin = { ...SK.paper, fin: FIN }; const F = {};
const soft = (P, n = 6) => P.flatMap((p1, i) => { const p0 = P[(i + P.length - 1) % P.length], p2 = P[(i + 1) % P.length], p3 = P[(i + 2) % P.length]; return N(n, j => { const t = j / n, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3); return [f(0), f(1)]; }); });
const circ = (r, n = 30, w = 0, sd = 0) => N(n, i => { const a = i / n * TAU, q = r * (1 + w * sin(a * 7 + sd)); return [q * cos(a), q * sin(a)]; });
// an upright piece of paper (facing +z) and a flat one lying on the ground
const up = (pts, c, x = 0, y = 0, z = 0, d = .05) => poly(pts, d, c, x, y, z);
const lie = (pts, c, x, y, z, d = .05) => G(poly(pts, d, c).rx(-PI / 2)).at(x, y, z);
const disc = (r, c, x, y, z, d = .05) => C(r, r, d, c, x, y, z, 30);
const show = (o, v) => { o.visible = v; return o; };
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .66, ly: .4 }); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const firstKeys = (at, el, rest, wide) => [[{ t: 0 }, { at, az: 0, el, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { ...rest, h: wide }, 1.7], [4, { ...rest, h: wide * 1.04 }, 1], ['6+-.8', rest, 1.1]];
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));

// ------------------------------------------------------------------ 28 · melting lake. M = [row, col] in the order they melt, row 1 at the top
const MELT = [[3, 2], [3, 1], [1, 1], [3, 3], [2, 1], [2, 4], [3, 4], [2, 2], [4, 3], [1, 3], [4, 2], [1, 4]];
const DAY = (r, c) => MELT.findIndex(m => m[0] === r && m[1] === c) + 1;   // 0 = never
F.QQ28 = lesson({
  skin, n: 13, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.45, .56, .76], [.66, .74, .9], { key: [1.08, 1.08, 1.14] }), post: paper, music: 'quirky*.6', cy: [830, 1000, 668], y0: 992, rowZ: 46, rowH: 60,
  cast: { w: ['s2 h:crop/brown t:puffer/red l:navy f:brown nomark hat:beanie/yellow', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 1: 'w:neutral+rest', 3: 'w:think+chin', 6: 'w:worry+chin', 10: 'w:shock+headhold', 11: 'w:happy+cheer', 12: 'w:smug+point' },
  facts: [['2@melts', '', '1 square a day', 'b'], ['3@top', 'walk', 'top → bottom'], ['3@diagonally', 'no', 'diagonals', 'r']],
  work: [['7@Start', 'start at the end, go backwards'], ['8@back', 'each square joins the ice beside it'], ['10@6', 'putting back {g|6} gets you across'], ['10@melts', 'so when 6 melts, {r|you\'re stuck}']], answer: ['11@5', 'last day: 5'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, W = 1.4, X = c => (c - 2.5) * W, Z = r => (r - 2.5) * W;
    // snow round the water
    const bank = (z0, z1, c, y) => lie([[-7, -z1], [7, -z1], [7, -z0], [-7, -z0]], c, 0, y, 0, .08);
    s.add(lie([[-9, -13], [9, -13], [9, 13], [-9, 13]], '#1f6f9a', 0, -.5, 0), lie([[-3.1, -3.1], [3.1, -3.1], [3.1, 3.1], [-3.1, 3.1]], '#2a85b3', 0, -.42, 0));
    s.add(bank(-11, -2.92, '#eef6ff', -.1), bank(2.92, 11, '#eef6ff', -.1), ...[-1, 1].map(q => lie([[q * 2.92, -2.92], [q * 8, -2.92], [q * 8, 2.92], [q * 2.92, 2.92]], '#c3d6ee', 0, -.1, 0, .08)), ...[-1, 1].map(q => lie([[q * 3.05, -6], [q * 3.55, -6], [q * 3.55, 6], [q * 3.05, 6]], '#d8b98a', 0, -.01, 0, .03)), lie([[-3.55, 3.05], [3.55, 3.05], [3.55, 3.55], [-3.55, 3.55]], '#d8b98a', 0, -.008, 0, .03), lie([[-3.55, -3.55], [3.55, -3.55], [3.55, -3.05], [-3.55, -3.05]], '#d8b98a', 0, -.006, 0, .03));
    const pine = (x, z, k) => { const o = G(B(.14, .3, .1, '#7a4a2a'), ...[0, 1, 2].map(i => up([[-.55 + i * .11, 0], [.55 - i * .11, 0], [0, .62]], i % 2 ? '#2f7a5c' : '#246048', 0, .25 + i * .34, .04 * i)), up([[-.12, 0], [.12, 0], [0, .16]], '#ffffff', 0, 1.39, .12)).at(x, 0, z); o.scale.setScalar(k); o.rotation.x = -.45; return o; };
    for (const [x, z, k] of [[-4.3, -3.4, 1.1], [-3.9, -4.8, 1.3], [-2.4, -5.2, 1], [2.2, -5.0, 1.2], [4.1, -4.3, 1.35], [4.4, -2.0, 1], [-4.4, .2, .9], [4.5, 1.8, 1.1], [-4.1, 3.6, 1.2], [4.0, 4.7, 1], [-2.6, 5.4, 1.1], [1.6, 5.8, .9]]) s.add(pine(x, z, k));
    // sixteen squares of ice, and the joins between neighbours
    const tile = []; for (let r = 1; r <= 4; r++) for (let c = 1; c <= 4; c++) { const d = DAY(r, c); const mk = col => R(1.24, .22, 1.24, col, 0, -.11, 0, .09); const o = G(), white = mk(d ? '#e4f4ff' : '#bfe4fb'), blue = mk('#8fd0f7'), green = mk('#a9e59a'), gold = mk('#ffd45c'); o.add(white, blue, green, gold, lie([[-.5, .3], [-.3, .5], [-.2, .42], [-.42, .2]], '#ffffff', 0, .12, 0, .012)); o.position.set(X(c), 0, Z(r)); s.add(o); tile.push({ r, c, d, o, m: { white, blue, green, gold } }); }
    const link = []; for (const a of tile) for (const b of tile) if (b.r - a.r + b.c - a.c === 1 && b.r >= a.r && b.c >= a.c) { const h = a.r === b.r, o = B(h ? .34 : .5, .1, h ? .5 : .34, '#5aa9d6', (X(a.c) + X(b.c)) / 2, -.04, (Z(a.r) + Z(b.r)) / 2); s.add(o); link.push({ a: tile.indexOf(a), b: tile.indexOf(b), o }); }
    // ---- when each square is under water. A list of [time, 1 = sinks / 0 = comes back]
    const ev = N(13, () => []); const sink = (d, t) => ev[d].push([t, 1]), rise = (d, t) => ev[d].push([t, 0]);
    const t2 = w(2, 'day') - .1; [1, 2, 3].forEach((d, i) => { sink(d, t2 + i * .75); }); const b2 = w(3, 'You') - .5; [1, 2, 3].forEach(d => rise(d, b2 + d * .08));
    const c0 = w(6, 'check'), cs = (w(6, 'backwards') - .9 - c0) / 4; [1, 2, 3, 4].forEach((d, i) => sink(d, c0 + i * cs));
    const e0 = w(7, 'Start'), es = (w(7, 'melted', .2) - e0) / 8; for (let d = 5; d <= 12; d++) sink(d, e0 + (d - 5) * es);
    const back_ = { 12: w(7, 'put'), 11: w(8, 'back'), 10: w(8, 'joins'), 9: w(9, 'going'), 8: w(9, 'until'), 7: w(9, 'touches'), 6: w(10, 'back') }; for (const d in back_) rise(+d, back_[d]);
    const tm = w(10, 'melts'), ta = w(11, '5', -.3); sink(6, tm); rise(6, ta);
    // at the answer the lake is as it is on day 5: the first five under water
    ev.forEach(L => L.sort((a, b) => a[0] - b[0])); const down = (d, t) => { let q = 0, at = -9; for (const [a, v] of ev[d]) if (t >= a) { q = v; at = a; } const k = cl((t - at) / .38); return q ? eo(k) : 1 - eo(k); };
    const phase = t => t > w(7, 'put') - .1; s.L = { down, tile, X, Z, ta, tm, c0, t2, e0, back_ };
    for (const d in back_) s.sfx.push({ n: 'pop', t: back_[d], g: .5 }); s.sfx.push(...[0, 1, 2].map(i => ({ n: 'splash', t: t2 + i * .75, g: .3 })), ...[0, 1, 2, 3].map(i => ({ n: 'splash', t: c0 + i * cs, g: .2 })), { n: 'splash', t: e0, g: .5 }, { n: 'splash', t: tm, g: .5 }, { n: 'ding', t: back_[6] + .4, g: .5 }, { n: 'wrong', t: w(10, 'stuck'), g: .4 });
    const rest = { at: [0, 0, 0], az: 0, el: 62, fov: 34, h: 15.6 }; orbit(s, firstKeys([0, .2, -1.2], 62, rest, 14.6), .12);
    const sg = signboard(s, 'DEUTSCHE BANK', 'Melting lake #28', [0, .2, -1.2], 62);
    const man = s.P.w.root; const come = guest(s, 'w', { x: 270, y: 590, h: 185, sfx: 'swish' });
    // footprints all the way round the lake
    const loop = [[3.3, -3.3], [3.3, 3.3], [-3.3, 3.3], [-3.3, -3.3], [3.3, -3.3]], steps = N(48, i => { const a = Math.floor(i / 12), f = (i % 12) / 12, p = loop[a], q = loop[a + 1], h = q[1] === p[1]; const o = lie(circ(.13, 14).map(([x, y]) => [x * (h ? 1.4 : 1), y * (h ? 1 : 1.4)]), '#d4431f', lerp(p[0], q[0], f) + (h ? 0 : i % 2 ? .1 : -.1), .03, lerp(p[1], q[1], f) + (h ? i % 2 ? .1 : -.1 : 0), .04); s.add(o); return o; });
    // the walker: stands on the top bank, then walks across on day 5
    const PATH = [[0, -3.5, X(4)], [0, Z(1), X(4)], [0, Z(2), X(4)], [0, Z(3), X(4)], [0, Z(4), X(4)], [0, 3.35, X(4)]].map(p => [p[2], p[1]]); const g0 = w(11, '5', -.35), g1 = s.u[11].s - .5;
    return t => { sg(t); steps.forEach((o, i) => { o.visible = t > s.u[11].s + i * .035; });
      const gone = tile.map(q => q.d ? down(q.d, t) : 0), ice = gone.map(v => v < .5);
      // which pieces touch the top (blue), the bottom (green) or both (gold)
      const root = N(16, i => i), find = i => root[i] === i ? i : root[i] = find(root[i]); link.forEach(l => { if (ice[l.a] && ice[l.b]) root[find(l.a)] = find(l.b); }); const top = new Set(), bot = new Set(); tile.forEach((q, i) => { if (ice[i] && q.r === 1) top.add(find(i)); if (ice[i] && q.r === 4) bot.add(find(i)); });
      const col = i => !phase(t) || !ice[i] ? 'white' : top.has(find(i)) && bot.has(find(i)) ? 'gold' : top.has(find(i)) ? 'blue' : bot.has(find(i)) ? 'green' : 'white';
      tile.forEach((q, i) => { const v = gone[i], c = col(i); for (const k in q.m) q.m[k].visible = k === c; const born = q.d && back_[q.d] ? hop(t, back_[q.d], .4, .35) : 0; q.o.position.y = -.75 * v + born + .012 * sin(t * 2 + i); q.o.scale.setScalar(1 - .25 * v); q.o.visible = v < .97; q.o.rotation.z = .25 * v * (i % 2 ? 1 : -1); });
      link.forEach(l => { l.o.visible = phase(t) && ice[l.a] && ice[l.b]; });
      come(t); if (t < s.gst) { man.visible = true; const k = cl((t - g0) / (g1 - g0)) * (PATH.length - 1), i = Math.min(PATH.length - 2, Math.floor(k)), f = k - i, x = lerp(PATH[i][0], PATH[i + 1][0], f), z = lerp(PATH[i][1], PATH[i + 1][1], f); const before = t < g0 - .15; man.position.set(before ? X(2.5) : x, .1 + (k > 0 && k < PATH.length - 1 ? .12 * abs(sin(k * PI * 2)) : 0), before ? -3.35 : z); man.rotation.set(-.45, 0, 0); man.scale.setScalar(.6 * cl((t - 1.7) / .3) + .001); } };
  },
  draw(k) {
    const { t, s, P } = k, L = s.L, { X, Z, down, tile } = L; if (t < 2.3) return; const q = cl((t - 2.3) / .4);
    // the day each square melts
    for (const c of tile) { if (!c.d) continue; const v = down(c.d, t), p = P([X(c.c), .12 - .5 * v, Z(c.r)]); k.disc(String(c.d), p[0], p[1], 40, v > .5 ? '#3d7fa6' : '#146f78', { k: q, tc: '#ffffff', a: v > .5 ? .6 : 1 }); }
    // which day it is
    const word = d => { const p = P([0, 0, -3.35]); k.tag(d, p, 'w', { z: 58 }); };
    if (t > L.t2 && t < s.u[2].s + .3) word(`day ${[1, 2, 3].filter(d => down(d, t) > .2).length || 1}`);
    else if (t > L.c0 && t < L.e0 - .1) word(`day ${Math.max(1, [1, 2, 3, 4].filter(d => down(d, t) > .2).length)}`);
    else if (t > L.e0 && t < L.back_[12]) word('day 12');
    else if (t > L.back_[12] && t < L.tm) { const d = Math.min(...Object.keys(L.back_).map(Number).filter(d => t >= L.back_[d])); word(`put back ${d}`); }
    else if (t >= L.tm && t < L.ta) word('day 6'); else if (t >= L.ta) word('day 5');
    // up, down or sideways, never diagonally
    if (t > s.wt(3, 'up') - .15 && t < s.u[3].s) { const c = [X(2.5), .3, Z(2.5)], o = P(c); const ar = (dx, dz, at, col) => { const g = cl((t - at) / .25); if (g <= 0) return; const p = P([c[0] + dx * 1.5, .3, c[2] + dz * 1.5]); k.arrow(o[0], o[1], p[0], p[1], col, 16, { k: g, h: 42 }); return p; }; ar(0, -1, s.wt(3, 'up'), 'g'); ar(0, 1, s.wt(3, 'down'), 'g'); ar(-1, 0, s.wt(3, 'sideways'), 'g'); ar(1, 0, s.wt(3, 'sideways'), 'g'); const p = ar(1, -1, s.wt(3, 'not'), 'r'); if (p) k.cross((o[0] + p[0]) / 2, (o[1] + p[1]) / 2, 40, 'r', cl((t - s.wt(3, 'diagonally')) / .3), 16); }
    // the way across
    const way = [[0, -2.85], [0, Z(1)], [0, Z(2)], [0, Z(3)], [0, Z(4)], [0, 2.85]].map(p => [X(4), .2, p[1]]);
    if (t > L.back_[6] + .25 && t < L.tm) k.path(way, 'r', 14, { k: cl((t - L.back_[6] - .25) / .6) });
    if (t >= L.tm && t < L.ta) { const p = P([X(4), .2, Z(2)]); k.cross(p[0], p[1], 62, 'r', cl((t - L.tm - .1) / .3), 18); }
    if (t >= L.ta) k.path(way, 'g', 14, { k: cl((t - L.ta - .2) / .6), dash: [26, 20] });
  },
});

// ------------------------------------------------------------------ 161 · nine trees, ten rows. Grid 0..4 both ways
F.QQ161 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: look([.98, .86, .66], [.8, .9, .66]), post: paper, music: 'folk*.6', cy: [830, 950, 690], y0: 992, rowZ: 46, rowH: 60,
  cast: { t: ['s4 h:side/grey t:apron/green l:brown f:brown nomark hat:bucket/yellow beard:grey', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 12: 't:worry+hold' },
  facts: [['2@9', '', '9 trees'], ['2@3', 'rows of', '3', 'g'], ['3@more', '', 'trees can be shared', 'n']],
  work: [['6@8', 'square: 3 + 3 + 2 = ', '6@8', '{g|8}'], ['8@lose', 'lose the side rows: {r|−2}'], ['9@4', 'new slanted rows: {n|+4}'], ['10@8', '8 − 2 + 4 = 10']], answer: ['11@10', '10 rows'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = 1.3, P3 = ([x, y]) => [(x - 2) * U, (y - 2) * U];
    s.add(lie([[-9, -13], [9, -13], [9, 13], [-9, 13]], '#8fc45a', 0, -.3, 0), lie(soft([[-3.75, -3.75], [0, -3.95], [3.75, -3.75], [3.95, 0], [3.75, 3.75], [0, 3.95], [-3.75, 3.75], [-3.95, 0]]), '#e8cf9a', 0, -.18, 0), lie(soft([[-3.45, -3.45], [0, -3.55], [3.45, -3.45], [3.55, 0], [3.45, 3.45], [0, 3.55], [-3.45, 3.45], [-3.55, 0]]), '#a9683c', 0, -.1, 0));
    const r = rng('g161'); for (let i = 0; i < 70; i++) { const a = r() * TAU, d = 4.4 + r() * 2.4, x = d * cos(a) * .85, z = d * sin(a) * 1.15, c = ['#ffffff', '#ffd23c', '#f58fb4', '#e8603c'][i % 4]; s.add(lie(circ(.13, 14, .3, i), c, x, -.14, z, .05), disc(.045, '#ffb020', x, -.1, z, .03)); }
    for (let i = -9; i <= 9; i++) s.add(G(up([[-.14, 0], [.14, 0], [.14, .7], [0, .88], [-.14, .7]], '#fff4dc')).at(i * .42, -.15, -5.3));
    s.add(B(8.4, .1, .05, '#e3d3ad', 0, .25, -5.33));
    // a tree: a round cut-out on a short trunk, leaning back towards the camera
    const tree = (c, fruit) => { const o = G(), lean = G(B(.13, .42, .08, '#6b3f22'), up(circ(.43, 36, .07), shade(c, .8), 0, .72, -.03), up(circ(.37, 36, .07, 2), c, -.02, .74, .04), up(circ(.19, 24, .1, 1), shade(c, 1.18), -.1, .84, .1), ...fruit.map(([x, y]) => up(circ(.065, 14), '#e8442c', x, y, .15))); lean.rotation.x = -.62; o.add(lie(circ(.36, 24, .05), '#7a4526', 0, -.05, 0, .03), lean); o.lean = lean; o.ring = lie(circ(.56, 34), '#ffe14d', 0, -.02, 0, .03); o.add(o.ring); s.add(o); return o; };
    const greens = ['#3f9a46', '#58ad3e', '#2f8a55']; const trees = N(9, i => tree(greens[i % 3], [[.14, .66], [-.16, .6], [.04, .9]]));
    const loose = [[-2.3, -1.6], [-.5, -2.3], [1.7, -1.9], [-1.5, -.2], [.6, -.5], [2.4, .1], [-2.2, 1.9], [.1, 1.5], [1.9, 2.2]];
    const sq = [[0, 0], [2, 0], [4, 0], [0, 2], [2, 2], [4, 2], [0, 4], [2, 4], [4, 4]].map(P3);
    const fin = sq.map((p, i) => i === 3 ? P3([1, 2]) : i === 5 ? P3([3, 2]) : p);
    // two rows that share a tree, to show what's allowed
    const demo = { 0: [-2.1, -2.1], 4: [0, 0], 8: [2.1, 2.1], 2: [2.1, -2.1], 6: [-2.1, 2.1] };
    // the rows, as strips of ribbon lying on the soil
    const ribbon = (c, y) => { const o = G(B(1, .06, .15, c, .5, 0, 0)); s.add(o); return o; };
    const span = (o, a, b, k, y = -.02) => { o.visible = k > 0; if (k <= 0) return; const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ex = dx / L * .35, ez = dz / L * .35; o.position.set(a[0] - ex, y, a[1] - ez); o.rotation.y = Math.atan2(-dz, dx); o.scale.set((L + .7) * eo(k), 1, 1); };
    const LINES = [[0, 2], [3, 5], [6, 8], [0, 6], [1, 7], [2, 8], [0, 8], [2, 6]]; const side = [3, 5];
    const t6 = w(6, 'square', -.5), tx = [w(6, 'across', -.35), w(6, 'across', -.2), w(6, 'across', -.05), w(6, 'down', -.35), w(6, 'down', -.2), w(6, 'down', -.05), w(6, 'diagonals', -.3), w(6, 'diagonals', -.05)];
    const tp = w(7, 'these'), tm = w(7, 'move'), tl = w(8, 'lose'); const NEW = [[0, 3, 7], [6, 3, 1], [1, 5, 8], [7, 5, 2]], tn = ['here', 'here#2', 'here#3', 'here#4'].map(q => w(9, q, -.1));
    const old = LINES.map((_, i) => ribbon('#fff4dc')), lost = side.map(() => ribbon('#e8442c')), neu = NEW.map(() => ribbon('#ffd23c')), dm = [ribbon('#ffd23c'), ribbon('#ffd23c')];
    const a2 = w(2, 'rows', -.2), a3 = w(3, 'more', -.3), aq = s.u[3].s - .2;
    s.T = { t6, tx, tl, tn, NEW, sq, fin, LINES };
    s.sfx.push(...N(9, i => ({ n: 'pop', t: 1.75 + i * .07, g: .2 })), ...tx.map(t => ({ n: 'click', t, g: .35 })), { n: 'slide', t: tm, g: .5 }, { n: 'wrong', t: tl, g: .3 }, ...tn.map(t => ({ n: 'ding', t, g: .4 })));
    const rest = { at: [0, .2, 0], az: 0, el: 55, fov: 34, h: 16.4 }; orbit(s, firstKeys([0, .5, -.6], 55, rest, 14.4), .12);
    const sg = signboard(s, 'MAN GROUP', 'Nine trees, ten rows #161', [0, .5, -.6], 55);
    const man = s.P.t.root; man.add(G(C(.2, .23, .36, '#3f8fc4', 0, 0, 0, 20), G(B(.09, .46, .07, '#3f8fc4')).at(.18, .1, 0).rz(-1.0), C(.1, .06, .07, '#2c6e9c', .58, .32, 0, 14).rz(-1.0), G(poly([...circ(.17, 20).slice(0, 11), ...circ(.12, 20).slice(0, 11).reverse()], .06, '#2c6e9c')).at(0, .36, 0)).at(.42, .62, .38));
    const come = guest(s, 't', { x: 420, y: 560, h: 205 });
    return t => { sg(t);
      const pos = i => { let [x, z] = loose[i]; const go = (p, k) => { x = lerp(x, p[0], k); z = lerp(z, p[1], k); }; if (demo[i]) { const first = [0, 4, 8].includes(i); go(demo[i], eio((t - (first ? a2 : a3)) / .6) * (1 - eio((t - aq) / .7))); } go(sq[i], eio((t - t6) / .7)); go(fin[i], eio((t - tm) / .8)); return [x, z]; };
      const p = N(9, pos);
      trees.forEach((o, i) => { const born = back((t - 1.75 - i * .07) / .4), glow = (i === 3 || i === 5) && t > tp && t < tl ? 1 : (i === 4 && t > a3 + .5 && t < aq) ? 1 : 0; o.position.set(p[i][0], hop(t, w(2, '9') + i * .08, .4, .3) + (i === 3 || i === 5 ? hop(t, tp, .45, .45) : 0), p[i][1]); o.scale.setScalar(t < 1.75 + i * .07 ? .001 : Math.max(.01, born)); o.ring.visible = !!glow; o.lean.rotation.z = .04 * sin(t * 1.6 + i); });
      const dk = t < aq + .2; span(dm[0], p[0], p[8], dk ? cl((t - a2 - .55) / .4) : 0); span(dm[1], p[2], p[6], dk ? cl((t - a3 - .55) / .4) : 0, -.018);
      old.forEach((o, n) => { const [a, b] = LINES[n]; const isSide = side.includes(n) ; span(o, sq[a], sq[b], t > tx[n] && !(isSide && t > tl) ? cl((t - tx[n]) / .25) : 0, -.03 + n * .001); });
      lost.forEach((o, n) => { const [a, b] = LINES[side[n]]; const f = cl((t - tl - .7) / .5); span(o, sq[a], sq[b], t > tl && f < 1 ? 1 : 0, -.02 - .3 * f); });
      neu.forEach((o, n) => { const [a, , c] = NEW[n]; span(o, fin[a], fin[c], cl((t - tn[n]) / .35), .005 + n * .002); });
      come(t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, mid = i => [T.sq[i][0], .1, T.sq[i][1]];
    // count the rows as they appear
    if (t > T.tx[0] && t < s.u[10].s) { const n = T.tx.filter(a => t >= a).length - (t >= T.tl ? 2 : 0) + T.tn.filter(a => t >= a).length; k.tag(`${n} rows`, [540, 326], t >= T.tl && t < T.tn[0] ? 'r' : 'g', { z: 64 }); }
    if (t > T.tl && t < T.tn[0]) [3, 5].forEach(i => { const p = P([T.sq[i][0], .2, 0]); k.cross(p[0], p[1], 46, 'r', cl((t - T.tl) / .3), 15); });
    // every row numbered at the answer
    if (t > s.u[10].s) { const ends = [[0, 2], [6, 8], [1, 7]].map(([a, b]) => [T.fin[a], T.fin[b]]); const all = [...ends, [T.fin[3], T.fin[5]], [T.fin[0], T.fin[8]], [T.fin[2], T.fin[6]], ...T.NEW.map(([a, , c]) => [T.fin[a], T.fin[c]])]; const at = [.24, .24, .2, .5, .2, .2, .22, .78, .78, .22]; all.forEach(([a, b], i) => { const q = cl((t - s.u[10].s - i * .09) / .25), p = P([lerp(a[0], b[0], i === 3 ? .5 : at[i]), .15, lerp(a[1], b[1], i === 3 ? .5 : at[i])]); k.disc(String(i + 1), p[0], p[1] + (i === 3 ? 44 : 0), 31, 'g', { k: q }); }); }
  },
});

// ------------------------------------------------------------------ 54 · twelve lights in a ring
F.QQ54 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'night', look: look([.09, .12, .26], [.2, .2, .38], { key: [1.18, 1.1, 1.02] }), post: paper, music: 'waltz*.6', cy: [820, 960, 640], y0: 992, rowZ: 46, rowH: 60,
  cast: { l: ['s3 h:quiff/ginger t:shirt/green l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 12: 'l:worry+hold' },
  facts: [['2@12', '', '12 lights, all off'], ['3@switches', '1 touch', 'switches 3', 'g']],
  work: [['6@4', '12 ÷ 3: at least {g|4} touches'], ['7@every', 'every 3rd light: 4 is enough'], ['9@along', '13: lights 3 apart must match'], ['10@13', 'so you touch all {r|13}']], answer: ['11@4', '12 lights: 4 touches'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, RR = 2.25, CY = 0;
    // a brick house front with a red door, the wreath hanging on it
    s.add(B(20, 30, .1, '#3d3560', 0, -15, -.9)); const r = rng('q54'); for (let j = -14; j < 15; j++) for (let i = -5; i <= 5; i++) if (r() > .72) s.add(B(.82, .36, .04, r() > .5 ? '#4a4070' : '#352e55', i * .9 + (j % 2) * .45, j * .44, -.82));
    s.add(B(6.9, 9.4, .08, '#fff4dc', 0, -5.6, -.72), B(6.4, 9.15, .1, '#a93a32', 0, -5.6, -.66), ...[-1, 1].flatMap(q => [B(2.3, 1.5, .06, '#8c2c27', q * 1.5, -5.0, -.55), B(1.9, 1.15, .06, '#b8443a', q * 1.5, -4.83, -.5)]), up(circ(.2), '#ffc93c', 2.75, -2.9, -.5), B(12, .6, .6, '#eef3ff', 0, -6.2, -.4));
    const moon = up(circ(.55), '#ffe9a8', -2.9, 5.5, -.7); s.add(moon); const snow = N(46, i => { const o = up(circ(.035 + r() * .04, 8), '#ffffff', 0, 0, .3 + r()); s.add(o); return { o, x: (r() - .5) * 8.4, y: r() * 15, v: .25 + r() * .35 }; });
    s.add(up([...circ(.06, 8)], '#c8a24a', 0, 3.35, -.4), B(.05, .85, .04, '#c8a24a', 0, 2.5, -.45));
    // the wreath
    const leaf = c => up(soft([[0, -.14], [.26, -.06], [.46, 0], [.26, .06], [0, .14], [-.1, 0]], 4), c);
    for (let i = 0; i < 90; i++) { const a = i / 90 * TAU, q = RR + (i % 3 - 1) * .2, l = leaf(['#1f6b45', '#2f8a55', '#3f9a4c'][i % 3]); l.position.set(q * cos(a), CY + q * sin(a), -.35 + (i % 5) * .035); l.rotation.z = a + PI / 2 + (i % 2 ? .6 : -.6); s.add(l); }
    for (const q of [-1, 1]) s.add(up([[0, 0], [q * .75, .34], [q * .7, -.3]], '#e8442c', 0, -RR - .28, -.05), up([[0, 0], [q * .5, -.85], [q * .16, -.8]], '#c8352a', 0, -RR - .3, -.1)); s.add(up(circ(.17), '#ff6a4a', 0, -RR - .28, .05));
    // thirteen bulbs; the last one only turns up later
    const bulb = N(13, i => { const o = G(), halo = up(circ(.5, 30), '#c8862a', 0, 0, -.06, .02), halo2 = up(circ(.4, 30), '#ffc94d', 0, 0, -.03, .02), on = up(circ(.29, 30), '#fff27a!', 0, 0, .02, .1), off = up(circ(.29, 30), '#8b93ad', 0, 0, .02, .1), sh = up(circ(.08, 14), '#ffffff', -.1, .1, .14, .02), cap = B(.22, .14, .12, '#c8a24a', 0, .25, .05); o.add(halo, halo2, on, off, sh, cap); s.add(o); return { o, halo, halo2, on, off }; });
    const ang = (i, n) => PI / 2 - i / n * TAU;
    // every touch: [when, which]. n goes 12 -> 13 -> 12
    const t3 = w(3, 'touch', -.05), t3b = s.u[3].s - .35, seven = [0, 1, 2, 3].map(i => lerp(w(7, 'touch', -.1), w(7, 'light', .2), i / 3)), t8 = w(8, 'add', .1), ten = N(13, i => lerp(w(10, 'touch', -.3), w(10, '13', .25), i / 12)), t11 = w(11, '12', -.2), el = [0, 1, 2, 3].map(i => lerp(w(11, "it's", -.1), w(11, 'touches', .1), i / 3));
    const TOUCH = [[t3, 1], [t3b, 1], ...seven.map((t, i) => [t, 1 + i * 3]), ...ten.map((t, i) => [t, i]), ...el.map((t, i) => [t, 1 + i * 3])]; const WIPE = [t8, w(9, '13', -.2), w(10, 'So', -.1), t11];
    const state = t => { const n = t < t8 || t >= t11 ? 12 : 13; let from = -9; for (const a of WIPE) if (t >= a) from = a; const on = N(n, () => 0), hit = N(n, () => -9); for (const [a, i] of TOUCH) if (a >= from && t >= a + .12) { hit[i] = a; for (const d of [-1, 0, 1]) on[(i + d + n) % n] ^= 1; } return { n, on, hit }; };
    // a hand that does the touching
    const hand = G(up(soft([[-.09, .02], [0, -.03], [.09, .02], [.1, .42], [.28, .5], [.34, .8], [.18, 1.02], [-.2, 1.02], [-.3, .72], [-.11, .5]], 5), '#f2bb8e', 0, 0, 0, .12), B(.56, .5, .14, '#e8603c', 0, .98, .02)); hand.rotation.z = -.75; s.add(hand);
    s.T = { state, ang, RR, t3, t3b, seven, t8, ten, t11, el };
    s.sfx.push(...TOUCH.map(([t]) => ({ n: 'click', t: t + .1, g: .4 })), { n: 'pop', t: t8, g: .6 }, { n: 'ding', t: seven[3] + .3, g: .45 }, { n: 'ding', t: el[3] + .3, g: .45 });
    const rest = { at: [0, 0, 0], az: 0, el: 3, fov: 34, h: 15 }; orbit(s, firstKeys([0, .3, 0], 3, rest, 14.4), .12);
    const sg = signboard(s, 'GOOGLE', 'Twelve lights in a ring #54', [0, .3, 0], 3);
    const man = s.P.l.root; const lad = G(...[-1, 1].map(q => G(B(.1, 2.9, .08, '#d89a4e')).at(q * .5, -1.6, 0).rz(q * .07)), ...N(8, i => B(1.05 - i * .03, .08, .07, '#b97a35', 0, -1.3 + i * .32, -.02))).at(0, 0, -.28); man.add(lad); man.add(G(B(1.1, .025, .02, INK, 0, 0, 0), ...N(5, i => up(circ(.085, 16), ['#ff5a4a', '#ffd23c', '#5ac8ff'][i % 3] + '!', -.44 + i * .22, -.09, .02))).at(0, .86, .42));
    const come = guest(s, 'l', { x: 540, y: 480, h: 190 });
    return t => { sg(t); const q = state(t), grow = t < t11 ? eio((t - t8) / .7) : 1 - eio((t - t11) / .5);
      bulb.forEach((b, i) => { const a = i < 12 ? lerp(ang(i, 12), ang(i, 13), grow) : ang(12, 13), sc = i < 12 ? 1 : back(cl((t - t8) / .45)) * (t < t11 ? 1 : 1 - cl((t - t11) / .3)); b.o.visible = i < 12 || (t > t8 && sc > .01); const lit = !!q.on[i]; b.on.visible = b.halo.visible = b.halo2.visible = lit; b.off.visible = !lit; const h = q.hit[i] ?? -9, near = Math.max(0, ...[-1, 0, 1].map(d => hop(t, (q.hit[(i + d + q.n) % q.n] ?? -9) + .1, .35, 1))); b.o.position.set(RR * cos(a), CY + RR * sin(a), .1); b.o.scale.setScalar(Math.max(.01, sc * (1 + .22 * near + (t > w(2, '12') && t < w(3, 'If') ? hop(t, w(2, '12') + i * .07, .3, .25) : 0)))); });
      // the finger
      let hi = null; for (const [a, i] of TOUCH) if (t > a - .3 && t < a + .28) { if (!hi || a < t + .15) hi = [a, i]; }
      hand.visible = !!hi; if (hi) { const [a, i] = hi, th = ang(i, t >= t8 && t < t11 ? 13 : 12), push = cl(1 - abs(t - a - .08) / .28); hand.position.set(RR * cos(th) + .05 + .35 * (1 - push), CY + RR * sin(th) + .05 + .35 * (1 - push), .55); }
      for (const f of snow) f.o.position.set(f.x + .18 * sin(t + f.y), 8 - ((f.y + t * f.v) % 15), f.o.position.z);
      moon.visible = t < 2.2; come(t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { state, ang, RR } = T; if (t < 2.4) return; const q = state(t), pt = (i, n, r = RR) => P([r * cos(ang(i, n)), r * sin(ang(i, n)), .2]);
    const mid = () => P([0, 0, .2]);
    // one touch switches three
    if (t > T.t3 && t < T.t3b - .1) { const c = mid(); k.tag('3 switch', c, 'g', { k: cl((t - T.t3 - .15) / .3), z: 66 }); }
    // at least four groups of three
    if (t > s.wt(6, '3') - .1 && t < T.seven[0]) { const four = (s.wt(6, '4') + -.2); [0, 1, 2, 3].forEach(g => { const a = g === 0 ? (s.wt(6, '3') + -.1) : four + (g - 1) * .14, f = cl((t - a) / .3); if (f <= 0) return; const pts = N(17, j => pt(g * 3 + j / 8 * f, 12, RR + .52)); k.pts(pts, g % 2 ? 'b' : 'g', 14); const c = pt(g * 3 + 1, 12, RR - .72); k.disc(String(g + 1), c[0], c[1], 34, g % 2 ? 'b' : 'g', { k: f }); }); }
    // the four touches
    const four = list => { list.forEach((a, i) => { const f = cl((t - a - .1) / .25); if (f <= 0) return; const c = pt(1 + i * 3, 12, RR - .72); k.disc(String(i + 1), c[0], c[1], 38, 'n', { k: f, tc: '#ffffff' }); }); const n = list.filter(a => t >= a + .1).length; if (n) k.tag(n > 1 ? `${n} touches` : '1 touch', mid(), 'g', { z: 62 }); };
    if (t > T.seven[0] && t < T.t8) four(T.seven); if (t > T.el[0]) four(T.el);
    // thirteen: do the same three places along, all the way round
    if (t > T.t8 && t < (s.wt(9, '13') + .3)) k.tag('13 lights', mid(), 'r', { k: cl((t - T.t8) / .3), z: 66 });
    const a0 = s.wt(9, 'whatever'), a1 = s.wt(9, 'along'), b0 = (s.wt(9, 'go') + -.1), b1 = (s.wt(9, 'light#2') + .2);
    if (t > a0 && t < T.ten[0] - .3) { const seq = N(14, i => i * 3 % 13); const jump = i => { const at = i === 0 ? a1 - .45 : lerp(b0, b1, (i - 1) / 12); return cl((t - at) / (i ? .2 : .4)); };
      for (let i = 0; i < 13; i++) { const f = jump(i); if (f <= 0) continue; const A = pt(seq[i], 13, RR - .42), B_ = pt(seq[i + 1], 13, RR - .42); k.seg(A[0], A[1], lerp(A[0], B_[0], f), lerp(A[1], B_[1], f), i ? 'p' : 'g', i ? 7 : 12); }
      const mark = (i, f, c) => { if (f <= 0) return; const p = pt(i, 13); k.pts(N(31, j => [p[0] + 54 * cos(j / 30 * TAU), p[1] + 54 * sin(j / 30 * TAU)]), c, 10, { a: f }); }; mark(0, cl((t - a0) / .25), 'g'); mark(3, cl((t - a1 + .1) / .25), 'g'); for (let i = 2; i < 14; i++) mark(seq[i], jump(i - 1) >= 1 ? 1 : 0, 'p');
      if (t > a1 - .1 && t < b0) k.tag('same', mid(), 'g', { z: 66 }); else if (t >= b0) { const n = 2 + N(12, i => jump(i + 1)).filter(f => f >= 1).length; k.tag(`${Math.min(13, n)} of 13`, mid(), 'p', { z: 66 }); } }
    if (t > T.ten[0] && t < T.t11) { const n = T.ten.filter(a => t >= a + .1).length; if (n) k.tag(`${n} touches`, mid(), 'r', { z: 66 }); }
  },
});

// ------------------------------------------------------------------ 61 · ghost behind a door. Where the ghost is each minute: an even start, then an odd one
const EVEN = [6, 7, 8, 9, 10, 9, 10, 9], ODD = [5, 4, 3, 4, 3, 4, 5, 4, 5, 4, 3, 4, 3, 2, 1, 2], PLAN = [2, 3, 4, 5, 6, 7, 8, 9, 9, 8, 7, 6, 5, 4, 3, 2];
F.QQ61 = lesson({
  skin, n: 13, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'night', look: look([.16, .08, .24], [.36, .16, .3]), post: paper, music: 'spy*.6', cy: [820, 960, 660], y0: 992, rowZ: 46, rowH: 60, gaps: [[9, 1.0]],
  cast: { g: ['s5 h:bunches/black t:tee/yellow l:navy f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'point' }], c: ['s2 h:side/brown t:hoodie/blue l:brown f:brown nomark hat:cap/red', 0, 0, 0, { to: 'cam', arm: 'shrug' }] },
  acts: { 12: 'g:shock+point, c:think+shrug' },
  facts: [['2@1', '', '10 doors, 1 a minute'], ['3@always', 'ghost', 'always moves next door', 'r']],
  work: [['6@even', 'every move: even ↔ odd'], ['7@2', 'even start: open 2 up to 9'], ['9@9', 'odd start: then 9 down to 2']], answer: ['11@16', '8 + 8 = 16 doors'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, DX = .72, X = d => (d - 5.5) * DX, DH = 2.5, y0 = -1.4;
    // the stage: back wall, floor boards, curtains
    s.add(B(20, 30, .1, '#4a2f66', 0, -15, -1.2), B(7.7, 3.35, .1, '#2c1b45', 0, y0 - .1, -.62), B(7.7, .2, .2, '#ffc93c', 0, y0 + 3.2, -.55));
    for (let i = 0; i < 9; i++) s.add(B(20, .52, .5, i % 2 ? '#b9783f' : '#a96a35', 0, y0 - .55 - i * .54, -.2 - i * .02));
    for (const q of [-1, 1]) for (let i = 0; i < 4; i++) s.add(up(soft([[q * (4.1 + i * .34), 7.5], [q * (3.9 + i * .34), 3.6], [q * (3.82 + i * .3), y0 + .4], [q * (4.6 + i * .34), y0 - .2], [q * (5.2 + i * .34), 7.5]]), i % 2 ? '#c8333c' : '#9d2430', 0, 0, -.1 + i * .06));
    s.add(up([[-6, 7.6], [6, 7.6], [6, 5.6], ...N(25, i => [6 - i * .5, 5.6 - (i % 2 ? .55 : 0)]), [-6, 5.6]], '#a92a36', 0, 0, .05), up(circ(.6), '#ffe9a8', 0, 4.4, -1.0));
    for (let i = -6; i <= 6; i++) s.add(up(circ(.13, 16), '#fff27a!', i * .6, y0 - .42, .3));
    // ten doors
    const doors = N(10, i => { const d = i + 1, x = X(d); s.add(B(.66, DH + .09, .06, '#fff4dc', x, y0, -.5), B(.56, DH, .06, '#160d26', x, y0, -.45)); const hinge = G(B(.56, DH, .07, d % 2 ? '#d96a3a' : '#2f8a8f', .28, 0, 0), B(.38, .8, .03, d % 2 ? '#ea8350' : '#43a3a6', .28, 1.45, .045), B(.38, .8, .03, d % 2 ? '#ea8350' : '#43a3a6', .28, .25, .045), up(circ(.05, 12), '#ffd23c', .46, 1.25, .07)).at(x - .28, y0, -.38); s.add(hinge); return hinge; });
    const ghost = (op, c = '#f4f8ff') => { const M = mat(c, { op }); const shape = soft([[-.27, 0], [-.18, .1], [-.09, 0], [0, .1], [.09, 0], [.18, .1], [.27, 0], [.3, .5], [.2, .84], [0, .96], [-.2, .84], [-.3, .5]], 4); const body = up(shape, c, 0, 0, 0, .06); body.material = M; return G(body, ...[-1, 1].map(q => up(circ(.05, 14), '#22163a', q * .1, .62, .075, .02)), up(circ(.065, 16), '#22163a', 0, .43, .075, .02)); };
    const gh = ghost(.92); s.add(gh); const maybe = N(10, () => { const o = ghost(.34, '#cfe0ff'); o.scale.setScalar(.9); s.add(o); return o; });
    // ---- what happens. opens = [when, door]. path = [when, door] for the ghost
    const t2 = w(2, 'ghost'), o3 = w(3, "isn't", -.45), h3 = w(3, 'moves'), h3b = w(3, 'always'), t6 = w(6, 'moves'), seven = [w(7, '2'), w(7, '3'), w(7, '4'), ...[5, 6, 7, 8].map((d, i) => lerp(w(7, '4', .4), w(7, '9'), (i + 1) / 5)), w(7, '9', .05)];
    const e7 = seven.slice(0, 7); e7.push(Math.max(seven[8], w(8, 'catch', -.15))); const P7 = [w(7, '2'), w(7, '3'), w(7, '4'), lerp(w(7, '4'), w(7, '9'), .4), lerp(w(7, '4'), w(7, '9'), .7), w(7, '9'), w(8, 'push', .1), w(8, 'catch', -.1)];
    const nine = [w(9, '9'), w(9, '8'), w(9, '7'), ...[6, 5, 4, 3].map((d, i) => lerp(w(9, '7', .3), w(9, '2', -.3), i / 3)), w(9, '2')]; const times = [...P7, ...nine];
    const n10 = w(9, "didn't", .1), re = w(9, 'back', -.2), q4 = s.u[3].s - .3;
    // the doors opened: the question part, then the plan
    const OPEN = [[o3, 3], ...times.map((a, i) => [a, PLAN[i]])];
    const where = t => { // [door, when it got there]
      let L = [[0, 4], [h3, 5], [h3b, 6], [t6, 5], [w(6, 'odd'), 6], [w(6, 'other'), 5]]; if (t > s.u[6].s - .2) L = [[0, EVEN[0]], ...times.slice(0, 7).map((a, i) => [a + .3, EVEN[i + 1]])]; if (t > n10) L = [[n10, ODD[0]], ...times.slice(0, 15).map((a, i) => [a + (i < 8 ? .3 : .22), ODD[i + 1]])]; let d = L[0][1], p = d, at = L[0][0]; for (const [a, v] of L) if (t >= a) { p = d; d = v; at = a; } return [p, d, at]; };
    // where it could still be
    const could = t => { const odd = t > n10; let S_ = new Set(odd ? [1, 3, 5, 7, 9] : [2, 4, 6, 8, 10]); for (let i = 0; i < 16; i++) { if (t < times[i]) break; S_.delete(PLAN[i]); if (t < times[i] + .25) break; S_ = new Set([...S_].flatMap(d => [d - 1, d + 1]).filter(d => d >= 1 && d <= 10)); } return S_; };
    s.T = { X, y0, DH, times, t6, n10, OPEN, could, start: s.u[6].s - .2 };
    s.sfx.push(...OPEN.map(([t]) => ({ n: 'creak', t, g: .22 })), { n: 'ding', t: times[7] + .1, g: .5 }, { n: 'ding', t: times[15] + .1, g: .55 }, { n: 'swoop', t: h3, g: .3 });
    const rest = { at: [0, 0, 0], az: 0, el: 6, fov: 34, h: 13.4 }; orbit(s, firstKeys([0, .2, 0], 6, rest, 13.6), .12);
    const sg = signboard(s, 'QRT', 'Ghost behind a door #61', [0, .2, 0], 6);
    const girl = s.P.g.root, man = s.P.c.root; const come = guest(s, 'g', { x: 300, y: 650, h: 240, roll: .03 }); const spook = ghost(.95); s.add(spook);
    return t => { sg(t);
      const open = N(10, () => 0); for (const [a, d] of OPEN) { const last = a === times[15] || (a === times[7] && t < n10); const k = eio((t - a + .12) / .2) - (last ? 0 : eio((t - a - .34) / .25)); if (a === times[7] && t >= n10) continue; open[d - 1] = Math.max(open[d - 1], k); }
      doors.forEach((o, i) => { o.rotation.y = -1.9 * open[i] * (i < 9 ? 1 : .8); });
      const caught = (t > times[7] + .15 && t < n10) || t > times[15] + .15;
      const [p, d, at] = where(t), k = eio((t - at) / .3), x = lerp(X(p), X(d), k); gh.visible = t > 2.2; gh.position.set(x, y0 + .55 + .06 * sin(t * 3) + .45 * sin(PI * cl((t - at) / .3)) + (t > 2.2 && t < w(2, 'ghost', .8) ? hop(t, t2, .7, .5) : 0), caught ? .05 : -.1); gh.visible = gh.visible && t < s.gst; gh.scale.setScalar((.95 + (caught ? .25 * back(cl((t - (t > n10 ? times[15] : times[7]) - .15) / .4)) : 0)) * (t > n10 && t < n10 + .4 ? back(cl((t - n10) / .4)) : 1)); gh.rotation.z = caught ? .2 * sin(t * 14) : .08 * sin(t * 2);
      const C_ = t > s.T.start && !caught ? could(t) : new Set(); maybe.forEach((o, i) => { o.visible = C_.has(i + 1) && !(i + 1 === d && t > at + .3); o.position.set(X(i + 1), y0 + .08 + .04 * sin(t * 2.4 + i), -.05); });
      // the last word: somebody shouting from the front row, and the catcher who hasn't noticed
      come(t); const on = t >= s.gst; if (on) maybe.forEach(o => { o.visible = false; }); man.visible = on; spook.visible = on; if (on) { const e = eo((t - s.gst - .1) / .5); place(s, t, man, { x: 760 + 600 * (1 - e), y: 660, h: 200 }); const up_ = eo((t - s.gst - .45) / .6); place(s, t, spook, { x: 880, y: lerp(760, 430, up_) + 10 * sin(t * 3), h: 300 * (.7 + .3 * up_), unit: 1, up: .6, near: .62, roll: -.18 + .05 * sin(t * 2.3) }); }
    };
  },
  table: { h: k => 96 * eio(k.on('7@2', .4)), draw(k, x, y, w, h) { const { g, t, s, C } = k, T = s.T; if (h < 8) return; g.save(); g.globalAlpha *= cl(h / 80); const cw = 57, X0 = x + (w - cw * 16 - 14) / 2; g.textAlign = 'center'; g.textBaseline = 'middle'; PLAN.forEach((d, i) => { const a = t >= T.times[i]; const xx = X0 + i * cw + (i >= 8 ? 14 : 0); g.fillStyle = a ? (i < 8 ? '#146f78' : '#d4431f') : '#f2dcae'; g.fillRect(xx + 3, y + 14, cw - 6, 64); if (a) { g.fillStyle = '#fffaf0'; g.font = '42px Bricolage'; g.fillText(String(d), xx + cw / 2, y + 48); } }); g.restore(); } },
  draw(k) {
    const { t, s, P } = k, T = s.T, { X, y0, DH } = T; if (t < 2.3) return; const q = cl((t - 2.3) / .4);
    for (let d = 1; d <= 10; d++) { const p = P([X(d), y0 + DH + .36, -.4]); const even = d % 2 === 0, lit = t > (s.wt(6, 'even') + -.1) && t < s.u[6].s; k.disc(String(d), p[0], p[1] - (lit && even === (t < (s.wt(6, 'odd') + -.1)) ? 22 : 0), 40, even ? 'b' : 'r', { k: q, tc: '#ffffff' }); }
    const head = (str, c, z = 52) => k.tag(str, [540, 358], c, { z: Math.min(z, 54) });
    if (t > (s.wt(6, 'even') + -.1) && t < s.u[6].s) head(t < (s.wt(6, 'odd') + -.1) ? 'even' : 'odd', t < (s.wt(6, 'odd') + -.1) ? 'b' : 'r');
    else if (t > T.start && t < T.times[7]) head('starts even?', 'b');
    else if (t >= T.times[7] && t < T.n10) head('caught!', 'n', 70);
    else if (t >= T.n10 && t < T.times[15]) head('starts odd', 'r');
    else if (t >= T.times[15] && t < s.u[9].s) head('caught!', 'n', 70);
    else if (t >= s.u[9].s) head(t < (s.wt(10, '8#2') + -.1) ? '8 there' : t < (s.wt(11, '16') + -.2) ? '8 there + 8 back' : '16 doors', 'g', 66);
    // the door being opened
    let cur = null; for (const [a, d] of T.OPEN) if (t > a - .1 && t < a + .45) cur = [a, d]; if (cur) { const p = P([X(cur[1]), y0 - .15, 0]); k.arrow(p[0], p[1] + 110, p[0], p[1] + 8, 'g', 16, { k: cl((t - cur[0] + .1) / .15), h: 40 }); }
  },
});
export default F;
