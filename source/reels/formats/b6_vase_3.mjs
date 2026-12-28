// Greek vase, sixth batch, third file. The set is 3D, the playing pieces are painted on top (sharp, and red is really red, water is really blue)
import { G, B, C, S, T, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, rod } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.45, .75, 1], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {}; const BK = '#17110f', CM = '#fff8e8', CR = '#f8e8c6', RED = '#b02a14', LT = '#d5cdc0', CL = '#86796e';
const base = { skin, mood: 'day', look: LOOK, post: vase(clay), cy: [800, 890, 645], y0: 990 };
const sign_ = (s, firm, title, fz = .085) => intro(s, plate(firm, title, 2.9, 1.7, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 640, fz, lw: .84 }), 0, 2.6, 2);
const cam = (x, y, ppu, el = 3) => ({ at: [x, y, 0], el, h: 1920 / ppu });
const START = { at: [0, 2.6, 2], h: 6.04 };
const during = (t, a, b = 1e9, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
const column = (x, z, y0, h) => G(C(.2, .22, .1, BK, 0, 0, 0, 20), C(.13, .16, h - .2, CM, 0, .1, 0, 20), ...N(5, i => B(.015, h - .24, .015, BK, .14 * sin(-1 + i * .5), .12, .14 * cos(-1 + i * .5))), B(.46, .1, .4, BK, 0, h - .1, 0)).at(x, y0, z);
// painting tools for one frame: points and sizes are in scene units on the plane z
const brush = (k, z = 0) => {
  const { g, t } = k, o = k.P([0, 0, z]), u = k.P([1, 0, z])[0] - o[0], P = (x, y) => k.P([x, y, z]);
  const shade = (a, f) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const path = (pts, close) => { g.beginPath(); pts.forEach((p, i) => { const q = P(p[0], p[1]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); if (close) g.closePath(); };
  const b = { u, P, shade,
    fill(pts, c, a = 1, sc, sw = 5) { shade(a, () => { path(pts, 1); g.fillStyle = c; g.fill(); if (sc) { g.lineJoin = 'round'; g.strokeStyle = sc; g.lineWidth = sw; g.stroke(); } }); },
    line(pts, c, w = 8, a = 1, dash) { shade(a, () => { path(pts); g.lineCap = g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }); },
    dot(x, y, r, c, a = 1, sc, sw = 5) { shade(a, () => { const p = P(x, y); g.beginPath(); g.arc(p[0], p[1], Math.max(.1, r * u), 0, TAU); if (c) { g.fillStyle = c; g.fill(); } if (sc) { g.strokeStyle = sc; g.lineWidth = sw; g.stroke(); } }); },
    ring(x, y, r, a = 1, c = RED, w = 9) { if (a <= .01) return; const p = N(33, i => [x + r * cos(TAU * i / 32), y + r * sin(TAU * i / 32)]); b.line(p, CR, w + 6, a); b.line(p, c, w, a); },
    text(str, x, y, size, c = BK, a = 1, max) { shade(a, () => { const p = P(x, y); let z_ = size * u; g.font = `${z_}px Serif`; if (max) { const w = g.measureText(String(str)).width; if (w > max * u) { z_ *= max * u / w; g.font = `${z_}px Serif`; } } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(String(str), p[0], p[1] + z_ * .04); }); },
    box(x, y, w, h, c, a = 1, sc = BK, sw = 4) { b.fill([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], c, a, sc, sw); },
    tag(str, x, y, t0, t1 = 1e9, { c = 'w', z: zz = 46 } = {}) { const a = during(t, t0, t1); if (a > 0) k.tag(str, P(x, y), c, { k: cl((t - t0) / .3), a, z: zz }); },
    cross(x, y, r, t0, t1 = 1e9, w = 14) { const a = during(t, t0, t1, .15); shade(a, () => { const p = P(x, y); k.cross(p[0], p[1], r * u, 'r', cl((t - t0) / .3), w); }); },
    tick(x, y, r, t0, t1 = 1e9) { shade(during(t, t0, t1, .15), () => { const p = P(x, y); k.tick(p[0], p[1], r * u, 'r', 1, 13); }); },
    arrow(x0, y0, x1, y1, t0, t1 = 1e9, c = 'r', w = 10) { const a = during(t, t0, t1); if (a <= 0) return; const p = P(x0, y0), q = P(x1, y1); k.arrow(p[0], p[1], q[0], q[1], c, w, { k: cl((t - t0) / .4), a }); },
  };
  return b;
};
// somebody standing where we put them (for the quip), turned by yaw(t)
const stand = (s, id, x, y, z = 0, yaw) => { const pose = s.posePeople; s.posePeople = function (t, only) { const p = this.P[id]; p.home.x = x; p.home.y = y; p.home.z = z; if (yaw) p.home.yaw = yaw(t); return pose.call(this, t, only); }; };
// straight lines between keys [time, value]
const ramp = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / Math.max(.01, K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };

// ------------------------------------------------------------------ 312 · a chariot race round an oval, the lap times cut on a tablet above it
const TA = 1.75, TB = .9, TILT = .55, TY = -1.08, onTrack = L => { const th = TAU * L, x = TA * sin(th), z = TB * cos(th); return { x, y: TY - z * sin(TILT), z: z * cos(TILT), c: cos(th) }; };
const LX = [-1.0, -.18, .64, 1.46], RA = 1.08, RB = .64, RP = .18;
const wheel = (b, x, y, r, n, spin, rim, a = 1, cracked) => { b.dot(x, y, r, BK, a, CR, 4); b.dot(x, y, r * .74, rim, a); for (let i = 0; i < n; i++) { const q = spin + TAU * i / n; b.line([[x, y], [x + r * .76 * cos(q), y + r * .76 * sin(q)]], BK, 5, a); } b.dot(x, y, r * .2, BK, a, CR, 3); if (cracked > 0) b.line([[x - r, y + r * .35], [x - r * .35, y], [x - r * .5, y - r * .35], [x + r * .15, y - r * .95]], RED, 7, a * cracked); };
// the chariot, painted like on a pot: horse, car, wheel and the driver with a red crest. m = 1 faces right
const chariot = (b, x, y, m, sc, step, spin, wear, rim, a = 1) => {
  const Q = (px, py) => [x + m * (px - .2) * sc, y + py * sc], L_ = (pts, c, w, al = 1) => b.line(pts.map(p => Q(p[0], p[1])), c, w * sc, a * al), Fl = (pts, c, sc_ = CR, sw = 3) => b.fill(pts.map(p => Q(p[0], p[1])), c, a, sc_, sw);
  for (const [hx, ph] of [[.24, 0], [.34, 1.7], [.54, 3.1], [.62, 4.6]]) L_([[hx, .34], [hx + .09 * sin(step + ph), .18], [hx + .15 * sin(step + ph - .5), .01]], BK, 9);
  L_([[.18, .44], [.05, .4], [-.01, .24]], BK, 9);
  Fl(N(20, i => [.43 + .27 * cos(TAU * i / 20), .39 + .13 * sin(TAU * i / 20)]), BK);
  Fl([[.55, .44], [.68, .72], [.78, .7], [.69, .38]], BK); Fl([[.66, .74], [.78, .76], [.94, .58], [.87, .52], [.73, .63]], BK); Fl([[.71, .74], [.73, .86], [.78, .75]], BK);
  L_([[.55, .5], [.63, .68], [.72, .77]], RED, 8); const e = Q(.77, .69); b.dot(e[0], e[1], .017 * sc, CR, a);
  L_([[-.22, .22], [.28, .33]], BK, 8); L_([[-.22, .62], [.72, .64]], CR, 4);
  Fl([[-.4, .42], [-.24, .42], [-.23, .7], [-.37, .7]], BK); L_([[-.29, .65], [-.18, .57], [-.1, .63]], BK, 8); const h = Q(-.3, .8); b.dot(h[0], h[1], .085 * sc, BK, a, CR, 3); L_([[-.42, .8], [-.37, .91], [-.26, .93], [-.19, .85]], RED, 9);
  Fl([[-.5, .2], [-.48, .48], [-.3, .42], [-.1, .46], [-.08, .2]], BK); L_([[-.46, .4], [-.3, .35], [-.13, .39]], CR, 3);
  const w = Q(-.3, .17 + .012 * sc * sin(spin * 2) * wear); wheel(b, w[0], w[1], .19 * sc, 4, -m * spin, rim, a, wear);
};
F.QQ312 = lesson({
  ...base, n: 16, ask: 5, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], music: 'epic*.4',
  facts: [['2@4', 'race', '4 laps', 'r'], ['3@2', 'wheels A', '2 min, then ×3'], ['3@3#2', 'wheels B', '3 min, then ×4'], ['4@5', 'new wheels', '5 min', 'r']],
  work: [['7@never', 'never stop: 2+6+18+54', '7@80', ' = {r|80}'], ['8@8', 'stop every lap: 8+15', '8@23', ' = {r|23}'], ['10@So', '2+6, stop 5, 2+6', '12@21', ' = {r|21}']], answer: ['14@21', '21 minutes'],
  cast: { g: ['s3 h:crop/black t:robe/char/white l:white f:brown beard:black nomark', 8, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 15: 'g:smug+present+look>cam', 16: 'g:smile+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, CL, 0, -2.45, 0), B(20, 7, .1, '#958a80', 3, -2.4, -1.6));
    sign_(s, 'D. E. SHAW', 'Changing the wheels #312', .1);
    // the tablet with the lap times
    s.add(B(4.9, 1.62, .1, BK, 0, -.03, -.3), B(4.78, 1.5, .1, CM, 0, .03, -.27));
    // the oval: sand, a bank in the middle, a post at each turn
    const track = G(C(1, 1, .06, LT, 0, -.1, 0, 72).sc(TA + .42, 1, TB + .3), C(1, 1, .06, '#6d6158', 0, -.06, 0, 72).sc(TA - .42, 1, TB - .36), T(1, .022, BK, 0, -.02, 0, 96).rx(PI / 2), ...[-1, 1].map(q => C(.05, .08, .3, BK, q * (TA - .65), 0, 0, 12))); track.children[2].scale.set(TA + .42, TB + .3, 1); track.rotation.x = TILT; track.position.y = TY; s.add(track);
    // the quip: the driver, a tired horse and the spare wheel, off to the right
    stand(s, 'g', 8.05, -2.1, 0);
    s.add(B(6, .2, 2, LT, 7.3, -2.3, 0), column(5.65, -.8, -2.2, 3.6), column(8.95, -.8, -2.2, 3.6));
    const J = s.J = {
      race: w(2, 'chariot', -.2), four: w(2, '4'), kinds: w(2, '2'), a2: w(3, '2'), wear: w(3, 'wear'), x3: w(3, '3'), other: w(3, 'other'), b3: w(3, '3#2'), x4: w(3, '4'),
      stop: w(4, 'stop'), five: w(4, '5'), q: w(5, null),
      nv: w(7, 'never'), n2: w(7, '2'), n6: w(7, '6'), n18: w(7, '18'), n54: w(7, '54'), n80: w(7, '80'),
      ev: w(8, 'stop'), every: w(8, '2'), three: w(8, '3'), e8: w(8, '8'), e15: w(8, '15'), e23: w(8, '23'),
      worth: w(9, 'worth'), often: w(9, 'often'),
      fr: w(10, 'fresh'), f2: w(10, '2'), old: w(10, 'old'), f6: w(10, '6'), f4: w(10, '4'), cost: w(10, 'stopping'), f5: w(10, '5'), so: w(10, 'So'),
      third: w(11, 'third'), t18: w(11, '18'), before: w(11, 'before'),
      r2: w(12, '2'), r6: w(12, '6'), r5: w(12, '5'), s2: w(12, '2#2'), s6: w(12, '6#2'), r21: w(12, '21'),
      slow: w(13, 'slower'), dont: w(13, 'bother'), ans: w(14, '21'), quip: w(15, null, -.55),
    };
    // ---- where the chariot is, in laps. A whole number is the pit at the front
    s.lap = [[0, 0], [J.race, 0], [w(3, null, -.15), 1], [J.wear, 1.1], [J.other, 1.75], [J.stop, 2], [J.nv - .2, 2],
      [J.n2, 3], [J.n6, 4], [J.n18, 5], [J.n54, 6], [J.ev - .1, 6], ...N(4, i => [[lerp(J.ev, J.e8 - .3, (i + .75) / 4), 7 + i], [lerp(J.ev, J.e8 - .3, (i + 1) / 4), 7 + i]]).flat(),
      [J.fr, 10], [J.f2, 11], [J.old, 11], [J.f6, 12], [J.third, 12], [J.t18, 12.1], [J.before, 12.2], [J.r2 - .7, 13], [J.r2, 14], [J.r6, 15], [J.r5 + .5, 15], [J.s2, 16], [J.s6, 17]];
    s.wear = [[0, 0], [J.wear - .2, 0], [J.wear + .2, 1], [J.stop + .6, 1], [J.five, 0], [J.n2 - .2, 0], [J.n54, 1], [J.ev - .2, 1], [J.ev, 0], [J.f2, 0], [J.f6, .6], [J.third, .6], [J.t18, 1], [J.r2 - .8, 1], [J.r2 - .6, 0], [J.r2, 0], [J.r6, .6], [J.r5, .6], [J.r5 + .3, 0], [J.s2, 0], [J.s6, .6]];
    // the plan being raced: [minutes, is it a stop, when]
    s.plans = [
      { a: J.nv - .2, b: J.ev - .2, seg: [[2, 0, J.n2], [6, 0, J.n6], [18, 0, J.n18], [54, 0, J.n54]], sum: [80, J.n80] },
      { a: J.ev - .2, b: J.fr - .2, seg: N(7, i => [i % 2 ? 5 : 2, i % 2, lerp(J.ev + .2, J.e8 - .3, i / 6)]), sum: [23, J.e23] },
      { a: J.fr - .2, b: J.r2 - .6, seg: [[2, 0, J.f2], [6, 0, J.f6], [5, 1, J.f5]], sum: null },
      { a: J.r2 - .6, b: 1e9, seg: [[2, 0, J.r2], [6, 0, J.r6], [5, 1, J.r5], [2, 0, J.s2], [6, 0, J.s6]], sum: [21, J.r21] }];
    s.sfx.push({ n: 'train', t: J.race, g: .15 }, { n: 'creak', t: J.wear, g: .35 }, { n: 'thud', t: J.stop + .5, g: .35 }, { n: 'coin', t: J.five, g: .35 }, ...s.plans.flatMap(p => p.seg.map(q => ({ n: q[1] ? 'thud' : 'tick', t: q[2], g: .3 }))), { n: 'wrong', t: J.n80 + .2, g: .3 }, { n: 'wrong', t: J.t18 + .1, g: .35 }, { n: 'ding', t: J.r21, g: .4 }, { n: 'whoosh', t: J.quip, g: .3 });
    orbit(s, [[{ t: 0 }, START, 0], [{ t: 1.0 }, cam(0, 0, 200), 1.8], [{ t: J.quip }, cam(7.3, -1.28, 320, 5), 1.1]], .1);
  },
  draw(k) {
    const { t, s } = k, J = s.J, b = brush(k), on = cl((t - 1.7) / .35) * (1 - cl((t - J.quip - .4) / .5));
    // ---- the tablet
    'lap 1,lap 2,lap 3,lap 4'.split(',').forEach((l, i) => b.text(l, LX[i], 1.4, .15, CL, on));
    const rowB = t >= J.other - .1;
    // what is lit on the tablet: [row, column] or a whole row
    let lit = null;
    if (t >= J.a2 - .1 && t < J.other - .1) lit = [0, -1]; else if (rowB && t < J.stop - .2) lit = [1, -1];
    if (t >= J.nv - .2 && t < J.ev - .2) lit = [0, t >= J.n54 ? 3 : t >= J.n18 ? 2 : t >= J.n6 ? 1 : t >= J.n2 ? 0 : -1];
    if (t >= J.ev - .2 && t < J.worth - .1) lit = [0, t >= J.every - .1 ? 0 : -1];
    const fresh = t >= J.fr - .1 && t < J.cost - .1, third = t >= J.third - .1 && t < J.r2 - .6;
    if (fresh) lit = [0, t >= J.old - .1 ? 1 : 0]; if (third) lit = [0, 2];
    if (t >= J.r2 - .2 && t < J.slow - .3) lit = [0, t >= J.s6 ? 1 : t >= J.s2 ? 0 : t >= J.r6 ? 1 : 0];
    if (t >= J.slow - .3 && t < J.ans) lit = [1, -1];
    [[RA, [2, 6, 18, 54], '#d9b26a', J.a2, [J.a2, J.x3, J.x3 + .3, J.x3 + .6], '×3'], [RB, [3, 12, 48, 192], CR, J.b3, [J.b3, J.x4, J.x4 + .3, J.x4 + .6], '×4']].forEach(([y, v, rim, ti, at], row) => {
      const dim = !lit ? 1 : lit[0] !== row ? .3 : 1;
      wheel(b, -1.9, y, .19, row ? 8 : 4, .4, row ? '#8a7a6a' : '#d9b26a', on * during(t, J.kinds, 1e9) * dim);
      b.text(row ? 'B' : 'A', -2.25, y, .22, BK, on * during(t, J.kinds) * dim);
      v.forEach((n, i) => { const a = during(t, at[i]); const hot = lit && lit[0] === row && (lit[1] === i || lit[1] < 0), d = !lit ? 1 : hot ? 1 : .3; b.box(LX[i], y, .66, .36, hot && lit[1] >= 0 ? RED : BK, on * a * d, CR); b.text(n, LX[i], y, .25, CR, on * a * d); });
      // times three, times four: between the columns, as they're said
      const t3 = row ? J.x4 : J.x3; [0, 1, 2].forEach(i => b.text(row ? '×4' : '×3', LX[i] + .41, y + .23, .18, RED, on * during(t, t3 + i * .3, J.stop - .2)));
    });
    // 6 is only 4 more than 2
    b.tag('+4', (LX[0] + LX[1]) / 2, RA - .02, J.f4, J.cost + .4, { c: 'r', z: 44 });
    b.cross(LX[2] + .0, RA - .01, .2, J.before - .1, J.r2 - .6);
    b.cross(2.17, RB, .17, J.dont, J.quip);
    // ---- your race, block by block
    s.plans.forEach((p, n) => {
      if (t < p.a || t >= p.b) return; const step = .46, x0 = -1.9;
      b.text('you', -2.22, RP + .0, .14, CL, on);
      p.seg.forEach(([v, stop, at], i) => { const q = cl((t - at + .05) / .25); if (q <= 0) return; const x = x0 + i * step + .06, d = n === 2 && t >= J.f4 && i === 0 ? .4 : 1; if (stop) b.box(x, RP, .42, .3 * q, RED, on * d, CR); else b.box(x, RP, .42, .3 * q, CR, on * d, BK); b.text(v, x, RP, .21, stop ? CR : BK, on * q * d); });
      if (p.sum) { const [v, at] = p.sum; if (t >= at - .05) b.tag(`= ${v}`, 1.92, RP, at, J.quip - .1, { c: 'r', z: 46 }); }
    });
    // ---- the chariot on the track, and the post where you change wheels
    const pit = onTrack(0), bp = brush(k, pit.z);
    const pa = on * during(t, J.stop - .15) * (t >= J.nv - .2 && t < J.ev - .2 ? .3 : 1);
    bp.line([[-1.35, pit.y - .06], [-1.35, pit.y + .46]], BK, 12, pa); wheel(bp, -1.35, pit.y + .24, .17, 4, 0, '#d9b26a', pa);
    bp.tag('stop: 5 min', -1.5, pit.y - .17, J.five, J.q - .1, { c: 'r', z: 40 });
    const L = ramp(s.lap, t), c = onTrack(L), m = (c.c >= 0 ? 1 : -1) * Math.max(.16, Math.min(1, abs(c.c) * 3)), moving = abs(ramp(s.lap, t + .03) - L) > 1e-4;
    const wear = ramp(s.wear, t), bc = brush(k, c.z);
    chariot(bc, c.x, c.y, m, .66 + .2 * cl(.5 + c.z), moving ? t * 13 : 1.2, L * 40, wear, '#d9b26a', on);
    if (wear > .5) bc.tag('worn', c.x + (c.x > 0 ? -.9 : .9), c.y + .12, J.wear, J.stop - .2, { c: 'r', z: 38 });
    bp.tag('new wheels', 1.25, pit.y - .05, J.five, J.q - .1, { z: 40 });
    // stops in the "every lap" race
    if (t >= J.ev && t < J.e8 - .2 && !moving) bp.tag('stop', .95, pit.y + .05, J.ev, J.e8 - .2, { c: 'r', z: 46 });
    // ---- the big sums in the middle of the oval
    const mid = (str, a0, a1, z = 54, c = 'r') => b.tag(str, 0, TY + .52, a0, a1, { c, z });
    mid('4 laps', J.four, J.kinds + .8, 58, 'w'); mid('2 kinds of wheels', J.kinds + .8, J.a2 - .1, 44, 'w'); 
    mid('80 minutes', J.n80, J.ev - .2); mid('3 stops', J.three, J.e8 - .1, 48); mid('8 driving + 15 stopped', J.e8, J.e23 - .05, 40); mid('23 minutes', J.e23, J.often - .1);
    mid('but not too often', J.often, J.fr - .2, 44, 'w'); mid('one more lap: +4', J.f4, J.cost - .05, 44, 'w'); mid('stopping: 5', J.f5, J.so - .05, 50); mid('4 < 5: keep going', J.so, J.third - .1, 44);
    mid('third lap: 18', J.t18, J.before - .1, 50); mid('stop before it', J.before, J.r2 - .65, 50); mid('21 minutes', J.r21, J.slow - .3, 58); mid('B: slower every lap', J.slow, J.ans - .1, 40, 'w'); mid('21 minutes', J.ans, J.quip, 62);
    // ---- the quip: a horse on its knees, one spare wheel
    const q = during(t, J.quip - .2, 1e9, .3); if (q > 0) { const bq = brush(k, 0); const hx = 6.45, hy = -2.1, S_ = 1.25, Q = (px, py) => [hx + px * S_, hy + py * S_], Fl = pts => bq.fill(pts.map(p => Q(p[0], p[1])), BK, q, CR, 4), Ln = (pts, c, w) => bq.line(pts.map(p => Q(p[0], p[1])), c, w, q);
      Ln([[-.28, .34], [-.05, .08], [.22, .07]], BK, 22); Ln([[.3, .34], [.55, .09], [.34, .05]], BK, 22); Fl(N(20, i => [.0 + .46 * cos(TAU * i / 20), .38 + .24 * sin(TAU * i / 20)])); Ln([[-.42, .5], [-.62, .34], [-.6, .08]], BK, 18);
      const droop = .02 * sin(t * 3); Fl([[.2, .5], [.45, .86 + droop], [.62, .8 + droop], [.44, .34]]); Fl([[.43, .9 + droop], [.64, .92 + droop], [.88, .6 + droop], [.74, .5 + droop], [.55, .74 + droop]]); Fl([[.49, .9 + droop], [.5, 1.06 + droop], [.6, .91 + droop]]); Ln([[.22, .6], [.38, .84 + droop], [.5, .93 + droop]], RED, 12); Ln([[.62, .8 + droop], [.7, .77 + droop]], CR, 6);
      const by = [8.62, -1.75]; wheel(bq, by[0], by[1], .33, 4, .3, '#d9b26a', q);
    }
  },
});

// ------------------------------------------------------------------ 59 · ten people round a table seen from above, arms reaching across
const HY = -.05, HR = 1.42, hAng = i => -PI / 2 + i * TAU / 10, seat = (i, r = HR) => [r * cos(hAng(i)), HY + r * sin(hAng(i))];
// one person from above: shoulders, then the head
const diner = (b, x, y, dir, sc = 1, a = 1, hot) => { const c = cos(dir), s_ = sin(dir), P = (f, side) => [x + (f * c - side * s_) * sc, y + (f * s_ + side * c) * sc]; b.fill(N(20, i => P(.11 * cos(TAU * i / 20), .25 * sin(TAU * i / 20))), hot ? RED : BK, a, CR, 4); const h = P(.02, 0); b.dot(h[0], h[1], .125 * sc, CR, a, BK, 4); const q = P(-.01, 0); b.dot(q[0], q[1], .09 * sc, '#5a3a24', a, BK, 2); };
const arm = (b, A, B_, a = 1, c = CR, q = 1, w = 1) => { if (a <= 0 || q <= 0) return; const e = eo(cl(q)), m = [lerp(A[0], B_[0], .5), lerp(A[1], B_[1], .5)], p = [lerp(A[0], m[0], e), lerp(A[1], m[1], e)], r = [lerp(B_[0], m[0], e), lerp(B_[1], m[1], e)]; for (const [u, v] of [[A, p], [B_, r]]) { b.line([u, v], BK, 26 * w, a); b.line([u, v], c, 15 * w, a); } if (q >= 1) b.dot(m[0], m[1], .075 * w, c, a, BK, 4); };
const mini = (b, x, y, n, pairs, a = 1, r = .34, hot = -1) => { if (a <= .01) return; b.dot(x, y, r, BK, a, CR, 4); const P = i => [x + r * cos(-PI / 2 + i * TAU / n), y + r * sin(-PI / 2 + i * TAU / n)]; for (const [i, j] of pairs) b.line([P(i), P(j)], CR, 9, a); for (let i = 0; i < n; i++) { const p = P(i); b.dot(p[0], p[1], r * .2, i === hot ? RED : CR, a, BK, 3); } };
F.QQ59 = lesson({
  ...base, n: 15, ask: 4, feats: ['Quant puzzles', 'Probability', 'Interview questions'], music: 'lofi*.45',
  facts: [['2@10', 'people', '10', 'r'], ['2@cross', 'handshakes', 'never cross', 'r'], ['3@1', 'hands free', '1 each']],
  work: [['7@4', '1, 2, 3 people: {r|1, 2, 4}'], ['8@same', 'no shake: a table 1 smaller'], ['10@multiply', 'shake: {r|left × right}'], ['11@add', 'add up every partner']], answer: ['13@2,188', '2,188 ways'],
  cast: { l: ['s2 h:bun/brown t:dress/white l:white f:brown lash nomark', 7, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 14: 'l:cringe+wave+look>cam', 15: 'l:flat+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, CL, 0, -2.5, 0), B(20, 7, .1, '#958a80', 3, -2.4, -1.2));
    sign_(s, 'NOMURA', 'Hands across the table #59', .1);
    const J = s.J = {
      come: w(2, '10', -.3), shake: w(2, 'shake'), no: w(2, 'no'), cross: w(2, 'cross'), one: w(3, '1'), some: w(3, 'some'), q: w(4, null), qe: w(5, null),
      small: w(6, 'small', -.2), p1: w(6, '1'), way1: w(6, '1#2'), p2: w(6, '2'), sh: w(6, 'shake'), dont: w(6, "don't"), two: w(6, '2#2'),
      p3: w(7, '3'), nob: w(7, 'nobody'), pairs: w(7, '1'), four: w(7, '4'),
      pick: w(8, 'pick', -.2), just: w(8, 'just'), ifd: w(8, "don't"), forget: w(8, 'forget'), same: w(8, 'same'), smaller: w(8, 'smaller'),
      ifdo: w(9, 'If'), hand: w(9, 'hand'), cuts: w(9, 'cuts'), reach: w(9, 'reach'),
      split: w(10, '2', -.2), known: w(10, 'already'), mult: w(10, 'multiply'), add: w(11, 'add'), diff: w(11, 'different'), pk: w(11, 'picked'),
      row: w(12, null, -.15), seq: [w(12, '1'), w(12, '2'), w(12, '4'), w(12, '9'), w(12, '21'), w(12, '51'), w(12, '127'), w(12, '323'), w(12, '835')], next: w(12, 'next'),
      ans: w(13, '2,188'), quip: w(14, null, -.55),
    };
    // the table itself, the stools, and a smaller one for each of the ten places
    const tbl = G(C(1.18, 1.18, .12, BK, 0, 0, 0, 56).rx(PI / 2).at(0, 0, -.3), T(1.18, .035, CM, 0, 0, -.17, 64), T(1.02, .012, CM, 0, 0, -.165, 64), ...N(10, i => C(.2, .2, .1, CM, seat(i)[0], seat(i)[1] - HY, -.35, 20).rx(PI / 2))); tbl.position.y = HY; s.add(tbl); s.tbl = tbl;
    // the quip: her own table, a bowl of water, off to the right
    stand(s, 'l', 7.25, -2.25, .1);
    s.add(column(5.6, -.8, -2.3, 3.8), column(8.9, -.8, -2.3, 3.8), B(6, .2, 2, LT, 7.2, -2.45, 0), C(.5, .36, .28, BK, 6.3, -1.45, .2, 28), T(.5, .035, CM, 6.3, -1.17, .2, 36).rx(PI / 2), C(.1, .22, .75, BK, 6.3, -2.2, .2, 16));
    s.sfx.push({ n: 'swish', t: J.come, g: .3 }, { n: 'wrong', t: J.cross, g: .35 }, ...[J.way1, J.two, J.four].map(t => ({ n: 'coin', t, g: .3 })), { n: 'slide', t: J.forget, g: .4 }, { n: 'wrong', t: J.reach + .2, g: .3 }, { n: 'slide', t: J.split, g: .4 }, ...N(9, i => ({ n: 'tick', t: lerp(J.add, J.pk, i / 8), g: .3 })), ...J.seq.map(t => ({ n: 'pop', t, g: .28 })), { n: 'splash', t: J.quip + .7, g: .35 });
    orbit(s, [[{ t: 0 }, START, 0], [{ t: 1.0 }, cam(0, 0, 200), 1.8], [{ t: J.quip }, cam(6.85, -.85, 350, 4), 1.1]], .1);
    // out of sight when the little tables have the stage (moved, not hidden: a hidden group does not always redraw)
    s.parted = t => eio((t - J.split) / .7) * (1 - eio((t - J.add + .3) / .5)); s.big = t => t < J.small || (t >= J.pick && t < J.row);
    return t => { tbl.position.y = (s.big(t) && s.parted(t) < .12) || t >= J.quip + .35 ? HY : -60; };
  },
  draw(k) {
    const { t, s } = k, J = s.J, b = brush(k), on = cl((t - 1.7) / .35) * (1 - cl((t - J.quip - .4) / .5));
    // when the big table is on stage
    const big = s.big(t), parted = s.parted(t);
    // ---- ten people round it
    const away = eio((t - J.forget + .1) / .6) * (1 - eio((t - J.ifdo + .3) / .5));
    if (big) {
      for (let i = 0; i < 10; i++) {
        let [x, y] = seat(i), a = on * during(t, J.come + i * .08), hot = false, sc = 1.1;
        if (away > 0 && i) { const an = -PI / 2 + TAU * ((i - 1) + .5) / 9; x = lerp(x, HR * cos(an), away); y = lerp(y, HY + HR * sin(an), away); }
        if (t >= J.pick && i === 0) { hot = true; if (away > 0) a *= 1 - .8 * away; }
        if (t >= J.just - .1 && t < J.ifd && i) a *= .3;
        let dir = Math.atan2(HY - y, -x);
        if (parted > 0) { const left = i >= 5, right = i >= 1 && i <= 3; if (left || right) { const n = left ? 5 : 3, j = left ? i - 5 : i - 1, c = left ? -1.25 : 1.35, r = left ? .78 : .55, an = -PI / 2 + TAU * j / n; x = lerp(x, c + r * cos(an), parted); y = lerp(y, HY + r * sin(an), parted); dir = Math.atan2(HY - y, lerp(0, c, parted) - x); sc = lerp(1.1, .95, parted); } else a *= 1 - parted; }
        if (parted > .5 && (i === 0 || i === 4)) continue;
        diner(b, x, y, dir, sc, a, hot);
      }
    }
    const A = i => seat(i, HR - .15);
    // ---- facts: a few arms, then two that cross
    if (t < J.small) {
      const qa = during(t, J.q - .1, 1e9);
      if (qa <= 0) {
        const cr = during(t, J.no, J.one - .3);
        arm(b, A(1), A(9), on, CR, (t - J.shake) / .4); arm(b, A(3), A(7), on * (t >= J.one - .2 ? 1 : 1), CR, (t - J.shake - .2) / .4);
        if (cr > 0) { arm(b, A(5), A(0), cr, RED, (t - J.no) / .5, .8); if (t >= J.cross - .05) { const p = [0, lerp(A(3)[1], A(7)[1], .5)]; b.ring(p[0], p[1], .2, cr); b.cross(p[0], p[1], .15, J.cross, J.one - .3, 16); } }
        for (const i of [1, 9, 3, 7]) b.tag('1 hand', seat(i, HR + .42)[0] * 1.0, seat(i, HR + .1)[1] + (i === 1 || i === 9 ? -.05 : .05), J.one, J.some - .1, { z: 34 });
        for (const i of [0, 2, 4, 5, 6, 8]) b.ring(seat(i)[0], seat(i)[1], .28, during(t, J.some, J.q - .2), RED, 6);
        b.tag('no handshake is fine too', 0, HY, J.some, J.q - .2, { z: 34 });
      } else {
        // the question: one way after another
        const W_ = [[[1, 9], [3, 7]], [[0, 5], [1, 4], [6, 9], [7, 8]], [[0, 1], [2, 9], [3, 6]], [[2, 3], [4, 9], [5, 8], [6, 7]], []], n = Math.max(0, Math.floor((t - J.q) / .75)) % 5;
        for (const [i, j] of W_[n]) arm(b, A(i), A(j), on, CR, (t - J.q - Math.floor((t - J.q) / .75) * .75) / .25);
        b.tag('?', 0, HY + .0, J.q, J.small - .2, { c: 'r', z: 110 });
      }
    }
    // ---- start small: 1, 2, 3 people
    if (t >= J.small && t < J.pick) {
      const e = on * (1 - cl((t - J.pick + .3) / .3)), lab = (str, y, a0) => b.tag(str, -2.03, y, a0, J.pick - .3, { z: 36 }), cnt = (str, y, a0) => b.tag(str, 2.15, y, a0, J.pick - .3, { c: 'r', z: 42 });
      const d = y => t >= J.p3 - .2 && y > -.5 ? .35 : t >= J.p2 - .2 && y > .6 ? .35 : 1;
      lab('1 person', 1.1, J.p1); mini(b, -.1, 1.1, 1, [], e * during(t, J.p1) * d(1.1)); cnt('1 way', 1.1, J.way1);
      lab('2 people', .1, J.p2); mini(b, -.55, .1, 2, [[0, 1]], e * during(t, J.sh) * d(.1)); mini(b, .35, .1, 2, [], e * during(t, J.dont) * d(.1)); cnt('2 ways', .1, J.two);
      lab('3 people', -.95, J.p3); mini(b, -1.15, -.95, 3, [], e * during(t, J.nob)); [[0, 1], [1, 2], [2, 0]].forEach((p, i) => mini(b, -.3 + i * .85, -.95, 3, [p], e * during(t, J.pairs + i * .25))); cnt('4 ways', -.95, J.four);
    }
    // ---- pick one person
    b.tag('pick 1', .95, HY - HR - .02, J.pick + .3, J.just + .8, { c: 'r', z: 40 });
    b.tag("they don't shake", 0, HY + .25, J.ifd, J.ifdo - .1, { z: 40 }); b.tag('9 people left', 0, HY - .25, J.same, J.ifdo - .1, { c: 'r', z: 46 });
    // ---- they do
    if (t >= J.ifdo && t < J.add - .3) {
      const q = (t - J.hand + .2) / .5, half = during(t, J.cuts, J.split, .3);
      if (half > 0) { const arc = (from, to) => N(17, i => { const an = lerp(hAng(from), hAng(to), i / 16); return [1.1 * cos(an), HY + 1.1 * sin(an)]; }); b.fill(arc(0, 4), '#d98b45', half * .55); b.fill(arc(4, 10), CR, half * .3); }
      arm(b, A(0), A(4), on * (1 - parted), RED, q);
      if (t >= J.reach - .1 && t < J.split - .2) { const e = during(t, J.reach - .1, J.split - .3); arm(b, A(2), A(7), e * .95, CR, (t - J.reach + .1) / .4, .8); const u = [lerp(A(0)[0], A(4)[0], .5), lerp(A(0)[1], A(4)[1], .5)]; if (t > J.reach + .25) { b.ring(u[0] - .05, u[1] + .03, .22, e); b.cross(u[0] - .05, u[1] + .03, .16, J.reach + .25, J.split - .3, 16); } }
    }
    if (parted > .6) {
      b.text('3 people', 1.35, HY + .02, .17, BK, parted * on); b.text('5 people', -1.25, HY + .02, .2, BK, parted * on);
      b.tag('4 ways', 1.35, HY - .98, J.known, J.add - .3, { c: 'r', z: 44 }); b.tag('21 ways', -1.25, HY - 1.2, J.known, J.add - .3, { c: 'r', z: 44 });
      b.tag('×', .25, HY, J.mult, J.add - .3, { c: 'r', z: 90 }); b.tag('4 × 21', 0, 1.3, J.mult + .4, J.add - .3, { c: 'r', z: 62 });
    }
    // ---- every partner in turn, and what each one adds
    if (t >= J.add - .2 && t < J.row) {
      const step = (J.pk - J.add) / 9, j = Math.max(1, Math.min(9, 1 + Math.floor((t - J.add) / step)));
      arm(b, A(0), A(j), on, RED, t < J.add ? 0 : 1);
      const T_ = [1, 1, 2, 4, 9, 21, 51, 127, 323];
      for (let p = 1; p <= j; p++) { if (t < J.add) break; const [x, y] = seat(p, HR + .46), l = T_[p - 1], r = T_[9 - p]; b.tag(`${l}×${r}`, p === 5 ? .66 : x * 1.12, p === 5 ? 1.44 : y, J.add + (p - 1) * step, J.row - .2, { c: p === j ? 'r' : 'w', z: 34 }); }
      b.tag('add them all', 0, HY + .5, J.diff, J.row - .2, { z: 40 });
    }
    // ---- the row of answers
    if (t >= J.row && t < J.quip + .6) {
      const V = ['1', '2', '4', '9', '21', '51', '127', '323', '835', '2,188'], e = on;
      b.tag('ways, for 1 to 10 people', 0, 1.3, J.row + .2, J.quip, { z: 40 });
      V.forEach((v, i) => { const x = (i % 5 - 2) * .98, y = i < 5 ? .5 : -.8, at = i < 9 ? J.seq[i] : J.next, dim = t >= J.ans && i < 9 ? .3 : 1, a = e * during(t, at - .05) * dim; if (a <= 0) return; mini(b, x, y, i + 1, [], a, .31); b.text(i + 1, x, y, .24, CR, a); if (i < 9) b.tag(v, x, y - .55, at, J.quip, { c: t < J.ans && t >= at && t < (J.seq[i + 1] || J.next) ? 'r' : 'w', z: 44 }); });
      if (t >= J.next && t < J.ans) { const q = 1 + .08 * sin(t * 8); b.ring(1.96, -.8, .42 * q, on); b.tag('?', 1.96, -1.35, J.next, J.ans, { c: 'r', z: 60 }); }
      b.tag('2,188', 1.95, -1.4, J.ans, J.quip, { c: 'r', z: 60 });
    }
    // ---- the quip: water flies off her hands
    if (t >= J.quip) { const bq = brush(k, .5); const p = s.P.l; const V3 = p.root.position.constructor; const hands = p.arms.map(a => { const v = new V3(); a.grip.getWorldPosition(v); return v; }); hands.forEach((h, n) => { if (h.y < -1.2) return; const H = k.P([h.x, h.y, h.z]); for (let i = 0; i < 9; i++) { const q = ((t * 1.7 + i / 9 + n * .37) % 1), an = -PI * .1 + PI * 1.2 * ((i * 4) % 9) / 9, r = 25 + 130 * q, x = H[0] + r * cos(an), y = H[1] - r * sin(an) + 150 * q * q; const g = k.g; g.save(); g.globalAlpha = 1 - q * q; g.beginPath(); g.moveTo(x, y - 24); g.quadraticCurveTo(x + 15, y, x, y + 10); g.quadraticCurveTo(x - 15, y, x, y - 24); g.fillStyle = '#3d8fe0'; g.fill(); g.lineWidth = 3.5; g.strokeStyle = '#ffffff'; g.stroke(); g.restore(); } });
      for (let i = 0; i < 3; i++) bq.line(N(13, j => [6.3 - .4 + j * .067, -1.17 + .015 * sin(j * 1.4 + t * 5 + i) - i * .0]), '#3d8fe0', 14 - i * 4, i ? 0 : 1); }
  },
});

// ------------------------------------------------------------------ 345 · six temples in a ring. A count on each, built up step by step
const PS = [[0, -1.02], [1.72, -.53], [1.72, .6], [0, 1.02], [-1.72, .6], [-1.72, -.53]];
const HIST = (() => { let c = [1, 0, 0, 0, 0, 0]; const h = [c]; for (let n = 0; n < 7; n++) { c = c.map((_, i) => c[(i + 5) % 6] + c[(i + 1) % 6]); h.push(c); } return h; })();
const temple = () => G(B(.94, .07, .4, BK, 0, 0, 0), B(.86, .06, .36, CM, 0, .07, 0), ...[-3, -1, 1, 3].map(i => C(.042, .05, .3, CM, i * .11, .13, .06, 12)), B(.72, .3, .1, BK, 0, .13, -.1), B(.88, .07, .38, BK, 0, .43, 0), poly([[-.47, 0], [.47, 0], [0, .24]], .34, CM, 0, .5, 0), poly([[-.31, .04], [.31, .04], [0, .18]], .36, BK, 0, .5, 0));
F.QQ345 = lesson({
  ...base, cy: [800, 890, 668], n: 14, ask: 3, feats: ['Probability', 'Quant puzzles', 'Mental maths'], music: 'quirky*.4',
  facts: [['2@6', 'temples', '6'], ['2@7', 'steps', '7', 'r'], ['3@opposite', 'finish', 'opposite', 'r']],
  work: [['7@adds', 'each step: {r|add the 2 next door}'], ['9@empty', 'half are always {r|empty}'], ['10@21', 'step 6: {r|21} on each side of it'], ['11@21', 'step 7: 21 + 21']], answer: ['12@42', '42 ways'],
  cast: { o: ['s2 h:pigtails/black t:dress/white l:white f:brown lash nomark', 7, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 13: 'o:sad+headhold+look>cam', 14: 'o:tired+headhold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, CL, 0, -2.5, 0), B(20, 7, .1, '#958a80', 3, -2.4, -1.2));
    sign_(s, 'FLOW TRADERS', 'Seven steps round the ring #345', .09);
    s.add(T(1, .035, LT, 0, 0, -.35, 96).sc(1.95, 1.13, 1), ...PS.map(([x, y]) => G(temple()).at(x, y - .04, -.05)));
    const J = s.J = {
      six: w(2, '6', -.2), start: w(2, 'start'), seven: w(2, '7'), every: w(2, 'Every'), door: w(2, 'next'), either: w(2, 'either'),
      ways: w(3, 'ways'), opp: w(3, 'opposite'), write: w(5, 'write'), n128: w(5, '128'), count: w(5, 'count'),
      put: w(6, '1'), one: w(6, '1#2'), take: w(6, 'take'), lr: w(6, 'left'), both: w(6, 'both'), g1: w(6, '1#3'),
      nx: w(7, 'next'), adds: w(7, 'adds'), now: w(7, 'now'), back: w(7, '2#2'), each: w(7, '1'),
      again: w(8, 'again'), three: w(8, '3'), oppo: w(8, 'opposite'), plus: w(8, 'plus'), two: w(8, '2'),
      half: w(9, 'half'), empty: w(9, 'empty'), odd: w(9, 'odd'), odd2: w(9, 'odd#2'),
      keep: w(10, 'Keep'), a5: w(10, '5'), ten: w(10, '10'), a6: w(10, '6'), mt: w(10, 'empty'), nb: w(10, 'neighbours'), tw: w(10, '21'),
      s7: w(11, 'seventh'), p21: w(11, '21'), q21: w(11, '21#2'), ans: w(12, '42'), quip: w(13, null, -.55),
    };
    // when each step's numbers go up
    s.stepAt = [J.put, J.take + .2, J.adds, J.again, J.keep, J.a5, J.a6, J.p21];
    // her walk in the facts: seven steps, either way
    s.walk = [0, 1, 2, 1, 2, 3, 4, 3]; s.wk = N(8, i => i ? lerp(J.seven, J.ways - .5, (i - 1) / 7) : J.start);
    const spin = t => 5.6 * (t - J.quip);
    stand(s, 'o', 7.0, -2.15, .1, t => t < J.quip ? 0 : t < J.quip + 1.3 ? spin(t) * (1 - eio((t - J.quip - .9) / .4)) + TAU * Math.round(spin(J.quip + 1.3) / TAU) * eio((t - J.quip - .9) / .4) : .12 * sin(t * 4));
    s.add(column(5.6, -.8, -2.3, 3.8), column(8.4, -.8, -2.3, 3.8), B(5, .2, 2, LT, 7, -2.35, 0), T(.65, .02, BK, 7, -2.13, .1, 40).rx(PI / 2));
    s.sfx.push({ n: 'swish', t: J.six, g: .3 }, ...s.wk.slice(1).map(t => ({ n: 'tick', t, g: .3 })), ...s.stepAt.map(t => ({ n: 'coin', t, g: .25 })), { n: 'slide', t: J.write, g: .3 }, { n: 'ding', t: J.ans, g: .4 }, { n: 'swoop', t: J.quip + .2, g: .35 });
    orbit(s, [[{ t: 0 }, START, 0], [{ t: 1.0 }, cam(0, -.02, 189), 1.8], [{ t: J.quip }, cam(7, -.9, 350, 4), 1.1]], .1);
  },
  draw(k) {
    const { t, s } = k, J = s.J, b = brush(k, .2), on = cl((t - 1.7) / .35) * (1 - cl((t - J.quip - .4) / .5));
    let step = -1; s.stepAt.forEach((at, i) => { if (t >= at - .05) step = i; });
    const now = step >= 0 ? HIST[step] : null;
    // which temples the voice is on
    let hot = null;
    if (t >= J.put - .1 && t < J.take - .1) hot = [0]; else if (t >= J.take && t < J.nx - .2) hot = [1, 5];
    else if (t >= J.now - .1 && t < J.each - .1) hot = [0]; else if (t >= J.each - .1 && t < J.again - .2) hot = [2, 4];
    else if (t >= J.three - .3 && t < J.oppo - .1) hot = [1]; else if (t >= J.oppo - .1 && t < J.half - .2) hot = [3];
    else if (t >= J.ten - .4 && t < J.a6 - .1) hot = [3]; else if (t >= J.mt - .2 && t < J.nb - .1) hot = [3]; else if (t >= J.nb - .1 && t < J.s7 - .1) hot = [2, 4]; else if (t >= J.s7 - .1 && t < J.quip) hot = t < J.ans ? [2, 3, 4] : [3];
    // the temples are shaded first, so no shade ever lands on a number
    PS.forEach(([x, y], i) => {
      const empty = now && !now[i];
      // dark when empty
      if (empty) b.fill([[x - .5, y - .06], [x + .5, y - .06], [x + .5, y + .5], [x, y + .74], [x - .5, y + .5]], BK, on * .78);
      const dim = hot && !hot.includes(i) && !empty ? .55 : 0; if (dim) b.fill([[x - .5, y - .06], [x + .5, y - .06], [x + .5, y + .5], [x, y + .74], [x - .5, y + .5]], '#7a3a18', on * dim);
    });
    PS.forEach(([x, y], i) => {
      const n = now ? now[i] : 0, empty = now && !n;
      if (now) { const at = s.stepAt[step], fresh = cl((t - at) / .3), lit = hot && hot.includes(i); const py = y - .26; b.box(x, py, .6, .38 * (n ? .5 + .5 * fresh : 1), n ? lit ? RED : CR : '#3a2a20', on * (empty ? .8 : hot && !lit ? .6 : 1), BK); b.text(n, x, py, .31, n ? lit ? CR : BK : '#9a8a78', on * (hot && !lit ? .6 : 1)); }
    });
    // start and opposite
    b.tag('start', -.95, PS[0][1] - .28, J.start, J.write - .2, { z: 40 }); b.tag('start', -.95, PS[0][1] - .28, J.put, J.nx - .2, { z: 40 });
    const oa = during(t, J.opp, J.put - .2); b.ring(0, PS[3][1] + .28, .62, oa); b.tag('opposite', 1.02, PS[3][1] + .42, J.opp, J.put - .2, { c: 'r', z: 42 });
    b.tag('opposite', 1.02, PS[3][1] + .3, J.oppo, J.half - .2, { c: 'r', z: 40 }); b.tag('opposite', 1.02, PS[3][1] + .3, J.ten - .3, J.a6 + .5, { c: 'r', z: 40 });
    // ---- the walker in the facts
    const figure = (x, y, a) => { b.fill([[x - .13, y], [x + .13, y], [x + .05, y + .26], [x - .05, y + .26]], RED, a, CR, 4); b.dot(x, y + .34, .09, BK, a, CR, 4); };
    const near = (i, f = .62) => [PS[i][0] * f, PS[i][1] * f + .05];
    if (t >= J.start - .1 && t < J.write - .2) {
      let n = 0; s.wk.forEach((at, i) => { if (i && t >= at - .05) n = i; });
      const q = n ? eio((t - s.wk[n] + .05) / .28) : 1, A = near(s.walk[Math.max(0, n - 1)]), B_ = near(s.walk[n]), e = t >= J.ways - .1 ? eio((t - J.ways) / .5) : 0, home = near(0);
      figure(lerp(lerp(A[0], B_[0], q), home[0], e), lerp(lerp(A[1], B_[1], q), home[1], e) + .22 * sin(PI * cl(q)) * (1 - e), on * during(t, J.start - .1, J.write - .2));
      if (t >= J.seven && t < J.ways - .2) b.tag(`step ${n} of 7`, 0, .05, J.seven, J.ways - .2, { z: 46 });
      b.arrow(.2, -.62, .95, -.42, J.either - .5, J.either + .9); b.arrow(-.2, -.62, -.95, -.42, J.either - .5, J.either + .9);
    }
    b.tag('how many ways?', 0, .05, J.ways, J.write - .2, { c: 'r', z: 44 });
    // ---- far too many walks to write out
    if (t >= J.write && t < J.put - .2) { const e = during(t, J.write, J.count); for (let n = 0; n < 22; n++) { let p = 0; const pts = [near(0)]; for (let i = 0; i < 7; i++) { p = (p + (((n * 37 + 11) >> (i % 5)) + i * n & 1 ? 1 : 5)) % 6; pts.push(near(p, .5 + .012 * n)); } const q = cl((t - J.write - n * .08) / .5); if (q > 0) b.line(pts.slice(0, 1 + Math.ceil(7 * q)), n % 2 ? CR : BK, 5, e * .9); }
      b.tag('128 walks', 0, .05, J.n128, J.count, { c: 'r', z: 60 }); b.tag("just count", 0, .05, J.count, J.put - .2, { z: 54 }); }
    // ---- adding: arrows from the two next door
    const feed = (to, a0, a1) => { for (const d of [1, 5]) { const f = (to + d) % 6, A = near(f, .78), B_ = near(to, .78); b.arrow(lerp(A[0], B_[0], .12), lerp(A[1], B_[1], .12), lerp(A[0], B_[0], .82), lerp(A[1], B_[1], .82), a0, a1); } };
    b.arrow(...near(0, .75).map((v, i) => i ? v + .0 : v + .25), near(1, .75)[0] - .1, near(1, .75)[1] - .05, J.lr, J.nx - .2); b.arrow(-.25, near(0, .75)[1], near(5, .75)[0] + .1, near(5, .75)[1] - .05, J.lr, J.nx - .2);
    feed(0, J.adds, J.again - .2); feed(2, J.each, J.again - .2);
    b.tag('2 = 1 + 1', 0, -.18, J.back, J.each, { c: 'r', z: 44 });
    feed(1, J.three - .2, J.oppo - .15); b.tag('3 = 2 + 1', 0, -.18, J.three, J.oppo - .15, { c: 'r', z: 46 });
    feed(3, J.plus - .2, J.half - .2); b.tag('1 + 1 = 2', 0, -.18, J.plus, J.half - .2, { c: 'r', z: 46 });
    // ---- odd steps, odd distances
    if (t >= J.half && t < J.keep - .1) { b.tag('odd steps, odd distance', 0, -.2, J.odd, J.keep - .2, { c: 'r', z: 32 }); b.tag('1 away', .9, -.62, J.odd2, J.keep - .2, { c: 'r', z: 34 }); b.tag('1 away', -.9, -.62, J.odd2, J.keep - .2, { c: 'r', z: 34 }); b.tag('3 away', .92, .86, J.odd2 + .3, J.keep - .2, { c: 'r', z: 34 }); }
    // ---- the step we're on
    if (step >= 1) b.tag(`step ${step}`, 0, .26, J.take, J.quip - .1, { z: 46 });
    feed(3, J.p21 - .1, J.quip);
    b.tag('21 + 21 = 42', 0, -.18, J.q21, J.quip, { c: 'r', z: 52 });
    // ---- the quip: stars round her head
    if (t >= J.quip + .5) { const bq = brush(k, .4); for (let i = 0; i < 5; i++) { const an = t * 4 + TAU * i / 5, x = 7 + .62 * cos(an), y = -.02 + .16 * sin(an); bq.fill(N(10, j => { const r = j % 2 ? .045 : .11, q = TAU * j / 10 + t; return [x + r * sin(q), y + r * cos(q)]; }), '#ffd84a', 1, BK, 4); } }
  },
});

// ------------------------------------------------------------------ 195 · a Greek ship seen from the front, level or not like a pair of scales
const KG = [28, 37, 40, 42, 70, 87, 89], DY = -.82, CW = .62, CH = .46, shelf = i => [(i - 3) * .68, 1.04], slot = (side, i) => [side * 1.02 + (i % 2 ? .34 : -.34) * 1, DY + CH / 2 + .02 + Math.floor(i / 2) * (CH + .04)];
F.QQ195 = lesson({
  ...base, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Mental maths'], music: 'folk*.45',
  facts: [['2@7', 'crates', '7', 'r'], ['3@level', 'the boat', 'as level as you can', 'r']],
  work: [['6@5', 'heaviest first: {r|5} kg out'], ['7@393', 'all together: {r|393} kg'], ['8@196', 'best hope: {r|196 and 197}'], ['10@70', '89 + 70 + 37 = {r|196}']], answer: ['13@1', '1 kilo'],
  cast: { q: ['s2 h:crop/blond t:tee/white l:navy f:black beard:ginger nomark', 7, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 14: 'q:worry+shrug+look>cam', 15: 'q:flat+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, CL, 0, -2.6, 0), B(20, 7, .1, '#958a80', 3, -2.5, -1.4));
    sign_(s, 'DEUTSCHE BANK', 'Loading the boat #195', .085);
    // the hull: a wide bowl with a painted eye each side, and a short mast
    const hull = G(poly([[-2.3, 0], [2.3, 0], [2.05, -.4], [1.45, -.72], [0, -.88], [-1.45, -.72], [-2.05, -.4]], .5, BK, 0, 0, -.35), B(4.75, .09, .56, CM, 0, -.04, -.35), B(4.2, .04, .02, CM, 0, -.3, -.08), ...[-1, 1].flatMap(q => [C(.15, .15, .03, CM, q * 1.55, -.34, -.09, 24).rx(PI / 2), C(.065, .065, .03, BK, q * 1.55, -.34, -.06, 16).rx(PI / 2), poly([[0, 0], [q * .42, .5], [q * .5, .42], [q * .2, -.05]], .3, BK, q * 2.2, -.02, -.35)]), B(.09, .9, .09, BK, 0, 0, -.45)); hull.position.y = DY; s.add(hull); s.hull = hull;
    // the shelf the crates wait on
    s.add(B(5.0, .07, .3, BK, 0, .71, -.45), B(5.0, .025, .32, CM, 0, .685, -.45), column(-2.75, -.7, -2.4, 3.1), column(2.75, -.7, -2.4, 3.1));
    // the quip: the far end of the same deck, packed solid, and the rower on the last few inches
    stand(s, 'q', 8.0, -1.72, -.1);
    s.add(poly([[-1.7, 0], [1.7, 0], [1.45, -.45], [.8, -.75], [-1.7, -.8]], .7, BK, 7.0, -1.7, -.15), B(3.45, .09, .76, CM, 7.0, -1.74, -.15), rod([8.42, -2.3, .5], [8.62, .15, .3], .035, BK, 8), poly([[-.13, 0], [.13, 0], [.1, .55], [-.1, .55]], .05, BK, 8.42, -2.45, .52));
    const J = s.J = {
      come: w(2, 'loading', -.3), num: w(2, 'numbers'), side: w(3, 'left'), right: w(3, 'right'), level: w(3, 'level'), q: w(4, null),
      most: w(6, 'Most'), heavy: w(6, 'heaviest'), next: w(6, 'next'), here: w(6, 'here'), five: w(6, '5'),
      add: w(7, 'add', -.2), t393: w(7, '393'), oddn: w(7, 'odd'), never: w(7, 'never'),
      best: w(8, 'best'), t196: w(8, '196'), t197: w(8, '197'),
      know: w(9, 'know'), can: w(9, 'Can'), big: w(10, '89'), need: w(10, '107'), c70: w(10, '70'), c37: w(10, '37'), is: w(10, '107#2'),
      three: w(11, '3'), else_: w(11, 'everything'), c28: w(11, '28'), c40: w(11, '40'), c42: w(11, '42'), c87: w(11, '87'), m197: w(11, '197'),
      trick: w(12, 'trick'), perf: w(12, 'perfect'), look: w(12, 'look'), ans: w(13, '1'), quip: w(14, null, -.55),
    };
    // where every crate is going: keys [time, [side, place]] (side 0 = the shelf). Index into KG
    const K_ = s.keys = KG.map((v, i) => [[0, [0, i]]]), go = (i, at, side, pl) => K_[i].push([at, [side, pl]]);
    // one crate tries a side, then the other
    go(2, J.side - .25, -1, 0); go(2, J.right - .2, 1, 0); go(2, J.level + .3, 0, 2);
    // the usual way: always onto the lighter side
    const usual = [[6, -1, 0], [5, 1, 0], [4, 1, 1], [3, -1, 1], [2, -1, 2], [1, 1, 2], [0, -1, 3]], t0 = J.heavy - .2, t1 = J.five - .55;
    usual.forEach(([i, sd, pl], n) => go(i, lerp(t0, t1, n / 6), sd, pl));
    KG.forEach((v, i) => go(i, J.add + i * .04, 0, i));
    go(6, J.big - .2, -1, 0); go(4, J.c70 - .15, -1, 1); go(1, J.c37 - .15, -1, 2);
    [[0, J.c28], [2, J.c40], [3, J.c42], [5, J.c87]].forEach(([i, at], n) => go(i, at - .15, 1, n));
    const where = ([side, pl]) => side ? slot(side, pl) : shelf(pl);
    s.crate = (i, t) => { let v = [...where(K_[i][0][1]), 0], mv = 0; for (const [at, to] of K_[i].slice(1)) { if (t < at) break; const q = cl((t - at) / .45), p = where(to), e = eio(q); v = [lerp(v[0], p[0], e), lerp(v[1], p[1], e) + .3 * sin(PI * q) * (to[0] ? 1 : .4), lerp(v[2], to[0] ? 1 : 0, e)]; mv = q < 1; } return v; };
    s.load = t => { let l = 0, r = 0; K_.forEach((list, i) => { let v = list[0][1], at = 0; for (const [a, to] of list.slice(1)) if (t >= a + .38) v = to; if (v[0] < 0) l += KG[i]; if (v[0] > 0) r += KG[i]; }); return [l, r]; };
    // the heavier side goes down (turning clockwise is right side down)
    s.tilt = t => { let v = 0, prev = 0; const changes = K_.flatMap(l => l.slice(1).map(q => q[0] + .38)).sort((a, b) => a - b); for (const at of changes) { if (t < at) break; const [l, r] = s.load(at + .001), goal = cl((l - r) / 60, -1, 1) * .13; v = lerp(v, goal, eio((Math.min(t, 1e9) - at) / .35)); } return v; };
    s.sfx.push({ n: 'swish', t: J.come, g: .3 }, ...K_.flatMap(l => l.slice(1).filter(q => q[1][0]).map(q => ({ n: 'thud', t: q[0] + .4, g: .3 }))), { n: 'creak', t: J.here, g: .35 }, { n: 'wrong', t: J.five + .1, g: .35 }, { n: 'coin', t: J.t393, g: .35 }, { n: 'ding', t: J.m197, g: .45 }, { n: 'splash', t: J.quip + .3, g: .35 });
    orbit(s, [[{ t: 0 }, START, 0], [{ t: 1.0 }, cam(0, 0, 200), 1.8], [{ t: J.quip }, cam(7.25, -.66, 318, 4), 1.1]], .1);
    return t => { hull.rotation.z = s.tilt(t); };
  },
  draw(k) {
    const { g, t, s } = k, J = s.J, b = brush(k), on = cl((t - 1.7) / .35) * (1 - cl((t - J.quip - .1) / .2));
    const ang = s.tilt(t);
    const turn = ([x, y], f) => { const c = cos(ang * f), sn = sin(ang * f), dy = y - DY; return [x * c - dy * sn, DY + x * sn + dy * c]; };
    const crate = (bb, x, y, v, a, rot, hot) => { const c = cos(rot), sn = sin(rot), P = (px, py) => [x + px * c - py * sn, y + px * sn + py * c], W_ = CW / 2, H_ = CH / 2; bb.fill([P(-W_, -H_), P(W_, -H_), P(W_, H_), P(-W_, H_)], hot ? RED : '#e9b86e', a, BK, 6); for (const q of [-1, 1]) bb.line([P(-W_ + .03, q * (H_ - .075)), P(W_ - .03, q * (H_ - .075))], BK, 4, a); bb.text(v, x, y, .26, hot ? CR : BK, a); };
    // which crates the voice is on
    let hot = [];
    if (t >= J.big - .2 && t < J.else_ - .1) { hot = [6]; if (t >= J.c70 - .15) hot.push(4); if (t >= J.c37 - .15) hot.push(1); }
    if (t >= J.c28 - .15 && t < J.trick - .2) hot = [t >= J.c87 - .15 ? 5 : t >= J.c42 - .15 ? 3 : t >= J.c40 - .15 ? 2 : 0];
    const list = KG.map((v, i) => [i, s.crate(i, t)]);
    for (const [i, [x, y, on_]] of list) {
      const p = turn([x, y], on_), rows = during(t, J.come + i * .12);
      let a = on * rows; if (hot.length && !hot.includes(i) && !on_) a *= t >= J.else_ - .1 ? 1 : .45;
      if (t >= J.side - .3 && t < J.level + .3 && i !== 2) a *= .4;
      crate(b, p[0], p[1], KG[i], a, ang * on_, hot.includes(i));
    }
    b.tag('kg on each', 0, .42, J.num, J.side - .2, { z: 36 });
    b.tag('left or right', 0, .15, J.side, J.level - .1, { z: 46 }); b.tag('level?', 0, .15, J.level, J.q - .1, { c: 'r', z: 54 });
    b.tag('smallest difference?', 0, .15, J.q, J.most - .2, { c: 'r', z: 46 });
    // totals under each load, beside the mast
    const [l, r] = s.load(t), side = (x, str, a0, a1, c = 'w', z = 54) => b.tag(str, x, .42, a0, a1, { c, z });
    b.tag('heaviest first, lighter side', 0, .48, J.most, J.here - .1, { z: 38 });
    if (t >= J.here - .1 && t < J.add) { side(-1.02, '199', J.here, J.add, 'w'); side(1.02, '194', J.here, J.add, 'w'); b.tag('5 kg out', 0, .98, J.five, J.add, { c: 'r', z: 62 }); }
    // add them all up
    if (t >= J.add + .4 && t < J.best - .1) { b.tag('all 7 together', 0, .3, J.add + .5, J.t393 - .05, { z: 46 }); b.tag('393 kg', 0, .3, J.t393, J.oddn - .1, { c: 'r', z: 70 }); b.tag('393 is odd', 0, .3, J.oddn, J.best - .1, { z: 56 }); b.tag('left = right? no', 0, -.2, J.never, J.best - .1, { c: 'r', z: 46 }); }
    if (t >= J.best - .1 && t < J.can - .1) { b.tag('the best you can get', 0, .42, J.best, J.can - .1, { z: 40 }); }
    const ta = during(t, J.t196 - .1, J.c37 + .2); if (t < J.c37 + .5) { b.tag('aim: 196', -1.25, -.02, J.t196, J.c37 + .2, { c: 'r', z: 46 }); b.tag('197', 1.25, -.02, J.t197, J.c37 + .2, { z: 46 }); }
    b.tag('can any make 196?', 0, .42, J.can, J.big - .2, { c: 'r', z: 46 });
    b.tag('needs 107 more', .95, -.36, J.need, J.is, { c: 'r', z: 40 }); b.tag('70 + 37 = 107', .95, -.36, J.is, J.three - .1, { c: 'r', z: 40 });
    if (t >= J.c37 + .3 && t < J.trick) { b.tag('196', -1.02, .42, J.c37 + .3, J.trick, { c: 'r', z: 60 }); b.tick(-1.55, .42, .13, J.is + .3, J.trick); }
    b.tag('197', 1.02, .42, J.m197, J.trick, { c: 'r', z: 60 });
    b.tag('1. work out the perfect answer', 0, .5, J.perf - .2, J.ans - .2, { z: 40 }); b.tag('2. then look for it', 0, .12, J.look, J.ans - .2, { c: 'r', z: 42 });
    b.tag('197 − 196 = 1 kilo', 0, .42, J.ans, J.quip, { c: 'r', z: 56 });
    // ---- the sea, in front of the bottom of the hull
    const sea = (x0, x1, y, a, deep = 1.0) => { const wave = (dy, ph) => N(60, i => { const x = lerp(x0, x1, i / 59); return [x, y + dy + .05 * sin(x * 7 + t * 2.4 + ph)]; }); b.fill([...wave(0, 0), [x1, y - deep], [x0, y - deep]], '#2f7fc4', a); b.line(wave(0, 0), CR, 7, a); b.line(wave(-.2, 1.9), '#8cc4ee', 6, a); };
    if (on > 0) sea(-2.85, 2.85, DY - .66, on, .42);
    // ---- the quip: crates up to his boots
    const q = during(t, J.quip - .2, 1e9, .3); if (q > 0) { const bq = brush(k, .3); [[6.0, 89], [6.66, 70], [7.32, 37]].forEach(([x, v]) => crate(bq, x, -1.39, v, q, 0)); [[6.0, 28], [6.66, 40], [7.32, 42]].forEach(([x, v]) => crate(bq, x, -.9, v, q, 0)); crate(bq, 6.33, -.41, 87, q, 0); sea(5.2, 9.4, -2.2, q, .8); }
  },
});
export default F;
