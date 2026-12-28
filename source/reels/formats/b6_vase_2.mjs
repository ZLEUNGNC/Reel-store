// Greek vase, sixth batch, second file. The set is 3D, the playing pieces are painted on top (sharp, and red is really red)
import { G, B, C, S, T, lathe, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, rod } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.2, 1.2, .4], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {}; const BK = '#17110f', CM = '#fff8e8', CR = '#f8e8c6', RED = '#b02a14', LT = '#d5cdc0', CL = '#86796e';
const base = { skin, mood: 'day', look: LOOK, post: vase(clay), cy: [800, 930, 640], y0: 990 };
const sign_ = (s, firm, title, y = 2.6, z = 2) => intro(s, plate(firm, title, 2.9, 1.7, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 640, fz: .085, lw: .84 }), 0, y, z);
const cam = (x, y, ppu, el = 3) => ({ at: [x, y, 0], el, h: 1920 / ppu });
const START = { at: [0, 2.6, 2], h: 6.04 };
const during = (t, a, b = 1e9, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// a path through keys [time, [..], seconds]
const along = (keys, t) => { let v = keys[0][1], moving = 0; for (const [a, b, d = .6] of keys.slice(1)) { if (t < a) break; const q = cl((t - a) / d); moving = q < 1 ? q : 0; v = v.map((x, i) => lerp(x, b[i], eio(q))); } return { v, moving }; };
// painting tools for one frame: points and sizes are in scene units on the plane z = 0
const brush = k => {
  const { g, t } = k, o = k.P([0, 0, 0]), u = k.P([1, 0, 0])[0] - o[0], P = (x, y) => k.P([x, y, 0]);
  const shade = (a, f) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const path = (pts, close) => { g.beginPath(); pts.forEach((p, i) => { const q = P(p[0], p[1]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); if (close) g.closePath(); };
  const b = { u, P, shade,
    fill(pts, c, a = 1, sc, sw = 5) { shade(a, () => { path(pts, 1); g.fillStyle = c; g.fill(); if (sc) { g.lineJoin = 'round'; g.strokeStyle = sc; g.lineWidth = sw; g.stroke(); } }); },
    line(pts, c, w = 8, a = 1, dash) { shade(a, () => { path(pts); g.lineCap = g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }); },
    dot(x, y, r, c, a = 1, sc, sw = 5) { shade(a, () => { const p = P(x, y); g.beginPath(); g.arc(p[0], p[1], Math.max(.1, r * u), 0, TAU); if (c) { g.fillStyle = c; g.fill(); } if (sc) { g.strokeStyle = sc; g.lineWidth = sw; g.stroke(); } }); },
    ring(x, y, r, q = 1, c = RED, w = 9) { if (q <= .01) return; b.line(N(33, i => [x + r * cos(TAU * i / 32), y + r * sin(TAU * i / 32)]), CR, w + 6, q); b.line(N(33, i => [x + r * cos(TAU * i / 32), y + r * sin(TAU * i / 32)]), c, w, q); },
    num(x, y, r, str, a = 1, fill = CR, c = BK) { shade(a, () => { b.dot(x, y, r, fill, 1, BK, 4); const p = P(x, y); g.font = `${r * u * (String(str).length > 1 ? 1.15 : 1.4)}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(String(str), p[0], p[1] + r * u * .06); }); },
    tag(str, x, y, t0, t1, { c = 'w', z = 50 } = {}) { const a = during(t, t0, t1); if (a > 0) k.tag(str, P(x, y), c, { k: cl((t - t0) / .3), a, z }); },
    cross(x, y, r, t0, t1, w = 16) { const a = during(t, t0, t1, .15); shade(a, () => { const p = P(x, y); k.cross(p[0], p[1], r * u, 'r', cl((t - t0) / .3), w); }); },
    tick(x, y, r, t0, t1) { shade(during(t, t0, t1, .15), () => { const p = P(x, y); k.tick(p[0], p[1], r * u, 'r', 1, 15); }); },
    arrow(x0, y0, x1, y1, t0, t1, c = 'r', w = 10) { const a = during(t, t0, t1); if (a <= 0) return; const p = P(x0, y0), q = P(x1, y1); k.arrow(p[0], p[1], q[0], q[1], c, w, { k: cl((t - t0) / .4), a }); },
  };
  return b;
};
// somebody standing off to the side of the set, for the quip
const stand = (s, id, x, y, z = 0) => { const pose = s.posePeople; s.posePeople = function (t, only) { const p = this.P[id]; p.home.x = x; p.home.y = y; p.home.z = z; return pose.call(this, t, only); }; };
const column = (x, z, y0, h) => G(C(.2, .22, .1, BK, 0, 0, 0, 20), C(.13, .16, h - .2, CM, 0, .1, 0, 20), ...N(5, i => B(.015, h - .24, .015, BK, .14 * sin(-1 + i * .5), .12, .14 * cos(-1 + i * .5))), B(.46, .1, .4, BK, 0, h - .1, 0)).at(x, y0, z);
const amphora = (x, y, z, sc = 1) => G(lathe([[0, 0], [.14, 0], [.1, .08], [.3, .32], [.33, .55], [.22, .78], [.1, .9], [.1, 1.08], [.17, 1.14], [0, 1.14]], BK, 0, 0, 0, 24), T(.31, .016, CM, 0, .46, 0, 32).rx(PI / 2), T(.29, .016, CM, 0, .62, 0, 32).rx(PI / 2), ...[-1, 1].map(q => T(.14, .03, BK, q * .19, .9, 0, 16))).at(x, y, z).sc(sc);

// ------------------------------------------------------------------ 242 · eight painted plates on a shelf, stacked on a table
const SIZES = [5, 2, 8, 3, 7, 1, 6, 4], DIA = SIZES.map(v => .36 + .045 * v), WID = v => .55 + .135 * v;
const QX = (() => { let x = -(DIA.reduce((a, b) => a + b, 0) + .07 * 7) / 2; return DIA.map(d => { const c = x + d / 2; x += d + .07; return c; }); })(), QY = 1.06, TOP = -1.02, SX = [-1.75, 0, 1.75], LV = i => TOP + .16 + i * .3;
// one plate. m = 0: held up, face to us. m = 1: lying flat, seen from the side
const dish = (b, x, y, m, d, w, num, a = 1, blank) => {
  const A = [-150, -120, -90, -60, -30, 0, 45, 75, 105, 135, 180].map(v => v * PI / 180), PR = [[-1, -1], [-.5, -1], [0, -1], [.5, -1], [1, -1], [1, -.35], [.62, 1], [.2, 1], [-.2, 1], [-.62, 1], [-1, -.35]];
  const M = cl(m), ang = M < .02 ? N(32, i => [x + d / 2 * cos(TAU * i / 32), y + d / 2 * sin(TAU * i / 32)]) : A.map((q, i) => [lerp(x + d / 2 * cos(q), x + w / 2 * PR[i][0], M), lerp(y - d / 2 * sin(q), y - .15 * PR[i][1], M)]);
  b.fill(ang, blank ? '#7a4a30' : BK, a, CR, 5);
  if (M < .5) { b.dot(x, y, d / 2 * .82, null, a * (1 - M * 2), CR, 3); b.shade(a * (1 - M * 2), () => N(14, i => b.dot(x + d * .34 * cos(TAU * i / 14), y + d * .34 * sin(TAU * i / 14), .014, CR))); }
  else b.line([[x - w / 2 + .03, y + .075], [x + w / 2 - .03, y + .075]], CR, 3, a * (M * 2 - 1));
  if (num) b.num(x, y - .012 * M, .155, num, a);
};
F.QQ242 = lesson({
  ...base, n: 15, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], music: 'quirky*.45',
  facts: [['2@8', 'plates', '8', 'r'], ['3@bigger', 'only on top of', 'a bigger one'], ['3@new', 'or', 'a new stack']],
  work: [['7@5', 'stack 1: {r|5, 2}', '9@1', '{r|, 1}'], ['7@new', 'stack 2: {r|8}', '8@3', '{r|, 3}'], ['8@third', 'stack 3: {r|7}', '9@6', '{r|, 6}', '9@4', '{r|, 4}'], ['12@never', '2, 3, 6 {r|can never share}']], answer: ['13@3', '3 stacks'],
  cast: { p: ['s3 h:curly/black t:robe/char/white l:white f:brown beard:black nomark', 6.5, -.1, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 14: 'p:flat+rub+look>cam', 15: 'p:sad+rub' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, CL, 0, -2.2, 0), B(20, 6, .1, '#958a80', 3, -2.2, -.9));
    sign_(s, 'MAN GROUP', 'Stacking the plates #242');
    s.add(B(5.3, .08, .34, BK, 0, .58, -.3), B(5.3, .03, .36, CM, 0, .55, -.3), column(-2.82, -.6, -2.1, 4.0), column(2.82, -.6, -2.1, 4.0));
    s.add(B(5.1, .14, .8, BK, 0, TOP - .14, -.2), B(5.1, .04, .82, CM, 0, TOP - .2, -.2), ...[-1, 1].map(q => B(.16, 1.0, .5, BK, q * 2.3, -2.1, -.2)));
    // the wash corner
    s.add(G(C(.62, .4, .3, BK, 0, 0, 0, 28), T(.62, .035, CM, 0, .3, 0, 36).rx(PI / 2), T(.51, .018, CM, 0, .15, 0, 36).rx(PI / 2), C(.2, .3, .9, BK, 0, -.9, 0, 16)).at(6.45, -1.2, .6), ...N(6, i => C(.3 - .01 * (i % 2), .22, .08, i % 2 ? CM : BK, 7.45 + .04 * sin(i * 2), -1.35 + i * .085, .5, 20)), B(1, .8, .6, LT, 7.45, -2.15, .5), amphora(5.45, -2.1, 0, 1.0));
    stand(s, 'p', 6.5, -2.0, -.1);
    const J = s.J = {
      come: w(2, 'come', -.4), size: [w(2, '5'), w(2, '2'), w(2, '8#2'), w(2, '3'), w(2, '7'), w(2, '1'), w(2, '6'), w(2, '4')],
      dA: w(3, 'plate', -.1), top: w(3, 'top'), big: w(3, 'bigger'), nw: w(3, 'new'), q: w(4, 'stacks'),
      small: w(6, 'smallest', -.2), save: w(6, 'save'), real: w(7), quip: w(14, null, -.35),
      a5: w(7, '5'), a2: w(7, '2'), a8: w(7, '8'), no8: w(7, 'won'), new8: w(7, 'new'), a3: w(8, '3'), a7: w(8, '7'), no7: w(8, 'big'), both: w(8, 'both'), third: w(8, 'third'),
      a1: w(9, '1'), a6: w(9, '6'), a4: w(9, '4'), three: w(10, '3'), two: w(10, '2'),
      l2: w(11, '2'), l3: w(11, '3'), l6: w(11, '6'), ord: w(11, 'order'), bigger: w(11, 'bigger'),
      t32: w(12, '3'), never: w(12, 'never'), t6: w(12, '6'), either: w(12, 'either'), each: w(12, 'those'), ans: w(13, 'answer'),
    };
    // ---- where each plate is: [x, y, m]
    const Q = i => [QX[i], QY, 0], keys = SIZES.map((v, i) => [[0, [QX[i] + 6, QY, 0]], [J.come + i * .14, Q(i), .6]]);
    const go = (i, t, p, d = .55) => keys[i].push([t, p, d]);
    const at = (st, lv) => [SX[st], LV(lv), 1];
    go(0, J.a5, at(0, 0)); go(1, J.a2, at(0, 1)); go(2, J.a8, [SX[0], .12, 1], .4); go(2, J.new8, at(1, 0));
    go(3, J.a3, at(1, 1)); go(4, J.a7, [SX[0], .12, 1], .4); go(4, J.both - .2, [SX[1], .12, 1], .4); go(4, J.third, at(2, 0));
    go(5, J.a1, at(0, 2)); go(6, J.a6, at(2, 1)); go(7, J.a4, at(2, 2));
    // 2, 3 and 6 go back to where they came out
    go(1, J.l2, Q(1)); go(3, J.l3, Q(3)); go(6, J.l6, Q(6)); go(5, J.l2 + .3, at(0, 1), .3); go(7, J.l6 + .3, at(2, 1), .3);
    go(3, J.t32 - .1, [QX[1], QY - .42, 0], .5); go(3, J.never + .7, Q(3), .35);
    go(6, J.t6 - .1, [QX[1], QY - .42, 0], .45); go(6, J.either - .1, [QX[3], QY - .42, 0], .4); go(6, J.either + .6, Q(6), .35);
    go(1, J.each + .3, [SX[0], .14, 1]); go(3, J.each + .45, [SX[1], .14, 1]); go(6, J.each + .6, [SX[2], .14, 1]);
    go(5, J.ans, at(0, 2)); go(7, J.ans, at(2, 2)); go(1, J.ans, at(0, 1)); go(3, J.ans, at(1, 1)); go(6, J.ans, at(2, 1));
    s.plateAt = (i, t) => { const o = along(keys[i], t); return { x: o.v[0], y: o.v[1] + .18 * sin(PI * o.moving), m: o.v[2] }; };
    s.sfx.push({ n: 'swish', t: J.come, g: .3 }, ...J.size.map(t => ({ n: 'pop', t, g: .22 })), ...[J.a5, J.a2, J.new8, J.a3, J.third, J.a1, J.a6, J.a4].map(t => ({ n: 'thud', t: t + .5, g: .28 })), ...[J.no8, J.no7, J.both, J.never, J.either].map(t => ({ n: 'wrong', t: t + .1, g: .3 })), { n: 'splash', t: J.quip + .3, g: .35 });
    orbit(s, [[{ t: 0 }, START, 0], [{ t: 1.0 }, cam(0, 0, 200), 1.8], [{ t: J.quip }, cam(6.6, -.75, 390, 8), 1.1]], .1);
  },
  draw(k) {
    const { t, s } = k, J = s.J, b = brush(k), on = cl((t - 1.7) / .35) * (1 - cl((t - J.quip - .4) / .5)), rest = 1 - .7 * during(t, J.l2 - .1, J.ans, .3);
    const chosen = [1, 3, 6];
    SIZES.forEach((v, i) => { const p = s.plateAt(i, t); const demo = 1 - .75 * during(t, J.dA, J.q - .5) - .75 * during(t, J.small, J.real - .15); dish(b, p.x, p.y, p.m, DIA[i], WID(v), t >= J.size[i] ? v : 0, on * demo * (chosen.includes(i) ? 1 : rest)); });
    // came out in this order
    b.tag('first', QX[0] - .02, 1.63, J.size[0], J.small - .3, { z: 40 }); b.arrow(QX[0] + .4, 1.63, QX[0] + 1.5, 1.63, J.size[0] + .2, J.small - .3);
    // the rule, with plain plates
    const demo = (x, y, v, t0, t1) => dish(b, x, y, 1, 0, WID(v), 0, during(t, t0, t1), 1);
    const fall = (x0, y0, x1, y1, t0) => { const q = eio((t - t0) / .5); return [lerp(x0, x1, q), lerp(y0, y1, q) + .2 * sin(PI * q)]; };
    if (t < J.q) { const end = J.q - .5; demo(-1.4, LV(0), 7, J.dA, end); demo(1.4, LV(0), 3, J.dA, end); const p = fall(-1.4, .25, -1.4, LV(1), J.top - .25); demo(p[0], p[1], 3, J.dA, end); b.tick(-1.4, -.35, .2, J.top + .25, end); let r = fall(1.4, .35, 1.4, .02, J.big - .2); if (t > J.nw - .2) r = fall(1.4, .02, 0, LV(0), J.nw - .2); demo(r[0], r[1], 5, J.big - .3, end); b.cross(2.1, .05, .17, J.big + .2, J.nw - .2); b.tag('new stack', 0, -.35, J.nw + .2, end, { c: 'r', z: 46 }); }
    b.tag('how many stacks?', 0, -.3, J.q, J.small - .2, { c: 'r', z: 54 });
    if (t >= J.small && t < J.real) { const end = J.real - .2; demo(-1.3, LV(0), 4, J.small, end); demo(1.3, LV(0), 8, J.small, end); const p = fall(0, .2, -1.3, LV(1), J.small + .7); demo(p[0], p[1], 2, J.small, end); b.tag('smaller top', -1.3, -.3, J.small + 1.0, end, { z: 44 }); b.ring(1.3, LV(0), .95, during(t, J.save, end) * .9); b.tag('big top saved', 1.3, .35, J.save, end, { c: 'r', z: 44 }); }
    // it won't fit
    b.cross(SX[0] + .9, .12, .17, J.no8, J.new8 + .1); b.cross(SX[0] + .9, .12, .17, J.no7, J.both - .2); b.cross(SX[1] + .95, .12, .17, J.both + .2, J.third);
    b.tag('3 stacks', 0, .25, J.three, J.two - .1, { c: 'r', z: 60 }); b.tag('or only 2?', 0, .25, J.two, J.l2 - .1, { c: 'r', z: 60 });
    // 2, 3 and 6
    b.arrow(QX[1], .42, QX[6], .42, J.ord - .4, J.t32 - .2);
    b.tag('2 < 3 < 6', 0, .08, J.bigger, J.t32 - .2, { c: 'r', z: 60 });
    b.cross(QX[1] - .55, QY - .42, .15, J.never, J.never + .7); b.cross(QX[1] - .55, QY - .42, .15, J.t6 + .4, J.either - .1); b.cross(QX[3] + .7, QY - .42, .15, J.either + .35, J.either + .9);
    for (let i = 0; i < 3; i++) b.tag('own stack', SX[i], .55, J.each + .9 + i * .1, J.ans, { c: 'r', z: 40 });
    b.tag('3 stacks', 0, .25, J.ans + .3, J.quip, { c: 'r', z: 64 });
  },
});

// ------------------------------------------------------------------ 72 · fifteen numbered walkers, painted like a frieze
const WEEK = [[[1, 2, 4], [3, 8, 10], [5, 13, 14], [6, 9, 12], [7, 11, 15]], [[2, 3, 5], [4, 9, 11], [6, 8, 14], [7, 10, 13], [1, 12, 15]], [[3, 4, 6], [5, 10, 12], [7, 8, 9], [1, 11, 14], [2, 13, 15]], [[4, 5, 7], [6, 11, 13], [1, 9, 10], [2, 8, 12], [3, 14, 15]], [[1, 5, 6], [7, 12, 14], [2, 10, 11], [3, 9, 13], [4, 8, 15]], [[2, 6, 7], [1, 8, 13], [3, 11, 12], [4, 10, 14], [5, 9, 15]], [[1, 3, 7], [2, 9, 14], [4, 12, 13], [5, 8, 11], [6, 10, 15]]];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], PLACE = [[-1.55, .7], [1.55, .7], [-1.55, -.37], [1.55, -.37], [0, -1.44]];
const PAIRS = WEEK.map(d => d.find(r => r.includes(1)).filter(v => v !== 1));
const rowsOf = day => { const at = {}; day.forEach((r, i) => r.forEach((v, j) => { at[v] = [PLACE[i][0] + (j - 1) * .52, PLACE[i][1], 1]; })); return at; };
const COLX = d => (d - 3) * .72;
const COLS = (() => { const at = { 1: [0, .7, 1.05] }; PAIRS.forEach((p, d) => p.forEach((v, j) => { at[v] = [COLX(d), j ? -1.3 : -.33, .93]; })); return at; })();
const walker = (b, x, y, sc, n, a, step, hot) => {
  const S_ = (px, py) => [x + px * sc, y + py * sc], st = .09 * step;
  b.shade(a, () => {
    for (const q of [-1, 1]) b.line([S_(q * .05, .27), S_(q * .07 + q * st, .02), S_(q * .07 + q * st + .08, .02)], BK, .055 * sc * b.u);
    b.fill([S_(-.13, .6), S_(.13, .6), S_(.2, .22), S_(-.2, .22)], BK, 1, CR, 3); b.dot(x, y + .73 * sc, .105 * sc, BK, 1, CR, 3); b.line([S_(-.11, .8), S_(-.05, .87), S_(.06, .87), S_(.11, .8)], RED, 7); b.dot(x + .045 * sc, y + .745 * sc, .016 * sc, CR);
    b.num(x, y + .41 * sc, .2 * sc, n, 1, hot ? RED : CR, hot ? CR : BK);
  });
};
F.QQ72 = lesson({
  ...base, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], music: 'folk*.45',
  facts: [['2@15', 'walkers', '15', 'r'], ['2@5', 'every day', '5 rows of 3'], ['3@nobody', 'same row', 'never twice', 'r']],
  work: [['7@14', '{r|2} a day, 7 days: {r|14}'], ['8@once', 'all 14, {r|exactly once}'], ['10@Monday', 'a week that {r|works}'], ['12@7', 'only {r|7} ways to do it']], answer: ['13@yes', 'yes, it can be done'],
  cast: { k: ['s3 h:bun/black t:robe/white l:white f:brown lash nomark', 6.5, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 14: 'k:sad+sit+rub+look>cam', 15: 'k:flat+sit+rub' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, CL, 0, -2.3, 0), B(20, 6, .1, '#958a80', 3, -2.3, -.9));
    sign_(s, 'JUMP TRADING', 'Fifteen people seven days #72');
    s.add(column(-2.85, -.6, -2.2, 4.1), column(2.85, -.6, -2.2, 4.1), B(5.2, .06, .3, BK, 0, 1.78, -.6), ...N(17, i => B(.14, .14, .1, BK, -2.4 + i * .3, 1.62, -.6)));
    // a stool and an olive jar for the girl with sore feet
    s.add(G(C(.34, .3, .12, BK, 0, .42, 0, 20), C(.24, .24, .03, CM, 0, .54, 0, 20), ...[-1, 1].flatMap(a => [-1, 1].map(c => rod([a * .28, 0, c * .2], [a * .17, .46, c * .12], .04, BK, 6)))).at(6.48, -1.7, -.06), amphora(7.45, -1.7, -.2), amphora(5.5, -1.7, -.3, .8), B(5, .2, 2, LT, 6.5, -1.9, 0));
    stand(s, 'k', 6.5, -1.68, .05);
    const J = s.J = {
      come: w(2, '15', -.3), rows: w(2, '5', -.2), tog: w(3, 'somebody'), twice: w(3, 'twice'), q: w(4, null),
      pick: w(6, '1'), others: w(6, '14'), two: w(7, '2'), seven: w(7, '7'), fourteen: w(7, '14'),
      once: w(8, 'once'), over: w(8, 'left'), mist: w(8, 'mistake', -.2), all: w(8, '15'), same: w(8, 'same'),
      tight: w(9, 'tight'), imp: w(9, 'impossible'), works: w(10, 'works', -.2), mon: w(10, 'Monday'), tue: w(10, 'Tuesday'), car: w(10, 'carries'), sun: w(10, 'Sunday'),
      fol: w(11, 'follow'), new: w(11, '2'), every: w(11, 'every'), last: w(11, 'last'), vic: w(12, 'vicar'), year: w(12, '1850'), ways: w(12, '7'), yes: w(13, null), quip: w(14, null, -.55),
    };
    // the days shown, in order: [time, day]
    const c = (J.sun - J.car) / 4;
    J.shown = [[J.works, 0], [J.tue - .15, 1], ...N(4, i => [J.car + i * c, i + 2]), [J.sun - .1, 6]];
    J.again = [[J.fol - .2, 0], ...N(5, i => [lerp(J.new, J.last - .2, (i + 1) / 6), i + 1]), [J.last - .1, 6]];
    const plain = rowsOf(N(5, i => [3 * i + 1, 3 * i + 2, 3 * i + 3]));
    const keys = {}; for (let v = 1; v <= 15; v++) {
      const K_ = keys[v] = [[0, plain[v]], [J.pick - .5, COLS[v], .8]];
      const m = PAIRS[0].indexOf(v); if (m >= 0) K_.push([J.two - .2, [m ? .55 : -.55, .7, 1.05], .5], [J.seven - .3, COLS[v], .5]);
      for (const [a, d] of J.shown) K_.push([a, rowsOf(WEEK[d])[v], .45]); for (const [a, d] of J.again) K_.push([a, rowsOf(WEEK[d])[v], .35]);
    }
    s.who = (v, t) => { const o = along(keys[v], t); return { x: o.v[0], y: o.v[1], sc: o.v[2], mv: o.moving }; };
    s.sfx.push({ n: 'swish', t: J.come, g: .3 }, { n: 'wrong', t: J.twice, g: .35 }, { n: 'pop', t: J.pick, g: .4 }, ...N(7, d => ({ n: 'tick', t: lerp(J.seven, J.fourteen, d / 6), g: .35 })), { n: 'wrong', t: J.mist + .2, g: .3 }, ...J.shown.map(q => ({ n: 'slide', t: q[0], g: .25 })), ...J.again.map(q => ({ n: 'tick', t: q[0] + .2, g: .35 })), { n: 'ding', t: J.last + .5, g: .4 });
    orbit(s, [[{ t: 0 }, START, 0], [{ t: 1.0 }, cam(0, 0, 200), 1.8], [{ t: J.quip }, cam(6.5, -.75, 390, 6), 1.1]], .1);
  },
  draw(k) {
    const { t, s } = k, J = s.J, b = brush(k), on = cl((t - 1.7) / .35) * (1 - cl((t - J.quip - .4) / .5));
    const cols = during(t, J.pick - .2, J.works, .2), again = t >= J.fol - .2 && t < J.vic;
    let day = -1; for (const [a, d] of J.shown) if (t >= a) day = d; if (t >= J.fol - .2) for (const [a, d] of J.again) if (t >= a) day = d;
    // the five rows: a line to stand on
    const rows = during(t, J.rows, J.pick - .4) + during(t, J.works + .3, J.vic + .2);
    PLACE.forEach(([x, y]) => b.line([[x - .76, y], [x + .76, y]], BK, 9, on * cl(rows)));
    const mates = day >= 0 && again ? PAIRS[day] : null;
    const gone = (1 - .65 * during(t, J.vic, J.yes - .1, .35)) * (1 - during(t, J.ways - .35, J.yes - .1, .3));
    for (let v = 15; v >= 1; v--) {
      const p = s.who(v, t); let a = on * gone, hot = false;
      if (t >= J.tog - .1 && t < J.q - .2) a *= v <= 2 ? 1 : .35;
      if (t >= J.pick && t < J.works && v === 1) hot = true;
      if (t >= J.pick && t < J.others - .15 && v !== 1) a *= .3;
      if (again) { hot = v === 1; a *= v === 1 || mates.includes(v) ? 1 : .28; }
      const swap = v === PAIRS[1][0] && t >= J.mist && t < J.all - .1;
      walker(b, p.x, p.y, p.sc, swap ? PAIRS[0][0] : v, a, p.mv > 0 ? sin(t * 14 + v) : 0, hot || swap);
    }
    // 1 and 2 together on Monday, and again on Tuesday
    b.tag('Monday', 0, 1.15, J.tog, J.twice - .2); b.tag('Tuesday', 0, 1.15, J.twice - .2, J.q - .2); b.ring(-1.81, 1.11, .57, during(t, J.tog, J.q - .2)); b.cross(0, .7, .2, J.twice, J.q - .2);
    if (cols > 0) {
      'MTWTFSS'.split('').forEach((l, d) => b.tag(l, COLX(d), -1.47, J.seven + d * .08, J.works - .2, { z: 42 }));
      // two next to 1, then a week of them
      b.tag('2 beside them', 1.55, 1.12, J.two, J.seven - .1, { c: 'r', z: 42 });
      const step = (J.fourteen - J.seven) / 6;
      for (let d = 0; d < 7; d++) { const q = during(t, J.seven + d * step, J.seven + d * step + step + .1, .1); if (q > 0) b.line([[COLX(d) - .32, .62], [COLX(d) + .32, .62], [COLX(d) + .32, -1.33], [COLX(d) - .32, -1.33], [COLX(d) - .32, .62]], RED, 9, q); }
      const count = t < J.seven ? 0 : Math.min(14, 2 * (1 + Math.floor((t - J.seven) / step))); if (count && t < J.once) b.tag(`${count} met`, 1.5, 1.12, J.seven, J.once, { c: 'r', z: 52 });
      b.tag('14 others', 1.5, 1.12, J.others, J.two - .1, { z: 50 });
      for (let d = 0; d < 7; d++) b.tick(COLX(d), .65, .16, J.once + d * .09, J.mist - .1);
      b.tag('nobody left over', 1.6, 1.12, J.over, J.mist - .1, { z: 40 });
      // one repeat spoils it
      const bad = during(t, J.mist, J.all - .1); if (bad > 0) { b.ring(COLX(0), -.33 + .39, .34, bad); b.ring(COLX(1), -.33 + .39, .34, bad); b.tag(`${PAIRS[0][0]} again`, 1.45, 1.12, J.mist + .2, J.all - .1, { c: 'r', z: 46 }); b.cross(COLX(1) + .36, .06, .13, J.mist + .3, J.all - .1); }
      for (let v = 1; v <= 15; v++) { const p = s.who(v, t); b.ring(p.x, p.y + .41 * p.sc, .27, during(t, J.all + (v - 1) * .06, J.tight - .1) * (v === 1 || t > J.all + v * .06 ? 1 : 0), RED, 6); }
      b.tag('all 15 at once', 1.55, 1.12, J.same, J.tight - .1, { c: 'r', z: 40 });
      b.tag('very tight', -1.5, 1.12, J.tight, J.works - .2, { z: 46 }); b.tag('not impossible', 1.55, 1.12, J.imp, J.works - .2, { c: 'r', z: 42 });
    }
    if (day >= 0 && t < J.vic) b.tag(DAYS[day].slice(0, 3), 0, 1.18, J.works, J.vic, { c: 'r', z: 56 });
    // who 1 has met
    if (again) { const met = []; for (const [a, d] of J.again) if (t >= a + .15) met.push(...PAIRS[d].map(v => [v, a])); met.forEach(([v], i) => { const left = i < 8, j = left ? i : i - 8; b.num(left ? -2.38 + (j % 4) * .36 : 1.3 + (j % 3) * .38, -.82 - Math.floor(j / (left ? 4 : 3)) * .4, .165, v, 1); }); b.tag(`met ${met.length} of 14`, 0, .42, J.new, J.vic, { z: 40 }); if (t >= J.last) for (const v of PAIRS[6]) { const p = s.who(v, t); b.ring(p.x, p.y + .41, .28, during(t, J.last, J.vic)); } }
    // 1850, and seven ways
    b.tag('1850', 0, 1.2, J.year, J.yes - .1, { z: 76 });
    for (let i = 0; i < 7; i++) { const a = during(t, J.ways + i * .1 - .2, J.yes - .1); if (a <= 0) continue; const x = i < 4 ? -1.8 + i * 1.2 : -1.2 + (i - 4) * 1.2, y = i < 4 ? .25 : -.85; b.fill([[x - .5, y + .48], [x + .5, y + .48], [x + .5, y - .48], [x - .5, y - .48]], CR, a, BK, 7); for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) b.dot(x - .2 + c * .2, y + .14 - r * .13, .045, (r * 3 + c + i) % 7 === 0 ? RED : BK, a); b.shade(a, () => b.num(x, y + .34, .12, i + 1)); }
  },
});

// ------------------------------------------------------------------ 454 · a board of six-sided cells. red joins left and right, black joins top and bottom
const HC = (c, r, w = .62, n = 5) => [(c + r * .5 - (n - 1) * .75) * w, ((n - 1) / 2 - r) * w * .866];
const hex = (b, x, y, w, fill, a = 1) => { const R_ = w / Math.sqrt(3); b.fill(N(6, i => [x + R_ * cos(PI / 2 + i * PI / 3), y + R_ * sin(PI / 2 + i * PI / 3)]), fill, a, BK, w > .4 ? 6 : 3); };
const board = (b, n, w, a, glowR, glowB) => {
  if (a <= .01) return; const R_ = w / Math.sqrt(3), o = w * .12;
  const top = [], bot = [], lef = [], rig = [];
  for (let c = 0; c < n; c++) { let [x, y] = HC(c, 0, w, n); top.push([x - w / 2, y + R_ / 2 + o], [x, y + R_ + o]); if (c === n - 1) top.push([x + w / 2, y + R_ / 2 + o]); [x, y] = HC(c, n - 1, w, n); if (!c) bot.push([x - w / 2, y - R_ / 2 - o]); bot.push([x, y - R_ - o], [x + w / 2, y - R_ / 2 - o]); }
  for (let r = 0; r < n; r++) { let [x, y] = HC(0, r, w, n); lef.push([x - w / 2 - o, y + R_ / 2], [x - w / 2 - o, y - R_ / 2]); [x, y] = HC(n - 1, r, w, n); rig.push([x + w / 2 + o, y + R_ / 2], [x + w / 2 + o, y - R_ / 2]); }
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const [x, y] = HC(c, r, w, n); hex(b, x, y, w, '#f2dcae', a); }
  const lw = w * b.u * .14;
  for (const L of [top, bot]) { b.line(L, CR, lw * (1.5 + glowB), a * glowB); b.line(L, BK, lw, a); }
  for (const L of [lef, rig]) { b.line(L, CR, lw * (1.5 + glowR), a * glowR); b.line(L, RED, lw, a); }
};
const stone = (b, c, r, red, t0, t, a = 1) => { if (t < t0 || a <= .01) return; const [x, y] = HC(c, r), q = cl((t - t0) / .3); b.dot(x, y + (1 - eo(q)) * .5, .21, red ? RED : BK, a * cl(q * 3), CR, 5); };
const chain = (b, cells, red, a, q = 1) => { if (a <= .01 || q <= 0) return; const P_ = cells.map(([c, r]) => HC(c, r)); const n = (P_.length - 1) * cl(q), i = Math.floor(n), f = n - i, L = P_.slice(0, i + 1); if (f && P_[i + 1]) L.push([lerp(P_[i][0], P_[i + 1][0], f), lerp(P_[i][1], P_[i + 1][1], f)]); if (L.length < 2) return; b.line(L, CR, 26, a); b.line(L, red ? RED : BK, 15, a); };
const scroll = (b, x, y, a, mark) => b.shade(a, () => { b.fill([[x - .3, y + .2], [x + .3, y + .2], [x + .3, y - .2], [x - .3, y - .2]], CR, 1, BK, 5); for (const q of [-1, 1]) b.line([[x + q * .32, y + .23], [x + q * .32, y - .23]], BK, 17); if (mark) { b.num(x, y, .14, mark); } else for (let i = 0; i < 3; i++) b.line([[x - .2, y + .09 - i * .09], [x + .2 - i * .07, y + .09 - i * .09]], RED, 6); });
F.QQ454 = lesson({
  ...base, n: 15, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], music: 'spy*.45',
  facts: [['2@2', '', 'take turns'], ['3@left', 'red:', 'left–right', 'r'], ['3@top', 'black:', 'top–bottom']],
  work: [['6@draw', '{r|never} a draw'], ['7@second', 'say {r|2nd} has a perfect plan'], ['9@steal', 'then 1st can {r|steal} it'], ['11@impossible', 'both win: {r|impossible}']], answer: ['13@first', 'whoever goes first'],
  cast: { m: ['s2 h:ring/white t:robe/white l:white f:brown beard:white bw:white wr nomark', -6.5, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 14: 'm:flat+hold+look>cam', 15: 'm:smile+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, CL, 0, -2.3, 0), B(20, 6, .1, '#958a80', -3, -2.3, -.9));
    sign_(s, 'CITADEL', 'Join your two sides #454');
    s.add(B(5.0, 3.1, .12, LT, 0, -1.52, -.45), B(5.2, .14, .2, BK, 0, 1.58, -.42), B(5.2, .14, .2, BK, 0, -1.68, -.42), amphora(-2.75, -2.1, -.1, 1.15), amphora(2.75, -2.1, -.1, 1.15));
    // grandpa's table, with the cards
    s.add(B(1.7, .1, .7, BK, -6.5, -1.12, .55), B(.14, .95, .14, BK, -7.2, -2.07, .55), B(.14, .95, .14, BK, -5.8, -2.07, .55), amphora(-7.6, -2.1, -.2), B(5, .2, 2, LT, -6.5, -2.3, 0));
    const cards = G(...N(3, i => { const c = G(B(.24, .36, .012, BK, 0, -.01, -.008), B(.21, .33, .014, CM, 0, .005, 0), poly(i === 1 ? [[0, .06], [.05, 0], [0, -.06], [-.05, 0]] : [[0, .06], [.055, -.03], [-.055, -.03]], .01, BK, 0, .18, .014)); c.position.set((i - 1) * .17, abs(i - 1) * -.035, i * .016); c.rotation.z = (1 - i) * .25; return c; })).at(-6.5, -.98, .55); s.add(cards);
    stand(s, 'm', -6.5, -1.95, .05);
    const J = s.J = {
      put: w(2, 'putting'), want: w(2, 'want'), lr: w(3, 'left'), tb: w(3, 'top'), q: w(4, null),
      always: w(6, 'always'), block: w(6, 'block'), join: w(6, 'join'), draw: w(6, 'draw'),
      plan: w(7, 'perfect'), second: w(7, 'second'), first: w(8, 'first'), any: w(8, 'stone'), forget: w(8, 'forget'), pretend: w(8, 'pretend'),
      steal: w(9, 'steal'), copy: w(9, 'copy'), extra: w(10, 'extra'), hurt: w(10, 'hurt'), more: w(10, 'more'),
      both: w(11, 'both'), imp: w(11, 'impossible'), cant: w(11, 'second'), has: w(12, 'first'), tell: w(12, 'tell'), big: w(12, 'big'), ans: w(13, 'first'), quip: w(14, null, -.55),
    };
    s.sfx.push(...[J.put, J.put + .4, J.put + .8, J.put + 1.2].map(t => ({ n: 'click', t, g: .35 })), { n: 'slide', t: J.always, g: .35 }, { n: 'wrong', t: J.block + .5, g: .3 }, { n: 'click', t: J.any, g: .45 }, { n: 'swoop', t: J.steal, g: .35 }, ...[0, .5, 1.0, 1.5].map(d => ({ n: 'click', t: J.copy + d, g: .35 })), { n: 'wrong', t: J.imp, g: .4 }, { n: 'ding', t: J.ans, g: .4 });
    orbit(s, [[{ t: 0 }, START, 0], [{ t: 1.0 }, cam(0, 0, 200), 1.8], [{ t: J.quip }, cam(-6.5, -.72, 390, 8), 1.1]], .1);
  },
  draw(k) {
    const { t, s } = k, J = s.J, b = brush(k), on = cl((t - 1.7) / .35);
    const huge = during(t, J.big - .15, J.quip + 9, .35);
    board(b, 5, .62, on * (1 - huge), during(t, J.lr, J.tb - .1), during(t, J.tb, J.q - .2));
    board(b, 11, .275, huge, 0, 0);
    // taking turns
    if (t < J.lr) [[1, 1, 1], [3, 2, 0], [2, 3, 1], [3, 0, 0]].forEach(([c, r, red], i) => stone(b, c, r, red, J.put + i * .4, t, 1 - cl((t - J.lr + .3) / .3)));
    // what each is trying to do
    { const a = during(t, J.lr, J.tb - .1); [[0, 2], [1, 2], [2, 1]].forEach(([c, r], i) => stone(b, c, r, 1, J.lr + i * .15, t, a)); b.arrow(-2.4, -.2, -1.55, -.2, J.lr, J.tb - .1); b.arrow(2.4, .2, 1.55, .2, J.lr + .5, J.tb - .1); }
    { const a = during(t, J.tb, J.q - .2); [[2, 0], [2, 1], [1, 2]].forEach(([c, r], i) => stone(b, c, r, 0, J.tb + i * .15, t, a)); }
    b.tag('?', 1.9, 1.0, J.q, J.always - .2, { c: 'r', z: 90 });
    // a full board: black gets across, so red is shut out
    { const a = during(t, J.always - .1, J.plan - .3); if (a > 0) { for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const red = c === 2 ? 0 : (c + 2 * r) % 3 !== 1; stone(b, c, r, red, J.always + (c + r) * .05, t, a * (c === 2 || (r === 2 && c < 2) || t < J.block ? 1 : .3)); }
      chain(b, [[0, 2], [1, 2]], 1, a * during(t, J.block, J.draw), cl((t - J.block) / .4)); const [x, y] = HC(1, 2); b.cross(x + .31, y, .16, J.block + .45, J.join);
      chain(b, [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]], 0, a, cl((t - J.join) / .7)); b.tag('no draw', 1.85, 1.0, J.draw, J.plan - .3, { c: 'r', z: 56 }); } }
    // the two players
    const who = during(t, J.plan - .2, J.quip);
    if (who > 0) {
      b.shade(who, () => b.dot(-2.38, -1.25, .17, RED, 1, CR, 5));
      b.tag(t >= J.first - .1 ? 'you: 1st' : '1st', -1.72, -1.25, J.plan - .1, J.pretend, { z: 44 }); b.tag('act 2nd', -1.72, -1.25, J.pretend, J.has - .1, { c: 'r', z: 44 }); b.tag('you: 1st', -1.72, -1.25, J.has - .1, J.quip, { c: 'r', z: 44 });
      b.shade(who, () => b.dot(2.3, 1.27, .17, BK, 1, CR, 5)); b.tag('2nd', 1.72, 1.27, J.second - .1, J.quip, { z: 44 });
      // the plan: theirs, then yours as well
      scroll(b, 1.95, .72, during(t, J.plan, J.has - .1));
      const q = eio((t - J.steal) / .8), x = lerp(1.95, -1.95, q), y = lerp(.72, -.72, q) + .4 * sin(PI * q); if (t >= J.steal) scroll(b, x, y, during(t, J.steal, J.quip), t >= J.big ? '?' : 0);
      b.cross(1.95, .72, .24, J.cant, J.has - .1);
    }
    // one spare stone, then copy them
    const play = during(t, J.first, J.both - .1) ;
    if (play > 0) {
      stone(b, 3, 1, 1, J.any, t, play * (t > J.forget && t < J.extra ? .45 : 1)); const [ex, ey] = HC(3, 1);
      b.ring(ex, ey, .31, during(t, J.forget, J.extra - .1) * .7, BK, 6); b.ring(ex, ey, .31, during(t, J.extra, J.both - .1)); b.tag('spare', 2.05, .18, J.forget, J.extra - .1, { z: 40 }); b.tag('+1', 2.0, .18, J.extra, J.both - .1, { c: 'r', z: 52 });
      [[[1, 2], [2, 1]], [[0, 3], [3, 0]]].forEach(([them, me], i) => { const t0 = J.copy - .35 + i * .9; stone(b, them[0], them[1], 0, t0, t, play); stone(b, me[0], me[1], 1, t0 + .45, t, play); const p = HC(...them), q = HC(...me); b.arrow(p[0], p[1], q[0], q[1], t0 + .15, t0 + 1.0, 'w', 9); });
      b.tag('copy', 1.95, -.28, J.copy, J.extra - .1, { c: 'r', z: 48 });
      chain(b, [[3, 0], [2, 1], [3, 1]], 1, during(t, J.more, J.both - .2), cl((t - J.more) / .5)); b.tick(2.05, -.65, .2, J.hurt, J.both - .2);
    }
    // both of them win? the two lines have to cross
    { const a = during(t, J.both, J.has - .1); if (a > 0) { chain(b, [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2]], 1, a, cl((t - J.both) / .6)); chain(b, [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]], 0, a, cl((t - J.both - .4) / .6)); const [x, y] = HC(2, 2); b.cross(x, y, .34, J.imp, J.has - .1, 24); b.tag('you win', -1.85, -.25, J.both + .2, J.cant, { c: 'r', z: 42 }); b.tag('they win', 1.9, .1, J.both + .5, J.cant, { z: 42 }); b.tag('no plan', 1.95, .28, J.cant + .3, J.has - .1, { c: 'r', z: 44 }); } }
    b.tag('has the plan', -1.85, -.22, J.has, J.tell, { c: 'r', z: 40 }); b.tag('the plan: ?', 1.85, -1.3, J.tell, J.quip, { c: 'r', z: 46 });
  },
});

// ------------------------------------------------------------------ 408 · captains in ships, passing little scrolls
const sea = (b, a, t) => { if (a <= .01) return; b.fill([[-2.62, 1.62], [2.62, 1.62], [2.62, -1.52], [-2.62, -1.52]], '#2d6d96', a, BK, 9); for (let r = 0; r < 7; r++) for (let i = 0; i < 9; i++) { const x = -2.45 + i * .58 + (r % 2) * .29 + .05 * sin(t * 1.2 + r), y = 1.38 - r * .45; if (x > 2.35) continue; b.line(N(7, j => [x + j * .05 - .15, y + .07 * sin(PI * j / 6)]), '#bfe0ee', 5, a * .7); } };
// a ship seen from the side. y = the water line
const ship = (b, x, y, sc, a, { n, liar, hot, flag } = {}) => b.shade(a, () => {
  const p = (px, py) => [x + px * sc, y + py * sc];
  b.line([p(0, .2), p(0, .86)], BK, 8);
  b.fill([p(-.3, .8), p(.3, .8), p(.27, .4), p(-.27, .4)], liar ? BK : CR, 1, liar ? RED : BK, 6);
  if (flag) b.fill([p(.0, .97), p(.22, .91), p(.0, .85)], RED, 1, CR, 3);
  b.fill([p(-.5, .24), p(-.4, .36), p(-.34, .24), p(.34, .24), p(.46, .42), p(.55, .38), p(.42, .06), p(.25, -.02), p(-.3, -.02)], BK, 1, CR, 4);
  for (let i = 0; i < 4; i++) b.dot(x + (-.24 + i * .16) * sc, y + .11 * sc, .028 * sc, CR);
  if (n) b.num(x, y + .6 * sc, .14 * sc, n, 1, liar ? RED : CR, liar ? CR : BK);
  if (hot) b.ring(x, y + .38 * sc, .62 * sc, 1);
});
// a message: a little scroll with an arrow on it. dir -1 = go left, 1 = go right
const msg = (b, x, y, dir, a = 1) => b.shade(a, () => { b.fill([[x - .26, y + .18], [x + .26, y + .18], [x + .26, y - .18], [x - .26, y - .18]], CR, 1, BK, 5); b.line([[x - .14 * dir, y], [x + .08 * dir, y]], dir < 0 ? RED : BK, 12); b.fill([[x + .18 * dir, y], [x + .02 * dir, y + .12], [x + .02 * dir, y - .12]], dir < 0 ? RED : BK); });
const TEN = N(10, i => [(i % 5 - 2) * 1.0, i < 5 ? .35 : -.9, 1]);
const G13 = i => [(i % 5 - 2) * 1.0, [.62, -.33, -1.28][Math.floor(i / 5)], .84];
F.QQ408 = lesson({
  ...base, n: 14, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], music: 'epic*.4',
  facts: [['2@10', 'captains', '10', 'r'], ['2@agree', 'must', 'agree on one plan'], ['3@liars', 'liars', 'can say anything', 'r']],
  work: [['8@3', '3 captains, 1 liar: {r|no}'], ['9@2', '4 captains: {r|2 against 1}'], ['10@3', 'need more than {r|3 ×} liars'], ['11@7', '2 liars: {r|7}', '11@10', ', 3: {r|10}', '11@13', ', 4: {r|13}']], answer: ['12@3', '3 liars'],
  cast: { o: ['s3 h:curly/brown t:robe/white l:white f:brown beard:brown nomark', 6.5, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 13: 'o:smile+point+look>cam', 14: 'o:smile+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, CL, 0, -2.6, 0), B(20, 7, .1, '#958a80', 3, -2.6, -1.2));
    sign_(s, 'JANE STREET', 'Liars in the boats #408');
    // rows of painted waves, and a little fleet far off, for while the sign lifts
    for (let r = 0; r < 4; r++) for (let i = -8; i < 24; i++) s.add(T(.16, .035, r % 2 ? CM : BK, i * .42 + (r % 2) * .21, -1.6 - r * .13, -.5 + r * .2, 10, {}, PI));
    for (const [x, y] of [[-1.5, -.2], [0, .5], [1.6, -.4]]) s.add(G(poly([[-.6, .25], [-.45, .25], [.45, .25], [.65, .45], [.45, 0], [-.4, 0]], .2, BK), B(.05, .9, .05, BK, 0, .2, 0), B(.66, .46, .05, CM, 0, .55, .05)).at(x, y, -.8));
    // the captain's own boat, with him standing in it
    s.add(G(poly([[-1.15, .3], [-1.0, .5], [-.85, .3], [.85, .3], [1.15, .72], [1.3, .66], [.95, 0], [.6, -.16], [-.7, -.16]], .2, BK), ...N(7, i => S(.045, CM, -.6 + i * .2, .1, .12, 1)), B(2.0, .04, .04, CM, 0, .24, .11)).at(6.5, -1.45, .45), B(.07, 1.45, .07, BK, 7.35, -1.2, -.3), B(.6, .45, .04, CM, 7.35, -.25, -.26));
    stand(s, 'o', 6.5, -1.75, -.05);
    const skinPatch = B(.11, .115, .012, '#c98e62', 0, -.022, 0), lid = G(skinPatch, rod([-.045, .03, .012], [0, .012, .012], .009, BK, 6), rod([0, .012, .012], [.045, .03, .012], .009, BK, 6)); s.lid = lid;
    const J = s.J = {
      come: s.u[1].s - .9, mess: w(2, 'messages', -.2), agree: w(2, 'agree'), liars: w(3, 'liars'), diff: w(3, 'different', -.2), q: w(4, null),
      three: w(6, '3', -.5), left: w(6, 'left'), second: w(6, 'second'), right: w(6, 'right'),
      some: w(7, 'lying'), first: w(7, 'first'), sec: w(7, 'second'), same: w(7, 'same'), cant: w(8, 'deal'),
      four: w(9, '4', -.3), l1: w(9, 'left'), r1: w(9, 'right'), l2: w(9, 'left#2'), vote: w(9, '2'), most: w(9, 'most'),
      like: w(10, null, .25), more: w(10, 'more'), times: w(10, '3'), l7: w(11, '7', -.2), l10: w(11, '10', -.2), l13: w(11, '13', -.2), for2: w(11, '2'), for3: w(11, '3'), for4: w(11, '4'),
      ten: w(12, '10'), ans: w(12, '3'), quip: w(13, null, -.55), wink: w(13, 'one'),
    };
    s.sfx.push({ n: 'splash', t: J.come, g: .3 }, { n: 'paper', t: J.mess, g: .35 }, { n: 'swoop', t: J.three, g: .3 }, ...[J.left, J.right, J.l1, J.r1, J.l2].map(t => ({ n: 'paper', t, g: .4 })), { n: 'wrong', t: J.cant, g: .4 }, { n: 'ding', t: J.most, g: .4 }, ...[J.l7, J.l10, J.l13].map(t => ({ n: 'splash', t, g: .3 })), { n: 'ding', t: J.wink, g: .25 });
    orbit(s, [[{ t: 0 }, START, 0], [{ t: 1.0 }, cam(0, 0, 200), 1.8], [{ t: J.quip }, cam(6.5, -.55, 390, 6), 1.1]], .1);
    return t => { const p = s.P.o; if (p && lid.parent !== p.head) { p.head.add(lid); skinPatch.material = p.head.children.find(m => m.isMesh).material; lid.position.set(.095, .03, .212); } lid.visible = t >= J.wink && t < J.wink + .9; };
  },
  draw(k) {
    const { t, s } = k, J = s.J, b = brush(k), on = cl((t - 1.7) / .35) * (1 - cl((t - J.quip - .3) / .5));
    sea(b, on, t);
    const bob = i => .025 * sin(t * 2 + i * 1.7);
    const fly = (x0, y0, x1, y1, t0, dir, t1, d = .6) => { const a = during(t, t0, t1, .15); if (a <= 0) return; const q = eio((t - t0) / d); msg(b, lerp(x0, x1, q), lerp(y0, y1, q) + .15 * sin(PI * q), dir, a); };
    // ---- all ten
    const ten = 1 - cl((t - J.three) / .4);
    if (ten > 0) {
      const away = eio((t - J.three) / .8);
      TEN.forEach(([x, y], i) => { const x0 = x + (1 - eo((t - J.come - i * .06) / .8)) * (i % 5 < 2 ? -.3 : .3) + away * (x < 0 ? -4 : 4); ship(b, x0, y + bob(i), 1, on * cl((t - J.come - i * .06) / .4) * ten * (t > J.diff && t < J.q && ![2, 6, 8].includes(i) ? .35 : 1), { n: i + 1, liar: (i === 2 || i === 7) && t >= J.liars && t < J.q }); });
      [[0, 6], [3, 4], [5, 1], [8, 9], [7, 2]].forEach(([a, c], i) => fly(TEN[a][0], TEN[a][1] + .97, TEN[c][0], TEN[c][1] + .97, J.mess + i * .15, i % 2 ? 1 : -1, J.agree - .1, .8));
      for (let i = 0; i < 10; i++) { const a = during(t, J.agree + i * .03, J.liars - .2); if (a > 0) msg(b, TEN[i][0] + .42, TEN[i][1] + .93, -1, a * on); }
      b.tag('one plan', 0, 1.82, J.agree, J.liars - .2, { c: 'r', z: 50 });
      // one liar, two different stories
      fly(TEN[2][0], .9, TEN[1][0], .9, J.diff, -1, J.q - .1); fly(TEN[2][0], .9, TEN[3][0], .9, J.diff + .2, 1, J.q - .1);
      b.tag('liar?', TEN[2][0], 1.42, J.liars + .2, J.q - .1, { c: 'r', z: 44 }); b.tag('?', 0, 1.4, J.q, J.three - .1, { c: 'r', z: 80 });
    }
    // ---- three, then four
    const YOU = [0, -1.3], A = [-1.85, .4], C_ = [0, .55], Bp = [1.85, .4];
    const few = during(t, J.three + .25, J.like, .3);
    if (few > 0) {
      const slide = (x, t0) => x + (1 - eo((t - t0) / .7)) * Math.sign(x || 1) * 3;
      const liarA = t >= J.first - .15 && t < J.sec - .15, liarB = t >= J.sec - .15 && t < J.same - .15;
      ship(b, YOU[0], YOU[1] + bob(1), 1.05, few * on, { flag: 1 }); b.tag('you', -.95, -1.15, J.three + .5, J.like, { z: 46 });
      ship(b, slide(A[0], J.three + .25), A[1] + bob(2), 1.05, few * on, { liar: liarA }); ship(b, slide(Bp[0], J.three + .4), Bp[1] + bob(3), 1.05, few * on, { liar: liarB });
      b.tag('first', -1.85, 1.5, J.three + .7, J.four - .1, { z: 44 }); b.tag('second', 1.85, 1.5, J.three + .85, J.four - .1, { z: 44 });
      const mA = [-.85, -.4], mB = [.85, -.4];
      // round one: two messages that disagree
      fly(A[0] + .3, A[1], mA[0], mA[1], J.left - .4, -1, J.four - .15);
      fly(Bp[0] - .3, Bp[1], mB[0], mB[1], J.right - .5, 1, J.four - .15); b.tag('“he told me”', 1.75, -.82, J.right - .3, J.four - .15, { z: 38 });
      // what the first one told the second
      fly(A[0] + .55, A[1] + .55, Bp[0] - .65, Bp[1] + .55, J.first, 1, J.sec - .15); fly(A[0] + .55, A[1] + .55, Bp[0] - .65, Bp[1] + .55, J.sec, -1, J.same - .15);
      b.tag('lies', A[0] + .85, 1.28, J.first - .1, J.sec - .15, { c: 'r', z: 44 }); b.tag('lies', Bp[0] - .85, 1.28, J.sec - .1, J.same - .15, { c: 'r', z: 44 });
      b.tag('lying?', 0, .35, J.some, J.first - .15, { c: 'r', z: 56 });
      if (t >= J.same && t < J.cant) { for (const [x, y] of [mA, mB]) b.ring(x, y, .4, during(t, J.same, J.cant - .1)); b.tag('same either way', 0, .35, J.same, J.cant - .1, { c: 'r', z: 46 }); }
      b.cross(0, .35, .34, J.cant, J.four - .15, 22);
      // round two: four captains
      if (t >= J.four - .1) { ship(b, C_[0], C_[1] + bob(4) + (1 - eo((t - J.four) / .7)) * .5, 1.05, few * on * cl((t - J.four) / .4), {}); }
      const q = eio((t - J.vote) / .6);
      const to = (from, mid, pile, t0, dir) => fly(from[0], from[1], lerp(mid[0], pile[0], q), lerp(mid[1], pile[1], q), t0 - .25, dir, J.like);
      to([A[0] + .3, A[1]], mA, [-1.35, -.7], J.l1, -1); to([Bp[0] - .3, Bp[1]], mB, [1.35, -.7], J.r1, 1); to([0, .5], [0, -.2], [-1.95, -.7], J.l2, -1);
      b.tag('2', -1.65, -1.18, J.vote + .4, J.like, { c: 'r', z: 64 }); b.tag('1', 1.35, -1.18, J.vote + .5, J.like, { z: 64 });
      b.arrow(.65, -1.35, -.02 - .65, -1.35, J.most + 9, J.like); b.tick(.8, -1.15, .22, J.most, J.like); b.tag('go left', 0, -.25, J.most, J.like, { c: 'r', z: 50 });
    }
    // ---- more than three times as many
    if (t >= J.like && t < J.l7) {
      const a = during(t, J.like, J.l7 - .2);
      for (let i = 0; i < 4; i++) { const late = i === 3, al = late ? during(t, J.times + .5, J.l7 - .2) : a; ship(b, (i - 1.5) * 1.2, -.4 + bob(i), 1.05, al * on, { liar: i === 0 }); }
      b.tag('1 liar', -1.8, .85, J.like + .2, J.l7 - .2, { c: 'r', z: 46 });
      const br = during(t, J.times, J.l7 - .2); b.line([[-2.3, -.6], [-2.3, -.72], [1.1, -.72], [1.1, -.6]], BK, 10, br); b.tag('3 × 1 = 3', -.6, -1.05, J.times, J.l7 - .2, { z: 50 }); b.tag('one more', 1.8, .85, J.times + .6, J.l7 - .2, { c: 'r', z: 46 });
    }
    // ---- the fleets: 7, 10, 13, and back to 10
    if (t >= J.l7 - .25 && t < J.quip + .8) {
      const count = t >= J.ten - .1 ? 10 : t >= J.l13 ? 13 : t >= J.l10 ? 10 : 7, bad = t >= J.ten - .1 ? 3 : t >= J.for4 ? 4 : t >= J.for3 ? 3 : 2;
      for (let i = 0; i < 13; i++) { const born = i < 7 ? J.l7 - .2 : i < 10 ? J.l10 : J.l13; const gone = i >= 10 ? cl((t - J.ten + .1) / .5) : 0; if (t < born || i >= count && !gone) continue; if (gone >= 1) continue; const [x, y, sc] = G13(i), e = eo((t - born - (i % 5) * .04) / .5); ship(b, x + (1 - e) * 3 + gone * 4, y + bob(i), sc, on * cl(e * 2) * (1 - gone), { liar: i % 3 === 0 && i / 3 < bad, n: i + 1 }); }
      b.tag(`${count} captains, ${bad} liars`, 0, 1.52, J.l7, J.quip, { c: 'r', z: 46 });
      b.tag('only 10 here', 1.3, -1.28, J.ten, J.quip, { z: 44 });
    }
  },
});

export default F;
