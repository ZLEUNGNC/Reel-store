// Poster: Swiss, four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, Q, D, poly, texq, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, rod, setRod, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const LOOK = { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.66, .66, .66], ground: [.5, .5, .5], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .2, aor: .2, sat: 1.1 }; const F = {};
// ---- one reel's inks: k dark, a first accent, b second accent, p paper
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const inks = ({ k, a, b, p }) => { const Cc = [rgb(k), rgb(a), rgb(b), rgb(p), rgb(a).map(v => v * .68 | 0)]; let T = null; return (out, t, s) => { const w = s.W_ || 1080, h = out.length / 4 / w, n = w * h; if (!T || T.length !== n) T = new Uint8Array(n);
  for (let q = 0, i = 0; q < n; q++, i += 4) { const r = out[i], g = out[i + 1], bl = out[i + 2], l = (r * 77 + g * 150 + bl * 29) >> 8; const x = q % w, y = (q / w) | 0; T[q] = r > 80 && r > g * 1.9 && r > bl * 1.7 ? (r < 118 ? 4 : 1) : r > 130 && g > bl * 1.7 && r > bl * 1.9 ? 2 : l < 70 ? 0 : l < 122 ? ((x + y) % 12 < 6 ? 0 : 3) : 3; }
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) { const m = Cc[T[q]], c = Cc[T[x ? q - 1 : q]], d = Cc[T[y ? q - w : q]], e = Cc[T[x < w - 1 ? q + 1 : q]], f = Cc[T[y < h - 1 ? q + w : q]], i = q * 4; out[i] = (m[0] * 4 + c[0] + d[0] + e[0] + f[0]) >> 3; out[i + 1] = (m[1] * 4 + c[1] + d[1] + e[1] + f[1]) >> 3; out[i + 2] = (m[2] * 4 + c[2] + d[2] + e[2] + f[2]) >> 3; } }; };
const skinOf = ({ k, a, b, p }) => ({ ...SK.poster, col: { w: k, s: k, g: a, b: k, n: k, r: a, p: a }, casing: p, discS: p, discT: p,
  panel(g, x, y, w, h, kind) { g.fillStyle = kind === 'answer' || kind === 'ask' || kind === 'pin' ? a : kind === 'chip' ? k : p; if (kind === 'board') { g.fillRect(0, y, 1080, 1920 - y); g.fillStyle = k; g.fillRect(0, y, 1080, 14); return; } if (kind === 'ask' || kind === 'pin') { const f = g.fillStyle; g.fillStyle = p; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = f; } g.fillRect(x, y, w, h); if (kind === 'chip') { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y + 4, w - 8, h - 8); } },
  ansT: p, askT: p, chipW: p, pauseB: k, pauseI: p, bul: (g, q, x, y, r, on, kk, c) => { g.save(); g.globalAlpha *= kk; g.fillStyle = c || (on ? a : k); g.fillRect(x - r, y - r, r * 2, r * 2); g.font = `${r * 1.35}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = p; g.fillText(q, x, y + r * .06); g.restore(); },
  head: (g, s, y) => { g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); SK.poster.head(g, s, y); g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); headText(g, s, y, k); },
  capt: { ...SK.poster.capt, c: k, c2: a, link: a, plate: g => { g.fillStyle = p; g.fillRect(0, 1484, 1080, 436); } }, capt2: { c: p, link: '#ffffff' },
  fin: { ...SK.poster.fin, w1: p, w2: k, w3: p, bell: p, chip: p, chipT: k, chipI: k, box: p, boxT: k, go: k, back: (g, q) => { g.fillStyle = a; g.fillRect(0, 0, 1080 * eo(q), 1920); } } });
import { small } from '../../core/flat.mjs';
const headText = (g, s, y, c) => small(g, s, 540, y, 42, c, { font: 'InterX', z: 34 });
// words drawn straight on the picture
const ink = (g, str, x, y, z, c, q = 1, al = 'center') => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.font = `${z}px InterX`; g.letterSpacing = `${-.035 * z}px`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, 0, z * .03); g.letterSpacing = '0px'; g.restore(); };
// the firm's sign lies flat over the scene and slides off the top
const signOn = (s, firm, title, x, z, y = .9) => { const sg = plate(firm, title, 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: 'InterX', lw: .56, ly: .4, d: .1 }), o = G(sg.rx(-PI / 2)); s.add(o); s.bnr = t => { const k = ei((t - 1.15) / 1.0); o.position.set(x, y, z - 13 * k); o.visible = k < 1; }; };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
const flat = { az: 0, el: 89.9, fov: 7 };
// ------------------------------------------------------------------ 165 · six square tiles. An 11 by 13 floor seen from above, one unit a metre, 13 across
const I1 = { k: '#12263a', a: '#e8591c', b: '#0e9c88', p: '#dcf1e4' };
const SIX = [[0, 0, 7, RED], [7, 0, 6, YEL], [0, 7, 4, YEL], [4, 7, 4, RED], [8, 6, 5, BLK], [7, 6, 1, WHT]], GREEDY = [[0, 0, 11, RED], ...N(5, i => [11, i * 2, 2, i % 2 ? BLK : YEL]), [11, 10, 1, RED], [12, 10, 1, YEL]];
F.QQ165 = lesson({
  skin: skinOf(I1), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I1), music: 'quirky*.5', cy: [830, 985, 636], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@11', 'floor:', '11 m x 13 m', 'r'], ['3@square', '', 'square tiles'], ['3@whole', 'sides:', 'whole metres', 'r']],
  cast: { c: ['s1 h:crop/black t:shirt/white l:black f:black nomark hat:cap/black mo:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 12: 'c:tired+hold', 13: 'c:flat+hold' },
  work: [['6@11', '11 x 11 first:', '6@8', ' {r|8}  tiles'], ['7@7', 'top:  7 + 6', '7@exactly', ' = {r|13}'], ['8@two', 'under the 7:  two  {r|4}s'], ['9@5#2', 'under the 6:  a  {r|5}'], ['10@1', 'the gap:  {r|1} x 1']], answer: ['11@6', '6 tiles'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, X = q => q - 6.5, Z = q => q - 5.5;
    s.add(B(13.16, .08, 11.16, BLK, 0, -.2, 0), ...N(143, i => B(.93, .1, .93, WHT, X(i % 13 + .5), -.17, Z((i / 13 | 0) + .5))));
    const slab = ([x, y, n, c]) => { const o = G(B(n - .06, .32, n - .06, BLK), B(n - (n > 1 ? .24 : .18), .04, n - (n > 1 ? .24 : .18), c + '!', 0, .32, 0)); o.home = [X(x + n / 2), Z(y + n / 2)]; s.add(o); return o; };
    const gr = GREEDY.map(slab), six = SIX.map(slab);
    const T = s.T = { big: w(6, '11') - .2, thin: w(6, 'thin') - .1, seven: w(6, '7') - .1, eight: w(6, '8'), clear: w(7, 'smaller') - .2 };
    T.gr = [T.big, ...N(7, i => T.seven + i * .2)]; T.six = [w(7, '7') - .15, w(7, '6') - .15, w(8, 'two') - .15, w(8, '4s') - .1, w(9, '5#2') - .2, w(10, '1') - .15];
    s.sfx.push(...[...T.gr, ...T.six].map((t, i) => ({ n: i ? 'thud' : 'thud', t: t + .2, g: i === 0 ? .6 : i < 8 ? .2 : .4 })), { n: 'swish', t: T.clear, g: .4 }, { n: 'wrong', t: T.eight + .2, g: .25 });
    // three loose squares of different sizes, to show what a tile is
    const ex = [[2, 2.2, 3, RED, w(3, 'square')], [6.2, 6.8, 5, YEL, w(3, 'different')], [10.6, 2.8, 2, BLK, w(3, 'sizes')]].map(([x, y, n, c, t0]) => ({ o: slab([x, y, n, c]), x: X(x + n / 2), z: Z(y + n / 2), t0, n }));
    s.ex = ex; s.sfx.push(...ex.map(q => ({ n: 'pop', t: q.t0, g: .25 })));
    signOn(s, 'KPMG', 'Six square tiles #165', 0, -9, .9);
    const tq = s.tq = w(12) - .55; s.sfx.push({ n: 'whoosh', t: tq + .1, g: .45 }, { n: 'slide', t: w(12, 'cutting'), g: .35 }, { n: 'slide', t: w(12, 'those'), g: .35 });
    orbit(s, [[{ t: 0 }, { at: [0, 0, -7.2], ...flat, h: 17.1 }, 0], [{ t: 1.05 }, { at: [0, 0, 0], ...flat, h: 29 }, 1.6], ['4+-.4', { at: [0, 0, 0], ...flat, h: 31.5 }, 1.1], [{ t: s.M.s - .05 }, { at: [0, 0, 0], ...flat, h: 1920 / 55 }, .9], [{ t: tq }, { at: [0, 0, 0], az: -14, el: 38, h: 33, fov: 36 }, 1.2]], .2);
    const g = guest(s, 'c', { from: 'right', x: 750, y: 540, h: 240, yaw: -.25 }); paint(s, 'c', RED);
    // his saw, and the dust all over him
    const saw = G(poly([[0, .09], [.95, .02], [.95, -.12], ...N(9, i => [[.9 - i * .1, -.2], [.85 - i * .1, -.13]]).flat(), [0, -.15]], .03, WHT), ...[[0, .09, .95, .02], [0, -.15, 0, .09], [.95, .02, .95, -.12]].map(([a, b, c, d]) => rod([a, b, .03], [c, d, .03], .014, BLK)), R(.28, .34, .09, BLK, -.13, -.21, 0, .06), R(.11, .15, .1, YEL, -.13, -.11, .01, .03)); s.add(saw);
    const rr = rng('dust'), dust = N(30, () => { const o = S(.02 + rr() * .028, WHT + '!'); s.add(o); return { o, x: rr() - .5, y: rr(), p: rr() * 9 }; });
    return t => { g(t);
      gr.forEach((o, i) => { const q = (t - T.gr[i]) / .26, out = ei((t - T.clear - i * .04) / .45); o.visible = q > 0 && out < 1; if (!o.visible) return; o.position.set(o.home[0] - 16 * out, lerp(i ? 3 : 6, 0, ei(cl(q))), o.home[1]); o.scale.setScalar(lerp(i ? 1.5 : 1.15, 1, eo(q))); });
      six.forEach((o, i) => { const q = (t - T.six[i]) / .3; o.visible = q > 0; if (!o.visible) return; const flash = t > w(11, '6') - .1 && t < tq ? sin(PI * cl((t - w(11, '6') + .1 - i * .13) / .35)) : 0; o.position.set(o.home[0], lerp(i === 5 ? 9 : 4, 0, ei(cl(q))) + flash * .9, o.home[1]); o.scale.setScalar(lerp(i === 5 ? 3 : 1.35, 1, eo(q))); });
      ex.forEach(q => { const a = cl((t - q.t0) / .3), b = cl((t - w(3, 'metres') - .7) / .35); q.o.visible = a > 0 && b < 1; q.o.position.set(q.x, .5 + 3 * (1 - eo(a)) + 6 * ei(b), q.z); q.o.scale.setScalar(Math.max(.01, back(a) * (1 - b))); });
      const on = t > tq; saw.visible = on; dust.forEach(d => d.o.visible = on && t > s.gst + .4); if (on) { const k = eo((t - s.gst) / .5), saws = t > w(12) - .1 && t < w(12, 'those') + .5 ? sin((t - w(12)) * 14) : 0; place(s, t, saw, { x: 440 - 600 * (1 - k) + saws * 45, y: 850 + saws * 12, h: 160, up: 0, near: .48, roll: .42 }); dust.forEach((d, i) => { const u = (d.y + t * .09 + d.p) % 1; place(s, t, d.o, { x: 760 + (i < 14 ? d.x * 250 : (d.x < 0 ? -1 : 1) * (170 + abs(d.x) * 200)) + 14 * sin(t * 1.3 + d.p), y: i < 8 ? 385 + d.y * 45 + abs(d.x) * 70 : i < 14 ? 690 + d.y * 60 : 420 + u * 500, h: 235, up: 0, near: .47 }); }); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T = s.T, X = q => q - 6.5, Z = q => q - 5.5, y = .4; const px = (a, b, h = y) => P([X(a), h, Z(b)]);
    if (past('2@11')) { k.dim([X(0), 0, Z(-.45)], [X(13), 0, Z(-.45)], '13 m', 'r', { k: on('2@13', .6), z: 48, w: 9, a: t < at('7@exactly') - .1 ? 1 : 0 }); k.dim([X(-.55), 0, Z(0)], [X(-.55), 0, Z(11)], '11 m', 'r', { k: on('2@11', .6), z: 48, w: 9, dx: -8 }); }
    if (past('3@whole') && !past(4)) { const a = 1 - on(4, .2); k.dim([X(5), .5, Z(10.3)], [X(6), .5, Z(10.3)], '1 m', 'r', { k: on('3@metres', .4), z: 48, dy: 46, a }); }
    // the size on each tile
    const size = (o, n, T0, z, col) => { const q = (t - T0 - .24) / .25; if (q <= 0) return; const p = P([o[0], y, o[1]]); ink(g, String(n), p[0], p[1], z, col, cl(q)); };
    if (t < T.clear + .1) { GREEDY.forEach(([x, yy, n, c], i) => { const o = [X(x + n / 2), Z(yy + n / 2)]; if (i === 0) size(o, '11 x 11', T.gr[0], 96, I1.p); else size(o, i + 1, T.gr[i], n > 1 ? 58 : 44, c === BLK || c === RED ? I1.p : I1.k); });
      if (past('6@thin') && !past('6@7')) { k.dim([X(11), y, Z(11.45)], [X(13), y, Z(11.45)], '2 m', 'r', { k: on('6@thin', .4), z: 46, dy: 18 }); }
      if (past('6@8')) k.tag('8 tiles', px(5.5, 8.6), 'r', { k: on('6@8', .3), z: 90 }); }
    const COL = [I1.p, I1.k, I1.k, I1.p, I1.p, I1.k]; SIX.forEach(([x, yy, n], i) => { if (t >= T.six[i]) size([X(x + n / 2), Z(yy + n / 2)], n, T.six[i], n === 1 ? 46 : 46 + n * 12, COL[i]); });
    if (past('7@exactly') && !past(12)) { k.dim([X(0), y, Z(-.45)], [X(7), y, Z(-.45)], '7', 'r', { k: on('7@7#2', .3), z: 50 }); k.dim([X(7), y, Z(-.45)], [X(13), y, Z(-.45)], '6', 'w', { k: on('7@6#2', .3), z: 50 }); k.tag('= 13', px(13, -.45), 'r', { k: on('7@13', .3), z: 48, al: 'left', dx: 14 }); }
    const gap = (x0, x1, y0, y1, str, q, c) => { if (q <= 0) return; k.pts([px(x0, y0, 0), px(x1, y0, 0), px(x1, y1, 0), px(x0, y1, 0)], c, 9, { close: 1, dash: [20, 13], a: q }); };
    if (past('8@4') && t < T.six[3]) { if (t < T.six[2]) gap(0, 7, 7, 11, '', on('8@left', .3), 'r'); k.dim([X(-.0) + .45, y, Z(7)], [X(0) + .45, y, Z(11)], '4 m', 'r', { k: on('8@4', .4), z: 52, dx: 90 }); }
    if (past('9@5') && t < T.six[4] + .1) { gap(8, 13, 6, 11, '', on('9@5', .3), 'r'); k.dim([X(12.4), y, Z(6)], [X(12.4), y, Z(11)], '5 m', 'r', { k: on('9@5', .4), z: 52, dx: -100 }); }
    if (past('10@tiny') && t < T.six[5] + .3) { const q = (t - at('10@tiny')) % .6 / .6, m = .7 * q; k.pts([px(7 - m, 6 - m, .5), px(8 + m, 6 - m, .5), px(8 + m, 7 + m, .5), px(7 - m, 7 + m, .5)], 'r', 9, { close: 1, a: 1 - q }); k.pts([px(7, 6, .5), px(8, 6, .5), px(8, 7, .5), px(7, 7, .5)], 'r', 10, { close: 1 }); if (t < T.six[5]) ink(g, '?', ...px(7.5, 6.5, .5).slice(0, 2), 50, I1.a, on('10@tiny', .3)); }
    if (past('11@6')) SIX.forEach(([x, yy, n], i) => { const p = px(x + (n === 1 ? .5 : .02), yy + (n === 1 ? .5 : .02), .5); if (n > 1) k.disc(String(i + 1), p[0] + 34, p[1] + 34, 26, 'w', { k: cl((t - at('11@6') - i * .13) / .25) }); });
  },
});
// ------------------------------------------------------------------ 446 · spotlights. A dark 8 by 8 floor from above. Row 0 at the top
const I2 = { k: '#1c1140', a: '#f0257a', b: '#d9f23f', p: '#efeaff' };
const XY = c => c - 3.5, U2 = 72, CY2 = 618;
F.QQ446 = lesson({
  skin: skinOf(I2), n: 12, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I2), music: 'spy*.55', cy: [830, 985, CY2], y0: 978, rowZ: 45, rowH: 62, ansH: 88,
  facts: [['2@8', 'floor:', '8 x 8', 'r'], ['3@diagonals', 'shines:', 'diagonally'], ['3@allowed', '', 'no lamp lit by another', 'r']],
  cast: { e: ['s1 h:side/white t:vest/black/white l:black f:black nomark hat:flat/black mo:white', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'e:flat+rest', 11: 'e:shock+hold', 12: 'e:flat+hold' },
  work: [['6@15', 'diagonals this way:  {r|15}'], ['6@1', 'at most  {r|1}  lamp on each'], ['8@shine', 'the 2 corner ones clash:', '8@14', '  {r|14}'], ['9@8', '8  on top', '9@6', '  +  6  below  =  {r|14}']], answer: ['10@14', '14 spotlights'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(8.5, .05, 8.5, BLK, 0, -.34, 0), B(8.3, .05, 8.3, WHT, 0, -.27, 0), ...N(64, i => B(.93, .2, .93, BLK, XY(i & 7), -.24, XY(i >> 3))));
    // every lamp there will ever be: row, column, on at, off at
    const L = [], lamp = (r, c, t0, t1 = 1e9, clash = 1e9, o = {}) => L.push({ r, c, t0, t1, clash, ...o });
    const T = s.T = { line6: s.wt(6) - .1, top: w(9, '8'), bot: w(9, '6'), quip: w(11) - .55 };
    lamp(4, 3, w(2, 'spotlights') - .2, w(3, 'one#2', .35), w(3, 'another'), { shine: w(3, 'shines') }); lamp(2, 5, w(3, 'allowed'), w(3, 'one#2', .35), w(3, 'another'), { shine: w(3, 'another') - .2 });
    [[1, 1, 0], [6, 2, .35], [2, 6, .7]].forEach(([r, c, d]) => lamp(r, c, w(4) + d, T.line6 - .2, 1e9, { shine: w(4) + d + .2 }));
    lamp(5, 2, w(6, '1') - .1, w(7) - .1, w(6, 'spotlight') + .5, { noray: 1 }); lamp(2, 5, w(6, 'spotlight') + .15, w(7) - .1, w(6, 'spotlight') + .5, { noray: 1 });
    lamp(0, 0, w(8, '2') - .2, w(9) - .15, w(8, 'shine'), { shine: w(8, 'shine') - .25 }); lamp(7, 7, w(8, 'corners') - .2, w(8, 'one') - .05, w(8, 'shine'), { shine: w(8, 'shine') - .25 });
    N(8, i => lamp(0, i, T.top + i * .14, 1e9, 1e9, { n: i + 1 })); N(6, i => lamp(7, i + 1, T.bot + i * .14, 1e9, 1e9, { n: i + 9 }));
    s.L = L; s.sfx.push(...L.filter(q => q.t0 < T.quip).map(q => ({ n: 'click', t: q.t0 + .1, g: .45 })), { n: 'wrong', t: w(3, 'another'), g: .3 }, { n: 'wrong', t: w(6, 'spotlight') + .5, g: .3 }, { n: 'wrong', t: w(8, 'shine'), g: .35 });
    const beam = c => { const o = B(1, .03, .13, c + '!'); s.add(o); return o; };
    for (const q of L) { q.o = G(C(.37, .37, .16, WHT + '!', 0, 0, 0, 28), C(.3, .3, .2, BLK, 0, 0, 0, 28), C(.23, .23, .24, YEL + '!', 0, 0, 0, 28), C(.09, .09, .27, WHT + '!', 0, 0, 0, 20)); s.add(q.o); q.hot = C(.3, .3, .29, RED + '!', 0, 0, 0, 28); q.o.add(q.hot);
      if (!q.noray) q.rays = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => { const n = Math.min(a > 0 ? 7 - q.c : q.c, b > 0 ? 7 - q.r : q.r); return { n, len: (n + .46) * Math.SQRT2, a: Math.atan2(-b, a), ux: a / Math.SQRT2, uz: b / Math.SQRT2 }; }).filter(r => r.n > 0).map(r => ({ ...r, m: [beam(YEL), beam(RED)] })); }
    signOn(s, 'BLACKROCK', 'Spotlights #446', 0, -7.2, .9);
    s.sfx.push({ n: 'whoosh', t: T.quip + .1, g: .45 }, { n: 'paper', t: w(11, 'paying'), g: .5 }, { n: 'coin', t: w(11, 'electric'), g: .4 });
    orbit(s, [[{ t: 0 }, { at: [0, 0, -5.2], ...flat, h: 17.1 }, 0], [{ t: 1.05 }, { at: [0, 0, 0], ...flat, h: 19.5 }, 1.6], ['4+-.4', { at: [0, 0, 0], ...flat, h: 21 }, 1.1], [{ t: s.M.s - .05 }, { at: [0, 0, 0], ...flat, h: 1920 / U2 }, .9], [{ t: T.quip }, { at: [0, 0, 0], az: 22, el: 34, h: 25, fov: 38 }, 1.2]], .2);
    const gu = guest(s, 'e', { from: 'left', x: 300, y: 500, h: 225, yaw: .25 }); paint(s, 'e', RED);
    const bill = G(B(1.04, 1.5, .03, BLK, 0, -.75, -.02), texq(.98, 1.44, (g, W, H) => { g.fillStyle = WHT; g.fillRect(0, 0, W, H); g.fillStyle = BLK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${W * .19}px InterX`; g.fillText('ELECTRIC', W / 2, H * .1); for (let i = 0; i < 5; i++) { g.fillRect(W * .12, H * (.22 + i * .085), W * (.5 - (i % 2) * .12), H * .028); g.fillRect(W * .72, H * (.22 + i * .085), W * .16, H * .028); } g.fillStyle = RED; g.fillRect(0, H * .68, W, H * .32); g.fillStyle = WHT; g.font = `${W * .2}px InterX`; g.fillText('14 LAMPS', W / 2, H * .77); g.font = `${W * .3}px InterX`; g.fillText('£££', W / 2, H * .91); }, 0, 0, .005, 0, { glow: 1, res: 420 })); s.add(bill);
    return t => { gu(t);
      for (const q of L) { const a = cl((t - q.t0) / .3), b = cl((t - q.t1) / .3), vis = a > 0 && b < 1; q.o.visible = vis; const bad = t > q.clash, blink = bad && (t - q.clash) % .4 < .26; if (vis) { q.o.position.set(XY(q.c), .02 + 3 * (1 - eo(a)) + 2 * ei(b), XY(q.r)); const pulse = q.n && t > w(10, '14') - .1 ? sin(PI * cl((t - w(10, '14') + .1 - q.n * .05) / .3)) : 0; q.o.scale.setScalar(Math.max(.01, (1 - b) * (1 + .5 * sin(PI * a) * (a < 1) + .3 * pulse + (bad ? .18 * (blink ? 1 : 0) : 0)))); q.hot.visible = blink; }
        (q.rays || []).forEach((r, i) => { const e = eo((t - (q.shine ?? q.t0 + .12)) / .45), on = vis && b === 0 && e > 0; r.m.forEach(m => m.visible = false); if (!on) return; const m = r.m[bad ? 1 : 0], len = r.len * e, fl = t > T.quip && Math.floor(t * 9 + q.c * 3 + i) % 11 === 0; m.visible = !fl; m.scale.x = Math.max(.01, len); m.position.set(XY(q.c) + r.ux * len / 2, bad ? -.015 : -.03, XY(q.r) + r.uz * len / 2); m.rotation.y = r.a; }); }
      const on = t > s.gst + .12; bill.visible = on; if (on) { const k = eo((t - s.gst) / .5); place(s, t, bill, { x: 610 - 800 * (1 - k), y: 745, h: 185, up: 0, near: .47, roll: -.09 + .02 * sin(t * 9) * (t < w(11, 'electric') + .5) }); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T = s.T, y = .06; const px = (r, c, h = y) => P([XY(c), h, XY(r)]); const box = (r, c, col, lw, m = .5, o = {}) => k.pts([[-m, -m], [m, -m], [m, m], [-m, m]].map(([a, b]) => P([XY(c) + a, y, XY(r) + b])), col, lw, { close: 1, ...o });
    if (past('2@8') && !past(3)) { k.dim([-4, y, -4.6], [4, y, -4.6], '8', 'r', { k: on('2@8', .5), z: 70, w: 10 }); k.dim([-4.6, y, -4], [-4.6, y, 4], '8', 'r', { k: on('2@8#2', .5), z: 70, w: 10 }); }
    if (past('3@4') && t < at('3@allowed')) { const q = on('3@4', .5); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const p = px(4, 3, .4), r = px(4 + b * 2.1, 3 + a * 2.1, .4); k.arrow(lerp(p[0], r[0], .28), lerp(p[1], r[1], .28), r[0], r[1], 'r', 12, { k: q, h: 36 }); } }
    if (past('3@another') && t < at('3@one#2+.35')) { const p = px(2, 5, .4), r = px(4, 3, .4); k.cross((p[0] + r[0]) / 2, (p[1] + r[1]) / 2, 42, 'r', on('3@another', .3)); }
    // the 15 diagonals that go up to the right, counted round two edges
    if (past('6@this') && t < T.top) { const a0 = at('6@this'), a1 = at('6@15', .25), gone = t > at('8@2') - .2;
      N(15, i => { const q = cl((t - a0 - (a1 - a0) * i / 15) / .25); if (q <= 0) return; const r0 = Math.min(i, 7), c0 = i - r0, r1 = i - r0 === 0 ? 0 : i - 7, c1 = i - r1; const A = px(r0 + .42, c0 - .42), Bp = px(r1 - .42, c1 + .42); const end = i === 0 || i === 14, hot = i === 7 && t > at('6@1') - .2 && t < at(7); if (!gone) k.seg(A[0], A[1], lerp(A[0], Bp[0], q), lerp(A[1], Bp[1], q), hot ? 'r' : I2.b, hot ? 16 : 7, { casing: null, a: .95 });
        const p = i <= 7 ? px(i, -.95) : px(7.95, i - 7); const dead = i === 14 && t > at('8@one') + .1; k.disc(String(i + 1), p[0], p[1], 25, end && past('7@first') ? 'r' : 'w', { k: q, a: dead ? .3 : 1 }); if (dead) k.cross(p[0], p[1], 22, 'r', on('8@one', .4), 9); });
      const n = Math.max(1, Math.round(15 * cl((t - a0) / (a1 - a0)))); const down = past('8@14'); const q = 1080 - 112; ink(g, down ? '14' : past('7@think') ? '15?' : String(n), q, 560, 100, I2.a, down ? on('8@14', .35) : 1); ink(g, down ? 'at most' : 'lines', q, 634, 36, I2.k, 1); }
    if (past('6@spotlight') && t < at(7) - .1) { const p = px(2, 5, .5), r = px(5, 2, .5); k.cross((p[0] + r[0]) / 2, (p[1] + r[1]) / 2, 34, 'r', on('6@spotlight+.5', .3)); }
    if (past('7@first') && t < at(9) - .15) { box(0, 0, 'r', 10, .5, { a: on('7@first', .2) }); box(7, 7, 'r', 10, .5, { a: on('7@last', .2) }); if (past('7@single') && !past(8)) { const p = px(0, 0), r = px(7, 7); k.tag('1 square', [p[0] + 40, p[1] - 6], 'r', { k: on('7@single', .3), z: 40, al: 'left' }); k.tag('1 square', [r[0] - 40, r[1] - 6], 'r', { k: on('7@square', .3), z: 40, al: 'right' }); } }
    if (past('8@shine') && t < at('8@one')) { const p = px(3.5, 3.5, .4); k.tag('clash!', p, 'r', { k: on('8@shine', .25), z: 76 }); }
    // the fourteen, numbered
    for (const q of s.L) if (q.n && t > q.t0 + .2 && t < T.quip + .3) { const p = px(q.r, q.c, .4); ink(g, String(q.n), p[0], p[1], 27, I2.k, cl((t - q.t0 - .2) / .2)); }
    if (past('9@8') && t < T.quip) { const p = px(-.95, 3.5), r = px(7.95, 3.5); k.tag('8', p, 'r', { k: on('9@8', .3), z: 44 }); k.tag('6', r, 'r', { k: on('9@6', .3), z: 44 }); }
  },
});
// ------------------------------------------------------------------ 232 · making a football. Real polyhedra: the pentagon lies on the grass and the hexagons hinge up round it
const I3 = { k: '#0d1636', a: '#14834a', b: '#ffab0f', p: '#e2f0ff' };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// a ball made of 12 pentagons and some hexagons: n = 1 is the usual football, 2 and 3 have more hexagons (the dual of a split icosahedron)
const ICO = (() => { const f = (1 + Math.sqrt(5)) / 2, v = [[-1, f, 0], [1, f, 0], [-1, -f, 0], [1, -f, 0], [0, -1, f], [0, 1, f], [0, -1, -f], [0, 1, -f], [f, 0, -1], [f, 0, 1], [-f, 0, -1], [-f, 0, 1]].map(p => V(...p).normalize()); const t = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]; return { v, t }; })();
const ring = (pts, n) => { const c = pts.reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(pts.length), nn = c.clone().normalize(), e1 = pts[0].clone().sub(c).projectOnPlane(nn).normalize(), e2 = nn.clone().cross(e1); return pts.map(p => ({ p, a: Math.atan2(p.clone().sub(c).dot(e2), p.clone().sub(c).dot(e1)) })).sort((a, b) => a.a - b.a).map(q => q.p); };
const classic = () => { const { v, t } = ICO, at = (i, j) => v[i].clone().lerp(v[j], 1 / 3), nb = v.map(() => new Set()); for (const [a, b, c] of t) for (const [i, j] of [[a, b], [b, c], [c, a]]) { nb[i].add(j); nb[j].add(i); } return [...v.map((_, i) => ring([...nb[i]].map(j => at(i, j)))), ...t.map(([a, b, c]) => ring([at(a, b), at(b, a), at(b, c), at(c, b), at(c, a), at(a, c)]))]; };
const goldberg = n => { const { v, t } = ICO, pts = [], tris = [], key = new Map(); const id = p => { const q = p.clone().normalize(), k = q.toArray().map(x => Math.round(x * 1e4)).join(); if (!key.has(k)) { key.set(k, pts.length); pts.push(q); } return key.get(k); }; for (const [a, b, c] of t) { const P = (i, j) => id(v[a].clone().multiplyScalar(n - i - j).addScaledVector(v[b], i).addScaledVector(v[c], j)); for (let i = 0; i < n; i++) for (let j = 0; i + j < n; j++) { tris.push([P(i, j), P(i + 1, j), P(i, j + 1)]); if (i + j < n - 1) tris.push([P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]); } } const near = pts.map(() => []); tris.forEach(q => { const m = q.reduce((s, i) => s.add(pts[i]), V(0, 0, 0)).normalize(); q.forEach(i => near[i].push(m)); }); return near.map(ring); };
const EDGE = 1.6;
// the usual football, sized to edge EDGE, turned so one pentagon is at the bottom, then moved so that pentagon lies on the ground
const BALL = (() => { const f = classic(); const k = EDGE / f[0][0].distanceTo(f[0][1]); const c0 = f[0].reduce((a, p) => a.add(p), V(0, 0, 0)).normalize(), q = new THREE.Quaternion().setFromUnitVectors(c0, V(0, -1, 0)); const F_ = f.map(P => P.map(p => p.clone().multiplyScalar(k).applyQuaternion(q))); const lift = -F_[0][0].y; F_.forEach(P => P.forEach(p => { p.y += lift; })); return { F: F_, mid: lift }; })();
const PENT = BALL.F[0];
// the five hexagons round the bottom pentagon: which edge each hinges on, and how far it lies from flat
const HEX = N(5, i => { const a = PENT[i], b = PENT[(i + 1) % 5]; const face = BALL.F.find(P => P.length === 6 && [a, b].every(x => P.some(p => p.distanceTo(x) < .01))); const axis = b.clone().sub(a).normalize(), cen = face.reduce((s, p) => s.add(p), V(0, 0, 0)).divideScalar(6).sub(a); cen.addScaledVector(axis, -cen.dot(axis)); const fold = Math.atan2(cen.y, Math.hypot(cen.x, cen.z)); const down = p => { const r = p.clone().sub(a); let q = r.clone().applyAxisAngle(axis, fold); const test = cen.clone().applyAxisAngle(axis, fold); if (abs(test.y) > .01) q = r.clone().applyAxisAngle(axis, -fold); return q.add(a); }; return { a, b, face, flat: face.map(down) }; });
const hexAt = (i, k) => { const h = HEX[i]; if (k >= 1) return h.face; if (k <= 0) return h.flat; const axis = h.b.clone().sub(h.a).normalize(), tip = h.face.reduce((s, p, j) => p.distanceTo(h.a) + p.distanceTo(h.b) > s[0] ? [p.distanceTo(h.a) + p.distanceTo(h.b), j] : s, [0, 0])[1]; const u = h.flat[tip].clone().sub(h.a), v = h.face[tip].clone().sub(h.a); u.addScaledVector(axis, -u.dot(axis)); v.addScaledVector(axis, -v.dot(axis)); const ang = Math.atan2(u.clone().cross(v).dot(axis), u.dot(v)); return h.flat.map(p => p.clone().sub(h.a).applyAxisAngle(axis, ang * k).add(h.a)); };
// one flat piece with an ink edge; its corners can be moved every frame. Each slice is the same little triangle, stretched into place (the renderer keeps a shape's points as they were first given)
const TRI = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 0, 0, 1, 1, 0, 0]), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0]), 3)); return g; })();
const piece = (parent, n, col, r = .07) => { const M = mat(col, { ds: true }), tri = N(n, () => { const m = new THREE.Mesh(TRI, M); m.matrixAutoUpdate = false; m.frustumCulled = false; return m; }), rims = N(n, () => rod([0, 0, 0], [1, 0, 0], r, BLK)), o = G(...tri, ...rims); parent.add(o); o.set = P => { const c = P.reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(n); for (let i = 0; i < n; i++) { const a = P[i].clone().sub(c), b = P[(i + 1) % n].clone().sub(c), up = a.clone().cross(b).normalize(); tri[i].matrix.makeBasis(a, up, b).setPosition(c); tri[i].matrixWorldNeedsUpdate = true; setRod(rims[i], P[i].toArray(), P[(i + 1) % n].toArray()); } }; return o; };
const solid = (parent, faces, rad) => { const g = new THREE.Group(); parent.add(g); for (const P of faces) { const Q_ = P.map(p => p.clone().normalize().multiplyScalar(rad)); piece(g, Q_.length, Q_.length === 5 ? BLK : WHT + '!', .055).set(Q_); } return g; };
const MID = BALL.mid, RAD = PENT[0].distanceTo(V(0, MID, 0)), UH = 80, CY3 = 626;
F.QQ232 = lesson({
  skin: skinOf(I3), n: 12, ask: 3, feats: ['Brainteasers', 'Interview questions', 'Quant puzzles'], mood: 'day', look: LOOK, post: inks(I3), music: 'march*.45', cy: [830, 985, CY3], y0: 978, rowZ: 43, rowH: 58, ansH: 86,
  facts: [['2@pentagons', '', 'pentagons + hexagons'], ['2@3', '', '3 at every corner', 'r']],
  cast: { l: ['s1 h:crop/black t:kit/red/white l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'l:flat+rest', 11: 'l:flat+hold', 12: 'l:sad+hold' },
  work: [['5@3', '3 hexagons:  lie  {r|flat}'], ['7@12', '360 - 348  =  {r|12°}  gap'], ['7@60', '5 corners x 12°  =  {r|60°}'], ['8@720', 'any ball bends  {r|720°}'], ['9@12', '720 ÷ 60  =  {r|12}']], answer: ['10@12', '12 pentagons'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; const e = EDGE;
    s.add(C(7.6, 7.6, .1, BLK, 0, -.42, 0, 56), C(7.4, 7.4, .12, RED + '!', 0, -.4, 0, 56));
    // the ball at the start (and its bigger cousins later)
    const mk = f => { const g = new THREE.Group(); s.add(g); solid(g, f, RAD); g.position.y = MID; return g; };
    const first = mk(classic()), more = [mk(goldberg(2)), mk(goldberg(3))];
    // the net that gets built
    const pent = piece(s.root || { add: o => s.add(o) }, 5, BLK), hex = N(5, () => piece({ add: o => s.add(o) }, 6, WHT + '!'));
    const rest = BALL.F.slice(1).filter(P => !HEX.some(h => h.face === P)).map((P, i) => { const o = piece({ add: q => s.add(q) }, P.length, P.length === 5 ? BLK : WHT + '!'); const c = P.reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(P.length); return { o, P, c, y: c.y }; }).sort((a, b) => a.y - b.y);
    // three flat hexagons round one corner, then a floor of them
    const Vx = PENT[1].clone(), cen = HEX.map(h => h.flat.reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(6)); const c3 = Vx.clone().multiplyScalar(1); c3.multiplyScalar(1 - e / Vx.length());   // centre of the hexagon that stands where the pentagon will
    const hx = (c, a0) => N(6, i => V(c.x + e * cos(a0 + i * PI / 3), 0, c.z + e * sin(a0 + i * PI / 3)));
    const a0 = Math.atan2(Vx.z - c3.z, Vx.x - c3.x), three = [0, 1, 2].map(j => { const dir = a0 + PI + j * TAU / 3; return V(Vx.x + e * cos(dir), 0, Vx.z + e * sin(dir)); });
    const u = three[1].clone().sub(three[0]), v = three[2].clone().sub(three[0]); const field = []; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const c = three[0].clone().addScaledVector(u, i).addScaledVector(v, j); const d = c.distanceTo(Vx); if (d > e * 1.3 && Math.hypot(c.x, c.z) < 6.4) field.push({ c, d }); }
    field.sort((a, b) => a.d - b.d); const fl = [...three.map(c => ({ c, d: 0 })), ...field].map(q => { const o = piece({ add: x => s.add(x) }, 6, WHT + '!'); o.set(hx(V(0, 0, 0), a0)); return { ...q, o }; });
    const T = s.T = { just: w(5, 'just') - .2, three: w(5, '3') - .2, grow: w(5, 'however') - .1, smaller: w(6, 'smaller'), put: w(6, 'put') - .1, close: w(6, 'close'), open: s.wt(7) - .1, bend: w(7, '60') - .3, all: w(8, 'close') - .1, c9: w(9, '12') - .2, hexes: w(9, 'how') - .1, quip: w(11) - .55 };
    s.Vx = Vx; s.three = three; s.fold = t => t < T.close ? 0 : t < T.open ? eio((t - T.close) / .9) : t < T.bend ? 1 - eio((t - T.open) / .5) : eio((t - T.bend) / 1.1);
    s.sfx.push(...[0, 1, 2].map(i => ({ n: 'click', t: T.three + i * .2 + .1, g: .5 })), { n: 'swoosh', t: T.grow, g: .3 }, { n: 'pop', t: T.put + .2, g: .5 }, { n: 'slide', t: T.close, g: .4 }, { n: 'slide', t: T.bend, g: .45 }, ...N(8, i => ({ n: 'click', t: T.all + i * .2, g: .3 })), { n: 'slidedown', t: w(11, 'flat') - .2, g: .45 }); s.sfx = s.sfx.filter(q => q.n !== 'swoosh');
    signOn(s, 'MACQUARIE', 'Making a football #232', 0, -10, 9);
    const top = (h, at = [0, 0, 0]) => ({ at, ...flat, h }), tilt = (h, el, at, az = 0) => ({ at, az, el, h, fov: 30 });
    const VxA = [Vx.x * .55, 0, Vx.z * .55];
    orbit(s, [[{ t: 0 }, { at: [0, 9, -8], ...flat, h: 17.1 }, 0], [{ t: 1.05 }, tilt(23, 12, [0, MID, 0]), 1.6], ['3+-.4', tilt(27, 12, [0, MID, 0]), 1.1], [{ t: T.just }, top(24, VxA), 1.0], [{ t: T.grow }, tilt(30, 40, [0, 0, 0]), 2.2], [{ t: s.wt(6) - .3 }, top(17.5, VxA), 1.0], [{ t: T.close }, tilt(19, 48, [Vx.x * .5, .5, Vx.z * .5]), 1.0], [{ t: T.open }, top(23), .9], [{ t: T.bend }, tilt(23, 42, [0, 1, 0]), 1.1], [{ t: T.all - .2 }, tilt(1920 / 66, 20, [0, MID, 0]), 1.3], [{ t: T.quip }, tilt(27, 16, [0, 2.6, 0], -16), 1.1]], .2);
    const gu = guest(s, 'l', { from: 'right', x: 750, y: 500, h: 250, yaw: -.3 }); paint(s, 'l', YEL);
    const limp = new THREE.Group(); s.add(limp); solid(limp, classic(), .62);
    return t => { gu(t);
      const fv = t > T.just - .1 ? 0 : 1; first.visible = fv && t > 0; first.rotation.set(0, t * .55, 0);
      // floor of hexagons
      const fOut = eio((t - (s.wt(6) - .35)) / .5); fl.forEach((q, i) => { const t0 = i < 3 ? T.three + i * .2 : T.grow + (q.d - 2) * .22; const a = cl((t - t0) / .35); q.o.visible = a > 0 && t < T.put + .45 && (i < 3 || fOut < 1) && !(i === 1 || i === 2 ? t > s.wt(6) - .1 : false); if (!q.o.visible) return; const lift = i === 0 ? ei((t - T.put) / .45) : 0; q.o.position.set(q.c.x, .02 + 3 * (1 - eo(a)) + 14 * lift, q.c.z); q.o.scale.setScalar(Math.max(.01, i < 3 ? 1 : (1 - fOut))); });
      // the net
      const k = s.fold(t); const net = t >= s.wt(6) - .1 && t < T.hexes; const pq = cl((t - T.put - .1) / .35); pent.visible = net && pq > 0; if (pent.visible) pent.set(PENT.map(p => p.clone().add(V(0, .03 + 9 * (1 - eo(pq)), 0))));
      hex.forEach((o, i) => { const on = i < 2 ? 1 : cl((t - T.open - .1 - (i - 2) * .12) / .35); o.visible = net && on > 0; if (!o.visible) return; o.set(hexAt(i, k).map(p => p.clone().add(V(0, .025 + 6 * (1 - eo(on)), 0)))); });
      rest.forEach((q, i) => { const a = cl((t - T.all - i * .06) / .45); q.o.visible = t < T.hexes && a > 0; if (!q.o.visible) return; const out = q.c.clone().sub(V(0, MID, 0)).multiplyScalar(1.4 * (1 - eo(a))); q.o.set(q.P.map(p => p.clone().add(out))); });
      // round it goes, then more and more hexagons; at the end it goes flat
      const spin = Math.max(0, t - T.c9) * .5; const whole = [pent, ...hex, ...rest.map(q => q.o)]; const rot = t > T.c9 && t < T.hexes ? spin : 0; const qr = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rot); whole.forEach(o => { o.quaternion.copy(qr); o.position.set(0, 0, 0); });
      const down = eio((t - w(11, 'flat') + .25) / .6), m2 = w(9, 'hexagons') + .05; more.forEach((g, i) => { g.visible = t < s.gst + .2 && (i === 0 ? t >= T.hexes && t < m2 : t >= m2); const sq = lerp(1, .26, down); g.scale.set(1 + .18 * down, sq, 1 + .18 * down); g.position.y = MID * sq; g.rotation.set(0, t * .5, 0); });
      const on = t > T.quip + .1; limp.visible = on; if (on) { const kk = eo((t - s.gst) / .5); place(s, t, limp, { x: 425 - 700 * (1 - kk), y: 800, h: 205, up: 0, near: .46, roll: -.12 }); limp.scale.y *= .34; limp.scale.x *= 1.2; limp.rotateX(.5); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T = s.T, e = EDGE; const p3 = (v, h = .1) => P([v.x, h, v.z]);
    // on the ball at the start: what it is made of, and a corner where three meet
    const look = BALL.F; if (past('2@pentagons') && t < at(5) - .3) { if (!past('2@there')) { ink(g, 'pentagon', 250, 1260, 56, I3.k, on('2@pentagons', .3)); ink(g, 'hexagon', 800, 1260, 56, I3.k, on('2@hexagons', .3)); const icon = (x, n, col, a) => { if (a <= 0) return; k.pts(N(n, i => [x + 66 * sin(i * TAU / n), 1165 - 66 * cos(i * TAU / n)]), 'w', 9, { close: 1, fill: col, a }); }; icon(250, 5, I3.k, on('2@pentagons', .3)); icon(800, 6, I3.p, on('2@hexagons', .3)); }
      else if (!past(3)) { const cx = 540, cy = 1210, r = 66, a = on('2@3', .3); [-PI / 2, PI / 6, 5 * PI / 6].forEach((d, j) => { const n = j ? 6 : 5, c = [cx + r * cos(d), cy + r * sin(d)], qq = cl((t - at('2@3') - j * .18) / .25); if (qq > 0) k.pts(N(n, i => [c[0] + r * cos(d + PI + i * TAU / n), c[1] + r * sin(d + PI + i * TAU / n)]), 'w', 8, { close: 1, fill: n === 5 ? I3.k : I3.p, a: qq }); }); k.disc('', cx, cy, 17, 'r', { k: on('2@corner', .3) }); } }
    if (past(3) && t < T.just) ink(g, '?', 540, lerp(985, CY3, s.pin(t)), 300, I3.a, on('3@pentagons', .3));
    // three hexagons make 360 round the corner
    if (past('5@perfectly') && t < T.grow) { const c = p3(s.Vx); k.disc('', c[0], c[1], 14, 'r', { k: on('5@perfectly', .25) }); k.tag('dead flat', [c[0], c[1] - 290], 'r', { k: on('5@flat', .3), z: 58 }); s.three.forEach((q, j) => { const p = p3(q); ink(g, '120°', lerp(c[0], p[0], .62), lerp(c[1], p[1], .62), 46, I3.k, cl((t - at('5@perfectly') - j * .1) / .25)); }); }
    if (past('5@never') && t < at(6) - .3) k.tag('still flat', P([0, 0, 0]), 'r', { k: on('5@never', .3), z: 80 });
    const Vx = s.Vx, inPent = () => Vx.clone().multiplyScalar(1 - .62 * e / Vx.length()), hexC = i => HEX[i].flat.reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(6);
    // the corner angles
    if (past('6@smaller') && t < T.close) { const a = inPent(), p = p3(a); if (past('6@put')) ink(g, '108°', p[0], p[1], 50, I3.p, on('6@one', .3)); [0, 1].forEach(i => { const q = hexC(i).lerp(Vx, .45), pp = p3(q); ink(g, '120°', pp[0], pp[1], 46, I3.k, on('6@smaller', .3)); }); }
    // the gap, as an amber wedge
    const wedge = (i, a, str) => { if (a <= 0) return; const V0 = PENT[i], h0 = HEX[(i + 4) % 5], h1 = HEX[i]; const nb = h => { const j = h.flat.findIndex((p, j) => h.face[j].distanceTo(V0) < .01); const L = [h.flat[(j + 1) % 6], h.flat[(j + 5) % 6]]; return L[0].distanceTo(PENT[(i + 1) % 5]) < .1 || L[0].distanceTo(PENT[(i + 4) % 5]) < .1 ? L[1] : L[0]; }; const Q_ = [p3(V0, .2), p3(nb(h0), .2), p3(nb(h1), .2)]; k.pts(Q_, 'w', 5, { close: 1, fill: I3.b, a }); };
    if (past('6@gap') && t < T.close + .15) { wedge(1, on('6@gap', .2), ''); const d = Vx.clone().multiplyScalar(1 + e * 1.3 / Vx.length()), p = p3(d), v0 = p3(Vx); k.tag('gap', [p[0], p[1]], 'r', { k: on('6@gap', .3), z: 60 }); }
    if (t > T.open + .3 && t < T.bend + .1) { N(5, i => { const t0 = i === 1 ? T.open + .3 : at('7@corner') + (i ? .1 * i : 0); const a = cl((t - t0) / .25); wedge(i, a, ''); if (a > 0) { const d = PENT[i].clone().multiplyScalar(1 + e * 1.38 / PENT[i].length()), p = p3(d); k.tag('12°', [p[0], p[1]], 'r', { k: cl((t - Math.max(t0, at('7@12') - .1)) / .25), z: 44 }); if (past('7@5')) k.disc(String(i + 1), ...p3(PENT[i].clone().multiplyScalar(.68)).slice(0, 2), 27, 'r', { k: cl((t - at('7@5') - i * .14) / .2) }); } }); }
    if (past('7@60') && t < T.all) k.tag('60° of bend', [540, 345], 'r', { k: on('7@60', .3), z: 62 });
    // twelve lots of 60, six down each side
    if (past('8@720') && t < T.quip + .3) { ink(g, '720°', 540, 335, 92, I3.a, on('8@720', .35) * (t < T.c9 ? 1 : 0));
      N(12, i => { const x = i < 6 ? 92 : 988, y = 372 + (i % 6) * 104, a = cl((t - at('8@720') - i * .04) / .25); if (a <= 0) return; const q = cl((t - T.c9 - i * .11) / .22), r = 49 * (q >= 1 || q <= 0 ? 1 : back(q)) * a; k.pts(N(5, j => [x + r * sin(j * TAU / 5), y - r * cos(j * TAU / 5)]), 'w', 7, { close: 1, fill: q > 0 ? I3.k : I3.p, dash: q > 0 ? undefined : [12, 9] }); if (q > 0) ink(g, String(i + 1), x, y + 5, 38, I3.p, q); else ink(g, '60°', x, y + 5, 30, I3.k, a); }); }
    if (past('9@hexagons') && t < T.quip) { const n = t < at('9@hexagons') + .05 ? 30 : 80; k.tag(`${n} hexagons, still 12`, [540, 335], 'w', { k: on('9@hexagons', .3), z: 46 }); }
  },
});
export default F;
