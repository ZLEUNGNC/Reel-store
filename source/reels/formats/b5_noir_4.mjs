// Noir: black and white with hard light, gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, poly, texq, N, rod, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, THREE } from '../../core/base2.mjs'; import { lesson, view, intro, plate, guest } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.04, .04, .04], bgb: [.06, .06, .06], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const GO = '#e9ae2a';
const SIGN = { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#1a1a1a', res: 640, fz: .112, lw: .78, ly: .4 };
// a camera that looks at a point from D away, el degrees up and az degrees round
const cam = (when, at, D, el = 0, az = 0, fov = 34, d = 1.2) => { const e = el * PI / 180, a = az * PI / 180; return [when, [at[0] + D * cos(e) * sin(a), at[1] + D * sin(e), at[2] + D * cos(e) * cos(a)], at, fov, d]; };
const flat = (w, h, draw, res = 260) => texq(w, h, draw, 0, 0, 0, 0, { res, glow: 1 });
const words = (g, W, H, str, y, size, c = '#0a0a0a', font = 'InterX', x = .5) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.font = `${H * size}px ${font}`; g.fillText(str, W * x, H * y, W * .92); };

// ------------------------------------------------------------------ 305 · first to fifteen. Nine cards on a card table, two hands reaching in from either end
const SQ = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];
const ROWS = n => n <= 5 ? [(n - 3) * 1.13, -.76] : [(n - 7.5) * 1.13, .76];
const CELL = (r, c) => [(c - 1) * 1.2, (r - 1) * 1.36];
const AT = {}; SQ.forEach((row, r) => row.forEach((n, c) => AT[n] = CELL(r, c)));
const LINES = [[[0, 0], [0, 2]], [[1, 0], [1, 2]], [[2, 0], [2, 2]], [[0, 0], [2, 0]], [[0, 1], [2, 1]], [[0, 2], [2, 2]], [[0, 0], [2, 2]], [[0, 2], [2, 0]]];
const hand = sleeve => G(R(.42, .16, .4, '#e6e4dc', 0, .1, .1, .06), ...N(4, i => R(.09, .11, .36, '#e6e4dc', -.155 + i * .103, .1, -.24, .04)), R(.11, .11, .28, '#e6e4dc', -.27, .1, .02, .04), B(.5, .2, .16, '#ffffff', 0, .08, .36), R(.56, .24, 1.6, sleeve, 0, .06, 1.22, .08), S(.04, '#111111', .2, .32, .5, 1));
F.QQ305 = lesson({
  skin: SK.noir, n: 14, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'waltz*.55', cy: [800, 920, 645], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@9', 'cards', '1 to 9'], ['3@turns', '', 'take turns'], ['3@15', '3 cards make', '15: win', 'g']],
  cast: { h: ['s2 h:slick/black t:vest/black/white l:char f:black mo:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 13: 'h:sus+count', 14: 'h:sweat+count' },
  work: [['6@square', 'put 1 to 9 in a square'], ['7@15', 'every line adds up to {g|15}'], ['8@other', 'and no other three do'], ['10@noughts', 'so it\'s {g|noughts and crosses}']], answer: ['12@nobody', 'nobody wins: a draw'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, '#101010', 0, -1.6, 0), B(6.5, .3, 7.6, '#3d3d3d', 0, -.34, 0), ...[-1, 1].flatMap(q => [R(.34, .28, 7.9, '#8a8a8a', q * 3.32, -.14, 0, .12), R(6.98, .28, .34, '#8a8a8a', 0, -.14, q * 3.88, .12)]));
    // stacks of chips down the sides
    for (const [x, z, n, c] of [[-2.75, -2.9, 6, '#d9d7cf'], [-2.3, -3.2, 3, GO], [2.75, 2.85, 5, GO], [2.3, 3.2, 3, '#d9d7cf']]) s.add(G(...N(n, i => C(.24, .24, .075, i % 2 ? c : '#2a2a2a', 0, i * .08, 0, 24))).at(x, -.04, z));
    const CW = 1.02, CH = 1.3;
    const cards = N(9, i => { const n = i + 1, face = flat(CW - .06, CH - .06, (g, W, H) => { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, W, H); g.strokeStyle = '#1a1a1a'; g.lineWidth = W * .025; g.strokeRect(W * .08, W * .08, W * .84, H - W * .16); words(g, W, H, String(n), .53, .58, '#0a0a0a', 'Serif'); }), dim = flat(CW - .06, CH - .06, (g, W, H) => { g.fillStyle = '#242424'; g.fillRect(0, 0, W, H); words(g, W, H, String(n), .13, .17, '#8a8a86', 'Serif', .17); }), gold = flat(CW - .06, CH - .06, (g, W, H) => { g.fillStyle = GO; g.fillRect(0, 0, W, H); g.strokeStyle = '#1a1a1a'; g.lineWidth = W * .025; g.strokeRect(W * .08, W * .08, W * .84, H - W * .16); words(g, W, H, String(n), .53, .58, '#0a0a0a', 'Serif'); });
      for (const f of [face, dim, gold]) f.rotation.x = -PI / 2, f.position.y = .052; const o = G(R(CW, .05, CH, '#cfcdc5', 0, 0, 0, .02), face, dim, gold); s.add(o); return { o, face, dim, gold }; });
    const gh = hand('#8a6a2a'), wh = hand('#2e2e2e'); s.add(gh, wh);
    const cross = () => G(...[-1, 1].map(q => R(1.02, .14, .2, GO, 0, 0, 0, .05).ry(q * PI / 4))), ring = () => T(.34, .1, '#f4f2ea', 0, .09, 0, 40).rx(PI / 2);
    const ORD = [[0, 0, 1], [1, 1, 0], [2, 2, 1], [0, 1, 0], [2, 1, 1], [2, 0, 0], [0, 2, 1], [1, 2, 0], [1, 0, 1]];
    const marks = ORD.map(([r, c, x]) => { const o = x ? G(cross()) : G(ring()); const [px, pz] = CELL(r, c); o.position.set(px, .07, pz + .04); s.add(o); return o; });
    const grid = G(...[-1, 1].flatMap(q => [B(.07, .06, 4.05, '#f4f2ea', q * .6, .05, 0), B(3.55, .06, .07, '#f4f2ea', 0, .05, q * .68)])); s.add(grid);
    const k0 = intro(s, plate('IMC', 'First to fifteen #305', 3.6, 2.25, { ...SIGN, fz: .09 }), 0, 4.6, 3.4, { rx: -.95, up: 9 });
    view(s, [k0, cam({ t: .95 }, [0, 0, 0], 19.5, 62, 14, 34, 1.3), cam({ t: 2.6 }, [0, 0, 0], 18.6, 68, 0, 34, 1.3), cam(4, [0, 0, 0], 19.6, 68, 0, 34, 1), cam('6+-.6', [0, 0, 0], 18.4, 70, 0, 34, 1)], .08);
    const deal = N(9, i => w(2, '9', -.55) + i * .13);
    const picks = [[8, 1, w(3, 'take', -.1)], [5, 0, w(3, 'turns', -.05)], [3, 1, w(3, 'pick', -.05)], [2, 0, w(3, 'first', -.05)], [4, 1, w(3, '3', -.05)]];
    const back_ = s.u[3].s + .45, sqT = {}; [2, 7, 6, 9, 5, 1, 4, 3, 8].forEach(n => sqT[n] = w(6, String(n), -.3));
    const tg = w(10, 'not', -.1), tn = w(10, 'noughts', -.1), t11 = w(11, 'if'), tEnd = w(11, 'draw', -.1);
    const mt = ORD.map((_, i) => i < 3 ? tn + i * .22 : lerp(t11, tEnd, (i - 3) / 5));
    s.my = { picks, back_, sqT, tg, tn };
    s.sfx.push(...deal.map(t => ({ n: 'paper', t, g: .18 })), ...picks.map(p => ({ n: 'swish', t: p[2], g: .3 })), ...Object.values(sqT).map(t => ({ n: 'slide', t, g: .2 })), ...mt.map(t => ({ n: 'tick', t: t + .1, g: .5 })), { n: 'wrong', t: w(12, 'nobody'), g: .25 });
    const quip = guest(s, 'h', { from: 'below', y: 600, h: 225, near: .3 });
    return t => {
      const got = [0, 0];
      cards.forEach((c, i) => { const n = i + 1, q = cl((t - deal[i]) / .35); let [x, z] = ROWS(n), y = 0, sc = 1, gold = false;
        const pi = picks.findIndex(p => p[0] === n);
        if (pi >= 0) { const [, who, tp] = picks[pi], slot = picks.slice(0, pi).filter(p => p[1] === who).length, e = eio((t - tp - .12) / .45) * (1 - eio((t - back_) / .45)); x = lerp(x, (slot - 1) * .95 + (who ? 0 : .48), e); z = lerp(z, who ? 2.42 : -2.42, e); sc = lerp(1, .8, e); y = .5 * sin(PI * cl(e)); gold = who === 1 && t > tp && t < back_; }
        const e = eio((t - sqT[n]) / .55); if (e > 0) { x = lerp(x, AT[n][0], e); z = lerp(z, AT[n][1], e); y = .6 * sin(PI * e); }
        x = lerp(2.9, x, eo(q)); z = lerp(-3.3, z, eo(q));
        const d = t > tg; if (t > w(9, 'same', -.1) && t < tg && [2, 5, 8].includes(n)) gold = true;
        c.o.visible = q > 0; c.o.position.set(x, y + i * .001, z); c.o.scale.setScalar(sc); c.face.visible = !d && !gold; c.dim.visible = d; c.gold.visible = !d && gold; });
      // the two hands
      [wh, gh].forEach((h, who) => { const dir = who ? 1 : -1; let x = who ? .9 : -.9, z = dir * 4.4; for (const [n, p, tp] of picks) { if (p !== who) continue; const a = eio((t - tp + .3) / .4) * (1 - eio((t - tp - .75) / .35)); if (a <= 0) continue; const from = ROWS(n), e = eio((t - tp - .12) / .45), tx = lerp(from[0], (picks.filter(q => q[1] === who).findIndex(q => q[0] === n) - 1) * .95 + (who ? 0 : .48), e), tz = lerp(from[1], dir * 2.42, e); x = lerp(x, tx, a); z = lerp(z, tz + dir * .55, a); }
        h.position.set(x, .08, z); h.rotation.y = who ? 0 : PI; h.visible = t > picks[0][2] - .5 && t < back_ + .3; });
      grid.visible = t > tg; grid.scale.setScalar(Math.max(.01, eo((t - tg) / .4)));
      marks.forEach((o, i) => { const q = cl((t - mt[i]) / .2); o.visible = q > 0; o.position.y = .07 + 1.2 * (1 - q) ** 2; });
      quip(t);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, M = s.my, p = (x, z, y = .12) => P([x, y, z]);
    if (past('3@first') && t < M.back_) { if (past('3@add')) k.tag('8 + 3 + 4 = 15', p(0, 3.2), 'g', { k: on('3@add', .25), z: 56 }); }
    if (past('3@players') && t < M.picks[2][2]) { k.tag('player 1', p(0, 2.5), 'g', { k: on('3@players', .25), z: 46 }); k.tag('player 2', p(0, -2.5), 'w', { k: on('3@players', .25), z: 46 }); }
    // every line makes fifteen
    if (past('7@Now') && t < M.tg) LINES.forEach(([a, b], i) => { const word = i < 3 ? '7@Across' : i < 6 ? '7@down' : '7@corner', q = cl((t - at(word) - (i % 3) * .12) / .35); if (q <= 0) return; const A = CELL(...a), B_ = CELL(...b), dx = (B_[0] - A[0]) * .08, dz = (B_[1] - A[1]) * .08; const hot = t < at(9) || i === 6 || i === 7;
      if (past('9@same') && i !== 7) return; const fade = past('9@same') ? 0 : cl((t - at(word) - .9) / .4); k.line([A[0] - dx, .14, A[1] - dz], [B_[0] + dx, .14, B_[1] + dz], 'g', past('9@same') ? 14 : 9 - 4 * fade, { k: q, a: 1 - .72 * fade, casing: fade > .5 ? null : undefined }); });
    if (past('7@15') && !past('9@same')) { N(3, r => k.tag('15', p(2.2, CELL(r, 0)[1]), 'g', { k: cl((t - at('7@15') - r * .08) / .25), z: 50 })); }
    if (past('8@way') && !past(9)) k.tag('8 ways, 8 lines', p(0, -.68), 'g', { k: on('8@way', .25), z: 54 });
    if (past('9@15') && t < M.tg) k.tag('15 = three in a row', p(0, .68), 'g', { k: on('9@15', .25), z: 54 });
    if (past('12@nobody') && !past(13)) k.tag('DRAW', p(0, 0, .5), 'g', { k: on('12@nobody', .25), z: 150 });
  },
});

