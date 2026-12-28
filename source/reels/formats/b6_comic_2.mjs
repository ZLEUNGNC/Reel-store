// Comic book, batch b3, group 16: a two-button car, ants on a stick, ten hats, a pile of plates. Runs on core/lesson.mjs with the comic filter
import { G, B, R, C, S, T, poly, texq, rod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
const K_ = '#15121a', WH = '#ffffff', GN = '#1f9e3c', RD = '#ef3329', YL = '#ffd92e', BL = '#1f6fe0', PU = '#a24fe0'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, az = 0, z = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });
// a speech balloon; the tail points at (tx, ty)
const say_ = (k, lines, x, y, tx, ty, q, z = 46, c = K_) => { if (q <= 0) return; const { g } = k; g.save(); g.font = `${z}px Bang`; const w = Math.max(...lines.map(l => g.measureText(l).width)) / 2 + 26, h = lines.length * z * .56 + 20; const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.translate(x, y); g.scale(e, e); g.lineJoin = 'round';
  const box = () => { g.beginPath(); g.roundRect(-w, -h, w * 2, h * 2, 34); }, tail = () => { const d = ty > y ? 1 : -1, bx = Math.max(-w + 40, Math.min(w - 40, (tx - x) * .5)); g.beginPath(); g.moveTo(bx - 20, d * (h - 6)); g.lineTo(tx - x, ty - y); g.lineTo(bx + 20, d * (h - 6)); g.closePath(); };
  g.strokeStyle = K_; g.lineWidth = 12; box(); g.stroke(); tail(); g.stroke(); g.fillStyle = WH; box(); g.fill(); tail(); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * z * 1.05 + z * .06)); g.restore(); };
// piecewise moves: keys [time, value, duration]; the value slides from the one before
const slide_ = (keys, t) => { let v = keys[0][1]; for (const [t0, to, d = .5] of keys.slice(1)) { if (t < t0) break; v = lerp(v, to, eio((t - t0) / d)); } return v; };
const last_ = (keys, t) => { let v = keys[0][1]; for (const [t0, to] of keys) if (t >= t0) v = to; return v; };

