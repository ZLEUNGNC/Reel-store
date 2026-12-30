// Blueprint, batch 4: QQ514 one of them's a six, QQ520 the line across the floor. White and cyan lines on blue. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE } from '../../core/base2.mjs';
import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LN = '#cfeaff!', LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const grid = (g, W, H) => { g.fillStyle = '#0c3474'; g.fillRect(0, 0, W, H); for (let i = 0; i <= 60; i++) { g.strokeStyle = i % 5 ? 'rgba(160,210,255,.10)' : 'rgba(160,210,255,.24)'; g.lineWidth = i % 5 ? 1.5 : 2.5; g.beginPath(); g.moveTo(i * W / 60, 0); g.lineTo(i * W / 60, H); g.moveTo(0, i * H / 60); g.lineTo(W, i * H / 60); g.stroke(); } };
const edge = (a, b, r = .02, c = LN) => rod(a, b, r, c, 5);
const F = {};
const front = (s, sign, at, az, d, up, t0 = 1.1) => { const a = az * PI / 180, p = [at[0] + d * sin(a), at[1], at[2] + d * cos(a)]; intro(s, sign, ...p, { up, t0 }); sign.rotation.y = a; return [{ t: 0 }, { at: p, az, el: 0, h: 7, fov: 30 }, 0]; };
const SIGN = (firm, title) => plate(firm, title, 3.5, 1.75, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .36, lw: .76, fz: .086, res: 560 });
const SKIN = { ...SK.blueprint, scrim: (g, pin) => { SK.blueprint.scrim(g); if (pin <= 0) return; const q = g.createLinearGradient(0, 0, 0, 236); q.addColorStop(0, 'rgba(7,34,86,.96)'); q.addColorStop(.84, 'rgba(7,34,86,.94)'); q.addColorStop(1, 'rgba(7,34,86,0)'); g.save(); g.globalAlpha *= pin; g.fillStyle = q; g.fillRect(0, 0, 1080, 236); g.restore(); } };
const BASE = { skin: SKIN, mood: 'night', look: LOOK, y0: 1002 };
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
const between = (t, a, b) => t >= a && t < b;

