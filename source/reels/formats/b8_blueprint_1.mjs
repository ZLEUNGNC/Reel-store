// Blueprint, batch b8: the coin on the tiles (QQ527). A bathroom floor drawn as a plan, seen from above. 1 scene unit = 1 cm. Header as in b7_blueprint_1.mjs. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE } from '../../core/base2.mjs';
import { lesson, orbit, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LN = '#cfeaff!', LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const edge = (a, b, r = .02, c = LN) => rod(a, b, r, c, 5);
const F = {};
const SIGN = (firm, title) => plate(firm, title, 3.5, 1.75, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .36, lw: .76, fz: .086, res: 560 });
const SKIN = { ...SK.blueprint, scrim: (g, pin) => { SK.blueprint.scrim(g); if (pin <= 0) return; const q = g.createLinearGradient(0, 0, 0, 236); q.addColorStop(0, 'rgba(7,34,86,.96)'); q.addColorStop(.84, 'rgba(7,34,86,.94)'); q.addColorStop(1, 'rgba(7,34,86,0)'); g.save(); g.globalAlpha *= pin; g.fillStyle = q; g.fillRect(0, 0, 1080, 236); g.restore(); } };
const BASE = { skin: SKIN, mood: 'night', look: LOOK, y0: 1002 };
const between = (t, a, b) => t >= a && t < b;

