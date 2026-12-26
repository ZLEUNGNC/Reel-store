// Poster 2: stations, sidings, a car park, a metro map. Swiss, four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, D, poly, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod, setRod, THREE, T } from '../../core/base2.mjs'; import { lesson, orbit, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const LOOK = { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.66, .66, .66], ground: [.5, .5, .5], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .2, aor: .2, sat: 1.1 }; const F = {};
// ---- one reel's inks: k dark, a first accent, b second accent, p paper
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const inks = ({ k, a, b, p }) => { const Cc = [rgb(k), rgb(a), rgb(b), rgb(p), rgb(a).map(v => v * .68 | 0)]; let T = null; return (out, t, s) => { const w = s.W_ || 1080, h = out.length / 4 / w, n = w * h; if (!T || T.length !== n) T = new Uint8Array(n);
  for (let q = 0, i = 0; q < n; q++, i += 4) { const r = out[i], g = out[i + 1], bl = out[i + 2], l = (r * 77 + g * 150 + bl * 29) >> 8; const x = q % w, y = (q / w) | 0; T[q] = r > 80 && r > g * 1.9 && r > bl * 1.7 ? (r < 118 ? 4 : 1) : r > 130 && g > bl * 1.7 && r > bl * 1.9 ? 2 : l < 70 ? 0 : l < 122 ? ((x + y) % 12 < 6 ? 0 : 3) : 3; }
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) { const m = Cc[T[q]], c = Cc[T[x ? q - 1 : q]], d = Cc[T[y ? q - w : q]], e = Cc[T[x < w - 1 ? q + 1 : q]], f = Cc[T[y < h - 1 ? q + w : q]], i = q * 4; out[i] = (m[0] * 4 + c[0] + d[0] + e[0] + f[0]) >> 3; out[i + 1] = (m[1] * 4 + c[1] + d[1] + e[1] + f[1]) >> 3; out[i + 2] = (m[2] * 4 + c[2] + d[2] + e[2] + f[2]) >> 3; } }; };
const headText = (g, s, y, c) => small(g, s, 540, y, 42, c, { font: 'InterX', z: 34 });
const skinOf = ({ k, a, b, p }) => ({ ...SK.poster, col: { w: k, s: k, g: a, b: k, n: k, r: a, p: a }, casing: p, discS: p, discT: p,
  panel(g, x, y, w, h, kind) { g.fillStyle = kind === 'answer' || kind === 'ask' || kind === 'pin' ? a : kind === 'chip' ? k : p; if (kind === 'board') { g.fillRect(0, y, 1080, 1920 - y); g.fillStyle = k; g.fillRect(0, y, 1080, 14); return; } if (kind === 'ask' || kind === 'pin') { const f = g.fillStyle; g.fillStyle = p; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = f; } g.fillRect(x, y, w, h); if (kind === 'chip') { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y + 4, w - 8, h - 8); } },
  ansT: p, askT: p, chipW: p, pauseB: k, pauseI: p, bul: (g, q, x, y, r, on, kk, c) => { g.save(); g.globalAlpha *= kk; g.fillStyle = c || (on ? a : k); g.fillRect(x - r, y - r, r * 2, r * 2); g.font = `${r * 1.35}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = p; g.fillText(q, x, y + r * .06); g.restore(); },
  head: (g, s, y) => { g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); SK.poster.head(g, s, y); g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); headText(g, s, y, k); },
  capt: { ...SK.poster.capt, c: k, c2: a, link: a, plate: g => { g.fillStyle = p; g.fillRect(0, 1484, 1080, 436); } }, capt2: { c: p, link: '#ffffff' },
  fin: { ...SK.poster.fin, w1: p, w2: k, w3: p, bell: p, chip: p, chipT: k, chipI: k, box: p, boxT: k, go: k, back: (g, q) => { g.fillStyle = a; g.fillRect(0, 0, 1080 * eo(q), 1920); } } });
// words drawn straight on the picture
const ink = (g, str, x, y, z, c, q = 1, al = 'center') => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.font = `${z}px InterX`; g.letterSpacing = `${-.035 * z}px`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, 0, z * .03); g.letterSpacing = '0px'; g.restore(); };
const box = (g, x, y, w, h, fill, line, q = 1) => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.fillStyle = fill; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = line; g.lineWidth = 8; g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); };
// the firm's sign lies flat over the scene and slides off the top
const signOn = (s, firm, title, x, z, y = .9, w = 8.5) => { const sg = plate(firm, title, 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: 'InterX', lw: .56, ly: .4, d: .1 }), o = G(sg.rx(-PI / 2)); o.scale.setScalar(w / 8.5); s.add(o); s.bnr = t => { const k = ei((t - 1.15) / 1.0); o.position.set(x, y, z - 13 * k); o.visible = k < 1; }; };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
const top = (h, at = [0, 0, 0]) => ({ at, az: 0, el: 89.9, fov: 7, h }), tilt = (h, el, at, az = 0, fov = 30) => ({ at, az, el, h, fov });
// a flat shape lying on the ground: points are [x, z], y is its underside
const lay = (pts, y, h, c) => poly(pts.map(p => [p[0], -p[1]]), h, c).rx(-PI / 2).at(0, y + h / 2, 0);
const ring = (pts, y, r, c) => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return rod([p[0], y, p[1]], [q[0], y, q[1]], r, c); });
// turn something about the upright line through (x, z)
const turn = (o, x, z, a, y = 0, dx = 0, dz = 0) => { o.rotation.y = a; o.position.set(x - (x * cos(a) + z * sin(a)) + dx, y, z - (-x * sin(a) + z * cos(a)) + dz); };
const mean = P_ => P_.reduce((a, p) => [a[0] + p[0] / P_.length, a[1] + p[1] / P_.length], [0, 0]);
// ------------------------------------------------------------------ 258 · the station from above. Seven trains laid across a morning, a sweeping line, and the platforms underneath filling as it goes
const I258 = { k: '#2b1a12', a: '#0b7a75', b: '#ff8a65', p: '#e4f0fa' };
const ARR = [540, 550, 560, 575, 580, 590, 600], DEP = [565, 555, 595, 585, 620, 598, 605], PLAT = [0, 1, 1, 0, 2, 0, 0];
const TX = m => -4.3 + (m - 540) / 80 * 8.6, ROW = i => -2.4 + i * .46, PZ = k => 1.28 + k * .58;
const car = (len, col) => { const body = B(1, .2, .39, col, 0, 0, 0), roof = B(.8, .03, .1, WHT, 0, .2, 0), o = G(body, roof); o.len = l => { body.scale.x = l; roof.scale.x = l; }; o.len(len); return o; };
F.QQ258 = lesson({
  skin: skinOf(I258), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Timed OA prep'], mood: 'day', look: LOOK, post: inks(I258), music: 'waltz*.45', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@7', '', '7 trains', 'r'], ['3@bar', 'a bar:', "when it's there"], ['4@outside', '', 'nobody waits outside']],
  cast: { c: ['s1 h:crop/black hat:police/black t:suit/black l:black f:black nomark mo:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 12: 'c:flat+shrug', 13: 'c:flat+rest' },
  work: [['6@same', 'count who is here at once'], ['8@more', 'in: +1', '8@less', ',  out: \u22121'], ['9@3', 'just before 9:45: {r|3}'], ['10@once', '{r|3} once more, never 4']], answer: ['11@3', '3 platforms'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const bars = N(7, i => { const o = G(car(1, BLK), car(1, RED)), nose = G(lay([[0, -.195], [.14, 0], [0, .195]], 0, .2, BLK), lay([[0, -.195], [.14, 0], [0, .195]], 0, .2, RED)); s.add(o); s.add(nose); o.set = (x0, x1, z, hot) => { const L = x1 - x0 - .14; o.children[0].len(L); o.children[1].len(L); o.children[0].visible = !hot; o.children[1].visible = hot; nose.children[0].visible = !hot; nose.children[1].visible = hot; o.position.set(x0 + L / 2, 0, z); nose.position.set(x0 + L, 0, z); }; o.show = v => { o.visible = nose.visible = v; }; return o; });
    // the platforms: a strip to stand on and two rails
    const plats = N(3, k => { const o = G(B(8.6, .08, .17, YEL, 0, -.12, .29), B(8.6, .03, .035, BLK, 0, -.14, -.13), B(8.6, .03, .035, BLK, 0, -.14, .13)); o.position.z = PZ(k); s.add(o); return o; });
    const inTrain = () => { const o = G(car(2.3, RED), lay([[0, -.17], [.24, 0], [0, .17]], 0, .2, RED).at(1.15, .1, 0), B(.12, .03, .26, BLK, 1.02, .2, 0)); s.add(o); return o; };
    const here = N(7, inTrain), demo = inTrain(), wait = inTrain();
    const head = rod([0, .42, -2.72], [0, .42, .62], .08, YEL), grip = S(.11, YEL, 0, .42, -2.72, 1); const line = G(head, grip); s.add(line);
    const X = s.X = { seven: w(2, '7') - .15, gets: w(2, 'gets') - .1, waits: w(2, 'waits'), leaves: w(2, 'leaves') - .1, bar: w(3, 'bar') - .25, out: w(4, 'outside') - .5, q: w(4) - .2, line: w(6, 'same') - .3, quip: w(12) - .55, late: w(12, 'late') - .1, need: w(11, '3') - .15 };
    const keys = [[X.line, 540], [w(7, 'run'), 540], [w(7, 'touching') + .4, 547], [w(8, 'comes') - .25, 547], [w(8, 'more') + .2, 551.5], [w(8, 'leaves') - .2, 551.5], [w(8, 'less') + .2, 557], [w(9, 'Most'), 557], [w(9, '2') + .3, 574], [w(9, 'here') - .25, 574], [w(9, 'here') + .5, 582], [w(10, 'gets') - .2, 582], [w(10, '3') + .1, 592], [w(10, 'never') - .1, 592], [w(10, '4') + .4, 620], [w(11) - .1, 620], [X.need, 582]];
    s.my = { min: t => { if (t <= keys[0][0]) return 540; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], eio((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]))); return keys[keys.length - 1][1]; } };
    s.sfx.push(...N(7, i => ({ n: 'click', t: X.seven + i * .09, g: .25 })), { n: 'train', t: X.gets, g: .35 }, { n: 'slide', t: X.bar, g: .4 }, { n: 'pop', t: X.q, g: .3 }, { n: 'ding', t: w(9, 'here') + .5, g: .35 }, { n: 'ding', t: w(10, '3'), g: .3 }, ...N(3, k => ({ n: 'click', t: X.need + .2 + k * .2, g: .5 })), { n: 'horn', t: X.late + .2, g: .25 });
    signOn(s, 'CITI', 'How many platforms? #258', 0, -5.9, .9, 6.6);
    orbit(s, [[{ t: 0 }, top(17, [0, 0, -3.6]), 0], [{ t: 1.05 }, top(17, [0, 0, -.1]), 1.3], [{ t: X.line - .6 }, top(19.2, [0, 0, -.44]), .9], [{ t: X.quip }, tilt(20, 58, [1.2, 0, -.2], 0), 1.2]], .12);
    const man = guest(s, 'c', { from: 'right', x: 850, y: 560, h: 230, yaw: -.35, keep: 1 }); paint(s, 'c', YEL);
    return t => { man(t);
      const on = t >= X.line, m = s.my.min(t);
      bars.forEach((o, i) => { const born = t - X.seven - i * .09; o.show(born > 0); if (born <= 0) return; const go = eo(born / .45), k = eio((t - X.bar - i * .1) / .7); const late = eio((t - X.late - i * .07) / .6) * .3;
        const a0 = lerp(-6.8, -1.3, go), x0 = lerp(a0, TX(ARR[i]), k) + late, x1 = lerp(a0 + 2.6, TX(DEP[i]), k) + late; o.set(x0, x1, ROW(i), on && m >= ARR[i] && m < DEP[i] && t < X.late); });
      line.visible = on && t < X.quip + .2; line.position.x = TX(m);
      const second = w(8, 'comes') + .1, third = w(9, 'here') + .2; plats.forEach((o, k) => { const T0 = k === 0 ? w(2, 'station') - .2 : k === 1 ? second : third; const q = cl((t - T0) / .35); o.visible = q > 0; o.scale.x = Math.max(.01, eo(q)); o.position.y = t > X.need + .2 + k * .2 ? .1 * sin(PI * cl((t - X.need - .2 - k * .2) / .35)) : 0; });
      // one train shows what every train does
      const dq = eio((t - X.gets) / .7), dl = eio((t - X.leaves) / .8); demo.visible = t > X.gets && t < X.leaves + .8; demo.position.set(lerp(-6.5, 0, dq) + 7 * dl, -.05, PZ(0));
      const wq = eo((t - X.out) / .6); wait.visible = t > X.out && t < X.line; wait.position.set(lerp(-7, -3.2, wq) + .07 * sin(t * 9) * (wq >= 1 ? 1 : 0), -.05, PZ(0));
      here.forEach((o, i) => { const inQ = cl((m - ARR[i] + .6) / 1.6), outQ = cl((m - DEP[i]) / 1.6); o.visible = on && inQ > 0 && outQ < 1; o.position.set(lerp(-6.5, 0, eo(inQ)) + 6.5 * ei(outQ), -.05, PZ(PLAT[i])); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I258; const p = (x, z, y = .3) => P([x, y, z]);
    if (past('3@bar')) [[540, '9:00'], [570, '9:30'], [600, '10:00']].filter((q, i) => i === 1 || t < X.quip).forEach(([m, str], i) => { const a = p(TX(m), .82, 0); ink(g, str, a[0] + (i ? 0 : 36), a[1], 44, I.k, on('3@bar', .3)); });
    if (past(4) && t < X.line) { const v = p(1.0, PZ(1) + .1); ink(g, '?', v[0], v[1], 150, I.a, on('4@platforms', .3)); }
    if (t > X.line && t < X.quip) { const m = s.my.min(t), n = ARR.filter((a, i) => m >= a && m < DEP[i]).length; const v = p(TX(m), -2.98); const q = on('7@line', .3); if (q > 0) k.disc(String(n), Math.max(70, Math.min(1010, v[0])), v[1], n === 3 ? 62 : 48, n === 3 ? I.a : I.k, { k: q, tc: I.p }); }
    // platform numbers once we know
    if (t > X.need) N(3, i => { const v = p(-3.6, PZ(i), .2); k.disc(String(i + 1), v[0], v[1], 33, I.a, { k: cl((t - X.need - .2 - i * .2) / .25), tc: I.p }); });
  },
});
// ------------------------------------------------------------------ 377 · side on. The line runs along the top, the dead end dips below it
const I377 = { k: '#12303a', a: '#6d3bbd', b: '#9ccc3c', p: '#ffdcc2' };
const UY = 1.5, LY = -.85, JX = -.95, RX = -2.4, RL = Math.hypot(JX - RX, UY - LY), ENDX = -4.74, QX = [0, 1.3, 2.6, 3.9], NUM = [2, 4, 1, 3];
// where a wagon is: u runs along the top line until the points, then down into the siding
const way = u => { if (u >= JX) return [u, UY, 0]; const l = JX - u, an = Math.atan2(UY - LY, JX - RX); if (l < RL) return [lerp(JX, RX, l / RL), lerp(UY, LY, l / RL), an * sin(PI * cl(l / RL * .9 + .05))]; return [RX - (l - RL), LY, 0]; };
const inSiding = x => JX - RL - (RX - x);
const wagon = col => { const body = B(1.08, .74, .5, col, 0, .28, 0), hot = B(1.08, .74, .5, RED, 0, .28, 0), o = G(body, hot, B(1.16, .08, .56, BLK, 0, .24, 0), ...[-.3, .3].map(x => G(C(.17, .17, .14, BLK, 0, -.07, 0, 20), C(.055, .055, .16, WHT, 0, -.08, 0, 10)).rx(PI / 2).at(x, .17, .24))); o.lit = v => { body.visible = !v; hot.visible = v; }; o.lit(false); o.scale.setScalar(1.14); return o; };
const setOn = (o, u, straight) => { const q = straight ? [u, UY, 0] : way(u); o.position.set(q[0], q[1], 0); o.rotation.z = q[2]; };
F.QQ377 = lesson({
  skin: skinOf(I377), n: 14, ask: 5, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I377), music: 'western*.45', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@2', 'arrive:', '2, 4, 1, 3', 'r'], ['3@dead', '', '1 dead end'], ['4@order', 'leave:', '1, 2, 3, 4']],
  cast: { c: ['s1 h:crop/black hat:beanie/red t:apron/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 13: 'c:happy+hold', 14: 'c:smile+hold' },
  work: [['7@siding', '1 first, so 2 and 4 wait'], ['8@2', 'in: 2,', '8@4', ' then 4 behind it'], ['9@straight', '1 leaves. Next: {r|2}'], ['10@way', 'the {r|4} is in the way']], answer: ['12@no', 'no, it can\u2019t be done'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const rail = (a, b, c = BLK) => rod([a[0], a[1] - .05, 0], [b[0], b[1] - .05, 0], .055, c);
    s.add(rail([-6.5, UY], [JX, UY]), rail([JX, UY], [6.5, UY]));
    const sid = [[[JX, UY], [RX, LY]], [[RX, LY], [ENDX, LY]]], dark = G(...sid.map(([a, b]) => rail(a, b))), glow = G(...sid.map(([a, b]) => rail(a, b, RED))); s.add(dark); s.add(glow);
    // sleepers, and posts holding the top line up
    [-6, -4.8, 1.2, 2.6, 4.0, 5.4].forEach(x => s.add(B(.16, 2.2, .1, BLK, x < -5 ? -5.6 : x, UY - 2.35, -.5))); s.add(B(12, .22, .9, BLK, 0, LY - .36, -.2));
    const buf = G(B(.2, .85, .6, RED, 0, -.1, 0), B(.34, .2, .66, BLK, .1, .4, 0)); buf.position.set(ENDX - .1, LY, 0); s.add(buf);
    const W_ = NUM.map(() => { const o = wagon(YEL); s.add(o); return o; }), crate = [wagon(WHT), wagon(WHT)]; crate.forEach(o => { o.scale.setScalar(.72); s.add(o); });
    const X = s.X = { in: w(2, '4') - .25, num: [w(2, '2') - .1, w(2, '4#2') - .1, w(2, '1') - .1, w(2, '3') - .1], sid: w(3, 'siding') - .15, dead: w(3, 'dead') - .1, a: w(3, 'whatever') - .2, b: w(3, 'last') - .3, outB: w(3, 'come') - .15, outA: w(3, 'first') + .15, ord: w(4, 'order') - .1, ask: w(5) , one: w(7, '1') - .1, both: w(7, '2') - .1, two: w(8, '2') - .1, four: w(8, '4') - .1, go: w(9, '1') - .1, next: w(9, '2') - .1, back: w(10, 'back') - .2, way: w(10, 'way') - .3, else: w(11, 'anywhere') - .2, no: w(12, 'no') - .1, quip: w(13) - .55, swap: w(13, 'swap') - .1 };
    s.sfx.push({ n: 'train', t: X.in, g: .35 }, ...X.num.map(t => ({ n: 'click', t, g: .4 })), { n: 'thud', t: X.dead, g: .45 }, ...[X.a, X.b, X.outB, X.outA].map(t => ({ n: 'slide', t, g: .25 })), { n: 'train', t: X.two, g: .35 }, { n: 'train', t: X.four, g: .3 }, { n: 'whistle', t: X.go, g: .25 }, { n: 'thud', t: X.way + .35, g: .5 }, { n: 'wrong', t: X.else + 1.0, g: .35 }, { n: 'swoosh', t: X.swap, g: 0 }, { n: 'splash', t: X.swap, g: .35 }); s.sfx = s.sfx.filter(q => q.n !== 'swoosh');
    s.my = { u: (i, t) => { const rollIn = eo((t - X.in - i * .12) / 1.0); let u = QX[i] + 7 * (1 - rollIn);
        if (i === 0) u = lerp(u, inSiding(-4.0), eio((t - X.two) / 1.25));
        if (i === 1) { u = lerp(u, QX[0], eio((t - X.two - .5) / .7)); u = lerp(u, inSiding(-2.7), eio((t - X.four) / 1.15)); }
        if (i === 2) { u = lerp(u, QX[1], eio((t - X.two - .5) / .7)); u = lerp(u, QX[0], eio((t - X.four - .4) / .7)); u = lerp(u, -3.6, eio((t - X.go) / 1.1)); }
        if (i === 3) { u = lerp(u, QX[2], eio((t - X.two - .5) / .7)); u = lerp(u, QX[1], eio((t - X.four - .4) / .7)); u = lerp(u, QX[0] + .4, eio((t - X.go - .4) / .8)); }
        return u; } };
    const sg = plate('DEUTSCHE BANK', 'Stuck in the siding #377', 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: 'InterX', lw: .56, ly: .4, d: .1 }); sg.scale.setScalar(7.6 / 8.5); s.add(sg); s.bnr = t => { const k = ei((t - 1.15) / 1.0); sg.position.set(0, 4.6 + 11 * k, 1); sg.visible = k < 1; };
    const front = (h, at_) => ({ at: at_, az: 0, el: 0, fov: 8, h });
    orbit(s, [[{ t: 0 }, front(17.5, [-.14, 1.05, 0]), 0], [{ t: X.quip }, front(17.6, [-.14, .95, 0]), 1]], .12);
    const man = guest(s, 'c', { from: 'right', x: 880, y: 790, h: 200, yaw: -.35, keep: 1 }); paint(s, 'c', WHT);
    const brush = G(B(.14, .75, .12, BLK, 0, -.75, 0), B(.38, .14, .14, WHT, 0, 0, 0), B(.38, .3, .13, RED, 0, .14, 0)); s.add(brush);
    return t => { man(t);
      W_.forEach((o, i) => { o.visible = t > X.in; setOn(o, s.my.u(i, t), i >= 2);
        let hot = (i === 2 && t > X.one && t < X.both) || ((i === 0 || i === 1) && t > X.both && t < X.two) || (i === 0 && ((t > X.next && t < X.way) || t > X.back && t < X.way)) || (i === 1 && t > X.way && t < X.quip);
        o.lit(hot);
        const hop = (T0, d = .45) => .28 * sin(PI * cl((t - T0) / d)); o.position.y += hop(X.num[i]) + hop(X.ask + i * .12) + (i === 2 ? hop(X.one, .5) : 0) + (i < 2 ? hop(X.both + i * .25) : 0);
        if (i === 0 && t > X.way && t < X.way + .9) o.position.x += .22 * abs(sin((t - X.way) * 10)) * (1 - (t - X.way) / .9);
        if (i === 1) { const k = cl((t - X.else) / 2.0); if (k > 0 && k < 1) { const r = sin(PI * k); const u = lerp(inSiding(-2.7), -1.5, r); setOn(o, u); } } });
      glow.visible = t > X.sid && t < X.a; dark.visible = !glow.visible; buf.scale.y = 1 + .35 * sin(PI * cl((t - X.dead) / .5));
      // two blank ones show how a dead end works
      const A0 = JX - .1, ua = lerp(lerp(A0, inSiding(-4.1), eio((t - X.a) / .75)), A0, eio((t - X.outA) / .55)), ub = lerp(lerp(A0, inSiding(-3.1), eio((t - X.b) / .6)), A0, eio((t - X.outB) / .55));
      crate[0].visible = t > X.a && t < X.outA + .55; setOn(crate[0], ua); crate[1].visible = t > X.b && t < X.outB + .55; setOn(crate[1], ub);
      const onQ = t > X.quip + .15; brush.visible = onQ; if (onQ) { const k = eo((t - s.gst) / .5); place(s, t, brush, { x: 640 + 600 * (1 - k), y: 830 - 40 * sin(PI * cl((t - X.swap) / .7)), h: 190, up: 0, near: .4, roll: .5 + .35 * sin((t - X.swap) * 9) * (t > X.swap && t < X.swap + 1.1 ? 1 : 0) }); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I377;
    const hop = (o, i) => o; const sw = eio((t - X.swap - .1) / .8);
    const spot = i => { const u0 = s.my.u(i, t), q = i >= 2 ? [u0, UY, 0] : way(u0); let x = q[0], y = q[1]; if (i === 1) { const c = cl((t - X.else) / 2.0); if (c > 0 && c < 1) { const r = way(lerp(inSiding(-2.7), -1.5, sin(PI * c))); x = r[0]; y = r[1]; } } const up_ = (T0, d = .45) => .28 * sin(PI * cl((t - T0) / d)); y += up_(X.num[i]) + up_(X.ask + i * .12) + (i === 2 ? up_(X.one, .5) : 0) + (i < 2 ? up_(X.both + i * .25) : 0); if (i === 0 && t > X.way && t < X.way + .9) x += .22 * abs(sin((t - X.way) * 10)) * (1 - (t - X.way) / .9); const an = q[2]; return P([x - sin(an) * .74, y + cos(an) * .74, .3]); };
    NUM.forEach((n, i) => { const q = cl((t - X.num[i]) / .25); if (q <= 0) return; let v = spot(i); if (i < 2 && sw > 0) { const o = spot(1 - i); v = [lerp(v[0], o[0], sw), lerp(v[1], o[1], sw) - 120 * sin(PI * sw) * (i ? -.5 : 1)]; } const hot = i === 2 && t > X.one && t < X.both; box(g, v[0], v[1], 94, 94, I.p, I.k, q); ink(g, String(n), v[0], v[1], 86, I.k, q); });
    // the order they must leave in
    if (past('4@order') && t < X.quip + .2) { const a = P([-4.15, 3.35, 0]); ink(g, 'must leave:', a[0] - 40, a[1] - 66, 44, I.k, on('4@order', .3), 'left'); [1, 2, 3, 4].forEach((n, i) => { const v = P([-4.15 + i * .75, 3.25, 0]), q = cl((t - w4(i)) / .25); if (q <= 0) return; const done = i === 0 && t > X.go + .9, want = i === 1 && t > X.next; box(g, v[0], v[1], 72, 72, done ? I.b : want ? I.a : I.p, I.k, q); ink(g, String(n), v[0], v[1], 54, want ? I.p : I.k, q); }); }
    function w4(i) { return at(`4@${i + 1}`) - .05; }
    if (past('3@dead') && !past(4)) { const v = P([-4.0, -1.55, 0]); ink(g, 'dead end', v[0] + 40, v[1] + 10, 56, I.a, on('3@dead', .3)); }
    if (past('7@siding') && t < X.four) { const a = P([-.2, .9, 0]), b = P([-1.5, -.1, 0]); k.arrow(a[0] + 40, a[1], b[0] + 40, b[1], 'r', 16, { k: cl((t - at('7@siding') + .2) / .5), h: 44 }); }
    if (past('8@2') && t < X.go) { const v = P([-3.5, -1.6, 0]); ink(g, t < X.four ? 'first in' : 'first in, last out', v[0] + 70, v[1] + 5, 48, I.k, on('8@2', .3)); }
    if (t > X.way && t < X.else) { const v = P([-2.6, .95, .3]); k.tag('in the way', [v[0] + 40, v[1]], 'r', { k: cl((t - X.way) / .25), z: 50 }); }
    if (t > X.else && t < X.no) { const q = cl((t - X.else - .9) / .35); const v = P([-1.6, 2.0, .3]); if (q > 0) { k.cross(v[0], v[1], 46, 'r', q, 18); k.tag('it would leave before 2', [728, P([-1.9, 3.25, 0])[1]], 'r', { k: q, z: 48 }); } }
    if (t > X.no && t < X.quip) { const v = P([-3.35, -.2, .3]); k.cross(v[0], v[1], 90, 'r', cl((t - X.no) / .4), 26); }
    if (t > X.swap && t < s.wt(14)) { const a = spot(0), b = spot(1); k.pts(N(9, i => [lerp(a[0], b[0], i / 8), a[1] + 75 + 22 * sin(i * 1.9)]), 'r', 22, { a: cl((t - X.swap) / .3), casing: null }); }
  },
});
// ------------------------------------------------------------------ 191 · the car park from above. 100 spaces, painted in diagonal stripes
const I191 = { k: '#1a1a2a', a: '#c2247a', b: '#19b5c9', p: '#fff3a6' };
const CL = .7, CX = c => (c - 4.5) * CL, KIND = (r, c) => (r + c) % 4, KC = [YEL, RED, WHT, BLK];
const PARK = [...N(8, r => [[r, 0, 1], [r, 4, 1]]).flat(), [0, 8, 0], [0, 9, 0], [4, 8, 0], [4, 9, 0], [8, 0, 1], [8, 4, 1], [9, 0, 1], [9, 4, 1]];
const spotOf = ([r, c, across]) => across ? [CX(c) + 1.5 * CL, CX(r), 0] : [CX(c), CX(r) + 1.5 * CL, PI / 2];
const bus = () => G(R(2.68, .34, .56, RED, 0, .08, 0, .1), B(1.85, .03, .22, WHT, -.2, .42, 0), B(.2, .03, .44, BLK, 1.12, .42, 0), ...[-.9, .85].flatMap(x => [-.3, .3].map(z => B(.34, .16, .08, BLK, x, 0, z))));
F.QQ191 = lesson({
  skin: skinOf(I191), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: LOOK, post: inks(I191), music: 'funk*.4', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@100', '', '100 spaces', 'r'], ['3@4', 'a coach:', '4 in a row'], ['4@25', 'fit', '25 coaches?']],
  cast: { c: ['s1 h:side/black hat:police/red t:vest/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 12: 'c:smug+point', 13: 'c:happy+rest' },
  work: [['6@100', '25 x 4 = 100, looks fine'], ['8@1', 'each coach: 1 of each colour'], ['9@25', '25 coaches: 25 of each'], ['10@25', 'there are 25,', '10@26', ' {r|26},', '10@25#2', ' 25,', '10@24', ' {r|24}']], answer: ['11@no', 'no, you can\u2019t'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const slab = R(7.3, .2, 7.3, BLK, 0, -.26, 0, .1); s.add(slab);
    const cells = N(100, i => { const r = i / 10 | 0, c = i % 10, k = KIND(r, c); const white = B(.62, .08, .62, WHT, 0, -.06, 0), paint_ = B(.62, .08, .62, KC[k], 0, -.06, 0), o = G(white, paint_); o.position.set(CX(c), 0, CX(r)); s.add(o); return { o, white, paint_, r, c, k }; });
    const coaches = PARK.map(q => { const o = bus(), [x, z, a] = spotOf(q); o.rotation.y = -a; s.add(o); return { o, x, z, a }; });
    const lead = bus(); s.add(lead); const last = bus(); s.add(last); const blocker = bus(); blocker.scale.setScalar(1.6); s.add(blocker);
    // the way in: a fence with a gap and a barrier
    const gate = G(...[-3.55, 3.55].map(x => B(.9, .4, .28, BLK, x, -.1, 4.4)), ...[-2.6, 2.6].map(x => G(C(.3, .3, 1.5, BLK, x, -.1, 4.4, 18), C(.34, .34, .3, RED, x, 1.4, 4.4, 18)))); s.add(gate);
    const X = s.X = { grid: w(2, 'car') - .3, four: w(3, '4') - .2, down: w(3, 'down') - .15, fill: w(4, 'fit') - .2, last: w(4, '25') - .1, go: w(7, 'paint') - .5, paint: w(7, 'paint') - .1, park: w(8, 'wherever') - .1, each: w(8, '1') - .1, need: w(9, '25#2') - .15, cnt: [w(10, '25') - .1, w(10, '26') - .1, w(10, '25#2') - .1, w(10, '24') - .1], much: w(10, 'many') - .15, few: w(10, 'enough') - .15, no: w(11, 'no') - .1, quip: w(12) - .55 };
    // the places the see-through coach visits
    X.hops = [[1, 1, 1], [2, 6, 0], [5, 2, 0], [8, 5, 1]]; X.hopAt = [X.park, X.park + .75, X.each - .15, X.each + .7];
    s.sfx.push({ n: 'pop', t: X.grid, g: .4 }, { n: 'engine', t: X.four, g: .3 }, { n: 'swish', t: X.down, g: .35 }, ...N(12, i => ({ n: 'click', t: X.fill + i * .09, g: .25 })), { n: 'wrong', t: X.last + .4, g: .3 }, { n: 'whoosh', t: X.paint, g: .4 }, ...X.hopAt.map(t => ({ n: 'click', t, g: .45 })), ...X.cnt.map(t => ({ n: 'pop', t, g: .45 })), { n: 'thud', t: X.no, g: .4 }, { n: 'engine', t: X.quip + .2, g: .35 });
    signOn(s, 'BARCLAYS', 'Coaches in a car park #191', 0, -6.9, .9, 7);
    orbit(s, [[{ t: 0 }, top(20.8, [0, 0, -4.6]), 0], [{ t: 1.05 }, top(19, [0, 0, 0]), 1.3], [{ t: s.wt(6) - .3 }, top(20.6, [0, 0, 0]), 1], [{ t: X.quip }, tilt(24.5, 52, [0, 0, 2.5], 0), 1.2]], .08);
    const man = guest(s, 'c', { from: 'right', x: 880, y: 590, h: 215, yaw: -.35, keep: 1 }); paint(s, 'c', WHT);
    return t => { man(t); slab.visible = t > X.grid; slab.scale.setScalar(Math.max(.01, eo((t - X.grid) / .5)));
      cells.forEach(q => { const born = cl((t - X.grid - (q.r + q.c) * .045) / .3); q.o.visible = born > 0; q.o.scale.setScalar(Math.max(.01, born >= 1 ? 1 : back(born))); const pt = t - X.paint - (q.r + q.c) * .075; q.white.visible = pt <= 0; q.paint_.visible = pt > 0; let y = pt > 0 ? .25 * sin(PI * cl(pt / .35)) : 0;
        X.cnt.forEach((T0, k) => { if (q.k === k && t > T0) y += .45 * sin(PI * cl((t - T0) / .6)); }); q.o.position.y = y; });
      coaches.forEach((c, i) => { const q = eo((t - X.fill - i * .065) / .45), away = ei((t - X.go - (i % 6) * .05) / .6); c.o.visible = q > 0 && away < 1; c.o.position.set(c.x + 9 * (1 - q) - 10 * away, .05, c.z); });
      // one drives in, then turns to stand the other way
      const q = eo((t - X.four) / .8), r = eio((t - X.down) / .6); lead.visible = t > X.four && t < X.fill; lead.position.set(lerp(lerp(8, CX(2) + 1.5 * CL, q), CX(4), r), .08 + .5 * sin(PI * r), lerp(CX(4), CX(3) + 1.5 * CL, r)); lead.rotation.y = -PI / 2 * r;
      const l = eo((t - X.last) / .6); last.visible = t > X.last && t < X.go + .3; last.position.set(lerp(9, CX(8) + .35, l) - 10 * ei((t - X.go) / .6), .7 + .12 * sin(t * 5), CX(8) + .35); last.rotation.y = .5 + .25 * sin(t * 3);
      const b = eo((t - X.quip - .1) / 1.3); blocker.visible = t > X.quip; blocker.position.set(lerp(9.5, 0, b), .05, 4.4); blocker.rotation.y = PI; gate.visible = t > X.quip - .4; };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I191; const p = (x, z, y = .1) => P([x, y, z]);
    if (past('2@10') && !past(3)) { k.dim([CX(0) - .3, .1, -3.95], [CX(9) + .3, .1, -3.95], '10', 'r', { k: on('2@10', .4), z: 62, w: 10 }); k.dim([-3.95, .1, CX(0) - .3], [-3.95, .1, CX(9) + .3], '10', 'r', { k: on('2@10#2', .4), z: 62, w: 10 }); }
    if (past('3@4') && t < X.down) N(4, i => { const v = p(CX(2 + i), CX(4), .7); k.disc(String(i + 1), v[0], v[1], 30, I.p, { k: cl((t - at('3@4') - .45 - i * .08) / .2), tc: I.k }); });
    if (t > X.quip + 1.1) { const v = p(0, 4.4); k.tag('entrance', [v[0], v[1] + 92], 'r', { k: cl((t - X.quip - 1.1) / .25), z: 56 }); }
    if (t > X.last + .5 && t < s.wt(6)) { const v = p(CX(8) + .35, CX(8) + .35, 1.2); ink(g, '?', v[0], v[1], 150, I.k, cl((t - X.last - .5) / .25)); k.tag('24 parked', [540, p(0, -3.5)[1] - 45], 'r', { k: cl((t - X.last - .4) / .25), z: 52 }); }
    if (past('6@25') && t < X.go) k.tag('25 x 4 = 100', [540, p(0, 0)[1]], 'r', { k: on('6@25', .3), z: 80 });
    // ---- a coach you can see through, and what is under it
    const frame = (r, c, across, q) => { if (q <= 0) return; const w_ = across ? 4 : 1, h_ = across ? 1 : 4, x0 = CX(c) - .36, z0 = CX(r) - .36, x1 = x0 + w_ * CL + .02, z1 = z0 + h_ * CL + .02; const Q = [p(x0, z0), p(x1, z0), p(x1, z1), p(x0, z1)]; k.pts(Q, I.p, 22, { close: 1, a: q, casing: I.k }); k.pts(Q, I.k, 6, { close: 1, a: q, casing: null }); };
    if (t > X.park && t < X.need) { let i = 0; while (i < 3 && t >= X.hopAt[i + 1]) i++; const [r, c, a] = X.hops[i]; frame(r, c, a, cl((t - X.hopAt[i]) / .2)); }
    // ---- one square for each colour, down the two sides
    const SW = [I.b, I.a, I.p, I.k], TC = [I.k, I.p, I.k, I.p], AT = [[105, 470], [975, 470], [105, 690], [975, 690]];
    if (past('7@4') && t < X.quip + .2) SW.forEach((c, i) => { const q = cl((t - at('7@4') - i * .12) / .25); if (q <= 0) return; const [x, y] = AT[i]; const hot = (t > X.much && i === 1) || (t > X.few && i === 3); box(g, x, y, hot ? 172 : 140, hot ? 172 : 140, c, I.k, q);
      let str = ''; if (t > X.park && t < X.need) { const h = X.hopAt.filter(a => t > a + .1).length; str = h ? '1' : ''; } if (t > X.need + i * .08) str = '25'; if (t > X.cnt[0] - .2) str = t > X.cnt[i] ? String([25, 26, 25, 24][i]) : ''; if (str) ink(g, str, x, y, str === '1' ? 90 : 82, TC[i], 1); });
    if (past('9@25') && t < X.cnt[0] - .2) ink(g, 'need', 105, 372, 44, I.k, on('9@25', .3));
    if (t > X.cnt[0] && t < X.quip) ink(g, 'has', 105, 372, 44, I.k, cl((t - X.cnt[0]) / .25));
    if (t > X.much && t < X.quip) k.tag('+1', [975, 355], 'r', { k: cl((t - X.much) / .25), z: 60 });
    if (t > X.few && t < X.quip) k.tag('\u22121', [975, 820], 'r', { k: cl((t - X.few) / .25), z: 60 });
    if (t > X.no && t < X.quip) { const v = p(0, 0); k.cross(v[0], v[1], 180, I.p, cl((t - X.no) / .4), 56); k.cross(v[0], v[1], 180, 'r', cl((t - X.no) / .4), 32); }
  },
});
// ------------------------------------------------------------------ 247 · a metro map. Two lines that meet twice, gold at every stop, cut into three pieces
const I247 = { k: '#17171c', a: '#00964b', b: '#ffbf00', p: '#efeff3' };
const TOPL = [[[-4.4, -1.3], [-3.15, -1.3], [-2, 0]], [[-2, 0], [-.85, -1.3], [.85, -1.3], [2, 0]], [[2, 0], [3.15, -1.3], [4.4, -1.3]]], BOTL = TOPL.map(P_ => P_.map(([x, z]) => [x, -z]));
const STOPS = [{ v: 2, x: -3.45, z: -1.3, pc: 0 }, { v: 4, x: -2, z: 0, pc: -1 }, { v: 5, x: 0, z: -1.3, pc: 1 }, { v: 6, x: 0, z: 1.3, pc: 1 }, { v: 8, x: 2, z: 0, pc: -1 }, { v: 10, x: 3.45, z: -1.3, pc: 2 }, { v: 9, x: 3.45, z: 1.3, pc: 2 }];
const along = (P_, k) => { const L = P_.slice(1).map((p, i) => Math.hypot(p[0] - P_[i][0], p[1] - P_[i][1])), T_ = L.reduce((a, b) => a + b, 0); let d = cl(k) * T_; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) return [lerp(P_[i][0], P_[i + 1][0], d / L[i]), lerp(P_[i][1], P_[i + 1][1], d / L[i])]; d -= L[i]; } };
F.QQ247 = lesson({
  skin: skinOf(I247), n: 13, ask: 4, feats: ['Logic games', 'Quant puzzles', 'Timed OA prep'], mood: 'day', look: LOOK, post: inks(I247), music: 'lofi*.5', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@2', '', '2 lines'], ['2@gold', '', 'gold at each stop'], ['3@change', 'change at', '4 and 8', 'r']],
  cast: { c: ['s1 h:bob/black t:hoodie/red l:black f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 12: 'c:sad+shrug', 13: 'c:flat+rest' },
  work: [['7@top', 'start: top, {r|2}'], ['8@change', 'at 4 change: 6 beats 5'], ['9@back', 'at 8 change back: 10 beats 9'], ['10@2', '2+', '10@4', '4+', '10@6', '6+', '10@8', '8+', '10@10', '10']], answer: ['11@30', '30 gold'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const track = (P_, col, y, r) => { const o = G(...P_.slice(1).map((p, i) => rod([P_[i][0], y, P_[i][1]], [p[0], y, p[1]], r, col)), ...P_.map(p => S(r, col, p[0], y, p[1], 1))); s.add(o); return o; };
    const lines = N(3, i => [track(TOPL[i], RED, 0, .15), track(BOTL[i], BLK, 0, .15)]), halo = N(3, i => [track(TOPL[i], YEL, -.12, .3), track(BOTL[i], YEL, -.12, .3)]);
    // the ends of the lines
    const caps = [[-4.4, -1.3], [-4.4, 1.3], [4.4, -1.3], [4.4, 1.3]].map(([x, z]) => { const o = B(.22, .3, .62, z < 0 ? RED : BLK, 0, -.1, 0); o.position.x = x; o.position.z = z; s.add(o); return o; });
    const stops = STOPS.map(q => { const o = G(C(.58, .58, .14, BLK, 0, .02, 0, 36), ...(q.pc < 0 ? [C(.76, .76, .1, WHT, 0, .0, 0, 36), C(.86, .86, .08, BLK, 0, -.02, 0, 36)] : []), C(.49, .49, .14, YEL, 0, .1, 0, 36)); o.position.set(q.x, 0, q.z); s.add(o); return o; });
    const ringW = T(.74, .1, WHT, 0, 0, 0).rx(PI / 2), ringK = T(.86, .05, BLK, 0, 0, 0).rx(PI / 2), rider = G(ringW, ringK); s.add(rider);
    const X = s.X = { lines: w(2, 'lines') - .35, gold: w(2, 'gold') - .15, num: w(2, 'numbers') - .1, c4: w(3, '4') - .15, c8: w(3, '8') - .15, only: w(3, 'only') - .1, q: w(4) - .1, every: w(6, 'every') - .2, cut: w(6, 'piece') - .2, p: [w(7, '4') - .25, w(8, '4') - .25, w(9, '8') - .25], pick: [w(7, 'top#2') - .1, w(8, 'change') - .1, w(9, 'change') - .1], ride: ['2', '4', '6', '8', '10'].map(v => w(10, v) - .15), tot: w(11, '30') - .1, quip: w(12) - .55 };
    const PATH = [[-3.45, -1.3], [-3.15, -1.3], [-2, 0], [-.85, 1.3], [0, 1.3], [.85, 1.3], [2, 0], [3.15, -1.3], [3.45, -1.3]], AT = [[-3.45, -1.3], [-2, 0], [0, 1.3], [2, 0], [3.45, -1.3]];
    s.sfx.push({ n: 'swish', t: X.lines, g: .4 }, ...N(7, i => ({ n: 'coin', t: X.gold + i * .1, g: .2 })), { n: 'pop', t: X.c4, g: .5 }, { n: 'pop', t: X.c8, g: .5 }, { n: 'slide', t: X.cut, g: .4 }, ...X.pick.map(t => ({ n: 'click', t, g: .5 })), ...X.ride.map(t => ({ n: 'coin', t: t + .15, g: .45 })), { n: 'horn', t: X.quip + .3, g: .3 });
    s.my = { gap: t => .46 * eio((t - X.cut) / .6) * (1 - eio((t - w(10) + .5) / .6)) };
    signOn(s, 'FLOW TRADERS', 'Changing trains #247', 0, -6.6, .9, 7);
    orbit(s, [[{ t: 0 }, top(18, [0, 0, -4.4]), 0], [{ t: 1.05 }, top(18, [0, 0, 0]), 1.3], [{ t: X.quip }, tilt(21, 52, [-.3, 0, 2.1], 0), 1.2]], .1);
    const lady = guest(s, 'c', { from: 'left', x: 190, y: 560, h: 215, yaw: .35, keep: 1 }); paint(s, 'c', YEL);
    const coach = G(R(3.0, 1.05, .8, RED, 0, .28, 0, .14), ...[-.95, -.3, .35].map(x => B(.5, .42, .04, WHT, x, .75, .41)), B(.34, .7, .04, BLK, 1.08, .42, .41), B(3.04, .1, .84, BLK, 0, .55, 0), ...[-.9, .9].map(x => G(C(.27, .27, .92, BLK, 0, -.46, 0, 24), C(.1, .1, .96, WHT, 0, -.48, 0, 12)).rx(PI / 2).at(x, .27, 0))); coach.scale.setScalar(1.15); s.add(coach);
    return t => { lady(t);
      const gp = s.my.gap(t);
      lines.forEach((two, i) => two.forEach((o, j) => { const q = eio((t - X.lines - i * .28 - j * .15) / .4); o.visible = q > 0; o.position.x = (i - 1) * gp; o.position.y = .35 * sin(PI * q) ; }));
      const chosen = [0, 1, 0]; halo.forEach((two, i) => two.forEach((o, j) => { o.visible = t > X.pick[i] && j === chosen[i] && t < X.quip; o.position.x = (i - 1) * gp; }));
      caps.forEach((o, i) => { o.visible = t > X.lines + .6; o.position.x = (i < 2 ? -4.4 - gp : 4.4 + gp); });
      stops.forEach((o, i) => { const q = STOPS[i], a = cl((t - X.gold - i * .1) / .35); o.visible = a > 0; let sc = a >= 1 ? 1 : Math.max(.01, back(a)); if (q.v === 4) sc *= 1 + .35 * sin(PI * cl((t - X.c4) / .5)) + .25 * sin(PI * cl((t - X.only) / .5)); if (q.v === 8) sc *= 1 + .35 * sin(PI * cl((t - X.c8) / .5)) + .25 * sin(PI * cl((t - X.only) / .5)); o.scale.setScalar(sc); o.position.x = q.x + (q.pc < 0 ? 0 : (q.pc - 1) * gp); });
      // the ring is where you are
      let at_ = null; if (t > X.only && t < X.q) { const k = (t - X.only) / (X.q - X.only); at_ = along([[-3.45, -1.3], [-3.15, -1.3], [-2, 0], [-.85, 1.3], [.4, 1.3]], k * 1.15); }
      else if (t >= X.q && t < X.every) { const f = (t - X.q) * 1.1 % 2; at_ = [-3.45, f < 1 ? -1.3 : 1.3]; }
      else if (t >= X.every && t < X.cut) { const k = (t - X.every) / .55, n = Math.floor(k), f = k - n; const R_ = [[...TOPL[0], ...TOPL[1], ...TOPL[2]], [...BOTL[0], ...BOTL[1], ...BOTL[2]], [...TOPL[0], ...BOTL[1], ...TOPL[2]]]; at_ = along(R_[n % 3], f); }
      else if (t >= X.ride[0] - .3 && t < X.quip) { let i = 0; while (i < 4 && t >= X.ride[i + 1] - .05) i++; const k = eio((t - X.ride[i] + .1) / .35); const from = i ? AT[i - 1] : [-4.4, -1.3], to = AT[i]; const leg = i === 0 ? [from, to] : i === 1 ? [from, [-3.15, -1.3], to] : i === 2 ? [from, [-.85, 1.3], to] : i === 3 ? [from, [.85, 1.3], to] : [from, [3.15, -1.3], to]; at_ = along(leg, k); }
      rider.visible = !!at_; if (at_) rider.position.set(at_[0], .3, at_[1]);
      const b = eo((t - X.quip - .15) / 1.2); coach.visible = t > X.quip; coach.position.set(lerp(9, 1.3, b), .1 + .04 * sin(t * 11), 4.3); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I247; const gp = s.my.gap(t); const p = (x, z, y = .25) => P([x, y, z]);
    STOPS.forEach((q, i) => { const a = cl((t - X.num - i * .07) / .25); if (a <= 0 || (t > X.quip + .2 && q.x < -1.9 && q.v === 2)) return; const v = p(q.x + (q.pc < 0 ? 0 : (q.pc - 1) * gp), q.z); ink(g, String(q.v), v[0], v[1], 64, I.k, a); });
    if (t > X.only && t < X.q) { [-2, 2].forEach(x => { const v = p(x, 0); k.tag('change', [v[0], v[1] + 120], 'r', { k: cl((t - X.only) / .25), z: 52 }); }); }
    if (past('4@gold') && t < X.every) { const v = p(0, 0); ink(g, '?', v[0], v[1], 150, I.a, on('4@gold', .3)); }
    // where the map gets cut
    if (t > X.cut && t < s.wt(10) - .2) [-2, 2].forEach(x => { const a = p(x, -2.25), b = p(x, -.95), c = p(x, .95), d = p(x, 2.25), q = cl((t - X.cut) / .35); [[a, b], [c, d]].forEach(([u, v]) => k.seg(u[0], u[1], v[0], lerp(u[1], v[1], q), 'w', 9, { dash: [18, 15] })); });
    // which piece we are on, and what each side has
    const piece = [['top: 2', 'bottom: 0', -3.25], ['top: 5', 'bottom: 6', 0], ['top: 10', 'bottom: 9', 3.25]]; const whenB = [at('7@nothing'), at('8@6'), at('9@9')], whenA = [at('7@2'), at('8@5'), at('9@10')];
    piece.forEach((q, i) => { if (t > (i < 2 ? X.p[i + 1] : s.wt(10) - .3)) return; const x = i === 1 ? 540 : p(q[2], 0)[0]; const xx = Math.max(150, Math.min(930, x)); const a = p(0, -2.4)[1], b = p(0, 2.4)[1]; k.tag(q[0], [xx, a], i === 1 ? 'w' : 'r', { k: cl((t - whenA[i] + .1) / .25), z: 64 }); k.tag(q[1], [xx, b], i === 1 ? 'r' : 'w', { k: cl((t - whenB[i] + .1) / .25), z: 64 }); });
    // ---- the gold collected so far
    if (t > X.ride[0] && t < X.quip) { let n = 0; [2, 4, 6, 8, 10].forEach((v, i) => { if (t > X.ride[i] + .1) n += v; }); const big = t > X.tot; k.tag(`gold: ${n}`, [540, p(0, -2.55)[1]], 'r', { k: cl((t - X.ride[0]) / .25), z: big ? 82 : 62 }); }
  },
});
export default F;
