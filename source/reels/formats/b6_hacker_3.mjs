// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const sign0 = (firm, title, lw = .8) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 });
// the sign at the start: camera keys for orbit
const opening = (s, firm, title, x, y, z, lw) => { intro(s, sign0(firm, title, lw), x, y, z, { up: 9, t0: 1.15 }); return [{ t: 0 }, { at: [x, y, z], h: 7.3, fov: 30 }, 0]; };
const base = { look: LOOK, post: hacker, mood: 'nightin' };
// a value that moves in steps: keys [[t, value, seconds]] in time order
const glide = (keys, t, v0 = 0) => keys.reduce((v, [q, to, d = .35]) => t < q ? v : lerp(v, to, eio((t - q) / d)), v0);
const last = (keys, t, v0) => keys.reduce((v, [q, x]) => t >= q ? x : v, v0);

// ================================================================== 6 · seven rings. A bar on a bench with seven loops; a loop that is off hangs down in the tray under it
{
const X = i => (i - 3) * 1.08, OFF = -1.75;
F.QQ6 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 15, ask: 4, feats: ['brainteasers', 'logic_games', 'interview_questions'], music: 'heist*.5', cy: [800, 930, 616], y0: 990,
  cast: { c: ['s2 h:curly/ginger beard:ginger t:hoodie/slate l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 14: 'c:worry+shrug+look>cam', 15: 'c:smile+shrug+look>cam' },
  facts: [['2@7', 'lock', '7 rings', 'w'], ['3@first', 'ring 1', 'always free', 'g'], ['3@just', 'others: ring before', 'on', 'b'], ['3@all', 'earlier ones', 'off', 'n']],
  work: [['6@1', '1 ring: {g|1}', '6@That', '   2 rings: {g|2}'], ['9@5', '3 rings: {g|5}'], ['10@1', '1, 2, 5, 10, 21, 42'], ['11@double', '×2, ×2+1, ×2 ...', '12@plus', '  42×2+1']], answer: ['13@85', '85 moves'],
  set(s) {
    const w = (n, q, k) => s.wt(n, q, k);
    // the bench: two posts holding the bar, a tray under it for the rings that are off
    s.add(B(16, .3, 9, '#141414', 0, -4.6, 0), ...[-1, 1].flatMap(q => [R(.3, 4.0, .4, '#4a4a4a', q * 3.95, -3.3, -.5, .08), R(.3, .3, .9, '#6a6a6a', q * 3.95, -.15, -.15, .06)]), B(8.0, .12, 1.3, '#2c2c2c', 0, -2.45, -.1));
    s.add(rod([-4.05, 0, 0], [4.05, 0, 0], .11, '#d0d0d0', 16));
    const ring = N(7, i => { const mk = c => { const o = T(.56, .11, c, 0, 0, 0, 32); o.rotation.y = .98; s.add(o); return o; }; return { lit: mk('#9a9a9a'), hot: mk('#ffb838!'), dim: mk('#333333') }; });
    // every change of a ring: [time, on(1) or off(0)]
    const keys = N(7, () => []), set = (t, i, v) => keys[i - 1].push([t, v, .4]);
    set(w(3, 'take'), 1, 0); set(w(3, 'back') - .1, 1, 1); [1, 2, 3].forEach(i => set(w(3, 'all') + (i - 1) * .12, i, 0)); [1, 2, 3].forEach(i => set(s.u[3].s - .2, i, 1));
    set(w(6, 'move') - .15, 1, 0); set(w(6, 'With', 2) - .2, 1, 1); set(w(6, 'second') - .1, 2, 0); set(w(6, 'first', 2) - .1, 1, 0);
    set(s.u[6].s - .25, 1, 1); set(s.u[6].s - .25, 2, 1); set(w(7, 'take'), 1, 0); set(w(7, 'Then'), 3, 0);
    set(w(8, 'back') - .15, 1, 1); set(w(8, 'move') - .1, 2, 0); set(w(9, '5') - .35, 1, 0);
    [1, 2, 3].forEach(i => set(w(9, 'undo') + (i - 1) * .12, i, 1));
    N(7, i => set(w(13, '85') + .2 + i * .14, i + 1, 0));
    keys.forEach(a => a.sort((p, q) => p[0] - q[0]));
    const moves = [[s.u[5].s - .3, 0], [w(6, 'move'), 1], [w(6, 'With', 2) - .2, 0], [w(6, 'second') + .2, 1], [w(6, 'first', 2) + .2, 2], [s.u[6].s - .25, 0], [w(7, 'take') + .3, 1], [w(7, 'Then') + .3, 2], [w(8, 'back') + .15, 3], [w(8, 'move') + .2, 4], [w(9, '5') - .05, 5]];
    const nums = [1, 2, 5, 10, 21, 42].map(v => w(10, String(v)) - .08);
    s.my = { keys, moves, nums, v: (i, t) => glide(keys[i], t, 1) };
    // which rings are being talked about: amber; dim: not part of it
    s.my.look = (i, t) => { const n = i + 1, L = s.u;
      if (t >= s.gst) return 'lit';
      if (t >= L[12].s - .2) return 'lit';
      if (t >= L[11].s) return n === 7 ? 'hot' : n === 6 && t > w(12, '42') && t < w(12, 'plus') + .6 ? 'hot' : 'dim';
      if (t >= L[10].s) return n === 7 ? 'dim' : 'lit';
      if (t >= L[9].s) { const k = nums.filter(q => t >= q).length; return !k ? 'lit' : n === k ? 'hot' : n < k ? 'lit' : 'dim'; }
      if (t >= w(9, 'new')) { const extra = 3 + cl((t - w(9, 'new')) / 1.6) * 4; return n <= 3 ? 'lit' : n <= extra ? 'hot' : 'dim'; }
      if (t >= L[6].s - .25) return n > 3 ? 'dim' : (n === 3 && t < w(8, 'But')) ? 'hot' : (t >= w(8, 'But') && n === (t < w(8, 'move') - .1 ? 1 : 2)) ? 'hot' : 'lit';
      if (t >= L[5].s - .3) return n > (t < w(6, 'With', 2) - .2 ? 1 : 2) ? 'dim' : 'lit';
      if (t >= L[3].s - .2) return 'lit';
      if (t >= w(3, 'other')) return n === 5 ? 'hot' : 'lit';
      if (t >= w(3, 'take') - .2 && t < w(3, 'other')) return n === 1 ? 'hot' : 'lit';
      if (t >= w(2, '7') - .1 && t < w(2, '7') + 1.0) return t > w(2, '7') - .1 + i * .11 ? 'hot' : 'lit';
      return 'lit'; };
    s.sfx.push(...keys.flatMap((a, i) => a.map(([t, v]) => ({ n: v ? 'slideup' : 'slidedown', t, g: .18 }))).filter((e, i, a) => a.findIndex(o => abs(o.t - e.t) < .2) === i), ...nums.map(t => ({ n: 'pop', t, g: .3 })), { n: 'wrong', t: w(8, 'undoing'), g: .25 });
    const k0 = opening(s, 'OLD MISSION', 'Seven rings #6', 0, 0, 2.4, .9);
    const own = guest(s, 'c', { from: 'right', x: 540, y: 700, h: 235, yaw: -.08 });
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, -.6, 0], el: 0, h: 14.8, fov: 26 }, 1.4], [{ t: s.u[5].s - .82 }, { at: [0, -.2, 0], h: 16, fov: 26 }, .9], [{ t: s.u[13].s - .45 }, { at: [0, -1.7, 0], h: 15.2, fov: 26 }, .8]], .1);
    return t => { own(t); ring.forEach((o, i) => { const v = s.my.v(i, t), how = s.my.look(i, t);
      const dip = t > w(2, 'off') - .2 && t < w(2, 'off') + .9 ? .6 * sin(PI * cl((t - w(2, 'off') + .2 - i * .04) / .8)) : 0;
      const wig = t > w(3, 'off', 2) && t < s.u[3].s - .2 && i === 4 ? .22 * abs(sin((t - w(3, 'off', 2)) * 6)) : 0;
      for (const [k, m] of Object.entries(o)) { m.visible = k === how; m.position.set(X(i), lerp(OFF, 0, v) - dip - wig, 0); } }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my, L = s.u; if (t < 2.05) return;
    const u = P([.5, 0, 0])[0] - P([-.5, 0, 0])[0];
    // ring numbers under the tray
    N(7, i => { const p = P([X(i), -2.85, 0]), how = m.look(i, t); mono(g, String(i + 1), p[0], p[1], 58, how === 'hot' ? AM : how === 'dim' ? G2 : WH, 'center', cl((t - 2.05 - i * .08) / .25)); });
    const top = (str, col, q = 1, y = 2.25, z = 56) => k.tag(str, P([0, y, 0]), col, { z, k: q });
    const over = (i, str, col, q = 1, y = 1.05, z = 48, o = {}) => k.tag(str, P([X(i), y, 0]), col, { z, k: q, ...o });
    if (past('2@off') && !past(3)) top('get them all off', 'g', on('2@off', .3));
    // the rules, one at a time
    if (past('3@first') && !past('3@other')) over(0, past('3@back') ? 'back on' : 'off / on', 'g', on('3@first', .3), 1.05, 48, { al: 'left', dx: -60 });
    if (past('3@other') && !past(4)) { over(4, 'ring 5', 'g', on('3@other', .3)); if (past('3@just')) over(3, 'on', 'w', on('3@just', .3)); if (past('3@all')) over(1, 'all off', 'n', on('3@all', .3)); if (past('3@off#2')) top('now 5 can move', 'g', on('3@off#2', .3)); }
    // the move counter for 1, 2 and 3 rings
    if (past(6) && !past('9@new') && t >= L[5].s - .3) { const n = last(m.moves, t, 0), three = t >= L[6].s - .25, two = t >= at('6@With#2') - .2;
      top(`${three ? '3 rings' : two ? '2 rings' : '1 ring'}: ${n} ${n === 1 ? 'move' : 'moves'}`, past('9@5') ? 'g' : 'w', 1, 2.3, 62); }
    if (past('7@2') && !past('7@So')) over(1, 'on', 'w', on('7@2', .3));
    if (past('7@1') && !past('7@So')) over(0, 'off!', 'g', on('7@1', .3), 1.05, 48, { al: 'left', dx: -50 });
    if (past('8@back') && !past('8@So#2')) over(0, 'back on', 'g', on('8@back', .3), 1.05, 48, { al: 'left', dx: -60 });
    if (past('8@undoing') && !past(9)) over(0, 'undone!', 'g', on('8@undoing', .3), 1.05, 52, { al: 'left', dx: -60 });
    if (past('9@new') && !past(10)) top(past('9@undo') ? 'undo, again' : 'more rings', 'g', on('9@new', .3));
    // how many moves for 1, 2, 3 ... rings, each over its ring
    if (past(10) && t < L[12].s - .2) { const V = [1, 2, 5, 10, 21, 42];
      if (!past(11)) top('moves for 1, 2, 3 ... rings', 'w', on(10, .3), 2.3, 46);
      V.forEach((v, i) => { if (t >= m.nums[i]) over(i, String(v), i === m.nums.filter(q => t >= q).length - 1 && !past(11) ? 'g' : 'w', cl((t - m.nums[i]) / .25), 1.15, 54); });
      // the pattern: a hop from each number to the next
      const hops = [['11@double', '×2'], ['11@double#2', '×2+1'], ['11@double#3', '×2'], ['11@again', '×2+1'], ['11@again', '×2']];
      hops.forEach(([wd, txt], i) => { if (!past(wd)) return; const q = cl((t - at(wd) - (i === 4 ? .3 : 0)) / .35); if (q <= 0) return; const a = P([X(i), 1.55, 0]), b = P([X(i + 1), 1.55, 0]), h = i % 2 ? 90 : 40;
        k.pts(N(13, j => { const f = j / 12 * q; return [lerp(a[0], b[0], f), a[1] - h * sin(PI * f)]; }), i % 2 ? AM : G1, 6); k.tag(i === 1 && !past('11@add') ? '×2' : txt, [(a[0] + b[0]) / 2, a[1] - h - 32], i % 2 ? 'g' : 'n', { z: 40, k: q }); });
      if (past(12)) { const got = past('12@plus') ? '85' : past('12@doubled') ? '84' : '?'; over(6, got, 'g', on(12, .3), 1.15, 60);
        if (past('12@doubled')) { const a = P([X(5), 1.55, 0]), b = P([X(6), 1.55, 0]), q = on('12@doubled', .35); k.pts(N(13, j => { const f = j / 12 * q; return [lerp(a[0], b[0], f), a[1] - 90 * sin(PI * f)]; }), AM, 8); k.tag(past('12@plus') ? '×2+1' : '×2', [(a[0] + b[0]) / 2 - 20, a[1] - 122], 'g', { z: 44, k: q }); } } }
    if (past('13@85') && !past(14)) top('85 moves: all off', 'g', on('13@85', .3), 1.6, 60);
  },
  // the key he hasn't got: an empty dashed outline beside him
  over(k) {
    const { g, t, s, on, past } = k; if (!past('14@key') || t > s.u[14].e - .3) return; const q = on('14@key', .35), x = 830, y = 640;
    g.save(); g.globalAlpha *= q; g.lineCap = g.lineJoin = 'round'; for (const [c, w, d] of [[BG, 26, []], [AM, 12, [22, 20]]]) { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(d); g.beginPath(); g.arc(x - 70, y, 48, 0, TAU); g.moveTo(x - 22, y); g.lineTo(x + 130, y); g.lineTo(x + 130, y + 46); g.moveTo(x + 82, y); g.lineTo(x + 82, y + 34); g.stroke(); } g.restore(); k.tag('key?', [x + 20, y - 100], 'g', { z: 56, k: q });
  },
});
}

