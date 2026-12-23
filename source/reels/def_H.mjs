import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const { STK, card, txt } = U;
const pigeon = (c = '#8a93a3') => { const g = G(S(.1, c, 0, .13, 0, 1).sc(.8, .8, 1.25), S(.055, shade(c, .7), 0, .24, .1, 1), S(.05, '#3f8a7a', 0, .19, .08, 0), C(0, .016, .05, '#ffb03a', 0, 0, 0, 4).rx(PI / 2).at(0, .24, .15), B(.09, .015, .12, shade(c, .8), 0, .12, -.17), ...[-1, 1].map(q => C(.007, .007, .07, '#e2702d', q * .03, 0, 0, 3)), ...[-1, 1].map(q => S(.012, '#1b1626', q * .045, .255, .12, 0)), ...[-1, 1].map(q => R(.02, .1, .18, shade(c, .85), q * .08, .08, -.02, .008))); return g; };
const arcWall = (R_, h, c, x, y, z, n = 15, a0 = -.12, a1 = 1.12) => bake(N(n, i => { const a = PI * lerp(a0, a1, (i + .5) / n); return [PI * R_ * (a1 - a0) / n + .06, h, .14, c, x - cos(a) * R_, y, z - sin(a) * R_, a - PI / 2]; }), { cast: false });
D2.H01 = {
  mood: 'day', title: 'MAKE ME A MARKET:\n*PIGEONS*', end: { mode: 'market', who: 'c,int', arm: ['cross', 'thumbs'] }, stk: { q: 'Pigeons in Trafalgar Square', b: 200, k: 300 }, music: 'march', look: { exp: 1.02 },
  cast: { int: ['s1 h:slick/grey t:suit/char/white/red l:char hat:bowler/black mo:grey', -1.0, .65, 45, { to: 'c' }], a: ['s2 h:curly/sand t:suit/sky/white/navy l:sky', .15, .25, -25, { to: 'int' }], b: ['s5 h:quiff/black t:suit/wine/white/yellow l:wine', .85, .1, -30, { to: 'int' }], c: ['s4 h:bob/black t:suit/forest/white l:forest lash', 1.5, .35, -40, { to: 'int' }], man: ['s1 h:ring/white t:puffer/olive l:brown bigbeard:white hat:flat/brown', -7, 0, 15, { to: 'cam', arm: 'hold' }] },
  set(s) {
    s.add(PR.floor(44, 26, '#c9c3b4'), B(14, 1.6, 1.4, '#d8d0bc', 0, 0, -7.6), ...N(4, i => B(13 - i * .3, .28 * (4 - i), .5, '#e0d9c8', 0, 0, -6.6 + i * .45 - 1.2)), B(13, 3.6, 1.4, '#e6dfcd', 0, 1.6, -8.4), ...N(9, i => C(.2, .23, 3.0, '#f1ebdc', -4.8 + i * 1.2, 1.6, -7.4, 10)), poly([[-3.4, 0], [3.4, 0], [0, 1.2]], .5, '#e6dfcd', 0, 5.0, -7.9), B(13.4, .3, 1.8, '#f1ebdc', 0, 4.75, -7.9), S(.9, '#9fb8b0', 0, 6.3, -9, 2)); PR.tilesOn(s.scene, 30, 20, { s: 1.4, c: '#bdb6a5' }); s.add(G(C(.55, .7, .5, '#a9a294', 0, 0, 0, 8), C(.24, .28, 6.5, '#b8b1a0', 0, .5, 0, 10), C(.4, .25, .35, '#c9c3b4', 0, 7, 0, 10)).at(-3.6, 0, -3.8), G(C(1.5, 1.6, .35, '#a9b4bd', 0, 0, 0, 18), C(1.38, 1.38, .04, '#6fc0e0', 0, .33, 0, 18), C(.14, .2, .9, '#a9b4bd', 0, .3, 0, 10), C(.55, .2, .16, '#a9b4bd', 0, 1.1, 0, 12)).at(3.0, 0, -3.2)); const jet = PR.puff(14, .2, '#dff4ff', { sc: .06, up: 1.1, op: .8 }).at(3.0, 1.2, -3.2); s.add(jet); const r = rng(5); const pg = N(46, i => { const m = fuse(pigeon(['#8a93a3', '#a3a9b5', '#737c8c', '#b5aea3'][i % 4])); m.b = i < 26 ? [-3.2 + r() * 6.4, -1.9 + r() * 1.7] : [-8.2 + r() * 2.6, .2 + r() * 1.4]; if (i < 26 && abs(m.b[1] - .3) < .3) m.b[1] = 1.2 + r() * .4; m.ph = r() * 6; m.w = i; s.add(m); return m; }); const br = s.prop('bread', G(R(.34, .16, .15, '#d9a04a', 0, 0, 0, .06), ...N(3, i => B(.02, .02, .13, '#f1cf8a', -.09 + i * .09, .15, 0).ry(.4))), [0, .02, .05, 0, 0, 0, 1]); br.at(0, -6, 0); s.add(PR.bench(-7.1, -.6, { w: 1.5 }), PR.tree(-9, -3, { h: 3.4 }), PR.post(-5.6, -1.8, { on: 0 })); s.prop('steps', G(B(4, 2, .02, '#ffffff@.01', 0, 1, -5.5))); const groups = N(5, i => { const m = sign('50', .7, .5, { bg: '#ffd23f' }); s.add(m); return m; }); s.cams.wide = { eye: [.2, 1.8, 6.6], look: [.2, 1.55, -.3], fov: 42 }; s.cam('man', [-6.7, 1.5, 4.8], [-7, 1.25, 0], 40); s.cam('sq', [0, 3.3, 8.6], [0, 1.7, -3], 44);
    return (t, c) => { jet.run(t); pg.forEach((m, i) => { const q = t * .4 + m.ph; const a = noise(q, i) * 2.4; m.position.set(m.b[0] + .35 * sin(q), .0, m.b[1] + .25 * cos(q * 1.3)); m.rotation.y = a; m.position.y = abs(sin(t * 7 + m.ph)) * .015; const f = c.cue('fly'); if (f >= 0 && i < 26) { const k = Math.max(0, f - (i % 7) * .05); m.position.x -= k * 6; m.position.y += Math.sin(Math.min(1, k * 1.2) * PI * .5) * 1.5; m.rotation.y = -PI / 2; } if (i >= 26) { const g = c.cue('eat'); if (g >= 0) { m.position.y += .25 * abs(sin(t * 9 + i)); } } }); groups.forEach((m, i) => { const q = c.cue('five') - i * .16; m.visible = c.on('five') && q > 0 && !c.on('nofive'); m.position.set(-2.4 + i * 1.2, 1.3 + (i % 2) * .75, -3.0 + (i % 2) * .5); m.scale.setScalar(Math.max(.01, back(q / .22))); }); };
  },
  shots: `
1 cam sq push | - | #plane:.2
.@market cu int crash | int:sus+cross | #sting
.@pigeons wide | int:smug+present, a:sus, b:nerv, c:chin+think | pop:PIGEONS~yellow~380~180 ; #tick
2 cu a | a:sweat+shrug | pop:400?~white~380~230 ; #squeak
3 cu int | int:flat+pointcam | pop:GUESS~red~380~200 ; #wrong
4 cu b crash | b:nerv+present | pop:1 / 1,000,000~white~380~140 ; #slideup
5 xcu int | int:rage | pop:POSTCODE~red~380~160 ; #thud
6 cu c push | c:smug+cross | pop:200 / 300~green~380~200 ; #ding
7 cu int | int:sus+chin | #heart
8 cam sq d.95 | c:smile+point>steps | pop:50~yellow~380~260 ; #pop
.@Five cam sq d1.0 y5 | - | !five ; #tick ; #tick@+.16 ; #tick@+.32 ; #tick@+.48 ; #tick@+.64
.@Two#1 mcu c | c:grin+present | !nofive ; pop:≈ 250~green~380~230 ; #ding
9 cu int push | int:evil+rub | pop:BUYS AT 300~red~380~130 ; #boom
10 cu c crash | c:shock+rest | #scratch
.@know xcu c | c:sus+look>int | #heart
11 cu c | c:smug+count | list:1. Buy price~2. Sell price~3. A reason ; #tick ; #tick@+.28 ; #tick@+.56
.@never cam man crash | man:evil+hold=bread+offer | !fly ; !eat ; #coin ; #whoosh
.@bread cu man push | man:laugh+hold=bread+show | #laugh ; pop:£££~yellow~380~200
`,
};
D2.H02 = {
  mood: 'dusk', title: 'TOO WIDE OR\n*TOO TIGHT?*', end: { mode: 'market', who: 'a,int', arm: ['headhold', 'cross'] }, stk: { q: 'Steps in this tower', b: 270, k: 330 }, music: 'western', look: { key: [1.3, 1.0, .82] },
  cast: { int: ['s1 h:bun/ginger t:suit/purple/white l:purple lash g', .72, .2, -35, { to: 'a' }], a: ['s2 h:mop/black t:shirt/mint tie:navy l:navy', -.68, .3, 35, { to: 'int' }] },
  set(s) {
    const stone = (R_, h, x, y, n = 16) => { const L = []; const r = rng(x + 3); for (let j = 0; j < h / .5; j++) for (let i = 0; i < n; i++) { const a = PI * (.08 + .84 * (i + (j % 2) * .5) / n); if (r() < .75) L.push([R_ * 2.6 / n, .46, .12, shade('#a99b86', .82 + r() * .3), x - cos(a) * R_, y + j * .5 + .02, -sin(a) * R_ + .5, a - PI / 2]); } return bake(L, { cast: false }); };
    s.add(PR.floor(14, 12, '#7d705f'), arcWall(3.35, 9, '#8f8270', 0, 0, .5), stone(3.2, 9, 0, 0)); const st = N(26, i => { const a = -.6 + i * .21; return O_(i, a); }); function O_(i, a) { const m = G(wedge ? R(1.25, .16, .52, i % 2 ? '#c9b99e' : '#bba98c', 0, 0, 0, .02) : null); m.at(cos(a) * -2.45, .2 + i * .24, -sin(a) * 2.45 + .4).ry(a); return m; } s.add(st, C(.35, .35, 9, '#9a8b76', 0, 0, -1.4, 12)); const sg = s.prop('sg', sign('TOWER\nPLEASE CLIMB', 1.0, .5, { bg: '#1f3f5a', c: '#fff', font: 'Serif' }, 1.8, 1.5, -.9, -.3)); s.add(sg, PR.lampD ? G(C(.05, .05, .3, '#3a3d48'), PR.flame(.26).at(0, .3, 0)).at(-1.6, 2.2, -1.5) : null, G(C(.05, .05, .3, '#3a3d48'), PR.flame(.26).at(0, .3, 0)).at(1.4, 2.9, -1.7));
    /* the climb */ s.add(B(6, .1, 6, '#6d6152', 12, -4, 0)); const cs = N(16, i => { const m = R(2.4, .2, .5, i % 2 ? '#c9b99e' : '#bba98c', 0, 0, 0, .02); s.add(m); return m; }); s.add(arcWall(3.2, 12, '#8f8270', 12, -4, 0), stone(3.05, 12, 12, -4)); const wn = N(5, i => { const m = G(R(.7, 1.1, .1, '#c9b99e', 0, 0, 0, .04), Q(.5, .9, '#ffcf8a!', 0, .55, .06)); s.add(m); return m; });
    /* the top */ s.add(C(2.4, 2.4, .2, '#b3a48c', 24, 0, 0, 20), ...N(16, i => { const a = i / 16 * TAU; return cos(a) * 0 + sin(a) > .72 ? null : B(.55, .7, .25, '#a99b86', 24 + cos(a) * 2.25, .2, sin(a) * 2.25).ry(PI / 2 - a); }), ...N(4, i => PR.cloud(20 + i * 2.8, 1.2 + (i % 2) * 1.6, -9, 1.1, '#ffe0c8')), PR.mount(20, -14, { r: 6, h: 5, c: '#7a6a9a', snow: null, y: -3 }), PR.mount(28, -15, { r: 7, h: 6, c: '#8a78a8', snow: null, y: -3 })); const lift = s.prop('lift', G(R(1.5, 2.5, .3, '#c9ccd4', 0, 0, -.2, .04), Q(1.1, 2.1, '#fff3c4!', 0, 1.1, -.03), sign('LIFT', .5, .2, { bg: '#ffd23f', font: 'InterX', d: .02 }, 0, 2.72, 0))).at(24.9, .2, -1.0).ry(-.35); const ld = [-1, 1].map(q => { const m = B(.56, 2.1, .05, '#9aa3b2', 0, 0, 0); lift.add(m); m.q = q; return m; }); s.mark('top', 23.45, .7, 30, .2); s.mark('inl', 24.75, -.35, -20, .2); s.mark('cl', 12.0, .15, 90, 0); s.cams.wide = { eye: [0, 1.75, 6.2], look: [0, 1.6, -.4], fov: 42 }; s.cam('climb', [12.1, 1.4, 5.6], [12, .75, 0], 42); s.cam('top', [24.05, 1.9, 5.6], [24.05, 1.45, 0], 40); s.cam('up', [.2, .7, 4.4], [0, 4.2, -.6], 50);
    return (t, c) => { const v = c.cue('climb'); const k = v >= 0 ? v : 0; cs.forEach((m, i) => { const q = ((i * .5 - k * 1.5) % 8 + 8) % 8 - 4; m.position.set(12 + q, q * .8 - .2, .1); }); wn.forEach((m, i) => { const q = ((i * 2.4 - k * 1.0) % 12 + 12) % 12 - 4; m.position.set(12 + (i % 2 ? 1.2 : -1.1), q, -2.55); }); const o = c.cue('lift'); ld.forEach(m => m.position.set(m.q * lerp(.28, .82, eo(o / .3)), .05, .02)); if (o >= 0) { } };
  },
  shots: `
1 cam up rise | - | #bell
.@steps wide | int:smug+pointup, a:nerv+look>up | pop:STEPS~yellow~380~220 ; #tick
2 cu a crash | a:nerv+present | pop:10 / 10,000~white~380~160 ; #slideup
3 cu int push | int:flat+cross | #thud
.@shrug cu a | a:cringe+shrug | pop:SHRUG~red~380~200 ; #wrong
4 cu a crash | a:smug+pinch | pop:300 / 301~white~380~190 ; #zap
5 xcu int push | int:sus+pinch | pop:LYING~red~380~200 ; #scratch
6 two a,int | a:sad+droop, int:grin+hips | box:Too wide: useless~white~330 ; #tick
.@Too#2 two a,int crash y10 | a:scared+gasp2, int:evil+rub | box:Too tight: lunch~yellow~330 ; #chew
7 cu a push | a:focus+chin+look>up | #tick
.@Twelve cam up rise | - | list:12 floors~× 25 steps~= 300^2.6 ; #tick ; #tick@+.28 ; #ding@+.56
.@Twenty mcu a y-14 | a:focus+count | #tick
.@Three cu int | int:sus+chin | #ding
.@Then cu a | a:think+chin | pop:± 30~yellow~380~250 ; #pop
8 cu a push | a:smile+present | pop:270 / 330~green~380~200 ; #ding
9 cu int | int:grin+nod+pointup | #right
.@check cam climb | a:at>cl+run+focus, int:at>9/9 | !climb ; #tiptoe ; cnt:0~300~steps~.9 ; #count
10 cam top push | a:at>top+plank+tired, int:at>9/9 | #heart ; #wind
.@Twelve cu a crash | a:cry+cheer | pop:312~green~380~260 ; #fanfare
11 cam top crash | int:at>inl+smug+hips, a:shock | !lift ; #lift
.@way cu int | int:smug+thumbs | #badum
`.replace('#tiptoe', '#oar').replace('a:at>cl+run+focus', 'a:at>cl+run+focus+run'),
};
const elephant = () => { const c = '#8d97a8', c2 = '#a9b2c0'; const h = G(R(.7, .75, .6, c, 0, -.3, .1, .16), ...[-1, 1].map(q => R(.62, .72, .06, c2, 0, -.34, 0, .06).at(q * .56, .05, 0).ry(q * .5)), tube([[0, .1, .35], [0, -.25, .62], [0, -.65, .66], [0, -.95, .56], [0, -1.02, .8]], .1, c, {}, 7), ...[-1, 1].map(q => C(.02, .055, .42, '#fff6e0', 0, 0, 0, 6).rx(PI * .62).at(q * .2, -.24, .36)), ...[-1, 1].map(q => S(.045, '#1b1626', q * .22, .14, .4, 1)), ...[-1, 1].map(q => B(.16, .04, .03, '#5a6372', q * .22, .25, .41).rz(q * -.2))); h.at(0, 1.75, .95); const g = G(R(1.3, 1.25, 1.9, c, 0, .7, -.1, .35), h, ...[[-.42, .55], [.42, .55], [-.42, -.72], [.42, -.72]].map(([x, z]) => G(C(.2, .22, .85, c, x, 0, z, 9), ...[-1, 0, 1].map(k => S(.05, '#e8e2d2', x + k * .1, .05, z + .2, 0)))), tube([[0, 1.5, -1.05], [.05, 1.2, -1.25], [0, .9, -1.2]], .025, c)); g.head = h; return g; };
D2.H03 = {
  mood: 'cool', title: 'HOW HEAVY\n*IS THIS BUS?*', end: { mode: 'market', who: 'mia,int', arm: ['present', 'thumbs2'] }, stk: { q: 'Weight of this bus (tonnes)', b: 15.5, k: 18.5 }, music: 'bossa', look: { key: [1.2, 1.12, 1.0] },
  cast: { int: ['s1 h:flat/blond t:suit/slate/white/sky l:slate g:square', -1.15, 1.0, 35, { to: 'mia' }], mia: ['s6 h:afro/black t:sweater/yellow l:navy lash ear:gold', 1.15, .95, -35, { to: 'int' }], drv: ['s2 h:crop/grey t:shirt/navy l:navy hat:cap/navy mo:grey', 8.05, .35, 10, { base: 'sit', seat: .5, y: .55, to: 'cam', arm: 'steer' }] },
  set(s) {
    s.add(PR.floor(40, 20, '#9aa3b0').at(0, 0, 0), B(40, .02, 3.6, '#5a6070', 0, 0, -1.6), ...N(12, i => B(1.0, .02, .1, '#fff', -9 + i * 1.8, .012, -3.0)), ...N(6, i => PR.tower(-8 + i * 3.2, -8, { h: 4 + (i * 7 % 4), w: 2, c: ['#a9b8cc', '#b8a9b0', '#9fb0a8'][i % 3], seed: i })), PR.post(-3.2, .1, { on: 0 }), G(C(.05, .05, 2.4, '#c9ccd4'), T(.24, .06, '#e0383e', 0, 2.5, 0, 16), sign('BUS STOP', .56, .14, { bg: '#2448c8', c: '#fff', font: 'InterX' }, 0, 2.5, .05)).at(3.0, 0, .1)); const bus = s.prop('bus', PR.bus(0, 0, { c: '#2f8f5a', num: '42', dest: 'MARKET ST' })); bus.at(0, 0, -1.7).ry(PI / 2); const el = s.prop('el', fuse(elephant())); el.at(-.1, 0, -.35).ry(.42); const pan = G(C(.12, .16, 3.2, '#d9a92f', 0, 0, 0, 10), S(.18, '#d9a92f', 0, 3.3, 0, 1)); const beam = G(R(2.7, .14, .14, '#d9a92f', 0, -.07, 0, .04), ...[-1, 1].map(q => G(...[-1, 1].map(k => rod([q * 1.28, 0, 0], [q * 1.28 + k * .75, -1.3, 0], .015, '#8a7a4a')), C(.95, .8, .08, '#e8c25a', q * 1.28, -1.38, 0, 16)))); const sc = s.prop('sc', G(pan, beam)); beam.position.y = 3.3; sc.at(16, 0, 0); const b2 = PR.bus(0, 0, { c: '#2f8f5a', num: '42', dest: 'MARKET ST' }).sc(.34); const e2 = N(2, i => fuse(elephant()).sc(.42)); beam.add(b2, ...e2); b2.at(1.28, -1.32, 0).ry(.9); e2[0].at(-1.62, -1.32, 0).ry(.5); e2[1].at(-.98, -1.32, .1).ry(-.1); s.add(PR.wall(12, 7, '#3f6f8f', 16, -2.4), PR.floor(12, 7, '#e2d6bf').at(16, .004, 0)); const q = N(16, i => s.extra(randSpec(rng(700 + i * 31)), 0, 0, -90, {})); q.forEach((e, i) => { e.i = i; }); s.add(R(1.9, 2.1, .1, '#2f8f5a', 8, 0, -.9, .1), Q(1.5, .9, '#bfe0ea!', 8, 1.75, -.84), R(1.9, .75, .3, '#2f8f5a', 8, 0, .95, .06), T(.2, .025, '#23252f', 8.05, 1.35, .82, 14).rx(-1.0), R(1.9, .2, .3, '#2f8f5a', 8, 2.35, .6, .06), ...[-1, 1].map(k => B(.1, 1.7, .12, '#24704a', 8 + k * .92, .7, .8)), PR.floor(6, 6, '#7a8290').at(8, .003, 0), PR.tower(6.2, -4, { h: 5, c: '#b8a9b0' }), PR.tower(9.6, -4.4, { h: 6, c: '#a9b8cc' })); s.cams.wide = { eye: [0, 1.9, 7.4], look: [0, 1.7, -.6], fov: 42 }; s.cam('sc', [16.3, 2.5, 9.4], [16, 2.15, 0], 42); s.cam('drv', [7.6, 1.95, 4.0], [8, 1.75, .3], 36);
    return (t, c) => { el.visible = c.on('el') && !c.on('noel'); const k = c.cue('el'); el.scale.setScalar(Math.max(.01, el.visible ? back(k / .35) : .01)); el.position.y = 0; bus.position.x = c.on('gone') ? 0 : 0; bus.position.y = c.on('load') ? -.05 * cl(c.cue('load') / 1.2) + .01 * sin(t * 30) : .004 * sin(t * 28); q.forEach((e, i) => { const u = c.cue('load') - i * .1; e.visible = c.on('load') && u > 0 && u < 1.3; e.position.set(lerp(2.7, .15, cl(u / 1.1)), 0, lerp(.1, -.55, cl(u / 1.1))); e.rotation.y = -1.8; e.b.position.y += .05 * abs(sin(t * 14 + i)); }); const tl = c.on('sc') ? .14 * sin(t * 2) * Math.exp(-c.cue('sc') * .8) + .1 : .1; beam.rotation.z = -tl; b2.rotation.z = tl; e2.forEach(m => m.rotation.z = tl); };
  },
  shots: `
1 ins bus p6 d.62 push | - | #horn ; #engine:.4
.@market cu int crash | int:smug+cross | #sting
.@bus wide | int:present, mia:wow+look>bus | #tick
2 cu mia push | mia:think+present | pop:8 / 14~white~380~260 ; #tick
3 cu int | int:sus+stretch | pop:WIDE~red~380~260 ; #slideup
4 cu mia | mia:nerv+pray | #squeak
5 wide crash | int:grin+present, mia:shock+look>el | !el ; #boom ; pop:6 TONNES~yellow~380~150
.@six cam sc | - | !sc ; #creak ; #ding
6 cu mia push | mia:smug+pinch | !noel ; pop:10 / 13~green~380~260 ; #ding
7 wide y12 | int:evil+pointL, mia:sus | !load ; cnt:0~80~people~.9 ; #count ; #tick
8 cu mia crash | mia:focus+count | pop:+ 5.5 t~yellow~380~230 ; #pop
.@Fifteen cu mia push | mia:proud+present | pop:15.5 / 18.5~green~380~200 ; #right
9 two int,mia | mia:smug+shrug, int:clap+happy | #tick
.@information cu mia | mia:grin+think | #spark
10 cu mia crash | mia:proud+cross | list:New fact~New price ; #tick ; #ding@price
11 cam drv crash | drv:rage+steer | #horn ; #horn@+.45
.@what cam drv push | drv:rage+shrug | #horn
`.replace('#creak', '#squeak'),
};
D2.H04 = {
  mood: 'warm', title: 'LOOK OUT OF\n*THE WINDOW*', end: { mode: 'market', who: 'ben,lan', arm: ['facepalm', 'cross'] }, stk: { q: 'Pies sold tonight', b: 400, k: 500 }, music: 'folk', look: { key: [1.3, 1.12, .9], bgt: [.42, .62, .86], bgb: [.8, .88, .95] },
  cast: { lan: ['s2 h:bun/chest t:apron/wine/cream l:navy lash ear:gold w:1.15', -.75, -.55, 30, { to: 'ben' }], ben: ['s2 h:side/blond t:shirt/white tie:orange l:char', .62, .75, 200, { to: 'lan', arm: 'rest' }] },
  set(s) {
    s.add(PR.floor(9, 8, '#8a5f3f'), PR.wall(2.3, 5, '#2f5a4a', -2.9, -2.8), PR.wall(9, 1.0, '#2f5a4a', 0, -2.8), B(9, 1.4, .12, '#2f5a4a', 0, 3.4, -2.8), PR.wall(1.4, 5, '#2f5a4a', 3.6, -2.8), ...[-1.75, .55, 2.9].map(x => B(.1, 2.5, .16, '#f1ebdc', x, .95, -2.8)), B(4.8, .1, .3, '#f1ebdc', .55, .95, -2.75), B(4.8, .06, .14, '#f1ebdc', .55, 2.2, -2.8), B(3.6, 1.12, .55, '#6b3f2a', -.4, 0, .1), B(3.8, .07, .75, '#a9713a', -.4, 1.12, .1), ...N(3, i => G(C(.025, .035, .34, '#d9a92f'), R(.05, .2, .06, ['#c8202f', '#2f5bff', '#2f9d55'][i], 0, .3, 0, .02)).at(-1.6 + i * .2, 1.19, .1)), PR.floor(60, 20, '#8fbf7a').at(0, -.03, -13), B(40, .02, 4, '#6a7080', 0, 0, -6.2)); const pb = s.prop('pb', PR.board((g, w, h) => { block(g, 'PIES', w * .1, h * .06, w * .8, h * .34, { font: 'Marker', c: '#ffd23f' }); block(g, 'steak · cheese · sad', w * .08, h * .5, w * .84, h * .2, { font: 'Hand', c: '#fff' }); }, 1.2, .85, -2.75, 2.1, -2.65, 0, { bg: '#1b2a24' })); s.add(pb); const pies = N(24, i => { const m = G(C(.15, .115, .09, '#d99a4a', 0, 0, 0, 12), C(.155, .155, .02, '#e8b060', 0, .09, 0, 12), S(.02, '#8a5a2a', 0, .12, 0, 0)); s.add(m); return m; }); s.prop('piep', G(B(.9, .4, .02, '#ffffff@.01', .55, 1.35, .15))); const co = N(4, i => { const c = ['#2f5bff', '#f1f4f8', '#c8202f', '#ffd23f'][i]; const m = G(R(4.4, 1.7, 1.3, c, 0, .35, 0, .12), B(4.1, .6, 1.33, '#22304a', 0, 1.2, 0), B(4.42, .1, 1.33, '#ffffff', 0, .75, 0), ...[-1.4, 1.4].map(x => C(.3, .3, 1.36, '#1a1b22', 0, 0, 0, 12).rx(PI / 2).at(x, .3, -.68)), sign('RUGBY TOURS', 1.8, .26, { d: 0, bg: c, c: i % 2 ? '#1b1626' : '#fff', font: 'InterX' }, 0, 1.02, .672)); s.add(m); return m; }); const fans = N(9, i => { const e = s.extra(['s1 h:buzz/ginger', 's5 h:crop/black', 's2 h:flat/sand', 's7 h:bald', 's1 h:mop/blond'][i % 5] + ` t:stripe/${['wine/white', 'navy/yellow', 'forest/white'][i % 3]} l:shorts/navy w:1.35 b:1.12`, -1.3 + i * .52, -3.7 - (i % 2) * .5, 0, { act: 'jump' }); return e; }); s.mark('front', .62, .75, 200); s.mark('turned', .55, .85, 25); s.prop('winp', G(B(4.4, 2.2, .02, '#ffffff@.01', .6, 2.0, -3.4))); s.cams.wide = { eye: [.1, 1.9, 6.4], look: [.05, 1.6, -.6], fov: 42 }; s.cam('ben', [-.9, 1.7, -1.5], [.62, 1.45, .75], 36); s.cam('win', [.4, 1.9, 2.2], [.6, 1.6, -5], 46);
    return (t, c) => { const n = c.on('n3') ? 24 : c.on('n2') ? 16 : c.on('n1') ? 8 : 3; pies.forEach((m, i) => { m.visible = i < n; m.position.set(.1 + (i % 4) * .3, 1.19 + Math.floor(i / 8) * .13, -.02 + (Math.floor(i / 4) % 2) * .26); }); const q = c.cue('co'); co.forEach((m, i) => { m.visible = q >= 0; m.position.set(lerp(-14 - i * 2, -3.2 + i * 2.6, eo((q - i * .22) / .7)), 0, -5.6 - i * .9); }); fans.forEach((e, i) => e.visible = c.on('fans')); };
  },
  shots: `
1 wide push | lan:smile+hips, ben:at>turned+proud | #bubble
.@How ins pb p2 d1.05 | - | #chalk
.@pies cu lan crash | lan:sus+pinch | #ding
2 cu ben push | ben:smug+present | pop:200 / 250~white~380~200 ; #tick
3 cu lan | lan:grin+pointcam | !n1 ; pop:BUYS~red~380~230 ; #cash
4 cu ben | ben:star+thumbs2 | pop:200 / 250~white~380~200 ; #ding
5 mcu lan crash | lan:evil+rub | !n2 ; pop:BUYS~red~380~230 ; #cash
6 cu ben y-20 | ben:laugh+cheer | pop:200 / 250~white~380~200 ; #ding
7 ins piep p10 d1.4 crash | lan:evil+cross | !n3 ; pop:BUYS~red~380~230 ; #cash ; #boom
8 cu ben crash | ben:shock+rest | stamp:STOP ; #scratch
.@Look two lan,ben | lan:smug+cross, ben:sus+turn>180 | #heart
9 cam win push | ben:at>-9/9, lan:at>-9/9 | !co ; #horn ; #horn@+.5 ; cnt:0~4~coaches~.6
.@rugby cam win crash | - | !fans ; #cheer ; #whistle
10 cu lan | lan:at>-.75/-.55/30+smug+pointcam, ben:at>turned+shock | #sting
.@Move two lan,ben | ben:nerv+look>cam | pop:MOVE YOUR PRICE~yellow~420~130 ; #ding
11 cu ben crash | ben:focus+present | pop:400 / 500~green~380~200 ; #slideup
12 cu lan push | lan:happy+clap | #right
13 two lan,ben | lan:grin+thumbs, ben:proud+hips | pop:adverse selection~yellow~420~120 ; #tick
`,
};

