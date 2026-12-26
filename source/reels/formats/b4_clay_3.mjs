// Clay, third of the fourth set: strawberries, burgers, pizza. Runs on core/lesson.mjs
import { G, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, texq, block, THREE } from '../../core/base2.mjs'; import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'; import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'; import { mat, FL } from '../../core/gfx.mjs';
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
// things that go from place to place. list: [{ t, d, P: [[x, y, z, turn], ...], hop }], each move starting where the last one ended
const track = (P0, list) => t => { let A = P0, B = P0, k = 1, hop = 0; for (const q of list) { if (t < q.t) break; A = B; B = q.P; k = q.d ? eio((t - q.t) / q.d) : 1; hop = q.hop || 0; } return B.map((b, i) => { const a = A[i], v = [0, 1, 2, 3].map(j => lerp(a[j] || 0, b[j] || 0, k)); if (hop && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > .05) v[1] += hop * sin(PI * cl(k)); return v; }); };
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
const pop = (t, a, d = .25) => cl((t - a) / d);
const hopY = (t, a, h = .3, d = .35) => { const k = (t - a) / d; return k > 0 && k < 1 ? h * sin(PI * k) : 0; };
// ------------------------------------------------------------------ 276 · ten strawberries. A windowsill, a tear-off calendar. Halving gets stuck at 5; eating one first goes 10, 9, 3, 1, 0
const PROF = [[0, 0], [.09, .025], [.2, .13], [.3, .31], [.335, .47], [.29, .59], [.16, .66], [0, .63]];
const berry = (i, c = '#e8303c', seed = '#ffe08a') => { const o = new THREE.Group(), body = new THREE.Group(), cap = new THREE.Group(); o.add(body, cap);
  body.add(mesh(`sb${i % 3}`, () => dent(new THREE.LatheGeometry(PROF.map(v => new THREE.Vector2(...v)), 30), .008, 9, i % 3 + 1), c));
  for (const [y, r, n, off] of [[.17, .235, 7, 0], [.3, .3, 9, .35], [.44, .335, 9, 0], [.56, .31, 9, .35]]) for (let j = 0; j < n; j++) { const a = (j + off) / n * TAU + i; put(body, ball(.022, seed, 0, 1), r * sin(a), y, r * cos(a), 1, 1.4, 1); }
  for (let j = 0; j < 6; j++) { const a = j / 6 * TAU + .3, l = put(cap, ball(.1, '#3f9b46', .03, j % 3 + 1), .14 * sin(a), .66, .14 * cos(a), .62, .26, 1.5); l.rotation.y = a; }
  put(cap, cyl(.03, .04, .14, '#5aa83c', .003, 2), 0, .65, 0).rotation.z = .3; o.body = body; o.cap = cap; return o; };
