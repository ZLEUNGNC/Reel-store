// Paper, batch 5: a foggy moor seen from above, festival lanterns at dusk, ice on a river and a meadow of campfires (filter: paper). Runs on core/lesson.mjs
import { G, B, R, C, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade } from '../../core/base2.mjs'; import { mat } from '../../core/gfx.mjs'; import { lesson, orbit, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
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

// ------------------------------------------------------------------ 55 · lost in the fog. Lengths in km, R units to a km. (x, y) on the map is (x, -y - .18) on the ground
const A55 = PI / 6, RO = 1 / cos(A55);
const arcP = a => [cos(a), sin(a)];
const BEST = (() => { const P = [[0, 0], [RO, 0]]; for (let i = 0; i <= 90; i++) P.push(arcP(A55 + i / 90 * PI * 7 / 6)); const e = P[P.length - 1]; P.push([e[0] - e[1], e[1] + e[0]]); return P; })();
const FULL = [[0, 0], ...N(121, i => arcP(i / 120 * TAU))];
const lenOf = P => P.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
const along = (P, d) => { const Q = [P[0]]; for (let i = 1; i < P.length; i++) { const L = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d <= L) { const f = L ? d / L : 0; Q.push([lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]); return Q; } d -= L; Q.push(P[i]); } return Q; };
const firstHit = (P, a) => { const n = [cos(a), sin(a)], v = p => p[0] * n[0] + p[1] * n[1]; for (let i = 1; i < P.length; i++) if (v(P[i]) >= .9995) { const f = cl((.9995 - v(P[i - 1])) / (v(P[i]) - v(P[i - 1]) || 1)); return [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]; } return P[P.length - 1]; };
F.QQ55 = lesson({
  skin, n: 12, ask: 3, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: look([.6, .64, .72], [.76, .78, .82], { key: [1.08, 1.08, 1.1] }), post: paper, music: 'doc*.6', cy: [820, 940, 685], y0: 992, rowZ: 46, rowH: 60,
  cast: { d: ['s2 h:side/brown t:puffer/red l:navy f:brown nomark hat:beanie/yellow', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 11: 'd:happy+think' },
  facts: [['2@straight', '', 'a straight road'], ['2@1', '', '1 km away', 'g'], ['2@idea', '', 'which way? no idea', 'r']],
  work: [['5@circle', 'out 1 + full circle = {r|7.28}'], ['7@head', 'out at an angle, cut back in'], ['8@half', 'round 210°, then straight 1 km'], ['10@6', '1.15 + 0.58 + 3.67 + 1 = {g|6.4}']], answer: ['10@6', '6.4 km'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, K_ = 2.38, W = (p, y = 0) => [p[0] * K_, y, -(p[1] + .18) * K_];
    s.add(lie(rect(30, 40), '#9aab8c', 0, -.3, 0));
    const r = rng('fog55');
    for (let i = 0; i < 46; i++) { const x = (r() - .5) * 11, z = (r() - .5) * 15; s.add(lie(soft(circ(.3 + r() * .7, 9, .25, i), 3), ['#8b9e7e', '#a9b998', '#82937a'][i % 3], x, -.2 + (i % 7) * .006, z, .03)); }
    for (let i = 0; i < 26; i++) { const x = (i % 2 ? 1 : -1) * (3.4 + r() * 1.3), z = -7 + i * .55, k = .5 + r() * .4; const o = G(B(.1, .25, .08, '#5b4636'), up([[-.4, 0], [.4, 0], [0, .9]], '#55705c', 0, .2, 0), up([[-.3, 0], [.3, 0], [0, .65]], '#62806a', 0, .55, .05)).at(x, -.2, z); o.scale.setScalar(k); o.rotation.x = -.7; s.add(o); }
    // the ring one kilometre out, dotted
    for (let i = 0; i < 64; i++) { const a = i / 64 * TAU, p = W(arcP(a), -.14); s.add(G(B(.11, .03, .035, '#fff4dc')).at(...p).ry(a + PI / 2)); }
    // the road: a long dark strip with a dashed middle
    const road = (op) => { const o = G(lie(rect(.62, 14), '#3d3a46', 0, 0, 0, .04), ...N(17, i => lie(rect(.08, .42), '#ffd23c', 0, .03, -6.6 + i * .82, .03))); if (op < 1) o.traverse(m => { if (m.isMesh) m.material = mat(`#4a4658@${op}`); }); s.add(o); return o; };
    const rd = road(1), ghosts = N(5, () => road(.22));
    const setRoad = (o, a, y = -.08) => { const p = W(arcP(a), y); o.position.set(p[0] + .31 * cos(a), y, p[2] - .31 * sin(a)); o.rotation.y = a; };
    // fog: thin sheets drifting over the edges
    const fog = N(16, i => { const o = lie(soft(circ(1 + r() * .9, 8, .3, i), 4), '#f4f4f8', 0, 0, 0, .02); o.traverse(m => { if (m.isMesh) m.material = mat('#f4f5fa@.42'); }); s.add(o); const side = i % 2 ? 1 : -1; return { o, x: side * (2.9 + r() * 1.8), z: -7 + i * .95, ph: r() * 9, x0: (r() - .5) * 6, z0: (r() - .5) * 7 }; });
    const t2 = w(2, 'road', -.2), tw = w(2, 'idea', -.3), o5 = w(5, 'Walk'), c5 = w(5, 'circle', -1), c5e = w(5, "you'd", .2), t7 = w(7, 'head'), c7 = w(7, 'cut'), r8 = w(8, 'follow'), l8 = w(8, 'leave'), l8e = w(8, 'kilometre', .2), a9 = w(9, 'try'), a9e = s.u[8].e + .2;
    const d0 = RO, d1 = RO + Math.tan(A55), d2 = d1 + PI * 7 / 6, d3 = d2 + 1;
    // how much of each walk has been drawn, in km
    const full = t => t < o5 ? 0 : t < c5 ? eo((t - o5) / (c5 - o5 - .1)) : 1 + TAU * cl((t - c5) / (c5e - c5));
    const best = t => t < t7 ? 0 : t < c7 ? d0 * eio((t - t7) / 1) : t < r8 ? lerp(d0, d1, eio((t - c7) / .9)) : t < l8 ? lerp(d1, d2, eio((t - r8) / Math.max(.8, l8 - r8 - .1))) : lerp(d2, d3, eio((t - l8) / Math.max(.6, l8e - l8)));
    const angle = t => { if (t < tw) return .9; if (t < s.u[4].s - .3) return .9 + (t - tw) * .9; if (t < s.u[5].s) return 2.3; if (t < a9) return 2.3; return 2.3 + TAU * cl((t - a9) / (a9e - a9)); };
    s.T = { W, full, best, angle, o5, c5, c5e, t7, c7, r8, l8, l8e, a9, a9e, d0, d1, d2, d3, tw, t2 };
    s.sfx.push({ n: 'swoop', t: t2, g: .4 }, { n: 'slide', t: c5, g: .35 }, { n: 'ding', t: c5e, g: .4 }, { n: 'slide', t: t7, g: .35 }, { n: 'swish', t: a9, g: .5 }, { n: 'horn', t: s.u[10].s - .35, g: .25 });
    const rest = { at: [0, 0, 0], az: 0, el: 72, fov: 34, h: 15.6 }; orbit(s, keys([0, .4, 0], 72, rest, 15.4, 3, 5), .1);
    const sg = signboard(s, 'JANE STREET', 'Lost in the fog #55', [0, .4, 0], 72);
    const man = s.P.d.root; const come = guest(s, 'd', { x: 360, y: 610, h: 230, roll: .04 });
    // headlights in the fog, for the last word
    const car = G(B(1.5, .5, .2, '#2f5a8a', 0, 0, 0), B(.9, .42, .18, '#3d6f9f', -.05, .48, 0), B(.34, .27, .03, '#cfe8ff', .14, .56, .1), disc(.19, '#22202a', -.45, 0, .14, .1).rx(PI / 2), disc(.19, '#22202a', .45, 0, .14, .1).rx(PI / 2), up(circ(.11), '#fff27a!', .72, .24, .12)); car.rotation.x = -1.05; s.add(car);
    return t => { sg(t);
      rd.visible = t > t2; const a = angle(t), arrive = eo((t - t2) / .6); if (rd.visible) { setRoad(rd, a); rd.position.x += (1 - arrive) * 6; }
      ghosts.forEach((o, i) => { o.visible = t > tw + i * .18 && t < s.u[4].s - .3; if (o.visible) setRoad(o, a + (i + 1) * TAU / 6, -.11 - i * .004); });
      const clear = eio((t - w(5, 'Walk', -.6)) / 1);
      fog.forEach((f, i) => { const k = i < 8 ? 1 - clear : 0; const x = lerp(f.x, f.x0, k), z = lerp(f.z, f.z0, k); f.o.position.set(x + .35 * sin(t * .35 + f.ph), .5 + (i % 4) * .08, z); f.o.visible = !(t > 1.2 && i < 8 && k < .05 && abs(f.x) < 3); });
      // the walker is wherever the drawn path ends
      const on = come(t); const g = s.gst;
      if (t < g) { const P = t >= t7 ? along(BEST, best(t)) : full(t) > 0 && t < w(6, 'need') ? along(FULL, full(t)) : [[0, 0]]; const q = P[P.length - 1], p = W(q, -.05); man.visible = t > 2.2; man.position.set(...p); man.quaternion.identity(); man.rotation.x = -.95; man.scale.setScalar(1.02); }
      car.visible = t > s.u[10].s - .5; if (car.visible) car.position.set(lerp(6, 2.3, eo((t - s.u[10].s + .5) / 1.6)), 1.2, -.7);
    };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { W } = T; if (t < 2.3 || t >= s.gst) return; const S2 = (q, y = .05) => P(W(q, y));
    const line = (Q, c, wd, o) => k.pts(Q.map(q => S2(q)), c, wd, o);
    const c = S2([0, 0]);
    // one kilometre, in any direction
    if (t < T.o5) { const a = t < s.u[2].e ? T.angle(t) : 2.3, e = S2(arcP(a)); const q = k.on('2@1', .5); if (q > 0 && t > T.t2 + .4) { k.seg(c[0], c[1], lerp(c[0], e[0], q), lerp(c[1], e[1], q), 'g', 9, { dash: [18, 16] }); k.tag('1 km', [(c[0] + e[0]) / 2, (c[1] + e[1]) / 2], 'g', { z: 54, k: q }); }
      if (t > T.tw) for (let i = 0; i < 3; i++) { const p = S2(arcP(a + (i + 1) * TAU / 4).map(v => v * .72)); k.tag('?', p, 'r', { z: 64, k: cl((t - T.tw - i * .2) / .3) }); } }
    // the first try: out, then all the way round
    const f = T.full(t), dim = 1 - k.on('6@need', .5) * .75, gone = 1 - k.on('7@head', .5);
    if (f > 0 && gone > 0) { line(along(FULL, f), 'r', 13, { a: dim * gone });
      if (t < T.t7) { k.tag('1', S2([.5, 0]), 'r', { z: 52, a: 1 - k.on('6@straight', .3) * .6 }); if (f >= lenOf(FULL) - .02) k.tag('7.28 km', S2([0, .45]), 'r', { z: 62, k: cl((t - T.c5e) / .3) }); } }
    if (t > s.wt(6, 'round') - .1 && t < T.t7) { const p = S2([-.62, -.78]); k.cross(p[0], p[1], 40, 'w', k.on('6@round', .3), 13); }
    if (t > s.wt(6, 'straight') - .1 && t < T.t7) { const p = S2([.5, 0]); k.cross(p[0], p[1] - 4, 40, 'w', k.on('6@straight', .3), 13); }
    // the better walk
    const b = T.best(t); if (b > 0) { line(along(BEST, b), 'g', 14);
      const lab = (str, q, after, dy = 0) => k.tag(str, S2(q), 'g', { z: 48, dy, k: cl((b - after) / .15) });
      const end = BEST[BEST.length - 1], e2 = BEST[BEST.length - 2];
      if (t < T.a9) { lab('1.15', [RO * .52, 0], T.d0 - .05, 40); lab('0.58', [1.08, .3], T.d1 - .05); lab('3.67', [-.86, .5], T.d2 - .3); lab('1 km', [(end[0] + e2[0]) / 2, (end[1] + e2[1]) / 2], T.d3 - .05, -46); }
      if (t > T.c7 + .8 && t < T.r8 + .3) { const p = S2(arcP(A55)); k.disc('', p[0], p[1], 20, 'w'); k.tag('touch', [p[0], p[1] - 62], 'w', { z: 46 }); }
      if (t > s.wt(8, 'half') && t < T.l8) k.tag('just over half', S2([0, .42]), 'g', { z: 52 }); }
    // every road crosses it
    if (t > T.a9) { const a = T.angle(t), q = firstHit(BEST, a), p = S2(q, .1); const r = 34 + 8 * sin(t * 9); k.pts(N(25, j => [p[0] + r * cos(j / 24 * TAU), p[1] + r * sin(j / 24 * TAU)]), 'w', 11); k.disc('', p[0], p[1], 17, 'r'); if (t < s.u[9].s) k.tag(`road at ${Math.round((T.a9e - T.a9 ? cl((t - T.a9) / (T.a9e - T.a9)) : 0) * 360)}°: hit`, [540, 345], 'n', { z: 54 }); else k.tag('6.4 km', S2([0, .42]), 'g', { z: 66, k: k.on('10@6', .3) }); }
  },
});

// ------------------------------------------------------------------ 63 · red and green lanterns. 0 = unlit, 1 = red, 2 = green
const badIn = c => { for (let d = 1; d <= 4; d++) for (let i = 0; i + 2 * d < c.length; i++) if (c[i] && c[i] === c[i + d] && c[i] === c[i + 2 * d]) return [i, i + d, i + 2 * d]; return null; };
const WIN = [1, 1, 2, 2, 1, 1, 2, 2];
F.QQ63 = lesson({
  skin, n: 12, ask: 4, feats: ['Logic games', 'Quant puzzles', 'Interview questions'], mood: 'night', look: look([.2, .14, .36], [.62, .3, .36], { key: [1.18, 1.1, 1.02] }), post: paper, music: 'lofi*.6', cy: [820, 960, 660], y0: 992, rowZ: 46, rowH: 60,
  cast: { m: ['s3 h:side/grey t:shirt/teal l:brown f:brown nomark beard:grey', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 11: 'm:smug+hold' },
  facts: [['2@red', '', 'red or green'], ['3@3', 'never', '3 matching', 'r'], ['3@equal', '', 'with equal gaps', 'g']],
  work: [['6@works', '8 works: {r|RR}{n|GG}{r|RR}{n|GG}'], ['7@red', '9 red: {r|1, 5, 9}'], ['8@green', '9 green: {n|7, 8, 9}'], ['9@512', 'all {g|512} ways of 9 break it']], answer: ['10@8', 'longest: 8 lights'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, DX = .86, X = i => (i - 4) * DX, XL = (i, n) => (i - (n - 1) / 2) * DX;
    // evening sky, hills, roofs and the two poles
    const moon = up(circ(.7), '#ffe9a8', 2.4, 4.6, -3); s.add(moon);
    const r = rng('l63'); for (let i = 0; i < 46; i++) s.add(up(circ(.025 + r() * .03, 8), '#fff4dc!', (r() - .5) * 14, 1.5 + r() * 8, -3.4));
    const ridge = (y, c, z, a, ph) => s.add(up([[-9, -14], ...N(25, i => [-9 + i * .75, y + a * sin(i * .7 + ph)]), [9, -14]], c, 0, 0, z));
    ridge(-.3, '#4b2f62', -2.8, .4, 1); ridge(-1.5, '#35224f', -2.3, .3, 3); ridge(-4.6, '#241a3c', -1.2, .15, 0);
    for (let i = -3; i <= 3; i++) { const x = i * 1.75, h = 1.1 + (i & 1) * .5, z = -1.6; s.add(up(rect(1.3, h), '#2b1c44', x, -3 + h / 2, z), up([[-.95, 0], [.95, 0], [.55, .5], [-.55, .5]], '#8c3b4c', x, -3 + h, z + .05), up(rect(.26, .34), '#ffc65c!', x - .25, -2.6, z + .08), up(rect(.26, .34), '#ffc65c!', x + .25, -2.6, z + .08)); }
    for (const q of [-1, 1]) s.add(B(.16, 8, .16, '#7a4a2a', q * 4.12, -6.4, -.2), disc(.14, '#ffc93c', q * 4.12, 1.6, -.2, .12));
    s.add(B(8.3, .035, .035, '#e8cf9a', 0, 1.32, -.1));
    const oval = (a, b, n = 30) => N(n, i => [a * cos(i / n * TAU), b * sin(i / n * TAU)]);
    const COL = [['#cfc4b2', '#b4a894'], ['#ff4f3c!', '#c8301f'], ['#43d46a!', '#1f8f46']];
    const lantern = () => { const o = G(B(.022, .45, .022, '#e8cf9a', 0, .72, 0), B(.34, .12, .2, '#3a2216', 0, .62, 0), B(.34, .12, .2, '#3a2216', 0, -.74, 0), B(.04, .28, .04, '#ffc93c', 0, -1.02, 0)); o.sk = COL.map(([c, rib]) => { const g = G(up(oval(.39, .66), c, 0, 0, 0, .12), ...[-.34, 0, .34].map(y => B(.78 * Math.sqrt(1 - (y / .66) ** 2), .03, .02, rib, 0, y, .085))); o.add(g); return g; }); o.halo = up(circ(.54, 30), '#c8863a', 0, 0, -.16, .02); o.add(o.halo); s.add(o); o.scale.set(1.04, 1.36, 1); return o; };
    const lamps = N(9, lantern);
    const t2 = w(2, 'each'), b3 = w(3, '3', -.2), bq = s.u[2].e + .3, on6 = [w(6, '8'), w(6, 'works'), w(6, '2'), w(6, '2', .3), w(6, '2#2'), w(6, '2#2', .3), w(6, '2#3'), w(6, '2#4', .2)], chk = w(6, 'check', -.4), t7 = w(7, 'add'), red = w(7, 'red'), all7 = w(7, '1'), green = w(8, 'green'), all8 = w(8, '7'), may = w(9, 'Maybe'), c9 = w(9, '512', -.2), c9e = s.u[8].e + .1;
    const CHECKS = [[0, 2, 4], [1, 3, 5], [2, 4, 6], [3, 5, 7], [0, 3, 6], [1, 4, 7], [0, 1, 2], [5, 6, 7]];
    const state = t => { let c = N(9, () => 0), n = 8, idx = -1;
      if (t < s.u[2].s) c = N(9, () => 0);
      else if (t < bq) { c = N(9, i => t > t2 + i * .09 ? 1 + ((i * 5 + Math.floor(Math.max(0, Math.min(t, b3) - t2) / .6)) % 3 === 0 ? 1 : 0) : 0); if (t > b3) c = [2, 1, 2, 1, 2, 1, 2, 2, 0]; }
      else if (t >= s.u[5].s - .1) { c = N(9, i => i < 8 && t > on6[i] ? WIN[i] : 0); if (t > t7) n = 9;
        if (t > red) c[8] = t > green ? 2 : 1;
        if (t > may) { c = [...WIN, t > may + .2 ? 1 : 2]; if (t > c9) { idx = Math.round(511 * cl((t - c9) / (c9e - c9))); const m = idx === 511 ? 211 : idx; c = N(9, i => 1 + (m >> i & 1)); } }
        if (t > s.u[9].s - .1) { c = [...WIN, 0]; idx = -1; } }
      return { c, n, idx }; };
    s.T = { X, XL, state, b3, bq, chk, CHECKS, t7, red, all7, green, all8, may, c9, c9e };
    s.sfx.push(...on6.map(t => ({ n: 'click', t, g: .4 })), { n: 'wrong', t: b3 + .5, g: .3 }, { n: 'wrong', t: all7 + .5, g: .3 }, { n: 'wrong', t: all8 + .5, g: .3 }, { n: 'ding', t: chk + 1.2, g: .4 });
    const rest = { at: [0, 0, 0], az: 0, el: 2, fov: 34, h: 14.2 }; orbit(s, keys([0, .2, 0], 2, rest, 14.4, 4, 6), .1);
    const sg = signboard(s, 'POINT72', 'Red and green lights #63', [0, .2, 0], 2);
    const man = s.P.m.root; const box = G(B(.78, .46, .28, '#d8a060', 0, 0, 0), B(.84, .09, .32, '#b97a35', 0, .46, 0)); const blink = N(7, i => { const o = up(circ(.085, 14), ['#ff4f3c!', '#43d46a!', '#ffd23c!'][i % 3], -.36 + i * .12, .6 + .12 * sin(i * 2.4), .17, .03); box.add(o); return o; }); box.position.set(.4, .52, .42); box.scale.setScalar(.72); man.add(box);
    const come = guest(s, 'm', { x: 470, y: 585, h: 235 });
    return t => { sg(t); const q = state(t), grow = eio((t - t7) / .6);
      lamps.forEach((o, i) => { const sw = .05 * sin(t * 1.3 + i * .7); o.visible = i < 8 || (t < bq) || (t > t7); const x = t < s.u[5].s - .1 ? X(i) : lerp(XL(i, 8), X(i), grow); const drop = i === 8 && t > t7 && t < t7 + .6 ? 3 * (1 - eo((t - t7) / .5)) : 0; o.position.set(x, .2 + drop, .05); o.rotation.z = sw * .5;
        let c = q.c[i]; if (t >= s.gst) c = Math.floor(t * 3 + i) % 2 ? 1 + (i % 2) : 0; o.sk.forEach((g, j) => { g.visible = j === c; }); o.halo.visible = c > 0; o.halo.scale.setScalar(.96 + .04 * sin(t * 4 + i)); });
      blink.forEach((o, i) => { o.scale.setScalar(Math.floor(t * 5 + i * 1.7) % 2 ? 1.25 : .7); });
      come(t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { X, XL, state } = T; if (t < 2.4 || t >= s.gst) return; const q = state(t), grow = eio((t - T.t7) / .6);
    const xx = i => t < s.u[5].s - .1 ? X(i) : lerp(XL(i, 8), X(i), grow);
    const n = t < T.bq || t > T.t7 ? 9 : 8;
    if (t > s.wt(3, "can't") - .4) for (let i = 0; i < n; i++) { const p = P([xx(i), -1.65, 0]); k.disc(String(i + 1), p[0], p[1], 31, '#fff4dc', { tc: '#3a2216' }); }
    // three lanterns picked out, with the gap between them measured
    const triple = (L, c, q0, bad) => { if (q0 <= 0) return; const top = L.map(i => P([xx(i), 1.55, 0])); for (let j = 0; j < 2; j++) { const a = top[j], b = top[j + 1], f = cl(q0 * 2 - j), h = 76; if (f <= 0) continue; const arc = N(17, m => { const u = m / 16 * f; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * sin(PI * u)]; }); k.pts(arc, c, 12); if (f >= 1) k.tag(`${L[j + 1] - L[j]}`, [(a[0] + b[0]) / 2, a[1] - h - 34], c, { z: 52 }); }
      L.forEach(i => { const p = P([xx(i), .2, .1]); k.pts(N(29, j => [p[0] + 56 * cos(j / 28 * TAU), p[1] + 88 * sin(j / 28 * TAU)]), c, 9, { a: cl(q0 * 3) }); });
      if (bad && q0 >= 1) { const p = P([xx(L[1]), .2, .2]); k.disc('', p[0], p[1], 46, '#fff4dc'); k.cross(p[0], p[1], 26, 'r', 1, 13); } };
    if (t > T.b3 && t < T.bq) triple([1, 3, 5], 'r', k.on({ t: T.b3 }, .8), true);
    if (t > T.chk && t < T.t7) { const m = Math.min(T.CHECKS.length - 1, Math.floor((t - T.chk) / Math.max(.25, (T.t7 - T.chk - .1) / T.CHECKS.length))); const L = T.CHECKS[m]; triple(L, 'w', 1, false); const same = q.c[L[0]] === q.c[L[1]] && q.c[L[1]] === q.c[L[2]]; const p = P([xx(L[1]), .2, .2]); if (!same) { k.disc('', p[0], p[1], 46, '#fff4dc'); k.tick(p[0], p[1], 27, 'n', 1, 12); } }
    if (t > T.all7 && t < T.green) triple([0, 4, 8], 'r', k.on({ t: T.all7 }, .7), true);
    if (t > T.all8 && t < T.may) triple([6, 7, 8], 'n', k.on({ t: T.all8 }, .7), true);
    if (q.idx >= 0) { const L = badIn(q.c); if (L) triple(L, q.c[L[0]] === 1 ? 'r' : 'n', 1, true); k.tag(`${q.idx + 1} of 512: broken`, [540, P([0, -2.15, 0])[1]], 'g', { z: 56 }); }
    if (t > T.may && t < T.c9) k.tag('a different first 8?', [540, P([0, -2.15, 0])[1]], 'w', { z: 56 });
    if (t > s.u[9].s) k.dim([XL(0, 8), -2.2, 0], [XL(7, 8), -2.2, 0], '8 lights', 'g', { k: k.on('10@8', .5), z: 56 });
    if (t > s.wt(2, 'string') && t < T.b3) k.tag('how long?', [540, P([0, 2.6, 0])[1]], 'w', { z: 56, k: k.on('2@string', .3) });
  },
});

// ------------------------------------------------------------------ 133 · there and back. Banks at 0 and 10 m, ice at 2, 5, 6 and 7
const ICE = [2, 5, 6, 7];
F.QQ133 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: look([.62, .8, .95], [.85, .92, 1], { key: [1.1, 1.1, 1.14] }), post: paper, music: 'heist*.55', cy: [830, 960, 630], y0: 992, rowZ: 46, rowH: 60,
  cast: { f: ['s2 h:bob/brown t:puffer/red l:navy f:brown nomark lash hat:beanie/yellow', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 12: 'f:think+shrug' },
  facts: [['2@4', '', '4 bits of ice'], ['2@back', '', 'there and back', 'g'], ['3@sinks', 'ice', 'sinks after 1 jump', 'r']],
  work: [['6@all', 'use all 4 going: {r|10 m back}'], ['7@every', 'there: 5 m, 2 m, 3 m'], ['7@back', 'back: 4 m, 4 m, 2 m'], ['10@5', 'one trip skips the first: {g|5 m}']], answer: ['11@5', '5 metres'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = .6, X = m => (m - 5) * U;
    s.add(lie(rect(30, 40), '#2f86bd', 0, -.34, 0));
    const r = rng('r133'); const waves = N(60, i => { const o = lie(soft([[-.35, 0], [0, .05], [.35, 0], [0, -.02]], 3), i % 2 ? '#7cc4e8' : '#4fa4d4', 0, -.28, 0, .02); s.add(o); return { o, x: (r() - .5) * 7, z: r() * 18, v: .25 + r() * .3 }; });
    // the two banks, snowy, with a ragged edge
    for (const q of [-1, 1]) { const edge = N(29, i => [q * (5 * U + .12 + .13 * abs(sin(i * 2.3))), -14 + i]); s.add(lie([[q * 12, -14], ...edge, [q * 12, 14]], '#a9c6e0', 0, -.2, 0, .12), lie([[q * 12, -14], ...edge.map(p => [p[0] + q * .14, p[1]]), [q * 12, 14]], '#f6faff', 0, -.05, 0, .1)); }
    const pine = (x, z, k) => { const o = G(B(.14, .3, .1, '#7a4a2a'), ...[0, 1, 2].map(i => up([[-.55 + i * .11, 0], [.55 - i * .11, 0], [0, .62]], i % 2 ? '#2f7a5c' : '#246048', 0, .25 + i * .34, .04 * i)), up([[-.12, 0], [.12, 0], [0, .16]], '#ffffff', 0, 1.39, .12)).at(x, 0, z); o.scale.setScalar(k); o.rotation.x = -.45; s.add(o); };
    for (const [x, z, k] of [[-4.5, -2.6, 1.1], [-4.2, -4.6, 1.3], [4.4, -2.4, 1.2], [4.7, -4.9, 1], [-4.7, 2.9, .9], [4.4, 3.3, 1.1], [-4.3, 5.2, 1.2], [4.6, 5.6, .9], [-4.6, -7, 1], [4.3, -7.3, 1.2]]) pine(x, z, k);
    const floe = m => { const P = [[-.25, -.85], [.04, -1], [.26, -.7], [.23, .1], [.27, .75], [-.02, 1], [-.26, .72], [-.22, -.05]]; const o = G(lie(P, '#9fd6f2', 0, -.1, 0, .16), lie(P.map(p => [p[0] * .86, p[1] * .92]), '#f4fcff', 0, .08, 0, .05)); o.position.set(X(m), 0, 0); s.add(o); return o; };
    const ice = ICE.map(floe);
    // ---- jumps: [start, from m, to m]. Each floe sinks as she leaves it
    const J = [], reset = [], sinkAt = [];
    const trip = (ms, ts, d = .45) => ms.slice(1).forEach((m, i) => J.push({ t: ts[i], a: ms[i], b: m, d }));
    const a3 = w(3, 'jump', -.4); trip([0, 2], [w(3, 'each', -.2)]); trip([2, 0], [w(3, 'jump')]);
    const r3 = s.u[3].s - .3;
    const s6 = w(6, 'use'), s6e = w(6, 'there', .2); trip([0, 2, 5, 6, 7, 10], N(5, i => lerp(s6, s6e, i / 4)), .34);
    const fail = w(6, "nothing");
    const s7 = w(7, 'every'); trip([0, 5, 7, 10], [s7, s7 + .6, s7 + 1.2]);
    const bk = w(7, 'back', -.8); trip([10, 6, 2, 0], [bk, bk + .6, bk + 1.2]);
    const RESET = [r3, s.u[6].s - .1, s.u[8].s - .2];
    const n9 = w(9, 'Look'); const o10 = w(10, 'jump', -.1); trip([0, 5], [o10], .8);
    J.sort((p, q) => p.t - q.t);
    const man = s.P.f.root;
    const where = t => { let m = 0, y = 0, face = 1; for (const j of J) { if (t < j.t) break; const k = cl((t - j.t) / j.d); m = lerp(j.a, j.b, k); y = k < 1 ? sin(PI * k) * (.35 + abs(j.b - j.a) * .12) : 0; face = j.b > j.a ? 1 : -1; } for (const x of RESET) if (t >= x && !J.some(j => j.t >= x && t >= j.t)) { m = 0; y = 0; face = 1; } return { m, y, face }; };
    const sunk = (i, t) => { let last = 0; for (const x of RESET) if (t >= x) last = x; let k = null; for (const j of J) if (j.a === ICE[i] && j.t >= last && t >= j.t + .12) k = j.t + .12; return k === null ? cl(1 - (t - last) / .3) * (J.some(j => j.a === ICE[i] && j.t < last && j.t > (RESET[RESET.indexOf(last) - 1] ?? 0)) && last > 0 ? 1 : 0) : cl((t - k) / .4); };
    s.T = { X, J, where, RESET, s6, s6e, fail, s7, bk, n9, o10, a3 };
    s.sfx.push(...J.map(j => ({ n: 'swoop', t: j.t, g: .22 })), ...J.filter(j => ICE.includes(j.a)).map(j => ({ n: 'splash', t: j.t + .18, g: .22 })), { n: 'wrong', t: fail + .2, g: .35 }, { n: 'ding', t: n9, g: .45 });
    const rest = { at: [0, 0, 0], az: 0, el: 40, fov: 34, h: 15 }; orbit(s, keys([0, .4, 0], 40, rest, 14.6, 4, 6), .1);
    const sg = signboard(s, 'VIRTU FINANCIAL', 'There and back #133', [0, .4, 0], 40);
    const come = guest(s, 'f', { x: 380, y: 620, h: 225, roll: -.03 });
    return t => { sg(t);
      for (const v of waves) v.o.position.set(v.x + .08 * sin(t + v.z), -.28, ((v.z + t * v.v) % 18) - 9);
      ice.forEach((o, i) => { const k = sunk(i, t); o.visible = k < 1; o.position.y = -.55 * ei(k) + .025 * sin(t * 2.2 + i * 1.7) + (t > 2.3 && t < a3 ? hop(t, w(2, '4') + i * .14, .4, .25) : 0) + (i === 0 && t > n9 && t < o10 ? .06 * sin((t - n9) * 8) + .08 : 0); o.rotation.z = k * .5; });
      come(t); if (t < s.gst) { const p = where(t); man.visible = t > 1.4; man.quaternion.identity(); man.rotation.y = p.y > 0 ? .7 * p.face : 0; man.scale.setScalar(.92); man.position.set(X(p.m) + (p.m === 0 ? -.36 : p.m === 10 ? .36 : 0), .1 + p.y, .1); }
    };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { X } = T; if (t < 2.4 || t >= s.gst) return;
    // the ruler: where everything is
    const q = k.on('2@river', .5); if (q > 0) { const a = P([X(0), 0, 2.7]), b = P([X(10), 0, 2.7]); k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), 'w', 8); [0, ...ICE, 10].forEach((m, i) => { const p = P([X(m), 0, 2.7]); k.seg(p[0], p[1] - 16, p[0], p[1] + 16, 'w', 7, { a: cl(q * 6 - i) }); k.tag(String(m), [p[0], p[1] + 58], 'w', { z: 46, a: cl(q * 6 - i) }); }); const e = P([X(5), 0, 2.7]); if (t < s.u[4].s) k.tag('metres', [e[0], e[1] + 128], 'w', { z: 44 }); }
    // jumps drawn as arcs: out above, back below
    const arc = (m0, m1, c, f, label, below) => { if (f <= 0) return; const a = P([X(m0), .15, 0]), b = P([X(m1), .15, 0]), h = 30 + abs(m1 - m0) * 12, y0 = below ? 1 : -1, base = P([X(5), .1, below ? 1.0 : -1.0])[1]; const pts = N(21, i => { const u = i / 20 * f; return [lerp(a[0], b[0], u), base + y0 * h * sin(PI * u)]; }); k.pts(pts, c, 12); if (f >= .99) { const e = pts[pts.length - 1], p = pts[pts.length - 2]; k.arrow(p[0], p[1], e[0], e[1], c, 12, { h: 28 }); k.tag(label, [(a[0] + b[0]) / 2, base + y0 * (h + (below ? 36 : 40))], c, { z: 46 }); } };
    const f = a => cl((t - a) / .45);
    const R = s.u;
    if (t > T.s6 && t < R[6].s - .1) { [[0, 2], [2, 5], [5, 6], [6, 7], [7, 10]].forEach(([a, b], i) => { const at = lerp(T.s6, T.s6e, i / 4); if (abs(b - a) > 1) arc(a, b, 'b', f(at), `${b - a}`); else arc(a, b, 'b', f(at), '1'); });
      if (t > T.fail) { arc(10, 0, 'r', cl((t - T.fail) / .6), '10 m'); const p = P([X(5), 0, 0]); k.cross(p[0], p[1], 60, 'r', cl((t - T.fail - .5) / .3), 18); } }
    if (t > T.s7 && t < R[8].s + .25) { [[0, 5], [5, 7], [7, 10]].forEach(([a, b], i) => arc(a, b, 'b', f(T.s7 + i * .6), `${b - a} m`)); [[10, 6], [6, 2], [2, 0]].forEach(([a, b], i) => arc(a, b, 'g', f(T.bk + i * .6), `${a - b} m`, true)); 
      if (t > R[7].s) { k.dim([X(0), 1.4, 0], [X(5), 1.4, 0], '', 'r', { k: k.on('8@5', .5), w: 14 }); if (k.past('8@5')) k.tag('longest: 5 m', [540, 345], 'r', { z: 58, k: k.on('8@5', .3) }); } }
    if (t > T.n9 && t < R[11].s - .4) { const p = P([X(2), 0, 0]); const r = 70 + 6 * sin(t * 7); if (t < T.o10 + 1) k.pts(N(29, j => [p[0] + r * .75 * cos(j / 28 * TAU), p[1] + r * sin(j / 28 * TAU)]), 'g', 11, { a: k.on('9@first', .3) }); if (k.past('9@one') && t < T.o10) k.tag('one way only', [p[0] + 60, P([X(2), 1.6, 0])[1]], 'g', { z: 52, k: k.on('9@one', .3) }); }
    if (t > T.o10) { arc(0, 5, 'r', cl((t - T.o10) / .8), '5 m'); if (t > s.wt(10, '5') - .1) k.dim([X(0), -.1, 1.5], [X(5), -.1, 1.5], '5 m, no way round it', 'r', { k: k.on('10@5', .5), z: 48 }); }
    // the question the voice asks
    if (t > s.wt(3, 'once') - .1 && t < s.u[3].s) k.tag('one use each', [540, 345], 'r', { z: 56, k: k.on('3@once', .3) });
  },
});

