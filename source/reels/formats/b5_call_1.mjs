// Video call, fifth batch: QQ66 delivery day, QQ118 four clients, QQ134 overbooked flight, QQ136 rented heater. Header as in b2_call_a.mjs; Sam gets the big window. Runs on core/lesson.mjs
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
const U = v => v / PU, SEC = .74, PAY = [.33, .17, .39, .25, .325], SUM = PAY.reduce((a, b) => a + b, 0), EACH = SUM / 5, TX = .22, TY = -.22, GP = 11;
const ring = L => { const h = L.h, q = cl((h - 658) / 496), z = lerp(1, 1.46, q), lo = lerp(214, 252, q), up = 382 - 92 * z, a = -(h / 2 - 108 * z), b = h / 2 - 102 * z - Math.max(0, L.y + h - 960) * .045, m = lerp(a, b, .37); return { z, P: [[-lo, b], [-up, m], [0, a], [up, m], [lo, b]] }; };
const STOP = [[-76, 306], [-114, 98], [-14, 184], [88, 162], [76, 306]], MID = [0, 306], BGS = ['#58aab2', '#b07a5a', '#5a66b0', '#a8577f', '#6d9a55'];
const padlock = c => G(T(.056, .018, '#dfe5f2', 0, .07, 0, 18, {}, PI), B(.036, .05, .036, '#dfe5f2', -.056, .03, 0), B(.036, .05, .036, '#dfe5f2', .056, .03, 0), R(.19, .15, .06, c, 0, -.1, 0, .025), C(.02, .02, .012, '#5a3d08', 0, 0, 0, 12).rx(PI / 2).at(0, -.015, .028), B(.016, .045, .012, '#5a3d08', 0, -.06, .034));
const glyph = (g, x, y, z, c) => { g.save(); g.translate(x, y); g.strokeStyle = c; g.lineWidth = z * .15; g.beginPath(); g.arc(0, -z * .16, z * .24, PI, 0); g.lineTo(z * .24, z * .06); g.moveTo(-z * .24, -z * .16); g.lineTo(-z * .24, z * .06); g.stroke(); g.fillStyle = c; g.beginPath(); g.roundRect(-z * .4, -z * .02, z * .8, z * .58, z * .1); g.fill(); g.restore(); };
const stripes = lock => (g, w, h) => { g.fillStyle = '#7a3fe0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a2ff'; g.lineWidth = w * .13; for (let i = -6; i < 12; i++) { g.beginPath(); g.moveTo(i * w * .3, h + 10); g.lineTo(i * w * .3 + h * .8, -10); g.stroke(); } if (lock) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w / 2, h / 2, w * .29, 0, TAU); g.fill(); glyph(g, w / 2, h * .5 - w * .03, w * .3, '#6a2fd0'); } };
const secretBlock = () => { const W_ = .48; return G(R(W_, SEC * .985, W_, '#7a3fe0', 0, 0, 0, .02), texq(W_ - .02, SEC - .03, stripes(1), 0, SEC / 2 - .005, W_ / 2 + .003, 0, { res: 420, glow: 1 }), texq(W_ - .02, SEC - .03, stripes(0), W_ / 2 + .003, SEC / 2 - .005, 0, PI / 2, { res: 300 }), texq(W_ - .02, W_ - .02, stripes(0), 0, 0, 0, 0, { res: 300 }).rx(-PI / 2).at(0, SEC * .985 + .003, 0)); };
const payBlock = (h, c = '#ffc64d', c2 = '#b46d00') => { const z = Math.min(.24, h * .78); return G(R(.48, h * .97, .48, c, 0, 0, 0, .022), texq(z, z, (g, w, H) => { g.fillStyle = c2; g.beginPath(); g.arc(w / 2, H / 2, w * .47, 0, TAU); g.fill(); g.fillStyle = c; g.font = `${H * .78}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('£', w / 2, H * .54); }, 0, h * .485, .243, 0, { res: 700, cut: true })); };
// one friend: a round picture like the ones in the app, somebody in it, and a box that opens
const place5 = bg => { const o = G(), halo = D(.555, '#4fe08c!', 0, .14, -.42, 48), disc = D(.5, bg + '!', 0, .14, -.4, 48), box = G(R(.84, .34, .34, '#4b5d95', 0, 0, 0, .04), R(.74, .23, .02, '#6076b8', 0, .05, .172, .03)), lid = G(R(.88, .075, .38, '#7a90d2', 0, 0, .18, .03)), lock = padlock('#ffc64d'); lid.position.set(0, .34, -.18); lock.position.set(0, .2, .225); box.add(lid, lock); box.position.set(0, -.62, .42); box.rotation.x = .26; o.add(halo, disc, box); return Object.assign(o, { halo, lid, lock }); };
F.QQ413 = lesson({
  skin: SK.call, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Daily challenges'], mood: 'office', look: LOOK, music: 'spy*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@5', 'friends', '5', 'g'], ['3@nobody', 'salaries', 'secret', 'r'], ['3@one', 'messages', 'one at a time', 'b']],
  work: [['6@secret', 'Sam: {p|secret number}', '6@salary', ' + {g|salary}'], ['7@add', 'Liz: total + {g|salary}'], ['8@Everybody', 'all 5: {p|secret} + {g|5 salaries}'], ['9@take', 'Sam: take off the {p|secret}', '9@5', ' = {g|5 salaries}']], answer: ['10@average', '5 salaries ÷ 5 = the average'],
  cast: { ...cast, r0: ['s2 h:crop/brown t:tee/teal l:navy nomark', -2.0, 0, 0, { y: -.35, to: 'cam', nolook: 1 }], r1: ['s7 h:bun/black t:tee/orange l:navy nomark lash', -2.5, 0, 0, { y: 1.4, to: 'cam', nolook: 1 }], r2: ['s5 h:long/black t:hoodie/purple/white l:navy nomark lash', -.7, 0, 0, { y: 2.4, to: 'cam', nolook: 1 }], r3: ['s4 h:quiff/ginger t:shirt/yellow l:navy nomark', 1.1, 0, 0, { y: 1.4, to: 'cam', nolook: 1 }], r4: ['s3 h:bob/blond t:turtle/green l:navy nomark lash g:round', .6, 0, 0, { y: -.35, to: 'cam', nolook: 1 }] },
  acts: { 1: 'm:smile+rest, r0&r1&r2&r3&r4:smile', 2: 'm:think, r1&r3:think+chin@average', 3: 'm:worry, r0&r1&r2&r3&r4:sus@nobody, s&l:sus@nobody', 4: 'm:think+chin', 6: 's:smug+rest, l&m:neutral, r1&r2&r3&r4:neutral, r0:think, r0:smug@Then', 7: 'l:sus+chin, r1:sus+chin@work, r1:happy+rest@So, l:happy+rest@So', 8: 'm:happy+rest, r2:happy, r3:happy+rest@their, r4:happy@until, r0:happy@gets', 9: 's:happy, r0:smug', 10: 's:happy, r0&r1&r2&r3&r4:happy@average', 11: 'm:smug, r0&r1&r2&r3&r4:sus+shrug@nobody', 12: 'l:sus+hips, m:shock@dragging, s:nerv@dragging', 13: 'm:cringe, s:sweat, l:smug+cross' },
  set(s) {
    people(s); const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(Q(12, 14, '#26345c!', 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0);
    const five = BGS.map(c => place5(c)), folk = N(5, i => s.P['r' + i]); s.add(...five); for (const q of 'msl') s.P[q].legs.forEach(l => { l.lo.visible = l.ft.visible = false; }); folk.forEach(p => { p.legs.forEach(l => { l.up.visible = l.lo.visible = l.ft.visible = false; }); p.hips.children.forEach(m => { if (m.isMesh) m.visible = false; }); });
    const secret = secretBlock(), secret2 = secretBlock(), pay = PAY.map(h => payBlock(h)), pay2 = payBlock(PAY[0]), slices = N(5, () => payBlock(EACH, '#4fe08c', '#0c7a3c')), bar = R(.48, SUM, .48, '#ffc64d', 0, 0, 0, .022); s.add(secret, secret2, ...pay, pay2, ...slices, bar);
    // the cover that goes over the pile: see-through for us, shut for everybody else
    const cover = () => { const o = G(), W_ = .57, glass = B(W_, 1, W_, '#9db8ff@.12'), posts = N(4, i => B(.022, 1, .022, '#dfe8ff', (i % 2 - .5) * W_, 0, (i < 2 ? -.5 : .5) * W_)), rim = () => G(...[-1, 1].flatMap(q => [B(W_ + .022, .022, .022, '#dfe8ff', 0, 0, q * W_ / 2), B(.022, .022, W_ + .022, '#dfe8ff', q * W_ / 2, 0, 0)])), top = rim(), low = G(rim(), R(W_ + .1, .045, W_ + .1, '#7f97ec', 0, -.05, 0, .02)), shut = G(B(W_ + .03, 1, W_ + .03, '#3a55cf')), q = texq(.4, .4, (g, a, b) => { g.font = `${b * .95}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText('?', a / 2, b * .54); }, 0, 0, W_ / 2 + .03, 0, { cut: true, res: 420, glow: 1 }); o.add(glass, ...posts, top, low, shut, q); o.to = (h, dark, ask) => { glass.scale.y = h; posts.forEach(p => p.scale.y = h); top.position.y = h; shut.visible = dark > .01; shut.op = dark; shut.scale.y = h + .01; q.visible = ask > .01; q.position.y = h / 2; q.scale.setScalar(Math.max(.01, back(ask))); }; s.add(o); return o; }, cv = cover(), cv2 = cover();
    const ghost = G(R(1.05, .5, .46, '#4fe08c@.36', 0, -.25, 0, .04), texq(.42, .42, (g, a, b) => { g.font = `${b * .98}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText('?', a / 2, b * .54); }, 0, 0, .24, 0, { cut: true, res: 420, glow: 1 })); s.add(ghost); const mail = G(R(.42, .28, .03, '#ffffff', 0, -.14, 0, .02), poly([[-.2, .13], [.2, .13], [0, -.02]], .012, '#b9caff', 0, 0, .02)); s.add(mail);
    // ---- when things happen
    const E = s.E = { S0: w(6, 'big') - .12, S1: w(6, 'Then') - .52, V: w(6, 'send') - .1, dark: w(7, "can't"), light: w(7, 'So') - .3, C0: w(9, 'Then') + .05, C1: w(9, 'my') - .1, C2: w(9, 'off') - .35, D0: w(10, 'Divide'), D1: w(10, '5'), D2: w(10, "there's"), D3: w(11) - .08, R1: w(11, 'salary') - .2, R2: w(11, 'secret') - .28, R3: w(11, 'number') + .02, R4: w(11, 'nobody') };
    const IN = s.IN = [w(6, 'salary') - .42, w(7, 'add') + .02, w(8, 'Everybody') + .06, w(8, 'own') + .06, w(8, 'total') - .1], DUR = [.62, .6, .42, .4, .4], GO = s.GO = [[w(6, 'next') - .3, .75], [w(7, 'pass') + .1, .7], [w(8, 'own') - .4, .44], [w(8, 'until') - .1, .44], [w(8, 'back') - .2, .6]];
    s.sfx.push({ n: 'pop', t: 2.0, g: .4 }, ...[0, 2, 4].map(i => ({ n: 'click', t: w(3, 'nobody') + .1 + i * .13, g: .5 })), { n: 'swish', t: w(3, 'message'), g: .4 }, { n: 'swish', t: w(3, 'person'), g: .4 }, { n: 'slideup', t: E.S0, g: .4 }, ...IN.map((t, i) => ({ n: 'thud', t: t + DUR[i] - .04, g: .45 })), { n: 'slidedown', t: E.V, g: .3 }, ...GO.map(q => ({ n: 'whoosh', t: q[0] + .05, g: .28 })), { n: 'slide', t: E.C2, g: .5 }, { n: 'thud', t: E.C2 + .75, g: .5 }, { n: 'click', t: E.D1, g: .7 }, { n: 'swoop', t: E.D3, g: .35 }, { n: 'slidedown', t: E.R3, g: .3 });
    s.last = [1.36, -24, 124]; // somebody's hands hang lower than their own little window, and would show at the top of the next one down
    const hands = L => { const v = new THREE.Vector3(); s.TL.forEach(([k], i) => { const p = s.P[k], y0 = wp(0, L.tile(i)[1] + THT + 6)[1]; p.root.updateMatrixWorld(true); p.arms.forEach(a => { a.h.getWorldPosition(v); a.h.visible = k === JOKE && bigK(s, s.now_) > 0 || v.y > y0; }); }); }; s.gy = r => lerp(-30, 88, (r.z - 1) / .46); const up = (o, x, y, h = 0, z = 1, d = 0) => { o.position.set(x + 0, y + h * cos(TX) * z, d + h * sin(TX) * z); o.rotation.set(TX, TY, 0); o.scale.setScalar(Math.max(.01, z)); };
    // where the pile is, how high it is, and what every part of it is doing
    s.st = t => { const L = layout(s, t, 968), c = wp(L.cx, L.cy), r = ring(L); let [x, y] = STOP[0]; GO.forEach(([a, d], i) => { if (t < a) return; const q = eio((t - a) / d), to = STOP[(i + 1) % 5]; x = lerp(x, to[0], q); y = lerp(y, to[1], q) - 34 * sin(PI * q); }); const m = eio((t - E.C0) / .5); x = lerp(x, MID[0], m); y = lerp(y, MID[1], m); const z = lerp(1, 1.17, m) + .15 * eio((t - w(9, 'left') + .1) / .45); const got = PAY.map((h, i) => eio((t - IN[i] - DUR[i] + .1) / .16)), fall = (q => q <= 0 ? 0 : q < .26 ? ei(q / .26) : 1 - .045 * Math.max(0, sin((q - .26) * 14)) * Math.exp(-(q - .26) * 7))(t - E.C2 - .5); const base = SEC * (1 - fall), H = base + PAY.reduce((a, h, i) => a + h * got[i], 0); const holder = t < w(6) ? -1 : t < GO[0][0] + .45 ? 0 : t < GO[1][0] + .4 ? 1 : t < GO[2][0] + .25 ? 2 : t < GO[3][0] + .25 ? 3 : t < GO[4][0] + .35 ? 4 : t < w(11) ? 0 : -1; return { L, c, r, x, y, z, got, fall, base, H, holder }; };
    return t => {
      s.now_ = t; const Z = s.st(t), { L, c, r } = Z, X = v => c[0] + U(v), Y = v => c[1] - U(v); pose(s, t, L); if (bigK(s, t)) { s.TL[2][1].scale.x *= .9; s.P.l.root.position.y -= .42; } hands(L);
      five.forEach((o, i) => { const [x, y] = r.P[i], k = cl((t - 1.95 - i * .1) / .35), hop = t > w(2) && t < w(2) + 1.6 ? .09 * sin(PI * cl((t - w(2) - .05 - i * .12) / .3)) : 0, z = r.z * Math.max(.01, back(k)); o.visible = k > 0; o.position.set(X(x), Y(y) + hop, 0); o.scale.setScalar(z); o.halo.visible = Z.holder === i; const p = folk[i]; p.root.visible = k > 0; p.root.scale.setScalar(.86 * z); p.root.position.set(X(x), Y(y) + hop - 1.06 * z, 0);
        const open = i === 0 && t > E.C2 && t < E.C2 + 1.4 ? sin(PI * cl((t - E.C2) / 1.4)) : 0, q = Math.max(open * 1.4, sin(PI * cl((t - IN[i] + .16) / (DUR[i] + .3))) * 1.5); o.lid.rotation.x = -.85 * cl(q); const lk = cl((t - w(3, 'nobody') - .02 - i * .13) / .26); o.lock.visible = lk > 0 && q < .05; o.lock.position.y = .2 + .5 * (1 - ei(lk)); o.lock.scale.setScalar(lk < 1 ? 1.25 : 1 + .25 * Math.max(0, 1 - (t - w(3, 'nobody') - .28 - i * .13) / .18)); });
      // the question mark in the middle, and a message that goes from one friend to the next
      const g1 = cl((t - w(2, 'average') + .1) / .35) * (1 - cl((t - w(6) + .35) / .3)); ghost.visible = g1 > 0; ghost.position.set(X(0), Y(s.gy(r)), .2); ghost.scale.setScalar(Math.max(.01, back(g1)) * r.z); ghost.rotation.set(.2, .35 * sin(t * 1.1), 0);
      const hops = [w(3, 'message') - .05, w(3, 'person') - .05, w(3, 'time') - .15], hi = hops.filter(q => t >= q).length - 1; mail.visible = hi >= 0 && t < w(4) - .25; if (mail.visible) { const q = eio((t - hops[hi]) / .55), a = r.P[hi], b = r.P[hi + 1], in_ = p => [p[0] * .52, p[1] * .52 + 30], A = in_(a), B_ = in_(b); mail.position.set(X(lerp(A[0], B_[0], q)), Y(lerp(A[1], B_[1], q) - 60 * sin(PI * q)), .9); mail.scale.setScalar(r.z * 1.15 * cl((t - hops[0]) / .15) * (1 - cl((t - w(4) + .55) / .25))); mail.rotation.set(.1, 0, .12 * sin(t * 6)); }
      // the pile
      const px = X(Z.x), py = Y(Z.y), gone = t >= E.C2 + .75, bars = t >= E.D0 + .22, cut = t >= E.D1; const head = [r.P[0][0] + 20, r.P[0][1] - 60];
      { const a = cl((t - E.S0) / .6), b = eio((t - E.S1) / .5), out = eio((t - E.C2) / .62); secret.visible = a > 0 && !gone; let x = lerp(lerp(head[0], 0, eio(a)), Z.x, b), y = lerp(lerp(head[1], 52, eio(a)), Z.y, b) - 40 * sin(PI * b), z = lerp(lerp(.08, 1.36, back(a)), Z.z, b); if (out > 0) { const box = [r.P[0][0], r.P[0][1] + 34]; x = lerp(Z.x, -128, eio(out * 1.7)); y = Z.y; if (out > .58) { const q = eio((out - .58) / .42); x = lerp(-128, box[0], q); y = lerp(Z.y, box[1], q) - 90 * sin(PI * q); z = lerp(Z.z, .3, q); } } up(secret, X(x), Y(y), 0, z, out > 0 ? .5 : 0); }
      pay.forEach((o, i) => { const q = cl((t - IN[i]) / DUR[i]), top = Z.base + PAY.slice(0, i).reduce((a, h, j) => a + h * Z.got[j], 0); o.visible = q > 0 && !bars; if (!o.visible) return; if (q < 1) { const u = eio(q), v = 1 - u, A = [r.P[i][0], r.P[i][1] + 46], T_ = [Z.x, Z.y - top * PU * cos(TX) * Z.z], C1 = [lerp(A[0], T_[0], .25), A[1] - (i === 2 ? -20 : 95)], C2 = [T_[0], i === 2 ? T_[1] - 60 : Math.min(T_[1], A[1]) - 105], f = k => v * v * v * A[k] + 3 * v * v * u * C1[k] + 3 * v * u * u * C2[k] + u * u * u * T_[k]; up(o, X(f(0)), Y(f(1)), 0, lerp(.45, Z.z, cl(q * 2)), .55 * sin(PI * u) + top * sin(TX)); } else { up(o, px, py, top, Z.z); const n = sin(PI * cl((t - w(9, 'all') - i * .15) / .32)); o.scale.set(Z.z * (1 + .16 * n), Z.z, Z.z * (1 + .16 * n)); } });
      up(bar, px, py, 0, Z.z); const mk = cl((t - E.D0) / .22); bar.visible = mk > 0 && !cut; bar.op = 1; if (mk > 0 && !cut) bar.scale.set(Z.z * lerp(1.015, 1, mk), Z.z, Z.z * lerp(1.015, 1, mk)); if (mk > 0 && mk < 1) bar.op = mk;
      const gap = eo((t - E.D1 - .05) / .35), green = eio((t - E.D2) / .35), fly = i => eio((t - E.D3 - i * .05) / .55); slices.forEach((o, i) => { o.visible = cut; if (!cut) return; const f = fly(i), a = [Z.x, Z.y - (i * EACH * Z.z * cos(TX)) * PU - i * GP * gap], b = [r.P[i][0], r.P[i][1] + 84]; up(o, X(lerp(a[0], b[0], f)), Y(lerp(a[1], b[1], f) - 60 * sin(PI * f)), 0, lerp(Z.z, .9, f), lerp(i * EACH * sin(TX), .72, f)); const m = o.children[0].material; m.r = lerp(1, .31, green); m.g = lerp(.776, .878, green); m.b = lerp(.3, .55, green); });
      const vk = eio((t - E.V) / .4), lift = eio((t - E.C1) / .45); cv.visible = vk > 0 && lift < 1; if (cv.visible) { up(cv, px, py, lift * 1.5, Z.z); cv.op = 1 - lift; cv.scale.x = cv.scale.z = Z.z * lerp(1.3, 1, vk); const dk = eio((t - E.dark) / .3) * (1 - eio((t - E.light) / .3)); cv.to(Math.max(.05, (Z.H + .03) * vk), dk, 0); }
      // line 11: the trick once more, on its own
      const a1 = cl((t - E.R1) / .35), a2 = eio((t - E.R2) / .45), a3 = eio((t - E.R3) / .4), a4 = eio((t - E.R4) / .3); pay2.visible = a1 > 0; secret2.visible = a2 > 0; cv2.visible = a3 > 0; const [zz, x1, y1] = s.last; if (a1 > 0) up(pay2, X(x1), Y(y1), SEC * a2, zz * back(a1)); if (a2 > 0) up(secret2, X(lerp(r.P[0][0] + 60, x1, a2)), Y(y1), 0, zz * lerp(.4, 1, a2), -.1 * (1 - a2)); if (a3 > 0) { up(cv2, X(x1), Y(y1), 0, zz); cv2.to(Math.max(.05, (SEC + PAY[0] + .03) * a3), a4, a4); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, at } = k, Z = s.st(t), { L, r } = Z, E = s.E, W2 = (x, y) => [L.cx + x, L.cy + y]; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o;
    // which way round: an arrow from each friend to the next, bright once the message has gone along it
    const shown = cl((t - w(3, 'message') + .1) / .3); if (shown > 0) r.P.forEach((a, i) => { const b = r.P[(i + 1) % 5], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, d = r.z / Math.hypot(ux / 90, uy / 106) + 4, past_ = past(6) ? t >= s.GO[i][0] : 0, q = past(6) ? cl((t - s.GO[i][0]) / .4) : 0; const a4 = i === 4 ? 1 - cl((t - w(6) + .5) / .3) : i ? 1 : 1 - cl((t - E.C2 + .25) / .2) * (1 - cl((t - E.C2 - 1.2) / .3)); if (a4 <= 0) return; const A = W2(a[0] + ux * d, a[1] + uy * d), B_ = W2(b[0] - ux * d, b[1] - uy * d); k.arrow(A[0], A[1], B_[0], B_[1], '#54658f', 9, { k: shown, a: a4 }); if (past_ && i < 4) k.arrow(A[0], A[1], B_[0], B_[1], 'n', 10, { k: q, a: a4 }); });
    if (past('2@average') && t < w(6) - .1) k.tag('average?', W2(0, s.gy(r) + 62 * r.z + 26), 'n', { k: on('2@average', .3), z: 58 * Math.min(1.15, r.z), a: 1 - cl((t - w(6) + .35) / .25) });
    // names for the two parts, then only the height of the whole pile
    const top = h => Z.y - h * PU * cos(TX) * Z.z, side = Z.x > 40 ? -1 : 1, wide = 54 * Z.z; const lab = (str, h, c, o) => { const [x, y] = W2(Z.x + side * (wide + 14), top(h)); k.tag(str, [x, y], c, { al: side > 0 ? 'left' : 'right', z: 44, ...o }); };
    if (t > w(6, 'secret') - .05 && t < E.S1 + .1) k.tag('secret number', W2(0, 90), 'p', { k: cl((t - w(6, 'secret') + .05) / .3), z: 47, a: 1 - cl((t - E.S1) / .15) }); if (t > E.S1 + .45 && t < E.V + .3) lab('secret', SEC / 2, 'p', { k: cl((t - E.S1 - .45) / .25), a: 1 - cl((t - E.V) / .25) }); if (past('6@salary') && t < E.V + .3) lab('salary', SEC + PAY[0] / 2, 'g', { k: on('6@salary', .3), a: 1 - cl((t - E.V) / .25) });
    const tot = cl((t - w(6, 'total') + .1) / .3) * (1 - cl((t - E.C1 + .1) / .2)) * cl(Math.abs(Z.x - 40) / 24 - .15); const guess = cl((t - E.dark - .25) / .3) * (1 - cl((t - E.light) / .25));
    if (tot > 0) { const x = Z.x + side * (wide + 22), A = W2(x, Z.y), B_ = W2(x, top(Z.H)); k.seg(A[0], A[1], B_[0], B_[1], 'w', 6, { a: tot }); for (const q of [A, B_]) k.seg(q[0] - 13, q[1], q[0] + 13, q[1], 'w', 6, { a: tot }); const see = 1 - cl((t - E.dark) / .2) * (1 - cl((t - E.light - .15) / .25)); k.tag('total', [(A[0] + side * 14), (A[1] + B_[1]) / 2], 'w', { al: side > 0 ? 'left' : 'right', z: 46, k: tot, a: see }); }
    // what the next person sees: one height, and no way to tell where the secret stops
    if (guess > 0) { const v = SEC * (.62 + .42 * sin((t - E.dark) * 2.5 - .9)) + .1, m = top(v), a = W2(Z.x - 52, m), b = W2(Z.x + 52, m); g.save(); g.globalAlpha *= guess; k.seg(a[0], a[1], b[0], b[1], 'w', 6, { dash: [15, 13], casing: null, cap: 'butt' }); g.restore(); k.tag('salary?', W2(Z.x + side * (wide + 40), (m + top(Z.H)) / 2 - 6), 'g', { al: 'left', z: 44, k: guess }); k.tag('secret?', W2(Z.x + side * (wide + 40), (m + Z.y) / 2 + 6), 'p', { al: 'left', z: 44, k: guess }); }
    // the end: take the secret off, count the five, cut them up
    if (t > E.C2 - .1 && t < E.C2 + 1.1) k.tag('− secret', W2(-208, 72), 'p', { k: cl((t - E.C2 + .1) / .25), z: 50, a: 1 - cl((t - E.C2 - .95) / .3) });
    if (past('9@left') && t < E.D1) { const x = 54 * Z.z + 24, A = W2(x, Z.y), B_ = W2(x, top(SUM)), q = eo(cl((t - at('9@left')) / .5)), a = 1 - cl((t - E.D1 + .25) / .2); k.seg(A[0], A[1], A[0], lerp(A[1], B_[1], q), 'g', 7, { a }); for (const y of [A[1], lerp(A[1], B_[1], q)]) k.seg(A[0] - 13, y, A[0] + 13, y, 'g', 7, { a }); k.tag('5 salaries', W2(0, top(SUM) - 48), 'g', { k: on('9@5', .3), z: 54, a }); }
    if (t >= E.D1 && t < E.D3 + .1) { const a = 1 - cl((t - E.D3 + .1) / .2); for (let i = 1; i < 5; i++) { const y = L.cy + top(EACH * i) - (i - .5) * GP * eo((t - E.D1 - .05) / .35), q = cl((t - E.D1) / .18), f = 1 - cl((t - E.D1 - .3) / .25); if (f > 0) k.seg(L.cx - 92, y, L.cx - 92 + 184 * q, y, '#ffffff', 5, { a: f, casing: null }); } if (!past('10@average')) k.tag('÷ 5', W2(0, top(SUM) - 48 - 4 * GP), 'w', { k: on('10@5', .3), z: 62 }); else k.tag('average', W2(0, top(SUM) - 48 - 4 * GP), 'n', { k: on('10@average', .3), z: 58, a }); }
    if (t > E.R1 && t < s.u[11].s - .35) { const a = 1 - cl((t - E.R3) / .25), [zz, x1, y1] = s.last, yy = h => y1 - h * PU * cos(TX) * zz, a2 = eio((t - E.R2) / .45); if (a > 0) k.tag('salary', W2(x1 + 78, yy(SEC * a2 + PAY[0] / 2)), 'g', { al: 'left', z: 46, k: cl((t - E.R1 - .1) / .3), a }); if (t > E.R2 + .3 && a > 0) k.tag('secret', W2(x1 + 78, yy(SEC / 2)), 'p', { al: 'left', z: 46, k: cl((t - E.R2 - .3) / .25), a }); }
    slide(k, L, '#ffffff', '#0018a8');
  },
});
export default F;

// everything in the shared picture is measured in pixels from the middle of that window, y down
const U = v => v / PU;
const stage = (s, wall) => { people(s); s.add(Q(12, 14, wall, 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0); };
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
// ------------------------------------------------------------------ 66 · delivery day. Five jobs as bars over one road; a van drives the ones you take
const JOB = [[0, 6, 15], [3, 9, 30], [8, 11, 10], [12, 16, 17], [14, 19, 11]], tx = h => -340 + h * 35.5, BEST = [15, 30, 30, 47, 47];
const van = () => { const wheel = x => G(C(.085, .085, .06, '#20232c', 0, -.03, 0, 14).rx(PI / 2), C(.035, .035, .07, '#c9d2e6', 0, -.035, 0, 10).rx(PI / 2)).at(x, .09, .14); return G(R(.5, .34, .26, '#f4f1e8', -.13, .11, 0, .04), R(.24, .25, .25, '#ff6b4a', .25, .11, 0, .05), B(.14, .09, .02, '#9fd8ff', .27, .24, .125), B(.3, .06, .01, '#2a54e8', -.13, .25, .135), wheel(-.26), wheel(.24)); };
const petrol = () => G(R(.82, .9, .3, '#d9362c', 0, -.45, 0, .1), R(.3, .12, .2, '#b3261e', -.14, .45, 0, .04), C(.07, .09, .26, '#e8c23a', 0, 0, 0, 10).rz(-.7).at(.24, .42, 0), texq(.74, .5, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(0, 0, w, h, h * .12); g.fill(); word(g, 'PETROL', w / 2, h * .54, h * .36, '#d9362c'); }, 0, -.06, .17, 0, { res: 500, glow: 1 }));
F.QQ66 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Brainteasers', 'Interview questions', 'Logic games'], mood: 'office', look: LOOK, music: 'funk*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@five', 'jobs', '5', 'g'], ['3@one', 'at a time', '1', 'r'], ['3@pays', 'number', '= pay', 'b']],
  work: [['6@finishes', 'finish first: 15+10+17 = ', '6@forty', '{r|£42}'], ['9@first', 'best so far: {g|15}, then {g|30}'], ['11@plus', 'take £17: 30 + 17 = ', '11@forty', '{g|47}'], ['11@last', 'take £11: 30 + 11 = 41, no']], answer: ['12@forty', 'the most is £47'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think', 4: 'm:think+chin', 6: 's:smug+rest, m&l:neutral', 7: 'l:sus+chin, s:worry', 8: 'l:happy+rest', 9: 's:think', 11: 's:happy', 12: 'm:happy, l:happy, s:happy', 13: 's:think+show, m&l:sus', 14: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#1d3a44'); const bars = JOB.map((j, i) => slab(['#e8a13c', '#c86ad8', '#4aa8e8', '#e8705a', '#5cb870'][i])), road = slab('#3a4150'), dashes = N(12, () => slab('#e9e4c8', .16)), v = van(), can = petrol(); s.add(...bars, road, ...dashes, v, can);
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // where the van is, in hours
    const V = [[0, 0], [w(6, 'finishes'), 0], [w(6, 'gets'), 6], [w(6, 'three'), 11], [w(6, 'forty') + .2, 16], [w(8) - .1, 16], [w(8, 'order'), 0], [w(12, 'forty') - .5, 0], [w(12, 'forty') + .9, 16]];
    s.van = t => { let v = 0; for (let i = 1; i < V.length; i++) if (t >= V[i - 1][0]) v = lerp(V[i - 1][1], V[i][1], eio((t - V[i - 1][0]) / Math.max(.1, V[i][0] - V[i - 1][0]))); return v; };
    s.row = (G_, i) => (-222 + i * 102 + 12) * G_.ky; s.sfx.push({ n: 'engine', t: w(6, 'finishes'), g: .25 }, { n: 'wrong', t: w(7, 'clashes'), g: .35 }, { n: 'engine', t: w(12, 'forty') - .4, g: .25 });
    return t => {
      const Z = frame(s, t), ry = 282 * Z.ky;
      bars.forEach((o, i) => { const [a, b] = JOB[i], y = s.row(Z, i), g = i === 0 ? 1 : eo((t - 2.0 - i * .1) / .4); fit(o, Z, tx(a), y - 25, tx(a) + (tx(b) - tx(a)) * Math.max(.05, t < 2 ? 1 : lerp(.05, 1, eo((t - w(2, 'bar') - i * .12) / .5))), y + 25); o.rotation.x = .22; let op = 1; if (i === 2 && t > w(10, 'help') && t < w(12)) op = .45; if (i === 4 && t > w(11, 'beat') && t < w(12)) op = .45; if (t > w(12, 'forty') && i !== 1 && i !== 3) op = .35; o.op = op; });
      fit(road, Z, -382, ry, 382, ry + 38); dashes.forEach((o, i) => fit(o, Z, -375 + i * 66, ry + 17, -345 + i * 66, ry + 22, .02));
      v.position.set(Z.X(tx(s.van(t)) + 4), Z.Y(ry + 14), .3); v.rotation.y = -.12; v.scale.setScalar(1.05);
      can.visible = t >= joking(s); if (can.visible) { front(can, Z.L, .76, .78 - .02 * sin(t * 2.4), 1.25 * back(cl((t - joking(s) - .05) / .35))); can.rotation.set(.08, -.25, -.08); }
    };
  },
  draw(k) {
    const { g, t, s, past, at, on } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, row = i => s.row(G_, i);
    const bar = (i, c, a = 1, wd = 9) => { if (a <= 0) return; const [x0, y0] = W(tx(JOB[i][0]) - 5, row(i) - 30), [x1, y1] = W(tx(JOB[i][1]) + 5, row(i) + 30); box2(k, x0, y0, x1, y1, c, wd, a); };
    const clash = (i, j, a) => { if (a <= 0) return; const x0 = tx(Math.max(JOB[i][0], JOB[j][0])), x1 = tx(Math.min(JOB[i][1], JOB[j][1])), [a0, b0] = W(x0, row(Math.min(i, j)) - 34), [a1, b1] = W(x1, row(Math.max(i, j)) + 34); box2(k, a0, b0, a1, b1, 'r', 5, a, 'rgba(255,70,80,.34)'); k.cross((a0 + a1) / 2, (row(i) + row(j)) / 2 + L.cy, 22, 'r', cl(a * 1.2), 11); };
    if (t > 2.3) {
      // pay on each bar, and the moment it starts and ends
      JOB.forEach(([a, b, p], i) => { const pop = 1 + .28 * sin(PI * cl((t - w(3, 'pays') - i * .08) / .4)); const [x, y] = W((tx(a) + tx(b)) / 2, row(i)); k.tag(`£${p}`, [x, y], 'w', { k: cl((t - w(2, 'bar') - i * .12 - .25) / .25), z: 42 * pop }); for (const h of [a, b]) { const [ex, ey] = W(tx(h), row(i)); k.seg(ex, ey - 32, ex, ey + 32, 'w', 6, { a: cl((t - w(2, h === a ? 'starts' : 'ends') - i * .06) / .2) * (t < w(6) ? 1 : .5) }); } });
      if (t < w(3) + .2) { k.tag('starts', W(tx(JOB[0][0]) + 50, row(0) - 58), 'b', { k: on('2@starts', .25), z: 42, a: 1 - cl((t - w(3)) / .2) }); k.tag('ends', W(tx(JOB[0][1]), row(0) - 58), 'b', { k: on('2@ends', .25), z: 42, a: 1 - cl((t - w(3)) / .2) }); }
    }
    clash(0, 1, span(t, w(3, 'only'), w(3, 'number') - .1));
    // the greedy day
    [[0, 'finishes'], [2, 'me'], [3, 'jobs']].forEach(([i, q]) => bar(i, 'n', span(t, w(6, q) + .2, w(8))));
    if (past('6@forty') && t < w(7)) k.tag('3 jobs = £42', W(150, row(0) - 4), 'n', { k: on('6@forty', .3), z: 48 });
    if (past('7@big') && t < w(8)) { bar(1, 'g', cl((t - w(7, 'big')) / .2), 11); clash(0, 1, cl((t - w(7, 'clashes')) / .25)); clash(1, 2, cl((t - w(7, 'two')) / .25)); }
    // the order they finish in
    if (past('8@order')) JOB.forEach(([a, b], i) => { const [x, y] = W(tx(a) - 4, row(i) - 34); k.disc(String(i + 1), x + 8, y, 21, 'w', { k: cl((t - w(8, 'order') - i * .14) / .25) }); });
    if (t > w(8, 'skip') - .1 && t < w(9)) { bar(3, 'w', 1, 7); k.tag('skip it', W(-190, row(3) - 16), 'r', { k: on('8@skip', .25), z: 46 }); k.tag('or take it', W(-190, row(3) + 46), 'n', { k: on('8@take', .25), z: 46 }); const q = on('8@before', .5); if (q > 0) { const [x, y] = W(tx(12), row(0) - 40), [, y1] = W(0, row(3) - 30); k.seg(x, y, x, lerp(y, y1, q), 'g', 7, { dash: [16, 12] }); k.tag('+ best before it starts', W(-70, row(1) + 50), 'g', { k: on('8@best', .3), z: 42 }); k.arrow(x - 8, y1 - 16, x - 230, y1 - 16, 'g', 8, { k: q }); } }
    // best so far, above each bar, and it stays
    [['9@fifteen', 0], ['9@thirty', 1], ['10@help', 2], ['11@forty', 3], ['11@beat', 4]].forEach(([q, i]) => { if (!past(q)) return; const [a, b] = JOB[i]; k.tag(`best £${BEST[i]}`, W(Math.min(285, tx(b) - 44), row(i) - 49), i < 3 ? 'g' : 'n', { k: on(q, .3), z: 38 }); });
    if (t > w(9) && t < w(9, 'second')) bar(0, 'g', cl((t - w(9)) / .2));
    if (t > w(9, 'second') && t < w(10)) { bar(1, 'g', 1); clash(0, 1, span(t, w(9, 'clashes'), w(9, 'But'))); k.tag('£30 > £15', W(215, row(1) + 4), 'g', { k: on('9@beats', .3), z: 46 }); }
    if (t > w(10) && t < w(11)) { bar(2, 'b', 1); clash(1, 2, on('10@clashes', .25)); k.tag('£10 + £15 = £25', W(185, row(2) - 4), 'w', { k: on('10@thirty', .3), z: 42 }); }
    // join the £30 to the £17
    if (past('11@starts') && t < w(12)) { bar(1, 'n', on('11@starts', .2)); bar(3, 'n', on('11@starts', .2)); const [x0, y0] = W(tx(9) + 8, row(1) + 4), [x1, y1] = W(tx(12) - 8, row(3) - 8); k.arrow(x0, y0, x1, y1, 'n', 9, { k: on('11@starts', .4) }); if (!past('11@last')) k.tag('30 + 17 = 47', W(175, row(2) + 8), 'n', { k: on('11@plus', .3), z: 48 }); }
    if (past('11@last') && t < w(12)) { bar(4, 'r', 1); k.tag('30 + 11 = 41', W(150, row(4) + 52), 'r', { k: on('11@last', .3), z: 42 }); }
    if (past('12')) { bar(1, 'n', on('12@forty', .3), 11); bar(3, 'n', on('12@forty', .3), 11); k.tag('£30 + £17 = £47', W(-170, row(3) + 4), 'n', { k: on('12@forty', .3), z: 48 }); }
    slide(k, L, '#ffffff', '#4a2f1d');
  },
});
// ------------------------------------------------------------------ 118 · four clients. Each row is one client: a bar as long as the wait and as thick as the price of an hour
const JB = { A: [4, 3, '#e8a13c'], B: [2, 1, '#2fb9b0'], C: [6, 5, '#e8605a'], D: [1, 1, '#a98bf0'] }, CK = 'ABCD', HW = 35, BX0 = -228, th = q => 14 + 13 * JB[q][1];
const costs = o => { let t = 0; const r = {}; for (const q of o) { r[q] = { at: t, fin: t + JB[q][0] }; t += JB[q][0]; r[q].pay = r[q].fin * JB[q][1]; } return r; };
const placard = () => G(R(.95, .66, .05, '#ffffff', 0, -.33, 0, .05), texq(.9, .6, (g, w, h) => { word(g, 'CLIENT', w / 2, h * .22, h * .2, '#1b2440'); word(g, 'B', w / 2, h * .65, h * .62, '#12807a'); }, 0, 0, .04, 0, { res: 500, glow: 1 }));
F.QQ118 = lesson({
  skin: SK.call, n: 14, ask: 3, feats: ['Mental maths', 'Interview questions', 'Brainteasers'], mood: 'office', look: LOOK, music: 'quirky*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@four', 'clients', '4', 'g'], ['2@hours', 'jobs take', 'hours', 'b'], ['2@money', 'waiting costs', '£ an hour', 'r']],
  work: [['5@quickest', 'quickest first: ', '5@ninety', '{r|£90}'], ['8@divide', 'cost an hour ÷ hours'], ['9@one', 'D {g|1}  C {g|.83}', '9@seventy', '  A {g|.75}  B {g|.5}'], ['10@big', 'biggest first: D, C, A, B']], answer: ['12@eighty', 'D, C, A, B = £82'],
  cast: { ...cast, rA: ['s5 h:parted/black t:shirt/yellow l:navy nomark', -1.6, 0, 0, { y: 1, to: 'cam', nolook: 1 }], rB: ['s2 h:crop/brown t:tee/teal l:navy nomark', -1.6, 0, 0, { y: .3, to: 'cam', nolook: 1 }], rC: ['s3 h:bob/ginger t:turtle/red l:navy nomark lash', -1.6, 0, 0, { y: -.4, to: 'cam', nolook: 1 }], rD: ['s7 h:curly/black t:hoodie/purple l:navy nomark', -1.6, 0, 0, { y: -1.1, to: 'cam', nolook: 1 }] },
  acts: { 1: 'm:smile+rest', 2: 'rA&rB&rC&rD:neutral, rA&rC:angry@money', 3: 'm:think', 5: 's:smug+rest, rC:angry, rA:sad', 6: 'l:sus+chin, rC:rage', 7: 's:think', 8: 'l:happy+rest', 9: 'l:happy', 10: 's:happy', 12: 'rD:happy, rC:happy, s:happy', 13: 's:flat+hold, m&l:sus, rB:bored', 14: 'm:smile, l:laugh, s:flat' },
  set(s) {
    stage(s, '#3a2a4e'); const w = (n, q, o = 0) => s.wt(n, q) + o; const who = [...CK].map(q => s.P['r' + q]); who.forEach(p => { p.legs.forEach(l => { l.up.visible = l.lo.visible = l.ft.visible = false; }); p.hips.children.forEach(m => { if (m.isMesh) m.visible = false; }); });
    const job = [...CK].map(q => slab(JB[q][2], .18)), wait = [...CK].map(q => slab(JB[q][2] + '@.34', .1)), sign = placard(), coins = [...CK].map(() => G(C(.11, .11, .035, '#ffc64d', 0, 0, 0, 18).rx(PI / 2), texq(.16, .16, (g, a, b) => word(g, '£', a / 2, b * .55, b * .9, '#7a4a00'), 0, 0, .04, 0, { cut: true, res: 600 }))); s.add(...job, ...wait, sign, ...coins);
    // [when, order from the top, 0 = all side by side / 1 = one after another]
    const Kf = [[0, 'ABCD', 0], [w(3, 'What') , 'CADB', 0], [w(3, 'do'), 'BDAC', 0], [w(4) - .1, 'ABCD', 0], [w(5, 'quickest'), 'DBAC', 1], [w(7, 'most'), 'CADB', 1], [w(8, 'take') - .2, 'ABCD', 0], [w(10, 'D') - .2, 'DCAB', 1], [w(11, 'swap'), 'CDAB', 1], [w(11, 'two') + .15, 'DACB', 1], [w(11, 'next') + .2, 'DCBA', 1], [w(11, 'worse') + .25, 'DCAB', 1]];
    s.kf = t => { let i = 0; while (i + 1 < Kf.length && t >= Kf[i + 1][0]) i++; const a = Kf[Math.max(0, i - 1)], b = Kf[i], e = i ? eio((t - b[0]) / .42) : 1; return { a, b, e }; };
    s.st = (G_, t) => { const { a, b, e } = s.kf(t), A = costs(a[1]), B_ = costs(b[1]); return [...CK].map(q => { const y = lerp(a[1].indexOf(q), b[1].indexOf(q), e), at_ = lerp(A[q].at * a[2], B_[q].at * b[2], e); return { y: (-185 + y * 133 + 4) * G_.ky, at: at_ }; }); };
    s.sfx.push({ n: 'coin', t: w(2, 'money'), g: .4 }, { n: 'slide', t: w(5, 'quickest'), g: .4 }, { n: 'slide', t: w(7, 'most'), g: .35 }, { n: 'slide', t: w(10, 'D') - .2, g: .4 }, ...['swap', 'two', 'next'].map((q, i) => ({ n: 'swoop', t: w(11, q) + i * .1, g: .3 })));
    return t => {
      const Z = frame(s, t), st = s.st(Z, t), J = joking(s);
      [...CK].forEach((q, i) => { const [h, r] = JB[q], { y, at: a } = st[i], x0 = BX0 + a * HW, hh = th(q) / 2, k = eo((t - w(2, 'job') - i * .1) / .45), len = t < 2 ? h : lerp(.15, h, k); fit(job[i], Z, x0, y - hh, x0 + len * HW - 3, y + hh); job[i].rotation.x = .2; fit(wait[i], Z, BX0, y - hh, x0 - 3, y + hh, -.05);
        const p = who[i]; p.root.scale.setScalar(.5); p.root.position.set(Z.X(-312), Z.Y(y) - .66, .1);
        const c = coins[i], u = (t - w(2, 'money') - i * .12) / .7; c.visible = u > 0 && u < 1; if (c.visible) { c.position.set(Z.X(-60 + i * 8), Z.Y(y - 90 + 90 * ei(u)), .5); c.rotation.y = u * 9; } });
      sign.visible = t >= J; if (sign.visible) { front(sign, Z.L, .53, .8 + .006 * sin(t * 2), 1.35 * back(cl((t - J - .05) / .35))); sign.rotation.z = -.05; }
    };
  },
  draw(k) {
    const { g, t, s, past, at, on } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, st = s.st(G_, t), { b } = s.kf(t), C_ = costs(b[1]), queued = b[2] === 1;
    if (t > 2.2) [...CK].forEach((q, i) => { const [h, r, col] = JB[q], { y, at: a } = st[i], hh = th(q) / 2;
      { const [x, yy] = W(-348, y + 40); k.disc(q, x, yy, 27, 'w', { k: cl((t - 2.3 - i * .1) / .25) }); }
      // how long it takes, and what an hour of waiting costs
      const [lx, ly] = W(BX0, y - hh - 27); const r1 = k.tag(`${h} h`, [lx, ly], 'w', { al: 'left', z: 38, k: cl((t - w(2, 'hours') - i * .1) / .25) }); k.tag(`£${r} an hour`, [lx + 100, ly], 'r', { al: 'left', z: 38, k: cl((t - w(2, 'money') - i * .1) / .25) });
      if (queued) { const [x, yy] = W(Math.min(292, BX0 + (a + h) * HW + 48), y); k.tag(`£${C_[q].pay}`, [x, yy], 'g', { z: 42, k: cl((t - b[0] - .25) / .25) }); } });
    const ring = (q, c, a, wd = 9) => { if (a <= 0) return; const i = CK.indexOf(q), { y, at: q0 } = st[i], [x0, y0] = W(BX0 - 6, y - th(q) / 2 - 7), [x1, y1] = W(BX0 + (q0 + JB[q][0]) * HW + 4, y + th(q) / 2 + 7); box2(k, x0, y0, x1, y1, c, wd, a); };
    // the total
    if (queued && t > b[0] + .2) { const tot = Object.values(C_).reduce((a, q) => a + q.pay, 0); k.tag(`total £${tot}`, W(175, -284 * G_.ky), b[1] === 'DCAB' ? 'n' : b[1] === 'CADB' ? 'w' : 'r', { z: 54, k: cl((t - b[0] - .2) / .25) }); }
    if (t > w(5, 'quickest') + .4 && t < w(6)) k.tag('quickest first', W(-170, -284 * G_.ky), 'w', { z: 44, k: cl((t - w(5, 'quickest') - .4) / .25) });
    if (t > w(6) && t < w(7)) { ring('C', 'r', .55 + .45 * sin((t - w(6)) * 9), 11); k.tag('C waits 13 h x £5', W(-140, -284 * G_.ky), 'r', { z: 42, k: on('6@five', .3) }); }
    if (t > w(7, 'most') && t < w(8)) { ring('C', 'g', 1); k.tag('dearest first?', W(-175, -284 * G_.ky), 'w', { z: 44, k: on('7@most', .3) }); }
    if (past('8@Not') && t < w(8, 'take') + .1) k.tag('you want both', W(0, -284 * G_.ky), 'g', { z: 48, k: on('8@both', .3) });
    // cost an hour divided by hours
    const SC = { D: ['1 ÷ 1 = ', '1', '9@one'], C: ['5 ÷ 6 = ', '0.83', '9@zero'], A: ['3 ÷ 4 = ', '0.75', '9@seventy'], B: ['1 ÷ 2 = ', '0.5', '9@only'] };
    if (t > w(8, 'take') && t < w(10, 'D') - .15) [...CK].forEach((q, i) => { const [a, v, when_] = SC[q], y = st[i].y; if (t < w(8, 'what')) return; k.tag(a + (past(when_) ? v : '?'), W(190, y), past(when_) ? 'g' : 'w', { z: 44, k: cl((t - w(8, 'divide') - i * .08) / .3) }); });
    if (past('10@D')) [...CK].forEach((q, i) => k.tag(SC[q][1], W(-270, st[i].y - 34), 'n', { z: 36, k: cl((t - w(10, 'D') - .2) / .3) }));
    if (past('10@big') && t < w(10, 'D')) k.tag('biggest first', W(0, -284 * G_.ky), 'g', { z: 48, k: on('10@big', .3) });
    if (t > w(11, 'swap') && t < w(11, 'worse') + .25) k.tag('swap: dearer', W(-175, -284 * G_.ky), 'r', { z: 44, k: on('11@swap', .3) });
    if (t > w(13) - .1) ring('B', 'b', 1);
    slide(k, L, '#ffffff', '#151515');
  },
});
// ------------------------------------------------------------------ 134 · overbooked. Ten passengers, each a column as tall as the money they ask for, sorted cheapest first
const OTH = [40, 70, 90, 120, 150, 180, 220, 260, 300], LOW = [30, 45, 55, 70, 80, 180, 220, 260, 300], SCR = [6, 1, 4, 8, 3, 0, 9, 5, 2, 7], VY = 1.12, CW = 72, BASE = 215, colX = slot => -324 + slot * CW;
const head = (skin, hair, shirt) => G(C(.1, .15, .2, shirt, 0, -.34, 0, 10), S(.12, skin, 0, -.02, 0, 1), S(.125, hair, 0, .03, -.02, 1).sc(1, .75, 1));
const plane = () => { const o = G(C(.3, .3, 2.5, '#eef2fa', 0, -1.25, 0, 20).rz(-PI / 2), S(.3, '#eef2fa', 1.25, 0, 0, 2).sc(1.5, 1, 1), poly([[-1.25, .3], [-1.75, .2], [-1.95, .02], [-1.25, -.3]], .2, '#eef2fa', 0, 0, -.1), poly([[-1.2, .2], [-1.75, .85], [-1.95, .85], [-1.7, .15]], .08, '#e8605a', 0, 0, -.04), poly([[.25, -.1], [-.55, -.75], [-.85, -.75], [-.4, -.1]], .08, '#9fb2d8', 0, 0, .3), B(2.6, .05, .02, '#e8605a', 0, -.14, .31), poly([[1.3, .2], [1.55, .12], [1.62, .0], [1.3, .02]], .05, '#38507a', 0, 0, .26)); o.add(...N(10, i => D(.075, '#38507a', -1.02 + i * .22, .07, .31, 16))); return o; };
const meal = () => G(G(poly([[-.42, -.3], [.42, -.3], [.42, .34]], .2, '#f2d9a0', 0, 0, -.1), poly([[-.3, -.24], [.36, -.24], [.36, .22]], .04, '#5cb870', 0, 0, .11), poly([[-.12, -.2], [.32, -.2], [.32, .1]], .04, '#e8605a', 0, 0, .14)).at(-.62, 0, 0), G(C(.17, .17, .62, '#ff8a2a', 0, -.34, 0, 16), C(.075, .15, .16, '#ffb060', 0, .28, 0, 14), C(.08, .08, .07, '#ffffff', 0, .44, 0, 12), B(.3, .22, .02, '#ffffff', 0, -.2, .17)).at(.06, .04, 0), G(R(.5, .66, .16, '#2a6ae8', 0, -.33, 0, .09), texq(.44, .3, (g, w, h) => word(g, 'CRISPS', w / 2, h / 2, h * .42, '#ffe066'), 0, 0, .1, 0, { cut: true, res: 500, glow: 1 })).at(.72, 0, 0));
F.QQ134 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'office', look: LOOK, music: 'spy*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@five', 'seats needed', '5', 'g'], ['3@writes', 'all write', 'a price', 'b'], ['3@lowest', '5 lowest', 'get picked', 'n']],
  work: [['6@pay', 'paid your number: you ask more'], ['7@pay', 'pay all 5 the {g|6th lowest}'], ['9@write', 'too high: you might miss out'], ['10@write', 'too low: you get less']], answer: ['12@pay', 'pay the 6th lowest number'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:worry', 4: 'm:think+chin', 6: 's:smug+rest', 7: 'l:happy+rest', 8: 's:think', 9: 'l:sus+chin, s:worry', 10: 's:sad', 11: 's:happy', 12: 'm:happy, l:happy', 13: 's:happy+show, m&l:sus', 14: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#2d6193'); const w = (n, q, o = 0) => s.wt(n, q) + o; const skins = ['#f2c8a0', '#c98e62', '#e8b48c', '#8a5a3c', '#f6d2b4', '#a86e48', '#dca67c', '#70482f', '#efc097'], hairs = ['#3b2a20', '#d9ac5a', '#1c1717', '#c4602c', '#9a9a9f'], shirts = ['#e8a13c', '#c86ad8', '#e8705a', '#5cb870', '#f0c94a', '#8d7cf0', '#e85a8a', '#d0d6e4', '#b8733f'];
    const ppl = N(10, i => i < 9 ? head(skins[i], hairs[i % 5], shirts[i]) : head('#f2c8a0', '#6b3a22', '#1fc7bd')), cols = N(10, () => slab('#7f93c4', .16)), green = N(10, () => slab('#46c97e', .18)), mine = slab('#1fc7bd', .2), more = N(10, () => slab('#ffc64d@.6', .1)), jet = plane(), seats = N(5, () => G(R(.3, .42, .12, '#e8605a', 0, 0, -.05, .05), R(.3, .1, .28, '#b8433f', 0, -.08, .06, .03), B(.04, .2, .04, '#d0d6e4', 0, -.28, .05))), food = meal(), clouds = N(5, i => G(S(.3, '#e8f2ff@.5', 0, 0, 0, 2), S(.22, '#e8f2ff@.5', .3, -.05, 0, 2), S(.2, '#e8f2ff@.5', -.28, -.06, 0, 2)).at(0, 0, -1.2)); s.add(...ppl, ...cols, ...green, mine, ...more, jet, ...seats, food, ...clouds);
    const ME = [[0, 100], [w(6, "I'd", 0) + 0, 100], [w(6, 'two'), 200], [w(7) , 200], [w(7, 'pay'), 100], [w(8, 'write'), 60], [w(8, 'decides'), 205], [w(8, 'paid'), 100], [w(9, 'write'), 200], [w(10, 'write'), 60], [w(11), 60], [w(11, 'tell'), 100]];
    s.me = t => { let v = 100; for (let i = 1; i < ME.length; i++) if (t >= ME[i][0]) v = lerp(v, ME[i][1], eio((t - ME[i][0]) / .55)); return v; };
    // the others ask for less during line 10, so the price drops
    s.low = t => eio((t - w(10, 'too') + .2) / .5) * (1 - eio((t - w(12)) / .5));
    s.st = t => { const v = s.me(t), lo = s.low(t), val = N(10, i => i < 9 ? lerp(OTH[i], LOW[i], lo) : v), sort = eio((t - w(3, 'five') + .15) / .7); const slot = val.map((x, i) => { const r = i < 9 ? i + cl((x - v) / 14 + .5) : val.slice(0, 9).reduce((a, o) => a + cl((v - o) / 14 + .5), 0); return lerp(SCR[i], r, sort); }); const price = lerp(150, 80, lo); return { val, slot, price, v }; };
    s.sfx.push({ n: 'wrong', t: w(2, 'give'), g: .25 }, { n: 'paper', t: w(3, 'writes'), g: .5 }, { n: 'slide', t: w(3, 'five') - .1, g: .4 }, { n: 'coin', t: w(7, 'sixth'), g: .5 });
    return t => {
      const Z = frame(s, t), S_ = s.st(t), base = BASE * Z.ky, J = joking(s);
      const up = eio((t - w(3) + .1) / .5), ps = lerp(1.25, .82, up); jet.position.set(Z.X(14 + 16 * sin(t * .5)), Z.Y(lerp(-190, -250, up) * Z.ky) + .03 * sin(t * 1.3), 0); jet.scale.setScalar(ps); jet.rotation.set(.12, -.2, .03 * sin(t * .8));
      clouds.forEach((c, i) => { c.position.set(Z.X(((i * 217 + t * 34) % 940) - 470), Z.Y((-290 + i * 80) * Z.ky), -1.2); c.scale.setScalar(.8 + .15 * (i % 3)); });
      seats.forEach((o, i) => { const q = cl((t - w(2, 'five') - i * .1) / .3), out = 1 - cl((t - w(3) + .15) / .3); o.visible = q * out > 0; o.position.set(Z.X(-240 + i * 120), Z.Y(30 * Z.ky - 30 * sin(PI * cl((t - w(2, 'give') - i * .12) / .4))), 0); o.scale.setScalar(1.35 * back(q) * out + .001); o.rotation.y = -.3; });
      const raise = eo((t - w(3, 'how')) / .5), pick = eio((t - w(3, 'picked') + .5) / .3), pay = eio((t - w(7, 'sixth')) / .5);
      ppl.forEach((o, i) => { const x = colX(S_.slot[i]); o.position.set(Z.X(x), Z.Y(base + 40), .2); o.scale.setScalar(1.3); });
      for (let i = 0; i < 10; i++) { const x = colX(S_.slot[i]), top = base - S_.val[i] * VY * Z.ky * raise, picked = S_.slot[i] < 4.5 && pick > .5; const o = i === 9 ? mine : picked ? green[i] : cols[i]; cols[i].visible = green[i].visible = false; if (i === 9) mine.visible = false; fit(o, Z, x - 27, top, x + 27, base); const ptop = base - S_.price * VY * Z.ky; if (picked && pay > 0) fit(more[i], Z, x - 27, lerp(top, ptop, pay), x + 27, top - 2); else more[i].visible = false; }
      food.visible = t >= J; if (food.visible) { front(food, Z.L, .53, .8 + .006 * sin(t * 2.2), 1.45 * back(cl((t - J - .05) / .35))); food.rotation.set(.05, -.15, -.03); }
    };
  },
  draw(k) {
    const { g, t, s, past, at, on } = k, G_ = geo(s, t), { L, W, ky } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, S_ = s.st(t), base = BASE * ky, Y = v => base - v * VY * ky, raise = eo((t - w(3, 'how')) / .5);
    const me = S_.slot[9], mx = colX(me);
    if (t > 2.3) {
      if (past('2@five') && t < w(3)) k.tag('5 must give up seats', W(0, 120 * ky), 'r', { z: 52, k: on('2@five', .3), a: 1 - cl((t - w(3) + .2) / .2) });
      for (let i = 0; i < 10; i++) if (t > w(3, 'how')) k.tag(String(Math.round(S_.val[i] / 5) * 5), W(colX(S_.slot[i]), Y(S_.val[i] * raise) - 24), i === 9 ? 'b' : 'w', { z: 30, k: cl((t - w(3, 'how') - SCR[i] * .06) / .25) });
      k.tag('you', W(mx, base + 100), 'b', { z: 38, k: cl((t - 2.4) / .3) });
    }
    const line = (v, c, a, x0 = -362, x1 = colX(4) + 34, wd = 8, dash) => { if (a <= 0) return; const [p, y] = W(x0, Y(v)), [q] = W(x1, 0); k.seg(p, y, q, y, c, wd, { a, dash }); };
    if (past('3@lowest') && t < w(7)) { const a = cl((t - w(3, 'picked') + .4) / .3); k.tag('5 lowest: picked', W(colX(2), Y(150) - 62), 'n', { z: 40, a, k: 1 }); }
    // what you'd be happy with
    if (t > w(6, 'happy') && t < w(12)) { line(100, 'b', on('6@happy', .3), mx - 58, mx + 58, 8, [14, 9]); k.tag('happy at £100', W(Math.min(240, Math.max(-240, mx)), base - 30), 'b', { z: 38, k: on('6@one', .3), a: t > w(7) && t < w(8) ? 0 : 1 }); }
    if (t > w(6, 'two') && t < w(7)) k.tag('ask £200 instead', W(130, Y(200) - 76), 'r', { z: 44, k: on('6@two', .3) });
    // the price all five get
    if (past('7@sixth')) { const a = on('7@sixth', .4); line(S_.price, 'g', a, -362, colX(5) + 30, 9); k.tag(`all 5 get £${Math.round(S_.price)}`, W(-185, Y(S_.price) - (S_.price > 100 ? 66 : 70)), 'g', { z: 46, k: a }); if (t < w(8) || past('12')) k.tag(past('12') ? 'lowest not picked' : '6th lowest', W(colX(5) + 66, Y(S_.price) - 76), 'g', { z: 40, k: past('12') ? on('12@lowest', .3) : a }); }
    if (t > w(8, 'decides') - .4 && t < w(9)) k.tag(me < 4.5 ? 'you: picked' : 'you: not picked', W(120, Y(300) - 50), me < 4.5 ? 'n' : 'r', { z: 46, k: on('8@picked', .3) });
    const gap = (v0, v1, str, a, side) => { if (a <= 0) return; const [x0, y0] = W(mx - 31, Y(v1)), [x1, y1] = W(mx + 31, Y(v0)); box2(k, x0, y0, x1, y1, 'r', 6, a, 'rgba(255,70,80,.45)'); k.tag(str, W(Math.min(245, Math.max(-245, mx + side)), Y(v1) - 92), 'r', { z: 44, k: a }); };
    if (t > w(9, 'miss') && t < w(10)) gap(100, 150, 'missed out!', on('9@miss', .3), 0);
    if (t > w(10, 'stuck') && t < w(11)) gap(80, 100, 'stuck with £80', on('10@stuck', .3), 90);
    if (t > w(11, 'truth') - .1 && t < w(12)) { k.tick(...W(mx, Y(100) - 90), 34, 'n', on('11@truth', .35)); }
    slide(k, L, '#ffffff', '#1d4f8f');
  },
});
// ------------------------------------------------------------------ 136 · rent or buy. The money you hand over, stacked next to what you'd have paid if you had known the day
const NU = 21, FL = 240, XY = -92, XB = 175;
const radiator = () => { const o = G(...N(6, i => R(.16, .9, .18, '#cfd6e6', -.5 + i * .2, -.45, 0, .07)), B(1.25, .08, .1, '#9aa6bf', 0, .25, -.02), B(1.25, .08, .1, '#9aa6bf', 0, -.33, -.02), poly([[-.05, .5], [.09, .14], [-.04, .06], [.08, -.5], [.02, -.5], [-.12, .1], [.01, .17], [-.11, .5]], .04, '#e8403a', 0, 0, .11)); o.ice = N(5, i => poly([[-.06, 0], [.06, 0], [0, -.2 - .06 * (i % 2)]], .04, '#bfe4ff', -.46 + i * .23, -.45, .06)); o.add(...o.ice); return o; };
const fire = () => G(R(.62, .72, .3, '#f07a2a', 0, -.34, 0, .09), B(.46, .08, .02, '#ffe066!', 0, .1, .16), B(.46, .08, .02, '#ffe066!', 0, -.06, .16), B(.46, .08, .02, '#ffe066!', 0, -.22, .16), B(.1, .08, .2, '#4a4f60', -.2, -.42, 0), B(.1, .08, .2, '#4a4f60', .2, -.42, 0));
const carton = () => G(R(.74, .74, .34, '#c99a5e', 0, -.37, 0, .04), B(.14, .75, .02, '#a87c44', 0, -.37, .175), texq(.5, .34, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); word(g, 'HEATER', w / 2, h * .55, h * .36, '#7a3d10'); }, 0, -.05, .19, 0, { res: 500, glow: 1 }));
const coat = (s, p) => { const c = '#e2582d', c2 = '#c94a23', parts = [], add = (m, to) => { parts.push(m); m.in(to); }; for (let i = 0; i < 4; i++) add(C(.3 + (i % 2) * .012, .3, .125, i % 2 ? c2 : c, 0, .01 + i * .137, 0, 12).sc(1, 1, .76), p.torso); add(T(.15, .075, c, 0, .57, -.01, 10, {}, TAU, 6).rx(PI / 2), p.torso); add(B(.014, .53, .012, '#ffe0c8', 0, .02, .232), p.torso); for (const a of p.arms) { add(C(.092, .082, .29, c, 0, -.28, 0, 10), a.up); add(C(.082, .07, .25, c2, 0, -.245, 0, 10), a.lo); } const hat = G(S(.262, '#2f7fe0', 0, 0, 0, 2).sc(1, .72, .92), C(.262, .262, .08, '#2462b8', 0, -.03, 0, 16).sc(1, 1, .92), S(.07, '#ffffff', 0, .22, 0, 1)).at(0, .2, -.01); add(hat, p.head); return parts; };
F.QQ136 = lesson({
  skin: SK.call, n: 15, ask: 4, feats: ['Brainteasers', 'Probability', 'Interview questions'], mood: 'office', look: LOOK, music: 'lofi*.65', cy: [960, 960, 960], y0: 968,
  facts: [['2@ten', 'rent', '£10 a day', 'b'], ['2@one', 'buy', '£100', 'g'], ['3@long', 'fixed in', '? days', 'r']],
  work: [['6@times', 'buy day 1: could be {r|10×} too much'], ['8@rent', 'rent 9 days, then buy'], ['10@ninety', 'worst: 90 + 100 = ', '11@one', '{r|£190}'], ['12@one', '190 ÷ 100 = {g|1.9×} at worst']], answer: ['13@buy', 'rent 9 days, buy on day 10'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:worry, s:sad', 3: 's:sad', 4: 'm:think+chin', 6: 's:think', 7: 'l:sus+chin, s:worry', 8: 'l:happy+rest', 9: 's:happy', 10: 'l:think', 11: 's:pout', 12: 'l:happy', 13: 'm:happy, l:happy', 14: 's:flat+cross, m&l:sus', 15: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#27405e'); const w = (n, q, o = 0) => s.wt(n, q) + o; const rad = radiator(), rent = fire(), buy = carton(), floor = slab('#5a4a44'), notes = N(NU, () => slab('#4a9df0', .2)), known = N(10, () => slab('#46c97e', .2)), block = slab('#e8902e', .22), mini = carton(), days = N(10, () => slab('#dfe6f5', .08)), lit = N(10, () => slab('#4a9df0', .1)), flakes = N(26, i => { const r = rng('flake' + i); const o = S(.012 + .012 * r(), '#eaf4ff', 0, 0, 0, 1); o.k = [r() * 764 - 382, r(), .5 + r()]; return o; });
    s.add(rad, rent, buy, floor, ...notes, ...known, block, mini, ...days, ...lit, ...flakes); const gear = coat(s, s.P.s), J = joking(s);
    // what you have paid: days rented, whether the heater is bought on top, and what knowing the day would have cost
    const Kf = [[0, 0, 0, 0], [w(6, 'buy'), 0, 1, 0], [w(6, 'fixed'), 0, 1, 1], [w(7) - .1, 1, 0, 0, 0], [w(7, 'keep'), 21, 0, 10, 2.4], [w(8) - .15, 0, 0, 0], [w(8, 'rent'), 9, 0, 0, 1], [w(8, 'buy'), 9, 1, 0], [w(9) - .1, 4, 0, 4], [w(10) - .1, 0, 0, 0], [w(10, 'fixed'), 9, 0, 0, .9], [w(10, "You've"), 9, 0, 0], [w(10, 'bought', 0) , 9, 0, 0], [w(10, 'then'), 9, 1, 0], [w(11, 'could'), 9, 1, 10]];
    s.pile = t => { let a = [0, 0, 0]; let r = 0, b = 0, k = 0; for (const q of Kf) { if (t < q[0]) break; const e = cl((t - q[0]) / (q[4] || .45)); r = lerp(r, q[1], e); b = lerp(b, q[2], eo(e)); k = lerp(k, q[3], e); } return { r, b, k }; };
    s.sfx.push({ n: 'wrong', t: w(2, 'broken'), g: .25 }, { n: 'coin', t: w(6, 'buy'), g: .4 }, ...N(8, i => ({ n: 'click', t: w(7, 'keep') + i * .25, g: .35 })), { n: 'coin', t: w(8, 'buy'), g: .5 }, { n: 'coin', t: w(10, 'then'), g: .5 }, { n: 'swoop', t: J, g: .4 });
    return t => {
      const Z = frame(s, t), ky = Z.ky, fl = FL * ky, u = 19.5 * ky, P_ = s.pile(t), big = 1 - eio((t - w(6) + .35) / .5);
      // the three things, big at first, then small at the sides
      const put = (o, x0, y0, sc0, x1, y1, sc1, q = 1) => { o.position.set(Z.X(lerp(x1, x0, big)), Z.Y(lerp(y1, y0, big) * ky), 0); o.scale.setScalar(Math.max(.001, lerp(sc1, sc0, big) * q)); o.visible = q > 0; };
      put(rad, 0, -170, 2.2, -292, 150, .7); rad.rotation.z = .03 * sin(t * 40) * span(t, w(2, 'broken'), w(2, 'broken') + .5, .1); put(rent, -185, 85, 1.75, -292, -40, .72, back(cl((t - w(2, 'rent') + .1) / .35))); put(buy, 185, 85, 1.75, 318, 45, .7, back(cl((t - w(2, 'buy') + .1) / .35)));
      flakes.forEach(o => { const [x, p, v] = o.k; o.position.set(Z.X(x + 14 * sin(t + p * 9)), Z.Y((((p + t * .07 * v) % 1) - .5) * Z.L.h), -.9); });
      fit(floor, Z, -382, fl, 382, fl + 16); const mk = 1 - big;
      notes.forEach((o, i) => { const q = cl(P_.r - i); fit(o, Z, XY - 74, fl - (i + 1) * u + 3 - (1 - q) * 30, XY + 74, fl - i * u - (1 - q) * 30); if (q <= 0 || mk < .5) o.visible = false; o.rotation.x = .2; });
      const by = fl - P_.r * u; fit(block, Z, XY - 74, by - 10 * u * P_.b + 2, XY + 74, by); if (P_.b < .02) block.visible = false; block.rotation.x = .08; mini.visible = P_.b > .5; if (mini.visible) { mini.position.set(Z.X(XY), Z.Y(by - 5 * u), .2); mini.scale.setScalar(.6); }
      known.forEach((o, i) => { const q = cl(P_.k - i); fit(o, Z, XB - 74, fl - (i + 1) * u + 3, XB + 74, fl - i * u); if (q <= 0) o.visible = false; o.rotation.x = .2; });
      days.forEach((o, i) => { const q = cl((t - w(3, 'nobody') - i * .07) / .25), x = -324 + i * 72, y = -262 * ky, on_ = P_.r > i + .5 && t > w(7) && mk > .5; fit(o, Z, x - 32 * q, y - 32 * q, x + 32 * q, y + 32 * q, -.04); fit(lit[i], Z, x - 32, y - 32, x + 32, y + 32, -.02); if (!on_) lit[i].visible = false; else o.visible = false; });
      for (const m of gear) m.visible = t >= J;
    };
  },
  draw(k) {
    const { g, t, s, past, at, on } = k, G_ = geo(s, t), { L, W, ky } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, P_ = s.pile(t), fl = FL * ky, u = 19.5 * ky, dy = -262 * ky;
    const big = 1 - eio((t - w(6) + .35) / .5);
    if (t > 2.2) {
      if (t < w(6)) { const a = 1 - cl((t - w(6) + .4) / .2); if (past('2@broken')) k.tag('broken', W(0, -62 * ky), 'r', { z: 48, k: on('2@broken', .3), a }); if (past('2@rent')) k.tag('rent: £10 a day', W(-185, 222 * ky), 'b', { z: 46, k: on('2@ten', .3), a }); if (past('2@buy')) k.tag('buy: £100', W(185, 222 * ky), 'g', { z: 46, k: on('2@one', .3), a }); }
      // days, and the one it gets fixed on
      if (past('3@nobody')) { for (let i = 0; i < 10; i++) { const [x, y] = W(-324 + i * 72, dy); g.save(); g.globalAlpha *= cl((t - w(3, 'nobody') - i * .07 - .1) / .2); word(g, String(i + 1), x, y + 2, 36, '#16223c'); g.restore(); } if (t < w(6)) { const d = [6, 2, 8, 4, 9, 1, 7][Math.floor(Math.max(0, t - w(3, 'how')) * 3) % 7]; const [x, y] = W(-324 + d * 72, dy); box2(k, x - 36, y - 36, x + 36, y + 36, 'g', 8, on('3@how', .2)); k.tag('fixed on day ?', W(0, dy + 76), 'g', { z: 44, k: on('3@long', .3) }); } }
      const fix = (d, str, q) => { const [x, y] = W(-324 + (d - 1) * 72, dy); box2(k, x - 36, y - 36, x + 36, y + 36, 'n', 9, q); k.tag(str, [Math.max(L.cx - 250, Math.min(L.cx + 230, x)), y + 70], 'n', { z: 40, k: q }); };
      if (t > w(6, 'fixed') && t < w(7)) fix(2, 'fixed tomorrow', on('6@fixed', .3));
      if (t > w(9, 'fixed') - .3 && t < w(10)) fix(5, 'fixed: day 5', on('9@fixed', .3));
      if (t > w(10, 'fixed') + .4 && t < w(13)) fix(10, 'fixed just after you buy', cl((t - w(10, 'fixed') - .4) / .3));
      if (t > w(8, 'day') - .1 && t < w(9) || past('13')) { const [x, y] = W(-324 + 9 * 72, dy); const q = past('13') ? on('13@buy', .3) : on('8@day', .3); box2(k, x - 36, y - 36, x + 36, y + 36, 'g', 9, q); k.tag('buy on day 10', W(195, dy + 70), 'g', { z: 42, k: q }); }
      // the two piles
      const you = Math.round(P_.r) * 10 + (P_.b > .5 ? 100 : 0), best = Math.round(P_.k) * 10;
      if (past('6@buy') && big < .5) { const top = fl - (P_.r + 10 * P_.b) * u; if (you > 0) k.tag(`£${you}${t > w(7, 'forever') - .3 && t < w(8) ? '+' : ''}`, W(XY, Math.max(top - 32, dy + 68 + (t > w(7) && t < w(8) ? 0 : 10))), P_.b > .5 && P_.r > 1 ? 'r' : 'w', { z: 52, k: 1 }); if (best > 0) k.tag(`£${best}`, W(XB, fl - P_.k * u - 32), 'n', { z: 52, k: 1 }); k.tag('you pay', W(XY, fl + 48), 'w', { z: 40, k: 1 }); k.tag(t > w(7) && t < w(8) ? 'just buying' : 'if you knew', W(XB, fl + 48), 'w', { z: 40, k: 1 }); }
    }
    if (t > w(6, 'times') - .5 && t < w(7)) k.tag('10× too much', W(XB, fl - 7 * u), 'r', { z: 52, k: on('6@ten', .3) });
    if (t > w(7, 'forever') - .2 && t < w(8)) { k.arrow(...W(XY - 112, fl - 40), ...W(XY - 112, dy + 110), 'r', 12, { k: on('7@forever', .5) }); k.tag('forever?', W(XB, fl - 12 * u), 'r', { z: 48, k: on('7@forever', .3) }); }
    if (t > w(9, 'lowest') && t < w(10)) k.tag('same: best price', W(45, fl - 9 * u), 'n', { z: 46, k: on('9@lowest', .3) });
    if (t > w(10, 'ninety') && t < w(13)) { k.tag('£90 rent', W(XY - 185, fl - 4.5 * u), 'b', { z: 40, k: on('10@ninety', .3) }); if (past('10@then')) k.tag('£100 buy', W(XY - 185, fl - 14 * u), 'g', { z: 40, k: on('10@then', .3) }); }
    if (past('12@one') && t < w(14) - .1) k.tag('1.9× at most', W(205, fl - 14 * u), 'g', { z: 54, k: on('12@one', .3) });
    slide(k, L, '#ffffff', '#c9521b');
  },
});
export default F;
