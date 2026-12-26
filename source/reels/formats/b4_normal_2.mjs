// The normal format, fourth batch: a hill road down to a mountain lake, a sandbar with the tide coming in, and an endless salt flat at dawn. The firm's sign is part of each place. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, mix, rod, setRod, rr, bake, fuse, PR, THREE } from '../../core/base2.mjs'; import { plate } from '../../core/quant.mjs'; import { lesson, orbit, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { posePerson } from '../../core/people.mjs'; import { small } from '../../core/flat.mjs';
const F = {}; const NC = { cast: false }, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const pill = skin => ({ ...skin, head: (g, s, y) => { g.save(); g.fillStyle = 'rgba(8,10,17,.86)'; rr(g, 540 - 372, y - 41, 744, 82, 41); g.fill(); g.restore(); small(g, s, 540, y, 46, '#ffffff', { font: 'LMB', z: 38 }); } });
// piecewise path through [time, value] keys, eased between each pair
const path = K => t => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], eio((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
// the firm's sign on two posts. It fills the first second and then lifts away
const firmSign = (s, firm, title, x, y, z, o) => { const w = 4.6, q = G(plate(firm, title, w, 2.5, o), ...[-1.6, 1.6].map(v => C(.07, .07, 9, '#c9ced8', v, -10.2, -.08, 8))).at(x, y, z); s.add(q); return t => { const k = ei((t - 1.45) / .9); q.position.y = y + 14 * k; q.visible = k < 1; }; };
const pose = (p, t, o) => posePerson(p, { ...p.st, t, armT: 0, baseT: 0, parm: null, pbase: null, ...o });

// ------------------------------------------------------------------ 234 · runaway car. The road drops to the right. 40 m of road is 7.4 units. Above it, the speed you need to catch the car at each spot
const XD = d => -3.35 + .17 * d, SL = .38, YR = x => -(x + 3.35) * SL, ANG = -Math.atan(SL), YC = v => .7 + (v - 5.5) * .97, TL = Math.sqrt(80);
F.QQ234 = lesson({
  skin: pill(SK.light), n: 14, ask: 5, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], music: 'heist*.55', mood: 'day', look: { bgt: [.3, .6, .93], bgb: [.86, .95, 1], vig: .1, bloom: .1 }, cy: [800, 920, 690], y0: 1008, rowH: 60, rowZ: 48,
  facts: [['2@1', '', '+1 m/s per s', 'b'], ['3@40', 'lake', '40 m', 'g'], ['3@3', 'head start', '3 s', 'r']],
  work: [['7@edge', 'catch at the lake: ', '7@6.7', '{b|6.7 m/s}'], ['8@5', 'after 5 s: 12.5 ÷ 2 = ', '8@6.25', '{b|6.25}'], ['9@6', 'after 6 s: 18 ÷ 3 = ', '9@6#2', '{g|6}'], ['11@slower', 'slower than 6: {r|never}']], answer: ['12@6', '6 metres a second'],
  cast: { d: ['s4 h:bob/black t:hoodie/yellow l:navy f:white lash nomark', 0, 0, 0, { base: 'sit', seat: .5, arm: 'rest' }], u: ['s2 h:quiff/ginger t:tee/red l:navy f:white nomark', 0, 0, 0, { arm: 'phone' }] },
  acts: { 1: 'd:smile, u:smile+phone', 2: 'd:happy, u:smile+phone', 3: 'd:neutral, u:smile+phone, u:shock+gasp@seconds', 4: 'd:worry', 7: 'd:worry', 11: 'd:scared', 12: 'd:happy', 13: 'd:flat' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, { d: pal, u } = s.P;
    // ---- the hill, cut through, the road on top of it and the lake at the bottom
    const L = [], face = (pts, c, z, dp) => L.push(poly(pts, dp, c, 0, 0, z, NC)); const x0 = -10, x1 = 4.1;
    face([[x0, YR(x0)], [x1, YR(x1)], [x1, -8], [x0, -8]], '#a9764a', -.9, 3.6); [[.35, '#8fbf4f'], [1.6, '#93633f'], [3.1, '#7d5236']].forEach(([dy, c], i) => face([[x0, YR(x0) - dy], [x1, YR(x1) - dy], [x1, -8], [x0, -8]], i ? c : '#b98455', .91 + i * .012, .02));
    face([[x0, YR(x0) + .02], [x1, YR(x1) + .02], [x1, YR(x1) - .34], [x0, YR(x0) - .34]], '#72ad44', .96, .02);
    const len = Math.hypot(x1 - x0, YR(x0) - YR(x1)), road = G(B(len, .08, 1.5, '#565c6e', 0, -.06, 0, NC), ...N(22, i => B(.34, .02, .08, '#f7f1e2', -len / 2 + .4 + i * .68, .02, -.2, NC))).at((x0 + x1) / 2, (YR(x0) + YR(x1)) / 2, .1).rz(ANG); L.push(road);
    { const r = rng('stones'); for (let i = 0; i < 26; i++) { const x = -6 + r() * 9.6; L.push(S(.07 + r() * .12, i % 2 ? '#c99c6c' : '#6e4a32', x, YR(x) - .7 - r() * 3, .96, 0).sc(1.4, .8, .3)); } }
    // trees behind the road and a far shore
    { const r = rng('trees'); for (let i = 0; i < 15; i++) { const x = -7 + i * .76 + r() * .3, z = -2.3 - r() * .4, h = .7 + r() * .7; if (x > 3.4) continue; L.push(G(C(.07, .09, .35, '#7a5236', 0, 0, 0, 7), C(0, .42, h, i % 2 ? '#3f8c4a' : '#4fa055', 0, .25, 0, 9), C(0, .3, h * .7, '#5fb061', 0, .25 + h * .55, 0, 9)).at(x, YR(x) - .05, z)); } }
    s.add(fuse(G(L)));
    s.add(B(12, 5, 4.4, '#1f86d6', 9.95, -8, -.9, NC), B(12, .05, 4.4, '#6fd0f5', 9.95, -3.02, -.9, NC), ...N(9, i => B(.5 + (i % 3) * .2, .03, .05, '#dff6ff', 4.5 + (i * 1.37) % 3.2, -3.35 - i * .2, 1.32, NC)), B(80, .1, 60, '#4aa8d8', 0, -3.4, -34, NC));
    s.add(...[[-17, -30, 8, 6], [-7, -36, 10, 7.5], [6, -33, 9, 6], [17, -38, 12, 8]].map(([x, z, r, h], i) => G(C(0, r, h, i % 2 ? '#7fa58f' : '#90b49a', 0, 0, 0, 7), C(0, r * .28, h * .28, '#f4f8ff', 0, h * .73, 0, 7)).at(x, -3.4, z)), PR.cloud(-6, 7, -20, 1.6), PR.cloud(7, 9, -24, 2));
    // ---- the car: red, open, the passenger on the near side and nobody at the wheel
    const wheels = N(4, i => { const q = G(C(.27, .27, .2, '#22242c', 0, -.1, 0, 16), C(.14, .14, .22, '#efe9dc', 0, -.11, 0, 10), B(.05, .24, .42, '#8a8f9c', 0, -.12, 0)).rx(PI / 2); return G(q).at(i % 2 ? .62 : -.62, .27, i < 2 ? .5 : -.5); });
    const red = '#e0412f', body = G(R(1.95, .36, .98, red, 0, .25, 0, .1), R(.6, .2, .94, red, .66, .55, 0, .07), R(.16, .36, .94, shade(red, .85), -.9, .55, 0, .05), B(.05, .42, .86, '#bfe8fb', .33, .72, 0).rz(.3), T(.17, .035, '#22242c', .1, .84, -.22, 14).ry(PI / 2).rz(.3), B(1.96, .08, 1.0, '#f6efe0', 0, .36, 0), S(.09, '#fff3a8!', .98, .48, .32, 1), ...wheels); body.scale.setScalar(1.15); const car = G(body); s.add(car); car.add(pal.root);
    const splash = N(20, i => { const o = S(.06 + (i % 3) * .03, '#e9fbff!', 0, 0, 0, 0); s.add(o); return o; });
    const steps = N(9, i => { const d = 2 + i * 4.4, o = B(.22, .03, .12, '#ffd23f!', XD(d) - .95, YR(XD(d) - .95) + .04, .66, NC).rz(ANG); s.add(o); return o; });
    const banner = firmSign(s, 'OPTIVER', 'Runaway car #234', 0, 3, 2, { bg: '#14233f', frame: '#ffffff' });
    // ---- the car's time in seconds, and the runner's speed. Each move: [start, finish, from, to, speed]
    const q7 = w(7, 'try'), M = [[w(2, 'Every') - .3, s.u[1].e, 0, 4, 0], [s.u[2].s - .1, s.u[2].s + .35, 4, 0, 0], [w(3, 'notice') - .5, w(3, 'seconds') + .15, 0, 3, 0],
      [q7, w(7, 'lake') + .5, 3, TL, 40 / (TL - 3)], [s.u[7].s - .05, s.u[7].s + .4, TL, 3, 6.25], [w(8, '5') - .4, w(8, '12.5') + .2, 3, 5, 6.25], [s.u[8].s, w(9, '18') + .1, 5, 6, 6],
      [s.u[9].s, s.u[9].s + .4, 6, 4, -1], [s.u[9].s + .4, w(10, 'curve') + .4, 4, TL, -1], [w(10, 'curve') + .5, w(10, '6'), TL, 6, -1], [s.u[10].s - .05, s.u[10].s + .35, 6, 3, 5], [s.u[10].s + .4, s.u[10].e + .2, 3, 10, 5], [s.u[11].s - .1, s.u[11].s + .3, 10, 3, 6], [s.u[11].s + .3, w(12, '6') + .6, 3, 6, 6]];
    s.my = { state: t => { let T_ = 0, v = 0, m = -1; for (let i = 0; i < M.length; i++) { const [a, b, f, to, sp] = M[i]; if (t < a) break; T_ = lerp(f, to, i === 8 || i === 11 ? cl((t - a) / (b - a)) : eio((t - a) / (b - a))); v = sp; m = i; } const car = T_ * T_ / 2, run = v < 0 ? car : v * Math.max(0, T_ - 3); return { T: T_, v, m, car, run: Math.min(run, 40.5) }; }, sweep: [M[8][0], M[8][1]], q: s.u[12].s - .55 };
    s.labA = t => 1 - cl((t - s.my.q) / .3);
    s.sfx.push({ n: 'whoosh', t: M[0][0], g: .3 }, { n: 'wrong', t: w(3, 'seconds') + .2, g: .2 }, { n: 'pop', t: w(7, '6.7'), g: .4 }, { n: 'pop', t: w(8, '6.25'), g: .4 }, { n: 'ding', t: w(9, '6#2'), g: .4 }, { n: 'splash', t: M[11][1] - .9, g: .8 }, { n: 'coin', t: w(12, '6') + .5, g: .4 }, { n: 'horn', t: s.my.q, g: .25 });
    const qx = XD(18);
    orbit(s, [[{ t: 0 }, { at: [0, 3, 2], az: 0, el: 0, h: 10.6, fov: 34 }, 0], [{ t: .95 }, { at: [-.15, -.55, 0], az: 0, el: 5, h: 17.8, fov: 30 }, 1.6], ['7+-.8', { at: [.05, .45, 0], az: 0, el: 4, h: 18.6, fov: 30 }, 1.0],
      [{ t: s.my.q }, { at: [qx - .75, YR(qx) + 1.1, .25], az: 6, el: 9, h: 6.8, fov: 30 }, .9]], .12);
    const eyes = V3(0, 0, 0);
    return t => {
      banner(t); const st = s.my.state(t), quip = eio((t - s.my.q) / .9);
      let cx = XD(st.car), cy = YR(cx), rot = ANG, sunk = 0; if (cx > 3.45) { sunk = cl((cx - 3.45) / 1.4); cy = YR(3.45) - 1.05 * ei(sunk); rot = ANG - .45 * sunk; cx = 3.45 + Math.min(1.6, (cx - 3.45) * .75); }
      car.position.set(cx, cy, .1); car.rotation.z = rot; wheels.forEach(o => o.rotation.z = -XD(st.car) / .27);
      splash.forEach((o, j) => { const at = M[11][1] - .9, k = t - at; const r = rng('sp' + j), a = r() * TAU; o.visible = k > 0 && k < .9 && t < M[12][0]; if (o.visible) o.position.set(4.5 + cos(a) * (.4 + r()) * k, -3 + (2.5 + r() * 2.5) * k - 5 * k * k, .5 + sin(a) * k); });
      // the passenger sits in the car and turns to us at the end
      eyes.set(...s.cams.path(t).eye); pal.root.scale.setScalar(.8); pal.root.position.set(-.2, .07, .23); pal.root.rotation.set(0, lerp(1.35, .45, quip), 0); pal.root.updateMatrixWorld(true); pose(pal, t, { base: 'sit', seat: .5, arm: t > s.my.q ? 'shrug' : t > M[11][0] && t < M[12][0] ? 'headhold' : 'rest', lookW: t > s.my.q ? eyes : null });
      // you: on your phone, then running, then hanging on to the car
      let rx = XD(st.run) - 1.22; const caught = st.run >= st.car - .05 && st.T > 3.05, running = t > s.u[3].s && !(t > w(12, '6') + .6); const noticed = t > w(3, 'seconds') + .15;
      if (t >= M[12][1]) rx = XD(st.run) - 1.22; rx = Math.min(rx, 2.8);
      u.root.scale.setScalar(1.08); u.root.position.set(rx, YR(rx), .5); u.root.rotation.set(0, noticed ? 1.45 : -1.1, 0); u.root.updateMatrixWorld(true);
      if (t > s.u[3].s - .1) { const moving = (M.some(([a, b, , , v]) => v && t >= a && t < b)) || (t < s.M.q); const done = t > w(12, '6') + .6; pose(u, t, { arm: done ? (t > s.my.q ? 'hold' : 'cheer') : 'run', base: done ? 'stand' : 'run', baseT: moving ? 0 : t - .13, armT: moving ? 0 : t - .12, x: done ? 'happy' : st.v === 5 && sunk > 0 ? 'cry' : caught ? 'happy' : 'scared', lookW: null }); }
      steps.forEach((o, i) => { const a = w(4, 'running') + i * .14; o.visible = t > a && t < s.u[6].s; });
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, st = s.my.state(t), carP = [Math.min(XD(st.car), 3.5), YR(Math.min(XD(st.car), 3.5)) + 1.75, .5];
    // how fast the car is going, the lake and the head start
    if (past('2') && !past('7')) { const n = Math.floor(st.T + .02); if (n > 0) k.tag(`${n} m/s`, carP, 'b', { z: 56, dx: 20 }); }
    { const q = on('3@40', .5) * (past('7') ? 0 : 1); if (q > 0) { const a = [XD(0), YR(XD(0)) - .8, 1], b = [XD(40), YR(XD(40)) - .8, 1]; k.dim(a, b, '40 m', 'g', { k: q, z: 58 }); k.tag('lake', [3.9, -3.35, 1.3], 'b', { k: q, z: 52 }); } }
    if (past('3@notice') && !past('7')) { const n = Math.min(3, Math.floor(st.T + .05)); k.tag(t > s.wt(3, 'seconds') + .15 ? '3 s gone' : `${n} s`, [-2.9, 2.1, .5], 'r', { k: on('3@notice', .3), z: 58 }); }
    if (past('4@same') && !past('7')) k.tag('one speed: ?', P([-.9, YR(-.9) + 1.0, .7]), 'g', { k: on('4@same', .3), z: 54, dx: 40 });
    if (!past('7')) return;
    // ---- the chart: the speed you need, straight above the spot where you'd catch it
    const pt = (d, v) => [XD(d), YC(v), 0], need = d => { const T_ = Math.sqrt(2 * d); return d / (T_ - 3); };
    { const e = on('7', .35), A = P(pt(5, 8.4)), Z = P(pt(44, 5.25)); g.save(); g.globalAlpha *= e; rr(g, A[0], A[1], Z[0] - A[0], Z[1] - A[1], 26); g.fillStyle = 'rgba(255,255,255,.93)'; g.fill(); g.restore(); const a = pt(7, 5.5), b = pt(42, 5.5), c = pt(7, 8.3); k.line(a, b, 's', 5, { a: e }); k.line(a, c, 's', 5, { a: e }); k.tag('speed you need (m/s)', [XD(25), YC(8.1), 0], 's', { z: 44, k: e, plain: true }); }
    { const [s0, s1] = s.my.sweep, q = cl((t - s0) / (s1 - s0)); if (q > 0) { const Tm = lerp(4, TL, q), pts = N(41, i => { const T_ = lerp(4, Tm, i / 40); return pt(T_ * T_ / 2, T_ * T_ / 2 / (T_ - 3)); }); k.path(pts, 'b', 11); if (t > s0 && t < s.wt(10, '6')) { const p = P(pt(st.car, need(st.car))); k.disc('', p[0], p[1], 15, 'g'); } } }
    const dot = (d, v, label, at, c, dx, dy) => { const q = cl((t - at + .05) / .3); if (q <= 0) return; const A = [XD(d), YR(XD(d)) + .1, 0]; const p = P(pt(d, v)), r = P(A); k.seg(p[0], p[1], p[0], lerp(p[1], r[1], eo(q)), c, 4, { dash: [10, 12], a: .8 }); k.disc('', p[0], p[1], 17, c, { k: q }); k.tag(label, p, c, { k: q, z: 58, dx, dy }); };
    dot(40, need(40), '6.7', s.wt(7, '6.7'), 'b', 0, -62); dot(12.5, 6.25, '6.25', s.wt(8, '6.25'), 'b', -40, -66); dot(18, 6, '6', s.wt(9, '6#2'), 'g', 34, 62);
    if (past('10@bottom')) { const p = P(pt(18, 6)); const e = on('10@bottom', .4); k.pts(N(25, i => [p[0] + cos(i / 24 * TAU) * 38, p[1] + sin(i / 24 * TAU) * 38]), 'g', 8, { a: e }); }
    // what's happening on the road right now
    const tagCar = (str, c, q) => k.tag(str, [XD(st.car) + .2, YR(XD(st.car)) - .75, 1], c, { k: q, z: 52 });
    if (past('8@5') && !past('9')) tagCar(past('8@2') ? '12.5 m · ran 2 s' : past('8@12.5') ? '5 s · 12.5 m' : '5 s', 'b', on('8@5', .3));
    if (past('9@6') && !past('10')) tagCar(past('9@3') ? '18 m · ran 3 s' : past('9@18') ? '6 s · 18 m' : '6 s', 'g', on('9@6', .3));
    if (past('11') && !past('12')) { const a = P([XD(8), YC(5.75), 0]), b = P([XD(40), YC(5.75), 0]), q = on('11@slower', .4); k.seg(a[0], a[1], lerp(a[0], b[0], q), a[1], 'r', 8, { dash: [18, 14] }); if (q > 0) k.tag('too slow', [XD(32), YC(6.75) , 0], 'r', { k: q, z: 54 }); const c = P([3.8, -1.7, .5]); k.cross(c[0], c[1], 46, 'r', on('11@never', .4)); }
    if (past('12@6')) k.tag('caught at 18 m', [XD(18), YR(XD(18)) - 1, 1], 'g', { k: on('12@6', .3), z: 56 });
  },
});

// ------------------------------------------------------------------ 239 · tide coming in. Heights are in metres: the sea starts at 0, the way home is a ridge of sand 2.5 high
const PX = .1, PZ = 2.5;   // the depth post
F.QQ239 = lesson({
  skin: pill(SK.night), n: 13, ask: 4, feats: ['Brainteasers', 'Mental maths', 'Interview questions'], music: 'surf*.55', mood: 'sea', look: { vig: .1, bloom: .08, fogm: 0, bgt: [.22, .5, .86], bgb: [.8, .92, 1] }, cy: [830, 930, 690], y0: 1050, rowH: 60, rowZ: 48,
  facts: [['2@36', 'walk back', '36 min', 'g'], ['3@6', 'tide', '6 m in 6 h', 'b'], ['3@2.5', 'cut off at', '2.5 m', 'r']],
  work: [['6@1', '{s|1 m an hour? not how tides go}'], ['8@half', 'each hour: ½ m, ', '8@1', '1 m, ', '8@1.5', '1½ m'], ['9@40', '2 h 00, then 1 m = {b|40 min}'], ['10@Take', '2 h 40 − 36 min = ', '10@4', '{g|2 h 04}']], answer: ['11@2', '2 hours and 4 minutes'],
  cast: { u: ['s2 h:pony/brown t:tee/yellow l:navy f:white lash nomark', 0, 0, 0, { arm: 'rest' }], s: ['s6 h:crop/grey t:stripe/red l:navy f:brown mo:grey hat:bucket/#f4efe2 nomark', 0, 0, 0, { base: 'sit', seat: .5, arm: 'rest' }] },
  acts: { 1: 'u:smile, s:smile', 2: 'u:happy, s:happy', 3: 'u:worry+think@cut, s:smile', 4: 'u:think+chin', 6: 'u:smile+think', 7: 'u:worry', 8: 'u:think+chin', 9: 'u:focus+count', 11: 'u:happy', 12: 's:smug' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, { u, s: man } = s.P; const sand = '#f0d29a', dk = '#d9b374';
    const ridge = (hb, ht, h, len, c) => poly([[-hb, 0], [hb, 0], [ht, h], [-ht, h]], len, c, 0, 0, 0, NC).ry(PI / 2);
    const L = [ridge(1.5, .62, 2.5, 5.6, sand).at(-.6, 0, 0), B(5.6, .02, .5, dk, -.6, 2.5, 0, NC), C(1.35, 2.3, 2.72, sand, 2.9, 0, -.1, 28), C(1.3, 1.36, .05, '#f8dfac', 2.9, 2.7, -.1, 28), B(7, 3.45, 4.6, dk, -6.85, 0, -.6, NC), B(7, .1, 4.6, sand, -6.85, 3.45, -.6, NC), poly([[-.75, 0], [.45, 0], [.45, 2.5], [-.75, 3.5]], 1.3, sand, -3.6, 0, 0, NC)];
    { const r = rng('pebble'); for (let i = 0; i < 30; i++) { const x = -3 + r() * 5.2, y = .2 + r() * 2.1; L.push(S(.04 + r() * .05, i % 3 ? '#fff0d0' : '#b9885a', x, y, lerp(1.52, .64, y / 2.5), 0)); } }
    // the beach hut, and grass on the shore
    L.push(G(B(1.5, 1.15, 1.1, '#ffffff', 0, 0, 0), ...[-2, 0, 2].map(i => B(.22, 1.15, 1.12, '#2f86d6', i * .26, 0, 0)), poly([[-.9, 0], [.9, 0], [0, .65]], 1.3, '#e0483a', 0, 1.15, 0), B(.4, .7, .03, '#7a4a2a', 0, 0, .57)).at(-5.0, 3.55, -1.6), ...N(9, i => C(0, .09, .35, '#7fae52', -3.9 - (i % 5) * .42, 3.55, .2 + (i % 3) * .45, 5)));
    s.add(fuse(G(L)));
    s.add(B(90, .1, 80, '#e6c488', 0, -.3, -20, NC), ...[[-12, -30, 4], [13, -34, 5.5], [2, -44, 3.5]].map(([x, z, r]) => G(S(r, '#6f9a86', 0, 0, 0, 1).sc(1.8, .6, 1)).at(x, 0, z)), PR.cloud(-7, 9, -22, 1.6), PR.cloud(5, 11, -26, 2.1), PR.cloud(12, 7, -30, 1.5));
    const yacht = G(poly([[-.8, .3], [-.5, 0], [.5, 0], [.8, .3]], .4, '#ffffff'), C(.03, .03, 1.5, '#8a5a35', 0, .3, 0, 6), poly([[.04, .45], [.8, .45], [.04, 1.75]], .03, '#ff6f59'), poly([[-.04, .45], [-.55, .45], [-.04, 1.55]], .03, '#fff4df')).at(2, 0, -9); s.add(yacht);
    const sea = B(90, 4, 80, '#12649f', 0, -4, -20, NC); s.add(sea); const foam = N(34, i => { const o = B(.34 + (i % 4) * .12, .02, .07, '#f2fcff!', 0, 0, 0, NC); s.add(o); return o; });
    // the depth post: a mark every half metre, red where you're cut off
    s.add(G(B(.3, 3.35, .18, '#fffaf0', 0, 0, 0), ...N(6, i => B(.42, .08, .22, i === 4 ? '#e0263a' : '#232838', 0, (i + 1) * .5 - .035, 0)), B(.3, .08, .24, '#e0263a', 0, 3.35, 0)).at(PX, 0, PZ));
    const gain = B(.4, 1, .22, '#ffd23f!', PX, 0, PZ + .01, NC); s.add(gain);
    // the clock on its pole
    const CK = [-3.9, 5.7, -.4], hand = (len, th, c) => G(B(th, len, .04, c, 0, -.04, 0, NC)).at(CK[0], CK[1], CK[2] + .25), mh = hand(.66, .055, '#1c5cff'), hh = hand(.44, .09, '#232838'); s.add(C(.07, .07, 1.6, '#8a93a8', CK[0], 3.5, CK[2] - .12, 8), C(.92, .92, .14, '#232838', 0, -.07, 0, 30).rx(PI / 2).at(CK[0], CK[1], CK[2]), C(.8, .8, .16, '#fffdf4!', 0, -.08, 0, 30).rx(PI / 2).at(CK[0], CK[1], CK[2] + .01), ...N(12, i => B(.05, .14, .03, '#232838', CK[0] + sin(i * TAU / 12) * .66, CK[1] + cos(i * TAU / 12) * .66 - .07, CK[2] + .2, NC).rz(-i * TAU / 12)), mh, hh, S(.08, '#e0263a', CK[0], CK[1], CK[2] + .3, 1));
    // the deckchair
    s.add(G(rod([-.42, 0, 0], [.34, .62, 0], .04, '#a8703f'), rod([.42, 0, 0], [-.55, 1.05, 0], .04, '#a8703f'), B(.6, .05, .1, '#e0483a', 0, .38, 0)).at(3.18, 2.72, -.5), G(B(.72, .06, .55, '#e0483a', 0, .3, 0), B(1.15, 1.35, .06, '#ffffff', 0, .34, -.3).rx(-.22), ...[-1, 0, 1].map(q => B(.17, 1.33, .07, '#e0483a', q * .42, .35, -.29).rx(-.22))).at(3.3, 2.72, -.2));
    const banner = firmSign(s, 'FLOW TRADERS', 'Tide coming in #239', 0, 5, 5, { bg: '#0f2036', frame: '#ffffff' });
    // ---- the sea level and the clock's minutes
    const key = (a, v, d = .5) => [[a, v], [a + d, v]]; const chain = L_ => { const K = [[0, 0]]; let v = 0; for (const [a, to, d = .5] of L_) { K.push([a, v], [a + d, to]); v = to; } return path(K); };
    const q = s.u[11].s - .6, qa = s.u[3].s;
    const lvl = chain([[w(3, '6') - .2, 1, 1.0], [w(3, '2.5') - .3, 2.62, .8], [qa - .6, 0, .7], [w(6, '1'), 1, .5], [w(6, '2'), 2.5, .8], [s.u[6].s, 0, .6], [w(8, 'half') - .1, .5, .7], [w(8, '1') - .1, 1.5, .7], [w(8, '1.5') - .1, 3, .8], [s.u[8].s + .1, 1.5, .7], [w(9, '40') - .5, 2.5, 1.0], [w(10, '36') - .1, 1.6, .9], [w(11, 'stay'), 2.5, Math.max(1.2, w(11, '4') + .6 - w(11, 'stay'))], [q, 3.3, 1.1]]);
    const min = chain([[w(6, '1'), 60, .5], [w(6, '2'), 150, .8], [s.u[6].s, 0, .6], [w(8, 'half') - .1, 60, .7], [w(8, '1') - .1, 120, .7], [w(8, '1.5') - .1, 180, .8], [s.u[8].s + .1, 120, .7], [w(9, '40') - .5, 160, 1.0], [w(10, '36') - .1, 124, .9], [w(11, 'stay'), 160, Math.max(1.2, w(11, '4') + .6 - w(11, 'stay'))], [q, 200, 1.1]]);
    // you: out to the sandbar at the start, home again for the answer
    const ux = path([[w(2, "you've") - .4, -3.3], [w(2, 'takes'), 1.95], [w(11, 'stay'), 1.95], [Math.max(w(11, 'stay') + 1.2, w(11, '4') + .6), -3.6]]);
    s.my = { lvl, min, ux, q }; s.labA = t => 1 - cl((t - q) / .3);
    s.sfx.push({ n: 'splash', t: w(3, '2.5'), g: .4 }, { n: 'wrong', t: w(7, 'way'), g: .3 }, { n: 'bubble', t: w(8, 'half'), g: .4 }, { n: 'bubble', t: w(8, '1'), g: .4 }, { n: 'bubble', t: w(8, '1.5'), g: .5 }, { n: 'tick', t: w(10, '36'), g: .5 }, { n: 'splash', t: q + .5, g: .5 });
    orbit(s, [[{ t: 0 }, { at: [0, 5, 5], az: 0, el: 0, h: 10.6, fov: 34 }, 0], [{ t: .95 }, { at: [-.35, 2.5, 0], az: 0, el: 17, h: 17.2, fov: 30 }, 1.6], ['6+-.5', { at: [-.35, 3.0, 0], az: 0, el: 16, h: 18.2, fov: 30 }, 1.0], ['11+-.3', { at: [-.45, 2.9, 0], az: 0, el: 19, h: 18, fov: 30 }, .9],
      [{ t: q }, { at: [3.25, 3.7, 0], az: -9, el: 11, h: 5.2, fov: 30 }, 1.0]], .12);
    const eyes = V3(0, 0, 0);
    return t => {
      banner(t); const h = lvl(t) + .012 * sin(t * 2.3), m = min(t); sea.position.y = h - 4;
      foam.forEach((o, i) => { const r = rng('fm' + i); o.position.set(-3.2 + r() * 10 + .12 * sin(t * 1.3 + i), h + .03, -3 + r() * 9); });
      mh.rotation.z = -m / 60 * TAU; hh.rotation.z = -m / 720 * TAU; yacht.position.set(2 + .3 * sin(t * .2), h, -9); yacht.rotation.z = .04 * sin(t * 1.4);
      const g0 = s.wt(8, 'half') - .1; gain.visible = t > g0 && t < s.u[9].s; if (gain.visible) { const lo = t < s.wt(8, '1') - .1 ? 0 : t < s.wt(8, '1.5') - .1 ? .5 : t < s.u[8].s ? 1.5 : 1.5, hi = t < s.u[8].s ? Math.min(h, 3) : 2.5; gain.position.y = lo; gain.scale.y = Math.max(.01, hi - lo); }
      eyes.set(...s.cams.path(t).eye); const x = ux(t), moving = abs(ux(t + .05) - x) > .005, dir = ux(t + .05) > x ? 1 : -1; const gy = x < -3.15 ? 2.5 + cl((-3.15 - x) / 1.2) * 1.05 : x > 1.7 ? lerp(2.52, 2.73, cl((x - 1.7) / .4)) : 2.52;
      u.root.scale.setScalar(.95); u.root.position.set(x, gy, x > 1.7 ? .35 : 0); u.root.rotation.set(0, moving ? dir * 1.5 : .25, 0); u.root.updateMatrixWorld(true); if (moving) pose(u, t, { base: 'walk', arm: 'rest', lookW: null });
      const quip = eio((t - q) / .9); man.root.scale.setScalar(.9); man.root.position.set(3.3, 2.62, -.05); man.root.rotation.set(0, lerp(-.25, -.1, quip), 0); man.root.updateMatrixWorld(true); pose(man, t, { base: 'sit', seat: .5, arm: t > s.u[11].s - .1 ? 'wave' : 'rest', armT: s.u[11].s, lookW: t > q ? eyes : null });
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, m = s.my.min(t), h = s.my.lvl(t);
    // the post under the water, seen through it
    if (t > 1.4 && t < s.my.q && h > .15) { k.line([PX, 0, PZ], [PX, Math.min(h, 3.35), PZ], '#dff3ff', 26, { a: .3, casing: null, cap: 'butt' }); for (let i = 1; i <= 6; i++) if (i * .5 < h) k.line([PX - .21, i * .5, PZ], [PX + .21, i * .5, PZ], i === 5 ? '#ff8080' : '#eaf8ff', 8, { a: .75, casing: null }); }
    // the post's marks, the cut off line and the walk home
    if (past('3')) { const q = on('3@6', .4); for (const v of [.5, 1.5]) k.tag(`${v} m`, [PX - .3, v, PZ], 's', { k: q, z: 44, al: 'right' }); k.tag('2.5 m: cut off', [PX + .3, 2.5, PZ], 'r', { k: on('3@2.5', .3), z: 46, al: 'left', dy: 6 }); }
    if (past('2@36')) { const a = [-3.3, 2.55, .75], b = [2.0, 2.55, .75]; k.dim(a, b, '36 min walk', 'g', { k: on('2@36', .6), z: 52, at: .42, dy: -30 }); }
    // the time on the clock
    { const q = past('6@1') ? on('6@1', .3) : 0; if (q > 0) { const mm = Math.round(m); k.tag(`${Math.floor(mm / 60)} h ${String(mm % 60).padStart(2, '0')}`, [-3.9, 4.45, .3], 'w', { k: q, z: 56 }); } }
    if (past('6@2') && !past('7@work')) k.tag('2½ h − walk?', [1.0, 5.4, 0], 'w', { z: 60, k: on('6@2', .3) });
    if (past('6@2') && !past('7@start')) { const p = P([1.0, 5.4, 0]); k.cross(p[0], p[1], 56, 'r', on('7@work', .4)); }
    // ---- the tide, hour by hour: six bars in twelfths
    if (past('7@start')) { const fade = 1 - cl((t - s.u[9].s) / .3); if (fade <= 0) return; g.save(); g.globalAlpha *= fade; const H = [.5, 1, 1.5, 1.5, 1, .5], Y0 = 4.6, U = .95, bx = i => -1.95 + i * 1.12, quad = (x0, x1, y0, y1, c, a, fill) => k.pts([[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => P([x, y, 0])), c, 6, { a, close: 1, fill }); const lit = [s.wt(8, 'half'), s.wt(8, '1'), s.wt(8, '1.5')];
      H.forEach((v, i) => { const q = cl((t - s.wt(7, 'start') - i * .16) / .4); if (q <= 0) return; const on_ = i < 3 && t >= lit[i] - .05; quad(bx(i) - .46, bx(i) + .46, Y0, Y0 + v * U * eo(q), on_ ? 'b' : 's', on_ ? .95 : .7, on_ ? '#2f9be8' : 'rgba(30,42,70,.75)'); if (on_) k.tag(['½ m', '1 m', '1½ m'][i], [bx(i), Y0 + v * U, 0], 'w', { z: 48, dy: -36, k: cl((t - lit[i]) / .3) }); if (i < 3) k.tag(`h${i + 1}`, [bx(i), Y0 - .3, 0], 's', { z: 40, plain: false }); });
      const two = cl((t - s.wt(9, '40') + .45) / .9); if (two > 0) { quad(bx(2) - .46, bx(2) + .46, Y0, Y0 + 1.0 * U * two, 'g', 1, '#ffca45'); k.tag('40 min', [bx(2) + .9, Y0 + .55, 0], 'g', { k: two, z: 52, al: 'left' }); }
      g.restore();
      if (past('9@more') && !past('10')) k.tag('1 m to go', [PX - .3, 2.15, PZ], 'g', { k: on('9@more', .3), z: 50, al: 'right' });
    }
    if (past('10@4') && !past('11@stay')) k.tag('leave now', [2.3, 4.6, 0], 'g', { k: on('10@4', .3), z: 56 });
  },
});

// ------------------------------------------------------------------ 386 · lost robots. An endless line across a salt flat. A step is .95 along it; one starts at step 0, the other at step 4
const CW = .95, part = x => Math.min(1, x), slow = u => u <= 0 ? 0 : Math.floor(u / 2) + eio(part(u - 2 * Math.floor(u / 2))), fast = u => Math.floor(u) + eio(u - Math.floor(u));
const cellA = u => u <= 7 ? slow(u) : 4 + fast(u - 7), cellB = u => 4 + slow(u);
const chute = () => { const c = ['#ff6a3d', '#fff3e0']; return G(...N(10, i => poly([[0, 0], [.82, -.27], [.82, .27]], .07, c[i % 2], 0, 0, 0, NC).rx(-PI / 2).ry(i * TAU / 10).at(0, .05 + (i % 2) * .004, 0)), S(.22, '#ff6a3d', 0, .07, 0, 1).sc(1, .45, 1), ...[-.5, .1, .6].map(x => rod([x, .08, .3], [x * .3 + .5, .05, .85], .012, '#6a5a55'))); };
const canopy = () => G(...N(8, i => poly([[-.02, .55], [-.34, 0], [.34, 0]], .05, i % 2 ? '#ff6a3d' : '#fff3e0', 0, 0, 0, NC).rx(-.95).at(0, 0, .62).ry(i * TAU / 8)).map(o => G(o)), S(.2, '#ff6a3d', 0, .42, 0, 1).sc(1.6, .7, 1.6), ...[-1, 1].map(q => rod([q * .62, .08, 0], [q * .2, -.75, 0], .012, '#4a4050')));
const bot = () => {
  const steel = '#b9c6d8', dk = '#4a5672', legs = [-1, 1].map(q => G(B(.15, .42, .17, dk, 0, -.42, 0), B(.24, .11, .34, '#2f3850', 0, -.5, .06)).at(q * .19, .5, 0)), arms = [-1, 1].map(q => G(B(.12, .46, .14, dk, q * .06, -.44, 0), S(.09, steel, q * .06, -.47, 0, 1)).at(q * .42, 1.04, 0));
  const eyes = [-1, 1].map(q => S(.075, '#7ff6ff!', q * .14, 1.55, .27, 1)), jaw = B(.26, .045, .03, '#232838', 0, 1.36, .27), lamp = S(.085, '#8a93a8', 0, 1.95, 0, 1);
  const g = G(...legs, ...arms, R(.72, .62, .5, steel, 0, .48, 0, .1), B(.34, .2, .02, '#2f3850', 0, .72, .255), R(.66, .5, .52, '#dbe5f2', 0, 1.22, 0, .14), B(.5, .2, .02, '#232838', 0, 1.45, .262), ...eyes, jaw, C(.02, .02, .2, dk, 0, 1.72, 0, 6), lamp);
  Object.assign(g, { legs, arms, eyes, jaw, lamp }); return g; };
F.QQ386 = lesson({
  skin: pill(SK.dark), n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], music: 'lofi*.65', mood: 'dawn', look: { bgt: [.2, .24, .52], bgb: [1, .66, .52], vig: .16, bloom: .24 }, cy: [830, 960, 690], y0: 1012, rowH: 58, rowZ: 46,
  facts: [['3@same', '', 'same program', 'g'], ['3@see', '', 'no talking', 'r'], ['4@left', '', 'step, wait, check', 'b']],
  work: [['7@same#2', 'same moves: {r|same gap}'], ['8@walk', 'both: step, rest, step, rest'], ['10@parachute', 'parachute? {g|step every time}'], ['11@twice', '2× as fast, so it {n|catches up}']], answer: ['12@walk', 'walk slow, then walk fast'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // ---- the salt flat, the line with a mark at every step, and mesas far off
    s.add(B(300, .2, 160, '#bfa3b0', 0, -.2, -60, NC));
    { const r = rng('salt'), L = []; for (let i = 0; i < 260; i++) { const x = -14 + r() * 42, z = r() < .75 ? -1 - r() * 14 : 1.2 + r() * 8, a = r() * PI; L.push([.5 + r() * .7, .006, .035, '#a5899a', x, 0, z, a]); } s.add(bake(L, NC)); }
    s.add(B(120, .02, .66, '#6d5c7a', 10, 0, 0, NC), bake(N(100, i => [.07, .012, .66, '#fff6ee', (i - 40) * CW + CW / 2, .02, 0]), NC));
    s.add(...[[-20, -42, 7, 4], [-6, -55, 10, 6], [12, -48, 6, 3.5], [27, -52, 11, 7], [44, -46, 8, 4]].map(([x, z, W_, h], i) => G(C(W_ * .42, W_ * .55, h, i % 2 ? '#8a5f86' : '#9d6d8c', 0, 0, 0, 7)).at(x, -.2, z)), S(3.2, '#ffd9a0!', 9, 2.2, -70, 2));
    const chutes = [0, 4].map(c => { const o = chute().at(c * CW, .05, .05).rx(.18).sc(1.02); s.add(o); return o; }), air = [0, 4].map(c => { const o = canopy().sc(1.15); s.add(o); return o; }), held = chute().sc(.56); s.add(held);
    const bots = [bot(), bot()]; bots.forEach(b => b.scale.setScalar(1.18)); s.add(...bots);
    const beams = [0, 1].map(() => { const o = C(.12, .55, .5, '#7ff6ff@.45!', 0, 0, 0, 14, NC); s.add(o); return o; });
    const banner = firmSign(s, 'GOOGLE', 'Lost robots #386', 2 * CW, 5, 3, { bg: '#101a30', frame: '#ffffff' });
    // ---- walking. u counts beats of the program; before that they only shuffle on the spot
    const U = path([[0, 0]]), line = K => t => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };
    const meetT = Math.max(w(11, 'catch') + .7, s.u[10].e), r0 = s.u[11].s, q = s.u[12].s - .55;
    const u = line([[w(8, 'walk') - .1, 0], [s.u[7].e + .2, 4], [s.u[8].s, 4.4], [w(9, 'parachute'), 7], [w(10, 'step'), 7], [w(11, 'twice'), 9.5], [meetT, 14], [r0 - .05, 14], [r0 + .25, 0], [w(12, 'parachute') + .1, 7], [s.u[11].e + .25, 14]]);
    // the shuffle: the same move for both, in steps
    const off = chain_([[w(4, 'left') - .1, -1], [w(4, 'right') - .1, 0], [s.u[6].s + .1, 1], [w(7, 'thing') - .1, 0], [w(7, 'same#2') - .2, -1], [w(7, 'apart') - .1, 0]]);
    const gapX = t => { const v = u(t); const b = (cellB(v) + off(t)) * CW; return [Math.min((cellA(v) + off(t)) * CW, b - 1.2), b]; };
    s.my = { u, off, gapX, q, meetT }; s.labA = t => 1 - cl((t - q) / .3);
    const mid = t => { const v = u(t), a = v <= 7 ? v / 2 : v - 3, b = 4 + v / 2; return (a + Math.max(b, a + 1)) / 2 * CW; };
    s.sfx.push({ n: 'swoop', t: w(2, 'land') - .5, g: .4 }, { n: 'thud', t: w(2, 'line'), g: .5 }, { n: 'beep', t: w(4, 'check'), g: .35 }, { n: 'ding', t: w(9, 'parachute'), g: .5 }, { n: 'beep', t: w(10, 'step'), g: .35 }, { n: 'coin', t: meetT, g: .5 }, { n: 'beep', t: q + .3, g: .3 });
    const base = orbit(s, [[{ t: 0 }, { at: [2 * CW, 5, 3], az: 0, el: 0, h: 10.6, fov: 34 }, 0], [{ t: .95 }, { at: [2 * CW, 1.35, 0], az: 0, el: 13, h: 12.2, fov: 30 }, 1.6], ['7+-.6', { at: [2 * CW, .95, 0], az: 0, el: 14, h: 11.6, fov: 30 }, .9],
      [{ t: q }, { at: [2 * CW, 1.18, .2], az: 13, el: 9, h: 6.6, fov: 30 }, .9]], .12);
    // the camera slides along with them
    s.cams.path = t => { const c = base(t), [a, b] = gapX(t), dx = lerp((mid(t) - 2 * CW) * cl((t - w(8, 'walk')) / .5), (a + b) / 2 - 2 * CW, eio((t - q) / .8)); c.eye = [c.eye[0] + dx, c.eye[1], c.eye[2]]; c.look = [c.look[0] + dx, c.look[1], c.look[2]]; return c; };
    return t => {
      banner(t); const [xa, xb] = gapX(t), X = [xa, xb], v = u(t), quip = eio((t - q) / .8), walking = abs(u(t + .06) - v) > .001 || abs(off(t + .06) - off(t)) > .002;
      const land = w(2, 'line') + .1, fall = 1 - eo(cl((t - w(2, 'land') + .7) / (land - w(2, 'land') + .7)));
      bots.forEach((b, i) => {
        const found = i === 0 && v >= 7 && t > s.wt(9, 'parachute') - .05, goes = t > s.wt(8, 'walk') - .1 && t < meetT;
        const stepping = walking && (t < s.wt(8, 'walk') - .1 || (found ? v < 14 : (cellA(v + .06) - cellA(v)) * (i ? 0 : 1) + (cellB(v + .06) - cellB(v)) * i > .001));
        const hop = stepping ? abs(sin(t * (found ? 15 : 10))) : 0, turn = goes ? .75 : t > q ? (i ? -.5 : .5) : 0;
        b.position.set(X[i], fall * 6.5 + hop * .1, 0); b.rotation.set(0, turn, 0);
        b.legs.forEach((l, j) => l.rotation.x = stepping ? (j ? 1 : -1) * .55 * sin(t * (found ? 15 : 10)) : 0); b.arms.forEach((a, j) => { a.rotation.x = stepping ? (j ? -1 : 1) * .6 * sin(t * (found ? 15 : 10)) : 0; a.rotation.z = 0; });
        const blink = (t * .8 + i * 0) % 3 < .08; b.eyes.forEach(e => e.scale.y = blink ? .15 : 1);
        const mo = i === 0 ? mouth(s, 'r', t) : 0; b.jaw.scale.y = 1 + 3.2 * mo; b.jaw.position.y = 1.36 - .07 * mo;
        b.lamp.material = b.lamp.material; const lit = found && t > s.wt(10, 'step') - .3; b.lamp.scale.setScalar(lit ? 1.7 + .25 * sin(t * 12) : 1); beams[i].position.set(X[i], 0, .1); beams[i].visible = t > s.wt(4, 'check') - .05 && t < s.wt(4, 'check') + .9;
        air[i].position.set(X[i], fall * 6.5 + 2.9, 0); air[i].visible = fall > .02 && t > w(2, 'land') - .7; bots[i].visible = t > w(2, 'land') - .7; chutes[i].visible = t > land - .1;
      });
      // at the end one of them is holding a parachute
      held.visible = t > q; if (held.visible) { held.position.set((xa + xb) / 2, .68, .6); held.rotation.set(.95, .2, 0); bots[0].arms[1].rotation.x = -1.25; bots[1].arms[0].rotation.x = -.5 - .7 * cl((t - q - .4) / .4); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, [xa, xb] = s.my.gapX(t), v = s.my.u(t);
    const top = x => [x, 2.8, 0];
    if (past('3') && !past('4')) { const q = on('3@same', .3); for (const x of [xa, xb]) k.tag('program A', top(x), 'g', { k: q, z: 52 }); const e = on('3@see', .4); if (e > 0) { const a = P([(xa + xb) / 2, 3.4, 0]), b = P([(xa + xb) / 2, .1, 0]); k.seg(a[0], a[1], a[0], lerp(a[1], b[1], e), 'r', 10, { dash: [22, 18] }); k.cross(a[0], (a[1] + b[1]) / 2, 40, 'r', on('3@talk', .3)); } }
    // the four things they can do
    if (past('4@left') && !past('7')) { [['left', 'left'], ['right', 'right'], ['wait', 'wait'], ['check', 'check']].forEach(([word, label], i) => { const e = on('4@' + word, .25); if (e <= 0) return; const lit = !past('5') && t < s.wt(4, word) + .5; k.tag(label, [2 * CW - 2.1 + i * 1.4, 3.6, 0], lit ? 'g' : 'w', { k: e, z: 54 }); }); }
    // the gap between them
    if (past('7') && t < s.my.meetT - .15 && !past('12')) { const str = past('10@step') ? `gap ${Math.max(0, Math.round((xb - xa) / CW))}` : past('9@same') ? 'same gap: 4' : past('7@distance') ? 'same gap' : ''; const a = [xa, 2.7, 0], b = [xb, 2.7, 0]; k.dim(a, b, str, past('11') ? 'n' : 'b', { k: on('7@stay', .4), z: 56, dy: -52 }); }
    if (past('7@change') && !past('8')) k.tag('change just one', [xa, -.65, .6], 'g', { k: on('7@change', .3), z: 56, dx: 70 });
    if (past('8@walk') && !past('10@step') && t < s.u[11].s) { const beat = Math.floor(v) % 2; for (const x of [xa, xb]) k.tag(beat ? 'rest' : 'step', [x, -.55, .6], beat ? 's' : 'w', { z: 50 }); }
    if (past('10@step') && t < s.my.meetT) { k.tag('every beat', [xa, -.55, .6], 'g', { z: 50, k: on('10@step', .3) }); k.tag('step, rest', [Math.max(xb, xa + 2.2), -.55, .6], 's', { z: 50 }); }
    // the other one's parachute
    if (past('9@parachute') && !past('12')) { const p = P([4 * CW, .1, .5]); k.pts(N(33, i => [p[0] + cos(i / 32 * TAU) * 165, p[1] + sin(i / 32 * TAU) * 62]), 'g', 9, { a: on('9@parachute', .3) * (1 - cl((t - s.wt(11, 'twice')) / .3)) }); }
    if (t >= s.my.meetT && t < s.u[11].s) k.tag('together!', [(xa + xb) / 2, 3.1, 0], 'n', { k: cl((t - s.my.meetT) / .3), z: 66 });
    if (past('12') && t > s.u[11].s + .2) { const found = v >= 7; k.tag(found ? 'fast' : 'slow', [xa, 2.8, 0], found ? 'g' : 'w', { z: 58 }); if (v >= 13.9) k.tag('together!', [(xa + xb) / 2, 3.6, 0], 'n', { z: 62 }); }
  },
});
export default F;
function chain_(L_) { const K = [[0, 0]]; let v = 0; for (const [a, to, d = .35] of L_) { K.push([a, v], [a + d, to]); v = to; } return path(K); }
