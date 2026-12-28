// Clay, batch b3, third set: two plates of biscuits, books on a shelf, three shopping bags. Plasticine shapes with thumb dents, moving twelve times a second. Runs on core/lesson.mjs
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
const dimmer = (o, k = .5) => { const L = []; o.traverse(m => { if (m.isMesh) { const a = m.material; L.push([m, a, { ...a, r: a.r * k, g: a.g * k, b: a.b * (k + .06), em: a.em * k }]); } }); let was = true; return on => { if (on === was) return; was = on; L.forEach(([m, a, b]) => m.material = on ? a : b); }; };
// the last entry of [[time, value], ...] that has started
const last = (L, t, d = null) => { let v = d; for (const [a, b] of L) if (t >= a) v = b; return v; };

// ------------------------------------------------------------------ 237 · two plates of biscuits. Grandpa's tea table: two stacks, 8 and 13, and a slate on the wall that fills with the bad pairs
const BT = .105, PX = [-1.3, 1.3];
const bisc = i => { const o = new THREE.Group(); put(o, cyl(.4, .42, .098, i % 2 ? '#e3a047' : '#efb45a', .006, i % 5 + 1), 0, 0, 0); for (let j = 0; j < 3; j++) put(o, ball(.036, '#5a2e1c', .02, j + 1), .27 * cos(j * 2.1 + i * 1.3), .06, .3 * abs(sin(j * 2.1 + i * 1.3)) + .1, 1.2, .6, 1); return o; };
const grandpa = () => { const o = person({ skin: '#eeb596', top: '#7a5a9a', hair: '#e8e4ee', style: 0, sd: 9 }); for (const q of [-1, 1]) { put(o, ball(.11, '#f2f0f4', .05, 3), q * .1, 1.31, .31, 1.35, .5, .6).rotation.z = q * -.3; put(o, mesh('specs237', () => new THREE.TorusGeometry(.1, .014, 8, 24), '#3a2c48'), q * .125, 1.49, .34); } put(o, rb(.07, .018, .02, .006, '#3a2c48', 0, 1), 0, 1.5, .35); return o; };
F.QQ237 = lesson({
  skin: skinOf('56,34,20'), n: 15, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], step: 12, mood: 'pastel', look: look([.86, .66, .3], [.95, .8, .48]), music: 'lofi*.6', cy: [850, 960, 680], y0: 1045, rowZ: 48, rowH: 64,
  facts: [['2@8', 'plates', '8 and 13', 'g'], ['3@one', 'take', 'any from 1', 'b'], ['3@Or', 'or', 'same from both', 'b'], ['3@last', 'last biscuit', 'wins', 'n']],
  work: [['7@bad', 'leave your friend a bad pair'], ['11@13', '{g|8 and 13} is a bad pair']], answer: ['13@no', 'No. Let them go first'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, 14, .4, .1, '#d9a63c', .03, 2), 0, 3, -2.6); for (let i = -6; i <= 6; i++) put(s, rb(.3, 14, .08, .03, '#e4b650', .006, 2), i * .85, 3, -2.38);
    put(s, rb(6.4, .26, 2.6, .1, '#8a4a2c', .016, 7), 0, -.19, .1); put(s, rb(5.9, .04, 2.3, .02, '#c8485a', .004, 3), 0, -.045, .1); put(s, rb(16, .3, 12, .1, '#6a3a2a', .02, 3), 0, -2.2, 0);
    const PC = ['#3f7fd8', '#2f9a68'];
    const plates = PX.map((x, i) => { const g = new THREE.Group(); put(g, cyl(.72, .6, .09, PC[i], .006, i + 1), 0, 0, 0); put(g, cyl(.58, .58, .02, '#fff6ea', .003, 2), 0, .08, 0); g.position.set(x, -.02, .45); s.add(g); return g; });
    const piles = [8, 13].map((n, p) => N(13, i => { const o = bisc(i + p * 7); s.add(o); return o; }));
    const gp = grandpa(); gp.scale.setScalar(.72); gp.position.set(0, -.42, -.55); gp.arm(-1, -.28, .72, .45); gp.arm(1, .28, .72, .45); s.add(gp);
    const slate = new THREE.Group(); put(slate, rb(4.9, 1.86, .12, .08, '#a8693c', .012, 4), 0, 0, 0); put(slate, rb(4.7, 1.68, .1, .05, '#2f4a46', .006, 5), 0, 0, .04); s.add(slate);
    const me = grandpa(); me.arm(-1, -.3, .6, .42); me.arm(1, .42, .98, .5); const bite = bisc(2); bite.scale.setScalar(.55); bite.position.set(.38, 1.05, .64); bite.rotation.x = 1.3; me.add(bite); 
    s.add(me); const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 610, h: 300, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'OPTIVER', 'Two plates of biscuits #237', 0, 3.9, .5, 2.3, '#c8442c');
    const T = s.T = { l8: w(2, '8'), l13: w(2, '13'), one: w(3, 'many'), both: w(3, 'same'), win: w(3, 'last'), go: w(3, 'going'), never: w(3, 'never'), back: w(6, 'Work'), l12: w(6, 'leave'), stuck: w(6, 'stuck'), what: w(6, 'Whatever'), rest: w(6, 'take'), bad: w(7, 'bad'), next: w(7, 'next'), s35: w(8, '3'), from: w(8, 'Whatever'), put_: w(8, 'put'), or: w(8, 'or'), away: w(8, 'away'), pat: w(9, 'pattern'), gaps: w(9, 'gaps'), p: [w(9, '1#2'), w(9, '3'), w(9, '4'), w(9, '6')], q: [w(9, '2'), w(9, '5'), w(9, '7'), w(9, '10')], small: w(10, 'smallest'), used: w(10, 'used'), n8: w(11, '8'), g5: w(11, '5'), so: w(11, '8#2'), n13: w(11, '13'), ex: w(12, 'exactly'), do_: w(12, 'whatever'), can: w(12, 'put'), ans: w(13, 'no'), ask_: w(13, 'Ask') };
    const span = T.rest - T.what;
    // [when, left, right, who took them: y = you, f = your friend]
    const K = s.K = [[0, 0, 0], [T.l8, 8, 0], [T.l13, 8, 13], [T.one, 8, 10, 'y'], [T.both, 6, 8, 'y'], [T.go - .15, 8, 13],
      [T.l12 + .5, 1, 2, 'y'], [T.what, 0, 2, 'f'], [T.what + .7, 0, 0, 'y'], [T.rest + .15, 1, 2], [T.rest + .65, 1, 1, 'f'], [T.rest + 1.25, 0, 0, 'y'], [s.u[6].s, 1, 2],
      [T.s35, 3, 5], [T.from + .2, 1, 5, 'y'], [T.put_ + .25, 1, 2, 'f'], [T.or - .45, 3, 5], [T.or + .15, 0, 5, 'y'], [T.away - .1, 0, 0, 'f'],
      [T.pat, 1, 2], [T.p[0], 1, 2], [T.p[1], 3, 5], [T.p[2], 4, 7], [T.p[3], 6, 10], [T.so, 8, 13], [T.do_ + .1, 8, 11, 'y'], [T.can + .25, 4, 7, 'f'], [T.ans, 8, 13]];
    s.pile = (p, t) => last(K.map(k => [k[0], k[p + 1]]), t, 0);
    s.turn = t => last([[0, ''], [T.go, 'you go first'], [s.u[3].s, ''], [T.l12, 'you leave 1 and 2'], [T.stuck, "friend's go"], [T.what + .7, 'your go'], [T.rest + .15, "friend's go"], [T.rest + 1.25, 'your go'], [s.u[6].s, ''], [T.from, 'your go'], [T.put_, "friend's go"], [T.or - .45, 'your go'], [T.away - .3, "friend's go"], [s.u[8].s, ''], [T.do_, 'your go'], [T.can, "friend's go"], [s.u[12].s, ''], [T.ask_, 'friend goes first']], t, '');
    const slot = (p, i) => [PX[p], .07 + i * BT, .45];
    const flips = [0, 1].map(p => N(13, i => { const L = []; let on = false; for (const k of K) { const v = i < k[p + 1]; if (v !== on) { L.push([k[0] + (v ? i * .025 : 0), v, k[3]]); on = v; } } return L; }));
    const dp = plates.map(o => dimmer(o, .7)), db = piles.map(L => L.map(o => dimmer(o, .72))), dg = dimmer(gp, .6);
    s.sfx.push({ n: 'pop', t: T.l8, g: .5 }, { n: 'pop', t: T.l13, g: .5 }, ...K.slice(3).filter(k => k[3]).map(k => ({ n: 'swoop', t: k[0], g: .3 })), { n: 'wrong', t: T.stuck, g: .2 }, ...[...T.q, T.n13].map(t => ({ n: 'click', t, g: .5 })), { n: 'ding', t: T.n8, g: .3 }, { n: 'wrong', t: T.ans, g: .3 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .75, 0], az: 0, el: 15, h: 7.6, fov: 24 }, 1.6], [{ t: s.u[5].s - .9 }, { at: [0, 1.46, 0], az: 0, el: 9, h: 9.2, fov: 24 }, .9]]);
    return t => { sg.tick(t);
      const down = eio((t - s.u[5].s + .7) / .7); slate.visible = t > s.u[5].s - .7; const gone = eio((t - s.u[13].s + .5) / .5); slate.visible &&= gone < 1; slate.scale.setScalar(1 - gone * .999); slate.position.set(0, 2.33 + 4 * (1 - down), -1.25);
      const both = !(t > T.never && t < s.u[3].s);
      piles.forEach((L, p) => L.forEach((o, i) => { const F_ = flips[p][i]; let e = null; for (const q of F_) if (t >= q[0]) e = q; if (!e) { o.visible = false; return; } const [t0, on, who] = e, a = slot(p, i), k = cl((t - t0) / .45);
        if (on) { o.visible = true; o.position.set(a[0], a[1] + 1.1 * (1 - eio(k)) * (t0 < T.l13 + 1 ? 1 : .45), a[2]); o.scale.setScalar(t0 < T.l13 + 1 ? 1 : lerp(.2, 1, eio(k))); }
        else { const to = who === 'f' ? [0, .48, -.2] : [a[0] * 1.5, -.2, 2.4]; o.visible = k < 1; const q = eio(k); o.position.set(lerp(a[0], to[0], q), lerp(a[1], to[1], q) + .7 * sin(PI * q), lerp(a[2], to[2], q)); o.scale.setScalar(1 - .6 * cl((k - .6) / .4)); }
        db[p][i](both); }));
      dp.forEach(d => d(both)); dg(!(t > s.u[5].s && t < s.u[13].s) || s.turn(t) === "friend's go");
      const here = come(t); gp.visible = !here; gp.talk(0); gp.rotation.z = .025 * sin(t * 1.5); if (t > T.never && t < s.u[3].s) gp.position.y = -.42 + .14 * sin(PI * cl((t - T.never) / .6)); else gp.position.y = -.42;
      if (here) { me.talk(mouth(s, 'g', t)); me.rotateZ(.035 * sin(t * 3)); bite.position.y = 1.05 + .05 * abs(sin(t * 4)); } };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T;
    // how many are on each plate, under it
    PX.forEach((x, p) => { if (t < [T.l8, T.l13][p] + .2) return; const n = s.pile(p, t), c = p ? '#1f7a4c' : '#24519c', q = P([x, .2 + Math.max(n, 0) * BT, .45]); k.disc(String(n), q[0], q[1] - 46, t > T.ex && t < T.do_ ? 58 : 48, c, { tc: '#ffffff', a: t > T.never && t < s.u[3].s ? .35 : 1 }); });
    if (t > T.one && t < T.both) k.tag('from one plate', [PX[1], 2.1, .45], 'b', { z: 50, k: cl((t - T.one) / .25) });
    if (t > T.both && t < T.win) k.tag('2 from each', [0, 1.9, .45], 'b', { z: 54, k: cl((t - T.both) / .25) });
    if (t > T.win && t < T.go) k.tag('last one wins', [0, 1.75, .45], 'g', { z: 54, k: cl((t - T.win) / .25) });
    if (t > T.never && t < s.u[3].s) k.tag('never slips up', [0, 1.62, -.5], 'r', { z: 54, k: cl((t - T.never) / .25) });
    if (t > s.u[2].s + 1 && t < s.u[3].s && t > T.go - .2) k.tag('your friend', [0, -.34, 1.2], 's', { z: 46 });
    const tn = s.turn(t); if (tn) { const h = P([0, .98, -.55]); k.tag(tn, [h[0], h[1] - 34], tn.startsWith('friend') ? 'r' : 'n', { z: tn.length > 14 ? 38 : 46 }); }
    if (t < s.u[5].s - .1) return;
    // the slate: the numbers along the top, the bad pairs as cards under them
    const Z = -1.15, put2 = (x, y) => P([x, y, Z]);
    const used = n => [[1, T.p[0]], [2, T.q[0]], [3, T.p[1]], [4, T.p[2]], [5, T.q[1]], [6, T.p[3]], [7, T.q[2]], [10, T.q[3]], [8, T.so], [13, T.n13]].some(([v, a]) => v === n && t >= a);
    if (t > T.pat) for (let n = 1; n <= 10; n++) { const p = put2((n - 5.5) * .43, 2.96), u = used(n), nx = n === 8 && t > T.used && t < s.u[11].s; k.disc(String(n), p[0], p[1], nx ? 46 : 36, nx ? 'g' : u ? '#7d8f8a' : '#fff6e6', { k: cl((t - T.pat - n * .03) / .2), tc: nx || u ? '#ffffff' : '#2f4a46' }); }
    if (t > T.small && t < T.n8) { const p = put2(.72, 1.62); k.tag(t > T.used ? '8: not used yet' : 'used = grey', p, 'g', { z: 44, k: cl((t - T.small) / .25) }); }
    const ROW = [[1, 2, T.l12, -1.45, 2.47], [3, 5, T.s35, 0, 2.47], [4, 7, T.p[2], 1.45, 2.47], [6, 10, T.p[3], -.64, 1.86], [8, 13, T.n8, .64, 1.86]];
    const lit = last([[0, -1], [T.l12, 0], [T.next, 1], [T.pat, -1], [T.p[0], 0], [T.p[1], 1], [T.p[2], 2], [T.p[3], 3], [s.u[9].s, -1], [T.n8, 4], [T.can + .25, 2], [s.u[12].s, 4]], t, -1);
    ROW.forEach(([a, b, t0, x, y], i) => { const q = i === 1 ? cl((t - T.next) / .25) : cl((t - t0) / .25); if (q <= 0) return; const on = lit === i || lit < 0, al = on ? 1 : .42, z = lit === i ? 43 : 39; const A = put2(x - .22, y), B = put2(x + .22, y);
      const known = i === 1 ? t >= T.s35 : true, bk = i === 4 ? t >= T.n13 : i >= 2 ? t >= T.q[i] : true;
      k.disc(known ? String(a) : '?', A[0], A[1], z, '#24519c', { k: q, a: al, tc: '#ffffff' }); k.disc(known && bk ? String(b) : '?', B[0], B[1], z, '#1f7a4c', { k: q, a: al, tc: '#ffffff' });
      if (t >= T.gaps && (i < 4 || t >= T.g5) && known) { const G_ = put2(x, y - .31); k.tag(`gap ${i + 1}`, G_, 'g', { z: 34, a: al, k: cl((t - (i === 4 ? T.g5 : T.gaps + i * .1)) / .25) }); } });
    if (t > T.bad && t < T.next) { const p = put2(-.45, 2.47); k.tag('bad to be left with', p, 'r', { z: 44, al: 'left', k: cl((t - T.bad) / .25) }); }
    if (t > T.ex && t < T.do_) k.tag("that's your plates", [0, 1.28, -.5], 'g', { z: 38, k: cl((t - T.ex) / .25) });
  },
});