// ------------------------------------------------------------------ 340 · the hidden card. A magician's stage: curtain, a top hat that swallows the card
const RANK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const suit = (g, k, x, y, r) => { g.fillStyle = k === 'h' || k === 'd' ? '#c98f10' : '#0a0a0a'; g.beginPath();
  const disc = (a, b, c) => { g.moveTo(a + c, b); g.arc(a, b, c, 0, TAU); };
  if (k === 'd') { g.moveTo(x, y - r); g.lineTo(x + r * .75, y); g.lineTo(x, y + r); g.lineTo(x - r * .75, y); }
  if (k === 'h') { g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.5, y, x - r * .8, y - r * 1.25, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.25, x + r * 1.5, y, x, y + r); }
  if (k === 's') { g.moveTo(x, y - r); g.bezierCurveTo(x + r * 1.5, y, x + r * .8, y + r * 1.05, x + r * .1, y + r * .35); g.lineTo(x + r * .35, y + r); g.lineTo(x - r * .35, y + r); g.lineTo(x - r * .1, y + r * .35); g.bezierCurveTo(x - r * .8, y + r * 1.05, x - r * 1.5, y, x, y - r); }
  if (k === 'c') { disc(x, y - r * .48, r * .46); disc(x - r * .5, y + r * .2, r * .46); disc(x + r * .5, y + r * .2, r * .46); g.moveTo(x, y); g.lineTo(x + r * .32, y + r); g.lineTo(x - r * .32, y + r); }
  g.fill(); };
