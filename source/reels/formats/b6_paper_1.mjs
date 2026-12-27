// Paper, batch 6 (1): a berry path at sunset, candles in a power cut, a frozen lake by moonlight and stepping stones in a river (filter: paper). Runs on core/lesson.mjs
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
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .7, ly: .4 }); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const keys = (at, el, rest, wide, ask, wk) => [[{ t: 0 }, { at, az: 0, el, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { ...rest, h: wide }, 1.7], [ask, { ...rest, h: wide * 1.03 }, 1], [`${wk}+-.8`, rest, 1.1]];
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));
const pop = (o, k, sc = 1) => { o.visible = k > .01; o.scale.setScalar(Math.max(.01, k >= 1 ? sc : back(k) * sc)); };
// piecewise path through [time, value] points
const along = (K, t) => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x] = K[i - 1], [b, y] = K[i]; if (t >= a) v = lerp(x, y, eio(cl((t - a) / Math.max(.01, b - a)))); } return v; };

// ------------------------------------------------------------------ 289 · berries before dark. Path places 1..9 are at x = p - 5
const PX = p => p - 5;
const bear = () => {
  const fur = '#7a4a26', dk = '#5e3719';
  const leg = (x, c, z) => G(up(soft([[-.13, .05], [.13, .05], [.12, -.36], [.18, -.42], [-.12, -.42]], 4), c, 0, 0, 0, .12)).at(x, .42, z);
  const legs = [leg(-.34, dk, -.1), leg(.22, dk, -.1), leg(-.2, fur, .1), leg(.34, fur, .1)];
  const body = G(up(soft([[-.62, .3], [-.58, .72], [-.2, .9], [.3, .84], [.52, .55], [.4, .27], [-.2, .2]], 6), fur, 0, 0, 0, .2),
    up(soft([[.2, .62], [.3, 1.02], [.58, 1.12], [.82, .96], [.86, .7], [.62, .52], [.34, .5]], 6), fur, 0, 0, .06, .2),
    up(circ(.13, 16), dk, .34, 1.11, .02, .12), up(circ(.065, 12), '#d79a6a', .34, 1.11, .1, .02),
    up(soft([[.66, .86], [.98, .78], [1.02, .64], [.72, .56], [.6, .7]], 5), '#d79a6a', 0, 0, .18, .08), up(circ(.065, 10), '#1b1626', .99, .77, .24, .03),
    up(circ(.075, 12), '#ffffff', .63, .9, .19, .02), up(circ(.042, 10), '#1b1626', .65, .9, .21, .02), up(circ(.1, 12), dk, -.6, .66, -.02, .1));
  const o = G(...legs, body); o.legs = legs; o.body = body; return o; };
const hedgehog = () => {
  const spikes = N(22, i => { const a = PI * (i / 21) * 1.12 - .12, r = i % 2 ? .78 : .56; return [.18 + r * cos(a) * .95, .3 + r * sin(a)]; });
  const jaw = G(up(soft([[0, 0], [-.3, -.01], [-.24, -.1], [0, -.08]], 4), '#d9a676', 0, 0, 0, .08), up([[0, .01], [-.27, 0], [-.2, -.04]], '#7a2233', 0, 0, .05, .02)).at(-.38, .36, .14);
  const o = G(up([...spikes, [-.3, .08], [.6, .06]], '#6b4a30', 0, 0, -.02, .2), up(soft([[-.42, .2], [-.28, .66], [.14, .62], [.34, .28], [.1, .06], [-.3, .08]], 5), '#e8bd8c', -.05, 0, .1, .1),
    up(soft([[-.36, .56], [-.82, .44], [-.84, .36], [-.4, .3]], 4), '#e8bd8c', 0, 0, .12, .1), up(circ(.075, 12), '#2a1c12', -.82, .43, .18, .04), up(circ(.1, 14), '#ffffff', -.34, .54, .19, .02), up(circ(.056, 12), '#1b1626', -.37, .54, .21, .02), jaw,
    up(circ(.085, 12), '#c98d62', -.06, .66, .16, .05), up(circ(.1, 10), '#8a5a3a', -.22, .06, .2, .1), up(circ(.1, 10), '#8a5a3a', .2, .06, .2, .1),
    // the empty basket, held out in front
    G(up([[-.24, .22], [.24, .22], [.17, -.1], [-.17, -.1]], '#d9a24a', 0, 0, 0, .14), up(rect(.54, .07), '#b07a2c', 0, .23, .03, .14), ...[-.09, .09].map(x => up(rect(.035, .28), '#b07a2c', x, .06, .08, .02)), up(N(13, i => [-.2 * cos(PI * i / 12), .2 * sin(PI * i / 12)]).concat(N(13, i => [.165 * cos(PI * i / 12), .165 * sin(PI * i / 12)])), '#b07a2c', 0, .24, 0, .04)).at(-.68, .02, .25),
    up(soft([[-.14, .22], [-.5, .3], [-.56, .22], [-.2, .08]], 4), '#c98d62', 0, 0, .24, .06));
  o.jaw = jaw; return o; };