// ================================================================== 327 · even cables. Four boxes on a server wall, two cables in, two spare coils in the middle
{
const BOX = [[-1.85, 1.55], [1.85, 1.55], [-1.85, -1.55], [1.85, -1.55]], BW_ = 1.5, BH = 1.15;
// the end of a cable at a box, on the side that faces the other box
const port = (a, b) => { const [x, y] = BOX[a], [u, v] = BOX[b]; return [x + Math.sign(u - x) * (abs(u - x) > .1 ? (abs(v - y) > .1 ? .45 : BW_ / 2) : 0), y + Math.sign(v - y) * (abs(v - y) > .1 ? BH / 2 : 0), .2]; };
F.QQ327 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 78 }, n: 15, ask: 4, feats: ['logic_games', 'quant_puzzles', 'interview_questions'], music: 'lofi*.55', cy: [800, 930, 650], y0: 990,
  cast: { v: ['s5 h:parted/grey beard:grey t:shirt/white l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 14: 'v:think+hold+look>cam', 15: 'v:smile+hold+look>cam' },
  facts: [['2@4', 'boxes', '4', 'w'], ['2@joined', 'joined', '1–2, 3–4', 'w'], ['3@2', 'add', 'up to 2 cables', 'g'], ['3@twice', 'same pair twice', 'no', 'b']],
  work: [['6@1', 'now 1 each: {g|all odd}'], ['8@cable', '1 cable fixes only 2 of 4'], ['10@1', 'join 1–3', '11@2', ' and 2–4'], ['12@loop', 'one loop: {n|2 each, all even}']], answer: ['13@yes', 'Yes'],
  set(s) {
    const w = (n, q, k) => s.wt(n, q, k);
    // the server wall: a rack frame and rows of dim slots
    s.add(B(16, .3, 9, '#141414', 0, -5, 0), R(7.6, 6.2, .3, '#101010', 0, -3.1, -.6, .1), ...[-1, 1].map(q => R(.18, 6.2, .5, '#3c3c3c', q * 3.85, -3.1, -.45, .06)), ...N(9, i => B(7.3, .04, .04, '#1f1f1f', 0, -2.75 + i * .68, -.42)));
    const box = BOX.map(([x, y]) => { const mk = c => { const o = G(R(BW_, BH, .5, c, 0, -BH / 2, 0, .1), ...N(5, j => B(.14, .12, .06, '#050505', -.5 + j * .25, -BH / 2 + .1, .27)), S(.07, '#ffffff!', .55, BH / 2 - .17, .27, 1)); o.position.set(x, y, -.1); s.add(o); return o; }; return { plain: mk('#585858'), odd: mk('#c8861c') }; });
    const coil = [-.55, .55].map(x => { const o = G(T(.34, .055, '#ffb838!', 0, 0, .1, 28), T(.25, .045, '#ffb838!', 0, 0, .12, 28), R(.18, .26, .14, '#e8e8e8', .34, -.2, .14, .03)); o.position.set(x, 0, 0); s.add(o); return o; });
    const T_ = s.T_ = { has12: w(2, '1') - .1, has34: w(2, '3') - .1, dup: w(3, "can't"), d14: w(7, 'add') - .1, d42: w(7, 'even') - .1, undo: s.u[7].s - .3, fix: w(8, 'cable') - .15, unfix: s.u[8].s - .3, no12: w(9, '1') - .1, no34: w(9, '3') - .1, c13: w(10, 'Join') - .05, c24: w(11, 'join') - .05, loop: w(12, 'loop') - .2 };
    // every cable that is ever plugged in: [a, b, on from, until]
    s.my = { cables: [[0, 1, T_.has12, 1e9, '#d0d0d0'], [2, 3, T_.has34, 1e9, '#d0d0d0'], [0, 3, T_.d14, T_.undo, AM], [3, 1, T_.d42, T_.undo, AM], [0, 3, T_.fix, T_.unfix, AM], [0, 2, T_.c13, 1e9, AM], [1, 3, T_.c24, 1e9, AM]] };
    const D_ = .5; s.my.grow = (c, t) => eio((t - c[2]) / D_) * (1 - eio((t - c[3]) / .3));
    s.my.n = (i, t) => s.my.cables.filter(c => (c[0] === i || c[1] === i) && t >= c[2] + D_ && t < c[3]).length;
    s.sfx.push(...s.my.cables.map(c => ({ n: 'click', t: c[2] + D_, g: .55 })), { n: 'wrong', t: T_.dup + .5, g: .3 }, { n: 'wrong', t: T_.no12 + .4, g: .3 }, { n: 'wrong', t: T_.no34 + .4, g: .3 }, { n: 'ding', t: T_.c24 + .7, g: .5 }, { n: 'swish', t: T_.loop, g: .4 });
    const k0 = opening(s, 'AKUNA CAPITAL', 'Even cables #327', 0, 0, 2.4, .9);
    const own = guest(s, 'v', { from: 'right', x: 540, y: 690, h: 235, yaw: -.08 });
    // a loose cable end in his hand
    const tail = [[0, .02], [0, -.16], [.07, -.3], [.2, -.33], [.3, -.24], [.34, -.38], [.33, -.56]];
    const lead = G(R(.15, .24, .1, '#e8e8e8', 0, .02, 0, .02), B(.09, .1, .07, '#ffb838!', 0, .26, 0), ...tail.slice(1).map(([x, y], i) => rod([tail[i][0], tail[i][1], 0], [x, y, 0], .028, '#ffb838!'))); const arm = s.P.v.arms[1].grip; lead.in(arm); lead.rotation.x = -1.3;
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, 0], el: 0, h: 14.6, fov: 26 }, 1.4], [{ t: s.u[5].s - .82 }, { at: [0, 0, 0], h: 15.6, fov: 26 }, .9], [{ t: s.u[13].s - .45 }, { at: [0, -.4, 0], h: 15.6, fov: 26 }, .8]], .1);
    return t => { own(t);
      box.forEach((o, i) => { const n = s.my.n(i, t), amber = (t >= w(6, 'got') - .1 && t < s.gst && n % 2 === 1) || (t >= w(2, '4') && t < w(2, '4') + .9 && t > w(2, '4') + i * .12); o.odd.visible = amber; o.plain.visible = !amber; const pop = (t - w(2, '4') - i * .12) / .4; const e = pop > 0 && pop < 1 ? 1 + .12 * sin(PI * pop) : 1; o.odd.scale.setScalar(e); o.plain.scale.setScalar(e); });
      // a spare coil for each cable not used yet
      const used = s.my.cables.slice(2).filter(c => t >= c[2] && t < c[3]).length; const born = cl((t - w(3, '2') + .2) / .4);
      coil.forEach((o, i) => { const q = born * (i < used ? 0 : 1); o.visible = q > 0 && t < s.gst && !(t >= s.u[8].s && t < s.u[9].s); const pulse = (t > w(8, 'both') && t < w(8, 'both') + 1) || (t > w(3, '2') && t < w(3, '2') + .8) ? 1 + .2 * abs(sin((t - w(8, 'both')) * 7)) : 1; o.scale.setScalar(Math.max(.01, back(q)) * pulse); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my, T_ = s.T_; if (t < 2.05) return;
    const u = P([.5, 0, 0])[0] - P([-.5, 0, 0])[0], mid = P([0, 0, .2]);
    // the cables
    const loopOn = past('12@loop') && !past(13);
    m.cables.forEach((c, i) => { const q = m.grow(c, t); if (q <= 0) return; const a = P(port(c[0], c[1])), b = P(port(c[1], c[0])); const end = [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];
      const hot = c[4] === AM; k.seg(a[0], a[1], end[0], end[1], c[4], 16); for (const p of [a, end]) { g.beginPath(); g.arc(p[0], p[1], 15, 0, TAU); g.fillStyle = hot ? AM : WH; g.fill(); } });
    // box numbers, and the number of cables beside each box
    BOX.forEach(([x, y], i) => { const p = P([x, y + .08, .18]); mono(g, String(i + 1), p[0], p[1], u * .55, '#ffffff', 'center', cl((t - 2.05 - i * .1) / .25)); });
    if (past('4@even')) BOX.forEach(([x, y], i) => { const n = m.n(i, t), ask = !past(6), q = ask ? on('4@even', .3) : past(6) && !past('6@got') ? 0 : 1; if (past('4@even') && (past(5) && !past('6@got'))) return;
      const p = P([x + Math.sign(x) * 1.3, y, 0]); k.tag(ask ? '?' : String(n), p, ask ? 'w' : n % 2 ? 'g' : 'n', { z: 72, k: q }); });
    const say_ = (str, col, q = 1, y = 2.5, z = 50) => k.tag(str, P([0, y, 0]), col, { z, k: q });
    const ghost = (a, b, bow, wd, q) => { const A = P(port(a, b)), B_ = P(port(b, a)); const pts = N(17, j => { const f = j / 16 * cl(q * 1.6); return [lerp(A[0], B_[0], f), lerp(A[1], B_[1], f) + bow * u * sin(PI * f)]; }); k.pts(pts, AM, 10, { dash: [18, 18] }); if (q > .6) k.cross((A[0] + B_[0]) / 2, (A[1] + B_[1]) / 2 + bow * u, 34, 'r', cl((q - .6) / .4)); };
    if (past('3@twice') === false && t >= T_.dup && !past(4)) ghost(0, 1, .7, 1, cl((t - T_.dup) / .9));
    if (past('3@twice') && !past(4)) ghost(0, 1, .7, 1, 1);
    if (past('3@2') && t < T_.dup) say_('2 spare cables', 'g', on('3@2', .3));
    if (past('4@even') && !past(5)) say_('all even?', 'g', on('4@even', .3));
    if (past('6@odd') && !past(7)) say_('all odd', 'g', on('6@odd', .3));
    if (past('7@2') && !past('7@add')) say_('1 cable, 2 ends', 'w', on('7@2', .3));
    if (past('7@odd') && !past('7@even')) say_('odd 1 → even 2', 'n', on('7@odd', .3));
    if (past('7@even#2') && !past(8)) say_('even 2 → odd 3', 'g', on('7@even#2', .3));
    if (past('8@4') && !past('8@cable')) say_('4 odd boxes', 'g', on('8@4', .3));
    if (past('8@2') && !past('8@So#2')) say_('2 still odd', 'g', on('8@2', .3));
    if (past('8@both') && !past(9)) say_('need both cables', 'n', on('8@both', .3));
    if (past(9) && !past(10)) { if (t >= T_.no12) ghost(0, 1, .7, 1, cl((t - T_.no12) / .7)); if (t >= T_.no34) ghost(2, 3, -.7, 1, cl((t - T_.no34) / .7));
      say_(past('9@3') ? '3–4: taken' : past('9@1') ? '1–2: taken' : 'pair them up', 'g', on(9, .3)); }
    if (past('10@across') && !past(12)) say_(past('11@2') ? '2 and 4: 2 each' : past('10@2') ? '1 and 3: 2 each' : 'go across', 'n', on('10@across', .3));
    // round the loop 1 → 2 → 4 → 3
    if (loopOn) { const R_ = [0, 1, 3, 2], path = R_.flatMap((a, i) => { const b = R_[(i + 1) % 4]; return [port(a, b), port(b, a)]; }).map(P), len = path.map((p, i) => Math.hypot(path[(i + 1) % 8][0] - p[0], path[(i + 1) % 8][1] - p[1])), tot = len.reduce((a, b) => a + b, 0);
      if (!past('12@cable')) { let d = ((t - T_.loop) * tot / 2.2) % tot, i = 0; while (i < 7 && d > len[i]) d -= len[i++]; const f = cl(d / len[i]), a = path[i], b = path[(i + 1) % 8]; g.beginPath(); g.arc(lerp(a[0], b[0], f), lerp(a[1], b[1], f), 27, 0, TAU); g.fillStyle = '#ffffff'; g.fill(); }
      say_(past('12@cable') ? 'at every box: in + out' : 'one big loop', 'g', on('12@loop', .3), 2.5, 48);
      // at box 2: one cable comes in, one goes out
      if (past('12@cable')) { const a = P(port(0, 1)), b = P(port(1, 0)), c = P(port(1, 3)), d = P(port(3, 1)); const inQ = on('12@in', .4), outQ = on('12@out', .4);
        k.arrow(a[0], a[1], b[0], b[1], WH, 14, { k: Math.max(.05, inQ), h: 46 }); if (inQ > 0) k.tag('in', [(a[0] + b[0]) / 2, a[1] - 62], 'w', { z: 52, k: inQ });
        if (outQ > 0) { k.arrow(c[0], c[1], d[0], d[1], WH, 14, { k: outQ, h: 46 }); k.tag('out', [c[0] - 85, (c[1] + d[1]) / 2], 'w', { z: 52, k: outQ }); } } }
    if (past('13@yes') && !past(14)) say_('all even', 'n', on('13@yes', .3), 2.5, 56);
  },
});
}

