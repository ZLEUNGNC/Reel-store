// Poster 5: a painted cube, six stuck trains, a sliding puzzle. Swiss, four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, D, poly, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod, setRod, THREE, T, texq } from '../../core/base2.mjs'; import { lesson, orbit, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const LOOK = { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.66, .66, .66], ground: [.5, .5, .5], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .2, aor: .2, sat: 1.1 }; const F = {};
// ---- one reel's inks: k dark, a first accent, b second accent, p paper
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const inks = ({ k, a, b, p }) => { const Cc = [rgb(k), rgb(a), rgb(b), rgb(p), rgb(a).map(v => v * .68 | 0)]; let T = null; return (out, t, s) => { const w = s.W_ || 1080, h = out.length / 4 / w, n = w * h; if (!T || T.length !== n) T = new Uint8Array(n);
  for (let q = 0, i = 0; q < n; q++, i += 4) { const r = out[i], g = out[i + 1], bl = out[i + 2], l = (r * 77 + g * 150 + bl * 29) >> 8; const x = q % w, y = (q / w) | 0; T[q] = r > 80 && r > g * 1.9 && r > bl * 1.7 ? (r < 118 ? 4 : 1) : r > 130 && g > bl * 1.7 && r > bl * 1.9 ? 2 : l < 70 ? 0 : l < 122 ? ((x + y) % 12 < 6 ? 0 : 3) : 3; }
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) { const m = Cc[T[q]], c = Cc[T[x ? q - 1 : q]], d = Cc[T[y ? q - w : q]], e = Cc[T[x < w - 1 ? q + 1 : q]], f = Cc[T[y < h - 1 ? q + w : q]], i = q * 4; out[i] = (m[0] * 4 + c[0] + d[0] + e[0] + f[0]) >> 3; out[i + 1] = (m[1] * 4 + c[1] + d[1] + e[1] + f[1]) >> 3; out[i + 2] = (m[2] * 4 + c[2] + d[2] + e[2] + f[2]) >> 3; } }; };
const headText = (g, s, y, c) => small(g, s, 540, y, 42, c, { font: 'InterX', z: 34 });
const skinOf = ({ k, a, b, p }) => ({ ...SK.poster, col: { w: k, s: k, g: a, b: k, n: k, r: a, p: a }, casing: p, discS: p, discT: p,
  panel(g, x, y, w, h, kind) { g.fillStyle = kind === 'answer' || kind === 'ask' || kind === 'pin' ? a : kind === 'chip' ? k : p; if (kind === 'board') { g.fillRect(0, y, 1080, 1920 - y); g.fillStyle = k; g.fillRect(0, y, 1080, 14); return; } if (kind === 'ask' || kind === 'pin') { const f = g.fillStyle; g.fillStyle = p; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = f; } g.fillRect(x, y, w, h); if (kind === 'chip') { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y + 4, w - 8, h - 8); } },
  ansT: p, askT: p, chipW: p, pauseB: k, pauseI: p, bul: (g, q, x, y, r, on, kk, c) => { g.save(); g.globalAlpha *= kk; g.fillStyle = c || (on ? a : k); g.fillRect(x - r, y - r, r * 2, r * 2); g.font = `${r * 1.35}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = p; g.fillText(q, x, y + r * .06); g.restore(); },
  head: (g, s, y) => { g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); SK.poster.head(g, s, y); g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); headText(g, s, y, k); },
  capt: { ...SK.poster.capt, c: k, c2: a, link: a, plate: g => { g.fillStyle = p; g.fillRect(0, 1484, 1080, 436); } }, capt2: { c: p, link: '#ffffff' },
  fin: { ...SK.poster.fin, w1: p, w2: k, w3: p, bell: p, chip: p, chipT: k, chipI: k, box: p, boxT: k, go: k, back: (g, q) => { g.fillStyle = a; g.fillRect(0, 0, 1080 * eo(q), 1920); } } });
// words drawn straight on the picture
const ink = (g, str, x, y, z, c, q = 1, al = 'center') => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.font = `${z}px InterX`; g.letterSpacing = `${-.035 * z}px`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, 0, z * .03); g.letterSpacing = '0px'; g.restore(); };
const box = (g, x, y, w, h, fill, line, q = 1) => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.fillStyle = fill; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = line; g.lineWidth = 8; g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); };
const max0 = v => Math.max(0, v);
// the firm's sign: upright facing us when the camera starts level, lying flat when it starts overhead. Lifts off the top
const signOn0 = (s, firm, title, x, z, flat, y = 0) => { const sg = plate(firm, title, 8.6, 4.6, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .09, tf: 'InterX', lw: .72, ly: .4, d: .1 }); const o = G(flat ? sg.rx(-PI / 2) : sg); s.add(o); s.bnr = t => { const k = ei((t - 1.15) / 1.0); o.position.set(x, flat ? 2.6 : y, flat ? z - 16 * k : 6.5); if (!flat) o.position.y = y + 15 * k; o.visible = k < 1; }; };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
const top = (h, at = [0, 0, 0]) => ({ at, az: 0, el: 89.9, fov: 7, h }), tilt = (h, el, at, az = 0, fov = 30) => ({ at, az, el, h, fov });
// a flat shape lying on the ground: points are [x, z], y is its underside
const lay = (pts, y, h, c) => poly(pts.map(p => [p[0], -p[1]]), h, c).rx(-PI / 2).at(0, y + h / 2, 0);
const ring = (pts, y, r, c) => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return rod([p[0], y, p[1]], [q[0], y, q[1]], r, c); });
// turn something about the upright line through (x, z)
const turn = (o, x, z, a, y = 0, dx = 0, dz = 0) => { o.rotation.y = a; o.position.set(x - (x * cos(a) + z * sin(a)) + dx, y, z - (-x * sin(a) + z * cos(a)) + dz); };
const mean = P_ => P_.reduce((a, p) => [a[0] + p[0] / P_.length, a[1] + p[1] / P_.length], [0, 0]);
// ------------------------------------------------------------------ 494 · the painted cube. A painter's bench: the cube is painted, comes apart, and the two kinds of little cube are pulled away from each other
const I494 = { k: '#241a3a', a: '#e8392b', b: '#f4b400', p: '#e6f2ee' };
// one little cube: a black core with a tile on the three faces we see. col = what each face shows
const little = sz => { const t = sz * .84, core = B(sz * .94, sz * .94, sz * .94, BLK, 0, -sz * .47, 0); const face = (w, h, d, x, y, z) => { const a = B(w, h, d, WHT, x, y - h / 2, z), b = B(w, h, d, RED, x, y - h / 2, z); return [a, b]; }; const F_ = [face(.02, t, t, sz * .48, 0, 0), face(t, .02, t, 0, sz * .48, 0), face(t, t, .02, 0, 0, sz * .48)]; const o = G(core, ...F_.flat()); o.red = v => F_.forEach(([a, b], i) => { a.visible = !v[i]; b.visible = !!v[i]; }); return o; };
// a whole cube n wide, 5 units across whatever n is
const bigCube = n => { const c = 5 / n, L = []; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) { const o = little(c * .99), e = [x, y, z].map(v => v === 0 || v === n - 1), k = e.filter(Boolean).length, mid = (n - 1) / 2; const out = [x === n - 1, y === n - 1, z === n - 1]; const dir = [x, y, z].map((v, i) => e[i] ? (v ? 1 : -1) : 0); o.q = { x, y, z, k, dir, out, p: [(x - mid) * c, (y - mid) * c, (z - mid) * c] }; L.push(o); } const g = G(...L); g.L = L; g.n = n; g.c = c; return g; };
F.QQ494 = lesson({
  skin: skinOf(I494), n: 13, ask: 4, feats: ['Brainteasers', 'Mental maths', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I494), music: 'lofi*.5', cy: [760, 930, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@paint', '', 'painted outside', 'r'], ['3@one', 'some:', '1 side'], ['3@inside', 'inside:', 'none'], ['4@same', '', 'same number of each', 'r']],
  cast: { a: ['s1 h:side/black t:apron/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'a:flat+rest', 12: 'a:smug+present', 13: 'a:happy+present' },
  work: [['6@2', 'clean ones: {r|2} less each way'], ['8@27', 'inside 3: 27 clean,', '8@54', ' {r|54} one side'], ['9@36', 'inside 6: {r|216} and {r|216}'], ['10@8', '1 + 6 + 1 = {r|8}']], answer: ['11@8', '8 \u00d7 8 \u00d7 8'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const A = bigCube(5), Z8 = bigCube(8); s.add(A, Z8);
    // the bench it stands on, a tin of paint and the brush that does the painting
    s.add(B(12.5, .3, 9, YEL, 0, -4.9, 0), B(13, .25, 9.4, BLK, 0, -5.16, 0));
    const tin = G(C(.75, .75, 1.3, BLK, 0, 0, 0, 24), C(.8, .8, .5, RED, 0, .4, 0, 24), C(.66, .66, .06, RED, 0, 1.3, 0, 24)); tin.position.set(-4.4, -4.6, 2.4); s.add(tin);
    const brush = G(R(1.7, .55, .45, RED, 0, 0, 0, .1), B(1.75, .4, .5, BLK, 0, .55, 0), R(.34, 2.1, .3, YEL, 0, .95, 0, .12)); s.add(brush);
    const small_ = little(1); small_.red([0, 0, 0]); s.add(small_); const brush2 = brush.clone(); s.add(brush2);
    const X = s.X = { paint: w(2, 'paint') - .25, cut: w(2, 'cut') - .15, one: w(3, 'one') - .25, inner: w(3, 'inside') - .3, ask: s.u[3].s, again: s.u[5].s - .1, shell: w(6, 'smaller') - .3, less: w(6, '2') - .1, sit: w(7, 'sit') - .25, say: w(8, '3') - .1, c27: w(8, '27') - .1, six: w(8, '6') - .1, nine: w(8, '9') - .1, c54: w(8, '54') - .1, big: w(9, 'bigger') - .2, wide: w(9, '6') - .1, layers: w(9, 'layers') - .2, L36: w(9, '36') - .1, faces: w(9, 'faces') - .2, F36: w(9, '36#2') - .1, six2: w(10, '6') - .1, add: w(10, '1') - .2, eight: w(10, '8') - .1, ans: w(11, '8') - .1, quip: s.u[11].s - .6 };
    s.sfx.push({ n: 'swish', t: X.paint, g: .5 }, { n: 'swish', t: X.paint + .5, g: .4 }, { n: 'slide', t: X.cut, g: .5 }, { n: 'pop', t: X.one, g: .4 }, { n: 'pop', t: X.inner, g: .4 }, { n: 'whoosh', t: X.shell, g: .4 }, { n: 'click', t: X.sit, g: .5 }, ...N(6, i => ({ n: 'click', t: X.six + i * .1, g: .35 })), { n: 'whoosh', t: X.big, g: .4 }, ...N(6, i => ({ n: 'click', t: X.layers + i * .1, g: .35 })), { n: 'slide', t: X.add, g: .4 }, { n: 'thud', t: X.eight, g: .4 });
    signOn0(s, 'POINT72', 'Painted cube #494', 0, 0, 0);
    const iso = (h, at = [0, -.3, 0], el = 27, az = 33) => ({ at, az, el, h, fov: 14 });
    orbit(s, [[{ t: 0 }, { at: [0, 0, 0], az: 0, el: 0, h: 17, fov: 7 }, 0], [{ t: 1.2 }, iso(17.5, [0, -.3, 0], 12, 14), 1.5], [{ t: X.cut }, iso(22), 1.3], [{ t: X.ask - .2 }, iso(23), 1], [{ t: X.shell }, iso(26), 1], [{ t: X.big - .1 }, iso(22), .8], [{ t: X.layers }, iso(25), .8], [{ t: X.add - .5 }, iso(23, [0, -1.2, 0]), .9], [{ t: X.quip }, iso(22, [1.6, -1.5, 0], 16, 14), 1]], .1);
    const man = guest(s, 'a', { from: 'right', x: 815, y: 640, h: 290, yaw: -.35, keep: 1 }); paint(s, 'a', WHT);
    const pb = G(B(.09, .09, .05, RED, 0, -.04, 0), B(.1, .05, .06, BLK, 0, .05, 0), B(.03, .17, .03, YEL, 0, .1, 0)); pb.position.set(0, .03, .08); pb.rz(.5); pb.scale.setScalar(1.8); pb.in(s.P.a.arms[1].grip);
    return t => { man(t);
      const big = t >= X.big + .25 && t < X.quip + 99; A.visible = !big; Z8.visible = big;
      // the 5 wide one. painted by a sweep from the left, then cut apart
      const sweep = lerp(-3.4, 3.4, cl((t - X.paint) / 1.5)); const cut = eio((t - X.cut) / .6), one = eio((t - X.one) / .5) * (1 - eio((t - X.ask) / .5)), inn = eio((t - X.inner) / .6) * (1 - eio((t - X.ask) / .5)), shell = eio((t - X.shell) / .7), sit = eio((t - X.sit) / .7);
      A.L.forEach(o => { const q = o.q, painted = q.p[0] < sweep; let red = q.out.map(v => v && painted); let gap = 1 + .24 * cut - .14 * eio((t - X.again) / .5); let push = 0; const cat = t >= X.inner - .1 && t < X.ask + .2 || t >= X.shell; if (cat && q.k === 1) red = [1, 1, 1]; if (cat && q.k === 0) red = [0, 0, 0];
        let vis = true; push = one * (q.k === 1 ? 1.15 : 0) + inn * (q.k === 1 ? .45 : q.k > 1 ? 2.4 : 0); if (inn > .9 && q.k > 1) vis = false;
        if (t >= X.shell) { push = q.k === 1 ? lerp(1.7, 1.3, sit) * shell : q.k > 1 ? shell * 4 : 0; if (q.k > 1 && shell > .75) vis = false; }
        const d = q.dir, p = q.p.map((v, i) => v * gap + d[i] * push); o.position.set(...p); o.visible = vis; o.red(red); });
      // the 8 wide one. first only the plates and the middle, the middle falls into 6 layers, then the whole cube comes back
      if (big) { const grow = back(cl((t - X.big - .25) / .5)); Z8.scale.setScalar(lerp(.6, 1, grow)); const lay_ = eio((t - X.layers) / .5) * (1 - eio((t - X.faces) / .5)), whole = eio((t - X.add) / 1); Z8.L.forEach(o => { const q = o.q; o.visible = q.k < 2 || whole > .05; const red = q.k === 0 ? [0, 0, 0] : whole > .6 ? q.out : [1, 1, 1]; o.red(red); let gap = lerp(1.04, 1, whole); const d = q.dir, push = q.k === 1 ? lerp(1.3, 0, whole) : q.k > 1 ? (1 - whole) * 3.5 : 0; const p = q.p.map((v, i) => v * gap + d[i] * push); if (q.k === 0) p[1] += (q.y - 3.5) * .42 * lay_; if (q.k === 1) { const f = lay_; d.forEach((v, i) => p[i] += v * 1.1 * f); } o.position.set(...p); }); }
      // the brush goes down the front while it paints
      const bk = cl((t - X.paint) / 1.5); brush.visible = t > 1.2 && t < X.cut + .3; brush.position.set(sweep - .2, lerp(2.4, -2.6, abs((bk * 2) % 2 - 1)) - .6, 3.2 + (t < X.paint ? 0 : 0)); brush.rotation.z = .25 * sin(t * 6) * (bk > 0 && bk < 1 ? 1 : .2); if (t < X.paint) brush.position.set(-4, -1.5 + .1 * sin(t * 3), 3);
      brush2.visible = false; small_.visible = t > X.quip + .2; small_.position.set(1.9, -3.5 + 2 * (1 - eo((t - X.quip - .2) / .5)), 3.4); small_.scale.setScalar(1.5); small_.rotation.y = .1 * sin(t * 2); small_.red([0, 0, 0]); };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, X = s.X; const tag = (str, p, c, t0, o = {}) => { if (t > t0) k.tag(str, p, c, { k: cl((t - t0) / .25), ...o }); };
    const fade = X.quip;
    if (t > X.one && t < X.ask) tag('1 side painted', [0, 4.6, 0], 'r', X.one + .2, { z: 56 });
    if (t > X.inner + .3 && t < X.ask) tag('inside: no paint', [0, -3.4, 3], 'w', X.inner + .3, { z: 56 });
    if (past(4) && t < X.again) { k.dim([-3.15, -2.9, 3.1], [-3.15, 2.9, 3.1], '? wide', 'w', { k: on(4, .5), z: 66, w: 10, dx: 30 }); tag('1 side  =  none ?', [0, 4.5, 0], 'r', at('4@same'), { z: 58 }); }
    if (t > X.less && t < X.sit) { k.dim([-3.1, -3.2, 3.2], [3.1, -3.2, 3.2], '', 'w', { k: cl((t - X.less) / .4), w: 9 }); tag('inside = big \u2212 2', [0, 3.3, 0], 'r', X.less + .1, { z: 60 }); }
    if (t > X.sit + .5 && t < X.say) tag('on its 6 faces', [540, 372], 'r', X.sit + .5, { z: 56 });
    // counts: the middle against the six plates
    if (t > X.say && t < X.c27) tag('3 wide', [0, .7, 1.9], 'w', X.say, { z: 60 });
    const PL = [[0, 3.4, 0], [0, -1.7, 3.6], [3.6, 0, 0], [-3.6, 0, 0], [0, -3.4, 0], [0, 0, -3.6]];
    if (t > X.c27 && t < X.big) tag('27', [0, .8, 1.9], 'w', X.c27, { z: 110 });
    if (t > X.nine && t < X.big) PL.forEach((p, i) => tag('9', p, 'r', X.nine + i * .07, { z: 72 }));
    if (t > X.c54 && t < X.big) { tag('clean 27', [290, 372], 'w', X.c54, { z: 54 }); tag('1 side 54', [790, 372], 'r', X.c54, { z: 54 }); }
    if (t > X.wide && t < X.layers) tag('6 wide', [0, 0, 2.3], 'w', X.wide, { z: 80 });
    if (t > X.L36 && t < X.faces) N(6, i => tag('36', [-3.3, (i - 2.5) * 1.05, 1.9], 'w', X.L36 + i * .08, { z: 58 }));
    if (t > X.faces + .3 && t < X.add) { const PL8 = [[0, 3.5, 0], [0, 0, 3.6], [3.6, 0, 0], [-3.6, 0, 0], [0, -3.5, 0], [0, 0, -3.6]]; PL8.forEach((p, i) => tag('36', p, 'r', X.F36 + i * .07, { z: 70 })); if (t > X.F36 + .5) { tag('clean 216', [290, 372], 'w', X.F36 + .5, { z: 54 }); tag('1 side 216', [790, 372], 'r', X.F36 + .5, { z: 54 }); } }
    if (t > X.six2 && t < X.add) tag('same!', [0, 0, 2.3], 'w', X.six2, { z: 90 });
    const edge = [[-2.55, -2.95, 2.75], [2.55, -2.95, 2.75]], top_ = edge.map(p => [p[0], 2.7, p[2]]);
    if (t > X.add + .5 && t < X.ans) { const u = 5 / 8; k.dim(top_[0], [-2.5 + u, 2.7, 2.75], '', 'r', { k: cl((t - X.add - .5) / .3), w: 12 }); k.dim([-2.5 + u, 2.7, 2.75], [2.5 - u, 2.7, 2.75], '6', 'w', { k: cl((t - X.add - .7) / .3), z: 66, dy: 62, w: 9 }); k.dim([2.5 - u, 2.7, 2.75], top_[1], '', 'r', { k: cl((t - X.add - .9) / .3), w: 12 }); tag('+1', [-2.3, 2.7, 2.75], 'r', X.add + .6, { z: 56, dy: 62 }); tag('+1', [2.3, 2.7, 2.75], 'r', X.add + 1, { z: 56, dy: 62 }); if (t > X.eight) tag('8 wide', [540, 372], 'r', X.eight, { z: 76 }); }
    if (t > X.ans && t < fade) { k.dim(edge[0], edge[1], '8', 'r', { k: cl((t - X.ans) / .3), z: 72, dy: 50, w: 10 }); k.dim([2.75, -2.95, 2.55], [2.75, -2.95, -2.55], '8', 'r', { k: cl((t - X.ans - .25) / .3), z: 72, dx: 60, dy: 30, w: 10 }); k.dim([-2.85, -2.5, 2.7], [-2.85, 2.5, 2.7], '8', 'r', { k: cl((t - X.ans - .5) / .3), z: 72, dx: -55, w: 10 }); }
  },
});
// ------------------------------------------------------------------ 221 · six stuck trains, seen from above the yard. Flat arrows on the ground say who waits for whom; a finger-post marker walks round the loop
const I221 = { k: '#10233f', a: '#d4322c', b: '#f2a900', p: '#ece7f6' };
const AT221 = { 1: [-2.7, -3], 3: [2.7, -3], 5: [2.7, .2], 2: [-2.7, .2], 4: [-2.7, 3.1], 6: [2.7, 3.1] }, WAIT = { 1: 3, 2: 1, 3: 5, 4: 2, 5: 2, 6: 4 };
// an engine lying along +x, seen from above
const engine = () => G(R(2.1, .2, 1.2, BLK, 0, 0, 0, .1), R(1.9, .55, .96, RED, -.02, .2, 0, .14), R(.62, .42, 1.04, YEL, .5, .72, 0, .1), B(.1, .1, .66, WHT, .95, .62, 0), C(.17, .2, .3, BLK, -.72, .75, 0, 16), ...[-.6, 0, .6].flatMap(x => [-.62, .62].map(z => C(.21, .21, .12, BLK, x, .02, z - .06, 14).rx(PI / 2))));
const arrowFlat = (len, col) => G(lay([[-len / 2, -.17], [len / 2 - .55, -.17], [len / 2 - .55, -.48], [len / 2, 0], [len / 2 - .55, .48], [len / 2 - .55, .17], [-len / 2, .17]], 0, .1, col));
F.QQ221 = lesson({
  skin: skinOf(I221), n: 13, ask: 4, feats: ['Logic games', 'Brainteasers', 'Timed OA prep'], mood: 'day', look: LOOK, post: inks(I221), music: 'quirky*.45', cy: [790, 920, 638], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@6', '', '6 trains', 'r'], ['2@waiting', '', 'each one waits'], ['3@arrow', 'arrow:', 'waits for', 'r']],
  cast: { c: ['s1 h:bun/black hat:police/red t:suit/red/white/black l:black f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 12: 'c:smug+present', 13: 'c:happy+present' },
  work: [['7@3', '1 \u2192 3', '7@5', ' \u2192 5', '7@2', ' \u2192 2', '7@1#2', ' \u2192 {r|1}'], ['8@4', 'a loop of 4: nobody can start'], ['9@4', '4 \u2192 2, stuck in the loop'], ['10@6', '6 \u2192 4, stuck too']], answer: ['11@6', 'all 6 of them'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const X = s.X = { in_: w(2, '6') - .35, waitT: w(2, 'waiting') - .1, arr: w(3, 'arrow') - .2, pick: w(6, 'train') - .2, one: w(6, '1') - .15, h1: w(7, '3') - .2, h2: w(7, '5') - .2, h3: w(7, '2') - .2, h4: w(7, '1#2') - .2, back: w(8, 'back') - .1, four: w(8, '4') - .1, none: w(8, 'nobody') - .1, other: w(9, '2') - .15, f4: w(9, '4') - .15, stuck: w(9, 'stuck') - .1, six: w(10, '6') - .15, all: w(11, '6') - .1, ever: w(11, 'forever') - .15, quip: s.u[11].s - .6 };
    // the yard: platforms under each train, sleepers along the ways, a round station clock in the middle of the loop
    s.add(B(60, .2, 60, WHT, 0, -.32, 0));
    const trains = [1, 2, 3, 4, 5, 6].map(i => { const [x, z] = AT221[i], [tx, tz] = AT221[WAIT[i]], a = Math.atan2(-(tz - z), tx - x); const pad = G(R(2.6, .12, 1.75, BLK, 0, -.13, 0, .06), ...N(7, j => B(.16, .03, 1.62, WHT, -1.05 + j * .35, -.02, 0))); pad.position.set(x, 0, z); pad.rotation.y = a; const o = engine(); o.rotation.y = a; const lamp_ = G(C(.3, .34, .16, BLK, 0, 0, 0, 18)), red = C(.21, .21, .12, RED, 0, .14, 0, 18), off = C(.21, .21, .12, WHT, 0, .14, 0, 18); lamp_.add(red, off); const side = x < 0 ? -1 : 1; lamp_.position.set(x + side * 1.5, 0, z - .8); s.add(pad, o, lamp_); return { i, x, z, a, o, red, off, pad }; });
    const arrows = [1, 2, 3, 4, 5, 6].map(i => { const [x, z] = AT221[i], [tx, tz] = AT221[WAIT[i]], d = Math.hypot(tx - x, tz - z), a = Math.atan2(-(tz - z), tx - x); const len = d - (abs(tz - z) < .1 ? 2.55 : 1.55); const g = G(arrowFlat(len, BLK), arrowFlat(len, RED)); g.position.set((x + tx) / 2, .02, (z + tz) / 2); g.rotation.y = a; s.add(g); return { i, g, len, x: (x + tx) / 2, z: (z + tz) / 2, a }; });
    const clock = G(C(1.05, 1.05, .18, BLK, 0, -.1, 0, 36), C(.9, .9, .06, WHT, 0, .08, 0, 36), ...N(12, i => B(.08, .05, .2, BLK, 0, .12, 0).at(.72 * sin(i * TAU / 12), .12, -.72 * cos(i * TAU / 12)).ry(-i * TAU / 12))); const hand = (l, wd) => { const h = G(B(wd, .06, l, BLK, 0, 0, -l / 2)); h.position.y = .18; clock.add(h); return h; }; const hm = hand(.68, .09), hh = hand(.45, .14); clock.position.set(0, 0, -1.4); s.add(clock);
    // the marker that follows the arrows: a ring round one train
    const ring_ = G(T(1.45, .13, BLK, 0, 0, 0, 40).rx(PI / 2), T(1.45, .08, YEL, 0, .08, 0, 40).rx(PI / 2)); s.add(ring_);
    s.sfx.push({ n: 'train', t: X.in_, g: .4 }, { n: 'horn', t: X.waitT, g: .3 }, ...N(6, i => ({ n: 'click', t: X.arr + i * .13, g: .35 })), ...[X.one, X.h1, X.h2, X.h3, X.h4].map(t => ({ n: 'pop', t, g: .5 })), { n: 'wrong', t: X.none, g: .3 }, { n: 'pop', t: X.f4, g: .4 }, { n: 'pop', t: X.six, g: .4 }, { n: 'thud', t: X.all, g: .45 });
    signOn0(s, 'JPMORGAN CHASE', 'Nobody can move #221', 0, 0, 1);
    orbit(s, [[{ t: 0 }, { at: [0, 0, 0], az: 0, el: 89.9, h: 17, fov: 7 }, 0], [{ t: 1.2 }, top(17.6, [0, 0, 0]), 1], [{ t: X.arr }, top(19.5, [0, 0, 0]), 1], [{ t: s.wt(6) - .3 }, top(23.5, [0, 0, .05]), 1], [{ t: X.quip }, tilt(23.5, 58, [1.2, 0, -.4]), 1.1]], .08);
    const man = guest(s, 'c', { from: 'right', x: 885, y: 655, h: 290, yaw: -.3, keep: 1 }); paint(s, 'c', WHT);
    const mic = G(C(.028, .06, .17, RED, 0, 0, 0, 14), C(.065, .065, .03, BLK, 0, .17, 0, 14), C(.018, .018, .06, BLK, 0, -.05, 0, 8)); mic.position.set(0, -.02, .06); mic.rz(.8); mic.scale.setScalar(1.6); mic.in(s.P.c.arms[1].grip);
    return t => { man(t);
      trains.forEach((q, j) => { const e = eo((t - X.in_ - j * .09) / .7); q.o.visible = e > 0; let go = 0; const bump = (t0, d = .5) => { const k = (t - t0) / d; if (k > 0 && k < 1) go += .28 * sin(PI * k * 2) * (1 - k); };
          bump(X.waitT + j * .05); if ([1, 2, 3, 5].includes(q.i)) bump(X.none, .7); if (q.i === 4) bump(X.stuck, .7); if (q.i === 6) bump(X.six + .4, .7); bump(X.all, .8);
          const d = -(1 - e) * 9 + go; q.o.position.set(q.x + cos(q.a) * d, .05, q.z - sin(q.a) * d); const on_ = t > X.waitT + j * .06; q.red.visible = on_; q.off.visible = !on_; });
      const lit = { 1: X.h1, 3: X.h2, 5: X.h3, 2: X.h4, 4: X.f4, 6: X.six };
      arrows.forEach((q, j) => { const e = back(cl((t - X.arr - j * .13) / .35)); q.g.visible = t > X.arr + j * .13; q.g.scale.set(Math.max(.01, e), 1, 1); const hot = t >= lit[q.i]; q.g.children[0].visible = !hot; q.g.children[1].visible = hot; const pulse = t > X.back && t < X.other && [1, 2, 3, 5].includes(q.i) ? .2 * abs(sin((t - X.back) * 5)) : 0; q.g.scale.z = 1 + pulse + (hot ? .15 : 0); });
      const stops = [[X.one, 1], [X.h1, 3], [X.h2, 5], [X.h3, 2], [X.h4, 1], [X.f4, 4], [X.six, 6]]; let i = -1; stops.forEach(([a], j) => { if (t >= a) i = j; }); ring_.visible = t > X.pick && t < X.all; if (ring_.visible) { let p, lift = 0; if (i < 0) p = AT221[[1, 3, 5, 2, 4, 6][Math.floor((t - X.pick) * 8) % 6]]; else { const b = AT221[stops[i][1]], a = i ? AT221[stops[i - 1][1]] : b, k = eio((t - stops[i][0]) / .35); p = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; lift = sin(PI * k); } ring_.position.set(p[0], 1.1 + lift, p[1]); }
      const fast = max0(t - X.ever); hm.rotation.y = -(t * .4 + fast * 9); hh.rotation.y = -(t * .03 + fast * 1.5 + 1); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I221;
    [1, 2, 3, 4, 5, 6].forEach((i, j) => { const q = cl((t - X.in_ - j * .09 - .6) / .25); if (q <= 0 || (t > X.quip && i > 4)) return; const [x, z] = AT221[i], v = P([x, 1.2, z]); const hot = t > ({ 1: X.one, 3: X.h1, 5: X.h2, 2: X.h3, 4: X.f4, 6: X.six })[i]; k.disc(String(i), v[0], v[1], 46, hot ? I.b : I.p, { k: q, tc: I.k }); });
    if (past(4) && t < s.wt(6)) { const v = P([0, .3, 1.8]); ink(g, '?', v[0], v[1], 190, I.a, on(4, .3)); }
    if (t > X.four && t < X.quip) { const v = P([0, .3, -1.4]); if (t < X.other) k.tag('a loop', [v[0], v[1]], 'r', { k: cl((t - X.four) / .25), z: 58 }); }
    if (t > X.back && t < X.four) { const v = P([-2.7, 1, -3]); k.tag('back again', [v[0] + 110, v[1] + 105], 'r', { k: cl((t - X.back) / .25), z: 50 }); }
    const crossAt = (i, t0) => { if (t > t0 && t < X.quip) { const [x, z] = AT221[i], v = P([x, 1.3, z]); k.cross(v[0], v[1], 82, I.p, cl((t - t0) / .3), 30); k.cross(v[0], v[1], 82, 'k' === 'k' ? I.k : I.k, cl((t - t0) / .3), 14); } };
    if (t > X.all) [1, 3, 5, 2, 4, 6].forEach((i, j) => crossAt(i, X.all + j * .1));
    if (t > X.ever && t < X.quip) { const v = P([0, .3, 1.8]); k.tag('forever', v, 'r', { k: cl((t - X.ever) / .25), z: 76 }); }
  },
});
// ------------------------------------------------------------------ 10 · fifteen and fourteen. A giant slider on a table. The tiles slide, the board under them turns out to be a chessboard, and the gap is counted
const I10 = { k: '#221a14', a: '#1456c8', b: '#ff7a2b', p: '#f8efda' };
const TS = 1.6, PX = c => (c - 1.5) * TS;
const face = (n, bg, fg) => texq(1.4, 1.4, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.font = `${H * .66}px InterX`; g.letterSpacing = `${-H * .03}px`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg; g.fillText(String(n), W / 2, H * .53); g.letterSpacing = '0px'; }, 0, 0, 0, 0, { res: 230, glow: 1 }).rx(-PI / 2);
const tile = n => { const body = R(1.46, .42, 1.46, BLK, 0, 0, 0, .08), A = face(n, WHT, BLK), Bf = face(n, RED, WHT), Cf = face(n, YEL, BLK); for (const f of [A, Bf, Cf]) f.position.y = .43; const o = G(body, A, Bf, Cf); o.show_ = k => { A.visible = k === 0; Bf.visible = k === 1; Cf.visible = k === 2; }; o.show_(0); return o; };
F.QQ10 = lesson({
  skin: skinOf(I10), n: 12, ask: 3, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I10), music: 'heist*.4', cy: [800, 960, 645], y0: 978, rowZ: 44, rowH: 60, ansH: 84,
  facts: [['2@14', '', '14 and 15 swapped', 'r'], ['3@order', '', 'slide them back?']],
  cast: { r: ['s1 h:curly/black t:shirt/red l:black f:black nomark beard:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'r:flat+rest', 11: 'r:smug+present', 12: 'r:happy+present' },
  work: [['5@swaps', 'each slide = 1 swap'], ['7@even', 'gap goes home: {r|even} swaps'], ['8@odd', '14 \u2194 15 is 1 swap: {r|odd}'], ['9@never', 'even is never odd']], answer: ['10@impossible', 'no, it\u2019s impossible'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const X = s.X = { show: w(2, 'sliding') - .4, right: w(2, 'right') - .2, f14: w(2, '14') - .15, f15: w(2, '15') - .15, ask: w(3, 'slide') - .1, gapq: w(5, 'gap') - .2, count: w(5, 'count') - .15, board: w(6, 'chessboard') - .5, every: w(6, 'Every') - .05, other: w(6, 'other') - .2, home: Math.max(w(7, 'gap') - .2, w(6, 'other') + 1.7), start: w(7, 'started') - .2, takes: w(7, 'even') - 1.1, even: w(7, 'even') - .1, want: w(8, 'swap') - .2, one: w(8, '1') - .15, odd: w(8, 'odd') - .15, never: w(9, 'even') - .1, no: w(10, 'no') - .1, quip: s.u[10].s - .6, spoon: w(11, 'spoon') - .5 };
    // table, tray, and the chessboard hidden under the tiles
    s.add(B(60, .2, 60, WHT, 0, -1, 0), R(7.5, .55, 7.5, BLK, 0, -.8, 0, .2), ...[-1, 1].flatMap(q => [R(.45, .55, 7.5, RED, q * 3.55, -.3, 0, .12), R(7.5, .55, .45, RED, 0, -.3, q * 3.55, .12)]));
    const squares = N(16, i => { const r = i / 4 | 0, c = i % 4; const o = B(TS - .02, .06, TS - .02, (r + c) % 2 ? YEL : RED, PX(c), -.25, PX(r)); s.add(o); return o; });
    // start: 1..13, then 15, 14, gap. each tile: where it is (row, col)
    const ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14]; const tiles = {}; ORDER.forEach((n, i) => { const o = tile(n); s.add(o); tiles[n] = o; }); const home = n => { const i = ORDER.indexOf(n); return [i / 4 | 0, i % 4]; };
    // moves: the tile n slides into the gap at time t. Each one is undone later, so the board is as it was when the argument needs it
    const mv = []; const seq = (t0, names, step) => names.forEach((n, i) => mv.push({ n, t: t0 + i * step }));
    const askEnd = s.u[3].s - .2; seq(X.ask, [14, 15, 15, 14], Math.max(.4, (askEnd - X.ask) / 4));
    // line 5: three slides to count, taken back before the board appears
    seq(X.count, [14, 15, 13], .42); seq(X.count + 1.5, [13, 15, 14], .16);
    seq(X.every + .25, [14], 1); seq(X.other + .2, [15], 1); seq(X.other + .95, [15, 14], .28);
    // the gap walks a loop and comes home: up, left, down, right
    const loop = [12, 11, 14, 12]; const t7 = X.home - .1, step = Math.min(1, Math.max(.45, (X.even - t7 - .3) / 4)); seq(t7, loop, step); seq(X.want - .7, [12, 14, 11, 12], .12); s.loop = { t7, step };
    mv.sort((a, b) => a.t - b.t); 
    // where everything is after each move
    let pos = {}, gap = [3, 3]; ORDER.forEach(n => pos[n] = home(n)); const snaps = [{ t: -1, pos: { ...pos }, gap }]; for (const m of mv) { const from = pos[m.n]; if (abs(from[0] - gap[0]) + abs(from[1] - gap[1]) !== 1) throw new Error('10: tile ' + m.n + ' is not next to the gap'); pos = { ...pos, [m.n]: gap }; gap = from; snaps.push({ t: m.t, pos, gap, n: m.n }); }
    s.snaps = snaps; s.gapAt = t => { let i = 0; while (i + 1 < snaps.length && t >= snaps[i + 1].t) i++; const a = snaps[Math.max(0, i - 1)].gap, b = snaps[i].gap, k = i ? eio((t - snaps[i].t) / Math.min(.3, .9 * ((snaps[i + 1]?.t ?? 1e9) - snaps[i].t))) : 1; return { i, rc: [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], at: b }; };
    mv.forEach(m => s.sfx.push({ n: 'slide', t: m.t, g: .25 })); s.sfx.push({ n: 'pop', t: X.f14, g: .45 }, { n: 'pop', t: X.f15, g: .45 }, { n: 'whoosh', t: X.board, g: .35 }, { n: 'swoop', t: X.want, g: .4 }, { n: 'wrong', t: X.never, g: .3 }, { n: 'thud', t: X.no, g: .5 }, { n: 'pop', t: X.spoon + .3, g: .6 }, { n: 'pop', t: X.spoon + .65, g: .6 });
    signOn0(s, 'OPTIVER', 'Fifteen and fourteen #10', 0, 0, 1.4);
    orbit(s, [[{ t: 0 }, { at: [0, 0, 0], az: 0, el: 89.9, h: 17, fov: 7 }, 0], [{ t: 1.2 }, tilt(17, 72, [0, 0, .2], 0, 14), 1.3], [{ t: s.u[3].s - .3 }, tilt(17.5, 74, [0, 0, 0], 0, 14), 1], [{ t: s.wt(5) - .3 }, tilt(23.5, 74, [0, 0, -.35], 0, 14), 1], [{ t: X.quip }, tilt(23, 50, [1.3, 0, .8], 0, 22), 1.1]], .08);
    const man = guest(s, 'r', { from: 'right', x: 850, y: 640, h: 290, yaw: -.3, keep: 1 }); paint(s, 'r', WHT);
    const spoon = G(S(.075, BLK, 0, .34, -.012, 2).sc(1, 1.45, .4), S(.058, YEL, 0, .34, .012, 2).sc(1, 1.45, .4), B(.04, .3, .03, BLK, 0, .0, 0)); s.add(spoon);
    return t => { man(t); spoon.visible = t >= s.gst + .3; if (spoon.visible) { const pry = sin(PI * cl((t - X.spoon - .2) / .5)) + sin(PI * cl((t - X.spoon - .55) / .5)); place(s, t, spoon, { x: 610, y: 790 - 30 * pry, h: 420, up: .2, roll: 2.15 - .45 * pry, near: .45 }); } const { i } = s.gapAt(t), now = s.snaps[i], before = s.snaps[Math.max(0, i - 1)]; const k = i ? eio((t - now.t) / Math.min(.3, .9 * ((s.snaps[i + 1]?.t ?? 1e9) - now.t))) : 1;
      const board = t > X.board && t < X.quip + .2;
      ORDER.forEach((n, j) => { const o = tiles[n]; const a = before.pos[n], b = now.pos[n]; let x = PX(lerp(a[1], b[1], k)), z = PX(lerp(a[0], b[0], k)), y = 0, ry = 0, sc = 1; const born = cl((t - .9 - j * .04) / .3); o.visible = born > 0; y += 2 * (1 - eo(born));
          const sel = (n === 14 && t > X.f14) || (n === 15 && t > X.f15); o.show_(sel ? 1 : 0);
          // the two wrong ones hop when named
          if (n === 14) y += .9 * sin(PI * cl((t - X.f14) / .6)); if (n === 15) y += .9 * sin(PI * cl((t - X.f15) / .6));
          // line 8 and 9: the swap we would need, over and back
          if ((n === 14 || n === 15) && t > X.want && t < X.no) { const q = eio((t - X.want) / .9) * (1 - eio((t - X.never - .9) / .7)); const oth = PX(now.pos[n === 14 ? 15 : 14][1]); x = lerp(x, oth, q); y += (n === 14 ? 1.5 : .6) * sin(PI * q); z += (n === 14 ? -.9 : .9) * sin(PI * q); }
          // small tiles while the chessboard is being talked about, so the squares show round them
          if (board) { const q = eo((t - X.board) / .5) * (1 - eo((t - X.want + .4) / .4)); sc = 1 - .3 * q; }
          if (t > X.spoon && (n === 14 || n === 15)) { const d = n === 14 ? .3 : .65, q = cl((t - X.spoon - d) / .7); if (q > 0) { y += 2.2 * sin(PI * q) + .1 * q; x = lerp(x, n === 14 ? 1.2 : -1.0, q); z = lerp(z, n === 14 ? 4.9 : 5.3, q); y -= .55 * q; ry = (n === 14 ? 1 : -1) * .5 * q; o.rotation.x = TAU * q; } else o.rotation.x = 0; } else o.rotation.x = 0;
          o.position.set(x, y, z); o.rotation.y = ry; o.scale.set(sc, 1, sc); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I10; const sq = (rc, y = .5) => P([PX(rc[1]), y, PX(rc[0])]); const G_ = s.gapAt(t);
    if (past('2@right') && t < X.f14) { const v = P([0, .6, 0]); k.tag('in order', v, 'r', { k: on('2@right', .3) * (1 - cl((t - X.f14 + .2) / .2)), z: 66 }); }
    const ringGap = (q, lw = 12) => { if (q <= 0) return; const [r, c] = G_.rc, h = TS * .4, Q_ = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => P([PX(c) + a, .25, PX(r) + b])); k.pts(Q_, I.p, lw + 12, { close: 1, a: q, casing: null }); k.pts(Q_, I.k, lw, { close: 1, a: q, casing: null }); };
    if (past(3) && t < s.wt(5)) { const v = sq(G_.rc); ink(g, '?', v[0], v[1], 130, I.k, on('3@order', .3)); }
    if (t > X.gapq && t < X.want) ringGap(cl((t - X.gapq) / .25));
    if (t > X.gapq && t < X.count) { const v = sq(G_.rc); k.tag('gap', [v[0], v[1] - 105], 'w', { k: cl((t - X.gapq) / .25), z: 50 }); }
    const big = (str, c, t0, t1) => { if (t > t0 && t < t1) k.tag(str, [540, 338], c, { k: cl((t - t0) / .25), z: 62 }); };
    // counting the slides
    const n5 = s.snaps.filter(q => q.t >= X.count - .01 && q.t < X.count + 1.4 && t >= q.t).length; if (n5 && t < X.board) big(`swaps: ${n5}`, 'r', X.count, X.board);
    const n6 = s.snaps.filter(q => q.t >= X.every && q.t < X.home - .2 && t >= q.t).length; if (t > X.every && t < X.home - .2) { const orange = n6 % 2 === 1; k.tag(n6 ? (orange ? 'gap on orange' : 'gap on blue') : 'gap on blue', [540, 338], 'r', { k: cl((t - X.every) / .25), z: 56 }); }
    const L = s.loop, n7 = Math.min(4, s.snaps.filter(q => q.t >= L.t7 - .01 && t >= q.t).length); if (t > L.t7 && t < X.want - .7) { const even = n7 % 2 === 0; big(`${n7} swap${n7 > 1 ? 's' : ''}: ${even ? 'even' : 'odd'}`, even ? 'r' : 'w', L.t7, X.want); }
    if (t > X.start && t < X.want) { const v = sq([3, 3]); k.tag('start', [v[0], v[1] - 105], 'r', { k: cl((t - X.start) / .25), z: 50 }); }
    if (t > X.one && t < X.never) big('1 swap: odd', 'r', X.one, X.never);
    if (t > X.never && t < X.no) big('even \u2260 odd', 'r', X.never, X.no);
    if (t > X.no && t < X.quip) { const v = P([0, .6, 0]); k.cross(v[0], v[1], 210, I.p, cl((t - X.no) / .4), 66); k.cross(v[0], v[1], 210, 'r', cl((t - X.no) / .4), 40); }
  },
});
export default F;
