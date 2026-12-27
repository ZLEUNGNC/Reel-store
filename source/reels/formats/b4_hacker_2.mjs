// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const sign0 = (firm, title, lw = .8) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 });
// the sign at the start: camera keys for orbit
const opening = (s, firm, title, x, y, z, lw) => { intro(s, sign0(firm, title, lw), x, y, z, { up: 9, t0: 1.15 }); return [{ t: 0 }, { at: [x, y, z], h: 7.3, fov: 30 }, 0]; };
const com = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ',');
const base = { look: LOOK, post: hacker, mood: 'nightin' };
// ================================================================== 455 · dead batteries. A camp table at night, seen from above. Batteries 0 1 2 = first group, 3 4 5 = second, 6 7 = third
{
const BR = .34, RING = N(8, i => { const a = -PI / 2 + (i + .5) * TAU / 8; return [2.3 * cos(a), .75 + 2.05 * sin(a)]; });
const GRP = [[-1.65, -.7], [-2.5, .6], [-.8, .6], [1.65, -.7], [.8, .6], [2.5, .6], [-.7, 1.95], [.7, 1.95]];
const EDGE = [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [6, 7]], ALL = N(8, i => i).flatMap(i => N(7 - i, j => [i, i + 1 + j]));
const SLOT = [[-.62, 1.34, -2.55], [.42, 1.34, -2.55]], GOOD = [1, 2, 4, 7];
F.QQ455 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 70 }, n: 13, ask: 4, feats: ['quant_puzzles', 'logic_games', 'interview_questions'], music: 'quirky*.5', cy: [800, 950, 655], y0: 950,
  cast: { o: ['s3 h:bob/dark t:hoodie/slate l:navy f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'o:smug+hold+look>cam', 13: 'o:happy+hold+look>cam' },
  facts: [['2@8', 'batteries', '4 good, 4 dead', 'g'], ['3@2', 'torch takes', '2', 'b'], ['3@both', 'light needs', '2 good', 'n']],
  work: [['6@28', '{b|28} pairs: too many'], ['7@Split', '3 + 3 + 2', '8@least', ': one has {n|2 good}'], ['9@3', '3', '9@3#2', ' + 3', '9@1', ' + 1', '9@7', ' = {g|7 goes}'], ['10@6', '{r|6} goes can still miss']], answer: ['11@7', '7 goes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the camp: a plank table, a tent behind, a few stars
    s.add(B(12, .3, 11, '#202020', 0, -.3, .2), ...N(10, i => B(.03, .01, 11, '#121212', -5.4 + i * 1.2, .002, .2)));
    s.add(poly([[-2.6, 0], [2.6, 0], [0, 3.1]], .3, '#2c2c2c', -2.7, -.2, -6.6), poly([[-.7, 0], [.7, 0], [0, 2.2]], .1, '#050505', -2.7, -.2, -6.35), ...N(26, i => { const r = rng('st455' + i); return S(.035, '#888888!', -5 + r() * 10, 1.2 + r() * 4.5, -7, 0); }));
    // the torch, lying across the table with its battery slot open on top
    const torch = G(C(.62, .62, 3.0, '#5c5c5c', 0, -1.5, 0, 28)); torch.rotation.z = -PI / 2; torch.position.set(-.15, .66, -2.55);
    const head = G(C(.98, .66, .85, '#8a8a8a', 0, 0, 0, 32)); head.rotation.z = -PI / 2; head.position.set(1.3, .66, -2.55);
    const lens = C(.82, .82, .06, '#1c1c1c', 0, 0, 0, 32), lit = C(.82, .82, .07, '#ffb838!', 0, 0, 0, 32); for (const m of [lens, lit]) { m.rotation.z = -PI / 2; m.position.set(2.14, .66, -2.55); }
    s.add(torch, head, lens, lit, B(2.15, .06, .8, '#050505', -.1, 1.25, -2.55), B(.7, .16, .5, '#a8a8a8', -.9, 1.22, -1.98));
    const cell = () => { const dull = G(C(BR, BR, .86, '#777777', 0, 0, 0, 24), C(BR + .012, BR + .012, .24, '#303030', 0, .5, 0, 24)), good = G(C(BR, BR, .86, '#ffb838', 0, 0, 0, 24), C(BR + .012, BR + .012, .24, '#ffd060!', 0, .5, 0, 24)); const o = G(dull, good, C(.13, .13, .14, '#dddddd', 0, .86, 0, 16)); o.d = dull; o.g = good; return o; };
    const bat = N(8, () => { const o = cell(); s.add(o); return o; }); const trays = [[-1.65, .07, 2.55, 2.35], [1.65, .07, 2.55, 2.35], [0, 1.97, 2.5, 1.0]].map(([x, z, wd, dp]) => { const o = G(B(wd, .06, dp, '#0b0b0b'), ...[-1, 1].map(q => B(wd, .1, .09, '#909090', 0, 0, q * dp / 2)), ...[-1, 1].map(q => B(.09, .1, dp, '#909090', q * wd / 2, 0, 0))).at(x, 0, z); s.add(o); return o; });
    const balls = N(4, () => { const b = S(.3, '#ffb838!', 0, 0, 0, 2); s.add(b); return b; });
    const k0 = opening(s, 'FIVE RINGS', 'Dead batteries #455', 0, 2.2, 1.5, .9);
    const T_ = s.T_ = { good: w(2, '4') - .05, dead: w(2, '4#2') - .05, same: w(2, 'look') - .1, t1: w(3, '2') - .15, fail: w(3, 'only'), swap: w(3, 'both') - .35, back: w(4) - .45, split: w(7, 'Split') - .1, last: w(11, '7') - .2, q: w(12) - .7 };
    // the two tries while the rules are told, and the winning go at the end
    const inTorch = [{ i: 0, k: 0, a: T_.t1, b: T_.back }, { i: 5, k: 1, a: T_.t1 + .2, b: T_.swap }, { i: 2, k: 1, a: T_.swap + .2, b: T_.back + .1 }, { i: 1, k: 0, a: T_.last, b: 1e9 }, { i: 2, k: 1, a: T_.last + .15, b: 1e9 }];
    s.lit = t => (t > T_.swap + .65 && t < T_.back) || t > T_.last + .65;
    s.spot = (i, t) => { const k = eio((t - T_.split - i * .06) / .8), x = lerp(RING[i][0], GRP[i][0], k), z = lerp(RING[i][1], GRP[i][1], k); let p = [x, .06, z], lie = 0, sh = 0;
      for (const e of inTorch) if (e.i === i) { const q = eio((t - e.a) / .45) * (1 - eio((t - e.b) / .4)); if (q > 0) { p = [lerp(p[0], SLOT[e.k][0] + .43, q), lerp(p[1], SLOT[e.k][1] + .1, q) + 1.5 * sin(PI * q), lerp(p[2], SLOT[e.k][2], q)]; lie = q; } }
      const sm = (t - T_.same) / 1.0; if (sm > 0 && sm < 1) { sh = sin(PI * sm); p[1] += sh * (i % 2 ? .9 : .3); p[0] += (i % 2 ? -1 : 1) * sh * .5; } return [p, lie]; };
    s.sfx.push({ n: 'click', t: T_.t1 + .5, g: .6 }, { n: 'wrong', t: T_.fail + .2, g: .35 }, { n: 'ding', t: T_.swap + .65, g: .5 }, { n: 'swish', t: T_.same, g: .4 }, { n: 'swish', t: T_.split, g: .4 }, ...N(4, i => ({ n: 'pop', t: w(8, '4') + i * .25 + .3, g: .35 })), ...['9@3', '9@3#2', '9@1'].map(q => ({ n: 'click', t: s.wt(9, q.slice(2).split('#')[0], +(q.split('#')[1] || 1)), g: .5 })), { n: 'click', t: T_.last + .5, g: .6 }, { n: 'ding', t: T_.last + .7, g: .6 });
    const own = guest(s, 'o', { from: 'right', x: 640, y: 600, h: 250, yaw: -.12 });
    const rem = G(R(.2, .56, .07, '#d8d8d8', 0, -.2, 0, .03), ...N(9, i => C(.022, .022, .03, '#111111', -.05 + (i % 3) * .05, .2 - Math.floor(i / 3) * .08, .045, 8).rx(PI / 2)), S(.04, '#ffb838!', 0, .3, .045, 1)); const arm = s.P.o.arms[1].grip; rem.in(arm); rem.rotation.x = -1.3;
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, .5, .1], el: 44, h: 13.2, fov: 30 }, 1.4], ['4+-.4', { at: [0, .5, .1], el: 48, h: 13.6, fov: 30 }, 1], ['6+-.8', { at: [0, .4, .1], el: 56, h: 14.6, fov: 30 }, 1.2], [{ t: T_.last - .1 }, { at: [0, .5, .1], el: 50, h: 14.6, fov: 30 }, .9]], .2);
    return t => { own(t); const on = s.lit(t); lit.visible = on; lens.visible = !on; const split = eio((t - T_.split - .3) / .5);
      const gone = t >= s.gst; bat.forEach((o, i) => { const [p, lie] = s.spot(i, t); o.visible = !gone; o.position.set(...p); o.rotation.z = lie * PI / 2; const bounce = (t - w(2, '8') - i * .08) / .35; if (bounce > 0 && bounce < 1) o.position.y += .5 * sin(PI * bounce);
        const g1 = GOOD.includes(i) && t > T_.good && t < T_.same + .3, g2 = [0, 3, 6, 7].includes(i) && t > w(10, 'pick') + [0, 3, 6, 7].indexOf(i) * .18 && t < T_.last - .2, g3 = (i === 1 || i === 2) && t > T_.last; o.g.visible = g1 || g2 || g3 || (t > T_.swap + .5 && t < T_.back && (i === 0 || i === 2)) || (t > T_.t1 + .5 && t < T_.swap && i === 0); o.d.visible = !o.g.visible; });
      trays.forEach((o, i) => { o.visible = split > 0 && !gone; o.scale.setScalar(Math.max(.01, back(split))); });
      // four good ones dropped into three groups: one each, and the fourth has to double up
      balls.forEach((b, i) => { const at = w(8, '4') + i * .28 + (i === 3 ? Math.max(0, w(8, '2') - w(8, '4') - .84) : 0), q = cl((t - at) / .4), x = [-2.0, 1.65, 0, -1.3][i], z = [.2, .2, 1.95, .2][i], away = eio((t - w(9) + .1) / .3); b.visible = q > 0 && away < 1; b.position.set(x, lerp(5, 1.55, eo(q)) + 3 * away, z); b.scale.setScalar(1 - away); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_; const top = i => { const [p] = s.spot(i, t); return [p[0], p[1] + 1.05, p[2]]; };
    // good and dead, then all the same again
    if (past('2@4') && t < T_.same + .2) N(8, i => { const good = GOOD.includes(i); if (!good && t < T_.dead) return; const p = P(top(i)); if (good) k.tick(p[0], p[1] - 34, 26, 'g', on('2@4', .3), 13); else k.cross(p[0], p[1] - 34, 22, 'w', cl((t - T_.dead) / .3), 11); });
    if (past('2@look') && !past('3@2')) N(8, i => mono(g, '?', ...P(top(i)).slice(0, 2).map((v, j) => j ? v - 34 : v), 60, WH, 'center', on('2@look', .4)));
    if (t > T_.fail + .15 && t < T_.swap) { const p = P([1.0, 2.4, -2.5]); k.tag('no light', [p[0], p[1]], 'w', { z: 52, k: cl((t - T_.fail - .15) / .25) }); }
    // rays when the torch comes on
    if (s.lit(t)) { const c = P([2.25, .66, -2.55]), q = cl((t - (past('11@7') ? T_.last : T_.swap) - .65) / .3); for (let j = -3; j <= 3; j++) { const a = j * .34 - .25, r0 = 120, r1 = 120 + 130 * q * (1 + .08 * sin(t * 6 + j)); k.seg(c[0] + r0 * cos(a) - 30, c[1] + r0 * sin(a), c[0] + r1 * cos(a) - 30, c[1] + r1 * sin(a), AM, 14); } }
    const edge = (i, j, col, lw, q = 1, o) => k.line([s.spot(i, t)[0][0], .25, s.spot(i, t)[0][2]], [s.spot(j, t)[0][0], .25, s.spot(j, t)[0][2]], col, lw, { k: q, ...o });
    // all 28 pairs
    if (past('6@28') && !past(7)) { const a = 1 - .85 * on('6@need', .5); ALL.forEach(([i, j], n) => edge(i, j, G1, 6, cl((t - at('6@28') - n * .022) / .25), { a })); k.tag('28 pairs', P([0, .2, .5]), 'b', { z: 72, k: on('6@28', .3) }); }
    // the groups: how many in each, then every pair inside one
    if (past(7)) { const sizes = [['7@3', [-1.65, 0, -1.55]], ['7@3#2', [1.65, 0, -1.55]], ['7@2', [0, 1.5, 1.6]]]; if (!past('9@3')) sizes.forEach(([wd, p], i) => { if (past(wd)) k.tag(i === 2 ? '2' : '3', P(p), 'w', { z: 70, k: on(wd, .3) }); }); }
    if (past('8@2') && !past(9)) k.tag('2 good', P([-2.35, .1, 2.0]), 'g', { z: 52, k: on('8@2', .3) });
    if (past('9@3')) { const six = past('10@6') && t < T_.last - .2, end = past(12);
      EDGE.forEach(([i, j], n) => { const wd = n < 3 ? '9@3' : n < 6 ? '9@3#2' : '9@1', q = cl((t - at(wd) - (n % 3) * .14) / .25); if (q <= 0 || end) return; if (past('11@7') && n !== 1) return edge(i, j, G2, 7, 1, { a: .6 }); if (six && n === 6) return edge(i, j, '#58b985', 6, 1, { dash: [6, 22] }); edge(i, j, past('11@7') ? AM : WH, 10, q);
        if (six && past('10@never')) { const a = P(top(i).map((v, c) => c === 1 ? .25 : v)), b = P(top(j).map((v, c) => c === 1 ? .25 : v)); k.cross((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 22, 'w', cl((t - at('10@never') - n * .12) / .25), 11); } });
      if (!past('10@6')) [['9@3', [-1.65, 0, -1.55], '3'], ['9@3#2', [1.65, 0, -1.55], '3'], ['9@1', [0, 1.5, 1.6], '1']].forEach(([wd, p, n]) => { if (past(wd)) k.tag(n + (n === '1' ? ' go' : ' goes'), P(p), 'g', { z: 62, k: on(wd, .3) }); });
      if (past('9@7') && !past('10@6')) k.tag('7', P([0, .5, -2.4]), 'g', { z: 130, k: on('9@7', .3) });
      if (six) { k.tag('6 goes', P([0, 0, -1.4]), 'w', { z: 62, k: on('10@6', .3) }); if (past('10@never')) k.tag('still dark', P([0, 1.5, 1.6]), 'g', { z: 58, k: on('10@never', .3) }); } }
    if (past('11@7') && !past(12)) k.tag('light!', P([-1.6, .5, -2.5]), 'g', { z: 66, k: cl((t - T_.last - .7) / .3) });
  },
});
}
// ================================================================== 40 · two missing bulbs. A marquee board on a roof at night. Under it, two squares built of tiles (one tile = 5 x 5) and a rail with two pointers
{
const CELL = .56, BY = 3.9, bx = n => ((n - 1) % 10 - 4.5) * CELL, by = n => BY + (4.5 - Math.floor((n - 1) / 10)) * CELL, SOCK = [[-3.4, BY], [3.4, BY]];
const TS = .42, SQ_Y = -2.15, LX0 = -3.05, RX0 = .65, RAIL = -2.6, rx = v => (v - 25) * .5;
F.QQ40 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 13, ask: 4, feats: ['mental_maths', 'quant_puzzles', 'timed_oa_prep'], music: 'funk*.45', cy: [820, 960, 640], y0: 980,
  cast: { v: ['s4 h:crop/brown t:vest/white l:navy f:black hat:hard/yellow beard:ginger nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'v:happy+hold+look>cam', 13: 'v:smile+hold+look>cam' },
  facts: [['2@100', 'bulbs', '1 to 100', 'w'], ['3@5,000', 'sum', '5,000', 'g'], ['3@337,050', 'squares', '337,050', 'b']],
  work: [['6@50', 'gone: sum {g|50}', '7@1,300', ', squares {b|1,300}'], ['8@1,250', '25² + 25² = 1,250 ', '8@short', '{r|(50 short)}'], ['9@twice', 'apart by 5: +5×5, {n|twice}'], ['10@25', '25 − 5', '10@25#2', ' and 25 + 5']], answer: ['11@20', '20 and 30'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the roof: legs, the city far off
    const roof = G(); s.add(roof); roof.add(B(14, .3, 4, '#1c1c1c', 0, -4.2, 0), ...[-2.4, 2.4].map(x => B(.18, 5.2, .18, '#444444', x, -3.9, -.75)), ...N(14, i => { const r = rng('c40' + i), h = 1.5 + r() * 3; return B(.9, h, .3, '#121212', -7 + i * 1.05, -4.2, -3.5); }), ...N(30, i => { const r = rng('w40' + i); return B(.1, .14, .02, '#6a6a6a!', -6.5 + r() * 13, -3.8 + r() * 2, -3.3); }));
    roof.add(R(6.1, 6.1, .3, '#242424', 0, BY - 3.05, -.35, .08), ...[-1, 1].flatMap(q => [R(6.35, .16, .42, '#8a8a8a', 0, BY + q * 3.1 - .08, -.3, .04), R(.16, 6.35, .42, '#8a8a8a', q * 3.1, BY - 3.17, -.3, .04)]));
    const bulbs = N(100, i => { const n = i + 1, on = C(.225, .225, .12, '#8f8f8f!', 0, 0, 0, 20), off = C(.225, .225, .1, '#050505', 0, 0, 0, 20), ring = T(.235, .025, '#d0d0d0', bx(n), by(n), -.02, 20); for (const m of [on, off]) { m.rotation.x = PI / 2; m.position.set(bx(n), by(n), -.1); } roof.add(on, off, ring); return { on, off }; });
    // the two that aren't there: empty holders at the sides
    const hold = SOCK.map(([x, y]) => { const o = G(C(.4, .4, .2, '#050505', 0, 0, 0, 24).rx(PI / 2), T(.42, .06, '#ffb838!', 0, 0, .2, 24), rod([0, -.45, 0], [0, -3.5, -.3], .05, '#666666')); o.position.set(x, y, 0); roof.add(o); return o; });
    // two squares of tiles, and the rail under them
    const squares = G(); s.add(squares); const tile = c => { const o = G(R(TS - .05, TS - .05, .14, c, 0, -(TS - .05) / 2, 0, .04), S(.07, '#e8e8e8!', 0, 0, .15, 1)); squares.add(o); return o; };
    const L = (i, j) => [LX0 + (i + .5) * TS, SQ_Y + (j + .5) * TS, 0], Rr = (i, j) => [RX0 + (i + .5) * TS, SQ_Y + (j + .5) * TS, 0];
    const cellsL = N(25, n => [n % 5, Math.floor(n / 5)]), cellsR = [...cellsL], move = cellsL.filter(([i, j]) => i === 4 || j === 4), extra = N(36, n => [n % 6, Math.floor(n / 6)]).filter(([i, j]) => i === 5 || j === 5);
    const stay = [...cellsL.filter(([i, j]) => i < 4 && j < 4).map(c => ({ m: tile('#787878'), p: L(...c) })), ...cellsR.map(c => ({ m: tile('#787878'), p: Rr(...c) }))];
    const fly = move.map((c, n) => ({ m: tile('#787878'), a: L(...c), b: Rr(...extra[n]) })), fresh = extra.slice(9).map(c => ({ m: tile('#ffb838'), p: Rr(...c) }));
    const rail = G(B(5.6, .1, .1, '#b0b0b0', 0, RAIL - .05, 0), ...[15, 20, 25, 30, 35].map(v => B(.05, .26, .1, '#b0b0b0', rx(v), RAIL - .13, 0))), pts = N(2, () => { const o = poly([[-.2, .34], [.2, .34], [0, .04]], .16, '#ffb838!', 0, 0, .1); squares.add(o); return o; }); squares.add(rail); 
    const k0 = opening(s, 'G-RESEARCH', 'Two missing bulbs #40', 0, BY, 2, .86);
    const T_ = s.T_ = { gone: w(2, 'missing') - .1, down: w(8) - .45, up: w(9, 'up') - .15, dn: w(9, 'down') - .15, back: w(11) - .55, off: w(11, '20') - .1, off2: w(11, '30') - .1 };
    s.apart = t => [eio((t - T_.dn) / .9), eio((t - T_.up) / .9)];
    s.sfx.push({ n: 'slidedown', t: T_.gone, g: .4 }, { n: 'whoosh', t: T_.down, g: .35 }, { n: 'slideup', t: T_.up, g: .35 }, { n: 'swish', t: T_.dn, g: .35 }, { n: 'whoosh', t: T_.back, g: .35 }, { n: 'click', t: T_.off, g: .6 }, { n: 'click', t: T_.off2, g: .6 }, ...N(4, i => ({ n: 'tick', t: w(2, '1') + i * .2, g: .2 })));
    const own = guest(s, 'v', { from: 'right', x: 620, y: 580, h: 250, yaw: -.1 });
    const bulb = G(S(.17, '#ffb838!', 0, .2, 0, 2), C(.09, .09, .16, '#c0c0c0', 0, -.04, 0, 12), ...N(3, i => T(.092, .014, '#444444', 0, .0 + i * .045, 0, 14).rx(PI / 2))); const arm = s.P.v.arms[1].grip; bulb.in(arm); bulb.rotation.x = -1.2; bulb.scale.setScalar(.85);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, BY, 0], el: 0, h: 14.2, fov: 30 }, 1.4], ['4+-.4', { at: [0, BY, 0], h: 14, fov: 30 }, 1], ['6+-.8', { at: [0, BY, 0], h: 15.4, fov: 30 }, 1], [{ t: T_.down }, { at: [0, -1.05, 0], h: 13, fov: 30 }, 1.1], [{ t: T_.back }, { at: [0, BY, 0], h: 15.4, fov: 30 }, 1], [{ t: w(12) - .8 }, { at: [0, BY - 1, 0], az: -9, h: 16.5, fov: 34 }, .9]], .2);
    return t => { own(t); const q = eio((t - T_.gone) / .7), away = t > T_.down + .5 && t < T_.back + .4; roof.visible = !away; roof.op = t >= s.gst ? .5 : 1;
      hold.forEach((o, i) => { o.visible = q > 0; o.scale.setScalar(Math.max(.01, back(q))); });
      bulbs.forEach((b, i) => { const n = i + 1; let on = !(n === 20 && t > T_.off) && !(n === 30 && t > T_.off2); const col = i % 10, sweep = (t - w(3, 'Add') - col * .09); if (sweep > 0 && sweep < .18) on = false; const sw2 = t - w(3, 'squares') - (9 - col) * .09; if (sw2 > 0 && sw2 < .18) on = false; const born = t > w(2, '1') - .3 || t < 2.2 || (i * 37 % 100) / 100 > (t - w(2, '100') + .1) / .8; b.on.visible = on && born; b.off.visible = !b.on.visible; });
      const [a, b] = s.apart(t); squares.visible = t > T_.down + .3 && t < T_.back + .4;
      stay.forEach(o => o.m.position.set(...o.p));
      fly.forEach((o, n) => { const k = eio((t - T_.up - .1 - n * .07) / .8); o.m.position.set(lerp(o.a[0], o.b[0], k), lerp(o.a[1], o.b[1], k) + 1.3 * sin(PI * k), lerp(o.a[2], o.b[2], k) + 1.2 * sin(PI * k)); });
      fresh.forEach((o, n) => { const k = cl((t - T_.up - 1.0 - n * .25) / .3); o.m.visible = k > 0; o.m.position.set(...o.p); o.m.scale.setScalar(Math.max(.01, back(k))); });
      pts[0].position.set(rx(25 - 5 * a), RAIL, .1); pts[1].position.set(rx(25 + 5 * b), RAIL, .1); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_, u = P([.5, BY, 0])[0] - P([-.5, BY, 0])[0], far = cl((P([0, BY, 0])[1] + 3.2 * u - 300) / 200);
    // a number under every bulb face
    if (past('2@1') && far > 0) for (let n = 1; n <= 100; n++) { const p = P([bx(n), by(n), 0]); if (p[1] < 300 && t > T_.down) continue; const dark = (n === 20 && t > T_.off) || (n === 30 && t > T_.off2); const q = cl((t - at('2@1') - (n - 1) * .006) / .2); if (q <= 0 || (t > T_.down + .2 && t < T_.back + .6)) continue; g.save(); g.globalAlpha *= q; g.beginPath(); g.arc(p[0], p[1], u * .235, 0, TAU); g.fillStyle = dark ? BG : '#8dfcbc'; g.fill(); if (dark) { g.strokeStyle = AM; g.lineWidth = 7; g.stroke(); } mono(g, String(n), p[0], p[1], u * (n === 100 ? .25 : .33), dark ? AM : BG); g.restore(); }
    SOCK.forEach(([x, y], i) => { if (t < T_.gone + .4) return; const p = P([x, y, .25]), got = t > (i ? T_.off2 : T_.off) + .2; mono(g, got ? (i ? '30' : '20') : '?', p[0], p[1], got ? 58 : 66, AM); });
    const card = (rows, a) => { if (a <= 0) return; const c = P([0, BY, 0]), h = rows.length * 100 + 40; g.save(); g.globalAlpha *= a; k.S.panel(g, c[0] - 330, c[1] - h / 2, 660, h, 'board'); rows.forEach(([txt, col, when, z = 62], i) => mono(g, txt, c[0], c[1] - h / 2 + 70 + i * 100, z, col, 'center', on(when, .25))); g.restore(); };
    if (past(6) && !past(7)) card([['all 100:  5,050', WH, '6@5,050'], ['you have: 5,000', WH, '6@So'], ['missing:     50', AM, '6@50']], on(6, .25));
    if (past(7) && !past(8)) card([['all: 338,350', WH, '7@338,350', 64], ['you: 337,050', WH, '7@So', 64], ['gone:  1,300', AM, '7@1,300', 64]], on(7, .25));
    // the squares
    if (t > T_.down && t < T_.back + .2) { const a = cl((t - T_.down - .5) / .4) * (1 - cl((t - T_.back) / .2)); g.save(); g.globalAlpha *= a; const [da, db] = s.apart(t);
      const cxL = LX0 + TS * lerp(2.5, 2, da), cxR = RX0 + TS * lerp(2.5, 3, db), topL = SQ_Y + TS * lerp(5, 4, da), topR = SQ_Y + TS * lerp(5, 6, db);
      const gap = (rows, col, q) => rows.forEach((txt, i) => k.tag(txt, P([-.16, SQ_Y + 1.05 + ((rows.length - 1) / 2 - i) * .46, 0]), col, { z: 42, k: q })); const name = (x, y, v, q) => k.tag(q > .5 ? v : '25 × 25', P([x, y + .36, 0]), q > .5 ? 'g' : 'w', { z: 54 });
      name(cxL, topL, '20 × 20', da); name(cxR, topR, '30 × 30', db);
      if (past('8@1,250') && !past(9)) gap(past('8@short') ? ['1,250', '50', 'short'] : ['625', '+ 625', '1,250'], past('8@short') ? 'g' : 'w', on('8@1,250', .3));
      if (past('9@twice') && !past(10)) gap(['+5×5', 'twice', '= +50'], 'g', on('9@twice', .3));
      if (past('10@25')) gap(['now', '1,300'], 'n', on('10@25', .3));
      [15, 25, 35].forEach(v => { const p = P([rx(v), RAIL - .34, 0]); mono(g, String(v), p[0], p[1], 40, G2); });
      const vals = [25 - 5 * da, 25 + 5 * db]; if (da > .02 || db > .02) vals.forEach(v => { const p = P([rx(v), RAIL - .36, 0]); k.tag(String(Math.round(v)), p, 'g', { z: 58 }); }); else if (!past('8@1,250')) gap(['both', '25?'], 'g', on('8@25', .3));
      g.restore(); }
  },
});
}
// ================================================================== 140 · code number 1,000. A seven wheel code drum in a server hall. Under it, the list cut into blocks
{
const WX = i => (i - 3) * .86, WY = 1.6, RR = 1.0, ANS = [2, 4, 3, 6, 5, 7, 1];
// for each wheel: which numbers were still free, and how long each block is
const FREE = ANS.map((d, i) => [1, 2, 3, 4, 5, 6, 7].filter(x => !ANS.slice(0, i).includes(x))), SIZE = [720, 120, 24, 6, 2, 1, 1], LEFT = [1000, 280, 40, 16, 4, 2, 1];
F.QQ140 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 92 }, n: 13, ask: 4, feats: ['brainteasers', 'quant_puzzles', 'interview_questions'], music: 'spy*.55', cy: [800, 930, 620], y0: 990,
  cast: { g: ['s2 h:pigtails/brown t:tee/white l:navy f:white lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'g:happy+hold+look>cam', 13: 'g:smile+hold+look>cam' },
  facts: [['2@1', 'code uses', '1 to 7, once', 'w'], ['3@smallest', 'list', 'smallest first', 'b'], ['3@1,000', 'yours', 'number 1,000', 'g']],
  work: [['7@720', 'starts with 1: codes 1-720'], ['8@2', 'starts with {g|2}, then number {b|280}'], ['9@4', 'skip 1 and 3: next is {g|4}'], ['10@24', 'then blocks of 24', '10@6', ', 6', '10@2', ', 2']], answer: ['11@2', '2 4 3 6 5 7 1'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the server hall
    s.add(B(16, .3, 9, '#1a1a1a', 0, -3.6, 0), ...[-5.6, -3.9, 3.9, 5.6].flatMap((x, j) => [B(1.5, 8, .8, '#161616', x, -3.3, -3.2), ...N(14, i => B(1.2, .07, .05, '#3a3a3a', x, -2.9 + i * .52, -2.78)), ...N(8, i => { const r = rng('r140' + j + i); return B(.1, .06, .04, '#aaaaaa!', x - .5 + r(), -2.75 + Math.floor(r() * 14) * .52, -2.74); })]));
    // the drum: two end caps, an axle, a stand, a latch on top that pulls back when it is right
    s.add(rod([-3.5, WY, 0], [3.5, WY, 0], .12, '#999999', 16), ...[-1, 1].flatMap(q => [R(.3, 2.4, 1.5, '#5c5c5c', q * 3.25, WY - 1.2, -.1, .08), B(.34, 3.8, .34, '#404040', q * 3.25, -3.4, -.2)]));
    const latch = G(R(6.2, .26, .5, '#8a8a8a', 0, 0, 0, .06)); latch.position.set(0, WY + 1.1, -.4); s.add(latch); const green = R(6.2, .07, .06, '#ffffff!', 0, .1, .28, .02).in(latch);
    const wheel = N(7, i => { const mk = c => { const o = G(C(RR, RR, .76, c, 0, -.38, 0, 36)); o.rotation.z = PI / 2; o.position.set(WX(i), WY, 0); s.add(o); return o; }; return { plain: mk('#2a2a2a'), found: mk('#4a3208') }; });
    // the list in blocks: a shelf of slabs under the drum
    const slabs = N(7, () => ({ m: G(B(1, .9, .4, '#3c3c3c')), a: G(B(1, .9, .4, '#c8861c')), x: G(B(1, .9, .4, '#121212')) })); slabs.forEach(o => s.add(o.m, o.a, o.x));
    const k0 = opening(s, 'TOWER RESEARCH CAPITAL', 'Code number 1,000 #140', 0, WY, 2.4, .94);
    const at = [w(8, '2') - .1, w(9, '4') - .1, w(10, '24') + .25, w(10, '6') + .2, w(10, '2') + .2, w(10, 'skip') - .1, w(10, 'need') - .2];
    const T_ = s.T_ = { at, bars: w(6, 'blocks') - .3, open: w(11, '7') + .1 };
    // which step the block shelf is showing
    s.step = t => t < w(9, 'now') - .2 ? 0 : t < w(10, 'blocks') - .2 ? 1 : t < at[2] + .55 ? 2 : t < at[3] + .45 ? 3 : t < at[4] + .45 ? 4 : t < at[5] + .4 ? 5 : 6;
    s.val = (i, t) => { // what wheel i shows: a float that rolls
      if (t >= at[i]) return ANS[i];
      if (i === 0 && t >= w(7, '1') - .2) return lerp(5, 1, eo((t - w(7, '1') + .2) / .5)) + (t >= at[0] - .3 ? eio((t - at[0] + .3) / .3) : 0);
      if (t < w(3, 'list')) return i + 1; const spd = [.35, .6, 1, 1.7, 2.8, 4.4, 6][i];
      return i + 1 + spd * Math.min(t - w(3, 'list'), 2.6) + (t > w(6) ? spd * (t - w(6)) * .6 : 0) + eio((t - w(3, '1,000') + .1) / .3) * 0; };
    s.q = (i, t) => t > w(3, '1,000') && t < at[i] && !(i === 0 && t > w(7, '1') - .2) && (t < w(7) || t > w(8));
    s.sfx.push(...at.map((q, i) => ({ n: 'click', t: q, g: .65 })), ...N(12, i => ({ n: 'tick', t: w(3, 'list') + i * .2, g: .25 })), { n: 'wrong', t: w(7, 'not'), g: .3 }, { n: 'slideup', t: T_.open, g: .5 }, { n: 'ding', t: T_.open + .2, g: .6 });
    const own = guest(s, 'g', { from: 'left', x: 430, y: 590, h: 245, yaw: .12 });
    const lock = s.lock = G(R(.5, .42, .16, '#ffb838!', 0, -.34, 0, .06), T(.17, .045, '#d8d8d8', 0, .09, 0, 18, {}, PI)); lock.add(texq(.46, .2, (g, W, H) => { g.fillStyle = '#101010'; g.fillRect(0, 0, W, H); mono(g, '1234', W / 2, H / 2, H * .9, '#ffffff'); }, 0, -.13, .085, 0, { glow: 1, res: 500 })); lock.scale.setScalar(.85); const arm = s.P.g.arms[1].grip; lock.in(arm); lock.rotation.x = -1.3;
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, .8, 0], az: -13, el: 6, h: 13.4, fov: 32 }, 1.4], ['4+-.4', { at: [0, .9, 0], az: -7, el: 4, h: 13.6, fov: 30 }, 1], ['6+-.8', { at: [0, .8, 0], az: 0, el: 3, h: 13, fov: 28 }, 1.1], [{ t: w(11) - .2 }, { at: [0, .8, 0], az: 5, el: 4, h: 13.2, fov: 30 }, .9]], .15);
    return t => { own(t); const op = eio((t - T_.open) / .5); latch.position.y = WY + 1.1 + .22 * op; green.visible = op > .5;
      wheel.forEach((o, i) => { const f = t >= at[i] + .2; o.found.visible = f; o.plain.visible = !f; });
      const st = s.step(t), F_ = FREE[st], n = F_.length, W = 6.4 / n, show = cl((t - T_.bars) / .5), pick = F_.indexOf(ANS[st]);
      slabs.forEach((o, j) => { const on = j < n && show > 0 && t < s.gst; const sel = on && t >= at[st] && j === pick, dead = on && ((j < pick && t >= (st === 0 ? w(7, 'not') : at[st] - .9 + j * .25)) ); for (const [m, v] of [[o.m, on && !sel && !dead], [o.a, sel], [o.x, on && dead]]) { m.visible = v; if (v) { m.position.set(-3.2 + (j + .5) * W, -1.2, 0); m.scale.set(W - .09, Math.max(.01, back(cl(show * 1.6 - j * .1))), 1); } } }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_, u = P([.5, WY, RR])[0] - P([-.5, WY, RR])[0];
    // the digits, wrapped round the front of each wheel
    N(7, i => { const v = s.val(i, t), q = s.q(i, t), found = t >= T_.at[i] + .2; if (t < 2.05 || t < at('2@1') + i * .12) return; if (q && t < T_.at[i] - .1) { const p = P([WX(i), WY, RR + .03]); mono(g, '?', p[0], p[1], u * .8, AM); return; }
      for (let d = Math.floor(v) - 1; d <= Math.floor(v) + 2; d++) { const a = (d - v) * .72; if (abs(a) > 1.2) continue; const p = P([WX(i), WY - RR * sin(a), RR * cos(a) + .03]), digit = String(((d - 1) % 7 + 7) % 7 + 1); g.save(); g.translate(p[0], p[1]); g.scale(1, Math.max(.05, cos(a))); mono(g, digit, 0, 0, u * .86, found ? AM : WH, 'center', cl(1.15 - abs(a) * 1.1) * 1); g.restore(); } });
    N(7, i => { const q = (t - at('11@2') - i * .28) / .4; if (q > 0 && q < 1) { const a = P([WX(i) - .4, WY + .8, RR]), b = P([WX(i) + .4, WY - .8, RR]); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], WH, 9, { close: 1, a: 1 - q, casing: null }); } });
    const head = (txt, col, a = 1) => k.tag(txt, P([0, .13, .9]), col, { z: 52, k: a });
    if (past('2@once') && !past(3)) head('each number once', 'w', on('2@once', .3));
    if (past('3@smallest') && !past('3@1,000')) head('smallest first', 'w', on('3@smallest', .3));
    if (past('3@1,000') && !past(4)) head('yours: number 1,000', 'g', on('3@1,000', .3));
    if (past(6) && !past(7)) head('skip whole blocks', 'w', on(6, .3));
    if (past(7) && !past(8)) head(past('7@not') ? '#1,000 is past 720' : past('7@first') ? 'codes 1 to 720' : past('7@720') ? '720 ways to finish' : 'starts with 1...', past('7@not') ? 'g' : 'w', on(7, .3));
    if (t >= at('8@2') && t < at(9)) head(past('8@280') ? '1,000 − 720 = 280' : 'starts with 2', 'g');
    if (past(9) && !past(10)) head(past('9@4') ? '280 − 240 = 40' : 'want number 280', 'g');
    if (past(10) && !past(11)) { const st = s.step(t), done = t >= T_.at[st]; head(st >= 6 ? 'last one: 1' : `blocks of ${SIZE[st]}: ${done ? LEFT[st] - FREE[st].indexOf(ANS[st]) * SIZE[st] : LEFT[st]} to go`, 'g'); }
    // labels on the blocks: the number each one starts with
    if (t > T_.bars && !past(12)) { const st = s.step(t), F_ = FREE[st], n = F_.length, W = 6.4 / n, pick = F_.indexOf(ANS[st]), a = cl((t - T_.bars - .3) / .3) * (1 - on(11, .3));
      F_.forEach((d, j) => { const x = -3.2 + (j + .5) * W, p = P([x, -.75, .22]), sel = t >= T_.at[st] && j === pick; mono(g, String(d), p[0], p[1], 72, sel ? BG : WH, 'center', a); const dead = j < pick && t >= (st === 0 ? s.wt(7, 'not') : T_.at[st] - .9 + j * .25); if (dead) { g.save(); g.globalAlpha *= a; k.cross(p[0], p[1], 38, 'w', 1, 9); g.restore(); } });
      const lbl = st === 0 ? (past('7@720') ? 'each block: 720 codes' : 'blocks: first number') : `each block: ${SIZE[st]}`; const p = P([0, -1.47, .2]); if (st < 5) mono(g, lbl, p[0], p[1], 46, G1, 'center', a);
    }
    if (t > T_.open + .2) k.tag('OPEN', P([0, .13, .9]), 'n', { z: 96, k: cl((t - T_.open - .2) / .3) });
  },
});
}
// ================================================================== 194 · unlock patterns. A big phone on a trading desk. Dots 0 to 8, left to right, top to bottom
{
const GAP = 1.32, DX = i => (i % 3 - 1) * GAP, DY = i => (1 - Math.floor(i / 3)) * GAP, mid = (a, b) => { const x = a % 3 + b % 3, y = Math.floor(a / 3) + Math.floor(b / 3); return x % 2 || y % 2 ? -1 : y / 2 * 3 + x / 2; };
const rand = (from, seed) => { const r = rng('p194' + seed + from), p = [from], want = 4 + Math.floor(r() * 6); while (p.length < want) { const a = p[p.length - 1], c = N(9, i => i).filter(b => !p.includes(b) && (mid(a, b) < 0 || p.includes(mid(a, b)))); p.push(c[Math.floor(r() * c.length)]); } return p; };
const ELL = [0, 3, 6, 7, 8], CY = 1.4;
F.QQ194 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 76 }, n: 13, ask: 4, feats: ['probability', 'logic_games', 'interview_questions'], music: 'techno*.45', cy: [800, 945, 640], y0: 968,
  cast: { f: ['s5 h:long/dark t:hoodie/white l:navy f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'f:smug+hold+look>cam', 13: 'f:happy+hold+look>cam' },
  facts: [['2@9', 'dots', '9', 'w'], ['2@4', 'join', '4 or more', 'g'], ['3@twice', 'no repeats,', 'no jumps', 'b']],
  work: [['7@3', 'only {g|3} places to start'], ['8@38,042', 'corner: {g|38,042}'], ['9@43,176', 'side {g|43,176}', '9@64,240', ', middle {g|64,240}'], ['10@4', '4×corner', '10@4#2', ' + 4×side', '10@1', ' + middle']], answer: ['11@389,112', '389,112 patterns'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the desk, two dim screens of prices behind, a mug
    s.add(B(16, .3, 7, '#1c1c1c', 0, -2.6, 0), ...[-1, 1].flatMap(q => [R(3.6, 2.6, .16, '#2a2a2a', q * 4.1, .1, -3.4, .06), B(.2, 2.3, .2, '#2a2a2a', q * 4.1, -2.3, -3.5), ...N(9, i => { const r = rng('m194' + q + i); return B(.6 + r() * 2.2, .08, .02, '#4c4c4c', q * 4.1 - .2, .35 + i * .25, -3.3); })]));
    s.add(G(C(.5, .45, 1.0, '#777777', 0, 0, 0, 24), T(.3, .08, '#777777', .5, .5, 0, 18)).at(3.3, -2.3, .5), R(3.0, .32, 1.1, '#4a4a4a', 0, -2.32, 0, .1));
    const ph = G(R(4.3, 5.9, .3, '#8a8a8a', 0, -2.95, -.2, .35), R(4.0, 5.55, .06, '#0a0a0a', 0, -2.775, .09, .25), B(1.1, .1, .03, '#555555', 0, 2.52, .14)); const phone = G(ph); phone.position.set(0, CY, 0); s.add(phone);
    const dots = N(9, i => { const o = G(C(.19, .19, .08, '#b8b8b8!', 0, 0, 0, 24).rx(PI / 2), T(.3, .028, '#5a5a5a', 0, 0, .04, 28)).at(DX(i), DY(i), .16); phone.add(o); const hot = C(.2, .2, .1, '#ffb838!', 0, 0, 0, 24).rx(PI / 2).at(DX(i), DY(i), .17); phone.add(hot); return { o, hot }; });
    const k0 = opening(s, 'XTX MARKETS', 'Unlock patterns #194', 0, CY, 2.2, .86);
    const T_ = s.T_ = { p4: w(2, 'join') - .1, twice: w(3, 'twice') - .7, jump: w(3, 'jump') - .2, ok: w(3, 'unless') - .1, race: w(4) - .1, turn: w(6, 'turn') - .1, c: w(8, 'computer') - .1, s: w(9, 'side') - .2, m: w(9, 'middle') - .2, l: w(12) - .7 };
    // how far the phone has been turned: quarter turns
    const turns = [T_.turn, T_.turn + .7, T_.turn + 1.4, T_.turn + 2.1, w(10, '4') - .1, w(10, '4') + .35, w(10, '4#2') - .1, w(10, '4#2') + .35];
    s.turn = t => turns.reduce((a, q) => a + PI / 2 * eio((t - q) / (q < T_.turn + 3 ? .55 : .3)), 0);
    s.home = t => { const k = eio((t - T_.l) / .7); return { x: lerp(0, -1.55, k), y: lerp(CY, CY + .45, k), sc: lerp(1, .66, k) }; };
    s.sfx.push(...turns.map(q => ({ n: 'swish', t: q, g: .3 })), ...N(4, i => ({ n: 'tick', t: T_.p4 + i * .28, g: .4 })), { n: 'ding', t: T_.p4 + 1.2, g: .4 }, { n: 'wrong', t: w(3, 'twice') + .1, g: .35 }, { n: 'wrong', t: w(3, 'jump') + .35, g: .35 }, { n: 'ding', t: T_.ok + 1.2, g: .4 }, { n: 'beep', t: T_.c, g: .3 }, { n: 'beep', t: T_.s, g: .3 }, { n: 'beep', t: T_.m, g: .3 });
    const own = guest(s, 'f', { from: 'right', x: 745, y: 610, h: 235, yaw: -.15, keep: true });
    const mini = G(R(.34, .56, .05, '#8a8a8a', 0, -.22, 0, .04), R(.3, .5, .02, '#0a0a0a', 0, -.19, .026, .02)); const arm = s.P.f.arms[1].grip; mini.in(arm); mini.rotation.x = -1.3;
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, CY - .35, 0], az: -12, el: 5, h: 13.4, fov: 32 }, 1.4], ['2@9+-.7', { at: [0, CY, 0], az: -6, el: 3, h: 12.6, fov: 30 }, 1], ['4+-.4', { at: [0, CY, 0], el: 2, h: 13.4, fov: 30 }, 1], ['6+-.8', { at: [0, CY, 0], h: 15, fov: 28 }, 1.1]], .15);
    return t => { own(t); const H = s.home(t); phone.position.set(H.x, H.y, 0); phone.scale.setScalar(H.sc); phone.rotation.z = -s.turn(t); const P_ = s.path(t); dots.forEach((d, i) => { const hot = P_ && P_.p.slice(0, Math.floor(P_.n) + 1).includes(i); d.hot.visible = !!hot; const q = (t - w(2, '9') - i * .08) / .35, q2 = (t - w(6, 'every') - i * .11) / .3; const b = 1 + (q > 0 && q < 1 ? .8 * sin(PI * q) : 0) + (q2 > 0 && q2 < 1 ? .9 * sin(PI * q2) : 0); d.o.scale.set(b, b, b); }); };

  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_, H = s.home(t), a = s.turn(t);
    // a point on the phone, however it is turned
    const W = (x, y) => [H.x + H.sc * (x * cos(a) + y * sin(a)), H.y + H.sc * (-x * sin(a) + y * cos(a)), .25 * H.sc], D_ = i => P(W(DX(i), DY(i))); const u = P([H.x + .5, H.y, .2])[0] - P([H.x - .5, H.y, .2])[0];
    const Pt = s.path(t); if (Pt) { const Q = Pt.p.map(D_), n = Math.max(0, Math.min(Q.length - 1, Pt.n)), i = Math.floor(n), f = n - i, R_ = Q.slice(0, i + 1); if (f && Q[i + 1]) R_.push([lerp(Q[i][0], Q[i + 1][0], f), lerp(Q[i][1], Q[i + 1][1], f)]); k.pts(R_, Pt.c || WH, u * .1 * H.sc, { a: Pt.a ?? 1 }); R_.slice(0, i + 1).forEach(q => { g.fillStyle = Pt.c || WH; g.beginPath(); g.arc(q[0], q[1], u * .09 * H.sc, 0, TAU); g.fill(); }); }
    if (past('2@9') && !past('2@join')) N(9, i => { const p = D_(i); mono(g, String(i + 1), p[0] + u * .4, p[1] - u * .36, 54, G1, 'center', cl((t - at('2@9') - i * .08) / .15)); });
    const banner = (txt, col, q) => k.tag(txt, P([H.x, H.y + 2.15, .3]), col, { z: 54, k: q });
    if (t > T_.p4 + 1.1 && !past(3)) banner('4 dots: unlocked', 'n', cl((t - T_.p4 - 1.1) / .25));
    if (past(3) && t < T_.jump) { if (past('3@twice')) { const p = D_(1); k.cross(p[0], p[1], 56, 'g', on('3@twice', .3), 18); banner('used already', 'g', on('3@twice', .3)); } }
    if (t >= T_.jump && t < T_.ok) { if (past('3@jump')) { const p = D_(1); k.cross(p[0], p[1], 56, 'g', on('3@jump', .3), 18); banner('jumps over 2nd dot', 'g', on('3@jump', .3)); } }
    if (t >= T_.ok + 1 && !past(4)) banner('2nd used: fine', 'n', cl((t - T_.ok - 1) / .25));
    if (past('6@every') && t < T_.turn) banner('start at each dot?', 'w', on('6@every', .3));
    const ring = (i, col, q, sq) => { if (q <= 0) return; const p = D_(i), r = u * .46 * H.sc * Math.max(.2, back(cl(q))); if (sq) k.pts([[p[0] - r, p[1] - r], [p[0] + r, p[1] - r], [p[0] + r, p[1] + r], [p[0] - r, p[1] + r]], col, 10, { close: 1 }); else k.pts(N(25, j => [p[0] + r * cos(j * TAU / 24), p[1] + r * sin(j * TAU / 24)]), col, 10, { close: 1 }); };
    if (past('6@4') && !past(7)) [0, 2, 8, 6].forEach((i, j) => ring(i, AM, on('6@4', .3))); if (past('6@4#2') && !past(7)) [1, 5, 7, 3].forEach(i => ring(i, WH, on('6@4#2', .3), 1));
    if (past('6@4') && !past(7)) banner(past('6@4#2') ? 'sides all alike' : 'corners all alike', past('6@4#2') ? 'w' : 'g', 1);
    if (past(7) && t < T_.l) {
      const K_ = [[0, '7@corner', AM, 'corner', '38,042', T_.c, '8@38,042', [-20, -105]], [5, '7@side', WH, 'side', '43,176', T_.s, '9@43,176', [44, -92]], [4, '7@middle', G1, 'middle', '64,240', T_.m, '9@64,240', [0, 100]]];
      const times = past(10) ? ['10@4', '10@4#2', '10@1'] : null, fin_ = past('11@389,112');
      K_.forEach(([i, wd, col, name, num, t0, wn, [dx, dy]], j) => { if (!past(wd)) return; ring(i, col, on(wd, .3), j === 1); if (fin_) return; const p = D_(i); let txt = name; if (t >= t0) { const q = cl((t - t0) / Math.max(.3, at(wn) - t0)); txt = com(+num.replace(',', '') * q); } if (times) { if (!past(times[j])) return; txt = (j === 2 ? '1 × ' : '4 × ') + num; } const spot = times ? P([H.x, H.y + [2.3, -2.3, -.66][j], .3]) : [p[0] + dx, p[1] + dy]; k.tag(txt, spot, j === 0 ? 'g' : j === 1 ? 'w' : 'n', { z: 50, k: on(wd, .3) }); });
      if (past('10@4') && !fin_) [0, 2, 8, 6].forEach(i => ring(i, AM, 1)); if (past('10@4#2') && !fin_) [1, 5, 7, 3].forEach(i => ring(i, WH, 1, 1));
      if (fin_) { const p = P(W(0, 0)); k.tag('389,112', [p[0], p[1]], 'g', { z: 130, k: on('11@389,112', .35) }); } }
  },
});
// the line being drawn at time t: { p: dots in order, n: how many joins are drawn (a float) }
const L194 = F.QQ194; const set0 = L194.set;
L194.set = function (s, sc) { s.path = t => { const T_ = s.T_, W = (n, q) => s.wt(n, q);
    if (t >= T_.l) return { p: ELL, n: (t - T_.l - .5) / .22, c: AM };
    if (t < T_.p4) return t > 2.2 ? null : null;
    if (t < W(3)) return { p: [0, 1, 2, 5], n: (t - T_.p4) / .3 };
    if (t < T_.twice) return null;
    if (t < T_.jump) return { p: [0, 1, 4, 1], n: Math.min(3, (t - T_.twice) / .3), c: WH };
    if (t < T_.ok) return { p: [0, 2], n: (t - T_.jump) / .5 };
    if (t < W(4) - .1) return { p: [1, 0, 2], n: (t - T_.ok) / .55, c: AM };
    if (t < W(6)) { const j = Math.floor((t - T_.race) / .42), p = rand((j * 4 + 1) % 9, j); return { p, n: (t - T_.race - j * .42) / .3 * (p.length - 1) }; }
    const run = (from, t0) => { const j = Math.floor((t - t0) / .2), p = rand(from, j + 50); return { p, n: (t - t0 - j * .2) / .14 * (p.length - 1), c: from === 0 ? AM : from === 5 ? WH : G1 }; };
    if (t >= T_.c && t < W(8, '38,042')) return run(0, T_.c);
    if (t >= T_.s && t < W(9, '43,176')) return run(5, T_.s);
    if (t >= T_.m && t < W(9, '64,240')) return run(4, T_.m);
    return null; };
  return set0.call(this, s, sc); };
}
export default F;
