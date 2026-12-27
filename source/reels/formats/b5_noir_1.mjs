// Noir, fifth set: black and white with hard light, gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, poly, texq, N, rod, rng, shade, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, THREE } from '../../core/base2.mjs'; import { lesson, view, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.04, .04, .04], bgb: [.06, .06, .06], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const V = (x, y, z) => new THREE.Vector3(x, y, z); const GO = '#e9ae2a';
const SIGN = { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#1a1a1a', res: 640, fz: .112, lw: .78, ly: .4 };
// keys: [when, x, y, z, seconds, size]. Where something is at time t; hop lifts it on the way
const track = (t, K, hop = 0) => { let [, x, y, z, , s = 1] = K[0], h = 0; for (const k of K.slice(1)) { if (t < k[0]) break; const q = k[4] ? eio((t - k[0]) / k[4]) : 1; h = sin(PI * q) * hop; x = lerp(x, k[1], q); y = lerp(y, k[2], q); z = lerp(z, k[3], q); s = lerp(s, k[5] ?? 1, q); } return [x, y + h, z, s]; };
const put = (o, t, K, hop) => { const [x, y, z, s] = track(t, K, hop); o.position.set(x, y, z); o.scale.setScalar(Math.max(.001, s)); };
// a flat face with words on it
const face = (w, h, bg, lines, res = 300) => texq(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [str, y, size, c = '#0a0a0a', font = 'InterX'] of lines) { g.fillStyle = c; g.font = `${H * size}px ${font}`; g.fillText(str, W / 2, H * y, W * .9); } }, 0, 0, 0, 0, { res, glow: 1 });

