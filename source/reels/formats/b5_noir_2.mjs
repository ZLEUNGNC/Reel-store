// Noir, sixth set: black and white with hard light, gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, poly, texq, N, bake, rng, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, THREE } from '../../core/base2.mjs'; import { lesson, view, guest, place, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, .8, .75], key: [1.35, 1.35, 1.35], sky: [.42, .42, .42], ground: [.18, .18, .18], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.03, .03, .03], bgb: [.05, .05, .05], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const GO = '#e9ae2a', WH = '#f4f2ea', INK = '#0a0a0a';
const SIGN = { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#1a1a1a', res: 640, fz: .112, lw: .78, ly: .4 };
// a camera straight at a wall: cx, cy is the middle of what we look at, h = units from the top of the screen to the bottom, el = how far above it we stand
const front = (when, cx, cy, h, d, el = 0, cz = 0, fov = 24) => { const D = h / 2 / Math.tan(fov * PI / 360), a = el * PI / 180; return [when, [cx, cy + D * sin(a), cz + D * cos(a)], [cx, cy, cz], fov, d]; };
// words on a flat face
const face = (w, h, draw, res = 260) => texq(w, h, draw, 0, 0, 0, 0, { res, glow: 1 });
const word = (w, h, bg, str, c = INK, size = .62, res = 260) => face(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = c; g.font = `${H * size}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, W / 2, H * .54); }, res);
const pop = q => q <= 0 ? .001 : q >= 1 ? 1 : back(q);
const headTop = (s, k, ...m) => G(...m).in(s.P[k].head);
// ------------------------------------------------------------------ 111 · dodgy dice. A back alley: a chalkboard with a slot for every way of making every total
const PIPS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8], 8: [0, 1, 2, 3, 5, 6, 7, 8] };
const dface = (n, size, gold) => face(size, size, (g, W, H) => { g.fillStyle = gold ? GO : WH; g.fillRect(0, 0, W, H); g.strokeStyle = gold ? '#8f6512' : '#8a8880'; g.lineWidth = W * .07; g.strokeRect(0, 0, W, H); g.fillStyle = INK; if (n === '?') { g.font = `${H * .68}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', W / 2, H * .54); return; } for (const i of PIPS[n]) { g.beginPath(); g.arc(W * (.24 + .26 * (i % 3)), H * (.24 + .26 * Math.floor(i / 3)), W * .105, 0, TAU); g.fill(); } });
const die = (ns, size, gold) => { const h = size / 2, o = G(B(size, size, size, gold ? '#8f6512' : '#8a8880', 0, -h, 0)); const P = [[0, 0, h, 0, 0], [h, 0, 0, 0, PI / 2], [-h, 0, 0, 0, -PI / 2], [0, 0, -h, 0, PI], [0, h, 0, -PI / 2, 0], [0, -h, 0, PI / 2, 0]]; P.forEach(([x, y, z, rx, ry], i) => { const f = dface(ns[i], size * .96, gold); f.position.set(x * 1.006, y * 1.006, z * 1.006); f.rotation.set(rx, ry, 0); o.add(f); }); return o; };
const A1 = [1, 2, 2, 3, 3, 4], A2 = [1, 3, 4, 5, 6, 8], CX = t => (t - 7) * .98, SY = i => -2.75 + i * .68, RX = i => (i - 2.5) * 1.35, Y1 = 3.36, Y2 = 2.13;
F.QQ111 = lesson({
  skin: SK.noir, n: 14, ask: 5, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'quirky*.6', cy: [800, 930, 640], y0: 992, rowZ: 45, rowH: 62,
  facts: [['3@every', 'totals:', 'same as normal', 'g'], ['4@1', 'first:', '1 2 2 3 3 4']],
  cast: { d: ['s1 h:curtain/black t:hoodie/grey l:char f:black nomark', 0, -30, 0, { to: 'cam', arm: 'hold' }] }, hold0: { d: 'die' }, acts: { 13: 'd:smug+hold', 14: 'd:grin+hold' },
  work: [['7@1', 'only 1 way to 2: ', '7@exactly', '{g|one 1}'], ['8@3', '3 is already full: ', '8@can\'t', '{g|no 2}'], ['9@4', '4 needs 1 more: ', '9@has', '{g|a 3}'], ['11@12', 'only 12 = 4 + ', '11@8', '{g|8}']], answer: ['12@1', '1, 3, 4, 5, 6, 8'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the alley: brick wall, ground, a drainpipe and a lamp
    const rn = rng('alley'), br = []; for (let j = 0; j < 30; j++) for (let i = -9; i <= 9; i++) { const v = ['#252525', '#2b2b2b', '#202020', '#292929'][Math.floor(rn() * 4)]; br.push([1.14, .5, .2, v, i * 1.2 + (j % 2 ? .6 : 0), -8 + j * .56, -1.4]); } s.add(bake(br), B(30, 20, .1, '#111111', 0, -9, -1.55), B(30, .3, 8, '#3a3a3a', 0, -8.1, 1), C(.16, .16, 18, '#4a4a4a', -6.3, -8, -1.1, 16));
    s.add(G(C(.06, .06, 1.2, '#555555', 0, 0, 0, 8).rx(PI / 2), C(.2, .55, .4, '#6a6a6a', 0, -.1, 1.2, 24), S(.17, '#ffffff!', 0, -.13, 1.2, 2)).at(0, 6.3, -1.3));
    const sill = G(B(9, .35, 2.4, '#5a5a5a', 0, -.35, 0), B(8.6, 2.6, 2.1, '#2e2e2e', 0, -2.95, 0), ...[-3, 0, 3].map(x => B(.16, 2.6, .05, '#4a4a4a', x, -2.95, 1.08))); sill.position.set(0, -1.55, 0); s.add(sill);
    const d1 = die([1, 2, 3, 4, 2, 3], 2.2), d2 = die(['?', '?', '?', '?', '?', '?'], 2.2, true); s.add(d1, d2);
    // the chalkboard: a slot for every way of making every total with normal dice
    const board = G(R(11.4, 8.4, .2, '#0b0b0b', 0, -4.1, -.45, .1), ...[-1, 1].map(q => B(11.6, .14, .3, '#9a978e', 0, q * 4.2 - .07, -.4)), ...[-1, 1].map(q => B(.14, 8.4, .3, '#9a978e', q * 5.75, -4.2, -.4))); s.add(board);
    const slots = [], white = []; for (let t = 2; t <= 12; t++) { const n = 6 - abs(t - 7); for (let i = 0; i < n; i++) { const a = G(Q(.9, .62, '#55534e!'), Q(.8, .52, '#161616!', 0, 0, .006)).at(CX(t), SY(i), -.2), b = Q(.82, .54, '#d9d7cf!', CX(t), SY(i), -.16); board.add(a); s.add(b); white.push([b, t, i]); slots.push(a); } const lb = word(.9, .55, '#0b0b0b', String(t), WH, .82); lb.position.set(CX(t), -3.56, -.18); board.add(lb); }
    const row1 = A1.map((n, i) => { const o = dface(n, 1.05); o.position.set(RX(i), Y1, 0); s.add(o); return o; }), qs = A2.map((n, i) => { const o = dface('?', 1.05, true); o.position.set(RX(i), Y2, 0); s.add(o); return o; }), row2 = A2.map((n, i) => { const o = dface(n, 1.05, true); o.position.set(RX(i), Y2, .02); s.add(o); return o; });
    const no2 = dface(2, 1.05); no2.position.set(RX(1), Y2, .12); s.add(no2);
    // when each gold face turns up, and its six chips drop into their slots
    const T2 = s.T2 = [w(7, 'exactly'), w(9, 'has'), w(10, '4', 0), w(10, '5'), w(10, '6'), w(11, '8')]; const used = {}; const chips = []; A2.forEach((b, j) => A1.forEach((a, i) => { const tt = a + b, k = used[tt] = (used[tt] || 0); used[tt]++; const o = word(.84, .56, GO, String(tt - a), INK, .82, 200); s.add(o); chips.push({ o, i, j, x: CX(tt), y: SY(k), t: T2[j] + .12 + i * .09 }); }));
    const L4 = ['1', '2', '2#2', '3', '3#2', '4'].map((q, i) => [w(4, '1'), w(4, '2'), w(4, '2#2'), w(4, '3'), w(4, '3#2'), w(4, '4')][i]);
    const T_ = s.T = { boardIn: w(3, 'every', -.45), fill: w(3, 'every'), gone: w(4, 'first', -.2), q: w(5, 'other', -.2), c2: w(8, 'can\'t') };
    s.sfx.push({ n: 'thud', t: w(2, 'brought') + .1, g: .5 }, { n: 'thud', t: w(2, 'dice') + .1, g: .4 }, ...L4.map(t => ({ n: 'click', t, g: .35 })), ...T2.map(t => ({ n: 'cards', t: t + .1, g: .4 })), { n: 'wrong', t: T_.c2, g: .35 });
    // the sign, then the alley
    const k0 = intro(s, plate('JANE STREET', 'Dodgy dice #111', 4.2, 2.6, SIGN), 0, 1, 14);
    view(s, [k0, front({ t: 1.0 }, 0, .1, 15.5, 1.5, 4), front(3, 0, .1, 21.3, 1.0), front(7, 0, .1, 21.3, 1)], .12);
    headTop(s, 'd', C(.3, .3, .05, '#1c1c1c', 0, .3, 0, 24), C(.19, .23, .16, '#1c1c1c', 0, .32, 0, 24)); const held_ = die([1, 3, 4, 5, 6, 8], .34, true); held_.rotation.set(.3, .5, 0); s.prop('die', held_, [0, .1, .12, 0, 0, 0, 1]);
    const boss = guest(s, 'd', { x: 540, y: 600, h: 225 });
    return t => { boss(t);
      // two dice land on the ledge, then make way for the board
      const out = eio((t - T_.boardIn) / .6); sill.visible = out < 1; sill.position.y = -1.55 - 9 * out; [d1, d2].forEach((o, i) => { const t0 = i ? w(2, 'dice', -.15) : w(2, 'brought', -.15), q = cl((t - t0) / .35); o.visible = q > 0 && out < 1; o.position.set(i ? 1.75 : -1.75, -.45 + 5 * (1 - q) ** 2 - 9 * out, .2); o.rotation.set(.22 + 3 * (1 - q), (i ? -.55 : .55) + (i ? 0 : .9 * sin((t - t0) * 1.3) * q), 0); });
      board.visible = t > T_.boardIn; board.position.y = -10 * (1 - eo(cl((t - T_.boardIn) / .6)));
      white.forEach(([o, tt, i], n) => { const q = cl((t - T_.fill - (tt - 2) * .13 - i * .03) / .2); o.visible = q > 0 && t < T_.gone + .4; o.scale.setScalar(Math.max(.001, pop(q) * (1 - cl((t - T_.gone) / .4)))); });
      row1.forEach((o, i) => { o.visible = t > L4[i] - .1; let z = pop(cl((t - L4[i] + .1) / .3)); if (t > w(8, 'each', 0) && t < w(9, '3') && (i === 1 || i === 2)) z *= 1.12; if (t > w(9, 'both') && t < w(9, 'need') && (i === 3 || i === 4)) z *= 1.12; if (t > w(11, 'biggest') && t < w(11, '8') + .6 && i === 5) z *= 1.18; o.scale.setScalar(z); });
      qs.forEach((o, i) => { const q = cl((t - T_.q - i * .07) / .25); o.visible = q > 0 && t < T2[i]; o.scale.setScalar(pop(q)); });
      row2.forEach((o, i) => { o.visible = t >= T2[i]; let z = pop(cl((t - T2[i]) / .3)); const b = t - w(12, String(A2[i])); if (b > 0 && b < .35) z *= 1 + .2 * sin(PI * b / .35); o.scale.setScalar(z); });
      no2.visible = t > w(8, 'can\'t', -.3) && t < w(9, '3', -.1);
      chips.forEach(c => { const q = cl((t - c.t) / .5), e = eio(q); c.o.visible = q > 0; c.o.position.set(lerp(RX(c.j), c.x, e), lerp(Y2, c.y, e) + .5 * sin(PI * e), lerp(.3, -.1, e)); });
      // for the joke the board is taken down and he is left in the alley with his dice
      slots.forEach(o => o.visible = true);
      if (t > s.gst + .15) { for (const o of [board, ...slots, ...row1, ...qs, ...row2, no2, ...chips.map(c => c.o), ...white.map(x => x[0])]) o.visible = false; sill.visible = d2.visible = d1.visible = true; sill.position.y = -1.55; d2.position.set(2.1, -.45, .2); d2.rotation.set(.22, -.55, 0); d1.position.set(-2.6, -.45, .2); d1.rotation.set(.22, .6, 0); } };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k;
    const col = (tt, str, c = 'g') => { const n = 6 - abs(tt - 7), a = P([CX(tt) - .53, SY(n - 1) + .4, 0]), b = P([CX(tt) + .53, -3.82, 0]); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], c, 9, { close: 1 }); if (str) k.tag(str, [(a[0] + b[0]) / 2, a[1] - 40], c, { z: 44 }); };
    const link = (j, i) => k.line([RX(j), Y2 + .56, .1], [RX(i), Y1 - .56, .1], 'g', 9, { k: 1 });
    const tile = (x, y) => P([x, y, .2]);
    if (past('7@1') && !past(8)) col(2, '1 way');
    if (past('8@3') && !past(9)) { col(3, '2 ways'); if (past('8@each')) { link(0, 1); link(0, 2); } if (past('8@can\'t')) { const c = tile(RX(1), Y2); k.cross(c[0], c[1], 42, 'w', on('8@can\'t', .3), 14); } }
    if (past('9@4') && !past(10)) { col(4, '3 ways'); if (past('9@both') && !past('9@has')) { link(0, 3); link(0, 4); } if (past('9@more') && !past('9@has')) { const c = P([CX(4), SY(2), 0]); k.tag('1 more', [c[0] - 96, c[1]], 'g', { k: on('9@more', .3), z: 40 }); } }
    if (past('11@12') && !past(12)) { col(12, '1 way'); if (past('11@4') && !past('11@8')) { const c = tile(RX(5), Y1); k.pts([[c[0] - 56, c[1] - 56], [c[0] + 56, c[1] - 56], [c[0] + 56, c[1] + 56], [c[0] - 56, c[1] + 56]], 'g', 9, { close: 1 }); } }
  },
});
// ------------------------------------------------------------------ 406 · change for a pound. A bar counter seen from above, and a ledger filled one coin at a time
const COINS = [['1p', .95, '#8d8b85'], ['2p', 1.15, '#8d8b85'], ['5p', .82, '#d9d7cf'], ['10p', 1.1, '#d9d7cf'], ['20p', .95, '#d9d7cf'], ['50p', 1.2, '#d9d7cf'], ['£1', 1.05, GO]];
const coin = (txt, r, c) => { const f = face(2 * r, 2 * r, (g, W, H) => { g.fillStyle = c; g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, TAU); g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = W * .028; g.beginPath(); g.arc(W / 2, H / 2, W * .4, 0, TAU); g.stroke(); g.fillStyle = INK; g.font = `${H * (txt.length > 2 ? .34 : .42)}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H * .53); }, 220); f.material.cut = true; const top = texq(2 * r, 2 * r, f.tex.draw, 0, .161, 0, 0, { res: 220, glow: 1, cut: true }).rx(-PI / 2); return G(C(r, r, .16, c === GO ? '#8f6512' : '#77756f', 0, 0, 0, 48), top); };
const flat = (m, x, y, z) => { m.rotation.x = -PI / 2; m.position.set(x, y, z); return m; };
const HOME = [[-3.4, -2.1], [-.9, -2.2], [1.45, -2.15], [3.8, -2.05], [-2.6, .55], [.1, .5], [2.8, .55]], LZ = i => -2.85 + i * 1.02, PX = [-3.75, -2.45, -1.15, .15, 1.45, 2.75, 4.5], PL = ['0p', '1p', '2p', '3p', '4p', '5p', '£1'], R1 = [1, 1, 1, 1, 1, 1, 1], R2 = [1, 1, 2, 2, 3, 3, 51], Z0 = -2.7, Z1 = -1.1, Z2 = 1.1;
F.QQ406 = lesson({
  skin: SK.noir, n: 14, ask: 3, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'lofi*.65', cy: [800, 900, 630], y0: 992, rowZ: 45, rowH: 62,
  facts: [['2@coins', 'coins:', 'as many as you like'], ['3@£1', 'make', 'exactly £1', 'g']],
  cast: { b: ['s4 h:bun/brown t:turtle/char l:black f:black lash nomark', 0, -30, 0, { to: 'cam', arm: 'hold' }] }, hold0: { b: 'card' }, acts: { 13: 'b:happy+hold', 14: 'b:worry+hold' },
  work: [['6@1', 'only 1p: {g|1} way'], ['8@old', 'new = old ', '8@plus', '+ the one {g|2p back}'], ['9@5p', 'then add 5p, 10p, 20p, 50p'], ['11@last', 'then 4,562 ', '11@£1', '+ {g|1}']], answer: ['12@4,563', '4,563 ways'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the bar: dark planks, a brass rail along the top, a glass and a saucer
    for (let i = -12; i <= 12; i++) s.add(B(40, .2, .98, ['#2a2a2a', '#303030', '#262626'][(i + 12) % 3], 0, -.2, i)); s.add(C(.14, .14, 30, '#8a8880', 15, .3, -7.2, 16).rz(PI / 2));
    s.add(G(C(.75, .75, .05, '#4a4a4a', 0, 0, 0, 32), C(.5, .42, 1.1, '#bdbab2', 0, .05, 0, 24), C(.42, .42, .03, '#e8e6de', 0, 1.14, 0, 24)).at(4.7, 0, 4.3));
    const big = COINS.map(([n, r, c], i) => { const o = coin(n, r, c); s.add(o); return o; });
    // two rows of prices: how many ways to make each one
    const tile = (str, wd, h, bg, c, sz = .66) => { const o = G(); const f = word(wd, h, bg, str, c, sz); flat(f, 0, .05, 0); o.add(f); s.add(o); return o; };
    const heads = PL.map((n, i) => tile(n, i === 6 ? 1.6 : 1.15, .8, '#141414', WH)); const c1 = R1.map((n, i) => tile(String(n), i === 6 ? 1.6 : 1.15, 1.25, WH, INK)), c2 = R2.map((n, i) => tile(String(n), i === 6 ? 1.6 : 1.15, 1.25, GO, INK)); const k1 = coin('1p', .55, '#8d8b85'), k2 = coin('2p', .6, '#8d8b85'); s.add(k1, k2);
    // the ledger, one line for each kind of coin
    const book = G(R(8.6, .12, 7.5, '#d9d7cf', 0, 0, 0, .05), R(9, .06, 7.9, '#4a4a4a', 0, -.05, 0, .1), ...N(8, i => B(8, .012, .025, '#8a8880', 0, .12, -3.71 + i * 1.02)), B(.05, .014, 7.1, '#8a8880', -2.1, .12, -.13)); s.add(book);
    const total = ['1', '51', '541', '2,156', '4,111', '4,562', '4,563']; const lc = COINS.map(([n, r, c]) => { const o = coin(n, .46, c); s.add(o); return o; }), nums = total.map((n, i) => { const o = G(flat(word(5, .92, i === 6 ? GO : '#d9d7cf', n, INK, .86), 0, 0, 0)); s.add(o); return o; });
    const NT = s.NT = [w(9, 'Then', -.1), w(9, 'Then', .1), w(9, '541'), w(9, '2,156'), w(10, '4,111'), w(10, '4,562'), w(12, '4,563')]; const T_ = s.T = { strip: w(6, 'If', -.25), two: w(7, 'bring', -.15), book: w(9, 'Then', -.35), last: w(11, 'handing', -.2), quip: s.u[12].s - .45 };
    const C1 = s.C1 = N(7, i => lerp(w(6, '1p'), w(6, 'price'), i / 6)); const C2 = s.C2 = [w(7, 'price', 0), w(7, 'price', .15), w(7, 'don\'t', .1), w(7, 'don\'t', .3), w(7, 'left', 0), w(8, '2', .2), w(8, '51', -.1)];
    s.sfx.push(...COINS.map((_, i) => ({ n: 'coin', t: w(2, '1p') + i * .36, g: .35 })), ...C1.map(t => ({ n: 'click', t, g: .25 })), ...C2.map(t => ({ n: 'click', t, g: .3 })), ...NT.slice(2).map(t => ({ n: 'coin', t, g: .45 })), { n: 'slide', t: T_.last, g: .5 });
    const lead = [w(2, '1p'), w(2, '2p'), w(2, '5p'), w(2, '10p'), w(2, '20p'), w(2, '50p'), w(2, '£1')];
    // the sign is a card standing over the bar, and it is slid away
    const sg = plate('EY', 'Change for a pound #406', 4.6, 2.85, { ...SIGN, fz: .082 }), k0 = intro(s, sg, 0, 3, 0, { rx: -1.3 }); s.bnr = t => { const q = ei((t - 1.5) / 1); sg.position.set(-9 * q, 3, 0); sg.rotation.z = .5 * q; sg.visible = q < 1; };
    const top = (when, z, h, d) => front(when, 0, 0, h, d, 76, z);
    view(s, [k0, top({ t: .95 }, -.3, 19, 1.5), top(5, -.2, 20.5, 1), top(9, -.1, 21.3, 1)], .1);
    headTop(s, 'b', C(.31, .31, .03, '#d9d7cf', 0, .3, 0, 24), C(.2, .23, .14, '#d9d7cf', 0, .31, 0, 24)); const card = G(B(.5, .32, .02, '#f4f2ea', 0, -.16, 0), Q(.42, .06, '#1c1c1c', 0, .08, .013), Q(.1, .08, GO, -.14, -.02, .013), ...N(3, i => T(.04 + i * .035, .007, '#1c1c1c', .06, -.05, .015, 16, undefined, PI / 2).rz(-PI / 4))); s.prop('card', card, [0, .14, .12, 0, 0, 0, 1.15]);
    const boss = guest(s, 'b', { x: 540, y: 590, h: 225 });
    return t => { boss(t);
      const away = eio((t - T_.strip) / .5); big.forEach((o, i) => { const q = cl((t - lead[i] + .1) / .3); const wait = t < lead[0] - .1; const hx = HOME[i][0], hz = HOME[i][1]; o.visible = (q > 0 || wait) && away < 1; o.position.set(hx + (i % 2 ? 12 : -12) * away, wait ? 0 : 0, hz); o.scale.setScalar(wait ? .8 : lerp(.8, 1, cl(q)) * (1 + .18 * sin(PI * q))); });
      const inS = t > T_.strip + .2 && t < T_.book + .3, go = eio((t - T_.book) / .4), dx = -13 * go;
      heads.forEach((o, i) => { o.visible = inS; o.position.set(PX[i] + dx, 0, Z0); });
      [[c1, C1, Z1], [c2, C2, Z2]].forEach(([L, T, z], r) => L.forEach((o, i) => { const q = cl((t - T[i]) / .3); o.visible = inS && q > 0; o.position.set(PX[i] + dx, 0, z); o.scale.setScalar(pop(q)); }));
      k1.visible = inS; k1.position.set(-5.05 + dx, 0, Z1); k2.visible = inS && t > T_.two; k2.position.set(-5.05 + dx, 0, Z2); k2.scale.setScalar(pop(cl((t - T_.two) / .3)));
      const bk = eo(cl((t - T_.book - .15) / .45)), gone = eio((t - T_.quip) / .4), bx = 13 * (1 - bk); book.visible = bk > 0; book.position.set(bx, 0, .2 - 14 * gone);
      lc.forEach((o, i) => { o.visible = bk > 0; let x = -3.2 + bx, z = LZ(i), sc = 1; if (i === 6 && t > T_.last && t < NT[6]) { const q = eio((t - T_.last) / .7); x = lerp(6, x, q); sc = lerp(2.6, 1, eio((t - T_.last - .5) / .5)); } if (i === 6 && t <= T_.last) o.visible = false; o.position.set(x, .13 + (sc - 1) * .2, z - 14 * gone); o.scale.setScalar(sc); });
      nums.forEach((o, i) => { const q = cl((t - NT[i]) / .3); o.visible = bk > 0 && q > 0; o.position.set(1.05 + bx, .14, LZ(i) - 14 * gone); o.scale.setScalar(pop(q)); });
      // for the joke, the pound is left on the bar
      if (gone > .9) { big[6].visible = true; big[6].position.set(2.9, 0, 1.2); big[6].scale.setScalar(1.3); } };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k;
    if (t > s.T.strip + .4 && t < s.T.book) {
      k.tag('ways to make each price', [540, P([0, 0, Z0])[1] - 80], 's', { k: cl((t - s.T.strip - .4) / .3), z: 46 }); const d = P([(PX[5] + PX[6]) / 2 - .1, 0, Z1]), e = P([(PX[5] + PX[6]) / 2 - .1, 0, Z2]); k.tag('…', [d[0], d[1]], 'w', { z: 44, plain: 1 }); if (t > s.C2[5]) k.tag('…', [e[0], e[1]], 'w', { z: 44, plain: 1 });
      // making 4p: don't use a 2p, or use one and make what is left
      const down = P([PX[4], 0, Z1 + .65]), to = P([PX[4], 0, Z2 - .65]), from = P([PX[2], 0, Z2 + .68]), end = P([PX[4], 0, Z2 + .68]);
      if (past('7@don\'t') && !past('8@51')) k.arrow(down[0], down[1], to[0], to[1], 'w', 12, { k: on('7@don\'t', .35) });
      if (past('7@do#2') && !past('8@51')) { const q = on('7@do#2', .45), low = from[1] + 90; k.pts([from, [from[0], low], [lerp(from[0], end[0], q), low]], 'g', 12); if (q >= 1) k.arrow(end[0], low, end[0], end[1], 'g', 12); k.tag('2p back', [(from[0] + end[0]) / 2, low + 4], 'g', { k: on('7@do#2', .3), z: 44 }); }
      if (past('7@left') && !past('8@51')) k.tag('1 + 2 = 3', [770, from[1] + 94], 'g', { k: on('7@left', .3), z: 48 });
    }
    if (t > s.T.book + .6 && t < s.T.quip) { k.tag('coins so far', P([-3.2, 0, -3.57]), 's', { k: cl((t - s.T.book - .6) / .3), z: 36 }); k.tag('ways to make £1', P([1.05, 0, -3.57]), 's', { k: cl((t - s.T.book - .6) / .3), z: 36 }); let last = -1; s.NT.forEach((x, i) => { if (t >= x) last = i; }); if (last >= 0 && last < 6) { const a = P([-4.15, .15, LZ(last) - .49]), b = P([4.15, .15, LZ(last) + .49]); k.pts([a, [b[0], a[1]], b, [a[0], b[1]]], 'g', 8, { close: 1 }); } if (past('11@coin')) k.tag('+1', P([3.3, .2, LZ(6)]), 'g', { k: on('11@coin', .3), z: 46, a: 1 - on('12@4,563', .2) }); }
  },
});
// ------------------------------------------------------------------ 159 · two hands the same. A station clock at night, and a ring of 143 lights round it
const CR_ = 3.05, pt = (a, r, z = .4) => [r * sin(a * TAU), r * cos(a * TAU), z];
const hand = () => { const o = G(B(.17, 2.75, .06, INK, 0, -.3, 0), poly([[-.2, 0], [.2, 0], [0, .34]], .06, INK, 0, 2.4, 0)); return o; };
const hm = turn => { const m = Math.round(turn * 720) % 720, h = Math.floor(m / 60) || 12; return `${h}:${String(m % 60).padStart(2, '0')}`; };
const A_ = 28 / 143, B_ = 50 / 143;
F.QQ159 = lesson({
  skin: SK.noir, n: 14, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'waltz*.55', cy: [800, 905, 645], y0: 992, rowZ: 45, rowH: 62,
  facts: [['2@same', 'hands:', 'identical'], ['4@12', 'count', '12 hours', 'g']],
  cast: { m: ['s2 h:side/brown t:apron/white l:char f:black mo:brown nomark', 0, -30, 0, { to: 'cam', arm: 'pointL' }] }, acts: { 13: 'm:smug+pointL', 14: 'm:happy+pointL' },
  work: [['6@Go', 'minute = 12 × the hour turn'], ['7@Go', 'swapped: hour = 12 × minute'], ['8@144#2', '144 − 1 = ', '9@143#1', '{g|143} whole laps'], ['10@11', '11 are on top: ', '11@minus', '143 − {g|11}']], answer: ['12@132', '132 times'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the station: tiled wall, platform with its white edge, two posts and a bench
    const tl = []; for (let j = 0; j < 22; j++) for (let i = -10; i <= 10; i++) tl.push([1.26, .66, .1, (i + j) % 5 ? '#232323' : '#282828', i * 1.32, -7.5 + j * .72, -1]); s.add(bake(tl), B(30, 20, .1, '#131313', 0, -8, -1.1), B(30, .4, 6, '#4a4a4a', 0, -7.6, 1), B(30, .06, .4, '#e8e6de', 0, -7.2, 3.6));
    [-6.2, 6.2].forEach(x => s.add(C(.22, .3, 16, '#3c3c3c', x, -7.5, -.2, 20))); s.add(B(3.4, .2, .8, '#6a6a6a', -2.6, -6.3, 0), B(3.4, .8, .12, '#6a6a6a', -2.6, -5.8, -.4), B(.12, .9, .6, '#3a3a3a', -4.1, -7.2, 0), B(.12, .9, .6, '#3a3a3a', -1.1, -7.2, 0));
    // the clock
    const clock = G(); s.add(clock); const add = (...o) => clock.add(...o);
    add(B(.3, 3, .3, '#3a3a3a', 0, 3.3, -.6), C(CR_ + .55, CR_ + .55, .5, '#1a1a1a', 0, 0, 0, 96).rx(PI / 2).at(0, 0, -.55), T(CR_ + .5, .09, '#bdbab2', 0, 0, -.02, 96), C(CR_, CR_, .1, '#e8e6de', 0, 0, 0, 96).rx(PI / 2).at(0, 0, -.06));
    add(...N(60, i => i % 5 ? B(.035, .14, .03, '#55534e', 0, -.07, 0).rz(-i / 60 * TAU).at(...pt(i / 60, CR_ - .14, .06)) : null).filter(Boolean)); N(12, i => { const f = face(.7, .55, (g, W, H) => { g.fillStyle = '#e8e6de'; g.fillRect(0, 0, W, H); g.fillStyle = INK; g.font = `${H * .9}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i || 12), W / 2, H * .55); }, 200); f.position.set(...pt(i / 12, CR_ - .42, .05)); add(f); });
    const h1 = hand(), h2 = hand(); h1.position.z = .14; h2.position.z = .22; add(h1, h2, C(.2, .2, .34, GO, 0, 0, 0, 24).rx(PI / 2).at(0, 0, .12));
    const lights = N(143, i => { const o = S(.062, GO + '!', ...pt(i / 143, CR_ + .24, .05), 1), x = S(.15, '#ffffff!', ...pt(i / 143, CR_ + .24, .1), 1); add(o, x); return [o, x]; });
    // where the two hands are, in turns
    const T_ = s.T = { three: w(3, 'Most', -.2), swapT: w(3, 'sometimes', -.2), sw: w(3, 'swap', 0), ask: w(4, 'How', -.2), fast: w(6, 'minute', -.1), meas: w(6, 'measure', -.1), go: w(6, 'Go', -.1), there: w(6, "that's", -.1), swap7: w(7, 'swap', -.1), go7: w(7, 'Go', -.1), land: w(7, 'land', -.1), one: w(8, 'one', -.1), other: w(8, 'other', -.15), sq: w(8, '144#1', -.15), far: w(8, '144#2', -.1), back: w(8, 'back', -.1), once: w(9, 'already', -.1), laps: w(9, 'whole', -.3), l0: w(9, '143#2', -.3), x0: w(10, '11', -.1), quip: s.u[12].s - .45 };
    const run = (t0, d) => eio((s.now_ - t0) / d);
    const state = s.state = t => { s.now_ = t; let a = A_, b = B_;
      if (t > T_.three) { a = lerp(a, 0, run(T_.three, .7)); b = lerp(b, .25, run(T_.three, .7)); }
      if (t > T_.swapT) { a = lerp(a, A_, run(T_.swapT, .5)); b = lerp(b, B_, run(T_.swapT, .5)); }
      if (t > T_.swap7 && t <= T_.l0) { const q = run(T_.swap7, .8); a = lerp(A_, B_, q); b = lerp(B_, A_, q); }
      if (t > T_.l0) { const q = cl((t - T_.l0) / 1.6); if (q < 1) { const i = Math.floor(q * 142); a = i / 143; b = (12 * a) % 1; } else { a = A_; b = B_; } }
      if (t > T_.x0 && t < w(11, '143', -.1)) { const i = Math.min(10, Math.floor(cl((t - T_.x0) / 2.6) * 11)); a = b = i / 11; }
      return [a, b]; };
    s.sfx.push({ n: 'tick', t: T_.three + .5, g: .5 }, { n: 'swoop', t: T_.swapT, g: .4 }, { n: 'ding', t: T_.sw, g: .4 }, { n: 'slide', t: T_.go, g: .4 }, { n: 'swoop', t: T_.swap7, g: .4 }, { n: 'slide', t: T_.go7, g: .4 }, { n: 'ding', t: T_.land + .2, g: .35 }, ...N(8, i => ({ n: 'tick', t: T_.l0 + i * .2, g: .35 })), ...N(11, i => ({ n: 'click', t: T_.x0 + i * 2.6 / 11, g: .35 })));
    const k0 = intro(s, plate('DA VINCI', 'Two hands the same #159', 4.4, 2.7, { ...SIGN, fz: .08 }), 0, 0, 14);
    view(s, [k0, front({ t: .95 }, 0, 0, 16.5, 1.6, 0), front(4, 0, 0, 18, 1), front(6, 0, 0, 19.4, 1)], .12);
    headTop(s, 'm', C(.24, .24, .22, '#f4f2ea', 0, .3, 0, 24), S(.27, '#f4f2ea', 0, .56, 0, 2).sc(1, .6, 1));
    // the oven he means
    const oven = G(R(1.1, 1.1, .5, '#8a8880', 0, -.55, 0, .05), B(1.0, .28, .04, '#141414', 0, .2, .26), word(.48, .2, '#141414', '4:12', GO, .9, 400).at(0, .34, .29), B(.82, .5, .04, '#1c1c1c', 0, -.42, .26), B(.82, .06, .08, '#e8e6de', 0, .09, .3), ...[-.36, .36].map(x => C(.06, .06, .08, '#e8e6de', x, 0, 0, 16).rx(PI / 2).at(x, .34, .26))); s.add(oven);
    const boss = guest(s, 'm', { x: 330, y: 610, h: 215, yaw: .25 });
    return t => { boss(t); const [a, b] = state(t); h1.rotation.z = -a * TAU; h2.rotation.z = -b * TAU;
      lights.forEach(([o, x], i) => { const on = t > T_.l0 + i / 143 * 1.6, lap = i % 13 === 0, off = lap && t > T_.x0 + (i / 13) * 2.6 / 11; o.visible = on && !off; x.visible = false; });
      const q = cl((t - T_.quip) / .4); oven.visible = q > 0; clock.visible = t < s.gst + .15; if (q > 0) place(s, t, oven, { x: 772 + 500 * (1 - eo(q)), y: 690, h: 390, unit: 1.1, up: 0, yaw: -.2, near: .55 }); };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, T_ = s.T, [a, b] = s.state(t), C0 = P([0, 0, .4]);
    const arc = (from, len, r, c, w = 12, head) => { if (abs(len) < .004) return; const L = N(61, i => P(pt(from + len * i / 60, r))); k.pts(L, c, w); if (head) { const p = L[60], q = L[57]; k.arrow(q[0], q[1], p[0] + (p[0] - q[0]) * .6, p[1] + (p[1] - q[1]) * .6, c, w); } };
    const name = (turn, str, c, r = 1.75) => k.tag(str, P(pt(turn, r)), c, { z: 46 });
    const times = (str, c = 'g') => k.tag(str, [540, C0[1] + 228], c, { z: 52 });
    // one turn of length x laid end to end n times, winding outwards so no piece lies on another
    const R0 = .65, R1 = 1.95, rad = (u, all) => lerp(R0, R1, u / all);
    const chain = (x, n, shown, w = 12) => { const all = x * n; for (let i = 0; i < n; i++) { const f = cl(shown - i); if (f <= 0) break; const L = N(31, j => { const u = x * (i + f * j / 30); return P(pt(u, rad(u, all))); }); k.pts(L, i % 2 ? '#8a8880' : 'g', w); const e = P(pt(x * i, rad(x * i, all))); k.disc('', e[0], e[1], 9, 'w'); } };
    const spoke = (turn, r, c) => { const a0 = P(pt(turn, 0)), a1 = P(pt(turn, r)); k.seg(a0[0], a0[1], a1[0], a1[1], c, 9); };
    const noon = () => { const a0 = P(pt(0, 0)), a1 = P(pt(0, 2.3)); k.seg(a0[0], a0[1], a1[0], a1[1], 'w', 5, { dash: [14, 14] }); };
    const end = (turn, str) => { const p = P(pt(turn, R1)); k.disc('', p[0], p[1], 22, 'g'); name(turn, str, 'g', 2.4); };
    if (past('2@same') && !past('3@Most')) { for (const x of [a, b]) name(x, 'hand', 'w'); }
    if (past('3@Most') && !past('3@sometimes')) { name(b, 'hour', 'w'); name(a, 'minute', 'w'); times('swapped: no such time', 'w'); }
    if (past('3@sometimes') && !past(4)) { const sw = past('3@swap'); name(a, sw ? 'minute' : 'hour', sw ? 'w' : 'g'); name(b, sw ? 'hour' : 'minute', sw ? 'g' : 'w'); times(sw ? 'also real: ' + hm(B_) : 'real time: ' + hm(A_)); }
    if (past(4) && !past(6)) times(`${hm(A_)}  or  ${hm(B_)}?`);
    // line 6: the hour hand's turn from 12, then twelve of it
    if (past(6) && t < T_.swap7) {
      if (t < T_.meas) { name(A_, 'hour', 'g', 2.4); name(B_, 'minute', 'w', 2.4); times('minute: 12 × as fast', 'w'); }
      else if (t < T_.go) { noon(); spoke(A_, 2.3, 'g'); arc(0, A_ * eio(on('6@measure', .6)), 1.3, 'g', 18, true); name(A_, 'hour', 'g', 2.4); times('from 12 to the hour hand'); }
      else { const q = cl((t - T_.go) / Math.max(.8, T_.there - T_.go)) * 12; noon(); chain(A_, 12, q); name(A_, 'hour', 'w', 2.4); if (q >= 12) { end(B_, 'minute'); times('12 of them: minute hand'); } else times(`${Math.min(12, Math.floor(q) + 1)} of 12`); }
    }
    // line 7: the hands change places, then the same from the other one
    if (t >= T_.swap7 && !past(8)) {
      if (t < T_.go7) times('swap the hands', 'w');
      else { const q = cl((t - T_.go7) / Math.max(.8, T_.land - T_.go7)) * 12; noon(); chain(B_, 12, q, 10); name(B_, 'minute', 'w', 2.4); if (q >= 12) { end(A_, 'hour'); times('12 of them: hour hand'); } else times(`${Math.min(12, Math.floor(q) + 1)} of 12`); }
    }
    // line 8: one after the other
    if (past(8) && !past(9)) {
      const hop = (x, y, r, c, q) => { let d = (y - x + 1) % 1; if (d > .5) d -= 1; arc(x, d * eio(q), r, c, 14, q >= 1); };
      if (t > T_.one) { name(A_, 'hour', 'g', 2.4); name(B_, 'minute', 'w', 2.4); hop(A_, B_, 1.75, 'g', cl((t - T_.one) / .5)); name((A_ + B_) / 2, '×12', 'g', 1.2); }
      if (t > T_.other) { hop(B_, A_, 2.15, 'w', cl((t - T_.other) / .5)); name((A_ + B_) / 2, '×12', 'w', 2.65); }
      if (t > T_.sq) times(t > T_.back ? 'back on the hour hand' : t > T_.far ? '144 × the hour hand' : '12 × 12 = 144');
    }
    // line 9: once is already done, the rest is whole laps
    if (past(9) && t < T_.l0) { noon(); spoke(A_, 2.3, 'g'); arc(0, A_, 1.3, 'g', 18, true); name(A_, 'hour', 'g', 2.4);
      if (t > T_.laps) { const q = cl((t - T_.laps) / 1) ; arc(0, q, 2.0, 'w', 12, true); }
      times(t > T_.laps ? 'other 143: whole laps' : t > T_.once ? 'gone once already' : '144 × the hour hand', t > T_.laps ? 'w' : 'g'); }
    if (t > T_.l0 && !past(10)) times(`${Math.min(143, Math.floor(cl((t - T_.l0) / 1.6) * 143))} places`);
    // strike out the 11 where the hands sit on top of each other
    if (past('10@11') && t < s.wt(11, 'minus') + .3) N(11, i => { const t0 = T_.x0 + i * 2.6 / 11; if (t > t0) { const p = P(pt(i / 11, CR_ + .24)); k.cross(p[0], p[1], 20, 'w', cl((t - t0) / .2), 9); } });
    if (past(10) && t < T_.quip) { if (past('10@top') && !past(11)) times('nothing to mix up', 'w'); else if (past('12@132')) times('132 times'); else if (past('11@minus')) times('143 − 11', 'w'); else if (past('10@11')) times(`${Math.min(11, 1 + Math.floor(cl((t - T_.x0) / 2.6) * 11))} on top`, 'w'); }
  },
});
// ------------------------------------------------------------------ 185 · who's the famous one? A party in silhouette, a knockout, then the checks
const WIN = 1, RING = N(10, i => { const a = -PI / 2 + (i - 1) * TAU / 10; return [4.3 * cos(a), -3.3 * sin(a)]; }), ROW = N(10, i => [(i - 4.5) * 1.08, 0]);
const OTH = [0, 2, 3, 4, 5, 6, 7, 8, 9], AROUND = N(10, i => { if (i === WIN) return [0, 0]; const a = PI / 2 + PI / 9 + OTH.indexOf(i) * TAU / 9; return [4.4 * cos(a), 3.7 * sin(a)]; });
// every game of the knockout: the two who meet, who goes on, how high it is drawn
const GAMES = [[0, 1, 1, 1], [2, 3, 3, 1], [5, 6, 6, 1], [7, 8, 8, 1], [3, 4, 4, 2], [8, 9, 9, 2], [1, 4, 1, 3], [6, 9, 6, 3], [1, 6, 1, 4]], LV = l => 1.45 + l * .8;
const person = (c, i) => { const hat = i % 3 === 0 ? C(0, .18, .42, '#d9d7cf', 0, 1.62, 0, 16) : i % 3 === 1 ? S(.27, c, 0, 1.46, -.06, 2) : null; return G(C(.2, .4, 1.05, c, 0, 0, 0, 20), S(.22, c, 0, 1.02, 0, 2).sc(1.5, .8, 1), S(.27, c, 0, 1.4, 0, 2), hat); };
F.QQ185 = lesson({
  skin: SK.noir, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'funk*.55', cy: [800, 920, 650], y0: 992, rowZ: 45, rowH: 62,
  facts: [['2@10', '', '10 people'], ['2@know#2', 'famous:', 'knows nobody', 'g'], ['3@thing', 'ask:', 'does A know B?']],
  cast: { f: ['s1 w:.95 h:pony/blond t:tee/white l:char f:black lash nomark', 0, -30, 0, { to: 'cam', arm: 'phone' }] }, hold0: { f: 'ph' }, acts: { 12: 'f:happy+phone', 13: 'f:grin+phone' },
  work: [['6@knocks', '1 question, 1 person out'], ['7@9', '{g|9} knockout ', '8@18', '+ 18 checks = {g|27}'], ['9@3', 'the winner was in {g|3} already'], ['10@3', '27 − ', '10@questions', '{g|3}']], answer: ['11@24', '24 questions'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a room with a dance floor, tall windows with the city outside, and paper lanterns
    s.add(B(40, .2, 24, '#4d4d4d', 0, -.2, -2)); s.add(...N(9, i => B(.06, .01, 22, '#3a3a3a', -8 + i * 2, 0, -2))); s.add(B(40, 16, .2, '#1a1a1a', 0, 0, -8));
    [-4.4, 0, 4.4].forEach(x => { s.add(Q(2.8, 5.2, '#3c3c3c!', x, 3.6, -7.88), B(.12, 5.2, .1, '#0c0c0c', x, 1, -7.84), B(2.8, .12, .1, '#0c0c0c', x, 3.9, -7.84)); const rn = rng('w' + x); for (let i = 0; i < 9; i++) s.add(Q(.16, .22, '#9a978e!', x - 1.1 + rn() * 2.2, 1.4 + rn() * 2.2, -7.86)); });
    s.add(...N(7, i => G(C(.015, .015, 3, '#2a2a2a', 0, .3, 0, 6), S(.34, '#cfccc2!', 0, 0, 0, 2).sc(1, .85, 1)).at(-6 + i * 2, 6.6 - (i % 2) * .5, -5.5)));
    const ppl = N(10, i => { const a = person('#141414', i), b = person(GO, i); s.add(a, b); return [a, b]; }); const shades = G(B(.2, .1, .05, INK, -.13, 0, 0), B(.2, .1, .05, INK, .13, 0, 0), B(.1, .025, .05, INK, 0, .07, 0)); s.add(shades);
    const T_ = s.T = { row: w(7, 'knockout', -.5), g0: w(7, 'knockout', 0), g1: w(7, '1'), crown: w(7, '1', .2), round: w(8, 'check', -.35), quip: s.u[11].s - .45 };
    const GT = s.GT = N(9, i => lerp(w(7, 'After', -.2), w(7, '9', .1), i / 8));
    s.sfx.push(...GT.map(t => ({ n: 'click', t, g: .35 })), { n: 'ding', t: T_.crown, g: .4 }, { n: 'swoop', t: T_.row, g: .4 }, { n: 'swoop', t: T_.round, g: .4 }, { n: 'wrong', t: w(6, 'first#2', .2), g: .25 }, { n: 'wrong', t: w(6, 'second', .2), g: .25 });
    const k0 = intro(s, plate('G-RESEARCH', "Who's the famous one? #185", 4.4, 2.7, { ...SIGN, fz: .068 }), 0, 3, 14);
    const ring = (when, d, h = 17) => front(when, 0, .7, h, d, 36), row = (when, d) => front(when, 0, 2.6, 19.4, d, 5);
    view(s, [k0, ring({ t: .95 }, 1.5), ring(4, 1, 18), row({ t: T_.row }, 1.0), front({ t: T_.round }, 0, .6, 18.6, 1.0, 50)], .12);
    const pos = s.where = (i, t) => { const a = eio((t - T_.row) / .9), b = eio((t - T_.round) / .9); return [0, 1].map(j => lerp(lerp(RING[i][j], ROW[i][j], a), AROUND[i][j], b)); };
    const ph = G(R(.17, .32, .03, '#1c1c1c', 0, -.16, 0, .02), Q(.14, .26, '#e8e6de!', 0, 0, .018)); s.prop('ph', ph, [0, .06, .08, 0, 0, 0, 1.2]);
    const boss = guest(s, 'f', { x: 300, y: 620, h: 215, yaw: .2 });
    const star = person(GO, 0), glasses = G(B(.2, .1, .05, INK, -.13, 0, 0), B(.2, .1, .05, INK, .13, 0, 0), B(.1, .025, .05, INK, 0, .07, 0)).at(0, 1.4, .27); const famous = G(star, glasses); s.add(famous);
    return t => { boss(t); const gq = cl((t - T_.quip) / .4);
      ppl.forEach(([a, b], i) => { const [x, z] = s.where(i, t), isW = i === WIN && t > T_.crown, q = cl((t - w(2, '10', -.3) - i * .05) / .3), seen = t < w(2, '10', -.3) ? 1 : pop(q); const sc = (t > T_.row && t < T_.round ? .74 : 1) * seen; [a, b].forEach((o, j) => { o.visible = (j === 1) === isW && !(gq > .6); o.position.set(x, 0, z); o.scale.setScalar(Math.max(.001, sc)); }); });
      shades.visible = t > T_.crown && t < T_.quip; { const [x, z] = s.where(WIN, t), k = t < T_.round ? .74 : 1; shades.position.set(x, 1.4 * k, z + .27 * k); shades.scale.setScalar(k); }
      famous.visible = gq > 0; if (gq > 0) place(s, t, famous, { x: 750 + 500 * (1 - eo(gq)), y: 690, h: 215, unit: .56, up: 1.1, yaw: -.25, near: .55 }); };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, T_ = s.T; if (t >= T_.quip) return;
    const head = (i, y = 2.15) => { const [x, z] = s.where(i, t); return P([x, y, z]); };
    const mid = i => { const [x, z] = s.where(i, t); return [x, .9, z]; };
    const arrow = (i, j, c, q, w = 9, dash, off = 0, a0 = .18, a1 = .8) => { if (q <= 0) return; const p = P(mid(i)), r = P(mid(j)), L = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, nx = -(r[1] - p[1]) / L * off, ny = (r[0] - p[0]) / L * off; k.arrow(lerp(p[0], r[0], a0) + nx, lerp(p[1], r[1], a0) + ny, lerp(p[0], r[0], a1) + nx, lerp(p[1], r[1], a1) + ny, c, w, { k: q, dash }); };
    const out = (i, q) => { const p = head(i, 1.3); k.cross(p[0], p[1], 40, 'w', q, 13); };
    // the famous one: everybody knows them, they know nobody
    if (past('2@famous') && !past(3)) { const q = on('2@famous', .3); k.tag('famous?', head(WIN, 2.3), 'g', { k: q, z: 50 }); if (past('2@Everybody')) for (const i of [3, 5, 7, 9]) arrow(i, WIN, 'g', on('2@Everybody', .5), 8); }
    if (past('3@2') && !past('6@knocks')) { arrow(3, 7, 'w', on('3@2', .5), 11); k.tag('A', head(3), 'w', { k: on('3@first', .3), z: 46 }); k.tag('B', head(7), 'w', { k: on('3@second', .3), z: 46 }); if (past('3@knows')) { const p = P(mid(3)), r = P(mid(7)); k.tag('knows?', [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2 - 40], 'g', { k: on('3@knows', .3), z: 46 }); } }
    if (past('6@knocks') && !past(7)) {
      const pair = (i, j, yes, tq, tx) => { if (!past(tq)) return; arrow(i, j, yes ? 'g' : 'w', on(tq, .4), 11, yes ? null : [18, 14]); const p = P(mid(i)), r = P(mid(j)); k.tag(yes ? 'knows' : "doesn't", [lerp(p[0], r[0], .5), lerp(p[1], r[1], .5) - 36], yes ? 'g' : 'w', { k: on(tq, .3), z: 44 }); };
      pair(3, 6, true, '6@does'); if (past('6@first#2')) out(3, on('6@first#2', .3)); pair(8, 0, false, "6@don't"); if (past('6@second')) out(0, on('6@second', .3)); }
    // the knockout tree
    if (t > T_.row + .8 && t < T_.round + .2) { const a = 1 - cl((t - T_.round) / .25); const node = {}; N(10, i => node[i] = [ROW[i][0], 1.35, 0]);
      GAMES.forEach(([i, j, win, l], n) => { const q = cl((t - s.GT[n]) / .3), p = node[i], r = node[j], y = LV(l), x = (p[0] + r[0]) / 2; if (q > 0) { for (const [from, who] of [[p, i], [r, j]]) { const c = who === win && t > T_.crown && win === WIN ? 'g' : 'w'; k.pts([P(from), P([from[0], y, 0]), P([lerp(from[0], x, q), y, 0])], c, 8, { a }); } const lose = win === i ? j : i, m = lose === i ? p : r; if (q >= 1) { const c = P([m[0], y - .42, 0]); k.cross(c[0], c[1], 15, 's', 1, 8); } } node[win] = [x, y, 0]; });
      const cnt = s.GT.filter(x => t >= x).length; if (cnt) k.tag(`questions: ${cnt}`, [540, 345], 'g', { z: 52, a });
      if (past('7@1')) k.tag('1 left', [head(WIN, .2)[0], head(WIN, -.45)[1]], 'g', { k: on('7@1', .3), z: 44, a }); }
    // checking the one who is left
    if (t > T_.round + .7) {
      const asked = [0, 4, 6]; const nth = i => asked.indexOf(i);
      if (past('8@Does')) OTH.forEach((i, n) => { const done = nth(i) >= 0 && past('10@3'), q = cl((t - at('8@Does') - n * .05) / .3); arrow(i, WIN, done ? 's' : 'g', q, done ? 5 : 9, null, 13, .17, .77); });
      if (past('8@really')) OTH.forEach((i, n) => { const q = cl((t - at('8@really') - n * .05) / .3); arrow(WIN, i, 'w', q, 6, [14, 11], 13, .24, .8); });
      if (past('9@3')) asked.forEach((i, n) => { const p = P(mid(i)), r = P(mid(WIN)), q = cl((t - at('9@3') - n * .2) / .3); if (q > 0) k.disc(String(n + 1), lerp(p[0], r[0], .42), lerp(p[1], r[1], .42), 30, 'w', { k: q }); });
      const str = past('11@24') ? '24 questions' : past('10@3') ? '27 − 3' : past('8@27') ? '9 + 18 = 27' : past('8@18') ? '18 more checks' : past('8@check') ? 'check them' : ''; if (str) k.tag(str, [540, 345], 'g', { z: 52 });
      if (!past('9@asked')) k.tag('famous?', head(WIN, 2.25), 'g', { z: 40 }); }
  },
});
export default F;