// ------------------------------------------------------------------ 514 · a dice table. The friend peeks under the cup; then, from above, the two lists are laid out as a U that shares the double six
const PIPS = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
const face = (n, c) => texq(.86, .86, (g, W, H) => { g.fillStyle = c; for (const [x, y] of PIPS[n - 1]) { g.beginPath(); g.arc(W * (.5 + x * .27), H * (.5 + y * .27), W * .105, 0, TAU); g.fill(); } }, 0, 1.012, 0, 0, { cut: true, glow: 1, res: 190 }).rx(-PI / 2);
const BODY = { w: '#dcecff', g: '#ffd45e!', d: '#2b5797' }, INK = { w: '#0a2f68', g: '#0a2f68', d: '#8db4ea' };
const die = faces => {
  const bodies = Object.fromEntries(Object.entries(BODY).map(([k, c]) => [k, R(1, 1, 1, c, 0, 0, 0, .14)]));
  const marks = Object.fromEntries(faces.map(n => [n, { w: face(n, INK.w), d: face(n, INK.d) }]));
  const g = G(...Object.values(bodies), ...Object.values(marks).flatMap(m => [m.w, m.d]));
  return { g, set(n, look = 'w') { for (const k in bodies) bodies[k].visible = k === look; for (const k in marks) { marks[k].w.visible = +k === n && look !== 'd'; marks[k].d.visible = +k === n && look === 'd'; } } };
};
const ROWZ = i => -2.9 + i * 1.1, CORNER = [0, 2.68], COL = 1.72;
F.QQ514 = teased({
  ...BASE, n: 11, ask: 3, music: 'lofi*.55', cy: [860, 930, 640], feats: ['Probability', 'Quant puzzles', 'Interview questions'],
  facts: [['2@2', '', '2 dice'], ['2@least', 'friend:', 'at least one 6', 'g'], ['3@7', 'want:', 'sum = 7', 'b']],
  cast: { f: ['s4 h:quiff/brown t:hoodie/blue l:navy f:brown nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 2: 'f:happy+rest, f:sus+reach@looks, f:smug+point@tells', 3: 'f:smile+rest', 10: 'f:sad+shrug+look>cam', 11: 'f:flat+cross+look>cam' },
  work: [['6@6#3', 'first is a 6: {b|6} ways'], ['7@6#2', 'second is a 6: {b|6} more'], ['7@11', '6 + 6 − 1 = {g|11}'], ['8@2', 'adding to 7: {n|2} of them']], answer: ['9@2', '2 in 11'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the floor far below, then the table: a thick top with a raised rim and four legs
    s.add(texq(70, 70, grid, 0, -3.6, -4, 0, { glow: 1, res: 30 }).rx(-PI / 2));
    s.add(R(8.4, .5, 9.6, '#14509f', 0, -.52, -.35, .2), ...[[-4.2, -5.15, 4.2, -5.15], [4.2, -5.15, 4.2, 4.45], [4.2, 4.45, -4.2, 4.45], [-4.2, 4.45, -4.2, -5.15]].map(([a, b, c, d]) => edge([a, .02, b], [c, .02, d], .06)), ...[[-3.6, -4.4], [3.6, -4.4], [-3.6, 3.7], [3.6, 3.7]].map(([x, z]) => R(.55, 3.1, .55, '#0f3f8a', x, -3.6, z, .12)));
    const X = s.my = {
      roll: w(2, 'roll') - .2, cup: w(2, 'but'), peek: w(2, 'looks') - .15, down: w(3) - .2, lift: w(5) - .2, one: w(5, '1'), six: w(5, '6#2'), other: w(5, 'other'), must: w(5, '1#2'),
      but: w(6, 'But'), list: w(6, 'list'), first: w(6, 'first') - .1, any: w(6, 'anything'), n6: w(6, '6#3'),
      second: w(7, 'Or'), any2: w(7, 'anything'), n62: w(7, '6#2'), dbl: w(7, 'double'), twice: w(7, 'twice'), n11: w(7, '11'),
      which: w(8), s1: w(8, '6'), s2: w(8, '1#2') - .1, two: w(8, '2'), ans: w(9, '2'),
    };
    // the cup, hinged at its front edge so the back can lift for a look
    const cup = G(G(C(1.3, 1.75, 2.1, '#2e73cf', 0, 0, 0, 24), T(1.75, .06, LN, 0, .05, 0, 40).rx(PI / 2), T(1.3, .05, LN, 0, 2.1, 0, 36).rx(PI / 2), T(1.55, .035, LN, 0, .95, 0, 40).rx(PI / 2)).at(0, 0, -1.75)); s.add(cup);
    const secret = [die([1, 2, 3, 4, 5, 6]), die([1, 2, 3, 4, 5, 6])]; secret.forEach(d => s.add(d.g));
    // the obvious answer: a six, and the six things the other die could be
    const lock = die([6]), spin = die([1, 2, 3, 4, 5, 6]), six = N(6, i => die([i + 1])); [lock, spin, ...six].forEach(d => s.add(d.g));
    // the two lists. 0-4 down the left (6, k), 0-4 down the right (k, 6), and the double six they share
    const pair = (a, b) => { const A = die([a]), Bd = die([b]); A.g.position.x = -.55; Bd.g.position.x = .55; const plate_ = R(2.3, .1, 1.08, '#0a2f68', 0, -.06, 0, .04), lit = R(2.34, .1, 1.1, '#ffd45e!', 0, -.05, 0, .05), g = G(plate_, lit, A.g, Bd.g); s.add(g); return { g, set(look) { lit.visible = look === 'g'; plate_.visible = look !== 'g'; A.set(a, look === 'd' ? 'd' : look === 'g' ? 'g' : 'w'); Bd.set(b, look === 'd' ? 'd' : look === 'g' ? 'g' : 'w'); } }; };
    const left = N(5, i => pair(6, i + 1)), right = N(5, i => pair(i + 1, 6)), both = pair(6, 6), ghost = pair(6, 6);
    s.sfx.push({ n: 'slide', t: X.roll, g: .4 }, { n: 'thud', t: X.cup + .3, g: .6 }, { n: 'swish', t: X.peek, g: .35 }, { n: 'wrong', t: X.but + .2, g: .3 }, ...N(6, i => ({ n: 'pop', t: X.first + i * .22, g: .2 })), ...N(6, i => ({ n: 'pop', t: X.second + i * .22, g: .2 })), { n: 'swoop', t: X.twice - .1, g: .35 }, { n: 'ding', t: X.s1, g: .3 }, { n: 'ding', t: X.s2, g: .3 });
    const sign = SIGN('BLACKROCK', "One of them's a six #514");
    const TABLE = { at: [0, 1.3, -1.2], az: 0, el: 24, h: 17, fov: 24 }, GUESS = { at: [0, 0, -.1], az: 0, el: 78, h: 14.5, fov: 14 }, TOP = { at: [0, 0, -.55], az: 0, el: 80, h: 20, fov: 12 }, QUIP = { at: [1.9, 0, -.55], az: 0, el: 80, h: 22, fov: 12 };
    orbit(s, [front(s, sign, [0, 2, 0], 14, 6, 7), [{ t: 1.05 }, TABLE, 1.7], [{ t: X.lift }, GUESS, 1.1], [{ t: X.first - .7 }, TOP, .8], [{ t: w(10) - .6 }, QUIP, .8]], .15);
    const own = guest(s, 'f', { from: 'right', x: 800, y: 700, h: 265, roll: -.03 });
    const shaker = G(C(.13, .175, .22, '#ffd45e!', 0, 0, 0, 16), T(.175, .012, '#0a2f68!', 0, .01, 0, 24).rx(PI / 2)).at(.02, .82, .42); s.P.f.root.add(shaker);
    return t => {
      const q = own(t), root = s.P.f.root; shaker.visible = t >= s.gst;
      // until the working starts the friend stands behind the table
      if (t < s.gst) { root.visible = t < X.lift + .5; root.position.set(3.0 + 6 * eio((t - X.lift) / .5), -3.0, -5.9); root.rotation.set(0, -.3, 0); root.scale.setScalar(3.1); }
      // two dice tumble in and the cup comes down on them before they can be read
      const up = eio((t - X.lift) / .8), drop = eio((t - X.cup + .1) / .4), shake = between(t, X.roll, X.cup) ? sin(t * 40) * .08 : 0;
      secret.forEach((d, i) => { const u = cl((t - X.roll - i * .1) / .7); d.g.visible = t >= X.roll && t < X.cup + .35; d.g.position.set((i ? .6 : -.6), 2.6 * sin(PI * u) * (1 - u) + 3 * (1 - eo(u)), 0); d.g.rotation.set(TAU * eo(u), 0, (i ? 1 : -1) * TAU * eo(u)); d.set(1 + (Math.floor(t * 13) + i * 3) % 6, 'w'); });
      cup.visible = t >= X.cup - .1 && up < 1; cup.position.set(shake, lerp(5, 0, drop) + 9 * ei(up), 1.75); const peek = eio((t - X.peek) / .5) * (1 - eio((t - X.down) / .4)); cup.children[0].position.z = -1.75; cup.rotation.x = .34 * peek;
      // the obvious answer
      const g0 = t >= X.lift + .5 && t < X.first + .1, gone = eio((t - X.first + .3) / .4);
      lock.g.visible = g0; lock.g.position.set(-1.1 - 9 * gone, 0, -1.6); lock.g.scale.setScalar(1.5 * Math.max(.01, back(cl((t - X.lift - .5) / .35)))); lock.set(6, t >= X.six ? 'g' : 'w');
      spin.g.visible = g0; spin.g.position.set(1.1 + 9 * gone, 0, -1.6); spin.g.scale.copy(lock.g.scale); spin.set(t >= X.must ? 1 : between(t, X.other, X.must) ? 1 + Math.floor(t * 8) % 6 : 6, t >= X.must ? 'g' : 'w'); spin.g.visible = g0 && t >= X.other - .2;
      six.forEach((d, i) => { const e = cl((t - X.other - i * .07) / .25); d.g.visible = g0 && e > 0; d.g.position.set((i - 2.5) * 1.05 + 10 * gone, 0, 1.2); d.g.scale.setScalar(Math.max(.01, back(e)) * .9); d.set(i + 1, t >= X.must ? (i ? 'd' : 'g') : 'w'); });
      // the lists
      const sum = t >= X.s1 - .05;
      const show = (p, x, z, at, look) => { const e = cl((t - at) / .3); p.g.visible = e > 0; p.g.position.set(x, 0, z); p.g.scale.setScalar(Math.max(.01, back(e))); p.set(look); };
      const lookL = i => t >= X.which ? (i === 0 && sum ? 'g' : 'd') : between(t, X.second, X.twice) ? 'd' : 'w';
      const lookR = i => t >= X.which ? (i === 0 && t >= X.s2 ? 'g' : t >= X.s2 + .4 || t < X.s1 ? 'd' : 'd') : 'w';
      left.forEach((p, i) => show(p, -COL, ROWZ(i), X.first + i * .22, lookL(i))); right.forEach((p, i) => show(p, COL, ROWZ(i), X.second + .1 + i * .22, lookR(i)));
      show(both, ...CORNER, X.first + 1.1, t >= X.which ? 'd' : between(t, X.dbl - .1, X.n11) ? 'g' : 'w');
      // the second copy of the double six: it's the same throw, so it goes
      const go = eio((t - X.twice) / .7); ghost.g.visible = between(t, X.dbl, X.n11); ghost.g.position.set(lerp(.22, -2.9, go), lerp(.5, .3, go), CORNER[1] - .12); ghost.g.scale.setScalar(Math.max(.01, 1 - cl((t - X.twice - .9) / .4))); ghost.set('g');
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my; const V = (x, z, y = 1.05) => [x, y, z];
    if (t < X.lift + .3) {
      const a = 1 - on({ t: X.lift - .1 }, .3);
      if (t >= X.cup + .3) k.tag('? ?', [0, 1.3, 1.9], 'w', { k: cl((t - X.cup - .3) / .3), a: a * (1 - on('3', .3)), z: 84, plain: 1 });
      if (past('2@least')) k.tag('at least one 6', [1.4, 4.9, -5], 'g', { k: on('2@least', .3), a: a * (1 - on('3', .3)), z: 56 });
      if (past('3@add')) k.tag('total = 7?', [0, 3.3, 0], 'g', { k: on('3@add', .3), a, z: 70 });
      return;
    }
    if (t < X.first + .1) {
      const a = 1 - on({ t: X.first - .3 }, .3);
      if (past('5@1')) { k.tag('1 in 6?', V(0, 2.3), 'g', { k: on('5@1', .3), a, z: 72 }); if (t > X.but) { const p = P(V(0, 2.3)); k.cross(p[0] + 185, p[1], 34, 'r', cl((t - X.but) / .4)); } }
      if (past('5@6#2')) k.tag('a 6', V(-1.1, -.2), 'w', { k: on('5@6#2', .3), a, z: 46, dy: 8 });
      if (past('5@other')) k.tag('the other', V(1.1, -.2), 'w', { k: on('5@other', .3), a, z: 46, dy: 8 });
      return;
    }
    const nA = 1 - on({ t: X.n11 - .2 }, .25), blink = between(t, X.which, X.s1);
    if (past('6@first')) k.tag('first is 6', V(-COL, -3.82, .1), 'b', { k: on('6@first', .3), a: t >= X.which ? .5 : between(t, X.second, X.twice) ? .5 : 1, z: 44 });
    if (t >= X.second) k.tag('second is 6', V(COL, -3.82, .1), 'b', { k: cl((t - X.second) / .3), a: t >= X.which ? .5 : 1, z: 44 });
    // count down each column
    const num = (str, x, z, q, a, c = 'w') => { if (q > 0 && a > 0) k.tag(str, V(x, z), c, { k: q, a, z: 42 }); };
    for (let i = 0; i < 5; i++) { num(String(i + 1), -COL - 1.6, ROWZ(i), cl((t - X.first - i * .22 - .1) / .2), nA * (between(t, X.second, X.twice) ? .35 : 1)); num(String(i + 1), COL + 1.6, ROWZ(i), cl((t - X.second - .2 - i * .22) / .2), nA); }
    num('6', -1.55, CORNER[1], cl((t - X.first - 1.2) / .2), nA * (between(t, X.second, X.twice) ? .35 : 1));
    num('6', 1.55, CORNER[1], cl((t - X.second - 1.3) / .2), nA, t >= X.dbl ? 'r' : 'w');
    if (between(t, X.dbl, X.n11)) { k.tag(t >= X.twice ? 'counted twice' : 'double 6', V(2.55, 1.95), 'r', { k: cl((t - X.dbl) / .3), z: 40, dx: 10 }); if (t >= X.twice + .5) { const p = P(V(-2.9, CORNER[1] - .12, 1.3)); k.cross(p[0], p[1], 46, 'r', cl((t - X.twice - .5) / .35)); } }
    // eleven different throws
    if (t >= X.n11 - .05 && t < X.which) { const all = [...N(5, i => [-COL - 1.6, ROWZ(i)]), [-1.55, CORNER[1]], ...N(5, i => [COL + 1.6, ROWZ(4 - i)])]; const order = [0, 1, 2, 3, 4, 5, 10, 9, 8, 7, 6]; all.forEach(([x, z], i) => { const n = i < 6 ? i + 1 : 12 - (i - 6) - 1; num(String(n), x, z, cl((t - X.n11 + .2 - n * .03) / .2), 1, n === 11 ? 'g' : 'w'); }); k.tag('11 throws', V(0, -.6), 'g', { k: cl((t - X.n11) / .3), z: 56 }); }
    // the two that make seven
    if (t >= X.s1) k.tag('= 7', V(-COL - 1.75, ROWZ(0)), 'n', { k: cl((t - X.s1) / .3), z: 52 });
    if (t >= X.s2) k.tag('= 7', V(COL + 1.75, ROWZ(0)), 'n', { k: cl((t - X.s2) / .3), z: 52 });
    if (t >= X.two) k.tag(past('9@2') ? '2 of the 11' : '2 throws', V(0, -.6), 'g', { k: cl((t - X.two) / .3), z: 56 });
  },
});

// ------------------------------------------------------------------ 520 · a room being tiled, 4 wide and 6 long. x = 0..4 across, v = 0..6 from the near wall to the far one
const at5 = (x, v, y = .2) => [x - 2, y, 3 - v];
// the tiles the line goes into, in order, and the times (0..1 along the line) it crosses a grid line
const IN = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 3], [2, 4], [3, 4], [3, 5]], CROSS = [1 / 6, 1 / 4, 1 / 3, 1 / 2, 1 / 2, 2 / 3, 3 / 4, 5 / 6];
F.QQ520 = teased({
  ...BASE, n: 12, ask: 4, music: 'folk*.5', cy: [860, 940, 625], feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'],
  facts: [['2@6', '', '6 long', 'b'], ['2@4', '', '4 wide', 'b'], ['3@corner', '', 'not just corners', 'g']],
  cast: { m: ['s2 h:crop/ginger beard:ginger t:tee/orange l:navy f:brown hat:cap/blue nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 2: 'm:smile+hips', 3: 'm:think+point', 11: 'm:flat+hold+look>cam', 12: 'm:smug+hold+look>cam' },
  work: [['6@new', 'cross a grid line: a new tile'], ['7@8', '5 + 3 = {b|8} crossings', '7@9', ', +1 = {b|9}'], ['8@1', 'middle: {r|1} too many', '9@off', ': 9 − 1 = {g|8}']], answer: ['10@8', '8 tiles'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(texq(70, 70, grid, 0, -.5, 0, 0, { glow: 1, res: 30 }).rx(-PI / 2));
    // two walls of the room, a doorway, spare tiles, a bucket and a spirit level
    s.add(R(4.8, 1.3, .25, '#12479a', 0, -.3, -3.35, .03), R(.25, 1.3, 6.4, '#12479a', -2.35, -.3, -.1, .03), edge([-2.25, 1.02, -3.22], [2.4, 1.02, -3.22], .03), edge([-2.22, 1.02, -3.22], [-2.22, 1.02, 3.1], .03), R(1.1, .9, .06, '#3f86e0', .6, -.1, -3.19, .02), edge([.6, .02, -3.14], [.6, .76, -3.14], .012));
    s.add(G(...N(5, i => R(.9, .11, .9, '#2f7ad8', (i % 2) * .05, -.4 + i * .14, (i % 3) * .03, .02).ry(i * .07))).at(3.3, 0, 1.9), G(C(.38, .3, .6, '#cfeaff', 0, -.4, 0, 18), T(.38, .03, '#0a2f68!', 0, .2, 0, 30).rx(PI / 2), D(.34, '#6f9fd8', 0, .17, 0, 24).rx(-PI / 2)).at(3.1, 0, .5), G(R(.2, .14, 1.8, '#ffd45e', 0, -.4, 0, .03), S(.07, '#8df5bd!', 0, -.24, 0, 1)).at(-3, 0, 1.2).ry(.25));
    const X = s.my = {
      lay: w(2) - .1, line: w(2, 'line') - .2, lineEnd: w(2, 'opposite') + .5,
      mid3: w(3, 'inside'), corner3: w(3, 'corner'),
      walk: w(6) + .1, hit: w(6, 'crosses') + .2, fresh: w(6, 'new'),
      five: w(7, '5'), three: w(7, '3'), eight: w(7, '8'), plus: w(7, 'Plus'), nine: w(7, '9'),
      middle: w(8, 'middle'), thru: w(8, 'corner'), two: w(8, '2'), one: w(8, '1'), not: w(8, 'not'),
      off: w(9, 'off'), ans: w(10, '8'),
    };
    // when each counted tile lights up in the final count
    X.count = i => X.ans - 1.0 + i * .14;
    const tiles = []; for (let v = 0; v < 6; v++) for (let x = 0; x < 4; x++) { const v_ = { a: R(.95, .16, .95, (x + v) % 2 ? '#1c5cae' : '#2467bc', 0, 0, 0, .03), g: R(.95, .18, .95, '#ffd45e!', 0, 0, 0, .03), n: R(.95, .18, .95, '#5fd39a!', 0, 0, 0, .03), r: R(.95, .18, .95, '#e8685f!', 0, 0, 0, .03) }; const m = G(...Object.values(v_)); s.add(m); tiles.push({ m, v_, x, v, p: at5(x + .5, v + .5, 0) }); }
    s.sfx.push(...N(6, i => ({ n: 'click', t: X.lay + i * .18, g: .35 })), { n: 'slide', t: X.line, g: .4 }, { n: 'ding', t: X.mid3, g: .25 }, { n: 'wrong', t: X.corner3, g: .25 }, { n: 'pop', t: X.fresh, g: .35 }, { n: 'ding', t: X.plus, g: .3 }, { n: 'swoop', t: X.off - .1, g: .35 }, ...N(8, i => ({ n: 'click', t: X.count(i), g: .35 })));
    const ROOM = { at: [.25, 0, -.2], az: -10, el: 48, h: 14.2, fov: 24 }, TOP = { at: [0, 0, 0], az: 0, el: 76, h: 19, fov: 12 }, NEAR = { at: [0, 0, 0], az: 0, el: 70, h: 9.6, fov: 14 }, MID = { at: [0, 0, 0], az: 0, el: 74, h: 10.6, fov: 14 }, QUIP = { at: [1.35, 0, 0], az: 0, el: 66, h: 19, fov: 14 };
    const sign = SIGN('BLACKROCK', 'Line across the floor #520');
    orbit(s, [front(s, sign, [0, 2, 0], 18, 6, 7), [{ t: 1.05 }, ROOM, 1.8], [{ t: w(3) - .1 }, NEAR, 1.1], [{ t: w(4) - .2 }, ROOM, 1.1], [{ t: w(6) - .5 }, TOP, 1.1], [{ t: X.middle - .3 }, MID, 1], [{ t: X.off - .5 }, TOP, .9], [{ t: w(11) - .6 }, QUIP, .8]], .15);
    const own = guest(s, 'm', { from: 'right', x: 800, y: 650, h: 215, roll: -.03 });
    // a tile and a grout float to hold up for the joke
    const held = G(R(.46, .46, .07, '#3f86e0', -.06, .62, .42, .02), edge([-.27, .85, .47], [.15, .85, .47], .006), edge([-.06, .64, .47], [-.06, 1.06, .47], .006)); s.P.m.root.add(held);
    return t => {
      own(t); const root = s.P.m.root; held.visible = t >= s.gst;
      if (t < s.gst) { const away = eio((t - w(6) + .5) / .6); root.visible = away < 1; root.position.set(3.1 + 7 * away, -.45, -1.3); root.rotation.set(0, -.5, 0); root.scale.setScalar(1.45); }
      tiles.forEach(c => {
        const drop = cl((t - X.lay - (c.v * .14 + c.x * .05)) / .35), i = IN.findIndex(q => q[0] === c.x && q[1] === c.v); let look = 'a';
        if (between(t, X.mid3, s.u[3].s) && c.x === 1 && c.v === 2) look = 'g';
        if (between(t, X.corner3, s.u[3].s) && c.x === 2 && c.v === 2) look = 'r';
        if (between(t, X.walk, X.five - .1) && (i === 0 || (i === 1 && t >= X.fresh))) look = 'g';
        if (between(t, X.plus, s.u[7].s) && i === 0) look = 'g';
        if (between(t, X.thru, X.off - .5)) { if (i === 3) look = 'g'; if (i === 4 && t >= X.one) look = 'n'; if (t >= X.not && c.x === 2 && c.v === 2) look = 'r'; }
        if (t >= X.count(0) && i >= 0 && t >= X.count(i)) look = 'g';
        for (const n in c.v_) c.v_[n].visible = n === look;
        c.m.position.set(c.p[0], 3 * (1 - eo(drop)) + (look !== 'a' ? .04 : 0), c.p[2]); c.m.visible = t >= X.lay - .05 || t < 1.9; if (t < X.lay) c.m.position.y = 0;
      });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my; const V = at5;
    if (t < X.lay) return;
    const L = u => V(4 * u, 6 * u);
    // the room's size
    if (t < s.u[5].s) { const a = 1 - cl((t - s.u[2].s + .2) / .3) + (t >= s.u[3].s ? 1 : 0); const av = cl(a);
      if (av > 0 && t < s.u[5].s - .5) { const fade = av * (1 - cl((t - s.u[5].s + .8) / .3)) * (1 - cl((t - s.u[3].s + .3) / .15) * (1 - cl((t - s.u[3].s - .9) / .3))); k.dim(V(-.62, 0), V(-.62, 6), '6 tiles', 'b', { k: on('2@6', .5), a: fade, dx: -48, z: 46 }); k.dim(V(0, -.34), V(4, -.34), '4 tiles', 'b', { k: on('2@4', .5), a: fade, dy: 30, z: 46 }); } }
    // grid lines, counted
    const hl = (i) => cl((t - X.five - (i - 1) * .2) / .2), vl = i => cl((t - X.three - (i - 1) * .2) / .2);
    if (t >= X.five && t < s.u[9].s) { const dim = t >= X.middle ? 0 : 1;
      for (let i = 1; i <= 5; i++) { const q = hl(i); if (q <= 0 || (!dim && i !== 3)) continue; k.line(V(0, i), V(4, i), 'b', 9, { k: q, a: dim || 1 }); if (dim) k.tag(String(i), V(4.45, i), 'b', { k: q, z: 40 }); }
      for (let i = 1; i <= 3; i++) { const q = vl(i); if (q <= 0 || (!dim && i !== 2)) continue; k.line(V(i, 0), V(i, 6), 'n', 9, { k: q, a: dim || 1 }); if (dim) k.tag(String(i), V(i, -.4), 'n', { k: q, z: 40 }); }
      if (dim) { if (t >= X.five) k.tag('5 across', V(-1.05, 3), 'b', { k: cl((t - X.five) / .3), z: 42 }); if (t >= X.three) k.tag('3 down', V(-1.05, 2), 'n', { k: cl((t - X.three) / .3), z: 42 }); } }
    // the line itself
    if (t >= X.line) { k.line(L(0), L(1), 'w', 12, { k: eio((t - X.line) / Math.max(.6, X.lineEnd - X.line)) }); for (const [u, q] of [[0, cl((t - X.line) / .3)], [1, cl((t - X.lineEnd + .1) / .3)]]) { const p = P(L(u)); k.disc('', p[0], p[1], 14, 'g', { k: q }); } }
    // the rule
    if (between(t, X.mid3, s.u[3].s)) { k.tag('counts', V(.55, 2.5), 'g', { k: cl((t - X.mid3) / .3), z: 52, dx: -30 }); const a = P(V(1.5, 2.5)); k.tick(a[0] - 26, a[1] + 16, 22, 'n', cl((t - X.mid3 - .2) / .3)); }
    if (between(t, X.corner3, s.u[3].s)) { const p = P(V(2, 3)); k.pts(N(33, i => [p[0] + 34 * cos(i / 32 * TAU), p[1] + 34 * sin(i / 32 * TAU)]), 'r', 8); const q = P(V(2.65, 2.35)); k.cross(q[0], q[1], 24, 'r', cl((t - X.corner3) / .4)); k.tag('only a corner', V(3.2, 1.6), 'r', { k: cl((t - X.corner3) / .3), z: 46 }); }
    // one crossing tried: walk along, over a grid line, into a new tile
    if (between(t, X.walk, X.five - .1)) { const u = t < X.hit ? eio((t - X.walk) / Math.max(.4, X.hit - X.walk)) / 6 : lerp(1 / 6, .215, eio((t - X.hit) / .8)); const p = P(L(u)); if (t >= X.hit - .1) k.line(V(0, 1), V(4, 1), 'b', 10, { k: cl((t - X.hit + .1) / .25) }); k.line(L(0), L(u), 'r', 12); k.disc('', p[0], p[1], 20, 'r'); if (t >= X.fresh) k.tag('new tile', V(-.95, 1.5), 'g', { k: cl((t - X.fresh) / .3), z: 46 }); }
    // eight crossings on the line: seven places, because the middle one counts twice
    if (t >= X.eight - .1 && t < X.middle) CROSS.forEach((u, i) => { const q = cl((t - X.eight + .1 - i * .05) / .2); if (q <= 0) return; const p = P(L(u)), dx = i === 3 ? 26 : i === 4 ? 86 : 36; k.disc('', p[0], p[1], 11, 'r', { k: q }); k.disc(String(i + 1), p[0] + dx + 4, p[1] + 28, 27, 'w', { k: q }); });
    if (t >= X.eight && t < X.plus) k.tag('8 crossings', V(1, 5.45), 'w', { k: cl((t - X.eight) / .3), z: 46, dx: -20 });
    if (between(t, X.plus, X.middle)) { k.tag('+1', V(.3, .5), 'w', { k: cl((t - X.plus) / .3), z: 46, dx: -104 }); if (t >= X.nine) k.tag('8 + 1 = 9', V(1, 5.45), 'g', { k: cl((t - X.nine) / .3), z: 56, dx: -20 }); }
    // the middle: through a corner
    if (between(t, X.thru, X.off - .5)) { const p = P(V(2, 3)), r = 30 + 8 * sin((t - X.thru) * 6); k.pts(N(33, i => [p[0] + r * cos(i / 32 * TAU), p[1] + r * sin(i / 32 * TAU)]), 'r', 9); }
    if (t >= X.two && t < X.off - .5) { k.line(V(0, 3), V(4, 3), 'r', 10, { k: cl((t - X.two) / .3) }); k.line(V(2, 0), V(2, 6), 'r', 10, { k: cl((t - X.two) / .3) }); k.line(L(.36), L(.64), 'w', 12); if (t < X.one) k.tag('2 lines at once', V(.6, 3.9), 'r', { k: cl((t - X.two) / .3), z: 46 }); }
    if (t >= X.one && t < X.off - .5) k.tag('1 new tile', V(2.5, 3.5), 'n', { k: cl((t - X.one) / .3), z: 48, dx: 225, dy: -20 });
    if (t >= X.not && t < X.off - .5) { const q = P(V(2.5, 2.5)); k.cross(q[0], q[1], 30, 'w', cl((t - X.not) / .4)); k.tag('not 2', V(2.5, 2.5), 'r', { k: cl((t - X.not) / .3), z: 48, dx: 190 }); }
    // take one off
    if (t >= X.off - .5 && t < X.count(0)) { const c = P(V(2, 5.4)); k.tag(t >= X.off + .1 ? '8' : '9', c, 'g', { z: 110 }); if (t >= X.off - .2) k.tag('−1', [c[0] + 160, c[1]], 'r', { k: cl((t - X.off + .2) / .3), z: 70 }); }
    // and the eight, one by one
    if (t >= X.count(0)) IN.forEach(([x, v], i) => { const q = cl((t - X.count(i)) / .2); if (q <= 0) return; const left = i === 1 || i === 3 || i === 5 || i === 7; const p = P(V(x + (left ? .28 : .72), v + (left ? .72 : .28))); k.disc(String(i + 1), p[0], p[1], 26, 'w', { k: q }); });
  },
});
export default F;
