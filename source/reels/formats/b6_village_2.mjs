// Model village, batch six, two: a snowed-up village at dusk, ploughs on a road in low sun, bus loops on a summer day, a power cut at night. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, lathe, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, col, Tex, rod, fuse, rr, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, rich, widthOf } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const F = {}, V3 = THREE.Vector3, O = (at, el, wd, fov = 12, az = 0) => ({ at, az, el, h: wd * 16 / 9, fov }), hue = (m, c) => { const q = col(c); m.r = q.r; m.g = q.g; m.b = q.b; };
// the village skin with another colour at the bottom of the screen. dark = white captions
const skin = (rgb, dark) => ({ ...SK.village, scrim: g => { const q = g.createLinearGradient(0, 1390, 0, 1920); q.addColorStop(0, `rgba(${rgb},0)`); q.addColorStop(.34, `rgba(${rgb},.94)`); q.addColorStop(1, `rgba(${rgb},.94)`); g.fillStyle = q; g.fillRect(0, 1390, 1080, 530); }, ...(dark ? { capt: { ...SK.village.capt, c: '#ffffff', c2: '#ffcf5e', sc: `rgba(${rgb},.96)` }, capt2: { c: '#13315c', link: '#1547e0' } } : {}) });
const lens = (s, t) => { const c = s.cams.path(t), h = 2 * Math.hypot(...c.look.map((v, i) => v - c.eye[i])) * Math.tan(c.fov * PI / 360); s.lk.aor = Math.min(.9, h * .027); s.lk.maxsh = Math.max(16, h * .62); return h; };
// a white card with one or more lines on it. rows: [text, size, colour]
const card = (k, p, rows, c, { k: q = 1, a = 1, sc = 1, bg = '#ffffff', dy = 0 } = {}) => { if (q <= 0 || a <= 0) return; const { g, S: K } = k, v = p.length === 3 ? k.P(p) : p, f = K.num, H = rows.map(r => r[1] * 1.13), w = Math.max(...rows.map(r => widthOf(g, K, r[0], r[1], f))) + 34, h = H.reduce((x, y) => x + y, 0) + 16, e = Math.max(.01, q >= 1 ? 1 : back(q)) * sc; g.save(); g.globalAlpha *= a * cl(q * 2); g.translate(v[0], v[1] + dy); g.scale(e, e); rr(g, -w / 2, -h / 2 + 6, w, h, 24); g.fillStyle = 'rgba(19,49,92,.26)'; g.fill(); rr(g, -w / 2, -h / 2, w, h, 24); g.fillStyle = bg; g.fill(); g.strokeStyle = k.C(c); g.lineWidth = 6; g.stroke(); let y = -h / 2 + 8; rows.forEach((r, i) => { rich(g, K, r[0], 0, y + H[i] / 2 + r[1] * .02, r[1], { al: 'center', font: f, c: k.C(r[2] || c) }); y += H[i]; }); g.restore(); };
const nope = (k, x, y, r, q = 1, a = 1) => { if (q <= 0 || a <= 0) return; const { g } = k, z = Math.max(.01, back(q)); g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(z, z); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = k.C('r'); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = r * .18; g.stroke(); g.lineWidth = r * .3; g.lineCap = 'round'; g.beginPath(); for (const u of [-1, 1]) { g.moveTo(-r * .38, -r * .38 * u); g.lineTo(r * .38, r * .38 * u); } g.stroke(); g.restore(); };
const house = (x, z, k, roof, wall = '#f6e7d2', ry = 0, cap) => G(B(.9, .6, .72, wall), poly([[-.56, 0], [.56, 0], [0, .46]], .86, roof, 0, .6, -.43), cap && poly([[-.33, .19], [0, .48], [.33, .19], [0, .39]], .9, cap, 0, .6, -.45), B(.16, .32, .03, '#6b4128', 0, 0, .37), ...[-1, 1].map(q => B(.19, .19, .03, '#ffd072!', q * .28, .24, .37)), B(.13, .38, .13, '#a5533a', .24, .76, -.1)).at(x, 0, z).ry(ry).sc(k);
const fir = (x, z, k, c = '#2f7560', cap) => G(C(.05, .07, .18, '#6b4a30', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(0, .36 - i * .08, .38, c, 0, .13 + i * .22, 0, 8)), cap && C(0, .15, .18, cap, 0, .76, 0, 8)).at(x, 0, z).sc(k);
const bush = (x, z, k, c) => G(C(.06, .09, .4, '#7a5236', 0, 0, 0, 6), S(.34, c, 0, .62, 0, 1), S(.23, shade(c, 1.08), .17, .8, .06, 1), S(.2, shade(c, .9), -.2, .72, -.04, 1)).at(x, 0, z).sc(k);
// a toy car, nose towards +x, open on top. w.spin(a) turns the wheels
const car = (paint, { open = true, L = 1.8 } = {}) => { const wh = [-1, 1].flatMap(a => [-1, 1].map(b => { const o = G(C(.24, .24, .16, '#222838', 0, -.08, 0, 14), C(.1, .1, .18, '#dfe6f2', 0, -.09, 0, 10), B(.34, .185, .06, '#8d97ad', 0, -.092, 0)); o.children.forEach(m => { m.position.y += 0; }); const q = G(o); o.rotation.x = PI / 2; q.at(a * L * .31, .24, b * .42); return q; })), o = G(fuse(G(R(L, .36, .9, paint, 0, .2, 0, .09), ...(open ? [B(.06, .34, .76, '#bfe4ff', L * .14, .54, 0).rz(.3), B(.07, .05, .82, paint, L * .1, .86, 0)] : [R(L * .5, .38, .82, paint, -L * .06, .54, 0, .1), B(L * .42, .22, .84, '#bfe4ff', -L * .06, .62, 0)]), ...[-1, 1].flatMap(b => [S(.07, '#fff3c0!', L / 2 - .01, .42, b * .28, 1), B(.04, .09, .16, '#ff4133!', -L / 2 - .01, .36, b * .28)]))), ...wh); o.spin = a => wh.forEach(q => q.rotation.z = -a); return o; };
const sink = (bd, t, y, d) => { const k = ei((t - 1.45) / .9); bd.position.y = y - d * k; bd.visible = k < 1; };
const moveB = (o, a, b, y = 0) => { o.position.set((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2); o.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); return o; };
const strip = (a, b, wd, th, c, y = 0) => moveB(B(wd, th, Math.hypot(b[0] - a[0], b[1] - a[1]), c), a, b, y);
// a point k of the way along a line of points [x, z], with the heading there
const along = (L, k) => { const d = L.slice(1).map((p, i) => Math.hypot(p[0] - L[i][0], p[1] - L[i][1])), T_ = d.reduce((a, b) => a + b, 0); let m = cl(k) * T_, i = 0; while (i < d.length - 1 && m > d[i]) m -= d[i++]; const a = L[i], b = L[i + 1], u = d[i] ? m / d[i] : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[0] - a[0], b[1] - a[1])]; };
const sign = (firm, title, o = {}) => G(plate(firm, title, 3.4, 2.1, { bg: '#10243f', c: '#ffffff', c2: '#ffd76a', frame: '#f2ead8', res: 420, d: .1, fz: .068, ...o }), ...[-1, 1].map(q => C(.09, .09, 2.8, '#8a5f3c', q * 1.3, -3.6, -.08, 8)));
const show = (o, k) => { o.visible = k > .02; o.scale.setScalar(Math.max(.02, k)); };
const tint = (m, a, b, k) => { const p = col(a), q = col(b); m.r = lerp(p.r, q.r, k); m.g = lerp(p.g, q.g, k); m.b = lerp(p.b, q.b, k); };
// where something is when it travels. keys: [time, [x, z], seconds]
const travel = (keys, t) => { let p = keys[0][1], u = 1, a = p; for (const [t0, q, d = .6] of keys.slice(1)) { if (t < t0) break; a = p; p = q; u = cl((t - t0) / d); } const e = eio(u); return [lerp(a[0], p[0], e), lerp(a[1], p[1], e), u, a, p]; };
// ------------------------------------------------------------------ 70 · junctions. Four triangles, joined at B and by the roads C-D and F-G
const J7 = { A: [-3.8, 1.7], B: [-2.5, -.7], C: [-1.05, 1.7], D: [.65, 1.7], E: [1.45, 3.5], F: [2.5, 1.0], G: [2.5, -1.2], H: [1.0, -2.9], I: [3.75, -2.9], J: [-3.85, -2.9], K: [-1.3, -2.9] };
const E7 = 'AB AC BC CD DE DF EF FG GH GI HI BJ JK KB'.split(' '), LOOPS = [['ABC', '#ffb52e'], ['DEF', '#4fc98a'], ['GHI', '#c07bff'], ['BJK', '#4aa8ff']];
const CUT = { B: 'JK', C: 'ABJK', D: 'EFGHI', F: 'GHI', G: 'HI' };
const OFF7 = { A: [-.45, .55], B: [-.72, .05], C: [0, .86], D: [-.05, -.68], E: [-.72, .05], F: [.7, .15], G: [.72, 0], H: [-.68, -.05], I: [.1, -.72], J: [0, -.72], K: [.7, -.2] };
F.QQ70 = lesson({
  skin: skin('50,40,86', 1), n: 16, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'dusk', look: { sun: [-.6, .55, .58], key: [1.15, .92, .84], sky: [.52, .5, .72], ground: [.36, .34, .46], bgt: [.34, .3, .6], bgb: [.98, .66, .66], bloom: .06, vig: .09, sat: 1.12, ao: .85, blur: 0 }, music: 'spy*.45', cy: [740, 930, 748], y0: 1095, rowH: 60,
  facts: [['2@11', 'junctions', '11', 'b'], ['3@snowed', 'snowed in', 'can’t pass', 'r']],
  cast: { t: ['s2 h:long/brown t:robe/#7c5cc9 l:navy f:brown lash nomark', 0, 8.6, 0, { to: 'cam', arm: 'present' }] }, acts: { 15: 't:flat+present', 16: 't:sad+present' },
  work: [['10@blocked', 'B is one: J, K stuck'], ['11@2', 'the road C to D: {r|2 more}'], ['12@2', 'the road F to G: {r|2 more}']], answer: ['14@5', '5 junctions'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('junct'), qp = s.u[14].s;
    add(B(90, .5, 90, '#dfe4f6', 0, -.54, 0)); const deco = G();
    const near = (x, z) => x > -5 && x < 5 && z > -4.3 && z < 4.6 || abs(x) < 4.5 && z > 6.5;
    for (let i = 0, n = 0; i < 1500 && n < 90; i++) { const x = (r() - .5) * 24, z = (r() - .5) * 26; if (near(x, z)) continue; deco.add(n % 7 === 3 ? house(x, z, 1 + r() * .3, ['#d9473a', '#3f78c9', '#2f8f6b', '#e0a02c'][n % 4], '#f6e7d2', r() - .5, '#ffffff') : fir(x, z, .9 + r() * .7, '#3a6a78', '#ffffff')); n++; }
    for (const [x, z, c, a] of [[-2.45, .85, '#d9473a', .2], [-2.6, -2.15, '#3f78c9', -.2], [1.55, 2.2, '#2f8f6b', .2], [2.45, -2.3, '#e0a02c', 0], [-.2, -.4, '#c9603a', .3], [.35, -1.1, '#8a55b5', -.2], [-4.5, -.4, '#2f8f6b', .4], [4.3, .1, '#d9548a', -.4], [-2.7, 3.6, '#3f78c9', .2], [3.8, 2.9, '#d9473a', -.3]]) deco.add(house(x, z, .62, c, '#f6e7d2', a, '#ffffff'));
    // her door, half buried
    const home = G(house(0, 8, 3.2, '#3f78c9', '#f6d9b8', 0, '#ffffff'), ...N(46, i => S(.16 + r() * .2, '#ffffff', (r() - .5) * 3.4, .04 + r() * .12, 9.25 + r() * .45, 1).sc(1.3, .75, 1)), ...[-1, 1].map(q => S(.55, '#ffffff', q * 1.5, .1, 9.2, 1).sc(1, .8, .8)));
    const hers = fuse(home); add(fuse(deco), hers);
    const loops = LOOPS.map(([m, c]) => { const o = poly(m.split('').map(v => J7[v]), .02, c); o.rotation.x = PI / 2; o.position.y = .012; add(o); return o; });
    const roads = E7.map((e, i) => { const m = strip(J7[e[0]], J7[e[1]], .26, .03, '#5d6690', .012 + i * .0007); add(m); return m; });
    const pads = {}; for (const v in J7) { const m = C(.36, .36, .07, '#5d6690', J7[v][0], 0, J7[v][1], 22); add(m); pads[v] = m; }
    const drift = G(...N(16, i => S(.2 + r() * .15, i % 3 ? '#ffffff' : '#e6ecff', (r() - .5) * .62, .12 + r() * .14, (r() - .5) * .5, 1).sc(1.15, .85, 1))); add(drift);
    const van = car('#e0453a'); van.scale.setScalar(.48); add(van);
    const bd = sign('G-RESEARCH', 'Five important junctions #70', { bg: '#10243f', fz: .062 }); bd.position.set(0, 2.5, 4.6); add(bd);
    // where the drift is. null = gone
    const D_ = [[0, null], [w(3, 'snowed') - .2, 'E'], [w(3, 'drive') + 1.0, null], [w(3, 'half') - .5, 'D'], [w(4) - .2, null],
      [w(6, 'block') - .1, 'A'], [w(6, 'all'), 'B'], [w(6, 'one'), 'C'], [w(6, 'time'), 'D'], [w(6, 'But') - .1, null],
      [w(7, 'blocks') - .25, 'E'], [w(8) - .2, null], [w(10, 'blocked') - .25, 'B'], [w(11) - .1, null], [w(11, 'block') - .1, 'C'], [w(11, 'side') + .25, 'D'], [w(11, '2') + .5, null],
      [w(12, 'road') - .1, 'F'], [w(12, 'from') + .9, 'G'], [w(13) - .1, null], [w(13, 'loop') - .2, 'A'], [w(13, 'matter') + .3, null]];
    const at_ = t => { let i = 0; while (i + 1 < D_.length && t >= D_[i + 1][0]) i++; const [t0, v] = D_[i], prev = i ? D_[i - 1][1] : null; return { v, t0, prev, k: cl((t - t0) / .35) }; };
    s.my = { qp, at_ };
    orbit(s, [[{ t: 0 }, O([0, 2.5, 4.6], 6, 4.3, 30), 0], [{ t: 1.0 }, O([0, .1, .2], 56, 9.9, 14), 1.8], [{ t: qp - .45 }, O([0, 1.25, 8.9], 15, 4.1, 28), .9]], .12);
    for (const [t0, v] of D_.slice(1)) if (v) s.sfx.push({ n: 'thud', t: t0 + .2, g: .3 });
    s.sfx.push({ n: 'engine', t: w(7, 'go'), g: .25 });
    return t => {
      lens(s, t); sink(bd, t, 2.5, 4.8);
      const d = at_(t), blocked = d.v && d.k > .7 ? d.v : null;
      // the drift slides from one junction to the next, or drops in
      drift.visible = !!d.v; if (d.v) { const b = J7[d.v], a = d.prev ? J7[d.prev] : b, e = eio(d.k); drift.position.set(lerp(a[0], b[0], e), d.prev ? .9 * sin(PI * e) : 3 * (1 - ei(d.k)), lerp(a[1], b[1], e)); }
      // what is cut off goes dark
      const showCut = blocked && t > w(3, 'half') - .5 && !(t > w(6, 'block') - .2 && t < w(6, 'But')), dark = showCut ? CUT[blocked] || '' : '';
      for (const v in J7) { const up = t < 2.4 ? 1 : cl((t - w(2, '11') + .5) / .3); pads[v].visible = up > 0; hue(pads[v].material, dark.includes(v) ? '#241f3e' : blocked === v ? '#d0342a' : '#5d6690'); }
      E7.forEach((e, i) => hue(roads[i].material, dark.includes(e[0]) || dark.includes(e[1]) ? '#2e2950' : '#5d6690'));
      // loops: which are lit
      const said = k => t >= w(8, String(k + 1), 0) - .05;
      loops.forEach((o, i) => { let v = 0; if (t >= w(6, 'loops') - .15 && t < w(7) - .1) v = 1; else if (t >= w(7) - .1 && t < w(8) - .1) v = i === 1; else if (t >= w(8) - .1 && t < w(9) - .1) v = said(i); else if (t >= w(9) - .1 && t < w(10)) v = 1; else if (t >= w(10) && t < w(10, 'blocked')) v = i === 0 || i === 3; else if (t >= w(13) && t < w(14)) v = 1; o.visible = !!v; const lit = t >= w(8) && t < w(9) - .1 ? (said(i) && !(i < 3 && said(i + 1))) : true; hue(o.material, lit ? LOOPS[i][1] : shade(LOOPS[i][1], .55)); });
      // the car: stops at a drift, and goes the other way round a loop
      let vis = false, p = [0, 0, 0];
      if (t >= w(3, 'snowed') && t < w(3, 'drive') + 1.0) { vis = true; p = along([J7.D, [1.25, 3.05]], eo((t - w(3, 'snowed') - .1) / .9)); }
      else if (t >= w(7) && t < w(8) - .1) { vis = true; const a = w(7, 'round') - .15; p = t < w(7, 'blocks') ? along([J7.D, J7.E], .3 * eio((t - w(7)) / 1.2)) : t < a ? along([J7.D, J7.E], lerp(.3 * eio((w(7, 'blocks') - w(7)) / 1.2), 0, eio((t - w(7, 'blocks') - .2) / .7))) : along([J7.D, J7.F], eio((t - a) / 1.0)); if (t > w(7, 'blocks') + .2 && t < a) p[2] += PI; }
      van.visible = vis; if (vis) { van.position.set(p[0], .04, p[1]); van.rotation.y = p[2] - PI / 2; van.spin(t * 6); }
      const q = t >= qp - .35, she = s.P.t; she.root.visible = q; hers.visible = q; if (q) she.root.position.set(-.75, 0, 9.9);
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M_ = s.my, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - M_.qp + .45) / .25);
    if (fade <= 0) return;
    const d = M_.at_(t), blocked = d.v && d.k > .7 ? d.v : null;
    const found = { B: w(10, 'blocked'), C: w(11, 'block'), D: w(11, 'side') + .4, F: w(12, 'road') + .2, G: w(12, 'from') + 1.1 };
    for (const v in J7) { const p = P([J7[v][0] + OFF7[v][0], .25, J7[v][1] + OFF7[v][1]]), red = found[v] !== undefined && t >= found[v] - .05; k.disc(v, p[0], p[1], 32, red ? 'r' : 'b', { k: cl((t - w(2, '11') + .4 - 'ABCDEFGHIJK'.indexOf(v) * .06) / .3), a: fade, tc: '#ffffff' }); }
    const ring = (v, c, q, rad = .44) => { if (q <= 0) return; k.pts(N(29, i => P([J7[v][0] + cos(i / 28 * TAU) * rad, .08, J7[v][1] + sin(i / 28 * TAU) * rad])), c, 10, { a: fade * q }); };
    const big = (x, y, str, c, q, z = 50) => card(k, [x, y], [[str, z]], c, { k: q, a: fade });
    if (t >= w(3, 'half') - .1 && t < w(4) - .1) { const p = P([.0, 0, 0]); big(540, 345, 'cut in half', 'r', on('3@half', .25)); }
    if (t >= w(8) - .1 && t < w(9) - .1) LOOPS.forEach(([m], i) => { const c = m.split('').reduce((a, v) => [a[0] + J7[v][0] / 3, a[1] + J7[v][1] / 3], [0, 0]); if (t >= w(8, String(i + 1)) - .05) { const p = P([c[0], .1, c[1]]); k.disc(String(i + 1), p[0], p[1], 36, 'w', { k: cl((t - w(8, String(i + 1)) + .05) / .25), a: fade, tc: '#ffffff' }); } });
    if (t >= w(9, 'joins') - .1 && t < w(10)) { for (const v of 'BCDFG') ring(v, 'g', cl((t - w(9, 'joins') + .1) / .3)); big(540, 345, 'where loops join on', 'g', on('9@joins', .25)); }
    if (t >= w(10) && t < w(11) - .1) { ring('B', 'r', cl((t - w(10)) / .3)); if (past('10@stuck+-.1')) { big(215, 345, 'J, K stuck', 'r', on('10@stuck', .25)); } }
    // the count so far
    const n = [found.B, found.C, found.D, found.F, found.G].filter(a => t >= a).length, tally = t >= found.B && t < w(13) - .1;
    if (tally) card(k, [540, 345], [[`${n} so far`, 54]], 'r', { a: fade });
    if (t >= w(13, 'loop') - .2 && t < w(14)) [...'AEHIJK'].forEach((v, i) => { const q = cl((t - w(13, 'loop') - i * .1) / .25), p = P([J7[v][0] + OFF7[v][0] * .0, .7, J7[v][1]]); if (q > 0) k.tick(p[0] + 40, p[1] - 10, 22, 'n', q, 11); });
    if (t >= w(14)) { for (const v of 'BCDFG') ring(v, 'r', cl((t - w(14)) / .3)); }
  },
});
// ------------------------------------------------------------------ 182 · the ploughs. Crews at km 1, 2, 3, 5 pull the meeting spot as hard as they cost
const KX = i => (i - 3) * 1.95, CREW = [[1, 2, '#3f78c9'], [2, 14, '#d0342a'], [3, 3, '#2f8f6b'], [5, 1, '#8a55b5']];
const plough = c => G(fuse(G(R(1.2, .14, .62, '#2b3044', 0, .14, 0, .03), R(.44, .48, .66, c, .28, .26, 0, .08), B(.02, .2, .56, '#cfe9ff!', .505, .46, 0), B(.26, .18, .68, '#24405f', .3, .46, 0), R(.62, .34, .62, c, -.28, .28, 0, .05), B(.06, .28, .94, '#ffd02e', .7, .08, 0), ...[-1, 1].flatMap(q => [.34, -.34].map(x => C(.16, .16, .12, '#161a26', x, .02, q * .33, 12).rx(PI / 2))))), C(.08, .09, .12, '#ffb31f!', .28, .76, 0, 10));
F.QQ182 = lesson({
  skin: skin('255,238,224'), n: 14, ask: 4, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'day', look: { sun: [.7, .45, .55], key: [1.3, .98, .7], sky: [.5, .56, .76], ground: [.42, .4, .48], bgt: [.45, .66, .95], bgb: [1, .84, .66], bloom: .05, vig: .08, sat: 1.14, ao: .85, blur: 0 }, music: 'western*.4', cy: [820, 930, 710], y0: 1095, rowH: 60,
  facts: [['2@4', 'crews', '4', 'b'], ['3@one', 'meet at', 'one spot', 'n']],
  cast: { d: ['s3 h:short/#b5532c beard:#b5532c t:puffer/#d0342a l:navy f:black hat:beanie/#10243f nomark', KX(2), 5.4, 0, { to: 'cam', arm: 'hold' }] }, acts: { 13: 'd:flat+hold', 14: 'd:smug+hold' },
  work: [['6@£20', 'meet at 3: {r|£20}'], ['8@16', 'at 3: {b|16} left, ', '8@right', '1 right'], ['9@4', 'at 2: 2 left, 4 right, ', '9@£14', '{r|14} stays']], answer: ['12@2', '2 km, for £8'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('plough'), qp = s.u[12].s;
    add(B(110, .5, 110, '#eef1fb', 0, -.56, 0)); const deco = G();
    deco.add(B(60, .04, 5.0, '#6a7090', 0, -.06, .6), ...[-1, 1].map(q => B(60, .14, .24, '#ffffff', 0, -.06, .6 + q * 2.62)), ...N(30, i => B(.55, .012, .09, '#f2e9c8', (i - 15) * 1.5 + .4, -.018, .6)));
    for (let i = 1; i <= 5; i++) deco.add(B(.07, .014, 4.9, '#ffffff', KX(i), -.02, .6), G(B(.14, .6, .14, '#8a5f3c'), B(.3, .26, .08, '#ffffff', 0, .6, 0)).at(KX(i), 0, -2.3));
    for (let i = 0, n = 0; i < 1200 && n < 90; i++) { const x = (r() - .5) * 30, z = (r() - .5) * 30 - 3; if (z > -3.2 && z < 7.5) continue; deco.add(n % 9 === 4 ? house(x, z, 1.1, ['#d9473a', '#3f78c9', '#2f8f6b', '#e0a02c'][n % 4], '#f6e7d2', r() - .5, '#ffffff') : fir(x, z, 1 + r() * .8, '#3a7a70', '#ffffff')); n++; }
    add(fuse(deco));
    const trs = CREW.map(([km, , c]) => { const o = plough(c); o.scale.setScalar(1.2); add(o); return o; });
    const flag = G(C(.06, .06, 2.3, '#10243f', 0, 0, 0, 8), poly([[0, 0], [.8, .24], [0, .5]], .05, '#ffc21f', .03, 1.8, -.02), C(.3, .3, .05, '#ffc21f', 0, 0, 0, 18)); add(flag);
    const flask = G(C(.13, .13, .42, '#2f6a5a', 0, 0, 0, 14), C(.1, .1, .12, '#dfe6f2', 0, .42, 0, 12)); add(flask);
    const bd = sign('ACCENTURE', 'Where should they meet #182', { bg: '#1d1030', c2: '#ffffff' }); bd.position.set(0, 2.5, 4.4); add(bd);
    // the drives: [time, [x, z], seconds] for each plough
    const Z = .0, D_ = [
      [[0, [KX(1) - 6, Z]], [w(2, '1') - .5, [KX(1), Z], .6], [w(11, '£2') - .2, [KX(2), 1.45], .9]],
      [[0, [KX(2) - 8, Z]], [w(2, '2') - .5, [KX(2), Z], .6], [w(6, 'making') - .2, [KX(3), 1.45], .9], [w(7) + .1, [KX(2), Z], .9]],
      [[0, [KX(3) + 9, Z]], [w(2, '3') - .5, [KX(3), Z], .6], [w(11, '£3') - .2, [KX(2), -1.45], .8]],
      [[0, [KX(5) + 7, Z]], [w(2, '5') - .5, [KX(5), Z], .6], [w(11, '£3#2') - .3, [KX(2), 2.9], 1.1]]];
    const FL = [[0, [KX(3), -.95]], [w(8, 'move') - .1, [KX(2), -.95], 1.0]];
    s.my = { qp, D_, FL, Z };
    orbit(s, [[{ t: 0 }, O([0, 2.5, 4.4], 6, 4.2, 30), 0], [{ t: 1.0 }, O([0, .7, .2], 32, 9.7, 14), 1.8], [{ t: qp - .45 }, O([KX(2), 1.1, 4.6], 21, 4.0, 28), .9]], .1);
    for (const L of D_) for (const [t0] of L.slice(1)) s.sfx.push({ n: 'engine', t: t0, g: .22 });
    s.sfx.push({ n: 'swish', t: w(8, 'move'), g: .4 }, { n: 'ding', t: w(10, 'stop'), g: .45 });
    return t => {
      lens(s, t); sink(bd, t, 2.5, 4.8);
      D_.forEach((L, i) => { const [x, z] = travel(L, t), o = trs[i]; o.position.set(x, 0, z); o.rotation.y = i >= 2 ? PI : 0; });
      const f = travel(FL, t); flag.position.set(f[0], 0, f[1]); flag.visible = t >= w(3, 'spot') - .15 && t < qp - .3; const k = back(cl((t - w(3, 'spot') + .15) / .35)); flag.scale.setScalar(Math.max(.02, k));
      const q = t >= qp - .35, man = s.P.d; man.root.visible = q; flask.visible = q; if (q) { man.root.position.set(KX(2), 0, 5.4); man.root.updateMatrixWorld(true); const g = man.arms[1].grip.getWorldPosition(new V3()), g2 = man.arms[0].grip.getWorldPosition(new V3()); flask.position.set((g.x + g2.x) / 2, (g.y + g2.y) / 2 - .2, (g.z + g2.z) / 2 + .1); }
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M_ = s.my, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - M_.qp + .45) / .25);
    if (fade <= 0) return;
    for (let i = 1; i <= 5; i++) card(k, [KX(i), 0, 3.75], [[`${i} km`, 42]], 'w', { k: cl((t - 2.4 - i * .06) / .3), a: fade });
    const drive = w(11, '£2') - .3;
    // what each crew costs a kilometre, over its roof
    CREW.forEach(([km, c], i) => { const x = travel(M_.D_[i], t)[0], z = travel(M_.D_[i], t)[1], lit = i === 1 && t >= w(6, '£14') - .1 && t < w(7); const q = cl((t - w(3, 'cost') + .2 - i * .15) / .3); if (t < drive) card(k, [KX(km), 1.45, 0], [[`£${c} a km`, lit ? 52 : 44]], i === 1 ? 'r' : 'b', { k: q, a: fade, bg: lit ? '#ffe1dd' : '#ffffff' }); });
    const flagX = travel(M_.FL, t)[0];
    // each crew pulls its own way, as thick as its price
    const pull = (i, q) => { const [km, c] = CREW[i], x = KX(km); if (q <= 0 || abs(x - flagX) < .15) return; const dir = x > flagX ? 1 : -1, A = P([x - dir * .65, 0, 1.55]), Bv = P([x + dir * .65, 0, 1.55]); k.arrow(A[0], A[1], Bv[0], Bv[1], i === 1 ? 'r' : 'b', 6 + c * 2.1, { k: q, a: fade, h: 34 + c * 2.4 }); };
    if (t >= w(7, 'pulling') - .1 && t < w(11) - .1) CREW.forEach((c, i) => pull(i, cl((t - w(7, 'pulling') - i * .12) / .35)));
    const top = (x, str, c, q, z = 52) => card(k, [x, 385], [[str, z]], c, { k: q, a: fade });
    // trying 3: what it costs
    if (t >= w(6, '3') - .2 && t < w(7) - .05) { const costs = ['£4', '£14', '£0', '£2']; if (past('6@£20+-.15')) { CREW.forEach(([km], i) => card(k, [KX(km), 0, 2.45], [[costs[i], 52]], 'r', { k: cl((t - w(6, '£20') - i * .08) / .25), a: fade })); top(540, 'all drive to 3: £20', 'r', on('6@£20', .25)); } else top(540, 'meet at 3?', 'w', on('6@3', .25)); }
    if (t >= w(7, 'hard') && t < w(8) - .05) top(540, 'thicker = pulls harder', 'w', on('7@hard', .25));
    // the two sides of the tug of war
    const big = (dir, total, q) => { if (q <= 0) return; const a = P([flagX, 2.45, -.95]); k.arrow(a[0] + dir * 30, 480, a[0] + dir * 250, 480, dir < 0 ? 'b' : 'p', 8 + total * 2.2, { k: q, a: fade, h: 40 + total * 2 }); };
    const side = (dir, str, q) => { if (q <= 0) return; const a = P([flagX, 2.45, -.95]); card(k, [Math.max(185, Math.min(895, a[0] + dir * 215)), 385], [[str, 50]], dir < 0 ? 'b' : 'p', { k: q, a: fade }); };
    if (t >= w(8, 'left') - .1 && t < w(8, 'move') - .1) { big(-1, 16, on('8@left', .3)); side(-1, past('8@16+-.1') ? '14 + 2 = 16' : past('8@2+-.1') ? '14 + 2' : past('8@14+-.1') ? '14' : 'left', 1); if (past('8@right+-.1')) { big(1, 1, on('8@right', .3)); side(1, past('8@1+-.1') ? '1' : 'right', 1); } }
    if (t >= w(8, 'move') - .1 && t < w(9) - .05) top(540, '← move left', 'b', on('8@move', .25), 58);
    if (t >= w(9, 'left') - .1 && t < w(10) - .05) { big(-1, 2, on('9@left', .3)); side(-1, past('9@2#2+-.1') ? '2' : 'left', 1); if (past('9@right+-.1')) { big(1, 4, on('9@right', .3)); side(1, past('9@4+-.1') ? '3 + 1 = 4' : past('9@1+-.1') ? '3 + 1' : past('9@3+-.1') ? '3' : 'right', 1); } }
    if (t >= w(9, '£14') - .1 && t < w(11) - .1) card(k, [KX(2), 0, 2.7], [['£14 stays put', 50]], 'r', { k: on('9@£14', .25), a: fade });
    if (t >= w(10) && t < w(11) - .1) top(540, past('10@stop+-.1') ? 'stop at 2' : '2 and 4 can’t move 14', past('10@stop+-.1') ? 'n' : 'w', on('10@Neither', .25), 56);
    // what it comes to
    if (t >= w(11, '£2') - .1) { const got = [['£2', w(11, '£2'), 0], ['£3', w(11, '£3'), 2], ['£3', w(11, '£3#2'), 3]].filter(a => t >= a[1] - .05); got.forEach(([str, a, i]) => { const p = travel(M_.D_[i], t), o = i === 0 ? -1.35 : 1.35; card(k, [p[0] + o, .45, p[1]], [[str, 56]], 'n', { k: cl((t - a) / .25), a: fade }); });
      top(540, past('11@£8+-.1') ? '£2 + £3 + £3 = £8' : got.map(a => a[0]).join(' + '), 'n', on('11@£2', .25), 60); }
  },
});
// ------------------------------------------------------------------ 287 · the buses. Twelve stops, five buses, each round its own four
const ST = { 1: [2.3, 2.3], 2: [3.6, -2.5], 3: [-1.25, -.55], 4: [1.35, .5], 5: [-.9, -2.9], 6: [-4.0, .55], 7: [.35, 2.15], 8: [-1.85, 1.65], 9: [-3.0, -1.55], 10: [3.85, .45], 11: [1.6, -3.1], 12: [1.55, -1.75] };
for (const n in ST) ST[n][1] *= 1.18;
const BUS = { 1: { c: '#e59a00', L: [3, 4, 7, 8] }, 2: { c: '#e0453a', L: [6, 9, 3, 8] }, 3: { c: '#1f9a62', L: [3, 12, 5, 9] }, 4: { c: '#8a4fc0', L: [2, 11, 12, 4] }, 5: { c: '#2468d8', L: [4, 12, 10, 1] } };
const mid = (a, b, u = .5) => [lerp(ST[a][0], ST[b][0], u), lerp(ST[a][1], ST[b][1], u)];
F.QQ287 = lesson({
  skin: skin('224,240,210'), n: 14, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { sun: [.55, .72, .45], key: [1.18, 1.05, .92], sky: [.5, .56, .68], ground: [.36, .38, .3], bgt: [.45, .7, .95], bgb: [.9, .95, .8], bloom: .04, vig: .08, sat: 1.12, ao: .85, blur: 0 }, music: 'funk*.4', cy: [730, 845, 725], y0: 1095, rowH: 60,
  facts: [['2@6', 'you', 'stop 6', 'p'], ['2@10', 'hospital', 'stop 10', 'r']],
  cast: { w: ['s3 h:side/black beard:black t:shirt/#e8a13c l:navy f:brown nomark', -.9, 8.9, 0, { to: 'cam', arm: 'present' }] }, acts: { 13: 'w:smug+present', 14: 'w:happy+present' },
  work: [['7@2', 'from stop 6: only {r|bus 2}'], ['8@5', 'to stop 10: only {b|bus 5}'], ['10@does', '{g|bus 1} joins them both']], answer: ['12@3', '3 buses'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('buses'), qp = s.u[12].s;
    add(B(90, .5, 90, '#8dbb66', 0, -.54, 0)); const deco = G();
    const near = (x, z) => x > -5 && x < 5.3 && z > -4.4 && z < 3.8 || abs(x) < 3 && z > 6 && z < 11;
    for (let i = 0, n = 0; i < 1400 && n < 110; i++) { const x = (r() - .5) * 24, z = (r() - .5) * 26; if (near(x, z)) continue; deco.add(n % 8 === 2 ? house(x, z, 1.1, ['#d9473a', '#3f78c9', '#8a55b5', '#e0a02c'][n % 4], '#f6e7d2', r() - .5) : bush(x, z, .8 + r() * .7, ['#4f8a48', '#5f9a4c'][n % 2])); n++; }
    for (let i = 0; i < 260; i++) { const x = (r() - .5) * 13, z = (r() - .5) * 11; deco.add(S(.03 + r() * .03, ['#a6d07c', '#f2d9e8', '#f7e08a'][i % 3], x, 0, z, 0)); }
    deco.add(B(4.6, .02, 2.2, '#8d94a8', 0, -.03, 9.6));
    add(fuse(deco));
    for (const n in ST) add(C(.3, .34, .08, '#e9e4d6', ST[n][0], -.01, ST[n][1], 20), C(.035, .035, .5, '#3a3f55', ST[n][0] + .16, 0, ST[n][1] - .12, 6));
    // the hospital, beside stop 10
    add(G(B(1.0, .95, .8, '#ffffff'), B(1.08, .1, .88, '#c9d3e6', 0, .95, 0), B(.14, .5, .04, '#e0352a!', 0, .35, .41), B(.46, .15, .04, '#e0352a!', 0, .52, .41), B(.2, .26, .03, '#5f7ba3', 0, 0, .41)).at(4.35, 0, -.65).sc(.9));
    const buses = {}; for (const n in BUS) { const c = BUS[n].c, o = G(fuse(G(R(.82, .4, .4, c, 0, .1, 0, .09), B(.62, .15, .42, '#dff1ff', -.02, .29, 0), B(.02, .2, .32, '#dff1ff', .41, .24, 0), ...[-1, 1].flatMap(q => [-.25, .25].map(x => C(.1, .1, .08, '#161a26', x, .02, q * .2, 10).rx(PI / 2)))))); add(o); buses[n] = o; }
    // you
    const me = G(C(.12, .17, .34, '#ff4f9a', 0, 0, 0, 12), S(.16, '#f0c39b', 0, .48, 0, 2), S(.165, '#4a2e22', 0, .53, -.03, 2).sc(1, .7, 1), ...[-1, 1].map(q => S(.025, '#1c2033', q * .06, .49, .15, 1))); me.scale.setScalar(1.5); add(me);
    const taxi = car('#ffc21f', { open: false }); taxi.scale.setScalar(1.25); taxi.position.set(.75, 0, 9.3); taxi.rotation.y = -.25; add(taxi);
    const roofsign = G(B(.5, .22, .3, '#10243f', 0, 0, 0), B(.42, .14, .32, '#fff3c0!', 0, .04, 0)); roofsign.position.set(.66, 1.17, 9.3); roofsign.rotation.y = -.25; add(roofsign);
    const bd = sign('MCKINSEY COMPANY', 'Fewest buses #287', { bg: '#0b2a52', c2: '#ffffff', frame: '#f2ead8', fz: .062 }); bd.position.set(0, 2.5, 4.2); add(bd);
    // where each bus parks, and the drives it makes
    const PARK = { 1: mid(7, 4), 2: mid(9, 3), 3: mid(5, 9), 4: mid(2, 11), 5: mid(10, 1) };
    const loopFrom = n => { const L = BUS[n].L.map(i => ST[i]); return [...L, L[0]]; };
    const ride = [w(11, '2') - .1, w(11, '1') - .15, w(11, '5') - .15, s.u[11].s];
    const D_ = { 2: [[w(7, '2') - .2, [mid(9, 3), ST[3], ST[8], ST[6]], 1.2], [ride[0], [ST[6], ST[9], ST[3]], ride[1] - ride[0] - .15]],
      1: [[w(10, '1') , [mid(7, 4), ST[7], ST[8], ST[3]], 1.1], [ride[1], [ST[3], ST[4]], ride[2] - ride[1] - .15]],
      5: [[w(8, '5') - .1, [mid(10, 1), ST[1], ST[4]], 1.0], [ride[2], [ST[4], ST[12], ST[10]], 1.4]] };
    const busAt = (n, t) => { let p = [...PARK[n], PI / 2]; if (n == 1) p[2] = Math.atan2(ST[4][0] - ST[7][0], ST[4][1] - ST[7][1]); for (const [t0, path, d] of D_[n] || []) if (t >= t0) p = along(path, eio((t - t0) / d)); return p; };
    s.my = { qp, busAt, ride };
    orbit(s, [[{ t: 0 }, O([0, 2.5, 4.2], 6, 4.2, 30), 0], [{ t: 1.0 }, O([.15, .2, -.35], 57, 10.4, 14), 1.8], [{ t: qp - .45 }, O([0, 1.0, 9.3], 21, 4.5, 28), .9]], .1);
    for (const n in D_) for (const [t0] of D_[n]) s.sfx.push({ n: 'engine', t: t0, g: .22 });
    s.sfx.push({ n: 'wrong', t: w(9, 'No'), g: .35 });
    return t => {
      lens(s, t); sink(bd, t, 2.5, 4.8);
      let rider = null;
      for (const n in BUS) { const o = buses[n], p = busAt(n, t); o.position.set(p[0], .04, p[1]); o.rotation.y = p[2] - PI / 2; }
      const q = cl((t - w(2, '6') + .3) / .35); me.visible = q > 0 && t < qp - .3;
      const on = (n) => { const p = busAt(n, t); return [p[0], .56, p[1]]; }, at6 = [ST[6][0] - .12, .05, ST[6][1] + .2];
      const hop = (a, b, t0, d = .3) => { const u = cl((t - t0) / d); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + .5 * sin(PI * u), lerp(a[2], b[2], u)]; };
      let p = at6; if (t >= ride[0] - .3) p = hop(at6, on(2), ride[0] - .3); if (t >= ride[1] - .25) p = hop(on(2), on(1), ride[1] - .25, .25); if (t >= ride[2] - .25) p = hop(on(1), on(5), ride[2] - .25, .25);
      me.position.set(...p);
      const z = t >= qp - .35, man = s.P.w; man.root.visible = z; taxi.visible = z; roofsign.visible = z; if (z) man.root.position.set(-1.05, 0, 9.5);
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M_ = s.my, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - M_.qp + .45) / .25);
    if (fade <= 0) return;
    // which loops show now, and how strongly
    const L = {}; const put = (n, a) => L[n] = Math.max(L[n] || 0, a);
    if (t >= w(3, '5') - .1 && t < w(4) - .1) { const n = 1 + Math.min(4, Math.max(0, Math.floor((t - w(3, '5') + .1) / ((w(4) - w(3, '5') - .2) / 5)))); put(n, 1); }
    if (t >= w(6, 'Look') && t < w(7) - .1) { if (t >= w(6, '2') - .1) { put(2, 1); put(1, 1); } else for (const n in BUS) put(n, .55); }
    if (t >= w(7, 'That') - .1 && t < w(8) - .05) put(2, 1);
    if (t >= w(8, '5') - .15 && t < w(9) - .05) put(5, 1);
    if (t >= w(9) - .05 && t < w(10) - .05) { put(2, t < w(9, 'Bus#2') ? 1 : .35); if (t >= w(9, 'Bus#2') - .05) put(5, 1); if (t >= w(9, 'No') - .05) { put(2, 1); } }
    if (t >= w(10) && t < w(11) - .05) { put(2, .35); put(5, .35); if (t >= w(10, '1') - .1) put(1, 1); }
    if (t >= w(11) - .05 && t < s.u[12].s) { const n = t < M_.ride[1] - .2 ? 2 : t < M_.ride[2] - .2 ? 1 : 5; put(n, 1); }
    for (const n in L) { const pts = [...BUS[n].L, BUS[n].L[0]].map(i => P([ST[i][0], .06, ST[i][1]])); k.pts(pts, BUS[n].c, L[n] > .8 ? 18 : 11, { a: fade * (L[n] > .8 ? 1 : .6) }); }
    const ring = (i, c, q, rad = .5) => { if (q <= 0) return; k.pts(N(29, j => P([ST[i][0] + cos(j / 28 * TAU) * rad, .1, ST[i][1] + sin(j / 28 * TAU) * rad])), c, 9, { a: fade * q }); };
    // the stops
    const OFF = { 1: [.72, .05], 2: [.68, -.1], 3: [-.05, -.75], 4: [.72, -.15], 5: [-.68, -.1], 6: [-.5, -.68], 7: [0, .75], 8: [-.68, .3], 9: [-.62, -.4], 10: [.1, .75], 11: [.68, -.1], 12: [.72, -.1] };
    for (const n in ST) { const p = P([ST[n][0] + OFF[n][0], .2, ST[n][1] + OFF[n][1]]); k.disc(n, p[0], p[1], 36, n === '6' ? 'p' : n === '10' ? 'r' : 'w', { k: cl((t - 2.2 - n * .05) / .3), a: fade, tc: '#ffffff' }); }
    // bus numbers ride above their buses
    for (const n in BUS) { const b = M_.busAt(n, t), p = P([b[0], .5, b[1]]), lit = !Object.keys(L).length || L[n] > .8, riding = t >= M_.ride[0] - .1; const q = cl((t - w(3, '5') + .3 - n * .1) / .3); if (q > 0) card(k, [p[0], p[1] + (n === '5' ? (riding ? 4 : -38) : 50)], [[`bus ${n}`, 38]], BUS[n].c, { k: q, a: fade * (lit ? 1 : .45) }); }
    if (past('2@hospital+-.2') && t < w(4)) { const p = P([4.1, 1.2, -.9]); card(k, [p[0] - 60, p[1] - 30], [['hospital', 40]], 'r', { k: on('2@hospital', .25) }); }
    if (past('2@6+-.2') && t < w(4)) { const p = P([ST[6][0] + .1, 1.2, ST[6][1]]); card(k, [p[0] + 20, p[1] - 30], [['you', 42]], 'p', { k: on('2@6', .25) }); }
    // who goes where, up while the pause is
    if (t >= w(3, '5') - .1 && t < s.M.s) { const a = 1 - cl((t - s.M.s + .3) / .3); Object.keys(BUS).forEach((n, i) => card(k, [i < 3 ? 300 : 760, 1190 + (i % 3) * 64], [[`bus ${n}:  ${[...BUS[n].L].sort((x, y) => x - y).join('  ')}`, 40]], BUS[n].c, { k: cl((t - w(3, '5') - i * .15) / .3), a })); }
    const top = (str, c, q, z = 48) => card(k, [540, 385], [[str, z]], c, { k: q, a: fade });
    if (t >= w(6, 'share') - .1 && t < w(7) - .1) { ring(3, 'g', on('6@share', .3)); ring(8, 'g', on('6@share', .3)); top('shared stop = change here', 'g', on('6@share', .25)); }
    if (t >= w(7) - .05 && t < w(8) - .05) { ring(6, 'p', on('7@1', .3)); if (past('7@2+-.1')) top('only bus 2 at stop 6', 'r', on('7@2', .25)); }
    if (t >= w(8, 'hospital') - .1 && t < w(9) - .05) { ring(10, 'r', on('8@hospital', .3)); if (past('8@5+-.1')) top('only bus 5 at stop 10', 'b', on('8@5', .25)); }
    if (t >= w(9) && t < w(10) - .05) { const two = t >= w(9, 'Bus#2') - .05, list = two ? [[1, '1'], [4, '4'], [10, '10'], [12, '12']] : [[3, '3'], [6, '6'], [8, '8'], [9, '9']]; if (t >= w(9, 'Bus') - .05 && t < w(9, 'No') - .05) { const said = list.filter(([i, q]) => t >= w(9, q) - .05 && (two || t >= w(9, 'Bus'))); for (const [i, q] of said) ring(i, two ? '#2468d8' : '#e0453a', 1); top((two ? 'bus 5: ' : 'bus 2: ') + said.map(a => a[1]).join(' '), two ? 'b' : 'r', on('9@Bus', .25), 54); }
      if (t >= w(9, 'No') - .05) { const p = P([.1, .3, -.9]); nope(k, p[0], p[1], 48, on('9@No', .25), fade); top(past('9@enough+-.3') ? 'no shared stop: 2 isn’t enough' : 'no shared stop', 'r', on('9@No', .25)); } }
    if (t >= w(10) && t < w(11) - .05) { if (past('10@3+-.1')) ring(3, 'g', on('10@3', .25)); if (past('10@8+-.1')) ring(8, 'g', on('10@8', .25)); if (past('10@4+-.1')) ring(4, 'g', on('10@4', .25)); top(past('10@meets+-.1') ? 'bus 1 meets bus 5 at 4' : past('10@get+-.1') ? 'bus 2 → bus 1 at 3 or 8' : 'one that meets both', past('10@does+-.1') ? 'g' : 'w', on('10@need', .25)); }
    if (t >= w(11) - .05 && t < w(12, 'answer')) top(t < M_.ride[1] - .2 ? '1st: bus 2' : t < M_.ride[2] - .2 ? '2nd: bus 1' : '3rd: bus 5', t < M_.ride[1] - .2 ? 'r' : t < M_.ride[2] - .2 ? 'g' : 'b', on('11@get', .25), 56);
    if (t >= w(12, 'answer') && t < s.u[12].s) top('bus 2, bus 1, bus 5', 'n', on('12@answer', .25), 56);
  },
});
// ------------------------------------------------------------------ 334 · the calls. Seven cottages in a power cut
const H3 = { 1: [-3.4, -2.1], 2: [-3.5, 1.3], 3: [-1.35, -.35], 4: [.95, -.35], 5: [2.65, -2.1], 6: [3.85, .7], 7: [.95, 2.45] }, CALLS = [[1, 2], [2, 3], [3, 1], [3, 4], [5, 4], [6, 5], [4, 7]];
F.QQ334 = lesson({
  skin: skin('16,22,52', 1), n: 14, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Brainteasers'], mood: 'night', look: { sun: [-.55, .72, .42], key: [.6, .68, 1.0], sky: [.3, .36, .6], ground: [.2, .22, .36], bgt: [.05, .07, .2], bgb: [.2, .24, .46], bloom: .14, vig: .14, sat: 1.1, ao: .85, blur: 0 }, music: 'doc*.45', cy: [800, 900, 700], y0: 1095, rowH: 60,
  facts: [['2@7', 'people', '7', 'b'], ['3@ring', 'arrow', 'can ring', 'n']],
  cast: { a: ['s2 h:side/#e6e8ee beard:#e6e8ee t:robe/#8a4a34 l:navy f:brown nomark', -.8, 8.6, 0, { to: 'cam', arm: 'rest' }] }, acts: { 13: 'a:sad+rest', 14: 'a:flat+rest' },
  work: [['6@3', 'start at 6: {r|3 others}'], ['9@4', 'start in the loop: {n|4 others}'], ['10@Nobody', 'nobody can ring 6']], answer: ['12@loop', '1, 2 or 3'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('powercut'), qp = s.u[12].s;
    add(B(90, .5, 90, '#333f68', 0, -.54, 0)); const deco = G();
    const near = (x, z) => x > -5 && x < 5.2 && z > -3.5 && z < 3.8 || abs(x) < 3 && z > 6 && z < 11;
    for (let i = 0, n = 0; i < 1400 && n < 100; i++) { const x = (r() - .5) * 24, z = (r() - .5) * 26; if (near(x, z)) continue; deco.add(fir(x, z, .9 + r() * .8, n % 2 ? '#2c5560' : '#33615c')); n++; }
    for (let i = 0; i < 200; i++) deco.add(S(.03 + r() * .05, '#5a6c94', (r() - .5) * 13, 0, (r() - .5) * 10, 0));
    add(fuse(deco));
    const huts = {}; for (const n in H3) { const [x, z] = H3[n], c = ['#c9473a', '#3f78c9', '#2f8f6b', '#c98a2c', '#8a55b5', '#c9603a', '#d9548a'][n - 1];
      const win = [-1, 1].map(q => B(.22, .22, .03, '#28304e', q * .28, .24, .375)), roof = poly([[-.56, 0], [.56, 0], [0, .46]], .86, c, 0, .6, -.43), wall = B(.9, .6, .72, '#cdbfae'), pad = C(.78, .82, .05, '#465584', 0, -.03, .05, 24);
      const o = G(pad, wall, roof, B(.16, .32, .03, '#4a2d1c', 0, 0, .37), B(.13, .38, .13, '#8a4532', .24, .76, -.1), ...win); o.position.set(x, 0, z); o.scale.setScalar(.98); add(o); huts[n] = { win, pad, o }; }
    const dot = G(S(.17, '#ffd34d!', 0, 0, 0, 2), S(.09, '#ffffff!', 0, 0, .1, 1)); add(dot);
    // his table and the phone that never rings
    const table = G(B(1.3, .1, .9, '#8a5f3c', 0, .9, 0), ...[-1, 1].flatMap(q => [-1, 1].map(p => B(.09, .9, .09, '#6b4a30', q * .55, 0, p * .35))), R(.62, .2, .46, '#d0342a', 0, 1.0, 0, .08), C(.15, .15, .05, '#fff3df', 0, 1.2, .05, 18), R(.66, .12, .14, '#d0342a', 0, 1.27, -.15, .05), ...[-1, 1].map(q => R(.18, .16, .2, '#d0342a', q * .3, 1.22, -.15, .06)), C(.09, .12, .1, '#c9a14a', -.5, 1.0, .1, 12), S(.11, '#ffd072!', -.5, 1.24, .1, 2)); table.position.set(.75, 0, 9.0); add(table);
    const bd = sign('AKUNA CAPITAL', 'Who do you ring first #334', { bg: '#0a1430', c2: '#ffd76a', fz: .064 }); bd.position.set(0, 2.5, 4.2); add(bd);
    // the calls as they're made: [from, to, leaves, arrives]. And who is lit: [time, person] ; [time, 0] puts everybody out
    const c = (a, b, t0, t1) => [a, b, t0, Math.max(t0 + .35, t1)];
    const C_ = [c(6, 5, w(6, 'They'), w(6, '5')), c(5, 4, w(6, 'who'), w(6, '4')), c(4, 7, w(6, 'who#2'), w(6, '7')),
      c(1, 2, w(7, '1'), w(7, '2')), c(2, 3, w(7, '2#2'), w(7, '3')), c(3, 1, w(7, '3#2'), w(7, '1#2')),
      c(3, 4, w(8, 'They'), w(8, '4')), c(4, 7, w(8, 'then'), w(8, '7'))];
    const lit = [[w(6, '6'), 6], ...C_.slice(0, 3).map(x => [x[3], x[1]]), [w(7) - .1, 0], [w(7, '1'), 1], ...C_.slice(3).map(x => [x[3], x[1]]), [w(10) - .1, 0], [w(10, 'yourself') - .1, 6], [w(11) - .1, 0],
      ...[1, 2, 3, 4, 7].map((n, i) => [w(11) + i * .12, n]), [w(12) - .1, 0], [w(12, '1'), 1], [w(12, '2'), 2], [w(12, '3'), 3], [w(12, '3') + .45, 4], [w(12, '3') + .7, 7]];
    const state = t => { const on = new Set(); for (const [a, n] of lit) if (t >= a) { if (n) on.add(n); else on.clear(); } return on; };
    s.my = { qp, C_, state };
    orbit(s, [[{ t: 0 }, O([0, 2.5, 4.2], 6, 4.2, 30), 0], [{ t: 1.0 }, O([.2, .2, .15], 55, 10.2, 14), 1.8], [{ t: qp - .45 }, O([0, 1.3, 8.9], 19, 4.2, 28), .9]], .1);
    s.sfx.push({ n: 'thud', t: w(2, 'out'), g: .5 }); for (const x of C_) s.sfx.push({ n: 'ding', t: x[3], g: .25 });
    return t => {
      lens(s, t); sink(bd, t, 2.5, 4.8);
      const on = state(t), dead = t >= w(2, 'out') + .1;
      for (const n in H3) { const h = huts[n], l = on.has(+n) || !dead; h.win.forEach(m => hue(m.material, l ? '#ffd86a' : '#28304e')); hue(h.pad.material, on.has(+n) ? '#ffd86a' : '#465584'); }
      const x = C_.find(q => t >= q[2] && t < q[3]); dot.visible = !!x; if (x) { const a = H3[x[0]], b = H3[x[1]], u = eio((t - x[2]) / (x[3] - x[2])); dot.position.set(lerp(a[0], b[0], u), .35 + .5 * sin(PI * u), lerp(a[1], b[1], u)); }
      const q = t >= qp - .35, man = s.P.a; man.root.visible = q; table.visible = q; if (q) man.root.position.set(-.85, 0, 9.0);
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M_ = s.my, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - M_.qp + .45) / .25);
    if (fade <= 0) return;
    const lit = M_.state(t);
    // the arrows: who can ring who. The ones being talked about are gold, the rest dimmed
    const hot = new Set(); for (const [a, b, t0] of M_.C_) if (t >= t0 - .05) hot.add(a + '' + b);
    let talk = null;
    if (t >= w(6) && t < w(7) - .1) talk = ['65', '54', '47']; else if (t >= w(7) - .1 && t < w(8) - .1) talk = ['12', '23', '31']; else if (t >= w(8) - .1 && t < w(9)) talk = ['34', '47']; else if (t >= w(9) && t < w(10)) talk = ['12', '23', '31', '34', '47']; else if (t >= w(10) && t < w(11)) talk = []; else if (t >= w(12)) talk = ['12', '23', '31'];
    CALLS.forEach(([a, b], i) => { const q = cl((t - w(3, 'arrows') - i * .2) / .35); if (q <= 0) return; const A = P([H3[a][0], .3, H3[a][1]]), Bv = P([H3[b][0], .3, H3[b][1]]), id = a + '' + b, g = talk && talk.includes(id) && (t >= w(9) || hot.has(id)); k.arrow(lerp(A[0], Bv[0], .27), lerp(A[1], Bv[1], .27), lerp(A[0], Bv[0], .72), lerp(A[1], Bv[1], .72), g ? 'g' : '#cfdcff', g ? 17 : 11, { k: q, a: fade * (!talk || g ? 1 : .35), h: 36 }); });
    for (const n in H3) { const p = P([H3[n][0], 0, H3[n][1] + .95]); k.disc(n, p[0], p[1], 32, lit.has(+n) ? 'g' : 'b', { k: cl((t - w(2, '7') + .3 - n * .08) / .3), a: fade, tc: '#ffffff' }); }
    const top = (str, c, q, z = 50) => card(k, [540, 385], [[str, z]], c, { k: q, a: fade });
    if (t >= w(6) && t < w(7) - .1) { const n = M_.C_.slice(0, 3).filter(x => t >= x[3]).length; if (past('6@6+-.1')) top(past('6@3+-.1') ? '6 reaches 3 others' : n ? `others: ${n}` : 'start with 6', past('6@3+-.1') ? 'r' : 'g', on('6@6', .25)); }
    if (t >= w(7) - .1 && t < w(8) - .1) top(past('7@all+-.1') ? 'all 3 know' : 'a loop', past('7@all+-.1') ? 'n' : 'g', on('7@loop', .25));
    if (t >= w(8) - .1 && t < w(9)) top('3 can ring 4 too', 'g', on('8@4', .25));
    if (t >= w(9) && t < w(10) - .1) top(past('9@4+-.1') ? '4 other people' : 'the loop, and after it', past('9@4+-.1') ? 'n' : 'w', on('9@loop', .25));
    if (t >= w(10) && t < w(11) - .1) { const at = P([H3[6][0], .5, H3[6][1]]); if (past('10@6+-.1')) k.pts(N(29, j => P([H3[6][0] + cos(j / 28 * TAU) * .74, .1, H3[6][1] + sin(j / 28 * TAU) * .74])), 'r', 10, { a: fade });
      if (past('10@Nobody+-.1')) { top(past('10@yourself+-.2') ? 'only you can tell 6' : past('10@Nobody+-.1') ? 'no arrow goes to 6' : '', 'r', on('10@Nobody', .25)); }
      else if (past('10@reach+-.1')) top('reach all 7?', 'w', on('10@reach', .25));
      if (past('10@yourself+-.3')) { const q = on('10@yourself+-.3', .4), p = P([H3[6][0] + .8, .3, H3[6][1] + 2.4]); k.arrow(p[0], p[1], lerp(p[0], at[0], .62), lerp(p[1], at[1], .62), 'p', 15, { k: q, h: 38 }); card(k, [p[0] - 10, p[1] + 38], [['you', 44]], 'p', { k: q }); } }
    if (t >= w(11) && t < w(12) - .1) { for (const n of [5, 6]) { const p = P([H3[n][0] + .15, 1.3, H3[n][1]]); nope(k, p[0], p[1], 34, on('11@reach', .25), fade); } top('1 call never gets all 7', 'r', on('11@reach', .25)); }
    if (t >= w(12)) top('ring anybody in the loop', 'n', on('12@loop', .25));
  },
});
export default F;
