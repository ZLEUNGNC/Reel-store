// Video call, b3 batch: QQ45 cutting a bar, QQ350 burgers or wraps, QQ84 ring road, QQ263 three currencies. Header as in b5_call_1.mjs; Sam gets the big window. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, THREE, rr } from '../../core/base2.mjs'; import { lesson, view, hs } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { board } from '../../core/flat.mjs';
const LOOK = { sun: [-.3, .7, 1], key: [1.08, 1.05, 1.02], sky: [.54, .56, .64], ground: [.38, .36, .38], bgt: [.06, .08, .14], bgb: [.06, .08, .14], bloom: .12, vig: 0, ao: .4, aor: .25, sat: 1.08 }; const F = {}; const WHO = { m: ['Maya', '#ff8fb1'], s: ['Sam', '#6fd3ff'], l: ['Liz', '#8ff0a4'] };
// the camera never moves, so a point on the screen is a point in the scene. PU pixels = 1 unit at z = 0
const DZ = 20, PU = 960 / Math.tan(17 * PI / 180) / DZ, wp = (x, y, z = 0) => { const k = (DZ - z) / DZ; return [(x - 540) / PU * k, (960 - y) / PU * k, z]; };
const cast = { m: ['s5 h:long/black t:hoodie/purple/white l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], s: ['s2 h:crop/brown t:tee/teal l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], l: ['s7 h:bun/black t:tee/orange l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }] };
const TWD = 196, THT = 158;   // one person's window
const layout = (s, t, y0) => { const q = eio((t - s.M.q) / .8), p = s.pin(t), top = lerp(lerp(212, 508, q), 296, p), bot = lerp(1366, y0 - 14, p); return { x: 46, y: top, w: 988, h: bot - top, cx: 46 + (988 - TWD - 28) / 2, cy: (top + bot) / 2, tile: i => [1034 - TWD - 14, top + 16 + i * (THT + 14)] }; };
// near the end the call switches to whoever is talking, the way these apps do: straight to a full window
const bigK = (s, t) => t >= s.u[s.u.length - 2].s - .3 ? 1 : 0, JOKE = 's';
const rect_ = (s, t, L, i) => { const [x, y] = L.tile(i), k = s.TL[i][0] === JOKE ? bigK(s, t) : 0; return [lerp(x, L.x, k), lerp(y, L.y, k), lerp(TWD, L.w - TWD - 28, k), lerp(THT, L.h, k), k]; };
const people = s => { s.sfx.push({ n: 'pop', t: s.u[s.u.length - 2].s - .3, g: .5 }); const rooms = { m: '#5a66b0', s: '#58aab2', l: '#b07a5a' }; s.TL = Object.keys(rooms).map((k, i) => { const bg = Q(TWD / PU * 1.13, THT / PU * 1.2, rooms[k] + '!', 0, 0, 0), sh = B(.3, .03, .02, '#ffffff', -.28, .2, .05), g = G(bg, sh, ...N(4, j => B(.05, .13 + .03 * (j % 3), .03, ['#ffc64d', '#ff8fb1', '#ffffff', '#4fe08c'][j], -.38 + j * .065, .23, .05))); s.add(g); s.P[k].root.scale.setScalar(.98); return [k, g]; }); };
const pose = (s, t, L) => s.TL.forEach(([k, g], i) => { const [x, y, w, h, q] = rect_(s, t, L, i), zg = lerp(-1.2, 3.2, q), zp = lerp(-.4, 5.4, q), a = wp(x + w / 2, y + h / 2, zg), b = wp(x + w * lerp(.56, .5, q), y + h * lerp(.46, .4, q), zp); g.position.set(...a); g.scale.setScalar(Math.max(w / TWD, h / THT) * (DZ - zg) / (DZ + 1.2)); const sc = .98 * lerp(1, 3.3 * (1 - .06 * Math.pow(1 - cl((t - s.u[s.u.length - 2].s + .3) / .35), 3)), q) * (DZ - zp) / (DZ + .4); s.P[k].root.scale.setScalar(sc); s.P[k].root.position.set(b[0], b[1] - 1.42 * sc, b[2]); });
// everything outside the windows is the app
const app = (k, L) => { const { g, s, t, S } = k; g.save(); g.fillStyle = '#0d1220'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.roundRect(L.x, L.y, L.w - TWD - 28, L.h, 26); const R_ = s.TL.map((q, i) => rect_(s, t, L, i)), big = R_.some(q => q[4] > 0); R_.forEach(([x, y, w, h, q]) => { if (!q) g.roundRect(x, y, TWD, THT, 16); }); g.fill('evenodd'); if (big) { const i = R_.findIndex(q => q[4] > 0), [x, y] = L.tile(i); g.fillStyle = '#131a2c'; if (R_[i][4] >= 1) { g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.fill(); } } g.restore(); s.TL.forEach(([w], i) => { const [x, y, TWD, THT] = R_[i], u = s.speaker(t), on = u && u.who === w; g.save(); g.lineWidth = on ? 7 : 3; g.strokeStyle = on ? '#4fe08c' : '#3a4a6e'; g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.stroke(); g.font = '24px InterB'; const tw = g.measureText(WHO[w][0]).width; g.fillStyle = 'rgba(8,12,22,.85)'; g.beginPath(); g.roundRect(x + 8, y + THT - 40, tw + 22, 33, 9); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(WHO[w][0], x + 19, y + THT - 22); g.restore(); }); g.globalAlpha *= 1 - cl(bigK(s, t) * 3); };
// opening: the firm's slide fills the screen, then shrinks into the shared window and lifts away
const slide = (k, L, c, bg) => { const { g, s, t } = k, q = eio((t - .95) / .9), a = 1 - cl((t - 1.75) / .35); if (a <= 0) return; const x = lerp(0, L.x, q), y = lerp(0, L.y, q), w = lerp(1080, L.w, q), h = lerp(1920, L.h, q); g.save(); g.globalAlpha *= a; g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, 26 * q); g.fill(); const bw = Math.min(w * .8, h * .8), bh = bw * .52; board(g, s, x + w / 2 - bw / 2, y + h * .43 - bh / 2, bw, bh, c, { font: 'InterX', fz: .085, lw: .92, lh: .46, ly: .34, ty: .8 }); g.restore(); };
// everything in the shared picture is measured in pixels from the middle of that window, y down
const U = v => v / PU;
const stage = (s, wall) => { people(s); s.add(Q(12, 14, wall + '!', 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0); };
// where the window is now. ky stretches heights while the window is still tall
const geo = (s, t) => { const L = layout(s, t, 968), c = wp(L.cx, L.cy), ky = 1 + .5 * cl((L.h - 658) / 496); return { L, c, ky, X: v => c[0] + U(v), Y: v => c[1] - U(v), W: (x, y) => [L.cx + x, L.cy + y] }; };
const frame = (s, t) => { const G_ = geo(s, t); pose(s, t, G_.L); if (bigK(s, t)) s.TL[1][1].scale.x *= .86; return G_; };
// a block given by its edges, in window pixels
const slab = (c, d = .12) => G(B(1, 1, d, c, 0, -.5, 0));
const fit = (o, Z, x0, y0, x1, y1, z = 0) => { o.visible = x1 - x0 > 1 && y1 - y0 > 1; o.position.set(Z.X((x0 + x1) / 2), Z.Y((y0 + y1) / 2), z); o.scale.set(U(x1 - x0), U(y1 - y0), 1); };
// something held up in front of Sam in the big window
const front = (o, L, fx, fy, sz = 1, z = 7) => { o.position.set(...wp(L.x + 764 * fx, L.y + L.h * fy, z)); o.scale.setScalar(sz * (DZ - z) / DZ); };
const joking = s => s.u[s.u.length - 2].s - .3;
const word = (g, str, x, y, z, c, font = 'InterX') => { g.font = `${z}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y); };
const box2 = (k, x0, y0, x1, y1, c, w = 8, a = 1, fill) => k.pts([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, w, { close: 1, a, fill, casing: null });
const span = (t, a, b, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// a value that moves through keys [[when, value], ...], each move taking d seconds
const track = (t, K, d = .35) => K.reduce((v, [w, to], i) => i && t > w ? lerp(v, to, eio((t - w) / d)) : v, K[0][1]);
const stretch = s => 1 + .5 * cl((layout(s, s.now_, 968).h - 658) / 496);
const disc3 = (c, rim) => G(C(1, 1, .24, rim, 0, 0, 0, 36).rx(PI / 2).at(0, 0, -.12), C(.82, .82, .27, c, 0, 0, 0, 36).rx(PI / 2).at(0, 0, -.135));
const barY = s => lerp(10, -215 * stretch(s), s.pin(s.now_)), barR = s => lerp(48, 28, s.pin(s.now_));
// ------------------------------------------------------------------ 45 · the bar. Every cut drops a strip as long as the piece you paid for
const CM = 60, bx = c => -300 + c * CM, MARK = [1, 4, 7, 8];
F.QQ45 = lesson({
  skin: SK.call, n: 17, ask: 4, feats: ['Brainteasers', 'Interview questions', 'Logic games'], mood: 'office', look: LOOK, music: 'heist*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@10', 'bar', '10 cm', 'g'], ['2@4', 'cuts at', '1, 4, 7, 8', 'b'], ['3@costs', 'a cut costs', 'its piece', 'r']],
  work: [['7@first', 'along: 10+9+6+3 = ', '7@28', '{r|28}'], ['10@But', 'cut 4 first: a 4 and a 6'], ['13@10', '10+4+6+3 = ', '13@23', '{g|23}'], ['14@other', 'other starts: ', '14@24', '{r|24} at best']],
  answer: ['15@23', 'cheapest is 23: cut 4 first'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think', 4: 'm:think+chin', 6: 's:smug+rest, m&l:neutral', 7: 'l:sus+chin, s:smile', 8: 's:worry+scratch', 9: 'l:happy+rest, s:think', 11: 's:happy', 12: 'l:happy, s:think', 13: 's:happy+count', 14: 'l:smug', 15: 'm:happy, l:happy, s:happy', 16: 's:smug+show, m&l:sus', 17: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#24324a'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const seg = c => G(C(1, 1, 1, c, 0, -.5, 0, 24)), EDGE = [0, 1, 4, 7, 8, 10], pc = N(5, () => [seg('#aab6c8'), seg('#ffc64d')]); pc.forEach(p => s.add(...p));
    const teeth = N(28, i => { const a = i / 28 * TAU, r = i % 2 ? .78 : 1; return [cos(a) * r, sin(a) * r]; }), saw = G(poly(teeth, .16, '#e4e9f4'), C(.3, .3, .24, '#ff6b4a', 0, 0, 0, 18).rx(PI / 2).at(0, 0, -.12)); s.add(saw);
    const long = G(C(.09, .09, 2.9, '#aab6c8', 0, -1.45, 0, 24).rz(0), C(.095, .095, .05, '#e4e9f4', 0, 1.42, 0, 24), C(.095, .095, .05, '#e4e9f4', 0, -1.47, 0, 24)); s.add(long);
    // when each mark is cut and when the bar goes back together
    const CUT = [[w(7, '10'), w(9), w(12, '4#2'), w(14)], [w(7, '9'), w(9), w(10, '4'), w(14)], [w(7, '6'), w(9), w(12, '7'), w(14)], [w(7, '3'), w(9), w(12, '3#2'), w(14)]];
    s.cutT = CUT; const open = (i, t) => track(t, [[0, 0], [CUT[i][0], 1], [CUT[i][1], 0], [CUT[i][2], 1], [CUT[i][3], 0]]);
    s.gapX = (p, t) => { const o = N(4, i => open(i, t)); return 26 * (o.slice(0, p).reduce((a, b) => a + b, 0) - o.reduce((a, b) => a + b, 0) / 2); };
    // which piece is lit: [from, to, start, end]
    s.lit = [[0, 10, w(3, 'piece'), w(4)], [0, 10, w(7, 'first'), w(7, '10') + .5], [1, 10, w(7, 'Then'), w(7, '9') + .6], [4, 10, w(7, '6') - .35, w(7, '6') + .45], [7, 10, w(7, '3') - .3, w(7, '3') + .45],
      [0, 10, w(9, 'keep'), w(9, 'long')], [1, 10, w(9, 'long'), w(9, 'You#2') - .5], [4, 10, w(9, 'You#2') - .5, w(9, 'long#2')], [7, 10, w(9, 'long#2'), w(10)],
      [0, 4, w(10, '4#2'), w(10, '6')], [4, 10, w(10, '6'), w(11)], [0, 4, w(11, 'both'), w(11, 'short') + .5], [4, 10, w(11, 'both'), w(11, 'short') + .5],
      [0, 4, w(12, '4'), w(12, '4#2') + .5], [4, 10, w(12, '6'), w(12, '7') + .5], [7, 10, w(12, '3'), w(12, '3#2') + .5]];
    // the saw: [from when, until when, mark]
    const SAW = [[w(3, 'cut'), w(4) - .1, 4], [w(6, 'one'), w(7, 'first') - .1, 1], ...[0, 1, 2, 3].map(i => [CUT[i][0] - .28, CUT[i][0] + .3, MARK[i]]), [CUT[1][2] - .3, CUT[1][2] + .35, 4], [CUT[0][2] - .3, CUT[0][2] + .3, 1], [CUT[2][2] - .3, CUT[2][2] + .3, 7], [CUT[3][2] - .3, CUT[3][2] + .3, 8]];
    s.sfx.push(...CUT.flatMap(c => [{ n: 'click', t: c[0], g: .6 }, { n: 'click', t: c[2], g: .6 }]), { n: 'wrong', t: w(7, '28') + .2, g: .3 });
    return t => {
      s.now_ = t; const Z = frame(s, t), y = barY(s), R_ = barR(s);
      pc.forEach(([grey, gold], p) => { const a = EDGE[p], b = EDGE[p + 1], on = s.lit.some(([f, to, t0, t1]) => t >= t0 && t < t1 && a >= f && b <= to), o = on ? gold : grey, in_ = eo((t - 1.9) / .7); grey.visible = !on && t > 1.6; gold.visible = on && t > 1.6;
        o.position.set(Z.X((bx(a) + bx(b)) / 2 + s.gapX(p, t) - 700 * (1 - in_)), Z.Y(y), .1); o.rotation.set(0, .0, PI / 2); o.scale.set(U(R_), U((b - a) * CM - 3), U(R_)); });
      let q = null; for (const v of SAW) if (t >= v[0] - .2 && t < v[1] + .2) q = v; saw.visible = !!q; if (q) { const down = cl((t - q[0]) / .28) * (1 - cl((t - q[1] + .2) / .2)), hover = q[2] === 4 && t < w(5) || t < w(7, 'first') && q[2] === 1; const from = s.pin(t) < .5 ? -1 : 1; saw.position.set(Z.X(bx(q[2])), Z.Y(y + from * (R_ + 100 - (hover ? 0 : 78 * eio(down)))), .7); saw.scale.setScalar(U(38) * cl((t - q[0] + .2) / .2) * (1 - cl((t - q[1]) / .2))); saw.rotation.set(.15, -.2, -t * 9); }
      long.visible = t >= joking(s); if (long.visible) { front(long, Z.L, .5, .76, 1.2, 7); long.rotation.set(.1, 0, PI / 2 - .12 + .03 * sin(t * 2)); long.scale.multiplyScalar(lerp(.3, 1.45, back(cl((t - joking(s) - .1) / .5)))); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), y = barY(s), R_ = barR(s), tall = 1 - s.pin(t);
    const tag = (str, x, yy, c = 'w', o = {}) => k.tag(str, W(x, yy), c, { z: 40, ...o });
    const vis = cl((t - 2.3) / .3);
    // a measured length in window pixels
    const span2 = (x0, x1, yy, str, q, z) => { const xe = lerp(x0, x1, eo(q)); k.seg(...W(x0, yy), ...W(xe, yy), 'g', 8); for (const x of [x0, xe]) k.seg(...W(x, yy - 16), ...W(x, yy + 16), 'g', 8); tag(str, (x0 + x1) / 2, yy, 'g', { k: cl((q - .4) / .6), z }); };
    if (vis > 0) {
      // the four places
      MARK.forEach((m, i) => { const q = past('2@4') ? cl((t - w(2, '4') - i * .1) / .25) : 0; if (q <= 0) return; const named = w(2, String(m) + (m === 4 ? '#2' : '')), hi = t > named && t < named + .6, p = EDGE_(m), x = bx(m) + (s.gapX(p - 1, t) + s.gapX(p, t)) / 2; const [X0, Y0_] = W(x, y - R_ - 6), [, Y1] = W(x, y + R_ + 6); k.seg(X0, Y0_, X0, Y1, hi ? 'g' : 'w', hi ? 9 : 6, { a: q * (hi ? 1 : .8), dash: [10, 9] }); if (t > named - .05) tag(String(m), x, y - R_ - 46 - 40 * tall, hi ? 'g' : 'w', { k: cl((t - named + .05) / .25), z: hi ? 50 : 42 }); });
      // the centimetres, until the working starts
      if (tall > .01) for (let c = 0; c <= 10; c++) { const q = cl((t - w(2, '10') - c * .04) / .2) * tall; if (q <= 0) continue; k.seg(...W(bx(c), y + R_ + 86), ...W(bx(c), y + R_ + 104), 'w', 4, { a: q * .6 }); tag(String(c), bx(c), y + R_ + 134, 'w', { a: q * .8, z: 28, plain: true }); }
      if (past('2@10') && t < w(3)) span2(bx(0), bx(10), y + R_ + 46, '10 cm', on('2@10', .4), 46);
      if (past('3@length') && t < w(4) - .1) span2(bx(0), bx(10), y + R_ + 46, 'this cut costs 10', on('3@length', .4), 44);
    }
    // Sam's way: along from one end
    if (past('6@one') && t < w(7, 'first')) k.arrow(...W(bx(0), y - 4 + R_ + 52), ...W(bx(10), y - 4 + R_ + 52), 'b', 12, { k: on('6@one', 1.3) });
    // lengths under the pieces
    const under = (a, b, t0, t1, c = 'w') => { if (t < t0 || t > t1) return; const p = EDGE_(a); tag(String(b - a), (bx(a) + bx(b)) / 2 + s.gapX(p, t), y + 76, c, { k: cl((t - t0) / .25), z: 48 }); };
    under(1, 10, w(7, '9'), w(7, '6') - .35, 'g'); under(4, 10, w(7, '6') - .1, w(7, '3') - .3, 'g'); under(7, 10, w(7, '3') - .05, w(7, "That's"), 'g');
    under(0, 4, w(10, '4#2'), w(12, '4#2'), 'n'); under(4, 10, w(10, '6'), w(12, '7'), 'n'); under(7, 10, w(12, '3'), w(12, '3#2') + .5, 'g');
    if (past('9@soon') && t < w(10)) tag('long bit: paid for again and again', 0, y + 80, 'r', { k: on('9@soon', .3), z: 38 });
    // what you pay: a strip as long as the piece, slid down from the bar
    const rowY = i => (-55 + i * 76) * ky;
    const strip = (row, from, len, t0, t1, pulse) => { const a = cl((t - t0) / .15) * (1 - cl((t - t1) / .25)); if (a <= 0) return; const q = eio((t - t0) / .45), x0 = lerp(bx(from), -300, q), yy = lerp(y, rowY(row), q), hi = pulse.some(p => t >= p && t < p + .55), h = hi ? 29 : 24; const dim = t > w(14) && t < w(15) ? 1 - cl((t - w(14)) / .2) : 1;
      box2(k, ...W(x0, yy - h), ...W(x0 + len * CM, yy + h), hi ? '#ffffff' : '#a86f12', hi ? 7 : 4, a * dim, '#ffc64d'); if (q > .9) tag(String(len), x0 + len * CM + 42, yy, 'g', { a: a * dim, z: hi ? 50 : 42 }); };
    strip(0, 0, 10, w(7, '10'), 1e9, [w(9, 'keep'), w(10, '10'), w(13, '10')]); strip(1, 1, 9, w(7, '9'), w(10, 'always'), [w(9, 'long')]); strip(2, 4, 6, w(7, '6'), w(10, 'always'), [w(9, 'You#2') - .5]); strip(3, 7, 3, w(7, '3'), w(10, 'always'), [w(9, 'long#2')]);
    strip(1, 0, 4, w(12, '4#2'), 1e9, [w(13, '4')]); strip(2, 4, 6, w(12, '6#2'), 1e9, [w(13, '6')]); strip(3, 7, 3, w(12, '3#2') + .15, 1e9, [w(13, '3')]);
    if (past('7@28') && t < w(10)) tag('10 + 9 + 6 + 3 = 28', 0, rowY(4) - 8, 'r', { k: on('7@28', .3), z: 56 * (1 + .12 * sin(PI * cl((t - w(8, 'bad')) / .5))) });
    if (past('13@23') && t < w(14)) tag('10 + 4 + 6 + 3 = 23', 0, rowY(4) - 8, 'n', { k: on('13@23', .3), z: 56 });
    // every other first cut
    if (t > w(14) && t < w(15)) [[1, 28, w(14, 'start')], [7, 24, w(14, '24')], [8, 26, w(14, 'ones')]].forEach(([m, v, t0], i) => { if (t < t0) return; tag(`${m} first: at best ${v}`, -30, rowY(i + .4), v === 24 ? 'g' : 'w', { k: cl((t - t0) / .3), z: 48 }); });
    if (t > w(15) && vis > 0) { const q = on('15@middle', .4); const [X0, Y0_] = W(bx(5), y - 110), [, Y1] = W(bx(5), y + 60); if (past('15@near')) { k.seg(X0, Y0_, X0, lerp(Y0_, Y1, on('15@near', .3)), 'b', 7, { dash: [14, 10] }); tag('middle', bx(5) + 30, y + 92, 'b', { k: on('15@near', .3) }); } if (past('15@Cut')) { const [mx, my] = W(bx(4), y); k.pts(N(33, i => [mx + 46 * cos(i / 32 * TAU), my + 46 * sin(i / 32 * TAU)]), 'n', 9, { a: on('15@Cut', .25) }); tag('cut 4 first', bx(4) - 150, y + 92, 'n', { k: on('15@first', .25), z: 46 }); } }
    slide(k, L, '#ffffff', '#0a5c4a');
  },
});
const EDGE_ = m => [0, 1, 4, 7, 8, 10].indexOf(m);
// ------------------------------------------------------------------ 350 · the food stall. Every dish pushes its minutes into two rows of boxes, then the same thing as a graph
const burger = () => G(C(.5, .44, .16, '#d9913f', 0, -.3, 0, 28), C(.53, .53, .13, '#6b3a22', 0, -.14, 0, 28), R(.86, .05, .86, '#ffc64d', 0, -.01, 0, .01).ry(.6), C(.57, .57, .06, '#5cb84a', 0, .03, 0, 14), C(.5, .5, .06, '#e0463c', 0, .09, 0, 28), C(.3, .5, .19, '#e6a34c', 0, .15, 0, 28), C(.04, .3, .08, '#e6a34c', 0, .34, 0, 28), ...[[-.14, .1], [.12, .14], [.02, -.12]].map(([x, z]) => S(.035, '#fff1cc', x, .39, z, 1)));
const wrap = () => G(C(.3, .23, .8, '#e8c58a', 0, -.45, 0, 24), C(.25, .235, .34, '#f4f1e8', 0, -.46, 0, 24).sc(1.06), ...N(9, i => S(.11, ['#5cb84a', '#e0463c', '#a85a32'][i % 3], .17 * cos(i * 2.4) * (i ? 1 : 0), .36 + .03 * (i % 2), .15 * sin(i * 2.4), 1)));
const fries = () => G(R(.8, .7, .4, '#d9362c', 0, -.5, 0, .06), ...N(14, i => R(.08, .65, .08, '#ffd257', -.3 + (i % 7) * .1, -.05 + .09 * ((i * 5) % 3), -.08 + .14 * (i % 2), .01).rz((i % 7 - 3) * -.05)), texq(.6, .3, (g, a, b) => word(g, 'CHIPS', a / 2, b * .55, b * .7, '#ffffff'), 0, -.2, .215, 0, { cut: true, res: 400, glow: 1 }));
const OR = '#ff9a3d', BL = '#5aa2ff', HOLE = '#10182c';
F.QQ350 = lesson({
  skin: SK.call, n: 18, ask: 5, feats: ['Brainteasers', 'Interview questions', 'Mental maths'], mood: 'office', look: LOOK, music: 'funk*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@£5', 'burger', '£5', 'g'], ['2@£4', 'wrap', '£4', 'g'], ['4@20', 'grill', '20 min', 'r'], ['4@16', 'hands', '16 min', 'b']],
  work: [['8@10', 'all burgers: 10 make ', '8@£50', '£50'], ['10@8', 'all wraps: 8 make ', '10@£32', '£32'], ['13@cross', 'lines cross at ', '13@8', '{g|8} and ', '13@4', '{g|4}'], ['14@£40', '£40 + ', '14@£16', '£16']],
  answer: ['16@£56', '8 burgers, 4 wraps: £56'], cast,
  acts: { 1: 'm:smile+rest', 3: 'm:think', 5: 'm:think+chin', 7: 's:smug+rest, m&l:neutral', 8: 'l:sus+chin, s:worry', 9: 's:think', 10: 'l:sus, s:flat', 11: 'l:happy+point', 12: 's:think+scratch', 13: 'l:happy', 14: 's:happy+count', 15: 'l:happy, s:happy', 16: 'm:happy, l:happy, s:happy', 17: 's:think+show, m&l:sus', 18: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#3a2a3e'); const w = (n, q, o = 0) => s.wt(n, q) + o; const bu = burger(), wr = wrap(), chips = fries(); s.add(bu, wr, chips);
    s.sfx.push({ n: 'wrong', t: w(8, '10') + .1, g: .3 }, { n: 'slide', t: w(11), g: .4 });
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s), out = eio((t - w(11) + .1) / .5);
      [[bu, -180, w(2, 'burger'), w(9), w(10, 'worse') + 1], [wr, 180, w(2, 'wrap'), w(7), w(9)]].forEach(([o, x, t0, d0, d1], i) => { const q = back(cl((t - t0 + .1) / .4)); o.visible = t >= t0 - .1 && out < 1; o.position.set(Z.X(x - out * (i ? -600 : 600)), Z.Y((-222 - (i ? 0 : 4)) * ky + 6), .5); o.scale.setScalar(U(i ? 112 : 128) * Math.max(.01, q) * (t > d0 && t < d1 ? .82 : 1)); o.rotation.set(.42, .5 * sin(t * .7 + i), i ? -.25 : 0); o.op = t > d0 && t < d1 ? .35 : 1; });
      chips.visible = t >= joking(s); if (chips.visible) { front(chips, Z.L, .77, .76 - .012 * sin(t * 2.4), 1.3 * back(cl((t - joking(s) - .05) / .35))); chips.rotation.set(.12, -.3, -.08); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s);
    const tag = (str, x, y, c = 'w', o = {}) => k.tag(str, W(x, y * ky), c, { z: 40, ...o });
    const cell = (x, y, wd, h, fill, a = 1, edge = '#56688f') => box2(k, ...W(x + 2, y * ky - h / 2), ...W(x + wd - 2, y * ky + h / 2), edge, 3, a, fill);
    if (t < w(11) + .4) {
      const A = 1 - cl((t - w(11) + .1) / .3);
      // each dish: its price and the minutes it needs
      [[-180, 'burger £5', 2, 1, w(2, '£5'), w(3, '2'), w(3, '1'), w(9), w(10, 'worse') + 1], [180, 'wrap £4', 1, 2, w(2, '£4'), w(3, 'other'), w(3, 'other') + .3, w(7), w(9)]].forEach(([x, name, gr, ha, tp, tg, th_, d0, d1]) => { const a = A * (t > d0 && t < d1 ? .3 : 1); if (t > tp) tag(name, x, -132, 'w', { k: cl((t - tp) / .25), a, z: 46 });
        const all = gr + ha, x0 = x - all * 22; if (t > tg) for (let i = 0; i < gr; i++) cell(x0 + i * 44, -70, 44, 44, OR, a * cl((t - tg - i * .12) / .2), '#ffffff'); if (t > th_) for (let i = 0; i < ha; i++) cell(x0 + (gr + i) * 44, -70, 44, 44, BL, a * cl((t - th_ - i * .12) / .2), '#ffffff');
        if (t > tg) tag(`grill ${gr} min`, x - 88, -16, 'g', { z: 30, a: a * cl((t - tg) / .2) }); if (t > th_) tag(`hands ${ha} min`, x + 88, -16, 'b', { z: 30, a: a * cl((t - th_) / .2) }); });
      // the two clocks
      const meter = (y, total, t0, fill, n, label, c) => { const a = A * cl((t - t0) / .3); if (a <= 0) return; tag(label, -320, y - 52, c, { al: 'left', a, z: 40 }); for (let i = 0; i < total; i++) { const f = cl(n - i); cell(-320 + i * 32, y, 32, 52, HOLE, a); if (f > 0) cell(-320 + i * 32, y, 32 * f + 4 * (1 - f), 52, fill, a, '#ffffff'); } };
      // burgers go in until the grill is full, then they're cleared and the wraps go in
      const nb = 10 * cl((t - w(8, 'grill')) / Math.max(.6, w(8, '10') - w(8, 'grill'))) * (1 - eio((t - w(9)) / .4)), nw = 8 * cl((t - w(10)) / Math.max(.6, w(10, '8') - w(10) + .25));
      meter(105, 20, w(4, '20'), OR, 2 * nb + nw, 'grill: 20 minutes', 'g'); meter(222, 16, w(4, '16'), BL, nb + 2 * nw, 'hands: 16 minutes', 'b');
      if (past('8@10') && t < w(9)) tag('full!', 270, 53, 'r', { k: on('8@10', .25) });
      if (past('8@6') && t < w(9)) { for (let i = 10; i < 16; i++) box2(k, ...W(-320 + i * 32 + 2, 222 * ky - 30), ...W(-320 + i * 32 + 30, 222 * ky + 30), 'r', 5, on('8@6', .2)); tag('6 unused', 260, 222, 'r', { k: on('8@6', .25), z: 38 }); }
      if (past('8@£50') && t < w(9)) tag('10 burgers = £50', 0, 300, 'w', { k: on('8@£50', .3), z: 48 });
      if (past('10@8') && t < w(11)) tag(past('10@worse') ? '£32: less than £50' : past('10@£32') ? '8 wraps = £32' : '8 wraps', 0, 300, past('10@worse') ? 'r' : 'w', { k: on('10@8', .3), z: 48, a: A });
      if (past('10@8') && t < w(11)) tag('full!', 270, 170, 'r', { k: on('10@8', .25), a: A });
    }
    // the same two limits as a graph: burgers across, wraps up
    if (t > w(11)) {
      const P = (b, wr) => W(-290 + 36 * b, (130 - 20 * wr) * ky), A = cl((t - w(11)) / .4);
      const region = () => k.pts([P(0, 0), P(0, 8), P(8, 4), P(10, 0)], 'n', 0, { close: 1, fill: 'rgba(79,224,140,.34)', a: on('11@underneath', .4), casing: null });
      region();
      k.seg(...P(0, 0), ...P(16.6, 0), 'w', 6, { a: A }); k.seg(...P(0, 0), ...P(0, 20.6), 'w', 6, { a: A });
      tag('wraps', -285, -312, 'w', { a: A, al: 'left', z: 36 }); tag('burgers', 320, 168, 'w', { a: A, z: 36 });
      const dimG = past('11@this#2') && !past("11@You've") ? .35 : 1;
      if (past('11@grill')) { const [x0, y0] = P(0, 20), [x1, y1] = P(10, 0), q = on('11@grill', .5); k.seg(x0, y0, lerp(x0, x1, q), lerp(y0, y1, q), OR, 11, { a: dimG }); tag('grill', -112, -186, 'g', { k: q, a: dimG }); tag('20', -336, -270, 'g', { k: q, a: dimG, z: 34 }); tag('10', 70, 170, 'g', { k: q, a: dimG, z: 34 }); }
      if (past("11@line's#2")) { const [x0, y0] = P(0, 8), [x1, y1] = P(16, 0), q = on("11@line's#2", .5); k.seg(x0, y0, lerp(x0, x1, q), lerp(y0, y1, q), BL, 11, {}); tag('hands', 200, 40, 'b', { k: q }); tag('8', -336, -30, 'b', { k: q, z: 34 }); tag('16', 286, 112, 'b', { k: q, z: 34 }); }
      const dot = (p, r, c, a) => { if (a <= 0) return; k.pts(N(25, i => [p[0] + r * cos(i / 24 * TAU), p[1] + r * sin(i / 24 * TAU)]), c, 8, { a }); };
      if (past('12') && !past('13@corner')) { const u = cl((t - w(12)) / Math.max(1, w(13, 'corner') - w(12))), Q_ = [[2, 2], [7, 1], [3, 5], [8, 4]], i = Math.min(2, Math.floor(u * 3)), f = u * 3 - i; const p = P(lerp(Q_[i][0], Q_[i + 1][0], f), lerp(Q_[i][1], Q_[i + 1][1], f)); dot(p, 20, 'w', 1); tag('£?', -290 + 36 * lerp(Q_[i][0], Q_[i + 1][0], f) + 62, 130 - 20 * lerp(Q_[i][1], Q_[i + 1][1], f) - 34, 'w'); }
      if (past('13@corner') && !past('13@cross')) [[0, 0], [0, 8], [8, 4], [10, 0]].forEach(([b, wr], i) => dot(P(b, wr), 22, 'w', cl((t - w(13, 'corner') - i * .1) / .2)));
      if (past('13@cross')) { dot(P(8, 4), 24 + 14 * Math.max(0, 1 - on('13@cross', .5)), 'w', 1);
        if (past('13@8')) { k.seg(...P(8, 4), ...P(8, 0), 'w', 6, { dash: [12, 9], a: on('13@8', .25) }); tag('8', -2, 168, 'n', { k: on('13@8', .25), z: 48 }); tag(past('13@4') ? '8 burgers, 4 wraps' : '8 burgers', 150, -96, 'n', { k: on('13@8', .25), a: 1 - cl((t - w(14) + .1) / .15), z: 46 }); }
        if (past('13@4')) { k.seg(...P(8, 4), ...P(0, 4), 'w', 6, { dash: [12, 9], a: on('13@4', .25) }); tag('4', -336, 50, 'n', { k: on('13@4', .25), z: 48 }); } }
      if (past('14@£40')) tag('8 burgers: £40', 170, -130, 'w', { k: on('14@£40', .3), z: 44 });
      if (past('14@£16')) tag('4 wraps: £16', 170, -62, 'w', { k: on('14@£16', .3), z: 44 });
      if (past('16@£56')) tag('total £56', 170, -200, 'n', { k: on('16@£56', .3), z: 56 });
      // both clocks, used to the last minute
      if (t > w(15)) [[228, 20, OR, 16, 'grill', 'g'], [295, 16, BL, 8, 'hands', 'b']].forEach(([y, total, c, nb, label, col], j) => { const a = cl((t - w(15)) / .25); tag(label, -290, y, col, { a, z: 34 }); const n = total * cl((t - w(15, 'uses')) / Math.max(.5, w(15, 'both') - w(15, 'uses'))); for (let i = 0; i < total; i++) { cell(-220 + i * 28, y, 28, 44, HOLE, a); if (i < n) cell(-220 + i * 28, y, 28, 44, c, a, '#ffffff'); } });
    }
    slide(k, L, '#ffffff', '#9b1b30');
  },
});
// ------------------------------------------------------------------ 84 · the ring road. Eight coloured stretches and one little car
const FU = [5, -3, 5, -8, 2, 6, -4, 3], sg = v => v < 0 ? `−${-v}` : `+${v}`, RR = 222;
const roadmap = () => G(...[-1, 0, 1].map(i => R(.56, .95, .05, i ? '#efe6c8' : '#e2d6ae', i * .55, -.47, 0, .02).ry(i ? 0 : .28)), texq(1.6, .85, (g, a, b) => { g.strokeStyle = '#d9362c'; g.lineWidth = b * .05; g.beginPath(); g.arc(a * .5, b * .5, b * .34, 0, TAU); g.stroke(); g.strokeStyle = '#3d8a57'; g.beginPath(); g.moveTo(0, b * .2); g.bezierCurveTo(a * .3, b * .9, a * .6, 0, a, b * .7); g.stroke(); word(g, '?', a * .5, b * .52, b * .42, '#1b2440'); }, 0, 0, .19, 0, { cut: true, res: 420, glow: 1 }));
F.QQ84 = lesson({
  skin: SK.call, n: 17, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'office', look: LOOK, music: 'spy*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@8', 'stretches', '8', 'g'], ['3@anywhere', 'start, stop', 'anywhere', 'b'], ['3@once', 'at most', '1 lap', 'r']],
  work: [['6@2', 'start here: 2 + 6 = ', '6@8', '{g|8}'], ['12@adds', 'whole ring = ', '12@6', '{g|6}'], ['12@worst', 'worst bit = ', '12@minus', '{r|−8}'], ['14@take', '6 − (−8) = ', '14@14', '{g|14}']],
  answer: ['15@14', 'the most is 14 litres'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think', 4: 'm:think+chin', 6: 's:smug+point, m&l:neutral', 7: 'l:sus+chin, s:shock', 8: 's:worry+headhold', 9: 'l:happy+rest', 10: 's:sus+shrug', 11: 'l:happy', 12: 's:think', 13: 'l:smug', 14: 's:happy+count', 15: 'm:happy, l:happy, s:happy', 16: 's:worry+show, m&l:smile', 17: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#1f3b33'); const w = (n, q, o = 0) => s.wt(n, q) + o; const mp = roadmap(); s.add(mp);
    // how far round the car is, counted in stretches from the top
    const K_ = [[0, 1], [w(3, 'start'), w(3, 'anywhere'), 1], [w(3, 'stop'), w(3, 'anywhere#2') + .4, 3], [w(6), w(6, 'here'), 4], [w(6, '2') - .1, w(6, '2') + .5, 5], [w(6, '6') - .1, w(6, '6') + .6, 6], [w(7, 'go'), w(7, 'end') + .2, 8], [w(7, 'carry'), w(7, 'start') + .5, 9.5], [w(12, 'worst'), w(13) - .1, 12], [w(13, 'go'), w(13, 'back') + .3, 19]];
    s.carS = t => { let v = K_[0][1]; for (const [a, b, to] of K_.slice(1)) if (t > a) v = lerp(v, to, eio((t - a) / Math.max(.2, b - a))); return v; };
    s.sfx.push(...[[6, 'here'], [7, 'go'], [13, 'go']].map(([n, q]) => ({ n: 'engine', t: w(n, q), g: .25 })));
    return t => {
      s.now_ = t; const Z = frame(s, t);
      mp.visible = t >= joking(s); if (mp.visible) { front(mp, Z.L, .5, .77 - .012 * sin(t * 2), 1.05 * back(cl((t - joking(s) - .05) / .35))); mp.rotation.set(-.12, 0, .09 + .05 * sin(t * 1.6)); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s);
    const at_ = (u, r = RR) => { const a = (u * 45 - 90) * PI / 180; return W(r * cos(a), r * sin(a) * ky); };
    const arc = (a, b, c, wd, al = 1, dash) => { if (al <= 0 || b <= a) return; const n = Math.ceil((b - a) * 10); k.pts(N(n + 1, i => at_(a + (b - a) * i / n)), c, wd, { a: al, dash, casing: null }); };
    const tag = (str, x, y, c = 'w', o = {}) => k.tag(str, W(x, y * ky), c, { z: 42, ...o });
    const road = cl((t - w(2, 'ring') + .2) / .5);
    if (road > 0) {
      arc(0, 8 * eio(road), '#586278', 66);
      // which stretches are bright right now
      const has = (i, a, n) => ((i - a + 8) % 8) < n;
      let lit = () => true;
      const L_ = (t0, f) => { if (t >= t0) lit = f; };
      L_(w(2, 'pick'), i => FU[i] > 0); L_(w(2, 'lose'), i => FU[i] < 0); L_(w(3), () => true);
      L_(w(6, '2') - .1, i => i === 4); L_(w(6, '6') - .1, i => i === 4 || i === 5); L_(w(7, 'go'), i => i >= 4 && i - 4 < s.carS(t) - 4); L_(w(7, 'carry'), i => has(i, 4, Math.ceil(s.carS(t) - 4.05)));
      const tries = [[0, 3], [2, 5], [5, 4], [1, 3]]; tries.forEach(([a, n], j) => L_(w(8) + j * .42, i => has(i, a, n)));
      L_(w(9), () => true); L_(w(9, 'best'), () => true); L_(w(9, 'worst'), i => i === 3); L_(w(11), i => i === 4 || i === 5); L_(w(11, 'So'), () => true); L_(w(11, 'leave'), i => i !== 3);
      L_(w(12), () => true); L_(w(12, 'worst'), i => i === 3); L_(w(13), i => i !== 3); L_(w(13, 'go'), i => has(i, 4, Math.min(7, Math.ceil(s.carS(t) - 12.05))));
      FU.forEach((v, i) => { const q = cl((t - w(2, '8') - i * .09) / .25); if (q <= 0) return; const on_ = lit(i); arc(i + .035, i + .965, v > 0 ? '#3fcf7c' : '#ff5a60', 46, q * (on_ ? 1 : .2)); const [x, y] = at_(i + .5, 298); k.tag(sg(v), [x, y], v > 0 ? 'n' : 'r', { k: q, a: on_ ? 1 : .35, z: 44 }); });
      // start and stop, wherever you like
      if (past('3@start') && t < w(4)) { const [x, y] = at_(1, RR - 70); k.tag('start', [x - 6, y + 8], 'b', { k: on('3@start', .25), z: 38 }); if (past('3@stop')) { const [a, b] = at_(3, RR - 72); k.tag('stop', [a, b], 'b', { k: on('3@stop', .25), z: 38 }); } }
      if (past('3@can\'t') && t < w(4)) { const q = on("3@can't", .9); k.pts(N(60, i => at_(3 + 8 * q * i / 59, 140)), 'w', 8, { casing: null }); if (q > .02) { const p = at_(3 + 8 * q, 140), p0 = at_(3 + 8 * q - .25, 140); k.arrow(p0[0], p0[1], p[0], p[1], 'w', 8); } tag('one lap, no more', 0, 0, 'r', { k: on('3@once', .25), z: 36 }); }
      // where the ring "ends"
      if (past('7@past') && t < w(9)) { const [x, y] = at_(0, RR - 36), [x2, y2] = at_(0, RR + 40); k.seg(x, y, x2, y2, 'w', 9); tag('end | start', 0, -150, 'w', { k: on('7@past', .25), z: 38 }); }
    }
    if (past('6@2') && t < w(7)) tag(past('6@is') ? '2 + 6 = 8' : past('6@6') ? '2 + 6' : '2', 0, 0, 'n', { z: 62, k: on('6@2', .25) });
    if (past('8@ways') && t < w(9)) tag('so many runs', 0, 40, 'w', { k: on('8@ways', .25) });
    if (past('9@best') && t < w(9, 'worst')) tag('best bit?', 0, 0, 'w', { k: on('9@best', .2), z: 52 });
    if (past('9@worst') && t < w(11)) tag('worst bit', 0, 0, 'r', { k: on('9@worst', .25), z: 56 });
    if (past("11@don't") && t < w(11, 'So')) { arc(6, 12, '#ffffff', 10, on("11@don't", .25), [16, 14]); tag('not driven:', 0, -30, 'w', { k: on("11@don't", .25) }); tag('one stretch too', 0, 34, 'w', { k: on('11@one', .25) }); }
    if (past('11@leave') && t < w(12)) { arc(3.04, 3.96, '#ffffff', 10, 1, [16, 14]); tag('leave out worst', 0, -30, 'r', { k: on('11@leave', .25), z: 40 }); tag('drive the best', 0, 34, 'n', { k: on('11@driven', .25), z: 40 }); }
    if (past('12@6') && t < w(13)) tag('whole ring: 6', 0, -34, 'w', { k: on('12@6', .25), z: 46 });
    if (past('12@minus') && t < w(13)) tag('worst bit: −8', 0, 38, 'r', { k: on('12@minus', .25), z: 46 });
    // the car, seen from above, on its way round
    const cq = cl((t - w(2, 'road') - .2) / .3); if (cq > 0) { const v = s.carS(t), a = (v * 45 - 90) * PI / 180, [cx, cy] = at_(v), h = Math.atan2(cos(a) * ky, -sin(a)), sc = 1.15 * back(cq);
      const part = (x0, y0, x1, y1, fill, edge = '#14161f') => k.pts([[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [cx + sc * (x * cos(h) - y * sin(h)), cy + sc * (x * sin(h) + y * cos(h))]), edge, 4, { close: 1, fill, casing: null });
      for (const x of [-30, 16]) for (const y of [-33, 21]) part(x, y, x + 20, y + 12, '#14161f'); part(-40, -25, 40, 25, '#ffd23f'); part(-20, -18, 12, 18, '#ffffff'); part(12, -17, 22, 17, '#3d6fd6'); part(34, -19, 40, -9, '#fff6c2'); part(34, 9, 40, 19, '#fff6c2'); }
    // the fuel as the car drives it
    if (past('13@go') && road > 0) { const done = Math.max(0, Math.floor(s.carS(t) - 12 + .06)), f = N(Math.min(7, done), i => FU[(4 + i) % 8]).reduce((a, b) => a + b, 0); tag(`fuel: ${f}`, 0, -28, 'g', { z: 68 }); }
    if (past('14@6') && road > 0) tag(past('14@14') ? '6 − (−8) = 14' : past('14@minus') ? '6 − (−8)' : '6', 0, 56, 'n', { k: on('14@6', .25), z: 46 });
    slide(k, L, '#ffffff', '#00694e');
  },
});
// ------------------------------------------------------------------ 263 · three coins and six rates. The banknote goes round one way, then the other
const CUR = ['£', '$', '€'], CP = [[0, -205], [268, 190], [-268, 190]];
// arrows: [from, to, rate]. The first three go one way round (outside), the last three the other (inside)
const AR = [[0, 1, '1.24'], [1, 2, '0.90'], [2, 0, '0.86'], [0, 2, '1.15'], [2, 1, '1.10'], [1, 0, '0.80']];
const coin = (ch, c, rim) => G(disc3(c, rim), texq(1.3, 1.3, (g, a, b) => word(g, ch, a / 2, b * .55, b * .82, '#ffffff'), 0, 0, .16, 0, { cut: true, res: 300, glow: 1 }));
const note = () => G(R(1, .56, .1, '#7ddf9b', 0, -.28, 0, .03), R(.84, .4, .04, '#4fbf76', 0, -.2, .05, .02), C(.14, .14, .03, '#e9fff0', 0, 0, 0, 20).rx(PI / 2).at(0, 0, .065));
const ticket = () => G(R(1.05, .8, .06, '#ffd23f', 0, -.4, 0, .04), texq(.98, .74, (g, a, b) => { word(g, 'PARKING', a / 2, b * .25, b * .2, '#1b2440'); word(g, '£3.50', a / 2, b * .66, b * .38, '#1b2440'); }, 0, 0, .045, 0, { res: 460, glow: 1 }));
F.QQ263 = lesson({
  skin: SK.call, n: 17, ask: 3, feats: ['Make a market', 'Mental maths', 'Interview questions'], mood: 'office', look: LOOK, music: 'lofi*.6', cy: [960, 960, 960], y0: 968,
  facts: [['2@£100', 'start with', '£100', 'g'], ['2@fee', 'fee', 'none', 'b']],
  work: [['7@dollars', '£100 → $124', '8@euros', ' → €112', '8@£96', ' → {r|£96}'], ['10@Pounds', '£100 → €115', '11@$126.50', ' → $126.50', '12@£101.20', ' → {g|£101.20}'], ['14@multiply', '1.15 × 1.10 × 0.80 = ', '14@1', '{g|1.012}']],
  answer: ['15@yes', 'yes: £ → € → $ → £'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think', 3: 'm:think+chin', 5: 's:worry+shrug, m&l:neutral', 6: 'l:happy+point', 7: 's:think', 8: 'l:sus+chin', 9: 's:sad', 10: 'l:happy+rest', 11: 's:think+count', 12: 'l:happy, s:happy', 13: 's:think+chin', 14: 'l:happy+point', 15: 'm:happy, l:happy, s:happy', 16: 's:flat+show, m&l:sus', 17: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#232c52'); const w = (n, q, o = 0) => s.wt(n, q) + o; const coins = [coin('£', '#c9a227', '#8a6d12'), coin('$', '#3da866', '#226b3f'), coin('€', '#4a6fd8', '#2a458f')], cash = note(), tk = ticket(); s.add(...coins, cash, tk);
    s.lane = (f, to, u, ky, off = 30) => { const i = AR.findIndex(q => q[0] === f && q[1] === to), a = CP[f], b = CP[to], x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) * ky; let nx = -(b[1] - a[1]) * ky, ny = b[0] - a[0]; const l = Math.hypot(nx, ny); nx /= l; ny /= l; const out = (nx * ((a[0] + b[0]) / 2) + ny * ((a[1] + b[1]) / 2 - 36) * ky) > 0 ? 1 : -1, side = i < 3 ? 1 : -1; return [x + nx * out * side * off, y + ny * out * side * off]; };
    // the banknote's trips: [sets off, arrives, from, to]
    const trip = (a, b, f, to) => [a, Math.max(a + .5, b), f, to];
    const GO = s.GO = [trip(w(5, 'go'), w(5, 'there') + .25, 0, 1), trip(w(5, 'back') - .1, w(5, 'lose'), 1, 0),
      trip(w(7, 'pounds'), w(7, '$124'), 0, 1), trip(w(8, 'dollars'), w(8, '€112'), 1, 2), trip(w(8, 'back'), w(8, '£96'), 2, 0),
      trip(w(10, 'Pounds'), w(10, '€115'), 0, 2), trip(w(11, 'into'), w(11, '$126.50'), 2, 1), trip(w(12, 'back'), w(12, '£101.20'), 1, 0)];
    s.sfx.push(...GO.map(q => ({ n: 'whoosh', t: q[0], g: .25 })), ...GO.map(q => ({ n: 'coin', t: q[1], g: .3 })));
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s);
      coins.forEach((o, i) => { const t0 = w(2, ['pounds', 'dollars', 'euros'][i]), q = back(cl((t - (i ? Math.min(t0, w(2, 'swap')) : 2.0) + .1) / .4)), said = [[w(15, 'Pounds'), 0], [w(15, 'euros'), 2], [w(15, 'dollars'), 1], [w(15, 'pounds#2'), 0], [w(2, 'pounds'), 0], [w(2, 'euros'), 2], [w(2, 'dollars'), 1]].some(([a, c]) => c === i && t >= a && t < a + .45); o.visible = q > 0; o.position.set(Z.X(CP[i][0]), Z.Y(CP[i][1] * ky), .1); o.scale.setScalar(U(66) * Math.max(.01, q) * (said ? 1.18 : 1)); o.rotation.set(.12, .28 * sin(t * .8 + i * 2), 0); });
      const gi = GO.findIndex((q, i) => t >= q[0] && t < Math.max(q[1] + .25, i + 1 < GO.length && GO[i + 1][0] - q[1] < 1.2 ? GO[i + 1][0] : q[1] + .25)); cash.visible = gi >= 0;
      if (gi >= 0) { const [a, b, f, to] = GO[gi], q = eio((t - a) / (b - a)), p = s.lane(f, to, lerp(.2, .8, q), ky); cash.position.set(Z.X(p[0]), Z.Y(p[1]), .5); cash.scale.setScalar(U(70)); cash.rotation.set(.15, .25 * sin(t * 3), .08 * sin(t * 5)); }
      tk.visible = t >= joking(s); if (tk.visible) { front(tk, Z.L, .76, .77 - .012 * sin(t * 2.4), 1.2 * back(cl((t - joking(s) - .05) / .35))); tk.rotation.set(.08, -.22, -.1); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s);
    const tag = (str, x, y, c = 'w', o = {}) => k.tag(str, W(x, y * ky), c, { z: 42, ...o });
    // which arrows are bright
    let lit = AR.map(() => 1); const set = (t0, a) => { if (t >= t0) lit = AR.map((q, i) => a.includes(i) ? 1 : .16); };
    set(w(5, 'go'), [0]); set(w(5, 'back'), [5]); set(w(6, 'round'), [0, 1, 2]); set(w(7), [0]); set(w(8, 'dollars'), [1]); set(w(8, 'back'), [2]); set(w(9), [0, 1, 2]); set(w(10, 'go'), [3, 4, 5]); set(w(10, 'Pounds'), [3]); set(w(11), [4]); set(w(12), [5]); set(w(13), [0, 1, 2]); set(w(13, 'way'), [3, 4, 5]); set(w(14), [3, 4, 5]);
    const A = cl((t - w(2, 'swap') + .1) / .4);
    if (A > 0) AR.forEach(([f, to, r], i) => { const a = lit[i] * A, p0 = s.lane(f, to, .2, ky), p1 = s.lane(f, to, .8, ky), c = i < 3 ? '#8fa8ff' : '#ffc64d'; k.arrow(...W(...p0), ...W(...p1), c, 9, { a }); });
    if (A > 0) AR.forEach(([f, to, r], i) => { const bottom = f + to === 3, m = s.lane(f, to, .5, ky, i < 3 ? (bottom ? 84 : 92) : (bottom ? 76 : 66)); const hide = past('14') && i < 3 ? 1 - cl((t - w(14)) / .2) : 1; const n = [3, 4, 5].indexOf(i), hi = past('14@multiply') && !past('14@If') && n >= 0 && t >= w(14, 'all') + n * .28; k.tag(`×${r}`, W(...m), hi ? 'n' : i < 3 ? 'b' : 'g', { z: hi ? 48 : 40, a: lit[i] * A * hide }); });
    // what you're holding, beside the coin you've reached
    const hold = (str, x, y, t0, t1, c = 'w') => { if (t < t0 || t > t1) return; tag(str, x, y, c, { k: cl((t - t0) / .25), z: 48 }); };
    const top = [172, -232], usd = [268, 295], eur = [-268, 295];
    hold('£100', ...top, w(2, '£100'), w(5, 'lose'), 'g'); hold('£99.20', ...top, w(5, 'lose'), w(6), 'r'); hold('£100', ...top, w(6), w(8, '£96'), 'g');
    hold('$124', ...usd, w(7, '$124'), w(10), 'w'); hold('€112', ...eur, w(8, '€112'), w(10), 'w'); hold('£96', ...top, w(8, '£96'), w(10), 'r');
    hold('£100', ...top, w(10), w(12, '£101.20'), 'g'); hold('€115', ...eur, w(10, '€115'), w(14), 'w'); hold('$126.50', ...usd, w(11, '$126.50'), w(14), 'w'); hold('£101.20', 196, -232, w(12, '£101.20'), w(16), 'n');
    if (past('2@fee') && t < w(3)) tag('no fee', 0, -30, 'n', { k: on('2@fee', .25), z: 36 });
    if (past('3@more') && t < w(5)) tag('more?', -172, -232, 'n', { k: on('3@more', .25), z: 46 });
    if (past('5@lose') && t < w(6)) tag('lost a bit', -188, -232, 'r', { k: on('5@lose', .25) });
    if (past('6@round') && t < w(7)) tag('all 3', 0, -30, 'n', { k: on('6@all', .25), z: 40 });
    if (past('9@£4') && t < w(10)) tag('−£4', -172, -232, 'r', { k: on('9@£4', .25), z: 52 });
    if (past('12@£101.20') && t < w(13)) tag('+£1.20', -180, -232, 'n', { k: on('12@£101.20', .3), z: 46 });
    if (past('13') && t < w(14)) tag(past('13@way') ? 'this way: +£1.20' : 'that way: −£4', -212, -232, past('13@way') ? 'n' : 'r', { k: cl((t - w(13)) / .25), z: 36 });
    if (past('14@multiply') && t < w(16)) tag(past('14@1') ? '1.15 × 1.10 × 0.80 = 1.012' : '1.15 × 1.10 × 0.80', 0, 298, past('14@1') ? 'n' : 'w', { k: on('14@multiply', .3), z: 46 });
    slide(k, L, '#ffffff', '#b3121f');
  },
});
export default F;
