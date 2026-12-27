// Clay, batch b3, first set: half a pizza, five plates, six burgers, the chilli biscuit. Runs on core/lesson.mjs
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


const span = (a, b, n) => N(n, i => lerp(a, b, n > 1 ? i / (n - 1) : 0));
const seg = (k, a, b, c, w, q = 1, o) => { if (q > 0) k.line(a, b, c, w, { k: q, ...o }); };
const fade = (t, a, b = 1e9, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// a flat shape lying on the table: points are [x, z]
const slab = (pts, h, c) => { const sh = new THREE.Shape(); pts.forEach(([x, z], i) => i ? sh.lineTo(x, -z) : sh.moveTo(x, -z)); return new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }).rotateX(-PI / 2), mat(c, {})); };
// keep the part of a polygon on one side of the line through c in direction d
const side = (poly, c, d, sg) => { const f = p => sg * (d[0] * (p[1] - c[1]) - d[1] * (p[0] - c[0])), out = []; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], fa = f(a), fb = f(b); if (fa >= -1e-9) out.push(a); if (fa * fb < -1e-12) { const u = fa / (fa - fb); const q = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; q.cut = 1; out.push(q); } }); return out; };
// ------------------------------------------------------------------ 208 · half a pizza. A rectangular pizza with a tilted rectangle cut out, on a checked tablecloth
const RW = 2.1, RH = 1.55, RECT = [[-RW, -RH], [RW, -RH], [RW, RH], [-RW, RH]], HC = [.82, -.46], HA = .55, HOLE = [[-.72, -.45], [.72, -.45], [.72, .45], [-.72, .45]].map(([x, z]) => [HC[0] + x * Math.cos(HA) - z * sin(HA), HC[1] + x * sin(HA) + z * Math.cos(HA)]);
const PEP = [[-1.6, -1.05], [-.45, -1.1], [-1.45, .15], [.0, -.55], [-.75, .75]].flatMap(([x, z]) => [[x, z], [-x, -z]]);
const inHole = ([x, z]) => { const u = (x - HC[0]) * Math.cos(HA) + (z - HC[1]) * sin(HA), v = -(x - HC[0]) * sin(HA) + (z - HC[1]) * Math.cos(HA); return abs(u) < .95 && abs(v) < .66; };
const TOP = .27;
const piece = (poly, c, peps) => { const o = new THREE.Group(); o.add(slab(poly, .24, c)); poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; const edge = (abs(abs(a[0]) - RW) < 1e-6 && abs(a[0] - b[0]) < 1e-6) || (abs(abs(a[1]) - RH) < 1e-6 && abs(a[1] - b[1]) < 1e-6); if (!edge) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = rb(L + .02, .2, .2, .09, '#d98a3a', .008, i + 1); m.position.set((a[0] + b[0]) / 2, .22, (a[1] + b[1]) / 2); m.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); o.add(m); }); peps.forEach(([x, z], i) => put(o, cyl(.17, .18, .06, '#c8362c', .006, i + 2), x, .235, z)); return o; };
F.QQ208 = lesson({
  skin: skinOf('90,36,30'), n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], step: 12, mood: 'pastel', look: look([.96, .72, .56], [.98, .84, .68]), music: 'waltz*.6', cy: [840, 970, 630], y0: 1000, rowZ: 48, rowH: 62,
  facts: [['2@rectangle', 'slice gone', 'a rectangle', 'r'], ['3@2', 'people', '2', 'b'], ['3@one', 'cuts', '1 straight', 'g']],
  work: [['7@halves', 'through the middle: {n|2 halves}'], ['9@works', 'the hole: the same'], ['10@both', '1 line through {g|both middles}'], ['11@half', 'each: ½ pizza − ½ hole']], answer: ['13@cut', 'cut through both middles'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, .4, 14, .1, '#d8564a', .02, 3), 0, -.22, 0); for (let i = -5; i <= 5; i++) { put(s, rb(.55, .02, 14, .008, '#e8776a', .002, 1), i * 1.25, -.01, 0); put(s, rb(16, .02, .55, .008, '#e8776a', .002, 2), 0, -.005, i * 1.25); }
    put(s, rb(16, 9, .4, .1, '#f4c9a0', .025, 2), 0, 3, -7);
    put(s, rb(2 * RW + .5, .14, 2 * RH + .5, .07, '#5a3426', .012, 7), 0, .03, 0);
    const d = [HC[0], HC[1]], dl = Math.hypot(...d), nrm2 = [-d[1] / dl, d[0] / dl];   // the final cut: pizza middle to hole middle
    const halves = [1, -1].map(sg => { let P_ = side(RECT, [0, 0], d, sg); const hp = side(HOLE, [0, 0], d, sg); const i = P_.findIndex((p, j) => p.cut && P_[(j + 1) % P_.length].cut); const B = P_[i];
      // the hole's half, walked from the cut point nearest to where the edge starts
      const j = hp.findIndex((p, m) => p.cut && hp[(m + 1) % hp.length].cut); let notch = N(hp.length, m => hp[(j + 1 + m) % hp.length]); const dist = p => Math.hypot(p[0] - B[0], p[1] - B[1]); if (dist(notch[0]) > dist(notch[notch.length - 1])) notch.reverse();
      P_ = [...P_.slice(0, i + 1), ...notch, ...P_.slice(i + 1)]; const o = piece(P_, '#f7b733', PEP.filter(p => sg * (d[0] * p[1] - d[1] * p[0]) > 0 && !inHole(p))); s.add(o); o.sg = sg; return o; });
    const plug = new THREE.Group(); plug.add(slab(HOLE, .24, '#f7b733')); s.add(plug);
    const DA = -1.05, dd = [Math.cos(DA), sin(DA)];
    const demo = [1, -1].map(sg => { const o = piece(side(RECT, [0, 0], dd, sg), sg > 0 ? '#f7b733' : '#ee7f2a', PEP.filter(p => sg * (dd[0] * p[1] - dd[1] * p[0]) > 0 && !inHole(p))); s.add(o); return o; });
    // the 2 of you, behind the table
    const two = [person({ skin: '#f0b48c', top: '#4a86c8', hair: '#5a3520', style: 0, sd: 2 }), person({ skin: '#a8683f', top: '#3fa567', hair: '#2a1a16', style: 3, sd: 5 })]; two.forEach((o, i) => { o.scale.setScalar(.9); o.arm(-1, -.2, .62, .42); o.arm(1, .2, .62, .42); s.add(o); });
    const me = person({ skin: '#f6c6a0', top: '#35477d', hair: '#3a241a', style: 0, sd: 7 }); put(me, ball(.34, '#b8303a', .02, 2), .04, 1.72, -.02, 1.15, .34, 1.1); put(me, ball(.06, '#b8303a', .01, 2), .04, 1.86, -.02); for (const q of [-1, 1]) put(me, ball(.085, '#3a241a', .03, 3), q * .09, 1.31, .32, 1.35, .4, .5).rotation.z = -q * .3; for (let i = 0; i < 3; i++) put(me, rb(.66, .08, .45, .03, '#f4f0e6', .003, 1), 0, .42 + i * .2, 0); me.arm(-1, -.14, .66, .45); me.arm(1, .28, .72, .5); const pl = new THREE.Group(); put(pl, cyl(.42, .34, .06, '#ffffff', .003, 2), 0, 0, 0); put(pl, cyl(.27, .27, .02, '#e8edf4', .002, 2), 0, .055, 0); pl.position.set(0, .78, .66); pl.rotation.x = 1.15; me.add(pl); for (let i = 0; i < 5; i++) put(pl, ball(.018, '#c98a3a', .02, i + 1), .14 * sin(i * 2.4), .08, .14 * cos(i * 1.7)); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 620, h: 300, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'GOLDMAN SACHS', 'Half a pizza #208', 0, 3.6, .4, 2.5, '#c8442c');
    const T = s.T = { cut: w(2, 'cut'), rect: w(2, 'rectangle'), angle: w(2, 'angle'), two: w(3, '2'), one: w(3, 'one'), meas: w(6, 'measure'), no: w(6, "don't"), whole: w(7, 'whole'), mid: w(7, 'middle'), halves: w(7, 'halves'), spin: w(7, 'matter'), turn: w(8, 'each'), round: w(8, 'turned'), hole: w(9, 'hole'), hmid: w(9, 'middle'), same: w(9, 'same'), need: s.u[9].s, both: w(10, 'both'), line: w(10, 'line#2'), each: w(11, 'half'), minus: w(11, 'minus'), find: w(12, 'find'), join: w(12, 'join'), so: w(13, 'cut'), sm: w(13, 'hole') };
    T.round = lerp(T.turn, T.round, .25); T.back = s.u[6].s - .2; T.swap = s.u[7].s - .15; T.unswap = s.u[8].s - .2;
    s.sfx.push({ n: 'slideup', t: T.cut, g: .4 }, { n: 'pop', t: T.two, g: .4 }, { n: 'wrong', t: T.no, g: .25 }, { n: 'thud', t: T.back + .6, g: .4 }, { n: 'swoop', t: T.round, g: .4 }, { n: 'ding', t: T.same, g: .35 }, { n: 'swish', t: T.line, g: .4 }, { n: 'slide', t: T.each, g: .4 }, { n: 'click', t: T.join, g: .5 }, { n: 'swish', t: T.so, g: .5 }, { n: 'slide', t: T.so + .5, g: .4 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .2, -.2], az: 0, el: 60, h: 9, fov: 26 }, 1.6], [{ t: s.u[5].s - .2 }, { at: [0, .2, 0], az: 0, el: 68, h: 10.2, fov: 26 }, 1.2]]);
    return t => { sg.tick(t);
      const open = t < T.swap || t >= T.unswap;
      const apart = eio((t - T.each + .1) / .6) * (1 - eio((t - T.find + .3) / .5)) + eio((t - T.so - .35) / .6);
      halves.forEach(o => { o.visible = open; o.position.set(o.sg * nrm2[0] * .2 * apart, 0, o.sg * nrm2[1] * .2 * apart); });
      // the slice: taken at the start, put back to make the rectangle whole, taken again
      const gone = eio((t - T.cut) / .9), ret = eio((t - T.back) / .8), again = eio((t - T.unswap) / .7); let px = 0, py = 0;
      if (t < T.back) { px = 7 * cl((gone - .35) / .65); py = .9 * Math.min(1, gone * 2.5); } else { px = 7 * (1 - ret); py = .9 * (1 - cl((ret - .7) / .3)); }
      if (t >= T.unswap) { px = 7 * cl((again - .3) / .7); py = .9 * Math.min(1, again * 3); }
      plug.position.set(px, py, 0); plug.visible = (px < 6.8) && (t < T.swap || t >= T.unswap);
      // two halves of a whole pizza, one turning round onto the other
      const q = eio((t - T.round + .1) / 1.1), up = cl((t - T.turn) / .4); demo.forEach((o, i) => { o.visible = !open; o.position.set(0, 0, 0); o.rotation.y = 0; }); if (!open) { demo[1].rotation.y = PI * q; demo[1].position.y = .55 * up - .29 * cl((q - .85) / .15); }
      two.forEach((o, i) => { const come_ = back(cl((t - T.two - i * .15) / .45)); o.visible = t > T.two + i * .15 && t < s.u[3].s + .25; o.position.set((i ? 1.25 : -1.25), lerp(-1.5, .0, come_), -2.55 - 4 * ei((t - s.u[3].s + .35) / .6)); o.talk(0); o.rotation.z = .03 * sin(t * 2 + i * 3); });
      s.apart = apart; s.open = open; s.lift = plug.visible;
      const here = come(t); if (here) me.talk(mouth(s, 'f', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, Y = [0, TOP + .02, 0][1];
    const at = ([x, z], y = Y) => P([x, y, z]), v = ([x, z], y = Y) => [x, y, z];
    const d = [HC[0], HC[1]], dl = Math.hypot(...d), u = [d[0] / dl, d[1] / dl];
    const ray = (c, a, L, col, q = 1, o) => { seg(k, v([c[0] - cos(a) * L * q, c[1] - sin(a) * L * q], .5), v([c[0] + cos(a) * L * q, c[1] + sin(a) * L * q], .5), col, 12, 1, o); };
    const shade_ = (poly, col, a) => k.pts(poly.map(p => at(p)), col, 0, { fill: col, a, close: 1, casing: null });
    const dot = (p, col, q) => { if (q <= 0) return; const a = at(p, .42); k.disc(' ', a[0], a[1], 24, col, { k: q }); };
    const outline = (poly, col, q, dash) => { if (q > 0) k.pts(poly.map(p => at(p)), col, 9, { close: 1, a: q, dash }); };
    // line 2: the shape of what's gone
    if (t > T.rect - .1 && t < s.u[1].e + .3) outline(HOLE, 'w', fade(t, T.rect - .1, s.u[1].e), [22, 14]);
    if (t > T.angle && t < s.u[1].e + .3) { const q = fade(t, T.angle, s.u[1].e); seg(k, [HC[0], .45, HC[1]], [HC[0] + 1.2, .45, HC[1]], 'w', 8, q, { dash: [14, 12] }); seg(k, [HC[0], .45, HC[1]], [HC[0] + 1.2 * cos(HA), .45, HC[1] + 1.2 * sin(HA)], 'g', 9, q); k.tag('tilted', [HC[0] + .9, .4, HC[1] + 1.25], 'g', { z: 56, k: q }); }
    if (t > T.two && t < s.u[2].e + .3) k.tag('2 of you', [0, 1.1, -2.5], 'b', { z: 60, a: fade(t, T.two, s.u[2].e), dy: -10 });
    if (t > T.one && t < s.u[2].e + .2) { const q = fade(t, T.one, s.u[2].e); ray([0, 0], -.15, 2.6, 'w', cl((t - T.one) / .4), { dash: [30, 18], a: q }); }
    // line 6: measuring, which we don't need to
    if (t > T.meas - .2 && t < s.u[5].e + .15) { const q = cl((t - T.meas + .2) / .5); k.dim(v([-RW, RH + .22]), v([RW, RH + .22]), '? cm', 's', { k: q }); k.dim(v([-RW - .3, -RH]), v([-RW - .3, RH]), '?', 's', { k: q }); k.dim(v(HOLE[0], .5), v(HOLE[1], .5), '?', 's', { k: q }); if (t > T.no) { const p = at([0, .3]); k.cross(p[0], p[1], 90, 'r', cl((t - T.no) / .35), 22); } }
    // line 7: any cut through the middle of a whole rectangle
    if (t > T.mid - .15 && t < T.swap) { const a = lerp(.05, PI - 1.05, eio((t - T.spin + .2) / Math.max(1, s.u[6].e - T.spin - .1))), dd = [cos(a), sin(a)]; const q = cl((t - T.halves + .15) / .3); if (q > 0) { shade_(side(RECT, [0, 0], dd, 1), 'b', .42 * q); shade_(side(RECT, [0, 0], dd, -1), 'n', .42 * q); } ray([0, 0], a, 2.35, 'w', cl((t - T.mid + .15) / .35)); dot([0, 0], 'g', cl((t - T.mid + .15) / .3)); if (q > 0 && t < T.spin) { const n = [-sin(a), cos(a)]; k.tag('half', v([n[0] * .9, n[1] * .9], .6), 'b', { k: q, z: 62 }); k.tag('half', v([-n[0] * .9, -n[1] * .9], .6), 'n', { k: q, z: 62 }); } if (t > T.spin) k.tag('any angle', v([0, RH + .34]), 'w', { k: cl((t - T.spin) / .25), z: 58 }); }
    // line 8: one half turned round is the other
    if (!s.open) { if (t < T.round) ray([0, 0], -1.05, 2.2, 'w'); dot([0, 0], 'g', 1); if (t > T.round + 1.05) { outline(side(RECT, [0, 0], [cos(-1.05), sin(-1.05)], 1), 'n', 1); k.tag('it fits exactly', v([0, RH + .34]), 'n', { k: cl((t - T.round - 1.05) / .25), z: 58 }); } else if (t > T.turn) k.tag('turn it round', v([0, RH + .34]), 'w', { k: cl((t - T.turn) / .25), z: 58 }); }
    // line 9: the same for the hole
    if (s.open && t > T.hole - .2 && t < T.need) { const q = cl((t - T.hole + .2) / .3); outline(HOLE, 'w', q, [22, 14]); if (t > T.hmid - .15) { const a = lerp(2.2, 3.5, eio((t - T.hmid - .2) / Math.max(.8, T.same - T.hmid))); const dd = [cos(a), sin(a)], f = cl((t - T.same + .5) / .3); if (f > 0) { shade_(side(HOLE, HC, dd, 1), 'b', .75 * f); shade_(side(HOLE, HC, dd, -1), 'n', .75 * f); } ray(HC, a, 1.25, 'w', cl((t - T.hmid + .15) / .35)); dot(HC, 'b', cl((t - T.hmid + .15) / .3)); if (t > T.same) { const n = [-sin(a), cos(a)], e = cl((t - T.same) / .25); k.tag('same', v([HC[0] + n[0] * 1.15, HC[1] + n[1] * 1.15], .6), 'b', { k: e, z: 58 }); k.tag('same', v([HC[0] - n[0] * 1.15, HC[1] - n[1] * 1.15], .6), 'n', { k: e, z: 58 }); } } }
    // line 10: one line through both middles
    const A = [-u[0] * 2.5, -u[1] * 2.5], B = [u[0] * 2.5, u[1] * 2.5];
    if (t > T.need && t < T.each) { dot([0, 0], 'g', cl((t - T.need) / .3)); dot(HC, 'b', cl((t - T.both) / .3)); if (t > T.both && t < T.line) { k.tag('pizza middle', v([-.2, .75]), 'g', { k: cl((t - T.need - .2) / .25), z: 50 }); k.tag('hole middle', v([HC[0] + .2, HC[1] - .9], .5), 'b', { k: cl((t - T.both) / .25), z: 50 }); } seg(k, v(A, .5), v(B, .5), 'w', 13, cl((t - T.line + .1) / .5)); }
    // line 11: what each of you gets
    if (t > T.each + .25 && t < T.find - .25) { const n = [-u[1], u[0]], q = fade(t, T.each + .25, T.find - .5); [1, -1].forEach((g, i) => { k.tag('½ pizza', [g * n[0] * 1.15 - (g > 0 ? .25 : .1), 1, g * n[1] * 1.15 + (g > 0 ? .2 : -.1)], i ? 'n' : 'b', { z: 58, a: q }); if (t > T.minus) k.tag('− ½ hole', [g * n[0] * 1.15 - (g > 0 ? .25 : .1), 1, g * n[1] * 1.15 + (g > 0 ? .2 : -.1)], i ? 'n' : 'b', { z: 52, dy: 72, a: q * cl((t - T.minus) / .25) }); }); }
    // line 12: corners to corners finds a middle
    if (t > T.find && t < s.u[11].e + .2) { const q = cl((t - T.join) / .4), q2 = cl((t - T.join - .9) / .4); outline(HOLE, 'w', q2, [22, 14]); seg(k, v(RECT[0], .5), v(RECT[2], .5), 'g', 9, q); seg(k, v(RECT[1], .5), v(RECT[3], .5), 'g', 9, q); dot([0, 0], 'g', cl((t - T.join - .4) / .3)); seg(k, v(HOLE[0], .5), v(HOLE[2], .5), 'b', 9, q2); seg(k, v(HOLE[1], .5), v(HOLE[3], .5), 'b', 9, q2); dot(HC, 'b', cl((t - T.join - 1.3) / .3)); }
    // line 13: the cut
    if (t > s.u[12].s - .1) { const q = cl((t - T.so + .2) / .4), gap = 1 - cl((t - T.so - .35) / .3); if (gap > 0) seg(k, v(A, .5), v(B, .5), 'w', 13, q, { a: gap }); dot([0, 0], 'g', fade(t, s.u[12].s, T.so + .3)); dot(HC, 'b', fade(t, T.sm - .2, T.sm + .5)); }
  },
});
// ------------------------------------------------------------------ 5 · five plates, three spots. The kitchen worktop: three mats, plates hop next door only
const PR = [.5, .66, .82, .97, 1.12], PC = ['#e8504a', '#f2a52c', '#3fa567', '#3f86d8', '#9a5cc4'], PH = .3, MX = [-2.35, 0, 2.35, -8];
const dish = i => { const o = new THREE.Group(), r = PR[i]; put(o, cyl(r, r * .82, PH - .035, PC[i], .006, i + 1), 0, 0, 0); put(o, cyl(r * .68, r * .68, .02, shade(PC[i], 1.22), .003, i + 2), 0, PH - .045, 0); const rim = mesh(`rim5${i}`, () => new THREE.TorusGeometry(r - .07, .045, 8, 48).rotateX(PI / 2), '#fff4e2'); put(o, rim, 0, PH - .045, 0); return o; };
F.QQ5 = lesson({
  skin: skinOf('30,70,80'), n: 16, ask: 4, feats: ['Brainteasers', 'Sequences', 'Interview questions'], step: 12, mood: 'pastel', look: look([.5, .78, .76], [.82, .94, .9]), music: 'quirky*.65', cy: [840, 960, 640], y0: 972, rowZ: 45, rowH: 55, chipZ: 42,
  facts: [['2@5', '', '5 plates', 'g'], ['3@one', '', 'move 1', 'b'], ['3@big', '', 'no big on small', 'r'], ['3@next', '', 'next door only', 'n']],
  work: [['7@That\'s', '1 plate: {g|2}'], ['10@last', '2 plates: {g|8}'], ['12@turns', '3×2+2 = 8, then {g|26}, {g|80}'], ['13@3', '5 plates: 3×80+2 = {n|242}']], answer: ['14@242', '242 moves'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(18, .5, 6.5, .12, '#d8a064', .02, 3), 0, -.33, 0); put(s, rb(18, 2.2, .3, .1, '#4f9a94', .02, 4), 0, -1.6, 3.05); put(s, rb(18, 12, .4, .1, '#8fd0c6', .02, 2), 0, 3, -4);
    for (let x = -5; x <= 5; x++) for (let y = 0; y < 3; y++) put(s, rb(1.02, 1.02, .08, .1, (x + y) % 2 ? '#a4dcd3' : '#b6e6dd', .006, 2 + (x + y + 9) % 3), x * 1.1, y * 1.1 + .45, -3.78);
    for (const x of MX.slice(0, 3)) put(s, cyl(1.16, 1.18, .05, '#4f6f8c', .006, 5), x, -.09, 0);
    const D = N(5, i => dish(i)); D.forEach(o => s.add(o));
    const me = person({ skin: '#c98a5e', top: '#e86aa0', hair: '#2a1a16', style: 3, sd: 4 }); put(me, rb(.46, .62, .06, .03, '#fff4e2', .006, 2), 0, .42, .23); me.arm(-1, -.54, .46, .5); me.arm(1, .54, .46, .5); const held = new THREE.Group(); N(5, i => { const o = dish(4 - i); o.position.y = i * PH; o.rotation.z = .035 * sin(i * 2.6); o.position.x = .04 * sin(i * 3.1); held.add(o); }); held.scale.setScalar(.5); held.position.set(0, .34, .6); me.add(held); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 570, h: 270, roll: -.03, sfx: 'boing' });
    const sg = signIn(s, 'FLOW TRADERS', 'Five plates three spots #5', 0, 3.3, .6, 2.6, '#ff8a2a');
    // ---- where every plate goes. pile[spot] = plates on it, bottom first
    const pile = [[4, 3, 2, 1, 0], [], [], []]; const y0 = j => -.04 + j * PH; const moves = N(5, () => []); const start = N(5, i => [MX[0], y0(4 - i), 0, 0]);
    const go = (t, ids, to, d, hop = .9) => { const from = pile.findIndex(p => p.includes(ids[0])); pile[from] = pile[from].filter(i => !ids.includes(i)); ids.forEach(i => { moves[i].push({ t, d, hop, P: [[MX[to], y0(pile[to].length), 0, 0]] }); pile[to].push(i); }); };
    const set_ = (t, n, spot, d = .45) => { // exactly the n smallest on a spot, the others parked off to the left
      for (let i = 0; i < 5; i++) pile.forEach((p, j) => { const x = p.indexOf(i); if (x >= 0) p.splice(x, 1); }); for (let i = 4; i >= 0; i--) { const to = i < n ? spot : 3; moves[i].push({ t, d, hop: i < n ? .5 : 0, P: [[MX[to], y0(i < n ? n - 1 - i : 4 - i), 0, 0]] }); pile[to].push(i); } };
    const M = []; const mv = (t, ids, to, d, hop, tag) => { go(t, ids, to, d, hop); s.sfx.push({ n: 'click', t: t + d * .9, g: .4 }); M.push({ t: t + d * .8, tag }); };
    const T = s.T = { five: w(2, '5'), over: w(2, 'right'), one: w(3, 'one'), big: w(3, 'big'), next: w(3, 'next') };
    // line 3: one plate next door and back; a big one tries to sit on a small one and can't
    go(T.one, [0], 1, .4); go(T.big - .25, [1], 1, .5, 1.6); const bad = T.big + .3; moves[1].push({ t: bad + .45, d: .4, hop: .9, P: [[MX[0], y0(3), 0, 0]] }); pile[1].pop(); pile[0].push(1); T.bad = bad; go(T.next + .55, [0], 0, .45);
    s.sfx.push({ n: 'wrong', t: bad + .1, g: .3 }, { n: 'wrong', t: w(6, 'jump') + .5, g: .3 });
    // line 6: no jumping straight across
    const J = T.jump = w(6, 'jump'), stop = w(6, 'stop'); moves[0].push({ t: J - .1, d: .5, hop: 1.0, P: [[.9, 1.4, 0, 0]] }, { t: J + .55, d: .4, hop: 0, P: [[MX[0], y0(4), 0, 0]] }); go(stop - .1, [0], 1, .45); go(stop + .55, [0], 2, .45);
    // line 7: 1 plate
    const a7 = s.u[6].s; go(a7 - .05, [0], 0, .35, 1.2); set_(a7 + .4, 1, 0, .6); T.c1 = a7 + .9; const t1 = w(7, 'middle') - .1, t2 = w(7, 'right') - .1; mv(t1, [0], 1, .45, .8); mv(Math.max(t2, t1 + .5), [0], 2, .45, .8);
    // line 8-10: 2 plates
    const a8 = s.u[7].s; go(a8 - .1, [0], 0, .45, 1.2); moves[1].push({ t: a8 + .35, d: .55, hop: 0, P: [[MX[0], y0(0), 0, 0]] }); moves[0].push({ t: a8 + .35, d: .3, hop: 0, P: [[MX[0], y0(1), 0, 0]] }); pile[3] = pile[3].filter(i => i !== 1); pile[0] = [1, 0];
    T.c2 = a8 + .9; const small = w(8, 'small') - .2; mv(Math.max(small, T.c2 + .1), [0], 1, .4); mv(Math.max(w(8, 'right') - .3, T.c2 + .65), [0], 2, .4);
    mv(w(9, 'moves') - .25, [1], 1, .45); const back_ = w(9, 'back'); mv(Math.max(w(9, 'way'), w(9, 'moves') + .45), [0], 1, .4); mv(Math.max(back_ - .1, w(9, 'moves') + 1), [0], 0, .4);
    mv(w(10, 'goes') - .2, [1], 2, .45); const c_ = w(10, 'comes'); mv(Math.max(c_ - .1, w(10, 'goes') + .4), [0], 1, .4); mv(Math.max(w(10, 'last') - .1, c_ + .45), [0], 2, .4);
    // line 11: 3 plates, the pile above moves 3 times
    const a11 = s.u[10].s; [0, 1].forEach(i => moves[i].push({ t: a11 - .05, d: .5, hop: 1.0, P: [[MX[0], y0(2 - i), 0, 0]] })); moves[2].push({ t: a11 + .1, d: .55, hop: 0, P: [[MX[0], y0(0), 0, 0]] }); pile[3] = pile[3].filter(i => i !== 2); pile[2] = []; pile[0] = [2, 1, 0];
    const whole = w(11, 'whole'), three = w(11, '3'), then = w(11, 'add'); const u3 = [whole - .15, Math.max(three - .35, whole + .5)]; T.p3 = [];
    const end11 = s.u[10].e; mv(u3[0], [1, 0], 2, .45, .9, 'p1'); mv(Math.max(three - .2, whole + .55), [2], 1, .4, .6, 'b1'); mv(Math.max(three + .4, whole + 1.05), [1, 0], 0, .45, .9, 'p2'); mv(Math.max(then, three + .95), [2], 2, .4, .6, 'b2'); mv(Math.max(then + .7, three + 1.5), [1, 0], 2, .45, .9, 'p3'); T.M11 = M.slice(-5);
    // line 12: the stack grows as the numbers do
    const a12 = s.u[11].s, n8 = w(12, '8'), n26 = w(12, '26'), n80 = w(12, '80'); set_(a12, 1, 0, .6); set_(n8 - .3, 2, 0, .4); set_(n26 - .3, 3, 0, .4); set_(n80 - .3, 4, 0, .4); T.n = [a12 + .6, n8, n26, n80];
    // line 13: all 5, the pile of 4 moves 3 times
    const a13 = s.u[12].s, th = w(13, '3'), e80 = w(13, '80'), pl = w(13, 'plus'), res = w(13, '242'); set_(a13 - .2, 5, 0, .4); const s13 = span(th - .1, res - .5, 5); const d13 = Math.min(.5, (s13[1] - s13[0]) * .9); const i0 = M.length; [[[3, 2, 1, 0], 2], [[4], 1], [[3, 2, 1, 0], 0], [[4], 2], [[3, 2, 1, 0], 2]].forEach(([ids, to], i) => mv(s13[i], ids, to, d13, i % 2 ? .5 : 1.1, 'q' + i)); T.M13 = M.slice(i0); T.res = res;
    const tr = N(5, i => track([start[i]], moves[i]));
    T.mv = M;
    s.sfx.push({ n: 'slide', t: a7 + .4, g: .35 }, { n: 'slide', t: a11 + .1, g: .35 }, ...T.n.map(t => ({ n: 'pop', t, g: .4 })), { n: 'coin', t: res, g: .45 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .75, 0], az: 0, el: 27, h: 12.5, fov: 24 }, 1.6]]);
    return t => { sg.tick(t); const here = come(t); D.forEach((o, i) => { const p = tr[i](t)[0]; o.position.set(p[0], p[1], p[2]); o.visible = !here && p[0] > -7.6; if (t > T.five + (4 - i) * .09 - .1 && t < T.five + (4 - i) * .09 + .25) o.position.y += .18 * sin(PI * cl((t - T.five - (4 - i) * .09 + .1) / .35)); }); if (here) me.talk(mouth(s, 'g', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, a = i => s.u[i - 1].s;
    if (t > s.u[0].s + 1.9) ['left', 'middle', 'right'].forEach((n, i) => k.tag(n, [MX[i], -.1, 1.75], 's', { z: 44 }));
    const head = (str, c, z = 64, o = {}) => k.tag(str, [0, 2.8, 0], c, { z, ...o });
    if (t > T.five - .1 && t < a(3)) head(t < T.over ? '5 plates' : 'all to the right', 'g', 64);
    if (t > T.over - .1 && t < a(3)) { const p = P([MX[0] + .8, 1.7, 0]), q = P([MX[2], 1.7, 0]); k.arrow(p[0], p[1], q[0], q[1], 'g', 12, { k: cl((t - T.over + .1) / .5), h: 36 }); }
    if (t > T.one && t < T.big - .25) head('1 at a time', 'b');
    if (t > T.big - .25 && t < T.next) head('big on small: no', 'r', 60); if (t > T.bad && t < T.bad + .7) { const p = P([MX[1] + 1.35, .5, 0]); k.cross(p[0], p[1], 36, 'r', cl((t - T.bad) / .25), 16); }
    const hopA = (i, j, q, c) => { const p = P([MX[i] + .15, 1.5, 0]), r = P([MX[j] - .15, 1.5, 0]); k.arrow(p[0], p[1], r[0], r[1], c, 11, { k: q, h: 32 }); };
    if (t > T.next && t < a(4)) { head('next door only', 'n'); hopA(0, 1, cl((t - T.next) / .35), 'n'); hopA(1, 2, cl((t - T.next - .35) / .35), 'n'); }
    if (t > T.jump - .1 && t < a(7)) { const stop = s.wt(6, 'stop') - .1; if (t < stop) { head("can't jump", 'r'); const Q = span(0, 1, 16).map(u => [lerp(MX[0], MX[2], u), 1.25 + 1.0 * sin(PI * u), 0]); k.path(Q, 'r', 9, { k: cl((t - T.jump + .1) / .4), dash: [22, 16] }); const p = P([0, 1.45, 0]); if (t > T.jump + .35) k.cross(p[0], p[1], 40, 'r', cl((t - T.jump - .35) / .25), 16); } else { head('stop in the middle', 'n', 58); hopA(0, 1, cl((t - stop) / .3), 'n'); hopA(1, 2, cl((t - stop - .6) / .3), 'n'); } }
    const count = (from, to) => T.mv.filter(m => m.t > from && m.t <= Math.min(t, to)).length;
    if (t >= a(7) && t < a(8)) { const n = count(a(7), a(8)); head(n ? `moves: ${n}` : '1 plate', n === 2 ? 'n' : 'g', 72); }
    if (t >= a(8) && t < a(11)) { const n = count(a(8), a(11)); head(n ? `moves: ${n}` : '2 plates', n === 8 ? 'n' : 'g', 72); if (t > s.wt(9, 'way') - .7 && t < s.wt(9, 'way')) k.tag('in the way', [MX[2], 1.1, 0], 'r', { z: 48 }); }
    if (t >= a(11) && t < a(12)) { const Q = T.M11.filter(m => t >= m.t); const p = Q.filter(m => m.tag[0] === 'p').length, b = Q.filter(m => m.tag[0] === 'b').length; head(!Q.length ? '3 plates' : `pile: ${p} of 3   big: +${b}`, p === 3 ? 'n' : 'g', 56); }
    if (t >= a(12) && t < a(13)) { let i = -1; T.n.forEach((q, j) => { if (t >= q) i = j; }); if (i >= 0) head([`1 plate: 2`, `2 plates: 8`, `3 plates: 26`, `4 plates: 80`][i], 'g', 68); }
    if (t >= a(13) && t < s.gst) { const n = T.M13.filter(m => t >= m.t).reduce((v, m, j) => v + (+m.tag[1] % 2 ? 1 : 80), 0); head(t < T.M13[0].t - .1 ? '5 plates' : t >= T.res - .1 ? '242 moves' : `moves: ${n}`, t >= T.res - .1 ? 'n' : 'g', 72); }
  },
});
// ------------------------------------------------------------------ 202 · six burgers, one grill. Each half of a burger turns brown when its side has been on the grill
const BL = ['A', 'B', 'C', 'D', 'E', 'F'], RAW = '#f49a9e', DONE = '#6b3418';
const halfB = (i, face) => { const o = new THREE.Group(); const raw = cyl(.47, .47, .15, RAW, .012, i + 1), done = cyl(.475, .475, .15, DONE, .012, i + 1); o.add(raw, done); for (let j = -1; j <= 1; j++) { const b = put(o, rb(.64 - abs(j) * .14, .03, .065, .014, '#3a1a0a', .002, 1), 0, face > 0 ? .146 : -.012, j * .18); b.userData.sear = 1; } o.cook = v => { raw.visible = !v; done.visible = v; o.children.forEach(c => { if (c.userData.sear) c.visible = v; }); }; return o; };
F.QQ202 = lesson({
  skin: skinOf('36,58,40'), n: 15, ask: 3, feats: ['Brainteasers', 'Mental maths', 'Interview questions'], step: 12, mood: 'pastel', look: look([.58, .8, .96], [.86, .94, .82]), music: 'surf*.6', cy: [840, 960, 672], y0: 1000, rowZ: 48, rowH: 62,
  facts: [['2@6', 'burgers', '6', 'g'], ['2@4', 'each side', '4 min', 'b'], ['2@holds', 'grill', 'holds 4', 'r']],
  work: [['7@12', '6 × 2 sides = {g|12 sides}'], ['9@4', 'go 1:  A B C D'], ['10@flip', 'go 2:  A B  E F'], ['11@back', 'go 3:  C D  E F']], answer: ['13@12', '12 minutes'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(18, .4, 15, .1, '#6fae58', .03, 3), 0, -.55, 0); put(s, rb(18, 8, .4, .1, '#9fd0f0', .02, 2), 0, 2, -7.6); for (let i = -6; i <= 6; i++) put(s, rb(.8, 2.2, .2, .3, '#f4e2c4', .012, 3 + (i + 6) % 4), i * .95, .3, -6.6);
    // the grill: a black top with 4 rings
    put(s, rb(3.0, .42, 2.8, .12, '#c8442c', .012, 5), 0, -.38, 0); put(s, rb(2.75, .1, 2.55, .04, '#2a2c34', .006, 6), 0, .03, 0); const SP = [[-.62, -.58], [.62, -.58], [-.62, .58], [.62, .58]]; SP.forEach(([x, z], i) => { const r = mesh('ring202', () => new THREE.TorusGeometry(.54, .035, 8, 48).rotateX(PI / 2), '#8d93a6'); put(s, r, x, .14, z); }); for (let i = 0; i < 3; i++) put(s, cyl(.1, .1, .12, '#f4f0e6', .003, 2), -.7 + i * .7, -.2, 1.42).rotation.x = PI / 2;
    put(s, rb(6.5, .12, 1.25, .06, '#c98a4e', .012, 8), 0, -.34, -2.35);
    put(s, rb(4.4, .1, 1.15, .06, '#4f8a44', .006, 9), 0, -.34, 1.95);
    const tray = i => [(i - 2.5) * .98, -.21, -2.35], plate_ = i => [(i - 2.5) * .72, -.22 + (i % 2) * .05, 1.9], G_ = i => [SP[i][0], .14, SP[i][1]];
    const B = BL.map((_, i) => { const o = new THREE.Group(), a = halfB(i, -1), b = halfB(i, 1); const inner = new THREE.Group(); a.position.y = -.15; b.position.y = 0; inner.add(a, b); inner.position.y = .15; o.add(inner); s.add(o); return { o, inner, a, b, mv: [], fl: [], ck: [] }; });
    const mv = (i, t, p, hop = .8, d = .5) => B[i].mv.push({ t, d, hop, P: [[...p, 0]] }), flip = (i, t) => B[i].fl.push(t), cook = (i, face, t) => B[i].ck.push({ t, face, v: 1 }), raw = t => B.forEach(x => { x.ck.push({ t, face: 'a', v: 0 }, { t, face: 'b', v: 0 }); });
    const T = s.T = { six: w(2, '6'), side: w(2, 'side'), four: w(2, '4'), holds: w(2, 'holds'), c4: w(5, '4'), other: w(5, 'other'), e1: w(5, '8'), e2: w(5, '8#2'), sum: w(5, '16'), look: w(6, 'look'), empty: w(6, '2'), count: w(7, 'count'), twelve: w(7, '12'), goes: w(8, '3'), min: w(8, '12'), g1: w(9, '4'), g1e: s.u[8].e - .15, flip: w(10, 'flip'), off: w(10, 'take'), on: w(10, 'put'), fin: w(11, 'finished'), bk: w(11, 'back'), fl3: w(11, 'flip'), full: w(12, 'full'), so: w(13, '12') };
    // the usual way: 4, then the other 2
    [0, 1, 2, 3].forEach(i => mv(i, T.c4 - .2 + i * .08, G_(i))); const c1 = T.c4 + .65, f1 = lerp(c1, T.other, .55); [0, 1, 2, 3].forEach(i => { cook(i, 'a', c1); flip(i, f1 - .2); cook(i, 'b', T.other - .25); mv(i, T.other - .15 + i * .05, plate_(i), .9); }); [4, 5].forEach((i, j) => { mv(i, T.other + .35 + j * .1, G_(j)); const f2 = lerp(T.e1, T.sum, .5); cook(i, 'a', f2 - .5); flip(i, f2 - .15); cook(i, 'b', T.sum - .1); });
    T.f1 = f1;
    // count the sides: all raw again, back on the tray
    T.reset = T.count - .35; B.forEach((x, i) => { mv(i, T.reset + i * .05, tray(i), 1.0, .6); x.fl.push({ reset: T.reset + .1 }); }); raw(T.reset + .3);
    // the fast way
    [0, 1, 2, 3].forEach(i => { mv(i, T.g1 - .15 + i * .1, G_(i)); cook(i, 'a', T.g1e); });
    [0, 1].forEach(i => { flip(i, T.flip - .1 + i * .15); cook(i, 'b', T.fin - .2); });
    [2, 3].forEach((i, j) => mv(i, T.off + .15 + j * .15, tray(2 + j), .7)); [4, 5].forEach((i, j) => { mv(i, T.on + .1 + j * .15, G_(2 + j), .6); cook(i, 'a', T.fin - .2); });
    [0, 1].forEach((i, j) => mv(i, T.fin + .25 + j * .15, plate_(i), .9)); [2, 3].forEach((i, j) => { flip(i, T.bk + j * .12); mv(i, T.bk + j * .12, G_(j), 1.0, .55); }); [4, 5].forEach((i, j) => flip(i, T.fl3 + .1 + j * .15)); T.g3e = s.u[10].e - .05; [2, 3, 4, 5].forEach(i => cook(i, 'b', T.g3e));
    [2, 3, 4, 5].forEach((i, j) => mv(i, s.u[12].s + .2 + j * .12, plate_(i), 1.0));
    B.forEach((x, i) => { x.mv.sort((p, q) => p.t - q.t); x.ck.sort((p, q) => p.t - q.t); x.tr = track([[...tray(i), 0]], x.mv); });
    s.sfx.push({ n: 'fire', t: c1 - .3, g: .3 }, { n: 'wrong', t: T.empty + .1, g: .25 }, { n: 'swoop', t: T.reset, g: .4 }, { n: 'fire', t: T.g1 + .4, g: .3 }, { n: 'swish', t: T.flip, g: .4 }, { n: 'swish', t: T.bk, g: .4 }, { n: 'swish', t: T.fl3, g: .4 }, { n: 'ding', t: T.g3e, g: .35 });
    const me = person({ skin: '#f0b48c', top: '#3fa567', hair: '#a8462a', style: 2, sd: 6 }); me.arm(-1, -.14, .7, .45); me.arm(1, .34, .92, .48); const leaf = new THREE.Group(); put(leaf, ball(.3, '#7ccf4a', .09, 2), 0, 0, 0, 1, 1.15, .22); put(leaf, ball(.22, '#a4e26a', .1, 4), .03, .03, .05, 1, 1.1, .2); put(leaf, rb(.045, .5, .03, .015, '#e4f6c0', .002, 1), 0, -.05, .11); leaf.position.set(.4, 1.12, .56); leaf.rotation.z = -.35; me.add(leaf); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 620, h: 300, roll: -.03, sfx: 'boing' });
    const sg = signIn(s, 'OLIVER WYMAN', 'Six burgers one grill #202', 0, 3.6, .4, 2.6, '#c8442c');
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 0, 0], az: 0, el: 52, h: 10.9, fov: 24 }, 1.6]]);
    s.B = B; const state = (x, t) => { let n = 0, from = 0, last = -9; for (const f of x.fl) { if (f.reset !== undefined) { if (t >= f.reset) { n = 0; last = -9; } } else if (t >= f) { n++; last = f; } } const q = eio((t - last) / .45); const ck = { a: 0, b: 0 }; for (const c of x.ck) if (t >= c.t) ck[c.face] = c.v; return { rot: last < 0 ? 0 : PI * (n - 1 + q), hop: last > 0 && q < 1 ? .7 * sin(PI * q) : 0, ck }; }; s.state = state;
    return t => { sg.tick(t); B.forEach((x, i) => { const p = x.tr(t)[0], st = state(x, t); let y = p[1]; const k = (t - T.six - i * .07) / .3; if (k > 0 && k < 1) y += .22 * sin(PI * k); x.o.position.set(p[0], y + st.hop, p[2]); x.inner.rotation.x = st.rot; x.a.cook(st.ck.a); x.b.cook(st.ck.b); });
      const here = come(t); if (here) me.talk(mouth(s, 'k', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, a = i => s.u[i - 1].s;
    const where = i => { const p = s.B[i].tr(t)[0]; return [p[0], p[1] + .32, p[2]]; };
    BL.forEach((n, i) => { const p = where(i), v = P([p[0], p[1], p[2] + .14]); k.disc(n, v[0], v[1], 30, '#fff4e2', { tc: '#2a1a16', k: cl((t - T.six - i * .07 + .1) / .25) }); });
    const counting = t > T.count - .2 && t < T.g1 - .15; const head = (str, c, z = 56, o = {}) => k.tag(str, [0, .2, counting ? -.55 : -1.45], c, { z, ...o });
    const clock = (str, c) => { k.tag(str, [2.45, .5, 0], c, { z: 66 }); };
    if (t > T.six - .1 && t < a(3)) { if (t > T.side) k.tag('4 min a side', [-2.05, .4, -.2], 'b', { z: 50, k: cl((t - T.side) / .25) }); if (t > T.holds) k.tag('4 spaces', [2.3, .4, .2], 'r', { z: 54, k: cl((t - T.holds) / .25) }); head(t < T.side ? '6 burgers' : 'brown = that side is cooked', 'g', t < T.side ? 60 : 44); if (t < T.side) head('6 burgers', 'g', 60); }
    if (t > a(5) && t < T.reset) { head(t < T.other ? 'cook 4' : 'then the other 2', 'b'); if (t > T.e1 - .1) clock(t < T.e2 ? '8 min' : t < T.sum ? '8 + 8' : '16 min', t >= T.sum ? 'r' : 'g'); }
    if (t > T.empty && t < T.reset) [2, 3].forEach(i => { const c = [[-.62, .58], [.62, .58]][i - 2]; const Q = N(25, j => [c[0] + .54 * cos(j / 24 * TAU), .2, c[1] + .54 * sin(j / 24 * TAU)]); k.path(Q, 'r', 12, { k: cl((t - T.empty) / .3) }); k.tag('empty', [c[0], .25, c[1]], 'r', { z: 44, k: cl((t - T.empty - .2) / .25) }); });
    if (t > T.count && t < T.g1 - .15) { let n = 0; BL.forEach((_, i) => { const q = cl((t - lerp(T.count + .3, T.twelve - .2, i / 5)) / .25); if (q > 0) { n += 2; const p = where(i); k.tag('2', [p[0], .2, p[2] + .78], 'g', { z: 48, k: q }); } }); if (t > T.goes) k.tag(t > T.min ? '3 goes × 4 min = 12' : '4 at a time: 3 goes', [0, .3, .7], 'n', { z: 56, k: cl((t - T.goes) / .25) }); if (n) head(`${n} sides`, 'g', 72); }
    if (t >= T.g1 - .15) { const go_ = t < T.flip - .1 ? 1 : t < T.bk - .05 ? 2 : 3; if (t < s.gst) { if (t < a(12) - .05) head(t >= T.fin && t < T.bk ? 'A and B are done' : `go ${go_}`, t >= T.fin && t < T.bk ? 'n' : 'b'); else if (t < a(13)) head('3 goes, always full', 'n'); const min = t >= T.g3e ? 12 : t >= T.fin - .2 ? 8 : t >= T.g1e ? 4 : 0; if (min) clock(`${min} min`, min === 12 ? 'n' : 'g'); } if (go_ === 2 && t > T.off + .5 && t < T.fin) k.tag('half done', [-2.05, .3, -2.35], 's', { z: 44 }); }
  },
});
// ------------------------------------------------------------------ 488 · the last biscuit's a chilli one. 21 biscuits in 7 columns of 3, counted from the chilli, so the bad numbers fill the top row
const bpos = n => [(Math.floor((n - 1) / 3) - 3) * .98, .0, (((n - 1) % 3) - 1) * 1.12];
const bisc = (n, dim) => { const o = new THREE.Group(), hot = n === 1; const c = hot ? (dim ? '#8e3a34' : '#e8362c') : (dim ? '#8a6a48' : '#f0b45a'); put(o, cyl(.4, .43, .2, c, .012, n), 0, 0, 0); if (hot) { put(o, ball(.17, dim ? '#6e2a26' : '#c01c18', .02, 2), .03, .24, .02, 1.5, .6, .7).rotation.y = .7; put(o, cyl(.03, .045, .16, dim ? '#3e5a30' : '#4cae3a', .002, 1), -.2, .24, .16).rotation.z = 1; } else for (let j = 0; j < 4; j++) put(o, ball(.06, dim ? '#3e2a1e' : '#5a2e1c', .03, j + 1), .2 * cos(j * 1.7 + n), .2, .2 * sin(j * 1.7 + n), 1, .6, 1); return o; };
F.QQ488 = lesson({
  skin: skinOf('44,48,96'), n: 15, ask: 4, feats: ['Logic games', 'Sequences', 'Interview questions'], step: 12, mood: 'pastel', look: look([.56, .62, .92], [.82, .84, .98]), music: 'heist*.6', cy: [820, 960, 652], y0: 1000, rowZ: 48, rowH: 62,
  facts: [['2@21', 'biscuits', '21', 'g'], ['2@chilli', 'last one', 'chilli', 'r'], ['3@1', 'take', '1, 2 or 4', 'b']],
  work: [['6@lost', '1 left on your go: {r|bad}'], ['9@bad', 'bad: 1, 4, 7, 10 ... up in 3s'], ['10@keep', 'reply so 3 or 6 go'], ['12@19', '21 − 19 = {n|2}']], answer: ['13@take', 'take 2'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(18, .5, 15, .12, '#7c5ab0', .02, 3), 0, -.55, 0); for (let i = -6; i <= 6; i++) put(s, rb(.4, .02, 15, .008, '#8d6cc0', .002, 1), i * 1.2, -.29, 0);
    put(s, rb(18, 9, .4, .1, '#a9b6f0', .02, 2), 0, 3, -7);
    put(s, rb(7.15, .22, 4.1, .1, '#f6f1e6', .008, 6), 0, -.23, 0); put(s, rb(6.95, .04, 3.75, .02, '#dfe8f6', .004, 6), 0, -.035, 0);
    const Bs = N(21, i => { const n = i + 1, o = new THREE.Group(), lit = bisc(n, 0), dim = bisc(n, 1); o.add(lit, dim); o.lit = lit; o.dim = dim; o.mv = []; s.add(o); return o; });
    const red = N(7, i => { const r = mesh('ring488r', () => new THREE.TorusGeometry(.49, .06, 10, 40).rotateX(PI / 2), '#e8362c!'); const p = bpos(3 * i + 1); put(s, r, p[0], .06, p[2]); return r; });
    const green = [2, 3, 5].map(n => { const r = mesh('ring488g', () => new THREE.TorusGeometry(.49, .06, 10, 40).rotateX(PI / 2), '#2fc25a!'); const p = bpos(n); put(s, r, p[0], .06, p[2]); return r; });
    const range = (hi, lo) => N(hi - lo + 1, i => hi - i);
    // taking: biscuits slide down off the plate; to = the front table, back = return
    const act = []; const take = (t, list, who, both) => { list.forEach((n, j) => { const p = bpos(n); Bs[n - 1].mv.push({ t: t + j * .08, d: .4, hop: .5, P: [[(both ? (who === 'f' ? -1.85 : 1.9) : 0) + (j - (list.length - 1) / 2) * .9, -.15, 2.35, 0]], who }); }); act.push({ t, list, who }); }; const give = (t, list) => list.forEach((n, j) => Bs[n - 1].mv.push({ t: t + j * .05, d: .35, hop: .5, P: [[...bpos(n), 0]] })); const gone = (t, list) => list.forEach(n => Bs[n - 1].mv.push({ t, d: .3, hop: 0, P: [[bpos(n)[0], -.15, 9, 0]] }));
    const T = s.T = { n21: w(2, '21'), chilli: w(2, 'chilli'), turns: w(3, 'turns'), o1: w(3, '1'), o2: w(3, '2'), o4: w(3, '4'), lose: w(3, 'loses'), first: w(3, 'first'), one: w(6, '1'), lost: w(6, 'lost'), t2: w(7, '2'), t3: w(7, '3'), t5: w(7, '5'), enough: w(7, 'enough'), good: w(7, 'good'), four: w(8, '4'), a1: w(8, '1'), a3: w(8, '3'), a2: w(8, '2'), all: w(8, 'all'), eat: w(8, 'eat'), bad4: w(8, 'bad'), l1: w(9, '1'), l4: w(9, '4'), l7: w(9, '7'), l10: w(9, '10'), up: w(9, 'threes'), fr: w(10, 'friend'), keep: w(10, 'keep'), x1: w(10, '1'), y2: w(10, '2'), x2: w(10, '2#2'), y1: w(10, '1#2'), x4: w(10, '4'), y22: w(10, '2#3'), every: w(11, 'time'), three: w(11, '3'), six: w(11, '6'), bad: w(11, 'bad'), now: w(12, '21'), n19: w(12, '19'), so: w(13, 'take') };
    // line 3: a go of 1, a go of 2, a go of 4, and back
    take(T.o1, [21], 'y'); give(T.o2 - .2, [21]); take(T.o2 + .1, [21, 20], 'y'); give(T.o4 - .2, [21, 20]); take(T.o4 + .1, range(21, 18), 'y'); give(T.lose - .2, range(21, 18));
    // line 6 on: only the few at the chilli end matter; the rest of the plate goes dark
    // line 7: from 2, 3, 5 take enough to leave the chilli
    const e = Math.max(T.enough, T.t5 + .4); take(e, [2], 'y'); give(e + .55, [2]); take(e + .9, [3, 2], 'y'); give(e + 1.45, [3, 2]); take(e + 1.8, range(5, 2), 'y'); give(Math.max(T.good - .25, e + 2.3), range(5, 2)); T.e = e;
    // line 8: every go from 4
    take(T.a1, [4], 'y'); give(T.a2 - .45, [4]); take(T.a2, [4, 3], 'y'); give(T.all - .4, [4, 3]); take(T.all + .1, range(4, 1), 'y'); give(T.bad4 - .3, range(4, 1));
    // line 10: your friend is on 10, then 7
    const back1 = (a, lst) => give(a, lst);
    take(T.x1 - .1, [10], 'f', 1); take(T.y2 - .1, [9, 8], 'y', 1); back1(T.x2 - .45, [10, 9, 8]); take(T.x2 - .05, [10, 9], 'f', 1); take(T.y1 - .1, [8], 'y', 1); back1(T.x4 - .5, [10, 9, 8]); take(T.x4 - .05, range(10, 7), 'f', 1); take(T.y22 - .1, [6, 5], 'y', 1); give(s.u[10].s - .15, range(10, 5));
    T.act = act;
    // line 13: take 2
    take(T.so + .1, [21, 20], 'y');
    Bs.forEach((o, i) => { o.mv.sort((p, q) => p.t - q.t); o.tr = track([[...bpos(i + 1), 0]], o.mv); });
    s.sfx.push(...[T.o1, T.o2 + .1, T.o4 + .1, T.a1, T.a2, T.all + .1, T.x1, T.y2, T.x2, T.y1, T.x4, T.y22].map(t => ({ n: 'slide', t, g: .3 })), { n: 'wrong', t: T.lost, g: .25 }, { n: 'wrong', t: T.eat, g: .25 }, ...[T.l1, T.l4, T.l7, T.l10].map(t => ({ n: 'click', t, g: .5 })), { n: 'coin', t: T.so + .5, g: .45 });
    const me = person({ skin: '#f6c6a0', top: '#e86aa0', hair: '#4a2a6a', style: 1, sd: 9 }); me.arm(1, .12, .72, .45); me.arm(-1, -.72, 1.55, .35); put(me, ball(.055, '#f0b48c', .01, 2), -.82, 1.66, .36, 1.8, .8, .8).rotation.z = -.7; s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 610, y: 690, h: 270, roll: .02, keep: true, sfx: 'boing' });
    const sg = signIn(s, 'IMC TRADING', "The last biscuit's a chilli one #488", 0, 3.6, .4, 2.8, '#4c6fd0');
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 0, .25], az: 0, el: 58, h: 12.6, fov: 24 }, 1.6]]);
    s.Bs = Bs;
    s.focus = t => { // which biscuits matter right now
      const a = i => s.u[i - 1].s; if (t > s.gst) return [1]; if (t < a(6)) return null; if (t < a(7)) return [1]; if (t < a(8)) return t > T.t2 - .1 ? [1, 2, 3, 5] : [1]; if (t < a(9)) return [1, 2, 3, 4]; if (t < a(10)) return [1, 4, 7, 10, 13, 16, 19]; if (t < a(11)) return N(10, i => i + 1); if (t < a(12)) return [1, 4, 7, 10, 13, 16, 19]; return t < T.so ? [19, 20, 21] : [19]; };
    return t => { sg.tick(t); const f = s.focus(t); Bs.forEach((o, i) => { const p = o.tr(t)[0]; let y = p[1]; const k = (t - T.n21 - i * .035 + .1) / .3; if (k > 0 && k < 1) y += .3 * sin(PI * k); o.position.set(p[0], y, p[2]); const moved = o.mv.some(m => t >= m.t && m.P[0][2] > 2); const on = !f || f.includes(i + 1) || Math.abs(p[2] - bpos(i + 1)[2]) > .2; o.lit.visible = on; o.dim.visible = !on; o.visible = p[2] < 8; });
      const marks = [T.l1, T.l4, T.l7, T.l10, T.l10 + .25, T.l10 + .4, T.l10 + .55]; red.forEach((r, i) => { let on = t >= marks[i] - .05; if (i === 0) on = t > T.lost - .1; if (i === 1) on = t > T.bad4 - .1; r.visible = on && (f ? f.includes(3 * i + 1) : true) && t < s.gst; }); green.forEach((r, i) => { r.visible = t > T.good - .1 && t < s.u[7].s - .1; });
      const here = come(t); if (here) me.talk(mouth(s, 'y', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, a = i => s.u[i - 1].s;
    if (t > s.gst) { const p = bpos(1), v = P([p[0], .3, p[2] - .55]); k.arrow(v[0], v[1] - 100, v[0], v[1], 'r', 14, { k: cl((t - s.gst - .3) / .3), h: 36 }); return; }
    for (let n = 1; n <= 21; n++) { const o = s.Bs[n - 1], p = o.tr(t)[0]; if (p[2] > 8) continue; const q = cl((t - T.n21 - n * .035) / .25); if (q <= 0) continue; const v = P([p[0] - .02, p[1] + .25, p[2] + .3]); k.disc(String(n), v[0], v[1], 36, n === 1 ? '#ffffff' : '#fff4e2', { tc: n === 1 ? '#b81c18' : '#4a2a14', k: q, a: o.lit.visible ? 1 : .35 }); }
    const head = (str, c, z = 56, o = {}) => k.tag(str, [0, .4, -2.03], c, { z, ...o });
    
    for (const who of ['f', 'y']) { const Q = []; let last = -9; for (let n = 1; n <= 21; n++) { const o = s.Bs[n - 1], m = o.mv.filter(m => t >= m.t).pop(), p = o.tr(t)[0]; if (m && m.who === who && p[2] > 2 && p[2] < 8) { Q.push(p); last = Math.max(last, m.t); } } const all = s.Bs.filter(o => o.mv.some(m => m.who === who && Math.abs(m.t - last) < .9)).length;   // the whole handful, not just the ones that have landed
      if (Q.length && !(who === 'y' && t > a(14) - .4)) k.tag(`${who === 'f' ? 'friend takes' : 'you take'} ${all}`, [Q.reduce((v, p) => v + p[0], 0) / Q.length, .95, 2.3], who === 'f' ? 'r' : 'b', { z: 50 }); }
    if (t > T.n21 && t < a(3)) head(t < T.chilli ? '21 biscuits' : 'number 1 is chilli', t < T.chilli ? 'g' : 'r', 64);
    if (t > a(3) && t < a(4)) { head(t < T.o1 ? 'take turns' : t < T.lose - .1 ? 'take 1, 2 or 4' : t < T.first - .1 ? 'left with number 1: you lose' : 'you go first', t > T.lose - .1 && t < T.first - .1 ? 'r' : 'b', 56); }
    if (t > a(6) && t < a(7)) head(t < T.lost ? 'work backwards: 1 left' : "your go: you've lost", t < T.lost ? 'b' : 'r');
    if (t > a(7) && t < a(8)) head(t < T.e - .1 ? '2, 3 or 5 left' : t < T.good ? 'leave just number 1' : '2, 3, 5: good', t >= T.good ? 'n' : 'b');
    if (t > a(8) && t < a(9)) head(t < T.a1 ? '4 left on your go' : t < T.a2 ? "take 1: they've 3 (good)" : t < T.all ? "take 2: they've 2 (good)" : t < T.bad4 - .3 ? 'take 4: you eat the chilli' : "so 4 is bad", t >= T.a1 ? 'r' : 'b');
    if (t > a(9) && t < a(10)) { head(t < T.up - .3 ? 'bad numbers' : '+3 each time', 'r', 62); if (t > T.up - .3) for (let i = 0; i < 6; i++) { const p = bpos(3 * i + 1), q = bpos(3 * i + 4); const Q = N(9, j => [lerp(p[0], q[0], j / 8), .35, p[2] + .54 + .13 * sin(PI * j / 8)]); k.path(Q, 'r', 7, { k: cl((t - T.up + .3 - i * .12) / .25) }); } }
    if (t > a(10) && t < a(11)) { const left = N(10, i => i + 1).filter(n => s.Bs[n - 1].tr(t)[0][2] < 2).length; head(t < T.x1 - .2 ? 'your friend has 10 left: bad' : left === 10 ? '10 left, their go' : `${left} left`, left === 7 || left === 4 || t < T.x1 - .2 ? 'r' : 'g'); }
    if (t > a(11) && t < a(12)) head(t < T.bad - .2 ? (t < T.six - .1 ? '3 go each round' : 'or 6 go') : 'so they stay on bad', t < T.bad - .2 ? 'g' : 'r');
    if (t > a(12) && t < s.gst) { if (t < T.now) head('now the real game', 'b'); else if (t < T.n19 - .1) head('21 left, your go', 'g'); else if (t < T.so + .5) head('next bad one: 19', 'r'); else head('19 left. their go', 'n'); }
  },
});
export default F;