// ------------------------------------------------------------------ 269 · books on the shelf. The kitchen: seven cookbooks in a row on the counter, and a bookcase that hangs down from its top board, so a shorter total shows
const BW_ = .6, BH = .36, TH = .1, TOP = 4.0;
const BOOK = [[1, 1], [2, 3], [2, 3], [1, 1], [1, 1], [1, 1], [1, 2]], BKC = ['#e8554a', '#f2b12c', '#3f9a68', '#5a7fd8', '#c85aa0', '#f0803a', '#3aa6b8'];
const book = i => { const [bw, bh] = BOOK[i], W_ = bw * BW_ - .045, H = bh * BH - .025, o = new THREE.Group(); put(o, rb(W_, H, .46, .045, BKC[i], .006, i + 1), 0, H / 2, 0); put(o, rb(W_ - .08, .065, .05, .02, '#fff1d8', .002, 1), 0, H - .09, .225); put(o, rb(W_ - .08, .045, .05, .015, '#fff1d8', .002, 1), 0, .08, .225); put(o, ball(Math.min(.1, W_ * .2, H * .2), ['#8ad06a', '#d8434a', '#ffd23f', '#f08a2c', '#8ad06a', '#d8434a', '#ffd23f'][i], .02, i + 1), 0, H / 2, .24, 1, 1, .4); return o; };
const ROWX = (() => { let x = 0; const L = BOOK.map(([w]) => { const c = x + w / 2; x += w + .12; return c; }); return L.map(c => (c - (x - .12) / 2) * BW_); })();
F.QQ269 = lesson({
  skin: skinOf('36,40,86'), n: 16, ask: 4, feats: ['Quant puzzles', 'Timed OA prep', 'Interview questions'], step: 12, mood: 'pastel', look: look([.42, .52, .8], [.68, .76, .94]), music: 'folk*.6', cy: [850, 940, 665], y0: 1045, factY: 1476, rowZ: 48, rowH: 64,
  facts: [['2@7', 'books', '7, in order', 'g'], ['2@4', 'shelf', '4 wide', 'b'], ['3@tallest', 'shelf height', 'tallest book', 'r']],
  work: [['8@8', 'filled up: 3 + 3 + 2 = {r|8}'], ['11@share', 'tall ones share: 1 + 3 + 2']], answer: ['14@6', 'lowest total height: 6'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, 14, .4, .1, '#6f86c4', .03, 2), 0, 3, -2.2); for (let x = -5; x <= 5; x++) for (let y = 0; y < 10; y++) put(s, rb(.74, .74, .08, .08, (x + y) % 2 ? '#7990cc' : '#829ad4', .006, 2 + (x + y + 10) % 3), x * .8, y * .8 - .2, -2.0);
    put(s, rb(6.6, .22, 1.5, .09, '#c9854a', .014, 7), 0, -.11, .25); put(s, rb(6.4, 2.4, 1.1, .08, '#e8d0a8', .014, 8), 0, -1.45, .15); for (const x of [-2.1, -.7, .7, 2.1]) { put(s, rb(1.25, 1.9, .08, .05, '#f2dfb8', .008, 3), x, -1.4, .72); put(s, ball(.07, '#8a5a34', .01, 1), x + .42, -.8, .8); }
    const books = BOOK.map((b, i) => { const o = book(i); s.add(o); return o; });
    const WOOD = '#a8643a', planks = N(4, i => put(s, rb(4 * BW_ + .26, TH, .62, .035, WOOD, .006, i + 2), 0, TOP, -.35)); const posts = [-1, 1].map(q => put(s, rb(.1, 1, .6, .035, WOOD, .004, 3), q * (2 * BW_ + .08), TOP, -.36)); const backs = put(s, rb(4 * BW_ + .14, 1, .08, .02, '#5a3424', .003, 4), 0, TOP, -.66);
    const me = person({ skin: '#a8683f', top: '#e86a4a', hair: '#1c1210', style: 1, sd: 4 }); me.arm(-1, -.4, .72, .45); me.arm(1, .5, .84, .3); const mw = new THREE.Group(); put(mw, rb(.92, .6, .5, .08, '#e8ecf4', .006, 3), 0, 0, 0); put(mw, rb(.56, .42, .06, .04, '#2a3048', .003, 2), -.12, 0, .25); put(mw, rb(.3, .14, .05, .03, '#f2b12c', .003, 2), -.12, -.06, .28); for (let i = 0; i < 3; i++) put(mw, ball(.035, i ? '#5a6478' : '#d8434a', 0, 1), .31, .14 - i * .13, .26); mw.position.set(.66, .5, .34); mw.scale.setScalar(.82); me.add(mw); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 470, y: 620, h: 290, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'BAIN COMPANY', 'Books on the shelf #269', 0, 4.4, .5, 2.7, '#c8442c');
    const T = s.T = { seven: w(2, '7'), ord: w(2, 'order'), four: w(2, '4'), has: w(3, 'shelf'), tall: w(3, 'tallest'), back: s.u[4].s - .1, obv: w(6, 'obvious'), fill: w(6, 'fill'), a: w(7, 'this'), b: w(7, 'big'), h3: w(7, '3'), next: w(7, 'next'), c: w(7, 'other'), d: w(7, 'little'), h3b: w(7, '3#2'), lastS: w(8, 'last'), h2: w(8, '2'), tot: w(8, '8'), look_: w(9, 'look'), two: w(9, '2'), diff: w(9, 'different'), twice: w(9, 'twice'), tog: w(10, 'together'), lv: w(10, 'first'), h1: w(10, '1'), share: w(11, '2'), sh3: w(11, '3'), full: w(11, 'fill'), rest: w(12, 'little'), lastB: w(12, 'last'), r2: w(12, '2'), s1: w(13, '1'), s3: w(13, '3'), s2: w(13, '2'), ans: w(14, '6'), empty: w(14, 'empty') };
    // where each book is: [time it sets off, shelf (0 is the top one, -1 the row), units from the shelf's left end]
    const PLAN = [[[T.has - .2, 0, 0], [T.back, -1], [T.a, 0, 0], [T.look_ + .2, 0, 0]],
      [[T.tall - .35, 0, 1], [T.back, -1], [T.b, 0, 1], [T.tog - .2, -1], [T.share - .1, 1, 0]],
      [[T.c, 1, 0], [T.tog - .2, -1], [T.share + .15, 1, 2]],
      [[T.d, 1, 2], [T.tog - .2, -1], [T.rest, 2, 0]], [[T.d + .2, 1, 3], [T.tog - .1, -1], [T.rest + .15, 2, 1]],
      [[T.lastS, 2, 0], [T.tog - .2, -1], [T.rest + .3, 2, 2]], [[T.lastS + .2, 2, 1], [T.tog - .1, -1], [T.rest + .45, 2, 3]]];
    // shelf heights in book units, and how many shelves there are
    const HS = [[0, 2], [T.has + .25, 1], [T.tall + .1, 3], [T.back + .1, 2], [T.a + .3, 1], [T.b + .35, 3], [T.look_ + 9, 3], [T.tog, 1]];
    const H1 = [[0, 0], [T.next, 3], [T.tog - .2, 0], [T.share - .35, 3]], H2 = [[0, 0], [T.lastS - .25, 2], [T.tog - .2, 0], [T.rest - .3, 2]];
    const smooth = (L, t) => { let v = L[0][1]; for (const [a, b] of L.slice(1)) v = lerp(v, b, eio((t - a) / .35)); return v; };
    const heights = s.heights = t => [smooth(HS, t), smooth(H1, t), smooth(H2, t)];
    const floors = s.floors = t => { const h = heights(t); let y = TOP; return h.map(v => { if (v > .02) y -= v * BH + TH * cl(v); return y; }); };
    const spot = (i, shelf, u, t) => { if (shelf < 0) return [ROWX[i], 0, .55]; return [(-2 + u + BOOK[i][0] / 2) * BW_, floors(t)[shelf] + TH / 2, -.33]; };
    s.book = (i, t) => { let A = null, cur = [0, -1, 0], prev = [0, -1, 0]; for (const q of PLAN[i]) if (t >= q[0]) { prev = cur; cur = q; } const a = spot(i, prev[1], prev[2], t), b = spot(i, cur[1], cur[2], t), k = cl((t - cur[0]) / .55), e = eio(k), moved = Math.hypot(a[0] - b[0], a[1] - b[1]) > .05; const v = a.map((x, j) => lerp(x, b[j], e)); if (moved) v[2] += .5 * sin(PI * k); return v; };
    const dims = books.map(o => dimmer(o, .55));
    // which books are being talked about
    const F_ = [[0, null], [T.look_, null], [T.two, [1, 2]], [s.u[9].s, null], [T.lv, [0]], [s.u[10].s, [1, 2]], [s.u[11].s, [3, 4, 5, 6]], [s.u[12].s, null]];
    s.focus = t => last(F_, t, null);
    s.sfx.push(...[T.has, T.tall, T.a, T.b, T.c, T.d, T.lastS, T.share, T.rest].map(t => ({ n: 'thud', t: t + .4, g: .25 })), { n: 'wrong', t: T.h3 + .45, g: .25 }, { n: 'wrong', t: T.twice, g: .25 }, { n: 'swoop', t: T.tog - .2, g: .35 }, { n: 'coin', t: T.ans, g: .4 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, 2.0, 0], az: 0, el: 7, h: 11, fov: 22 }, 1.6], [{ t: T.s1 - .5 }, { at: [0, 2.76, 0], az: 0, el: 7, h: 8.4, fov: 22 }, 1.0]]);
    return t => { sg.tick(t); const f = s.focus(t), h = heights(t), fl = floors(t);
      planks[0].position.y = TOP; fl.forEach((y, i) => { planks[i + 1].visible = h[i] > .05 && t > s.u[1].s - .5; planks[i + 1].position.y = y; }); planks[0].visible = t > s.u[1].s - .5;
      const bot = fl[2], H = TOP - bot; [...posts, backs].forEach(o => { o.visible = planks[0].visible; o.position.y = bot + H / 2; o.scale.y = H + TH; });
      const here = come(t);
      books.forEach((o, i) => { const v = s.book(i, t); let y = v[1]; const k = (t - T.seven - i * .09) / .35; if (k > 0 && k < 1) y += .2 * sin(PI * k); if (i === 2 && t > T.h3 + .15 && t < T.next) { const q = sin(PI * cl((t - T.h3 - .15) / 1.0)), a = v, b = [(-2 + 3 + 1) * BW_, fl[0] + TH / 2, -.33]; o.position.set(lerp(a[0], b[0], q), lerp(y, b[1], q), lerp(a[2], b[2], q) + .3 * q); } else o.position.set(v[0], y, v[2]); dims[i](!f || f.includes(i)); });
      if (here) me.talk(mouth(s, 'r', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, h = s.heights(t), fl = s.floors(t), mid = i => (fl[i] + (i ? fl[i - 1] : TOP)) / 2;
    // each book's height above it and width below, while they stand in the row and nothing is decided yet
    if (t < s.u[5].s - .9) BOOK.forEach(([bw, bh], i) => { const q = cl((t - T.seven - i * .09) / .25); if (q <= 0 || s.book(i, t)[1] > .05) return; const p = P([ROWX[i], bh * BH, .55]), d = P([ROWX[i], -.22, 1.0]); k.disc(String(bh), p[0], p[1] - 40, 32, '#c8741c', { k: q, tc: '#ffffff' }); k.disc(String(bw), d[0], d[1] + 8, 30, '#3f6fc8', { k: q, tc: '#ffffff' }); });
    if (t > T.seven + .8 && t < s.u[5].s - .9) { const a = P([-.95, 1.95, .55]), b = P([.95, 1.95, .55]), q = cl((t - T.seven - .8) / .25); if (t < T.ord || t > T.has + 1.5) { k.tag('gold = tall', a, 'g', { z: 40, k: q }); k.tag('blue = wide', b, 'b', { z: 40, k: q }); } }
    if (t > T.ord && t < T.has - .3) { const a = P([-2.4, 1.75, .55]), b = P([.5, 1.75, .55]); k.arrow(a[0], a[1], b[0], b[1], 'g', 12, { k: cl((t - T.ord) / .4), h: 34 }); k.tag('keep this order', [(a[0] + b[0]) / 2, a[1] - 48], 'g', { z: 46 }); }
    if (t > T.fill && t < T.a - .1) { const p = P([0, 2.1, .2]); k.tag('fill each shelf first', p, 'w', { z: 48, k: cl((t - T.fill) / .25) }); }
    // the shelf is 4 wide
    if ((t > T.four && t < T.has - .2) || (t > T.back + .4 && t < s.u[5].s - .9)) k.dim([-2 * BW_, fl[0] - .22, -.05], [2 * BW_, fl[0] - .22, -.05], 'shelf: 4 wide', 'b', { k: cl((t - (t > T.back ? T.back + .4 : T.four)) / .4), w: 9, z: 46, dy: 46 });
    const side = (i, str, c, q, z = 40) => { const p = P([2 * BW_ + .5, mid(i), -.3]); k.disc(str, p[0], p[1], z, c, { k: q, tc: '#ffffff' }); };
    if (t > T.tall + .3 && t < T.back) { side(0, '3', '#c8442c', cl((t - T.tall - .3) / .25)); const p = P([2 * BW_ + .5, mid(0), -.3]); k.tag('tall', [p[0] + 90, p[1]], 'r', { z: 40 }); }
    // the height of each shelf, down the right side
    const H_ = [[T.h3, T.tog, '3'], [T.h3b, T.tog, '3'], [T.h2, T.tog, '2']], N_ = [[T.h1, '1'], [T.sh3, '3'], [T.r2, '2']];
    [0, 1, 2].forEach(i => { if (h[i] < .5) return; const [a, b, v] = H_[i]; if (t > a && t < b) side(i, v, i < 2 && t > T.twice ? '#c8442c' : '#54291d', cl((t - a) / .25), i < 2 && t > T.twice && t < s.u[9].s ? 48 : 40); if (t > N_[i][0]) side(i, N_[i][1], '#1f8a50', cl((t - N_[i][0]) / .25), t > [T.s1, T.s3, T.s2][i] && t < [T.s1, T.s3, T.s2][i] + .6 ? 50 : 40); });
    const left = (i, str, c, q, z = 40) => { const p = P([-2 * BW_ - .2, mid(i), -.3]); k.tag(str, [p[0] - 6, p[1]], c, { z, al: 'right', k: q }); };
    // the big book doesn't fit on the first shelf
    if (t > T.h3 + .45 && t < T.next) left(0, "won't fit", 'r', cl((t - T.h3 - .45) / .25));
    if (t > T.next && t < T.c) left(1, '2nd shelf', 'w', 1);
    if (t > T.a && t < T.h3 + .4) left(0, '1st shelf', 'w', cl((t - T.a) / .25));
    if (t > T.lastS && t < T.tot) left(2, 'last shelf', 'w', cl((t - T.lastS) / .25));
    if (t > T.tot && t < T.diff - .1) left(1, 'total 8', 'r', cl((t - T.tot) / .25), 54);
    if (t > T.diff && t < s.u[9].s) { if (t > T.twice) left(0, 'paid', 'r', 1, 44), left(1, 'twice', 'r', 1, 44); }
    if (t > T.lv && t < s.u[10].s) left(0, 'on its own', 'n', cl((t - T.lv) / .25));
    if (t > T.full && t < s.u[11].s) left(1, '2 + 2 = 4: full', 'n', cl((t - T.full) / .25), 36);
    if (t > T.lastB && t < s.u[12].s) left(2, '4 little ones', 'n', cl((t - T.lastB) / .25), 36);
    if (t > T.ans) left(1, 'total 6', 'n', cl((t - T.ans) / .25), 54);
    if (t > T.empty && h[0] > .5) { const p = P([BW_ * .5, mid(0), -.1]); k.tag('3 empty', p, 's', { z: 36, k: cl((t - T.empty) / .25) }); }
  },
});

