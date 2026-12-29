// RN11: a long straight road through snowy fields. One tap of a boot and the road splits: the trader goes left, the Citadel office goes right.
import { PR, G, B, R, C, S, T, sign, N, sin, cos, PI, TAU, cl, lerp, eio, eo, rng, bake } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const Z0 = .7, SEG = 1.0, NS = 26, OPEN = 1.35, DEEP = 6;   // where the crack starts, its pieces, how far each side moves, how deep it goes
const J = N(NS + 2, i => i ? [.22, -.18, .3, -.26, .08, -.3, .24, -.1][i % 8] : 0);   // the jagged edge
const D = {};
D.RN11 = {
  mood: 'snow', look: { key: [1.14, 1.06, .98], sky: [.52, .62, .82], ground: [.42, .46, .58] }, apron: false,
  title: 'NEVER STAND IN\nRENN\'S *WAY*', music: 'lofi*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', endCam: 'low renn orbit long f26 y-45', gap: { 2: 0.8, 3: 0.6, 4: 1, 5: 0.8, 6: 1.3, 7: 4, 8: 0.9, 9: 1.3, 10: 1.3, 11: 2, 12: 0.8 },
  end: { mode: 'puzzle', who: 'renn,tr', arm: ['inpockets', 'shrug'] }, stk: { q: 'The road forks. Which way?', a: ['The fast one', 'The long one', 'Practise first'], ok: 2 },
  cast: { renn: [RENN, 0, 6.6, 180, { arm: 'inpockets', talk: 'inpockets', x: 'flat' }], tr: ['s3 h:slick/black t:suit/navy/white tie:#c8322b l:navy f:black firm:CITADEL', -.85, -3.4, 0, { to: 'renn', arm: 'cross', x: 'smug' }] },
  set(s) {
    const snow = '#e2ebf7', rock = '#6d6678', road = '#565b6c';
    // one slab of the world from xa to xb, za (near) to zb (far): rock, snow on top, its share of the road
    const slab = (xa, xb, za, zb) => { const w = xb - xa, x = (xa + xb) / 2, d = za - zb, z = (za + zb) / 2; const L = [[w, DEEP - .12, d, rock, x, -DEEP, z], [w, .12, d, snow, x, -.12, z]]; const ra = Math.max(xa, -1.6), rb = Math.min(xb, 1.6); if (rb > ra) L.push([rb - ra, .012, d, road, (ra + rb) / 2, 0, z]); for (const lx of [-1.4, 1.4]) if (lx > xa && lx < xb) L.push([.07, .006, d, '#f2d25a', lx, .012, z]); return L; };
    const strata = (x, za, zb) => [[.06, .35, za - zb, '#8a7f8e', x, -1.4, (za + zb) / 2], [.05, .25, za - zb, '#4e4759', x, -2.9, (za + zb) / 2], [.07, .5, za - zb, '#7d6c74', x, -4.4, (za + zb) / 2]];
    s.add(bake(slab(-20, 20, 18, Z0)));
    const sides = [-1, 1].map(q => N(NS + 1, i => { const za = Z0 - i * SEG, zb = i === NS ? -48 : za - SEG, j = J[i]; const g = G(bake([...(q < 0 ? slab(-20, j, za, zb) : slab(j, 20, za, zb)), ...strata(j - q * .001, za, zb)])); if (i < 14) { const px = q * 2.3; g.add(B(.12, .7, .12, '#6b4a32', px, 0, za - .5), B(.15, .07, .15, '#f4f8ff', px, .7, za - .5), B(.05, .08, SEG, '#6b4a32', px, .46, za - .5)); } s.add(g); return g; }));
    s.add(B(40, .2, 70, '#171520', 0, -DEEP - .15, -16, { cast: false }));
    // the Citadel office, glass, on the right-hand side of the world
    const off = G(B(4.4, 5.2, 2.4, '#86b4d6', 0, 0, 0), ...N(6, i => B(.05, 5.2, .02, '#e8f2fb', -2.2 + i * .88, 0, 1.21)), ...N(5, i => B(4.4, .06, .02, '#e8f2fb', 0, .9 + i * .95, 1.22)), B(4.7, .18, 2.7, '#2a2f45', 0, 5.2, 0), B(1.1, 1.5, .04, '#2a2f45', -1.1, 0, 1.23), B(.95, 1.4, .02, '#ffd98a!', -1.1, 0, 1.26), sign('CITADEL', 3.4, .72, { bg: '#ffffff', c: '#10204a', font: 'InterX' }, 0, 4.55, 1.3));
    off.position.set(3.1, 0, -14.5); s.add(off);
    // the way-marker by the road, so the firm is there from the first frame
    const post = G(C(.05, .06, 1.5, '#4a4f5c', 0, 0, 0, 8), sign('CITADEL  ↑', 1.45, .42, { bg: '#10204a', c: '#ffffff', font: 'InterX' }, 0, 1.55, .06)); post.position.set(2.15, 0, -.4); post.rotation.y = -.25; s.add(post);
    s.add(...[[-16, -44, 9, 10], [-2, -52, 12, 14], [15, -46, 10, 11], [-22, -18, 7, 8], [23, -20, 7, 9], [-18, 14, 6, 6], [19, 16, 7, 7]].map(([x, z, r, h], i) => PR.mount(x, z, { r, h, c: ['#66769a', '#7585a6', '#5b6b90'][i % 3], n: 7 })));
    const tree = (x, z, h) => G(C(.07, .11, h * .55, '#5a4334', 0, 0, 0, 6), ...N(5, i => G(C(.015, .045, h * .4, '#5a4334', 0, 0, 0, 5)).at(0, h * (.3 + i * .08), 0).ry(i * 2.4).rz(.75 - i * .09)), S(.14, '#f4f8ff', 0, h * .56, 0, 1)).at(x, 0, z);
    const far = [[-5.5, -2, 2.6], [-6.5, -9, 3], [-4.8, -17, 2.4], [-7, -26, 3.2]], rt = [[5.6, -3, 2.8], [6.8, -9, 2.4], [7.4, -21, 3]];
    far.forEach(([x, z, h]) => { const i = Math.min(NS, Math.floor((Z0 - z) / SEG)); sides[0][i].add(tree(x, z, h)); }); rt.forEach(([x, z, h]) => { const i = Math.min(NS, Math.floor((Z0 - z) / SEG)); sides[1][i].add(tree(x, z, h)); });
    s.add(tree(-4.6, 4, 2.6), tree(4.8, 6.5, 3), tree(-6, 10, 3));
    // farm cottage behind him
    s.add(G(B(2.2, 1.5, 1.8, '#a9543f'), ...[-1, 1].map(q => B(1.55, .16, 2.1, '#eef4ff', q * .6, 1.88, 0).rz(-q * .65)), B(.45, .5, .04, '#ffd27a!', .5, .6, -.91), B(.55, 1, .04, '#5c361c', -.4, 0, -.91)).at(-5, 0, 9));
    const r = rng('rn11'); const fl = N(160, () => { const m = S(.022, '#ffffff', 0, 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 14, y: r() * 6, z: -14 + r() * 22, v: .3 + r() * .35, p: r() * 9 }; });
    // stones shaken off the edges as the crack runs, and snow dust along it
    const rocks = N(110, k => { const i = k % 22, q = k % 2 ? 1 : -1, sz = .08 + r() * .2; const m = B(sz, sz * .8, sz, k % 3 ? rock : '#e2ebf7', 0, -9, 0); s.add(m); return { m, i, q, z: Z0 - i * SEG - r(), d: r() * .5, vx: r() * 1.1, up: r() * 2.6, spin: 2 + r() * 5 }; });
    const dust = N(9, i => { const d = PR.puff(12, .9, '#cfd3e2', { up: 1.6, sc: .15, sp: .42, op: .42, seed: 'r' + i }); d.position.set(J[i * 2 + 1], .1, Z0 - (i * 2 + .8) * SEG); s.add(d); return d; });
    // cameras
    s.cams.road = { eye: [-2.6, 2.9, 11.6], look: [.6, 1.5, -5], fov: 40 };
    s.cams.boot = { eye: [1.35, .55, -.1], look: [.02, .22, 1.55], fov: 30 };
    s.cams.crack = { eye: [1.0, 5.2, 7.0], look: [0, -.6, -5], fov: 44 };
    s.cams.high = { eye: [.4, 13.5, 7.5], look: [0, -1.5, -7.5], fov: 46 };
    s.cams.deep = { eye: [1.15, 1.9, .5], look: [-.15, -2.2, -6], fov: 50 };
    s.cams.sides = { eye: [.6, 5.8, 10.5], look: [.7, .3, -8], fov: 48 };
    s.cams.after = { eye: [-7, 6.5, 8], look: [.4, -.4, -6], fov: 44 };
    s.mark('a', 0, 5.0, 180); s.mark('b', 0, 1.55, 180);
    const tap = s.wt(5, 'Once') + .15, split = s.wt(6) - .75;
    s.sfx.push({ n: 'thud', t: tap, g: 1 }, { n: 'crack', t: split, g: 1 }, { n: 'rumble', t: split + .1, g: 1 }, { n: 'boom', t: split + .35, g: 1 }, { n: 'crack', t: split + .8, g: 1 }, { n: 'crash', t: split + 1.2, g: .8 }, { n: 'rumble', t: split + 1.9, g: .8 }, { n: 'wind', t: s.wt(8), g: .5 });
    return (t, c) => {
      fl.forEach(o => { const y = ((o.y - t * o.v) % 6 + 6) % 6; o.m.position.set(o.x + .2 * sin(t * .8 + o.p), y, o.z); });
      const q = t - split; const openAt = i => OPEN * Math.min(1, .25 + i * .2) * eio((q - i * .085) / 1.3);
      sides.forEach((L, k) => L.forEach((g, i) => { g.position.x = (k ? 1 : -1) * openAt(Math.min(i, NS)); g.position.y = q > i * .085 && q < i * .085 + 1.4 ? .04 * sin(t * 47 + i) : 0; }));
      off.position.x = 3.1 + openAt(16); const tr = s.P.tr; tr.root.position.x = -.85 - openAt(4); post.position.x = 2.15 + openAt(0) * (q > 0 ? 1 : 0);
      rocks.forEach(o => { const d = q - o.i * .085 - o.d * .4; if (d < 0) { o.m.visible = false; return; } o.m.visible = true; const x = J[Math.min(o.i, NS)] + o.q * (openAt(o.i) - o.vx * Math.min(d, 1.2)); o.m.position.set(x, Math.max(-DEEP, o.up * d - 4.5 * d * d), o.z); o.m.rotation.set(d * o.spin, 0, d * o.spin * .7); });
      dust.forEach((d, i) => { const u = q - i * .17; d.visible = u >= 0; d.run(u < 0 ? -1 : u, 1); });
      // one tap of the boot: the toe lifts, then comes down
      const p = s.P.renn; const u = t - (tap - .55); if (u > 0 && u < .75) { const lift = u < .55 ? eio(u / .3) : 1 - cl((u - .55) / .08); const f = p.legs[0].ft; f.rotation.x = -.6 * lift; f.position.y += .09 * lift; }
      p.straw.rotation.x = q > 0 && q < 1.2 ? -.1 * sin(q * 16) * (1 - q / 1.2) : 0;
    };
  },
  shots: `
1 cam road long | renn:walk>a~3.4 | #wind:.6
2 mcu tr push long | tr:smug | #tick
3 cu tr static long | tr:stop+angry | #whoosh
4 low renn orbit long f26 | renn:walk>b~3.6, tr:sus | #tick
5 cam boot static | tr:sus+cross | -
6+-0.8 cam crack shake long | tr:shock+headhold | -
7+-1.5 cam deep long | - | -
7 cam high long | - | #tick
8 cam sides long | tr:scared+headhold | #tick@other
9 mcu tr push long | tr:worry+shrug | -
10 xcu renn static dutch long | renn:smug | #ding
11 cam after long pull | tr:sad+droop | #tick
12 low renn orbit- long f28 | renn:flat | #tick
`,
};
export default D;
