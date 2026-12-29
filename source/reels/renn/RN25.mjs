// RN25: a summit park at sunset. The Climb leaderboard sinks into the lawn, a rock column rises under every player to their score, and Renn's name goes into orbit.
import { PR, G, B, R, C, S, T, sign, texq, block, N, sin, cos, PI, TAU, cl, lerp, eio, eo, rng, bake, STK, card } from '../../core/base2.mjs';
import { screen, logo } from '../../core/ui.mjs';
import { PAL } from '../../core/merch.mjs';
import { RENN } from './_renn.mjs';

const K_ = .2;   // metres of rock per Climb point
// who stands where, and what they scored
const SPOT = { s1: [-2.3, -2.4, 24], s2: [2.7, -3.9, 18], q1: [2.35, -1.9, 36], q2: [-2.1, -4.7, 48], cr: [1.3, -4.4, 57] };
const ROWS = [['A creator', 57, '10M followers'], ['A quant', 48, 'Quant'], ['Another quant', 36, 'Quant'], ['A student', 24, 'Student'], ['Another student', 18, 'Student']];
const D = {};
D.RN25 = {
  mood: 'dusk', apron: false,
  title: 'NEVER ASK HIM\nHIS *CLIMB* SCORE', music: 'quirky*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', word: 'CLIMB', wordfor: 'for an invite',
  gap: { 2: .9, 3: .9, 4: .9, 5: 1.3, 6: 4, 7: 1, 8: 2.6, 9: 1.3, 10: 1.3, 11: .8 },
  end: { mode: 'climb', who: 'renn,cr', arm: ['inpockets', 'shrug'] }, stk: { per: .9 },
  cast: {
    renn: [RENN, 0, 1.3, 0, { arm: 'inpockets', talk: 'inpockets', x: 'flat' }],
    cr: ['s5 h:curly/blond t:hoodie/#ff5ca8 l:char f:white', SPOT.cr[0], SPOT.cr[1], -10, { x: 'smug' }],
  },
  set(s) {
    const r = rng('rn25');
    // lawn, a stone path, hedges, far blue mountains
    s.add(PR.floor(70, 70, '#5f9a52').at(0, 0, -14));
    s.add(bake(N(120, i => [.62, .02, .42, ['#d9c3a0', '#c9b08c', '#e4d1b0'][i % 3], -1.05 + (i % 4) * .68 + (Math.floor(i / 4) % 2) * .2, 0, 4.6 - Math.floor(i / 4) * .46])));
    s.add(...[-1, 1].flatMap(q => N(9, i => S(.34 + r() * .12, ['#3f7a44', '#4c8a4a'][i % 2], q * (3.7 + r() * .3), .25, 2 - i * 1.1, 1))));
    s.add(...[[-16, -34, 12, 17], [15, -36, 13, 19], [-4, -46, 15, 21], [28, -22, 9, 12], [-29, -20, 10, 13]].map(([x, z, rr_, h], i) => PR.mount(x, z, { r: rr_, h, c: ['#6b5f8c', '#7a6a94', '#5d5480'][i % 3], n: 8 })));
    s.add(...[-1, 1].flatMap(q => [[5.2, -1], [6.0, -6], [5.4, -10]].map(([x, z]) => G(C(.1, .13, .7, '#5a4030'), C(0, .75, 1.5, '#356b46', 0, .5, 0, 8), C(0, .55, 1.1, '#3f7a50', 0, 1.35, 0, 8)).at(q * x, 0, z))));
    // the board: the leaderboard first, then Renn's run on the real Climb screen. It carries the Citadel banner
    const t4 = s.wt(4) - .1, done = s.wt(4, 'seconds', 1, 'e') - s.wt(4) + .35, rise = s.wt(5, 'turned') - .2;
    const draw = (g, W, H, t) => {
      if (t >= t4) { const q = Math.max(0, t - t4); screen(g, W, H, 'climb', q, { per: done / 20, done, rate: 44 / done, score: 60, right: 20 }); return; }
      const u = W / 400; g.fillStyle = STK.bg; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.fillRect(0, 0, W, 56 * u); logo(g, 16 * u, 28 * u, 28 * u);
      block(g, 'Climb leaderboard', 20 * u, 66 * u, W - 40 * u, 56 * u, { font: 'Bricolage', c: STK.navy });
      const rh = (H - 150 * u) / ROWS.length;
      ROWS.forEach(([n, p, k], i) => { const y = 134 * u + i * rh; card(g, 18 * u, y, W - 36 * u, rh - 14 * u, { r: 16 * u, bw: 2.4 * u, sh: 5 * u, bg: i ? '#fff' : '#ffd23f' }); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = STK.navy; g.font = `${28 * u}px Bricolage`; g.fillText(String(i + 1), 34 * u, y + (rh - 14 * u) / 2); g.font = `${24 * u}px InterX`; g.fillText(n, 72 * u, y + (rh - 14 * u) * .36); g.font = `${15 * u}px InterM`; g.fillStyle = STK.mt; g.fillText(k, 72 * u, y + (rh - 14 * u) * .72); g.textAlign = 'right'; g.font = `${38 * u}px Bricolage`; g.fillStyle = STK.blue; g.fillText(String(p), W - 36 * u, y + (rh - 14 * u) / 2); });
    };
    const [bg, fg] = PAL.CITADEL;
    const bd = G(B(2.56, 3.76, .14, '#15161d', 0, .62, -.09), texq(2.4, 3.6, draw, 0, 2.5, .0, 0, { dyn: 1, res: 420, glow: 1 }), G(B(2.6, .62, .12, bg, 0, -.31, -.06), texq(2.4, .5, (g, W, H) => block(g, 'CITADEL', 0, 0, W, H, { font: 'Serif', c: fg }), 0, 0, .02, 0, { cut: true, res: 420 })).at(0, 4.72, 0), ...[-1, 1].map(q => C(.08, .08, .7, '#2a2d36', q * 1.0, 0, -.1))).at(0, 0, -6.6); s.add(bd);
    // a rock column under each player, buried until the leaderboard turns real
    const cols = {};
    for (const [n, [x, z, p]] of Object.entries(SPOT)) {
      const h = p * K_, g = G(); const parts = [];
      for (let y = 0, i = 0; y < h - .01; y += .42, i++) { const w = 1.05 + r() * .22 + (h - y) * .015; parts.push([w, Math.min(.42, h - y) + .02, w * .92, ['#8c7a86', '#7d6c7c', '#99848c', '#86727e'][i % 4], (r() - .5) * .08, -h + y, (r() - .5) * .08]); }
      g.add(bake(parts), B(1.16, .14, 1.08, '#f4f8ff', 0, -.12, 0), sign(String(p), .78, .46, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', b: .06, bc: '#1b1626' }, 0, -.46, .66));
      g.position.set(x, -.001, z); g.visible = false; s.add(g); cols[n] = { g, h, x, z };
    }
    // the mountain behind them
    const big = G(C(.6, 7.5, 14, '#776686', 0, 0, 0, 9), C(.62, 2.6, 4.4, '#f4f8ff', 0, 9.65, 0, 9), C(.2, 4.6, 8.5, '#86718c', -4.6, 0, 1.2, 8), C(.2, 4.2, 7.2, '#6b5b7c', 4.8, 0, .8, 8)); big.position.set(0, -15, -13); s.add(big);
    const dust = N(3, i => { const d = PR.puff(16, 2.6, '#d8c0b0', { up: 1.2, sc: .42, sp: .45, seed: 'm' + i }); d.position.set((i - 1) * 2.4, .1, -3.4 - (i % 2) * 2.4); s.add(d); return d; });
    const rocks = N(36, () => { const m = B(.14 + r() * .16, .14 + r() * .12, .14 + r() * .14, '#8c7a86', 0, 0, 0); s.add(m); return { m, x: (r() - .5) * 7.5, z: -1.4 - r() * 5, v: 2 + r() * 3.5, o: r() * 2.2, p: r() * 9 }; });
    // the players on the columns, and the creator's ring light
    const L = { s1: 's2 h:bun/black t:hoodie/orange l:navy f:white', s2: 's6 h:crop/brown t:sweater/olive l:brown f:black', q1: 's3 h:side/black t:suit/#22304a/white/#4a9be0 firm:CITADEL', q2: 's7 h:bob/brown t:shirt/sky tie:navy l:char f:black firm:CITADEL' };
    const folk = Object.fromEntries(Object.entries(L).map(([n, sp]) => [n, s.extra(sp, SPOT[n][0], SPOT[n][1], -SPOT[n][0] * 5)]));
    const ringL = G(T(.3, .05, '#fff6e0!', 0, 1.62, 0, 24), C(.02, .02, 1.34, '#2a2d36'), C(.2, .24, .05, '#2a2d36')); s.add(ringL);
    // above the clouds: stars, the curve of the world, and his name
    const sky = G(...N(150, () => S(.05 + r() * .08, '#ffffff!', (r() - .5) * 46, 34 + r() * 50, -20 - r() * 12, 0, { cast: false }))); s.add(sky);
    const world = G(S(17, '#2f6fd0', 0, 0, 0, 3, { cast: false }), ...N(40, i => { const a = -1.25 + r() * 2.5, e = .45 + r() * .9; return S(1 + r() * 2, i % 3 ? '#4f9a55' : '#f4f8ff', sin(a) * cos(e) * 15.9, sin(e) * 15.9, cos(a) * cos(e) * 15.9, 1, { cast: false }); })); world.position.set(0, 26, -32); s.add(world);
    const clouds = N(34, i => { const g = PR.cloud(0, 0, 0, 1.6 + r() * 2, ['#ffd9c4', '#f4c4c0', '#ffe8d8'][i % 3]); g.position.set((r() - .5) * 26, 19 + r() * 6, -5 - r() * 14); s.add(g); return g; });
    const name = G(texq(4.2, 1.5, (g, W, H) => block(g, 'RENN', 0, 0, W, H, { font: 'InterX', c: '#ffd23f' }), 0, 0, .02, 0, { cut: true, res: 300, glow: 1 }), texq(2.4, .62, (g, W, H) => block(g, '60 pts', 0, 0, W, H, { font: 'InterX', c: '#ffffff' }), 0, -1.05, .02, 0, { cut: true, res: 300, glow: 1 }));
    const halo = T(2.7, .05, '#ffd23f!', 0, 0, 0, 60, { cast: false }), trail = G(...N(14, i => S(.2 * (1 - i / 16), '#ffd23f@.5', (r() - .5) * .3, -1.8 - i * .6, -.3, 1, { cast: false })));
    name.add(halo, trail); s.add(name);
    const launch = s.wt(7) - .1;
    s.sfx.push({ n: 'rumble', t: rise, g: 1 }, { n: 'boom', t: rise + .1, g: .8 }, { n: 'rumble', t: rise + 2, g: .9 }, { n: 'crash', t: rise + 3.6, g: .6 }, { n: 'swoop', t: launch + .2, g: 1 }, { n: 'riser', t: launch, g: .7 });
    const nameY = t => lerp(4, 56, eio((t - launch) / 2.6));
    // he isn't in the picture at all until "Then he took his go"
    const show = s.wt(4) - .08;
    s.cams.pair = (t, lt, k) => ({ eye: [lerp(-.5, -.9, k), 1.5, lerp(2.6, 2.1, k)], look: [-2.2, .95, -3.2], fov: 38 });
    s.cams.open = { eye: [.5, 2.5, 10.2], look: [0, 2.15, -3.5], fov: 44 };
    s.cams.scr = { eye: [0, 2.8, .5], look: [0, 2.55, -6.6], fov: 39 };
    s.cams.grow = (t, lt, k) => { const q = eio((t - rise) / 4.4); return { eye: [lerp(.6, -1.5, q), lerp(1.3, 3, q), lerp(9, 17.5, q)], look: [0, lerp(1.8, 6.2, q), -5], fov: 48 }; };
    s.cams.side = (t, lt, k) => ({ eye: [lerp(-11, -9, k), lerp(4, 6.5, k), 9.5], look: [0, 5.6, -5], fov: 46 });
    s.cams.ledges = (t, lt, k) => ({ eye: [lerp(2.5, .5, eio(k)), lerp(3, 10, eio(k)), 13], look: [.3, lerp(4, 9.6, eio(k)), -4], fov: 40 });
    s.cams.space = t => { const y = nameY(t); return { eye: [.6, y - 2.4 - 3 * (1 - eio((t - launch) / 2.6)), 9.5], look: [0, y - 1.1, -3], fov: 52 }; };
    s.cams.after = { eye: [-4, 5, 17], look: [0, 5.6, -5], fov: 46 };
    return (t, c) => {
      const q = cl((t - rise) / 4);
      s.P.renn.root.visible = t >= show && !(t >= s.wt(7) - .08 && t < s.wt(8) - 1.48);   // (and not peeking in under the orbit shot)
      bd.position.y = -5.6 * eio((t - rise) / 1.8); bd.visible = t < rise + 1.9;
      const lift = eio((t - rise - .25) / 3.6);
      for (const [n, o] of Object.entries(cols)) { const y = o.h * lift; o.g.position.y = y; o.g.visible = t >= rise; const who = n === 'cr' ? s.P.cr.root : folk[n]; who.position.set(o.x, t >= rise ? y + .02 : 0, o.z); }
      ringL.visible = !(c.line(2) || (t >= t4 && t < s.wt(5))); ringL.position.set(SPOT.cr[0] - .55, t >= rise ? cols.cr.h * lift : 0, SPOT.cr[1] + .1);
      big.position.y = lerp(-15, 0, eio((t - rise - .1) / 4.2)); big.visible = t >= rise;
      dust.forEach(d => { d.visible = t >= rise && t < rise + 4.6; if (d.visible) d.run(t - rise, 0); });
      rocks.forEach(o => { const u = t - rise - o.o; o.m.visible = u >= 0 && u < 1.6; if (o.m.visible) { o.m.position.set(o.x, Math.max(.05, o.v * u - 4 * u * u), o.z + u * .6); o.m.rotation.set(u * 5 + o.p, o.p, u * 3); } });
      const up = t >= launch, y = nameY(t);
      name.visible = up; name.position.set(0, y, -3); halo.rotation.set(.35 + .12 * sin(t), .25 * sin(t * .7), 0); trail.visible = t < launch + 2.7;
      sky.visible = world.visible = up; clouds.forEach((g, i) => { g.visible = up; g.position.x += 0; });
      const sp = up && c.line(7) || (up && t < s.wt(8) - 1.4) ? cl((y - 18) / 28) : 0;
      const A = [.30, .26, .55], B_ = [.98, .62, .45];
      s.lk.bgt = A.map((v, i) => lerp(v, [.01, .01, .06][i], sp)); s.lk.bgb = B_.map((v, i) => lerp(v, [.07, .08, .22][i], sp));
      s.P.renn.straw.rotation.x = t > s.wt(9) && t < s.wt(9) + .8 ? -.12 * sin((t - s.wt(9)) * 9) : 0;
    };
  },
  shots: `
1 cam open long | cr:smug | #wind:.6
.@ask cam pair long | - | #tick
2 cam scr static long | - | #pop@leaderboard
3 mcu cr push long | cr:happy+point | #ding@Ten
4 low renn orbit long f26 | renn:flat | #boom:.7
.@Forty-five cam scr static long | - | #typefast ; #ding@seconds
5 cam grow long | cr:shock | #whoosh@turned
6+-1.8 cam side long | cr:shock+headhold | #gasp
6 cam ledges long | cr:look>up+worry | #tick
.@creator mcu cr push long | cr:smug+rest | #pop
7 cam space long | - | #harp@orbit
8+-1.4 low renn orbit long f26 | renn:flat | #ding
8 cu cr long | cr:sweat+look>up | #tick
9 xcu renn static dutch long | renn:smug | #ding
10 cam after long | cr:droop+sad | #tick
11 low renn orbit- long f28 | renn:flat | #tick
`,
};
export default D;
