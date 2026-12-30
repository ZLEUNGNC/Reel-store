// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const sign0 = (firm, title, lw = .8) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 });
const base = { look: LOOK, post: hacker, mood: 'nightin' };
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
// the sign for a camera that looks down by `el` degrees from the start
const signEl = (s, firm, title, x, y, z, el, lw) => { intro(s, sign0(firm, title, lw), x, y, z, { up: 9, t0: 1.15, rx: -el * PI / 180 }); return [{ t: 0 }, { at: [x, y, z], el, h: 7.3, fov: 30 }, 0]; };
const quad = (g, Q_, fill, line, w = 5, a = 1) => { g.save(); g.globalAlpha *= a; g.beginPath(); Q_.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); } g.restore(); };

// ================================================================== 505 · coins in a row. A card table seen from above: the row across the middle, your dish on the near side, your friend's on the far side
{
const VAL = [4, 7, 9, 3, 12, 8, 6, 11, 30, 5];   // odd places 4+9+12+6+30 = 61, even places 7+3+8+11+5 = 34. Biggest-first takes the 5 and opens the 30
const CX = i => (i - 4.5) * 1.0, DX = k => -3.7 + k * 1.27, DZ = 3.0;
const ROW = i => [CX(i), 0], YOU = k => [DX(k), DZ], FR = k => [DX(k), -DZ];
F.QQ505 = teased({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], music: 'funk*.45', cy: [800, 930, 640], y0: 990,
  cast: { r: ['s2 h:mop/brown t:hoodie/slate l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest', talk: 'talk' }] }, acts: { 12: 'r:sad+shrug+look>cam', 13: 'r:flat+rest+look>cam' },
  facts: [['2@10', '', '10 different coins'], ['3@either', 'take', 'either end', 'g'], ['3@first', 'you', 'go first', 'b']],
  work: [['6@huge', 'biggest first: friend gets {r|30}'], ['7@odds', 'odd places {g|61}, even places 34'], ['8@Take', 'take coin 1: both ends are even'], ['10@odd', 'so every odd coin is yours']], answer: ['11@yes', 'yes: at least half'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the room: a tiled floor, a round rug, the card table with a raised wooden edge, a mug and a lamp at the back corners
    s.add(B(40, .2, 30, '#0a0a0a', 0, -4.4, 0));
    s.add(B(11.4, .4, 9.0, '#1a1a1a', 0, -.45, 0), ...[-1, 1].map(q => R(11.8, .34, .4, '#6a6a6a', 0, -.3, q * 4.6, .1)), ...[-1, 1].map(q => R(.4, .34, 9.6, '#6a6a6a', q * 5.75, -.3, 0, .1)), ...[-1, 1].flatMap(a => [-1, 1].map(b => B(.4, 3.9, .4, '#3a3a3a', a * 5.2, -4.3, b * 4))));
    s.add(G(C(.55, .5, .9, '#9a9a9a', 0, 0, 0, 24), T(.26, .08, '#9a9a9a', .6, .45, 0, 16), C(.46, .46, .04, '#333333', 0, .9, 0, 24)).at(4.6, -.05, -4.7));
    // the two dishes and the strip the row lies on
    for (const z of [-DZ, DZ]) s.add(R(6.6, .06, 1.35, '#0c0c0c', -1.16, -.06, z, .03), ...[-1, 1].map(q => B(6.6, .08, .06, '#8a8a8a', -1.16, -.05, z + q * .68)));
    s.add(B(10.3, .04, 1.3, '#303030', 0, -.06, 0));
    const coins = VAL.map((v, i) => { const g = G(C(.49, .49, .2, '#7a7a7a', 0, 0, 0, 32), T(.48, .035, '#e8e8e8', 0, .2, 0, 32).rx(PI / 2)); s.add(g); return g; });
    const k0 = signEl(s, 'MILLENNIUM', 'Coins in a row #505', 0, 2.2, 3.6, 24, .8);
    // every move: [time, coin (0 = first), where to, seconds]
    const mv = [], go = (t, i, to, d = .45) => mv.push([t, i, to, d]);
    go(w(6, 'each'), 9, YOU(0)); go(w(6, 'friend'), 8, FR(0), .5); go(w(7) - .25, 9, ROW(9)); go(w(7) - .25, 8, ROW(8));
    go(w(8, 'Take'), 0, YOU(0), .55);
    go(w(9, 'take'), 1, FR(0), .5); go(w(9, 'take#2'), 2, YOU(1), .5);
    const K0 = w(10, 'Keep'), step = Math.max(.2, (w(10, 'odd') - K0) / 7);
    [[9, FR(1)], [8, YOU(2)], [7, FR(2)], [6, YOU(3)], [3, FR(3)], [4, YOU(4)], [5, FR(4)]].forEach(([i, to], j) => go(K0 + j * step, i, to, Math.min(.45, step * 1.3)));
    const back_ = w(10, 'evens') - .45; N(10, i => go(back_, i, ROW(i), .55)); go(w(10, 'other') - .1, 9, YOU(0), .5); go(w(11) - .15, 9, ROW(9));
    const fin_ = w(11, 'always') - .1; N(10, i => go(fin_ + Math.floor(i / 2) * .09, i, i % 2 ? FR((i - 1) / 2) : YOU(i / 2), .5));
    mv.sort((a, b) => a[0] - b[0]);
    const posOf = (i, t) => { let p = [...ROW(i)], hop = 0; for (const [q, j, to, d] of mv) { if (j !== i || t < q) continue; const e = cl((t - q) / d); p = [lerp(p[0], to[0], eio(e)), lerp(p[1], to[1], eio(e))]; if (e < 1) hop = sin(PI * e) * .7; } return [p[0], hop, p[1]]; };
    s.my = { posOf, K0, step, back_, fin_ };
    s.sfx.push(...mv.filter((m, i) => i < 14).map(m => ({ n: 'coin', t: m[0] + m[3] * .8, g: .35 })), { n: 'wrong', t: w(6, 'huge'), g: .3 }, { n: 'slide', t: back_, g: .4 }, { n: 'coin', t: fin_ + .5, g: .5 }, { n: 'ding', t: w(11, 'half'), g: .5 });
    const own = guest(s, 'r', { from: 'left', x: 370, y: 630, h: 222, yaw: .18 });
    // the friend's chair, empty
    const chair = G(...[-1, 1].flatMap(q => [B(.14, 1.0, .14, '#b8b8b8', q * .55, -1.0, .45), B(.14, 2.5, .14, '#b8b8b8', q * .55, -1.0, -.45)]), R(1.4, .2, 1.2, '#d8d8d8', 0, 0, 0, .06), R(1.3, .34, .12, '#d8d8d8', 0, 1.05, -.45, .04), R(1.3, .16, .1, '#b8b8b8', 0, .6, -.45, .03)); s.add(chair);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, 0], el: 55, h: 18.7, fov: 22 }, 1.4], [{ t: s.u[4].s - .82 }, { at: [0, 0, 0], el: 55, h: 18.9, fov: 22 }, .9]], .08);
    return t => { own(t); chair.visible = t >= s.gst + .2; if (chair.visible) place(s, t, chair, { x: 760, y: 680, h: 155, unit: 1, up: .6, near: .5, yaw: -.5 });
      coins.forEach((c, i) => { const p = posOf(i, t), a = cl((t - (w(2, '10') - .1 + i * .07)) / .3); c.visible = t < 2.2 || t >= w(2, '10') - .1 + i * .07; const drop = t < 2.2 ? 0 : (1 - eo(a)) * 1.6; c.position.set(p[0], p[1] + drop, p[2]); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = Math.abs(P([.5, 0, 0])[0] - P([-.5, 0, 0])[0]);
    // which coins are lit, and which are dimmed
    let lit = [], focus = null;
    if (past('3@end') && !past(4)) lit = [0, 9];
    if (past(6) && !past(7)) lit = past('6@huge') ? [8] : past('6@open') ? [8] : past('6@biggest') ? [9] : [0, 9];
    if (past('7@odd') && !past('7@even')) lit = [0, 2, 4, 6, 8];
    if (past('7@even') && !past('7@Say')) lit = [1, 3, 5, 7, 9];
    if (past('7@Say') && !past(8)) lit = [0, 2, 4, 6, 8];
    if (past(8) && !past(9)) lit = past('8@friend') ? [1, 9] : past('8@10') ? [1, 9] : past('8@2') ? [1] : past('8@ends') ? [1, 9] : [0];
    if (past(9) && !past(10)) lit = past('9@stuck') ? [3, 9] : past('9@odd') ? [2] : [1, 9];
    if (past(10) && !past(11)) lit = t >= m.back_ ? (past('10@other') ? [9] : [1, 3, 5, 7, 9]) : past('10@odd') ? [0, 2, 4, 6, 8] : [];
    if (past(11)) lit = [0, 2, 4, 6, 8];
    if (lit.length) focus = lit;
    VAL.forEach((v, i) => { const born = t >= at('2@10') - .1 + i * .07; if (!born) return; const q = m.posOf(i, t), p = P([q[0], q[1] + .22, q[2]]), hot = lit.includes(i), big = i === 8 && past('6@huge') && !past(7) ? 1 + .25 * sin(PI * cl((t - at('6@huge')) / .5)) : 1;
      const a = cl((t - (at('2@10') - .1 + i * .07) - .2) / .2); g.save(); g.globalAlpha *= a; g.beginPath(); g.ellipse(p[0], p[1], u * .43 * big, u * .37 * big, 0, 0, TAU); g.fillStyle = hot ? AM : BG; g.fill(); g.restore();
      mono(g, String(v), p[0], p[1], u * .52 * big, hot ? BG : focus ? '#8fcfa8' : WH, 'center', a); });
    // place numbers under the row
    if (past('7@number') && !past('11@at')) { const t0 = at('7@1'), t1 = at('7@10'); N(10, i => { const q = cl((t - lerp(t0, t1, i / 9) + .1) / .2); if (q <= 0) return; const p = P([CX(i), 0, .98]); const hot = lit.includes(i); g.save(); g.globalAlpha *= q; g.fillStyle = hot ? '#4a3208' : BG; g.fillRect(p[0] - u * .42, p[1] - 22, u * .84, 44); g.strokeStyle = hot ? AM : G2; g.lineWidth = 3; g.strokeRect(p[0] - u * .42, p[1] - 22, u * .84, 44); g.restore(); mono(g, String(i + 1), p[0], p[1], 34, hot ? AM : '#8fcfa8', 'center', q); }); }
    const tag = (txt, x, z, col, q, sz = 46) => k.tag(txt, P([x, .1, z]), col, { z: sz, k: q });
    // whose dish is whose
    if (past('2@You') && !past(7)) { tag(past('3@first') && !past(4) ? 'you: first' : 'you', 3.75, DZ, 'g', on('2@You', .3)); }
    if (past('2@friend') && !past(7)) tag('friend', 3.9, -DZ, 'w', on('2@friend', .3));
    if (past('2@turns') && !past(3)) { const y = P([0, 0, 0])[1], x = 540, q = on('2@turns', .4), w_ = on('2@turns+.35', .4); k.arrow(x, y + 60, x, P([0, 0, DZ])[1] - 80, 'g', 12, { k: q }); k.arrow(x, y - 60, x, P([0, 0, -DZ])[1] + 80, 'w', 12, { k: w_ }); }
    if (past('3@end') && !past(4)) [[0, -1], [9, 1]].forEach(([i, q]) => { const p = P([CX(i), .2, -.75]); k.arrow(p[0], p[1] - 130, p[0], p[1] - 20, 'g', 11, { k: on('3@end', .3) }); });
    // biggest first: it opens the 30
    if (past('6@Grabbing') && !past(7)) { tag(past('6@huge') ? 'friend gets 30' : past('6@open') ? '30 opens up' : past('6@biggest') ? '5 beats 4' : 'biggest end?', 0, 1.55, past('6@huge') ? 'r' : 'g', 1, 50); }
    // the two sums
    if (past('7@odd') && !past(8)) tag('odd: 4+9+12+6+30 = 61', 0, 2.3, 'g', on('7@odd', .3), 50);
    if (past('7@even') && !past(8)) tag('even: 7+3+8+11+5 = 34', 0, -1.9, past('7@Say') ? 's' : 'w', on('7@even', .3), 50);
    if (past('7@win') && !past(8)) { const p = P([4.6, 0, 2.3]); k.tick(p[0] - 10, p[1], 34, 'n', on('7@win', .3)); }
    if (past(8) && !past(10)) { const have = [[0, past('8@Take')], [2, past('9@take#2')]].filter(x => x[1]).reduce((a, x) => a + VAL[x[0]], 0); if (have) tag('you ' + have, 3.9, DZ, 'g', 1); const fr = past('9@take') ? 7 : 0; if (fr) tag('friend ' + fr, 3.9, -DZ, 'w', 1); }
    if (past('8@ends') && !past('8@friend')) tag('both ends even', 0, -1.7, 'g', on('8@ends', .3), 50);
    if (past('8@friend') && !past(9)) { tag('friend must take even', 0, -1.7, 'w', on('8@friend', .3), 50); [1, 9].forEach(i => { const p = P([CX(i), .2, -.7]); k.arrow(p[0], p[1], p[0], p[1] - 90, 'w', 9, { k: on('8@friend', .3) }); }); }
    if (past('9@Whatever') && !past('9@odd')) tag(past('9@take') ? 'say they take 2' : 'either one', 0, 1.8, 'w', 1);
    if (past('9@odd') && !past('9@stuck')) tag('coin 3: odd!', -1.8, -1.7, 'g', on('9@odd', .3), 50);
    if (past('9@stuck') && !past(10)) tag('4 and 10: evens again', 0, -1.7, 'g', on('9@stuck', .3), 50);
    if (past(10) && t < m.back_) { const you = [[0, true], [2, true], [8, t > m.K0 + m.step + .2], [6, t > m.K0 + 3 * m.step + .2], [4, t > m.K0 + 5 * m.step + .2]].filter(x => x[1]).reduce((a, x) => a + VAL[x[0]], 0); const fr = [7, 5, 11, 3, 8].filter((v, i) => i === 0 || t > m.K0 + (i - 1) * 2 * m.step + .2).reduce((a, b) => a + b, 0); tag('you ' + you, 3.9, DZ, 'g', 1); tag('friend ' + fr, 3.9, -DZ, 'w', 1); }
    if (past('10@evens') && !past(11)) tag(past('10@other') ? 'then start at coin 10' : 'if evens were bigger', 0, -1.8, 'g', on('10@evens', .3), 50);
    if (past('11@always')) { tag('you 61', 3.9, DZ, 'g', on('11@always', .5)); tag('friend 34', 3.9, -DZ, 'w', on('11@always', .5)); }
    // the money, split: your part against half
    if (past('11@at')) { const q = eio((t - at('11@at')) / .6), y = P([0, 0, 0])[1], x0 = 130, W_ = 820, you = W_ * 61 / 95 * q; g.save(); g.fillStyle = BG; g.fillRect(x0 - 8, y - 48, W_ + 16, 96); g.fillStyle = AM; g.fillRect(x0, y - 40, you, 80); g.strokeStyle = G1; g.lineWidth = 5; g.strokeRect(x0, y - 40, W_, 80); g.restore(); mono(g, '61 of 95', x0 + W_ * .28, y, 48, BG, 'center', q); if (past('11@half')) { k.seg(x0 + W_ / 2, y - 80, x0 + W_ / 2, y + 62, 'w', 9); k.tag('half', [x0 + W_ / 2, y - 112], 'w', { z: 46, k: on('11@half', .3) }); } }
  },
});
}
// ================================================================== 517 · ten stairs. A stairwell seen from the side, the ways written on the face of each stair, a lift shaft behind the low steps
{
const X = i => i - 5.22, HT = i => i * .54, WAYS = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89], LX = -3.0, LZ = -2.3, LB = 3.3;
F.QQ517 = teased({
  ...base, skin: { ...SK.hacker, askZ: 86 }, n: 13, ask: 3, feats: ['Quant puzzles', 'Sequences', 'Timed OA prep'], music: 'techno*.4', cy: [800, 930, 640], y0: 990,
  cast: { k: ['s6 h:pony/dark t:hoodie/orange l:navy f:white lash nomark', 0, 0, 0, { to: 'cam', arm: 'rest', talk: 'talk' }] }, acts: { 12: 'k:smug+shrug+look>cam', 13: 'k:smile+rest+look>cam' },
  facts: [['2@10', '', '10 stairs'], ['2@either', 'each step:', '1 or 2 stairs', 'g']],
  work: [['7@plus', 'ways to 10 = ways to 9 + ways to 8'], ['8@2#2', '1 stair: 1 way. 2 stairs: 2'], ['9@55', '1, 2, 3, 5, 8, 13, 21, 34, 55'], ['10@89', '34 + 55 = {g|89}']], answer: ['11@89', '89 ways'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the stairwell: a brick back wall, the floor, the stairs as solid blocks with a pale tread
    s.add(B(30, 24, .2, '#0b0b0b', 0, -6, -4), ...N(22, j => B(30, .05, .05, '#171717', 0, -3 + j * .7, -3.86)), ...N(22, j => N(9, i => B(.05, .7, .05, '#171717', -11 + i * 2.6 + (j % 2) * 1.3, -3 + j * .7, -3.86))).flat());
    s.add(B(30, .5, 9, '#161616', 0, -.55, 0));
    const stairs = N(10, n => { const i = n + 1, body = c => { const o = R(.96, HT(i), 1.5, c, X(i), 0, -.2, .03); s.add(o); return o; }; s.add(B(1.0, .09, 1.62, '#d8d8d8', X(i), HT(i) - .04, -.18)); return { plain: body('#303030'), hot: body('#8a5608') }; });
    // the lift: two rails, a car with two sliding doors
    s.add(...[-1, 1].map(q => B(.12, 9, .12, '#8a8a8a', LX + q * 1.05, -.1, LZ)));
    const car = G(R(1.9, 2.3, .1, '#141414', 0, 0, -.55, .03), R(2.0, .18, 1.2, '#b8b8b8', 0, -.18, 0, .05), R(2.0, .3, 1.2, '#b8b8b8', 0, 2.3, 0, .05), ...[-1, 1].map(q => B(.14, 2.3, 1.2, '#9a9a9a', q * .93, 0, 0)), S(.1, '#ffb838!', 0, 2.75, .5, 1)); s.add(car);
    const doors = [-1, 1].map(q => { const d = R(.86, 2.28, .08, '#6a6a6a', 0, 0, 0, .02); car.add(d); d.position.set(q * .43, 0, .56); return d; });
    const k0 = signEl(s, 'MORGAN STANLEY', 'Ten stairs #517', 0, 3.2, 3.4, 4, .82);
    // where the climber is: [time, stair, seconds]. stair 0 is the floor, left of stair 1
    const mv = [], go = (t, to, d = .4) => mv.push([t, to, d]);
    go(w(2, '1#2') - .1, 1); go(w(2, '2') - .1, 3, .45); go(w(3) - .3, 0, .6);
    go(w(5, 'top') - .1, 10, .7); go(w(6, 'either') - .15, 9, .35); go(w(6, '1#2') - .15, 10, .4); go(w(6, 'from#2') - .15, 8, .45); go(w(6, '2') - .15, 10, .45);
    go(w(8) - .1, 11.6, .9);
    const spot = i => i < 1 ? [X(0) + .2, 0] : [X(i), HT(i)];
    const where = t => { let p = spot(0), hop = 0, moving = 0, prev = 0, dir = 1; for (const [q, to, d] of mv) { if (t < q) break; const e = cl((t - q) / d), b = to > 10 ? [X(to), HT(10)] : spot(to); p = [lerp(p[0], b[0], eio(e)), lerp(p[1], b[1], eio(e))]; if (e < 1) { hop = sin(PI * e) * .75; dir = to > prev ? 1 : -1; } prev = to; } return { p, hop }; };
    const ride = s.u[11].s - .45; s.my = { where, ride, gone: w(8) + .7 };
    s.labA = t => 1 - cl((t - ride) / .3);
    s.sfx.push(...mv.slice(0, -1).map(m => ({ n: 'thud', t: m[0] + m[2] * .85, g: .3 })), ...N(7, i => ({ n: 'tick', t: w(9, ['3#2', '5', '8', '13', '21', '34', '55'][i]), g: .35 })), { n: 'whoosh', t: ride, g: .4 }, { n: 'ding', t: ride + .75, g: .7 });
    const K = s.P.k.root;
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 2.65, 0], el: 4, h: 19.6, fov: 24 }, 1.4], [{ t: s.u[3].s - .82 }, { at: [0, 2.6, 0], el: 4, h: 19.8, fov: 24 }, .9], [{ t: ride }, { at: [LX, LB + .95, LZ], el: 2, h: 7.0, fov: 30 }, 1.0]], .06);
    return t => {
      const lit = t >= s.wt(12) - 1 ? [] : (() => { const k_ = (a, b) => t >= a && t < b; if (k_(w(2, '10'), w(2, 'Each'))) return N(10, i => i + 1).filter(i => t >= w(2, '10') + i * .07);
        if (k_(w(5, 'top'), w(6, '9'))) return [10]; if (k_(w(6, '9'), w(6, 'from#2'))) return [9]; if (k_(w(6, 'from#2'), w(7))) return [8];
        if (k_(w(7), w(8))) return t > w(7, '8') ? [8] : t > w(7, '9') ? [9] : [10];
        if (k_(w(8), w(8, '1#1'))) return []; if (k_(w(8, '1#1'), w(8, '2#1'))) return [1]; if (k_(w(8, '2#1'), w(9))) return [2];
        if (k_(w(9), w(10))) { const q = ['3', '5', '8', '13', '21', '34', '55']; let n = 0; q.forEach((x, i) => { if (t >= w(9, x) - .05) n = i + 3; }); return n ? [n] : []; }
        if (k_(w(10), w(11))) return t > w(10, '89') - .1 ? [10] : t > w(10, '55') ? [9] : t > w(10, '34') ? [8] : [10]; return t >= w(11) ? [10] : []; })();
      stairs.forEach((o, n) => { const h = lit.includes(n + 1); o.hot.visible = h; o.plain.visible = !h; });
      const rq = eio((t - ride) / .9); car.position.set(LX, t < ride ? -12 : lerp(LB - 4.5, LB, rq), LZ);
      const open = eio((t - (ride + .75)) / .45); doors.forEach((d, i) => { d.position.x = (i ? 1 : -1) * (.43 + .62 * open); d.scale.x = 1 - .72 * open; });
      K.visible = true;
      if (t >= ride) { K.position.set(LX, car.position.y + .02, LZ); K.rotation.set(0, 0, 0); K.scale.setScalar(.95); }
      else { const q = where(t); K.visible = t < s.my.gone && t > 1.9; K.position.set(q.p[0], q.p[1] + q.hop + .05, .25); K.rotation.set(0, .45, 0); K.scale.setScalar(.7); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = Math.abs(P([.5, 2, .55])[0] - P([-.5, 2, .55])[0]);
    const face = (i, y = HT(i) - .27) => P([X(i), Math.max(.25, y), .56]);
    // the numbers on the stairs: which stair it is, along the floor
    if (past('2@10+-.2')) N(10, n => { const i = n + 1, p = P([X(i), -.32, .8]); mono(g, String(i), p[0], p[1], 42, (past('5@top') && i === 10) ? AM : '#7fc79c', 'center', cl((t - at('2@10') - n * .07 + .2) / .2)); });
    // the ways, written on the face of each stair
    const hotW = (n, col, str, q = 1, sz = .5) => { if (q <= 0) return; const p = face(n); g.save(); g.globalAlpha *= q; g.fillStyle = col === 'g' ? AM : BG; g.fillRect(p[0] - u * .41, p[1] - u * .23, u * .82, u * .46); g.restore(); mono(g, str, p[0], p[1], u * sz, col === 'g' ? BG : WH, 'center', q); };
    if (past('7@ways') && !past(8)) [[10, '7@10'], [9, '7@9'], [8, '7@8']].forEach(([n, q], j) => { if (past(q)) hotW(n, (j === 0 ? !past('7@9') : j === 1 ? !past('7@8') : true) ? 'g' : 'w', '?', on(q, .25)); });
    const when_ = [null, '8@1#1', '8@2#2', '9@3#2', '9@5', '9@8', '9@13', '9@21', '9@34', '9@55', '10@89'];
    if (past(8)) N(10, n => { const i = n + 1, q = when_[i]; if (!past(q + '+-.05')) return; const now = i < 10 ? !past((when_[i + 1]) + '+-.05') : true; const inSum = past(10) && !past('10@89') && ((i === 8 && past('10@34')) || (i === 9 && past('10@55'))); hotW(i, now || inSum ? 'g' : 'w', String(WAYS[i]), on(q + '+-.05', .2)); });
    // hops
    const hopArc = (a, b, lbl, col, q) => { if (q <= 0) return; const A = [X(a), HT(a) + .15, .5], Bp = [X(b), HT(b) + .15, .5]; const lift = .55 + .2 * (b - a); const pts = N(17, i => { const f = i / 16; return [lerp(A[0], Bp[0], f), lerp(A[1], Bp[1], f) + sin(PI * f) * lift, .5]; }); k.path(pts, col, 9, { k: q }); if (q > .9) { const e = P(pts[16]), e0 = P(pts[14]), d = Math.atan2(e[1] - e0[1], e[0] - e0[0]); k.pts([[e[0], e[1]], [e[0] - 30 * cos(d - .5), e[1] - 30 * sin(d - .5)], [e[0] - 30 * cos(d + .5), e[1] - 30 * sin(d + .5)]], col, 2, { close: 1, fill: col }); } if (lbl) { const p = P(pts[5]); k.tag(lbl, [Math.max(80, p[0] - 46), Math.max(375, p[1] - 46)], col, { z: 48, k: cl(q * 1.5 - .3) }); } };
    if (past('2@1#2') && !past('2@either+1.9') && !past(3)) { hopArc(0, 1, '+1', 'g', on('2@1#2', .35)); hopArc(1, 3, '+2', 'w', on('2@2', .35)); }
    const top = (txt, col, q, x = 370, y = 400, z = 48) => k.tag(txt, [x, y], col, { z, k: q });
    // writing them all out
    if (past(5) && !past('5@So')) { const L = ['1 1 1 1 1 1 1 1 1 1', '2 1 1 1 1 1 1 1 1', '1 2 1 1 1 1 1 1 1', '1 1 2 1 1 1 1 1 1', '1 1 1 2 1 1 1 1 1', '1 1 1 1 2 1 1 1 1', '1 1 1 1 1 2 1 1 1', '...']; const t0 = at('5@Writing'), t1 = at('5@forever'); L.forEach((str, i) => { const q = cl((t - lerp(t0, t1, i / (L.length - 1))) / .15); if (q > 0) mono(g, str, 110, 365 + i * 48, 38, i === L.length - 1 ? AM : WH, 'left', q); }); }
    if (past('5@top') && !past(6)) top(past('5@last') ? 'your last step?' : 'start here', 'g', on('5@top', .3), 640, 340);
    if (past(6) && !past(7)) { if (past('6@9')) hopArc(9, 10, past('6@1#2') && !past('6@from#2') ? '+1' : '', past('6@from#2') ? 's' : 'g', on('6@9', .4)); if (past('6@8')) hopArc(8, 10, past('6@2') ? '+2' : '', 'g', on('6@8', .4)); if (past('6@either')) top(past('6@from#2') ? 'or: from 8' : 'from 9', 'g', 1, 360, 400, 54); }
    if (past('7@ways') && !past(8)) top(past('7@8') ? 'to 10 = to 9 + to 8' : past('7@9') ? 'to 10 = to 9 ...' : 'ways to 10', 'g', 1, 360, 400, 50);
    if (past(8) && !past('8@1#1')) { const t0 = at(8); N(8, i => { const a = i + 1, q = cl((t - t0 - i * .12) / .35); if (q > 0) { hopArc(a, a + 2, '', 'w', q); } }); top('same for every stair', 'w', on(8, .3), 360, 380); }
    if (past('8@1#1') && !past('8@2#1')) { hopArc(0, 1, '', 'g', on('8@1#1', .35)); top('just: 1', 'g', on('8@1#1', .3), 300, 500, 52); }
    if (past('8@2#1') && !past(9)) { hopArc(0, 1, '', 'g', 1); hopArc(1, 2, '', 'g', on('8@2#1', .25)); hopArc(0, 2, '', 'w', on('8@stairs', .35)); top('1+1  or  2', 'g', on('8@2#1', .3), 300, 480, 52); }
    if (past('9@3#1') && !past(10)) { let n = 3; ['5', '8', '13', '21', '34', '55'].forEach((x, i) => { if (past('9@' + x + '+-.05')) n = i + 4; }); const q = when_[n]; if (past(q + '+-.3')) { hopArc(n - 1, n, '', 'g', on(q + '+-.3', .25)); hopArc(n - 2, n, '', 'w', on(q + '+-.3', .25)); } top(n === 3 ? '2 + 1 = 3' : `${WAYS[n - 1]} + ${WAYS[n - 2]} = ${past(q + '+-.05') ? WAYS[n] : '?'}`, 'g', 1, 360, 400, 58); }
    if (past(10) && !past(12)) { hopArc(8, 10, '', 'w', on('10@34', .35)); hopArc(9, 10, '', 'g', on('10@55', .35)); top(past('10@89') ? '34 + 55 = 89' : past('10@55') ? '34 + 55' : past('10@34') ? '34' : 'stair 10', 'g', 1, 360, 390, 66); if (past('11@89')) top('89 ways', 'g', on('11@89', .3), 360, 500, 74); }
  },
});
}
// ================================================================== 526 · three cards in a hat. A conjurer's table: the hat at the back, the cards drawn sharp so red stays red
{
const RED = '#e8323c', PALE = '#f4fbf6', UNK = '#0d2b1c', CW = 1.75, CH = 2.15, HZ = -2.2, RIM = 1.75;
F.QQ526 = teased({
  ...base, skin: { ...SK.hacker, askZ: 86 }, n: 12, ask: 4, feats: ['Probability', 'Quant puzzles', 'Interview questions'], music: 'waltz*.5', cy: [800, 930, 700], y0: 990,
  cast: { p: ['s4 h:slick/dark mo:black t:suit/grey/white/black l:char f:black hat:top/black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 11: 'p:sad+hold+look>cam', 12: 'p:flat+hold+look>cam' },
  facts: [['2@3', '', '3 cards in a hat'], ['3@red', 'face up:', 'red', 'r']],
  work: [['6@half', 'counting cards: {r|1 in 2}. Wrong'], ['7@3', '{g|3} red sides, all as likely'], ['8@back', '2 of them: red on the back'], ['9@white', '1 of them: white on the back']], answer: ['10@2', '2 in 3'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a small stage: curtain folds behind, boards under the table, the table in its cloth
    s.add(B(30, 22, .2, '#0a0a0a', 0, -7, -5.4), ...N(19, i => C(.55, .62, 20, i % 2 ? '#1c1c1c' : '#2a2a2a', -9.9 + i * 1.1, -6, -5, 14)), B(30, .3, 12, '#161616', 0, -4.6, 0), ...N(12, i => B(30, .32, .05, '#2c2c2c', 0, -4.6, -5 + i * .9)));
    s.add(R(8.8, .4, 7.0, '#3a3a3a', 0, -.42, .1, .12), R(8.4, 1.5, 6.6, '#1d1d1d', 0, -1.9, .1, .05), ...N(15, i => S(.16, '#9a9a9a', -4.2 + i * .6, -1.85, 3.45, 0)), B(.6, 2.8, .6, '#333333', 0, -4.6, .1));
    // the hat, upside down, waiting
    s.add(G(C(1.3, 1.15, RIM, '#4a4a4a', 0, 0, 0, 36), C(1.32, 1.3, .3, '#c8861c', 0, RIM - .55, 0, 36), T(1.62, .17, '#6a6a6a', 0, RIM, 0, 40).rx(PI / 2), C(1.3, 1.3, .04, '#050505', 0, RIM - .02, 0, 36)).at(0, 0, HZ));
    const k0 = signEl(s, 'D. E. SHAW', 'Three cards in a hat #526', 0, 3.0, 3.6, 18, .82);
    s.sfx.push({ n: 'swish', t: w(2, '3'), g: .4 }, ...['2@red', '2@white', '2@red#2'].map(q => ({ n: 'swish', t: w(2, q.slice(2)), g: .35 })), { n: 'slide', t: w(3, 'one'), g: .4 }, { n: 'thud', t: w(3, 'flat') + .2, g: .4 }, { n: 'ding', t: w(3, 'red'), g: .4 }, { n: 'wrong', t: w(7, "don't"), g: .35 }, { n: 'swish', t: w(7, 'count#2'), g: .4 }, { n: 'swish', t: w(8, 'both'), g: .4 }, { n: 'swish', t: w(9, 'white') - .25, g: .4 }, { n: 'ding', t: w(10, '2'), g: .5 });
    s.my = { quip: s.u[10].s - .45 };
    const own = guest(s, 'p', { from: 'below', x: 420, y: 640, h: 215, yaw: .1 });
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 1.6, 0], el: 28, h: 15.6, fov: 24 }, 1.4], [{ t: s.u[4].s - .82 }, { at: [0, 1.55, 0], el: 28, h: 15.8, fov: 24 }, .9]], .08);
    return t => own(t);
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k; if (t < 2.05) return;
    const e = (q, d = .45) => eio((t - at(q)) / d), mix = (a, b, f) => a.map((x, i) => lerp(x, b[i], f));
    // one card. c = its middle, flat 0 = standing up, 1 = lying down. phi turns it over. front and back are 'r', 'w' or '?'
    const card = (c, { flat = 0, phi = 0, front = 'r', back: bk = front, lit = 0, dim = 0, a = 1, clip, sz = 1 } = {}) => {
      const co = cos(phi), si = sin(phi), W2 = CW / 2 * sz, H2 = CH / 2 * sz;
      const pt = (u_, v) => { const up_ = [c[0] + u_ * co, c[1] + v, c[2] - u_ * si], dn = [c[0] + u_ * co, c[1] + Math.abs(u_ * si) + .02 + abs(si) * .5, c[2] - v]; return P(mix(up_, dn, flat)); };
      const Qd = [pt(-W2, H2), pt(W2, H2), pt(W2, -H2), pt(-W2, -H2)], side = co >= 0 ? front : bk;
      g.save(); g.globalAlpha *= a; if (clip) { g.beginPath(); g.rect(0, 0, 1080, P([0, RIM, HZ])[1]); g.clip(); }
      quad(g, Qd, side === 'r' ? RED : side === 'w' ? PALE : UNK, '#020a06', 12); quad(g, Qd, null, lit ? AM : G1, lit ? 11 : 4);
      if (dim) quad(g, Qd, 'rgba(2,10,6,.66)', null);
      const mid = pt(0, 0), wide = Math.abs(Qd[1][0] - Qd[0][0]); if (wide > 90) mono(g, side === 'r' ? 'RED' : side === 'w' ? 'WHITE' : '?', mid[0], mid[1], side === '?' ? 90 * sz : 46 * sz * (1 - .25 * flat), side === 'r' ? PALE : side === 'w' ? '#10251a' : G1, 'center', dim ? .4 : 1);
      g.restore(); };
    const hatTop = [0, .4, HZ];
    // ---- the three cards of the facts
    const HOME = [[-2.55, 3.1, 0], [0, 3.1, 0], [2.55, 3.1, 0]], KIND = [['r', 'r'], ['w', 'w'], ['r', 'w']];
    const told = [['2@red', '2@both'], ['2@white', '2@both#2'], ['2@red#2', '2@white#2']];
    if (!past('3@pull+.7')) N(3, i => {
      const out = e(`2@3+${(i * .12 - .15).toFixed(2)}`, .55), inn = e(`3@pull+${(i * .08).toFixed(2)}`, .5); if (out <= 0) return;
      const up_ = [HOME[i][0] * .3, 3.6, HZ]; const c = inn > 0 ? mix(HOME[i], hatTop, inn) : out < .5 ? mix(hatTop, up_, out * 2) : mix(up_, HOME[i], out * 2 - 1);
      const [a, b] = told[i], shown = past(a + '+-.1'); let phi = 0; if (i < 2) phi = TAU * e(b, .6); else phi = PI * e(b, .45) - PI * e('2@other+.15', .4);
      const current = past('2@And') ? 2 : past('2@white') ? 1 : past('2@red') ? 0 : -1;
      card(c, { phi: shown ? phi : 0, front: shown ? KIND[i][0] : '?', back: shown ? KIND[i][1] : '?', lit: current === i ? 1 : 0, clip: (inn > .3 || out < .35) });
    });
    // what's in the hat, kept on show: front and back of each card
    const PAIRS = [['r', 'r'], ['w', 'w'], ['r', 'w']], legendAt = ['2@both+.4', '2@both#2+.4', '2@other'];
    if (!past('7@count#2')) PAIRS.forEach((pr, i) => { const q = cl((t - at(legendAt[i])) / .3); if (q <= 0) return; const x = [235, 540, 845][i], y = lerp(P([0, 1.7, HZ])[1], P([0, 5.6, HZ])[1], 0) + 0; const yy = P([HOME[i][0], 1.12, 0])[1];
      const off = past('6@red') && !past(7) && i === 1; g.save(); g.globalAlpha *= q; g.fillStyle = BG; g.fillRect(x - 100, yy - 40, 200, 80); g.strokeStyle = G2; g.lineWidth = 3; g.strokeRect(x - 100, yy - 40, 200, 80); pr.forEach((c, j) => { g.fillStyle = c === 'r' ? RED : PALE; g.fillRect(x - 80 + j * 90, yy - 26, 70, 52); }); g.restore(); if (off) k.cross(x, yy, 34, 'r', on('6@red', .3)); });
    // ---- the card pulled out, flat on the table, red side up
    const TAB = [0, .05, .75];
    if (past('3@one')) { const rise = e('3@one', .55), lay = e('3@put', .7); const c = lay > 0 ? mix([0, 3.6, HZ], TAB, lay) : mix(hatTop, [0, 3.6, HZ], rise); card(c, { sz: lerp(1, .95, lay), flat: lay, front: past('3@facing') ? 'r' : '?', back: '?', lit: past('3@red') && !past(6) ? 1 : 0, clip: rise < .4 }); }
    const side = (txt, col, q, x = 850, z = 48) => k.tag(txt, [x, P(TAB)[1]], col, { z, k: q });
    if (past('3@without') && !past('3@facing')) k.tag('no looking', [540, P([0, 4.4, HZ])[1] - 20], 'w', { z: 52, k: on('3@without', .3) });
    if (past('3@facing') && !past(4)) side('up: red', 'g', on('3@red', .3));
    if (past(4) && !past(11)) side(past('8@back') ? 'under: ?' : 'under: ?', past(4) && !past(6) ? 'g' : 'w', on(4, .3));
    // ---- the wrong way: two cards, a half each
    const tri = [[-2.6, 3.1, 0], [0, 3.1, 0], [2.6, 3.1, 0]];
    if (past('6@red') && !past('7@count#2')) {
      const a1 = e('6@red', .5), a2 = e('6@red#2', .5); card(mix([-1.5, 1.6, 0], [-1.5, 3.1, 0], a1), { front: 'r', a: cl(a1 * 3), lit: !past('6@red#2') });
      if (a2 > 0) card(mix([1.5, 1.6, 0], [1.5, 3.1, 0], a2), { front: 'r', a: cl(a2 * 3), lit: !past(7) });
      const lab = (txt, x, q) => k.tag(txt, P([x, 1.72, 0]), 'w', { z: 44, k: q });
      // one card stands for the red one, the other for the mixed one
      if (past('6@red+.3')) lab('red card', -1.5, on('6@red+.3', .3)); if (past('6@white')) lab('mixed card', 1.5, on('6@white', .3));
      if (past('6@white+.3')) [-1.5, 1.5].forEach(x => k.tag('1/2?', P([x, 4.55, 0]), 'g', { z: 56, k: on('6@white+.3', .3) }));
      if (past("7@don't")) [-1.5, 1.5].forEach(x => { const p = P([x, 4.55, 0]); k.cross(p[0], p[1], 44, 'r', on("7@don't", .3)); });
    }
    if (past('6@half') && !past('6@either')) k.tag('"a half"', P([0, 3.6, 0]), 'w', { z: 72, k: on('6@half', .3) });
    // ---- count red sides: the red card opens into its two sides, the mixed card shows its one
    if (past('7@count#2') && !past(11)) {
      const sp = e('7@count#2', .6), from = [[-1.5, 3.1, 0], [-1.5, 3.1, 0], [1.5, 3.1, 0]];
      let look = -1; if (past('7@looking') && !past(8)) look = Math.floor((t - at('7@looking')) / .28) % 3;
      N(3, i => { const c = mix(from[i], tri[i], sp); const flip = i < 2 ? e('8@both', .55) : e('9@white+-.25', .55);
        const lit = look === i || (past(8) && !past(9) && i < 2) || (past(9) && !past(10) && i === 2) || (past(10) && i < 2);
        const dim = (past(8) && !past(9) && i === 2) || (past(9) && !past(10) && i < 2) || (past(10) && i === 2);
        card(c, { phi: PI * flip, front: 'r', back: i < 2 ? 'r' : 'w', lit, dim, sz: lerp(1, .95, sp) });
        const lo = P([tri[i][0], 1.72, 0]);
        if (past('7@3') && !past('8@back')) k.tag(past('7@equally') ? '1 in 3' : 'side ' + (i + 1), lo, look === i ? 'g' : 'w', { z: 48, k: on('7@3+' + (i * .15).toFixed(2), .25) });
        if (past('8@back') && i < 2) k.tag('back: red', lo, past(9) && !past(10) ? 's' : 'g', { z: 42, k: on('8@back', .3) });
        if (past('9@back') && i === 2) k.tag('back: white', lo, past(10) ? 's' : 'g', { z: 42, k: on('9@back', .3) }); });
      const br = (x0, x1, txt, col, q) => { if (q <= 0) return; const a = P([x0, 4.45, 0]), b = P([x1, 4.45, 0]); k.pts([[a[0], a[1] + 18], [a[0], a[1]], [b[0], b[1]], [b[0], b[1] + 18]], col, 7, { a: q }); k.tag(txt, [(a[0] + b[0]) / 2, a[1] - 40], col, { z: 42, k: q }); };
      br(-3.4, .8, 'red card', past(8) && !past(9) ? 'g' : 'w', on('7@3', .3)); br(1.8, 3.4, 'mixed', past(9) && !past(10) ? 'g' : 'w', on('7@3', .3));
      const mk_ = (i, ok, q) => { const p = P([tri[i][0], 3.8, 0]); g.save(); g.globalAlpha *= cl(q * 2); g.beginPath(); g.arc(p[0], p[1], 42, 0, TAU); g.fillStyle = BG; g.fill(); g.restore(); ok ? k.tick(p[0], p[1], 26, 'n', q) : k.cross(p[0], p[1], 22, 'r', q); };
      if (past('8@back')) [0, 1].forEach(i => mk_(i, true, on('8@back', .3))); if (past('9@back')) mk_(2, false, on('9@back', .3));
    }
  },
  // the man with the hat and the card he got
  over(k) {
    const { g, t, s } = k; if (t < s.my.quip + .35) return; const q = cl((t - s.my.quip - .35) / .3), x = 760, y = 640 + 8 * sin(t * 2), r = -.12 + .04 * sin(t * 1.7);
    g.save(); g.globalAlpha *= q; g.translate(x, y); g.rotate(r); g.fillStyle = PALE; g.strokeStyle = '#020a06'; g.lineWidth = 12; g.beginPath(); g.roundRect(-105, -148, 210, 296, 18); g.stroke(); g.fill(); g.strokeStyle = G1; g.lineWidth = 5; g.stroke(); mono(g, 'WHITE', 0, 0, 56, '#10251a'); g.restore();
  },
});
}
export default F;
