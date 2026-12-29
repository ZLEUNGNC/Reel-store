// RN14: an interview room with a wall of window onto a mountain. A staring contest, a clock running wild, one blink, and the mountain splits.
import { PR, G, B, R, C, S, T, D as Disc, sign, block, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng, bake, poly, abs } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const ZW = -3.2, MZ = -24, BY = -4;   // the window wall, how far the mountain is, its foot
// the break line from the foot to the summit: [across, height]
const CUT = [[0, BY], [.5, -2], [-.3, -.2], [.55, 1.6], [-.4, 3.3], [.3, 4.9], [-.15, 6.4], [.1, 7.8]];
const D = {};
D.RN14 = {
  mood: 'cool', apron: false,
  title: 'NEVER\nOUTSTARE *RENN*', music: 'doc*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.7, 3: 0.8, 4: 1, 5: 0.9, 6: 1.2, 7: 1.7, 8: 4, 9: 1.3, 10: 1.3, 11: 2, 12: 0.8 },
  end: { mode: 'puzzle', who: 'renn,int', arm: ['inpockets', 'shrug'] }, stk: { q: 'First to blink loses. Your move?', a: ['Blink first', 'Stay calm', 'Close your eyes'], ok: 1 },
  cast: {
    renn: [RENN, 1.05, .1, -52, { arm: 'inpockets', talk: 'inpockets', x: 'flat', seat: .46, base: 'sit', noblink: true, nolook: 1, look: 'int' }],
    int: ['s3 h:side/grey t:suit/char/white tie:#2f5bff l:char f:black g firm:JANE_STREET', -1.05, -1.5, 52, { to: 'renn', seat: .46, base: 'sit', x: 'smug', noblink: true }],
  },
  set(s) {
    const wall = '#d9d3c8', trim = '#4a3c34';
    s.add(B(9.4, .1, 8.6, '#8a6a52', 0, -.1, 1.1), ...N(16, i => B(.015, .004, 8.4, '#77594a', -4.4 + i * .59, 0, 1.1)));
    // window wall: a sill, two piers, a lintel and thin frames; the glass is just air
    s.add(B(9.4, .5, .18, wall, 0, 0, ZW), B(9.4, 1.5, .18, wall, 0, 3.7, ZW), ...[-1, 1].map(q => B(1.5, 3.2, .18, wall, q * 3.95, .5, ZW)), ...[-3.2, -1.07, 1.07, 3.2].map(x => B(.07, 3.2, .1, trim, x, .5, ZW + .02)), B(6.5, .09, .28, trim, 0, .47, ZW + .05), B(6.5, .09, .12, trim, 0, 3.66, ZW + .05));
    s.add(...[-1, 1].map(q => B(.18, 5.2, 8.6, '#c9c1b4', q * 4.7, 0, 1.1)));
    s.add(sign('JANE STREET', 2.7, .52, { bg: '#ffffff', c: '#10204a', font: 'InterX' }, .15, 4.3, ZW + .14));
    s.add(PR.shelf(-4.45, .1, { c: '#5a3a28', ry: PI / 2 }), PR.plant(-3.9, -2.6, { h: 1.3 }), PR.plant(3.9, -2.6, { h: 1.2, seed: 4 }), PR.pic((g, w, h) => { g.fillStyle = '#f4ead2'; g.fillRect(0, 0, w, h); block(g, 'DON\'T\nBLINK', w * .1, h * .15, w * .8, h * .7, { font: 'InterX', c: '#1b1626' }); }, .9, .9, 4.57, 2.7, -.6, -PI / 2));
    // chairs, facing each other
    s.add(PR.chair(1.05, .1, { c: '#5a3a28', s: '#7a2f36', ry: -52 * PI / 180 }), PR.chair(-1.05, -1.5, { c: '#5a3a28', s: '#2f4a6a', ry: 52 * PI / 180 }));
    // a low side table with the water that will ripple
    s.add(G(C(.3, .3, .04, '#3b2a20', 0, .52, 0, 16), C(.03, .05, .52, '#3b2a20'), C(.06, .05, .16, '#dff0f8@.45', .05, .56, 0, 10)).at(-.35, 0, .75));
    // the clock on the pier
    const hh = G(B(.045, .26, .015, '#1b1626', 0, -.02, 0)), mm = G(B(.028, .4, .015, '#c8322b', 0, -.03, 0)); const clk = s.prop('clk', G(C(.58, .58, .07, '#23252f', 0, 0, 0, 30).rx(PI / 2).at(0, 0, -.06), Disc(.5, '#fffdf7', 0, 0, .02, 30), ...N(12, i => B(.035, .09, .012, '#1b1626', 0, -.045, 0).at(.41 * sin(i / 12 * TAU), .41 * cos(i / 12 * TAU), .032).rz(-i / 12 * TAU)), hh.at(0, 0, .045), mm.at(0, 0, .06))); clk.position.set(-3.95, 2.45, ZW + .16);
    // outside: snowfields far below, a pine wood and the mountain in two halves
    s.add(B(90, .2, 40, '#e8f0fa', 0, BY - .2, -26));
    const half = q => { const g = G(); const side = q < 0 ? [[-11, BY], [-7.4, .2], [-5.6, -.2], [-3.2, 4.4], [-1.9, 4.0]] : [[11, BY], [7.8, -.4], [6.1, .5], [3.5, 3.9], [1.8, 4.3]];
      g.add(poly([...side, ...[...CUT].reverse()], 2.4, q < 0 ? '#6b7d9e' : '#667796', 0, 0, 0));
      // snow cap and ridges on the front
      const cap = q < 0 ? [[.1, 7.8], [-1.9, 4.0], [-1.5, 4.7], [-1.0, 3.9], [-.4, 5.0], [-.15, 4.3], [.3, 4.9], [-.15, 6.4]] : [[.1, 7.8], [1.8, 4.3], [1.45, 4.9], [1.0, 4.1], [.65, 5.1], [.3, 4.9], [-.15, 6.4]];
      g.add(poly(cap, .08, '#f7faff', 0, 0, 1.23), poly(q < 0 ? [[-4.6, 1.7], [-2.6, BY], [-7.6, BY]] : [[4.9, 1.6], [7.2, BY], [2.4, BY]], .06, '#566788', 0, 0, 1.22));
      // the raw rock inside the break, seen once it opens
      g.add(...CUT.slice(1).map(([x, y], i) => { const [x0, y0] = CUT[i], L = Math.hypot(x - x0, y - y0); return B(.16, L, 2.45, '#3a3550', 0, -L / 2, 0).at((x + x0) / 2 - q * .0 + q * .09, (y + y0) / 2, 0).rz(Math.atan2(x0 - x, y - y0)); }));
      g.position.set(0, 0, MZ); g.scale.x = .72; s.add(g); return g; };
    const hv = [half(-1), half(1)]; const raw = hv.map(g => g.children.slice(-(CUT.length - 1)));
    s.add(...N(46, i => { const x = -16 + (i * 7.7) % 32, z = -13 - (i * 3.1) % 7, h = .9 + (i % 5) * .25; return G(C(0, h * .3, h, '#2f5a4c', 0, 0, 0, 6), C(0, h * .12, h * .35, '#eef4ff', 0, h * .66, 0, 6)).at(x, BY, z); }));
    s.add(PR.mount(-17, -34, { r: 8, h: 11, y: BY, c: '#8493b0', n: 7 }), PR.mount(18, -36, { r: 9, h: 12, y: BY, c: '#8a98b4', n: 7 }));
    const clouds = [[-8, 6.5, -30, 1.6], [9, 8, -34, 2], [-3, 10, -36, 1.4]].map(c => { const g = PR.cloud(...c); s.add(g); return g; });
    const r = rng('rn14'); const rocks = N(70, i => { const sz = .15 + r() * .45; const m = B(sz, sz, sz, i % 3 ? '#4a4662' : '#eef4ff', 0, -30, 0); s.add(m); return { m, y: r() * 9 - 2, x: (r() - .5) * 1.4, vx: (r() - .5) * 2.4, d: r() * 1.3, sp: 1 + r() * 4 }; });
    const dust = [-1, 0, 1].map((q, i) => { const d = PR.puff(16, 3, '#eef2fa', { up: 2.6, sc: .75, sp: .38, op: .6, seed: 'm' + i }); d.position.set(q * 1.8, BY + 1.5 + abs(q), MZ + 2.4); s.add(d); return d; });
    // the interviewer's watering eyes
    const P = s.P.int; const tears = N(4, i => { const m = S(.022, '#8fd4ff!', 0, 0, 0, 1); P.head.add(m); return { m, q: i % 2 ? 1 : -1, o: i * .33 }; });
    // a red bow on the new mountain
    const bow = G(...[-1, 1].map(q => poly([[0, 0], [q * 1.5, .7], [q * 1.5, -.7]], .2, '#d8332f')), S(.36, '#b02028', 0, 0, 0, 1), ...[-1, 1].map(q => poly([[0, 0], [q * .5, -1.6], [q * 1.0, -1.35]], .15, '#d8332f'))); bow.position.set(1.7, 3.0, 1.6); hv[1].add(bow);
    // cameras
    s.cams.office = { eye: [1.1, 2.1, 8.2], look: [-.1, 1.6, -3], fov: 42 };
    s.cams.clk = { eye: [-2.5, 2.3, 1.1], look: [-3.9, 2.4, ZW], fov: 27 };
    s.cams.tears = { eye: [.6, 1.3, .25], look: [-1.05, 1.27, -1.5], fov: 22 };
    s.cams.blink = { eye: [-.15, 1.22, .75], look: [1.05, 1.26, .12], fov: 30 };
    s.cams.crack = t => ({ eye: [.5, 1.7, 5.4], look: [0, 2.0, -8], fov: 42 });
    s.cams.mtn = { eye: [0, 2.0, -1.9], look: [0, 2.0, MZ], fov: 46 };
    s.cams.over = { eye: [-.15, 1.25, 2.5], look: [-.5, 1.75, -3], fov: 48 };
    s.cams.turned = { eye: [.5, 1.6, 4.0], look: [-.55, 1.7, -3], fov: 46 };
    s.cams.gift = { eye: [.5, 1.9, 6.8], look: [.75, 1.9, -6], fov: 44 };
    const hours = s.wt(4), end4 = s.wt(6), blink = s.wt(6, 'Once', 1, 'e'), split = s.wt(7, 'cracked') - .1, gift = s.wt(10, 'mountain') - .1;
    s.sfx.push({ n: 'clock', t: hours, g: 1 }, { n: 'clock', t: hours + 1.6, g: 1 }, { n: 'drop', t: s.wt(5, 'watered'), g: .8 }, { n: 'heart', t: blink - .9, g: 1 }, { n: 'tick', t: blink, g: 1 }, { n: 'crack', t: split, g: 1 }, { n: 'boom', t: split + .15, g: 1 }, { n: 'rumble', t: split + .3, g: 1 }, { n: 'crack', t: split + .7, g: 1 }, { n: 'rumble', t: split + 1.9, g: .9 }, { n: 'spark', t: gift, g: 1 });
    return (t, c) => {
      // hours go by
      const u = Math.max(0, t - hours); const turns = t < end4 ? u * u * .55 : (end4 - hours) ** 2 * .55; mm.rotation.z = -turns * TAU - .4; hh.rotation.z = -turns / 12 * TAU - 2.2;
      // the light goes long and orange while they stare, then comes back with the noise
      const eve = eio((t - hours) / (end4 - hours)) * (1 - cl((t - blink) / .3)); s.lk.key = [lerp(.95, 1.5, eve), lerp(1.05, .85, eve), lerp(1.18, .62, eve)];
      const wet = c.t >= s.wt(5); tears.forEach(o => { o.m.visible = wet && t < split; const k = ((t * .8 + o.o) % 1); o.m.position.set(o.q * .095, .24 - .2 * k * k, .215); o.m.scale.setScalar(.7 + .5 * sin(PI * k)); });
      const q = t - split; const open = eio(q / 2.4);
      hv.forEach((g, i) => { const d = i ? 1 : -1; g.position.x = d * 1.7 * open; g.rotation.z = -d * .09 * open; g.position.y = q > 0 && q < 2.4 ? .08 * sin(t * 43 + i * 2) : 0; }); raw.forEach(L => L.forEach(m => { m.visible = q > 0; }));
      rocks.forEach(o => { const d = q - o.d; if (d < 0 || d > 3) { o.m.visible = false; return; } o.m.visible = true; o.m.position.set(o.x * (1 + open) + o.vx * d, o.y - 2.6 * d * d, MZ + 1.4 + d * .7); o.m.rotation.set(d * o.sp, d * 2, d * o.sp * .6); });
      dust.forEach((d, i) => { const v = q - .5 - i * .2; d.visible = v >= 0; d.run(v < 0 ? -1 : v, 1); });
      clouds.forEach((g, i) => { g.position.x = [-8, 9, -3][i] + (t < end4 ? u * u * .25 : (end4 - hours) ** 2 * .25) * (i % 2 ? .6 : 1) % 18; });
      const b = t - gift; bow.visible = b > 0; bow.scale.setScalar(1.35 * Math.max(.01, back(b / .5)));
      const p = s.P.renn; p.straw.rotation.x = q > 0 && q < .9 ? -.1 * sin(q * 18) * (1 - q / .9) : 0;
    };
  },
  shots: `
1 cam office long push | renn:flat | #tick
3 cu int static long | int:point>renn+smug | #tick
4 cam clk static long | int:flat | -
5 cam tears static long | int:sad+rest | -
6 low renn orbit long f26 | - | -
.@blinked cam blink static long | renn:flat, renn:closed@Once, renn:flat@+1.1 | -
7+-.7 cam crack shake long | renn:flat, int:sad | -
7+2.3 cam mtn quake long | - | -
8 cam over long | int:smug+point>renn | -
9 xcu renn static dutch long | renn:smug | #ding
9+1.1 cam turned long | int:stand+turn>180+shock+headhold | #whoosh
10 cam gift long pull | int:at>-.55/-1.3/25+happy+present | -
12 low renn orbit- long f28 | renn:flat | #tick
`,
};
export default D;