F.QQ289 = lesson({
  skin, n: 15, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.93, .62, .42], [.98, .8, .55], { key: [1.14, 1.08, 1.0] }), post: paper, music: 'folk*.6', cy: [860, 900, 668], y0: 992, rowZ: 46, rowH: 60,
  facts: [['2@5#1', 'bear on', '5', 'b'], ['2@8', 'bushes:', '8, 3, 6', 'r'], ['3@4', '', '4 steps', 'g']],
  work: [['6@biggest', 'left only: {r|8}'], ['7@Could', 'both sides: 1 + 4 = {r|5} steps'], ['10@try', 'right only: 3 + 6'], ['11@9', '{g|9} berries in {g|3} steps']], answer: ['13@9', '9 berries'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the sky, one sheet for each step the sun has gone down
    const SKY = [['#f7b267', '#f9cc84', '#fbe0a2'], ['#ee9a62', '#f4b377', '#f9cd92'], ['#cf7b6c', '#dd9677', '#eab287'], ['#8c5f86', '#a5718a', '#bd878c'], ['#46477a', '#565488', '#6a6293']];
    const skies = SKY.map(c => { const o = G(up(rect(30, 44), c[0], 0, 0, -3, .05), up(rect(30, 9), c[1], 0, -1, -2.9, .05), up(rect(30, 6), c[2], 0, -1, -2.8, .05)); s.add(o); return o; });
    const lr = rng('s289'), stars = N(26, () => { const o = up(circ(.03 + lr() * .03, 8), '#fff6cf!', (lr() - .5) * 9, 3 + lr() * 6, -2.6); s.add(o); return o; });
    const sun = G(up(circ(.66, 36), '#ffd98a!', 0, 0, 0, .02), up(circ(.5, 36), '#ffc31c!', 0, 0, .04, .03)); sun.position.z = -2.2; s.add(sun);
    const ridge = (y, a, p, c, z) => s.add(up([[-9, -14], ...N(37, i => [-9 + i * .5, y + a * sin(i * .55 + p) + a * .4 * sin(i * 1.3 + p)]), [9, -14]], c, 0, 0, z, .06));
    ridge(1.55, .34, 3.4, '#c4764a', -1.8); ridge(.75, .22, 1.2, '#8f9a4c', -1.2);
    // ground and path
    s.add(up(rect(20, 14), '#5f8a3c', 0, -7.15, -.3, .2), up(rect(20, .16), '#79a84a', 0, -.12, -.1, .24), up(soft([[-6, -.04], [6, -.04], [6, -.56], [-6, -.56]], 1), '#e6bd7c', 0, 0, .14, .1));
    for (let p = 1; p <= 9; p++) s.add(up(soft([[-.3, -.11], [.3, -.11], [.3, -.46], [-.3, -.46]], 4), p === 5 ? '#fff4dc' : '#f4dca8', PX(p), 0, .24, .06));
    for (let i = 0; i < 24; i++) { const x = (lr() - .5) * 9, y = -2.1 - lr() * 3.6; s.add(up([[-.18, 0], [-.07, .3], [-.02, .08], [.04, .36], [.09, .08], [.17, .26], [.2, 0]], i % 2 ? '#4e7630' : '#6f9d45', x, y, .1)); }
    // three bushes with countable berries. Each has a bright one and a dull one
    const BUSH = [{ p: 2, n: 8 }, { p: 6, n: 3 }, { p: 8, n: 6 }];
    const spots = { 8: [[-.42, .3], [0, .44], [.42, .3], [-.24, -.02], [.22, .02], [-.46, -.28], [0, -.34], [.46, -.26]], 3: [[-.34, .14], [.3, .24], [.02, -.24]], 6: [[-.36, .3], [.14, .38], [.4, .04], [-.06, .02], [-.4, -.26], [.2, -.3]] };
    const bush = BUSH.map(({ p, n }) => {
      const leaf = (cs) => G(up(soft([[-.78, -.3], [-.66, .34], [-.3, .68], [.2, .72], [.66, .4], [.78, -.2], [.4, -.6], [-.4, -.6]], 6), cs[0], 0, 0, 0, .2), up(soft([[-.6, -.2], [-.46, .34], [-.06, .58], [.38, .4], [.58, -.12], [.22, -.44], [-.34, -.44]], 6), cs[1], 0, 0, .14, .06));
      const bright = leaf(['#2f7a3c', '#46994a']), dull = leaf(['#4c6650', '#5d7a5c']); const o = G(bright, dull); o.position.set(PX(p), 1.95, -.2); s.add(o); s.add(up(rect(.16, 1.3), '#6b4226', PX(p), .6, -.34, .1));
      const berry = spots[n].map(([x, y]) => { const b = G(up(circ(.145, 16), '#e0243c', 0, 0, 0, .1), up(circ(.04, 8), '#ffb3bd', -.045, .05, .07, .02)); b.position.set(PX(p) + x, 1.95 + y, .12); s.add(b); return { b, x: PX(p) + x, y: 1.95 + y }; });
      return { p, n, o, bright, dull, berry };
    });
    const me = bear(); me.position.z = .55; s.add(me);
    // ---- the three tries. walk = [time, place]
    const back6 = s.u[5].e + .15;
    const e1 = [w(6, 'takes'), w(6, 'steps'), w(6, 'there', .05)];
    const g1 = w(7, 'goes', .1), r2 = [w(8, 'come', -.1), w(8, 'back', -.1), w(8, '8', -.2), w(8, '8', .5)];
    const t10a = w(10, 'step', -.1), t10b = [w(10, '2', -.1), w(10, 'gets#2', -.1)];
    const home2 = s.u[9].s - 1.5;
    const walk = [[0, 5], [e1[0] - .4, 5], [e1[0], 4], [e1[1], 3], [e1[2], 2], [back6 - .4, 2], [back6 + .45, 5], [g1 - .45, 5], [g1 + .1, 6], [r2[0] - .45, 6], [r2[0], 5], [r2[1], 4], [r2[2], 3], [r2[3], 2], [home2 + .3, 2], [home2 + 1.5, 5], [t10a - .45, 5], [t10a, 6], [t10b[0] - .35, 6], [t10b[0], 7], [t10b[1], 8]];
    // when a bush is emptied, and when it grows back
    const EAT = [[[e1[2], back6]], [[g1 + .1, home2], [t10a, 1e9]], [[t10b[1], 1e9]]];
    const eaten = (i, t) => EAT[i].find(([a, b]) => t >= a && t < b);
    // how far down the sun is, in steps
    const SUN = [[0, 0], [w(3, 'dark', -.3), 0], [w(3, 'dark', .5), 1], [w(3, 'steps', .3), 1], [w(3, 'steps', .9), 0],
      [e1[0] - .4, 0], [e1[0], 1], [e1[1], 2], [e1[2], 3], [back6, 3], [back6 + .5, 0], [g1 - .45, 0], [g1 + .1, 1], [r2[0] - .45, 1], [r2[0], 2], [r2[1], 3], [r2[2], 4], [home2 + .3, 4], [home2 + 1.3, 0], [t10a - .45, 0], [t10a, 1], [t10b[0] - .35, 1], [t10b[0], 2], [t10b[1], 3]];
    s.T = { walk, e1, g1, r2, t10a, t10b, back6, home2, eaten };
    s.sfx.push(...[...e1, g1, ...r2, t10a, ...t10b].map(t => ({ n: 'pop', t, g: .35 })), { n: 'wrong', t: w(8, 'many'), g: .35 }, { n: 'ding', t: t10b[1] + .1, g: .5 }, { n: 'owl', t: w(3, 'dark'), g: .25 });
    const rest = { at: [0, .6, 0], az: 0, el: 2, fov: 34, h: 15.7 }; orbit(s, keys([0, 1.2, 0], 2, rest, 15.9, 4, 6), .06);
    const sg = signboard(s, 'BAIN COMPANY', 'Berries before dark #289', [0, 1.2, 0], 2);
    const hh = hedgehog(); s.add(hh); const come = guest(s, 'b', { obj: hh, from: 'below', x: 400, y: 700, h: 270, unit: 1, up: .4, keep: true });
    return t => { sg(t);
      const dark = along(SUN, t), lv = Math.round(dark); skies.forEach((o, i) => o.visible = i === lv);
      sun.position.set(-1, 3.35 - .53 * dark, -2.2); stars.forEach((o, i) => o.visible = dark > 2.6 && i < (dark - 2.5) * 18);
      // bushes: the one being talked about stays bright
      let lit = null; if (t > s.u[5].s && t < back6) lit = [0]; else if (t > s.u[6].s && t < home2) lit = t < r2[0] ? [1] : [0]; else if (t > s.u[9].s && t < s.u[11].s) lit = [1, 2]; else if (t >= s.u[11].s && t < s.gst) lit = [0];
      bush.forEach((b, i) => { const on = !lit || lit.includes(i); b.bright.visible = on; b.dull.visible = !on; const e = eaten(i, t);
        const hello = t > 2.4 && t < s.u[2].s ? hop(t, w(2, ['8', '3#2', '6'][i]) - .05, .45, 1) : 0; b.o.scale.setScalar(1 + .14 * hello);
        const grown = EAT[i].filter(([, z]) => t >= z).pop();
        b.berry.forEach((q, j) => { let x = q.x, y = q.y, sc = 1 + .5 * hello, z = .12; if (e) { const f = cl((t - e[0] - j * .03) / .4), bx = PX(b.p); x = lerp(q.x, bx + .5, eio(f)); y = lerp(q.y, .75, eio(f)) + hop(f, 0, 1, .4); sc = 1 - cl((f - .7) / .3); z = .9; } else if (grown) sc = cl((t - grown[1] - j * .02) / .3); q.b.visible = sc > .01; q.b.position.set(x, y, z); q.b.scale.setScalar(Math.max(.01, sc)); }); });
      const p = along(walk, t), v = along(walk, t + .06) - along(walk, t - .06), moving = abs(v) > .004;
      let face = 1; for (let i = 1; i < walk.length; i++) if (t >= walk[i - 1][0] && walk[i][1] !== walk[i - 1][1]) face = walk[i][1] < walk[i - 1][1] ? -1 : 1;
      me.position.set(PX(p), -.14 + (moving ? .07 * abs(sin(p * PI * 2)) : 0), .55); me.scale.set(face, 1, 1);
      me.legs.forEach((l, i) => l.rotation.z = moving ? .5 * sin(p * TAU + (i % 3 ? 0 : PI)) : 0); me.body.rotation.z = t > w(3, 'walk') && t < w(3, 'steps', .5) ? .05 * sin(t * 14) : 0;
      come(t); hh.jaw.rotation.z = .5 * mouth(s, 'b', t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.4) return;
    for (let p = 1; p <= 9; p++) { const v = P([PX(p), -.285, .3]); k.tag(String(p), v, 'w', { z: p === 5 ? 52 : 38, plain: true }); }
    // berry counts over the bushes
    [[2, 8, '8'], [6, 3, '3#2'], [8, 6, '6']].forEach(([p, n, q], i) => { if (t < s.wt(2, q) - .1) return; const e = T.eaten(i, t); k.tag(e && t > e[0] + .3 ? '0' : String(n), P([PX(p), 3.05, 0]), e && t > e[0] + .3 ? 's' : 'r', { z: 58, k: cl((t - s.wt(2, q) + .1) / .3) }); });
    if (t > s.wt(2, '5#1') - .1 && t < s.u[2].s) { const v = P([0, -.56, .3]); k.arrow(v[0], v[1] + 110, v[0], v[1] + 14, 'b', 14, { h: 36 }); }
    // four steps to spend
    if (t > s.wt(3, '4') - .1 && t < s.u[5].s) { const v = P([0, -1.25, .3]); k.tag('4 steps left', [v[0], v[1] + 6], 'g', { z: 52, k: cl((t - s.wt(3, '4') + .1) / .3) }); N(4, i => k.disc(String(i + 1), v[0] - 150 + i * 100, v[1] + 96, 32, 'g', { k: cl((t - s.wt(3, '4') - i * .15) / .25) })); }
    // one numbered paw for every step, under the place it lands on. The way back goes on a second row
    const paw = (n, p, row, at, c) => { if (t < at) return; const v = P([PX(p), row ? -1.38 : -.93, .3]); k.disc(String(n), v[0], v[1], 36, c, { k: cl((t - at) / .25), tc: '#ffffff' }); };
    const total = (str, c, at) => k.tag(str, P([-1, 1.75, 0]), c, { z: 56, k: cl((t - at) / .3) });
    if (t > s.u[5].s - .1 && t < T.back6) { T.e1.forEach((a, i) => paw(i + 1, 4 - i, 0, a, 'b'));
      if (t > T.e1[2] + .2) total('8 berries', 'r', T.e1[2] + .2);
      const a = (s.wt(6, 'left#2') + -.1) - .1; if (t > (s.wt(6, 'step') + -.1) && t > a - .3) { const v = P([PX(2), -1.38, .3]), q = cl((t - a + .3) / .35); k.arrow(v[0] - 8, v[1], v[0] - 108, v[1], 's', 10, { k: q }); k.arrow(v[0] + 8, v[1], v[0] + 108, v[1], 's', 10, { k: q }); if (t > s.wt(6, 'nothing')) { k.cross(v[0] - 128, v[1], 24, 'r', cl((t - s.wt(6, 'nothing')) / .3)); k.cross(v[0] + 128, v[1], 24, 'r', cl((t - s.wt(6, 'nothing') - .15) / .3)); } } }
    if (t > s.u[6].s && t < s.u[9].s) { paw(1, 6, 0, T.g1 + .1, 'g'); [5, 4, 3].forEach((p, i) => paw(i + 2, p, 1, T.r2[i], 'g')); paw(5, 2, 1, T.r2[3], 'r');
      if (t > T.g1 + .3 && t < T.r2[3] + .2) total('3 berries', 'r', T.g1 + .3); if (t >= T.r2[3] + .2 && t < s.u[8].s) total('5 steps', 'r', T.r2[3] + .2);
      if (t > s.wt(8, 'many') - .2 && t < s.u[8].s) k.tag('1 too many', P([-1, 1.12, .3]), 'r', { z: 50, k: cl((t - s.wt(8, 'many') + .2) / .3) });
      if (t > s.wt(8, 'many') - .2) { const v = P([PX(2), -1.38, .3]); k.cross(v[0] - 84, v[1], 30, 'r', cl((t - s.wt(8, 'many') + .2) / .3)); }
      // the stretch walked twice
      if (t > s.u[8].s) { const a = P([PX(5), .3, .3]), b = P([PX(6), .3, .3]); k.seg(a[0], a[1], lerp(a[0], b[0], cl((t - s.wt(9, 'pay') + .2) / .3)), a[1], 'r', 14); if (t > s.wt(9, 'twice') - .15) k.seg(a[0], a[1] + 22, lerp(a[0], b[0], cl((t - s.wt(9, 'twice') + .15) / .3)), a[1] + 22, 'r', 14); if (t > s.wt(9, 'twice')) k.tag('paid twice', [(a[0] + b[0]) / 2, a[1] - 54], 'r', { z: 44, k: cl((t - s.wt(9, 'twice')) / .3) }); } }
    if (t > s.u[9].s && t < s.gst) { paw(1, 6, 0, T.t10a, 'n'); paw(2, 7, 0, T.t10b[0], 'n'); paw(3, 8, 0, T.t10b[1], 'n');
      if (t > T.t10a + .25) total(t < T.t10b[1] + .3 ? '3 berries' : t < s.wt(11, '9') - .1 ? '3 + 6' : '9 berries', t < s.wt(11, '9') - .1 ? 'r' : 'n', T.t10a + .25);
      if (t > s.wt(12, 'leave') - .3) k.tag('leave it', P([PX(2), .82, .3]), 'r', { z: 48, k: cl((t - s.wt(12, 'leave') + .3) / .3) }); }
  },
});