// ------------------------------------------------------------------ 27 · one card left. A dealer's table of grey baize. A gold card is a card with 1 added on
const card = (txt, gold) => G(B(1, .05, 1.4, gold ? '#8f6512' : '#8a8a8a'), face(.96, 1.36, gold ? GO : '#f4f2ea', [[txt, .52, txt.length < 3 ? .5 : .3]]).rx(-PI / 2).at(0, .056, 0));
F.QQ27 = lesson({
  skin: SK.noir, n: 14, ask: 5, feats: ['Quant puzzles', 'Mental maths', 'Brainteasers'], mood: 'stage', look: LOOK, post: noir, music: 'quirky*.6', cy: [800, 930, 650], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@10', '', '10 cards'], ['2@1', '', '1 to 10'], ['3@Add', 'new card:', 'a + b + a × b', 'g']],
  cast: { d: ['s3 w:1.1 h:slick/black t:vest/black/white l:char f:black mo:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, hold0: { d: 'small' }, acts: { 13: 'd:worry+hold', 14: 'd:flat+hold' },
  work: [['7@plus', '2 + 3 + 2 × 3 = ', '7@11', '{g|11}'], ['8@turn', 'add 1: 3, 4 and {g|12}'], ['9@12', '3 × 4 = 12: just multiply'], ['10@2', '2 × 3 × 4 × … × 11', '11@39,916,800', ' = {g|39,916,800}']], answer: ['12@39,916,799', 'it always says 39,916,799'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .2, 40, '#0c0c0c', 0, -1.4, 0), B(9.6, .5, 9, '#515151', 0, -.52, .2), R(10.6, .4, .7, '#1d1d1d', 0, -.28, -4.5, .2), ...[-1, 1].map(q => R(.7, .4, 9.6, '#1d1d1d', q * 5.1, -.28, .1, .2)), R(10.6, .4, .7, '#1d1d1d', 0, -.28, 4.9, .2), T(4.2, .03, '#d9d7cf', 0, -.02, -1.2, 80, undefined, PI).rx(PI / 2));
    // the shoe and two stacks of chips, so the table is never bare
    s.add(G(R(1.1, .55, 1.6, '#161616', 0, 0, 0, .1), B(.9, .06, 1.1, '#e8e6de', 0, .55, -.1)).at(-3.9, 0, -2.9).ry(.4), ...[[3.6, -2.9, 6], [4.1, -2.4, 4], [3.2, -2.3, 3]].flatMap(([x, z, n]) => N(n, i => C(.3, .3, .09, i % 2 ? '#e8e6de' : GO, x, i * .095, z, 24))));
    const k0 = intro(s, plate('GOLDMAN SACHS', 'One card left #27', 3.6, 2.25, SIGN), 0, 3.6, 3.2, { rx: -.6, up: 9 });
    const slot = (i, up = 1.2) => [(i % 5 - 2) * up, 0, i < 5 ? -.95 : .65]; const FAR = [0, -4, -3.4];
    const L = []; const add = (txt, gold, on, off, K, hop = .5) => { const o = card(txt, gold); s.add(o); L.push({ o, on, off, K, hop }); return o; };
    const t3 = w(3, 'Pick'), tSum = w(3, 'Add'), tMul = w(3, 'multiply'), tOn = w(3, 'on#2'), tNew = w(3, 'Write'), tOld = w(3, 'throw'), t4 = w(4, 'Keep'), tOne = w(4, '1') + .1, t6 = w(6, 'Pause') - .25, t7 = w(7, 'try') - .2, t8 = w(8, 'add'), t9 = w(9, '3') - .2, tOrd = w(9, 'order') - .2, t10 = s.u[9].s, t11 = w(11, '39,916,800'), t12 = w(12, '39,916,799'); s.T = { t3, tSum, tMul, tOn, tNew, t4, tOne, t7, t8, t9, t10, tOrd, t11, t12, tOff: w(11, 'take') };
    // ---- the first go: any two, say 4 and 7
    const back5 = i => [(i - 3.5) * .72, 0, -1.9, .4, .6]; const P = [3, 6]; let rest = 0; const D = N(10, i => { const [x, y, z] = slot(i), t = 1.55 + i * .12, K = [[0, FAR[0], 0, FAR[2], 0], [t, x, y, z, .45]]; const k = P.indexOf(i); if (k >= 0) K.push([t3 + k * .25, (k ? 1 : -1) * 1.15, 0, 1.0, .5, 1.3], [tOld + k * .12, (k ? 1 : -1) * 9, .5, 3, .6, 1.3]); else K.push([t3, ...back5(rest++)], [t4, x, y, z, .45]); return K; });
    const n39 = [[tNew, 0, 2.2, 1.0, 0, 1.3], [tNew + .05, 0, .02, 1.0, .35, 1.3], [t4, ...slot(3).slice(0, 3), .45]];
    // ---- keep going: eight more goes, each two cards into one
    const live = {}; N(10, i => { if (!P.includes(i)) live[i] = { v: i + 1, K: D[i] }; }); live[3] = { v: 39, K: n39, born: tNew };
    const merges = [[0, 1], [7, 8], [2, 4], [5, 3], [9, 7], [0, 2], [9, 5], [9, 0]], dt = (tOne - t4 - .4) / 8; const gone = [];
    merges.forEach(([a, b], n) => { const t = t4 + .45 + n * dt, A = live[a], B_ = live[b]; const to = slot(a); B_.K.push([t, to[0], .1, to[2], dt * .8]); gone.push({ ...B_, off: t + dt * .8 }); A.K.push([t, to[0], 0, to[2], dt * .8]); gone.push({ ...A, off: t + dt * .8 }); delete live[b]; const v = (A.v + 1) * (B_.v + 1) - 1; live[a] = { v: n === 7 ? '?' : v, born: t + dt * .8, K: [[0, to[0], 0, to[2], 0]] }; });
    const last = live[9]; last.K.push([tOne, 0, 0, 0, .5, 1.9]);
    for (const c of [...gone, last]) add(String(c.v), false, c.born || 0, c.off ?? t6, c.K, c.v === '?' ? 0 : .3);
    gone.length || 0; for (const i of P) add(String(i + 1), false, 0, tOld + .8, D[i]);
    // ---- the ten are dealt again for the pause, then 2 and 3 come forward
    const G3 = [[-1.65, 0, .5, 1.45], [0, 0, .5, 1.45], [1.65, 0, .5, 1.45]]; const side = [0, 3, 4, 5, 6, 7, 8, 9];
    N(10, i => { const [x, y, z] = slot(i), k = i === 1 ? 0 : i === 2 ? 1 : -1, b = k < 0 ? back5(side.indexOf(i)) : null;
      const K = [[0, x, y, z, 0], k < 0 ? [t7, ...b] : [t7 + k * .2, G3[k][0], 0, G3[k][2], .5, 1.45]]; add(String(i + 1), false, t6 + i * .05, k < 0 ? t8 + .1 + side.indexOf(i) * .06 : w(8, k ? '4' : '3#2'), K);
      // the same card with 1 added on
      const g2 = slot(i ? i - 1 : 0, 1.3); const Kg = k < 0 ? (i ? [[0, b[0], 0, b[2], 0, b[4]], [t9, b[0], 0, b[2] - .25, .4, b[4]], [tOrd, -b[0], 0, b[2] - .25, .9, b[4]], [t10, g2[0], 0, g2[2], .6]] : [[0, b[0], 0, b[2], 0, b[4]], [t9, -9, 0, b[2], .6, b[4]]]) : [[0, G3[k][0], 0, G3[k][2], 0, 1.45], [t9, (k ? .72 : -.72), 0, .2, .45, 1.3], [t10, g2[0], 0, g2[2], .6]];
      Kg.push([t11 - .55, 0, 0, -.1, .45, .2]); add(String(i + 2), true, k < 0 ? t8 + .1 + side.indexOf(i) * .06 : w(8, k ? '4' : '3#2'), t11 - .1, Kg, .25); });
    add('11', false, w(7, '11') - .1, w(8, '12'), [[0, 1.65, 2.2, .5, 0, 1.45], [w(7, '11') - .1, 1.65, 0, .5, .35, 1.45]]);
    add('12', true, w(8, '12'), t10, [[0, 1.65, 0, .5, 0, 1.45], [t9 + .5, 0, 0, 2.05, .45, 1.15]]);
    // ---- the big card
    const big = v => G(B(5, .06, 2.3, v ? '#8a8a8a' : '#8f6512'), face(4.9, 2.2, v ? '#f4f2ea' : GO, [[v ? '39,916,799' : '39,916,800', .53, .36]], 260).rx(-PI / 2).at(0, .066, 0)); const bg = big(0), bw = big(1); s.add(bg, bw);
    // ---- the dealer, with a card far too small for the number
    const small = G(B(.3, .4, .012, '#f4f2ea', 0, -.2, 0), face(.92, .15, '#f4f2ea', [['39,916,799', .54, .74]], 700).at(0, 0, .014)); s.prop('small', small, [-.02, .06, .12, -.05, 0, 0, 1]);
    const wall = G(B(30, 16, .2, '#1c1c1c', 0, -3, 0), ...N(5, i => B(.09, 16, .05, '#4a4a4a', -4 + i * 2, -3, .12))); wall.position.set(0, 0, -10.5); const lamp = G(C(.03, .03, 5, '#1a1a1a', 0, .5, 0, 8), C(.16, .9, .55, '#3a3a3a', 0, 0, 0, 36), C(.84, .84, .03, '#ffffff!', 0, -.01, 0, 36)); s.add(wall, lamp);
    const look = (z, D_, el = 60) => [[0, D_ * sin(el * PI / 180), z + D_ * cos(el * PI / 180)], [0, 0, z]];
    const q0 = s.u[12].s - .45; view(s, [k0, [{ t: .95 }, ...look(-.2, 20), 34, 1.6], [{ t: t3 }, ...look(.1, 19), 34, .7], [{ t: t4 }, ...look(-.1, 19.5), 34, .6], [{ t: tOne }, ...look(0, 17.5), 34, .6], [{ t: t6 }, ...look(-.1, 20), 34, .6], [{ t: t7 }, ...look(.0, 16.5), 34, .7], [{ t: t10 }, ...look(-.1, 21), 34, .7], [{ t: t11 - .4 }, ...look(0, 17), 34, .7], [{ t: q0 }, [-.6, 3.3, 8.2], [0, 1.75, -5.4], 36, .9]], .1);
    s.labA = t => 1 - cl((t - q0) / .25); s.q0 = q0;
    s.sfx.push({ n: 'cards', t: 1.6, g: .5 }, { n: 'swish', t: t3, g: .3 }, { n: 'pop', t: tNew, g: .4 }, { n: 'whoosh', t: tOld, g: .3 }, ...N(8, n => ({ n: 'click', t: t4 + .5 + n * dt + dt * .7, g: .35 })), { n: 'cards', t: t6, g: .4 }, { n: 'pop', t: w(7, '11'), g: .4 }, { n: 'cards', t: t8, g: .5 }, { n: 'thud', t: t9 + .5, g: .3 }, { n: 'cards', t: tOrd, g: .4 }, { n: 'coin', t: t11, g: .5 }, { n: 'click', t: t12, g: .6 }, { n: 'whoosh', t: q0, g: .4 });
    return t => { for (const c of L) { c.o.visible = t >= c.on && t < c.off; if (c.o.visible) put(c.o, t, c.K, c.hop); }
      bg.visible = t >= t11 - .15 && t < t12; bw.visible = t >= t12 && t < q0 + .6; bg.scale.setScalar(Math.max(.01, back(cl((t - t11 + .15) / .3)))); bw.position.y = .3 * sin(PI * cl((t - t12) / .35));
      const see = cl((t - q0 - .05) / .3), d = s.P.d.root; d.visible = see > 0; d.scale.setScalar(2.55); d.position.set(0, -1.7, -6); wall.visible = lamp.visible = see > 0; lamp.position.set(2.2, 4.9, -5.6); lamp.rotation.z = .05 * sin(t * 1.3); };
  },
  draw(k) {
    const { t, s, P, on, past } = k, M = s.T, p = (x, z, y = .08) => P([x, y, z]);
    const between = (a, b) => t > a && t < b;
    if (between(2, s.wt(3)) && past('2@1')) { const a = s.wt(2, '1'), b = s.wt(2, '10#2') + .2; const i = Math.round(lerp(0, 9, cl((t - a) / Math.max(.3, b - a)))); const c = p((i % 5 - 2) * 1.2, i < 5 ? -.95 : .65); k.pts([[c[0] - 74, c[1] - 92], [c[0] + 74, c[1] - 92], [c[0] + 74, c[1] + 92], [c[0] - 74, c[1] + 92]], 'g', 10, { close: 1 }); }
    // add, times, add that on
    const work = (z, a, b, c, ta, tb, tc, end) => { if (t > ta && t < end) { const y = p(0, z)[1] + 200; const rows = [[a, ta, 'w'], [b, tb, 'w'], [c, tc, 'g']]; let cur; for (const r of rows) if (t >= r[1]) cur = r; k.tag(cur[0], [540, y], cur[2], { k: cl((t - cur[1]) / .2), z: 62 }); } };
    work(1.0, '4 + 7 = 11', '4 × 7 = 28', '11 + 28 = 39', M.tSum, M.tMul, M.tOn, M.t4);
    work(.5, '2 + 3 = 5', '2 × 3 = 6', '5 + 6 = 11', k.at('7@plus'), k.at('7@times'), k.at('7@So#2'), M.t8);
    if (between(s.wt(4), M.tOne)) k.tag('again and again', [540, p(0, -.95)[1] - 185], 'w', { k: cl((t - s.wt(4)) / .2), z: 46 });
    if (between(M.tOne + .4, s.wt(6) - .3)) k.tag('1 card left', [540, p(0, 0)[1] + 270], 'w', { k: cl((t - M.tOne - .4) / .2), z: 52 });
    if (between(k.at('7@depends'), M.t7)) k.tag('which two first?', [540, p(0, .65)[1] + 200], 'w', { k: on('7@depends', .25), z: 52 });
    if (between(M.t8, M.t9)) for (const x of [-1.65, 0]) { const c = p(x, .5); k.disc('+1', c[0], c[1] + 172, 46, 'g', { k: cl((t - M.t8) / .25) }); }
    if (between(k.at('8@12'), M.t9)) { const c = p(1.65, .5); k.disc('+1', c[0], c[1] + 172, 46, 'g', { k: on('8@12', .25) }); }
    if (between(M.t9 + .45, M.t10)) { const c = p(0, .2), d = p(0, 2.05); k.tag('×', c, 'w', { k: cl((t - M.t9 - .45) / .2), z: 62 }); if (past('9@12')) { k.tag('=', [c[0], lerp(c[1], d[1], .5)], 'g', { k: on('9@12', .2), z: 54 }); } if (past('9@multiplying')) k.tag(past('9@order') ? 'any order' : 'just ×', [540, p(0, -1.9)[1] - 125], 'g', { k: on('9@multiplying', .2), z: 52 }); }
    if (between(M.t10 + .5, M.t11 - .5)) { for (let i = 0; i < 10; i++) { const x = (i % 5 - 2) * 1.3, z = i < 5 ? -.95 : .65, c = p(x, z); const word = i === 0 ? '10@2' : i === 1 ? '10@3' : i === 2 ? '10@4' : null; const at_ = word ? k.at(word) : i === 9 ? k.at('10@11') : lerp(k.at('10@all'), k.at('10@11'), (i - 3) / 6); if (t > at_) k.pts([[c[0] - 70, c[1] - 92], [c[0] + 70, c[1] - 92], [c[0] + 70, c[1] + 88], [c[0] - 70, c[1] + 88]], 'g', 8, { close: 1, a: cl((t - at_) / .2) }); if (i % 5 < 4) { const m = p(x + .65, z); k.tag('×', m, 'w', { z: 40, plain: 0 }); } } }
    if (between(M.tOff, M.t12)) k.tag('− 1', [540, p(0, 0)[1] + 240], 'g', { k: cl((t - M.tOff) / .2), z: 76 });
    if (between(k.at('11@39,916,800'), M.tOff)) k.tag('with 1 added on', [540, p(0, 0)[1] - 240], 'g', { k: on('11@39,916,800', .25), z: 46 });
    if (between(M.t12, s.q0)) k.tag('every single time', [540, p(0, 0)[1] + 240], 'w', { k: cl((t - M.t12) / .25), z: 50 });
  },
});

