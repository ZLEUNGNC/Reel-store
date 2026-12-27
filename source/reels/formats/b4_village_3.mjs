// Model village, fourth batch: a frosty sunrise, an autumn wood, a harvest lane seen from the side, a summer evening drive home. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, lathe, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, col, Tex, rod, fuse, rr, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, rich, widthOf } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const F = {}, V3 = THREE.Vector3, O = (at, el, wd, fov = 12, az = 0) => ({ at, az, el, h: wd * 16 / 9, fov }), hue = (m, c) => { const q = col(c); m.r = q.r; m.g = q.g; m.b = q.b; };
// the village skin with another colour at the bottom of the screen. dark = white captions
const skin = (rgb, dark) => ({ ...SK.village, scrim: g => { const q = g.createLinearGradient(0, 1390, 0, 1920); q.addColorStop(0, `rgba(${rgb},0)`); q.addColorStop(.34, `rgba(${rgb},.94)`); q.addColorStop(1, `rgba(${rgb},.94)`); g.fillStyle = q; g.fillRect(0, 1390, 1080, 530); }, ...(dark ? { capt: { ...SK.village.capt, c: '#ffffff', c2: '#ffcf5e', sc: `rgba(${rgb},.96)` }, capt2: { c: '#13315c', link: '#1547e0' } } : {}) });
const lens = (s, t) => { const c = s.cams.path(t), h = 2 * Math.hypot(...c.look.map((v, i) => v - c.eye[i])) * Math.tan(c.fov * PI / 360); s.lk.aor = Math.min(.9, h * .027); s.lk.maxsh = Math.max(16, h * .62); return h; };
// a white card with one or more lines on it. rows: [text, size, colour]
const card = (k, p, rows, c, { k: q = 1, a = 1, sc = 1, bg = '#ffffff', dy = 0 } = {}) => { if (q <= 0 || a <= 0) return; const { g, S: K } = k, v = p.length === 3 ? k.P(p) : p, f = K.num, H = rows.map(r => r[1] * 1.13), w = Math.max(...rows.map(r => widthOf(g, K, r[0], r[1], f))) + 34, h = H.reduce((x, y) => x + y, 0) + 16, e = Math.max(.01, q >= 1 ? 1 : back(q)) * sc; g.save(); g.globalAlpha *= a * cl(q * 2); g.translate(v[0], v[1] + dy); g.scale(e, e); rr(g, -w / 2, -h / 2 + 6, w, h, 24); g.fillStyle = 'rgba(19,49,92,.26)'; g.fill(); rr(g, -w / 2, -h / 2, w, h, 24); g.fillStyle = bg; g.fill(); g.strokeStyle = k.C(c); g.lineWidth = 6; g.stroke(); let y = -h / 2 + 8; rows.forEach((r, i) => { rich(g, K, r[0], 0, y + H[i] / 2 + r[1] * .02, r[1], { al: 'center', font: f, c: k.C(r[2] || c) }); y += H[i]; }); g.restore(); };
const nope = (k, x, y, r, q = 1, a = 1) => { if (q <= 0 || a <= 0) return; const { g } = k, z = Math.max(.01, back(q)); g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(z, z); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = k.C('r'); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = r * .18; g.stroke(); g.lineWidth = r * .3; g.lineCap = 'round'; g.beginPath(); for (const u of [-1, 1]) { g.moveTo(-r * .38, -r * .38 * u); g.lineTo(r * .38, r * .38 * u); } g.stroke(); g.restore(); };
const house = (x, z, k, roof, wall = '#f6e7d2', ry = 0, cap) => G(B(.9, .6, .72, wall), poly([[-.56, 0], [.56, 0], [0, .46]], .86, roof, 0, .6, -.43), cap && poly([[-.33, .19], [0, .48], [.33, .19], [0, .39]], .9, cap, 0, .6, -.45), B(.16, .32, .03, '#6b4128', 0, 0, .37), ...[-1, 1].map(q => B(.19, .19, .03, '#ffd072!', q * .28, .24, .37)), B(.13, .38, .13, '#a5533a', .24, .76, -.1)).at(x, 0, z).ry(ry).sc(k);
const fir = (x, z, k, c = '#2f7560', cap) => G(C(.05, .07, .18, '#6b4a30', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(0, .36 - i * .08, .38, c, 0, .13 + i * .22, 0, 8)), cap && C(0, .15, .18, cap, 0, .76, 0, 8)).at(x, 0, z).sc(k);
const bush = (x, z, k, c) => G(C(.06, .09, .4, '#7a5236', 0, 0, 0, 6), S(.34, c, 0, .62, 0, 1), S(.23, shade(c, 1.08), .17, .8, .06, 1), S(.2, shade(c, .9), -.2, .72, -.04, 1)).at(x, 0, z).sc(k);
// a toy car, nose towards +x, open on top. w.spin(a) turns the wheels
const car = (paint, { open = true, L = 1.8 } = {}) => { const wh = [-1, 1].flatMap(a => [-1, 1].map(b => { const o = G(C(.24, .24, .16, '#222838', 0, -.08, 0, 14), C(.1, .1, .18, '#dfe6f2', 0, -.09, 0, 10), B(.34, .185, .06, '#8d97ad', 0, -.092, 0)); o.children.forEach(m => { m.position.y += 0; }); const q = G(o); o.rotation.x = PI / 2; q.at(a * L * .31, .24, b * .42); return q; })), o = G(fuse(G(R(L, .36, .9, paint, 0, .2, 0, .09), ...(open ? [B(.06, .34, .76, '#bfe4ff', L * .14, .54, 0).rz(.3), B(.07, .05, .82, paint, L * .1, .86, 0)] : [R(L * .5, .38, .82, paint, -L * .06, .54, 0, .1), B(L * .42, .22, .84, '#bfe4ff', -L * .06, .62, 0)]), ...[-1, 1].flatMap(b => [S(.07, '#fff3c0!', L / 2 - .01, .42, b * .28, 1), B(.04, .09, .16, '#ff4133!', -L / 2 - .01, .36, b * .28)]))), ...wh); o.spin = a => wh.forEach(q => q.rotation.z = -a); return o; };
const sink = (bd, t, y, d) => { const k = ei((t - 1.45) / .9); bd.position.y = y - d * k; bd.visible = k < 1; };
// ------------------------------------------------------------------ 449 · gritting. Junctions: 0 bottom left, 1 bottom right, 2 top right, 3 top left, 4 the top. The streets are listed in the order that works
const J = [[-3, 2.3], [3, 2.3], [3, -2.3], [-3, -2.3], [0, -4.9]], WALK = [0, 1, 2, 3, 0, 2, 4, 3, 1], ED = N(8, i => [WALK[i], WALK[i + 1]]), bump = (i, u) => i === 4 ? .62 * sin(PI * cl((u - .27) / .46)) : 0, onE = (i, u, rev) => { const [a, b] = ED[i], v = rev ? 1 - u : u, x = lerp(J[a][0], J[b][0], v), z = lerp(J[a][1], J[b][1], v), d = rev ? -1 : 1; return [x, bump(i, v) + .06, z, Math.atan2(d * (J[b][0] - J[a][0]), d * (J[b][1] - J[a][1]))]; };
F.QQ449 = lesson({
  skin: skin('252,232,236'), n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { sun: [-.85, .42, .34], key: [1.25, .86, .66], sky: [.46, .46, .66], ground: [.38, .34, .46], bgt: [.52, .55, .86], bgb: [1, .76, .68], bloom: .05, vig: .08, sat: 1.14, ao: .85, blur: 0 }, music: 'heist*.4', cy: [790, 1000, 660], y0: 992,
  facts: [['3@5', 'junctions', '5', 'b'], ['3@8', 'streets', '8', 'n'], ['2@once', 'each street', 'once', 'r']],
  cast: { r: ['s2 h:bob/brown t:robe/#d9548a/#f7c9dc l:navy f:brown hat:beanie/#7c42c4 scarf:white/#7c42c4 lash nomark', -.3, 4.7, 0, { to: 'cam', arm: 'hold' }] }, acts: { 12: 'r:flat+hold', 13: 'r:sad+hold' },
  work: [['6@uses', 'through a junction: ', '6@2', '{b|2 streets}'], ['8@count', 'top has 2, ', '8@4', 'middle have 4 and 4'], ['9@3', 'bottom have {r|3 and 3}: ', '9@each', 'odd']], answer: ['11@bottom', 'A bottom corner'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('frost'), qp = s.u[11].s;
    add(B(110, .5, 110, '#eaf0fc', 0, -.52, 0)); const deco = G();
    for (let i = 0; i < 9; i++) deco.add(S(7 + r() * 4, '#dfe4f8', -34 + i * 8.5, -2.5, -34 - r() * 6, 2).sc(1.3, .5, 1));
    [[-4.6, -.2, 1.15, '#d9473a', .5], [4.6, -.3, 1.1, '#3f78c9', -.5], [-4.4, -4.4, 1.2, '#2f8f6b', .4], [4.3, -4.6, 1.15, '#e0a02c', -.4], [-4.8, 3.7, 1.1, '#8a55b5', .45], [-1.55, .02, .8, '#3f78c9', .25], [1.6, -.02, .8, '#c9603a', -.25]].forEach(([x, z, k, c, a]) => deco.add(house(x, z, k, c, '#f6e7d2', a, '#ffffff')));
    for (let i = 0, n = 0; i < 900 && n < 74; i++) { const x = (r() - .5) * 30, z = (r() - .5) * 34 - 3; if (abs(x) < 5.5 && z > -5.9 && z < 7.5 || abs(x) < 3 && z > 7) continue; deco.add(fir(x, z, 1 + r() * .9, '#3a7a70', '#ffffff')); n++; }
    for (const [x, z] of [[-1.7, -4.4], [1.75, -4.45], [-5.3, 1.7], [5, 1.5], [4.9, 3.4], [-2.9, 3.9]]) deco.add(fir(x, z, 1, '#3a7a70', '#ffffff'));
    deco.add(...[[.2, .16], [.46, .12], [.66, .08]].map(([y, q]) => S(q, '#ffffff', 0, y * .8, 1.45, 1)), C(0, .03, .12, '#ff8a2a', 0, .53, 1.52, 6).rx(PI / 2), fir(0, -2.95, .85, '#3a7a70', '#ffffff'));
    // her house, her gate and her drive, deep in snow
    deco.add(house(1.75, 4.55, 1.25, '#d9548a', '#fbe9d2', -.3, '#ffffff'), B(1.2, .05, 2.4, '#ffffff', .1, 0, 4.15), ...N(26, () => S(.08 + r() * .08, '#ffffff', -.4 + r(), .03, 3.1 + r() * 2.1, 1).sc(1.3, .6, 1)), ...[-1, 1].flatMap(q => [3.25, 3.75, 4.25].map(z => G(B(.09, .46, .09, '#8a5f3c'), B(.11, .06, .11, '#ffffff', 0, .46, 0)).at(.1 + q * .72, 0, z))), ...[-1, 1].flatMap(q => [.16, .34].map(y => B(.04, .06, 1.05, '#a5744a', .1 + q * .72, y, 3.75))));
    add(fuse(deco));
    // ---- the streets: ice, grit, and a light on top
    const NS = 20, road = ED.map(([a, b], i) => N(NS, j => { const p = onE(i, j / NS), q = onE(i, (j + 1) / NS), dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], H = Math.hypot(dx, dz), Lg = Math.hypot(H, dy), mk = (c, th, wd, lift) => { const o = G(B(wd, th, Lg + .03, c, 0, -th / 2 + lift, 0)); o.position.set((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + i * .002, (p[2] + q[2]) / 2); o.rotation.set(-Math.atan2(dy, H), Math.atan2(dx, dz), 0, 'YXZ'); add(o); return o; }; const ice = mk('#8fbbe8', .08, .72, 0), grit = mk('#5a4f5c', .09, .73, .004), lit = mk('#ffffff!', .02, .42, .07); for (let n = 0; n < 5; n++) grit.add(B(.05, .02, .05, n % 2 ? '#e8a064' : '#c9743c', (r() - .5) * .6, .045, (r() - .5) * Lg)); return { ice, grit, lit, p }; }));
    add(...J.map(([x, z]) => C(.55, .55, .11, '#8fbbe8', x, -.04, z, 24))); const hub = J.map(([x, z]) => { const m = C(.56, .56, .11, '#5a4f5c', x, -.036, z, 24); add(m); return m; });
    add(...[-1, 1].map(q => G(B(.1, .3, 1.9, '#b8a7a0', q * .4, .36, 0), B(.14, .06, 1.9, '#ffffff', q * .4, .66, 0)).ry(Math.atan2(6, -4.6))));
    // ---- the gritter. Nose towards +z
    const tr = G(fuse(G(R(.6, .12, 1.2, '#2b3044', 0, .14, 0, .03), R(.66, .46, .42, '#ff8a1f', 0, .24, .36, .08), B(.56, .2, .02, '#cfe9ff!', 0, .42, .575), B(.68, .18, .24, '#24405f', 0, .44, .38), poly([[-.3, 0], [.3, 0], [.37, .36], [-.37, .36]], .68, '#f0a21c', 0, .26, -.62), B(.62, .05, .6, '#c9743c', 0, .6, -.29), B(.9, .24, .06, '#ffd02e', 0, .08, .72), ...[-1, 1].flatMap(q => [.34, -.34].map(z => C(.15, .15, .12, '#161a26', q * .32 + .06, .15, z, 12).rz(PI / 2))), C(.14, .06, .12, '#2b3044', 0, .12, -.68, 10))), C(.08, .09, .12, '#ffb31f!', 0, .72, .36, 10)); tr.sc(1.15); add(tr);
    const salt = N(24, () => { const m = B(.055, .055, .055, '#ffd9a8!', 0, 0, 0); add(m); return m; });
    // ---- flags, the sign, the woman's shovel
    const flags = [[0, '#1f9d5c', -.62], [1, '#d0342a', .62]].map(([n, c, dx]) => { const o = G(C(.035, .045, 1.35, '#f2f4fa', 0, 0, 0, 8), poly([[0, 0], [.62, .2], [0, .42]], .04, c, 0, .9, -.02), S(.07, '#ffd34d', 0, 1.38, 0, 1)); o.at(J[n][0] + dx, 0, J[n][1] + .15); add(o); return o; });
    const bd = G(plate('OLIVER WYMAN', 'Gritting every street #449', 3.4, 2.1, { bg: '#0b2a52', c: '#ffffff', c2: '#ffffff', frame: '#8a5f3c', res: 420, d: .1, fz: .068 }), ...[-1, 1].map(q => C(.09, .09, 2.6, '#8a5f3c', q * 1.3, -3.4, -.05, 8)), B(3.6, .14, .3, '#ffffff', 0, 1.1, 0)); bd.at(0, 2.3, 7.6); add(bd);
    const shovel = G(rod([0, 0, 0], [0, -.95, 0], .028, '#8a5f3c'), rod([-.1, .02, 0], [.1, .02, 0], .028, '#8a5f3c'), B(.34, .3, .05, '#d0342a', 0, -1.22, 0), B(.36, .08, .1, '#ffffff', 0, -1.22, .02)); add(shovel);
    // ---- times
    const d0 = w(10) - .15, d1 = w(11, 'corners') + .1, K = s.K = { qp, d0, d1, prog: t => cl((t - d0) / (d1 - d0)) * 8 };
    orbit(s, [[{ t: 0 }, O([0, 2.3, 7.6], 6, 4.0, 30), 0], [{ t: 1.0 }, O([0, .1, -1.1], 56, 8.3, 16), 1.8], ['4+-.3', O([0, .1, -1.1], 57, 10.4, 16), .9], [{ t: qp - .8 }, O([0, .75, 4.25], 23, 3.9, 28), 1.0]], .15);
    s.sfx.push({ n: 'engine', t: w(2, 'gritter'), g: .3 }, { n: 'engine', t: d0, g: .4 }, { n: 'wrong', t: w(7, 'left'), g: .35 }, { n: 'pop', t: w(9, 'start'), g: .4 }, { n: 'pop', t: w(9, 'end'), g: .4 }, ...N(8, i => ({ n: 'tick', t: d0 + (i + 1) * (d1 - d0) / 8 - .05, g: .3 })));
    return t => {
      lens(s, t); sink(bd, t, 2.3, 4.2);
      const prog = K.prog(t), driving = t >= d0;
      road.forEach((L, i) => L.forEach((q, j) => { const g = driving && prog > i + (j + .5) / NS; q.grit.visible = g; q.ice.visible = !g; let c = null;
        const on = (a, b = 1e9) => t > a && t < b;
        if (on(w(2, 'every') + i * .14 - .1, w(2, 'every') + i * .14 + .3)) c = '#ffd23f!'; if (on(w(3, '8') + i * .06, w(4) - .1)) c = i % 2 ? '#35d08a!' : '#4ee6a2!';
        if (i === 7 && on(w(6, 'come') - .1, w(7) - .1)) c = '#2f9bff!'; if (i === 3 && on(w(6, 'go') - .1, w(7) - .1)) c = '#ffb31f!';
        if ([0, 3, 4].includes(i) && on(w(7, 'odd') - .1, w(8) - .1)) { c = '#ffd23f!'; if (t > w(7, 'left') - .15) c = i === 4 ? (sin(t * 9) > -.4 ? '#ff3d2e!' : '#ffb0a8!') : (i === 0 ? '#2f9bff!' : '#ffb31f!'); }
        if ([5, 6].includes(i) && on(w(8, '2') - .1, w(8, '4') - .1)) c = '#35d08a!';
        q.lit.visible = !!c; if (c) hue(q.lit.children[0].material, c); }));
      J.forEach((_, n) => hub[n].visible = driving && WALK.some((v, i) => v === n && prog >= i + .02));
      // where the gritter is
      let p; if (driving) { const i = Math.min(7, Math.floor(prog)); p = onE(i, cl(prog - i)); }
      else if (t >= w(6) - .2 && t < w(7)) { const a = eio((t - w(6, 'junction') + .5) / (w(6, 'come') - w(6, 'junction') + .9)), b = eio((t - w(6, 'go') + .15) / .8); p = b > 0 ? onE(3, b * .72) : onE(7, lerp(.25, 1, a)); }
      else if (t >= w(7) && t < w(8)) p = onE(0, .0);
      else if (t >= w(8)) p = onE(0, 0);
      else p = onE(0, lerp(.06, .58, eio((t - w(2, 'gritter') + .2) / 2.4)));
      if (t >= qp - .6) p = [1.0, .06, 2.3, PI / 2];
      tr.position.set(p[0], p[1], p[2]); tr.rotation.y = p[3]; tr.visible = t > w(2) - .5;
      const moving = driving && prog < 8; salt.forEach((m, i) => { const q = (t * 2.4 + i / 24) % 1; m.visible = moving; if (!moving) return; const a = p[3] + PI + ((i % 7) - 3) * .22, d = .75 + q * .7; m.position.set(p[0] + sin(a) * d, p[1] + .3 * sin(PI * q) + .06, p[2] + cos(a) * d); });
      flags.forEach((o, i) => { const k = back(cl((t - (i ? w(9, 'end') : w(9, 'start')) + .1) / .4)); o.visible = k > .01; o.scale.setScalar(Math.max(.01, k)); });
      const man = s.P.r; man.root.position.set(-.3, .02, 4.7); man.root.updateMatrixWorld(true); const g = man.arms[1].grip.getWorldPosition(new V3()); shovel.position.set(g.x, g.y + .02, g.z + .05); shovel.scale.setScalar(Math.max(.3, (g.y + .02) / 1.22));
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, K = s.K, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - K.qp + .8) / .25), up = (n, h = .5) => P([J[n][0], h, J[n][1]]);
    if (fade <= 0) return;
    const disc = (n, str, c, q, r = 44, a = 1) => { const v = up(n); k.disc(str, v[0], v[1] - 6, r, c, { k: q, a: a * fade, tc: '#ffffff' }); };
    // five junctions, eight streets
    if (past('3@5+-.1') && t < w(4)) J.forEach((_, n) => disc(n, String(n + 1), 'b', cl((t - w(3, '5') + .1 - n * .09) / .3)));
    if (past('3@8+-.1') && t < w(4)) ED.forEach((e, i) => { const p = onE(i, i === 4 || i === 7 ? .3 : .5), v = P([p[0], p[1] + .15, p[2]]); k.disc(String(i + 1), v[0], v[1], 30, 'n', { k: cl((t - w(3, '8') + .1 - i * .06) / .3), tc: '#ffffff' }); });
    if (past('4@start+-.3') && t < s.M.s) J.forEach((_, n) => disc(n, '?', 'r', cl((t - w(4, 'Where') - n * .12) / .3), 46, 1 - cl((t - s.M.s + .3) / .3)));
    if (past('6@come+-.1') && t < w(7)) { const a = onE(7, .66), b = onE(3, .42); card(k, [a[0], .5, a[2]], [['in', 58]], 'b', { k: on('6@come', .25) }); card(k, [b[0], .5, b[2]], [['out', 58]], 'g', { k: on('6@go', .25) }); }
    if (past('7@left+-.1') && t < w(8)) { const p = onE(4, .3); card(k, [p[0] + .2, .7, p[2]], [['1 left over', 52]], 'r', { k: on('7@left', .3) }); }
    if (past('7@start+-.1') && t < w(8)) card(k, up(0, 0), [[past('7@finish+-.1') ? 'start or finish' : 'start...', 50]], 'r', { k: on('7@start', .3), dy: 100 });
    // streets at each junction
    const cnt = [[4, '2', 'n', '8@2'], [3, '4', 'b', '8@4'], [2, '4', 'b', '8@4+.15'], [0, '3', 'r', '9@3'], [1, '3', 'r', '9@3+.15']];
    if (t < w(10)) for (const [n, str, c, q] of cnt) if (past(q + (q.includes('+') ? '' : '+-.1'))) disc(n, str, c, on(q, .3), 52 * (c === 'r' ? 1 + .06 * sin(t * 6) : 1), 1 - cl((t - w(10) + .25) / .25));
    if (past('9@start+-.1')) { const v = P([J[0][0] - .5, 1.75, J[0][1]]); card(k, v, [['START', 46]], 'n', { k: on('9@start', .3), a: fade }); }
    if (past('9@end+-.1')) { const v = P([J[1][0] + .4, 1.75, J[1][1]]); card(k, v, [['END', 46]], 'r', { k: on('9@end', .3), a: fade }); }
    if (past('10@way+-.3')) { const pr = K.prog(t); ED.forEach((e, i) => { const q = cl((pr - i - .55) * 4); if (q <= 0) return; const p = onE(i, i === 4 ? .3 : i === 7 ? .3 : .5), v = P([p[0], p[1] + .2, p[2]]); k.disc(String(i + 1), v[0], v[1], 33, 'g', { k: q, a: fade, tc: '#ffffff' }); }); }
    if (past('11@bottom+-.1')) for (const n of [0, 1]) { const Qr = N(33, i => P([J[n][0] + cos(i / 32 * TAU) * .75, .2, J[n][1] + sin(i / 32 * TAU) * .75])); k.pts(Qr, 'r', 11 + 2 * sin(t * 6), { a: fade * on('11@bottom', .25) }); }
  },
});
// ------------------------------------------------------------------ 183 · the loop. Distances in units of U: 3 up the road, 8 round the ring
const RC = [.75, -1.55], RR = 2.2, U1 = TAU * RR / 8, TL = 3 * U1, RX = RC[0] - RR, Z0 = RC[1] + TL;
const road183 = (d, off = 0) => { if (d < 3) return [RX + off, Z0 - d * U1, PI / 2]; const a = PI + (d - 3) / 8 * TAU, q = RR - off; return [RC[0] + cos(a) * q, RC[1] + sin(a) * q, Math.atan2(-cos(a), -sin(a))]; };
F.QQ183 = lesson({
  skin: skin('62,30,16', 1), n: 15, ask: 5, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'dusk', look: { sun: [.72, .55, .42], key: [1.55, 1.05, .52], sky: [.42, .4, .5], ground: [.36, .28, .24], bgt: [.45, .56, .72], bgb: [1, .76, .42], bloom: .07, vig: .12, sat: 1.18, ao: .85, blur: 0 }, music: 'spy*.5', cy: [790, 920, 608], y0: 992,
  facts: [['2@one', 'road', 'one way', 'w'], ['3@marks', 'marks', 'none', 'r'], ['4@2', 'cars', '2', 'b']],
  cast: { p: ['s2 h:curly/ginger t:puffer/#2f8f6b l:navy f:brown lash nomark', 0, 0, 0, { to: 'cam', arm: 'point', base: 'sit', seat: .4 }], d: ['s5 h:crop/black t:hoodie/#5468c9 l:navy f:black g:round nomark', 0, 0, 0, { to: 'cam', arm: 'steer', base: 'sit', seat: .4 }] }, acts: { 14: 'p:sus+pointup, d:flat+steer', 15: 'p:think+pointup, d:sweat+steer' },
  work: [['9@twice', 'fast one = {r|2 ×} the slow one'], ['9@laps', 'extra = slow’s drive = {r|whole laps}'], ['10@back', 'that far again: {b|back here}'], ['12@side', 'side by side {n|from the loop on}']], answer: ['13@exactly', 'They meet at the start'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('wood'), qp = s.u[13].s, LEAF = ['#e0702a', '#f0a82c', '#c8452a', '#f4c63a', '#9aa03c', '#b85a24'];
    add(B(120, .5, 120, '#a9973f', 0, -.53, 0)); const deco = G();
    for (let i = 0; i < 60; i++) deco.add(C(1, 1, .004, i % 2 ? '#b9a24a' : '#97893a', (r() - .5) * 24, -.028 + i * .0001, (r() - .5) * 22, 10).sc(.4 + r(), 1, .3 + r() * .8)); for (let i = 0; i < 380; i++) deco.add(B(.11, .008, .07, LEAF[i % 4], (r() - .5) * 17, -.02, (r() - .5) * 17).ry(r() * 6));
    for (let i = 0, n = 0; i < 2600 && n < 210; i++) { const x = (r() - .5) * 36, z = (r() - .5) * 38 - 3; if (Math.hypot(x - RC[0], z - RC[1]) < 3.7 || x > RX - 2.3 && x < RX + 1.5 && z > RC[1] - 1 && z < 16 || abs(x) < 5 && z > 2 && z < 16 || z > 14) continue; deco.add(r() < .25 ? fir(x, z, 1.5 + r(), '#4d6b3c') : bush(x, z, 1 + r() * .9, LEAF[Math.floor(r() * 6)])); n++; }
    for (const [x, z, k] of [[2.7, 2.6, .9], [3.6, 3.9, 1.1], [1.1, 3.5, .7], [4.4, 1.9, 1], [-4.6, 2.8, 1.1], [-4.3, .7, .9]]) deco.add(bush(x, z, k, LEAF[Math.floor(x + 9) % 6]));
    deco.add(bush(RC[0] - .5, RC[1] - .3, .8, '#f4c63a'), bush(RC[0] + .6, RC[1] + .4, .65, '#e0702a'), fir(RC[0] + .4, RC[1] - .8, .8, '#4d6b3c'));
    // the road: a straight and a ring
    const pieces = []; for (let i = 0; i < 24; i++) { const d = (i + .5) / 8, p = road183(d); pieces.push(B(.98, .05, U1 / 8 + .03, '#4a4652', p[0], -.02, p[1])); } for (let i = 0; i < 96; i++) { const d = 3 + (i + .5) / 12, p = road183(d); pieces.push(B(.98, .052 + (i % 2) * .001, U1 / 12 + .05, '#4a4652', p[0], -.022, p[1]).ry(p[2] - PI / 2)); }
    for (let d = .55; d < 11; d += .75) { const p = road183(d); pieces.push(G(...[-1, 1].map(q => B(.07, .014, .3, '#fff6d8', q * .09, 0, 0).ry(q * .72))).at(p[0], .032, p[1]).ry(p[2] - PI / 2)); }
    deco.add(...pieces);
    // the tree she keeps seeing: a big crimson one with a white trunk and an owl box
    deco.add(G(C(.14, .2, 1.3, '#f2ead8', 0, 0, 0, 9), ...[.25, .6, .9].map((y, i) => B(.14, .045, .03, '#4a3c38', (i - 1) * .05, y, .19 - y * .04)), S(.72, '#d8243c', 0, 1.85, 0, 1), S(.5, '#f04458', .52, 1.6, .1, 1), S(.48, '#b41830', -.52, 1.65, -.05, 1), S(.42, '#f04458', .05, 2.4, .05, 1), B(.34, .38, .12, '#8a5f3c', 0, .72, .17), C(.07, .07, .03, '#2b1c14', 0, .96, .235, 10).rx(PI / 2), poly([[-.23, 0], [.23, 0], [0, .16]], .2, '#5c3a22', 0, 1.1, .09)).at(RX - 1.15, 0, RC[1] - .5));
    add(fuse(deco));
    // ---- the two cars
    const A = car('#2a78e8', { open: false, L: 1.6 }), Bc = car('#e8362c', { open: false, L: 1.6 }); A.sc(.66); Bc.sc(.66); add(A, Bc);
    // ---- the car with the two of them in it
    const qc = car('#2a78e8', { L: 2.1 }); add(qc); const QX = RX + .05, QZ = -.55;
    const bd = G(plate('HUDSON RIVER TRADING', 'Where does the loop start? #183', 3.6, 2.1, { bg: '#10243f', c: '#ffffff', c2: '#ffd76a', frame: '#f2ead8', res: 420, d: .1, fz: .06 }), ...[-1, 1].map(q => C(.09, .09, 2.8, '#8a5f3c', q * 1.3, -3.6, -.05, 8))); bd.at(.3, 2.3, 8.2); add(bd);
    const t0 = w(7, 'Send') - .1, t1 = w(8, 'Stop') + .1, a0 = w(10, 'drives') - .15, a1 = w(10, 'back') + .15, h0 = w(11, 'back') - .3, g0 = w(11, 'drive') - .1, g1 = w(11, 'well') + .15;
    // x: how far the two have gone together. The slow car starts from the meeting spot (8), the other from the start of the road (0)
    const X = [[g0, 0], [g1, 8], [w(12, 'That') - .1, 8], [w(12, 'side') + .1, 3], [w(12, 'ever') - .05, 3], [w(12, 'started') + .5, 7], [w(13) - .1, 7], [w(13, 'first') - .05, .5], [w(13, 'first') + .1, .5], [w(13, 'exactly') + .2, 3]], xAt = t => { if (t <= X[0][0]) return X[0][1]; for (let i = 1; i < X.length; i++) if (t < X[i][0]) return lerp(X[i - 1][1], X[i][1], eio((t - X[i - 1][0]) / (X[i][0] - X[i - 1][0]))); return X[X.length - 1][1]; };
    const K = s.K = { qp, t0, t1, a0, a1, h0, g0, g1, x: xAt, dA: t => t < a0 ? 8 * cl((t - t0) / (t1 - t0)) : t < g0 ? 8 + 8 * eio((t - a0) / (a1 - a0)) : 8 + xAt(t), dB: t => t < g0 ? 16 * cl((t - t0) / (t1 - t0)) : xAt(t) };
    orbit(s, [[{ t: 0 }, O([.3, 2.3, 8.2], 6, 4.2, 30), 0], [{ t: 1.0 }, O([.35, .1, -.1], 56, 9.5, 16), 1.8], ['7+-.6', O([.35, .1, -.05], 58, 10.1, 16), 1.0], ['9+-.4', O([.35, .1, -2.02], 58, 15.6, 16), 1.0], [{ t: w(12, 'That') - .5 }, O([.35, .1, -.05], 58, 10.1, 16), 1.0], [{ t: qp - .75 }, O([QX - .25, 1.25, QZ], 9, 3.4, 30, 4), 1.0]], .15);
    s.sfx.push({ n: 'engine', t: t0, g: .4 }, { n: 'pop', t: t1, g: .4 }, { n: 'engine', t: a0, g: .3 }, { n: 'swoop', t: h0, g: .5 }, { n: 'engine', t: g0, g: .3 }, { n: 'ding', t: g1, g: .5 }, { n: 'ding', t: w(13, 'exactly') + .2, g: .5 });
    return t => {
      lens(s, t); sink(bd, t, 2.3, 4.4); const q = t >= qp - .6;
      // before the question, one car goes down the road and round
      let dA = K.dA(t), dB = K.dB(t), showB = t > w(4, '2') - .2, offA = -.28, offB = .28;
      const demo = t < w(4) - .1; if (demo) { dA = lerp(0, 9.6, cl((t - w(2, 'driving') + .1) / (w(2, 'loop') - w(2, 'driving') + .9))); offA = 0; showB = false; }
      else if (t < t0) dA = 0;
      const place = (o, d, off) => { const p = road183(d < 3 ? d : d, off); o.position.set(p[0], .02, p[1]); o.rotation.y = p[2]; o.spin(d * 7); };
      place(A, Math.max(0, dA), offA); place(Bc, Math.max(0, dB), offB);
      if (t >= K.h0 && t < K.g0) { const k = eio((t - K.h0) / .9), a = road183(16, offB), b = road183(0, offB); Bc.position.set(lerp(a[0], b[0], k), .02 + 1.6 * sin(PI * k), lerp(a[1], b[1], k)); const turn = ((PI / 2 - a[2]) % TAU + TAU + PI) % TAU - PI; Bc.rotation.y = a[2] + turn * k; }
      const pop = cl((t - w(4, '2') + .2) / .4); if (!demo) { A.scale.setScalar(.66 * Math.max(.01, t < t0 ? back(pop) : 1)); Bc.scale.setScalar(.66 * Math.max(.01, back(pop))); }
      A.visible = !q; Bc.visible = showB && !q; qc.visible = q; qc.position.set(QX, .03, QZ); qc.rotation.y = 0;
      const sit = (m, dx, dz) => { m.root.visible = q; m.root.position.set(QX + dx, .12, QZ + dz); m.root.scale.setScalar(.7); };
      sit(s.P.p, -.36, .12); sit(s.P.d, .4, -.05);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, K = s.K, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - K.qp + .75) / .25); if (fade <= 0) return;
    const path = (d0, d1, off = 0, h = .1) => N(61, i => { const p = road183(lerp(d0, d1, i / 60), off); return P([p[0], h, p[1]]); }), pt = (d, h = .1, off = 0) => { const p = road183(d, off); return P([p[0], h, p[1]]); };
    const START = pt(3, .6), mid = P([RC[0], .5, RC[1]]);
    if (past('2@loop') && t < w(3)) k.pts(path(3, 11), 'g', 14, { a: on('2@loop', .3) * (1 - cl((t - w(3) + .3) / .3)) });
    if (past('3@starts+-.1') && t < w(4)) card(k, [START[0] - 40, START[1]], [['starts where?', 52]], 'r', { k: on('3@starts', .3) });
    if (past('3@long+-.1') && t < w(4)) card(k, mid, [['how long?', 56]], 'r', { k: on('3@long', .3) });
    if (past('3@marks+-.1') && t < w(4)) { const v = pt(1, .2); nope(k, v[0], v[1], 60, on('3@marks', .3)); card(k, [v[0] + 190, v[1]], [['no marks', 50]], 'r', { k: on('3@marks', .3) }); }
    if (past('5@starts+-.2') && t < s.M.s) card(k, [START[0] - 30, START[1]], [['?', 80]], 'r', { k: on('5@starts', .3), a: 1 - cl((t - s.M.s + .3) / .3) });
    // a trail behind each car
    const trail = (d0, d1, off, c, a = 1, wd = 15) => { const e = d1 - .55; if (e > d0 + .05 && a > 0) k.pts(path(d0, e, off), c, wd, { a }); };
    const l9 = w(9) - .2, l10 = K.a0 - .25, l11 = K.g0, side = w(12, 'side') - .1, l13 = w(13) - .1;
    if (t > K.t0 && t < l10) { const a = t < l9 ? 1 : .45; trail(0, K.dA(t), -.24, 'b', a); trail(0, K.dB(t), .24, 'r', a); }
    else if (t >= l10 && t < l11) trail(8, K.dA(t), -.24, 'b', 1 - cl((t - K.h0) / .4));
    else if (t >= l11) { if (t >= w(12, 'ever') - .05 && t < l13) { trail(3, K.dA(t) - 8, 0, 'g', 1, 34); } else { trail(8, K.dA(t), -.24, 'b', .9); trail(0, K.dB(t), .24, 'r', .9); } }
    if (past('7@twice+-.1') && t < w(8, 'Stop')) { const a = P((p => [p[0], .9, p[1]])(road183(K.dB(t), .23))), b = P((p => [p[0], .9, p[1]])(road183(K.dA(t), -.23))); card(k, [a[0], Math.max(470, a[1] - 20)], [['2×', 54]], 'r', { k: on('7@twice', .3) }); card(k, [b[0], Math.max(560, b[1] + 40)], [['1×', 54]], 'b', { k: on('7@twice', .3) }); }
    // the meeting spot
    if (past('8@Stop') && t < w(12, 'That')) { const v = pt(8, .15); k.pts(N(25, i => [v[0] + cos(i / 24 * TAU) * 66, v[1] + sin(i / 24 * TAU) * 44]), 'g', 11, { a: on('8@Stop', .3) * (1 - cl((t - w(12, 'That') + .3) / .3)) }); if (t < w(10)) card(k, v, [['they meet', 46]], 'n', { k: on('8@Stop', .3), a: 1 - cl((t - w(10) + .3) / .3), dy: 92 }); if (past('10@back') && t < w(11)) card(k, v, [['back here', 46]], 'b', { k: on('10@back', .3), dy: 92 }); if (past('10@back') && t > w(11) && t < w(12, 'That')) card(k, v, [[past('12@together') ? 'together' : 'here', 46]], 'n', { k: 1, dy: 92 }); }
    // the drives laid out as bars
    { const a = cl((t - w(9, 'fast') + .3) / .3) * (1 - cl((t - w(12, 'That') + .5) / .3)); if (a > 0) { const g = k.g, X0 = 244, L = 356, Y = [340, 420], ph = t < w(10) - .15 ? 0 : t < w(11) - .15 ? 1 : 2;
      g.save(); g.globalAlpha *= a; rr(g, 66, 296, 952, ph === 1 ? 92 : 172, 30); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill();
      const bar = (row, i, frac, c, str, q = 1) => { if (frac <= 0 || q <= 0) return; g.save(); g.globalAlpha *= q; rr(g, X0 + i * L + 3, Y[row] - 32, Math.max(20, (L - 6) * cl(frac)), 64, 16); g.fillStyle = k.C(c); g.fill(); if (str && frac > .6) rich(g, k.S, str, X0 + i * L + L * cl(frac) / 2, Y[row] + 3, 46, { al: 'center', font: k.S.num, c: '#ffffff' }); g.restore(); };
      const name = (row, str, c, q = 1) => rich(g, k.S, str, 154, Y[row] + 3, 50, { al: 'center', font: k.S.num, c: k.C(c), a: q });
      if (ph === 0) { const lap = past('9@whole'); name(0, 'slow', 'b'); bar(0, 0, eo((t - w(9, 'fast') + .1) / .5), 'b', '');
        const q = cl((t - w(9, 'exactly') + .1) / .3); name(1, 'fast', 'r', q); bar(1, 0, eo((t - w(9, 'exactly') + .1) / .5), 'r', ''); bar(1, 1, eo((t - w(9, 'twice') + .1) / .5), lap ? 'n' : 'r', past('9@whole') ? 'whole laps' : past('9@extra') ? 'extra' : '');
        if (past('9@same') && !lap) { g.lineWidth = 10; g.strokeStyle = k.C('g'); for (const [row, i] of [[0, 0], [1, 1]]) { rr(g, X0 + i * L + 3, Y[row] - 32, L - 6, 64, 16); g.stroke(); } rich(g, k.S, 'same', X0 + 1.5 * L, Y[0] + 3, 50, { al: 'center', font: k.S.num, c: k.C('n'), a: on('9@same', .25) }); } }
      else if (ph === 1) { name(0, 'slow', 'b'); bar(0, 0, 1, 'b', ''); bar(0, 1, (K.dA(t) - 8) / 8, 'b', 'again'); }
      else { const x = K.x(t) / 8; name(0, 'slow', 'b'); name(1, 'other', 'r'); g.lineWidth = 5; g.strokeStyle = 'rgba(19,49,92,.25)'; for (const y of Y) { rr(g, X0 + 3, y - 32, L - 6, 64, 16); g.stroke(); } bar(0, 0, x, 'b', 'from here'); bar(1, 0, x, 'r', 'from start'); if (x >= 1) rich(g, k.S, 'same length', X0 + 1.5 * L, (Y[0] + Y[1]) / 2, 48, { al: 'center', font: k.S.num, c: k.C('n') }); }
      g.restore(); } }
    // the extra bit, gone round the loop
    if (past('9@whole') && t < w(10)) { const a = 1 - cl((t - w(10) + .3) / .3); k.path(N(61, i => { const p = road183(8 + i / 60 * 8); return [p[0], .1, p[1]]; }), 'n', 22, { k: cl((t - w(9, 'whole') + .1) / 1.3), a }); card(k, mid, [['1 whole lap', 48]], 'n', { k: on('9@laps', .3), a }); }
    if (past('11@same') && t < w(12, 'That')) { card(k, pt(K.dA(t), .9, -.24), [['1×', 48]], 'b', { k: on('11@same', .25), dy: 40 }); card(k, pt(K.dB(t), .9, .24), [['1×', 48]], 'r', { k: on('11@same', .25), dy: -40 }); }
    // side by side, from the place where the loop starts
    if (t >= side) { const v = pt(3, .3), q = cl((t - side) / .3) * fade; k.pts(N(25, i => [v[0] + cos(i / 24 * TAU) * 78, v[1] + sin(i / 24 * TAU) * 78]), 'g', 14, { a: q }); if (t < l13) { const a = pt(K.dA(t), .45, -.24), b = pt(K.dB(t), .45, .24); k.seg(a[0], a[1], b[0], b[1], 'g', 14, { a: q }); card(k, mid, [['side by side', 50]], 'n', { k: cl((t - side) / .3) }); } }
    if (past('13@exactly+.1')) { const v = pt(3, .5); const q = on('13@exactly+.1', .3); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * .5; k.seg(v[0] + cos(a) * 90, v[1] + sin(a) * 90, v[0] + cos(a) * (90 + 40 * q), v[1] + sin(a) * (90 + 40 * q), 'g', 10, { a: fade }); } card(k, [v[0] + 40, v[1] - 130], [['loop starts here', 48]], 'n', { k: q, a: fade }); }
  },
});
// ------------------------------------------------------------------ 199 · the lane from the side, riding along with the tractor. 1 unit = 10 metres
const GAP = [4, 6, 9], SPD = [1.8, 1.4, 2], SLOT = [.1, 2.0, 3.9];
F.QQ199 = lesson({
  skin: skin('252,240,196'), n: 14, ask: 5, feats: ['Mental maths', 'Quant puzzles', 'Brainteasers'], mood: 'day', look: { sun: [-.4, .75, .55], key: [1.35, 1.12, .72], sky: [.44, .55, .72], ground: [.42, .4, .28], bgt: [.24, .56, .94], bgb: [.82, .93, 1], bloom: .04, vig: .08, sat: 1.18, ao: .8, blur: 0 }, music: 'western*.45', cy: [790, 900, 660], y0: 992,
  facts: [['2@10', 'tractor', '10 m/s', 'n'], ['3@40', 'gaps', '40, 60, 90 m', 'b'], ['4@18', 'speeds', '18, 14, 20', 'r']],
  cast: { t: ['s3 h:side/grey beard:grey t:shirt/#c0392b l:#3a5a8c f:brown hat:cowboy/#d9b56a w:1.15 nomark', 0, 0, 0, { to: 'cam', arm: 'steer', base: 'sit', seat: .45 }] }, acts: { 13: 't:grin+steer', 14: 't:happy+wave' },
  work: [['7@gains', 'car 1: 40 ÷ 8 = ', '7@5', '{b|5 s}'], ['8@gains', 'car 2: 60 ÷ 4 = ', '8@15', '{r|15 s}'], ['10@stuck', 'car 3: stuck behind car 2']], answer: ['12@15', '15 seconds'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('harvest'), qp = s.u[12].s;
    add(B(140, .5, 80, '#e9c04a', 0, -.56, -20), B(140, .5, 80, '#7cab3c', 0, -.555, 39), B(140, .06, 2.0, '#8d8477', 0, -.07, 0), B(140, .07, .1, '#f4ecd6', 0, -.07, .96), B(140, .07, .1, '#f4ecd6', 0, -.07, -.96));
    const far = G(); for (let i = 0; i < 12; i++) far.add(S(4 + r() * 2.5, i % 2 ? '#8fbf52' : '#a8c955', -34 + i * 6.2 + r() * 2, -2.6, -20 - (i % 3) * 3, 2).sc(1.5, .75, 1)); for (let i = 0; i < 26; i++) far.add(C(1.2, 1.2, .01, i % 2 ? '#f2cf5c' : '#d9ac38', (r() - .5) * 44, -.05, -4 - r() * 12, 12).sc(1 + r() * 2, 1, .5)); add(fuse(far));
    // everything by the roadside goes past. W = the length it repeats over
    const W = 36, roll = []; const put = (o, x, sp = 1) => { add(o); roll.push({ o, x, sp }); };
    for (let i = 0; i < 40; i++) put(G(B(.1, .5, .1, '#8a5f3c', 0, 0, 0), B(.92, .06, .04, '#a5744a', .45, .34, 0), B(.92, .06, .04, '#a5744a', .45, .17, 0)).at(0, 0, -1.35), i * .9);
    for (let i = 0; i < 22; i++) put(G(S(.34, i % 2 ? '#4f8f3a' : '#3f7d33', 0, .2, 0, 1), S(.26, '#5c9c42', .35, .14, .1, 1), ...N(4, () => S(.05, r() < .5 ? '#ff5a5a' : '#ffffff', (r() - .5) * .7, .25 + r() * .25, .3, 0))).at(0, 0, -1.9), i * W / 22);
    for (let i = 0; i < 9; i++) put(bush(0, -4.4 - r() * 2.5, 1.5 + r(), ['#4f8f3a', '#66a03e', '#3f7d4a'][i % 3]), i * 4 + r() * 1.5);
    for (let i = 0; i < 9; i++) put(G(C(.55, .55, .6, '#d8a53a', 0, .55, -.3, 16).rx(PI / 2), C(.36, .36, .62, '#f0c658', 0, .55, -.31, 14).rx(PI / 2), C(.14, .14, .64, '#c8922c', 0, .55, -.32, 10).rx(PI / 2)).at(0, 0, -6.5 - (i % 3) * 2.2), i * 4 + 2);
    for (let i = 0; i < 70; i++) put(G(C(0, .08, .26 + r() * .15, i % 3 ? '#5f9434' : '#8cb83e', 0, 0, 0, 5), i % 6 === 0 && S(.07, '#ffffff', .1, .14, 0, 0)).at(0, -.05, 1.3 + r() * 2.6), i * W / 70);
    const clouds = N(6, i => { const g = G(...N(5, j => S(.8 + r() * .5, '#ffffff', (j - 2) * .9, r() * .4, r(), 2))).at(-24 + i * 9.5, 8.5 + (i % 3) * 1.5, -30); add(g); return g; });
    // ---- the tractor, nose towards +x, its back at x = 0
    const wheel = (rad, x, z) => { const o = G(C(rad, rad, .3, '#23283a', 0, -.15, 0, 22), C(rad * .55, rad * .55, .33, '#f4c430', 0, -.165, 0, 14), C(.09, .09, .36, '#23283a', 0, -.18, 0, 8), ...N(10, i => B(.1, .31, .12, '#23283a', cos(i / 10 * TAU) * rad * .98, -.155, sin(i / 10 * TAU) * rad * .98).ry(-i / 10 * TAU)), B(rad * 1.05, .34, .07, '#d9a81c', 0, -.17, 0)); o.rotation.x = PI / 2; const q = G(o); q.at(x, rad, z); return q; };
    const wh = [wheel(.68, .72, .62), wheel(.68, .72, -.62), wheel(.38, 2.2, .52), wheel(.38, 2.2, -.52)], tr = G(fuse(G(R(1.3, .5, .62, '#2f9a4a', 1.75, .52, 0, .12), B(.9, .3, .9, '#27803d', .7, .55, 0), B(.06, .34, .5, '#f4c430', 2.41, .6, 0), B(.14, .62, .7, '#27803d', .15, .85, 0), R(.95, .12, .26, '#2f9a4a', .7, 1.38, -.62, .05), C(.06, .06, .8, '#444b5c', 1.95, 1.0, -.16, 8), C(.09, .09, .1, '#23283a', 1.95, 1.78, -.16, 8), rod([1.3, 1.0, 0], [1.05, 1.42, 0], .035, '#23283a'), T(.19, .035, '#23283a', 1.04, 1.44, 0, 18).rz(-1.0), S(.09, '#fff3c0!', 2.42, .9, .2, 1))), ...wh); add(tr);
    const cars = ['#2a78e8', '#e8632c', '#d8244a'].map(c => { const o = car(c, { open: false }); o.scale.y = 1.18; add(o); return o; });
    const puffs = N(5, () => { const m = S(.14, '#ffffff', 0, 0, 0, 1); add(m); return m; });
    const bd = G(plate('DEUTSCHE BANK', 'Stuck behind a tractor #199', 4.0, 2.4, { bg: '#0018a8', c: '#ffffff', c2: '#ffffff', frame: '#8a5f3c', res: 400, d: .1, fz: .062 }), ...[-1, 1].map(q => C(.1, .1, 3.2, '#8a5f3c', q * 1.5, -4.2, -.05, 8))); bd.at(-4.3, 2.3, 5.5); add(bd);
    // ---- how much time has gone by, for each car
    const a1 = w(7, 'gains') - .1, b1 = w(7, '5') + .15, a2 = w(8, 'gains') - .2, b2 = w(8, '15') + .15, a3 = w(9, 'own') - .2, b3 = w(9, '9') + .15, rw = w(10) - .1, c0 = w(10, 'overtake') + .15, c5 = w(10, '5') + .15, c15 = w(12, '15') + .1;
    const K = s.K = { qp, a1, b1, a2, b2, a3, b3, rw, c0, c5, c15, T: t => t < c0 ? 0 : t < c5 ? 5 * cl((t - c0) / (c5 - c0)) : t < w(11) ? 5 : 5 + 10 * cl((t - w(11)) / (c15 - w(11))), solo: (i, t) => { const [a, b, m] = [[a1, b1, 5], [a2, b2, 15], [a3, b3, 9]][i]; return m * cl((t - a) / (b - a)); } };
    const nose = K.nose = (i, t) => { const rem = (j, T) => Math.max(0, GAP[j] - (SPD[j] - 1) * T); let T, q; if (t < rw) { T = K.solo(i, t); q = rem(i, T); return -(q + (i === 2 ? .1 : SLOT[i]) * (1 - q / GAP[i])); }
      if (t < rw + .5) { const k = eio((t - rw) / .5); return lerp(nose(i, rw - .001), -GAP[i], k); } T = K.T(t); q = i === 2 ? Math.max(rem(2, T), rem(1, T)) : rem(i, T); const held = i === 2 && rem(1, T) >= rem(2, T); if (held) return nose(1, t) - lerp(GAP[2] - GAP[1], SLOT[2] - SLOT[1], cl((T - 5) / 10)); return -(q + SLOT[i] * (1 - q / GAP[i])); };
    orbit(s, [[{ t: 0 }, O([-4.3, 2.3, 5.5], 4, 4.6, 30), 0], [{ t: 1.0 }, O([-4.3, 1.6, 0], 13, 13.9, 14), 1.8], [{ t: qp - .8 }, O([.45, 1.95, 0], 9, 4.7, 30, 30), 1.0]], .12);
    s.sfx.push({ n: 'engine', t: w(2, 'tractor'), g: .35 }, { n: 'wrong', t: w(2, 'overtake'), g: .3 }, { n: 'ding', t: b1, g: .4 }, { n: 'ding', t: b2, g: .4 }, { n: 'swoop', t: rw, g: .5 }, { n: 'thud', t: c5, g: .6 }, { n: 'horn', t: c15, g: .25 });
    return t => {
      lens(s, t); sink(bd, t, 2.3, 5); const sc = t * 1.0; roll.forEach(q => q.o.position.x = ((q.x - sc * q.sp) % W + W) % W - 22); clouds.forEach((g, i) => g.position.x = -24 + ((i * 9.5 - t * .12) % 56 + 56) % 56);
      wh.forEach((q, i) => q.rotation.z = -t * (i < 2 ? 1.5 : 2.6)); const bob = .018 * sin(t * 17); tr.position.y = bob;
      puffs.forEach((m, i) => { const q = (t * .8 + i / 5) % 1; m.position.set(1.95 - q * 1.4, 1.95 + q * .8, -.16); m.scale.setScalar(.3 + q * 1.2); m.op = .7 * (1 - q); });
      const c3 = t > w(3, '3') - .1; cars.forEach((o, i) => { const inn = eo((t - w(3, '3') + .1 - i * .12) / .7), x = nose(i, t) - .9 - (1 - inn) * 8, ghost = t > w(9) - .1 && t < rw && i < 2 ? 1 - .72 * cl((t - w(9) + .1) / .3) : 1; o.visible = t > w(3, '3') - .1 + i * .12; o.position.set(x, .012 * sin(t * 19 + i * 2), 0); o.spin(t * 9); o.op = ghost; });
      const f = s.P.t; f.root.position.set(.55, .98 + bob, 0); f.root.scale.setScalar(.95);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, K = s.K, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - K.qp + .8) / .25); if (fade <= 0) return;
    const tz = 46;
    if (past('2@10+-.1')) card(k, [1.3, 3.0, 0], [['10 m/s', 48]], 'n', { k: on('2@10', .3), a: fade });
    if (past('2@overtake+-.2') && t < w(3)) { const v = P([-2.2, 2.0, 0]); nope(k, v[0], v[1], 62, on('2@overtake', .3)); card(k, [v[0], v[1] + 115], [['no overtaking', 48]], 'r', { k: on('2@overtake', .3) }); }
    // the gaps, stacked above the lane, and the speeds under each car
    const H = [2.05, 3.0, 3.95], C_ = ['b', 'g', 'r'], sp = ['18 m/s', '14 m/s', '20 m/s'];
    ['40', '60', '90'].forEach((n, i) => { if (!past(`3@${n}+-.1`)) return; const x = K.nose(i, t), left = Math.max(0, -x - SLOT[i] * .0); const a = fade * (t > w(9) && t < K.rw && i < 2 ? .25 : 1); const m = Math.max(0, Math.round((i === 2 && t >= K.rw ? Math.max(GAP[2] - (SPD[2] - 1) * K.T(t), GAP[1] - (SPD[1] - 1) * K.T(t)) : GAP[i] - (SPD[i] - 1) * (t < K.rw ? K.solo(i, t) : K.T(t))) * 10)); if (m > 0) { k.line([x, 1.0, 0], [x, H[i], 0], C_[i], 4, { a: a * .8, dash: [8, 12] }); k.dim([x, H[i], 0], [0, H[i], 0], `${t < K.a1 ? n : m} m`, C_[i], { k: on(`3@${n}+-.1`, .4), a, z: tz, at: .24 + i * .1 }); } else if (!(i === 1 && past('11@slow+-.2'))) card(k, [x - .9, H[i] - .3, 0], [['stuck!', 46]], C_[i], { a }); });
    sp.forEach((v, i) => { const q = `4@${v.split(' ')[0]}`; if (past(q + '+-.1')) card(k, [K.nose(i, t) - .9, 0, 1.0], [[v, 46]], C_[i], { k: on(q, .3), dy: i === 1 ? 112 : 44, a: fade * (t > w(9) && t < K.rw && i < 2 ? .25 : 1) }); });
    // the clock
    const clock = (txt, c, q) => card(k, [-7.2, 5.2, 0], [[txt, 62]], c, { k: q, a: fade });
    if (past('7@gains') && t < w(8) - .1) clock(`${Math.round(K.solo(0, t))} s`, 'b', on('7@gains', .3));
    else if (past('8@gains+-.2') && t < w(9) - .1) clock(`${Math.round(K.solo(1, t))} s`, 'g', on('8@gains+-.2', .3));
    else if (past('9@own+-.2') && t < K.rw) clock(`${Math.round(K.solo(2, t))} s alone`, 'r', on('9@own+-.2', .3));
    else if (past('10@overtake')) clock(`${Math.round(K.T(t))} s`, 'w', on('10@overtake', .3));
    if (past('7@front+-.1') && t < w(7, 'gains')) { const v = P([K.nose(0, t) - .9, .9, 0]); k.arrow(v[0], v[1] - 260, v[0], v[1] - 40, 'r', 14, { k: on('7@front', .3) }); }
    if (past('11@slow+-.2') && t < w(12) + .6) { const x = K.nose(1, t) - .9; const Qr = N(33, i => P([x + cos(i / 32 * TAU) * 1.2, .55 + sin(i / 32 * TAU) * .85, .5])); k.pts(Qr, 'r', 10, { a: on('11@slow+-.2', .25) * fade }); card(k, [x, 2.75, 0], [['the slow one', 46]], 'r', { k: on('11@slow+-.2', .3), a: fade }); }
  },
});
// ------------------------------------------------------------------ 241 · the drive home, a road that snakes three times. KM -> how far along the road
const KM = [[0, 0], [16, 3.6], [18, 4.5], [35, 12.2], [36, 14.0], [48, 15.1], [65, 16.2], [66, 18.0], [80, 24.2], [85, 26.2], [100, 29.85]], sOf = km => { for (let i = 1; i < KM.length; i++) if (km <= KM[i][0]) return lerp(KM[i - 1][1], KM[i][1], (km - KM[i - 1][0]) / (KM[i][0] - KM[i - 1][0])); return KM[KM.length - 1][1]; };
const RW = 3.3, RZ = 3.2, TR_ = RZ / 2, HALF = PI * TR_, snake = s => { if (s < 2 * RW) return [-RW + s, RZ]; s -= 2 * RW; if (s < HALF) { const a = s / TR_; return [RW + TR_ * sin(a), TR_ + TR_ * cos(a)]; } s -= HALF; if (s < 2 * RW) return [RW - s, 0]; s -= 2 * RW; if (s < HALF) { const a = s / TR_; return [-RW - TR_ * sin(a), -TR_ + TR_ * cos(a)]; } return [-RW + s - HALF, -RZ]; };
const at241 = km => { const s = sOf(km), p = snake(s), q = snake(s + .05), b = snake(Math.max(0, s - .05)); return [p[0], p[1], Math.atan2(-(q[1] - b[1]), q[0] - b[0])]; };
const STN = [[16, 30], [35, 15], [36, 32], [65, 25], [66, 26], [85, 36]], USED = [0, 2, 4];
F.QQ241 = lesson({
  skin: skin('24,30,66', 1), n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Timed OA prep'], mood: 'night', look: { sun: [-.6, .6, .5], key: [.82, .6, .58], sky: [.26, .32, .56], ground: [.2, .22, .36], bgt: [.1, .14, .4], bgb: [.96, .55, .46], bloom: .2, vig: .12, sat: 1.18, ao: .85, blur: 0 }, music: 'lofi*.6', cy: [790, 975, 662], y0: 992,
  facts: [['2@100', 'home', '100 km', 'b'], ['2@18', 'petrol', '18 km', 'r'], ['3@6', 'stations', '6', 'n']],
  cast: { k: ['s2 h:mop/ginger t:stripe/#ffd23f/#2f6fd6 l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', base: 'sit', seat: .4 }], m: ['s2 h:pony/brown t:tee/#2f8f6b l:navy f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'steer', base: 'sit', seat: .4 }] }, acts: { 12: 'k:worry+hold, m:flat+steer', 13: 'k:sweat+hold, m:flat+facepalm' },
  work: [['8@30', 'out at 18: take {g|30} → ', '8@48', '48'], ['9@32#2', 'out at 48: take {g|32} → ', '9@80', '80'], ['10@26#2', 'out at 80: take {g|26} → ', '10@106', '106']], answer: ['11@3', '3 stops'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('drive'), qp = s.u[11].s;
    add(B(120, .5, 120, '#3f7a56', 0, -.53, 0)); const deco = G();
    for (let i = 0; i < 46; i++) deco.add(C(1, 1, .004, i % 2 ? '#48845a' : '#376c52', (r() - .5) * 26, -.028 + i * .0001, (r() - .5) * 24, 10).sc(.5 + r() * 1.4, 1, .4 + r()));
    for (let i = 0, n = 0; i < 1600 && n < 120; i++) { const x = (r() - .5) * 34, z = (r() - .5) * 36 - 3; if (abs(x) < 6 && z > -5.5 && z < 4.8 || abs(x) < 3 && z > 4.8 && z < 13 || z > 13) continue; deco.add(r() < .5 ? fir(x, z, 1.2 + r() * .9, '#1f5a50') : bush(x, z, .9 + r() * .7, ['#2f7552', '#3a8456', '#2a6a5c'][i % 3])); n++; }
    for (const [x, z, k] of [[-2.6, 1.6, .65], [-1.9, 1.75, .5], [2.3, -1.6, .65], [-5.8, 1.5, 1], [5.8, -1.3, 1], [-1, -1.55, .5]]) deco.add(fir(x, z, k, '#1f5a50'));
    for (let i = 0; i < 150; i++) { const p = snake((i + .5) * .2), q = snake((i + .6) * .2); deco.add(B(.23, .05 + (i % 2) * .001, .82, '#3b3f55', p[0], -.02, p[1]).ry(Math.atan2(-(q[1] - p[1]), q[0] - p[0]))); if (i % 3 === 0) deco.add(B(.24, .012, .05, '#ffe9a8!', p[0], .03, p[1]).ry(Math.atan2(-(q[1] - p[1]), q[0] - p[0]))); }
    const home = at241(100); deco.add(house(home[0] + 1.0, home[1] - .1, 1.25, '#e8503c', '#fbe9d2', -.35), C(.03, .035, 1.5, '#e8eefb', home[0] + .25, 0, home[1] - .55, 8), poly([[0, 0], [.5, .16], [0, .32]], .03, '#ffd23f!', home[0] + .25, 1.14, home[1] - .56));
    add(fuse(deco));
    // ---- the six stations, each just behind the road
    const pumps = STN.map(([km]) => { const p = at241(km), o = G(fuse(G(B(.9, .05, .42, '#d9deea', 0, 0, 0), ...[-1, 1].map(q => C(.03, .03, .72, '#e8eefb', q * .38, 0, -.08, 8)), R(1.0, .11, .52, '#e8503c', 0, .72, 0, .04), B(.96, .04, .46, '#fff6c8!', 0, .69, 0), ...[-1, 1].map(q => G(B(.17, .36, .14, '#f4f6fc'), B(.11, .1, .02, '#7fe0ff!', 0, .2, .075), B(.19, .05, .16, '#e8503c', 0, .36, 0)).at(q * .17, .04, -.02))))); o.at(p[0], 0, p[1] - .7); add(o); return o; });
    const cup = G(C(.17, .12, .46, '#ffffff', 0, -.2, 0, 14), C(.175, .16, .16, '#e8503c', 0, -.06, 0, 14), C(.185, .185, .05, '#ffd23f', 0, .26, 0, 14), rod([0, .28, 0], [.1, .55, 0], .025, '#2f6fd6')); add(cup);
    // ---- the car, the trailer behind it, and the cans
    const me = car('#f0b429', { L: 1.5 }), cart = G(B(.62, .1, .5, '#6b7590', 0, .2, 0), ...[-1, 1].map(q => C(.13, .13, .1, '#222838', 0, .13, q * .3, 12).rx(PI / 2)), rod([.3, .24, 0], [.6, .26, 0], .025, '#6b7590')); add(me, cart);
    const cans = STN.map(() => { const o = G(R(.24, .34, .18, '#ff3b30', 0, 0, 0, .04), B(.1, .07, .08, '#ff3b30', -.03, .34, 0), C(.03, .03, .1, '#ffd23f', .08, .33, 0, 8), B(.16, .16, .19, '#c9221c', 0, .08, 0)); add(o); return o; });
    const bd = G(plate('AKUNA CAPITAL', 'Six petrol stations #241', 3.6, 2.2, { bg: '#111522', c: '#ffffff', c2: '#ffd76a', frame: '#e8503c', res: 420, d: .12, fz: .068, glow: 1 }), ...[-1, 1].map(q => C(.1, .1, 2.9, '#d9deea', q * 1.25, -3.9, -.05, 10))); bd.at(0, 2.3, 8.5); add(bd);
    const stars = G(...N(60, () => S(.08 + r() * .07, '#ffffff!', (r() - .5) * 90, 5 + r() * 24, -64, 0))); add(fuse(stars));
    // ---- the drive. [when, km]
    const KF = [[w(6, 'driving') - .2, 0], [w(6, 'past') + .5, 17], [w(7, 'run') + .4, 18], [w(9, 'By') - .1, 18], [w(9, 'Use') - .1, 48], [w(10) - .1, 48], [w(10, 'Use') - .1, 80], [w(10, '106'), 80], [w(10, 'home') + .7, 100]];
    const km = t => { if (t <= KF[0][0]) return 0; for (let i = 1; i < KF.length; i++) if (t < KF[i][0]) return lerp(KF[i - 1][1], KF[i][1], cl((t - KF[i - 1][0]) / (KF[i][0] - KF[i - 1][0]))); return 100; };
    const passT = STN.map(([p]) => { let t = KF[0][0]; while (km(t) < p && t < 90) t += .02; return t; }), useT = { 0: w(8, '30'), 2: w(9, '32#2'), 4: w(10, '26#2') };
    const reach = t => 18 + 30 * eio((t - w(8, '48') + .3) / .7) + 32 * eio((t - w(9, '80') + .3) / .7) + 26 * eio((t - w(10, '106') + .3) / .7);
    const K = s.K = { qp, km, passT, useT, reach, KF };
    orbit(s, [[{ t: 0 }, O([0, 2.3, 8.5], 5, 4.2, 30), 0], [{ t: 1.0 }, O([0, 0, -.1], 56, 11.4, 16), 1.8], [{ t: qp - .8 }, O([home[0] - .15, .88, home[1] + .1], 10, 3.0, 30, 0), 1.0]], .12);
    s.sfx.push({ n: 'engine', t: KF[0][0], g: .35 }, ...passT.slice(0, 5).map(t => ({ n: 'pop', t, g: .3 })), { n: 'wrong', t: KF[2][0], g: .35 }, ...Object.values(useT).map(t => ({ n: 'coin', t, g: .5 })), { n: 'horn', t: KF[8][0], g: .25 });
    return t => {
      lens(s, t); sink(bd, t, 2.3, 4.6); const q = t >= qp - .65, here = km(t), p = at241(here);
      me.position.set(p[0], .03, p[1]); me.rotation.y = p[2]; me.scale.setScalar(.62); me.spin(sOf(here) * 6);
      const S0 = sOf(here) - .92, c = snake(Math.max(0, S0)), c2 = snake(Math.max(0, S0) + .05); cart.position.set(S0 < 0 ? -RW + S0 : c[0], .03, c[1]); cart.rotation.y = Math.atan2(-(c2[1] - c[1]), c2[0] - c[0]); cart.visible = !q && t > KF[0][0] - .4; cart.scale.setScalar(.85);
      pumps.forEach((o, i) => { const k = back(cl((t - w(3, '6') + .15 - i * .13) / .4)); o.visible = k > .01; o.scale.setScalar(Math.max(.01, k) * 1.2); o.visible = k > .01 && !q; });
      cans.forEach((o, i) => { const a = cl((t - passT[i]) / .55), u = useT[i] === undefined ? 0 : cl((t - useT[i]) / .55); o.visible = i < 5 && a > 0 && u < 1 && !q; if (!o.visible) return; const sp = at241(STN[i][0]); const slot = [0, 1, 2, 3, 4].filter(j => j < i && t > passT[j] && !(useT[j] !== undefined && t > useT[j])).length, tx = cart.position.x + (slot % 3 - 1) * .2, tz = cart.position.z + (slot > 2 ? .14 : -.04);
        let x = lerp(sp[0], tx, eio(a)), y = lerp(.1, .3, a) + 1.3 * sin(PI * a), z = lerp(sp[1] - .7, tz, eio(a)); if (u > 0) { x = lerp(tx, p[0], eio(u)); z = lerp(tz, p[1], eio(u)); y = .3 + 1.5 * sin(PI * u); } o.position.set(x, y, z); o.scale.setScalar(1.3 * (u > .7 ? (1 - u) / .3 : 1)); });
      const sit = (m, dx, dz, k, y) => { m.root.visible = q; m.root.position.set(home[0] + dx, y, home[1] + dz); m.root.scale.setScalar(k); };
      if (q) { me.position.set(home[0] - .15, .03, home[1] + .15); me.rotation.y = 0; me.scale.setScalar(1.15); }
      sit(s.P.k, -.62, .3, .63, .38); sit(s.P.m, .06, -.02, .72, .14);
      cup.visible = q; if (q) { s.P.k.root.updateMatrixWorld(true); const g = s.P.k.arms[1].grip.getWorldPosition(new V3()); cup.position.set(g.x - .12, g.y - .1, g.z + .12); cup.scale.setScalar(.55); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, K = s.K, w = (n, q, o = 0) => s.wt(n, q) + o, fade = 1 - cl((t - K.qp + .8) / .25); if (fade <= 0) return;
    const road = (a, b, h = .08) => N(81, i => { const p = at241(lerp(a, b, i / 80)); return P([p[0], h, p[1]]); }), here = K.km(t);
    if (past('2@100+-.1') && t < w(3)) { const a = 1 - cl((t - w(3) + .3) / .3); k.pts(road(0, 100), 'b', 14, { a: a * on('2@100', .3) }); card(k, [.0, .6, 0], [['100 km to home', 60]], 'b', { k: on('2@100', .3), a }); }
    // how far the petrol goes
    if (past('2@18+-.1') && t < w(11)) { const R_ = Math.min(100, K.reach(t)); const low = R_ < here + 3; if (R_ > here + .5) k.pts(road(here, R_), 'n', 14, { a: on('2@18+-.1', .3) * fade * .95 }); const e = at241(Math.min(100, R_)), v = P([e[0], .1, e[1]]); if (!low) card(k, [v[0], v[1]], [[`${Math.round(K.reach(t))} km`, 46, 'n']], 'n', { k: on('2@18+-.1', .3), a: fade, dy: e[1] < 1 ? -32 : 58 }); }
    // the stations: what each gives, and how far along it is
    STN.forEach(([km, gain], i) => { const q = cl((t - w(3, '6') + .05 - i * .13) / .35); if (q <= 0) return; const p = at241(km), used = K.useT[i] !== undefined && t > K.useT[i], seen = t > K.passT[i] && i < 5;
      const flash = past('3@numbers') && t < w(3, 'numbers') + 1.2 ? 1 + .12 * abs(sin((t - w(3, 'numbers')) * 6)) : 1;
      const best = (i === 0 && past('7@best+-.1') && !used) || (used && t < K.useT[i] + .7);
      const Y = km === 85 ? .3 : 1.8;
      card(k, [p[0], Y, p[1] - .7], [[`+${gain}`, 58, used ? 'n' : 'w'], [`at ${km} km`, 32, 's']], used ? 'n' : best ? 'r' : seen ? 'g' : 'b', { k: q, a: fade, sc: flash * (best ? 1.18 : 1), bg: used ? '#dcf7e6' : seen ? '#fff0c4' : '#ffffff' });
      if (used && past('11@3+-.2')) { const v = P([p[0], Y, p[1] - .7]); k.disc(String(USED.indexOf(i) + 1), v[0] + 82, v[1] - 58, 34, 'n', { k: on('11@3+-.2', .3), tc: '#ffffff', a: fade }); } });
    if (past('7@run+.3') && t < w(8, '30')) { const p = at241(here); card(k, [p[0] - 1.45, .2, p[1]], [['empty!', 54]], 'r', { k: on('7@run+.3', .25) }); }
  },
});
export default F;
