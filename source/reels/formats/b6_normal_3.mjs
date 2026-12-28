// The normal format, sixth batch, third file: flooded caves cut open, a garden at dusk with a fire on the way, a beach, and a house cut open from above. The firm's sign is part of each place. Runs on core/lesson.mjs
import { PR, Tex, G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, mix, rod, setRod, rr, bake, fuse, mat, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { posePerson } from '../../core/people.mjs'; import { small } from '../../core/flat.mjs';
const F = {}; const NC = { cast: false }, V3 = p => new THREE.Vector3(...p);
// the firm's sign on two posts. It is where the reel starts, then it goes up and away
const board = (s, firm, title, x, y, z, w, h, o) => { const g = G(plate(firm, title, w, h, o), ...[-1, 1].map(q => C(.07, .07, 5, '#8a90a0', q * w * .36, -h / 2 - 5, -.08, 8))).at(x, y, z); s.add(g); return t => { const k = ei((t - 1.5) / 1.1); g.position.y = y + 16 * k; g.visible = k < 1; }; };
const signKey = (x, y, z, w) => [{ t: 0 }, { at: [x, y, z], az: 0, el: 1, h: w * 1.95, fov: 34 }, 0];
const sky = (s, stops) => { const t = new Tex(16, 512, (g, W, H) => { const q = g.createLinearGradient(0, H, 0, 0); stops.forEach(([k, c]) => q.addColorStop(k, c)); g.fillStyle = q; g.fillRect(0, 0, W, H); }, false); s.add(new THREE.Mesh(new THREE.CylinderGeometry(110, 110, 130, 32, 1, true).translate(0, 25, 0), mat('#ffffff!', { ds: true, tex: t, nofog: true }))); };
const put = (p, at, yaw, sc, ex = {}) => { p.root.scale.setScalar(sc); p.root.position.set(...at); p.root.rotation.set(0, yaw, 0); p.root.updateMatrixWorld(true); posePerson(p, { ...p.st, ...ex }); };
// keys [[time, value]] joined smoothly
const track = keys => t => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, x] = keys[i - 1], [b, y] = keys[i]; if (t >= b) v = y; else { if (t > a) v = lerp(x, y, eio((t - a) / (b - a))); break; } } return v; };
const mover = v0 => { const k = [[0, v0]]; const f = (t0, t1, v) => { const last = k[k.length - 1], a = Math.max(t0, last[0]); k.push([a, last[1]], [Math.max(t1, a + .05), v]); }; f.tr = () => track(k); return f; };
const fade = (t, a, b, d = .25) => cl((t - a) / d) * (b === undefined ? 1 : 1 - cl((t - b) / d));
const pill = { ...SK.night, head: (g, s, y) => { g.save(); g.fillStyle = 'rgba(8,10,17,.86)'; rr(g, 540 - 372, y - 41, 744, 82, 41); g.fill(); g.restore(); small(g, s, 540, y, 46, '#ffffff', { font: 'LMB', z: 38, max: 690 }); } };
const COMMON = { skin: SK.night, cy: [820, 930, 700], y0: 1080, rowH: 54, rowZ: 44, chipZ: 36, headA: k => cl((k.t - 2.2) / .4) };

