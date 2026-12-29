// RN19: a grey snowy valley, a new-analyst photo. Renn half-smiles: clouds part, the snow melts outwards, flowers fill the valley, the camera blows up.
import { PR, G, B, R, C, S, T, sign, texq, block, bake, scatter, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng } from '../../core/base2.mjs';
import { PAL } from '../../core/merch.mjs';
import { RENN } from './_renn.mjs';

const CX = 1.55, CZ = 2.5;   // where the tripod stands
const D = {};
D.RN19 = {
  mood: 'snow', apron: false, look: { key: [.80, .84, .95], sky: [.50, .53, .62], ground: [.40, .42, .48], bgt: [.42, .45, .52], bgb: [.62, .64, .70] },
  title: 'NEVER TELL RENN\nTO *SMILE*', music: 'doc*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.6, 3: 0.5, 4: 0.9, 5: 1.4, 6: 1, 7: 1.3, 8: 4, 9: 1.6, 10: 2, 11: 0.8 },
  end: { mode: 'oa', who: 'renn,ph', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { n0: 80, rate: 9 },
  cast: {
    renn: [RENN, 0, .35, 6, { arm: 'inpockets', x: 'flat' }],
    ph: ['s4 h:curly/black t:sweater/#6b3a6a l:char f:black scarf:#2b2f45/#8a8fa8', 2.35, 2.35, -135, { to: 'renn' }],
  },
  set(s) {
    const r = rng('rn19'), SNOW = '#e6edf8';
    // grass under everything, snow lying on top in small squares so it can melt from Renn outwards
    s.add(B(90, .1, 100, '#5aa845', 0, -.1, -25, { cast: false }));
    const tiles = []; const W_ = 1.5;
    for (let i = -15; i < 15; i++) for (let j = -30; j < 10; j++) { const x = (i + .5) * W_, z = (j + .5) * W_; const m = B(W_ + .01, .03, W_ + .01, (i * 7 + j * 3) % 5 ? SNOW : '#dde6f4', x, .001, z, { cast: false }); s.add(m); tiles.push({ m, d: Math.hypot(x, z - .35) + r() * .9 }); }
    const far = [[90, 30, 0, -60], [90, 14, 0, 22], [22, 60, -33.5, -15], [22, 60, 33.5, -15]].map(([w, d, x, z]) => { const m = B(w, .025, d, SNOW, x, .001, z, { cast: false }); s.add(m); return m; });
    // flowers in rings, so they can come up in a wave
    const fc = ['#ff5a7a', '#ffd23f', '#ffffff', '#b46cff', '#ff9a3c', '#ff4040', '#5fb0ff'];
    const rings = N(20, k => { const L = []; const n = 34 + k * 9; for (let i = 0; i < n; i++) { const a = r() * TAU, d = .7 + k * 1.45 + r() * 1.45, x = cos(a) * d, z = .35 + sin(a) * d; if (z > 9 || Math.abs(x) > 24) continue; const h = .11 + r() * .16, c = fc[Math.floor(r() * fc.length)], q = .11 + r() * .07; L.push([.022, h, .022, '#2f7d3e', x, 0, z], [q, .035, q, c, x, h, z, r()], [q, .035, q, c, x, h + .002, z, r() + .8], [.035, .03, .035, '#ffe060', x, h + .022, z]); } const g = bake(L, { cast: false }); s.add(g); return g; });
    // the two valley sides and the far end: rock under, snow over
    const caps = [];
    [[-16, -8, 9, 10], [17, -10, 10, 11], [-19, -28, 12, 14], [20, -30, 13, 15], [-9, -46, 13, 13], [10, -48, 14, 16], [-30, -44, 15, 16], [32, -46, 15, 15]].forEach(([x, z, rr, h], i) => { s.add(C(0, rr, h, ['#4f7a52', '#5a7f4a', '#4a6f66'][i % 3], x, 0, z, 9)); const cap = G(C(0, rr * 1.03, h * 1.03, '#eef3fc', 0, -h * 1.03, 0, 9)).at(x, h * 1.035, z); s.add(cap); caps.push(cap); });
    // pines with snow on them
    const snowy = [];
    [[-6.2, -3], [6.4, -4], [-8, -9], [8.6, -10], [-5, -13], [5.5, -15], [-10, -17], [11, -19], [-7, 1], [7.4, 0], [-3.5, -22], [4, -25], [-12, -5], [12.5, -6]].forEach(([x, z], i) => { const h = 1.8 + r() * 1.3; s.add(C(.08, .11, .4, '#5a4030', x, 0, z), ...N(3, k => C(0, h * (.27 - k * .06), h * .34, '#2f6a44', x, .3 + k * h * .2, z, 8))); for (let k = 0; k < 3; k++) { const m = C(0, h * (.17 - k * .037), h * .19, '#f4f8ff', x, .3 + k * h * .2 + h * .165, z, 8); s.add(m); snowy.push(m); } });
    // the backdrop banner the analysts stand in front of
    const [bg, fg] = PAL['GOLDMAN SACHS'];
    s.add(...[-1, 1].map(q => C(.05, .05, 2.9, '#3a3d48', q * 2.0, 0, -1.6)), G(B(4.1, .95, .06, '#f4f8ff', 0, -.475, -.02), texq(3.95, .82, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); block(g, 'GOLDMAN SACHS', w * .03, h * .05, w * .94, h * .58, { font: 'Serif', c: fg }); block(g, 'NEW ANALYSTS', w * .05, h * .66, w * .9, h * .28, { font: 'InterX', c: fg }); }, 0, 0, .03, 0, { res: 420 })).at(0, 2.5, -1.6));
    // the analysts, lined up either side of him, one row behind
    ['s2 h:side/brown t:suit/#22304a/white/#7399c6', 's6 h:bun/black t:suit/#2b2f3a/white/#b5283a', 's1 h:side/blond t:suit/#1b2a4a/white/#7399c6', 's5 h:bob/red t:suit/#33333d/white/#2f7d3e', 's3 h:curly/black t:suit/#22304a/white/#d9a92f', 's7 h:bob/brown t:suit/#2b2f3a/white/#7399c6'].forEach((sp, i) => { const x = [-1.85, -1.15, -.55, .62, 1.22, 1.9][i]; s.extra(sp, x, -.45 - (i % 2) * .22, -x * 5, { act: 'still' }); });
    // the camera on its tripod, in pieces so it can burst
    const aim = Math.atan2(-CX, .35 - CZ);
    const cam = G().at(CX, 0, CZ).ry(aim); s.add(cam);
    cam.add(...[0, 2.1, -2.1].map(a => G(C(.022, .03, 1.2, '#2a2d36', 0, 0, 0, 6)).at(sin(a) * .36, 0, cos(a) * .36).rx(-cos(a) * .3).rz(sin(a) * .3)));
    const parts = [R(.5, .34, .26, '#23252f', 0, 1.14, 0, .04), C(.13, .14, .2, '#3a3d48', 0, 0, 0, 14).rx(PI / 2).at(0, 1.31, .13), C(.095, .095, .03, '#7fc4ff', 0, 0, 0, 14).rx(PI / 2).at(0, 1.31, .33), B(.2, .12, .14, '#c9ccd4', -.08, 1.48, 0), B(.11, .07, .05, '#fff7d0!', .16, 1.49, .05), C(.035, .035, .05, '#e0383e', .2, 1.48, -.05), ...N(10, i => B(.07, .06, .07, ['#23252f', '#c9ccd4', '#3a3d48'][i % 3], (r() - .5) * .3, 1.2 + r() * .2, (r() - .5) * .15))];
    cam.add(...parts); const burst = scatter(parts, 19, .8);
    const fire = S(.42, '#ffd23f!', CX, 1.34, CZ, 1), fire2 = S(.3, '#ff7a1f!', CX, 1.34, CZ, 1); s.add(fire, fire2);
    const smoke = PR.puff(16, .55, '#3a3640', { up: 1.2, sc: .2, sp: .8, op: .6, seed: 'bang' }); smoke.position.set(CX, 1.25, CZ); s.add(smoke);
    // the grey lid of cloud, which slides off both ways, and the sun behind it
    const clouds = N(46, i => { const q = i % 2 ? 1 : -1; const g = PR.cloud(0, 0, 0, 2.4 + r() * 2.2, ['#8b90a0', '#9a9fae', '#7e8394'][i % 3]); const x = q * r() * 15, y = 6.5 + r() * 9, z = -20 - r() * 14; g.position.set(x, y, z); s.add(g); return { g, x, y, z, q }; });
    const sun = G(S(2.2, '#fff2a0!', 0, 0, 0, 2), ...N(12, i => G(B(.34, 2.0, .1, '#ffe27a!', 0, 2.8, 0)).rz(i / 12 * TAU))).at(0, 10.5, -37); s.add(sun);
    const fl = N(130, () => { const m = S(.022, '#ffffff', 0, 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 14, y: r() * 6, z: -10 + r() * 14, v: .3 + r() * .35, p: r() * 9 }; });
    s.cams.valley = { eye: [-3.0, 3.2, 10.4], look: [.6, 1.6, -2.0], fov: 46 };
    s.cams.line = (t, lt, k) => ({ eye: [lerp(-2.6, 2.0, eio(k)), 1.9, 5.2], look: [lerp(-.5, .4, eio(k)), 1.45, -1], fov: 40 });
    s.cams.grey = (t, lt, k) => ({ eye: [0, 2.6, 10], look: [0, lerp(2.0, 6.0, eio(k)), -14], fov: 52 });
    s.cams.sky = { eye: [0, 1.6, 9], look: [0, 6.6, -18], fov: 56 };
    s.cams.melt = (t, lt, k) => ({ eye: [0, lerp(8, 10.5, k), lerp(13, 15.5, k)], look: [0, 0, -5], fov: 50 });
    s.cams.bloom = (t, lt, k) => ({ eye: [lerp(-2, 2, eio(k)), lerp(3.2, 8.5, eio(k)), lerp(7, 13, eio(k))], look: [0, lerp(.6, 2.2, k), lerp(-4, -11, k)], fov: 52 });
    s.cams.boom = { eye: [-1.2, 1.75, 6.6], look: [1.55, 1.2, 1.9], fov: 40 };
    s.cams.after = { eye: [-2.6, 2.6, 9.4], look: [.3, 1.5, -2], fov: 44 };
    const smile = s.wt(5, 'smiled'), part = s.wt(6, 'clouds') - .2, melt = s.wt(6, 'snow', 1) - .2, bloom = s.wt(7, 'Flowers') - .2, bang = s.wt(8, 'exploded');
    const base = { bgt: [...s.lk.bgt], bgb: [...s.lk.bgb], key: [...s.lk.key], sky: [...s.lk.sky], ground: [...s.lk.ground] };
    const warm = { bgt: [.30, .58, .98], bgb: [.86, .95, 1], key: [1.32, 1.14, .88], sky: [.60, .70, .92], ground: [.38, .46, .28] };
    return (t, c) => {
      const open = eio((t - part) / 2.4);
      for (const k in base) s.lk[k] = base[k].map((v, i) => lerp(v, warm[k][i], open));
      clouds.forEach(o => { const q = eio((t - part - Math.abs(o.x) * .03) / 2.6); o.g.position.set(o.x + o.q * q * 38 + .3 * sin(t * .3 + o.z), o.y + q * 2, o.z); o.g.visible = q < .99; });
      sun.visible = t > part; sun.rotation.z = t * .12;
      const front = t < melt ? -1 : (t - melt) * 9;
      tiles.forEach(o => { const q = front < 0 ? 0 : cl((front - o.d) / 1.6); o.m.visible = q < .97; o.m.scale.set(1 - q * .85, 1, 1 - q * .85); });
      far.forEach(m => { m.visible = !(front > 24); });
      const m2 = eio((t - melt - .8) / 2.6);
      caps.forEach(o => o.scale.setScalar(lerp(1, .3, m2)));
      snowy.forEach((m, i) => { const q = eio((t - melt - .5 - (i % 14) * .12) / .8); m.scale.setScalar(1 - q); m.visible = q < .98; });
      const bf = t < bloom ? -1 : (t - bloom) * 7.5;
      rings.forEach((g, k) => { const q = bf < 0 ? 0 : cl((bf - k * 1.45) / 2.6); g.visible = q > .02; g.scale.y = Math.max(.02, back(q)); });
      fl.forEach(o => { const y = ((o.y - t * o.v) % 6 + 6) % 6; o.m.position.set(o.x + .2 * sin(t * .8 + o.p), y, o.z); o.m.visible = t < part + o.p * .12; });
      const d = t - bang; burst(d < 0 ? -1 : d * .9);
      fire.visible = d >= 0 && d < .3; fire2.visible = d >= .06 && d < .55; if (d >= 0) { fire.scale.setScalar(.4 + d * 4); fire2.scale.setScalar(.3 + d * 3); }
      smoke.visible = d >= .05 && d < 4; if (smoke.visible) smoke.run(d * .45, 1);
      s.P.renn.straw.rotation.x = t > smile && t < smile + .7 ? -.14 * sin((t - smile) * 9) * (1 - (t - smile) / .7) : 0;
    };
  },
  shots: `
1 cam valley static | - | #wind:.6
2 cam line long | - | #tick@photo
3 mcu ph push long | ph:happy+point | #pop@Smile
4 cam grey long | ph:sweat | #wind:.8
5 xcu renn static dutch long d1.18 | renn:smug@smiled | #ding@Little
6 cam sky long | ph:shock | #riser:.6 ; #whoosh@moved
.@snow cam melt long | crowd:renn+gasp, ph:shock+gasp2 | #harp@melted ; #rumble:.5
7 cam bloom long | crowd:jump, ph:wow | #harp@Flowers ; #ding@valley ; #harp:.7@valley
8 cam boom shake long | - | #tick ; flash:white~.25@exploded ; #boom@exploded ; #crash@exploded ; #glitch@exploded
9 mcu ph long | ph:tired+droop | #wah:.6
10 low renn orbit long f26 | renn:smug, crowd:still | #ding
11 cam after long | - | #tick
`,
};
export default D;
