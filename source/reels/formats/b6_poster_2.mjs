// b6 poster 2: a sandbag wall, a row of blocks, people in a line, a rack of cords. Four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, T, poly, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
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

// ------------------------------------------------------------------ 275 · a wall of sandbags from the front, water behind it. One layer is one long bag
const I275 = { k: '#2b1d14', a: '#1668c4', b: '#d99a4e', p: '#f3ecdc' };
const SX = i => (i - 2.5) * 1.3, LH = 1, HT = [3, 1, 1, 2, 4, 2];
// a long sack from spot a to spot b (b may be in between while it grows)
const sack = s => { const part = (r, col, d, z) => { const mid = B(1, 2 * r, d, col, 0, -r, z), ends = [0, 1].map(() => G(C(r, r, d, col, 0, -d / 2, 0, 24)).rx(PI / 2)); ends.forEach(e => s.add(e)); s.add(mid); return (x0, x1, y, v) => { mid.visible = ends[0].visible = ends[1].visible = v; const l = Math.max(.01, x1 - x0); mid.scale.x = l; mid.position.set((x0 + x1) / 2, y - r, z); ends[0].position.set(x0, y, z); ends[1].position.set(x1, y, z); }; }; const o = part(.48, BLK, .4, 0), f = part(.405, YEL, .4, .06); return (a, b, j, v = true, dx = 0, dy = 0) => { const x0 = SX(a) - .22 + dx, x1 = SX(b) + .22 + dx, y = .5 + j * LH + dy; o(x0, x1, y, v); f(x0, x1, y, v); }; };
F.QQ275 = lesson({
  ...BASE, skin: skinOf(I275), post: inks(I275), n: 15, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], music: 'quirky*.45',
  facts: [['2@6', '', '6 spots', 'r'], ['3@1', '1 go:', '1 layer'], ['3@skip', '', 'no skipping']],
  cast: { r: ['s1 h:crop/black hat:beanie/red t:puffer/black l:black f:black nomark mo:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'r:flat+rest', 14: 'r:worry+point', 15: 'r:flat+rest' },
  work: [['6@13', 'spot by spot: 13 goes'], ['8@start', 'start: 3 layers'], ['10@more', 'up 1 more, up 2 more'], ['12@3', '3', '12@1', ' + 1', '12@2', ' + 2 = {r|6}']], answer: ['13@6', '6 goes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .14, 3, BLK, 0, -.14, -.2));
    const water = B(30, 1, .2, RED, 0, -1, -1.2), waves = N(26, i => S(.2, RED, 0, 0, -1.2, 1)); s.add(water); waves.forEach(o => s.add(o));
    const spill = poly([[3.5, -1.3], [5.1, -1.3], [5.3, .6], [4.7, 2.3], [1.3, 2.8], [.4, 2.1], [2.7, 1.5], [3.9, 1.0], [4.1, -.2], [3.5, -.5]].map(p => [p[0], -p[1]]), .06, RED).rx(-PI / 2); s.add(spill);
    const bags = N(9, () => sack(s));
    const X = s.X = { come: w(2, 'coming') - .2, spots: w(2, '6') - .15, num: ['3', '1', '1#2', '2', '4', '2#2'].map(q => w(2, q) - .12), lay: w(3, 'lay') - .15, many: w(3, 'many') - .2, skip: w(3, 'skip') - .5, each: w(6, 'each') - .2, thirteen: w(6, '13') - .1, clear: w(7) - .1, walk: w(7, 'walk') - .1, look: w(7, 'look') - .2,
      first: w(8, 'first') - .2, three: w(8, '3#2') - .45, stop: w(9, '2') - .1, carry: w(9, '1#2') - .2, free: w(9, 'cost') - .2, again: w(10, '1') - .2, up2: w(10, '2') - .3, more: w(10, '1#2') - .25, up4: w(11, '4') - .3, two: w(11, '2') - .25, down: w(11, 'down') - .2, pay: w(12, 'pay') - .2, p: [w(12, '3') - .1, w(12, '1') - .1, w(12, '2') - .1], quip: w(14) - .55, round: w(14, 'round') - .3 };
    // goes: [level, first spot, when it starts, [when it reaches each next spot]]
    X.BANDS = [[0, 0, X.three, [[1, X.carry], [2, X.again], [3, X.up2], [4, X.up4], [5, X.down]]], [1, 0, X.three + .22, []], [2, 0, X.three + .44, []], [1, 3, X.more, [[4, X.up4], [5, X.down]]], [2, 4, X.two, []], [3, 4, X.two + .3, []]];
    s.my = { bands: t => X.BANDS.map(([j, a, t0, ext]) => { let b = a; ext.forEach(([to, T0]) => { b = lerp(b, to, eio((t - T0) / .5)); }); return { j, a, b, t0, on: t > t0 }; }), single: N(13, i => 0) };
    const SINGLE = HT.flatMap((h, i) => N(h, j => [i, j])); X.SINGLE = SINGLE; X.st = k => X.each + k * (X.thirteen - X.each - .15) / 12;
    const singles = N(13, () => sack(s));
    s.sfx.push({ n: 'splash', t: X.come, g: .3 }, ...X.num.map(t => ({ n: 'click', t, g: .35 })), { n: 'slide', t: X.lay, g: .4 }, { n: 'wrong', t: X.skip + .5, g: .35 }, ...SINGLE.map((q, k) => ({ n: 'thud', t: X.st(k) + .2, g: .2 })), { n: 'swoosh', t: X.clear, g: .4 }, ...X.BANDS.map(q => ({ n: 'thud', t: q[2] + .3, g: .4 })), ...X.p.map(t => ({ n: 'coin', t, g: .45 })), { n: 'splash', t: X.round, g: .45 });
    s.sfx.forEach(q => { if (q.n === 'swoosh') q.n = 'swish'; });
    signUp(s, 'MAVEN SECURITIES', 'Sandbags in layers #275', 0, 1.3, 7.3);
    orbit(s, [[{ t: 0 }, view_([0, 1.9, 0], 18, 4), 0], [{ t: 1.1 }, view_([0, 1.85, 0], 16, 4), 1.4], [{ t: X.quip }, view_([1.7, 1.5, 0], 21, 24), 1.3]], .1);
    const man = guest(s, 'r', { from: 'right', x: 945, y: 560, h: 175, yaw: -.6, keep: 1 }); paint(s, 'r', YEL);
    return t => { man(t);
      const lv = lerp(.05, .62, eio((t - X.come) / 1.6)); water.scale.y = lv; water.position.y = -1 + lv / 2 + .02;
      water.position.y = lv / 2 - .02; water.scale.y = lv; waves.forEach((o, i) => o.position.set(-9 + i * .72 + .14 * sin(t * 2 + i), lv - .12 + .05 * sin(t * 3 + i * 1.7), -1.2));
      const sp = eo((t - X.round) / 1.4); spill.visible = t > X.round; spill.scale.setScalar(1); spill.position.set((1 - sp) * 1.2, .05, -(1 - sp) * .8); spill.scale.x = .7 + .3 * sp;
      // the showing-how bags: one layer over several spots, then a gap, which isn't allowed
      const D = bags; D.slice(6).forEach(f => f(0, 0, 0, false));
      if (t > X.lay && t < X.skip) { const q = eo((t - X.lay) / .5), b = lerp(1, 4, eio((t - X.many) / .7)); D[6](0, b, 0, true, -9 * (1 - q)); }
      if (t > X.skip && t < s.wt(4) - .1) { const q = eo((t - X.skip) / .5), out = ei((t - s.wt(4) + .45) / .3); D[7](0, 1, 0, true, -9 * (1 - q) - 10 * out); D[8](3, 4, 0, true, 9 * (1 - q) + 10 * out); }
      const bs = s.my.bands(t); bs.forEach((b, i) => { const q = eo((t - b.t0) / .45); D[i](b.a, b.b, b.j, b.on, -7 * (1 - q), .5 * (1 - q)); });
      singles.forEach((f, k) => { const [i, j] = SINGLE[k], q = eo((t - X.st(k)) / .3), gone = ei((t - X.clear - i * .04) / .5); f(i, i, j, t > X.st(k) && gone < 1, 0, 3.2 * (1 - q) - 8 * gone); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I275; const p = (x, y, z = .3) => P([x, y, z]);
    const u = p(1, 0)[0] - p(0, 0)[0]; const quip = t > X.quip;
    // the spots and the heights they need
    HT.forEach((h, i) => { const q = cl((t - X.num[i]) / .25); if (q <= 0) return;
      for (let j = 0; j < h; j++) { const a = p(SX(i) - .52, j * LH + .9), b = p(SX(i) + .52, j * LH + .1); g.save(); g.globalAlpha *= q * .7; g.setLineDash([14, 11]); g.strokeStyle = I.k; g.lineWidth = 4;
          const filled = (s.my.bands(t).some(z => z.on && z.j === j && i >= z.a && i <= z.b + .01)) || X.SINGLE.some(([a_, b_], n) => a_ === i && b_ === j && t > X.st(n) + .2 && t < X.clear) || (j === 0 && t > X.lay && t < s.wt(4) - .3); if (!filled) g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.restore(); }
      const v = p(SX(i), -.55); if (!quip) ink(g, String(h), v[0], v[1] + 8, 74, I.k, q); });
    // the demo
    if (t > X.lay + .4 && t < X.skip) { const v = p(lerp(SX(.5), SX(2), eio((t - X.many) / .7)), 1.95); k.tag('1 go', [v[0], v[1]], 'r', { k: cl((t - X.lay - .4) / .25), z: 58 }); }
    if (t > X.skip + .5 && t < s.wt(4) - .35) { const v = p(SX(2), .4); k.cross(v[0], v[1], 46, 'r', cl((t - X.skip - .5) / .3), 18); k.tag('can’t skip', [p(SX(2), 0)[0], p(0, 1.95)[1]], 'r', { k: cl((t - X.skip - .5) / .25), z: 56 }); }
    const counter = (n, big) => { k.tag(`goes: ${n}`, [540, p(0, 4.62)[1]], 'r', { z: big ? 76 : 58 }); };
    if (t > X.each && t < X.clear) counter(X.SINGLE.filter((q, n) => t > X.st(n) + .15).length, t > X.thirteen);
    // walking along the spots
    if (t > X.walk && t < X.three && !(t > X.look && t < X.first)) { const f = lerp(0, 5, cl((t - X.walk) / (X.first - X.walk))), x = t > X.first ? lerp(5, 0, eio((t - X.first) / .4)) : f; const a = p(SX(x) - .6, 4.25), b = p(SX(x) + .6, -.1); frame(g, a[0], a[1], b[0] - a[0], b[1] - a[1], I.a, 12, 1, I.p); }
    if (t > X.look && t < X.first) { const Q = HT.flatMap((h, i) => [p(SX(i) - .65, h * LH, .4), p(SX(i) + .65, h * LH, .4)]); k.pts(Q, 'r', 14, { a: cl((t - X.look) / .3), casing: I.p }); }
    // the goes, numbered where each one starts
    if (t > X.three) { const n = X.BANDS.filter(b => t > b[2] + .3).length; X.BANDS.forEach(([j, a, t0], i) => { const q = cl((t - t0 - .35) / .2); if (q <= 0) return; const v = p(SX(a), LH / 2 + j * LH, .5); k.disc(String(i + 1), v[0], v[1], 31, I.k, { k: q, tc: I.p }); }); if (t < X.pay && !quip) counter(n, false); }
    // two stop, one carries on
    if (t > X.stop && t < X.again) [1, 2].forEach(j => { const v = p(SX(0) + .72, LH / 2 + j * LH); k.seg(v[0], v[1] - 36, v[0], v[1] + 36, 'r', 16, { a: cl((t - X.stop) / .25) }); if (j === 2) k.tag('stop', [v[0] + 78, v[1]], 'r', { k: cl((t - X.stop) / .25), z: 50 }); });
    if (t > X.carry + .2 && t < X.again) { const v = p(SX(1) + .72, .4); k.arrow(v[0], v[1], v[0] + 90, v[1], 'r', 14, { k: cl((t - X.carry - .2) / .3), h: 34 }); }
    if (t > X.free && t < X.again) k.tag('free', [p(SX(2), 0)[0], p(0, 1.5)[1]], 'r', { k: cl((t - X.free) / .25), z: 56 });
    if (t > X.down && t < X.pay) { [2, 3].forEach(j => { const v = p(SX(4) + .72, LH / 2 + j * LH); k.seg(v[0], v[1] - 34, v[0], v[1] + 34, 'r', 16, { a: cl((t - X.down - .4) / .25) }); }); k.tag('free', [p(SX(5), 0)[0], p(0, 3)[1]], 'r', { k: cl((t - X.down - .2) / .25), z: 56 }); }
    // the rises
    const rise = (i, from, to, str, T0) => { const q = cl((t - T0) / .3); if (q <= 0) return; const x = p(SX(i) - .65, 0)[0] + 2, a = p(SX(i), from * LH)[1], b = p(SX(i), to * LH)[1]; k.arrow(x, a, x, b, 'r', 14, { k: q, h: 34 }); k.tag(str, [p(SX(i), 0)[0] + (i ? 0 : 6), p(0, to * LH + .45)[1]], 'r', { k: q, z: 62 }); };
    if (t > X.first + .3 && t < X.stop) rise(0, 0, 3, '+3', X.three + .3);
    if (t > X.more && t < X.up4) rise(3, 1, 2, '+1', X.more);
    if (t > X.two && t < X.down) rise(4, 2, 4, '+2', X.two);
    if (t > X.pay && !quip) { rise(0, 0, 3, '+3', X.p[0]); rise(3, 1, 2, '+1', X.p[1]); rise(4, 2, 4, '+2', X.p[2]); }
    if (t > X.round + .5) k.tag('round the back!', [360, p(.4, 0, 2.3)[1] + 6], 'r', { k: cl((t - X.round - .5) / .25), z: 52 });
  },
});

// ------------------------------------------------------------------ 439 · a row of numbered blocks. What you pull out drops to the shelf underneath, with its points
const I439 = { k: '#1b1b2e', a: '#d63a2f', b: '#f2b233', p: '#eef3e8' };
const ROW = [1, 3, 2, 2, 2, 3, 4, 3, 1], VC = { 1: WHT, 2: YEL, 3: RED, 4: BLK }, VT = v => v === 1 || v === 2 ? I439.k : I439.p;
const cube = (s, col) => { const o = G(B(.93, .93, .8, BLK, 0, -.465, 0), B(.8, .8, .86, col, 0, -.4, 0)); s.add(o); return o; };
const PITCH = .98, rowX = (k, n) => (k - (n - 1) / 2) * PITCH;
// where each block ends up on the shelf, and the four groups
const GRP = [[2, 3, 4], [6], [1, 5, 7], [0, 8]], PTS = [9, 1, 9, 4];
const SHELF = {}; { let x = -(9 * .91 + 3 * .24) / 2; GRP.forEach(G_ => { G_.forEach(i => { SHELF[i] = x + .455; x += .91; }); x += .24; }); }
const SY = -1.9;
F.QQ439 = lesson({
  ...BASE, skin: skinOf(I439), post: inks(I439), n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Timed OA prep'], music: 'funk*.4',
  facts: [['3@1', 'take 1:', '1 point'], ['3@2', 'take 2:', '4'], ['3@3', 'take 3:', '9', 'r']],
  cast: { f: ['s1 h:pigtails/black t:shirt/red l:black f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, acts: { 1: 'f:flat+rest', 14: 'f:sad+hold', 15: 'f:flat+hold' },
  work: [['6@9', 'take the three 2s: {r|9}'], ['9@1', 'take the 4 out: {r|1}'], ['10@9', 'now three 3s: {r|9}'], ['11@4', 'the two 1s meet: {r|4}']], answer: ['13@23', '23 points'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(9.9, .16, 1.1, BLK, 0, -.66, 0));
    const shelf = B(9.6, .14, 1.1, BLK, 0, SY - .62, 0); s.add(shelf);
    const cubes = ROW.map(v => cube(s, VC[v]));
    const X = s.X = { row: w(2, 'row') - .4, pull: w(2, 'pull') - .2, same: w(2, 'same') - .2, next: w(2, 'next') - .1, slide: w(2, 'slide') - .15, s1: w(3, '1') - .2, s2: w(3, '2') - .2, s3: w(3, '3') - .2, big: w(3, 'big') - .2,
      see: w(6, 'three') - .2, nine: w(6, '9') - .1, take: w(6, 'take') - .1, meet: w(7, '3s') - .2, four: w(7, 'take') - .1, wait: w(8, 'wait') - .1, far: w(8, '3') - .2, way: w(8, '4') - .2, out: w(9, 'take') - .1, all: w(9, 'all') - .1, nine2: w(10, '9') - .2, ones: w(11, '1s') - .2, waited: w(11, 'waiting') - .2, join: w(11, 'slide') - .15, gone: w(11, '4') - .1, sum: [w(12, '9') - .1, w(12, '1') - .1, w(12, '9#2') - .1, w(12, '4') - .1], tot: w(12, '23') - .1, quip: w(14) - .55 };
    X.T = [X.take, X.out, X.nine2, X.gone];
    // the little demo blocks on the shelf: pull two reds, then 1, 2 and 3 at once
    const demo = [BLK, RED, RED, YEL].map(c => cube(s, c)), one = [cube(s, YEL)], two = N(2, () => cube(s, RED)), three = N(3, () => cube(s, WHT));
    // positions along the top row
    const without = gs => ROW.map((v, i) => i).filter(i => !gs.some(g_ => GRP[g_].includes(i)));
    s.my = { pos: (i, t) => { let x = rowX(i, 9), y = 0;
        const gi = GRP.findIndex(g_ => g_.includes(i));
        [[0, X.take + .35], [1, X.out + .35], [2, X.nine2 + .35]].forEach(([g_, T0], n) => { const rest = without([0, 1, 2].slice(0, n + 1)); const k = rest.indexOf(i); if (k < 0) return; const tx = n === 2 ? x : rowX(k, rest.length); x = lerp(x, tx, eio((t - T0) / .55)); });
        if (i === 0 || i === 8) x = lerp(x, i ? .5 * PITCH : -.5 * PITCH, eio((t - X.join) / .6));
        const q = eio((t - X.T[gi] - GRP[gi].indexOf(i) * .06) / .7); x = lerp(x, SHELF[i], q); y = lerp(0, SY, q); const z = 1.4 * sin(PI * q);
        return [x, y, z, q]; } };
    const L = (i, t) => (i >= 2 && i <= 4 && t > X.see && t < X.take) || ((i === 1 || i === 5) && t > X.meet && t < X.far) || (i === 7 && t > X.far && t < X.out) || ((i === 1 || i === 5) && t > X.far + .3 && t < X.out) || (i === 6 && t > X.way && t < X.out + .2) || ((i === 1 || i === 5 || i === 7) && t > X.all && t < X.nine2) || ((i === 0 || i === 8) && t > X.ones && t < X.gone);
    s.my.lit = L;
    s.sfx.push(...ROW.map((v, i) => ({ n: 'click', t: X.row + i * .07, g: .25 })), { n: 'swish', t: X.pull, g: .4 }, ...[X.s1, X.s2, X.s3].map(t => ({ n: 'pop', t, g: .4 })), ...X.T.map(t => ({ n: 'coin', t: t + .6, g: .45 })), ...X.T.map(t => ({ n: 'slide', t: t + .3, g: .3 })), { n: 'pop', t: X.way, g: .4 }, { n: 'slide', t: X.join, g: .4 }, { n: 'ding', t: X.tot, g: .4 }, { n: 'thud', t: X.quip + .5, g: .35 });
    signUp(s, 'HSBC', 'Pulling out the blocks #439', 0, -.6, 7.6);
    orbit(s, [[{ t: 0 }, view_([0, -.6, 0], 19, 14), 0], [{ t: 1.1 }, view_([0, -.6, 0], 17.8, 14), 1.4], [{ t: X.quip }, view_([0, -.4, 0], 18.2, 14), 1]], .08);
    const girl = guest(s, 'f', { from: 'above', x: 540, y: 385, h: 138, yaw: 0, keep: 1 }); paint(s, 'f', YEL);
    const crate = G(B(1.5, .7, .6, BLK, 0, -.35, 0), B(1.34, .56, .64, YEL, 0, -.28, 0), ...[[-.45, RED], [0, WHT], [.45, BLK]].map(([x, c]) => B(.36, .36, .36, c, x, .3, 0))); s.add(crate);
    return t => { girl(t); crate.visible = t > X.quip + .1; if (crate.visible) { const q = eo((t - s.gst) / .5); place(s, t, crate, { x: 540, y: 545 - 900 * (1 - q), h: 138, unit: .9, up: 0, near: .5 }); }
      const born = shelf.visible = t > 1.2;
      cubes.forEach((o, i) => { const [x, y, z] = s.my.pos(i, t); const up = L(i, t) ? .3 : 0; o.position.set(x, y + up + .03 + (t > X.row && t < X.row + 1.4 ? .5 * hop(t, X.row + i * .07) : 0), z); });
      // demo blocks
      const inD = t > X.pull - .5 && t < X.s1 - .1; demo.forEach((o, i) => { o.visible = inD; o.scale.setScalar(.82); let x = rowX(i, 4) * .85; const up = (i === 1 || i === 2) ? eio((t - X.next) / .4) : 0; const gone = (i === 1 || i === 2) ? ei((t - X.slide + .1) / .4) : 0; const c = eio((t - X.slide - .15) / .5); if (i === 0) x = lerp(x, -.42, c); if (i === 3) x = lerp(x, .42, c); o.position.set(x + 0, SY + .03 + .45 * up - 6 * gone + ((i === 1 || i === 2) ? .35 * hop(t, X.same, .5) : 0), 0); o.visible = inD && gone < 1; });
      const show = (arr, cx, T0) => arr.forEach((o, i) => { const q = cl((t - T0) / .3); o.visible = q > 0 && t < s.wt(4) - .1; o.scale.setScalar(.82 * Math.max(.01, q >= 1 ? 1 : back(q))); o.position.set(cx + (i - (arr.length - 1) / 2) * .78, SY + .03 + (arr === three ? .35 * hop(t, X.big, .6) : 0), 0); });
      show(one, -3.4, X.s1); show(two, -1.0, X.s2); show(three, 2.4, X.s3); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I439; const p = (x, y, z = .45) => P([x, y, z]);
    const quip = t > X.quip;
    // dim whatever isn't being talked about
    const anyLit = ROW.some((v, i) => s.my.lit(i, t));
    ROW.forEach((v, i) => { const [x, y, z, q] = s.my.pos(i, t); const up = s.my.lit(i, t) ? .3 : 0; const a = p(x, y + up + .03, z + .45); const hot = s.my.lit(i, t);
      const u = p(1, 0)[0] - p(0, 0)[0]; const sz = u * .93;
      if (t > 1.6) ink(g, String(v), a[0], a[1], 66, VT(v), cl((t - 1.6 - i * .04) / .2));
      if (anyLit && !hot && q < .01) veil(g, I.p, a[0] - sz / 2 - 2, a[1] - sz / 2 - 14, sz + 4, sz + 20, .65);
      if (hot) frame(g, a[0] - sz / 2 - 4, a[1] - sz / 2 - 6, sz + 8, sz + 10, I.a, 9, 1, I.p); });
    // the demo scores
    if (t < s.wt(4) - .15) { [[-3.4, '1 point', X.s1], [-1.0, '4 points', X.s2], [2.4, '9 points', X.s3]].forEach(([x, str, T0]) => { if (t > T0 + .15) k.tag(str, [p(x, SY)[0], p(0, SY - 1.15)[1]], 'r', { k: cl((t - T0 - .15) / .25), z: 50 }); }); }
    // points under each group on the shelf
    GRP.forEach((g_, n) => { const q = cl((t - X.T[n] - .6) / .25); if (q <= 0) return; const x = (SHELF[g_[0]] + SHELF[g_[g_.length - 1]]) / 2, v = p(x, SY - 1.15); const hot = t > X.sum[n] && t < X.sum[n] + .9; k.tag(`+${PTS[n]}`, [v[0], v[1] - 14 * hop(t, X.sum[n])], hot ? 'r' : 'w', { k: q, z: 58 + 16 * hop(t, X.sum[n], .7) }); });
    const top_ = p(0, .3)[1];
    if (t > X.nine && t < X.take + .4) k.tag('9 points', [p(rowX(3, 9), 0)[0], p(0, 1.6)[1]], 'r', { k: cl((t - X.nine) / .25), z: 60 });
    if (t > X.four && t < X.far) { const a = s.my.pos(1, t), b = s.my.pos(5, t); k.tag('4 points now?', [p((a[0] + b[0]) / 2, 0)[0] + 20, p(0, 1.6)[1]], 'w', { k: cl((t - X.four) / .25), z: 56 }); }
    if (t > X.way && t < X.out) k.tag('in the way', [p(s.my.pos(6, t)[0], 0)[0], p(0, 1.6)[1]], 'r', { k: cl((t - X.way) / .25), z: 56 });
    if (t > X.out + .5 && t < X.nine2) k.tag('three 3s together', [540, p(0, 1.6)[1]], 'r', { k: cl((t - X.all) / .25), z: 56 });
    if (t > X.ones && t < X.gone) k.tag(t < X.join ? 'one from each end' : '4 points', [540, p(0, 1.6)[1]], 'r', { k: cl((t - X.ones) / .25), z: 56 });
    if (t > X.sum[0] && !quip) { let n = 0; PTS.forEach((v, i) => { if (t > X.sum[i]) n += v; }); const str = t > X.tot ? '23 points' : PTS.filter((v, i) => t > X.sum[i]).join(' + '); k.tag(str, [540, p(0, .5)[1]], 'r', { z: t > X.tot ? 96 : 66 }); }
  },
});

// ------------------------------------------------------------------ 281 · six people in a line, seen from the side. Sight lines go from the first one's eyes
const I281 = { k: '#13233a', a: '#c8331f', b: '#efac6c', p: '#eef0dc' };
const HS = [10, 6, 8, 5, 11, 9], PX = i => (i - 2.5) * 1.45, HU = .36, EYE = .42;
const KEYS = ['e', 'h', 'i', 'j', 'm', 'o'];
F.QQ281 = lesson({
  ...BASE, skin: skinOf(I281), post: inks(I281), n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Probability'], music: 'spy*.5',
  facts: [['2@6', '', '6 people', 'r'], ['2@right', '', 'all look right'], ['3@between', 'in between:', 'shorter than both']],
  cast: Object.fromEntries(['s1 h:bob/black t:shirt/red l:black f:black nomark lash', 's1 h:crop/black t:tee/black l:black f:black nomark', 's1 h:side/black t:hoodie/red l:black f:black nomark', 's1 h:pigtails/black t:tee/black l:black f:black nomark', 's1 h:quiff/black t:shirt/red l:black f:black nomark', 's1 h:bun/black t:tee/black l:black f:black nomark lash'].map((v, i) => [KEYS[i], [v, 0, 0, 0, { to: 'cam', arm: 'rest' }]])),
  acts: { 1: 'e:neutral+rest', 13: 'e:shock+rest', 14: 'e:flat+rest' },
  work: [['6@1', 'sees the 6: {r|1}'], ['7@2', 'sees the 8 over it: {r|2}'], ['8@hidden', '5 is hidden behind 8'], ['9@3', 'sees the 11: {r|3}, stop']], answer: ['12@3', '3 people'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .16, 3, BLK, 0, -.16, 0));
    const P_ = KEYS.map(key => { paint(s, key, YEL); const root = s.P[key].root; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1); root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(root); return { root, h: b.max.y - b.min.y, y0: b.min.y }; });
    const X = s.X = { stand: w(2, 'standing') - .2, num: N(6, i => w(2, 'numbers') - .1 + i * .12), look: w(2, 'looking') - .2, see: w(3, 'see') - .1, betw: w(3, 'between') - .15, short: w(3, 'shorter') - .15, q: w(4, 'first') - .15,
      a: w(6, '10') - .15, b: w(6, '6') - .15, l1: w(6, 'between') - .2, c1: w(6, '1#2') - .1, c: w(7, '8') - .15, way: w(7, 'way') - .2, lower: w(7, 'shorter') - .2, l2: w(7, '8#2') - .4, c2: w(7, '2') - .1, five: w(8, '5') - .15, block: w(8, 'way') - .2, hid: w(8, 'hidden') - .15, el: w(9, '11') - .15, l3: w(9, 'see') - .3, c3: w(9, '3') - .1, nine: w(10, '9') - .15, front: w(10, 'front') - .2, past: w(10, 'past') - .15, stop: w(10, 'stop') - .15, rule: w(11, 'see') - .1, taller: w(11, 'taller') - .15, three: w(12, '3') - .1, six: w(12, '6') - .1, eight: w(12, '8') - .1, eleven: w(12, '11') - .1, quip: w(13) - .55 };
    s.sfx.push(...X.num.map(t => ({ n: 'click', t, g: .35 })), ...[X.l1, X.l2, X.l3].map(t => ({ n: 'swish', t, g: .3 })), ...[X.c1, X.c2, X.c3].map(t => ({ n: 'ding', t, g: .35 })), { n: 'wrong', t: X.hid, g: .35 }, { n: 'thud', t: X.stop, g: .45 }, ...[X.six, X.eight, X.eleven].map(t => ({ n: 'pop', t, g: .45 })));
    signUp(s, 'NOMURA', 'Who can you see #281', 0, 1.8, 7.4);
    orbit(s, [[{ t: 0 }, view_([0, 1.8, 0], 17.6, 3), 0], [{ t: 1.1 }, view_([0, 1.8, 0], 16, 3), 1.4], [{ t: X.quip }, view_([PX(0) + 1.6, 2.3, 0], 11.2, 3), 1.2]], .08);
    s.gst = X.quip; s.sfx.push({ n: 'swish', t: X.quip, g: .4 }); s.labA = t => 1 - cl((t - X.quip) / .3);
    return t => { const turnQ = eio((t - X.quip - .2) / .6);
      P_.forEach((o, i) => { const sc = HS[i] * HU / o.h, sw = lerp(sc, 1.45, .5); o.root.visible = true; o.root.scale.set(sw, sc, sw); o.root.rotation.set(0, i === 0 ? lerp(1.0, .35, turnQ) : 1.0, 0); const lit = (i === 4 && t > X.three - .1 && t > X.eleven) || (i === 1 && t > X.six) || (i === 2 && t > X.eight); if (t > X.quip && i > 0 && s.P[KEYS[i]].head) s.P[KEYS[i]].head.rotation.set(0, 0, 0); o.root.position.set(PX(i), -o.y0 * sc + .12 * ((i === 0 ? hop(t, X.a) + hop(t, X.q, .6) : 0) + (i === 1 ? hop(t, X.b) + hop(t, X.six) : 0) + (i === 2 ? hop(t, X.c) + hop(t, X.eight) : 0) + (i === 3 ? hop(t, X.five) : 0) + (i === 4 ? hop(t, X.el) + hop(t, X.eleven) : 0) + (i === 5 ? hop(t, X.nine) : 0)), 0); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I281; const p = (x, y, z = 0) => P([x, y, z]);
    const u = p(1, 0)[0] - p(0, 0)[0], ground = p(0, 0)[1];
    const head = i => HS[i] * HU - EYE;
    const eye = () => p(PX(0) + .34, head(0));
    // who is being talked about
    let on_ = null;
    if (t > X.a && t < X.c) on_ = [0, 1]; else if (t >= X.c && t < X.five) on_ = [0, 1, 2]; else if (t >= X.five && t < X.el) on_ = [0, 2, 3]; else if (t >= X.el && t < X.nine) on_ = [0, 1, 2, 3, 4]; else if (t >= X.nine && t < X.rule) on_ = [0, 4, 5]; else if (t >= X.taller) on_ = [0, 1, 2, 4];
    if (on_) for (let i = 0; i < 6; i++) if (!on_.includes(i)) veil(g, I.p, p(PX(i), 0)[0] - .72 * u, p(0, HS[i] * HU + .15)[1], 1.44 * u, ground - p(0, HS[i] * HU + .15)[1] - 2, .7);
    HS.forEach((h, i) => { const q = cl((t - X.num[i]) / .25); if (q <= 0) return; const v = p(PX(i), -.62); ink(g, String(h), v[0], v[1], 72, !on_ || on_.includes(i) ? I.k : '#8c94a0', q); });
    // which way they look
    if (t > X.look && t < X.see) N(6, i => { const v = p(PX(i) + .2, HS[i] * HU + .35); k.arrow(v[0] - 46, v[1], v[0] + 46, v[1], 'r', 12, { k: cl((t - X.look - i * .06) / .3), h: 30 }); });
    if (t > X.q && t < X.a) { const v = p(PX(0), head(0) + 1.15); k.tag('first', [v[0] + 6, v[1]], 'r', { k: cl((t - X.q) / .25), z: 58 }); const e = eye(); k.arrow(e[0] + 10, e[1], e[0] + 150, e[1], 'r', 12, { k: cl((t - X.q) / .4), h: 32, dash: [20, 14] }); ink(g, '?', e[0] + 200, e[1], 90, I.a, cl((t - X.q - .2) / .3)); }
    const sight = (i, T0, o = {}) => { const q = cl((t - T0) / .45); if (q <= 0) return; const e = eye(), b = p(PX(i) - .28, head(i)); k.seg(e[0], e[1], lerp(e[0], b[0], q), lerp(e[1], b[1], q), 'r', o.w || 11, { dash: o.dash, casing: I.p }); };
    const blocked = (i, by, T0) => { const q = cl((t - T0) / .45); if (q <= 0) return; const e = eye(), b = p(PX(i) - .28, head(i)); const xx = p(PX(by) - .42, 0)[0], f = (xx - e[0]) / (b[0] - e[0]), yy = lerp(e[1], b[1], f); k.seg(e[0], e[1], lerp(e[0], xx, q), lerp(e[1], yy, q), 'w', 11, { casing: I.p }); if (q >= 1) { k.cross(xx, yy, 30, 'r', cl((t - T0 - .45) / .2), 16); k.seg(xx, yy, b[0], b[1], 'r', 6, { dash: [12, 14], a: .8, casing: null }); } };
    const count = (i, n, T0) => { const q = cl((t - T0) / .25); if (q <= 0) return; const v = p(PX(i), HS[i] * HU + .55); k.disc(String(n), v[0], v[1], 40, I.a, { k: q, tc: I.p }); };
    // the rule, shown on a sight line before the question
    if (t > X.see && t < s.wt(4) - .1) { sight(2, X.see); if (t > X.betw) { const v = p(PX(1), HS[1] * HU + .4); k.tag('in between', [v[0], v[1] - 6], 'w', { k: cl((t - X.betw) / .25), z: 46 }); } if (t > X.short) [0, 2].forEach(i => { const v = p(PX(i), HS[i] * HU + .5); k.tag(i ? 'them' : 'you', v, 'r', { k: cl((t - X.short) / .25), z: 50 }); }); }
    if (t > X.l1 && t < X.c) sight(1, X.l1);
    if (t > X.way && t < X.lower + 1.0) { const v = p(PX(1), HS[1] * HU + 1.3); k.tag('shorter', [v[0], v[1]], 'w', { k: cl((t - X.way) / .25), z: 46 }); }
    if (t > X.l2 && t < X.five) sight(2, X.l2);
    if (t > X.block && t < X.el) blocked(3, 2, X.block);
    if (t > X.hid && t < X.el) k.tag('hidden', [p(PX(3), 0)[0], p(0, HS[3] * HU + .55)[1]], 'r', { k: cl((t - X.hid) / .25), z: 54 });
    if (t > X.l3 && t < X.nine) sight(4, X.l3);
    if (t > X.front && t < X.rule) blocked(5, 4, X.front);
    if (t > X.stop && t < X.rule) { const x = p(PX(4) + .72, 0)[0]; k.seg(x, p(0, 4.2)[1], x, ground - 8, 'r', 18, { a: cl((t - X.stop) / .25) }); k.tag('stop', [p(PX(5), 0)[0], p(0, 4.25)[1]], 'r', { k: cl((t - X.stop) / .25), z: 58 }); }
    if (t > X.past && t < X.rule) { const a = p(PX(0), HS[0] * HU), b = p(PX(4) + .4, HS[0] * HU); k.seg(a[0], a[1], b[0], a[1], 'w', 6, { dash: [18, 14], a: cl((t - X.past) / .3) }); }
    // the staircase of record heights
    if (t > X.taller && t < X.quip) { const Q = [1, 2, 4].map(i => p(PX(i), HS[i] * HU + .12)); if (t < X.six) k.pts(Q, 'r', 10, { a: cl((t - X.taller) / .3), dash: [22, 14], casing: I.p }); }
    // counts over the people seen
    count(1, 1, X.c1); count(2, 2, X.c2); count(4, 3, X.c3);
  },
});

// ------------------------------------------------------------------ 116 · a round rack of cords. Then every rack seen from on top, sorted into a column by how many reds
const I116 = { k: '#1d1a24', a: '#d8321f', b: '#2272d6', p: '#f5efe0' };
const PAT = reds => N(6, i => reds.includes(i) ? 1 : 0);
const COLS = [[[]], [[0]], [[0, 1], [0, 2], [0, 3]], [[0, 1, 2], [0, 1, 3], [0, 1, 4], [0, 2, 4]], [[2, 3, 4, 5], [1, 3, 4, 5], [1, 2, 4, 5]], [[0, 1, 2, 3, 4]], [[0, 1, 2, 3, 4, 5]]];
const colX = c => 540 + (c - 3) * 146, slotY = j => 850 - j * 88;
F.QQ116 = lesson({
  ...BASE, skin: skinOf(I116), post: inks(I116), n: 15, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Probability'], music: 'lofi*.5',
  facts: [['2@6', '', '6 cords', 'r'], ['2@red', '', 'red or blue'], ['3@same', 'spun round:', 'same rack']],
  cast: { b: ['s1 h:side/black hat:flat/black t:vest/black l:black f:black nomark mo:black', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, acts: { 1: 'b:flat+rest', 14: 'b:happy+show', 15: 'b:smile+show' },
  work: [['6@64', 'if it never spun: 64'], ['9@3', '0, 1, 2 reds: {r|1, 1, 3}'], ['10@4', '3 reds: {r|4}'], ['11@3', '4, 5, 6 reds: {r|3, 1, 1}']], answer: ['13@14', '14 racks'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const rack = () => { const o = G(T(1.5, .09, BLK, 0, 2.8, 0, 48).rx(PI / 2), C(.07, .07, .9, BLK, 0, 2.8, 0, 12), C(.18, .18, .14, BLK, 0, 3.66, 0, 20), ...N(3, i => rod([-1.5 * cos(i * PI / 3), 2.8, -1.5 * sin(i * PI / 3)], [1.5 * cos(i * PI / 3), 2.8, 1.5 * sin(i * PI / 3)], .035, BLK)));
      const cords = N(6, i => { const a = i * PI / 3, x = 1.5 * sin(a), z = 1.5 * cos(a); const mk = c => { const q = G(rod([x, 2.8, z], [x, .5, z], .11, c), S(.23, c, x, .4, z, 1)); o.add(q); return q; }; return { r: mk(RED), b: mk(YEL) }; });
      o.set = (pat, q = 1) => cords.forEach((c, i) => { const v = cl(q * 6 - i); c.r.visible = v > 0 && !!pat[i]; c.b.visible = v > 0 && !pat[i]; }); s.add(o); return o; };
    const A = rack(), B2 = rack();
    const X = s.X = { hang: w(2, '6') - .2, red: w(2, 'red') - .1, blue: w(2, 'blue') - .1, spin: w(2, 'spins') - .2, two: w(3) - .1, turn: w(3, 'spin') - .1, same: w(3, 'same') - .15, q: w(4) - .1,
      flat: w(6) - .15, tw: w(6, '2') - .15, n64: w(6, '64') - .15, lots: w(6, 'lots') - .15, turned: w(6, 'turned') - .3, cols: w(7, 'go') - .15, reds: w(7, 'reds') - .2,
      r0: w(8, 'no') - .15, r0d: w(8, '1') - .05, r1: w(8, '1#2') - .15, up: w(8, 'spin') - .15, r1d: w(8, '1#3') - .05,
      r2: [w(9, 'Next') - .15, w(9, 'gap') - .3, w(9, 'across') - .25], r2d: w(9, '3') - .05, r3: [w(10, 'together') - .2, w(10, 'pair') - .15, w(10, 'either') - .15, w(10, 'evenly') - .15], r3d: w(10, '4') - .05,
      r4: w(11, '4') - .15, swap: w(11, '2') - .15, r4d: w(11, '3') - .05, r5: w(11, '1') - .15, r6: w(11, '1#2') - .15, cnt: [['1'], ['1#2'], ['3'], ['4'], ['3#2'], ['1#3'], ['1#4']].map(([q]) => w(12, q) - .1), quip: w(14) - .55, purple: w(14, 'purple') - .3 };
    s.sfx.push({ n: 'swish', t: X.hang, g: .4 }, { n: 'slide', t: X.spin, g: .3 }, { n: 'slide', t: X.turn, g: .35 }, { n: 'ding', t: X.same, g: .3 }, { n: 'whoosh', t: X.lots, g: .3 }, ...[X.r0, X.r1, ...X.r2, ...X.r3, X.r4, X.r5, X.r6].map(t => ({ n: 'pop', t, g: .4 })), ...X.cnt.map(t => ({ n: 'click', t, g: .45 })), { n: 'pop', t: X.purple, g: .45 });
    signUp(s, 'OLD MISSION', 'How many different racks #116', 0, 1.6, 6.3);
    orbit(s, [[{ t: 0 }, view_([0, 1.6, 0], 13.4, 22), 0], [{ t: 1.1 }, view_([0, 1.6, 0], 11.4, 22), 1.4], [{ t: X.two - .2 }, view_([0, 1.6, 0], 16.4, 22), .8]], .06);
    const man = guest(s, 'b', { from: 'right', x: 940, y: 404, h: 130, yaw: -.3, keep: 1 }); 
    const P0 = [1, 0, 1, 1, 0, 0];
    // a blue spot behind him, so his head stands out from the paper
    const spot = G(C(1, 1, .02, YEL, 0, -.01, 0, 48).rx(PI / 2)); s.add(spot);
    return t => { man(t); spot.visible = t > s.gst + .35; if (spot.visible) place(s, t, spot, { x: 938, y: 397, h: 108 * eo((t - s.gst - .35) / .3), unit: 1, up: 0, near: .64 });
      const k2 = eio((t - X.two) / .6) * (1 - eio((t - X.q + .3) / .5));
      const flip = P0.map((v, i) => t > X.red && t < X.blue ? 1 : t > X.blue && t < X.spin - .1 ? 0 : v);
      A.visible = t < X.flat; A.position.set(-2.05 * k2, 0, 0); A.rotation.y = PI / 12 + (t > X.spin && t < X.two ? TAU * eio((t - X.spin) / (X.two - X.spin)) : 0); A.set(t > 1.2 && t < X.hang ? N(6, () => 0) : flip, t > X.hang ? cl((t - X.hang) / .8) : 1);
      B2.visible = k2 > .02 && t < X.flat; B2.position.set(2.05 + 7 * (1 - k2) - .0, 0, 0); B2.set(flip); B2.rotation.y = PI / 12 + (2 * PI / 3) * (1 - eio((t - X.turn) / 1.1)); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, I = I116;
    // a rack seen from on top
    const icon = (x, y, R, pat, o = {}) => { const { rot = 0, a = 1, q = 1, mix } = o; if (q <= 0 || a <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(e, e); g.strokeStyle = I.k; g.lineWidth = R * .13; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); pat.forEach((v, i) => { const an = i * PI / 3 + rot - PI / 2; g.beginPath(); g.arc(R * cos(an), R * sin(an), R * .34, 0, TAU); g.fillStyle = v ? I.a : I.b; g.fill(); g.lineWidth = R * .09; g.stroke(); }); g.restore(); };
    const link = (x, y, R, idx, close, a = 1) => { const pt = i => [x + R * cos(i * PI / 3 - PI / 2), y + R * sin(i * PI / 3 - PI / 2)]; const Q = idx.map(pt); if (close) Q.push(Q[0]); k.pts(Q, 'w', 7, { a, casing: I.p }); };
    if (t > X.two + .3 && t < X.q - .3 && t > X.same) ink(g, '=', 540, P([0, 1.6, 0])[1], 130, I.a, cl((t - X.same) / .3));
    if (t < X.flat) return;
    const SY = 420;
    // if it didn't spin
    if (t < X.cols) { const gone = eio((t - X.turned - .5) / .5); const big = [1, 0, 1, 1, 0, 0];
      const k2 = eio((t - X.lots) / .5);
      icon(lerp(540, 300, k2), 500, 120, big, { q: cl((t - X.flat) / .3) });
      if (t < X.lots) N(6, i => { const an = i * PI / 3 - PI / 2; ink(g, '2', 540 + 185 * cos(an), 500 + 185 * sin(an), 58, I.k, cl((t - X.tw - i * .09) / .2)); });
      if (t > X.n64) k.tag('2×2×2×2×2×2 = 64', [540, 775], 'r', { k: cl((t - X.n64) / .25), z: 66 });
      if (t > X.lots) { const turn = eio((t - X.turned) / .8); icon(lerp(780, 300, gone), 500, 120, N(6, i => big[(i + 2) % 6]), { rot: turn * 2 * PI / 3, q: cl((t - X.lots) / .3), a: 1 - gone }); if (t > X.turned + .7 && gone < .9) ink(g, '=', 540, 500, 110, I.a, cl((t - X.turned - .7) / .25)); } }
    // the columns, one for each number of reds
    if (t > X.cols) { const cur = t < X.r0 ? -1 : t < X.r1 ? 0 : t < X.r2[0] ? 1 : t < X.r3[0] ? 2 : t < X.r4 ? 3 : t < X.r5 ? 4 : t < X.r6 ? 5 : t < X.cnt[0] ? 6 : -1;
      N(7, c => { const q = cl((t - X.cols - c * .08) / .25); if (q <= 0) return; if (cur === c) { g.save(); g.globalAlpha *= .2; g.fillStyle = I.a; g.fillRect(colX(c) - 69, 530, 138, 418); g.restore(); } k.seg(colX(c) - 55, 892, colX(c) + 55, 892, 'w', 6, { a: q, casing: null }); ink(g, c === 1 ? '1 red' : `${c} red${c ? 's' : ''}`, colX(c), 928, 36, cur === c ? I.a : I.k, q); });
      // each find appears big, then drops into its column
      const fly = (c, j, x, born, drop, extra = {}) => { if (t < born) return; const m = eio((t - drop - j * .07) / .6); const xx = lerp(x, colX(c), m), yy = lerp(SY, slotY(j), m), R = lerp(extra.R || 80, 34, m); icon(xx, yy, R, extra.pat || PAT(COLS[c][j]), { q: cl((t - born) / .3), rot: extra.rot || 0 }); if (m < .02 && extra.link) link(xx, yy, R, extra.link[0], extra.link[1]); };
      fly(0, 0, 540, X.r0, X.r0d + .25, { R: 96 });
      const spin = eio((t - X.up) / .8); fly(1, 0, 540, X.r1, X.r1d + .15, { R: 96, rot: lerp(2 * PI / 3 * 2, 2 * PI, spin) });
      [[[0, 1], 0], [[0, 2], 0], [[0, 3], 0]].forEach(([l], j) => fly(2, j, 240 + j * 300, X.r2[j], X.r2d + .35, { R: 92, link: [l, false] }));
      if (t > X.r2[0] && t < X.r2d + .35) ['next to', '1 gap', 'across'].forEach((str, j) => { if (t > X.r2[j]) ink(g, str, 240 + j * 300, SY + 155, 48, I.k, cl((t - X.r2[j]) / .25)); });
      const born3 = [X.r3[0], X.r3[1], X.r3[2], X.r3[3]]; COLS[3].forEach((l, j) => fly(3, j, 180 + j * 240, born3[j], X.r3d + .35, { R: 82, link: j === 3 ? [l, true] : null }));
      if (t > X.r3[0] && t < X.r3d + .35) [['together', 0, 180], ['one side', 1, 420], ['other side', 2, 660], ['spread', 3, 900]].forEach(([str, j, x]) => { if (t > born3[j]) ink(g, str, x, SY + 150, 40, I.k, cl((t - born3[j]) / .25)); });
      // four reds: the two-red ones with the colours swapped
      COLS[4].forEach((l, j) => { const two = PAT(COLS[2][j]); const sw = cl((t - X.swap - j * .1) / .4); const pat = sw > .5 ? two.map(v => 1 - v) : two; if (t > X.r4) fly(4, j, 240 + j * 300, X.r4, X.r4d + .3, { R: 92, pat }); });
      if (t > X.r4 && t < X.r4d + .3) (t > X.swap + .3 ? ['4 reds', '= 2 blues'] : ['swap the', 'colours']).forEach((str, i) => ink(g, str, 190, 640 + i * 56, 50, I.a, 1));
      fly(5, 0, 540, X.r5, X.r5 + .45, { R: 100 }); fly(6, 0, 540, X.r6, X.r6 + .45, { R: 100 });
      // how many in each
      COLS.forEach((l, c) => { const q = cl((t - X.cnt[c]) / .25); if (q <= 0) return; k.disc(String(l.length), colX(c), slotY(l.length - 1) - 84, 42, I.a, { k: q, tc: I.p }); });
      if (t > X.cnt[6] + .5 && t < X.quip) k.tag('14 different racks', [540, 345], 'r', { k: cl((t - X.cnt[6] - .5) / .25), z: 68 }); }
    // the purple one he has found
    if (t > X.quip + .2) { const grip = s.P.b.arms[1].grip; grip.updateWorldMatrix(true, false); const v3 = new THREE.Vector3().setFromMatrixPosition(grip.matrixWorld); const v = P([v3.x, v3.y, v3.z]); const sw = sin(t * 3) * 14; g.save(); g.lineCap = 'round'; for (const [c, lw] of [[I.k, 30], ['#8a2fc4', 18]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(v[0], v[1]); g.quadraticCurveTo(v[0] - 30 + sw, v[1] + 60, v[0] - 14 + sw * 1.6, v[1] + 112); g.stroke(); } g.beginPath(); g.arc(v[0] - 14 + sw * 1.6, v[1] + 122, 26, 0, TAU); g.fillStyle = '#8a2fc4'; g.fill(); g.strokeStyle = I.k; g.lineWidth = 6; g.stroke(); g.restore(); }
  },
});
export default F;
