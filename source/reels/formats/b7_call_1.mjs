// Video call, batch 4: QQ512 first to a hundred. The shared picture is a hundred square: the totals worth saying turn out to be its diagonal. Header as in b6_call_1.mjs (Sam says the quip, so Sam's window goes big for it). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, THREE, rr } from '../../core/base2.mjs'; import { lesson, view } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { board } from '../../core/flat.mjs';
const LOOK = { sun: [-.3, .7, 1], key: [1.08, 1.05, 1.02], sky: [.54, .56, .64], ground: [.38, .36, .38], bgt: [.06, .08, .14], bgb: [.06, .08, .14], bloom: .12, vig: 0, ao: .4, aor: .25, sat: 1.08 }; const F = {}; const WHO = { m: ['Maya', '#ff8fb1'], s: ['Sam', '#6fd3ff'], l: ['Liz', '#8ff0a4'] };
// the camera never moves, so a point on the screen is a point in the scene. PU pixels = 1 unit at z = 0
const M = process.env.VARY === 'mirror' ? -1 : 1;   // mirrored (kit/vary.py): the people move to the other side, the hundred square still counts from left to right
const DZ = 20, PU = 960 / Math.tan(17 * PI / 180) / DZ, wp = (x, y, z = 0) => { const k = (DZ - z) / DZ; return [M * (x - 540) / PU * k, (960 - y) / PU * k, z]; };
const cast = { m: ['s5 h:long/black t:hoodie/purple/white l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], s: ['s2 h:crop/brown t:tee/teal l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], l: ['s7 h:bun/black t:tee/orange l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }] };
const TWD = 196, THT = 158;   // one person's window
const layout = (s, t, y0) => { const q = eio((t - s.M.q) / .8), p = s.pin(t), top = lerp(lerp(212, 508, q), 296, p), bot = lerp(1366, y0 - 14, p); return { x: M < 0 ? 74 + TWD : 46, y: top, w: 988, h: bot - top, cx: 540 + M * (46 + (988 - TWD - 28) / 2 - 540), cy: (top + bot) / 2, tile: i => [M < 0 ? 60 : 1034 - TWD - 14, top + 16 + i * (THT + 14)] }; };
const bigK = (s, t) => t >= s.u[s.u.length - 2].s - .3 ? eio((t - s.u[s.u.length - 2].s + .3) / .5) : 0, JOKE = 's';   // the quip: Sam's window goes big
const rect_ = (s, t, L, i) => { const [x, y] = L.tile(i), k = s.TL[i][0] === JOKE ? bigK(s, t) : 0; return [lerp(x, L.x, k), lerp(y, L.y, k), lerp(TWD, L.w - TWD - 28, k), lerp(THT, L.h, k), k]; };
const people = s => { const rooms = { m: '#5a66b0', s: '#58aab2', l: '#b07a5a' }; s.TL = Object.keys(rooms).map((k, i) => { const bg = Q(TWD / PU * 1.13, THT / PU * 1.2, rooms[k] + '!', 0, 0, 0), sh = B(.3, .03, .02, '#ffffff', -.28, .2, .05), g = G(bg, sh, ...N(4, j => B(.05, .13 + .03 * (j % 3), .03, ['#ffc64d', '#ff8fb1', '#ffffff', '#4fe08c'][j], -.38 + j * .065, .23, .05))); s.add(g); s.P[k].root.scale.setScalar(.98); return [k, g]; }); };
const pose = (s, t, L) => s.TL.forEach(([k, g], i) => { const [x, y, w, h] = rect_(s, t, L, i), zg = -1.2, zp = -.4, a = wp(x + w / 2, y + h / 2, zg), b = wp(x + w * .56, y + h * .46, zp); g.position.set(...a); g.scale.setScalar(Math.max(w / TWD, h / THT) * (DZ - zg) / (DZ + 1.2)); const sc = .98 * (DZ - zp) / (DZ + .4); s.P[k].root.scale.setScalar(sc); s.P[k].root.position.set(b[0], b[1] - 1.42 * sc, b[2]); });
// everything outside the windows is the app
const app = (k, L) => { const { g, s, t } = k; g.save(); g.fillStyle = '#0d1220'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.roundRect(L.x, L.y, L.w - TWD - 28, L.h, 26); const R_ = s.TL.map((q, i) => rect_(s, t, L, i)), big = R_.some(q => q[4] > 0); R_.forEach(([x, y, w, h, q]) => { if (!q) g.roundRect(x, y, TWD, THT, 16); }); g.fill('evenodd'); if (big) { const i = R_.findIndex(q => q[4] > 0), [x, y] = L.tile(i); g.fillStyle = '#131a2c'; if (R_[i][4] >= 1) { g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.fill(); } } g.restore(); s.TL.forEach(([w], i) => { const [x, y, TWD, THT] = R_[i], u = s.speaker(t), on = u && u.who === w; g.save(); g.lineWidth = on ? 7 : 3; g.strokeStyle = on ? '#4fe08c' : '#3a4a6e'; g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.stroke(); g.font = '24px InterB'; const tw = g.measureText(WHO[w][0]).width; g.fillStyle = 'rgba(8,12,22,.85)'; g.beginPath(); g.roundRect(x + 8, y + THT - 40, tw + 22, 33, 9); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(WHO[w][0], x + 19, y + THT - 22); g.restore(); }); g.globalAlpha *= 1 - cl(bigK(s, t) * 3); };
// opening: the firm's slide fills the screen, then shrinks into the shared window and lifts away
const slide = (k, L, c, bg) => { const { g, s, t } = k, q = eio((t - .95) / .9), a = 1 - cl((t - 1.75) / .35); if (a <= 0) return; const x = lerp(0, 46, q), y = lerp(0, L.y, q), w = lerp(1080, L.w, q), h = lerp(1920, L.h, q); g.save(); g.globalAlpha *= a; g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, 26 * q); g.fill(); const bw = Math.min(w * .8, h * .8), bh = bw * .52; board(g, s, x + w / 2 - bw / 2, y + h * .43 - bh / 2, bw, bh, c, { font: 'InterX', fz: .085, lw: .92, lh: .46, ly: .34, ty: .8 }); g.restore(); };
// everything in the shared picture is measured in pixels from the middle of that window, y down
const U = v => v / PU;
const stage = (s, wall) => { people(s); s.add(Q(12, 14, wall + '!', 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0); };
// where the window is now. ky stretches heights while the window is still tall
const geo = (s, t) => { const L = layout(s, t, 968), c = wp(L.cx, L.cy), ky = 1 + .5 * cl((L.h - 658) / 496); return { L, c, ky, X: v => c[0] + M * U(v), Y: v => c[1] - U(v), W: (x, y) => [L.cx + x, L.cy + y] }; };
const frame = (s, t) => { const G_ = geo(s, t); pose(s, t, G_.L); if (bigK(s, t)) s.TL[1][1].scale.x *= .86; return G_; };
const word = (g, str, x, y, z, c, font = 'InterX') => { g.font = `${z}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y); };
const slab = (c, d = .12) => G(B(1, 1, d, c, 0, -.5, 0));
const fit = (o, Z, x0, y0, x1, y1, z = 0) => { o.visible = x1 - x0 > 1 && y1 - y0 > 1; o.position.set(Z.X((x0 + x1) / 2), Z.Y((y0 + y1) / 2), z); o.scale.set(U(x1 - x0), U(y1 - y0), 1); };
const between = (t, a, b) => t >= a && t < b;
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
// ------------------------------------------------------------------ 512 · first to a hundred. Ten to a row, so eleven less is one up and one to the left
const stretch = s => 1 + .5 * cl((layout(s, s.now_, 968).h - 658) / 496);
const CW = 74, TOPY = -232, RH = 56;
// the middle of the square for n, in window pixels from the middle of the shared picture. 0 sits above the 1
const at_ = (n, ky) => n < 1 ? [-333, (TOPY - 40) * ky] : [-370 + CW * ((n - 1) % 10 + .5), (TOPY + RH * (Math.floor((n - 1) / 10) + .5)) * ky];
const WIN = Array.from({ length: 10 }, (_, i) => 11 * i + 1);
const YOU = '#4fe08c', THEM = '#ff7676';
F.QQ512 = teased({
  skin: SK.call, n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'office', look: LOOK, music: 'quirky*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@0', 'start', '0', 'b'], ['2@1', 'add', '1 to 10', 'b'], ['3@100#2', 'wins: saying', '100', 'g']],
  work: [['7@89', 'from {n|89} they can’t reach 100'], ['9@11', 'always {n|11} less: 89, 78, 67…'], ['10@1', 'go first, say {n|1}'], ['11@make', 'their add + yours = {n|11}']],
  answer: ['12@first', 'go first, say 1, make 11s'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy+count', 4: 'm:think+chin', 6: 's:smug+point, m&l:neutral', 7: 'l:smug+point, s:worry', 8: 's:think+chin', 9: 'l:happy+count, s:think', 10: 's:happy+point', 11: 'l:smug+rest, s:worry+scratch', 12: 'm:happy, l:happy, s:happy', 13: 'm:smile, l:smile, s:smile' },
  set(s) {
    stage(s, '#1f2c49'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const cells = N(100, () => { const v = { a: slab('#2a3a5e!'), g: slab('#ffc64d!'), n: slab(YOU + '!'), r: slab(THEM + '!'), d: slab('#1b2640!') }; s.add(...Object.values(v)); return v; });
    const coin = G(C(1, 1, .2, '#ffffff!', 0, -.1, 0, 36).rx(PI / 2), C(.8, .8, .24, '#4263ff!', 0, -.12, 0, 36).rx(PI / 2)); s.add(coin);
    // when each square worth saying lights up
    const all = w(9, 'all'), end = w(9, '1#2') + .1, low = i => lerp(all, end, (4 - i) / 4);
    const LIT = [low(0), low(1), low(2), low(3), low(4), w(9, '56'), w(9, '67'), w(9, '78'), w(7, '89'), w(3, '100#2')];
    // the counter: [when it lands, the total, who moved]
    const hops = [[0, 0], [w(2, 'take') + .3, 4, 'y'], [w(2, 'add') + .5, 13, 't'], [w(3, "can't") - .1, 96, 'y'], [w(3, '100#2') + .2, 100, 'y'], [w(4), 0],
      [w(6, '10#1') + .2, 10, 't'], [w(7, 'Work'), 0], [w(7, '89') + .1, 89, 'y'], [w(7, 'whatever') + .5, 94, 't'], [w(7, 'can#2') + .25, 100, 'y'], [w(8), 0],
      [w(10, '1') + .1, 1, 'y'],
      [w(11, 'whatever') + .45, 5, 't'], [w(11, '12'), 12, 'y'], [w(11, '23') - .5, 21, 't'], [w(11, '23') + .1, 23, 'y'], [w(11, '34') - .5, 25, 't'], [w(11, '34') + .1, 34, 'y']];
    const a0 = w(11, 'All'), a1 = w(11, '100') + .2; [45, 56, 67, 78, 89, 100].forEach((n, i) => hops.push([lerp(a0, a1, (i + 1) / 6), n, 'y']));
    const X = s.my = { LIT, hops, over: w(3, 'past') - .1, low: w(9, 'all') };
    X.where = t => { let i = 0; while (i + 1 < hops.length && t > hops[i + 1][0] - .32) i++; const b = hops[i], a = i ? hops[i - 1] : b, q = i ? cl((t - b[0] + .32) / .32) : 1; return { a: a[1], b: b[1], q, n: q >= 1 ? b[1] : null }; };
    s.sfx.push(...hops.slice(1).map(h => ({ n: 'click', t: h[0], g: .4 })), ...LIT.map(t => ({ n: 'pop', t, g: .25 })), { n: 'wrong', t: X.over + .4, g: .3 }, { n: 'ding', t: w(7, 'can#2') + .3, g: .4 }, { n: 'ding', t: a1, g: .4 });
    // which squares the other one can reach from the number being talked about
    X.reach = t => between(t, w(7, 'reach') - .1, w(8)) ? 89 : between(t, w(9, '78') + .2, w(9, '67')) ? 78 : 0;
    return t => {
      s.now_ = t; const Z = frame(s, t), ky = stretch(s), at = X.where(t), re = X.reach(t);
      cells.forEach((v, i) => {
        const n = i + 1, k = WIN.indexOf(n), [x, y] = at_(n, ky), drop = cl((t - 1.7 - (Math.floor(i / 10) + i % 10) * .03) / .3);
        let look = 'a'; if (k >= 0 && t >= LIT[k]) look = n === 100 ? 'g' : 'n'; if (re && n > re && n <= re + 10) look = 'r'; if (look === 'a' && t >= X.low + 1.5 && t < s.u[9].s) look = 'd';
        const pulse = k >= 0 && between(t, LIT[k], LIT[k] + .4) ? 1 + .22 * sin(PI * (t - LIT[k]) / .4) : 1, sz = Math.max(.01, back(drop)) * pulse;
        for (const q in v) { fit(v[q], Z, x - (CW / 2 - 3) * sz, y - (RH * ky / 2 - 3) * sz, x + (CW / 2 - 3) * sz, y + (RH * ky / 2 - 3) * sz, pulse > 1 ? .3 : 0); v[q].visible = q === look && drop > 0; }
      });
      const p = at_(at.a, ky), q = at_(at.b, ky), u = eio(at.q), lift = sin(PI * at.q) * (at.a === at.b ? 0 : 1);
      coin.visible = t > 2.2; if (bigK(s, t) > 0) { cells.forEach(v => { for (const q in v) v[q].visible = false; }); coin.visible = false; }   // Sam's big window covers the shared picture
      coin.position.set(Z.X(lerp(p[0], q[0], u)), Z.Y(lerp(p[1], q[1], u) - 46 * lift), .35 + 1.2 * lift); coin.scale.setScalar(U(31) * (1 + .25 * lift));
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_, X = s.my; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, ky = stretch(s), at = X.where(t), re = X.reach(t);
    const tag = (str, x, y, c = 'w', o = {}) => k.tag(str, W(x, y), c, { z: 40, ...o });
    const head = (str, c, q, o = {}) => tag(str, 40, (TOPY - 44) * ky, c, { k: q, ...o });
    // the numbers on the squares
    for (let n = 1; n <= 100; n++) { const i = n - 1, drop = cl((t - 1.7 - (Math.floor(i / 10) + i % 10) * .03 - .15) / .2); if (drop <= 0) continue; const j = WIN.indexOf(n), lit = (j >= 0 && t >= X.LIT[j]) || (re && n > re && n <= re + 10), here = at.n === n, [x, y] = at_(n, ky), [px, py] = W(x, y);
      g.save(); g.globalAlpha *= drop; word(g, String(n), px, py + 2, here ? 32 : lit ? 38 : 30, here ? '#ffffff' : lit ? '#0b1422' : '#a9b8d8', lit || here ? 'InterX' : 'InterB'); g.restore(); }
    if (t > 2.2) { const [px, py] = W(...at_(0, ky)); if (at.n !== 0) word(g, '0', px, py, 30, '#a9b8d8', 'InterB'); else word(g, '0', px, py + 2, 30, '#ffffff'); }
    // a hop, drawn from where it left to where it lands, with what was added
    const hop = (a, b, c, t0, t1, str, dy = -44) => { if (t < t0 || t > t1) return; const p = W(...at_(a, ky)), q = W(...at_(b, ky)), dx = q[0] - p[0], d = Math.hypot(dx, q[1] - p[1]) || 1, cut = Math.min(.4, 34 / d); k.arrow(lerp(p[0], q[0], cut), lerp(p[1], q[1], cut), lerp(p[0], q[0], 1 - cut), lerp(p[1], q[1], 1 - cut), c, 9, { k: cl((t - t0) / .3), h: 22 }); if (str) k.tag(str, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + dy], c, { k: cl((t - t0) / .25), z: 40 }); };
    // the rules: two turns
    if (t < w(3)) { hop(0, 4, YOU, w(2, 'take'), w(2, 'add') + .1, ''); hop(4, 13, THEM, w(2, 'add') + .2, w(3), ''); if (t >= w(2, 'take')) head(t < w(2, 'add') + .2 ? 'you: +4' : 'friend: +9', t < w(2, 'add') + .2 ? 'n' : 'r', 1); }
    if (between(t, w(2, '1'), w(2, 'take'))) head('add 1 to 10', 'b', cl((t - w(2, '1')) / .25));
    if (between(t, w(3, 'say'), X.over)) head('“13!”', 'w', cl((t - w(3, 'say')) / .25), { z: 48 });
    if (between(t, X.over, w(3, 'whoever'))) { const [px, py] = W(...at_(100, ky)); head('96 + 9 = 105', 'r', cl((t - X.over) / .25)); k.arrow(px - 260, py + 48 * ky, px + 44, py + 48 * ky, THEM, 9, { k: on('3@past', .4) }); k.cross(px + 6, py + 48 * ky, 20, 'r', cl((t - X.over - .4) / .3)); }
    if (between(t, w(3, '100#2'), w(4))) head('say exactly 100: win', 'g', cl((t - w(3, '100#2')) / .25));
    if (between(t, s.u[3].s, s.u[5].s)) head('go first, or second?', 'w', cl((t - s.u[3].s) / .25));
    // Sam's plan
    if (between(t, w(6, '10#1'), s.u[6].s)) head(['+10', '+10, +10', '+10, +10, +10'][t >= w(6, '10#3') ? 2 : t >= w(6, '10#2') ? 1 : 0], 'r', cl((t - w(6, '10#1')) / .25), { z: 52 });
    // working back from the end
    if (between(t, w(7, 'Work'), w(7, '89'))) { head('start at the end', 'g', cl((t - w(7, 'Work')) / .25)); const p = W(...at_(100, ky)); k.arrow(p[0], p[1] - 130, p[0], p[1] - 40, '#ffc64d', 11, { k: on('7@backwards', .35) }); }
    if (between(t, w(7, '89'), w(7, 'reach'))) head('say 89', 'n', 1);
    if (between(t, w(7, 'reach'), w(7, 'whatever'))) head('they only reach 90 to 99', 'r', cl((t - w(7, 'reach')) / .25));
    if (between(t, w(7, 'whatever'), w(8))) { hop(89, 94, THEM, w(7, 'whatever') + .2, w(8), ''); hop(94, 100, YOU, w(7, 'can#2'), w(8), ''); head(t < w(7, 'can#2') ? 'they add, say, 5…' : '…you add 6: 100', t < w(7, 'can#2') ? 'r' : 'n', 1); }
    const ring = (n, c, q) => { if (q <= 0) return; const [px, py] = W(...at_(n, ky)), r = 46 + 5 * sin(t * 6); k.pts(N(33, i => [px + r * cos(i / 32 * TAU), py + r * sin(i / 32 * TAU)]), c, 8, { a: q }); };
    if (between(t, w(8, '89'), s.u[8].s)) { ring(89, '#ffffff', cl((t - w(8, '89')) / .25)); head('89 is the one to say', 'n', cl((t - w(8, '89')) / .25)); }
    // eleven less, all the way down
    if (between(t, s.u[8].s, s.u[9].s)) {
      WIN.slice(0, 9).forEach((n, i) => { if (i < 8 && t >= X.LIT[i]) hop(n + 11, n, '#ffffff', X.LIT[i], s.u[9].s, ''); });
      if (between(t, w(9, '78'), w(9, '11'))) head('to get 89, say 78', 'n', cl((t - w(9, '78')) / .25));
      if (t >= w(9, '11')) head('always 11 less', 'n', cl((t - w(9, '11')) / .25), { z: 46 });
    }
    if (between(t, w(10, 'first') - .1, s.u[10].s)) { head('go first: say 1', 'n', cl((t - w(10, 'first') + .1) / .25), { z: 48 }); ring(1, '#ffffff', on('10@1', .25)); }
    // whatever they add, make it up to eleven
    if (between(t, s.u[10].s, s.u[11].s)) {
      const P_ = [[1, 5, 12, w(11, 'whatever') + .2, w(11, 'enough'), '4 + 7 = 11'], [12, 21, 23, w(11, '23') - .7, w(11, '23') - .25, '9 + 2 = 11'], [23, 25, 34, w(11, '34') - .7, w(11, '34') - .25, '2 + 9 = 11']];
      P_.forEach(([a, m, b, t0, t1, str], i) => { const next = i < 2 ? P_[i + 1][3] : w(11, 'All'); if (t < t0 || t >= next) return; hop(a, m, THEM, t0, next, ''); hop(m, b, YOU, t1, next, ''); head(t < t1 ? `they add ${m - a}` : str, t < t1 ? 'r' : 'n', 1, { z: 48 }); });
      if (t >= w(11, 'All')) head('…all the way to 100', 'g', cl((t - w(11, 'All')) / .25), { z: 46 });
    }
    if (past('12@first') && t < s.u[12].s) { head('go first, say 1, make 11s', 'n', on('12@first', .25)); if (past('12@1')) ring(1, '#ffffff', on('12@1', .25)); }
    slide(k, L, '#ffffff', '#003a70');
  },
});
export default F;
