// Paper, batch 5 (2): number cards on a living room rug, stepping stones over a river and a map crumpled up in a park (filter: paper). Runs on core/lesson.mjs
import { G, B, R, C, S, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, THREE } from '../../core/base2.mjs'; import { mat } from '../../core/gfx.mjs'; import { lesson, orbit, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
const INK = '#3a2216', COR = '#e8603c';
const look = (bgt, bgb, o = {}) => ({ sun: [-.55, 1, .55], key: [1.26, 1.2, 1.08], sky: [.6, .6, .64], ground: [.44, .4, .36], bgt, bgb, bloom: 0, vig: 0, ao: .7, aor: .18, sat: 1.1, ...o });
const FIN = { ...SK.paper.fin, back: (g, a) => { g.save(); g.translate(0, (1 - a) * 1920); g.drawImage(sky(), -60, -60); cut(g, hill(300, 26, .006, 1), '#fff4dc', { sh: 30 }); g.drawImage(grain(), 0, 0); g.restore(); } }; const skin = { ...SK.paper, fin: FIN }; const F = {};
const soft = (P, n = 6) => P.flatMap((p1, i) => { const p0 = P[(i + P.length - 1) % P.length], p2 = P[(i + 1) % P.length], p3 = P[(i + 2) % P.length]; return N(n, j => { const t = j / n, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3); return [f(0), f(1)]; }); });
const circ = (r, n = 30, w = 0, sd = 0) => N(n, i => { const a = i / n * TAU, q = r * (1 + w * sin(a * 7 + sd)); return [q * cos(a), q * sin(a)]; });
// an upright piece of paper (facing +z) and a flat one lying on the ground
const up = (pts, c, x = 0, y = 0, z = 0, d = .05) => poly(pts, d, c, x, y, z);
const lie = (pts, c, x, y, z, d = .05) => G(poly(pts, d, c).rx(-PI / 2)).at(x, y, z);
const disc = (r, c, x, y, z, d = .05) => C(r, r, d, c, x, y, z, 30);
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .66, ly: .4 }); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const keys = (at, el, rest, wide, ask, wk) => [[{ t: 0 }, { at, az: 0, el, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { ...rest, h: wide }, 1.7], [ask, { ...rest, h: wide * 1.03 }, 1], [`${wk}+-.8`, rest, 1.1]];
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));
// a strip of ribbon between two points on the ground, grown to k
const strip = (s, c, w = .15, h = .05) => { const o = G(B(1, h, w, c, .5, 0, 0)); s.add(o); return o; };
const span = (o, a, b, k, y) => { o.visible = k > 0; if (k <= 0) return; const dx = b[0] - a[0], dz = b[1] - a[1]; o.position.set(a[0], y, a[1]); o.rotation.y = Math.atan2(-dz, dx); o.scale.set(Math.max(.001, Math.hypot(dx, dz) * eo(k)), 1, 1); };

