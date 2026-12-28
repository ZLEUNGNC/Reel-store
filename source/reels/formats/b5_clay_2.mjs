// Clay: a wobbly cafe table, chocolate with a chilli square, six pancakes. Runs on core/lesson.mjs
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
// ------------------------------------------------------------------ 421 · wobbly table. A cafe terrace at sunset: a bumpy floor cut open, two diagonal pairs of legs, a height column for each pair
const RT = 1.2, FB = .36, FA = .17, LL = 1.55, OR = '#ff8a1f', BL = '#2f7fe0';
const floorY = (x, z) => { const r = Math.hypot(x, z), a = Math.atan2(z, x), q = Math.min(1, r / RT) ** 2; return FB + q * (FA * cos(2 * a) + .045 * cos(3 * a + 1) + .04 * sin(a)); };
const floorMesh = () => { const NR = 16, NA = 96, R = 1.5, pos = [], idx = []; for (let i = 0; i <= NR; i++) for (let j = 0; j <= NA; j++) { const r = R * i / NR, a = TAU * j / NA, x = r * cos(a), z = r * sin(a); pos.push(x, floorY(x, z), z); } const id = (i, j) => i * (NA + 1) + j; for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) idx.push(id(i, j), id(i, j + 1), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i + 1, j)); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const sp = [], si = []; for (let j = 0; j <= NA; j++) { const a = TAU * j / NA, x = R * cos(a), z = R * sin(a); sp.push(x, floorY(x, z), z, x, -.3, z); } for (let j = 0; j < NA; j++) { const k = j * 2; si.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); } const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); h.setIndex(si); h.computeVertexNormals();
  return G(new THREE.Mesh(g, mat('#c9b49a', { smooth: true, side: THREE.DoubleSide })), new THREE.Mesh(h, mat('#8a5a40', { smooth: true, side: THREE.DoubleSide }))); };