F.QQ276 = lesson({
  skin: skinOf('96,44,40'), n: 13, ask: 5, feats: ['Brainteasers', 'Mental maths', 'Timed OA prep'], step: 12, mood: 'pastel', look: look([.55, .78, .92], [.86, .93, .96]), music: 'folk*.6', cy: [800, 960, 635], y0: 1000, rowZ: 50, rowH: 64,
  facts: [['2@10', 'strawberries', '10', 'r'], ['3@one', 'eat', '1', 'g'], ['3@half', 'if even', 'eat half', 'b'], ['4@3', 'if ÷3', 'eat two thirds', 'p']],
  work: [['7@5#3', 'half first: {r|5 days}'], ['9@6', 'eat 1 → 9, eat 6 → {g|3}'], ['10@1', 'eat 2 → 1, eat 1 → {g|0}']], answer: ['11@4', '4 days'],
  set(s) {
    const w = (n, q) => s.wt(n, q), L = i => s.u[i - 1];
    put(s, rb(16, 12, .4, .1, '#ffd9a8', .02, 2), 0, 3, -3.6);
    put(s, rb(4.6, 3.4, .14, .06, '#fff6e6', .012, 3), 0, 2.2, -3.38); put(s, rb(4.3, 3.1, .1, .04, '#8fd0f5', .006, 5), 0, 2.2, -3.33); put(s, rb(.1, 3.1, .08, .03, '#fff6e6', .004, 2), 0, 2.2, -3.27); put(s, rb(4.3, .1, .08, .03, '#fff6e6', .004, 2), 0, 2.2, -3.27);
    put(s, ball(.3, '#ffd23f', .02, 3), 1.4, 2.9, -3.3, 1, 1, .3); for (const [x, y] of [[-1.3, 3.0], [-.95, 3.1], [-.6, 2.98]]) put(s, ball(.25, '#ffffff', .04, 2), x, y, -3.3, 1.2, .8, .3);
    put(s, rb(16, .5, 7.5, .1, '#d99a5b', .02, 3), 0, -.27, .35); for (const z of [-1.9, 2.45]) put(s, rb(16, .03, .05, .01, '#b8793f', .002, 1), 0, -.01, z);
    put(s, rb(4.45, .08, 2.55, .04, '#fff3da', .008, 7), 0, .02, .05);
    // the calendar: one face for each day, then the answer
    const face = (a, b, c) => texq(1.36, .84, (g, W, H) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, W, H); g.fillStyle = c; g.fillRect(0, 0, W, H * .27); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = `${H * .22}px Lilita`; g.fillText(a, W / 2, H * .145); g.fillStyle = '#54291d'; g.font = `${H * .66}px Lilita`; g.fillText(b, W / 2, H * .66, W * .9); }, 0, 0, .09, 0, { res: 460 });
    const cal = new THREE.Group(); put(cal, rb(1.46, .94, .14, .05, '#c8442c', .006, 2), 0, 0, 0); const days = [1, 2, 3, 4, 5].map(n => face('DAY', String(n), '#e0453a')).concat(face('DONE IN', '4 DAYS', '#2f9a58')); days.forEach(f => cal.add(f)); cal.position.set(0, .68, -1.55); s.add(cal);
    const mats = [0, 1, 2].map(j => { const m = rb(.86, .06, 2.2, .03, ['#ffc2d4', '#c5e6ff', '#d9f2b0'][j], .006, j + 1); s.add(m); return m; });
    const bs = N(10, i => { const b = berry(i); s.add(b); return b; });
    // grandad, holding one that has gone furry
    const gp = person({ skin: '#eeb08a', top: '#4f8a5b', hair: '#eceaf2', style: 9, sd: 3 }); for (const q of [-1, 1]) { put(gp, ball(.17, '#eceaf2', .06, 2), q * .31, 1.55, -.05); put(gp, mesh('rim276', () => new THREE.TorusGeometry(.105, .018, 8, 28), '#4a3550'), q * .13, 1.49, .36); put(gp, ball(.085, '#f6f4fb', .05, 3), q * .09, 1.315, .31, 1.3, .55, .6).rotation.z = q * -.28; put(gp, rb(.17, .055, .06, .025, '#f6f4fb', .006, 2), q * .13, 1.67, .31).rotation.z = q * .2; }
    gp.arm(-1, -.3, .7, .46); gp.arm(1, .36, .92, .48);
    const furry = berry(1, '#b23a48', '#d8d29a'); for (let j = 0; j < 17; j++) { const a = j * 2.4, y = .08 + (j % 7) * .075, r = .1 + .22 * sin(PI * cl(y / .72)); put(furry.body, ball(.045 + .018 * (j % 3), ['#dfe8dc', '#9fc2a0', '#c3d0d8'][j % 3], .09, j % 4 + 1), r * sin(a), y, r * cos(a)); }
    s.add(gp); furry.scale.setScalar(.82); furry.position.set(.42, .93, .66); furry.rotation.z = -.15; gp.add(furry);
    put(gp, rb(.5, .2, .34, .05, '#7fc4e8', .008, 3), -.34, .6, .56); for (let j = 0; j < 3; j++) put(gp, ball(.1, ['#9fc2a0', '#a98a80', '#c3d0d8'][j], .09, j + 1), -.48 + .14 * j, .74, .58);
    const come = guest(s, null, { obj: gp, unit: .68, up: 1.42, x: 500, y: 640, h: 330, roll: -.03, sfx: 'boing' });
    const sg = signIn(s, 'NOMURA', 'Ten strawberries #276', 0, 3.6, .6, 2.3, '#e0453a');
    const T = s.T = { ten: w(2, '10'), three: w(2, '3'), one: w(3, 'one'), even: w(3, 'even'), half: w(3, 'half'), div: w(4, 'divides'), two: w(4, 'two'), back: L(5).s - .1,
      h1: w(7, '10'), h5: w(7, '5'), ne: w(7, 'even'), nd: w(7, 'divide'), so: w(7, 'then'), tot: w(7, '5#3'), reset: L(8).s - .05, e1: w(8, 'one'), nine: w(8, '9'), d3: w(9, 'divides'), six: w(9, '6'), left: w(9, '3#2'), again: w(10, 'again'), one1: w(10, '1'), last: w(10, 'eat'), ans: w(11, '4') };
    const two = i => [(i % 5 - 2) * .84, i < 5 ? .55 : -.62];
    const all = f => N(10, i => f(i)), nine = i => i < 9 ? [(i % 3 - 1) * 1.16, (Math.floor(i / 3) - 1) * .68 - .05] : [1.74, 1.0];
    const moves = [[T.div - .1, all(nine)], [T.back, all(two)],
      [T.h1 + .55, all(i => i < 5 ? two(i) : [(i - 7) * .84, 0])],
      [T.ne - .15, all(i => i < 5 ? two(i) : [[-1.75, -1.07, -.2, .48, 1.6][i - 5], 0])],
      [T.nd - .15, all(i => i < 5 ? two(i) : [[-1.6, -.9, -.2, .9, 1.6][i - 5], 0])],
      [T.reset, all(two)], [T.nine - .15, all(nine)],
      [T.left - .1, all(i => i % 3 === 1 && i < 9 ? [(Math.floor(i / 3) - 1) * 1.3, 0] : nine(i))],
      [T.one1 - .05, all(i => i === 4 ? [0, .1] : i % 3 === 1 && i < 9 ? [(Math.floor(i / 3) - 1) * 1.3, 0] : nine(i))]];
    const at = t => { let A = all(two), B = A, k = 1; for (const [q, P] of moves) { if (t < q) break; A = B; B = P; k = eio((t - q) / .45); } return N(10, i => [lerp(A[i][0], B[i][0], k), lerp(A[i][1], B[i][1], k), k < 1 && Math.hypot(A[i][0] - B[i][0], A[i][1] - B[i][1]) > .1 ? .3 * sin(PI * k) : 0]); };
    // who gets eaten when
    const q = N(4, i => lerp(T.so + .05, T.tot - .1, i / 3));
    const eat1 = {}; for (let i = 0; i < 5; i++) eat1[i] = T.h1 + i * .07; eat1[9] = q[0]; eat1[8] = eat1[7] = q[1]; eat1[6] = q[2]; eat1[5] = q[3];
    const eat2 = { 9: T.e1 }; for (const i of [0, 3, 6, 2, 5, 8]) eat2[i] = T.six + (i % 3 ? .12 : 0) + Math.floor(i / 3) * .05; eat2[1] = eat2[7] = T.again + .1; eat2[4] = T.last;
    s.alive = t => N(10, i => { const e = t < T.reset ? eat1[i] : eat2[i]; return e === undefined || t < e; });
    const day = s.day = t => t >= T.ans ? 5 : t >= T.reset ? (t >= T.last ? 3 : t >= T.again ? 2 : t >= T.six ? 1 : 0) : t >= q[3] ? 4 : t >= q[2] ? 3 : t >= q[1] ? 2 : t >= q[0] ? 1 : 0;
    s.sfx.push(...[T.h1, ...q, T.e1, T.six, T.again + .1, T.last].map(t => ({ n: 'pop', t, g: .5 })), { n: 'wrong', t: T.ne, g: .25 }, { n: 'wrong', t: T.nd, g: .25 }, { n: 'swish', t: T.reset, g: .4 }, { n: 'swish', t: T.div, g: .35 });
    let flips = [...q, T.six, T.again + .1, T.last, T.ans, T.reset]; flips.forEach(t => s.sfx.push({ n: 'paper', t, g: .35 }));
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .3, -.15], az: 0, el: 40, h: 8.1, fov: 26 }, 1.6]]);
    return t => { sg.tick(t); const P = at(t);
      bs.forEach((b, i) => { const [x, z, up] = P[i]; let y = .07 + up;
        // bitten away in three goes
        const e = t < T.reset ? eat1[i] : eat2[i], d = e === undefined ? -1 : t - e; let sc = 1; if (d >= 0) sc = d < .14 ? .72 : d < .28 ? .42 : 0;
        b.body.visible = sc > 0; b.body.scale.setScalar(Math.max(.01, sc)); b.cap.visible = d < .55; b.cap.position.y = d >= 0 ? -.63 * (1 - sc) : 0;
        y += hopY(t, T.ten + i * .07) + (t >= T.reset ? hopY(t, T.reset + i * .03, .5, .4) : 0);
        if (i === 4) y += hopY(t, T.one, .5, .5);
        if (i < 5) y += hopY(t, T.half + .05, .55, .8);
        if (i < 9 && i % 3 !== 1) y += hopY(t, T.two, .55, .9);
        b.position.set(x, y, z); b.rotation.z = t > T.three && t < T.one ? .14 * sin(t * 12 + i) : .03 * sin(t * 2 + i); });
      // trays that show the thirds
      const th = (t > T.div + .25 && t < T.back) || (t > T.d3 && t < T.left - .1); mats.forEach((m, j) => { m.visible = th; m.position.set((j - 1) * 1.16, .08, -.05); });
      const n = day(t), shown = n >= 5 ? 5 : t >= T.reset ? Math.max(0, n) : n; days.forEach((f, i) => f.visible = i === shown);
      let fl = 0; for (const f of flips) fl += hopY(t, f, 1, .3); cal.rotation.x = -.35 * fl; cal.scale.setScalar(t >= T.ans ? 1 + .12 * eo((t - T.ans) / .3) : 1);
      const here = come(t); if (here) { gp.talk(mouth(s, 'm', t)); furry.position.y = .93 + .025 * abs(sin(t * 4)); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    const n = s.alive(t).filter(Boolean).length, tag = (str, c, z = 62) => k.tag(str, [0, .1, 1.2], c, { z });
    if (t > T.ten + .5 && t < T.one) tag('10 strawberries', 'r', 60);
    if (t > T.one && t < T.even) tag('eat 1', 'g');
    if (t > T.even && t < T.div) tag(t > T.half ? 'even: eat half (5)' : '10 is even', 'b');
    if (t > T.div && t < T.back) tag(t > T.two ? '÷3: eat 2 lots of 3' : '9 divides by 3', 'p', 56);
    if (t > T.h1 && t < T.ne - .2) tag(`${n} left`, 'w');
    const mark = (x, str, q) => { const v = P([x, .95, 0]); k.cross(v[0], v[1], 30, 'r', q); if (str) k.tag(str, [v[0], v[1] - 78], 'r', { k: q, z: 48 }); };
    if (t > T.ne && t < T.nd - .15) { [[-1.41, 'pair'], [.14, 'pair']].forEach(([x]) => { const a = P([x - .62, 0, .5]), b = P([x + .62, 0, .5]); k.seg(a[0], a[1], b[0], b[1], 'b', 10); }); mark(1.6, '5 isn’t even', pop(t, T.ne)); }
    if (t > T.nd && t < T.so) { for (const [a_, b_] of [[-1.9, .1], [.65, 1.85]]) { const a = P([a_, 0, .5]), b = P([b_, 0, .5]); k.seg(a[0], a[1], b[0], b[1], 'p', 10); } mark(1.25, 'no ÷3', pop(t, T.nd)); }
    if (t > T.so && t < T.reset) tag(t > T.tot ? '5 days' : `${n} left`, t > T.tot ? 'r' : 'w', 68);
    if (t > T.reset && t < T.ans) { const str = t < T.e1 ? '10 again' : `${n} left`; tag(str, t > T.again ? 'g' : 'w', 68); }
    if (t > T.d3 && t < T.six) [0, 1, 2].forEach(j => { const v = P([(j - 1) * 1.16, .9, -.75]); k.disc('3', v[0], v[1], 36, 'p', { k: pop(t, T.d3 + j * .08), tc: '#ffffff' }); });
    if (t > T.ans) tag('all gone', 'n', 68);
  },
});
// ------------------------------------------------------------------ 117 · five burgers. The diner wall: an order board on top, a grill rail and a building rail underneath, both measured in minutes
const BG = [3, 7, 4, 5, 2], BA = [6, 2, 7, 3, 4], OC = ['#e8504a', '#f28c2c', '#3fa567', '#3f86d8', '#9a5cc4'];
const plan = o => { let a = 0, b = 0; return o.map(i => { const g = [a, a + BG[i]]; a = g[1]; const s0 = Math.max(a, b), gap = [b, s0]; b = s0 + BA[i]; return { i, g, b: [s0, b], gap }; }); };
const bun = (top, c = '#e9a44a') => { const o = new THREE.Group(); if (top) { put(o, ball(.27, c, .02, 2), 0, 0, 0, 1, .55, 1); for (let j = 0; j < 7; j++) put(o, ball(.022, '#fff1c8', 0, 1), .15 * sin(j * 2.3), .13 - .012 * (j % 3), .15 * cos(j * 2.3), 1.3, .7, 1); } else put(o, cyl(.27, .25, .11, c, .01, 3), 0, 0, 0); return o; };
const burger = () => { const o = new THREE.Group(); o.low = put(o, bun(false), 0, 0, 0); o.patty = put(o, cyl(.29, .29, .11, '#7a3f26', .018, 4), 0, .1, 0); o.mid = new THREE.Group(); o.add(o.mid); put(o.mid, cyl(.31, .31, .045, '#62b847', .025, 5), 0, .2, 0); put(o.mid, rb(.46, .05, .46, .02, '#ffd23f', .006, 2), 0, .26, 0).rotation.y = .7; o.lid = put(o, bun(true), 0, .34, 0); return o; };
F.QQ117 = lesson({
  skin: skinOf('90,30,40'), n: 14, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], step: 12, mood: 'pastel', look: look([.93, .42, .36], [.97, .62, .45]), music: 'funk*.6', cy: [830, 960, 630], y0: 1000, rowZ: 50, rowH: 64,
  facts: [['2@5', 'orders', '5', 'g'], ['2@first', 'grill', 'then build', 'b'], ['3@1', 'only', '1 grill, 1 builder', 'r']],
  work: [['7@28', 'as they came in: {r|28 min}'], ['10@first', 'quick to grill: go {g|first}'], ['10@last', 'quick to build: go {g|last}']], answer: ['12@24', '24 minutes'],
  set(s) {
    const w = (n, q) => s.wt(n, q), L = i => s.u[i - 1];
    put(s, rb(16, 14, .4, .1, '#f0705c', .02, 2), 0, 3, -1.2);
    for (let x = -4; x <= 4; x++) for (let y = -5; y <= 6; y++) put(s, rb(.86, .86, .1, .1, (x + y) % 2 ? '#f58a70' : '#f79a80', .006, 2 + (x + y + 20) % 3), x * .92, y * .92, -1.04);
    put(s, rb(3.92, 1.56, .14, .1, '#fff3da', .012, 3), 0, .52, -.45);
    const SX = j => (j - 2) * .737;
    const tile = c => rb(.7, .3, .1, .08, c, .006, 2);
    const cols = N(5, i => { const o = new THREE.Group(), b = burger(); b.scale.set(1.24, 1.55, 1.24); b.position.y = .47; o.add(b); const g = put(o, tile('#ffd2a8'), 0, .29, -.28), a = put(o, tile('#c9e4ff'), 0, -.04, -.28); s.add(o); o.b = b; o.g = g; o.a = a; return o; });
    // the two rails
    put(s, rb(3.95, .36, .2, .08, '#3d3a48', .01, 4), 0, -.565, -.28); put(s, rb(3.95, .36, .2, .08, '#c9854a', .01, 5), 0, -1.077, -.28);
    for (let j = 0; j < 14; j++) { const f = put(s, ball(.05, j % 2 ? '#ffb020' : '#ff6a20', .05, j % 3 + 1), -1.36 + j * .245, -.69, -.14, .8, 1.3, .6); f.visible = true; }
    const X = m => -1.45 + m * .118;
    const blk = (i, len, y) => { const o = rb(len * .118 - .02, .3, .22, .06, OC[i], .006, i + 1); s.add(o); o.y = y; return o; };
    const G_ = N(5, i => blk(i, BG[i], -.565)), B_ = N(5, i => blk(i, BA[i], -1.077));
    const waits = plan([0, 1, 2, 3, 4]).map(p => p.gap).filter(g => g[1] > g[0]);
    const red = [[0, 3], [9, 10], [12, 14], [0, 2]].map(([a, b]) => { const o = rb((b - a) * .118 - .02, .26, .1, .04, '#ff3b30', .004, 1); o.position.set((X(a) + X(b)) / 2, -1.077, -.14); s.add(o); return o; });
    // the one person building, at the start of the building rail
    const cook = person({ skin: '#c98a5e', top: '#fdfdfd', hair: '#2a1a16', style: 0, sd: 4 }); put(cook, cyl(.27, .24, .26, '#ffffff', .01, 2), 0, 1.66, -.02); put(cook, ball(.29, '#ffffff', .04, 3), 0, 1.95, -.02, 1.1, .7, 1); cook.scale.setScalar(.36); cook.position.set(-1.72, -1.6, .08); s.add(cook);
    const hot = burger(); s.add(hot);
    const ring = [0, 1].map(j => { const r = mesh('ring117', () => new THREE.TorusGeometry(.3, .045, 8, 34), '#1f8a50'); r.scale.set(1.12, .72, 1); s.add(r); return r; });
    // the customer, for the last line
    const cu = person({ skin: '#f6c6a0', top: '#3f86d8', hair: '#d99a2c', style: 2, sd: 5 }); cu.arm(-1, -.26, .56, .5); cu.arm(1, .26, .56, .5);
    const big = burger(); big.scale.setScalar(1.15); big.position.set(0, .42, .68); big.lid.position.y = .46; big.lid.rotation.z = .16; cu.add(big);
    for (const [x, y, r] of [[-.2, .4, -.3], [.14, .42, .25], [.02, .37, 0]]) { const o = mesh('onion', () => new THREE.TorusGeometry(.13, .032, 8, 26), '#f4e6fb'); const p = mesh('onion2', () => new THREE.TorusGeometry(.162, .014, 8, 26), '#a94fb0'); const q = G(o, p); q.position.set(x, y, .17); q.rotation.set(-.35, 0, r); big.add(q); }
    s.add(cu);
    const come = guest(s, null, { obj: cu, unit: .68, up: 1.42, x: 520, y: 565, h: 300, roll: -.03, sfx: 'boing' });
    const sg = signIn(s, 'DELOITTE', 'Five burgers #117', 0, 3.4, .5, 2.3, '#3fa567');
    const T = s.T = { five: w(2, '5'), grill: w(2, 'grill'), put: w(2, 'put'), one: w(3, '1'), person: w(3, '1#2'), num: w(4, 'numbers'), min: w(4, 'minutes'), in: w(7, 'order'), t28: w(7, '28'), stand: w(7, 'standing'), wait: w(7, 'waiting'), clear: L(8).s - .05, give: w(8, 'give'), qg: w(8, 'quick'), qa: w(9, 'quick'), small: w(10, 'smallest'), gr: w(10, 'grilling'), first: w(10, 'first'), pt: w(10, 'putting'), last: w(10, 'last'), cross: w(10, 'cross'), again: w(10, 'again'), go: L(11).s, t24: w(12, '24') };
    const P1 = plan([0, 1, 2, 3, 4]), P2 = plan([4, 0, 2, 3, 1]);
    const t1 = N(5, j => lerp(T.in, T.t28 - .5, j / 4)), t2 = N(5, j => lerp(T.go + .05, L(11).e + .4, j / 4)); s.P1 = P1; s.P2 = P2; s.t1 = t1; s.t2 = t2; s.X = X; s.SX = SX;
    const slots = [[0, [0, 1, 2, 3, 4]], [T.first, [1, 2, 3, 4, 0]], [T.last, [1, 4, 2, 3, 0]]];
    s.slot = t => { let A = slots[0][1], B = A, k = 1; for (const [q, v] of slots) { if (t < q) break; A = B; B = v; k = eio((t - q) / .5); } return N(5, i => [lerp(SX(A[i]), SX(B[i]), k), k < 1 && A[i] !== B[i] ? (B[i] === 0 || B[i] === 4 ? 1 : 0) * sin(PI * k) : 0]); };
    s.sfx.push({ n: 'fire', t: T.grill, g: .25 }, { n: 'wrong', t: T.one + .5, g: .2 }, ...t1.map(t => ({ n: 'click', t: t + .3, g: .6 })), ...t2.map(t => ({ n: 'click', t: t + .3, g: .6 })), { n: 'wrong', t: T.wait, g: .25 }, { n: 'swish', t: T.clear, g: .4 }, { n: 'swoop', t: T.first, g: .4 }, { n: 'swoop', t: T.last, g: .4 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 0, -.2], az: 0, el: 5, h: 7.0, fov: 24 }, 1.6]]);
    s.scene.traverse(m => { if (m.isMesh && m.material.f !== undefined) m.material = { ...m.material, f: m.material.f & ~FL.CAST }; });
    return t => { sg.tick(t); const S_ = s.slot(t);
      cols.forEach((o, i) => { const [x, lift] = S_[i]; o.position.set(x, 0, lift * .7); const b = o.b;
        // first just patties: they go down to the grill, then get their buns
        let y = .47 + hopY(t, T.five + i * .08, .2); const g = hopY(t, T.grill + i * .06, 1, .8); y -= 1.05 * g; const made = t < T.grill ? 1 : Math.max(1 - eo(pop(t, T.grill, .2)), eo(pop(t, T.put + i * .09, .35))); b.low.visible = b.mid.visible = b.lid.visible = made > 0; b.lid.position.y = .34 + 1.0 * (1 - made); b.low.position.y = -.4 * (1 - made); b.mid.scale.setScalar(Math.max(.01, made)); b.position.set(0, y, g * .5);
        o.g.visible = t > T.num + i * .08; o.a.visible = t > T.min + i * .08; o.g.scale.setScalar(o.g.visible ? Math.max(.01, back(pop(t, T.num + i * .08))) : 1); o.a.scale.setScalar(o.a.visible ? Math.max(.01, back(pop(t, T.min + i * .08))) : 1); });
      // blocks of time, sliding in from the right
      const place_ = (m, i, key) => { const on2 = t >= T.go, P = on2 ? P2 : P1, j = P.findIndex(p => p.i === i), t0 = (on2 ? t2 : t1)[j] + (key === 'b' ? .15 : 0), k = eo(pop(t, t0, .35)); m.visible = t >= t0 && (on2 || t < T.clear + .4); if (!m.visible) return; const [a, b] = P[j][key]; m.position.set(lerp(3.6, (X(a) + X(b)) / 2, k) + (on2 ? 0 : 6 * ei(pop(t, T.clear, .4))), m.y, -.08); };
      G_.forEach((m, i) => place_(m, i, 'g')); B_.forEach((m, i) => place_(m, i, 'b'));
      red.forEach((o, j) => { const t0 = j < 3 ? t1[[0, 1, 2][j]] + .4 : t2[0] + .4; o.visible = t >= t0 && (j < 3 ? t < T.clear : true); o.scale.y = 1 + (t > T.wait && t < T.clear ? .2 * abs(sin(t * 7)) : 0); });
      // only one grill: a second patty can't get on
      const hk = t - T.one; hot.visible = hk > 0 && t < T.num; if (hot.visible) { hot.low.visible = hot.mid.visible = hot.lid.visible = false; const bounce = pop(t, T.one + .55, .4); hot.position.set(lerp(2.6, .7, eo(pop(t, T.one, .5))) + 1.1 * eo(bounce), -.62 + .7 * sin(PI * bounce), .1); hot.scale.setScalar(1.15); }
      cook.position.y = -1.6 + hopY(t, T.person, .3, .5); cook.rotation.z = t > T.stand && t < T.clear ? .16 * sin(t * 2.4) : 0; cook.talk(t > T.stand && t < T.clear ? .8 : 0);
      // rings on the numbers being picked
      let R_ = []; if (t > T.qg && t < L(9).s) R_ = [[4, .29], [0, .29]]; else if (t >= T.qa && t < T.small) R_ = [[1, -.04], [3, -.04]]; else if (t >= T.gr && t < T.pt) R_ = [[4, .29]]; else if (t >= T.pt && t < T.cross) R_ = [[1, -.04]]; else if (t >= T.again && t < T.go) R_ = [[0, .29], [3, -.04]];
      ring.forEach((r, j) => { r.visible = !!R_[j]; if (!R_[j]) return; r.position.set(S_[R_[j][0]][0], R_[j][1], -.12); r.scale.set(1.14 + .05 * sin(t * 9), .56 + .03 * sin(t * 9), 1); });
      const here = come(t); if (here) cu.talk(mouth(s, 'c', t)); cu.visible = !!here; };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, X = s.X, S_ = s.slot(t);
    // order numbers on the burgers, minutes on the tiles
    for (let i = 0; i < 5; i++) { const [x, lift] = S_[i], z = lift * .7;
      if (t > T.put + .6) { const v = P([x - .27, 1.12, z + .3]); k.disc(String(i + 1), v[0], v[1], 33, OC[i], { k: pop(t, T.put + .6 + i * .05), tc: '#ffffff' }); }
      const num = (word, val, y, t0, c) => { if (t < t0) return; const v = P([x, y, z - .2]), q = pop(t, t0); k.tag(word, [v[0] - 40, v[1] + 4], c, { k: q, z: 38, plain: true }); k.tag(String(val), [v[0] + 50, v[1]], 'w', { k: q, z: 86, plain: true }); };
      num('grill', BG[i], .29, T.num + i * .08, 'g'); num('build', BA[i], -.04, T.min + i * .08, 'b');
      if (t > T.cross && (i === 4 || i === 1)) for (const y of [.29, -.04]) { const v = P([x, y, z - .2]); k.seg(v[0] - 70, v[1] + 24, v[0] + 70, v[1] - 24, 's', 8, { a: .8 }); } }
    if (t > T.grill) k.tag('grill', [-1.72, -.565, -.1], 'g', { k: pop(t, T.grill), z: 40 }); if (t > T.put) k.tag('build', [-1.72, -.81, -.1], 'b', { k: pop(t, T.put), z: 40 });
    // order numbers on the blocks
    const on2 = t >= T.go, Pn = on2 ? s.P2 : s.P1, tt = on2 ? s.t2 : s.t1;
    if (on2 || t < T.clear) Pn.forEach((p, j) => { for (const [key, y, d] of [['g', -.565, 0], ['b', -1.077, .15]]) { if (t < tt[j] + d + .3) continue; const [a, b] = p[key], v = P([(X(a) + X(b)) / 2, y, .05]); k.tag(String(p.i + 1), [v[0], v[1]], '#ffffff', { z: 68, plain: true }); } });
    if (t > T.one + .55 && t < T.num) { const v = P([1.25, -.3, .2]); k.cross(v[0], v[1], 32, 'r', pop(t, T.one + .55)); }
    const flag = (m, str, c, q) => { const a = P([X(m), -.33, 0]), b = P([X(m), -1.25, 0]); k.seg(a[0], a[1], b[0], b[1], c, 7, { a: q, dash: [16, 10] }); k.tag(str, [Math.min(920, a[0]), a[1] - 12], c, { k: q, z: 46 }); };
    if (t > T.t28 && t < T.clear) flag(28, '28 min', 'r', pop(t, T.t28));
    if (t > T.wait && t < T.clear) k.tag('waiting', [X(5), -.82, 0], 'r', { k: pop(t, T.wait), z: 40 });
    if (t > s.t2[0] + .5 && t < T.t24) k.tag('only wait', [X(6), -.82, 0], 'n', { k: pop(t, s.t2[0] + .5), z: 40 });
    if (t > T.t24) flag(24, '24 min', 'n', pop(t, T.t24));
    const slot = (j, str) => { const v = P([s.SX(j), .62, .5]); k.tag(str, [v[0], v[1]], 'n', { z: 56 }); };
    if (t > T.first + .3 && t < T.go) slot(0, '1st'); if (t > T.last + .3 && t < T.go) slot(4, 'last'); if (t > T.again && t < T.go) { slot(1, '2nd'); slot(3, '4th'); }
  },
});
// ------------------------------------------------------------------ 171 · pizza with friends. The table from above: a slice pushed out on green is yours, on blue is a friend's
const PB = [8, 9, 8, 6, 1, 1], PA = [68, 76, 68, 56, 46, 46], PR = { 9: 1.62, 8: 1.54, 6: 1.4, 1: 1.1 };
const sector = (r0, r1, a, d, c, key, bev = .03) => mesh(`sec${[key, r0, r1, a, d]}`, () => { const s = new THREE.Shape(), h = a / 2; s.moveTo(r0 * cos(-h), r0 * sin(-h)); s.absarc(0, 0, r1, -h, h, false); s.lineTo(r0 * cos(h), r0 * sin(h)); if (r0) s.absarc(0, 0, r0, h, -h, true); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 3, curveSegments: 20 }).rotateX(-PI / 2); }, c);
F.QQ171 = lesson({
  skin: skinOf('24,70,60'), n: 14, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Daily challenges'], step: 12, mood: 'pastel', look: look([.3, .62, .52], [.55, .8, .68]), music: 'heist*.55', cy: [830, 970, 662], y0: 1000, rowZ: 50, rowH: 64,
  facts: [['2@6', 'slices', '6', 'g'], ['3@first', 'you', 'go first', 'n'], ['3@friends', 'friends', 'both sides', 'b']],
  work: [['8@15', 'take the 9: 9 + 6 = {r|15}'], ['9@friends', 'take an 8: they get 9 and 1'], ['10@8', 'the other 8 is still there']], answer: ['12@16', '16 bites'],
  set(s) {
    const w = (n, q) => s.wt(n, q), L = i => s.u[i - 1];
    put(s, rb(16, .5, 14, .1, '#3e9c7c', .02, 3), 0, -.6, 0); for (let x = -4; x <= 4; x++) for (let z = -5; z <= 5; z++) if ((x + z) & 1) put(s, rb(.98, .04, .98, .02, '#4cae8c', .004, 2), x, -.1, z);
    put(s, cyl(1.9, 1.87, .1, '#8a4f2c', .014, 5), 0, -.08, 0);
    let a0 = 90 + PA[0] / 2 + PA[1] / 2; const mid = PA.map(a => { const m = a0 - a / 2; a0 -= a; return m * PI / 180; });
    const sl = PB.map((v, i) => { const o = new THREE.Group(), a = PA[i] * PI / 180 - .035, R = PR[v], food = new THREE.Group(); o.add(food);
      food.add(sector(0, R - .12, a, .1, '#ffc94a', 'c' + i)); const cr = sector(R - .2, R, a, .17, '#c97a35', 'k' + i, .05); food.add(cr);
      const spots = v === 1 ? [[.72, 0]] : [[.36, 0], [.82, -.24], [.82, .24]]; spots.forEach(([r, q], j) => put(food, cyl(.13, .14, .05, '#c9392c', .012, j + 1), R * r * cos(q * a), .12, -R * r * sin(q * a))); put(food, ball(.07, '#4f9a3a', .06, 2), R * .6 * cos(-.25 * a), .15, -R * .6 * sin(-.25 * a), 1.5, .4, 1);
      const you = new THREE.Group(), them = new THREE.Group(); for (const [b, k, c, c2] of [[you, 'y', '#12b355', '#b4ee6a'], [them, 'f', '#2468e0', '#a9d6ff']]) { const base = sector(0, R + .2, a + .08, .04, c, k + i, .025); base.position.y = -.07; b.add(base); const top = sector(0, R - .24, a - .08, .03, c2, k + 't' + i, .008); top.position.y = .098; b.add(top); o.add(b); }
      o.rotation.y = mid[i]; s.add(o); o.food = food; o.you = you; o.them = them; return o; });
    const T = s.T = { six: w(2, '6'), bites: w(2, 'bites'), a: w(3, 'first'), b: w(3, 'friends'), c: w(4, 'another'), d: w(4, 'finish'), back: L(5).s - .1, only: w(7, '2'), g9: w(7, '9'), f8: w(8, 'friends'), y6: w(8, '6'), t15: w(8, '15'), reset: L(9).s - .05, no: w(9, '9'), y8: w(9, '8'), f9: w(9, 'friends'), tiny: w(9, 'tiny'), other: w(10, '8'), e1: w(11, '8'), e2: w(11, '8#2'), t16: w(11, '16'), ans: w(12, '16') };
    // [slice, when, who] until it goes back
    const take = [[3, T.a + .1, 1, T.back], [2, T.b + .1, 2, T.back], [4, T.b + .25, 2, T.back], [0, T.c, 1, T.back], [1, T.d, 2, T.back], [5, T.d + .15, 2, T.back],
      [1, T.g9, 1, T.reset], [0, T.f8 + .2, 2, T.reset], [2, T.f8 + .35, 2, T.reset], [3, T.y6, 1, T.reset], [4, T.t15, 2, T.reset], [5, T.t15 + .12, 2, T.reset],
      [0, T.y8, 1, 1e9], [1, T.f9 + .4, 2, 1e9], [5, T.tiny, 2, 1e9], [2, T.e2, 1, 1e9], [3, T.t16, 2, 1e9], [4, T.t16 + .12, 2, 1e9]];
    s.who = (i, t) => take.find(([j, a, , b]) => j === i && t >= a && t < b);
    s.where = (i, t) => { let out = 0; for (const [j, a, , b] of take) if (j === i && t >= a) out += eo(pop(t, a, .3)) - (t >= b ? eo(pop(t, b, .3)) : 0); out = cl(out); const r = .05 + .34 * out; return { out, p: [r * cos(mid[i]), 0, -r * sin(mid[i])] }; };
    s.mid = mid;
    s.sfx.push(...take.filter(q => q[2] === 1).map(q => ({ n: 'pop', t: q[1], g: .5 })), ...take.filter(q => q[2] === 2).map(q => ({ n: 'slide', t: q[1], g: .25 })), { n: 'wrong', t: T.no, g: .25 });
    // the friend with the small slice, holding the empty box
    const fr = person({ skin: '#a8683f', top: '#f2a52c', hair: '#241612', style: 0, sd: 6 }); fr.arm(-1, -.46, .6, .5); fr.arm(1, .36, .98, .48);
    const box = new THREE.Group(); put(box, rb(.66, .1, .5, .03, '#e8cfa0', .006, 2), 0, 0, 0); const lid = put(box, rb(.66, .4, .05, .02, '#f3ddb0', .006, 3), 0, .25, -.25); lid.rotation.x = -.2; put(box, ball(.04, '#8a4f2c', .06, 2), .1, .07, .05, 1, .4, 1); for (const [r, c, z] of [[.17, '#c97a35', -.222], [.14, '#ffc94a', -.214]]) put(box, cyl(r, r, .015, c, .002, 1), 0, .26, z).rotation.x = PI / 2 - .2; for (const [x, y] of [[-.06, .3], [.07, .26], [-.02, .2]]) put(box, ball(.032, '#d13a28', .02, 1), x, y, -.19, 1, 1, .4); box.position.set(-.48, .5, .58); box.rotation.x = .45; fr.add(box);
    const tiny = new THREE.Group(); tiny.add(sector(0, .34, .62, .06, '#ffc94a', 'tiny')); tiny.add(sector(.27, .39, .62, .1, '#c97a35', 'tinyk', .025)); put(tiny, cyl(.06, .065, .03, '#c9392c', .008, 1), .18, .08, 0); tiny.scale.setScalar(1.3); tiny.position.set(.44, .98, .64); tiny.rotation.set(1.25, 0, 1.75, 'ZXY'); fr.add(tiny); s.add(fr);
    const come = guest(s, null, { obj: fr, unit: .68, up: 1.42, x: 520, y: 620, h: 300, roll: -.03, sfx: 'boing' });
    const sg = signIn(s, 'FIVE RINGS', 'Pizza with friends #171', 0, 3.4, 1.2, 2.3, '#e0453a');
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 0, 0], az: 0, el: 72, h: 9.7, fov: 24 }, 1.7]]);
    return t => { sg.tick(t);
      sl.forEach((o, i) => { const { out, p } = s.where(i, t), q = s.who(i, t); let y = .06 + .1 * out + hopY(t, T.six + i * .07, .3) + hopY(t, T.only, .2, .6) * (i < 2 ? 1 : 0); if (i === 2) y += t > T.other && t < T.e2 ? .22 * abs(sin((t - T.other) * 6)) : 0; if (i === 4 || i === 5) y += hopY(t, T.tiny, .35, .4) * (i === 5 ? 1 : 0);
        o.position.set(p[0], y, p[2]); o.you.visible = !!q && q[2] === 1; o.them.visible = !!q && q[2] === 2;
        const shake = i === 1 && t > T.no && t < T.y8 ? .05 * sin(t * 26) : 0; o.rotation.y = s.mid[i] + shake;
        o.food.position.y = q && q[2] === 1 && t > T.ans ? .08 * abs(sin(t * 7 + i)) : 0; });
      const here = come(t); if (here) fr.talk(mouth(s, 'f', t)); fr.visible = !!here; const gone = cl((t - s.gst) / .3); sl.forEach(o => { o.visible = gone < 1; o.scale.setScalar(1 - .999 * gone); }); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    const at = (i, f = .68, y = .3) => { const { p } = s.where(i, t), R = PR[PB[i]] * f; return P([p[0] + R * cos(s.mid[i]), y, p[2] - R * sin(s.mid[i])]); };
    PB.forEach((v, i) => { const t0 = T.bites - .1 + i * .09; if (t < t0) return; const p = at(i, v === 1 ? .72 : .66); k.disc(String(v), p[0], p[1], v === 1 ? 34 : 47, '#ffffff', { k: pop(t, t0), tc: '#54291d' }); });
    // whose is it
    PB.forEach((v, i) => { const q = s.who(i, t); if (!q || t > s.gst) return; const p = at(i, v === 1 ? .36 : .34); k.tag(q[2] === 1 ? 'you' : 'friend', [p[0], p[1]], q[2] === 1 ? 'n' : 'b', { k: pop(t, q[1]), z: q[2] === 1 ? 50 : 42 }); });
    const mid = (str, c, z = 60) => k.tag(str, [540, P([0, .5, 0])[1]], c, { z });
    if (t > T.only && t < T.g9) mid('you get 2 slices', 'n', 58);
    if (t > T.t15 && t < T.reset) mid('9 + 6 = 15', 'r', 72);
    if (t > T.no && t < T.y8) { const p = at(1); k.cross(p[0], p[1], 58, 'r', pop(t, T.no)); }
    if (t > T.other && t < T.e1) { const p = at(2); k.pts(N(30, j => [p[0] + 68 * cos(j / 29 * TAU), p[1] + 68 * sin(j / 29 * TAU)]), 'n', 11); }
    if (t > T.e1 && t < s.gst) mid(t > T.ans ? '16 bites' : t > T.t16 ? '8 + 8 = 16' : t > T.e2 ? '8 + 8' : '8', 'n', 72);
  },
});
export default F;