// ------------------------------------------------------------------ 465 · three shopping bags. The till: seven things in a row on the belt, a divider bar dropped into gaps, a price for every gap, three paper bags behind
const WT = [1, 4, 2, 5, 2, 3, 1], COST = [5, 6, 7, 7, 5, 4], IX = i => (i - 3) * .77, GX = g => (g - 3.5) * .77;
const thing = i => { const o = new THREE.Group();
  if (i === 0) { put(o, ball(.25, '#dc3c3c', .012, 2), 0, .24, 0, 1, .95, 1); put(o, cyl(.022, .022, .14, '#6a4020', .001, 1), 0, .46, 0); put(o, ball(.07, '#4aa84a', .02, 3), .09, .53, 0, 1.4, .45, .8); }
  if (i === 1) { put(o, rb(.56, .66, .4, .14, '#b98a52', .03, 3), 0, .33, 0); for (const [x, y] of [[-.13, .7], [.13, .68], [0, .76]]) put(o, ball(.14, '#d9a860', .04, 2), x, y, 0, 1.1, .85, 1); put(o, rb(.34, .2, .03, .02, '#f4e2b8', .002, 1), 0, .32, .21); }
  if (i === 2) { put(o, rb(.6, .34, .38, .14, '#d8943e', .014, 5), 0, .19, 0); put(o, rb(.6, .2, .38, .1, '#e9ac55', .014, 2), 0, .35, 0); for (let j = -1; j <= 1; j++) put(o, rb(.05, .04, .3, .015, '#f8d898', .002, 1), j * .17, .46, 0).rotation.y = .5; }
  if (i === 3) { put(o, ball(.34, '#2f8a4a', .008, 4), 0, .34, 0, 1, 1, 1); for (let j = -2; j <= 2; j++) { const a = j * .5; put(o, mesh(`stripe${j}`, () => new THREE.TorusGeometry(.337, .022, 6, 40), '#1c5a30'), 0, .34, 0).rotation.y = PI / 2 + a; } }
  if (i === 4) { const g = mesh('wedge465', () => { const sh = new THREE.Shape(); sh.moveTo(-.31, 0); sh.lineTo(.31, 0); sh.lineTo(.31, .46); sh.lineTo(-.31, .16); return dent(new THREE.ExtrudeGeometry(sh, { depth: .34, bevelEnabled: true, bevelThickness: .03, bevelSize: .025, bevelSegments: 3 }).translate(0, 0, -.17), .004, 9, 2); }, '#ffcc3a'); o.add(g); for (const [x, y, r] of [[-.12, .09, .055], [.14, .22, .075], [.17, .08, .04]]) put(o, ball(r, '#d99a1c', .01, 1), x, y, .2, 1, 1, .35); }
  if (i === 5) { put(o, rb(.46, .76, .24, .04, '#d8486a', .008, 6), 0, .38, 0); put(o, ball(.14, '#ffd23f', .015, 1), 0, .42, .13, 1, 1, .25); put(o, rb(.34, .1, .03, .02, '#fff1d8', .002, 1), 0, .65, .125); for (const [x, y] of [[-.05, .45], [.05, .4], [0, .37]]) put(o, ball(.03, '#c8741c', 0, 1), x, y, .17); }
  if (i === 6) { put(o, ball(.21, '#ffe13a', .012, 3), 0, .19, 0, 1.35, .95, 1); for (const q of [-1, 1]) put(o, ball(.05, '#f2c81c', .01, 1), q * .29, .19, 0); }
  return o; };
