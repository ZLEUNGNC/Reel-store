// Poster 3: a window, a fence, a map, a chessboard. Swiss, four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, D, poly, mat, rng, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod, setRod, THREE, T } from '../../core/base2.mjs'; import { lesson, orbit, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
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
// the firm's sign lies flat over the scene and slides off the top
const signOn = (s, firm, title, x, z, y = .9, w = 8.5) => { const sg = plate(firm, title, 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: 'InterX', lw: .56, ly: .4, d: .1 }), o = G(sg.rx(-PI / 2)); o.scale.setScalar(w / 8.5); s.add(o); s.bnr = t => { const k = ei((t - 1.15) / 1.0); o.position.set(x, y, z - 13 * k); o.visible = k < 1; }; };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
const top = (h, at = [0, 0, 0]) => ({ at, az: 0, el: 89.9, fov: 7, h }), tilt = (h, el, at, az = 0, fov = 30) => ({ at, az, el, h, fov });
// a flat shape lying on the ground: points are [x, z], y is its underside
const lay = (pts, y, h, c) => poly(pts.map(p => [p[0], -p[1]]), h, c).rx(-PI / 2).at(0, y + h / 2, 0);
const ring = (pts, y, r, c) => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return rod([p[0], y, p[1]], [q[0], y, q[1]], r, c); });
// turn something about the upright line through (x, z)
const turn = (o, x, z, a, y = 0, dx = 0, dz = 0) => { o.rotation.y = a; o.position.set(x - (x * cos(a) + z * sin(a)) + dx, y, z - (-x * sin(a) + z * cos(a)) + dz); };
const mean = P_ => P_.reduce((a, p) => [a[0] + p[0] / P_.length, a[1] + p[1] / P_.length], [0, 0]);
// ------------------------------------------------------------------ 456 · the window. Panes light up to make rectangles, then the lines themselves are counted
const I456 = { k: '#2a1640', a: '#e4572e', b: '#8fd3e8', p: '#fff6e0' };
const WP = .8, WX = i => (i - 3.5) * WP, LN = i => (i - 4) * WP;
const PAIRS = N(9, i => N(9, j => [i, j])).flat().filter(([i, j]) => i < j);
F.QQ456 = lesson({
  skin: { ...skinOf(I456), head: (g, s, y) => { g.fillStyle = I456.p; g.fillRect(0, 0, 1080, y + 46); g.font = '34px InterX'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = I456.k; g.fillText('WorldQuant   ' + s.script.title, 540, y); } }, n: 12, ask: 4, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I456), music: 'lofi*.5', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@64', '', '64 panes', 'r'], ['2@by', '', '8 by 8'], ['3@lines', 'rectangles:', 'along the lines']],
  cast: { w: ['s2 h:curly/black hat:cap/red t:vest/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'w:neutral+rest', 11: 'w:smug+present', 12: 'w:happy+present' },
  work: [['7@9', 'down: pick {r|2} of 9 lines = 36'], ['8@9', 'across: pick {r|2} of 9 = 36'], ['9@36', 'any with any: 36 \u00d7 36']], answer: ['10@1,296', '1,296 rectangles'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const frame = G(R(7, .2, 7, BLK, 0, -.26, 0, .1), B(7.5, .2, .3, BLK, 0, -.26, 3.62)); s.add(frame);
    const panes = N(64, i => { const r = i / 8 | 0, c = i % 8; const glass = G(B(.68, .08, .68, YEL, 0, -.06, 0), B(.07, .02, .24, WHT, -.17, .025, -.12).ry(-.7), B(.07, .02, .11, WHT, -.04, .025, -.2).ry(-.7)), lit = B(.68, .09, .68, RED, 0, -.06, 0), o = G(glass, lit); o.position.set(WX(c), 0, WX(r)); s.add(o); return { o, glass, lit, r, c }; });
    const X = s.X = { grid: 1, any: w(3, 'rectangle') - .25, lines: w(3, 'lines') - .15, one: w(3, '1') - .15, whole: w(3, 'whole') - .15, q: w(4) - .1, sizes: w(6, 'count') - .2, day: w(6, 'all') - .1, v: w(7, 'left') - .15, vr: w(7, 'right') - .1, v9: w(7, '9') - .1, v2: w(7, '2') - .1, v36: w(7, "That's") - .1, h: w(8, 'top') - .2, h9: w(8, '9') - .1, h2: w(8, '2') - .1, h36: w(8, "That's") - .1, any2: w(9, 'Any') - .1, tb: w(9, 'top') - .1, times: w(9, '36') - .1, total: Math.max(w(10, '1,296') - .9, s.u[9].s), quip: w(11) - .55 };
    // the rectangle lit at time t: [left line, right line, top line, bottom line] or null
    const R0 = rng('qq456'); const rand = N(60, () => { const a = PAIRS[R0() * 36 | 0], b = PAIRS[R0() * 36 | 0]; return [...a, ...b]; });
    s.my = { rect: t => {
      if (t >= X.quip) return null;
      if (t >= X.total) return t < w(10, '1,296') + .2 ? rand[(t - X.total) * 9 | 0] : [0, 8, 0, 8];
      if (t >= X.any2) { const a = [[1, 4], [5, 7], [2, 8], [0, 3]], b = [[2, 5], [0, 2], [3, 8], [4, 6]]; const i = t < X.tb ? (t - X.any2) / .45 | 0 : 3, j = t < X.tb ? 0 : (t - X.tb) / .45 | 0; return [...a[i % 4], ...b[j % 4]]; }
      if (t >= X.v) return null;
      if (t >= X.sizes) return null;
      if (t >= w(5) - .2) return rand[(t - w(5)) / .8 + 40 | 0];
      if (t >= X.q) return rand[(t - X.q) / .55 + 20 | 0];
      if (t >= X.whole) return [0, 8, 0, 8];
      if (t >= X.one) return [5, 6, 2, 3];
      if (t >= X.lines) return [1, 6, 4, 7];
      if (t >= X.any) return [2, 5, 2, 4];
      return null; },
      // one size at a time: every 1 by 1, then every 2 by 1
      slow: t => { const k = Math.floor((t - X.sizes) / .05); if (k < 0 || t >= X.v) return null; if (k < 64) return [k % 8, k % 8 + 1, k / 8 | 0, (k / 8 | 0) + 1, k + 1]; const m = Math.min(k - 64, 55); return [m % 7, m % 7 + 2, m / 7 | 0, (m / 7 | 0) + 1, 64 + m + 1]; } };
    const squeegee = G(rod([0, 0, 0], [0, .42, 0], .035, BLK), B(.46, .09, .09, RED, 0, .42, 0), B(.46, .04, .05, BLK, 0, .51, 0)); squeegee.scale.setScalar(1.5); squeegee.in(s.P.w.arms[1].grip);
    const bucket = G(C(.19, .14, .3, RED, 0, 0, 0, 14), C(.2, .2, .04, BLK, 0, .3, 0, 14)); bucket.position.set(-.45, .02, .3); bucket.in(s.P.w.root);
    s.sfx.push({ n: 'pop', t: X.grid, g: .4 }, ...[X.any, X.lines, X.one, X.whole].map(t => ({ n: 'swish', t, g: .25 })), ...N(18, i => ({ n: 'click', t: X.sizes + i * .18, g: .2 })), ...N(9, i => ({ n: 'click', t: X.v9 + i * .07, g: .3 })), ...N(9, i => ({ n: 'click', t: X.h9 + i * .07, g: .3 })), ...N(8, i => ({ n: 'tick', t: X.v36 + i * .12, g: .25 })), ...N(8, i => ({ n: 'tick', t: X.h36 + i * .12, g: .25 })), { n: 'whoosh', t: X.total, g: .4 }, { n: 'swish', t: X.quip + 1, g: .4 });
    const sg = G(texq(6.6, 3.3, (g, W, H) => { g.fillStyle = RED; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = WHT; g.font = `${W * .15}px InterX`; g.fillText('WorldQuant', W / 2, H * .38, W * .9); g.font = `${W * .06}px InterX`; g.fillText('Rectangles in a window #456', W / 2, H * .72, W * .92); }, 0, 0, 0, 0, { res: 230, glow: 1 }).rx(-PI / 2)); s.add(sg); s.bnr = t => { const k = ei((t - 1.15) / 1.0); sg.position.set(0, .9, -5.9 - 13 * k); sg.visible = k < 1; };
    orbit(s, [[{ t: 0 }, top(19, [0, 0, -3.6]), 0], [{ t: 1.05 }, top(18.2, [0, 0, 0]), 1.3], [{ t: X.sizes - .9 }, top(21, [0, 0, -.1]), 1], [{ t: X.quip }, tilt(23.5, 56, [0, 0, 1.6], 0), 1.2]], .08);
    const man = guest(s, 'w', { from: 'right', x: 850, y: 590, h: 215, yaw: -.3, keep: 1 }); paint(s, 'w', WHT);
    return t => { man(t); frame.visible = t > X.grid; frame.scale.setScalar(Math.max(.01, eo((t - X.grid) / .5)));
      const r = s.my.rect(t), sl = s.my.slow(t);
      panes.forEach(q => { const born = cl((t - X.grid - (q.r + q.c) * .06) / .3); q.o.visible = born > 0; q.o.scale.setScalar(Math.max(.01, born >= 1 ? 1 : back(born))); const inR = R_ => R_ && q.c >= R_[0] && q.c < R_[1] && q.r >= R_[2] && q.r < R_[3]; const lit = inR(r) || inR(sl); q.glass.visible = !lit; q.lit.visible = !!lit; q.o.position.y = (inR(r) || inR(sl)) ? .03 : 0; }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I456; const p = (x, z, y = .1) => P([x, y, z]);
    if (t > X.quip) { N(40, i => { const q = cl((t - s.wt(11, 'pane') + .2 - (i % 5) * .07 - (i / 5 | 0) * .05) / .2); if (q > 0) { const v = p(WX(i % 5), WX(i / 5 | 0)); k.disc('\u00a3', v[0], v[1], 26, I.a, { k: q, tc: I.p }); } }); return; }
    if (past('2@64') && !past(3)) { k.dim([LN(0), .1, -3.9], [LN(8), .1, -3.9], '8', 'r', { k: on('2@by', .4), z: 64, w: 10 }); k.dim([-3.9, .1, LN(0)], [-3.9, .1, LN(8)], '8', 'r', { k: on('2@8#2', .4), z: 64, w: 10 }); }
    const outline = (R_, q = 1) => { if (!R_) return; const Q = [p(LN(R_[0]), LN(R_[2])), p(LN(R_[1]), LN(R_[2])), p(LN(R_[1]), LN(R_[3])), p(LN(R_[0]), LN(R_[3]))]; k.pts(Q, I.p, 26, { close: 1, a: q, casing: I.k }); k.pts(Q, I.a, 10, { close: 1, a: q, casing: null }); };
    outline(s.my.rect(t)); const sl = s.my.slow(t); if (sl) { outline(sl); const v = p(0, 2.3); k.tag(sl[4] > 64 ? sl[4] + ', on size 2 of 64' : 'counted: ' + sl[4], [540, v[1]], 'r', { k: on({ t: X.sizes }, .3), z: t > X.day ? 56 : 66 }); }
    if (t > X.q && t < X.sizes) { const v = p(0, 0); box(g, v[0], v[1], 170, 190, I.p, I.k, cl((t - X.q) / .3)); ink(g, '?', v[0], v[1], 160, I.a, cl((t - X.q) / .3)); }
    // ---- the lines going down, then the lines going across
    const bar = (vert, i, hot, q) => { if (q <= 0) return; const a = vert ? p(LN(i), -3.42) : p(-3.42, LN(i)), b = vert ? p(LN(i), 3.42) : p(3.42, LN(i)); k.seg(a[0], a[1], lerp(a[0], b[0], eo(q)), lerp(a[1], b[1], eo(q)), hot ? I.a : I.p, hot ? 24 : 9, { casing: I.k }); };
    const set_ = (vert, t9, t2, t36, first) => { let sel = first; if (t > t2) sel = [2, 7]; if (t > t36 && t < t36 + 1.4) sel = PAIRS[Math.min(35, (t - t36) / 1.4 * 36 | 0)]; if (t >= t36 + 1.4) sel = [1, 6]; return sel; };
    if (t > X.v && t < X.total) {
      const both = t >= X.any2; let V = set_(1, X.v9, X.v2, X.v36, t < X.vr ? [2] : [2, 6]); let H = t > X.h ? set_(0, X.h9, X.h2, X.h36, t < w_(s, 8, 'bottom') ? [2] : [2, 6]) : [];
      if (both) { const r = s.my.rect(t); V = [r[0], r[1]]; H = [r[2], r[3]]; }
      const showAllV = t > X.v9 && t < X.h, showAllH = t > X.h9 && !both;
      N(9, i => { if (showAllV) bar(1, i, false, cl((t - X.v9 - i * .07) / .2)); if (showAllH) bar(0, i, false, cl((t - X.h9 - i * .07) / .2)); });
      V.forEach(i => bar(1, i, true, cl((t - X.v) / .3))); H.forEach(i => bar(0, i, true, cl((t - X.h) / .3)));
      N(9, i => { if (t > X.v9 && !both) { const v = p(LN(i), -3.82); const q = cl((t - X.v9 - i * .07) / .2); if (q > 0 && t < X.h) k.disc(String(i + 1), v[0], v[1], 30, V.includes(i) ? I.a : I.k, { k: q, tc: I.p }); } if (t > X.h9 && !both) { const v = p(-3.9, LN(i)); k.disc(String(i + 1), v[0], v[1], 30, H.includes(i) ? I.a : I.k, { k: cl((t - X.h9 - i * .07) / .2), tc: I.p }); } });
      if (t > X.v36 && t < X.h) { const n = Math.min(36, 1 + ((t - X.v36) / 1.4 * 36 | 0)); k.tag(n + (n === 36 ? ' ways' : ''), [540, p(0, 0)[1]], 'r', { k: cl((t - X.v36) / .2), z: 110 }); }
      if (t > X.h36 && !both) { const n = Math.min(36, 1 + ((t - X.h36) / 1.4 * 36 | 0)); k.tag(n + (n === 36 ? ' ways' : ''), [540, p(0, 0)[1]], 'r', { k: cl((t - X.h36) / .2), z: 110 }); }
      if (t > X.times) k.tag('36 \u00d7 36', [540, p(0, 0)[1]], 'r', { k: cl((t - X.times) / .25), z: 120 });
    }
    if (t > X.total) { const u = cl((t - X.total) / (s.wt(10, '1,296') + .25 - X.total)); const n = Math.round(1296 * u * u); outline(s.my.rect(t)); k.tag(n.toLocaleString('en-GB'), [540, p(0, 0)[1]], 'r', { k: cl((t - X.total) / .2), z: 190 }); }
  },
});
const w_ = (s, n, q) => s.wt(n, q) - .1;
// ------------------------------------------------------------------ 303 · seven fence panels and a brush as wide as you like. Then the edges between colours are counted
const I303 = { k: '#1e348f', a: '#d8261c', b: '#1fae5b', p: '#fff3da' };
const FP = .96, PX = i => (i - 3) * FP, EX = i => (i - 3.5) * FP, Z0 = -1.35, Z1 = 2.1, PL = Z1 - Z0, ZM = (Z0 + Z1) / 2;
const PLAN = [RED, BLK, RED, YEL, RED, BLK, RED];
F.QQ303 = lesson({
  skin: skinOf(I303), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I303), music: 'quirky*.45', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@7', '', '7 panels', 'r'], ['3@row', 'one go:', 'a row, 1 colour'], ['3@over', '', 'paint over: fine']],
  cast: { p: ['s1 h:side/black hat:cap/red t:vest/yellow l:black f:black nomark mo:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'p:neutral+rest', 12: 'p:flat+hold', 13: 'p:happy+rest' },
  work: [['6@7', 'one by one: 7 goes'], ['8@4', 'red first, then 3 more: {r|4}'], ['9@8', 'edges: 6 + 2 = {r|8}'], ['10@2', 'one go makes only {r|2}']], answer: ['11@4', '8 \u00f7 2 = 4 goes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const fence = G(); fence.position.set(0, 0, ZM); s.add(fence);
    const boards = N(7, i => { const o = G(B(.92, .16, PL + .1, BLK, 0, -.2, 0), B(.82, .06, PL, WHT, 0, -.06, 0)); o.position.set(PX(i), 0, 0); fence.add(o); return o; });
    // what is on the back: two rails and nails, no paint at all
    const back_ = G(B(6.8, .08, PL + .1, BLK, 0, -.24, 0), ...N(7, i => B(.82, .06, PL, WHT, PX(i), -.3, 0)), ...[-1.1, 1.1].map(z => B(6.9, .08, .3, BLK, 0, -.38, z)), ...N(7, i => G(...[-1.1, 1.1].map(z => C(.07, .07, .05, WHT, PX(i), -.42, z, 10))))); fence.add(back_);
    // the plan: what it has to look like
    const plan = G(B(6.8, .1, .86, BLK, 0, -.14, -2.55), ...PLAN.map((c, i) => B(.82, .08, .72, c, PX(i), -.08, -2.55))); s.add(plan);
    const X = s.X = { fence: 1, go: w(3, 'one') - .2, over: w(3, 'over') - .2, ones: w(6, 'one') - .2, over2: w(6, 'allowed') - .1, all: w(7, 'whole') - .2, one: w(7, '1') - .1, done: w(7, '4') - .1, bl: w(8, 'blue') - .15, gr: w(8, 'green') - .15, bl2: w(8, 'blue#2') - .15, four: w(8, '4') - .1, three: w(9, '3') - .2, edges: w(9, 'edges') - .2, six: w(9, '6') - .15, ends: w(9, '1') - .2, eight: w(9, '8') - .1, two: w(10, 'go') - .2, start: w(10, 'start') - .15, stop: w(10, 'stop') - .15, ans: w(11) - .1, quip: w(12) - .55, flip: w(12, 'other') - .2 };
    // every go of the brush: when, how long, panels a..b, colour, and when it is wiped away
    const names = ['Red', 'blue', 'red#2', 'green', 'red#3', 'blue#2', 'red#4'];
    const goes = [...PLAN.map((c, i) => ({ t: w(2, names[i]) - .1, d: .25, a: i, b: i, c, off: X.go - .1, brush: 0 })),
      { t: X.go, d: .7, a: 1, b: 3, c: RED, off: X.over, brush: 1 }, { t: X.go, d: 0, a: 1, b: 3, c: RED, off: s.wt(4) - .1, brush: 0 }, { t: X.over, d: .7, a: 2, b: 5, c: BLK, off: s.wt(4) - .1, brush: 1 },
      ...PLAN.map((c, i) => ({ t: X.ones + i * .3, d: .3, a: i, b: i, c, off: X.all, brush: 1 })),
      { t: X.all, d: 1, a: 0, b: 6, c: RED, off: X.two - .1, brush: 1 }, { t: X.bl, d: .45, a: 1, b: 1, c: BLK, off: X.two - .1, brush: 1 }, { t: X.gr, d: .45, a: 3, b: 3, c: YEL, off: X.two - .1, brush: 1 }, { t: X.bl2, d: .45, a: 5, b: 5, c: BLK, off: X.two - .1, brush: 1 },
      { t: X.two + .25, d: .9, a: 2, b: 4, c: RED, off: X.ans, brush: 1 },
      ...PLAN.map((c, i) => ({ t: X.ans + i * .02, d: .25, a: i, b: i, c, off: 1e9, brush: 0 }))];
    goes.forEach((q, j) => { q.m = N(q.b - q.a + 1, i => { const o = B(.82, .02, PL, q.c, PX(q.a + i), .001 + j * .0012, -ZM + Z0); o.geometry = o.geometry.clone().translate(0, 0, PL / 2); o.position.z = -PL / 2; fence.add(o); return o; }); });
    const brushes = [RED, BLK, YEL].map(c => { const head = G(B(1, .2, .34, BLK, 0, .12, 0), B(.96, .12, .2, c, 0, .1, .24)); const o = G(head, rod([0, .24, -.1], [0, .5, -1.15], .09, BLK), S(.13, RED, 0, .5, -1.15, 1)); o.head = head; o.col = c; s.add(o); return o; });
    s.my = { X };
    const brush = G(rod([0, 0, 0], [0, .34, 0], .045, BLK), B(.26, .1, .12, BLK, 0, .34, 0), B(.24, .2, .1, RED, 0, .43, 0)); brush.in(s.P.p.arms[1].grip);
    s.sfx.push(...goes.filter(q => q.brush).map(q => ({ n: 'swish', t: q.t, g: .35 })), ...N(7, i => ({ n: 'pop', t: w(2, names[i]) - .1, g: .25 })), ...N(6, i => ({ n: 'click', t: X.six + i * .12, g: .35 })), { n: 'click', t: X.ends, g: .4 }, { n: 'click', t: X.ends + .35, g: .4 }, { n: 'ding', t: X.stop, g: .3 }, { n: 'whoosh', t: X.flip, g: .5 });
    signOn(s, 'BAIN', 'Painting over it #303', 0, -5.9, .9, 6.6);
    orbit(s, [[{ t: 0 }, top(19, [0, 0, -3.6]), 0], [{ t: 1.05 }, top(17.6, [0, 0, -.2]), 1.3], [{ t: s.wt(6) - .6 }, top(19, [0, 0, -.15]), 1], [{ t: X.quip }, tilt(22, 52, [0, 0, 1.6], 0), 1.2]], .08);
    const man = guest(s, 'p', { from: 'right', x: 860, y: 600, h: 215, yaw: -.3, keep: 1 }); paint(s, 'p', WHT);
    return t => { man(t); const born = i => cl((t - X.fence - i * .06) / .3);
      plan.visible = t > X.go - .3 && t < X.quip; plan.position.z = lerp(1.6, 0, eio((t - X.go + .3) / .7)); plan.position.y = .3 * sin(PI * cl((t - X.go + .3) / .7));
      const fl = eio((t - X.flip) / .9); fence.rotation.x = -PI * fl; fence.position.y = 2 * sin(PI * fl);
      boards.forEach((o, i) => { o.visible = born(i) > 0; o.scale.z = Math.max(.01, eo(born(i))); }); back_.visible = t > X.flip;
      goes.forEach(q => { const k = q.d ? cl((t - q.t) / q.d) : +(t >= q.t); q.m.forEach(o => { o.visible = k > 0 && t < q.off && fl < .5; o.scale.z = Math.max(.001, k); }); });
      brushes.forEach(b => { b.visible = false; }); goes.forEach(q => { if (!q.brush || t < q.t - .12 || t > q.t + q.d + .12) return; const b = brushes.find(x => x.col === q.c), k = cl((t - q.t) / q.d), wd = (q.b - q.a) * FP + .86; b.visible = true; b.head.scale.x = wd; b.position.set((PX(q.a) + PX(q.b)) / 2, .05, lerp(Z0, Z1, k)); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I303; const p = (x, z, y = .1) => P([x, y, z]);
    if (t > X.quip) return;
    if (t > X.go + .3) { const v = p(0, -3.2); ink(g, 'the plan', v[0], v[1], 46, I.k, cl((t - X.go - .3) / .3)); }
    if (past(4) && t < X.ones) { const v = p(0, ZM); box(g, v[0], v[1], 180, 200, I.p, I.k, on('4@fewest', .3)); ink(g, '?', v[0], v[1], 170, I.a, on('4@fewest', .3)); }
    // the number of goes so far
    const count = (ts, q = 1) => { let n = 0; ts.forEach(a => { if (t >= a) n++; }); return n; };
    const badge = n => { if (!n) return; const v = p(0, ZM); box(g, v[0], v[1], 290, 190, I.p, I.k); ink(g, String(n), v[0], v[1] - 20, 130, I.a); ink(g, n === 1 ? 'go' : 'goes', v[0], v[1] + 62, 46, I.k); };
    if (t > X.ones && t < X.all) { if (t < X.over2) badge(count(N(7, i => X.ones + i * .3))); else { const v = p(0, ZM); k.tag('paint over it', v, 'r', { k: cl((t - X.over2) / .25), z: 74 }); } }
    if (t > X.one && t < X.three) badge(count([X.one, X.bl, X.gr, X.bl2]));
    if (t > X.done && t < X.bl) [0, 2, 4, 6].forEach((i, j) => { const v = p(PX(i), Z1 - .45); const q = cl((t - X.done - j * .15) / .25); if (q > 0) { k.disc('', v[0], v[1], 36, I.p, { k: q }); k.tick(v[0], v[1], 22, I.k, q, 11); } });
    if (t > X.three && t < X.edges + .3) k.tag('in 3 goes?', p(0, ZM), 'r', { k: cl((t - X.three) / .25), z: 90 });
    // ---- the edges, numbered along the bottom
    const edge = (i, n, col, q) => { if (q <= 0) return; const a = p(EX(i), Z0 - .12), b = p(EX(i), Z1 + .12); k.seg(a[0], a[1], b[0], lerp(a[1], b[1], eo(q)), I.p, 16, { casing: I.k }); if (n) { const v = p(EX(i), Z1 + .55); k.disc(n, v[0], v[1], 40, col, { k: q, tc: I.p }); } };
    if (t > X.six && t < X.two - .1) { N(6, i => edge(i + 1, String(i + 1), I.k, cl((t - X.six - i * .12) / .25))); edge(0, '7', I.a, cl((t - X.ends) / .25)); edge(7, '8', I.a, cl((t - X.ends - .35) / .25)); if (t > X.eight) k.tag('8 edges', p(0, ZM), 'r', { k: cl((t - X.eight) / .25), z: 100 }); }
    if (t > X.two && t < X.ans) { if (t > X.start) edge(2, '1', I.a, cl((t - X.start) / .25)); if (t > X.stop) edge(5, '2', I.a, cl((t - X.stop) / .25)); if (t > X.start) { const v = p(EX(2), Z0 - .45); k.tag('start', v, 'r', { k: cl((t - X.start) / .25), z: 50 }); } if (t > X.stop) { const v = p(EX(5), Z0 - .45); k.tag('stop', v, 'r', { k: cl((t - X.stop) / .25), z: 50 }); } }
    // the answer: the eight edges in four pairs, one pair to a go
    if (t > X.ans + .3) { const GO = [1, 2, 2, 3, 3, 4, 4, 1]; N(8, i => edge(i, String(GO[i]), GO[i] % 2 ? I.a : I.k, cl((t - X.ans - .2 - GO[i] * .12) / .2))); }
  },
});
// ------------------------------------------------------------------ 431 · a map. Lines fall across it, and everything on one side of the new one changes colour
const I431 = { k: '#0f6b3f', a: '#d7263d', b: '#4a8cff', p: '#f2f4e4' };
const H = 3.4, LINES = [[[-.55, -3.4], [.75, 3.4]], [[-3.4, .95], [3.4, -.35]], [[-3.4, -2.1], [3.4, 1.55]], [[-1.2, 3.4], [3.4, -2.3]]];
const sideOf = (L, q) => (L[1][0] - L[0][0]) * (q[1] - L[0][1]) - (L[1][1] - L[0][1]) * (q[0] - L[0][0]);
const clip = (P_, L, sg) => { const o = []; P_.forEach((a, i) => { const b = P_[(i + 1) % P_.length], u = sideOf(L, a) * sg, v = sideOf(L, b) * sg; if (u >= 0) o.push(a); if (u * v < 0) { const k = u / (u - v); o.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k)]); } }); return o; };
const cellsAt = n => LINES.slice(0, n).reduce((C_, L) => C_.flatMap(c => [clip(c, L, 1), clip(c, L, -1)]).filter(c => c.length > 2), [[[-H, -H], [H, -H], [H, H], [-H, H]]]);
const parity = (q, n) => LINES.slice(0, n).filter(L => sideOf(L, q) > 0).length % 2;
F.QQ431 = lesson({
  skin: skinOf(I431), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: LOOK, post: inks(I431), music: 'heist*.4', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@lines', '', 'any straight lines'], ['3@2', '', '2 colours', 'r'], ['3@share', 'share an edge:', 'different']],
  cast: { b: ['s3 h:mop/black t:tee/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'b:neutral+rest', 12: 'b:sad+present', 13: 'b:happy+present' },
  work: [['6@1', '1 line: one side each colour'], ['7@another', 'new line: same meets same'], ['8@swap', 'swap one whole side'], ['10@again', 'repeat for every new line']], answer: ['11@2', 'yes: 2 is always enough'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const base = R(2 * H + .4, .2, 2 * H + .4, BLK, 0, -.27, 0, .08); s.add(base);
    // one set of fields for each number of lines
    const stages = N(5, n => cellsAt(n).map(c => { const m = mean(c), red = lay(c, 0, .08, RED), blue = lay(c, 0, .08, YEL), blank = lay(c, 0, .08, WHT), o = G(red, blue, blank); o.position.y = -.07; s.add(o); return { o, red, blue, blank, m, c }; }));
    const rods = LINES.map((L, i) => { const o = G(rod([L[0][0], .08, L[0][1]], [L[1][0], .08, L[1][1]], .085, BLK)); s.add(o); return o; });
    const X = s.X = { map: 1, d: N(4, i => w(2, 'lines') - .25 + i * .28), cut: w(2, 'cut') - .1, two: w(3, '2') - .2, share: w(3, 'share') - .2, same: w(3, 'same') - .3, q: w(4) - .1, l1: w(6, '1') - .2, red: w(6, 'red') - .15, blue: w(6, 'blue') - .15, l2: w(7, 'another') - .1, half: w(7, 'half') - .2, bad: w(7, 'red') - .15, bad2: w(7, 'blue') - .15, pick: w(8, 'side') - .2, swap: w(8, 'swap') - .05, diff: w(9, 'different') - .2, fine: w(9, 'everything') - .15, still: w(9, 'still') - .2, l3: w(10, 'another') - .15, sw3: w(10, 'same') - .2, l4: w(10, 'works') - .25, sw4: w(10, 'time') - .1, yes: w(11, 'yes') - .1, quip: w(12) - .55, green: w(12, 'green') - .15 };
    // which map is on the table: [lines drawn, lines whose swap is done], and when each swap starts
    const state = t => t < X.l1 - .1 ? [4, -1] : t < X.l2 ? [1, t < X.red ? -1 : 1] : t < X.l3 ? [2, 1] : t < X.l4 ? [3, 2] : [4, 3];
    const swaps = { 2: X.swap, 3: X.sw3, 4: X.sw4 };
    const fall = i => t => { if (t < X.l1 - .1) return X.d[i]; return [X.l1, X.l2, X.l3, X.l4][i]; };
    s.my = { state };
    const crayon = G(C(.11, .11, .5, BLK, 0, -.08, 0, 14), C(.116, .116, .24, WHT, 0, .03, 0, 14), C(.118, .118, .1, BLK, 0, .1, 0, 14), C(.02, .095, .24, BLK, 0, .42, 0, 14)); crayon.scale.setScalar(1.3); crayon.position.set(-.5, .66, .22); crayon.rotation.z = .22; crayon.in(s.P.b.root);
    s.sfx.push(...X.d.map(t => ({ n: 'swish', t, g: .3 })), ...[X.l1, X.l2, X.l3, X.l4].map(t => ({ n: 'thud', t: t + .2, g: .3 })), { n: 'wrong', t: X.same, g: .25 }, { n: 'wrong', t: X.bad, g: .3 }, ...[X.swap, X.sw3, X.sw4].map(t => ({ n: 'whoosh', t, g: .45 })), { n: 'ding', t: X.diff, g: .3 }, { n: 'pop', t: X.green, g: .4 });
    signOn(s, 'JANE STREET', 'Only two colours #431', 0, -5.9, .9, 6.6);
    orbit(s, [[{ t: 0 }, top(19, [0, 0, -3.6]), 0], [{ t: 1.05 }, top(18.2, [0, 0, 0]), 1.3], [{ t: s.wt(6) - .5 }, top(19.6, [0, 0, -.05]), 1], [{ t: X.quip }, tilt(23, 54, [0, 0, 1.6], 0), 1.2]], .08);
    const man = guest(s, 'b', { from: 'right', x: 850, y: 595, h: 185, yaw: -.25, keep: 1 }); paint(s, 'b', WHT);
    return t => { man(t); base.visible = t > X.map; base.scale.setScalar(Math.max(.01, eo((t - X.map) / .5)));
      const [n, done] = state(t), now = n === 4 && t < X.l1 ? X.d.filter(a => t > a + .2).length : n;
      stages.forEach((cells, k) => cells.forEach(q => { q.o.visible = k === now && t > X.map + .1; if (!q.o.visible) return; let col = 2;
        if (done >= 0) { const T0 = swaps[n], L = LINES[n - 1], onSide = sideOf(L, q.m) > 0, far = abs(sideOf(L, q.m)) / Math.hypot(L[1][0] - L[0][0], L[1][1] - L[0][1]); const sw = T0 !== undefined && onSide ? t - T0 - far * .22 : -1; col = parity(q.m, T0 === undefined ? n : (sw > 0 ? n : n - 1)); q.o.position.y = -.07 + (sw > 0 && sw < .45 ? .45 * sin(PI * sw / .45) : 0); if (t > X.pick && n === 2 && t < X.swap && onSide) q.o.position.y = .18 * eo((t - X.pick) / .3); }
        else { q.o.position.y = -.07; if (n === 1 && t > X.red && sideOf(LINES[0], q.m) <= 0) col = 0; }
        if (n === 1) col = sideOf(LINES[0], q.m) <= 0 ? (t > X.red ? 0 : 2) : (t > X.blue ? 1 : 2);
        q.red.visible = col === 0; q.blue.visible = col === 1; q.blank.visible = col === 2; }));
      rods.forEach((o, i) => { const T0 = t < X.l1 - .1 ? X.d[i] : [X.l1, X.l2, X.l3, X.l4][i]; const q = cl((t - T0) / .35); o.visible = q > 0; o.position.y = 3 * (1 - eo(q)); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I431; const p = (x, z, y = .15) => P([x, y, z]);
    // two neighbours: the same colour is not allowed
    if (t > X.two && t < X.q) { const sq = (x, c) => box(g, x, p(0, 0)[1], 260, 260, c, I.p, cl((t - X.two) / .3)); const y = p(0, 0)[1]; box(g, 540, y, 600, 340, I.p, I.k, cl((t - X.two) / .3)); const ok = t > X.same + .9; sq(410, I.a); sq(670, ok ? I.b : I.a); if (t > X.share) k.seg(540, y - 130, 540, y + 130, I.k, 18, { casing: I.p }); if (t > X.same && !ok) k.cross(540, y, 90, I.p, cl((t - X.same) / .3), 30); if (ok) { k.disc('', 540, y, 62, I.p); k.tick(540, y, 38, I.k, cl((t - X.same - .9) / .25), 18); } }
    if (t > X.q && t < X.l1 - .1) { const v = p(0, 0); box(g, v[0], v[1], 190, 210, I.p, I.k, cl((t - X.q) / .3)); ink(g, '?', v[0], v[1], 180, I.a, cl((t - X.q) / .3)); }
    // points along a line, inside the map
    const span = (L, f) => [lerp(L[0][0], L[1][0], f), lerp(L[0][1], L[1][1], f)];
    const marks = (L, n, t0, q_, good) => { const xs = LINES.slice(0, n).filter(M => M !== L).map(M => { const u = sideOf(M, L[0]), v = sideOf(M, L[1]); return u * v < 0 ? u / (u - v) : -1; }).filter(f => f > 0); const F_ = [0, ...xs.sort((a, b) => a - b), 1]; F_.slice(1).forEach((f, i) => { const [x, z] = span(L, (f + F_[i]) / 2), v = p(x, z); const q = cl((t - t0 - i * .12) / .25); if (q <= 0) return; k.disc('', v[0], v[1], 46, good ? I.p : I.k, { k: q }); if (good) k.tick(v[0], v[1], 28, I.k, q, 14); else k.cross(v[0], v[1], 22, I.p, q, 13); }); };
    if (t > X.bad && t < X.swap) marks(LINES[1], 2, X.bad, 1, false);
    if (t > X.diff && t < X.l3) marks(LINES[1], 2, X.diff, 1, true);
    if (t > X.fine && t < X.l3) marks(LINES[0], 2, X.still, 1, true);
    if (t > X.pick && t < X.diff) { const L = LINES[1]; const sg = sideOf(L, [0, 3]) > 0 ? 1 : -1; const Q = clip([[-H, -H], [H, -H], [H, H], [-H, H]], L, 1).map(c => p(c[0], c[1])); k.pts(Q, I.p, 20, { close: 1, a: cl((t - X.pick) / .25), casing: I.k }); const m = mean(clip([[-H, -H], [H, -H], [H, H], [-H, H]], L, 1)); k.tag(t > X.swap ? 'swapped' : 'this side', p(m[0], m[1]), 'r', { k: cl((t - X.pick) / .25), z: 72 }); }
    [[X.l3, X.sw3], [X.l4, X.sw4]].forEach(([a, b], i) => { if (t > a && t < b + .5) { const m = mean(clip([[-H, -H], [H, -H], [H, H], [-H, H]], LINES[i + 2], 1)); k.tag(t > b ? 'swap' : 'new line', p(m[0], m[1]), 'r', { k: cl((t - a) / .25), z: 68 }); } });
    if (t > X.yes + .3 && t < X.quip) { const v = p(0, 0); k.disc('', v[0], v[1], 130, I.p, { k: cl((t - X.yes - .3) / .3) }); k.tick(v[0], v[1], 80, I.k, cl((t - X.yes - .4) / .3), 36); }
    // the only crayon he has
    if (t > X.green) { const pts = [[-2.9, 1.6], [-2.2, .5], [-2.3, 2.5], [-1.3, .7], [-1.5, 2.8], [-.4, 1.1], [-.6, 2.7], [.5, 1.3], [.1, 3], [1.1, 2.1]].map(([x, z]) => [x, .2, z]); k.path(pts, I.k, 26, { k: cl((t - X.green) / .9), casing: I.p }); }
  },
});
// ------------------------------------------------------------------ 450 · a chessboard from above. Horses seen from the side, then eight boxes of pairs
const I450 = { k: '#3b2314', a: '#c4501b', b: '#7fc8a9', p: '#fbf0d9' };
const SQ = .84, BX_ = c => (c - 3.5) * SQ, BL = i => (i - 4) * SQ;
const HORSE = [[-.27, .34], [.29, .34], [.29, .23], [.2, .21], [.27, .02], [.23, -.17], [.1, -.29], [.09, -.4], [.01, -.31], [-.09, -.27], [-.31, -.07], [-.29, .04], [-.2, .06], [-.03, -.03], [-.07, .09], [-.17, .21], [-.27, .23]];
const PAIR = [[[0, 0], [1, 2]], [[0, 1], [1, 3]], [[0, 2], [1, 0]], [[0, 3], [1, 1]]];
F.QQ450 = lesson({
  skin: skinOf(I450), n: 13, ask: 3, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I450), music: 'western*.4', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 62, ansH: 86,
  facts: [['2@knights', '', 'knights on a board'], ['2@none', '', 'none can take another', 'r']],
  cast: { h: ['s2 h:pony/black hat:cowboy/red t:shirt/red l:black f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'h:neutral+rest', 12: 'h:shock+hold', 13: 'h:happy+hold' },
  work: [['5@other', 'a jump changes colour'], ['6@32', 'every white square: {r|32} fit'], ['9@4', 'each box: at most {r|4}'], ['10@32', '8 boxes \u00d7 4 = 32, no more']], answer: ['11@32', '32 knights'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const base = R(7.2, .2, 7.2, BLK, 0, -.3, 0, .08); s.add(base);
    const cells = N(64, i => { const r = i / 8 | 0, c = i % 8; const o = G(B(SQ, .1, SQ, (r + c) % 2 ? BLK : WHT, 0, -.1, 0)); o.position.set(BX_(c), 0, BX_(r)); s.add(o); return { o, r, c }; });
    const flat = (k, h, c, y) => lay(HORSE.map(([x, z]) => [x * k, z * k]), y, h, c);
    const horse = () => { const o = G(flat(1.22, .09, BLK, .0), flat(1.04, .12, WHT, .02), flat(.9, .15, RED, .03), C(.035, .035, .03, WHT, -.03, .17, -.17, 10)); o.visible = false; s.add(o); return o; };
    const put = (o, r, c, q, lift = 0) => { o.visible = q > 0; if (q <= 0) return; o.position.set(BX_(c), lift + 1.6 * (1 - eo(q)), BX_(r)); };
    const white = N(64, i => [i / 8 | 0, i % 8]).filter(([r, c]) => (r + c) % 2 === 0);
    const army = white.map(() => horse()), few = N(4, () => horse()), one = horse(), pick = N(4, () => horse());
    const borders = N(8, i => { const bx = i % 2, by = i / 2 | 0; const x0 = BL(bx * 4) + .05, x1 = BL(bx * 4 + 4) - .05, z0 = BL(by * 2) + .05, z1 = BL(by * 2 + 2) - .05; const o = G(...ring([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], .1, .065, RED)); s.add(o); return o; });
    const X = s.X = { board: 1, few: w(2, 'knights') - .2, take: w(2, 'none') - .1, gone: w(3) - .2, one: w(5, 'knight') - .3, hop: w(5, 'other') - .25, wh: w(5, 'white') - .15, jumps: w(5, 'only') - .15, every: w(6, 'every') - .25, safe: w(6, 'safe') - .2, n32: w(6, '32') - .1, more: w(7, 'more') - .3, box: w(7, '8') - .15, pairs: w(8, 'pairs') - .5, jump: w(8, 'jump') - .2, one1: w(9, '1') - .2, four: w(9, '4') - .1, eight: w(10, '8') - .1, n: w(10, '32') - .15, back: w(11, '32') - .25, quip: w(12) - .55 };
    X.zoom = w(8, 'every') - .25; X.zoomOut = w(10) - .3;
    const fork = G(rod([0, -.3, 0], [0, .62, 0], .03, BLK), B(.3, .05, .05, BLK, 0, .62, 0), ...[-.12, 0, .12].map(x => rod([x, .64, 0], [x, .92, 0], .022, BLK))); fork.scale.setScalar(1.4); fork.in(s.P.h.arms[1].grip);
    const hay = G(R(.6, .36, .34, YEL, 0, 0, 0, .06), ...[-.16, .16].map(x => B(.05, .38, .36, BLK, x, 0, 0))); hay.add(...N(11, i => rod([-.3 + i * .06, .3, .1], [-.36 + i * .072, .46 + (i % 3) * .05, .14], .013, YEL))); hay.position.set(-.55, .36, .32); hay.in(s.P.h.root);
    s.sfx.push(...N(4, i => ({ n: 'thud', t: X.few + i * .16, g: .25 })), { n: 'wrong', t: X.take + .2, g: .25 }, { n: 'whoosh', t: X.hop, g: .35 }, ...N(8, i => ({ n: 'click', t: X.every + i * .14, g: .35 })), ...N(8, i => ({ n: 'click', t: X.box + i * .09, g: .35 })), ...N(4, i => ({ n: 'pop', t: X.pairs + i * .2, g: .35 })), ...N(8, i => ({ n: 'tick', t: X.eight + i * .13, g: .35 })), { n: 'thud', t: X.back, g: .4 });
    signOn(s, 'TWO SIGMA', 'Knights on a chessboard #450', 0, -5.9, .9, 6.6);
    const z1 = [BL(2), 0, BL(1)];
    orbit(s, [[{ t: 0 }, top(19, [0, 0, -3.6]), 0], [{ t: 1.05 }, top(17.8, [0, 0, 0]), 1.3], [{ t: s.wt(5) - .5 }, top(19.2, [0, 0, -.05]), 1], [{ t: X.zoom }, top(8, z1), 1.1], [{ t: X.zoomOut }, top(19.2, [0, 0, -.05]), 1.1], [{ t: X.quip }, tilt(23, 54, [0, 0, 1.6], 0), 1.2]], .06);
    const man = guest(s, 'h', { from: 'right', x: 850, y: 600, h: 210, yaw: -.3, keep: 1 }); paint(s, 'h', WHT);
    const FEW = [[1, 1], [2, 5], [5, 2], [6, 6]];
    return t => { man(t); base.visible = t > X.board; base.scale.setScalar(Math.max(.01, eo((t - X.board) / .5)));
      cells.forEach(q => { const b = cl((t - X.board - (q.r + q.c) * .04) / .3); q.o.visible = b > 0; q.o.scale.setScalar(Math.max(.01, eo(b))); });
      few.forEach((o, i) => { const [r, c] = FEW[i]; put(o, r, c, t < X.gone ? cl((t - X.few - i * .16) / .3) : 0); });
      // one knight on a white square, and the jump it can make
      const h = eio((t - X.hop) / .7); one.visible = t > X.one && t < X.every; if (one.visible) { const back2 = eio((t - X.wh) / .4); const k_ = h * (1 - back2); one.position.set(lerp(BX_(3), BX_(5), k_), 1.6 * (1 - eo(cl((t - X.one) / .3))) + 1.2 * sin(PI * cl(h < 1 ? h : back2)), lerp(BX_(3), BX_(4), k_)); }
      army.forEach((o, i) => { const [r, c] = white[i]; let q = cl((t - X.every - r * .12 - c * .04) / .3); if (t > X.more + .2) q = 0; if (t > X.back) q = cl((t - X.back - (r + c) * .03) / .3); put(o, r, c, q, t > X.safe && t < X.safe + .8 ? .25 * sin(PI * cl((t - X.safe - (r + c) * .02) / .4)) : 0); });
      borders.forEach((o, i) => { const q = cl((t - X.box - i * .09) / .3); o.visible = q > 0 && t < X.back; o.position.y = 1.5 * (1 - eo(q)); });
      pick.forEach((o, i) => { const [r, c] = PAIR[i][0]; put(o, r, c, t > X.one1 && t < X.zoomOut + .3 ? cl((t - X.one1 - i * .12) / .3) : 0); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I450; const p = (x, z, y = .2) => P([x, y, z]); const sq = (r, c, y) => p(BX_(c), BX_(r), y);
    if (t > X.quip) return;
    const jumpPath = (a, b, col, q, w = 16) => { if (q <= 0) return; const A = sq(a[0], a[1]), B_ = sq(b[0], b[1]), C_ = Math.abs(b[1] - a[1]) === 2 ? sq(a[0], b[1]) : sq(b[0], a[1]); const f = cl(q * 1.5), h = cl(q * 3 - 2); k.seg(A[0], A[1], lerp(A[0], C_[0], f), lerp(A[1], C_[1], f), col, w, { casing: I.p }); if (h > 0) k.arrow(C_[0], C_[1], B_[0], B_[1], col, w, { k: h, h: 40 }); };
    // two that can take each other: not allowed
    if (t > X.take && t < X.gone) { jumpPath([1, 1], [2, 3], I.a, cl((t - X.take) / .5)); const v = sq(2, 3); if (t > X.take + .4) { k.disc('', v[0], v[1], 48, I.p); k.cross(v[0], v[1], 26, I.a, cl((t - X.take - .4) / .25), 16); } }
    if (past(3) && t < X.one - .2) { const v = p(0, 0); box(g, v[0], v[1], 190, 210, I.p, I.k, on(3, .3)); ink(g, '?', v[0], v[1], 180, I.a, on(3, .3)); }
    // every square it can reach from a white one is black
    if (t > X.jumps && t < X.every) [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]].forEach(([dr, dc], i) => { const v = sq(3 + dr, 3 + dc); k.disc('', v[0], v[1], 31, I.a, { k: cl((t - X.jumps - i * .07) / .2) }); });
    if (t > X.safe && t < X.more) k.tag('all safe', [540, p(0, -1.3)[1]], 'r', { k: cl((t - X.safe) / .25), z: 80 });
    if (t > X.n32 && t < X.more) k.tag('32', [540, p(0, .4)[1]], 'r', { k: cl((t - X.n32) / .25), z: 200 });
    if (t > X.more && t < X.box) k.tag('any more?', p(0, 0), 'r', { k: cl((t - X.more) / .25), z: 100 });
    // the pairs: the same number at both ends of one jump
    const boxes = N(8, i => [(i / 2 | 0) * 2, (i % 2) * 4]);
    if (t > X.pairs && t < X.back && t <= X.eight) boxes.forEach(([r0, c0], b) => { const first = b === 0, zoomed = t > X.zoom && t < X.zoomOut + .4; if (!first && (zoomed || t < X.zoomOut)) return; const COL = [I.a, I.k, I.b, I.a];
      const P4 = PAIR.map((pr, i) => { const [a, z] = pr.map(([r, c]) => [r + r0, c + c0]); return { a, z, A: sq(a[0], a[1]), Z_: sq(z[0], z[1]), col: COL[i], tc: i === 2 ? I.k : I.p, q: first ? cl((t - X.pairs - i * .2) / .35) : 1, i }; }).filter(o => o.q > 0);
      // all the joins first, so no join runs over a number
      if (t < X.one1) { const step = (X.one1 - X.jump) / 4, cur = first && t > X.jump ? Math.min(3, (t - X.jump) / step | 0) : -1; P4.forEach(o => { if (cur < 0) k.seg(o.A[0], o.A[1], lerp(o.A[0], o.Z_[0], o.q), lerp(o.A[1], o.Z_[1], o.q), o.col, first ? 14 : 8, { casing: I.p }); }); const c = P4.find(o => o.i === cur); if (c) jumpPath(c.a, c.z, c.col, cl((t - X.jump - cur * step) / (step * .75)), 26); }
      const now = first && t > X.jump && t < X.one1 ? Math.min(3, (t - X.jump) / ((X.one1 - X.jump) / 4) | 0) : -1; P4.forEach(o => { const n = String(o.i + 1); if (now >= 0 && o.i !== now) return; if (t < X.one1) { const rr = first ? (zoomed ? 62 : 30) : 24; [o.A, o.Z_].forEach(v => k.disc(n, v[0], v[1], rr, o.col, { k: o.q, tc: o.tc })); } else if (first && zoomed) { const u = cl((t - X.one1 - .25 - o.i * .12) / .25); if (u > 0) { k.disc(n, o.Z_[0], o.Z_[1], 66, I.k, { k: u, tc: I.p }); k.cross(o.Z_[0], o.Z_[1], 66, I.a, u, 22); } } }); });
    if (t > X.four && t < X.zoomOut) { const v = p(BL(2), BL(2) + .42); k.tag('only 4 in this box', [540, v[1]], 'r', { k: cl((t - X.four) / .25), z: 68 }); }
    if (t > X.zoomOut + .6 && t < X.back) { boxes.forEach(([r0, c0], b) => { const q = cl((t - X.eight - b * .13) / .25); if (q <= 0) return; const v = p(BL(c0 + 2), BL(r0 + 1), .4); k.disc('4', v[0], v[1], 68, I.a, { k: q, tc: I.p }); }); if (t > X.n) k.tag('32 at most', [540, p(0, 0)[1]], 'r', { k: cl((t - X.n) / .25), z: 100 }); }
    if (t > X.back + .9) k.tag('32', [540, p(0, 0)[1]], 'r', { k: cl((t - X.back - .9) / .25), z: 220 });
  },
});
export default F;
