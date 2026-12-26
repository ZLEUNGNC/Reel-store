// The normal format, fourth batch: a flooded town, a ring of night carriages, a dock at dawn and a burning tent by a river. The firm's sign is part of each place. Runs on core/lesson.mjs
import { PR, G, B, R, C, S, T, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, fuse, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { rr } from '../../core/base2.mjs'; import { small } from '../../core/flat.mjs';
const F = {}; const NC = { cast: false };
const NIGHT = { ...SK.night, head: (g, s, y) => { g.save(); g.fillStyle = 'rgba(8,10,17,.86)'; rr(g, 540 - 372, y - 41, 744, 82, 41); g.fill(); g.restore(); small(g, s, 540, y, 46, '#ffffff', { font: 'LMB', z: 38 }); } };
const LOOK = (bgt, bgb, fog, q = {}) => ({ sun: [-.5, .75, .5], key: [1.35, 1.18, .95], sky: [.5, .55, .72], ground: [.34, .32, .32], backc: [.5, .45, .55], bgt, bgb, bloom: .18, vig: .22, exp: 1.03, fog, fogn: 34, fogf: 130, fogm: .7, ...q });
// the firm's sign on two posts: whole and level for the first second and a half, then it lifts away
const signUp = (s, firm, title, x, y, z, w = 5) => { const h = w * .56, p = plate(firm, title, w, h, { bg: '#123a6b', frame: '#ffffff' }); const g = G(R(w + .16, h + .16, .1, '#f4efe2', 0, -h / 2 - .08, -.09, .05, NC), p, ...[-1, 1].map(q => C(.07, .07, 5, '#c9ccd4', q * w * .36, -h / 2 - 5, -.1, 8, NC))); g.position.set(x, y, z); s.add(g); return t => { g.position.y = y + 14 * ei((t - 1.45) / 1.0); g.visible = t < 2.45; }; };
const first = (x, y, z, w = 5) => [{ t: 0 }, { at: [x, y, z], az: 0, el: 0, h: w * 1.98, fov: 34 }, 0];
// somebody in the cast, put where and how big the scene wants them
const stand = (s, k, x, y, z, sc, ry = 0, legs = true, on = true) => { const p = s.P[k]; p.root.visible = on; p.root.position.set(x, y, z); p.root.scale.setScalar(sc); p.root.rotation.set(0, ry, 0); p.legs.forEach(l => { l.up.visible = l.lo.visible = l.ft.visible = legs; }); };
// a little path walked at a steady pace: keys [time, value]. Holds between them
const track = (K) => t => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const k = (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return lerp(K[i - 1][1], K[i][1], eio(k)); } return K[K.length - 1][1]; };
// labels go away when the camera goes in for the joke
const quipT = s => s.u[s.u.length - 2].s - .5; const hideLabels = s => { const q = quipT(s); s.labA = t => 1 - cl((t - q) / .3); return q; };