const CW = 1.04, CH = 1.42;
const pface = (rank, k, w = CW, h = CH, res = 260) => flat(w, h, (g, W, H) => { g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, W, H); g.fillStyle = '#f4f2ea'; g.fillRect(W * .03, W * .03, W * .94, H - W * .06); words(g, W, H, rank, .27, .36, k === 'h' || k === 'd' ? '#c98f10' : '#0a0a0a', 'InterX'); suit(g, k, W / 2, H * .7, W * .26); }, res);
const pback = (w = CW, h = CH, mark = '?') => flat(w, h, (g, W, H) => { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, W, H); g.fillStyle = '#262626'; g.fillRect(W * .07, W * .07, W * .86, H - W * .14); g.strokeStyle = '#77756f'; g.lineWidth = W * .02; for (let i = -6; i < 12; i++) { g.beginPath(); g.moveTo(W * .07, H * i / 8); g.lineTo(W * .93, H * i / 8 + W * .86); g.stroke(); } g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, W, W * .07); g.fillRect(0, H - W * .07, W, W * .07); if (mark) words(g, W, H, mark, .53, .5, GO, 'InterX'); });
const HAND = [['J', 's'], ['7', 'd'], ['Q', 'c'], ['4', 'h'], ['2', 's']];
const RC = 1.62, CY = .45, ring = i => { const a = PI / 2 - i * TAU / 13; return [RC * cos(a), CY + RC * sin(a)]; };
const OX = i => i < 3 ? -1.35 : 1.35, OY = i => 1.55 - (i % 3) * 1.12, ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
F.QQ340 = lesson({
  skin: SK.noir, n: 14, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.6', cy: [820, 930, 645], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@5', '', '5 cards'], ['2@hides', 'partner', 'hides 1', 'g'], ['3@word', '4 shown,', 'no talking']],
  cast: { c: ['s1 h:slick/black t:suit/black/white/white l:black f:black mo:black hat:top/black nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, hold0: { c: 'mine' }, acts: { 13: 'c:grin+hold', 14: 'c:smug+hold' },
  work: [['6@2', '5 cards, 4 suits: {g|2 match}'], ['7@first', 'first card shows the {g|suit}'], ['8@6', 'hidden one is up to {g|6} on'], ['10@6', '3 cards make {g|6} orders']], answer: ['12@number', 'suit card + 1 to 6'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the curtain and the boards
    s.add(B(40, .2, 20, '#1c1c1c', 0, -2.9, 0), B(30, 16, .2, '#202020', 0, -2.9, -1.9), ...N(21, i => C(.3, .36, 10, i % 2 ? '#383838' : '#2c2c2c', -7 + i * .7, -2.9, -1.75, 12)), B(16, .5, .5, '#4a4a4a', 0, 4.3, -1.4));
    s.add(C(1.5, 1.6, .14, '#6a6a6a', 0, -1.55, 0, 48).sc(1.3, 1, .6), C(.14, .4, 1.3, '#2a2a2a', 0, -2.85, 0, 16), T(1.55, .03, '#d9d7cf', 0, -1.42, 0, 60).rx(PI / 2).sc(1.3, .6, 1));
    const hat = G(C(.82, .82, .08, '#8a8a8a', 0, 0, 0, 40), C(.6, .52, .86, '#565656', 0, .06, 0, 36), C(.55, .54, .2, GO, 0, .1, 0, 36), C(.53, .53, .02, '#050505', 0, .91, 0, 36), T(.6, .035, '#d9d7cf', 0, .92, 0, 36).rx(PI / 2)); hat.position.set(0, -1.42, 0); s.add(hat);
    // the five cards
    const hand = HAND.map(([r, k]) => { const f = pface(r, k), q = pback(); q.position.z = .005; const o = G(f, q); s.add(o); return { o, f, q }; });
    const pack = G(B(CW, CH, .4, '#cfcdc5', 0, -CH / 2, -.42), pback(CW, CH, '').at(0, 0, .0)); pack.position.set(-3.9, -.5, -.2); s.add(pack);
    // the thirteen spades in a circle
    const wheel = RANK.map((r, i) => { const a = pface(r, 's', .52, .7, 300), gold = flat(.52, .7, (g, W, H) => { g.fillStyle = GO; g.fillRect(0, 0, W, H); words(g, W, H, r, .3, .42); suit(g, 's', W / 2, H * .72, W * .24); }, 300); gold.position.z = .006; const o = G(a, gold); o.position.set(...ring(i), 0); s.add(o); return { o, gold }; });
    // the six orders of three cards, as short, middle and tall
    const orders = ORDERS.map((ord, i) => { const mk = c => G(...ord.map((sz, j) => B(.3, .34 + sz * .27, .1, c, -.02 + j * .37, -.45, 0))); const a = mk('#d9d7cf'), b = mk(GO), o = G(a, b, B(1.2, .05, .14, '#77756f', .35, -.51, 0)); o.position.set(OX(i), OY(i), 0); s.add(o); return { o, a, b }; });
    const mine = G(B(.36, .5, .012, '#cfcdc5', 0, -.25, -.008), pface('2', 's', .36, .5, 700)); s.prop('mine', mine, [-.02, .02, .09, -.12, 0, .06, 1]);
    const k0 = intro(s, plate('AQR', 'The hidden card #340', 3.6, 2.25, { ...SIGN, fz: .09 }), 0, 1.2, 5.5, { up: 8 });
    view(s, [k0, cam({ t: .95 }, [-1.4, .4, 0], 19, 10, -16, 34, 1.3), cam({ t: 2.5 }, [0, .5, 0], 18.2, 6, 0, 34, 1.3), cam(4, [0, .5, 0], 19, 6, 0, 34, 1), cam('6+-.6', [0, .5, 0], 19.2, 5, 0, 34, 1)], .08);
    const five = w(2, '5', -.6), hide = w(2, 'hides', -.1), lay = w(3, 'lay', -.2);
    const t6 = s.u[5].s - .35, hide2 = w(7, 'hides', -.1), first = w(7, 'puts', -.1), circ = w(8, 'circle', -.45), t9 = s.u[8].s, ord = w(10, 'orders', -.35), back11 = s.u[10].s + .15, row12 = s.u[11].s + .25, rise = w(12, 'number', .1);
    const hops = N(4, i => lerp(w(11, 'count', -.6), w(11, 'many', -.25), i / 3));
    s.my = { hide, lay, t6, hide2, first, circ, ord, back11, row12, rise, hops };
    s.sfx.push(...N(5, i => ({ n: 'paper', t: five + i * .14, g: .3 })), { n: 'swoop', t: hide, g: .35 }, { n: 'swish', t: lay, g: .35 }, { n: 'swoop', t: hide2, g: .35 }, { n: 'swish', t: first, g: .3 }, { n: 'whoosh', t: circ, g: .3 }, ...N(6, i => ({ n: 'pop', t: ord + i * .1, g: .2 })), ...hops.map(t => ({ n: 'tick', t, g: .6 })), { n: 'swoop', t: rise, g: .4 });
    const quip = guest(s, 'c', { from: 'below', y: 600, h: 215 });
    return t => {
      const inCircle = t > circ && t < ord, inOrd = t >= ord && t < back11, again = t >= back11 && t < row12, cards = !inCircle && !inOrd && !again;
      hat.visible = cards; pack.visible = t < t6 && pack.position.x > -9;
      hand.forEach(({ o, f, q }, i) => { const qd = cl((t - five - i * .14) / .4); let x = lerp(-3.9, (i - 2) * 1.14, eo(qd)), y = lerp(-.5, 1.45, eo(qd)), z = .05 * i, sc = 1, ry = 0, back2 = false;
        const toHat = e => { x = lerp(x, 0, e); y = lerp(y, -.75, e) + 1.5 * sin(PI * e) * (1 - e * .5); z = lerp(z, 0, e); sc = lerp(1, .8, e); };
        const toRow = e => { x = lerp(x, (i - 1.5) * 1.18, e); };
        if (t < t6) { if (i === 4) { toHat(eio((t - hide) / .7)); if (t > hide + .7) { back2 = true; y += .72 * eo((t - hide - .75) / .35); } } else toRow(eio((t - lay) / .6)); }
        else { const all = eio((t - t6) / .5); if (i === 4) { x = lerp(0, 2 * 1.14, all); y = lerp(-.03, 1.45, all); back2 = all < .5; toHat(eio((t - hide2) / .7)); if (t > hide2 + .7) { back2 = t < rise; y += .72 * eo((t - hide2 - .75) / .35) + .02; } if (t > rise) { y = lerp(y, -.02, eio((t - rise) / .5)); sc = lerp(.8, 1.05, eio((t - rise) / .5)); z = .3; } } else { x = lerp((i - 1.5) * 1.18, (i - 2) * 1.14, all); toRow(eio((t - first) / .6)); } }
        o.visible = qd > 0 && cards && t < s.gst + .2; q.visible = back2; o.position.set(x, y, z); o.scale.setScalar(sc); });
      wheel.forEach(({ o, gold }, i) => { const q = cl((t - circ - i * .04) / .25); o.visible = (inCircle || again) && (again || q > 0); o.scale.setScalar(again ? 1 : Math.max(.01, back(q))); const step = (i - 10 + 13) % 13; let on = i === 10; if (inCircle) on ||= i === 1 && t > w(8, 'right', -.1); if (again) on ||= step >= 1 && step <= 4 && t > hops[step - 1]; gold.visible = on; o.position.z = on ? .12 : 0; });
      orders.forEach(({ o, a, b }, i) => { o.visible = inOrd; o.scale.setScalar(Math.max(.01, back(cl((t - ord - i * .1) / .25)))); const hot = (i === 0 && t > w(10, 'Small', -.1) && t < w(10, 'Large', -.1)) || (i === 5 && t > w(10, 'Large', -.1)); a.visible = !hot; b.visible = hot; });
      quip(t);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, M = s.my, p = (x, y, z = .1) => P([x, y, z]);
    const rect = (x0, y0, x1, y1, c, q) => { if (q <= 0) return; const a = p(x0, y1), b = p(x1, y0); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], c, 11, { close: 1, a: q }); };
    if (past('3@say') && !past(6)) k.tag('not a word', p(0, 2.5), 'w', { k: on('3@say', .25), z: 50 });
    if (past('6@suits') && t < M.hide2) { if (!past('6@5')) ['s', 'h', 'd', 'c'].forEach((q, i) => k.tag(['spades', 'hearts', 'diamonds', 'clubs'][i], p((i - 1.5) * 1.45, -.1), i === 1 || i === 2 ? 'g' : 'w', { k: cl((t - at('6@suits') - i * .08) / .25), z: 44 }));
      const q = on('6@same', .3); for (const i of [0, 4]) rect((i - 2) * 1.14 - .55, .7, (i - 2) * 1.14 + .55, 2.2, 'g', q); if (past('6@same')) k.tag('same suit', p(0, 2.42), 'g', { k: q, z: 52 }); }
    if (past('7@first') && t < M.circ) { rect(-1.5 * 1.18 - .57, .7, -1.5 * 1.18 + .57, 2.2, 'g', on('7@first', .3)); k.tag('suit', p(-1.77, 2.55), 'g', { k: on('7@suit', .25), z: 52 }); }
    // round the circle
    const arc = (n, c, q, r = 1.17) => { if (q <= 0) return; const pts = N(n * 6 + 1, i => { const a = PI / 2 - (10 + i / 6) * TAU / 13; return [r * cos(a), CY + r * sin(a), .1]; }); k.path(pts, c, 10, { k: q }); };
    const num = (j, c, q) => { const a = PI / 2 - (10 + j) * TAU / 13; k.disc(String(j), ...p(.95 * cos(a), CY + .95 * sin(a)).slice(0, 2), 29, c, { k: q }); };
    if (t > M.circ && t < M.ord) { if (past('8@never')) { arc(6, 'g', on('8@never', .8)); N(6, j => num(j + 1, 'g', cl((t - at('8@never') - j * .12) / .2))); k.tag('6 at most', p(0, CY), 'g', { k: on('8@6', .25), z: 44 }); }
      else k.tag('13 spades', p(0, CY), 'w', { k: cl((t - M.circ - .4) / .25), z: 56 });
      if (past(9) && !past('9@3')) k.tag('need: 1 to 6', p(0, CY - .45), 'w', { k: on('9@need', .25), z: 46 }); if (past('9@3')) k.tag('3 cards left', p(0, CY - .45), 'w', { k: on('9@3', .25), z: 46 }); }
    if (t > M.ord && t < M.back11) { ORDERS.forEach((o, i) => { const v = p(OX(i) - .55, OY(i) - .1), hot = (i === 0 && past('10@Small') && !past('10@Large')) || (i === 5 && past('10@Large')); k.disc(String(i + 1), v[0], v[1], 36, hot ? 'g' : 'w', { k: cl((t - M.ord - i * .1) / .25) }); });
      if (past('10@Small') && !past('10@Large')) k.tag('small medium large', p(0, 2.4), 'g', { k: on('10@Small', .25), z: 46 }); if (past('10@Large')) k.tag('large medium small', p(0, 2.4), 'g', { k: on('10@Large', .25), z: 46 }); }
    if (t > M.back11 && t < M.row12) { arc(4, 'g', cl((t - M.hops[0] + .2) / (M.hops[3] - M.hops[0] + .2))); M.hops.forEach((h, j) => num(j + 1, 'g', cl((t - h) / .2))); k.tag('start: J', p(0, CY + .1), 'w', { k: on('11@start', .25), z: 46 }); if (t > M.hops[3]) k.tag('4 on: the 2', p(0, CY - .4), 'g', { k: cl((t - M.hops[3]) / .25), z: 46 }); }
    if (t > M.row12 + .3 && !past(13)) { if (past('12@first')) { rect(-1.77 - .57, .7, -1.77 + .57, 2.2, 'g', on('12@first', .3)); k.tag('suit', p(-1.77, 2.55), 'g', { k: on('12@suit', .25), z: 52 }); } if (past('12@other')) { rect(-.59 - .57, .7, 1.77 + .57, 2.2, 'w', on('12@other', .3)); k.tag('number: 4', p(.59, 2.55), 'w', { k: on('12@number', .25), z: 52 }); } }
  },
});

