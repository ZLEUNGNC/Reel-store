// Clay: party cake, pub sprouts, strawberry tray, bakery scales. Plasticine shapes with thumb dents, moving twelve times a second. Runs on core/lesson.mjs
import { G, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, texq, block, THREE } from '../../core/base2.mjs'; import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'; import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'; import { mat } from '../../core/gfx.mjs';
import { lesson, orbit, guest, mouth, plate, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const dent = (g0, amp = .012, f = 7, sd = 1) => { let g = g0.clone(); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const q = amp * (sin(x * f + sd) * cos(z * f * 1.1 + sd * 2) + .6 * sin(y * f * 1.7 + x * 3 + sd * 3) + .5 * sin(z * f * 2.3 - y * f + sd)); p.setXYZ(i, x + n.getX(i) * q, y + n.getY(i) * q, z + n.getZ(i) * q); } g.computeVertexNormals(); return g; };
const CC = {}; const mesh = (key, geo, c, o = {}) => new THREE.Mesh(CC[key] ||= geo(), mat(c, { smooth: true, ...o }));
const rb = (w, h, d, r, c, amp = .01, sd = 1) => mesh(`rb${[w, h, d, r, amp, sd]}`, () => dent(new RoundedBoxGeometry(w, h, d, 7, r), amp, 6, sd), c); const ball = (r, c, amp = .02, sd = 1) => mesh(`bl${[r, amp, sd]}`, () => dent(new THREE.SphereGeometry(r, 26, 18), amp * r * 2, 5 / r * .35, sd), c); const cyl = (a, b, h, c, amp = .012, sd = 1) => mesh(`cy${[a, b, h, sd]}`, () => { const q = Math.min(.05, h * .4); return dent(new THREE.LatheGeometry([[0, 0], [b - q, 0], [b - q * .3, q * .3], [b, q], [a, h - q], [a - q * .3, h - q * .3], [a - q, h], [0, h]].map(v => new THREE.Vector2(...v)), 44), amp, 5, sd); }, c);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const put = (o, m, x, y, z, sx = 1, sy = 1, sz = 1) => { m.position.set(x, y, z); m.scale.set(sx, sy, sz); o.add(m); return m; };
const Q4 = () => new THREE.Quaternion();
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
const tint = m => { m.material = { ...m.material }; return (r = 1, g = r, b = r) => { m.material.r = r; m.material.g = g; m.material.b = b; }; };
const own = m => { const M = m.material.clone(); m.material = M; const c = [M.r, M.g, M.b]; return (k, to) => { M.r = lerp(c[0], to[0], k); M.g = lerp(c[1], to[1], k); M.b = lerp(c[2], to[2], k); }; };
// ------------------------------------------------------------------ 16 · five cuts of cake. A birthday table at night: the cake is really cut, and the knife comes up close with the older cuts across it
const CR = 1.6, CH_ = 1.1;
// five planes [nx, ny, nz, d] through a cake whose middle is at 0: two down, one sideways, then two that give 15 and 26 pieces
const PL = [[.9999, -.0099, -.0079, .007], [-.0011, .0181, .9998, .0105], [0, 1, 0, -.0009], [-.5344, .6593, -.5289, .1673], [-.1888, -.9595, .2092, .1978]];
const side = (pl, p) => pl[0] * p[0] + pl[1] * p[1] + pl[2] * p[2] - pl[3];
// keep the part of a solid on one side of a plane. A solid is a list of faces { p: points, n: normals, c: colour }
const clip = (F_, pl, sg) => {
  const out = [], cap = [];
  for (const f of F_) { const P = [], Nn = []; for (let i = 0; i < f.p.length; i++) { const a = f.p[i], b = f.p[(i + 1) % f.p.length], da = sg * side(pl, a), db = sg * side(pl, b); if (da >= 0) { P.push(a); Nn.push(f.n[i]); } if ((da >= 0) !== (db >= 0)) { const k = da / (da - db), q = a.map((v, z) => lerp(v, b[z], k)); P.push(q); Nn.push(f.n[i].map((v, z) => lerp(v, f.n[(i + 1) % f.p.length][z], k))); cap.push(q); } } if (P.length > 2) out.push({ p: P, n: Nn, c: f.c, cut: f.cut }); }
  if (cap.length > 2) { const m = [0, 1, 2].map(z => cap.reduce((a, q) => a + q[z], 0) / cap.length), n = V3(...pl.slice(0, 3)).multiplyScalar(-sg), u = V3(...cap[0]).sub(V3(...m)).normalize(), v = n.clone().cross(u); const Q = cap.map(q => { const d = V3(...q).sub(V3(...m)); return [Math.atan2(d.dot(v), d.dot(u)), q]; }).sort((a, b) => a[0] - b[0]).map(x => x[1]); const inner = F_.inner; out.push({ p: Q, n: Q.map(() => [n.x, n.y, n.z]), c: inner, cut: 1 }); }
  out.inner = F_.inner; return out;
};
const LAYER = [[0, .4, '#f7cb5c', '#d9942f'], [.4, .52, '#d8324a', '#c4253f'], [.52, .9, '#fbd774', '#e0a23c'], [.9, 1.1, '#ff94b8', '#ff94b8']];
const prism = ([lo, hi, inner, skin]) => { const n = 40, y0 = lo - CH_ / 2, y1 = hi - CH_ / 2, ring = y => N(n, i => [CR * cos(i / n * TAU), y, CR * sin(i / n * TAU)]), A = ring(y0), B = ring(y1), F_ = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n, na = [cos(i / n * TAU), 0, sin(i / n * TAU)], nb = [cos(j / n * TAU), 0, sin(j / n * TAU)]; F_.push({ p: [A[i], B[i], B[j], A[j]], n: [na, na, nb, nb], c: skin }); } F_.push({ p: B, n: B.map(() => [0, 1, 0]), c: hi > 1 ? '#ffadc9' : inner }, { p: [...A].reverse(), n: A.map(() => [0, -1, 0]), c: inner }); F_.inner = inner; return F_; };
const wob = ([x, y, z]) => [x + .014 * sin(y * 9 + z * 4 + 1), y + .012 * sin(x * 6 + z * 5), z + .014 * sin(x * 7 + y * 8 + 2)];
const solidMesh = polys => { const pos = [], nor = [], colr = []; for (const F_ of polys) for (const f of F_) { const c = [1, 3, 5].map(i => parseInt(f.c.slice(i, i + 2), 16) / 255); for (let i = 1; i + 1 < f.p.length; i++) for (const k of [0, i, i + 1]) { pos.push(...wob(f.p[k])); nor.push(...f.n[k]); colr.push(...c); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); const m = new THREE.Mesh(g, mat('#ffffff', { smooth: true, ds: true })); m.material = m.material.clone(); return m; };
// the pieces after k cuts
const PIECES = k => { let L = [{ code: 0, F: LAYER.map(prism) }]; for (let i = 0; i < k; i++) L = L.flatMap(q => [1, -1].map(sg => ({ code: q.code + (sg > 0 ? 1 << i : 0), F: q.F.map(f => clip(f, PL[i], sg)).filter(f => f.length > 3) })).filter(x => x.F.length)); for (const q of L) { let w = 0; const c = [0, 0, 0]; for (const F_ of q.F) for (const f of F_) for (const p of f.p) { w++; p.forEach((v, z) => c[z] += v); } q.mid = c.map(v => v / w); } return L; };
// the knife blade up close: lines across it, and a point in every part
const BL3 = { L: [[0, -1, .35], [-.707, .707, .247], [.707, .707, .247]], C: [[0, -.04], [0, .72], [1.15, .2], [1.3, -.68], [0, -.68], [-1.3, -.68], [-1.15, .2]] };
const BL4 = { L: [[Math.cos(1.907), Math.sin(1.907), -.181], [Math.cos(.716), Math.sin(.716), -.536], [Math.cos(1.369), Math.sin(1.369), .291], [Math.cos(2.672), Math.sin(2.672), .66]], C: [[-1.59, .78], [-.69, .72], [.85, .56], [-1.29, -.06], [-.77, .3], [-.31, .04], [1.57, .16], [-1.35, -.84], [-.69, -.26], [-.53, -.7], [.87, -.46]] };
const chord = ([a, b, d]) => { const out = []; for (const [p, q] of [[[-1.75, -1], [1.75, -1]], [[1.75, -1], [1.75, 1]], [[1.75, 1], [-1.75, 1]], [[-1.75, 1], [-1.75, -1]]]) { const u = a * p[0] + b * p[1] - d, v = a * q[0] + b * q[1] - d; if ((u > 0) !== (v > 0)) { const k = u / (u - v); out.push([lerp(p[0], q[0], k), lerp(p[1], q[1], k)]); } } return out; };
F.QQ16 = lesson({
  skin: skinOf('44,28,66'), n: 13, ask: 4, feats: ['Quant puzzles', 'Daily challenges', 'Interview questions'], step: 12, mood: 'pastel', look: look([.16, .2, .4], [.3, .3, .52]), music: 'funk*.6', cy: [830, 950, 660], y0: 1000, rowZ: 48, rowH: 62,
  facts: [['2@5', 'cuts', '5', 'g'], ['3@angle', 'any', 'angle', 'b'], ['3@move', 'pieces', 'stay put', 'r']],
  work: [['6@2', '3 cuts double: 2, 4, {g|8}'], ['8@7', '3 lines on the knife: {b|7}'], ['9@15', '8 + 7 = {g|15}'], ['10@11', '4 lines: {b|11}, so 15 + 11']], answer: ['11@26', '26 pieces'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, e = (n, o = 0) => s.u[n - 1].e + o;
    put(s, rb(16, 10, .4, .1, '#3d4a80', .03, 2), 0, 3, -5); put(s, rb(16, .5, 11, .1, '#eba93c', .02, 3), 0, -.45, .5);
    const rn = rng('dots16'); for (let i = 0; i < 46; i++) { const x = -4.6 + (i % 8) * 1.3 + (Math.floor(i / 8) % 2) * .65, z = -4.4 + Math.floor(i / 8) * 1.55; put(s, cyl(.16, .17, .02, '#f8d27c', .004, 2), x, -.2, z); }
    for (const [x, y, c] of [[-2.8, 3.1, '#ef5d63'], [-2.1, 4.0, '#46c6b4'], [2.6, 3.6, '#ffd23f'], [3.2, 2.6, '#b07ae0']]) { put(s, ball(.55, c, .02, 3), x, y, -4.2, 1, 1.22, .8); put(s, cyl(.015, .015, 2.2, '#f4ecd8', .002, 1), x, y - 2.85, -4.2); put(s, cyl(.02, .09, .12, c, .003, 2), x, y - .76, -4.2); }
    N(11, i => { const x = -3.5 + i * .7, y = 5.1 - .5 * sin(PI * (i + .5) / 11); const f = mesh('flag16' + i, () => new THREE.ConeGeometry(.24, .48, 3).rotateX(PI), ['#ef5d63', '#46c6b4', '#ffd23f', '#f7f0e0'][i % 4]); put(s, f, x, y, -4.6, 1, 1, .25); });
    put(s, cyl(2.15, 2.0, .16, '#8fd8cc', .012, 6), 0, -.2, 0); put(s, mesh('rim16', () => dent(new THREE.TorusGeometry(2.05, .08, 10, 48).rotateX(PI / 2), .01, 6, 2), '#46c6b4'), 0, -.03, 0);
    for (const [x, z, c] of [[-3.1, -1.4, '#ef5d63'], [3.05, -1.7, '#46c6b4']]) { put(s, cyl(.02, .42, .9, c, .008, 3), x, -.2, z); put(s, ball(.13, '#ffd23f', .05, 2), x, .76, z); for (let j = 0; j < 4; j++) put(s, ball(.07, '#fff4e2', .02, 1), x + .26 * cos(j * 1.6), .13 + .08 * j, z + .26 * sin(j * 1.6) + .06); }
    const cake = new THREE.Group(); cake.position.set(0, .53, 0); s.add(cake);
    const SETS = N(6, k => { const L = PIECES(k); const o = new THREE.Group(); cake.add(o); return { o, L: L.map(q => { const g = new THREE.Group(), m = solidMesh(q.F); g.add(m); o.add(g); return { ...q, g, m }; }) }; });
    // cherries, each on whatever piece it sits on
    const CHY = N(7, i => i ? [1.12 * cos(i * TAU / 6 + .35), .66, 1.12 * sin(i * TAU / 6 + .35)] : [.2, .66, .24]);
    SETS.forEach((S_, k) => CHY.forEach(c => { const code = PL.slice(0, k).reduce((a, pl, i) => a + (side(pl, [c[0], .5, c[2]]) > 0 ? 1 << i : 0), 0), q = S_.L.find(x => x.code === code) || S_.L[0]; put(q.g, ball(.14, '#d5213a', .015, 2), c[0], c[1], c[2]); put(q.g, ball(.035, '#ffd9df', 0, 1), c[0] - .045, c[1] + .1, c[2] + .07); }));
    // the very long knife: blade in its own x-y, handle to the right
    const knife = () => { const o = new THREE.Group(); put(o, rb(4.3, .66, .05, .02, '#dfe6ee', .003, 2), -.35, .33, 0); put(o, rb(4.3, .1, .06, .02, '#ffffff', .002, 1), -.35, .04, 0); put(o, rb(1.25, .36, .2, .1, '#8a4b2a', .01, 3), 2.4, .45, 0); for (const q of [2.1, 2.45, 2.8]) put(o, ball(.05, '#ffd23f', 0, 1), q, .45, .11); return o; };
    const kn = knife(); cake.add(kn);
    const frameOf = pl => { const n = V3(...pl.slice(0, 3)).normalize(), flat = abs(n.y) > .9; const X = flat ? V3(1, 0, 0) : V3(0, 1, 0).cross(n).normalize(); if (X.x < 0) X.negate(); let Z = n.clone(); let Y = Z.clone().cross(X); if (!flat && Y.y < 0) { Z.negate(); Y = Z.clone().cross(X); } X.addScaledVector(Z, -X.dot(Z)).normalize(); return { X, Y, Z, c: n.clone().multiplyScalar(pl[3]), flat, q: Q4().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)) }; };
    const KF = PL.map(frameOf);
    // the blade up close
    const big = new THREE.Group(); put(big, rb(3.8, 2.3, .12, .1, '#b8c4d6', .008, 4), 0, 0, -.1); put(big, rb(3.65, .1, .14, .04, '#ffffff', .003, 2), 0, -1.05, -.09); const tipS = new THREE.Shape(); tipS.moveTo(0, -1.15); tipS.quadraticCurveTo(.75, -.5, .75, 1.15); tipS.lineTo(0, 1.15); tipS.closePath(); put(big, mesh('tip16', () => new THREE.ExtrudeGeometry(tipS, { depth: .1, bevelEnabled: false }), '#b8c4d6'), 1.82, 0, -.15); put(big, rb(.75, .9, .34, .2, '#8a4b2a', .012, 5), -2.25, 0, -.1); for (const q of [-.22, .22]) put(big, ball(.08, '#ffd23f', 0, 1), -2.25, q, .1);
    const lines = [BL3, BL4].map(b => b.L.map(l => { const [p, q] = chord(l), m = put(big, cyl(.05, .05, 1, '#c8323f', .003, 2), p[0], p[1], .02); const d = V3(q[0] - p[0], q[1] - p[1], 0); m.scale.y = d.length(); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; })); s.add(big);
    const T = s.T = { here: w(2, 'cake'), five: w(2, '5'), long: w(2, 'long'), angle: w(3, 'angle'), side: w(3, 'sideways'), move: w(3, 'move'), c: [w(6, '2'), w(6, '4'), w(6, '8')], sw: w(6, 'sideways'), q16: w(7, '16'), c4: w(7, '4th'), miss: w(7, 'can\'t'), look: w(8, 'Look') - .1, l3: [w(8, '3'), w(8, 'cuts', .1), w(8, 'lines')], sp: w(8, '7'), land: w(8, 'goes'), sum: w(9, '15'), b5: w(10, '5th') - .15, l4: w(10, '4'), n11: w(10, '11'), more: w(10, 'more') };
    // where each part of the blade goes: the 7 pieces the 4th cut goes through, and the 11 the 5th does
    const hit = k => SETS[k].L.filter(q => SETS[k + 1].L.filter(x => (x.code & ((1 << k) - 1)) === q.code).length === 2);
    const H4 = hit(3), H5 = hit(4); s.my = { SETS, H4, H5, cake, big };
    const orderBy = L => [...L].sort((a, b) => a.mid[0] + a.mid[2] * .3 - b.mid[0] - b.mid[2] * .3); s.my.H4 = orderBy(H4); s.my.H5 = orderBy(H5);
    T.D4 = N(7, i => T.land + .1 + i * .17); T.D5 = N(11, i => lerp(T.n11 + .2, T.more - .35, i / 10)); T.cut = [T.c[0], T.c[1], T.c[2], T.sum - .15, T.more + .35];
    s.sfx.push(...T.cut.map(t => ({ n: 'swish', t: t - .2, g: .45 })), ...T.cut.map(t => ({ n: 'pop', t: t + .12, g: .35 })), { n: 'swoop', t: T.look, g: .4 }, ...T.D4.map(t => ({ n: 'tick', t, g: .4 })), ...T.D5.map(t => ({ n: 'tick', t, g: .35 })), { n: 'wrong', t: T.miss, g: .3 }, { n: 'swoop', t: T.b5, g: .4 }, { n: 'thud', t: T.move + .5, g: .35 });
    // the kid who is left with the crumbs
    const kid = person({ skin: '#f0b48c', top: '#46c6b4', hair: '#7a3b22', style: 1, sd: 4 }); put(kid, cyl(.02, .2, .42, '#ef5d63', .006, 2), 0, 1.7, 0); put(kid, ball(.07, '#ffd23f', .03, 2), 0, 2.14, 0); kid.arm(-1, -.34, .78, .45); kid.arm(1, .28, 1.02, .52); put(kid, ball(.075, '#f7cb5c', .06, 3), .28, 1.13, .56); put(kid, ball(.03, '#ff94b8', .03, 2), .3, 1.2, .57); put(kid, cyl(.34, .3, .05, '#f7f2ea', .006, 3), -.36, .83, .48); N(6, i => put(kid, ball(.035, ['#f7cb5c', '#d9942f', '#ff94b8'][i % 3], .05, i + 1), -.36 + .2 * cos(i * 2.2), .9, .48 + .16 * sin(i * 2.2))); s.add(kid);
    const come = guest(s, null, { obj: kid, unit: .68, up: 1.42, x: 640, y: 560, h: 270, roll: .05, from: 'right', sfx: 'boing' });
    const sg = signIn(s, 'JPMORGAN CHASE', 'Five cuts of cake #16', 0, 3.7, 0, 2.4, '#ef5d63');
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .75, 0], az: 0, el: 34, h: 8.6, fov: 28 }, 1.7], [6, { at: [0, .6, 0], az: 0, el: 36, h: 9.2, fov: 28 }, .9]], .15);
    const spread = [0, .2, .2, .22, .34, .46];
    return t => { sg.tick(t);
      let k = 0; T.cut.forEach((q, i) => { if (t >= q + .1) k = i + 1; });
      const nextCut = T.cut[k];
      let g = k ? spread[k] * eo((t - T.cut[k - 1] - .1) / .3) : 0; if (k && nextCut) g *= 1 - .85 * eio((t - nextCut + .55) / .3);
      // the big blade takes the top of the picture and the cake moves down under it
      const up3 = eio((t - T.look) / .5) * (1 - eio((t - T.sum + .65) / .35)), up5 = eio((t - T.b5) / .45) * (1 - eio((t - T.more - .05) / .25)), upB = Math.max(up3, up5);
      cake.scale.setScalar(lerp(k === 5 ? .9 : 1, .46, upB) * (t < T.here ? 1 : 1 + .05 * sin(PI * cl((t - T.here) / .3)))); cake.position.set(0, lerp(.53, .28, upB), lerp(0, .95, upB));
      const quip = s.u[11].s - .45; if (t > quip) g += .35 * eo((t - quip) / .5);
      SETS.forEach((S_, i) => { S_.o.visible = i === k; }); const S_ = SETS[k];
      S_.L.forEach((q, i) => { const c = q.mid; q.g.position.set(c[0] * g, (c[1] + .1) * g * (.9 + 2.6 * upB), c[2] * g); let r = 1, gg = 1, b = 1;
        if (k === 3 && t > T.c4 + .15 && t < T.look) { const h = s.my.H4.some(x => x.code === q.code), a = cl((t - T.miss + .3) / .25); if (!h) { r = lerp(1, .3, a); gg = lerp(1, .3, a); b = lerp(1, .42, a); } }
        const L = k === 3 ? [s.my.H4, T.D4] : k === 4 ? [s.my.H5, T.D5] : null; if (L) { const j = L[0].findIndex(x => x.code === q.code); if (j >= 0 && t > L[1][j] + .25 && t < (k === 3 ? T.sum - .4 : T.more + .2)) { r = .82; gg = 1.18; b = .85; q.g.position.y += .1 * sin(PI * cl((t - L[1][j] - .25) / .25)); } }
        q.m.material.r = r; q.m.material.g = gg; q.m.material.b = b;
        q.g.rotation.set(0, 0, 0); });
      // you can't move them: a slice tries to leave and is put back
      if (k === 0) { const a = t - T.move + .15; if (a > 0 && a < 1.1) { SETS[0].o.visible = false; SETS[1].o.visible = true; SETS[1].L.forEach((q, i) => { q.g.position.set(0, 0, 0); q.m.material.r = q.m.material.g = q.m.material.b = 1; if (i === 0) { const u = sin(PI * cl(a / 1.1)); q.g.position.set(.95 * u, .55 * u, 0); q.g.rotation.z = -.2 * u; } }); } }
      // the knife
      kn.visible = false; kn.scale.setScalar(1);
      const pose = (i, y) => { const f = KF[i]; kn.visible = true; kn.quaternion.copy(f.q); kn.position.copy(f.c).addScaledVector(f.Y, y); };
      if (t < T.angle - .2 && t > T.here - .2) { kn.visible = true; const a = eo((t - T.here + .2) / .5); kn.position.set(lerp(-6, 0, a), 1.35 + .08 * sin(t * 3), .2); kn.rotation.set(0, 0, .03 * sin(t * 2)); kn.scale.setScalar(1 + .18 * sin(PI * cl((t - T.long) / .5))); }
      else if (t >= T.angle - .2 && t < T.move - .25) { kn.visible = true; const a = eio((t - T.angle) / .35), b = eio((t - T.side + .1) / .4); kn.position.set(0, lerp(1.35, .1, b), lerp(.2, 1.9, b)); kn.rotation.set(-PI / 2 * b, .7 * a * (1 - b), .45 * a * (1 - b)); }
      else if (t >= s.u[4].s && t < T.c[0] - .45) { kn.visible = true; kn.position.set(0, 1.5 + .2 * sin(t * 2.4), .3); kn.rotation.set(0, .5 * sin(t * .9), .2 * sin(t * 1.7)); }
      T.cut.forEach((q, i) => { const d = i === 4 || i === 3 ? .4 : .34, u = (t - (q - d + .1)) / d; if (u < -.35 || u > 1.25) return; const f = KF[i]; if (f.flat) { kn.visible = true; kn.quaternion.copy(f.q); kn.position.copy(f.c).addScaledVector(f.Y, lerp(3.2, -2.1, cl(u))); } else pose(i, lerp(1.6, -.6, cl(u))); });
      // the 4th cut, tried: a see-through try that stops short
      if (t > T.c4 - .2 && t < T.look) { const u = eio((t - T.c4 + .2) / .5); pose(3, lerp(2, -.15, u)); }
      // the blade
      big.visible = upB > .25; if (big.visible) place(s, t, big, { x: 572, y: lerp(-420, 558, upB), h: 340, unit: 2.3, up: 0, near: .5 });
      const five = up5 > up3; lines[0].forEach((m, i) => m.visible = !five && t >= T.l3[i]); lines[1].forEach((m, i) => m.visible = five && t >= T.l4 + i * .13);
      const here = come(t); if (here) kid.talk(mouth(s, 'k', t));
    };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { H4, H5, cake } = s.my;
    const head = (str, c, z = 66) => k.tag(str, [540, 372], c, { z });
    if (t < T.here) return;
    let n = 0; T.cut.forEach((q, i) => { if (t >= q + .1) n = i + 1; });
    const up3 = t > T.look + .15 && t < T.sum - .45, up5 = t > T.b5 + .15 && t < T.more + .15;
    if (t < T.c[0] - .3) { if (t > T.five && t < s.u[3].s) { head('5 cuts', 'g'); } if (t > T.move + .25 && t < s.u[2].e + .2) { const p = P([1.9, 1.5, 0]); k.cross(p[0] - 40, p[1], 55, 'r', cl((t - T.move - .25) / .3), 18); head('no moving', 'r'); } }
    else if (!up3 && !up5) { if (n) head(`${[1, 2, 4, 8, 15, 26][n]} pieces`, n === 5 ? 'n' : 'g', 72); if (t > T.sw && t < s.u[5].e) k.tag('one goes sideways', [540, 468], 'b', { k: cl((t - T.sw) / .3), z: 46 }); if (t > T.q16 && t < T.c4) { k.tag('16 next?', [540, 468], 'r', { k: cl((t - T.q16) / .25), z: 56 }); } if (t > T.miss && t < T.look) { head('8 pieces', 'g', 72); k.tag('only 7 get cut', [540, 468], 'r', { k: cl((t - T.miss) / .25), z: 54 }); } }
    // numbers on the blade, then each flies down onto a piece
    const blade = (on, B, H, D, count, label) => { if (!on) return; const S_ = 340 / 2.3; const k3 = SETSk => 0; B.C.forEach(([bx, by], i) => { const t0 = count + i * .08; if (t < t0) return; const x = 572 + bx * S_, y = 558 - by * S_, f = eio((t - D[i]) / .3); const q = H[i], g = n === 3 ? .02 : .03; const to = P([cake.position.x + q.mid[0] * cake.scale.x * 1.2, cake.position.y + (q.mid[1] + .35) * cake.scale.x, cake.position.z + q.mid[2] * cake.scale.x * 1.2]); if (f > 0) k.disc(String(i + 1), x, y, 33, '#ffffff', { tc: '#3b2250' }); k.disc(String(i + 1), lerp(x, to[0], f), lerp(y, to[1], f) - 90 * sin(PI * f), lerp(31, 22, f), f > .98 ? 'n' : '#ffffff', { k: cl((t - t0) / .2), tc: f > .98 ? '#ffffff' : '#3b2250' }); }); k.tag(label, [540, 346], 'b', { z: 52 }); };
    blade(up3, BL3, H4, T.D4, T.sp, t < T.sp ? 'the knife: 3 lines' : t < T.land ? '7 parts' : '7 pieces cut');
    blade(up5, BL4, H5, T.D5, T.n11, t < T.n11 ? '5th cut: 4 lines' : t < T.n11 + .6 ? '11 parts' : '11 more pieces');
  },
});
// ------------------------------------------------------------------ 332 · brussels sprouts. A pub table from above: two sausage crosses, sprouts on the loose ends, and one whole game of eight moves, no line crossing another
const GX0 = -3.7, GX1 = 3.7, GY0 = -2.4, GY1 = 2.4, GD = .05, GNX = Math.round((GX1 - GX0) / GD) + 1, GNY = Math.round((GY1 - GY0) / GD) + 1, GCL = .15;
const segd = (px, py, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], k = Math.max(0, Math.min(1, ((px - a[0]) * vx + (py - a[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(px - a[0] - vx * k, py - a[1] - vy * k); };
const clearMap = lines => { const C = new Float32Array(GNX * GNY); for (let j = 0; j < GNY; j++) for (let i = 0; i < GNX; i++) C[j * GNX + i] = Math.min(i * GD, GX1 - GX0 - i * GD, j * GD, GY1 - GY0 - j * GD) + .1; for (const L of lines) for (let q = 0; q + 1 < L.length; q++) { const a = L[q], b = L[q + 1], i0 = Math.max(0, Math.floor((Math.min(a[0], b[0]) - 1 - GX0) / GD)), i1 = Math.min(GNX - 1, Math.ceil((Math.max(a[0], b[0]) + 1 - GX0) / GD)), j0 = Math.max(0, Math.floor((Math.min(a[1], b[1]) - 1 - GY0) / GD)), j1 = Math.min(GNY - 1, Math.ceil((Math.max(a[1], b[1]) + 1 - GY0) / GD)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = segd(GX0 + i * GD, GY0 + j * GD, a, b); if (d < C[j * GNX + i]) C[j * GNX + i] = d; } } return C; };
const gid = p => Math.round((p[1] - GY0) / GD) * GNX + Math.round((p[0] - GX0) / GD);
const route = (C, a, b) => { const s0 = gid(a), t0 = gid(b); if (C[s0] < GCL || C[t0] < GCL) return null; const dist = new Float64Array(GNX * GNY).fill(1e18), prev = new Int32Array(GNX * GNY).fill(-1), H = [[0, s0]]; dist[s0] = 0; const push = x => { H.push(x); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= x[0]) break; H[i] = H[p]; i = p; } H[i] = x; }, pop = () => { const r = H[0], l = H.pop(); if (H.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= l[0]) break; H[i] = H[c]; i = c; } H[i] = l; } return r; };
  while (H.length) { const [d, u] = pop(); if (u === t0) break; if (d > dist[u]) continue; const x = u % GNX, y = (u / GNX) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= GNX || Y >= GNY) continue; const v = Y * GNX + X; if (C[v] < GCL) continue; const q = Math.max(0, (.75 - C[v]) / .75), nd = d + Math.hypot(dx, dy) * (1 + 5 * q * q); if (nd < dist[v]) { dist[v] = nd; prev[v] = u; push([nd, v]); } } }
  if (prev[t0] < 0) return null; const P = []; for (let u = t0; u >= 0; u = prev[u]) P.push([GX0 + (u % GNX) * GD, GY0 + ((u / GNX) | 0) * GD]); return P.reverse(); };
