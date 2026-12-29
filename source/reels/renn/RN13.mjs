// RN13: an office on the sea front. The sea stands up over it, freezes solid, and Renn walks in underneath.
import { PR, G, B, R, C, S, T, sign, texq, block, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng, bake, poly, abs } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

// the wave seen from its end: [how far forward (+) or back, height]
const WAVE = [[-12.5, -.3], [-10.6, 4.5], [-8.6, 8.4], [-6, 10.4], [-2.8, 10.7], [-.2, 9.6], [1.2, 7.8], [1.3, 6.3], [.3, 7.3], [-1.6, 8.2], [-3.8, 8.0], [-5.8, 6.9], [-7.2, 5.0], [-7.8, 2.6], [-7.7, -.3]];
const NW = 15, SW = 1.5;   // slices of wave and their width
const D = {};
D.RN13 = {
  mood: 'sea', apron: false,
  title: 'NEVER TELL RENN\nTO *RUN*', music: 'funk*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.7, 3: 0.9, 4: 1.9, 5: 0.9, 6: 1, 7: 4, 8: 1.3, 9: 1.3, 10: 2, 11: 0.8 },
  end: { mode: 'puzzle', who: 'renn,a', arm: ['inpockets', 'shrug'] }, stk: { q: 'A wave is coming. What first?', a: ['Run', 'Stay calm and think', 'Shout'], ok: 1 },
  cast: { renn: [RENN, 0, 3.6, 180, { arm: 'inpockets', talk: 'inpockets', x: 'flat' }], a: ['s5 h:crop/black t:shirt/white tie:#ff8a1f l:char f:black firm:OPTIVER', 1.75, -2.6, -10, { to: 'renn', arm: 'rest' }] },
  set(s) {
    // the front: stone paving, a sea wall, railings and the water behind
    s.add(B(30, 1.4, 22, '#d8cdb4', 0, -1.4, 3.6));
    s.add(bake(N(330, i => { const c = i % 30, row = Math.floor(i / 30); return [.94, .01, .92, ['#e4dac2', '#cfc3a8', '#d8cdb4'][(c + row * 2) % 3], -14.5 + c, -.006, -6.5 + row * .98]; })));
    s.add(B(30, .5, .5, '#a99d86', 0, 0, -7.6), B(90, .2, 80, '#2a78b0', 0, -.55, -47));
    for (let x = -12; x <= 12; x += 1.1) if (abs(x) > 3.4) s.add(C(.035, .035, .9, '#f4f1ec', x, 0, -6.6, 6), B(1.1, .05, .05, '#f4f1ec', x, .88, -6.6));
    const bars = N(46, i => { const m = B(.8 + (i % 4) * .35, .03, .14, i % 3 ? '#7fc4e4' : '#e8f7ff', 0, 0, 0, { cast: false }); s.add(m); return { m, x: ((i * 7.3) % 44) - 22, z: -9 - ((i * 3.7) % 26) }; });
    // lighthouse on its rock, a boat, lamps, bollards
    s.add(G(S(2.2, '#6d6678', 0, -.6, 0, 1), C(.55, .85, 4.6, '#f4f1ec', 0, 1.0, 0, 12), ...[2.0, 3.6].map(y => C(.7 - y * .05, .72 - y * .05, .5, '#d8433c', 0, y, 0, 12)), C(.62, .62, .12, '#23252f', 0, 5.6, 0, 12), C(.4, .4, .6, '#ffe9a0!', 0, 5.72, 0, 10), C(0, .6, .55, '#d8433c', 0, 6.32, 0, 10)).at(-12.5, -.5, -20));
    s.add(G(B(2.4, .6, 1.0, '#c8322b'), B(2.5, .12, 1.1, '#f4f1ec', 0, .6, 0), C(.04, .04, 2.2, '#5a4030', 0, .7, 0, 6), poly([[0, 0], [1.1, 0], [0, 1.7]], .03, '#fff8ea', .05, 1.05, 0)).at(9.5, -.45, -13));
    s.add(...[[-4.2, -5.2], [4.2, -5.2], [-4.6, .6], [4.8, 1.2]].map(([x, z]) => PR.post(x, z, { h: 2.4 })), ...[-3.6, 3.6].flatMap(x => [2.4, 4.6, -1.8].map(z => G(C(.12, .15, .5, '#2f3550', 0, 0, 0, 10), S(.14, '#2f3550', 0, .52, 0, 1)).at(x, 0, z))));
    // the Optiver office: open glass front, a desk inside, the name over the door
    const st = '#f1e3c6', or = '#ff7a2a';
    s.add(G(B(5.4, 3.6, .2, st, 0, 0, -1.25), ...[-1, 1].map(q => B(.24, 2.5, 2.4, st, q * 2.58, 0, 0)), B(5.4, 1.9, 2.4, st, 0, 2.5, 0), B(5.7, .2, 2.7, or, 0, 4.4, 0), B(5.5, .14, 2.5, or, 0, 2.45, 0),
      ...[-2.0, -.68, .68, 2.0].map(x => B(.7, .72, .04, '#7fb6ea!', x, 2.68, 1.21)), ...[-1, 1].map(q => B(.95, 2.4, .05, '#bfe6ff@.35', q * 1.95, 0, 1.18)), ...[-1, 1].map(q => B(.08, 2.45, .1, or, q * 1.45, 0, 1.2)),
      B(5.0, .02, 2.2, '#8a6f56', 0, .004, 0), B(1.3, .07, .6, '#a5744a', -.85, .72, -.6), ...[-1, 1].map(q => B(.06, .72, .5, '#5a4030', -.85 + q * .58, 0, -.6)), B(.62, .4, .04, '#1c1e28', -.85, .88, -.72), B(.55, .33, .01, '#5fd0ff!', -.85, .915, -.695), B(.05, .1, .05, '#1c1e28', -.85, .79, -.72),
      sign('OPTIVER', 3.0, .6, { bg: '#ffffff', c: '#1b1626', font: 'InterX' }, 0, 3.95, 1.26)).at(0, 0, -4.6));
    // the wave, in slices, each with its own water and ice
    const inner = WAVE.map(([z, y]) => [z * .985 - .06, y * .97]);
    const wv = N(NW, i => { const x = (i - (NW - 1) / 2) * SW, w = SW + .02, mk = (c, c2, foam) => G(poly(WAVE, w, c).ry(-PI / 2), ...[[-7.55, 1.6, .1], [-7.35, 3.6, -.4], [-6.2, 5.9, -.75], [-4.2, 7.55, -1.1], [-2.2, 8.0, -1.45]].map(([z, y, a], k) => B(w * (.35 + ((i + k) % 3) * .16), .07, .28, c2, ((i * 5 + k * 3) % 5 - 2) * .14, y, z + .06).rx(a)), ...N(9, k => { const P = [[-2.8, 10.75], [-1.5, 10.2], [-.2, 9.65], [.6, 8.7], [1.25, 7.7], [1.35, 6.8], [1.3, 6.3], [.8, 6.6], [-4.4, 10.65]][k]; return S(.16 + ((i + k) % 3) * .08, foam, ((k * 5 + i) % 5 - 2) * .25, P[1], P[0], 1); }));
      const water = mk('#1f86b8', '#8fdcee', '#f4fdff'), ice = mk('#a9dcf2', '#f4fdff', '#cdeefa'); ice.add(...N(6, k => { const h = .35 + ((i * 7 + k * 11) % 9) * .09; return C(0, .09 + (k % 3) * .02, h, '#e4f7ff', -.65 + k * .26, 6.4 - h + (k % 2) * .2, 1.15 - (k % 3) * .3, 5).rx(PI).at(-.65 + k * .26, 6.45 + (k % 2) * .2, 1.15 - (k % 3) * .3); }));
      const g = G(water, ice); g.position.x = x; s.add(g); return { g, water, ice, i, x }; });
    const spray = N(8, i => { const p = PR.puff(12, .9, '#e8f7ff', { up: 1.6, sc: .2, sp: .5, op: .55, seed: 's' + i }); p.position.set(-9 + i * 2.6, .1, -7.6); s.add(p); return p; });
    const r = rng('rn13'); const flakes = N(90, () => { const m = S(.03 + r() * .03, '#ffffff!', 0, 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 11, y: r() * 8, z: -6 + r() * 9, p: r() * 9 }; });
    const gulls = N(5, i => { const g = G(...[-1, 1].map(q => B(.34, .03, .1, '#ffffff', q * .16, 0, 0).rz(q * .3))); s.add(g); return g; });
    s.cams.front = { eye: [2.4, 2.2, 11], look: [0, 2.3, -5], fov: 44 };
    s.cams.surge = t => ({ eye: [3.6, 1.1, 12.5], look: [-.2, lerp(3.2, 5.2, eio((t - tr) / 2.4)), -6], fov: 52 });
    s.cams.scared = { eye: [1.3, .7, .5], look: [1.7, 2.5, -3], fov: 50 };
    s.cams.froze = { eye: [-6.5, 1.0, 7.5], look: [.3, 4.6, -5], fov: 54 };
    s.cams.under = { eye: [4.6, 1.2, 3.6], look: [-1.4, 4.2, -4], fov: 60 };
    s.cams.walk = { eye: [1.0, .45, 6.6], look: [-.1, 4.1, -4.5], fov: 58 };
    s.cams.end = { eye: [25, 4.5, 4], look: [0, 4.7, -3.6], fov: 44 };
    s.cams.early = t => ({ eye: [.8, .4, 2.6], look: [.1, 2.55, -2.9], fov: 56 });
    s.mark('m', 0, .9, 180); s.mark('door', .2, -3.2, 180); s.mark('out', .2, -.9, 0);
    const tr = s.wt(3) - .1, fz = s.wt(6, 'froze');
    s.sfx.push({ n: 'gull', t: .4, g: 1 }, { n: 'rumble', t: tr, g: 1 }, { n: 'riser', t: tr + .2, g: .8 }, { n: 'splash', t: tr + .6, g: .9 }, { n: 'splash', t: tr + 1.9, g: 1 }, { n: 'boom', t: tr + 2.3, g: .7 }, { n: 'crack', t: fz, g: 1 }, { n: 'crack', t: fz + .35, g: 1 }, { n: 'spark', t: fz + .6, g: 1 }, { n: 'gong', t: fz + .9, g: .4 }, { n: 'wind', t: fz + 1.6, g: .7 });
    return (t, c) => {
      const q = t - fz; const wt = Math.min(t, fz);   // the water's own clock stops when it freezes
      wv.forEach(o => { const k = eio((t - tr - abs(o.i - 7) * .06) / 2.5); o.g.visible = k > .01; const wob = 1 + .045 * sin(wt * 4.2 + o.i * .9) * k; o.g.scale.set(1, Math.max(.01, k * wob), .25 + .75 * k); o.g.position.z = -7 * (1 - k) - 7.7 * .75 * (1 - k) + .22 * sin(wt * 3 + o.i * 1.4) * k; const frozen = q > abs(o.i - 7) * .11; o.water.visible = !frozen; o.ice.visible = frozen; });
      bars.forEach((o, i) => { o.m.position.set(o.x + .5 * sin(wt * .9 + i), -.34 + .05 * sin(wt * 2 + i * 1.7), o.z); });
      spray.forEach((p, i) => { p.visible = t > tr && q < .1; p.run(t - tr, 0); });
      flakes.forEach(o => { o.m.visible = q > .4; const y = ((o.y - t * .5) % 8 + 8) % 8; o.m.position.set(o.x + .2 * sin(t + o.p), y, o.z); });
      gulls.forEach((g, i) => { const u = t + i * 1.7; g.visible = t < tr + 1; g.position.set(sin(u * .5 + i) * 4 + (t > tr - .3 ? (t - tr + .3) * 9 : 0), 5.4 + i * .3 + .2 * sin(u * 3), -8 - i); g.children.forEach((w, k) => { w.rotation.z = (k ? 1 : -1) * (.25 + .35 * sin(u * 9)); }); });
      s.lk.key = q > 0 ? [1.1, 1.22, 1.3] : t > tr + 1 ? [.95, 1.0, 1.12] : [1.35, 1.22, 1.0];
      const p = s.P.renn; p.straw.rotation.x = q > 0 && q < .9 ? -.1 * sin(q * 18) * (1 - q / .9) : 0;
    };
  },
  shots: `
1 cam front long push | renn:walk>m~4.2 | #wind:.5
2 ms a push long | a:smile | #tick
3 cam surge shake long | a:shock+headhold+look>up | -
4 cam scared shake long | a:scared+cheer+look>renn | #gasp
5 low renn orbit long f26 | renn:flat, a:scared+headhold | #tick
6 xcu renn static dutch long | renn:up | -
.@froze cam froze long | a:shock+look>up, renn:level+flat | -
6+4.4 cam under long | - | -
7 cam walk long | renn:walk>door~3.6, a:at>2.2/-2.9+turn>0+shock | #tick
8 mcu a long | renn:at>out, a:at>1.6/-2.6+angry+shrug+look>renn | #tick
9 cam early long orbit- | renn:smug | #ding
10 cam end long pull | a:sad+droop | #tick
11 cam early long orbit | renn:flat | #tick
`,
};
export default D;
