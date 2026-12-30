// Video call, batch b8: name one price (QQ528). The shared picture is a price line from 1 to 6: six gap bars show how far each roll is from your price. Header as in b7_call_1.mjs. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, THREE, rr } from '../../core/base2.mjs'; import { lesson, view } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { board } from '../../core/flat.mjs';
const LOOK = { sun: [-.3, .7, 1], key: [1.08, 1.05, 1.02], sky: [.54, .56, .64], ground: [.38, .36, .38], bgt: [.06, .08, .14], bgb: [.06, .08, .14], bloom: .12, vig: 0, ao: .4, aor: .25, sat: 1.08 }; const F = {}; const WHO = { m: ['Maya', '#ff8fb1'], s: ['Sam', '#6fd3ff'], l: ['Liz', '#8ff0a4'] };
// the camera never moves, so a point on the screen is a point in the scene. PU pixels = 1 unit at z = 0
const DZ = 20, PU = 960 / Math.tan(17 * PI / 180) / DZ, wp = (x, y, z = 0) => { const k = (DZ - z) / DZ; return [(x - 540) / PU * k, (960 - y) / PU * k, z]; };
const cast = { m: ['s5 h:long/black t:hoodie/purple/white l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], s: ['s2 h:crop/brown t:tee/teal l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], l: ['s7 h:bun/black t:tee/orange l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }] };
const TWD = 196, THT = 158;   // one person's window
const layout = (s, t, y0) => { const q = eio((t - s.M.q) / .8), p = s.pin(t), top = lerp(lerp(212, 508, q), 296, p), bot = lerp(1366, y0 - 14, p); return { x: 46, y: top, w: 988, h: bot - top, cx: 46 + (988 - TWD - 28) / 2, cy: (top + bot) / 2, tile: i => [1034 - TWD - 14, top + 16 + i * (THT + 14)] }; };
const bigK = (s, t) => t >= s.u[s.u.length - 2].s - .3 ? eio((t - s.u[s.u.length - 2].s + .3) / .5) : 0, JOKE = 's';   // the quip: Sam's window goes big
const rect_ = (s, t, L, i) => { const [x, y] = L.tile(i), k = s.TL[i][0] === JOKE ? bigK(s, t) : 0; return [lerp(x, L.x, k), lerp(y, L.y, k), lerp(TWD, L.w - TWD - 28, k), lerp(THT, L.h, k), k]; };
const people = s => { const rooms = { m: '#5a66b0', s: '#58aab2', l: '#b07a5a' }; s.TL = Object.keys(rooms).map((k, i) => { const bg = Q(TWD / PU * 1.13, THT / PU * 1.2, rooms[k] + '!', 0, 0, 0), sh = B(.3, .03, .02, '#ffffff', -.28, .2, .05), g = G(bg, sh, ...N(4, j => B(.05, .13 + .03 * (j % 3), .03, ['#ffc64d', '#ff8fb1', '#ffffff', '#4fe08c'][j], -.38 + j * .065, .23, .05))); s.add(g); s.P[k].root.scale.setScalar(.98); return [k, g]; }); };
const pose = (s, t, L) => s.TL.forEach(([k, g], i) => { const [x, y, w, h] = rect_(s, t, L, i), zg = -1.2, zp = -.4, a = wp(x + w / 2, y + h / 2, zg), b = wp(x + w * .56, y + h * .46, zp); g.position.set(...a); g.scale.setScalar(Math.max(w / TWD, h / THT) * (DZ - zg) / (DZ + 1.2)); const sc = .98 * (DZ - zp) / (DZ + .4); s.P[k].root.scale.setScalar(sc); s.P[k].root.position.set(b[0], b[1] - 1.42 * sc, b[2]); });
// everything outside the windows is the app
const app = (k, L) => { const { g, s, t } = k; g.save(); g.fillStyle = '#0d1220'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.roundRect(L.x, L.y, L.w - TWD - 28, L.h, 26); const R_ = s.TL.map((q, i) => rect_(s, t, L, i)), big = R_.some(q => q[4] > 0); R_.forEach(([x, y, w, h, q]) => { if (!q) g.roundRect(x, y, TWD, THT, 16); }); g.fill('evenodd'); if (big) { const i = R_.findIndex(q => q[4] > 0), [x, y] = L.tile(i); g.fillStyle = '#131a2c'; if (R_[i][4] >= 1) { g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.fill(); } } g.restore(); s.TL.forEach(([w], i) => { const [x, y, TWD, THT] = R_[i], u = s.speaker(t), on = u && u.who === w; g.save(); g.lineWidth = on ? 7 : 3; g.strokeStyle = on ? '#4fe08c' : '#3a4a6e'; g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.stroke(); g.font = '24px InterB'; const tw = g.measureText(WHO[w][0]).width; g.fillStyle = 'rgba(8,12,22,.85)'; g.beginPath(); g.roundRect(x + 8, y + THT - 40, tw + 22, 33, 9); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(WHO[w][0], x + 19, y + THT - 22); g.restore(); }); g.globalAlpha *= 1 - cl(bigK(s, t) * 3); };
// opening: the firm's slide fills the screen, then shrinks into the shared window and lifts away
const slide = (k, L, c, bg) => { const { g, s, t } = k, q = eio((t - .95) / .9), a = 1 - cl((t - 1.75) / .35); if (a <= 0) return; const x = lerp(0, L.x, q), y = lerp(0, L.y, q), w = lerp(1080, L.w, q), h = lerp(1920, L.h, q); g.save(); g.globalAlpha *= a; g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, 26 * q); g.fill(); const bw = Math.min(w * .8, h * .8), bh = bw * .52; board(g, s, x + w / 2 - bw / 2, y + h * .43 - bh / 2, bw, bh, c, { font: 'InterX', fz: .085, lw: .92, lh: .46, ly: .34, ty: .8 }); g.restore(); };
// everything in the shared picture is measured in pixels from the middle of that window, y down
const U = v => v / PU;
const stage = (s, wall) => { people(s); s.add(Q(12, 14, wall + '!', 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0); };
// where the window is now. ky stretches heights while the window is still tall
const geo = (s, t) => { const L = layout(s, t, 968), c = wp(L.cx, L.cy), ky = 1 + .5 * cl((L.h - 658) / 496); return { L, c, ky, X: v => c[0] + U(v), Y: v => c[1] - U(v), W: (x, y) => [L.cx + x, L.cy + y] }; };
const frame = (s, t) => { const G_ = geo(s, t); pose(s, t, G_.L); if (bigK(s, t)) s.TL[1][1].scale.x *= .86; return G_; };
const word = (g, str, x, y, z, c, font = 'InterX') => { g.font = `${z}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y); };
const between = (t, a, b) => t >= a && t < b;

// ------------------------------------------------------------------ 528 · name one price. x(p) is where the price p sits on the line; a gap is how far a roll is from it
const PX = p => -300 + 120 * (p - 1), UNIT = 64, BASEY = 90;
const PIPS = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
const money = v => Math.abs(v - Math.round(v)) < .02 ? `£${Math.round(v)}` : v < 1 ? `${Math.round(v * 100)}p` : `£${v.toFixed(2)}`;
F.QQ528 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Make a market', 'Quant puzzles', 'Interview questions'], mood: 'office', look: LOOK, music: 'lofi*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@price', 'you name', 'one price', 'b'], ['3@buy', 'she', 'buys or sells', 'g'], ['3@pounds', 'worth', '£ = the dice']],
  work: [['8@gap', 'she sees it: you {r|always lose the gap}'], ['9@£1.50', 'at £3.50: 9 ÷ 6 = {g|£1.50}'], ['10@Still', 'at £4: 9 ÷ 6 = {g|£1.50}'], ['11@worse', 'at £5 or £2: 11 ÷ 6, {r|worse}']],
  answer: ['12@3', '£3 to £4, lose £1.50'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:smug+point, s:think, l:neutral', 3: 'm:happy+offer', 4: 'm:smile+rest, s:think+chin', 6: 's:happy+point, m:neutral', 7: 'l:smug+point, s:worry', 8: 'l:happy+count, s:sad', 9: 's:sad+chin, l:smile', 10: 'l:happy+point, s:think', 11: 'l:smug+rest, s:worry+scratch', 12: 'm:happy, l:happy, s:neutral', 13: 's:flat+shrug, m:smug, l:happy', 14: 'm:smile, l:smile, s:smile' },
  set(s) {
    stage(s, '#1f2c49');
    // a word exactly as shown, so that "2" is never found inside £2.50
    const w = (n, q, nth = 1) => { const u = s.u[n - 1]; let c = nth; for (let i = 0; i < u.ws.length; i++) { const x = u.ws[i].replace(/\*/g, '').replace(/[^\w£.]/g, '').replace(/\.+$/, '').toLowerCase(); if (x === q.toLowerCase() && !--c) return u.w[i][0]; } return s.wt(n, q); };
    const U = n => s.u[n - 1].s;
    const X = s.my = {
      roll: w(2, 'roll') - .2, only: w(2, 'only') - .1, name: w(2, 'name'), price: w(2, 'price'), then: U(3), buy: w(3, 'buy'), sell: w(3, 'sell'), pounds: w(3, 'pounds'),
      avg: w(6, '3') - .1, even: w(6, 'break'), dont: w(7, "don't"), see: w(7, 'see') - .15, higher: w(7, 'higher'), buys: w(7, 'buys'), lower: w(7, 'lower'), sells: w(7, 'sells'),
      gap: w(8, 'gap'), at: w(8, 'At'), p16: w(8, '1'), p25: w(8, '2'), p34: w(8, '3', 2), sum: w(9, 'lose'), ans9: w(9, '£1.50'),
      to4: w(10, '4') - .15, g4: [w(10, '3'), w(10, '2'), w(10, '1'), w(10, '0'), w(10, '1', 2), w(10, '2', 2)], nine: w(10, '9'), still: w(10, 'Still'),
      to5: w(11, '5') - .15, eleven: w(11, '11'), worse: w(11, 'worse'), below: w(11, 'below') - .1, bad: w(11, 'bad'),
      a3: w(12, '3') - .1, a4: w(12, '4'), lose: w(12, 'lose'),
    };
    // where the price marker is
    const keys = [[0, 2], [X.avg, 3.5], [X.to4, 4], [X.to5, 5], [X.below, 2], [U(12) - .1, 3], [X.a4 - .1, 4], [X.lose - .1, 3.5]];
    X.p = t => { let v = 2; for (const [at, to] of keys.slice(1)) { if (t < at) break; v = lerp(v, to, eio((t - at) / .55)); } return v; };
    s.sfx.push({ n: 'slide', t: X.roll, g: .4 }, { n: 'thud', t: X.only + .2, g: .5 }, { n: 'pop', t: X.buy, g: .35 }, { n: 'pop', t: X.sell, g: .35 }, { n: 'wrong', t: X.dont, g: .35 }, { n: 'swish', t: X.see, g: .4 }, { n: 'coin', t: X.buys, g: .4 }, { n: 'coin', t: X.sells, g: .4 }, ...[X.p16, X.p25, X.p34].map(t => ({ n: 'pop', t, g: .4 })), { n: 'ding', t: X.ans9, g: .35 }, { n: 'slide', t: X.to4, g: .35 }, { n: 'slide', t: X.to5, g: .35 }, { n: 'wrong', t: X.worse, g: .3 }, { n: 'slide', t: X.below, g: .35 }, { n: 'ding', t: X.a3 + .2, g: .45 });
    return t => { frame(s, t); const q = bigK(s, t); if (q > 0) { const root = s.P.s.root, sc = root.scale.x, f = 1 + .55 * q; root.position.y -= 1.3 * sc * (f - 1); root.scale.setScalar(sc * f); } };
  },
  draw(k) {
    const { g, t, s, on, past } = k, Z = geo(s, t), { L, W } = Z, X = s.my, U = n => s.u[n - 1].s; app(k, L);
    if (t < 1.85) slide(k, L, '#ffffff', '#1b2a55');
    if (t < 1.5) return;
    const big = 1 - cl(bigK(s, t) * 3);
    if (bigK(s, t) >= 1) { const ax = L.x + 560, ay = L.y + L.h - 105, a = back(cl((t - s.u[12].s) / .35)); g.save(); g.globalAlpha = 1 - cl((t - s.M.e) / .35); g.translate(ax, ay); g.rotate(-.18); g.scale(a, a); g.fillStyle = '#ffffff'; g.strokeStyle = '#10182b'; g.lineWidth = 7; g.beginPath(); g.roundRect(-70, -70, 140, 140, 26); g.fill(); g.stroke(); g.fillStyle = '#10182b'; for (const [x, y] of PIPS[4]) { g.beginPath(); g.arc(x * 36, y * 36, 13, 0, TAU); g.fill(); } g.restore(); }
    if (big <= 0) return;
    const ky = 1 + .42 * cl((L.h - 658) / 496), Y = y => y * ky;
    const txt = (str, x, y, z, c, a = 1, font = 'InterX') => { if (a <= 0) return; g.save(); g.globalAlpha *= a; word(g, str, ...W(x, y), z, c, font); g.restore(); };
    const box = (x0, y0, x1, y1, c, { a = 1, r = 10, line, lw = 5 } = {}) => { if (a <= 0 || x1 - x0 < 1 || y1 - y0 < 1) return; const [ax, ay] = W(x0, y0), [bx, by] = W(x1, y1); g.save(); g.globalAlpha *= a; g.beginPath(); g.roundRect(ax, ay, bx - ax, by - ay, Math.min(r, (by - ay) / 2)); if (c) { g.fillStyle = c; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(); } g.restore(); };
    const tag = (str, x, y, c, q, z = 40) => k.tag(str, W(x, y), c, { k: q, z });
    const p = X.p(t), shown = cl((t - X.name + .2) / .4);
    // ---- the dice and its cup: big in the middle while it's rolled, then up in the corner
    const corner = eio((t - X.then) / .6), cx = lerp(0, 262, corner), cyy = lerp(-150, -235, corner), sc = lerp(1.75, .92, corner);
    const see = eio((t - X.see) / .5) * (1 - eio((t - X.gap - .2) / .4)), val = t >= X.lower - .1 ? 2 : t >= X.higher - .1 ? 5 : t >= X.roll && t < X.only + .3 ? 1 + Math.floor(t * 12) % 6 : 4;
    const D_ = sc * 36, dieY = cyy + 26 * sc;
    const gone = 1 - cl((t - X.gap) / .3);
    if (t >= 1.5 && gone > 0) { g.save(); g.globalAlpha *= gone;
      const revealed = t < X.only + .15 || (t >= X.see && t < X.gap + .5);
      if (revealed) { const spin = t >= X.roll && t < X.only ? (X.only - t) * 9 : 0, [ax, ay] = W(cx, Y(dieY)); g.save(); g.translate(ax, ay); g.rotate(spin); g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-D_, -D_, 2 * D_, 2 * D_, D_ * .3); g.fill(); g.fillStyle = '#10182b'; for (const [a, b] of PIPS[val - 1]) { g.beginPath(); g.arc(a * D_ * .52, b * D_ * .52, D_ * .17, 0, TAU); g.fill(); } g.restore(); }
      const drop = eio((t - X.only + .1) / .35), lift = see, yb = cyy + 72 * sc - 330 * (1 - drop) * (t < X.only + .3 ? 1 : 0) - 6 * sc * lift, q = [[-70, 0], [70, 0], [48, -108], [-48, -108]].map(([a, b]) => W(cx - 140 * sc * lift + a * sc, Y(yb) + b * sc));
      if (t >= X.only - .1) { g.save(); g.globalAlpha *= 1 - .45 * lift; k.pts(q, '#ffffff', 5, { close: 1, fill: '#4263ff', casing: null }); g.restore(); if (lift < .5) txt('?', cx - 140 * sc * lift, Y(yb) - 52 * sc, 62 * sc, '#ffffff'); }
    g.restore(); }
    if (between(t, X.only, X.then)) tag('only she can see it', 0, Y(30), '#ffffff', on({ t: X.only }, .3), 44);
    if (between(t, X.see, X.higher - .2)) tag('she sees it', -110, Y(cyy - 10), 'g', on({ t: X.see }, .3), 44);
    // ---- the line of numbers
    for (let n = 1; n <= 6; n++) { const a = shown * cl((t - X.name - n * .05) / .2); const x = PX(n); box(x - 38, Y(BASEY) + 8, x + 38, Y(BASEY) + 66, '#2a3a5e', { a }); txt(t >= X.pounds ? `£${n}` : String(n), x, Y(BASEY) + 39, 42, '#ffffff', a); }
    box(-346, Y(BASEY), 346, Y(BASEY) + 6, '#8fa2cc', { a: shown, r: 3 });
    // the stretch that wins
    const glow = cl((t - X.a3) / .35); if (glow > 0) box(PX(3) - 4, Y(BASEY) - 12, PX(4) + 4, Y(BASEY) + 10, '#ffc64d', { a: glow * (.85 + .15 * sin(t * 6)), r: 10 });
    // ---- the gap bars
    const bars = t >= X.p16 - .1;
    if (bars) for (let n = 1; n <= 6; n++) {
      const pair = Math.min(n, 7 - n), born = [X.p16, X.p25, X.p34][pair - 1], q = eo(cl((t - born + .05) / .4)); if (q <= 0) continue;
      const gp = Math.abs(n - p), h = Y(UNIT) * gp * q, x = PX(n);
      let lit = true; if (t < U(9)) lit = t >= born - .05 && (pair === 3 || t < [X.p25, X.p34][pair - 1] - .05);
      if (between(t, U(10), X.still)) { const i = X.g4.findLastIndex(v => t >= v - .05); if (i >= 0 && t < X.nine) lit = i === n - 1; }
      const c = lit ? '#ff7676' : '#8a4a62';
      box(x - 30, Y(BASEY) - h, x + 30, Y(BASEY), c, { r: 8 });
      const later = between(t, U(10), X.nine) && t < X.g4[n - 1] - .05;
      if (!later) txt(money(gp), x, Y(BASEY) - h - 24, lit ? 38 : 32, lit ? '#ffffff' : '#a9b8d8', cl((q - .5) * 2));
    }
    // ---- your price: a marker under the line, with a dashed rule up through the bars
    if (t >= X.price - .15) {
      const x = PX(p), q = cl((t - X.price + .15) / .3), ask = t < X.avg;
      if (bars) { g.save(); g.setLineDash([12, 12]); k.seg(...W(x, Y(-175)), ...W(x, Y(BASEY)), 'g', 4, { casing: null, dash: [12, 14] }); g.restore(); }
      const y = Y(BASEY) + 72; k.pts([W(x, y), W(x - 22, y + 34), W(x + 22, y + 34)], 'g', 4, { close: 1, fill: '#ffc64d', a: q, casing: null });
      tag(ask ? 'your price: £?' : `£${p.toFixed(2)}`, cl((x + 300) / 600) * (ask ? 400 : 560) - (ask ? 200 : 280), y + 70, 'g', q, 44);
    }
    // ---- she buys above your price, sells below it
    const side = (dir, on_, label, lit) => { if (on_ <= 0) return; const y = Y(BASEY) + 218, x = PX(p); k.arrow(...W(x + dir * 40, y - 30), ...W(x + dir * 210, y - 30), dir > 0 ? '#4fe08c' : '#6fd3ff', lit ? 14 : 8, { k: on_, h: 30 }); txt(label, Math.max(-270, Math.min(270, x + dir * 170)), y + 8, 36, dir > 0 ? '#4fe08c' : '#6fd3ff', on_); };
    if (between(t, X.buy - .1, X.gap)) { const demo = t >= X.higher - .1 && t < X.lower - .1 ? 1 : t >= X.lower - .1 ? -1 : 0; if (demo >= 0) side(1, cl((t - X.buy + .1) / .3), 'she buys', demo > 0); if (demo <= 0) side(-1, cl((t - X.sell + .1) / .3), 'she sells', demo < 0); }
    // one roll of each: the gap is what you lose
    if (between(t, X.higher - .1, X.gap + .4)) { const n = t >= X.lower - .1 ? 2 : 5, t0 = n === 5 ? X.buys : X.sells, q = cl((t - t0 + .3) / .35), y = Y(BASEY) - 34, x1 = lerp(PX(p), PX(n), eo(q)); if (q > 0) { box(Math.min(PX(p), x1), y - 14, Math.max(PX(p), x1), y + 14, '#ff7676', { r: 6 }); k.seg(...W(PX(p), y - 40), ...W(PX(p), Y(BASEY)), 'g', 6, { casing: null }); k.seg(...W(PX(n), y - 40), ...W(PX(n), Y(BASEY)), 'w', 6, { casing: null }); tag(`dice ${n}: you lose £1.50`, n === 5 ? 90 : -90, y - 78, 'r', q, 42); } }
    // ---- the headline above the bars
    const hx = lerp(-100, 0, cl((t - X.gap) / .4)), head = (str, c, q, z = 52) => tag(str, hx, Y(-258), c, q, z);
    if (between(t, X.avg, U(7))) head(t < X.even ? '£3.50 = the average roll' : 'so I break even?', 'w', cl((t - (t < X.even ? X.avg : X.even)) / .3), 44);
    if (between(t, U(7), X.see)) { head('so I break even?', 'w', 1, 44); const [ax, ay] = W(-100, Y(-258)); k.cross(ax + 225, ay, 30, 'r', cl((t - X.dont) / .35)); }
    if (between(t, X.sum, U(10))) head(t < X.ans9 ? 'gaps add to 9' : '9 ÷ 6 = £1.50', 'g', cl((t - X.sum) / .3), 52);
    if (between(t, X.nine, U(11))) head(t < X.still ? 'gaps add to 9' : '9 ÷ 6 = £1.50', 'g', cl((t - X.nine) / .3), 52);
    if (between(t, X.eleven, X.below)) head('gaps add to 11: worse', 'r', cl((t - X.eleven) / .3), 48);
    if (between(t, X.bad - .5, U(12))) head('11 again: just as bad', 'r', cl((t - X.bad + .5) / .3), 48);
    if (t >= X.a3 + .2) head(t < X.lose ? 'any price from £3 to £4' : 'lose £1.50 a go', 'g', cl((t - X.a3 - .2) / .3), 48);
  },
});
export default F;
