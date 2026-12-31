// b7 poster 1: a share and a ticket as towers of money, an escalator in side view, a row of squared dice rolls. Four flat inks per reel. The scene is built in black, white, red and yellow, then the filter swaps those for this reel's four. Runs on core/lesson.mjs
import { G, B, R, C, S, T, D, poly, mat, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod } from '../../core/base2.mjs'; import { lesson, orbit, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { small } from '../../core/flat.mjs';
const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const LOOK = { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.66, .66, .66], ground: [.5, .5, .5], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .2, aor: .2, sat: 1.1 }; const F = {};
// ---- one reel's inks: k dark, a first accent, b second accent, p paper
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const inks = ({ k, a, b, p }) => { const Cc = [rgb(k), rgb(a), rgb(b), rgb(p), rgb(a).map(v => v * .68 | 0)]; let T_ = null; return (out, t, s) => { const w = s.W_ || 1080, h = out.length / 4 / w, n = w * h; if (!T_ || T_.length !== n) T_ = new Uint8Array(n);
  for (let q = 0, i = 0; q < n; q++, i += 4) { const r = out[i], g = out[i + 1], bl = out[i + 2], l = (r * 77 + g * 150 + bl * 29) >> 8; const x = q % w, y = (q / w) | 0; T_[q] = r > 80 && r > g * 1.9 && r > bl * 1.7 ? (r < 118 ? 4 : 1) : r > 130 && g > bl * 1.7 && r > bl * 1.9 ? 2 : l < 70 ? 0 : l < 122 ? ((x + y) % 12 < 6 ? 0 : 3) : 3; }
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) { const m = Cc[T_[q]], c = Cc[T_[x ? q - 1 : q]], d = Cc[T_[y ? q - w : q]], e = Cc[T_[x < w - 1 ? q + 1 : q]], f = Cc[T_[y < h - 1 ? q + w : q]], i = q * 4; out[i] = (m[0] * 4 + c[0] + d[0] + e[0] + f[0]) >> 3; out[i + 1] = (m[1] * 4 + c[1] + d[1] + e[1] + f[1]) >> 3; out[i + 2] = (m[2] * 4 + c[2] + d[2] + e[2] + f[2]) >> 3; } }; };
const headText = (g, s, y, c) => small(g, s, 540, y, 42, c, { font: SK.PX_, z: 34, max: 1000 });
const skinOf = ({ k, a, b, p }) => ({ ...SK.poster, col: { w: k, s: k, g: a, b: k, n: k, r: a, p: a }, casing: p, discS: p, discT: p,
  panel(g, x, y, w, h, kind) { g.fillStyle = kind === 'answer' || kind === 'ask' || kind === 'pin' ? a : kind === 'chip' ? k : p; if (kind === 'board') { g.fillRect(0, y, 1080, 1920 - y); g.fillStyle = k; g.fillRect(0, y, 1080, 14); return; } if (kind === 'ask' || kind === 'pin') { const f = g.fillStyle; g.fillStyle = p; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = f; } g.fillRect(x, y, w, h); if (kind === 'chip') { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y + 4, w - 8, h - 8); } },
  ansT: p, askT: p, chipW: p, pauseB: k, pauseI: p, bul: (g, q, x, y, r, on, kk, c) => { g.save(); g.globalAlpha *= kk; g.fillStyle = c || (on ? a : k); g.fillRect(x - r, y - r, r * 2, r * 2); g.font = `${r * 1.35}px ${SK.PX_}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = p; g.fillText(q, x, y + r * .06); g.restore(); },
  head: (g, s, y) => { g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); SK.poster.head(g, s, y); g.fillStyle = p; g.fillRect(0, 0, 1080, y + 46); headText(g, s, y, k); },
  capt: { ...SK.poster.capt, c: k, c2: a, link: a, plate: g => { g.fillStyle = p; g.fillRect(0, 1484, 1080, 436); } }, capt2: { c: p, link: '#ffffff' },
  fin: { ...SK.poster.fin, w1: p, w2: k, w3: p, bell: p, chip: p, chipT: k, chipI: k, box: p, boxT: k, go: k, back: (g, q) => { g.fillStyle = a; g.fillRect(0, 0, 1080 * eo(q), 1920); } } });
// words drawn straight on the picture
const ink = (g, str, x, y, z, c, q = 1, al = 'center', halo) => { if (q <= 0) return; const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.save(); g.translate(x, y); g.scale(e, e); g.font = `${z}px ${SK.PX_}`; g.letterSpacing = `${-.035 * z}px`; g.textAlign = al; g.textBaseline = 'middle'; if (halo) { g.lineJoin = 'round'; g.lineWidth = z * .22; g.strokeStyle = halo; g.strokeText(str, 0, z * .03); } g.fillStyle = c; g.fillText(str, 0, z * .03); g.letterSpacing = '0px'; g.restore(); };
// somebody's skin in one of the inks
const paint = (s, key, col) => { const P = s.P[key], old = P.skin; P.root.traverse(o => { const m = o.material; if (m && !m.tex && abs(m.r - parseInt(old.slice(1, 3), 16) / 255) + abs(m.g - parseInt(old.slice(3, 5), 16) / 255) + abs(m.b - parseInt(old.slice(5, 7), 16) / 255) < .02) o.material = mat(col); }); P.sp.skin = col; };
// ---- flat on: the camera looks straight at a wall where 1 unit = 100 pixels. u is pixels right of the middle, v pixels down from the middle of the free space
const flat = (h = 19.2, at = [0, 0, 0], az = 0, fov = 7) => ({ at, az, el: 0, fov, h });
const V = (u, v, z = 0) => [u / 100, -v / 100, z];
const slab = (s, col, z = 0, d = .3) => { const m = B(1, 1, 1, col); s.add(m); m.visible = false; return (u0, v0, u1, v1, on = true) => { m.visible = on && u1 - u0 > 2 && v1 - v0 > 2; if (!m.visible) return; m.position.set((u0 + u1) / 200, -v1 / 100, z); m.scale.set((u1 - u0) / 100, (v1 - v0) / 100, d); return m; }; };
const tools = k => { const { g, P } = k; const at = (u, v, z = .25) => P(V(u, v, z)); const m = () => Math.abs(P([1, 0, .25])[0] - P([0, 0, .25])[0]) / 100, flip = process.env.VARY === 'mirror' ? { left: 'right', right: 'left' } : {};   // mirrored: words that start at a point run the other way
 
  return { at, m, txt(str, u, v, z, c, q = 1, halo, al) { if (q <= 0) return; const p = at(u, v); ink(g, str, p[0], p[1], z * m(), c, q, flip[al] || al || 'center', halo); },
    box(u0, v0, u1, v1, c, lw = 8, dash, q = 1) { if (q <= 0) return; const a = at(u0, v0), b = at(u1, v1); g.save(); g.globalAlpha *= cl(q); if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = lw; g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.restore(); },
    fill(u0, v0, u1, v1, c, al = 1) { const a = at(u0, v0), b = at(u1, v1); g.save(); g.globalAlpha *= al; g.fillStyle = c; g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.restore(); },
    line(u0, v0, u1, v1, c, w = 8, q = 1, dash) { if (q <= 0) return; const a = at(u0, v0), b = at(u1, v1); k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), c, w, { dash, cap: 'butt' }); } }; };
// the firm's sign stands in front and lifts away
const signOn = (s, firm, title) => { const o = G(plate(firm, title, 8.5, 4.3, { bg: RED, c: WHT, c2: WHT, res: 230, fz: .094, tf: SK.PX_, lw: .56, ly: .4, d: .1 })); s.add(o); s.bnr = t => { const k = ei((t - 1.15) / 1.0); o.position.set(0, 17 * k, 3); o.visible = k < 1; }; };
// every script ends with a fast teaser line that gets its own picture later (kit/teaser.py): the reel's own picture stops at the end card
const teased = d => { const L = lesson(d), set0 = L.set; L.set = (s, sc) => { if (!/comment/i.test(s.u[s.u.length - 1].text)) s.u.pop(); return set0(s, sc); }; return L; };

// ------------------------------------------------------------------ 503 · money as height: a share today, up and down, and a ticket. Half a share minus a loan is the ticket
const I503 = { k: '#15302f', a: '#6a3fd0', b: '#ff9f1c', p: '#f5efdc' };
const BASE = 260, PX = 4, CU = [-330, 0, 330], FULL = [100, 120, 80], BW = 190;
const hv = v => BASE - v * PX;
F.QQ503 = teased({
  skin: skinOf(I503), n: 14, ask: 5, feats: ['Quant puzzles', 'Interview questions', 'Probability'], mood: 'day', look: LOOK, post: inks(I503), music: 'heist*.45', cy: [800, 925, 645], y0: 978, rowZ: 46, rowH: 60, ansH: 84,
  facts: [['2@£100', 'share:', '£100'], ['2@£120', 'tomorrow:', '£120 or £80'], ['3@£100', 'ticket: buy at', '£100', 'r'], ['4@zero', 'interest:', '0']],
  cast: { c: ['s1 h:curly/brown t:hoodie/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'c:flat+rest', 13: 'c:grin+thumbs2', 14: 'c:smile+rest' },
  work: [['8@£20', 'ticket: {r|£20} if up, ', '8@nothing', '{r|£0} if down'], ['9@half', 'copy: half a share, ', '9@£40', 'owe £40'], ['10@£20', 'up: 60 − 40 = {r|£20}, ', '10@nothing', 'down: {r|£0}'], ['11@cost', 'it costs 50 − 40 = {r|£10}']], answer: ['12@£10', 'worth £10'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .1, 60, WHT, 0, -40, -3));
    // floor, and each share in three pieces: what pays the loan back (0 to 40), what is yours (40 to half), and the other half
    s.add(B(10.6, .16, .7, BLK, 0, -BASE / 100 - .16, 0));
    const cols = CU.map(() => ({ low: slab(s, BLK), mid: slab(s, BLK, .001), top: slab(s, BLK, .002), loan: slab(s, RED, .03), own: slab(s, YEL, .03) })); const gain = slab(s, YEL, .04);
    const ticket = () => { const o = G(B(2.36, 1.16, .1, BLK, 0, -.58, -.06), B(2.22, 1.02, .12, RED, 0, -.51, 0), ...[-1, 1].map(q => C(.17, .17, .16, WHT, q * 1.14, 0, .0, 20).rx(PI / 2))); s.add(o); return o; };
    const tk = ticket(), tk2 = ticket();
    const X = s.X = { today: w(2, '£100') - .15, up: w(2, '£120') - .2, down: w(2, '£80') - .2, odds: w(2, 'chances') - .15, tk: w(3, 'ticket') - .2, line: w(3, '£100') - .15, lower: w(3, 'lower') - .25, unused: w(3, 'use') - .15, home: w(4) - .2, part: w(4, 'part') - .1, borrow: w(4, 'borrow') - .1, ask: w(5) - .1,
      think: w(7, 'chances') - .15, dont: w(7, 'dont') - .1, copy: w(7, 'copy') - .1, p20: w(8, '£20') - .25, p0: w(8, 'nothing') - .2, half: w(9, 'half') - .15, c50: w(9, '£50') - .15, loan: w(9, '£40') - .25,
      u10: w(10) - .05, u60: w(10, '£60') - .2, upay: w(10, 'Pay') - .05, u20: w(10, '£20') - .2, d10: w(10, 'If#2') - .1, d40: w(10, '£40') - .2, dpay: w(10, 'Pay#2') - .05, d0: w(10, 'nothing') - .2, same: w(11, 'exactly') - .2, c50b: w(11, '50') - .15, minus: w(11, 'minus') - .1, ans: w(12, '£10') - .15, ninety: w(12, '90') - .2, quip: s.u[12].s - .45 };
    s.sfx.push({ n: 'slideup', t: X.today, g: .35 }, { n: 'slideup', t: X.up, g: .35 }, { n: 'slidedown', t: X.down, g: .35 }, { n: 'paper', t: X.tk, g: .45 }, { n: 'swish', t: X.lower, g: .35 }, { n: 'wrong', t: X.unused, g: .25 }, { n: 'coin', t: X.p20, g: .4 }, { n: 'slide', t: X.half, g: .4 }, { n: 'coin', t: X.loan, g: .4 }, { n: 'slide', t: X.upay, g: .4 }, { n: 'coin', t: X.u20, g: .4 }, { n: 'slide', t: X.dpay, g: .4 }, { n: 'thud', t: X.d0, g: .35 }, { n: 'ding', t: X.same, g: .3 }, { n: 'slide', t: X.minus, g: .4 }, { n: 'paper', t: X.quip + .3, g: .5 });
    signOn(s, 'CITADEL', 'The £100 ticket #503');
    orbit(s, [[{ t: 0 }, flat(19.2), 0], [{ t: X.quip }, flat(22.6, [1.25, 0, 0], -9, 22), 1.0]], .03);
    const man = guest(s, 'c', { from: 'right', x: 925, y: 560, h: 190, yaw: -.3, keep: 1 }); paint(s, 'c', WHT);
    return t => { man(t);
      const q = (a, d = .6) => eio((t - a) / d);
      cols.forEach((c, i) => {
        const full = FULL[i], half = full / 2, born = [q(X.today, .5), 1, 1][i];
        // up and down start as copies of today's tower, slide across, then grow or shrink
        let u = CU[i], h = full * born; if (i) { const t0 = i === 1 ? X.up : X.down, m = q(t0 - .25, .5), gr = q(t0 + .25, .5); u = lerp(CU[0], CU[i], m); h = t < t0 - .25 ? 0 : lerp(100, full, gr); }
        const split = q([X.half, X.u60, X.d40][i], .7), pay = q([X.minus, X.upay, X.dpay][i], .8);
        const bob = i === 0 ? 26 * sin(PI * cl((t - X.part) / 1.1)) : 0;
        const drop = pay * 40 * PX; // yours falls to the floor once the loan has gone
        c.low(u - BW / 2 + 0, hv(Math.min(40, h)), u + BW / 2, BASE, pay < .5);
        c.mid(u - BW / 2, hv(Math.min(half, h)) + drop, u + BW / 2, hv(Math.min(40, h)) + drop, h > 40);
        const fly = split; c.top(u - BW / 2 * (1 - fly), hv(h) - bob - 70 * fly, u + BW / 2 * (1 - fly), hv(Math.min(half, h)) - bob - 70 * fly, h > half && fly < .98);
        const lOn = i === 0 ? t > X.loan : i === 1 ? t > X.upay - .1 : t > X.dpay - .1; const shift = pay * 118, sh = 1 - cl((pay - .55) / .45);
        c.loan(u + shift - BW / 2 * sh, hv(40), u + shift + BW / 2 * sh, BASE, lOn && sh > .02);
        const oOn = i === 0 ? t > X.minus : i === 1 ? t > X.u20 : false;
        c.own(u - BW / 2 + 8, hv(half) + drop + 6, u + BW / 2 - 8, hv(40) + drop - 4, oOn);
      });
      gain(CU[1] - BW / 2 + 10, hv(120) + 8, CU[1] + BW / 2 - 10, hv(100), t > X.p20 && t < X.u60);
      // the ticket
      const born = eo((t - X.tk) / .5), go = q(X.lower, .6) * (1 - q(X.home, .6)), a = q(X.ans, .7), out = q(X.quip, .7);
      let u = lerp(lerp(-330, 330, go), -150, out), v = lerp(-262, -250, go);
      u = lerp(u, -330, a * (1 - out)); v = lerp(v, 70, a * (1 - out)); v = lerp(v, -110, out); u = lerp(u, -200, out);
      tk.visible = t > X.tk; tk.position.set(u / 100, -v / 100, .5 + .5 * out); const sc = Math.max(.01, born) * lerp(1, 1.1, a * (1 - out)); tk.scale.setScalar(sc); tk.rotation.z = .05 * sin(t * 1.3) + .05 * out;
      tk2.visible = t > X.quip + .3; tk2.position.set(1.95, 1.1 + .6 * (1 - eo((t - X.quip - .3) / .5)), 1); tk2.scale.setScalar(Math.max(.01, eo((t - X.quip - .3) / .4))); tk2.rotation.z = -.06;
      s.my = { tk: [u, v, sc] };
    };
  },
  draw(k) {
    const { g, t, s } = k, X = s.X, I = I503, o = tools(k); const q = (a, d = .25) => cl((t - a) / d);
    const names = ['today', 'if up', 'if down'];
    CU.forEach((u, i) => { const on = i === 0 || t > (i === 1 ? X.up : X.down); o.txt(names[i], u, 306, 46, on ? I.k : I.a, i ? q(i === 1 ? X.up - .2 : X.down - .2) : 1); });
    // before a tower is there, its empty place is
    [[X.today, 100], [X.up, 120], [X.down, 80]].forEach(([a, val], i) => { if (t < a && t > 1.7) { o.box(CU[i] - BW / 2, hv(val), CU[i] + BW / 2, BASE - 6, I.k, 5, [14, 14]); o.txt('£?', CU[i], hv(40), 58, I.a, 1); } });
    if (t > X.quip) { [[-200, X.quip + .6], [195, X.quip + .7]].forEach(([u, a]) => { o.txt('TICKET', u, -132, 46, I.p, q(a)); o.txt('£10', u, -84, 40, I.p, q(a)); }); return; }
    // each tower's price, at its top, until it is cut in half
    [[X.today + .2, '£100', 100, X.half], [X.up + .6, '£120', 120, X.u60], [X.down + .6, '£80', 80, X.d40]].forEach(([a, str, val, b], i) => { if (t > a && t < b) o.txt(str, CU[i], hv(val) + (i === 1 && t > X.p20 ? 122 : 44), 58, I.p, q(a)); });
    if (t > X.odds && t < X.tk) { o.txt('chances?', 165, -262, 56, I.a, q(X.odds), I.p); }
    // the price the ticket lets you pay
    if (t > X.line && t < X.half) { o.line(-440, hv(100), 440, hv(100), I.a, 9, eo((t - X.line) / .5), [24, 16]); if (t < X.home) o.txt('£100', 170, hv(100) - 34, 40, I.a, q(X.line + .3), I.p); }
    // the ticket's own words
    if (t > X.tk) { const [u, v, sc] = s.my.tk; const z = sc; const big = t > X.ans; o.txt('TICKET', u, v - 22 * z, 46 * z, I.p, q(X.tk + .25)); o.txt(big ? 'worth £10' : 'buy at £100', u, v + 26 * z, 36 * z, I.p, q(X.tk + .35)); }
    if (t > X.unused && t < X.home) { o.txt('not used', 330, -330, 52, I.a, q(X.unused), I.p); }
    if (t > X.part && t < X.borrow + 1.6) o.txt('part of a share', 165, -306, 44, I.a, q(X.part), I.p);
    if (t > X.borrow && t < X.ask) o.txt('or borrow, free', 165, -254, 44, I.a, q(X.borrow), I.p);
    if (t > X.ask && t < s.u[6].s) { o.txt('?', -170, -262, 120, I.a, q(X.ask), I.p); }
    if (t > X.think && t < X.copy) { o.txt('?%', 0, -268, 66, I.a, q(X.think), I.p); o.txt('?%', 330, -130, 66, I.a, q(X.think), I.p); if (t > X.dont) [[0, -268], [330, -130]].forEach(([u, v]) => { o.line(u - 60, v - 40, u + 60, v + 40, I.k, 13, q(X.dont)); o.line(u + 60, v - 40, u - 60, v + 40, I.k, 13, q(X.dont + .1)); }); }
    if (t > X.copy && t < X.p20) o.txt(process.env.VARY === 'mirror' ? 'copy this \u2192' : '\u2190 copy this', -40, -262, 46, I.a, q(X.copy), I.p, 'center');
    // what the ticket pays, written over each tomorrow
    const pays = (u, v, str, a) => { if (t < a) return; o.txt('ticket pays', u, v - 30, 34, I.k, q(a), I.p); o.txt(str, u, v + 18, 56, I.a, q(a), I.p); };
    pays(0, -282, '£20', X.p20); pays(330, -190, '£0', X.p0);
    if (t > X.p20 && t < X.u60) { o.box(-85, hv(120) + 8, 85, hv(100), I.k, 8); o.txt('£20', 0, hv(110) + 4, 52, I.k, q(X.p20)); }
    // the other half has gone: a dotted ghost of the whole share
    [[X.half, 100], [X.u60, 120], [X.d40, 80]].forEach(([a, val], i) => { if (t > a + .4) o.box(CU[i] - BW / 2, hv(val), CU[i] + BW / 2, hv(val / 2), I.k, 5, [14, 14], q(a + .4, .4)); });
    if (t > X.half + .5 && t < X.loan) o.txt('\u00bd: £50', -330, hv(25), 50, I.p, q(X.c50));
    if (t > X.loan && t < X.minus + .2) { o.txt('borrowed', -330, hv(20) - 26, 38, I.p, q(X.loan)); o.txt('£40', -330, hv(20) + 28, 54, I.p, q(X.loan)); o.txt('\u00bd share £50', -330, hv(50) - 30, 40, I.k, q(X.c50), I.p); }
    if (t > X.c50b && t < X.minus + .3) o.box(-425, hv(50), -235, BASE, I.b, 14, null, q(X.c50b));
    // up and down: the half, the loan paid back, what is left
    const side = (i, u, hv_, aHalf, vStr, aPay, aLeft, left) => {
      if (t > aHalf + .35 && t < aPay + .3) o.txt(vStr, u, hv_ - 30, 46, I.k, q(aHalf + .35), I.p);
      if (t > aPay - .1 && t < aPay + .7) o.txt('pay back £40', u, hv(20), 30, I.p, 1);
      if (t > aLeft) o.txt(left, u, i === 1 ? hv(20) - 34 : BASE - 40, 58, I.a, q(aLeft), I.p); };
    side(1, 0, hv(60), X.u60, '\u00bd: £60', X.upay, X.u20, 'yours: £20'); side(2, 330, hv(40), X.d40, '\u00bd: £40', X.dpay, X.d0, 'yours: £0');
    if (t > X.same) [[125, -270], [455, -178]].forEach(([u, v]) => { const p = o.at(u, v); k.tick(p[0] - 14, p[1], 32, 'r', q(X.same, .4), 15); });
    if (t > X.minus + .6) o.txt('yours: £10', -330, hv(10) - 46, 52, I.a, q(X.minus + .6), I.p);
    if (t > X.ninety) { o.txt('even 90%', 0, -120, 48, I.k, q(X.ninety), I.p); o.txt('only 10%', 330, -30, 48, I.k, q(X.ninety + .2), I.p); }
  },
});

// ------------------------------------------------------------------ 513 · an escalator from the side. Two walkers, their seconds, then their steps
const I513 = { k: '#232046', a: '#d8325f', b: '#2bb3a3', p: '#fdf2dc' };
const E0 = [-420, 20], E1 = [390, -210], NS = 13;
const onEsc = p => [lerp(E0[0], E1[0], p), lerp(E0[1], E1[1], p)];
const YB = [105, 175], FB = [200, 270], L0 = -340, SEC = 40, STP = 13.6;
F.QQ513 = teased({
  skin: skinOf(I513), n: 12, ask: 4, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'day', look: LOOK, post: inks(I513), music: 'funk*.45', cy: [800, 985, 655], y0: 978, rowZ: 44, rowH: 60, ansH: 84,
  facts: [['2@1', 'you: 1 a second,', '20 steps'], ['3@2', 'friend: 2 a second,', '30 steps', 'r']],
  cast: { f: ['s3 h:short/black t:shirt/yellow l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'f:flat+rest', 11: 'f:smug+point', 12: 'f:smile+rest' },
  work: [['6@15', 'friend: 30 ÷ 2 = 15 s, ', '6@20', 'you: 20 s'], ['7@5', '5 s more, ', '7@10', '10 steps fewer'], ['8@2', 'escalator: 10 ÷ 5 = {r|2} a second'], ['9@40', '20 × 2 = 40, ', '9@Plus', '40 + 20 = {r|60}']], answer: ['10@60', '60 steps'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .1, 60, WHT, 0, -40, -3));
    const du = (E1[0] - E0[0]) / NS;
    // the truss, the moving steps, the handrail, a landing at each end
    const band = (off, th, col, z) => { const pts = [[E0[0], E0[1] + off], [E1[0], E1[1] + off], [E1[0], E1[1] + off + th], [E0[0], E0[1] + off + th]].map(([u, v]) => [u / 100, -v / 100]); s.add(poly(pts.reverse(), .2, col, 0, 0, z)); };
    band(34, 44, YEL, -.1); band(-118, 15, BLK, -.7); band(-100, 6, RED, -.72);
    const steps = N(NS, () => ({ b: slab(s, BLK, .1, .5), t: slab(s, RED, .14, .5) }));
    s.add(B(1.3, .42, .6, BLK, -4.85, -.62, 0), B(.9, .42, .6, BLK, 4.33, 1.68, 0), ...[[-4.2, -.2], [3.9, 2.1]].map(([x, y]) => rod([x, y, -.7], [x, y + 1.0, -.7], .06, BLK)));
    const walker = col => { const o = G(S(.2, col, 0, 1.02, 0, 2), R(.3, .48, .22, col, 0, .38, 0, .1)); const legs = [-1, 1].map(q => { const l = G(B(.11, .42, .14, col, 0, -.42, 0)); l.position.set(q * .08, .42, 0); o.add(l); return l; }); o.legs = legs; o.scale.setScalar(1.35); s.add(o); return o; };
    const me = walker(BLK), pal = walker(YEL);
    const blocks = { y: N(20, () => ({ o: slab(s, BLK, 0, .2), c: slab(s, YEL, .02, .2) })), f: N(15, () => slab(s, BLK, 0, .2)) };
    const bar = { ye: slab(s, BLK, .05), ym: slab(s, RED, .05), fe: slab(s, BLK, .05), fm: slab(s, YEL, .05) };
    const X = s.X = { up: w(2, 'going') - .1, w0: w(2, 'walk') - .1, w1: w(2, '20') + .2, f0: w(3, 'walks') - .2, f1: w(3, '30') + .2, many: w(4, 'steps') - .2,
      f30: w(6, '30') - .15, f15: w(6, '15') - .3, y20: w(6, 'You#2') - .1, more: w(7, '5') - .2, fewer: w(7, '10') - .2, in5: w(8, '5') - .1, ten: w(8, '10') - .15, two: w(8, '2') - .15,
      on20: w(9, '20') - .15, m40: w(9, '40') - .9, plus: w(9, 'Plus') - .05, ans: w(10, '60') - .15, chk: w(10, 'friend') - .15, c30: w(10, '30') - .15, c15: w(10, '15') - .2, quip: s.u[10].s - .45 };
    s.my = { you: t => cl((t - X.w0) / (X.w1 - X.w0)), pal: t => cl((t - X.f0) / (X.f1 - X.f0)), at: (p, end) => p <= 0 ? [-470 - end, 20] : p >= 1 ? [410 + end, -210] : onEsc(p) };
    s.sfx.push(...N(5, i => ({ n: 'tick', t: lerp(X.w0, X.w1, i / 5), g: .35 })), ...N(8, i => ({ n: 'tick', t: lerp(X.f0, X.f1, i / 8), g: .35 })), { n: 'slide', t: X.f15, g: .35 }, { n: 'slide', t: X.y20, g: .35 }, { n: 'pop', t: X.more, g: .4 }, ...N(5, i => ({ n: 'click', t: X.ten + i * .13, g: .4 })), { n: 'whoosh', t: X.plus, g: .35 }, { n: 'ding', t: X.ans, g: .35 }, { n: 'pop', t: X.c15, g: .4 });
    signOn(s, 'JPMORGAN CHASE', 'Up the escalator #513');
    orbit(s, [[{ t: 0 }, flat(19.2), 0], [{ t: X.quip }, flat(22, [.9, 0, 0], -11, 24), 1.0]], .03);
    const man = guest(s, 'f', { from: 'right', x: 915, y: 505, h: 195, yaw: -.3, keep: 1 }); paint(s, 'f', WHT);
    return t => { man(t);
      // the steps only ever go up
      const run = (t * .55) % 1;
      steps.forEach((o, i) => { const u = E0[0] + (i + run) % NS * du, p = (u - E0[0]) / (E1[0] - E0[0]), v = lerp(E0[1], E1[1], p); const u1 = Math.min(E1[0], u + du - 7); o.b(u, v + 6, u1, v + 46, u1 - u > 8); o.t(u, v - 6, u1, v + 8, u1 - u > 8); });
      const put = (o, T0, T1, p, end, rate) => { const [u, v] = s.my.at(p, end); o.position.set(u / 100, -v / 100 + .04, .55); const moving = t > T0 && t < T1; o.legs.forEach((l, i) => l.rotation.z = moving ? .5 * sin(t * rate + i * PI) : 0); };
      put(me, X.w0, X.w1, s.my.you(t), 52, 9); put(pal, X.f0, X.f1, s.my.pal(t), -22, 16);
      me.visible = pal.visible = true; if (t > X.quip) { me.visible = false; const [u, v] = onEsc(.15 + .6 * cl((t - X.quip) / 4.5)); pal.position.set(u / 100, -v / 100 + .04, .55); pal.legs.forEach(l => l.rotation.z = 0); } // the friend just stands and rides
      // seconds first
      const tm = t < X.m40 + 1e-3 ? 1 : 0;
      blocks.f.forEach((o, i) => { const q = eo((t - X.f15 - i * .035) / .3); o(L0 + i * SEC + 2, FB[0] + (1 - q) * 20, L0 + i * SEC + SEC - 3, FB[1], t > X.f15 + i * .035 && t < Math.min(X.c30, X.quip)); });
      blocks.y.forEach((o, i) => { const on = t > X.y20 + i * .03 && t < Math.min(X.plus, X.quip); const x0 = L0 + i * SEC + 2, x1 = x0 + SEC - 5; o.o(x0, YB[0], x1, YB[1], on && !(t > X.more && i >= 15)); o.c(x0, YB[0], x1, YB[1], on && t > X.more && i >= 15); });
      // then steps: the same length for both
      const a = eio((t - X.plus) / .7); bar.ye(L0, YB[0], L0 + lerp(800, 40 * STP, a) - 3, YB[1], t > X.plus && t < X.quip); bar.ym(L0 + lerp(800, 40 * STP, a) + 3, YB[0], L0 + lerp(800, 40 * STP, a) + 3 + 20 * STP * a, YB[1], t > X.plus && a > .05 && t < X.quip);
      const b = eio((t - X.c30) / .5), c = eio((t - X.c15) / .6); bar.fm(L0, FB[0], L0 + lerp(600, 30 * STP, b) - 3, FB[1], t > X.c30 && t < X.quip); bar.fe(L0 + lerp(600, 30 * STP, b) + 3, FB[0], L0 + lerp(600, 30 * STP, b) + 3 + 30 * STP * c, FB[1], t > X.c15 && t < X.quip);
    };
  },
  draw(k) {
    const { g, t, s } = k, X = s.X, I = I513, o = tools(k); const q = (a, d = .25) => cl((t - a) / d);
    // the way it goes
    if (t > X.up && t < X.many) { const a = o.at(60, 25), b = o.at(230, -23); k.arrow(a[0], a[1], b[0], b[1], 'r', 16, { k: eo((t - X.up) / .5), h: 44 }); o.txt('going up', 205, 45, 50, I.a, q(X.up), I.p); }
    // counting own steps as they walk
    const count = (p, n, a, b, end, col, name) => { if (t < a || t > b) return; const [u, v] = s.my.at(p, end); const uu = Math.max(-400, Math.min(390, u)); o.txt(`${name}: ${Math.round(p * n)}`, uu, v - 200, 56, col, 1, I.p); };
    count(s.my.you(t), 20, X.w0, X.f0, 46, I.k, 'you'); count(s.my.pal(t), 30, X.f0, X.many, -16, I.a, 'friend');
    if (t > X.many && t < X.f30) { const z = eo((t - X.many) / .6); o.line(-420, 105, 390, -125, I.a, 12, z); o.line(-420, 80, -420, 130, I.a, 12, 1); o.line(390, -150, 390, -100, I.a, 12, q(X.many + .5)); o.txt('? steps showing', 60, 105, 64, I.a, q(X.many + .3), I.p); }
    const name = (str, v, c) => o.txt(str, -425, v, 42, c, 1, I.p);
    if (t > X.f30 && t < X.quip) name('friend', 235, I.a); if (t > X.y20 && t < X.quip) name('you', 140, I.k);
    if (t > X.quip) return;
    if (t > X.f30 && t < X.f15) o.txt('30 steps, 2 a second', 40, 235, 50, I.a, q(X.f30), I.p);
    if (t > X.f15 + .5 && t < X.more) o.txt('15 s', L0 + 600 + 70, 235, 52, I.a, q(X.f15 + .5), I.p);
    if (t > X.y20 + .5 && t < X.ten) o.txt('20 s', L0 + 800 - 50, 74, 52, I.k, q(X.y20 + .5), I.p);
    if (t > X.more && t < X.ten) { o.box(L0 + 600, YB[0] - 5, L0 + 800, YB[1] + 5, I.a, 9, null, q(X.more)); if (t < X.fewer) o.txt('5 s more', L0 + 700, 235, 46, I.k, q(X.more), I.p); }
    if (t > X.fewer && t < X.in5) { o.txt('you 20, friend 30: 10 fewer', 60, 295, 46, I.a, q(X.fewer), I.p); }
    if (t > X.ten && t < X.on20) { N(5, i => { const a = X.ten + i * .13; if (t < a) return; const fly = eo((t - a) / .35); o.txt('2', L0 + 620 + i * SEC, lerp(-20, 140, fly), 40, I.k, 1); }); o.box(L0 + 600, YB[0] - 5, L0 + 800, YB[1] + 5, I.a, 9); o.txt('10 steps', L0 + 700, 58, 50, I.a, q(X.ten + .5), I.p); }
    if (t > X.two && t < X.on20) o.txt('2 a second', L0 + 720, 235, 40, I.a, q(X.two), I.p);
    if (t > X.on20 && t < X.plus) { let n = 0; N(20, i => { const a = X.m40 + i * .04; if (t < a) return; n++; o.txt('2', L0 + 20 + i * SEC, 140, 36, i >= 15 ? I.k : I.p, 1); }); if (n) o.txt(`escalator: ${n * 2} steps`, 0, 40, 54, I.a, 1, I.p); }
    if (t > X.plus + .6) { const m = L0 + 40 * STP; o.txt('escalator 40', L0 + 20 * STP, 140, 44, I.p, q(X.plus + .6)); o.txt('you 20', m + 10 * STP, 140, 44, I.p, q(X.plus + .6)); }
    if (t > X.c30 + .4) o.txt('friend 30', L0 + 15 * STP, 235, 44, I.k, q(X.c30 + .4));
    if (t > X.c15 + .5) { o.txt('15 s \u00d7 2 = 30', L0 + 45 * STP, 235, 40, I.p, q(X.c15 + .5)); }
    // sixty, along the whole escalator
    if (t > X.ans) { const z = eo((t - X.ans) / .6); o.line(-420, 82, 390, -148, I.a, 12, z); o.line(-420, 57, -420, 107, I.a, 12, 1); o.line(390, -173, 390, -123, I.a, 12, q(X.ans + .5)); o.txt('60 steps', 180, 30, 76, I.a, q(X.ans + .2), I.p); }
    if (t > X.c15 + 1.0) { const x = L0 + 60 * STP + 4; o.line(x, YB[0] - 10, x, FB[1] + 10, I.a, 10, q(X.c15 + 1.0, .4)); o.txt('same', x + 8, 70, 38, I.a, q(X.c15 + 1.2), I.p, 'right'); }
  },
});

// ------------------------------------------------------------------ 521 · each roll's pay is a square of that side. Six squares against one of side three and a half
const I521 = { k: '#12352a', a: '#e2502a', b: '#f4b93a', p: '#f0f1de' };
const U1 = 42, GAP = 12, FLOOR = 0, LOW_ = 285;
const SQU = N(6, i => { const n = i + 1; const x0 = -471 + N(i, j => (j + 1) * U1 + GAP).reduce((a, b) => a + b, 0); return { n, x0, x1: x0 + n * U1, c: x0 + n * U1 / 2 }; });
const G2 = { u: -190, s: 3.5 * U1 }, G1 = { u: 210, s: Math.sqrt(91 / 6) * U1 };
const PIPS = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
F.QQ521 = teased({
  skin: skinOf(I521), n: 12, ask: 4, feats: ['Quant puzzles', 'Probability', 'Make a market'], mood: 'day', look: LOOK, post: inks(I521), music: 'lofi*.5', cy: [800, 985, 645], y0: 978, rowZ: 46, rowH: 60, ansH: 84,
  facts: [['2@squared', 'game 1:', 'your roll²', 'r'], ['3@squared', 'game 2:', '3.5² = £12.25']],
  cast: { b: ['s5 h:spiky/black t:tee/red l:black f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 1: 'b:flat+rest', 11: 'b:money+hold', 12: 'b:grin+hold' },
  work: [['7@squared#2', '1² = 1, but 6² = {r|36}'], ['8@91', '1+4+9+16+25+36 = 91'], ['8@Divide', '91 ÷ 6 = {r|£15.17}'], ['9@more', '£15.17 − £12.25 = {r|£2.92}']], answer: ['10@1', 'game 1, by £2.92'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .1, 60, WHT, 0, -40, -3), B(10.2, .1, .5, BLK, 0, -FLOOR / 100 - .1, 0));
    const sq = SQU.map(() => ({ k: slab(s, BLK, 0), a: slab(s, RED, .03), fly: slab(s, BLK, .2, .1) }));
    const two = slab(s, YEL, .02), one = slab(s, RED, .02), floor2 = slab(s, BLK, 0, .5);
    // a real dice
    const die = G(R(1.5, 1.5, 1.5, BLK, 0, -.75, 0, .2), R(1.36, 1.36, 1.56, WHT, 0, -.68, 0, .18), R(1.56, 1.36, 1.36, WHT, 0, -.68, 0, .18), R(1.36, 1.56, 1.36, WHT, 0, -.78, 0, .18));
    [[6, 0, 0], [3, 0, PI / 2], [4, 0, -PI / 2], [2, -PI / 2, 0], [5, PI / 2, 0]].forEach(([n, rx, ry]) => { const f = G(...PIPS[n].map(([x, y]) => S(.13, BLK, x * .36, -y * .36, .76, 2))); f.rotation.set(rx, ry, 0); die.add(f); }); s.add(die);
    const X = s.X = { dice: w(2, 'dice') - .2, sq: w(2, 'squared') - .2, six: w(2, '6') - .2, hit36: w(2, '£36') - .15, g2: w(3) - .1, avg: w(3, '3') - .2, sq2: w(3, 'squared') - .2, hit12: w(3, '£1225') - .15, every: w(3, 'Every') - .1,
      which: w(4) - .1, same: w(6, 'same') - .15, dice2: w(6, 'Same#2') - .05, one: w(7, '1') - .2, six7: w(7, '6') - .2, pull: w(7, 'pulled') - .1, push: w(7, 'pushed') - .1,
      each: ['1', '4', '9', '16', '25', '36'].map(x => w(8, x) - .12), sum: w(8, '91') - .15, div: w(8, 'Divide') - .1, avg15: w(8, '£1517') - .15,
      more: w(9, '£3') - .2, curve: w(9, 'curves') - .2, jump: w(9, 'jumping') - .2, opt: w(9, 'options') - .2, ans: w(10, '1') - .2, by: w(10, '£292') - .15, quip: s.u[10].s - .45, take: w(11, '36') - .2 };
    s.sfx.push({ n: 'thud', t: X.sq - .1, g: .4 }, ...N(6, i => ({ n: 'pop', t: X.sq + i * .14, g: .35 })), { n: 'coin', t: X.hit36, g: .4 }, { n: 'slideup', t: X.sq2, g: .35 }, { n: 'coin', t: X.hit12, g: .4 }, ...X.each.map(t => ({ n: 'click', t, g: .45 })), { n: 'whoosh', t: X.div, g: .4 }, { n: 'slideup', t: X.curve, g: .35 }, { n: 'ding', t: X.by, g: .35 }, { n: 'coin', t: X.take, g: .5 });
    signOn(s, 'MILLENNIUM', 'The squared dice #521');
    orbit(s, [[{ t: 0 }, flat(19.2), 0], [{ t: X.quip }, flat(23, [1.2, 0, 0], -9, 22), 1.0]], .03);
    const man = guest(s, 'b', { from: 'right', x: 935, y: 560, h: 190, yaw: -.3, keep: 1 }); paint(s, 'b', WHT);
    // bars of height n squared, for the curve
    s.my = { bar: t => eio((t - X.curve) / .8) * (1 - eio((t - (w(10) - .5)) / .6)) };
    return t => { man(t);
      const m = s.my.bar(t);
      SQU.forEach((c, i) => { const born = eo((t - X.sq - i * .14) / .4); const h = lerp(c.n * U1, c.n * c.n * 7.6, m) * born, hw = lerp(c.n * U1 / 2, 30, m) , u = lerp(lerp(c.c, -400 + i * 160, m), 150, i === 5 ? eio((t - X.quip) / .7) : 0), here = i === 5 || t <= X.quip;
        const hot = (t > X.hit36 && t < X.g2 && i === 5) || (t > X.one && t < X.pull && i === 0) || (t > X.six7 && t < X.push && i === 5) || (t > X.pull && t < X.push && i === 5) || (t > X.push && t < s.u[7].s && i === 0) || (t > X.each[i] && t < (X.each[i + 1] || X.sum)) || (t > X.take && i === 5);
        sq[i].k(u - hw, FLOOR - h, u + hw, FLOOR, here && born > .02 && !hot); sq[i].a(u - hw, FLOOR - h, u + hw, FLOOR, here && born > .02 && hot);
        // a copy of each flies down into the average square
        const f = eio((t - X.div - i * .07) / .7); const cu = lerp(c.c, G1.u, f), cv = lerp(FLOOR - c.n * U1 / 2, LOW_ - G1.s / 2, f), hf = lerp(c.n * U1, G1.s, f) / 2; sq[i].fly(cu - hf, cv - hf, cu + hf, cv + hf, t > X.div + i * .07 && f < .999); });
      const q2 = eo((t - X.sq2) / .5); two(G2.u - G2.s / 2 * q2, LOW_ - G2.s * q2, G2.u + G2.s / 2 * q2, LOW_, t > X.sq2);
      one(G1.u - G1.s / 2, LOW_ - G1.s, G1.u + G1.s / 2, LOW_, t > X.div + .95);
      floor2(-471, LOW_, 471, LOW_ + 10, true);
      // the dice: up top at first, rolls, then leaves for the squares; comes back with the quip
      if (t < X.sq) { const land = eo((t - X.dice) / .9); die.visible = true; die.position.set(0, lerp(1.6, 1.3, land), 1); const spin = 1 - land; die.rotation.set(.35 + spin * 5, -.5 + spin * 7, spin * 3); die.scale.setScalar(1 - eio((t - X.sq + .35) / .35) * .99); }
      else if (t > X.quip) { die.visible = true; const f = eo((t - X.quip) / .7); die.position.set(lerp(-7, -2.0, f), 1.25, 1); die.rotation.set(.4 + (1 - f) * 6, -.6 + (1 - f) * 5, 0); die.scale.setScalar(.95); }
      else die.visible = false;
    };
  },
  draw(k) {
    const { g, t, s } = k, X = s.X, I = I521, o = tools(k); const q = (a, d = .25) => cl((t - a) / d);
    const face = (u, v, n, sz, hot) => { const h = sz / 2; o.fill(u - h, v - h, u + h, v + h, hot ? I.a : I.p); o.box(u - h, v - h, u + h, v + h, I.k, 6); PIPS[n].forEach(([x, y]) => o.fill(u + x * sz * .26 - sz * .085, v + y * sz * .26 - sz * .085, u + x * sz * .26 + sz * .085, v + y * sz * .26 + sz * .085, hot ? I.p : I.k)); };
    const m = s.my.bar(t);
    SQU.forEach((c, i) => { const a = X.sq + i * .14 + .2; if (t < a || (t > X.quip && i < 5)) return; const slide = i === 5 ? eio((t - X.quip) / .7) : 0; const u = lerp(lerp(c.c, -400 + i * 160, m), 150, slide), dx = u - c.c, h = lerp(c.n * U1, c.n * c.n * 7.6, m);
      // the grid inside: n by n pounds
      if (m < .02) for (let j = 1; j < c.n; j++) { o.line(c.x0 + dx + j * U1, FLOOR - c.n * U1, c.x0 + dx + j * U1, FLOOR, I.p, 3); o.line(c.x0 + dx, FLOOR - j * U1, c.x1 + dx, FLOOR - j * U1, I.p, 3); }
      const spot = i === 5 && t > X.hit36; o.txt(`£${c.n * c.n}`, u, FLOOR - h - 30, spot && t < X.g2 ? 62 : 44, spot && t < X.g2 ? I.a : I.k, q(a), I.p);
      face(u, FLOOR + 46, c.n, 52, (t > X.six && t < X.g2 && i === 5) || (t > X.dice2 && t < X.one - .2)); });
    if (t > X.sq && t < X.g2) o.txt('game 1: roll, then square it', 0, 190, 50, I.a, q(X.sq), I.p);
    // game 2
    if (t > X.g2 && t < X.sq2) o.txt('game 2', G2.u, 200, 60, I.a, q(X.g2), I.p);
    if (t > X.avg && t < X.sq2 + .3) o.txt('average roll: 3.5', 160, 200, 48, I.k, q(X.avg), I.p);
    if (t > X.sq2 + .2) { o.txt('game 2', G2.u - 195, LOW_ - 70, 46, I.k, q(X.sq2 + .2), I.p); o.txt('3.5 \u00d7 3.5', G2.u, LOW_ - G2.s + 38, 30, I.k, q(X.sq2 + .3)); }
    if (t > X.hit12) o.txt('£12.25', G2.u, LOW_ - 56, 46, I.k, q(X.hit12));
    if (t > X.every && t < X.which) o.txt('every time', 160, 200, 62, I.a, q(X.every), I.p);
    if (t > X.which && t < X.same) { o.box(-481, -292, 481, 82, I.a, 8, [22, 16]); o.txt('or', 40, 205, 60, I.a, q(X.which), I.p); o.txt('game 1?', 200, 205, 60, I.a, q(X.which), I.p); }
    if (t > X.same && t < X.one - .2) { o.txt('=', 40, 200, 150, I.a, q(X.same), I.p); o.txt('game 1?', 240, 205, 56, I.k, q(X.same), I.p); }
    // pulled up, pushed down: the fair square of 12.25 laid over the small one and the big one
    const fair = c => o.box(c.x0, FLOOR - G2.s, c.x0 + G2.s, FLOOR, I.b, 10, [20, 12]);
    if (t > X.six7 && t < s.u[7].s) { fair(SQU[5]); }
    if (t > X.one && t < s.u[7].s) { fair(SQU[0]); }
    if (t > X.pull && t < s.u[7].s) { const c = SQU[5], a = o.at(c.c, FLOOR - G2.s), b = o.at(c.c, FLOOR - 6 * U1 + 12); k.arrow(a[0], a[1], b[0], b[1], 'r', 1, { h: 1 }); k.arrow(a[0], a[1], b[0], b[1], 'w', 16, { k: eo((t - X.pull) / .4), h: 40 }); o.txt('up £23.75', 300, 108, 50, I.a, q(X.pull), I.p); }
    if (t > X.push && t < s.u[7].s) { const c = SQU[0], a = o.at(c.c, FLOOR - G2.s - 40), b = o.at(c.c, FLOOR - U1 - 58); k.arrow(a[0], a[1], b[0], b[1], 'r', 16, { k: eo((t - X.push) / .4), h: 36 }); o.txt('down £11.25', -300, 108, 50, I.k, q(X.push), I.p); }
    // adding them up
    const said = X.each.filter(a => t > a).length;
    if (said && t < X.div + .9) { const str = t > X.sum ? '= 91' : [1, 4, 9, 16, 25, 36].slice(0, said).join(' + '); o.txt(str, t > X.sum ? 210 : 100, 200, t > X.sum ? 84 : 46, I.a, 1, I.p); }
    if (t > X.div + .95) { o.txt('game 1', G1.u + 195, LOW_ - 70, 46, I.a, q(X.div + .95), I.p); o.txt('91 \u00f7 6', G1.u, LOW_ - G1.s + 40, 34, I.p, q(X.div + .95)); if (t > X.avg15) o.txt('£15.17', G1.u, LOW_ - 56, 48, I.p, q(X.avg15)); }
    if (t > X.more && t < X.curve) o.txt('nearly £3 more', 0, 105, 46, I.a, q(X.more), I.p);
    // the curve
    if (m > .6 && t > X.curve) { const pts = SQU.map((c, i) => o.at(-400 + i * 160, FLOOR - c.n * c.n * 7.6)); k.path(N(6, i => V(-400 + i * 160, FLOOR - (i + 1) ** 2 * 7.6, .3)), 'r', 14, { k: q(X.curve + .6, .8) }); o.txt('curves up', -280, -200, 56, I.a, q(X.curve + .5), I.p); }
    if (t > X.jump && t < X.ans - .4) { const i = Math.floor((t - X.jump) * 3.5) % 2 ? 5 : 0; const u = lerp(SQU[i].c, -400 + i * 160, m); o.box(u - 38, FLOOR + 14, u + 38, FLOOR + 80, I.a, 12); }
    if (t > X.opt && t < X.ans - .3) o.txt('options: bigger swings, worth more', 0, 108, 44, I.k, q(X.opt), I.p);
    if (t > X.ans) { o.box(G1.u - G1.s / 2 - 12, LOW_ - G1.s - 12, G1.u + G1.s / 2 + 12, LOW_ + 4, I.b, 12, null, q(X.ans)); }
    if (t > X.by) o.txt('+£2.92', 10, LOW_ - 85, 58, I.a, q(X.by), I.p);
  },
});
export default F;
// VARY only moves labels here, not the scene, so the mirrored version is drawn together with the others (kit/vary.py own_mirror)