// ------------------------------------------------------------------ 468 · six flooded caves in a line, cut open. Cave i is at x = (i - 3.5) * 2
const CX = i => (i - 3.5) * 2;
F.QQ468 = lesson({
  ...COMMON, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', music: 'spy*.55', cy: [880, 990, 718],
  look: { sun: [-.4, .7, .6], key: [1.25, 1.15, 1.0], sky: [.55, .6, .78], ground: [.3, .28, .3], bloom: .12, vig: .2, exp: 1.02 },
  facts: [['2@6', 'caves', '6', 'g'], ['2@both', 'you need', 'both tanks', 'g'], ['3@2', 'hook', '2 caves', 'b'], ['3@back', 'end', 'where you start', 'n']],
  work: [['6@10', 'touch both tanks: {r|10} tunnels'], ['8@3', 'tank 1: get to cave {g|3}'], ['8@4', 'tank 6: get to cave {g|4}'], ['12@twice', '1 tunnel × 2 = {n|2}']], answer: ['13@2', '2 tunnels'],
  cast: { p: ['s2 h:side/sand t:shirt/yellow l:navy f:brown mo:sand nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'p:happy', 5: 'p:think', 14: 'p:happy+show', 15: 'p:happy+show' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, man = s.P.p, U = n => s.u[n - 1];
    sky(s, [[0, '#27435c'], [.4, '#9fd0e8'], [.6, '#77b4e0'], [1, '#3a6aaa']]);
    // the rock, the bank on top, the water below
    s.add(B(40, 16, 1.2, '#7a5c4a', 0, -13.7, -.62, NC), B(40, .3, 4, '#6fa04c', 0, 2.3, -2), B(40, .18, 1.25, '#5d8a40', 0, 2.2, -.6, NC));
    { const r = rng('rock468'), L = []; for (let i = 0; i < 150; i++) { const x = -12 + r() * 24, y = -9 + r() * 11, q = .12 + r() * .35; if (y > -2.6 && y < 2.0 && abs(x) < 6.2) continue; L.push(poly(N(6, j => [cos(j * TAU / 6) * q * (1 + r() * .5), sin(j * TAU / 6) * q * .6]), .02, ['#8a6a56', '#6d5042', '#92735c'][i % 3], x, y, 0)); } for (let i = 0; i < 40; i++) L.push(S(.18 + r() * .25, ['#5d8a40', '#79a852'][i % 2], -12 + r() * 24, 2.55, -2.5 - r() * 1.4, 1).sc(1.4, .8, 1)); s.add(fuse(G(L))); }
    const blob = (rx, ry, c, x, y, z, seed) => { const r = rng(seed); return poly(N(14, j => { const a = j * TAU / 14, m = 1 + (r() - .5) * .14; return [cos(a) * rx * m, sin(a) * ry * m]; }), .02, c, x, y, z); };
    // the caves: a bright one and a dim one in the same place, with a gold rim for the one being talked about
    const caves = N(6, i => { const x = CX(i + 1); const rim = blob(.93, 1.62, '#ffd23f!', x, 0, .004, 'c' + i), edge = blob(.86, 1.55, '#3a2c28', x, 0, .012, 'c' + i), lit = blob(.78, 1.45, '#2f8fd0', x, 0, .025, 'c' + i), dim = blob(.78, 1.45, '#1c3350', x, 0, .028, 'c' + i); s.add(rim, edge, lit, dim); return { rim, lit, dim }; });
    const tunnels = N(5, i => { const x = CX(i + 1) + 1; const q = [['#ffd23f!', .9, .004], ['#2f8fd0', .72, .032], ['#1c3350', .72, .035]].map(([c, h, z]) => B(.72, h, .02, c, x, -h / 2, z, NC)); s.add(...q); return q; });
    const tank = () => { const g = G(C(.2, .2, .72, '#ffca2a', 0, -.36, 0, 12), S(.2, '#ffca2a', 0, .36, 0, 1), C(.06, .06, .16, '#c9ccd4', 0, .5, 0, 8), B(.22, .06, .06, '#2c3242', 0, .62, 0), T(.205, .03, '#2c3242', 0, .1, 0, 14).rx(PI / 2)); s.add(g); return g; };
    const tanks = [tank(), tank()];
    // the diver: flat on their front, head towards +x
    const diver = G(R(.62, .34, .3, '#1b2230', -.05, -.17, 0, .14), S(.19, '#e9b896', .42, .03, 0, 2), B(.1, .15, .24, '#8fe6ff', .53, 0, .02), T(.18, .03, '#ff5a3c', .42, .05, 0, 14).ry(PI / 2), C(.1, .1, .5, '#ff5a3c', 0, 0, 0, 10).rz(PI / 2).at(.2, .22, -.02), rod([-.32, -.07, .08], [-.68, -.16, .1], .07, '#1b2230'), rod([-.32, -.07, -.08], [-.68, .06, -.1], .07, '#1b2230'), poly([[0, -.04], [-.34, -.2], [-.34, .12]], .05, '#ffd23f', -.66, -.14, .1), poly([[0, .04], [-.34, -.12], [-.34, .2]], .05, '#ffd23f', -.66, .05, -.1)); s.add(diver);
    const bubbles = N(5, () => { const b = S(.055, '#e8faff@.8!', 0, 0, 0, 1); s.add(b); return b; });
    const pole = rod([0, 0, 0], [1, 0, 0], .035, '#d9dde6'), tip = T(.14, .035, '#d9dde6', 0, 0, 0, 14); s.add(pole, tip);
    // the man on the bank, with sandwiches
    const sand = G(poly([[-.14, 0], [.14, 0], [0, .24]], .1, '#f4d9a0'), B(.2, .04, .11, '#5fae4c', 0, .03, 0)); man.arms[1].grip.add(sand);
    s.add(G(B(.9, .36, .6, '#b5283a', 0, 0, 0), B(.96, .06, .66, '#f4ecd8', 0, .36, 0), poly([[-.16, 0], [.16, 0], [0, .28]], .14, '#f4d9a0', -.2, .42, 0), poly([[-.16, 0], [.16, 0], [0, .28]], .14, '#f4d9a0', .2, .42, 0)).at(5.4, 2.6, -1.3));
    // ---- the diver's x, the hook and the tanks
    const dx = mover(CX(2)), hk = mover(0), dirK = mover(0); let hookTo = [];
    const swim = (t0, t1, cave) => { dx(t0, t1, CX(cave)); };
    const face = (t, left) => dirK(t, t + .3, left ? PI : 0);
    const reach = (t0, t1, t2, cave) => hookTo.push([t0, t1, t2, cave]);
    // line 3: the hook reaches two caves, and you can start anywhere
    reach(w(3, 'hook') - .2, w(3, '2') - .1, U(3).s + 5.0, 4);
    const sa = w(3, 'start') - .2; swim(sa, sa + .7, 4); face(sa + .75, true); swim(sa + 1.05, sa + 1.75, 3); face(w(3, 'finish') - .2, false); swim(w(3, 'finish') - .1, w(3, 'finish') + .5, 4); face(w(3, 'back'), true); swim(w(3, 'back') + .1, w(3, 'started') + .2, 3);
    // line 6: from one end to the other and back
    swim(U(5).s + .3, U(5).s + 2.2, 1); face(U(5).s + 2.3, false);
    const g0 = U(6).s + .9, g1 = w(6, 'back', 0) - .4, g2 = w(6, "That's") - .05; swim(g0, g1, 6); face(g1, true); swim(g1 + .35, g2, 1);
    // line 8: get to cave 3 for the first tank, cave 4 for the last
    face(U(7).s, false); swim(U(7).s + .1, w(7, '2') + .3, 3);
    reach(w(8, "first") - .2, w(8, '3'), w(8, 'last') - .3, 1); swim(w(8, 'last') - .2, w(8, '4') - .2, 4); reach(w(8, '4') - .2, w(8, '4') + .3, U(9).s, 6);
    // line 11: do it
    face(U(11).s - .5, true); swim(U(11).s - .35, w(11, '3') + .1, 3);
    const h1 = w(11, 'Hook') - .1, h1b = w(11, 'Swim') - .15; reach(h1, h1 + .5, h1b, 1);
    face(h1b, false); swim(w(11, 'Swim'), w(11, '4') + .15, 4);
    const h2 = w(11, 'Hook#2') - .1, h2b = w(11, 'Then') - .1; reach(h2, h2 + .5, h2b, 6);
    face(h2b, true); swim(w(11, 'swim#2') - .1, w(11, 'back') + .2, 3);
    const Dx = dx.tr(), Dir = dirK.tr();
    const grab = [[h1 + .55, h1b, 1, 3], [h2 + .55, h2b, 6, 4]];
    s.D = { Dx, g0, g1, g2, hookTo, h1, h2 };
    s.sfx.push({ n: 'splash', t: w(3, 'hook') - .3, g: .3 }, { n: 'wrong', t: w(7, 'But'), g: .25 }, { n: 'click', t: h1 + .5, g: .5 }, { n: 'click', t: h2 + .5, g: .5 }, { n: 'ding', t: w(10, '1'), g: .35 }, { n: 'splash', t: g0, g: .25 });
    const q = U(14).s - .9; s.labA = t => 1 - cl((t - q) / .3);
    const BZ = -3.5, bs = board(s, 'EY', 'Air in the caves #468', 0, 9, BZ, 6, 3.3, { bg: '#10131f', frame: '#ffca45', fz: .075 });
    orbit(s, [signKey(0, 9, BZ, 6), [{ t: .95 }, { at: [0, .7, 0], az: 0, el: 5, h: 23, fov: 30 }, 1.8], [{ t: q }, { at: [3.95, 4.08, -.9], az: 0, el: 5, h: 7.4, fov: 30 }, 1.0]], .08);
    return t => {
      bs(t); const eye = V3(s.cams.path(t).eye);
      // which caves are lit
      const on = N(6, () => 1), rim = N(6, () => 0);
      const appear = i => t >= w(2, '6') - .25 + i * .13;
      if (t < w(2, '6') + .9) on.forEach((v, i) => on[i] = appear(i) ? 1 : 0);
      if (t >= w(2, 'first') - .15 && t < w(2, 'tank#2') - .1) rim[0] = 1;
      if (t >= w(2, 'last') - .15 && t < U(3).s) rim[5] = 1;
      if (t >= w(7, 'stop') - .1 && t < U(8).s) rim[2] = rim[3] = 1;
      if (t >= w(8, '3') - .1 && t < U(9).s) rim[2] = 1;
      if (t >= w(8, '4') - .1 && t < U(9).s) rim[3] = 1;
      const x1 = w(9, '2') - .1, x2 = w(9, '2#2') - .1;
      if (t >= x1) on[0] = on[1] = 0; if (t >= x2) on[4] = on[5] = 0;
      if (t >= U(10).s && t < U(14).s) { if (t < w(10, 'there') - .1) rim[2] = rim[3] = 1; }
      caves.forEach((c, i) => { c.lit.visible = !!on[i]; c.dim.visible = !on[i]; c.rim.visible = !!rim[i]; });
      tunnels.forEach(([g, lit, dim], i) => { const gone = (t >= x1 && i < 2) || (t >= x2 && i > 2); const talk = t >= w(2, 'tunnels') - .2 && t < w(2, 'tunnels') + .8; lit.visible = !gone; dim.visible = gone; g.visible = talk || (i === 2 && t >= w(10, '1') - .2 && t < U(11).s) || (i === 2 && t >= U(12).s && t < U(14).s); });
      // the diver
      const x = Dx(t), y = .05 * sin(t * 2.2), dir = Dir(t); diver.position.set(x, y, .4); diver.rotation.y = dir; diver.scale.setScalar(1.3); diver.visible = t > w(3, 'long') - .5;
      bubbles.forEach((b, i) => { const k = (t * .7 + i / 5) % 1; b.visible = diver.visible && k < .8; b.position.set(x + (dir > 1.5 ? -.45 : .45) + .08 * sin(i * 3 + t * 4), y + .2 + k * .9, .45); });
      // the hook
      let h = null, hq = 0; for (const [a, b, c, cave] of hookTo) if (t >= a && t < c + .3) { h = cave; hq = eio((t - a) / Math.max(.1, b - a)) * (1 - eio((t - c) / .3)); }
      const far = h ? lerp(x, CX(h), hq) : x; pole.visible = tip.visible = hq > .03; if (pole.visible) { setRod(pole, [x, y - .05, .55], [far, -.02, .55]); tip.position.set(far + (far > x ? .1 : -.1), -.14, .55); }
      // the tanks: home, or hooked and then carried
      tanks.forEach((o, i) => {
        const home = [CX(i ? 6 : 1), -.45, .3], a = back(cl((t - w(2, 'tank' + (i ? '#2' : '')) + .1) / .35)); o.visible = t >= w(2, 'tank' + (i ? '#2' : '')) - .1; o.scale.setScalar(Math.max(.01, a)); o.position.set(...home);
        const [ta, tb, from, at] = grab[i]; if (t >= ta) { const k = eio((t - ta) / Math.max(.15, tb - ta)), slot = x + (i ? -.25 : .15); o.position.set(lerp(home[0], slot, k), lerp(home[1], i ? -.95 : -.95, k), lerp(.3, .5, k)); o.scale.setScalar(1 - .25 * k); }
      });
      const q_ = t > U(14).s - .9;
      put(man, [3.6, 2.6, -1.0], q_ ? 0 : -.2, 1.45, { camW: eye, lookW: eye, arm: q_ ? 'show' : 'hold' });
    };
  },
  draw(k) {
    const { t, s, P, g } = k, D_ = s.D, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1]; if (t < 2.2) return;
    // cave numbers, under each cave
    N(6, i => { const a = cl((t - w(2, '6') + .25 - i * .13) / .25); if (!a) return; const gone = (t >= w(9, '2') - .1 && i < 2) || (t >= w(9, '2#2') - .1 && i > 3); k.tag(String(i + 1), P([CX(i + 1), -2.0, .1]), gone ? 's' : (i === 2 || i === 3) && t >= w(8, '3') - .1 && !(i === 3 && t < w(8, '4') - .1) ? 'g' : 'w', { a: a * (gone ? .55 : 1), z: 56 }); });
    // the hook reaches two caves: count them
    const count = (from, to, a, c) => { if (a <= 0) return; const d = Math.sign(to - from); N(abs(to - from), j => { const p = P([CX(from + d * j), 1.75, .2]), q = P([CX(from + d * (j + 1)), 1.75, .2]), mx = (p[0] + q[0]) / 2, my = p[1] - 62; k.pts(N(9, e => [lerp(p[0], q[0], e / 8), p[1] - 40 * sin(PI * e / 8)]), c, 8, { a }); k.tag(String(j + 1), [mx, my], c, { a, z: 44 }); }); };
    count(2, 4, fade(t, w(3, '2') - .15, w(3, 'start') - .3), 'b');
    if (t >= w(3, 'start') - .2 && t < w(3, 'finish') - .2) k.tag('start anywhere', P([0, 2.0, .2]), 'n', { z: 46 });
    if (t >= w(3, 'finish') - .1 && t < U(4).s) k.tag('end where you started', P([0, 2.0, .2]), 'n', { z: 46 });
    // line 6: the whole way there and back, counted
    if (t >= D_.g0 && t < U(8).s - .2) {
      const tt = Math.min(t, D_.g2), there = cl((D_.Dx(Math.min(t, D_.g1)) - CX(1)) / 2, 0, 5), back_ = t > D_.g1 ? cl((CX(6) - D_.Dx(tt)) / 2, 0, 5) : 0, n = Math.round(there + back_), a = 1 - cl((t - U(8).s + .5) / .3);
      N(5, i => { if (there > i + .5) { const p = P([CX(i + 1) + 1, 1.75, .2]); k.arrow(p[0] - 50, p[1], p[0] + 50, p[1], 'r', 9, { a, h: 26 }); } if (back_ > 4.5 - i) { const p = P([CX(i + 1) + 1, -2.65, .2]); k.arrow(p[0] + 50, p[1], p[0] - 50, p[1], 'r', 9, { a, h: 26 }); } });
      k.tag(`${n} tunnel${n === 1 ? '' : 's'}`, P([0, -3.2, .2]), 'r', { a, z: 60 });
      if (t >= w(7, 'But') - .05) { const p = P([0, -3.2, .2]); k.cross(p[0] + 205, p[1], 28, 'r', cl((t - w(7, 'But')) / .3)); }
    }
    // line 7 and 8: stop two short of each end
    count(1, 3, t >= w(7, '2') - .15 && t < U(8).s + .2 ? 1 : fade(t, w(8, '3') - .2, U(9).s - .2), 'g');
    count(6, 4, t >= w(7, 'each') - .15 && t < U(8).s + .2 ? 1 : fade(t, w(8, '4') - .2, U(9).s - .2), 'g');
    // line 9: the caves you never need to go in
    [[0, w(9, '2')], [1, w(9, '2')], [4, w(9, '2#2')], [5, w(9, '2#2')]].forEach(([i, a]) => { if (t >= a - .1 && t < U(14).s) { const p = P([CX(i + 1), -2.75, .1]); k.cross(p[0], p[1], 27, 'r', cl((t - a + .1) / .3)); } });
    if (t >= w(10, '1') - .15 && t < U(11).s - .2) k.tag('1 tunnel', P([CX(3) + 1, -2.9, .2]), 'g', { z: 50 });
    if (t >= U(11).s - .3 && t < U(12).s) { const p = P([CX(3), 2.15, .2]); k.tag('start', p, 'n', { z: 46, a: fade(t, w(11, '3') - .1) }); }
    // line 12: that one tunnel, once each way
    const go = (y, d, a, str) => { if (a <= 0) return; const p = P([CX(3), y, .5]), q = P([CX(4), y, .5]); if (d > 0) k.arrow(p[0], p[1], q[0], q[1], 'n', 12, { h: 34, a }); else k.arrow(q[0], q[1], p[0], p[1], 'n', 12, { h: 34, a }); k.tag(str, [(p[0] + q[0]) / 2, p[1] + (d > 0 ? -52 : 52)], 'n', { a, z: 46 }); };
    go(2.15, 1, fade(t, w(12, 'go') - .15, U(14).s - .9), 'go: 1'); go(-2.5, -1, fade(t, w(12, 'back') - .2, U(14).s - .9), 'back: 2');
  },
});