// ------------------------------------------------------------------ 256 · eight campfires. A spot is [row, col]; row 0 is at the back
const TRACE = (() => { const L = [], p = []; let seen = 1; const safe = (r, c) => p.every((q, i) => q !== c && abs(q - c) !== r - i); const go = r => { if (r === 8) return true; for (let c = 0; c < 8; c++) if (safe(r, c)) { p.push(c); seen++; L.push({ p: [...p], seen }); if (go(r + 1)) return true; p.pop(); } return false; }; go(0); return L; })();
const ALL = (() => { const out = []; let seen = 1; const snaps = []; const go = p => { if (p.length === 8) { out.push([...p]); return; } const r = p.length; for (let c = 0; c < 8; c++) if (p.every((q, i) => q !== c && abs(q - c) !== r - i)) { p.push(c); seen++; snaps.push({ p: [...p], seen }); go(p); p.pop(); } }; go([]); return { out, snaps, seen }; })();
F.QQ256 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Timed OA prep'], mood: 'night', look: look([.04, .08, .18], [.1, .18, .3], { key: [1.14, 1.1, 1.08] }), post: paper, music: 'western*.55', cy: [830, 950, 660], y0: 992, rowZ: 46, rowH: 60,
  cast: { s: ['s4 h:crop/black t:hoodie/green l:brown f:brown nomark hat:beanie/red', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 12: 's:worry+hold' },
  facts: [['2@8', '', '8 campfires, 8 × 8'], ['3@same', 'no shared', 'row or column', 'r'], ['3@diagonal', 'or', 'diagonal', 'r']],
  work: [['7@exactly', 'exactly 1 fire in every row'], ['8@first', 'take the first safe square'], ['9@no', 'stuck? go back a row'], ['10@2,000', 'only about {g|2,000} layouts']], answer: ['11@92', '92 ways'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, D = .69, X = c => (c - 3.5) * D, Z = r => (r - 3.5) * D;
    s.add(lie(rect(30, 40), '#1e4a3c', 0, -.3, 0), lie(rect(8 * D + .3, 8 * D + .3), '#e8cf9a', 0, -.2, 0, .1));
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) s.add(lie(rect(D - .035, D - .035), (r + c) % 2 ? '#3f7f4c' : '#5c9c5a', X(c), -.1, Z(r), .06));
    const rg = rng('c256'); for (let i = 0; i < 80; i++) { const a = rg() * TAU, d = 4.2 + rg() * 3; s.add(lie(circ(.1 + rg() * .2, 9, .35, i), ['#2c6049', '#173a30', '#34704f'][i % 3], d * cos(a), -.22, d * sin(a) * 1.2, .04)); }
    const tent = (x, z, c) => { const o = G(up([[-.75, 0], [.75, 0], [0, 1.05]], c), up([[-.22, 0], [.22, 0], [0, .72]], '#22303f', 0, 0, .05), B(.05, .18, .04, '#e8cf9a', 0, 1.0, 0)).at(x, 0, z); o.rotation.x = -.5; s.add(o); }; tent(-3.9, -3.9, COR); tent(3.8, -4.3, '#ffc93c'); tent(-4.3, 4.6, '#4f9fd0');
    const pine = (x, z, k) => { const o = G(B(.14, .3, .1, '#5a3a22'), ...[0, 1, 2].map(i => up([[-.55 + i * .11, 0], [.55 - i * .11, 0], [0, .62]], i % 2 ? '#1c5a44' : '#134232', 0, .25 + i * .34, .04 * i))).at(x, 0, z); o.scale.setScalar(k); o.rotation.x = -.5; s.add(o); };
    for (const [x, z, k] of [[-4.2, -1.6, 1], [4.2, -1.9, 1.1], [-4.3, 1.4, 1.2], [4.3, 1.2, .9], [-1.8, -5, 1.1], [1.3, -5.3, 1.3], [4.1, 4.2, 1.1], [-2, 5.8, .9], [1.9, 5.6, 1]]) pine(x, z, k);
    const flame = (h, wd) => soft([[0, 0], [wd, h * .22], [wd * .55, h * .55], [.02, h], [-wd * .35, h * .6], [-wd, h * .3]], 4);
    const fire = () => { const logs = G(...[-.6, .6].map(a => G(B(.56, .1, .12, '#8a5530', 0, 0, 0)).ry(a)), ...N(7, i => disc(.065, '#c3cbd8', .3 * cos(i / 7 * TAU), -.02, .24 * sin(i / 7 * TAU), .08))); const fl = G(up(flame(.72, .26), '#ff6a2a!', 0, 0, 0), up(flame(.5, .17), '#ffb52a!', 0, 0, .05), up(flame(.29, .09), '#fff27a!', 0, 0, .1)).at(0, .06, 0); fl.rotation.x = -.55; const smoke = N(3, i => up(circ(.1 + i * .035, 12, .15, i), '#b9c2d4', 0, 0, 0, .02)); const o = G(lie(circ(.33, 20), '#ffb44a', 0, -.05, 0, .02), logs, fl, ...smoke); o.fl = fl; o.glow = o.children[0]; o.smoke = smoke; s.add(o); return o; };
    const fires = N(8, fire);
    const spark = N(34, () => { const o = lie(circ(.075, 8), '#ffe14d!', 0, 0, 0, .03); s.add(o); return o; });
    const wait = i => [X(i), Z(7) + .9], at = (r, c) => [X(c), Z(r)];
    const mid = [3, 3], b3 = w(3, 'row'), bq = s.u[2].e + .3, t6 = s.u[5].s - .5, t7 = w(7, 'exactly'), p8 = [w(8, 'first'), w(8, 'first#2'), w(8, 'next'), w(8, 'Then'), w(8, 'next#2', .1)], dead = w(9, 'no', -.1), back9 = w(9, 'back'), mv = w(9, 'move'), g10 = s.u[9].s, g10e = w(10, '2,000', .2), g92 = w(11, 'ways', -.25), g11 = g92 - .9, out = s.u[11].s - .55;
    const state = t => { const P = [], lit = N(8, () => 1); let cur = -1, seen = null, spot = N(8, i => wait(i));
      if (t > b3 - .5 && t < bq) spot[0] = at(...mid);
      if (t > t6 && t < t7) { const r = rng('j' + Math.floor((t - t6) * 7)); const used = new Set(); spot = N(8, () => { let q; do q = Math.floor(r() * 64); while (used.has(q)); used.add(q); return at(Math.floor(q / 8), q % 8); }); }
      else if (t >= t7 && t < s.u[7].s - .1) spot = N(8, i => at(i, [5, 1, 6, 0, 3, 7, 4, 2][i]));
      else if (t >= s.u[7].s - .1) { let p = []; if (t < s.u[9].s) { p8.forEach((a, i) => { if (t >= a) p = [0, 2, 4, 1, 3].slice(0, i + 1); }); if (t >= back9) p = [0, 2, 4, 1]; if (t >= mv) p = [0, 2, 4, 1, 7]; }
        else if (t < g11) { const i = Math.min(ALL.snaps.length - 1, Math.floor(ALL.snaps.length * cl((t - g10) / (g10e - g10)) ** 1.6)); p = ALL.snaps[i].p; seen = i + 2; }
        else { const k = cl((t - g11) / (g92 - g11)); const n = k < 1 ? Math.floor(k * 91) : 0; p = ALL.out[n]; seen = null; }
        p.forEach((c, r) => { spot[r] = at(r, c); }); cur = p.length; }
      return { spot, cur, seen }; };
    s.T = { g92, X, Z, D, state, b3, bq, t6, t7, p8, dead, back9, mv, g10, g10e, g11, out, mid, at };
    s.sfx.push(...p8.map(t => ({ n: 'pop', t, g: .35 })), { n: 'wrong', t: dead + .2, g: .3 }, { n: 'slide', t: mv, g: .45 }, { n: 'fire', t: t7, g: .3 }, { n: 'ding', t: g92, g: .5 }, { n: 'whoosh', t: out, g: .7 });
    const rest = { at: [0, 0, .1], az: 0, el: 50, fov: 34, h: 15.4 }; orbit(s, keys([0, .5, -.3], 50, rest, 15.2, 4, 6), .1);
    const sg = signboard(s, 'DRW', 'Eight campfires #256', [0, .5, -.3], 50);
    const man = s.P.s.root; const stick = G(B(.05, .95, .04, '#8a5530', 0, 0, 0), R(.19, .24, .14, '#fff4dc', 0, .9, 0, .06)); stick.position.set(.3, .55, .42); stick.rotation.z = -.5; man.add(stick);
    const come = guest(s, 's', { x: 420, y: 610, h: 230 });
    return t => { sg(t); const q = state(t), prev = state(t - .18), gone = cl((t - out - .15) / .35), moving = t > t6 && t < t7 || t > g10 && t < g11 + 1.5;
      fires.forEach((o, i) => { const a = prev.spot[i], b = q.spot[i]; let x = b[0], z = b[1]; if (!moving) { const p2 = state(t - .09).spot[i]; x = (a[0] + p2[0] + b[0]) / 3; z = (a[1] + p2[1] + b[1]) / 3; }
        o.position.set(x, hop(t, w(2, '8') + i * .09, .4, .35), z); o.visible = !(t > s.u[7].s - .1 && z > Z(7) + .5); const born = back(cl((t - 1.5 - i * .06) / .4)); o.scale.setScalar(Math.max(.01, born * 1.1));
        const f = 1 + .12 * sin(t * 11 + i * 2.1); o.fl.visible = gone < 1; o.fl.scale.set(1 - gone * .8, Math.max(.01, f * (1 - gone)), 1); o.fl.rotation.z = -1.1 * hop(t, out, .5, 1) + .06 * sin(t * 7 + i); o.glow.visible = gone < .5;
        o.smoke.forEach((m, j) => { const age = ((t - out) * .9 + j / 3 + i * .13) % 1; m.visible = gone > .7; m.position.set(.12 * sin(t * 2 + j + i), .15 + age * 1.1, -age * .25); m.scale.setScalar(.4 + age); }); });
      // sparks running out from the first fire: along its row, column and both diagonals
      const on = t > b3 - .1 && t < bq; spark.forEach((o, i) => { const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]], d = dirs[i % 8], step = 1 + Math.floor(i / 8), r = mid[0] + d[1] * step, c = mid[1] + d[0] * step; const when_ = i % 8 < 2 ? b3 : i % 8 < 4 ? w(3, 'column') : w(3, 'diagonal'); o.visible = on && r >= 0 && r < 8 && c >= 0 && c < 8 && t > when_ + step * .07; if (o.visible) { o.position.set(X(c), .02, Z(r)); o.scale.setScalar(2 + .5 * sin(t * 9 + i)); } });
      come(t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { X, Z, D, at } = T; if (t < 2.4 || t >= s.gst) return;
    const cell = (r, c, col, a = 1, fill) => { const h = D * .46; k.pts([[X(c) - h, .02, Z(r) - h], [X(c) + h, .02, Z(r) - h], [X(c) + h, .02, Z(r) + h], [X(c) - h, .02, Z(r) + h]].map(P), col, 7, { close: 1, a, fill }); };
    const x = (r, c, col = 'r', q = 1, z = 17) => { const p = P([X(c), .05, Z(r)]); k.cross(p[0], p[1], z, col, q, 9); };
    const head = (str, col, z = 56) => k.tag(str, [540, 318], col, { z: Math.min(z, 52) });
    // two on one line is not allowed
    if (t > T.b3 - .1 && t < T.bq) { const R_ = (a, b, q) => { if (q <= 0) return; const A = P([X(a[1]), .05, Z(a[0])]), B_ = P([X(b[1]), .05, Z(b[0])]), M_ = P([X(3), .05, Z(3)]); for (const E of [A, B_]) k.seg(M_[0], M_[1], lerp(M_[0], E[0], q), lerp(M_[1], E[1], q), 'g', 10); }; R_([3, 0], [3, 7], k.on({ t: T.b3 }, .5)); R_([0, 3], [7, 3], k.on('3@column', .4)); R_([0, 0], [7, 7], k.on('3@diagonal', .4)); R_([0, 6], [6, 0], k.on('3@diagonal', .4)); const l = [[T.b3 + .5, 3, 6], [s.wt(3, 'column') + .3, 6, 3], [s.wt(3, 'diagonal') + .3, 5, 5]]; for (const [a, r, c] of l) if (t > a) x(r, c, 'r', cl((t - a) / .25), 34); }
    if (t > T.t6 && t < T.t7) head('over 4,000,000,000 ways', 'r', 58);
    if (t >= T.t7 && t < s.u[7].s - .1) { for (let r = 0; r < 8; r++) { const q = cl((t - T.t7 - r * .2) / .25); if (q <= 0) continue; const h = D * .47; k.pts([[X(0) - h, 0, Z(r) - h], [X(7) + h, 0, Z(r) - h], [X(7) + h, 0, Z(r) + h], [X(0) - h, 0, Z(r) + h]].map(P), 'g', 6, { close: 1, a: q }); const p = P([X(7) + .72, 0, Z(r)]); k.disc('1', p[0], p[1], 27, 'g', { k: q }); } }
    // one row at a time: which squares are safe in the next row
    if (t >= s.u[7].s - .1 && t < s.u[9].s) { let row = null, p = null; const sets = [[0, 2, 4, 1, 3]];
      if (t < T.dead) { const n = T.p8.filter(a => t >= a).length; if (n >= 1 && n < 5) { row = n; p = sets[0].slice(0, n); } }
      else if (t < T.back9) { row = 5; p = [0, 2, 4, 1, 3]; } else if (t < T.mv) { row = 4; p = [0, 2, 4, 1]; }
      if (row !== null) for (let c = 0; c < 8; c++) { const ok = p.every((q, i) => q !== c && abs(q - c) !== row - i); const first = ok && !N(c, j => j).some(j => p.every((q, i) => q !== j && abs(q - j) !== row - i)); if (!ok) x(row, c); else cell(row, c, first && t < T.back9 ? 'g' : 'n'); }
      if (t >= T.p8[0] && t < T.p8[1]) cell(0, 0, 'g');
      if (t >= T.dead && t < T.back9) head('row 6: nowhere safe', 'r');
      if (t >= T.back9 && t < T.mv) head('back up a row', 'g'); if (t >= T.mv) head('move it along', 'g'); }
    if (t >= s.u[9].s && t < T.g11) { const n = T.state(t).seen; head(`${(t >= T.g10e ? 'about 2,000' : n.toLocaleString('en-GB'))} layouts`, 'g', 60); }
    if (t >= T.g11 && t < T.out) { const n = Math.max(1, Math.round(92 * cl((t - T.g11) / (T.g92 - T.g11)))); head(`${n} ways`, 'g', 68); }
  },
});
export default F;
