// Clay, batch b7: stop on red (QQ509), two cards side by side (QQ522). Runs on core/lesson.mjs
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
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
const fade = (t, a, b = 1e9, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// ---- playing cards lying flat. A suit drawn as a shape, so it never depends on a font
const suit = (g, kind, x, y, r) => { g.fillStyle = kind === 'h' || kind === 'd' ? '#d8332a' : '#1f2233'; const c = (cx, cy, q) => { g.beginPath(); g.arc(x + cx * r, y + cy * r, q * r, 0, TAU); g.fill(); }; const p = pts => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(x + a * r, y + b * r) : g.moveTo(x + a * r, y + b * r)); g.closePath(); g.fill(); };
  if (kind === 'd') p([[0, -1.1], [.8, 0], [0, 1.1], [-.8, 0]]);
  if (kind === 'h') { c(-.45, -.3, .52); c(.45, -.3, .52); p([[-.93, -.1], [0, -.45], [.93, -.1], [0, 1]]); }
  if (kind === 's') { c(-.45, .2, .52); c(.45, .2, .52); p([[-.93, .02], [0, -1.05], [.93, .02], [0, .4]]); p([[0, .2], [.3, 1.05], [-.3, 1.05]]); }
  if (kind === 'c') { c(0, -.5, .48); c(-.52, .22, .48); c(.52, .22, .48); p([[0, -.1], [.3, 1.05], [-.3, 1.05]]); } };
