// b8 poster 1: a share price as a skyline of blocks. Four flat inks: built in black, white, red and yellow, then the filter swaps them. Runs on core/lesson.mjs
import { bake, G, B, R, C, S, T, D, poly, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod } from '../../core/base2.mjs'; import { lesson, orbit, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const LOOK = { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.66, .66, .66], ground: [.5, .5, .5], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .2, aor: .2, sat: 1.1 }; const F = {};
// ---- one reel's inks: k dark, a first accent, b second accent, p paper
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const inks = ({ k, a, b, p }) => { const Cc = [rgb(k), rgb(a), rgb(b), rgb(p), rgb(a).map(v => v * .68 | 0)]; let T_ = null; return (out, t, s) => { const w = s.W_ || 1080, h = out.length / 4 / w, n = w * h; if (!T_ || T_.length !== n) T_ = new Uint8Array(n);
  for (let q = 0, i = 0; q < n; q++, i += 4) { const r = out[i], g = out[i + 1], bl = out[i + 2], l = (r * 77 + g * 150 + bl * 29) >> 8; const x = q % w, y = (q / w) | 0; T_[q] = r > 80 && r > g * 1.9 && r > bl * 1.7 ? (r < 118 ? 4 : 1) : r > 130 && g > bl * 1.7 && r > bl * 1.9 ? 2 : l < 70 ? 0 : l < 122 ? ((x + y) % 12 < 6 ? 0 : 3) : 3; }
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) { const m = Cc[T_[q]], c = Cc[T_[x ? q - 1 : q]], d = Cc[T_[y ? q - w : q]], e = Cc[T_[x < w - 1 ? q + 1 : q]], f = Cc[T_[y < h - 1 ? q + w : q]], i = q * 4; out[i] = (m[0] * 4 + c[0] + d[0] + e[0] + f[0]) >> 3; out[i + 1] = (m[1] * 4 + c[1] + d[1] + e[1] + f[1]) >> 3; out[i + 2] = (m[2] * 4 + c[2] + d[2] + e[2] + f[2]) >> 3; } }; };
const headText = (g, s, y, c) => small(g, s, 540, y, 42, c, { font: 'InterX', z: 34, max: 1000 });
const skinOf = ({ k, a, b, p }) => ({ ...SK.poster, col: { w: k, s: k, g: a, b: k, n: k, r: a, p: a }, casing: p, discS: p, discT: p,
  panel(g, x, y, w, h, kind) { g.fillStyle = kind === 'answer' || kind === 'ask' || kind === 'pin' ? a : kind === 'chip' ? k : p; if (kind === 'board') { g.fillRect(0, y, 1080, 1920 - y); g.fillStyle = k; g.fillRect(0, y, 1080, 14); return; } if (kind === 'ask' || kind === 'pin') { const f = g.fillStyle; g.fillStyle = p; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = f; } g.fillRect(x, y, w, h); if (kind === 'chip') { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y + 4, w - 8, h - 8); } },
  ansT: p, askT: p, chipW: p, pauseB: k, pauseI: p, bul: (g, q, x, y, r, on, kk, c) => { g.save(); g.globalAlpha *= kk; g.fillStyle = c || (on ? a : k); g.fillRect(x - r, y - r, r * 2, r * 2); g.font = `${r * 1.35}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = p; g.fillText(q, x, y + r * .06); g.restore(); },
  head: (g, s, y) => { g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); SK.poster.head(g, s, y); g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); headText(g, s, y, k); },
  capt: { ...SK.poster.capt, c: k, c2: a, link: a, plate: g => { g.fillStyle = p; g.fillRect(0, 1484, 1080, 436); } }, capt2: { c: p, link: '#ffffff' },
  fin: { ...SK.poster.fin, w1: p, w2: k, w3: p, bell: p, chip: p, chipT: k, chipI: k, box: p, boxT: k, go: k, back: (g, q) => { g.fillStyle = a; g.fillRect(0, 0, 1080 * eo(q), 1920); } } });
// words drawn straight on the picture
const ink = (g, str, x, y, z, c, q = 1, al = 'center', halo) => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.font = `${z}px InterX`; g.letterSpacing = `${-.035 * z}px`; g.textAlign = al; g.textBaseline = 'middle'; if (halo) { g.lineJoin = 'round'; g.lineWidth = z * .22; g.strokeStyle = halo; g.strokeText(str, 0, z * .03); } g.fillStyle = c; g.fillText(str, 0, z * .03); g.letterSpacing = '0px'; g.restore(); };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
// ---- flat on: the camera looks straight at a wall where 1 unit = 100 pixels. u is pixels right of the middle, v pixels down from the middle of the free space
const flat = (h = 19.2, at = [0, 0, 0], az = 0, fov = 7) => ({ at, az, el: 0, fov, h });
const V = (u, v, z = 0) => [u / 100, -v / 100, z];
const slab = (s, col, z = 0, d = .3) => { const m = B(1, 1, 1, col); s.add(m); m.visible = false; return (u0, v0, u1, v1, on = true) => { m.visible = on && u1 - u0 > 2 && v1 - v0 > 2; if (!m.visible) return; m.position.set((u0 + u1) / 200, -v1 / 100, z); m.scale.set((u1 - u0) / 100, (v1 - v0) / 100, d); return m; }; };
const tools = k => { const { g, P } = k; const at = (u, v, z = .25) => P(V(u, v, z)); const m = () => (P([1, 0, .25])[0] - P([0, 0, .25])[0]) / 100;
  return { at, m, txt(str, u, v, z, c, q = 1, halo, al) { if (q <= 0) return; const p = at(u, v); ink(g, str, p[0], p[1], z * m(), c, q, al || 'center', halo); },
    box(u0, v0, u1, v1, c, lw = 8, dash, q = 1) { if (q <= 0) return; const a = at(u0, v0), b = at(u1, v1); g.save(); g.globalAlpha *= cl(q); if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = lw; g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.restore(); },
    fill(u0, v0, u1, v1, c, al = 1) { const a = at(u0, v0), b = at(u1, v1); g.save(); g.globalAlpha *= al; g.fillStyle = c; g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.restore(); },
    line(u0, v0, u1, v1, c, w = 8, q = 1, dash) { if (q <= 0) return; const a = at(u0, v0), b = at(u1, v1); k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), c, w, { dash, cap: 'butt' }); } }; };
// the firm's sign stands in front and lifts away
const signOn = (s, firm, title) => { const o = G(plate(firm, title, 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: 'InterX', lw: .56, ly: .4, d: .1 })); s.add(o); s.bnr = t => { const k = ei((t - 1.15) / 1.0); o.position.set(0, 17 * k, 3); o.visible = k < 1; }; };


// ------------------------------------------------------------------ 535 · up half, down half: every day is a block of the share's price
const I535 = { k: '#0b2545', a: '#f2541b', b: '#12a06a', p: '#fbeee0' };
const GREY = '#454545', FL = 190, PY = 2.3, TOP = v => FL - v * PY;          // the floor, pixels per pound, where a price's top is
const path = str => { let v = 100; return [...str].map(c => (v *= c === 'U' ? 1.5 : .5)); };
const SKY = path('UDDUUDUDD'), SX = i => -382 + i * 85;
const LAD = [{ n: 5, p: 'UDUDUDUDUD', u: -300, v: '£24' }, { n: 6, p: 'UDUDUDUDUU', u: 8, v: '£71' }, { n: 7, p: 'UDUDUDUUUU', u: 316, v: '£214' }];
const DP = 16.5, DX = i => -80 + (i - 15.5) * DP, DY = j => -218 + j * DP;   // 32 by 32 dots
F.QQ535 = lesson({
  skin: skinOf(I535), n: 13, ask: 3, feats: ['Probability', 'Quant puzzles', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I535), music: 'quirky*.45', cy: [800, 925, 645], y0: 978, rowZ: 44, rowH: 60, ansH: 84,
  facts: [['2@£100', 'start:', '£100'], ['2@goes', 'each day:', '+50% or −50%', 'r'], ['2@fiftyfifty', 'chance:', '50:50'], ['3@10', 'days:', '10']],
  cast: { t: ['s2 h:side/brown t:tee/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 't:flat+rest', 12: 't:sad+shrug', 13: 't:sad+rest' },
  work: [['6@£75', '£100 → £150 → {r|£75}'], ['8@£24', '5 good: £24, ', '8@£71', '6: £71, ', '8@£214', '7: {r|£214}'], ['9@7', 'so you need 7 good days or more'], ['10@176', '176 ways out of 1,024']], answer: ['11@17', 'about 17%'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .1, 60, WHT, 0, -40, -3));
    const floor = B(10, .14, .7, BLK, 0, -FL / 100 - .14, 0); s.add(floor);
    const X = s.X = { a: w(2, '£100') - .2, up: w(2, 'up') - .15, dn: w(2, 'down') - .15, odds: w(2, 'fiftyfifty') - .1, sky: w(3) - .15, more: w(3, 'more') - .2,
      half: w(5, 'half') - .15, avg: w(5, 'average') - .25, move: w(5, '£100') - .3,
      t0: w(6) - .1, good: w(6, 'good') - .1, g150: w(6, '£150') - .55, halves: w(6, 'halves') - .1, g75: w(6, '£75') - .15,
      pair: w(7) - .05, quarter: w(7, 'quarter') - .2, first: w(7, 'whichever') - .05,
      l5: w(8) - .1, l6: w(8, '6') - .2, l7: w(8, '7') - .2, v5: w(8, '£24') - .2, v6: w(8, '£71') - .2, v7: w(8, '£214') - .25, need: w(9, '7') - .2,
      dots: w(10) - .1, lit: w(10, '176') - .15, pc: w(11, '17') - .15, rich: w(11, 'rich') - .15, else_: w(11, 'else') - .3, quip: s.u[11].s - .45 };
    s.sfx.push({ n: 'slideup', t: X.a, g: .35 }, { n: 'slideup', t: X.up, g: .35 }, { n: 'slidedown', t: X.dn, g: .35 }, ...N(9, i => ({ n: 'tick', t: X.sky + i * .2, g: .35 })), { n: 'slide', t: X.move, g: .4 }, { n: 'slideup', t: X.g150, g: .35 }, { n: 'slidedown', t: X.halves, g: .4 }, { n: 'wrong', t: X.quarter, g: .25 }, { n: 'swoop', t: X.first, g: .35 },
      { n: 'slidedown', t: X.v5, g: .3 }, { n: 'slide', t: X.v6, g: .3 }, { n: 'coin', t: X.v7, g: .45 }, { n: 'click', t: X.need, g: .4 }, { n: 'paper', t: X.dots, g: .45 }, { n: 'coin', t: X.lit, g: .45 }, { n: 'pop', t: X.quip + .4, g: .4 });
    signOn(s, 'CITADEL SECURITIES', 'Up half, down half #535');
    orbit(s, [[{ t: 0 }, flat(19.2), 0], [{ t: X.quip }, flat(20.4, [.5, 0, 0], -8, 20), 1.0]], .03);
    const bar = (col, z) => slab(s, col, z, .5);
    const one = bar(BLK, 0), up = bar(BLK, 0), upG = bar(YEL, .03), dn = bar(BLK, 0);
    const sky = N(9, () => bar(BLK, 0));
    const av = { hi: bar(BLK, 0), lo: bar(BLK, 0), bit: bar(YEL, .06) };
    const tri = N(3, () => ({ b: bar(BLK, 0), y: bar(YEL, .03), r: bar(RED, .06) }));
    const lad = LAD.map(L => path(L.p).map(() => ({ k: bar(BLK, 0), g: bar(GREY, .01), y: bar(YEL, .02) })));
    // the 1,024 ways: a row at a time, the first 176 are the winners
    const rows = N(32, j => { const make = (from, to, col) => { if (to <= from) return null; const m = bake(N(to - from, i => [.115, .115, .1, col, DX(from + i) / 100, -(DY(j) + 5.75) / 100, 0])); s.add(m); m.visible = false; return m; }; const win = cl(176 - j * 32, 0, 32) | 0; const nWin = Math.max(0, Math.min(32, 176 - j * 32)); return { a: make(0, nWin, BLK), y: make(0, nWin, RED), rest: make(nWin, 32, BLK), grey: make(nWin, 32, GREY) }; });
    // the one tiny rich man on top of the winners
    const rich = G(...[0, 1, 2].map(i => C(.3, .3, .075, YEL, 0, i * .09, 0, 16)), B(.08, .2, .1, BLK, -.07, .27, 0), B(.08, .2, .1, BLK, .07, .27, 0), R(.3, .32, .2, BLK, 0, .46, 0, .08), S(.14, RED, 0, .92, 0, 2), C(.2, .2, .04, BLK, 0, 1.02, 0, 14), C(.12, .12, .24, BLK, 0, 1.05, 0, 14)); s.add(rich); rich.visible = false;
    const man = guest(s, 't', { from: 'right', x: 868, y: 660, h: 205, yaw: -.3, keep: 1 }); paint(s, 't', WHT);
    return t => { man(t);
      const q = (a, d = .6) => eio((t - a) / d);
      floor.visible = t < X.dots;
      // today, and the two tomorrows that grow out of copies of it
      const A = t < X.sky; // today's £100 is there behind the sign from the start
      const g = 1;
      one(-375, TOP(100 * g), -195, FL, A);
      const m1 = q(X.up, .45), h1 = q(X.up + .45, .45); const u1 = lerp(-285, 50, m1); up(u1 - 90, TOP(100), u1 + 90, FL, A && t > X.up); upG(u1 - 90, TOP(100 + 50 * h1), u1 + 90, TOP(100), A && t > X.up + .45);
      const m2 = q(X.dn, .45), h2 = q(X.dn + .45, .45); const u2 = lerp(-285, 300, m2); dn(u2 - 90, TOP(100 - 50 * h2), u2 + 90, FL, A && t > X.dn);
      // ten days of it
      sky.forEach((o, i) => { const k = eo((t - X.sky - i * .2) / .3); o(SX(i) - 36, TOP(SKY[i] * k), SX(i) + 36, FL, t > X.sky + i * .2 && t < X.avg); });
      // on average: the extra half of one tomorrow fills the other up
      const V_ = t > X.avg && t < X.t0; const mv = q(X.move, .8);
      av.hi(-270, TOP(mv > 0 ? 100 : 150), -90, FL, V_); av.lo(90, TOP(50), 270, FL, V_); const bu = lerp(-180, 180, mv), bv = lerp(TOP(150), TOP(100), mv) - 70 * sin(PI * mv); av.bit(bu - 90, bv, bu + 90, bv + 50 * PY, V_);
      // a good day, then a bad one. Then the other way round: only the middle one moves
      const T_ = t > X.t0 && t < X.l5; const sw = q(X.first, .7);
      const grow = q(X.g150, .7), fall = q(X.halves, .65), mid = lerp(150, 50, sw);
      const c1 = q(X.g150 - .35, .35); // a copy of the £100 slides over, then grows
      const U1_ = lerp(-300, 0, c1), mh = t < X.g150 ? 100 : sw > 0 ? mid : lerp(100, 150, grow);
      const c2 = q(X.halves - .35, .35), U2_ = lerp(0, 300, c2), eh = t < X.halves ? 150 : lerp(150, 75, fall);
      tri[0].b(-390, TOP(100), -210, FL, T_); tri[0].y(0, 0, 0, 0, false); tri[0].r(0, 0, 0, 0, false);
      tri[1].b(U1_ - 90, TOP(Math.min(100, mh)), U1_ + 90, FL, T_ && t > X.g150 - .35); tri[1].y(U1_ - 90, TOP(mh), U1_ + 90, TOP(100), T_ && mh > 101); tri[1].r(0, 0, 0, 0, false);
      tri[2].b(U2_ - 90, TOP(eh), U2_ + 90, FL, T_ && t > X.halves - .35); tri[2].y(0, 0, 0, 0, false); tri[2].r(0, 0, 0, 0, false);
      // three ladders of ten days
      lad.forEach((col, j) => { const L = LAD[j], P_ = path(L.p), a = [X.l5, X.l6, X.l7][j]; const dim = (j < 2 && t > X.need) || (j === 0 && t > X.l6 && t < X.need) || (j === 1 && t > X.l7 && t < X.need);
        col.forEach((o, i) => { const k = eo((t - a - i * .08) / .25), u0 = L.u - 134 + i * 27, on = t > a + i * .08 && t < X.dots, last = i === 9 && !dim; const top = TOP(P_[i] * k); o.k(u0, top, u0 + 24, FL, on && !dim && !last); o.g(u0, top, u0 + 24, FL, on && dim); o.y(u0, top, u0 + 24, FL, on && last); }); });
      rows.forEach((r, j) => { const on = t > X.dots + j * .022, lit = t > X.lit + j * .09; if (r.a) { r.a.visible = on && !lit; r.y.visible = on && lit; } if (r.rest) { const g_ = t > X.else_; r.rest.visible = on && !g_; r.grey.visible = on && g_; } });
      rich.visible = t > X.rich; const k = eo((t - X.rich) / .5); rich.position.set(DX(15.5) / 100, -(DY(0) - 7) / 100 + 1.2 * (1 - k), .2); rich.scale.setScalar(.72);
      s.my = { mh, eh };
    };
  },
  draw(k) {
    const { g, t, s } = k, X = s.X, I = I535, o = tools(k); const q = (a, d = .25) => cl((t - a) / d);
    const line100 = (a, q_) => { o.line(-455, TOP(100), 455, TOP(100), I.a, 7, eo((t - a) / .5), [20, 14]); };
    const price = (str, u, v, c = I.k, a = 1, z = 56) => o.txt(str, u, v - 34, z, c, a, I.p);
    if (t > 2.05 && t < X.sky) {
      if (t > X.a) price('£100', -285, TOP(100), I.k, q(X.a));
      o.txt('today', -285, FL + 54, 44, I.k, q(X.a));
      if (t > X.up + .8) { price('£150', 50, TOP(150), I.b, q(X.up + .8)); o.txt('up 50%', 50, FL + 54, 44, I.b, q(X.up + .8)); }
      if (t > X.dn + .8) { price('£50', 300, TOP(50), I.a, q(X.dn + .8)); o.txt('down 50%', 300, FL + 54, 44, I.a, q(X.dn + .8)); }
      if (t > X.odds) { o.txt('½', 50, FL + 122, 62, I.k, q(X.odds)); o.txt('½', 300, FL + 122, 62, I.k, q(X.odds)); }
    }
    if (t > X.sky && t < X.avg) {
      o.box(SX(9) - 36, TOP(100), SX(9) + 36, FL, I.k, 6, [12, 10], q(X.sky + 1.8));
      if (t > X.sky + 1.9) o.txt('£?', SX(9), TOP(100) - 44, 58, I.k, q(X.sky + 1.9), I.p);
      o.txt('day 1', SX(0), FL + 52, 38, I.k, q(X.sky)); o.txt('day 10', SX(9) - 8, FL + 52, 38, I.k, q(X.sky + 1.8));
      if (t > X.more) { line100(X.more); o.txt('more than £100?', 205, TOP(100) - 120, 50, I.a, q(X.more + .2), I.p); }
      else o.line(-455, TOP(100), 455, TOP(100), I.a, 4, q(X.sky), [4, 14]);
      if (t > X.half) o.txt('about half?', -130, TOP(100) - 200, 76, I.k, q(X.half), I.p);
    }
    if (t > X.avg && t < X.t0) {
      const mv = eio((t - X.move) / .8);
      if (mv <= 0) { price('£150', -180, TOP(150)); price('£50', 180, TOP(50)); }
      else if (mv >= 1) { price('£100', -180, TOP(100)); price('£100', 180, TOP(100)); line100(X.move + .8); }
      o.txt('average of the two: £100', 0, FL + 70, 48, I.k, q(X.avg + .2), I.p);
    }
    if (t > X.t0 && t < X.l5) {
      line100(X.t0);
      const sw = eio((t - X.first) / .7), my = s.my;
      price('£100', -300, TOP(100), I.k, q(X.t0));
      o.txt('start', -300, FL + 54, 44, I.k, q(X.t0));
      if (t > X.g150 + .5) { price(sw >= 1 ? '£50' : sw > 0 ? '' : '£150', 0, TOP(my.mh), sw >= 1 ? I.a : I.b, 1); o.txt(sw > .5 ? 'bad day' : 'good day', 0, FL + 54, 44, sw > .5 ? I.a : I.b, q(X.g150)); }
      if (t > X.g75) { price('£75', 300, TOP(75), I.k, q(X.g75)); }
      if (t > X.halves) o.txt(sw > .5 ? 'good day' : 'bad day', 300, FL + 54, 44, sw > .5 ? I.b : I.a, q(X.halves));
      // what halving takes away, and what the good day added before
      if (t > X.halves + .3 && t < X.quarter) { o.box(210, TOP(150), 390, TOP(75), I.a, 6, [14, 10], q(X.halves + .3)); o.txt('half gone', 300, TOP(150) - 32, 42, I.a, q(X.halves + .5), I.p); }
      if (t > X.quarter) { const a = q(X.quarter); o.box(210, TOP(100), 390, TOP(75), I.a, 9, null, a); o.txt('−¼', 440, TOP(87.5), 62, I.a, a, I.p); }
      if (sw > 0) o.box(-90, TOP(150), 90, TOP(50), I.k, 5, [12, 12], sw * .9);
      if (t > X.first + .8) o.txt('either order: £75', 0, TOP(150) - 80, 52, I.k, q(X.first + .8), I.p);
    }
    if (t > X.l5 && t < X.dots) {
      line100(X.l5); o.txt('£100', -478, TOP(100) - 34, 34, I.a, q(X.l5 + .3), I.p);
      LAD.forEach((L, j) => { const a = [X.l5, X.l6, X.l7][j], v = [X.v5, X.v6, X.v7][j]; const dim = (j < 2 && t > X.need) || (j === 0 && t > X.l6) || (j === 1 && t > X.l7);
        if (t > a) o.txt(`${L.n} good days`, L.u, FL + 46, 38, I.k, q(a));
        if (t > v) o.txt(L.v, L.u, FL + 108, j === 2 ? 74 : 62, j === 2 ? I.b : I.k, q(v) * 1); 
        if (t > v && dim) o.txt('', 0, 0, 1, I.k); });
      if (t > X.need) { o.box(170, TOP(214) - 16, 462, FL + 145, I.b, 9, null, q(X.need)); o.txt('7 or more: ahead', 40, TOP(214) + 20, 46, I.b, q(X.need + .2), I.p); }
    }
    if (t > X.dots && t < X.quip) {
      const u = 350;
      o.txt('1,024', u, -190, 76, I.k, q(X.dots + .2)); o.txt('ways', u, -130, 46, I.k, q(X.dots + .2));
      if (t > X.lit) { o.txt('176', u, -30, 76, I.a, q(X.lit)); o.txt('7+ good', u, 28, 40, I.a, q(X.lit)); }
      if (t > X.pc) { o.txt('= 17%', u, 108, 66, I.a, q(X.pc), I.p); }
      if (t > X.else_) { o.txt('the rest', u, 196, 40, I.k, q(X.else_)); o.txt('lose', u, 240, 40, I.k, q(X.else_)); }
    }
  },
});

export default F;
