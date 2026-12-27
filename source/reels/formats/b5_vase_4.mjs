// Greek vase, seventh batch (filter: vase). Works from brightness: near white = cream, mid grey = clay, near black = black. Runs on core/lesson.mjs
// Stone and river colours are drawn on top of the filtered picture, so blue stays blue and red stays red
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.45, .9, .8], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {}; const BK = '#17110f', CM = '#fff8e8', GR = '#8d857b', LT = '#a39a8f', CR = '#f8e8c6', RED = '#9c1c08', BLUE = '#1f5fbf', SRED = '#c4230d';
const sign_ = (s, firm, title, y, z, fz = .12) => intro(s, plate(firm, title, 2.9, 1.7, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 640, fz, lw: .84 }), 0, y, z);
const word = (g, str, p, z, c, a = 1) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, p[0], p[1] + z * .04); g.restore(); };
const ring = (k, x, y, rx, ry, q = 1, lw = 10, c = 'r') => { if (q <= 0) return; k.pts(N(37, i => { const a = -PI / 2 + TAU * cl(q) * i / 36; return [x + rx * cos(a), y + ry * sin(a)]; }), c, lw, { casing: null }); };
const pop = (t, a, d = .3) => { const q = cl((t - a) / d); return q <= 0 ? .001 : back(q); };
const disc2 = (g, x, y, r, fill, line = BK, lw = 4) => { if (r <= .5) return; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(); } };
const column = (s, x, y, h, z) => { s.add(C(.2, .23, h, CM, x, y, z, 18), B(.62, .16, .52, BK, x, y + h, z), B(.56, .14, .5, BK, x, y - .12, z)); for (let j = -2; j <= 2; j++) s.add(B(.022, h - .2, .03, BK, x + j * .075, y + .1, z + .22)); };