// ------------------------------------------------------------------ 268 · square neighbours. Fifteen cards in three columns, first in number order, then in a snake
const PATH = [8, 1, 15, 10, 6, 3, 13, 12, 4, 5, 11, 14, 2, 7, 9];
const slot = i => { const r = Math.floor(i / 3), c = i % 3; return [(c - 1) * 2.45, (r - 2) * 1.5]; };
const snake = i => { const r = Math.floor(i / 3), c = i % 3; return slot(r * 3 + (r % 2 ? 2 - c : c)); };
F.QQ268 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: look([.82, .7, .56], [.9, .8, .64], { key: [1.14, 1.1, 1.04] }), post: paper, music: 'funk*.55', cy: [830, 930, 655], y0: 992, rowZ: 46, rowH: 60,
  cast: { v: ['s3 h:bun/ginger t:hoodie/yellow l:navy f:white nomark lash', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 12: 'v:shock+hold' },
  facts: [['2@15', '', 'cards 1 to 15'], ['3@next', 'neighbours', 'make a square', 'g'], ['3@4', '', '4, 9, 16, 25', 'b']],
  work: [['6@line', 'join cards that make a square'], ['8@end', '8 and 9 have 1 line: the {g|ends}'], ['9@8', '8 1 15 10 6 3 13'], ['10@12', '12 4 5 11 14 2 7 9']], answer: ['11@only', 'one order: 8 first, 9 last'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // wooden floor, a rug, a sofa at the back with something under it
    for (let i = -14; i <= 14; i++) s.add(B(.9, .1, 34, i % 2 ? '#b9804a' : '#a96f3e', i * .91, -.45, 0));
    s.add(lie(soft([[-4.1, -4.1], [0, -4.25], [4.1, -4.1], [4.2, 0], [4.1, 4.15], [0, 4.3], [-4.1, 4.15], [-4.2, 0]]), '#fff4dc', 0, -.3, 0), lie(soft([[-3.85, -3.85], [0, -3.95], [3.85, -3.85], [3.9, 0], [3.85, 3.9], [0, 4], [-3.85, 3.9], [-3.9, 0]]), '#1f7f84', 0, -.22, 0));
    for (let i = -7; i <= 7; i++) s.add(lie([[-.2, -.15], [.2, -.15], [0, .2]], '#ffc93c', i * .52, -.15, 4.45));
    const sofa = G(B(8, .75, 1.2, '#e8603c', 0, .28, 0), R(8, 1.2, .5, '#c84a2c', 0, .7, -.55, .2), ...[-1, 1].map(q => R(.8, 1.15, 1.35, '#c84a2c', q * 3.9, .28, 0, .25)), ...[-1, 0, 1].map(i => R(2.25, .3, 1.05, '#f27a52', i * 2.32, 1.0, .08, .12)), ...[-1, 1].map(q => B(.25, .5, .25, '#5a3418', q * 3.8, -.2, .45))).at(0, 0, -5.4); s.add(sofa);
    const lost = G(R(.85, .08, 1.1, '#fffdf7', 0, 0, 0, .03), lie(circ(.2, 20), '#e8442c', 0, .09, .2, .02)).at(2.0, -.18, -4.55); lost.rotation.y = .35; s.add(lost);
    // the cards
    const card = N(15, i => { const o = G(), body = R(1.3, .14, 1.08, '#fffdf7', 0, 0, 0, .06), gold = R(1.34, .15, 1.12, '#ffd23c', 0, 0, 0, .06), red = R(1.34, .15, 1.12, '#ff9a72', 0, 0, 0, .06); o.add(lie([[-.62, -.5], [.72, -.5], [.72, .62], [-.62, .62]], '#14575b', 0, -.13, 0, .02), body, gold, red); s.add(o); return { o, body, gold, red }; });
    // every allowed pair
    const PAIRS = []; for (let a = 1; a <= 15; a++) for (let b = a + 1; b <= 15; b++) if ([4, 9, 16, 25].includes(a + b)) PAIRS.push([a, b]);
    const thread = PAIRS.map(() => strip(s, '#fff4dc', .13)), walk = N(14, () => strip(s, '#d8341c', .25));
    const tm = w(6, 'Draw', -.5), t6 = w(6, 'line', -.1), te = s.u[5].e - .2;
    const t8 = w(7, '8'), t1 = w(7, '1'), t9 = w(7, '9'), t7 = w(7, '7'), tEnd = w(8, 'end');
    const said = [...['8', '1', '15', '10', '6', '3', '13'].map(q => w(9, q)), ...['12', '4', '5', '11', '14', '2', '7', '9'].map(q => w(10, q))];
    const EX = [['4', 1, 3], ['9', 4, 5], ['16', 6, 10], ['25', 12, 13]].map(([q, a, b]) => ({ t: w(3, q, -.1), a, b, str: `${a} + ${b} = ${q}` }));
    const tb = w(11, 'backwards', -.2);
    s.T = { EX, t8, t1, t9, t7, tEnd, said, tm, tb };
    s.sfx.push(...N(15, i => ({ n: 'paper', t: w(2, '15', -.4) + i * .07, g: .12 })), ...EX.map(e => ({ n: 'ding', t: e.t, g: .25 })), { n: 'slide', t: tm, g: .5 }, ...said.map(t => ({ n: 'click', t, g: .35 })), { n: 'swoosh', t: tb, g: .4 });
    const rest = { at: [0, 0, 0], az: 0, el: 62, fov: 34, h: 17.8 }; orbit(s, [...keys([0, .2, -1], 62, rest, 15.6, 4, 6), [12 + '+-.6', { ...rest, at: [0, 0, -1.2], h: 19 }, .8]], .1);
    const sg = signboard(s, 'CITADEL', 'Square neighbours #268', [0, .2, -1], 62);
    const man = s.P.v.root; man.add(G(R(.4, .52, .04, '#fffdf7', 0, 0, 0, .02), up(circ(.11, 20), '#e8442c', 0, .26, .04, .02)).at(0, .5, .5));
    const come = guest(s, 'v', { x: 330, y: 590, h: 185, from: 'left' });
    const where = (n, t) => { const a = slot(n - 1), b = snake(PATH.indexOf(n)), k = eio((t - tm - (n % 5) * .04) / .8); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), k]; };
    return t => { sg(t);
      const pos = N(15, i => where(i + 1, t));
      card.forEach((c, i) => { const n = i + 1, born = t < 2.0 ? 1 : 1; const dealt = cl((t - w(2, '15', -.4) - i * .07) / .3);
        const ex = EX.find((e, j) => t >= e.t && t < (EX[j + 1] ? EX[j + 1].t : s.u[2].e + .2) && (e.a === n || e.b === n));
        const walked = t >= said[PATH.indexOf(n)];
        const end = (n === 8 && t >= t8 && t < said[0]) || (n === 9 && t >= t9 && t < said[14]);
        const other = (n === 1 && t >= t1 && t < t9) || (n === 7 && t >= t7 && t < tEnd);
        const bk = t > tb ? hop(t, tb + (14 - PATH.indexOf(n)) * .07, .35, 1) : 0;
        const g = !!ex || walked || other; c.red.visible = end; c.gold.visible = !end && g; c.body.visible = !end && !g;
        c.o.position.set(pos[i][0], hop(t, w(2, '15', -.4) + i * .07, .4, .6) + (ex ? .3 : 0) + .35 * bk + (walked ? hop(t, said[PATH.indexOf(n)], .35, .4) : 0) + sin(PI * pos[i][2]) * .5, pos[i][1]);
        c.o.scale.setScalar(born * (1 + .06 * hop(t, w(2, '15', -.4) + i * .07, .3, 1) + (end ? .06 * abs(sin(t * 4)) : 0))); });
      PAIRS.forEach(([a, b], j) => { const q = cl((t - t6 - j / PAIRS.length * Math.max(.6, te - t6)) / .25); const i = PATH.indexOf(a), k = PATH.indexOf(b); const onPath = abs(i - k) === 1 && t >= said[Math.max(i, k)]; const big = (a === 1 && b === 8 && t >= t8 && t < t9) || (a === 7 && b === 9 && t >= t9 && t < tEnd); thread[j].scale.z = 1; span(thread[j], pos[a - 1], pos[b - 1], onPath ? 0 : q, -.14); if (big) thread[j].scale.z = 2.4; });
      walk.forEach((o, i) => { const a = PATH[i] - 1, b = PATH[i + 1] - 1; span(o, pos[a], pos[b], cl((t - said[i + 1] + .15) / .25), -.1); });
      come(t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.3) return;
    const where = n => { const a = slot(n - 1), b = snake(PATH.indexOf(n)), q = eio((t - T.tm - (n % 5) * .04) / .8); return [lerp(a[0], b[0], q), .2 + sin(PI * q) * .5, lerp(a[1], b[1], q)]; };
    for (let n = 1; n <= 15; n++) { const q = cl((t - s.wt(2, '15') + .4 - (n - 1) * .07 - .1) / .2); if (t < s.wt(2, '15') - .5) k.tag(String(n), where(n), 'w', { z: 72, plain: true }); else if (q > 0) k.tag(String(n), where(n), 'w', { z: 72, plain: true }); }
    T.EX.forEach((e, j) => { const end = T.EX[j + 1] ? T.EX[j + 1].t : s.u[2].e + .2; if (t >= e.t && t < end) k.tag(e.str, [0, 0, 4.7], 'g', { k: cl((t - e.t) / .25), z: 68 }); });
    const lone = (n, at, to) => { if (t < at || t >= to) return; const p = P(where(n)); k.tag('only 1 line', [p[0], p[1]], 'r', { k: cl((t - at) / .25), z: 46, dy: -82, dx: n === 9 ? -20 : 0 }); };
    lone(8, T.t8, T.tEnd); lone(9, T.t9, T.tEnd);
    if (t >= T.tEnd && t < T.said[0]) [8, 9].forEach(n => { const p = P(where(n)); k.tag('END', [p[0], p[1]], 'r', { k: cl((t - T.tEnd) / .25), z: 56, dy: -84 }); });
    if (t >= T.tb && t < s.u[11].s) { const a = P(where(9)), b = P(where(8)); k.tag('or backwards', [540, a[1] + 92], 'b', { k: cl((t - T.tb) / .3), z: 52 }); }
  },
});