// ------------------------------------------------------------------ 273 · the garden, 12 metres, a sprinkler at every metre. One unit is one metre
const R273 = [4, 0, 0, 2, 2, 2, 1, 2, 1, 1, 1, 2, 1], SX = m => m - 6, PICK = [0, 5, 7, 11], REACH = [4, 7, 9, 12];
F.QQ273 = lesson({
  ...COMMON, n: 14, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'dusk', music: 'heist*.55', cy: [860, 960, 720],
  look: { sun: [-.5, .6, .62], key: [1.3, 1.05, .9], sky: [.55, .52, .76], ground: [.34, .28, .3], bloom: .16, vig: .2, exp: 1.02, fog: [.55, .3, .34], fogn: 45, fogf: 130, fogm: .55 },
  facts: [['2@12', 'garden', '12 m', 'g'], ['3@reach', 'number', 'its reach each way', 'b'], ['3@broken', '0', 'broken', 'r']],
  work: [['6@4', '1st: wet up to {b|4}'], ['8@7', '2nd: wet up to {b|7}'], ['9@9', '3rd: wet up to {b|9}'], ['10@12', '4th: wet up to {b|12}']], answer: ['12@4', '4 sprinklers'],
  cast: { a: ['s4 h:bun/brown t:dress/pink l:char f:black lash nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'a:worry', 3: 'a:worry', 6: 'a:think', 10: 'a:happy', 13: 'a:flat+shrug', 14: 'a:flat+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, wom = s.P.a, U = n => s.u[n - 1];
    sky(s, [[0, '#2a1d30'], [.37, '#7a3b4a'], [.43, '#ff8a4a'], [.5, '#c4607a'], [.66, '#54508a'], [1, '#1d2450']]);
    s.add(B(90, .2, 60, '#35503a', 0, -.36, -28, NC), B(14.2, .3, 2.6, '#4f7a42', 0, -.32, -.6, NC), B(14.2, 3.2, .3, '#5a3d30', 0, -3.5, .55, NC), B(90, 8, .2, '#3b2a28', 0, -11.4, .5, NC));
    { const r = rng('g273'), L = []; for (let i = 0; i < 130; i++) L.push(C(0, .06, .14 + r() * .16, '#6a9a50', -7 + r() * 14, -.03, -1.8 + r() * 1.3, 4)); for (let i = 0; i < 19; i++) { const x = -9 + i; L.push(B(.16, 1.2, .08, '#8a6a58', x, -.1, -2.6)); } L.push(B(19, .1, .06, '#8a6a58', 0, .75, -2.56)); for (let i = 0; i < 26; i++) { const x = -26 + r() * 52, z = -16 - r() * 16, h = 1.6 + r() * 2.6; L.push(C(0, .7 + r() * .6, h, '#2a2234', x, -.5, z, 6)); } s.add(fuse(G(L))); }
    // the fire, far off
    const flames = N(9, i => { const f = PR.flame(.7 + (i * 7 % 5) * .25); f.position.set(-9 + i * .55 + (i % 3) * .2, .1 + (i % 2) * .2, -15 - (i % 4)); s.add(f); return f; });
    // the ground, one metre at a time: dry, then wet
    const cells = N(12, i => { const dry = B(.96, .24, 1.0, i % 2 ? '#8a6238' : '#9a7044', SX(i + .5), -.24, 0, NC), wet = B(.96, .25, 1.02, i % 2 ? '#2f7fd0' : '#3f92e0', SX(i + .5), -.24, 0, NC); s.add(dry, wet); return [dry, wet]; });
    const heads = N(13, i => { const broken = !R273[i], g = G(C(.07, .09, .42, broken ? '#6a6a74' : '#d9dde6', 0, 0, 0, 8), C(.17, .17, .1, broken ? '#8a5048' : '#ffb93d', 0, .42, 0, 12), S(.08, broken ? '#8a5048' : '#ffb93d', 0, .55, 0, 1)).sc(1.3, 1.15, 1.3).at(SX(i), 0, .25); if (broken) g.rotation.z = i === 1 ? .45 : -.4; s.add(g); return g; });
    const drops = N(150, i => { const d = S(.05, '#bfe8ff!', 0, 0, 0, 0); s.add(d); return d; });
    // washing line at the far end, and the woman who hung it
    s.add(rod([2.5, 0, -1.5], [2.5, 2.9, -1.5], .05, '#d8cbd6'), rod([6.2, 0, -1.5], [6.2, 2.9, -1.5], .05, '#d8cbd6'), rod([2.5, 2.85, -1.5], [6.2, 2.85, -1.5], .018, '#f4ecd8'));
    const wash = [['#f4f4f8', 3.0, .95, .6], ['#e8606a', 3.75, 1.2, .55], ['#6ab0f0', 5.45, .8, .7]].map(([c, x, h, wd]) => { const q = G(Q(wd, h, c, 0, -h / 2, 0), B(.07, .14, .07, '#d8a45a', -wd * .36, -.08, .01), B(.07, .14, .07, '#d8a45a', wd * .36, -.08, .01)).at(x, 2.84, -1.48); s.add(q); return q; });
    const drips = N(18, () => { const d = S(.045, '#bfe8ff!', 0, 0, 0, 0); d.scale.y = 1.8; s.add(d); return d; });
    // ---- which sprinklers are running, and since when
    const t6 = w(6, 'covers') - .2, t8 = w(8, 'this') - .1, t9 = w(9, 'best') - .1, t10 = w(10, 'This') - .1, ON = [t6, t8, t9, t10];
    const demo = [w(3, 'both') - .5, U(4).s];
    s.D = { ON, demo };
    s.sfx.push({ n: 'fire', t: w(2, 'fire') - .2, g: .35 }, ...ON.map(x => ({ n: 'splash', t: x, g: .28 })), { n: 'wrong', t: w(3, 'broken'), g: .2 }, { n: 'ding', t: w(10, '12'), g: .45 }, { n: 'splash', t: U(13).s - .3, g: .4 });
    const q = U(13).s - .9; s.labA = t => 1 - cl((t - q) / .3);
    const BZ = -4, bs = board(s, 'BLOOMBERG', 'Sprinklers along the garden #273', 0, 9, BZ, 6.6, 3.4, { bg: '#10131f', frame: '#ffca45', fz: .055 });
    orbit(s, [signKey(0, 9, BZ, 6.6), [{ t: .95 }, { at: [0, .8, 0], az: 0, el: 14, h: 24, fov: 30 }, 1.8], [{ t: q }, { at: [4.3, 1.7, -1.2], az: -6, el: 8, h: 8.4, fov: 30 }, 1.1]], .08);
    return t => {
      bs(t); const eye = V3(s.cams.path(t).eye);
      flames.forEach((f, i) => { f.flick(t + i); f.visible = t > w(2, 'fire') - .3 - (i % 3) * .1; });
      heads.forEach((h, i) => { const a = back(cl((t - w(2, 'sprinkler') + .1 - i * .06) / .3)); h.visible = t >= w(2, 'sprinkler') - .1 + i * .06; h.scale.set(1.3 * Math.max(.01, a), 1.15 * Math.max(.01, a), 1.3 * Math.max(.01, a)); const j = PICK.indexOf(i); h.position.y = j >= 0 && t >= ON[j] - .1 && t < U(13).s ? .06 : 0; });
      // the wet metres
      let upto = 0; ON.forEach((a, j) => { if (t >= a) upto = lerp(j ? REACH[j - 1] : 0, REACH[j], eio((t - a) / .7)); });
      cells.forEach(([dry, wet], i) => { const ww = upto >= i + .9; wet.visible = ww; dry.visible = !ww; });
      // the spray
      const run = []; PICK.forEach((p, j) => { if (t >= ON[j]) run.push([p, cl((t - ON[j]) / .6)]); }); if (t > demo[0] && t < demo[1]) run.push([4, cl((t - demo[0]) / .6) * (1 - cl((t - demo[1] + .3) / .3))]);
      let n = 0; const spray = (x, r, k, m, hi) => { for (let j = 0; j < m && n < drops.length; j++) { const d = drops[n++], u = (t * 1.3 + j / m) % 1, side = j % 2 ? 1 : -1, xx = x + side * r * u * k; d.visible = k > .02 && xx >= -6.05 && xx <= 6.05; d.position.set(xx, .55 + hi * 4 * u * (1 - u) - .55 * u, .3); } };
      run.forEach(([p, k]) => spray(SX(p), R273[p], k, 28, .5 + R273[p] * .3));
      while (n < drops.length) drops[n++].visible = false;
      const soak = cl((t - U(12).s) / .6);
      wash.forEach((o, i) => { o.rotation.z = (.09 - .06 * soak) * sin(t * 2 + i); o.scale.y = 1 + .12 * soak; });
      const soaked = t > U(12).s - .2; drips.forEach((d, i) => { const u = (t * .9 + i * .37) % 1, onHer = i % 2; d.visible = soaked && u < .85; d.position.set(onHer ? 4.6 + ((i * 7) % 9 - 4) * .11 : [3.0, 3.75, 5.45][i % 3] + ((i * 5) % 7 - 3) * .08, (onHer ? 2.3 : 1.9) - u * u * 1.5, onHer ? -.55 : -1.4); });
      const talk = t > q; put(wom, [4.6, 0, -1.0], talk ? -.15 : -.3, 1.45, { camW: eye, lookW: eye, arm: talk ? 'show' : 'rest' });
    };
  },
  draw(k) {
    const { t, s, P, g } = k, D_ = s.D, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1]; if (t < 2.2) return;
    const on = D_.ON;
    // metres along the ground, and each sprinkler's reach under them
    const rule = cl((t - w(2, '12') + .2) / .8);
    N(13, i => { if (rule * 13 <= i) return; const p = P([SX(i), -.95, .7]); k.seg(p[0], p[1] - 46, p[0], p[1] - 26, 's', 5); k.tag(String(i), p, 's', { z: 33, plain: true }); });
    // which ones are being looked at
    let look = null, best = -1;
    if (t >= w(6, 'biggest') - .1 && t < U(7).s) { look = [0]; best = 0; }
    if (t >= w(7, 'only') - .1 && t < U(9).s) { look = [3, 4, 5]; if (t >= w(8, 'this') - .1) best = 5; }
    if (t >= w(9, 'Which') - .1 && t < U(10).s) { look = [6, 7, 8]; if (t >= w(9, 'best') - .1) best = 7; }
    if (t >= U(10).s && t < U(11).s) { look = [9, 10, 11]; if (t >= w(10, 'This') - .1) best = 11; }
    N(13, i => { const a = cl((t - w(3, 'reach') + .5 - i * .08) / .25); if (!a) return; const p = P([SX(i), -2.05, .7]), broken = !R273[i], j = PICK.indexOf(i), chosen = j >= 0 && t >= on[j];
      const dim = look ? !(look.includes(i)) && !chosen : t >= U(11).s && j < 0;
      k.tag(String(R273[i]), p, broken ? 'r' : chosen ? 'g' : i === best || (look && look.includes(i)) ? 'w' : 'b', { a: a * (dim ? .35 : 1), z: 48 });
      if (broken && t >= w(3, 'broken') - .1) { const h = P([SX(i), 1.15, .3]); k.cross(h[0], h[1], 16, 'r', cl((t - w(3, 'broken') + .1) / .3), 8); } });
    if (t >= w(3, 'reach') + .3) k.tag('reach, in metres', P([0, -3.15, .7]), 'b', { z: 36, plain: true, a: fade(t, w(3, 'reach') + .3) });
    // a range: how far one sprinkler reaches each way
    const bar = (i, lv, c, a, str) => { if (a <= 0) return; const lo = Math.max(0, i - R273[i]), hi = Math.min(12, i + R273[i]), y = 1.7 + lv * .95, p = P([SX(lo), y, .3]), q = P([SX(hi), y, .3]), m = P([SX(i), y, .3]), b = P([SX(i), .65, .3]); k.line([SX(i), .65, .3], [SX(i), y, .3], c, 4, { a: a * .8, dash: [10, 10] }); k.seg(p[0], p[1], q[0], q[1], c, 12, { a }); for (const e of [p, q]) k.seg(e[0], e[1] - 18, e[0], e[1] + 18, c, 8, { a }); g.save(); g.globalAlpha *= a; g.beginPath(); g.arc(m[0], m[1], 13, 0, TAU); g.fillStyle = '#ffffff'; g.fill(); g.restore(); if (str) k.tag(str, [q[0] + 16, q[1]], c, { a, z: 36, al: 'left' }); };
    // line 3: one of them, both ways
    if (t > D_.demo[0] && t < D_.demo[1]) { const a = fade(t, D_.demo[0], D_.demo[1] - .3); bar(4, 1, 'b', a); const m = P([SX(4), 2.65, .3]), l = P([SX(2), 2.65, .3]), r = P([SX(6), 2.65, .3]); k.tag('2', [(l[0] + m[0]) / 2, m[1] - 46], 'b', { a, z: 46 }); k.tag('2', [(r[0] + m[0]) / 2, m[1] - 46], 'b', { a, z: 46 }); }
    if (look) {
      const t0 = look[0] === 0 ? w(6, 'biggest') : look[0] === 3 ? w(7, 'only') : look[0] === 6 ? w(9, 'Which') : U(10).s + .2;
      look.forEach((i, lv) => { const a = cl((t - t0 + .1 - lv * .25) / .3) * (best >= 0 && i !== best ? .3 : 1); bar(i, look[0] === 0 ? 1 : lv, i === best ? 'g' : 'w', a); });
    }
    // the line you are wet up to
    const mark = (m, a, b) => { const q = fade(t, a, b); if (q <= 0) return; k.line([SX(m), 0, .55], [SX(m), 4.3, .55], 'b', 6, { a: q, dash: [16, 12] }); k.tag(`wet to ${m}`, P([SX(m), 4.65, .55]), 'b', { a: q, z: 44 }); };
    mark(4, w(6, '4'), w(8, '7') - .2); mark(7, w(8, '7'), w(9, '9') - .2); mark(9, w(9, '9'), w(10, '12') - .2);
    if (t >= w(10, '12') - .1 && t < U(11).s) k.tag('all 12 wet', P([0, 4.65, .55]), 'n', { z: 56, a: fade(t, w(10, '12') - .1) });
    // line 11 on: the four, in order
    if (t >= U(11).s) PICK.forEach((i, j) => { const a = fade(t, w(11, 'Every') - .1 + j * .3); if (a <= 0) return; const lo = j ? REACH[j - 1] : 0, p = P([SX(lo) + .08, 1.5, .4]), q = P([SX(REACH[j]) - .08, 1.5, .4]), m = P([SX(i), 1.0, .3]); k.seg(p[0], p[1], q[0], q[1], j % 2 ? 'n' : 'g', 14, { a }); k.disc(String(j + 1), (p[0] + q[0]) / 2, p[1] - 58, 32, j % 2 ? 'n' : 'g', { a }); });
  },
});