const faceTex = (w, h, kind, rank, bg = '#fffaf0') => texq(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); if (rank) { g.fillStyle = kind === 'h' || kind === 'd' ? '#d8332a' : '#1f2233'; g.font = `${H * .5}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(rank, W / 2, H * .3); suit(g, kind, W / 2, H * .74, W * .25); } else suit(g, kind, W / 2, H / 2, W * .36); }, 0, 0, 0, 0, { res: 220 });
const backTex = (w, h, a = '#3f86d8', b = '#2f6cb4') => texq(w, h, (g, W, H) => { g.fillStyle = '#fff1d8'; g.fillRect(0, 0, W, H); g.fillStyle = a; g.fillRect(W * .07, H * .05, W * .86, H * .9); g.fillStyle = b; g.save(); g.translate(W / 2, H / 2); g.rotate(PI / 4); g.fillRect(-W * .24, -W * .24, W * .48, W * .48); g.restore(); g.fillStyle = '#fff1d8'; g.beginPath(); g.arc(W / 2, H / 2, W * .1, 0, TAU); g.fill(); }, 0, 0, 0, 0, { res: 220 });
const slabGeo = (w, h, th) => { const key = `card${[w, h, th]}`; return CC[key] ||= (() => { const sh = new THREE.Shape(), r = w * .13, x = -w / 2, y = -h / 2; sh.moveTo(x + r, y); sh.lineTo(x + w - r, y); sh.quadraticCurveTo(x + w, y, x + w, y + r); sh.lineTo(x + w, y + h - r); sh.quadraticCurveTo(x + w, y + h, x + w - r, y + h); sh.lineTo(x + r, y + h); sh.quadraticCurveTo(x, y + h, x, y + h - r); sh.lineTo(x, y + r); sh.quadraticCurveTo(x, y, x + r, y); return new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: false }).translate(0, 0, -th / 2).rotateX(-PI / 2); })(); };
// flip(0) = back up, flip(1) = face up
const card = (w, h, face, bk, th = .06) => { const o = new THREE.Group(), in_ = new THREE.Group(); in_.add(new THREE.Mesh(slabGeo(w, h, th), mat('#f3e2c2', { smooth: true }))); const f = face.clone(); f.rotation.x = -PI / 2; f.scale.set(.9 * w / f.geometry.parameters.width, .93 * h / f.geometry.parameters.height, 1); f.position.y = th / 2 + .004; const b = bk.clone(); b.rotation.set(PI / 2, 0, 0); b.position.y = -th / 2 - .004; b.scale.set(w / b.geometry.parameters.width * .95, h / b.geometry.parameters.height * .97, 1); in_.add(f, b); o.add(in_); o.flip = v => { in_.rotation.z = PI * (1 - v); }; return o; };
// a value that changes at given times, sliding from one to the next
const keyed = (v0, list, d = .3) => { list.sort((a, b) => a[0] - b[0]); return t => { let v = v0, k = 1, p = v0; for (const [at, to, dd = d] of list) { if (t < at) break; p = lerp(p, v, k); v = to; k = eio((t - at) / dd); } return lerp(p, v, k); }; };
// ------------------------------------------------------------------ 509 · stop on red. A green card table from above: all 52 cards dealt in the order they'll come, first top left, last bottom right
const CW = .68, CH = 1.18, at9 = i => [(i % 13 - 6) * .75, .06, (Math.floor(i / 13) - 1.5) * 1.3];
const DECK = (() => { const first = [0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0]; const rest = [...N(22, () => 1), ...N(17, () => 0)], r = rng('qq509'); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } return [...first, ...rest]; })();
const NX = 13, LAST = 51;
F.QQ509 = teased({
  skin: skinOf('22,70,48'), n: 12, ask: 4, feats: ['Probability', 'Quant puzzles', 'Interview questions'], step: 12, mood: 'pastel', look: look([.56, .76, .6], [.9, .88, .7]), music: 'heist*.5', cy: [860, 980, 680], y0: 1000, rowZ: 45, rowH: 60, chipZ: 40,
  facts: [['2@26', '', '26 red', 'r'], ['2@26#2', '', '26 black'], ['3@next', '', 'next red: win', 'n'], ['3@never', '', 'else: last card', 'b']],
  work: [['7@each', 'next card = last card: same odds'], ['8@same', 'stopping = betting on the last'], ['9@half', 'last card red: 26 ÷ 52 = {g|½}']], answer: ['10@no', 'No: every way wins ½'],
  set(s) {
    const w = (n, q) => s.wt(n, q), U = n => s.u[n - 1].s;
    put(s, rb(17, .4, 15, .1, '#3f9468', .02, 3), 0, -.24, 0); for (const q of [-1, 1]) put(s, rb(.7, .5, 15, .2, '#a5663c', .015, 5), q * 5.75, -.12, 0); put(s, rb(17, .5, .9, .2, '#a5663c', .015, 4), 0, -.12, -5.4);
    const mug = G(cyl(.45, .4, .8, '#e8603c', .01, 2), cyl(.36, .36, .03, '#8a4a24', .004, 3)); mug.children[1].position.y = .79; const h_ = mesh('hdl509', () => new THREE.TorusGeometry(.24, .07, 10, 24), '#e8603c'); h_.position.set(.5, .42, 0); mug.add(h_); mug.position.set(-3.7, 0, -3.95); s.add(mug);
    const biscuits = G(cyl(.72, .66, .1, '#fff4e2', .005, 3)); N(4, i => put(biscuits, cyl(.27, .27, .14, '#d9913f', .012, i + 1), .28 * cos(i * 1.9), .1 + i * .02, .28 * sin(i * 1.9))); biscuits.position.set(3.7, 0, -3.95); s.add(biscuits);
    // the STOP button
    const btn = G(cyl(.8, .86, .22, '#fff4e2', .006, 4)); const dome = cyl(.56, .62, .34, '#e0412f', .01, 2); dome.position.y = .2; btn.add(dome); btn.position.set(0, 0, -3.5); s.add(btn);
    const red = faceTex(CW, CH, 'h'), red2 = faceTex(CW, CH, 'd'), blk = faceTex(CW, CH, 's'), blk2 = faceTex(CW, CH, 'c'), bk = backTex(CW, CH);
    const C_ = N(52, i => { const o = card(CW, CH, DECK[i] ? (i % 3 ? red : red2) : (i % 4 > 1 ? blk : blk2), bk, .08); s.add(o); return o; });
    const chip = G(cyl(.3, .32, .14, '#f2b32c', .006, 2), cyl(.17, .17, .05, '#ffd96a', .003, 3)); chip.children[1].position.y = .13; s.add(chip);
    const T = s.my = { red: w(2, '26'), black: w(2, '26#2'), hide: w(2, 'black') + .45, turn: w(2, 'turn'), one: w(2, 'one'), time: w(2, 'time'), stop: w(3, 'stop'), next: w(3, 'next'), isred: w(3, 'red'), win: w(3, 'win'), never: w(3, 'never'), last: w(3, 'last'), lots: w(6, 'lots'), out: w(6, 'out'), stop6: w(6, 'stop'), nx: w(7, 'next'), lst: w(7, 'last'), now: w(7, 'Right'), exact: w(7, 'exactly'), other: w(7, 'as#2'), s8: w(8, 'stop'), chance: w(8, 'chance'), bet: w(8, 'bet'), tolast: w(8, 'last'), all: w(9, 'last'), isr: w(9, 'red'), half: w(9, 'half'), plan: w(9, 'However'), no: w(10, 'no'), every: w(10, 'Every') };
    const E = N(52, () => []), flip = (t, i, v, d = .3) => E[i].push([t, v, d]);
    for (let i = 0; i < 52; i++) { flip(0, i, 1, 0); flip(T.hide + i * .008, i, 0, .3); }
    [T.turn, T.one, T.time].forEach((t, i) => flip(t, i, 1));
    // line 3: turn a few, say stop, the next one is red
    [0, 1, 2].forEach(i => flip(U(3) - .05, i, 0, .25));
    N(4, i => flip(lerp(U(3) + .25, T.stop - .45, i / 3), i, 1, .25));
    flip(T.isred - .15, 4, 1); [0, 1, 2, 3, 4].forEach(i => flip(T.never - .15, i, 0, .25));
    flip(T.last, LAST, 1); flip(U(4) - .1, LAST, 0);
    // line 6: lots of black come out
    N(13, i => flip(lerp(T.lots - .3, T.out + .2, i / 12), i, 1, .25));
    // line 9: every card that could be last
    for (let i = 0; i < 52; i++) { flip(T.all - .2 + (i % 13) * .02, i, 1, .3); flip(T.plan - .1 + (i % 13) * .02, i, 0, .3); }
    const fl = E.map(l => keyed(1, l.filter(e => e[0] > 0)));
    s.sfx.push({ n: 'swish', t: T.hide, g: .4 }, { n: 'click', t: T.stop, g: .7 }, { n: 'ding', t: T.win, g: .4 }, { n: 'click', t: T.stop6, g: .7 }, { n: 'pop', t: T.nx, g: .4 }, { n: 'pop', t: T.lst, g: .4 }, { n: 'swoop', t: T.other - .2, g: .4 }, { n: 'coin', t: T.tolast, g: .45 }, { n: 'swish', t: T.all, g: .4 }, { n: 'swish', t: T.plan, g: .3 });
    N(13, i => s.sfx.push({ n: 'tick', t: lerp(T.lots - .3, T.out + .2, i / 12), g: .25 }));
    const me = person({ skin: '#f0b48c', top: '#8a5ab0', hair: '#e8e4dc', style: 0, sd: 6 }); put(me, cyl(.37, .39, .12, '#5a6b4a', .008, 2), 0, 1.7, -.03); put(me, rb(.4, .06, .24, .03, '#4c5a3e', .004, 1), 0, 1.72, .34);
    for (const q of [-1, 1]) { const g_ = mesh('spec509', () => new THREE.TorusGeometry(.085, .016, 8, 24), '#3a2a22'); const m = g_.clone(); m.position.set(q * .12, 1.49, .345); me.add(m); }
    for (let i = 0; i < 4; i++) { const c = card(.3, .46, [red, blk, red2, blk2][i], bk, .02); c.flip(1); c.rotation.set(PI / 2, 0, 0); const g = G(c); g.position.set(-.3 + i * .14, .72 + .03 * (i % 3 === 0 ? 0 : 1), .55 + i * .012); g.rotation.z = .36 - i * .2; me.add(g); }
    me.arm(-1, -.3, .52, .52); me.arm(1, .3, .52, .52); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 560, h: 280, roll: -.04, sfx: 'boing' });
    const sg = signIn(s, 'JANE STREET', 'Stop on red #509', 0, 3.4, .6, 2.6, '#2766c9');
    orbit(s, [[sg.key[0], { ...sg.key[1], el: 26 }, 0], [{ t: 1.0 }, { at: [0, 0, 0], az: 0, el: 68, h: 18.3, fov: 24 }, 1.6]]);
    return t => { sg.tick(t); s.children; const sgo = s.my; const here = come(t);
      const pop = (a, b = 1e9) => fade(t, a, b, .3);
      for (let i = 0; i < 52; i++) { const o = C_[i], v = fl[i](t); let [x, y, z] = at9(i); let lift = 0, sc = 1;
        if (i < 4) { }
        // counting the colours
        if (t < T.hide) lift += .45 * (DECK[i] ? pop(T.red + (i % 13) * .01, T.black - .15) : pop(T.black + (i % 13) * .01, T.hide - .2));
        if (i === 4) lift += .8 * pop(T.next, T.never - .2), sc += .7 * pop(T.next, T.never - .2);
        if (t > T.never && t < T.last) lift += .55 * cl(1 - abs(i - lerp(0, 51, cl((t - T.never - .2) / Math.max(.6, T.last - T.never - .3)))) / 3);
        if (i === LAST) { const q = Math.max(pop(T.last, U(4) - .15), pop(T.lst, T.all - .3), pop(T.plan + .5, 1e9)); lift += .8 * q; sc += .7 * q; }
        if (i === NX) { const q = pop(T.nx, T.all - .3); lift += .8 * q; sc += .7 * q; }
        // next and last change places and nobody can tell
        if (i === NX || i === LAST) { const q = eio((t - T.other + .25) / .7) - eio((t - T.other - .75) / .6); if (q > 0) { const A = at9(i), B = at9(i === NX ? LAST : NX); x = lerp(A[0], B[0], q); z = lerp(A[2], B[2], q); lift += 1.1 * sin(PI * q) * (i === NX ? 1 : .5); } }
        // the last card could be any of them: the 26 red ones stand up
        if (DECK[i]) lift += .5 * pop(T.isr, T.plan - .2);
        o.flip(v); o.position.set(x, y + lift + .5 * sin(PI * v) * (t > .5 ? 1 : 0), z); o.scale.setScalar(sc); }
      btn.visible = t < U(7) - .2;
      dome.position.y = .2 - .14 * Math.max(...[T.stop, T.stop6].map(a => fade(t, a - .05, a + .35, .1)));
      const hop = eio((t - T.tolast + .5) / .8), A = at9(NX), B = at9(LAST); chip.visible = t > T.s8 && t < T.all - .2; chip.position.set(lerp(A[0], B[0], hop), 1.15 + 1.4 * sin(PI * hop), lerp(A[2], B[2], hop));
      if (here) me.talk(mouth(s, 'o', t)); };
  },
  draw(k) {
    const { t, s } = k, T = s.my, U = n => s.u[n - 1].s;
    const p = (i, y = .5, dz = 0) => { const a = at9(i); return [Math.max(-3.7, Math.min(3.7, a[0])), y, a[2] + dz]; };
    const bottom = (str, c, a, x = 0, z = 58) => { if (a > 0) k.tag(str, [x, .2, 2.9], c, { z, a }); };
    const top = (str, c, a, z = 58, x = 0) => { if (a > 0) k.tag(str, [x, .5, t < U(5) ? -3.9 : -3.15], c, { z, a }); };
    if (t > T.red && t < T.hide) { bottom('26 red', 'r', fade(t, T.red, T.hide - .2), -1.7, 66); bottom('26 black', 'w', fade(t, T.black, T.hide - .2), 1.7, 66); }
    // which end is which
    if (t > T.turn - .1) { const a = cl((t - T.turn + .1) / .3); k.tag('first', [-4.2, .3, -3.1], 's', { z: 46, a }); if (t < T.lst - .1 || (t > T.all - .2 && t < T.plan)) k.tag('last', [4.2, .3, 2.95], 's', { z: 46, a }); }
    if (t > T.one && t < U(3) - .1) { const q = k.P([-3.3, .4, -3.1]), r = k.P([-1, .4, -3.1]); k.arrow(q[0], q[1], r[0], r[1], 'w', 10, { k: cl((t - T.one) / .6) }); bottom('turned one at a time', 'w', fade(t, T.one, U(3) - .2)); }
    // line 3
    if (t > T.stop - .05 && t < T.never) top('STOP!', 'r', fade(t, T.stop - .05, T.never - .25), 72);
    if (t > T.next && t < T.never) { bottom(t < T.win ? 'the next card' : 'red: you win!', t < T.win ? 'g' : 'n', fade(t, T.next, T.never - .2)); if (t > T.win) { const q = k.P(p(4, 1.2, -.9)); k.tick(q[0], q[1], 34, 'n', cl((t - T.win) / .3), 15); } }
    if (t > T.never && t < U(4)) bottom(t < T.last ? 'never stop?' : 'you get the last card', 'b', fade(t, T.never, U(4) - .2));
    // the cards left, from line 6 on
    const seen = N(13, i => i).filter(i => t >= lerp(T.lots - .3, T.out + .2, i / 12) + .1).length; const rl = 26 - DECK.slice(0, seen).filter(x => x).length, bl = 26 - DECK.slice(0, seen).filter(x => !x).length;
    if (t > T.lots - .3 && t < T.nx - .1) { bottom(`red left: ${rl}`, 'r', 1, -2.2); bottom(`black left: ${bl}`, 'w', 1, 2.2); }
    if (t > T.stop6 - .05 && t < T.nx - .1) top('STOP!', 'r', fade(t, T.stop6 - .05, T.nx - .4), 72, 2);
    // line 7
    if (t > T.nx && t < U(8)) { k.tag('next', p(NX, 1.2, -1.0), 'g', { z: 58, a: cl((t - T.nx) / .25) }); if (t > T.lst) k.tag('last', p(LAST, 1.6, -1.35), 'b', { z: 58, a: cl((t - T.lst) / .25) });
      if (t > T.now - .1) { top(t < T.other - .2 ? '22 red in the 39 face down' : "swap them: you can't tell", 'w', cl((t - T.now + .1) / .25), 54); }
      if (t > T.exact) { const a = cl((t - T.exact) / .25); bottom('next: 22 in 39', 'g', a, -2.25, 54); bottom('last: 22 in 39', 'b', a, 2.25, 54); } }
    // line 8
    if (t > T.s8 - .1 && t < T.all - .2) { top('say STOP whenever you like', 'r', fade(t, T.s8 - .1, T.bet - .2), 54); if (t > T.bet - .2) top('same as betting on the last', 'b', cl((t - T.bet + .2) / .25), 54);
      const on = t < T.tolast - .1; k.tag('your bet', on ? p(NX, 1.2, -1.0) : p(LAST, 1.6, -1.35), 'g', { z: 54, a: fade(t, T.s8, T.all - .4) }); bottom(on ? 'your chance: 22 in 39' : 'same chance: 22 in 39', on ? 'g' : 'b', fade(t, T.chance, T.all - .4)); }
    // line 9
    if (t > T.all && t < T.plan) { top('any of the 52 could be last', 'b', fade(t, T.all, T.plan - .2), 54); if (t > T.isr) bottom(t < T.half ? '26 of them are red' : '26 of 52 = ½', 'r', fade(t, T.isr, T.plan - .2), 0, 64); }
    // however you play
    if (t > T.plan + .2 && t < s.gst) { const spots = [[4, 'stop early'], [19, 'or wait'], [33, 'or stop late']]; spots.forEach(([i, str], j) => { const a0 = T.plan + .3 + j * .4; if (t < a0) return; const q = k.P(p(i, .3)), r = k.P(p(LAST, 1.0)); k.arrow(q[0], q[1], r[0] - 30, r[1] - 12 + j * 6, 'g', 9, { k: cl((t - a0) / .4) }); k.tag(str, p(i, .5, -.1), 'w', { z: 48, a: cl((t - a0) / .25) }); });
      top('every plan = a bet on the last card', 'b', cl((t - T.plan - .3) / .25), 50); if (t > T.every) bottom('every way wins ½', 'n', cl((t - T.every) / .25), 0, 68); }
  },
});
// ------------------------------------------------------------------ 522 · two cards side by side. A wooden table: the deck spread in one long row, the ace and king stood out of it, then number blocks that cancel
const KW = .7, KH = 1.3, X0 = -4.55, XW = 9.1, RZ = 1.75;
const layout = (a, b, glued) => { const n = glued ? 51 : 52, sx = i => X0 + XW * i / (n - 1); const xs = []; for (let i = 0; i < n; i++) if (i !== a && i !== b) xs.push(sx(i)); return { xs, A: sx(a), K: sx(b) }; };
F.QQ522 = teased({
  skin: skinOf('96,52,30'), n: 11, ask: 3, feats: ['Probability', 'Quant puzzles', 'Mental maths'], step: 12, mood: 'pastel', look: look([.96, .78, .5], [.97, .88, .7]), music: 'lofi*.65', cy: [850, 960, 660], y0: 1000, rowZ: 45, rowH: 60,
  facts: [['2@52', 'deck', '52 cards', 'g'], ['3@right', 'wanted', 'ace beside king', 'b']],
  work: [['5@glue', 'glue ace and king: 1 card'], ['7@2', 'touching: {g|2} × ways with 51'], ['8@Divide', '÷ ways with 52'], ['8@left', '= {g|2} out of {g|52}']], answer: ['9@1', '1 in 26, about 4%'],
  set(s) {
    const w = (n, q) => s.wt(n, q), U = n => s.u[n - 1].s;
    put(s, rb(18, .4, 16, .1, '#c9854a', .02, 3), 0, -.24, 0); for (let i = -4; i <= 4; i++) put(s, rb(.07, .02, 16, .008, '#a96a36', .002, 1), i * 1.9 + .4, -.035, 0);
    const glue = G(cyl(.36, .4, .8, '#f4f0e6', .008, 2), cyl(.42, .42, .26, '#e8603c', .006, 3), cyl(.04, .2, .34, '#e8603c', .004, 4)); glue.children[1].position.y = .28; glue.children[2].position.y = .8; s.add(glue);
    const tarts = G(cyl(.95, .86, .1, '#4a86c8', .005, 3)); N(3, i => { const x = .45 * cos(i * 2.1), z = .45 * sin(i * 2.1); put(tarts, cyl(.33, .27, .2, '#e2a75a', .01, i + 1), x, .1, z); put(tarts, cyl(.2, .2, .04, '#c8362c', .006, i + 2), x, .3, z); }); s.add(tarts);
    const bk = backTex(KW, KH, '#c8442c', '#a53322'), aceF = faceTex(KW, KH, 's', 'A'), kingF = faceTex(KW, KH, 'h', 'K');
    const rest = N(50, () => { const o = card(KW, KH, aceF, bk, .03); o.flip(0); s.add(o); return o; });
    const ace = card(KW, KH, aceF, bk, .05), king = card(KW, KH, kingF, bk, .05); s.add(ace, king);
    const band = rb(2.3, .06, .34, .03, '#ffe08a', .012, 3); s.add(band); const blob = ball(.3, '#fff6c8', .05, 3); s.add(blob);
    const T = s.my = { shuf: w(2, 'shuffle'), n52: w(2, '52'), ace: w(3, 'ace'), nxt: w(3, 'right'), king: w(3, 'king'), loads: w(5, 'loads'), glue: w(5, 'glue'), one: w(5, 'one'), n51: w(6, '51'), pair: w(6, 'glued'), either: w(6, 'either'), round: w(6, 'round'), touch: w(7, 'touch'), two: w(7, '2'), ways: w(7, 'ways'), f51: w(7, '51'), div: w(8, 'Divide'), all: w(8, 'all'), f52: w(8, '52'), cancel: w(8, 'cancels'), left: w(8, 'left'), a2: w(8, '2'), a52: w(8, '52#2'), one9: w(9, '1'), n26: w(9, '26'), pc: w(9, '4') };
    // where the two are in the row, over time: [time, ace slot, king slot, glued]
    const M = [[0, 17, 36, 0], [T.king - .15, 24, 25, 0], [T.loads, 6, 7, 0], [w(5, 'ways') - .1, 38, 39, 0], [w(5, 'that') + .1, 14, 15, 0], [w(5, 'happen') - .1, 30, 31, 0], [T.one - .2, 25, 25, 1]];
    s.sfx.push({ n: 'swish', t: T.shuf, g: .45 }, { n: 'pop', t: T.ace, g: .4 }, { n: 'pop', t: T.king, g: .4 }, ...M.slice(2, 6).map(m => ({ n: 'slide', t: m[0], g: .3 })), { n: 'thud', t: T.one - .2, g: .45 }, { n: 'swoop', t: T.either, g: .4 }, { n: 'pop', t: T.two, g: .4 }, { n: 'pop', t: T.all, g: .4 }, { n: 'swish', t: T.cancel, g: .5 }, { n: 'coin', t: T.one9, g: .45 });
    // the number blocks: top row over a rail, bottom row under it
    const block_ = (str, c, tc = '#54291d') => { const o = new THREE.Group(); put(o, rb(1.16, 1.02, .5, .14, c, .012, str.length + 2), 0, .51, 0); const f = texq(1.06, .92, (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = tc; g.font = `${H * .68}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, W / 2, H * .54); }, 0, .51, .27, 0, { res: 220 }); o.add(f); s.add(o); return o; };
    const NUM = ['51', '50', '49', '…', '1'], BX_ = i => -4 + i * 1.6;
    const top = [block_('2', '#e8603c', '#ffffff'), ...NUM.map(n => block_(n, '#ffe3bd'))], bot = [block_('52', '#3f86d8', '#ffffff'), ...NUM.map(n => block_(n, '#ffe3bd'))];
    const redT = NUM.map(n => block_(n, '#e8504a', '#ffffff')), redB = NUM.map(n => block_(n, '#e8504a', '#ffffff'));
    const t1 = block_('1', '#3da866', '#ffffff'), t26 = block_('26', '#3da866', '#ffffff');
    const rail = rb(10, .14, .6, .06, '#6a3d24', .008, 5); s.add(rail);
    const tTop = [T.two - .1, ...NUM.map((_, i) => lerp(T.ways, T.f51 + .25, i / 4))], tBot = [T.all - .1, ...NUM.map((_, i) => lerp(T.all + .25, T.f52 + .3, i / 4))], tCut = NUM.map((_, i) => lerp(T.cancel - .15, T.cancel + .7, i / 4)); T.tCut = tCut; T.BX = BX_; T.tTop = tTop;
    tCut.forEach(t => s.sfx.push({ n: 'click', t, g: .4 }));
    // the quip: two cards stuck together with far too much glue
    const me = person({ skin: '#c98a5e', top: '#3f9468', hair: '#2a1a16', style: 1, sd: 8 }); put(me, cyl(.56, .56, .06, '#8a5a2e', .008, 2), 0, 1.69, -.04); put(me, cyl(.25, .31, .3, '#a5703c', .008, 3), 0, 1.72, -.06);
    [[aceF, -.17, .14], [kingF, .17, -.14]].forEach(([f, x, r], i) => { const c = card(.42, .62, f, bk, .03); c.flip(1); c.rotation.x = PI / 2; const g = G(c); g.position.set(x, .74, .58 + i * .02); g.rotation.z = r; me.add(g); }); put(me, ball(.13, '#fff6c8', .06, 2), 0, .7, .66, 1.1, .9, .5); put(me, ball(.06, '#fff6c8', .04, 1), .02, .52, .64, .7, 1.6, .5);
    me.arm(-1, -.36, .6, .55); me.arm(1, .36, .6, .55); s.add(me);
    const come = guest(s, null, { obj: me, unit: .68, up: 1.42, x: 540, y: 560, h: 280, roll: -.03, sfx: 'boing' });
    const sg = signIn(s, 'CITADEL', 'Two cards side by side #522', 0, 3.4, .6, 2.6, '#c8442c');
    orbit(s, [[sg.key[0], { ...sg.key[1], el: 24 }, 0], [{ t: 1.0 }, { at: [0, 1.1, .4], az: 0, el: 56, h: 18.4, fov: 24 }, 1.6], [{ t: U(7) - .3 }, { at: [0, 1.35, .2], az: 0, el: 38, h: 18.4, fov: 24 }, 1.2]]);
    const r = rng('qq522');  const jit = N(52, () => r() - .5);
    return t => { sg.tick(t); const here = come(t);
      let prev = layout(M[0][1], M[0][2], 0), cur = prev, q = 1, glued = 0; for (const m of M.slice(1)) { if (t < m[0]) break; const mix = { xs: cur.xs.map((x, i) => lerp(prev.xs[i], x, q)), A: lerp(prev.A, cur.A, q), K: lerp(prev.K, cur.K, q) }; prev = mix; cur = layout(m[1], m[2], m[3]); q = eio((t - m[0]) / .4); glued = m[3]; }
      const xs = cur.xs.map((x, i) => lerp(prev.xs[i], x, q)); let xa = lerp(prev.A, cur.A, q), xk = lerp(prev.K, cur.K, q);
      // shuffled together from two halves
      const spread = (o, i, x, up = 0) => { const k = eio((t - T.shuf - (i % 2) * .06 - i * .022) / .5), sx = i % 2 ? 2.1 : -2.1; o.position.set(lerp(sx, x, k) , lerp(.06 + Math.floor(i / 2) * .022, .05 + i * .0016, k) + .9 * sin(PI * k) + up, lerp(.9 + jit[i] * .05, RZ, k)); o.rotation.z = -.07 * k; o.rotation.y = lerp(jit[i] * .2, 0, k); };
      rest.forEach((o, i) => spread(o, i, xs[i]));
      // the ace and the king step out of the row, and stay at least a card apart so both can be read
      const la = eio((t - T.ace + .1) / .5), lk = eio((t - T.king + .2) / .5);
      const small_ = eio((t - U(7) + .3) / .8), big = lerp(2.1, 1.5, small_), pz = lerp(-.1, .9, small_); const mid = (xa + xk) / 2, gap = big * KW + .14, g_ = eio((t - T.one + .3) / .45); const d = xk - xa; let ax = xa, kx = xk; if (glued || abs(d) < 1.3) { ax = mid - gap / 2 * lk; kx = mid + gap / 2 * lk; if (lk < 1) { ax = lerp(xa, ax, lk); kx = lerp(xk, kx, lk); } } ax = Math.max(-4.1, ax); kx = Math.max(ax + (lk ? gap * lk : 0), kx);
      if (g_ > 0) { const c = (ax + kx) / 2; ax = lerp(ax, c - big * .3, g_); kx = lerp(kx, c + big * .3, g_); }
      // either way round: they change places, and change back
      const sw = eio((t - T.either) / .6) - eio((t - T.round - .9) / .5); const c = (ax + kx) / 2, h = (kx - ax) / 2; const th = PI * sw;
      const put_ = (o, i, x, x0, l, side_) => { spread(o, i, x0); const k = l; o.position.set(lerp(o.position.x, x, k), lerp(o.position.y, .55, k) + .5 * sin(PI * cl(k)), lerp(o.position.z, pz - side_ * .9 * sin(th), k)); o.scale.setScalar(lerp(1, big, k)); o.rotation.z *= 1 - k; o.flip(cl(k * 1.4)); };
      put_(ace, 50, c - h * cos(th), xa, la, 1); put_(king, 51, c + h * cos(th), xk, lk, -1);
      s.my.xa = xa; s.my.xk = xk; s.my.ax = c - h * cos(th); s.my.kx = c + h * cos(th); s.my.c = c; s.my.lk = lk; s.my.la = la; s.my.glued = glued;
      const gk = back(cl((t - T.one + .05) / .35)); band.visible = blob.visible = g_ > 0 && t > T.glue; const bs = big / 1.45; band.position.set(c, .66, pz + big * .46); band.scale.set(.85 * bs * Math.max(.01, gk), 1, 1); blob.position.set(c, .72, pz); blob.scale.set(Math.max(.01, gk) * .75 * bs, .4 * Math.max(.01, gk), 1.1 * bs * Math.max(.01, gk));
      band.visible = blob.visible = t > T.one - .1; blob.visible &&= sw < .02 || sw > .98; band.visible &&= blob.visible;
      // the glue pot comes over to the pair, and both table things leave before the sums
      const pour = fade(t, T.glue - .1, T.one + .2, .4), away = ei((t - U(7) + .5) / .7); glue.position.set(lerp(-3.9, c - 2.3, pour) - 5 * away, lerp(0, 1.1, pour), lerp(-2.6, -.1, pour)); glue.rotation.z = -2.5 * cl(pour * 1.5 - .5); tarts.position.set(3.8 + 5 * away, 0, -2.6);
      // blocks
      const Y_ = 1.62, Z_ = -1.9, merge = eio((t - T.left + .1) / .8), ans = t >= T.one9 - .1;
      const drop = (o, at, x, y, show) => { const k = cl((t - at) / .3); o.visible = show && k > 0; o.position.set(x, y + 1.2 * (1 - eo(k)), Z_); o.scale.setScalar(1.14); };
      top.forEach((o, i) => drop(o, tTop[i], BX_(i), Y_, true)); bot.forEach((o, i) => drop(o, tBot[i], BX_(i), 0, true));
      NUM.forEach((_, i) => { const k = ei((t - tCut[i] - .25) / .5); [top[i + 1], bot[i + 1]].forEach((o, j) => { if (k > 0) { o.position.y += (j ? -.2 : .9) * k; o.position.z -= 1.5 * k; o.scale.setScalar(1.14 * Math.max(.01, 1 - k)); o.visible = k < 1; } }); });
      NUM.forEach((_, i) => [[top[i + 1], redT[i]], [bot[i + 1], redB[i]]].forEach(([o, red]) => { red.position.copy(o.position); red.scale.copy(o.scale); red.visible = o.visible && t > tCut[i] - .05; if (red.visible) o.visible = false; }));
      top[0].position.x = lerp(BX_(0), 0, merge); bot[0].position.x = top[0].position.x; top[0].scale.setScalar(1.14 + .3 * merge); bot[0].scale.setScalar(1.14 + .3 * merge); top[0].position.y = Y_ + .2 * merge;
      if (ans) { top[0].visible = bot[0].visible = false; } const pp = 1.44 + .3 * sin(PI * cl((t - T.one9 + .1) / .35)); [[t1, Y_ + .2], [t26, -.1]].forEach(([o, y]) => { o.visible = ans; o.position.set(0, y, Z_); o.scale.setScalar(pp); });
      const rk = back(cl((t - T.two + .35) / .4)); rail.visible = t > T.two - .35; rail.position.set(0, 1.4, Z_); rail.scale.x = Math.max(.01, rk) * lerp(1, .26, merge);
      if (here) { [...top, ...bot, ...redT, ...redB, t1, t26, rail].forEach(o => o.position.z = Z_); me.talk(mouth(s, 'g', t)); } };
  },
  draw(k) {
    const { t, s } = k, T = s.my, U = n => s.u[n - 1].s;
    const under = (str, c, a, x = 0, z = 58) => { if (a > 0) k.tag(str, [x, .1, 2.95], c, { z, a }); };
    const over = (str, c, a, x = 0, z = 58) => { if (a > 0) k.tag(str, [x, 1.9, -1.2], c, { z, a }); };
    if (t > T.n52 - .1 && t < U(3)) under('52 cards, shuffled', 'w', fade(t, T.n52 - .1, U(3) - .2));
    // thin lines from the two back to their places in the row
    const row = (x, a) => { if (a > 0) k.line([x, .55, .7], [x, .1, RZ - .5], 'g', 7, { a }); };
    if (t < U(7) - .3) { if (T.glued) row((T.xa + T.xk) / 2, fade(t, T.one + .3, U(7) - .6)); else { row(T.xa, cl(T.la * 2 - 1)); row(T.xk, cl(T.lk * 2 - 1)); } }
    if (t > T.nxt && t < U(4)) over('touching?', 'g', fade(t, T.nxt, U(4) - .2), 0, 68);
    if (t > T.loads && t < T.glue) under('so many places they can touch', 'w', fade(t, T.loads, T.glue - .2), 0, 54);
    if (t > T.glue && t < U(6)) { over(t < T.one ? 'glue them' : 'now they count as 1 card', 'g', fade(t, T.glue, U(6) - .2)); }
    if (t > T.n51 - .9 && t < U(7) - .2) { const n = Math.round(lerp(1, 51, cl((t - T.n51 + .8) / .8))); under(t < T.n51 + .4 ? `count: ${n}` : '50 loose + 1 glued = 51', t < T.n51 ? 'w' : 'g', fade(t, T.n51 - .8, U(7) - .4), 0, 60); if (t < T.n51 + .1) { const x = X0 + XW * cl((t - T.n51 + .8) / .8); k.line([x, .3, RZ - .75], [x, .3, RZ + .65], 'g', 10); } }
    if (t > T.either - .1 && t < U(7) - .2) over(t < T.round + .9 ? 'king first: also touching' : '2 ways round', 'b', fade(t, T.either - .1, U(7) - .4), 0, 56);
    // the sums
    const Z = -1.9, times = (y, shown, a) => N(5, i => { const x = (T.BX(i) + T.BX(i + 1)) / 2; if (shown(i + 1) && a > 0) k.tag('×', [x, y, Z + .3], 's', { z: 36, a, plain: false }); });
    const before = a => fade(t, a, T.cancel - .2);
    if (t < T.cancel) { times(2.2, i => t > T.tTop[i], 1); times(.6, i => t > T.all + .1 + i * .1, 1); }
    if (t > T.two - .1 && t < U(8)) under(t < T.ways ? '2 ways round' : 'ways to shuffle 51 cards', t < T.ways ? 'r' : 'g', fade(t, T.two - .1, U(8) - .2), 0, 56);
    if (t > T.div - .1 && t < T.cancel - .2) under(t < T.all ? 'divide by every shuffle' : '52 picks for 1st place, then 51, 50…', 'b', before(T.div - .1), 0, 50);
    if (t > T.cancel && t < U(9)) under(t < T.left ? 'same on top and bottom: cancel' : '2 out of 52', t < T.left ? 'r' : 'g', fade(t, T.cancel, U(9) - .2), 0, t < T.left ? 52 : 68);
    if (t > T.one9 && t < s.gst) under(t < T.pc - .2 ? '1 in 26' : '1 in 26 ≈ 4%', 'n', cl((t - T.one9) / .25), 0, 72);
  },
});
export default F;