// ------------------------------------------------------------------ 366 · candles in a power cut. A candle is made of hours: each hour is HH tall
const HH = .85, CW = .82;
const mouse = () => {
  const jaw = G(up(soft([[0, 0], [.24, -.02], [.18, -.1], [0, -.07]], 4), '#b9b6c6', 0, 0, 0, .08), up([[0, .01], [.2, -.01], [.14, -.04]], '#7a2233', 0, 0, .05, .02)).at(.24, .72, .12);
  const o = G(up(soft([[-.36, 0], [-.3, .5], [0, .66], [.28, .5], [.32, 0]], 6), '#a7a3b8', 0, 0, 0, .2), up(soft([[-.16, .04], [-.12, .4], [.06, .46], [.18, .3], [.16, .04]], 5), '#e9e4f0', 0, 0, .12, .03),
    up(soft([[-.16, .62], [-.14, 1.02], [.14, 1.12], [.34, .92], [.54, .8], [.52, .72], [.2, .62]], 5), '#a7a3b8', 0, 0, .06, .18),
    ...[[-.18, 1.16, .22], [.2, 1.26, .2]].map(([x, y, r]) => G(up(circ(r, 20), '#a7a3b8', 0, 0, 0, .1), up(circ(r * .62, 20), '#f2a7b4', 0, 0, .07, .02)).at(x, y, -.02)),
    up(circ(.055, 10), '#f07c92', .54, .79, .18, .04), up(circ(.085, 12), '#ffffff', .22, .92, .17, .02), up(circ(.048, 10), '#1b1626', .24, .92, .19, .02), jaw,
    up([[-.3, .08], [-.66, .1], [-.82, .34], [-.76, .36], [-.62, .17], [-.3, .18]], '#f2a7b4', 0, 0, -.06),
    // an empty matchbox in its paws
    G(up(rect(.42, .27), '#2f8a8f', 0, 0, 0, .1), up(rect(.34, .18), '#fff4dc', .07, -.02, .07, .03), up(rect(.26, .1), '#3a2216', .09, -.02, .095, .02)).at(.3, .34, .22),
    up(circ(.08, 12), '#f2a7b4', .12, .3, .3, .05), up(circ(.08, 12), '#f2a7b4', .5, .28, .3, .05));
  o.jaw = jaw; return o; };
