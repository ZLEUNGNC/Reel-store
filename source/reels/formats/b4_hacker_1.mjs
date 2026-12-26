// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, tube, sign, THREE } from '../../core/base2.mjs'; import { lesson, view, guest, intro, plate, hs } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const SIGN = (firm, title, o = {}) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw: .86, ly: .39, ...o });
const eyeAt = (at, az, el, d) => [at[0] + d * sin(az) * cos(el), at[1] + d * sin(el), at[2] + d * cos(az) * cos(el)];
const cam = (when, at, az, el, h, sec = 1.2, fov = 30) => [when, eyeAt(at, az, el, h / 2 / Math.tan(fov * PI / 360)), at, fov, sec];

// ------------------------------------------------------------------ 253 · knight on a keypad. A giant desk phone: every key is a tower, as tall as the number of codes that can end on it
const KP = { 1: [0, 0], 2: [1, 0], 3: [2, 0], 4: [0, 1], 5: [1, 1], 6: [2, 1], 7: [0, 2], 8: [1, 2], 9: [2, 2], 0: [1, 3] }, KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0], KX = k => (KP[k][0] - 1) * 1.32, KZ = k => (KP[k][1] - 1.5) * 1.17;
const KN = { 1: [6, 8], 2: [7, 9], 3: [4, 8], 4: [3, 9, 0], 5: [], 6: [1, 7, 0], 7: [2, 6], 8: [1, 3], 9: [2, 4], 0: [4, 6] };
const VAL = [null, Object.fromEntries(KEYS.map(k => [k, 1]))]; for (let n = 2; n <= 7; n++) VAL[n] = Object.fromEntries(KEYS.map(k => [k, KN[k].reduce((a, j) => a + VAL[n - 1][j], 0)]));
const TOT = VAL.map(v => v && KEYS.reduce((a, k) => a + v[k], 0)), CODE = [1, 8, 3, 4, 9, 2, 7];
F.QQ253 = lesson({
  skin: SK.hacker, n: 13, ask: 4, feats: ['quant_puzzles', 'brainteasers', 'interview_questions'], mood: 'nightin', look: LOOK, post: hacker, music: 'funk*.5', cy: [840, 960, 625], y0: 966,
  facts: [['2@knight', 'moves:', 'like a knight', 'g'], ['3@any', 'start:', 'any key', 'n'], ['3@7', 'code:', '7 numbers', 'b']],
  cast: { t: ['s3 h:mohawk/dark t:shirt/white l:black f:white nomark', 0, 0, 0, { to: 'cam', arm: 'shrug' }] }, acts: { 12: 't:smug+shrug', 13: 't:smug+shrug' },
  work: [['7@1', '1 number:   ', '7@10', '{g|10} codes'], ['8@adds', 'each key adds its jumps'], ['9@20', 'then {g|20}', '9@46', ', {g|46}'], ['10@104', 'then {g|104}', '10@240', ', {g|240}', '10@544', ', {g|544}'], ['11@jump', '7 numbers: ', '11@1,256', '{n|1,256}']], answer: ['11@1,256', '1,256 codes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .3, 30, '#141414', 0, -.95, 0), ...N(13, i => B(.035, .02, 24, '#3c3c3c', -9 + i * 1.5, -.645, 0)), R(4.6, .55, 5.1, '#3a3a3a', 0, -.65, 0, .2), R(4.3, .08, 4.8, '#232323', 0, -.12, 0, .03));
    // the handset and its curly lead, the screen at the back
    s.add(R(.42, .3, 3.6, '#6a6a6a', -2.85, -.25, -.4, .12), R(.6, .5, .9, '#8a8a8a', -2.85, -.45, -2.1, .2), R(.6, .5, .9, '#8a8a8a', -2.85, -.45, 1.3, .2), tube(N(90, i => { const q = i / 89; return [-2.85 + .16 * sin(q * 80) + q * .7, -.35 + .16 * cos(q * 80), 1.75 + q * 1.5 - .5 * sin(q * PI)]; }), .035, '#9a9a9a'));
    s.add(R(4.5, 1.25, .35, '#5a5a5a', 0, -.35, -3.25, .08), B(4.15, .95, .05, '#050505', 0, -.2, -3.05));
    const key = {}; KEYS.forEach(k => { const body = R(1.1, 1, .98, '#4a4a4a', 0, 0, 0, .06), top = R(.98, .1, .86, '#777777', 0, 0, 0, .04), hot = R(.98, .11, .86, '#ff9a10', 0, 0, 0, .04), o = G(body, top, hot).at(KX(k), 0, KZ(k)); s.add(o); key[k] = { body, top, hot }; });
    // the knight: a chess piece
    const horse = G(poly([[-.24, 0], [.26, 0], [.28, .2], [.34, .36], [.25, .42], [.36, .52], [.27, .57], [.35, .68], [.24, .72], [.2, .98], [.08, .82], [.01, 1.0], [-.07, .8], [-.2, .74], [-.5, .5], [-.47, .34], [-.34, .31], [-.15, .45], [-.05, .43], [-.11, .28], [-.24, .14]], .12, '#ffa21a!'), D(.05, '#201000', -.1, .64, .07, 12)).at(0, .18, 0).rx(-.95);
    const kn = G(C(.38, .42, .1, '#ffa21a', 0, 0, 0, 24), C(.3, .36, .1, '#ffa21a', 0, .09, 0, 24), horse); s.add(kn);
    // when each jump lands (the number of numbers in the code goes up by one)
    const J = s.J = [0, w(7, '1') - .1, w(9, '20') - .05, w(9, '46') - .05, w(10, '104') - .05, w(10, '240') - .05, w(10, '544') - .05, w(11, 'jump') + .1]; s.five = w(8, '5'); s.step = t => { let n = 0; for (let i = 1; i <= 7; i++) if (t >= J[i]) n = i; return n; };
    const tall = (k, n) => !n ? .25 : .25 + .08 * Math.log2(1 + VAL[n][k]); s.H = (k, t) => { let h = .3; for (let n = 1; n <= 7; n++) h = lerp(h, tall(k, n), eio((t - J[n]) / .35)); if (k === 5) h = lerp(h, .03, eio((t - s.five) / .45)); return h; };
    // where the knight is: an L shaped hop for the rules, then an example code
    const hop = s.hop = [[w(2, 'knight') - .3, 1, 1], [w(2, '2') , 1, 7], [w(2, '1'), 7, 8]]; const c0 = w(3, 'And') - .1, c1 = w(3, 'long') + .2; s.typed = t => t < c0 || t > s.wt(4) - .1 ? 0 : Math.min(7, 1 + Math.floor((t - c0) / ((c1 - c0) / 7))); CODE.forEach((k, i) => hop.push([c0 + i * (c1 - c0) / 7, i ? CODE[i - 1] : 8, k])); hop.unshift([w(3, 'start'), 8, 1]); hop.sort((a, b) => a[0] - b[0]);
    s.sfx.push(...hop.map(h => ({ n: 'click', t: h[0] + .2, g: .45 })), ...J.slice(1).map(t => ({ n: 'beep', t, g: .25 })), { n: 'slidedown', t: s.five, g: .35 }, { n: 'thud', t: w(11, '1,256'), g: .5 });
    const k0 = intro(s, SIGN('SQUAREPOINT CAPITAL', 'Knight on a keypad #253'), 0, 3.8, 1.6, { up: 7, rx: -.75 });
    view(s, [k0, cam({ t: .95 }, [0, .3, -.4], 0, 1.05, 12.6, 1.7), cam('4+-.3', [0, .3, -.45], -.06, 1.1, 12.8, 1), cam('6+-.3', [0, .35, -.45], .0, 1.08, 12.8, 1)], .2);
    const quip = guest(s, 't', { x: 540, y: 560, h: 225, roll: .05 });
    return t => { quip(t); const n = s.step(t); KEYS.forEach(k => { const h = s.H(k, t), o = key[k]; o.body.scale.y = h; o.top.position.y = h - .05; o.hot.position.y = h - .052; const on = (k === 5 && t > s.five && t < w(9, 'do')) || (t > w(3, 'any') && t < w(3, 'any') + .9 && (t - w(3, 'any')) * 14 > KEYS.indexOf(k)); o.hot.visible = on; o.top.visible = !on; });
      let a = hop[0]; for (const h of hop) if (t >= h[0]) a = h; const q = cl((t - a[0]) / .24), from = a[1], to = a[2], x = lerp(KX(from), KX(to), eio(q)), z = lerp(KZ(from), KZ(to), eio(q)); kn.position.set(x + .18, lerp(s.H(from, t), s.H(to, t), q) + sin(PI * q) * .8 + .02, z - .12); kn.visible = t > s.hop[0][0] - 2 && t > w(2, 'knight') - .5 && t < w(6, 'write'); s.under = kn.visible && q >= 1 ? KEYS.find(k => KP[k][0] === KP[to][0] && KP[k][1] === KP[to][1] - 1) : undefined; kn.scale.setScalar(1.55); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, n = s.step(t); const top = (q, dy = 0) => P([KX(q), s.H(q, t) + .06 + dy, KZ(q)]);
    // the jumps: dots run from every key to every key it can reach
    for (let i = 2; i <= 7; i++) { const q = (t - s.J[i] + .42) / .42; if (q <= 0 || q >= 1) continue; KEYS.forEach(b => KN[b].forEach(a => { const p = top(a), r = top(b), x = lerp(p[0], r[0], eio(q)), y = lerp(p[1], r[1], eio(q)) - 60 * sin(PI * q); g.fillStyle = AM; g.fillRect(x - 8, y - 8, 16, 16); })); }
    // key digits, and the number written on each
    if (t < 2.3) return; const wrote = t >= s.wt(6, 'write'); KEYS.forEach((q, i) => { const p = top(q), five = q === 5 && t > s.five + .3, num = wrote && t >= s.wt(6, 'write') + i * .07; if (!num) { if (q !== s.under) mono(g, String(q), p[0], p[1], 92, WH); return; } const x = p[0], y = p[1]; k.S.panel(g, x - 80, y - 40, 160, 80, 'label', five ? '#ff7272' : n ? G1 : G2); mono(g, String(q), x - 72, y - 56, 38, WH, 'left'); const pop = n ? 1 + .25 * sin(PI * cl((t - s.J[n]) / .35)) : 1; mono(g, five ? '0' : n ? String(VAL[n][q]) : '?', x, y, 68 * pop, five ? '#ff7272' : n ? AM : G1); });
    // 2 one way, 1 to the side
    if (past('2@2') && !past(3)) { const a = top(1), b = top(7), c = top(8); k.arrow(a[0] - 40, a[1] + 30, b[0] - 40, b[1], 'g', 15, { k: on('2@2', .35), h: 42 }); k.arrow(b[0], b[1] + 30, c[0] - 30, c[1] + 30, 'n', 15, { k: on('2@1', .3), h: 42 }); k.tag('2', [a[0] - 130, (a[1] + b[1]) / 2], 'g', { k: on('2@2', .3), z: 84 }); k.tag('1', [(b[0] + c[0]) / 2, b[1] + 110], 'n', { k: on('2@1', .3), z: 84 }); }
    // one key worked out: 4 is reached from 3, 9 and 0
    if (past('8@Every') && !past('8@nothing')) { [3, 9, 0].forEach((a, i) => { const p = top(a), r = top(4), q = on('8@adds', .4); k.arrow(lerp(p[0], r[0], .18), lerp(p[1], r[1], .18), lerp(p[0], r[0], .8), lerp(p[1], r[1], .8), 'g', 11, { k: q, h: 34 }); }); const r = top(4); k.tag('1+1+1 = 3', [r[0] + 40, r[1] - 118], 'g', { k: on('8@reach', .3), z: 52 }); }
    if (past('8@nothing') && !past(9)) { const r = top(5); k.tag('nothing reaches 5', [r[0], r[1] - 112], 'r', { k: on('8@nothing', .3), z: 46 }); }
    // the screen on the phone
    const sc = P([0, .28, -3.02]), typed = s.typed(t); if (typed) mono(g, N(7, i => i < typed ? CODE[i] : '_').join(' '), sc[0], sc[1], 68, G1); else if (n) mono(g, past('11@1,256') ? '1,256 codes' : `${n} long: ${TOT[n].toLocaleString('en-US')}`, sc[0], sc[1], past('11@1,256') ? 72 : 58, past('11@1,256') ? AM : G1); else if (past('3@7')) mono(g, '_ _ _ _ _ _ _', sc[0], sc[1], 68, G1);
  },
  over(k) { const { g, t, s } = k; if (s.gst === undefined || t < s.gst + .5) return; const x = 545, y = 500, r = 160, q = cl((t - s.gst - .5) / .3); g.strokeStyle = G1; g.lineWidth = 11; g.globalAlpha *= q; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.moveTo(x + a * r, y + b * (r - 70)); g.lineTo(x + a * r, y + b * r); g.lineTo(x + a * (r - 70), y + b * r); g.stroke(); } const sy = y + (r - 14) * sin((t - s.gst) * 3.2); g.fillStyle = G1; g.fillRect(x - r, sy - 3, r * 2, 6); },
});

