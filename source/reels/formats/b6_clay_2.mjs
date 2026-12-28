// Clay, batch b3, second set: cake for three, slices on plates, the baguette, five dishes for a critic. Plasticine shapes with thumb dents, moving twelve times a second. Runs on core/lesson.mjs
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
const fade = (t, a, b = 1e9, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// darken everything that isn't being talked about: returns on => ...
const dimmer = (o, k = .46) => { const L = []; o.traverse(m => { if (m.isMesh) { const a = m.material; L.push([m, a, { ...a, r: a.r * k, g: a.g * k, b: a.b * (k + .06), em: a.em * k }]); } }); let was = true; return on => { if (on === was) return; was = on; L.forEach(([m, a, b]) => m.material = on ? a : b); }; };
// the last entry of [[time, value], ...] that has started
const last = (L, t, d = null) => { let v = d; for (const [a, b] of L) if (t >= a) v = b; return v; };
const room = (s, wall, stripe, table, cloth, tw, tz, td) => { put(s, rb(16, 14, .4, .1, wall, .03, 2), 0, 3, -3.4); for (let i = -6; i <= 6; i++) put(s, rb(.34, 14, .08, .03, stripe, .006, 2), i * .9, 3, -3.18); put(s, rb(tw, .24, td, .1, table, .016, 7), 0, -.14, tz); if (cloth) put(s, rb(tw - .3, .04, td - .3, .02, cloth, .004, 3), 0, -.005, tz); put(s, rb(16, .3, 12, .1, '#8a5a44', .02, 3), 0, -1.6, 0); };

// ------------------------------------------------------------------ 44 · a cake for three. A long sponge cake, three people behind it, a plate each. 2 cuts, 1 trim, 2 cuts of the trimmings
const slice = (w, d, cherry = true) => { const o = new THREE.Group(); put(o, rb(w, .2, d, .04, '#e9a552', .006, 3), 0, .1, 0); put(o, rb(w - .004, .08, d + .012, .02, '#c22c3c', .003, 2), 0, .23, 0); put(o, rb(w, .18, d, .04, '#f2b766', .006, 5), 0, .355, 0); put(o, rb(w, .11, d + .03, .04, '#fff1e6', .008, 4), 0, .49, 0); if (cherry) put(o, ball(.1, '#d8243a', .02, 2), 0, .62, 0); return o; };
F.QQ44 = lesson({
  skin: skinOf('96,40,60'), n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], step: 12, mood: 'pastel', look: look([.95, .7, .72], [.99, .86, .82]), music: 'waltz*.6', cy: [830, 960, 645], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@3', 'sharing', '3 people', 'g'], ['2@nobodys', 'nobody', 'jealous', 'r'], ['3@knife', 'you have', '1 knife', 'b']],
  work: [['6@cut', '1st cuts 3 they call equal'], ['7@trim', '2nd trims biggest to level'], ['8@opposite', 'pick: {g|3rd}, then 2nd, then 1st'], ['11@share', 'trimmings: cut in 3, pick again']], answer: ['13@cuts', 'one cuts, one trims, last picks'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    room(s, '#f0a8b4', '#f7bcc4', '#b86f42', '#7ec9c0', 6.2, .5, 3.9);
    const X = [-1.6, 0, 1.6], PC = ['#3f7fd8', '#f08a2c', '#3fa567'], ZP = 1.45, Z0 = -.2;
    const PPL = [['#f0b48c', '#5a3520', 1, 2], ['#a8683f', '#2a1a16', 3, 5], ['#f6c6a0', '#c87a2c', 0, 8]].map(([skin, hair, style, sd], i) => { const o = person({ skin, top: PC[i], hair, style, sd }); o.scale.setScalar(.82); o.position.set(X[i], -.25, -1.72); o.arm(-1, -.3, .55, .42); o.arm(1, .3, .55, .42); s.add(o); return o; });
    const plates = X.map((x, i) => { const g = new THREE.Group(); put(g, cyl(.72, .62, .08, PC[i], .006, i + 1), 0, 0, 0); put(g, cyl(.56, .56, .02, '#fff6ea', .003, 2), 0, .07, 0); g.position.set(x, 0, ZP); s.add(g); return g; });
    const side_ = new THREE.Group(); put(side_, cyl(.4, .34, .07, '#fff6ea', .005, 3), 0, 0, 0); side_.position.set(2.32, 0, Z0); s.add(side_);
    const pa = slice(.94, .95), pb = slice(1.02, .95), pc = slice(1.02, .95), cr = N(3, i => slice(.16, .317, false)); [pa, pb, pc, ...cr].forEach(o => s.add(o));
    // the same cake before it is cut: in one, then in the bigger bits, so no cut shows early
    const joined = (wd, x, ch) => { const g = slice(wd, .95, false); ch.forEach(c => put(g, ball(.1, '#d8243a', .02, 2), c - x, .62, 0)); g.position.set(x, 0, -.2); s.add(g); return g; };
    const whole = joined(3.14, 0, [-1.10, -.12, 1.06]), rest_ = joined(2.2, .47, [-.12, 1.06]), pbW = joined(1.18, -.04, [-.12]);
    const knife = new THREE.Group(); put(knife, rb(.055, .34, 1.15, .02, '#e4ebf5', .002, 1), 0, .17, 0); put(knife, rb(.18, .2, .55, .08, '#3a3048', .006, 3), 0, .25, .82); s.add(knife);
    const scale = new THREE.Group(); put(scale, rb(1.05, .72, .5, .2, '#d8434a', .01, 2), 0, .36, 0); put(scale, cyl(.3, .3, .06, '#fff6ea', .003, 2), 0, .37, .25).rotation.x = PI / 2; for (let i = 0; i < 8; i++) put(scale, ball(.024, '#3a2620', 0, 1), .23 * sin(i * PI / 4), .37 + .23 * cos(i * PI / 4), .33); put(scale, rb(.035, .22, .03, .012, '#d8243a', .001, 1), .07, .45, .33).rotation.z = -.7; put(scale, cyl(.07, .09, .2, '#8fa0b8', .003, 2), 0, .7, 0); put(scale, cyl(.66, .5, .1, '#c8d4e6', .005, 3), 0, .9, 0); s.add(scale);
    // the third one, close up, with a slice they haven't touched
    const me = person({ skin: '#f6c6a0', top: PC[2], hair: '#c87a2c', style: 0, sd: 8 }); me.arm(-1, -.28, .72, .45); me.arm(1, .28, .72, .45); put(me, cyl(.42, .34, .05, '#fff6ea', .004, 3), 0, .66, .55).rotation.x = .25; const mine = slice(.6, .45); mine.scale.setScalar(.75); mine.position.set(0, .72, .56); mine.rotation.x = .25; me.add(mine); for (const q of [-1, 1]) put(me, rb(.13, .03, .04, .012, '#7a4a20', .002, 1), q * .12, 1.58, .325).rotation.z = q * .28; s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 590, h: 290, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'UBS', 'A cake for three #44', 0, 3.9, .5, 2.3, '#c8442c');
    const T = s.T = { three: w(2, '3'), no: w(2, 'allowed'), wish: w(2, 'wishing'), rejoin: s.u[2].s + .1, scales: w(3, 'scales'), knife: w(3, 'knife'), op: w(3, 'everybody') - .3, first: w(6, 'first'), c1: w(6, 'cut'), c2: w(6, '3'), same: w(6, 'same'), happy: w(6, 'happy'), second: w(7, 'second'), big: w(7, 'biggest'), trim: w(7, 'trim'), level: w(7, 'level'), away: w(7, 'trimmings'), opp: w(8, 'opposite'), third: w(8, 'third'), goes: w(8, 'goes'), comp: w(8, 'complain'), sec9: w(9, 'second'), two: w(9, '2'), one: w(9, '1'), trimmed: w(9, 'trimmed'), take: w(9, 'take'), last: w(10, 'last'), not: w(10, 'hasnt'), fair: w(10, 'fair'), share: w(11, 'share'), d1: w(11, 'cuts'), d2: w(11, '3'), oth: w(11, 'other'), oth2: w(11, '2'), bef: w(11, 'before'), five: w(12, '5'), swap: w(12, 'swap'), aCut: w(13, 'cuts'), aTrim: w(13, 'trims'), aPick: w(13, 'last') };
    // where each bit of cake is: [x, y, z, turn, sx, sz]
    const trk = (P0, list) => { const L = [{ t: -1, d: 0, P: P0 }, ...list]; return t => { let A = P0, B = P0, k = 1, hop = 0; for (const q of L) { if (t < q.t) break; A = B; B = q.P; k = q.d ? eio((t - q.t) / q.d) : 1; hop = q.hop || 0; } const v = B.map((b, i) => lerp(A[i], b, k)); v[1] += hop * sin(PI * cl(k)); return v; }; };
    const at = (x, y = 0, z = Z0, ry = 0, sx = 1, sz = 1) => [x, y, z, ry, sx, sz];
    const demo = T.no, plateY = .08;
    const A = trk(at(-1.10), [{ t: demo, d: .6, hop: .5, P: at(-1.6, plateY, ZP) }, { t: T.rejoin - .3, d: .5, hop: .5, P: at(-1.10) }, { t: T.c1 + .35, d: .35, P: at(-1.26) }, { t: T.last, d: .7, hop: .7, P: at(-1.6, plateY, ZP) }]);
    const B = trk(at(-.12), [{ t: demo, d: .6, hop: .5, P: at(-.08, plateY, ZP) }, { t: T.rejoin - .3, d: .5, hop: .5, P: at(-.12) }, { t: T.take, d: .7, hop: .5, P: at(0, plateY, ZP) }]);
    const C = trk(at(1.06), [{ t: demo, d: .6, hop: .5, P: at(1.6, plateY, ZP) }, { t: T.rejoin - .3, d: .5, hop: .5, P: at(1.06) }, { t: T.c2 + .25, d: .35, P: at(1.22) }, { t: T.goes, d: .7, hop: .7, P: at(1.6, plateY, ZP) }]);
    const chooser = [T.oth, T.oth2 + .25, T.bef + .15];
    const CR = N(3, i => { const dz = (i - 1) * .317, cx = (i - 1) * .7, who = [2, 0, 1][i], when_ = chooser[[2, 1, 0][i]]; return trk(at(.47, 0, Z0 + dz), [{ t: demo, d: .6, hop: .5, P: at(.51, plateY, ZP + dz) }, { t: T.rejoin - .3, d: .5, hop: .5, P: at(.47, 0, Z0 + dz) }, { t: T.away, d: .7, hop: .8, P: at(2.32, .07, Z0 + dz) }, { t: T.share, d: .9, hop: .9, P: at(cx * .9, 0, Z0, PI / 2, 3.4, 2.1) }, { t: (i === 2 ? T.d1 : T.d2) + .3, d: .3, P: at(cx * 1.22, 0, Z0, PI / 2, 3.4, 2.1) }, { t: when_, d: .65, hop: .8, P: at(X[who], .1, ZP + .62, PI / 2, 2.2, 1.6) }]); });
    // the knife: rests on the left, comes over and chops
    const chops = [[T.c1, -.63, Z0], [T.c2, .55, Z0], [T.trim + .1, .39, Z0], [T.d1, .39, Z0], [T.d2, -.39, Z0]];
    const rest = [-2.34, .05, .1];
    // who is being talked about
    const all = null, cake = ['pa', 'pb', 'pc', 'cr'];
    const F_ = [[T.scales, ['scale']], [T.knife, ['knife']], [T.op, ['A', 'B', 'C']], [s.u[3].s, all], [s.u[5].s, ['A', ...cake, 'knife']], [s.u[6].s, ['B', ...cake]], [T.big, ['B', 'pb', 'cr']], [T.trim, ['B', 'pb', 'cr', 'knife']], [T.level, ['B', 'pb', 'pc']], [T.away, ['B', 'cr']], [s.u[7].s, ['A', 'B', 'C', 'pa', 'pb', 'pc']], [T.third, ['C', 'pa', 'pb', 'pc']], [T.goes + .5, ['C', 'pc']], [s.u[8].s, ['B', 'pa', 'pb']], [T.two, ['B', 'pb', 'pc']], [T.one, ['B', 'pb']], [s.u[9].s, ['A', 'pa']], [s.u[10].s, ['C', 'cr', 'knife']], [T.oth, ['B', 'cr']], [T.oth2 + .25, ['A', 'cr']], [T.bef + .15, ['C', 'cr']], [s.u[11].s, all], [T.aCut, ['A', 'pa']], [T.aTrim, ['B', 'pb']], [T.aPick, ['C', 'pc']], [s.u[13].s - .5, all]];
    s.focus = t => last(F_, t, all);
    const dims = { A: [dimmer(PPL[0]), dimmer(plates[0])], B: [dimmer(PPL[1]), dimmer(plates[1])], C: [dimmer(PPL[2]), dimmer(plates[2])], pa: [dimmer(pa, .58), dimmer(whole, .58)], pb: [dimmer(pb, .58), dimmer(pbW, .58), dimmer(rest_, .58)], pc: [dimmer(pc, .58)], cr: [...cr.map(o => dimmer(o)), dimmer(side_)], knife: [dimmer(knife)], scale: [dimmer(scale)] };
    s.where = t => ({ pa: A(t), pb: B(t), pc: C(t), cr: CR.map(f => f(t)) });
    s.sfx.push({ n: 'swish', t: demo, g: .4 }, { n: 'wrong', t: T.wish + .3, g: .25 }, { n: 'pop', t: T.scales, g: .35 }, { n: 'wrong', t: T.scales + .45, g: .2 }, ...chops.map(c => ({ n: 'click', t: c[0] + .25, g: .6 })), ...[T.goes, T.take, T.last, ...chooser].map(t => ({ n: 'swoop', t, g: .35 })), { n: 'slide', t: T.away, g: .35 }, ...N(5, i => ({ n: 'tick', t: T.five - .5 + i * .14, g: .45 })));
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [.2, .75, 0], az: 0, el: 40, h: 10.2, fov: 25 }, 1.6]]);
    return t => { sg.tick(t);
      const f = s.focus(t); for (const k in dims) dims[k].forEach(d => d(!f || f.includes(k)));
      const put_ = (o, v) => { o.position.set(v[0], v[1], v[2]); o.rotation.y = v[3]; o.scale.set(v[4], 1, v[5]); };
      put_(pa, A(t)); put_(pb, B(t)); put_(pc, C(t)); cr.forEach((o, i) => put_(o, CR[i](t)));
      let kp = [...rest]; chops.forEach(([a, x, z]) => { const k = (t - a + .15) / .85; if (k > 0 && k < 1) { const go = eio(k / .3), back_ = eio((k - .7) / .3), down = eio((k - .3) / .2) * (1 - eio((k - .55) / .2)); kp = [lerp(lerp(rest[0], x, go), rest[0], back_), lerp(lerp(rest[1], .95, go), rest[1], back_) - down * .85, lerp(lerp(rest[2], z, go), rest[2], back_)]; } });
      if (t > T.knife && t < s.u[3].s) kp[1] += .45 * sin(PI * cl((t - T.knife) / .9));
      knife.position.set(...kp);
      // no scales: it comes, and it goes
      const si = eio((t - T.scales + .2) / .4), so = eio((t - T.knife + .1) / .5); scale.visible = t > T.scales - .2 && so < 1; scale.position.set(lerp(0, -4.5, so), lerp(2.5, 0, si), .75);
      PPL.forEach((o, i) => { let y = -.25; const k = (t - T.three - i * .12) / .35; if (k > 0 && k < 1) y += .22 * sin(PI * k); if (t > T.swap && t < s.u[12].s) y += .08 * abs(sin((t - T.swap) * 7 + i)); o.position.y = y; o.talk(0); o.rotation.z = .02 * sin(t * 1.6 + i * 2); o.rotation.y = 0; });
      if (t > T.wish && t < T.rejoin - .3) { PPL[0].rotation.y = .5; PPL[0].rotation.z = -.14; }
      const here = come(t); if (here) { me.talk(mouth(s, 'k', t)); me.rotateZ(.04 * sin(t * 3)); }
      PPL[2].visible = !here;
      // which bits of cake are still joined
      const demoing = t >= demo && t < T.rejoin + .25, stage = demoing ? 3 : t < T.c1 + .25 ? 0 : t < T.c2 + .2 ? 1 : t < T.trim + .35 ? 2 : 3;
      whole.visible = stage === 0; rest_.visible = stage === 1; pbW.visible = stage === 2; pa.visible = stage > 0; pb.visible = stage === 3; pc.visible = stage > 1 && !here; cr.forEach((o, i) => o.visible = stage === 3 && !(here && i === 1)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, f = s.focus(t), X = [-1.6, 0, 1.6], W = s.where(t);
    const head = i => P([X[i], 1.55, -1.72]), lit = q => !f || f.includes(q);
    const above = (i, str, c, q, z = 52) => { const h = head(i); k.tag(str, [h[0], h[1] - 4], c, { k: q, z, a: lit('ABC'[i]) ? 1 : .35 }); };
    // line 2: somebody wants somebody else's
    if (t > T.wish && t < T.rejoin - .3) { const q = cl((t - T.wish) / .3), a = P([-1.3, .9, 1.45]), b = P([-.35, .9, 1.45]); k.arrow(a[0], a[1], b[0], b[1], 'r', 14, { k: q, h: 34 }); k.tag('wants that one', [-.9, 1.3, 1.3], 'r', { k: q, z: 56 }); }
    // everybody sees it their own way
    if (t > T.op && t < s.u[3].s) ['looks fair', 'too small?', 'looks big'].forEach((v, i) => above(i, v, ['b', 'g', 'n'][i], cl((t - T.op - i * .15) / .25), 50));
    if (t > T.scales + .35 && t < T.knife - .1) { const p = P([0, .55, .75]); k.cross(p[0] + 150, p[1] - 150, 38, 'r', cl((t - T.scales - .35) / .3), 16); k.tag('no scales', [p[0] + 320, p[1] - 150], 'r', { z: 54 }); }
    // who's who
    if (t >= s.u[5].s && t < T.opp) ['1st', '2nd', '3rd'].forEach((v, i) => above(i, v, 'w', cl((t - s.u[5].s - i * .08) / .25)));
    if (t >= T.opp && t < s.u[10].s) ['picks last', 'picks 2nd', 'picks 1st'].forEach((v, i) => above(i, v, i === 2 ? 'g' : 'w', cl((t - T.opp - (2 - i) * .2) / .25), 48));
    if (t >= s.u[10].s && t < s.u[11].s) ['picks 2nd', 'picks 1st', 'cuts, picks last'].forEach((v, i) => above(i, v, 'w', 1, i === 2 ? 44 : 48));
    const under = (x, str, c, q, z = 56, dz = .72) => { k.tag(str, [x, 0, Z0 + dz], c, { k: q, z }); };
    const Z0 = -.2;
    // the first cuts: all the same to the one who cut
    if (t > T.same && t < s.u[6].s) { [W.pa, W.pb, W.pc].forEach((p, i) => under(p[0] + (i === 1 ? .08 : 0), '1/3', 'b', cl((t - T.same - i * .12) / .25))); if (t > T.happy) k.tag('1st: "any of these is fine"', [0, 0, 1.25], 'b', { k: cl((t - T.happy) / .25), z: 52 }); }
    if (t > T.big && t < T.trim) under(-.04, '2nd: biggest!', 'r', cl((t - T.big) / .25));
    if (t > T.trim && t < T.level) under(-.04, 'trim', 'r', cl((t - T.trim) / .25));
    if (t > T.level && t < T.away) { const q = cl((t - T.level) / .4); k.dim([-.63, .02, .42], [.39, .02, .42], null, 'n', { k: q, w: 12 }); k.dim([.71, .02, .42], [1.73, .02, .42], null, 'n', { k: q, w: 12 }); under(-.12, 'level', 'n', q, 56, 1.0); under(1.22, 'level', 'n', q, 56, 1.0); }
    if (t > T.away + .5 && t < s.u[7].s) k.tag('trimmings', [2.15, 1.05, Z0], 'g', { k: cl((t - T.away - .5) / .25), z: 50 });
    if (t > T.comp && t < s.u[8].s) k.tag('took the one they wanted', [.5, 0, .55], 'n', { k: cl((t - T.comp) / .25), z: 52 });
    if (t > T.two && t < T.take) { if (t < T.one) under(W.pb[0], 'level', 'n', cl((t - T.two) / .25)); if (t < T.one) k.tag('level', [1.6, 0, .55], 'n', { z: 56, k: cl((t - T.two) / .25) }); if (t > T.one) k.tag(t > T.trimmed ? 'trimmed one: must take it' : '1 level one left', [0, 0, .75], 'g', { z: 52, k: cl((t - T.one) / .25) }); }
    if (t > T.not && t < s.u[10].s) { k.tag(t > T.fair ? 'a full third' : 'never trimmed', [-1.25, 0, .4], 'n', { z: 56, k: cl((t - T.not) / .25) }); }
    if (t > s.u[10].s + .9 && t < T.d1) k.tag('the trimmings', [0, 1.0, Z0], 'g', { z: 54 });
    // five cuts, counted
    if (t > T.five - .5 && t < s.u[12].s) { const xs = [-1.55, -.95, 0, .95, 1.55]; xs.forEach((x, i) => { const p = P([x, 0, -.98]); k.disc(String(i + 1), p[0], p[1], 48, i < 2 ? '#3f7fd8' : i === 2 ? '#f08a2c' : '#3fa567', { k: cl((t - T.five + .5 - i * .14) / .2), tc: '#ffffff' }); }); k.tag('to make 3', [-1.25, 0, -.28], 'b', { z: 46 }); k.tag('trim', [0, 0, -.28], 'g', { z: 46 }); k.tag('trimmings', [1.25, 0, -.28], 'n', { z: 46 }); if (t > T.swap) [0, 1, 2].forEach(i => { const h = head(i); k.tick(h[0] + 92, h[1] + 62, 34, 'n', cl((t - T.swap - i * .1) / .25), 16); }); }
    if (t > T.aCut && t < s.u[13].s) { above(0, 'cuts', 'b', cl((t - T.aCut) / .25), 58); if (t > T.aTrim) above(1, 'trims', 'g', cl((t - T.aTrim) / .25), 58); if (t > T.aPick) above(2, 'picks first', 'n', cl((t - T.aPick) / .25), 54); }
  },
});

