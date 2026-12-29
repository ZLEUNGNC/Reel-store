// RN21: a golden valley. The Climb screen hangs in the sky; Renn's run fills it by itself, and the range grows a new peak with RENN cut into it.
import { PR, U, G, B, R, C, S, T, D, sign, texq, poly, flag, house, hill, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const SW = 6.4, SH = 7.04, SX = 0, SY = 3.7, SZ = -14;   // the sky screen: size, centre x, bottom, depth
const PX = 4.2, PZ = -34;                                 // the new peak
const D21 = {};
D21.RN21 = {
  mood: 'gold', look: { sun: [-.7, .6, .6], key: [1.35, 1.06, .74], sky: [.56, .48, .62], ground: [.42, .32, .20], bgt: [.34, .38, .70], bgb: [1, .74, .40] },
  title: 'NEVER CHALLENGE\nHIM ON *CLIMB*', music: 'quirky*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', word: 'CLIMB', wordfor: 'for an invite',
  gap: { 2: .6, 3: .4, 4: .6, 5: 1.3, 6: .6, 7: .5, 8: 1.3, 9: 4.2, 10: 1.3, 11: 1.3, 12: .6 },
  end: { mode: 'climb', who: 'renn,q', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { per: .8 },
  cast: { renn: [RENN, .25, .6, -6, { arm: 'inpockets', x: 'flat' }], q: ['s6 h:side/black t:suit/char/white tie:navy l:char f:black g mo:black firm:JANE_STREET', -1.15, -.5, 24, { to: 'renn' }] },
  set(s) {
    // the valley
    s.add(PR.floor(90, 90, '#a8a24e').at(0, 0, -24));
    s.add(...[[0, -4, 3.2, 8], [1.2, -11, 2.6, 7], [-1.4, -17, 2.2, 7], [.6, -23, 1.8, 7]].map(([x, z, w, d]) => B(w, .016, d, '#5fa8c8', x - 5.6, 0, z, { cast: false })));
    s.add(hill(-13, -16, 7, '#8f9440', .6), hill(13, -18, 8, '#7f8a3c', .62), hill(-20, -30, 11, '#6f7c3c', .6), hill(21, -30, 11, '#6f7c3c', .6));
    const r = rng('rn21');
    s.add(...N(130, i => { const x = (r() - .5) * 16, z = 4 - r() * 15; return abs(x) < 2.2 && z > -1.5 ? null : C(0, .05, .16 + r() * .14, i % 5 ? '#d9b23f' : '#f4ead2', x, 0, z, 4, { cast: false }); }));
    // the town below the screen
    [[-6.4, -17, '#e8d5b0'], [-4.3, -19.5, '#d9a47a'], [-2.2, -17.5, '#f4ead2'], [.2, -20, '#c98a6a'], [2.4, -17.8, '#e8d5b0'], [4.6, -20.5, '#f4ead2'], [6.8, -17, '#d9a47a'], [-7.8, -22, '#f4ead2'], [8.6, -22.5, '#e8d5b0'], [-3.4, -23, '#e8c890']].forEach(([x, z, c], i) => s.add(house(x, z, { w: 1.6, h: 1.3 + (i % 3) * .25, d: 1.4, c, roof: i % 2 ? '#a5492a' : '#7a4a5a', ry: (i % 3 - 1) * .2 }), B(.3, .36, .04, '#ffd27a!', x - .3, .5, z + .76)));
    s.add(G(B(1.2, 2.6, 1.2, '#e8d5b0'), C(0, .95, 1.8, '#5a3a5a', 0, 2.6, 0, 4).ry(PI / 4), B(.3, .5, .04, '#ffd27a!', 0, 1.7, .62)).at(-5, 0, -21));
    s.add(...[[-5.6, -7, 1.8], [-6.8, -11, 2.4], [5.2, -8, 2.2], [7, -12, 2.6], [3.6, -13, 1.7], [-3.4, -12.5, 1.6], [6, -3.5, 1.7], [-8, -4, 2.4]].map(([x, z, h], i) => PR.tree(x, z, { h, c: ['#7a8f34', '#b58a2c', '#5f7f34'][i % 3], k: i % 2 })));
    // the range: one big peak and its neighbours
    s.add(PR.mount(-6, -40, { r: 11, h: 13, c: '#6a5a80', n: 7 }), PR.mount(-18, -44, { r: 10, h: 10, c: '#7d6a8e', n: 6 }), PR.mount(15, -46, { r: 12, h: 11, c: '#7d6a8e', n: 7 }), PR.mount(24, -40, { r: 8, h: 8, c: '#8a7694', n: 6 }));
    // the new peak: a flat face to carve, snow on top, RENN in the rock
    const peak = G(
      poly([[-8, 0], [8, 0], [4.6, 8.5], [3.6, 12.6], [1.2, 15.2], [0, 17.6], [-1.5, 14.6], [-3.4, 12.8], [-4.8, 8]], 3, '#8a6e78'),
      poly([[-3.4, 12.8], [-1.5, 14.6], [0, 17.6], [1.2, 15.2], [3.6, 12.6], [2.2, 13.1], [1.1, 12.2], [0, 13.6], [-1.2, 12.3], [-2.2, 13.2]], .3, '#fff4e4', 0, 0, 1.6),
      poly([[-8, 0], [-4.8, 8], [-3.2, 3.2], [-4, 0]], .3, '#75596a', 0, 0, 1.55));
    peak.position.set(PX, 0, PZ); s.add(peak);
    const carve = texq(7.4, 2.7, (g, w, h) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${h * .92}px Anton`; g.lineJoin = 'round'; g.lineWidth = h * .09; g.strokeStyle = '#ffe2a0'; g.strokeText('RENN', w / 2 + h * .03, h * .56); g.fillStyle = '#33202e'; g.fillText('RENN', w / 2, h * .53); }, 0, 8.3, 1.62, 0, { cut: true, res: 120 }); peak.add(carve);
    const chips = N(46, i => { const m = B(.3 + r() * .5, .25 + r() * .4, .3, i % 3 ? '#8a6e78' : '#c9a0a0'); m.u = [(r() - .5) * 14, r() * 14, r() * TAU, r()]; s.add(m); return m; });
    const dust = [-6, -2, 2.5, 7].map((x, i) => { const d = PR.puff(14, 2.4, '#e8c9a0', { up: 2.2, sc: .95, sp: .5, seed: 'm' + i }); d.position.set(PX + x, .2, PZ + 2.6); s.add(d); return d; });
    // the Climb screen in the sky
    const sk = U.screen, A = {};   // times, filled below
    const lin = (t, P) => { if (t <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (t < P[i][0]) return lerp(P[i - 1][1], P[i][1], (t - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return P[P.length - 1][1]; };
    const draw = (g, w, h, t) => {
      if (t >= A.go) {   // Renn's run: every answer is already in
        if (t >= A.sx) return sk(g, w, h, 'climb', 21 + (t - A.sx), { per: 1, done: 20.5, score: 60, right: 20, rate: 1.6 });
        const x = cl((t - A.go) / (A.sx - A.go)) * 19.9, i = Math.floor(x); return sk(g, w, h, 'climb', i + .6 + .38 * (x - i), { per: 1, rate: 1.6 });
      }
      if (t >= A.c3) return sk(g, w, h, 'climb', 4.5 + (t - A.c3), { per: 1, wrong: 1, done: 4.4, score: 50, right: 18, rate: 9 });
      sk(g, w, h, 'climb', lin(t, [[A.a2, .1], [A.rr, .62], [A.rr + .9, 1.45], [A.wr, 2.62], [A.wr + .9, 3.3], [A.c3, 4.3]]), { per: 1, wrong: 1, rate: 9 });
    };
    const face = texq(SW, SH, draw, 0, SH / 2, .14, 0, { glow: 1, dyn: 1, res: 110 });
    const scr = G(R(SW + .34, SH + .34, .24, '#0e1330', 0, -.17, 0, .12), face); scr.position.set(SX, SY, SZ); s.prop('scr', scr);
    const tag = (tx, bg, c) => { const q = sign(tx, 4.6, .8, { bg, c, font: 'InterX', d: .12, res: 110, glow: 1 }, SX, SY + SH + .72, SZ); s.add(q); return q; };
    const t1 = tag('JANE STREET\'S BEST', '#141414', '#ffffff'), t2 = tag('RENN\'S RUN', '#ffd23f', '#1b1626');
    const fl = flag('JANE STREET', '#141414', 1.25, .42, 2.5).at(-2.45, 0, -1.7); s.add(fl);
    // gold dust in the light
    const motes = N(70, () => { const m = S(.02, '#ffe9a8!', 0, 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 12, y: r() * 6, z: -10 + r() * 13, p: r() * 9 }; });
    A.a2 = s.wt(2); A.rr = s.wt(2, 'right'); A.wr = s.wt(2, 'wrong'); A.c3 = s.wt(3, 'counts'); A.go = s.wt(5, 'pockets'); A.in = s.wt(5) - .07; A.sx = s.wt(7, 'Sixty');   // Renn: not there at all until his line
    for (let i = 0; i < 20; i++) s.sfx.push({ n: 'tick', t: A.go + .15 + i * (A.sx - A.go - .15) / 20, g: .7 });
    s.sfx.push({ n: 'right', t: A.rr }, { n: 'wrong', t: A.wr, g: .7 });
    const gr = s.wt(8, 'grew'), nm = s.wt(8, 'name');
    s.cams.est = { deep: 90, eye: [1.6, 3.4, 12.5], look: [-.4, 4.5, -14], fov: 46 };
    s.cams.scr = { deep: 90, eye: [0, 2.2, 10], look: [0, 5.7, -14], fov: 33 };
    s.cams.scrc = { deep: 90, eye: [1.0, 2.6, 8.4], look: [0, 6.0, -14], fov: 32 };
    // his run: the screen above, his head and shoulders along the bottom for the whole shot (no push, so he never slips out)
    s.cams.run = { deep: 90, eye: [0, 2.2, 10], look: [0, 5.7, -14], fov: 34 };
    s.cams.run2 = { deep: 90, eye: [1.1, 2.3, 9.6], look: [0, 5.9, -14], fov: 34 };
    s.cams.quant = { deep: 90, eye: [-1.95, .9, 3.3], look: [-1.42, 2.85, -2], fov: 50 };
    s.cams.lowp = (t, lt, k) => ({ eye: [lerp(.85, .5, k), .8, 4.3], look: [.75, 2.6, -10], fov: 46, deep: 90 });
    s.cams.peak = (t, lt, k) => ({ eye: [-.5, 3, 15], look: [lerp(1, 3.4, eio(k)), lerp(6, 8.6, eio(k)), PZ], fov: 42, deep: 90 });
    s.cams.peak2 = { deep: 90, eye: [2.2, 4.4, 6], look: [PX, 8.6, PZ], fov: 28 };
    s.cams.peakw = { deep: 90, eye: [-2.6, 2.4, 9.5], look: [1.6, 6.4, -30], fov: 53 };
    return (t, c) => {
      s.P.renn.root.visible = t >= A.in;
      motes.forEach(o => { o.m.position.set(o.x + .3 * sin(t * .5 + o.p), (o.y + t * .12) % 6, o.z); });
      fl.visible = !(t >= s.wt(4) - .1 && t < s.wt(4, 'Beat') - .05);
      // the screen floats; it drifts up out of the way when the mountain starts to move
      const away = eio((t - s.wt(8) + .3) / 1.0); scr.visible = away < 1; scr.position.y = SY + .06 * sin(t * 1.1) + away * 16; const hit = t >= A.sx ? 1 + .06 * Math.exp(-(t - A.sx) * 5) : 1; scr.scale.set(hit, hit, 1);
      t1.visible = t < A.go && away < 1; t2.visible = t >= A.go && away < 1;
      const q = c.cue('grow'), k = q < 0 ? 0 : eio(q / 3.2); peak.position.y = lerp(-19, 0, k); peak.position.x = PX + (q >= 0 && q < 3.2 ? .09 * sin(t * 47) : 0); carve.visible = c.on('name');
      dust.forEach(d => { d.visible = q >= 0 && q < 5; d.run(q); });
      chips.forEach(m => { const [x, y, a, v] = m.u, d = q - .4 - v * 2.2; m.visible = d > 0 && d < 1.8; if (!m.visible) return; m.position.set(PX + x + cos(a) * d * 1.5, Math.max(.2, y * k + d * 2 - 6 * d * d), PZ + 2.2 + abs(sin(a)) * d * 2); m.rotation.set(d * 5 + a, 0, d * 4); });
      const p = s.P.renn; p.straw.rotation.x = q > 0 && q < .9 ? -.12 * sin(q * 17) * (1 - q / .9) : 0;
    };
  },
  shots: `
1 cam est push long | q:hips+smug | #wind:.6
2 cam scr long | q:proud | #swoop
3 cam scrc long | - | #ding@counts ; #cash:.6@counts
4 cam quant long | q:smug+hips | #tick
.@Beat mcu q push long | q:smug+point>renn | #thud:.6
5 low renn orbit long f26 | q:sus+cross, renn:flat | #tick
.@Hands xcu renn static dutch long | renn:flat | #ding
6 cam run long | q:shock | #whoosh
7 cam run2 long | q:gasp+headhold | !win@Sixty ; #fanfare@Sixty ; #level@summit
8 cam peak long | q:shock+scared | !grow@grew ; #rumble@grew ; #boom@grew ; #crack@grew
.@Just cam peak2 long | - | !name@fit ; #gong@fit ; #ding@name
.@end+.3 cam peakw long | q:headhold+gasp2 | #wind:.6 ; #harp
.@end+2.3 cam lowp long | renn:smug | #tick
9 mcu q push long | q:shock+shrug | #tick
10 xcu renn static dutch long | renn:flat | #ding
11 cam peak2 push long | - | #gong:.6
12 low renn orbit long f24 dutch- | renn:smug | #tick
`,
};
export default D21;
