// Video call, b3 batch: QQ144 eight jobs, QQ299 win the league, QQ300 what to hire, QQ378 one bad day. Header as in b6_call_1.mjs; Sam gets the big window. Runs on core/lesson.mjs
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
// a label in window pixels, y already stretched
const label = (k, W, ky) => (str, x, y, c = 'w', o = {}) => k.tag(str, W(x, y * ky), c, { z: 36, ...o });
// ------------------------------------------------------------------ 144 · eight jobs, two people. Jobs and arrows on top, an hour-by-hour board underneath
const JOB = { 1: [-290, -255], 7: [-40, -255], 2: [-160, -150], 5: [70, -150], 4: [-290, -48], 8: [290, -105], 3: [-290, 55], 6: [-40, 55] };
const DEP = [[1, 2], [1, 7], [2, 5], [3, 6], [4, 5], [4, 8], [6, 8], [7, 8]];
const HX = h => -214 + h * 122, HY = [190, 276];
F.QQ144 = lesson({
  skin: SK.call, n: 17, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'office', look: LOOK, music: 'lofi*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@8', 'jobs', '8', 'g'], ['2@2', 'people', '2', 'b'], ['2@hour', 'each job', '1 hour', 'g'], ['3@finished', 'arrow', 'do first', 'r']],
  work: [['6@8', '8 jobs ÷ 2 people = ', '6@4', '4 hours?'], ['8@1', 'easy ones first: ', '10@5', '{r|5 hours}'], ['11@chain', 'longest chain: ', '11@1', '1, 7, 8'], ['12@1', 'long ones first: ', '14@standing', '{g|no waiting}']],
  answer: ['15@4', 'all 8 done in 4 hours'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy+count', 3: 'm:think', 4: 'm:think+chin', 6: 's:smug+rest, m&l:neutral', 7: 'l:sus+chin, s:think', 8: 's:happy+count', 9: 'l:flat+point, s:worry', 10: 's:sad', 11: 'l:happy+point', 12: 's:think+chin', 13: 'l:happy, s:happy', 14: 's:happy', 15: 'm:happy, l:happy, s:happy', 16: 's:smug+show, m&l:sus', 17: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#24324a'); const w = (n, q, o = 0) => s.wt(n, q) + o, IDS = [1, 2, 3, 4, 5, 6, 7, 8];
    const node = {}, fly = {}; for (const i of IDS) { node[i] = disc3('#ffc64d', '#8a5a00'); fly[i] = disc3('#6fd3ff', '#15597a'); s.add(node[i], fly[i]); }
    // hours: [job, when, hour, person]
    const SLOW = [[1, w(8, '1'), 0, 0], [3, w(8, '3'), 0, 1], [2, w(8, '2'), 1, 0], [4, w(8, '4'), 1, 1], [5, w(8, '5'), 2, 0], [6, w(8, '6'), 2, 1], [7, w(9, '7'), 3, 0], [8, w(10, '5') - .25, 4, 0]];
    const BACK = w(11) + .15;
    const GOOD = [[1, w(12, '1'), 0, 0], [3, w(12, '3'), 0, 1], [7, w(12, '7'), 1, 0], [6, w(12, '6'), 1, 1], [2, w(13, '2'), 2, 0], [4, w(13, '4'), 2, 1], [5, w(13, '5'), 3, 0], [8, w(13, '8'), 3, 1]];
    s.my = { SLOW, GOOD, BACK };
    // where job i's blue counter is, and whether it has left the arrows
    const at = (i, t) => { const [a, b] = [SLOW, GOOD].map(P => P.find(p => p[0] === i)); let p = null, q = 0; if (t >= b[1] - .1) { p = b; q = eio((t - b[1] + .1) / .5); } else if (t >= a[1] - .1) { p = a; q = eio((t - a[1] + .1) / .5) * (1 - eio((t - BACK) / .6)); } if (!p || q <= 0) return null; return { x: lerp(JOB[i][0], HX(p[2]), q), y: lerp(JOB[i][1], HY[p[3]], q), q }; };
    s.my.at = at;
    s.sfx.push(...SLOW.map(p => ({ n: 'slide', t: p[1], g: .3 })), ...GOOD.map(p => ({ n: 'click', t: p[1] + .3, g: .45 })), { n: 'wrong', t: w(9, 'standing'), g: .35 }, { n: 'swoop', t: BACK, g: .3 });
    const house = G(R(1.1, .8, .5, '#f1e3c6', 0, -.5, 0, .03), poly([[-.72, 0], [.72, 0], [0, .55]], .56, '#c9503c', 0, .29, 0), B(.22, .4, .05, '#7a4a2a', -.25, -.5, .26), B(.3, .28, .05, '#ffd96a!', .22, -.14, .26)); s.add(house);
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s);
      const chain = t >= w(11, 'chain') && t < w(12);
      IDS.forEach((i, n) => { const o = node[i], q = back(cl((t - Math.max(1.75, w(2, '8') - .15) - n * .07) / .3)), gone = at(i, t), lit = chain && [1, 7, 8].includes(i) && t >= w(11, String(i)) - .05; o.visible = q > 0; o.position.set(Z.X(JOB[i][0]), Z.Y(JOB[i][1] * ky), 0); o.scale.setScalar(U(45) * Math.max(.01, q) * (lit ? 1.2 : 1)); o.op = gone ? lerp(1, .25, gone.q) : chain && !lit ? .35 : 1;
        const f = fly[i]; f.visible = !!gone; if (gone) { f.position.set(Z.X(gone.x), Z.Y(gone.y * ky), .5); f.scale.setScalar(U(41)); f.op = t >= w(11) && t < w(12) ? .4 : 1; } });
      house.visible = t >= joking(s); if (house.visible) { front(house, Z.L, .76, .72, 1.5 * back(cl((t - joking(s) - .05) / .35))); house.rotation.set(.1, -.45, 0); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), tag = label(k, W, ky), { SLOW, GOOD, BACK, at } = s.my;
    const chain = t >= w(11, 'chain') && t < w(12);
    // the arrows: what has to be finished first
    DEP.forEach(([a, b], n) => { const q = past('3@wait') ? cl((t - w(3, 'wait') - n * .09) / .35) : 0; if (q <= 0) return; const [x0, y0] = W(JOB[a][0], JOB[a][1] * ky), [x1, y1] = W(JOB[b][0], JOB[b][1] * ky), d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d;
      const inChain = (a === 1 && b === 7 && t >= w(11, '7')) || (a === 7 && b === 8 && t >= w(11, '8')), stuck = a === 7 && b === 8 && t >= w(9, '8') && t < w(10, '5');
      const c = stuck ? 'r' : chain && inChain ? 'g' : '#a9b8dc'; k.arrow(x0 + ux * 50, y0 + uy * 50, x1 - ux * 52, y1 - uy * 52, c, stuck || (chain && inChain) ? 12 : 6, { k: q, a: chain && !inChain ? .25 : t >= w(8) && t < w(11) && !stuck ? .5 : 1 }); });
    for (let i = 1; i <= 8; i++) { const q = cl((t - Math.max(1.75, w(2, '8') - .15) - (i - 1) * .07) / .25); if (q <= 0) continue; const gone = at(i, t); tag(String(i), ...JOB[i], '#1a1200', { k: q, z: 54, plain: true, a: gone ? lerp(1, .5, gone.q) : 1 }); if (gone) k.tag(String(i), W(gone.x, gone.y * ky), '#06222f', { z: 50, plain: true }); }
    if (past('3@first') && t < w(4)) tag('this one first', -165, -310, 'g', { k: on('3@first', .25), z: 34 });
    // the board: one row each, one box an hour
    const q2 = cl((t - w(2, '2') + .1) / .3); if (q2 > 0) {
      ['you', 'mate'].forEach((n, j) => tag(n, -332, HY[j], 'b', { k: q2, z: 34 }));
      const hours = past('10@5') && !past('11') ? 5 : 4;
      for (let h = 0; h < hours; h++) { for (let j = 0; j < 2; j++) box2(k, ...W(HX(h) - 57, HY[j] * ky - 40), ...W(HX(h) + 57, HY[j] * ky + 40), h === 4 ? '#ff6b6b' : '#6f84b8', 4, q2 * (h === 4 ? cl((t - w(10, '5') + .3) / .3) : 1));
        if (t > w(2, 'hour') - .1) tag(`hour ${h + 1}`, HX(h), 122, h === 4 ? 'r' : 'w', { k: cl((t - w(2, 'hour') + .1 - h * .05) / .25), z: 32 }); }
    }
    // Sam's sum, then the catch
    if (past('6@4') && t < w(8)) { const q = on('6@4', .3); box2(k, ...W(HX(0) - 66, HY[0] * ky - 50), ...W(HX(3) + 66, HY[1] * ky + 50), 'g', 8, q * (1 - cl((t - w(7) - .2) / .3))); tag('4 hours?', 190, 40, 'g', { k: q, z: 46 }); }
    if (past('7@waiting') && t < w(8)) tag('nobody waiting?', 0, (HY[0] + HY[1]) / 2, 'r', { k: on('7@waiting', .3), z: 46 });
    if (past('9@waiting') && t < w(11)) tag('8 waits for 7', 190, -225, 'r', { k: on('9@waiting', .3), z: 36 });
    if (past('9@standing') && t < w(11)) tag('waiting', HX(3), HY[1], 'r', { k: on('9@standing', .25), z: 30 });
    if (past('10@5') && t < w(11)) tag('5 hours', 190, 40, 'r', { k: on('10@5', .3), z: 46 });
    if (past('11@chain') && t < w(12)) tag(past('11@slow') ? 'slow here = slow' : 'longest chain', 130, -310, 'g', { k: on('11@chain', .3), z: 36 });
    if (past('14@nobody') && t < s.u[15].s) { tag('4 hours', 190, 40, 'n', { k: on('14@nobody', .3), z: 46 }); for (let h = 0; h < 4; h++) for (let j = 0; j < 2; j++) box2(k, ...W(HX(h) - 57, HY[j] * ky - 40), ...W(HX(h) + 57, HY[j] * ky + 40), 'n', 7, on('14@nobody', .3)); }
    slide(k, L, '#ffffff', '#012169');
  },
});
// ------------------------------------------------------------------ 299 · can you still win the league. A points bar for each team, and every game left as a ball that has to go somewhere
const PX = v => -215 + (v - 77) * 66, TEAM = [['you', 80, -262], ['B', 82, -172], ['C', 80, -92], ['D', 79, -12]];
const GAMES = [['B', 'C'], ['B', 'D'], ['C', 'D']], GX = [-245, 0, 245], GY = 180, ball = (i, j) => [GX[i] + (j - 1) * 68, GY];
// which bar each of the 9 games goes to (row, block above the start). The ninth has nowhere to go
const HAND = [[2, 0], [2, 1], [2, 2], [1, 0], [3, 0], [3, 1], [3, 2], [3, 3], null];
F.QQ299 = lesson({
  skin: SK.call, n: 18, ask: 4, feats: ['Brainteasers', 'Logic games', 'Daily challenges'], mood: 'office', look: LOOK, music: 'funk*.45', cy: [960, 960, 960], y0: 968,
  facts: [['2@80', 'you', '80 pts', 'g'], ['2@3', 'games left', '3', 'g'], ['3@times', 'they play', '3 times each', 'b'], ['3@level', 'level', 'is fine', 'n']],
  work: [['6@3', 'win all 3: ', '6@83', 'you get {g|83}'], ['10@1', 'they can win 1 + ', '10@3', '3 + ', '10@4', '4'], ['11@8', 'room for {g|8 wins}'], ['13@3', 'games: 3 × 3 = ', '13@9', '{r|9}']],
  answer: ['16@no', 'No, not any more'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think', 3: 'm:think+count', 4: 'm:worry+chin', 6: 's:happy+cheer, m&l:neutral', 7: 'l:sus+chin, s:smile', 8: 's:think+shrug', 9: 'l:think+point', 10: 's:think+count', 11: 'l:happy, s:smile', 12: 's:think+scratch', 13: 'l:smug+count', 14: 's:worry', 15: 'l:flat+shrug, s:sad', 16: 'm:sad, s:sad, l:flat', 17: 's:smile+show, m&l:sus', 18: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#22403a'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const bars = TEAM.map((T_, i) => slab(i ? '#8fa0c8' : '#ffc64d')); s.add(...bars);
    const won = N(3, () => slab('#4fe08c')); s.add(...won);
    const balls = N(9, () => disc3('#ffffff', '#1c2a44')); s.add(...balls);
    // when each ball flies to its bar, and when the last one goes over the line
    const FLY = N(8, i => w(14, 'So') - .1 + i * .12), OVER = w(15, 'Whoever'); s.my = { FLY, OVER };
    s.sfx.push({ n: 'coin', t: w(6, '83'), g: .4 }, ...FLY.map(t => ({ n: 'click', t: t + .45, g: .4 })), { n: 'wrong', t: w(14, 'nowhere'), g: .35 }, { n: 'whoosh', t: OVER, g: .35 }, { n: 'thud', t: OVER + .6, g: .5 });
    const cal = G(R(1.05, 1.1, .08, '#ffffff', 0, -.55, 0, .03), B(1.05, .24, .1, '#e0483c', 0, .31, 0), texq(.95, .6, (g, a, b) => { word(g, 'next', a / 2, b * .3, b * .38, '#1c2a44'); word(g, 'year', a / 2, b * .72, b * .38, '#1c2a44'); }, 0, -.12, .06, 0, { cut: true, res: 420, glow: 1 })); s.add(cal);
    const barsAt = (i, t) => { const [, v, y] = TEAM[i], q = i ? eo((t - w(3, ['82', '80', '79'][i - 1]) + .15) / .5) : eo((t - Math.max(1.75, w(2, '80') - .2)) / .5); return [v, y, q]; };
    s.my.barsAt = barsAt;
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s);
      const Y = y => y * ky, games = t >= w(7) && t < w(9) || t >= w(12);
      TEAM.forEach((_, i) => { const [v, y, q] = barsAt(i, t); fit(bars[i], Z, ...[PX(77) - 34, Y(y) - 30, lerp(PX(77) - 34, PX(v), q), Y(y) + 30]); bars[i].op = i && t >= w(6) && t < w(7) ? .4 : 1; });
      won.forEach((o, j) => { const q = back(cl((t - w(6, '3') - j * .16) / .3)), y = Y(TEAM[0][2]); fit(o, Z, PX(80 + j) + 4, y - 30 * q, PX(80 + j) + 4 + 62 * q, y + 30 * q); });
      balls.forEach((o, n) => { const i = Math.floor(n / 3), j = n % 3, p = back(cl((t - w(3, 'all') - i * .28 - j * .08) / .3)), [bx0, by0] = ball(i, j); let x = bx0, y = Y(by0), r = 28; const h = HAND[n];
        if (h) { const q = eio((t - FLY[n]) / .55); if (q > 0) { const [, v, ty] = TEAM[h[0]]; x = lerp(x, PX(v + h[1] + .5), q); y = lerp(y, Y(ty), q) - 50 * sin(PI * q); r = lerp(28, 26, q); } }
        else { const q = eio((t - OVER - .05) / .7); if (q > 0) { x = lerp(x, PX(83.5), q); y = lerp(y, Y(TEAM[3][2]), q) - 70 * sin(PI * q); } else if (t > w(14, 'nowhere')) r = 34 + 4 * sin(t * 9); }
        o.visible = p > 0; o.position.set(Z.X(x), Z.Y(y), .5); o.scale.setScalar(U(r) * Math.max(.01, p)); o.op = games || (h ? t >= FLY[n] : t >= FLY[0]) ? 1 : .5; });
      cal.visible = t >= joking(s); if (cal.visible) { front(cal, Z.L, .76, .72, 1.45 * back(cl((t - joking(s) - .05) / .35))); cal.rotation.set(.08, -.25, -.06 + .02 * sin(t * 2)); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), tag = label(k, W, ky), { FLY, OVER, barsAt } = s.my;
    const line = (x0, y0, x1, y1, c, wd = 6, o = {}) => k.seg(...W(x0, y0 * ky), ...W(x1, y1 * ky), c, wd, o);
    // the line not to cross
    if (past('6@83')) { const q = on('6@83', .4); line(PX(83), -285, PX(83), lerp(-285, 30, q), '#ffc64d', 6, { dash: [14, 10] }); tag('83', PX(83), -305, 'g', { k: q, z: 34 }); }
    TEAM.forEach(([name, v, y], i) => { const [, , q] = barsAt(i, t); if (q <= 0) return; tag(name, -325, y, i ? 'w' : 'g', { k: cl(q * 2), z: 42 });
      // the points, just past the end of the bar
      const add = i ? FLY.filter((f, n) => HAND[n][0] === i && t >= f + .45).length + (i === 3 && t > OVER + .65 ? 1 : 0) : (t >= w(6, '83') - .05 ? 3 : 0); const slot = i && t >= w(9, 'before') && t < FLY[0]; const x = PX(Math.max(83, v + add)) + 46;
      tag(String(v + add), x, y, (i === 3 && t > OVER + .65) ? 'r' : !i && add ? 'g' : 'w', { k: cl(q * 2 - .6), z: 44 }); });
    // your three games, still to be played
    for (let j = 0; j < 3; j++) if (past('2@3') && t < w(6, '3') + j * .16) box2(k, ...W(PX(80 + j) + 5, TEAM[0][2] * ky - 28), ...W(PX(80 + j) + 62, TEAM[0][2] * ky + 28), 'g', 4, cl((t - w(2, '3') - j * .1) / .25));
    for (let j = 0; j < 3; j++) if (past('2@3') && t < w(6, '3') + j * .16) tag('?', PX(80 + j) + 34, TEAM[0][2], 'g', { k: cl((t - w(2, '3') - j * .1) / .25), z: 34, plain: true });
    if (past('2@win') && t < w(3)) tag('1 win = 1 point', 60, -190, 'g', { k: on('2@win', .3), z: 40 });
    if (past('6@nobody') && t < w(7)) tag('top!', PX(83) + 140, -262, 'n', { k: on('6@nobody', .3), z: 44 });
    // room left under the line: 1, 3 and 4
    [[1, 1, '82'], [2, 3, '80'], [3, 4, '79']].forEach(([i, room, word_]) => { const [, v, y] = TEAM[i]; if (!past('9@before')) return; const a = on('9@before', .3); for (let j = 0; j < room; j++) if (t < FLY[HAND.findIndex(h => h && h[0] === i && h[1] === j)] + .45) box2(k, ...W(PX(v + j) + 5, y * ky - 28), ...W(PX(v + j) + 61, y * ky + 28), '#ffffff', 4, a); const said = w(10, word_); if (t >= said && t < FLY[0]) tag(`+${room}`, PX(83) + 130, y, 'n', { k: cl((t - w(10, String(room))) / .25), z: 40 }); });
    // the games still to be played between them
    GAMES.forEach(([a, b], i) => { const p = cl((t - w(3, 'all') - i * .28) / .3); if (p <= 0) return; tag(`${a} v ${b}`, GX[i], GY + 68, 'w', { k: p, z: 32 }); });
    if (past('3@draws') && t < w(3, 'level')) tag('no draws: someone wins', 0, 100, 'w', { k: on('3@draws', .3), z: 36 });
    if (past('3@level') && t < w(4)) tag('finishing level is fine', 0, 100, 'n', { k: on('3@level', .3), z: 36 });
    if (past('7@win') && t < w(9)) tag('every game gives 1 win', 0, 100, 'g', { k: on('7@win', .3), z: 36 });
    if (past('11@8') && t < w(12)) tag('1 + 3 + 4 = 8', 0, 100, 'n', { k: on('11@8', .3), z: 46 });
    if (past('12@games') && t < FLY[0]) { tag(past('13@9') ? '3 × 3 = 9 wins' : 'how many games?', 0, 100, 'g', { k: on('12@games', .3), z: 46 }); if (past('13@9')) for (let n = 0; n < 9; n++) k.tag(String(n + 1), W(...((p) => [p[0], p[1] * ky])(ball(Math.floor(n / 3), n % 3))), '#1c2a44', { z: 34, plain: true, k: cl((t - w(13, '9') - n * .04) / .2) }); }
    if (past('14@nowhere') && t < OVER) tag('1 left over', 185, 100, 'r', { k: on('14@nowhere', .3), z: 42 });
    if (t > OVER + .6 && t < s.u[16].s) tag('above you!', PX(83) + 30, 72, 'r', { k: cl((t - OVER - .6) / .3), z: 40 });
    slide(k, L, '#ffffff', '#003b70');
  },
});
// ------------------------------------------------------------------ 300 · what should you hire. Four foods, four machines, and two money bars
// food: [x, name, price]. machine: [x, name, cost]
const FOOD = [[-235, 'brisket', 9], [-55, 'burgers', 5], [115, 'pizza', 7], [285, 'ice cream', 4]], KIT = [[-285, 'smoker', 6], [-105, 'grill', 3], [115, 'oven', 5], [285, 'freezer', 6]];
const NEED = [[0, 0], [0, 1], [1, 1], [2, 2], [3, 3]], FY = -222, KY = 30, MX = v => -262 + v * 27;
const foods = () => [
  G(R(.95, .46, .6, '#6b2f22', 0, -.23, 0, .14), R(.97, .16, .62, '#2b1712', 0, .12, 0, .07), B(.05, .4, .63, '#d9785f', -.2, -.2, 0), B(.05, .4, .63, '#d9785f', .15, -.2, 0)),
  G(R(.9, .22, .7, '#e0a14c', 0, .14, 0, .1), R(.98, .07, .76, '#57b848', 0, .06, 0, .03), R(.9, .16, .7, '#6b3a22', 0, -.11, 0, .06), R(.94, .06, .72, '#ffd23c', 0, .02, 0, .02), R(.9, .18, .7, '#d28f3c', 0, -.31, 0, .07)),
  G(C(.56, .56, .09, '#e0a14c', 0, 0, 0, 32).rx(PI / 2), C(.47, .47, .11, '#f6c445', 0, 0, 0, 32).rx(PI / 2), ...[[-.2, .18], [.2, .14], [0, -.2], [-.24, -.14], [.24, -.18]].map(([x, y]) => S(.085, '#c9382c', x, y, .09))),
  G(poly([[-.27, 0], [.27, 0], [0, -.62]], .3, '#d99a4a'), S(.3, '#ff9fc0', 0, .12, 0), S(.22, '#fff2d8', 0, .42, 0))];