// ------------------------------------------------------------------ 148 · evening out the slices. Three plates on a cafe table, a clock, slices hopping together
const PL = [-1.56, 0, 1.56], PZ = .55;
const wedge = i => { const o = new THREE.Group(), tri = (r0, r1, h, c, key) => mesh(key, () => { const sh = new THREE.Shape(); sh.moveTo(r0 * cos(-.47), r0 * sin(-.47)); sh.absarc(0, 0, r1, -.47, .47, false); sh.lineTo(r0 * cos(.47), r0 * sin(.47)); if (r0) sh.absarc(0, 0, r0, .47, -.47, true); else sh.lineTo(0, 0); return dent(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelThickness: .02, bevelSize: .018, bevelSegments: 3, curveSegments: 14 }).rotateX(-PI / 2), .004, 9, 2); }, c); const g = new THREE.Group(); g.position.x = .07; g.add(tri(0, .56, .09, '#ffc43c', 'wg')); const crust = tri(.5, .64, .15, '#d07f30', 'wc'); g.add(crust); for (const [x, z] of [[.25, .0], [.4, -.09], [.39, .11]]) put(g, ball(.055, '#c4302a', .02, i % 3 + 1), x, .115, z, 1, .45, 1); o.add(g); return o; };
F.QQ148 = lesson({
  skin: skinOf('70,46,30'), n: 15, ask: 4, feats: ['Brainteasers', 'Mental maths', 'Interview questions'], step: 12, mood: 'pastel', look: look([.5, .72, .62], [.78, .9, .82]), music: 'funk*.55', cy: [830, 960, 672], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@3', 'plates', '1, 0, 5', 'g'], ['3@1', 'each second', 'pass 1', 'b'], ['3@same', 'all', 'at once', 'n']],
  work: [['6@6', '6 slices, so {g|2} each'], ['7@3', 'right plate: 3 too many'], ['9@pass', '1,1,4', '10@passes', ' → 2,1,3', '11@pass', ' → {n|2,2,2}']], answer: ['13@3', '3 seconds'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    room(s, '#7fbfa6', '#93ccb4', '#a86a40', '#f4e4c4', 5.9, .45, 3.3);
    const plates = PL.map((x, i) => { const g = new THREE.Group(); put(g, cyl(.75, .64, .08, '#4f7fc8', .006, i + 1), 0, 0, 0); put(g, cyl(.67, .67, .02, '#f8f6f0', .003, 2), 0, .07, 0); g.position.set(x, 0, PZ); s.add(g); return g; });
    const SL = N(6, i => { const o = wedge(i); s.add(o); return o; });
    // the clock
    const clock = new THREE.Group(); put(clock, cyl(.66, .66, .12, '#e0563f', .006, 3), 0, 0, 0).rotation.x = PI / 2; put(clock, cyl(.54, .54, .06, '#fff6e6', .003, 2), 0, 0, .1).rotation.x = PI / 2; for (let i = 0; i < 12; i++) put(clock, ball(.028, '#4a3550', 0, 1), .43 * sin(i * PI / 6), .43 * cos(i * PI / 6), .18); const hand = new THREE.Group(); put(hand, rb(.06, .42, .04, .018, '#2a2030', .001, 1), 0, .19, 0); put(hand, ball(.07, '#2a2030', 0, 1), 0, 0, 0); hand.position.z = .2; clock.add(hand); clock.position.set(1.25, 1.35, -1.55); s.add(clock); put(s, cyl(.05, .05, .8, '#4a3550', .002, 1), 1.25, -.05, -1.62);
    const chap = () => { const o = person({ skin: '#eeb08a', top: '#8a5a9a', hair: '#8a7a6a', style: 0, sd: 7 }); for (const q of [-1, 1]) put(o, ball(.11, '#8a6a50', .05, 3), q * .1, 1.31, .31, 1.35, .5, .6).rotation.z = q * -.3; return o; };
    const sit = chap(); sit.scale.setScalar(.88); sit.position.set(-1.8, -.25, -1.55); sit.arm(-1, -.3, .55, .42); sit.arm(1, .3, .55, .42); s.add(sit);
    const me = chap(); me.arm(-1, -.25, .7, .45); me.arm(1, .34, 1.02, .5); const held = wedge(0); held.position.set(.08, 1.08, .62); held.rotation.set(.7, -.15, .45); me.add(held); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 520, y: 590, h: 290, roll: -.05, sfx: 'boing' });
    const sg = signIn(s, 'BCG', 'Evening out the slices #148', 0, 3.8, .5, 2.5, '#2f8f6a');
    const T = s.T = { three: w(2, '3'), n1: w(2, '1'), n0: w(2, 'no'), n5: w(2, '5'), sec: w(3, 'second'), pass: w(3, 'pass'), same: w(3, 'same'), undo: s.u[3].s - .25, six: w(6, '6'), two: w(6, '2'), right: w(7, 'right'), five: w(7, '5'), three: w(7, '3'), rid: w(7, 'rid'), three8: w(8, '3'), see: w(9, 'see'), p1: w(9, 'Pass'), s114: [w(9, '1#2'), w(9, '1#3'), w(9, '4')], p2: w(10, 'Pass'), mid: w(10, 'same'), go: w(10, 'passes'), s213: [w(10, '2'), w(10, '1'), w(10, '3')], p3: w(11, 'Pass'), s222: [w(11, '2'), w(11, '2#2'), w(11, '2#3')], most: w(12, 'most'), neck: w(12, 'bottleneck'), ans: w(13, '3') };
    // each slice: which plate and which place on it
    const at = (p, j, y = .1, lift = 0) => { const a = -PI / 2 + j * PI / 3; return [PL[p], y + lift, PZ, a]; };
    const init = [at(0, 0), at(2, 0), at(2, 1), at(2, 2), at(2, 3), at(2, 4)];
    const moves = N(6, () => []), mv = (i, t, p, j, d = .55, hop = .9) => moves[i].push({ t, d, hop, P: at(p, j) });
    mv(5, T.pass, 1, 1, .6); mv(4, T.same, 1, 2, .6); mv(5, T.same, 0, 1, .6); mv(0, T.same, 1, 3, .6);
    mv(5, T.undo, 2, 4, .45, .6); mv(4, T.undo, 2, 3, .45, .6); mv(0, T.undo, 0, 0, .45, .6);
    mv(5, T.p1, 1, 0); mv(4, T.go, 1, 1, .6); mv(5, T.go, 0, 1, .6); mv(3, T.p3, 1, 0);
    s.slot = (i, t) => { let A = init[i], B = A, k = 1, hop = 0; for (const q of moves[i]) { if (t < q.t) break; A = B; B = q.P; k = eio((t - q.t) / q.d); hop = q.hop; } const v = B.map((b, j) => lerp(A[j], b, k)); v[1] += Math.hypot(A[0] - B[0]) > .1 ? hop * sin(PI * cl(k)) : 0; return v; };
    s.count = (p, t) => N(6, i => i).filter(i => abs(s.slot(i, t)[0] - PL[p]) < .5).length;
    // the lifts that aren't moves: the three too many, and the two that hang in the air before going together
    const up = (i, t) => { let y = 0; if (i >= 3) y += .45 * fade(t, T.three + (5 - i) * .12, s.u[7].e); if (i === 4) y += .4 * fade(t, T.p2, T.go, .2); if (i === 5) y += .4 * fade(t, T.mid, T.go, .2); return y; };
    const F_ = [[s.u[6].s, [2]], [s.u[8].s, null], [s.u[11].s, [2]], [s.u[12].s, null]];
    s.focus = t => last(F_, t, null);
    const pd = plates.map(o => dimmer(o)), wd = SL.map(o => dimmer(o)), md = dimmer(sit, .68), cd = dimmer(clock);
    s.sfx.push({ n: 'pop', t: T.n1, g: .4 }, { n: 'pop', t: T.n5, g: .4 }, { n: 'clock', t: T.sec, g: .3 }, ...[T.pass, T.same, T.p1, T.go, T.p3].map(t => ({ n: 'swoop', t, g: .4 })), ...[T.p1, T.go, T.p3].map(t => ({ n: 'tick', t: t + .55, g: .7 })), { n: 'wrong', t: T.most, g: .2 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .65, 0], az: 0, el: 42, h: 9.6, fov: 24 }, 1.6]]);
    s.secs = t => t >= T.p3 + .5 ? 3 : t >= T.go + .5 ? 2 : t >= T.p1 + .5 ? 1 : 0;
    return t => { sg.tick(t); const f = s.focus(t);
      plates.forEach((o, i) => { const k = (t - T.three - i * .12) / .35; o.position.y = k > 0 && k < 1 ? .25 * sin(PI * k) : 0; pd[i](!f || f.includes(i)); });
      SL.forEach((o, i) => { const v = s.slot(i, t); const fall = (t - (i ? T.n5 + (i - 1) * .06 : T.n1) + .35) / .35; o.visible = fall > 0; o.position.set(v[0], v[1] + up(i, t) + 1.6 * (1 - ei(cl(fall))) + plates[1].position.y, v[2]); o.rotation.y = -v[3]; const p = PL.findIndex(x => abs(v[0] - x) < .78); wd[i](!f || f.includes(p)); });
      const secs = s.secs(t); hand.rotation.z = -(secs + (t > T.sec && t < T.undo ? eio((t - T.sec) / .4) : 0)) * PI / 6;
      if (t > T.three8 && t < s.u[8].s) hand.rotation.z = -3 * PI / 6 * eio((t - T.three8) / .9);
      cd(!f || t > T.three8);
      md(!f && (t < s.u[5].s)); sit.talk(0); sit.rotation.z = .02 * sin(t * 1.4);
      const here = come(t); sit.visible = !here; if (here) { me.talk(mouth(s, 'v', t)); held.position.y = 1.08 + .1 * abs(sin(t * 3)); held.rotation.z = .45 + .2 * sin(t * 3); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, f = s.focus(t), lit = p => !f || f.includes(p);
    PL.forEach((x, p) => { const a = [T.n1, T.n0, T.n5][p]; if (t < a) return; const n = s.count(p, t); const q = P([x, .05, -.5]); const said = [T.s114, T.s213, T.s222].some(L => t >= L[p] && t < L[p] + .6); k.disc(String(n), q[0], q[1], said ? 58 : 48, n === 2 && t > T.p3 ? '#1f8a50' : '#24356e', { k: cl((t - a) / .25), tc: '#ffffff', a: lit(p) ? 1 : .35 }); });
    const arc = (a, b, c, q, z = -.45) => { if (q <= 0) return; const A = P([PL[a] + .25 * Math.sign(PL[b] - PL[a]), .15, PZ + z]), B = P([PL[b] - .25 * Math.sign(PL[b] - PL[a]), .15, PZ + z]); k.arrow(A[0], A[1] - 26, B[0], B[1] - 26, c, 13, { k: q, h: 34 }); };
    if (t > T.sec && t < T.undo) k.tag('1 second', [1.25, .35, -1.3], 'b', { k: cl((t - T.sec) / .25), z: 56 });
    if (t > T.pass && t < T.same) arc(2, 1, 'b', cl((t - T.pass) / .3));
    if (t > T.same && t < T.undo) { const q = cl((t - T.same) / .3); arc(2, 1, 'n', q, -.4); arc(1, 0, 'n', q, -.4); arc(0, 1, 'n', q, .25); k.tag('all at once', [.02, .8, -1.1], 'n', { k: q, z: 58 }); }
    if (t > T.six && t < T.two) k.tag('6 in total', [.02, .8, -1.1], 'g', { k: cl((t - T.six) / .25), z: 58 });
    if (t > T.two && t < s.u[6].s) k.tag('goal: 2 each', [.02, .8, -1.1], 'g', { k: cl((t - T.two) / .25), z: 52 });
    if (t >= s.u[6].s && t < s.u[8].s) { if (t > T.five && t < s.u[7].s) k.tag(t > T.rid ? '1 a second' : t > T.three ? '3 too many' : 'has 5, wants 2', [1.25, .42, -1.3], 'r', { k: cl((t - T.five) / .25), z: 56 }); if (t > T.rid && t < s.u[7].s) arc(2, 1, 'r', cl((t - T.rid) / .3), -.35); if (t > s.u[7].s) [0, 1, 2].forEach(i => { const q = P([-.8 + i * .44, .8, -1.1]); k.disc(`${i + 1}s`, q[0], q[1], 40, '#d13a28', { k: cl((t - s.u[7].s - .3 - i * .3) / .2), tc: '#ffffff' }); }); }
    if (t > T.three8 && t < s.u[8].s) k.tag('at least 3 s', [1.25, .4, -1.3], 'r', { k: cl((t - T.three8) / .25), z: 56 });
    if (t > s.u[8].s && t < s.u[11].s - .05) { const n = s.secs(t); k.tag(`${n} s`, [1.25, .42, -1.3], n === 3 ? 'n' : 'g', { z: 72 }); if (t > T.see && t < T.p1) k.tag('is 3 enough?', [.02, .8, -1.1], 'g', { k: cl((t - T.see) / .25), z: 58 }); }
    if (t > T.p1 && t < T.p2) arc(2, 1, 'b', cl((t - T.p1) / .3));
    if (t > T.go && t < s.u[10].s) { arc(2, 1, 'b', cl((t - T.go) / .3)); arc(1, 0, 'b', cl((t - T.go) / .3)); }
    if (t > T.p3 && t < s.u[11].s) arc(2, 1, 'b', cl((t - T.p3) / .3));
    if (t > s.u[11].s && t < s.u[12].s) { const str = t > T.neck ? 'the bottleneck' : t > T.most ? '3 too many: most' : 'it had 5'; k.tag(str, [1.25, .42, -1.3], 'r', { z: 52, k: cl((t - s.u[11].s - .2) / .25) }); }
    if (t > T.ans && t < s.u[13].s) k.tag('3 seconds', [1.25, .42, -1.3], 'n', { z: 72, k: cl((t - T.ans) / .25) });
  },
});

