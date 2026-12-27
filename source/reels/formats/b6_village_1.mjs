// Model village, batch six: a lilac evening allotment, a snowbound valley, a doll's house on a lawn, a village in a flood. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, lathe, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, col, Tex, rod, fuse, rr, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, rich, widthOf } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const F = {}, V3 = THREE.Vector3, O = (at, el, wd, fov = 12, az = 0) => ({ at, az, el, h: wd * 16 / 9, fov }), hue = (m, c) => { const q = col(c); m.r = q.r; m.g = q.g; m.b = q.b; };
// the village skin with another colour at the bottom of the screen. dark = white captions
const skin = (rgb, dark) => ({ ...SK.village, scrim: g => { const q = g.createLinearGradient(0, 1390, 0, 1920); q.addColorStop(0, `rgba(${rgb},0)`); q.addColorStop(.34, `rgba(${rgb},.94)`); q.addColorStop(1, `rgba(${rgb},.94)`); g.fillStyle = q; g.fillRect(0, 1390, 1080, 530); }, ...(dark ? { capt: { ...SK.village.capt, c: '#ffffff', c2: '#ffcf5e', sc: `rgba(${rgb},.96)` }, capt2: { c: '#13315c', link: '#1547e0' } } : {}) });
const lens = (s, t) => { const c = s.cams.path(t), h = 2 * Math.hypot(...c.look.map((v, i) => v - c.eye[i])) * Math.tan(c.fov * PI / 360); s.lk.aor = Math.min(.9, h * .027); s.lk.maxsh = Math.max(16, h * .62); return h; };
// a white card with one or more lines on it. rows: [text, size, colour]
const card = (k, p, rows, c, { k: q = 1, a = 1, sc = 1, bg = '#ffffff', dy = 0 } = {}) => { if (q <= 0 || a <= 0) return; const { g, S: K } = k, v = p.length === 3 ? k.P(p) : p, f = K.num, H = rows.map(r => r[1] * 1.13), w = Math.max(...rows.map(r => widthOf(g, K, r[0], r[1], f))) + 34, h = H.reduce((x, y) => x + y, 0) + 16, e = Math.max(.01, q >= 1 ? 1 : back(q)) * sc; g.save(); g.globalAlpha *= a * cl(q * 2); g.translate(v[0], v[1] + dy); g.scale(e, e); rr(g, -w / 2, -h / 2 + 6, w, h, 24); g.fillStyle = 'rgba(19,49,92,.26)'; g.fill(); rr(g, -w / 2, -h / 2, w, h, 24); g.fillStyle = bg; g.fill(); g.strokeStyle = k.C(c); g.lineWidth = 6; g.stroke(); let y = -h / 2 + 8; rows.forEach((r, i) => { rich(g, K, r[0], 0, y + H[i] / 2 + r[1] * .02, r[1], { al: 'center', font: f, c: k.C(r[2] || c) }); y += H[i]; }); g.restore(); };
const nope = (k, x, y, r, q = 1, a = 1) => { if (q <= 0 || a <= 0) return; const { g } = k, z = Math.max(.01, back(q)); g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(z, z); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = k.C('r'); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = r * .18; g.stroke(); g.lineWidth = r * .3; g.lineCap = 'round'; g.beginPath(); for (const u of [-1, 1]) { g.moveTo(-r * .38, -r * .38 * u); g.lineTo(r * .38, r * .38 * u); } g.stroke(); g.restore(); };
const house = (x, z, k, roof, wall = '#f6e7d2', ry = 0, cap) => G(B(.9, .6, .72, wall), poly([[-.56, 0], [.56, 0], [0, .46]], .86, roof, 0, .6, -.43), cap && poly([[-.33, .19], [0, .48], [.33, .19], [0, .39]], .9, cap, 0, .6, -.45), B(.16, .32, .03, '#6b4128', 0, 0, .37), ...[-1, 1].map(q => B(.19, .19, .03, '#ffd072!', q * .28, .24, .37)), B(.13, .38, .13, '#a5533a', .24, .76, -.1)).at(x, 0, z).ry(ry).sc(k);
const fir = (x, z, k, c = '#2f7560', cap) => G(C(.05, .07, .18, '#6b4a30', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(0, .36 - i * .08, .38, c, 0, .13 + i * .22, 0, 8)), cap && C(0, .15, .18, cap, 0, .76, 0, 8)).at(x, 0, z).sc(k);
const bush = (x, z, k, c) => G(C(.06, .09, .4, '#7a5236', 0, 0, 0, 6), S(.34, c, 0, .62, 0, 1), S(.23, shade(c, 1.08), .17, .8, .06, 1), S(.2, shade(c, .9), -.2, .72, -.04, 1)).at(x, 0, z).sc(k);
// a toy car, nose towards +x, open on top. w.spin(a) turns the wheels
const car = (paint, { open = true, L = 1.8 } = {}) => { const wh = [-1, 1].flatMap(a => [-1, 1].map(b => { const o = G(C(.24, .24, .16, '#222838', 0, -.08, 0, 14), C(.1, .1, .18, '#dfe6f2', 0, -.09, 0, 10), B(.34, .185, .06, '#8d97ad', 0, -.092, 0)); o.children.forEach(m => { m.position.y += 0; }); const q = G(o); o.rotation.x = PI / 2; q.at(a * L * .31, .24, b * .42); return q; })), o = G(fuse(G(R(L, .36, .9, paint, 0, .2, 0, .09), ...(open ? [B(.06, .34, .76, '#bfe4ff', L * .14, .54, 0).rz(.3), B(.07, .05, .82, paint, L * .1, .86, 0)] : [R(L * .5, .38, .82, paint, -L * .06, .54, 0, .1), B(L * .42, .22, .84, '#bfe4ff', -L * .06, .62, 0)]), ...[-1, 1].flatMap(b => [S(.07, '#fff3c0!', L / 2 - .01, .42, b * .28, 1), B(.04, .09, .16, '#ff4133!', -L / 2 - .01, .36, b * .28)]))), ...wh); o.spin = a => wh.forEach(q => q.rotation.z = -a); return o; };
const sink = (bd, t, y, d) => { const k = ei((t - 1.45) / .9); bd.position.y = y - d * k; bd.visible = k < 1; };
const moveB = (o, a, b, y = 0) => { o.position.set((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2); o.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); return o; };
const strip = (a, b, wd, th, c, y = 0) => moveB(B(wd, th, Math.hypot(b[0] - a[0], b[1] - a[1]), c), a, b, y);
// a point k of the way along a line of points [x, z], with the heading there
const along = (L, k) => { const d = L.slice(1).map((p, i) => Math.hypot(p[0] - L[i][0], p[1] - L[i][1])), T_ = d.reduce((a, b) => a + b, 0); let m = cl(k) * T_, i = 0; while (i < d.length - 1 && m > d[i]) m -= d[i++]; const a = L[i], b = L[i + 1], u = d[i] ? m / d[i] : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[0] - a[0], b[1] - a[1])]; };
const sign = (firm, title, o = {}) => G(plate(firm, title, 3.4, 2.1, { bg: '#10243f', c: '#ffffff', c2: '#ffd76a', frame: '#f2ead8', res: 420, d: .1, fz: .068, ...o }), ...[-1, 1].map(q => C(.09, .09, 2.8, '#8a5f3c', q * 1.3, -3.6, -.08, 8)));
const show = (o, k) => { o.visible = k > .02; o.scale.setScalar(Math.max(.02, k)); };
// ------------------------------------------------------------------ 367 · the cat. Five sheds; pale cats are the places it could still be
const SX = i => (i - 3) * 1.24, RED = '#e0453a', BLUE = '#3f7fd6';
const moggy = (c, ear = c) => G(S(.2, c, 0, .2, 0, 1).sc(1, 1.1, .95), S(.17, c, 0, .5, .05, 1), ...[-1, 1].map(q => poly([[-.08, 0], [.08, 0], [q * .03, .15]], .05, ear, q * .1, .6, .03)), ...[-1, 1].map(q => S(.028, '#1c2033', q * .065, .53, .205, 1)), S(.022, '#e8718a', 0, .47, .22, 1), ...[-1, 1].map(q => S(.06, c, q * .09, .04, .15, 1)), rod([.14, .08, -.05], [.34, .18, 0], .045, c), rod([.34, .18, 0], [.33, .42, 0], .04, c));
F.QQ367 = lesson({
  skin: skin('46,34,74', 1), n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'dusk', look: { sun: [-.5, .6, .62], key: [1.2, .95, .8], sky: [.52, .48, .7], ground: [.36, .32, .4], bgt: [.28, .26, .52], bgb: [.95, .62, .62], bloom: .08, vig: .1, sat: 1.12, ao: .85, blur: 0 }, music: 'quirky*.5', cy: [800, 960, 700], y0: 1012, rowH: 62,
  facts: [['2@5', 'boxes', '5', 'b'], ['2@night', 'each night', 'next door', 'r'], ['3@look', 'you look', '1 a day', 'n']],
  cast: { a: ['s3 h:side/brown t:shirt/#e8a13c l:navy f:brown apron nomark', 1.2, 2.6, 0, { to: 'cam', arm: 'hold' }] }, acts: { 14: 'a:smug+hold', 15: 'a:happy+hold' },
  work: [['7@odd', 'odd boxes {r|red}, even {b|blue}'], ['7@night', 'every night it {p|swaps colour}'], ['8@Look', 'on blue: ', '8@Look', '2', '9@Look', ', 3', '9@Look#2', ', 4'], ['11@blue', 'on red? by day 4 it’s {b|blue}']], answer: ['13@2', '2, 3, 4, 2, 3, 4'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('cat'), qp = s.u[13].s;
    add(B(90, .5, 90, '#6f9a5c', 0, -.52, 0)); const deco = G(B(7.2, .03, 2.5, '#b79c78', 0, -.015, .55));
    for (let i = 0; i < 260; i++) { const x = (r() - .5) * 22, z = (r() - .5) * 18; if (abs(x) < 3.8 && z > -1 && z < 2) continue; deco.add(S(.05 + r() * .06, ['#8fbf6a', '#557f49', '#f2d9e8', '#f7e08a'][i % 4], x, .02, z, 0)); }
    for (let i = -9; i <= 9; i++) deco.add(B(.12, .7, .08, '#d9c7a3', i * .62, 0, -2.1), B(.62, .08, .05, '#c2ae88', i * .62 + .31, .42, -2.1));
    for (const [x, z, k] of [[-4.3, -3.6, 1.6], [-2.2, -4.4, 1.3], [.4, -3.9, 1.7], [2.8, -4.3, 1.4], [4.6, -3.2, 1.7], [-5.2, -.8, 1.4], [5.3, -.3, 1.3], [-5, 2.8, 1.2], [5.2, 3, 1.4]]) deco.add(bush(x, z, k, x < 0 ? '#4f7d52' : '#618f55'));
    add(fuse(deco));
    const sheds = N(5, j => { const x = SX(j + 1), wall = B(1.06, 1.55, .8, '#c99d68', x, 0, 0), door = B(.72, 1.08, .05, '#8d6a45', .36, 0, 0), hinge = G(door); hinge.position.set(x - .36, .02, .44); add(wall, hinge, B(.72, 1.1, .02, '#1d1526', x, .02, .405), poly([[-.62, 0], [.62, 0], [0, .62]], .92, '#5b4a63', x, 1.55, -.46), poly([[-.4, .02], [.4, .02], [0, .44]], .02, '#f4e6c6', x, 1.58, .47)); return { wall, door, hinge }; });
    const pool = N(8, () => { const m = moggy('#f3efff', '#c9b8ff'), mat_ = C(.36, .36, .04, '#ffffff', 0, -.005, 0, 20), o = G(mat_, m); o.mat_ = mat_; o.cat = m; add(o); return o; });
    const real = moggy('#f28a2e', '#c2601c'); add(real);
    // the man, his tin and the cat already at his feet
    const tin = G(C(.14, .14, .12, '#d5dbe6', 0, 0, 0, 16), C(.143, .143, .06, '#2f6fd0', 0, .03, 0, 16), C(.11, .11, .01, '#e79a7a', 0, .12, 0, 16)); add(tin); const pet = moggy('#f28a2e', '#c2601c'); add(pet);
    const bd = sign('JANE STREET', 'The cat in five boxes #367'); bd.position.set(0, 2.6, 4.4); add(bd);
    // ---- what could be true when. [time, the boxes, seconds]. A step to a different set of boxes is a night's walk when the boxes are neighbours
    const S_ = [[0, [], .1], [w(2, 'cat') - .1, [2], .35], [w(2, 'night') + .1, [3], .5, 1], [w(2, 'always') - .1, [4], .5, 1], [w(3) - .1, [], .25],
      [w(6, 'keep') - .1, [4], .3], ...N(5, i => [lerp(w(6, 'go'), w(6, 'forever') + .5, i / 5), [i % 2 ? 4 : 5], .34, 1]), [w(7) - .1, [], .25],
      [w(7, 'night') - .2, [2], .3], [w(7, 'night') + .35, [3], .45, 1], [w(7, 'swaps'), [4], .45, 1], [w(8) - .1, [], .2],
      [w(8, '2') - .1, [2, 4], .3], [w(8, '4#2'), [4], .35], [w(8, 'goes') - .1, [3, 5], .65, 1], [w(9, '5'), [5], .35], [w(9, 'go') - .1, [4], .6, 1], [w(9, 'got') - .1, [], .25],
      [w(11, 'red') - .2, [1, 3, 5], .35], [w(11, 'gone') - .15, [2, 4], .45, 1], [w(11, 'swapped') - .1, [1, 3, 5], .45, 1], [w(11, '3#2'), [2, 4], .45, 1],
      [w(12, '2') + .12, [4], .2], [lerp(w(12, '2'), w(12, '3'), .55), [3, 5], .25, 1], [w(12, '3') + .12, [5], .15], [lerp(w(12, '3'), w(12, '4'), .55), [4], .25, 1], [w(12, '4') + .15, [], .2]];
    // doors: [box, opens, shuts]
    const D_ = [[1, w(3, 'look'), w(4) - .1], ...N(5, i => { const a = lerp(w(6, 'go'), w(6, 'forever') + .5, i / 5) - .25; return [3, a, a + .22]; }), [2, w(8, 'Look'), w(8, 'tonight')], [3, w(9, 'Look'), w(9, 'go') - .15], [4, w(9, 'Look#2'), w(11, 'red') - .3], [2, w(12, '2'), w(12, '2') + .4], [3, w(12, '3'), w(12, '3') + .4], [4, w(12, '4'), qp + 9]];
    const R_ = [[4, w(9, 'got') - .15, w(11, 'red') - .3], [4, w(12, '4') + .1, qp - .6]];
    const paint = j => w(7, j % 2 ? 'even' : 'odd') + j * .05;
    s.my = { qp, S_, D_, paint };
    orbit(s, [[{ t: 0 }, O([0, 2.6, 4.4], 6, 4.2, 30), 0], [{ t: 1.0 }, O([0, 1.15, 0], 17, 6.55, 18), 1.7], [{ t: qp - .8 }, O([1.3, 1.1, 2.6], 9, 3.0, 28), 1.0]], .15);
    for (const [j, a] of D_) s.sfx.push({ n: 'creak', t: a, g: .22 });
    s.sfx.push({ n: 'paper', t: w(7, 'paint'), g: .5 }, { n: 'ding', t: w(9, 'got'), g: .5 }, { n: 'ding', t: w(12, '4') + .15, g: .5 }, { n: 'thud', t: qp - .4, g: .3 });
    return t => {
      lens(s, t); sink(bd, t, 2.6, 4.6);
      sheds.forEach((h, j) => { const k = cl((t - paint(j)) / .3), c = (j % 2) ? BLUE : RED, a = col('#c99d68'), b = col(c); h.wall.material.r = lerp(a.r, b.r, k); h.wall.material.g = lerp(a.g, b.g, k); h.wall.material.b = lerp(a.b, b.b, k); hue(h.door.material, shade(k > .5 ? c : '#c99d68', .72));
        let o = 0; for (const [bx, a0, a1] of D_) if (bx === j + 1) o = Math.max(o, eio((t - a0) / .18) * (1 - eio((t - a1) / .18))); h.hinge.rotation.y = -1.9 * o; });
      let i = 0; while (i + 1 < S_.length && t >= S_[i + 1][0]) i++;
      const [t0, B_, d, walk] = S_[i], A_ = i ? S_[i - 1][1] : [], k = cl((t - t0) / d), shown = [];
      for (const b of B_) { if (walk) { const from = A_.find(a => abs(a - b) === 1) ?? b; const e = eio(k); shown.push([lerp(SX(from), SX(b), e), .55 * sin(PI * e), 1, e < .5 ? from : b]); } else shown.push([SX(b), 0, A_.includes(b) ? 1 : back(k), b]); }
      if (!walk) for (const a of A_) if (!B_.includes(a) && k < 1) shown.push([SX(a), k * .7, 1 - k, a]);
      pool.forEach((o, n) => { const q = shown[n]; o.visible = !!q && t < qp - .6 && q[2] > .02; if (!o.visible) return; const [x, hop, sc, bx] = q; o.position.set(x, .02, 1.02); o.cat.position.y = .02 + hop; o.scale.setScalar(Math.max(.02, sc) * 1.4); const painted = t > paint(bx - 1); o.mat_.visible = painted; if (painted) hue(o.mat_.material, bx % 2 ? RED : BLUE); });
      let rk = 0, rx = 4; for (const [bx, a0, a1] of R_) if (t >= a0 && t < a1) { rk = back(cl((t - a0) / .35)); rx = bx; } show(real, rk * 1.5); real.position.set(SX(rx), .02 + .3 * sin(PI * cl((t - R_[0][1]) / .4)), 1.02);
      const q = t >= qp - .6, man = s.P.a; man.root.visible = q; pet.visible = q; tin.visible = q;
      if (q) { man.root.position.set(1.05, 0, 2.5); man.root.updateMatrixWorld(true); const g = man.arms[1].grip.getWorldPosition(new V3()), g2 = man.arms[0].grip.getWorldPosition(new V3()); tin.position.set((g.x + g2.x) / 2, (g.y + g2.y) / 2 - .02, (g.z + g2.z) / 2 + .06); pet.position.set(1.7, 0, 2.85); pet.rotation.y = -.5 + .05 * sin(t * 3); }
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M_ = s.my, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - M_.qp + .8) / .25);
    if (fade <= 0) return;
    for (let j = 1; j <= 5; j++) { const v = P([SX(j), 1.77, .5]); k.disc(String(j), v[0], v[1], 37, past(`7@${j % 2 ? 'odd' : 'even'}+-.05`) ? (j % 2 ? 'r' : 'b') : 'w', { k: cl((t - w(2, '5') + .1 - j * .08) / .3), a: fade, tc: '#ffffff' }); }
    if (t >= w(4) - .1 && t < w(6) - .2) for (let j = 1; j <= 5; j++) card(k, [SX(j), .75, 1.0], [['?', 76]], 'p', { k: cl((t - w(4) - j * .1) / .3), a: 1 - cl((t - w(6) + .5) / .3) });
    const top = (str, c, q, z = 54, x = 0, y = 2.48) => card(k, [x, y, 0], [[str, z]], c, { k: q, a: fade });
    if (t >= w(2, 'night') && t < w(3)) top('night: one box along', 'p', on('2@night', .25));
    if (t >= w(3, 'day') && t < w(4)) top('day: look in one', 'n', on('3@day', .25));
    if (t >= w(6, 'keep') && t < w(7)) { top('always look in 3', 'r', on('6@keep', .25), 54, 0, 2.48); if (past('6@go')) { const v = P([SX(3), 2.2, .4]); k.arrow(v[0], v[1] - 20, v[0], v[1] + 30, 'r', 12); } if (past('6@forever')) card(k, [SX(4.5), .1, 2.0], [['never in 3', 48]], 'r', { k: on('6@forever', .25) }); }
    if (t >= w(7, 'night') - .1 && t < w(8) - .1) top('every night: new colour', 'p', on('7@night', .25));
    if (t >= w(8, '2') - .1 && t < w(8, 'tonight') || t >= w(9) - .05 && t < w(9, 'go') - .1) top('pale cat = could be there', 'w', on('8@2', .3), 44);
    if (t >= w(8, 'tonight') && t < w(9)) top('night', 'p', on('8@tonight', .25));
    if (t >= w(9, 'go') - .1 && t < w(9, 'Look#2')) top('night', 'p', on('9@go', .25));
    if (t >= w(9, 'got') - .1 && t < w(10)) top('got it', 'n', on('9@got', .25), 66);
    if (t >= w(11, 'red') - .2 && t < w(12) - .1) { const n = [w(11, 'gone') - .15, w(11, 'swapped') - .1, w(11, '3#2')].filter(a => t >= a).length; top(n ? `night ${n}: now on ${n % 2 ? 'blue' : 'red'}` : 'started on red', n % 2 ? 'b' : 'r', on('11@red', .25)); }
    if (t >= w(12, '4') + .1) top('got it', 'n', cl((t - w(12, '4') - .1) / .25), 66);
    // the days, one leaf for each look
    const days = [['2', w(8, 'Look')], ['3', w(9, 'Look')], ['4', w(9, 'Look#2')], ['2', w(12, '2')], ['3', w(12, '3')], ['4', w(12, '4')]];
    days.forEach(([n, a], i) => { if (t < a - .05) return; const v = P([0, 3.1, 0]), x = v[0] + (i - 2.5) * 166 + (i > 2 ? 14 : -14); const glow = (i < 3 && t >= w(10, ['2', '3', '4'][i]) - .05 && t < w(11)) || (t >= w(13) && t >= w(13, ['2', '3', '4', '2#2', '3#2', '4#2'][i]) - .05); card(k, [x, v[1]], [[`day ${i + 1}`, 34, 's'], [n, 66, glow ? 'n' : 'w']], glow ? 'n' : 'b', { k: cl((t - a) / .3), a: fade, bg: glow ? '#d8f6e2' : '#ffffff' }); });
  },
});
// ------------------------------------------------------------------ 158 · the depot. Eight villages on a tree of roads
const VP = { 1: [-.55, .55], 2: [1.0, -.65], 3: [-2.15, 1.55], 4: [-.75, -2.55], 5: [2.95, -.25], 6: [2.0, -2.7], 7: [2.75, 1.85], 8: [-3.25, -.55] }, E8 = [[1, 2], [1, 3], [2, 4], [2, 5], [5, 6], [5, 7], [3, 8]];
const route = (a, b) => { const prev = { [a]: 0 }, Qu = [a]; while (Qu.length) { const u = Qu.shift(); for (const e of E8) if (e.includes(u)) { const v = e[0] + e[1] - u; if (prev[v] === undefined) { prev[v] = u; Qu.push(v); } } } const p = [b]; while (p[0] !== a) p.unshift(prev[p[0]]); return p; };
const far = (a, b) => route(a, b).length - 1;
F.QQ158 = lesson({
  skin: skin('224,234,250'), n: 15, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { sun: [-.7, .6, .38], key: [1.2, 1.0, .86], sky: [.5, .56, .76], ground: [.4, .42, .52], bgt: [.55, .68, .92], bgb: [.9, .92, 1], bloom: .04, vig: .07, sat: 1.12, ao: .85, blur: 0 }, music: 'folk*.45', cy: [800, 960, 700], y0: 1095, rowH: 60,
  facts: [['2@8', 'villages', '8', 'b'], ['3@away', 'count', 'roads', 'n']],
  cast: { f: ['s2 h:crop/#e6e8ee beard:#e6e8ee t:puffer/#8a4a34 l:navy f:brown hat:beanie/#2f6a5a nomark', 0, 6.8, 0, { to: 'cam', arm: 'hold' }] }, acts: { 14: 'f:flat+hold', 15: 'f:sad+hold' },
  work: [['6@14', 'depot at 1: total {r|14}'], ['9@5', '1 to 2: 14 − 5 + 3 = ', '9@12', '{n|12}'], ['11@worse', 'on to 5: {r|worse}. ', '11@4', 'To 4: {r|worse}']], answer: ['13@2', 'Village 2, total 12'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('depot'), qp = s.u[13].s;
    add(B(90, .5, 90, '#cbd8f0', 0, -.53, 0)); const deco = G();
    const near = (x, z) => Object.values(VP).some(p => Math.hypot(x - p[0], z - p[1]) < 1.15) || E8.some(([a, b]) => N(9, i => along([VP[a], VP[b]], i / 8)).some(p => Math.hypot(x - p[0], z - p[1]) < .65));
    for (let i = 0, n = 0; i < 900 && n < 70; i++) { const x = (r() - .5) * 18, z = (r() - .5) * 18 - 1; if (near(x, z) || abs(x) < 4 && z > 2.8) continue; deco.add(fir(x, z, .8 + r() * .7, '#3a7a70', '#ffffff')); n++; }
    E8.forEach(([a, b], i) => deco.add(strip(VP[a], VP[b], .34, .03 + i * .001, '#67789c')));
    // his street: deep snow, nobody has been
    const street = G(strip([-3, 7.1], [3, 7.1], 1.0, .02, '#aebddd'), house(-1.35, 6.2, 1.15, '#c9473a', '#f6e7d2', .25, '#ffffff'), house(1.45, 6.1, 1.2, '#3f78c9', '#f6e7d2', -.25, '#ffffff'), ...N(70, () => S(.08 + r() * .13, '#ffffff', (r() - .5) * 4.4, .02, 6.7 + r() * 1.3, 1).sc(1.4, .65, 1)));
    const hisStreet = fuse(street); add(fuse(deco), hisStreet);
    const huts = {}; for (const n in VP) { const [x, z] = VP[n], cl_ = ['#d9473a', '#3f78c9', '#2f8f6b', '#e0a02c', '#8a55b5', '#c9603a', '#d9548a', '#3f9aa8'][n - 1]; const base = C(.66, .72, .07, '#f4f7ff', x, 0, z, 24); const o = G(house(-.24, -.08, .58, cl_, '#f6e7d2', .2, '#ffffff'), house(.3, .1, .45, cl_, '#fbe9d2', -.3, '#ffffff'), fir(.05, -.38, .65, '#3a7a70', '#ffffff')); o.position.set(x, .06, z); add(base, o); huts[n] = { base, o }; }
    const road = E8.map(([a, b]) => { const m = strip(VP[a], VP[b], .2, .02, '#ffc93a!', .045); add(m); return m; });
    const tr = G(fuse(G(R(.46, .12, .8, '#2b3044', 0, .1, 0, .03), R(.5, .4, .34, '#ffc21f', 0, .2, .2, .07), B(.42, .17, .02, '#cfe9ff!', 0, .36, .375), R(.46, .26, .4, '#f09a12', 0, .2, -.19, .05), B(.82, .26, .07, '#e0453a', 0, .06, .52), ...[-1, 1].flatMap(q => [.24, -.24].map(z => C(.12, .12, .1, '#161a26', q * .25 + .05, .12, z, 12).rz(PI / 2))))), C(.07, .08, .1, '#ff8a1f!', 0, .6, .2, 10)); tr.scale.setScalar(.95); add(tr);
    const shovel = G(rod([0, 0, 0], [0, -.95, 0], .03, '#8a5f3c'), rod([-.1, .02, 0], [.1, .02, 0], .03, '#8a5f3c'), B(.42, .34, .05, '#38507a', 0, -1.25, 0), B(.44, .1, .1, '#ffffff', 0, -1.25, .02)); add(shovel);
    const bd = sign('MCKINSEY COMPANY', 'Where to put the depot #158', { bg: '#0b2a52', c2: '#ffffff', frame: '#8a5f3c', fz: .06 }); bd.position.set(0, 2.5, 3.9); add(bd);
    // the plough: [leaves, arrives, from, to]
    const M2 = [[w(6, 'Village') - .2, w(6, '1') + .2, 3, 1], [w(7, 'moving') - .1, w(7, '2') + .2, 1, 2], [w(11, 'moving') - .1, w(11, '5#1') + .2, 2, 5], [w(11, 'worse') + .2, w(11, 'And') - .1, 5, 2], [w(11, 'And'), w(11, '4') + .1, 2, 4], [w(12) - .1, w(12, 'nowhere') + .1, 4, 2]];
    const at_ = t => { let n = 3; for (const [a, b, f, to] of M2) { if (t < a) break; if (t < b) { const L = route(f, to).map(i => VP[i]); return along(L, eio((t - a) / (b - a))); } n = to; } return [...VP[n], 0]; };
    s.my = { qp, at_ };
    orbit(s, [[{ t: 0 }, O([0, 2.5, 3.9], 6, 4.2, 30), 0], [{ t: 1.0 }, O([0, .2, -.05], 58, 8.1, 14), 1.8], [{ t: qp - .8 }, O([0, .85, 6.8], 17, 3.9, 28), 1.1]], .15);
    for (const [a] of M2.slice(1)) s.sfx.push({ n: 'engine', t: a, g: .28 }); s.sfx.push({ n: 'wrong', t: w(11, 'worse'), g: .35 }, { n: 'wrong', t: w(11, '4') + .25, g: .35 }, { n: 'ding', t: w(13, '2'), g: .5 });
    return t => {
      lens(s, t); sink(bd, t, 2.5, 4.8);
      // which villages are lit, and which dimmed
      const on = (a, b) => t > a - .05 && t < b - .05; let lit = null, c = '#f4f7ff';
      if (on(w(8, '5'), w(8, '3'))) { lit = [2, 4, 5, 6, 7]; c = '#7fe0a0'; } else if (on(w(8, '3'), w(9))) { lit = [1, 3, 8]; c = '#ff9a7a'; } else if (on(w(10, 'bigger'), w(11))) { lit = [2, 4, 5, 6, 7]; c = '#7fe0a0'; }
      else if (on(w(11, '3'), w(11, '5#2'))) { lit = [5, 6, 7]; c = '#7fe0a0'; } else if (on(w(11, '5#2'), w(11, 'worse') + .4)) { lit = [1, 2, 3, 4, 8]; c = '#ff9a7a'; }
      for (const n in VP) { const l = lit && lit.includes(+n), dim = lit && !l; hue(huts[n].base.material, l ? c : dim ? '#8f9cb8' : '#f4f7ff'); huts[n].base.scale.set(l ? 1.12 : 1, 1, l ? 1.12 : 1); const k = back(cl((t - w(2, '8') + .5 - n * .07) / .35)); show(huts[n].o, t < 2.6 ? 1 : k); huts[n].o.position.y = .06 + (l ? .05 * abs(sin(t * 6)) : 0); }
      // roads that are being talked about
      const P1 = [[w(3, 'away') - .1, w(4) - .1, [[1, 2], [2, 5], [5, 6]], 1], [w(7, 'road') - .2, w(8, '5'), [[1, 2]]], [w(10, 'move') - .1, w(11), [[1, 2]]], [w(12, 'road') - .1, w(13), [[1, 2], [2, 4], [2, 5]]]];
      road.forEach((m, i) => { let v = false; for (const [a, b, L, step] of P1) { const j = L.findIndex(e => e[0] === E8[i][0] && e[1] === E8[i][1]); if (j >= 0 && t > a + (step ? j * .3 : 0) && t < b) v = true; } m.visible = v; });
      const p = at_(t); tr.position.set(p[0], .1, p[1] + .32); tr.rotation.y = p[2]; tr.visible = t > w(2, 'snowplough') - .15 && t < qp - .6;
      const man = s.P.f, q = t >= qp - .7; man.root.visible = q; shovel.visible = q; hisStreet.visible = q || t < 2.2; if (q) { man.root.position.set(0, 0, 6.8); man.root.updateMatrixWorld(true); const g = man.arms[1].grip.getWorldPosition(new V3()); shovel.position.set(g.x, g.y + .02, g.z + .06); shovel.scale.setScalar(Math.max(.3, (g.y + .02) / 1.25)); }
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - s.my.qp + .8) / .25);
    if (fade <= 0) return;
    const OFF = { 1: [-30, 96], 2: [58, 92], 3: [20, 96], 4: [112, 30], 5: [40, 98], 6: [118, 40], 7: [-20, 96], 8: [0, 96] };
    const chip = (n, str, c, q, a = 1) => { const v = P([VP[n][0], 0, VP[n][1]]); card(k, [v[0] + OFF[n][0], v[1] + OFF[n][1] - 8], [[str, 44]], c, { k: q, a: a * fade }); };
    for (const n in VP) { const v = P([VP[n][0] - .5, .75, VP[n][1] - .2]); k.disc(String(n), v[0], v[1], 33, 'b', { k: cl((t - w(2, '8') + .1 - n * .08) / .3), a: fade, tc: '#ffffff' }); }
    const sum = (str, c, q) => { const v = P([-2.65, .2, -2.3]); card(k, [205, v[1] - 40], str.split('|').map(x => [x, 54]), c, { k: q, a: fade }); };
    // how far away
    if (t >= w(3, 'away') - .1 && t < w(4) - .1) [[1, '0'], [2, '1'], [5, '2'], [6, '3']].forEach(([n, d], i) => chip(n, d === '1' ? '1 road' : `${d} roads`, 'n', cl((t - w(3, 'away') - i * .3) / .25)));
    if (t >= w(4) - .05 && t < w(6) - .3) for (const n in VP) chip(n, '?', 'r', cl((t - w(4) - n * .07) / .3), 1 - cl((t - w(6) + .6) / .3));
    const dists = (from, a) => { for (const n in VP) chip(n, String(far(from, +n)), 'w', cl((t - a - far(from, +n) * .28) / .25)); };
    if (t >= w(6, '1') && t < w(8, '5') - .05) { dists(1, w(6, '1') + .15); if (t >= w(6, '14') - .05 && t < w(7)) sum('total: 14', 'r', on('6@14', .25)); else if (t >= w(7)) sum('total: 14', 'w', 1); }
    if (t >= w(8, '5') - .05 && t < w(9)) { const five = t < w(8, '3') - .05; for (const n of five ? [2, 4, 5, 6, 7] : [1, 3, 8]) chip(n, five ? '−1' : '+1', five ? 'n' : 'r', five ? on('8@5', .25) : on('8@3', .25)); sum(five ? '5 get|closer' : '3 get|further', five ? 'n' : 'r', 1); }
    if (t >= w(9) - .05 && t < w(10) - .05) sum(past('9@12+-.1') ? '14 − 5 + 3|= 12' : past('9@3+-.1') ? '14 − 5 + 3' : past('9@5+-.1') ? '14 − 5' : '14', past('9@12+-.1') ? 'n' : 'w', 1);
    const towards = (a, b, c, q, f0 = .2, f1 = .82) => { if (q <= 0) return; const A = P([VP[a][0], .5, VP[a][1]]), Bv = P([VP[b][0], .5, VP[b][1]]); k.arrow(lerp(A[0], Bv[0], f0), lerp(A[1], Bv[1], f0), lerp(A[0], Bv[0], f1), lerp(A[1], Bv[1], f1), c, 17, { k: q, h: 42, a: fade }); };
    if (t >= w(10) && t < w(11)) { towards(1, 2, 'n', on('10@towards', .35)); sum(past('10@better+-.1') ? 'it can only|get better' : 'move to the|bigger half', 'n', on('10@move', .25)); }
    if (t >= w(11, '3') - .05 && t < w(11, 'worse') + .4) { const three = t < w(11, '5#2') - .05; for (const n of three ? [5, 6, 7] : [1, 2, 3, 4, 8]) chip(n, three ? '−1' : '+1', three ? 'n' : 'r', 1); sum(t >= w(11, 'worse') - .05 ? 'at 5: 14,|worse' : three ? '3 get|closer' : '5 get|further', three ? 'n' : 'r', 1); }
    if (t >= w(11, 'worse') - .05 && t < w(11, 'And')) { const v = P([VP[5][0] + .45, .9, VP[5][1] - .5]); nope(k, v[0], v[1], 40, on('11@worse', .25)); }
    if (t >= w(11, '4') - .05 && t < w(12)) { sum('at 4: 18,|worse', 'r', on('11@4', .25)); const v = P([VP[4][0] + .65, .9, VP[4][1] - .3]); nope(k, v[0], v[1], 40, on('11@4', .25)); }
    if (t >= w(12, 'road') - .1 && t < w(13)) { [[1, '3', 0], [4, '1', .25], [5, '3', .5]].forEach(([b, n, d]) => { const q = cl((t - w(12, 'road') - d) / .35); towards(2, b, 'r', q, .22, .68); const A = P([lerp(VP[2][0], VP[b][0], .6), .5, lerp(VP[2][1], VP[b][1], .6)]); card(k, [A[0] + (b === 4 ? 100 : 0), A[1] + (b === 4 ? 0 : -74)], [[n, 56]], 'r', { k: q }); }); sum('each side|< half', 'r', on('12@smaller', .25)); }
    if (t >= w(13)) { dists(2, w(13) - .5); sum('total: 12', 'n', on('13@12', .25)); if (past('13@2+-.1')) { const R_ = N(33, i => P([VP[2][0] + cos(i / 32 * TAU) * .8, .1, VP[2][1] + sin(i / 32 * TAU) * .8])); k.pts(R_, 'n', 12, { a: fade * on('13@2', .25) }); } }
  },
});
// ------------------------------------------------------------------ 78 · the alarms. A doll's house seen from above: eleven rooms and the doors between them
const RM = { 1: [-3.1, -2.55], 2: [0, -2.55], 3: [3.1, -2.55], 4: [3.1, 0], 5: [3.1, 2.55], 6: [0, 2.55], 7: [-3.1, 2.55], 8: [-3.1, 0], 9: [0, -1.25], 10: [1.08, 0], 11: [-1.08, 0] }, E78 = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1], [2, 9], [9, 6], [4, 10], [10, 11], [11, 8]];
const nb = a => [a, ...E78.filter(e => e.includes(a)).map(e => e[0] + e[1] - a)], ALC = { 4: '#ffb52e', 8: '#54a8ff', 9: '#55d98a', 2: '#c99bff' }, ROOM = '#f1dcb4';
F.QQ78 = lesson({
  skin: skin('36,66,44', 1), n: 15, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { sun: [.55, .72, .45], key: [1.2, 1.05, .9], sky: [.5, .55, .66], ground: [.36, .36, .3], bgt: [.45, .7, .95], bgb: [.9, .95, .8], bloom: .06, vig: .09, sat: 1.12, ao: .85, blur: 0 }, music: 'lofi*.5', cy: [800, 1000, 722], y0: 1085, rowH: 60, chipZ: 38,
  facts: [['2@11', 'rooms', '11', 'b'], ['3@next', 'heard', 'next door too', 'n']],
  cast: { s: ['s4 h:bun/black t:hoodie/#7c5cc9 l:navy f:black lash nomark', 0, 7.4, 0, { to: 'cam', arm: 'present' }] }, acts: { 14: 's:flat+present', 15: 's:smile+present' },
  work: [['7@4', '1 alarm: {b|4 rooms} at most'], ['8@8', '2 alarms: 8 rooms, ', '8@3', 'need {r|3}'], ['9@4', 'rooms {g|4}', '10@8', ', {b|8}', '11@last', ' and {n|9}']], answer: ['13@3', '3 alarms'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('house'), qp = s.u[13].s;
    add(B(90, .5, 90, '#7fae5c', 0, -.56, 0)); const deco = G();
    for (let i = 0; i < 240; i++) { const x = (r() - .5) * 20, z = (r() - .5) * 22; if (abs(x) < 4.6 && abs(z) < 4.6 || abs(x) < 2.5 && z > 5 && z < 9) continue; deco.add(i % 5 ? S(.07 + r() * .1, i % 2 ? '#98c46e' : '#659548', x, .01, z, 0) : bush(x, z, .6 + r() * .5, '#4f8a48')); }
    // her own corner of the house, for the end
    const corner = G(B(3.6, .1, 2.6, '#c9a375', 0, -.06, 7.4), B(3.6, 2.6, .12, '#dfe9f4', 0, 0, 6.15), B(.6, .5, .05, '#8fc7ee', -1.2, 1.2, 6.24), ...[-1, 1].flatMap(q => [-1, 1].map(p => B(.09, .46, .09, '#8a5f3c', q * .36, .02, 7.4 + p * .26))), B(.9, .09, .66, '#b5824f', 0, .46, 7.4));
    const hers = fuse(corner); add(fuse(deco), hers);
    const floors = {}; for (const n in RM) { const [x, z] = RM[n], f = B(1.34, .08, 1.22, ROOM, x, 0, z); floors[n] = f; const walls = G(B(1.46, .26, .08, '#fffaf0', 0, 0, -.63), ...[-1, 1].map(q => B(.08, .26, 1.26, '#fffaf0', q * .69, 0, 0)), B(1.46, .12, .08, '#fffaf0', 0, 0, .63), B(.46, .13, .3, ['#d9548a', '#3f78c9', '#c9603a', '#2f8f6b'][n % 4], .34, .08, .34), B(.2, .2, .2, '#a5744a', -.42, .08, .34)); walls.position.set(x, 0, z); add(f, walls); }
    const doors = E78.map(([a, b]) => { const v = a === 9 || b === 9, m = strip(RM[a], RM[b], .2, .05, '#5b3a24', v ? .06 : .02); add(m); return m; });
    // the way from 9 down to 6 goes over the one between 10 and 11 on a little bridge, so nobody reads it as a crossing
    { const z = RM[10][1], x = RM[9][0], up = B(.3, .03, .74, '#5b3a24', x, .3, z); add(B(.44, .3, .5, '#f3ead6', x, 0, z), up, ...[-1, 1].map(q => B(.05, .17, .8, '#ffffff', x + q * .2, .3, z)), ...[-1, 1].map(q => B(.3, .16, .2, '#8a6547', x, 0, z + q * .42).rx(q * .5))); s.over96 = up; }
    const alarm = N(3, i => { const o = G(C(.32, .36, .14, '#ffffff', 0, 0, 0, 22), C(.2, .2, .03, '#dfe3ea', 0, .14, 0, 18), S(.075, '#ff3326!', 0, .2, 0, 1)); add(o); return o; });
    const rings = N(3, () => N(2, () => { const m = T(.5, .03, '#ff5a3c!', 0, .3, 0, 26).rx(PI / 2); add(m); return m; }));
    const many = N(11, i => { const [x, z] = RM[i + 1], o = G(C(.24, .27, .11, '#ffffff', 0, 0, 0, 16), S(.06, '#ff3326!', 0, .14, 0, 1)); o.position.set(x, .09, z); add(o); return o; });
    const chairAlarm = G(C(.3, .34, .14, '#ffffff', 0, 0, 0, 22).rx(PI / 2), S(.06, '#ff3326!', 0, 0, .17, 1)); chairAlarm.position.set(.95, 2.05, 6.25); add(chairAlarm);
    const batt = G(C(.085, .085, .3, '#2b3044', 0, 0, 0, 12), C(.088, .088, .1, '#ffb52e', 0, .2, 0, 12), C(.035, .035, .05, '#d5dbe6', 0, .3, 0, 8)); add(batt);
    const bd = sign('TOWER RESEARCH CAPITAL', 'Fewest smoke alarms #78', { bg: '#1b1f2e', c2: '#ffffff', fz: .06 }); bd.position.set(0, 2.6, 5.2); add(bd);
    // the three that stay: room, when
    const A3 = [[4, w(9, '4') - .1], [8, w(10, '8') - .1], [9, w(11, 'last') - .1]];
    s.my = { qp, A3 };
    orbit(s, [[{ t: 0 }, O([0, 2.6, 5.2], 6, 4.2, 30), 0], [{ t: 1.0 }, O([0, .1, 0], 66, 9.3, 14), 1.8], [{ t: qp - .8 }, O([.2, 1.3, 7.2], 12, 3.9, 28), 1.1]], .12);
    for (const [, a] of A3) s.sfx.push({ n: 'beep', t: a + .1, g: .3 }); s.sfx.push({ n: 'beep', t: qp - .3, g: .4 }, { n: 'beep', t: s.u[13].e + .1, g: .35 });
    return t => {
      lens(s, t); sink(bd, t, 2.6, 4.8);
      const on = (a, b) => t > a - .05 && t < b - .05;
      // floor colours: 'sel' is bright, the rest steps back
      const paint = {}; let dim = false;
      hue(s.over96.material, on(w(11, 'door'), w(12)) ? '#2fe07a' : '#5b3a24'); doors.forEach((m, i) => hue(m.material, E78[i].includes(9) && on(w(11, 'door'), w(12)) ? '#2fe07a' : '#5b3a24'));
      if (on(w(3, 'hear'), w(4))) { for (const n of nb(2)) if (n === 2 || t > w(3, 'next') - .1) paint[n] = '#ffd86a'; dim = true; }
      if (on(w(7, 'most'), w(7, 'alarm'))) { for (const n of [2, 4, 6, 8]) paint[n] = '#c99bff'; dim = true; }
      if (on(w(7, 'alarm'), w(8))) { nb(2).forEach((n, i) => { if (t > w(7, 'alarm') + i * .22) paint[n] = ALC[2]; }); dim = true; }
      for (const [a, at_] of A3) if (t > at_ && t < s.my.qp) nb(a).forEach((n, i) => { if (t > at_ + .25 + i * .2) paint[n] = ALC[a]; });
      const left = on(w(10, 'So'), w(11, 'last') + .25);
      for (const n in RM) { let c = paint[n] || (dim ? '#a89a80' : ROOM); if (left && [2, 6, 9].includes(+n) && !paint[n]) c = sin(t * 8) > -.2 ? '#ff8a76' : '#f6b4a4'; hue(floors[n].material, c); }
      many.forEach((o, i) => { const a = w(6, 'everywhere') + i * .07 - .3, k = back(cl((t - a) / .3)) * (1 - cl((t - w(7) + .1) / .3)); show(o, k); });
      const L = []; if (on(w(3, 'alarm'), w(4))) L.push([2, w(3, 'alarm')]); if (on(w(7, 'alarm'), w(8))) L.push([2, w(7, 'alarm') - .1]); for (const [a, at_] of A3) if (t > at_ && t < s.my.qp) L.push([a, at_]);
      alarm.forEach((o, i) => { const q = L[i]; o.visible = !!q; rings[i].forEach(m => m.visible = false); if (!q) return; const [n, a] = q, [x, z] = RM[n], k = eo(cl((t - a) / .4)); o.position.set(x - (+n === 9 ? 0 : 0), .09 + (1 - k) * 1.6, z); rings[i].forEach((m, j) => { const u = (t - a - .3 - j * .3) / .9; m.visible = u > 0 && u < 1; if (m.visible) { m.position.set(x, .35, z); m.scale.setScalar(.6 + u * 1.9); } }); });
      const man = s.P.s, q = t >= s.my.qp - .7; man.root.visible = q; hers.visible = q; batt.visible = q; chairAlarm.visible = q; if (q) { man.root.position.set(0, .55, 7.4); man.root.updateMatrixWorld(true); const g = man.arms[0].grip.getWorldPosition(new V3()); batt.position.set(g.x, g.y - .05, g.z + .08); batt.rotation.z = -.3; chairAlarm.scale.setScalar(t > s.u[13].s - .1 && sin(t * 9) > .6 ? 1.14 : 1); }
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - s.my.qp + .8) / .25);
    if (t >= s.my.qp - .1 && t < s.M.e) { card(k, [1.7, 2.05, 6.25], [['beep', 56]], 'r', { k: cl((t - s.my.qp) / .2), a: sin(t * 9) > 0 ? 1 : .55 }); }
    if (fade <= 0) return;
    for (const n in RM) { const v = P([RM[n][0] - .5, .3, RM[n][1] - .42]); k.disc(String(n), v[0], v[1], 29, 'w', { k: cl((t - w(2, '11') + .4 - n * .07) / .3), a: fade, tc: '#ffffff' }); }
    const top = (str, c, q, p = [0, .4, 1.38], z = 48) => card(k, p, str.split('|').map(x => [x, z]), c, { k: q, a: fade });
    if (t >= w(2, 'lines') - .1 && t < w(3)) top('brown line|= a door', 'w', on('2@lines', .25));
    const count = (a, list, times) => list.forEach((n, i) => { const v = P([RM[n][0], .4, RM[n][1]]); card(k, [v[0] + 34, v[1] + 22], [[String(i + 1), 54]], a, { k: cl((t - times - i * .22) / .25) }); });
    if (t >= w(4) - .05 && t < w(6)) top('fewest alarms: ?', 'r', on('4@fewest', .25));
    if (t >= w(6, '11') - .1 && t < w(7)) top('11 alarms:|too many', 'r', on('6@11', .25));
    if (t >= w(7, '3') - .1 && t < w(7, 'alarm')) top('3 doors each', 'p', on('7@3', .25));
    if (t >= w(7, 'alarm') && t < w(8)) { count('p', nb(2), w(7, 'alarm')); top('4 rooms at most', 'p', on('7@4', .25)); }
    if (t >= w(8) - .05 && t < w(9)) { const { g } = k, v = P([0, .4, 1.45]); card(k, [v[0], v[1] - 34], [[past('8@3+-.1') ? 'so at least 3' : past('8@11+-.1') ? 'but 11 rooms' : '4 + 4 = 8', 50]], past('8@3+-.1') ? 'r' : 'w', { k: on('8@2', .25) }); for (let i = 0; i < 11; i++) { const x = v[0] + (i - 5) * 45, y = v[1] + 30, fill = i < 4 && past('8@2+-.1') ? '#c99bff' : i < 8 && past('8@8+-.1') ? '#54a8ff' : i >= 8 && past('8@11+-.1') ? '#ff6a55' : '#ffffff'; g.fillStyle = fill; g.strokeStyle = '#13315c'; g.lineWidth = 5; rr(g, x - 19, y - 19, 38, 38, 9); g.fill(); g.stroke(); } }
    const cover = (a, at_, c) => top(`room ${a} covers|${nb(a).sort((x, y) => x - y).join(', ')}`, c, cl((t - at_) / .25), [0, .4, 1.38], 48);
    if (t >= w(9, 'covers') - .1 && t < w(10)) cover(4, w(9, 'covers') - .1, 'g');
    if (t >= w(10, 'covers') - .1 && t < w(10, 'So') - .05) cover(8, w(10, 'covers') - .1, 'b');
    if (t >= w(10, 'So') - .05 && t < w(11)) top('left: 2, 6 and 9', 'r', on('10@So', .25));
        if (t >= w(12) - .05 && t < s.M.s + 99 && t < w(13)) top(past('12@none+-.1') ? 'none covered|twice' : 'all 11|covered', 'n', on('12@Every', .25));
    if (t >= w(13)) top('4 + 4 + 3|= 11 rooms', 'n', on('13@answer', .25));
  },
});
// ------------------------------------------------------------------ 89 · the flood. Tracks as wide as the cars they can take
const HS = [0, 2.5], HT = [0, -2.8], HA = [3.35, 1.0], HB = [1.55, -.3];
const TR89 = { SA: [15, [HS, [2.1, 2.35], HA]], SB: [14, [HS, [.45, 1.1], HB]], ST: [7, [HS, [-2.2, 1.75], [-2.55, -.5], [-1.6, -1.85], HT]], AB: [13, [HA, [3.0, -.15], HB]], BT: [3, [HB, [1.35, -1.75], HT]] }, wide = c => .14 + c * .058;
F.QQ89 = lesson({
  skin: skin('30,44,70', 1), n: 14, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { sun: [-.3, .75, .5], key: [.95, .98, 1.04], sky: [.5, .56, .66], ground: [.34, .36, .38], bgt: [.34, .42, .54], bgb: [.62, .68, .76], bloom: .04, vig: .12, sat: 1.06, ao: .9, blur: 0 }, music: 'doc*.55', cy: [800, 970, 675], y0: 1085, rowH: 60, chipZ: 38,
  facts: [['2@one', 'tracks', 'one way', 'r'], ['3@numbers', 'numbers', 'cars a minute', 'b']],
  cast: { t: ['s3 h:short/brown t:shirt/#b8452f l:navy f:brown hat:cap/#38507a nomark', .9, 7.3, 0, { to: 'cam', arm: 'cross' }] }, acts: { 13: 't:flat+cross', 14: 't:sad+cross' },
  work: [['6@36', 'leaving: 15 + 14 + 7 = {s|36}'], ['8@3', 'arriving: 7 + 3 = ', '9@10', '{n|10}'], ['10@3', '7 straight, 3 round: {n|fits}']], answer: ['12@10', '10 cars a minute'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('flood'), qp = s.u[12].s;
    add(B(90, .5, 90, '#76985a', 0, -.54, 0)); const deco = G();
    const near = (x, z) => Object.values(TR89).some(([c, L]) => N(17, i => along(L, i / 16)).some(p => Math.hypot(x - p[0], z - p[1]) < wide(c) / 2 + .35)) || z > -1.7 && z < -.8;
    // the river, with a bridge for each of the two tracks that cross it
    deco.add(B(60, .03, .9, '#2f86d8', 0, -.035, -1.24), ...N(40, () => B(.3, .005, .03, '#bfe0ff', (r() - .5) * 12, 0, -1.24 + (r() - .5) * .7)));
    // the hill
    deco.add(C(1.15, 1.7, .1, '#8cbc62', HT[0], -.06, HT[1] - .1, 28), C(.8, 1.1, .08, '#a3d074', HT[0], .02, HT[1] - .3, 24));
    for (let i = 0, n = 0; i < 500 && n < 60; i++) { const x = (r() - .5) * 15, z = (r() - .5) * 15 - 1; if (near(x, z) || Math.hypot(x - HS[0], z - HS[1]) < 1.6 || Math.hypot(x - HT[0], z - HT[1]) < 1.8 || z > 5) continue; deco.add(fir(x, z, .7 + r() * .6, '#3f6e52')); n++; }
    deco.add(house(-1.05, 2.95, .7, '#c9473a', '#f6e7d2', .3), house(1.1, 3.0, .75, '#3f78c9', '#f6e7d2', -.3), house(-.15, 3.3, .65, '#8a55b5'), house(-1.5, 2.35, .55, '#e0a02c', '#fbe9d2', .5), house(.95, 1.9, .5, '#2f8f6b', '#fbe9d2', -.4));
    // where he is stuck at the end
    const jam = G(B(7, .04, 1.3, '#8a7656', 0, -.01, 7.9), B(7, .02, 1.1, '#2f86d8', 0, -.01, 9.3), ...[-2.6, 2.7].map(x => house(x, 6.3, 1.1, x < 0 ? '#c9473a' : '#3f78c9')), ...[-1.24, .1, 1.75].map((x, i) => { const c = car(['#2a78e8', '#f0b429', '#3fae6a'][i], { open: false, L: 1.5 }); c.scale.setScalar(.9); c.position.set(x, .03, 7.9); return c; }));
    const stuck = fuse(jam); add(fuse(deco), stuck);
    add(C(.1, .12, 1.3, '#e8ecf4', .55, .05, HT[1] - .5, 8), poly([[0, 0], [.8, .22], [0, .46]], .04, '#e0453a', .57, .9, HT[1] - .5));
    const road = {}; let y = 0; for (const key in TR89) { const [c, L] = TR89[key]; y += .002; const segs = L.slice(1).map((b, i) => { const m = strip(L[i], b, wide(c), .03, '#c8b08a', y); add(m); return m; }); const joints = L.slice(1, -1).map(p => { const m = C(wide(c) / 2, wide(c) / 2, .03, '#c8b08a', p[0], y, p[1], 16); add(m); return m; }); road[key] = { m: [...segs, ...joints] };
      for (let i = 1; i < 8; i += 2) { const p = along(L, i / 8 + .03); if (Math.abs(p[1] + 1.55) < .4) continue; const o = G(poly([[-.17, -.14], [0, .14], [.17, -.14], [0, -.03]], .012, '#4a3a26').rx(PI / 2)); o.position.set(p[0], y + .05, p[1]); o.rotation.y = p[2]; add(o); } }
    for (const key of ['ST', 'BT']) { const [c, L] = TR89[key]; for (let i = 0; i <= 60; i++) { const p = along(L, i / 60); if (abs(p[1] + 1.55) < .52) for (const q of [-1, 1]) add(B(.09, .24, .12, '#8a5f3c', p[0] + q * cos(p[2]) * (wide(c) / 2 + .05), 0, p[1] - q * sin(p[2]) * (wide(c) / 2 + .05))); } }
    for (const [x, z] of [HA, HB]) add(C(.62, .66, .05, '#d8c7a2', x, -.012, z, 24));
    // water creeping over the village
    const pools = N(14, i => { const a = i / 14 * TAU, m = C(.6, .6, .02, i % 2 ? '#2f86d8' : '#3a92e0', cos(a) * 1.9 + (r() - .5) * .4, .012 + i * .0006, HS[1] + .45 + sin(a) * .75, 18); add(m); return m; });
    const rain = N(90, () => { const m = B(.012, .26, .012, '#cfe4ff'); add(m); return { m, x: (r() - .5) * 11, z: (r() - .5) * 12 + .5, p: r() }; });
    const mk_ = c => { const o = G(R(.17, .12, .3, c, 0, .02, 0, .04), R(.14, .09, .15, '#e8f4ff', 0, .14, -.03, .03)); add(o); return o; };
    const COL = ['#e0453a', '#2a78e8', '#f0b429', '#ffffff', '#8a55b5', '#3fae6a'], fleet = {}; for (const key in TR89) fleet[key] = N(18, i => mk_(COL[(i + key.charCodeAt(1)) % 6]));
    const bd = sign('BLACKROCK', 'Getting everyone to the hill #89', { bg: '#10131a', c2: '#ffffff', fz: .06 }); bd.position.set(0, 2.6, 4.9); add(bd);
    s.my = { qp };
    orbit(s, [[{ t: 0 }, O([0, 2.6, 4.9], 7, 4.2, 30), 0], [{ t: 1.0 }, O([.2, .1, -.1], 62, 9.4, 14), 1.8], [{ t: qp - .8 }, O([.6, 1.05, 7.4], 13, 3.8, 28), 1.1]], .12);
    s.sfx.push({ n: 'splash', t: w(2, 'flooding'), g: .4 }, { n: 'horn', t: w(9, 'queue'), g: .3 }, { n: 'engine', t: w(10, 'Send'), g: .3 }, { n: 'horn', t: qp - .35, g: .3 });
    return t => {
      lens(s, t); sink(bd, t, 2.6, 4.8);
      const on = (a, b) => t > a - .05 && t < b - .05;
      // which tracks are lit
      let lit = null;
      if (on(w(6, '3'), w(7))) lit = ['SA', 'SB', 'ST']; if (on(w(8, '2'), w(8, '7'))) lit = ['ST', 'BT']; if (on(w(8, '7'), w(8, 'And'))) lit = ['ST']; if (on(w(8, 'And'), w(9))) lit = ['BT']; if (on(w(9), w(10))) lit = ['ST', 'BT']; if (on(w(10, 'Send'), w(10, 'And#2'))) lit = ['ST']; if (on(w(10, 'And#2'), w(11))) lit = ['SB', 'BT']; if (on(w(11), s.u[12].s)) lit = ['ST', 'BT'];
      for (const key in road) { const c = !lit ? '#c8b08a' : lit.includes(key) ? '#ffd964' : '#8c8068'; road[key].m.forEach(m => hue(m.material, c)); }
      const flood = cl((t - .4) / 2) * .45 + cl((t - w(2, 'flooding') + .1) / 1.5) * .35 + cl((t - w(5)) / 25) * .2; pools.forEach((m, i) => m.scale.set(flood * (1 + .04 * sin(t * 2 + i)), 1, flood));
      rain.forEach(o => { const u = (t * 1.5 + o.p) % 1; o.m.position.set(o.x + u * .3, 3 * (1 - u), o.z); o.m.visible = t < s.my.qp - .5 ? o.p < .6 : true; });
      // cars: each track has a number of moving cars
      let flow = { SA: 4, SB: 4, ST: 3, AB: 3, BT: 1 }, queue = 0;
      if (on(w(6, '3'), w(7))) flow = { SA: 15, SB: 14, ST: 7, AB: 0, BT: 0 };
      if (on(w(9), w(10))) { flow = { SA: 0, SB: 0, ST: 7, AB: 0, BT: 3 }; queue = cl((t - w(9, 'set') + .3) / 2.2); }
      if (t > w(10) - .05) flow = { SA: 0, SB: t > w(10, 'And#2') - .05 ? 3 : 0, ST: t > w(10, 'Send') - .05 ? 7 : 0, AB: 0, BT: t > w(10, 'And#2') - .05 ? 3 : 0 };
      for (const key in TR89) { const [c, L] = TR89[key], n = flow[key], lanes = Math.max(1, Math.min(3, Math.round(c / 5))); const q = (key === 'SB' || key === 'AB') && queue > 0;
        fleet[key].forEach((o, i) => { let u, lane, vis = false; if (q) { const m = Math.floor(queue * 12); if (i < m) { vis = true; lane = (i % lanes) - (lanes - 1) / 2; u = .84 - Math.floor(i / lanes) * .15; if (u < .12) vis = false; } } else if (i < n) { vis = true; lane = (i % lanes) - (lanes - 1) / 2; u = (i / n + t * .17) % 1; }
          o.visible = vis && t > .8; if (!vis) return; const p = along(L, u); o.position.set(p[0] + cos(p[2]) * lane * .23, .05, p[1] - sin(p[2]) * lane * .23); o.rotation.y = p[2]; }); }
      const man = s.P.t, qq = t >= s.my.qp - .7; man.root.visible = qq; stuck.visible = qq || t < 2.2; if (qq) man.root.position.set(.95, 0, 8.55);
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - s.my.qp + .8) / .25);
    if (fade <= 0) return;
    const AT = { SA: [2.35, 2.35], SB: [.62, .95], ST: [-2.5, .55], AB: [2.85, -.3], BT: [1.4, -1.8] }, on_ = (a, b) => t > a - .05 && t < b - .05;
    let lit = null; if (on_(w(6, '15'), w(7))) lit = ['SA', 'SB', 'ST']; if (on_(w(8, '2'), w(10))) lit = ['ST', 'BT']; if (on_(w(10, 'Send'), w(10, 'And#2'))) lit = ['ST']; if (on_(w(10, 'And#2'), w(11))) lit = ['SB', 'BT']; if (on_(w(11), w(14))) lit = ['ST', 'BT'];
    const when_ = { SA: w(6, '15'), SB: w(6, '14'), ST: w(6, '7') };
    for (const key in TR89) { const q = cl((t - w(3, 'numbers') + .2 - Object.keys(TR89).indexOf(key) * .12) / .3); if (q <= 0) continue; const hot = lit && lit.includes(key) && !(t < w(7) && t < when_[key] - .05); card(k, [AT[key][0], .15, AT[key][1]], [[String(TR89[key][0]), hot ? 66 : 50]], hot ? 'g' : lit ? 's' : 'w', { k: q, a: fade * (lit && !hot ? .5 : 1), bg: hot ? '#fff1b8' : '#ffffff' }); }
    const name = (p, str, c, q) => card(k, p, [[str, 46]], c, { k: q, a: fade });
    name([-2.35, .1, 3.0], 'village', 'b', cl((t - w(2, 'village') + .1) / .3)); name([-1.45, .1, -2.9], 'hill', 'n', cl((t - w(2, 'hill') + .1) / .3));
    const top = (str, c, q, p = [-2.3, .1, -2.2], z = 50) => card(k, p, [[str, z]], c, { k: q, a: fade });
    const R2 = [2.6, .1, -2.65];
    if (t >= w(2, 'one') - .1 && t < w(3)) top('one way only', 'r', on('2@one', .25), R2);
    if (t >= w(4) - .05 && t < w(6)) top('? a minute', 'r', on('4@cars', .25), R2, 58);
    if (t >= w(6, '36') - .1 && t < w(8)) top('leaving: 36', 'w', on('6@36', .25), R2);
    if (t >= w(7, 'arrive') - .1 && t < w(8, '2')) { const v = P([0, .2, HT[1] + .9]); k.arrow(v[0], v[1] + 90, v[0], v[1], 'r', 16, { k: on('7@arrive', .3), h: 40 }); }
    if (t >= w(9, '10') - .1 && t < w(10)) top('in: 10 at most', 'r', on('9@10', .25), R2);
    if (t >= w(9, 'queue') - .1 && t < w(10)) card(k, [3.2, .2, .65], [['queue', 50]], 'r', { k: on('9@queue', .25) });
    if (t >= w(10, 'Send') && t < w(10, 'And#2')) top('7 straight there', 'g', on('10@7', .25), R2);
    if (t >= w(10, 'And#2') && t < w(11)) top('3 round: 7 + 3 = 10', 'g', on('10@3', .25), R2);
    if (t >= w(11, 'cut') - .15) { const q = on('11@cut', .5), L = [[-3.2, .2, -1.7], [-1.5, .2, -1.85], [0, .2, -2.0], [1.6, .2, -1.65], [2.6, .2, -1.5]]; k.path(L, 'r', 13, { k: q, dash: [30, 18], a: fade }); top('narrowest cut: 7 + 3', 'r', q, R2); }
  },
});
export default F;
