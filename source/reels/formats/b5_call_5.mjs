// Video call: QQ310 trips to the van, QQ115 packing for a flight, QQ445 three pounds to start. Header as in b2_call_a.mjs; Sam makes every joke here. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, THREE, rr } from '../../core/base2.mjs'; import { lesson, view, hs } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { board } from '../../core/flat.mjs';
const LOOK = { sun: [-.3, .7, 1], key: [1.08, 1.05, 1.02], sky: [.54, .56, .64], ground: [.38, .36, .38], bgt: [.06, .08, .14], bgb: [.06, .08, .14], bloom: .12, vig: 0, ao: .4, aor: .25, sat: 1.08 }; const F = {}; const WHO = { m: ['Maya', '#ff8fb1'], s: ['Sam', '#6fd3ff'], l: ['Liz', '#8ff0a4'] };
// the camera never moves, so a point on the screen is a point in the scene. PU pixels = 1 unit at z = 0
const DZ = 20, PU = 960 / Math.tan(17 * PI / 180) / DZ, wp = (x, y, z = 0) => { const k = (DZ - z) / DZ; return [(x - 540) / PU * k, (960 - y) / PU * k, z]; };
const cast = { m: ['s5 h:long/black t:hoodie/purple/white l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], s: ['s2 h:crop/brown t:tee/teal l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], l: ['s7 h:bun/black t:tee/orange l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }] };
const TWD = 196, THT = 158;   // one person's window
const layout = (s, t, y0) => { const q = eio((t - s.M.q) / .8), p = s.pin(t), top = lerp(lerp(212, 508, q), 296, p), bot = lerp(1366, y0 - 14, p); return { x: 46, y: top, w: 988, h: bot - top, cx: 46 + (988 - TWD - 28) / 2, cy: (top + bot) / 2, tile: i => [1034 - TWD - 14, top + 16 + i * (THT + 14)] }; };
const bigK = (s, t) => t >= s.u[s.u.length - 2].s - .3 ? 1 : 0, JOKE = 's';
const rect_ = (s, t, L, i) => { const [x, y] = L.tile(i), k = s.TL[i][0] === JOKE ? bigK(s, t) : 0; return [lerp(x, L.x, k), lerp(y, L.y, k), lerp(TWD, L.w - TWD - 28, k), lerp(THT, L.h, k), k]; };
const people = s => { s.sfx.push({ n: 'pop', t: s.u[s.u.length - 2].s - .3, g: .5 }); const rooms = { m: '#5a66b0', s: '#58aab2', l: '#b07a5a' }; s.TL = Object.keys(rooms).map((k, i) => { const bg = Q(TWD / PU * 1.13, THT / PU * 1.2, rooms[k] + '!', 0, 0, 0), sh = B(.3, .03, .02, '#ffffff', -.28, .2, .05), g = G(bg, sh, ...N(4, j => B(.05, .13 + .03 * (j % 3), .03, ['#ffc64d', '#ff8fb1', '#ffffff', '#4fe08c'][j], -.38 + j * .065, .23, .05))); s.add(g); s.P[k].root.scale.setScalar(.98); return [k, g]; }); };
const pose = (s, t, L) => s.TL.forEach(([k, g], i) => { const [x, y, w, h, q] = rect_(s, t, L, i), zg = lerp(-1.2, 3.2, q), zp = lerp(-.4, 5.4, q), a = wp(x + w / 2, y + h / 2, zg), b = wp(x + w * lerp(.56, .5, q), y + h * lerp(.46, .4, q), zp); g.position.set(...a); g.scale.setScalar(Math.max(w / TWD, h / THT) * (DZ - zg) / (DZ + 1.2)); const sc = .98 * lerp(1, 3.3 * (1 - .06 * Math.pow(1 - cl((t - s.u[s.u.length - 2].s + .3) / .35), 3)), q) * (DZ - zp) / (DZ + .4); s.P[k].root.scale.setScalar(sc); s.P[k].root.position.set(b[0], b[1] - 1.42 * sc, b[2]); });
// everything outside the windows is the app
const app = (k, L) => { const { g, s, t, S } = k; g.save(); g.fillStyle = '#0d1220'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.roundRect(L.x, L.y, L.w - TWD - 28, L.h, 26); const R_ = s.TL.map((q, i) => rect_(s, t, L, i)), big = R_.some(q => q[4] > 0); R_.forEach(([x, y, w, h, q]) => { if (!q) g.roundRect(x, y, TWD, THT, 16); }); g.fill('evenodd'); if (big) { const i = R_.findIndex(q => q[4] > 0), [x, y] = L.tile(i); g.fillStyle = '#131a2c'; if (R_[i][4] >= 1) { g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.fill(); } } g.restore(); s.TL.forEach(([w], i) => { const [x, y, TWD, THT] = R_[i], u = s.speaker(t), on = u && u.who === w; g.save(); g.lineWidth = on ? 7 : 3; g.strokeStyle = on ? '#4fe08c' : '#3a4a6e'; g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.stroke(); g.font = '24px InterB'; const tw = g.measureText(WHO[w][0]).width; g.fillStyle = 'rgba(8,12,22,.85)'; g.beginPath(); g.roundRect(x + 8, y + THT - 40, tw + 22, 33, 9); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(WHO[w][0], x + 19, y + THT - 22); g.restore(); }); g.globalAlpha *= 1 - cl(bigK(s, t) * 3); };
// opening: the firm's slide fills the screen, then shrinks into the shared window and lifts away
const slide = (k, L, c, bg) => { const { g, s, t } = k, q = eio((t - .95) / .9), a = 1 - cl((t - 1.75) / .35); if (a <= 0) return; const x = lerp(0, L.x, q), y = lerp(0, L.y, q), w = lerp(1080, L.w, q), h = lerp(1920, L.h, q); g.save(); g.globalAlpha *= a; g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, 26 * q); g.fill(); const bw = Math.min(w * .8, h * .8), bh = bw * .52; board(g, s, x + w / 2 - bw / 2, y + h * .43 - bh / 2, bw, bh, c, { font: 'InterX', fz: .085, lw: .92, lh: .46, ly: .34, ty: .8 }); g.restore(); };
// everything in the shared picture is measured in pixels from the middle of that window, y down
const U = v => v / PU, lay = (s, t) => layout(s, t, 968);
const stage = s => { people(s); s.add(Q(12, 14, '#26345c!', 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0); for (const q of 'msl') s.P[q].legs.forEach(l => { l.lo.visible = l.ft.visible = false; }); };
const hands = (s, t, L) => { const v = new THREE.Vector3(); s.TL.forEach(([k], i) => { const p = s.P[k], y0 = wp(0, L.tile(i)[1] + THT + 6)[1]; p.root.updateMatrixWorld(true); p.arms.forEach(a => { a.h.getWorldPosition(v); a.h.visible = (k === JOKE && bigK(s, t) > 0) || v.y > y0; }); }); };
// this frame: the window, how much taller it is than in the working, and pixel -> scene
const frame = (s, t) => { const L = lay(s, t), ky = L.h / 658, c = wp(L.cx, L.cy); return { L, ky, X: v => c[0] + U(v), Y: v => c[1] - U(v), W: (x, y) => [L.cx + x, L.cy + y] }; };
const put = (o, Z, x, y, sc = 1, z = 0) => { o.position.set(Z.X(x), Z.Y(y), U(z)); o.scale.setScalar(Math.max(.001, sc)); };
// a thing that stands in the joker's big window: fx, fy = where in that window
const front = (o, L, fx, fy, sc = 1, z = 7.4) => { const x = L.x + (L.w - TWD - 28) * fx, y = L.y + L.h * fy; o.position.set(...wp(x, y, z)); o.scale.setScalar(sc * (DZ - z) / DZ); };
const joking = s => s.u[s.u.length - 2].s - .3;
const pop = (t, a, d = .3) => t < a ? 0 : t > a + d ? 1 : back((t - a) / d);
const box2 = (k, x0, y0, x1, y1, c, w = 6, a = 1) => k.pts([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, w, { a, close: 1 });
const card = (g, x, y, w, h, c, a = 1) => { g.save(); g.globalAlpha *= a; g.fillStyle = c; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 14); g.fill(); g.restore(); };
const word = (g, str, x, y, z, c = '#ffffff', a = 1) => { g.save(); g.globalAlpha *= a; g.font = `${z}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(10,14,26,.75)'; g.lineWidth = z * .16; g.strokeText(str, x, y); g.fillStyle = c; g.fillText(str, x, y); g.restore(); };
const P_ = (pts, d, c, x = 0, y = 0, z = 0) => poly(pts.map(p => [U(p[0]), U(p[1])]), U(d), c, U(x), U(y), U(z));
const Bx = (w, h, d, c, x = 0, y = 0, z = 0, r = 6) => R(U(w), U(h), U(d), c, U(x), U(y - h / 2), U(z), U(r));
const Wh = (r, d, c, x, y, z = 0) => { const o = G(C(U(r), U(r), U(d), c, 0, -U(d / 2), 0, 24)); o.rotation.x = PI / 2; o.position.set(U(x), U(y), U(z)); return o; };
// a van from the side, nose to the right
const van = () => G(Bx(190, 120, 60, '#e9eefc', -45, 10), P_([[50, -50], [140, -50], [140, 0], [105, 55], [50, 55]], 58, '#e9eefc'), P_([[62, 5], [125, 5], [100, 42], [62, 42]], 4, '#3a6ea8', 0, 0, 32), Bx(186, 20, 4, '#4263ff', -45, -8, 32, 2), Bx(10, 16, 6, '#ffc64d', 138, -25, 30, 3), Wh(34, 20, '#151a28', -90, -52, 34), Wh(15, 6, '#c9d2ee', -90, -52, 46), Wh(34, 20, '#151a28', 85, -52, 34), Wh(15, 6, '#c9d2ee', 85, -52, 46));
// ------------------------------------------------------------------ 310 · trips to the van. The job list along the top, three places for tools, the van underneath
const O = 'BCABACCADADBCA', TC = { A: '#ff9a5c', B: '#4fc3f7', C: '#c79bff', D: '#ffd23f' };
const tool3 = c => { const grey = '#c4ccdd'; if (c === 'A') return G(Bx(24, 112, 22, '#a86a3a', 0, -14), Bx(28, 44, 26, '#ff9a5c', 0, -54), Bx(92, 38, 34, grey, -4, 52), P_([[40, 71], [66, 66], [54, 52], [40, 40]], 16, grey));
  if (c === 'B') return G(P_([[-72, 22], [42, 30], [42, -30], [-72, -4]], 10, grey), ...N(7, i => P_([[-70 + i * 16, -6 - i * 3.5], [-54 + i * 16, -9 - i * 3.5], [-62 + i * 16, -20 - i * 3.5]], 10, grey)), Bx(48, 80, 26, '#4fc3f7', 62, 0, 0, 14), Bx(18, 40, 30, '#26345c', 62, 0, 2, 8));
  if (c === 'C') return G(Bx(100, 56, 46, '#c79bff', -4, 24, 0, 18), Bx(24, 36, 30, '#59627a', 56, 24), Bx(48, 9, 9, grey, 90, 24, 0, 3), P_([[-34, 2], [4, 2], [-10, -52], [-46, -52]], 30, '#59627a'), Bx(58, 24, 40, '#c79bff', -28, -60), Bx(8, 20, 12, '#ffffff', 8, -12, 14, 3));
  return G(P_([[-10, -60], [10, -60], [10, 30], [-10, 30]], 16, '#ffd23f'), P_([[-10, 25], [-38, 40], [-38, 68], [-20, 84], [-14, 58], [14, 58], [20, 84], [38, 68], [38, 40], [10, 25]], 18, '#ffd23f'), Wh(24, 16, '#ffd23f', 0, -66), Wh(11, 4, '#26345c', 0, -66, 12)); };
const icon = (g, c, x, y, z) => { g.save(); g.translate(x, y); g.scale(z / 100, z / 100); const f = (col, ...r) => { g.fillStyle = col; g.fillRect(...r); }, p = (col, q) => { g.fillStyle = col; g.beginPath(); q.forEach((v, i) => i ? g.lineTo(...v) : g.moveTo(...v)); g.closePath(); g.fill(); }; const k = '#141a2c';
  if (c === 'A') { f(k, -8, -20, 16, 66); f(k, -36, -40, 66, 26); } else if (c === 'B') { p(k, [[-46, -12], [20, -20], [20, 18], [-46, 0], [-36, 10], [-26, 4], [-16, 14], [-6, 8], [4, 19], [20, 18]]); f(k, 20, -28, 26, 52); f(TC.B, 27, -12, 11, 20); } else if (c === 'C') { f(k, -34, -30, 58, 30); f(k, 24, -22, 20, 14); p(k, [[-22, 0], [2, 0], [-8, 40], [-32, 40]]); } else { f(k, -7, -16, 14, 58); g.strokeStyle = k; g.lineWidth = 13; g.beginPath(); g.arc(0, -26, 17, -PI * .3, PI * 1.3); g.stroke(); } g.restore(); };
const TILE = i => [-318 + (i % 7) * 106, i < 7 ? -262 : -150];
const big3 = Z => 1.12 + (Z.ky - 1) * .55;
const G310 = (Z) => ({ tile: i => { const [x, y] = TILE(i); return [x, y * Z.ky]; }, slot: j => [[-240, 0, 240][j], 28 * Z.ky], van: [-170, 232 * Z.ky] });
F.QQ310 = lesson({
  skin: SK.call, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'office', look: LOOK, music: 'funk*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@3', 'carry', '3 tools', 'g'], ['3@van', 'missing one', '= van trip', 'b']],
  work: [['6@B', 'B, C, A: ', '6@3', '{g|3} trips'], ['10@give', 'D: give up {r|C}, needed last'], ['11@4', 'D is trip {g|4}, ', '11@5', 'C again {g|5}'], ['12@7', 'give up B instead: {r|7} trips']], answer: ['13@5', 'fewest: 5 trips'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy', 3: 'm:worry', 4: 'm:think+chin', 6: 's:happy+rest, m&l:neutral', 7: 'l:sus+chin, s:worry', 8: 's:smug', 9: 'l:flat+rest, s:sad', 10: 'l:happy, s:think+chin', 11: 's:happy', 12: 'l:smug, s:shock', 13: 'm:happy, l:happy, s:happy', 14: 's:sad+shrug, m&l:sus', 15: 'm:smile, l:laugh, s:nerv' },
  set(s) {
    stage(s); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const E = s.my = { list: w(2, 'these'), three: w(2, '3'), need: w(3, 'need'), back: w(3, 'back'), full: w(3, 'full'), leave: w(3, 'leave'), B: w(6, 'B'), C: w(6, 'C'), A: w(6, 'A'), fine: w(6, 'fine'), D: w(6, 'D'), give: w(7, 'give'), which: w(7, 'Which'), long: w(8, 'longest'), B8: w(8, 'B'), dont: w(9, "Don't"), coming: w(9, 'coming'), nA: w(10, 'A'), nB: w(10, 'B'), nC: w(10, 'C'), gC: w(10, 'C#2'), d4: w(11, 'D'), c5: w(11, 'C'), five: w(11, '5'), seven: w(12, '7') };
    // where each tool goes, and when. 'v' = in the van
    E.moves = { B: [[E.B, 0]], C: [[E.C, 1], [E.gC, 'v'], [E.c5, 1]], A: [[E.A, 2]], D: [[E.d4, 1], [E.c5 - .25, 'v']] };
    // the job we're on
    const run = []; const go = (t, i) => run.push([t, i]); go(E.B, 0); go(E.C, 1); go(E.A, 2); const d = E.D - E.fine; for (let i = 3; i < 8; i++) go(E.fine + (i - 3) * d / 5, i); go(E.D, 8); go(E.d4 + .9, 9); go((E.d4 + .9 + E.c5) / 2, 10); go(E.c5 - .45, 11); go(E.c5, 12); go(E.five + .5, 13); E.now = t => run.reduce((a, q) => t >= q[0] ? q[1] : a, -1); E.at = run;
    const tools = {}; for (const c of 'ABCD') s.add(tools[c] = tool3(c));
    const dummy = N(3, () => G(Bx(96, 84, 50, '#8c97b5', 0, 0, 0, 14), Bx(50, 14, 54, '#c4ccdd', 0, 46, 0, 5))); s.add(...dummy);
    const trays = N(3, () => G(Bx(196, 30, 90, '#e0484f', 0, 0, 0, 8), Bx(200, 8, 94, '#ff8a8f', 0, 19, 0, 3), Bx(14, 14, 6, '#ffd23f', 0, 0, 50, 3))); s.add(...trays);
    const v = van(), v2 = G(van(), G(Bx(66, 56, 12, '#ffc64d', 0, -10), Wh(24, 10, '#ffc64d', 0, 20), Wh(12, 12, '#26345c', 0, 22), Bx(10, 24, 16, '#26345c', 0, -12, 2, 3)).translateX(U(-45)).translateY(U(10)).translateZ(U(48))); s.add(v, v2);
    s.sfx.push(...[E.B, E.C, E.A, E.d4, E.c5].map(t => ({ n: 'click', t: t + .4, g: .6 })), { n: 'slide', t: E.gC, g: .4 }, { n: 'wrong', t: E.dont, g: .3 }, { n: 'wrong', t: E.seven, g: .35 }, { n: 'horn', t: E.back, g: .25 });
    return t => {
      const Z = frame(s, t), Gm = G310(Z), sz = 1 + (Z.ky - 1) * .4; pose(s, t, Z.L); hands(s, t, Z.L);
      trays.forEach((o, j) => { const [x, y] = Gm.slot(j); put(o, Z, x, y + 62 * sz, sz * (1 + .14 * sin(PI * cl((t - E.three - j * .15) / .4)))); });
      const home = [Gm.van[0] - 40, Gm.van[1]];
      const fly = (o, moves, to0, rest) => { let prev = 'v', cur = 'v', a = -9; for (const [tt, p] of moves) if (t >= tt) { prev = cur; cur = p; a = tt; } const q = eio((t - a) / .55), P = p => p === 'v' ? home : Gm.slot(p); if (cur === 'v' && (prev === 'v' || q >= 1)) { o.visible = false; return; } o.visible = true; const A = P(prev), B_ = P(cur); put(o, Z, lerp(A[0], B_[0], q), lerp(A[1], B_[1], q) - 90 * sin(PI * q) * (a > -9 ? 1 : 0), sz * lerp(prev === 'v' ? .25 : 1, cur === 'v' ? .25 : 1, q) * big3(Z) / sz, 40 + 80 * sin(PI * q)); o.rotation.set(.12, -.25 + 6.28 * q * (cur === 'v' ? 1 : 0), 0); };
      for (const c of 'ABCD') fly(tools[c], E.moves[c]);
      dummy.forEach((o, j) => { const mv = [[E.need + j * .14, j]]; if (j === 1) mv.push([E.leave, 'v']); else mv.push([s.M.q - .1, 'v']); fly(o, mv); });
      const trips = [E.B, E.C, E.A, E.d4, E.c5, E.back]; const bump = Math.max(...trips.map(a => sin(PI * cl((t - a) / .35))));
      put(v, Z, Gm.van[0] + 10 * bump, Gm.van[1] + 8 - 7 * bump, sz * 1.02); v.rotation.set(.1, .2, 0);
      v2.visible = t >= joking(s); if (v2.visible) { const q = eo(cl((t - joking(s) - .1) / .5)); front(v2, Z.L, .74 + .6 * (1 - q), .83, .95); v2.rotation.set(.1, -.18, .012 * sin(t * 2)); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, Z = frame(s, t), Gm = G310(Z), { L, W } = Z, E = s.my, sz = 1 + (Z.ky - 1) * .4; app(k, L);
    if (bigK(s, t)) return;
    const now = E.now(t), back_ = t > E.long && t < E.coming, ahead = t > E.coming && t < E.d4;
    for (let i = 0; i < 14; i++) { const a = cl((t - E.list - i * .06) / .2), aa = t < 2.2 ? Math.max(a, 1) : 1; const c = O[i], [x0, y0] = Gm.tile(i), [x, y] = W(x0, y0), h = 100 * sz; const look = (t > E.nA && t < E.d4 && i === 9) || (t > E.nB && t < E.d4 && i === 11) || (t > E.nC && t < E.d4 && i === 12); const dim = (now >= 0 && i < now && !(back_ && i === 3)) ? .4 : ahead && i < 8 ? .4 : 1; if (t < E.list) continue; const e = Math.max(.01, back(cl((t - E.list - i * .06) / .25))); g.save(); g.translate(x, y); g.scale(e, e); card(g, 0, 0, 98, h, TC[c], dim); word(g, c, 0, -h * .2, 48 * Math.min(1.15, sz), '#ffffff', Math.max(.55, dim)); g.globalAlpha = dim; icon(g, c, 0, h * .22, 46); g.restore(); if (i === now) box2(k, x - 54, y - h / 2 - 5, x + 54, y + h / 2 + 5, '#ffffff', 8); if (look) box2(k, x - 54, y - h / 2 - 5, x + 54, y + h / 2 + 5, i === 12 ? 'r' : 'n', 9); if (back_ && i === 3 && t > E.B8) { box2(k, x - 54, y - h / 2 - 5, x + 54, y + h / 2 + 5, 'r', 9); if (t > E.dont) k.cross(x, y, 42, 'r', cl((t - E.dont) / .3), 14); } }
    if (back_ && t < E.dont + .8) { const [ax, ay] = W(Gm.tile(7)[0] + 40, Gm.tile(7)[1] - 66 * sz), [bx] = W(Gm.tile(3)[0], 0); k.arrow(ax, ay, bx, ay, 'r', 11, { k: cl((t - E.long) / .4) }); }
    if (ahead && t < E.nA + .2) { const [ax, ay] = W(-300, Gm.tile(9)[1] + 70 * sz), [bx] = W(300, 0); k.arrow(ax, ay, bx, ay, 'n', 11, { k: cl((t - E.coming) / .4) }); }
    // the three places
    if (t > 1.9) N(3, j => { const [x, y] = Gm.slot(j), used = Object.values(E.moves).some(mv => { let cur = 'v', a = 0; for (const [tt, p] of mv) if (t >= tt) { cur = p; } return cur === j; }) || (t > E.need + j * .14 && t < s.M.q + .3 && !(j === 1 && t > E.leave)); if (used) return; const [x0, y0] = W(x - 96, y - 78 * sz), [x1, y1] = W(x + 96, y + 50 * sz); g.save(); g.globalAlpha *= .75; g.setLineDash([18, 14]); g.strokeStyle = t > E.three && t < E.need ? '#ffc64d' : '#8fa8ff'; g.lineWidth = 6; g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, 18); g.stroke(); g.restore(); word(g, String(j + 1), (x0 + x1) / 2, (y0 + y1) / 2, 70, '#8fa8ff', .8); });
    // what's in the trays
    for (const c of 'ABCD') { let cur = 'v', a = 0; for (const [tt, p] of E.moves[c]) if (t >= tt + .5) { cur = p; a = tt; } if (cur === 'v') continue; const [x, y] = Gm.slot(cur), [px, py] = W(x, y + 92 * sz); k.disc(c, px, py, 30, TC[c], { k: cl((t - a - .5) / .2) }); const lost = c === 'B' && t > E.B8 && t < E.coming, keep = t > E.nA && t < E.d4 && (c === 'A' || (c === 'B' && t > E.nB)), drop = c === 'C' && t > E.nC && t < E.gC + .5; if (lost || drop || keep) box2(k, ...W(x - 104, y - 80 * sz), ...W(x + 104, y + 58 * sz), keep ? 'n' : 'r', 8); }
    if (t > E.give && t < E.long) N(3, j => k.tag('?', W(Gm.slot(j)[0], Gm.slot(j)[1] - 92 * sz), 'r', { k: cl((t - E.give - j * .12) / .25), z: 56 }));
    if (t > E.three && t < s.M.q) k.tag('only 3', W(0, -55 * Z.ky), 'g', { k: cl((t - E.three) / .25), z: 46 });
    if (t > E.full && t < E.leave + .2) k.tag('hands full', W(0, 150 * Z.ky), 'r', { k: cl((t - E.full) / .2), z: 44 });
    // the van and its count
    const [vx, vy] = Gm.van; word(g, 'VAN', ...W(vx - 40 * sz, vy - 2), 40, '#26345c');
    const n = [E.B, E.C, E.A, E.d4, E.c5].filter(a => t >= a + .3).length; const [cx, cy] = W(190, vy);
    if (t > s.M.q - .3) { card(g, cx, cy, 250, 130 * Math.min(1.15, sz), '#0f1626'); word(g, 'van trips', cx, cy - 34, 34, '#9fb0cc'); word(g, t < E.B ? '?' : String(n), cx, cy + 22, 70, '#ffc64d'); }
    // the trips marked on the list
    const good = [[0, E.B], [1, E.C], [2, E.A], [8, E.d4], [12, E.c5]], bad = [[0], [1], [2], [8], [11], [12], [13]];
    if (t < E.seven - .7 || t > s.u[12].s) good.forEach(([i, a], j) => { if (t < a + .3) return; const [x, y] = Gm.tile(i); k.disc(String(j + 1), ...W(x + 40, y - 46 * sz), 22, 'n', { k: cl((t - a - .3) / .2) }); });
    else { bad.forEach(([i], j) => { const [x, y] = Gm.tile(i); k.disc(String(j + 1), ...W(x + 40, y - 46 * sz), 22, 'r', { k: cl((t - E.seven + .7 - j * .1) / .2) }); }); k.tag('give up B: 7 trips', W(0, -55 * Z.ky), 'r', { k: cl((t - E.seven + .7) / .25), z: 46 }); }
    slide(k, L, '#ffffff', '#122a3f');
  },
});
// ------------------------------------------------------------------ 115 · packing for a flight. Every parcel is as tall as it is heavy, every case holds 10
const KG = [2, 5, 4, 7, 1, 3, 8], KC = { 1: '#ff8fb1', 2: '#4fc3f7', 3: '#4fe08c', 4: '#c79bff', 5: '#ff9a5c', 7: '#e0666e', 8: '#c8965a' };
// a parcel 100 px square, stretched to size when it's used
const parcel = v => { const o = G(Bx(100, 100, 100, KC[v], 0, 0, 0, 12), Bx(12, 102, 102, shade(KC[v], .68), -33, 0, 0, 2), Bx(12, 102, 102, shade(KC[v], .68), 33, 0, 0, 2)); o.grip = G(Bx(7, 18, 8, '#e9eefc', -14, 8, 0, 2), Bx(7, 18, 8, '#e9eefc', 14, 8, 0, 2), Bx(35, 7, 10, '#e9eefc', 0, 18, 0, 3)); o.add(o.grip); return o; };
const suitcase = () => { const back_ = Bx(100, 100, 6, '#182442', 0, 50, -34, 2), side = q => Bx(9, 100, 66, '#8fa8ff', q * 54, 50, 0, 3), base = Bx(117, 16, 72, '#8fa8ff', 0, -8), wheels = [-1, 1].map(q => Wh(9, 12, '#0d1220', q * 40, -24, 20)), l = side(-1), r = side(1), body = G(back_, l, r); const handle = G(Bx(9, 40, 9, '#c9d2ee', -26, 20), Bx(9, 40, 9, '#c9d2ee', 26, 20), Bx(70, 13, 12, '#c9d2ee', 0, 44)); const o = G(body, base, ...wheels, handle); o.size = (w, h) => { body.scale.set(w / 100, h / 100, 1); base.scale.x = w / 100; handle.position.set(0, U(h), U(-34)); wheels.forEach((m, i) => m.position.x = U((i ? .4 : -.4) * w)); }; return o; };
// where parcel i is: in the row (by order given, or biggest first) or in a case
const ROW = i => -318 + i * 106, BIG = [6, 3, 1, 2, 5, 0, 4];
const plan = s => { const w = (n, q, o = 0) => s.wt(n, q) + o; const E = { bags: w(2, 'bag'), ten: w(2, '10'), first: w(6, 'start'), four: w(6, '4'), add: w(7, 'Add'), thirty: w(7, '30'), three: w(7, '3'), full: w(7, 'full'), sort: w(8, 'big'), hard: w(8, 'hardest'), eight: w(9, '8'), two: w(9, '2'), seven: w(9, '7'), tri: w(9, '3'), five: w(10, '5'), fr: w(10, '4'), one: w(10, '1'), ex: w(10, '10') };
  // first try, in the order given: cases 0 to 3
  const span = E.four - E.first - .25, T1 = i => E.first + .1 + i * span / 7, FF = [0, 1, 2, 3].map(() => 0); E.a = KG.map((v, i) => { let b = 0; while (b < 3 && FF[b] + v > 10) b++; const base = FF[b]; FF[b] += v; return { t: T1(i), b, base }; });
  const last = [E.eight, E.two, E.seven, E.tri, E.five, E.fr, E.one], TO = { 8: [0, 0, 0], 2: [0, 8, 1], 7: [1, 0, 2], 3: [1, 7, 3], 5: [2, 0, 4], 4: [2, 5, 5], 1: [2, 9, 6] }; E.z = KG.map(v => { const [b, base, j] = TO[v]; return { t: last[j], b, base }; }); return E; };
F.QQ115 = lesson({
  skin: SK.call, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Daily challenges'], mood: 'office', look: LOOK, music: 'quirky*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@10', 'each case', '10 kg', 'g'], ['3@7', 'things', '7', 'b']],
  work: [['6@4', 'in that order: {r|4} cases'], ['7@30', '30 kg: ', '7@3', 'at least {g|3} cases'], ['9@8', '8 + 2 = 10', '9@7', ',  7 + 3 = 10'], ['10@5', '5 + 4 + 1 = {n|10}']], answer: ['11@3', 'fewest: 3 cases'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy', 3: 'm:think', 4: 'm:think+chin', 6: 's:smug+rest, m&l:neutral', 7: 'l:happy+rest, s:worry', 8: 'l:smug', 9: 's:happy', 10: 'l:happy+rest', 11: 'm:happy, l:happy, s:happy', 12: 's:sus+hold, m&l:sus', 13: 'm:smile, l:laugh, s:worry' },
  set(s) {
    stage(s); const E = s.my = plan(s);
    const things = KG.map(v => parcel(v)), cases = N(4, () => suitcase()), mine = parcel(8); s.add(...cases, ...things, mine);
    s.sfx.push(...E.a.map(q => ({ n: 'thud', t: q.t + .3, g: .3 })), ...E.z.map(q => ({ n: 'thud', t: q.t + .35, g: .45 })), { n: 'wrong', t: E.four + .2, g: .3 }, { n: 'swoop', t: E.sort, g: .4 }, { n: 'coin', t: E.ex, g: .4 });
    s.pt = (Z, t) => { const ky = Z.ky, kg = 30 * ky, three = eio((t - E.three) / .5); const bx = b => lerp([-282, -94, 94, 282][b], [-236, 0, 236, 420][b], b < 3 ? three : 0), bw = lerp(150, 178, three), by = 266 * ky; return { kg, bx, bw, by, three, item: i => { const v = KG[i], h = v * kg, srt = eio((t - E.sort) / .7); const row = { x: lerp(ROW(i), ROW(BIG.indexOf(i)), srt), y: -50 * ky - h / 2 - 50 * sin(PI * srt) * (i % 2 ? 1 : .4), w: 86, h }; const inn = q => ({ x: bx(q.b), y: by - (q.base + v / 2) * kg, w: bw - 24, h }); const mix2 = (A, B_, k) => ({ x: lerp(A.x, B_.x, eio(k)), y: lerp(A.y, B_.y, eio(k)) - 70 * sin(PI * cl(k)), w: lerp(A.w, B_.w, cl(k)), h }); const a = E.a[i], z = E.z[i]; if (t >= z.t) return { ...mix2(row, inn(z), cl((t - z.t) / .45)), done: t > z.t + .4 }; const out = E.add + i * .04; if (t >= out) return mix2(inn(a), row, cl((t - out) / .45)); if (t >= a.t) return { ...mix2(row, inn(a), cl((t - a.t) / .4)), done: t > a.t + .35 }; return row; } }; };
    return t => {
      const Z = frame(s, t), P = s.pt(Z, t); pose(s, t, Z.L); hands(s, t, Z.L);
      things.forEach((o, i) => { const q = P.item(i), a = E.bags - 3, sh = s.M.q < t && t < E.first ? 0 : 1; const hop = sin(PI * cl((t - s.wt(3, String(KG[i]))) / .35)) * (t < s.M.q ? 1 : 0); o.visible = true; o.position.set(Z.X(q.x), Z.Y(q.y - 26 * hop), 0); const sx = q.w / 100, sy = Math.max(.01, (q.h - 4) / 100); o.scale.set(sx, sy, .6); o.rotation.set(0, 0, 0); const free = t < E.a[i].t || (t > E.add + .4 && t < E.z[i].t); o.grip.visible = free; o.grip.position.set(0, U(50), 0); o.grip.scale.set(1 / sx, 1 / sy, 1); });
      cases.forEach((o, b) => { const vis = b < 3 ? 1 : (t < E.three ? 1 : 1 - cl((t - E.three - .5) / .3)); o.visible = vis > 0 && t > 1.0; o.size(P.bw, 10 * P.kg); put(o, Z, P.bx(b), P.by + 8, vis * (1 + .06 * sin(PI * cl((t - E.ten - b * .1) / .4)))); });
      mine.visible = t >= joking(s); if (mine.visible) { const q = eo(cl((t - joking(s) - .1) / .5)), w_ = sin((t - s.u[11].s) * 17) * (t > s.u[11].s + .5 ? .03 : 0); front(mine, Z.L, .72 + .6 * (1 - q), .76, 1); mine.scale.multiply(new THREE.Vector3(2.1, 1.75, 1.2)); mine.rotation.set(.12, -.35, w_); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, Z = frame(s, t), { L, W } = Z, E = s.my, P = s.pt(Z, t); app(k, L);
    if (bigK(s, t)) { const q = cl((t - joking(s) - .5) / .25); if (q > 0) { const x = L.x + (L.w - TWD - 28) * .72, y = L.y + L.h * .76; g.globalAlpha = 1; word(g, '8 kg ?', x, y, 62, '#ffffff', q); } return; }
    KG.forEach((v, i) => { if (t < s.wt(3, String(v)) - .05) return; const q = P.item(i); const r = Math.min(34, Math.max(17, q.h * .42)), [x, y] = W(q.x, q.y); k.disc(String(v), x, y, r, '#ffffff', { tc: '#1b1626' }); });
    // the line at 10 and what's in each case
    const top = P.by - 10 * P.kg, nb = t < E.three + .5 ? 4 : 3;
    for (let b = 0; b < nb; b++) { if (t < E.bags - .1) break; const x = P.bx(b), [x0, y] = W(x - P.bw / 2 + 4, top), x1 = x0 + P.bw - 8; const sum = KG.reduce((a, v, i) => a + ([E.a, E.z].some((p, ph) => t >= p[i].t + .35 && p[i].b === b && (ph ? true : t < E.add + i * .04)) ? v : 0), 0); const full = t > E.full && t < E.sort, done = sum === 10; k.seg(x0, y, x1, y, done || full ? 'n' : 'w', full ? 11 : 6, { dash: done ? null : [16, 12] }); if (t > E.ten) k.tag(sum ? `${sum} kg` : full ? 'full = 10' : 'max 10', W(x, P.by + 38), done || full ? 'n' : 'w', { z: 36, k: cl((t - E.ten) / .25) }); if (done) k.tick(...W(x, top - 34), 24, 'n', cl((t - (b < 2 ? E.z[b ? 5 : 0].t : E.ex) - .3) / .3)); }
    if (t > E.four && t < E.add) k.tag('4 cases', W(0, -298 * Z.ky + (Z.ky - 1) * 20), 'r', { k: cl((t - E.four) / .25), z: 52 });
    if (t > E.thirty && t < E.sort) { k.tag(t < E.three ? 'all together: 30 kg' : '30 kg = 10 + 10 + 10', W(0, -16 * Z.ky), 'g', { k: cl((t - E.thirty) / .25), z: 46 }); }
    if (t > E.sort && t < E.eight) k.arrow(...W(-330, -22 * Z.ky), ...W(330, -22 * Z.ky), 'g', 10, { k: cl((t - E.sort - .2) / .5) });
    slide(k, L, '#ffffff', '#0a4f8a');
  },
});
// ------------------------------------------------------------------ 445 · three pounds to start. Seven doors with a price to get in, and a pile of coins that only grows
const DOOR = [[1, 4], [4, 1], [4, 1], [6, 6], [9, 9], [10, 1], [12, 1]];
const AT = i => i < 4 ? [-279 + i * 186, -140] : [-186 + (i - 4) * 186, 72];
const door = () => { const leaf = G(Bx(128, 172, 12, '#a86a3a', 64, 0), Bx(100, 62, 6, '#8a5230', 64, 40, 8), Bx(100, 62, 6, '#8a5230', 64, -40, 8), Wh(8, 8, '#ffd23f', 110, -2, 14)); leaf.position.set(U(-64), 0, U(10)); const o = G(Bx(148, 190, 10, '#dfe5f2', 0, 3, -14, 4), Bx(128, 172, 6, '#ffd23f', 0, 0, -6, 2), leaf); o.leaf = leaf; return o; };
const lock = () => G(T(U(15), U(5), '#dfe5f2', 0, U(10), 0, 18, {}, PI), Bx(9, 14, 9, '#dfe5f2', -15, 6), Bx(9, 14, 9, '#dfe5f2', 15, 6), Bx(52, 38, 18, '#ff7676', 0, -16), Wh(6, 4, '#5a1d1d', 0, -14, 12), Bx(5, 14, 4, '#5a1d1d', 0, -23, 11, 1));
const coin = () => G(C(U(31), U(31), U(11), '#ffc64d', 0, 0, 0, 24), C(U(21), U(21), U(2), '#e09a18', 0, U(11), 0, 24));
F.QQ445 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Brainteasers', 'Mental maths', 'Interview questions'], mood: 'office', look: LOOK, music: 'lofi*.6', cy: [960, 960, 960], y0: 968,
  facts: [['2@£3', 'start', '£3', 'g'], ['2@7', 'projects', '7', 'b'], ['3@3', 'only time for', '3', 'r']],
  work: [['7@4', '£3: one open, {g|+4} = 7'], ['8@6', '£7: best is {g|+6} = 13'], ['9@9', '£13: the big one, {g|+9} = 22'], ['11@more', 'more money = more choice']], answer: ['12@£22', 'the most is £22'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy', 3: 'm:think', 4: 'm:think+chin', 6: 's:love+rest, m&l:neutral', 7: 'l:happy+rest, s:think', 8: 's:happy', 9: 'l:smug', 10: 's:think+chin', 11: 'l:happy+rest', 12: 'm:happy, l:happy, s:happy', 13: 's:worry+shrug, m&l:sus', 14: 'm:smile, l:laugh, s:sad' },
  set(s) {
    stage(s); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const E = s.my = { coins: w(2, '£3'), doors: w(2, '7'), need: w(2, 'first'), pays: w(2, 'pays'), show: w(3, 'show'), time: w(3, '3'), want: w(6, '£9'), already: w(6, '£9#2'), got: w(6, '3'), look: w(7, 'look'), only: w(7, '1'), four: w(7, '4'), seven: w(7, '7'), more: w(8, 'more'), six: w(8, '6'), thirteen: w(8, '13'), big: w(9, 'big'), nine: w(9, '9'), keep: w(10, 'keep'), never: w(11, 'never'), more2: w(11, 'more'), choose: w(11, 'choose'), end: w(12, '£22') };
    E.open = [[0, E.four], [3, E.six], [4, E.nine]];
    // money in hand at time t
    E.money = t => 3 + (t > E.four + .5 ? 4 : 0) + (t > E.six + .5 ? 6 : 0) + (t > E.nine + .5 ? 9 : 0);
    const doors = DOOR.map(() => door()), locks = DOOR.map(() => lock()), coins = N(22, () => coin()), purse = G(...[-1, 1].map(q => { const h = G(Bx(122, 116, 14, '#8a5230', 0, 0, 0, 26), Bx(104, 96, 4, '#5e361f', 0, 0, 8, 18), Bx(86, 24, 5, '#c98d63', 0, 30, 10, 4), Bx(86, 7, 6, '#2b1a10', 0, 40, 11, 2)); h.position.x = U(q * 60); h.rotation.y = -q * .3; return h; }), Bx(6, 108, 18, '#4a2a18', 0, 0, 0, 3)), moth = G(Bx(10, 34, 10, '#c9b79a', 0, 0, 0, 5), P_([[0, 4], [-34, 28], [-30, -6]], 3, '#efe3c8'), P_([[0, 4], [34, 28], [30, -6]], 3, '#efe3c8'), P_([[0, -4], [-24, -24], [-6, -20]], 3, '#efe3c8'), P_([[0, -4], [24, -24], [6, -20]], 3, '#efe3c8'));
    s.add(...doors, ...locks, ...coins, purse, moth);
    s.pt = Z => ({ door: i => [AT(i)[0], AT(i)[1] * Z.ky], sz: 1 + (Z.ky - 1) * .45, coin: i => { const c = Math.floor(i / 6); return [-318 + c * 68, 288 * Z.ky - (i % 6) * 15]; } });
    const from = i => i < 3 ? null : E.open[i < 7 ? 0 : i < 13 ? 1 : 2];
    s.sfx.push(...E.open.flatMap(([, a]) => [{ n: 'creak', t: a, g: .4 }, { n: 'coin', t: a + .5, g: .6 }]), { n: 'wrong', t: E.got, g: .35 }, { n: 'click', t: E.time, g: .5 });
    return t => {
      const Z = frame(s, t), P = s.pt(Z), money = E.money(t); pose(s, t, Z.L); hands(s, t, Z.L);
      doors.forEach((o, i) => { const [x, y] = P.door(i), a = E.doors + i * .08, shown = t < 1.9 || t > a - .1; const shake = i === 4 && t > E.want && t < E.got + .6 ? 7 * sin(t * 34) : 0, hop = sin(PI * cl((t - a) / .35)); put(o, Z, x + shake, y - 20 * hop, P.sz); const q = E.open.find(q => q[0] === i); o.leaf.rotation.y = q ? -1.75 * eio((t - q[1]) / .5) : 0; });
      locks.forEach((o, i) => { const [x, y] = P.door(i), [need] = DOOR[i]; let at_ = -9; if (need > 3) at_ = need <= 7 ? E.seven : need <= 13 ? E.thirteen : 1e9; const f = cl((t - at_) / .5); o.visible = need > 3 && t > E.need && f < 1; put(o, Z, x + 26 * P.sz, y + 150 * f * f, P.sz * pop(t, E.need + i * .06), 40); o.rotation.z = -1.6 * f; });
      coins.forEach((o, i) => { const q = from(i), [x, y] = P.coin(i); let a = q ? q[1] + .35 + ((i < 7 ? i - 3 : i < 13 ? i - 7 : i - 13) * .05) : E.coins + i * .12; const k_ = q ? eio((t - a) / .5) : 1; o.visible = q ? t > a : t > a || t < 1.9; if (!o.visible) return; const A = q ? P.door(q[0]) : [x, y - 90]; const u = q ? k_ : eo(cl((t - a) / .3)); const lift = !q && t > E.show && t < E.show + 1.2 ? sin(PI * cl((t - E.show) / 1.2)) : 0; put(o, Z, lerp(A[0], x, u) + 190 * lift, lerp(A[1], y, u) - 60 * sin(PI * u) * (q ? 1 : 0) - 130 * lift, 1.02, 30 + i); o.rotation.x = .45; });
      const J = joking(s); purse.visible = moth.visible = t >= J; if (t >= J) { const q = eo(cl((t - J - .1) / .5)); front(purse, Z.L, .73 + .6 * (1 - q), .77, 1.15); purse.rotation.set(.12, -.2, -.05); const m = cl((t - s.u[12].s - .2) / 2.2); moth.visible = m > 0; front(moth, Z.L, .73 + .12 * sin(m * 9), .74 - .5 * m, 1.3, 7.8); moth.rotation.set(0, 0, .3 * sin(t * 5)); moth.scale.x *= .55 + .45 * abs(sin(t * 18)); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, Z = frame(s, t), { L, W } = Z, E = s.my, P = s.pt(Z), money = E.money(t), sz = P.sz; app(k, L);
    if (bigK(s, t)) { const q = cl((t - joking(s) - .6) / .25); if (q > 0) { g.globalAlpha = 1; word(g, '£0', L.x + (L.w - TWD - 28) * .73, L.y + L.h * .8, 56, '#ffffff', q); } return; }
    const dv = t < s.M.q ? 3 : money;
    DOOR.forEach(([need, pay], i) => { if (t < E.doors + i * .08) return; const [x, y] = P.door(i), [px, py] = W(x, y), done = E.open.some(q => q[0] === i && t > q[1]);
      if (done) { word(g, '+£' + pay, px + 14, py, 46 * Math.min(1.2, sz), '#26345c'); k.tick(px + 8, py + 52 * sz, 26, 'n', cl((t - E.open.find(q => q[0] === i)[1] - .4) / .3)); }
      else { if (t > E.need + i * .06) { card(g, px, py - 48 * sz, 122, 48, '#0f1626'); word(g, 'need £' + need, px, py - 48 * sz + 2, 29, '#ffffff'); } if (t > E.pays + i * .06) { card(g, px, py + 52 * sz, 108, 52, '#4fe08c'); word(g, '+£' + pay, px, py + 52 * sz + 2, 38, '#ffffff'); } }
      // which ones are allowed now
      const lit = (t > E.look && t < E.four && need <= 3) || (t > E.more && t < E.six && need <= 7 && !done) || (t > E.big && t < E.nine && need <= 13 && !done);
      const n3 = t > E.more2 - .1 ? (t < E.more2 + .5 ? 3 : t < E.choose ? 7 : 13) : 0, lit2 = n3 && t < E.end && need <= n3;
      if (lit || lit2) box2(k, px - 78 * sz, py - 98 * sz, px + 78 * sz, py + 92 * sz, 'n', 9);
      if (i === 4 && t > E.want && t < E.look) { box2(k, px - 78 * sz, py - 98 * sz, px + 78 * sz, py + 92 * sz, t > E.already ? 'r' : 'g', 9); if (t > E.got) k.cross(px, py, 52, 'r', cl((t - E.got) / .3), 15); } });
    if (t > E.keep && t < E.never + .2 || t > E.end) E.open.forEach(([i], j) => { const [x, y] = P.door(i); k.disc(String(j + 1), ...W(x - 60 * sz, y - 84 * sz), 30, 'g', { k: cl((t - (t > E.end ? E.end : E.keep) - j * .18) / .25) }); });
    const t3 = t > E.more2 - .1 && t < E.end; if (t3) { const n3 = t < E.more2 + .5 ? 3 : t < E.choose ? 7 : 13; k.tag(`with £${n3}: ${DOOR.filter(d => d[0] <= n3).length} to choose`, W(0, -28 * Z.ky + (Z.ky - 1) * 30), 'n', { z: 44 }); }
    // money in hand, and goes left
    const [mx, my] = W(46, 262 * Z.ky); if (t > E.coins) { card(g, mx, my, 210, 108, '#0f1626'); word(g, 'you have', mx, my - 30, 30, '#9fb0cc'); word(g, '£' + dv, mx, my + 18, 62, '#ffc64d'); }
    if (t > E.time) { const used = E.open.filter(q => t > q[1]).length, [gx, gy] = W(270, 262 * Z.ky); word(g, 'goes left', gx, gy - 30, 30, '#9fb0cc'); N(3, j => k.disc(String(j + 1), gx - 64 + j * 64, gy + 20, 27, j < used ? '#2a3a5e' : '#4263ff', { k: cl((t - E.time - j * .12) / .25), tc: '#ffffff' })); }
    slide(k, L, '#ffffff', '#131921');
  },
});
export default F;