// ------------------------------------------------------------------ 129 · rising water. 25 roofs, each as high as its number. The sea really comes up, and the boat goes as far as it can
const H129 = [[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]];
const cx = b => (b - 2) * 1.45, cz = a => (a - 2) * 1.2, roofY = h => .4 + h * .035, seaY = T_ => .43 + T_ * .035;
F.QQ129 = lesson({
  skin: NIGHT, n: 14, ask: 5, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], music: 'quirky*.6', mood: 'dusk', look: LOOK([.36, .45, .66], [.95, .74, .66], [.72, .68, .76]), cy: [800, 935, 692], y0: 1012,
  facts: [['2@metre', 'rises', '1 m/h', 'b'], ['4@top', 'start', 'top', 'g'], ['4@helicopter', 'exit', 'bottom', 'r']],
  work: [['7@lowest', 'find the {g|lowest high point}'], ['8@5', 'after {b|5} h: round the corner'], ['9@16', 'the only way on is a {g|16} roof']], answer: ['12@16', '16 hours'],
  cast: { p: ['s2 h:bob/brown t:hoodie/yellow l:navy f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 4: 'p:happy', 5: 'p:worry+think', 8: 'p:happy', 9: 'p:shock+headhold', 10: 'p:bored+chin', 11: 'p:happy', 12: 'p:smile', 13: 'p:bored+chin', 14: 'p:bored' },
  set(s) {
    const w = (n, q) => s.wt(n, q), my = s.my = {}; const board = signUp(s, 'GOOGLE', 'Rising water #129', 0, 7.4, -7);
    s.add(B(60, .2, 60, '#2f5f73', 0, -.6, 0, NC));
    const r = rng('t129'), town = [];
    H129.forEach((row, a) => row.forEach((h, b) => { const y = roofY(h), x = cx(b), z = cz(a), wall = ['#e8d2ae', '#d9b7a0', '#c9d3c0', '#e3c6c6'][Math.floor(r() * 4)]; town.push(B(1.12, y + .5, .98, wall, x, -.6, z), B(1.24, .12, 1.1, ['#b4553c', '#9c4a48', '#c06a3e'][(a + b) % 3], x, y - .12, z), B(.17, .22, .04, '#4a5670', x - .28, y - .5, z + .5), B(.17, .22, .04, '#4a5670', x + .28, y - .5, z + .5)); }));
    // more of the town round the edge, lower than the water gets
    for (let i = 0; i < 60; i++) { const x = -14 + r() * 28, z = -13 + r() * 19; if (abs(x) < 4.7 && z > -4.4 && z < 4.2) continue; if (z > 3.6) continue; const h = .5 + r() * .7; town.push(B(1, h, .9, '#8a7f8c', x, -.6, z), poly([[-.6, 0], [.6, 0], [0, .45]], 1, '#7b4a52', x, h - .6, z)); }
    s.add(fuse(G(town)));
    const water = B(44, .03, 34, '#3fa6d0@.5', 0, 0, -6, NC), ripples = N(36, i => { const o = B(.3 + r() * .4, .012, .05, '#e6fbff@.8!', 0, 0, 0, NC); s.add(o); return [o, -7 + r() * 14, -5 + r() * 9]; }); s.add(water);
    const lit = N(25, i => { const o = B(1.32, .03, 1.18, i === 14 ? '#ffd23f!' : '#ff5a4a!', cx(i % 5), roofY(H129[i / 5 | 0][i % 5]) - .02, cz(i / 5 | 0), NC); o.visible = false; s.add(o); return o; });
    // the boat, with its one passenger
    const hull = G(poly([[-.62, .16], [.66, .16], [.46, -.14], [-.5, -.14]], .66, '#e8603c'), B(1.3, .07, .74, '#fff2d8', 0, .13, 0)).sc(1.12); s.add(hull);
    // the helicopter over the far corner
    const rotor = G(B(1.5, .03, .11, '#2a2f3c'), B(.11, .03, 1.5, '#2a2f3c')).at(0, .5, 0), heli = G(S(.38, '#e0383e', 0, 0, 0, 1).sc(1.35, .95, 1), S(.25, '#bfe6ff', -.3, .02, .14, 1), rod([.3, .05, 0], [1.15, .16, 0], .07, '#e0383e'), B(.1, .36, .05, '#fff', 1.15, .03, 0), B(.36, .09, .02, '#fff', .1, -.05, .39), B(.09, .36, .02, '#fff', .1, -.18, .395), rotor, C(.04, .04, .2, '#2a2f3c', 0, .3, 0), ...[-1, 1].flatMap(q => [rod([-.4, -.55, q * .3], [.45, -.55, q * .3], .035, '#c9ccd4'), rod([0, -.3, q * .2], [0, -.55, q * .3], .03, '#c9ccd4')])); s.add(heli);
    // how many hours of water, and which roof the boat is over
    const f3 = w(3, 'float'), e3 = s.u[3].s - .2, t8 = s.u[7].s + .5, t5 = w(8, '5'), t10 = w(10, 'wait'), t16 = w(10, '16') + .5, t11 = s.u[10].s + .1;
    const hours = my.hours = track([[w(2, "water's") - .2, -12], [w(2, '1') + 1.0, 0], [f3 - .2, 0], [f3 + 1.1, 2.3], [e3 - .5, 2.3], [e3 + .4, 0], [t8, 0], [t5 + .5, 5], [t10, 5], [t16, 16]]);
    const snake = [[2, 4], [2, 3], [2, 2], [2, 1], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4]], SD = (w(11, 'there') + .5 - t11) / 10; my.t11 = t11; my.SD = SD; my.snake = snake; my.t16 = t16;
    const at = my.at = t => { if (t >= t11) { const u = cl((t - t11) / SD, 0, 10), i = Math.min(9, Math.floor(u)), k = u - i; return [lerp(snake[i][0], snake[i + 1][0], k), lerp(snake[i][1], snake[i + 1][1], k)]; } const h = Math.max(0, hours(t)); if (h <= 4) return [0, h]; if (h <= 5) return [h - 4, 4]; return [1 + eio((h - 15.3) / .7), 4]; };
    const qT = hideLabels(s); s.sfx.push({ n: 'splash', t: w(2, "water's"), g: .35 }, { n: 'wind', t: w(4, 'helicopter'), g: .3 }, { n: 'oar', t: t8 + .4, g: .4 }, { n: 'oar', t: t5, g: .4 }, { n: 'wrong', t: w(9, 'stuck'), g: .25 }, { n: 'coin', t: t16, g: .5 }, { n: 'oar', t: t11 + .5, g: .4 }, { n: 'splash', t: t11 + 1.6, g: .3 });
    const goal = [cx(4), seaY(16), cz(4)];
    orbit(s, [first(0, 7.4, -7), [{ t: 1.45 }, { at: [.35, .8, .05], az: 0, el: 72, h: 17.6, fov: 30 }, 1.6], [{ t: qT }, { at: [goal[0], goal[1] + .42, goal[2]], az: -8, el: 14, h: 3.7, fov: 32 }, .9]], .15);
    return t => {
      board(t); const h = hours(t), y = seaY(h) + .012 * sin(t * 1.7); water.position.y = y; ripples.forEach(([o, x, z], i) => { o.position.set(x + .25 * sin(t * .5 + i), y + .045, z); o.op = .25 + .5 * Math.max(0, sin(t * 1.3 + i * 2.1)); });
      const [a, b] = at(t), x = cx(b), z = cz(a), by = y + .14 + .025 * sin(t * 2.2); hull.position.set(x, by, z); hull.rotation.z = .03 * sin(t * 1.9);
      stand(s, 'p', x, by - .31, z, .7, -.1, false);
      const drop = eo((t - w(4, 'helicopter') + .4) / .9), lift = eio((t - w(12, '16')) / 1); heli.position.set(cx(4) + .78, lerp(9, 1.7, drop) + .09 * sin(t * 2.4) + .5 * lift, cz(4) - .7); heli.visible = t > w(4, 'helicopter') - .4 && t < qT + .25; heli.scale.setScalar(.78); rotor.rotation.y = t * 21;
      lit.forEach((o, i) => { const ra = i / 5 | 0, rb = i % 5; let on = false; if (ra === 1 && rb < 4) on = t > w(9, 'Every') + rb * .12 && t < t10; if (i === 14) on = t > w(9, 'this') - .05 && t < s.u[10].s; o.visible = on; if (on) o.op = .7 + .3 * sin(t * 8); });
    };
  },
  draw(k) {
    const { s, t } = k, my = s.my, h = my.hours(t);
    H129.forEach((row, a) => row.forEach((v, b) => { const q = cl((t - k.at('3@numbers') - (a + b) * .09) / .3); if (q <= 0) return; const [ba, bb] = my.at(t); if (Math.hypot(ba - a, bb - b) < .6 && t > k.at('8@let')) return; const p = k.P([cx(b), roofY(v), cz(a)]), wet = h >= v && t > k.at('3@float'); const hot = (a === 1 && b < 4 && k.past('9@20') && t < k.at('10@wait')) ? 'r' : (a === 2 && b === 4 && k.past('9@this') && t < my.t16 + .5) ? 'g' : null; k.disc(String(v), p[0], p[1] + 6, hot ? 44 : 37, hot || (wet ? '#2f86b8' : '#fff3dc'), { k: q, tc: hot || wet ? '#ffffff' : '#2a1c18' }); }));
    // the whole way through, once it is open
    { const q = cl((t - k.at('12@answer')) / .9); if (q > 0) { const route = [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], ...my.snake].map(([a, b]) => [cx(b), roofY(H129[a][b]), cz(a)]); k.path(route, 'g', 9, { k: q, a: .85 }); } }
    { const q = k.on('2@metre', .3); if (q > 0 && t < k.at('6')) k.tag('+1 m every hour', [540, k.s.cy(t) - 390], 'b', { k: q, z: 52, a: 1 - k.on('5@long', .2) }); }
    { const q = k.on('4@top', .3), a = q * (1 - k.on('5', .2)); if (a > 0) k.tag('you', [cx(0), 1.0, cz(0)], 'g', { k: q, a, dy: -100, z: 50 }); }
    { const q = k.on('8@let', .3); if (q > 0) k.tag(`hour ${Math.min(16, Math.floor(Math.max(0, h) + .05))}`, [540, 340], t >= my.t16 ? 'n' : 'w', { k: q, z: 66 }); }
  },
});