// ------------------------------------------------------------------ 38 · cutting up a baguette. The bakery: nine prices on the wall, the loaf on the counter, cut and put back
const PRICE = [1, 7, 14, 19, 22, 23, 27, 28, 29], SEG = .47;
const card = (n, mode) => texq(1.44, .66, (g, W, H) => { g.fillStyle = mode === 'best' ? '#dff5d8' : mode === 'each' ? '#ffe6b0' : '#fff6e6'; g.beginPath(); g.roundRect(0, 0, W, H, H * .18); g.fill(); g.fillStyle = '#8a4c22'; g.beginPath(); g.arc(H * .52, H * .5, H * .37, 0, TAU); g.fill(); block(g, String(n), H * .15, H * .18, H * .74, H * .68, { font: 'Lilita', c: '#ffffff' }); const x = H * 1.0, ww = W - H * 1.08; if (mode === 'price') block(g, `£${PRICE[n - 1]}`, x, H * .12, ww, H * .8, { font: 'Lilita', c: '#3a2620' }); else { const v = mode === 'each' ? `£${(PRICE[n - 1] / n).toFixed(PRICE[n - 1] % n ? 2 : 0)}` : `£${{ 1: 1, 2: 7, 3: 14, 6: 28, 9: 42 }[n]}`; block(g, v, x, H * .04, ww, H * .62, { font: 'Lilita', c: mode === 'best' ? '#1f7a40' : '#b0480c' }); block(g, mode === 'each' ? 'a piece' : 'best', x, H * .64, ww, H * .3, { font: 'Lilita', c: '#3a2620' }); } }, 0, 0, 0, 0, { res: 360 });
F.QQ38 = lesson({
  skin: skinOf('92,48,22'), n: 14, ask: 3, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], step: 12, mood: 'pastel', look: look([.93, .74, .5], [.98, .86, .66]), music: 'folk*.55', cy: [840, 960, 663], y0: 1000, rowZ: 48, rowH: 64,
  facts: [['2@9', 'loaf', '9 pieces', 'g'], ['2@price', 'each length', 'has a price', 'b']],
  work: [['5@£29', 'sell it whole: £29'], ['7@£39', '4+4+1 = 19+19+1 = {r|£39}'], ['10@£28', 'best 3 = £14, best 6 = £28'], ['11@£42', '3+3+3 = 14×3 = {n|£42}']], answer: ['12@£42', '£42'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, 14, .4, .1, '#d9a066', .03, 2), 0, 3, -1.5); put(s, rb(5.05, 2.55, .12, .08, '#4a6a58', .012, 4), 0, 2.02, -1.22); put(s, rb(6.1, .26, 2.9, .1, '#b8743c', .016, 7), 0, -.16, .65); put(s, rb(5.6, .08, 1.5, .04, '#e8b877', .008, 3), 0, 0, .45); put(s, rb(16, 3, .4, .1, '#8a5030', .02, 3), 0, -1.75, 1.7);
    for (const [x, c] of [[-2.75, '#e8a04a'], [2.75, '#d98a3a']]) for (let i = 0; i < 3; i++) put(s, ball(.28, c, .03, i + 1), x + (i - 1) * .06, .2 + i * .34, -.9, 1.2, .62, 1);
    const CX = n => ((n - 1) % 3 - 1) * 1.56, CY = n => 2.8 - Math.floor((n - 1) / 3) * .76;
    const cards = N(9, i => { const n = i + 1, o = new THREE.Group(), faces = { price: card(n, 'price'), each: card(n, 'each'), best: [1, 2, 3, 6, 9].includes(n) ? card(n, 'best') : null }; for (const q in faces) if (faces[q]) o.add(faces[q]); o.position.set(CX(n), CY(n), -1.12); o.faces = faces; s.add(o); return o; });
    const segs = N(9, i => { const o = new THREE.Group(); put(o, rb(.5, .46, .62, .14, '#d8893a', .012, i % 4 + 1), 0, .3, 0); put(o, rb(.13, .08, .46, .04, '#f7d08c', .006, 2), 0, .52, 0).rotation.y = .6; for (const q of [-1, 1]) put(o, rb(.03, .34, .46, .012, '#ffe9bd', .003, 1), q * .247, .3, 0); if (i === 0) put(o, ball(.27, '#cf7e32', .03, 2), -.19, .3, 0, 1, .86, 1.12); if (i === 8) put(o, ball(.27, '#cf7e32', .03, 3), .19, .3, 0, 1, .86, 1.12); s.add(o); return o; });
    const knife = new THREE.Group(); put(knife, rb(.045, .3, 1.0, .018, '#e4ebf5', .002, 1), 0, .15, 0); put(knife, rb(.15, .18, .45, .07, '#3a3048', .006, 3), 0, .22, .7); s.add(knife);
    const T = s.T = { nine: w(2, '9'), whole: w(2, 'whole'), cutup: w(2, 'cut'), join: w(2, 'And'), every: w(2, 'every'), w29: w(5, '£29'), beat: w(5, 'beat'), value: w(6, 'value'), four: w(6, '4'), p19: w(6, '£19'), five: w(6, '£5'), noth: w(6, 'Nothings'), cut: w(7, 'cut'), p38: w(7, '£38'), one: w(7, '1'), p1: w(7, '£1'), p39: w(7, '£39'), rub: w(8, 'rubbish'), b1: w(9, '1'), b2: w(9, '2'), b3: w(9, '3'), tryc: w(9, 'try'), addon: w(9, 'add'), rest: w(9, 'rest'), t3: w(10, '3'), p14: w(10, '£14'), six: w(10, '6'), of2: w(10, '2'), p28: w(10, '£28'), nine9: w(11, '9'), of3: w(11, '3'), p42: w(11, '£42'), left: w(11, 'nothing') };
    // where the loaf is cut (after which piece)
    const CUTS = [[0, []], [T.cutup, [2, 6]], [T.join, []], [T.cut, [3, 7]], [s.u[8].s, []], [T.b1, [0]], [T.b2, [1]], [T.b3, [2]], [T.tryc, [0, 2]], [T.addon, [1, 2]], [T.rest, [2]], [s.u[9].s, [2]], [T.six, [5]], [T.of2, [2, 5]], [s.u[10].s, []], [T.of3, [2, 5]]];
    const xOf = (i, cuts) => (i - 4) * SEG + .24 * (cuts.filter(c => c < i).length - cuts.length / 2);
    s.sx = (i, t) => { let a = [], b = [], k = 1; for (const [q, c] of CUTS) { if (t < q) break; a = b; b = c; k = eio((t - q) / .4); } return lerp(xOf(i, a), xOf(i, b), k); };
    // lit pieces and lit price cards (null = all)
    const R = (a, b) => N(b - a + 1, i => a + i);
    const FS = [[T.value, R(0, 3)], [T.noth, null], [s.u[6].s, null], [T.one, [8]], [T.p39, null], [s.u[7].s, [8]], [s.u[8].s, null], [T.b1, [0]], [T.b2, R(0, 1)], [T.b3, R(0, 2)], [s.u[9].s, R(0, 2)], [T.six, R(0, 5)], [s.u[10].s, null]];
    const FC = [[T.w29, [9]], [s.u[5].s, null], [T.four, [4]], [s.u[6].s, [4]], [T.one, [1]], [T.p39, [4, 1]], [s.u[7].s, [4]], [s.u[8].s, null], [T.b1, [1]], [T.b2, [2]], [T.b3, [3]], [T.tryc, [1, 2, 3]], [T.rest, [3]], [s.u[9].s, [3]], [T.six, [6]], [T.of2, [3, 6]], [T.p28, [6]], [s.u[10].s, [9]], [T.of3, [3]], [T.p42, [9]], [s.u[11].s, null]];
    s.fs = t => last(FS, t, null); s.fc = t => last(FC, t, null);
    const each = t => t > T.noth && t < s.u[6].s;
    const bestAt = { 1: T.b1, 2: T.b2, 3: T.rest, 6: T.p28, 9: T.p42 };
    const sd = segs.map(o => dimmer(o)), cd = cards.map(o => dimmer(o));
    const me = person({ skin: '#f0b48c', top: '#3b5f9a', hair: '#2a1a16', style: 0, sd: 4 }); put(me, ball(.34, '#c8342c', .02, 3), .03, 1.74, -.02, 1.15, .34, 1.1).rotation.z = -.14; put(me, cyl(.025, .03, .09, '#c8342c', .001, 1), .05, 1.84, -.02); for (const q of [-1, 1]) put(me, ball(.09, '#2a1a16', .04, 3), q * .085, 1.315, .31, 1.5, .4, .55).rotation.z = q * -.32; me.arm(-1, -.24, .72, .45); me.arm(1, .34, .98, .5);
    const cheese = new THREE.Group(); const tri = new THREE.Shape(); tri.moveTo(-.22, -.15); tri.lineTo(.22, -.15); tri.lineTo(.22, .17); tri.lineTo(-.22, -.15); cheese.add(mesh('chz', () => new THREE.ExtrudeGeometry(tri, { depth: .08, bevelEnabled: true, bevelThickness: .015, bevelSize: .015 }), '#ffd23f')); for (const [x, y, r] of [[.1, -.05, .045], [-.02, -.1, .025], [.15, .07, .025]]) put(cheese, ball(r, '#d99a14', 0, 1), x, y, .09, 1, 1, .3); cheese.position.set(.36, 1.14, .56); me.add(cheese); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 530, y: 590, h: 290, roll: -.05, sfx: 'boing' });
    const sg = signIn(s, 'MACQUARIE', 'Cutting up a baguette #38', 0, 4.6, .3, 2.6, '#8a4c22');
    const chops = [[T.cutup, [2, 6]], [T.cut, [3, 7]], [T.of3, [2, 5]]];
    s.sfx.push(...chops.map(c => ({ n: 'click', t: c[0], g: .6 })), ...N(9, i => ({ n: 'pop', t: T.every + i * .09, g: .2 })), { n: 'coin', t: T.w29, g: .4 }, { n: 'coin', t: T.p39, g: .4 }, { n: 'wrong', t: T.rub, g: .25 }, ...[T.b1, T.b2, T.b3].map(t => ({ n: 'slide', t, g: .3 })), { n: 'coin', t: T.p28, g: .45 }, { n: 'coin', t: T.p42, g: .5 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 1.3, 0], az: 0, el: 18, h: 10.4, fov: 24 }, 1.6], [{ t: s.u[4].s - .9 }, { at: [0, 1.3, 0], az: 0, el: 18, h: 11.1, fov: 24 }, .9]]);
    return t => { sg.tick(t); const fs = s.fs(t), fc = s.fc(t);
      segs.forEach((o, i) => { let y = .05; const h = (t - T.nine - i * .06) / .3; if (h > 0 && h < 1) y += .18 * sin(PI * h); if (i === 8 && t > T.rub && t < s.u[7].e) y += .1 * abs(sin(t * 7)); o.position.set(s.sx(i, t), y, .45); sd[i](!fs || fs.includes(i)); });
      cards.forEach((o, i) => { const n = i + 1, q = cl((t - T.every - i * .09) / .3); o.visible = q > 0; o.scale.setScalar(Math.max(.01, q >= 1 ? 1 : back(q))); const mode = each(t) ? 'each' : bestAt[n] !== undefined && t >= bestAt[n] ? 'best' : 'price'; for (const m in o.faces) if (o.faces[m]) o.faces[m].visible = m === mode; cd[i](!fc || fc.includes(n)); o.position.z = fc && fc.includes(n) ? -.98 : -1.12; });
      let kn = false; chops.forEach(([a, c]) => c.forEach((cut, j) => { const q = (t - a + .3 - j * .12) / .42; if (q > 0 && q < 1) { kn = true; const down = q < .65 ? ei(q / .65) : 1 - eo((q - .65) / .35); knife.position.set((cut - 3.5) * SEG, lerp(1.0, .1, down), .45); } })); knife.visible = kn;
      const here = come(t); if (here) { me.talk(mouth(s, 'b', t)); cheese.rotation.z = .1 * sin(t * 4); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    const mid = (a, b) => (s.sx(a, t) + s.sx(b, t)) / 2;
    // the prices that aren't being talked about go dark
    const fc = s.fc(t); if (fc) N(9, i => i + 1).forEach(n => { if (fc.includes(n)) return; const x = ((n - 1) % 3 - 1) * 1.56, y = 2.8 - Math.floor((n - 1) / 3) * .76; k.pts([[-.72, .33], [.72, .33], [.72, -.33], [-.72, -.33]].map(([a, b]) => P([x + a, y + b, -1.12])), 'w', 0, { close: 1, casing: null, fill: 'rgba(60,30,12,.55)' }); });
    const price = (a, b, str, c = 'w', q = 1, z = 54) => k.tag(str, [mid(a, b), -.05, 1.0], c, { k: q, z });
    const total = (str, c, q = 1, z = 70) => k.tag(str, [0, .78, -.3], c, { k: q, z: Math.min(z, 60) });
    const span = (a, b, c, q) => k.dim([s.sx(a, t) - .2, .02, .9], [s.sx(b, t) + .2, .02, .9], null, c, { k: q, w: 10 });
    if (t > T.nine && t < T.whole) N(9, i => i).forEach(i => { const p = P([s.sx(i, t), -.05, 1.1]); k.disc(String(i + 1), p[0], p[1], 34, '#fff6e6', { k: cl((t - T.nine - i * .06) / .2), tc: '#54291d' }); });
    if (t > T.whole && t < T.cutup) total('sell it whole', 'b', cl((t - T.whole) / .25), 62);
    if (t > T.cutup && t < T.join) total('or cut it up', 'b', cl((t - T.cutup) / .25), 62);
    if (t > T.w29 && t < T.value) { span(0, 8, 'g', cl((t - T.w29) / .3)); price(0, 8, 'whole: £29', 'g', cl((t - T.w29) / .25), 64); if (t > T.beat) total('can you beat £29?', 'b', cl((t - T.beat) / .25), 58); }
    if (t > T.four && t < s.u[6].s) { span(0, 3, 'n', cl((t - T.four) / .3)); if (t > T.p19) price(0, 3, '4 pieces: £19', 'n', cl((t - T.p19) / .25)); if (t > T.five) total(t > T.noth ? 'the best value: a 4' : 'nearly £5 a piece', 'g', cl((t - T.five) / .25), 58); }
    if (t > T.cut + .4 && t < s.u[7].s) { price(0, 3, '£19'); price(4, 7, '£19'); if (t > T.p1) price(8, 8, '£1', 'r', cl((t - T.p1) / .25)); if (t > T.p38) total(t > T.p39 ? '38 + 1 = £39' : '19 + 19 = £38', t > T.p39 ? 'g' : 'n', cl((t - T.p38) / .25)); }
    if (t > s.u[7].s && t < s.u[8].s) { price(8, 8, '£1', 'r'); if (t > T.rub) total('a rubbish end', 'r', cl((t - T.rub) / .25), 64); }
    // bottom up
    if (t > s.u[8].s && t < T.b1) total('start small', 'b', cl((t - s.u[8].s - .3) / .25), 62);
    if (t > T.b1 && t < T.b2) total('best for 1: £1', 'n', cl((t - T.b1) / .25), 60);
    if (t > T.b2 && t < T.b3) total('best for 2: £7', 'n', cl((t - T.b2) / .25), 60);
    if (t > T.b3 && t < T.tryc) total('best for 3 = ?', 'b', cl((t - T.b3) / .25), 60);
    if (t > T.tryc && t < T.addon) { price(0, 0, '£1', 'w', 1, 50); price(1, 2, '£7', 'w', 1, 50); total('1 + 7 = £8', 'r', cl((t - T.tryc - .2) / .25), 64); }
    if (t > T.addon && t < T.rest) { price(0, 1, '£7', 'w', 1, 50); price(2, 2, '£1', 'w', 1, 50); total('7 + 1 = £8', 'r', cl((t - T.addon - .2) / .25), 64); }
    if (t > T.rest && t < s.u[9].s) { price(0, 2, '£14', 'n'); total('whole 3 wins: £14', 'n', cl((t - T.rest) / .25), 60); }
    if (t > s.u[9].s && t < T.six) { span(0, 2, 'n', 1); if (t > T.p14) price(0, 2, '£14', 'n', cl((t - T.p14) / .25), 62); }
    if (t > T.six && t < T.of2) { span(0, 5, 'r', cl((t - T.six) / .3)); price(0, 5, 'whole 6: only £23', 'r', cl((t - T.six - .2) / .25)); }
    if (t > T.of2 && t < s.u[10].s) { price(0, 2, '£14', 'n'); price(3, 5, '£14', 'n'); if (t > T.p28) total('14 + 14 = £28', 'n', cl((t - T.p28) / .25)); }
    if (t > T.of3 + .3 && t < s.u[12].s) { price(0, 2, '£14', 'n'); price(3, 5, '£14', 'n'); price(6, 8, '£14', 'n'); if (t > T.p42) total(t > T.left ? '£42, nothing left over' : '14 × 3 = £42', 'n', cl((t - T.p42) / .25), t > T.left ? 60 : 72); }
  },
});
// ------------------------------------------------------------------ 172 · five dishes. A critic's table: dishes wait on a shelf, serving places ×1 to ×5, and a score tile for every time a dish counts
const MX = i => (i - 2) * 1.0, SCORE = [-9, -8, -1, 0, 5], minus = v => v < 0 ? '−' + -v : String(v);
const dish = i => { const o = new THREE.Group(); put(o, cyl(.45, .36, .06, '#e9b64a', .004, i + 1), 0, 0, 0); put(o, cyl(.39, .39, .02, '#fffaf2', .002, 2), 0, .05, 0);
  if (i === 0) { put(o, ball(.27, '#7d8a4a', .09, 3), 0, .1, 0, 1.1, .45, 1); put(o, rb(.42, .035, .035, .015, '#f4f1e4', .001, 1), 0, .25, 0).rotation.y = .35; for (let j = 0; j < 4; j++) put(o, rb(.03, .03, .2 - .02 * j, .012, '#f4f1e4', .001, 1), -.12 + j * .09, .25, .04 - j * .03).rotation.y = .35; put(o, ball(.075, '#f4f1e4', .02, 2), -.24, .25, .09, 1, .6, 1); put(o, ball(.02, '#222222', 0, 1), -.25, .3, .1); }
  if (i === 1) { put(o, rb(.46, .14, .42, .1, '#2a211e', .022, 3), 0, .14, 0); put(o, rb(.3, .03, .27, .012, '#4a362c', .012, 5), 0, .22, 0); for (let j = 0; j < 3; j++) put(o, ball(.07 - .012 * j, '#9a94a0', .03, j + 1), .09 - .06 * j, .34 + .1 * j, -.05); }
  if (i === 2) for (const [x, z] of [[-.14, .06], [.14, .08], [.01, -.13]]) { put(o, ball(.125, '#5f9438', .035, 4), x, .18, z); put(o, ball(.08, '#8cc050', .02, 2), x, .26, z, 1, .6, 1); }
  if (i === 3) { put(o, ball(.27, '#f6f1e2', .045, 6), 0, .08, 0, 1, .75, 1); for (let j = 0; j < 9; j++) put(o, ball(.03, '#ffffff', 0, 1), .17 * cos(j * 2.4), .24 + .03 * (j % 3), .15 * sin(j * 2.4), 1.6, .8, .8); }
  if (i === 4) { put(o, cyl(.25, .27, .2, '#f2b766', .006, 3), 0, .06, 0); put(o, cyl(.27, .27, .07, '#f07a98', .008, 2), 0, .25, 0); put(o, ball(.095, '#d8243a', .02, 2), 0, .39, 0); for (let j = 0; j < 6; j++) put(o, ball(.045, '#fff1e6', .02, j + 1), .2 * cos(j * PI / 3), .33, .2 * sin(j * PI / 3)); }
  return o; };