F.QQ366 = lesson({
  skin, n: 16, ask: 5, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'night', look: look([.07, .08, .18], [.16, .12, .26], { key: [1.12, 1.04, .98] }), post: paper, music: 'waltz*.5', cy: [800, 860, 622], y0: 992, rowZ: 46, rowH: 60,
  facts: [['2@same', '', 'all the same', 'b'], ['3@hour', 'day n:', 'n candles, 1 hour', 'g'], ['4@same', 'all finish', 'together', 'r']],
  work: [['7@10', '4 candles: 10 ÷ 4 = {r|2½}'], ['8@even', 'even numbers: {r|no}'], ['9@15', '5 candles: 15 ÷ 5 = {g|3}'], ['10@Match', 'days 1+4, 2+3, then 5']], answer: ['14@odd', 'only odd numbers'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(up(rect(30, 46), '#2b2752', 0, 0, -2.2));
    const lr = rng('s366'); for (let j = -12; j < 16; j++) for (let i = -6; i <= 6; i++) if (lr() > .8) s.add(up(rect(.14, .14), '#3a3566', i * .8 + (j % 2) * .4, j * .6, -2.1).rz(PI / 4));
    // a window with the whole street dark
    s.add(up(rect(3.1, 2.3), '#e8d9b8', -1.2, 4.9, -2.0), up(rect(2.85, 2.05), '#141b3d', -1.2, 4.9, -1.9), up(circ(.34), '#ffe9a8!', -2, 5.35, -1.8, .03), ...[[-2.15, .5], [-1.45, .9], [-.75, .6], [-.15, .8]].map(([x, h]) => up(rect(.55, h), '#05070f', x, 3.9 + h / 2, -1.75)), up(rect(.1, 2.3), '#e8d9b8', -1.2, 4.9, -1.7));
    // the table
    s.add(up(rect(12, .3), '#b9783f', 0, -.17, -.1, 1.0), up(rect(12, 9), '#6b4226', 0, -4.8, -.3, .3), up(rect(12, .14), '#d99a58', 0, -.02, .42, .06));
    for (const x of [-2.6, 0, 2.6]) s.add(up(rect(.07, 8.6), '#57331c', x, -4.9, -.1, .05));
    const cand = N(7, () => {
      const wax = up([[-CW / 2, 0], [CW / 2, 0], [CW / 2, 1], [-CW / 2, 1]], '#f4e6c2', 0, 0, 0, .3), shine = up([[-.22, 0], [-.1, 0], [-.1, 1], [-.22, 1]], '#fffaf0', 0, 0, .17, .02);
      const lines = [1, 2].map(h => up(rect(CW + .02, .05), '#c8a060', 0, h * HH, .19, .02));
      const top = G(up(soft([[-CW / 2, 0], [0, -.05], [CW / 2, 0], [0, .09]], 4), '#fff6da', 0, 0, .02, .34), up(rect(.045, .2), INK, 0, .14, .03, .05));
      const flame = G(up(circ(.46, 24), '#c8741f!', 0, .2, -.34, .01), up(soft([[0, -.02], [.17, .12], [.13, .3], [0, .54], [-.13, .3], [-.17, .12]], 5), '#ff8a1e!', 0, 0, .05, .06), up(soft([[0, .02], [.08, .12], [0, .32], [-.08, .12]], 5), '#fff27a!', 0, 0, .11, .03));
      const smoke = G(up(circ(.09, 10), '#b9b4d6', 0, .1, 0), up(circ(.12, 10), '#9c97bd', .08, .32, 0));
      const o = G(wax, shine, ...lines, top, flame, smoke, up(soft([[-.52, 0], [.52, 0], [.4, -.14], [-.4, -.14]], 3), '#d9a832', 0, .12, .1, .4)); s.add(o); return { o, wax, shine, lines, top, flame, smoke };
    });
    // loose hours of wax that get shared out
    const slice = N(15, () => { const h = [0, 1].map(j => G(up(rect(CW - .05, HH / 2 - .02), '#ffd98a', 0, 0, 0, .28), up(rect(CW - .2, .06), '#ffefc2', 0, .09, .16, .02))); h.forEach(o => { o.visible = false; s.add(o); }); return h; });
    // ---- heights (in hours) and flames against time
    const n4 = s.u[6].s - .15, n5 = s.u[8].s - .1;
    const demo = [w(3, '1#2'), w(3, '2#2'), w(3, 'Then'), w(3, 'last')], pick = [[0], [1, 2], [0, 3, 4], [0, 1, 2, 3, 4]];
    const even0 = s.u[3].s + .1, gone = w(4, 'end'), regrow = s.u[4].s - .1;
    const d1 = w(10, 'burn'), d4 = w(10, 'other', -.15), d2 = w(11, '2#2', -.1), d3 = w(11, '3#2', -.15), d5 = w(12, 'burn');
    const BURN = [[d1, [0]], [d4, [1, 2, 3, 4]], [d2, [1, 2]], [d3, [0, 3, 4]], [d5, [0, 1, 2, 3, 4]]];
    const H = (i, t) => {   // [height, lit, smoke]
      if (t < n4) { let h = 2.6, lit = false; demo.forEach((a, d) => { const b = d < 3 ? demo[d + 1] : even0; if (pick[d].includes(i)) { h -= .35 * cl((t - a) / Math.max(.3, b - a - .15)); if (t >= a && t < b - .12) lit = true; } });
        if (t >= even0) { h = lerp(h, 2.6, eio((t - even0) / .4)); const go = s.u[3].s + .9; lit = t > go - .2 && t < gone + .05; h = lerp(h, .12, cl((t - go) / Math.max(.5, gone - go))); }
        if (t >= regrow) h = lerp(.12, 2.6, eio((t - regrow) / .5)); return [h, lit, t > gone && t < regrow]; }
      if (t < n5) return [t < s.u[6].s + .1 ? 2.6 * (1 - cl((t - n4) / .2)) : 0, false, false];
      if (t < s.u[9].s - .1) return [0, false, false];
      let h = 3, lit = false; BURN.forEach(([a, who], d) => { if (who.includes(i)) { h -= eio((t - a) / (d === 4 ? 2.2 : 1.1)); if (t >= a - .1 && t < a + (d === 4 ? 2.3 : 1.2)) lit = true; } });
      return [Math.max(0, h), lit, t > d5 + 2.3 && i < 5];
    };
    const count = t => t < w(5, 'many') - .1 ? 5 : t < n4 ? 7 : t < n5 ? 4 : 5;
    const X = (i, t) => { const n = count(t), sp = n === 7 ? 1.05 : 1.3; const a = (i - (count(Math.max(0, t - .35)) - 1) / 2), b = (i - (n - 1) / 2), f = t > .35 && count(t - .35) !== n ? eio(cl(1 - (nextChange(t) / .35))) : 1; return lerp(a * (count(Math.max(0, t - .35)) === 7 ? 1.05 : 1.3), b * sp, f); };
    const changes = [w(5, 'many') - .1, n4, n5]; const nextChange = t => { const c = changes.filter(a => a <= t).pop(); return c === undefined ? .35 : Math.max(0, c + .35 - t); };
    // the hours: where each one waits, and where it ends up
    const drop4 = w(7, 'share'), drop5 = w(9, "That's");
    const pile = (i, n) => { const g = N(n, d => d + 1); let d = 0, k = i; while (k >= g[d]) k -= g[d++]; return [d, k]; };
    const groupX = n => { const gap = .2, sw = n === 4 ? .56 : .4; const tot = N(n, d => (d + 1) * sw).reduce((a, b) => a + b, 0) + gap * (n - 1); return (d, k) => -tot / 2 + N(d, j => (j + 1) * sw + gap).reduce((a, b) => a + b, 0) + sw / 2 + k * sw; };
    const dest = (i, n) => { // slice i goes to [candle, level] as halves
      if (n === 4) return i < 8 ? [0, 1].map(j => [i % 4, (i / 4 | 0) + .25 + j * .5]) : [0, 1].map(j => [(i - 8) * 2 + j, 2.25]);
      return [0, 1].map(j => [i % 5, (i / 5 | 0) + .25 + j * .5]); };
    s.T = { n4, n5, demo, H, X, count, drop4, drop5, BURN, groupX, pile, d5, gone, regrow };
    s.sfx.push(...demo.map(t => ({ n: 'fire', t, g: .25 })), ...BURN.map(([t]) => ({ n: 'fire', t, g: .3 })), { n: 'slidedown', t: drop4, g: .35 }, { n: 'slidedown', t: drop5, g: .35 }, { n: 'wrong', t: w(8, "doesn't"), g: .35 }, { n: 'whoosh', t: d5 + 2.2, g: .4 });
    const rest = { at: [0, 1.6, 0], az: 0, el: 2, fov: 34, h: 14 }; orbit(s, keys([0, 1.8, 0], 2, rest, 14.4, 5, 7), .06);
    const sg = signboard(s, 'MAVEN SECURITIES', 'Candles in a power cut #366', [0, 1.8, 0], 2);
    const m = mouse(); s.add(m); const come = guest(s, 'o', { obj: m, from: 'left', x: 440, y: 650, h: 370, unit: 1.3, up: .65 });
    return t => { sg(t);
      const n = count(t);
      cand.forEach((c, i) => { c.o.visible = i < n; if (i >= n) return; const [h, lit, smoke] = H(i, t); c.o.position.set(X(i, t), 0, .15); const y = Math.max(.02, h * HH);
        c.wax.scale.y = c.shine.scale.y = y; c.wax.visible = c.shine.visible = h > .03; c.lines.forEach((l, j) => l.visible = h > j + 1.05); c.top.position.y = y; c.top.visible = h > .03 || (t > d5 + 1 && i < 5); c.flame.visible = lit && h > .02; c.flame.position.y = y + .2; const f = 1 + .12 * sin(t * 17 + i * 2.3) + .07 * sin(t * 29 + i); c.flame.scale.set(1 + .05 * sin(t * 11 + i), f, 1); c.smoke.visible = smoke; c.smoke.position.set(.06 * sin(t * 2 + i), y + .25 + .06 * sin(t * 3 + i), 0); });
      // hours of wax: pile up, then drop into candles
      const nn = t < n5 ? 4 : 5, total = nn * (nn + 1) / 2, show = t >= n4 && t < s.u[9].s - .1, at = nn === 4 ? drop4 : drop5, appear = nn === 4 ? [w(7, '1'), w(7, '2#1'), w(7, '3'), w(7, '4#2')] : N(5, d => w(9, 'add', -.3) + d * .2), gx = groupX(nn);
      slice.forEach((halves, i) => { if (!show || i >= total) { halves.forEach(o => o.visible = false); return; } const [d, k] = pile(i, nn); const born = cl((t - appear[d] - k * .03) / .25), x0 = gx(d, k), y0 = 1.95, sc = nn === 4 ? .68 : .48;
        dest(i, nn).forEach(([c, lv], j) => { const o = halves[j], f = eio(cl((t - at - i * .07) / .7)); o.visible = born > .01; o.position.set(lerp(x0, X(c, t), f), lerp(y0 + (j - .5) * HH / 2 * sc, lv * HH, f) + hop(f, 0, 1, .35), .4); o.scale.set(Math.max(.01, lerp(sc, 1, f) * back(born)), Math.max(.01, lerp(sc, 1, f) * back(born)), 1); }); });
      come(t); m.jaw.rotation.z = -.55 * mouth(s, 'o', t); };
  },
  draw(k) {
    const { t, s, P, g } = k, T = s.T, { H, X } = T; if (t < 2.4) return;
    const top = [540, 392];
    const under = (i, str, c, at, z = 46) => { if (t < at) return; const v = P([X(i, t), -.55, .45]); k.tag(str, v, c, { z, k: cl((t - at) / .3) }); };
    // the rules, shown with candles
    if (t > T.demo[0] - .1 && t < s.u[3].s) { const d = T.demo.filter(a => t >= a - .1).length - 1; k.tag(['day 1: burn 1', 'day 2: burn 2', 'day 3: burn 3', 'last day: burn all'][Math.max(0, d)], top, 'g', { z: 58 }); }
    if (t > s.wt(4, 'all') - .1 && t < T.regrow) k.tag('all out together', top, 'r', { z: 58, k: cl((t - s.wt(4, 'all') + .1) / .3) });
    if (t > s.wt(5, 'many') - .1 && t < T.n4) k.tag('how many candles?', P([0, -.8, .45]), 'b', { z: 62, k: cl((t - s.wt(5, 'many') + .1) / .3) });
    // four
    if (t > T.n4 && t < T.n5) {
      const g4 = T.groupX(4), at = [s.wt(7, '1'), s.wt(7, '2#1'), s.wt(7, '3'), s.wt(7, '4#2')];
      if (t < T.drop4 + .1) at.forEach((a, d) => { if (t >= a) { const v = P([g4(d, d / 2), 2.55, .4]); k.tag(String(d + 1), v, 'g', { z: 48, k: cl((t - a) / .25) }); } });
      if (t > s.wt(7, '10') - .1 && t < s.wt(7, 'half') - .3) k.tag('10 hours', P([0, -.55, .45]), 'g', { z: 52, k: cl((t - s.wt(7, '10') + .1) / .3) });
      N(4, i => under(i, '2½', t > s.wt(8, "doesn't") - .1 ? 'r' : 'b', (s.wt(7, 'half') + -.3) + i * .08, 52));
      // only whole hours can be burned
      if (t > s.wt(8, 'whole') - .2) N(4, i => { const v = P([X(i, t), 2.25 * HH, .5]); k.pts([[v[0] - 62, v[1] - 38], [v[0] + 62, v[1] - 38], [v[0] + 62, v[1] + 38], [v[0] - 62, v[1] + 38]], 'r', 9, { close: 1, a: cl((t - s.wt(8, 'whole') + .2) / .3) }); });
      if (t > s.wt(8, "doesn't") - .1 && t < s.wt(8, 'same') - .1) k.cross(540, 620, 130, 'r', cl((t - s.wt(8, "doesn't") + .1) / .35), 26);
      if (t > s.wt(8, 'same') - .1) ['2', '4', '6', '8'].forEach((n, i) => { const x = 330 + i * 140, q = cl((t - s.wt(8, 'same') + .1 - i * .15) / .25); k.tag(n, [x, 440], 'w', { z: 62, k: q }); k.cross(x, 440 + 74, 24, 'r', cl(q * 1.4 - .4)); });
    }
    // five
    if (t > T.n5 && t < s.u[9].s - .1) {
      const g5 = T.groupX(5); if (t < T.drop5 + .1) N(5, d => { const a = (s.wt(9, 'add') + -.3) + d * .2; if (t >= a) { const v = P([g5(d, d / 2), 2.55, .4]); k.tag(String(d + 1), v, 'g', { z: 44, k: cl((t - a) / .25) }); } });
      if (t > s.wt(9, '15') - .1 && t < s.wt(9, '3') - .1) k.tag('15 hours', P([0, -.55, .45]), 'g', { z: 52, k: cl((t - s.wt(9, '15') + .1) / .3) });
      N(5, i => under(i, '3', 'n', (s.wt(9, '3') + -.1) + i * .08, 56));
      if (t > s.wt(9, 'But') - .1) k.tag('but can you do it?', [540, 446], 'r', { z: 48, k: cl((t - s.wt(9, 'But') + .1) / .3) });
    }
    // the five days, matched up
    if (t > s.u[9].s - .1 && t < s.gst + .1 && t < s.u[12].s) {
      const days = T.BURN.map(b => b[0]), order = [0, 2, 3, 1, 4], col = ['b', 'g', 'g', 'b', 'n'];
      N(5, d => { const x = 160 + d * 190, now = order[d], on = t >= days[now] - .1, cur = on && t < (days[now + 1] ?? 1e9) - .1; k.tag(`day ${d + 1}`, [x, 368], on ? col[d] : 's', { z: cur ? 50 : 40, a: on ? 1 : .75 }); });
      const link = (a, b, c, at, lv) => { if (t < at) return; const q = cl((t - at) / .35), xa = 160 + a * 190, xb = 160 + b * 190; k.pts(N(21, j => { const f = j / 20 * q; return [lerp(xa, xb, f), 404 + lv * sin(PI * f)]; }), c, 9); };
      link(0, 3, 'b', days[1], 62); link(1, 2, 'g', days[3], 30);
    }
    // hours left on each candle while they burn
    if (t > s.u[9].s - .1 && t < s.gst) N(5, i => { const [h] = H(i, t); const burnt = Math.round(3 - h); under(i, burnt ? `${burnt}h` : '0h', burnt === 3 ? 'n' : burnt ? 'b' : 's', s.u[9].s - .1, 46); });
    if (t > (s.wt(10, 'everybody') + -.1) && t < s.u[10].s) k.tag('1 hour each', [540, 510], 'b', { z: 48, k: cl((t - s.wt(10, 'everybody') + .1) / .3) });
    if (t > (s.wt(11, 'another') + -.1) && t < s.u[11].s) k.tag('2 hours each', [540, 510], 'g', { z: 48, k: cl((t - s.wt(11, 'another') + .1) / .3) });
    if (t > T.d5 + 2.2 && t < s.u[12].s) k.tag('all out together', [540, 510], 'n', { z: 54, k: cl((t - T.d5 - 2.2) / .3) });
    // any odd number: the days pair off and the last one is on its own
    if (t > s.u[12].s && t < s.gst + .1) { const seven = t > (s.wt(13, 'odd') + -.1); const rows = seven ? ['1 + 6', '2 + 5', '3 + 4', '7'] : ['1 + 4', '2 + 3', '5']; k.tag(seven ? '7 candles' : '5 candles', [540, 350], 'b', { z: 50 }); rows.forEach((r, i) => k.tag(r, [540 + (i - (rows.length - 1) / 2) * 200, 440], i === rows.length - 1 ? 'n' : 'g', { z: 50, k: cl((t - (seven ? (s.wt(13, 'odd') + -.1) : s.u[12].s) - i * .1) / .25) })); }
  },
});

