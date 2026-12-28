// The normal format, sixth batch: dunes at dawn, eight rooftops in the evening, a model town on a table and a hotel lobby with a wet floor. The firm's sign is part of each place. Runs on core/lesson.mjs
import { PR, Tex, G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, mix, rod, setRod, rr, bake, fuse, mat, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { posePerson } from '../../core/people.mjs';
const F = {}; const NC = { cast: false }, V3 = p => new THREE.Vector3(...p);
// the firm's sign on two posts. It is where the reel starts, then it goes up and away
const board = (s, firm, title, x, y, z, w, h, o) => { const g = G(plate(firm, title, w, h, o), ...[-1, 1].map(q => C(.07, .07, 5, '#8a90a0', q * w * .36, -h / 2 - 5, -.08, 8))).at(x, y, z); s.add(g); return t => { const k = ei((t - 1.5) / 1.1); g.position.y = y + 14 * k; g.visible = k < 1; }; };
const signKey = (x, y, z, w) => [{ t: 0 }, { at: [x, y, z], az: 0, el: 1, h: w * 1.95, fov: 34 }, 0];
const sky = (s, stops) => { const t = new Tex(16, 512, (g, W, H) => { const q = g.createLinearGradient(0, H, 0, 0); stops.forEach(([k, c]) => q.addColorStop(k, c)); g.fillStyle = q; g.fillRect(0, 0, W, H); }, false); s.add(new THREE.Mesh(new THREE.CylinderGeometry(110, 110, 130, 32, 1, true).translate(0, 25, 0), mat('#ffffff!', { ds: true, tex: t, nofog: true }))); };
const put = (p, at, yaw, sc, ex = {}) => { p.root.scale.setScalar(sc); p.root.position.set(...at); p.root.rotation.set(0, yaw, 0); p.root.updateMatrixWorld(true); posePerson(p, { ...p.st, ...ex }); };
// keys [[time, value]] joined smoothly
const track = keys => t => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, x] = keys[i - 1], [b, y] = keys[i]; if (t >= b) v = y; else { if (t > a) v = lerp(x, y, eio((t - a) / (b - a))); break; } } return v; };
const num = (k, str, p, z, c, a = 1, line) => { const g = k.g, v = p.length === 3 ? k.P(p) : p; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (line) { g.lineJoin = 'round'; g.strokeStyle = line; g.lineWidth = z * .2; g.strokeText(str, v[0], v[1]); } g.fillStyle = c; g.fillText(str, v[0], v[1]); g.restore(); };
const fade = (t, a, b, d = .25) => cl((t - a) / d) * (b === undefined ? 1 : 1 - cl((t - b) / d));