// ------------------------------------------------------------------ 251 · six people on a beach. Strengths, left to right
const S251 = [1, 4, 3, 7, 4, 5], HX = i => (i - 2.5) * 1.62, WHO = ['a', 'b', 'c', 's', 'd', 'e'];
F.QQ251 = lesson({
  ...COMMON, skin: pill, n: 15, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', music: 'surf*.55', cy: [860, 960, 690], y0: 1010, rowH: 50,
  look: { sun: [-.45, .75, .5], key: [1.25, 1.15, 1.0], sky: [.56, .62, .8], ground: [.4, .34, .26], bloom: .1, vig: .16, exp: .98, fog: [.75, .85, .92], fogn: 50, fogf: 140, fogm: .6 },
  facts: [['2@6', 'people', '6', 'g'], ['3@lifeguard', 'must have', 'the lifeguard', 'r'], ['3@gaps', 'no', 'gaps', 'b'], ['4@times', 'score', 'weakest × people', 'n']],
  work: [['7@times', '7 × 1 = 7', '8@8', ',  4 × 2 = 8'], ['9@12', '4 × 3 = 12', '10@12', ',  3 × 4 = 12'], ['11@15', '3 × 5 = {n|15}'], ['12@6', 'all of them: 1 × 6 = {r|6}']], answer: ['13@15', 'best score: 15'],
  cast: {
    a: ['s2 h:side/grey t:tee/white l:sky f:black mo:grey nomark', 0, 0, 0, { to: 'cam' }], b: ['s6 h:buzz/black t:tee/forest l:navy f:black nomark', 0, 0, 0, { to: 'cam' }], c: ['s1 h:pony/ginger t:tee/yellow l:navy f:white lash nomark', 0, 0, 0, { to: 'cam' }],
    s: ['s4 h:crop/brown t:tee/red l:red f:brown hat:cap/red nomark', 0, 0, 0, { to: 'cam' }], d: ['s3 h:bob/black t:tee/royal l:char f:white lash nomark', 0, 0, 0, { to: 'cam' }], e: ['s5 h:curly/black t:tee/purple l:char f:black beard:black nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'a&b&c&s&d&e:happy', 4: 's:proud', 5: 's:think', 7: 's:proud', 13: 'a&b&c&d&e:happy, s:happy', 14: 's:nerv+shrug', 15: 's:nerv+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1], guard = s.P.s;
    sky(s, [[0, '#cfeaf6'], [.42, '#bfe6f8'], [.56, '#86c8f0'], [1, '#4d8ed8']]);
    s.add(B(60, .3, 30, '#c9a56c', 0, -.3, 11.9, NC), B(60, .2, .7, '#a98a58', 0, -.19, -3.0, NC), B(160, .2, 70, '#2787b8', 0, -.34, -38, NC));
    const foam = N(7, i => { const g = G(N(16, j => S(.22 + (j * 7 + i) % 3 * .06, i ? '#7cc4e4' : '#f4fdff', -17 + j * 2.3 + (i % 2) * 1.1, 0, 0, 1, NC).sc(3, .22, .6))); s.add(g); return g; });
    { const r = rng('sand251'), L = []; for (let i = 0; i < 80; i++) L.push(S(.04 + r() * .06, ['#a98a58', '#dcc08a', '#957a50'][i % 3], -8 + r() * 16, 0, -2 + r() * 7, 0)); L.push(S(.2, '#f08a6a', -5.3, .02, 2.8, 1).sc(1, .35, 1), S(.16, '#fff0e0', 5.0, .02, 3.4, 1).sc(1, .5, 1)); s.add(fuse(G(L))); }
    // somebody out in the waves
    const lost = G(S(.34, '#e9b896', 0, .2, 0, 2), S(.36, '#3b2a20', 0, .34, -.06, 2).sc(1, .7, 1), ...[-1, 1].map(q => rod([q * .3, -.1, 0], [q * .85, .8, 0], .09, '#e9b896')), ...[-1, 1].map(q => S(.13, '#e9b896', q * .87, .86, 0, 1)), T(.75, .08, '#f4fdff', 0, -.05, 0, 20).rx(PI / 2)); s.add(lost);
    // the lifeguard's float and whistle
    const float_ = G(C(.15, .15, .7, '#ff7a1f', 0, -.35, 0, 12), S(.15, '#ff7a1f', 0, .35, 0, 1), S(.15, '#ff7a1f', 0, -.35, 0, 1), T(.155, .025, '#ffffff', 0, .12, 0, 14).rx(PI / 2), T(.155, .025, '#ffffff', 0, -.12, 0, 14).rx(PI / 2)); guard.torso.add(float_); float_.position.set(-.36, .2, .16); float_.rotation.z = -.25;
    const whistle = G(S(.05, '#dfe6f0', 0, 0, 0, 1), B(.09, .05, .05, '#dfe6f0', .02, -.025, 0), rod([0, .03, 0], [-.09, .2, -.04], .008, '#2c3242'), rod([0, .03, 0], [.09, .2, -.04], .008, '#2c3242')); guard.torso.add(whistle); whistle.position.set(.02, .28, .2);
    // who is in the chain, and when they step up
    const t7 = w(7, 'lifeguard') - .2, t8 = w(8, 'stronger') + .1, t9 = w(9, '5') - .2, t10 = w(10, 'let') - .1, t11 = w(11, '4') - .2, t12 = w(12, '1') - .2, t12b = w(12, 'leave') - .1;
    const ex = w(4, 'weakest') - .9, exb = U(5).s - .2;
    const IN = [[[t12, t12b]], [[t11, 1e9], [ex, exb]], [[t10, 1e9]], [[t7, 1e9]], [[t8, 1e9]], [[t9, 1e9]]]; IN[0].push([ex, exb]);
    const fw = (i, t) => Math.max(0, ...IN[i].map(([a, b]) => eio((t - a) / .5) * (1 - eio((t - b) / .5))));
    const link = N(5, () => { const r = rod([0, 0, 0], [1, 0, 0], .085, '#ffd23f!'); s.add(r); return r; });
    const rings = N(6, () => { const a = T(.55, .06, '#ffd23f!', 0, .03, 0, 28).rx(PI / 2), b = T(.6, .09, '#ff3b30!', 0, .05, 0, 28).rx(PI / 2); s.add(a, b); return [a, b]; });
    const weakest = t => { if (t >= ex && t < exb) return 0; if (t >= w(7, 'He') - .1 && t < t8 + .4) return 3; if (t >= t8 + .4 && t < t10 + .4) return 4; if (t >= t10 + .4 && t < t12 + .4) return 2; if (t >= t12 + .4 && t < t12b + .2) return 0; if (t >= t12b + .2 && t < U(14).s - 1) return 2; return -1; };
    s.D = { IN, fw, t7, t8, t9, t10, t11, t12, t12b, ex, exb, weakest };
    s.sfx.push({ n: 'splash', t: w(2, 'trouble') - .2, g: .35 }, ...[t7, t8, t9, t10, t11].map(a => ({ n: 'pop', t: a + .3, g: .4 })), { n: 'wrong', t: w(3, 'gaps'), g: .22 }, { n: 'wrong', t: w(12, '6'), g: .25 }, { n: 'ding', t: w(11, '15'), g: .45 });
    const q = U(14).s - .9; s.labA = t => 1 - cl((t - q) / .3);
    const BZ = -5, bs = board(s, 'MORGAN STANLEY', 'Human chain #251', 0, 9, BZ, 6.4, 3.4, { bg: '#10131f', frame: '#ffca45' });
    orbit(s, [signKey(0, 9, BZ, 6.4), [{ t: .95 }, { at: [0, 1.0, .2], az: 0, el: 17, h: 18.2, fov: 30 }, 1.8], [{ t: q }, { at: [HX(3), 1.55, 1.7], az: 8, el: 8, h: 6.6, fov: 30 }, 1.1]], .08);
    return t => {
      bs(t); const eye = V3(s.cams.path(t).eye);
      foam.forEach((f, i) => { f.position.set(sin(t * .8 + i) * .5, -.12 + .05 * sin(t * 1.7 + i), -3.3 - i * i * .55); });
      lost.position.set(-2.4 + .25 * sin(t * .9), .05 + .16 * sin(t * 3), -18); lost.rotation.z = .14 * sin(t * 4.1); lost.visible = t > 1.5;
      const pos = N(6, i => { const f = fw(i, t); return [HX(i), 0, lerp(-.5, 1.65, f), f]; });
      WHO.forEach((n, i) => { const p = s.P[n], mine = i === 3 && t > q; const a = i === 3 ? 1 : back(cl((t - w(2, '6') + .3 - i * .12) / .35)); p.root.visible = i === 3 || t >= w(2, '6') - .3 + i * .12; const away = i === 3 ? 0 : eio((t - q) / 1.0); put(p, [pos[i][0] + Math.sign(i - 3) * 2.4 * away, 0, pos[i][2]], mine ? .1 : 0, 1.45 * Math.max(.01, a), { camW: eye, lookW: eye, ...(mine ? { arm: 'shrug' } : {}), ...(away > .02 && away < .98 ? { base: 'walk', baseT: 0, pbase: null } : {}) }); });
      link.forEach((l, i) => { const k = Math.min(pos[i][3], pos[i + 1][3]); l.visible = k > .9 && t < q; if (l.visible) setRod(l, [pos[i][0] + .3, .98, pos[i][2] + .12], [pos[i + 1][0] - .3, .98, pos[i + 1][2] + .12]); });
      const weak = weakest(t);
      rings.forEach(([gold, red], i) => { red.visible = i === weak && t < q; gold.visible = !red.visible && pos[i][3] > .9 && t < q; for (const m of [gold, red]) m.position.set(pos[i][0], m === red ? .06 : .04, pos[i][2]); if (i === 3 && t > w(3, 'lifeguard') - .2 && t < w(3, 'gaps') - .4) gold.visible = true; });
    };
  },
  draw(k) {
    const { t, s, P, g } = k, D_ = s.D, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1]; if (t < 2.2) return;
    const z = i => lerp(-.5, 1.65, D_.fw(i, t));
    const lit = i => {
      if (t >= w(3, 'lifeguard') - .2 && t < w(3, 'gaps') - .4) return i === 3;
      if (t >= w(8, 'On') - .1 && t < D_.t8) return i === 2 || i === 4 || i === 3;
      return true; };
    // strengths, over their heads
    N(6, i => { const a = cl((t - w(2, 'numbers') + .2 - i * .12) / .25); if (!a) return; const weak = D_.weakest(t) === i; k.tag(String(S251[i]), P([HX(i), 2.95, z(i)]), weak ? 'r' : D_.fw(i, t) > .5 ? 'g' : 'w', { a: a * (lit(i) ? 1 : .35), z: 58 }); });
    if (t >= w(2, 'trouble') - .1 && t < U(3).s) k.tag('help!', P([-2.4, 2.6, -18]), 'r', { z: 48 });
    const foot = (i, str, c, a = 1) => k.tag(str, P([HX(i), -.05, z(i) + .95]), c, { a, z: 40 });
    if (t >= w(3, 'lifeguard') - .2 && t < w(3, 'gaps') - .5) foot(3, 'lifeguard', 'r');
    // line 3: a gap breaks it
    if (t >= w(3, 'gaps') - .4 && t < U(4).s) { const a = fade(t, w(3, 'gaps') - .4, U(4).s - .25), p = P([HX(3), 1.0, .2]), q = P([HX(5), 1.0, .2]), m = P([HX(4), 0, 1.1]); k.pts(N(17, e => [lerp(p[0], q[0], e / 16), p[1] + 210 * sin(PI * e / 16)]), 'r', 11, { a, dash: [22, 16] }); k.cross(m[0], m[1] + 85, 30, 'r', cl((t - w(3, 'gaps') + .1) / .3)); }
    if (D_.weakest(t) >= 0) foot(D_.weakest(t), 'weakest', 'r');
    // the score
    const sum = (str, a0, b, c = 'w') => { const a = fade(t, a0, b, .2); if (a > 0) k.tag(str, [540, P([0, 0, 4.9])[1]], c, { a, z: 62 }); };
    sum('1 × 2 = 2', D_.ex + 1.1, D_.exb, 'w');
    sum('7 × 1 = 7', w(7, 'times') - .2, D_.t8 + .3);
    sum('4 × 2 = 8', w(8, 'times') - .1, D_.t9 + .1);
    sum('4 × 3 = 12', w(9, 'times') - .1, D_.t10 + .1);
    sum('3 × 4 = 12', D_.t10 + .9, D_.t11 + .1);
    sum('3 × 5 = 15', w(11, 'now'), D_.t12, 'n');
    sum('1 × 6 = 6', w(12, 'times') - .1, U(13).s - .1, 'r');
    if (t >= w(12, '6') - .1 && t < U(13).s - .1) { const y = P([0, 0, 4.9])[1]; k.cross(820, y, 26, 'r', cl((t - w(12, '6')) / .3)); }
    sum('3 × 5 = 15', U(13).s, U(14).s - .9, 'n');
    // two to choose from, then a side that has run out
    if (t >= w(8, 'On') - .1 && t < D_.t8) { if (t >= w(8, '3') - .1) foot(2, 'this side', 'b'); if (t >= w(8, '4') - .1) foot(4, 'stronger', 'n', 1); }
    if (t >= w(10, 'side') - .2 && t < D_.t10 + .2) { const p = P([HX(5) + .9, 1.2, z(5)]); k.cross(Math.min(1030, p[0]), p[1], 26, 'r', cl((t - w(10, 'side') + .2) / .3)); }
    if (t >= w(12, 'leave') - .1 && t < U(13).s) foot(0, 'leave out', 's');
  },
});