// ------------------------------------------------------------------ 18 · crossing the ice. [row, col], row 0 at the back
const ICE = [[2, 1, 1, 3, 1], [9, 2, 9, 1, 1], [9, 9, 2, 1, 2], [9, 9, 1, 9, 9], [2, 2, 1, 2, 1]];
const EASY = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [4, 3], [4, 4]], BEST = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [2, 2], [3, 2], [4, 2], [4, 3], [4, 4]];
const IX = c => (c - 2) * 1.3, IZ = r => (r - 2) * 1.3;
const fox = () => G(up(soft([[-.14, .14], [-.46, .16], [-.52, .42], [-.4, .5], [-.3, .3], [-.12, .28]], 4), '#e8742c', 0, 0, -.06, .08), up(circ(.085, 10), '#fff4dc', -.46, .46, -.01),
  ...[-.14, .1].map(x => up(rect(.08, .18), '#4a2a18', x, .09, -.03, .08)), up(soft([[-.22, .14], [-.16, .38], [.14, .4], [.22, .14]], 4), '#e8742c', 0, 0, 0, .14),
  up([[-.14, .46], [.02, .62], [.24, .64], [.4, .46], [.22, .28], [-.02, .28]], '#f08a34', 0, 0, .08, .12), up([[-.1, .55], [-.08, .86], [.08, .62]], '#e8742c', 0, 0, .06), up([[.14, .62], [.3, .86], [.34, .54]], '#e8742c', 0, 0, .06),
  up([[.04, .4], [.22, .46], [.4, .45], [.22, .28], [.06, .3]], '#fff4dc', 0, 0, .16, .03), up(circ(.04, 8), '#1b1626', .4, .45, .2, .03), up(circ(.035, 8), '#1b1626', .08, .5, .17, .02), up(circ(.035, 8), '#1b1626', .24, .5, .17, .02));
const duck = () => {
  const jaw = G(up(soft([[0, 0], [.42, -.03], [.34, -.1], [0, -.09]], 4), '#e8862c', 0, 0, 0, .1)).at(.34, .82, .1);
  const o = G(up(soft([[-.72, .5], [-.5, .12], [.14, .04], [.46, .3], [.34, .56], [-.1, .5], [-.4, .54]], 6), '#f4f1e4', 0, 0, 0, .24), up(soft([[-.46, .42], [-.2, .2], [.16, .24], [.04, .44], [-.24, .46]], 5), '#d9d3bc', 0, 0, .15, .04),
    up(soft([[.1, .4], [.04, .9], [.2, 1.12], [.46, 1.06], [.5, .82], [.34, .66], [.4, .4]], 6), '#2f7a5c', 0, 0, .04, .2), up(rect(.34, .07), '#ffffff', .25, .58, .16, .02),
    up(soft([[.38, .96], [.82, .9], [.82, .85], [.38, .83]], 3), '#ffab2c', 0, 0, .12, .12), jaw, up(circ(.07, 12), '#ffffff', .32, .98, .16, .02), up(circ(.04, 10), '#1b1626', .34, .98, .18, .02),
    up([[-.22, .06], [-.08, .06], [.02, -.1], [-.3, -.1]], '#e8862c', 0, 0, .08), up([[.06, .06], [.2, .06], [.34, -.1], [.02, -.1]], '#e8862c', 0, 0, .1));
  o.jaw = jaw; return o; };
