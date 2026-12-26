// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
// the sign at the start: camera keys for orbit
const opening = (s, firm, title, x, y, z, lw = .8) => { intro(s, plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 }), x, y, z, { up: 9, t0: 1.15 }); return [{ t: 0 }, { at: [x, y, z], h: 7.3, fov: 30 }, 0]; };
const base = { look: LOOK, post: hacker, mood: 'nightin' };
const up = (t, a, d = .35) => cl((t - a) / d);
// ================================================================== 151 · blown fuse. Ten bulbs on a beam in a cellar, a fuse box under them. Every safe way for 1, 2, 3 bulbs is laid out, then ten towers of counts
{
const V = [2, 3, 5, 8, 13, 21, 34, 55, 89, 144], X = i => i - 4.5, HY = v => .4 + v * .034, FY = -2;
F.QQ151 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 84 }, n: 13, ask: 4, feats: ['quant_puzzles', 'sequences', 'interview_questions'], music: 'lofi*.6', cy: [800, 930, 645], y0: 985,
  cast: { m: ['s2 h:side/white t:shirt/slate l:navy f:black beard:white nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'm:flat+hold+look>cam', 13: 'm:smile+hold+look>cam' },
  facts: [['2@10', 'lights in a row:', '10', 'g'], ['3@2', 'fuse blows:', '2 on together', 'b'], ['4@safe', 'count:', 'safe ways', 'n']],
  work: [['6@1', '1 light: {g|2}', '6@2#2', '    2 lights: {g|3}'], ['7@off', 'new one off: {n|3}', '8@on', '    on: {n|2}'], ['9@added', 'add the last two', '9@5', ':  2 + 3 = {g|5}'], ['10@13', '5  8  13', '10@21', '  21', '10@34', '  34', '10@55', '  55', '10@89', '  89', '10@144', '  {g|144}']], answer: ['11@144', '144 ways'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    s.add(B(18, 14, .3, '#121212', 0, -5, -1.4), B(16, .25, 3, '#333333', 0, FY - .25, -.2), ...N(9, i => B(.04, 12, .02, '#242424', -9 + i * 2.25, -4, -1.22)));
    const rig = G(B(10.8, .26, .5, '#6a6a6a', 0, 4.15, 0)); s.add(rig);
    const bulb = N(10, i => { const on = G(S(.4, '#ffb838!', 0, 0, 0, 2)), off = G(S(.4, '#2c2c2c', 0, 0, 0, 2), T(.14, .03, '#9a9a9a', 0, -.04, .4, 18)); const o = G(rod([0, .5, 0], [0, .95, 0], .035, '#9a9a9a'), C(.19, .19, .24, '#b0b0b0', 0, .3, 0, 16), on, off).at(X(i), 3.2, 0); o.on = on; o.off = off; rig.add(o); return o; });
    // the fuse box, and its fuse in two halves
    const box = G(R(3.2, 2.3, .4, '#5a5a5a', 0, -1.15, 0, .08), R(2.7, 1.5, .1, '#0c0c0c', 0, -.9, .18, .05), ...[-1, 1].map(q => B(.3, .7, .2, '#c8c8c8', q * 1.05, -.5, .26)), texq(1.6, .34, (g, W, H) => { g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, W, H); g.fillStyle = '#111'; g.font = `${H * .8}px Mono`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FUSE', W / 2, H * .55); }, 0, .82, .21)).at(0, .3, -.3); s.add(box);
    const half = [-1, 1].map(q => { const o = G(rod([0, 0, 0], [-q * .9, 0, 0], .1, '#f0f0f0')).at(q * .9, -.15, .36); box.add(o); return o; });
    // the little bulbs that make up every safe way
    const mini = () => { const a = S(.34, '#ffb838!', 0, 0, 0, 2), b = G(S(.34, '#303030', 0, 0, 0, 2), T(.12, .028, '#9a9a9a', 0, 0, .34, 16)), o = G(a, b, B(.14, .12, .14, '#888888', 0, .3, 0)); o.a = a; o.b = b; s.add(o); return o; };
    const ROW = ['000', '100', '010', '001', '101'], row = ROW.map(() => N(3, () => mini()));
    const T_ = s.T_ = { one: w(6, '1') - .1, two: w(6, '2#2') - .1, off: w(7, 'off') - .1, on: w(8, 'on') - .15, back: w(8, '2') - .1, gone: w(9) - .25, rows: w(6) - .35, blow: w(3, 'fuse') + .15, pair: w(3, '2') - .05 };
    // towers: one under each bulb. A new one is the two before it, flown across and stacked
    const at = s.TW = [w(9) + .1, w(9) + .5, w(9, '5') - .3, w(9, '8') - .3, w(10, '13') - .25, w(10, '21') - .25, w(10, '34') - .25, w(10, '55') - .25, w(10, '89') - .25, w(10, '144') - .25];
    const tow = V.map((v, i) => { const a = B(.82, 1, .8, '#8a8a8a'), b = B(.82, 1, .8, '#d4d4d4'), c = B(.84, 1, .82, '#ffb838'); s.add(a, b, c); return { a, b, c }; });
    s.sfx.push({ n: 'beep', t: T_.pair, g: .4 }, { n: 'wrong', t: T_.blow, g: .45 }, { n: 'thud', t: T_.blow, g: .5 }, ...at.map(t => ({ n: 'pop', t: t + .25, g: .35 })), { n: 'click', t: w(12) - .2, g: .6 });
    const k0 = opening(s, 'CITADEL SECURITIES', 'Blown fuse #151', 0, 1.2, 2.5, .86);
    const own = guest(s, 'm', { from: 'left', x: 540, y: 590, h: 255, roll: .02 });
    const can = G(C(.05, .055, .28, '#e8e8e8', 0, 0, 0, 10), S(.045, '#ffc44d!', 0, .35, 0, 1).sc(1, 1.9, 1), C(.1, .12, .04, '#9a9a9a', 0, -.04, 0, 14)); can.in(s.P.m.arms[1].grip); can.rotation.x = -1.3;
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 1.1, 0], az: -9, el: 4, h: 18.9, fov: 30 }, 1.5], ['4+-.4', { at: [0, 1.1, 0], h: 18.9, fov: 30 }, 1.2], [{ t: T_.rows }, { at: [0, .9, 0], h: 12.6, fov: 30 }, 1], [{ t: T_.gone }, { at: [0, .45, 0], h: 18.9, fov: 30 }, 1]], .2);
    const SAFE = N(1024, i => i).filter(i => !(i & i >> 1)), rr = rng('q151'), CYC = N(40, () => SAFE[Math.floor(rr() * SAFE.length)]);
    s.lit = (i, t) => {
      if (t > s.gst) return false;
      if (t >= w(11, '144') - .1) return Math.floor((t - w(11, '144')) * 5 + i) % 2 === 0;
      if (t >= T_.gone) return false;
      if (t < w(2, '10')) return false;
      if (t < w(2, 'Each')) return t > w(2, '10') + i * .09;
      if (t < T_.pair - .4) return (i + Math.floor((t - w(2, 'Each')) * 3.2)) % 3 === 0;
      if (t < T_.blow) return i === 4 ? t > T_.pair - .2 : i === 5 ? t > T_.pair + .15 : false;
      if (t < w(4) - .2) return false;
      return !!(CYC[Math.floor((t - w(4)) * 1.6 + 8) % 40] >> i & 1);
    };
    return t => {
      own(t); const away = t < s.gst - .1 ? eio((t - T_.rows) / .7) : 0; rig.position.y = 9 * away; rig.visible = away < .99;
      const boom = up(t, T_.blow, .2) * (1 - up(t, w(4) - .5, .2)); half.forEach((o, i) => { o.rotation.z = (i ? 1 : -1) * .7 * boom; }); const drop = eio((t - T_.rows) / .6) * 9; box.position.y = .1 - drop; box.scale.setScalar(1.35); box.visible = drop < 8.9; box.position.x = boom * .09 * sin(t * 55) * cl(1 - (t - T_.blow - .5));
      bulb.forEach((o, i) => { const l = s.lit(i, t); o.on.visible = l; o.off.visible = !l; });
      // rows of little bulbs
      const n = t < T_.two ? 1 : t < T_.off - .15 ? 2 : 3, nk = eio((t - T_.two) / .3) + eio((t - T_.off + .15) / .3), cx = -.75;
      const show = [T_.one, T_.one + .25, T_.two + .1, T_.on, T_.on + .25], gone = eio((t - T_.gone) / .35);
      row.forEach((r, j) => { const bits = j === 2 && t < T_.two + .1 ? '000' : ROW[j]; r.forEach((o, c) => {
        let a = t >= show[j] && t >= T_.rows + .3 ? back(up(t, show[j] + c * .05)) : 0;
        if (j >= 3) { if (c === 1) a = back(up(t, T_.back)); if (c === 2) a = back(up(t, T_.on + .6)); }
        else { if (c === 1) a = back(up(t, T_.two + j * .12)); if (c === 2) a = back(up(t, T_.off + j * .14)); }
        a *= 1 - gone; o.visible = a > .02; o.scale.setScalar(Math.max(.01, a)); const slide = c === 2 ? 1 - eo(up(t, (j >= 3 ? T_.on + .6 : T_.off + j * .14))) : 0;
        o.position.set(cx + (c - nk / 2) * .95 + slide * 1.4, 2.5 - j * .78 - (j >= 3 ? .12 : 0), 0); const l = bits[c] === '1'; o.a.visible = l; o.b.visible = !l;
      }); });
      // towers
      tow.forEach((o, i) => { const q = eio((t - at[i]) / .45), H = HY(V[i]), vis = t >= at[i] && t < s.gst, gold = i === 9 && t > w(11, '144') - .1;
        o.a.visible = vis && i > 1 && !gold; o.b.visible = vis && i > 1 && !gold; o.c.visible = vis && (i < 2 || gold);
        if (i < 2 || gold) { o.c.position.set(X(i), FY, 0); o.c.scale.set(1, Math.max(.01, H * q), 1); return; }
        const ha = H * V[i - 1] / V[i], hb = H - ha, mix = eio((t - at[i] - .45) / .2), hop = sin(PI * q) * 1.1;
        o.a.position.set(lerp(X(i - 1), X(i), q), FY + hop * .3, lerp(.9, 0, q)); o.a.scale.set(1, Math.max(.01, ha), 1);
        o.b.position.set(lerp(X(i - 2), X(i), q), lerp(FY, FY + ha, q) + hop, lerp(.9, 0, q)); o.b.scale.set(1, Math.max(.01, hb - .02), 1); });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_;
    if (past('2@10') && t < T_.rows) N(10, i => mono(g, String(i + 1), ...P([X(i), 2.45, .2]).slice(0, 2), 46, WH, 'center', up(t, at('2@10') + i * .09, .2)));
    if (t > T_.pair + .15 && t < T_.blow + .5) { const a = P([X(4), 3.2, .45]), b = P([X(5), 3.2, .45]), r = rng('z' + Math.floor(t * 18)); k.pts([a, ...N(4, i => [lerp(a[0], b[0], (i + 1) / 5), a[1] + (r() - .5) * 90]), b], WH, 9, { casing: null }); k.tag('both on!', P([0, 1.95, .2]), 'g', { z: 56, k: up(t, T_.pair + .15) }); }
    if (t > T_.blow && t < at('4') - .2) { const c = P([0, .2, .5]), q = up(t, T_.blow, .25); for (let j = 0; j < 10; j++) { const a = j * TAU / 10 + .2; if (t < T_.blow + .5) k.seg(c[0] + cos(a) * (190 + 80 * q), c[1] + sin(a) * (130 + 60 * q), c[0] + cos(a) * (250 + 110 * q), c[1] + sin(a) * (180 + 80 * q), AM, 12); } k.tag('BLOWN', P([0, -1.95, .4]), 'g', { z: 80, k: q }); }
    if (past('2@Each') && !past(3)) { k.tag('on', P([X(3), 1.3, 0]), 'g', { z: 52, k: on('2@on', .3) }); k.tag('off', P([X(6), 1.3, 0]), 'w', { z: 52, k: on('2@off', .3) }); }
    // how many safe ways, next to the rows
    if (t > T_.one && t < T_.gone) { const side = (y, str, c, q) => k.tag(str, P([1.95, y, 0]), c, { z: 54, k: q });
      if (t < T_.two) side(2.1, '2 ways', 'g', up(t, at('6@2')));
      else if (t < T_.off) side(1.72, '3 ways', 'g', up(t, at('6@3')));
      else { side(1.72, '3 ways', 'n', up(t, at('7@3'))); if (past('8@2#2')) side(-.38, '2 ways', 'n', on('8@2#2', .3)); }
      if (past('7@off') && !past('8@on')) k.tag('new one off', P([2.1, 2.55, 0]), 'w', { z: 46, k: on('7@off', .3) });
      if (past('7@still')) { const a = P([.55, 2.8, 0]), b = P([.55, .56, 0]); k.pts([[a[0], a[1]], [a[0] + 26, a[1]], [a[0] + 26, b[1]], [b[0], b[1]]], WH, 6); }
      if (past('8@off') && !past('8@go')) k.tag('neighbour off', P([2.1, .45, 0]), 'w', { z: 44, k: on('8@off', .3) });
      if (past('8@2')) { if (past('8@count')) k.tag('2 lights back', P([2.1, -.95, 0]), 'g', { z: 44, k: on('8@count', .3) }); }
    }
    // the towers and their counts
    if (t > s.TW[0]) V.forEach((v, i) => { const q = cl((t - s.TW[i] - .3) / .25); if (q <= 0) return; k.tag(String(v), P([X(i), FY + HY(v) + .42, .4]), i === 9 ? 'g' : 'w', { z: i === 9 ? 50 : 44, k: q }); mono(g, String(i + 1), ...P([X(i), FY - .42, .5]).slice(0, 2), 38, G1, 'center', q); });
    for (const [wd, i] of [['9@3', 2], ['9@3#2', 3]]) { if (past(wd) && !past(10) && (i === 3 || !past('9@3#2'))) k.tag(`${V[i - 2]} + ${V[i - 1]} = ${V[i]}`, P([-.9, 2.9, 0]), 'g', { z: 72, k: on(wd, .3) }); }
    if (past(10) && !past('11')) k.tag('add the last two', P([-1.6, 2.6, 0]), 'w', { z: 52, k: on('10', .3) });
    if (past('11@144') && t < s.gst) k.tag('144 safe ways', P([-1.3, 2.7, 0]), 'g', { z: 76, k: on('11@144', .3) });
  },
});
}
// ================================================================== 362 · hidden sensor. A 5 by 5 floor seen from above, a probe that tests one square, twelve pairs laid on top
{
const X = c => c - 2, Z = r => r - 2, CELLS = N(25, i => [Math.floor(i / 5), i % 5]), LIGHT = CELLS.filter(([r, c]) => (r + c) % 2), li = ([r, c]) => LIGHT.findIndex(q => q[0] === r && q[1] === c);
const PAIRS = [...N(10, i => ({ r: Math.floor(i / 5) * 2, c: i % 5, v: 1 })), { r: 4, c: 0, v: 0 }, { r: 4, c: 2, v: 0 }], mid = p => [X(p.c) + (p.v ? 0 : .5), Z(p.r) + (p.v ? .5 : 0)];
F.QQ362 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 76 }, n: 12, ask: 4, feats: ['logic_games', 'brainteasers', 'interview_questions'], music: 'spy*.55', cy: [820, 960, 658], y0: 985,
  cast: { b: ['s3 h:curly/brown t:hoodie/white l:navy f:white nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 11: 'b:grin+thumbs+look>cam', 12: 'b:happy+thumbs+look>cam' },
  facts: [['2@2', 'sensor:', '2 squares', 'g'], ['3@one', '1 test =', '1 square', 'b'], ['4@sure', 'be', 'sure', 'n']],
  work: [['6@covers', 'any spot: 1 dark + 1 light'], ['7@light', 'test every light one: {g|12}'], ['8@pairs', 'pairs that fit: {n|12}, 1 spare'], ['9@test', '1 test each: at least {n|12}']], answer: ['10@12', '12 squares'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    s.add(B(30, .2, 30, '#0e0e0e', 0, -1.0, 0), R(5.5, .5, 5.5, '#3a3a3a', 0, -.66, 0, .06), ...[-1, 1].flatMap(q => [B(.2, .34, 5.5, '#777777', q * 2.75, -.3, 0), B(5.7, .34, .2, '#777777', 0, -.3, q * 2.75)]), ...[-1, 1].flatMap(q => [-1, 1].map(p => C(.16, .2, .8, '#aaaaaa', q * 2.85, -.4, p * 2.85, 12))));
    const tile = CELLS.map(([r, c]) => { const n = R(.92, .14, .92, '#565656', X(c), -.14, Z(r), .04), d = R(.92, .14, .92, '#1a1a1a', X(c), -.14, Z(r), .04), l = R(.92, .14, .92, '#c8c8c8', X(c), -.14, Z(r), .04), a = R(.92, .15, .92, '#ffb838', X(c), -.14, Z(r), .04); s.add(n, d, l, a); return { n, d, l, a, r, c }; });
    const sensor = G(R(1.78, .22, .7, '#ffb838', 0, -.11, 0, .1), R(.5, .14, .4, '#fff0c0', 0, .08, 0, .05), ...[-1, 1].map(q => S(.09, '#ffffff!', q * .62, .14, 0, 1))); s.add(sensor);
    const probe = G(C(.34, .38, .14, '#d8d8d8', 0, 0, 0, 24), T(.2, .04, '#333333', 0, .16, 0, 20).rx(PI / 2), rod([0, .12, 0], [.55, 1.25, -.5], .055, '#bbbbbb'), B(.34, .24, .24, '#8a8a8a', .55, 1.2, -.5)); s.add(probe);
    const dom = PAIRS.map((p, i) => { const o = G(R(.86, .2, 1.86, i % 2 ? '#d0d0d0' : '#7a7a7a', 0, 0, 0, .2), D(.09, '#111111', 0, .212, -.5, 16).rx(-PI / 2), D(.09, '#111111', 0, .212, .5, 16).rx(-PI / 2)); if (!p.v) o.rotation.y = PI / 2; s.add(o); return o; });
    const foot = [1, 3.5 - 2]; // where he stands
    const T_ = s.T_ = { sink: w(2, 'down') + .45, turn: w(2, 'going') - .1, down: w(2, 'down') - .1, p1: w(3, 'only') - .3, p2: w(3, 'square') + .15, colour: w(6) + .1, lights: w(7, 'light') - .2, in11: w(8) - .1, pairs: w(8, 'Cover') + .1, spare: w(8, '1') - .1, hop: w(9) + .05, pins: w(9, 'every') - .05 };
    const PR_ = [[1, 1], [3, 3], [0, 4], [4, 1]];
    s.ghost = t => { // where the outline of the hidden sensor is drawn: [x, z, across]
      if (t < T_.sink) return null;
      if (t >= T_.hop && t < T_.pins) { const i = Math.floor((t - T_.hop) * 4.5) % 12; return [...mid(PAIRS[i]), !PAIRS[i].v]; }
      if (t >= w(4) - .2 && t < T_.colour) { const L = [[1, 0, 1], [3, 2, 0], [0, 3, 1], [2, 1, 0], [4, 2, 1], [1, 4, 0]], q = L[Math.floor((t - w(4)) * 1.3 + 6) % 6]; return [X(q[1]) + (q[2] ? .5 : 0), Z(q[0]) + (q[2] ? 0 : .5), !!q[2]]; }
      if (t >= w(6, 'Wherever') - .1 && t < T_.lights) { const L = [[1, 0, 1], [2, 3, 0], [3, 1, 1], [0, 2, 0]], q = L[Math.floor((t - w(6, 'Wherever') + .1) / .75) % 4]; return [X(q[1]) + (q[2] ? .5 : 0), Z(q[0]) + (q[2] ? 0 : .5), !!q[2]]; }
      return null; };
    s.seen = (i, t) => t >= T_.lights + i * ((w(7, '12') - T_.lights) / 11);
    s.sfx.push({ n: 'slidedown', t: T_.sink, g: .35 }, { n: 'beep', t: T_.p1 + .45, g: .35 }, { n: 'beep', t: T_.p2 + .45, g: .35 }, ...N(12, i => ({ n: 'tick', t: T_.lights + i * ((w(7, '12') - T_.lights) / 11), g: .35 })), ...N(12, i => ({ n: 'thud', t: T_.pairs + i * .13 + .25, g: .18 })), ...N(12, i => ({ n: 'pop', t: T_.pins + i * .1, g: .2 })), { n: 'ding', t: w(11, 'foot'), g: .5 });
    const k0 = opening(s, 'AKUNA CAPITAL', 'Hidden sensor #362', 0, 1.6, 3.4, .86);
    const inT = s.gst = w(11) - .75; s.labA = t => 1 - up(t, inT, .3); s.sfx.push({ n: 'swish', t: inT, g: .4 });
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, 0], az: -18, el: 44, h: 11.6, fov: 30 }, 1.6], ['4+-.4', { at: [0, 0, 0], az: -10, el: 52, h: 12.2, fov: 30 }, 1.1], ['6+-.6', { at: [0, 0, .1], az: 0, el: 55, h: 13.6, fov: 26 }, 1.2], [{ t: inT }, { at: [.5, 1.2, 1.5], az: -8, el: 13, h: 6.8, fov: 34 }, 1]], .2);
    return t => {
      const colour = t >= T_.colour && t < T_.in11 + .35;
      tile.forEach((o, i) => { const L = (o.r + o.c) % 2, flip = t > T_.colour + (o.r + o.c) * .08, amb = (colour && L && s.seen(li([o.r, o.c]), t)) || (t > T_.p1 + .45 && t < T_.p2 && o.r === 1 && o.c === 3) || (t > T_.p2 + .45 && t < w(4) - .1 && o.r === 3 && o.c === 1);
        const lt = colour && flip && L && !amb, dk = colour && flip && !L; o.a.visible = amb; o.l.visible = lt; o.d.visible = dk; o.n.visible = !amb && !lt && !dk; });
      // the sensor itself: shown, then put away under the floor
      const sk = eio((t - T_.sink) / .6), turn = eio((t - T_.turn) / .35) * (1 - eio((t - T_.down) / .35)), show = eio((t - w(2, 'sensor') + .2) / .4);
      let sp = [lerp(0, .5, 1), lerp(1.0, -.5, sk), 0], sr = PI / 2 * (t > T_.down ? 1 : turn > 0 ? 1 - turn : 0);
      sr = PI / 2 * eio((t - T_.down) / .35);
      sensor.position.set(0, lerp(.9, -.55, sk), sk < 1 ? 0 : 0); sensor.rotation.y = sr; sensor.scale.setScalar(Math.max(.01, show * (1 + .0))); sensor.visible = show > 0 && sk < .99;
      if (t > inT) { sensor.visible = true; sensor.rotation.y = 0; sensor.scale.setScalar(.8); sensor.position.set(.5, .1, 1.5); sensor.children.forEach((c, i) => { if (i > 1) c.visible = Math.floor(t * 6) % 2 === 0; }); }
      // the probe
      let pp = null; const go = (a, b, to) => { if (t >= a && t < b) { const q = eio((t - a) / .45); pp = [lerp(X(2), X(to[1]), q), .1 + .5 * sin(PI * q), lerp(Z(5), Z(to[0]), q)]; } };
      go(T_.p1, T_.p2, [1, 3]); if (t >= T_.p2 && t < w(4) - .1) { const q = eio((t - T_.p2) / .45); pp = [lerp(X(3), X(1), q), .1 + .9 * sin(PI * q), lerp(Z(1), Z(3), q)]; }
      probe.visible = !!pp; if (pp) probe.position.set(...pp);
      // the pairs
      dom.forEach((o, i) => { const a = T_.pairs + i * .13, q = eo(up(t, a, .35)); o.visible = t >= a && t < inT; const [x, z] = mid(PAIRS[i]); const hi = t >= T_.pins + i * .1; o.position.set(x, lerp(2.6, .03, q), z); });
      // the man who stood on it
      const root = s.P.b.root; root.visible = t >= inT; if (t >= inT) { const q = eo(up(t, inT, .8)); root.position.set(lerp(3.6, .95, q), .2 + .35 * sin(PI * q), 1.5); root.rotation.set(0, -.12, 0); root.scale.setScalar(1.05); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_, gh = s.ghost(t), q3 = (x, z, y = .02) => P([x, y, z]);
    const rect = (x0, z0, x1, z1, col, lw, o = {}) => k.pts([q3(x0, z0, o.y), q3(x1, z0, o.y), q3(x1, z1, o.y), q3(x0, z1, o.y)], col, lw, { close: 1, ...o });
    // its size, while it floats
    if (past('2@2') && t < T_.sink) N(2, i => { const p = P([(i ? .5 : -.5), 1.55, 0]); k.disc(String(i + 1), p[0], p[1] - 20, 42, 'g', { k: up(t, at('2@2') + i * .15) }); });
    if (past('2@across') && t < T_.sink + .5) { k.tag(past('2@down') ? 'down?' : 'across?', P([0, 2.5, 0]), 'w', { z: 60, k: on('2@across', .3) }); }
    if (gh) { const [x, z, across] = gh, hw = across ? .94 : .44, hd = across ? .44 : .94; rect(x - hw, z - hd, x + hw, z + hd, AM, 11, { y: t >= T_.hop ? .26 : .02, dash: [26, 16] }); }
    if (t > T_.sink + .5 && t < at('3')) mono(g, '?', ...P([0, .1, 0]).slice(0, 2), 190, WH, 'center', up(t, T_.sink + .5));
    for (const [a, r, c] of [[T_.p1, 1, 3], [T_.p2, 3, 1]]) if (t > a + .5 && t < at('4') - .15) { const p = P([X(c), .05, Z(r)]); k.cross(p[0], p[1], 40, 'w', up(t, a + .5), 14); }
    if (past('3@one') && !past(4)) k.tag('1 test, 1 square', P([0, 0, -3.6]), 'b', { z: 56, k: on('3@one', .3) });
    // one dark, one light
    if (gh && past('6@dark') && t < T_.lights) { const [x, z, across] = gh, a = [x - (across ? .5 : 0), z - (across ? 0 : .5)], b = [x + (across ? .5 : 0), z + (across ? 0 : .5)]; for (const [px, pz] of [a, b]) { const light = abs(Math.round(px) + Math.round(pz)) % 2 === 1; k.tag(light ? 'light' : 'dark', P([px, .4, pz]), light ? 'g' : 'w', { z: 48 }); } }
    // the light squares, numbered as they are tested
    if (t >= T_.lights && t < T_.in11) LIGHT.forEach(([r, c], i) => { if (!s.seen(i, t)) return; const p = P([X(c), .04, Z(r)]); mono(g, String(i + 1), p[0], p[1], 84, BG, 'center'); });
    if (past('8@11') && t < T_.pairs) k.tag('only 11?', P([0, 1.2, 0]), 'g', { z: 110, k: on('8@11', .3) });
    // the pairs, counted
    if (past('8@fit') && !past(9)) PAIRS.forEach((p, i) => { const q = cl((t - at('8@fit') - i * .08) / .2); if (q > 0) { const [x, z] = mid(p), v = P([x, .26, z]); mono(g, String(i + 1), v[0], v[1], 74, i % 2 ? BG : WH, 'center', q); } });
    if (t > T_.spare && !past(9)) { rect(X(4) - .45, Z(4) - .45, X(4) + .45, Z(4) + .45, WH, 10); k.tag('1 spare', P([X(4) - .2, 0, 3.25]), 'w', { z: 54, k: up(t, T_.spare) }); }
    if (t >= T_.pins && t < s.gst) PAIRS.forEach((p, i) => { const q = cl((t - T_.pins - i * .1) / .25); if (q <= 0) return; const [x, z] = mid(p), v = P([x, .26, z]); k.disc('1', v[0], v[1] - 14, 40, 'g', { k: q }); });
  },
});
}
// ================================================================== 333 · two trades. The price is a roller coaster, day 1 to day 10. A glass cut slides between the days
{
const PV = [13, 1, 5, 19, 15, 13, 2, 18, 2, 3], XD = i => i - 4.5, YP = p => .3 + p * .22;
const best = a => { let m = 0; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) m = Math.max(m, a[j] - a[i]); return m; };
const TOT = N(9, k => [best(PV.slice(0, k + 1)), best(PV.slice(k + 1))]);
const onTrack = u => { const i = Math.min(8, Math.max(0, Math.floor(u))), f = cl(u - i); return [lerp(XD(i), XD(i + 1), f), lerp(YP(PV[i]), YP(PV[i + 1]), f), Math.atan2(YP(PV[i + 1]) - YP(PV[i]), 1)]; };
F.QQ333 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 13, ask: 4, feats: ['quant_puzzles', 'timed_oa_prep', 'interview_questions'], music: 'funk*.45', cy: [830, 960, 650], y0: 990,
  cast: { t: ['s3 h:slick/dark t:suit/slate l:black f:black hat:bowler/slate nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 't:sad+rest+look>cam', 13: 't:flat+rest+look>cam' },
  facts: [['2@10', 'days:', '10', 'b'], ['3@twice', 'buy and sell:', 'twice', 'g'], ['3@before', 'one', 'at a time', 'n']],
  work: [['6@£1', 'one trade: 19 − 1 = {g|18}'], ['7@cut', 'cut: one trade each side'], ['9@18', 'left {n|18}', '9@16', '  +  right {n|16}'], ['10@no', 'no other cut beats it']], answer: ['11@£34', '£34'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    s.add(B(14, .3, 5, '#222222', 0, -.3, -.4), B(30, 20, .2, '#0d0d0d', 0, -6, -4));
    // the track, day by day: a post up to each price and a rail to the next
    const post = PV.map((p, i) => { const o = G(C(.07, .09, YP(p) - .1, '#6a6a6a', 0, 0, -.1, 10), C(.17, .17, .14, '#f0f0f0', 0, YP(p) - .14, 0, 14).at(0, YP(p) - .14, 0)).at(XD(i), 0, 0); s.add(o); return o; });
    const rail = N(9, i => { const o = G(...[-.24, .24].map(z => rod([XD(i), YP(PV[i]), z], [XD(i + 1), YP(PV[i + 1]), z], .07, '#d8d8d8'))); s.add(o); return o; });
    const cart = () => { const o = G(R(.64, .3, .66, '#ffb838', 0, .1, 0, .09), ...[-1, 1].flatMap(q => [-1, 1].map(p => C(.11, .11, .08, '#777777', 0, 0, 0, 14).rx(PI / 2).at(q * .21, .11, p * .3)))); s.add(o); return o; };
    const c1 = cart(), c2 = cart();
    const wall = G(B(.1, 5.4, 1.3, '#ffffff+@.22', 0, 0, 0), ...[-1, 1].map(q => rod([0, 0, q * .65], [0, 5.4, q * .65], .05, '#ffffff!')), rod([0, 5.4, -.65], [0, 5.4, .65], .05, '#ffffff!'), poly([[-.3, 5.8], [.3, 5.8], [0, 5.42]], .2, '#ffffff!', 0, 0, 0)); s.add(wall);
    // where the cut is: 1..9 means between day k and day k+1
    const T_ = s.T_ = { cut: w(7, 'cut') - .15, early: w(8, 'early') - .35, late: w(8, 'late') - .35, sweep: w(8, 'try') - .1, here: w(9, 'here') - .35, a1: w(6, '£1') - .1, a2: w(6, '£19') - .5, b1: w(9, '£2') - .15, b2: w(9, '£18') - .45, q: w(12) - .55 };
    const KEYS = [[T_.cut, 5], [T_.sweep, 5], [T_.sweep + .5, 3], [T_.early, 2], [w(8, 'late') - 1.1, 2], [T_.late, 9], [T_.here - .1, 9], [T_.here + .35, 4]];
    s.cutk = t => { let v = KEYS[0][1]; for (let i = 1; i < KEYS.length; i++) { const [a, k] = KEYS[i]; if (t < a) break; v = lerp(v, k, eio((t - a) / .45)); } return v; };
    s.cutOn = t => t >= T_.cut && t < w(11) - .2;
    const ride = (t, t0, t1, a, b) => lerp(a, b, eio((t - t0) / Math.max(.1, t1 - t0)));
    s.sfx.push({ n: 'train', t: T_.a1 + .3, g: .25 }, { n: 'coin', t: w(6, '18'), g: .45 }, { n: 'swish', t: T_.cut, g: .4 }, { n: 'slide', t: T_.sweep, g: .35 }, { n: 'slide', t: T_.late, g: .35 }, { n: 'thud', t: T_.here + .5, g: .5 }, { n: 'coin', t: w(9, '18'), g: .4 }, { n: 'coin', t: w(9, '16'), g: .4 }, ...N(9, i => ({ n: 'tick', t: w(10, 'no') - .2 + i * .1, g: .3 })));
    const k0 = opening(s, 'CITADEL', 'Two trades #333', 0, 3.2, 3, .7);
    s.gst = T_.q; s.labA = t => 1 - up(t, T_.q, .3); s.sfx.push({ n: 'swish', t: T_.q, g: .4 });
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 2.5, 0], az: -14, el: 9, h: 19.4, fov: 30 }, 1.6], ['4+-.4', { at: [0, 2.6, 0], az: -7, el: 6, h: 19.4, fov: 30 }, 1.1], ['6+-.6', { at: [0, 3.05, 0], az: 0, el: 3, h: 19.2, fov: 26 }, 1.1], [{ t: T_.q }, { at: [XD(3), YP(19) + .72, 0], az: -12, el: 5, h: 5.6, fov: 34 }, 1]], .15);
    return t => {
      post.forEach((o, i) => { const q = eo(up(t, w(2, 'price') - .2 + i * .2, .4)), pre = t < 2 ? 1 : q; o.scale.y = Math.max(.02, pre); });
      rail.forEach((o, i) => { o.visible = t < 2 || t >= w(2, 'price') + .1 + i * .2; });
      // cart 1
      let u1 = 0, v1 = false, u2 = 6, v2 = false;
      if (t >= w(3, 'buy') - .2 && t < w(4) - .2) { v1 = true; u1 = ride(t, w(3, 'buy'), w(3, 'twice'), 1, 3); if (t > w(3, 'sell') - .2) { v2 = true; u2 = ride(t, w(3, 'buy#2') - .2, w(3, 'again') + .2, 6, 7); } }
      if (t >= w(4) - .2 && t < T_.a1) { v1 = true; u1 = 4.5 + 4.5 * sin((t - w(4)) * .8 - 1.2); }
      if (t >= T_.a1 && t < T_.cut) { v1 = true; u1 = ride(t, T_.a2, w(6, '£19') + .4, 1, 3); }
      if (t >= T_.here + .5 && t < T_.q) { v1 = true; u1 = ride(t, w(9, 'make') - .2, w(9, '18') + .2, 1, 3); if (t >= T_.b1) { v2 = true; u2 = ride(t, T_.b2, w(9, '£18') + .3, 6, 7); } }
      const put = (o, u, vis, sc = 1) => { o.visible = vis; const [x, y, a] = onTrack(u), flat = Math.abs(u - Math.round(u)) < .02 ? 0 : a; o.position.set(x, y + .08, 0); o.rotation.z = flat; o.scale.setScalar(sc); };
      put(c1, u1, v1); put(c2, u2, v2);
      const kk = s.cutk(t); wall.visible = s.cutOn(t) && t < T_.q; wall.position.set(kk - 5, lerp(7, 0, eo(up(t, T_.cut, .4))), 0);
      // the man in the cart at the top
      const root = s.P.t.root; root.visible = t >= T_.q; if (t >= T_.q) { c1.visible = true; c2.visible = false; c1.position.set(XD(3), YP(19) + .06, .1); c1.rotation.z = 0; c1.scale.setScalar(1.45); root.position.set(XD(3), YP(19) - .22 + .03 * sin(t * 3), .1); root.rotation.set(0, -.12, 0); root.scale.setScalar(.95); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_;
    const top = (i, d = .55) => P([XD(i), YP(PV[i]) + d, 0]);
    // prices and days
    PV.forEach((p, i) => { const q = cl((t - at('2@price') - .1 - i * .2) / .25); if (q <= 0) return; const hot = (past('6@£1') && !past(7) && (i === 1 || i === 3)) || (past('9@here') && !past(10) && ((i === 1 && past('9@18')) || (i === 3 && past('9@18')) || (i === 6 && past('9@£2')) || (i === 7 && past('9@£18')))); const up_ = i === 1 || i === 6 || i === 8 ? -.55 : .72; k.tag('£' + p, top(i, up_), hot ? 'g' : 'w', { z: 42, k: q }); mono(g, String(i + 1), ...P([XD(i), -.62, 1]).slice(0, 2), 40, G1, 'center', q * (1 - on(6, .3))); });
    if (past(2) && !past(5)) mono(g, 'day', ...P([0, -1.35, 1]).slice(0, 2), 42, G2, 'center', on('2@days', .3));
    const badge = (i, str, c, q, d = .72, dx = 0) => k.tag(str, top(i, d), c, { z: 46, k: q, dx });
    // two trades, one after the other
    if (past('3@buy') && !past(4)) { badge(1, 'buy', 'w', on('3@buy', .3), .6); badge(3, 'sell', 'g', on('3@sell', .3), .72, -125); badge(6, 'buy', 'w', on('3@buy#2', .3), .6); badge(7, 'sell', 'g', on('3@again', .3), .72, 125); if (past('3@first')) k.tag('1st', P([XD(2), 6.1, 0]), 'b', { z: 56, k: on('3@first', .3) }); if (past('3@again')) k.tag('then 2nd', P([XD(6.5), 6.1, 0]), 'b', { z: 56, k: on('3@again', .3) }); }
    // just one trade
    if (past('6@£1') && !past(7)) { badge(1, 'buy', 'w', on('6@£1', .3), .6); badge(3, 'sell', 'g', on('6@£19', .3), .72, -125); if (past('6@18')) k.tag('+18', P([1.4, 5.9, 0]), 'g', { z: 100, k: on('6@18', .3) }); }
    // what each side of the cut makes
    if (s.cutOn(t) && t > T_.cut + .3 && !past(10)) { const kk = Math.round(s.cutk(t)), [l, r] = TOT[kk - 1], cx = XD(0) + s.cutk(t) - .5, y = 6.1; const side = (x, str, good) => k.tag(str, P([x, y, 0]), good ? 'g' : 'w', { z: 64 });
      const lx = Math.max(-3.2, Math.min(-1.9, (cx - 5) / 2)), rx = Math.min(2.7, Math.max(1.9, (cx + 5) / 2));
      if (!past(8)) { k.tag('trade 1', P([-2.4, y, 0]), 'w', { z: 56, k: on('7@left', .3) }); k.tag('trade 2', P([2.4, y, 0]), 'w', { z: 56, k: on('7@right', .3) }); }
      else if (!past('9@here')) { side(lx, past('8@miss') && kk <= 2 ? '+' + l + ' no climb' : '+' + l); side(rx, past('8@nothing') && kk >= 9 ? '+' + r + ' nothing' : '+' + r); }
      else { if (past('9@18')) side(-2.4, 'left +' + l, true); if (past('9@16')) side(2.4, 'right +' + r, true); } }
    if (past('9@£2') && !past(10)) { badge(6, 'buy', 'w', on('9@£2', .3), .6); badge(7, 'sell', 'g', on('9@£18', .3), .72, 125); }
    // every cut, added up
    if (past('10@no') && !past(11)) { TOT.forEach(([l, r], i) => { const q = cl((t - at('10@no') + .2 - i * .1) / .2); if (q <= 0) return; const p = P([XD(i) + .5, 6.1, 0]); k.tag(String(l + r), p, l + r === 34 ? 'g' : 'w', { z: 40, k: q }); }); }
    if (past('11@£34') && t < s.gst) k.tag('18 + 16 = £34', P([0, 6.1, 0]), 'g', { z: 76, k: on('11@£34', .3) });
  },
});
}
// ================================================================== 364 · broken lock. A great padlock on a chain, by a shed. Three drums you can read, and a board of codes under it
{
const AP = .9, SECRET = [2, 7, 3], LOW = N(16, i => { const a = Math.floor(i / 4) + 1, b = i % 4 + 1, c = 4 - (a + b) % 4; return [a, b, c]; });
const num = n => texq(1.3, .74, (g, W, H) => { g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, W, H); g.fillStyle = '#0a0a0a'; g.font = `${H * .9}px Mono`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), W / 2, H * .55); }, 0, 0, 0, 0, { res: 260 });
const TG = (i, side) => [(i % 4 - 1.5) * 1.45, 2.2 - Math.floor(i / 4) * .6];
F.QQ364 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 13, ask: 4, feats: ['quant_puzzles', 'brainteasers', 'interview_questions'], music: 'quirky*.5', cy: [820, 960, 640], y0: 988,
  cast: { p: ['s3 h:buzz/dark t:puffer/slate l:navy f:black hat:beanie/white beard:ginger nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'p:smug+hold+look>cam', 13: 'p:happy+hold+look>cam' },
  facts: [['2@3', 'dials:', '3, each 1 to 8', 'b'], ['3@2', 'opens with', 'any 2 right', 'g'], ['4@sure', 'be', 'sure', 'n']],
  work: [['6@64', 'skip a dial: 8 × 8 = {s|64}'], ['7@least', 'two right ones share a half'], ['9@16', 'low codes, total 4s: {n|16}'], ['10@16', 'high codes too:      {n|16}']], answer: ['11@32', '32 codes'],
  set(s) {
    const w = (n, q) => s.wt(n, q);
    // the yard at night: a shed, a fence, ground
    s.add(B(30, .3, 14, '#141414', 0, -.9, 0), B(30, 20, .2, '#0b0b0b', 0, -5, -6), B(3.6, 4.4, .6, '#262626', 3.6, -.6, -4.6), poly([[-2.2, 0], [2.2, 0], [0, 1.5]], .9, '#3a3a3a', 3.6, 3.8, -4.6), B(1.3, 2.9, .1, '#0a0a0a', 3.2, -.6, -4.25), ...N(6, i => B(.04, 4.4, .02, '#161616', 2.1 + i * .6, -.6, -4.28)), ...N(8, i => B(.28, 2.4, .2, '#202020', -6.4 + i * .75, -.6, -4.4)), B(5.8, .2, .1, '#242424', -3.8, 1.1, -4.25));
    const lock = G(R(5.3, 2.7, .9, '#5a5a5a', 0, .25, -.1, .3), R(4.9, 2.3, .1, '#222222', 0, .45, .34, .15)); s.add(lock);
    const shack = G(T(1.55, .24, '#c8c8c8', 0, 0, 0, 36, undefined, PI, 10), ...[-1, 1].map(q => C(.24, .24, 1.0, '#c8c8c8', q * 1.55, -1.0, 0, 16))).at(0, 3.15, -.1); lock.add(shack);
    // chain off to both sides
    const chain = G(...[-1, 1].flatMap(q => N(7, i => T(.3, .085, '#8a8a8a', q * (2.85 + i * .48), 1.55 - .08 * i + .05 * i * i, -.3, 14).sc(1.15, .8, 1).rx(i % 2 ? PI / 2.4 : 0)))); lock.add(chain);
    const drum = [-1, 0, 1].map(q => { const d = G(...N(8, j => { const f = num(j + 1), a = j * TAU / 8; f.position.set(0, sin(a) * AP, cos(a) * AP); f.rotation.x = -a; return f; }), ...[-1, 1].map(e => D(AP / cos(PI / 8), '#8a8a8a', e * .67, 0, 0, 8).ry(PI / 2))); d.position.set(q * 1.6, 1.6, .25); lock.add(d); return d; });
    for (const q of [-1, 0, 1]) lock.add(...[-.42, .42].map(y => B(1.42, .07, .07, '#ffffff!', q * 1.6, 1.565 + y, 1.19)));
    const hood = G(R(1.45, 1.95, .3, '#333333', 1.6, .62, 1.12, .12), texq(1.2, .5, (g, W, H) => { g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, W, H); g.fillStyle = '#0a0a0a'; g.font = `${H * .72}px Mono`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ANY', W / 2, H * .56); }, 1.6, 1.6, 1.29)); lock.add(hood);
    // 64 little pins, then the boards of codes
    const pins = N(64, i => { const a = R(.28, .28, .14, '#3a3a3a', (i % 8 - 3.5) * .34, 2.45 - Math.floor(i / 8) * .34, 0, .05), b = R(.28, .28, .15, '#d8d8d8', 0, 0, 0, .05); b.position.copy(a.position); s.add(a, b); return { a, b }; });
    const board = side => { const o = G(); const tags = N(16, i => { const [x, y] = TG(i); const a = R(1.32, .52, .14, '#2e2e2e', x, y - .26, 0, .08), b = R(1.32, .52, .15, '#ffb838', x, y - .29, 0, .08); o.add(a, b); return { a, b }; }); o.tags = tags; s.add(o); return o; };
    const lowB = board(0), highB = board(1);
    const bins = G(...[-1, 1].map(q => G(B(2.5, .12, 1.0, '#9a9a9a', 0, 0, 0), ...[-1, 1].map(e => B(.12, 1.0, 1.0, '#9a9a9a', e * 1.25, 0, 0)), B(2.5, 1.0, .1, '#2a2a2a', 0, 0, -.5)).at(q * 1.6, .15, 0))); s.add(bins);
    const balls = N(3, () => { const b = S(.44, '#ffb838!', 0, 0, 0, 2); s.add(b); return b; });
    const T_ = s.T_ = { spin: w(2, '1') - .2, try: w(3, '2') - .35, shut: w(4) - .35, work: w(6) - .2, skip: w(6, 'ignore') - .05, n64: w(6, 'everything') - .1, split: w(7, 'split') - .1, three: w(7, '3') - .1, fall: w(7, '3') + .25, grid: w(8) - .15, pick: w(8, 'Pick') - .1, third: w(8, 'there') - .1, all: w(9) + .1, open: w(9, 'must') - .1, high: w(10, 'high') - .4, big: w(11) - .35 };
    s.PT = LOW.findIndex(c => c[0] === 2 && c[2] === 3);   // the low code that gets this lock: 2 3 3
    s.lockK = t => eio((t - T_.work) / .8) * (1 - eio((t - T_.big) / .7));
    s.open = t => Math.max(up(t, T_.try + .55, .25) * (1 - up(t, T_.shut - .1, .2)), up(t, T_.open + .4, .25) * (1 - up(t, T_.high - .3, .2)), up(t, T_.big + .7, .3));
    // what each drum shows
    const seq = i => { const K = [[0, [1, 1, 1][i]]]; const to = (a, v, d = .35) => K.push([a, v, d]);
      to(T_.spin + i * .12, 9 + [0, 2, 4][i], 1.6); to(T_.try, SECRET[i] === 7 ? 7 : i === 2 ? 5 : 2, .5); to(T_.shut + i * .1, [6, 1, 8][i], .6); to(T_.skip, [1, 1, 5][i], .3);
      N(10, j => { if (i < 2) to(T_.n64 + j * .2, i === 1 ? j % 8 + 1 : Math.floor(j / 3) + 1, .15); }); to(T_.grid, [1, 1, 1][i], .4); to(T_.pick, [2, 3, 1][i], .4); to(T_.third + .25, [2, 3, 3][i], .4); to(T_.all, [1, 1, 2][i], .3); to(T_.open, [2, 3, 3][i], .4); to(T_.high + .2, [6, 7, 7][i], .5); to(T_.big, [2, 7, 7][i], .5);
      return K.sort((a, b) => a[0] - b[0]); };
    const SQ = N(3, seq); s.val = (i, t) => { let v = SQ[i][0][1]; for (const [a, to, d] of SQ[i].slice(1)) { if (t < a) break; v = lerp(v, to, eio((t - a) / d)); } return v; };
    s.sfx.push({ n: 'click', t: T_.try + .45, g: .6 }, { n: 'ding', t: T_.try + .65, g: .45 }, { n: 'click', t: T_.shut, g: .5 }, { n: 'slideup', t: T_.work, g: .35 }, ...N(8, i => ({ n: 'tick', t: T_.n64 + i * .2, g: .3 })), ...N(3, i => ({ n: 'pop', t: T_.fall + i * .5 + .4, g: .4 })), { n: 'click', t: T_.third + .4, g: .6 }, { n: 'ding', t: T_.open + .55, g: .5 }, { n: 'swish', t: T_.high, g: .4 }, { n: 'ding', t: T_.big + .8, g: .55 }, { n: 'click', t: w(12, 'cutters'), g: .6 });
    const k0 = opening(s, 'VIRTU FINANCIAL', 'Broken lock #364', 0, 1.9, 3.2, .86);
    const own = guest(s, 'p', { from: 'right', x: 540, y: 560, h: 215, yaw: -.08 });
    // bolt cutters, held across his chest
    const jaw = [-1, 1].map(q => { const o = G(rod([0, 0, 0], [q * .3, -.55, 0], .045, '#d8d8d8'), rod([q * .21, -.39, 0], [q * .3, -.55, 0], .075, '#ffb838'), poly([[0, 0], [-q * .2, .08], [-q * .07, .3], [-q * .01, .12]], .07, '#ffffff', 0, 0, 0)); o.position.set(0, .9, .42); s.P.p.root.add(o); return o; });
    s.P.p.root.add(S(.07, '#555555', 0, .9, .46, 1));
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 2.0, 0], az: -14, el: 6, h: 11.2, fov: 30 }, 1.6], ['4+-.4', { at: [0, 2.3, 0], az: -6, el: 4, h: 13.4, fov: 30 }, 1.1], [{ t: T_.work }, { at: [0, 2.4, 0], az: 0, el: 3, h: 14.6, fov: 26 }, .9], [{ t: T_.big }, { at: [0, 2.3, 0], az: 8, el: 5, h: 12.5, fov: 30 }, .9]], .2);
    return t => {
      own(t); const gone = t >= s.gst, lk = s.lockK(t), big_ = eio((t - T_.big) / .7), sc = lerp(lerp(1, .88, big_), .44, lk); lock.scale.setScalar(sc); lock.position.y = lerp(0, 2.95, lk); lock.visible = !gone;
      const op = s.open(t); shack.position.y = 3.15 + .75 * back(cl(op)) * (op > 0 ? 1 : 0); shack.position.x = 0;
      drum.forEach((d, i) => { d.rotation.x = (s.val(i, t) - 1) * TAU / 8; });
      hood.visible = t >= T_.skip && t < T_.split; hood.position.y = 2.5 * (1 - eo(up(t, T_.skip, .3)));
      const n64 = t >= T_.n64 && t < T_.split; pins.forEach((p, i) => { const q = up(t, T_.n64 + i * .028, .15), v = n64 && t < T_.split - .05; p.a.visible = v && q <= 0; p.b.visible = v && q > 0; });
      bins.visible = t >= T_.split && t < T_.grid; bins.position.y = -2 * (1 - eo(up(t, T_.split, .35)));
      balls.forEach((b, i) => { const a = T_.fall + i * .5, q = eio((t - a) / .5); b.visible = t >= T_.three + i * .12 && t < T_.grid; const hi = SECRET[i] > 4, from = [(i - 1) * 1.6 * sc, 1.6 * sc + lock.position.y, 1.5], to = [hi ? 1.6 : -1.6 + (i ? .55 : -.55), .75, .2]; b.position.set(lerp(from[0], to[0], q), lerp(from[1], to[1], q) + sin(PI * q) * .5, lerp(from[2], to[2], q)); b.scale.setScalar(Math.max(.01, back(up(t, T_.three + i * .12, .3)))); });
      // the boards
      const split = eio((t - T_.high) / .6), big = eio((t - T_.big) / .4);
      lowB.visible = t >= T_.grid && big < 1 && !gone; highB.visible = t >= T_.high && big < 1 && !gone;
      lowB.position.set(lerp(0, -1.88, split), lerp(0, .55, split), 0); highB.position.set(lerp(7, 1.88, split), .55, 0); lowB.scale.setScalar(lerp(1, .62, split) * (1 - big)); highB.scale.setScalar(.62 * Math.max(.01, 1 - big));
      lowB.tags.forEach((o, i) => { const q = back(up(t, T_.grid + i * .025)); const lit = (i === s.PT && t > T_.open) || (t > T_.pick + .2 && t < T_.all && i === 6) || (t >= T_.all && t < T_.open && t > T_.all + i * .03); o.a.visible = q > 0 && !lit; o.b.visible = q > 0 && lit; });
      highB.tags.forEach(o => { o.a.visible = true; o.b.visible = false; });
      jaw.forEach((o, i) => { o.visible = gone; o.rotation.z = (i ? 1 : -1) * (.02 + .16 * (s.speaker(t)?.who === 'p' ? Math.abs(sin(t * 9)) : .3)); });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_, lk = s.lockK(t), sc = lerp(lerp(1, .88, eio((t - T_.big) / .7)), .44, lk), ly = lerp(0, 2.95, lk), L = (x, y, z = 1.3) => P([x * sc, y * sc + ly, z * sc]);
    if (t > 2.1 && t < s.gst) N(3, i => { if (i === 2 && t >= T_.skip && t < T_.split) return; const p = L((i - 1) * 1.6, 1.6, 1.2); k.tag(String((Math.round(s.val(i, t)) - 1) % 8 + 1), p, 'w', { z: lerp(100, 52, lk) }); });
    if (past('2@1') && !past(3)) k.tag('1 to 8', L(0, -.55), 'b', { z: 66, k: on('2@1', .3) });
    if (past('2@3') && !past('2@1')) N(3, i => k.disc(String(i + 1), ...L((i - 1) * 1.6, -.45).slice(0, 2), 44, 'g', { k: cl((t - at('2@3') - i * .12) / .25) }));
    if (past('3@broken') && !past('3@opens')) k.tag('BROKEN', L(0, -.55), 'g', { z: 76, k: on('3@broken', .3) });
    // two right is enough
    if (t > T_.try + .5 && t < T_.shut) { N(3, i => { const p = L((i - 1) * 1.6, .05), q = up(t, T_.try + .5 + i * .1); if (i < 2) k.tick(p[0], p[1] + 34, 36, 'n', q, 15); else k.cross(p[0], p[1] + 34, 30, 'w', q, 13); }); if (past('3@any')) k.tag('OPEN!', L(0, 3.65), 'g', { z: 80, k: on('3@any', .3) }); }
    // skipping a dial
    if (past('6@64') && t < T_.split) k.tag('64 codes', P([0, 1.26, .3]), 'g', { z: 90, k: on('6@64', .3) });
    // the two halves
    if (t > T_.split && t < T_.grid) { const q = up(t, T_.split + .25); k.tag('1 to 4', P([-1.6, 1.65, .6]), 'w', { z: 58, k: on('7@1', .3) }); k.tag('5 to 8', P([1.6, 1.65, .6]), 'w', { z: 58, k: on('7@5', .3) });
      N(3, i => { if (t < T_.three + i * .12) return; const hi = SECRET[i] > 4, a = T_.fall + i * .5, e = eio((t - a) / .5), lkS = sc, from = [(i - 1) * 1.6 * lkS, 1.6 * lkS + ly, 1.5], to = [hi ? 1.6 : -1.6 + (i ? .55 : -.55), .75, .2], p = P([lerp(from[0], to[0], e), lerp(from[1], to[1], e) + sin(PI * e) * .5, lerp(from[2], to[2], e) + .45]); mono(g, String(SECRET[i]), p[0], p[1], 70, BG, 'center', q); });
      if (past('7@least')) k.tag('2 share a half', P([-.9, 2.35, .5]), 'g', { z: 56, k: on('7@least', .3) }); }
    // the codes
    const big = up(t, T_.big, .2), split = eio((t - T_.high) / .6);
    if (t >= T_.grid && big <= 0) { const draw = (ox, oy, f, hi) => LOW.forEach((c, i) => { if (!hi && t < T_.grid + i * .025 + .15) return; const [x, y] = TG(i), p = P([ox + x * f, oy + y * f, .12]); const lit = !hi && ((i === s.PT && t > T_.open) || (t > T_.pick + .2 && t < T_.all && i === 6) || (t >= T_.all + i * .03 && t < T_.open)); const known = hi || t > T_.third + .25 + (i === 6 ? 0 : .35 + i * .035); const d = c.map(v => hi ? v + 4 : v); mono(g, split > .5 ? `${d[0]}${d[1]}${d[2]}` : `${d[0]} ${d[1]} ${known ? d[2] : '?'}`, p[0], p[1], split > .5 ? 46 : 54, lit ? BG : WH, 'center'); });
      draw(lerp(0, -1.88, split), lerp(0, .55, split), lerp(1, .62, split), false); if (t >= T_.high + .1) draw(lerp(7, 1.88, split), .55, .62, true); }
    if (t > T_.grid + .3 && t < T_.pick) k.tag('say 2 are low', P([0, 2.74, 0]), 'w', { z: 48, k: up(t, T_.grid + .3) });
    if (t > T_.pick && t < T_.all) k.tag(past('8@add') || past('8@multiple') ? '2 + 3 + 3 = 8' : '2, 3, then ?', P([0, 2.74, 0]), 'g', { z: 50, k: up(t, T_.pick) });
    if (t > T_.open + .4 && t < T_.high) { N(3, i => { if (i === 1) return; const p = L((i - 1) * 1.6, .05); k.tick(p[0], p[1] + 18, 24, 'n', up(t, T_.open + .4), 11); }); if (!past('9@16')) k.tag('two dials right', P([0, 2.74, 0]), 'g', { z: 48, k: up(t, T_.open + .4) }); }
    if (past('9@16') && t < T_.high) k.tag('16 low codes', P([0, 2.74, 0]), 'g', { z: 50, k: on('9@16', .3) });
    if (t > T_.high + .5 && big <= 0) { k.tag('low: 16', P([-1.88, .35, 0]), 'w', { z: 52 }); k.tag('high: 16', P([1.88, .35, 0]), 'w', { z: 52, k: up(t, T_.high + .5) }); if (past('10@less')) k.tag("can't do fewer", P([0, 2.45, 0]), 'g', { z: 52, k: on('10@less', .3) }); }
    if (past('11@32') && t < s.gst) k.tag('16 + 16 = 32', P([0, 3.3, .6]), 'g', { z: 70, k: on('11@32', .3) });
  },
});
}
export default F;