const critic = () => { const o = person({ skin: '#eeb08a', top: '#2a2434', hair: '#c8c4cc', style: 1, sd: 9 }); for (const q of [-1, 1]) { put(o, mesh('lens', () => new THREE.TorusGeometry(.093, .016, 8, 28), '#3a2a1a'), q * .125, 1.49, .345); put(o, rb(.15, .035, .04, .012, '#8a8490', .002, 1), q * .13, 1.62, .32).rotation.z = q * .22; put(o, ball(.085, '#c8342c', .01, 2), q * .08, .88, .24, 1.2, .75, .5); } put(o, rb(.05, .016, .02, .006, '#3a2a1a', .001, 1), 0, 1.51, .36); put(o, rb(.2, .34, .04, .02, '#f8f4ee', .002, 1), 0, .66, .215); return o; };
F.QQ172 = lesson({
  skin: skinOf('40,24,60'), n: 15, ask: 4, feats: ['Quant puzzles', 'Mental maths', 'Timed OA prep'], step: 12, mood: 'pastel', look: look([.42, .3, .52], [.62, .46, .66]), music: 'spy*.55', cy: [820, 940, 682], y0: 1000, rowZ: 46, rowH: 60,
  facts: [['2@5', 'dishes', '5', 'g'], ['3@many', 'serve', 'any, any order', 'b'], ['3@once#2', 'counts', '×1, ×2, ×3…', 'n']],
  work: [['6@5', 'just 5:  {g|5}'], ['8@10', '0, 5:  0 + 10 = {g|10}'], ['9@14', '−1, 0, 5:  −1 + 0 + 15 = {n|14}'], ['11@10#2', '−8 first as well:  {r|10}']], answer: ['13@14', '14:  −1, then 0, then 5'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    room(s, '#6a4488', '#76509a', '#8a5230', null, 6.0, .85, 3.9);
    put(s, rb(5.7, .05, 2.9, .02, '#f6ede0', .004, 3), 0, -.01, 1.3);
    const SY = .99, SZ = -.78, TZ = .36;
    put(s, rb(5.4, .9, .46, .08, '#b8743c', .012, 4), 0, .46, SZ - .02); put(s, rb(5.55, .1, .6, .04, '#d99a58', .008, 3), 0, SY - .06, SZ);
    const D = N(5, i => { const o = dish(i); o.scale.setScalar(1.03); s.add(o); return o; });
    const mats = N(5, j => put(s, rb(.92, .03, .9, .02, '#7a3a58', .004, 2), MX(j), .02, TZ));
    const T = s.T = { said: [w(2, '9'), w(2, '8'), w(2, '1'), w(2, '0'), w(2, '5#2')], many: w(3, 'many'), order: w(3, 'order'), once: w(3, 'once#2'), twice: w(3, 'twice'), thrice: w(3, 'three'), on: w(3, 'so'),
      good: w(6, 'good'), five: w(6, '5'), later: w(7, 'later'), last: w(7, 'last'), front: w(7, 'front'),
      z: w(8, '0'), cost: w(8, 'cost'), x2: w(8, 'twice'), ten: w(8, '10'),
      m1: w(9, '1'), lose: w(9, '1#2'), x3: w(9, 'three'), f15: w(9, '15'), take: w(9, 'take'), f14: w(9, '14'),
      better: w(10, 'better'), m8: w(10, '8'), l8: w(11, '8'), t2: w(11, 'twice'), gone: w(11, '10'), x4: w(11, 'four'), t20: w(11, '20'), down: w(11, '10#2'),
      many1: w(12, '1'), m9: w(12, '9'), worse: w(12, 'worse'), back: s.u[12].s, ans: w(13, '14'), a1: w(13, '1#2'), a0: w(13, '0'), a5: w(13, '5') };
    // what is on the table, place by place (−1 = empty)
    const ORDER = [[-9, []], [T.good, [4]], [T.front, [-1, 4]], [T.z, [3, 4]], [T.m1, [2, 3, 4]], [T.m8, [1, 2, 3, 4]], [T.m9, [0, 1, 2, 3, 4]], [T.back, [2, 3, 4]]];
    const home = i => [MX(i), SY, SZ], spot = j => [MX(j), .04, TZ];
    const path = N(5, i => { const L = []; let was = -1; for (const [a, o] of ORDER) { const j = o.indexOf(i); if (j !== was) { L.push({ t: a, d: .6, hop: .5, P: [j < 0 ? home(i) : spot(j)] }); was = j; } } return track([home(i)], L); });
    s.where = (i, t) => path[i](t)[0];
    s.order = t => last(ORDER, t, []);
    // a tile for every time a dish counts: [dish, which one, when it comes]
    const late = { '4:1': T.x2, '4:2': T.x3, '4:3': T.x4, '2:1': T.t2, '3:2': T.t2, '1:0': T.l8, '2:0': T.m1 + .45, '3:0': T.cost - .1 };
    const TILE = []; N(5, i => N(5, m => { const spans = []; let on = null; for (const [a, o] of ORDER) { const has = o.indexOf(i) >= m; if (has && on === null) on = a; if (!has && on !== null) { spans.push([on, a]); on = null; } } if (on !== null) spans.push([on, 1e9]); spans.forEach(([a, b]) => TILE.push({ i, m, a: Math.max(a + .5, late[i + ':' + m] || 0), b })); }));
    const TC = v => v > 0 ? '#2a8a4a' : v < 0 ? '#c43830' : '#7c7890', TZm = m => 1.0 + m * .355;
    TILE.forEach(q => { q.o = rb(.8, .09, .325, .04, TC(SCORE[q.i]), .004, q.m + 1); s.add(q.o); q.dim = dimmer(q.o, .5); });
    s.tiles = TILE; s.TZm = TZm;
    // blank counters while the rule is told: one, two, three...
    const BL = []; N(5, j => N(j + 1, m => { const o = rb(.7, .08, .3, .04, '#f2bf4a', .004, m + 1); s.add(o); BL.push({ o, j, m, a: [T.once, T.twice, T.thrice, T.on, T.on + .25][j] + m * .08 }); }));
    // the critic behind the table, and the score board beside them
    const judge = critic(); judge.scale.setScalar(.8); judge.position.set(-1.75, .2, -1.55); judge.arm(-1, -.45, .62, .5); judge.arm(1, .45, .95, .45); put(judge, rb(.04, .45, .03, .012, '#dfe6f0', .001, 1), .46, 1.18, .46); for (let j = -1; j <= 1; j++) put(judge, rb(.022, .16, .022, .008, '#dfe6f0', .001, 1), .46 + j * .045, 1.46, .46); s.add(judge);
    const board = new THREE.Group(); put(board, rb(2.65, .74, .1, .07, '#b8743c', .008, 3), 0, 0, 0); put(board, rb(2.49, .58, .05, .04, '#2f4a42', .003, 2), 0, 0, .06); board.position.set(.7, 1.43, -1.55); s.add(board);
    for (const x of [-.9, .9]) put(s, cyl(.04, .04, 1.2, '#8a5230', .002, 1), .7 + x, 0, -1.6);
    // the critic up close, with something on a fork that could be anything
    const me = critic(); me.arm(-1, -.3, .62, .45); me.arm(1, .38, 1.0, .5); put(me, rb(.04, .5, .03, .012, '#dfe6f0', .001, 1), .4, 1.2, .56); put(me, ball(.13, '#8a8a52', .1, 5), .4, 1.52, .56, 1, .85, .8); put(me, ball(.05, '#2a211e', .04, 2), .46, 1.56, .66); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 520, y: 590, h: 300, roll: .05, sfx: 'boing' });
    const sg = signIn(s, 'KEARNEY', 'Five dishes #172', 0, 3.8, .5, 2.4, '#7a3a58');
    const dd = D.map(o => dimmer(o, .5)), jd = dimmer(judge, .6);
    // who is being talked about (dishes)
    const all = null, F_ = [[s.u[5].s, [4]], [s.u[6].s, [4]], [T.z, [3]], [T.x2, [4]], [T.ten, [3, 4]], [T.m1, [2]], [T.x3, [4]], [T.f15, [2, 3, 4]], [T.m8, [1]], [T.t2, [2]], [T.gone, [1, 2]], [T.x4, [4]], [T.down, [1, 2, 3, 4]], [s.u[11].s, [1]], [T.m9, [0]], [T.worse, [0, 1, 2, 3, 4]], [T.back, [2, 3, 4]], [T.a1, [2]], [T.a0, [3]], [T.a5, [4]], [s.u[13].s - .4, all]];
    s.focus = t => last(F_, t, all);
    s.sfx.push(...T.said.map(t => ({ n: 'pop', t, g: .35 })), ...[T.once, T.twice, T.thrice, T.on].map(t => ({ n: 'tick', t, g: .4 })), ...ORDER.slice(1).map(([t]) => ({ n: 'slide', t, g: .3 })), ...[T.x2, T.x3, T.x4, T.t2, T.l8].map(t => ({ n: 'coin', t, g: .35 })), { n: 'wrong', t: T.down + .1, g: .25 }, { n: 'wrong', t: T.worse, g: .2 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .6, .5], az: 0, el: 44, h: 10.8, fov: 24 }, 1.6], [{ t: s.u[4].s - .9 }, { at: [0, .6, .5], az: 0, el: 44, h: 11.7, fov: 24 }, .9]]);
    return t => { sg.tick(t); const f = s.focus(t), on = s.order(t);
      D.forEach((o, i) => { const v = s.where(i, t), k = (t - T.said[i]) / .35, j = (t - T.many - i * .08) / .35; let y = 0; if (k > 0 && k < 1) y += .22 * sin(PI * k); if (j > 0 && j < 1) y += .14 * sin(PI * j); o.position.set(v[0], v[1] + y, v[2]);
        // the best two swap for a moment: any order
        const sw = sin(PI * cl((t - T.order + .2) / .9)); if (i === 3) { o.position.x += sw; o.position.y += .3 * sw; } if (i === 4) { o.position.x -= sw; o.position.y += .55 * sw; }
        dd[i](f ? f.includes(i) : t < s.u[5].s || on.includes(i) || t > s.u[13].s - .4); });
      TILE.forEach(q => { const vis = t >= q.a && t < q.b; q.o.visible = vis; if (!vis) return; const d = 1 - eo((t - q.a) / .3); q.o.position.set(s.where(q.i, t)[0], .06 + .8 * d, TZm(q.m)); q.dim(!f || f.includes(q.i)); });
      BL.forEach(q => { const vis = t >= q.a && t < s.u[5].s; q.o.visible = vis; if (vis) q.o.position.set(MX(q.j), .06 + .8 * (1 - eo((t - q.a) / .3)), TZm(q.m)); });
      jd(t < s.u[5].s); judge.talk(0); judge.rotation.z = .025 * sin(t * 1.3); if (t > T.worse && t < T.back) judge.rotation.z = .09 * sin(t * 13);
      const here = come(t); judge.visible = !here; if (here) { me.talk(mouth(s, 'k', t)); me.rotateZ(.035 * sin(t * 2.6)); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, f = s.focus(t), lit = i => !f || f.includes(i), on = s.order(t);
    // the score of each dish still waiting on the shelf
    SCORE.forEach((v, i) => { if (t < T.said[i]) return; const at = s.where(i, t); if (at[2] > -.4) return; const p = P([MX(i), .62, -.5]); k.disc(minus(v), p[0], p[1], 42, v > 0 ? '#2a8a4a' : v < 0 ? '#c43830' : '#7c7890', { k: cl((t - T.said[i]) / .25), tc: '#ffffff', a: t < s.u[5].s || (f && f.includes(i)) || t > s.u[13].s - .4 ? 1 : .45 }); });
    // what each serving place is worth
    N(5, j => { const a = [T.once, T.twice, T.thrice, T.on, T.on + .25][j]; if (t < a) return; const p = P([MX(j), .2, -.3]); const d = on[j]; const hot = t < s.u[4].s ? t < a + .7 : d >= 0 && d !== undefined && lit(d); k.tag(`×${j + 1}`, [p[0], p[1]], hot ? 'g' : 'w', { k: cl((t - a) / .25), z: 44, a: hot || t < s.u[5].s ? 1 : .6 }); });
    // the tiles' numbers
    s.tiles.forEach(q => { if (t < q.a + .12 || t >= q.b) return; const x = s.where(q.i, t)[0], v = SCORE[q.i]; k.tag(v > 0 ? `+${v}` : minus(v), [x, .12, s.TZm(q.m)], '#ffffff', { z: 50, plain: true, a: lit(q.i) ? 1 : .45 }); });
    // later counts more
    if (t > T.later && t < T.front) { const a = P([MX(1), .05, 1.5]), b = P([MX(4), .05, 1.5]); k.arrow(a[0], a[1], b[0], b[1], 'g', 13, { k: cl((t - T.later) / .5), h: 36 }); }
    if (t > T.front && t < T.z) { const p = P([MX(0), .1, .36]); k.tag('?', [p[0], p[1]], 'b', { k: cl((t - T.front) / .25), z: 84 }); }
    // the board beside the critic
    const L = [[s.u[1].s, 'best total?'], [s.u[5].s, ''], [T.five, 'total 5'], [T.later, 'later = more'], [T.last, 'best one last'], [T.z, 'the 0 is free'], [T.x2, '5 twice'], [T.ten, 'total 10'], [T.m1, 'add the −1'], [T.lose, 'lose 1'], [T.x3, '5 three times'], [T.f15, '15'], [T.take, '15 − 1'], [T.f14, 'total 14'], [T.better, 'bad, but better'], [T.m8, 'and the −8?'], [T.l8, 'lose 8'], [T.gone, '8 + 2 = 10 gone'], [T.x4, '5 four times'], [T.t20, '20 − 10'], [T.down, '14 down to 10'], [T.many1, '1 bad too many'], [T.m9, 'add the −9?'], [T.worse, 'total −3: worse'], [T.back, 'back to three'], [T.ans, 'total 14']];
    const now = L.reduce((a, q) => t >= q[0] ? q : a, L[0]);
    if (t > T.said[0] - .2 && now[1]) { const p = P([.7, 1.43, -1.45]); const c = /14|10 $|^total 5$|total 10/.test(now[1]) ? '#a8ffb8' : '#ffffff'; const red = (now[0] === T.down || now[0] === T.worse || now[0] === T.gone); k.tag(now[1], [p[0], p[1]], red ? '#ffb0a0' : c, { z: now[1].length > 13 ? 50 : 58, plain: true, k: cl((t - now[0]) / .25) }); }
  },
});

export default F;