F.QQ18 = lesson({
  skin, n: 15, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'night', look: look([.06, .1, .22], [.1, .2, .34], { key: [.98, 1.02, 1.18] }), post: paper, music: 'spy*.5', cy: [830, 920, 668], y0: 992, rowZ: 46, rowH: 58,
  facts: [['2@corner#1', '', 'corner to corner', 'b'], ['2@up', 'moves', '↑ ↓ ← →'], ['3@add', '', 'add every square', 'g']],
  work: [['6@20', 'only right and down: {r|20}'], ['9@2', '2', '9@1#1', ' + 1', '9@1#2', ' + 1', '9@3', ' + 3'], ['10@Down', '+ 1', '10@down#2', ' + 1', '10@2', ' + 2'], ['11@1#1', '+ 1', '11@1#2', ' + 1', '11@2', ' + 2', '11@1#3', ' + 1 = {g|16}']], answer: ['13@16', '16'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(lie(rect(30, 40), '#27496b', 0, -.55, 0));
    s.add(lie(soft([[-3.8, -3.8], [0, -4.1], [3.8, -3.8], [4, 0], [3.8, 3.8], [0, 4.1], [-3.8, 3.8], [-4, 0]], 5), '#eaf2ff', 0, -.4, 0, .16), lie(soft([[-3.45, -3.45], [0, -3.6], [3.45, -3.45], [3.55, 0], [3.45, 3.45], [0, 3.6], [-3.45, 3.45], [-3.55, 0]], 5), '#1f5f86', 0, -.24, 0, .08));
    const pine = (x, z, k) => { const o = G(B(.14, .3, .1, '#5a3a24'), ...[0, 1, 2].map(i => up([[-.55 + i * .11, 0], [.55 - i * .11, 0], [0, .62]], i % 2 ? '#2a6b56' : '#1f5244', 0, .25 + i * .34, .04 * i)), up([[-.12, 0], [.12, 0], [0, .16]], '#e8f4ff', 0, 1.39, .12)).at(x, -.35, z); o.scale.setScalar(k); o.rotation.x = -.75; s.add(o); };
    for (const [x, z, k] of [[-4, -5, 1.1], [-2.6, -5.6, 1.4], [-1, -5.2, .9], [1.3, -5.5, 1.2], [2.9, -5, 1.4], [4.2, -5.8, 1], [-4.4, -1.6, .9], [4.4, -.4, 1], [-4.3, 3.8, 1.1], [4.2, 4.4, 1.2], [-2.4, 5.6, .9], [2.6, 6, 1]]) pine(x, z, k);
    const moon = lie(circ(.6), '#fff1b8!', 3.3, -.1, -6.8, .05); s.add(moon);
    const lr = rng('s18'); for (let i = 0; i < 26; i++) { const x = (lr() - .5) * 9.4, z = (lr() - .5) * 15; if (abs(x) < 3.9 && abs(z) < 3.9) continue; s.add(lie(circ(.04 + lr() * .05, 8), '#dfeaff', x, -.35, z, .03)); }
    // the squares of ice. Each has a plain, a lit, a dim and a red face
    const tile = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const nine = ICE[r][c] === 9; const face = col => lie(soft([[-.6, -.6], [0, -.62], [.6, -.6], [.62, 0], [.6, .6], [0, .62], [-.6, .6], [-.62, 0]], 3), col, 0, 0, 0, .14);
      const m = { base: face(nine ? '#4a6f96' : '#cfeaf8'), gold: face('#ffd45c'), red: face('#f0705c'), dim: face(nine ? '#37516f' : '#93b6cc') }; const o = G(m.base, m.gold, m.red, m.dim);
      if (nine) { const crack = (pts) => o.add(lie(pts, '#16283f', 0, .09, 0, .02)); crack([[-.55, -.4], [-.2, -.14], [-.24, .02], [.06, .14], [.02, .17], [-.3, .04], [-.27, -.11], [-.57, -.37]]); crack([[-.22, .02], [-.4, .42], [-.45, .4], [-.27, .01]]); }
      else o.add(lie([[-.5, -.28], [-.3, -.5], [-.22, -.43], [-.42, -.22]], '#ffffff', 0, .09, 0, .012));
      o.position.set(IX(c), 0, IZ(r)); s.add(o); tile.push({ r, c, m, o }); }
    // ---- the fox's two walks: [time, square]
    const a6 = w(6, 'right', -.3), b6 = w(6, '20', -.1), te = N(8, i => lerp(a6, b6, i / 7)), tb = [w(9, '1#1'), w(9, '1#2'), w(9, '3'), w(10, 'Down#1'), w(10, 'down#2'), w(10, '2', -.05), w(11, '1#1', -.05), w(11, '1#2'), w(11, '2'), w(11, '1#3')];
    const home = s.u[6].e - .7;
    const V = [[0, [0, 0]], ...te.map((t, i) => [t, EASY[i + 1]]), [home + .6, [0, 0]], ...tb.map((t, i) => [t, BEST[i + 1]])];
    s.T = { te, tb, V, home, a6 };
    s.sfx.push(...[...te, ...tb].map(t => ({ n: 'click', t, g: .35 })), { n: 'wrong', t: w(7, 'step'), g: .3 }, { n: 'ding', t: tb[9] + .2, g: .5 });
    const rest = { at: [0, 0, .25], az: 0, el: 62, fov: 26, h: 18 }; orbit(s, keys([0, .3, .3], 62, rest, 16.6, 4, 6), .05);
    const sg = signboard(s, 'WINTON', 'Crossing the ice #18', [0, .3, .3], 62);
    const me = fox(); me.rotation.x = -.95; s.add(me);
    const d = duck(); s.add(d); const come = guest(s, 'p', { obj: d, from: 'left', x: 270, y: 755, h: 320, unit: 1.2, up: .5, keep: true });
    return t => { sg(t);
      let i = 0; while (i + 1 < V.length && t >= V[i + 1][0] - .22) i++;
      const [at, to] = V[i], from = i ? V[i - 1][1] : to, back0 = to === V[0][1] || (to[0] === 0 && to[1] === 0 && i > 0), f = back0 ? cl((t - home) / .9) : cl((t - at + .22) / .22);
      const x = lerp(IX(from[1]), IX(to[1]), eio(f)), z = lerp(IZ(from[0]), IZ(to[0]), eio(f)), y = hop(f, 0, 1, back0 ? .9 : .4) + .1; me.position.set(x - .27, y, z + .06); me.scale.set(to[1] < from[1] && f < 1 ? -1.25 : 1.25, 1.25, 1.25);
      // which squares are lit
      const lit = new Map(), put = (p, c) => lit.set(p[0] * 5 + p[1], c); let only = null;
      if (t > s.u[4].s + .2 && t < s.u[5].s) { put([0, 0], 'gold'); put([4, 4], 'gold'); }
      if (t > w(2, 'corner#1') - .1 && t < s.u[1].e) { put([0, 0], 'gold'); if (t > w(2, 'corner#2') - .1) put([4, 4], 'gold'); }
      if (t > s.u[5].s && t < home) { put([0, 0], 'gold'); te.forEach((a, j) => { if (t >= a) put(EASY[j + 1], ICE[EASY[j + 1][0]][EASY[j + 1][1]] === 9 ? 'red' : 'gold'); }); }
      if (t > s.u[6].s && t < s.u[7].s - .1) { only = new Set(); [[1, 0], [2, 0], [3, 0], [2, 1], [3, 1], [1, 2]].forEach((p, j) => { if (t >= w(7, 'wall', -.2) + j * .08) { put(p, 'red'); only.add(p[0] * 5 + p[1]); } }); }
      if (t > w(8, 'here', -.2) && t < s.u[8].s) put([3, 2], 'gold');
      if (t > s.u[8].s - .1) { put([0, 0], 'gold'); tb.forEach((a, j) => { if (t >= a) put(BEST[j + 1], 'gold'); }); }
      tile.forEach((q, j) => { const c = lit.get(j) || ((t > w(8, 'gap', -.2) && t < s.u[8].s && ICE[q.r][q.c] === 9) ? 'dim' : 'base'); for (const k_ in q.m) q.m[k_].visible = k_ === c; q.o.position.y = c === 'gold' || c === 'red' ? .08 : 0; });
      come(t); d.jaw.rotation.z = -.5 * mouth(s, 'p', t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.4) return;
    const at = (r, c, dx = .25, dz = .14) => P([IX(c) + dx, .16, IZ(r) + dz]);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { if (t >= s.gst && r >= 3 && c <= 1) continue; const v = at(r, c), flash = t > s.wt(3, 'number') - .1 && t < s.u[2].s ? hop(t, s.wt(3, 'number') + (r + c) * .08, .3, 14) : 0; k.tag(String(ICE[r][c]), [v[0], v[1] - flash], ICE[r][c] === 9 ? 'r' : 'w', { z: 58 }); }
    const centre = (r, c) => P([IX(c) - .27, .16, IZ(r) - .28]);
    const trail = (path, n, col, o = {}) => { if (n > 1) k.pts(path.slice(0, n).map(([r, c]) => centre(r, c)), col, 10, o); };
    const total = (str, c, a = 0) => k.tag(str, [540, 326], c, { z: 46, k: cl((t - a) / .25) });
    // start and finish
    if (t > s.wt(2, 'corner#1') - .1 && t < s.u[4].e) { const a = P([IX(0), .2, IZ(0) - 1.05]), b = P([IX(4), .2, IZ(4) + 1.05]); if (t < s.u[2].s) { k.tag('start', a, 'g', { z: 48 }); if (t > s.wt(2, 'corner#2') - .1) k.tag('finish', b, 'g', { z: 48 }); } }
    // the four ways it can move
    if (t > s.wt(2, 'up') - .1 && t < s.u[2].s) { const v = centre(2, 2); [['up', 0, -1], ['down', 0, 1], ['left', -1, 0], ['right#1', 1, 0]].forEach(([q, x, y]) => k.arrow(v[0] + x * 40, v[1] + y * 40, v[0] + x * 150, v[1] + y * 150, 'b', 16, { k: cl((t - s.wt(2, q) + .1) / .2), h: 44 })); }
    // right and down only
    if (t > s.u[5].s && t < T.home) { const n = 1 + T.te.filter(a => t >= a).length; trail(EASY, n, 'r'); total(`total ${EASY.slice(0, n).reduce((a, [r, c]) => a + ICE[r][c], 0)}`, 'r', s.u[5].s);
      const v = centre(0, 0); if (t < T.te[0]) { k.arrow(v[0] - 30, v[1] - 96, v[0] + 90, v[1] - 96, 'r', 14, { k: cl((t - s.wt(6, 'right') + .1) / .2) }); k.arrow(v[0] - 96, v[1] - 40, v[0] - 96, v[1] + 80, 'r', 14, { k: cl((t - s.wt(6, 'down') + .1) / .2) }); } }
    // the gap, and the only way into it
    if (t > s.wt(8, 'only') - .1 && t < s.u[8].s) { const a = centre(2, 4), b = P([IX(2), .2, IZ(2)]), c = P([IX(2), .2, IZ(3) - .45]); k.arrow(a[0], a[1] - 26, b[0] + 34, b[1] - 26, 'g', 18, { k: cl((t - s.wt(8, 'only') + .1) / .4), h: 40 }); if (t > s.wt(8, 'other') - .1) k.arrow(b[0] - 18, b[1] - 8, c[0] - 18, c[1], 'g', 18, { k: cl((t - s.wt(8, 'other') + .1) / .3), h: 36 }); }
    // the long way
    if (t > s.u[8].s - .1) { const n = 1 + T.tb.filter(a => t >= a).length; if (t > (s.wt(12, '9') + -.2) && t < s.gst) trail(EASY, EASY.length, 'r', { dash: [8, 26] }); trail(BEST, n, 'b', { a: t < s.gst ? 1 : .5 });
      const sum = BEST.slice(0, n).reduce((a, [r, c]) => a + ICE[r][c], 0);
      if (t < (s.wt(12, '11') + -.1)) total(`total ${sum}`, 'b', s.u[8].s); else if (t < (s.wt(12, '16') + -.1)) total(t < (s.wt(12, '9') + -.1) ? '11 squares' : '11 squares, not 9', 'b'); else if (t < s.gst) total('16, not 20', 'n'); }
  },
});