// ------------------------------------------------------------------ 330 · two buttons. A little open car on a road marked 0 to 7. One unit a number
const car_ = () => {
  const wheel = (x, z) => G(C(.18, .18, .12, K_, 0, -.06, 0, 16).rx(PI / 2), C(.08, .08, .14, '#d9dce6', 0, -.07, 0, 10).rx(PI / 2)).at(x, .18, z);
  const body = G(R(1.12, .3, .66, RD, 0, .2, 0, .12), R(.34, .14, .6, RD, .34, .46, 0, .06), B(.04, .24, .56, '#bfe6ff', .17, .5, 0).rz(.3), S(.07, YL, .57, .37, .2, 1), S(.05, '#ff9a4a', -.57, .38, .22, 1), wheel(-.34, .34), wheel(.36, .34), wheel(-.34, -.34), wheel(.36, -.34));
  const eyes = [-1, 1].map(q => G(S(.075, WH, 0, 0, 0, 1).sc(1, 1.1, .6), S(.036, K_, 0, 0, .05, 1)).at(q * .085, .05, .21)); const lip = G(B(.11, .035, .03, K_, 0, -.018, 0)).at(0, -.11, .22);
  const head = G(S(.235, '#f0c29a', 0, 0, 0, 2), S(.25, '#6b3d1e', 0, .09, -.05, 2).sc(1.04, .78, 1), [-1, 1].map(q => R(.11, .34, .14, '#6b3d1e', q * .22, -.25, -.06, .05)), eyes, lip).at(-.17, .82, 0);
  const g = G(body, R(.3, .24, .4, '#37b6ff', -.17, .46, 0, .1), head); return { g, body, head, eyes, lip };
};
F.QQ330 = lesson({
  skin, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Logic games'], mood: 'day', look: { ...LOOK, bgt: [.28, .60, .98], bgb: [.80, .93, 1] }, post: comic, music: 'surf*.55', cy: [900, 1010, 800], y0: 946, rowZ: 52, rowH: 62, chipZ: 42,
  facts: [['2@2', '', '2 buttons', 'b'], ['2@6', '', '0 to 6', 'g'], ['3@doubles', '', 'A: go, speed × 2', 'n'], ['3@sets', '', 'R: turn, speed 1', 'r']],
  work: [['7@3', 'A, A: at {b|3}, speed {b|4}'], ['9@6#2', 'careful: AARRAA = {r|6}'], ['10@back', 'too far: AAARA = {n|5}']], answer: ['13@5', '5 presses'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(70, 1, 26, '#e8b45f', 3.5, -1.16, -6), B(30, .14, 1.5, '#55586a', 3.5, -.14, 0), ...N(20, i => B(.42, .012, .07, YL, -4 + i * .8, 0, -.55)), B(30, .03, .08, WH, 3.5, -.005, .68));
    s.add(...[[-3, 1.7, '#d9793f', -12], [2.5, 1.1, '#c9673a', -13], [8.5, 1.9, '#d9793f', -12], [13, 1.3, '#c9673a', -11]].map(([x, h, c, z]) => G(C(1.3, 1.9, h, c, 0, -.3, 0, 7), C(1.35, 1.35, .15, '#f0a45a', 0, h - .3, 0, 7)).at(x, 0, z)), ...[[-.9, -2.6], [5.2, -3.4], [9, -2.4]].map(([x, z]) => G(R(.24, 1.1, .24, '#2f9e55', 0, -.16, 0, .11), R(.16, .5, .16, '#2f9e55', .3, .3, 0, .07), R(.3, .14, .14, '#2f9e55', .16, .3, 0, .05)).at(x, 0, z)));
    // the finish at 6: a chequered flag behind the road
    const flag = G(C(.035, .035, 1.15, K_, 0, 0, 0, 8), ...N(12, i => B(.14, .14, .03, (i + Math.floor(i / 4)) % 2 ? K_ : WH, .07 + (i % 4) * .14, 1.13 - .14 * (1 + Math.floor(i / 4)), 0))).at(6, 0, -.72); s.add(flag);
    const car = car_(); car.g.scale.setScalar(1.45); s.add(car.g);
    const J = s.J = { btn: w(2, '2', -.1), zero: w(2, '0', -.05), goal: w(2, '6', -.1), dA: w(3, 'A', -.1), dGo: w(3, 'drives'), d2: w(3, 'doubles'), dR: w(3, 'turns', -.1), d1: w(3, 'sets'), home: s.u[3].s - .1,
      a1: w(6, 'A', -.1), m1: w(6, 'move'), s2: w(6, '2'), a2: w(7, 'Press'), m2: w(7, 'move'), s4: w(7, '4'), a3: w(8, 'One'), m3: w(8, 'takes'), past: w(8, 'past', -.1), undo: w(8, 'stop', -.15),
      r1: w(9, 'turn'), r2: w(9, 'again', -.2), still: w(9, '2'), a4: w(9, '1'), a5: w(9, '2#2'), six: w(9, '6#2'), back: w(10, 'past', -.2), b3: w(10, '7', -.75), br: w(10, 'Turn'), bs: w(10, '1'), b5: w(10, 'more'),
      say: ['A#1', 'A#2', 'A#3', 'R', 'A#4'].map(q => w(11, q)) };
    J.gst = s.u[13].s - .7;
    s.X = [[0, 0], [J.dGo, 1, .6], [J.home, 0, .8], [J.m1, 1, .6], [J.m2, 3, .7], [J.m3, 7, 1.0], [J.undo, 3, .8], [J.a4, 4, .5], [J.a5, 6, .6], [J.back, 3, .7], [J.b3, 7, .8], [J.b5, 6, .6]];
    s.F = [[0, 1], [J.dR, -1], [J.home, 1], [J.r1, -1], [J.r2, 1], [J.br, -1]];
    s.V = [[0, 1], [J.d2, 2], [J.d1, 1], [J.s2, 2], [J.s4, 4], [J.m3 + .9, 8], [J.undo + .5, 4], [J.r1 + .15, 1], [J.a4 + .3, 2], [J.a5 + .4, 4], [J.back + .4, 4], [J.b3 + .7, 8], [J.br + .15, 1], [J.b5 + .4, 2]];
    s.press = [['A', J.dA], ['R', J.dR], ['A', J.a1], ['A', J.a2], ['A', J.a3], ['R', J.r1], ['R', J.r2], ['A', J.a4], ['A', J.a5], ['A', J.b3], ['R', J.br], ['A', J.b5]];
    intro(s, sign_('CITADEL', 'Two buttons #330'), 3.5, 3.0, 1.6);
    const wide = () => cam(3.5, .25, 122, 8);
    orbit(s, [[{ t: 0 }, { at: [3.5, 3.0, 1.6], h: 5.84 }, 0], [{ t: .95 }, wide(), 1.7], [{ t: J.gst }, cam(6, .5, 310, 5), 1.0]], .1);
    s.sfx.push({ n: 'pop', t: J.btn, g: .6 }, { n: 'ding', t: J.goal, g: .4 }, ...s.press.map(p => ({ n: 'click', t: p[1], g: .9 })), ...[J.dGo, J.m1, J.m2, J.m3, J.a4, J.a5, J.b3, J.b5].map(t => ({ n: 'engine', t, g: .25 })), { n: 'wrong', t: J.past, g: .4 }, { n: 'slidedown', t: J.undo, g: .4 }, { n: 'slidedown', t: J.back, g: .35 }, { n: 'horn', t: J.b5 + .6, g: .25 }, { n: 'swoop', t: J.gst, g: .5 });
    return t => {
      const x = slide_(s.X, t); let a = 0; for (const [t0, v] of s.F.slice(1)) if (t >= t0) a = lerp(a, v < 0 ? PI : 0, eio((t - t0) / .4));
      car.g.position.set(x, 0, 0); car.body.rotation.y = a; car.head.position.x = -.17 * cos(a);
      const q = cl((t - J.gst - .2) / .3), m = mouth(s, 's', t); car.eyes.forEach(e => e.scale.setScalar(1 + .42 * back(q))); car.lip.scale.set(1, 1 + m * 3.4, 1); car.head.rotation.z = .02 * sin(t * 2.2);
      flag.scale.setScalar(Math.max(.001, back(cl((t - J.goal) / .4))));
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const near = 1 - cl((t - J.gst) / .3); if (near <= 0) return;
    const X = v => P([v, 0, 0])[0], road = P([3.5, 0, 0])[1];
    // the numbers along the road
    N(8, i => { const p = P([i, -.12, .75]); const hot = (i === 0 && past('2@0') && !past(3)) || (i === 6 && past('2@6')); k.tag(String(i), [p[0], road + 74], hot ? 'g' : 'w', { k: cl((t - 2.05 - i * .04) / .25), z: hot ? 74 : 56, a: near }); });
    // the two buttons and the speed
    const lastP = s.press.filter(p => t >= p[1] && t < p[1] + .45).pop();
    const by = road - 350, btn = (str, x, c) => { const q = on('2@2', .35); if (q <= 0) return; const hit = lastP && lastP[0] === str, demo = past(3) && !past(4) && ((str === 'A' && past('3@A') && !past('3@turns')) || (str === 'R' && past('3@turns'))); const r = 58 * (hit ? .86 : 1) * Math.max(.01, back(q)); g.save(); g.globalAlpha *= near; g.beginPath(); g.arc(x + 6, by + (hit ? 5 : 11), r, 0, TAU); g.fillStyle = K_; g.fill(); g.restore(); k.disc(str, x, by + (hit ? 8 : 0), r, c, { tc: WH, a: near }); if (hit || demo) k.pts(N(33, j => [x + (r + 17) * cos(TAU * j / 32), by + (hit ? 8 : 0) + (r + 17) * sin(TAU * j / 32)]), YL, 10, { a: near }); };
    btn('A', 130, GN); btn('R', 270, RD);
    if (past('2@2')) { const v = last_(s.V, t), ch = s.V.filter(q => t >= q[0]).pop(); const pop = 1 + .25 * (1 - cl((t - ch[0]) / .35)) * (ch[0] > 0 ? 1 : 0); k.tag('SPEED ' + v, [470, by], 'b', { k: on('2@2', .35), z: 68 * pop, a: near }); }
    // the hops
    const hop = (a, b, str, c, q, al) => { if (q <= 0 || al <= 0) return; const x0 = X(a), x1 = X(b), y = road - 205, h = 24 + 12 * abs(b - a), pts = N(25, j => { const u = j / 24 * cl(q); return [lerp(x0, x1, u), y - h * 4 * u * (1 - u)]; }); k.pts(pts, c, 10, { a: al * near }); if (q >= 1) { k.arrow(pts[22][0], pts[22][1], pts[24][0], pts[24][1] + 4, c, 10, { a: al * near, h: 30 }); k.tag(str, [(x0 + x1) / 2, y - h - 20], c, { z: 58, a: al * near }); } };
    const q = (t0, d) => cl((t - t0) / d), said = i => past(11) && !past(12) ? (t >= J.say[i] && t < (J.say[i + 1] ?? 1e9) ? 1 : .3) : null;
    if (t >= J.dGo && t < J.home) hop(0, 1, '+1', 'b', q(J.dGo, .6), 1);
    if (t >= J.m1) hop(0, 1, '+1', 'b', q(J.m1, .6), said(0) ?? (t < J.m2 ? 1 : .35));
    if (t >= J.m2) hop(1, 3, '+2', 'b', q(J.m2, .7), said(1) ?? (t < J.m3 ? 1 : .35));
    if (t >= J.m3 && t < J.undo) hop(3, 7, '+4', 'r', q(J.m3, 1.0), 1);
    if (t >= J.a4 && t < J.back) hop(3, 4, '+1', 'b', q(J.a4, .5), t < J.a5 ? 1 : .4);
    if (t >= J.a5 && t < J.back) hop(4, 6, '+2', 'b', q(J.a5, .6), 1);
    if (t >= J.b3) hop(3, 7, '+4', 'b', q(J.b3, .8), said(2) ?? (t < J.br ? 1 : .35));
    if (t >= J.b5) hop(7, 6, '−1', 'n', q(J.b5, .6), said(4) ?? 1);
    if (t > J.past && t < J.undo) { bam(g, 'TOO FAR!', 800, by - 52, 92, RD, { k: back(on('8@past', .3)) }); }
    if (t > J.still && t < J.a4) k.tag("2 presses, didn't move", [X(3), road - 250], 'r', { k: on('9@2', .3), z: 56, a: near });
    // the presses, one disc each
    const row = (list, y, label, c, al, lit) => { if (!list.length) return; k.tag(label, [150, y], c, { z: 46, a: al * near }); list.forEach((p, i) => { const e = cl((t - p[1]) / .25); if (e > 0) k.disc(p[0], 320 + i * 88, y, lit === i ? 46 : 36, p[0] === 'R' ? RD : GN, { k: e, tc: WH, a: al * near * (lit == null || lit === i ? 1 : .4) }); }); };
    if (past(6)) {
      const care = [['A', J.a1], ['A', J.a2], ['R', J.r1], ['R', J.r2], ['A', J.a4], ['A', J.a5]], over = [['A', J.back + .2], ['A', J.back + .35], ['A', J.b3], ['R', J.br], ['A', J.b5]];
      const first = t < J.a3 ? care.slice(0, 2) : t < J.undo + .3 ? [...care.slice(0, 2), ['A', J.a3]] : care; const y1 = road - 505, y2 = road - 443;
      if (t < J.back) row(first, y1 + 30, 'PRESSES', 'w', 1, null);
      else { const a1 = past(12) ? (past('12@careful') ? 1 : .35) : past(11) ? 0 : .5; row(care, y1, 'CAREFUL', 'r', a1, null); const lit = past(11) && !past(12) ? J.say.filter(v => t >= v).length - 1 : null; row(over, y2 + 8, 'TOO FAR', 'n', past(12) && past('12@careful') ? .45 : 1, lit != null && lit >= 0 ? lit : null); }
      if (t > J.six && t < J.back) k.tag('= 6', [930, y1 + 30], 'r', { k: on('9@6#2', .3), z: 72, a: near });
      if (past('12@faster')) { k.tag('= 6', [930, y1], 'r', { k: on('12@faster', .3), z: 62, a: near }); k.tag('= 5', [930, y2 + 8], 'n', { k: on('12@faster', .3), z: 72, a: near }); }
    }
  },
});

