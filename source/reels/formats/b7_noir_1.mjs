// Noir, batch 4: QQ502 higher of two dice, QQ508 the blue taxi, QQ519 Paris 1654. Gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, poly, rod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, view, intro, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.02, .02, .02], bgb: [.03, .03, .03], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const GO = '#e9ae2a', INK = '#08080a';
const FOC = 960 / Math.tan(17 * PI / 180);
// a camera straight in front: the point (x, y) in the middle of the free space, ppu pixels to one unit
const front = (x, y, ppu) => [[x, y + .02 * FOC / ppu, FOC / ppu], [x, y, 0], 34];
const sgn = (s, firm, title, y, ppu) => intro(s, plate(firm, title, 900 / ppu * .96, 900 / ppu * .6, { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#141414', res: 200, fz: .085, lw: .76, ly: .4 }), 0, y, 3, { up: 16, t0: 1.45, fill: 900 });
const between = (t, a, b) => t >= a && t < b;
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
// a die facing us, 1 unit across, its middle at the origin. look: w white, g gold, d dim
const PIPS = [[[0, 0]], [[-1, 1], [1, -1]], [[-1, 1], [0, 0], [1, -1]], [[-1, 1], [1, 1], [-1, -1], [1, -1]], [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]], [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]]];
const die = sz => {
  const body = { w: R(1, 1, .5, '#ececec!', 0, -.5, 0, .16), g: R(1, 1, .5, GO + '!', 0, -.5, 0, .16), d: R(1, 1, .5, '#474747!', 0, -.5, 0, .16) };
  const faces = PIPS.map(P => { const a = G(...P.map(([x, y]) => S(.1, '#0c0c0c!', x * .26, y * .26, .27, 1))), b = G(...P.map(([x, y]) => S(.1, '#c0c0c0!', x * .26, y * .26, .27, 1))); return { a, b }; });
  const g = G(body.w, body.g, body.d, ...faces.map(f => [f.a, f.b])); g.scale.setScalar(sz);
  return { g, set(n, look = 'w') { for (const k in body) body[k].visible = k === look; faces.forEach((f, i) => { f.a.visible = i === n - 1 && look !== 'd'; f.b.visible = i === n - 1 && look === 'd'; }); } };
};
// ------------------------------------------------------------------ 502 · higher of two dice. The house's pay table on a gaming-room wall: all 36 throws, filled one L at a time, the sums written beside each
const CX = c => -3.55 + c * .96, RY = r => 2.3 - r * .96, LX = 3.2;
F.QQ502 = teased({
  skin: SK.noir, n: 12, ask: 3, feats: ['Probability', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'quirky*.5', cy: [800, 850, 645], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@2', '', '2 dice'], ['2@higher', '', 'paid the higher', 'g'], ['2@same', '', 'same: that number']],
  cast: { d: ['s3 w:1.25 h:slick/black mo:black t:suit/grey/white/black l:char f:black hat:bowler/black nomark', 0, -30, 0, { to: 'cam', arm: 'rest' }] }, acts: { 11: 'd:smug+show' },
  work: [['8@66', '66', '8@45', ' + 45', '8@28', ' + 28', '8@15', ' + 15', '8@6#3', ' + 6', '8@1#3', ' + 1', '9@161', ' = {g|161}'], ['9@Divide', '161 ÷ 36 = {g|£4.47}']], answer: ['10@answer', 'pay up to £4.47'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a gaming room: striped wallpaper, a brass rail and two wall lamps
    s.add(G(B(40, 40, .2, '#1b1b1b', 0, -20, -1.6), ...N(21, i => B(.34, 40, .05, '#232323', -12 + i * 1.2, -20, -1.47))));
    s.add(rod([-6, -3.45, -.8], [6, -3.45, -.8], .09, '#8a8a8a', 10), B(14, 6, .4, '#141414', 0, -9.6, -1));
    for (const q of [-1, 1]) s.add(G(C(.28, .46, .5, '#e8e8e8!', 0, 0, 0, 16), C(.04, .04, .6, '#555555', 0, -.6, 0, 8), S(.1, '#999999', 0, -.62, 0, 1)).at(q * 4.55, 4.7, -.9));
    const tiles = N(36, i => { const r = Math.floor(i / 6), c = i % 6; const v = { a: R(.9, .9, .2, '#3b3b3b', 0, -.45, 0, .08), g: R(.9, .9, .2, GO + '!', 0, -.45, 0, .08), d: R(.9, .9, .2, '#222222', 0, -.45, 0, .08) }; const g = G(v.a, v.g, v.d).at(CX(c), RY(r), -.2); s.add(g); return { g, v, k: Math.max(r, c) + 1 }; });
    const heads = N(12, i => { const d = die(1); s.add(d.g); return d; });
    const big = [heads[0], heads[6]];
    const third = die(1); s.add(third.g);
    const T_ = s.my = {
      roll: w(2, 'roll', -.2), hi: w(2, 'higher'), same: w(2, 'same'), avg: w(5, 'averages'), half: w(5, '3'), better: w(5, 'better'), more: w(5, 'more'), grid: w(6, '36', -.45), count: w(6, 'count'),
      lit: [w(7, '1'), w(7, '2'), w(7, '5'), w(7, '7'), w(7, '9'), w(7, '11', -.35)], ways: [w(7, "That's"), w(7, '3'), w(7, '5'), w(7, '7'), w(7, '9'), w(7, '11')],
      mul: w(8, 'multiply'), prod: [w(8, '1#3'), w(8, '6#3'), w(8, '15'), w(8, '28'), w(8, '45'), w(8, '66')], hot: [w(8, '1#3', -.15), w(8, '6#3', -.15), w(8, '15', -.15), w(8, '28', -.15), w(8, '5'), w(8, '6')],
      sum: w(9, '161'), div: w(9, 'Divide'), got: w(9, 'get'), pay: w(10, 'Pay'),
    };
    // which L is being talked about (0 = none, 9 = all of them)
    T_.cur = t => { if (between(t, T_.lit[0], s.u[7].s)) { let k = 1; T_.lit.forEach((a, i) => { if (t >= a) k = i + 1; }); return k; } if (between(t, T_.hot[5], s.u[8].s)) { let k = 6; for (let i = 5; i >= 0; i--) if (t >= T_.hot[i]) k = i + 1; return k; } return t >= s.u[8].s ? 9 : 0; };
    s.sfx.push({ n: 'click', t: T_.roll + .5, g: .6 }, { n: 'coin', t: T_.hi, g: .5 }, { n: 'click', t: T_.same, g: .5 }, { n: 'slide', t: T_.grid, g: .5 }, ...N(6, i => ({ n: 'click', t: T_.lit[i], g: .4 })), { n: 'coin', t: T_.sum, g: .5 }, { n: 'coin', t: T_.got, g: .5 });
    const k0 = sgn(s, 'JANE STREET', 'Higher of two dice #502', .5, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, .3, 104), 1.3], [{ t: T_.grid }, ...front(0, .42, 100), 1.0]], .15);
    const g_ = guest(s, 'd', { y: 560, h: 225 });
    return t => {
      const q = g_(t), cur = T_.cur(t), gk = eio((t - T_.grid) / .8);
      // the two dice on the wall: they roll, then become the first die of each edge of the table
      big.forEach((d, i) => {
        const u = cl((t - T_.roll - i * .08) / .7), v = cl((t - T_.same + .5) / .5);
        let face = [2, 5][i]; if (t < T_.roll + .7) face = 1 + (Math.floor(t * 11) + i * 3) % 6; if (t >= T_.same - .5) face = t < T_.same ? 1 + (Math.floor(t * 11) + i * 3) % 6 : 4; if (t >= s.u[2].s) face = [3, 5][i];
        let look = 'w'; if (between(t, T_.hi, T_.same - .5) && i === 1) look = 'g'; if (between(t, T_.same, s.u[2].s)) look = 'g'; if (t >= T_.better && i === 1 && t < T_.grid) look = 'g';
        const home = i === 0 ? [CX(0), 3.3] : [-4.5, RY(0)]; const x0 = (i ? 1 : -1) * 1.6;
        d.g.position.set(lerp(x0, home[0], gk), lerp(1.1 + 1.6 * sin(PI * u) * (1 - gk), home[1], gk), .1); d.g.rotation.z = (i ? -1 : 1) * TAU * (eo(u) + (t >= T_.same - .5 ? eo(v) : 0)); d.g.scale.setScalar(lerp(2.0, .66, gk));
        if (gk >= 1) { face = 1; look = cur > 0 && cur < 9 ? 'd' : 'w'; if (cur === 1) look = 'g'; }
        if (q > 0) look = 'd'; d.set(face, look);
      });
      heads.forEach((d, i) => {
        if (i === 0 || i === 6) return; const col = i < 6, n = i % 6, a = T_.grid + .5 + n * .07; const e = cl((t - a) / .3); d.g.visible = e > 0; d.g.position.set(col ? CX(n) : -4.5, col ? 3.3 : RY(n), .1); d.g.scale.setScalar(Math.max(.01, back(e)) * .66);
        d.set(n + 1, q > 0 || (cur > 0 && cur < 9 && n + 1 !== cur) ? 'd' : cur === n + 1 ? 'g' : 'w');
      });
      tiles.forEach((c, i) => {
        const a = T_.grid + .35 + (Math.floor(i / 6) + i % 6) * .07, e = cl((t - a) / .3); c.g.visible = e > 0; c.g.scale.setScalar(Math.max(.01, back(e)));
        const v = q > 0 ? 'd' : cur === c.k || (cur === 9 && t >= T_.pay) ? 'g' : cur === 0 || cur === 9 || c.k < cur ? 'a' : 'd'; for (const n in c.v) c.v[n].visible = n === v;
      });
      // the joke: a third die turns up beside him
      const e = cl((t - s.u[10].s - .15) / .35); third.g.visible = e > 0 && q > 0; if (third.g.visible) { place(s, t, third.g, { x: 815, y: 640 - 30 * sin(t * 3), h: 130 * Math.max(.05, back(e)), unit: 1, up: 0, near: .5, roll: .2 * sin(t * 2), yaw: .15 }); third.set(6, 'g'); }
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    const say = (str, x, y, c = 'w', q = 1, z = 46, o = {}) => k.tag(str, P([x, y, .15]), c, { k: q, z, ...o });
    if (!past(6)) {
      if (between(t, M.hi, M.same - .5)) say('paid £5', 1.6, -.4, 'g', on('2@higher', .3), 60);
      if (between(t, M.same, s.u[2].s)) say('4 and 4: paid £4', 0, -.4, 'g', cl((t - M.same) / .3), 56);
      if (between(t, s.u[2].s, s.u[4].s)) say('most to pay: £?', 0, -.6, 'g', cl((t - s.u[2].s) / .3), 56);
    }
    if (t >= M.avg && t < M.grid) {
      const X = v => -3.75 + (v - 1) * 1.5, y = -1.35, a = cl((t - M.avg) / .3);
      k.line([X(1), y, 0], [X(6), y, 0], 'w', 8, { k: a }); for (let v = 1; v <= 6; v++) { k.line([X(v), y - .16, 0], [X(v), y + .16, 0], 'w', 8, { k: a }); say(`${v}`, X(v), y - .5, 'w', a, 40); }
      if (t >= M.half) { say('one die: 3.5', X(3.5), y + .55, 'w', cl((t - M.half) / .3), 44); const p = P([X(3.5), y, .1]); k.disc('', p[0], p[1], 17, 'w', { k: cl((t - M.half) / .3) }); }
      if (t >= M.better) { const p = P([X(3.5), y, .1]), r = P([X(5), y, .1]); k.arrow(p[0], p[1], r[0], r[1], 'g', 14, { k: cl((t - M.better) / .6) }); if (t >= M.more) say('better one: more', X(5), y - 1.15, 'g', cl((t - M.more) / .3), 46); }
    }
    if (!past(6)) return;
    const cur = M.cur(t);
    // the number in every square that has been counted
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const n = Math.max(r, c) + 1, a = M.lit[n - 1]; if (t < a) continue; const hot = cur === n || (cur === 9 && t >= M.pay); k.tag(`${n}`, P([CX(c), RY(r), .05]), hot ? INK : cur && cur < 9 && n > cur ? 's' : 'w', { k: cl((t - a - (r + c) * .02) / .25), z: 60, plain: true }); }
    if (past('6@36') && !past(7)) say('36 ways', LX, RY(2), 'g', on('6@36', .3), 58);
    if (past(7) && !past(9)) say(past('8@multiply') ? 'top × ways' : 'ways', LX, 3.3, 'w', on(7, .3), 44);
    for (let n = 1; n <= 6; n++) {
      const a = M.ways[n - 1]; if (t < a) continue; const ways = 2 * n - 1, done = t >= M.prod[n - 1]; const mul = t >= M.hot[n - 1];
      const str = done ? `${n} × ${ways} = ${n * ways}` : mul ? `${n} × ${ways}` : `${ways} way${n > 1 ? 's' : ''}`;
      say(str, LX, RY(n - 1), cur === n ? 'g' : 'w', cl((t - a) / .25), 44);
    }
    if (t >= M.sum && t < M.got) say('total 161', LX, 3.3, 'g', cl((t - M.sum) / .3), 52);
    if (t >= M.got) say('£4.47 each', LX, 3.3, 'g', cl((t - M.got) / .3), 52);
  },
});
// ------------------------------------------------------------------ 508 · the blue taxi. A night street with the crash, and above it the depot yard seen from the air: all 100 taxis. White body = blue, grey body = green, gold roof lamp = she'd call it blue
const TX = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) TX.push({ blue: true, c, r, x: (c - 2) * .92, y: 2.7 - r * .52, lit: c < 4 });
for (let i = 0; i < 85; i++) { const r = Math.floor(i / 10), c = i % 10; TX.push({ blue: false, c, r, x: (c - 4.5) * .92, y: .72 - r * .48, lit: c % 5 === 4 }); }
const taxiTop = blue => { const body = blue ? '#f2f2f2!' : '#6c6c6c!', roof = blue ? '#cfcfcf!' : '#8a8a8a!'; const on = G(R(.76, .36, .14, body, 0, -.18, 0, .12), R(.36, .3, .1, roof, -.05, -.15, .1, .06), B(.07, .26, .03, '#141414!', .18, -.13, .16), B(.05, .24, .03, '#141414!', -.27, -.12, .16), ...[-1, 1].map(q => S(.035, '#ffffff!', .37, q * .11, .08, 1)));
  const dim = G(R(.76, .36, .14, blue ? '#5e5e5e!' : '#2e2e2e!', 0, -.18, 0, .12), B(.07, .26, .03, '#101010!', .18, -.13, .16)); const lamp = R(.2, .22, .08, GO + '!', -.05, -.11, .2, .05); return { g: G(on, dim, lamp), on, dim, lamp }; };