// ------------------------------------------------------------------ 335 · stepping stones. Eight in a row across a river
const J = [2, 3, 1, 1, 4, 2, 1, 3];
const SX = i => (i - 3.5) * 1.17, top = i => J[i] === 1 ? .3 : .68;
const arc = (a, b, h, n = 24) => N(n + 1, i => { const q = i / n; return [lerp(SX(a), SX(b), q), lerp(top(a), top(b), q) + sin(PI * q) * h, 0]; });
F.QQ335 = lesson({
  skin, n: 12, ask: 3, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: look([.6, .82, .95], [.86, .93, .9]), post: paper, music: 'folk*.55', cy: [820, 930, 650], y0: 992, rowZ: 46, rowH: 60,
  cast: { h: ['s2 h:curtain/brown t:puffer/red l:khaki f:brown nomark hat:beanie/yellow', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 11: 'h:sad+shrug' },
  facts: [['2@8', '', '8 stones'], ['2@furthest', 'number =', 'furthest jump', 'g'], ['3@last', '', 'get to the last one', 'b']],
  work: [['5@land', 'jump far: you land on {r|1, then 1}'], ['6@after', 'look one jump further ahead'], ['7@1', '1 → {g|3}, then on to the {g|4}'], ['9@4', '2 jumps: no further than the 4']], answer: ['10@3', '3 jumps'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // river, banks, reeds
    s.add(lie([[-12, -20], [12, -20], [12, 20], [-12, 20]], '#2f8fc4', 0, -.12, 0));
    const r = rng('r335'); const wave = N(46, i => { const o = lie(soft([[-.5, 0], [0, .06], [.5, 0], [0, -.02]], 4), i % 2 ? '#7cc4ea' : '#52aad8', 0, -.04, 0, .02); s.add(o); let z = -4 + r() * 8.6; if (abs(z) < .9) z += z < 0 ? -1.1 : 1.1; return { o, x: (r() - .5) * 13, z, v: .25 + r() * .4 }; });
    const shore = (z, q, c, y) => lie(soft([[-12, q * z], [-6, q * (z + .4)], [-2, q * z], [3, q * (z + .5)], [7, q * z], [12, q * (z + .3)], [12, q * 40], [-12, q * 40]], 5), c, 0, y, 0, .1);
    // lie() turns shape y into -z: q = 1 is the far bank
    s.add(shore(4.3, 1, '#e8cf9a', .0), shore(4.9, 1, '#6fb04a', .08), shore(5.2, -1, '#e8cf9a', .0), shore(5.8, -1, '#6fb04a', .08));
    const tree = (x, z, k, c) => { const o = G(B(.2, .7, .12, '#6b3f22'), up(circ(.75, 36, .08), shade(c, .8), 0, 1.25, -.04), up(circ(.65, 36, .08, 2), c, -.04, 1.28, .05), up(circ(.32, 24, .1, 1), shade(c, 1.18), -.18, 1.45, .12)).at(x, .1, z); o.scale.setScalar(k); o.rotation.x = -.2; s.add(o); };
    for (const [x, z, k, i] of [[-4.2, -5.8, 1.2, 0], [-2.3, -7.2, 1.4, 1], [.2, -6.2, 1, 2], [2.4, -7.6, 1.5, 0], [4.3, -5.9, 1.2, 1], [-4.6, -9.5, 1.4, 2], [1.0, -10, 1.3, 0], [4.6, -10.5, 1.5, 2], [-1.6, -11.5, 1.2, 1]]) tree(x, z, k, ['#3f9a46', '#58ad3e', '#2f8a55'][i]);
    const reed = (x, z) => { const o = G(...N(5, i => G(up([[-.06, 0], [.06, 0], [0, .9 + (i % 3) * .28]], i % 2 ? '#3f8a3a' : '#58a344')).at((i - 2) * .14, 0, i * .02).rz((i - 2) * -.1)), R(.14, .36, .1, '#7a4526', .06, 1.05, .1, .06)).at(x, 0, z); s.add(o); };
    for (const x of [-4.5, -2.6, 1.9, 4.4]) reed(x, -4.4); for (const x of [-4.2, -1.2, 3.3]) reed(x, 5.2);
    for (const [x, z] of [[-3.2, 2.6], [2.2, 3.2], [3.9, -2.4], [-1.4, -2.9]]) s.add(lie(circ(.42, 22).slice(0, 19).concat([[0, 0]]), '#4c9e4a', x, -.01, z, .04), disc(.11, '#ff9ac0', x + .1, .04, z, .06));
    // the stones
    const stone = J.map((v, i) => { const h = top(i), o = G(C(.47, .55, h + .2, '#7d8494', 0, -.2, 0, 18), C(.5, .47, .09, '#a9b1c0', 0, h - .09, 0, 18)), gold = C(.52, .5, .12, '#ffd23c', 0, h - .1, 0, 18); o.add(gold); o.position.set(SX(i), 0, 0); s.add(o); s.add(lie(circ(.7, 26), '#8fd0f7', SX(i), -.05, 0, .02)); return { o, gold }; });
    // ---- every jump he makes: [time it starts, from, to]
    const HOP = [[w(5, '2', -.35), 0, 2], [w(5, 'And', -.15), 2, 3], [s.u[5].s - .1, 3, 0], [w(7, 'jump', -.1), 0, 1], [w(7, 'way', -.2), 1, 4], [w(8, 'straight', -.2), 4, 7]];
    const D = .55; const where = t => { let p = [SX(0), top(0), 0], air = 0; for (const [a, i, j] of HOP) if (t >= a) { const q = cl((t - a) / D), back_ = j < i; p = [lerp(SX(i), SX(j), eio(q)), lerp(top(i), top(j), q) + sin(PI * q) * (back_ ? 1.6 : .55 + .35 * (j - i)), 0]; air = q < 1 ? sin(PI * q) : 0; } return { p, air }; };
    const splashes = HOP.filter(([, , j]) => J[j] === 1).map(([a, , j]) => ({ t: a + D, x: SX(j) }));
    const drops = splashes.map(sp => N(12, i => { const o = up(circ(.09, 10), i % 2 ? '#dff4ff' : '#8fd0f7', 0, 0, 0, .05); s.add(o); return o; }));
    s.T = { HOP, D, where };
    s.sfx.push(...HOP.map(([t]) => ({ n: 'swish', t, g: .3 })), ...splashes.map(q => ({ n: 'splash', t: q.t, g: .5 })), ...HOP.filter(([, , j]) => J[j] !== 1).map(([t]) => ({ n: 'thud', t: t + D, g: .3 })));
    const rest = { at: [0, .8, 0], az: 0, el: 24, fov: 34, h: 17.4 }; orbit(s, [...keys([0, .9, 0], 24, rest, 17, 3, 5)], .08);
    const sg = signboard(s, 'HSBC', 'Stepping stones #335', [0, .9, 0], 24);
    const man = s.P.h.root;
    // wet socks: water pouring off his boots, and a puddle
    const wet = G(...N(14, i => up(circ(.045, 10), '#7cc4ea', 0, 0, 0, .03))); man.add(wet); const pud = lie(circ(.55, 26, .08), '#7cc4ea', 0, -.02, .1, .03); man.add(pud);
    const come = guest(s, 'h', { x: 540, y: 520, h: 160 });
    return t => { sg(t);
      for (const f of wave) f.o.position.set(((f.x + t * f.v + 6.5) % 13) - 6.5, -.04, f.z);
      const W = where(t);
      stone.forEach((q, i) => { q.gold.visible = (t >= w(9, 'furthest', -.3) && t < s.u[9].s && i <= 4 && t >= w(9, 'furthest', -.3) + i * .08) || (t >= s.u[9].s && [0, 1, 4, 7].includes(i)) || (t >= w(2, 'number') && t < w(3, 'fewest') && t >= w(2, 'number') + i * .15 && t < w(2, 'number') + i * .15 + .4) || (t >= w(3, 'last') && t < s.u[3].s && i === 7); q.o.position.y = hop(t, w(2, '8') + i * .08, .35, .3); });
      drops.forEach((L, n) => { const sp = splashes[n], a = t - sp.t; L.forEach((o, i) => { o.visible = a > 0 && a < .7; if (!o.visible) return; const an = i / 12 * TAU; o.position.set(sp.x + cos(an) * (.35 + a * 1.1), .15 + a * (2.4 + (i % 3) * .5) - 4.4 * a * a, sin(an) * .7); }); });
      wet.visible = pud.visible = t >= s.gst; wet.children.forEach((o, i) => { const q = (t * 1.3 + i * .173) % 1; o.position.set((i % 2 ? 1 : -1) * (.14 + (i % 3) * .07), .42 * (1 - q * q), .25 + (i % 4) * .03); o.scale.set(1, 1.6, 1); });
      come(t); if (t < s.gst) { man.visible = t > 1.5; man.quaternion.identity(); man.rotation.y = W.air > 0 ? .8 : 0; man.scale.setScalar(.72); man.position.set(...W.p); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.3) return;
    J.forEach((v, i) => { const p = P([SX(i), -.12, .62]); k.disc(String(v), p[0], p[1] + 6, 45, 'w', { k: cl((t - 2.3 - i * .05) / .3), tc: '#3a2216' }); });
    const jump = (a, b, at, c, h, o = {}) => { const q = cl((t - at) / .4); if (q > 0) k.path(arc(a, b, h), c, o.w || 12, { k: q, dash: o.dash }); };
    const apex = (a, b, h) => P([(SX(a) + SX(b)) / 2, (top(a) + top(b)) / 2 + h, 0]);
    // what the number means
    if (t > s.wt(2, 'furthest') - .1 && t < s.u[2].s) { const a = s.wt(2, 'furthest') - .1; jump(0, 1, a, 'g', 1.0); jump(0, 2, a + .25, 'g', 1.9); if (t > a + .5) k.tag('from a 2: 1 or 2 stones', P([SX(2), 3.6, 0]), 'g', { k: cl((t - a - .5) / .3), z: 52 }); }
    const last = P([SX(7), 1.9, 0]); if (t > s.wt(3, 'last') - .1 && t < s.u[3].s) k.arrow(last[0], last[1] - 130, last[0], last[1], 'r', 16, { k: cl((t - s.wt(3, 'last') + .1) / .3), h: 44 });
    // always jumping as far as you can
    if (t > T.HOP[0][0] && t < s.u[5].s) { jump(0, 2, T.HOP[0][0], 'r', 1.5); jump(2, 3, T.HOP[1][0], 'r', 1.0);
      [['1', 2, s.wt(5, '1')], ['1#2', 3, s.wt(5, '1#2')]].forEach(([, i, a]) => { if (t < a - .1) return; const p = P([SX(i), top(i) + 2.3 + (i - 2) * .7, 0]); k.tag('only 1', p, 'r', { k: cl((t - a + .1) / .25), z: 48 }); }); }
    // two ways to start, looking one jump further
    const a0 = s.wt(6, 'look') - .1, a1 = s.wt(6, 'after') - .4;
    if (t > a0 && t < s.u[6].s) { jump(0, 2, a0, 'r', 1.4); jump(2, 3, a0 + .5, 'r', 1.0, { dash: [24, 18] }); jump(0, 1, a1, 'g', 2.6); jump(1, 4, a1 + .5, 'g', 3.3, { dash: [24, 18] });
      if (t > a0 + .9) k.tag('gets here', P([SX(3), -1.2, 0]), 'r', { k: cl((t - a0 - .9) / .3), z: 46 }); if (t > a1 + .9) k.tag('gets further', P([SX(4) + .3, -2.1, 0]), 'g', { k: cl((t - a1 - .9) / .3), z: 46 }); }
    // the good way
    if (t > s.u[6].s) { const h = [2.1, 2.5, 2.5]; [[0, 1, T.HOP[3][0]], [1, 4, T.HOP[4][0]], [4, 7, T.HOP[5][0]]].forEach(([a, b, at], i) => { if (t > s.wt(9, 'With') - .1 && t < s.u[9].s && i === 2) return; jump(a, b, at, 'g', h[i]); if (t > s.wt(10, '3') - .6 + i * .2) { const p = apex(a, b, h[i]); k.disc(String(i + 1), p[0], p[1], 46, 'n', { k: cl((t - s.wt(10, '3') + .6 - i * .2) / .3), tc: '#ffffff' }); } }); }
    // with two jumps the 4 is the furthest
    const t9 = s.wt(9, 'furthest') - .3; if (t > t9 && t < s.u[9].s) { [5, 6, 7].forEach((i, n) => { const p = P([SX(i), top(i) + .35, 0]); k.cross(p[0], p[1], 40, 'r', cl((t - t9 - .2 - n * .1) / .3), 15); }); k.tag('2 jumps: up to here', P([SX(3), -1.4, 0]), 'g', { k: cl((t - t9) / .3), z: 52 }); }
  },
});

// ------------------------------------------------------------------ 357 · crumpled up map. The park is W by D; the map is half size, centred at MC, so one point lands on itself at STAY
const PW = 3.2, PD = 3.6, M = .5, MC = [.5, -.7], STAY = [MC[0] / (1 - M), MC[1] / (1 - M)];
const TREES = [[-2.5, -2.7], [-1.9, -2.9], [-2.6, -1.9], [2.4, 2.4], [1.8, 2.9], [2.6, 1.6], [-2.4, 2.8], [2.5, -3.0], [.2, -3.0]];
const PATHS = [[[-3.2, 1.0], [3.2, .4]], [[-.6, -3.6], [.4, 3.6]]];
const POND = [-1.6, -.9, 1.0, .75], STAND = [1.75, -1.55, .55], PLAY = [-1.5, 2.0, .7];
// what colour the park is at a point, for the crumpled paper
const colourAt = (x, z) => { if (((x - POND[0]) / POND[2]) ** 2 + ((z - POND[1]) / POND[3]) ** 2 < 1.15) return '#4aa8e0'; if (Math.hypot(x - STAND[0], z - STAND[1]) < STAND[2] * 1.15) return '#e8503c'; if (abs(x - PLAY[0]) < PLAY[2] && abs(z - PLAY[1]) < PLAY[2]) return '#ffd23c'; for (const [a, b] of PATHS) { const dx = b[0] - a[0], dz = b[1] - a[1], q = cl(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); if (Math.hypot(x - a[0] - q * dx, z - a[1] - q * dz) < .32) return '#f0d9a6'; } if (TREES.some(p => Math.hypot(x - p[0], z - p[1]) < .42)) return '#2f8a55'; return abs(x) > PW - .25 || abs(z) > PD - .25 ? '#fff4dc' : '#a8d873'; };
// the park drawn flat: a sheet of map (pale) or the ground itself
const flatPark = (pale, y) => { const g = G(), c = pale ? ['#c4e592', '#f6e4b8', '#62b8ea', '#f2604a', '#ffd84c', '#4a9e62'] : ['#6fae48', '#d9b274', '#2f8fc4', '#c8392c', '#e8a82c', '#2f7a46'];
  const rc = (x0, z0, x1, z1, col, h) => lie([[x0, -z1], [x1, -z1], [x1, -z0], [x0, -z0]], col, 0, h, 0, .004);
  g.add(rc(-PW, -PD, PW, PD, c[0], y));
  for (const [a, b] of PATHS) { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = -dz / L * .27, nz = dx / L * .27; g.add(lie([[a[0] + nx, -a[1] - nz], [a[0] - nx, -a[1] + nz], [b[0] - nx, -b[1] + nz], [b[0] + nx, -b[1] - nz]], c[1], 0, y + .006, 0, .004)); }
  g.add(lie(circ(1, 30, .04).map(([x, q]) => [x * POND[2], q * POND[3]]), c[2], POND[0], y + .012, POND[1], .004), lie(circ(STAND[2], 8), c[3], STAND[0], y + .012, STAND[1], .004), lie(circ(STAND[2] * .45, 8), '#fff4dc', STAND[0], y + .018, STAND[1], .004), rc(PLAY[0] - PLAY[2], PLAY[1] - PLAY[2], PLAY[0] + PLAY[2], PLAY[1] + PLAY[2], c[4], y + .012));
  if (pale) for (const [x, z] of TREES) g.add(lie(circ(.36, 16, .08), c[5], x, y + .016, z, .004));
  return g; };
// a sheet of map screwed up by k (0 flat, 1 a ball), centred on its own middle
const sheet = (k, seed) => { const nx = 14, nz = 16, r = rng('crumple' + seed), hx = PW * M, hz = PD * M;
  const V = N(nz + 1, j => N(nx + 1, i => { const x = -hx + i / nx * 2 * hx, z = -hz + j / nz * 2 * hz, a = Math.atan2(z / hz, x / hx), d = Math.max(abs(x / hx), abs(z / hz)), th = d * PI * .93, q = 1.0 * (.72 + r() * .55); const ball = [sin(th) * cos(a) * q, cos(th) * q * .85, sin(th) * sin(a) * q]; const n = k * (1 - k) * 1.6 + k * .1; return [lerp(x, ball[0], k) + (r() - .5) * n * .5, lerp(0, ball[1] + .85, k) + r() * n * .7, lerp(z, ball[2], k) + (r() - .5) * n * .5]; }));
  const p = [], c = []; const tri = (a, b, d) => { const u = [a, b, d].map(([i, j]) => [-PW + i / nx * 2 * PW, -PD + j / nz * 2 * PD]); const col = new THREE.Color(colourAt((u[0][0] + u[1][0] + u[2][0]) / 3, (u[0][1] + u[1][1] + u[2][1]) / 3)); for (const [i, j] of [a, b, d]) { p.push(...V[j][i]); c.push(col.r, col.g, col.b); } };
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { tri([i, j], [i, j + 1], [i + 1, j]); tri([i + 1, j], [i, j + 1], [i + 1, j + 1]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return new THREE.Mesh(g, mat('#ffffff', { ds: true })); };
// where the copy n sheets down lies: centre and half sizes on the ground
const nest = n => { let c = [0, 0]; for (let i = 0; i < n; i++) c = [MC[0] + M * c[0], MC[1] + M * c[1]]; return { c, hx: PW * M ** n, hz: PD * M ** n }; };
F.QQ357 = lesson({
  skin, n: 12, ask: 3, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: look([.66, .84, .94], [.84, .92, .86], { key: [1.14, 1.12, 1.06] }), post: paper, music: 'quirky*.55', cy: [830, 920, 660], y0: 992, rowZ: 46, rowH: 60,
  cast: { r: ['s4 h:mop/brown t:tee/teal l:khaki f:brown nomark hat:bucket/red', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 11: 'r:sad+hold' },
  facts: [['2@map', '', 'a map of the park'], ['2@ball', '', 'screwed up, dropped', 'g'], ['3@above', 'a point', 'above its place?', 'b']],
  work: [['5@exact', 'the map has a copy of itself'], ['7@close', 'boxes close in on {g|1 point}'], ['8@tear', 'no tear: neighbours stay together'], ['9@Brouwer', 'Brouwer: 1 point stays put']], answer: ['10@yes', 'yes, always'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the park itself
    s.add(lie([[-12, -18], [12, -18], [12, 18], [-12, 18]], '#4f8f3a', 0, -.3, 0), lie([[-PW - .22, -PD - .22], [PW + .22, -PD - .22], [PW + .22, PD + .22], [-PW - .22, PD + .22]], '#d8b98a', 0, -.2, 0), flatPark(false, -.12));
    const tree = (x, z, k = 1) => { const o = G(B(.11, .34, .08, '#6b3f22'), up(circ(.38, 30, .08), '#256b3c', 0, .58, -.03), up(circ(.32, 30, .08, 2), '#3f9a46', -.02, .6, .04)).at(x, -.1, z); o.rotation.x = -.5; o.scale.setScalar(k); s.add(o); };
    for (const [x, z] of TREES) tree(x, z); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; tree(5 * cos(a), 6.2 * sin(a), 1.3); }
    s.add(C(.34, .4, .3, '#fff4dc', STAND[0], -.1, STAND[1], 8), C(0, .55, .35, '#c8392c', STAND[0], .2, STAND[1], 8));
    for (let i = -8; i <= 8; i++) s.add(G(up([[-.1, 0], [.1, 0], [.1, .42], [0, .55], [-.1, .42]], '#fff4dc')).at(i * .42, -.2, 4.35), G(up([[-.1, 0], [.1, 0], [.1, .42], [0, .55], [-.1, .42]], '#fff4dc')).at(i * .42, -.2, -4.3));
    // the flat map, the copies inside it, and the stages of screwing it up
    const map = G(lie([[-PW - .18, -PD - .18], [PW + .18, -PD - .18], [PW + .18, PD + .18], [-PW - .18, PD + .18]], '#fffdf7', 0, -.02, 0, .01), flatPark(true, 0)); map.scale.set(M, 1, M); s.add(map);
    const shadow = lie(circ(1, 30), '#2c4a22', 0, .0, 0, .006); s.add(shadow);
    const copy = N(5, i => { const n = i + 2, q = nest(n), o = G(lie([[-PW - .25, -PD - .25], [PW + .25, -PD - .25], [PW + .25, PD + .25], [-PW - .25, PD + .25]], '#e8442c', 0, -.01, 0, .006), flatPark(true, 0)); o.position.set(q.c[0], .04 + i * .03, q.c[1]); o.scale.set(M ** n, 1, M ** n); s.add(o); return o; });
    const STG = [.28, .52, .76, 1], crum = STG.map((k, i) => { const m = sheet(k, 3 + i); s.add(m); return m; }), alt = [11, 12].map(n => { const m = sheet(1, n); s.add(m); return m; });
    const pin = G(C(.035, .035, 2.6, '#3a2216', 0, -.1, 0, 8), S(.24, '#ff3b2f', 0, 2.6, 0, 2), S(.07, '#ffffff', -.08, 2.68, .18, 1)); s.add(pin);
    const ring = G(...N(20, i => B(.12, .05, .07, '#ff3b2f', .42, 0, 0).rz(0))); ring.children.forEach((o, i) => { const a = i / 20 * TAU; o.position.set(.36 * cos(a), 0, .36 * sin(a)); o.rotation.y = -a + PI / 2; }); s.add(ring);
    // ---- times
    const tS = w(2, 'Screw', -.1), tD = w(2, 'drop', -.1), tF = w(5, 'flat', -.45), tBox = w(6, 'box', -.15), tc = [w(6, 'copy', -.2), w(6, 'tinier', -.2), w(7, 'smaller', -.1), w(7, 'smaller', .45), w(7, 'close', .1)];
    const tPin = w(7, 'point', -.1), t8 = w(8, 'Now', -.1), tS2 = w(8, 'screw', -.1), t9 = w(9, 'move', -.6);
    const crumpleAt = t => { if (t < tS) return 0; if (t < tF) return cl((t - tS) / .8); if (t < tS2) return 1 - cl((t - tF) / .7); return cl((t - tS2) / .9); };
    s.T = { tF, tBox, tc, tPin, tS2, t9, tD };
    s.sfx.push({ n: 'paper', t: tS, g: .8 }, { n: 'thud', t: tD + .6, g: .5 }, { n: 'paper', t: tF, g: .6 }, ...tc.map((t, i) => ({ n: 'pop', t, g: .35 })), { n: 'ding', t: tPin, g: .5 }, { n: 'paper', t: tS2, g: .8 });
    const rest = { at: [0, 0, 0], az: 0, el: 60, fov: 34, h: 17.4 }, zoom = { ...rest, at: [STAY[0] * .85, 0, STAY[1] * .85], h: 7.2 };
    orbit(s, [...keys([0, .3, -.8], 60, rest, 15.2, 3, 5), [6 + '@tiny', { ...rest, at: [MC[0], 0, MC[1]], h: 11 }, 1.2], [7, zoom, 1.6], ['8+-.3', rest, 1.1]], .08);
    const sg = signboard(s, 'OLIVER WYMAN', 'Crumpled up map #357', [0, .3, -.8], 60);
    const man = s.P.r.root; man.add(G(B(.82, .6, .03, '#fffdf7', 0, -.02, 0), G(flatPark(true, 0).rx(PI / 2)).at(0, .28, .05).sc(.11, .075, .11)).at(0, .48, .5));
    const come = guest(s, 'r', { x: 420, y: 560, h: 195 });
    return t => { sg(t);
      const k = crumpleAt(t), up_ = t < tD ? eio((t - tS) / .5) * 1.5 + (t > tS - .1 ? 0 : 0) : 0, fall = t >= tD ? cl((t - tD) / .6) : 0;
      // where the middle of the sheet is
      const drop = t < tD ? up_ : t < tF ? 1.5 * (1 - fall * fall) + hop(t, tD + .6, .3, .25) : 0;
      const at = t >= tS2 ? [lerp(MC[0], STAY[0] - .35, k), 0, lerp(MC[1], STAY[1] + .4, k)] : [MC[0], drop, MC[1]];
      const flat = k < .02; map.visible = flat; map.position.set(MC[0], .0, MC[1]);
      const st = flat ? -1 : Math.min(3, Math.floor(k * 4));
      const vary = t >= t9 && t < s.u[9].s ? Math.floor((t - t9) / .45) % 3 : 0;
      crum.forEach((m, i) => { m.visible = i === st && !(i === 3 && vary); m.position.set(...at); });
      alt.forEach((m, i) => { m.visible = st === 3 && vary === i + 1; m.position.set(...at); });
      shadow.visible = !flat && at[1] > .1; shadow.position.set(at[0], 0, at[2]); shadow.scale.setScalar(Math.max(.01, 1.5 - at[1] * .4));
      copy.forEach((o, i) => { const q = cl((t - tc[i]) / .35); o.visible = q > 0 && t < tS2; const n = i + 2, c = nest(n); o.scale.set(M ** n * Math.max(.01, back(q)), 1, M ** n * Math.max(.01, back(q))); o.position.set(c.c[0], .04 + i * .03, c.c[1]); });
      const pq = t >= tPin ? back(cl((t - tPin) / .4)) : 0; pin.visible = pq > 0; pin.position.set(STAY[0], (1 - cl((t - tPin) / .3)) * 2, STAY[1]); pin.scale.setScalar(Math.max(.01, t < tS2 ? lerp(1, .55, eio((t - tPin + .6) / .8)) : 1));
      ring.visible = t >= w(9, 'point', -.2) && t < s.u[10].s; ring.position.set(STAY[0], 2.45, STAY[1]); ring.scale.setScalar(1.3 + .25 * sin(t * 6));
      come(t); if (t < s.gst) { man.visible = t > 1.5; man.quaternion.identity(); man.rotation.set(-.6, .2, 0); man.scale.setScalar(.8); man.position.set(-2.35, 0, 1.85); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.3) return;
    const box = (n, c, q, y = .2, wd = 10, dash) => { if (q <= 0) return; const b = nest(n), m = 0; const C_ = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([a, d]) => [b.c[0] + a * b.hx, y, b.c[1] + d * b.hz]); k.path(C_, c, wd, { k: q, dash }); };
    const q3 = s.wt(3, 'point') - .1;
    if (t > q3 && t < s.u[3].s) { const p = P([MC[0] + .1, 2.1, MC[1]]), g = P([MC[0] + .1, -.1, MC[1]]); k.seg(p[0], p[1], g[0], lerp(p[1], g[1], cl((t - q3) / .5)), 'r', 9, { dash: [18, 16] }); k.disc('?', p[0], p[1], 56, 'r', { k: cl((t - q3) / .3), tc: '#ffffff' }); }
    if (t > s.wt(5, 'whole') - .1 && t < s.u[5].s) k.tag('shows the whole park', P([0, 0, -4.1]), 'w', { k: cl((t - s.wt(5, 'whole') + .1) / .3), z: 52 });
    const a = s.wt(5, 'exact') - .1; if (t > a && t < s.u[6].s) { box(1, 'r', cl((t - a) / .5), .15, 12, [26, 18]); if (t < s.u[5].s) k.tag('the ground under it', P([MC[0], .3, MC[1] + 2.35]), 'r', { k: cl((t - a - .2) / .3), z: 50 }); }
    if (t > T.tBox && t < T.tc[0] + .3) { box(2, 'g', cl((t - T.tBox) / .5), .2, 14); k.tag('that bit, on the map', P([nest(2).c[0], .3, nest(2).c[1] + 1.45]), 'g', { k: cl((t - T.tBox) / .3), z: 46 }); }
    if (t >= s.wt(7, 'exactly') - .1 && t < s.u[7].s) { const p = P([STAY[0], 1.45, STAY[1]]); k.tag('says here = is here', [p[0], p[1] - 120], 'g', { k: cl((t - s.wt(7, 'exactly') + .1) / .3), z: 54 }); }
    if (t > s.wt(8, 'pulled') - .2 && t < s.u[8].s) k.tag('no rips', P([MC[0], 3.3, MC[1]]), 'b', { k: cl((t - s.wt(8, 'pulled') + .2) / .3), z: 54 });
    if (t > s.wt(9, 'point') - .1 && t < s.u[10].s) { const p = P([STAY[0], 2.6, STAY[1]]); k.tag('this one stays', [p[0] - 30, p[1] - 90], 'r', { k: cl((t - s.wt(9, 'point') + .1) / .3), z: 54 }); }
    if (t > s.wt(10, 'yes') && t < s.u[10].s) { const p = P([STAY[0], 2.6, STAY[1]]); k.tick(p[0] + 100, p[1], 46, 'n', cl((t - s.wt(10, 'yes')) / .35), 18); }
  },
});
export default F;
