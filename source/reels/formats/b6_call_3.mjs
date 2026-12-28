// Video call, b3 batch: QQ296 one change of planes, QQ145 paying exactly, QQ190 three busy shifts. Header as in b6_call_1.mjs; Sam gets the big window. Runs on core/lesson.mjs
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
const span = (t, a, b, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// a value that moves through keys [[when, value], ...], each move taking d seconds
const track = (t, K, d = .35) => K.reduce((v, [w, to], i) => i && t > w ? lerp(v, to, eio((t - w) / d)) : v, K[0][1]);
const stretch = s => 1 + .5 * cl((layout(s, s.now_, 968).h - 658) / 496);
const disc3 = (c, rim) => G(C(1, 1, .24, rim, 0, 0, 0, 36).rx(PI / 2).at(0, 0, -.12), C(.82, .82, .27, c, 0, 0, 0, 36).rx(PI / 2).at(0, 0, -.135));
const ringAt = (k, x, y, r, c, w, a) => { if (a <= 0) return; const { g } = k; g.save(); g.globalAlpha *= a; g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore(); };
const rrect = (k, x0, y0, x1, y1, r, fill, stroke, w = 7, a = 1) => { if (a <= 0) return; const { g } = k; g.save(); g.globalAlpha *= a; g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); } g.restore(); };
// ------------------------------------------------------------------ 296 · one change only. A route map: five airports, one-way flights, a plane that flies what is being talked about
const AIR = { H: [-300, 0], R: [-125, -180], P: [135, -180], S: [5, 170], M: [300, 0] };
const LEG = { a: ['H', 'R', 88, [-268, -122]], b: ['R', 'P', 43, [5, -224]], c: ['P', 'M', 91, [272, -122]], d: ['H', 'S', 106, [-170, 142]], e: ['S', 'M', 184, [186, 142]] };
const NR = 52;
const planeIcon = (k, x, y, ang, sz, a = 1, c = '#ffffff') => { if (a <= 0) return; const { g } = k; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(ang); g.scale(sz, sz); g.beginPath(); [[34, 0], [22, -7], [6, -7], [-8, -32], [-17, -32], [-10, -7], [-24, -6], [-31, -17], [-37, -17], [-33, 0], [-37, 17], [-31, 17], [-24, 6], [-10, 7], [-17, 32], [-8, 32], [6, 7], [22, 7]].forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = '#0c1322'; g.stroke(); g.fillStyle = c; g.fill(); g.restore(); };
F.QQ296 = lesson({
  skin: SK.call, n: 18, ask: 4, feats: ['Brainteasers', 'Interview questions', 'Logic games'], mood: 'office', look: LOOK, music: 'quirky*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@home', 'fly to', 'home', 'g'], ['2@once', 'changes', '1 at most', 'r'], ['3@one', 'flights', 'one way', 'b']],
  work: [['6@88', '88 + 43 + 91', '6@£222', ' = £222', '7@changes', ': {r|2 changes}'], ['10@£88', '1 flight: R {g|£88}', '10@£106', ', S {g|£106}'], ['12@P', 'R: only to P', '13@£184', ', S: home {g|£184}'], ['14@106', '106 + 184', '14@£290', ' = {n|£290}']],
  answer: ['16@£290', 'cheapest way: £290'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:worry, m:think@once', 3: 'm:think', 4: 'm:think+chin', 6: 's:happy+point, l&m:neutral', 7: 'l:sus+chin, s:think', 8: 's:sad+scratch', 9: 'l:happy+rest, s:think', 10: 's:think, l:happy', 11: 'l:happy, s:think', 12: 's:sad', 13: 'l:happy, s:happy', 14: 's:happy+count', 15: 'l:think, s:sad', 16: 'm:happy, l:happy, s:happy', 17: 's:happy+show, m&l:sus', 18: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#24324a'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const nodes = Object.keys(AIR).map(id => { const o = disc3(id === 'M' ? '#2f8f5b' : id === 'H' ? '#4263ff' : '#44598a', '#c9d6f5'); s.add(o); return [id, o]; });
    const house = G(B(.9, .62, .2, '#ffffff', 0, -.55, 0), poly([[-.68, .06], [.68, .06], [0, .66]], .2, '#ff7a59', 0, 0, 0), B(.24, .36, .22, '#2f5fd0', 0, -.55, .02)); s.add(house);
    const you = G(S(.23, '#c98b62', 0, .38, 0), R(.5, .56, .2, '#ffc64d', 0, -.42, 0, .14), R(.3, .26, .22, '#e0457b', .42, -.48, .05, .04), T(.08, .025, '#e0457b', .42, -.2, .05, 16, {}, PI)); s.add(you);
    const bag = G(R(1.5, 1.05, .45, '#e0457b', 0, -.55, 0, .14), R(.16, 1.07, .47, '#ffc64d', -.4, -.56, 0, .04), R(.16, 1.07, .47, '#ffc64d', .4, -.56, 0, .04), T(.26, .065, '#f4f6ff', 0, .5, 0, 24, {}, PI)); s.add(bag);
    // flights: [from when, leg, seconds in the air]
    s.fly = [[w(6, '88') - .05, 'a', .55], [w(6, '43') - .1, 'b', .55], [w(6, '91') - .1, 'c', .6], [w(10, '£88') - .1, 'a', .8], [w(10, '£106') - .1, 'd', .8], [w(12, 'goes'), 'b', .8], [w(13, 'S') - .05, 'e', 1.0], [w(14, '106'), 'd', .7], [w(14, '184') - .1, 'e', .8]];
    // which flights are lit, from when
    s.lit = [[0, 'abcde'], [w(6), ''], [w(6, '88') - .05, 'a'], [w(6, '43') - .1, 'ab'], [w(6, '91') - .1, 'abc'], [w(9), ''], [w(9, 'just'), 'ad'], [w(10, '£88') - .15, 'a'], [w(10, '£106') - .15, 'ad'], [w(11), 'ad'], [w(11, 'Which') - .1, ''], [w(12, 'goes'), 'b'], [w(13), 'e'], [w(14, '106') - .05, 'd'], [w(14, '184') - .1, 'de'], [w(15), 'abcde']];
    s.sfx.push(...s.fly.map(f => ({ n: 'whoosh', t: f[0], g: .3 })), { n: 'wrong', t: w(7, 'changes') + .25, g: .35 }, { n: 'wrong', t: w(12, 'P') + .15, g: .25 });
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s), on = cl((t - 1.55) / .35);
      nodes.forEach(([id, o], i) => { const [x, y] = AIR[id]; o.visible = on > 0; o.position.set(Z.X(x), Z.Y(y * ky), 0); o.scale.setScalar(U(NR) * Math.max(.01, back(cl((t - 1.55 - i * .08) / .35)))); });
      house.visible = t > 1.9; house.position.set(Z.X(AIR.M[0]), Z.Y(AIR.M[1] * ky - 2), .4); house.scale.setScalar(U(38) * Math.max(.01, back(cl((t - 1.9) / .35))));
      you.visible = t > 1.9; const sh = span(t, w(2, 'stuck'), w(2, 'need')); you.position.set(Z.X(AIR.H[0] - 4) + .05 * sin(t * 30) * sh, Z.Y(AIR.H[1] * ky + 4), .4); you.scale.setScalar(U(48) * Math.max(.01, back(cl((t - 1.9) / .35))));
      const j = joking(s); bag.visible = t >= j; if (bag.visible) { front(bag, Z.L, .52, .74, 1.3 * back(cl((t - j - .1) / .5)), 7); bag.rotation.set(.12, -.3 + .05 * sin(t * 1.7), .02 * sin(t * 2.3)); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, Z = geo(s, t), { L, W } = Z; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), vis = cl((t - 2.05) / .3);
    const N_ = id => W(AIR[id][0], AIR[id][1] * ky), at_ = (p, q = 0) => W(p[0], p[1] * ky + q);
    let lit = s.lit[0][1]; for (const [when, l] of s.lit) if (t >= when) lit = l;
    if (vis > 0) {
      const top = 'abc', allEnd = past(15);
      Object.entries(LEG).forEach(([id, [f, to, price, lp]]) => {
        const A = N_(f), B_ = N_(to), dx = B_[0] - A[0], dy = B_[1] - A[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, on_ = lit.includes(id), a = vis * (on_ ? 1 : .26);
        const col = !on_ || !past(6) || past(9) && !allEnd && !past(14) ? (on_ && past(9) ? 'g' : '#aebbe0') : allEnd ? (top.includes(id) ? 'r' : 'n') : past(14) ? 'n' : 'g';
        const aa = allEnd && top.includes(id) ? vis * .5 : a;
        k.arrow(A[0] + ux * (NR + 8), A[1] + uy * (NR + 8), B_[0] - ux * (NR + 8), B_[1] - uy * (NR + 8), col, on_ && past(6) ? 11 : 8, { a: aa, h: 30 });
        // the price, beside its flight
        const q = cl((t - w(3, 'cost') - 'abcde'.indexOf(id) * .09) / .3); if (q > 0) k.tag(`£${price}`, at_(lp), on_ && past(6) ? (allEnd ? (top.includes(id) ? 'r' : 'n') : 'g') : 'w', { k: q, z: 46, a: on_ ? 1 : .42 });
        // they only go one way
        const u = (t - w(3, 'one') + .05 - 'abcde'.indexOf(id) * .07) / .9; if (u > 0 && u < 1) planeIcon(k, lerp(A[0], B_[0], eio(u)), lerp(A[1], B_[1], eio(u)), Math.atan2(dy, dx), 1, 1);
      });
      // the plane that is being talked about
      let cur = null; for (const f of s.fly) if (t >= f[0]) cur = f; if (cur) { const [t0, id, d] = cur, [f, to] = LEG[id], A = N_(f), B_ = N_(to), q = eio((t - t0) / d), fade = 1 - cl((t - t0 - d - .35) / .2); planeIcon(k, lerp(A[0], B_[0], lerp(.14, .84, q)), lerp(A[1], B_[1], lerp(.14, .84, q)), Math.atan2(B_[1] - A[1], B_[0] - A[0]), 1.15, fade); }
      for (const id of 'RSP') word(g, id, ...N_(id), 52, '#ffffff');
      const nm = (str, id, c, a = 1) => k.tag(str, at_(AIR[id], NR + 38), c, { z: 40, k: cl((t - 2.3) / .3), a });
      nm('you', 'H', 'b'); nm('home', 'M', 'n');
      // ring what is named
      const ring = (id, t0, t1, c = '#ffc64d') => { const a = span(t, t0, t1, .2); ringAt(k, ...N_(id), NR + 9 + 4 * sin(t * 7), c, 8, a); };
      ring('H', w(2, 'stuck'), w(2, 'fly')); ring('M', w(2, 'home'), w(2, 'But'), '#4fe08c'); ring('H', w(9, 'each'), w(11)); ring('R', w(10, 'R'), w(10, 'and')); ring('S', w(10, 'S'), w(11)); ring('R', w(11, 'Which'), w(12, 'goes')); ring('S', w(11, 'Which'), w(12)); ring('M', w(11, 'home'), w(12), '#4fe08c'); ring('P', w(12, 'P'), w(13), '#ff7676'); ring('S', w(13, 'S'), w(13, "That's")); ring('M', w(13, "That's"), w(14), '#4fe08c');
    }
    // one change: two flights with one stop between them
    const demo = span(t, w(2, 'change') - .15, s.M.q - .2, .3); if (demo > 0) { const y = 262 * ky + 30, q = eio((t - w(2, 'change')) / 1.3); g.save(); g.globalAlpha *= demo; rrect(k, ...W(-250, y - 66), ...W(250, y + 104), 30, '#141d33', '#5a6fa8', 4); const P0 = W(-180, y), P1 = W(0, y), P2 = W(180, y); k.arrow(P0[0] + 20, P0[1], P1[0] - 28, P1[1], '#aebbe0', 8); k.arrow(P1[0] + 26, P1[1], P2[0] - 8, P2[1], '#aebbe0', 8); ringAt(k, ...P1, 20, '#ff7676', 9, 1); ringAt(k, ...P0, 12, '#ffffff', 8, 1); ringAt(k, ...P2, 12, '#ffffff', 8, 1); const x = q < .5 ? lerp(-170, -30, q * 2) : lerp(34, 170, q * 2 - 1); planeIcon(k, ...W(x, y - 32), 0, .9); word(g, '1 change', ...W(0, y + 62), 46, '#ff9b9b'); g.restore(); }
    // ---- the totals go in the middle of the map
    const mid = (str, y, c, t0, t1, z = 58) => { const a = span(t, t0, t1, .22); if (a > 0) k.tag(str, W(0, y), c, { z, k: cl((t - t0) / .25), a }); };
    mid('£222', -14, 'g', w(6, '£222') - .05, w(7, 'changes') + .2); mid('£222', -14, 'r', w(7, 'changes') + .2, w(9));
    // three flights, two changes
    'abc'.split('').forEach((id, i) => { const t0 = w(7, '3') - .15 + i * .2, a = span(t, t0, w(9), .2); if (a > 0) { const p = LEG[id][3]; k.disc(String(i + 1), ...W(p[0], p[1] - 62), 29, '#ffffff', { k: cl((t - t0) / .25), a }); } });
    ['R', 'P'].forEach((id, i) => { const t0 = w(7, '2') - .05 + i * .35, a = span(t, t0, w(9), .2); if (a > 0) { ringAt(k, ...N_(id), NR + 10, '#ff7676', 10, a); k.tag(`change ${i + 1}`, W([-93, 103][i], -180 * ky + NR + 40), 'r', { z: 34, k: cl((t - t0) / .25), a }); } });
    { const a = span(t, w(7, 'changes') + .25, w(9), .2); if (a > 0) { const [x, y] = W(124, -14); g.save(); g.globalAlpha *= a; k.cross(x, y, 24, 'r', cl((t - w(7, 'changes') - .25) / .35)); g.restore(); } }
    mid('not home', -82, 'r', w(12, 'P'), w(13), 40);
    mid('106 + 184', -14, 'g', w(14, '106') - .05, w(14, '£290') - .1, 52); mid('£290', -14, 'n', w(14, '£290') - .1, w(15) - .05, 64);
    // the two ways side by side
    mid('£222', -90, 'r', w(15) - .05, s.u[16].s + 5, 50); mid('£290', 58, 'n', w(15) - .05, s.u[16].s + 5, 60); mid('+ £68', -17, 'g', w(15, '£68') - .05, w(16), 46);
    { const a = cl((t - w(15) - .2) / .3); if (a > 0) { k.cross(...W(122, -90), 20, 'r', a, 10); } const q = cl((t - w(15, 'only') + .05) / .3); if (q > 0) k.tick(...W(134, 58), 24, 'n', q); }
    slide(k, L, '#ffffff', '#002b51');
  },
});
// ------------------------------------------------------------------ 145 · paying exactly. Every amount from £1 to £60 is a square. It lights when your coins can make it
const cellAt = n => [-324 + 72 * ((n - 1) % 10), -90 + 70 * Math.floor((n - 1) / 10)];
const COINS = [1, 2, 4, 5, 10, 23, 46], NEW = [2, 4, 23, 46];
F.QQ145 = lesson({
  skin: SK.call, n: 17, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'office', look: LOOK, music: 'funk*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@coins', 'coins', '£1 £5 £10', 'g'], ['2@£60', 'pay', '£1 to £60', 'b'], ['3@new', 'new coins', 'any value', 'n']],
  work: [['9@add', 'missing £2: add {n|£2}'], ['10@add', 'missing £4: add {n|£4}', '11@£22', ', up to 22'], ['12@£23', 'missing £23: add {n|£23}', '13@£45', ', up to 45'], ['14@£46', 'missing £46: add {n|£46}', '14@past', ', past 60']],
  answer: ['15@4', '4 coins: £2 £4 £23 £46'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy', 3: 'm:think', 4: 'm:think+chin', 6: 's:smug+rest, l&m:neutral', 7: 'l:sus+chin, s:think', 8: 's:think+count', 9: 'l:happy+rest, s:think', 10: 's:happy+point', 11: 'l:happy, s:happy', 12: 's:think+chin', 13: 'l:smug+show, s:shock', 14: 's:happy', 15: 'm:happy, l:happy, s:happy', 16: 's:happy+show, m&l:sus', 17: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#24324a'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const ARR = { 1: w(2, '£1') - .1, 5: w(2, '£5') - .1, 10: w(2, '£10') - .1, 2: w(9, '£2') - .15, 4: w(10, 'add') + .1, 23: w(13, 'add') - .1, 46: w(14, '£46') - .1 }; s.ARR = ARR;
    const coin = COINS.map(v => { const nw = NEW.includes(v), bright = disc3(nw ? '#4fe08c' : '#ffc64d', nw ? '#1f9c59' : '#c98a12'), dim = disc3(nw ? '#2f7a55' : '#7d6a3c', nw ? '#1c4c36' : '#4c4126'); s.add(bright, dim); return { v, bright, dim }; });
    const any = disc3('#dfe6fb', '#8a9ac4'); s.add(any);
    const r = rng('qq145'); s.PL = N(16, i => [-270 + 36 * i + (r() - .5) * 30, 40 + (r() - .5) * 170]);
    // the phone for the joke
    const phone = G(R(.92, 1.7, .14, '#10131a', 0, -.85, 0, .12), R(.8, 1.46, .02, '#8fb4ff', 0, -.73, .08, .05), ...N(9, i => R(.18, .18, .02, ['#ffc64d', '#ff8fb1', '#4fe08c'][i % 3], -.24 + .24 * (i % 3), .12 - .27 * Math.floor(i / 3), .1, .04))); s.add(phone);
    // which coins are in use: dim ones wait their turn
    s.dimC = (v, t) => (v === 5 || v === 10) && (t > w(7) && t < w(11, v === 5 ? '5' : '10') - .1);
    // where each coin sits: the ones already there, in order, in the middle
    const xAt = (v, t) => { const keys = [...new Set(Object.values(ARR))].sort((a, b) => a - b); const where = tt => { const have = COINS.filter(c => ARR[c] <= tt + .001); if (!have.includes(v)) return null; return (have.indexOf(v) - (have.length - 1) / 2) * 106; }; let x = where(ARR[v]); for (const q of keys) if (q > ARR[v] && t > q) x = lerp(x, where(q), eio((t - q) / .4)); return x; }; s.xAt = xAt;
    s.sfx.push(...Object.values(ARR).map(a => ({ n: 'coin', t: a + .1, g: .4 })), { n: 'coin', t: w(6, 'load'), g: .5 }, { n: 'slide', t: w(7, 'So') - .2, g: .4 }, ...[w(8, '£2'), w(9, 'missing'), w(12, '£23'), w(14, '£46')].map(a => ({ n: 'wrong', t: a, g: .2 })));
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s), cy = -240 * ky;
      coin.forEach(({ v, bright, dim }) => { const q = cl((t - ARR[v]) / .35), d = s.dimC(v, t), o = d ? dim : bright; bright.visible = dim.visible = false; if (q <= 0) return; o.visible = true; let hop = 0; if (past15(t, v)) hop = 20 * sin(PI * cl((t - w(15, '£' + v)) / .4)); for (const [n, a] of [[11, w(11, '5')], [11, w(11, '10')]]) if (v === (a === w(11, '5') ? 5 : 10)) hop += 18 * sin(PI * cl((t - a) / .45)); o.position.set(Z.X(xAt(v, t)), Z.Y(cy - (1 - eo(q)) * 55 - hop), 0); o.scale.setScalar(U(47) * Math.max(.01, back(q))); });
      function past15(tt, v) { return NEW.includes(v) && tt > w(15) && tt < w(16); }
      const aq = span(t, w(3, 'new') - .15, w(6) - .1); any.visible = aq > 0; any.position.set(Z.X(214 + (1 - eo(cl((t - w(3, 'new') + .15) / .4))) * 120), Z.Y(cy), 0); any.scale.setScalar(Math.max(.001, U(47) * aq));
      const j = joking(s); phone.visible = t >= j; if (phone.visible) { front(phone, Z.L, .5, .73, 1.05 * back(cl((t - j - .1) / .5)), 7); phone.rotation.set(.05, -.25 + .06 * sin(t * 1.6), -.08); }
    };
  },
  draw(k) {
    const { g, t, s, past } = k, Z = geo(s, t), { L, W } = Z; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), vis = cl((t - 2.05) / .3), cy = -240 * ky;
    // when each square lights: [first, last, from when, seconds to sweep]
    const LIT = [[1, 1, w(8, '£1'), 0], [2, 2, w(9, '2'), 0], [3, 3, w(9, '3'), 0], [4, 4, w(10, 'add') + .35, 0], [5, 7, w(11, 'up') - .1, .45], [8, 12, w(11, '5'), .5], [13, 22, w(11, '10'), .7], [23, 45, w(13, 'double') - .1, 1.4], [46, 60, w(14, 'past') - .1, .9]];
    const MISS = [[2, w(8, '£2'), w(9, '£2')], [4, w(9, 'missing'), w(10, 'add') + .35], [23, w(12, '£23'), w(13, 'double') - .1], [46, w(14, '£46'), w(14, 'past') - .1]];
    // the one that is new is bright, the older ones step back
    let newest = 0; LIT.forEach(([, , t0], i) => { if (t >= t0) newest = i; });
    // the squares step out of the way while the £1s pour in
    const clear = 1 - span(t, w(6, 'load') - .5, w(7, 'So') + .15, .25);
    if (vis > 0 && clear > 0) for (let n = 1; n <= 60; n++) {
      const [x, y] = cellAt(n), pop = cl((t - 1.55 - n * .008) / .25), [X0, Y0_] = W(x, y * ky), hw = 33, hh = 31 * ky;
      const li = LIT.findIndex(([a, b]) => n >= a && n <= b), [a, b, t0, d] = LIT[li], on = t >= t0 + d * (n - a) / Math.max(1, b - a), miss = MISS.some(([m, p, q]) => m === n && t >= p && t < q);
      const six = n === 6 && t >= w(2, 'exactly') - .1 && t < w(3), old = on && li < newest && t < w(15);
      const fill = miss ? '#ff5d5d' : six ? '#4fe08c' : on ? (old ? '#2f8f62' : '#4fe08c') : '#17213a';
      rrect(k, X0 - hw, Y0_ - hh, X0 + hw, Y0_ + hh, 11, fill, miss ? '#ffffff' : '#4a5d8c', miss ? 5 : 2, vis * pop * clear);
      g.save(); g.globalAlpha *= vis * pop * clear; word(g, String(n), X0, Y0_ + 2, 33, miss ? '#ffffff' : on && !old || six ? '#0b2416' : on ? '#e6fff0' : '#aebbe0', 'InterB'); g.restore();
    }
    const cellRing = (n, t0, t1, c = '#ffc64d') => { const a = span(t, t0, t1, .15); if (a <= 0) return; const [x, y] = cellAt(n), [X0, Y0_] = W(x, y * ky), e = 6 + 3 * sin(t * 8); rrect(k, X0 - 33 - e, Y0_ - 31 * ky - e, X0 + 33 + e, Y0_ + 31 * ky + e, 16, null, c, 8, a); };
    cellRing(1, w(2, '£1#2') - .1, w(2, 'exactly') - .1); cellRing(60, w(2, '£60') - .1, w(2, 'exactly') - .1); cellRing(6, w(2, 'exactly') - .1, w(3));
    cellRing(1, w(7, 'first'), w(8, '£1') + .3); cellRing(2, w(8, "can't") - .1, w(9, '£2'), '#ffffff'); cellRing(60, w(14, '60') - .1, w(15));
    // coin faces
    if (!(t > w(16))) for (const v of COINS) { const q = cl((t - s.ARR[v] - .1) / .25); if (q <= 0) continue; const hop = NEW.includes(v) && t > w(15) && t < w(16) ? 20 * sin(PI * cl((t - w(15, '£' + v)) / .4)) : v === 5 ? 18 * sin(PI * cl((t - w(11, '5')) / .45)) : v === 10 ? 18 * sin(PI * cl((t - w(11, '10')) / .45)) : 0; g.save(); g.globalAlpha *= q * (s.dimC(v, t) ? .55 : 1); word(g, '£' + v, ...W(s.xAt(v, t), cy - hop + 2), v > 9 ? 38 : 42, NEW.includes(v) ? '#06331c' : '#3d2a05'); g.restore(); }
    { const a = span(t, w(3, 'new'), w(6) - .15); if (a > 0) { const vals = ['?', '£3', '£8', '£17', '?'], i = t < w(3, 'anything') ? 0 : Math.min(4, 1 + Math.floor((t - w(3, 'anything')) / .3)); g.save(); g.globalAlpha *= a; word(g, vals[i], ...W(214, cy + 2), 44, '#1a2440'); g.restore(); } }
    // a load of £1 coins, poured over the squares, then swept away again
    s.PL.forEach(([x, y], i) => { const t0 = w(6, 'load') - .25 + i * .06, q = cl((t - t0) / .45), out = eio((t - w(7, 'So') + .1 - i * .015) / .5); if (q <= 0 || out >= 1) return; const [X0, Y0_] = W(x - 800 * out, lerp(cy, y * ky, ei(q))); g.save(); g.beginPath(); g.arc(X0, Y0_, 43, 0, TAU); g.fillStyle = '#c98a12'; g.fill(); g.beginPath(); g.arc(X0, Y0_, 34, 0, TAU); g.fillStyle = '#ffc64d'; g.fill(); word(g, '£1', X0, Y0_ + 2, 36, '#3d2a05'); g.restore(); });
    // ---- one line between the coins and the squares says what is going on
    const say_ = (str, c, t0, t1) => { const a = span(t, t0, t1, .15); if (a > 0) k.tag(str, W(0, -166 * ky), c, { z: 42, k: cl((t - t0) / .25), a }); };
    say_('£6 = £1 + £5', 'n', w(2, 'exactly') - .05, w(3)); say_('too many coins', 'r', w(7, 'lot') - .1, w(7, 'So') + .1); say_("first one you can't pay?", 'w', w(7, 'first') - .1, w(8, '£2') - .1);
    say_("can't pay £2", 'r', w(8, '£2') - .05, w(9) + .3); say_('£3 = £1 + £2', 'n', w(9, '3') - .05, w(9, 'next') - .1); say_('missing £4', 'r', w(9, 'missing') - .05, w(10, 'add') + .2);
    say_('1 to 4', 'n', w(10, 'add') + .35, w(11, 'up') - .1); say_('1 to 7', 'n', w(11, 'up'), w(11, '5') - .05); say_('1 to 7, then + £5: 1 to 12', 'n', w(11, '5'), w(11, '10') - .05); say_('1 to 12, then + £10: 1 to 22', 'n', w(11, '10'), w(12) - .1);
    say_('missing £23', 'r', w(12, '£23') - .05, w(13, 'double') - .15); say_('22 + £23: 1 to 45', 'n', w(13, 'double') - .1, w(14, '£46') - .1); say_('missing £46', 'r', w(14, '£46') - .05, w(14, 'past') - .15); say_('1 to 91: past £60', 'n', w(14, 'past') - .1, w(15)); say_('4 new coins', 'n', w(15, '4') - .05, w(16) + 1);
    slide(k, L, '#ffffff', '#0b1f4d');
  },
});
// ------------------------------------------------------------------ 190 · three busy shifts. Eight hours of burgers, stacked up, and three frames two hours wide
const SALES = [1, 2, 1, 2, 6, 7, 5, 1], BH = 48, BASE = 222, colX = i => -308 + 88 * i;
const SHIFT = ['#ffc64d', '#6fd3ff', '#d3a8ff'];
const burger = () => G(R(.94, .27, .5, '#e39a45', 0, -.5, 0, .1), R(1.0, .2, .52, '#7a3f24', 0, -.23, 0, .08), B(1.04, .08, .53, '#6fce55', 0, -.05, 0), R(.96, .34, .5, '#f2ac52', 0, .06, 0, .16));
F.QQ190 = lesson({
  skin: SK.call, n: 17, ask: 3, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'office', look: LOOK, music: 'lofi*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@3', 'shifts', '3', 'g'], ['2@2', 'each', '2 hours', 'b'], ['2@overlap', 'overlap', 'no', 'r']],
  work: [['6@13', 'best 2 hours first: 13'], ['7@5', '5+1 = 6, 1+2 = 3', '7@22', ': {r|22}'], ['10@12', '7+5 = 12', '11@8', ', 2+6 = 8', '12@3', ', 2+1 = 3'], ['13@23', '12 + 8 + 3 = {n|23}']],
  answer: ['15@23', 'most burgers: 23'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy', 3: 'm:think+chin', 5: 's:smug+point, l&m:neutral', 6: 'l:sus+chin, s:think', 7: 's:happy+count', 8: 'l:happy+rest, s:worry', 9: 's:worry+scratch', 10: 'l:happy+point, s:think', 11: 's:happy', 12: 'l:happy, s:happy', 13: 's:happy+count', 14: 'l:smug', 15: 'm:happy, l:happy, s:happy', 16: 's:think+show, m&l:sus', 17: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#24324a'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const stacks = SALES.map(v => N(v, () => { const o = burger(); s.add(o); return o; }));
    const big = burger(); s.add(big);
    // where each frame goes: a column (its left hour) or -1, waiting underneath
    s.FR = [
      [[0, -1], [w(2, '2') - .2, 0], [w(3) - .45, -1], [w(5, 'start') - .15, 4], [w(10, 'Split'), -1], [w(11, '6') - .15, 3]],
      [[0, -1], [w(2, 'overlap') - .75, 1], [w(2, 'overlap') + .25, -1], [w(7, '5') - .15, 6], [w(10, '7') - .1, 5]],
      [[0, -1], [w(7, '1#2') - .25, 0], [w(12, '2') - .15, 1]]];
    // the totals on the frames: [frame, number, from, to]
    s.TOT = [[0, 13, w(6, '13') - .05, w(10, 'Split')], [1, 6, w(7, '1') + .1, w(10, 'Split')], [2, 3, w(7, '2') - .05, w(12, '2') - .15], [1, 12, w(10, '12') - .05, 1e9], [0, 8, w(11, '8') - .05, 1e9], [2, 3, w(12, '3') - .05, 1e9]];
    // which hours are lit
    s.lit = [[0, '11111111'], [w(5), '00000000'], [w(5, '6') - .05, '00001000'], [w(5, '7') - .05, '00001100'], [w(6, 'left') - .2, '11110011'], [w(7, '5') - .1, '00000010'], [w(7, '1') - .05, '00000011'], [w(7, '1#2') - .2, '10000000'], [w(7, '2') - .05, '11000000'], [w(7, 'So'), '11001111'],
      [w(8), '00001100'], [w(8, 'So'), '00000000'], [w(8, '5') - .1, '00000010'], [w(8, '1') - .05, '00000011'], [w(9), '11111111'], [w(10, '7') - .1, '00000100'], [w(10, '5') - .05, '00000110'], [w(11, '6') - .1, '00001000'], [w(11, '2') - .05, '00011000'], [w(12, '2') - .1, '01000000'], [w(12, '1') - .05, '01100000'], [w(13), '01111110']];
    s.sfx.push({ n: 'wrong', t: w(2, 'overlap') - .3, g: .35 }, ...s.FR.flatMap(f => f.slice(1).map(q => ({ n: 'swish', t: q[0], g: .25 }))), ...s.TOT.map(q => ({ n: 'pop', t: q[2], g: .4 })));
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s);
      stacks.forEach((st, i) => st.forEach((o, j) => { const t0 = 1.5 + i * .07 + j * .06, q = cl((t - t0) / .3); o.visible = q > 0; o.position.set(Z.X(colX(i)), Z.Y((BASE - BH * (j + .5)) * ky - (1 - eo(q)) * 60), 0); o.scale.set(U(68) * Math.min(1, q * 2), U(68) * .98 * Math.sqrt(ky) * Math.min(1, q * 2), U(50)); }));
      const jt = joking(s); big.visible = t >= jt; if (big.visible) { front(big, Z.L, .5, .76, 1, 7); big.scale.multiplyScalar(1.55 * back(cl((t - jt - .1) / .5))); big.rotation.set(.2, -.35 + .08 * sin(t * 1.5), .03); }
    };
  },
  draw(k) {
    const { g, t, s, past } = k, Z = geo(s, t), { L, W } = Z; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), vis = cl((t - 2.05) / .3);
    let lit = s.lit[0][1]; for (const [when, l] of s.lit) if (t >= when) lit = l;
    if (vis > 0) {
      g.save(); g.globalAlpha *= vis;
      SALES.forEach((v, i) => { const x = colX(i), on = lit[i] === '1'; if (!on) rrect(k, ...W(x - 40, (BASE - BH * v - 56) * ky), ...W(x + 40, BASE * ky + 4), 14, 'rgba(36,50,74,.72)', null); g.save(); g.globalAlpha *= on ? 1 : .45; word(g, String(v), ...W(x, (BASE - BH * v) * ky - 28), 52, '#ffffff'); g.restore(); });
      k.seg(...W(-354, BASE * ky + 8), ...W(354, BASE * ky + 8), '#8a9ac4', 8);
      g.restore();
    }
    // the three frames
    const box = (i, c) => c < 0 ? [(i - 1) * 180 - 62, 258 * ky, (i - 1) * 180 + 62, 258 * ky + 52] : [colX(c) - 42, -188 * ky, colX(c) + 130, BASE * ky + 16];
    const at_ = i => { const K = s.FR[i]; let b = box(i, K[0][1]); for (let j = 1; j < K.length; j++) if (t > K[j][0]) { const to = box(i, K[j][1]), q = eio((t - K[j][0]) / .45); b = b.map((v, m) => lerp(v, to[m], q)); } return b; };
    const clash = span(t, w(2, 'overlap') - .35, w(2, 'overlap') + .3, .1), parked = Math.max(0, 1 - cl((t - w(2, '3') + .2) / .3));
    const shown = cl((t - w(2, '3') + .1) / .3);
    if (shown > 0) s.FR.forEach((_, i) => { const [x0, y0, x1, y1] = at_(i), col = clash > .5 && i < 2 ? '#ff5d5d' : SHIFT[i], small_ = y1 - y0 < 80; rrect(k, ...W(x0, y0), ...W(x1, y1), 18, small_ ? '#141d33' : null, col, 8, shown); if (small_) { g.save(); g.globalAlpha *= shown * cl((80 - (y1 - y0)) / 20); word(g, 'shift', ...W((x0 + x1) / 2, (y0 + y1) / 2 + 2), 34, col); g.restore(); } });
    if (clash > 0) { k.cross(...W(colX(1), -238 * ky), 24, 'r', clash); }
    { const a = span(t, w(2, '2') + .1, w(2, 'overlap') - .8); if (a > 0) k.tag('2 hours', W(colX(0) + 44, -232 * ky), 'g', { z: 42, a }); const b = span(t, w(2, 'overlap') - .3, w(3) - .2); if (b > 0) k.tag('no overlap', W(40, -238 * ky), 'r', { z: 42, a: b }); }
    // each frame's total sits above it
    const COL = ['g', 'b', 'p'];
    s.TOT.forEach(([i, v, t0, t1]) => { const a = span(t, t0, t1, .18); if (a <= 0) return; const [x0, , x1] = at_(i); k.tag(String(v), W((x0 + x1) / 2, -228 * ky), COL[i], { z: 54, k: cl((t - t0) / .25), a }); });
    const top = (str, c, t0, t1, z = 46) => { const a = span(t, t0, t1, .18); if (a > 0) k.tag(str, W(0, -292 * ky), c, { z, k: cl((t - t0) / .25), a }); };
    top('13 + 6 + 3 = 22', 'r', w(7, '22') - .1, w(8));
    top('7 and 6 share a shift', 'r', w(8, 'stuck') - .1, w(8, 'So'), 42); top('5 stuck with 1', 'r', w(8, '5') - .1, w(9), 42);
    top('12 + 8 + 3 = 23', 'n', w(13, '23') - .1, w(14) - .05); top('23 burgers', 'n', w(15, '23') - .05, w(17), 52);
    // what changed for each shift
    [[1, 13, 8, 'r', w(14, 'middle') - .1], [2, 6, 12, 'n', w(14, 'other') - .1], [0, 3, 3, 'w', w(14, 'other') + .15]].forEach(([p, a, b, c, t0]) => { const al = span(t, t0, w(15) - .05, .18); if (al > 0) k.tag(a === b ? 'still 3' : `was ${a}`, W([-176, 0, 176][p === 1 ? 1 : p === 2 ? 2 : 0], -292 * ky), c, { z: 40, k: cl((t - t0) / .25), a: al }); });
    slide(k, L, '#ffffff', '#101418');
  },
});
export default F;