// a car from the side, wheels on the ground at y = 0
const carSide = (body, sign) => G(R(3.1, .72, 1.1, body, 0, .3, 0, .22), R(1.7, .66, 1.0, body, -.15, .92, 0, .24), R(.66, .38, .06, '#151515!', -.55, 1.06, .5, .08), R(.66, .38, .06, '#151515!', .25, 1.06, .5, .08), ...[-1, 1].map(q => G(C(.37, .37, .2, '#050505!', 0, 0, 0, 22).rx(PI / 2), C(.15, .15, .04, '#bbbbbb', 0, 0, 0, 16).rx(PI / 2).at(0, 0, .22)).at(q * 1.02, .37, .48)), S(.11, '#ffffff!', 1.52, .72, .45, 1), sign && R(.62, .26, .3, '#e8e8e8!', -.15, 1.58, 0, .08));
const SY = -30;
F.QQ508 = teased({
  skin: SK.noir, n: 14, ask: 5, feats: ['Probability', 'Interview questions', 'Quant puzzles'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.6', cy: [820, 880, 645], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@85', '', '85 green'], ['2@15', '', '15 blue'], ['4@80', '', 'right 80 in 100', 'g']],
  cast: { w: ['s2 h:curly/brown lash t:dress/grey l:char f:black nomark', 3.5, -1, -20, { to: 'cam', arm: 'rest' }] }, acts: { 3: 'w:shock@hits, w:point@witness', 13: 'w:smug+hips' },
  work: [['8@12', 'blue, called blue: {g|12}'], ['9@17', 'green, called blue: {g|17}'], ['10@29', 'she says blue: 12 + 17 = {g|29}'], ['11@12', '12 ÷ 29 ≈ {g|41%}']], answer: ['12@41', '41%'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the depot yard from the air
    s.add(B(30, 16, .2, '#161616', 0, -7.6, -.6), ...N(9, i => B(8.6 + .6, .025, .04, '#2b2b2b!', 0, .48 - i * .48, -.38)), B(10, .04, .05, '#666666!', 0, 1.18, -.36));
    const taxis = TX.map(c => { const m = taxiTop(c.blue); s.add(m.g); return m; });
    // the street, a long way below
    s.add(G(B(40, 14, .2, '#242424', 0, SY + .9, -2.6), ...N(9, i => B(2.2, 2.0, .1, '#111111!', -12 + i * 3, SY + 3.4 + (i % 2) * .3, -2.45)), ...N(6, i => B(.8, 1.0, .05, '#8a8a8a!', -10.5 + i * 4.2, SY + 3.8, -2.35)), B(40, .5, 2.0, '#5a5a5a', 0, SY + .4, -1.4), B(40, 8, 2, '#181818', 0, SY - 7.6, .2), ...N(12, i => B(1.0, .09, .5, '#bbbbbb!', -11 + i * 2.1, SY + .41, 1.3))));
    s.add(C(.09, .09, 5.4, '#5c5c5c', -4.4, SY + .9, -1.2, 10), B(1.2, .14, .3, '#5c5c5c', -3.9, SY + 6.25, -1.2), C(.2, .42, .34, '#ffffff!', -3.4, SY + 5.95, -1.2, 18));
    const parked = carSide('#8b8b8b'), cab = carSide('#4c4c4c', true); s.add(parked, cab);
    const flash = G(...N(8, i => B(.1, .7, .05, '#ffffff!', 0, .28, 0).rz(0)).map((m, i) => G(m).rz(i * TAU / 8))); s.add(flash);
    const T_ = s.my = {
      g85: w(2, '85'), b15: w(2, '15'), night: w(3, 'night'), hit: w(3, 'hits'), off: w(3, 'drives'), wit: w(3, 'witness'), said: w(3, 'blue'), tests: w(4, 'Tests'), r80: w(4, '80'), w20: w(4, '20'),
      down: s.u[2].s - .5, up: w(7, 'think', -.2), most: w(7, '80'), b: w(8, '15'), l12: w(8, '12'), g: w(9, '85'), rate: w(9, '20'), l17: w(9, '17', -.3), n29: w(10, '29', -.4), only: w(10, 'only'), div: w(11, '12'), grn: w(12, 'green'),
    };
    s.sfx.push({ n: 'engine', t: T_.hit - 1.1, g: .35 }, { n: 'thud', t: T_.hit, g: .9 }, { n: 'whoosh', t: T_.down, g: .4 }, { n: 'whoosh', t: T_.up, g: .4 }, { n: 'coin', t: T_.l12, g: .5 }, { n: 'coin', t: T_.l17, g: .5 }, { n: 'slide', t: T_.n29, g: .6 });
    const k0 = sgn(s, 'D. E. SHAW', 'The blue taxi #508', -.25, 98);
    view(s, [k0, [{ t: 1.4 }, ...front(0, -.25, 100), 1.3], [{ t: T_.down }, ...front(0, SY + 2.6, 100), 1.0], [{ t: T_.up }, ...front(0, -.25, 98), 1.0]], .12);
    const g_ = guest(s, 'w', { y: 560, h: 225 });
    return t => {
      const P_ = s.P.w.root; P_.position.set(3.5, SY + .9, -1); P_.rotation.set(0, -.35, 0); P_.scale.setScalar(1.75); const q = g_(t); if (t < s.gst) P_.visible = true;
      parked.position.set(.5 + .35 * (t >= T_.hit ? eo((t - T_.hit) / .25) : 0), SY + .4, .3); parked.rotation.z = between(t, T_.hit, T_.hit + .6) ? .06 * sin((t - T_.hit) * 30) * (1 - (t - T_.hit) / .6) : 0;
      const come = ei((t - T_.hit + 1.1) / 1.1), go = eio((t - T_.off) / 1.5); cab.position.set(lerp(lerp(-10, -2.55, come), -11, go), SY + .4, .5);
      const f = (t - T_.hit) / .35; flash.visible = f > 0 && f < 1; flash.position.set(-.8, SY + 1.3, 1.4); flash.scale.setScalar(.5 + f);
      const g = eio((t - T_.n29) / .9); let bi = 0, gi = 0;
      TX.forEach((c, i) => {
        const m = taxis[i]; let dim = false, lamp = false;
        const idx = c.lit ? (c.blue ? bi++ : gi++) : -1;
        if (between(t, T_.g85, T_.b15)) dim = c.blue; if (between(t, T_.b15, s.u[2].s)) dim = !c.blue;
        if (between(t, T_.b, s.u[8].s)) dim = !c.blue;
        if (between(t, T_.g, T_.n29)) dim = c.blue;
        if (c.lit && c.blue && t >= T_.l12 + idx * .05) lamp = true;
        if (c.lit && !c.blue && t >= T_.l17 + idx * .04) lamp = true;
        if (between(t, T_.l12 + .6, s.u[8].s) && c.blue && !c.lit) dim = true;
        if (between(t, T_.l17 + .7, T_.n29) && !c.blue && !c.lit) dim = true;
        if (t >= T_.n29 - .2 && !c.lit) dim = true;
        if (between(t, T_.only, T_.div)) dim = !c.blue || !c.lit;
        if (t >= T_.grn) dim = c.blue || !c.lit;
        if (q > 0) { dim = true; lamp = false; }
        let x = c.x, y = c.y, z = 0, sc = 1;
        if (c.lit) { const tx = (idx % 6 - 2.5) * 1.42, ty = (c.blue ? 1.75 : -.75) - Math.floor(idx / 6) * .8; x = lerp(c.x, tx, g); y = lerp(c.y, ty, g); z = .8 * sin(PI * g); sc = lerp(1, 1.5, g); }
        m.g.visible = c.lit || g < .5; m.g.position.set(x, y, z); m.g.scale.setScalar(sc); m.on.visible = !dim; m.dim.visible = dim; m.lamp.visible = lamp;
      });
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    const say = (str, x, y, c = 'w', q = 1, z = 46) => k.tag(str, P([x, y, .3]), c, { k: q, z });
    // the yard, first time round and again for the counting
    if (t < M.down) {
      if (t >= M.g85 && t < M.b15) say('85 green', -3.5, 2.18, 'w', cl((t - M.g85) / .3), 48);
      if (t >= M.b15) { say('15 blue', 3.5, 2.18, 'w', cl((t - M.b15) / .3), 48); say('85 green', -3.5, 2.18, 's', 1, 48); }
    }
    // the street
    if (between(t, M.down, M.up)) {
      if (t >= M.said) k.tag('"it was blue"', P([2.6, SY + 4.75, 0]), 'w', { k: cl((t - M.said) / .3), z: 52 });
      if (t >= M.tests && !past(5)) {
        const q = cl((t - M.tests) / .3);
        for (let i = 0; i < 10; i++) { const p = P([-3.15 + i * .7, SY + 7.15, 0]), ok = i < 8, a = ok ? M.r80 + i * .05 : M.w20 + (i - 8) * .1; k.disc('', p[0], p[1], 27, '#2a2a2c', { k: q }); if (t >= a) { if (ok) k.tick(p[0], p[1], 15, 'g', cl((t - a) / .25), 8); else k.cross(p[0], p[1], 13, 'w', cl((t - a) / .25), 8); } }
        if (t >= M.r80) say('right: 80 in 100', -1.2, SY + 7.85, 'g', cl((t - M.r80) / .3), 46);
        if (t >= M.w20) say('wrong: 20', 2.75, SY + 7.85, 'w', cl((t - M.w20) / .3), 46);
      }
      if (past(5) && t < M.most) k.tag('really blue?', P([-2.2, SY + 3.1, 1]), 'g', { k: on(5, .3), z: 56 });
      if (t >= M.most) k.tag('"80%"?', P([-2.2, SY + 3.1, 1]), 'w', { k: cl((t - M.most) / .3), z: 60 });
      return;
    }
    if (t < M.up) return;
    if (t < M.n29) {
      if (t < s.u[7].s) say('all 100 taxis', -3.45, 2.18, 'w', cl((t - M.up - .5) / .3), 44);
      else {
        const g = t >= M.g;
        say('15 blue', -3.5, 2.18, g ? 's' : 'w', 1, 46);
        if (t >= M.l12) say('says blue: 12', 3.65, 2.18, 'g', cl((t - M.l12) / .3), 40);
        if (g) say(t >= M.l17 + .5 ? '85 green · says blue: 17' : t >= M.rate ? '85 green · 20 in 100 wrong' : '85 green', 0, 1.14, t >= M.l17 ? 'g' : 'w', cl((t - M.g) / .3), 40);
      }
      return;
    }
    const q = cl((t - M.n29 - .5) / .3);
    say('she says blue: 29', 0, 2.95, 'g', q, 54);
    say('12 really blue', 0, 2.33, t >= M.grn ? 's' : 'w', t >= M.only ? cl((t - M.only) / .3) : q, 44);
    say('17 really green', 0, -.12, between(t, M.only, M.div) ? 's' : 'w', q, 44);
    if (t >= M.div) say(t >= M.grn ? 'green is likelier' : '12 of 29 ≈ 41%', 0, -3.0, 'g', cl((t - (t >= M.grn ? M.grn : M.div)) / .3), 54);
  },
});
// ------------------------------------------------------------------ 519 · Paris, 1654. A candlelit salon: the throws laid out on the wall, then two tall measures of "no win yet" that lose a slice with every throw
const BY = -26, BH = 4.6, BX1 = -1.55, BX2 = 1.55;
const DX = -3.7, DY = i => 1.65 - i * 1.15, GX = c => -1.3 + c * 1.45, GY = r => 2.0 - r * .8;
F.QQ519 = teased({
  skin: SK.noir, n: 13, ask: 5, feats: ['Probability', 'Quant puzzles', 'Brainteasers'], mood: 'stage', look: LOOK, post: noir, music: 'waltz*.55', cy: [820, 880, 645], y0: 992, rowZ: 45, rowH: 63,
  facts: [['3@4', '', 'bet 1: one 6 in 4'], ['4@24', '', 'bet 2: double 6 in 24']],
  cast: { g: ['s1 h:long/brown mo:brown beard:brown t:vest/char/white l:char f:black hat:top/black nomark', 0, -60, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'g:sad+shrug' },
  work: [['9@48', 'bet 1: (5/6)⁴ ≈ 48% no win'], ['9@52', 'bet 1 wins {g|52%}'], ['10@51', 'bet 2: (35/36)²⁴ ≈ 51% no win'], ['10@49', 'bet 2 wins {g|49%}']], answer: ['11@answer', 'bet 1'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the salon: panelled walls, a tall window with the moon, candles
    s.add(G(B(40, 60, .2, '#1c1c1c', 0, -40, -1.8), ...N(9, i => [R(2.2, 11, .1, '#252525', -11 + i * 2.75, -4.5, -1.66, .1), R(2.2, 11, .1, '#252525', -11 + i * 2.75, -28.5, -1.66, .1)])));
    const candle = (x, y) => { const f = S(.13, '#ffffff!', 0, .95, 0, 1).sc(.8, 1.7, .8); s.add(G(C(.09, .09, .75, '#d8d8d8', 0, 0, 0, 10), C(.28, .34, .1, '#777777', 0, -.1, 0, 16), f).at(x, y, -.6)); return f; };
    const flames = [candle(-4.9, 3.3), candle(4.9, 3.3), candle(-4.75, BY - .3), candle(4.75, BY - .3)];
    const one = N(4, i => { const d = die(.85); s.add(d.g); return d; });
    const two = N(24, i => [0, 1].map(j => { const d = die(.56); s.add(d.g); return d; }));
    const frames = N(6, r => { const f = G(B(5.75, .05, .04, GO + '!', 0, .36, 0), B(5.75, .05, .04, GO + '!', 0, -.41, 0), ...[-1, 1].map(q => B(.05, .77, .04, GO + '!', q * 2.87, -.385, 0))).at((GX(0) + GX(3)) / 2, GY(r), .05); s.add(f); return f; });
    // the two measures on a long table
    s.add(B(10.4, .3, 2, '#4a4a4a', 0, BY - .3, -.3), B(9.6, 6, .3, '#151515', 0, BY - 6.3, -.2));
    const bars = [BX1, BX2].map(x => { const white = B(1.5, 1, .5, '#dcdcdc!', 0, 0, 0), gold = B(1.5, 1, .5, GO + '!', 0, 0, 0), grey = B(1.5, 1, .5, '#555555!', 0, 0, 0), dg = B(1.5, 1, .5, '#6e5316', 0, 0, 0); const cuts = N(24, i => B(1.5, .025, .04, '#3a2a08!', 0, 0, .28)); const g = G(white, gold, grey, dg, ...cuts).at(x, BY, 0); s.add(g); return { white, gold, grey, dg, cuts }; });
    const faces = N(6, i => { const d = die(.4); d.g.position.set(BX1 + (i - 2.5) * .45, BY - .74, .7); s.add(d.g); return d; });
    const cells = N(36, i => { const m = B(.17, .17, .1, i === 35 ? GO + '!' : '#dcdcdc!', BX2 + (i % 12 - 5.5) * .21, BY - .52 - Math.floor(i / 12) * .21, .7); s.add(m); return m; });
    const coin = G(C(.3, .3, .09, GO + '!', 0, 0, 0, 22).rx(PI / 2), T(.21, .02, '#4a350c!', 0, 0, .1, 22)); s.add(coin);
    // line 2: the gambler himself, with what each bet is played with
    const pre = [[DX, 1.3, 1.3], [.88 - .58, 1.3, 1], [.88 + .58, 1.3, 1]].map(([x, y, sz]) => { const d = die(sz); s.add(d.g); return { d, x, y, sz }; });
    const T_ = s.my = {
      two: w(2, '2'), b1: w(3, 'Bet'), four: w(3, '4'), six: w(3, '6'), b2: w(4, 'Bet'), n24: w(4, '24'), dbl: w(4, 'double'), same: w(7, 'same'), rarer: w(7, 'rarer'), goes: w(7, 'goes', -.5), never: w(8, 'never'), down: s.u[7].s + .25,
      f5: w(9, '5'), r4: w(9, '4'), p48: w(9, '48'), p52: w(9, '52'), f35: w(10, '35'), r24: w(10, '24'), p51: w(10, '51'), p49: w(10, '49'), ans: s.u[10].s, slow: w(11, 'less'),
    };
    // how many throws have been taken off each measure
    const step1 = i => lerp(T_.r4, T_.p48 - .25, i / 3), step2 = i => lerp(T_.r24, T_.p51 - .3, i / 23);
    T_.n1 = t => N(4, i => cl((t - step1(i)) / .25)).reduce((a, b) => a + b, 0); T_.n2 = t => N(24, i => cl((t - step2(i)) / .12)).reduce((a, b) => a + b, 0); T_.step1 = step1;
    s.sfx.push(...N(4, i => ({ n: 'click', t: T_.four + i * .14, g: .5 })), { n: 'coin', t: T_.six, g: .4 }, { n: 'swish', t: T_.n24, g: .4 }, { n: 'coin', t: T_.dbl, g: .4 }, { n: 'whoosh', t: T_.down, g: .4 }, ...N(4, i => ({ n: 'slidedown', t: step1(i), g: .3 })), ...N(8, i => ({ n: 'tick', t: step2(i * 3), g: .3 })), { n: 'coin', t: T_.p52, g: .5 }, { n: 'coin', t: T_.slow, g: .5 });
    const k0 = sgn(s, 'OPTIVER', 'Paris, 1654 #519', .3, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, .15, 103), 1.3], [{ t: T_.down }, ...front(0, BY + 2.2, 100), 1.1]], .12);
    const g_ = guest(s, 'g', { y: 560, h: 225 });
    const roll = (d, t, a, n, look, x, y, sz) => { const e = cl((t - a) / .45); d.g.visible = e > 0; d.g.position.set(x, y + .5 * sin(PI * e), .1); d.g.rotation.z = (1 - eo(e)) * 3.5; d.g.scale.setScalar(sz * Math.max(.01, Math.min(1, e * 2.5))); d.set(e < .8 ? 1 + Math.floor(t * 13 + x * 3) % 6 : n, look); };
    return t => {
      const q = g_(t);
      // he stands there for line 2, then steps down out of the way of his dice
      const leave = ei((t - s.u[2].s + .35) / .35); if (t < s.u[2].s) { const P_ = s.P.g.root, come = eo((t - Math.max(2.4, s.u[1].s - .4)) / .5); P_.visible = come > 0; place(s, t, P_, { x: 540, y: 1100 + 800 * leave + 800 * (1 - come), h: 225, roll: .012 * sin(t * 2.1) }); }
      pre.forEach((c, i) => { const e = cl((t - T_.two - i * .08) / .35), until = i ? T_.b2 : T_.four; c.d.g.visible = e > 0 && t < until; c.d.g.position.set(c.x, c.y, .1); c.d.g.scale.setScalar(c.sz * Math.max(.01, back(e))); c.d.set([6, 6, 6][i], i && between(t, T_.b1, T_.b2) ? 'd' : 'w'); });
      flames.forEach((f, i) => f.scale.set(.8, 1.7 + .25 * sin(t * 9 + i * 2), .8));
      const only1 = between(t, T_.b1, T_.b2), only2 = between(t, T_.b2, s.u[4].s);
      one.forEach((d, i) => { const n = [2, 5, 6, 3][i]; let look = only2 ? 'd' : 'w'; if (n === 6 && t >= T_.six && t < s.u[6].s && !only2) look = 'g'; roll(d, t, T_.four + i * .14, n, look, DX, DY(i), .85); });
      let row = -1; if (between(t, T_.goes, s.u[7].s)) row = Math.min(5, Math.floor((t - T_.goes) / .22));
      two.forEach((p, i) => { const r = Math.floor(i / 4), c = i % 4, hit = i === 14; const n = hit ? [6, 6] : [1 + (i * 5 + 1) % 6, 1 + (i * 7 + 3) % 5]; p.forEach((d, j) => { let look = only1 ? 'd' : 'w'; if (hit && t >= T_.dbl && t < s.u[6].s && !only1) look = 'g'; if (row >= 0 && r > row) look = 'd'; roll(d, t, T_.n24 + i * .045, n[j], look, GX(c) + (j - .5) * .62, GY(r), .56); }); });
      frames.forEach((f, r) => { f.visible = row >= r; });
      // the measures
      const lose = [1 - Math.pow(5 / 6, T_.n1(t)), 1 - Math.pow(35 / 36, T_.n2(t))];
      bars.forEach((b, j) => {
        const won = lose[j], h = BH * (1 - won), off = q > 0 || (j === 0 && between(t, s.u[9].s, s.u[10].s)) || (j === 1 && (between(t, s.u[8].s, s.u[9].s) || t >= T_.ans));
        b.white.visible = !off; b.grey.visible = off; b.white.scale.y = b.grey.scale.y = Math.max(.001, h);
        const gh = BH * won; for (const m of [b.gold, b.dg]) { m.position.y = h; m.scale.y = Math.max(.001, gh); } b.gold.visible = gh > .02 && !off; b.dg.visible = gh > .02 && off;
        const n = j ? T_.n2(t) : T_.n1(t), p = j ? 35 / 36 : 5 / 6; b.cuts.forEach((m, i) => { m.visible = i < Math.floor(n + .01) && !off; m.position.y = BH * Math.pow(p, i + 1); });
      });
      faces.forEach((d, i) => { const e = cl((t - T_.f5 - i * .05) / .3); d.g.visible = e > 0 && t < s.u[9].s; d.set(i + 1, i === 5 ? 'g' : 'w'); });
      cells.forEach((m, i) => { m.visible = t >= T_.f35 + i * .012 && t < s.u[10].s; });
      const c = cl((t - T_.slow) / 2.2); coin.visible = c > 0 && c < 1 && q === 0; coin.position.set(lerp(BX2 + 1.1, 5.6, c), BY + .35 + .02 * sin(t * 20), .6); coin.rotation.z = -c * 9;
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    const say = (str, x, y, c = 'w', q = 1, z = 46) => k.tag(str, P([x, y, .3]), c, { k: q, z });
    if (t < M.down + .2) {
      const only1 = between(t, M.b1, M.b2), only2 = between(t, M.b2, s.u[4].s);
      if (past('2@2')) { say('bet 1', DX, 2.75, only2 ? 's' : 'w', on('2@2', .3), 50); say('bet 2', .88, 2.75, only1 ? 's' : 'w', on('2@2', .3), 50); }
      if (between(t, M.six, M.b2)) say('a 6: win', DX + .15, -2.55, 'g', cl((t - M.six) / .3), 46);
      if (between(t, M.dbl, s.u[4].s)) say('double 6: win', .88, -2.65, 'g', cl((t - M.dbl) / .3), 46);
      if (between(t, M.same, M.rarer)) say('"same chance"?', 0, -2.65, 'w', cl((t - M.same) / .3), 52);
      if (t >= M.rarer) { say('6: 1 in 6', DX + .15, -2.55, 'w', cl((t - M.rarer) / .3), 42); say(t >= M.goes + 1.2 ? '6 × 4 = 24 goes' : 'double 6: 1 in 36', .88, -2.65, 'g', cl((t - M.rarer) / .3), 46); }
      return;
    }
    if (t < M.down + 1) return;
    const two = between(t, s.u[9].s, s.u[10].s), end = t >= M.ans;
    say('bet 1', BX1, BY + BH + .5, two ? 's' : end ? 'g' : 'w', 1, 52); say('bet 2', BX2, BY + BH + .5, t < s.u[9].s || end ? 's' : 'w', 1, 52);
    if (t < s.u[8].s) { for (const x of [BX1, BX2]) ['all', 'games'].forEach((w, i) => k.tag(w, P([x, BY + 3.15 - i * .5, .3]), INK, { k: on('8@never', .3), z: 46, plain: true })); }
    // the half way line: under it, you win more often than not
    if (t >= M.p48) { const q = cl((t - M.p48) / .3); k.line([BX1 - 1.1, BY + BH / 2, .32], [BX2 + 1.1, BY + BH / 2, .32], 's', 6, { k: q, dash: [18, 14] }); say('half', 0, BY + BH / 2, 's', q, 38); }
    // bet 1: a slice for every throw
    if (between(t, M.f5, s.u[9].s)) say('no 6: 5 in 6', BX1 - 2.6, BY - .72, 'w', cl((t - M.f5) / .3), 38);
    if (t >= M.r4) {
      const lv = [83, 69, 58, 48]; let last = -1; for (let i = 0; i < 4; i++) if (t >= M.step1(i)) last = i;
      if (last >= 0 && t < M.p52) say(`throw ${last + 1}: ${lv[last]}%`, BX1 - 2.35, BY + BH * Math.pow(5 / 6, last + 1), 'w', 1, 40);
      if (t >= M.p52) { say('no win 48%', BX1 - 2.25, BY + 1.1, two ? 's' : 'w', cl((t - M.p52) / .3), 42); say('win 52%', BX1 - 2.25, BY + 3.45, two ? 's' : 'g', cl((t - M.p52) / .3), 50); }
    }
    if (t >= M.f35 && t < s.u[10].s) say('no: 35 in 36', BX2 + 2.55, BY - .72, 'w', cl((t - M.f35) / .3), 38);
    if (t >= M.r24) {
      const n = Math.floor(M.n2(t) + .01);
      if (t < M.p49) say(t >= M.p51 ? 'no win 51%' : `throw ${n}: ${Math.round(100 * Math.pow(35 / 36, n))}%`, BX2 + 2.35, BY + BH * Math.pow(35 / 36, n) - (t >= M.p51 ? .9 : 0), 'w', 1, 40);
      else { say('no win 51%', BX2 + 2.25, BY + 1.1, end ? 's' : 'w', 1, 42); say('win 49%', BX2 + 2.25, BY + 3.45, end ? 's' : 'g', cl((t - M.p49) / .3), 50); }
    }
  },
});
export default F;