// ------------------------------------------------------------------ 1 · the house from above, 6 by 6. Rows run from the back to the front
const MAP = ['S..FF.', '..#...', '...##.', '.##.##', '......', '.....E'], CL = 1.45, GX = c => (c - 2.5) * CL, GZ = r => (r - 2.5) * CL;
const spread = st => { const d = new Map(st.map(q => [q.join(), 0])), Qu = [...st]; for (let h = 0; h < Qu.length; h++) { const [y, x] = Qu[h]; for (const [a, b] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const p = [y + a, x + b]; if (p[0] >= 0 && p[0] < 6 && p[1] >= 0 && p[1] < 6 && MAP[p[0]][p[1]] !== '#' && !d.has(p.join())) { d.set(p.join(), d.get([y, x].join()) + 1); Qu.push(p); } } } return d; };
const FIRE = spread([[0, 3], [0, 4]]), PATH = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5], [5, 5]], FPATH = [[0, 3], [0, 2], [0, 1], [1, 1], [2, 1], [2, 0], [3, 0]];
F.QQ1 = lesson({
  ...COMMON, skin: pill, n: 16, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'night', music: 'quirky*.55', cy: [850, 960, 725], y0: 1090, rowH: 48,
  look: { sun: [-.45, .8, .4], key: [1.2, 1.1, 1.0], sky: [.55, .55, .72], ground: [.34, .3, .3], bloom: .2, vig: .22, exp: 1.0 },
  facts: [['3@1', 'you', '1 a minute', 'b'], ['3@fire', 'fire', 'spreads 1', 'r'], ['3@diagonally', 'no', 'diagonals', 's'], ['4@together', 'door tie', 'ok', 'n']],
  work: [['7@3', 'door: you {b|10}, fire {r|13}. Wait 3?'], ['9@6', 'gap: you {b|3}, fire {r|6}'], ['10@6', 'wait 3: you 6, fire {r|6}'], ['11@5', 'wait 2: you 5, fire 6']], answer: ['14@2', 'wait 2 minutes'],
  cast: { g: ['s2 h:crop/ginger t:tee/royal l:navy f:black beard:ginger nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'g:scared', 5: 'g:worry', 7: 'g:think', 10: 'g:worry, g:shock@share', 11: 'g:focus', 12: 'g:happy@never', 14: 'g:happy', 15: 'g:flat+point', 16: 'g:flat+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1], man = s.P.g;
    sky(s, [[0, '#171a2c'], [.45, '#2a2f52'], [.6, '#20264a'], [1, '#10132a']]);
    s.add(B(60, .2, 60, '#2f4a38', 0, -.45, 0, NC), B(6 * CL + .5, .3, 6 * CL + .5, '#6a4a34', 0, -.34, 0, NC));
    // floor, walls and the outside of the house
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) s.add(B(CL - .05, .06, CL - .05, (r + c) % 2 ? '#c9a878' : '#d8b888', GX(c), -.06, GZ(r), NC));
    const walls = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) if (MAP[r][c] === '#') { const a = B(CL, .7, CL, '#4a3a58', GX(c), 0, GZ(r)), b = B(CL - .14, .06, CL - .14, '#7c6a92', GX(c), .7, GZ(r)), hi = B(CL - .14, .07, CL - .14, '#ffd23f!', GX(c), .71, GZ(r)); s.add(a, b, hi); walls.push(hi); }
    const E = 3 * CL + .12; s.add(B(2 * E + .24, .7, .24, '#a86a58', 0, -.06, -E), B(.24, .7, 2 * E, '#a86a58', -E, -.06, 0), B(.24, .7, 2 * E, '#a86a58', E, -.06, 0), B(2 * E - CL + .1, .35, .24, '#a86a58', -CL / 2 - .05, -.06, E));
    s.add(...[-1, 1].map(q => B(.2, 1.3, .28, '#35c46a', GX(5) + q * CL * .5, -.06, E)), B(CL + .2, .2, .28, '#35c46a', GX(5), 1.14, E), B(CL - .1, .03, .5, '#6dff9c!', GX(5), 0, E));
    const gap = B(CL - .1, .03, CL - .1, '#ffd23f!', GX(0), .005, GZ(3)); s.add(gap);
    const doorGlow = B(CL - .1, .03, CL - .1, '#4fe38a!', GX(5), .006, GZ(5)); s.add(doorGlow);
    // the fire, square by square
    const fires = []; for (const [key, d] of FIRE) { const [r, c] = key.split(',').map(Number), tile = B(CL - .12, .04, CL - .12, '#e2501f!', GX(c), .012, GZ(r), NC), fl = [[-.3, .2, .75], [.28, .28, .6], [0, -.25, .95]].map(([x, z, h]) => { const f = PR.flame(h); f.position.set(GX(c) + x, h * .45, GZ(r) + z); return f; }); s.add(tile, ...fl); fires.push({ d, tile, fl, r, c }); }
    const ghost = [[0, 2], [1, 3], [1, 4], [0, 5]].map(([r, c]) => { const m = B(CL - .2, .03, CL - .2, '#ff8a4a@.55!', GX(c), .02, GZ(r), NC); s.add(m); return m; });
    const cat = PR.cat('#e09a48'); s.add(cat);
    // ---- the minute the fire has reached, and how far along the man is
    const Fm = mover(0), Pm = mover(0), Om = mover(0);
    // line 10: wait 3
    const a0 = w(10, 'wait') - .2, a1 = w(10, '3') + .25, a2 = w(10, '6') + .1;
    // line 11: wait 2
    const b0 = w(11, 'wait') - .1, b1 = w(11, '2') + .25, b2 = w(11, '5') + .2; Fm(b0, b1, 2); Fm(b1 + .15, b2, 5); Pm(b1 + .15, b2, 3);
    // line 12: all the way to the door
    const c0 = U(12).s + .2, c1 = w(12, 'out') + .4; Fm(c0, c1, 12); Pm(c0, c1, 10);
    Om(w(12, 'never') - .1, w(12, 'up') + .5, 1);
    const Fv = Fm.tr(), Pv = Pm.tr(), Ov = Om.tr();
    s.D = { Fv, Pv, a0, a1, a2, b0, b1, c0, c1 };
    s.sfx.push({ n: 'fire', t: w(2, 'fire') - .2, g: .4 }, { n: 'wrong', t: a2, g: .35 }, { n: 'ding', t: c1, g: .45 }, { n: 'creak', t: w(12, 'never'), g: .35 });
    const q = U(15).s - .9; s.labA = t => 1 - cl((t - q) / .3);
    const BZ = -7, bs = board(s, 'SQUAREPOINT CAPITAL', 'Get out in time #1', 0, 9, BZ, 6.4, 3.4, { bg: '#10131f', frame: '#ffca45' });
    orbit(s, [signKey(0, 9, BZ, 6.4), [{ t: .95 }, { at: [0, 0, .1], az: 0, el: 56, h: 22, fov: 30 }, 1.9], [{ t: U(6).e - .5 }, { at: [0, 0, .1], az: 0, el: 56, h: 25.2, fov: 30 }, 1.0], [{ t: q }, { at: [GX(5) - .2, .7, E + 1.3], az: -8, el: 20, h: 8, fov: 30 }, 1.2]], .08);
    return t => {
      bs(t); const eye = V3(s.cams.path(t).eye), f = Fv(t), p = Pv(t), out = Ov(t);
      const lit = cl((t - w(2, 'fire') + .3) / .4);
      fires.forEach((o, i) => { const k = o.d === 0 ? lit : cl((f - o.d + .35) / .35); o.tile.visible = k > .02; o.tile.scale.set(k, 1, k); o.fl.forEach((m, j) => { m.visible = k > .02; m.flick(t + i + j); m.scale.multiplyScalar(k); if (t > U(15).s - .9) m.scale.y *= lerp(1, .5, cl((t - U(15).s + .9) / .8)); }); });
      const g3 = t >= w(3, 'spreads') - .1 && t < w(3, 'diagonally') - .4; ghost.forEach((m, i) => m.visible = g3 && sin(t * 9) > -.5);
      walls.forEach(h => h.visible = (t >= w(3, 'walls') - .1 && t < U(4).s) || (t >= w(8, 'walls') - .1 && t < w(8, 'gap') - .1));
      gap.visible = (t >= w(8, 'gap') - .15 && t < U(10).s) || (t >= w(13, 'narrowest') - .15 && t < U(14).s);
      doorGlow.visible = (t >= w(2, 'way') - .1 && t < U(3).s) || (t >= w(4, 'together') - .8 && t < U(5).s) || (t >= U(7).s && t < U(8).s);
      const i = Math.min(PATH.length - 2, Math.floor(p)), k = p - i, A = PATH[i], Bq = PATH[i + 1];
      let x = lerp(GX(A[1]), GX(Bq[1]), k), z = lerp(GZ(A[0]), GZ(Bq[0]), k); const moving = abs(Pv(t + .06) - Pv(t - .06)) > .02 || (out > .01 && out < .99);
      if (out > 0) { x = GX(5); z = lerp(GZ(5), E + 1.5, out); }
      const talk = t > q; put(man, [x, out > .3 ? -.3 : 0, z], talk ? 0 : moving ? (out > 0 ? 0 : Math.atan2(GX(Bq[1]) - GX(A[1]), GZ(Bq[0]) - GZ(A[0]))) : 0, 1.1, { camW: eye, lookW: eye, ...(moving ? { base: 'walk', baseT: 0, pbase: null } : {}), ...(talk ? { arm: 'point' } : {}) });
      cat.visible = t > q - .2; cat.position.set(GX(5) - 1.05, -.34, E + 1.7); cat.scale.setScalar(1.7); cat.rotation.y = .35;
    };
  },
  draw(k) {
    const { t, s, P, g } = k, D_ = s.D, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1]; if (t < 2.2) return;
    const at = (r, c, y = .1) => P([GX(c), y, GZ(r)]), f = D_.Fv(t), p = D_.Pv(t);
    const top = (str, c, a = 1) => k.tag(str, [540, 372], c, { a, z: 46 });
    if (t >= w(2, 'corner') - .4 && t < U(3).s) { const a = at(0, 0, 1.9); k.tag('you', [a[0], a[1] - 10], 'b', { z: 46 }); }
    if (t >= w(2, 'way') - .1 && t < U(3).s) { const a = at(5, 5, .3); k.tag('way out', [a[0] - 20, a[1]], 'n', { z: 46 }); }
    const arrow = (a, b, c, al = 1, q = 1) => { const u = at(...a), v = at(...b); k.arrow(u[0], u[1], lerp(u[0], v[0], .92), lerp(u[1], v[1], .92), c, 11, { a: al, k: q, h: 30 }); };
    // line 3: the rules
    if (t >= w(3, 'walk') - .1 && t < w(3, 'minute#2') - .2) { arrow([0, 0], [1, 0], 'b'); const a = at(1, 0); k.tag('1 minute', [a[0] + 110, a[1]], 'b', { z: 40 }); }
    if (t >= w(3, 'spreads') - .1 && t < w(3, 'diagonally') - .4) { arrow([0, 3], [0, 2], 'r'); arrow([0, 3], [1, 3], 'r'); arrow([0, 4], [0, 5], 'r'); arrow([0, 4], [1, 4], 'r'); }
    if (t >= w(3, 'diagonally') - .4 && t < w(3, 'walls') - .2) { arrow([0, 3], [1, 2], 'r'); const a = at(1, 2); k.cross(a[0] - 45, a[1] + 30, 28, 'r', cl((t - w(3, 'diagonally') + .1) / .3)); }
    if (t >= w(3, 'walls') - .1 && t < U(4).s) { arrow([1, 1], [1, 2], 'r'); const a = at(1, 2, .7); k.cross(a[0], a[1], 34, 'r', cl((t - w(3, 'walls')) / .3)); }
    if (t >= w(4, 'same') - .2 && t < w(4, 'together') - .9) { const a = at(0, 3, .5); k.cross(a[0], a[1] - 90, 30, 'r', 1); top('never share a square with the fire', 'r'); }
    if (t >= w(4, 'together') - .8 && t < U(5).s) { top('both at the door together: you make it', 'n'); const a = at(5, 5, .9); k.tick(a[0], a[1] - 30, 30, 'n', cl((t - w(4, 'together')) / .3)); }
    // numbered steps along a way
    const steps = (path, n, c, al = 1) => { if (al <= 0) return; for (let i = 1; i <= Math.min(n, path.length - 1); i++) { arrow(path[i - 1], path[i], c, al * .8, cl(n - i + 1)); } for (let i = 1; i <= Math.min(Math.floor(n), path.length - 1); i++) { const a = at(...path[i]); k.disc(String(i), a[0], a[1], 27, c, { a: al, tc: '#10131a' }); } };
    // line 7: ten steps for you, thirteen minutes for the fire
    if (t >= U(7).s && t < U(8).s - .1) { const al = 1 - cl((t - U(8).s + .4) / .3); steps(PATH, cl((t - w(7, 'way') + .1) / Math.max(.5, w(7, '10') - w(7, 'way'))) * 10, 'b', al);
      const a = at(5, 5, 1.6); if (t >= w(7, '10') - .1) top(t < w(7, '13') - .1 ? 'you: 10 steps' : t < w(7, 'So') - .1 ? 'you: 10      fire: 13' : '13 − 10 = wait 3 ?', t < w(7, 'So') - .1 ? 'w' : 'g', al); }
    // line 8: the one gap
    if (t >= w(8, 'gap') - .15 && t < U(9).s) { const a = at(3, 0); k.tag('the only gap', [a[0] + 165, a[1]], 'g', { z: 46 }); if (t >= w(8, 'both') - .1) { arrow([1, 0], [3, 0], 'b', 1, cl((t - w(8, 'both') + .1) / .4)); arrow([2, 1], [2, 0], 'r', 1, cl((t - w(8, 'go')) / .4)); } }
    // line 9: how far the gap is, for each
    if (t >= U(9).s && t < U(10).s - .1) { const al = 1; const yq = cl((t - w(9, 'you') + .1) / Math.max(.4, w(9, '3') - w(9, 'you'))) * 3; if (t < w(9, 'fire') - .3) { steps(PATH.slice(0, 4), yq, 'b', al); top('you: 3 steps to the gap', 'b', fade(t, w(9, '3') - .2)); } else { steps(FPATH, cl((t - w(9, 'fire') + .1) / Math.max(.4, w(9, '6') - w(9, 'fire'))) * 6, 'r', al); top('you: 3      fire: 6', 'w'); } }
    // the clock while it is being tried
    const clock = (a, b, wait) => { if (t < a || t >= b) return; const m = Math.round(f - .2 < 0 ? 0 : Math.floor(f + .15)); top(p < .05 ? `waiting: minute ${Math.min(m, wait)}` : `minute ${m}`, p < .05 ? 'w' : 'g'); };
    clock(D_.b0, U(13).s - .1, 2);
    // wait 3, counted on the floor: your minutes on the way to the gap against the fire's
    if (t >= U(10).s && t < U(11).s - .1) {
      const disc = (q, str, dx, c, a) => { if (a <= 0) return; const p = at(...q); k.disc(str, p[0] + dx, p[1], 24, c, { a, tc: '#10131a' }); };
      const fq = cl((t - D_.a1) / Math.max(.4, D_.a2 - D_.a1));
      if (t < D_.a1) top(`you wait: minute ${Math.min(3, 1 + Math.floor(cl((t - D_.a0) / Math.max(.3, D_.a1 - D_.a0)) * 3))}`, 'w', fade(t, D_.a0));
      else if (t < D_.a2) top('then you walk', 'b');
      else { top('minute 6: the fire is there', 'r'); const a = at(3, 0); k.cross(a[0] + 105, a[1], 36, 'r', cl((t - D_.a2 + .05) / .3), 16); }
      for (let i = 1; i <= 3; i++) { const q = cl(fq * 3 - i + 1); if (q > 0) arrow(PATH[i - 1], PATH[i], 'b', .8, q); disc(PATH[i], String(3 + i), -26, 'b', cl(fq * 3 - i + 1)); }
      for (let i = 1; i <= 6; i++) { const q = cl(fq * 6 - i + 1); if (q > 0 && i < 6) arrow(FPATH[i - 1], FPATH[i], 'r', .8, q); disc(FPATH[i], String(i), 26, 'r', q); }
    }
    // line 11 and 12: one step behind
    if (t >= w(11, 'behind') - .6 && t < D_.c0) { arrow([2, 0], [3, 0], 'r'); const a = at(2, 0); k.tag('1 step behind', [a[0] + 175, a[1]], 'r', { z: 44 }); }
    if (t >= D_.c0 && t < w(12, 'never') && p > .5 && p < 9.6) { const a = at(5, 2, .2); k.tag('fire: always 1 step behind', [540, a[1] + 14], 'r', { z: 42 }); }
    if (t >= w(12, 'never') && t < U(13).s) { const a = at(5, 3, .2); k.tag('door at 12, fire there at 13', [a[0] - 40, a[1] + 8], 'n', { z: 42 }); }
    // line 13: look at the narrow place
    if (t >= w(13, 'finish') - .2 && t < w(13, 'narrowest') - .2) { const a = at(5, 5, .9); k.cross(a[0], a[1] - 30, 32, 's', cl((t - w(13, 'finish') + .2) / .3)); }
    if (t >= w(13, 'narrowest') - .15 && t < U(14).s) { const a = at(3, 0); k.tag('narrowest place', [a[0] + 190, a[1]], 'g', { z: 46 }); }
  },
});
export default F;