const machines = () => [
  G(C(.36, .36, .95, '#3b4048', 0, 0, 0, 24).rz(PI / 2).at(.47, 0, 0), B(.14, .46, .14, '#22262c', .28, .26, 0), B(.08, .34, .08, '#22262c', -.3, -.62, .1), B(.08, .34, .08, '#22262c', .3, -.62, .1), B(.3, .06, .08, '#ffc64d', 0, -.06, .37)),
  G(R(1, .34, .6, '#c2473a', 0, -.2, 0, .08), ...N(5, i => B(.05, .06, .62, '#dfe5f2', -.36 + i * .18, .16, 0)), B(.08, .4, .08, '#3b4048', -.36, -.6, .2), B(.08, .4, .08, '#3b4048', .36, -.6, .2)),
  G(R(.95, .85, .55, '#aeb8cc', 0, -.45, 0, .06), B(.66, .44, .05, '#ff8a3c!', 0, -.33, .29), B(.6, .06, .07, '#2b3346', 0, .17, .31), ...[-1, 0, 1].map(i => S(.05, '#2b3346', i * .22, .29, .29))),
  G(R(1, .7, .55, '#eef4ff', 0, -.45, 0, .07), R(1.04, .16, .6, '#9fc4ff', 0, .25, 0, .05), B(.3, .06, .08, '#2b3346', 0, .12, .32), ...[0, PI / 3, -PI / 3].map(a => B(.32, .045, .04, '#4a9cff', 0, -.14, .3).rz(a)))];