// ------------------------------------------------------------------ 443 · ants on a stick. A 1 metre stick over a pond, L units long. τ = minutes
const L = 7.4, FL = [[.03, 1], [.20, -1], [.38, 1], [.62, -1], [.78, 1], [.95, -1]], TF = [.20, .62, .95, .97, .62, .22], FC = [YL, '#ff5fa2', GN, '#ffffff', '#ff8a1f', PU], WY = -1.45;
const ant_ = () => { const make = c => G(S(.25, c, -.3, .26, 0, 2).sc(1.15, .9, .9), S(.15, c, .02, .24, 0, 2), S(.21, c, .3, .34, 0, 2), ...[-.12, .04, .18].flatMap((x, i) => [-1, 1].map(q => rod([x, .22, q * .08], [x + (i - 1) * .14, 0, q * .26], .03, K_))), ...[-1, 1].map(q => rod([.36, .5, q * .07], [.54, .72, q * .14], .018, K_)), ...[-1, 1].map(q => S(.045, K_, .56, .73, q * .14, 0)));
  const col = make('#a33a22'), grey = make('#8793b8'); const face = G(S(.085, WH, .34, .4, .17, 1), S(.042, K_, .37, .4, .245, 1)); const g = G(col, grey, face); grey.visible = false; return { g, lit(v) { col.visible = v; grey.visible = !v; } }; };
