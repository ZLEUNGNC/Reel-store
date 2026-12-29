// RN17: a river gorge at dawn, the bridge to BlackRock broken. Renn walks off the edge and the fallen stone comes up to meet each boot, then drops again behind him.
import { PR, G, B, R, C, S, T, sign, block, texq, N, sin, cos, PI, TAU, cl, lerp, eio, eo, rng, bake } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const E0 = .2, E1 = -10.2, WY = -6, RX = -.2, FAR = -12.2;   // the two broken ends, the water, Renn's line across, where he stops
const D = {};
D.RN17 = {
  mood: 'dawn', look: { bgt: [.36, .52, .86], bgb: [1, .82, .66] }, apron: false,
  title: 'NEVER TELL RENN THE\nBRIDGE IS *OUT*', music: 'quirky*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.5, 3: 0.7, 4: 1.3, 5: 1, 6: 1.6, 7: 1, 8: 4, 9: 1.2, 10: 2, 11: 0.6 },
  end: { mode: 'hire', who: 'renn,g', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { q: 'How would you get across?' },
  cast: {
    renn: [RENN, RX, 3.4, 180, { arm: 'inpockets', x: 'flat' }],
    g: ['s3 h:crop/brown t:puffer/yellow l:char f:black hat:hard/white mo:brown w:1.2 firm:BLACKROCK', 1.35, 1.25, -125, { to: 'renn' }],
  },
  set(s) {
    s.floorY = -7.6;
    const r = rng('gorge'), rock = ['#a26a4c', '#8f5b43', '#b27a58', '#96624a', '#7f5040'];
    // the two walls of the gorge: stacked courses of rock with a ragged face, snow-dusted grass on top
    const cliff = (face, dir) => {
      const L = [];
      for (let j = 0; j < 9; j++) { const y = -8.1 + j * .9; for (let x = -26; x < 26;) { const w = 1.2 + r() * 2.4, o = r() * .55 * (j < 8 ? 1 : .15); L.push([w, .92, 3, rock[(j + Math.floor(r() * 2)) % 5], x + w / 2, y, face - dir * (1.5 + .1 - o) + dir * (j < 8 ? (8 - j) * .04 : 0)]); x += w; } }
      s.add(bake(L), B(52, .14, 16, '#7f9a5a', 0, -.1, face - dir * 8.1), B(52, 8, 13, '#8f5b43', 0, -8.1, face - dir * 9.4));
    };
    cliff(E0 + .75, -1); cliff(E1 - .75, 1);
    // the road up to the bridge and away on the other side
    s.add(B(2.0, .05, 14, '#6d6a74', RX, 0, E0 + 7), B(2.0, .05, 7, '#6d6a74', RX, 0, E1 - 3.5));
    // what is left of the bridge: two snapped ends with hanging planks and bent rails
    for (const [z, d] of [[E0, -1], [E1, 1]]) {
      s.add(B(2.0, .45, 1.0, '#9a93a0', RX, -.45, z - d * .5), ...N(5, i => B(.34, .2 + r() * .2, .25 + r() * .35, '#857e8c', RX - .8 + i * .4, -.42, z + d * .14).rx(d * r() * .3)));
      for (const q of [-1, 1]) s.add(...N(3, i => B(.14, .75, .14, '#55505f', RX + q * .95, 0, z - d * (.15 + i * .9))), B(.09, .09, 2.1, '#55505f', RX + q * .95, .68, z - d * 1.05), B(.07, .07, .8, '#55505f', RX + q * .95, .42, z + d * .25).rx(d * .55));
      s.add(B(.8, 6, .8, '#8b8494', RX, WY - .8, z - d * .1).sc(1, .55, 1));
    }
    for (const [z, h] of [[-3.3, 2.5], [-6.9, 1.6]]) s.add(G(B(1.1, h, .9, '#8b8494'), B(.5, .5, .5, '#9a93a0', .2, h - .1, 0).rz(.4)).at(RX - 1.9, WY - .2, z));
    s.add(...N(16, i => B(.4 + r(), .3 + r() * .6, .4 + r(), ['#8b8494', '#9a93a0', '#77717f'][i % 3], -7 + r() * 14, WY - .15, -9 + r() * 8.5).ry(r() * 3).rz(r() * .5 - .25)));
    // the river
    s.add(B(60, .2, 16, '#2f7f9e', 0, WY - .2, -5));
    const foam = N(46, i => { const m = B(.5 + r() * 1.3, .03, .09, i % 3 ? '#8fd0e0' : '#e8fbff', 0, WY, 0, { cast: false }); s.add(m); return { m, x: r() * 40, z: -10.4 + r() * 10.8, v: .8 + r() * 1.4 }; });
    // the far bank: BlackRock, pines, mountains
    const tw = G(PR.tower(0, 0, { w: 4.2, d: 3, h: 9.5, c: '#2b2f3a', win_: '#ffd9a0', cols: 6, gap: .6, seed: 4 }), sign('BlackRock', 3.7, .9, { bg: '#f7f7f5', c: '#0b0b0b', font: 'InterX', b: .05, bc: '#d9a92f' }, 0, 3.0, 1.62), B(1.2, 1.7, .12, '#ffd9a0', 0, 0, 1.52), B(2.2, .16, .8, '#d9a92f', 0, 1.75, 1.7)); tw.position.set(-1.2, 0, -18.5); s.add(tw);
    s.add(...[[-6, -13.5, 2.4], [4.4, -14.5, 2.8], [-9, -17, 3.2], [7.6, -18, 2.6], [-5.5, 6.5, 2.2], [9, 5, 2.6], [-8, 3, 3]].map(([x, z, h], i) => PR.tree(x, z, { h, k: 1, c: i % 2 ? '#2f6a4c' : '#3a7a52' })));
    s.add(...[[-16, -34, 9, 13], [-2, -40, 12, 19], [13, -33, 8, 12], [26, -20, 8, 11], [-27, -18, 9, 12]].map(([x, z, rd, h], i) => PR.mount(x, z, { r: rd, h, c: ['#7a6f94', '#8b7a99', '#6c6488'][i % 3], n: 7 })));
    // the guard's barrier, pushed to one side
    s.add(G(...[-.55, .55].map(x => B(.09, .9, .09, '#f4f1ec', x, 0, 0)), ...N(6, i => B(.22, .2, .08, i % 2 ? '#f4f1ec' : '#e0383e', -.55 + i * .22, .66, 0)), sign('BRIDGE OUT', 1.05, .36, { bg: '#ffb52e', c: '#1b1626', font: 'InterX' }, 0, .4, .07)).at(2.0, 0, .55).ry(-.25));
    // the pieces that come up out of the river
    const n = 14, step = (E0 - E1) / n;
    const chunks = N(n, i => {
      const g = G(R(1.45, .34, step - .05, ['#a8a1ae', '#9a93a0', '#b2abb8'][i % 3], 0, -.34, 0, .05), B(1.0, .28, step - .28, '#857e8c', (r() - .5) * .2, -.58, 0), B(.5, .22, step - .4, '#77717f', (r() - .5) * .5, -.76, 0), B(.5, .006, step - .14, '#6d6a74', 0, 0, 0));
      if (i % 3 === 1) g.add(B(.12, .4, .12, '#55505f', i % 2 ? .66 : -.66, 0, 0));
      const drops = N(5, k => { const m = S(.05 + r() * .04, '#cdf2ff@.85', (r() - .5) * 1.2, -.9, (r() - .5) * .5, 0); g.add(m); return { m, p: r() }; });
      const splash = PR.puff(9, .7, '#dff8ff', { up: 1.1, sc: .15, sp: .8, op: .75, seed: 'sp' + i }); splash.position.set(RX, WY + .05, E0 - (i + .5) * step); splash.visible = false; s.add(g, splash);
      return { g, z: E0 - (i + .5) * step, drops, splash, rx: (r() - .5) * 1.2, rz: (r() - .5) * 1.2 };
    });
    // Renn's walk: up to the edge while the voice says so, then across at one even, unbothered pace
    const t0 = s.wt(4) - .5, t1 = s.wt(5) - .1, t2 = s.wt(7, 'end') + 1.0, E = s.P.renn.ev.mv;
    E.push({ t: t0, how: 'walk', to: { x: RX, y: 0, z: E0 + .45, yaw: PI }, d: t1 - t0 }, { t: t1, how: 'walk', to: { x: RX, y: 0, z: FAR, yaw: PI }, d: t2 - t1 });
    s.mark('turned', RX, FAR, 0);
    const rz = () => s.P.renn.cur ? s.P.renn.cur.z : 3.4;
    s.cams.est = { eye: [7.2, 4.6, 8.6], look: [-1.0, -1.2, -6], fov: 52 };
    s.cams.river = { eye: [3.8, 2.6, 2.6], look: [-1.0, -5.0, -5.5], fov: 50 };
    s.cams.edge = () => ({ eye: [5.0, -.2, -1.9], look: [RX, .1, Math.min(.2, rz())], fov: 44 });
    s.cams.under = () => ({ eye: [9.4, -1.6, rz() - 4.2], look: [RX, -2.4, rz() - .2], fov: 56 });
    s.cams.behind = () => ({ eye: [2.5, 3.4, rz() - 4.2], look: [RX, -.7, rz() + .8], fov: 52 });
    s.cams.side = () => ({ eye: [9.6, -.3, rz() - .6], look: [RX, -.9, rz() + .5], fov: 50 });
    s.cams.scale = { eye: [16.5, 2.4, -8.4], look: [0, -1.6, -8.2], fov: 66 };
    s.cams.after = { eye: [3.0, 3.0, 6.4], look: [-.3, -.2, -9], fov: 46 };
    return (t, c) => {
      foam.forEach(f => f.m.position.set(((f.x + t * f.v) % 40) - 20, WY + .01, f.z));
      const z = rz();
      chunks.forEach((q, i) => {
        const ahead = z - q.z, k = eio((2.5 - ahead) / 1.9), back = -ahead - .65;
        let y = lerp(WY - .5, 0, k); const fell = back > 0 ? Math.min(back * back * 3.4, -WY + .5) : 0; y -= fell;
        const loose = back > 0 ? cl(back / 1.2) : 1 - k;
        q.g.position.set(RX + q.rx * loose * .5, y, q.z); q.g.rotation.set(q.rx * loose * .7, q.rz * loose * .4, q.rz * loose * .6);
        const wet = (k > .02 && k < .98) || (back > 0 && y > WY + .5);
        q.drops.forEach(d => { d.m.visible = wet && back <= 0; d.m.position.y = -.8 - ((t * 1.8 + d.p) % 1) * 1.6; });
        const near = y < WY + 1.4 && y > WY - .3 && (back > 0 || k > 0); q.splash.visible = near; if (near) q.splash.run(t * 1.2);
      });
      const p = s.P.renn; p.straw.rotation.x = c.cue('tw') >= 0 && c.cue('tw') < .8 ? -.13 * sin(c.cue('tw') * 18) * (1 - c.cue('tw') / .8) : 0;
    };
  },
  shots: `
1 cam est push long | - | #wind
2 cam river push long | - | #splash@river ; #rumble
3 mcu g long | g:stop+sus | #wind:.5
4+-1.2 low renn orbit long f26 p9 | renn:flat, g:shock+gasp2 | #tick
5 cam edge long | - | #wind@Off
.@Into low renn orbit- long f30 | g:shock+headhold | #heart
6+-.9 cam under long | - | #splash ; #whoosh ; #clack@pieces ; #splash@out ; #clack@meet ; #clack@step ; #clack@time
.@One cam side long
7 cam behind long | - | #splash@Behind ; #crash@fell ; #splash@down
7@end+.7 cam scale long | - | #splash ; #clack@+.6 ; #crash@+1.2
8+-.5 mcu g long | g:shock+pointcam, renn:at>turned | #wind:.4
9+-1.0 xcu renn static dutch long | renn:flat | !tw ; #tick
10+-1.0 low renn orbit long f28 | renn:smug | #ding
11 cam after pull long | g:dead+droop | #wind:.4
`,
};
export default D;