// ------------------------------------------------------------------ 437 · a great balance on the temple step. Coins 1-12; the three weighings are played out for real
const STEP = i => [(i % 6 - 2.5) * .8, i < 6 ? .2 : -.46, .55];
const PAN = { 1: [[0, .3]], 3: [[-.56, .3], [0, .3], [.56, .3]], 4: [[-.29, .3], [.29, .3], [-.29, .85], [.29, .85]] };
F.QQ437 = lesson({
  skin, n: 15, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'quirky*.45', cy: [830, 950, 626], y0: 990, rowH: 60,
  facts: [['2@12', '', '12 coins', 'r'], ['2@fake', '', '1 fake', 'r'], ['2@heavy', '', 'heavy or light?', 's']],
  work: [['6@24', '12 coins, heavy or light: {r|24}'], ['7@9', '2 weighings: {r|9}', '7@27', ', 3: {r|27}'], ['9@8', '4 v 4, left down: {r|8} left'], ['11@level', 'then at most {r|3}', '12@Weigh', ': 1 v 2']], answer: ['13@3', '3 weighings'],
  cast: { m: ['s2 h:side/white t:robe/white l:white f:brown beard:white nomark', 6, 0, 0, { to: 'cam', arm: 'eat', nolook: 1 }] }, acts: { 14: 'm:focus+eat', 15: 'm:smug+eat' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 40, '#7d746a', 0, -2.3, 0), B(14, 10, .2, '#857c72', 0, -2.3, -1.6));
    for (const q of [-1, 1]) column(s, q * 2.95, -.95, 4.5, -.8);
    s.add(B(7.4, .22, .8, BK, 0, 3.72, -.9), poly([[-3.5, 0], [3.5, 0], [0, 1.1]], .3, CM, 0, 3.94, -1), poly([[-2.6, 0], [2.6, 0], [0, .72]], .32, BK, 0, 4.06, -1));
    // the temple steps
    s.add(B(6.4, .2, 1.5, CM, 0, -.95, .35), B(6.4, .03, 1.52, BK, 0, -.78, .35), B(7.2, .25, 2.1, '#b5aca0', 0, -1.2, .4), B(8, .3, 2.7, '#968d82', 0, -1.5, .45));
    // the balance: post, beam, two hanging pans
    s.add(C(.085, .12, 3.4, BK, 0, -.75, -.3, 16), C(.42, .55, .18, BK, 0, -.75, -.3, 24), S(.17, CM, 0, 2.78, -.22, 2), poly([[-.09, 0], [.09, 0], [0, .34]], .1, BK, 0, 2.9, -.3));
    const beam = G(R(3.55, .12, .12, BK, 0, -.06, 0, .04), R(3.3, .03, .02, CM, 0, -.015, .065, .005), ...[-1, 1].map(q => S(.11, BK, q * 1.75, 0, 0, 2))).at(0, 2.62, -.2); s.add(beam);
    const pans = [-1, 1].map(() => { const tray = G(R(1.84, .09, .5, BK, 0, -.09, 0, .03), R(1.6, .06, .46, BK, 0, -.15, 0, .03), B(1.7, .018, .02, CM, 0, -.055, .26)); const rods = [-1, 1].map(() => rod([0, 0, 0], [0, 1, 0], .016, BK)); s.add(tray, ...rods); return { tray, rods }; });
    const coins = N(12, i => { const o = G(C(.29, .29, .09, CM, 0, 0, -.045, 32).rx(PI / 2), T(.27, .022, BK, 0, 0, .05, 32), T(.205, .008, BK, 0, 0, .052, 28)); o.children[0].position.set(0, 0, -.045); s.add(o); return o; });
    const J = s.J = { c: w(2, '12'), fake: w(2, 'fake'), hv: w(2, 'heavy'), lt: w(2, 'light'), dk: w(2, 'which', -.3), sc: w(3, 'scales'), h6: w(6, 'heavy'), l6: w(6, 'light'), n24: w(6, '24'), ways: w(7, '3'), n9: w(7, '9'), n27: w(7, '27'), g1: w(8, '4'), g2: w(8, '4#2'), lv: w(8, 'level'), left: w(8, 'left'), more2: w(8, '2'), tips: w(9, 'goes'), hvy: w(9, 'heavy'), lgt: w(9, 'light'), eight: w(9, '8'), again: w(10, 'again'), keep: w(10, 'Leave'), k1: w(10, '1'), k2: w(10, '2'), k6: w(10, '6'), swap: w(10, 'Swap'), s3: w(10, '3'), s5: w(10, '5'), take: w(10, 'take'), same: w(11, 'still'), oth: w(11, 'other'), lv3: w(11, 'level'), one: w(12, 'Say'), more: w(12, 'Weigh'), hvr: w(12, 'heavier'), lvl: w(12, 'level'), six: w(12, '6'), lite: w(12, 'light') };
    // where every coin goes: [time, side (-1 left, 1 right, 0 step), place in the pan, how many in that pan]
    const M = N(12, () => []); const go = (i, t, side, k = 0, n = 1) => M[i].push([t, side, k, n]);
    for (let i = 0; i < 4; i++) { go(i, J.g1 + i * .07, -1, i, 4); go(i + 4, J.g2 + i * .07, 1, i, 4); }
    go(0, J.keep, -1, 0, 3); go(1, J.keep + .08, -1, 1, 3); go(5, J.keep + .16, 1, 1, 3);
    go(4, J.swap, -1, 2, 3); go(2, J.swap + .1, 1, 0, 3); go(3, J.take, 0); go(6, J.take + .1, 0); go(7, J.take + .2, 0); go(8, J.take + .75, 1, 2, 3);
    [2, 4, 5, 8].forEach((i, j) => go(i, J.more + j * .06, 0)); go(0, J.more + .1, -1, 0, 1); go(1, J.more + .2, 1, 0, 1);
    for (const l of M) l.sort((a, b) => a[0] - b[0]);
    const TL = [[J.sc, 1], [J.sc + .45, -1], [J.sc + .9, 0], [w(7, 'Left'), 1], [w(7, 'right'), -1], [w(7, 'level'), 0], [J.g1 + .5, .8], [J.g2 + .55, 0], [J.tips, 1], [J.swap - .1, 0], [J.again, 0], [J.same - .15, 1], [J.oth, -1], [J.lv3 - .1, 0], [J.more, 0], [J.hvr, 1], [J.lvl, 0]];
    s.tilt = t => { let v = 0; for (const [a, b] of TL) { if (t < a) break; v = lerp(v, b, back((t - a) / .45)); } return v; };
    const panAt = (side, v) => { const a = v * .2; return [side * 1.75 * cos(a), 2.62 + side * 1.75 * sin(a) - 1.45]; };
    const spot = (i, m, v) => { if (!m || !m[1]) return STEP(i); const p = panAt(m[1], v), o = PAN[m[3]][m[2]]; return [p[0] + o[0], p[1] + o[1], .05]; };
    s.coin = (i, t) => { const v = s.tilt(t); let j = -1; M[i].forEach((m, n) => { if (t >= m[0]) j = n; }); if (j < 0) return STEP(i); const q = eio((t - M[i][j][0]) / .55), a = spot(i, M[i][j - 1], v), b = spot(i, M[i][j], v), far = Math.hypot(a[0] - b[0], a[1] - b[1]) > .7; return [lerp(a[0], b[0], q), lerp(a[1], b[1], q) + (far ? .45 * sin(PI * q) : 0), lerp(a[2], b[2], q) + .3 * sin(PI * q)]; };
    s.sfx.push(...N(12, i => ({ n: 'coin', t: J.c + i * .07, g: .18 })), { n: 'thud', t: J.hv, g: .5 }, { n: 'slideup', t: J.lt, g: .35 }, { n: 'creak', t: J.sc, g: .5 }, ...[J.g1, J.g2, J.keep, J.swap, J.take, J.more].map(t => ({ n: 'slide', t, g: .45 })), ...[J.g1 + .5, J.tips, J.same, J.oth, J.hvr].map(t => ({ n: 'creak', t, g: .35 })), { n: 'bell', t: J.six + .2, g: .4 });
    const bite = G(C(.15, .15, .05, CM, 0, 0, -.025, 26).rx(PI / 2), T(.14, .016, BK, 0, 0, .03, 26)); bite.children[0].position.set(0, 0, -.025); bite.position.set(.04, 1.14, .5); s.P.m.root.add(bite);
    const him = guest(s, 'm', { x: 540, y: 570, h: 215 });
    const k0 = sign_(s, 'GOLDMAN SACHS', 'Twelve coins #437', 6.4, 1.2, .11), cam = (y, h) => ({ at: [0, y, 0], el: 6, h });
    orbit(s, [[{ t: 0 }, { at: [0, 6.4, 1.2], h: 6.04 }, 0], [{ t: .95 }, cam(1.15, 10.5), 1.8], [4, cam(1.2, 10.8), 1], ['5+-.3', cam(1.45, 11.6), 1]], .1);
    return t => { him(t); const v = s.tilt(t), a = v * .2; beam.rotation.z = a;
      pans.forEach((p, n) => { const side = n ? 1 : -1, c = panAt(side, v), top = [side * 1.75 * cos(a), 2.62 + side * 1.75 * sin(a), -.2]; p.tray.position.set(c[0], c[1], .02); p.rods.forEach((r, j) => setRod(r, top, [c[0] + (j ? .9 : -.9), c[1] - .04, -.05])); });
      coins.forEach((o, i) => { const p = s.coin(i, t); let y = p[1]; if (i === 3) y -= .14 * sin(PI * cl((t - J.hv) / .7)); if (i === 8) y += .3 * sin(PI * cl((t - J.lt) / .7)); o.position.set(p[0], y, p[2]); o.scale.setScalar(t < 3 ? 1 : 1); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; if (t < 1.9) return; const fade = cl((t - 1.9) / .3);
    const at_ = i => { const p = s.coin(i, t); let y = p[1]; if (i === 3) y -= .14 * sin(PI * cl((t - J.hv) / .7)); if (i === 8) y += .3 * sin(PI * cl((t - J.lt) / .7)); return P([p[0], y, p[2] + .08]); };
    const unsure = t > J.dk && t < J.sc - .1;
    for (let i = 0; i < 12; i++) { const q = at_(i), r = q[3]; if (unsure) word(g, '?', q, r * .36, RED, fade); else word(g, String(i + 1), q, r * .36, BK, fade); }
    const mark = (list, a, b, lw = 11) => { if (t < a || t > b) return; list.forEach(i => { const q = at_(i); ring(k, q[0], q[1], q[3] * .34, q[3] * .34, (t - a) / .3, lw); }); };
    // one of them is wrong: heavy, or light
    if (t > J.fake && t < J.hv) { const i = Math.floor((t - J.fake) * 7) % 12, q = at_(i); ring(k, q[0], q[1], q[3] * .35, q[3] * .35, 1, 12); }
    for (const [i, a, str, dy] of [[3, J.hv, 'too heavy?', -.46], [8, J.lt, 'too light?', .46]]) { if (t > a && t < J.dk) { const q = at_(i); ring(k, q[0], q[1], q[3] * .35, q[3] * .35, (t - a) / .2, 11); k.tag(str, [q[0], q[1] + dy * q[3]], 'r', { k: cl((t - a) / .25), z: 46 }); } }
    if (past('3@scales') && !past(4)) k.tag('a pair of scales', P([0, 3.15, 0]), 'w', { k: on('3@scales', .3), z: 46 });
    if (past(4) && !past(6)) k.tag('how many weighings?', P([0, 3.2, 0]), 'r', { k: on('4@weighings', .3), z: 46 });
    // every coin, two ways to be wrong
    if (t > J.h6 && t < J.ways) for (let i = 0; i < 12; i++) { const q = at_(i), r = q[3] * .13; k.disc('H', q[0] - q[3] * .27, q[1] + q[3] * .1, r, BK, { k: cl((t - J.h6 - i * .03) / .2), tc: CR }); k.disc('L', q[0] + q[3] * .27, q[1] + q[3] * .1, r, CR, { k: cl((t - J.l6 - i * .03) / .2), tc: BK }); }
    if (t > J.n24 && t < J.ways) k.tag('24 possible answers', P([0, 1.7, .2]), 'r', { k: cl((t - J.n24) / .3), z: 70 });
    // three ways each time
    const v = s.tilt(t), WY = P([0, 3.04, 0]);
    if (t > s.wt(7, 'Left') - .05 && t < s.wt(7, '2') - .1) { const str = t < s.wt(7, 'right') ? 'left' : t < s.wt(7, 'level') ? 'right' : 'level'; k.tag(str, WY, 'r', { z: 60 }); }
    const dots = (n, cols, y, q) => { for (let i = 0; i < n; i++) { const c = P([((i % cols) - (cols - 1) / 2) * .26, y - Math.floor(i / cols) * .26, .2]); disc2(g, c[0], c[1], c[3] * .085 * cl(q * (n + 6) - i * .7), BK, CR, 4); } };
    if (t > J.n9 - .4 && t < J.g1) { const q = cl((t - J.n9 + .4) / .8); dots(9, 9, 2.42, q); k.tag('2 weighings: 9 results', P([0, 2.02, .2]), 'w', { k: cl((t - J.n9) / .3), z: 50 }); if (t > J.n9 + .5) k.tag('not enough for 24', P([0, 1.66, .2]), 'r', { k: cl((t - J.n9 - .5) / .3), z: 46 }); }
    if (t > J.n27 - .5 && t < J.g1) { dots(27, 9, 1.34, cl((t - J.n27 + .5) / .8)); if (t > J.n27) k.tag('3 weighings: 27', P([0, .66, .2]), 'r', { k: cl((t - J.n27) / .3), z: 56 }); }
    // weighing 1
    const HD = P([0, 3.04, 0]);
    if (t > J.g1 && t < J.tips - .1) k.tag(past('8@level') ? 'level?' : 'weighing 1: 4 v 4', HD, 'r', { k: on('8@against', .3), z: 50 });
    mark([8, 9, 10, 11], J.left - .5, J.tips - .1);
    if (t > J.left - .4 && t < J.tips - .1) k.tag(t < J.more2 - .3 ? 'fake is down here' : '2 more weighings sort these', P([0, .68, .7]), 'r', { k: cl((t - J.left + .4) / .3), z: 46 });
    // a coin painted a colour, or greyed out of the way
    const AMB = '#9a6200';
    const paint = (i, c, q = 1) => { if (q <= 0) return; const p = at_(i), r = p[3] * .29 * back(cl(q)); disc2(g, p[0], p[1], r, c, CR, 6); word(g, String(i + 1), p, p[3] * .38, CR); };
    const grey = (i, a = 1) => { const p = at_(i); g.save(); g.globalAlpha *= .72 * cl(a); disc2(g, p[0], p[1], p[3] * .31, '#8d857b', BK, 0); g.restore(); };
    const q_ = a => cl((t - a) / .25);
    // the left goes down: 1 2 3 4 may be heavy, 5 6 7 8 may be light
    if (t > J.tips && t < J.again - .1) { [8, 9, 10, 11].forEach(i => grey(i, q_(J.tips)));
      if (t < J.hvy - .2) k.tag('the left goes down', HD, 'r', { z: 54 });
      for (const [list, a, str, c, x, y] of [[[0, 1, 2, 3], J.hvy, 'heavy?', SRED, -1.72, .36], [[4, 5, 6, 7], J.lgt, 'light?', BLUE, 1.72, 1.04]]) if (t > a - .1) { list.forEach((i, n) => paint(i, c, (t - a - n * .08) / .25)); k.tag(str, P([x, y, .3]), c, { k: q_(a), z: 60 }); }
      if (t > J.eight) k.tag('4 + 4 = 8 things', HD, 'r', { k: q_(J.eight), z: 56 }); }
    // weighing 2: three stay, two swap, three come off
    const KEEP = [0, 1, 5], SWAP = [2, 4], OFF = [3, 6, 7];
    if (t > J.again - .1 && t < J.same - .15) { const str = past('10@take') ? ['4, 7, 8 come off', AMB] : past('10@Swap') ? ['3 and 5 swap sides', SRED] : past('10@Leave') ? ['1, 2 and 6 stay', BLUE] : ['change it round', 'r']; k.tag(str[0], HD, str[1], { z: 54 });
      [[0, J.k1], [1, J.k2], [5, J.k6]].forEach(([i, a]) => paint(i, BLUE, (t - a) / .25)); paint(2, SRED, (t - J.s3) / .25); paint(4, SRED, (t - J.s5) / .25); OFF.forEach((i, n) => paint(i, AMB, (t - J.take - n * .1) / .25));
      if (t > J.take + 1.3) { const q = at_(8); k.tag('9: known good', [q[0], q[1] - q[3] * .5], 'w', { k: q_(J.take + 1.3), z: 40 }); } }
    // what the second weighing says
    const sets = [[J.same - .15, J.oth - .1, 'left still down: left alone', KEEP, BLUE], [J.oth - .1, J.lv3 - .15, 'other way: swapped', SWAP, SRED], [J.lv3 - .15, J.one - .1, 'level: taken off', OFF, AMB]];
    for (const [a, b, str, l, c] of sets) if (t > a && t < b) { N(12, i => i).forEach(i => { if (!l.includes(i)) grey(i); }); l.forEach((i, n) => paint(i, c, (t - a - .15 - n * .08) / .25)); k.tag(str, HD, c, { k: q_(a), z: 50 }); }
    // weighing 3: 1 against 2, with 6 to the side
    if (t > J.one - .1) { N(12, i => i).forEach(i => { if (![0, 1, 5].includes(i)) grey(i, q_(J.one - .1)); });
      if (t < J.more) { KEEP.forEach((i, n) => paint(i, BLUE, (t - J.one - n * .1) / .25)); k.tag('say it’s 1, 2 or 6', HD, BLUE, { k: q_(J.one), z: 54 }); }
      else if (t < J.hvr) { k.tag('weigh 1 against 2', HD, 'r', { z: 54 }); paint(5, BLUE); const p = at_(5); k.tag('6 waits', [p[0], p[1] + p[3] * .55], BLUE, { k: q_(J.more + .4), z: 46 }); }
      else if (t < J.lvl) { paint(5, BLUE); paint(0, SRED, q_(J.hvr + .2)); const p = at_(0); ring(k, p[0], p[1], p[3] * .42, p[3] * .42, q_(J.hvr + .35), 11); k.tag('one heavier: that’s the fake', HD, SRED, { k: q_(J.hvr), z: 50 }); }
      else { paint(5, t > J.six ? SRED : BLUE); const p = at_(5); if (t > J.six) ring(k, p[0], p[1], p[3] * .45, p[3] * .45, q_(J.six), 11); k.tag(t > J.six ? 'level: it’s number 6' : 'level', HD, SRED, { k: q_(J.lvl), z: 54 }); if (t > J.lite) k.tag('6 is light', [p[0] - p[3] * .2, p[1] + p[3] * .62], SRED, { k: q_(J.lite), z: 56 }); } }
  },
});

// ------------------------------------------------------------------ 36 · a great jar with its side open. 20 blue and 13 red stones; the reds are paired off with one left over
const JAR = [[-.95, -.1], [.95, -.1], [1.55, .2], [1.98, .9], [1.98, 1.95], [1.55, 2.55], [.95, 2.75], [.92, 2.95], [1.2, 3.12], [-1.2, 3.12], [-.92, 2.95], [-.95, 2.75], [-1.55, 2.55], [-1.98, 1.95], [-1.98, .9], [-1.55, .2]];
F.QQ36 = lesson({
  skin, n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'lofi*.5', cy: [830, 985, 628], y0: 990, rowH: 60,
  facts: [['2@20', '', '20 blue', 'w'], ['2@13', '', '13 red', 'r'], ['3@same', '', 'same: blue, mixed: red', 's']],
  work: [['7@counting', 'only count the {r|reds}'], ['8@nothing', '2 blue, or 1 of each: {r|no change}'], ['9@only', '2 red: {r|both} go'], ['10@odd', '13, 11, 9 … always {r|odd}']], answer: ['12@red', 'the last one is red'],
  cast: { b: ['s3 h:curly/black t:robe/white l:white f:brown beard:black nomark', 6, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] }, acts: { 13: 'b:sad+hold', 14: 'b:cry+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 40, '#7d746a', 0, -1.6, 0), B(14, 10, .2, '#857c72', 0, -1.6, -1.5));
    // the jar: black glaze, a cream window, two handles; on a table, with olive trees behind
    s.add(poly(JAR, .2, BK, 0, 0, -.3), poly(JAR.slice(0, 7).concat(JAR.slice(11)).map(([x, y]) => [x * .9, .12 + y * .9]), .06, CM, 0, 0, -.18), B(2.5, .09, .1, CM, 0, 3.0, -.14), ...[-1, 1].map(q => T(.45, .085, BK, q * 1.55, 2.6, -.35, 30)));
    s.add(B(5.2, .22, 1.3, BK, 0, -.34, -.3), B(5.2, .03, 1.32, CM, 0, -.2, -.3), ...[-1, 1].map(q => B(.3, 1.3, .4, BK, q * 2.1, -1.6, -.3)));
    for (const q of [-1, 1]) { s.add(C(.07, .11, 2.4, BK, q * 2.9, -.4, -1.1, 8)); const r = rng('olive' + q); for (let i = 0; i < 26; i++) s.add(S(.12, i % 3 ? BK : GR, q * 2.9 + (r() - .5) * 1.1, 2.3 + (r() - .5) * 1.5, -1.05 + r() * .2, 1).sc(1.6, .6, .5).rz((r() - .5) * 2.4)); }
    const J = s.J = { b: w(2, '20'), r: w(2, '13'), take: w(3, 'Take'), same: w(3, 'same'), pb: w(3, 'blue'), diff: w(3, 'different'), pr: w(3, 'red'), ev: w(4, 'Every'), keep: w(4, 'keep'), til: w(4, '1#2'), q: w(5, 'colour'), cnt: w(7, 'counting'), t2: w(8, '2'), no1: w(8, 'nothing'), one: w(8, '1'), bk: w(8, 'back'), lose: w(9, '2'), both: w(9, 'both'), n13: w(10, '13'), n11: w(10, '11'), n9: w(10, '9'), odd: w(10, 'odd'), zero: w(11, 'zero'), never: w(11, 'never'), last: w(12, 'last'), red: w(12, 'red') };
    // ---- 33 stones: ids 0-19 blue, 20-32 red. Each has a list of moves [time, x, y, size, seen, seconds]
    const rnd = rng('jar36'), order = N(33, i => i); for (let i = 32; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const slot = n => { const row = Math.min(4, Math.floor(n / 7)), m = row < 4 ? 7 : 5; return [(n - row * 7 - (m - 1) / 2) * .46 + (rnd() - .5) * .03, .36 + row * .42]; };
    const home = []; order.forEach((id, n) => home[id] = slot(n));
    const red = i => i >= 20; const K = N(33, () => []); const mv = (i, t, x, y, sz = 1, a = 1, d = .5) => K[i].push([t, x, y, sz, a, d]);
    const back_ = (i, t, d = .5) => mv(i, t, home[i][0], home[i][1], 1, 1, d);
    for (let i = 0; i < 33; i++) { const t0 = (red(i) ? J.r + (i - 20) * .045 : J.b + i * .035); mv(i, 0, home[i][0], 4.4, 1, 0, 0); mv(i, t0 - .1, home[i][0], home[i][1], 1, 1, .4); }
    const HX = q => q * .34, HY = 3.6, away = (i, t, q = 1) => mv(i, t, q * 2.5, 3.5, 1, 0, .5);
    // the two kinds of turn
    const [b1, b2, b3, b4, b5] = [0, 1, 2, 3, 4], r1 = 20;
    mv(b1, J.take, HX(-1), HY, 1.25); mv(b2, J.take + .1, HX(1), HY, 1.25); mv(b1, J.pb, home[b1][0], home[b1][1]); away(b2, J.pb + .05);
    back_(b2, J.diff - .2, .1); mv(b1, J.diff, HX(-1), HY, 1.25); mv(r1, J.diff + .1, HX(1), HY, 1.25); back_(r1, J.pr); away(b1, J.pr + .05, -1);
    back_(b1, J.ev - .15, .1);
    // keep going until one is left, then everything goes back for the question
    const gone = order.filter(i => i !== 22); gone.forEach((i, n) => { const t = lerp(J.ev + .2, J.til, Math.pow(n / 32, .8)); mv(i, t, home[i][0], home[i][1] + .25, 1, 0, .25); }); mv(22, J.til, 0, 1.4, 2, 1, .5);
    for (let i = 0; i < 33; i++) back_(i, J.q - .75 + (i % 7) * .025, .4);
    // only the reds: 6 pairs and a single, blues packed small along the bottom
    const PAIR = n => [(n % 3 - 1) * 1.08, n < 3 ? 1.16 : 1.66]; const rh = []; for (let i = 0; i < 13; i++) rh[20 + i] = i < 12 ? [PAIR(i >> 1)[0] + (i % 2 ? .21 : -.21), PAIR(i >> 1)[1]] : [0, 2.18];
    const bh = N(20, i => [((i % 10) - 4.5) * .31, i < 10 ? .34 : .66]);
    const tidy = (i, t, d = .6) => red(i) ? mv(i, t, rh[i][0], rh[i][1], 1, 1, d) : mv(i, t, bh[i][0], bh[i][1], .72, 1, d);
    for (let i = 0; i < 33; i++) tidy(i, J.cnt - .15 + i * .008);
    mv(b1, J.t2, HX(-1), HY, 1.25); mv(b2, J.t2 + .1, HX(1), HY, 1.25); tidy(b1, J.no1, .5); away(b2, J.no1 + .05);
    mv(b3, J.one, HX(-1), HY, 1.25); mv(31, J.one + .1, HX(1), HY, 1.25); tidy(31, J.bk, .5); away(b3, J.bk + .05, -1);
    mv(30, J.lose, HX(-1), HY, 1.25); mv(31, J.lose + .1, HX(1), HY, 1.25); away(30, J.both, -1); away(31, J.both + .05);
    mv(b2, J.both + .3, bh[b2][0], 3.6, 1, 0, 0); tidy(b2, J.both + .45);
    // 13, 11, 9
    tidy(30, J.n13, .35); tidy(31, J.n13 + .05, .35);
    const drop = (n, t) => { away(20 + n * 2, t, -1); away(21 + n * 2, t + .03, 1); };
    drop(5, J.n11); drop(4, J.n9); const rest = [3, 2, 1, 0]; rest.forEach((n, j) => drop(n, J.zero + .1 + j * .32)); s.drops = [J.n11, J.n9, ...rest.map((n, j) => J.zero + .1 + j * .32)];
    // the last one, then it gets out of his way
    for (let i = 0; i < 20; i++) mv(i, J.last - .1 + i * .01, bh[i][0], bh[i][1], .72, 0, .4); mv(32, J.last, 0, 1.55, 2.6, 1, .7);
    mv(32, s.u[12].s - .6, 1.6, 3.55, 1.7, 1, .5);
    for (const l of K) l.sort((a, b) => a[0] - b[0]);
    s.stone = (i, t) => { const l = K[i]; let x = l[0][1], y = l[0][2], z = l[0][3], a = l[0][4]; for (let j = 1; j < l.length; j++) { const [tt, nx, ny, nz, na, d] = l[j]; if (t < tt) break; const q = d ? eio((t - tt) / d) : 1, far = Math.hypot(nx - x, ny - y) > .9 && d; x = lerp(x, nx, q); y = lerp(y, ny, q) + (far ? .3 * sin(PI * q) : 0); z = lerp(z, nz, q); a = lerp(a, na, q); } return [x, y, z, a]; };
    s.sfx.push(...N(9, i => ({ n: 'click', t: J.b + i * .08, g: .25 })), ...N(6, i => ({ n: 'click', t: J.r + i * .09, g: .3 })), ...[J.take, J.diff, J.t2, J.one, J.lose].map(t => ({ n: 'slideup', t, g: .3 })), ...[J.pb, J.pr, J.no1, J.bk].map(t => ({ n: 'click', t: t + .4, g: .6 })), ...s.drops.map(t => ({ n: 'swish', t, g: .3 })), { n: 'bell', t: J.last + .5, g: .35 });
    const bag = G(S(.15, BK, 0, 0, 0, 2).sc(1, .9, .8), C(.05, .09, .1, BK, 0, .1, 0, 10), T(.065, .014, CM, 0, .13, 0, 16).rx(PI / 2), D(.065, CM, 0, -.01, .13, 16)).at(-.2, .76, .46); s.bag = bag; s.P.b.root.add(bag);
    const him = guest(s, 'b', { x: 470, y: 570, h: 215, keep: true });
    const k0 = sign_(s, 'ROLAND BERGER', 'Last stone in the jar #36', 6.6, 1.2, .085), cam = (y, h) => ({ at: [0, y, 0], el: 4, h });
    orbit(s, [[{ t: 0 }, { at: [0, 6.6, 1.2], h: 6.04 }, 0], [{ t: .95 }, cam(1.75, 10.6), 1.8], [5, cam(1.8, 11.2), 1]], .1);
    return t => { him(t); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; if (t < 2) return; const quip = t > s.gst;
    const stone = (x, y, r, c, a) => { if (a <= .02) return; g.save(); g.globalAlpha *= a; disc2(g, x, y, r, c, BK, Math.max(3, r * .16)); disc2(g, x - r * .3, y - r * .32, r * .24, 'rgba(255,255,255,.55)', BK, 0); g.restore(); };
    for (let i = 0; i < 33; i++) { if (quip && i !== 32) continue; const [x, y, z, a] = s.stone(i, t), q = P([x, y, .1]); const dim = i < 20 && t > J.cnt && t < J.last && !(t > J.t2 && t < J.bk + .6) ? .5 : 1; stone(q[0], q[1], q[3] * .2 * z, i < 20 ? BLUE : SRED, a * dim); }
    if (quip) return;
    const tag = (str, x, y, c, q, z = 52) => k.tag(str, P([x, y, .2]), c, { k: q, z });
    if (t > J.b + .2 && t < J.take - .1) { tag('20 blue', -1.1, 3.55, 'w', cl((t - J.b - .2) / .3), 60); if (t > J.r) tag('13 red', 1.1, 3.55, 'r', cl((t - J.r) / .3), 60); }
    if (t > J.same && t < J.diff - .1) tag('same colour: put back blue', 0, 4.06, 'w', on('3@same', .25), 46);
    if (t > J.diff - .1 && t < J.ev - .1) tag('different: put back red', 0, 4.06, 'r', on('3@different', .25), 46);
    if (t > J.ev && t < J.q - .75) { let n = 0; for (let i = 0; i < 33; i++) if (s.stone(i, t)[3] > .5) n++; tag(n > 1 ? `${n} stones left` : 'only 1 left', 0, 3.6, 'r', on('4@Every', .25), 58); if (n === 1) { const q = P([0, 1.4, .15]); stone(q[0], q[1], q[3] * .4, '#8d857b', 1); word(g, '?', q, q[3] * .5, CR); } }
    // the one we want
    if (t > J.q - .3 && t < J.cnt - .2) { const q = P([0, 3.62, .2]); stone(q[0], q[1], q[3] * .34 * back(cl((t - J.q + .3) / .3)), '#8d857b', 1); word(g, '?', q, q[3] * .46, CR); }
    // counting the reds
    let nr = 0; for (let i = 20; i < 33; i++) { const p = s.stone(i, t); if (p[3] > .5) nr++; }
    if (t > J.cnt && t < J.last - .1) { const held = t > J.t2 && t < J.lose + .6, q = P([1.55, 3.52, .2]); k.tag(`reds: ${nr}`, q, 'r', { k: cl((t - J.cnt) / .3), z: 66 });
      if ((t > J.no1 + .3 && t < J.one) || (t > J.bk + .4 && t < J.lose)) k.tick(q[0] + 166, q[1], 28, 'n', 1, 13); }
    if (t > J.t2 && t < J.one - .1) tag('2 blue', -1.95, 3.52, 'w', cl((t - J.t2) / .3), 46); if (t > J.one && t < J.lose - .1) tag('1 of each', -2.05, 3.52, 'w', cl((t - J.one) / .3), 46); if (t > J.lose && t < J.n13 - .1) tag('2 red', -1.95, 3.52, 'r', cl((t - J.lose) / .3), 46);
    // pairs, and the one that has no partner
    if (t > J.odd - .2 && t < J.last - .1) { for (let n = 0; n < 4; n++) { const i = 20 + n * 2; if (s.stone(i, t)[3] < .9) continue; const q = P([(n % 3 - 1) * 1.08, n < 3 ? 1.16 : 1.66, .15]); ring(k, q[0], q[1], q[3] * .47, q[3] * .25, (t - J.odd + .2) / .35, 7, BK); } const q = P([0, 2.18, .15]); ring(k, q[0], q[1], q[3] * .31, q[3] * .31, (t - J.odd) / .3, 11); tag('no partner', 1.35, 2.3, 'r', cl((t - J.odd - .1) / .3), 44); }
    if (t > J.zero && t < J.last - .1) { const q = P([-1.35, 2.4, .2]); k.tag('0 reds?', q, 'w', { k: cl((t - J.zero) / .3), z: 50 }); k.cross(q[0], q[1], 48, 'r', cl((t - J.zero - .5) / .4), 13); }
    if (past('12@red')) tag('always red', 0, 2.75, 'r', on('12@red', .3), 66);
  },
  // the blue stone he backed
  over(k) { const { g, t, s, P } = k; if (t < s.gst + .45 || t > s.M.e) return; const v = new THREE.Vector3(); s.bag.updateMatrixWorld(true); s.bag.getWorldPosition(v); const p = P([v.x, v.y, v.z]); const x = p[0] + 190, y = p[1] - 10, a = cl((t - s.gst - .45) / .25); g.save(); g.globalAlpha *= a; disc2(g, x, y, 62, BLUE, BK, 9); disc2(g, x - 19, y - 20, 15, 'rgba(255,255,255,.55)', BK, 0); g.restore(); },
});

// ------------------------------------------------------------------ 320 · the river is the graph. The water line is an empty purse; the boat rides the path, up for £1, down for £2
const GOOD = 'UUDUDDUUUDDD', BAD = 'UDDUUUDUDDUD', OTHER = ['UDUDUUDDUDUD', 'DUUDDUUDUDUD', 'UUUDDDUDUUDD', 'UDDDUUUDUDUD', 'UUDDUDUDDUUD'];
const levels = p => { const l = [0]; for (const c of p) l.push(l[l.length - 1] + (c === 'U' ? 1 : -1)); return l; };
const LX = i => -2.5 + i * 5 / 12, LY = l => 1 + l * .36;
const MIX = [0, 6, 1, 7, 2, 8, 3, 9, 4, 10, 5, 11];
F.QQ320 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'surf*.4', cy: [820, 975, 628], y0: 990, rowH: 60,
  facts: [['2@ferry', '', 'ferry £1', 'w'], ['2@6', '', '6 pay £1', 'r'], ['2@6#2', '', '6 pay £2', 'r'], ['3@money', '', 'starts with £0', 's']],
  work: [['6@path', '£1: up a step. £2: down'], ['7@924', 'all paths: {r|924}'], ['9@792', '5 up, 7 down: {r|792} orders'], ['10@minus', '{r|924} − {r|792} = {r|132}']], answer: ['11@132', '132 ways'],
  cast: { f: ['s2 h:side/brown t:robe/white l:white f:brown mo:brown nomark', 6, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] }, acts: { 12: 'f:happy+hold', 13: 'f:worry+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 40, '#6d645a', 0, -2.4, 0), B(14, 11, .2, '#8b8278', 0, -2.4, -1.8));
    // the far bank: hills, cypresses and a little shrine; the river below
    s.add(poly([[-5, 0], [5, 0], [5, .9], [2.6, 1.5], [.6, .7], [-1.8, 1.8], [-5, .8]], .1, '#6f665c', 0, 1, -1.5));
    for (const [x, h] of [[-3, 2.1], [-2.55, 1.5], [2.7, 1.8], [3.15, 2.4]]) s.add(poly([[0, 0], [.2, h * .25], [.17, h * .6], [0, h], [-.17, h * .6], [-.2, h * .25]], .12, BK, x, 1, -1.2));
    s.add(G(...[-1, 0, 1].map(q => C(.05, .06, .65, CM, q * .28, 0, 0, 10)), B(.82, .09, .3, BK, 0, .65, 0), poly([[-.46, 0], [.46, 0], [0, .3]], .2, CM, 0, .74, 0), B(.86, .1, .34, BK, 0, -.1, 0)).at(1.5, 3.55, -1.35), B(3, .12, .2, BK, 1.6, 3.33, -1.4));
    s.add(B(14, 3.4, .6, '#2d2622', 0, -2.4, -.9)); for (let i = 0; i < 7; i++) s.add(B(12, .035, .02, CM, (i % 2) * .5, .72 - i * .42, -.58));
    const J = s.J = { fer: w(2, 'ferry'), a: w(2, '6'), b: w(2, '6#2'), ch: w(2, 'change'), zero: w(3, 'money'), line: w(4, 'line'), alw: w(4, 'always'), path: w(6, 'path'), up: w(6, 'up'), dn: w(6, 'down'), all: w(7, '924'), thr: w(7, 'throw'), bad: w(8, 'bad'), first: w(8, 'first'), under: w(8, 'under'), flip: w(8, 'flip'), fin: w(9, 'finishes'), two: w(9, '2'), n792: w(9, '792'), inst: w(9, 'instead'), five: w(9, '5'), sev: w(9, '7'), ord: w(9, 'order'), fb: w(10, 'flip'), again: w(10, 'bad'), sub: w(10, '792'), minus: w(10, 'minus'), ans: w(11, '132') };
    s.sfx.push({ n: 'splash', t: J.fer, g: .4 }, ...N(6, i => ({ n: 'coin', t: J.a + i * .09, g: .2 })), ...N(6, i => ({ n: 'coin', t: J.b + i * .09, g: .2 })), { n: 'slide', t: J.line, g: .4 }, { n: 'whoosh', t: J.path, g: .4 }, { n: 'wrong', t: J.thr, g: .4 }, { n: 'splash', t: J.under, g: .6 }, { n: 'swish', t: J.flip, g: .5 }, { n: 'bell', t: J.ans, g: .4 }, ...N(5, i => ({ n: 'tick', t: J.five + i * .13, g: .3 })), ...N(7, i => ({ n: 'tick', t: J.sev + i * .12, g: .3 })), { n: 'swish', t: J.fb, g: .5 }, { n: 'wrong', t: J.again + .2, g: .3 });
    const card = G(R(.44, .29, .03, BK, 0, -.145, 0, .02), B(.4, .045, .02, CM, 0, .06, .012), B(.09, .065, .02, CM, -.11, -.06, .012)).at(.02, .8, .5); card.rz(.1); s.P.f.root.add(card);
    const him = guest(s, 'f', { x: 540, y: 560, h: 215, keep: true });
    const k0 = sign_(s, 'KEARNEY', 'Change for the ferry #320', 7.2, 1.2, .085), cam = (y, h) => ({ at: [0, y, 0], el: 3, h });
    orbit(s, [[{ t: 0 }, { at: [0, 7.2, 1.2], h: 6.04 }, 0], [{ t: .95 }, cam(1.5, 10.4), 1.8], [4, cam(1.55, 10.8), 1]], .08);
    return t => { him(t); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; if (t < 1.7) return; const fade = cl((t - 1.7) / .5), quip = t > s.gst;
    // ---- the river, blue, with its waves
    const wy = quip ? lerp(P([0, 1, 0])[1], 850, eio((t - s.gst) / .4)) : P([0, 1, 0])[1];
    g.save(); g.globalAlpha *= fade; const edge = x => wy + 7 * sin(x * .035 + t * 2.2); g.beginPath(); g.moveTo(-20, edge(-20)); for (let x = -20; x <= 1100; x += 20) g.lineTo(x, edge(x)); g.lineTo(1100, 1960); g.lineTo(-20, 1960); g.closePath(); g.fillStyle = '#2a6db5'; g.fill(); g.strokeStyle = BK; g.lineWidth = 8; g.stroke();
    g.strokeStyle = 'rgba(214,236,255,.6)'; g.lineWidth = 6; g.lineCap = 'round'; for (let r = 0; r < 8; r++) for (let i = 0; i < 6; i++) { const x = ((i * 231 + r * 97 + t * (18 + r * 4)) % 1300) - 100, y = wy + 55 + r * 88; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 24, y - 13, x + 48, y); g.quadraticCurveTo(x + 72, y + 13, x + 96, y); g.stroke(); } g.restore();
    // ---- a boat with the ferryman: cx, cy = the middle of the water line under him, u = size in pixels
    const boat = (cx, cy, u, man = 1) => { g.save(); g.translate(cx, cy + 3 * sin(t * 2.4)); g.lineJoin = 'round'; g.strokeStyle = CR; g.lineWidth = u * .035;
      if (man) { g.fillStyle = BK; g.beginPath(); g.moveTo(-u * .17, -u * .1); g.lineTo(-u * .09, -u * .55); g.lineTo(u * .09, -u * .55); g.lineTo(u * .17, -u * .1); g.closePath(); g.stroke(); g.fill(); disc2(g, 0, -u * .68, u * .13, BK, CR, u * .035); g.beginPath(); g.moveTo(u * .34, -u * .75); g.lineTo(u * .14, u * .12); g.strokeStyle = BK; g.lineWidth = u * .065; g.stroke(); g.strokeStyle = CR; g.lineWidth = u * .035; }
      g.beginPath(); g.moveTo(-u * .55, -u * .3); g.quadraticCurveTo(-u * .42, -u * .1, -u * .25, -u * .14); g.lineTo(u * .25, -u * .14); g.quadraticCurveTo(u * .42, -u * .1, u * .55, -u * .3); g.quadraticCurveTo(u * .42, u * .16, u * .2, u * .14); g.lineTo(-u * .2, u * .14); g.quadraticCurveTo(-u * .42, u * .16, -u * .55, -u * .3); g.closePath(); g.fillStyle = BK; g.stroke(); g.fill(); g.restore(); };
    if (quip) { boat(540, 905 + (1 - eo((t - s.gst) / .5)) * 500, 560, 0); return; }
    // ---- the twelve passengers. 0-5 have £1, 6-11 have £2
    const person = (id, x, y, sz, lit = 0) => { const two = id >= 6, q = P([x, y, .1]), u = q[3] * sz; if (u <= 1) return; const c = two ? BK : CR, d = two ? CR : BK; g.save(); g.translate(q[0], q[1]); g.lineJoin = 'round'; g.fillStyle = c; g.strokeStyle = d; g.lineWidth = Math.max(3, u * .045); g.beginPath(); g.moveTo(-u * .25, 0); g.lineTo(-u * .13, -u * .48); g.lineTo(u * .13, -u * .48); g.lineTo(u * .25, 0); g.closePath(); g.fill(); g.stroke(); disc2(g, 0, -u * .64, u * .17, c, d, Math.max(3, u * .045)); if (lit) { g.strokeStyle = RED; g.lineWidth = 8; g.strokeRect(-u * .3, -u * .87, u * .6, u * .92); }
      disc2(g, 0, -u * .22, u * .235, two ? CR : BK, two ? BK : CR, 3); word(g, two ? '£2' : '£1', [0, -u * .22], u * .3, two ? BK : CR); g.restore(); };
    const two_ = i => [((i % 6) - 2.5) * .8, i < 6 ? 2.45 : 1.3]; const q1 = eio((t - J.line) / .7);
    // their order in the queue: it keeps changing while the question is asked, then follows the path being drawn
    const seq = p => { let u = 0, d = 6; return [...p].map(c => c === 'U' ? u++ : d++); }; const ORD = [[J.line, MIX], [J.line + 1.1, seq(OTHER[0])], [J.alw, seq(GOOD)], [J.bad - .2, seq(BAD)]];
    const posIn = (id, t_) => { let x = LX(ORD[0][1].indexOf(id) + .5); for (let j = 1; j < ORD.length; j++) if (t_ >= ORD[j][0]) x = lerp(x, LX(ORD[j][1].indexOf(id) + .5), eio((t_ - ORD[j][0]) / .5)); return x; };
    const hop = t > J.path && t < J.all - .3, lv = levels(GOOD), step = cl((t - J.path - .2) / (J.dn + 1.2 - J.path - .2)) * 12, cur = ORD[2][1][Math.min(11, Math.floor(step))];
    if (t > J.a - .1) for (let id = 0; id < 12; id++) { const q = pop(t, (id < 6 ? J.a : J.b) + (id % 6) * .08), [ax, ay] = two_(id); const gone = past('9@instead') && !past('11@132') ? 1 - cl((t - J.inst) / .3) : 1; person(id, lerp(ax, posIn(id, t), q1), lerp(ay, 2.55, q1) + .3 * sin(PI * q1) * (id % 2), q * lerp(.95, .68, q1) * gone, hop && step < 12 && id === cur && past('6@up')); }
    // ---- before the path: one boat, an empty purse
    if (t < J.path) { const q = P([0, lerp(.25, .55, q1), .2]); boat(q[0], q[1], q[3] * 1.15); if (past('3@money')) k.tag('£0', [q[0] + q[3] * .95, q[1] - q[3] * .35], 'r', { k: on('3@money', .3), z: 66 }); else if (past('2@change')) k.tag('change?', [q[0] + q[3] * 1.05, q[1] - q[3] * .35], 'r', { k: on('2@change', .3), z: 50 }); }
    if (past('4@always') && !past(6)) k.tag('always has change?', P([0, 1.7, .2]), 'r', { k: on('4@always', .3), z: 56 });
    if (t < J.path) return;
    const pt = (i, l) => { const p = P([LX(i), LY(l), .1]); return [p[0], p[1]]; };
    const line = (l, c, lw, upto = 12, a = 1, dash) => { if (a <= 0 || upto <= 0) return; const n = Math.floor(upto), f = upto - n, Q_ = l.slice(0, n + 1).map((v, i) => pt(i, v)); if (f && n < l.length - 1) Q_.push(pt(n + f, lerp(l[n], l[n + 1], f))); k.pts(Q_, c, lw, { a, dash, casing: CR }); };
    const along = (l, x) => { const n = Math.min(11, Math.floor(x)), f = x - n; return pt(x, lerp(l[n], l[n + 1], f)); };
    const unit = P([0, 1, 0])[3];
    // ---- a good path: the boat rides it
    if (t < J.all - .3) { line(lv, BK, 11, step); lv.forEach((v, i) => { if (i <= step) { const p = pt(i, v); disc2(g, p[0], p[1], 9, BK, CR, 3); } }); const p = along(lv, step); boat(p[0], p[1], unit * .6);
      if (past('6@up') && !past('6@down')) k.tag('£1: up', P([1.35, 2.15, .2]), 'w', { k: on('6@up', .25), z: 54 }); if (past('6@down')) k.tag('£2: down', P([1.35, 2.15, .2]), 'r', { k: on('6@down', .25), z: 54 }); return; }
    // ---- all of them: throw out every one that gets wet
    if (t < J.bad - .2) { const all = [GOOD, ...OTHER]; all.forEach((p, n) => { const l = levels(p), wet = Math.min(...l) < 0, q = cl((t - J.all + .3 - n * .13) / .5), out = wet && t > J.thr; line(l, out ? 'r' : BK, 7, q * 12, out ? 1 - cl((t - s.wt(7, 'water') - .3) / .4) * .75 : .9); });
      k.tag('924 paths', P([0, 2.3, .2]), 'w', { k: cl((t - J.all) / .3), z: 66 }); if (past('7@throw')) k.tag('under water: out', P([0, .15, .2]), 'r', { k: on('7@throw', .3), z: 56 }); return; }
    // ---- one bad one, flipped after the first dip
    const bl = levels(BAD), fq = eio((t - J.flip) / 1.1) * (1 - eio((t - J.fb) / 1)), fl = bl.map((v, i) => i <= 3 ? v : lerp(v, -2 - v, fq)); const dr = cl((t - J.bad + .2) / .7) * 12;
    const steps = past('9@instead') && t < J.fb - .05, clear = steps || past('11@132'); if (fq > 0 && !clear) line(bl, '#d9d0c0', 7, 12, .75, [16, 14]);
    if (!clear) line(fl, BK, 11, dr); if (t > J.flip && !clear) { const Q_ = fl.slice(3).map((v, i) => pt(i + 3, v)); k.pts(Q_, 'r', 11, { casing: CR }); }
    // the flipped path as 12 separate steps: 5 up, 7 down, in any order
    const UP = '#1f5fbf', DOWN = '#c4230d', FLIP = BAD.slice(0, 3) + [...BAD.slice(3)].map(c => c === 'U' ? 'D' : 'U').join('');
    if (t > J.inst && t < J.fb - .05) {
      const order = t > J.ord + .55 ? FLIP : t > J.ord ? 'DUUDDUDUDDDU' : t > J.n792 ? 'UDUDUDUDUDDD' : FLIP, lv_ = levels(order), shown = order === FLIP;
      const lit = i => { const c = order[i], n = [...order.slice(0, i)].filter(v => v === c).length; return !shown || t > J.n792 ? 1 : cl((t - (c === 'U' ? J.five + n * .13 : J.sev + n * .12)) / .15); };
      line(lv_, '#8d857b', 9);
      for (let i = 0; i < 12; i++) { if (lit(i) > 0) { const a0 = pt(i, lv_[i]), a1 = pt(i + 1, lv_[i + 1]); k.seg(a0[0], a0[1], a1[0], a1[1], order[i] === 'U' ? UP : DOWN, 15, { casing: CR }); } }
      lv_.forEach((v, i) => { const p = pt(i, v); disc2(g, p[0], p[1], 10, BK, CR, 4); });
      // one tile for each step
      const y = P([0, 1.95, .1])[1];
      for (let i = 0; i < 12; i++) { const e = cl((t - J.inst - i * .045) / .2); if (e <= 0) continue; const x = 105 + i * 79, on_ = lit(i), up_ = order[i] === 'U', n = [...order.slice(0, i + 1)].filter(v => v === order[i]).length, z = back(e) * (on_ > 0 && on_ < 1 ? 1.2 : 1);
        g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = on_ > 0 ? (up_ ? UP : DOWN) : CR; g.strokeStyle = BK; g.lineWidth = 5; g.beginPath(); g.roundRect(-35, -52, 70, 104, 10); g.fill(); g.stroke(); g.fillStyle = on_ > 0 ? CR : BK; g.beginPath(); const d = up_ ? 1 : -1; g.moveTo(0, -34 * d); g.lineTo(20, -8 * d); g.lineTo(8, -8 * d); g.lineTo(8, 14 * d); g.lineTo(-8, 14 * d); g.lineTo(-8, -8 * d); g.lineTo(-20, -8 * d); g.closePath(); g.fill(); g.restore(); if (on_ >= 1 && shown && t < J.n792) word(g, String(n), [x, y + (up_ ? 33 : -31)], 34, CR); }
      const ty = P([0, 2.55, .1])[1];
      if (t < J.five - .05) { k.tag('6 up, 6 down', [540, ty], 'w', { k: cl((t - J.inst) / .3), z: 60 }); if (t > J.inst + .9) k.seg(360, ty + 4, 720, ty + 4, 'r', 6, { a: cl((t - J.inst - .9) / .2) }); }
      else if (t < J.n792) { k.tag('5 up', [t > J.sev ? 350 : 540, ty], UP, { k: cl((t - J.five) / .3), z: 68 }); if (t > J.sev) k.tag('7 down', [730, ty], DOWN, { k: cl((t - J.sev) / .3), z: 68 }); }
      else k.tag('792 ways to order them', [540, ty], 'r', { k: cl((t - J.n792) / .3), z: 58 });
    }
    if (t > J.fb - .05 && !past('10@792')) { const q = P([0, 2.3, .2]); k.tag(t < J.again ? 'flip it back' : 'a bad path again', q, 'r', { k: cl((t - J.fb + .05) / .3), z: 60 }); }
    if (past('10@792') && !past('10@minus')) k.tag('792 bad paths', P([0, 2.3, .2]), 'r', { k: on('10@792', .3), z: 62 });
    const sink = cl((t - J.under) / .6); if (t < J.flip) { const x = Math.min(3, cl((t - J.first + .7) / (J.under - J.first + .7)) * 3), p = along(bl, x); boat(p[0], p[1], unit * .6); }
    if (t > J.under - .1 && !clear) { const p = pt(3, -1); ring(k, p[0], p[1], 40, 40, (t - J.under + .1) / .3, 12); if (t < J.fin) k.tag('goes under here', [p[0] + 40, p[1] + 90], 'r', { k: cl((t - J.under) / .3), z: 48, al: 'center' }); }
    if (past('8@flip') && !past('9@finishes')) k.tag('flip the rest', P([.9, 2.1, .2]), 'r', { k: on('8@flip', .3), z: 56 });
    if (t > J.fin - .1 && t < J.fb) { const e = pt(12, -2); disc2(g, e[0], e[1], 17, RED, CR, 5); if (past('9@2')) { const z = pt(12, 0); k.seg(z[0], z[1], e[0], e[1], 'r', 8); k.tag('2 below', [e[0] - 90, e[1] + 75], 'r', { k: on('9@2', .3), z: 56 }); } }
    if (past('10@minus') && !past('11@132')) k.tag('924 − 792', P([0, 2.12, .2]), 'w', { k: on('10@minus', .3), z: 70 });
    if (past('11@132')) { line(levels(GOOD), 'r', 9, cl((t - J.ans) / .6) * 12); k.tag('132 stay dry', P([0, 2.18, .2]), 'r', { k: on('11@132', .3), z: 76 }); }
  },
});
export default F;
