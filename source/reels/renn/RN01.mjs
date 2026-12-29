// RN01: a castle wall across a snowy mountain pass. Three gates, one goat, and Renn goes through the stone between two and three.
import { PR, G, B, R, C, S, T, sign, texq, block, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng, bake } from '../../core/base2.mjs';
import { PAL } from '../../core/merch.mjs';
import { RENN } from './_renn.mjs';

const ZW = -3, GX = [-3, 0, 3], GW = 1.7, GH = 3.2, WH = 5.2, HX = 1.5;   // wall line, gate centres and size, hole centre
// one stone colour for any spot on the wall, so the loose pieces of the hole can't be told from the rest
const stone = (x, y) => { const row = Math.floor(y / .36 + 1e-4), col = Math.floor((x + (row % 2) * .3 + 20) / .6); return ['#8e8a99', '#7f7b8b', '#9a96a4', '#858294', '#928d9b'][(row * 7 + col * 3) % 5]; };
const stones = (x0, x1, y0, y1, d = .6, z = ZW) => { const L = []; const step = .12; for (let y = y0; y < y1 - .01; y += step) { let a = x0, c = stone(x0 + .02, y + .02); for (let x = x0 + step; x <= x1 + .001; x += step) { const n = x < x1 - .01 ? stone(x + .02, y + .02) : null; if (n !== c) { L.push([x - a - .012, Math.min(step, y1 - y) - .006, d, c, (a + x) / 2, y, z]); a = x; c = n; } } if (x1 - a > .02) L.push([x1 - a, Math.min(step, y1 - y) - .006, d, c, (a + x1) / 2, y, z]); } return L; };
// Renn's outline in cells of .12: how many cells either side of the middle, row by row from the ground
const OUT_ = [2, 2, 2, 2, 2, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 2];
const D = {};
D.RN01 = {
  mood: 'snow', look: { key: [1.12, 1.05, .98], sky: [.52, .60, .80], ground: [.42, .46, .58] },
  title: 'NEVER MAKE RENN\nPICK A *DOOR*', music: 'renn*.45', gap: { 2: 1.0, 3: .6, 4: .8, 5: .6, 6: .8, 7: 1.3, 8: 1.2, 9: .8, 10: 1.0, 11: 2.2, 12: 1.2, 13: 1.3, 14: 1.5, 15: .8 }, end: { mode: 'puzzle', who: 'renn,host', arm: ['inpockets', 'shrug'] }, stk: { q: 'Three doors. Do you switch?', a: ['Yes, switch', 'No, stay', 'No difference'], ok: 0 },
  cast: { renn: [RENN, 0, .7, 0, { arm: 'inpockets', x: 'flat' }], host: ['s3 h:slick/black t:robe/#6b4228/#8a5a34 l:black f:black mo:black firm:JANE_STREET', -1.55, .2, 30, { to: 'renn', arm: 'rest' }] },
  set(s) {
    const W = G(), snow = '#dce6f4';
    s.add(PR.floor(44, 60, snow).at(0, 0, -8));
    s.add(B(1.3, .012, 3.6, '#aab4c8', HX, 0, -1.2, { cast: false }), B(1.3, .012, 10, '#aab4c8', HX, 0, -8.3, { cast: false }));
    // wall: piers, lintels and the pier that will lose a Renn-shaped piece
    const hw = .96 / 2;
    const L = [...stones(-4.7, GX[0] - GW / 2, 0, WH), ...stones(GX[0] + GW / 2, GX[1] - GW / 2, 0, WH), ...GX.flatMap(x => stones(x - GW / 2, x + GW / 2, GH, WH)), ...stones(GX[2] + GW / 2, 4.7, 0, WH)];
    const a = GX[1] + GW / 2, b = GX[2] - GW / 2;
    L.push(...stones(a, b, 1.92, WH));
    const plug = [];
    OUT_.forEach((n, r) => { const y = r * .12, x0 = HX - n * .12, x1 = HX + n * .12; L.push(...stones(a, x0, y, y + .12), ...stones(x1, b, y, y + .12)); for (let i = -n; i < n; i++) for (const k of [-1, 1]) { const m = B(.108, .114, .3, stone(HX + i * .12 + .06, y + .02), HX + i * .12 + .06, y, ZW + k * .15); W.add(m); plug.push({ m, p: m.position.clone(), front: k > 0, i, r }); } });
    W.add(bake(L));
    // crenels, towers, snow along the top
    for (let x = -4.45; x < 4.6; x += .74) W.add(B(.42, .42, .62, '#8e8a99', x, WH, ZW), B(.46, .09, .66, '#f4f8ff', x, WH + .42, ZW));
    W.add(B(9.4, .1, .68, '#f4f8ff', 0, WH - .02, ZW));
    for (const q of [-1, 1]) W.add(C(.95, 1.05, 6.4, '#7a7686', q * 5.5, 0, ZW, 12), C(1.12, 1.12, .3, '#8e8a99', q * 5.5, 6.4, ZW, 12), C(0, 1.25, 1.9, '#3d4a6e', q * 5.5, 6.7, ZW, 12), C(0, .5, .76, '#f4f8ff', q * 5.5, 7.86, ZW, 12), ...[1.8, 3.6, 5].map(y => B(.16, .5, .1, '#ffd27a!', q * 5.5, y, ZW + 1.0)));
    // gates: stone arch corners, two leaves with iron bands, a number stone and a lantern over each
    const leaves = [], lamps = [], plates = [];
    GX.forEach((x, g) => {
      for (const q of [-1, 1]) { const c = G(B(.7, .24, .62, '#8e8a99', 0, -.12, 0)).at(x + q * (GW / 2 - .1), GH - .1, ZW).rz(-q * .7); W.add(c); }
      const pair = [-1, 1].map(q => { const h = G().at(x + q * GW / 2, 0, ZW + .06); h.add(G(B(GW / 2 - .012, GH - .02, .12, '#7a4a28', 0, 0, 0), ...N(3, i => B(.02, GH - .1, .13, '#5c361c', -.2 + i * .2, .04, 0)), ...[.4, 1.55, 2.7].map(y => B(GW / 2 - .03, .12, .15, '#33333d', 0, y, 0)), T(.09, .022, '#d9a92f', q * -.24, 1.35, .1, 14)).at(-q * GW / 4, 0, 0)); W.add(h); return { h, q }; });
      leaves.push(pair);
      const pl = sign(String(g + 1), .8, .8, { bg: '#f4ead2', c: '#1b1626', font: 'InterX', b: .07, bc: '#7a5236', d: .1 }, x, 3.82, ZW + .38); W.add(pl); plates.push(pl);
      const on = S(.15, '#ffcf5a!', x, 4.52, ZW + .45, 1), off = S(.15, '#43424e', x, 4.52, ZW + .45, 1); W.add(on, off, C(.02, .02, .3, '#33333d', x, 4.62, ZW + .4)); lamps.push([on, off]);
    });
    // the Jane Street banner over the middle gate
    const [bg, fg] = PAL['JANE STREET'];
    W.add(G(B(3.5, .9, .06, '#d9a92f', 0, -.45, -.02), B(3.36, .78, .08, bg, 0, -.39, 0), texq(3.15, .66, (g, w, h) => block(g, 'JANE STREET', 0, 0, w, h, { font: 'InterX', c: fg }), 0, 0, .045, 0, { cut: true, res: 420 })).at(0, 5.3, ZW + .42));
    // the store room behind gate three, where the goat waits
    W.add(B(GW + .3, GH, .12, '#7f7b8b', GX[2], 0, ZW - 1.38), B(GW + .06, GH, .04, '#2a2432', GX[2], 0, ZW - 1.3), ...[-1, 1].map(q => B(.14, GH, 1.05, '#4a4556', GX[2] + q * (GW / 2 + .08), 0, ZW - .82)), B(GW + .3, .14, 1.2, '#4a4556', GX[2], GH, ZW - .8), B(GW, .05, 1.0, '#c9a24a', GX[2], 0, ZW - .8));
    s.add(W);
    // mountains behind and to the sides, pines, and the cottage Renn lives in, beyond the wall
    s.add(...[[-9, -22, 7, 12], [1, -27, 9, 15], [10, -21, 6.5, 11], [-17, -10, 6, 10], [17, -9, 6, 10], [-15, 3, 4, 7], [16, 4, 4.5, 7.5]].map(([x, z, r, h], i) => PR.mount(x, z, { r, h, c: ['#5d6c8c', '#6b7a99', '#52617f'][i % 3], n: 7 })));
    s.add(...[[-6.4, -1.4, 2.4], [6.6, -.6, 2.0], [-7.6, 2.5, 3], [7.8, 2, 2.7], [-3.6, -9, 2.2], [6.2, -12, 2.8], [-2.4, -7, 1.8], [-4.4, -13, 2.6]].map(([x, z, h]) => G(C(.08, .1, .4, '#5a4030'), ...N(3, i => G(C(0, h * (.27 - i * .06), h * .34, '#2f5a4c', 0, .3 + i * h * .2, 0, 8), C(0, h * (.13 - i * .03), h * .15, '#eef4ff', 0, .3 + i * h * .2 + h * .2, 0, 8)))).at(x, 0, z)));
    const hut = G(B(1.7, 1.35, 1.5, '#a5744a'), ...[-1, 1].map(q => B(1.25, .14, 1.8, '#eef4ff', q * .48, 1.66, 0).rz(-q * .68)), B(.5, .95, .04, '#5c361c', -.3, 0, -.76), B(.42, .42, .04, '#ffd27a!', .45, .55, -.76), B(.3, .7, .3, '#8e8a99', .5, 1.6, .2), sign('RENN', .5, .18, { bg: '#f4ead2', font: 'InterX' }, -.3, 1.18, -.79, PI)).at(-.35, 0, -8.8);
    const smoke = PR.puff(8, .12, '#e8ecf4', { up: 1.1, sc: .16, sp: .5 }); smoke.position.set(.15, 2.35, -8.6); s.add(hut, smoke);
    // falling snow
    const r = rng('rn1'); const fl = N(170, () => { const m = S(.022, '#ffffff', 0, 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 13, y: r() * 6, z: -12 + r() * 16, v: .35 + r() * .4, p: r() * 9 }; });
    const dust = [-1, 1].map((q, i) => { const d = PR.puff(14, .8, '#c9c6d4', { up: .7, sc: .17, sp: .7, seed: 'd' + i }); d.position.set(HX + q * .3, .15, ZW + .5); s.add(d); return d; });
    const goat = s.prop('goat', PR.goat({ c: '#f4efe2' })); goat.position.set(GX[2], 0, ZW - .85);
    // host's fur: collar, hem and hat
    const H = s.P.host, fur = '#efe4cf';
    H.torso.add(...N(12, i => { const an = i / 12 * TAU; return S(.085, fur, .2 * cos(an), .54 - .03 * Math.max(0, sin(an)), .15 * sin(an), 0); }), ...N(14, i => { const an = i / 14 * TAU; return S(.075, fur, .29 * cos(an), -.64, .22 * sin(an), 0); }));
    H.head.add(C(.27, .25, .2, '#4a3020', 0, .17, 0, 12), C(.285, .285, .08, fur, 0, .15, 0, 12));
    s.mark('w0', HX, -2.4, 180); s.mark('w1', HX, -4.7, 180); s.mark('hm', 1.55, -7.9, 180);
    // cameras
    const t0 = s.wt(1, 'town'), t1 = s.wt(1, 'door');
    s.cams.rev = t => { const k = eio((t - t0) / (t1 - t0 + .3)); return { eye: [lerp(.5, 0, k), lerp(1.7, 4.2, k), lerp(4.3, 19, k)], look: [0, lerp(1.45, 2.9, k), lerp(.5, -3, k)], fov: lerp(34, 40, k) }; };
    s.cams.gates = { eye: [0, 3.4, 17.6], look: [0, 2.6, -3], fov: 39 };
    s.cams.g1 = { eye: [-1.7, 2.4, 6.6], look: [-3, 2.35, -3], fov: 36 };
    s.cams.g3 = { eye: [1.6, 2.4, 7], look: [3, 2.3, -3], fov: 38 };
    s.cams.g3c = { eye: [2.4, 1.3, .9], look: [3, .8, -2.6], fov: 34 };
    s.cams.walk = { eye: [4.6, 3.4, 8.4], look: [.9, 1.2, -2], fov: 38 };
    s.cams.wallc = { eye: [3.3, 1.9, 3.9], look: [1.45, 1.15, -3], fov: 37 };
    s.cams.hole = { eye: [1.75, 1.45, 2.9], look: [1.5, 1.08, -3.4], fov: 34 };
    s.cams.both = { eye: [1.5, 2.6, 11.5], look: [1.4, 2.0, -3], fov: 38 };
    s.cams.home = { eye: [3.0, 2.6, -16.4], look: [1.2, 1.35, -6.6], fov: 43 };
    const gT = s.wt(5, 'opened'), goT = s.wt(5, 'goat') - .5, walkT = s.wt(10, 'through'), f0 = s.wt(11), f1 = s.wt(12, 'end'), f2 = s.wt(13), f3 = s.wt(14, 'end') + 1;
    // the goat's way: out of its room, along the wall, through the hole, then behind Renn
    const path = [[goT, GX[2], ZW - .85], [goT + 1.1, GX[2], ZW + .75], [f0, GX[2], ZW + .75], [f0 + 1.3, HX, -2.0], [f1, HX, -3.4], [f2, HX, -4.0], [f2 + .6, HX + .5, -4.7], [f2 + 2.6, HX + 1.05, -7.0], [f3, HX + 1.05, -7.2]];
    return (t, c) => {
      fl.forEach(o => { const y = ((o.y - t * o.v) % 6 + 6) % 6; o.m.position.set(o.x + .2 * sin(t * .8 + o.p), y, o.z); });
      smoke.run(t);
      const op = eio((t - gT) / .7); leaves[2].forEach(({ h, q }) => { h.rotation.y = -q * 1.75 * op; });
      const lit = [c.on('l1') && !c.on('off1'), c.on('l2') && !c.on('off2'), t >= gT];
      const all = c.cue('all'); lamps.forEach(([on, off], i) => { const v = lit[i] || (all >= i * .28 && !c.on('dark')); on.visible = v; off.visible = !v; });
      // the wall gives way: pieces burst out, fall and lie in the snow
      const q = c.cue('crumble'); plug.forEach((p, k) => { const m = p.m; if (q < 0) { m.position.copy(p.p); m.rotation.set(0, 0, 0); return; } const d = q - (1 - p.r / 16) * .1; if (d <= 0) { m.position.copy(p.p); m.rotation.set(0, 0, 0); return; } const sx = (p.i + .5) / 4, side = sx < 0 ? -1 : 1, vx = side * (.9 + (k * 37 % 11) / 11 * 1.3), vz = (p.front ? 1 : -.25) * (.5 + (k * 17 % 9) / 9 * 1.6), vy = .4 + (k * 53 % 13) / 13 * 2.0;
        const g = 7, y0 = p.p.y, tl = (vy + Math.sqrt(vy * vy + 2 * g * Math.max(0, y0 - .05))) / g, u = Math.min(d, tl); m.position.set(p.p.x + vx * u, Math.max(.05, y0 + vy * u - g * u * u / 2), p.p.z + vz * u); m.rotation.set(u * (3 + k % 5), 0, u * (k % 7 - 3) * 2); if (d >= tl) m.rotation.set(PI / 2, 0, k % 6); });
      dust.forEach(d => { d.visible = q >= 0; d.run(q < 0 ? -1 : q, 1); });
      // goat
      let i = 0; while (i < path.length - 2 && t > path[i + 1][0]) i++; const [ta, xa, za] = path[i], [tb, xb, zb] = path[i + 1], k = cl((t - ta) / (tb - ta)), moving = k > 0 && k < 1 && Math.hypot(xb - xa, zb - za) > .1;
      goat.position.set(lerp(xa, xb, k), moving ? .03 * Math.abs(sin(t * 11)) : 0, lerp(za, zb, k)); goat.rotation.y = moving ? Math.atan2(xb - xa, zb - za) : (t < f0 ? -.25 : PI); goat.visible = t >= gT;
      PR.step(goat, t, 11, moving ? .5 : 0); goat.head.rotation.x = c.cue('bleat') >= 0 && c.cue('bleat') < .7 ? -.35 + .1 * sin(t * 30) : 0;
      // the straw gives one small flick as the stones go
      const p = s.P.renn; p.straw.rotation.x = q > 0 && q < .8 ? -.12 * sin(q * 18) * (1 - q / .8) : 0;
    };
  },
  shots: `
1 cam rev static | - | #wind:.6
2 mcu host push long | host:smug | #tick
3 cam gates long | host:present | !all@Three ; #ding@Three
4 low renn orbit long f26 | renn:nod@nodded | !l1@one ; #ding@one
5 cam g3 long | host:present | !off1 ; #creak@opened
.@goat cam g3c push long | - | !bleat ; #goat
6 cu host long | host:smile+tilt | #tick
7 xcu renn static dutch long | renn:flat | #ding
8 cam gates long | host:proud | !l2@Switching ; pop:2 IN 3~yellow~300@two ; !off2@Everybody
9 low renn orbit- long f30 | renn:walk>w0~4.2@Renn, host:sus | !l2@two
10 cam wallc long | - | #tick@walked
.@through cam wallc shake long | renn:walk>w1~3.0, host:shock+gasp2 | !crumble ; #crash ; #boom ; #rumble
.@three cam hole push long | - | #whoosh
11 cam both long | host:shock+headhold | #tick
12 low renn orbit long f24 dutch- | renn:smug | #ding
13 cam home long | renn:walk>hm~4.5 | !off2 ; !bleat@goat ; #goat@goat
14 low renn orbit- long f28 | renn:flat | #tick
15 mcu host long | host:tired+droop, renn:at>hm | #wah:.6
`,
};
export default D;
