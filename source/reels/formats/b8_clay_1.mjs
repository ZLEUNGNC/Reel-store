// Clay, batch b8: a hundred balls (QQ529). A kitchen table: the bag, then a triangle of trays with a clay bar of chance behind each mix. Header as in b7_clay_1.mjs. Runs on core/lesson.mjs
import { G, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, texq, block, THREE } from '../../core/base2.mjs'; import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'; import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'; import { mat } from '../../core/gfx.mjs';
import { lesson, orbit, guest, mouth, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const dent = (g0, amp = .012, f = 7, sd = 1) => { let g = g0.clone(); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const q = amp * (sin(x * f + sd) * cos(z * f * 1.1 + sd * 2) + .6 * sin(y * f * 1.7 + x * 3 + sd * 3) + .5 * sin(z * f * 2.3 - y * f + sd)); p.setXYZ(i, x + n.getX(i) * q, y + n.getY(i) * q, z + n.getZ(i) * q); } g.computeVertexNormals(); return g; };
const CC = {}; const mesh = (key, geo, c, o = {}) => new THREE.Mesh(CC[key] ||= geo(), mat(c, { smooth: true, ...o }));
const rb = (w, h, d, r, c, amp = .01, sd = 1) => mesh(`rb${[w, h, d, r, amp, sd]}`, () => dent(new RoundedBoxGeometry(w, h, d, 7, r), amp, 6, sd), c); const ball = (r, c, amp = .02, sd = 1) => mesh(`bl${[r, amp, sd]}`, () => dent(new THREE.SphereGeometry(r, 26, 18), amp * r * 2, 5 / r * .35, sd), c); const cyl = (a, b, h, c, amp = .012, sd = 1) => mesh(`cy${[a, b, h, sd]}`, () => { const q = Math.min(.05, h * .4); return dent(new THREE.LatheGeometry([[0, 0], [b - q, 0], [b - q * .3, q * .3], [b, q], [a, h - q], [a - q * .3, h - q * .3], [a - q, h], [0, h]].map(v => new THREE.Vector2(...v)), 44), amp, 5, sd); }, c);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const put = (o, m, x, y, z, sx = 1, sy = 1, sz = 1) => { m.position.set(x, y, z); m.scale.set(sx, sy, sz); o.add(m); return m; };
const look = (bgt, bgb) => ({ sun: [-.5, 1, .55], key: [1.28, 1.17, 1.02], sky: [.54, .54, .62], ground: [.44, .36, .34], bgt, bgb, bloom: .04, vig: .12, ao: .7, aor: .3, sat: 1.14 });
const skinOf = rgb => ({ ...SK.clay, askW: 760, askZ: 112, scrim: g => { const q = g.createLinearGradient(0, 1400, 0, 1920); q.addColorStop(0, `rgba(${rgb},0)`); q.addColorStop(.3, `rgba(${rgb},.66)`); q.addColorStop(1, `rgba(${rgb},.7)`); g.fillStyle = q; g.fillRect(0, 1400, 1080, 520); } });
// the firm's sign on a stick: all there is for the first second and a bit, then it lifts away
const signIn = (s, firm, title, x, y, z, w, frame) => { const bn = plate(firm, title, w, w * .58, { bg: '#fff6e6', c: '#2a2f45', c2: '#c8442c', frame, res: 900, fz: .105, d: .05 }), stick = cyl(.035, .03, 1.2, '#c98a4e', .003, 2); const o = G(bn, stick); stick.position.set(0, -w * .29 - 1.2, -.05); o.position.set(x, y, z); s.add(o); s.sfx.push({ n: 'pop', t: 1.7, g: .5 }); return { key: [{ t: 0 }, { at: [x, y, z], az: 0, el: 3, h: 2.05 * w, fov: 30 }, 0], tick: t => { o.visible = t < 2.75; o.position.y = y + 8 * ei((t - 1.62) / 1.05); o.rotation.z = .02 * sin(t * 5); } }; };
const F = {};
const between = (t, a, b) => t >= a && t < b;
const RED = '#e2463a', BLUE = '#3f7fd8', GOLD = '#ffc53a';
// ------------------------------------------------------------------ 529 · rows of trays: every mix of red and blue with 3, 4 and 5 balls, then 99 bars for 100 balls
const ROWS = [{ n: 3, z: -4.5, xs: [-2, 2], ch: 1 / 2, str: '1/2' }, { n: 4, z: -1.3, xs: [-3, 0, 3], ch: 1 / 3, str: '1/3' }, { n: 5, z: 2.1, xs: [-4.2, -1.4, 1.4, 4.2], ch: 1 / 4, str: '1/4' }];
const Z99 = 5.3, X99 = i => (i - 50) * .106, LEN = c => c * 3, AT = [13.5, 0, -1];   // AT: where the heap of a hundred ends up
F.QQ529 = lesson({
  skin: skinOf('96,58,34'), n: 14, ask: 4, feats: ['Probability', 'Quant puzzles', 'Interview questions'], step: 12, mood: 'pastel', look: look([.98, .8, .52], [.97, .9, .74]), music: 'quirky*.45', cy: [860, 1000, 665], y0: 1010, rowZ: 45, rowH: 60, chipZ: 40,
  facts: [['2@1', 'start', '1 red, 1 blue', 'r'], ['2@new', 'each go', '+1 twin'], ['3@100', 'stop at', '100 balls', 'g']],
  work: [['6@half', '3 balls: 2 mixes, 1/2 each'], ['7@third', '3 red of 4: 1/2 × 2/3 = {g|1/3}'], ['10@quarter', '4 balls: 1/3 each · 5 balls: 1/4 each'], ['11@99#2', '100 balls: {g|99} equal mixes']],
  answer: ['12@99', '1 in 99'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1].s;
    const X = s.my = {
      take: w(2, 'take'), put: w(2, 'put'), twin: w(2, 'new'), keep: w(3, 'keep'), hundred: w(3, '100'), fifty: w(4, '50'),
      r3: w(6, '3') - .2, a: w(6, '1'), b: w(6, '2'), half: w(6, 'half'),
      r4: w(7, '4') - .2, three: w(7, '3'), h7: w(7, 'half'), two3: w(7, '2'), third: w(7, 'third'),
      blue: w(8, 'blue'), th8: w(8, 'third'), rest: w(8, 'leaves'), each: w(8, 'each') - .2,
      equal: w(9, 'equally'), more: w(9, 'more'), stop: w(9, 'stops'), mid: w(9, 'middle'),
      r5: w(10, '5') - .2, four: w(10, '4'), quarter: w(10, 'quarter'),
      big: w(11, '100'), lo: w(11, '1'), hi: w(11, '99'), all: w(11, '99#2'), eq: w(11, 'equally'), ans: w(12, 'answer'), quip: U(13),
    };
    s.add(put(new THREE.Group(), rb(60, .5, 46, .2, '#e9b36c', .02, 3), 4, -.3, 0));
    for (let i = -5; i <= 9; i++) s.add(put(new THREE.Group(), rb(.07, .06, 46, .02, '#d29a55', .004, 2), i * 3.3 + 1.6, .19, 0));
    // a mug, a jam jar and a rolling pin at the edges of the table
    const mug = G(cyl(.8, .72, 1.4, '#4aa3a0', .012, 2), cyl(.66, .66, .06, '#8a4a24', .004, 3)); mug.children[1].position.y = 1.38; mug.position.set(-6.2, .2, -5.6); s.add(mug);
    const jar = G(cyl(.75, .75, 1.3, '#d9574a', .012, 4), cyl(.82, .82, .34, '#fff1d8', .008, 5)); jar.children[1].position.y = 1.28; jar.position.set(6.2, .2, -5.4); s.add(jar);
    const pin = G(cyl(.36, .36, 3.4, '#c98a4e', .008, 6), cyl(.15, .15, 4.6, '#a5663c', .006, 7)); pin.children[1].position.y = -.6; pin.children.forEach(m => m.position.x = 0); pin.rotation.z = PI / 2; pin.position.set(-3.4, .55, 7.4); s.add(pin); const things = [mug, jar, pin];
    // the bag: a soft sack with a turned-down top
    const bag = new THREE.Group(); put(bag, mesh('bag529', () => dent(new THREE.LatheGeometry([[0, 0], [1.35, 0], [1.85, .45], [1.8, 1.1], [1.4, 1.65], [1.62, 1.95], [1.5, 2.02], [1.26, 1.66], [1.2, 1.2]].map(v => new THREE.Vector2(...v)), 44), .035, 5, 2), '#c9a06a', { ds: true }), 0, 0, 0); put(bag, cyl(1.2, 1.2, .1, '#6e4a2a', .004, 2), 0, 1.15, 0); const tie = mesh('tie529', () => new THREE.TorusGeometry(1.44, .09, 10, 48), '#a5432c'); tie.rotation.x = PI / 2; put(bag, tie, 0, 1.63, 0); s.add(bag);
    // the first two balls and the twin
    const red = ball(.55, RED, .012, 1), blu = ball(.55, BLUE, .012, 2), twin = ball(.55, RED, .012, 3); s.add(red, blu, twin);
    // a hundred balls: a heap, most of it red
    const spots = []; for (let k = 0; k < 6; k++) { const R_ = 2.05 - .3 * k; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const x = (i + (j & 1) * .5) * .66 + (k % 2) * .2, z = j * .58 + (k % 2) * .18; if (Math.hypot(x, z) <= R_) spots.push([x, .5 + k * .5, z]); } }
    const rr_ = rng('qq529'), heap = spots.slice(0, 99).map((p, i) => { const m = ball(.36, rr_() < .66 ? RED : BLUE, .012, i % 7); s.add(m); return { m, p }; });
    // the one on top of the heap, very pleased with itself
    const top_ = heap.reduce((a, b) => Math.max(a, b.p[1]), 0) + .2; const boss = new THREE.Group(); put(boss, ball(1.05, RED, .008, 4), 0, 0, 0);
    for (const q of [-1, 1]) { put(boss, ball(.22, '#ffffff', .004, 1), q * .36, .24, .9, 1, .9, .6); put(boss, ball(.11, '#2a1a16', .002, 2), q * .36 + .05, .2, 1.04); put(boss, rb(.52, .2, .2, .08, '#b9352c', .004, 3), q * .36, .34, 1.0); const brow = put(boss, rb(.44, .08, .1, .03, '#5a1410', .002, 4), q * .36, q > 0 ? .68 : .56, .92); brow.rotation.z = q > 0 ? .18 : 0; }
    const lips = put(boss, ball(.3, '#5a1410', .004, 3), .08, -.32, .96, 1, .24, .35); lips.rotation.z = .22; put(boss, cyl(.34, .36, .5, GOLD, .006, 5), -.2, .88, .1).rotation.z = .25; s.add(boss);
    // trays, their balls and the bar of chance behind each
    const tri = new THREE.Group(); s.add(tri); const trays = ROWS.map((row, r) => row.xs.map((x, i) => {
      const reds = i + 1, g = new THREE.Group(); put(g, rb(2.4, .3, 1.5, .14, '#fff1d8', .01, r + i), 0, .2, 0);
      N(row.n, j => { const top = j < 3, cnt = top ? 3 : row.n - 3, idx = top ? j : j - 3; put(g, ball(.3, j < reds ? RED : BLUE, .012, j + 1), (idx - (cnt - 1) / 2) * .68, .75, row.n > 3 ? (top ? -.34 : .34) : 0); });
      const bar = rb(.7, .34, 1, .14, '#8a6ad0', .008, i + 1), lit = rb(.72, .36, 1, .15, GOLD, .008, i + 2); tri.add(g, bar, lit); return { g, bar, lit, x };
    }));
    const many = N(99, i => { const bar = rb(.064, .24, 1, .025, '#7b55c8', .001, i % 5 + 1), lit = rb(.14, .34, 1, .03, GOLD, .001, 1); s.add(bar, lit); return { bar, lit }; });
    const board99 = rb(11.2, .2, 2.5, .1, '#fff1d8', .012, 6); s.add(board99);
    const sign = signIn(s, 'JANE STREET', 'A hundred balls #529', 0, 7, 1, 4.4, '#c98a4e');
    const FACTS = { at: [0, 1, -.3], az: 0, el: 50, h: 17, fov: 22 }, TWO = { at: [0, 0, -3.1], az: 0, el: 68, h: 20, fov: 14 }, THREE_ = { at: [0, 0, -1.6], az: 0, el: 68, h: 24, fov: 14 }, ALL = { at: [0, 0, 1.45], az: 0, el: 68, h: 26.5, fov: 14 }, QUIP = { at: [AT[0] - .65, 2.4, AT[2]], az: -6, el: 20, h: 14.5, fov: 24 };
    orbit(s, [sign.key, [{ t: 1.15 }, FACTS, 1.6], [{ t: U(6) - .8 }, TWO, 1], [{ t: X.r5 - .5 }, THREE_, .9], [{ t: X.big - .7 }, ALL, 1], [{ t: X.quip - .35 }, QUIP, .8]], .1);
    s.sfx.push({ n: 'pop', t: X.take, g: .4 }, { n: 'pop', t: X.twin, g: .5 }, ...N(10, i => ({ n: 'click', t: lerp(X.keep, X.hundred, i / 9), g: .3 })), { n: 'swoop', t: U(6) - .6, g: .3 }, { n: 'pop', t: X.half, g: .4 }, { n: 'ding', t: X.third, g: .35 }, { n: 'pop', t: X.th8, g: .35 }, { n: 'pop', t: X.rest, g: .35 }, { n: 'wrong', t: X.mid, g: .3 }, { n: 'pop', t: X.quarter, g: .35 }, { n: 'slide', t: X.big, g: .35 }, { n: 'ding', t: X.ans, g: .45 }, { n: 'boing', t: X.quip - .3, g: .4 });
    // when each bar stands up, and which is being talked about
    const born = [[X.half - .35, X.half - .15], [X.th8 - .1, X.rest, X.third - .15], [X.quarter - .25, X.quarter - .15, X.quarter - .05, X.quarter + .05]];
    const lit = (r, i, t) => (r === 0 && ((i === 1 && between(t, X.h7, X.third)))) || (r === 1 && ((i === 2 && between(t, X.third - .15, X.blue)) || (i === 0 && between(t, X.th8 - .1, X.rest)) || (i === 1 && between(t, X.rest, X.equal - .3))));
    X.born = born; X.tri = t => { const q = eio((t - X.big + .7) / .9); return [1 - .4 * q, .2 * q]; };
    return t => {
      sign.tick(t);
      things.forEach(m => m.visible = t < U(6) - .9);
      const [tsc, tz] = X.tri(t); tri.scale.setScalar(tsc); tri.position.z = tz;
      // the bag: in the middle, then behind the heap, then off with it
      const back_ = eio((t - X.keep) / .7), away = eio((t - U(6) + .7) / 1.0);
      bag.position.set(AT[0] * away - 2.4 * away, .2, -.3 - 3.0 * back_ + (AT[2] - 2) * away); bag.visible = t > 1.2;
      // red comes out, and goes back with a twin
      const out = eio((t - X.take) / .5), ret = eio((t - X.put) / .6), tw = back(cl((t - X.twin) / .35)), gone = t >= X.keep + .5;
      red.visible = blu.visible = bag.visible && !gone; twin.visible = t >= X.twin && !gone;
      const by = bag.position.y, bz = bag.position.z, u = out * (1 - ret);
      red.position.set(lerp(-.55, -.9, u), by + 1.8 + 1.3 * sin(PI * u * .8), bz + 3.4 * u); blu.position.set(.6, by + 1.8, bz - .1); twin.position.set(lerp(-.9, -.25, eio((t - X.twin - .2) / .4)), by + 1.8 + .7 * (1 - eio((t - X.twin - .2) / .4)), bz + lerp(1.6, .6, eio((t - X.twin - .2) / .4))); twin.scale.setScalar(Math.max(.01, tw));
      heap.forEach(({ m, p }, i) => { const t0 = X.keep + (X.hundred - X.keep) * i / 99, d = cl((t - t0) / .3); m.visible = d > 0; m.position.set(p[0] + AT[0] * away, p[1] + .2 + 4 * (1 - eo(d)), p[2] + .9 * (1 - away) + AT[2] * away); });
      boss.visible = t >= U(6) - .4; const talk = mouth(s, 'r', t); boss.position.set(AT[0], top_ + .75 + .12 * talk + .05 * sin(t * 2.4), AT[2]); boss.rotation.set(-.05, -.12, .03 * sin(t * 1.7)); lips.scale.y = .22 + .45 * talk; boss.visible = t >= X.quip - 1.2;
      trays.forEach((row, r) => row.forEach((c, i) => {
        const R_ = ROWS[r], t0 = [X.r3 + i * .15, [X.r4, X.r4 + .12, X.three - .15][i], X.r5 + i * .12][r], d = back(cl((t - t0) / .35));
        c.g.visible = t >= t0; c.g.position.set(c.x, 0, R_.z); c.g.scale.setScalar(Math.max(.01, d));
        const q = back(cl((t - born[r][i]) / .4)), len = Math.max(.02, LEN(R_.ch) * q), on = lit(r, i, t);
        for (const [m, v] of [[c.bar, !on], [c.lit, on]]) { m.visible = v && t >= born[r][i]; m.scale.z = len; m.position.set(c.x, .36, R_.z - .95 - len / 2); }
      }));
      board99.visible = t >= X.big - .2; board99.position.set(0, .22, Z99 - .75);
      many.forEach((c, i) => { const t0 = lerp(X.lo - .1, X.hi + .2, i / 98), q = eo(cl((t - t0) / .25)), on = i === 49 && t >= X.ans - .1; for (const [m, v] of [[c.bar, !on], [c.lit, on]]) { m.visible = v && q > 0; const len = Math.max(.02, (on ? 2.3 : 1.9) * q); m.scale.z = len; m.position.set(X99(i + 1), .46, Z99 - len / 2); } });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, X = s.my, U = n => s.u[n - 1].s;
    if (t >= X.quip - .35) return;
    const tg = (str, p, c, q, o = {}) => k.tag(str, p, c, { k: q, z: 46, ...o }), fade = (a, b) => cl((t - a) / .25) * (1 - cl((t - b) / .25));
    // ---- the bag and what's done with it
    if (t < U(6) - .7) {
      tg('1 red', [-2.6, 1.6, -.3], 'r', on('2@1', .3), { a: 1 - on({ t: X.take }, .2), z: 52 }); tg('1 blue', [2.6, 1.6, -.3], 'b', on('2@1#2', .3), { a: 1 - on({ t: X.take }, .2), z: 52 });
      tg('take 1 out', [-.9, 4.6, 2.6], 'w', 1, { a: fade(X.take, X.put - .2) }); tg('+1 twin', [2.6, 2.6, 1.2], 'g', on({ t: X.twin }, .3), { a: 1 - on({ t: X.keep }, .2), z: 56 });
      if (between(t, X.keep, X.fifty - .1)) { const n = Math.round(lerp(3, 100, cl((t - X.keep) / (X.hundred - X.keep)))); tg(`${n} balls`, [0, 5.2, -.5], 'g', on({ t: X.keep }, .3), { z: 66 }); }
      if (t >= X.fifty - .1) tg('exactly 50 red?', [0, 5.2, -.5], 'r', on({ t: X.fifty - .1 }, .3), { z: 66 });
      return;
    }
    // ---- the fractions beside the bars. T: where a point of the triangle is once it has moved up to make room
    const [tsc, tz] = X.tri(t), T = ([x, y, z]) => [x * tsc, y * tsc, z * tsc + tz];
    ROWS.forEach((R_, r) => R_.xs.forEach((x, i) => { if (t >= X.born[r][i] + .15) tg(R_.str, T([x + (t < X.big - .3 ? .95 : 1.15), .5, R_.z - (r ? 1.45 : 1.75)]), 'w', cl((t - X.born[r][i] - .15) / .3), { z: t < X.big - .3 ? 46 : 30 }); }));
    const side = (str, p, q) => { if (q > 0 && t < X.big - .7) tg(str, p, 's', q, { z: 36 }); };
    side('3 balls', [-4.45, .5, ROWS[0].z], on({ t: X.r3 }, .3)); if (!between(t, X.blue - .1, X.rest)) side('4 balls', [-4.45, .5, ROWS[1].z - 1.7], on({ t: X.r4 }, .3)); side('5 balls', [-5.45, .5, ROWS[2].z - 1.6], on({ t: X.r5 }, .3));
    // ---- the path to three red: a half, then two thirds
    if (between(t, X.h7, X.blue)) { const q = cl((t - X.two3 + .1) / .4), a = P([2.3, .5, -3.8]), b = P([2.55, .5, -2.45]); if (q > 0) { k.arrow(a[0], a[1], b[0], b[1], 'r', 11, { k: q }); tg('× 2/3', [3.85, .5, -3.6], 'r', q, { z: 48 }); } }
    // the same for blue, then what's left
    if (between(t, X.blue, X.rest)) { const q = cl((t - X.blue) / .4), a = P([-3.2, .5, -3.75]), b = P([-3.7, .5, -2.3]); k.arrow(a[0], a[1], b[0], b[1], 'b', 11, { k: q }); tg('× 2/3', [-4.45, .5, -3.35], 'b', q, { z: 48 }); }
    if (between(t, X.rest, X.equal - .3)) tg('1 − 1/3 − 1/3', [0, .5, -3.3], 'g', cl((t - X.rest) / .3), { z: 40 });
    // the more red there is, the more red you pick, so it never settles in the middle
    if (between(t, X.more, X.stop)) ['1/4', '2/4', '3/4'].forEach((str, i) => tg(`red next: ${str}`, [ROWS[1].xs[i], .5, ROWS[1].z + 1.3], 'r', cl((t - X.more - i * .2) / .3), { z: 38 }));
    if (between(t, X.stop, X.r5 - .3)) tg('so no pile-up in the middle', [0, .5, ROWS[1].z + 1.35], 'g', cl((t - X.stop) / .3), { z: 46 });
    // ---- ninety nine bars
    if (t >= X.lo - .1) { tg('1 red', [X99(1) + .3, .4, Z99 + .5], 'b', cl((t - X.lo) / .3), { z: 42 }); if (t >= X.hi) tg('99 red', [X99(99) - .4, .4, Z99 + .5], 'r', cl((t - X.hi) / .3), { z: 42 }); }
    if (t >= X.all) tg(t >= X.eq ? '99 mixes, all equal' : '99 mixes', [0, .5, Z99 - 2.45], 'g', cl((t - X.all) / .3), { z: 46 });
    if (t >= X.ans - .1) tg('50 red', [0, .5, Z99 + .5], 'g', cl((t - X.ans) / .3), { z: 46 });
  },
});
export default F;