F.QQ465 = lesson({
  skin: skinOf('80,30,40'), n: 15, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Timed OA prep'], step: 12, mood: 'pastel', look: look([.95, .55, .48], [.98, .74, .62]), music: 'quirky*.6', cy: [850, 940, 665], y0: 1045, factY: 1476, rowZ: 46, rowH: 60,
  facts: [['2@3', 'bags', '3, in order', 'g'], ['3@strain', 'strain', 'first + last', 'b'], ['3@twice', '1 thing', 'counts twice', 'r']],
  work: [['7@2', 'the 2 ends count: {g|1 + 1}'], ['9@cut', 'a cut costs its 2 neighbours'], ['11@cheapest', '2 cheapest cuts: {n|4 + 5 = 9}'], ['12@11', '9 + 1 + 1 = {g|11}']], answer: ['13@11', 'lowest total strain: 11'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    put(s, rb(16, 14, .4, .1, '#e8786a', .03, 2), 0, 3, -3.4); for (let i = -6; i <= 6; i++) put(s, rb(.34, 14, .08, .03, '#ee8a7a', .006, 2), i * .9, 3, -3.18);
    put(s, rb(7.0, .3, 1.25, .1, '#c8ccd8', .01, 7), 0, -.2, .3); put(s, rb(6.8, .06, 1.0, .02, '#3a3e50', .003, 3), 0, -.03, .3); put(s, rb(7.0, 1.6, 1.0, .08, '#4a80b8', .014, 8), 0, -1.14, .2); put(s, rb(16, .3, 12, .1, '#8a5a54', .02, 3), 0, -2.1, 0);
    const lines = N(12, i => put(s, rb(.03, .012, .96, .005, '#565a70', 0, 1), 0, .005, .3));
    const items = N(7, i => { const o = thing(i); o.scale.setScalar(1.14); s.add(o); return o; });
    const bar = () => { const o = new THREE.Group(); put(o, rb(.1, .8, .9, .035, '#ffe13a!', .003, 2), 0, .4, 0); put(o, rb(.12, .1, .92, .03, '#2a2f45', .001, 1), 0, .82, 0); s.add(o); return o; };
    const bars = [bar(), bar()];
    const paper = x => { const o = new THREE.Group(); put(o, rb(.95, 1.05, .5, .06, '#c99a62', .022, 3), 0, .52, 0); put(o, rb(.99, .12, .54, .04, '#b3834c', .012, 2), 0, 1.05, 0); for (const q of [-1, 1]) put(o, mesh('handle465', () => new THREE.TorusGeometry(.17, .03, 8, 24, PI), '#8a5a30'), 0, 1.09, q * .2); o.position.set(x, -.02, -1.3); s.add(o); return o; };
    const bags = [-2.22, 0, 2.22].map(paper);
    const me = person({ skin: '#c98a5e', top: '#3f9a68', hair: '#2a1a16', style: 3, sd: 3 }); me.arm(-1, -.34, .5, .42); me.arm(1, .5, .9, .36); const door = new THREE.Group(); put(door, rb(1.5, 2.5, .14, .06, '#fff1d8', .008, 3), 0, .95, 0); put(door, rb(1.24, 2.34, .1, .04, '#3a5a9a', .006, 4), 0, .9, .05); door.position.set(0, 0, -.42); me.add(door); const leaf = new THREE.Group(); put(leaf, rb(.42, 2.34, .1, .04, '#d8683a', .006, 5), 0, 0, 0); put(leaf, ball(.07, '#ffd23f', 0, 1), -.1, 0, .09); leaf.position.set(.66, .9, -.18); leaf.rotation.y = -.4; me.add(leaf); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 600, h: 270, roll: -.02, sfx: 'boing' });
    const sg = signIn(s, 'ROLAND BERGER', 'Three shopping bags #465', 0, 4.2, .5, 2.7, '#c8442c');
    const T = s.T = { shop: w(2, 'shopping'), order: w(2, 'order'), three: w(2, '3'), keep: w(2, 'without'), strain: w(3, 'strain'), first: w(3, 'first'), lastT: w(3, 'last'), every: w(6, 'every'), real: w(6, 'really'), v1: w(7, 'first'), v2: w(7, 'last'), two: w(7, '2'), one: w(7, '1'), one2: w(7, '1#2'), cut: w(8, 'cut'), before: w(8, 'before'), after: w(8, 'after'), both: w(8, 'both'), costs: w(9, 'costs'), side: w(9, 'either'), write: w(10, 'write'), c: [w(10, '5'), w(10, '6'), w(10, '7'), w(10, '7#2'), w(10, '5#2'), w(10, '4')], need: w(11, '2'), cheap: w(11, 'cheapest'), four: w(11, '4'), five: w(11, '5'), nine: w(11, '9'), add: w(12, 'add'), eleven: w(12, '11'), ans: w(13, '11') };
    // the two bars: [time, gap]. gap 0 = put away, off the right end of the belt
    const AWAY = [4.1, 4.5], BARS = [[[0, 0], [T.every, 2], [T.every + .7, 1], [T.every + 1.4, 3], [T.real - .1, 0], [T.cut, 3], [T.write - .3, 0], [T.need, -1], [T.four, 6]], [[0, 0], [T.every + .1, 4], [T.every + .8, 3], [T.every + 1.5, 5], [T.real, 0], [T.need + .1, -2], [T.five, 1]]];
    const barAt = (j, t) => { let A = [0, 0], B = [0, 0]; for (const q of BARS[j]) if (t >= q[0]) { A = B; B = q; } const at = g => g > 0 ? [GX(g), 0, .3] : g < 0 ? [(g === -1 ? 1 : -1) * 1.0, 1.55, .3] : [AWAY[j], 0, .3]; const a = at(A[1]), b = at(B[1]), k = cl((t - B[0]) / .45), e = eio(k); const v = a.map((x, i) => lerp(x, b[i], e)); if (a[0] !== b[0]) v[1] += .9 * sin(PI * k); return v; };
    const dims = items.map(o => dimmer(o, .5));
    const F_ = [[0, null], [T.first, [0, 2]], [s.u[3].s, null], [T.v1, [0]], [T.v2, [0, 6]], [s.u[7].s, [2, 3]], [s.u[9].s, null], [T.four, [5, 6]], [T.five, [0, 1, 5, 6]], [T.nine, [0, 1, 5, 6]], [T.add, [0, 6]], [s.u[12].s, null]];
    s.focus = t => last(F_, t, null);
    s.sfx.push(...N(7, i => ({ n: 'pop', t: T.shop + i * .12 + .2, g: .25 })), ...[T.every, T.every + .7, T.every + 1.4, T.cut, T.four, T.five].map(t => ({ n: 'click', t: t + .35, g: .55 })), ...T.c.map(t => ({ n: 'coin', t, g: .25 })), { n: 'slide', t: T.order, g: .3 });
    orbit(s, [sg.key, [{ t: 1.0 }, { at: [0, .8, 0], az: 0, el: 20, h: 10.3, fov: 22 }, 1.6], [{ t: s.u[5].s - .9 }, { at: [0, .34, 0], az: 0, el: 20, h: 10.3, fov: 22 }, .9]]);
    return t => { sg.tick(t); const f = s.focus(t);
      lines.forEach((o, i) => { o.position.x = -3.3 + ((i * .56 + .8 * Math.min(Math.max(0, t - T.shop), 1.3)) % 6.6); });
      items.forEach((o, i) => { const k = cl((t - T.shop - i * .12) / .7); o.visible = k > 0; let y = 0; if (t > T.first && t < s.u[3].s && (i === 0 || i === 2)) y = .12 * sin(PI * cl((t - (i ? T.lastT : T.first)) / .4)); o.position.set(lerp(4.4 + i * .2, IX(i), eio(k)), y, .3); dims[i](!f || f.includes(i)); });
      bars.forEach((o, j) => { const v = barAt(j, t); o.position.set(...v); o.visible = v[0] < 3.9; });
      bags.forEach((o, i) => { const k = back(cl((t - T.three - i * .15) / .35)); o.visible = t > T.three + i * .15 && !(t > s.u[5].s && t < T.nine); o.scale.setScalar(Math.max(.01, k)); });
      const here = come(t); if (here) me.talk(mouth(s, 'c', t)); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T, f = s.focus(t), lit = i => !f || f.includes(i);
    // what each thing counts for
    WT.forEach((v, i) => { const q = cl((t - T.shop - i * .12 - .65) / .25); if (q <= 0) return; const p = P([IX(i), 1.12, .3]); k.disc(String(v), p[0], p[1], lit(i) && f ? 44 : 36, '#24356e', { k: q, a: lit(i) ? 1 : .4, tc: '#ffffff' }); });
    const under = (x, str, c, q, o = {}) => { const p = P([x, -.62, .9]); k.tag(str, [p[0], p[1] + (o.dy || 0)], c, { k: q, z: o.z || 46 }); };
    const over = (x, str, c, q, y = 1.75, z = 46) => k.tag(str, [x, y, .3], c, { k: q, z });
    if (t > T.order && t < T.strain) { const q = cl((t - T.order) / .35); const a = P([-2.45, 1.75, .3]), b = P([2.45, 1.75, .3]); over(-2.0, 'first', 'w', q, 1.95); over(2.05, 'last', 'w', q, 1.95); if (t > T.keep) k.arrow(a[0] + 140, a[1] - 40, b[0] - 140, b[1] - 40, 'g', 12, { k: cl((t - T.keep) / .4), h: 34 }); }
    // the rule, on a bag of three
    if (t > T.first && t < s.u[3].s) { const q = cl((t - T.first) / .3); const a = P([IX(0) - .3, -.3, .9]), b = P([IX(2) + .3, -.3, .9]); k.pts([[a[0], a[1] - 14], [a[0], a[1] + 12], [b[0], b[1] + 12], [b[0], b[1] - 14]], 'b', 10); under(IX(1), t > T.lastT ? 'a bag: 1 + 2 = 3' : 'a bag: 1 + ...', 'b', q, { dy: 50, z: 50 }); }
    if (t > T.every && t < T.real) under(0, 'every way of splitting?', 'w', cl((t - T.every) / .25), { dy: 10 });
    if (t > T.v1 && t < s.u[7].s) { over(IX(0) + .15, 'starts a bag', 'n', cl((t - T.v1) / .25), 1.75, 40); if (t > T.v2) over(IX(6) - .1, 'ends a bag', 'n', cl((t - T.v2) / .25), 1.75, 40); }
    if (t > T.one && t < s.u[7].s) { under(IX(0), '+1', 'g', cl((t - T.one) / .25), { z: 56 }); if (t > T.one2) under(IX(6), '+1', 'g', cl((t - T.one2) / .25), { z: 56 }); }
    // one cut, and its two neighbours
    if (t > T.before && t < s.u[9].s) { over(IX(2) - .45, 'end of a bag', 'r', cl((t - T.before) / .25), 1.75, 42); if (t > T.after) over(IX(3) + .45, 'start of next', 'r', cl((t - T.after) / .25), 1.75, 42); if (t > T.both) under(GX(3), t > T.side ? 'this cut costs 2 + 5 = 7' : '2 and 5 both count', 'r', cl((t - T.both) / .25), { z: 52 }); }
    // the price of every gap
    if (t > s.u[9].s) COST.forEach((v, j) => { const g = j + 1, q = cl((t - T.c[j]) / .25); if (q <= 0) return; const best = (g === 6 && t > T.four) || (g === 1 && t > T.five), p = P([GX(g), -.62, .9]); k.disc(String(v), p[0], p[1], best ? 56 : 40, best ? '#1f8a50' : '#c8442c', { k: q, a: t > T.five && !best ? .35 : 1, tc: '#ffffff' }); k.seg(p[0], p[1] - (best ? 66 : 50), p[0], p[1] - 84, best ? 'n' : 'w', 7); });
    if (t > T.write && t < s.u[10].s) under(0, 'what each cut costs', 'w', cl((t - T.write) / .25), { dy: 76, z: 42 });
    if (t > T.need && t < T.nine) under(0, '2 cuts = 3 bags', 'w', cl((t - T.need) / .25), { dy: 76, z: 42 });
    if (t > T.nine && t < T.add) under(0, 'cuts: 4 + 5 = 9', 'n', cl((t - T.nine) / .25), { dy: 78, z: 52 });
    if (t > T.add && t < s.u[12].s) { under(IX(0) - .02, '+1', 'g', cl((t - T.add) / .25), { dy: 78, z: 52 }); under(IX(6) + .02, '+1', 'g', cl((t - T.add) / .25), { dy: 78, z: 52 }); under(0, t > T.eleven ? '9 + 2 = 11' : 'cuts 9, ends 2', t > T.eleven ? 'n' : 'w', cl((t - T.add) / .25), { dy: 78, z: 52 }); }
    // the three bags and what each one strains by
    if (t > s.u[12].s) [['1+1 = 2', -2.22], ['4+3 = 7', 0], ['1+1 = 2', 2.22]].forEach(([v, x], i) => { k.tag(v, [x, 1.68, -1.3], i === 1 ? 'g' : 'b', { k: cl((t - s.u[12].s - i * .15) / .25), z: 46 }); });
    if (t > s.u[12].s) under(0, 'total 2 + 7 + 2 = 11', 'n', cl((t - T.ans) / .25), { dy: 78, z: 50 });
  },
});

export default F;