const resample = (P, step) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const tot = L[L.length - 1], n = Math.max(2, Math.round(tot / step)), o = []; let j = 0; for (let k = 0; k <= n; k++) { const l = tot * k / n; while (j < P.length - 2 && L[j + 1] < l) j++; const f = (l - L[j]) / (L[j + 1] - L[j] || 1); o.push([P[j][0] + (P[j + 1][0] - P[j][0]) * f, P[j][1] + (P[j + 1][1] - P[j][1]) * f]); } return o; };
const clr = (C, p) => (p[0] < GX0 || p[0] > GX1 || p[1] < GY0 || p[1] > GY1) ? 0 : C[gid(p)];
// the game: the two free ends joined at each move (chosen by search), each line kept clear of all the others
const SEQ = [[1, 5], [6, 9], [4, 7], [0, 3], [2, 8], [10, 12], [14, 19], [16, 21]];
const GAME = (() => { const ARM = .55, OUT = .27, lines = [], ends = [], moves = []; [[-1.25, 0], [1.25, 0]].forEach(([cx, cy]) => [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(d => { const tip = [cx + d[0] * ARM, cy + d[1] * ARM]; lines.push([[cx, cy], tip]); ends.push({ p: tip, d }); }));
  SEQ.forEach(([i, j], m) => { const C = clearMap(lines), A = ends[i], B = ends[j]; let P = route(C, [A.p[0] + A.d[0] * OUT, A.p[1] + A.d[1] * OUT], [B.p[0] + B.d[0] * OUT, B.p[1] + B.d[1] * OUT]); P = resample([A.p, ...P, B.p], .08); for (let it = 0; it < 30; it++) P = P.map((p, k) => { if (k < 3 || k > P.length - 4) return p; const q = [(P[k - 1][0] + P[k + 1][0]) / 2, (P[k - 1][1] + P[k + 1][1]) / 2]; return clr(C, q) >= Math.min(GCL + .02, clr(C, p)) ? q : p; }); P = resample(P, .08);
    let best = null; for (let k = Math.floor(P.length * .25); k < P.length * .75; k++) { const tx = [P[k + 1][0] - P[k - 1][0], P[k + 1][1] - P[k - 1][1]], l = Math.hypot(...tx), n = [-tx[1] / l, tx[0] / l]; let len = .46; for (; len > .2; len -= .02) { const ok = [-1, 1].every(s => { for (let r = .16; r <= len + .14; r += .04) { const q = [P[k][0] + n[0] * s * r, P[k][1] + n[1] * s * r]; if (clr(C, q) < .12) return false; for (let z = 0; z < P.length; z++) if (Math.abs(z - k) > 5 && Math.hypot(P[z][0] - q[0], P[z][1] - q[1]) < .14) return false; } return true; }); if (ok) break; } if (len <= .2) continue; const sc = len - Math.abs(k / P.length - .5) * .2; if (!best || sc > best.sc) best = { sc, k, n, len }; }
    lines.push(P); const M = P[best.k], news = []; for (const s of [1, -1]) { const tip = [M[0] + best.n[0] * s * best.len, M[1] + best.n[1] * s * best.len]; lines.push([M, tip]); news.push(ends.length); ends.push({ p: tip, d: [best.n[0] * s, best.n[1] * s], born: m }); } moves.push({ i, j, P, M, k: best.k / (P.length - 1), news, stubs: [lines[lines.length - 2], lines[lines.length - 1]] }); });
  return { lines, ends, moves }; })();
// a point well inside every space on the finished board
const SPACES = (() => { const C = clearMap(GAME.lines), lab_ = new Uint8Array(GNX * GNY), out = []; let n = 0; for (let s0 = 0; s0 < GNX * GNY; s0++) { if (lab_[s0] || C[s0] < .06) continue; n++; const Q = [s0]; lab_[s0] = n; let size = 0, best = s0; while (Q.length) { const u = Q.pop(); size++; if (C[u] > C[best]) best = u; const x = u % GNX; for (const v of [x ? u - 1 : -1, x < GNX - 1 ? u + 1 : -1, u - GNX, u + GNX]) if (v >= 0 && v < GNX * GNY && !lab_[v] && C[v] >= .06) { lab_[v] = n; Q.push(v); } } if (size > 20) out.push([GX0 + (best % GNX) * GD, GY0 + ((best / GNX) | 0) * GD]); } return out.sort((a, b) => a[0] - b[0]); })();
const W3 = (p, y = .15) => [p[0] + .28, y, -(p[1] - .05)];
// ---- 332: the spaces after 0..8 moves. A space keeps its number when it is cut; the new piece takes the number of the move
const SOFT = ['#3d6c85', '#e58f8a', '#efb566', '#d9cf6a', '#c49ae0', '#7fc4d6', '#f0a0c8', '#a9a4ee'];
const HOME = { two: [GAME.moves[2].i, GAME.moves[2].j], pair: 0, end: 0, alone: 0 };
let R332; const spaces332 = () => { if (R332) return R332; const out = []; let prev = null;
  for (let k = 0; k <= 8; k++) { const C = clearMap(GAME.lines.slice(0, 8 + 3 * k)), L = new Int16Array(GNX * GNY), comps = [];
    for (let s0 = 0; s0 < GNX * GNY; s0++) { if (L[s0] || C[s0] < .06) continue; const id = comps.length + 1, cells = [s0]; L[s0] = id; for (let h = 0; h < cells.length; h++) { const u = cells[h], x = u % GNX; for (const v of [x ? u - 1 : -1, x < GNX - 1 ? u + 1 : -1, u - GNX, u + GNX]) if (v >= 0 && v < GNX * GNY && !L[v] && C[v] >= .06) { L[v] = id; cells.push(v); } } comps.push({ id, cells }); }
    const big = comps.filter(c => c.cells.length > 20);
    // grow each space one cell towards its walls
    for (const c of big) for (const u of c.cells.slice()) for (const v of [u - 1, u + 1, u - GNX, u + GNX]) if (v >= 0 && v < GNX * GNY && !L[v] && C[v] >= .015) { L[v] = c.id; c.cells.push(v); }
    for (const c of big) c.old = prev ? prev.L[c.cells.find(u => prev.L[u]) ?? 0] : 0;
    if (!prev) big.forEach(c => c.n = 1); else for (const p of prev.big) { const kids = big.filter(c => c.old === p.id).sort((a, b) => (b.cells.includes(0) - a.cells.includes(0)) || b.cells.length - a.cells.length); kids.forEach((c, i) => c.n = i ? k : p.n); }
    for (const c of big) { let best = c.cells[0]; const score = u => c.n === 1 ? Math.min(C[u], .35) - .5 * Math.hypot(GX0 + (u % GNX) * GD - 1.9, GY0 + ((u / GNX) | 0) * GD - 1.45) : Math.min(C[u], .42) - .02 * Math.hypot(GX0 + (u % GNX) * GD, GY0 + ((u / GNX) | 0) * GD); for (const u of c.cells) if (score(u) > score(best)) best = u; c.at = [GX0 + (best % GNX) * GD, GY0 + ((best / GNX) | 0) * GD];
      const S_ = [...c.cells].sort((a, b) => a - b); c.runs = []; for (let i = 0; i < S_.length;) { let j = i; while (j + 1 < S_.length && S_[j + 1] === S_[j] + 1 && S_[j + 1] % GNX) j++; c.runs.push([GX0 + (S_[i] % GNX) * GD, GX0 + (S_[j] % GNX) * GD, GY0 + ((S_[i] / GNX) | 0) * GD]); i = j + 1; } }
    prev = { L, big }; out.push(big);
  }
  const spaceOf = (k, e) => { for (let r = .12; r < .5; r += .04) { const p = [e.p[0] + e.d[0] * r, e.p[1] + e.d[1] * r], u = gid(p); const c = out[k].find(c => c.cells.includes(u)); if (c) return c.n; } return 1; };
  HOME.pair = spaceOf(2, GAME.ends[HOME.two[0]]);
  const used = new Set(GAME.moves.flatMap(m => [m.i, m.j])), loose = GAME.ends.map((e, i) => i).filter(i => !used.has(i));
  // the end shown shut in: the one in the biggest closed space, so the space can be seen
  const c = loose.map(i => ({ i, n: spaceOf(8, GAME.ends[i]) })).filter(q => q.n > 1).sort((a, b) => out[8].find(c => c.n === b.n).cells.length - out[8].find(c => c.n === a.n).cells.length)[0]; HOME.end = c.i; HOME.alone = c.n;
  if (process.env.STYLE_DEBUG) console.log('332 spaces per move', out.map(o => o.length).join(), 'ends', loose.map(i => spaceOf(8, GAME.ends[i])).join(), 'pair', HOME.two.map(i => spaceOf(2, GAME.ends[i])).join());
  return R332 = out; };
F.QQ332 = lesson({
  skin: skinOf('58,30,16'), n: 15, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], step: 12, mood: 'pastel', look: look([.42, .26, .18], [.56, .36, .24]), music: 'folk*.6', cy: [800, 940, 682], y0: 1000, rowZ: 48, rowH: 62,
  facts: [['2@2', 'crosses', '2', 'g'], ['2@4', 'loose ends', '4 each', 'b'], ['3@crossing', 'lines', 'never cross', 'r']],
  work: [['7@8', 'loose ends: always {g|8}'], ['8@8', 'stops at {b|8 spaces}'], ['11@7', '1 move to join, then 7 more'], ['11@8#2', 'always {g|8 moves}']], answer: ['13@second', 'go second'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    put(s, rb(16, .5, 16, .1, '#8a5430', .02, 3), 0, -.75, 0); for (let i = -6; i <= 6; i++) put(s, rb(.05, .03, 14, .01, '#64391f', .003, 2), i * 1.25 + .4, -.26, 0);
    put(s, rb(6.55, .2, 5.6, .16, '#c9984f', .016, 7), 0, -.25, 0); put(s, rb(6.2, .16, 5.25, .1, '#1f6656', .012, 8), 0, -.17, 0);
    // on the table round the game: two pints, a beer mat each, a bowl of sprouts, peanuts
    const pint = (x, z, band) => { const o = new THREE.Group(); put(o, cyl(.52, .52, .04, '#f4ecd8', .004, 2), 0, -.25, 0); put(o, cyl(.36, .3, .85, '#e99b25', .006, 3), 0, -.2, 0); put(o, cyl(.38, .37, .16, '#fff6e0', .02, 4), 0, .65, 0); put(o, mesh('band' + band, () => new THREE.TorusGeometry(.345, .07, 10, 30).rotateX(PI / 2), band), 0, .25, 0); put(o, mesh('hand332', () => new THREE.TorusGeometry(.2, .06, 8, 20), '#f7dfa6'), .42, .3, 0); o.position.set(x, 0, z); s.add(o); return o; };
    const g1 = pint(-2.55, 3.15, '#e8603c'), g2 = pint(2.55, 3.15, '#f2c43b');
    put(s, cyl(.55, .4, .3, '#d9d2c2', .01, 3), -2.6, -.25, -3.15); for (let i = 0; i < 7; i++) put(s, ball(.17, '#74b544', .03, i % 3 + 1), -2.6 + .3 * cos(i * 2.4) * (i ? 1 : 0), .1 + (i ? 0 : .12), -3.15 + .3 * sin(i * 2.4) * (i ? 1 : 0));
    for (let i = 0; i < 9; i++) put(s, ball(.11, '#d8a564', .02, i % 3 + 1), 2.2 + .5 * cos(i * 2.1), -.18, -3.2 + .34 * sin(i * 1.7), 1.4, .8, .9);
    // a sausage along a path, showing as far as k
    const sausage = (pts, c, r = .095) => { const R_ = resample(pts.map(p => [W3(p)[0], W3(p)[2]]), .1), L = [], o = new THREE.Group(); for (let i = 0; i < R_.length; i++) { const g = new THREE.Group(); put(g, mesh('sj' + r, () => dent(new THREE.SphereGeometry(r, 12, 10), .006, 14, 2), c), R_[i][0], .05, R_[i][1]); if (i) { const a = V3(R_[i - 1][0], .05, R_[i - 1][1]), b = V3(R_[i][0], .05, R_[i][1]), d = b.sub(a), m = put(g, mesh('sc' + r, () => new THREE.CylinderGeometry(r, r, 1, 12, 1, true).translate(0, .5, 0), c), a.x, a.y, a.z); m.scale.y = d.length(); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); } o.add(g); L.push(g); } s.add(o); return k => { o.visible = k > 0; const n = Math.ceil(k * L.length); L.forEach((g, i) => g.visible = i < n); }; };
    const sprout = i => { const o = new THREE.Group(); put(o, ball(.15, '#86c84a', .03, i % 3 + 1), 0, 0, 0); for (const q of [-1, 1]) put(o, ball(.11, '#5ea233', .03, 2), q * .08, -.02, .02, .7, .95, 1); put(o, ball(.07, '#b9e377', .02, 1), 0, .11, .02); s.add(o); return o; };
    const arms = GAME.lines.slice(0, 8).map(L => sausage(L, '#f6dcae', .12));
    const PC = ['#ee7a4e', '#f4c63c'];
    const mv = GAME.moves.map((m, i) => ({ line: sausage(m.P, PC[i % 2]), bar: m.stubs.map(L => sausage(L, PC[i % 2])) }));
    const ends = GAME.ends.map((e, i) => { const o = sprout(i); o.position.set(...W3(e.p, .17)); return o; });
    const T = s.T = { two: w(2, '2'), four: w(2, '4'), join: w(3, 'join'), nocross: w(3, 'crossing'), bar: w(3, 'bar'), neu: w(3, 'new'), lose: w(4, 'lose'), first: w(5, 'first'), second: w(5, 'second'), use: w(7, 'use'), make: w(7, 'make'), again: w(7, 'always'),
      pair: w(8, '2'), still: w(8, 'join'), stops: w(8, 'stops'), shut: w(8, 'shut'), own: w(8, 'own'), eight: w(8, '8'), clear: s.u[8].s - .15, start: w(9, '1'), crosses: w(9, 'crosses'), j: w(10, '1'), nothing: w(10, 'shut'), every: w(10, 'every'), cuts: w(10, 'cuts'), so: w(11, '1'), seven: w(11, '7'), to8: w(11, '8'), always: w(11, 'always'),
      deal: s.u[11].s, m1: w(12, '1'), m3: w(12, '3'), m5: w(12, '5'), m7: w(12, '7'), m8: w(12, '8'), left: w(12, 'left'), go: s.u[12].s };
    // when each move is drawn: the demonstration, the run that fills the spaces, and the slow build from one space
    const showA = [{ a: T.join, d: .9, bar: T.bar }];
    const q5 = N(5, i => { const a = lerp(T.stops - .1, T.shut - .55, i / 4); return { a, d: .24, bar: a + .2 }; });
    const showB = [{ a: T.use - .1, d: .6, bar: T.make }, { a: T.again, d: .6, bar: T.again + .65 }, { a: T.still - .05, d: .55, bar: T.still + .5 }, ...q5];
    const showC = [{ a: T.j - .05, d: .7, bar: T.j + .65 }, { a: T.every - .05, d: Math.max(.5, T.cuts - T.every - .25), bar: T.cuts - .1 }, ...N(6, i => { const a = lerp(T.seven - .1, T.to8 - .35, i / 5); return { a, d: .25, bar: a + .2 }; })];
    s.my = { state: t => { const show = t < s.u[5].s ? (t < s.u[3].s - .05 ? showA : []) : t < T.clear ? showB : showC; return GAME.moves.map((m, i) => show[i] ? { k: cl((t - show[i].a) / show[i].d), b: cl((t - show[i].bar) / .25) } : { k: 0, b: 0 }); } };
    s.sfx.push({ n: 'pop', t: T.two, g: .5 }, ...showB.map(q => ({ n: 'slide', t: q.a, g: .25 })), ...showC.map(q => ({ n: 'pop', t: q.bar, g: .35 })), { n: 'slide', t: T.join, g: .3 }, { n: 'wrong', t: T.nocross + .2, g: .25 }, { n: 'wrong', t: T.own, g: .25 }, { n: 'swoop', t: T.clear, g: .4 }, ...[T.m1, T.m3, T.m5, T.m7].map(x => ({ n: 'tick', t: x, g: .5 })), { n: 'coin', t: T.m8, g: .5 });
    // every space after every number of moves, as a flat sheet of soft colour on the cloth
    const R_ = s.my.R = spaces332();
    const fills = R_.map(st => st.map(q => { const pos = [], nor = []; for (const [x0, x1, y] of q.runs) { const A = W3([x0 - GD / 2, y - GD / 2], 0), B_ = W3([x1 + GD / 2, y + GD / 2], 0); A[0] = Math.max(-3.02, Math.min(3.02, A[0])); B_[0] = Math.max(-3.02, Math.min(3.02, B_[0])); for (const [x, z] of [[A[0], A[2]], [B_[0], A[2]], [B_[0], B_[2]], [A[0], A[2]], [B_[0], B_[2]], [A[0], B_[2]]]) { pos.push(x, 0, z); nor.push(0, 1, 0); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); const m = new THREE.Mesh(g, mat(SOFT[q.n - 1], { smooth: true, ds: true })); m.position.y = -.05; m.visible = false; s.add(m); return m; }));
    // which spaces are coloured right now: [moves made, space number, when it came]
    s.my.lit = t => { const st = s.my.state(t), done = st.filter(q => q.b > .9).length;
      if (t < s.u[7].s || t >= T.deal - .05) return [];
      if (t < T.clear) { if (t > T.pair && t < T.stops - .1) return done < 3 ? [[2, HOME.pair, T.pair]] : []; if (t > T.shut && t < T.eight - .05) return [[8, HOME.alone, T.shut]]; if (t >= T.eight - .05) return N(8, i => [8, i + 1, T.eight + i * .09]).filter(q => t >= q[2]); return []; }
      if (t < T.start) return [];
      const k = done; return R_[k].map(q => [k, q.n, q.n === 1 ? T.start : showC[q.n - 1].bar + .2]); };
    // the other player, whose round it is not
    const mate = person({ skin: '#c98a5e', top: '#7a4fb0', hair: '#2a1a16', style: 2, sd: 3 }); put(mate, ball(.14, '#2a1a16', .06, 2), 0, 1.22, .24, 1.5, .5, .8); mate.arm(-1, -.42, .9, .42); mate.arm(1, .34, .75, .45); put(mate, cyl(.15, .12, .36, '#e8f4f8', .004, 2), -.42, .95, .46); put(mate, cyl(.125, .12, .05, '#e99b25', .003, 2), -.42, .97, .46); mate.lips.position.z = .34; s.add(mate);
    const come = guest(s, null, { obj: mate, unit: .68, up: 1.42, x: 540, y: 610, h: 295, roll: -.05, sfx: 'boing' });
    const sg = signIn(s, 'IMC TRADING', 'Brussels sprouts #332', 0, 4.2, 0, 2.4, '#e8603c');
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 0, 0], az: 0, el: 74, h: 11.5, fov: 24 }, 1.8]], .1);
    return t => { sg.tick(t);
      fills.forEach(st => st.forEach(m => m.visible = false)); for (const [k, n, t0] of s.my.lit(t)) { const q = R_[k].findIndex(r => r.n === n); if (q >= 0 && t >= t0) fills[k][q].visible = true; }
      arms.forEach(f => f(1));
      const st = s.my.state(t), lift = sin(PI * cl((t - T.clear) / .35));
      mv.forEach((m, i) => { m.line(st[i].k); m.bar.forEach(f => f(st[i].b)); });
      ends.forEach((o, i) => { let on, born = 1; if (i < 8) { on = true; born = i < 8 && t > T.four && t < s.u[2].s ? cl((t - T.four - (i % 4) * .12) / .2) : 1; } else { const m = GAME.ends[i].born; on = st[m].b > .9; } const used = GAME.moves.findIndex(m => m.i === i || m.j === i); if (used >= 0 && st[used].k > .05) on = false; o.visible = on; let sc = born < 1 ? Math.max(.01, back(born)) : 1; if ((t > T.pair && t < T.still && HOME.two.includes(i)) || (t > T.shut && t < T.eight && i === HOME.end)) sc *= 1.45 + .2 * sin((t - T.pair) * 8); if (i >= 8 && t < T.clear + .3 && t > s.u[2].s) { const m = GAME.ends[i].born, q = (t < s.u[5].s ? T.neu : null); if (q) sc *= 1 + .4 * sin(PI * cl((t - q) / .4)); } o.scale.setScalar(sc); o.position.y = .17; });
      if (t > T.lose && t < s.u[4].s) { g1.rotation.z = 1.35 * ei((t - T.lose) / .35) * (1 - eio((t - s.u[4].s + .35) / .3)); } else g1.rotation.z = 0;
      g1.position.y = t > T.first && t < T.second ? .25 * sin(PI * cl((t - T.first) / .5)) : 0; g2.position.y = t > T.second && t < s.u[4].e ? .25 * sin(PI * cl((t - T.second) / .5)) : t > T.m8 && t < s.u[13].s ? .2 * abs(sin((t - T.m8) * 7)) : 0;
      const inn = eio((t - s.u[3].s + .3) / .5) * (1 - eio((t - s.u[6].s + .4) / .5)); g1.position.x = lerp(-2.55, -2.15, inn); g2.position.x = lerp(2.55, 2.15, inn); g1.position.z = g2.position.z = lerp(3.3, 1.85, inn);
      const here = come(t); if (here) mate.talk(mouth(s, 'o', t));
    };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, st = s.my.state(t);
    const head = (str, c, z = 62) => k.tag(str, [540, 352], c, { z });
    const done = st.filter(q => q.b > .9).length, loose = 8 - 2 * st.filter(q => q.k > .05).length + 2 * done;
    const num = (str, p, c, q = 1, r = 34, tc = '#ffffff') => { const v = P(W3(p, .2)); k.disc(str, v[0], v[1], r, c, { k: q, tc }); };
    const ring = (p, c, r = 58) => { const v = P(W3(p, .2)); k.pts(N(33, i => [v[0] + r * cos(TAU * i / 32), v[1] + r * sin(TAU * i / 32)]), c, 11); };
    const lit = s.my.lit(t), nums = () => lit.forEach(([st_, n, t0]) => { const q = s.my.R[st_].find(r => r.n === n); if (q && t >= t0) num(String(n), q.at, '#2b2233', cl((t - t0) / .2), 38); });
    const endP = i => GAME.ends[i].p;
    if (t < s.u[1].s) return;
    if (t < s.u[2].s) { if (t > T.four) { let n = 0; GAME.ends.slice(0, 8).forEach((e, i) => { if (t < T.four + (i % 4) * .12) return; const v = P(W3([e.p[0] + e.d[0] * .36, e.p[1] + e.d[1] * .36], .2)); k.disc(String(i % 4 + 1), v[0], v[1], 32, '#fff4e2', { tc: '#54291d' }); n++; }); head('4 loose ends each', 'g'); } else if (t > T.two) head('2 crosses', 'g'); }
    else if (t < s.u[3].s) { if (t > T.nocross && t < T.bar - .1) { const a = P(W3([0, -.6], .3)), b = P(W3([0, 2.1], .3)), q = cl((t - T.nocross) / .25); k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), 'r', 14, { dash: [30, 24] }); const x = P(W3([0, GAME.moves[0].M[1] + .0], .3)); const hit = GAME.moves[0].P.reduce((m, p) => abs(p[0]) < abs(m[0]) ? p : m, GAME.moves[0].P[0]); const h = P(W3(hit, .3)); k.cross(h[0], h[1], 50, 'r', cl((t - T.nocross - .2) / .25), 18); head('no crossing', 'r'); } else if (t > T.neu) head('2 new ends', 'n'); else if (t > T.bar) head('add a little bar', 'b'); else if (t > T.join) head('join 2 loose ends', 'g'); }
    else if (t < s.u[4].s) { if (t > T.lose) head("can't move? you lose", 'r'); }
    else if (t < s.u[5].s) { if (t > T.first) { const a = P([-2.15, 1.3, 1.85]); k.tag('go 1st?', [a[0] + 60, a[1] - 40], 'r', { z: 56 }); } if (t > T.second) { const b = P([2.15, 1.3, 1.85]); k.tag('go 2nd?', [b[0] - 60, b[1] - 40], 'n', { z: 56 }); } }
    else if (t < T.clear) { if (t < s.u[6].s - .1) return; if (t >= T.eight - .05) nums();
      if (t < s.u[7].s) head(`loose ends: ${loose}`, 'g');
      else if (t < T.stops - .1) { if (t > T.pair) { if (t < T.still + .1) HOME.two.forEach(i => ring(endP(i), 'w')); head(t > T.still ? 'same space: join them' : '2 ends in the same space', 'g'); } }
      else if (t < T.shut) head('keep joining...', 'g');
      else if (t < T.eight - .05) { ring(endP(HOME.end), 'r', 64); head(t > T.own ? 'nothing to join it to' : 'shut in on its own', 'r'); }
      else head(`spaces ${lit.length} of 8`, 'n'); }
    else if (t < s.u[9].s - .05) { nums(); if (t > T.start) head('spaces 1 of 8', 'b'); if (t > T.crosses) { [[-1.25, 0], [1.25, 0]].forEach(p => ring(p, 'w', 112)); const a = P(W3([-.55, 0], .2)), b = P(W3([.55, 0], .2)); k.seg(a[0], a[1], b[0], b[1], 'r', 14, { dash: [18, 20] }); k.tag('not joined', [(a[0] + b[0]) / 2, a[1] + 120], 'r', { z: 58 }); } }
    else if (t < s.u[10].s - .05) { nums(); const sp = Math.max(1, done); head(`spaces ${sp} of 8`, 'b'); const say2 = (str, c) => k.tag(str, [540, 970], c, { z: 54 }); if (t > T.cuts) say2('1 space cut into 2', 'g'); else if (t > T.every) say2('this one closes a loop', 'g'); else if (t > T.nothing) say2('joined, but nothing shut in', 'r'); else if (t > T.j) say2('move 1 joins the crosses', 'w'); }
    else if (t < T.deal - .05) { nums(); const sp = Math.max(1, done), mv_ = st.filter(q => q.k > .05).length; head(`moves ${mv_}   spaces ${sp} of 8`, sp === 8 ? 'n' : 'b'); if (t > T.so && t < T.seven) k.tag('1 move to join them', [540, 970], 'w', { z: 54 }); else if (t >= T.seven) k.tag(t > T.always ? 'always 8 moves' : '1 to join + 7 more', [540, 970], 'g', { z: 54 }); }
    else if (t < s.u[14].s - .4 && t < s.u[13].s - .45) {
      // the eight moves dealt out in turn: a row each
      const times = [T.m1, lerp(T.m1, T.m3, .55), T.m3, lerp(T.m3, T.m5, .55), T.m5, lerp(T.m5, T.m7, .55), T.m7, T.m8];
      const rowY = [560, 770], a = cl((t - T.deal) / .3);
      k.tag('1st player', [540, rowY[0] - 92], 'r', { z: 56, k: a }); k.tag('2nd player', [540, rowY[1] - 92], 'g', { z: 56, k: a });
      N(8, i => { const who = i % 2, v = P(W3(GAME.moves[i].M, .2)), e = eio((t - times[i] + .05) / .3), last = i === 7; const x = lerp(v[0], 270 + Math.floor(i / 2) * 180, e), y = lerp(v[1], rowY[who], e), r = lerp(36, last && t > T.m8 + .3 ? 76 : 62, e); k.disc(String(i + 1), x, y, r, e < .02 ? '#2b2233' : who ? 'g' : 'r', { k: cl((t - T.deal - i * .05) / .2), tc: '#ffffff' }); });
      if (t > T.m8 + .3) k.pts(N(33, i => [810 + 94 * cos(TAU * i / 32), rowY[1] + 94 * sin(TAU * i / 32)]), 'w', 12);
      if (t > T.left) k.tag('no moves left', [540, 915], 'w', { z: 60 }); }
  },
});
// ------------------------------------------------------------------ 418 · mouldy strawberries. A punnet tray out on the grass: the edge round the mould is drawn on the tray and counted
const SP = .74, cellAt = (x, y) => [(x - 2) * SP, 0, (y - 2) * SP];
const key5 = (x, y) => x + 5 * y, N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
// the sides of the edge round a set of cells: [cell, direction]
const edgeOf = set => [...set].flatMap(c => { const x = c % 5, y = (c / 5) | 0; return N4.map(([a, b]) => ({ c, x, y, a, b })).filter(q => x + q.a < 0 || x + q.a > 4 || y + q.b < 0 || y + q.b > 4 || !set.has(key5(x + q.a, y + q.b))); });
const around = L => { const m = (q) => Math.atan2(q.y + q.b * .5 - 2, q.x + q.a * .5 - 2); return [...L].sort((a, b) => m(a) - m(b)); };
const DIAG = [0, 1, 2, 3, 4].map(i => key5(i, i));
F.QQ418 = lesson({
  skin: { ...skinOf('26,70,42'), head: (g, s, y) => { g.save(); g.font = '38px Lilita'; const txt = 'WorldQuant   ' + s.script.title, w = g.measureText(txt).width + 70; SK.clay.panel(g, 540 - w / 2, y - 38, w, 70, 'chip'); g.fillStyle = '#54291d'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 540, y - 2); g.restore(); } }, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Daily challenges'], step: 12, mood: 'pastel', look: look([.6, .84, .98], [.9, .96, .86]), music: 'heist*.65', cy: [820, 950, 712], y0: 1000, rowZ: 48, rowH: 62,
  facts: [['2@25', 'strawberries', '25', 'g'], ['3@2', 'goes mouldy', '2+ neighbours', 'r']],
  work: [['6@4', '1 mouldy: edge of {g|4}'], ['7@appear', 'spreading never adds edge'], ['9@20', 'whole tray: edge of {g|20}'], ['9@5', '20 ÷ 4: at least {b|5}']], answer: ['11@5', '5 strawberries'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    put(s, rb(18, .6, 18, .1, '#7cbb4c', .03, 3), 0, -1.0, 0);
    const rn = rng('grass418'); for (let i = 0; i < 70; i++) { const x = (rn() - .5) * 11, z = (rn() - .5) * 11; if (abs(x) < 2.6 && abs(z) < 2.6) continue; if (i % 3) put(s, cyl(.01, .05, .26, '#5c9c36', .004, 1), x, -.42, z); else { for (let j = 0; j < 5; j++) put(s, ball(.08, '#fffaf0', .02, 1), x + .1 * cos(j * 1.26), -.38, z + .1 * sin(j * 1.26), 1, .4, 1); put(s, ball(.065, '#ffc934', .02, 2), x, -.35, z); } }
    put(s, rb(4.25, .2, 4.25, .08, '#c8894a', .014, 4), 0, -.36, 0); for (const q of [-1, 1]) { put(s, rb(4.45, .34, .2, .08, '#e0a862', .012, 5), 0, -.14, q * 2.13); put(s, rb(.2, .34, 4.45, .08, '#e0a862', .012, 6), q * 2.13, -.14, 0); }
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) put(s, rb(SP * .92, .08, SP * .92, .03, (x + y) % 2 ? '#f6dc9a' : '#efce84', .006, 2), cellAt(x, y)[0], -.19, cellAt(x, y)[2]);
    // a watering can by the tray
    put(s, cyl(.55, .6, .9, '#4f8fd0', .012, 3), -3.0, -.4, -2.2); put(s, cyl(.06, .12, 1.3, '#4f8fd0', .006, 2), -2.55, .05, -2.2).rotation.z = -.9; put(s, mesh('can', () => new THREE.TorusGeometry(.42, .07, 8, 24, PI), '#3b72ab'), -3.0, .5, -2.2);
    const berry = i => { const o = new THREE.Group(), tilt = new THREE.Group(); o.add(tilt); const body = put(tilt, mesh('berry', () => dent(new THREE.LatheGeometry([[0, -.3], [.09, -.27], [.2, -.14], [.29, .03], [.29, .13], [.2, .21], [0, .22]].map(v => new THREE.Vector2(...v)), 24), .012, 9, 2), '#e8313f'), 0, 0, 0); const tb = own(body);
      const seeds = N(14, j => { const a = -1.15 + (j % 5) * .57, y = -.17 + .13 * Math.floor(j / 5) + (j % 2) * .03, r = y < -.1 ? .185 : y < .02 ? .272 : .292; return put(tilt, ball(.018, '#ffe08a', 0, 1), r * sin(a), y, r * cos(a)); });
      const leaves = N(6, j => { const a = j * TAU / 6 + .3, l = put(tilt, ball(.1, '#3f9a3c', .02, j % 3 + 1), .13 * cos(a), .235, .13 * sin(a), 1.5, .28, .65); l.rotation.y = -a; return own(l); }); put(tilt, cyl(.025, .035, .14, '#2f7a30', .003, 1), 0, .22, 0);
      const fuzz = N(6, j => { const [a, y] = [[-.9, .13], [.5, .15], [-.15, .02], [.95, -.02], [-.75, -.13], [.25, -.17]][j], R_ = y < -.1 ? .19 : y < .05 ? .27 : .29, m = put(tilt, ball(.075, ['#e6efe2', '#b9cdb4', '#8fae9a'][j % 3], .2, j % 4 + 1), R_ * sin(a), y, R_ * cos(a)); m.visible = false; return m; });
      tilt.rotation.x = -.95; s.add(o); return { o, set: m => { tb(m, [.68, .3, .34]); leaves.forEach(f => f(m, [.26, .3, .1])); fuzz.forEach((f, j) => { const q = cl(m * 1.6 - j * .05); f.visible = q > .05; f.scale.setScalar(Math.max(.01, q * (1 + .06 * sin(j * 3)))); }); } }; };
    const B_ = N(25, berry);
    const T = s.T = { drop: w(2, 'tray'), good: w(3, 'good'), least: w(3, '2'), next: w(3, 'next'), goes: w(3, 'mouldy#2'), look: w(6, 'Look'), edge: w(6, 'edge'), solo: w(6, 'own'), four: w(6, '4'), neu: w(7, 'new'), touch: w(7, 'touching'), gone: w(7, 'disappear'), app: w(7, 'appear'), never: w(8, 'never'), longer: w(8, 'longer'), tray: w(9, 'tray'), twenty: w(9, '20'), each: w(9, 'each'), give: w(9, '4'), need: w(9, '5'), enough: w(10, 'enough'), put: w(10, 'Put'), line: w(10, 'line'), watch: w(10, 'watch') };
    // who is mouldy, and from when
    const E = [], ev = (t, cells, off) => E.push({ t, cells, off });
    ev(T.least - .15, [key5(1, 2)]); ev(T.next, [key5(2, 1)]); ev(T.goes, [key5(2, 2)]); ev(s.u[3].s - .1, [], 1);
    ev(T.look, [key5(2, 2)]); ev(s.u[6].s - .1, [], 1); ev(s.u[6].s - .05, [key5(1, 2), key5(2, 1)]); ev(T.neu, [key5(2, 2)]); ev(s.u[7].s + .2, [key5(1, 1)]);
    ev(T.tray - .2, N(25, i => i)); ev(s.u[9].s - .1, [], 1); DIAG.forEach((c, i) => ev(lerp(T.put, T.line, i / 4), [c]));
    const W1 = [1, 2, 3, 4].map(d => T.watch + .15 + (d - 1) * .5); W1.forEach((q, i) => ev(q, N(25, c => c).filter(c => abs(c % 5 - ((c / 5) | 0)) === i + 1)));
    E.sort((a, b) => a.t - b.t); T.W = W1;
    const since = t => { const m = new Map(); for (const e of E) { if (t < e.t) break; if (e.off) m.clear(); e.cells.forEach(c => { if (!m.has(c)) m.set(c, e.t); }); } return m; };
    s.my = { since, B_ };
    s.sfx.push({ n: 'pop', t: T.drop, g: .4 }, ...E.filter(e => !e.off && e.cells.length && e.cells.length < 25).map(e => ({ n: 'pop', t: e.t, g: .35 })), { n: 'swoop', t: T.tray - .2, g: .4 }, { n: 'wrong', t: T.never, g: .2 }, { n: 'coin', t: T.need, g: .4 });
    // grandad and his jam jar
    const gd = person({ skin: '#f6c6a0', top: '#8a6a4a', hair: '#e8e4dc', style: 2, sd: 7 }); for (const q of [-1, 1]) put(gd, mesh('specs', () => new THREE.TorusGeometry(.1, .016, 8, 24), '#3a2a22'), q * .125, 1.49, .34); put(gd, rb(.07, .02, .02, .008, '#3a2a22', 0, 1), 0, 1.5, .35); put(gd, ball(.14, '#f4f1ea', .05, 3), 0, 1.31, .29, 1.6, .45, .6); gd.lips.position.z = .345;
    gd.arm(-1, -.2, .72, .5); gd.arm(1, .34, .72, .52); put(gd, cyl(.24, .24, .48, '#b8213c', .006, 2), .12, .55, .55); put(gd, cyl(.26, .26, .1, '#f4ecd8', .006, 3), .12, 1.03, .55); put(gd, texq(.34, .2, (g, W, H) => { g.fillStyle = '#fff6e6'; g.fillRect(0, 0, W, H); g.fillStyle = '#8a1f30'; g.font = `${H * .72}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('JAM', W / 2, H * .54); }, 0, 0, 0, 0, { res: 500 }), .12, .8, .8); s.add(gd);
    const come = guest(s, null, { obj: gd, unit: .68, up: 1.42, x: 540, y: 600, h: 295, roll: .05, sfx: 'boing' });
    const sg = signIn(s, ' ', ' ', 0, 4.4, 0, 2.4, '#e8313f'); const words = put(s, texq(2.3, 1.3, (g, W, H) => { g.fillStyle = '#fff6e6'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a2f45'; g.font = `${W * .17}px InterX`; g.fillText('WorldQuant', W / 2, H * .4, W * .9); g.fillStyle = '#c8442c'; g.font = `${W * .085}px LM`; g.fillText('Mouldy strawberries #418', W / 2, H * .74, W * .92); }, 0, 0, 0, 0, { res: 600, glow: 1 }), 0, 4.4, .04);
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 0, 0], az: 0, el: 58, h: 11.5, fov: 24 }, 1.8]], .12);
    return t => { sg.tick(t); words.visible = t < 2.75; words.position.y = 4.4 + 8 * ei((t - 1.62) / 1.05); words.rotation.z = .02 * sin(t * 5); const m = since(t);
      B_.forEach((b, i) => { const x = i % 5, y = (i / 5) | 0, p = cellAt(x, y), q = cl((t - T.drop - (x + y) * .07) / .3), a = m.has(i) ? cl((t - m.get(i)) / .3) : 0; b.o.visible = t < s.u[1].s || q > 0; const fall = t < s.u[1].s ? 0 : 2.5 * (1 - ei(q)); b.o.position.set(p[0], .08 + fall + (a > 0 && a < 1 ? .25 * sin(PI * a) : 0), p[2]); b.set(a); let sc = 1.05; if (i === key5(2, 2) && t > T.good && t < T.goes) sc *= 1 + .18 * abs(sin((t - T.good) * 5)); if (t > s.u[3].s && t < s.u[5].s && !a) b.o.rotation.z = .1 * sin(t * 6 + i * 1.7) * Math.max(0, sin(t * 1.3 + i)); else b.o.rotation.z = 0; b.o.scale.setScalar(sc); });
      const here = come(t); if (here) gd.talk(mouth(s, 'g', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, m = s.my.since(t), set = new Set(m.keys());
    const head = (str, c, z = 62) => k.tag(str, [540, 386], c, { z });
    const pts = q => { const [x, , z] = cellAt(q.x, q.y), h = SP / 2, mx = x + q.a * h, mz = z + q.b * h; return [[mx - q.b * h, .02, mz - q.a * h], [mx + q.b * h, .02, mz + q.a * h], [mx, .05, mz]]; };
    const side_ = (q, c, w = 13, g = 1) => { const [a, b] = pts(q); k.line(a, b, c, w, { k: g }); };
    const num = (str, q, c, g = 1, r = 30) => { const v = P(pts(q)[2]); k.disc(str, v[0], v[1], r, c, { k: g, tc: '#ffffff' }); };
    if (t < s.u[1].s) return;
    if (t < s.u[2].s) { if (t > T.drop) head('25 strawberries', 'g'); }
    else if (t < s.u[3].s) { if (t > T.least) { const c = P([cellAt(2, 2)[0], .4, cellAt(2, 2)[2]]); [[1, 2, T.least], [2, 1, T.next]].forEach(([x, y, q]) => { if (t < q) return; const a = P([cellAt(x, y)[0], .45, cellAt(x, y)[2]]); k.arrow(a[0], a[1], lerp(a[0], c[0], .72), lerp(a[1], c[1], .72), 'r', 14, { k: cl((t - q) / .3), h: 34 }); }); head(t > T.goes ? 'now it goes too' : '2 mouldy neighbours', 'r'); } }
    else if (t >= T.look && t < s.u[6].s - .1) { if (t > T.edge) { const L = around(edgeOf(set)); L.forEach((q, i) => side_(q, 'g', 15, cl((t - T.edge - i * .12) / .25))); if (t > T.four - .4) L.forEach((q, i) => num(String(i + 1), q, 'b', cl((t - T.four + .4 - i * .12) / .2))); head(t > T.four ? 'edge: 4 sides' : 'the edge', 'g'); } }
    else if (t >= s.u[6].s - .05 && t < s.u[8].s - .05) { const before = new Set([key5(1, 2), key5(2, 1)]); const fresh = t >= T.neu; const L = edgeOf(set); const shared = fresh && t < s.u[7].s + .2 ? edgeOf(before).filter(q => q.x + q.a === 2 && q.y + q.b === 2) : [];
      L.forEach(q => { const isNew = fresh && q.x === 2 && q.y === 2; side_(q, isNew && t > T.app - .2 ? 'n' : isNew && t < T.app - .2 ? '#fff4e2' : 'g', 15, 1); });
      if (shared.length && t > T.touch - .3) { const fade = cl((t - T.gone) / .35); if (fade < 1) shared.forEach(q => side_(q, 'r', 17, 1 - fade)); else shared.forEach(q => { const v = P(pts(q)[2]); k.cross(v[0], v[1], 26, 'r', cl((t - T.gone - .35) / .25), 12); }); }
      head(t < T.neu ? `edge: ${L.length}` : t < T.gone ? '2 sides already touching' : t < T.app ? '2 sides disappear' : t < s.u[7].s ? '2 new ones appear' : t < T.never ? `edge: still ${L.length}` : 'never longer', t < T.gone ? 'g' : t < T.app ? 'r' : 'n', 56); }
    else if (t >= T.tray - .2 && t < s.u[9].s - .1) { const L = around(edgeOf(set)), C_ = ['r', 'b', 'p', 'n', 'g']; const n = Math.floor(cl((t - T.tray) / Math.max(.5, T.twenty - T.tray + .2)) * 20.01); L.forEach((q, i) => { if (i >= n) return; const grp = Math.floor(i / 4), col = t > T.each + .2 + grp * .22 ? C_[grp] : 'g'; side_(q, col, 16, 1); num(t > T.each + .2 + grp * .22 ? String(i % 4 + 1) : String(i + 1), q, col === 'g' ? '#b9670f' : col, 1, 29); }); head(t < T.each ? `edge: ${n} sides` : t < T.need ? '4 sides each' : 'at least 5', t < T.need ? 'g' : 'n'); }
    else if (t >= s.u[9].s - .1 && t < s.u[11].s - .4) { if (set.size) { edgeOf(set).forEach(q => side_(q, 'g', 14, 1)); const e = edgeOf(set).length; head(set.size <= 5 && t < T.W[0] ? (t > T.line ? '5 in a diagonal: edge 20' : `edge: ${e}`) : set.size === 25 ? 'all 25, edge still 20' : `${set.size} mouldy, edge ${e}`, set.size === 25 ? 'n' : 'g', 56); } else if (t > T.enough) head('5 is enough', 'n'); }
  },
});
// ------------------------------------------------------------------ 26 · four weights. The baker's counter: a balance that really tips, a sack to weigh, and weights hopping from pan to pan
const WT = { 1: [.21, .34, '#41598a'], 3: [.27, .44, '#2e7ec2'], 9: [.33, .56, '#2f9170'], 27: [.43, .72, '#8a4a9a'] };
const OLD = { 1: [.21, .34, '#c9791f'], 2: [.25, .4, '#c9791f'], 4: [.3, .5, '#c9791f'], 8: [.37, .62, '#c9791f'] };
const ARM_ = 1.65, PY = 1.75, PARK = [-1.35, -.55, .35, 1.4];
// which side each weight goes on to weigh n: +1 opposite the sack, -1 with it, 0 off
const tern = n => [1, 3, 9, 27].map(() => { let r = ((n % 3) + 3) % 3; if (r === 2) r = -1; n = (n - r) / 3; return r; });
F.QQ26 = lesson({
  skin: skinOf('92,42,24'), n: 14, ask: 5, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], step: 12, mood: 'pastel', look: look([.93, .62, .36], [.98, .8, .55]), music: 'lofi*.7', cy: [820, 950, 645], y0: 1000, rowZ: 48, rowH: 62,
  facts: [['2@4', 'weights', 'any 4', 'g'], ['3@gaps', 'kilos', 'no gaps', 'b'], ['4@either', 'sides', 'either', 'n']],
  work: [['7@15', 'one side: 1,2,4,8 = {g|15}'], ['8@3', 'add, take, off: so 1,3,9,27'], ['10@take', '5 = 9 − 3 − 1'], ['11@27', '1 + 3 + 9 + 27 = 40']], answer: ['12@40', 'every kilo up to 40'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    put(s, rb(16, 12, .4, .1, '#e58f55', .025, 2), 0, 3, -3.4); for (let y = 0; y < 9; y++) for (let x = -4; x <= 4; x++) put(s, rb(1.1, .5, .1, .08, ['#f0a066', '#e8925a', '#f4ac72'][(x + y * 2 + 8) % 3], .01, (x + y + 9) % 3 + 1), x * 1.16 + (y % 2) * .58, .1 + y * .57, -3.18);
    put(s, rb(16, .55, 6, .1, '#e7bd7f', .016, 3), 0, -.62, .2); put(s, rb(16, 2.5, .2, .06, '#a96b3c', .012, 4), 0, -1.85, 3.15);
    put(s, rb(7, .14, .8, .05, '#8a5430', .012, 6), 0, 5.0, -2.9); for (const x of [-2.2, -.7, .8, 2.25]) { put(s, ball(.42, '#d8933f', .03, 2), x, 5.35, -2.85, 1.45, .75, .9); for (const q of [-.22, .05, .32]) put(s, rb(.07, .06, .5, .02, '#f4cf8a', .003, 1), x + q, 5.64, -2.75).rotation.y = .5; }
    // the balance
    put(s, rb(2.2, .28, 1.3, .1, '#cf3b2c', .012, 5), 0, .08, -.25); put(s, cyl(.17, .3, PY - .25, '#cf3b2c', .012, 3), 0, .18, -.45); put(s, ball(.18, '#f0c043', .008, 2), 0, PY + .04, -.27);
    const beam = put(s, rb(2 * ARM_ + .25, .15, .14, .06, '#cf3b2c', .006, 4), 0, PY, -.45);
    const pans = [-1, 1].map(q => { const o = new THREE.Group(); put(o, cyl(.09, .11, .42, '#a83024', .006, 2), 0, 0, -.45); put(o, rb(.18, .1, .55, .04, '#a83024', .005, 1), 0, .36, -.22); put(o, cyl(1.24, 1.0, .14, '#f0c043', .01, 3), 0, .42, 0, 1, 1, .62); s.add(o); return o; });
    const needle = put(s, rb(.05, .75, .05, .02, '#3a2418', .002, 1), 0, PY + .4, -.33);
    const weight = (v, [r, h, c]) => { const o = new THREE.Group(); put(o, cyl(r * .86, r, h, c, .008, 2), 0, 0, 0); put(o, cyl(r * .22, r * .3, .12, c, .004, 2), 0, h, 0); put(o, ball(r * .3, c, .01, 1), 0, h + .14, 0, 1, .7, 1); o.userData = { v, r, h }; s.add(o); return o; };
    const W = Object.entries(WT).map(([v, a]) => weight(+v, a)), O = Object.entries(OLD).map(([v, a]) => weight(+v, a)).sort((a, b) => a.userData.v - b.userData.v); W.sort((a, b) => a.userData.v - b.userData.v);
    const sack = new THREE.Group(); put(sack, ball(.36, '#f4ead2', .025, 2), 0, .36, 0, 1.05, 1.1, .85); put(sack, cyl(.2, .13, .18, '#e9dab6', .02, 3), 0, .68, 0); put(sack, mesh('tie26', () => new THREE.TorusGeometry(.135, .035, 8, 20).rotateX(PI / 2), '#cf3b2c'), 0, .7, 0); s.add(sack);
    const T = s.T = { scales: w(2, 'scales'), four: w(2, '4'), k: [w(3, '1'), w(3, '2'), w(3, '3')], so: w(3, 'gaps'), either: w(4, 'either'), high: w(5, 'high'), one: [w(7, '1'), w(7, '2'), w(7, '4'), w(7, '8')], n15: w(7, '15'), other: w(8, 'other'), minus: w(8, 'minus'), add: w(8, 'add'), take: w(8, 'take'), off: w(8, 'stay'), three: w(8, '3'), up: s.u[8].s - .1, g: [w(9, '1'), w(9, '3'), w(9, '9'), w(9, '27')], want: w(10, '5'), p9: w(10, '9'), p3: w(10, '3'), p1: w(10, '1'), lvl: w(10, '4'), most: w(11, 'most'), a: [w(11, '1'), w(11, '3'), w(11, '9'), w(11, '27')], all: s.u[11].s, n40: w(12, '40') };
    // what is on the balance, and since when. sides: 1 right, -1 left (with the sack), 0 on the counter, null not here
    const S0 = { new: [0, 0, 0, 0], old: [null, null, null, null], sack: 0, q: 0 }, St = [{ t: 0, ...S0 }], set_ = (t, o) => St.push({ ...St[St.length - 1], ...o, t });
    const side_ = (t, key, i, v, o = {}) => { const L = [...St[St.length - 1][key]]; L[i] = v; set_(t, { [key]: L, ...o }); };
    set_(.2, { new: [null, null, null, null] }); set_(T.four - .1, { new: [0, 0, 0, 0], q: 1 });
    T.k.forEach((t, i) => set_(t - .1, { sack: i + 1 })); set_(s.u[3].s, { sack: 0 }); side_(T.either - .35, 'new', 1, 1); side_(T.either + .3, 'new', 1, -1); side_(s.u[4].s, 'new', 1, 0); set_(T.high, { sack: -1 });
    set_(s.u[6].s - .1, { new: [null, null, null, null], old: [0, 0, 0, 0], sack: 0, q: 0 }); T.one.forEach((t, i) => side_(t - .1, 'old', i, 1)); set_(T.n15 - .2, { sack: 15 });
    set_(s.u[7].s - .1, { old: [0, 0, 0, 0], sack: 0 }); side_(T.other - .2, 'old', 2, -1); side_(T.add - .15, 'old', 2, 1); side_(T.take - .15, 'old', 2, -1); side_(T.off - .15, 'old', 2, 0);
    set_(T.up, { old: [null, null, null, null] }); T.g.forEach((t, i) => side_(t - .15, 'new', i, 0));
    set_(T.want - .15, { sack: 5 }); side_(T.p9 - .1, 'new', 2, 1); side_(T.p3 - .1, 'new', 1, -1); side_(T.p1 - .1, 'new', 0, -1);
    set_(T.most - .1, { sack: 0, new: [0, 0, 0, 0] }); T.a.forEach((t, i) => side_(t - .1, 'new', i, 1)); set_(T.a[3] + .35, { sack: 40 });
    const c0 = s.u[11].s + .05, c1 = Math.max(c0 + 1.2, T.n40 - .05); for (let n = 1; n <= 40; n++) set_(lerp(c0, c1, (n - 1) / 39), { new: tern(n), sack: n, snap: 1 });
    St.sort((a, b) => a.t - b.t);
    const load = q => { let L = q.sack > 0 ? q.sack : 0, R_ = 0; [[q.new, [1, 3, 9, 27]], [q.old, [1, 2, 4, 8]]].forEach(([sd, v]) => sd.forEach((d, i) => { if (d === 1) R_ += v[i]; if (d === -1) L += v[i]; })); return R_ - L; };
    const angle = q => { const d = load(q); return d ? -Math.sign(d) * Math.min(.17, .07 + .006 * abs(d)) : 0; };
    const at_ = t => { let i = 0; while (i + 1 < St.length && St[i + 1].t <= t) i++; return i; };
    const angleAt = t => { const i = at_(t); if (St[i].snap) return angle(St[i]); let a = 0; for (let j = 0; j <= i; j++) { if (St[j].snap) break; const k = cl((t - St[j].t - .18) / .35); if (k <= 0) continue; a = lerp(a, angle(St[j]), k >= 1 ? 1 : back(k)); } return a; };
    const panPos = (sg, a) => [sg * ARM_ * cos(a), PY + sg * ARM_ * sin(a)];
    // where each thing rests in a state
    const places = (q, a) => { const out = new Map(); for (const sg of [-1, 1]) { const items = []; if (sg < 0 && q.sack) items.push([sack, .38]); [[q.new, W], [q.old, O]].forEach(([sd, L]) => sd.forEach((d, i) => { if (d === sg) items.push([L[i], L[i].userData.r]); })); const tot = items.reduce((z, x) => z + 2 * x[1] + .02, 0), squeeze = Math.min(1, 2.4 / tot); const [px, py] = panPos(sg, a); let x = -tot / 2; for (const [o, r] of items) { out.set(o, [px + (x + r + .01) * squeeze, py + .56, 0]); x += 2 * r + .02; } }
        [[q.new, W], [q.old, O]].forEach(([sd, L]) => sd.forEach((d, i) => { if (d === 0) out.set(L[i], [PARK[i], -.07, .85]); })); return out; };
    s.my = { St, at_, W, O, sack, places, angleAt };
    s.sfx.push({ n: 'thud', t: T.four + .15, g: .4 }, ...T.k.map(t => ({ n: 'pop', t, g: .35 })), ...[T.either - .2, T.either + .45, ...T.one, T.other, T.add, T.take, T.off, T.p9, T.p3, T.p1, ...T.a].map(t => ({ n: 'thud', t: t + .2, g: .35 })), { n: 'coin', t: T.n15, g: .4 }, { n: 'coin', t: T.lvl, g: .45 }, ...N(14, i => ({ n: 'tick', t: lerp(c0, c1, i / 13), g: .35 })));
    // the baker
    const bk = person({ skin: '#a8683f', top: '#fff6e6', hair: '#2a1a16', style: 0, sd: 2 }); put(bk, cyl(.3, .27, .22, '#ffffff', .012, 3), 0, 1.68, -.02); put(bk, ball(.34, '#ffffff', .04, 4), 0, 1.99, -.02, 1.05, .68, 1); put(bk, ball(.13, '#2a1a16', .05, 2), 0, 1.3, .31, 1.6, .45, .6); bk.lips.position.z = .34;
    bk.arm(-1, -.3, .72, .46); bk.arm(1, .3, .72, .46); put(bk, rb(.52, .6, .3, .12, '#f4ead2', .02, 3), 0, .72, .52); put(bk, texq(.42, .24, (g, W_, H) => { g.fillStyle = '#cf3b2c'; g.fillRect(0, 0, W_, H); g.fillStyle = '#ffffff'; g.font = `${H * .66}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FLOUR', W_ / 2, H * .54); }, 0, 0, 0, 0, { res: 500 }), 0, .7, .69); s.add(bk);
    const come = guest(s, null, { obj: bk, unit: .68, up: 1.42, x: 540, y: 620, h: 280, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'BARCLAYS', 'Four weights #26', 0, 4.0, .6, 2.4, '#00aeef');
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 1.45, 0], az: 0, el: 15, h: 11.2, fov: 24 }, 1.7]], .1);
    return t => { sg.tick(t);
      const i = at_(t), q = St[i], a = angleAt(t), prev = St[Math.max(0, i - 1)];
      beam.rotation.z = a; beam.position.set(0, PY, -.45); needle.rotation.z = a; needle.position.set(-sin(a) * .4, PY + .4 * cos(a), -.33);
      pans.forEach((o, j) => { const [x, y] = panPos(j ? 1 : -1, a); o.position.set(x, y, 0); });
      const now = places(q, a), was = places(prev, a), k = q.snap ? 1 : cl((t - q.t) / .36);
      for (const o of [...W, ...O, sack]) { const B = now.get(o); o.visible = !!B; if (!B) continue; let A = was.get(o); if (!A) A = [B[0], B[1] + 2.6, B[2]]; const e = eio(k), moved = Math.hypot(A[0] - B[0], A[2] - B[2]) > .3; o.position.set(lerp(A[0], B[0], e), lerp(A[1], B[1], e) + (moved ? .9 * sin(PI * k) : 0), lerp(A[2], B[2], e)); }
      const here = come(t); if (here) bk.talk(mouth(s, 'b', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, { St, at_, W, O, sack } = s.my, q = St[at_(t)];
    const head = (str, c, z = 66) => k.tag(str, [540, 386], c, { z });
    if (t < s.u[1].s) return;
    // numbers on the weights and on the sack
    for (const o of [...W, ...O]) { if (!o.visible) continue; const u = o.userData, p = P([o.position.x, o.position.y + u.h * .5, o.position.z + u.r]); k.disc(q.q ? '?' : String(u.v), p[0], p[1], u.v > 20 ? 38 : 33, '#fff4e2', { tc: '#54291d' }); }
    if (sack.visible && q.sack) { const p = P([sack.position.x, sack.position.y + .34, .36]); k.tag(q.sack < 0 ? '? kg' : `${q.sack} kg`, [p[0], p[1]], 'w', { z: 44 }); }
    if (t < s.u[2].s) { if (t > T.four) head('any 4 weights', 'g'); }
    else if (t < s.u[3].s) { const n = T.k.filter(x => t >= x - .1).length; if (n) head(['1 kg', '1, 2 kg', '1, 2, 3 kg'][n - 1] + (t > T.so ? ' ... no gaps' : ''), 'b'); }
    else if (t < s.u[4].s) { if (t > T.either - .35) head('either side', 'n'); }
    else if (t < s.u[6].s - .1) { if (t > T.high) head('how high?', 'g', 76); }
    else if (t < s.u[7].s - .1) { const sum = q.old.reduce((a, d, i) => a + (d === 1 ? [1, 2, 4, 8][i] : 0), 0); head(t > T.n15 ? 'one side: up to 15' : sum ? `one side: ${sum} kg` : 'one side only', 'g', 60); }
    else if (t < T.up) { const d = q.old[2]; head(t > T.three ? '3 choices each' : t < T.other ? 'the other side?' : d === 1 ? 'add it: +4' : d === -1 ? (t > T.take - .15 ? 'take away: −4' : 'it counts as −4') : 'or leave it off: 0', d === -1 ? 'r' : d === 1 ? 'n' : 'b', 62); }
    else if (t < T.want - .15) { if (t > T.g[0] - .15) head(['1', '1, 3', '1, 3, 9', '1, 3, 9, 27'][T.g.filter(x => t >= x - .15).length - 1], 'g', 72); }
    else if (t < T.most - .1) head(t > T.lvl ? '5 = 9 − 3 − 1' : 'weigh 5 kg', t > T.lvl ? 'n' : 'b');
    else if (t < s.u[11].s) head(t > T.a[3] + .3 ? '40 kg' : 'all on one side', t > T.a[3] + .3 ? 'n' : 'g', 72);
    else if (t < s.u[12].s - .4) head(`${q.sack} kg`, q.sack === 40 ? 'n' : 'g', 96);
  },
});
export default F;