// ------------------------------------------------------------------ 387 · good chip, bad chip. A chip fab: a belt of chips, a claw, a pile and a reject tray
const GOOD = [0, 1, 1, 1, 0, 1, 0, 1, 1], PY = .42, SHELF = i => [i < 5 ? (i - 2) * 1.14 : (i - 6.5) * 1.14, i < 5 ? 3.0 : 2.5, -.9], GRID = i => [(i % 3 - 1) * 1.92, 3.2 - Math.floor(i / 3) * 1.05, .2];
F.QQ387 = lesson({
  skin: SK.hacker, n: 13, ask: 4, feats: ['quant_puzzles', 'logic_games', 'interview_questions'], mood: 'nightin', look: LOOK, post: hacker, music: 'quirky*.5', cy: [800, 870, 630], y0: 966,
  facts: [['2@9', 'chips:', '9', 'g'], ['2@half', 'good:', 'over half', 'n'], ['3@bad', 'bad ones', 'can lie', 'b']],
  cast: { c: ['s2 h:curly/brown t:hoodie/slate/white l:black f:white nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'c:happy+hold', 13: 'c:happy+hold' },
  work: [['6@pile', 'the top one tests the next'], ['7@good', '"good": add it', '7@bad', ', "bad": bin 2'], ['8@least', 'every binned pair: {r|1+ bad}'], ['9@least', 'so the pile keeps a {n|good} one'], ['10@All', 'above a good one: all {n|good}']], answer: ['11@top', 'take the top one'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .3, 16, '#161616', 0, -.75, 0), B(18, 12, .2, '#0e0e0e', 0, -.7, -2.6));
    // the belt up top, the rail for the claw, the stand the pile sits on, the tray for rejects
    s.add(B(6, .08, .9, '#555555', 0, 2.74, -.9), B(5, .08, .9, '#555555', 0, 2.24, -.9), R(2.1, .5, 1.5, '#555555', -.9, -.5, .2, .08), R(1.85, .08, 1.3, '#999999', -.9, -.06, .2, .02));
    s.add(R(1.9, .1, 1.5, '#444444', 1.4, -.5, .2, .03), ...[-1, 1].map(q => B(.08, .5, 1.5, '#8a8a8a', 1.4 + q * .95, -.45, .2)), B(1.98, .34, .08, '#8a8a8a', 1.4, -.45, .95), B(1.98, .6, .08, '#8a8a8a', 1.4, -.45, -.55));
    const chips = N(9, i => { const body = st => G(R(1.6, .36, 1.05, st, 0, -.18, 0, .05), ...[-1, 1].flatMap(q => N(5, j => B(.14, .07, .12, '#c8c8c8', -.56 + j * .28, -.1, q * .57)))); const a = body('#4c4c4c'), good = body(GOOD[i] ? '#d8ffd8' : '#ff9a10'); const o = G(a, good); s.add(o); return { o, a, x: good }; });
    const arm = G(C(.07, .07, .5, '#aaaaaa', 0, .3, 0, 10), R(.5, .3, .4, '#cccccc', 0, .12, 0, .05)), jaw = [-1, 1].map(q => B(.1, .44, .3, '#cccccc', 0, -.22, 0).in(arm)); s.add(arm);
    // ---- the moves. [chip, leaves the belt, lands]. A test that says bad sends two to the tray
    const L = s.moves = []; const add = (i, t0, t1) => L.push({ i, t0, t1 });
    add(0, w(6, 'Put') - .1, w(6, 'down') + .15); add(1, w(6, 'test') - .2, w(7, 'top') + .2); add(2, w(7, 'top') + .25, w(7, 'top') + .95); add(3, w(7, 'pile') , w(7, 'pile') + .7); add(4, w(7, 'pile') + .75, w(7, 'throw') - .05);
    const a8 = w(8, 'So') - .1, e8 = w(8, 'ones#2') + .2, d = (e8 - a8) / 4; [5, 6, 7, 8].forEach((i, j) => add(i, a8 + j * d, a8 + (j + .92) * d));
    const pairs = s.pairs = [{ a: 3, b: 4, t: w(7, 'throw') + .1 }, { a: 5, b: 6, t: L.find(q => q.i === 6).t1 + .05 }];
    const inPile = (i, t) => { const q = L.find(v => v.i === i); return q && t >= q.t1 && !pairs.some(p => (p.a === i || p.b === i) && t >= p.t); };
    const slot = [0, 1, 2, 3, 3, 3, 3, 3, 4]; s.slot = slot; const PX = -.9, hover = [PX, 2.25, .3];
    const tray = (j, m) => [.96 + j * .88, -.2 + m * .24, .25];
    s.chipAt = (i, t) => { const q = L.find(v => v.i === i), home = SHELF(i); if (!q || t < q.t0) { const e = eio((t - w(6, 'Make') + .5 - i * .03) / .6), a = GRID(i); return { p: a.map((v, n) => lerp(v, home[n], e)), sc: lerp(1.08, .56, e) }; } const pj = pairs.findIndex(p => p.a === i || p.b === i), pr = pairs[pj];
      const k = cl((t - q.t0) / Math.max(.1, q.t1 - q.t0)), thrown = pr && i === pr.b, top = [PX, .2 + slot[i] * PY, .2]; const end = thrown ? [PX, .2 + slot[i] * PY, .2] : top; let p, sc;
      if (k < .6) { const e = eio(k / .6); p = [0, 1, 2].map(n => lerp(home[n], hover[n], e)); sc = lerp(.56, 1, e); } else { const e = eio((k - .6) / .4); p = [0, 1, 2].map(n => lerp(hover[n], end[n], e)); sc = 1; }
      if (pr && t >= pr.t) { const m = i === pr.a ? 0 : 1, to = tray(pj, m), e = eio((t - pr.t) / .55), from = [PX, .2 + slot[i] * PY, .2]; p = [0, 1, 2].map(n => lerp(from[n], to[n], e)); p[1] += sin(PI * e) * 1.1; sc = lerp(1, .46, e); }
      return { p, sc }; };
    const show = s.show_ = (i, t) => { const pj = pairs.findIndex(p => p.a === i || p.b === i); if (pj >= 0) return t >= (pj ? Math.max(pairs[pj].t + .5, w(8, 'bad#1')) : w(8, 'bad#1') - .1) && t >= pairs[pj].t; return (t >= w(9, 'somewhere') && i === 1) || (t >= w(10, 'top#1') && i === 2) || (t >= w(10, 'that') && i === 7) || (t >= w(10, 'All') && i === 8) || (t >= w(10, 'way') && i === 0); };
    s.sfx.push(...L.map(q => ({ n: 'click', t: q.t1, g: .45 })), ...pairs.map(p => ({ n: 'slidedown', t: p.t, g: .45 })));
    const k0 = intro(s, SIGN('HUDSON RIVER TRADING', 'Good chip, bad chip #387'), 0, 2.4, 2.6, { up: 7 });
    view(s, [k0, cam({ t: .95 }, [0, 1.9, 0], -.05, .11, 10.6, 1.7), cam('5+-.2', [0, 1.18, 0], .05, .13, 11, 1.4), cam('9+-.2', [-.05, 1.15, 0], -.05, .1, 10.9, 1.2)], .2);
    const quip = guest(s, 'c', { x: 540, y: 560, h: 225, roll: -.05 });
    // line 3, acted out: a tester comes forward beside the chip it is testing. First a good one, then a bad one
    const d0 = w(3, 'Any') - .15, d1 = w(4) - .15, swap = w(3, 'bad') - .15; s.demo = { d0, d1, swap, k: t => eio((t - d0) / .45) * (1 - eio((t - d1 + .35) / .35)) };
    const big = c => { const o = G(R(1.6, .5, 1.05, c, 0, -.25, 0, .06), ...[-1, 1].flatMap(q => N(5, j => B(.14, .09, .12, '#c8c8c8', -.56 + j * .28, -.14, q * .57)))); s.add(o); return o; }, tg = big('#4c4c4c'), ok = big('#d8ffd8'), no = big('#ff9a10'); s.sfx.push({ n: 'pop', t: d0, g: .35 }, { n: 'pop', t: swap, g: .35 });
    const act = t => { const e = s.demo.k(t), good = t < swap; [[tg, 2, 1.45, true], [ok, 1, -1.45, good], [no, 0, -1.45, !good]].forEach(([o, i, x, on]) => { o.visible = e > .01 && on; const a = GRID(i), b = [x, 2.0, 1]; o.position.set(...a.map((v, n) => lerp(v, b[n], e))); o.scale.setScalar(lerp(1.08, 1.4, e)); }); return e; };
    const bag = G(R(.56, .66, .16, '#ffa81a', 0, 0, 0, .07), B(.6, .07, .06, '#d88a10', 0, .66, 0), sign('CHIPS', .48, .24, { bg: '#0a0a0a', c: '#ffffff', font: 'Mono', d: .01 }, 0, .36, .09), ...[-.13, .02, .15].map((x, i) => D(.08, '#ffe0a0', x, .76 + .03 * (i % 2), .02, 7))).at(.02, .36, .36).sc(.82); s.P.c.root.add(bag); s.P.c.root.traverse(o => o.frustumCulled = false);
    return t => { quip(t); const away = act(t); let moving = null; chips.forEach((c, i) => { const { p, sc } = s.chipAt(i, t); c.o.position.set(...p); c.o.scale.setScalar(Math.max(.001, sc * (1 - away))); const x = show(i, t); c.a.visible = !x; c.x.visible = x; const q = L.find(v => v.i === i); if (q && t >= q.t0 - .25 && t < q.t1) moving = { i, p, sc, q }; });
      if (moving) { const { p, sc, q } = moving, grab = cl((t - q.t0 + .25) / .25); arm.position.set(p[0], lerp(3.1, p[1] + .18 * sc, grab), p[2]); jaw.forEach((j, n) => j.position.x = (n ? 1 : -1) * (.82 * sc + .06)); } else { arm.position.set(-.9, 3.0, .3); jaw.forEach((j, n) => j.position.x = (n ? 1 : -1) * .4); } arm.visible = t > w(6, 'Make') - .5 && t < w(9, 'So') - .1; if (t >= s.gst + .35) { arm.visible = false; chips.forEach(c => c.o.visible = false); } else chips.forEach(c => c.o.visible = true); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k;
    // numbers on the chips
    if (t > 2 && !(t >= s.gst) && s.demo.k(t) < .05) N(9, i => { const { p, sc } = s.chipAt(i, t), q = P([p[0], p[1], p[2] + .55 * sc]); mono(g, String(i + 1), q[0], q[1], Math.max(45, 84 * sc), s.show_(i, t) ? BG : WH); });
    const dm = s.demo.k(t); if (dm > .9) { const bad = t >= s.demo.swap, A = P([-1.45, 2.0, 1.75]), Bq = P([1.45, 2.0, 1.75]); mono(g, bad ? 'BAD' : 'GOOD', A[0], A[1], 66, BG); mono(g, '?', Bq[0], Bq[1], 84, WH); k.arrow(A[0] + 175, A[1], Bq[0] - 175, Bq[1], bad ? 'g' : 'n', 13, { h: 38 }); mono(g, 'tests', (A[0] + Bq[0]) / 2, A[1] + 56, 44, WH);
      const say = (str, c, t0, t1) => { if (t >= t0 && t < t1) k.tag(str, [A[0] + 40, A[1] - 175], c, { k: cl((t - t0) / .2), z: 70 }); }; say('"it\'s good"', 'n', s.wt(3, 'truth') - .25, s.demo.swap); say('"good"', 'g', s.wt(3, 'says'), s.wt(3, 'whatever') + .2); say('"bad"', 'r', s.wt(3, 'whatever') + .25, s.demo.d1); }
    if (past('2@half') && !past(3)) k.tag('more than half are good', P([0, 4.25, 0]), 'n', { k: on('2@half', .3), z: 48 });
    if (past('3@whatever') || (past('3@bad') && !past(4))) { if (!past(4)) k.tag('a bad one says anything', P([0, 4.25, 0]), 'g', { k: on('3@bad', .3), z: 46 }); } else if (past('3@truth') && !past(4)) k.tag('a good one is always right', P([0, 4.25, 0]), 'n', { k: on('3@truth', .3), z: 46 });
    // what the chip on top says about the one in the claw
    const say = (str, c, t0, t1, slot) => { if (t < t0 || t > t1) return; const a = P([-1.7, .2 + slot * PY, .7]); k.tag(str, [Math.max(170, a[0] - 70), a[1]], c, { k: cl((t - t0) / .2), z: 58 }); };
    const L = s.moves, q = i => L.find(v => v.i === i);
    say('test', 'w', s.wt(6, 'test'), s.wt(7, 'good') - .1, 0); say('"good"', 'n', s.wt(7, 'good') - .1, q(1).t1 + .2, 0); say('"good"', 'n', q(2).t0 + .2, q(2).t1, 1); say('"good"', 'n', q(3).t0 + .2, q(3).t1, 2); say('"bad"', 'r', s.wt(7, 'bad'), s.pairs[0].t + .2, 3);
    const d = q(6).t1 - q(6).t0; say('"good"', 'n', q(5).t0 + d * .4, q(5).t1, 2); say('"bad"', 'r', q(6).t0 + d * .4, s.pairs[1].t + .2, 3); say('"good"', 'n', q(7).t0 + d * .4, q(7).t1, 2); say('"good"', 'n', q(8).t0 + d * .4, q(8).t1, 3);
    const pl = P([-.9, -.3, 1]); if (past('6@pile') && !past(12)) k.tag('pile', pl, 'w', { k: on('6@pile', .3), z: 46 }); const tl = P([1.4, -.3, 1]); if (t >= s.pairs[0].t) k.tag('thrown away', tl, 'r', { k: cl((t - s.pairs[0].t) / .3), z: 44 });
    if (past('8@bad') && !past(9)) k.tag('1 or more bad', P([1.4, .75, .25]), 'g', { k: on('8@bad', .3), z: 46 });
    if (past('8@never') && !past(9)) k.tag('lost: good ≤ bad', P([.9, 1.85, .2]), 'n', { k: on('8@never', .3), z: 52 });
    if (past('9@somewhere') && !past('10@truth')) { const a = P([-.05, .2 + PY, .2]); k.arrow(a[0] + 170, a[1], a[0] + 20, a[1], 'n', 13, { k: on('9@somewhere', .3), h: 38 }); k.tag('a good one', [a[0] + 290, a[1]], 'n', { k: on('9@somewhere', .3), z: 46 }); }
    // the truth climbs the pile
    [[1, 2, '10@top'], [2, 7, '10@that'], [7, 8, '10@All']].forEach(([a, b, when]) => { if (!past(when) || past(11)) return; const A = P([.05, .2 + s.slot[a] * PY, .7]), Bp = P([.05, .2 + s.slot[b] * PY, .7]); k.arrow(A[0] + 20, A[1], Bp[0] + 20, Bp[1], 'n', 12, { k: on(when, .25), h: 30 }); });
    if (past('11@top')) { const a = P([-.9, .2 + 4 * PY, .7]); g.strokeStyle = AM; g.lineWidth = 9; const r = 1 + .08 * sin(t * 6); g.strokeRect(a[0] - 165 * r, a[1] - 45 * r, 330 * r, 90 * r); k.tag('definitely good', [a[0], a[1] - 140], 'g', { k: on('11@top', .3), z: 62 }); }
  },
});

// ------------------------------------------------------------------ 37 · one colour door. A door with three light columns on it, and a number track on the floor in front
const CX = [-1.6, 0, 1.6], COL = ['#ff9a10', '#e8ffe8', '#6c6c6c'], NAME = ['red', 'green', 'blue'], TX = v => (v - 2) * .46;
F.QQ37 = lesson({
  skin: SK.hacker, n: 13, ask: 4, feats: ['quant_puzzles', 'logic_games', 'brainteasers'], mood: 'nightin', look: LOOK, post: hacker, music: 'spy*.55', cy: [830, 960, 635], y0: 966, gaps: [[10, .5]],
  facts: [['2@45', 'opens:', 'all 45 one colour', 'n'], ['3@2', 'pick 2:', 'both turn 3rd', 'g']],
  cast: { d: ['s5 h:bob/brown t:puffer/white l:black f:white nomark', 1.75, -.55, -.15, { to: 'cam', arm: 'reach', talk: 'reach' }] }, acts: { 12: 'd:think+reach', 13: 'd:worry+reach' },
  work: [['7@lose', 'red + green: gap {n|stays}'], ['8@moves', 'red + blue:  gap moves {g|3}'], ['10@2', 'gaps now:    {g|2, 2, 4}'], ['10@never', 'steps of 3: never hit {r|0}']], answer: ['11@never', 'it never opens'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the corridor, the door and its handle
    s.add(B(30, .3, 24, '#181818', 0, -.62, 0), ...N(12, i => B(.03, .02, 20, '#383838', -6.6 + i * 1.2, -.315, 0)), B(20, 14, .2, '#111111', 0, -.5, -1.75), R(5.9, 6.8, .3, '#333333', 0, -.4, -1.45, .05), ...[-1, 1].map(q => R(.45, 7.1, .7, '#6a6a6a', q * 3.15, -.45, -1.35, .06)), R(6.75, .45, .7, '#6a6a6a', 0, 6.45, -1.35, .06), ...N(5, i => B(5.6, .05, .04, '#5a5a5a', 0, .5 + i * 1.3, -1.28)));
    s.add(R(.3, .9, .1, '#999999', 2.45, .75, -1.25, .04), C(.09, .09, .28, '#ffb030', 2.45, 1.2, -1.15, 14).rx(PI / 2), R(.62, .13, .13, '#ffb030', 2.2, 1.14, -.86, .05));
    s.add(...[-1, 1].flatMap(q => N(3, i => G(R(.9, 3.2, .8, '#2c2c2c', 0, 0, 0, .05), ...N(8, j => B(.6, .07, .04, j % 3 ? '#777777' : '#ff9a10', 0, .3 + j * .36, .41))).at(q * 4.3, -.4, -1 + i * 1.6))));
    const cols = G(); s.add(cols); const lamp = CX.map((x, c) => { cols.add(R(1.2, .2, .55, '#8a8a8a', x, -.3, 0, .05)); return N(45, i => { const m = c === 2 ? G(B(.9, 1, .3, COL[c]), B(.5, .5, .06, '#c8c8c8', 0, .25, .16)) : R(.9, 1, .3, COL[c], 0, 0, 0, .06); m.position.x = x; cols.add(m); return m; }); });
    // ---- how many lights of each colour, over time
    const K = [[0, [13, 15, 17]], [w(6, 'win') - .2, [2, 2, 41]], [w(6, 'out') - .1, [0, 0, 45]], [w(6, 'same#2') - .2, [1, 1, 43]], [w(7, 'watch') - .2, [13, 15, 17]], [w(7, 'lose'), [12, 14, 19]], [w(8, 'loses'), [11, 14, 19]], [w(8, 'gains'), [11, 16, 18]], [w(10, 'Right') - .1, [13, 15, 17]]];
    s.cnt = t => { let v = K[0][1]; for (const [q, to] of K.slice(1)) { if (t < q) break; v = v.map((x, i) => lerp(x, to[i], eio((t - q) / .45))); } return v; };
    s.sfx.push(...K.slice(1).map(q => ({ n: 'click', t: q[0], g: .5 })), { n: 'wrong', t: w(11, 'never'), g: .35 });
    // the number track
    s.add(...N(13, i => { const v = i - 4; return R(.42, .12, .7, v === 0 ? '#ff9a10' : '#4c4c4c', TX(v), -.32, 2.3, .03); }));
    const hops = s.hops = [{ a: [-4, -1, 2, 5, 8], c: '#e8ffe8', z: 2.14, t: w(10, 'go') }, { a: [-2, 1, 4, 7], c: '#ffb030', z: 2.46, t: w(10, 'down') }]; const frog = hops.map(h => S(.23, h.c, 0, 0, 0, 2)); s.add(...frog); s.sfx.push(...hops.flatMap(h => h.a.map((_, i) => ({ n: 'tick', t: h.t + i * .36, g: .4 }))));
    s.q0 = s.wt(12) - .6;
    // line 3: one red and one green come off, turn over and land on the blue, then go back
    const sw = s.sw = { up: w(3, 'pick') - .1, on: w(3, 'change') + .15, back: s.u[2].e - .25, end: s.u[2].e + .3 }; s.shown = t => { const v = s.cnt(t).slice(); if (t > sw.up && t < sw.end) { const out = t < sw.back + .55, got = t > sw.on && t < sw.back; if (out) { v[0] -= 1; v[1] -= 1; } if (got) v[2] += 2; } return v; };
    const fly = [0, 1].map(c => { const mine = R(.9, .15, .3, COL[c], 0, -.075, 0, .05), third = G(B(.9, .15, .3, COL[2], 0, -.075, 0), B(.5, .08, .06, '#c8c8c8', 0, -.04, .16)), o = G(mine, third); s.add(o); return { o, mine, third }; }); s.sfx.push({ n: 'swish', t: sw.up, g: .35 }, { n: 'click', t: sw.on, g: .5 }, { n: 'swish', t: sw.back, g: .25 });
    const k0 = intro(s, SIGN('DRW', 'One colour door #37', { lw: .5 }), 0, 2.2, 1.8, { up: 7 });
    view(s, [k0, cam({ t: .95 }, [0, 1.7, 0], -.1, .1, 13.2, 1.7), cam('6+-.3', [0, 1.7, 0], .07, .12, 13.2, 1.2), cam('10@up+-.5', [0, -.2, 2.1], 0, .75, 11.2, 1), cam('11+-.2', [0, 1.7, -.2], -.08, .08, 13.4, 1), cam({ t: s.q0 }, [1.85, 1.15, -.6], -.18, .06, 5.6, .8)], .2);
    return t => { fly.forEach((f, c) => { const on = t > sw.up && t < sw.end; f.o.visible = on; if (!on) return; const d = s.dy || .2, go = eio((t - sw.up) / Math.max(.3, sw.on - sw.up)), ret = eio((t - sw.back) / .55), q = go * (1 - ret), a = [CX[c], (s.cnt(t)[c] - 1) * d + d * .37, 0], b = [CX[2], (17 + c) * d + d * .37, 0]; f.o.position.set(lerp(a[0], b[0], q), lerp(a[1], b[1], q) + sin(PI * q) * (.9 + c * .45), .5 * sin(PI * q)); f.o.rotation.x = PI * 2 * eio(q); f.o.scale.setScalar(1 + .25 * sin(PI * q)); f.mine.visible = q < .5; f.third.visible = q >= .5; });
      const v = s.shown(t), top = Math.max(...v), dy = Math.min(.2, 3.4 / top); s.dy = dy; const q = t >= s.q0 + .1; cols.visible = !q && !(t > s.wt(10, 'up') - .2 && t < s.wt(11)); lamp.forEach((L, c) => L.forEach((m, i) => { const k = cl(v[c] - i); m.visible = k > .02; m.position.y = i * dy; m.scale.set(1, dy * .74 * k, 1); })); s.P.d.root.visible = t >= s.q0 - .3;
      hops.forEach((h, j) => { const u = (t - h.t) / .36, i = Math.max(0, Math.min(h.a.length - 1, Math.floor(u))), n = Math.min(h.a.length - 1, i + 1), f = cl(u - i); frog[j].visible = u >= 0 && t < s.wt(11); frog[j].position.set(lerp(TX(h.a[i]), TX(h.a[n]), eio(f)), -.06 + sin(PI * f) * (n > i ? .7 : 0), h.z); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, v = s.shown(t), dy = s.dy || .2; const a = 1 - cl((t - s.q0 + .2) / .3); g.globalAlpha *= a; if (a <= 0) return;
    const track = cl((t - at('10@up') + .5) / .5) * (1 - cl((t - at(11) + .1) / .3));
    const ytop = c => v[c] * dy; CX.forEach((x, c) => { const p = P([x, Math.max(ytop(c), .55) + .12, .2]), lb = P([x, .2, .35]), said = cl((t - at('2@' + [13, 15, 17][c])) / .25); if (track < .5 && said > 0) { mono(g, String(Math.round(v[c])), p[0], p[1] - 40, 74, c === 0 ? AM : WH, 'center', said); k.tag(NAME[c], lb, c === 0 ? 'g' : c === 1 ? 'w' : 's', { z: 46, k: said }); } });
    // the gap between two columns
    const gap = (i, j, when, lbl, col = 'n') => { if (!past(when)) return; const xm = (CX[i] + CX[j]) / 2, A = P([xm, ytop(i), .2]), Bp = P([xm, ytop(j), .2]), L = P([CX[i] + .5, ytop(i), .2]), R_ = P([CX[j] - .5, ytop(j), .2]), q = on(when, .3); k.seg(L[0], L[1], A[0] + 34, L[1], col, 5, { dash: [12, 10] }); k.seg(R_[0], R_[1], Bp[0] - 34, R_[1], col, 5, { dash: [12, 10] }); k.dim([xm, ytop(i), .2], [xm, ytop(j), .2], '', col, { k: q, w: 9 }); k.tag(lbl(Math.round(abs(v[j] - v[i]))), [A[0], Math.max(345, Math.min(A[1], Bp[1]) - 105)], col, { k: q, z: 46 }); };
    if (past('6@2') && !past(7)) { if (past('6@same#2')) { const p = P([-.8, 1.6, .3]); k.tag('1 = 1', p, 'g', { k: on('6@same#2', .3), z: 72 }); } else if (past('6@out')) { const p = P([-.8, 1.4, .3]); k.tag('0 and 0', p, 'g', { k: on('6@out', .3), z: 66 }); } }
    if (past('7@gap') && !past(10)) gap(0, 1, '7@gap', n => `gap ${n}`, past('8@moves') && !past(9) ? 'g' : 'n');
    if (past('7@lose') && !past(8)) k.tag('gap stays', P([-.8, 1.6, .3]), 'n', { k: on('7@lose', .3), z: 58 });
    if (past('8@moves') && !past(9)) k.tag('2 → 5', P([-.8, 1.6, .3]), 'g', { k: on('8@moves', .3), z: 66 });
    if (past('9@stays') && !past(10)) k.tag(past('9@moves') ? 'same, or 3' : 'same', P([.8, .9, .3]), 'g', { k: on('9@stays', .3), z: 58 });
    if (past(10) && !past('10@up')) { gap(0, 1, '10@2', n => String(n), 'g'); gap(1, 2, '10@2#2', n => String(n), 'g'); if (past('10@4')) k.tag('red to blue: 4', P([0, 1.4, .3]), 'g', { k: on('10@4', .3), z: 52 }); }
    if (track > 0) { g.save(); g.globalAlpha *= track; N(13, i => { const n = i - 4, p = P([TX(n), -.19, 2.85]); mono(g, String(n), p[0], p[1] + 30, n === 0 ? 62 : 40, n === 0 ? AM : WH); }); const z = P([0, -.2, 2.3]); if (past('10@zero')) { k.cross(z[0], z[1] - 20, 44, 'r', on('10@never', .35)); k.tag('never lands on 0', [540, z[1] - 210], 'r', { k: on('10@never', .3), z: 60 }); } k.tag('from 2: steps of 3', [540, z[1] - 330], 'w', { k: on('10@up', .3), z: 46 }); k.tag('from 4: steps of 3', [540, z[1] + 160], 'g', { k: on('10@down', .3), z: 46 }); g.restore(); }
    if (past('11@So') && t < s.q0) k.tag('LOCKED', P([0, 1.6, .4]), 'r', { k: on('11@So', .3), z: 100 });
  },
});

// ------------------------------------------------------------------ 260 · message by torch. A night bay: the code tree stands in the water on poles, and somebody lives on the far shore
const LT = ['S', 'O', 'H', 'E', 'L'], CNT = [5, 3, 2, 1, 1], ROW = [[-2.4, .7], [-1.2, .7], [0, .7], [1.2, .7], [2.4, .7]], END = [[-2.2, 3.0], [-1.15, 2.2], [-.1, 1.4], [.75, .6], [2.35, .6]];
const NODE = [[1.55, 1.4], [.75, 2.2], [-.2, 3.0], [-1.2, 3.85]], TOTAL = [2, 4, 7, 12], EDGE = [[0, 'L3'], [0, 'L4'], [1, 'L2'], [1, 'N0'], [2, 'L1'], [2, 'N1'], [3, 'L0'], [3, 'N2']], CW = ['.', '-.', '--.', '---.', '----'];
F.QQ260 = lesson({
  skin: SK.hacker, n: 12, ask: 4, feats: ['quant_puzzles', 'brainteasers', 'interview_questions'], mood: 'nightin', look: LOOK, post: hacker, music: 'doc*.55', cy: [830, 960, 640], y0: 972, gaps: [[9, .5], [10, .7]],
  facts: [['2@S', 'S x5', 'O x3', 'g'], ['2@H', 'H x2', 'E, L x1', 'n'], ['3@start', 'no code', 'starts another', 'b']],
  cast: { s: ['s2 h:crop/ginger t:puffer/white l:black f:white beard:ginger nomark', 1.2, -13, 0, { to: 'cam', arm: 'wave', talk: 'wave' }] }, acts: { 11: 's:shock+wave', 12: 's:flat+rest' },
  work: [['7@twice', 'E + L = {g|2}', '7@4', ',  + H = {g|4}'], ['8@7', '+ O = {g|7}', '8@12', ',  + S = {g|12}'], ['9@add', 'add the joins:'], ['9@2#2', '2', '9@4', ' + 4', '9@7', ' + 7', '9@12', ' + 12']], answer: ['10@25', '25 flashes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // water, the far shore with a house and a lighthouse, a rowing boat
    const r = rng('bay'); s.add(B(60, .2, 60, '#161616', 0, -.55, -6), ...N(150, i => B(.3 + r() * 1.1, .02, .05, i % 4 ? '#3c3c3c' : '#5c5c5c', -13 + r() * 26, -.34, -11 + r() * 17)));
    s.add(...N(9, i => S(2.2 + r() * 1.6, '#232323', -13 + i * 3.3, -1.5 - r() * .8, -17 - r() * 2, 2)), R(5.6, .35, 2.4, '#4a4a4a', 1.2, -.35, -13.2, .1));
    s.add(G(B(1.7, 1.3, 1, '#555555'), poly([[-1, 0], [1, 0], [0, .75]], 1.1, '#8a8a8a', 0, 1.3, 0), B(.36, .42, .05, '#ffb030!', -.38, .45, .52), B(.36, .42, .05, '#ffb030!', .38, .45, .52)).at(-.5, 0, -14.2));
    s.add(G(C(.22, .38, 2.9, '#c8c8c8', 0, 0, 0, 16), C(.3, .3, .1, '#666666', 0, 2.9, 0, 16), C(.2, .2, .34, '#ffd060!', 0, 3.0, 0, 12), C(0, .34, .34, '#888888', 0, 3.34, 0, 16)).at(3.3, 0, -13.6), S(.55, '#e8e8e8!', -4.5, 7.6, -20, 2));
    const boat = G(poly([[-.9, .3], [.9, .3], [.6, -.1], [-.6, -.1]], .7, '#777777'), C(.09, .09, .45, '#cccccc', .4, .42, 0, 12).rz(PI / 2), S(.11, '#ffd060!', -.1, .42, 0, 1)).at(-1.7, -.3, 2.6); s.add(boat);
    // the letters: a buoy lamp on a pole each, then the four joins
    const jt = s.jt = [w(7, 'Join') + .2, w(7, 'join') + .1, w(8, 'Join') + .2, w(8, 'join') + .1]; const drop = w(6, 'bottom') - .6;
    s.lp = (i, t) => { const e = eio((t - drop) / .9); return [lerp(ROW[i][0], END[i][0], e), lerp(ROW[i][1], END[i][1], e), 0]; };
    const float = () => G(C(.3, .38, .2, '#6a6a6a', 0, -.34, 0, 18));
    const leaf = LT.map((_, i) => { const lampm = S(.4, '#2c2c2c', 0, 0, 0, 3).sc(1, 1, .5), hot = S(.4, '#ffa21a', 0, 0, 0, 3).sc(1, 1, .5), pole = rod([0, 0, 0], [0, 1, 0], .035, '#777777'), base = float(); s.add(lampm, hot, pole, base); return { lampm, hot, pole, base }; });
    const node = NODE.map(p => { const o = G(S(.34, '#e8ffe8', 0, 0, 0, 3).sc(1, 1, .5)).at(p[0], p[1], 0); s.add(o); return o; });
    const edge = EDGE.map(() => { const m = rod([0, 0, 0], [0, 1, 0], .055, '#c8c8c8'); s.add(m); return m; });
    const end = (id, t) => id[0] === 'L' ? s.lp(+id[1], t) : [...NODE[+id[1]], 0];
    // the message itself, flashed out letter by letter during the answer
    const msg = [0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 3, 4], m0 = w(10, 'So') - .1, m1 = w(10, '25') + .1; const fl = []; msg.forEach((l, i) => [...CW[l]].forEach(c => fl.push({ l, long: c === '-' }))); const fd = (m1 - m0) / fl.length; fl.forEach((f, i) => f.t = m0 + i * fd); s.fl = fl; s.fd = fd;
    s.flash = t => t >= m0 && t < m1 ? fl[Math.min(fl.length - 1, Math.floor((t - m0) / fd))] : null; s.sent = t => fl.filter(f => t >= f.t).length;
    const beacon = S(.3, '#fff0a0!', NODE[3][0], 4.45, 0, 2); s.add(beacon);
    s.sfx.push(...jt.map(t => ({ n: 'slide', t, g: .4 })), ...fl.filter((_, i) => i % 2 === 0).map(f => ({ n: 'beep', t: f.t, g: .18 })));
    s.q0 = w(11) - .7;
    const k0 = intro(s, SIGN('OPTIVER', 'Message by torch #260', { lw: .7 }), 0, 2.5, 3, { up: 7 });
    view(s, [k0, cam({ t: .95 }, [0, 1.95, 0], -.14, .14, 12.6, 1.8), cam('6+-.3', [0, 1.95, 0], .06, .1, 12.8, 1.3), cam('9+-.2', [0, 1.95, 0], -.05, .08, 13, 1.2), cam({ t: s.q0 }, [1.2, 1.15, -13], .12, .07, 6, 1.2)], .2);
    return t => { const q = s.flash(t), demo = t > w(2, 'torch') - .1 && t < w(2, 'got'); boat.position.y = -.3 + .03 * sin(t * 1.6); boat.children[2].visible = demo ? sin(t * 22) > 0 : t > w(3, 'flashes') - .8 && t < w(4) ? sin(t * 14) > -.2 : false; s.P.s.root.visible = true;
      LT.forEach((_, i) => { const p = s.lp(i, t), o = leaf[i], bob = .03 * sin(t * 1.8 + i); o.lampm.position.set(p[0], p[1] + bob, 0); o.hot.position.copy(o.lampm.position); const lit = q ? q.l === i && (t - q.t) / s.fd < (q.long ? .85 : .5) : false; o.hot.visible = lit; o.lampm.visible = !lit; setPole(o.pole, p); o.base.position.set(p[0], 0, 0); });
      node.forEach((o, i) => { const k = cl((t - jt[i] - .25) / .3); o.visible = k > 0; const pulse = t >= w(9, '2#2') ? sin(PI * cl((t - [w(9, '2#2'), w(9, '4'), w(9, '7'), w(9, '12')][i]) / .5)) : 0; o.scale.setScalar(Math.max(.01, back(k)) * (1 + .35 * pulse)); });
      EDGE.forEach(([n, id], j) => { const k = eio((t - jt[n]) / .35), m = edge[j]; m.visible = k > .01; if (!m.visible) return; const a = end(id, t), b = [NODE[n][0], NODE[n][1], 0]; setE(m, a, [lerp(a[0], b[0], k), lerp(a[1], b[1], k), 0]); });
      beacon.visible = !!q && (t - q.t) / s.fd < (q.long ? .85 : .5); };
    function setPole(m, p) { setE(m, [p[0], -.3, 0], [p[0], p[1] - .3, 0]); }
    function setE(m, a, b) { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length() || .001; m.scale.set(1, L, 1); m.position.set(...a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k; const a = 1 - cl((t - s.q0) / .3); if (a <= 0) return; g.globalAlpha *= a;
    // codes as short and long flashes
    const code = (str, x, y, c) => { const wd = [...str].map(ch => ch === '-' ? 40 : 18), tot = wd.reduce((p, q) => p + q + 9, -9); k.S.panel(g, x - tot / 2 - 14, y - 24, tot + 28, 48, 'label', G2); let X = x - tot / 2; g.fillStyle = c; wd.forEach(v => { g.fillRect(X, y - 9, v, 18); X += v + 9; }); };
    LT.forEach((l, i) => { const p = s.lp(i, t), q = P([p[0], p[1], .25]); const fl = s.flash(t), lit = fl && fl.l === i; mono(g, l, q[0], q[1], 68, lit ? BG : WH); const c = cl((t - at('2@S') - i * .12) / .25); if (c > 0 && !past('9@longer')) mono(g, 'x' + CNT[i], q[0], q[1] - 86, 52, AM, 'center', c);
      if (past('9@longer')) { code(CW[i], q[0] + (i === 3 ? -10 : i === 4 ? 10 : 0), q[1] + 84, lit ? AM : G1); mono(g, 'x' + CNT[i], q[0], q[1] - 86, 46, AM); } });
    NODE.forEach((n, i) => { const t0 = s.jt[i] + .35; if (t < t0) return; const q = P([n[0], n[1], .3]); mono(g, String(TOTAL[i]), q[0], q[1], 62, BG); });
    // the two ways down from every join
    if (past('9@flash')) NODE.forEach((n, i) => { EDGE.filter(e => e[0] === i).forEach(([_, id], j) => { const b = id[0] === 'L' ? END[+id[1]] : NODE[+id[1]], p = P([(n[0] + b[0]) / 2, (n[1] + b[1]) / 2, .1]), long = j === 1; g.fillStyle = AM; g.fillRect(p[0] - (long ? 22 : 9), p[1] - 9, long ? 44 : 18, 18); }); });
    if (past('3@short') && !past(4)) { code('.', 330, 470, G1); mono(g, 'short', 330, 540, 44, WH); code('-', 750, 470, G1); mono(g, 'long', 750, 540, 44, WH); }
    if (past('6@shortest') && !past(7)) k.tag('used most: short code', P([1.3, 3.2, 0]), 'g', { k: on('6@shortest', .3), z: 46 });
    if (past('9@longer') && !past('9@So')) k.tag('+1 flash under each join', P([.9, 3.95, 0]), 'n', { k: on('9@longer', .3), z: 46 });
    if (past('9@2#2') && !past(10)) k.tag('2 + 4 + 7 + 12', P([1.1, 3.55, 0]), 'g', { k: on('9@2#2', .3), z: 58 });
    if (past('10@So')) { const p = P([1.5, 3.4, 0]); k.S.panel(g, p[0] - 150, p[1] - 92, 300, 184, 'board'); mono(g, 'flashes', p[0], p[1] - 52, 44, WH); mono(g, String(s.sent(t)), p[0], p[1] + 30, 108, AM); }
  },
});
export default F;