// ------------------------------------------------------------------ 397 · three tanks across the desert. One unit is ten kilometres. A can is one tankful: the one on the back of the jeep shows what is in the tank
const KX = km => km / 10 - 7.5;
const can397 = (s) => { const fill = B(.46, 1, .3, '#ffc21f!', 0, .05, .02, NC), g = G(B(.56, .06, .4, '#2c3242'), B(.56, .06, .4, '#2c3242', 0, .86, 0), ...[-1, 1].flatMap(a => [-1, 1].map(b => B(.055, .86, .055, '#2c3242', a * .255, .03, b * .175))), B(.44, .8, .26, '#2a3048@.8', 0, .06, -.02, NC), fill, R(.24, .1, .1, '#2c3242', -.08, .92, 0, .03), C(.05, .05, .12, '#e0383e', .17, .9, 0, 8)); s.add(g); g.lvl = v => { fill.visible = v > .005; fill.scale.y = Math.max(.01, v) * .8; }; return g; };
F.QQ397 = lesson({
  skin: SK.night, n: 15, ask: 5, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'dawn', music: 'western*.55', cy: [800, 920, 610], y0: 980, rowH: 56, rowZ: 44, chipZ: 34,
  look: { sun: [-.55, .6, .55], key: [1.3, 1.05, .85], sky: [.55, .55, .72], ground: [.38, .3, .26], bloom: .14, vig: .18, exp: .98, fog: [.6, .4, .42], fogn: 45, fogf: 140, fogm: .65 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@100', 'tank', '100 km', 'g'], ['3@3', 'fuel', '3 tanks', 'n'], ['3@1', 'carry', '1', 'b'], ['4@150', 'town', '150 km', 'r']],
  work: [['7@3', '2 tanks: first bit driven {g|3} times'], ['8@33', '100 ÷ 3 = {g|33} km', '8@133', ', so {n|133}'], ['10@20', '3 tanks: 100 ÷ 5 = {b|20} km'], ['12@20', '20 + 33 + 100', '12@153', ' = {n|153}']], answer: ['13@yes', 'yes, with 3 km to spare'],
  cast: { p: ['s3 h:crop/brown t:shirt/forest l:char f:black hat:cap/orange nomark', 0, 0, 0, { to: 'none', arm: 'steer' }], c: ['s2 h:side/white t:shirt/sky l:navy f:brown beard:white mo:white nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'p:happy+steer', 4: 'p:worry', 5: 'p:think', 8: 'p:happy', 10: 'p:happy', 12: 'p:grin@153', 14: 'c:flat+shrug@Mondays', 15: 'c:flat+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, man = s.P.c, drv = s.P.p, U = n => s.u[n - 1];
    sky(s, [[0, '#7a4a3a'], [.36, '#f0a878'], [.43, '#ffd9a0'], [.52, '#f7a9a0'], [.66, '#9a86c0'], [1, '#3c4a8a']]);
    s.add(B(240, .2, 240, '#a8703f', 0, -.23, 0, NC), S(2.6, '#fff1c4!', 24, 9, -70, 2));
    { const r = rng('dune397'), L = []; for (let i = 0; i < 46; i++) { const x = -48 + r() * 96, z = -13 - r() * 34, q = 2 + r() * 4.5; L.push(S(q, ['#a86c3c', '#b87c48', '#965c34'][i % 3], x, -q * .22, z, 1).sc(1.9, .36, .9)); } for (let i = 0; i < 14; i++) { const x = -20 + r() * 40, z = 7 + r() * 9, q = 1 + r() * 2; L.push(S(q, '#b07642', x, -q * .3, z, 1).sc(2, .3, 1)); } for (const [x, z, h] of [[-10.6, -2.6, 1.1], [-3.4, -4, .9], [1.6, -3.6, 1], [-13, 1.5, 1]]) L.push(C(.16, .18, h, '#4f8a52', x, 0, z, 8), C(.09, .09, .5, '#4f8a52', x + .36, h * .45, z, 8), B(.36, .14, .14, '#4f8a52', x + .2, h * .42, z), C(.08, .08, .4, '#4f8a52', x - .34, h * .62, z, 8), B(.34, .12, .12, '#4f8a52', x - .18, h * .6, z)); s.add(fuse(G(L))); }
    // the road, with a mark every 10 km
    s.add(B(34, .04, 1.15, '#6d5f66', 0, -.03, 0, NC), ...[-1, 1].map(q => B(34, .012, .07, '#f7ecd8', 0, .012, q * .5, NC)), ...N(16, i => B(.05, .012, .9, '#f7ecd8', KX(i * 10), .012, 0, NC)));
    // the stretches of road that get talked about
    const seg = (a, b, c) => { const m = B(1, .02, .8, c + '!', 0, .02, 0, NC); s.add(m); return (q) => { m.visible = q > .001; m.scale.x = Math.max(.001, (KX(b) - KX(a)) * cl(q)); m.position.x = KX(a) + (KX(b) - KX(a)) * cl(q) / 2; }; };
    const sg = { full: seg(0, 100, '#ffd766'), third: seg(0, 33.3, '#ffd766'), hund2: seg(33.3, 133.3, '#6fe6a6'), a: seg(0, 20, '#78c8ff'), b: seg(20, 53.3, '#ffd766'), c: seg(53.3, 153.3, '#6fe6a6'), ga: seg(20, 53.3, '#8a7a50'), gc: seg(53.3, 153.3, '#5a8a6a') };
    // the town at 150 km, and its petrol station, shut
    const TX = KX(150); { const house = (x, z, c, h) => G(B(1.1, h, .9, c, 0, 0, 0), poly([[-.65, 0], [.65, 0], [0, .5]], 1, '#a5533a', 0, h, 0), B(.24, .42, .02, '#4a3a3a', -.2, 0, .46), Q(.24, .24, '#ffe9a8!', .24, h * .6, .462)).at(x, 0, z); s.add(house(TX + .7, -3.6, '#f1dcc0', .9), house(TX + 2.1, -4.3, '#e8b49a', .8), house(TX - .7, -4.2, '#dfe0d0', 1.3), house(TX + 3.3, -3.4, '#f1d6b0', 1), C(.05, .05, 2.3, '#e9e4da', TX, 0, -.82, 8), poly([[0, 0], [.75, -.2], [0, -.42]], .03, '#e0383e', TX + .02, 2.3, -.82)); }
    const shop = G(B(2.1, 1.25, .8, '#efe6d2', 0, 0, 0), B(2.3, .14, 1.15, '#d8453a', 0, 1.25, .15), texq(1.5, .34, (g, W, H) => { g.fillStyle = '#d8453a'; g.fillRect(0, 0, W, H); g.fillStyle = '#ffffff'; g.font = `${H * .72}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PETROL', W / 2, H * .54); }, 0, 1.6, .5, 0, { glow: 1 }), B(1.0, .9, .03, '#8a90a0', -.42, .02, .41), ...N(6, i => B(1.0, .025, .02, '#666c7c', -.42, .1 + i * .14, .43)), texq(.86, .34, (g, W, H) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, W, H); g.strokeStyle = '#c8322b'; g.lineWidth = H * .1; g.strokeRect(0, 0, W, H); g.fillStyle = '#c8322b'; g.font = `${H * .56}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CLOSED', W / 2, H * .55); }, -.42, .6, .46, 0, { glow: .6 }), R(.3, .75, .26, '#d8453a', .66, 0, .72, .05), B(.2, .16, .02, '#e8f4ff', .66, .46, .86), rod([.81, .55, .72], [.92, .2, .78], .03, '#2c3242')).at(TX + 2.6, 0, -1.7); s.add(shop);
    // the jeep
    const wheel = (x, z) => G(C(.3, .3, .22, '#2a2c34', 0, -.11, 0, 14), C(.13, .13, .24, '#e9e4da', 0, -.12, 0, 8)).rx(PI / 2).at(x, .3, z);
    const jeep = G(R(2.0, .36, 1.0, '#4c8a54', 0, .3, 0, .08), R(.62, .24, .96, '#5c9c62', .66, .64, 0, .08), B(.06, .26, .9, '#bfe4f4', .36, .86, 0), B(.06, .3, .96, '#3c7044', -.98, .62, 0), S(.1, '#fff4c4!', 1.0, .55, .3, 1), S(.1, '#fff4c4!', 1.0, .55, -.3, 1), wheel(.64, .52), wheel(.64, -.52), wheel(-.66, .52), wheel(-.66, -.52)); s.add(jeep); drv.legs.forEach(l => { l.up.visible = l.lo.visible = l.ft.visible = false; });
    const tank = can397(s), stock = N(2, () => can397(s)), cache = N(2, () => can397(s)), cache2 = can397(s);
    // ---- what happens. km of the jeep, what is in its tank, and every can
    const km = [[0, -22]], fu = [[0, 1]], st = [[[0, 0]], [[0, 0]]], ca = [[[0, 0]], [[0, 0]]], c2 = [[0, 0]], sh = [[[0, 0]], [[0, 0]]], cs = [[[0, 0]], [[0, 0]], [[0, 0]]];
    const go = (tr, t0, t1, v) => tr.push([t0, tr[tr.length - 1][1]], [Math.max(t1, t0 + .05), v]);
    const drive = (t0, t1, to, left) => { go(km, t0, t1, to); go(fu, t0, t1, left); s.sfx.push({ n: 'engine', t: t0, g: .18 }); };
    // line 2: drives in, and a full tank is a hundred
    go(km, 1.5, w(2, 'jeep') + .2, 0);
    // line 3: three tankfuls, one in the jeep, and some left on the way
    [0, 1].forEach(i => { go(sh[i], w(3, '3') - .35 + i * .18, w(3, '3') + i * .18, 1); go(st[i], w(3, '3') - .35, w(3, '3') - .3, 1); });
    const lv0 = w(3, 'leave') - .1, lv1 = w(3, 'come') - .1; drive(lv0, lv0 + .9, 28, .72); go(cs[2], lv0 + .95, lv0 + 1.35, 1); go(fu, lv0 + .95, lv0 + 1.4, .3); drive(lv1, lv1 + 1.0, 0, .05);
    const rb = U(4).s; go(cs[2], rb, rb + .4, 0); go(fu, rb, rb + .5, 1);
    // line 7: two tanks. Out, back, out
    const o1 = w(7, 'out') - .2, b1 = w(7, 'back') - .45, o2 = w(7, 'again') - .5;
    go(sh[1], U(7).s, U(7).s + .4, 0);
    drive(o1, b1 - .5, 33.3, .667); go(fu, b1 - .45, b1 - .1, .333); go(ca[0], b1 - .45, b1 - .1, .333); drive(b1, o2 - .5, 0, 0);
    go(st[0], o2 - .45, o2 - .1, 0); go(fu, o2 - .45, o2 - .1, 1); drive(o2, o2 + 1.1, 33.3, .667);
    // line 8: top up, then a full tank from there
    const fl = w(8, 'full') - .1, g133 = w(8, 'So#2') - .1;
    go(fu, fl, fl + .5, 1); go(ca[0], fl, fl + .5, 0); drive(g133, w(8, '133') + .1, 133.3, 0);
    // line 9: start again with three, and drive the first bit five times
    const r9 = U(9).s - .2; go(km, r9, r9 + .9, 0); go(fu, r9 + .5, r9 + .9, 1); [0, 1].forEach(i => go(st[i], r9 + .3, r9 + .8, 1)); go(sh[1], r9 + .3, r9 + .8, 1);
    const t5 = w(9, 'drive') - .2, e5 = w(10, 'burn') - .3, d = (e5 - t5) / 5.9, T5 = [];
    { let q = t5; const out = () => { T5.push(q); drive(q, q + d, 20, .8); q += d; }, pour = (a, b) => { go(fu, q, q + d * .25, .2); go(ca[0], q, q + d * .25, a); if (b) go(ca[1], q, q + d * .25, b); q += d * .25; }, home = () => { T5.push(q); drive(q, q + d, 0, 0); q += d; };
      out(); pour(.6); home(); go(st[0], q, q + d * .2, 0); go(fu, q, q + d * .2, 1); q += d * .2; out(); pour(1, .2); home(); go(st[1], q, q + d * .2, 0); go(fu, q, q + d * .2, 1); q += d * .2; out(); go(fu, q, q + d * .25, 1); go(ca[1], q, q + d * .25, 0); }
    // line 11: what two tanks do, from the 20 km mark
    const a0 = U(11).s - .1, a1 = U(11).e + .1, e = (a1 - a0) / 3.6; { let q = a0; drive(q, q + e, 53.3, .667); q += e; go(fu, q, q + e * .2, .333); go(c2, q, q + e * .2, .333); q += e * .2; drive(q, q + e, 20, 0); q += e; go(ca[0], q, q + e * .2, 0); go(fu, q, q + e * .2, 1); q += e * .2; drive(q, q + e, 53.3, .667); q += e; go(fu, q, q + e * .2, 1); go(c2, q, q + e * .2, 0); }
    const h0 = w(12, '100') - .1; drive(h0, w(12, '153') + .1, 153.3, 0);
    const Km = track(km), Fu = track(fu), St = st.map(track), Ca = ca.map(track), C2 = track(c2), Sh = sh.map(track), Cs = cs.map(track);
    s.D = { Km, Fu, t5, T5, d, o1, b1, o2, lv0, g133, r9, a0, h0, e5 };
    s.sfx.push({ n: 'wrong', t: w(3, '1') + .35, g: .25 }, { n: 'splash', t: fl, g: .25 }, { n: 'ding', t: w(12, '153'), g: .45 }, { n: 'coin', t: w(13, '3'), g: .4 }, { n: 'horn', t: w(13, 'spare') + .2, g: .3 });
    const q = U(14).s - .4; s.labA = t => 1 - cl((t - q) / .3);
    const cam = (t, x, h, o = {}) => [{ t }, { at: [x, .4, o.z ?? .5], az: o.az ?? -26, el: o.el ?? 36, h, fov: 30 }, o.d ?? 1.0];
    const BZ = -7;
    const bs = board(s, 'CITADEL SECURITIES', 'Three tanks across the desert #397', 0, 4, BZ, 6.4, 3.4, { bg: '#10131f', frame: '#ffca45', fz: .062 });
    orbit(s, [signKey(0, 4, BZ, 6.4), cam(.95, -3.4, 19, { d: 1.8 }), cam(w(2, 'jeep') - .5, -6.4, 10.5), cam(w(2, '100') - .8, -2.4, 23), cam(U(3).s - .3, -6.8, 13), cam(U(4).s - .1, .3, 34, { d: 1.3 }), cam(U(7).s - .5, -5.2, 12.5), cam(g133 - .5, -1.3, 29, { d: 1.2 }), cam(r9, -6.1, 11.5), cam(a0 - .2, -3.9, 13), cam(U(12).s - .3, .2, 34), cam(U(13).s + .1, 5.2, 17, { el: 30 }), cam(q, TX + 2.45, 6.6, { z: -1.0, el: 9, az: -4 })], .12);
    return t => {
      bs(t); const x = KX(Km(t)), f = Fu(t);
      jeep.position.set(x, 0, .02); jeep.visible = true; const moving = abs(Km(t + .05) - Km(t - .05)) > .05; if (moving) jeep.position.y = .025 * abs(sin(t * 17));
      // the tank rides on the back
      tank.position.set(x - .56, .68 + jeep.position.y, 0); tank.lvl(f); tank.scale.setScalar(1.05);
      put(drv, [x - .06, .2 + jeep.position.y, .06], PI / 2, .68, { arm: 'steer', camW: V3(s.cams.path(t).eye) });
      // the stock at the start: three cans in a row, empty ones stay, faint
      stock.forEach((o, i) => { const v = St[i](t), a = Sh[i](t); o.visible = a > .01 && v > .004; o.position.set(KX(0) - .2 - i * .72, 0, -1.2); o.scale.setScalar(Math.max(.01, a)); o.lvl(v); o.scale.multiplyScalar(t > U(4).s && t < U(7).s ? 1.35 : 1); });
      cache.forEach((o, i) => { const v = Ca[i](t), on = v > .004 || (t > s.D.b1 - .5 && t < U(9).s - .2 && i === 0); o.visible = on && !(t > U(9).s - .2 && t < t5); o.position.set(KX(t < U(9).s - .2 ? 33.3 : 20) + 1.9 + i * .68, 0, -1.4); o.lvl(v); });
      { const v = C2(t), a = Cs[2](t); if (t < U(7).s) { cache2.visible = a > .01; cache2.position.set(lerp(KX(28) - .56, KX(28), a), lerp(.68, 0, a) + .7 * sin(PI * a), lerp(0, -1.2, a)); cache2.lvl(lerp(0, .42, cl((t - lv0 - .95) / .45))); } else { cache2.visible = v > .004; cache2.position.set(KX(53.3) + 1.9, 0, -1.4); cache2.lvl(v); } }
      // a second can tries to get on, and can't
      { const tr = w(3, '1') - .1, k = (t - tr) / .9; if (k > 0 && k < 1 && Sh[1](t) > .9) { const m = sin(PI * k), o = stock[1]; o.position.set(lerp(KX(0) - .92, KX(Km(t)) - .1, m * .75), 1.3 * m, lerp(-1.2, -.2, m)); } }
      sg.full(fade(t, w(2, '100') - .5) * (t < U(3).s - .2 ? eo((t - w(2, '100') + .5) / .6) : 0));
      sg.third(t >= w(8, '33') - .2 && t < r9 ? 1 : 0); sg.hund2(t >= g133 && t < r9 ? (Km(t) - 33.3) / 100 : 0);
      sg.a(t >= w(10, '20') - .1 && t < a0 ? 1 : (t >= w(12, '20') - .1 ? 1 : 0)); sg.b(t >= w(12, '33') - .1 ? 1 : 0); sg.c(t >= h0 ? (Km(t) - 53.3) / 100 : 0); sg.ga(0); sg.gc(0);
      shop.visible = true;
      put(man, [TX + 2.95, 0, -.8], -.1, .82, { camW: V3(s.cams.path(t).eye), lookW: V3(s.cams.path(t).eye) });
    };
  },
  draw(k) {
    const { t, s, P, g } = k, D_ = s.D, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1]; if (t < 2.2) return;
    const Z = 1.0, at = (km, z = 0, y = 0) => [KX(km), y, z];
    // a distance written under the road
    const mark = (km, str, c, a, dy = 0, z = 44) => { if (a <= 0) return; k.line(at(km, -.55), at(km, .75), c, 7, { a }); const p = P(at(km, .75)); k.tag(str, [p[0], p[1] + 44 + dy], c, { a, z }); };
    // one line for every time the first stretch is driven
    const lane = (i, a, b, t0, t1, c) => { const q = cl((t - t0) / Math.max(.05, t1 - t0)); if (q <= 0) return; const z = .95 + i * .42, fwd = b > a, p = P(at(a, z)), r = P(at(lerp(a, b, q), z)); k.arrow(p[0], p[1], r[0], r[1], c, 9, { h: 24 }); num(k, String(i + 1), [p[0] + (fwd ? -28 : 0) - (fwd ? 0 : -28), p[1]], 34, '#ffffff', 1, '#10131a'); };
    const under = (km, z, str, c, a, z2 = 46) => { if (a <= 0) return; const p = P(at(km, z)); k.tag(str, [p[0], p[1] + 52], c, { a, z: z2 }); };
    const overCan = (km, str, c, a) => { if (a <= 0) return; k.tag(str, P([KX(km), 1.55, -1.2]), c, { a, z: 44, dy: -16 }); };
    // line 2: how far a tank goes
    if (t < U(3).s) { const a = fade(t, w(2, '100') - .2, U(3).s - .3); mark(0, '0', 'w', a); mark(100, '100 km', 'g', a); }
    // the can on the back is the tank
    if (t >= w(2, 'full') - .1 && t < w(2, '100') - .7) { const p = P([KX(D_.Km(t)) - .56, 1.7, 0]); k.tag('full tank', p, 'g', { z: 46, dy: -44, dx: -30 }); }
    // line 3
    if (t >= U(4).s && t < U(7).s - .5) [0, 1, 2].forEach(i => num(k, String(i + 1), P(i ? [KX(0) - .2 - (i - 1) * .72, 1.9, -1.2] : [KX(0) - .56, 2.3, 0]), 40, '#ffffff', fade(t, U(4).s + .3), '#10131a'));
    if (t >= w(3, '3') && t < U(4).s) { [0, 1, 2].forEach(i => { const a = fade(t, w(3, '3') - .2 + i * .18, w(3, 'But') + .1); if (a > 0) num(k, String(i + 1), P(i ? [KX(0) - .2 - (i - 1) * .72, 1.5, -1.2] : [KX(D_.Km(t)) - .56, 2.0, 0]), 48, '#ffffff', a, '#10131a'); }); const b = fade(t, w(3, '1') + .25, w(3, 'So')); if (b > 0) { const p = P([KX(0) + .2, 2.35, 0]); k.cross(p[0] + 90, p[1], 24, 'r', b, 11); } }
    // line 4 to the question: the whole trip
    if (t >= U(4).s && t < U(7).s - .4) { mark(0, '0', 'w', fade(t, U(4).s)); mark(150, '150 km', 'r', fade(t, w(4, '150') - .2), 22); }
    // two tanks: out, back, out
    if (t >= U(7).s && t < D_.g133) { lane(0, 0, 33.3, D_.o1, D_.b1 - .5, 'g'); lane(1, 33.3, 0, D_.b1, D_.o2 - .5, 'w'); lane(2, 0, 33.3, D_.o2, D_.o2 + 1.1, 'g'); under(17, 1.8, '3 times', 'g', fade(t, w(7, '3') - .15, w(8, 'burns') - .1)); under(17, 1.8, '3 × a third = 1 tank', 'g', fade(t, w(8, 'burns'), w(8, '33') - .3), 40); mark(33.3, '33 km', 'g', fade(t, w(8, '33') - .15), 165, 50); if (t >= w(8, 'full') - .1) overCan(33.3 - 6, 'full again', 'g', fade(t, w(8, 'full'))); }
    if (t >= D_.g133 && t < D_.r9) { mark(0, '0', 'w', 1); mark(33.3, '33', 'g', 1); if (t > D_.g133 + .5) under(83, .9, '+100 km', 'n', fade(t, D_.g133 + .5)); mark(133.3, '133 km', 'n', fade(t, w(8, '133') - .1)); }
    // three tanks: five times
    if (t >= D_.t5 && t < D_.a0) { D_.T5.forEach((t0, i) => lane(i, i % 2 ? 20 : 0, i % 2 ? 0 : 20, t0, t0 + D_.d, i % 2 ? 'w' : 'b')); under(10, 2.65, '5 times', 'b', fade(t, w(9, '5') - .1, w(10, '1') - .2)); under(10, 2.65, '5 × a fifth = 1 tank', 'b', fade(t, w(10, '1') - .1, w(10, '20') - .25), 40); mark(20, '20 km', 'b', fade(t, w(10, '20') - .15), 215, 50); const a = fade(t, w(10, '2#2') - .15, U(11).s - .1); if (a > 0) { const p = P([KX(20) - .56, 1.3, 0]); k.tag('1', [p[0] - 80, p[1]], 'n', { a, z: 52 }); const q = P([KX(20) + 1.9, .55, -1.4]); k.tag('2', [q[0] + 80, q[1]], 'n', { a, z: 52 }); } }
    // what two tanks do
    if (t >= D_.a0 && t < U(12).s - .2) { mark(20, '20', 'b', 1); mark(53.3, '+33', 'g', fade(t, D_.a0 + .6)); under(36, 1.35, '2 tanks, as before', 'g', fade(t, D_.a0), 40); }
    // adding it up
    if (t >= U(12).s - .2) { const q = 1 - cl((t - s.u[13].s + .35) / .3); if (t < w(13, 'So') - .1) mark(0, '0', 'w', q * fade(t, U(12).s - .1)); const br = (a, b, str, c, t0) => { const e = fade(t, t0 - .1) * q; if (e <= 0) return; k.dim(at(a, 1.3), at(b, 1.3), '', c, { k: e, a: e }); const p = P(at((a + b) / 2, 1.3)); k.tag(str, [p[0], p[1] + 58], c, { a: e, z: 46 }); };
      if (t < w(13, 'So') - .1) { br(0, 20, '20', 'b', w(12, '20')); br(20, 53.3, '33', 'g', w(12, '33')); br(53.3, 153.3, '100', 'n', w(12, '100')); const a = fade(t, w(12, '153') - .1); if (a > 0) { const p = P(at(76, 1.3)); k.tag('= 153 km', [p[0], p[1] + 165], 'n', { a, z: 62, k: a }); } }
      else { mark(150, 'town 150', 'r', q * fade(t, w(13, 'So'))); const a = q * fade(t, w(13, '3') - .2); if (a > 0) { const p = P(at(151, .75)); k.tag('3 km to spare', [p[0] - 60, p[1] + 180], 'n', { a, z: 54 }); k.line(at(150, .7), at(153.3, .7), 'n', 14, { a }); } } }
    // one tank rides with you
    if (t >= U(7).s && t < U(7).s + 2.0) { const a = fade(t, U(7).s + .1, U(7).s + 1.6); overCan(9, '2 tanks', 'g', a); }
  },
});

// ------------------------------------------------------------------ 101 · up and then down. Eight roofs in a row in the evening, each as high as its number
const H101 = [1, 11, 2, 10, 4, 5, 2, 1], X101 = i => (i - 3.5) * 1.24, Y101 = i => .35 + H101[i] * .46;
const UPR = [[0], [0, 1], [0, 2], [0, 2, 3], [0, 2, 4], [0, 2, 4, 5], [0, 6], [0]], DNR = [[0], [1, 3, 5, 6, 7], [2, 7], [3, 5, 6, 7], [4, 6, 7], [5, 6, 7], [6, 7], [7]];
F.QQ101 = lesson({
  skin: SK.night, n: 14, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'dusk', music: 'funk*.5', cy: [830, 920, 700], y0: 1130, rowH: 56, rowZ: 46, chipZ: 36, factY: 1456,
  look: { sun: [-.35, .55, .75], key: [1.3, 1.02, .9], sky: [.55, .52, .78], ground: [.34, .28, .34], bloom: .14, vig: .2, exp: 1.04, fog: [.7, .45, .55], fogn: 45, fogf: 130, fogm: .55 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@8', 'roofs', '8', 'g'], ['3@left', 'run', 'left to right', 'b'], ['3@up', 'first', 'up', 'n'], ['3@down', 'then', 'down', 'p']],
  work: [['8@3', 'the 10: up {n|3}', '9@4', ', down {b|4}'], ['9@once', '3 + 4 − 1', '9@6', ' = {g|6}'], ['10@6', 'the 11: 2 + 5 − 1 = {g|6}']], answer: ['12@6', '6 roofs'],
  cast: { r: ['s5 h:curly/black t:hoodie/orange l:navy f:white nomark', 0, 0, 0, { to: 'cam' }], s: ['s4 h:bun/black t:apron/teal l:char f:black lash nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 3: 'r:happy', 5: 'r:think', 6: 'r:happy+point', 12: 'r:proud+cheer@6', 13: 's:flat+show', 14: 's:flat+show' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, run = s.P.r, wom = s.P.s, U = n => s.u[n - 1];
    sky(s, [[0, '#2a1f3d'], [.34, '#6b3f6a'], [.41, '#ff9a6a'], [.5, '#e68a9a'], [.68, '#6a62a0'], [1, '#232a55']]);
    s.add(B(120, .2, 60, '#2a2438', 0, -.22, 0, NC), B(120, .04, 1.6, '#4a4258', 0, -.02, 1.7, NC), ...N(30, i => B(.6, .012, .08, '#e9d9a8', -18 + i * 1.3, .03, 1.7, NC)), S(2.2, '#ffe0a0!', -30, 5, -60, 2));
    { const r = rng('far101'), L = [], W = []; for (let i = 0; i < 46; i++) { const x = -34 + r() * 68, z = -9 - r() * 14, h = 1 + r() * 3.6, d = 1.4 + r() * 1.4; L.push([d, h, d, ['#4a3a62', '#55426a', '#3e3458'][i % 3], x, 0, z]); for (let j = 0; j < 4; j++) W.push([.16, .22, .02, '#ffc97a!', x + (r() - .5) * d * .7, .3 + r() * (h - .6), z + d / 2 + .01]); } s.add(bake(L, NC), bake(W, NC)); }
    // the eight buildings
    const COL = ['#b06a5a', '#7d6a96', '#c08a58', '#5f7a94', '#a85c74', '#6f8a6a', '#c27a5c', '#806c9c'];
    const caps = H101.map((n, i) => { const h = Y101(i), x = X101(i); const wins = []; for (let y = h - 1.0; y > .2; y -= .55) wins.push(B(.2, .28, .02, '#ffd58a', x - .24, y, .701), B(.2, .28, .02, (i + Math.round(y * 3)) % 3 ? '#3a3450' : '#ffd58a', x + .24, y, .701)); s.add(fuse(G(B(1.04, h, 1.4, COL[i], x, 0, 0), wins))); return ['#e9dcd4', '#ffca45', '#6fe6a6', '#78c8ff'].map(c => { const m = B(1.12, .13, 1.48, c, x, h - .11, 0); s.add(m); return m; }); });
    // washing on the fifth roof along, and the woman who hung it
    const WX = X101(5), WY = Y101(5); s.add(rod([WX - .5, WY, -.62], [WX - .5, WY + 1.0, -.62], .025, '#d8cbd6'), rod([WX + .5, WY, -.62], [WX + .5, WY + 1.0, -.62], .025, '#d8cbd6'), rod([WX - .5, WY + .96, -.62], [WX + .5, WY + .96, -.62], .01, '#f4ecd8'));
    const wash = [['#f4f4f8', -.3, .36], ['#e8606a', .05, .46], ['#6ab0f0', .34, .3]].map(([c, dx, h]) => { const q = G(Q(.25, h, c, 0, -h / 2, 0), B(.04, .09, .04, '#d8a45a', -.08, -.05, .01), B(.04, .09, .04, '#d8a45a', .08, -.05, .01)).at(WX + dx, WY + .95, -.61); s.add(q); return q; });
    const peg = G(B(.055, .26, .045, '#e8b866', -.034, -.05, 0).rz(.09), B(.055, .26, .045, '#e8b866', .034, -.05, 0).rz(-.09), T(.04, .013, '#8a8f9c', 0, .08, 0, 10)); wom.arms[1].grip.add(peg);
    // the crown that marks the roof being tried as the top
    const crown = G(C(.3, .24, .18, '#ffca45!', 0, 0, 0, 12), ...N(5, i => C(0, .07, .22, '#ffca45!', cos(i * TAU / 5) * .25, .17, sin(i * TAU / 5) * .25, 6))); s.add(crown);
    // ---- the runner: every hop [start, length, to, colour, run number]
    const hops = []; let runNo = 0; const hop = (t, to, c, d = .42) => hops.push([t - d * .7, d, to, c, runNo]); const newRun = () => runNo++;
    // line 3: an example that goes up and then down
    newRun(); hop(w(3, 'skip'), 2, 'n', .6); hop(w(3, 'up'), 4, 'n', .6); hop(w(3, 'down'), 6, 'b', .6);
    newRun(); hop(U(4).s + .5, 0, null, .9);
    newRun(); hop(w(8, '2'), 2, 'n'); hop(w(8, '10#2'), 3, 'n');
    hop(w(9, '5'), 5, 'b'); hop(w(9, '2'), 6, 'b'); hop(w(9, '1#2'), 7, 'b');
    newRun(); hop(w(10, 'try'), 0, null, .7);
    newRun(); hop(w(10, '11#2'), 1, 'n'); hop(w(10, '10'), 3, 'b'); hop(w(10, '5'), 5, 'b'); hop(w(10, '2'), 6, 'b'); hop(w(10, '1#6'), 7, 'b');
    newRun(); hop(U(11).s + .7, 0, null, .8);
    newRun(); const b0 = U(12).s - .1, bw = (w(12, 'roofs') + .2 - b0) / 5; [2, 3, 5, 6, 7].forEach((r, i) => hop(b0 + (i + 1) * bw, r, i < 2 ? 'n' : 'b', Math.min(.42, bw)));
    hops.sort((a, b) => a[0] - b[0]); hops.forEach(h => s.sfx.push({ n: 'pop', t: h[0] + h[1] * .7, g: .25 }));
    const where = t => { let a = 0, b = 0, q = 1, run_ = 0, c = null; for (const h of hops) { if (t < h[0]) break; a = b; b = h[2]; q = cl((t - h[0]) / h[1]); run_ = h[4]; c = h[3]; } return { a, b, q }; };
    // the crown: on the 10, the 11, then each of the others
    const others = [0, 2, 4, 5, 6, 7], o0 = w(11, 'do') - .2, od = (w(11, 'never') - o0) / 6;
    const cr = [[w(6, 'highest') - .2, 1], [U(7).s + .1, 3], [w(7, 'top') - .1, 3], [U(10).s + .2, 1], ...others.map((r, i) => [o0 + i * od, r])];
    const crownAt = t => { let a = cr[0][1], b = cr[0][1], q = 1; for (const [tt, r] of cr) { if (t < tt) break; a = b; b = r; q = cl((t - tt) / .3); } return { a, b, q, on: t >= cr[0][0] && !(t >= w(6, 'check') - .2 && t < U(7).s + .1) && t < U(12).s - .2 }; };
    s.D = { hops, where, others, o0, od, crownAt };
    s.sfx.push({ n: 'ding', t: w(9, '6'), g: .4 }, { n: 'ding', t: w(10, '6'), g: .35 }, ...others.map((r, i) => ({ n: 'tick', t: o0 + i * od, g: .35 })), { n: 'wrong', t: w(11, '7'), g: .25 });
    const q = U(13).s - .35; s.labA = t => 1 - cl((t - q) / .3);
    const BZ = -5, bs = board(s, 'VIRTU FINANCIAL', 'Up and then down #101', 0, 8.6, BZ, 6, 3.3, { bg: '#10131f', frame: '#ffca45' });
    const cam = (t, o = {}, d = 1.0) => [{ t }, { at: o.at || [0, 2.3, 0], az: o.az || 0, el: o.el ?? 8, h: o.h || 19, fov: 30 }, o.d ?? d];
    orbit(s, [signKey(0, 8.6, BZ, 6), cam(.95, { az: 10, el: 12 }, 1.8), cam(w(2, 'numbers') - .3, {}, 1.0), cam(q, { at: [WX - .12, WY + .62, -.3], h: 4.6, el: 4, az: -4, d: .8 })], .1);
    return t => {
      bs(t); const eye = V3(s.cams.path(t).eye), { a, b, q: h } = where(t), e = eio(h);
      const x = lerp(X101(a), X101(b), e), y = lerp(Y101(a), Y101(b), e) + (h < 1 ? (.3 + .07 * abs(a - b)) * sin(PI * h) : 0);
      put(run, [x, y, .28], .1, .76, { camW: eye, lookW: eye, ...(h < 1 ? { arm: 'run' } : {}) });
      // roofs light up
      const C_ = crownAt(t), top = C_.q >= .99 ? C_.b : -1; const col = H101.map(() => 0);
      if (t >= w(2, '8') - .2 && t < w(2, 'numbers') - .1) col.forEach((v, i) => { if (t >= w(2, '8') - .2 + i * .1) col[i] = 1; });
      if (t >= w(6, 'highest') - .2 && t < w(6, 'check') - .2) col[1] = 1;
      if (t >= w(6, 'check') - .2 && t < U(7).s + .1) { const i = Math.floor((t - w(6, 'check') + .2) / .16); if (i >= 0 && i < 8) col[i] = 1; }
      if (t >= w(7, 'climb') - .1 && t < w(7, 'longest#2') - .1) { col[0] = col[2] = 2; col[3] = 1; }
      if (t >= w(7, 'longest#2') - .1 && t < U(8).s - .1) { col[5] = col[6] = col[7] = 3; col[3] = 1; }
      if (t >= U(8).s - .1 && t < U(12).s - .2) { for (const hp of hops) if (hp[3] && t >= hp[0] + hp[1] * .7 && ((t < U(10).s && hp[0] < U(10).s) || (t >= U(10).s && hp[0] >= U(10).s && t < U(11).s))) col[hp[2]] = hp[3] === 'n' ? 2 : 3; if ((t >= w(8, '1#2') - .2 && t < U(10).s) || (t >= w(10, '1#2') - .1 && t < U(11).s)) col[0] = 2; if (top >= 0) col[top] = 1; if (t >= w(9, 'both') - .1 && t < w(9, 'once') + .5) col[3] = sin(t * 13) > 0 ? 2 : 3; if (t >= U(11).s && C_.q >= .99) { UPR[top].forEach(i => col[i] = 2); DNR[top].forEach(i => col[i] = 3); col[top] = 1; } }
      if (t >= U(12).s - .2) { for (const [i, c] of [[0, 2], [2, 2], [3, 1], [5, 3], [6, 3], [7, 3]]) if (i === 0 || t >= b0 + [0, 0, 1, 2, 0, 3, 4, 5][i] * bw - .05) col[i] = c; }
      caps.forEach((c, i) => c.forEach((m, j) => m.visible = j === col[i]));
      crown.visible = C_.on; if (C_.on) { const k = eio(C_.q); crown.position.set(lerp(X101(C_.a), X101(C_.b), k) - .34, lerp(Y101(C_.a), Y101(C_.b), k) + .14 + .5 * sin(PI * C_.q) + .03 * sin(t * 4), .45); crown.scale.setScalar(.66); crown.rotation.y = t; }
      wash.forEach((o, i) => o.rotation.z = .08 * sin(t * 2 + i));
      const talk = t > q; put(wom, [WX - .2, WY, -.2], talk ? .1 : PI - .5, .66, { camW: eye, lookW: talk ? eye : null, arm: talk ? 'show' : 'reach' });
    };
  },
  draw(k) {
    const { t, s, P } = k, D_ = s.D, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1]; if (t < 2.2) return;
    const face = (i, y) => [X101(i), y, .72];
    // the height of each roof
    H101.forEach((n, i) => { const a = cl((t - w(2, 'numbers') + .2 - i * .07) / .25); if (a <= 0) return; const p = P(face(i, Y101(i) - .42)); k.tag(String(n), p, t >= w(6, '11') - .1 && t < w(6, 'check') && i === 1 ? 'g' : 'w', { a, z: 50 }); });
    if (t >= w(2, 'high') - .2 && t < U(3).s) H101.forEach((n, i) => k.line([X101(i) - .42, 0, .73], [X101(i) - .42, Y101(i), .73], 'g', 7, { k: cl((t - w(2, 'high') + .2) / .4), a: 1 - cl((t - U(3).s + .3) / .3) }));
    // the run being talked about, hop by hop
    const arc = (a, b, c, q, al = 1) => { if (q <= 0) return; const pts = N(17, j => { const e = j / 16; return [lerp(X101(a), X101(b), e), lerp(Y101(a), Y101(b), e) + .12 + (.3 + .07 * abs(a - b)) * sin(PI * e), .3]; }); k.path(pts, c, 9, { k: q, a: al }); };
    let prev = 0; for (const h of D_.hops) { const from = prev; prev = h[2]; if (!h[3] || t < h[0]) continue; const gone = D_.hops.find(o => o[4] > h[4] && !o[3]); if (gone && t >= gone[0]) continue; if (h[0] < U(8).s - 1 && t >= U(6).s) continue; if (h[0] >= U(8).s - 1 && h[0] < U(10).s && t >= U(10).s) continue; arc(from, h[2], h[3], cl((t - h[0]) / h[1])); }
    if (t >= w(3, 'left') - .2 && t < w(3, 'skip') - .1) { const a = P([X101(0), Y101(1) + .9, 0]), b = P([X101(3), Y101(1) + .9, 0]); k.arrow(a[0], a[1], b[0], b[1], 'b', 12, { k: cl((t - w(3, 'left') + .2) / .5), h: 36 }); }
    // counts under each roof: up, down, and both together
    const base = i => P([X101(i), 0, .75]);
    const col = (i, up, dn, tot, aU, aD, aT) => { const p = base(i); if (aU > 0) num(k, '↑' + up, [p[0], p[1] + 40], 42, '#6fe6a6', aU, '#10131a'); if (aD > 0) num(k, '↓' + dn, [p[0], p[1] + 90], 42, '#78c8ff', aD, '#10131a'); if (aT > 0) k.tag(String(tot), [p[0], p[1] + 158], 'g', { a: aT, z: 58 }); };
    if (t >= U(7).s && t < U(8).s - .1) { const p = base(3); const a = cl((t - w(7, 'climb') + .1) / .3), b = cl((t - w(7, 'longest#2') + .1) / .3); if (a > 0 && b <= 0) k.tag('longest climb', [p[0] - 190, p[1] + 60], 'n', { a, z: 48 }); if (b > 0) k.tag('longest run down', [p[0] + 190, p[1] + 60], 'b', { a: b, z: 48 }); }
    if (t >= U(8).s - .1 && t < U(12).s - .2) {
      col(3, 3, 4, 6, cl((t - w(8, '3') + .1) / .25), cl((t - w(9, '4') + .1) / .25), cl((t - w(9, '6') + .1) / .25));
      if (t >= U(10).s) col(1, 2, 5, 6, cl((t - w(10, '11#2') + .1) / .25), cl((t - w(10, '1#6') + .1) / .25), cl((t - w(10, '6') + .1) / .25));
      D_.others.forEach((r, j) => { const a = cl((t - D_.o0 - j * D_.od - .2) / .2); col(r, UPR[r].length, DNR[r].length, UPR[r].length + DNR[r].length - 1, a, a, a); });
      const sum = cl((t - w(9, 'once') + .15) / .3) * (1 - cl((t - U(10).s + .2) / .3)); if (sum > 0) { const p = base(3); k.tag('3 + 4 − 1', [p[0] + 170, p[1] + 158], 'g', { a: sum, z: 46 }); }
    }
    if (t >= U(12).s - .2) { [0, 2, 3, 5, 6, 7].forEach((r, i) => { const a = cl((t - (U(12).s - .1) - i * (w(12, 'roofs') + .2 - U(12).s + .1) / 5 + .05) / .2); if (a > 0) { const p = base(r); k.disc(String(i + 1), p[0], p[1] + 70, 34, i < 2 ? 'n' : i === 2 ? 'g' : 'b', { k: a }); } }); }
  },
});

// ------------------------------------------------------------------ 451 · furthest from help. The town is a model on a table. Map points (x, y): stations at (0,0), (8,0), (2,6). All three borders meet at (4,2)
const M = (x, y, h = 0) => [(x - 4) * 1.05, h, -(y - 2.6) * 1.05], ST = [[0, 0], [8, 0], [2, 6]], SC = ['#4f86e8', '#e8a832', '#4fae68'], CELL = [[[0, 0], [4, 0], [4, 2], [1, 3]], [[4, 0], [8, 0], [5, 3], [4, 2]], [[1, 3], [4, 2], [5, 3], [2, 6]]];
F.QQ451 = lesson({
  skin: SK.night, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', music: 'doc*.55', cy: [830, 920, 650], y0: 1080, rowH: 54, rowZ: 44, chipZ: 36,
  look: { sun: [-.5, .85, .45], key: [1.2, 1.1, .98], sky: [.52, .55, .66], ground: [.34, .3, .28], bloom: .12, vig: .22, exp: 1.0, fog: [.2, .18, .24], fogn: 45, fogf: 120, fogm: .4 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@3', 'fire stations', '3', 'r'], ['2@nearest', 'who goes', 'the nearest', 'b'], ['3@longest', 'find', 'longest trip', 'g']],
  work: [['6@nearest', 'colour by the nearest station'], ['7@tie', 'a line: a tie between 2'], ['10@meet', 'go until all {g|3} lines meet']], answer: ['13@same', 'same distance from all 3'],
  cast: { f: ['s2 h:side/grey t:tee/white l:navy f:black mo:grey nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 14: 'f:flat+point', 15: 'f:flat+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, man = s.P.f, U = n => s.u[n - 1];
    sky(s, [[0, '#1c1620'], [.4, '#3a2c34'], [.6, '#2c2838'], [1, '#15182a']]);
    // the room and the table
    s.add(B(80, .2, 80, '#3a2a2c', 0, -5, 0, NC), B(14, .5, 12.4, '#8a5a38', 0, -.62, -.1), B(14.3, .2, 12.7, '#6e4428', 0, -.75, -.1), ...[-1, 1].flatMap(a => [-1, 1].map(b => B(.6, 4.4, .6, '#6e4428', a * 6.4, -5, b * 5.6))), B(10.3, .12, 8.6, '#aca58e', 0, -.12, -.2));
    // streets and little houses of the town
    { const L = [], r = rng('town451'); for (const z of [-3.2, -1.1, 1.0, 3.1]) L.push(B(10.3, .006, .14, '#b9b09a', 0, 0, z, NC)); for (const x of [-3.3, -1.1, 1.1, 3.3]) L.push(B(.14, .007, 8.6, '#b9b09a', x, 0, -.2, NC)); for (let i = 0; i < 90; i++) { const x = -4.9 + r() * 9.8, z = -4.3 + r() * 8.2, mx = x / 1.05 + 4, my = -z / 1.05 + 2.6; const inside = my > -.4 && my < 3 * mx + .9 && my < -mx + 8.9; if (inside) continue; L.push(B(.34, .24, .3, ['#efe6d2', '#e2c4a8', '#cdd6dc'][i % 3], x, 0, z), poly([[-.2, 0], [.2, 0], [0, .17]], .34, ['#a5533a', '#6a6f80'][i % 2], x, .24, z)); } s.add(fuse(G(L))); }
    // the three colours, each bright or faint
    const cells = CELL.map((pts, i) => [0, 1].map(j => { const m = poly(pts.map(([x, y]) => [(x - 4) * 1.05, (y - 2.6) * 1.05]), .03, j ? mix(SC[i], '#aca58e', .62) : SC[i], 0, .025 + i * .001, 0).rx(-PI / 2); s.add(m); return m; }));
    // the stations
    const stations = ST.map(([x, y], i) => { const g = G(R(.9, .6, .7, '#d8453a', 0, 0, 0, .04), B(1.0, .1, .8, SC[i], 0, .6, 0), B(.3, 1.25, .3, '#d8453a', -.32, 0, -.1), B(.38, .12, .38, SC[i], -.32, 1.25, -.1), ...[-.02, .26].map(dx => B(.22, .34, .03, '#f4ecd8', dx, 0, .36)), B(.62, .1, .03, '#ffffff', .12, .42, .36)).at(...M(x + (i === 0 ? -.3 : i === 1 ? .3 : 0), y + (i === 2 ? .45 : -.3))); s.add(g); return g; });
    const truck = G(R(.56, .26, .3, '#e0332a', -.06, .1, 0, .04), R(.2, .3, .3, '#ff6a5a', .3, .1, 0, .05), B(.52, .04, .2, '#e9e9ee', -.08, .38, 0), ...[-.22, .24].flatMap(x => [-1, 1].map(q => C(.09, .09, .06, '#22242c', x, -.03, q * .16, 10).rx(PI / 2).at(x, .09, q * .15)))); s.add(truck);
    const fire = PR.flame(1.7); s.add(fire);
    // the house that turns out to be standing right there
    const house = G(B(1.3, .5, .12, '#f1dcc0', 0, 0, .42), B(.3, .7, .12, '#f1dcc0', -.5, .5, .42), B(.3, .7, .12, '#f1dcc0', .5, .5, .42), B(1.3, .22, .12, '#f1dcc0', 0, 1.2, .42), B(1.3, 1.42, .1, '#5a4038', 0, 0, -.42), ...[-1, 1].map(q => B(.1, 1.42, .84, '#e2c4a8', q * .6, 0, 0)), poly([[-.82, 0], [.82, 0], [0, .62]], 1.08, '#a5533a', 0, 1.42, 0), B(.82, .07, .2, '#fffdf5', 0, .46, .5), ...[-1, 1].map(q => B(.06, .7, .04, '#fffdf5', q * .36, .5, .49)), B(.78, .06, .04, '#fffdf5', 0, 1.17, .49)); s.add(house);
    // ---- where the fire is, in map points
    const fx = [[0, 2.2]], fy = [[0, 1.1]]; const to = (t0, t1, x, y) => { fx.push([t0, fx[fx.length - 1][1]], [t1, x]); fy.push([t0, fy[fy.length - 1][1]], [t1, y]); };
    const l0 = w(3, 'spot') - .1; to(U(3).s, U(3).s + .6, 4.6, 1.4); to(l0, l0 + .6, 2.6, 2.8); to(l0 + .9, l0 + 1.6, 5.2, 1.5);
    to(U(7).s - .2, U(7).s + .5, 4, 1);
    to(U(8).s - .3, U(8).s + .3, 2, .2);
    const e0 = w(8, 'walk') - .2, e1 = w(8, 'edge') + .3; to(e0, e1, 4, .4);
    const l1 = w(9, 'walk') - .2; to(l1, U(9).e, 4, 1.35);
    to(U(10).s, w(10, 'meet') - .1, 4, 2);
    const steps = [[w(11, 'step') - .1, 4, 2.9, 2], [w(11, 'direction') - .1, 3.1, 1.55, 0], [w(11, 'closer') - .1, 4.9, 1.55, 1]]; const sd = .3; for (const [t0, x, y] of steps) { to(t0, t0 + sd, x, y); to(t0 + sd + .45, t0 + 2 * sd + .45, 4, 2); }
    const FX = track(fx), FY = track(fy), q = U(14).s - 1.0;
    s.D = { FX, FY, e0, e1, l1, steps, sd, l0, q };
    s.sfx.push({ n: 'fire', t: w(2, 'fire') - .2, g: .35 }, { n: 'horn', t: w(2, 'nearest') - .1, g: .3 }, { n: 'swoop', t: w(6, 'Colour'), g: .35 }, { n: 'ding', t: w(10, 'meet'), g: .45 }, ...steps.map(x => ({ n: 'pop', t: x[0] + .2, g: .35 })), { n: 'slideup', t: q, g: .35 });
    s.labA = t => 1 - cl((t - q) / .3);
    const BZ = -6, bs = board(s, 'JPMORGAN CHASE', 'Furthest from help #451', 0, 5, BZ, 6.4, 3.4, { bg: '#10131f', frame: '#ffca45' });
    const H = M(4, 2);
    orbit(s, [signKey(0, 5, BZ, 6.4), [{ t: .95 }, { at: [0, 0, -.3], az: 14, el: 52, h: 22, fov: 30 }, 1.8], [{ t: U(3).s }, { at: [0, 0, -.2], az: 0, el: 62, h: 20.8, fov: 30 }, 1.2], [{ t: q }, { at: [H[0], .8, H[2] + .3], az: 0, el: 9, h: 4.3, fov: 30 }, 1.1]], .1);
    return t => {
      bs(t); const eye = V3(s.cams.path(t).eye);
      // colours: nothing until "Colour", then all, then only what is being talked about
      const col = w(6, 'Colour') - .1;
      cells.forEach((c, i) => { const on = t >= col + i * .22; let bright = true; if (t >= w(6, 'everybody') - .1 && t < U(7).s) bright = i === 0; if (t >= U(7).s && t < U(8).s - .2) bright = i < 2; if (t >= U(8).s - .2 && t < U(10).s - .1) bright = i === 0 || (i === 1 && t >= U(9).s); c[0].visible = on && bright; c[1].visible = on && !bright; });
      stations.forEach((g, i) => { const a = back(cl((t - w(2, '3') + .4 - i * .2) / .35)); g.scale.setScalar(Math.max(.01, t < w(2, '3') - .4 ? .01 : a)); g.visible = t >= w(2, '3') - .4 + i * .2; });
      const fx_ = FX(t), fy_ = FY(t), fz = t < q ? cl((t - w(2, 'fire') + .3) / .25) : 1 - cl((t - q) / .4); fire.visible = fz > 0; fire.position.set(...M(fx_, fy_, .05)); fire.scale.set(fz, fz * (1 + .14 * sin(t * 11)), fz); fire.rotation.y = t * 3;
      // the nearest truck goes, then goes home
      const g0 = w(2, 'nearest') - .1, k = eio((t - g0) / .9) * (1 - eio((t - U(3).s + .9) / .8)); truck.visible = t >= w(2, '3') - .3 && t < U(6).s; const A = M(.1, -.05), B_ = M(1.75, .9); truck.position.set(lerp(A[0], B_[0], k), 0, lerp(A[2] + .45, B_[2], k)); truck.rotation.y = .5;
      const up = eo((t - q) / .7); house.visible = t >= q; house.position.set(H[0], -1.9 * (1 - up), H[2]);
      man.root.visible = t >= q; if (t >= q) put(man, [H[0] - .02, -.33 - 1.9 * (1 - up), H[2] + .12], .05, .78, { camW: eye, lookW: eye });
    };
  },
  draw(k) {
    const { t, s, P, g } = k, D_ = s.D, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1]; if (t < 2.2) return;
    const fx = D_.FX(t), fy = D_.FY(t), O = (x, y) => M(x, y, .08), dist = i => Math.hypot(fx - ST[i][0], fy - ST[i][1]);
    // the triangle
    const tri = cl((t - w(3, 'triangle') + .4) / .8); if (tri > 0) k.path([O(0, 0), O(8, 0), O(2, 6), O(0, 0)], 'w', 7, { k: tri, casing: '#10131a' });
    // a line from a station to the fire, with its length beside it
    const reach = (i, c, a, { str, side = 1, m = .5, w: lw = 8, z = 44 } = {}) => { if (a <= 0) return; const p = P(O(...ST[i])), r = P(O(fx, fy)); k.seg(p[0], p[1], r[0], r[1], c, lw, { a, dash: [18, 14] }); if (str === null) return; const L = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, nx = -(r[1] - p[1]) / L * side, ny = (r[0] - p[0]) / L * side; k.tag(str || dist(i).toFixed(1) + ' km', [lerp(p[0], r[0], m) + nx * 52, lerp(p[1], r[1], m) + ny * 52], c, { a, z }); };
    const border = (a, b, c, al, lw = 12) => { if (al > 0) k.line(O(...a), O(...b), c, lw, { a: al }); };
    const AB = [[4, 0], [4, 2]], AC = [[1, 3], [4, 2]], BC = [[5, 3], [4, 2]];
    // line 2: the nearest one goes
    if (t >= w(2, 'nearest') - .1 && t < U(3).s) reach(0, 'b', 1 - cl((t - U(3).s + .3) / .3), { str: 'nearest', side: -1 });
    if (t >= U(3).s + .6 && t < U(6).s && t >= D_.l0 - .5) { const a = cl((t - U(4).s) / .3); if (a > 0) { const p = P(M(fx, fy, 1.2)); k.tag('?', [p[0], p[1] - 40], 'g', { a, z: 76 }); } }
    // line 6: the blue ones
    if (t >= w(6, 'everybody') - .1 && t < U(7).s - .1) { const a = cl((t - w(6, 'everybody') + .1) / .3); for (const [x, y] of [[1.2, 2.1], [2.6, 1.1], [3.2, .4]]) { const p = P(O(x, y)), q = P(O(.35, .3)); k.arrow(lerp(p[0], q[0], .04), lerp(p[1], q[1], .04), lerp(p[0], q[0], .72), lerp(p[1], q[1], .72), 'w', 9, { k: a, h: 26 }); } }
    // line 7: a tie
    if (t >= U(7).s && t < U(8).s - .3) { const a = cl((t - w(7, 'line') + .1) / .3), b = cl((t - w(7, 'exactly') + .3) / .3); border(...AB, 'w', a); reach(0, 'b', b, { side: -1 }); reach(1, 'g', b, { side: 1 }); }
    // line 8: walk to the edge
    if (t >= U(8).s && t < U(9).s - .1) { border(...AB, 'w', cl((t - w(8, 'edge') + .3) / .3)); reach(0, 'b', cl((t - U(8).s - .2) / .3), { side: 1, m: .55 }); if (t >= D_.e0 - .4) { const p = P(O(2, .2)), q = P(O(3.8, .38)); k.arrow(p[0], p[1] + 34, q[0], q[1] + 34, 'w', 9, { k: cl((t - D_.e0 + .4) / .4), h: 26 }); } }
    // line 9: along the line
    if (t >= U(9).s - .1 && t < U(10).s) { border(...AB, 'w', 1); reach(0, 'b', 1, { side: 1, m: .5 }); reach(1, 'g', cl((t - U(9).s + .1) / .3), { side: -1, m: .5 }); }
    // line 10: all three lines
    if (t >= U(10).s && t < U(11).s) { const a = cl((t - w(10, 'all') + .2) / .3); border(...AB, 'w', 1); border(...AC, 'w', a); border(...BC, 'w', a); for (let i = 0; i < 3; i++) reach(i, ['b', 'g', 'n'][i], 1 - a * .15, { str: null }); if (a > 0) { const p = P(O(4, 2)); k.disc('', p[0], p[1], 18, 'r', { k: a }); } }
    // line 11: any step gets closer to somebody
    if (t >= U(11).s && t < U(12).s - .1) { border(...AB, 'w', .5); border(...AC, 'w', .5); border(...BC, 'w', .5); const p0 = P(O(4, 2)); k.disc('', p0[0], p0[1], 14, 'w'); D_.steps.forEach(([t0, x, y, i]) => { if (t < t0 || t > t0 + 2 * D_.sd + .45) return; reach(i, 'r', 1, { str: t > t0 + D_.sd && t < t0 + D_.sd + .45 ? dist(i).toFixed(2) : null, side: i === 1 ? 1 : -1, z: 54, w: 11 }); }); }
    // lines 12 and 13: the same from all three
    if (t >= U(12).s - .1 && t < D_.q) { const a = cl((t - w(12, '4.47') + .15) / .3); for (let i = 0; i < 3; i++) reach(i, ['b', 'g', 'n'][i], cl((t - U(12).s + .1) / .3), { str: a > 0 ? '4.47 km' : null, side: [1, -1, 1][i], m: [.45, .45, .5][i], z: 48, w: 10 });
      const c = cl((t - w(13, 'same') + .3) / .9); if (c > 0) k.path(N(73, j => { const an = j / 72 * TAU + PI / 2; return O(4 + cos(an) * 4.472, 2 + sin(an) * 4.472); }), 'w', 6, { k: c, dash: [6, 16] }); const p = P(O(4, 2)); k.disc('', p[0], p[1], 18 + 4 * sin(t * 6), 'r'); }
  },
});

// ------------------------------------------------------------------ 219 · the wet floor. A hotel lobby, five tiles by five. Row 1 is at the back, column 1 on the left
const TS = 1.6, TP = (r, c, h = 0) => [(c - 3) * TS, h, (r - 3) * TS], WET = [[2, 2], [3, 4], [4, 2]];
F.QQ219 = lesson({
  skin: SK.light, n: 15, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', music: 'lofi*.6', cy: [820, 930, 690], y0: 1070, rowH: 50, rowZ: 44, chipZ: 36,
  look: { sun: [-.4, .9, .45], key: [1.15, 1.08, .98], sky: [.62, .62, .7], ground: [.42, .36, .32], bloom: .08, vig: .14, exp: 1.0, fog: [.9, .84, .76], fogn: 45, fogf: 120, fogm: .4, bgt: [.85, .78, .68], bgb: [.92, .86, .76] },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@5', 'floor', '5 × 5', 'g'], ['3@skid', 'wet tile', 'slide 1 more', 'b'], ['4@fewest', 'find', 'fewest steps', 'r']],
  work: [['6@8', 'dry floor: 4 + 4 = {r|8}'], ['9@2', 'down, then right and skid: {g|2}'], ['10@4', 'down, then right and skid: {g|4}'], ['11@6', 'down 2 more: {g|6}']], answer: ['13@6', '6 steps'],
  cast: { p: ['s3 h:crop/brown t:suit/navy l:navy f:black nomark', 0, 0, 0, { to: 'cam' }], l: ['s6 h:bun/black t:apron/purple l:char f:black lash nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'p:worry', 3: 'p:shock@skid', 5: 'p:think+chin', 6: 'p:think', 9: 'p:happy', 11: 'p:grin, p:proud+cheer@6', 14: 'l:flat+point', 15: 'l:flat+hips', 12: 'p:neutral+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, you = s.P.p, lady = s.P.l, U = n => s.u[n - 1];
    sky(s, [[0, '#d8c8b0'], [.5, '#efe2cc'], [1, '#f6ecd8']]);
    s.add(B(80, .2, 80, '#cfa98c', 0, -.3, 0, NC), B(8.4, .14, 8.4, '#6a5a50', 0, -.16, 0, NC));
    // the tiles
    const tiles = N(25, i => { const r = 1 + (i / 5 | 0), c = 1 + i % 5, [x, , z] = TP(r, c); const q = ['#efe9dc', '#fff0b0', '#c9f0d2'].map((cc, j) => { const m = G(B(1.52, .1, 1.52, (r + c) % 2 && !j ? '#e2dac8' : cc, x, -.1, z), B(.5, .004, .06, '#ffffff', x - .28, .002, z - .42, NC).ry(0)); s.add(m); return m; }); return q; });
    // puddles
    const pud = WET.map(([r, c], i) => { const R_ = rng('pud' + i), g = G(D(.55, '#4aa8e8', 0, .012, 0, 24).rx(-PI / 2), ...N(5, j => D(.2 + R_() * .14, '#4aa8e8', cos(j * 1.3 + i) * .42, .013 + j * .0005, sin(j * 1.3 + i) * .38, 16).rx(-PI / 2)), D(.16, '#d8f2ff', -.18, .02, -.14, 14).rx(-PI / 2), D(.07, '#ffffff', .2, .021, .12, 10).rx(-PI / 2)).at(...TP(r, c)); s.add(g); return g; });
    // the door out, past the far corner
    const door = G(B(.14, 1.9, .2, '#b8862a', -.62, 0, 0), B(.14, 1.9, .2, '#b8862a', .62, 0, 0), B(1.38, .16, .24, '#b8862a', 0, 1.9, 0)); const leaf = G(B(1.1, 1.86, .08, '#7a4428', .55, 0, 0), S(.07, '#ffd766!', .9, .9, .08, 1)).at(-.55, 0, 0); door.add(leaf); door.at(TP(5, 5)[0] + .72, 0, TP(5, 5)[2] + .84).ry(-.7); door.scale.setScalar(.75); s.add(door);
    // round the lobby: desk, plants, pillars
    s.add(G(R(4.4, 1.1, .9, '#7a4a30', 0, 0, 0, .06), B(4.6, .1, 1.05, '#8a6a50', 0, 1.1, 0), S(.14, '#ffd766!', 1.4, 1.32, .1, 1)).at(.6, 0, -14.2), ...[[-5.6, -5.4], [5.7, -4.6], [6, 4.4]].map(([x, z]) => G(C(.34, .26, .6, '#b8862a', 0, 0, 0, 12), S(.55, '#4f8a46', 0, 1.0, 0, 1), S(.35, '#5f9a50', .28, 1.45, 0, 1)).at(x, 0, z)), ...[-7.4, 7.4].flatMap(x => [-7, 0].map(z => C(.42, .42, 4.5, '#efe6d4', x, 0, z, 16))));
    // the cleaner, her mop and her sign, off to the left
    const LX = -6.3, LZ = 2.2;
    const signF = texq(.72, .86, (g, W, H) => { g.fillStyle = '#ffd21f'; g.fillRect(0, 0, W, H); g.fillStyle = '#16181f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${H * .15}px InterX`; g.fillText('CAUTION', W / 2, H * .18); g.lineWidth = W * .035; g.lineJoin = 'round'; g.strokeStyle = '#16181f'; g.beginPath(); g.moveTo(W / 2, H * .34); g.lineTo(W * .72, H * .64); g.lineTo(W * .28, H * .64); g.closePath(); g.stroke(); g.font = `${H * .18}px InterX`; g.fillText('!', W / 2, H * .54); g.font = `${H * .13}px InterX`; g.fillText('WET FLOOR', W / 2, H * .82); }, 0, .5, .2, 0, { res: 500 }); signF.rotation.x = -.2;
    const csign = G(signF, B(.8, .06, .5, '#d8a80f', 0, 0, .05), B(.16, .14, .1, '#ffd21f', 0, .92, .08)).at(LX + .85, 0, LZ + .2).ry(-.12); s.add(csign, rod([LX - .55, .05, LZ + .15], [LX - .4, 1.55, LZ + .1], .035, '#c8a06a'), R(.45, .14, .22, '#8ab0d0', LX - .57, 0, LZ + .16, .05));
    // ---- your walk: [start, end, to row, to col, kind]
    const mv = []; const step = (t0, t1, r, c, kind = 'walk') => mv.push([t0, Math.max(t1, t0 + .1), r, c, kind]);
    // line 3: how a wet tile works, on the far wet one, then back to the corner
    const a0 = U(3).s - .1, a1 = w(3, 'wet') - .35, sk = w(3, 'skid') - .1;
    [[2, 1], [3, 1], [4, 1]].forEach(([r, c], i) => step(a0 + i * (a1 - a0) / 3, a0 + (i + 1) * (a1 - a0) / 3, r, c));
    step(a1, sk, 4, 2); step(sk, w(3, 'more') + .2, 4, 3, 'skid');
    const rb = U(4).s - .1; [[4, 1], [3, 1], [2, 1], [1, 1]].forEach(([r, c], i) => step(rb + i * .32, rb + (i + 1) * .32, r, c));
    // lines 9 to 11: the way through
    const d1 = w(9, 'down') - .2, r1 = w(9, 'step') - .2, s1 = w(9, 'slide') - .1;
    step(d1, d1 + .7, 2, 1); step(r1, w(9, 'wet'), 2, 2); step(s1, w(9, 'here') + .1, 2, 3, 'skid');
    const d2 = w(10, 'Down') - .15, r2 = w(10, 'step') - .15, s2 = w(10, 'slide') - .1;
    step(d2, d2 + .65, 3, 3); step(r2, w(10, 'wet'), 3, 4); step(s2, w(10, 'wall') + .1, 3, 5, 'skid');
    const d3 = w(11, 'down') - .2, d4 = w(11, 'more') - .1; step(d3, d4, 4, 5); step(d4, w(11, 'there') + .1, 5, 5);
    const where = t => { let a = [1, 1], b = [1, 1], q = 1, kind = 'walk'; for (const m of mv) { if (t < m[0]) break; a = b; b = [m[2], m[3]]; q = cl((t - m[0]) / (m[1] - m[0])); kind = m[4]; } return { a, b, q, kind }; };
    s.D = { a0, a1, sk, rb, d1, r1, s1, d2, r2, s2, d3, d4 };
    s.sfx.push(...mv.filter(m => m[4] === 'skid').flatMap(m => [{ n: 'whoosh', t: m[0], g: .35 }, { n: 'splash', t: m[0] - .05, g: .25 }]), { n: 'wrong', t: w(6, '8'), g: .15 }, { n: 'creak', t: w(11, '6') - .2, g: .4 }, { n: 'wrong', t: w(12, 'other'), g: .3 });
    const drops = N(8, i => { const o = S(.07, '#6fc0f0', 0, 0, 0, 0); s.add(o); return o; });
    const q = U(14).s - .8; s.labA = t => 1 - cl((t - q) / .3);
    const BZ = -7.2, bs = board(s, 'HUDSON RIVER TRADING', 'The wet floor #219', 0, 5.4, BZ, 6.6, 3.5, { bg: '#10131f', frame: '#ffca45' });
    orbit(s, [signKey(0, 5.4, BZ, 6.6), [{ t: .95 }, { at: [.1, 0, .2], az: -14, el: 50, h: 20, fov: 30 }, 1.8], [{ t: U(3).s - .4 }, { at: [.3, 0, .1], az: 0, el: 62, h: 19.8, fov: 30 }, 1.2], [{ t: q }, { at: [LX + .15, .9, LZ], az: 4, el: 13, h: 5.4, fov: 30 }, 1.1]], .1);
    return t => {
      bs(t); const eye = V3(s.cams.path(t).eye), m = where(t), e = m.kind === 'skid' ? eo(m.q) : eio(m.q), A = TP(...m.a), B_ = TP(...m.b), x = lerp(A[0], B_[0], e), z = lerp(A[2], B_[2], e), moving = m.q < 1;
      const sl = m.kind === 'skid' && moving, yaw = moving ? Math.atan2(B_[0] - A[0], B_[2] - A[2]) : .05;
      put(you, [x, 0, z], yaw, 1.02, { camW: eye, lookW: moving ? null : eye, ...(sl ? { arm: 'surrender' } : moving ? { base: 'walk', baseT: t - 9, pbase: null, arm: 'rest' } : {}) });
      if (sl) { const lean = sin(PI * m.q) * .42; you.root.rotation.set(-lean, yaw, .12 * sin(t * 18), 'YXZ'); you.root.updateMatrixWorld(true); } else you.root.rotation.order = 'XYZ';
      drops.forEach((o, i) => { o.visible = sl; if (!sl) return; const a = i / 8 * TAU, p = m.q; o.position.set(A[0] + cos(a) * .9 * p, .9 * sin(PI * p) * (.6 + (i % 3) * .2), A[2] + sin(a) * .9 * p); });
      // the puddles show up as they are said, and pulse when they matter
      pud.forEach((g, i) => { const a = back(cl((t - w(2, 'wet') + .15 - i * .12) / .35)); g.visible = t >= w(2, 'wet') - .15 + i * .12; let sc = Math.max(.01, a); if (t >= w(7, 'many') - .2 && t < U(8).s) sc *= 1 + .14 * abs(sin(t * 5)); if (t >= U(8).s && t < w(8, 'But')) sc *= t >= w(8, '3') - .3 + i * .2 ? 1.12 : 1; if (t >= U(6).s && t < U(7).s) sc *= .6; g.scale.setScalar(sc); });
      // which tiles are lit
      tiles.forEach((q_, i) => { const r = 1 + (i / 5 | 0), c = 1 + i % 5; let v = 0; if (t < U(3).s && ((r === 1 && c === 1) || (r === 5 && c === 5 && t > w(2, 'door') - .1))) v = r === 5 ? 2 : 1; if (t >= w(9, 'here') - .15 && t < U(10).s && r === 2 && c === 3) v = 1; if (t >= w(10, 'wall') - .15 && t < U(11).s && r === 3 && c === 5) v = 1; if (t >= w(11, 'there') - .1 && t < U(12).s && r === 5 && c === 5) v = 2; q_.forEach((o, j) => o.visible = j === v); });
      leaf.rotation.y = -1.5 * eio((t - w(11, '6') + .3) / .7);
      put(lady, [LX, 0, LZ], .25, 1.0, { camW: eye, lookW: eye });
    };
  },
  draw(k) {
    const { t, s, P, g } = k, D_ = s.D, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1]; if (t < 2.2) return;
    const O = (r, c) => TP(r, c, .05);
    // one move across the floor: from tile to tile, a little to one side of the middle
    const move = (a, b, c, q, { dash, lw = 13, al = 1 } = {}) => { if (q <= 0 || al <= 0) return null; const p = P(O(...a)), r = P(O(...b)), L = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, ux = (r[0] - p[0]) / L, uy = (r[1] - p[1]) / L; k.arrow(p[0] + ux * 26, p[1] + uy * 26, r[0] - ux * 20, r[1] - uy * 20, c, lw, { k: q, h: 34, a: al, dash }); return [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2, uy, -ux]; };
    const count = (m, n, c, q, side = 1) => { if (m && q > 0) k.disc(String(n), m[0] + m[2] * 52 * side, m[1] + m[3] * 52 * side, 33, c, { k: q }); };
    const pr = (t0, d = .35) => cl((t - t0) / d);
    // line 2: five by five, you, and the door
    if (t >= w(2, '5') - .2 && t < U(3).s - .1) { const a = pr(w(2, '5') - .2), b = pr(w(2, '5#2') - .2), f = 1 - cl((t - U(3).s + .4) / .3); if (f > 0) { for (let i = 1; i <= 5; i++) { if (a > (i - 1) / 5) num(k, String(i), P([TP(1, i)[0], .05, TP(1, i)[2] - 1.15]), 46, '#16203a', f, '#ffffff'); if (b > (i - 1) / 5) num(k, String(i), P([TP(i, 1)[0] - 1.15, .05, TP(i, 1)[2]]), 46, '#16203a', f, '#ffffff'); } } }
    if (t >= w(2, 'corner') - .2 && t < U(3).s - .1) { const p = P(TP(1, 1, 1.5)); k.tag('you', [p[0] - 20, p[1] - 44], 'b', { k: pr(w(2, 'corner') - .2), z: 50 }); }
    if (t >= w(2, 'door') - .1 && t < U(3).s - .1) { const p = P([TP(5, 5)[0] + .4, 1.5, TP(5, 5)[2] + .84]); k.tag('door', [p[0] - 40, p[1] - 50], 'n', { k: pr(w(2, 'door') - .1), z: 50 }); }
    // line 3: one step, two tiles
    if (t >= D_.a1 && t < D_.rb) { const m = move([4, 1], [4, 2], 'g', pr(D_.a1)); if (m) k.tag('1 step', [m[0], m[1] + 70], 'g', { k: pr(D_.a1 + .2), z: 46 }); const m2 = move([4, 2], [4, 3], 'b', pr(D_.sk), { dash: [20, 14] }); if (m2) k.tag('free slide', [m2[0] + 50, m2[1] - 80], 'b', { k: pr(w(3, 'more') - .1), z: 46 }); }
    // line 6: eight on a dry floor
    if (t >= w(6, '8') - .5 && t < U(7).s - .1) { const P4 = [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5]], t4 = w(6, '4') - .2, t8 = w(6, '4#2') - .2; for (let i = 0; i < 8; i++) { const t0 = i < 4 ? t4 + i * .22 : t8 + (i - 4) * .22, m = move(P4[i], P4[i + 1], i < 4 ? 'b' : 'r', pr(t0, .2)); if (t >= t0) count(m, i + 1, i < 4 ? 'b' : 'r', pr(t0, .2), i < 4 ? 1 : -1); } }
    // line 7: skidding is free
    if (t >= U(7).s && t < U(8).s - .1) { const m = move([2, 1], [2, 2], 'g', pr(w(7, '1') - .2)); count(m, 1, 'g', pr(w(7, '1') - .1), 1); const m2 = move([2, 2], [2, 3], 'b', pr(w(7, '2') - .3), { dash: [20, 14] }); if (m2) k.tag('free', [m2[0], m2[1] - 62], 'b', { k: pr(w(7, '2') - .2), z: 50 }); }
    // line 8: three wet ones, and the side to come from
    if (t >= U(8).s - .1 && t < w(8, 'But') - .1) WET.forEach(([r, c], i) => { const p = P(TP(r, c, .05)); k.disc(String(i + 1), p[0] + 62, p[1] - 58, 36, 'b', { k: pr(w(8, '3') - .3 + i * .2) }); });
    if (t >= w(8, 'But') - .1 && t < U(9).s - .1) { const q = pr(w(8, 'side') - .5); for (const [r, c] of [[2, 2], [3, 4]]) move([r, c - 1], [r, c], 'g', q); }
    // lines 9 to 11: the way through, step by step
    if (t >= U(9).s && (t < U(12).s - .1 || t >= U(13).s - .1)) {
      const late = t >= U(13).s - .1;
      const R_ = [[[1, 1], [2, 1], D_.d1, 1], [[2, 1], [2, 2], D_.r1, 2], [[2, 2], [2, 3], D_.s1, 0], [[2, 3], [3, 3], D_.d2, 3], [[3, 3], [3, 4], D_.r2, 4], [[3, 4], [3, 5], D_.s2, 0], [[3, 5], [4, 5], D_.d3, 5], [[4, 5], [5, 5], D_.d4, 6]];
      R_.forEach(([a, b, t0, n], i) => { const q = late ? pr(U(13).s - .1 + i * .12, .2) : pr(t0); const m = move(a, b, n ? 'g' : 'b', q, n ? {} : { dash: [20, 14] }); if (n && q > 0) count(m, n, 'g', q, n % 2 || n === 6 ? -1 : 1); });
    }
    // line 12: five steps would need all three skids, and the last one is behind you
    if (t >= U(12).s - .1 && t < U(13).s - .1) {
      const f = 1 - cl((t - U(13).s + .4) / .25);
      for (const [a, b, n] of [[[1, 1], [2, 1], 1], [[2, 1], [2, 2], 1], [[2, 2], [2, 3], 0], [[2, 3], [3, 3], 1], [[3, 3], [3, 4], 1], [[3, 4], [3, 5], 0]]) move(a, b, n ? 'g' : 'b', 1, { al: .5 * f, ...(n ? {} : { dash: [20, 14] }) });
      const t3 = w(12, 'all') - .2, tl = w(12, 'last') - .1, tb = w(12, 'back') - .2;
      k.tag('5 steps = all 3 skids', P(TP(1, 4)), 'w', { k: pr(w(12, '5') - .1) * f, z: 50 });
      WET.forEach(([r, c], i) => { const p = P(TP(r, c, .05)), bad = i === 2 && t >= tl; k.disc(String(i + 1), p[0] + 56, p[1] - 58, bad ? 42 : 36, bad ? 'r' : 'b', { k: pr(t3 + i * .2) * f }); });
      if (t >= tb) { const a = P(TP(3, 4, .05)), b = P(TP(4, 2, .05)); k.arrow(a[0] - 34, a[1] + 40, b[0] + 74, b[1] + 6, 'r', 14, { k: pr(tb, .45), h: 40, a: f }); const m = P(TP(4, 3.6, .05)); k.tag('backwards', [m[0] + 40, m[1] + 24], 'r', { k: pr(w(12, 'other') - .1) * f, z: 48 }); }
    }
  },
});
export default F;
