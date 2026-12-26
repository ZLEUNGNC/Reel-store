// Clay, fourth set: biscuits, toy towers, vitamins, sweets. Plasticine shapes with thumb dents, moving twelve times a second. Runs on core/lesson.mjs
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
// ------------------------------------------------------------------ 92 · biscuits for nine kids. The school canteen: scores on jumpers, biscuits stacking on the table. A pass from the left, then one from the right
const SC = [3, 1, 4, 4, 5, 2, 2, 6, 3], KX = i => (i - 4) * .47;
const biscuit = i => { const o = new THREE.Group(); put(o, cyl(.175, .19, .1, '#e8a44a', .012, i + 1), 0, 0, 0); for (let j = 0; j < 4; j++) put(o, ball(.032, '#5a2e1c', .03, j + 1), .09 * cos(j * 1.7 + i), .1, .09 * sin(j * 1.7 + i), 1, .6, 1); return o; };
F.QQ92 = lesson({
  skin: skinOf('42,60,120'), n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], step: 12, mood: 'pastel', look: look([.55, .76, .94], [.82, .9, .98]), music: 'quirky*.7', cy: [820, 960, 650], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@9', 'kids', '9', 'g'], ['3@one', 'at least', '1 each', 'b'], ['3@beat', 'higher score', 'more', 'r']],
  work: [['6@1', 'everyone starts with 1'], ['7@left', 'left to right: beat them? +1'], ['9@right', 'right to left: first kid {g|2}'], ['10@add', '2+1+2+1+2+1+1+2+1']], answer: ['11@13', '13 biscuits'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    const wall = rb(14, 9, .4, .1, '#7fb6e8', .03, 2); put(s, wall, 0, 3, -2.2); put(s, rb(14, .5, .2, .08, '#ffd166', .015, 4), 0, .75, -1.95);
    for (const [x, c] of [[-1.55, '#fff3da'], [1.55, '#fff3da']]) { put(s, rb(1.5, 1.2, .12, .05, c, .012, 3), x, 2.3, -1.98); put(s, rb(1.3, 1.0, .1, .04, '#bfe6ff', .006, 5), x, 2.3, -1.93); put(s, rb(.09, 1.0, .1, .03, c, .004, 2), x, 2.3, -1.86); put(s, rb(1.3, .09, .1, .03, c, .004, 2), x, 2.3, -1.86); }
    put(s, ball(.22, '#ffd23f', .02, 3), -1.85, 2.55, -1.88, 1, 1, .3);
    put(s, rb(4.75, .2, 1.3, .08, '#c9773f', .014, 7), 0, -.1, .52); put(s, rb(4.5, .9, .14, .05, '#a85b30', .012, 8), 0, -.65, 1.05); put(s, rb(14, .3, 8, .08, '#e58a6a', .02, 3), 0, -1.35, .5);
    const tops = ['#e2554a', '#f2a52c', '#3fa567', '#8a5fc2', '#e86aa0', '#2f9fb8', '#d8743a', '#4c6fd0', '#c94a68'], skins = ['#f0b48c', '#a8683f', '#f6c6a0', '#c98a5e', '#f0b48c', '#8a5234', '#f6c6a0', '#c98a5e', '#f0b48c'], hairs = ['#5a3520', '#2a1a16', '#d99a2c', '#3a241a', '#a8462a', '#241612', '#6a4020', '#2a1a16', '#e0b050'];
    const kids = SC.map((v, i) => { const o = person({ skin: skins[i], top: tops[i], hair: hairs[i], style: [0, 1, 2, 3, 1, 0, 3, 2, 1][i], sd: i + 1 }); o.scale.setScalar(.68); o.position.set(KX(i), -.27, -.32); s.add(o); return o; });
    const stack = SC.map((v, i) => N(3, j => { const b = biscuit(i + j * 3); s.add(b); return b; }));
    const ring = mesh('ring92', () => dent(new THREE.TorusGeometry(.25, .045, 10, 36).rotateX(PI / 2), .006, 8, 2), '#ffd23f'); s.add(ring);
    const me = person({ skin: '#a8683f', top: '#3fa567', hair: '#2a1a16', style: 1, sd: 6 }); me.arm(-1, -.14, .8, .42); me.arm(1, .14, .8, .42); put(me, biscuit(3), 0, .78, .5).rotation.x = 1.25; s.add(me); const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 610, h: 300, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'AMAZON', 'Biscuits for nine kids #92', 0, 3.6, .4, 2.3, '#f2a52c');
    // when each biscuit arrives, and leaves
    const T = s.T = { hop: w(2, '9'), sc: w(2, 'score'), one: w(3, 'one'), beat: w(3, 'beat'), more: w(3, 'more'), clear: s.u[3].s - .1, give: w(6, 'everyone'), l0: w(7, 'left'), l1: s.u[6].e - .1, bad: w(8, 'not'), side: w(8, 'side'), r0: w(9, 'right'), first: w(9, 'first'), two: w(9, '2'), add: s.u[9].s + .1, tot: w(11, '13') };
    T.L = N(8, i => lerp(T.l0 + .3, T.l1, i / 7)); T.R = N(8, i => lerp(T.r0 + .2, T.first - .15, i / 7)); T.A = N(9, i => lerp(T.add, T.tot - .2, i / 8));
    const got = SC.map((v, i) => [[T.give + i * .07, 1e9]]); got[2].push([T.L[1], 1e9]); got[4].push([T.L[3], 1e9]); got[7].push([T.L[6], 1e9]); got[0].push([T.two, 1e9]);
    const demo = SC.map((v, i) => [[T.one + i * .07, T.clear]]); demo[4].push([T.more, T.clear]); demo.forEach((d, i) => got[i].push(...d));
    s.count = (i, t) => got[i].filter(([a, b]) => t >= a + .2 && t < b).length;
    s.sfx.push({ n: 'pop', t: T.one, g: .5 }, { n: 'pop', t: T.more, g: .5 }, { n: 'pop', t: T.give, g: .5 }, ...[1, 3, 6].map(i => ({ n: 'coin', t: T.L[i], g: .35 })), { n: 'wrong', t: T.bad, g: .25 }, { n: 'coin', t: T.two, g: .45 }, ...T.A.map(t => ({ n: 'tick', t, g: .4 })));
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .32, 0], az: 0, el: 17, h: 8.1, fov: 24 }, 1.6]]);
    return t => { sg.tick(t);
      kids.forEach((o, i) => { let y = -.27; const h = (t - T.hop - i * .09) / .3; if (h > 0 && h < 1) y += .2 * sin(PI * h); const c = (a) => { const k = (t - a) / .35; if (k > 0 && k < 1) y += .16 * sin(PI * k); }; got[i].forEach(([a]) => c(a)); c(T.A[i]); o.position.y = y; o.talk(0); o.rotation.z = .03 * sin(t * 1.7 + i * 2); });
      if (t > T.beat && t < T.clear) { kids[4].position.y += .1 * abs(sin(t * 8)); kids[5].rotation.z = .16; }
      if (t > T.bad && t < T.two + .2) kids[0].rotation.z = .1 * sin(t * 14) * (t < T.r0 ? 1 : .3);
      stack.forEach((L, i) => { const on = got[i].filter(([a, b]) => t >= a && t < b); L.forEach((b, j) => { b.visible = j < on.length; if (!b.visible) return; const k = cl((t - on[j][0]) / .25); b.position.set(KX(i), j * .105 + 1.1 * (1 - ei(k)), .5); }); });
      let at = -1; if (t > T.L[0] - .15 && t < s.u[6].e + .2) { at = 1; T.L.forEach((q, i) => { if (t >= q - .1) at = i + 1; }); } if (t > T.R[0] - .1 && t < T.two + .5) { at = 7; T.R.forEach((q, i) => { if (t >= q - .05) at = 7 - i; }); } if (t > T.A[0] - .05 && t < T.tot) { T.A.forEach((q, i) => { if (t >= q) at = i; }); }
      s.at = at; ring.visible = at >= 0; if (at >= 0) ring.position.set(KX(at), .03, .5);
      const here = come(t); if (here) me.talk(mouth(s, 'k', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    const head = i => P([KX(i), 1.02, -.32]);
    // scores on the jumpers
    SC.forEach((v, i) => { const q = cl((t - T.sc - i * .06) / .25); if (q <= 0) return; const p = P([KX(i), .24, -.14]); k.disc(String(v), p[0], p[1], 40, '#ffffff', { k: q, tc: '#24356e' }); });
    if (t > T.sc && t < T.one) k.tag('test scores', [0, 1.55, -.3], 'b', { k: cl((t - T.sc) / .25), z: 58 });
    // the rule, on one pair
    if (t > T.beat && t < T.clear) { const q = cl((t - T.beat) / .3); k.tag('5 beat 2', [KX(4.5), 1.45, -.3], 'r', { k: q, z: 58 }); if (t > T.more) k.tag('so more biscuits', [KX(4.5), 1.95, -.3], 'n', { k: cl((t - T.more) / .25), z: 54 }); }
    // how many each one has, under the stack
    SC.forEach((v, i) => { const n = s.count(i, t); if (!n || t < T.give) return; const p = P([KX(i), -.02, 1.14]); k.disc(String(n), p[0], p[1] + 30, 38, n > 1 ? 'g' : '#fff4e2', { tc: n > 1 ? '#ffffff' : '#54291d' }); });
    // comparing neighbours
    const pair = (a, b, yes) => { const A = head(a), B = head(b), y = Math.min(A[1], B[1]) - 34; k.arrow(B[0], y, A[0], y, yes ? 'n' : 's', 11, { h: 32 }); k.tag(yes ? `${SC[a]} beat ${SC[b]}: +1` : `${SC[a]} didn't beat ${SC[b]}`, [Math.max(250, Math.min(830, (A[0] + B[0]) / 2)), y - 62], yes ? 'n' : 's', { z: 54 }); };
    if (s.at > 0 && t > T.L[0] - .1 && t < s.u[6].e + .2) pair(s.at, s.at - 1, SC[s.at] > SC[s.at - 1]);
    if (t > T.bad && t < T.r0) { const q = cl((t - T.bad) / .3); const A = head(0), B = head(1); k.tag('3 beat 1, but got the same', [340, A[1] - 80], 'r', { k: q, z: 52 }); k.cross((A[0] + B[0]) / 2, A[1] - 6, 26, 'r', q); }
    if (s.at >= 0 && t >= T.R[0] - .1 && t < T.first) pair(s.at, s.at + 1, SC[s.at] > SC[s.at + 1]);
    if (t >= T.first && t < T.add - .1) { const A = head(0); k.tag(t > T.two ? '3 beat 1: gets 2' : 'the first kid', [270, A[1] - 90], t > T.two ? 'n' : 'g', { z: 56 }); k.arrow(A[0], A[1] - 58, A[0], A[1] - 8, t > T.two ? 'n' : 'g', 11, { h: 28 }); }
    if (t >= T.add) { const n = T.A.reduce((a, q, i) => a + (t >= q ? s.count(i, t) : 0), 0); k.tag(`total ${t >= T.tot ? 13 : n}`, [540, head(4)[1] - 120], t >= T.tot ? 'n' : 'g', { z: 80 }); }
  },
});
// ------------------------------------------------------------------ 162 · two equal towers. The playroom floor: toy blocks 1 to 6. All 21 in one wobbly stack, 11 against 10, then the little one is left out
const HU = .27, BC = ['#e8504a', '#f28c2c', '#f2c230', '#4cae5a', '#3f86d8', '#9a5cc4'];
const face = (o, y, z, sc = 1) => { const eyes = [-1, 1].map(q => { put(o, ball(.085 * sc, '#ffffff', .005, 1), q * .12 * sc, y, z, 1, 1.1, .6); return put(o, ball(.042 * sc, '#241a2c', .005, 1), q * .115 * sc, y - .006, z + .055 * sc, 1, 1.1, .5); }); return eyes; };
F.QQ162 = lesson({
  skin: skinOf('70,44,110'), n: 12, ask: 4, feats: ['Brainteasers', 'Mental maths', 'Interview questions'], step: 12, mood: 'pastel', look: look([.62, .52, .86], [.84, .75, .94]), music: 'funk*.6', cy: [820, 960, 650], y0: 1000, rowZ: 50, rowH: 66,
  facts: [['2@6', 'blocks', '1 to 6 cm', 'g'], ['3@2', 'towers', '2, same height', 'b'], ['3@every', 'spare blocks', 'allowed', 'n']],
  work: [['6@21', '1+2+3+4+5+6 = {g|21}'], ['7@odd', '21 is odd: something stays out'], ['8@20', 'leave out 1: 20, so {b|10} each'], ['9@6', '6+4 = 10', '9@5', ' and 5+3+2 = 10']], answer: ['10@10', '10 cm each'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, 14, .4, .1, '#a98bdc', .03, 2), 0, 5, -2.6); put(s, rb(16, .5, 10, .1, '#46ad9c', .025, 3), 0, -.25, 1.4); put(s, rb(16, .5, .25, .08, '#fff0d0', .012, 4), 0, .22, -2.35);
    put(s, cyl(2.75, 2.75, .05, '#f7d25a', .012, 5), 0, -.02, .1, 1, 1, .55);
    for (const [x, y, r] of [[-1.9, 4.2, .17], [1.6, 4.9, .13], [2.0, 3.1, .15], [-1.5, 6.1, .12], [.3, 6.6, .16], [-2.3, 2.2, .1], [2.4, 6.3, .11]]) put(s, ball(r, '#ffe27a', .06, 2), x, y, -2.4, 1, 1, .3);
    put(s, ball(.34, '#ff7d6a', .02, 3), -2.05, .33, -1.5); put(s, rb(.9, .6, .7, .1, '#4a8fe0', .02, 4), 2.0, .3, -1.6); put(s, rb(1.0, .14, .8, .06, '#ffd23f', .012, 5), 2.0, .66, -1.6);
    const blocks = N(6, i => { const n = i + 1, h = n * HU, o = new THREE.Group(); put(o, rb(.66, h - .012, .56, .06, BC[i], .008, i + 1), 0, h / 2, 0); if (i === 0) o.eyes = face(o, h + .05, .12, .9); s.add(o); return o; });
    const lit = blocks[0];
    const me = new THREE.Group(); put(me, rb(1.0, .72, .7, .14, BC[0], .02, 2), 0, .36, 0); const eyes = face(me, .62, .35, 1.45); const lips = put(me, ball(.1, '#4a1420', .01, 2), 0, .33, .36, 1.2, .25, .4); const brows = [-1, 1].map(q => { const b = put(me, rb(.2, .05, .06, .02, '#7a1f22', .002, 1), q * .19, .83, .38); b.rotation.z = -q * .35; return b; }); put(me, ball(.05, '#7fd0ff', .01, 1), .31, .47, .39, .8, 1.3, .6); for (const q of [-1, 1]) put(me, ball(.11, BC[0], .03, 3), q * .24, .02, .2, 1.2, .6, 1.3); s.add(me);
    const come = guest(s, null, { obj: me, unit: 1.0, up: .5, x: 540, y: 620, h: 400, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'FLOW TRADERS', 'Two equal towers #162', 0, 4.1, .4, 2.3, '#9a5cc4');
    const row = i => [(i - 2.5) * .74, 0, .45, 0], TX = .78;
    const tower = (ids, x) => { let y = 0; const out = {}; ids.forEach(i => { out[i] = [x, y, 0, 0]; y += (i + 1) * HU; }); return out; };
    const state = (...parts) => { const o = Object.assign({}, ...parts); return N(6, i => o[i] || row(i)); };
    const T = s.T = { n: ['1', '2', '3', '4', '5'].map(v => w(2, v)).concat(w(2, '6#2')), build: w(3, 'build'), same: w(3, 'same'), use: w(3, 'every'), back: s.u[3].s - .45, add: w(6, 'Add'), sum: w(6, '21'), odd: w(7, 'odd'), split: w(7, 'split'), out: w(7, 'least'), leave: w(8, 'smallest'), twenty: w(8, '20'), ten: w(8, '10'), six: w(9, '6'), four: w(9, '4'), five: w(9, '5'), three: w(9, '3'), two: w(9, '2') };
    T.st = N(6, i => lerp(T.add, T.sum - .35, i / 5));
    const moves = [{ t: T.build, d: .55, hop: .6, P: state(tower([2], -TX), tower([1, 0], TX)) }, { t: T.back, d: .5, hop: .5, P: state() }];
    // one stack of all six, biggest at the bottom
    const order = [5, 4, 3, 2, 1, 0]; order.forEach((_, j) => moves.push({ t: T.st[j], d: .24, hop: .5, P: state(tower(order.slice(0, j + 1), 0)) }));
    moves.push({ t: T.split - .25, d: .6, hop: .4, P: state(tower([5, 4], -TX), tower([3, 2, 1, 0], TX)) }, { t: T.leave, d: .55, hop: .9, P: state(tower([5, 4], -TX), tower([3, 2, 1], TX), { 0: [1.95, 0, .55, 0] }) }, { t: T.ten + .35, d: .5, hop: .5, P: state({ 0: [1.95, 0, .55, 0] }, { 1: [-1.75, 0, .7, 0], 2: [-.9, 0, .9, 0], 3: [0, 0, 1.0, 0], 4: [.9, 0, .9, 0], 5: [-1.9, 0, -.35, 0] }) });
    const out = { 0: [1.95, 0, .55, 0] }, loose = { 1: [-1.75, 0, .7, 0], 2: [-.9, 0, .9, 0], 3: [0, 0, 1.0, 0], 4: [.9, 0, .9, 0], 5: [-1.9, 0, -.35, 0] };
    let L = [], R = []; [[T.six, 5, 0], [T.four, 3, 0], [T.five, 4, 1], [T.three, 2, 1], [T.two, 1, 1]].forEach(([q, i, side]) => { (side ? R : L).push(i); delete loose[i]; moves.push({ t: q - .2, d: .36, hop: .7, P: state(out, { ...loose }, tower(L, -TX), tower(R, TX)) }); });
    const tr = track(N(6, row), moves);
    s.where = t => tr(t);
    s.sfx.push(...T.n.map(t => ({ n: 'pop', t, g: .35 })), ...T.st.map(t => ({ n: 'thud', t: t + .2, g: .25 })), { n: 'wrong', t: T.odd, g: .25 }, { n: 'swoop', t: T.leave, g: .4 }, ...[T.six, T.four, T.five, T.three, T.two].map(t => ({ n: 'click', t: t + .14, g: .6 })), { n: 'slideup', t: T.build, g: .3 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .75, .2], az: 0, el: 14, h: 8.2, fov: 26 }, 1.6], [{ t: T.add - .2 }, { at: [0, 2.85, 0], az: 0, el: 8, h: 17, fov: 26 }, 1.3], [{ t: T.split - .3 }, { at: [0, 1.55, .2], az: 0, el: 12, h: 9.6, fov: 26 }, .9]]);
    return t => { sg.tick(t); const P = tr(t);
      blocks.forEach((o, i) => { const [x, y, z] = P[i]; let up = 0; const k = (t - T.n[i]) / .35; if (k > 0 && k < 1) up = .3 * sin(PI * k); o.position.set(x, y + up, z); o.rotation.z = t > T.st[5] + .2 && t < T.split - .25 ? .018 * sin(t * 6) * (i === 5 ? 0 : 1) : 0; if (o.rotation.z) o.position.x += -o.rotation.z * y; });
      if (t > T.use && t < T.back) [3, 4, 5].forEach(i => blocks[i].rotation.z = .08 * sin(t * 13 + i));
      lit.eyes.forEach(e => e.scale.y = Math.floor(t * 12) % 41 < 2 ? .15 : 1);
      const here = come(t); if (here) { const v = mouth(s, 'o', t); lips.scale.y = .2 + .9 * v; lips.position.y = .33 - .03 * v; lit.visible = false; } else lit.visible = true; };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, W = s.where(t);
    W.forEach(([x, y, z], i) => { const q = cl((t - T.n[i] + .02) / .22); if (q <= 0) return; const p = P([x, y + (i + 1) * HU / 2, z + .3]); const z_ = t > T.add - .1 && t < T.split - .3 ? 26 : 34; k.disc(String(i + 1), p[0], p[1], z_, '#ffffff', { k: q, tc: '#2c1c48' }); });
    const level = (h, x0, x1, c, q) => { const a = P([x0, h * HU, .3]), b = P([x1, h * HU, .3]); k.seg(a[0], a[1], lerp(a[0], b[0], eo(q)), b[1], c, 8, { dash: [22, 14] }); };
    const top = (x, h, str, c, o = {}) => k.tag(str, [x, h * HU + .26, .3], c, { z: 54, ...o });
    if (t > T.build + .5 && t < T.back) { const q = cl((t - T.same) / .35); if (q > 0) { level(3, -1.5, 1.5, 'n', q); top(0, 3, 'same height', 'n', { k: q }); } if (t > T.use) k.tag('spare', [1.1, 2.0, .45], 's', { k: cl((t - T.use) / .25), z: 56 }); }
    if (t > T.st[0] && t < T.split - .2) { let n = 0; [6, 5, 4, 3, 2, 1].forEach((v, j) => { if (t >= T.st[j] + .2) n += v; }); if (n) k.tag(t > T.odd ? '21: odd' : `${n} cm`, [1.55, Math.max(1.2, n * HU - .3), 0], t > T.odd ? 'r' : 'g', { z: 72 }); }
    if (t > T.split + .3 && t < T.leave) { top(-.78, 11, '11', 'r'); top(.78, 10, '10', 'r'); if (t < T.out) k.tag('not equal', [0, 1.4, .3], 'r', { z: 42, k: cl((t - T.split - .3) / .25) }); else { const [x, y, z] = W[0], v = P([x + .36, y + HU / 2, z + .3]), q = cl((t - T.out) / .25); k.tag('one must', v, 'r', { z: 46, al: 'left', dx: 8, dy: -30, k: q }); k.tag('stay out', v, 'r', { z: 46, al: 'left', dx: 8, dy: 30, k: q }); } }
    if (t > T.leave + .5) k.tag('left out', [1.95, HU + .55, .55], 's', { z: 50, k: cl((t - T.leave - .5) / .25) });
    if (t > T.twenty && t < T.ten) k.tag('20 cm left', [1.75, 2.1, 0], 'g', { z: 52, k: cl((t - T.twenty) / .25) });
    if (t > T.ten) { const q = cl((t - T.ten) / .35); level(10, -1.55, 1.55, 'b', q); k.tag('10 cm', [0, 10 * HU + .38, .3], 'b', { z: 62, k: q }); const a = (t > T.six ? 6 : 0) + (t > T.four ? 4 : 0), b = (t > T.five ? 5 : 0) + (t > T.three ? 3 : 0) + (t > T.two ? 2 : 0); if (a) k.tag(String(a), [-1.62, a * HU - .2, .3], a === 10 ? 'n' : 'g', { z: 66 }); if (b) k.tag(String(b), [1.62, b * HU - .2, .3], b === 10 ? 'n' : 'g', { z: 66 }); }
  },
});
// ------------------------------------------------------------------ 25 · mixed up vitamins. Grandad's hand over the bathroom counter: four tablets, a knife, halves to the left and right
const TR = .36, halfGeo = () => { const sh = new THREE.Shape(); sh.moveTo(0, -TR + .03); sh.absarc(0, 0, TR - .03, -PI / 2, PI / 2, true); sh.lineTo(0, -TR + .03); return dent(new THREE.ExtrudeGeometry(sh, { depth: .11, bevelEnabled: true, bevelThickness: .035, bevelSize: .028, bevelSegments: 4, curveSegments: 22 }).rotateX(-PI / 2), .004, 9, 3); };
const KIND = ['C', 'D', 'D', 'C'], KC = { C: '#ff9a2e', D: '#4f9be8' };
const bottle = (letter, c) => { const o = new THREE.Group(); put(o, cyl(.44, .46, 1.0, c, .012, 3), 0, 0, 0); put(o, cyl(.3, .36, .14, c, .008, 2), 0, 1.0, 0); o.cap = put(o, cyl(.33, .33, .22, '#fff4e2', .006, 4), 0, 1.13, 0); const lab = texq(.6, .6, (g, W, H) => { g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, TAU); g.fill(); block(g, letter, 0, H * .08, W, H * .86, { font: 'Lilita', c: '#3a2620' }); }, 0, .52, .485, 0, { cut: true, res: 500 }); o.add(lab); return o; };
F.QQ25 = lesson({
  skin: skinOf('20,62,84'), n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Daily challenges'], step: 12, mood: 'pastel', look: look([.3, .56, .68], [.62, .82, .86]), music: 'lofi*.75', cy: [820, 960, 645], y0: 1000, rowZ: 50, rowH: 64,
  facts: [['2@day', 'daily', '1 C + 1 D', 'g'], ['3@2', 'in his hand', '2 C, 2 D', 'b'], ['4@4', 'days left', '2', 'r']],
  work: [['8@Cut', 'cut all {g|4} tablets in half'], ['9@left', '1 half of each to each side'], ['10@C', 'each side: 2 halves of C', '10@D', ', 2 of D'], ['11@exactly', '= {n|1 C and 1 D} a side']], answer: ['12@tomorrow', 'one side today, one tomorrow'],
  set(s) {
    const w = (n, q) => s.wt(n, q), skin = '#e59a78';
    put(s, rb(16, .5, 12, .1, '#3d7f96', .025, 3), 0, -1.15, 1); put(s, rb(16, 9, .4, .1, '#6fb3bd', .02, 2), 0, 3, -3.9);
    for (let x = -4; x <= 4; x++) for (let y = 0; y < 4; y++) put(s, rb(.92, .92, .1, .1, (x + y) % 2 ? '#8ecbd1' : '#a9dde0', .006, 2 + (x + y + 8) % 3), x * .98, y * .98 - .35, -3.65);
    put(s, cyl(.34, .28, .7, '#f4788c', .012, 5), -2.45, -.9, -1.9); for (const [q, c] of [[-.12, '#ffd23f'], [.12, '#6fd06a']]) { put(s, cyl(.04, .04, .9, c, .004, 2), -2.45 + q, -.4, -1.9).rotation.z = -q; put(s, rb(.14, .2, .1, .04, '#ffffff', .004, 1), -2.45 + q * 1.9, .52, -1.9); }
    // the hand: palm up, fingers away from us, wrist and cardigan coming from below
    put(s, rb(3.45, .42, 2.95, .2, skin, .022, 4), 0, -.21, .05);
    const finger = (x, z, len, ry, r = .34) => { const f = mesh(`fin${[len, r]}`, () => dent(new THREE.CapsuleGeometry(r, len, 8, 20).rotateX(PI / 2), .014, 6, 5), skin); put(s, f, x, -.24, z, 1.12, .7, 1).rotation.y = ry; return f; };
    finger(-1.27, -1.62, .62, .06); finger(-.42, -1.74, .86, .02); finger(.43, -1.73, .8, -.02); finger(1.27, -1.58, .55, -.07); finger(-2.0, .62, .8, .55, .36);
    put(s, rb(2.3, .42, 1.3, .2, skin, .02, 6), 0, -.27, 1.95); put(s, rb(2.75, .62, .7, .25, '#a8577e', .02, 7), 0, -.26, 2.75); put(s, rb(2.9, .75, 2, .3, '#8e4268', .025, 8), 0, -.34, 3.95);
    // tablets: whole, then two halves. The C and D colouring shows only when we are told
    const tabs = KIND.map((kind, i) => { const g = new THREE.Group(); s.add(g); const halves = [0, 1].map(side => { const h = new THREE.Group(), plain = mesh('half', halfGeo, '#fff5dc'), col_ = mesh('half', halfGeo, KC[kind]); if (!side) { plain.rotation.y = PI; col_.rotation.y = PI; } h.add(plain, col_); s.add(h); h.plain = plain; h.col_ = col_; return h; }); const whole = G(...[0, 1].map(side => { const m = mesh('half', halfGeo, '#fff5dc'); m.rotation.y = side ? 0 : PI; m.position.x = side ? -.004 : .004; return m; })); g.add(whole); return { kind, g, whole, halves }; });
    const knife = new THREE.Group(); put(knife, rb(.05, .42, 1.0, .02, '#dfe6f0', .002, 1), 0, .21, 0); put(knife, rb(.16, .22, .62, .08, '#e0453a', .006, 3), 0, .36, .78); s.add(knife);
    const bot = [bottle('C', KC.C), bottle('D', KC.D)]; bot.forEach(o => s.add(o));
    // grandad, for the last line
    const gp = person({ skin: '#eeb08a', top: '#8e4268', hair: '#eceaf2', style: 9, sd: 3 }); for (const q of [-1, 1]) { put(gp, ball(.17, '#eceaf2', .06, 2), q * .31, 1.55, -.05); const rim = mesh('rim25', () => new THREE.TorusGeometry(.105, .018, 8, 28), '#4a3550'); put(gp, rim, q * .13, 1.49, .36); put(gp, ball(.085, '#f6f4fb', .05, 3), q * .09, 1.315, .31, 1.3, .55, .6).rotation.z = q * -.28; put(gp, rb(.17, .055, .06, .025, '#f6f4fb', .006, 2), q * .13, 1.65, .31).rotation.z = q * -.12; } put(gp, rb(.07, .02, .02, .008, '#4a3550', .001, 1), 0, 1.5, .37); gp.arm(-1, -.2, .72, .42); gp.arm(1, .3, .96, .45); const orange = put(gp, ball(.24, '#ff9420', .012, 4), .34, 1.16, .52); put(gp, rb(.14, .03, .08, .012, '#4f9a3a', .003, 1), .4, 1.41, .52).rotation.z = .5; s.add(gp);
    const come = guest(s, null, { obj: gp, unit: .68, up: 1.42, x: 500, y: 620, h: 290, roll: -.03, sfx: 'boing' });
    const sg = signIn(s, 'HSBC', 'Mixed up vitamins #25', 0, 4.2, .6, 2.3, '#e0453a');
    const T = s.T = { c: w(2, 'C'), d: w(2, 'D'), tip: w(3, 'tipped'), same: w(3, 'same'), last: w(4, '4'), days: w(4, 'today'), days2: w(4, 'tomorrow'), away: s.u[5].e - .2, tell: w(7, 'tell'), need: w(7, 'need'), cut: w(8, 'Cut'), left: w(9, 'left'), right: w(9, 'right'), four: w(10, '4'), C: w(10, 'C'), D: w(10, 'D'), join: w(11, 'halves'), each: w(11, 'exactly'), all: w(12, 'half'), today: w(12, 'today'), tom: w(12, 'tomorrow') };
    T.K = N(4, i => lerp(T.cut + .05, s.u[7].e + .05, i / 3));
    const Z = i => (i - 1.5) * .76, SPOT = [[-.55, -.55], [.55, -.42], [-.48, .55], [.6, .62]];
    s.sfx.push({ n: 'pop', t: T.c, g: .4 }, { n: 'pop', t: T.d, g: .4 }, ...N(4, i => ({ n: 'click', t: T.tip + .2 + i * .17 + .4, g: .6 })), { n: 'swish', t: T.same, g: .4 }, ...T.K.map(t => ({ n: 'slidedown', t: t - .12, g: .3 })), { n: 'swish', t: T.left, g: .5 }, { n: 'swish', t: T.right, g: .5 }, { n: 'ding', t: T.C, g: .3 }, { n: 'ding', t: T.D, g: .3 }, { n: 'click', t: T.join + .6, g: .7 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .25, -.6], az: 0, el: 46, h: 9.2, fov: 28 }, 1.6], [{ t: T.away }, { at: [0, 0, -.05], az: 0, el: 66, h: 8.3, fov: 28 }, 1.4]]);
    return t => { sg.tick(t);
      // bottles: stand at the back, one tablet each, tip two each, then go
      bot.forEach((o, b) => { const x = b ? 1.15 : -1.15, q = eio((t - T.tip) / .35) * (1 - eio((t - T.tip - 1.15) / .4)), one = b ? T.d : T.c, hop = (t - one) / .35, shake = t > T.last && t < T.last + .8 ? sin(t * 22) * .12 : 0; o.position.set(x, -.3 + (hop > 0 && hop < 1 ? .25 * sin(PI * hop) : 0) + q * .55 + 7 * ei((t - T.away) / 1), lerp(-2.75, -1.9, q)); o.rotation.set(q * 1.95, 0, shake); o.cap.visible = !(t > T.tip && t < T.tip + 1.6); o.visible = t < T.away + 1; });
      tabs.forEach((tb, i) => { const b = tb.kind === 'C' ? 0 : 1, fall = (t - T.tip - .3 - [0, 1, 2, 3][i] * .17) / .4, [sx, sz] = SPOT[i];
        // before the cut: land in a jumble, swap about until nobody could tell, then line up
        let p = [sx, .0, sz]; const mix = eio((t - T.same) / .8); if (mix > 0) { const [ex, ez] = SPOT[3 - i], a = sin(PI * mix); p = [lerp(sx, ex, mix) + a * (i % 2 ? .35 : -.35), 0, lerp(sz, ez, mix)]; } const line = eio((t - T.need) / .6); p = [lerp(p[0], 0, line), 0, lerp(p[2], Z(i), line)];
        const cutAt = T.K[i], whole = t < cutAt; tb.g.visible = fall > 0 && whole; if (tb.g.visible) { const k = cl(fall); tb.g.position.set(lerp(b ? 1.0 : -1.0, p[0], k), p[1] + 1.5 * (1 - ei(k)), lerp(-1.6, p[2], k)); tb.g.rotation.y = 0; const c = (t - (b ? T.d : T.c)) / .1; }
        tb.halves.forEach((h, side) => { const sg_ = side ? 1 : -1; h.visible = !whole; if (whole) return; const gap = .05 * eo((t - cutAt) / .15), go = eio((t - (side ? T.right : T.left) - i * .08) / .6); let x = sg_ * (gap + go * 1.05), z = Z(i), ry = 0, y = .3 * sin(PI * go);
          // two halves of one letter make a whole one: C at the top of each side, D below
          const j = eio((t - T.join) / .7); if (j > 0) { const second = i === 3 || i === 2, zz = b ? .72 : -.72, xx = sg_ * 1.12 + (second ? -sg_ * .006 : sg_ * .006); x = lerp(x, xx, j); z = lerp(z, zz, j); ry = second ? PI * j : 0; y += (second ? .5 : 0) * sin(PI * j); }
          h.position.set(x, y, z); h.rotation.y = ry; const c = t > (b ? T.D : T.C); h.col_.visible = c; h.plain.visible = !c; }); });
      let kv = false; T.K.forEach((q, i) => { const k = (t - q + .25) / .4; if (k > 0 && k < 1) { kv = true; const down = k < .62 ? ei(k / .62) : 1 - eo((k - .62) / .38); knife.position.set(0, lerp(.8, .02, down), Z(i)); knife.rotation.x = .1 * (1 - down); } }); knife.visible = kv;
      // the pill pots show themselves for a moment on the first line of the facts
      s.one = [T.c, T.d];
      const here = come(t); if (here) { gp.talk(mouth(s, 'g', t)); orange.position.y = 1.16 + .03 * abs(sin(t * 5)); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, Z = i => (i - 1.5) * .76;
    if (t > T.c && t < T.tip) { k.tag('1 a day', [-1.15, 1.45, -2.75], 'g', { k: cl((t - T.c) / .25), z: 56 }); if (t > T.d) k.tag('1 a day', [1.15, 1.45, -2.75], 'b', { k: cl((t - T.d) / .25), z: 56 }); }
    if (t > T.tip + 1.2 && t < T.last) { k.tag(t > T.same ? 'all look the same' : '2 of C, 2 of D', [0, .3, 1.35], t > T.same ? 'r' : 'w', { k: cl((t - T.tip - 1.2) / .25), z: 62 }); }
    if (t > T.last && t < T.away) { k.tag('the last 4', [0, .3, -1.25], 'r', { k: cl((t - T.last) / .25), z: 62 }); if (t > T.days && t < s.M.q) k.tag('today: 1 C, 1 D', [-.95, .3, 1.45], 'g', { k: cl((t - T.days) / .25), z: 46 }); if (t > T.days2 && t < s.M.q) k.tag('tomorrow: 1 C, 1 D', [.95, .3, 1.95], 'b', { k: cl((t - T.days2) / .25), z: 46 }); }
    // which is which? nobody knows
    if (t > T.tell && t < T.need + .1) [[-.55, -.55], [.55, -.42], [-.48, .55], [.6, .62]].forEach((p, i) => { const q = [[-.55, -.55], [.55, -.42], [-.48, .55], [.6, .62]][i]; const v = P([q[0], .2, q[1]]); k.disc('?', v[0], v[1], 36, 'r', { k: cl((t - T.tell - i * .08) / .2), tc: '#ffffff' }); });
    const side = x => x < 0 ? -1.3 : 1.3;
    if (t > T.left + .5 && t < T.join) [-1, 1].forEach(sg => { if (sg > 0 && t < T.right + .5) return; if (t > T.four) N(4, i => i).forEach(i => { const v = P([sg * 1.72, .2, Z(i)]); k.disc(String(i + 1), v[0], v[1], 28, '#fff4e2', { k: cl((t - T.four - i * .1) / .2), tc: '#54291d' }); }); });
    // letters on the halves once they are told apart
    if (t > T.C && t < T.join) KIND.forEach((kind, i) => { if (kind === 'D' && t < T.D) return; [-1, 1].forEach(sg => { const v = P([sg * 1.27, .2, Z(i)]); k.disc(kind, v[0], v[1], 34, '#ffffff', { k: cl((t - (kind === 'C' ? T.C : T.D)) / .2), tc: kind === 'C' ? '#c25d00' : '#1d5fae' }); }); });
    if (t > T.join + .65) [-1, 1].forEach(sg => { [['C', -.72], ['D', .72]].forEach(([kind, z]) => { const v = P([sg * 1.12, .22, z]); k.disc(kind, v[0], v[1], 50, '#ffffff', { k: cl((t - T.join - .65) / .2), tc: kind === 'C' ? '#c25d00' : '#1d5fae' }); }); });
    if (t > T.join + .65 && t < T.today) { [-1, 1].forEach(sg => k.tag('1 C + 1 D', [sg * 1.12, .2, 0], 'n', { k: cl((t - (t > T.each ? T.each : T.join + .65)) / .25), z: 54 })); }
    if (t > T.today) { k.tag('TODAY', [-1.12, .2, 0], 'g', { k: cl((t - T.today) / .25), z: 66 }); if (t > T.tom) k.tag('TOMORROW', [1.12, .2, 0], 'b', { k: cl((t - T.tom) / .25), z: 62 }); }
  },
});
// ------------------------------------------------------------------ 43 · sweets in piles. The sweet shop counter: 15 sweets, one lifted off each pile, again and again, until 5 4 3 2 1 stays put
const SW = .19, PX = (j, n) => (j - (n - 1) / 2) * .68, SCOL = ['#ff4f6d', '#ffb52e', '#54c65a', '#3fa0ff', '#b96ae0'];
const round = P => { const took = [], next = P.map(p => { const q = [...p]; took.push(q.pop()); return q; }).filter(q => q.length); return { took, piles: [...next, took].sort((a, b) => b.length - a.length) }; };
const pose = piles => { const o = []; piles.forEach((p, j) => p.forEach((id, i) => o[id] = [PX(j, piles.length), i * SW, 0, 0])); return o; };
const five = P => P.map(p => p.length).join() === '5,4,3,2,1';
const sweet = i => { const o = new THREE.Group(), c = SCOL[i % 5]; put(o, ball(.25, c, .025, i % 4 + 1), 0, .1, 0, 1.1, .42, 1); for (const q of [-1, 1]) put(o, ball(.085, c, .05, 2), q * .3, .1, 0, .7, .6, 1); put(o, ball(.06, '#ffffff', 0, 1), -.09, .185, .1, 1.3, .3, .7); return o; };
F.QQ43 = lesson({
  skin: skinOf('96,30,70'), n: 14, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Timed OA prep'], step: 12, mood: 'pastel', look: look([.98, .66, .78], [1, .86, .88]), music: 'waltz*.65', cy: [830, 960, 655], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@15', 'sweets', '15', 'g'], ['3@one', 'take', '1 from each pile', 'b'], ['3@new', 'they make', 'a new pile', 'n']],
  work: [['7@14', '14,1 → 13,2 → 12,2,1'], ['8@5', 'try {g|5,4,3,2,1}'], ['9@4', 'take 5, ', '10@new', 'add 5: same again'], ['11@15', 'any start with 15 ends here']], answer: ['12@5', '5, 4, 3, 2, 1'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, 12, .3, .1, '#f7a8c0', .02, 2), 0, 4, -2.6); for (let i = -6; i <= 6; i++) put(s, rb(.4, 12, .1, .05, '#fff0ee', .01, 2 + (i + 6) % 3), i * .84, 4, -2.42);
    put(s, rb(16, .5, 7, .1, '#8b3f70', .022, 3), 0, -.5, .9); put(s, rb(5.6, .14, .9, .06, '#c98a52', .012, 6), 0, 3.95, -1.95);
    const rn = rng('jars43'); [-1.9, -.65, .65, 1.9].forEach((x, i) => { put(s, cyl(.34, .36, .66, '#d8f0f6', .006, i + 1), x, 4.02, -1.9); put(s, cyl(.24, .28, .16, ['#e0453a', '#3fa0ff', '#54c65a', '#ffb52e'][i], .006, 2), x, 4.68, -1.9); for (let j = 0; j < 9; j++) put(s, ball(.1, SCOL[(i + j) % 5], .03, j % 3 + 1), x - .2 + .2 * (j % 3), 4.14 + .17 * Math.floor(j / 3), -1.55 + .02 * rn()); });
    for (const x of [-2.35, 2.35]) { put(s, cyl(.05, .05, 1.3, '#fff4e2', .003, 1), x, -.2, -1.0); const c = put(s, cyl(.42, .42, .16, '#ffb52e', .012, 3), x, 1.3, -1.0); c.rotation.x = PI / 2; put(s, ball(.22, '#ff4f6d', .02, 2), x, 1.3, -.84, 1, 1, .35); }
    // the plate
    put(s, cyl(2.3, 2.1, .14, '#37b8b0', .012, 4), 0, -.19, .05, 1, 1, .42); put(s, cyl(2.08, 2.08, .04, '#e8fbf6', .006, 5), 0, -.065, .05, 1, 1, .4);
    const SS = N(15, i => { const o = sweet(i); s.add(o); return o; });
    const T = s.T = { one: w(2, '15'), take: w(3, 'take'), make: w(3, 'make'), again: w(4, 'again'), again2: w(4, 'again#2'), back: s.u[4].s - .6, r1: w(7, '14'), r2: w(7, '13'), r3: w(7, '12'), never: w(8, 'one'), nums: ['5', '4', '3', '2', '1'].map(v => w(8, v)), lift: w(9, 'Take'), drop: ['4', '3', '2', '1', 'nothing'].map(v => w(9, v)), hold: w(10, 'holding'), neu: w(10, 'new'), same: w(10, 'back'), all: w(11, 'always'), start: w(11, 'matter'), ans: ['5', '4', '3', '2', '1'].map(v => w(12, v)) };
    const moves = [], states = []; const go = (t0, piles, d, hop, labels = true) => { moves.push({ t: t0, d, hop, P: pose(piles) }); states.push({ t: t0 + d * .75, n: labels ? piles.map(p => [p.length, PX(piles.indexOf(p), piles.length)]) : [] }); };
    const one = [N(15, i => i)]; states.push({ t: T.one, n: [[15, 0]] });
    let P = one; // shown once, while the rule is told
    P = round(P).piles; go(T.take, P, .8, .5); P = round(P).piles; go(T.again, P, .45, .4); P = round(P).piles; go(T.again2, P, .45, .4);
    go(T.back, one, .5, .4); P = one; [T.r1, T.r2, T.r3].forEach(q => { P = round(P).piles; go(q - .35, P, .45, .5); });
    // faster and faster until nothing changes
    const seq = []; while (!five(P) && seq.length < 40) { P = round(P).piles; seq.push(P); }
    { const a = s.u[7].s, b = T.nums[0] - .15, W_ = seq.map((_, i) => Math.pow(.86, i)), S = W_.reduce((x, y) => x + y, 0); let q = a; seq.forEach((p, i) => { const d = (b - a) * W_[i] / S; go(q, p, d * .9, .3, i === seq.length - 1); s.sfx.push({ n: 'click', t: q, g: .35 }); q += d; }); }
    // one from each, held up in a row, then they are the new pile of five
    const F5 = P, left = F5.map(p => p.slice(0, -1)), held = F5.map(p => p[p.length - 1]);
    { const at = pose(F5); held.forEach((id, j) => at[id] = [PX(j, 5) * .8, 2.0, .2, 0]); moves.push({ t: T.lift, d: .55, hop: .25, P: at }); states.push({ t: T.lift + .4, n: left.map((p, j) => [p.length, PX(j, 5)]) }); }
    P = [held, ...left.filter(p => p.length)]; go(T.neu, P, .7, .3);
    // a different start altogether
    const other = [N(8, i => i), N(7, i => i + 8)]; go(T.start - .25, other, .5, .6); P = other; const seq2 = []; while (!five(P) && seq2.length < 40) { P = round(P).piles; seq2.push(P); }
    { const a = T.start + .7, b = s.u[11].s - .15, d = (b - a) / seq2.length; seq2.forEach((p, i) => { go(a + i * d, p, d * .9, .3, i === seq2.length - 1); s.sfx.push({ n: 'click', t: a + i * d, g: .3 }); }); }
    states.sort((a, b) => a.t - b.t); s.states = states;
    const tr = track(pose(one), moves);
    // the kid with full cheeks, for the last line
    const kid = person({ skin: '#f6c6a0', top: '#f2b632', hair: '#a8462a', style: 2, sd: 5 }); const cheeks = [-1, 1].map(q => put(kid, ball(.17, '#f3b494', .02, 3), q * .24, 1.31, .17, 1.15, 1, .95)); kid.lips.position.z = .34; kid.arm(-1, -.2, .72, .42); kid.arm(1, .3, .9, .45); put(kid, sweet(0), .34, 1.0, .55).rotation.x = .9; put(kid, ball(.04, '#7a3418', .02, 2), .11, 1.2, .345, 1.4, .8, .5); s.add(kid);
    const come = guest(s, null, { obj: kid, unit: .68, up: 1.42, x: 540, y: 610, h: 300, roll: .05, sfx: 'boing' });
    const sg = signIn(s, 'TOWER RESEARCH CAPITAL', 'Sweets in piles #43', 0, 4.1, .9, 2.5, '#ff4f6d');
    s.sfx.push(...[T.take, T.again, T.again2, T.r1 - .35, T.r2 - .35, T.r3 - .35].map(t => ({ n: 'swish', t, g: .35 })), { n: 'slide', t: T.back, g: .3 }, ...T.nums.map(t => ({ n: 'pop', t, g: .35 })), { n: 'swoop', t: T.lift, g: .4 }, { n: 'thud', t: T.neu + .55, g: .4 }, { n: 'coin', t: T.same, g: .4 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 1.05, 0], az: 0, el: 13, h: 9.4, fov: 26 }, 1.6]]);
    return t => { sg.tick(t); const Q = tr(t); SS.forEach((o, i) => { const [x, y, z] = Q[i]; o.position.set(x, y, z); o.rotation.y = .5 * sin(i * 2.3); });
      const here = come(t); if (here) { const v = mouth(s, 'k', t), chew = .5 + .5 * sin(t * 9); kid.talk(v * .8); cheeks.forEach((c, i) => c.scale.set(1.15 + .1 * chew * (i ? 1 : -.4), 1 + .08 * chew, .95)); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    if (t < T.one) return;
    let cur = null; s.states.forEach(q => { if (t >= q.t) cur = q; }); if (!cur) return;
    const five_ = cur.n.length === 5 && cur.n.every(([n], j) => n === 5 - j);
    const moving = t > s.u[7].s && t < T.nums[0];
    cur.n.forEach(([n, x], j) => { const p = P([x, -.06, .95]); let c = '#fff4e2', tc = '#54291d'; const lit = a => a.reduce((r, q, i) => t >= q && t < q + .35 ? i : r, -1); if (five_ && !moving && t > T.nums[0] - .1) { c = 'g'; tc = '#ffffff'; if (lit(T.nums) === j || lit(T.ans) === j) c = 'n'; } const hide = five_ && t > T.nums[0] - .3 && t < s.u[7].e && t < T.nums[j]; if (!hide) k.disc(String(n), p[0], p[1] + 26, lit(T.nums) === j || lit(T.ans) === j ? 58 : 46, c, { tc }); });
    const tall = cur.n.some(([n]) => n > 9); const head = (str, c, z = 62) => k.tag(str, tall ? [835, 420] : [540, 372], c, { z: tall ? Math.min(z, 56) : z });
    if (t < T.take) head('15 sweets', 'g', 72); else if (t < T.back) head(t < T.make ? '1 from each pile' : t < T.again ? 'a new pile' : 'and again', 'b'); else if (t > T.r1 - .3 && t < s.u[7].s) { const n = [T.r1, T.r2, T.r3].filter(q => t >= q - .2).length; head(`round ${n}`, 'g'); }
    else if (moving) head('keep going...', 'g'); else if (t >= T.nums[0] && t < T.lift) head('never changes', 'n');
    else if (t >= T.lift && t < T.neu) head(t < T.hold ? '1 from each' : 'holding 5', 'b'); else if (t >= T.neu && t < T.all) head(t < T.same ? 'new pile of 5' : 'back where we started', 'n', 56); else if (t >= T.all && t < T.start - .2) head('always ends here', 'n'); else if (t >= T.start - .2 && t < s.u[11].s - .1) head('a different start', 'b'); else if (t >= s.u[11].s - .1) head('5, 4, 3, 2, 1', 'n', 72);
    if (t > T.drop[4] && t < T.neu) { const p = P([PX(4, 5), -.06, .95]); k.disc('0', p[0], p[1] + 26, 46, '#fff4e2', { tc: '#a0674c' }); }
  },
});
export default F;