F.QQ421 = lesson({
  skin: skinOf('90,36,40'), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], step: 12, mood: 'pastel', look: look([.97, .62, .42], [1, .82, .6]), music: 'waltz*.6', cy: [820, 960, 625], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@3', 'legs down', '3 of 4', 'r'], ['3@steps', 'floor', 'bumpy, no steps', 'g'], ['4@turning', 'you can', 'turn it', 'b']],
  work: [['6@Add', 'add the floor under each pair'], ['7@same', 'same total = steady'], ['8@swapped', 'quarter turn: the pairs swap'], ['10@same', 'in between: {n|exactly equal}']], answer: ['11@yes', 'yes, within a quarter turn'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(20, .5, 14, .1, '#b9684a', .02, 3), 0, -.6, 0); put(s, rb(20, 12, .4, .1, '#e8936a', .025, 2), 0, 4, -4.2);
    for (let i = -5; i <= 5; i++) put(s, rb(.72, .55, 1.0, .12, i % 2 ? '#fff0d8' : '#d8433a', .012, i + 7), i * .7, 4.15, -3.6).rotation.x = .35;
    for (const x of [-1.9, 1.9]) { put(s, rb(1.5, 1.9, .14, .08, '#5a2f2a', .012, 4), x, 2.45, -4.0); put(s, rb(1.25, 1.65, .1, .05, '#ffd98a', .006, 5), x, 2.45, -3.92); put(s, rb(.08, 1.65, .08, .03, '#5a2f2a', .003, 2), x, 2.45, -3.85); }
    for (let i = 0; i < 13; i++) put(s, ball(.08, i % 3 ? '#ffe27a!' : '#fff3c4!', 0, 1), -3 + i * .5, 5.0 - .25 * sin(PI * ((i % 4) / 4)), -3.0);
    for (const x of [-2.5, 2.5]) { put(s, cyl(.3, .22, .45, '#c8603a', .012, 3), x, -.35, -1.9); put(s, ball(.42, '#4f9a4a', .09, 4), x, .42, -1.9); }
    s.add(floorMesh());
    // the table: a top that follows the four feet
    const top = new THREE.Group(), slab = rb(RT * 1.5, .17, RT * 1.5, .07, '#b9773f', .012, 2); slab.rotation.y = PI / 4; top.add(slab); const cup = put(top, cyl(.17, .13, .3, '#fff6e6', .006, 3), -.12, .09, -.1); put(cup, cyl(.13, .13, .03, '#5a3020', .002, 1), 0, .29, 0); put(top, cyl(.3, .3, .05, '#f4788c', .005, 2), -.12, .06, -.1); s.add(top);
    const legs = N(4, k => { const g = new THREE.Group(), wood = cyl(.085, .085, 1, '#8a5030', .004, k + 1), col_ = cyl(.105, .105, 1, k % 2 ? BL : OR, .004, k + 1), foot = ball(.13, '#4a2a1c', .02, k + 2); g.add(wood, col_, foot); s.add(g); return { g, wood, col_, foot }; });
    // the two height columns, each made of the two floor heights under its pair
    const CX = [-1.9, 1.9], CZ = .5, CB = -.3, SC_ = 1.9;
    const bases = []; const cols = N(2, p => { const base = put(s, rb(.72, .14, .72, .05, p ? BL : OR, .006, 2 + p), CX[p], CB - .05, CZ); bases.push(base); return N(2, j => { const m = rb(.52, 1, .52, .09, j ? (p ? '#7db6f5' : '#ffbd63') : (p ? BL : OR), .006, 3 + j + p * 2); s.add(m); return m; }); });
    const marble = ball(.15, '#e0453a', .01, 2); s.add(marble);
    const step = rb(.62, .4, .5, .03, '#9a9aa8', .004, 1); s.add(step);
    const arc = N(24, i => { const a = PI / 2 * i / 23, m = ball(.055, '#ffd23f!', 0, 1); m.position.set(1.47 * cos(a), floorY(1.47 * cos(a), 1.47 * sin(a)) + .06, 1.47 * sin(a)); s.add(m); return m; });
    const me = person({ skin: '#c98a5e', top: '#2c2a3a', hair: '#2a1a16', style: 2, sd: 4 }); put(me, rb(.2, .62, .05, .02, '#f7f3ea', .003, 1), 0, .6, .22); for (const q of [-1, 1]) put(me, ball(.07, '#d8433a', .01, 2), q * .075, .9, .26, 1.2, .8, .6); me.arm(-1, -.36, .72, .42); me.arm(1, .2, .82, .5); for (let i = 0; i < 3; i++) { const m = G(), disc = (rad, c, z) => { put(m, cyl(rad, rad, .03, c, .002, i + 1), 0, 0, z).rotation.x = PI / 2; }; disc(.19, '#b4453a', 0); disc(.155, '#e2b877', .012); disc(.05, '#b4453a', .024); m.position.set(-.04 + i * .25, .9 + .07 * (i % 2), .52 + i * .05); me.add(m); } s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 610, h: 300, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'JANE STREET', 'Wobbly table #421', 0, 4.5, .4, 2.3, '#d8433a');
    const T = s.T = { wob: w(2, 'wobbling'), three: w(2, '3'), one: w(2, 'one'), bump: w(3, 'bumpy'), steps: w(3, 'steps'), turning: w(4, 'turning'), pairs: w(6, 'pairs'), corner: w(6, 'corner'), add: w(6, 'Add'), under: w(6, 'under'), same: w(7, 'same'), higher: w(7, 'higher'), turn: w(8, 'turn'), swapped: w(8, 'swapped'), other: w(8, 'other'), jump: w(9, 'jump'), slide: w(9, 'slide'), mid: w(10, 'middle'), eq: w(10, 'same'), yes: w(11, 'yes'), quarter: w(11, 'quarter') };
    s.theta = t => { let d = 0; const k = (t - T.turning) / 1.3; if (k > 0 && k < 1) d = 24 * sin(PI * k); d += 90 * eio((t - T.turn) / Math.max(.9, T.swapped - T.turn)); d -= 90 * eio((t - s.u[8].s + .1) / .55); d += 45 * eio((t - T.slide) / Math.max(1.2, T.eq - T.slide)); return d * PI / 180; };
    // the four feet: two on the higher diagonal rest on the floor, one of the others touches, one is in the air
    s.table = t => { const th = s.theta(t); const F4 = N(4, k => { const a = th + k * PI / 2, x = RT * cos(a), z = RT * sin(a); return { x, z, h: floorY(x, z) }; }); let wob = 1; const u = (t - T.wob) / 1.5; if (u > 0 && u < 1) wob = Math.max(-1, Math.min(1, 1.7 * cos(u * PI * 6))); const b = (t - T.eq - .2) / .7; if (b > 0 && b < 1) wob = 1;
      const SA = F4[0].h + F4[2].h, SB = F4[1].h + F4[3].h, hi = SA >= SB ? 0 : 1, lo = 1 - hi, c = (hi ? SB : SA) / 2, a = F4[lo].h, d = F4[lo + 2].h, sl = (a - d) / 2 + wob * (c - (a + d) / 2); F4[hi].y = F4[hi].h; F4[hi + 2].y = F4[hi + 2].h; F4[lo].y = c + sl; F4[lo + 2].y = c - sl; return { F4, SA, SB, th }; };
    s.colTop = (p, t) => { const q = s.table(t); return CB + .02 + SC_ * (p ? q.SB : q.SA); };
    s.sfx.push({ n: 'thud', t: T.wob + .2, g: .4 }, { n: 'thud', t: T.wob + .7, g: .35 }, { n: 'thud', t: T.wob + 1.2, g: .3 }, { n: 'pop', t: T.three, g: .4 }, { n: 'wrong', t: T.one, g: .2 }, { n: 'swoop', t: T.bump, g: .35 }, { n: 'click', t: T.pairs, g: .6 }, { n: 'slideup', t: T.add, g: .4 }, { n: 'creak', t: T.turn, g: .45 }, { n: 'creak', t: T.slide, g: .45 }, { n: 'ding', t: T.eq, g: .45 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 1.0, 0], az: -18, el: 24, h: 7.5, fov: 28 }, 1.6], [{ t: T.pairs - .4 }, { at: [0, .95, 0], az: -12, el: 27, h: 9.5, fov: 28 }, 1.0]]);
    const V = new THREE.Vector3(), M4 = new THREE.Matrix4();
    return t => { sg.tick(t); const { F4, th } = s.table(t);
      const Tp = F4.map(f => V3(f.x, f.y + LL, f.z)); const ex = Tp[0].clone().sub(Tp[2]).normalize(), v = Tp[1].clone().sub(Tp[3]), ez = v.sub(ex.clone().multiplyScalar(v.dot(ex))).normalize(), ey = V.copy(ez).cross(ex); top.quaternion.setFromRotationMatrix(M4.makeBasis(ex, ey, ez)); top.position.copy(Tp[0]).add(Tp[2]).multiplyScalar(.5); top.scale.setScalar(1);
      const col = t >= T.pairs; legs.forEach((L, k) => { const f = F4[k]; L.wood.visible = !col; L.col_.visible = col; for (const m of [L.wood, L.col_]) { m.position.set(f.x, f.y, f.z); m.scale.y = LL; } L.foot.position.set(f.x, f.y + .05, f.z); });
      bases.forEach(b => b.visible = t >= T.add - .2); cols.forEach((seg, p) => { let y = CB + .02; seg.forEach((m, j) => { const f = F4[p + j * 2], h = SC_ * f.h, q = eio((t - T.add - j * .25 - p * .1) / .6); m.visible = t >= T.add + j * .25 + p * .1; const x = lerp(f.x, CX[p], q), z = lerp(f.z, CZ, q), by = lerp(f.y, y, q) + .7 * sin(PI * q), sc = lerp(.35, 1, q); m.scale.set(sc, h - .015, sc); m.position.set(x, by + h / 2, z); y += h; }); });
      const mk = (t - T.bump) / Math.max(1.2, T.steps - T.bump); marble.visible = mk > 0 && t < s.u[3].s; if (marble.visible) { const a = -.3 + mk * 4.2, x = 1.45 * cos(a), z = 1.45 * sin(a); marble.position.set(x, floorY(x, z) + .15, z); }
      const sk = eo((t - T.steps + .35) / .25) - eio((t - s.u[3].s + .1) / .3); step.visible = sk > .02; step.position.set(.95, floorY(.95, .95) - .25 + .4 * sk, 1.02);
      arc.forEach((m, i) => m.visible = t > T.quarter + i * .025);
      const here = come(t); if (here) me.talk(mouth(s, 'w', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, q = s.table(t), F4 = q.F4;
    const foot = i => P([F4[i].x, F4[i].y + .1, F4[i].z]);
    if (t > T.three && t < T.bump) { [0, 2, 3].forEach((i, j) => { const p = foot(i); k.disc(String(j + 1), p[0], p[1] + 26, 34, 'n', { k: cl((t - T.three - j * .14) / .2), tc: '#ffffff' }); }); }
    if (t > T.one && t < T.bump) { const e = cl((t - T.one) / .25), f = F4[1], a = P([f.x, f.y, f.z]), b = P([f.x, f.h, f.z]); k.seg(b[0] - 45, b[1], b[0] + 45, b[1], 'r', 8, { a: e }); k.seg(a[0], a[1], b[0], b[1], 'r', 8, { a: e, dash: [12, 10] }); k.tag('in the air', [a[0] - 200, (a[1] + b[1]) / 2], 'r', { k: e, z: 54 }); }
    if (t > T.steps && t < s.u[3].s) { const p = P([.95, floorY(.95, .95) + .2, 1.3]); k.cross(p[0], p[1], 55, 'r', cl((t - T.steps - .15) / .35)); k.tag('no steps', [p[0], p[1] + 110], 'r', { k: cl((t - T.steps - .25) / .3), z: 52 }); }
    // the pairs, corner to corner, drawn over the top of the table
    if (t > T.corner - .1) [0, 1].forEach(p => k.line([F4[p].x, F4[p].y + LL + .12, F4[p].z], [F4[p + 2].x, F4[p + 2].y + LL + .12, F4[p + 2].z], p ? '#2f7fe0' : '#ff8a1f', 12, { k: cl((t - T.corner - p * .25 + .1) / .35) }));
    if (t > T.add + .7) { const top = p => P([p ? 1.9 : -1.9, s.colTop(p, t), .5]), A = top(0), B = top(1);
      const level = Math.abs(q.SA - q.SB) < .012, hi = q.SA > q.SB ? 0 : 1;
      [A, B].forEach((c, p) => k.tag(level ? 'equal' : p === hi ? 'higher' : 'lower', [c[0], c[1] - 52], level ? 'n' : p === hi ? 'g' : 's', { z: 48, k: cl((t - (p ? T.same : T.same) + .3) / .25) }));
      if (t > s.u[8].s && !level) { const x0 = A[0], x1 = B[0], lo = hi ? A : B, up = hi ? B : A, y = up[1]; k.seg(up[0], y, lo[0], y, 'w', 5, { dash: [16, 12] }); k.seg(lo[0], y, lo[0], lo[1], 'r', 10); if (t < T.mid && !(t > T.jump && t < T.slide)) k.tag('difference', [(x0 + x1) / 2, P([0, .7, 0])[1]], 'r', { z: 50 }); }
      if (level && t > T.eq) { k.seg(A[0], A[1], lerp(A[0], B[0], eo((t - T.eq) / .4)), lerp(A[1], B[1], eo((t - T.eq) / .4)), 'n', 10, { dash: [22, 14] }); }
      if (level && t > T.eq + .3) F4.forEach((f, i) => { const p = foot(i); k.tick(p[0], p[1] + 30, 24, 'n', cl((t - T.eq - .3 - i * .08) / .25)); }); }
    if (t > T.turn && t < s.u[8].s - .1) k.tag('quarter turn', [540, P([0, .7, 0])[1]], 'b', { k: cl((t - T.turn) / .25), z: 58 });
    if (t > T.jump && t < T.slide && t < s.u[8].e) { const y = P([0, .7, 0])[1]; k.tag('no sudden jumps', [540, y], 'r', { k: cl((t - T.jump) / .25), z: 50 }); }
    if (t > T.quarter) k.tag('a quarter turn at most', [540, P([0, .7, 0])[1]], 'n', { k: cl((t - T.quarter) / .25), z: 54 });
  },
});
// ------------------------------------------------------------------ 427 · chocolate with chilli. A bar stood up on a shelf, the two players peeking over it. A bite takes the whole corner, up and to the right, into somebody's mouth
const CS = .98, CW = 5, CH = 3, cxy = (c, r) => [(c - 2) * CS, r * CS + CS / 2];
F.QQ427 = lesson({
  skin: skinOf('44,40,100'), n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], step: 12, mood: 'pastel', look: look([.52, .6, .92], [.78, .8, .97]), music: 'heist*.55', cy: [830, 960, 720], y0: 1010, rowZ: 48, rowH: 62,
  facts: [['2@corner', 'corner', 'chilli', 'r'], ['3@everything', 'a bite', 'up and right', 'b'], ['4@loses', 'eat chilli', 'lose', 'r']],
  work: [['8@Pretend', 'say 2nd has a perfect reply'], ['9@start', 'you eat just the far corner'], ['10@eats', 'any reply eats that corner too'], ['11@steal', 'so you could play it first']], answer: ['12@first', 'the first player wins'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(18, 14, .4, .1, '#8d9ce6', .03, 2), 0, 3, -2.4); for (let i = -6; i <= 6; i++) put(s, rb(.42, 14, .12, .05, '#a3b0f0', .006, i + 8), i * 1.0, 3, -2.15);
    put(s, rb(8, .3, 2.2, .1, '#c9773f', .016, 7), 0, -.2, -.1); put(s, rb(8, .24, .14, .06, '#a85b30', .008, 3), 0, -.45, 1.0); put(s, rb(14, .6, 8, .1, '#5a5aa8', .02, 4), 0, -2.6, 0);
    for (const x of [-2.9, 2.9]) put(s, rb(.25, 1.8, .25, .08, '#8a4a28', .008, 2), x, -1.35, .2);
    put(s, rb(CW * CS + .24, CH * CS + .12, .1, .05, '#e8b93c', .02, 5), 0, CH * CS / 2, -.3);
    const cells = []; for (let r = 0; r < CH; r++) for (let c = 0; c < CW; c++) { const g = new THREE.Group(), red = !c && !r; const make = (a, b) => { const o = G(); put(o, rb(CS - .05, CS - .05, .28, .08, a, .008, c + r * 5 + 1), 0, 0, 0); put(o, rb(CS * .7, CS * .7, .14, .07, b, .006, c + 2), 0, 0, .14); g.add(o); return o; }; const brown = make(red ? '#d8342c' : '#6e3b20', red ? '#f0524a' : '#8a4e2c'), blue = make('#2f6fc8', '#4f94ea'), gold = make('#e07a10', '#ffa832'); s.add(g); cells.push({ c, r, g, brown, blue, gold, red }); }
    const chilli = new THREE.Group(); { for (let i = 0; i < 7; i++) put(chilli, ball(.15 - i * .016, '#b5120e', .02, i + 1), -.2 + i * .075, -.12 + .0075 * i * i, 0); put(chilli, cyl(.035, .05, .2, '#3f8a34', .004, 2), -.24, -.06, 0).rotation.z = .7; } put(cells[0].g, chilli, 0, 0, .33); chilli.scale.setScalar(1.25);
    const Y = CH * CS - .62, pl = [['#d8433a', -1.65, 1], ['#2f6fc8', 1.65, 3]].map(([top, x, st], i) => { const o = person({ skin: i ? '#a8683f' : '#f0b48c', top, hair: i ? '#2a1a16' : '#8a4a20', style: st, sd: 2 + i * 3 }); o.scale.setScalar(.8); o.position.set(x, Y, -.75); s.add(o); return o; });
    const card = G(); put(card, rb(.78, .56, .07, .04, '#ffd94a', .004, 2), 0, 0, 0); for (let i = 0; i < 3; i++) put(card, rb(.5 - i * .08, .05, .03, .015, '#7a4a10', .002, i + 1), -i * .04, .13 - i * .13, .05); s.add(card);
    const me = person({ skin: '#c98a5e', top: '#8a4fc2', hair: '#3a241a', style: 1, sd: 8 }); me.arm(-1, -.42, 1.0, .35); me.arm(1, .14, .9, .5); put(me, rb(.24, .24, .1, .04, '#d8342c', .006, 2), .14, 1.02, .6); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 620, h: 310, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'CITADEL', 'Chocolate with chilli #427', 0, 5.2, .5, 2.4, '#d8433a');
    const T = s.T = { bar: w(2, 'bar'), corner: w(2, 'corner'), chilli: w(2, 'chilli'), take: w(3, 'take'), pick: w(3, 'Pick'), eat: w(3, 'eat'), every: w(3, 'everything'), lose: w(4, 'loses'), who4: w(4, 'Whoever'), first: w(5, 'first'), second: w(5, 'second'), plan: w(7, 'plan'), prove: w(7, 'prove'), pretend: w(8, 'Pretend'), perfect8: w(8, 'perfect'), start: w(9, 'start'), far: w(9, 'far'), reply: w(9, 'perfect'), what: w(10, 'whatever'), eats: w(10, 'eats'), so: w(10, 'So'), self: w(10, 'yourself'), go: w(10, 'go'), win: w(11, 'winning'), steal: w(11, 'steal'), winner: w(12, 'first') };
    const eats = cells.map(() => []), bite = (c0, r0, a, b, who) => cells.forEach((q, i) => { if (q.c >= c0 && q.r >= r0 && !(q.red)) eats[i].push({ a: a + (q.c - c0 + q.r - r0) * .03, b, who }); });
    bite(2, 1, T.every, s.u[3].s - .35, 0); bite(1, 0, T.who4 + .1, s.u[4].s - .35, 0); bite(0, 1, T.who4 + .45, s.u[4].s - .35, 1);
    bite(4, 2, T.far + .2, T.so + .15, 0); bite(3, 1, T.self + .35, s.u[11].s - .3, 0);
    // the reply being thought of: which bite is shown, and in what colour
    s.pick = t => { if (t >= T.reply && t < T.what) return [3, 1, 'blue']; if (t >= T.what && t < T.so) { const L = [[3, 1], [1, 2], [2, 0], [3, 1]], i = Math.min(3, Math.floor((t - T.what) / Math.max(.3, (T.so - T.what) / 4))); return [...L[i], 'blue']; } if (t >= T.so + .5 && t < T.self + .35) return [3, 1, 'gold']; return null; };
    s.sfx.push({ n: 'pop', t: T.chilli, g: .5 }, { n: 'click', t: T.pick, g: .6 }, { n: 'swoop', t: T.every, g: .4 }, { n: 'swoop', t: T.who4 + .1, g: .35 }, { n: 'wrong', t: T.lose, g: .25 }, { n: 'swoop', t: T.far + .2, g: .4 }, { n: 'ding', t: T.reply, g: .3 }, { n: 'pop', t: T.eats, g: .5 }, { n: 'swoop', t: T.self + .35, g: .4 }, { n: 'swish', t: T.steal, g: .5 }, { n: 'coin', t: T.winner, g: .45 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 1.55, 0], az: 0, el: 6, h: 10.6, fov: 26 }, 1.6]], .15);
    const mouthAt = i => V3(pl[i].position.x, Y + 1.0, -.45);
    return t => { sg.tick(t); const pk = s.pick(t);
      cells.forEach((q, i) => { const [x, y] = cxy(q.c, q.r); let k = 0, who = 0; for (const e of eats[i]) { const v = eo((t - e.a) / .5) - eio((t - e.b) / .35); if (v > k) { k = v; who = e.who; } } const m = mouthAt(who), sc = lerp(1, .1, k * k); q.g.position.set(lerp(x, m.x, k), lerp(y, m.y, k) + .5 * sin(PI * k), lerp(0, m.z, k) + .9 * sin(PI * k)); q.g.scale.setScalar(sc); q.g.visible = k < .97; q.g.rotation.z = k * (who ? -2 : 2);
        const tint = pk && q.c >= pk[0] && q.r >= pk[1] ? pk[2] : null, sel = !q.red && t > T.pick && t < T.every && q.c >= 2 && q.r >= 1 && (t > T.eat || (q.c === 2 && q.r === 1)); q.blue.visible = tint === 'blue'; q.gold.visible = tint === 'gold' || sel; q.brown.visible = !q.blue.visible && !q.gold.visible;
        if (q.red) { const p = t > T.lose && t < s.u[4].s ? 1 + .16 * abs(sin(t * 7)) : 1 + (t > T.corner && t < T.take ? .14 * abs(sin((t - T.corner) * 5)) : 0); q.g.scale.setScalar(p); q.g.position.z = p > 1.01 ? .15 : 0; } });
      chilli.visible = t >= T.chilli - .05; chilli.rotation.z = .25 + .08 * sin(t * 3);
      pl.forEach((o, i) => { let chew = 0; eats.forEach(L => L.forEach(e => { if (e.who === i && t > e.a + .4 && t < e.a + 1.1) chew = .5 + .5 * sin(t * 18); })); o.talk(chew); let y = Y; if (t > T.take && t < T.pick) y += .18 * abs(sin((t - T.take) * 6 + i * PI / 2)); if (i === 0 && t > T.winner && t < s.u[12].s) y += .22 * abs(sin((t - T.winner) * 7)); o.position.y = y; o.rotation.z = i && t > T.winner + .2 ? -.14 : i && t > T.pretend && t < T.what ? .06 : .02 * sin(t * 1.6 + i); });
      // the second player's perfect answer, on a card that changes hands
      const sv = eio((t - T.steal) / .6); card.visible = t >= T.perfect8 - .1; card.position.set(lerp(.8, -.8, sv), Y + .95 + .8 * sin(PI * sv), -.2); card.scale.setScalar(cl((t - T.perfect8 + .1) / .25) * .95 + .01); card.rotation.z = .1 * sin(t * 2) + sv * TAU;
      const here = come(t); if (here) me.talk(mouth(s, 'y', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, at = (c, r, dz = .3) => { const [x, y] = cxy(c, r); return P([x, y, dz]); }, head = i => P([i ? 1.65 : -1.65, CH * CS - .62 + 1.42 * .8, -.75]);
    const box = (c0, r0, c1, r1, col, o = {}) => { const a = P([(c0 - 2.5) * CS, r0 * CS, .3]), b = P([(c1 - 1.5) * CS, (r1 + 1) * CS, .3]); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], col, 11, { close: true, ...o }); };
    const names = t > T.take && (t < s.u[4].s || (t > T.first - .2 && t < s.u[6].s) || (t > T.pretend && t < s.u[12].s + 2));
    if (names) { const A = head(0), B = head(1), ask = t > T.first - .2 && t < s.u[6].s; k.tag(ask ? '1st?' : t > T.pretend ? 'you, 1st' : 'you', [A[0] + 175, A[1]], 'r', { z: 48, k: cl((t - (ask ? T.first - .2 : T.take)) / .25) }); k.tag(ask ? '2nd?' : t > T.pretend ? 'them, 2nd' : 'them', [B[0] - 175, B[1]], 'b', { z: 48, k: cl((t - (ask ? T.second : T.take + .2)) / .25) }); }
    if (t > T.every && t < s.u[3].s - .3) { const o = at(2, 1); k.arrow(o[0], o[1], o[0], at(2, 2)[1] - 70, 'w', 15, { k: cl((t - T.every) / .4), h: 40 }); k.arrow(o[0], o[1], at(4, 1)[0] + 50, o[1], 'w', 15, { k: cl((t - T.every - .2) / .4), h: 40 }); box(2, 1, 4, 2, 'g'); }
    if (t > T.lose && t < s.u[4].s) { const p = at(0, 0); k.tag('eat this = lose', [p[0] + 390, p[1]], 'r', { k: cl((t - T.lose) / .25), z: 56 }); k.arrow(p[0] + 215, p[1], p[0] + 100, p[1], 'r', 11, { h: 28 }); }
    const mid = at(2, 1);
    if (t > T.plan && t < T.prove) k.tag('no simple plan', [mid[0], mid[1]], 'r', { k: cl((t - T.plan) / .25), z: 66 });
    if (t > T.prove && t < s.u[7].s) k.tag('but we can prove who wins', [mid[0], mid[1]], 'n', { k: cl((t - T.prove) / .25), z: 58 });
    if (t > T.perfect8 && t < T.start) k.tag('their perfect answer', [mid[0], mid[1]], 'b', { k: cl((t - T.perfect8) / .25), z: 60 });
    const pk = s.pick(t);
    if (pk) { const gold = pk[2] === 'gold'; box(pk[0], pk[1], 4, 2, gold ? 'g' : 'b'); const p = at(1.6, 0); k.tag(gold ? 'your first go instead' : 'their reply', [p[0] + 40, p[1]], gold ? 'g' : 'b', { z: 52 }); }
    // the corner that has gone, still counted in their bite
    if (t > T.reply && t < T.so + .1) { const hot = t > T.eats; box(4, 2, 4, 2, hot ? 'r' : 'w', { dash: [16, 12] }); if (hot) { const c = at(4, 2); k.tag('takes this too', [c[0] - 90, c[1] - 120], 'r', { z: 50, k: cl((t - T.eats) / .25) }); } }
    if (t > T.win && t < s.u[11].s) k.tag(t > T.steal ? 'stolen!' : 'their winning plan', [540, at(2, 2)[1] - 10], t > T.steal ? 'g' : 'b', { z: 62, k: cl((t - T.win) / .25) });
    if (t > T.winner) k.tag('1st player wins', [mid[0], mid[1]], 'n', { k: cl((t - T.winner) / .25), z: 72 });
  },
});
// ------------------------------------------------------------------ 493 · flipping pancakes. Breakfast: a stack of six on a plate, the bad joins glow red, a spatula slides in and the top turns over
const PH = .34, PR_ = n => .55 + .2 * n, START = [4, 6, 1, 2, 5, 3], SOL = [5, 4, 6, 3, 5];
F.QQ493 = lesson({
  skin: skinOf('30,74,60'), n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Timed OA prep'], step: 12, mood: 'pastel', look: look([.56, .84, .72], [.84, .95, .86]), music: 'quirky*.65', cy: [820, 850, 640], y0: 1000, rowZ: 48, rowH: 62,
  facts: [['2@6', 'pancakes', '6 sizes', 'g'], ['3@flip', 'a flip', 'all above', 'b'], ['4@fewest', 'goal', 'fewest flips', 'r']],
  work: [['6@4', 'count the bad joins'], ['7@5', 'with the plate: {r|5}'], ['8@one', 'a flip changes only 1 join'], ['9@5', 'so at least {g|5} flips']], answer: ['11@5', '5 flips'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(18, 14, .4, .1, '#8fd4b8', .03, 2), 0, 3, -3.6); put(s, rb(2.6, 2.2, .14, .08, '#fff3da', .012, 3), -1.9, 4.0, -3.35); put(s, rb(2.3, 1.9, .1, .05, '#a8e0ff', .006, 5), -1.9, 4.0, -3.27); put(s, ball(.3, '#ffd23f', .02, 3), -2.4, 4.5, -3.2, 1, 1, .3);
    put(s, rb(18, .6, 9, .1, '#e9e2d4', .02, 3), 0, -.66, .4); for (let i = -6; i <= 6; i++) put(s, rb(.45, .04, 9, .01, '#e0574e', .004, i + 8), i * .95, -.35, .4);
    put(s, cyl(2.25, 1.75, .18, '#f7f7fb', .008, 2), 0, -.32, 0); put(s, cyl(1.95, 1.95, .03, '#cfe0f4', .004, 3), 0, -.155, 0);
    put(s, cyl(.34, .38, .95, '#c96a1e', .012, 4), 2.3, -.35, -1.5); put(s, cyl(.2, .26, .25, '#e0453a', .008, 2), 2.3, .6, -1.5);
    const cakes = N(6, i => { const n = i + 1, r = PR_(n), o = new THREE.Group(); put(o, cyl(r - .02, r - .02, PH, '#f3c46c', .006, n), 0, -PH / 2, 0); for (const y of [PH / 2 - .025, -PH / 2 - .025]) put(o, cyl(r * .76, r * .76, .05, '#c9782c', 0, n + 2), 0, y, 0); s.add(o); return o; });
    const bands = N(6, i => { const m = cyl(1, 1, 1, '#ff3326!', .004, i + 1); s.add(m); return m; });
    const spat = G(); put(spat, rb(3.3, .05, 1.0, .02, '#dfe6f0', .003, 1), 0, 0, 0); put(spat, rb(1.3, .12, .22, .05, '#3a3a48', .004, 2), 2.25, .03, 0); s.add(spat);
    const steam = N(9, i => { const m = ball(.05, '#ffffff', .01, i + 1); s.add(m); return m; });
    const me = person({ skin: '#f6c6a0', top: '#f2a52c', hair: '#a8462a', style: 3, sd: 5 }); me.arm(-1, -.45, .72, .4); me.arm(1, .6, .82, .45); for (let i = 0; i < 3; i++) put(me, cyl(.004, .045, .16 - .03 * (i % 2), '#d8f0ff', 0, 1), .52 + i * .14, .9 + .04 * abs(i - 1), .56).rotation.z = PI; put(me, cyl(.025, .025, .5, '#c9ccd6', .002, 1), .62, .78, .5); put(me, cyl(.3, .3, .11, '#d2b788', .008, 3), .66, 1.32, .5).rotation.x = 1.3; put(me, cyl(.22, .22, .02, '#b98a58', .002, 2), .66, 1.32, .612).rotation.x = 1.3; for (let i = 0; i < 6; i++) put(me, ball(.022, '#e8f6ff', 0, 1), .66 + .25 * cos(i * 1.05), 1.32 + .25 * sin(i * 1.05), .62); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 500, y: 620, h: 300, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'SIG', 'Flipping pancakes #493', 0, 5.4, .5, 2.4, '#e0453a');
    const T = s.T = { six: w(2, '6'), sizes: w(2, 'sizes'), slide: w(3, 'slide'), flip: w(3, 'flip'), turning: s.u[2].e, pairs: w(6, 'touching'), J: [[1, w(6, '4')], [2, w(6, '6#2')], [4, w(6, '2')], [5, w(6, '5#2')], [6, w(7, 'biggest')]], five: w(7, '5'), one: w(8, 'one'), in8: w(8, 'spatula'), turn8: w(8, 'turns'), need: w(9, '5'), can: w(10, 'can'), ans: w(11, '5') };
    // every flip: when it starts, how long it takes, how many it turns over
    const fl = [{ t: T.flip, d: .65, k: 3, demo: 1 }, { t: s.u[3].s - .65, d: .5, k: 3, demo: 1 }, { t: T.turn8, d: .7, k: 4, demo: 1 }, { t: s.u[8].s - .5, d: .4, k: 4, demo: 1 }];
    const a = s.u[9].s + .15, b = Math.max(a + 3, s.u[10].e - .1); SOL.forEach((k, i) => fl.push({ t: a + i * (b - a) / 5, d: (b - a) / 5 * .72, k, n: i + 1 })); s.fl = fl;
    s.order = t => { let o = [...START], on = null; for (const f of fl) { if (t >= f.t + f.d) o = [...o.slice(0, f.k).reverse(), ...o.slice(f.k)]; else { if (t >= f.t - .35) on = f; break; } } return { o, on }; };
    s.gap = t => lerp(.035, .2, eio((t - T.pairs + .2) / .5));
    const Y = (j, g) => -.12 + g + (5 - j) * (PH + g) + PH / 2; s.Y = Y;
    s.cakeAt = (j, t) => { const { on } = s.order(t), g = s.gap(t); let x = 0, y = Y(j, g), a = 0; if (on && j < on.k) { const q = eio((t - on.t) / on.d), th = PI * q, yc = (Y(0, g) + Y(on.k - 1, g)) / 2, dy = y - yc; x = -dy * sin(th); y = yc + dy * cos(th) + (on.k > 4 ? .5 : .9) * sin(th); a = th; } return { x, y, a }; };
    s.bad = (j, t) => { const { o } = s.order(t); return Math.abs(o[j - 1] - (j < 6 ? o[j] : 7)) !== 1; };
    s.shown = (j, t) => { const e = T.J.find(q => q[0] === j); return e && t >= e[1]; };
    s.sfx.push(...fl.flatMap(f => [{ n: 'slide', t: f.t - .3, g: .3 }, { n: 'whoosh', t: f.t, g: .35 }, { n: 'thud', t: f.t + f.d, g: .3 }]), ...T.J.map(q => ({ n: 'pop', t: q[1], g: .45 })), { n: 'click', t: T.in8, g: .6 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 1.55, 0], az: 0, el: 13, h: 9.2, fov: 26 }, 1.6], [{ t: T.pairs - 1.4 }, { at: [0, 1.75, 0], az: 0, el: 11, h: 11.2, fov: 26 }, 1.0]], .15);
    return t => { sg.tick(t); const { o, on } = s.order(t), g = s.gap(t);
      o.forEach((n, j) => { const c = cakes[n - 1], p = s.cakeAt(j, t); let hop = 0; const k = (t - T.six - j * .07) / .35; if (k > 0 && k < 1) hop = .25 * sin(PI * k); c.position.set(p.x, p.y + hop, 0); c.rotation.z = p.a; });
      bands.forEach((m, i) => { const j = i + 1, show = s.shown(j, t) && s.bad(j, t) && !(on && j <= on.k); m.visible = show; if (!show) return; const r = j < 6 ? Math.min(PR_(o[j - 1]), PR_(o[j])) : PR_(o[5]); m.scale.set(r + .06, g * .8, r + .06); m.position.set(0, s.Y(j - 1, g) - PH / 2 - g * .9, 0); });
      spat.visible = !!on; if (on) { const inn = eo((t - on.t + .35) / .3) * (1 - eio((t - on.t) / .2)); spat.position.set(5.5 - 5.3 * inn, s.Y(on.k - 1, g) - PH / 2 - g / 2, .1); spat.visible = inn > .02; }
      const warm = 1 - eio((t - T.one) / 2); steam.forEach((m, i) => { const k = (t * .45 + i / 9) % 1; m.visible = warm > 0 && !on && t < s.u[5].s; m.position.set(-.45 + (i % 3) * .45 + .12 * sin(t * 2 + i), s.Y(0, g) + .35 + k * .8, 0); const z = Math.max(.01, warm * sin(PI * k)); m.scale.set(z * .7, z * 2.4, z * .7); });
      const here = come(t); if (here) me.talk(mouth(s, 'c', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { o, on } = s.order(t), g = s.gap(t);
    if (t >= T.sizes - .1) o.forEach((n, j) => { const p = s.cakeAt(j, t), v = P([p.x, p.y, PR_(n) * (p.a > .01 && p.a < 3.13 ? .9 : 1)]); k.disc(String(n), v[0] + ([6, 2, 3].includes(n) ? -46 : 46), v[1], 34, '#ffffff', { k: cl((t - T.sizes + .1 - j * .05) / .22), tc: '#4a2410' }); });
    const jp = j => P([0, s.Y(j - 1, g) - PH / 2 - g / 2, 0]), right = j => P([j < 6 ? Math.max(PR_(o[j - 1]), PR_(o[j])) : 1.95, s.Y(j - 1, g) - PH / 2 - g / 2, 0]);
    const count = [1, 2, 3, 4, 5, 6].filter(j => s.shown(j, t) && s.bad(j, t)).length;
    if (t < s.u[9].s) T.J.forEach(([j, w], i) => { if (t < w || (on && j <= on.k)) return; const p = right(j); k.disc(String(i + 1), Math.min(990, p[0] + 55), p[1], 30, 'r', { k: cl((t - w) / .22), tc: '#ffffff' }); });
    const head = [540, 336];
    if (k.past('2@biggest') && t < T.slide) k.tag(k.past('2@smallest') ? 'smallest at the top' : 'biggest at the bottom', head, 'g', { k: k.past('2@smallest') ? k.on('2@smallest', .25) : k.on('2@biggest', .25), z: 56 });
    if (t > T.slide && t < s.u[3].s) k.tag(t > T.flip ? 'all above flips over' : 'spatula under any one', head, 'b', { k: cl((t - T.slide) / .25), z: 56 });
    if (t > T.five && t < s.u[7].s) k.tag('5 bad joins', head, 'r', { k: cl((t - T.five) / .25), z: 68 });
    if (t > T.one && t < s.u[8].s) { if (t < T.turn8) { const p = jp(4); if (t > T.in8) { const a = right(4); k.seg(a[0] - 500, p[1], a[0] + 20, p[1], 'g', 12); k.tag('only this join changes', head, 'g', { k: cl((t - T.in8) / .25), z: 56 }); } else k.tag('1 flip, 1 join', head, 'g', { k: cl((t - T.one) / .25), z: 60 }); } else k.tag('these stay together', head, 'n', { k: cl((t - T.turn8) / .25), z: 56 }); }
    if (t > T.need && t < s.u[9].s) k.tag('5 joins = 5 flips or more', head, 'g', { k: cl((t - T.need) / .25), z: 56 });
    if (t >= s.u[9].s) { const n = s.fl.filter(f => f.n && t >= f.t + f.d).length; k.tag(n === 5 ? 'in order: 5 flips' : `flips: ${n}`, head, n === 5 ? 'n' : 'g', { z: 68 }); }
  },
});
export default F;