// ------------------------------------------------------------------ 197 · endless train. Twelve open carriages in a ring at night. A lit floor is a light that is on
const NC197 = 12, RX = 3.45, RZ = 2.85, ring = (u, d = 0) => { const a = u / NC197 * TAU; return [(RX + d) * sin(a), (RZ + d) * cos(a)]; }, head197 = u => { const a = u / NC197 * TAU; return Math.atan2(RX * cos(a), -RZ * sin(a)); };
F.QQ197 = lesson({
  skin: NIGHT, n: 14, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], music: 'spy*.6', mood: 'night', look: LOOK([.03, .05, .14], [.1, .13, .28], [.08, .1, .22], { key: [1.0, 1.0, 1.15], sky: [.42, .47, .72], bloom: .28 }), cy: [820, 945, 660], y0: 1010,
  facts: [['2@loop', 'one big', 'loop', 'b'], ['3@switch', 'switch', 'any light', 'g'], ['4@nothing', 'nothing to', 'drop', 'r']],
  work: [['7@on', 'your light {g|on}: that is home'], ['8@counting', 'count to a lit one, turn it {r|off}'], ['9@back', 'walk back: is home {r|dark}?']], answer: ['12@number', 'your count = the carriages'],
  cast: { y: ['s3 h:crop/ginger t:hoodie/orange l:navy f:white nomark', 0, 0, 0, { to: 'none', arm: 'rest' }], m: ['s5 h:side/grey t:suit/olive l:char f:brown g nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 2: 'y:shock', 3: 'y:think', 4: 'y:neutral+shrug@nothing', 5: 'y:think+chin', 6: 'y:think+chin', 7: 'y:happy', 8: 'y:focus', 9: 'y:focus', 10: 'y:smile', 11: 'y:shock+surrender@off', 12: 'y:happy', 13: 'm:worry+hold', 14: 'm:sad+hold, y:happy' },
  set(s) {
    const w = (n, q) => s.wt(n, q), my = s.my = {}; const board = signUp(s, 'CITADEL', 'Endless train #197', 0, 8.5, -8);
    s.add(B(60, .2, 60, '#111a33', 0, -.55, 0, NC));
    const r = rng('t197'), scen = [];
    for (let i = 0; i < 110; i++) { const x = -15 + r() * 30, z = -16 + r() * 22; if (Math.hypot(x / (RX + 1.4), z / (RZ + 1.4)) < 1) continue; scen.push(C(0, .28 + r() * .2, .6 + r() * .8, ['#1d3550', '#213c52', '#182c46'][i % 3], x, -.4, z, 6)); }
    for (const d of [-.32, .32]) for (let i = 0; i < 96; i++) { const a = ring(i / 8, d), b = ring((i + 1) / 8, d); scen.push(rod([a[0], -.3, a[1]], [b[0], -.3, b[1]], .035, '#7a86a8')); }
    for (let i = 0; i < 60; i++) { const [x, z] = ring(i / 5); scen.push(B(.12, .05, 1.0, '#3a3450', x, -.37, z).ry(head197(i / 5) - PI / 2 + PI / 2)); }
    s.add(fuse(G(scen)));
    // the carriages: open on top, a lamp on the outside wall
    const cars = N(NC197, i => { const [x, z] = ring(i), L = 1.42, W = .95, g = G().at(x, 0, z).ry(head197(i) - PI / 2);
      const body = fuse(G(B(L, .14, W, '#2c3556', 0, -.22, 0), ...[-1, 1].map(q => B(L, .2, .08, '#b83b46', 0, -.1, q * W / 2)), ...[-1, 1].map(q => B(L, .05, .1, '#e8dcc4', 0, .1, q * W / 2)), ...[-1, 1].map(q => B(.07, .2, W, '#8d2f3c', q * (L / 2 - .03), -.1, 0)), ...[-1, 1].flatMap(q => [-.42, .42].map(u => C(.13, .13, .09, '#161a26', u, -.33, q * .42, 10)))));
      const floor = [B(L - .1, .02, W - .1, '#3b4668', 0, -.075, 0, NC), B(L - .1, .02, W - .1, '#ffd766!', 0, -.07, 0, NC)];
      const win = [G(...[-.42, 0, .42].map(u => B(.24, .11, .02, '#222a42', u, -.06, W / 2 + .045, NC))), G(...[-.42, 0, .42].map(u => B(.24, .11, .02, '#fff0b0!', u, -.06, W / 2 + .05, NC)))];
      const lampZ = -W / 2 + .02, bulb = [G(S(.19, '#59607a', 0, .74, lampZ, 1)), G(S(.23, '#fff2a8!', 0, .74, lampZ, 1), S(.36, '#ffd766@.3!', 0, .74, lampZ, 1))];
      const post = C(.03, .03, .66, '#c9ccd4', 0, .1, lampZ, 6); g.add(body, ...floor, ...win, post, ...bulb); s.add(g); return { bare: () => { post.visible = bulb[0].visible = bulb[1].visible = false; }, on: v => { floor[0].visible = win[0].visible = bulb[0].visible = !v; floor[1].visible = win[1].visible = bulb[1].visible = !!v; post.visible = true; } }; });
    // the walk. u = how many carriages forward from home
    const t7 = w(7, 'on'), a0 = w(8, 'walk') - .1, a1 = w(8, 'find') + .7, off1 = w(8, 'off'), b0 = w(9, 'walk'), b1 = w(9, 'look') - .1, c0 = w(10, 'So') - .1, c1 = w(10, 'go') + .2, off2 = w(10, 'further') + .35, d0 = off2 + .25, d1 = s.u[10].s - .15, e0 = s.u[10].s - .1, off3 = w(11, 'off') - .02, f0 = w(11, 'own') + .1, f1 = w(11, 'round') + .3;
    const e1 = off3 - .1;
    const s3 = s.u[2].s, offA = w(3, 'off'), onB = w(3, 'any') + .1;
    const pos = my.pos = track([[s3, 0], [offA - .35, -1], [offA + .25, -1], [onB - .2, -3], [onB + .35, -3], [w(4, 'walk') - .1, 0], [w(4, 'far') + .1, 1], [w(4, 'but'), 1], [w(4, 'nothing') + .3, 0], [a0, 0], [a1, 4], [b0, 4], [b1, 0], [c0, 0], [off2 - .2, 9], [d0, 9], [d1, 0], [e0, 0], [e1, 12], [f0, 12], [f1, 12]]);
    
    const lit = my.lit = (i, t) => { let v = i === 4; if (i === 0) v = t >= t7 && t < off3; if (i === 4) v = t < off1; if (i === 9) v = t >= onB && t < off2; if (i === 11) v = t < offA; return v; };
    // which count is going on now: [start of the walk, how far, when it ends]
    my.runs = [[a0, a1, 4, c0], [c0, off2 - .2, 9, e0], [e0, e1, 12, 999]]; my.off3 = off3; my.f1 = f1;
    const tray = G(B(.54, .035, .36, '#a5572f'), C(.15, .12, .025, '#ffffff', -.07, .035, 0, 18), C(.085, .085, .008, '#c9d4e6', -.07, .06, 0, 18), B(.025, .015, .27, '#eef1f8', .15, .035, 0), B(.025, .015, .27, '#eef1f8', .22, .035, 0)).at(-.17, .24, .47).rx(.35); s.P.m.torso.add(tray);
    const qT = hideLabels(s); const mU = 2, [mx, mz] = ring(mU + .22, .08);
    s.sfx.push({ n: 'train', t: .7, g: .3 }, { n: 'click', t: offA, g: .6 }, { n: 'click', t: onB, g: .6 }, { n: 'click', t: t7, g: .6 }, { n: 'click', t: off1, g: .6 }, { n: 'click', t: off2, g: .6 }, { n: 'click', t: off3, g: .7 }, { n: 'owl', t: w(5, 'count'), g: .25 });
    orbit(s, [first(0, 8.5, -8), [{ t: 1.45 }, { at: [0, .15, 0], az: 0, el: 52, h: 14.8, fov: 30 }, 1.6], [{ t: qT }, { at: [mx, .78, mz], az: 48, el: 22, h: 3.6, fov: 32 }, 1.0]], .15);
    return t => {
      board(t); cars.forEach((c, i) => { c.on(lit(i, t)); if (t > qT + .3) c.bare(); });
      const u = pos(t), [x, z] = ring(u, .1), moving = abs(pos(t + .08) - u) > .02, dir = pos(t + .08) - u >= 0 ? 1 : -1; stand(s, 'y', x, -.06 + (moving ? .06 * abs(sin(t * 11)) : 0), z, .88, moving ? head197(u) + (dir < 0 ? PI : 0) : .1, true);
      stand(s, 'm', mx, -.06, mz, .7, .8, true, t > qT - .15);
    };
  },
  draw(k) {
    const { s, t } = k, my = s.my, at = (i, d = .95, y = .15) => { const [x, z] = ring(i, d); return k.P([x, y, z]); };
    { const q = k.on('7@home', .3) * (t < quipT(s) ? 1 : 0); if (q > 0) { const p = at(0, -1.75, .1); k.tag(k.past(`11@off`) ? 'home: dark' : 'home', [p[0], p[1] - 8], k.past('11@off') ? 'r' : 'g', { k: q, z: 48 }); } }
    { const q = k.on('5@count', .3) * (1 - k.on('7', .2)); if (q > 0) k.tag('how many?', [540, k.s.cy(t)], 'w', { k: q, a: q, z: 70 }); }
    // the numbers go on as they are counted
    const R_ = my.runs.find(r => t >= r[0] && t < r[3]); if (R_) { const u = my.pos(t), back_ = t > R_[1] + .1; const n = back_ ? R_[2] : Math.floor(u + .12); for (let i = 1; i <= n; i++) { const p = at(i % NC197, -.75); k.disc(String(i), p[0], p[1] + 8, 31, R_[2] === 12 && i === 12 ? 'g' : '#f4efe2', { tc: '#141a2e' }); } if (n > 0) k.tag(R_[2] === 12 && t > my.f1 - .2 ? '12 carriages' : `count: ${n}`, [540, k.s.cy(t) - 25], t > my.f1 - .2 && R_[2] === 12 ? 'n' : 'w', { z: 62 }); }
    { const a = k.on('10@still', .2) * (1 - k.on('10@So', .2)); if (a > 0) k.tag('not yours', [540, k.s.cy(t) - 112], 'r', { k: a, a, z: 50 }); }
  },
});

// ------------------------------------------------------------------ 131 · overloaded boat. Three bags on a dock, a boat that takes 50 kilos more, and its full line painted on the side
const BAG = [{ kg: 10, v: 60, c: '#e0483e', s: .92 }, { kg: 20, v: 100, c: '#3fa66a', s: 1.12 }, { kg: 30, v: 120, c: '#3d6fd0', s: 1.34 }], DOCKX = [-1.95, .15, 2.4], DZ = -1.7, DY = .75;
const bag131 = ({ c, s: k }) => G(R(.95, .82, .7, c, 0, 0, 0, .2), R(.97, .1, .72, shade(c, .72), 0, .46, 0, .03), T(.2, .045, '#2b2430', 0, .84, 0, 14, undefined, PI), B(.13, .15, .03, '#ffd23f', 0, .43, .36)).sc(k);
F.QQ131 = lesson({
  skin: NIGHT, n: 14, ask: 5, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], music: 'heist*.6', mood: 'dusk', look: LOOK([.45, .52, .76], [1, .8, .68], [.92, .76, .76], { sun: [.55, .6, .55] }), cy: [905, 1045, 805], y0: 1012,
  facts: [['2@50', 'boat takes', '50 kg', 'g'], ['4@whole', 'whole bags', 'only', 'r']],
  work: [['7@£6', 'per kilo: {g|£6}, £5, £4'], ['8@£160', 'best value first: only {r|£160}'], ['10@exactly', 'fill it: 20 + 30 = {g|50} kg']], answer: ['11@£220', '£100 + £120 = £220'],
  cast: { w: ['s6 h:curly/dark t:puffer/pink l:char f:brown lash nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 2: 'w:smile', 8: 'w:happy', 10: 'w:shock', 12: 'w:sad', 13: 'w:sad+hold', 14: 'w:sad+hold' },
  set(s) {
    const w = (n, q) => s.wt(n, q), my = s.my = {}; const board = signUp(s, 'BCG', 'Overloaded boat #131', 0, 7.5, -8);
    s.add(B(70, .2, 70, '#4a86a8', 0, -.22, -6, NC));
    const r = rng('t131'), sc_ = [];
    sc_.push(B(8.2, .18, 2.3, '#a5744a', 0, DY - .18, DZ - .25)); for (let i = 0; i < 17; i++) sc_.push(B(.44, .02, 2.3, i % 2 ? '#b9895a' : '#96683f', -3.85 + i * .48, DY, DZ - .25));
    for (const x of [-3.9, -1.3, 1.3, 3.9]) sc_.push(C(.14, .16, DY + .6, '#6d4a30', x, -.5, DZ + .85, 8));
    for (let i = 0; i < 9; i++) sc_.push(S(1.4 + r() * 2.2, ['#6d7f9a', '#7b8aa6', '#5f728e'][i % 3], -17 + i * 4.3 + r() * 2, -.6, -21 - r() * 4, 1).sc(1.6, .8, 1));
    sc_.push(S(1.7, '#fff0c4!', 6.5, 3.2, -30, 2));
    s.add(fuse(G(sc_)));
    const ripples = N(30, i => { const o = B(.35 + r() * .5, .012, .05, '#fff1dc@.8!', 0, 0, 0, NC); s.add(o); return [o, -7 + r() * 14, -.2 + r() * 4.5]; });
    // the boat: hull, a rim, and the line it must not go under
    const boat = G(poly([[-3.0, .32], [3.05, .32], [2.35, -.55], [-2.4, -.55]], 1.5, '#b8392f'), B(6.15, .1, 1.62, '#f2e6cc', 0, .27, 0), B(5.9, .03, 1.4, '#9a6a44', 0, .37, 0), B(5.3, .1, .04, '#ffffff!', 0, -.04, .775), B(.12, .7, .12, '#f2e6cc', -2.75, .4, 0), poly([[0, 0], [.62, .18], [0, .38]], .03, '#ffb93d', -2.69, .72, 0)).at(0, 0, .55); s.add(boat);
    const bags = BAG.map(b => { const o = bag131(b); s.add(o); return o; });
    const IN = [-1.15, .15, 1.6], BZ = .6, deck = .41;
    const t0 = w(2, '3') - .25, i1 = w(8, 'small') - .1, i2 = w(8, 'middle') - .1, try0 = w(9, 'last') - .1, try1 = try0 + .65, out0 = w(10, 'Fill') - .1, in3 = w(10, '30') - .15;
    my.moves = [[[i1, 1], [out0, 0]], [[i2, 1]], [[in3, 1]]];
    const amount = (i, t) => my.moves[i].reduce((v, [a, to]) => lerp(v, to, eio((t - a) / .7)), 0); my.amount = amount;
    my.load = t => BAG.reduce((a, b, i) => a + b.kg * cl((amount(i, t) - .8) * 5), 0);
    my.try = t => eio((t - try0) / .55) * (1 - eio((t - try1 - .25) / .6)); my.try0 = try0; my.try1 = try1;
    const qT = hideLabels(s); const WX = -3.15;
    s.sfx.push({ n: 'thud', t: t0 + .3, g: .4 }, { n: 'gull', t: .5, g: .3 }, { n: 'swoop', t: i1, g: .4 }, { n: 'swoop', t: i2, g: .4 }, { n: 'wrong', t: try1 - .1, g: .4 }, { n: 'swoop', t: out0, g: .4 }, { n: 'splash', t: in3 + .6, g: .45 }, { n: 'creak', t: in3 + .8, g: .5 });
    orbit(s, [first(0, 7.5, -8), [{ t: 1.45 }, { at: [0, .55, -.5], az: 0, el: 21, h: 12.9, fov: 30 }, 1.6], [{ t: qT }, { at: [DOCKX[0] - .55, 1.72, DZ], az: 10, el: 9, h: 4.6, fov: 32 }, 1.0]], .15);
    return t => {
      board(t); ripples.forEach(([o, x, z], i) => { o.position.set(x + .3 * sin(t * .6 + i), -.005, z); o.op = .2 + .5 * Math.max(0, sin(t * 1.2 + i * 2)); });
      const by = -.34 * my.load(t) / 50 + .015 * sin(t * 1.6); boat.position.y = by;
      bags.forEach((o, i) => { const k = amount(i, t), drop = bounce_((t - t0 - i * .18) / .55); let x = lerp(DOCKX[i], IN[i], k), y = lerp(DY, deck + by, k) + 1.5 * sin(PI * k), z = lerp(DZ, BZ, k);
        if (i === 2) { const q = my.try(t); x = lerp(x, IN[2], q); y += (deck + 1.35 - DY) * q + .4 * sin(PI * q); z = lerp(z, BZ, q); }
        for (const u of [w(4, 'take') + i * .2]) { const h = (t - u) / .45; if (h > 0 && h < 1) y += .42 * sin(PI * h); }
        o.position.set(x, y + 4 * (1 - drop), z); o.visible = t > t0 + i * .18; o.rotation.set(0, 0, i === 2 ? .12 * sin(t * 30) * cl(1 - abs(t - try1 - .1) / .3) : 0); });
      // the owner, behind her own bag. She picks it up for the last word
      const q = eio((t - qT) / .5); stand(s, 'w', WX + .1, DY, DZ - .55 + .25 * q, 1.02, .18);
      if (t > qT) { const b = bags[0]; b.position.set(lerp(DOCKX[0], WX + .02, q), lerp(DY, DY + .36, q), lerp(DZ, DZ + .28, q)); }
    };
  },
  draw(k) {
    const { s, t } = k, my = s.my, a2 = k.at('2@3');
    BAG.forEach((b, i) => { const a = my.amount(i, t), inT = i === 2 ? my.try(t) : 0; if (a > .02 && a < .98) return; if (inT > .05) return; const q = cl((t - k.at(['3@10', '3@20', '3@30'][i])) / .3); if (q <= 0) return; const inBoat = a > .5, x = inBoat ? [-1.15, .15, 1.6][i] : DOCKX[i], y = inBoat ? .41 - .34 * my.load(t) / 50 : DY, z = inBoat ? .6 : DZ, p = k.P([x, inBoat ? y + b.s * .4 : y, z + .35 * b.s]), top = k.P([x, y + b.s * 1.0, z]); const dx = inBoat ? (i - 1) * 14 : 0, z_ = inBoat ? 40 : 46;
      const pk = cl((t - k.at(['7@£6', '7@5', '7@4'][i])) / .3) * (1 - k.on('8', .15)); k.tag(`${b.kg} kg`, p, 'w', { k: q, dy: inBoat ? -30 : 36, dx, z: z_ }); const qv = cl((t - k.at(['3@£60', '3@£100', '3@£120'][i])) / .3); k.tag(`£${b.v}`, p, 'g', { k: qv, dy: inBoat ? 24 : 94, dx, z: z_ }); if (pk > 0 && !inBoat) k.tag(`£${6 - i}/kg`, top, i ? 'w' : 'n', { k: pk, a: pk, dy: -26, z: 44 }); });
    // how full the boat is: five blocks of ten kilos
    const q = k.on('2@50', .35) * (1 - k.on('7', .2) * (1 - k.on('8', .2))); if (q > 0) { const g = k.g, W = 800, x0 = 540 - W / 2, y = k.s.cy(t) - 362, h = 74; g.save(); g.globalAlpha *= q; g.fillStyle = 'rgba(8,10,17,.9)'; rr(g, x0 - 14, y - 14, W + 28, h + 28, 24); g.fill();
      let x = x0; const seg = (kg, c, txt, al = 1) => { const ww = W * kg / 50; if (al > 0) { g.save(); g.globalAlpha *= al; g.fillStyle = c; rr(g, x + 3, y, ww - 6, h, 12); g.fill(); g.fillStyle = '#ffffff'; g.font = `40px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x + ww / 2, y + h / 2 + 2); g.restore(); } };
      for (let i = 0; i < 5; i++) { g.strokeStyle = '#59607a'; g.lineWidth = 3; rr(g, x0 + i * W / 5 + 3, y, W / 5 - 6, h, 12); g.stroke(); }
      BAG.forEach((b, i) => { const a = cl((my.amount(i, t) - .8) * 5); if (a > 0) { seg(b.kg, b.c, `${b.kg} kg`, a); x += W * b.kg / 50; } });
      const tr = my.try(t); if (tr > .5) { g.strokeStyle = '#ff5a4a'; g.lineWidth = 10; g.setLineDash([22, 14]); rr(g, x0 + W * .6 + 3, y - 4, W * .6, h + 8, 14); g.stroke(); g.setLineDash([]); k.tag('30 kg won\u2019t fit', [760, y + h + 56], 'r', { z: 48 }); }
      const waste = k.on('9@wasted', .25) * (1 - k.on('10@Fill', .2)); if (waste > 0) k.tag('20 kg wasted', [x0 + W * .8, y - 54], 'r', { k: waste, a: waste, z: 48 });
      g.restore();
      const load = my.load(t), val = BAG.reduce((a, b, i) => a + b.v * cl((my.amount(i, t) - .8) * 5), 0); k.tag(val ? `in the boat: £${Math.round(val)}` : 'room for 50 kg', [x0 + 190, y - 54], load >= 49.5 ? 'n' : 'w', { k: q, z: 46, a: 1 - waste * 0 }); }
    { const f = k.on('2@50', .3); if (f > 0) { const p = k.P([1.9, .01 - .34 * my.load(t) / 50, 1.33]); k.tag('full line', [p[0], Math.min(p[1], k.s.pin(t) > .5 ? 982 : 1e4)], 'w', { k: f, z: 36 }); } }
    { const a = k.on('12@leave', .3); if (a > 0 && my.amount(0, t) < .1) { const p = k.P([DOCKX[0], DY + .92, DZ]); k.tag('left behind', [p[0] + 40, p[1] - 30], 'r', { k: a, z: 48 }); } }
  },
});
const bounce_ = x => { const k = cl(x); return k < .75 ? (k / .75) ** 2 : 1 - .12 * sin((k - .75) / .25 * PI); };

// ------------------------------------------------------------------ 209 · tent on fire. The river runs up the picture at x = 0. One unit is ten metres
const YOU = [3, -2.7], TENT = [5, 2.7], REF = [-5, 2.7], HIT = [0, -.675], P3 = ([x, z], y = .1) => [x, y, z];
const tent209 = (c, d, a = '') => G(poly([[-.75, 0], [.75, 0], [0, 1.15]], 1.2, c + a), poly([[-.3, 0], [.3, 0], [0, .68]], .03, d + a, 0, 0, .61));
F.QQ209 = lesson({
  skin: NIGHT, n: 14, ask: 5, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], music: 'western*.6', mood: 'dusk', look: LOOK([.12, .14, .34], [.8, .46, .42], [.4, .3, .45], { sun: [-.4, .7, .55], key: [1.3, 1.05, .9] }), cy: [800, 950, 655], y0: 1010,
  facts: [['2@30', 'you', '30 m', 'b'], ['2@50', 'tent', '50 m', 'r'], ['3@60', 'along', '60 m', 'g']],
  work: [['7@108', 'water first, then across: {r|108 m}'], ['9@far', 'same length to the reflection'], ['11@exactly', '√(60² + 80²) = {g|100}']], answer: ['12@100', 'shortest run: 100 m'],
  cast: { y: ['s2 h:pony/ginger t:tee/teal l:navy f:white lash nomark', 0, 0, 0, { to: 'none', arm: 'hold' }], f: ['s4 h:mop/brown t:shirt/yellow l:olive f:brown beard:brown hat:beanie/red nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 2: 'y:shock+hold', 4: 'y:worry+hold', 5: 'y:worry+hold', 7: 'y:focus+hold', 12: 'y:happy+hold', 13: 'f:smug+hold', 14: 'f:flat+hold' },
  set(s) {
    const w = (n, q) => s.wt(n, q), my = s.my = {}; const board = signUp(s, 'QRT', 'Tent on fire #209', 0, 8, -8);
    const r = rng('t209'), sc_ = [B(60, .3, 60, '#5f8a52', 30, -.3, 0, NC), B(60, .3, 60, '#557d4e', -32.4, -.3, 0, NC), B(2.4, .12, 60, '#2f7fae', -1.2, -.28, 0, NC), B(.2, .05, 60, '#d8c08a', .1, -.01, 0, NC), B(.2, .05, 60, '#d8c08a', -2.5, -.01, 0, NC)];
    for (let i = 0; i < 90; i++) { const x = -15 + r() * 30, z = -15 + r() * 21; if (x > -6.6 && x < 6.6 && z > -4.3 && z < 4.6) continue; if (x > -2.9 && x < .5) continue; const h = .8 + r(); sc_.push(C(.07, .09, .3, '#6d4a30', x, 0, z, 6), C(0, .34 + r() * .2, h, ['#2f5a44', '#38684a', '#28503f'][i % 3], x, .25, z, 7)); }
    s.add(fuse(G(sc_)));
    const ripples = N(26, i => { const o = B(.05, .012, .3 + r() * .4, '#d6f4ff@.8!', 0, 0, 0, NC); s.add(o); return [o, -2.2 + r() * 2, -6 + r() * 12]; });
    const tent = tent209('#e8603c', '#5a2420').at(TENT[0], 0, TENT[1]).sc(1.35), ghost = tent209('#9fe0ff', '#2b6a92', '@.6!').at(REF[0], 0, REF[1]).sc(1.35); s.add(tent, ghost);
    const flames = [[-.2, .85, .1, 1.1], [.3, .6, .45, .8], [-.45, .35, .55, .65], [.05, 1.0, -.3, .9]].map(([x, y, z, k]) => { const f = PR.flame(.66 * k); f.position.set(TENT[0] + x * 1.35, y * 1.35, TENT[1] + z * 1.35); s.add(f); return f; }), gflames = [[-.1, .9, .1, 1]].map(([x, y, z, k]) => { const f = PR.flame(.45 * k); f.position.set(REF[0] + x, y, REF[1] + z); s.add(f); return f; });
    const smoke = N(6, i => { const o = S(.2, '#4a4658@.55', 0, 0, 0, 1, NC); s.add(o); return o; });
    // the runner's bucket
    const water = C(.15, .15, .04, '#5fd0ff!', 0, .2, 0, 14), bucket = G(C(.19, .14, .27, '#c9ccd4', 0, 0, 0, 14), T(.18, .018, '#8a90a0', 0, .27, 0, 14, undefined, PI), water).at(-.17, .08, .46); s.P.y.torso.add(bucket);
    const ext = G(C(.13, .13, .52, '#e0282e', 0, 0, 0, 16), S(.13, '#e0282e', 0, .52, 0, 1).sc(1, .6, 1), C(.045, .045, .1, '#2a2d36', 0, .57, 0, 8), B(.2, .05, .07, '#2a2d36', .04, .66, 0), rod([-.02, .64, 0], [.24, .28, .08], .028, '#2a2d36'), B(.17, .18, .02, '#ffffff', 0, .18, .125)).at(-.2, -.17, .47); s.P.f.torso.add(ext);
    const spray = N(12, i => { const o = S(.07, '#8fdcff!', 0, 0, 0, 0); s.add(o); return o; });
    const d = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
    // where the runner is: keys [time, x, z]
    const t4 = w(4, 'run'), f4 = w(4, 'fill'), g4 = w(4, 'tent'), t7 = w(7, 'straight') - .1, m7 = w(7, 'first') + .15, a7 = w(7, 'across'), e7 = w(7, '108') + .1, b8 = s.u[7].s, r12 = s.u[11].s - .2, m12 = w(12, 'shortest') + .45, e12 = w(12, '100') + .25;
    const keys = [[t4 - .1, ...YOU], [f4, 0, -1.7], [f4 + .5, 0, -1.7], [g4 + .7, 4.15, 2.3], [t7 - .5, 4.15, 2.3], [t7, ...YOU], [m7, 0, YOU[1]], [a7, 0, YOU[1]], [e7, 4.15, 2.15], [b8, 4.15, 2.15], [b8 + .6, ...YOU], [r12, ...YOU], [m12, ...HIT], [m12 + .15, ...HIT], [e12, 4.05, 2.0]];
    const at = my.at = t => { if (t <= keys[0][0]) return keys[0].slice(1); for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const a = keys[i - 1], b = keys[i], k = eio((t - a[0]) / (b[0] - a[0])); return d(a.slice(1), b.slice(1), k); } return keys[keys.length - 1].slice(1); };
    my.full = t => (t > f4 && t < g4 + .9) || (t > m7 + .2 && t < e7 + .3) || (t > m12 && t < e12 + .2);
    // the point where you might touch the water, sliding up and down the bank
    my.touch = track([[w(9, 'Wherever') - .1, -2.2], [w(9, 'water') + .2, 1.9], [w(9, 'reflection') + .2, -1.4], [w(9, 'real') + .3, .8]]);
    my.m12 = m12; my.e12 = e12;
    const qT = hideLabels(s), FX = 3.25, FZ = 3.3;
    s.sfx.push({ n: 'fire', t: .6, g: .35 }, { n: 'splash', t: f4, g: .35 }, { n: 'splash', t: m7 + .2, g: .3 }, { n: 'swish', t: w(8, 'reflected'), g: .5 }, { n: 'splash', t: m12, g: .3 }, { n: 'splash', t: e12 + .1, g: .6 }, { n: 'fire', t: qT, g: .25 });
    orbit(s, [first(0, 8, -8), [{ t: 1.45 }, { at: [.2, .3, .1], az: 0, el: 56, h: 22.7, fov: 30 }, 1.6], [{ t: qT }, { at: [FX + .45, 1.2, FZ - .2], az: -6, el: 13, h: 4.5, fov: 32 }, 1.0]], .15);
    return t => {
      board(t); ripples.forEach(([o, x, z], i) => { o.position.set(x, -.15, ((z + t * .35 + 6) % 12) - 6); });
      const gq = eo((t - w(8, 'reflected') + .2) / .7); ghost.visible = gq > 0; ghost.sc(1.35, 1.35 * Math.max(.02, gq), 1.35); gflames.forEach(f => { f.visible = gq > .6; f.sc(1 + .12 * sin(t * 13), 1 + .2 * sin(t * 17), 1); });
      const out = cl((t - e12 - .15) / .7); flames.forEach((f, i) => { const k = (1 - out * (i === 2 ? .35 : .5)); f.visible = k > .02; f.sc(k * (1 + .12 * sin(t * 13 + i)), k * (1 + .22 * sin(t * 17 + i * 2)), k); });
      smoke.forEach((o, i) => { const q = ((t * .45 + i / 6) % 1); o.position.set(TENT[0] + .35 * sin(i * 2 + t), 1.2 + q * 1.7, TENT[1] - .2 - q * .4); o.sc(.5 + q * 1.3); o.op = .6 * sin(PI * q); });
      const p = at(t), n = at(t + .08), dx = n[0] - p[0], dz = n[1] - p[1], moving = Math.hypot(dx, dz) > .02; stand(s, 'y', p[0], moving ? .09 * abs(sin(t * 11)) : 0, p[1], 1.2, moving ? Math.atan2(dx, dz) : .15, true, t < qT + .2); water.visible = my.full(t);
      spray.forEach((o, i) => { const q = (t - e12 - i * .035) / .45; o.visible = q > 0 && q < 1; if (o.visible) o.position.set(lerp(p[0] + .2, TENT[0] - .1 + .3 * sin(i * 3), q), .9 + 1.0 * sin(PI * q), lerp(p[1] + .2, TENT[1] + .2 * cos(i * 5), q)); });
      stand(s, 'f', FX, 0, FZ, .95, .1, true, t > qT - .15);
    };
  },
  draw(k) {
    const { s, t } = k, my = s.my, on = (a, d = .3) => k.on(a, d), off = (a, d = .25) => 1 - k.on(a, d);
    if (t < k.at('2')) return;
    { const p = my.at(t); if (t < k.at('8')) k.tag('you', [p[0], 2.3, p[1]], 'b', { k: on('2@Your'), a: off('5'), z: 46 }); }
    { const a = off('7'); k.dim(P3(YOU), [0, .1, YOU[1]], '30 m', 'b', { k: on('2@30', .5), a, z: 48 }); k.dim(P3(TENT, .1), [0, .1, TENT[1]], '50 m', 'r', { k: on('2@50', .5), a, z: 48, dy: 30 }); const q = on('3@60', .5); if (q > 0 && a > 0) { k.dim([.4, .1, YOU[1]], [.4, .1, TENT[1]], '60 m', 'g', { k: q, a, z: 48 }); } }
    // straight to the water first
    { const a = on('7@straight', .2) * off('8'); if (a > 0) { k.path([P3(YOU), [0, .1, YOU[1]], P3(TENT)], 'r', 11, { k: cl((t - k.at('7@straight')) / 1.6), a }); k.tag('30 m', [1.5, .1, YOU[1]], 'r', { k: on('7@water'), a, dy: -40, z: 44 }); k.tag('78 m', [2.5, .1, 0], 'r', { k: on('7@across'), a, dx: 70, z: 44 }); k.tag('108 m', [-3.9, .1, -.4], 'r', { k: on('7@108'), a, z: 64 }); } }
    { const a = on('8@reflected') * off('10'); if (a > 0) k.tag('reflection', [REF[0] + .5, 1.3, REF[1]], 'b', { k: on('8@reflected'), a, dy: -55, z: 46 }); const b = on('8@other') * off('9'); if (b > 0) { const A = k.P([TENT[0] - 1, .1, TENT[1] + 1]), C_ = k.P([REF[0] + 1, .1, REF[1] + 1]); k.arrow(A[0], A[1], C_[0], C_[1], 'b', 9, { k: b, a: b }); } }
    // wherever you touch, the two are the same length
    { const a = on('9@Wherever', .2) * off('10'); if (a > 0) { const H = [0, .1, my.touch(t)]; k.line(P3(YOU), H, 'w', 8, { a }); k.line(H, P3(TENT, .2), 'g', 11, { a }); k.line(H, P3(REF, .2), 'b', 11, { a }); const p = k.P(H); k.disc('', p[0], p[1], 20, 'w', { a }); const eq = on('9@just') * off('10'); if (eq > 0) for (const [E, c] of [[TENT, 'g'], [REF, 'b']]) { const m = k.P([(E[0]) / 2, .15, (E[1] + my.touch(t)) / 2]); k.tag('=', m, c, { k: eq, a: eq, z: 66 }); } } }
    // the straight line, then the same run folded back
    { const a = on('10@shortest', .2) * off('12'); if (a > 0) k.path([P3(YOU), P3(REF)], 'n', 12, { k: cl((t - k.at('10@straight') + .4) / .8), a }); }
    { const a = on('11@60', .2) * off('12'); if (a > 0) { const E = [YOU[0], .1, REF[1]]; k.dim(E, [REF[0], .1, REF[1]], '80 m', 'w', { k: on('11@80', .5), a, z: 50, dy: 46 }); k.dim(P3(YOU), E, '60 m', 'g', { k: on('11@60', .5), a, z: 50, dx: 80 }); k.tag('100 m', [-1.2, .1, .22], 'n', { k: on('11@100'), a, z: 60, dy: -50 }); } }
    { const q = cl((t - k.at('12@So')) / .8); if (q > 0) { k.path([P3(YOU), P3(HIT), P3(TENT)], 'n', 12, { k: q }); k.tag('100 m', [1.5, .1, -1.7], 'n', { k: on('12@100'), z: 64, dy: -30 }); } }
  },
});
export default F;
