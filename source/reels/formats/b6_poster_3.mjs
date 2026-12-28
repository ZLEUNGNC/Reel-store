// b6 poster 3: a field of rocks, a floor plan, a flooded field. Four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, T, poly, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod, setRod, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const LOOK = { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.66, .66, .66], ground: [.5, .5, .5], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .2, aor: .2, sat: 1.1 }; const F = {};
// ---- one reel's inks: k dark, a first accent, b second accent, p paper
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const inks = ({ k, a, b, p }) => { const Cc = [rgb(k), rgb(a), rgb(b), rgb(p), rgb(a).map(v => v * .68 | 0)]; let T = null; return (out, t, s) => { const w = s.W_ || 1080, h = out.length / 4 / w, n = w * h; if (!T || T.length !== n) T = new Uint8Array(n);
  for (let q = 0, i = 0; q < n; q++, i += 4) { const r = out[i], g = out[i + 1], bl = out[i + 2], l = (r * 77 + g * 150 + bl * 29) >> 8; const x = q % w, y = (q / w) | 0; T[q] = r > 80 && r > g * 1.9 && r > bl * 1.7 ? (r < 118 ? 4 : 1) : r > 130 && g > bl * 1.7 && r > bl * 1.9 ? 2 : l < 70 ? 0 : l < 122 ? ((x + y) % 12 < 6 ? 0 : 3) : 3; }
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) { const m = Cc[T[q]], c = Cc[T[x ? q - 1 : q]], d = Cc[T[y ? q - w : q]], e = Cc[T[x < w - 1 ? q + 1 : q]], f = Cc[T[y < h - 1 ? q + w : q]], i = q * 4; out[i] = (m[0] * 4 + c[0] + d[0] + e[0] + f[0]) >> 3; out[i + 1] = (m[1] * 4 + c[1] + d[1] + e[1] + f[1]) >> 3; out[i + 2] = (m[2] * 4 + c[2] + d[2] + e[2] + f[2]) >> 3; } }; };
const headText = (g, s, y, c) => small(g, s, 540, y, 42, c, { font: 'InterX', z: 34, max: 1000 });
const skinOf = ({ k, a, b, p }) => ({ ...SK.poster, col: { w: k, s: k, g: a, b: k, n: k, r: a, p: a }, casing: p, discS: p, discT: p,
  panel(g, x, y, w, h, kind) { g.fillStyle = kind === 'answer' || kind === 'ask' || kind === 'pin' ? a : kind === 'chip' ? k : p; if (kind === 'board') { g.fillRect(0, y, 1080, 1920 - y); g.fillStyle = k; g.fillRect(0, y, 1080, 14); return; } if (kind === 'ask' || kind === 'pin') { const f = g.fillStyle; g.fillStyle = p; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = f; } g.fillRect(x, y, w, h); if (kind === 'chip') { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y + 4, w - 8, h - 8); } },
  ansT: p, askT: p, chipW: p, pauseB: k, pauseI: p, bul: (g, q, x, y, r, on, kk, c) => { g.save(); g.globalAlpha *= kk; g.fillStyle = c || (on ? a : k); g.fillRect(x - r, y - r, r * 2, r * 2); g.font = `${r * 1.35}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = p; g.fillText(q, x, y + r * .06); g.restore(); },
  head: (g, s, y) => { g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); SK.poster.head(g, s, y); g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); headText(g, s, y, k); },
  capt: { ...SK.poster.capt, c: k, c2: a, link: a, plate: g => { g.fillStyle = p; g.fillRect(0, 1484, 1080, 436); } }, capt2: { c: p, link: '#ffffff' },
  fin: { ...SK.poster.fin, w1: p, w2: k, w3: p, bell: p, chip: p, chipT: k, chipI: k, box: p, boxT: k, go: k, back: (g, q) => { g.fillStyle = a; g.fillRect(0, 0, 1080 * eo(q), 1920); } } });
// words drawn straight on the picture
const ink = (g, str, x, y, z, c, q = 1, al = 'center', halo) => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.font = `${z}px InterX`; g.letterSpacing = `${-.035 * z}px`; g.textAlign = al; g.textBaseline = 'middle'; if (halo) { g.lineJoin = 'round'; g.lineWidth = z * .22; g.strokeStyle = halo; g.strokeText(str, 0, z * .03); } g.fillStyle = c; g.fillText(str, 0, z * .03); g.letterSpacing = '0px'; g.restore(); };
const veil = (g, c, x, y, w, h, a) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.fillStyle = c; g.fillRect(x, y, w, h); g.restore(); };
const frame = (g, x, y, w, h, c, lw, q = 1, halo) => { if (q <= 0) return; g.save(); g.globalAlpha *= cl(q); g.lineJoin = 'miter'; if (halo) { g.strokeStyle = halo; g.lineWidth = lw + 10; g.strokeRect(x, y, w, h); } g.strokeStyle = c; g.lineWidth = lw; g.strokeRect(x, y, w, h); g.restore(); };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
// the firm's sign stands in front of the scene and lifts away
const signUp = (s, firm, title, x, y, w) => { const sg = plate(firm, title, 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: 'InterX', lw: .56, ly: .4, d: .1 }); sg.scale.setScalar(w / 8.5); s.add(sg); s.bnr = t => { const k = ei((t - 1.15) / 1.0); sg.position.set(x, y + 14 * k, 3); sg.visible = k < 1; }; };
const view_ = (at, h, el = 0, az = 0) => ({ at, az, el, fov: 8, h });
const hop = (t, t0, d = .45) => sin(PI * cl((t - t0) / d));
const BASE = { mood: 'day', look: LOOK, cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 60, ansH: 84 };
// a cast member as a figure I can stand anywhere: feet at (x, y), tall units high
const figure = (s, key, col) => { paint(s, key, col); const root = s.P[key].root; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1); root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(root), h = b.max.y - b.min.y, y0 = b.min.y; return (x, y, tall, z = .6, turn = 0) => { const sc = tall / h; root.scale.setScalar(sc); root.rotation.set(0, turn, 0); root.position.set(x, y - y0 * sc, z); }; };
// a flat blob facing us
const blob = (pts, col, z, d = .1) => poly(pts, d, col, 0, 0, z);

// ------------------------------------------------------------------ 85 · ten rocks on a field, seen from above. The fence is the straight line
const I85 = { k: '#14301f', a: '#cf431b', b: '#8fbc4c', p: '#f6eed8' };
const ROCKS = [[1, 1], [2, 2], [3, 3], [4, 1], [2, 3], [3, 5], [4, 7], [5, 4], [1, 5], [6, 1]];
const FX = gx => -.9 + (gx - 3.5) * .78, FY = gy => (gy - 4) * .74;
const fence = s => { const rail = B(1, .1, .1, RED, 0, -.05, 0), posts = N(16, () => G(B(.17, .34, .16, BLK, 0, -.17, 0), B(.09, .26, .18, RED, 0, -.13, 0))), o = G(rail, ...posts); s.add(o); return (a, b, q) => { o.visible = q > 0; if (q <= 0) return; const x0 = FX(a[0]), y0 = FY(a[1]), x1 = FX(b[0]), y1 = FY(b[1]), L = Math.hypot(x1 - x0, y1 - y0), l = L * Math.min(1, q), n = Math.max(2, Math.round(L / .48)); o.position.set(x0, y0, -.02); o.rotation.z = Math.atan2(y1 - y0, x1 - x0); rail.scale.x = Math.max(.01, l); rail.position.x = l / 2; posts.forEach((p, i) => { const u = i * L / n; p.visible = i <= n && u <= l + .01; p.position.x = u; }); }; };
const sheep = () => { const wool = [[-.34, 0, .3], [0, .1, .36], [.34, 0, .3], [-.14, -.1, .3], [.18, -.1, .3]]; const legs = [-.36, -.14, .16, .38].map(x => B(.11, .46, .1, BLK, x, -.6, .02)); const head = G(S(.23, BLK, 0, 0, 0, 2), S(.05, WHT, -.07, .06, .24, 1), S(.05, WHT, .09, .06, .24, 1), B(.2, .09, .1, BLK, -.24, .05, 0).rz(.4), B(.2, .09, .1, BLK, .24, .05, 0).rz(-.4)).at(-.62, .14, .3); const o = G(...wool.map(([x, y, r]) => S(r + .06, BLK, x, y, -.1, 2)), ...wool.map(([x, y, r]) => S(r, WHT, x, y, .12, 2)), ...legs, head); o.legs = legs; return o; };
F.QQ85 = lesson({
  ...BASE, skin: skinOf(I85), post: inks(I85), n: 14, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], music: 'folk*.45',
  facts: [['2@10', '', '10 rocks', 'r'], ['2@straight', 'fence:', '1 straight line'], ['3@caught', '', 'on the line: caught']],
  cast: { s: ['s1 h:crop/black hat:cowboy/black t:vest/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 's:flat+rest', 13: 's:worry+point', 14: 's:flat+rest' },
  work: [['6@diagonal', 'the diagonal: 3 rocks'], ['7@steep', 'from 1 rock: how steep?'], ['9@same', '1 across, 2 up, 3 times'], ['10@plus', '3 + the rock you’re on']], answer: ['12@4', '4 rocks'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the field: a frame and a quiet grid
    const x0 = FX(.4), x1 = FX(6.6), y0 = FY(.35), y1 = FY(7.65);
    s.add(B(x1 - x0 + .16, y1 - y0 + .16, .1, BLK, (x0 + x1) / 2, y0 - .08, -.6), B(x1 - x0, y1 - y0, .12, WHT, (x0 + x1) / 2, y0, -.55));
    for (let i = 1; i <= 6; i++) s.add(B(.035, y1 - y0, .1, YEL, FX(i), y0, -.45)); for (let j = 1; j <= 7; j++) s.add(B(x1 - x0, .035, .1, YEL, (x0 + x1) / 2, FY(j) - .017, -.45));
    const rocks = ROCKS.map(([a, b], i) => { const r = .27, o = G(blob(N(8, k => { const an = k / 8 * TAU + i, q = r * (1 + .18 * sin(k * 2.3 + i * 1.7)); return [q * cos(an), q * .86 * sin(an)]; }), BLK, .1, .16), blob([[-.14, .02], [-.05, .13], [.06, .11], [-.02, .03]], WHT, .2, .04)); s.add(o); return o; });
    const X = s.X = { rocks: w(2, '10') - .5, fence: w(2, 'fence') - .25, caught: w(3, 'rock') - .1, hit: w(3, 'caught') - .1, gone: s.u[3].s - .1, diag: w(6, 'diagonal') - .3, c: ['1', '2', '3'].map(q => w(6, q) - .1), better: w(6, 'better') - .3,
      pick: w(7, 'pick') - .3, stand: w(7, 'stand') - .1, look: w(7, 'look') - .1, steep: w(7, 'steep') - .2, two: w(8, '2') - .2, line: w(8, 'line') - .2, corner: w(9, 'corner') - .2, s1: w(9, '1') - .2, s2: w(9, '2#2') - .2, just: w(9, 'steep') - .2, s3: w(9, '3') - .2, again: w(9, 'again') - .2,
      three: w(10, '3') - .1, plus: w(10, 'plus') - .1, every: w(11, 'every') - .2, more: w(11, '4') - .2, ans: w(12, '4') - .1, quip: s.u[12].s - .55, out: w(13, 'get') - .2 };
    s.sfx.push(...ROCKS.map((q, i) => ({ n: 'thud', t: X.rocks + i * .07, g: .18 })), { n: 'slide', t: X.fence, g: .35 }, { n: 'ding', t: X.hit, g: .35 }, ...X.c.map(t => ({ n: 'click', t, g: .45 })), { n: 'slide', t: X.diag, g: .3 }, ...[X.s1, X.s2, X.s3].map(t => ({ n: 'pop', t, g: .45 })), { n: 'coin', t: X.plus, g: .45 }, { n: 'slide', t: X.again, g: .35 }, { n: 'ding', t: X.ans, g: .35 }, { n: 'swish', t: X.quip, g: .4 }, { n: 'pop', t: X.out, g: .35 });
    signUp(s, 'HSBC', 'Most rocks on one line #85', 0, 0, 7.6);
    orbit(s, [[{ t: 0 }, view_([0, 0, 0], 15), 0], [{ t: 1.1 }, view_([0, 0, 0], 14.4), 1.4], [{ t: s.u[4].s + 2.3 }, view_([0, 0, 0], 16), .9]], .06);
    const f1 = fence(s), f2 = fence(s), man = figure(s, 's', YEL), ewe = sheep(); s.add(ewe);
    // where the farmer is, as a point of the grid
    const HOPS = [0, 1, 2, 3, 9, 7, 6, 5, 8, 4, 0], span = X.more - X.every - .1;
    s.my = { at: t => { if (t < X.every) { const q = eio((t - X.pick) / Math.max(.6, X.stand - X.pick + .3)); return [lerp(-2.2, 1, q), 1, q > 0 && q < 1 ? abs(sin(q * 9)) * .2 : 0]; } const u = cl((t - X.every) / span) * 10, i = Math.min(9, Math.floor(u)), f = eio(cl((u - i) * 1.6)), a = ROCKS[HOPS[i]], b = ROCKS[HOPS[i + 1]]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), sin(PI * f) * .5 * (u < 10 ? 1 : 0)]; }, hop: i => X.every + i / 10 * span, HOPS };
    return t => {
      rocks.forEach((o, i) => { const q = cl((t - X.rocks - i * .07) / .3); const [a, b] = ROCKS[i]; o.visible = t > .0; const lift = q < 1 && t > X.rocks ? (1 - eo(q)) * .9 : 0; o.position.set(FX(a), FY(b) + lift + (i === 4 || i === 2 ? .18 * hop(t, X.hit) : 0), 0); });
      // the first fence shows the rules, the second is the working
      if (t > X.fence && t < X.gone) f1([.45, 3], [6.55, 3], eo((t - X.fence) / .7)); else f1([0, 0], [1, 1], 0);
      if (t > X.diag && t < X.pick + .2) f2([.55, .55], [3.6, 3.6], eo((t - X.diag) / .7)); else if (t > X.again) f2([.8, .6], [4.2, 7.4], eo((t - X.again) / .8)); else f2([0, 0], [1, 1], 0);
      // the farmer
      const [gx, gy, h] = s.my.at(t), q = eio((t - X.quip) / .7); man(lerp(FX(gx), 2.95, q), lerp(FY(gy) + .05 + h, -2.55, q) + .5 * sin(PI * q), lerp(1.5, 4.3, q), lerp(.6, 1, q), -.35 * q); s.P.s.root.visible = t > X.pick;
      // the sheep turns up beside him and strolls round the end of the fence
      const e = eo((t - X.quip - .1) / .6), go = cl((t - X.out) / 2.2); ewe.visible = t > X.quip + .1; ewe.scale.setScalar(1.45); ewe.position.set(lerp(lerp(8, .5, e), -3.9, eio(go)), -2.05 + .12 * abs(sin(go * 22)) * (go < 1 ? 1 : 0), 1.2); ewe.legs.forEach((l, i) => { l.rotation.z = go > 0 && go < 1 ? .4 * sin(go * 40 + i * PI) : 0; }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I85; const p = (gx, gy) => P([FX(gx), FY(gy), .3]); if (t < 1.6) return;
    const u = p(2, 1)[0] - p(1, 1)[0], quip = t > X.quip;
    const ring = (i, c, q, r = .43) => { if (q <= 0) return; const v = p(...ROCKS[i]); g.save(); g.globalAlpha *= cl(q); g.beginPath(); g.arc(v[0], v[1], u * r * (1 + .4 * (1 - eo(q))), 0, TAU); g.strokeStyle = I.p; g.lineWidth = 16; g.stroke(); g.strokeStyle = c; g.lineWidth = 9; g.stroke(); g.restore(); };
    const dim = (list, a) => { if (a <= 0) return; ROCKS.forEach(([x, y], i) => { if (list.includes(i)) return; const v = p(x, y); g.save(); g.globalAlpha *= .7 * cl(a); g.beginPath(); g.arc(v[0], v[1], u * .4, 0, TAU); g.fillStyle = I.p; g.fill(); g.restore(); }); };
    const beside = (i, str, q, dx = -.56, dy = -.3, c = I.a) => { if (q <= 0) return; const v = p(...ROCKS[i]); k.disc(str, v[0] + u * dx, v[1] + u * dy, 30, c, { k: cl(q), tc: I.p }); };
    const side = (str, y, q, z = 52, c = 'w') => { if (q > 0) k.tag(str, [887, y], c, { k: cl(q), z }); };
    const top = () => P([0, 0, 0])[1];
    const mid = top(); if (quip) return;
    if (t > X.caught && t < X.gone) { ring(4, I.a, (t - X.hit) / .3); ring(2, I.a, (t - X.hit) / .3); if (t > X.hit) side('caught: 2', mid, (t - X.hit) / .25, 56, 'r'); }
    if (t > X.gone && t < X.diag) side('most = ?', mid, on(4, .3), 60, 'r');
    // the diagonal
    if (t > X.diag && t < X.pick) { dim([0, 1, 2], (t - X.c[0]) / .3); [0, 1, 2].forEach((i, n) => { ring(i, I.a, (t - X.c[n]) / .25); beside(i, String(n + 1), (t - X.c[n]) / .25); }); if (t > X.better) side('better?', mid, (t - X.better) / .25, 58, 'r'); }
    // lines from the rock you stand on
    const spoke = (i, a, c, lw = 8, q = 1) => { const A = p(1, 1), B_ = p(...ROCKS[i]); k.seg(A[0], A[1], lerp(A[0], B_[0], cl(q)), lerp(A[1], B_[1], cl(q)), c, lw, { a, casing: I.p }); };
    if (t > X.look && t < X.corner) { const pair = t > X.two; for (let i = 1; i < 10; i++) { const q = (t - X.look - (i - 1) * .2) / .3; if (q <= 0) continue; const hot = pair && (i === 1 || i === 2); spoke(i, hot ? 1 : pair ? .18 : .75, hot ? I.a : I.k, hot ? 12 : 6, q); }
      if (pair) { ring(1, I.a, (t - X.two) / .25); ring(2, I.a, (t - X.two - .15) / .25); if (t > X.line) { side('same steep', mid - 40, (t - X.line) / .25, 46, 'r'); side('same line', mid + 40, (t - X.line) / .25, 46, 'r'); } } }
    // the corner rock
    const STEP = [[4, 1, 2, X.s1], [5, 2, 4, X.s2], [6, 3, 6, X.s3]];
    if (t > X.corner && t < X.every) { ring(0, I.k, (t - X.corner) / .25, .5); }
    if (t > X.s1 && t < X.three) { const now = t > X.s3 ? 2 : t > X.s2 ? 1 : 0, all = t > X.again; dim(all ? [0, 4, 5, 6] : [0, ...STEP.slice(0, now + 1).map(q => q[0])], (t - X.s1) / .3);
      STEP.forEach(([i, dx, dy, T0], n) => { if (t < T0) return; spoke(i, 1, I.k, 7, (t - T0) / .35); ring(i, I.a, (t - T0) / .25);
        if (n === now && !all) { const A = p(1, 1), C_ = p(1 + dx, 1), D_ = p(1 + dx, 1 + dy); k.arrow(A[0], A[1] + 6, C_[0], C_[1] + 6, 'r', 12, { k: cl((t - T0) / .35), h: 30 }); k.arrow(C_[0], C_[1], D_[0], D_[1] + 26, 'r', 12, { k: cl((t - T0 - .35) / .45), h: 30 }); }
        const y = mid - 190 + n * 170, q = (t - T0) / .25; side(`${dx} across`, y, q, 50, n === now || all ? 'r' : 'w'); side(`${dy} up`, y + 68, q, 50, n === now || all ? 'r' : 'w'); });
      if (t > X.just && t < X.s3) side('just as steep', mid + 200, (t - X.just) / .25, 42);
    }
    if (t > X.three && t < X.every) { dim([0, 4, 5, 6], 1); [4, 5, 6].forEach((i, n) => { ring(i, I.a, 1); beside(i, String(n + 1), (t - X.three - n * .2) / .25); }); ring(0, I.a, (t - X.plus) / .25, .5); beside(0, '+1', (t - X.plus) / .25, -.75, .45, I.k); side(t > X.plus ? '3 + 1 = 4' : '3 rocks', mid, (t - X.three) / .25, 56, 'r'); }
    // from every rock
    if (t > X.every && t < X.more) { const [gx, gy] = s.my.at(t); const A = p(gx, gy); ROCKS.forEach(q => { const B_ = p(...q); k.seg(A[0], A[1], B_[0], B_[1], I.k, 4, { a: .4, casing: null }); }); const n = Math.min(10, 1 + Math.floor(cl((t - X.every) / (X.more - X.every - .1)) * 10)); side('checked', mid - 40, 1, 46); side(`${n} of 10`, mid + 36, 1, 54, 'r'); }
    if (t > X.more) { dim([0, 4, 5, 6], (t - X.more) / .3); [0, 4, 5, 6].forEach((i, n) => { ring(i, I.a, 1); if (t > X.ans) beside(i, String(n + 1), (t - X.ans - n * .1) / .2); }); side('most: 4', mid, (t - X.more) / .25, 60, 'r'); }
  },
});

// ------------------------------------------------------------------ 187 · the plan of a floor, three squares by three, and five tiles outlined on it
const I187 = { k: '#23203a', a: '#0f7f8c', b: '#f29a55', p: '#fbf1e4' };
const TILES = [[1, 1, 3, 3], [3, 1, 4, 2], [3, 2, 4, 4], [1, 3, 2, 4], [2, 3, 3, 4]], AREA = [4, 1, 2, 1, 1];
const TX = c => -.75 + (c - 2.5) * 1.75, TY = r => (r - 2.5) * 1.75;
const OUTER = [[1, 1], [4, 1], [1, 4], [4, 4]], PAIRS = [[3, 2], [3, 1], [1, 3], [2, 3], [2, 4], [3, 3], [3, 4], [4, 2]];
const dotsAt = ([x, y]) => TILES.flatMap(([a, b, c, d], i) => [[a, b, 1, 1], [a, d, 1, -1], [c, b, -1, 1], [c, d, -1, -1]].filter(q => q[0] === x && q[1] === y).map(q => ({ i, sx: q[2], sy: q[3] })));
F.QQ187 = lesson({
  ...BASE, skin: skinOf(I187), post: inks(I187), n: 15, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], music: 'quirky*.45',
  facts: [['2@5', '', '5 tiles', 'r'], ['2@floor', 'floor:', '3 by 3'], ['3@gaps', '', 'no gaps, no overlaps']],
  cast: { b: ['s1 h:bun/black t:apron/red l:black f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, acts: { 1: 'b:flat+rest', 14: 'b:worry+hold', 15: 'b:flat+hold' },
  work: [['6@add', 'area: 4+1+2+1+1 = {r|9}'], ['7@gap', 'a gap + an overlap: also 9'], ['10@single', 'single dot: outside corners'], ['11@pair', 'elsewhere: pairs. Alone: {r|4}']], answer: ['13@perfectly', 'they fit'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const side = 5.25, cx = TX(2.5);
    s.add(B(side + .3, side + .3, .1, BLK, cx, -side / 2 - .15, -.6), B(side + .12, side + .12, .12, WHT, cx, -side / 2 - .06, -.55));
    const X = s.X = { plan: w(2, 'plan') - .2, five: w(2, '5') - .1, corners: w(2, 'corners') - .3, floor: w(2, 'floor') - .2, by: w(2, 'by') - .1, gap: w(3, 'gaps') - .4, over: w(3, 'overlap') - .5, back: s.u[3].s - .2, how: w(4, 'tell') - .2,
      area: [w(6, '4') - .1, w(6, '1') - .1, w(6, '2') - .1, w(6, '1#2') - .1, w(6, '1#3') - .1], nine: w(6, '9') - .1, out: w(6, 'outside') - .2, three: w(6, '3') - .1, nine2: w(6, '9#2') - .1,
      g2: w(7, 'gap') - .4, o2: w(7, 'overlap') - .3, still: w(7, 'add') - .2, look: w(8, 'corners') - .2, dot: w(8, 'dot') - .2, even: w(9, 'even') - .2, two: w(9, '2') - .1, four: w(9, '4') - .1, one: w(10, '1') - .1, single: w(10, 'single') - .2, out4: w(10, '4') - .2,
      pairs: ['2', '2#2', '2#3', '2#4'].map(q => w(11, q) - .1), every: w(11, 'pair') - .5, own: w(11, '4') - .1, right: w(11, 'right') - .1, a1: w(12, 'area') - .1, c1: w(12, 'corners') - .1, both: w(12, 'perfect') - .2, lay: w(13, 'these') - .25, quip: s.u[13].s - .5 };
    s.sfx.push(...TILES.map((q, i) => ({ n: 'click', t: X.five + i * .14, g: .3 })), { n: 'slide', t: X.gap, g: .3 }, { n: 'wrong', t: X.over + .5, g: .25 }, ...X.area.map(t => ({ n: 'pop', t, g: .4 })), { n: 'slide', t: X.g2, g: .3 }, { n: 'wrong', t: X.still + .4, g: .3 }, ...N(5, i => ({ n: 'click', t: X.dot + i * .25, g: .35 })), ...X.pairs.map(t => ({ n: 'pop', t, g: .4 })), { n: 'ding', t: X.own, g: .35 }, ...N(5, i => ({ n: 'thud', t: X.lay + i * .22 + .3, g: .4 })));
    signUp(s, 'DELOITTE', 'Do they fit perfectly #187', 0, 0, 7.6);
    orbit(s, [[{ t: 0 }, view_([0, 0, 0], 15.4), 0], [{ t: 1.1 }, view_([0, 0, 0], 15), 1.4], [{ t: s.u[5 - 1].e + 2.3 }, view_([0, 0, 0], 16), .9]], .06);
    const real = TILES.map(([a, b, c, d], i) => { const W_ = (c - a) * 1.75 - .1, H = (d - b) * 1.75 - .1, col = i % 2 === 0 && i !== 4 ? YEL : RED, o = G(B(W_, H, .2, col, 0, -H / 2, 0), B(W_ - .3, .08, .22, WHT, 0, H / 2 - .2, 0)); s.add(o); return { o, x: (TX(a) + TX(c)) / 2, y: (TY(b) + TY(d)) / 2 }; });
    const grout = B(side, side, .1, BLK, cx, -side / 2, -.4); s.add(grout);
    const lady = guest(s, 'b', { from: 'right', x: 940, y: 610, h: 165, yaw: -.4 }); paint(s, 'b', YEL);
    const pail = G(poly([[-.42, .42], [.42, .42], [.3, -.42], [-.3, -.42]], .4, BLK), poly([[-.33, .32], [.33, .32], [.24, -.34], [-.24, -.34]], .44, RED), T(.34, .045, BLK, 0, .46, 0, 20), B(.9, .12, .46, BLK, 0, .36, 0)); s.add(pail);
    return t => { lady(t);
      grout.visible = t > X.lay; real.forEach((r, i) => { const q = cl((t - X.lay - i * .22) / .4); r.o.visible = q > 0; r.o.position.set(r.x, r.y + 9 * (1 - eo(q)), 0); });
      pail.visible = t > s.gst; if (pail.visible) { const q = eo((t - s.gst) / .5); place(s, t, pail, { x: 848 + 600 * (1 - q), y: 868, h: 140, unit: .7, up: 0, near: .35, roll: .06 * sin(t * 3) }); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I187; const p = (c, r) => P([TX(c), TY(r), .1]); if (t < 1.6) return;
    const u = p(2, 1)[0] - p(1, 1)[0];
    const fade = 1 - cl((t - X.lay - 1.0) / .4); if (fade <= 0) return;
    const rect = (a, b, c, d, fill, fa, line, lw = 9, la = 1) => { const v = p(a, d), z = p(c, b); g.save(); if (fill && fa > 0) { g.globalAlpha = cl(fa) * fade; g.fillStyle = fill; g.fillRect(v[0] + 5, v[1] + 5, z[0] - v[0] - 10, z[1] - v[1] - 10); } if (line && la > 0) { g.globalAlpha = cl(la) * fade; g.strokeStyle = line; g.lineWidth = lw; g.strokeRect(v[0] + 4, v[1] + 4, z[0] - v[0] - 8, z[1] - v[1] - 8); } g.restore(); };
    const laid = t > X.lay;
    // the floor's own squares
    g.save(); g.globalAlpha = .28 * fade; g.setLineDash([12, 12]); g.strokeStyle = I.k; g.lineWidth = 4; if (!laid) for (let i = 2; i <= 3; i++) { const a = p(i, 1), b = p(i, 4), c = p(1, i), d = p(4, i); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.moveTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.stroke(); } g.restore();
    // where a tile is now: the small bottom-right one gets pushed about to show what goes wrong
    const move = () => { let dx = 0, dy = 0; if (t > X.gap && t < X.back) { const out = eio((t - X.gap) / .4) * (1 - eio((t - X.over) / .35)); dx = .3 * out; dy = .58 * eio((t - X.over - .25) / .4) * (1 - eio((t - X.back + .35) / .3)); } if (t > X.g2 && t < s.u[7].s) dy = .58 * eio((t - X.g2) / .6) * (1 - eio((t - s.u[7].s + .35) / .3)); return [dx, dy]; };
    const [mx, my] = move();
    let hotTile = -1; X.area.forEach((T0, i) => { if (t > T0 && t < X.nine) hotTile = i; });
    if (!laid) TILES.forEach(([a, b, c, d], i) => { const q = cl((t - X.five - i * .14) / .3); if (q <= 0) return; const ox = i === 1 ? mx : 0, oy = i === 1 ? my : 0; const hot = i === hotTile; const fa = hot ? .85 : hotTile >= 0 ? .12 : t > X.look && t < X.lay ? .12 : .32; rect(a + ox, b + oy, c + ox, d + oy, hot ? I.a : I.b, q * fa, I.k, hot ? 13 : 9, q); });
    if (!laid && my > .25) rect(3, 2, 4, 1 + my + 1 - .0, I.a, .8, null);
    if (!laid && mx > .15 && my < .1) rect(3, 1, 3 + mx, 2, I.p, 1, I.a, 8);
    const right = 912, mid = P([0, 0, 0])[1];
    const tag = (str, y, q, z = 52, c = 'w', x = right) => { if (q > 0) k.tag(str, [x, y], c, { k: cl(q), z, a: fade }); };
    if (t > X.corners && t < X.floor) OUTER.concat(PAIRS).forEach(([x, y], i) => { const v = p(x, y); k.cross(v[0], v[1], 18, 'r', cl((t - X.corners - i * .05) / .25), 9); });
    if (t > X.floor && t < s.u[2].s) { const a = p(1, 1), b = p(4, 1), c = p(4, 4); k.dim([TX(1), TY(1) - .34, .2], [TX(4), TY(1) - .34, .2], '3', 'r', { k: cl((t - X.floor) / .4), z: 56 }); k.dim([TX(4) + .45, TY(1), .2], [TX(4) + .45, TY(4), .2], '3', 'r', { k: cl((t - X.by) / .4), z: 56 }); }
    if (t > X.gap + .4 && t < X.over) tag('gap', p(3, 1.5)[1], (t - X.gap - .4) / .25, 56, 'r');
    if (t > X.over + .6 && t < X.back) tag('overlap', p(3, 2.3)[1], (t - X.over - .6) / .25, 50, 'r');
    if (t > X.how && t < s.u[5].s) tag('fit?', mid, (t - X.how) / .25, 70, 'r');
    // the areas, one tile at a time, and the sum beside
    if (t > X.area[0] && t < X.look) { const folded = t > X.g2 && t < s.u[7].s; TILES.forEach(([a, b, c, d], i) => { const q = cl((t - X.area[i]) / .25); if (q <= 0) return; const ox = i === 1 ? mx : 0, oy = i === 1 ? my : 0; const v = p((a + c) / 2 + ox, (b + d) / 2 + oy + (i === 1 && my > .25 ? -.12 : 0)); k.disc(String(AREA[i]), v[0], v[1], 40, hotTile === i ? I.k : I.a, { k: q, tc: I.p }); });
      const top_ = p(1, 4)[1] + 30; const n = X.area.filter(T0 => t > T0).length; if (!folded) AREA.slice(0, n).forEach((v, i) => tag(i ? `+ ${v}` : String(v), top_ + i * 64, (t - X.area[i]) / .2, 52, hotTile === i ? 'r' : 'w'));
      if (t > X.nine) tag(folded ? (t > X.still ? 'still 9' : '= 9') : '= 9', folded ? top_ + 20 : top_ + 5 * 64 + 8, (t - X.nine) / .25, 62, 'r'); }
    if (t > X.out && t < X.g2) rect(1, 1, 4, 4, null, 0, I.a, 20);
    if (t > X.three && t < X.g2) tag('3 × 3 = 9', p(1, 1)[1] - 30, (t - X.three) / .25, 48, 'r');
    if (t > X.g2 + .5 && t < s.u[7].s) { tag('gap', p(3, 1.3)[1], (t - X.g2 - .5) / .25, 50, 'r'); }
    if (t > X.o2 + .3 && t < s.u[7].s) tag('overlap', p(3, 2.35)[1], (t - X.o2 - .3) / .25, 46, 'r');
    // ---- the dots: each sits just inside its own tile's corner, so you can count them
    const dot = (x, y, d, a, c, q) => { const v = p(x, y); g.save(); g.globalAlpha = a * fade; g.translate(v[0] + d.sx * u * .1, v[1] - d.sy * u * .1); const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.beginPath(); g.arc(0, 0, 17 * e, 0, TAU); g.fillStyle = c; g.fill(); g.lineWidth = 5; g.strokeStyle = I.p; g.stroke(); g.restore(); };
    const loop = (x, y, q, c = I.a, r = .25) => { if (q <= 0) return; const v = p(x, y); g.save(); g.globalAlpha = cl(q) * fade; g.beginPath(); g.arc(v[0], v[1], u * r * (1 + .5 * (1 - eo(q))), 0, TAU); g.strokeStyle = I.p; g.lineWidth = 17; g.stroke(); g.strokeStyle = c; g.lineWidth = 10; g.stroke(); g.restore(); };
    if (t > X.dot && !laid) {
      const cancel = i => i < 4 ? X.pairs[i] : X.every + (i - 4) * .12;
      PAIRS.forEach((pt, n) => { const gone = cl((t - cancel(n) - .3) / .3); const lit = (t > X.pairs[0] && t > cancel(n) && t < cancel(n) + .5) || (n === 0 && t > X.two && t < X.four); let a = 1 - .85 * gone; if (t > X.one && t < X.pairs[0]) a = .25; dotsAt(pt).forEach(d => { const q = cl((t - X.dot - d.i * .25) / .25); if (q > 0) dot(pt[0], pt[1], d, a, lit ? I.a : I.k, q); }); if (lit) loop(pt[0], pt[1], (t - (n === 0 && t < X.four ? X.two : cancel(n))) / .2); });
      OUTER.forEach((pt, n) => { const lit = t > X.out4; dotsAt(pt).forEach(d => { const q = cl((t - X.dot - d.i * .25) / .25); if (q > 0) dot(pt[0], pt[1], d, 1, lit ? I.a : I.k, q); }); if (t > X.out4) loop(pt[0], pt[1], (t - X.out4 - n * .12) / .25); });
    }
    if (t > X.two && t < X.one) tag('2 dots', p(3, 2)[1], (t - X.two) / .25, 52, 'r');
    if (t > X.four && t < X.one) { const y = mid - 190, c = right; g.save(); g.globalAlpha = cl((t - X.four) / .25); g.strokeStyle = I.k; g.lineWidth = 8; for (const i of [-1, 0]) for (const j of [-1, 0]) g.strokeRect(c + i * 80, y + j * 80, 80, 80); for (const i of [-1, 1]) for (const j of [-1, 1]) { g.beginPath(); g.arc(c + i * 22, y + j * 22, 16, 0, TAU); g.fillStyle = I.a; g.fill(); } g.restore(); tag('or 4', y + 135, (t - X.four) / .25, 52, 'r'); }
    if (t > X.single && t < X.pairs[0]) { tag('1 dot:', mid - 36, (t - X.single) / .25, 50, 'r'); tag('outside', mid + 36, (t - X.single) / .25, 50, 'r'); }
    if (t > X.pairs[0] && t < X.own) { const n = X.pairs.filter(T0 => t > T0).length; tag(t > X.every ? 'all pairs' : N(n, () => '2').join(', '), mid, (t - X.pairs[0]) / .2, 52, 'r'); }
    if (t > X.own && t < s.u[11].s) { tag('4 alone', mid, (t - X.own) / .25, 56, 'r'); OUTER.forEach(([x, y], n) => { const v = p(x, y), dx = x === 1 ? -54 : 54, dy = y === 1 ? -6 : 6; if (t > X.right) k.tick(v[0] + dx, v[1] + dy, 30, 'r', cl((t - X.right - n * .15) / .3), 14); else k.disc(String(n + 1), v[0] + dx, v[1] + dy, 28, I.a, { k: cl((t - X.own - n * .12) / .2), tc: I.p }); }); }
    if (t > X.a1 && !laid) { [['area', X.a1, -70], ['corners', X.c1, 70]].forEach(([str, T0, dy]) => { if (t < T0) return; tag(str, mid + dy, (t - T0) / .25, 50); k.tick(right, mid + dy + 66, 30, 'r', cl((t - T0 - .2) / .3), 14); }); if (t > X.both) rect(1, 1, 4, 4, null, 0, I.a, 20); }
  },
});

// ------------------------------------------------------------------ 157 · a flooded field from above. Green squares are dry and stand up out of the water
const I157 = { k: '#14263a', a: '#1f6fce', b: '#a8d14f', p: '#f5f0df' };
const MAP = ['11001', '10001', '00110', '01000', '11011'];
const PIECES = [[[0, 0], [0, 1], [1, 0]], [[0, 4], [1, 4]], [[2, 2], [2, 3]], [[3, 1], [4, 0], [4, 1]], [[4, 3], [4, 4]]], AT = [[0, 0], [0, 4], [2, 3], [4, 1], [4, 4]];
const SQ = .0 + 1.08, WX = x => -.75 + (x - 2) * SQ, WY = y => (2 - y) * SQ;
const dry = (r, c) => r >= 0 && r < 5 && c >= 0 && c < 5 && MAP[r][c] === '1';
const beside4 = (r, c) => [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
const touching = (r, c) => PIECES.map((q, i) => q.some(([a, b]) => beside4(r, c).some(([x, y]) => x === a && y === b)) ? i : -1).filter(i => i >= 0);
const makes = (r, c) => 1 + touching(r, c).reduce((a, i) => a + PIECES[i].length, 0);
const WET = N(25, i => [i / 5 | 0, i % 5]).filter(([r, c]) => !dry(r, c));
F.QQ157 = lesson({
  ...BASE, skin: skinOf(I157), post: inks(I157), n: 16, ask: 5, feats: ['Brainteasers', 'Logic games', 'Timed OA prep'], music: 'lofi*.5',
  facts: [['2@5', 'field:', '5 by 5'], ['3@1', 'pump:', '1 more square', 'r'], ['4@side', 'joined:', 'sides only']],
  cast: { j: ['s1 h:curly/black t:tee/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, acts: { 1: 'j:flat+rest', 15: 'j:sad+hold', 16: 'j:flat+hold' },
  work: [['7@4', 'grow a 3: only {r|4}'], ['9@write', 'pieces: 3, 2, 2, 3, 2'], ['11@5', '2 + 2 + 1 = {r|5}'], ['12@6', '3 + 2 + 1 = {r|6}']], answer: ['14@6', '6 squares'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(5 * SQ + .24, 5 * SQ + .24, .1, BLK, WX(2), WY(2) - 5 * SQ / 2 - .12, -.7));
    const water = N(25, i => { const r = i / 5 | 0, c = i % 5; s.add(B(SQ - .05, SQ - .05, .12, RED, WX(c), WY(r) - SQ / 2 + .025, -.6)); const wave = G(...[[-.16, .14], [.14, -.18]].map(([x, y]) => G(...[-1, 0, 1].map(j => B(.17, .045, .04, WHT, j * .14, j ? -.03 : .03, 0))).at(x, y, 0))); s.add(wave); return { wave, r, c }; });
    const land = () => { const o = G(B(SQ - .06, SQ - .06, .2, BLK, 0, -(SQ - .06) / 2, -.1), B(SQ - .2, SQ - .2, .2, YEL, 0, -(SQ - .2) / 2 + .03, 0), ...[[-.22, .1], [.2, -.16], [.16, .24]].map(([x, y]) => G(B(.04, .17, .04, BLK, -.05, 0, 0).rz(.4), B(.04, .2, .04, BLK, 0, 0, 0), B(.04, .17, .04, BLK, .05, 0, 0).rz(-.4)).at(x, y, .12))); s.add(o); return o; };
    const lands = N(25, i => land());
    const X = s.X = { field: w(2, 'field') - .3, five: w(2, '5') - .1, five2: w(2, '5#2') - .1, dry: w(2, 'dry') - .5, pump: w(3, 'pump') - .2, one: w(3, '1') - .1, any: w(3, 'anywhere') - .1, side: w(4, 'side') - .4, corner: w(4, 'Corners') - .1,
      big: w(7, 'biggest') - .2, three: w(7, '3') - .1, more: w(7, '1') - .2, four: w(7, '4') - .1, between: w(8, 'between') - .3, joins: w(8, 'joins') - .2,
      num: ['3', '2', '2#2', '3#2', '2#3'].map(q => w(9, q) - .12), go: w(10, 'wet') - .4, addup: w(10, 'add') - .1, plus: w(10, '1') - .1, t5: w(11, 'This') - .2, a: w(11, '2') - .1, b: w(11, '2#2') - .1, five5: w(11, '5') - .1,
      t6: w(12, 'this') - .2, c: w(12, '3') - .1, d: w(12, '2') - .1, six: w(12, '6') - .1, all: w(13, 'all') - .2, both: w(13, 'both') - .3, once: w(13, 'And') - .1, beat: w(13, 'beat') - .3, ans: w(14, '6') - .1, quip: s.u[14].s - .5 };
    // [row, col, dries at, floods again at]
    const EV = [[3, 4, X.one, s.u[3].s - .2], [1, 1, X.more + .1, X.between - .2], [3, 3, X.joins - .1, s.u[8].s - .2], [2, 1, X.six - .2, 1e9]];
    s.sfx.push({ n: 'splash', t: X.field, g: .3 }, ...N(5, i => ({ n: 'pop', t: X.dry + i * .18, g: .35 })), ...EV.map(q => ({ n: 'splash', t: q[2], g: .25 })), ...X.num.map(t => ({ n: 'click', t, g: .45 })), ...[X.five5, X.six].map(t => ({ n: 'ding', t, g: .35 })), ...N(6, i => ({ n: 'tick', t: X.all + i * .2, g: .3 })), { n: 'splash', t: X.quip + .6, g: .2 });
    signUp(s, 'BARCLAYS', 'One pump #157', 0, 0, 7.6);
    orbit(s, [[{ t: 0 }, view_([0, 0, 0], 15.4), 0], [{ t: 1.1 }, view_([0, 0, 0], 15), 1.4], [{ t: s.u[5 - 1].e + 2.3 }, view_([0, 0, 0], 16), .9]], .06);
    // the pump, and its pipe
    const pump = G(B(1.3, .8, .5, BLK, 0, -.4, 0), B(1.1, .6, .54, YEL, 0, -.3, 0), C(.25, .25, .1, BLK, 0, -.05, .3, 20).rx(PI / 2), B(.3, .5, .3, BLK, -.3, .4, 0), B(.55, .2, .3, BLK, -.42, .85, 0), ...[-.45, .45].map(x => C(.18, .18, .56, BLK, x, -.55, 0, 18).rx(PI / 2))); s.add(pump);
    const pipe = rod([0, 0, 0], [1, 1, 0], .09, BLK), nozzle = G(T(.2, .07, BLK, 0, 0, 0, 20), S(.08, WHT, 0, 0, 0, 1)); s.add(pipe); s.add(nozzle);
    const man = guest(s, 'j', { from: 'right', x: 915, y: 590, h: 170, yaw: -.4 }); paint(s, 'j', YEL);
    const sock = G(poly([[-.2, .7], [.22, .7], [.22, -.1], [.3, -.2], [.62, -.34], [.6, -.62], [.3, -.66], [-.16, -.4], [-.2, -.2]], .2, BLK), poly([[-.13, .63], [.15, .63], [.15, -.14], [.26, -.27], [.55, -.4], [.53, -.55], [.3, -.58], [-.1, -.36], [-.13, -.2]], .24, RED), B(.3, .12, .26, WHT, .01, .42, 0)); s.add(sock); const drops = N(4, () => { const d = G(S(.12, BLK, 0, 0, 0, 1), S(.075, RED, 0, 0, .1, 1)); s.add(d); return d; });
    return t => { man(t);
      water.forEach(q => { const born = cl((t - X.field - (q.r + q.c) * .05) / .3); q.wave.visible = born > 0; q.wave.position.set(WX(q.c) + .06 * sin(t * 1.8 + q.r * 2 + q.c), WY(q.r) + .02 * sin(t * 2.4 + q.c), -.45); });
      lands.forEach((o, i) => { const r = i / 5 | 0, c = i % 5; let q = 0, rise = 0; if (dry(r, c)) { q = cl((t - X.dry - (r + c) * .1) / .35); rise = q; } else EV.forEach(([a, b, T0, T1]) => { if (a === r && b === c && t > T0 && t < T1 + .3) { rise = cl((t - T0) / .5) * (1 - cl((t - T1) / .3)); q = rise; } }); o.visible = q > 0; o.scale.setScalar(Math.max(.01, q >= 1 ? 1 : back(q))); o.position.set(WX(c), WY(r), 0); });
      // the pump sits beside the field; its pipe goes to whichever square is being tried
      const q = eo((t - X.pump) / .6), show = t > X.pump && t < X.quip, px = 3.3 + 5 * (1 - q), py = -2.0; pump.visible = show; pump.position.set(px, py, 0); const onPipe = show && t < X.all && EV.some(([, , T0, T1]) => t > T0 - .4 && t < T1); pipe.visible = nozzle.visible = onPipe; const reach = EV.reduce((v, [, , T0, T1]) => t > T0 - .4 && t < T1 ? eo((t - T0 + .4) / .4) : v, 0); const [er, ec] = EV.reduce((v, [a, b, T0, T1]) => t > T0 - .4 && t < T1 ? [a, b] : v, [3, 4]); const tx = lerp(px - .5, WX(ec) + .3, reach), ty = lerp(py + 1, WY(er) - .3, reach); setRod(pipe, [px - .65, py + .85, .5], [tx, ty, .5]); nozzle.position.set(tx, ty, .55);
      const wet = t > s.gst + .1; sock.visible = wet; drops.forEach(d => { d.visible = wet; }); if (wet) { const q2 = eo((t - s.gst) / .5), sx = 815 + 600 * (1 - q2); place(s, t, sock, { x: sx, y: 810, h: 150, unit: .7, up: 0, near: .35, roll: .18 * sin(t * 6) }); drops.forEach((d, i) => { const f = (t * 1.6 + i * .25) % 1; place(s, t, d, { x: sx + 40 + (i % 2) * 34, y: 880 + 90 * f * f, h: 140, unit: .9, up: 0, near: .35 }); }); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I157; const p = (c, r) => P([WX(c), WY(r), .2]); if (t < 1.6) return;
    const u = p(1, 0)[0] - p(0, 0)[0], mid = P([0, 0, 0])[1], right = 928;
    const sq = (r, c, fill, a, line, lw = 11) => { const v = p(c, r); g.save(); if (fill && a > 0) { g.globalAlpha = cl(a); g.fillStyle = fill; g.fillRect(v[0] - u / 2 + 3, v[1] - u / 2 + 3, u - 6, u - 6); } if (line) { g.globalAlpha = 1; g.strokeStyle = I.p; g.lineWidth = lw + 8; g.strokeRect(v[0] - u / 2 + 8, v[1] - u / 2 + 8, u - 16, u - 16); g.strokeStyle = line; g.lineWidth = lw; g.strokeRect(v[0] - u / 2 + 8, v[1] - u / 2 + 8, u - 16, u - 16); } g.restore(); };
    // fade every square that isn't in the list
    const only = (list, a = .62) => { for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) if (!list.some(([x, y]) => x === r && y === c)) sq(r, c, I.p, a); };
    const tag = (str, y, q, z = 52, col = 'w', x = right) => { if (q > 0) k.tag(str, [x, y], col, { k: cl(q), z }); };
    const ringSq = (r, c, q, col = I.a) => { if (q > 0) sq(r, c, null, 0, col); };
    if (t > X.five && t < X.dry + 1) { k.dim([WX(0) - .54, WY(4) - .9, .3], [WX(4) + .54, WY(4) - .9, .3], '5', 'r', { k: cl((t - X.five) / .4), z: 56 }); k.dim([WX(4) + .9, WY(4) - .54, .3], [WX(4) + .9, WY(0) + .54, .3], '5', 'r', { k: cl((t - X.five2) / .4), z: 56 }); }
    if (t > X.one && t < s.u[3].s - .2) { ringSq(3, 4, 1); tag('1 more', mid - 40, (t - X.one) / .25, 56, 'r'); if (t > X.any) WET.forEach(([r, c], i) => { if (r === 3 && c === 4) return; const q = cl((t - X.any - i * .04) / .2); if (q > 0 && t < X.any + 1.3) { const v = p(c, r); k.disc('?', v[0], v[1], 24, I.p, { k: q, tc: I.k }); } }); }
    // sides count, corners don't
    if (t > X.side && t < X.corner) { only([[0, 4], [1, 4]]); const a = p(4, .5); k.seg(a[0] - u * .42, a[1], a[0] + u * .42, a[1], I.a, 16, { casing: I.p }); tag('side:', mid - 190, (t - X.side) / .25, 50); tag('joined', mid - 120, (t - X.side) / .25, 50, 'r'); k.tick(right, mid - 45, 32, 'r', cl((t - X.side - .4) / .3), 15); }
    if (t > X.corner && t < s.u[4].s) { only([[3, 1], [2, 2]]); const a = p(1.5, 2.5); g.save(); g.beginPath(); g.arc(a[0], a[1], u * .24, 0, TAU); g.strokeStyle = I.a; g.lineWidth = 11; g.globalAlpha = cl((t - X.corner) / .25); g.stroke(); g.restore(); tag('corner:', mid - 190, (t - X.corner) / .25, 50); tag('not joined', mid - 120, (t - X.corner) / .25, 44, 'r'); k.cross(right, mid - 30, 32, 'r', cl((t - X.corner - .4) / .3), 15); }
    // grow the biggest one
    if (t > X.big && t < X.between) { const grown = t > X.more + .1; only([...PIECES[0], ...(grown ? [[1, 1]] : [])]); PIECES[0].forEach(([r, c], i) => { if (t > X.three) { const v = p(c, r); k.disc(String(i + 1), v[0], v[1], 33, I.p, { k: cl((t - X.three - i * .08) / .2), tc: I.k }); } }); if (grown) { ringSq(1, 1, 1); if (t > X.four) { const v = p(1, 1); k.disc('4', v[0], v[1], 33, I.a, { k: cl((t - X.four) / .2), tc: I.p }); } } tag(t > X.four ? '3 + 1 = 4' : 'biggest: 3', mid, (t - X.big) / .25, 50, 'r'); }
    if (t > X.between && t < s.u[8].s - .2) { only([...PIECES[2], ...PIECES[4], [3, 3]]); ringSq(3, 3, (t - X.between) / .3); tag('in between:', mid - 40, (t - X.between) / .25, 42); if (t > X.joins) tag('2 pieces join', mid + 36, (t - X.joins) / .25, 40, 'r'); }
    // every piece's size, on the piece
    const size = (i, q, hot) => { if (q <= 0) return; const [r, c] = AT[i], v = p(c, r); k.disc(String(PIECES[i].length), v[0], v[1], 40, hot ? I.a : I.k, { k: cl(q), tc: I.p }); };
    let hotP = []; if (t > X.a && t < X.t6) hotP = t > X.b ? [1, 2] : [1]; if (t > X.c && t < X.all) hotP = t > X.d ? [3, 2] : [3]; if (t > X.both && t < X.once) hotP = [0, 3]; if (t > X.addup && t < X.t5) hotP = [2];
    if (t > X.num[0]) PIECES.forEach((q, i) => size(i, (t - X.num[i]) / .25, hotP.includes(i) || (t < s.u[9].s && t > X.num[i] && !(t > (X.num[i + 1] || 1e9)))));
    if (t > X.num[0] && t < s.u[9].s) tag(X.num.map((T0, i) => t > T0 ? PIECES[i].length : '').filter(v => v).join(', '), mid, (t - X.num[0]) / .2, 46, 'r');
    // go to a wet square and add up
    const sum = (r, c, lines, T0) => { ringSq(r, c, (t - T0) / .3); lines.forEach(([str, T1, col], i) => { if (t > T1) tag(str, mid - 200 + i * 74, (t - T1) / .25, col ? 60 : 52, col || 'w'); }); };
    const arrows = (r, c, list) => list.forEach(([i, T0]) => { if (t < T0) return; const near = PIECES[i].find(([a, b]) => beside4(r, c).some(([x, y]) => x === a && y === b)), A = p(near[1], near[0]), B_ = p(c, r); k.arrow(lerp(A[0], B_[0], .2), lerp(A[1], B_[1], .2), lerp(A[0], B_[0], .82), lerp(A[1], B_[1], .82), 'r', 14, { k: cl((t - T0) / .3), h: 34 }); });
    if (t > X.go + .4 && t < X.t5) { only([[1, 2], ...PIECES[2]], .5); arrows(1, 2, [[2, X.addup]]); sum(1, 2, [['touches 2', X.addup], ['+ 1 itself', X.plus], ['= 3', X.plus + .4, 'r']], X.go + .4); }
    if (t > X.t5 + .3 && t < X.t6) { only([[2, 4], ...PIECES[1], ...PIECES[2]], .5); arrows(2, 4, [[1, X.a], [2, X.b]]); sum(2, 4, [['2', X.a], ['+ 2', X.b], ['+ 1', X.five5 - .3], ['= 5', X.five5, 'r']], X.t5 + .3); }
    if (t > X.t6 + .3 && t < X.all) { only([[2, 1], ...PIECES[3], ...PIECES[2]], .5); arrows(2, 1, [[3, X.c], [2, X.d]]); sum(2, 1, [['3', X.c], ['+ 2', X.d], ['+ 1', X.six - .3], ['= 6', X.six, 'r']], X.t6 + .3); }
    // all the others
    if (t > X.all && t < X.quip) { const best = t > X.beat; WET.forEach(([r, c], i) => { const q = cl((t - X.all - i * .09) / .2); if (q <= 0) return; const v = p(c, r), n = makes(r, c), hot = best && n === 6; if (t > X.both && t < X.beat) return; if (hot) sq(r, c, null, 0, I.a); k.disc(String(n), v[0], v[1], 30, hot ? I.a : I.p, { k: q, tc: hot ? I.p : I.k }); });
      if (t > X.both && t < X.once) { only([...PIECES[0], ...PIECES[3]]); PIECES.forEach((q, i) => size(i, 1, i === 0 || i === 3)); tag('no square', mid - 110, (t - X.both) / .25, 46); tag('touches', mid - 40, (t - X.both) / .25, 46); tag('both 3s', mid + 30, (t - X.both) / .25, 52, 'r'); }
      if (t > X.once && t < X.beat) { tag('no square', mid - 110, (t - X.once) / .25, 46); tag('touches', mid - 40, (t - X.once) / .25, 46); tag('3 pieces', mid + 30, (t - X.once) / .25, 52, 'r'); }
      if (best) tag('best: 6', mid - 110, (t - X.beat) / .25, 60, 'r'); }
  },
});
export default F;
