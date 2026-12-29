// RN29: a campus square under a mountain. A student scores forty on Climb; Renn's questions answer themselves, sixty, and the clouds come off the mountain to watch.
import { PR, U, G, B, R, C, S, T, sign, texq, block, scrn, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, bake, poly } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const SZ = -3;   // the screen's wall of the square
const QS = [['17 × 19', ['303', '313', '323', '333'], 2], ['52 − 18', ['32', '34', '36', '44'], 1], ['? × 8 = 128', ['14', '18', '15', '16'], 3], ['20² − 18²', ['72', '76', '80', '78'], 1], ['18 × 13 + 13', ['234', '257', '237', '247'], 3], ['11 × 8 − 11', ['77', '85', '83', '75'], 0]];
const D = {};
D.RN29 = {
  mood: 'day', apron: false, word: 'CLIMB', wordfor: 'for an invite',
  title: 'ARE YOU FASTER\nTHAN *HIM*?', music: 'quirky*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: .7, 3: .8, 4: .8, 5: 1.2, 6: 1.3, 7: .9, 8: 4, 9: 1.3, 10: 1.2, 11: .8 },
  end: { mode: 'climb', who: 'renn,st', arm: ['inpockets', 'clap'], x: ['flat', 'happy'] }, stk: { climb: { done: 1.3, score: 60, right: 20, per: .3 } },
  cast: {
    renn: [RENN, 3.6, .4, -80, { arm: 'inpockets', talk: 'inpockets', x: 'flat' }],
    st: ['s3 h:pony/black t:hoodie/royal l:navy f:white lash', -1.5, -1.1, 25, { to: 'renn', arm: 'rest' }],
    q: ['s5 h:crop/brown t:sweater/char l:black f:black g lan:black/JANE_STREET firm:JANE_STREET', -2.15, .75, 35, { to: 'renn', arm: 'cross' }],
  },
  set(s) {
    s.add(PR.floor(60, 60, '#7fb65c').at(0, 0, -16), B(7, .012, 14, '#d9ccb0', 0, 0, 1), B(30, .014, 2.2, '#d9ccb0', 0, 0, -1.2));
    s.add(bake(N(180, i => [.9, .006, .66, ['#e2d6bc', '#cfc1a2', '#d9ccb0'][(i * 7) % 3], -3.2 + (i % 8) * .92, .012, -5 + Math.floor(i / 8) * .68])));
    // red-brick halls either side, white windows, stone trim
    const hall = (x, z, w, h, ry) => { const g = G(B(w, h, 2.4, '#b4573f'), B(w + .2, .24, 2.6, '#eadfc8', 0, h, 0), poly([[-w / 2, 0], [w / 2, 0], [0, 1.2]], 2.2, '#4f5a76', 0, h + .24, 0), B(w, .2, 2.46, '#eadfc8', 0, 1.7, 0), B(.7, 1.3, .06, '#5a3a24', 0, 0, 1.22)); for (let i = 0; i < 4; i++) for (const y of [.5, 2.2, 3.7]) { const wx = -w / 2 + .55 + i * (w - 1.1) / 3; if (y < 1 && abs(wx) < .8) continue; if (y + .9 > h) continue; g.add(B(.52, .9, .05, '#f4f1ec', wx, y, 1.21), B(.42, .8, .07, '#7fb6ea', wx, y + .05, 1.21), B(.04, .8, .08, '#f4f1ec', wx, y + .05, 1.21)); } return g.at(x, 0, z).ry(ry); };
    s.add(hall(-7.6, -3.5, 5, 5, .5), hall(7.6, -3.5, 5, 4.6, -.5), hall(-9, 3, 4.5, 4, 1.25), hall(9, 3, 4.5, 4, -1.25));
    // the clock tower
    s.add(G(B(1.5, 6.4, 1.5, '#b4573f'), B(1.7, .25, 1.7, '#eadfc8', 0, 6.4, 0), C(0, 1.2, 1.8, '#4f5a76', 0, 6.65, 0, 4).ry(PI / 4), C(.5, .5, .08, '#fffdf4', 0, 0, 0, 20).rx(PI / 2).at(0, 5.5, .77), B(.04, .34, .02, '#1b1626', 0, 5.5, .84), B(.26, .04, .02, '#1b1626', .11, 5.48, .84)).at(-6.0, 0, -7.5));
    // the mountain behind, big, with its summit flag
    s.add(PR.mount(.5, -30, { r: 13, h: 17, c: '#63719a', n: 9 }), PR.mount(-13, -33, { r: 9, h: 10, c: '#7582a6', n: 7 }), PR.mount(14, -34, { r: 10, h: 11, c: '#55628a', n: 7 }));
    const summit = G(C(.09, .11, 2.4, '#3a2a1c'), sign('60', 2.0, 1.1, { bg: '#ffd23f', c: '#1b1626', font: 'InterX' }, 1.06, 1.8, 0)).at(.5, 16.8, -29.6); s.add(summit);
    // cherry trees, benches, the Jane Street careers stall
    s.add(...[[-4.3, -4.4], [4.4, -4.2], [-5.2, .8], [5.3, .4], [-3.6, -8], [3.8, -9]].map(([x, z], i) => G(C(.13, .18, 1.5, '#6a4a34'), ...[[0, 1.9, 0, .7], [-.45, 1.65, .1, .48], [.48, 1.7, 0, .5], [.1, 2.35, -.1, .46]].map(p => S(p[3], ['#f4a9c4', '#f7bdd2', '#ee95b6'][i % 3], p[0], p[1], p[2], 1))).at(x, 0, z)));
    const petals = N(60, i => { const m = B(.06, .008, .045, i % 2 ? '#f7bdd2' : '#ffd9e6', 0, 0, 0, { cast: false }); s.add(m); return { m, x: ((i * 3.77) % 10) - 5, z: -6 + ((i * 2.31) % 9), y: (i * .83) % 4 }; });
    s.add(G(B(1.5, .8, .6, '#141414'), B(1.6, .05, .7, '#f4f1ec', 0, .8, 0), sign('JANE STREET', 1.4, .34, { bg: '#141414', c: '#ffffff', font: 'InterX' }, 0, .46, .32), ...[-.75, .75].map(x => C(.03, .03, 2.1, '#c9ccd4', x, 0, -.25)), sign('JANE STREET', 1.7, .42, { bg: '#ffffff', c: '#141414', font: 'InterX' }, 0, 2.2, -.25)).at(-2.35, 0, -.2).ry(.3));
    s.add(...[[-2.6, -4.6, 's2 h:curly/black t:shirt/mint l:navy'], [-1.9, -5.1, 's4 h:long/ginger t:sweater/rust l:char'], [2.3, -4.7, 's6 h:afro/black t:hoodie/yellow l:navy'], [3.1, -4.2, 's1 h:mop/sand t:shirt/sky l:tan'], [3.3, -2.2, 's7 h:bob/brown t:sweater/teal l:black']].map(([x, z, sp]) => s.extra(sp, x, z, -x * 9, { act: 'idle' })));
    // the outdoor screen on its stage
    s.add(B(3.6, .35, 1.0, '#3a3d48', 0, 0, SZ), ...[-1.55, 1.55].map(x => G(C(.07, .07, 4.6, '#c9ccd4'), S(.11, '#ffd27a!', 0, 4.66, 0, 1)).at(x, .3, SZ - .15)), B(3.24, .12, .14, '#c9ccd4', 0, 4.72, SZ - .15), sign('JANE STREET', 2.3, .4, { bg: '#141414', c: '#ffffff', font: 'InterX' }, 0, 4.74, SZ - .03));
    const a0 = s.wt(3) - .25, a1 = s.wt(4, 'forty'), b0 = s.wt(6) - .2, b1 = s.wt(7, 'sixty'), last = s.wt(11) - .1;
    const run = (g, w, h, t, t0, t1, score, right, wrong, clockRate) => { const d = t1 - t0, per = d / (wrong ? 18 : 20); U.screen(g, w, h, 'climb', Math.max(0, t - t0), { qs: QS, per, done: d, score, right, wrong, rate: clockRate }); };
    const big = scrn(s, (g, w, h, c, t) => {
      if (t < a0) return U.screen(g, w, h, 'climb', .02, { qs: QS, per: 1000 });
      if (t < b0 || t >= last) return run(g, w, h, t >= last ? a1 + 2 : t, a0, a1, 40, 14, true, 43 / (a1 - a0));
      run(g, w, h, t, b0, b1, 60, 20, false, 1);
    }, 0, .55, SZ, 0, { w: 2.7, h: 3.85, res: 300, c: '#15161d' });
    big.face.tex.key = () => Math.floor((s.now || 0) * 15);
    s.add(big);
    // the questions, frightened, running into the screen and turning into answers
    const chips = N(10, i => { const [qq, ans, ok] = QS[i % 6]; const face = done => texq(.82, .42, (g, W, H) => { g.fillStyle = done ? '#22c55e' : '#ffffff'; g.fillRect(0, 0, W, H); g.strokeStyle = '#1d33b5'; g.lineWidth = H * .09; g.strokeRect(0, 0, W, H); block(g, done ? '= ' + ans[ok] : qq, W * .05, H * .06, W * .9, H * .54, { font: 'InterX', c: done ? '#ffffff' : '#14213d' }); g.fillStyle = done ? '#ffffff' : '#14213d'; for (const x of [.38, .62]) { g.beginPath(); g.arc(W * x, H * .7, H * .065, 0, TAU); g.fill(); } g.beginPath(); g.ellipse(W * .5, H * .87, W * (done ? .09 : .045), H * (done ? .045 : .09), 0, 0, TAU); g.fill(); }, 0, 0, 0, 0, { glow: 1, res: 300 }); const q = face(false), a = face(true), m = G(q, a); s.add(m); return { m, q, a, i }; });
    // clouds sit on the mountain, then come down and take their seats, eyes on the screen
    const SEATS = [[-2.5, 5.3, -3.6], [0, 5.9, -4], [2.5, 5.3, -3.6], [-3.5, 3.7, -2.6], [3.5, 3.7, -2.6], [-1.5, 6.9, -5], [1.6, 7.0, -5], [-3.8, 6.6, -5], [3.9, 6.5, -5]];
    const clouds = SEATS.map((seat, i) => { const eyes = G(...[-1, 1].map(q => G(S(.14, '#ffffff!', q * .2, 0, 0, 2), S(.072, '#1b1626!', q * .18 - .02 * Math.sign(seat[0]), -.03, .115, 2))).concat([T(.11, .022, '#1b1626!', 0, -.25, .1, 12, undefined, PI).rz(PI)])).at(0, 0, .56); const m = G(PR.cloud(0, 0, 0, 1), eyes); s.add(m); return { m, eyes, seat, from: [-9 + (i % 5) * 4.6 + (i > 4 ? 2 : 0), 8 + (i % 3) * 2.4 + (i > 4 ? 3 : 0), -19 - (i % 2) * 2], sc: i > 6 ? 1.1 : .9 + (i % 3) * .12 }; });
    const mv = s.wt(7, 'clouds') - .1;
    s.sfx.push({ n: 'beep', t: a0, g: .8 }, ...N(5, i => ({ n: i === 3 ? 'wrong' : 'right', t: lerp(a0, a1, (i + .5) / 6), g: .5 })), { n: 'ding', t: a1, g: .8 }, { n: 'beep2', t: b0, g: .8 }, ...N(9, i => ({ n: 'tick', t: lerp(b0, b1, i / 9), g: .9 })), { n: 'gasp', t: b0 + .2, g: .7 }, { n: 'fanfare', t: b1, g: 1 }, { n: 'boom', t: b1, g: .7 }, { n: 'wind', t: mv, g: 1 }, { n: 'pop', t: mv + 1.9, g: .7 }, { n: 'cheer', t: mv + 2.4, g: .6 });
    s.cams.sq = t => ({ eye: [1.2, 2.5, lerp(11.5, 9.6, eio(t / 4))], look: [0, 3.0, -4], fov: 46 });
    s.cams.scr = { eye: [0, 1.8, 6.4], look: [0, 1.85, SZ], fov: 37 };
    s.cams.mtn = t => ({ eye: [0, 1.0, lerp(10.5, 12, eio((t - mv) / 4))], look: [0, lerp(5.6, 4.8, eio((t - mv) / 3)), -5], fov: 47 });
    // the reveal: down at his boots, in front of him, as he walks in
    s.cams.step = (t, lt, k) => ({ eye: [lerp(.1, -.2, eio(k)), .4, lerp(-1.7, -2.0, eio(k))], look: [2.75, 1.45, -.05], fov: 40 });
    s.mark('m', 2.1, -.5, -35); s.mark('by', -1.9, -.8, 40);
    // he isn't in the picture at all until "Then he stepped up"
    const show = s.wt(5) - .08;
    return (t, c) => {
      s.now = t; s.P.renn.root.visible = t >= show;
      petals.forEach((o, i) => { const y = ((o.y - t * .35) % 4 + 4) % 4; o.m.position.set(o.x + .3 * sin(t * .9 + i), y, o.z); o.m.rotation.set(t + i, i, 0); });
      summit.visible = t >= b1; summit.scale.setScalar(Math.max(.01, back((t - b1) / .4)));
      chips.forEach(o => { const t0 = b0 + .1 + o.i * (b1 - b0 - 1.2) / 10, u = (t - t0) / 1.15; o.m.visible = u > 0 && u < 1; if (!o.m.visible) return; const side = o.i % 2 ? 1 : -1, x0 = side * (2.3 + (o.i % 3) * .25), y0 = 1.2 + (o.i * 1.37) % 3, in_ = eio(cl((u - .55) / .45)); const done = u > .4; o.q.visible = !done; o.a.visible = done; o.m.position.set(lerp(x0 - side * .7 * eo(cl(u / .4)), 0, in_) + (done ? 0 : .05 * sin(t * 40 + o.i)), lerp(y0, 2.6, in_) + .12 * sin(u * 9), lerp(SZ + 1.2, SZ + .2, in_)); o.m.scale.setScalar(Math.max(.01, back(u / .18) * 1.5 * (1 - in_ * .8))); o.m.rotation.z = done ? 0 : .12 * sin(t * 26 + o.i); });
      clouds.forEach((o, i) => { const k = eio((t - mv - i * .12) / 1.7); o.m.position.set(lerp(o.from[0], o.seat[0], k), lerp(o.from[1], o.seat[1], k) + .1 * sin(t * 1.7 + i), lerp(o.from[2], o.seat[2], k)); o.m.scale.setScalar(lerp(3.2, o.sc, k)); o.eyes.visible = t > mv + i * .12; o.eyes.scale.setScalar(Math.max(.01, back((t - mv - i * .12) / .4))); });
      const p = s.P.renn; p.straw.rotation.x = t > b1 && t < b1 + .9 ? -.12 * sin((t - b1) * 18) * (1 - (t - b1) / .9) : 0;
    };
  },
  shots: `
1 cam sq long | st:hips+smug, q:cross | #wind:.3
2 mcu st push long | st:smug+hips | #tick
3 cam scr long push | st:at>by+typefast | -
4 cam scr long | - | -
.@good mcu st long | st:grin+cheer | #tick
5 cam step long | renn:walk>m~2.6, st:sus+rest | -
.@take xcu renn static dutch long | renn:flat | #ding
6 cam scr long | st:shock+headhold, q:shock+rest | -
6@themselves+.1 low renn orbit- long f28 | renn:flat | -
7 cam scr long push | - | -
.@clouds cam mtn long | st:shock+look>up, q:wow+look>up, renn:flat | -
7@watch+2 low renn orbit long f24 dutch- | renn:smug | #tick
8 mcu st long push | st:tired+droop+look>renn | #tick
9 low renn orbit- long f30 | renn:flat | -
10 xcu renn static long | renn:up | #ding
11 cam scr long push | - | #ding
`,
};
export default D;