F.QQ300 = lesson({
  skin: SK.call, n: 17, ask: 4, feats: ['Brainteasers', 'Interview questions', 'Mental maths'], mood: 'office', look: LOOK, music: 'western*.45', cy: [960, 960, 960], y0: 968,
  facts: [['2@4', 'you can sell', '4 things', 'g'], ['2@equipment', 'first', 'hire the kit', 'r']],
  work: [['7@£6', 'brisket: 9 − 6 − 3 = ', '7@spend', '{r|0}'], ['10@Burgers', 'burgers: grill is paid, ', '10@£5', '{g|+5}'], ['13@7', 'pizza: 7 − 5 = ', '13@2', '{g|+2}'], ['14@4', 'ice cream: 4 − 6, ', '14@leave', '{r|leave it}']],
  answer: ['15@£7', '£7: brisket, burgers, pizza'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy+show', 3: 'm:think', 4: 'm:think+chin', 6: 's:happy+point, m&l:neutral', 7: 'l:sus+chin, s:worry', 8: 's:flat+shrug', 9: 'l:happy+point', 10: 's:happy', 11: 'l:smug', 12: 's:think+chin', 13: 'l:happy+count', 14: 's:think, l:smile', 15: 'm:happy, l:happy, s:happy', 16: 's:sweat+shrug, m&l:sus', 17: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#3a2a3e'); const w = (n, q, o = 0) => s.wt(n, q) + o; const fd = foods(), mc = machines(); s.add(...fd, ...mc);
    // when each food is taken and each machine hired
    const TAKE = [w(7, 'So'), w(10, 'Burgers'), w(13, '7'), 1e9], HIRE = [w(7, '£6'), w(7, '£3'), w(13, '£5'), 1e9];
    // which food and machine are being talked about: [from, foods, machines]
    const F_ = [[0, [0, 1, 2, 3], [0, 1, 2, 3]], [w(6) - .1, [0], []], [w(7), [0], [0, 1]], [w(9, 'But'), [1], [1]], [w(12) - .1, [2], [2]], [w(14) - .1, [3], [3]], [w(15) - .1, [0, 1, 2], [0, 1, 2]]];
    s.my = { TAKE, HIRE, F_ }; s.my.now = t => [...F_].reverse().find(f => t >= f[0]) || F_[0];
    s.sfx.push({ n: 'coin', t: w(7, '9'), g: .4 }, { n: 'coin', t: w(10, '£5'), g: .4 }, { n: 'coin', t: w(13, '7'), g: .4 }, { n: 'wrong', t: w(14, 'leave'), g: .3 });
    const money = [slab('#4fe08c'), slab('#4fe08c'), slab('#4fe08c'), slab('#ff6b5a'), slab('#ff6b5a'), slab('#ff6b5a')]; s.add(...money);
    const pan = G(C(.62, .5, .18, '#2b3040', 0, -.09, 0, 28), C(.52, .52, .02, '#4a5266', 0, .09, 0, 28), B(.75, .09, .14, '#7a4a2a', .93, -.03, 0), R(.55, .2, .4, '#15100e', 0, .09, 0, .1)); const smoke = N(5, () => S(.16, '#cfd4e0')); s.add(pan, ...smoke);
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s), [, fo, ma] = s.my.now(t), done = t >= w(15) - .1;
      fd.forEach((o, i) => { const q = back(cl((t - Math.max(1.75, w(2, '4') - .2) - i * .1) / .3)), on = fo.includes(i); o.visible = q > 0; o.position.set(Z.X(FOOD[i][0]), Z.Y(FY * ky), .4); o.scale.setScalar(U(i === 3 ? 112 : 130) * Math.max(.01, q) * (on && t >= w(6) && !done ? 1.14 : 1)); o.rotation.set(.3, .25 * sin(t * .8 + i), 0); o.op = on ? 1 : .28; });
      mc.forEach((o, i) => { const q = back(cl((t - w(2, 'equipment') + .2 - i * .1) / .3)), on = ma.includes(i); o.visible = q > 0; o.position.set(Z.X(KIT[i][0]), Z.Y(KY * ky), .4); o.scale.setScalar(U(116) * Math.max(.01, q)); o.rotation.set(.22, -.28, 0); o.op = on ? 1 : .28; });
      // what comes in and what goes out, one block for each thing
      const blocks = [[0, 9, w(7, '9'), 188], [9, 14, w(10, '£5'), 188], [14, 21, w(13, '7'), 188], [0, 6, w(7, '£6'), 282], [6, 9, w(7, '£3'), 282], [9, 14, w(13, '£5'), 282]];
      money.forEach((o, i) => { const [a, b, t0, y] = blocks[i], q = eo((t - t0) / .45); fit(o, Z, MX(a) + 2, y * ky - 28, lerp(MX(a) + 2, MX(b) - 2, q), y * ky + 28); if (t < t0) o.visible = false; });
      const j = joking(s); pan.visible = t >= j; if (pan.visible) { front(pan, Z.L, .62, .74, 1.35 * back(cl((t - j - .05) / .35))); pan.rotation.set(.55, -.2, .08); }
      smoke.forEach((o, i) => { const p = ((t - j) * .55 + i / 5) % 1; o.visible = t >= j + .2; if (o.visible) { front(o, Z.L, .62 + .05 * sin(p * 7 + i), .7 - .3 * p, .6 + 1.3 * p, 7.3); o.op = .75 * (1 - p); } });
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), tag = label(k, W, ky), { TAKE, HIRE } = s.my, [, fo, ma] = s.my.now(t), done = t >= w(15) - .1;
    const PRICE = [w(3, '£9'), w(3, '£5'), w(3, '£7'), w(3, '£4')];
    // the lines: what each food needs
    NEED.forEach(([f, m], n) => { const q = past('3@lines') ? eo((t - w(3, 'lines') - n * .08) / .4) : 0; if (q <= 0) return; const lit = t >= w(6) && fo.includes(f) && ma.includes(m), x0 = FOOD[f][0] + (f === 0 ? (m ? 25 : -25) : 0), y0 = (FY + 116), x1 = KIT[m][0] + (m === 1 ? (f ? 20 : -20) : 0), y1 = KY - 74; k.seg(...W(x0, y0 * ky), ...W(lerp(x0, x1, q), lerp(y0, y1, q) * ky), lit ? 'g' : '#a9b8dc', lit ? 11 : 6, { a: lit || t < w(6) ? 1 : .2 }); });
    FOOD.forEach(([x, name, p], i) => { if (t < w(2, '4') - .2) return; const a = fo.includes(i) ? 1 : .35, q = cl((t - w(2, '4') + .2 - i * .1) / .25); tag(name, x, FY - 90, 'w', { k: q, a, z: 37 }); if (t >= PRICE[i]) tag(`£${p}`, x, FY + 88, 'n', { k: cl((t - PRICE[i]) / .25), a, z: 42 }); });
    KIT.forEach(([x, name, c], i) => { const q = cl((t - w(2, 'equipment') + .1 - i * .1) / .25); if (q <= 0) return; const a = ma.includes(i) ? 1 : .35; tag(`${name} £${c}`, x + (i === 3 ? -14 : i === 2 ? -6 : 0), KY + 90, t >= HIRE[i] ? 'g' : 'w', { k: q, a, z: 33 }); if (t >= HIRE[i] + .2) k.tick(...W(x + 62, (KY - 52) * ky), 17, 'n', cl((t - HIRE[i] - .2) / .3), 9); });
    FOOD.forEach(([x], i) => { if (t >= TAKE[i] + .3) k.tick(...W(x + 62, (FY - 40) * ky), 17, 'n', cl((t - TAKE[i] - .3) / .3), 9); });
    if (past('14@leave')) k.cross(...W(FOOD[3][0] + 62, (FY - 40) * ky), 17, 'r', on('14@leave', .3), 10);
    // the money bars
    if (past('7@smoker')) { tag('make', -325, 188, 'n', { k: on('7@smoker', .3), z: 30 }); tag('spend', -325, 282, 'r', { k: on('7@smoker', .3), z: 30 });
      [[9, w(7, '9'), 0, 188, 9], [5, w(10, '£5'), 9, 188, 5], [7, w(13, '7'), 14, 188, 7], [6, w(7, '£6'), 0, 282, 6], [3, w(7, '£3'), 6, 282, 3], [5, w(13, '£5'), 9, 282, 5]].forEach(([n, t0, a, y, v]) => { if (t > t0 + .15) k.tag(`£${v}`, W(MX(a + n / 2), y * ky), '#08140c', { z: 34, plain: true, k: cl((t - t0 - .15) / .25) }); }); }
    const mid = (str, c, t0, t1) => { if (t >= t0 && t < t1) tag(str, 215, 282, c, { k: cl((t - t0) / .3), z: 40 }); };
    mid('left: £0', 'r', w(8, 'pointless'), w(9, 'But')); mid('left: £5', 'n', w(11, 'free'), w(13, '2')); mid('left: £7', 'n', w(13, '2'), s.u[15].s);
    if (past('10@hire') && t < w(12)) tag('£0 extra', MX(12.6), 282, 'g', { k: on('10@hire', .3), z: 36 });
    if (past('14@£6') && t < w(15)) tag('4 − 6 = −2', 215, 235, 'r', { k: on('14@£6', .3), z: 32 });
    slide(k, L, '#ffffff', '#1d3557');
  },
});
// ------------------------------------------------------------------ 378 · one bad day forgiven. Ten days as bars, and two running totals under them
const DAY = [4, 3, -3, 2, 7, 3, 9, -7, 6, -6], RUN = [4, 7, 4, 6, 13, 16, 25, 18, 24, 18], DX = i => -242 + i * 62, BASE = -88, UNIT = 19, ROW = [186, 274];
F.QQ378 = lesson({
  skin: SK.call, n: 17, ask: 4, feats: ['Brainteasers', 'Interview questions', 'Timed OA prep'], mood: 'office', look: LOOK, music: 'techno*.4', cy: [960, 960, 960], y0: 968,
  facts: [['2@10', 'days', '10', 'g'], ['3@gaps', 'pick a run', 'no gaps', 'b'], ['3@cross', 'cross out', '1 bad day', 'r']],
  work: [['9@4', 'none crossed out: up to ', '9@25', '25'], ['10@7', 'take the −7: down to ', '10@18', '{r|18}'], ['11@cross', 'cross the −7 out: ', '11@25', 'stays {g|25}'], ['12@6', 'then +6: ', '12@31', '{g|31}']],
  answer: ['15@31', '31: day 1 to day 9'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think', 3: 'm:happy+count', 4: 'm:think+chin', 6: 's:smug+point, m&l:neutral', 7: 'l:sus+chin, s:flat', 8: 'l:happy+show', 9: 's:happy+count', 10: 'l:flat+point, s:worry', 11: 's:happy', 12: 'l:happy', 13: 's:think+stop', 14: 'l:smug', 15: 'm:happy, l:happy, s:happy', 16: 's:smug+show, m&l:sus', 17: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#233047'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const bars = DAY.map(v => slab(v > 0 ? '#4fe08c' : '#ff6b5a')); s.add(...bars);
    // when each running total is written
    const T1 = [w(9, '4'), w(9, '7'), w(9, '4#2'), w(9, '6'), w(9, '13'), w(9, '16'), w(9, '25'), w(10, '18'), w(12, '31') + .45, w(13, '6') + .35];
    const T2 = { 7: w(11, '25') - .25, 8: w(12, '31') - .1, 9: w(13, '6') + .1 }; s.my = { T1, T2 };
    s.sfx.push(...T1.slice(0, 7).map(t => ({ n: 'pop', t, g: .25 })), { n: 'thud', t: w(10, '18'), g: .4 }, { n: 'coin', t: T2[8], g: .5 });
    const cal = G(R(1.2, 1.15, .08, '#ffffff', 0, -.58, 0, .03), B(1.2, .24, .1, '#e0483c', 0, .32, 0), texq(1.1, .7, (g, a, b) => { word(g, 'Monday', a / 2, b * .5, b * .34, '#1c2a44'); g.strokeStyle = '#e0483c'; g.lineWidth = b * .09; g.beginPath(); g.moveTo(a * .1, b * .15); g.lineTo(a * .9, b * .85); g.moveTo(a * .9, b * .15); g.lineTo(a * .1, b * .85); g.stroke(); }, 0, -.13, .06, 0, { cut: true, res: 420, glow: 1 })); s.add(cal);
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s);
      // which day is being talked about
      const F_ = t >= w(6, 'worst') && t < w(7) ? [7] : t >= w(9) && t < w(10) ? [s.my.T1.slice(0, 7).filter(q => t >= q - .05).length - 1] : t >= w(10) && t < w(12) ? [7] : t >= w(12) && t < w(13) ? [8] : t >= w(13) && t < w(14) ? [9] : null;
      DAY.forEach((v, i) => { const q = back(cl((t - Math.max(1.75, w(2, '10') - .25) - i * .07) / .3)), a = BASE * ky, b = a - v * UNIT * ky * q; fit(bars[i], Z, DX(i) - 25, Math.min(a, b), DX(i) + 25, Math.max(a, b)); if (q <= 0) bars[i].visible = false; bars[i].op = F_ && !F_.includes(i) ? .35 : t >= w(2, 'made') && t < w(2, 'lost') && v < 0 || t >= w(2, 'lost') && t < w(3) && v > 0 ? .3 : 1; });
      cal.visible = t >= joking(s); if (cal.visible) { front(cal, Z.L, .76, .72, 1.4 * back(cl((t - joking(s) - .05) / .35))); cal.rotation.set(.08, -.25, -.05 + .02 * sin(t * 2)); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), tag = label(k, W, ky), { T1, T2 } = s.my;
    const tip = i => (BASE - DAY[i] * UNIT) * ky + (DAY[i] > 0 ? -30 : 30);
    k.seg(...W(-275, BASE * ky), ...W(350, BASE * ky), '#a9b8dc', 4, { a: cl((t - 1.9) / .3), casing: null });
    DAY.forEach((v, i) => { const t0 = Math.max(1.75, w(2, '10') - .25) + i * .07; if (t < t0) return; k.tag(v > 0 ? `${v}` : `−${-v}`, W(DX(i), tip(i)), v > 0 ? 'n' : 'r', { z: 38, k: cl((t - t0 - .1) / .25) }); tag(String(i + 1), DX(i), 112, 's', { z: 30, plain: true, k: cl((t - t0) / .25) }); });
    tag('day', -320, 112, 's', { z: 30, plain: true, k: cl((t - w(2, '10')) / .3) });
    const run = (a, b, c, q, str, yy = 140, al = 1) => { if (q <= 0 || al <= 0) return; const x0 = DX(a) - 28, x1 = lerp(x0, DX(b) + 28, eo(q)); for (const [p0, p1] of [[[x0, yy], [x1, yy]], [[x0, yy - 14], [x0, yy + 2]], [[x1, yy - 14], [x1, yy + 2]]]) k.seg(...W(p0[0], p0[1] * ky), ...W(p1[0], p1[1] * ky), c, 7, { a: al }); if (str) tag(str, (DX(a) + DX(b)) / 2, yy + 36, c, { k: q, a: al, z: 34 }); };
    const cross = (i, q, a = 1) => { if (q <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; k.cross(...W(DX(i), (BASE - DAY[i] * UNIT / 2) * ky), 30, '#ffffff', q, 11); g.restore(); };
    // the rules, shown once on an example run
    if (past('3@run') && t < w(4)) { run(1, 5, 'b', on('3@run', .5), past('3@gaps') ? 'no gaps' : 'a run of days'); if (past('3@cross')) cross(2, on('3@cross', .3)); }
    // Sam's idea: the worst day of all
    if (past('6@worst') && t < w(7, 'picking')) cross(7, on('6@worst', .4), 1 - cl((t - w(7, 'know')) / .4));
    if (past('7@days') && t < w(8)) { const q = .5 + .5 * sin((t - w(7, 'days')) * 2.6), a = Math.round(q * 4); run(a, a + 5, 'g', 1, 'which days?'); }
    // the two totals
    if (past('8@2')) { const q = on('8@2', .3); [['0 out', 'w'], ['1 out', 'g']].forEach(([n, c], j) => { const hot = t < w(8, 'crossed') || t >= w(12) ? 1 : j === 0 ? (t < w(8, 'And') || (t >= w(9) && t < w(11)) ? 1 : .35) : (t >= w(8, 'And') && t < w(9) || t >= w(11) ? 1 : .35); tag(n, -322, ROW[j], c, { k: j ? cl((t - w(8, 'And')) / .3) : cl((t - w(8, 'One')) / .3), z: 32, a: hot }); for (let i = 0; i < 10; i++) if (!j || i >= 7) box2(k, ...W(DX(i) - 28, ROW[j] * ky - 32), ...W(DX(i) + 28, ROW[j] * ky + 32), '#56688f', 3, q * hot); }); }
    T1.forEach((t0, i) => { if (t < t0) return; const now = i < 7 ? t < (T1[i + 1] ?? 1e9) && t < w(10) : i === 7 && t < w(11); tag(String(RUN[i]), DX(i), ROW[0], i === 7 ? 'r' : now ? 'g' : 'w', { k: cl((t - t0) / .25), z: 37, a: t >= w(11) && t < w(12) && i !== 6 ? .45 : 1 }); });
    for (const [i, v] of [[7, 25], [8, 31], [9, 25]]) if (t >= T2[i]) tag(String(v), DX(i), ROW[1], i === 8 ? 'g' : 'w', { k: cl((t - T2[i]) / .25), z: i === 8 && t >= w(14) ? 44 : 37 });
    // crossing out the −7: the 25 from before it comes straight down
    if (past('11@cross')) cross(7, on('11@cross', .3));
    if (past('11@stays') && t < w(12)) k.arrow(...W(DX(6) + 6, ROW[0] * ky + 34), ...W(DX(7) - 30, ROW[1] * ky - 8), 'g', 9, { k: on('11@stays', .4) });
    if (past('12@6') && t < w(13)) k.arrow(...W(DX(7) + 6, ROW[1] * ky - 40), ...W(DX(8) - 4, ROW[1] * ky - 40), 'g', 8, { k: on('12@6', .3), h: 18 });
    if (past('13@stop') && t < w(14)) tag('stop', DX(9), -268, 'r', { k: on('13@stop', .25), z: 36 });
    if (past('14@31')) box2(k, ...W(DX(8) - 32, ROW[1] * ky - 36), ...W(DX(8) + 32, ROW[1] * ky + 36), 'g', 8, on('14@31', .3));
    if (past('15@Start')) run(0, 8, 'g', on('15@Start', .6), '', 140);
    slide(k, L, '#ffffff', '#00395d');
  },
});
export default F;
