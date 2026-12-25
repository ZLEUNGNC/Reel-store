// The normal 3D quant reels (440 and 395 are in formats/scenes.mjs): clean shapes, one idea, every length drawn on and left there. core/lesson.mjs runs the banner, facts, question, pause and working.
import { U, PR, randSpec, wpos, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, THREE, rr } from '../core/base2.mjs';
import { lesson, view, guest, place, mouth, intro, plate, hs } from '../core/lesson.mjs'; import * as SK from '../core/skins.mjs';
const L3 = {};
// ------------------------------------------------------------------ 204 · tightrope. One unit is 10 metres
L3.QQ204 = lesson({
  skin: SK.light, n: 13, ask: 5, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'day', look: { bgt: [.33, .60, .95], bgb: [.80, .91, 1], key: [1.2, 1.12, .98], bloom: .08 }, music: 'lofi*.7', cy: [800, 930, 632],
  facts: [['2@80', 'rope', '80 m', 'g'], ['3@50', 'towers', '50 m', 'b'], ['4@10', 'lowest point', '10 m', 'n']],
  work: [['7@half', 'half the rope = 80 ÷ 2 = {g|40 m}'], ['8@50', 'drop = {b|50}', '8@10', ' − {n|10}', '8@40', ' = {b|40 m}'], ['9@40', '{g|40 m} rope, {b|40 m} drop: straight down'], ['10@gap', 'both halves straight down: no gap']],
  answer: ['11@0', '0 metres apart'],
  cast: { g: ['s3 h:crop/brown t:stripe/red/white l:navy f:black mo:brown nomark', 0, 0, 0, { to: 'cam', y: 1.02, arm: 'both' }] },
  acts: { 1: 'g:focus', 2: 'g:focus+both', 5: 'g:think+both', 7: 'g:neutral+both', 10: 'g:worry+both, g:shock+rest@gap', 11: 'g:flat+rest', 12: 'g:flat+rest', 13: 'g:smile+rest' },
  set(s) {
    const H = 5, X0 = 2.0; s.add(B(60, .3, 30, '#8ecb6c', 0, -.3, 0), B(60, .02, 3.2, '#e8dcb4', 0, 0, .9));
    const tw = [-1, 1].map(q => { const o = G(...N(5, i => R(1.16, .98, 1.16, i % 2 ? '#f08a4e' : '#e8743a', 0, i + .01, 0, .03)), ...N(5, i => [-.3, .3].map(x => B(.26, .44, .02, '#ffe9c7', x, i + .3, .585))), B(1.3, .12, 1.3, '#fff6e6', 0, H, 0), B(1.3, .1, 1.3, '#8c4224', 0, 0, 0)); s.add(o); return o; });
    const NS = 30, wire = N(NS, () => { const r = rod([0, 0, 0], [0, 1, 0], .034, '#2a2d3a', 6); s.add(r); return r; }); const pole = G(rod([-.95, 0, 0], [.95, 0, 0], .02, '#fff6e6'), S(.055, '#e0383e', -.95, 0, 0), S(.055, '#e0383e', .95, 0, 0)); s.prop('pole', pole, [-.15, 0, .05, 0, 0, 0]);
    const k0 = intro(s, plate('AMAZON', 'Tightrope #204', 3.5, 2.15, { bg: '#141b26', frame: '#ff9f1c', rule: '#ff9f1c', res: 520 }), 0, 6.6, 2);
    const t0 = s.wt(10, 'no') - .5, t1 = t0 + 1.5; s.shut = t => cl((t - t0) / (t1 - t0)); s.W = t => lerp(X0, .035, ei(s.shut(t))); s.f = (t, x) => { const W = s.W(t), u = abs(x / W); return 1 + (H - 1) * u ** lerp(2, 2, 1); }; s.sfx.push({ n: 'slide', t: t0, g: .5 }, { n: 'thud', t: t1 - .05, g: .9 });
    view(s, [k0, [{ t: .95 }, [0, 3.0, 20], [0, 2.62, 0], 34, 1.7], [5, [0, 3.0, 23.5], [0, 2.62, 0], 34, 1], ['7+-.8', [0, 3.1, 25.2], [0, 2.62, 0], 34, 1]]);
    return t => {
      const W = s.W(t), q = s.shut(t); tw.forEach((o, i) => o.position.set((i ? 1 : -1) * (W + .58), 0, 0)); const f = x => 1 + (H - 1) * (x / W) ** 2; for (let i = 0; i < NS; i++) { const a = -W + 2 * W * i / NS, b = -W + 2 * W * (i + 1) / NS; setRod(wire[i], [a, f(a), .62], [b, f(b), .62]); }
      const g = s.P.g, sq = q >= 1 ? 1 - .4 * bounce((t - t1) / .5) : 1; g.root.scale.set(.62 * sq, .62 * (1 + (1 - sq) * .25), .62); g.root.position.set(0, 1.02, .62 + (q > .8 ? .25 * (q - .8) / .2 : 0)); g.root.rotation.z = q > 0 ? 0 : .03 * sin(t * 1.7); pole.rotation.z = -.07 * sin(t * 1.7 + .4); pole.visible = q < .5;
    };
  }, hold0: { g: 'pole' },
  draw(k) {
    const { t, s, on, past, at } = k, W = s.W(t), H = 5, z = .62, f = x => 1 + (H - 1) * (x / W) ** 2, pts = (a, b) => N(25, i => { const x = lerp(a, b, i / 24) * W; return [x, f(x), z]; }); const q = s.shut(t);
    // what we're told: rope, towers, lowest point. All stay until the end
    if (!past(7)) k.path(pts(-1, 1), 'g', 11, { k: eio(on('2@rope', 1.1)) }); else { k.path(pts(0, 1), '#d9a35c', 11); k.path(pts(0, -1), 'g', 13, { k: 1 }); }
    if (!past('7@half')) k.tag('80 m', [W * .66, f(W * .66), z], 'g', { k: on('2@80', .3), dx: -96 });
    const xt = -(W + .58); k.dim([xt, 0, z], [xt, H, z], '50 m', 'b', { k: on('3@50', .7), at: .3 });
    k.dim([.52, .02, .9], [.52, 1, .9], '10 m', 'n', { k: on('4@10', .5), dx: 88 }); if (q < .1) k.line([.0, 1, .9], [.52, 1, .9], 'n', 5, { dash: [4, 14], k: on('4@10', .3), casing: null });
    if (past(5)) k.dim([-W, -.0, 1.5], [W, -.0, 1.5], q > .98 ? '' : '?', 'r', { k: on(5, .6), a: 1 - cl((q - .7) / .2), at: .27, dy: -46 });
    if (q >= 1) k.tag('0 m', [0, .42, 1.3], 'r', { k: cl((t - at(11) + .4) / .3), z: 60 });
    // each half is 40 m, and drops 40 m
    if (past('7@half')) { for (const d of [-1, 1]) k.tag('40 m', [d * W * .8, f(W * .8), z], 'g', { k: on('7@40', .3), dx: d * lerp(-90, 96, eio(q * 1.4 - .4)), a: d > 0 ? 1 : 1 - cl((q - .5) / .3) }); }
    if (past('8@starts')) { const xd = -W + .0; k.line([xd, H, z + .1], [xd, 1, z + .1], 'b', 13, { k: eio(on('8@starts', 1.4)), a: 1 }); k.line([xd, 1, z + .1], [0, 1, z + .1], 'b', 5, { dash: [4, 15], casing: null, k: on('8@ends', .5), a: 1 - cl(q * 4) }); k.tag('40 m', [xd, 3, z + .1], 'b', { k: on('8@40', .3), dx: 0, a: 1 - cl((q - .75) / .2) }); }
    if (past('9@straight') && q < .2) { const u = eio(on('9@straight', .9)), th = lerp(.52, 0, u); k.line([-W, H, z + .2], [-W + sin(th) * 4, H - cos(th) * 4, z + .2], 'g', 13, { a: cl(on('9@straight', .2)) }); }
  },
});
// ------------------------------------------------------------------ 35 · fastest riders. A 5 by 5 board: one colour is one group, front row = fastest
L3.QQ35 = lesson({
  skin: SK.light, n: 12, ask: 4, feats: ['Brainteasers', 'OA leaderboards', 'Interview questions'], mood: 'day', look: { sun: [-.5, 1, .45], key: [.92, .88, .8], sky: [.42, .45, .54], ground: [.34, .34, .38], bgt: [.70, .83, .97], bgb: [.70, .83, .97], bloom: .04, vig: .06 }, music: 'funk*.55', cy: [800, 910, 668], y0: 1010,
  facts: [['2@25', 'riders', '25', 'b'], ['3@5', 'per race', '5', 'b'], ['3@stopwatch', '', 'order only, no times', 'r']],
  cast: { r: ['s6 h:buzz/dark t:tee/gold l:char f:white nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 11: 'r:nerv+pointup' },
  work: [['6@races', '5 groups race once', { r: ['6@races', '{b|5}'] }], ['7@Race', 'race the 5 winners', { r: ['7@winners', '{b|1}'] }], ['8@cross', '3 faster riders ahead = out'], ['10@last', 'race the last 5', { r: ['10@race', '{b|1}'] }]], answer: ['10@7', '5 + 1 + 1 = 7 races'],
  set(s) {
    const Z = .92, GC = ['#2f5bff', '#e2541b', '#17914c', '#8a4fd0', '#e0a100'], C0 = [2, 0, 4, 1, 3], R0 = [[3, 0, 4, 2, 1], [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [2, 3, 1, 4, 0], [0, 2, 4, 1, 3]];
    s.add(B(90, .1, 70, '#b9d5f5', 0, -.36, 0, { cast: false }), R(5.1, .26, 5.1, '#ffffff', 0, -.26, 0, .12), R(4.86, .02, 4.86, '#aebfda', 0, 0, 0, .01));
    const tiles = N(25, i => { const m = R(.84, .06, .84, '#eef3fb', 0, 0, 0, .05); m.position.set((i % 5 - 2) * Z, .02, (Math.floor(i / 5) - 2) * Z); s.add(m); m.c0 = [m.material.r, m.material.g, m.material.b]; return m; });
    const skin = ['s2', 's5', 's1', 's7', 's3', 's6', 's4'], hair = ['buzz/black', 'buzz/brown', 'buzz/blond', 'buzz/ginger', 'buzz/dark'], TC = ['royal', 'orange', 'green', 'purple', 'gold'];
    const ID = s.ID = []; for (let i = 0; i < 5; i++) for (let p = 0; p < 5; p++) { const e = s.extra(`${skin[(i * 3 + p) % 7]} h:${hair[(i + p * 2) % 5]} t:tee/${TC[i]} l:char f:white nomark`, 0, 0, 0, { sc: .58, act: 'still' }); G(S(.285, GC[i], 0, .19, -.02, 2).sc(1, .7, .95), R(.5, .04, .14, shade(GC[i], .78), 0, .14, .22, .015), R(.07, .03, .42, '#ffffff', 0, .37, -.02, .01)).in(e.h); ID.push({ i, p, e }); }
    // the slowest of all 25 has a question
    G(S(.285, GC[4], 0, .19, -.02, 2).sc(1, .7, .95), R(.5, .04, .14, shade(GC[4], .78), 0, .14, .22, .015), R(.07, .03, .42, '#ffffff', 0, .37, -.02, .01)).in(s.P.r.head); let last = null;
    const crown = G(C(.21, .19, .1, '#ffc52e', 0, 0, 0, 12), ...N(6, i => C(0, .055, .13, '#ffc52e', cos(i * TAU / 6) * .17, .1, sin(i * TAU / 6) * .17, 4))); s.add(crown); const k0 = intro(s, plate('OPTIVER', 'Fastest riders #35', 4.4, 2.15, { bg: '#f0562a', c: '#ffffff', d: .1, ly: .36, lw: .82, fz: .1, res: 480 }), 0, 7.6, 4, { up: 9 });
    const w = (n, q, o = 0) => s.wt(n, q) + o; const A = s.A7 = { sort: w(6, 'races') + .5, line: w(6, 'finished') - .4, six: w(7) + .1, col: w(7, 'winners') + .25, king: w(7, 'fastest') - .1, a4: w(8, 'cross') + .5, bc: w(8, 'faster') + .1, last: w(10, 'last') - .1, top: w(10, 'top') };
    // when each rider is crossed out (if ever): three people are certainly faster
    const off = (i, p) => i + p <= 2 ? 1e9 : (i === 0 ? A.a4 + (p - 3) * .16 : i >= 3 ? A.a4 + .5 + (i - 3) * .3 + p * .1 : A.bc + .7 + (i - 1) * .35 + p * .12); s.off = off; for (const { i, p } of ID) { const o = off(i, p); if (o < 1e8) s.sfx.push({ n: 'pop', t: o, g: .22 }); } for (let i = 0; i < 5; i++) s.sfx.push({ n: 'swish', t: A.sort + i * .3, g: .4 }); s.sfx.push({ n: 'slide', t: A.col, g: .4 }, { n: 'whistle', t: A.six + .3, g: .3 }, { n: 'whistle', t: A.last + .2, g: .3 });
    s.rpos = (i, p, t) => { const a = A.sort + C0[i] * .3, kr = eio((t - a) / .7), kc = eio((t - A.col) / .9); return [(lerp(C0[i], i, kc) - 2) * Z, (lerp(R0[i][p], p, kr) - 2) * Z, kr, kc]; };
    view(s, [k0, [{ t: .95 }, [-.0, 13.2, 11.4], [-.0, .1, .1], 34, 1.9], [4, [0, 13.9, 12.0], [0, .1, .1], 34, 1], ['6+-.8', [-.14, 17.0, 13.6], [-.14, .1, .06], 34, 1.1]], .2); last = guest(s, 'r', { x: 780, y: 640, h: 235, roll: -.05 });
    return t => { last(t);
      const demo = cl((t - w(3, '5') + .1) / .3) * (1 - cl((t - w(4)) / .3)); const five = (i, p) => i + p > 0 && i + p <= 2;
      for (const { i, p, e } of ID) { const [x, z, kr, kc] = s.rpos(i, p, t), o = off(i, p), g = cl((t - o) / .4); let y = .08; y += .22 * sin(PI * kr) + (p === 0 ? .34 * eio((t - A.six) / .4) * (1 - eio((t - A.king - .9) / .5)) : 0) + .12 * sin(PI * kc); if (C0[i] === 2) y += demo * .14 * abs(sin(t * 10 + p)); if (five(i, p)) y += .3 * eio((t - A.last) / .4) * (1 - eio((t - A.top) / .5) * (i + p === 2 && !(i === 1 && p === 1) ? 0 : 0)); e.position.set(x, y, z); e.scale.setScalar(.58); e.visible = g < .5; }
      tiles.forEach((m, q) => { const col = q % 5, row = Math.floor(q / 5); let c1 = m.c0; const set = (h, k) => { const n = parseInt(h.slice(1), 16), v = [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; c1 = c1.map((x, i) => lerp(x, v[i], k)); }; if (t > A.col + .9) { const o = off(col, row); if (o < 1e8) set('#c9cfdb', cl((t - o) / .4)); else if (col + row === 0) set('#ffd25a', cl((t - A.king) / .3)); else set('#9ccbff', cl((t - w(9, '5') + .1) / .4)); } if (demo && col === 2) set('#a9ccff', demo); [m.material.r, m.material.g, m.material.b] = c1; });
      const [x, z] = s.rpos(0, 0, t), ck = back((t - A.king) / .35); crown.visible = t > A.king; crown.position.set(x, 1.15 + s.ID[0].e.position.y, z - .02); crown.scale.setScalar(.66 * Math.max(.01, ck));
    };
  },
  draw(k) {
    const { t, s, P, on, past, at } = k, A = s.A7, Z = .92; if (t < s.M.q) k.tag('1 race', [0, .1, 2.72], 'b', { k: on('3@5', .3), dy: 6, z: 46 }); const a = cl((t - A.line) / .3);
    // finishing places down the side
    if (a > 0) for (let p = 0; p < 5; p++) k.tag(['1st', '2nd', '3rd', '4th', '5th'][p], [-2.62, .1, (p - 2) * Z], 's', { k: a, z: 32, dx: -24 });
    // every race gets a number, and keeps it
    if (past('6@races')) for (let i = 0; i < 5; i++) { const [x] = s.rpos(i, 0, t), c = [2, 0, 4, 1, 3][i]; k.tag('race ' + (c + 1), [x, .1, 2.5], 'b', { k: cl((t - at('6@races') - c * .13) / .3), z: 30, dy: 8 }); }
    if (past(7)) k.tag('race 6', [2.62, .1, -2 * Z], 'b', { k: on('7@Race', .3), z: 32, dx: 26 });
    for (const { i, p } of s.ID) { const o = s.off(i, p); if (t < o || o > 1e8) continue; const q = P([(i - 2) * Z, .1, (p - 2) * Z]); k.cross(q[0], q[1], 25, 'r', cl((t - o - .1) / .3), 9); }
    if (past('9@5')) k.tag(past('10@last') ? 'race 7' : '5 left', [.25 * Z, .1, .55 * Z], 'b', { k: past('10@last') ? on('10@last', .3) : on('9@5', .3), z: 48 });
  },
});
// ------------------------------------------------------------------ 254 · lifejacket. 1 km = 3.2 units, the river does 3 km/h and you row at 6. Told from the bank first, then again from the water
const KM = 3.2;
L3.QQ254 = lesson({
  skin: SK.light, n: 14, ask: 5, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'day', look: { sun: [-.5, 1, .6], key: [1.16, 1.1, .98], bgt: [.47, .68, .40], bgb: [.60, .80, .50], bloom: .04 }, music: 'folk*.6', cy: [800, 920, 640], y0: 984, rowZ: 47, rowH: 63,
  facts: [['3@10', 'row on', '10 min', 'b'], ['3@hard', '', 'same effort back', 'n'], ['4@1', 'caught', '1 km on', 'g']],
  work: [['8@same', 'the river moves you both the same'], ['9@away', '{b|10 min} away', '9@back', ' + {n|10 min} back = 20 min'], ['10@kilometre', 'in 20 min the jacket went {g|1 km}'], ['11@20', '1 km in 20 min', '11@3', ' = {g|3 km} in 60 min']], answer: ['12@3', '3 km an hour'],
  cast: { r: ['s2 h:crop/brown t:stripe/red/white l:navy f:brown nomark', 0, 0, 0, { to: 'cam', arm: 'row', nolook: 1 }] }, acts: { 1: 'r:neutral+row', 3: 'r:neutral+row, r:shock+row@notice', 4: 'r:happy+row', 7: 'r:think+row', 10: 'r:happy+row', 13: 'r:cringe+rest', 14: 'r:nerv+rest' },
  set(s) {
    s.P.r.root.scale.setScalar(.6); const land = G(...[-1, 1].map(q => B(60, .3, 9, '#7ab85f', 0, -.22, q * 6.1)), ...[-1, 1].map(q => B(60, .1, .28, '#e2cf9b', 0, -.06, q * 1.7)), ...N(18, i => PR.tree(-13 + i * 1.6 + (i % 2) * .5, i % 2 ? -3.3 - (i % 3) * .5 : 3.6 + (i % 3) * .4, { h: .8 + (i % 3) * .15 }))), bridge = G(B(.42, .12, 4.2, '#e0a05a', 0, .92, 0), ...[-1, 1].map(q => B(.05, .16, 4.2, '#8a5a34', q * .2, 1.04, 0)), ...[-1.5, 1.5].map(z => B(.4, 1.3, .22, '#b9b2a6', 0, -.38, z))); land.add(bridge); s.add(land); s.land = land;
    const tex = (g, w, h) => { g.fillStyle = '#4fb0ee'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 5; for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo((i + .5) * w / 30, 0); g.lineTo((i + .5) * w / 30, h); g.stroke(); } g.strokeStyle = 'rgba(255,255,255,.28)'; for (const y of [.25, .5, .75]) { g.beginPath(); g.moveTo(0, h * y); g.lineTo(w, h * y); g.stroke(); } }; const water = texq(24, 3.2, tex, 0, 0, 0, 0, { res: 90 }).rx(-PI / 2); s.add(B(60, .1, 3.4, '#4fb0ee', 0, -.16, 0), water); water.position.y = -.05;
    const jk = G(T(.2, .085, '#ff7a1a', 0, .06, 0, 20).rx(PI / 2), ...N(4, i => B(.1, .19, .19, '#ffffff', .2 * cos(i * PI / 2), -.03, .2 * sin(i * PI / 2)).ry(-i * PI / 2))); jk.scale.setScalar(1.15); s.add(jk); const boat = G(poly([[-.72, .26], [.72, .26], [.46, -.05], [-.5, -.05]], .5, '#f4f1ec'), B(1.0, .04, .42, '#c98a4c', 0, .1, 0)), oars = [-1, 1].map(q => { const o = G(rod([0, 0, 0], [0, -.1, q * .8], .018, '#8a5a34'), B(.09, .02, .22, '#e0383e', 0, -.12, q * .8)); boat.add(o); o.position.set(.05, .3, q * .2); return o; }); s.add(boat); const k0 = intro(s, plate('DRW', 'Lifejacket #254', 3.4, 1.9, { bg: '#ffffff', c: '#16203a', c2: '#16203a', frame: '#1c5cff', res: 520 }), .8, 6, 6, { rx: -.5, up: 9 });
    // minutes gone since the jacket fell in. First from the bank, then again with the water standing still
    const w = (n, q, o = 0) => s.wt(n, q) + o, f0 = w(2, 'falls'), m1 = w(3, 'notice') + .2, m2 = w(4, 'catch') + .1, r0 = w(9, 'away') - .3, r1 = w(9, 'so') - .1, r2 = w(9, 'back') + .5; s.K = { f0, m1, m2, r0, r1, r2 }; const re = s.re = w(8) - .15; s.min = t => t < f0 ? (t - f0) * 1.6 : t < re ? (t < m1 ? 10 * cl((t - f0) / (m1 - f0)) : 10 + 10 * cl((t - m1) / (m2 - m1))) : t < r0 ? 0 : t < r1 ? 10 * cl((t - r0) / (r1 - r0)) : 10 + 10 * cl((t - r1) / (r2 - r1));
    s.wf = t => t > re ? 1 : 0; s.jx = m => m <= 0 ? 0 : KM * .05 * m; s.bx = m => m <= 0 ? -KM * .05 * m : m <= 10 ? -KM * .05 * m : -KM * .5 + KM * .15 * (m - 10); s.sfx.push({ n: 'splash', t: f0, g: .4 }, { n: 'oar', t: w(2, 'rowing'), g: .3 }, { n: 'oar', t: m1 + .2, g: .3 }, { n: 'pop', t: m2, g: .5 });
    const X0 = 2.2; view(s, [k0, [{ t: .95 }, [.8, 10.4, 16.2], [.8, 0, 0], 34, 1.8], [5, [.8, 10.6, 16.6], [.8, 0, 0], 34, 1], ['7+-.8', [.8, 10.8, 16.4], [.8, .1, 0], 34, 1.1], [{ t: s.u[12].s - .95 }, [2.6, 1.5, 4.3], [2.18, .42, -.42], 34, 1]], .15); const wear = s.u[12].s - .75; s.labA = t => 1 - cl((t - wear + .2) / .3); s.sfx.push({ n: 'pop', t: wear + .45, g: .5 });
    // from the water: the jacket stays put and the banks slide past
    s.off = t => s.wf(t) ? X0 - s.jx(s.min(t)) : 0;
    return t => { const m = s.min(t), o = s.off(t), sw = t > re ? cl((t - re) / .5) : 1; land.position.x = o; const flow = s.wf(t) ? 0 : (t * .55) % .8; water.position.x = flow; const jx = s.jx(m) + o, bx = s.bx(m) + o; jk.visible = t > f0; jk.position.set(jx, -.02 + .02 * sin(t * 3) + (t < f0 + .25 && t > f0 ? .9 * (1 - (t - f0) / .25) : 0), .42); jk.rotation.y = t * .3; const back_ = m > 10; const turn = eio(cl((m - 9.6) / .8)); boat.position.set(bx - (m >= 19.9 || m === 0 && t > re ? .0 : 0), .02 + .015 * sin(t * 2.6), -.42); boat.rotation.y = PI * (1 - turn); const mv = t < f0 || m > 0 && m < 20 ? 7 : 1.5; oars.forEach((q, i) => { q.rotation.y = .5 * sin(t * mv) * (i ? 1 : -1); }); const p = s.P.r.root; p.position.set(bx, -.42, -.42); p.rotation.y = (1 - turn) * -1.1 + turn * 1.1; const wq = cl((t - wear) / .5); if (wq > 0) { p.rotation.y = lerp(1.1, .25, eio(wq)); jk.position.set(lerp(jx, bx, eio(wq)), lerp(-.02, .3, eio(wq)) + .75 * sin(PI * wq), lerp(.42, -.42, eio(wq))); jk.rotation.y = 0; jk.scale.setScalar(lerp(1.15, .98, wq)); } };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, o = s.off(t), z = 1.45, K_ = s.K, m = s.min(t); const jx = s.jx(m) + o, bx = s.bx(m) + o;
    if (!s.wf(t)) { if (past('3@10')) { k.dim([0, 0, z], [-KM / 2, 0, z], '', 'b', { k: cl((m - 1) / 8) }); k.tag('10 min', [-KM / 4, 0, z], 'b', { k: on('3@10', .3), dy: 46, z: 46 }); } if (past('4@1')) k.dim([0, 0, -1.55], [KM, 0, -1.55], '1 km', 'g', { k: on('4@1', .6), dy: -50, z: 52 }); if (past('2@bridge')) k.tag('bridge', [0, 1.3, -2.1], 's', { k: on('2@bridge', .3), z: 38, dy: 20 }); if (past(5)) { k.arrow(...P([.75, 0, .62]).slice(0, 2), ...P([2.25, 0, .62]).slice(0, 2), 'r', 9, { k: on(5, .4) }); k.tag('? km/h', [1.45, 0, .62], 'r', { k: on(5, .3), dy: 50, z: 48 }); } }
    else { k.tag('bridge', [o, 1.3, -2.1], 's', { z: 38, dy: 20, k: 1 }); const a = on('8@same', .3); if (past('8@carries') && !past('9@away')) { const q = on('8@carries', .5); for (const [x, y, z_] of [[jx, .1, .95], [bx, .1, -1.05]]) { const p = P([x, y, z_]); k.arrow(p[0] - 60, p[1], p[0] + 130, p[1], 'r', 9, { k: q }); } }
      if (past('9@away')) { k.line([jx, 0, z], [jx - KM * cl(m / 10), 0, z], 'b', 9); k.tag('10 min', [jx - KM / 2, 0, z], 'b', { k: on('9@10', .3), dy: 46, dx: -112, z: 44 }); if (m > 10) { const p = P([jx - KM, 0, z + .32]), q = P([lerp(jx - KM, jx, (m - 10) / 10), 0, z + .32]); void p; void q; k.tag('+ 10 min', [jx - KM / 2, 0, z], 'n', { k: on('9@10#2', .3), dy: 46, dx: 112, z: 44 }); } }
      if (past('10@kilometre')) k.dim([o, 0, -1.55], [jx, 0, -1.55], '1 km', 'g', { k: on('10@kilometre', .6), dy: -50, z: 52 }); }
  },
});
export default L3;