F.QQ443 = lesson({
  skin, n: 14, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Logic games'], mood: 'day', look: { ...LOOK, bgt: [.45, .75, .98], bgb: [.85, .95, 1] }, post: comic, music: 'folk*.55', cy: [860, 960, 720], y0: 946, rowZ: 52, rowH: 62, chipZ: 42,
  facts: [['2@1', '', '1 m stick', 'g'], ['3@1', '', '1 m a minute', 'b'], ['3@turn', '', 'bump: both turn', 'n'], ['3@fall', '', 'end: fall in', 'r']],
  work: [['7@1', '1 bump: {b|2} in, {b|2} out'], ['8@swap', 'bump = swap flags'], ['10@straight', 'a flag goes {n|straight on}'], ['10@1', 'longest: {g|1 m} = {g|1 minute}']], answer: ['12@1', '1 minute'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(80, 1, 60, '#2f8fd8', 0, WY - 1, -20));
    const r = rng('pond443'); s.add(...N(12, i => T(.3 + r() * .35, .018, '#9fd6ff', -9 + r() * 18, WY + .01, -9 + r() * 13, 24).rx(PI / 2).sc(1.6, 1, 1)).filter(m => abs(m.position.x) > 4.6 || m.position.z < -2.5));
    s.add(B(60, .7, 8, '#4cae4c', 0, WY - .2, -20), ...N(8, i => S(.7 + r() * .5, '#3a9a46', -10 + i * 2.9 + r(), WY + .3, -16.2, 1).sc(1.5, .8, 1)));
    // the stick, on two forked twigs, its ends out over the water
    s.add(C(.17, .15, L, '#9a6231', 0, 0, 0, 12).rz(-PI / 2).at(-L / 2, -.17, 0), ...[-1, 1].map(q => C(.06, .06, .12, '#d9a066', q * L / 2, -.23, 0, 10)), ...[-1, 1].map(q => G(C(.1, .12, -WY - .4, '#7a4a24', 0, WY, 0, 8), rod([0, -.45, 0], [-.22, -.12, .1], .06, '#7a4a24'), rod([0, -.45, 0], [.22, -.12, .1], .06, '#7a4a24')).at(q * 2.3, 0, -.12)));
    const AN = N(6, () => { const a = ant_(); s.add(a.g); return a; });
    const FG = FL.map((f, j) => { const h = j % 2 ? 1.22 : .92; const o = G(C(.028, .028, h, K_, 0, 0, 0, 6), poly([[0, 0], [.52, -.17], [0, -.36]], .05, FC[j], .02, h, 0)); s.add(o); return { o, h }; });
    const splash = N(6, () => { const o = G(N(8, i => S(.09, '#d9f1ff', .42 * cos(TAU * i / 8), .14 + .18 * (i % 2), .2 * sin(TAU * i / 8), 1))); s.add(o); return o; });
    // the frog, dry on its rock
    const jaw = G(S(.36, '#f2e28a', 0, 0, 0, 2).sc(1.1, .42, .9)).at(0, .2, .14); const top = G(S(.42, '#3fbf4a', 0, .47, 0, 2).sc(1.15, .68, .95), [-1, 1].map(q => [S(.17, '#3fbf4a', q * .26, .76, .08, 2), S(.12, WH, q * .26, .79, .19, 2), S(.055, K_, q * .26, .8, .3, 1)]));
    const mouthIn = S(.26, '#7a1f2a', 0, .27, .16, 2).sc(1.2, .2, .9); const frog = G(C(.66, .82, .26, '#8d8fa0', 0, -.16, 0, 9), mouthIn, jaw, top).at(.05, WY, 1.5); s.add(frog);
    const J = s.J = { ants: w(2, 'covered', -.2), walk: w(3, 'walk'), bump: w(3, 'bump'), fall: w(3, 'fall'), flags: w(8, 'flag', -.1), forget: w(8, 'forget', -.1) };
    J.gst = s.u[12].s - .75;
    // minutes against time: [time, τ]
    s.K = [[0, 0], [J.walk, 0], [J.bump, .085], [J.bump + .7, .12], [J.fall + .2, .23], [s.u[3].s, .23], [s.u[3].s + .9, 0], [w(6, 'bouncing'), 0], [s.u[5].e, .17], [s.u[6].s + .1, .17], [s.u[6].s + .8, .06], [w(7, 'come'), .07], [w(7, 'out', -.6), .118], [w(7, 'out', .5), .165], [s.u[7].s + .1, .165], [s.u[7].s + .9, .065], [w(8, 'bump'), .075], [w(8, 'swap'), .12], [w(8, 'swap', 1.0), .165], [s.u[8].s, .165], [s.u[8].e, .30], [s.u[9].s, .30], [s.u[9].e, .75], [w(11, 'gone', -.2), .75], [w(11, 'ants', .2), 1.0]];
    const tau = s.tau = t => { const K = s.K; if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], cl((t - K[i - 1][0]) / Math.max(.01, K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
    // where everything is: ants keep their order, so the i-th ant is the i-th smallest flag
    s.state = t => { const u = tau(t), v = FL.map(([x, d], j) => ({ j, x: x + d * u, d })), ord = [...v].sort((a, b) => a.x - b.x || a.d - b.d);
      const X = ord.map(o => (o.x - .5) * L); const inn = ord.map((o, i) => u < TF[i]); for (let p = 0; p < 4; p++) for (let i = 0; i < 5; i++) if (inn[i] && inn[i + 1]) { const gap = X[i + 1] - X[i]; if (gap < 1.14) { X[i] -= (1.14 - gap) / 2; X[i + 1] += (1.14 - gap) / 2; } }
      return { u, ord, X, inn, v }; };
    // when (in seconds) each ant last left the stick
    const left = (i, t) => { let t0 = null; const K = s.K; for (let n = 1; n < K.length && K[n - 1][0] <= t; n++) { const [a, u0] = K[n - 1], [b, u1] = K[n]; if (u0 < TF[i] && u1 >= TF[i]) t0 = a + (b - a) * (TF[i] - u0) / (u1 - u0); if (u0 >= TF[i] && u1 < TF[i]) t0 = null; } return t0; };
    const slot = [[-3.3, 1.0], [-2.25, 1.15], [-1.2, 1.3], [1.3, 1.3], [2.35, 1.15], [3.4, 1.0]];
    s.T0 = N(6, i => left(i, 1e9));
    intro(s, sign_('TWO SIGMA', 'Ants on a stick #443'), 0, 2.9, 2.0);
    const wide = () => cam(0, -.15, 122, 13), pair = () => cam(0, .45, 265, 9);
    orbit(s, [[{ t: 0 }, { at: [0, 2.9, 2.0], h: 5.84 }, 0], [{ t: .95 }, wide(), 1.7], ['7+-.3', pair(), 1.0], ['9+-.3', wide(), 1.0], [{ t: J.gst }, cam(.05, WY + .5, 270, 8, 0, 1.5), 1.0]], .1);
    s.sfx.push({ n: 'pop', t: J.ants, g: .6 }, { n: 'click', t: J.bump, g: .9 }, { n: 'splash', t: J.fall, g: .5 }, { n: 'slide', t: s.u[3].s, g: .25 }, { n: 'click', t: w(7, 'out', -.6), g: .9 }, { n: 'pop', t: J.flags, g: .6 }, { n: 'swish', t: w(8, 'swap'), g: .6 }, ...[...new Set(N(6, i => left(i, 1e9)))].map(t => ({ n: 'splash', t, g: .45 })), { n: 'swoop', t: J.gst, g: .4 });
    return t => {
      const { u, ord, X, inn } = s.state(t); const at_ = [];
      const bx = .5 * L - L * (.5 - .5); // unused
      AN.forEach((a, i) => { let x = X[i], y = 0, z = 0, face = ord[i].d; const t0 = left(i, t);
        if (!inn[i]) { const q = cl((t - (t0 ?? t)) / .6), end = (i < 3 ? -1 : 1) * L / 2, [sx, sz] = slot[i]; x = lerp(end + (i < 3 ? -.2 : .2), sx, eio(q)); y = lerp(0, WY - .1, q * q) + .5 * sin(PI * q); z = lerp(0, sz, q); if (q >= 1) y += .03 * sin(t * 3 + i); face = i < 3 ? -1 : 1; }
        const drop = 1 - cl((t - J.ants - i * .08) / .35); y += 3.5 * drop * drop; a.g.visible = t > J.ants + i * .08 - .02; a.g.position.set(x, y, z); a.g.rotation.y = face > 0 ? 0 : PI; a.g.children[2].position.z = face > 0 ? 0 : -.0; a.g.children[2].rotation.y = face > 0 ? 0 : PI;
        const walking = inn[i] && abs(tau(t + .05) - u) > .0005; a.g.rotation.z = walking ? .05 * sin(t * 14 + i * 2) : 0;
        const inPair = i === 2 || i === 3; a.lit(!((t >= s.u[6].s - .2 && t < s.u[8].s - .3 && !inPair) || (t >= J.forget && t < J.gst)));
        at_[i] = [x, y, z]; });
      FG.forEach((f, j) => { const i = ord.findIndex(o => o.j === j), [x, y, z] = at_[i]; const fx = inn[i] ? (ord[i].x - .5) * L : x - .2; f.o.position.set(fx - (inn[i] ? 0 : 0), y + .28, z - .05); f.o.visible = t >= J.flags; f.o.scale.setScalar(Math.max(.001, back(cl((t - J.flags - j * .04) / .3)))); });
      splash.forEach((o, i) => { const t0 = left(i, t), q = t0 == null ? -1 : (t - t0 - .55) / .5; o.visible = q > 0 && q < 1; if (o.visible) { o.position.set(slot[i][0], WY, slot[i][1]); o.scale.set(.6 + q, 1 - q * .8, .6 + q); } });
      const m = mouth(s, 'a', t); jaw.position.y = .2 - .17 * m; mouthIn.scale.set(1.2, .2 + m * .55, .9); frog.rotation.z = .015 * sin(t * 2); frog.visible = !(t > s.u[6].s - .2 && t < s.u[8].s - .2);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const near = 1 - cl((t - J.gst) / .3); if (near <= 0) return;
    const S_ = s.state(t), head = (i, up = 0) => P([S_.X[i], .75 + up, 0]);
    const len = (q, c) => k.dim([-L / 2, -.58, .2], [L / 2, -.58, .2], '1 m', c, { k: q, z: 70, w: 10, a: near, at: .32 });
    if (past('2@1') && !past(3)) len(on('2@1', .5), 'w');
    if (past('3@walk') && !past('3@bump')) k.tag('1 m a minute', [540, P([0, 1.9, 0])[1]], 'b', { k: on('3@walk', .3), z: 66 });
    const arr = (x, y, d, c, q = 1, a = 1) => k.arrow(x - d * 52, y, x + d * 52, y, c, 13, { k: q, h: 36, a: a * near });
    if (past('3@turn') && !past('3@get')) k.tag('turn round!', [head(0)[0] + 150, head(0)[1] - 130], 'n', { k: on('3@turn', .3), z: 62 });
    if (past('3@fall') && !past(4)) k.tag('splash!', [P([-L / 2, 0, 0])[0] + 110, P([0, -1.0, 0])[1]], 'r', { k: on('3@fall', .3), z: 62 });
    if (past('6@impossible') && !past(7)) bam(g, '???', 540, P([0, 2.4, 0])[1], 170, RD, { k: back(on('6@impossible', .3)) });
    // one bump: in, then out, going the same ways
    if (past('7@2') && !past(8)) { const y = 520, a = P([S_.X[2], 0, 0])[0], b = P([S_.X[3], 0, 0])[0]; const out = past('7@out', ) ; const c1 = 'g', c2 = 'b';
      if (!past('7@speed')) { arr(a, y, S_.ord[2].d, S_.ord[2].d > 0 ? c1 : c2); arr(b, y, S_.ord[3].d, S_.ord[3].d > 0 ? c1 : c2); k.tag(S_.ord[2].d > 0 ? '2 in' : '2 out', [540, 400], 'w', { z: 72 }); }
      else { const y0 = 340; [['BEFORE', y0, 1], ['AFTER', y0 + 110, -1]].forEach(([str, yy, d], n) => { const q = cl((t - at('7@speed') - n * .4) / .3); if (q <= 0) return; k.tag(str, [220, yy], 'w', { k: q, z: 56 }); arr(540, yy, n ? -1 : 1, n ? c2 : c1, q); arr(760, yy, n ? 1 : -1, n ? c1 : c2, q); }); if (past('7@ways')) k.tag('same 2 ways', [540, 545], 'n', { k: on('7@ways', .3), z: 66 }); } }
    if (past('8@swap') && !past(9)) k.tag('swap!', [540, 360], 'g', { k: on('8@swap', .3), z: 86 });
    if (past('9@never') && !past(10)) k.tag('flags never turn', [540, 360], 'n', { k: on('9@never', .3), z: 70 });
    // every flag's arrow: straight on
    if (past('9@straight') && t < s.u[9].e && !past('10@longest')) FL.forEach(([x, d], j) => { const v = x + d * S_.u; if (v <= 0 || v >= 1) return; const p = P([(v - .5) * L, j % 2 ? 1.75 : 1.45, 0]); k.arrow(p[0] - d * 28, p[1], p[0] + d * 34, p[1], 'w', 9, { k: on('9@straight', .3), h: 28 }); });
    if (past('10@whole') && !past(11)) { len(on('10@whole', .5), 'g'); }
    // the count: flags, ants and the clock
    if (past(10) && t < J.gst) { const n = TF.filter(v => S_.u < v).length, y = 455;
      if (past(11)) { k.tag(`flags left: ${n}`, [320, y], 'g', { k: on(11, .3), z: 62, a: near }); k.tag(`ants left: ${n}`, [760, y], 'r', { k: on('11@ant', .3), z: 62, a: near }); }
      k.tag(S_.u >= .999 ? '1 minute' : `${S_.u.toFixed(2)} min`, [540, 355], 'w', { k: on(10, .3), z: S_.u >= .999 ? 80 : 60, a: near }); }
  },
});

// ------------------------------------------------------------------ 393 · ten hats. Three pairs on a step at the back, two in front
const SKIN = ['#f0c29a', '#c98d62', '#8d5a3b', '#f6d3b0', '#a8714a'], HAIR = ['#2a1c14', '#6b3d1e', '#e0b040', '#15121a', '#b5522a'], SHIRT = ['#37b6ff', '#3ccf4e', '#ff8a1f', '#c065e8', '#ff5fa2', '#e8e4d8', '#4b6cf0', '#22b7a5'];
const fade = (c, u = .62, to = '#6d6a96') => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(c.slice(i, i + 2), 16), parseInt(to.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('');
const person = ({ sk = SKIN[0], hair = HAIR[0], shirt = SHIRT[0], long, mo } = {}) => {
  const bh = .74, hy = bh + .33;
  const look = (skc, hc, sc) => G(R(.7, bh, .36, sc, 0, 0, 0, .14), S(.34, skc, 0, hy, 0, 2), S(.355, hc, 0, hy + .09, -.09, 2).sc(1.04, .82, 1), long ? [-1, 1].map(q => R(.15, .56, .2, hc, q * .32, hy - .42, -.06, .07)) : null);
  const col = look(sk, hair, shirt), grey = look(fade(sk), fade(hair), fade(shirt));
  const eyes = G([-1, 1].map(q => [S(.095, WH, q * .12, hy + .0, .3, 1).sc(1, 1.15, .5), S(.048, K_, q * .12, hy - .005, .355, 1)])), dim = G([-1, 1].map(q => S(.045, fade(K_, .4), q * .12, hy, .34, 1)));
  const lip = G(B(.16, .04, .04, K_, 0, -.02, 0)).at(0, hy - .18, .31); const extra = G(mo ? [-1, 1].map(q => B(.17, .07, .06, '#6b3d1e', q * .08, hy - .14, .34).rz(-q * .25)) : null);
  const g = G(col, grey, eyes, dim, lip, extra); grey.visible = dim.visible = false;
  return { g, hy, lit(v) { col.visible = eyes.visible = lip.visible = extra.visible = v; grey.visible = dim.visible = !v; }, talk(m) { lip.scale.y = 1 + m * 3.6; } };
};
const hat_ = c => { const make = col => G(C(.45, .45, .07, col, 0, 0, 0, 20), C(.25, .31, .4, col, 0, .06, 0, 16), C(.315, .315, .08, shade(col, .72), 0, .07, 0, 16)); const a = make(c), b = make(fade(c, .5)); b.visible = false; const g = G(a, b); g.lit = v => { a.visible = v; b.visible = !v; }; return g; };
const HC = 'RBRRBBRBBR';   // hats at the start
F.QQ393 = lesson({
  skin, n: 15, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.98, .80, .30], bgb: [1, .93, .62] }, post: comic, music: 'quirky*.55', cy: [860, 960, 640], y0: 946, rowZ: 52, rowH: 62, chipZ: 42,
  facts: [['2@10', '', '10 people', 'b'], ['2@red', '', 'red or blue', 'r'], ['2@own', '', "can't see own", 'n'], ['3@same', '', 'all guess at once', 'g']],
  work: [['7@pairs', 'split into pairs'], ['9@first', 'hats same: {b|1st} is right'], ['9@second', 'different: {g|2nd} is right'], ['11@So', '5 pairs × 1 = {n|5}']], answer: ['13@5', '5'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, 1, 16, '#c98a55', 0, -1, -2), B(40, 24, .3, '#7b5fc0', 0, -4, -3.4), ...N(15, i => C(.2, .2, 12, '#8a6fd0', -9.8 + i * 1.4, 0, -3.25, 8)), B(7.4, 1.4, .9, '#4a3a7a', 0, 0, -1.0));
    // where each of the ten stands: first spread evenly along their row, then in pairs
    const home = N(10, i => i < 6 ? [(i - 2.5) * 1.12, 1.4, -1.0] : [(i - 7.5) * 1.55, 0, .5]), paired = [-2.95, -2.07, -.44, .44, 2.07, 2.95, -1.85, -.95, .95, 1.85];
    const PP = N(10, i => { const p = person({ sk: SKIN[(i * 3 + 1) % 5], hair: HAIR[(i * 7 + 2) % 5], shirt: SHIRT[(i * 5 + 3) % 8], long: i === 9 || i % 4 === 1, mo: i === 6 }); const red = hat_(RD), blue = hat_(BL); p.g.add(red, blue); s.add(p.g); p.red = red; p.blue = blue; return p; });
    s.PP = PP;
    const J = s.J = { in: w(2, '10', -.3), hats: w(2, 'hat', -.2), pairs: w(7, 'pairs', -.3), look: w(7, 'look', -.2), same: w(9, 'same', -.3), diff: w(9, 'different', -.2), out: s.u[9].s - .25 };
    J.gst = s.u[13].s - .55;
    // hats over time: pair 4 (people 6 and 7) is the one we try both ways
    s.hat = (i, t) => i === 7 ? (t >= J.diff ? 'B' : t >= J.same ? 'R' : HC[7]) : i === 6 ? (t >= J.same ? 'R' : HC[6]) : HC[i];
    s.xz = (i, t) => { const [hx, y, z] = home[i]; let x = lerp(hx, paired[i], eio((t - J.pairs) / .6)), zz = z; if (i === 6 || i === 7) { const u = eio((t - J.look) / .7) * (1 - eio((t - J.out) / .6)); x = lerp(x, i === 6 ? -1.05 : 1.05, u); zz = lerp(z, 1.3, u); }
      // for the close-up of one pair the other two in front step aside, and the back row ducks behind the step
      const away = eio((t - J.look) / .7) * (1 - eio((t - J.out) / .6)), low = Math.max(away, eio((t - J.gst) / .5));
      if (i >= 8) x += 2.6 * away; return [x, y - (i < 6 ? 2.3 * low : 0), zz]; };
    intro(s, sign_('DEUTSCHE BANK', 'Ten hats #393'), 0, 3.7, 2.6);
    const wide = () => cam(0, 1.7, 140, 7), duo = () => cam(0, 1.3, 228, 6, 0, 1.3);
    orbit(s, [[{ t: 0 }, { at: [0, 3.7, 2.6], h: 5.84 }, 0], [{ t: .95 }, wide(), 1.7], [{ t: J.look }, duo(), 1.0], [{ t: J.out }, wide(), 1.0], [{ t: J.gst }, cam(1.85, .95, 330, 5, 0, .5), 1.0]], .12);
    s.sfx.push({ n: 'pop', t: J.hats, g: .6 }, { n: 'wrong', t: w(6, 'wrong'), g: .4 }, { n: 'slide', t: J.pairs, g: .5 }, { n: 'pop', t: J.same, g: .5 }, { n: 'pop', t: J.diff, g: .6 }, ...N(5, i => ({ n: 'ding', t: w(10, 'every', i * .35), g: .3 })), { n: 'swoop', t: J.gst, g: .4 });
    return t => {
      PP.forEach((p, i) => { const [x, y, z] = s.xz(i, t); const hop = .2 * sin(PI * cl((t - J.in - i * .05) / .35)); p.g.position.set(x, y + hop, z); p.g.visible = t > J.in + i * .05 - .1 || t > .1;
        let lit = true; if (t >= J.look + .2 && t < J.out) lit = i === 6 || i === 7; if (t >= J.gst) lit = i === 9;
        if (past10(t)) lit = lit && true;
        p.lit(lit); const h = s.hat(i, t), on_ = t >= J.hats + i * .05, t0 = i === 7 && t >= J.diff ? J.diff : (i === 6 || i === 7) && t >= J.same ? J.same : J.hats + i * .05; const q = cl((t - t0) / .3);
        for (const [o, c] of [[p.red, 'R'], [p.blue, 'B']]) { o.visible = on_ && h === c; o.lit(lit); o.position.set(0, p.hy + .25 + .9 * (1 - q) * (1 - q), -.02); }
        p.talk(i === 9 ? mouth(s, 'g', t) * .6 : 0); });
    };
    function past10() { return false; }
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, PP = s.PP; const near = 1 - cl((t - J.gst) / .3); if (near <= 0) return;
    const pt = (i, dy, dz = .4) => { const p = PP[i]; return P([p.g.position.x, p.g.position.y + dy, p.g.position.z + dz]); };
    const hatCol = c => c === 'R' ? RD : BL;
    // a guess: a small bubble with the colour, beside the head
    const chip = (i, c, q, big = 1) => { if (q <= 0) return; const h = pt(i, 1.05, 0), ppu = h[3]; const x = h[0] + .46 * ppu, y = h[1] - .1 * ppu, r = .2 * ppu * big; k.disc('', x, y, r, hatCol(c), { k: q }); };
    const mark = (i, ok, q) => { if (q <= 0) return; const p = pt(i, .38); if (t >= J.look + .3 && t < J.out) p[0] += (i === 6 ? -1 : 1) * .6 * p[3]; k.disc('', p[0], p[1], 34, ok ? '#1f9e3c' : RD, { k: q }); if (q > .6) { if (ok) k.tick(p[0], p[1], 19, 'w', 1, 9); else k.cross(p[0], p[1], 14, 'w', 1, 9); } };
    const ring = (i, q, c = 'g', a = 1) => { if (q <= 0) return; const h = pt(i, PP[i].hy + .45, 0), r = .58 * h[3]; k.pts(N(41, j => [h[0] + r * cos(TAU * j / 40 * q), h[1] + r * .72 * sin(TAU * j / 40 * q)]), c, 10, { a }); };
    // sees everybody else's, not their own
    if (past('2@see') && !past(3)) { const i = 7, a = pt(i, PP[i].hy, .3); [0, 2, 3, 5, 9].forEach((j, n) => { const b = pt(j, PP[j].hy + .4, .1), q = eo(cl((t - at('2@see') - n * .08) / .3)); k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), K_, 8, { dash: [18, 16], casing: null, a: .9 }); }); if (past('2@not')) { ring(i, on('2@not', .3), 'r'); const h = pt(i, PP[i].hy + .6, 0); bam(g, '?', h[0] + 95, h[1] + 10, 110, RD, { k: back(on('2@not', .3)) }); } }
    if (past('3@same') && !past('3@plan')) N(10, i => { const h = pt(i, PP[i].hy, 0); bam(g, '?', h[0] + .5 * h[3], h[1] - 20, 82, RD, { k: back(on('3@same', .3)), sw: 12 }); });
    if (past('3@plan') && !past(4)) { const h = pt(2, PP[2].hy + .8, 0); say_(k, ['LET\'S AGREE A PLAN'], 540, h[1] - 80, h[0], h[1] - 5, on('3@plan', .3), 58); }
    // all guess: all wrong
    if (past('6@guess') && !past(7)) N(10, i => { chip(i, HC[i] === 'R' ? 'B' : 'R', cl((t - at('6@guess') - i * .02) / .25)); mark(i, false, cl((t - at('6@wrong') - i * .04) / .25)); });
    // the plan, between the two
    const A = () => pt(6, PP[6].hy + .75, 0), B_ = () => pt(7, PP[7].hy + .75, 0);
    if (past('8@first') && t < J.same) { const a = A(), dimA = past('8@second'); g.save(); g.globalAlpha *= dimA ? .45 : 1; say_(k, ["MINE'S THE", 'SAME AS YOURS'], 290, a[1] - 100, a[0], a[1] - 8, on('8@first', .3), 52); g.restore(); if (dimA) { const b = B_(); say_(k, ["MINE'S NOT THE", 'SAME AS YOURS'], 790, b[1] - 100, b[0], b[1] - 8, on('8@second', .3), 52); } }
    if (past('9@2') && t < J.same) k.tag('only 2 cases', [540, pt(6, .3)[1]], 'w', { k: on('9@2', .3), z: 50 });
    // the two cases
    const caseq = (t0, hats, win) => { const q1 = cl((t - t0 - .35) / .25); const says = [hats[1], hats[1] === 'R' ? 'B' : 'R']; says[1] = hats[0] === 'R' ? 'B' : 'R';
      [6, 7].forEach((i, n) => { const a = n ? B_() : A(), x = n ? 790 : 290, col = says[n]; if (q1 > 0) say_(k, ['I SAY ' + (col === 'R' ? 'RED' : 'BLUE')], x, a[1] - 90, a[0], a[1] - 8, q1, 58, hatCol(col)); }); };
    if (t >= J.same && t < J.diff) { caseq(J.same, ['R', 'R']); k.tag('SAME', [540, pt(6, .55)[1]], 'w', { k: cl((t - J.same) / .3), z: 66 }); mark(6, true, cl((t - at('9@right')) / .25)); mark(7, false, cl((t - at('9@right') - .15) / .25)); }
    if (t >= J.diff && t < J.out) { caseq(J.diff, ['R', 'B']); k.tag('DIFFERENT', [540, pt(6, .55)[1]], 'w', { k: cl((t - J.diff) / .3), z: 60 }); mark(6, false, cl((t - at('9@right#2') - .15) / .25)); mark(7, true, cl((t - at('9@right#2')) / .25)); }
    // every pair: one right
    const PR = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]], right = PR.map(([a, b]) => s.hat(a, t) === s.hat(b, t) ? a : b);
    if (past('10@every') && !past('12@average')) PR.forEach(([a, b], n) => { const t0 = at('10@every') + n * .35, q = cl((t - t0) / .25); [a, b].forEach(i => { const ok = i === right[n]; if (past('11@So') && !ok) return; mark(i, ok, q); }); });
    if (past('11@5') && !past('12')) PR.forEach(([a, b], n) => { const p = pt(a, .0), r = pt(b, 0); k.disc(String(n + 1), (p[0] + r[0]) / 2, p[1] - 10, 34, YL, { k: cl((t - at('11@5') - n * .15) / .2), tc: K_ }); });
    if (past('11@So') && !past(12)) k.tag('5 right', [540, pt(2, PP[2].hy + 1.35, 0)[1]], 'n', { k: on('11@So', .3), z: 88 });
    if (past('12@promise') && !past('12@average')) { const y = pt(2, PP[2].hy + 1.35, 0)[1]; k.tag('6 for sure?', [500, y], 'r', { k: on('12@promise', .3), z: 80 }); k.cross(780, y, 36, 'r', on('12@more', .4)); }
    if (past('12@average') && t < J.gst) { N(10, i => { const h = pt(i, .4); k.tag('½', [h[0], h[1]], 'w', { k: cl((t - at('12@average') - i * .05) / .25), z: 56, a: near }); }); k.tag('10 × ½ = 5', [540, pt(2, PP[2].hy + 1.35, 0)[1]], 'g', { k: on('12@half', .3), z: 80, a: near }); }
  },
});

