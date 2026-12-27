// Clay, fifth set: seed trays, rubber gloves, coins, cafe cups. Plasticine shapes moving twelve times a second. Runs on core/lesson.mjs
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
// a clay person from the waist up. The mouth opens with the voice; arm(side, hand x, y, z) adds an arm
const person = ({ skin = '#f0b48c', top = '#4a86c8', hair = '#5a3520', style = 0, sd = 1 }) => {
  const o = new THREE.Group(); put(o, rb(.62, .95, .42, .16, top, .02, sd), 0, .52, 0); put(o, cyl(.1, .11, .2, skin, .006, 2), 0, .98, 0); o.head = put(o, ball(.34, skin, .02, sd + 2), 0, 1.42, 0, 1, .98, .95); put(o, ball(.065, shade(skin, .9), .02, 2), 0, 1.38, .33);
  o.eyes = [-1, 1].map(q => { put(o, ball(.05, '#2a1a16', .01, 1), q * .12, 1.49, .295, 1, 1.25, .7); put(o, ball(.014, '#ffffff', 0, 1), q * .12 + .015, 1.515, .335); put(o, ball(.075, skin, .02, 2), q * .34, 1.42, 0); put(o, ball(.05, '#ee8d80', .01, 1), q * .2, 1.33, .265, 1.1, .7, .4); });
  if (style === 0) put(o, ball(.355, hair, .035, sd + 3), 0, 1.54, -.07, 1.02, .82, .98);
  if (style === 1) { put(o, ball(.355, hair, .03, sd + 4), 0, 1.54, -.08, 1.02, .82, .98); for (const q of [-1, 1]) put(o, ball(.15, hair, .05, 4), q * .39, 1.62, -.08); }
  if (style === 2) { put(o, ball(.35, hair, .03, sd + 5), 0, 1.55, -.07, 1.02, .76, .98); for (let i = 0; i < 4; i++) put(o, ball(.11, hair, .05, i + 1), -.17 + .115 * i, 1.74 - .02 * abs(i - 1.5), .1); }
  if (style === 3) { put(o, ball(.355, hair, .02, sd + 6), 0, 1.54, -.08, 1.04, .84, 1); put(o, ball(.15, hair, .04, 2), 0, 1.89, -.08); }
  o.lips = put(o, ball(.1, '#5a1f1a', .01, 2), 0, 1.255, .29, .8, .2, .4);
  o.arm = (q, hx, hy, hz) => { const a = V3(q * .3, .86, .02), d = V3(hx, hy, hz).sub(a), m = put(o, cyl(.08, .1, 1, top, .008, 4), a.x, a.y, a.z); m.scale.y = d.length(); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); put(o, ball(.1, skin, .02, 4), hx, hy, hz); };
  o.talk = v => { o.lips.scale.y = .2 + .85 * v; o.lips.scale.x = .8 + .2 * v; o.lips.position.y = 1.255 - .03 * v; };
  return o;
};
const F = {};
const q1 = (t, a, d = .25) => cl((t - a) / d);
const jump = (t, a, d = .4) => { const k = (t - a) / d; return k > 0 && k < 1 ? sin(PI * k) : 0; };
// a value that moves through keys [[time, [numbers]], ...], taking d seconds after each time
const glide = (keys, d = .55) => t => { let v = keys[0][1]; for (const [a, b] of keys.slice(1)) { if (t < a) break; const k = eio((t - a) / d); v = v.map((x, i) => lerp(x, b[i], k)); } return v; };
// ------------------------------------------------------------------ 283 · three trays of seeds. The potting bench: a tray per row, brown blocks for planting days, green for growing days, on a ten day board
const TD = [[1, 2], [4, 3], [3, 1]], DX = d => -1.12 + d * .345, RY = r => .9 - r * .9;
const sprout = c => { const o = new THREE.Group(); put(o, cyl(.018, .022, .2, '#3f8f3a', .002, 1), 0, 0, 0); for (const q of [-1, 1]) put(o, ball(.075, c, .02, 2), q * .065, .21, 0, 1.2, .55, .7).rotation.z = q * .5; return o; };
F.QQ283 = lesson({
  skin: skinOf('44,80,46'), n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], step: 12, mood: 'pastel', look: look([.55, .78, .95], [.84, .93, .97]), music: 'folk*.65', cy: [830, 960, 655], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@3', 'trays', '3', 'g'], ['3@plant', 'planting', '1, 4, 3 days', 'b'], ['3@grow', 'growing', '2, 3, 1 days', 'n']],
  work: [['6@8', 'planting: 1+4+3 = {g|8} days'], ['7@free', 'growing overlaps planting'], ['8@slowest', 'slowest grower first: 3, 2, 1'], ['10@8', 'last: planted day 8, then +1']], answer: ['11@9', 'all grown by day 9'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    // garden: fence, grass, and the cream planning board
    put(s, rb(16, .6, 9, .2, '#6fb04a', .03, 3), 0, -2.3, .4);
    for (let i = -8; i <= 8; i++) put(s, rb(.5, 3.6, .14, .07, i % 2 ? '#c99a62' : '#bd8c55', .012, 2 + (i + 8) % 3), i * .56, -.2, -1.5);
    put(s, rb(4.9, 3.45, .16, .12, '#fff0d2', .01, 5), 0, .18, -.34);
    for (const x of [-2.2, 2.2]) put(s, rb(.22, 2.2, .18, .08, '#a5703f', .012, 4), x, -1.6, -.42);
    for (const [x, c] of [[-2.05, '#ff7d6a'], [-1.35, '#ffd23f'], [1.3, '#b98ae0'], [2.1, '#ff9ac0']]) { put(s, cyl(.03, .03, .5, '#3f8f3a', .002, 1), x, -2.0, .1); put(s, ball(.16, c, .05, 3), x, -1.45, .1, 1, 1, .6); put(s, ball(.06, '#fff4e2', .01, 1), x, -1.45, .22); }
    const trays = TD.map((v, i) => { const o = new THREE.Group(), in_ = new THREE.Group(); o.add(in_); in_.rotation.x = .42; put(in_, rb(.86, .3, .56, .07, '#c9773f', .012, i + 2), 0, 0, 0); put(in_, rb(.76, .08, .46, .03, '#5a3320', .016, i + 4), 0, .14, 0);
      o.seeds = N(6, j => put(in_, ball(.035, '#f6e2a0', .02, j + 1), -.23 + .23 * (j % 3), .225, j < 3 ? -.1 : .11)); o.plants = N(6, j => { const p = sprout(['#6fd06a', '#58bf52', '#86d860'][(i + j) % 3]); put(in_, p, -.23 + .23 * (j % 3), .2, j < 3 ? -.1 : .11); return p; }); s.add(o); return o; });
    const cube = c => { const m = rb(.305, .52, .2, .07, c, .008, 3); s.add(m); return m; };
    const PL = TD.map(([p]) => N(p, () => cube('#b9713c'))), GR = TD.map(([, g]) => N(g, () => cube('#4fb65a')));
    const scoop = new THREE.Group(); put(scoop, cyl(.15, .07, .2, '#d9dee8', .006, 2), 0, 0, 0); put(scoop, cyl(.035, .035, .34, '#e0453a', .003, 1), .1, .14, 0).rotation.z = -.9; s.add(scoop);
    // the neighbour, leaning on the fence
    const nb = person({ skin: '#eeb08a', top: '#3f6fb0', hair: '#d8d4da', style: 9, sd: 4 }); put(nb, cyl(.3, .36, .2, '#d9a54a', .01, 2), 0, 1.66, -.02); put(nb, cyl(.55, .55, .05, '#d9a54a', .01, 3), 0, 1.66, -.02); for (const q of [-1, 1]) put(nb, ball(.085, '#eceaf2', .05, 3), q * .09, 1.315, .31, 1.3, .55, .6).rotation.z = q * -.28;
    for (let i = -3; i <= 3; i++) put(nb, rb(.2, .55, .08, .05, i % 2 ? '#c99a62' : '#bd8c55', .01, 3 + i), i * .25, .55, .55); put(nb, rb(1.8, .14, .1, .05, '#a5703f', .008, 2), 0, .66, .62); nb.arm(-1, -.45, .9, .62); nb.arm(1, .45, .9, .62); s.add(nb);
    const come = guest(s, null, { obj: nb, unit: .68, up: 1.42, x: 520, y: 600, h: 280, roll: .03, early: .15, sfx: 'boing' });
    const sg = signIn(s, 'KPMG', 'Three trays of seeds #283', 0, 3.7, .5, 2.3, '#3f8f3a');
    const T = s.T = { three: w(2, '3'), plant: w(2, 'plant'), one: w(2, 'time'), P: [w(3, '1'), w(3, '4'), w(3, '3')], G: [w(3, '2'), w(3, '3#2'), w(3, '1#2')], eight: w(6, '8'), order: w(6, 'order'), free: w(7, 'free'), next: w(7, 'next'), slow: w(8, 'slowest'), this_: w(8, 'this'), three3: w(8, '3'), two: w(9, '2'), last: w(9, 'last'), d8: w(10, '8'), more: w(10, '1'), nine: w(11, '9'), all: s.u[10].s };
    // where each bar begins (days), and which row each tray is in
    const sw = T.eight - .9, st = [glide([[0, [0]], [s.u[5].s, [0]], [T.order - .15, [7]], [T.slow - .2, [0]]]), glide([[0, [0]], [s.u[5].s, [4]], [T.order - .15, [0]], [T.slow - .2, [0]], [s.u[7].s, [0]]]), glide([[0, [0]], [s.u[5].s, [1]], [T.order - .15, [4]], [T.two, [5]]])];
    const st0 = [t => t > T.two - .3 ? [4] : st[0](t), st[1], t => t > T.last - .3 ? [5] : st[2](t)];
    s.st = st0; s.row = [glide([[0, [0]], [T.slow, [1]]]), glide([[0, [1]], [T.slow, [0]]]), () => [2]];
    s.pOn = [i => 0, 0, 0];
    s.plantK = (i, t) => t < s.u[5].s ? q1(t, T.P[i]) : t < s.u[7].s - .1 ? 1 : i === 1 ? 1 : q1(t, i === 0 ? T.two - .2 : T.last - .2);
    s.growK = (i, t) => t < s.u[5].s ? q1(t, T.G[i]) : t < s.u[5].s + .4 ? 1 - q1(t, s.u[5].s) : t < T.free - .3 ? 0 : t < T.slow - .3 ? q1(t, T.free + i * .2) : t < s.u[7].s - .1 ? (i === 1 ? 1 : 1 - q1(t, T.slow - .3)) : i === 1 ? 1 : q1(t, i === 0 ? T.two + .45 : T.more - .1);
    const done = [T.two + .9, T.two + 1.1, T.more + .25];
    s.sfx.push(...T.P.map(t => ({ n: 'pop', t, g: .35 })), ...T.G.map(t => ({ n: 'pop', t, g: .35 })), { n: 'swish', t: s.u[5].s, g: .35 }, { n: 'swish', t: T.order - .15, g: .4 }, { n: 'slideup', t: T.free, g: .3 }, { n: 'swoop', t: T.slow, g: .4 }, { n: 'click', t: T.two, g: .5 }, { n: 'click', t: T.last, g: .5 }, { n: 'pop', t: T.more, g: .6 }, { n: 'coin', t: T.nine, g: .4 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .05, 0], az: 0, el: 9, h: 8.7, fov: 26 }, 1.6]]);
    return t => { sg.tick(t);
      trays.forEach((o, i) => { const r = s.row[i](t)[0]; o.position.set(-1.83, RY(r) - .22 + .22 * jump(t, T.three + i * .16) + (i === 1 ? .2 * jump(t, T.this_, .5) + .14 * jump(t, T.three3, .4) : 0), .05 + (i === 1 ? .35 * jump(t, T.slow) : 0));
        const demo = q1(t, T.plant + i * .5) * (1 - q1(t, s.u[2].s, .3)), grown = t > T.all - .1 ? 1 : t > s.u[7].s ? q1(t, done[i]) : 0, peek = jump(t, T.G[i] + .1, 1.3);
        o.seeds.forEach(m => m.visible = demo > .5); o.plants.forEach((p, j) => { const k = Math.max(grown, peek); p.visible = k > .02; p.scale.setScalar(Math.max(.01, back(cl(k * 1.3 - j * .05)) * 1.15)); }); });
      const sc = (t - T.plant + .15) / .5, i = Math.floor(sc); scoop.visible = sc >= 0 && sc < 3 && t < s.u[2].s; if (scoop.visible) { const f = eio(cl((sc - i) * 3)); scoop.position.set(-1.78, RY(i === 0 ? 0 : i - 1 + f) + .32, .5); scoop.rotation.z = .6 * jump(sc - i, .3, .6); }
      TD.forEach(([p, g], i) => { const y = RY(s.row[i](t)[0]), a = s.st[i](t)[0], pk = s.plantK(i, t), gk = s.growK(i, t);
        PL[i].forEach((m, j) => { const k = cl(pk * (p + 1) - j); m.visible = k > 0; m.position.set(DX(a + j), y + .16 * jump(t, T.eight + (a + j) * .05), 0); m.scale.setScalar(Math.max(.01, back(k))); });
        GR[i].forEach((m, j) => { const k = cl(gk * (g + 1) - j); m.visible = k > 0; m.position.set(DX(a + p + j), y + .14 * jump(t, T.next + j * .08), 0); m.scale.setScalar(Math.max(.01, back(k))); }); });
      const here = come(t); if (here) nb.talk(mouth(s, 's', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    // the days
    if (t > T.P[0] - .3) N(10, d => d).forEach(d => { const v = P([DX(d), 1.5, 0]), hot = (t > T.nine && d === 8) || (t > T.eight && t < s.u[6].s && d === 7) || (t > T.d8 && t < s.u[10].s && d === 7); k.disc(String(d + 1), v[0], v[1], hot ? 40 : 29, hot ? (d === 8 ? 'n' : 'g') : '#e8d2a8', { k: q1(t, T.P[0] - .3 + d * .03), tc: hot ? '#ffffff' : '#54291d' }); });
    if (t > T.P[0] - .3 && t < s.u[5].s) k.tag('day', [DX(0), 1.8, 0], 's', { z: 44 });
    TD.forEach(([p, g], i) => { const y = RY(s.row[i](t)[0]), a = s.st[i](t)[0];
      if (s.plantK(i, t) > .9) { const v = P([DX(a + (p - 1) / 2), y + .26, .15]); k.disc(String(p), v[0], v[1], 31, '#fff4e2', { tc: '#7a3d14' }); }
      if (s.growK(i, t) > .9) { const v = P([DX(a + p + (g - 1) / 2), y + .26, .15]); k.disc(String(g), v[0], v[1], 31, '#fff4e2', { tc: '#146b33' }); } });
    if (t > s.u[5].s) TD.forEach(([p, g], i) => { const v = P([-1.83, RY(s.row[i](t)[0]) - .27, .5]); k.disc(String(g), v[0] + 62, v[1], 27, 'n', { k: q1(t, s.u[5].s + i * .1), tc: '#ffffff' }); });
    if (t > T.P[0] && t < s.u[5].s) { k.tag('brown: plant', [-.45, -1.3, .2], 'g', { z: 46, k: q1(t, T.P[0]) }); if (t > T.G[0]) k.tag('green: grow', [1.2, -1.3, .2], 'n', { z: 46, k: q1(t, T.G[0]) }); }
    const low = (str, c, a) => k.tag(str, [.45, -1.3, .2], c, { z: 52, k: q1(t, a) });
    if (t > T.one - .4 && t < s.u[2].s) low('one tray at a time', 'w', T.one - .4);
    if (t > T.eight && t < s.u[6].s) { low(t < T.order ? 'planting: 8 days' : 'any order: still 8', 'g', T.eight); k.line([DX(7.5), 1.3, .15], [DX(7.5), -1.2, .15], 'g', 8, { dash: [20, 14] }); }
    if (t > T.free && t < T.slow - .2) { low(t < T.next ? 'growing is free' : 'grows while you plant', 'n', T.free); if (t > T.next) { const a = P([DX(3.6), RY(1) - .0, .2]), b = P([DX(3.6), RY(0) - .0, .2]); k.arrow(a[0], a[1] - 20, b[0], b[1] + 62, 'n', 12, { k: q1(t, T.next) }); } }
    if (t > T.this_ && t < s.u[8].s) k.tag('this one first', [DX(8.1), RY(0), .2], 'r', { z: 48, k: q1(t, T.this_) });
    if (t > T.two && t < s.u[9].s) low(t < T.last ? 'then the 2' : 'quickest last', 'b', t < T.last ? T.two : T.last);
    if (t > T.d8 && t < s.u[10].s) low(t < T.more ? 'planted on day 8' : '+1 day to grow', 'g', T.d8);
    if (t > T.nine) { k.line([DX(8.5), 1.3, .15], [DX(8.5), -1.2, .15], 'n', 9, { k: q1(t, T.nine, .4) }); low('all grown: day 9', 'n', T.nine); }
  },
});
// ------------------------------------------------------------------ 360 · two gloves, three patients. The clinic: three patients, one big gloved hand, and a slice through the layers so every side can be seen
const GC = [['#3f86d8', '#ffd23f'], ['#3fa567', '#f284b6']], GERM = ['#e2453a', '#8a4fd0', '#f08a1c'], PX = [-1.5, 0, 1.5];
const handShape = (o, c, cuff = .34) => { put(o, rb(.78, .74, .34, .16, c, .014, 3), 0, -.09, 0); [[-.29, .42], [-.097, .52], [.097, .5], [.29, .36]].forEach(([x, h], i) => { put(o, cyl(.095, .1, h, c, .006, i + 1), x, .24, 0); put(o, ball(.096, c, .012, i + 2), x, .24 + h, 0); }); const th = new THREE.Group(); put(th, cyl(.11, .12, .42, c, .006, 2), 0, 0, 0); put(th, ball(.112, c, .012, 3), 0, .42, 0); put(o, th, .3, -.24, 0).rotation.z = -.85; if (cuff) put(o, rb(.66, cuff, .32, .08, c, .008, 5), 0, -.42 - cuff / 2, 0); return o; };
const germs = (o, c, z, n = 7, sd = 1) => { const g = new THREE.Group(), r = rng('germ' + sd); for (let i = 0; i < n; i++) put(g, ball(.055 + .02 * r(), c, .06, i % 3 + 1), -.27 + .54 * r(), -.32 + .9 * r() * (i % 2 ? 1 : .6), z, 1, 1, .5); o.add(g); return g; };
F.QQ360 = lesson({
  skin: skinOf('30,72,96'), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], step: 12, mood: 'pastel', look: look([.5, .8, .82], [.8, .93, .92]), music: 'quirky*.65', cy: [830, 965, 655], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@3', 'patients', '3', 'r'], ['2@2', 'gloves', '2', 'b'], ['2@hand', 'she needs', '1 hand', 'g']],
  work: [['6@4', '2 gloves = 4 sides, 4 people'], ['7@Put', 'both on: outside, patient {r|1}'], ['8@off', 'top off: clean one, patient {p|2}'], ['9@inside', 'first glove inside out: {g|3}']], answer: ['11@inside', 'turn it inside out'],
  set(s) {
    const w = (n, q) => s.wt(n, q), skin = '#e9a47e';
    put(s, rb(16, 14, .3, .1, '#8fd0cc', .02, 2), 0, 3, -2.2); put(s, rb(16, .16, .12, .05, '#fff4e2', .008, 1), 0, .7, -2.0); put(s, rb(16, .7, 7, .15, '#e7c9a0', .025, 3), 0, -2.35, .2);
    for (const x of [-2.15, 2.15]) { put(s, rb(.6, .6, .14, .06, '#fff4e2', .008, 2), x, 2.75, -1.95); put(s, rb(.36, .1, .1, .04, '#e2453a', .004, 1), x, 3.0, -1.86); put(s, rb(.1, .36, .1, .04, '#e2453a', .004, 1), x, 2.87, -1.86); }
    // patients on their stools, each with a thermometer or a plaster
    const pats = [['#f0b48c', GERM[0], '#5a3520', 0], ['#a8683f', GERM[1], '#2a1a16', 1], ['#f6c6a0', GERM[2], '#a8462a', 2]].map(([sk, top, hair, style], i) => { const o = person({ skin: sk, top, hair, style, sd: i + 2 }); o.scale.setScalar(.56); o.position.set(PX[i], .72, -.3); s.add(o); if (i !== 1) { const th = put(o, cyl(.028, .028, .4, '#ffffff', 0, 1), .06, 1.23, .34); th.rotation.z = -1.25; put(o, ball(.05, '#e2453a', 0, 1), .44, 1.36, .34); } if (i > 0) { put(o, rb(.2, .08, .04, .03, '#e8c08a', .002, 1), -.13, 1.66, .3).rotation.z = .5; put(o, rb(.08, .08, .045, .02, '#fff4e2', .001, 1), -.13, 1.66, .3).rotation.z = .5; } put(s, rb(.8, .14, .5, .06, '#b9713c', .01, 3), PX[i], .63, -.35); return o; });
    const hand = new THREE.Group(); handShape(hand, skin, .42); put(hand, rb(.72, .5, .36, .14, '#fff4e2', .012, 6), 0, -1.0, 0); s.add(hand);
    const gloves = GC.map(([out, inn], i) => { const o = new THREE.Group(); const a = handShape(new THREE.Group(), out, i ? .42 : .26), b = handShape(new THREE.Group(), inn, i ? .42 : .26); o.add(a, b); o.a = a; o.b = b; o.g = i ? [germs(o, GERM[1], .2, 8, 5)] : [germs(o, GERM[0], .2, 8, 3), germs(o, GERM[2], .2, 7, 9)]; s.add(o); return o; });
    // the slice through the layers: hand, then glove layers going outwards
    const skinBar = rb(.34, 1.2, .22, .08, skin, .008, 2); s.add(skinBar);
    const bars = GC.map(cs => cs.map((c, j) => { const o = new THREE.Group(); put(o, rb(.21, 1.2, .22, .06, c, .006, j + 2), 0, .6, 0); o.d = N(5, q => put(o, ball(.058, '#ffffff', .05, q % 3 + 1), (q % 2 ? .03 : -.03), .16 + q * .22, .13)); s.add(o); return o; }));
    const paint = (bar, c) => bar.d.forEach(m => m.material = mat(c, { smooth: true }));
    paint(bars[0][0], GERM[0]); paint(bars[1][0], GERM[1]);
    const third = pats[2];
    // the third patient, up close
    const me = person({ skin: '#f6c6a0', top: GERM[2], hair: '#a8462a', style: 2, sd: 4 }); { const th = put(me, cyl(.025, .025, .42, '#ffffff', 0, 1), .05, 1.23, .35); th.rotation.z = -1.2; put(me, ball(.048, '#e2453a', 0, 1), .45, 1.38, .35); put(me, rb(.22, .09, .05, .03, '#e8c08a', .002, 1), -.13, 1.66, .3).rotation.z = .5; put(me, rb(.09, .09, .055, .02, '#fff4e2', .001, 1), -.13, 1.66, .3).rotation.z = .5; } for (const q of [-1, 1]) put(me, rb(.15, .035, .04, .015, '#6a3020', .001, 1), q * .12, 1.62, .31).rotation.z = q * .35; me.arm(-1, -.45, .75, .35); me.arm(1, .45, .75, .35); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 610, h: 300, roll: .06, sfx: 'boing' });
    const sg = signIn(s, 'BNP PARIBAS', 'Two gloves, three patients #360', 0, 4.2, .5, 2.4, '#1f8a50');
    const T = s.T = { three: w(2, '3'), after: w(2, 'another'), two: w(2, '2'), one: w(2, 'hand'), no: w(3, 'touch'), some: w(3, 'somebody'), doc: w(3, 'doctor'), sides: w(6, '4'), four: w(6, '4#2'), each: w(6, 'everybody'), both: w(7, 'Put'), top: w(7, 'top'), t1: w(7, 'outside'), off: w(8, 'off'), clean: w(8, 'clean'), t2: w(8, 'use'), turn: w(9, 'turn'), back: w(9, 'back'), dirty: w(10, 'dirty'), face: w(10, 'clean'), t3: w(10, 'third'), ans: w(11, 'inside') };
    // where things are: [x, y, scale]
    const H = [-1.25, -.46, .92], at = i => [PX[i], .42, .62], A = [-1.55, -.5, .86], B = [1.55, -.5, .86], STASH = [.02, -.45, .78];
    const touch = (keys, t0, i) => keys.push([t0 - .25, at(i)], [t0 + .75, H]);
    const hk = [[0, [0, -.46, .86]], [s.u[5].s, [0, -.46, .86]], [T.both - .3, H]]; touch(hk, T.t1 + .15, 0); touch(hk, T.t2 + .15, 1); touch(hk, T.t3 - .1, 2); const hp = glide(hk, .45);
    const on = [t => (t >= T.top && t < T.off) || t >= T.back, t => t >= T.both + .45];
    const g0 = glide([[0, A], [T.top - .15, H], [T.off, STASH], [T.back, H]], .5), g1 = glide([[0, B], [T.both, H]], .5);
    s.hp = hp; s.on = on;
    // germs: when each side picks them up
    const G0 = T.t1 + .3, G1 = T.t2 + .3, G2 = T.t3 + .05; s.G = [G0, G1, G2];
    const flipAt = T.turn + .15;
    s.sfx.push({ n: 'pop', t: T.three, g: .4 }, { n: 'pop', t: T.two, g: .4 }, { n: 'wrong', t: T.some, g: .25 }, { n: 'swish', t: T.sides - .3, g: .35 }, { n: 'swish', t: T.both, g: .4 }, { n: 'swish', t: T.top - .15, g: .4 }, { n: 'pop', t: G0, g: .5 }, { n: 'swoop', t: T.off, g: .4 }, { n: 'pop', t: G1, g: .5 }, { n: 'swish', t: flipAt, g: .5 }, { n: 'click', t: T.back + .45, g: .6 }, { n: 'pop', t: G2, g: .5 }, { n: 'coin', t: T.ans, g: .4 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .1, 0], az: 0, el: 6, h: 8.7, fov: 26 }, 1.6]]);
    // half a turn that swaps the colour in the middle: 0 outside showing, 1 inside showing
    const turnAt = (t, a) => { const k = cl((t - a) / .5); return [k > .5, Math.max(.06, abs(cos(PI * k)))]; };
    return t => { sg.tick(t);
      pats.forEach((o, i) => { o.position.y = .72 + .2 * jump(t, T.three + i * .18) + .2 * jump(t, T.after + i * .3) + .18 * jump(t, s.G[i]) + .16 * jump(t, T.each + i * .2); o.talk(0); });
      const [hx, hy, hs] = hp(t); hand.position.set(hx, hy + .22 * jump(t, T.one, .5), 0); hand.scale.setScalar(hs);
      gloves.forEach((o, i) => { let [x, y, sc] = (i ? g1 : g0)(t); const stuck = on[i](t) && Math.hypot(x - H[0], y - H[1]) < .25 || (t > T.back + .5 && i === 0) || (i === 1 && t > T.both + .5); if (stuck) { x = hx; y = hy; sc = hs * (i ? 1.09 : 1.24); } else sc *= i ? 1.09 : 1.12;
        let showIn = false, sx = 1;
        if (t < s.u[6].s) { const [a, b] = turnAt(t, T.sides - .35 + i * .12), [c, d] = turnAt(t, T.both - .45); if (t > T.sides - .5 && t < T.both - .45) { showIn = a; sx = b; } else if (t >= T.both - .45) { showIn = !c; sx = d; } y += t < T.both ? .16 * jump(t, T.two + i * .15) : 0; }
        else if (i === 0 && t > flipAt) { const [a, b] = turnAt(t, flipAt); showIn = a; sx = b; }
        o.position.set(x, y, (on[i](t) ? 0 : .25)); o.scale.set(sc * sx, sc, sc); o.a.visible = !showIn; o.b.visible = showIn;
        if (i === 0) { o.g[0].visible = t > G0 && !showIn; o.g[1].visible = t > G2; } else o.g[0].visible = t > G1 && !showIn && t < T.back + .3; });
      // the slice
      const see = t > T.both - .2; skinBar.visible = see; skinBar.position.set(.72, -.4, 0);
      const inK = [t < T.back ? q1(t, T.top) * (1 - q1(t, T.off)) : q1(t, T.back + .2), q1(t, T.both + .2)];
      bars.forEach((pair, i) => pair.forEach((o, j) => { const flipped = i === 0 && t >= T.back, slot = (i ? 0 : 2) + (flipped ? 1 - j : j); o.visible = see && inK[i] > 0; o.position.set(1.03 + slot * .235 + (1 - eo(inK[i])) * .6, -1.0, 0); o.d.forEach(m => m.visible = j === 0 ? false : t > (i ? G1 : G0)); }));
      paint(bars[0][1], t > G0 ? GERM[0] : '#ffffff'); paint(bars[1][1], GERM[1]);
      bars[0][1].d.forEach((m, q) => { m.visible = t > G0; });
      bars[0][0].d.forEach(m => { m.visible = t > G2; }); paint(bars[0][0], GERM[2]);
      const here = come(t); if (here) { me.talk(mouth(s, 'p', t)); third.visible = false; } else third.visible = true; };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    const head = (str, c, a, z = 52) => k.tag(str, [0, -1.32, .5], c, { z, k: q1(t, a) });
    PX.forEach((x, i) => { const v = P([x + .3, .95, .1]); if (t > T.three + i * .18 && t < T.sides - .1) k.disc(String(i + 1), v[0] + 16, v[1], 30, '#fff4e2', { k: q1(t, T.three + i * .18), tc: '#54291d' }); });
    if (t > T.two && t < T.no - .2) head(t < T.one ? '2 gloves' : 'one hand is enough', 'b', t < T.one ? T.two : T.one);
    // the rule: germs never travel
    if (t > T.no && t < s.M.q) { const a = P([PX[0] + .4, 1.55, .2]), b = P([PX[1] - .4, 1.55, .2]); k.arrow(a[0], a[1] - 60, b[0], b[1] - 60, 'r', 12, { k: q1(t, T.some - .2, .4) }); k.cross((a[0] + b[0]) / 2, a[1] - 60, 34, 'r', q1(t, T.some)); head(t < T.doc ? 'never pass germs on' : 'not to the doctor either', 'r', T.no); if (t > T.doc) { const h = P([0, -.46, .5]); k.cross(h[0], h[1], 60, 'r', q1(t, T.doc)); } }
    // four sides, four people
    if (t > T.sides - .1 && t < s.u[6].s - .1) { [['1', -1.95], ['2', -1.2], ['3', 1.2], ['4', 1.95]].forEach(([n, x], i) => { const v = P([x, -1.22, .4]); k.disc(n, v[0], v[1], 38, 'b', { k: q1(t, T.sides + i * .12), tc: '#ffffff' }); }); if (t > T.four) { [...PX.map(x => [x, .95]), [0, .2]].forEach(([x, y], i) => { const v = P([x, y, .4]); k.disc(String(i + 1), v[0], v[1], 38, 'b', { k: q1(t, T.four + i * .14), tc: '#ffffff' }); }); k.tag('doctor', [0, -.05, .5], 'b', { z: 48, k: q1(t, T.four + .4) }); } if (t > T.each) k.tag('one side each', [0, -1.3, .5], 'n', { z: 50, k: q1(t, T.each) }); }
    if (t > T.both + .3) { if (t < s.G[0]) k.tag('hand + layers', [1.35, .45, .2], 's', { z: 44 }); }
    const note = (str, c, a) => k.tag(str, [1.36, .45, .5], c, { z: 46, k: q1(t, a) });
    if (t > s.G[0] && t < s.u[7].s) note('outside: patient 1', 'r', s.G[0]);
    if (t > T.clean && t < s.u[8].s) note(t < s.G[1] ? 'still clean' : 'patient 2 done', t < s.G[1] ? 'n' : 'p', T.clean);
    if (t > T.turn && t < s.u[9].s) note(t < T.back ? 'inside out' : 'back on top', 'g', T.turn);
    if (t > T.dirty && t < s.u[10].s) note(t < T.face ? 'dirty side in' : t < s.G[2] ? 'clean side out' : 'patient 3 done', t < T.face ? 'r' : 'n', T.dirty);
    PX.forEach((x, i) => { if (t > s.G[i] + .5) { const v = P([x + .34, 1.0, .3]); k.tick(v[0], v[1], 30, 'n', q1(t, s.G[i] + .5)); } });
  },
});
// ------------------------------------------------------------------ 398 · every price up to 99p. The sweet shop till: clay coins, a price ticket that runs, nine lamps for the pennies and nine for the tens
const coin = v => { const o = new THREE.Group(), copper = v < 5, c = copper ? '#d9813f' : '#cfd6e4', r = v === 1 ? .34 : v === 2 ? .39 : v === 5 ? .31 : v === 10 ? .37 : v === 20 ? .35 : .41; const body = mesh(`coin${v}`, () => dent(new THREE.CylinderGeometry(r, r, .14, v === 20 || v === 50 ? 7 : 40, 1).rotateX(PI / 2), .006, 9, v), c); o.add(body); o.add(texq(r * 1.66, r * 1.66, (g, W, H) => { g.fillStyle = copper ? '#f0a566' : '#eef2fa'; g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 4, 0, TAU); g.fill(); block(g, v + 'p', W * .08, H * .24, W * .84, H * .56, { font: 'Lilita', c: copper ? '#5a2a0c' : '#2a3148' }); }, 0, 0, .085, 0, { cut: true, res: 500 })); return o; };
const MAKE = { 1: [0], 2: [2], 3: [0, 2], 4: [0, 1, 2], 5: [3], 6: [3, 0], 7: [3, 2], 8: [3, 2, 0], 9: [3, 2, 1, 0] }, CX = i => -1.32 + i * .88, LX = i => (i - 4) * .45;
F.QQ398 = lesson({
  skin: skinOf('70,34,84'), n: 13, ask: 4, feats: ['Mental maths', 'Brainteasers', 'Interview questions'], step: 12, mood: 'pastel', look: look([.8, .66, .9], [.93, .85, .95]), music: 'lofi*.75', cy: [835, 965, 655], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@1p', 'any price', '1p to 99p', 'g'], ['2@exactly', 'pay', 'exactly', 'b'], ['3@coins', 'coins', '1 2 5 10 20 50', 'r']],
  work: [['6@Two', '1p to 4p: {g|1p 1p 2p}'], ['7@5', 'add a 5p: up to 9p'], ['8@tens', 'tens: {b|10p 10p 20p 50p}'], ['10@4', '4 coins + 4 coins']], answer: ['11@8', '8 coins'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, 14, .3, .1, '#b592d8', .02, 2), 0, 3, -2.2); for (let i = -5; i <= 5; i++) put(s, rb(.45, 14, .1, .05, '#c4a6e2', .008, 2 + (i + 5) % 3), i * .95, 3, -2.02);
    put(s, rb(4.65, 3.1, .2, .14, '#8a4f8f', .012, 5), 0, -.22, -.42); put(s, rb(4.4, 2.86, .12, .1, '#a9669f', .008, 3), 0, -.22, -.3);
    put(s, rb(16, .6, 6, .15, '#b9713c', .02, 3), 0, -2.55, .2);
    // the price ticket
    const tag = new THREE.Group(); put(tag, rb(1.5, .64, .14, .1, '#fff4e2', .008, 2), 0, -.32, 0); put(tag, ball(.07, '#d13a28', .02, 1), -.62, 0, .1); tag.position.set(0, 1.48, .05); s.add(tag);
    // a purse
    const purse = new THREE.Group(); put(purse, ball(.6, '#d9485c', .03, 4), 0, 0, 0, 1.15, .8, .6); put(purse, rb(1.0, .14, .24, .06, '#ffd23f', .006, 2), 0, .38, 0); for (const q of [-1, 1]) put(purse, ball(.1, '#ffd23f', .01, 1), q * .08, .57, 0); s.add(purse);
    const V = [1, 1, 2, 5, 10, 10, 20, 50], coins = V.map(v => { const o = coin(v); s.add(o); return o; });
    const lamps = [0, 1].map(row => N(9, i => { const off = rb(.4, .4, .16, .1, '#e8d2ea', .006, i + 1), on = rb(.4, .4, .18, .1, row ? '#3f86d8' : '#f09a2c', .006, i + 1); s.add(off, on); return { off, on }; }));
    // the shopkeeper with the card reader
    const sk = person({ skin: '#c98a5e', top: '#f4efe6', hair: '#2a1a16', style: 3, sd: 3 }); put(sk, rb(.5, .62, .06, .05, '#3fa567', .008, 2), 0, .38, .22); sk.arm(-1, -.42, .72, .32); sk.arm(1, .34, .98, .46); { const r = new THREE.Group(); put(r, rb(.34, .52, .12, .06, '#2a2f45', .004, 1), 0, -.26, 0); put(r, rb(.26, .16, .03, .02, '#7fe0a8', 0, 1), 0, .04, .07); for (let i = 0; i < 9; i++) put(r, ball(.025, '#fff4e2', 0, 1), -.08 + .08 * (i % 3), -.06 - .065 * Math.floor(i / 3), .07); put(sk, r, .34, 1.08, .56).rotation.z = -.12; sk.rd = r; } s.add(sk);
    const come = guest(s, null, { obj: sk, unit: .68, up: 1.42, x: 500, y: 610, h: 290, roll: -.03, sfx: 'boing' });
    const sg = signIn(s, 'CITI', 'Every price up to 99p #398', 0, 4.2, .5, 2.3, '#2766c9');
    const T = s.T = { from: w(2, '1p'), to: w(2, '99p'), K: ['1s', '2s', '5s', '10s', '20s', '50s'].map(q => w(3, q)), small: w(6, 'small'), one: w(6, '1'), four: w(6, '4'), ones: w(6, '1s'), two: w(6, '2'), five: w(7, '5'), nine: w(7, '9'), same: w(8, 'same'), tens: w(8, 'tens'), tt: w(8, '10s'), tw: w(8, '20'), fi: w(8, '50'), any: w(9, 'Any'), st: w(9, 'tens'), sp: w(9, 'pennies'), all: w(9, 'covered'), c4: w(10, '4'), c4b: w(10, '4#2'), ans: w(11, '8') };
    // when each lamp lights
    const L = s.L = [N(9, i => i < 4 ? lerp(T.two + .15, s.u[5].e, i / 3) : lerp(T.five + .35, T.nine + .15, (i - 4) / 4)), N(9, i => lerp(T.tt + .2, s.u[7].e + .1, i / 8))];
    const price = s.price = t => t < s.u[5].s - .2 ? Math.round(1 + 98 * cl((t - T.from) / Math.max(.6, T.to - T.from))) : t < s.u[8].s ? null : t < T.all - .2 ? 73 : t < s.u[9].s ? 99 : null;
    // [x, y, scale]
    const KIND = [0, 2, 3, 4, 6, 7], facts = i => [(i % 3 - 1) * 1.15, i < 3 ? .55 : -.5, 1.18];
    const pos = V.map((v, i) => { const kind = KIND.indexOf(i), tens = i > 3, work = [CX(i % 4), tens ? -.56 : .7, .92];
      if (kind >= 0) return glide([[0, facts(kind)], [tens ? s.u[5].s + .1 : s.u[5].s + .25, work]], .6);
      return glide([[0, [CX(i % 4), tens ? -.56 : .7, .01]], [tens ? T.tt - .1 : T.ones - .1, work]], .35); });
    s.hot = t => { // coins in use right now
      let set = []; if (t > s.u[8].s && t < T.all - .2) set = [...(t > T.st ? [6, 7] : []), ...(t > T.sp ? [0, 2] : [])]; else if (t >= T.all - .2 && t < s.u[9].s) set = [0, 1, 2, 3, 4, 5, 6, 7]; else [0, 1].forEach(row => { let n = 0; L[row].forEach((a, i) => { if (t >= a && t < a + .45) n = i + 1; }); if (n) set.push(...MAKE[n].map(j => j + row * 4)); }); return set; };
    s.sfx.push(...T.K.map(t => ({ n: 'coin', t, g: .3 })), ...L[0].map(t => ({ n: 'tick', t, g: .4 })), ...L[1].map(t => ({ n: 'tick', t, g: .3 })), { n: 'swish', t: s.u[5].s, g: .35 }, { n: 'ding', t: T.sp, g: .4 }, { n: 'coin', t: T.ans, g: .6 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .05, 0], az: 0, el: 6, h: 8.6, fov: 26 }, 1.6]]);
    return t => { sg.tick(t);
      const pk = q1(t, s.u[5].s - .3, .7); purse.position.set(0, -1.6 - 1.6 * pk, .35); purse.visible = pk < 1; purse.rotation.z = .08 * jump(t, T.K[0] - .2, .6);
      const hot = s.hot(t); coins.forEach((o, i) => { const [x, y, sc] = pos[i](t), kind = KIND.indexOf(i); const up = hot.includes(i) ? 1 : 0; let pop = 0; if (kind >= 0) pop = jump(t, T.K[kind], .45); o.position.set(x, y + .2 * pop + .1 * up * abs(sin(t * 7)), .05 + .3 * up + .4 * pop); o.scale.setScalar(Math.max(.01, sc * (1 + .14 * up + .12 * pop))); o.visible = sc > .05 && (kind >= 0 || t > s.u[5].s); o.rotation.y = .12 * sin(t * 1.4 + i); });
      lamps.forEach((row, r) => row.forEach((o, i) => { const see = t > s.u[5].s + .4; const lit = t >= L[r][i]; const pr = price(t), sel = pr && t > (r ? T.st : T.sp) && t > s.u[8].s && (r ? Math.floor(pr / 10) : pr % 10) === i + 1; const y = (r ? -1.22 : .06) + .14 * jump(t, L[r][i], .35) + (sel ? .06 * abs(sin(t * 6)) : 0); [o.off, o.on].forEach(m => { m.position.set(LX(i), y, .0); m.scale.setScalar(sel ? 1.2 : 1); }); o.on.visible = see && lit; o.off.visible = see && !lit; }));
      tag.scale.setScalar(t > s.u[5].s - .2 && t < s.u[8].s ? .01 : t > s.u[9].s ? .01 : 1 + .08 * jump(t, T.to, .4));
      const here = come(t); if (here) { sk.talk(mouth(s, 's', t)); sk.rd.position.y = 1.08 + .05 * abs(sin(t * 5)); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    const pr = s.price(t); if (pr && t > 2.2) { const v = P([.05, 1.48, .25]); k.tag(pr + 'p', v, 'r', { z: 88, plain: true }); }
    if (t > s.u[5].s + .4) [0, 1].forEach(r => N(9, i => i).forEach(i => { const lit = t >= s.L[r][i], v = P([LX(i), r ? -1.22 : .06, .15]); k.tag(String((i + 1) * (r ? 10 : 1)), [v[0], v[1] - 2], lit ? '#ffffff' : 's', { z: r ? 36 : 44, plain: true }); }));
    const cap = (str, c, a, z = 54) => k.tag(str, [0, 1.38, .3], c, { z, k: q1(t, a) });
    if (t > T.small && t < s.u[6].s) cap(t < T.ones ? 'start small' : '3 coins: 1p to 4p', 'g', t < T.ones ? T.small : T.ones);
    if (t > T.five && t < s.u[7].s) cap(t < T.nine ? 'add a 5p' : 'every price to 9p', 'g', T.five);
    if (t > T.same && t < s.u[8].s) cap(t < T.fi + .4 ? 'same with the tens' : 'every ten to 90p', 'b', T.same);
    if (t > s.u[8].s && t < T.all - .2 && t > T.st) k.tag(t > T.sp ? '70p + 3p' : '70p + ...', [1.55, 1.48, .3], t > T.sp ? 'n' : 'b', { z: 48, k: q1(t, T.st) });
    if (t > T.all && t < s.u[9].s) k.tag('covered', [1.55, 1.48, .3], 'n', { z: 54, k: q1(t, T.all) });
    if (t > T.c4) { k.tag(t > T.ans ? '8 coins' : t > T.c4b ? '4 + 4' : '4 for pennies', [0, 1.42, .3], t > T.ans ? 'n' : 'g', { z: t > T.ans ? 76 : 56, k: q1(t, T.c4) }); [0, 1].forEach(r => { if (t < (r ? T.c4b : T.c4)) return; N(4, i => i).forEach(i => { const v = P([CX(i) + .28, (r ? -.56 : .7) + .26, .4]); k.disc(String(i + 1 + r * 4), v[0], v[1], 28, r ? 'b' : 'g', { k: q1(t, (r ? T.c4b : T.c4) + i * .1), tc: '#ffffff' }); }); }); }
  },
});
// ------------------------------------------------------------------ 405 · seven cups. A cafe table by the window: seven cups in a line, and a chart above them of who gets turned on which move
const UX = i => (i - 3) * .66, MOVES = [[3, 0, 1], [3, 2, 4], [3, 5, 6]];
const cupOf = () => { const o = new THREE.Group(), c = '#e2554a'; const body = mesh('cup405', () => dent(new THREE.LatheGeometry([[0, -.33], [.19, -.33], [.215, -.3], [.29, .31], [.27, .33], [.245, .31], [.17, -.25], [0, -.25]].map(v => new THREE.Vector2(...v)), 40), .006, 6, 2), c, { ds: true }); o.add(body); const lip = mesh('lip405', () => new THREE.TorusGeometry(.27, .035, 10, 36).rotateX(PI / 2), '#fff4e2'); put(o, lip, 0, .32, 0); put(o, cyl(.232, .2, .1, '#fff4e2', .003, 1), 0, -.12, 0); return o; };
F.QQ405 = lesson({
  skin: skinOf('24,68,60'), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], step: 12, mood: 'pastel', look: look([.98, .8, .6], [1, .9, .76]), music: 'waltz*.65', cy: [830, 965, 655], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@7', 'cups', '7 down', 'r'], ['3@3', 'a move', 'turns 3', 'b'], ['4@right', 'goal', '7 up', 'n']],
  work: [['6@6', '2 moves: only {r|6} turns'], ['7@9', '3 moves: 9 turns, {g|2} spare'], ['8@3', 'turn 1 cup 3 times: uses them'], ['10@6', '6 cups once, 1 cup 3 times']], answer: ['11@3', '3 moves'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, 14, .3, .1, '#f2b880', .02, 2), 0, 3, -2.6); put(s, rb(4.6, 2.5, .14, .1, '#fff4e2', .01, 3), 0, 1.02, -1.0); put(s, rb(4.36, 2.26, .1, .08, '#3f7d6e', .008, 4), 0, 1.02, -.9);
    // table and checked cloth
    put(s, rb(5.4, .22, 1.5, .09, '#c9773f', .012, 7), 0, -.11, .1); for (let i = -7; i <= 7; i++) put(s, rb(.34, .5, .08, .04, i % 2 ? '#fff4e2' : '#e86a5a', .008, 2 + (i + 7) % 3), i * .35, -.6, .86); put(s, rb(5.1, .9, .3, .08, '#a85b30', .012, 8), 0, -1.5, .1); put(s, rb(16, .4, 8, .1, '#8a5a4a', .02, 3), 0, -2.4, 0);
    const cups = N(7, i => { const o = cupOf(); s.add(o); return o; });
    const ring = mesh('ring405', () => dent(new THREE.TorusGeometry(.34, .045, 10, 36).rotateX(PI / 2), .006, 8, 2), '#ffd23f'); s.add(ring);
    const chips = N(9, i => { const m = cyl(.17, .17, .1, '#4a8fe0', .006, i % 3 + 1), m2 = cyl(.19, .19, .11, '#ffb52e', .006, 2); s.add(m, m2); return [m, m2]; });
    // the dots on the chart
    const dots = MOVES.map((mv, r) => mv.map(c => { const d = put(s, ball(.15, c === 3 ? '#ffb52e' : '#fff4e2', .012, r + 1), UX(c), 0, -.8, 1, 1, .45); return d; }));
    const tea = new THREE.Group(); put(tea, ball(.42, '#6b3a14', .05, 3), 0, 0, 0, 1.2, .1, 1); put(tea, ball(.2, '#6b3a14', .05, 2), .2, 0, .36, 1, .14, 1); put(tea, ball(.11, '#6b3a14', .03, 1), -.14, -.18, .72, 1, 2, .5); tea.position.set(UX(5) + .08, .02, .42); s.add(tea);
    // the man with tea all over him
    const man = person({ skin: '#f0b48c', top: '#eef2f8', hair: '#4a2a18', style: 0, sd: 5 }); { const r = rng('tea405'); for (let i = 0; i < 9; i++) put(man, ball(.06 + .04 * r(), '#8a4f1e', .06, i % 3 + 1), -.24 + .48 * r(), .48 + .42 * r(), .215, 1, 1.4, .15); for (const [x, y, z, a] of [[-.16, 1.66, .27, 1], [.2, 1.6, .28, .7], [.02, 1.74, .2, 1.3], [-.24, 1.4, .27, .6]]) put(man, ball(.06 * a, '#8a4f1e', .05, 2), x, y, z, 1, 1.7, .3); for (const q of [-1, 1]) put(man, rb(.15, .035, .04, .015, '#4a2a18', .001, 1), q * .12, 1.62, .31).rotation.z = q * -.3; }
    man.arm(-1, -.45, .72, .35); man.arm(1, .5, .82, .42); { const c = cupOf(); c.scale.setScalar(.46); put(man, c, .54, .97, .5).rotation.z = 1.25; put(man, ball(.035, '#8a4f1e', .02, 1), .36, .84, .52, 1, 1.9, 1); } s.add(man);
    const come = guest(s, null, { obj: man, unit: .68, up: 1.42, x: 520, y: 600, h: 290, roll: -.05, sfx: 'boing' });
    const sg = signIn(s, 'IBM', 'Seven cups #405', 0, 4.2, .5, 2.3, '#2766c9');
    const T = s.T = { seven: w(2, '7'), up: w(2, 'upside'), ex: w(3, '3'), turn: w(3, 'turn'), right: w(4, 'right'), two: w(6, '2'), six: w(6, '6'), not: w(6, 'not'), three: w(7, '3'), nine: w(7, '9'), extra: w(7, '2'), same: w(8, 'same'), thr: w(8, '3'), uses: w(8, 'uses'), every: w(9, 'every'), this_: w(9, 'this'), neu: w(9, '2'), after: w(10, '3'), once: w(10, 'once'), times: w(10, '3#2'), ans: w(11, '3') };
    // every flip: [cup, when]
    const F_ = []; const flip = (c, t0) => F_.push([c, t0]); const all = (list, t0) => list.forEach((c, j) => flip(c, t0 + j * .08));
    // the rule, shown on three cups and put back
    all([0, 1, 2], T.turn); all([0, 1, 2], s.u[3].s - .2);
    // two moves reach only six
    all([0, 1, 2], T.two); all([4, 5, 6], T.two + .7); all([0, 1, 2, 4, 5, 6], s.u[6].s);
    // one cup, three times
    const d = Math.max(.42, (T.uses - T.same - .1) / 3); [0, 1, 2].forEach(j => flip(3, T.same + j * d)); flip(3, s.u[8].s - .1); s.trip = [0, 1, 2].map(j => T.same + j * d);
    // the answer
    const mt = s.mt = [T.this_ + .1, s.u[9].s + .15, Math.max(s.u[9].s + .9, T.after + .35)];
    all(MOVES[0], mt[0]); all(MOVES[1], mt[1]); all(MOVES[2], mt[2]);
    s.flips = F_; const n = (c, t) => F_.filter(([q, a]) => q === c && t >= a + .2).length; s.n = n;
    s.sfx.push(...F_.map(([, a]) => ({ n: 'click', t: a + .25, g: .35 })), { n: 'wrong', t: T.not, g: .25 }, { n: 'pop', t: T.nine, g: .4 }, { n: 'swoop', t: T.uses, g: .4 }, { n: 'coin', t: T.ans, g: .5 }, { n: 'splash', t: T.two + .9, g: .3 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .72, 0], az: 0, el: 14, h: 8.6, fov: 26 }, 1.6]]);
    return t => { sg.tick(t);
      cups.forEach((o, i) => { let a = PI, lift = 0; F_.forEach(([c, t0]) => { if (c !== i) return; const k = cl((t - t0) / .4); a += PI * eio(k); lift += sin(PI * k) * .42; }); lift += .16 * jump(t, T.seven + i * .08) + (i === 3 ? .12 * jump(t, T.this_, .5) : 0); o.position.set(UX(i), .33 + lift, .15); o.rotation.x = a; });
      tea.visible = t > T.two + .95; tea.scale.setScalar(Math.max(.01, back(q1(t, T.two + .95, .35))));
      const lone = t > T.not && t < s.u[6].s, me_ = (t > T.same - .2 && t < s.u[8].s) || (t > T.this_ && t < s.u[10].s); ring.visible = lone || me_; ring.position.set(UX(3), .03, .15);
      // nine turns as nine tokens: seven go to the cups, two are spare and then go to the middle one
      chips.forEach(([m, m2], i) => { const see = t > T.three + i * .08 && t < s.u[8].s - .1; const spare = i >= 7, hot = spare && t > T.extra; let x = (i - 4) * .46, y = 1.25; if (!spare) { const k = eio((t - T.extra + .2) / .5); x = lerp(x, UX(i), k); y = lerp(y, .95, k); } else { const k = eio((t - T.uses) / .6); x = lerp(x, (i === 7 ? -.2 : .2), k); y = lerp(y, 1.25, k); } [m, m2].forEach(q => { q.position.set(x, y + (hot ? .08 * abs(sin(t * 7 + i)) : 0), -.3); q.rotation.x = PI / 2; }); m.visible = see && !hot; m2.visible = see && hot; });
      dots.forEach((row, r) => row.forEach((d_, j) => { const k = q1(t, mt[r] + j * .08 + .1); d_.visible = k > 0 && t > s.u[8].s; d_.position.y = 1.82 - r * .47; d_.scale.set(back(k), back(k), .45); }));
      const here = come(t); if (here) man.talk(mouth(s, 'm', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    const board = (str, c, a, z = 58, y = 1.75) => k.tag(str, [0, y, -.2], c, { z, k: q1(t, a) });
    if (t > T.up && t < s.u[2].s) board('7 cups, all upside down', 'r', T.up);
    if (t > T.turn && t < T.right - .3) board('turn exactly 3', 'b', T.turn);
    if (t > T.right - .3 && t < s.u[5].s) board('goal: all upright', 'n', T.right - .3);
    N(7, i => i).forEach(i => { const up = s.n(i, t) % 2 === 1; if (up && t > s.u[5].s) { const v = P([UX(i), -.12, 1.0]); k.tick(v[0], v[1], 26, 'n'); } });
    if (t > T.two && t < s.u[6].s) { board(t < T.six ? '2 moves' : t < T.not ? '2 moves: 6 cups' : '1 cup left over', t < T.not ? 'b' : 'r', T.two); if (t > T.not) { const v = P([UX(3), .75, .4]); k.arrow(v[0], v[1] - 110, v[0], v[1] - 8, 'r', 12); } }
    if (t > T.three && t < s.u[7].s) { board(t < T.nine ? '3 moves' : t < T.extra ? '9 turns' : '7 needed, 2 spare', t < T.extra ? 'b' : 'g', T.three); }
    if (t > T.same - .2 && t < s.u[8].s) { const c = s.trip.filter(a => t >= a + .2).length; board(c ? `turned ${c} time${c > 1 ? 's' : ''}: ${c % 2 ? 'upright' : 'down'}` : 'the same cup', c % 2 ? 'n' : 'w', T.same - .2); }
    if (t > s.u[8].s) { const rows = s.mt.filter(a => t >= a).length; N(rows, r => r).forEach(r => { const v = P([-2.02, 1.82 - r * .47, -.75]); k.disc(String(r + 1), v[0] + 10, v[1], 30, '#ffd23f', { k: q1(t, s.mt[r]), tc: '#54291d' }); }); if (!rows) board('each move: this + 2 new', 'g', s.u[8].s, 54); }
    if (t > T.this_ && t < s.u[9].s) { const v = P([UX(3), .7, .4]); k.arrow(v[0], v[1] - 100, v[0], v[1] - 6, 'g', 12); }
    if (t > T.once) N(7, i => i).forEach(i => { if (i === 3 && t < T.times) return; const v = P([UX(i), .84, .3]); k.disc(i === 3 ? '×3' : '×1', v[0], v[1], i === 3 ? 42 : 34, i === 3 ? 'g' : '#fff4e2', { k: q1(t, i === 3 ? T.times : T.once + i * .05), tc: i === 3 ? '#ffffff' : '#54291d' }); });
  },
});
export default F;