// ------------------------------------------------------------------ 206 · stepping stones. Place p is at x = (p - 6) * .92
const SP = p => (p - 6) * .86;
const frog = () => {
  const jaw = G(up(soft([[-.36, .03], [.36, .03], [.24, -.13], [-.24, -.13]], 4), '#8cc63f', 0, 0, 0, .1), up(soft([[-.28, .03], [.28, .03], [0, -.06]], 4), '#8a2a3a', 0, 0, .06, .02)).at(0, .58, .2);
  const eye = x => G(up(circ(.2, 20), '#6fae2e', 0, 0, 0, .14), up(circ(.14, 16), '#ffffff', 0, .01, .1, .02), up(circ(.075, 12), '#1b1626', 0, 0, .12, .02)).at(x, .98, .05);
  const o = G(up(soft([[-.7, .08], [-.8, .34], [-.5, .5], [-.3, .2]], 4), '#5c9a28', 0, 0, -.04, .14), up(soft([[.7, .08], [.8, .34], [.5, .5], [.3, .2]], 4), '#5c9a28', 0, 0, -.04, .14),
    up(soft([[-.5, .12], [-.52, .66], [-.3, .9], [.3, .9], [.52, .66], [.5, .12]], 6), '#6fae2e', 0, 0, .05, .24), up(soft([[-.3, .14], [-.3, .42], [0, .52], [.3, .42], [.3, .14]], 5), '#d9ec8a', 0, 0, .2, .04), eye(-.28), eye(.28), jaw,
    up(rect(.5, .04), '#3a6a18', 0, .6, .24, .02), ...[-1, 1].map(q => up(soft([[q * .26, .34], [q * .4, .04], [q * .56, -.02], [q * .22, -.02], [q * .14, .28]], 3), '#8cc63f', 0, 0, .28, .06)));
  o.jaw = jaw; return o; };