D2.H05 = {
  mood: 'court', title: 'MAKE ME A MARKET:\n*MY HAIR*', end: { extra: (e, q) => q.tags.forEach(m => { m.visible = false; }), mode: 'market', who: 'int,c', arm: ['cross', 'shrug'] }, stk: { q: 'Hairs on my head', b: 0, k: 1 }, music: 'heist', look: { key: [1.3, 1.02, .72] },
  cast: { int: ['s1 h:bald t:suit/black/white/red l:black mo:black bush w:1.25 b:1.08', 0, -1.15, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'deskfold' }], a: ['s2 h:curly/ginger t:shirt/sky tie:navy l:navy', -.95, 1.15, 155, { to: 'int', arm: 'behind' }], b: ['s5 h:crop/black t:shirt/pink tie:purple l:char g', 0, 1.35, 180, { to: 'int', arm: 'behind' }], c: ['s4 h:pony/black t:shirt/mint tie:forest l:black lash', .95, 1.15, 205, { to: 'int', arm: 'behind' }] },
  set(s) {
    s.add(PR.room(6.4, 6, 4.8, { f: '#4a2f22', w1: '#5a3826', skirt: '#2f1c13', rail: '#8a5a34' }), Q(3.6, 3.2, '#7a2430', 0, .006, .5).rx(-PI / 2), PR.desk(0, -.35, { w: 2.1, d: .8, h: .8, c: '#6b3f2a' }), PR.armchair(0, -1.5, { c: '#3a1f18' }), PR.lampD(-.8, .8, -.35, { c: '#2f7d3e' }), PR.pic((g, w, h) => { g.fillStyle = '#3a2a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e9b896'; rr(g, w * .3, h * .22, w * .4, h * .42, 30); g.fill(); g.fillStyle = '#1b1626'; g.fillRect(w * .37, h * .5, w * .26, h * .05); for (const q of [.4, .58]) { g.beginPath(); g.arc(w * q, h * .4, w * .025, 0, TAU); g.fill(); } block(g, 'STILL ME', w * .2, h * .8, w * .6, h * .12, { font: 'Serif', c: '#ffd98a' }); }, 1.1, 1.4, 0, 2.9, -2.92, 0, '#d9a92f'), PR.shelf(-2.3, -2.6, { seed: 12, w: 1.3 }), PR.shelf(2.3, -2.6, { seed: 13, w: 1.3 }), PR.win(-3.15, 1.4, .4, PI / 2, { night: 1 })); const hd = s.P.int.head; const hairs = [-1, 1].map(q => { const m = tube([[0, 0, 0], [q * .015, .1, 0], [q * .05, .19, .01], [q * .11, .25, .02]], .009, '#1b1626', {}, 5); m.at(q * .04, .245, .02); hd.add(m); m.q = q; return m; }); s.prop('hair', G(B(.32, .3, .02, '#ffffff@.01', 0, 1.62, -1.1))); const nm = [['GARY', -1], ['STEVE', 1]].map(([n, q]) => { const m = G(sign(n, .24, .1, { d: .01, bg: '#ffd23f' })).at(q * .24, .5, .05); hd.add(m); return m; }); s.tags = nm; const pl = PR.plant(1.35, -.6, { h: .8, seed: 4 }), pd = PR.plant(1.35, -.6, { h: .45, seed: 4, dead: 1 }); s.prop('pl', G(pl, pd)); s.cams.wide = { eye: [.1, 2.0, 5.9], look: [0, 1.45, -.5], fov: 42 }; s.cam('front', [.05, 1.62, .92], [0, 1.42, -1.15], 50); s.cam('back', [.95, 2.25, -2.75], [.05, 1.3, .9], 46); s.mark('out', -3.2, 2.2, -90);
    return (t, c) => { hairs.forEach(m => { m.rotation.z = .12 * sin(t * 3 + m.q); }); nm.forEach((m, i) => { m.visible = c.cue('nm') > i * .4 && t < s.tEnd; }); const d = c.cue('dead'); pl.visible = d < 0; pd.visible = d >= 0; pd.rotation.x = d >= 0 ? .5 * eo(d / .3) : 0; };
  },
  shots: `
1 cam front push | int:sus+steeple | #tick
.@hairs ins hair p2 d1.6 crash | - | #pop ; #boing
.@my cu int crash | int:evil+pointcam | pop:MY HEAD~yellow~380~150 ; #sting
2 cam back push | a:scared, b:scared, c:nerv | #heart
.@breathes cu b | b:shock | #heart
3 cu a crash | a:sweat+surrender | #squeak
4 cu int | int:rage+pointL | pop:OUT~red~380~280 ; #punch
5 cu b push | b:nerv+present | pop:100,000?~white~380~170 ; #slideup
6 xcu int crash | int:rage | #sting
.@me cam back | b:scared+surrender, a:run>out~.6 | #whoosh
7 cu c push | c:flat+present, b:behind+nerv | pop:0 bid~green~380~260 ; #tick
.@One cu c crash | c:smug+pinch | pop:0 / 1~green~380~260 ; #ding
8 ins pl p8 d1.4 crash | - | !dead ; #slide ; #wah
9 cam front push | int:smug+pinch | pop:BUYS AT 1~red~380~160 ; #cash
10 cam front crash | int:proud+pointup | pop:2~yellow~380~280 ; #boom
.@names ins hair p2 d1.9 crash | int:love+heart | !nm ; #pop ; #pop@+.4
11 cu c | c:shock+rest | #scratch
.@know cam front | int:laugh+hips | #laugh
`,
};
D2.H06 = {
  mood: 'office', title: 'HOW LONG WILL THIS\n*INTERVIEW LAST?*', ho: { size: 110 }, end: { mode: 'market', who: 'luca,int', arm: ['headhold', 'write'] }, stk: { q: 'Minutes in this interview', b: 20, k: 30 }, music: 'waltz',
  cast: { int: ['s2 h:bob/chest t:suit/char/cream l:char lash g:gold', -.78, -.15, 48, { base: 'sit', seat: .5, to: 'luca', arm: 'desk' }], luca: ['s4 h:slick/black t:suit/sky/white/navy l:sky', .78, -.15, -48, { base: 'sit', seat: .5, to: 'int', arm: 'desk' }] },
  set(s) {
    s.add(PR.room(6, 5.4, 4.8, { f: '#9aa3b2', w1: '#f1e3c4', skirt: '#ffffff' }), PR.table(1.9, .95, .76, '#ffffff', { z: .15, leg: '#c9ccd4' })); const sky = texq(1.7, 1.6, (g, w, h, t) => { const c = s.ctl(t); const n = c.on('h3') ? 3 : c.on('h2') ? 2 : c.on('h1') ? 1 : 0; const P = [['#7fb6ea', '#dff0ff'], ['#f0a35a', '#ffe0b0'], ['#3a2f6a', '#c86a7a'], ['#0b1030', '#1d2450']][n]; const L = g.createLinearGradient(0, 0, 0, h); L.addColorStop(0, P[0]); L.addColorStop(1, P[1]); g.fillStyle = L; g.fillRect(0, 0, w, h); g.fillStyle = n < 2 ? '#fff6c8' : '#f4f4ff'; g.beginPath(); g.arc(w * (.2 + n * .2), h * (.3 + (n === 1 ? .2 : 0)), h * .09, 0, TAU); g.fill(); g.fillStyle = n < 2 ? '#8aa0b8' : '#141a3a'; for (let i = 0; i < 7; i++) { const x = i / 7 * w, q = h * (.25 + .2 * ((i * 37) % 5) / 5); g.fillRect(x, h - q, w / 7.4, q); if (n > 1) { g.fillStyle = '#ffd98a'; for (let k = 0; k < 5; k++) g.fillRect(x + w * .02 + (k % 2) * w * .05, h - q + k * h * .06 + h * .03, w * .025, h * .025); g.fillStyle = '#141a3a'; } } }, -1.0, 2.3, -2.62, 0, { key: t => ['h1', 'h2', 'h3'].map(n => s.cue(n, t) >= 0).join(), glow: 1 }); s.add(sky, B(1.86, .08, .12, '#fff', -1.0, 1.42, -2.6), B(1.86, .08, .12, '#fff', -1.0, 3.1, -2.6), B(.08, 1.7, .1, '#fff', -1.88, 1.46, -2.6), B(.08, 1.7, .1, '#fff', -.12, 1.46, -2.6), B(.05, 1.6, .08, '#fff', -1.0, 1.5, -2.6)); const fc = G(C(.42, .42, .08, '#23252f', 0, 0, 0, 20).rx(PI / 2), D(.38, '#fff', 0, 0, .085, 24), ...N(12, i => B(.03, .07, .01, '#1b1626', 0, 0, 0).at(sin(i / 12 * TAU) * .32, cos(i / 12 * TAU) * .32 - .035, .09))); const hh = G(B(.045, .2, .012, '#1b1626')).at(0, 0, .1), mh = G(B(.03, .31, .012, '#e0383e')).at(0, 0, .11); fc.add(hh, mh); const clk = s.prop('clk', fc); clk.at(1.35, 2.75, -2.62); const cur = s.prop('cur', G(C(.2, .13, .1, '#ffffff', 0, 0, 0, 14), C(.18, .18, .02, '#e07a1f', 0, .09, 0, 14), ...N(5, i => S(.035, '#c8553a', cos(i * 1.3) * .1, .115, sin(i * 1.3) * .1, 0)), PR.puff(6, .08, '#ffffff', { sc: .04, up: .4, op: .4 }))); cur.at(-.35, .77, .35); const nan_ = s.prop('nn', G(R(.4, .025, .24, '#e8c88a', 0, 0, 0, .01), S(.02, '#c98a3a', .1, .03, .03, 0), S(.02, '#c98a3a', -.08, .03, -.04, 0))).at(.1, .77, .45).ry(.4); const pet = s.prop('pet', PR.monitor((g, w, h, t) => { const c = s.ctl(t); const L = [['Biscuit', '#d9a066'], ['Mr Whiskers', '#7a8296'], ['Goldie I', '#f0932b'], ['Goldie II', '#f0932b'], ['Goldie III', '#f0932b']]; const i = Math.floor(Math.max(0, c.cue('h3')) / .35) % 5; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); block(g, L[i][0], w * .05, h * .04, w * .9, h * .2, { font: 'InterX' }); g.fillStyle = L[i][1]; if (i < 2) { rr(g, w * .36, h * .35, w * .28, h * .4, 40); g.fill(); g.beginPath(); g.moveTo(w * .36, h * .42); g.lineTo(w * .36, h * .24); g.lineTo(w * .46, h * .36); g.fill(); g.beginPath(); g.moveTo(w * .64, h * .42); g.lineTo(w * .64, h * .24); g.lineTo(w * .54, h * .36); g.fill(); } else { g.beginPath(); g.ellipse(w * .48, h * .55, w * .15, h * .17, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(w * .6, h * .55); g.lineTo(w * .72, h * .4); g.lineTo(w * .72, h * .7); g.fill(); } g.fillStyle = '#1b1626'; for (const q of [.45, .55]) { g.beginPath(); g.arc(w * (i < 2 ? q : .4), h * .5, h * .025, 0, TAU); g.fill(); } block(g, `Slide ${i + 1} of 214`, w * .3, h * .86, w * .4, h * .1, { font: 'InterM', c: '#8a8d96' }); }, .1, 1.55, -1.5, 0, { w: 1.7, h: 1.0, stand: 0 })); s.add(pet); const sw = s.prop('sw', G(C(.12, .12, .04, '#d9a92f', 0, 0, 0, 16).rx(PI / 2), D(.1, '#fff', 0, 0, .042, 18), B(.03, .05, .03, '#d9a92f', 0, .12, 0)), [0, .1, .06, 0, 0, 0, 1]); const swh = G(B(.012, .08, .006, '#e0383e')).at(0, 0, .05); sw.add(swh); sw.at(0, -6, 0); const beardG = G(R(.42, .2, .14, '#1c1717', 0, -.33, .16, .06), C(.16, .06, .24, '#1c1717', 0, -.5, .15, 7).sc(1, 1, .6), ...[-1, 1].map(q => R(.07, .3, .26, '#1c1717', q * .225, -.24, .05, .03)), R(.2, .05, .06, '#1c1717', 0, -.075, .205, .02)); s.P.luca.head.add(beardG); s.cams.wide = { eye: [0, 1.9, 5.8], look: [0, 1.5, -.4], fov: 42 };
    return (t, c) => { const n = c.on('h3') ? 3 : c.on('h2') ? 2 : c.on('h1') ? 1 : 0; const q = n ? c.cue('h' + n) : 0; const hr = n ? n - 1 + eo(q / .5) : .02 * t; mh.rotation.z = -hr * TAU; hh.rotation.z = -(hr / 12 + .75) * TAU; cur.visible = nan_.visible = n >= 2; cur.children[cur.children.length - 1].run(t); pet.visible = n >= 3; swh.rotation.z = -t * 3; beardG.visible = c.on('beard'); };
  },
  shots: `
1 wide push | int:smile+desk, luca:proud+desk | #clock
.@minutes ins clk p2 d1.15 crash | int:hold=sw+show | #tick ; pop:MINUTES~yellow~380~170
.@interview cu int | int:smug+hold=sw+show | #tick
2 cu luca push | luca:smug+steeple | pop:20 / 30~white~380~230 ; #ding
3 cu int | int:evil+pointcam | pop:BUYS AT 30~red~380~150 ; #cash
.@So#1 cu int push | int:smile+drop+chin | #heart
.@childhood cu luca crash | luca:shock+rest | #sting
4 ins clk p2 d1.0 crash | - | !h1 ; pop:1 HOUR~yellow~1010~150 ; #clock ; #rewind:.5
.@She's cu int | int:love+talk | bub:int~And the third goldfish? ; #tick
.@Individually cu luca | luca:tired+chin | #squeak
5 ins clk p2 d1.0 crash | - | !h2 ; pop:2 HOURS~yellow~1010~150 ; #clock ; #rewind:.5
.@She's wide | int:happy+eat, luca:sad+desk | #ding ; #chew
6 ins clk p2 d1.0 crash | - | !h3 ; pop:3 HOURS~yellow~1010~150 ; #clock ; #rewind:.5
.@slideshow wide | int:proud+present+look>pet, luca:spiral | #slot ; #tick ; #tick@+.35
7 cu luca crash | luca:cry+pray | !beard ; #wah
8 cu int crash | int:flat+stop | pop:NO~red~380~300 ; #punch
9 cu int push | int:evil+hold=sw+show | #clock
.@Stopwatch ins sw p2 d1.6 crash | - | #tick ; #tick@+.3
`,
};
D2.H07 = {
  mood: 'pastel', title: 'SHE OWNS TOO MANY\n*JELLY BEANS*', ho: { size: 112 }, end: { mode: 'market', who: 'eve,y', arm: ['cheer', 'eat'] }, stk: { q: 'Jelly beans in the jar', b: 370, k: 410 }, music: 'quirky', look: { exp: .98 },
  cast: { eve: ['s6 h:braids/black t:sweater/red l:navy lash ear:gold', 0, .1, 0, { to: 'int', arm: 'desk' }], int: ['s1 h:side/grey t:tux/purple/white bow l:purple wr', -1.5, -.6, 40, { to: 'eve' }], x: ['s2 h:curly/sand t:sweater/lime l:tan', 1.35, .75, -55, { to: 'eve' }], y: ['s1 h:bob/ginger t:sweater/royal l:char g', 1.75, -.35, -50, { to: 'eve' }] },
  set(s) {
    s.add(PR.room(6.6, 5.6, 4.8, { f: '#ffe3ee', w1: '#bfe3f2', skirt: '#ffffff' }), ...N(6, i => B(.55, 4.8, .02, i % 2 ? '#d4eef8' : '#bfe3f2', -2.7 + i * 1.08, 0, -2.72)), PR.table(1.2, .6, .82, '#ffffff', { z: .75, leg: '#ff8fb8' }), sign('THE BEAN DESK', 2.2, .42, { bg: '#ff5a8a', c: '#fff', font: 'Retro' }, 0, 3.4, -2.65)); const CL = ['#ff4f6a', '#ffb02f', '#4bd07a', '#4aa8ff', '#b06cf0', '#ff8fc8', '#ffe04a']; const r = rng(8); const bean_ = (n, f) => fuse(G(...N(n, i => { const [x, y, z] = f(i); const m = S(.05, CL[i % 7], x, y, z, 0).sc(1.35, .85, .85); m.rotation.y = i * 1.7; m.rotation.z = (i % 5) * .3; return m; }))); const jar = s.prop('jar', G(C(.24, .24, .5, '#e6f6ff@.28', 0, 0, 0, 16), C(.2, .2, .1, '#ff5a8a', 0, .5, 0, 16), bean_(90, i => { const a = r() * TAU, q = Math.sqrt(r()) * .17; return [cos(a) * q, .06 + r() * .38, sin(a) * q]; }))).at(0, .82, .72); s.add(jar); const lay = N(9, k => { const g = bean_(230, i => [-3.1 + r() * 6.2, (r() - .5) * .16, -2.3 + r() * 5.4]); const base = B(6.4, .12, 5.4, CL[k % 7], 0, -.14, .3, { cast: false }); const m = G(g, base); m.k = k; s.add(m); return m; }); const mound = bean_(260, i => { const a = r() * TAU, q = Math.sqrt(r()); return [cos(a) * q * 1.2, (1 - q) * .9 + r() * .08, sin(a) * q * .8]; }); s.add(mound); const fall = PR.rain(60, 4.2, 4, 2.2, { ball: .05, c: '#ff4f6a', sp: 2.6 }); fall.children.forEach((m, i) => { }); s.add(fall); const f2 = PR.rain(50, 4.2, 4, 2.2, { ball: .05, c: '#ffb02f', sp: 2.4, seed: 'q' }), f3 = PR.rain(50, 4.2, 4, 2.2, { ball: .05, c: '#4aa8ff', sp: 2.2, seed: 'z' }); s.add(f2, f3); s.cams.wide = { eye: [.1, 1.95, 6.0], look: [.1, 1.4, -.3], fov: 42 };
    return (t, c) => { let h = 0; for (const [n, v] of [['b1', .18], ['b2', .42], ['b3', .8], ['b4', 1.05]]) if (c.on(n)) h = lerp(h, v, eio(c.cue(n) / .6)); for (const [n, v] of [['s1', .72], ['s2', .4], ['s3', -.2]]) if (c.on(n)) h = lerp(h, v, eio(c.cue(n) / .45)); lay.forEach(m => { m.visible = h > .02 && m.k * .14 < h + .02 && m.k * .14 > h - .3; m.position.y = h - ((lay.length - m.k) % 3) * .03 - .02; }); const top = Math.floor(h / .14); lay.forEach(m => { m.visible = h > .02 && (m.k === top || m.k === top - 1); m.position.y = h - (top - m.k) * .1; }); mound.visible = c.on('b1') && h > .05; mound.position.set(0, h - .35, -1.4); mound.scale.setScalar(1.1); const on = (c.on('b1') && c.cue('b1') < .9) || (c.on('b2') && c.cue('b2') < .9) || (c.on('b3') && c.cue('b3') < 3.4 && !c.on('s1')); [fall, f2, f3].forEach(m => { m.visible = on; m.run(t); }); };
  },
  shots: `
1 ins jar p6 d1.25 push | int:smile+present | #tick
.@market wide | int:proud+present, eve:smile+desk, x:sus, y:sus | #sting
2 cu eve crash | eve:smug+present | pop:400 / 450~white~380~200 ; #ding
3 cu x crash | x:grin+give | pop:SELLS~red~380~200 ; #cash
.@four wide | eve:happy+reach2 | !b1 ; #slot
4 cu y | y:evil+give | !b2 ; pop:SELLS~red~380~200 ; #cash ; #slot
5 mcu x crash | x:laugh+cheer | !b3 ; #cash ; #slot
6 wide push | eve:scared+headhold, int:sus+hips | #fill:.1 ; #slot ; cnt:400~2800~beans~1.4
.@owns cu eve | eve:nerv+reachup | #squeak
7 cu eve crash | eve:flat+shrug | #tick
.@drown wide | eve:scared+surrender, x:laugh, y:laugh | !b4 ; #splash ; #bubble
8 cu eve push | eve:focus+pinch | pop:LOWER BOTH~yellow~380~150 ; #ding
.@They cu y | y:wow+look>eve | #spark
9 cu eve crash | eve:smile+present | pop:370 / 410~green~380~210 ; #slidedown ; #ding
10 cu y crash | y:star+reach | pop:BUYS AT 410~green~380~140 ; #cash
11 wide | eve:smile+give, y:happy+reach2 | !s1 ; #whoosh
.@Breathe cu eve | eve:sleep+rest | #wind
.@Sell#2 wide y10 | eve:smile+give, x:happy+reach2 | !s2 ; #whoosh
.@Flat cu eve crash | eve:proud+dust | !s3 ; pop:POSITION: 0~green~380~150 ; #right
12 cu eve y14 push | eve:smug+cross | #tick
.@managing two eve,y | eve:grin+present | pop:manage the pile~yellow~420~130 ; #ding
13 cu int | int:proud+pointup | pop:404~white~380~280 ; #tick
14 cu eve crash | eve:blush+eat | pop:403~yellow~380~280 ; #chew ; #badum@+.4
`.replace('#fill:.1 ; ', '').replace('#slidedown ; ', '#slide ; '),
};
export default D2;
