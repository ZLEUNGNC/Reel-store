// Blueprint: white and cyan lines on blue, everything measured. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE } from '../../core/base2.mjs';
import { lesson, orbit, guest, place, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LN = '#cfeaff!', LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const grid = (g, W, H) => { g.fillStyle = '#0c3474'; g.fillRect(0, 0, W, H); for (let i = 0; i <= 60; i++) { g.strokeStyle = i % 5 ? 'rgba(160,210,255,.10)' : 'rgba(160,210,255,.24)'; g.lineWidth = i % 5 ? 1.5 : 2.5; g.beginPath(); g.moveTo(i * W / 60, 0); g.lineTo(i * W / 60, H); g.moveTo(0, i * H / 60); g.lineTo(W, i * H / 60); g.stroke(); } };
const edge = (a, b, r = .02, c = LN) => rod(a, b, r, c, 5);
const F = {}, rad = PI / 180;
const track = K => t => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x] = K[i - 1], [b, y, e = eio] = K[i]; if (t >= a) v = b > a ? lerp(x, y, e(cl((t - a) / (b - a)))) : y; } return v; };
const front = (s, sign, at, az, d, up, t0 = 1.1) => { const a = az * rad, p = [at[0] + d * sin(a), at[1], at[2] + d * cos(a)]; intro(s, sign, ...p, { up, t0 }); sign.rotation.y = a; return [{ t: 0 }, { at: p, az, el: 0, h: 7, fov: 30 }, 0]; };
const SIGN = (firm, title) => plate(firm, title, 3.5, 1.75, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .36, lw: .76, fz: .086, res: 560 });
const SKIN = { ...SK.blueprint, scrim: (g, pin) => { SK.blueprint.scrim(g); if (pin <= 0) return; const q = g.createLinearGradient(0, 0, 0, 236); q.addColorStop(0, 'rgba(7,34,86,.96)'); q.addColorStop(.84, 'rgba(7,34,86,.94)'); q.addColorStop(1, 'rgba(7,34,86,0)'); g.save(); g.globalAlpha *= pin; g.fillStyle = q; g.fillRect(0, 0, 1080, 236); g.restore(); } };
const fill = (k, L, c, a) => { if (a > 0) k.pts(L.map(k.P), null, 0, { close: 1, fill: c, a, casing: null }); };
const win = (k, a, b, d = .3) => k.on(a, d) * (1 - k.on(b, d));
const BASE = { skin: SKIN, mood: 'night', look: LOOK, y0: 1002, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'] };

// ------------------------------------------------------------------ 77 · ladder over the box. 1 unit = 1 m. Wall at x = 0, floor at y = 0
const X77 = .2606, Y77 = 3.8385, TOP = 1 + Y77, FOOT = 1 + X77, SS = X77 + Y77;
F.QQ77 = lesson({
  ...BASE, n: 15, ask: 4, music: 'quirky*.55', cy: [860, 965, 622],
  facts: [['2@5', 'ladder', '5 m', 'b'], ['2@1', 'box', '1 × 1 m', 'g'], ['3@corner', '', 'they touch', 'r']],
  cast: { b: ['s3 h:crop/brown t:tee/red l:navy f:brown nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 14: 'b:flat+hold+look>cam', 15: 'b:smile+hold+look>cam' },
  work: [['7@same', '{n|x} : 1 = 1 : {g|y}', '7@times', ',   so {n|x} × {g|y} = 1'], ['8@Pythagoras', '({n|x} + 1)² + ({g|y} + 1)² = 25'], ['9@call', 's = {n|x} + {g|y}', '9@turns', ',   (s + 1)² = 26'], ['10@4.1', 's ≈ 4.1', '11@0.26', ',   {n|0.26} and {g|3.84}']], answer: ['13@4.84', '4.84 metres'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; s.add(texq(60, 60, grid, 1, 8, -7, 0, { glow: 1, res: 36 }));
    s.add(B(.4, 6.2, 1.8, '#12479a', -.2, -.4, 0), B(11, .4, 1.8, '#0f3f8a', 5.1, -.4, 0), edge([0, 0, .9], [10.6, 0, .9], .02), edge([0, 0, .9], [0, 5.8, .9], .02), edge([0, 0, -.9], [0, 5.8, -.9], .015), ...N(14, i => edge([-.4, i * .42, .91], [0, i * .42 + .4, .91], .008, '#6fa8e8!')));
    const box = G(B(.98, .98, .9, '#d8a24c', .5, 0, 0), ...[[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b], i, L) => edge([a, b, .46], [...L[(i + 1) % 4], .46], .016, '#fff0c4!')), edge([0, 0, .46], [1, 1, .46], .01, '#fff0c4!'), edge([1, 0, .46], [0, 1, .46], .01, '#fff0c4!')); s.add(box);
    const lad = G(...[-.26, .26].map(z => rod([0, TOP, z], [FOOT, 0, z], .035, '#e4f1ff', 8)), ...N(15, i => { const u = (i + .5) / 15; return rod([u * FOOT, TOP * (1 - u), -.26], [u * FOOT, TOP * (1 - u), .26], .022, '#a9d8ff', 6); })); s.add(lad);
    const X = s.my = { in: w(2, 'ladder') - .2, box: w(2, 'box') - .15 };
    s.sfx.push({ n: 'thud', t: w(2, 'wall'), g: .45 }, { n: 'thud', t: X.box + .35, g: .4 }, { n: 'ding', t: w(3, 'corner'), g: .25 }, { n: 'swoop', t: w(7, 'same') - .3, g: .4 }, { n: 'slide', t: w(9, 'turns') - .2, g: .35 }, { n: 'slide', t: w(11, '0.26') - .3, g: .3 });
    const FULL = { at: [.75, 2.45, 0], az: 12, el: 5, h: 10.6, fov: 18 }, WORK = { at: [1.45, 1.95, 0], az: 7, el: 3, h: 16.6, fov: 14 }, SQ = { at: [3.3, 2.3, 0], az: 0, el: 2, h: 18.2, fov: 12 };
    const sign = SIGN('JANE STREET', 'Ladder over the box #77');
    orbit(s, [front(s, sign, [.8, 2.5, 0], 24, 3.4, 5.5), [{ t: 1.05 }, FULL, 1.6], ['6+-.5', { at: [1.05, .55, 0], az: 6, el: 5, h: 5.8, fov: 16 }, 1], ['6@wall+-.2', WORK, 1], ['9@call+-.3', SQ, 1.1], ['11+.1', WORK, 1.1], [{ t: w(14, "Couldn't") - .7 }, { at: [1.3, 1.95, 0], az: 9, el: 4, h: 16.6, fov: 14 }, .8]], .2);
    const own = guest(s, 'b', { from: 'right', x: 760, y: 640, h: 225, roll: -.03 });
    const held = G(R(.5, .46, .4, '#d8a24c', 0, .5, .46, .02), texq(.46, .42, (g, W, H) => { g.strokeStyle = '#fff0c4'; g.lineWidth = W * .06; g.strokeRect(0, 0, W, H); g.beginPath(); g.moveTo(0, 0); g.lineTo(W, H); g.moveTo(W, 0); g.lineTo(0, H); g.stroke(); g.fillStyle = 'rgba(0,0,0,0)'; }, 0, .73, .665, 0, { cut: true, glow: 1 })); s.P.b.root.add(held);
    return t => { own(t);
      const a = cl((t - X.in) / (w(2, 'wall') - X.in)); lad.visible = t >= X.in; lad.position.y = 5 * (1 - eo(a));
      const out = eio((t - (s.gst - .5)) / .5), bk = cl((t - X.box) / .4); box.visible = t >= X.box && out < 1; box.position.set(10 * ei(out), 4 * (1 - bk * bk), 0);
      box.op = 1; };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my; if (t < X.in + .4) return; const z = .48, V = (x, y) => [x, y, z];
    const fa = 1 - on(6, .3);
    k.tag('5 m', V(FOOT * .5, TOP * .5), 'b', { k: on('2@5', .3), a: 1 - on(6, .3), dx: 105, z: 58 });
    k.dim(V(1.55, 0), V(1.55, 1), '1 m', 'g', { k: on('2@tall', .4), a: fa, dx: 68, z: 52 }); k.dim(V(0, 1.14), V(1, 1.14), '1 m', 'g', { k: on('2@wide', .4), a: fa * (1 - on('3', .3)), dy: -46, z: 52 });
    if (past('3@corner')) { const p = P(V(1, 1)); for (const d of [0, .45]) { const q = (t - at('3@corner') - d) / .7; if (q > 0 && q < 1) { g.save(); g.globalAlpha *= 1 - q; g.strokeStyle = k.C('r'); g.lineWidth = 8; g.beginPath(); g.arc(p[0], p[1], 14 + 80 * q, 0, TAU); g.stroke(); g.restore(); } } k.disc('', p[0], p[1], 13, 'r', { a: 1 - on(5, .3) }); }
    // how high?
    if (past('4@high')) { const a = 1 - on(6, .3); k.dim(V(-.55, 0), V(-.55, TOP), '', 'g', { k: on('4@high', .7), a }); k.tag('?', V(-.55, TOP * .55), 'g', { k: on('4@wall', .3), a, dx: -54, z: 100, plain: 1 }); }
    if (!past(6)) return;
    const l7 = on('7@2', .3), l9 = on('9@call+-.3', .4), l11 = on('11+.2', .4);
    // x along the floor, y up the wall
    const xa = (1 - l9) + l11, ya = (1 - l9) + l11;
    const xw = past(8) && !past(11) ? .35 : 1;
    if (past('6@past')) { k.line(V(1, 0), V(FOOT, 0), 'n', 18, { k: on('6@past', .3), a: xa }); k.tag(past('11@0.26') ? 'x ≈ 0.26' : 'x', V(1.13, 0), 'n', { k: on('6@x', .3), a: xa * (past(8) ? 1 - on(8, .3) * (1 - l11) : 1) * (1 - on('13@4.84', .3)), dy: 62, dx: past('11@0.26') ? 130 : 64, z: 56 }); }
    if (past('6@wall')) { k.line(V(0, 1), V(0, TOP), 'g', 18, { k: on('6@wall', .4), a: ya * (1 - on(8, .3) * (1 - l11)) }); k.tag(past('11@3.84') ? 'y ≈ 3.84' : 'y', V(0, 1 + Y77 * .5), 'g', { k: on('6@y', .3), a: ya * (1 - on(8, .3) * (1 - l11)) * (1 - on('13@4.84', .3)), dx: past('11@3.84') ? -128 : -52, z: 56 }); }
    // the two little triangles, then a copy of the small one grows into the big one
    const tri = (A, a, c, st) => { if (a <= 0) return; fill(k, A, c, a); k.pts([...A, A[0]].map(P), st, 7, { a }); };
    const lo = [V(1, 0), V(FOOT, 0), V(1, 1)], hi = [V(0, 1), V(1, 1), V(0, TOP)];
    const a7 = 1 - on(8, .35);
    if (past('7@2')) { tri(lo, on('7@2', .3) * a7, 'rgba(111,230,166,.55)', 'n'); tri(hi, on('7@triangles', .3) * a7, 'rgba(255,212,94,.34)', 'g');
      const t0 = at('7@same') - .35, u = eio((t - t0) / .8), v = eio((t - t0 - 1.0) / 1.0), m = eio((t - at('7@x') + .25) / .8);
      if (t >= t0) { const sc = lerp(1, Y77, v), ox = lerp(lerp(1, 2.0, u), 0, m), oy = lerp(lerp(0, .35, u), 1, m); const c = [V(ox, oy), V(ox + X77 * sc, oy), V(ox, oy + sc)]; tri(c, a7, 'rgba(111,230,166,.45)', 'n');
        if (v > .95 && m < .1) k.tag('same shape', V(2.5, 4.55), 'w', { a: a7 * (1 - m * 8), z: 52 }); } }
    // x times y
    if (past('7@times')) k.tag('x × y = 1', V(2.45, 2.6), 'w', { k: on('7@times', .3), a: a7, z: 62 });
    if (past('7@x')) { k.tag('1', V(.5, 1), 'w', { k: on('7@1', .25), a: a7, dy: 40, z: 48 }); k.tag('1', V(1.2, .55), 'w', { k: on('7@1#2', .25), a: a7, dx: 56, z: 48 }); }
    // Pythagoras: the base, the height, the ladder
    const a8 = (1 - l9);
    if (past('8@Pythagoras') && a8 > 0) { const A = [V(0, 0), V(FOOT, 0), V(0, TOP)]; fill(k, A, 'rgba(143,227,255,.22)', on('8@whole', .4) * a8); k.pts([...A, A[0]].map(P), 'b', 6, { a: on('8@whole', .4) * a8 });
      const lit = (w0, w1) => on(w0, .25) * (w1 ? lerp(1, .4, on(w1, .25)) : 1) * a8;
      k.line(V(0, 0), V(1, 0), 'w', 17, { a: lit('8@x', '8@y') }); k.line(V(1, 0), V(FOOT, 0), 'n', 17, { a: lit('8@x', '8@y') }); k.tag('x + 1', V(.63, 0), 'b', { k: on('8@x', .3), a: lit('8@x', '8@y'), dy: 68, z: 62 });
      k.line(V(0, 0), V(0, 1), 'w', 17, { a: lit('8@y', "8@They've") }); k.line(V(0, 1), V(0, TOP), 'g', 17, { a: lit('8@y', "8@They've") }); k.tag('y + 1', V(0, TOP * .5), 'b', { k: on('8@y', .3), a: lit('8@y', "8@They've"), dx: -112, z: 62 });
      k.line(V(FOOT, 0), V(0, TOP), 'r', 17, { k: on("8@They've", .4), a: a8 }); k.tag('5² = 25', V(FOOT * .45, TOP * .55), 'r', { k: on('8@25', .3), a: a8, dx: 160, z: 62 }); }
    // a square with sides s + 1: it holds s² + 2s = 25, plus the little 1 × 1 corner
    const sa = on('9@turns+-.3', .4) * (1 - on('11+.1', .35));
    if (sa > 0) { const x0 = 2.1, x1 = x0 + SS, x2 = x1 + 1, y1 = SS, y2 = SS + 1, R_ = (a, b, c, d) => [V(a, b), V(c, b), V(c, d), V(a, d)];
      const cell = (A, c, a) => { fill(k, A, c, a); k.pts([...A, A[0]].map(P), 'w', 5, { a }); };
      cell(R_(x0, 0, x1, y1), 'rgba(143,227,255,.30)', sa); cell(R_(x0, y1, x1, y2), 'rgba(143,227,255,.16)', sa); cell(R_(x1, 0, x2, y1), 'rgba(143,227,255,.16)', sa); cell(R_(x1, y1, x2, y2), 'rgba(255,212,94,.75)', sa);
      
      k.tag('s × s', V((x0 + x1) / 2, y1 * .5), 'w', { a: sa * (1 - on('10@4.1', .3)), z: 58, plain: 1 }); k.tag('s', V((x0 + x1) / 2, (y1 + y2) / 2), 'w', { a: sa, z: 52, plain: 1 }); k.tag('s', V((x1 + x2) / 2, y1 / 2), 'w', { a: sa, z: 52, plain: 1 }); k.tag('1', V((x1 + x2) / 2, (y1 + y2) / 2), 'g', { a: sa, z: 52, plain: 1 });
      k.tag('all of it = 26', V((x0 + x1) / 2, y1 * .5), 'g', { k: on('9@26', .3), a: sa * (1 - on('10@4.1', .3)), dy: 90, z: 62 });
      k.dim(V(x0, -.36), V(x2, -.36), 's + 1 ≈ 5.1', 'b', { k: on('10+.1', .5), a: sa * (1 - on('10@4.1', .3)), dy: 6, z: 52 });
      // s is x and y end to end
      const split = on('10@x', .35); k.dim(V(x0, -.36), V(x1, -.36), past('10@x') ? '' : 's ≈ 4.1', 'g', { k: on('10@4.1', .4), a: sa * (1 - split), dy: 6, z: 56 });
      if (split > 0) { k.line(V(x0, 0), V(x0 + Y77, 0), 'g', 18, { a: sa * split }); k.line(V(x0 + Y77, 0), V(x1, 0), 'n', 18, { a: sa * split }); k.tag('y', V(x0 + Y77 / 2, 0), 'g', { a: sa * split, dy: 52, z: 56 }); k.tag('x', V(x0 + Y77 + X77 / 2, 0), 'n', { a: sa * on('10@y', .3), dy: 52, z: 56 }); k.tag('x + y ≈ 4.1', V((x0 + x1) / 2, y1 * .5), 'w', { a: sa * split, z: 62 }); k.tag('x × y = 1', V((x0 + x1) / 2, y1 * .5), 'w', { k: on('10@multiply', .3), a: sa, dy: 90, z: 62 }); } }
    // the two pieces travel back to the floor and the wall
    if (past('11+.1') && !past('11+1.4')) { const u = eio((t - at('11+.1')) / 1.1), x0 = 2.1; const sg = (A, B_, C_, D_, c) => k.line(V(lerp(A[0], C_[0], u), lerp(A[1], C_[1], u)), V(lerp(B_[0], D_[0], u), lerp(B_[1], D_[1], u)), c, 18); sg([x0, 0], [x0 + Y77, 0], [0, 1], [0, TOP], 'g'); sg([x0 + Y77, 0], [x0 + SS, 0], [1, 0], [FOOT, 0], 'n'); }
    if (past("12@steep")) k.line(V(0, TOP), V(FOOT, 0), 'w', 12, { a: win(k, '12@steep', '12@Add') });
    if (past('12@Add')) { k.line(V(0, 0), V(0, 1), 'w', 18, { k: on('12@Add', .3) }); k.tag('+ 1 m', V(0, .5), 'w', { k: on('12@1', .3), a: 1 - on('13@4.84', .3), dx: -100, z: 56 }); }
    if (past('13@4.84')) { k.dim(V(-.75, 0), V(-.75, TOP), '', 'g', { k: on('13@4.84', .5), w: 10 }); k.tag('4.84 m', V(-.75, TOP * .3), 'g', { k: on('13@4.84', .3), dx: -105, z: 64 }); }
  },
});

// ------------------------------------------------------------------ 22 · one siren for five houses. 1 unit = 1 km. A house at (x, y) on the map stands at (x, 0, -y)
const H22 = [[0, 0], [6, 0], [2, 5], [5, 4], [1, 2]];
F.QQ22 = lesson({
  ...BASE, n: 15, ask: 4, music: 'spy*.55', cy: [860, 970, 625],
  facts: [['2@5', 'houses', '5', 'b'], ['2@one', 'siren', '1', 'g'], ['3@bigger', 'bigger circle', 'costs more', 'r']],
  cast: { w: ['s2 h:curly/brown t:robe/pink l:navy f:brown lash nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 14: 'w:tired+cross+look>cam', 15: 'w:flat+cross+look>cam' },
  work: [['7@shrink', 'shrink until it bumps a house'], ['9@3', '{g|3} on the edge: stuck'], ['10@inside', 'the 2 inside change nothing'], ['12@3', 'middle: {b|3} along, {b|1.7} up']], answer: ['13@3.45', 'radius 3.45 km'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; const flat = texq(60, 60, grid, 3, -.06, -2, 0, { glow: 1, res: 36 }).rx(-PI / 2); s.add(flat);
    const house = i => { const h = G(B(.62, .42, .5, '#e4f1ff', 0, 0, 0), poly([[-.42, 0], [.42, 0], [0, .36]], .56, '#3f86e0', 0, .42, 0), B(.16, .24, .02, '#0a2f68', 0, 0, .26), B(.13, .13, .02, '#ffd45e!', -.2, .18, .26), B(.13, .13, .02, '#ffd45e!', .2, .18, .26)); h.position.set(H22[i][0], 0, -H22[i][1]); h.scale.setScalar(1.3); s.add(h); return h; };
    const houses = N(5, house);
    const siren = G(C(.07, .09, .7, '#cfeaff', 0, 0, 0, 10), C(.26, .08, .3, '#ff6f6f!', 0, .7, 0, 14).rz(PI / 2).at(.12, .85, 0), C(.26, .08, .3, '#ff6f6f!', 0, 0, 0, 14).rz(-PI / 2).at(-.12, .85, 0), S(.12, '#ffffff', 0, .85, 0, 1)); s.add(siren);
    const X = s.my = { sir: w(2, 'siren') - .15 };
    // the circle: [time, centre x, centre y, radius]
    const t7 = w(7, 'shrink') - .1, b1 = w(7, 'bumps'), t8 = w(8, 'slide'), b2 = w(8, 'bumps'), t9 = w(9, 'Keep'), b3 = w(9, '3'), stuck = w(9, 'move') - .1;
    X.b1 = b1; X.b2 = b2; X.b3 = b3;
    const lin = (t, a, b) => cl((t - a) / (b - a));
    X.circle = t => { const d = (cx, cy, i) => Math.hypot(cx - H22[i][0], cy - H22[i][1]);
      if (t < b1) { const u = eio(lin(t, t7, b1)); return [4.3, 3.6, lerp(7.2, d(4.3, 3.6, 0), u)]; }
      if (t < b2) { const u = eio(lin(t, t8, b2)), q = u * 1.3 / 4.3, cx = 4.3 * (1 - q), cy = 3.6 * (1 - q); return [cx, cy, d(cx, cy, 0)]; }
      const u = eio(lin(t, t9, b3)), cy = lerp(3.6 * (1 - 1.3 / 4.3), 1.7, u); return [3, cy, d(3, cy, 0)]; };
    // once it's stuck: three tries at moving it, each one leaves a house out
    const t0 = stuck, D_ = Math.max(.6, (w(10, 'So') - .1 - t0) / 3); X.tries = [[0, [.85, 0]], [1, [-.85, 0]], [2, [0, -.9]]].map(([i, v], j) => ({ i, v, a: t0 + j * D_, b: t0 + (j + 1) * D_ }));
    X.nudge = t => { for (const q of X.tries) if (t >= q.a && t < q.b) { const u = (t - q.a) / (q.b - q.a), e = u < .35 ? eio(u / .35) : u > .7 ? 1 - eio((u - .7) / .3) : 1; return { ...q, e }; } return null; };
    s.sfx.push({ n: 'pop', t: X.sir, g: .4 }, { n: 'slidedown', t: t7, g: .35 }, { n: 'ding', t: b1, g: .3 }, { n: 'ding', t: b2, g: .3 }, { n: 'ding', t: b3, g: .35 }, ...X.tries.map(q => ({ n: 'wrong', t: q.a + .25, g: .25 })));
    const MAP = { at: [3, 0, -2.2], az: 0, el: 60, h: 18.4, fov: 18 }, BIG = { at: [3.7, 0, -2.9], az: 0, el: 66, h: 27, fov: 16 }, MID = { at: [3, 0, -2.2], az: 0, el: 64, h: 18.8, fov: 14 };
    const sign = SIGN('MILLENNIUM', 'One siren for five houses #22');
    orbit(s, [front(s, sign, [3, 1.6, -1], 16, 4, 6), [{ t: 1.05 }, MAP, 1.7], ['7+-.3', BIG, .9], ['8@slide+-.2', MAP, 1.3], ['9', MID, 1], [{ t: w(14, 'Some') - .8 }, { at: [3, 0, -2.2], az: 0, el: 64, h: 19, fov: 14 }, .8]], .2);
    const own = guest(s, 'w', { from: 'right', x: 745, y: 610, h: 215 });
    const frame = G(...[[-.62, .62], [.62, .62]].map(([x]) => B(.12, 1.5, .12, '#e4f1ff', x, .62, .32)), B(1.5, .16, .36, '#e4f1ff', 0, .52, .36), B(1.36, .12, .12, '#e4f1ff', 0, 2.06, .32), B(.3, 1.46, .06, '#3f86e0', -.84, .64, .32).ry(.4), B(.3, 1.46, .06, '#3f86e0', .84, .64, .32).ry(-.4), Q(1.2, 1.5, '#ffcf6a!', 0, 1.35, -.45)); s.add(frame);
    return t => { own(t); frame.visible = s.P.w.root.visible; if (frame.visible) { frame.position.copy(s.P.w.root.position); frame.quaternion.copy(s.P.w.root.quaternion); frame.scale.copy(s.P.w.root.scale); }
      houses.forEach((h, i) => { const u = cl((t - w(2, '5') + .25 - i * .09) / .35); h.visible = t >= 1.05 && true; const hop = t < w(2, '5') + 1 ? .5 * sin(PI * cl((t - w(2, '5') - i * .1) / .35)) : 0; const b = [X.b1, X.b2, X.b3][[0, 1, 2].indexOf(i)]; h.position.y = hop + (b && t > b && t < b + .35 ? .4 * sin(PI * (t - b) / .35) : 0); h.op = i > 2 ? lerp(1, .35, eio((t - w(10, '2') ) / .4)) : 1; });
      const k = back(cl((t - X.sir) / .4)); siren.visible = t >= X.sir; let c = [2.8, 2.2]; if (t >= w(7, 'Start') - .2) { const q = X.circle(t); c = [q[0], q[1]]; const n = X.nudge(t); if (n) c = [c[0] + n.v[0] * n.e, c[1] + n.v[1] * n.e]; } const u7 = eio((t - w(7, 'Start') + .2) / .6), from = [2.8, 2.2]; siren.position.set(lerp(from[0], c[0], u7), 0, -lerp(from[1], c[1], u7)); siren.scale.setScalar(Math.max(.01, 1.35 * k)); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my; const V = (x, y, h = .03) => [x, h, -y];
    const ring = (cx, cy, r, c, lw, a = 1, dash) => { if (a <= 0 || r <= 0) return; g.save(); if (dash) g.setLineDash(dash); k.pts(N(91, i => P(V(cx + r * cos(i / 90 * TAU), cy + r * sin(i / 90 * TAU)))), c, lw, { a, casing: null }); g.restore(); };
    const disc = (cx, cy, r, c, a) => fill(k, N(60, i => V(cx + r * cos(i / 60 * TAU), cy + r * sin(i / 60 * TAU))), c, a);
    const edgeOn = (i, c, a = 1) => { if (a <= 0) return; ring(H22[i][0], H22[i][1], .62, c, 10, a); };
    // the sound spreads out, and a bigger one costs more
    if (past('3@sound') && !past(5)) { const a = 1 - on('3@bigger', .3); for (let i = 0; i < 3; i++) { const u = ((t - at('3@sound')) * .7 - i / 3) % 1; if ((t - at('3@sound')) * .7 > i / 3) ring(2.8, 2.2, .4 + 3.4 * u, 'r', 8, a * (1 - u)); }
      if (past('3@bigger')) { const u = eio((t - at('3@bigger')) / .9), r = lerp(1.6, 3.9, u), a2 = 1 - on(4, .3); disc(2.8, 2.2, r, 'rgba(255,111,111,.18)', a2); ring(2.8, 2.2, r, 'r', 9, a2); k.tag(u < .4 ? '£' : u < .8 ? '££' : '£££', V(2.8 + r * .72, 2.2 - r * .72), 'r', { a: a2, z: 70 }); } }
    if (past('4@smallest') && !past(6)) { const a = on('4@smallest', .3) * (1 - on(6, .3)), r = 3.7 + .5 * sin((t - at('4@smallest')) * 2.6); ring(2.8, 2.2, r, 'g', 9, a, [28, 20]); k.tag('?', V(2.8, 2.2), 'g', { a, dy: -170, z: 100, plain: 1 }); }
    // the obvious spot: the middle of everything
    if (past('6@middle') && !past(7)) { const a = 1 - on(7, .3); ring(2.8, 2.2, 3.88 * eo(on('6@middle', .6)), 's', 8, a); const p = V(2.8, 2.2), q = V(6, 0); k.line(p, q, 's', 8, { k: on('6@everything', .5), a }); k.tag('3.9 km', V(4.6, .9), 's', { k: on('6@everything', .3), a, dx: -40, dy: 66, z: 54 }); if (past("6@not")) { const c = P(p); k.cross(c[0] + 85, c[1] - 70, 30, 'r', on('6@not', .4)); k.tag('not the best', V(2.8, 2.2), 'r', { k: on('6@best', .3), a, dy: -150, z: 54 }); } }
    if (!past('7@Start+-.2')) return;
    const c = X.circle(t), n = X.nudge(t), cx = c[0] + (n ? n.v[0] * n.e : 0), cy = c[1] + (n ? n.v[1] * n.e : 0), r = c[2];
    const a = on('7@Start+-.2', .3); disc(cx, cy, r, 'rgba(143,227,255,.14)', a); ring(cx, cy, r, 'b', 10, a);
    // houses on the edge light up as the circle bumps into them
    [X.b1, X.b2, X.b3].forEach((b, i) => { if (t < b) return; const lost = n && n.i === i && n.e > .3; edgeOn(i, lost ? 'r' : 'g', t < at(11) ? 1 : 1); const p = P(V(...H22[i], .3)), q = (t - b) / .6; if (q < 1) { g.save(); g.globalAlpha *= 1 - q; g.strokeStyle = k.C('g'); g.lineWidth = 9; g.beginPath(); g.arc(p[0], p[1], 40 + 110 * q, 0, TAU); g.stroke(); g.restore(); } if (lost) { k.tag('left out!', V(H22[i][0], H22[i][1]), 'r', { dy: i === 2 ? 92 : -112, dx: i === 0 ? 40 : i === 1 ? -40 : 0, z: 56 }); } });
    if (past('9@stuck') && !past('9@move')) k.tag('stuck', V(cx, cy), 'g', { k: on('9@stuck', .3), dy: -130, z: 68 });
    // the 2 inside
    if (past('10@inside') && !past(11)) for (const i of [3, 4]) k.tag('inside', V(...H22[i]), 's', { k: on('10@inside', .3), a: 1 - on(11, .3), dy: 76, z: 48 });
    if (past('10@edge') && !past('10@other')) for (const i of [0, 1, 2]) ring(H22[i][0], H22[i][1], .8, 'w', 7, on('10@edge', .2) * (1 - on('10@other', .3)));
    // the same distance to all three
    if (past('11@these')) for (const i of [0, 1, 2]) { const w0 = i === 0 ? '11@these' : i === 1 ? '11@middle' : '11@same'; k.line(V(3, 1.7), V(...H22[i]), past('12@3.45') ? 'g' : 'w', 9, { k: on(w0, .45) }); }
    if (past('11@distance')) for (const i of [0, 1, 2]) { const m = [(3 + H22[i][0]) / 2, (1.7 + H22[i][1]) / 2], h = P(V(3, 1.7)), e = P(V(...H22[i])), q = P(V(...m)), L = Math.hypot(e[0] - h[0], e[1] - h[1]) || 1, nx = -(e[1] - h[1]) / L * 22, ny = (e[0] - h[0]) / L * 22; k.seg(q[0] - nx, q[1] - ny, q[0] + nx, q[1] + ny, 'w', 9, { a: on('11@distance', .3) * (1 - on('12@3.45', .3)) }); }
    // 3 along, 1.7 up
    if (past('12@3')) { const a = 1 - on('12@3.45', .3); k.line(V(0, 0), V(3, 0), 'n', 13, { k: on('12@3', .5), a }); k.tag('3 along', V(1.5, 0), 'n', { k: on('12@along', .3), a, dy: 54, z: 56 }); k.line(V(3, 0), V(3, 1.7), 'n', 13, { k: on('12@1.7', .5), a }); k.tag('1.7 up', V(3, .85), 'n', { k: on('12@up', .3), a, dx: 112, z: 56 }); }
    if (past('12@3.45')) for (const [i, dx, dy] of [[0, -20, 46], [1, 20, 46], [2, -104, 0]]) k.tag('3.45', V((3 + H22[i][0]) / 2, (1.7 + H22[i][1]) / 2), 'g', { k: on('12@3.45', .3), dx, dy, z: 56 });
    if (past('13@circle')) { const u = (t - at('13@circle')) / .8; ring(3, 1.7, 3.45, 'g', u < 1 ? 10 + 14 * sin(PI * u) : 12); k.tag('3.45 km', V(3 + 3.45 * .72, 1.7 + 3.45 * .72), 'g', { k: on('13@3.45', .3), z: 64 }); }
  },
});

// ------------------------------------------------------------------ 374 · fifty one dents. 4 units = 1 m, so the bonnet is 4 × 4 and one of the 25 squares is .8
const CELL = .8, FULL3 = [3, 2], cellAt = (i, j) => [-2 + (i + .5) * CELL, -2 + (j + .5) * CELL];
const DENTS = (() => { const r = rng('hail374'), L = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const [x, z] = cellAt(i, j), three = i === FULL3[0] && j === FULL3[1]; const off = three ? [[-.22, -.19], [.21, -.08], [-.04, .22]] : (() => { const a = r() * TAU, d = .14 + r() * .1; return [[d * cos(a), d * sin(a)], [-d * cos(a) + (r() - .5) * .12, -d * sin(a) + (r() - .5) * .12]]; })(); off.forEach(([a, b], n) => L.push({ x: x + a, z: z + b, i, j, n, h: r() })); } return L; })();
F.QQ374 = lesson({
  ...BASE, n: 15, ask: 4, music: 'heist*.5', cy: [810, 920, 660],
  facts: [['2@1', 'bonnet', '1 m', 'b'], ['2@51', 'dents', '51', 'r'], ['3@seventh', 'cup', '1/7 m', 'g']],
  cast: { o: ['s2 h:side/white t:puffer/green l:grey f:brown hat:cap/char g:round mo:white nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 14: 'o:flat+hold+look>cam', 15: 'o:nerv+hold+look>cam' },
  work: [['7@25', '25 squares, each {b|20 cm} wide'], ['8@50', '2 in every square = {g|50}', '9@51', ',  but {r|51}'], ['9@3', 'so one square has {r|3}'], ['10@14.1', 'corner {b|14.1 cm}', '11@14.3', ',  cup {g|14.3 cm}']], answer: ['13@yes', 'yes, every time'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; s.add(texq(80, 80, grid, 0, -1.7, -3, 0, { glow: 1, res: 28 }).rx(-PI / 2));
    // the car, seen from above. Bonnet at the front, towards us
    const loop = (pts, y, r = .035) => pts.map((p, i) => edge([p[0], y, p[1]], [pts[(i + 1) % pts.length][0], y, pts[(i + 1) % pts.length][1]], r));
    const car = G(R(5.1, 1, 11.4, '#14509f', 0, -1.05, -2.9, .45), B(4, .04, 4, '#2367bd', 0, -.05, 0), ...loop([[-2, -2], [2, -2], [2, 2], [-2, 2]], .0), ...loop([[-2.3, -4], [2.3, -4], [2, -2.35], [-2, -2.35]], .0, .03), R(3.9, .7, 2.6, '#1a58aa', 0, -.3, -5.3, .2), ...loop([[-1.8, -6.4], [1.8, -6.4], [1.8, -4.2], [-1.8, -4.2]], .41, .025), ...loop([[-2, -8.3], [2, -8.3], [2.15, -6.9], [-2.15, -6.9]], .0, .03),
      ...[-1, 1].flatMap(q => [R(.55, .9, 1.9, '#0a1f48', q * 2.6, -1.4, .2, .2), R(.55, .9, 1.9, '#0a1f48', q * 2.6, -1.4, -6.6, .2), R(.75, .3, .45, '#2367bd', q * 2.9, -.3, -2.6, .1), R(1.1, .25, .3, '#fff0c4!', q * 1.5, -.35, 2.75, .08), R(.9, .2, .2, '#ff6f6f!', q * 1.6, -.3, -8.55, .06)]), R(1.6, .2, .2, '#0a2f68', 0, -.45, 2.8, .05)); s.add(car);
    const dents = DENTS.map(d => { const m = G(D(.085, '#06183c!', 0, 0, 0, 14).rx(-PI / 2), T(.092, .017, '#e4f1ff!', 0, .004, 0, 16).rx(PI / 2)); m.position.set(d.x, .012, d.z); s.add(m); return m; });
    const stones = DENTS.map(d => { const m = S(.11, '#e4f1ff', 0, 0, 0, 1); s.add(m); return m; });
    const X = s.my = { hail: w(2, 'Hailstones') - .1, lift: w(10, 'Now') - .1, back: w(12, 'put') - .2 };
    const tH = d => X.hail + d.h * 1.3; X.tH = tH;
    // the repair cup
    const cup = G(T(4 / 7, .05, '#ffd45e!', 0, .04, 0, 48).rx(PI / 2), D(4 / 7, '#ffd45e!', 0, .02, 0, 40).rx(-PI / 2), C(.14, .18, .18, '#e4f1ff', 0, .02, 0, 16), C(.06, .06, .26, '#e4f1ff', 0, .18, 0, 10), S(.12, '#ffd45e!', 0, .48, 0, 1)); cup.children[1].op = .3; s.add(cup);
    // where the lifted square is
    const [hx, hz] = cellAt(...FULL3); X.lifted = t => { const u = eio((t - X.lift) / .9) * (1 - eio((t - X.back) / .8)); return { u, x: lerp(hx, 0, u), y: lerp(.02, 1.5, u), z: lerp(hz, .15, u), sc: lerp(1, 3.5, u) }; };
    const tile = G(B(CELL, .02, CELL, '#2f7ad8', 0, -.02, 0), ...[[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].map(([a, b, c, d]) => edge([a * .4, .004, b * .4], [c * .4, .004, d * .4], .007))); s.add(tile);
    s.sfx.push(...N(8, i => ({ n: 'thud', t: X.hail + .15 + i * .17, g: .22 })), { n: 'swish', t: w(7, 'cut'), g: .4 }, { n: 'slideup', t: X.lift, g: .35 }, { n: 'slidedown', t: X.back, g: .35 }, { n: 'thud', t: w(12, "you've") - .15, g: .4 });
    const CAR = { at: [0, 0, -2.6], az: 0, el: 66, h: 21, fov: 18 }, BON = { at: [0, 0, 0], az: 0, el: 72, h: 11.4, fov: 16 }, WIDE = { at: [0, 0, 0], az: 0, el: 74, h: 14.2, fov: 14 };
    const sign = SIGN('QRT', 'Fifty one dents #374');
    orbit(s, [front(s, sign, [0, 2, -1], 14, 8, 7), [{ t: 1.05 }, CAR, 1.7], ['2@bonnet+-.2', BON, 1], ['6', WIDE, 1], [{ t: w(14, 'only') - .8 }, { at: [0, 0, -1.2], az: 0, el: 66, h: 15, fov: 16 }, .8]], .2);
    const own = guest(s, 'o', { from: 'right', x: 760, y: 630, h: 225, roll: -.03 });
    const milk = G(R(.2, .34, .2, '#ffffff!', 0, 0, 0, .05), C(.055, .08, .08, '#ffffff!', 0, .34, 0, 10), C(.06, .06, .05, '#3f86e0!', 0, .42, 0, 10), texq(.17, .13, (g, W, H) => { g.fillStyle = '#0a2f68'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = `${H * .6}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MILK', W / 2, H * .55); }, 0, .16, .103, 0, { glow: 1, res: 900 })).at(0, .62, .42).sc(1.25); s.P.o.root.add(milk);
    return t => { own(t);
      DENTS.forEach((d, i) => { const a = tH(d), u = (t - a) / .3; stones[i].visible = u > 0 && u < 1.5; if (stones[i].visible) { const v = u < 1 ? 1 - u * u : 0; stones[i].position.set(d.x + (u > 1 ? (u - 1) * .5 : 0), .12 + 3.2 * v + (u > 1 ? .5 * sin(PI * (u - 1) / .5) : 0), d.z); stones[i].scale.setScalar(u > 1 ? Math.max(.01, 1 - (u - 1) * 2) : 1); }
        const hidden = eio((t - w(6, "don't")) / .4) * (1 - eio((t - w(8, 'put') + .1) / .4)), three = d.i === FULL3[0] && d.j === FULL3[1], L = X.lifted(t), lifting = three && t > X.lift - .05;
        const m = dents[i]; m.visible = u >= 1 && hidden < .95; m.op = 1 - hidden; const counted = !three && t > lerp(w(8, 'dents'), w(8, "that's"), (d.j * 5 + d.i) / 25); if (counted) m.op *= lerp(.14, 1, eio((t - X.back) / .6)); if (lifting) { m.position.set(L.x + (d.x - hx) * L.sc, L.y + .012 * L.sc, L.z + (d.z - hz) * L.sc); m.scale.setScalar(lerp(1, 2.2, L.u)); } else { m.position.set(d.x, .012, d.z); m.scale.setScalar(1); m.op *= 1 - .7 * eio((t - X.lift) / .5) * (1 - eio((t - X.back) / .6)); } });
      const L = X.lifted(t); tile.visible = t > X.lift - .05; tile.position.set(L.x, L.y, L.z); tile.scale.setScalar(L.sc);
      // the cup: shown, tried, then put over the square with 3
      const c0 = w(3, 'round') - .25, c1 = w(12, 'put'), c2 = w(12, "you've"); cup.visible = (t > c0 && t < w(6, 'You') + .2) || t > c1; if (t > c1) { const u = eio((t - c1 - .2) / Math.max(.3, c2 - c1 - .3)); cup.position.set(lerp(3.4, hx, u), lerp(2, .03, u), lerp(1.4, hz, u)); } else { const u = eio((t - c0) / .7), sw = eio((t - w(4, 'cover') + .2) / 1.4); cup.position.set(lerp(3.6, .9, u) - 1.9 * sw, lerp(1.5, .05, u), lerp(1.8, .9, u) - 1.1 * sw); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my; const V = (x, z, y = .03) => [x, y, z]; const [hx, hz] = cellAt(...FULL3);
    const ring = (cx, cy, cz, r, c, lw, q = 1, a = 1, dash) => { if (a <= 0 || q <= 0) return; g.save(); if (dash) g.setLineDash(dash); k.pts(N(Math.max(2, Math.round(72 * q)) + 1, i => P([cx + r * cos(i / 72 * TAU - .7), cy, cz + r * sin(i / 72 * TAU - .7)])), c, lw, { a, casing: null }); g.restore(); };
    k.dim(V(-2, 2.35), V(2, 2.35), '1 m', 'b', { k: on('2@1', .5), a: 1 - on(4, .3), dy: 48, z: 54 }); k.dim(V(2.4, 2), V(2.4, -2), '1 m', 'b', { k: on('2@side', .4), a: 1 - on('2@51', .3), dx: 66, z: 54 });
    if (past('2@51') && !past(3)) k.tag('51 dents', V(0, -2), 'r', { k: on('2@51', .3), a: 1 - on(3, .3), dy: -60, z: 66 });
    if (past('3@seventh') && !past(4)) { const x = .9, z = .9; k.line(V(x, z, .1), V(x + 4 / 7, z, .1), 'w', 10, { k: on('3@seventh', .4), a: 1 - on(4, .3) }); k.tag('1/7 m', V(x + 4 / 7, z, .1), 'g', { k: on('3@seventh', .3), a: 1 - on(4, .3), dx: 110, z: 58 }); }
    if (past('4@3') && !past(6)) k.tag('3 in one go?', V(0, -2), 'g', { k: on('4@3', .3), a: 1 - on(6, .3), dy: -60, z: 62 });
    // nobody knows where they are
    if (past("6@don't") && !past('7@cut')) N(8, i => k.tag('?', V([-1.3, .2, 1.4, -.5, 1, -1.4, .4, 1.5][i], [-1.2, -.4, -1.4, .4, .7, 1.3, 1.5, .2][i]), 'g', { k: on({ t: at("6@don't") + .15 + i * .1 }, .3), a: 1 - on('7@cut', .3), z: 74, plain: 1 }));
    // the grid: 25 squares
    const ga = (1 - .75 * on('10@Now', .5) * (1 - on('12@put', .6)));
    for (let i = 1; i < 5; i++) { const v = -2 + i * CELL; k.line(V(v, -2), V(v, 2), 'w', 6, { k: on({ t: at('7@cut') + i * .12 }, .4), a: ga }); k.line(V(-2, v), V(2, v), 'w', 6, { k: on({ t: at('7@cut') + .5 + i * .12 }, .4), a: ga }); }
    if (past('7@5')) { const a = 1 - on(8, .3); k.dim(V(-2, -2.28), V(2, -2.28), '5', 'g', { k: on('7@5', .4), a, dy: -48, z: 60 }); k.dim(V(2.3, 2), V(2.3, -2), '5', 'g', { k: on('7@by', .4), a, dx: 48, z: 60 }); }
    if (past('7@20')) { const [x, z] = cellAt(0, 4); k.dim(V(x - .68, z - .4), V(x - .68, z + .4), '20 cm', 'b', { k: on('7@20', .4), a: 1 - on(8, .3), dx: -100, z: 56 }); fill(k, [V(x - .4, z - .4), V(x + .4, z - .4), V(x + .4, z + .4), V(x - .4, z + .4)], 'rgba(143,227,255,.5)', on('7@20', .3) * (1 - on(8, .3))); }
    // fill every square with 2, counting up. Then the 51st
    const t0 = at('8@dents'), t1 = at("8@that's"), lift = on('10@Now', .4), ret = past('12@put');
    if (past('8@dents')) { let total = 0; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const n = j * 5 + i, a = lerp(t0, t1, n / 25), [x, z] = cellAt(i, j), three = i === FULL3[0] && j === FULL3[1]; if (t < a) continue; total += 2; const full = three && past('9@51'); const al = (1 - lift) * (past('9@3') && !three ? .4 : 1); fill(k, [V(x - .38, z - .38), V(x + .38, z - .38), V(x + .38, z + .38), V(x - .38, z + .38)], full ? 'rgba(255,111,111,.55)' : 'rgba(255,212,94,.22)', al); k.tag(full ? '3' : '2', V(x, z), full ? 'r' : 'g', { k: cl((t - (full ? at('9@51') : a)) / .25), a: al, z: full ? 78 : 66, plain: 1 }); }
      const a5 = 1 - on(10, .3); k.tag(past('9@51') ? '51 dents' : past('8@50') ? 'only 50' : `${total}`, V(0, -2), past('9@51') ? 'r' : 'g', { a: a5, dy: -62, z: 68 }); }
    // the square with 3, lifted out big
    const L = X.lifted(t); if (L.u > .5) { const q = cl((L.u - .5) * 2), h = .4 * L.sc, y = L.y + .03, C_ = [L.x, y, L.z], corner = [L.x + h, y, L.z - h];
      k.line(C_, corner, 'b', 11, { k: on('10@From', .5), a: q }); { const p = P(C_); k.disc('', p[0], p[1], 13, 'w', { k: on('10@middle', .2), a: q }); }
      k.tag('14.1 cm', corner, 'b', { k: on('10@14.1', .3), a: q, dx: 125, dy: -10, z: 62 });
      const R_ = h * Math.SQRT2 * 14.3 / 14.142; if (past('11')) { fill(k, N(60, i => [L.x + R_ * cos(i / 60 * TAU), y, L.z + R_ * sin(i / 60 * TAU)]), 'rgba(255,212,94,.16)', q * on('11@So', .4)); ring(L.x, y, L.z, R_, 'g', 10, on('11', .9), q); const e = [L.x - R_ * Math.SQRT1_2, y, L.z + R_ * Math.SQRT1_2]; k.line(C_, e, 'g', 11, { k: on('11@seventh', .5), a: q }); k.tag('14.3 cm', e, 'g', { k: on('11@14.3', .3), a: q, dx: -110, dy: 30, z: 62 }); }
      if (past("10@cover") && !past('10@From')) ring(L.x, y, L.z, h * 1.42, 'g', 8, 1, q * (1 - on('10@From', .3)), [24, 18]); }
    // back in place, under the cup
    if (ret && past("12@you've")) { for (const d of DENTS) if (d.i === FULL3[0] && d.j === FULL3[1]) ring(d.x, .05, d.z, .14, 'r', 8, 1, on("12@you've", .2)); k.tag('3 under the cup', V(hx, hz), 'g', { k: on('12@3', .3), a: 1 - on(14, .3), dy: -150, dx: -60, z: 62 }); }
  },
});

// ------------------------------------------------------------------ 279 · forty boxes. 1 unit = 1 box. The corner is at 0, 0. Box [i, j, l] sits i along the right wall, j along the left one, on level l
F.QQ279 = lesson({
  ...BASE, n: 15, ask: 4, music: 'lofi*.55', cy: [860, 975, 660], feats: ['Quant puzzles', 'Logic games', 'Interview questions'],
  facts: [['2@40', 'boxes', '40', 'b'], ['3@4', 'to hold one up', 'all 4 sides touching', 'g']],
  cast: { l: ['s2 h:mop/ginger t:hoodie/green l:navy f:brown beard:ginger nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 14: 'l:nerv+pointL+look>cam', 15: 'l:sad+pointL+look>cam' },
  work: [['7@3', '1 on top needs {g|3} on the floor'], ['9@15', 'floor {g|15}, then 10, 6, 3, 1'], ['10@35', '35 boxes, {r|5} left over'], ['12@6', '3 more: room for 1 + 2 + 3 = {n|6}']], answer: ['13@18', '18 on the floor'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; s.add(texq(70, 70, grid, -6, 4, -6, PI / 4, { glow: 1, res: 32 }));
    const WH = 5.7, WL = 6.6; s.add(B(WL, .2, WL, '#0f3f8a', WL / 2, -.2, WL / 2), B(.2, WH + .2, WL, '#12479a', -.1, -.2, WL / 2), B(WL + .2, WH + .2, .2, '#1650a8', WL / 2 - .1, -.2, -.1), edge([0, 0, 0], [0, WH, 0], .025), edge([0, WH, 0], [WL, WH, 0]), edge([0, WH, 0], [0, WH, WL]), edge([0, 0, 0], [WL, 0, 0]), edge([0, 0, 0], [0, 0, WL]), edge([0, 0, WL], [WL, 0, WL]), edge([WL, 0, 0], [WL, 0, WL]));
    const cube = (c, lc) => { const h = .485, m = G(B(.97, .97, .97, c, 0, 0, 0)); const P_ = []; for (const x of [-h, h]) for (const y of [0, .97]) for (const z of [-h, h]) P_.push([x, y, z]); for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) if (P_[a].filter((v, i) => v !== P_[b][i]).length === 1) m.add(edge(P_[a], P_[b], .018, lc)); s.add(m); return m; };
    const gold = () => cube('#d8a24c', '#fff0c4!'), blue = () => cube('#4f9be6', '#e4f1ff!');
    const at3 = ([i, j, l]) => [i + .5, l, j + .5];
    // every box has a list of moves: [time, to, seconds, arc]. It comes down from the top the first time, and goes back up when it leaves
    const boxes = []; const box = (mk, mv) => { const m = mk(); boxes.push({ m, mv }); return m; };
    const sky = p => [p[0], p[1] + 9, p[2]];
    const drop = (t, c, d = .4) => [t, at3(c), d, 0], leave = (t, c) => [t, sky(at3(c)), .5, 0];
    // line 2: all 40 arrive
    const t2 = w(2, '40') - .3; N(40, n => { const c = [n % 5, Math.floor(n / 5) % 8, 0], cc = [c[0] * 1.02, c[1] * .82, 0]; const tt = t2 + (n % 8) * .09 + Math.floor(n / 8) * .05; box(gold, [[tt - .01, sky(at3(cc)), .01, 0], drop(tt, cc, .35), leave(w(3) - .45 + (n % 7) * .03, cc)]); });
    // line 3 and 6: the rule, on one box in the corner
    const corner = box(gold, [drop(w(3, 'put') - .3, [0, 0, 0])]);
    const n1 = box(gold, [drop(w(3, 'sides') - .45, [1, 0, 0]), leave(w(6, 'So') - .2, [1, 0, 0]), drop(w(7, '2') - .15, [1, 0, 0])]);
    const n2 = box(gold, [drop(w(3, 'sides') - .15, [0, 1, 0]), leave(w(6, 'So') - .2, [0, 1, 0]), drop(w(7, '2') + .2, [0, 1, 0])]);
    box(blue, [drop(w(3, 'sides') + .45, [0, 0, 1]), leave(w(6, 'So') - .35, [0, 0, 1]), [w(6, 'boxed') - .35, [.5, 1.75, .5], .4, 0], leave(w(6, 'hold'), [0, 0, 1]), drop(w(7, '1#2') - .2, [0, 0, 1])]);
    // line 8 and 9: longer rows, more levels
    const rows = { 2: w(8, 'longer') - .2, 3: w(9, '3') - .2, 4: w(9, '4') - .2 }, tLev = [0, 0, 0];
    const r3 = w(8, 'whole') - .5;
    [[2, 0], [1, 1], [0, 2]].forEach((c, n) => box(gold, [drop(r3 + n * .1, [...c, 0])]));
    [[1, 0], [0, 1]].forEach((c, n) => box(blue, [drop(w(8, 'up') - .15 + n * .08, [...c, 1])])); box(blue, [drop(w(8, 'level') - .05, [0, 0, 2])]);
    N(4, n => box(gold, [drop(w(9, '4') - .25 + n * .06, [3 - n, n, 0])])); N(5, n => box(gold, [drop(w(9, '5#2') - .2 + n * .05, [4 - n, n, 0])]));
    const up = (l, tt, skip) => { for (let i = 0; i <= 4 - l; i++) for (let j = 0; i + j <= 4 - l; j++) if (i + j > skip) box(blue, [drop(tt + (i + j) * .04 + i * .02, [i, j, l])]); };
    up(1, w(9, '10') - .25, 1); up(2, w(9, '6') - .25, 0); up(3, w(9, '3#2') - .25, -1); up(4, w(9, '1#2') - .25, -1);
    // line 10: the 5 left over wait out in front, then walk in one at a time
    const wait = n => [5.9 - n * 1.05, 0, 2.3 + n * 1.05];
    const EX = [[[0, 5, 0], w(11, '1') - .15, gold], [[1, 4, 0], w(11, 'another') - .1, gold], [[0, 4, 1], w(11, '1#2') - .1, blue], [[2, 3, 0], w(12, '3') - .9, gold], [[1, 3, 1], w(12, '2') - .15, blue]];
    EX.forEach(([c, tt, mk], n) => box(mk, [[w(10, '5') - .5 + n * .08 - .01, sky(wait(n)), .01, 0], [w(10, '5') - .5 + n * .1, wait(n), .4, 0], [tt, at3(c), .55, 1.6]]));
    const X = s.my = { EX, boxes };
    s.sfx.push({ n: 'thud', t: t2 + .4, g: .3 }, { n: 'thud', t: w(3, 'put') + .1, g: .35 }, { n: 'wrong', t: w(6, 'boxed') + .1, g: .3 }, { n: 'thud', t: r3 + .4, g: .3 }, { n: 'thud', t: w(9, '5#2') + .1, g: .3 }, ...EX.map(([, tt]) => ({ n: 'pop', t: tt + .5, g: .3 })));
    const ISO = { at: [1.7, 1.0, 1.7], az: 45, el: 30, h: 22, fov: 14 }, NEAR = { at: [1.1, .7, 1.1], az: 45, el: 33, h: 12.5, fov: 14 };
    const sign = SIGN('CITADEL SECURITIES', 'Forty boxes in a corner #279');
    orbit(s, [front(s, sign, [1.5, 2, 1.5], 45, 5.5, 7), [{ t: 1.05 }, ISO, 1.7], ['3', NEAR, .9], ['4+-.2', ISO, 1], ['6', NEAR, 1], ['8@longer+-.3', ISO, 1], ['9+-.2', { ...ISO, at: [ISO.at[0], ISO.at[1] + .55, ISO.at[2]], h: ISO.h * 1.17 }, 1.2], [{ t: w(14, 'light') - .9 }, { at: [1.7, 1.0, 1.7], az: 45, el: 30, h: 22, fov: 14 }, .7]], .15);
    const own = guest(s, 'l', { from: 'right', x: 810, y: 660, h: 220, roll: -.02 });
    return t => { own(t); for (const { m, mv } of boxes) { if (t < mv[0][0]) { m.visible = false; continue; } let p = mv[0][1]; for (let i = 0; i < mv.length; i++) { const [a, to, d, arc] = mv[i]; if (t < a) break; const from = i ? mv[i - 1][1] : sky(to), u = eio((t - a) / d); p = [lerp(from[0], to[0], u), lerp(from[1], to[1], u) + arc * sin(PI * u), lerp(from[2], to[2], u)]; } m.visible = p[1] < 8; m.position.set(...p); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, X = s.my;
    const face = (L, c, a, st) => { if (a <= 0) return; fill(k, L, c, a); k.pts([...L, L[0]].map(P), st, 9, { a }); };
    if (past('2@40') && !past(3)) k.tag('40 boxes', [0, 3, 0], 'b', { k: on('2@40', .3), a: 1 - on(3, .3), z: 70 });
    // the rule: the 4 sides of the bottom box light up one at a time: 2 walls, then 2 boxes
    if (past('3@4') && !past(4)) { const a = 1 - on(4, .3); const top = [[.03, 1.0, .03], [.97, 1.0, .03], [.97, 1.0, .97], [.03, 1.0, .97]]; [[0, 3], [0, 1], [1, 2], [3, 2]].forEach(([p, q], n) => k.line(top[p], top[q], n < 2 ? 'n' : 'g', 18, { k: on({ t: at('3@4') + n * .25 }, .25), a }));
      k.tag('wall', [0, 2.2, 1.2], 'n', { k: on('3@wall', .3), a, z: 52, dx: -40 }); k.tag('wall', [1.3, 2.2, 0], 'n', { k: on('3@wall', .3), a, z: 52, dx: 40 }); k.tag('box', [2, 0, 1], 'g', { k: on('3@box#2', .3), a, z: 52, dy: 50 }); k.tag('box', [1, 0, 2], 'g', { k: on('3@box#2', .3), a, z: 52, dy: 50 }); }
    if (past('4@floor') && !past(6)) { const a = 1 - on(6, .3); face([[0, .02, 0], [6, .02, 0], [6, .02, 1], [1, .02, 6], [0, .02, 6]], 'rgba(255,212,94,.22)', a * on('4@floor', .3), 'g'); k.tag('? on the floor', [2, .1, 2], 'g', { k: on('4@floor', .3), a, z: 68 }); }
    // open sides: it can't hold anything
    if (past('6@boxed') && !past(7)) { const a = 1 - on(7, .3); face([[.99, .03, .03], [.99, .03, .97], [.99, .95, .97], [.99, .95, .03]], 'rgba(255,111,111,.55)', a * on('6@boxed', .3), 'r'); face([[.03, .03, .99], [.97, .03, .99], [.97, .95, .99], [.03, .95, .99]], 'rgba(255,111,111,.55)', a * on('6@boxed', .3), 'r'); const p = P([.5, 2.3, .5]); k.cross(p[0] + 165, p[1] + 55, 34, 'r', on('6@boxed+.2', .35) * a, 16); k.tag('2 sides open', [1, 0, 1], 'r', { k: on('6@boxed', .3), a, dy: 70, z: 54 }); }
    if (past('7@3') && !past(8)) k.tag('3 floor + 1 top', [1, 0, 1], 'g', { k: on('7@3', .3), a: 1 - on(8, .3), dy: 80, z: 62 });
    if (past('8@level') && !past(9)) k.tag('3 levels', [0, 2.5, 0], 'b', { k: on('8@level', .3), a: 1 - on(9, .3), dx: 215, z: 62 });
    // 5 rows along the floor
    for (let n = 1; n <= 5; n++) { const wd = n === 1 ? '9@1' : n === 5 ? '9@5#2' : `9@${n}`; if (past(wd) && !past('9@So')) { const a = 1 - on('9@So', .3), now = n === 5 || !past(n === 4 ? '9@5#2' : `9@${n + 1}`); k.tag(`${n}`, [n - .4, 0, .2 + .0], 'g', { k: on(wd, .25), a: a * (now ? 1 : .8), dx: 58, dy: 66, z: now ? 66 : 52 }); } }
    // one number for each level, beside its right hand end
    const LV = [['9@15', '15'], ['9@10', '10'], ['9@6', '6'], ['9@3#2', '3'], ['9@1#2', '1']];
    LV.forEach(([wd, tx], l) => { if (past(wd) && !past('11')) k.tag(tx, l === 4 ? [0, 4.3, 0] : [5 - l, l + .5, 0], l ? 'b' : 'g', { k: on(wd, .3), a: 1 - on('11', .3), dx: l === 4 ? -125 : 72, dy: l === 4 ? 45 : 0, z: 62 }); });
    if (past('10@35') && !past('11')) k.tag('35', [0, 2.6, 3.6], 'w', { k: on('10@35', .3), a: 1 - on('11', .3), dx: -60, dy: -30, z: 84 });
    if (past('10@5') && !past('11')) k.tag('5 left over', [3.9, 0, 4.5], 'r', { k: on('10@5', .3), a: 1 - on('11', .3), dy: 72, z: 62 });
    // the extras, one group at a time
    const EX = X.EX; if (past('11')) k.tag(past('12@3') ? '+3 floor' : past('11@another') ? '+2 floor' : past('11@1') ? '+1 floor' : '', [1.8, 0, 4.4], 'g', { k: on('11@1+.2', .3), a: 1 - on(13, .3), dy: 90, dx: 40, z: 60 });
    const cnt = (wd, tx, c, p, dx) => { if (past(wd)) k.tag(tx, p, c, { k: on(wd, .25), a: 1 - on('12@6', .3), dx, z: 60 }); };
    if (!past('11@another')) cnt("11@That's+-.2", 'nothing on top', 'r', [.5, 2.2, 5.5], 170);
    if (past('11@2') && !past('12')) k.tag('+2 boxes', [.5, 2.8, 4.5], 'n', { k: on('11@2', .3), a: 1 - on(12, .3), z: 62 });
    if (past('12@3') && !past(13)) { const G_ = [0, 3, 2], a = 1 - on(13, .3); if (past('12@1')) { const c = [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]; for (let e = 0; e < 4; e++) k.line([c[e][0], 3, 3 + c[e][2]], [c[(e + 1) % 4][0], 3, 3 + c[(e + 1) % 4][2]], 'n', 7, { a: a * on('12@3#2', .3), dash: [14, 12] }); }
      [['12@1', '1', [2.5, 1.1, 3.5]], ['12@2', '2', [1.5, 2.1, 3.5]], ['12@3#2', '3', [.5, 3.1, 3.5]]].forEach(([wd, tx, p]) => { if (past(wd)) k.tag(tx, p, 'n', { k: on(wd, .25), a, z: 62, dy: -20 }); });
      if (past('12@6')) k.tag('room for 6', [.5, 2.4, 4.6], 'n', { k: on('12@6', .3), a, dx: -90, dy: -14, z: 54 }); }
    if (past('13@15')) { const T_ = []; for (let i = 0; i <= 5; i++) for (let j = 0; i + j <= 5; j++) { if (i + j === 5 && i > 2) continue; T_.push([i, j]); } T_.forEach(([i, j]) => { const ex = i + j === 5, a = ex ? on('13@3', .3) : on('13@15', .3); if (a > 0) face([[i + .1, .99, j + .1], [i + .9, .99, j + .1], [i + .9, .99, j + .9], [i + .1, .99, j + .9]], ex ? 'rgba(111,230,166,.0)' : 'rgba(0,0,0,0)', 0, 'g'); });
      // the floor plan, lifted out above the stack
      const Y = 0; const cell = (i, j, c, a) => { const x = 3.1 + i * .0; }; k.tag(past('13@18') ? '15 + 3 = 18' : past('13@3') ? '15 + 3' : '15', [2.5, 0, 2.5], 'g', { k: on('13@15', .3), dy: 120, z: 76 }); }
  },
  over(k) {
    // where the switch is: flat on the wall, behind all of it
    const { s, past, on, P } = k; if (!past(14)) return; const c = [[.02, 1.2, 1.1], [.02, 1.2, 1.7], [.02, 1.9, 1.7], [.02, 1.9, 1.1]]; const p = P([.02, 1.55, 1.4]), g = k.g, a = on('14@switch', .3); if (a <= 0) return; g.save(); g.globalAlpha *= a; g.setLineDash([14, 10]); g.strokeStyle = '#ffd45e'; g.lineWidth = 8; g.strokeRect(p[0] - 42, p[1] - 55, 84, 110); g.setLineDash([]); g.fillStyle = '#ffd45e'; g.fillRect(p[0] - 11, p[1] - 26, 22, 52); g.restore(); k.tag('switch', [.02, 1.55, 1.4], 'g', { k: a, dy: -100, z: 54 });
  },
});
export default F;