// ------------------------------------------------------------------ 46 · splitting the necklace. Gold stones are the red ones, white stones are the blue ones
const NK = [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0], NR = 2.2; const stoneAt = i => { const a = PI / 16 + i * PI / 8; return [NR * cos(a), NR * sin(a)]; }; const COUNT = N(9, k => N(8, i => NK[(k + i) % 16]).reduce((a, b) => a + b, 0));
const stone = red => G(C(.3, .36, .12, '#8a8a8a', 0, 0, 0, 16), red ? S(.34, GO, 0, .26, 0, 0) : S(.33, '#f6f6f6', 0, .26, 0, 2));
F.QQ46 = lesson({
  skin: SK.noir, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'heist*.6', cy: [820, 930, 665], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@10', 'gold:', '10 red', 'g'], ['2@6', 'white:', '6 blue'], ['3@5', 'each gets', '5 red 3 blue']],
  cast: { t: ['s2 h:crop/black hat:beanie/black t:stripe/white/black l:char f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }], u: ['s5 h:bob/black hat:beanie/black t:stripe/white/black l:char f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, hold0: { t: 'loot' }, acts: { 2: 't:smug, u:smug', 3: 't:think, u:sus', 12: 't:worry+hold', 13: 't:sad+hold' },
  work: [['6@pieces', '2 cuts: two pieces of 8'], ['7@many', 'you 7 red, them 3 red'], ['8@up', 'slide 1: red {g|+1, −1 or 0}'], ['9@not', '7 … down to 3, one at a time'], ['10@5', 'so somewhere: {g|5 red, 3 blue}']], answer: ['11@2', '2 cuts'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a jeweller's velvet pad under a torch
    s.add(B(60, .2, 40, '#0a0a0a', 0, -1.2, 0), C(3.25, 3.35, .5, '#262626', 0, -.55, 0, 64), C(3.0, 3.0, .06, '#383838', 0, -.05, 0, 64), T(3.12, .05, '#bdbbb4', 0, -.02, 0, 80).rx(PI / 2), T(NR, .045, '#cfcdc5', 0, .14, 0, 96).rx(PI / 2));
    const stones = NK.map(r => { const o = stone(r); s.add(o); return o; }); const k0 = intro(s, plate('MORGAN STANLEY', 'Splitting the necklace #46', 3.6, 2.25, { ...SIGN, fz: .075 }), 0, 4.2, 3.2, { rx: -.6, up: 9 });
    // two cuts: a pair of blades across the string
    const blade = () => G(B(1.1, .07, .1, '#ffffff!', 0, 0, 0), B(.42, .16, .2, '#111111', .72, -.02, 0)); const cuts = [blade(), blade()]; s.add(...cuts);
    const loot = G(T(.17, .012, '#d9d7cf', 0, -.1, 0, 32), ...NK.map((r, i) => S(.034, r ? GO : '#f4f4f4', .17 * cos(i * PI / 8), -.1 + .17 * sin(i * PI / 8), .01, 1))); s.prop('loot', loot, [-.02, .02, .14, 0, 0, 0, 1]);
    // the mix gets shuffled once, when the voice says any old order
    const r = rng('neck46'), ord = N(16, i => i); for (let i = 15; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    const tSh = w(2, 'order', -.3), t4 = s.u[3].s - .3, t6 = s.u[5].s, tCut = w(6, '2'), tSep = w(6, 'both'), t7 = w(7, 'count'), tSl = w(8, 'slide'), t9 = w(9, 'Do'), t9e = w(9, 'piece', .2), t10 = w(10, '5') - .3, q0 = s.u[11].s - .45;
    // how far the cuts have slid, in stones
    s.K = t => { if (t < tSl) return 0; if (t < t9) return eio((t - tSl) / .8); if (t < t10) return 1 + 7 * cl((t - t9) / (t9e - t9)); return lerp(8, 2, eio((t - t10) / .9)); };
    const wk = k => { const i = Math.floor(k), f = k - i; return i + eio((f - .15) / .7); }; s.kk = t => t > t9 && t < t10 ? wk(s.K(t)) : s.K(t);
    s.T = { tCut, tSep, t7, tSl, t9, t10, q0, t4 };
    s.sfx.push({ n: 'slide', t: tSh, g: .4 }, { n: 'click', t: w(3, 'every'), g: .5 }, { n: 'click', t: tCut, g: .6 }, { n: 'click', t: tCut + .2, g: .6 }, { n: 'swoop', t: tSep, g: .3 }, { n: 'slide', t: tSl, g: .5 }, ...N(7, i => ({ n: 'tick', t: lerp(t9, t9e, (i + .5) / 7), g: .5 })), { n: 'swoop', t: t10, g: .3 }, { n: 'ding', t: w(10, '5'), g: .5 });
    const look = (y, z, D, el) => [[0, y + D * sin(el * PI / 180), z + D * cos(el * PI / 180)], [0, y, z]];
    view(s, [k0, [{ t: .95 }, ...look(1.2, -1.2, 22, 26), 34, 1.6], [{ t: t4 }, ...look(0, 0, 22.5, 62), 34, 1.0]], .1);
    const thief = guest(s, 't', { x: 540, y: 560, h: 230 });
    return t => { thief(t); const k = s.kk(t), a = k * PI / 8, open = .28 * eio((t - tSep) / .5) * (1 - eio((t - tSl + .5) / .4));
      stones.forEach((o, i) => { const sh = eio((t - tSh) / .9) - eio((t - s.u[3].s + .6) / .9), at_ = ord[i]; const [x0, z0] = stoneAt(i), [x1, z1] = stoneAt(at_); const half = i < 8 ? 1 : -1; const lift = .5 * sin(PI * cl(sh)) * (i % 2 ? 1 : .5); o.position.set(lerp(x0, x1, sh), .05 + lift, lerp(z0, z1, sh) + half * open); o.scale.setScalar(t > q0 + .5 ? .001 : 1); });
      // worth less: three practice cuts during line 3, then the two real ones
      const demo = t > w(3, 'every') - .1 && t < s.u[3].s - .2; cuts.forEach((c, i) => { const on = demo || (t > tCut + i * .2 && t < q0 + .5); c.visible = on; const th = demo ? [PI * .25, PI * 1.25][i] : a + i * PI; const drop = demo ? 1 - cl((t - w(3, 'every') - i * .35) / .2) : 1 - cl((t - tCut - i * .2) / .25); c.position.set(NR * cos(th), .48 + 2 * drop, NR * sin(th) + (i ? -1 : 1) * (t > tSep ? 0 : 0)); c.rotation.set(0, -th, 0); });
      const see = t < t4 + .4; [['t', -1.75], ['u', 1.75]].forEach(([n, x]) => { if (n === 't' && t >= s.gst) return; const P = s.P[n].root; P.visible = see && t > .9; P.quaternion.identity(); P.scale.setScalar(2.3); P.position.set(x, -1.2 - 3.5 * ei((t - t4) / .4), -4.2); }); };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M = s.T, K = s.kk(t), a = K * PI / 8; const p = (i, y = .5) => { const [x, z] = stoneAt(i); return P([x, y, z]); };
    if (t > k.at('2@10') && t < s.u[2].s + .6) { k.tag('red', [150, p(4)[1] + 40], 'g', { k: on('2@red', .2), z: 50 }); k.tag('blue', [930, p(4)[1] + 40], 'w', { k: on('2@blue', .2), z: 50 }); }
    if (past('3@5') && t < M.t4) { const y = P([0, 3.5, -4.2])[1] - 66; for (const x of [-1.75, 1.75]) { const c = P([x, 3.5, -4.2]); for (let i = 0; i < 8; i++) k.disc('', c[0] + (i % 4 - 1.5) * 46, y - 52 + Math.floor(i / 4) * 48, 18, i < 5 ? 'g' : 'w', { k: cl((t - k.at('3@5') - i * .04) / .2) }); } }
    if (past('3@worth') && t < M.t4) k.tag('each cut: worth less ↓', [540, P([0, 0, 3.2])[1] + 30], 'w', { k: on('3@worth', .25), z: 48 });
    const arc = (from, c, rad = 2.72) => P && N(33, j => { const th = from + PI * (.03 + .94 * j / 32); return P([rad * cos(th), .2, rad * sin(th) + (from === a && t > M.tSep && t < M.tSl ? .28 * eio((t - M.tSep) / .5) : 0)]); });
    if (t > M.tCut + .4) { const q = cl((t - M.tCut - .4) / .3); k.pts(arc(a, 'g'), 'g', 14, { a: q }); k.pts(arc(a + PI, 's'), 's', 8, { a: q, dash: [6, 22] }); const c0 = P([0, .2, 0]);
      const mine = P([1.3 * cos(a + PI / 2), .2, 1.3 * sin(a + PI / 2)]), them = P([1.3 * cos(a - PI / 2), .2, 1.3 * sin(a - PI / 2)]);
      if (t < M.t7) { if (past('6@8')) { k.tag('8', mine, 'g', { k: on('6@8', .2), z: 80 }); k.tag('8', them, 'w', { k: on('6@8', .2), z: 80 }); } }
      else { const n = COUNT[Math.round(K)], counting = t < k.at('7@Say'), c = counting ? Math.round(n * cl((t - M.t7) / Math.max(.4, k.at('7@Say') - M.t7 - .2))) : n;
        if (counting) { let m = 0; for (let i = 0; i < 8; i++) if (NK[i] && m < c) { m++; const q_ = p(i, .6); k.disc(String(m), q_[0], q_[1], 30, 'w'); } }
        k.tag('you', [c0[0], c0[1] - 112], 'g', { z: 40, plain: 1 }); k.tag(`${c} red`, [c0[0], c0[1] - 52], 'g', { z: 76 });
        if (past('7@other')) k.tag(`them: ${10 - n} red`, [c0[0], c0[1] + 40], 'w', { k: on('7@other', .2), z: 46 });
        // the count as a line from not enough to too many
        const y = c0[1] + 130; for (let v = 3; v <= 7; v++) { const x = c0[0] + (v - 5) * 74; k.disc(String(v), x, y, v === 5 ? 34 : 28, v === Math.round(n) ? 'g' : 's', { k: on('7@Say', .2) }); }
        if (past('9@gone')) { k.tag('not enough', [c0[0] - 130, y + 66], 'w', { k: on('9@not', .2), z: 34 }); k.tag('too many', [c0[0] + 140, y + 66], 'w', { k: on('9@gone', .2), z: 34 }); } } }
    // lose one end, gain the other
    if (t > M.tSl && t < M.t9) { const out = p(0, .6), inn = p(8, .6); k.tag('−1', [out[0] + 6, out[1] - 76], 'w', { k: on('8@lose', .2), z: 54 }); k.tag('+1', [inn[0] - 6, inn[1] + 80], 'g', { k: on('8@gain', .2), z: 54 }); }
    if (past('9@8') && t < M.t10) k.tag(`slid ${Math.round(K)} of 8`, [540, P([0, 0, -3.1])[1] - 30], 'w', { z: 46 });
    if (past('10@5') && t < M.q0) { let m = 0, n = 0; for (let j = 0; j < 8; j++) { const i = (2 + j) % 16, q_ = p(i, .6); if (NK[i]) k.disc(String(++m), q_[0], q_[1], 30, 'w', { k: on('10@5', .2) }); else if (past('10@3')) k.disc('✓', q_[0], q_[1], 30, 'g', { k: on('10@3', .2) }); } }
  },
});

// ------------------------------------------------------------------ 94 · one more coat hook. A cloakroom: hooks on the wall, the back room under it
const ASK = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]; const HY = 2.3;
const coat = (n, c) => G(poly([[-.13, 0], [.13, 0], [.46, -.14], [.66, -.92], [.45, -1], [.36, -.55], [.45, -1.52], [-.45, -1.52], [-.36, -.55], [-.45, -1], [-.66, -.92], [-.46, -.14]], .16, c), poly([[-.13, 0], [0, -.34], [-.24, -.2]], .03, shade(c, .6), 0, 0, .1), poly([[.13, 0], [.24, -.2], [0, -.34]], .03, shade(c, .6), 0, 0, .1), face(.56, .6, '#f4f2ea', [[String(n), .55, .82]]).at(0, -.82, .1));
F.QQ94 = lesson({
  skin: SK.noir, n: 14, ask: 5, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'waltz*.6', cy: [810, 920, 665], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@3', '', '3 hooks'], ['2@longest', 'full:', 'oldest goes out'], ['4@9', '3 hooks =', '9 trips', 'g']],
  cast: { g: ['s2 w:.9 h:side/brown t:shirt/white l:char f:black mo:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 13: 'g:worry+shrug', 14: 'g:sad' },
  work: [['8@4', 'first 6 guests: {g|4 trips}'], ['9@out', 'guest 5: coat 1 goes out'], ['10@out', 'then 1 pushes out 2, and so on'], ['11@6', '4 + 6 = {g|10 trips}']], answer: ['12@10', '10 trips: worse than 9'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, 14, .3, '#2b2b2b', 0, -4, -.6), ...N(17, i => B(.05, 14, .04, '#3c3c3c', -12 + i * 1.5, -4, -.44)), B(40, .2, 14, '#101010', 0, -2.6, 0), R(5.9, .3, .3, '#111111', 0, HY - .02, -.3, .06), B(6, .05, .04, '#bdbbb4', 0, HY + .28, -.14));
    // the back room: a black hatch in the wall with its own low rail
    s.add(B(5.9, 1.36, .06, '#050505', 0, -.52, -.38), ...[-.54, .83].map(y => B(6.1, .08, .2, '#bdbbb4', 0, y, -.3)), ...[-1, 1].map(q => B(.08, 1.45, .2, '#bdbbb4', q * 3.02, -.54, -.3)), B(5.7, .05, .05, '#8a8a8a', 0, .68, -.2), R(6.6, .2, 1, '#4a4a4a', 0, -.86, .1, .05), B(6.4, 1.6, .5, '#1a1a1a', 0, -2.5, .1));
    const k0 = intro(s, plate('PWC', 'One more coat hook #94', 3.6, 2.25, { ...SIGN, fz: .085, lw: .5 }), 0, 1.6, 3.4, { up: 7 });
    const hx = (i, four) => four ? (i - 1.5) * 1.42 : (i - 1) * 1.8; const bx = n => (n - 3) * 1.12;
    const t5 = s.u[4].s; const hooks = N(4, i => { const o = G(C(.07, .07, .34, GO, 0, 0, 0, 12).rx(PI / 2).at(0, 0, -.2), S(.11, GO, 0, 0, .16, 2)); s.add(o); return o; });
    const coats = N(5, i => { const o = coat(i + 1, ['#9a9a9a', '#6a6a6a', '#b4b4b4', '#565656', '#828282'][i]); s.add(o); return o; });
    const K = N(5, i => [[0, bx(i + 1), .7, -.05, 0, .7]]); const up = (n, t, h, four, d = .4) => K[n - 1].push([t, hx(h, four), HY - .08, .02, d, 1]), dn = (n, t, d = .4) => K[n - 1].push([t, bx(n), .7, -.05, d, .7]);
    const trips = [[0, 0]], seen = []; const serve = (i, t, st, four, d) => { const n = ASK[i]; let h = st.indexOf(n), miss = h < 0; if (miss) { h = st.length < (four ? 4 : 3) && !st.includes(null) ? st.length : st.q.shift(); if (st[h]) dn(st[h], t, d); st[h] = n; st.q.push(h); up(n, t + d * .25, h, four, d); trips.push([t + d, trips[trips.length - 1][1] + 1]); } seen.push({ t, i, miss, four, h, old: st.q[0], full: st.length === (four ? 4 : 3) }); };
    const fresh = () => Object.assign([], { q: [] }); const reset = (t, d = .3) => { N(5, i => dn(i + 1, t, d)); trips.push([t, 0]); };
    // line 2: fill three, and the longest up goes out. line 3: one coat gets fetched
    const a = w(2, 'full', -.3); [1, 2, 3].forEach((n, i) => up(n, a - .9 + i * .25, i, 0)); const out1 = w(2, 'longest'); dn(1, out1, .5); up(4, out1 + .35, 0, 0);
    reset(s.u[2].s - .1); const get = w(3, 'get', -.3); up(2, get, 1, 0, .7); trips.push([get + .7, 1]);
    // line 4: the whole list with three hooks
    reset(s.u[3].s - .25, .25); const a4 = s.u[3].s + .05, b4 = w(4, '9') + .1; const st3 = fresh(); ASK.forEach((_, i) => serve(i, lerp(a4, b4 - .2, i / 11), st3, 0, Math.min(.22, (b4 - a4) / 14)));
    reset(t5 + .1, .4); const st = fresh(); const T8 = w(8, 'first'), t8b = w(8, 'need'); [0, 1, 2, 3].forEach(i => serve(i, lerp(T8, t8b, i / 3), st, 1, .35)); serve(4, w(8, '1', -.15), st, 1, .3); serve(5, w(8, '2', -.15), st, 1, .3);
    serve(6, w(9, 'out', -.25), st, 1, .7); serve(7, w(10, '1', -.1), st, 1, .6); serve(8, w(10, '2#2', -.1), st, 1, .6); const a11 = w(11, 'keeps'), b11 = w(11, '6'); [9, 10, 11].forEach((i, n) => serve(i, lerp(a11, b11 - .45, n / 2), st, 1, .4));
    s.T = { t5, a4, b4, T8, out1, get, q0: s.u[12].s - .45 }; s.trips = t => { let v = 0; for (const [a_, n] of trips) if (t >= a_) v = n; return v; }; s.seen = seen; s.trT = trips;
    s.sfx.push({ n: 'slide', t: out1, g: .5 }, { n: 'slide', t: get, g: .5 }, ...seen.map(e => ({ n: e.miss ? 'click' : 'ding', t: e.t + .1, g: e.miss ? (e.four ? .5 : .25) : .25 })), { n: 'pop', t: t5 + .2, g: .6 });
    const look = (y, D) => [[0, y + 1.1, D], [0, y, 0]];
    view(s, [k0, [{ t: .95 }, ...look(.9, 19.3), 34, 1.6]], .1);
    // ---- somebody in a coat that's far too big and far too loud
    const me = s.P.g.root; const fur = '#e4e2da', chk = '#1d1d1d';
    const big = G(poly([[-.34, 1.12], [.34, 1.12], [.62, .9], [.74, .02], [-.74, .02], [-.62, .9]], .34, fur, 0, 0, .03), ...N(5, i => B(.055, 1.05 - abs(i - 2) * .06, .02, chk, (i - 2) * .26, .03, .215)), ...N(4, i => B(1.3 - i * .08, .05, .02, chk, 0, .14 + i * .24, .22)), ...[-1, 1].map(q => G(rod([q * .5, 1.0, .06], [q * .92, .12, .12], .17, fur), S(.19, '#9a9a9a', q * .93, .1, .12, 1))), ...[-1, 1].map(q => S(.2, '#8a8a8a', q * .3, 1.12, .12, 0)), ...N(3, i => S(.055, GO, .0, .35 + i * .24, .25, 1)), G(B(.012, .22, .012, chk, 0, -.06, 0), face(.26, .28, '#f4f2ea', [['3', .55, .8]]).at(0, -.18, .02)).at(.5, .55, .26)).in(me);
    const guy = guest(s, 'g', { x: 540, y: 560, h: 205 });
    return t => { guy(t); const q = t >= s.T.q0; coats.forEach((o, i) => { put(o, t, K[i], .35); o.visible = !q; }); const four = eio((t - t5 - .1) / .5); hooks.forEach((o, i) => { o.visible = (i < 3 || four > 0) && !q; o.position.set(lerp(i < 3 ? hx(i, 0) : hx(3, 1), hx(i, 1), four), HY - .02, 0); o.scale.setScalar(i === 3 ? Math.max(.01, back(cl((t - t5 - .1) / .4))) : 1); }); };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M = s.T, four = t > M.t5 + .1; const hx = i => four ? (i - 1.5) * 1.42 : (i - 1) * 1.8; const top = P([0, HY + .35, 0])[1], bot = P([0, -.9, .4])[1];
    // the order the guests ask in
    const a3 = k.at('3@Guests'), a3e = k.at('3@order'); const cur = [...s.seen].reverse().find(e => t >= e.t - .05 && e.four === (four ? 1 : 0));
    if (t > a3) for (let i = 0; i < 12; i++) { const at_ = lerp(a3, a3e, i / 11); const x = 92 + i * 81.5; const now = cur && cur.i === i && t < cur.t + 1.6, done = cur && i < cur.i; k.disc(String(ASK[i]), x, top - 88, now ? 43 : 35, now ? 'g' : done ? 's' : 'w', { k: cl((t - at_) / .2) }); if (cur && i <= cur.i) { const e = [...s.seen].reverse().find(v => v.i === i && v.four === cur.four && t >= v.t - .05); if (e) k.tag(e.miss ? '●' : '✓', [x, top - 148], e.miss ? 'g' : 'w', { z: e.miss ? 26 : 34, plain: 1 }); } }
    k.tag('THE BACK', P([0, -.68, .1]), 'w', { k: cl((t - 2.2) / .3), z: 34 });
    if (past('2@3') && t < s.u[2].s) for (let i = 0; i < 3; i++) { const c = P([hx(i), HY, .2]); k.disc(String(i + 1), c[0], c[1] - 66, 34, 'g', { k: cl((t - k.at('2@3') - i * .15) / .2) }); }
    if (past('2@longest') && t < s.u[2].s - .1) k.tag('oldest goes out', [540, top - 140], 'g', { k: on('2@longest', .2), z: 46 });
    // whoever has been up the longest
    if (cur && cur.four && cur.full && t > k.at('9@full') && t < k.at('12') ) { const c = P([hx(cur.old), HY - 1.75, .2]); k.tag('oldest', [c[0], c[1] + 14], 'w', { z: 38 }); }
    if (past('8@already') && t < s.u[8].s) for (const i of [0, 1]) { const c = P([hx(i), HY - .5, .3]); k.tick(c[0], c[1] - 20, 40, 'w', on('8@already', .3), 16); }
    const n = s.trips(t), y = bot + 30;
    if (t > M.get - .1 && t < s.u[4].s) k.tag(`trips: ${n}`, [540, y], 'g', { z: 58 });
    else if (t >= s.u[4].s && t < k.at('7@less')) k.tag(past('5@4') ? '4 hooks: ? trips' : 'trips: ?', [540, y], 'g', { z: 58 });
    else if (past('7@less') && t < M.T8) k.tag('less than 9?', [540, y], 'g', { k: on('7@less', .2), z: 58 });
    else if (t >= M.T8 && t < M.q0) { const end = past('12@10'); k.tag(end ? '10 trips  >  9 trips' : `trips: ${n}`, [540, y], 'g', { z: end ? 62 : 58 }); if (past('11@6') && !end) k.tag('+6', [820, y], 'g', { k: on('11@6', .2), z: 58 }); }
  },
});

// ------------------------------------------------------------------ 98 · keys in the dark. A torch on a ring of keys in front of a front door
const RC = 2.2; const keyOf = () => G(T(.21, .085, '#d9d7cf', 0, 1.17, 0, 24), B(.14, .6, .09, '#d9d7cf', 0, 1.42, 0), B(.14, .09, .09, '#d9d7cf', .12, 1.72, 0), B(.19, .09, .09, '#d9d7cf', .14, 1.9, 0), R(.2, .18, .14, '#8a8a8a', 0, 1.33, 0, .03));
const DEG = PI / 4; const UP = i => [sin(i * DEG), cos(i * DEG)];
F.QQ98 = lesson({
  skin: SK.noir, n: 13, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.6', cy: [850, 960, 660], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@8', '', '8 keys'], ['2@same', 'all feel', 'the same'], ['3@flipped', 'ring can', 'spin and flip', 'g']],
  cast: { k: ['s2 h:bun/grey t:robe/white l:char f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'k:flat+reach', 13: 'k:smug+reach' },
  work: [['6@feel', '1 cap: its neighbours swap'], ['7@before', '2 caps: a flip looks the same'], ['9@gaps', '3 caps, gaps {g|1, 2, 5}'], ['10@tell', 'all different: only one way']], answer: ['11@3', '3 caps'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; const q0 = s.u[11].s - .45;
    // the wall, with a doorway in it. the light from the hall is behind the door
    s.add(B(9, 14, .3, '#161616', -6.95, -3, -3.1), B(9, 14, .3, '#161616', 6.95, -3, -3.1), B(4.9, 6, .3, '#161616', 0, 5.1, -3.1), B(30, .2, 14, '#1b1b1b', 0, -2.4, 0), ...[-1, 1].map(q => B(.22, 7.4, .2, '#8a8a8a', q * 2.45, -2.2, -2.9)), B(5.12, .22, .2, '#8a8a8a', 0, 5.1, -2.9));
    const hall = Q(4.7, 7.3, '#ffffff!', 0, 1.45, -3.6); s.add(hall);
    // the pool of torch light is painted on the door
    const skin = texq(4.66, 7.28, (g, W, H) => { const q = g.createRadialGradient(W * .5, H * .4, 0, W * .5, H * .4, W * .78); q.addColorStop(0, '#5c5c5c'); q.addColorStop(.55, '#3d3d3d'); q.addColorStop(1, '#1a1a1a'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.strokeStyle = '#141414'; g.lineWidth = W * .014; for (const [a, b] of [[.07, .36], [.48, .2], [.73, .22]]) g.strokeRect(W * .12, H * a, W * .76, H * b); }, 2.33, 1.44, .1, 0, { res: 110, glow: 1 });
    const handle = G(C(.07, .07, .3, GO, 0, 0, 0, 12).rx(PI / 2), R(.7, .17, .15, GO, -.28, -.085, .34, .07)), rose = C(.2, .2, .06, GO, 0, 0, 0, 24).rx(PI / 2);
    const door = G(B(4.66, 7.28, .18, '#2a2a2a', 2.33, -2.2, 0), skin); handle.position.set(4.22, .3, .12); rose.position.set(4.22, .3, .11); door.add(rose, handle); door.position.set(-2.33, 0, -2.95); s.add(door);
    const ring = G(T(.95, .075, '#bdbbb4', 0, 0, 0, 64)), keys = N(8, i => { const o = keyOf(); o.rotation.z = -i * DEG; ring.add(o); return o; }); const caps = N(3, () => { const o = G(C(.36, .36, .34, GO, 0, -.17, 0, 24), C(.2, .2, .4, '#8f6512', 0, -.2, 0, 24)).rx(PI / 2); const h = G(o); ring.add(h); return h; }); s.add(ring);
    // the torch, held low on the left
    const torch = G(C(.2, .2, 1.2, '#6a6a6a', 0, -1.2, 0, 20), C(.36, .22, .34, '#bdbbb4', 0, 0, 0, 24), C(.31, .31, .02, '#ffffff!', 0, .34, 0, 24)); torch.position.set(-2.15, -.35, 1); torch.rotation.set(-.35, 0, -.6); s.add(torch);
    const k0 = intro(s, plate('OLD MISSION', 'Keys in the dark #98', 3.6, 2.25, SIGN), 0, RC, 2.6, { up: 8 });
    const flat = x => V(sin(x * DEG), cos(x * DEG), 0), Z = V(0, 0, 1);
    const t6 = s.u[5].s, t7 = s.u[6].s, t8 = s.u[7].s;
    const f7a = w(7, 'flip', -.1), f7b = w(7, 'like', -.1);
    // every turn of the ring: [when, seconds, axis, angle], or a fresh start
    const OPS = [[w(3, 'spin', -.1), .8, Z, -3 * DEG], [w(3, 'flipped', -.15), .7, flat(0), PI], [s.u[3].s - .2], [w(6, 'flip', -.1), 1, flat(0), PI], [t7 - .1], [f7a, .9, flat(1.5), PI], [f7b - .25], [f7b - .05, .9, flat(1), PI], [t8 - .2], [w(10, 'spin', -.1), .8, Z, -3 * DEG], [w(10, 'flip', -.1), .9, flat(0), PI], [w(10, 'always', -.1), .7, Z, 2 * DEG]];
    s.Q = t => { const q = new THREE.Quaternion(); for (const [a, d, ax, an] of OPS) { if (t < a) break; if (d === undefined) q.identity(); else q.premultiply(new THREE.Quaternion().setFromAxisAngle(ax, an * eio((t - a) / d))); } return q; };
    // where the caps are: [from, key numbers]
    const CAP = [[0, []], [w(3, 'caps'), [0]], [s.u[3].s - .2, []], [w(6, '1', -.1), [0]], [t7 - .1, []], [w(7, '2', -.1), [0, 3]], [f7b - .25, [0, 2]], [t8 - .2, []], [w(8, '3', -.1), [0, 1, 3]]];
    s.cap = t => { let v = CAP[0]; for (const c of CAP) if (t >= c[0]) v = c; return v; }; s.T = { t6, t7, t8, f7a, f7b, q0 };
    const turn = w(12, 'door', -.2), open = w(12, 'locked', -.25); s.sfx.push({ n: 'click', t: 1.6, g: .6 }, { n: 'slide', t: w(3, 'spin'), g: .3 }, { n: 'swoop', t: w(6, 'flip'), g: .35 }, { n: 'swoop', t: f7a, g: .35 }, { n: 'swoop', t: f7b, g: .35 }, { n: 'slide', t: w(10, 'spin'), g: .3 }, { n: 'swoop', t: w(10, 'flip'), g: .35 }, ...CAP.filter(c => c[1].length).map(c => ({ n: 'pop', t: c[0], g: .5 })), { n: 'click', t: turn, g: .7 }, { n: 'creak', t: open, g: .6 });
    view(s, [k0, [{ t: .95 }, [0, RC + .2, 21], [0, RC, 0], 34, 1.6], [{ t: q0 }, [-1.2, 2.2, 14.5], [.55, 1.3, -2.8], 34, .9]], .08);
    s.labA = t => 1 - cl((t - q0) / .25);
    return t => { const gone = t > q0 + .1; ring.visible = !gone; torch.visible = !gone; ring.position.set(0, RC, 0); ring.quaternion.copy(s.Q(t));
      const [from, on] = s.cap(t); caps.forEach((c, i) => { c.visible = i < on.length; if (!c.visible) return; const [x, y] = UP(on[i]), d = 1 - cl((t - from) / .25); c.position.set(x * 1.17, y * 1.17, d * d * 2); });
      handle.rotation.z = .6 * eio((t - turn) / .3) * (1 - eio((t - open - .5) / .4)); door.rotation.y = 1.15 * eio((t - open) / .9); hall.visible = t > q0;
      const g = s.P.k.root; g.visible = t > q0 + .05; g.scale.setScalar(2.55); g.position.set(.35 - 3 * (1 - eo((t - q0 - .1) / .6)), -2.3, -1.9); g.rotation.y = .35; };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M = s.T, Qt = s.Q(t); const kp = (i, r = 1.17) => { const [x, y] = UP(i), v = V(x * r, y * r, 0).applyQuaternion(Qt); return P([v.x, v.y + RC, v.z + .25]); }; const sc = (i, r) => { const [x, y] = UP(i); return P([x * r, RC + y * r, .25]); };
    if (past('2@8') && t < s.u[2].s) for (let i = 0; i < 8; i++) { const c = kp(i, 2.3); k.disc(String(i + 1), c[0], c[1], 32, 'w', { k: cl((t - k.at('2@8') - i * .07) / .2) }); }
    if (past('4@caps') && t < M.t6) k.tag('caps: ?', sc(0, 0), 'g', { k: on('4@caps', .2), z: 58 });
    // one cap: the two either side
    if (t > M.t6 && t < M.t7) { if (past('6@find')) { const c = kp(0, 2.35); k.tick(c[0], c[1], 30, 'g', on('6@find', .3), 14); } if (past('6@either')) for (const [i, n] of [[7, 'A'], [1, 'B']]) { const c = kp(i, 2.3); k.disc(n, c[0], c[1], 40, 'w', { k: on('6@either', .25) }); } if (past('6@swap')) k.tag('swapped!', sc(0, 0), 'w', { k: on('6@swap', .2), z: 54 }); }
    // two caps: flip it and the caps land where they were
    if (t > M.t7 && t < M.t8 - .2) { const second = t > M.f7b - .25, pair = second ? [0, 2] : [0, 3], mid = second ? 1 : 1.5, a = second ? M.f7b + .1 : M.f7a; if (past('7@2')) for (const i of pair) { const c = sc(i, 1.17); k.pts(N(33, j => [c[0] + 68 * cos(j * TAU / 32), c[1] + 68 * sin(j * TAU / 32)]), 'w', 6, { dash: [8, 16] }); }
      if (t > a - .4) { k.line([sin(mid * DEG) * 2.3, RC + cos(mid * DEG) * 2.3, .3], [-sin(mid * DEG) * 2.3, RC - cos(mid * DEG) * 2.3, .3], 'w', 6, { dash: [18, 14], k: cl((t - a + .4) / .3) }); } if (t > a + .9) k.tag('feels the same', sc(5.6, .1), 'g', { k: cl((t - a - .9) / .2), z: 46 }); }
    // three caps: the gaps between them
    if (t > M.t8 && t < M.q0 && s.cap(t)[1].length === 3) { const keys = [0, 1, 3];
      if (past('9@first') && t < k.at('9@gaps')) ['9@first', '9@second', '9@fourth'].forEach((wd, n) => { if (past(wd)) { const c = kp(keys[n], 2.3); k.disc(String(keys[n] + 1), c[0], c[1], 38, 'g', { k: on(wd, .25) }); } });
      if (past('9@gaps')) [[0, 1, '1', '9@1'], [1, 3, '2', '9@2'], [3, 8, '5', '9@5']].forEach(([a, b, n, wd]) => { if (!past(wd)) return; const q = on(wd, .3), pts = N(25, j => kp(lerp(a + .14, b - .14, j / 24 * q), 2.16)); k.pts(pts, n === '5' ? 'w' : 'g', 10); const c = kp((a + b) / 2, 2.42); k.disc(n, c[0], c[1], 36, n === '5' ? 'w' : 'g', { k: q }); });
      if (past('10@Now')) { const c = kp(0, 0); k.tag('key 1', kp(0, .5), 'g', { k: on('10@Now', .2), z: 44 }); } }
  },
});
export default F;