// ------------------------------------------------------------------ 394 · tidying the plates. PH units from one plate to the next; the top of the stack is place 0
const PH = .46, ORD = [[3, 1, 4, 5, 2, 6], [1, 4, 5, 2, 3, 6], [4, 5, 1, 2, 3, 6], [5, 1, 2, 3, 4, 6], [1, 2, 3, 4, 5, 6]], SIDE = 2.85;
const plate_ = v => { const make = (c, c2, st) => { const o = G(C(1.4, 1.0, .3, c, 0, .04, 0, 28), C(1.46, 1.46, .09, c2, 0, .32, 0, 28), C(.96, .96, .06, c2, 0, 0, 0, 24));
    const r = rng('dirt' + v); for (let i = 0; i < 4; i++) { const a = (i < 2 ? -1 : 1) * (.5 + r() * .45), y = .11 + r() * .13, rr = 1.02 + (y - .04) * 1.33; o.add(S(.11 + r() * .06, st[i % 2], rr * sin(a), y, rr * cos(a), 1).sc(1.3, .6, .35).ry(a)); } return o; };
  const a = make('#f4f6ff', '#5aa0ee', ['#a5632a', '#e0802a']), b = make(fade('#f4f6ff', .5, '#4f8f9a'), fade('#5aa0ee', .55, '#4f8f9a'), [fade('#a5632a', .5, '#4f8f9a'), fade('#e0802a', .5, '#4f8f9a')]); b.visible = false; const g = G(a, b); g.lit = x => { a.visible = x; b.visible = !x; }; return g; };