const stone3 = (k = 1) => { const o = G(up(soft([[-.42 * k, -.2], [-.36 * k, .16], [-.06, .28], [.3 * k, .22], [.43 * k, -.1], [.24, -.27], [-.24, -.27]], 6), '#8f9290', 0, 0, 0, .34), up(soft([[-.32 * k, -.05], [-.26 * k, .14], [-.02, .22], [.26 * k, .16], [.32 * k, -.04], [.02, -.1]], 5), '#c3c6bd', 0, 0, .2, .06)); return o; };
F.QQ206 = lesson({
  skin, n: 15, ask: 5, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.7, .86, .9], [.82, .92, .86], { key: [1.14, 1.12, 1.04] }), post: paper, music: 'quirky*.6', cy: [850, 940, 650], y0: 992, rowZ: 46, rowH: 60, chipZ: 38,
  facts: [['2@5', 'stones:', '3, 4, 5, 6, 10', 'b'], ['3@either', 'move', 'an end stone', 'g'], ['3@allowed', '', "can't land on an end", 'r'], ['4@row', 'goal:', '5 in a row', 'n']],
  work: [['7@1', '10 → 7: still on the end, {r|no}'], ['9@3', 'move 1: 3 → 8'], ['11@drop', 'move 2: 10 → 7'], ['12@5#2', '4 5 6 7 8: {g|5 in a row}']], answer: ['13@2', '2 moves'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the river runs across, seen a little from above. Flat layers, back to front
    s.add(up(rect(24, 40), '#6fa83f', 0, 0, -1.4));
    const band = (y0, y1, c, z, p, a = .12) => s.add(up([...N(33, i => [-9 + i * .5625, y1 + a * sin(i * .9 + p)]), ...N(33, i => [9 - i * .5625, y0 + a * sin((32 - i) * .9 + p + 1)])], c, 0, 0, z, .06));
    band(-2.0, 2.35, '#e2c98d', -1.0, 0); band(-1.7, 2.05, '#2d86c4', -.9, 1); band(-1.2, 1.3, '#3f9bd6', -.8, 3); band(-.6, .5, '#55afe2', -.7, 5);
    const ripple = N(14, i => { const o = up(soft([[-.45, 0], [0, .07], [.45, 0], [0, .02]], 4), '#cdeeff', 0, 0, -.55, .03); s.add(o); return o; });
    const lr = rng('s206');
    const tree = (x, y, k) => { const o = G(up(rect(.18, .6), '#7a4a2a', 0, .3), up(soft(circ(.6, 9, .12, x), 3), '#3f8a3f', 0, .9, .06), up(soft(circ(.4, 9, .12, y), 3), '#58a648', -.1, 1.0, .12)); o.position.set(x, y, -.5); o.scale.setScalar(k); s.add(o); };
    for (const [x, y, k] of [[-3.7, 3.4, 1.1], [-2.2, 4.2, .9], [2.5, 4.0, 1.2], [3.9, 3.0, .9], [.4, 5.4, 1], [-4, 6, 1.2], [3.6, 6.4, 1.1]]) tree(x, y, k);
    for (const [x, y] of [[-3.9, 2.1], [-3.5, 2.05], [3.7, 2.2], [3.3, 2.05], [-3.8, -2.4], [3.9, -2.5]]) s.add(G(...[-.1, .05, .18].map((d, i) => up([[-.035, 0], [.035, 0], [.02, .7 - i * .12], [-.02, .7 - i * .12]], '#4d7a2a', d, 0, 0)), up(rect(.09, .24), '#8a5a2c', -.1, .66, .04)).at(x, y, -.3));
    for (const [x, y] of [[-2.9, 1.55], [2.9, -1.2], [1.2, 1.7]]) s.add(up(N(20, i => { const a = .35 + i / 19 * 5.6; return [.34 * cos(a), .17 * sin(a)]; }).concat([[0, 0]]), '#4f9a3a', x, y, -.45), up(circ(.08), '#ff9ac0', x + .1, y + .05, -.4));
    for (let i = 0; i < 26; i++) { const x = (lr() - .5) * 9, y = i % 2 ? 2.7 + lr() * 4 : -2.6 - lr() * 3.5; s.add(up([[-.15, 0], [-.06, .24], [0, .06], [.05, .28], [.1, .06], [.16, 0]], '#86bd4a', x, y, -.6)); }
    // the measuring posts under the stones: places 2 to 10
    s.add(up(rect(8.6, .12), '#8a5a2c', 0, -.93, .1)); for (let p = 2; p <= 10; p++) s.add(up(rect(.07, .3), '#8a5a2c', SP(p), -.86, .14), up(soft([[-.3, -.24], [.3, -.24], [.3, .24], [-.3, .24]], 4), '#fff4dc', SP(p), -1.27, .16, .08));
    const stones = [3, 4, 5, 6, 10].map(p => { const o = stone3(.94); o.scale.set(1, 1.6, 1); const sh = up(soft([[-.42, 0], [0, .08], [.42, 0], [0, -.08]], 4), '#1f6a9e', 0, -.3, -.4, .03); s.add(o, sh); return { o, sh, p }; });
    const ghost = G(up(soft([[-.4, -.2], [-.34, .16], [0, .27], [.34, .18], [.4, -.14], [0, -.27]], 6), '#b7dcf2', 0, 0, 0, .1)); s.add(ghost);
    // ---- the moves: [start, stone, from, to]
    const M = [[w(7, '10', -.45), 4, 10, 7], [w(8, 'allowed', .1), 4, 7, 10], [w(9, '3', -.15), 0, 3, 8], [w(11, 'drop', -.35), 4, 10, 7]];
    const where = (i, t) => { let p = stones[i].p, y = 0; for (const [a, j, from, to] of M) if (j === i && t >= a) { const f = cl((t - a) / .85); p = lerp(from, to, eio(f)); y = sin(PI * f) * 1.35; } return [p, y]; };
    s.T = { M, where };
    s.sfx.push(...M.map(([t]) => ({ n: 'swoop', t, g: .35 })), ...M.map(([t]) => ({ n: 'splash', t: t + .8, g: .35 })), { n: 'wrong', t: w(8, "that's", -.1), g: .35 }, { n: 'ding', t: w(12, '5#2', .1), g: .5 });
    const rest = { at: [0, 0, 0], az: 0, el: 2, fov: 34, h: 13.8 }; orbit(s, keys([0, .2, 0], 2, rest, 14.2, 5, 7), .05);
    const sg = signboard(s, 'FIVE RINGS', 'Stepping stones #206', [0, .2, 0], 2);
    const fr = frog(), big = G(stone3(2.1).at(0, -.1, 0), fr.at(0, .12, .3)); s.add(big); const come = guest(s, 'd', { obj: big, from: 'above', x: 540, y: 500, h: 320, unit: 1.45, up: .5, keep: true });
    return t => { sg(t);
      ripple.forEach((o, i) => { o.position.set(((i * 1.73 + t * (.35 + (i % 3) * .12)) % 10) - 5, [1.55, -1.35, .95, -.8][i % 4] + (i % 5) * .05, -.55); });
      stones.forEach((q, i) => { const [p, y] = where(i, t); let lift = 0;
        if (t > w(2, 'at') - .2 && t < s.u[2].s) lift = hop(t, w(2, ['3', '4', '5#2', '6', '10'][i]) - .05, .4, .35);
        if (t > w(3, 'pick') && t < w(3, 'drop', -.1) && (i === 0 || i === 4)) lift = .35 * eio((t - w(3, 'pick')) / .3);
        if (t > s.u[11].s - .1 && t < s.u[12].s) { const j = [4, 5, 6, 7, 8].indexOf(Math.round(p)); if (j >= 0) lift = hop(t, w(12, ['4', '5#1', '6', '7', '8'][j]) - .05, .45, .4); }
        q.o.position.set(SP(p), y + lift + .03 * sin(t * 2 + i), .3 + (y > .05 ? .5 : 0)); q.sh.position.set(SP(p), -.32, -.4); });
      // showing the rule: a pale copy goes past the end, which isn't allowed
      const g0 = w(3, 'not', -.1), g1 = s.u[2].e + .15; ghost.visible = t > g0 && t < g1; if (ghost.visible) { const f = eio((t - g0) / .8); ghost.position.set(SP(lerp(3, 2, f)), sin(PI * f) * .9, .2); }
      come(t); fr.jaw.position.y = .58 - .12 * mouth(s, 'd', t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, W = T.where; if (t < 2.4) return;
    const at = (p, y = 0) => P([SP(p), y, .4]);
    for (let p = 2; p <= 10; p++) { const v = P([SP(p), -1.27, .24]); k.tag(String(p), v, 'w', { z: 50, plain: true }); }
    const ring = (p, c, q = 1, dash) => { if (q <= 0) return; const v = at(p); k.pts(N(33, j => [v[0] + 62 * cos(j / 32 * TAU), v[1] + 52 * sin(j / 32 * TAU)]), c, 9, { a: q, dash }); };
    const bracket = (a, b, c, str, q) => { if (q <= 0) return; const x = at(a), y = at(b), yy = x[1] - 92; k.pts([[x[0] - 48, yy + 28], [x[0] - 48, yy], [lerp(x[0] - 48, y[0] + 48, cl(q)), yy], [lerp(x[0] - 48, y[0] + 48, cl(q)), yy + 28]], c, 10); if (str) k.tag(str, [(x[0] + y[0]) / 2, yy - 52], c, { z: 52, k: cl(q) }); };
    const say = (str, c, a, z = 52, y = 420) => k.tag(str, [540, y], c, { z, k: cl((t - a) / .3) });
    // the rules
    if (t > s.wt(3, 'either') - .1 && t < (s.wt(3, 'drop') + -.1)) { ring(3, 'g'); ring(10, 'g'); say('an end stone', 'g', s.wt(3, 'either') - .1); }
    if (t > (s.wt(3, 'drop') + -.1) && t < (s.wt(3, 'not') + -.1)) { [7, 8, 9].forEach((p, i) => ring(p, 'b', cl((t - s.wt(3, 'drop') - i * .12) / .25), [14, 16])); say('into any gap', 'b', (s.wt(3, 'drop') + -.1)); }
    if (t > (s.wt(3, 'not') + .5) && t < s.u[3].s) { const v = at(2); k.cross(v[0], v[1] - 110, 38, 'r', cl((t - s.wt(3, 'not') - .5) / .3), 16); say('not on an end', 'r', (s.wt(3, 'not') + .3)); }
    if (t > s.wt(4, 'all') - .1 && t < s.u[4].s) { [4, 5, 6, 7, 8].forEach((p, i) => ring(p, 'n', cl((t - s.wt(4, 'all') - i * .1) / .25), [14, 16])); say('5 in a row', 'n', s.wt(4, 'all')); }
    // the obvious single move
    if (t > s.wt(7, 'already') - .1 && t < s.u[7].s) bracket(3, 6, 'b', '4 in a row', cl((t - s.wt(7, 'already') + .1) / .4));
    if (t > s.wt(7, '7') - .3 && t < T.M[0][0] + .85) ring(7, 'g', 1, [14, 16]);
    if (t > s.wt(8, 'still') - .1 && t < T.M[1][0]) ring(7, 'r');
    if (t > s.wt(8, 'the') - .1 && t < s.u[8].s - .1) { const v = at(7); k.cross(v[0], v[1] - 140, 46, 'r', cl((t - s.wt(8, 'the') + .1) / .3), 17); say('still on the end', 'r', s.wt(8, 'the') - .1); }
    if (t > s.wt(9, "can't") - .1 && t < (s.wt(9, 'Move') + -.1)) say('not in 1 move', 'r', s.wt(9, "can't") - .1);
    if (t > s.wt(9, '8') - .3 && t < s.u[9].s) ring(8, 'g', 1, t < T.M[2][0] + .85 ? [14, 16] : null);
    // now the 10 is the only one in the way
    if (t > s.u[9].s - .1 && t < T.M[3][0]) { if (t > s.wt(10, '10') - .1 && t < (s.wt(10, 'gap') + -.1)) { ring(10, 'r'); say('10 is on the end', 'r', s.wt(10, '10') - .1); }
      if (t > (s.wt(10, 'gap') + -.1)) { ring(7, 'g', 1, [14, 16]); say('a gap at 7', 'g', (s.wt(10, 'gap') + -.1)); if (t > s.wt(10, 'stones') - .1) { const v = at(7), q = cl((t - s.wt(10, 'stones') + .1) / .3); [6, 8].forEach(p => { const a = at(p); k.arrow(a[0], a[1] - 130, a[0], a[1] - 62, 'g', 14, { k: q }); }); } } }
    if (t > s.wt(11, 'middle') - .2 && t < s.u[11].s) say('in the middle: fine', 'n', s.wt(11, 'middle') - .2);
    if (t > s.u[11].s - .1 && t < s.gst) { ['4', '5#1', '6', '7', '8'].forEach((q, i) => { if (t >= s.wt(12, q) - .05 && t < s.gst) { const v = at(4 + i); k.disc(String(i + 1), v[0], v[1] - 120, 38, 'n', { k: cl((t - s.wt(12, q) + .05) / .25), tc: '#ffffff' }); } }); if (t > s.wt(12, 'row') - .2 && t < s.gst) say('5 in a row', 'n', s.wt(12, 'row') - .2); }
  },
});
export default F;
