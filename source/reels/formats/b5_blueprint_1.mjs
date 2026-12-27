// Blueprint, batch 5: the endless ladder, water between posts, the city skyline. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, rod, setRod } from '../../core/base2.mjs';
import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LN = '#cfeaff!', LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const paper = bg => (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); for (let i = 0; i <= 60; i++) { g.strokeStyle = i % 5 ? 'rgba(160,210,255,.09)' : 'rgba(160,210,255,.22)'; g.lineWidth = i % 5 ? 1.5 : 2.5; g.beginPath(); g.moveTo(i * W / 60, 0); g.lineTo(i * W / 60, H); g.moveTo(0, i * H / 60); g.lineTo(W, i * H / 60); g.stroke(); } };
const edge = (a, b, r = .02, c = LN) => rod(a, b, r, c, 5);
// the firm's sign, out in front of the first view and turned to face it. Gives the first camera key
const front = (s, sign, at, az, d, up, t0 = 1.1) => { const a = az * PI / 180, p = [at[0] + d * sin(a), at[1], at[2] + d * cos(a)]; intro(s, sign, ...p, { up, t0 }); sign.rotation.y = a; return [{ t: 0 }, { at: p, az, el: 0, h: 7, fov: 30 }, 0]; };
const firm = (name, title) => plate(name, title, 3.5, 1.75, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .37, lw: .76, fz: .096, res: 560 });
const F = {};
// a value that goes through keys [time, value, ease]
const track = K => t => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x] = K[i - 1], [b, y, e = eio] = K[i]; if (t >= a) v = b > a ? lerp(x, y, e(cl((t - a) / (b - a)))) : y; } return v; };
// ------------------------------------------------------------------ 472 · the endless ladder. Terminals at x = 0, rails at y = +-1.2, a rung every 1.7
const W = 1.7, Y = 1.2, NS = 60;
const res = (x, y, up, c = '#ffd45e') => { const m = R(up ? .24 : .66, up ? .66 : .24, .24, c, x, y - (up ? .33 : .12), 0, .08); return m; };
const rails = (i, c = '#e4f1ff') => G(...[-Y, Y].map(y => G(rod([W * (i - 1), y, 0], [W * i, y, 0], .055, c, 8), res(W * (i - .5), y, 0), S(.1, '#ffffff', W * i, y, 0, 1))));
const rung = (x, c = '#e4f1ff') => G(rod([x, -Y, 0], [x, Y, 0], .055, c, 8), res(x, 0, 1));
F.QQ472 = lesson({
  skin: SK.blueprint, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'night', look: LOOK, music: 'techno*.45', cy: [800, 900, 650], y0: 1002,
  facts: [['2@forever', 'ladder', 'endless', 'b'], ['3@1', 'each piece', '1 Ω', 'g'], ['4@2', 'measure', '2 ends', 'r']],
  cast: { e: ['s3 h:mop/brown t:tee/orange l:navy f:black hat:hard/yellow nomark', 0, 3, 0, { look: 'none', arm: 'rest' }] },
  acts: { 11: 'e:worry+hold', 12: 'e:worry+hold+look>cam', 13: 'e:sad+hold+look>cam' },
  work: [['7@same', "what's left is {g|R} too"], ['9@2', 'R = {b|2 rails}', '9@side', ' + R ÷ (R + 1)'], ['10@equation', 'R² − 2R − 2 = 0', '10@1', ',  R = {g|1 + √3}']], answer: ['11@2.73', '2.73 ohms'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M;
    s.add(texq(60, 44, paper('#0c3474'), 0, 4, -7, 0, { glow: 1, res: 40 }), texq(130, 22, paper('#0a2b62'), 55, -3.1, 0, 0, { glow: 1, res: 16 }).rx(-PI / 2));
    const first = G(rails(1), rung(W)), rest = G(...N(NS, i => G(rails(i + 2), rung(W * (i + 2))))); s.add(first, rest);
    const ends = [-Y, Y].map(y => S(.19, '#ff8f7a!', 0, y, 0, 2)); s.add(...ends);
    // the box that stands for everything after the first rung
    const box = G(...[-Y, Y].map(y => rod([W, y, 0], [2 * W, y, 0], .055, '#8df5bd', 8)), rod([2 * W, -Y, 0], [2 * W, Y, 0], .055, '#8df5bd', 8), R(.8, 1.35, .4, '#8df5bd', 2 * W, -.675, 0, .12), texq(.7, .9, (g, a, b) => { g.clearRect(0, 0, a, b); g.fillStyle = '#0a2f68'; g.font = `${b * .7}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('R', a / 2, b * .53); }, 2 * W, 0, .215, 0, { glow: 1, res: 300, cut: 1 })); s.add(box);
    // the meter across the first two ends
    const face = (str, c) => texq(.98, .46, (g, a, b) => { g.fillStyle = '#0a2f68'; g.fillRect(0, 0, a, b); g.fillStyle = c; g.font = `${b * .66}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, a / 2, b * .54); }, -1.3, 0, .225, 0, { glow: 1, res: 320 }), q1 = face('?', '#ffd45e'), q2 = face('R', '#8df5bd'), q3 = face('2.73 Ω', '#ffd45e');
    const meter = G(R(1.2, 1.1, .4, '#2a6fd8', -1.3, -.55, 0, .14), q1, q2, q3, ...[-1, 1].map(q => G(rod([-1.3, q * .5, 0], [-1.3, q * Y, 0], .04, '#ff8f7a', 6), rod([-1.3, q * Y, 0], [0, q * Y, 0], .04, '#ff8f7a', 6), S(.055, '#ff8f7a', -1.3, q * Y, 0, 1)))); s.add(meter);
    // a spark that runs off and never arrives
    const spark = S(.2, '#ffd45e!', 0, Y, .05, 2); s.add(spark);
    // the empty reel
    const reel = G(...[0, -.14].map(z => T(.27, .04, '#d9a35a', 0, 0, z, 22)), ...N(4, i => rod([.27 * cos(i * PI / 4), .27 * sin(i * PI / 4), .0], [-.27 * cos(i * PI / 4), -.27 * sin(i * PI / 4), 0], .022, '#d9a35a', 6)), C(.08, .08, .2, '#8a5a2c', 0, -.1, -.07, 14).rx(PI / 2).at(0, 0, -.17)); reel.position.set(0, .82, .5); s.P.e.root.add(reel);
    const sign = G(firm('TWO SIGMA', 'Endless ladder of wire #472'), ...[-1, 1].map(q => rod([q * 1.45, .87, 0], [q * 1.45, 8, 0], .025, LN, 6)));
    const X = s.X = { cut: w(6, 'cut'), slide: w(7, 'So') - .1, fit: w(7, 'same'), back: w(8, 'swap') - .45, box: w(8, 'resistor') - .1 };
    s.sfx.push({ n: 'swoop', t: w(2, 'forever'), g: .3 }, { n: 'ding', t: w(3, '1'), g: .3 }, { n: 'beep', t: w(4, 'between'), g: .25 }, { n: 'wrong', t: X.cut, g: .3 }, { n: 'slide', t: X.slide, g: .45 }, { n: 'click', t: X.fit + .1, g: .5 }, { n: 'swish', t: X.back, g: .3 }, { n: 'click', t: X.box, g: .45 }, { n: 'beep', t: w(11, '2.73'), g: .3 });
    const main = { at: [1.45, 0, 0], az: 0, el: 0, h: 12.6, fov: 14 };
    orbit(s, [front(s, sign, [1.8, 0, 0], -36, 3.4, 6), [{ t: 1.05 }, { at: [3.4, 0, 0], az: -55, el: 17, h: 11, fov: 38 }, 1.4], ['2@forever+-.6', { at: [6.5, 0, 0], az: -72, el: 12, h: 10, fov: 44 }, 1.3], ['3+-.2', { at: [1.6, 0, 0], az: -14, el: 7, h: 12.4, fov: 24 }, 1.3], ['4+-.3', main, 1.1], ['12+-.7', { at: [1.5, .1, 0], az: -22, el: 8, h: 14.2, fov: 26 }, 1.1]], .2);
    const own = guest(s, 'e', { from: 'right', x: 790, y: 640, h: 235, roll: -.02 });
    return t => { own(t);
      // cut, pull apart, slide back over the original, then home again
      const gap = .55 * eio((t - X.cut - .15) / .5), over = eio((t - X.slide) / Math.max(.6, X.fit - X.slide)), home = eio((t - X.back) / .5);
      rest.position.x = lerp(lerp(gap, -W, over), 0, home); const gone = cl((t - X.box + .1) / .35); rest.op = 1 - gone; rest.visible = gone < 1;
      const f1 = cl((t - X.slide) / .4) * (1 - cl((t - X.back - .25) / .4)); first.op = 1 - f1; first.visible = f1 < 1;
      box.visible = t >= X.box - .1; box.op = cl((t - X.box + .1) / .35);
      const mk = cl((t - w(4, 'resistance') + .2) / .4); meter.visible = mk > 0 && f1 < .5; meter.scale.setScalar(1);
      q1.visible = t < w(6, 'R'); q2.visible = t >= w(6, 'R') && t < w(11, '2.73'); q3.visible = t >= w(11, '2.73');
      ends.forEach(e => { e.visible = t > w(4, 'first') - .1 && t < w(6); e.scale.setScalar(1 + .25 * sin(t * 6)); });
      const u = ((t - 1.6) % 2.6) / 2.6; spark.visible = t > 1.6 && t < w(3) - .2; spark.position.set(u * u * 70, Y, .06); };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, X = s.X, fade = (a, b, d = .3) => cl((t - a) / d) * (1 - cl((t - b) / d));
    // ---- every piece is 1 ohm
    const a1 = fade(at('3@1'), at(6) - .1) ;
    if (a1 > 0) for (const i of [1, 2]) { const xm = W * (i - .5), x = W * i; k.tag('1 Ω', [xm, Y, 0], 'g', { k: on('3@1', .3), a: a1, z: 46, dy: -62 }); k.tag('1 Ω', [xm, -Y, 0], 'g', { k: on('3@1', .3), a: a1, z: 46, dy: 64 }); k.tag('1 Ω', [x, 0, 0], 'g', { k: on('3@1', .3), a: a1, z: 46, dx: -68 }); }
    if (past('3@rung') && !past(4)) for (const x of [W, 2 * W, 3 * W]) k.line([x, -Y, .15], [x, Y, .15], 'g', 16, { k: on('3@rung', .4), a: 1 - on('3@bit', .3) });
    if (past('3@bit') && !past(4)) for (const y of [-Y, Y]) k.line([0, y, .15], [3 * W, y, .15], 'b', 16, { k: on('3@bit', .6), a: 1 - on('4', .2) });
    // ---- cut off the first section
    if (past('6@cut')) { const a = 1 - cl((t - X.slide) / .4), p = P([W + .26, Y + .75, 0]), q = P([W + .26, -Y - .75, 0]); k.seg(p[0], p[1], lerp(p[0], q[0], on('6@cut', .4)), lerp(p[1], q[1], on('6@cut', .4)), 'r', 10, { dash: [26, 18], a }); k.tag('first section', [W * .5, -Y, 0], 'r', { k: on('6@first', .3), a, z: 50, dy: 92 }); }
    // ---- what's left is the same thing
    const g7 = fade(X.slide, X.back); if (g7 > 0) { for (const y of [-Y, Y]) k.line([0, y, 0], [8 * W, y, 0], 's', 4, { a: g7, dash: [18, 16], casing: null }); for (let i = 1; i < 6; i++) k.line([W * i, -Y, 0], [W * i, Y, 0], 's', 4, { a: g7, dash: [18, 16], casing: null }); }
    if (past('7@same')) { const a = 1 - on('8', .3); for (const y of [-Y, Y]) k.line([0, y, .15], [5 * W, y, .15], 'n', 13, { k: on('7@same', .5), a: a * .9 }); for (let i = 1; i < 5; i++) k.line([W * i, -Y, .15], [W * i, Y, .15], 'n', 13, { k: on('7@same', .5), a: a * .9 }); k.tag('exactly the same', [1.6 * W, Y, 0], 'n', { k: on('7@same', .3), a, z: 56, dy: -92 }); k.tag('so it is R', [1.6 * W, -Y, 0], 'n', { k: on('7@R', .3), a, z: 58, dy: 96 }); }
    if (past('8@after') && !past('8@resistor')) { const p = P([W + .3, Y + .5, 0]); k.pts([p, P([5 * W, Y + .5, 0]), P([5 * W, -Y - .5, 0]), P([W + .3, -Y - .5, 0])], 'n', 7, { close: 1, dash: [22, 16], a: on('8@after', .3), casing: null }); }
    // ---- 2 rails, then the rung beside R
    const a9 = 1 - on(10, .3);
    if (past('9@2') && a9 > 0) { for (const y of [-Y, Y]) { k.line([0, y, .25], [W, y, .25], 'b', 18, { k: on('9@2', .4), a: a9 }); k.tag('1', [W * .5, y, .3], 'b', { k: on('9@rails', .3), a: a9, z: 58, dy: y > 0 ? -68 : 70 }); } k.tag('1 + 1 = 2 Ω', [W * .5, 0, .3], 'b', { k: on('9@2#2', .3), a: a9, z: 42, dx: -30 }); }
    if (past('9@rung') && a9 > 0) { k.line([W, -Y, .25], [W, Y, .25], 'g', 18, { k: on('9@rung', .4), a: a9 }); k.tag('1', [W, .8, .3], 'g', { k: on('9@rung', .3), a: a9, z: 58, dx: -46 }); if (past('9@side')) { for (const y of [-Y, Y]) k.line([W, y, .25], [2 * W, y, .25], 'g', 14, { k: on('9@side', .4), a: a9 }); k.line([2 * W, -Y, .5], [2 * W, Y, .5], 'g', 10, { k: on('9@side', .4), a: a9 }); k.tag('side by side', [1.5 * W, Y, 0], 'g', { k: on('9@side', .3), a: a9, z: 52, dy: -84 }); k.tag('R ÷ (R + 1)', [1.5 * W, -Y, 0], 'g', { k: on('9@R', .3), a: a9, z: 56, dy: 92 }); } }
    // ---- two answers, one of them silly
    const a10 = fade(at('10@equation'), at(12) - .6); if (a10 > 0) { const y = P([0, -Y, 0])[1] + 116, X_ = v => 330 + v * 150; k.arrow(150, y, 930, y, 'w', 7, { a: a10, k: on('10@equation', .6), h: 24 }); k.seg(X_(0), y - 22, X_(0), y + 22, 'w', 7, { a: a10 }); k.tag('0', [X_(0), y - 56], 'w', { a: a10, z: 46, plain: 1 }); if (past('10@only')) { for (const [v, c] of [[1 - Math.sqrt(3), 'r'], [1 + Math.sqrt(3), 'n']]) k.disc('', X_(v), y, 18, c, { k: on('10@only', .3), a: a10 }); k.tag('−0.73', [X_(1 - Math.sqrt(3)), y - 58], 'r', { k: on('10@only', .3), a: a10, z: 46 }); if (past('10@bigger')) k.cross(X_(1 - Math.sqrt(3)), y, 34, 'r', a10 > .5 ? on('10@bigger', .35) : 0, 11); k.tag('1 + √3', [X_(1 + Math.sqrt(3)), y - 60], 'n', { k: on('10@1', .3), a: a10, z: 54 }); } }
    if (past('11@2.73') && !past(12)) k.tag('R = 2.73 Ω', [1.6 * W, 0, 0], 'g', { k: on('11@2.73', .3), z: 66 });
  },
});
// ------------------------------------------------------------------ 495 · water between posts. 1 m apart = 1 unit along x, 1 m tall = .62
const HS = [1, 8, 6, 2, 5, 4, 8, 3, 7], U = .62;
F.QQ495 = lesson({
  skin: SK.blueprint, n: 13, ask: 4, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'night', look: { ...LOOK, bgt: [.08, .28, .6], bgb: [.11, .36, .7] }, music: 'folk*.5', cy: [850, 920, 650], y0: 1002,
  facts: [['2@1', 'posts', '9, 1 m apart', 'b'], ['3@shorter', 'water', 'up to the shorter one', 'g']],
  cast: { g: ['s2 h:side/brown t:tee/yellow l:red f:brown hat:bucket/white beard:brown nomark', 4, 3, 0, { look: 'none', arm: 'rest' }] },
  acts: { 11: 'g:flat+hold', 12: 'g:flat+hold+look>cam', 13: 'g:sad+hold+look>cam' },
  work: [['7@8#2', 'the ends: 8 × 1 = {b|8}'], ['8@shorter', 'move the {g|shorter} post in'], ['9@49', 'next: 7 × 7 = {g|49}'], ['10@nothing', 'nothing after beats {g|49}']], answer: ['11@49', '49 square metres'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M;
    s.add(texq(48, 48, paper('#1a55a4'), 4, 4, -5, 0, { glow: 1, res: 44 }));
    // the ground, with a lawn drawn on it
    s.add(B(40, 6, 1.6, '#123f86', 4, -6, 0), edge([-16, 0, .81], [24, 0, .81], .035)); const r = rng('grass495'); for (let i = 0; i < 130; i++) { const x = -3 + r() * 14; s.add(edge([x, 0, .82], [x + (r() - .5) * .2, .12 + r() * .14, .82], .012, '#8df5bd!')); }
    const posts = HS.map((h, i) => { const g = G(C(.13, .13, h * U, '#f2f8ff', 0, 0, 0, 14), C(.17, .17, .09, '#ffd45e', 0, h * U - .05, 0, 14), ...N(h - 1, j => C(.137, .137, .025, '#2a6fd8', 0, (j + 1) * U, 0, 14))); g.position.set(i, 0, 0); s.add(g); return g; });
    const water = B(1, 1, .14, '#38d8ff!', 0, 0, -.14); s.add(water);
    const drops = N(14, i => { const m = S(.07, '#8fecff!', 0, 0, .1, 1); s.add(m); return m; });
    // the paddling pool he wanted
    const pool = G(T(.44, .085, '#ff6f61', 0, 0, 0, 28).rx(PI / 2), T(.44, .085, '#ffffff', 0, .15, 0, 28).rx(PI / 2), D(.42, '#38d8ff!', 0, .14, 0, 28).rx(-PI / 2), S(.09, '#ffd45e', .12, .2, .1, 2), S(.055, '#ffd45e', .17, .3, .12, 2)); pool.position.set(0, .66, .24); pool.rotation.x = .42; s.P.g.root.add(pool);
    const sign = G(firm('AMAZON', 'Water between posts #495'), ...[-1, 1].map(q => edge([q * 1.5, -.85, -.02], [q * 1.5, -6, -.02], .05, '#cfeaff')));
    // which two posts, how high the water is, and when
    const K = [[w(3, 'water') - .1, 2, 5, 4], [w(4) - .1, 2, 5, 0], [w(7, 'just') - .15, 0, 8, 1]];
    const t9 = w(9, 'moves') - .1, t10 = w(10) , t10b = w(10, 'nothing') - .25; K.push([t9, 1, 8, 7]);
    const rest = [[1, 7, 3], [1, 6, 8], [1, 5, 4], [1, 4, 5], [1, 3, 2], [1, 2, 6]]; rest.forEach(([a, b, h], i) => K.push([lerp(t10, t10b, i / 6), a, b, h])); K.push([t10b + .1, 1, 8, 7]);
    const X = s.X = { K, t9, t10, t10b };
    s.water = t => { let j = -1; while (j + 1 < K.length && t >= K[j + 1][0]) j++; if (j < 0) return null; const [t0, a, b, h] = K[j], prev = j ? K[j - 1] : K[0], same = j && prev[1] === a && prev[2] === b, from = same ? prev[3] : 0; const fast = t0 >= t10 && t0 <= t10b + .15, q = eo((t - t0) / (fast ? .18 : .55)); return { a, b, lv: lerp(from, h, q), h }; };
    s.sfx.push({ n: 'splash', t: w(3, 'water'), g: .45 }, { n: 'splash', t: w(7, 'just'), g: .3 }, { n: 'swish', t: w(8, 'move'), g: .35 }, { n: 'splash', t: t9 + .15, g: .55 }, { n: 'coin', t: w(9, '49'), g: .5 }, ...rest.map((q, i) => ({ n: 'pop', t: lerp(t10, t10b, i / 6), g: .25 })), { n: 'splash', t: w(11, '49'), g: .3 });
    const main = { at: [4, 2.55, 0], az: 0, el: 0, h: 16.6, fov: 14 };
    orbit(s, [front(s, sign, [4, 2.6, 0], 34, 3.4, 8), [{ t: 1.05 }, { at: [4, 2.5, 0], az: 36, el: 16, h: 18, fov: 32 }, 1.5], ['2@numbers+-.6', { at: [4, 2.6, 0], az: 7, el: 5, h: 17, fov: 20 }, 1.4], ['4+-.4', main, 1.0]], .2);
    const own = guest(s, 'g', { from: 'left', x: 420, y: 610, h: 225, roll: .02 });
    return t => { own(t);
      posts.forEach((p, i) => { const k = back(cl((t - w(2, '9') + .35 - i * .07) / .45)); p.scale.y = t < 1.05 ? 1 : (t < w(2, '9') - .4 ? .12 : .12 + .88 * k); });
      const q = s.water(t); water.visible = !!q && q.lv > .02; if (water.visible) { water.position.set((q.a + q.b) / 2, 0, -.16); water.scale.set(q.b - q.a, q.lv * U, 1); }
      const d0 = w(3, 'shorter') - .1; drops.forEach((m, i) => { const u = (t - d0 - i * .09) / .7; m.visible = u > 0 && u < 1 && t < w(4) - .1; if (m.visible) m.position.set(5 + .1 + u * (.5 + (i % 3) * .25), 4 * U + u * .9 - u * u * 3, .1); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, top = i => [i, HS[i] * U, 0], fade = (a, b, d = .3) => cl((t - a) / d) * (1 - cl((t - b) / d)), q = s.water(t);
    // the water's surface
    if (q && q.lv > .15) { const pts = N(61, i => { const x = lerp(q.a + .14, q.b - .14, i / 60); return P([x, q.lv * U + .045 * sin(x * 7 - t * 4), 0]); }); k.pts(pts, 'w', 6, { casing: null }); }
    // heights, on top of every post from the moment they're named
    HS.forEach((h, i) => { const hot = q && (i === q.a || i === q.b) && past(6); k.tag(String(h), top(i), hot ? 'g' : 'w', { k: cl((t - at('2@numbers') - i * .06) / .3), z: 56, dy: -52 }); });
    if (past('2@1') && !past(3)) k.dim([0, -.3, .9], [1, -.3, .9], '1 m', 'b', { k: on('2@1', .4), z: 54, dy: 62, a: 1 - on(3, .2) });
    // ---- two posts, filled to the shorter one
    if (past('3@Pick') && !past(4)) { const a = 1 - on(4, .2); for (const i of [2, 5]) k.line([i, 0, .2], top(i), 'g', 14, { k: on(i === 2 ? '3@Pick' : '3@2', .35), a }); if (past('3@shorter')) { k.line([2, 4 * U, .2], [6.4, 4 * U, .2], 'r', 7, { k: on('3@shorter', .4), a, dash: [18, 14] }); k.tag('stops at the shorter one', [4.2, 7.9 * U, 0], 'r', { k: on('3@shorter', .3), a, z: 50 }); } }
    if (past('4@most') && !past(6)) k.tag('most water?', [3.5, 8.45 * U, 0], 'g', { k: on('4@most', .3), a: 1 - cl((t - s.M.s) / .3), z: 56 + 3 * sin(t * 4) });
    if (!past(6)) return;
    // ---- 36 pairs, or start at the ends
    const a6 = fade(at('6@36') - .1, at('6@Or'), .2); if (a6 > 0) { let n = 0; for (let i = 0; i < 9; i++) for (let j = i + 1; j < 9; j++) { const q_ = cl((t - at('6@36') - n++ * .02) / .2); if (q_ <= 0) continue; const h = Math.min(HS[i], HS[j]) * U; k.line([i, h - (n % 5) * .05, .2], [j, h - (n % 5) * .05, .2], n % 2 ? 'g' : 'b', 3.5, { k: q_, a: a6 * .85, casing: null }); } k.tag('36 pairs', [3.5, 7.4 * U, 0], 'g', { k: on('6@36', .3), a: a6, z: 64 }); }
    if (past('6@ends') && !past(8)) for (const i of [0, 8]) k.line([i, 0, .25], top(i), 'g', 16, { k: on('6@ends', .35), a: 1 - on(8, .2) });
    // width and height of whatever is being held
    if (past('7@8') && !past('10')) { const a = past(8) && !past('9@7') ? 0 : 1; const moved = past('9@7'), x0 = moved ? 1 : 0, lv = moved ? 7 : 1; k.dim([x0, lv * U + .42, .2], [8, lv * U + .42, .2], (8 - x0) + ' m', 'b', { k: on(moved ? '9@7' : '7@8', .4), a, z: 54 }); if (moved ? past('9@7#2') : past('7@1')) k.dim([2.5, 0, .25], [2.5, lv * U, .25], moved ? '7 m' : '', 'g', { k: on(moved ? '9@7#2' : '7@1', .35), a, z: 54 }); }
    if (past('7@1') && !past(8)) k.tag('only 1 high', top(0), 'r', { k: on('7@1', .3), z: 50, dx: 150, dy: -130 });
    if (past('7@just') && !past('8@move')) k.tag('8 × 1 = 8', [4, 3.6 * U, 0], 'b', { k: on('7@8#2', .3), z: 66 });
    // ---- move the shorter one
    if (past('8@move') && !past(9 + '@Now')) { const hop = eio((t - X.t9) / .5), x = lerp(0, 1, hop), p = P([x, lerp(HS[0], HS[1], hop) * U, 0]), bob = 8 * sin(t * 7); k.arrow(p[0], p[1] - 190 + bob, p[0], p[1] - 92 + bob, 'g', 14, { k: on('8@move', .3), h: 36 }); k.tag('shorter', [p[0] + 70, p[1] - 215], 'r', { k: on('8@shorter', .3), a: 1 - cl((t - X.t9) / .3), z: 50 }); const a0 = P(top(0)), a1 = P(top(1)); k.arrow(a0[0] + 8, a0[1] - 100, a1[0] + 10, a1[1] + 70, 'g', 8, { k: on('8@one#2', .4), a: 1 - cl((t - X.t9 - .2) / .3), h: 26, dash: [16, 12] }); }
    if (past('9@49') && !past(10)) k.tag('7 × 7 = 49', [4.7, 6.75 * U, .3], 'g', { k: on('9@49', .3), z: 70 });
    // ---- the rest of the way in, the best one kept
    if (past(10) && t < X.t10b) { if (q) k.tag(`${q.b - q.a} × ${q.h} = ${(q.b - q.a) * q.h}`, [5.6, 6.7 * U, .3], 'w', { z: 60 }); }
    if (past('7@8#2')) { const best = past('9@49') ? '49' : '8'; k.tag('best: ' + best, [3.5, 8.45 * U, 0], 'n', { k: on('7@8#2+.3', .3), z: 58, a: 1 - cl((t - at(12) + .4) / .3) }); }
    // ---- 49 square metres, counted
    if (past('11@49') && !past(12)) { const a = on('11@49', .5); for (let i = 1; i <= 8; i++) k.line([i, 0, .2], [i, 7 * U, .2], 'w', 3.5, { k: a, casing: null }); for (let j = 1; j <= 7; j++) k.line([1, j * U, .2], [8, j * U, .2], 'w', 3.5, { k: a, casing: null }); k.tag('49 m²', [4.5, 3.6 * U, .3], 'g', { k: on('11@square', .3), z: 84 }); }
  },
});
// ------------------------------------------------------------------ 428 · the skyline at sunset. [left, right, height, depth], 1 = .3 units, x = 13 in the middle
const TW = [[2, 9, 10, -1.3, '#3f86ea'], [3, 7, 15, .4, '#7db4ff'], [5, 12, 12, -.5, '#2a6fd8'], [15, 20, 10, .6, '#5c9bf0'], [19, 24, 8, -.4, '#2f62b8']];
const gx = x => (x - 13) * .3, gy = y => y * .3;
const OUT = [[-1, 0, 0], [2, 0, 0], [2, 10, 0], [3, 10, 1], [3, 15, 1], [7, 15, 1], [7, 12, 2], [12, 12, 2], [12, 0, 2], [15, 0, 3], [15, 10, 3], [20, 10, 3], [20, 8, 4], [24, 8, 4], [24, 0, 4], [27, 0, 4]];
const STEPS = [[2, 5, 0], [3, 12.5, 1], [7, 13.5, 2], [12, 6, 2], [15, 5, 3], [20, 9, 4], [24, 4, 4]];
// every edge, in sweep order: [x, height, tower, hidden]
const ED = [[2, 10, 0, 0], [3, 15, 1, 0], [5, 12, 2, 1], [7, 15, 1, 0], [9, 10, 0, 1], [12, 12, 2, 0], [15, 10, 3, 0], [19, 8, 4, 1], [20, 10, 3, 0], [24, 8, 4, 0]];
F.QQ428 = lesson({
  skin: SK.blueprint, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'night', look: LOOK, music: 'lofi*.6', cy: [850, 900, 680], y0: 1002,
  facts: [['2@5', 'towers', '5', 'b'], ['3@black', 'you see', '1 black outline', 'g'], ['4@times', 'count', 'height changes', 'r']],
  cast: { o: ['s4 h:long/brown t:tee/red l:white f:brown lash nomark', 0, 3, 0, { look: 'none', arm: 'rest' }] },
  acts: { 11: 'o:sad+hold', 12: 'o:sad+hold+look>cam', 13: 'o:flat+hold+look>cam' },
  work: [['6@10', '5 towers × 2 = {b|10 edges}'], ['8@never', 'hidden: {r|1}', '9@ends', ', {r|2}', '9@this#2', ', {r|3}'], ['10@7', '10 − 3 = {g|7}']], answer: ['11@7', '7 times'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M;
    const day = texq(40, 34, paper('#0c3474'), 0, 3, -5, 0, { glow: 1, res: 48 }); s.add(day);
    const dusk = texq(22, 20, (g, W_, H) => { const u = H / 20, q = g.createLinearGradient(0, 0, 0, H), at = y => (13 - y) / 20; for (const [y, c] of [[13, '#0b2a66'], [7, '#2b3f88'], [4, '#8a4f90'], [2, '#e8735a'], [0, '#ffb04d'], [-.1, '#0a2352'], [-7, '#0a2352']]) q.addColorStop(at(y), c); g.fillStyle = q; g.fillRect(0, 0, W_, H); g.strokeStyle = 'rgba(207,234,255,.10)'; g.lineWidth = 2; for (let x = 0; x < W_; x += u * .5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += u * .5) { g.beginPath(); g.moveTo(0, y); g.lineTo(W_, y); g.stroke(); } }, 0, 3, -4, 0, { glow: 1, res: 56 }); s.add(dusk);
    const sun = G(D(.8, '#ffe27a!', 0, 0, 0, 40), T(1.02, .025, '#ffe27a!', 0, 0, 0, 48)); s.add(sun);
    s.add(B(30, 6, 3.6, '#0a2352', 0, -6, -.3), edge([-9, 0, 1.51], [9, 0, 1.51], .025));
    const lit = TW.map(([a, b, h, z, c], i) => { const wd = gx(b) - gx(a), ht = gy(h), x = (gx(a) + gx(b)) / 2, f = z + .2;
      const g = G(B(wd, ht, .4, c, x, 0, z), texq(wd - .16, ht - .16, (q, A, Bh) => { q.fillStyle = c; q.fillRect(0, 0, A, Bh); q.fillStyle = 'rgba(8,36,84,.75)'; const nx = Math.max(2, Math.round((wd) / .34)), ny = Math.round(ht / .4); for (let n = 0; n < nx; n++) for (let m = 0; m < ny; m++) q.fillRect((n + .22) * A / nx, (m + .25) * Bh / ny, A / nx * .56, Bh / ny * .48); }, x, ht / 2, f + .004, 0, { glow: 1, res: 110 }), ...[-1, 1].map(q => edge([x + q * wd / 2, 0, f + .01], [x + q * wd / 2, ht, f + .01], .022)), edge([x - wd / 2, ht, f + .01], [x + wd / 2, ht, f + .01], .022)); s.add(g); return g; });
    const dark = TW.map(([a, b, h, z]) => { const m = B(gx(b) - gx(a), gy(h), .4, '#040a1c!', (gx(a) + gx(b)) / 2, 0, z); s.add(m); return m; });
    // her balcony, and the picture of what she used to see
    const rail = G(B(1.7, .09, .5, '#dcebff', 0, -.02, .25), B(1.6, .07, .07, '#ffffff', 0, .76, .42), ...N(9, i => B(.04, .76, .04, '#dcebff', -.76 + i * .19, .05, .42)));
    const view = G(R(.76, .54, .05, '#ffd45e', 0, -.27, 0, .02), texq(.66, .44, (g, A, H) => { g.fillStyle = '#bfe8ff'; g.fillRect(0, 0, A, H); g.fillStyle = '#ffd45e'; g.beginPath(); g.arc(A * .76, H * .25, H * .13, 0, TAU); g.fill(); g.fillStyle = '#1d78d6'; g.fillRect(0, H * .55, A, H * .45); g.strokeStyle = '#ffffff'; g.lineWidth = H * .025; for (let j = 0; j < 3; j++) { g.beginPath(); for (let x = 0; x <= A; x += 4) g.lineTo(x, H * (.66 + j * .12) + sin(x / A * 26 + j) * H * .022); g.stroke(); } g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(A * .33, H * .2); g.lineTo(A * .33, H * .52); g.lineTo(A * .53, H * .52); g.fill(); g.fillStyle = '#c4483c'; g.beginPath(); g.moveTo(A * .2, H * .55); g.lineTo(A * .56, H * .55); g.lineTo(A * .48, H * .65); g.lineTo(A * .28, H * .65); g.fill(); }, 0, 0, .03, 0, { glow: 1, res: 420 })); view.position.set(0, .9, .56); view.rotation.z = -.05; s.P.o.root.add(rail, view);
    const sign = G(firm('KEARNEY', 'City skyline #428'), texq(3.1, .66, (g, A, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, A, H); g.fillStyle = '#0a2f68'; g.font = `${H * .66}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KEARNEY', A / 2, H * .54); }, 0, .23, .05, 0, { glow: 1, res: 300 }), ...[-1, 1].map(q => rod([q * 1.45, .87, 0], [q * 1.45, 8, 0], .025, LN, 6)));
    const night = w(3, 'sun'), X = s.X = { night, xray: w(6) - .15, out: w(11) - .2 };
    s.sweep = track([[w(7, 'sweep') - .1, 0], [w(8, 'This'), 5, eio], [w(9, 'This') - .5, 5], [w(9, 'This'), 9], [w(9, 'this#2') - .5, 9], [w(9, 'this#2'), 19], [w(10) - .1, 19], [w(10, '10') + .5, 27]]);
    s.sfx.push({ n: 'slidedown', t: night, g: .35 }, { n: 'ding', t: w(3, 'black'), g: .3 }, ...N(10, i => ({ n: 'tick', t: w(6, 'Every') + .2 + i * .17, g: .25 })), { n: 'swish', t: w(7, 'sweep'), g: .35 }, { n: 'wrong', t: w(8, 'never'), g: .25 }, { n: 'wrong', t: w(9, 'ends'), g: .25 }, { n: 'wrong', t: w(9, 'this#2') + .1, g: .25 }, { n: 'coin', t: w(10, '7'), g: .4 });
    const main = { at: [0, 2.35, 0], az: 0, el: 0, h: 14, fov: 9 };
    orbit(s, [front(s, sign, [0, 2.6, 0], -30, 3.4, 8), [{ t: 1.05 }, { at: [0, 2.2, 0], az: -38, el: 24, h: 15, fov: 32 }, 1.5], ['2@some+-.3', { at: [0, 2.3, 0], az: 30, el: 18, h: 14.6, fov: 30 }, 2.2], ['3+-.2', { ...main, el: 1 }, 1.3]], .12);
    const own = guest(s, 'o', { from: 'right', x: 760, y: 640, h: 205, roll: -.02 });
    return t => { own(t);
      const n = eio((t - night + .1) / 1.6), x = eio((t - X.xray) / .5) * (1 - eio((t - X.out) / .6));
      sun.position.set(lerp(2.9, .55, n), lerp(5.3, .25, n), -3.6); dusk.visible = n > .01; dusk.op = n * (1 - .75 * x); sun.visible = x < .9;
      const black = eio((t - w(3, 'all') + .1) / .7) * (1 - x);
      TW.forEach((q, i) => { const a = lerp(1, .3, x); lit[i].visible = black < .99; lit[i].op = (1 - black) * a; dark[i].visible = black > .01; dark[i].op = black;
        const up = back(cl((t - w(2, '5') + .3 - i * .12) / .5)); const sc = t < 1.05 || t > w(2, '5') + 1.2 ? 1 : t < w(2, '5') - .3 ? .15 : .15 + .85 * up; lit[i].scale.y = sc; }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.X, pt = (x, y, i) => P([gx(x), gy(y), TW[i][3] + .22]), fade = (a, b, d = .3) => cl((t - a) / d) * (1 - cl((t - b) / d));
    if (past('2@some') && !past(3)) { const a = fade(at('2@some'), at(3) - .1); k.tag('in front', [gx(5), gy(15), .6], 'g', { a, z: 54, dy: -56 }); k.tag('behind', [gx(10.5), gy(12), -.3], 's', { a, z: 54, dy: -56 }); }
    // ---- the black outline, traced in gold
    const q = on('3@one', 1.3), a = fade(at('3@one'), at(6) - .2);
    if (a > 0) { const Q_ = OUT.map(([x, y, i]) => pt(x, y, i)), n = (Q_.length - 1) * q, i = Math.floor(n), R_ = Q_.slice(0, i + 1); if (Q_[i + 1]) R_.push([lerp(Q_[i][0], Q_[i + 1][0], n - i), lerp(Q_[i][1], Q_[i + 1][1], n - i)]); k.pts(R_, 'g', 9, { a, casing: null }); }
    if (past('4@times') && !past(6)) STEPS.forEach(([x, y, i], j) => { const p = pt(x, y, i); k.tag('?', p, 'r', { k: cl((t - at('4@times') - j * .1) / .3), a: 1 - cl((t - s.M.s) / .3), z: 54 }); });
    if (!past(6)) return;
    // ---- 10 edges, 3 of them hidden
    const hidAt = { 2: '8@never', 4: '9@ends', 7: '9@this#2' }, gone = on('10@minus', .6), end = cl((t - X.out) / .3); let num = 0;
    ED.forEach(([x, h, i, hid], j) => { const t0 = at('6@Every') + .2 + j * .17, q_ = cl((t - t0) / .3); if (q_ <= 0) return; const c = hid && past(hidAt[j]) ? 'r' : past(7) && !hid && t > at('10@minus') ? 'n' : 'g'; const al = (hid ? 1 - gone : 1) * (1 - end); if (!hid) num++; if (al <= 0) return; const p0 = pt(x, 0, i), p1 = pt(x, h, i); k.seg(p0[0], p0[1], lerp(p0[0], p1[0], q_), lerp(p0[1], p1[1], q_), c, c === 'r' ? 11 : 9, { a: al, dash: hid && past(hidAt[j]) ? [18, 14] : undefined }); k.disc(String(past('10@7') ? num : j + 1), p1[0], p1[1] - 30, 27, c, { k: q_, a: al });
      if (hid && past(hidAt[j])) k.cross(p1[0], lerp(p1[1], p0[1], .45), 36, 'r', al > .3 ? on(hidAt[j], .35) : 0, 12); });
    if (past('8@This') && !past(10)) { const [i, h] = past('9@this#2') ? [4, 8] : past('9@This') ? [0, 10] : [2, 12], [a_, b] = TW[i]; k.pts([[a_, 0], [a_, h], [b, h], [b, 0]].map(([x, y]) => pt(x, y, i)), 'w', 7, { dash: [20, 14], casing: null }); const f = past('9@this#2') ? [3, 10] : past('9@This') ? [2, 12] : [1, 15], [c, d] = TW[f[0]]; k.pts([[c, 0], [c, f[1]], [d, f[1]], [d, 0]].map(([x, y]) => pt(x, y, f[0])), 'b', 7, { casing: null }); k.tag(past('9@This') && !past('9@this#2') ? 'ends behind' : 'starts behind', [838, 390], 'r', { z: 50, k: on('8@starts', .3) }); }
    // the line sweeping across
    if (past('7@sweep') && t < at('10@10') + .5) { const x = s.sweep(t), p0 = P([gx(x), -.1, .8]), p1 = P([gx(x), gy(16), .8]); k.seg(p0[0], p0[1], p1[0], p1[1], 'w', 8, { a: cl((t - at('7@sweep') + .1) / .3) * (1 - cl((t - at('10@10')) / .5)) }); }
    if (past('10@10') && !past(11)) k.tag(past('10@7') ? '7 left' : past('10@minus') ? '10 − 3' : '10 edges', [830, 370], past('10@7') ? 'n' : 'g', { k: on('10@10', .3), z: 68 });
    // ---- 7 changes, counted on the outline
    if (past(11)) { const Q_ = OUT.map(([x, y, i]) => pt(x, y, i)); k.pts(Q_, 'g', 9, { a: end, casing: null }); STEPS.forEach(([x, y, i], j) => { const p = pt(x, y, i); k.disc(String(j + 1), p[0], p[1], 30, 'n', { k: cl((t - at(11) - .1 - j * .13) / .3) }); }); }
  },
});
export default F;