// ------------------------------------------------------------------ 353 · one light switch. A cell block: twenty cells below, the switch room on the landing above, a slate for the count
const HOME = i => [(i % 10 - 4.5) * .56, i < 10 ? -.28 : -1.22];
const con = () => { const body = G(C(.14, .19, .4, '#e8e6de', 0, 0, 0, 20), ...[.07, .2, .32].map(y => C(.19 - y * .12, .19 - y * .12 + .006, .05, '#222222', 0, y, 0, 20))), head = G(S(.14, '#dcd9d0', 0, .52, 0, 2), ...[-1, 1].map(q => S(.022, '#0a0a0a', q * .05, .54, .132, 1))), cap = C(.11, .135, .09, '#8a8a8a', 0, .61, 0, 20), gcap = G(C(.11, .135, .09, GO, 0, .61, 0, 20), C(.145, .17, .07, GO, 0, .33, 0, 20)); return { o: G(body, head, cap, gcap), cap, gcap }; };
const TM = i => { const g = Math.floor(i / 5), j = i % 5; return [1.04 + (g % 2) * .98 + (j < 4 ? j * .15 : .225), 2.12 - Math.floor(g / 2) * .68, j === 4]; };
F.QQ353 = lesson({
  skin: SK.noir, n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'heist*.6', cy: [810, 930, 645], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@20', '', '20 prisoners'], ['3@free', 'right:', 'all free', 'g'], ['4@nobody', 'wrong:', 'never out']],
  cast: { w: ['s1 h:crop/grey t:suit/char/white/black l:char f:black mo:grey hat:police nomark', 0, 0, 0, { to: 'cam', arm: 'point' }] }, acts: { 13: 'w:angry+point', 14: 'w:flat+cross' },
  work: [['7@counter', '1 prisoner is the counter'], ['8@on', 'the rest turn it on {g|once}'], ['9@more', 'counter turns it off: {g|+1}'], ['11@19', '19 times off = all 20']], answer: ['12@once', 'count to 19, then say it'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a brick wall, the floor, the landing
    s.add(B(40, .2, 20, '#141414', 0, -1.6, 0), B(30, 14, .2, '#2e2e2e', 0, -1.6, -.8), ...N(20, i => B(30, .025, .02, '#242424', 0, -1.3 + i * .42, -.69)), B(6.3, .12, 1.1, '#77756f', 0, .53, -.15), B(6.3, .08, .8, '#55534f', 0, -.36, -.15), B(6.3, .1, .8, '#55534f', 0, -1.32, -.15));
    const bars = [0, 1].map(j => { const g = G(...N(11, i => rod([(i - 5) * .56, 0, .3], [(i - 5) * .56, .8, .3], .022, '#9a988f')), B(5.66, .05, .06, '#9a988f', 0, .78, .3)); g.position.y = j ? -1.22 : -.28; s.add(g); return g; });
    const men = N(20, () => { const c = con(); s.add(c.o); return c; });
    // the switch room: a bulb on a cord and a big switch
    const BX_ = -1.35, BY = 2.3; s.add(rod([BX_, 4.6, 0], [BX_, BY + .4, 0], .025, '#8a8a8a'), C(.13, .17, .2, '#8a8a8a', BX_, BY + .26, 0, 20));
    const off = S(.33, '#4a4a4a', BX_, BY, 0, 3), lit = S(.34, GO + '!', BX_, BY, 0, 3), rays = G(...N(10, i => { const a = i * TAU / 10; return rod([BX_ + .46 * cos(a), BY + .46 * sin(a), 0], [BX_ + .72 * cos(a), BY + .72 * sin(a), 0], .03, GO + '!'); })); s.add(off, lit, rays);
    s.add(R(.6, .86, .08, '#c4c2ba', -2.5, 1.12, -.6, .05)); const lever = G(R(.16, .42, .14, '#f4f2ea', 0, -.02, 0, .05), S(.12, '#f4f2ea', 0, .42, 0, 2)); lever.position.set(-2.5, 1.55, -.47); s.add(lever);
    // the slate
    s.add(B(2.28, 1.82, .08, '#8a8a8a', 1.78, .76, -.68), B(2.14, 1.68, .08, '#0c0c0c', 1.78, .83, -.65));
    const tally = N(19, i => { const [x, y, slash] = TM(i), o = slash ? G(B(.72, .055, .03, GO, 0, -.027, 0).rz(.5)) : G(B(.055, .46, .03, '#f4f2ea', 0, -.23, 0)); o.position.set(x, y, -.55); s.add(o); return o; });
    const k0 = intro(s, plate('MILLENNIUM', 'One light switch #353', 3.6, 2.25, SIGN), 0, 1.6, 5.5, { up: 8 });
    view(s, [k0, cam({ t: .95 }, [-.9, .9, 0], 20, 12, -18, 34, 1.3), cam({ t: 2.5 }, [0, .85, 0], 18.4, 7, 0, 34, 1.3), cam(5, [0, .85, 0], 19.4, 7, 0, 34, 1), cam('7+-.6', [0, .85, 0], 19, 7, 0, 34, 1)], .08);
    const SW = [-1.9, .65], DESK = [.28, .65];
    // who walks up to the switch and when: [who, sets off, comes back]
    const trips = [[13, w(2, 'taken', -.35), w(2, 'switch', .9)], [6, w(3, 'anyone', -.2), w(3, 'anyone', 1.1)], [6, w(3, 'once', -.55), w(3, 'once', .6)], [3, w(8, 'walk', -.3), w(8, 'on', .7)], [3, w(8, 'After', -.1), w(8, 'again', .35)], [0, w(9, 'turns', -.55), w(9, 'off', .5)], [3, w(10, 'Nobody', -.2), w(10, 'So', .5)]];
    // when the light changes
    const sw = [[w(2, 'switch', .1), 1], [w(3, 'anyone', .45), 0], [w(3, 'once', .05), 1], [w(4, 'plan', .1), 0], [w(8, 'on', .05), 1], [w(9, 'off', .05), 0]];
    const t11 = w(11, 'turned', -.2), t19 = w(11, 'everyone', -.15), rest = [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
    const got = i => t11 + (t19 - t11) * i / 18;
    rest.forEach((_, i) => sw.push([got(i), 1], [got(i) + (t19 - t11) / 36, 0])); sw.push([s.u[12].s - .6, 1]); sw.sort((a, b) => a[0] - b[0]);
    const free = w(3, 'free', -.25), shut = w(4, 'wrong', -.15), pick = w(7, 'counter', -.35), one = w(9, '1', -.1);
    s.my = { got, t11, t19, one, pick, free, shut, rest };
    s.sfx.push(...sw.filter(q => q[0] < t11 || q[0] > t19).map(q => ({ n: 'click', t: q[0], g: .7 })), ...rest.map((_, i) => ({ n: 'tick', t: got(i), g: .35 })), { n: 'swoop', t: free, g: .35 }, { n: 'thud', t: shut + .25, g: .6 }, { n: 'ding', t: t19 + .2, g: .4 });
    const quip = guest(s, 'w', { from: 'left', x: 500, y: 600, h: 215 });
    return t => {
      let lamp = 0; for (const [a, v] of sw) if (t >= a) lamp = v;
      off.visible = !lamp; lit.visible = rays.visible = !!lamp; lever.rotation.z = 0; lever.rotation.x = lamp ? -.65 : PI + .65;
      const lift = eio((t - free) / .4) * (1 - ei((t - shut) / .3)); bars.forEach(g => { g.position.y = g.position.y; g.scale.y = Math.max(.02, 1 - lift); });
      const drop = w(2, '20', -.6);
      men.forEach((m, i) => { let [x, y] = HOME(i), z = 0, sc = 1; const q = cl((t - drop - i * .03) / .3); y += 1.2 * (1 - q) ** 2;
        for (const [who, a, b] of trips) { if (who !== i) continue; const e = eio((t - a) / .45) * (1 - eio((t - b) / .4)); if (e <= 0) continue; const from = i === 0 && t > pick ? DESK : [x, y]; x = lerp(from[0], SW[0], e); y = lerp(from[1], SW[1], e) + .35 * sin(PI * cl(e)); z = .4 * e; sc = lerp(1, 1.5, e); }
        if (i === 0) { const e = eio((t - pick) / .6); if (e > 0 && !trips.some(([who, a, b]) => who === 0 && t > a && t < b + .4)) { x = lerp(x, DESK[0], e); y = lerp(y, DESK[1], e) + .5 * sin(PI * e); z = .3 * e; sc = lerp(1, 1.5, e); } }
        const ri = rest.indexOf(i), done = (i === 0 && t > pick + .2) || (i === 3 && t > w(8, 'on', .1)) || (ri >= 0 && i !== 3 && t > got(ri)) || (i === 19 && t > got(rest.indexOf(19)));
        m.o.visible = q > 0; m.cap.visible = !done; m.gcap.visible = done; m.o.position.set(x, y, z); m.o.scale.setScalar(sc * 1.14); });
      const cnt = t < one ? 0 : t < t11 ? 1 : 1 + Math.min(18, Math.floor(18 * cl((t - t11) / (t19 - t11)) + .001));
      tally.forEach((o, i) => o.visible = i < cnt);
      s.my.cnt = cnt; quip(t);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, M = s.my, p = (x, y, z = .3) => P([x, y, z]);
    if (past('2@1') && !past(3)) k.tag('1 a day', p(-.45, 1.45), 'g', { k: on('2@1', .25), z: 52 });
    if (past('3@once') && !past('3@says')) k.tag('again!', p(-.8, 1.45), 'g', { k: on('3@once', .25), z: 52 });
    if (past('3@everybody') && !past('3@free')) k.tag('"we\'ve all been in"', p(0, 1.15), 'w', { k: on('3@everybody', .25), z: 50 });
    if (past('3@free') && !past(4)) k.tag('right: all free', p(.4, 1.2), 'g', { k: on('3@free', .25), z: 56 });
    if (past('4@nobody') && !past('4@plan')) { k.tag('wrong: never out', p(.4, 1.2), 'w', { k: on('4@nobody', .25), z: 56 }); const c = p(0, -.3); k.cross(c[0], c[1], 130, 'w', cl((t - at('4@ever')) / .35), 26); }
    if (past('4@plan') && !past(5)) k.tag('one plan, made first', p(.4, 1.2), 'g', { k: on('4@plan', .25), z: 52 });
    if (past('7@counter') && !past(13)) { const v = P([.28, 1.95, .3]); k.tag('counter', v, 'g', { k: on('7@counter', .25), z: 46 }); }
    if (past('7@else') && !past(8)) k.tag('the other 19: 1 job', p(0, .62, .45), 'w', { k: on('7@else', .25), z: 50 });
    if (past('8@light') && t < at('8@on')) k.tag('light off?', p(-.55, 1.35), 'w', { k: on('8@light', .25), z: 46 });
    if (past('8@turn') && !past('8@After')) k.tag('turn it on', p(-.55, 1.35), 'g', { k: on('8@turn', .25), z: 50 });
    if (past('8@never') && !past(9)) { const v = p(-2.5, 1.55); k.cross(v[0], v[1], 60, 'w', on('8@never', .3), 16); k.tag('never again', p(-.55, 1.35), 'w', { k: on('8@never', .25), z: 50 }); }
    if (past('9@only') && !past('9@every')) k.tag('only him: off', p(-.55, 1.35), 'g', { k: on('9@only', .25), z: 50 });
    if (M.cnt > 0 && !past(13)) k.tag(String(M.cnt), p(1.78, 2.72, -.5), 'g', { k: cl((t - M.one) / .25), z: 72 });
    if (past('10@Nobody') && !past(11)) k.tag(past('10@counted') ? 'counted once only' : 'had his go: leaves it', p(-1.2, .62, .5), 'w', { k: on('10@twice', .25), z: 46 });
    if (past('11@everyone') && !past(12)) k.tag('19 + him = all 20', p(0, .62, .45), 'g', { k: on('11@everyone', .25), z: 54 });
    if (past('12@else') && !past(13)) k.tag('everyone else: on, once', p(0, .62, .45), 'w', { k: on('12@else', .25), z: 50 });
  },
});
export default F;
