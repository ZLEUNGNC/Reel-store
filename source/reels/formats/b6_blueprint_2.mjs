// Blueprint: white and cyan lines on blue, everything measured. Runs on core/lesson.mjs
import { G, B, R, C, S, T, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, rod, setRod, tube, lathe } from '../../core/base2.mjs';
import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const grid = (g, W, H) => { g.fillStyle = '#0c3474'; g.fillRect(0, 0, W, H); for (let i = 0; i <= 60; i++) { g.strokeStyle = i % 5 ? 'rgba(160,210,255,.09)' : 'rgba(160,210,255,.2)'; g.lineWidth = i % 5 ? 1.5 : 2.5; g.beginPath(); g.moveTo(i * W / 60, 0); g.lineTo(i * W / 60, H); g.moveTo(0, i * H / 60); g.lineTo(W, i * H / 60); g.stroke(); } };
const edge = (a, b, r = .02, c = '#cfeaff!') => rod(a, b, r, c, 5);
const F = {};
const track = K => t => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x] = K[i - 1], [b, y, e = eio] = K[i]; if (t >= a) v = b > a ? lerp(x, y, e(cl((t - a) / (b - a)))) : y; } return v; };
const front = (s, sign, at, d, up, t0 = 1.1) => { const p = [at[0], at[1], at[2] + d]; intro(s, sign, ...p, { up, t0 }); return [{ t: 0 }, { at: p, az: 0, el: 0, h: 7, fov: 30 }, 0]; };
const SIGN = (firm, title) => plate(firm, title, 3.5, 1.75, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .36, lw: .76, fz: .086, res: 560 });
const SKIN = { ...SK.blueprint, scrim: (g, pin) => { SK.blueprint.scrim(g); if (pin <= 0) return; const q = g.createLinearGradient(0, 0, 0, 236); q.addColorStop(0, 'rgba(7,34,86,.96)'); q.addColorStop(.84, 'rgba(7,34,86,.94)'); q.addColorStop(1, 'rgba(7,34,86,0)'); g.save(); g.globalAlpha *= pin; g.fillStyle = q; g.fillRect(0, 0, 1080, 236); g.restore(); } };
const BASE = { skin: SKIN, mood: 'night', look: LOOK, y0: 1002, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'] };
const floor = (s, y = -.05) => s.add(texq(70, 70, grid, 0, y, 0, 0, { glow: 1, res: 32 }).rx(-PI / 2));
const num = (txt, w, h, c = '#0a2f68', bg = '#ffffff', round) => texq(w, h, (g, W, H) => { g.fillStyle = bg; if (round) { g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, TAU); g.fill(); } else g.fillRect(0, 0, W, H); g.fillStyle = c; g.font = `${H * .82}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H * .53); }, 0, 0, 0, 0, { glow: 1, res: 200, cut: !!round });

// ------------------------------------------------------------------ 245 · two ladders in an alley. 1 unit = 1 m. The left wall's face is x = 0, the right wall's x = w. The 3 m ladder goes from the foot of the left wall to the right wall (height A), the 2 m one from the foot of the right wall to the left (height B)
const WA = w => Math.sqrt(9 - w * w), WB = w => Math.sqrt(4 - w * w), WS = 1.2312;
F.QQ245 = lesson({
  ...BASE, n: 15, ask: 4, music: 'heist*.55', cy: [860, 880, 600],
  facts: [['2@3', 'ladder', '3 m', 'b'], ['2@2', 'ladder', '2 m', 'g'], ['3@1', 'cross at', '1 m', 'n']],
  cast: { m: ['s4 h:crop/black t:vest/orange l:navy f:brown hat:hard/yellow mo:black nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 14: 'm:worry+shrug+look>cam', 15: 'm:flat+hold+look>cam' },
  work: [['7@makes', '1/A + 1/B = 1/height', '8@1', ' = {n|1}'], ['9@0.93', 'width 1:  {r|0.93}, not enough'], ['10@1.14', 'width 1.5:  {r|1.14}, too much'], ['12@1.23', 'width 1.23:  {n|1.00}']], answer: ['13@1.23', 'about 1.23 metres'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M;
    s.add(texq(44, 44, grid, 0, 6, -3, 0, { glow: 1, res: 40 })); floor(s, -.42);
    const brick = (W, H) => texq(W, H, (g, X, Y) => { g.fillStyle = '#14509f'; g.fillRect(0, 0, X, Y); g.strokeStyle = 'rgba(190,226,255,.5)'; g.lineWidth = 3; const bh = Y / 18; for (let i = 0; i <= 18; i++) { g.beginPath(); g.moveTo(0, i * bh); g.lineTo(X, i * bh); g.stroke(); for (let x = (i % 2) * X / 4; x <= X; x += X / 2) { g.beginPath(); g.moveTo(x, i * bh); g.lineTo(x, (i + 1) * bh); g.stroke(); } } g.lineWidth = 9; g.strokeStyle = '#cfeaff'; g.strokeRect(0, 0, X, Y); }, 0, 0, 0, 0, { glow: 1, res: 190 });
    const wall = () => G(B(.45, 3.15, .5, '#12479a', 0, 0, 0), brick(.45, 3.15).at(0, 1.575, .256)); const wl = wall(), wr = wall(); s.add(wl, wr); wl.position.x = -.225;
    const ground = B(1, .4, .6, '#0f3f8a'), gl = B(1, .025, .62, '#e4f1ff'); s.add(ground, gl);
    const ladder = (L, c) => G(...[-.14, .14].map(z => rod([0, 0, z], [L, 0, z], .028, c, 8)), ...N(Math.round(L / .22), i => rod([.12 + i * .22, 0, -.14], [.12 + i * .22, 0, .14], .017, c, 6)));
    const l3 = ladder(3, '#8fe3ff!'), l2 = ladder(2, '#ffd45e!'); s.add(l3, l2);
    // the meter: 1 on it is 2 units tall
    const GX = 3.05, H1 = 2, gauge = G(B(.6, .04, .4, '#e4f1ff', 0, -.04, 0), ...[-.3, .3].map(x => edge([x, 0, .2], [x, 2.5, .2], .012))); const gA = B(.54, 1, .34, '#3f9ce8'), gB = B(.54, 1, .34, '#e0a92c'); gauge.add(gA, gB, B(.84, .045, .44, '#ffffff!', 0, H1 - .022, 0)); gauge.position.set(GX, 0, 0); s.add(gauge);
    const X = s.my = { l3: w(2, '3') - .5, l2: w(2, '2') - .55, GX, H1, g: w(9, 'Pythagoras') - .2 };
    s.wid = track([[w(8, 'matter') - .2, WS], [w(8, 'wide') - .1, .85], [w(8, 'alley') + .25, 1.6], [w(8, 'nice') + .1, WS], [w(9, 'Say') - .1, WS], [w(9, 'metre') + .1, 1], [w(10, 'half') - .5, 1], [w(10, 'half') + .1, 1.5], [w(11, 'between') - .4, 1.5], [w(11, 'between') + .15, 1.12], [w(11, 'guess') + .2, 1.34], [w(11, 'again') + .1, 1.19], [w(12, '1.23') - .5, 1.19], [w(12, '1.23'), WS]]);
    s.sfx.push({ n: 'thud', t: X.l3 + .45, g: .4 }, { n: 'thud', t: X.l2 + .45, g: .4 }, { n: 'ding', t: w(3, 'cross'), g: .25 }, { n: 'slide', t: w(8, 'matter'), g: .35 }, { n: 'slide', t: w(9, 'Say'), g: .35 }, { n: 'wrong', t: w(9, 'enough'), g: .3 }, { n: 'slide', t: w(10, 'half') - .4, g: .35 }, { n: 'wrong', t: w(10, 'much'), g: .3 }, { n: 'slide', t: w(11, 'between') - .3, g: .3 }, { n: 'coin', t: w(12, '1.23'), g: .4 });
    const MID = { at: [.62, 1.62, 0], az: 0, el: 4, h: 7.6, fov: 14 }, WIDE = { at: [1.3, 1.62, 0], az: 0, el: 4, h: 10, fov: 14 };
    const sign = SIGN('FIVE RINGS', 'Two ladders in an alley #245');
    orbit(s, [front(s, sign, [.62, 1.7, 0], 3.2, 5), [{ t: 1.05 }, { ...MID, h: 6.6 }, 1.5], ['4+-.4', { ...MID, at: [.62, 1.35, 0], h: 7.2 }, 1], ['6+-.5', { ...MID, at: [.62, 1.36, 0], h: 8.6 }, 1], [{ t: X.g - .4 }, WIDE, .9], [{ t: w(14, "Who's") - .7 }, { ...MID, h: 8.4 }, .8]], .15);
    const own = guest(s, 'm', { from: 'right', x: 690, y: 660, h: 205 });
    s.P.m.root.add(G(...[0, .5].map(o => rod([.18 + o, 0, .5], [.34 + o, 2.7, .28], .04, '#8fe3ff!', 8)), ...N(9, i => { const y = .15 + i * .3, x = .18 + .16 * y / 2.7, z = .5 - .22 * y / 2.7; return rod([x, y, z], [x + .5, y, z], .025, '#8fe3ff!', 6); })));
    return t => { own(t); const W = s.wid(t), a = WA(W), b = WB(W);
      wr.position.x = W + .225; ground.position.set(W / 2, -.4, 0); ground.scale.x = W + .9; gl.position.set(W / 2, -.02, 0); gl.scale.x = W + .9;
      const k3 = cl((t - X.l3) / .55), k2 = cl((t - X.l2) / .55); l3.visible = t >= X.l3; l2.visible = t >= X.l2;
      l3.position.set(0, 3 * (1 - eo(k3)), 0); l3.rotation.z = Math.atan2(a, W); l2.position.set(W, 3 * (1 - eo(k2)), 0); l2.rotation.z = PI - Math.atan2(b, W);
      // only what's being talked about is bright
      const u = n => t >= s.u[n - 1].s - .15 && t < s.u[n].s - .15; const d3 = t >= w(2, 'and') && t < s.u[2].s ? 1 : 0; l3.op = d3 ? .4 : 1; l2.op = 1;
      gauge.visible = t >= X.g; const f1 = track([[w(9, 'over') - .1, 0], [w(9, 'each'), 1]])(t), f2 = track([[w(9, 'each'), 0], [w(9, '0.93'), 1]])(t); const ha = f1 * H1 / a, hb = f2 * H1 / b; gA.visible = ha > .01; gB.visible = hb > .01; gA.scale.y = Math.max(.01, ha); gB.scale.y = Math.max(.01, hb); gB.position.y = ha; X.sum = (f1 / a + f2 / b); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my, W = s.wid(t), a = WA(W), b = WB(W), h = a * b / (a + b), x = W * b / (a + b), z = .2, V = (x, y) => [x, y, z];
    const fa = 1 - on(6, .3);
    if (fa > 0) { k.tag('3 m', V(W * .72, a * .72), 'b', { k: on('2@3', .3), a: fa * (1 - on(3, .2)), dx: 150, z: 62 }); k.tag('2 m', V(W * .28, b * .72), 'g', { k: on('2@2', .3), a: fa * (1 - on(3, .2)), dx: -150, z: 62 }); }
    // where they cross, and how high that is
    if (past('3@cross')) { const p = P(V(x, h)); k.disc('', p[0], p[1], 15, 'n', { k: on('3@cross', .3) }); const q = (t - at('3@cross')) / .8; if (q > 0 && q < 1) { g.save(); g.globalAlpha *= 1 - q; g.strokeStyle = k.C('n'); g.lineWidth = 8; g.beginPath(); g.arc(p[0], p[1], 16 + 80 * q, 0, TAU); g.stroke(); g.restore(); } }
    const oneDim = past(14) ? 0 : 1;
    if (past('3@1') && oneDim) { const x1 = WS * WB(WS) / (WA(WS) + WB(WS)); if (!past('9@Say')) { k.line(V(x, 0), V(x, h), 'n', 7, { k: on('3@1', .4), dash: [14, 12], a: past('6') && !past('7@crossing') ? .3 : 1 }); k.tag('1 m', V(x, .36), 'n', { k: on('3@1', .3), dx: 74, z: 50, a: past('6') && !past('7@crossing') ? .3 : past('8@matter') ? 0 : 1 }); }
      if (past('9@Say')) { k.line(V(-.45, 1), V(W + .45, 1), 'n', 6, { k: on('9@Say', .4), dash: [18, 13], a: .9 }); k.tag('1 m', V(W + .45, 1), 'n', { k: on('9@Say', .3), dx: 66, z: 46, a: 1 - on('9@Pythagoras', .3) }); } }
    // how wide?
    if (past('4@wide')) { const a0 = 1 - on(9, .3); k.dim(V(0, -.22), V(W, -.22), '', 'w', { k: on('4@wide', .5), a: a0 * (past(6) ? .35 : 1) }); k.tag('?', V(W / 2, -.24), 'w', { k: on('4@alley', .3), a: a0 * (past(6) ? .35 : 1), z: 64 }); }
    if (past(9) && !past(14)) { const lbl = past('12@1.23') ? '1.23 m' : past('11') ? '?' : past('10@half') ? '1.5 m' : past('9@metre') ? '1 m' : ''; k.dim(V(0, -.22), V(W, -.22), '', 'w', { a: on(9, .3) }); if (lbl) k.tag(lbl, V(W / 2, -.24), 'w', { z: 50 }); }
    // the heights
    if (past('6@walls')) { const p1 = P(V(W, a)), p2 = P(V(0, b)); const q = (t - at('6@walls')) / .8; for (const p of [p1, p2]) { if (q > 0 && q < 1) { g.save(); g.globalAlpha *= 1 - q; g.strokeStyle = k.C('w'); g.lineWidth = 8; g.beginPath(); g.arc(p[0], p[1], 14 + 70 * q, 0, TAU); g.stroke(); g.restore(); } k.disc('', p[0], p[1], 12, 'w', { k: on('6@walls', .3), a: 1 - on(14, .2) }); } }
    if (past('6@A') && !past(14)) { const xa = W + .68, xb = -.68, A9 = past('9@2.83') && !past(11), B9 = past('9@1.73') && !past(11);
      k.line(V(W + .45, a), V(xa, a), 'b', 4, { k: on('6@A', .2) }); k.dim(V(xa, 0), V(xa, a), '', 'b', { k: on('6@A', .5) });
      const la = past('12@1.23') ? '2.74' : past(11) ? 'A' : past('10@1.14') ? '2.60' : past('10@reach') ? 'A' : A9 ? '2.83' : 'A', lb = past('12@1.23') ? '1.58' : past(11) ? 'B' : past('10@1.14') ? '1.32' : past('10@reach') ? 'B' : B9 ? '1.73' : 'B';
      k.tag(la, V(xa, a * .62), 'b', { k: on('6@A', .3), dx: la.length > 1 ? 66 : 48, z: la.length > 1 ? 52 : 70 });
      if (past('6@B')) { k.line(V(-.45, b), V(xb, b), 'g', 4, { k: on('6@B', .2) }); k.dim(V(xb, 0), V(xb, b), '', 'g', { k: on('6@B', .5) }); k.tag(lb, V(xb, b * .62), 'g', { k: on('6@B', .3), dx: lb.length > 1 ? -66 : -48, z: lb.length > 1 ? 52 : 70 }); } }
    // the crossing is lower than both
    if (past('7@lower') && !past('7@neat')) { k.line(V(-.45, h), V(W + .45, h), 'n', 6, { k: on('7@lower', .4), dash: [16, 12] }); }
    // the rule, big, above the alley
    if (past('7@1') && !past(9)) { const str = past('8@1') ? '{b|1/A} + {g|1/B} = {n|1}' : past('7@height') ? '{b|1/A} + {g|1/B} = {n|1/height}' : past('7@1#3') ? '{b|1/A} + {g|1/B} = {n|1/...}' : past('7@1#2') ? '{b|1/A} + {g|1/B}' : '{b|1/A}'; k.tag(str, [540, 322], 'w', { k: on('7@1', .3), z: 60 }); }
    if (past('8@matter') && !past(9)) { const p = P(V(x, h)); k.line(V(-.45, h), V(W + .45, h), 'n', 6, { dash: [16, 12] }); k.line(V(x, 0), V(x, h), 'n', 7, { dash: [14, 12] }); k.tag('height', V(x, .36), 'n', { dx: 96, z: 42, k: on('8@matter', .3) }); }
    // the meter
    if (past('9@Pythagoras') && !past(14)) { const x0 = X.GX, v = X.sum, top = v * X.H1; k.tag('1', [x0 + .42, X.H1, .22], 'w', { k: on('9@Pythagoras', .3), dx: 34, z: 62 }); if (past('9@each')) { k.tag('1/A', [x0 + .3, X.H1 / a / 2, .22], 'b', { k: on('9@each', .3), dx: 56, z: 40 }); k.tag('1/B', [x0 + .3, X.H1 / a + X.H1 / b / 2, .22], 'g', { k: on('9@0.93', .3), dx: 56, z: 40 }); }
      const val = past('12@1.23') ? '1.00' : past('11') ? '' : past('10@1.14') ? '1.14' : past('10@half') ? '' : past('9@0.93') ? '0.93' : ''; if (val) k.tag(val, [x0, Math.max(top, X.H1) + .3, .22], val === '1.00' ? 'n' : 'r', { z: 66, dy: -12 }); }
    if (past('9@enough') && !past(10)) k.tag('not enough', [X.GX, 2.78, .22], 'r', { k: on('9@enough', .3), dy: -34, z: 40 });
    if (past('10@much') && !past(11)) k.tag('too much', [X.GX, 2.78, .22], 'r', { k: on('10@much', .3), dy: -34, z: 40 });
  },
});

// ------------------------------------------------------------------ 376 · four ambulances, five gates. Lanes run left to right, lane 0 at the top of the screen. 1 = the most urgent
const LZ = i => (i - 1.5) * 1.7, GXS = [-2.9, -.9, 1.1, 3.1], STOP = [-4.35, -1.9, .1, 2.1, 4.35];
const GATES = [[0, 1, 0], [2, 3, 0], [0, 2, 1], [1, 3, 2], [1, 2, 3]];
const PERMS = (() => { const o = []; for (const a of '1234') for (const b of '1234') for (const c of '1234') for (const d of '1234') if (new Set([a, b, c, d]).size === 4) o.push(a + b + c + d); return o; })();
const amb = n => { const q = G(R(.95, .62, .86, '#f4f8ff', -.2, .14, 0, .08), R(.45, .46, .82, '#f4f8ff', .48, .14, 0, .1), B(.2, .2, .84, '#14509f', .62, .38, 0), B(1.38, .1, .875, '#e2453c', 0, .24, 0), B(.14, .1, .5, '#4fc3ff!', .45, .6, 0), ...[-.42, .42].flatMap(x => [-.42, .42].map(z => C(.16, .16, .12, '#10131a', x, .16, z - .06, 12).rx(PI / 2)))); const t = num(String(n), .76, .76, '#c4271f', '#ffffff'); t.rotation.x = -PI / 2; t.position.set(-.22, .775, 0); q.add(t); return q; };
F.QQ376 = lesson({
  ...BASE, n: 14, ask: 4, music: 'techno*.5', cy: [860, 960, 640],
  facts: [['2@4', 'ambulances', '4', 'b'], ['2@4#2', 'lanes', '4', 'w'], ['3@swaps', 'gate', 'swaps 2', 'g']],
  cast: { r: ['s2 h:spiky/brown t:hoodie/red l:navy f:black g:square nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 13: 'r:sad+thumbs+hold=sore+look>cam', 14: 'r:cringe+thumbs+hold=sore+look>cam' },
  work: [['7@most', 'pairs, then winners: {n|1st}'], ['8@last', 'then losers: {n|last}'], ['9@5', 'middle two: {g|5 gates}'], ['11@16', '4 gates: {r|16}  of 24 orders']], answer: ['12@5', '5 gates'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; floor(s, -.06);
    const road = G(...N(4, i => B(10.6, .05, 1.35, i % 2 ? '#124394' : '#17519f', 0, -.05, LZ(i))), ...N(4, i => [-.68, .68].map(d => edge([-5.3, .012, LZ(i) + d], [5.3, .012, LZ(i) + d], .016, '#6fa8e8!'))).flat()); s.add(road);
    // the gates: a bar between two lanes with a pad on each. Over a lane it skips, the bar goes up on a little bridge
    const gates = GATES.map(([a, b, col]) => { const x = GXS[col], za = LZ(a), zb = LZ(b), pts = b - a > 1 ? [[x, .06, za], [x, .06, za + .75], [x, 1.25, za + 1.15], [x, 1.25, zb - 1.15], [x, .06, zb - .75], [x, .06, zb]] : [[x, .06, za], [x, .06, zb]]; const bars = pts.slice(1).map((p, i) => rod(pts[i], p, .09, '#ffd45e!', 8)); const q = G(...bars, ...[za, zb].map(z => C(.3, .3, .07, '#ffd45e!', x, 0, z, 20))); s.add(q); return q; });
    // where they should come out
    const slots = N(4, i => { const q = texq(1.45, .95, (g, W, H) => { g.strokeStyle = 'rgba(207,234,255,.85)'; g.lineWidth = 7; g.setLineDash([22, 14]); g.strokeRect(5, 5, W - 10, H - 10); g.fillStyle = 'rgba(207,234,255,.85)'; g.font = `${H * .5}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(['1st', '2nd', '3rd', '4th'][i], W / 2, H / 2); }, STOP[4], .02, LZ(i), 0, { glow: 1, res: 190, cut: true }); q.rotation.x = -PI / 2; s.add(q); return q; });
    const START = [4, 2, 3, 1], cars = START.map(n => { const q = amb(n); q.scale.setScalar(1.25); s.add(q); return q; });
    // every move an ambulance makes: [start, seconds, x, lane]
    const moves = START.map((n, i) => [[0, 0, -8.5 - i * .3, i], [w(2, '4') - .5, 1.3, STOP[0], i]]); const lane = START.map((n, i) => i), col = START.map(() => 0);
    const go = (i, t0, d, x, l) => moves[i].push([t0, d, x, l]);
    // the demo gate: two drive up, swap, then back to where they were
    const d0 = w(3, 'looks') - .2, d1 = w(3, 'swaps') - .1; for (const [i, l] of [[0, 1], [1, 0]]) { go(i, d0, .55, GXS[0], i); go(i, d1, .7, GXS[0], l); go(i, s.u[3].s - .2, .6, GXS[0], i); go(i, s.u[3].s + .45, .5, STOP[0], i); }
    const G_T = [w(6, 'top') - .2, w(6, 'bottom') - .2, w(7, 'winners') - .2, w(8, 'losers') - .2, w(9, 'gate') - .5];
    const run = (gi, t0) => { const [a, b, c] = GATES[gi]; for (const [l, o] of [[a, b], [b, a]]) { const i = lane.indexOf(l); go(i, t0, .5, GXS[c], l); } const ia = lane.indexOf(a), ib = lane.indexOf(b), sw = START[ia] > START[ib]; for (const [i, l] of [[ia, sw ? b : a], [ib, sw ? a : b]]) { go(i, t0 + .7, .8, GXS[c], l); go(i, t0 + 1.55, .5, STOP[c + 1], l); } if (sw) { lane[ia] = b; lane[ib] = a; } };
    run(0, G_T[0]); run(1, G_T[1]); run(2, G_T[2]);
    const done = (n, t0) => { const i = START.indexOf(n); go(i, t0, .9, STOP[4], lane[i]); };
    done(1, w(7, 'done') - .1); run(3, G_T[3]); done(4, w(8, 'done') - .1);
    { const i2 = START.indexOf(2), i3 = START.indexOf(3); go(i3, w(9, 'middle') - .4, .5, STOP[3], lane[i3]); go(i2, w(9, 'middle') - .4, .5, STOP[3], lane[i2]); } run(4, G_T[4]); for (const n of [2, 3]) done(n, G_T[4] + 2.2);
    const X = s.my = { G_T, tree: w(10, 'There') - .35, back: s.u[11].s - .2 };
    s.pose = (i, t) => { let x = moves[i][0][2], z = LZ(moves[i][0][3]); for (const [t0, d, x1, l] of moves[i].slice(1)) { if (t < t0) continue; const u = eio((t - t0) / d), z1 = LZ(l), sw = abs(z1 - z) > .1 && abs(x1 - x) < .01; const nx = lerp(x, x1, u) + (sw ? (z1 > z ? .95 : -.95) * sin(PI * cl(u)) : 0), nz = lerp(z, z1, u); if (t < t0 + d) return [nx, nz]; x = x1; z = z1; } return [x, z]; };
    s.sfx.push({ n: 'horn', t: w(2, '4') - .2, g: .3 }, { n: 'swoop', t: d1, g: .3 }, ...G_T.map(q => ({ n: 'swoop', t: q + .7, g: .35 })), { n: 'ding', t: w(7, 'done'), g: .35 }, { n: 'ding', t: w(8, 'done'), g: .35 }, { n: 'wrong', t: w(11, 'enough'), g: .35 });
    const FULL = { at: [0, 0, 0], az: 0, el: 56, h: 19.6, fov: 14 }, DEMO = { at: [-3.1, 0, -1.7], az: 0, el: 52, h: 15.5, fov: 14 }, AWAY = { at: [0, 0, 24], az: 0, el: 56, h: 19.6, fov: 14 };
    const sign = SIGN('OPTIVER', 'Four ambulances, five gates #376');
    orbit(s, [front(s, sign, [-2, 1.3, 1], 4, 6), [{ t: 1.05 }, FULL, 1.7], ['3+-.4', DEMO, .9], ['4+-.4', FULL, .9], [{ t: X.tree }, AWAY, .8], [{ t: X.back }, FULL, .8]], .12);
    const own = guest(s, 'r', { from: 'right', x: 770, y: 620, h: 215 });
    s.prop('sore', G(C(.075, .09, .26, '#ffffff', 0, 0, 0, 12), S(.095, '#ff5a4a!', 0, .27, 0, 1), C(.1, .1, .05, '#e2453c', 0, .08, 0, 12)), [0, .05, 0, 0, 0, 0]);
    return t => { own(t); const tr = t >= X.tree + .5 && t < X.back + .2; road.visible = !tr; s.p.sore.visible = t >= s.gst;
      cars.forEach((c, i) => { const [x, z] = s.pose(i, t); c.visible = !tr; c.position.set(x, 0, z); });
      slots.forEach((q, i) => { q.visible = !tr && t >= w(2, 'top') - .2 && t < w(6, 'gate') - .2; });
      gates.forEach((q, j) => { const demo = j === 0 && t >= w(3, 'gate') - .2 && t < s.u[3].s + .5, real = t >= (j === 1 ? w(6, 'bottom') - .25 : j === 0 ? w(6, 'gate') - .25 : G_T[j] - .1); q.visible = !tr && (demo || real); const next = [w(7, 'winners') - .4, w(7, 'winners') - .4, w(8, 'losers') - .4, w(9, 'middle') - .5, s.u[9].s][j]; q.op = demo || t < next || t >= X.back ? 1 : .28; }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my, car = n => [4, 2, 3, 1].indexOf(n), over = (n, dx = 165) => { const [x, z] = s.pose(car(n), t), p = P([x, .7, z]); return [p[0] + dx, p[1]]; };
    if (past('2@urgent') && !past(3)) k.tag('most urgent', over(1, 235), 'g', { k: on('2@urgent', .3), z: 46 });
    if (past('6@winner') && !past('7@Whoever')) { for (const n of [2, 1]) k.tag('winner', over(n), 'n', { k: on('6@winner', .3), z: 42 }); for (const n of [4, 3]) k.tag('loser', over(n), 'r', { k: on('6@loser', .3), z: 42 }); }
    if (past('7@done') && !past(8)) k.tag('done', over(1, -150), 'n', { k: on('7@done', .3), z: 52 });
    if (past('8@done') && !past(9)) k.tag('done', over(4, -150), 'n', { k: on('8@done', .3), z: 52 });
    if (past('9@middle') && !past('9@gate')) { for (const n of [3, 2]) k.tag('?', over(n, 130), 'g', { k: on('9@middle', .3), z: 64 }); }
    if (past('9@5') && !past(10)) k.tag('5 gates', [540, 318], 'g', { k: on('9@5', .3), z: 66 });
    if (past('10@4') && !past('10@There')) k.tag('only 4 gates?', [540, 318], 'w', { k: on('10@4', .3), z: 66 });
    if (past('12@5') && !past(13)) k.tag('5 gates', [540, 318], 'n', { k: on('12@5', .3), z: 66 });
    if (t < X.tree + .5 || t >= X.back + .2) return;
    // 24 orders, and a tree of what 4 gates can tell apart
    const fade = cl((t - X.tree - .5) / .25) * (1 - cl((t - X.back + .05) / .25)), grow = eio((t - at(11) + .1) / .6), LV = ['11@2', '11@Swap', "11@don't", '11@4'], leafX = i => 92 + i * 59.7, ly = d => 372 + d * 82;
    g.save(); g.globalAlpha *= fade;
    if (past(11)) { const lv = [at('11@gate') - .1, at('11@2') - .1, at('11@So') - .1, at('11@4') - .1]; for (let d = 0; d < 4; d++) { const q = cl((t - lv[d]) / .35); if (q <= 0) continue; const n = 1 << d; for (let i = 0; i < n; i++) { const x = 540 + ((i + .5) / n - .5) * 16 * 59.7; for (const side of [0, 1]) { const x1 = 540 + ((2 * i + side + .5) / (2 * n) - .5) * 16 * 59.7; k.seg(x, ly(d), lerp(x, x1, q), lerp(ly(d), ly(d + 1), q), side ? 'b' : 'g', 6, { casing: null }); } k.disc('', x, ly(d), 11, 'w'); } if (d === 0) { k.tag('swap', [255, 392], 'g', { k: cl((t - at('11@Swap')) / .3), z: 46 }); k.tag("don't", [825, 392], 'b', { k: cl((t - at("11@don't")) / .3), z: 46 }); } } }
    PERMS.forEach((p, i) => { const e = cl((t - at('10@24') - i * .012 + .2) / .2); if (e <= 0) return; const gx = 540 + (i % 6 - 2.5) * 160, gy = 420 + Math.floor(i / 6) * 105; const bx = 540 + (i % 8 - 3.5) * 118, by = 790 + Math.floor((i - 16) / 8) * 0; const used = i < 16; const low = [540 + (i % 12 - 5.5) * 82, 850 + Math.floor(i / 12) * 62]; let x = lerp(gx, low[0], grow), y = lerp(gy, low[1], grow), W = lerp(138, 76, grow), H = lerp(70, 46, grow), z = lerp(46, 27, grow); const u = used ? eio((t - at('11@16') + .35 - i * .012) / .45) : 0; if (u > 0) { x = lerp(x, leafX(i), u); y = lerp(y, ly(4) + 28 + (i % 2) * 40, u); W = lerp(W, 56, u); H = lerp(H, 36, u); z = lerp(z, 22, u); } const left = !used && past('11@enough'); g.fillStyle = left ? k.C('r') : used && u > .99 ? '#1d7a5a' : '#123f86'; g.strokeStyle = left ? '#ffffff' : 'rgba(207,234,255,.9)'; g.lineWidth = 3; const sc = back(e); g.beginPath(); g.rect(x - W * sc / 2, y - H * sc / 2, W * sc, H * sc); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.font = `${z * sc}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p, x, y + 2); });
    g.restore();
    if (past('10@24') && !past(11)) k.tag('24 orders', [540, 320], 'w', { k: on('10@24', .3), z: 66, a: fade });
    if (past('11@16') && !past('11@enough')) k.tag('16 at most', [540, 318], 'n', { k: on('11@16', .3), z: 56, a: fade });
    if (past('11@enough')) k.tag('8 left over', [540, 318], 'r', { k: on('11@enough', .3), z: 58, a: fade });
  },
});

// ------------------------------------------------------------------ 358 · same temperature. The globe seen from above the pole, its rim is the equator. u = how far round both have walked, in radians
const TEMP = a => 25 + 5 * cos(a) + 1.5 * sin(a) + 1.5 * sin(2 * a), ZERO = PI - Math.atan(10 / 3), PHI = -1.45, RR = 3.1;
const heat = v => { const q = cl((v - 19) / 12), A = [[60, 150, 255], [150, 225, 235], [255, 212, 94], [255, 112, 60]], f = q * 3, i = Math.min(2, Math.floor(f)); return '#' + A[i].map((x, j) => Math.round(lerp(x, A[i + 1][j], f - i)).toString(16).padStart(2, '0')).join('') + '!'; };
const onRim = (a, r = RR, y = 0) => [r * sin(a + PHI), y, r * cos(a + PHI)];
F.QQ358 = lesson({
  ...BASE, n: 14, ask: 3, music: 'waltz*.55', cy: [850, 940, 622],
  facts: [['2@equator', '', 'round the equator', 'b'], ['2@opposite', '2 spots', 'opposite', 'g']],
  cast: { a: ['s3 h:crop/brown t:tee/red l:navy f:brown hat:cap/red nomark', 0, 0, 0, { look: 'none' }], e: ['s2 h:side/black t:stripe/blue l:char f:black hat:flat/red mo:black nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 2: 'a:happy+rest, e:happy+rest', 5: 'a:think, e:think', 6: 'a:point, e:rest', 7: 'a:happy+walk, e:happy+walk', 8: 'a:rest, e:rest', 9: 'a:walk, e:walk, a:shock@swapped', 11: 'a:walk, e:walk, a:happy+rest@exactly, e:happy+rest@exactly', 12: 'a:happy+cheer, e:happy+cheer', 13: 'e:flat+hold+look>cam', 14: 'e:sad+hold+look>cam' },
  work: [['6@10', 'you − them: 30 − 20 = {g|+10}'], ['9@10', 'half way: 20 − 30 = {b|−10}'], ['10@smoothly', 'no jumps on the way'], ['11@0', 'so somewhere it was {n|0}']], answer: ['12@yes', 'yes, at least 1 pair'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; floor(s, -.75);
    const Hd = .85, dome = lathe(N(13, i => { const a = i / 12 * PI / 2; return [(RR - .2) * cos(a) + .001, Hd * sin(a)]; }), '#14509f', 0, 0, 0, 56); s.add(dome, C(RR - .2, RR - .5, .7, '#0f3f8a', 0, -.7, 0, 56));
    const lift = (r, a) => [r * sin(a), Hd * Math.sqrt(Math.max(0, 1 - (r / (RR - .2)) ** 2)) + .012, r * cos(a)];
    s.add(...[.55, 1.3, 2.05, 2.62].map(r => tube(N(49, i => lift(r, i / 48 * TAU)), .012, '#6fa8e8!', {}, 4)), ...N(12, j => tube(N(13, i => lift(.05 + i / 12 * (RR - .25), j / 12 * TAU)), .012, '#6fa8e8!', {}, 4)));
    // the equator, coloured by how warm it is
    const ring = N(90, i => { const a = i / 90 * TAU, b = (i + 1.08) / 90 * TAU; return rod(onRim(a, RR, .02), onRim(b, RR, .02), .17, heat(TEMP(a + PI / 90)), 8); }); s.add(...ring);
    const span = rod([0, 0, 0], [1, 0, 0], .025, '#ffffff!', 6), pads = [0, 1].map(() => C(.3, .3, .05, '#ffffff!', 0, .1, 0, 24)); s.add(span, ...pads);
    s.u_ = track([[w(7, 'walk') - .2, 0], [w(7, 'opposite') + .5, TAU], [s.u[7].s, TAU], [s.u[7].s + .001, 0], [w(9, 'half') - .5, 0], [w(9, 'swapped') + .1, PI], [w(11, 'somewhere') - .1, PI], [w(11, '0') + .15, ZERO]]);
    const X = s.my = { graph: s.u[7].s - .2 };
    s.sfx.push({ n: 'pop', t: w(2, 'spot'), g: .3 }, { n: 'pop', t: w(2, 'opposite'), g: .3 }, { n: 'swoop', t: w(7, 'walk'), g: .3 }, { n: 'slide', t: w(9, 'half') - .4, g: .3 }, { n: 'wrong', t: w(10, 'jump'), g: .3 }, { n: 'slideup', t: w(10, 'smoothly') - .2, g: .3 }, { n: 'coin', t: w(11, 'same'), g: .4 }, { n: 'splash', t: s.u[12].s - .2, g: .3 });
    const BIG = { at: [0, .5, 0], az: 0, el: 40, h: 17.5, fov: 14 }, UP = { at: [0, .3, 0], az: 0, el: 40, h: 23, fov: 14 };
    const sign = SIGN('D. E. SHAW', 'Same temperature on both sides #358');
    orbit(s, [front(s, sign, [0, 1.4, 3], 4, 6), [{ t: 1.05 }, BIG, 1.7], ['7+-.3', { ...BIG, at: [0, .5, -1.1], h: 20 }, .8], [{ t: X.graph }, UP, 1]], .1);
    const own = guest(s, 'e', { from: 'right', x: 640, y: 700, h: 182 });
    const E = s.P.e.root, um = G(C(.025, .025, 1.15, '#e4f1ff', 0, 1.0, 0, 8), lathe([[.001, .42], [.4, .36], [.72, .2], [.95, 0]], '#e2453c', 0, 2.05, 0, 10), S(.06, '#ffffff', 0, 2.5, 0, 1)); um.position.set(.3, 0, .25); E.add(um);
    const r = rng('rain358'), drops = N(60, () => { const d = rod([0, 0, 0], [-.03, .22, 0], .014, '#8fe3ff!', 5); E.add(d); d.q = [(r() - .5) * 3.4, r() * 3, (r() - .5) * 1.2]; return d; });
    return t => {
      const u = s.u_(t), quip = t >= s.gst;
      ['a', 'e'].forEach((q, i) => { const root = s.P[q].root, p = onRim(u + i * PI, RR + .05, .15); if (q === 'e' && quip) return; root.visible = t >= w(2, i ? 'opposite' : 'spot') - .3; root.position.set(...p); root.scale.setScalar(1.15);
        const moving = abs(s.u_(t + .08) - u) > .004, back_ = s.u_(t + .08) < u; root.rotation.set(0, moving ? u + i * PI + PHI + (back_ ? -PI / 2 : PI / 2) : 0, 0); });
      if (quip) own(t); um.visible = quip; drops.forEach((d, j) => { d.visible = quip; const y = ((d.q[1] - t * 3.2) % 3 + 3) % 3 + .4; d.position.set(d.q[0], y, d.q[2]); if (abs(d.q[0] - .3) < .95 && y < 2.2) d.visible = false; });
      const sp = t >= w(2, 'opposite') && !quip; span.visible = sp; if (sp) setRod(span, onRim(u, RR, .14 + Hd), onRim(u + PI, RR, .14 + Hd)); span.visible = false;
      pads.forEach((o, i) => { o.visible = t >= w(2, i ? 'opposite' : 'spot') && !quip; const p = onRim(u + i * PI, RR, .1); o.position.set(...p); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my, u = s.u_(t);
    // the line through the middle: they're always opposite
    if (past('2@opposite') && !past(13)) { const A = P(onRim(u, RR - .1, .9)), C_ = P([0, .9, 0]), B_ = P(onRim(u + PI, RR - .1, .9)); k.pts([P(onRim(u, RR - .3, .3)), C_, P(onRim(u + PI, RR - .3, .3))], 'w', 6, { a: .85, dash: [18, 14] }); k.disc('', C_[0], C_[1], 10, 'w'); }
    const side = (i, str, c, q, z = 56) => { if (q <= 0) return; const p = P(onRim(u + i * PI, RR + .05, .9)); const d = p[0] < 540 ? -1 : 1; const long = str.length > 4; k.tag(str, [long ? Math.max(130, Math.min(930, p[0])) : p[0] + d * 112, p[1] + (long ? 112 : 0)], c, { k: q, z }); };
    if (past('2@spot') && !past(3)) side(0, 'a spot', 'g', on('2@spot', .3), 46);
    if (past('2@opposite') && !past(3)) side(1, 'opposite', 'b', on('2@opposite', .3), 46);
    if (past('3@temperature') && !past(6)) { side(0, '?°', 'g', on('3@temperature', .3), 62); side(1, '?°', 'b', on('3@temperature', .3), 62); }
    if (past('6@30') && !past(13)) { const moving = abs(s.u_(t + .08) - u) > .004; if (!past(7) || !moving || past(11)) { const you = Math.round(TEMP(u)), them = Math.round(TEMP(u + PI)); side(0, `${you}°`, 'g', on('6@30', .3)); if (past('6@20')) side(1, `${them}°`, 'b', on('6@20', .3)); } }
    if (past('6@10') && !past(7)) k.tag('{g|10°} hotter', [540, 850], 'w', { k: on('6@10', .3), z: 58 });
    if (past('2') && !past(13)) { const p = P(onRim(u, RR + .05, 2.25)); k.tag('you', [p[0], Math.max(328, p[1] - 6)], 'w', { k: on('6@Start', .3), z: 36 }); }
    // the gap, on a graph
    if (t < X.graph + .3) return; const fa = cl((t - X.graph - .3) / .3) * (1 - cl((t - s.gst) / .3)); if (fa <= 0) return;
    const x0 = 250, x1 = 880, y0 = 896, Y = v => y0 - v * 6.6, GX = a => lerp(x0, x1, a / PI), D_ = a => TEMP(a) - TEMP(a + PI);
    g.save(); g.globalAlpha *= fa; g.fillStyle = 'rgba(7,34,86,.94)'; g.strokeStyle = 'rgba(207,234,255,.8)'; g.lineWidth = 3; g.beginPath(); g.rect(80, 802, 920, 188); g.fill(); g.stroke();
    k.seg(x0, 814, x0, 978, 'w', 4, { casing: null }); k.seg(x0, y0, x1 + 40, y0, 'w', 4, { casing: null, dash: [16, 12] });
    k.tag('+10', [170, Y(10)], 'g', { z: 40, plain: 1 }); k.tag('0', [190, y0], 'n', { z: 46, plain: 1 }); k.tag('−10', [170, Y(-10)], 'b', { z: 40, plain: 1 });
    k.tag('gap', [930, 832], 'w', { z: 40, plain: 1 }); k.tag('start', [330, 970], 's', { z: 34, plain: 1 }); k.tag('half way', [760, 832], 's', { z: 34, plain: 1 });
    // a jump, which temperature can't do
    if (past('10@jump') && !past('10@changes')) { const q = on('10@jump', .25); k.pts([[x0, Y(10)], [565, Y(10)]], 'r', 7, { a: q, dash: [14, 10] }); k.pts([[565, Y(-10)], [x1, Y(-10)]], 'r', 7, { a: q, dash: [14, 10] }); k.cross(625, y0 - 40, 30, 'r', on("10@jump+.15", .35)); }
    if (past('10@changes')) { const q = eio((t - at('10@changes')) / (at('10@smoothly') + .4 - at('10@changes'))); if (q > 0) k.pts(N(41, i => { const a = PI * q * i / 40; return [GX(a), Y(D_(a))]; }), 'w', 9, { casing: null }); }
    if (past('8@10')) k.disc('', x0, Y(10), 15, 'g', { k: on('8@10', .3) });
    if (past('9@10')) k.disc('', x1, Y(-10), 15, 'b', { k: on('9@10', .3) });
    if (past('10@10') && !past('10@temperature')) { k.disc('', x0, Y(10), 24, 'g'); } if (past('10@10#2') && !past('10@temperature')) k.disc('', x1, Y(-10), 24, 'b');
    if (past('11@0')) { k.disc('', GX(ZERO), y0, 20, 'n', { k: on('11@0', .3) }); const q = (t - at('11@0')) / .8; if (q > 0 && q < 1) { g.save(); g.globalAlpha *= 1 - q; g.strokeStyle = k.C('n'); g.lineWidth = 8; g.beginPath(); g.arc(GX(ZERO), y0, 20 + 70 * q, 0, TAU); g.stroke(); g.restore(); } k.tag('gap 0', [GX(ZERO), y0 + 56], 'n', { k: on('11@0', .3), z: 42 }); }
    if (past('8@right') && !past(10)) { const p = past('9@10') ? [x1 - 92, Y(-10)] : past('9@half') ? null : [x0 + 92, Y(10)]; if (p) k.tag(past('9@10') ? '−10' : '+10', p, past('9@10') ? 'b' : 'g', { k: past('9@10') ? on('9@10', .3) : on('8@10', .3), z: 46 }); }
    g.restore();
  },
});

// ------------------------------------------------------------------ 301 · cutting off the flood. Villages in two rows of four, 1-4 along the top
const VP = i => [[-4.5, -1.5, 1.5, 4.5][(i - 1) % 4], i <= 4 ? -1.9 : 1.9];
const ROADS = [[1, 2, 2, -3, -2.55], [1, 5, 3, -5.12, 0], [2, 3, 3, 0, -2.55], [2, 5, 2, -3.4, -.4], [2, 6, 2, -.95, 0], [3, 4, 4, 3.75, -2.6], [3, 7, 2, .98, 0], [4, 7, 2, 3.72, .45], [4, 8, 2, 5.12, 0], [5, 6, 3, -3, 2.55], [6, 7, 1, 0, 2.55], [7, 8, 3, 3.75, 2.55]];
const cutSet = set => ROADS.filter(([a, b]) => set.includes(a) !== set.includes(b)), cost = set => cutSet(set).reduce((q, r) => q + r[2], 0);
const SPLITS = N(127, m => [1, ...N(7, i => i + 2).filter(v => m >> (v - 2) & 1)]);
F.QQ301 = lesson({
  ...BASE, n: 15, ask: 4, music: 'spy*.55', cy: [850, 940, 645],
  facts: [['2@8', 'villages', '8', 'b'], ['3@2', 'split into', '2 groups', 'r']],
  cast: { p: ['s2 h:mop/ginger t:puffer/green l:navy f:black hat:beanie/green beard:ginger nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 14: 'p:smug+wave+look>cam', 15: 'p:happy+wave+look>cam' },
  work: [['6@5#2', 'one village alone: {r|5}'], ['9@4', 'try {g|1 2 5 6}', '10@1', ':  3 + 1 roads'], ['11@4', '{n|4}, better than 5'], ['12@nothing', 'all 127 ways: none under 4']], answer: ['13@4', '4 roads'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; floor(s, -.12);
    const roads = ROADS.map(([a, b, n]) => { const A = VP(a), B_ = VP(b), dx = B_[0] - A[0], dz = B_[1] - A[1], L = Math.hypot(dx, dz), px = -dz / L, pz = dx / L; const P = (u, o) => [A[0] + dx * u + px * o, .04, A[1] + dz * u + pz * o]; const lanes = N(n, i => { const o = (i - (n - 1) / 2) * .17; return [[0, .4], [.4, .6], [.6, 1]].map(([u, v]) => { const m = rod(P(u, o), P(v, o), .05, '#e4f1ff!', 6); s.add(m); return m; }); }); const water = rod(P(.4, 0), P(.6, 0), .2, '#2fc4ff!', 8); water.scale.x = n * .55; water.scale.z = .3; s.add(water); return { a, b, n, lanes, water, P, mid: P(.5, 0) }; });
    const vill = N(8, i => { const [x, z] = VP(i + 1); const house = (hx, hz, c) => G(B(.34, .3, .3, '#cfe4ff', 0, 0, 0), poly([[-.22, 0], [.22, 0], [0, .24]], .34, c, 0, .3, 0)).at(hx, .1, hz); const tn = num(String(i + 1), .78, .78, '#0a2f68', '#ffffff', 1); tn.rotation.x = -PI / 2; tn.position.set(0, .13, .18); const base = C(.72, .72, .1, '#2a6fd8', 0, 0, 0, 28), hi = C(.82, .82, .08, '#ffd45e!', 0, -.005, 0, 28); const q = G(hi, base, house(-.36, -.34, '#e2453c'), house(.08, -.45, '#4fc3ff'), house(.45, -.22, '#e2453c'), tn); q.position.set(x, 0, z); s.add(q); return { q, hi }; });
    // the flood at the start, between the last column and the rest
    const flood = G(tube(N(9, i => [3 + .3 * sin(i * 2.1), 0, -4.5 + i * 1.125]), .4, '#2fc4ff!', {}, 10), tube(N(17, i => [3 + .3 * sin(i * 1.05) + .14 * sin(i * 3), .38, -4.5 + i * .5625]), .04, '#e4f8ff!', {}, 5)); flood.scale.y = .25; s.add(flood);
    const X = s.my = { roads, flood: w(3, 'flood') - .1, f1: w(4) - .2 };
    s.group = t => {
      if (t >= w(3, 'splits') && t < X.f1) return { set: [4, 8], hi: false };
      if (t >= w(6, 'Village') - .1 && t < s.u[6].s) return { set: [1], hi: true, cut: t >= w(6, 'takes') };
      if (t >= w(8, 'round') && t < s.u[8].s) return { set: [3, 7], hi: true };
      if (t >= w(9, '1') - .1 && t < w(12, 'every') - .2) return { set: [1, 2, 5, 6].filter(v => t >= w(9, ['1', '2', '', '', '5', '6'][v - 1]) - .1), hi: true, cut: t >= w(11, '4') && t >= w(9, '6'), fin: 1 };
      if (t >= w(12, 'every') - .2 && t < w(12, 'nothing') - .1) { const i = Math.floor((t - w(12, 'every')) / .17); return { set: SPLITS[((i * 29 + 3) % 127 + 127) % 127], hi: true, cut: true, many: 1 }; }
      if (t >= w(12, 'nothing') - .1) return { set: [1, 2, 5, 6], hi: true, cut: true, fin: 1 };
      return { set: [], hi: false }; };
    s.sfx.push({ n: 'splash', t: X.flood, g: .45 }, { n: 'pop', t: w(6, 'Village'), g: .3 }, { n: 'splash', t: w(6, 'takes'), g: .3 }, { n: 'swoop', t: w(8, 'round'), g: .35 }, { n: 'swoop', t: w(9, '1') - .2, g: .35 }, { n: 'splash', t: w(11, '4'), g: .35 }, ...N(8, i => ({ n: 'tick', t: w(12, 'every') + i * .3, g: .3 })), { n: 'coin', t: w(12, 'nothing'), g: .4 });
    const FULL = { at: [0, 0, 0], az: 0, el: 62, h: 20.4, fov: 14 };
    const sign = SIGN('SIG', 'Cutting off the flood #301');
    orbit(s, [front(s, sign, [0, 1.3, 1], 4, 6), [{ t: 1.05 }, FULL, 1.7]], .1);
    const own = guest(s, 'p', { from: 'right', x: 650, y: 600, h: 190 });
    const hull = G(poly([[-1.15, .95], [1.25, .95], [.85, .25], [-.8, .25]], 1.0, '#a8642c', 0, 0, 0), B(2.45, .1, 1.08, '#e8b878', .05, .92, 0)), oar = G(rod([.55, 1.25, .62], [1.55, .25, .75], .05, '#e8b878', 8), R(.24, .5, .06, '#e8b878', 1.55, .02, .75, .03)), sea = G(...N(3, j => tube(N(33, i => [-4 + i * .25, .34 - j * .24 + .08 * sin(i * 1.3 + j * 2), .75 + j * .1]), .09, j ? '#2fc4ff!' : '#9fe6ff!', {}, 6)), B(8, 1.4, .1, '#1c8fe0', 0, -1.15, .62)); s.P.p.root.add(hull, oar, sea);
    return t => { own(t); hull.visible = oar.visible = sea.visible = t >= s.gst; sea.position.x = .12 * sin(t * 2);
      const G_ = s.group(t), quip = t >= s.gst + .2;
      vill.forEach((v, i) => { const inS = G_.set.includes(i + 1); v.hi.visible = G_.hi && inS; v.q.op = quip ? .35 : 1; });
      const cuts = cutSet(G_.set), fl = cl((t - X.flood) / .8) * (1 - cl((t - X.f1) / .4)); flood.visible = fl > .01; flood.scale.z = Math.max(.01, fl); flood.position.z = -4.5 * (1 - fl);
      roads.forEach((r, j) => { const cr = cuts.includes(ROADS[j]), inside = G_.set.includes(r.a) && G_.set.includes(r.b); let cut = (G_.cut && cr) || (t >= X.flood + .5 && t < X.f1 && (r.a % 4 === 3 && r.b % 4 === 0 || r.a === 4 && r.b === 7));
        const dimmed = G_.hi && !G_.many && G_.set.length && !cr; const op = quip ? .3 : dimmed ? (inside && t >= w(8, 'inside') - .1 && t < s.u[8].s ? .18 : .3) : 1;
        r.lanes.forEach(L => L.forEach((m, i) => { m.visible = !(cut && i === 1); m.op = op; })); r.water.visible = cut; }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my, G_ = s.group(t), cuts = cutSet(G_.set);
    // how many roads each link has, beside it
    ROADS.forEach((r, j) => { const [a, b, n, x, z] = r; const q = cl((t - at('2@numbers') - j * .05) / .3); if (q <= 0) return; const cr = G_.set.length && cuts.includes(r); let al = 1; if (G_.hi && !G_.many) al = cr ? 1 : .25; if (G_.many) al = cr ? 1 : .4; k.tag(String(n), [x, .1, z], cr && G_.hi ? 'g' : 'w', { k: q, z: cr && G_.hi ? 60 : 44, a: al }); });
    // a line round a group
    const loop = (x0, x1, z0, z1, q, c = 'g') => { if (q <= 0) return; const r = .7, pts = []; for (const [cx, cz, a0] of [[x1 - r, z0 + r, -PI / 2], [x1 - r, z1 - r, 0], [x0 + r, z1 - r, PI / 2], [x0 + r, z0 + r, PI]]) for (let i = 0; i <= 8; i++) { const a = a0 + i / 8 * PI / 2; pts.push([cx + r * cos(a), .1, cz + r * sin(a)]); } pts.push(pts[0]); const fine = []; for (let i = 0; i + 1 < pts.length; i++) for (let j = 0; j < 6; j++) fine.push(pts[i].map((v, m) => lerp(v, pts[i + 1][m], j / 6))); fine.push(pts[0]); k.path(fine, c, 10, { k: q, dash: [26, 18] }); };
    if (past('8@line') && !past(9)) loop(.45, 2.55, -2.95, 2.95, cl((t - at('8@line')) / .8));
    if (past('9@these') && t < at('12@every') - .2) loop(-5.55, -.45, -3.05, 3.05, cl((t - at('9@these')) / (at('9@6') + .3 - at('9@these'))));
    if (past('8@through') && !past('8@inside')) k.tag('count these', [540, 322], 'g', { k: on('8@through', .3), z: 50 });
    if (past('8@inside') && !past(9)) k.tag('inside: ignore', [540, 322], 's', { k: on('8@inside', .3), z: 50 });
    // each village on its own
    if (past('6@Count') && !past(7)) { const tot = N(8, i => cost([i + 1])); tot.forEach((v, i) => { const [x, z] = VP(i + 1), first = i === 0; const q = first ? on('6@5', .3) : cl((t - at('6@lowest') + .25 - i * .04) / .3); const low = past('6@lowest') && v === 5; k.tag(String(v), [x, .2, z + (i < 4 ? -1.25 : 1.3)], low ? 'r' : 'b', { k: q, z: low ? 70 : 52 }); });
      if (past('6@5') && !past('6@lowest')) k.tag('{g|3} + {g|2} = 5 roads', [540, 322], 'w', { k: on('6@5', .3), z: 50 }); if (past('6@lowest')) k.tag('lowest one: 5', [540, 322], 'r', { k: on('6@lowest', .3), z: 50 }); }
    if (past('10@3') && !past(11)) k.tag(past('10@1') ? '3 roads  and  1 road' : '3 roads', [540, 322], 'g', { k: on('10@3', .3), z: 54 });
    if (past('11@4') && !past(12)) k.tag(past('11@better') ? '4 beats 5' : '3 + 1 = 4', [540, 322], 'n', { k: on('11@4', .3), z: 60 });
    if (past('12@127') && t < at('13')) { k.tag('127 ways', [330, 322], 'w', { k: on('12@127', .3), z: 56 }); k.tag(G_.many ? `this one: ${cost(G_.set)}` : 'best: 4', [770, 322], G_.many ? 'b' : 'n', { z: 56, k: on('12@127', .3) }); }
    if (past('13@4') && !past(14)) k.tag('4 roads', [540, 322], 'n', { k: on('13@4', .3), z: 66 });
  },
});
export default F;