// ------------------------------------------------------------------ 527 · one coin on one tile. The coin fades to an outline and only its centre stays; a 1 cm band comes off all four sides; the tile splits into 25, 9 lit
const DR = [12.5, 0, 0];   // the open drain, two tiles to the right
F.QQ527 = lesson({
  ...BASE, n: 11, ask: 3, music: 'quirky*.45', cy: [830, 860, 700], rowZ: 48, rowH: 64, feats: ['Probability', 'Quant puzzles', 'Interview questions'],
  facts: [['2@5', 'tile', '5 cm', 'b'], ['2@2', 'coin', '2 cm', 'g']],
  work: [['5@centre', 'only the {g|centre} matters'], ['7@3', '5 − 1 − 1 = {g|3} cm'], ['8@9', '3 × 3 = {g|9}', '8@25', ',  5 × 5 = 25']], answer: ['9@9', '9 in 25 = 36%'],
  cast: { m: ['s3 h:crop/brown t:tee/orange l:navy f:black hat:cap/red nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 10: 'm:sad+offer+look>cam', 11: 'm:flat+hips+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1].s;
    const X = s.my = {
      drop: w(2, 'drop'), drop2: w(2, 'random') - .2, wide: w(2, '2'), inside: w(3, 'inside') - .2,
      forget: w(5, 'Forget'), centre: w(5, 'centre') - .25, reach: w(6, 'reaches'), one: w(6, '1'), slide: w(6, 'closer') - .5, line: w(6, 'line'), over: w(6, 'over'),
      take: w(7, 'take'), sides: [w(7, 'all') - .35, w(7, 'all'), w(7, '4'), w(7, 'sides')], small: w(7, 'smaller'), three: w(7, '3'),
      land: w(8, 'land') - .2, nine: w(8, '9'), of: w(8, '25'), ans: w(9, '9'), quip: U(10),
    };
    // the floor: tiles 5 wide with white joints. The tiles round ours go dark once the working starts
    s.add(R(90, .2, 90, '#082a5e', 0, -.5, 0, .01));
    const tiles = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = i * 5, z = j * 5; if (Math.hypot(x - DR[0], z - DR[2]) < 3) continue; const main = !i && !j, a = R(4.82, .2, 4.82, main ? '#2467bc' : (i + j) % 2 ? '#1c58a8' : '#2062b4', x, -.2, z, .02), d = R(4.82, .2, 4.82, '#123f80', x, -.2, z, .02); d.visible = false; s.add(a, d); tiles.push({ a, d, main }); }
    for (let i = -4; i <= 3; i++) { const q = i * 5 + 2.5; s.add(edge([q, .02, -22], [q, .02, 22], .045), edge([-22, .02, q], [22, .02, q], .045)); }
    // the bathroom: a striped mat and a rubber duck. They go once we close in on the one tile
    const mat_ = G(R(3.8, .12, 2.5, '#cfe4ff', 0, 0, 0, .1), ...N(4, i => R(.42, .06, 2.1, '#3f86e0', -1.32 + i * .88, .12, 0, .02))).at(-3.6, 0, 5.3).ry(.08), duck = G(S(.9, '#ffd45e', 0, .65, 0, 2).sc(1.25, .8, 1), S(.54, '#ffd45e', .65, 1.5, 0, 2), R(.52, .18, .4, '#ee8a3c', 1.25, 1.34, 0, .07), S(.08, '#0a2f68!', .96, 1.7, .4, 1)).at(3.9, 0, 5.2).ry(-.5); s.add(mat_, duck);
    // the open drain: a ring, a black hole, and its grate lifted off beside it
    s.add(G(D(1.55, '#02081a', 0, .03, 0, 40).rx(-PI / 2), T(1.6, .14, LN, 0, .08, 0, 48).rx(PI / 2), T(1.2, .04, LN, 0, .06, 0, 40).rx(PI / 2), R(4.7, .08, 4.7, '#1c58a8', 0, -.14, 0, .02)).at(...DR));
    s.add(G(T(1.4, .12, LN, 0, .1, 0, 40).rx(PI / 2), ...N(5, i => { const x = (i - 2) * .5, h = Math.sqrt(1.4 * 1.4 - x * x); return edge([x, .1, -h], [x, .1, h], .09); })).at(DR[0] - .7, .02, DR[2] - 3.9));
    // the sign, facing the first camera, with the floor already behind it
    const E = 55 * PI / 180, at0 = [0, 7, 4], sign = SIGN('TOWER RESEARCH CAPITAL', 'Coin on the tiles #527'); sign.position.set(...at0); sign.rotation.x = -E; s.add(sign);
    const ROOM = { at: [0, 0, -.6], az: 0, el: 64, h: 25, fov: 16 }, NEAR = { at: [0, 0, 0], az: 0, el: 82, h: 20.2, fov: 10 }, QUIP = { at: [DR[0] + 1.2, 2.3, .2], az: -8, el: 24, h: 17.5, fov: 24 };
    orbit(s, [[{ t: 0 }, { at: at0, az: 0, el: 55, h: 7, fov: 30 }, 0], [{ t: 1.15 }, ROOM, 1.7], [{ t: U(5) - .75 }, NEAR, .9], [{ t: X.quip - .75 }, QUIP, .95]], .08);
    // the plumber, and the wrench in their hand
    s.P.m.root.add(G(edge([0, 0, 0], [0, .42, 0], .035, '#cfeaff'), T(.09, .032, '#cfeaff', 0, .5, 0, 16, undefined, PI * 1.5).rz(-PI * .25)).at(.36, .72, .34).rz(-.5));
    s.sfx.push({ n: 'coin', t: X.drop + .3, g: .5 }, { n: 'coin', t: X.drop2 + .3, g: .45 }, { n: 'swish', t: X.centre, g: .4 }, { n: 'slide', t: X.slide, g: .35 }, { n: 'wrong', t: X.over, g: .3 }, ...X.sides.map(t => ({ n: 'click', t, g: .45 })), { n: 'ding', t: X.three, g: .35 }, { n: 'pop', t: X.of, g: .35 }, { n: 'coin', t: X.quip - .1, g: .6 });
    return t => {
      const k = ei((t - 1.5) / 1.1); sign.position.set(at0[0], at0[1] + 10 * cos(E) * k, at0[2] - 10 * sin(E) * k); sign.visible = k < 1;
      const dark = t >= U(5) - .3 && t < X.quip - .7; tiles.forEach(c => { if (!c.main) { c.a.visible = !dark; c.d.visible = dark; } });
      mat_.visible = duck.visible = t < U(5) - .45 || t >= X.quip + 9; const root = s.P.m.root, come = eio((t - X.quip + .9) / .8); root.visible = come > 0; root.position.set(DR[0] + 3.1 + 7 * (1 - come), 0, DR[2] - .1); root.rotation.set(0, -.25, 0); root.scale.setScalar(2.7);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, X = s.my, U = n => s.u[n - 1].s;
    const V = (x, z, y = .08) => [x, y, z], rect = (x0, z0, x1, z1, fill, a = 1, c = 'w', lw = 0) => k.pts([V(x0, z0), V(x1, z0), V(x1, z1), V(x0, z1)].map(P), c, lw, { a, close: 1, fill, casing: null });
    const ring = (x, z, r, y = .1) => N(48, i => P(V(x + r * cos(i / 48 * TAU), z + r * sin(i / 48 * TAU), y)));
    // a coin: q = how solid it is. The outline is left when the metal fades. The dot is its centre
    const coin = (x, z, { q = 1, r = 1, a = 1, dot = 0, c = 'g', y = .1 } = {}) => { if (a <= 0 || r <= .02) return; if (q > 0) { k.pts(ring(x, z, r, y), '#8a6516', 7, { a: a * q, close: 1, fill: '#ffd45e', casing: null }); k.pts(ring(x, z, r * .72, y), '#b8860b', 6, { a: a * q, close: 1, casing: null }); } if (q < 1) { const R_ = ring(x, z, r, y); g.save(); g.setLineDash([22, 14]); k.pts([...R_, R_[0]], c === 'r' ? 'r' : 'w', 7, { a: a * (1 - q) }); g.restore(); } if (dot > 0) { const p = P(V(x, z, y)); k.disc('', p[0], p[1], 19 * dot, 'g', { a }); } };
    const quip = X.quip - .75;
    if (t >= quip) {   // the same coin rolls across and drops down the drain
      const u = eio((t - quip - .1) / 1.0), down = cl((t - quip - 1.05) / .45); coin(lerp(5.5, DR[0], u), lerp(1.2, DR[2], u), { r: 1 - down * .85, a: 1 - cl((down - .8) / .2), y: .2 }); return;
    }
    if (t < 1.7) return;
    const work = t >= U(5) - .3;
    // ---- coin 2: over a line, shown only before the working
    if (t >= X.drop2 && t < X.forget + .5) { const d = cl((t - X.drop2) / .35), away = eio((t - X.forget) / .5); coin(2.9 + 6 * away, -1.1, { r: 1 + 1.2 * (1 - eo(d)), a: cl(d * 3) * (1 - away) }); if (t >= X.inside) { const p = P(V(3.3, .75)); k.cross(p[0], p[1], 34, 'r', cl((t - X.inside - .25) / .35)); k.line(V(2.5, -2.1), V(2.5, -.1), 'r', 12, { k: cl((t - X.inside - .2) / .3) }); } }
    // ---- the band, one side at a time, and the square that's left
    const band = [[-2.5, -2.5, -1.5, 2.5], [1.5, -2.5, 2.5, 2.5], [-1.5, -2.5, 1.5, -1.5], [-1.5, 1.5, 1.5, 2.5]];
    band.forEach((b, i) => { const q = cl((t - X.sides[i]) / .25); if (q > 0) rect(...b, '#d9534f', .85 * q); });
    if (t >= X.small) { const q = cl((t - X.small) / .35), pulse = between(t, X.land, X.nine) ? .12 * sin((t - X.land) * 7) : 0; rect(-1.5, -1.5, 1.5, 1.5, '#ffd45e', (.55 + pulse) * q); k.pts([V(-1.5, -1.5), V(1.5, -1.5), V(1.5, 1.5), V(-1.5, 1.5)].map(P), 'g', 9, { a: q, close: 1 }); }
    // ---- our tile's edge
    if (t >= X.drop - 1) k.pts([V(-2.5, -2.5), V(2.5, -2.5), V(2.5, 2.5), V(-2.5, 2.5)].map(P), 'w', 8, { a: work ? 1 : 0, close: 1 });
    // ---- 25 little squares, 9 of them lit
    if (t >= X.nine - .1) { for (let i = -1.5; i <= 1.5; i++) { const q = cl((t - (Math.abs(i) < 1 ? X.nine - .1 : X.of - .3)) / .4); k.line(V(i, -2.5), V(i, 2.5), 'w', 4, { k: q }); k.line(V(-2.5, i), V(2.5, i), 'w', 4, { k: q }); }
      for (let j = 0; j < 9; j++) { const q = cl((t - X.nine - j * .06) / .2); if (q > 0) { const p = P(V(j % 3 - 1, Math.floor(j / 3) - 1)); k.tag(String(j + 1), p, 'w', { k: q, z: 52, plain: 1 }); } } }
    // ---- coin 1: drops inside, fades to an outline, slides to the right line and over it, then goes back and rolls away to the right
    if (t >= X.drop && t < X.take + .9) {
      const d = cl((t - X.drop) / .35), fade = cl((t - X.forget - .15) / .7), go = eio((t - X.slide) / .9), bk = eio((t - U(7) + .1) / .5), away = eio((t - X.take - .1) / .7);
      const x = lerp(lerp(lerp(-.7, 0, eio((t - U(5) + .3) / .7)), 2, go), 0, bk) + 8 * away, z = lerp(.4, 0, eio((t - U(5) + .3) / .7)), over = t >= X.slide + .45 && t < U(7);
      const dot = t >= X.centre ? back(cl((t - X.centre) / .4)) : 0;
      coin(x, z, { q: 1 - fade, r: 1 + 1.2 * (1 - eo(d)), a: cl(d * 3) * (1 - cl((t - X.take - .55) / .3)), dot, c: over ? 'r' : 'w' });
      if (between(t, X.inside, X.forget)) { const p = P(V(-2, -1.3)); k.tick(p[0], p[1], 34, 'n', cl((t - X.inside) / .3)); }
      if (between(t, X.wide, X.inside - .1)) k.dim(V(-1.7, -.95), V(.3, -.95), '2 cm', 'g', { k: on({ t: X.wide }, .4), dy: -44, z: 46 });
      if (between(t, X.centre, X.reach)) { k.tag('centre', V(x, z), 'g', { k: cl((t - X.centre) / .3), z: 54, dy: 150 }); const p = P(V(x, z)), r = 34 + 50 * ((t - X.centre) % .8); k.pts(N(33, i => [p[0] + r * cos(i / 32 * TAU), p[1] + r * sin(i / 32 * TAU)]), 'g', 4, { a: 1 - ((t - X.centre) % .8) / .8, casing: null }); }
      // how far the coin reaches
      if (between(t, X.one - .2, X.slide)) k.dim(V(x, z), V(x + 1, z), '1 cm', 'g', { k: cl((t - X.one + .2) / .4), dy: -52, z: 52, cap: 14 });
      if (between(t, X.line - .2, U(7))) { const q = cl((t - X.line + .2) / .3); k.line(V(2.5, -2.5), V(2.5, 2.5), 'r', 12, { k: q }); k.dim(V(x, z), V(2.5, z), '', 'g', { k: q, cap: 14 }); k.tag('less than 1 cm', V(.7, -1.55), 'g', { k: q, z: 46 }); k.arrow(...P(V(1.5, -1.25)).slice(0, 2), ...P(V(2.2, -.15)).slice(0, 2), 'g', 6, { k: q, h: 20 }); }
      if (between(t, X.over, U(7))) k.tag('over the line', V(1.9, 1.9), 'r', { k: cl((t - X.over) / .3), z: 52 });
    }
    // ---- where the centre can land
    if (t >= X.land && t < X.nine - .1) { const u = cl((t - X.land) / .5), p = P(V(.35, -.25, .1 + 3 * (1 - eo(u)))); k.disc('', p[0], p[1], 19, 'w', { a: cl(u * 3) }); }
    // ---- the measures. 5 across the bottom stays; 1 + 3 + 1 along the top and down the left
    if (t >= s.wt(2, '5') - .1) k.dim(V(-2.5, 2.92), V(2.5, 2.92), '5 cm', 'b', { k: on('2@5', .5), dy: 4, z: 46 });
    const seg = (a, b, str, q, c) => { if (q <= 0) return; k.dim(V(a, -3.05), V(b, -3.05), str, c, { k: q, z: 44, dy: -42, cap: 14 }); k.dim(V(-3.05, a), V(-3.05, b), str, c, { k: q, z: 44, dx: -44, cap: 14 }); };
    seg(-2.5, -1.5, '1', cl((t - X.sides[0]) / .3), 'r'); seg(1.5, 2.5, '1', cl((t - X.sides[1]) / .3), 'r'); seg(-1.5, 1.5, '3', cl((t - X.three + .1) / .3), 'g');
    if (t >= X.of) k.tag('25 in all', V(3.95, 0), 'w', { k: cl((t - X.of) / .3), z: 46 });
  },
});
export default F;