// ================================================================== 81 · one free road. A network map: S on the left, T on the right, a boost that can sit on one cable
{
const NODE = { S: [-3.05, 0], A: [0, 2.1], B: [-1.45, -1.75], C: [1.45, -1.75], T: [3.05, 0] };
// cable: ends, seconds, where its number sits (share of the way, then pixels across and down)
const CAB = { SA: ['S', 'A', 4, .5, -48, -42], AT: ['A', 'T', 20, .5, 58, -42], SB: ['S', 'B', 9, .5, -52, 34], BC: ['B', 'C', 2, .5, 0, 50], CT: ['C', 'T', 7, .5, 52, 34], BT: ['B', 'T', 12, .3, -26, -46], AC: ['A', 'C', 8, .34, -52, 0] };
const KEYS = Object.keys(CAB), LOW = ['SB', 'BC', 'CT'], HIGH = ['SA', 'AT'];
F.QQ81 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 15, ask: 4, feats: ['quant_puzzles', 'interview_questions', 'timed_oa_prep'], music: 'techno*.45', cy: [800, 930, 650], y0: 990,
  cast: { m: ['s1 h:side/blond t:suit/slate l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 14: 'm:flat+hold+look>cam', 15: 'm:smile+hold+look>cam' },
  facts: [['2@seconds', 'numbers', 'seconds per cable', 'w'], ['3@boost', 'boost', '1 cable', 'g'], ['3@no', 'boosted takes', '0 seconds', 'b']],
  work: [['6@18', 'no boost: 9+2+7 = 18'], ['7@9#2', 'boost the 9: {b|9 seconds}'], ['9@24', 'top way: 4+20 = 24'], ['10@gone', 'boost the 20: {g|4 seconds}']], answer: ['13@4', '4 seconds'],
  set(s) {
    const w = (n, q, k) => s.wt(n, q, k);
    s.add(B(16, .3, 9, '#141414', 0, -5, 0), ...N(17, i => B(.02, 7.4, .02, '#151515', -4 + i * .5, -3.6, -.9)), ...N(15, i => B(8, .02, .02, '#151515', 0, -3.6 + i * .5, -.9)));
    const node = {}; for (const [n, [x, y]] of Object.entries(NODE)) { const o = G(R(.92, .92, .4, '#4a4a4a', 0, -.46, 0, .16), T(.56, .035, '#9a9a9a', 0, 0, .1, 32)); o.position.set(x, y, -.15); s.add(o); node[n] = o; }
    // the boost: a lightning bolt that travels to the cable it is used on
    const bolt = G(poly([[.08, .48], [-.26, -.04], [-.03, -.04], [-.12, -.48], [.27, .09], [.03, .09], [.2, .48]], .14, '#ffb838!')); s.add(bolt);
    const tagW = key => { const [a, b, , f, dx, dy] = CAB[key]; return [lerp(NODE[a][0], NODE[b][0], f) + dx / 128, lerp(NODE[a][1], NODE[b][1], f) - dy / 128]; };
    const beside = (key, side) => { const [x, y] = tagW(key); return [x + side[0], y + side[1]]; };
    const HOME = [-2.55, 2.15];
    // where the boost is: [time, place, cable it is working on]
    const at = [[0, HOME, null], [w(3, 'use') - .1, beside('AC', [-.55, -.15]), 'AC'], [w(3, 'time') + .7, HOME, null], [w(7, 'boost') - .1, beside('SB', [-.45, -.5]), 'SB'], [s.u[7].s + .2, HOME, null], [w(8, 'got') , beside('BT', [-.1, .65]), null], [w(8, 'everything') - .1, beside('AC', [-.6, 0]), null], [w(8, 'changes') + .4, HOME, null], [w(10, 'boost') - .1, beside('AT', [.3, .62]), 'AT']];
    const D_ = .55; const pos = t => at.reduce((v, [q, p]) => t < q ? v : [lerp(v[0], p[0], eio((t - q) / D_)), lerp(v[1], p[1], eio((t - q) / D_))], HOME);
    s.my = { pos, on: t => at.reduce((v, [q, , key]) => t >= q + D_ * .8 ? key : v, null), born: w(3, 'boost') - .2, at };
    s.sfx.push(...at.slice(1).map(a => ({ n: 'swish', t: a[0], g: .3 })), { n: 'ding', t: w(10, 'gone'), g: .5 }, ...[w(6, '9'), w(6, '2'), w(6, '7'), w(9, '4'), w(9, '20')].map(t => ({ n: 'tick', t, g: .4 })), { n: 'whoosh', t: w(10, 'gone') + .1, g: .4 });
    const k0 = opening(s, 'SQUAREPOINT CAPITAL', 'One free road #81', 0, 0, 2.4, .94);
    const own = guest(s, 'm', { from: 'right', x: 540, y: 690, h: 235, yaw: -.08 });
    const env = G(R(.46, .3, .06, '#e8e8e8', 0, -.1, 0, .02), rod([-.22, .19, .045], [0, .03, .045], .012, '#222222'), rod([.22, .19, .045], [0, .03, .045], .012, '#222222'), S(.05, '#ffb838!', 0, .03, .05, 1)); const arm = s.P.m.arms[1].grip; env.in(arm); env.rotation.x = -1.3;
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, -.1, 0], el: 0, h: 15.8, fov: 26 }, 1.4], [{ t: s.u[5].s - .82 }, { at: [0, -.1, 0], h: 16, fov: 26 }, .9], [{ t: s.u[13].s - .45 }, { at: [0, -.45, 0], h: 16, fov: 26 }, .8]], .1);
    return t => { own(t); const p = pos(t), q = cl((t - s.my.born) / .4); bolt.visible = q > 0 && t < s.gst; bolt.position.set(p[0], p[1], .35); bolt.scale.setScalar(Math.max(.01, back(q)) * (1 + .06 * sin(t * 6)));
      const hop = (t - w(2, 'T') + .1) / .5; node.T.scale.setScalar(hop > 0 && hop < 1 ? 1 + .25 * sin(PI * hop) : 1); const hs_ = (t - w(2, 'S') + .1) / .5; node.S.scale.setScalar(hs_ > 0 && hs_ < 1 ? 1 + .25 * sin(PI * hs_) : 1); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = P([.5, 0, 0])[0] - P([-.5, 0, 0])[0], N_ = n => P([...NODE[n], .1]), boosted = m.on(t);
    // which cables are being talked about
    let hot = [], dim = false;
    if (past('3@use') && !past('3@time+.7')) hot = ['AC'];
    if (past('6@along') && !past(7)) { hot = LOW; dim = true; }
    if (past(7) && !past(8)) { hot = past('7@slowest') ? ['SB'] : LOW; dim = true; }
    if (past('9@really') && !past(11)) { hot = past('10@20') ? ['AT'] : HIGH; dim = true; }
    if (past(11) && !past(12)) { hot = HIGH; dim = true; }
    if (past(12) && !past(14)) { hot = HIGH; dim = true; }
    const ends = key => { const [a, b] = CAB[key], p = N_(a), q = N_(b), L = Math.hypot(q[0] - p[0], q[1] - p[1]), c = u * .6 / L; return [[lerp(p[0], q[0], c), lerp(p[1], q[1], c)], [lerp(q[0], p[0], c), lerp(q[1], p[1], c)]]; };
    // the long diagonal first, so the other one passes over it like a bridge
    ['BT', 'AC', 'SA', 'AT', 'SB', 'BC', 'CT'].forEach((key, i) => { const [a, b] = ends(key), h = hot.includes(key), col = h ? AM : dim ? '#1f6b43' : G1, q = cl((t - 2.05 - i * .05) / .3);
      if (key === 'AC') { // a little bridge where it crosses the other cable
        const [c, d] = ends('BT'), den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), f = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den, L = Math.hypot(b[0] - a[0], b[1] - a[1]), r = 40, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f);
        const pts = [a, ...N(13, j => { const th = PI * j / 12; return [x - ux * r * cos(th) + uy * r * sin(th), y - uy * r * cos(th) - ux * r * sin(th)]; }), b]; k.pts(pts, col, h ? 17 : 10, { a: q, casing: BG }); }
      else k.seg(a[0], a[1], b[0], b[1], col, h ? 17 : 10, { a: q }); });
    for (const [n, [x, y]] of Object.entries(NODE)) { const p = P([x, y, .12]); mono(g, n, p[0], p[1], u * .56, '#ffffff', 'center', cl((t - 2.05) / .25)); }
    // the seconds on each cable
    const qw = past('2@seconds') ? 1 : 0;
    KEYS.forEach((key, i) => { const [a, b, sec, f, dx, dy] = CAB[key], p = N_(a), r = N_(b), h = hot.includes(key), free = boosted === key;
      const born = cl((t - at('2@numbers') - i * .09) / .25); if (born <= 0) return; k.tag(free ? '0' : String(sec), [lerp(p[0], r[0], f) + dx, lerp(p[1], r[1], f) + dy], free ? 'n' : h ? 'g' : dim ? 's' : 'w', { z: h || free ? 62 : 50, k: born }); });
    const say_ = (str, col, q = 1, y = -2.65, z = 48) => k.tag(str, P([0, y, 0]), col, { z, k: q });
    const time = (str, col, q = 1) => k.tag(str, P([-.45, .3, 0]), col, { z: 60, k: q });
    // the message: an envelope running along a route, faster where a cable is boosted
    const send = (route, t0, dur, free) => { if (t < t0) return; const w_ = route.map(key => free === key ? .25 : Math.max(2, CAB[key][2])), tot = w_.reduce((a, b) => a + b, 0); let d = cl((t - t0) / dur) * tot, i = 0; while (i < route.length - 1 && d > w_[i]) d -= w_[i++]; const f = cl(d / w_[i]), a = N_(CAB[route[i]][0]), b = N_(CAB[route[i]][1]), x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f);
      if (d >= w_[i] && i === route.length - 1) return; g.save(); g.fillStyle = WH; g.strokeStyle = BG; g.lineWidth = 6; g.beginPath(); g.rect(x - 36, y - 25, 72, 50); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x - 36, y - 25); g.lineTo(x, y + 4); g.lineTo(x + 36, y - 25); g.stroke(); g.restore(); };
    if (past('2@message') && !past('2@numbers')) send(['SB', 'BC', 'CT'], at('2@message'), 3.2);
    if (past('2@seconds') && !past(3)) say_('seconds per cable', 'w', on('2@seconds', .3));
    if (past('3@boost') && !past('3@use')) say_('1 boost', 'g', on('3@boost', .3));
    if (past('3@use') && !past(4)) say_(past('3@no') ? 'boosted: 0 seconds' : 'use it on 1 cable', past('3@no') ? 'n' : 'g', on('3@use', .3));
    if (past(6) && !past(7)) { say_(past('6@along') ? 'along the bottom' : 'no boost', 'w', 1);
      if (past('6@along')) send(LOW, at('6@along'), at('6@18') - at('6@along'));
      if (past('6@9')) time(past('6@18') ? '= 18 s' : past('6@7') ? '9+2+7' : past('6@2') ? '9+2' : '9', past('6@18') ? 'g' : 'w'); }
    if (past(7) && !past(8)) { if (past('7@now')) { send(LOW, at('7@now'), 1.6, 'SB'); time(past('7@9#2') ? '9 s' : '...', 'g'); say_('18 − 9 = 9', 'n', on('7@9#2', .3)); } else say_('boost the slowest', 'g', on('7@boost', .3)); }
    if (past(8) && !past(9) && past('8@everything')) say_('start again', 'g', on('8@everything', .3));
    if (past(9) && !past(10)) { say_('the bad route', 'g', on('9@bad', .3)); if (past('9@4')) time(past('9@24') ? '= 24 s' : past('9@20') ? '4+20' : '4', past('9@24') ? 'g' : 'w'); if (past('9@S')) send(HIGH, at('9@S'), at('10@gone') - at('9@S') + 1.5); }
    if (past(10) && !past(11)) { say_(past('10@gone') ? 'the 20 is gone' : 'boost the 20', 'g', 1); time(past('10@gone') ? '4+0' : '4+20', past('10@gone') ? 'n' : 'w'); }
    if (past(11) && !past(12)) { send(HIGH, at(11), at('11@4') - at(11) + .3, 'AT'); time(past('11@4') ? '4 s' : '4+0', 'n'); say_('S → A → T', 'g', on(11, .3)); }
    if (past(12) && !past(13)) { time('4 s', 'n'); say_(past('12@1') ? 'only 1 slow cable' : past('12@Look') ? 'look again' : 'best route: not this', 'g', on(12, .3));
      if (!past('12@Look')) { LOW.forEach(key => { const [a, b] = ends(key); k.seg(a[0], a[1], b[0], b[1], WH, 14); }); const p = P([-2.95, -1.55, 0]); k.cross(p[0], p[1], 42, 'r', on('12@fix', .4)); } }
    if (past(13) && !past(14)) { time('4 s', 'n'); send(HIGH, at(13), 1.4, 'AT'); }
  },
});
}
export default F;