F.QQ394 = lesson({
  skin, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: { ...LOOK, bgt: [.20, .62, .66], bgb: [.62, .90, .86] }, post: comic, music: 'waltz*.55', cy: [880, 990, 640], y0: 946, rowZ: 52, rowH: 62, chipZ: 42,
  facts: [['2@6', '', '6 plates', 'b'], ['2@want', '', '1 top, 6 bottom', 'g'], ['3@top', '', 'move the top one', 'n'], ['3@anywhere', '', 'to anywhere', 'n']],
  work: [['7@stay', '{n|2} and {n|6} can stay'], ['9@That\'s', 'must move: {r|5, 4, 1, 3}'], ['9@4#2', 'at least {r|4} moves'], ['10@enough', 'and {g|4} is enough']], answer: ['13@4', '4 moves'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, 30, .3, '#3f9aa6', 0, -8, -4), ...N(6, i => B(.05, 24, .05, '#7cc4c9', -8.25 + i * 3.3, -6, -3.82)), ...N(4, i => B(40, .05, .05, '#7cc4c9', 0, -1.5 + i * 3.3, -3.82)));
    s.add(R(16, .5, 4.6, '#c98a55', 0, -.55, -.4, .08), B(16, 6, 4, '#8a5a36', 0, -6.55, -.6));
    const PL = N(6, i => { const o = plate_(i + 1); s.add(o); return o; }); s.PL = PL;
    const J = s.J = { in: .9, demo: w(3, 'take', -.1), demoBack: s.u[2].e - .5, mv: [w(10, '3', -.25), w(10, '1', -.25), w(11, '4', -.2), w(11, '5', -.2)] };
    J.gst = s.u[13].s - .6;
    // where plate v is at time t: [x, y]
    const yOf = k => (5 - k) * PH;
    s.where = (v, t) => { let n = 0; while (n < 4 && t >= J.mv[n] + 1.25) n++; const before = ORD[n]; let x = 0, y = yOf(before.indexOf(v));
      if (n < 4 && t >= J.mv[n]) { const after = ORD[n + 1], top = before[0], u = t - J.mv[n], i0 = before.indexOf(v), i1 = after.indexOf(v);
        if (v === top) { const a = eio(u / .3), b = eio((u - .3) / .5), c = eio((u - .85) / .35); x = SIDE * a * (1 - c); y = lerp(yOf(0) + .3 * a, yOf(i1), b); } else y = lerp(yOf(i0), yOf(i1), eio((u - .35) / .45)); }
      // the trial move while the rule is explained: the top one comes out, is tried in a gap, and goes back
      if (v === 3 && t >= J.demo && t < J.demoBack + .8) { const a = eio((t - J.demo) / .4), c = eio((t - J.demoBack - .4) / .35), up = eio((t - J.demoBack) / .4); x = SIDE * a * (1 - c); y = lerp(lerp(yOf(0) + .3 * a, yOf(3), eio((t - w(3, 'slide')) / .6)), yOf(0), up); }
      return [x, y]; };
    // the man with the sponge
    const man = person({ sk: SKIN[0], hair: HAIR[4], shirt: '#e8e4d8', mo: 1 }); const sponge = G(R(.34, .2, .2, YL, 0, 0, 0, .06), R(.34, .08, .2, '#2f9e55', 0, .2, 0, .03)); const arm = rod([-.3, .55, .1], [-.66, .8, .35], .09, '#e8e4d8'); sponge.position.set(-.72, .74, .38); man.g.add(arm, sponge, S(.11, SKIN[0], -.68, .8, .36, 1)); s.add(man.g);
    intro(s, sign_('MILLENNIUM', 'Tidying the plates #394'), 0, 4.3, 2.0);
    const home = () => cam(1.2, 1.45, 170, 5);
    orbit(s, [[{ t: 0 }, { at: [0, 4.3, 2.0], h: 5.84 }, 0], [{ t: .95 }, home(), 1.7], [{ t: J.gst }, cam(.95, 1.22, 212, 5, 0, .4), 1.0]], .1);
    s.sfx.push(...N(6, i => ({ n: 'clink', t: J.in + i * .1 + .3, g: .4 })), { n: 'slide', t: J.demo, g: .4 }, ...J.mv.flatMap(t => [{ n: 'swish', t, g: .5 }, { n: 'clink', t: t + 1.2, g: .6 }]), { n: 'swoop', t: J.gst, g: .4 });
    return t => {
      const dimmed = v => { if (t >= w(6, 'top', -.1) && t < w(6, 'move', -.1)) return v !== 3; if (t >= w(6, 'move', -.1) && t < s.u[5].e) return ![3, 1, 4].includes(v);
        if (t >= w(7, '6', -.1) && t < w(7, '2', -.1)) return v !== 6; if (t >= w(7, '2', -.1) && t < s.u[6].e + .2) return ![2, 6].includes(v);
        if (t >= w(8, '5', -.1) && t < s.u[7].e) return ![5, 2].includes(v); if (t >= s.u[8].s && t < s.u[9].s) return [2, 6].includes(v); return false; };
      PL.forEach((o, i) => { const v = i + 1, [x, y] = s.where(v, t); const fall = 1 - cl((t - J.in - (5 - ORD[0].indexOf(v)) * .1) / .35); o.position.set(x, y + 4 * fall * fall, 0); o.visible = t > J.in - .05 + (5 - ORD[0].indexOf(v)) * .1; o.lit(!dimmed(v)); });
      man.g.visible = t >= J.gst; const c = eo(cl((t - J.gst) / .6)); man.g.position.set(lerp(6.5, 2.75, c), 0, .7); man.g.scale.setScalar(1.5); man.talk(mouth(s, 'h', t) * .7); man.g.rotation.y = -.12; man.g.rotation.z = .015 * sin(t * 2);
      sponge.rotation.z = .25 * sin(t * 3);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J;
    // the numbers, on the front of each plate
    N(6, i => { const v = i + 1, o = s.PL[i]; if (!o.visible || t < 2.1) return; const p = P([o.position.x, o.position.y + .2, 1.36]); let c = 'w';
      if ((v === 2 || v === 6) && past('7@stay') && !past(13)) c = 'n'; if (v === 5 && past('8@5') && !past(10)) c = 'r'; if ([5, 4, 1, 3].includes(v) && past('9@That\'s') && !past(10)) c = 'r';
      const said = past(12) && !past(13) && t >= at('12@' + v); if (past(12) && said) c = 'n';
      const hot = (past(2) && !past(3) && t >= at('2@' + v + (v === 6 ? '#2' : '')) && t < at('2@' + v + (v === 6 ? '#2' : '')) + .55);
      k.disc(String(v), p[0], p[1], hot ? 52 : 40, c === 'n' ? '#1f9e3c' : c === 'r' ? RD : hot ? YL : WH, { tc: c === 'w' ? K_ : WH }); });
    const near = 1 - cl((t - J.gst) / .3); if (near <= 0) return;
    const at_ = (place, x = 0, dy = .2) => P([x, (5 - place) * PH + dy, 1.36]);
    const side = (str, place, c, q, x = 2.5) => { if (q <= 0) return; const p = at_(place, x); k.tag(str, [p[0], p[1]], c, { k: q, z: 56, a: near }); };
    // braces down the right hand side
    const brace = (a, b, c, q) => { if (q <= 0) return; const p = at_(a, 1.62, .42), r = at_(b, 1.62, -.02), x = p[0] + 14; k.pts([[x - 22, p[1]], [x, p[1]], [x, r[1]], [x - 22, r[1]]], c, 11, { a: cl(q * 2) * near }); return [x, (p[1] + r[1]) / 2]; };
    // which end is which, and what belongs there. Out of the way while the trial plate is out at the side
    if (past('2@top') && !past(6) && !(t > J.demo - .15 && t < J.demoBack + .8)) { const goal = past('2@want'); [[0, '2@top', goal && past('2@top#2') ? 'TOP: 1 goes here' : 'TOP'], [5, '2@bottom', 'BOTTOM: 6 goes here']].forEach(([place, when, str]) => { const q = on(when, .3); if (q <= 0) return; const p = at_(place, 1.62), x = p[0] + 66; k.arrow(x, p[1], p[0], p[1], 'g', 12, { k: q, h: 32 }); k.tag(str, [x + 10, p[1]], 'w', { k: q, z: 46, al: 'left' }); }); }
    if (past('3@anywhere') && t < J.demoBack) N(4, i => { const p = at_(i + 1, 1.75, .42); k.arrow(p[0] + 66, p[1], p[0], p[1], 'g', 10, { k: cl((t - at('3@anywhere') - i * .1) / .25), h: 28 }); });
    if (past('6@top') && !past('6@move')) { const p = at_(0, 1.65); k.arrow(p[0] + 170, p[1], p[0], p[1], 'g', 13, { k: on('6@top', .3), h: 36 }); }
    if (past('6@above') && !past(7)) { const b = brace(0, 1, 'r', on('6@above', .3)); if (b) k.tag('these first', [b[0] + 150, b[1]], 'r', { k: on('6@above', .3), z: 50 }); side('to get the 4', 2, 'w', on('6@above', .3)); }
    if (past('7@right') && !past(8)) { const b = brace(4, 5, 'n', on('7@right', .3)); if (b) k.tag(past('7@stay') ? 'STAY' : 'in order', [b[0] + 120, b[1]], 'n', { k: on('7@right', .3), z: 62 }); }
    if (past('8@underneath') && !past(9)) { const a = at_(3, 1.75), b = at_(5, 1.75, 0); k.pts([[a[0], a[1]], [a[0] + 80, a[1]], [a[0] + 80, b[1]]], 'r', 11, { a: on('8@underneath', .3) }); k.arrow(a[0] + 80, b[1], b[0] + 6, b[1], 'r', 11, { k: on('8@underneath', .4), h: 32 }); k.tag('belongs below', [a[0] + 120, a[1] - 66], 'r', { k: on('8@underneath', .3), z: 46 }); }
    if (past('9@That\'s') && !past(10)) { [['5', 3, 1], ['4', 2, 2], ['1', 1, 3], ['3', 0, 4]].forEach(([v, place, n]) => side('move ' + n, place, 'r', cl((t - at('9@' + v + (v === '5' ? '#2' : v === '4' ? '' : ''))) / .25), 2.45)); if (past('9@4#2')) k.tag('at least 4', [at_(0, .4)[0], 345], 'r', { k: on('9@4#2', .3), z: 80 }); }
    // the four moves, counted
    if (past(10) && !past(12)) { const n = J.mv.filter(v => t >= v).length; if (n) k.tag(`move ${n} of 4`, [at_(0, -.2)[0], 345], 'g', { k: 1, z: 76 }); }
    if (past(12) && t < J.gst) { if (past('12@6')) k.tag('in order!', [at_(0, .4)[0], 345], 'n', { k: on('12@6', .3), z: 84, a: near }); }
  },
});

export default F;
