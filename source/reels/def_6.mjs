import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
import { wear, band, panel, bobble, cap, PAL, fband, fbobble, fcap, fpanel } from '../core/merch.mjs';
const D6 = {}; const c0 = (s, n) => s.ctl(s.now || 0).on(n);
const room2 = (s, x, f, w, { w2, sk = '#ffffff', d = 6, wd = 7, logo = [1.4, 3.2], h = 4.2 } = {}) => s.add(PR.room(wd, d, h, { f, w1: w, w2, skirt: sk }).at(x, 0, 0), stkLogo(1.05, x + logo[0], logo[1], -d / 2 + .1, 0, { bg: '#2f5bff', glow: 1 }));
const bg = (s, spec, n, fn) => N(n, i => { const [x, z, y, act] = fn(i); return s.extra(randSpec(rng(spec + i)), x, z, y, { act }); });
const out = (s, x, g = '#7fbf6a') => s.add(PR.floor(16, 12, g).at(x, 0, 0));
D6['601'] = {
  mood: 'warm', title: 'NAN THINKS\n*HE SELLS GRAVY*', end: { mode: 'streak', who: 'ben,nan', arm: ['hips', 'cheer'] }, stk: { to: 42 }, music: 'folk',
  cast: { ben: ['s2 h:curly/brown t:hoodie/royal l:char f:white', -.62, .3, 30, { to: 'nan' }], nan: ['s1 h:curly/white t:cardigan/lilac/cream l:grey g wr lash'.replace('cardigan', 'sweater'), .72, .25, -30, { to: 'ben' }], nei: ['s4 h:flat/grey t:shirt/green l:tan mo:grey hat:flat/tan', 9, .4, -40, { to: 'ben' }], man: ['s5 h:bald t:sweater/wine l:char beard:grey w:1.2', 9, .4, -40, { to: 'ben' }] },
  set(s) {
    room2(s, 0, '#a5744a', '#f0d9b0', { w2: '#e8c890', logo: [-1.5, 3.3] }); s.add(PR.table(1.5, .8, .74, '#c98a4a', { x: 0, z: 1.15 }), G(C(.2, .16, .16, '#ffffff', 0, 0, 0, 16), C(.18, .18, .02, '#6b3a1f', 0, .14, 0, 16)).at(-.25, .74, 1.1), G(C(.17, .19, .3, '#2f5bff', 0, 0, 0, 14), C(.15, .15, .02, '#e8a33a', 0, .29, 0, 14)).at(.35, .74, 1.15), PR.win(2.1, 1.3, -2.92, 0, { w: 1.3, h: 1.3 }), PR.plant(-2.8, -2.3, { h: 1.2 }));
    const cube = s.prop('cube', G(B(.62, .62, .62, '#8a4a1f', 0, 0, 0), ...[0, PI / 2, PI, -PI / 2].map(a => G(texq(.56, .3, (g, w, h) => block(g, 'STOCK', 0, 0, w, h, { font: 'InterX', c: '#ffe0a0' }), 0, .31, .315, 0, { cut: true, res: 400 })).ry(a)))); s.add(cube);
    out(s, 20); s.add(house(20.2, -2.6, { w: 3.2, h: 2.6, c: '#e8c8a0', roof: '#8a4a3a' }), house(24, -3.2, { w: 2.8, h: 2.4, c: '#c8d8e8' }), house(16.4, -3.2, { w: 2.8, h: 2.4, c: '#e8d0d0' }), B(9, .03, 1.1, '#b8bfca', 20, .002, .8), stkLogo(1.1, 20.1, 3.7, -1.6, 0, { bg: '#2f5bff' })); const q = bg(s, 'gravy', 8, i => [20.9 + i * .62, .55 - (i % 2) * .15, -70, ['', 'phone', ''][i % 3]]); q.forEach((e, i) => e.b && s.add(G(C(.13, .11, .14, ['#c8322b', '#2f7f86', '#e3a12e'][i % 3], 0, 0, 0, 12), C(.12, .12, .02, '#b0703a', 0, .13, 0, 12)).at(20.75 + i * .62, .95, .82)));
    s.mark('dr', 19.7, .5, 45); s.mark('d2', 20.45, .65, -60); s.mark('hm', -.62, .3, 30); s.cam('st', [20.6, 1.8, 5.8], [21.0, 1.35, 0], 46); s.cam('cb', [0, 1.7, 3.6], [0, 1.55, .3], 40);
    room2(s, 40, '#5a4a6a', '#3a4a7a', { sk: '#2a3558' }); s.add(PR.desk(40, .75, { w: 1.5 }), PR.laptop && G(R(.5, .34, .02, '#c9ccd4', 0, .02, -.12, .02), R(.5, .02, .34, '#aab0bc', 0, 0, .06, .01)).at(40, .74, .8), PR.lampD ? G(rod([0, 0, 0], [0, .5, 0], .02, '#ffd23f'), S(.12, '#fff0c0!', 0, .5, 0, 1)).at(40.6, .74, .7) : G()); s.mark('nt', 40, .1, 0); s.cam('nt', [40, 1.65, 4.2], [40, 1.3, 0], 42);
    return (t, c) => { cube.visible = vis(c, 'cb', 'nocb'); cube.position.set(0, 2.15 + .05 * sin(t * 3), .35); cube.rotation.set(.25, t * 1.6, 0); };
  },
  shots: `
1 wide push | ben:happy+wave, nan:love+clap | #ding
.@Sunday cu ben crash | ben:proud+hips | #sting:.4
2 cu nan crash | nan:sus+pointcam | #tick
3 cu ben push | ben:focus+present | #ding
4 cam cb crash | nan:think+chin, ben:flat | !cb ; #pop
5 cu ben crash | ben:flat+no+stop | #scratch
6 cam cb | nan:happy+pinch, ben:cringe | #badum
7 cu nan crash | nan:star+phone | !nocb ; #boing
.@By wide crash | nan:happy+phone, ben:cry+facepalm | #cash
8 cam st crash | ben:at>dr+shock, nei:at>d2+happy+pointcam, nan:at>9/-9 | #horn:.4
9 cu ben crash | ben:nerv+stop | #scratch
10 cu nan crash | nan:at>18.9/.3/50+proud+cross, ben:look>nan | #ding
11 cam st crash | ben:shock+headhold, nei:at>9/-9 | #crowd ; #splash:.4
12 cu man crash | man:at>d2+worry+hold, ben:sus | #squeak
13 cu ben push | ben:focus+chin | #tick
14 cu ben crash | ben:proud+dust, man:love | #ding ; #cheer:.4
15 cam nt crash | ben:at>nt+focus+typefast | #type ; pop:20 MIN~yellow~380~200
.@news wide crash | ben:at>hm+star+bothup, nan:at>.72/.25/-30+shock, man:at>9/-9 | #door
16 cu ben crash | ben:star+cheer | #fanfare
17 cu nan crash | nan:love+clap | #badum
18 cu ben push | ben:flat+look>cam | #tick
.@gravy#1 cu ben crash | ben:happy+thumbs | #ding
19 two ben,nan push | ben:happy+hug, nan:happy+hug | #heart
`,
};
D6['602'] = {
  mood: 'office', title: '"YOU DON\'T\n*SOUND SURE*"', end: { mode: 'hire', who: 'raf,off', arm: ['headhold', 'cross'] }, stk: { title: 'Mock HireVue' }, music: 'quirky',
  cast: { raf: ['s4 h:mop/black t:tee/grey l:navy pack:navy f:white', -.62, .75, 20, { to: 'off' }], off: ['s1 h:buzz/grey t:shirt/navy/white l:navy mo:grey w:1.2 hat:police/navy', .6, -.55, -20, { to: 'raf' }], mum: ['s2 h:bun/ginger t:tee/pink l:shorts/tan lash hat:none', -1.65, -.35, 40, { to: 'off' }] },
  set(s) {
    room2(s, 0, '#c9ced8', '#dfe6ee', { w2: '#c8d4e2', wd: 9, logo: [-1.7, 3.2] }); s.add(G(R(1.5, 1.05, .6, '#24346b', 0, 0, 0, .04), B(1.6, .06, .7, '#e8ecf2', 0, 1.05, 0), stkLogo(.8, 0, .72, .32, 0, { bg: '#2f5bff' })).at(.65, 0, 0), sign('PASSPORT CONTROL', 2.6, .4, { bg: '#ffd23f', c: '#1b1626', font: 'InterX' }, .6, 3.6, -2.4), ...[-2.2, -1.1].map(x => PR.rope ? G(C(.05, .05, .95, '#c9a94a', 0, 0, 0, 10), S(.07, '#c9a94a', 0, .98, 0, 1)).at(x, 0, .95) : G())); const pp = s.prop('pp', G(R(.8, 1.05, .05, '#7a1f2a', 0, -.52, 0, .03), texq(.7, .9, (g, w, h) => { block(g, 'PASSPORT', w * .06, h * .1, w * .88, h * .18, { font: 'InterX', c: '#ffd98a' }); block(g, c0(s, 'ds') ? 'DAVID: SURE\nYOU: NOT SURE' : 'WORKS FOR:\nSURE?', w * .06, h * .45, w * .88, h * .4, { font: 'InterB', c: '#ffd98a' }); }, 0, 0, .03, 0, { dyn: 1, cut: true, res: 420 }))); s.add(pp); const q = bg(s, 'pass', 14, i => [-2.5 - (i % 7) * .62, -.6 + ((i / 7) | 0) * .95 - .5, 75, ['', 'phone', '', ''][i % 4]]);
    s.add(PR.floor(16, 6, '#c9ced8').at(20, 0, 0), PR.wall(16, 5, '#dfe6ee', 20, -2), sign('2 HOURS FROM HERE', 2.4, .4, { bg: '#1b1626', c: '#ffb03a', font: 'Mono' }, 20, 3.3, -1.9), stkLogo(1.0, 22.2, 3.0, -1.9, 0, { bg: '#2f5bff' })); const q2 = bg(s, 'ps2', 24, i => [17.4 + (i % 8) * .74, -1.1 + ((i / 8) | 0) * .75, 60 + (i % 3) * 15, ['', 'phone', 'clap', ''][i % 4]]); const ck = s.prop('ck', G(C(.26, .26, .2, '#ff8fc0', 0, 0, 0, 16), C(.27, .27, .05, '#fff', 0, .18, 0, 16), ...N(5, i => rod([cos(i * 1.25) * .14, .22, sin(i * 1.25) * .14], [cos(i * 1.25) * .14, .4, sin(i * 1.25) * .14], .014, '#ffd23f')))).at(20.2, 1.02, 1.1); s.add(ck);
    s.cam('pp', [.1, 1.85, 3.4], [.1, 1.75, .3], 40); s.cam('qu', [20.2, 2.0, 5.2], [20.1, 1.35, 0], 46);
    return (t, c) => { s.now = t; pp.visible = vis(c, 'pp', 'nopp'); pp.position.set(.05, 2.3 + .02 * sin(t * 3), .6); };
  },
  shots: `
1 wide push | raf:happy+wave, off:flat+cross | #crowd:.4 ; #stamp
.@control cu raf crash | raf:proud+hips | #sting:.4
2 cu off crash | off:sus+pointcam | #thud
3 cu raf crash | raf:happy+talk | #ding
4 cu off crash | off:sus+chin | #badum
5 cu raf | raf:sus+present | #tick
6 cu off crash | off:flat+shrug | #scratch
.@Are cam pp crash | off:sus, raf:shock | !pp ; #sting
7 cu raf crash | raf:worry+no+stop | !nopp ; #scratch
.@David's cu raf | raf:focus+pointup | #tick
8 cu off crash | off:happy+thumbs2 | #ding
.@Is wide crash | off:sus+look>left, raf:cringe+facepalm | #badum
9 cam qu crash | - | #crowd
.@birthday cam qu | - | #fanfare ; conf
10 cu off crash | off:angry+pointcam | #thud
11 cu raf crash | raf:nerv+pinch | #tick
12 cu off crash | off:happy+cheer | #ding ; #stamp
.@do cu off | off:sus+write+look>raf | #scrib
13 wide crash | raf:sweat+droop, off:sus+cross | #flatline:.5
.@shirt cu raf crash | raf:cringe+pinch | pop:FREE T-SHIRT~yellow~380~170 ; #pop
14 cu raf push | raf:sad+shrug | #sad:.5
15 cam pp crash | off:flat, raf:cry | !pp ; !ds ; #gavel
.@David cu off crash | off:proud+cross | #badum
16 cu mum crash | mum:rage+hips | !nopp ; #horn:.4
17 cu raf push | raf:focus+look>cam+pointup | #tick
`,
};
D6['603'] = {
  mood: 'day', title: "THEY'D NEVER\n*SEEN TWO*", end: { mode: 'streak', who: 'dev,kid', arm: ['hips', 'cheer'] }, stk: { to: 60 }, music: 'trap',
  cast: { dev: ['s5 h:curtain/black t:hoodie/teal l:char f:white', -.4, .15, 15, { to: 'kid' }], kid: ['s2 h:bowl/brown t:sweater/red/white l:grey f:black'.replace('h:bowl', 'h:mop'), .7, .85, -35, { to: 'dev' }], miss: ['s1 h:bun/ginger t:dress/navy/white g lash', 9, .3, -30, { to: 'dev' }] },
  set(s) {
    out(s, 0, '#9aa3b2'); s.add(house(0, -4.4, { w: 6.5, h: 3.0, c: '#c86a4a', roof: '#5a3a3a' }), sign('PRIMARY SCHOOL', 2.8, .45, { bg: '#ffffff', c: '#24346b', font: 'InterX' }, 0, 3.0, -3.5), stkLogo(1.1, 0, 2.3, -3.5, 0, { bg: '#2f5bff' }), ...N(12, i => B(.05, 1.0, .05, '#2f7d3e', -3.3 + i * .6, 0, -2.6)), B(7, .05, .05, '#2f7d3e', 0, .95, -2.6), PR.tree(-3.4, -3.2, { h: 2.8 })); const ks = N(16, i => s.extra(randSpec(rng('kd' + i)), -2.4 + (i % 8) * .68, -1.1 - ((i / 8) | 0) * .7, (i % 3 - 1) * 20, { act: 'jump', b: .72 })); ks.forEach(e => e.scale.setScalar(.72)); const cr = s.prop('crn', G(C(.27, .24, .12, '#ffd23f', 0, 0, 0, 8), ...N(8, i => poly([[-.06, 0], [.06, 0], [0, .14]], .02, '#ffd23f', cos(i * PI / 4) * .255, .1, sin(i * PI / 4) * .255)))); s.add(cr); const crisps = N(10, i => G(R(.2, .28, .07, ['#e0383e', '#2f5bff', '#1f9d55', '#ffd23f'][i % 4], 0, 0, 0, .03)).at(-1.15 + (i % 5) * .2, (i / 5 | 0) * .28, .95)); s.add(crisps);
    const bell = s.prop('bel', G(C(1.05, 1.05, .0001, '#ffffff@.0'), texq(2.6, 1.3, (g, w, h) => { g.fillStyle = '#ffffff'; rr(g, 0, 0, w, h, 30); g.fill(); g.beginPath(); for (let i = 0; i <= 60; i++) { const x = i / 60, y = Math.exp(-Math.pow((x - .5) * 5.4, 2)); g.lineTo(w * (.06 + .88 * x), h * (.82 - .62 * y)); } g.strokeStyle = '#00a3b4'; g.lineWidth = h * .035; g.stroke(); block(g, 'AVERAGE', w * .34, h * .84, w * .32, h * .11, { font: 'InterX', c: '#1b1626' }); g.fillStyle = '#e0383e'; g.beginPath(); g.arc(w * .5, h * .2, h * .06, 0, TAU); g.fill(); block(g, 'DEV', w * .54, h * .06, w * .14, h * .13, { font: 'InterX', c: '#e0383e' }); block(g, 'TWO SIGMA', w * .7, h * .5, w * .25, h * .1, { font: 'InterX', c: '#00a3b4' }); }, 0, 0, 0, 0, { res: 420 }))); s.add(bell); const lol = s.extra('s1 h:curly/grey t:coat/yellow l:char hat:flat/yellow'.replace('t:coat', 't:puffer'), 2.1, .3, -30, {}); const pole = s.add(G(rod([0, 0, 0], [0, 1.9, 0], .03, '#fff'), C(.3, .3, .04, '#ffd23f', 0, 0, 0, 20).rx(PI / 2).at(0, 2.05, 0)).at(2.45, 0, .4));
    s.cam('bel', [0, 2.2, 4.4], [0, 2.05, 0], 42); s.cam('lol', [2.1, 1.7, 3.6], [2.1, 1.45, .2], 40); s.cams.wide = { eye: [0, 2.0, 6.2], look: [0, 1.45, -.6], fov: 44 };
    return (t, c) => { ks.forEach((e, i) => e.visible = c.on('six') && !c.on('quiet') || c.on('quiet')); bell.visible = vis(c, 'bel', 'nobel'); bell.position.set(0, 2.35, .3); crisps.forEach((m, i) => m.visible = c.on('six') && c.cue('six') > i * .12); const P = s.P.dev; const on = c.on('crw'); cr.visible = on; if (on) { if (c.on('take')) cr.position.set(2.1, 1.93, .3); else if (P) { const h = wpos(P.head); cr.position.set(h.x, h.y + .30, h.z); } } if (c.on('quiet')) s.extras.forEach(e => { if (e.b) e.b.position.y = 0; }); };
  },
  shots: `
1 wide push | dev:happy+wave, kid:sus | #bell
.@school cu dev crash | dev:proud+hips | #sting:.4
2 cu kid crash | kid:shock+gasp | #sting
3 cu dev | dev:nerv+shrug | #tick
4 cu kid crash | kid:star+headhold | #boom ; #riser
5 wide y15 crash | dev:cringe+stop, kid:star+cheer | #crowd:.5
6 cu dev | dev:focus+present | #tick
7 cu kid crash | kid:love+heart | #ding
8 wide crash | dev:shock+look>left, kid:star+cheer | !six ; #cheer
.@crown cu dev crash | dev:smug+bothup | !crw ; #fanfare
.@crisps wide crash | dev:happy+eat | #paper ; #chew
9 cu miss crash | miss:at>1.3/.1/-40+angry+hips | #scratch
10 cu kid | kid:star+pointcam | #ding
11 cu miss push | miss:sus+cross | #tick
12 cu dev crash | dev:nerv+pinch | #squeak
.@average cam bel crash | - | !bel ; #zap
13 wide crash | dev:worry, kid:flat, miss:flat+cross | !nobel ; !quiet ; #flatline:.5
14 cu kid push | kid:sus+chin | #sting
15 cu dev crash | dev:sweat+droop | #sad:.5
.@very cam bel crash | - | !bel ; pop:VERY AVERAGE~red~380~150 ; #wah
16 cu kid crash | kid:angry+reach2 | !nobel ; #thud
17 cam lol crash | dev:sad+droop | !take ; #cheer ; #fanfare
18 cu dev crash | dev:focus+fingers | pop:10 MIN A NIGHT~yellow~380~170 ; #count
.@came wide crash | dev:star+hips, kid:shock+gasp | #whoosh ; #ding
19 cu kid crash | kid:star+bothup | #boom ; #cheer
20 cu dev push | dev:proud+pointcam | #ding
`,
};
D6['604'] = {
  mood: 'pastel', title: 'THE SHIRT\n*SAID JUMP*', end: { mode: 'oa', who: 'theo,kid', arm: ['cheer', 'jump'].map((x, i) => i ? 'bothup' : 'hips') }, stk: { qs: [['49 ÷ 7', ['6', '7', '8', '9'], 1], ['12% of 50', ['5', '6', '7', '8'], 1]] }, music: 'house',
  cast: { theo: ['s2 h:side/brown t:tee/white l:shorts/navy f:white', -.6, .45, 20, { to: 'boss' }], boss: ['s1 h:slick/ginger t:tee/purple l:char beard:ginger w:1.2 lan:yellow/BOSS', .75, .35, -25, { to: 'theo' }], kid: ['s4 h:afro/black t:tee/yellow l:shorts/royal f:red', 1.6, 1.0, -40, { to: 'theo' }] },
  set(s) {
    room2(s, 0, '#4a3a8a', '#ff8f6a', { w2: '#ffb03a', sk: '#2f5bff', wd: 9, d: 8, logo: [-1.6, 3.4] }); s.add(sign('BOUNCE BARN', 2.6, .5, { bg: '#1b1626', c: '#5dffd0', font: 'Anton', glow: 1 }, 1.0, 3.7, -3.9)); const tr = N(6, i => G(R(1.5, .12, 1.1, '#1b1626', 0, .18, 0, .04), R(1.7, .14, 1.3, ['#2f5bff', '#e0383e', '#1f9d55'][i % 3], 0, .1, 0, .06)).at(-2.4 + (i % 3) * 2.4, 0, -1.5 - ((i / 3) | 0) * 1.4)); s.add(tr); const ks = N(12, i => { const e = s.extra(randSpec(rng('tk' + i)), -2.6 + (i % 6) * 1.05, -1.5 - ((i / 6) | 0) * 1.4, (i % 5 - 2) * 25, { act: '' }); e.scale.setScalar(.72); return e; });
    const vm = s.prop('vm', G(R(1.1, 2.1, .7, '#c8202f', 0, 0, 0, .05), Q(.8, 1.4, '#bfe0f0@.5', -.08, 1.2, .36), sign('SNACKS', .8, .2, { bg: '#fff', c: '#c8202f', font: 'InterX', d: .01 }, 0, 1.98, .37))).at(20, 0, -.4); s.add(vm, PR.floor(8, 6, '#4a3a8a').at(20, 0, 0), PR.wall(8, 5, '#ff8f6a', 20, -1.6), stkLogo(1.0, 21.6, 3.1, -1.5, 0, { bg: '#2f5bff' })); const vk = s.extra('s1 h:pigtails/blond t:tee/lime l:navy', 19.92, .12, 0, {}); vk.scale.setScalar(.72); vk.position.y = .45;
    const balls = []; const r = rng(9); for (let i = 0; i < 150; i++) balls.push(S(.13, ['#e0383e', '#2f5bff', '#ffd23f', '#1f9d55', '#ff8fc0'][i % 5], 38.4 + r() * 3.2, .1 + r() * .7, -.8 + r() * 2.0, 1)); s.add(PR.floor(9, 6, '#ffb03a').at(40, 0, 0), PR.wall(9, 5, '#5fb0ff', 40, -1.8), ...balls, B(3.6, .9, .1, '#ffffff', 40, 0, 1.3), stkLogo(1.1, 40, .72, 1.37, 0, { bg: '#2f5bff' })); s.mark('bp', 39.8, .1, 10); s.mark('bk', 40.7, .3, -30); s.cam('bp', [40, 1.75, 4.6], [40, 1.25, 0], 42); s.cam('vm', [20, 1.6, 3.8], [20, 1.25, 0], 42); s.cams.wide = { eye: [0, 1.95, 6.2], look: [0, 1.45, -.6], fov: 44 };
    return (t, c) => { const sys = vis(c, 'sys', 'nosys'); ks.forEach((e, i) => { const y = c.on('sys') ? (Math.floor(t / .55) % 12 === i ? 1.0 * abs(sin(PI * (t / .55 % 1))) : 0) : .85 * abs(sin(t * (4 + i * .3) + i)); e.position.y = .3 + y; e.rotation.z = c.on('kids') && !c.on('sys') ? .5 * sin(t * 3 + i) : 0; e.visible = c.on('kids'); }); vk.rotation.z = .1 * sin(t * 6); };
  },
  shots: `
1 wide push | theo:happy+wave, boss:flat+cross, kid:at>9/-9 | #boing ; #boing@trampoline
.@park cu theo crash | theo:proud+hips | #sting:.4
2 cu boss crash | boss:angry+pointcam | #whistle
3 cu theo | theo:sus+shrug | #scratch
4 cu boss crash | boss:flat+pointcam | #thud
.@shirt cu theo crash | theo:shock+look>down | #boing
5 wide crash | theo:shock+headhold, kid:at>1.6/1.0/-40+star+cheer | !kids ; #whistle ; #cheer
.@Alfie's cu kid crash | kid:star+cheer | #fanfare
6 cu theo crash | theo:nerv+present | #tick
7 cu boss crash | boss:star+cheer | #ding ; pop:HIGH + FREQUENT~yellow~380~150
8 cu kid | kid:star+pray | #tick
9 cu theo crash | theo:sus+shrug | #badum
10 wide crash | theo:shock+flail, boss:happy | #crowd ; #boing ; #boing@child
.@There's cam vm crash | - | #creak ; #laugh:.4
11 cu theo crash | theo:focus+pointup | !sys ; #tick
.@Four wide crash | theo:focus+pointcam, boss:shock, kid:happy | #count ; #boing@Next
.@Nobody's wide y15 | theo:proud+hips, boss:wow+gasp | #ding
12 cu boss crash | boss:shock+gasp2 | #boom
13 cu theo push | theo:smug+dust | #whoosh
14 wide crash | boss:love+offer, theo:nerv | #cash
.@But cu theo crash | theo:worry+look>left | #clock
.@ball cam bp crash | theo:at>bp+focus+typefast, boss:at>9/-9, kid:at>9/-9 | #pop ; #type
15 cu kid crash | kid:at>bk+sus+chin | #pop
16 cam bp crash | theo:shock+look>kid, kid:proud+hips | #ding ; pop:49 ÷ 7~yellow~380~190
17 cam bp push | theo:happy+thumbs, kid:happy+cheer | #cheer:.4
`,
};
D6['605'] = {
  mood: 'warm', title: '"FIVE?\n*ONE\'S PLENTY.*"', end: { mode: 'puzzle', who: 'jay,dad', arm: ['shrug', 'cross'] }, stk: { title: 'Count the tiles', q: 'How many dominoes in a set?', k: 'double six', a: ['21', '24', '28', '36'], ans: 2 }, music: 'bossa',
  cast: { jay: ['s5 h:crop/black t:tee/royal l:navy f:white', -.95, .1, 55, { to: 'mum', seat: .46, base: 'sit' }], mum: ['s1 h:bob/grey t:sweater/pink l:grey lash g ear:gold', .15, -.95, 0, { to: 'jay', seat: .46, base: 'sit' }], dad: ['s2 h:ring/grey t:shirt/wine l:char mo:grey w:1.25', 1.1, .05, -55, { to: 'jay', seat: .46, base: 'sit' }], nan: ['s1 h:curly/white t:sweater/lilac l:grey g wr', 20.35, -.2, -20, { to: 'cam', seat: .46, base: 'sit' }], kim: ['s1 h:long/brown t:tee/mint l:navy lash', 19.6, -.3, 20, { to: 'cam', seat: .46, base: 'sit' }] },
  set(s) {
    const dine = x => { room2(s, x, '#8a5a3a', '#c8d8c0', { w2: '#a8c0a0', logo: [-1.6, 3.2] }); s.add(PR.table(1.5, 1.1, .74, '#a5744a', { x: x + .05, z: .25 }), ...[[-.95, .1, 55], [.15, -.95, 0], [1.1, .05, -55]].map(p => PR.chair ? PR.chair(x + p[0], p[1] - .02, p[2], '#6b4426') : G()), PR.pend(x, 4.2, .2, { c: '#c8322b' }), PR.win(x + 1.9, 1.2, -2.92, 0, { w: 1.2, h: 1.3 })); }; dine(0); s.add(...[[-.45, .3], [.1, -.05], [.6, .3]].map(p => G(PR.plate(.2), S(.09, '#e8c890', -.04, .06, 0, 1), S(.07, '#5fb04a', .08, .05, .03, 1), S(.07, '#a5502a', .02, .05, -.08, 1)).at(p[0], .75, p[1])));
    dine(20); s.add(...[[.35, .3], [-.35, .3]].map(p => G(PR.plate(.2), S(.09, '#e8c890', 0, .06, 0, 1)).at(20 + p[0], .75, p[1])));
    const rg = N(5, i => { const g = G(T(.17, .035, '#ffd23f', 0, 0, 0, 20), poly([[-.07, 0], [.07, 0], [.1, .07], [0, .16], [-.1, .07]], .06, '#bfe9ff', 0, .17, 0)); s.add(g); return g; }); const dm = N(9, i => { const g = G(R(.2, .4, .05, '#fffdf4', 0, -.2, 0, .03), B(.17, .012, .055, '#1b1626', 0, 0, 0), ...N(1 + (i * 2) % 4, k => S(.02, '#1b1626', -.05 + (k % 2) * .1, .06 + ((k / 2) | 0) * .07, .025, 1)), ...N(1 + (i * 3) % 4, k => S(.02, '#1b1626', -.05 + (k % 2) * .1, -.13 + ((k / 2) | 0) * .07, .025, 1))); s.add(g); return g; });
    s.cam('rg', [0, 2.0, 4.4], [0, 1.8, 0], 42); s.cam('dm', [.05, 2.5, 2.6], [.05, .85, .3], 42); s.cams.wide = { eye: [0, 1.9, 5.2], look: [.05, 1.25, -.2], fov: 42 }; s.cam('tw', [20, 1.65, 3.9], [20, 1.35, 0], 42);
    return (t, c) => { const r5 = vis(c, 'rg', 'norg'); rg.forEach((m, i) => { m.visible = r5 && c.cue('rg') > i * .12; m.position.set(-.9 + i * .45, 2.3 + .06 * sin(t * 4 + i), .5); m.rotation.y = t * 2 + i; }); const d = c.on('dom'); dm.forEach((m, i) => { m.visible = d && c.cue('dom') > i * .1; m.position.set(-.5 + i * .14, .79, .25 + (i % 2) * .05); m.rotation.set(-PI / 2, 0, (i % 2) * PI / 2 + .1); }); };
  },
  shots: `
1 wide push | jay:happy+wave, mum:happy, dad:flat+cross | #clink
.@T-shirt cu jay crash | jay:proud+hips | #ding ; #sting:.4
2 cu mum crash | mum:shock+gasp | !rg ; #sting
3 cu dad crash | dad:flat+pointcam | #badum
4 cam rg crash | jay:shock+stop, mum:shock, dad:sus | #scratch
5 cu mum crash | mum:rage+headhold | !norg ; #boom
6 cu dad push | dad:angry+cross | #clock
.@Her#2 cu mum crash | mum:sad+droop | #sad:.5
7 cu jay crash | jay:nerv+present | #squeak
8 cu dad crash | dad:evil+chin | #sting
9 cam tw crash | nan:star+show, kim:cringe+facepalm | #ding
10 cu jay crash | jay:sweat+shrug | #tick
.@beautiful cu jay | jay:love+heart | #heart
11 cu nan crash | nan:evil+money+offer | #cash
12 cu kim crash | kim:flat+stop | #scratch
.@They cu kim | kim:focus+present | #tick
13 cu dad crash | dad:sus+chin | #riser
14 wide crash | dad:evil+rub, jay:worry, mum:shock | #creak
.@dominoes cam dm crash | - | !dom ; #thud ; #tick
15 cam dm push | dad:focus, jay:focus | #clock
.@Nobody wide crash | dad:focus+chin, jay:focus+chin, mum:bored | #clock
.@Nan's cu nan crash | nan:evil+write | #scrib
16 cu dad crash | dad:shock+gasp2 | #boom
.@counted cu dad push | dad:love+slowclap | pop:28 TILES~yellow~380~180 ; #ding
17 cu mum crash | mum:star+clap | #bell
18 cu jay crash | jay:shock+headhold | #scratch
19 wide push | jay:happy+thumbs, dad:happy+hug, mum:love+clap | #cheer:.4
`,
};
D6['606'] = {
  mood: 'warm', title: 'HE STARTED A MAN GROUP\n*BY ACCIDENT*', end: { mode: 'oa', who: 'luke,ter', arm: ['cheer', 'hug'] }, stk: { qs: [['3/8 as a decimal', ['0.375', '0.38', '0.325', '0.83'], 0], ['5/8 as a decimal', ['0.625', '0.58', '0.65', '0.85'], 0]] }, music: 'folk*.95',
  cast: { luke: ['s2 h:quiff/brown t:sweater/sky l:navy f:white', -.95, .35, 45, { to: 'ter' }], ter: ['s4 h:ring/grey t:shirt/olive l:tan mo:grey w:1.25', .75, .35, -40, { to: 'luke' }], col: ['s5 h:flat/black t:sweater/rust l:char g beard:black', 1.35, -.65, -30, { to: 'luke' }], deb: ['s1 h:bob/ginger t:apron/pink/white l:navy lash', 9, 0, 0, { to: 'cam' }] },
  set(s) {
    room2(s, 0, '#b08a5a', '#cfe0ea', { w2: '#a8c4d4', wd: 9, d: 7, logo: [-1.5, 3.3] }); s.add(sign('COMMUNITY CENTRE', 2.6, .4, { bg: '#1f9d55', c: '#fff', font: 'InterX' }, .8, 3.6, -3.4), sign('TOILETS →', 1.0, .25, { bg: '#fff', c: '#1b1626', font: 'InterX' }, 2.6, 2.4, -3.4)); const RC = [[-1.6, -.5], [-.7, -1.35], [.45, -1.4], [1.35, -.65]]; const chs = RC.map(p => PR.chair ? PR.chair(p[0], p[1] - .02, Math.atan2(-p[0], .4 - p[1]) * 180 / PI, '#e2702d') : G()); s.add(chs); const m1 = s.extra('s1 h:mohawk/red t:vest/black l:navy bigbeard:brown w:1.3', -1.6, -.5, 60, {}); const m2 = s.extra('s7 h:buzz/black t:hoodie/green l:char w:1.15', -.7, -1.35, 25, {}); const m3 = s.extra('s2 h:side/white t:suit/char/white/red l:char', .45, -1.4, -12, {}); const tis = N(9, i => { const m = S(.07, '#ffffff', .5 + (i * .37 % .9), .05, .9 + (i % 3) * .2, 0); s.add(m); return m; }); const shed = s.prop('shd', G(house(0, 0, { w: 1.1, h: 1.0, d: .7, c: '#8a5a34', roof: '#4a3a2a', door: '#c98a4a' }))); s.add(shed); shed.scale.setScalar(.75); const lz = s.prop('lz', G(PR.plate(.34), R(.42, .16, .32, '#d9973a', 0, .03, 0, .03), R(.43, .03, .33, '#c8322b', 0, .1, 0, .01), R(.43, .04, .33, '#ffe08a', 0, .18, 0, .02))); s.add(lz); const fr = s.prop('fr', lab(s, c => c.n('fr') > 1 ? '3/8 = 0.375' : '3/8 = ?', 2.0, .5, 0, 2.95, .2, 0, { bg: '#1b1626', c: '#5dffd0', font: 'InterX' })); s.add(fr); const bis = G(PR.plate(.28), ...N(6, i => C(.09, .09, .03, '#c98a4a', cos(i) * .13, .03 + (i % 2) * .03, sin(i) * .13, 10))); s.prop('bis', bis, [0, .02, .1, 0, 0, 0]).at(0, -6, 0);
    s.cam('lz', [0, 1.9, 3.6], [0, 1.85, 0], 40); s.cam('cir', [0, 2.6, 5.6], [0, 1.2, -.4], 44); s.cams.wide = { eye: [0, 1.85, 5.8], look: [0, 1.4, -.4], fov: 43 };
    return (t, c) => { const g = c.on('men'); m1.visible = m2.visible = m3.visible = g; tis.forEach(m => m.visible = c.on('tis')); shed.visible = vis(c, 'shd', 'noshd'); shed.position.set(0, 2.0 + .04 * sin(t * 2), .3); lz.visible = vis(c, 'lz', 'nolz'); lz.position.set(0, 2.0, .3); lz.rotation.set(.45, t * .9, 0); fr.visible = c.on('fr') && !c.on('nofr'); };
  },
  shots: `
1 wide push | luke:happy+rest, col:at>9/-9, ter:at>9/-9 | #door
.@fleece cu luke crash | luke:proud+hips | #sting:.4
.@toilet cu luke | luke:nerv+look>left | #drip
2 cu ter crash | ter:at>.75/.35/-40+nerv+pray | #creak
3 cu luke crash | luke:sus+stop | #tick
4 cu ter crash | ter:cry+droop | #sad:.5
5 wide crash | ter:sad+droop, col:at>1.35/-.65/-30+sad, luke:shock | !men ; #creak ; #creak@Colin ; #thud@bloke
6 cu col crash | col:sad+pinch | #tick
.@lasagne cam lz crash | - | !lz ; #splat
7 cu col crash | col:cry+headhold | !nolz ; pop:19 YEARS~red~380~170 ; #boom
8 cu ter push | ter:sad+droop | #sad:.5
9 cu luke | luke:worry+talk | #tick
10 cu ter crash | ter:cry+headhold | !shd ; #baa:.0 ; #moan
.@Absolutely cam cir crash | ter:cry+droop, luke:shock+hug, col:cry | !noshd ; !tis ; #sad
11 cu col crash | col:sus+pointcam | #ding
12 cu luke crash | luke:nerv+shrug | #tick
.@I#2 cu luke push | luke:sad+droop | #sad:.4
13 wide crash | luke:sad, ter:shock+look>luke, col:shock+look>luke | #flatline:.4
14 cu ter crash | ter:focus+pointcam | #boom ; #riser
15 cam cir crash | luke:focus+typefast, ter:focus+fingers, col:focus+chin | #clock ; !fr@fractions ; #count@fractions
16 cu col crash | col:star+cheer | !fr ; #ding ; #cheer
17 cam cir crash | luke:laugh+cheer, ter:laugh+cheer, col:laugh+cheer | !nofr ; conf ; #fanfare
.@Deb cu deb crash | deb:at>-.1/.75/0+happy+hold=bis | #ding
18 wide push | luke:love+hug, ter:love+hug, col:happy+wave, deb:at>9/-9 | #heart
`.replace(' ; #baa:.0', '').replace('#drip', '#splash:.3'),
};
const pub = (s, x) => { room2(s, x, '#5a3a24', '#7a3a2a', { w2: '#6a2f22', sk: '#3b2415', logo: [-1.5, 3.3] }); s.add(R(3.4, 1.1, .6, '#4a2c18', x + .7, 0, -2.0, .03), B(3.5, .06, .7, '#8a5a34', x + .7, 1.1, -2.0), ...N(7, i => C(.06, .07, .34, ['#1f7a3a', '#c8862a', '#7a1f2a', '#d8d0c0'][i % 4], x - .5 + i * .4, 2.1, -2.7, 8)), B(3.2, .05, .3, '#8a5a34', x + .7, 2.05, -2.7), PR.pend(x - 1.2, 4.2, -.3, { c: '#1f7a3a' }), PR.pend(x + 1.2, 4.2, -.3, { c: '#1f7a3a' })); };
D6['607'] = {
  mood: 'nightin', title: 'THEY THOUGHT THE G\n*WAS FOR GHOST*', end: { mode: 'puzzle', who: 'gil,jo', arm: ['proud', 'hug'].map((x, i) => i ? 'clap' : 'hips') }, stk: { title: 'Find the pattern', q: 'What comes next?', k: '3, 5, 9, 17', a: ['25', '31', '33', '34'], ans: 2 }, music: 'spy*.9', look: { key: [1.1, .95, .85], sky: [.46, .46, .6] },
  cast: { gil: ['s2 h:curtain/black t:sweater/grey l:navy g f:white', -.6, .4, 25, { to: 'jo' }], jo: ['s1 h:long/red t:dress/purple/black l:black lash ear:gold', .65, .3, -30, { to: 'gil' }], lad: ['s4 h:mop/ginger t:tee/mint l:shorts/tan', 9, .5, -40, { to: 'cam' }] },
  set(s) {
    pub(s, 0); s.add(...N(9, i => rod([18 + i * .5, 3.4 - abs(i - 4) * .45, -2.2], [18 + i * .5, 3.4 - abs(i - 4) * .45, 2], .05, '#5a3a24')), PR.floor(9, 7, '#6a4a30').at(20, 0, 0), PR.wall(9, 5, '#3a2f4a', 20, -2.4), crate(.6, '#a5744a', 'XMAS').at(18.4, 0, -1.4), crate(.5, '#b0855a', 'NAN').at(18.5, .6, -1.4), crate(.6, '#a5744a').at(21.7, 0, -1.6), stkLogo(.9, 21.4, 2.6, -2.3, 0, { bg: '#2f5bff' }), Q(1.0, .8, '#7a8fd0!', 20, 2.6, -2.36)); s.prop('tor', G(C(.05, .05, .24, '#2f323c', 0, 0, 0, 10), C(.08, .05, .1, '#ffd23f', 0, .24, 0, 12), C(.075, .075, .02, '#fff6c0!', 0, .34, 0, 12)), [0, 0, .06, 1.2, 0, 0]).at(0, -6, 0); s.prop('nut', G(R(.2, .26, .06, '#e3a12e', 0, 0, 0, .03), sign('NUTS', .17, .08, { bg: '#fff', c: '#c8202f', font: 'InterX', d: .004 }, 0, .16, .035)), [0, 0, .06, 0, 0, 0]).at(0, -6, 0);
    const kn = s.prop('kn', lab(s, (c, t) => { const n = c.n('kn'); return n > 1 ? '40 - 40 - 40' : '40 SEC'; }, 2.2, .5, 20, 2.85, -.6, 0, { bg: '#1b1626', c: '#5dffd0', font: 'Mono' })); s.add(kn);
    room2(s, 40, '#d8dce6', '#ffe0a0', { w2: '#ffd27a', logo: [1.7, 3.2] }); const fr = s.prop('frg', G(R(1.15, 2.3, .9, '#e8ecf2', 0, 0, 0, .06), B(1.16, .02, .92, '#aab2c4', 0, 1.45, 0), R(.05, .5, .06, '#8a8d96', -.42, .8, .48, .02), R(.05, .4, .06, '#8a8d96', -.42, 1.6, .48, .02), ...N(4, i => B(.12, .1, .02, ['#e0383e', '#2f5bff', '#ffd23f', '#1f9d55'][i], -.1 + (i % 2) * .3, 1.0 + (i / 2 | 0) * .3, .46)))).at(40.2, 0, -.9); s.add(fr, PR.table(1.1, .7, .74, '#ffffff', { x: 38.2, z: -.5 })); s.mark('at', 19.5, .5, 20); s.mark('aj', 20.7, .4, -20); s.mark('al', 21.4, -.3, -30); s.mark('kt', 39.3, .5, 35); s.mark('kj', 41.2, .55, -35); s.mark('kl', 38.4, .1, 20);
    s.cam('att', [20, 1.85, 5.2], [20.1, 1.45, 0], 44); s.cam('kit', [40, 1.8, 5.2], [40, 1.4, 0], 44); s.cam('fri', [40.2, 1.6, 3.4], [40.2, 1.3, -.6], 42); s.cam('kn', [20, 2.1, 4.6], [20, 2.2, -.6], 42);
    return (t, c) => { s.now = t; kn.visible = c.on('kn'); const q = c.cue('kn2'); fr.rotation.z = .012 * sin(t * 40) * (t % 1.3 < .25 ? 1 : 0); };
  },
  shots: `
1 wide push | gil:happy+drink, jo:sus+look>gil | #crowd:.4
.@woman wide crash | jo:scared+reach, gil:shock | #sting
2 cu jo crash | jo:scared+gasp | #owl ; #riser@Ghost
3 cu gil crash | gil:focus+present | #ding
4 cu jo push | jo:scared+pointup | #creak
5 cam att crash | gil:at>at+nerv+hold=tor, jo:at>aj+scared+ears, lad:at>al+cry | #wind ; #creak
.@torch cu gil crash | gil:worry+hold=nut | #paper
6 cu jo crash | jo:scared+gasp2 | #knock@goes ; #knock@Knock#2
7 cu lad crash | lad:cry+headhold | #moan
8 cam att crash | jo:shock+flail, lad:cry+ears, gil:flat | #knock ; #whoosh
.@Gil cu gil crash | gil:focus+write | #scrib
9 cam kn crash | gil:focus | !kn ; #knock ; #knock@Knock#2 ; !kn@Knock#2
.@Ghosts cu gil crash | gil:smug+pinch | #clock
10 cam att crash | gil:focus+pointcam+walk>21.6/.8/90~1.2, jo:scared+behind, lad:cry+behind | #creak ; #creak@stairs
.@kitchen cam kit crash | gil:at>kt+focus+chin, jo:at>kj+scared+ears, lad:at>kl+scared | #door
11 cam fri crash | gil:flat | #knock ; #badum@fridge
12 cu jo crash | jo:sus+pointup | #moan
13 cu lad crash | lad:cringe+pinch | #squeak
14 cam kit crash | gil:happy+present, jo:flat+facepalm | #ding
.@repeats cu gil push | gil:proud+pointup | #count
15 cu jo crash | jo:happy+money+offer | #cash
16 cu gil crash | gil:nerv+pray | #badum
17 two gil,jo push | gil:happy+hips, jo:happy+clap | #ding
`,
};
D6['608'] = {
  mood: 'warm', title: '"*WHO\'S T?*"', end: { mode: 'cv', who: 'al,mia', arm: ['phone', 'thumbs'] }, stk: { from: 44, to: 91 }, music: 'bossa*.9',
  cast: { al: ['s5 h:curly/black t:sweater/black l:char f:white', -.75, .15, 50, { to: 'mia', seat: .46, base: 'sit' }], mia: ['s2 h:bob/black t:dress/red/black l:black lash ear:gold lips:red', .8, .15, -50, { to: 'al', seat: .46, base: 'sit' }], waiter: ['s4 h:slick/black t:tux/black/white l:black mo:black', 9, -.7, 0, { to: 'al' }] },
  set(s) {
    room2(s, 0, '#6a3a2a', '#8a2f3a', { w2: '#7a2530', sk: '#3b2415', logo: [-1.5, 3.3], wd: 9 }); s.add(PR.table(1.0, .8, .74, '#ffffff', { x: .02, z: .25 }), PR.chair ? PR.chair(-.75, .13, 50, '#3b2415') : G(), PR.chair ? PR.chair(.8, .13, -50, '#3b2415') : G(), G(C(.05, .06, .22, '#1f7a3a', 0, 0, 0, 10), C(.035, .035, .2, '#f4ead2', 0, .22, 0, 8)).at(.02, .75, .1), PR.flame(.09).at(.02, 1.2, .1), PR.pend(0, 4.2, .2, { c: '#ffd23f' }), PR.pend(-2.2, 4.2, -1.2, { c: '#ffd23f' }), PR.pend(2.2, 4.2, -1.2, { c: '#ffd23f' }), sign("LUIGI'S".replace("LUIGI'S", 'PASTA PLACE'), 1.9, .4, { bg: '#f4ead2', c: '#8a2f3a', font: 'Pacifico' }, 1.3, 3.5, -2.85)); s.add(PR.table(1.0, .8, .74, '#ffffff', { x: 2.6, z: -1.6 }), PR.table(1.0, .8, .74, '#ffffff', { x: -2.6, z: -1.6 })); const t4 = s.extra('s1 h:ring/grey t:suit/navy/white/red l:navy mo:grey w:1.25', 2.6, -2.15, -20, { seat: .46 }); const oth = bg(s, 'pst', 5, i => [[-2.6, -2.2, 20], [-3.2, -1.4, 60], [-2.0, -1.4, 40], [3.2, -1.3, -60], [2.0, -2.2, 0]][i]);
    const kx = s.prop('kx', G(R(1.9, .8, .05, '#ffffff', 0, -.4, 0, .06), texq(1.8, .7, (g, w, h) => { block(g, 'x', w * .04, h * .1, w * .26, h * .8, { font: 'InterX', c: '#e0383e' }); block(g, 'T', w * .37, h * .1, w * .26, h * .8, { font: 'InterX', c: '#1b1626' }); block(g, 'x', w * .7, h * .1, w * .26, h * .8, { font: 'InterX', c: '#e0383e' }); }, 0, 0, .03, 0, { res: 420 }))); s.add(kx); const ap = s.prop('ap', G(R(1.3, 1.5, .05, '#ffffff', 0, -.75, 0, .05), texq(1.2, 1.4, (g, w, h) => { g.fillStyle = '#2f5bff'; g.fillRect(0, 0, w, h * .18); block(g, 'APPLICATION', w * .05, h * .04, w * .9, h * .11, { font: 'InterX', c: '#fff' });['Name: Al', 'Why us? done', 'CV: attached', 'Tina: no'].forEach((x, i) => block(g, x, w * .08, h * (.25 + i * .14), w * .8, h * .1, { font: 'InterB', c: '#1b1626', al: 'left' })); g.fillStyle = c0(s, 'sent') ? '#1f9d55' : '#2f5bff'; rr(g, w * .2, h * .82, w * .6, h * .13, 20); g.fill(); block(g, c0(s, 'sent') ? 'SENT' : 'SUBMIT', w * .25, h * .835, w * .5, h * .1, { font: 'InterX', c: '#fff' }); }, 0, 0, .03, 0, { dyn: 1, res: 420 }))); s.add(ap);
    s.mark('wt', .05, -.75, 0); s.cam('kx', [0, 1.95, 5.0], [0, 1.85, 0], 40); s.cam('t4', [2.6, 1.6, .9], [2.6, 1.35, -2.15], 42); s.cams.wide = { eye: [0, 1.85, 5.2], look: [0, 1.4, -.3], fov: 43 };
    return (t, c) => { s.now = t; kx.visible = vis(c, 'kx', 'nokx'); kx.position.set(0, 2.35 + .03 * sin(t * 3), .4); ap.visible = vis(c, 'ap', 'noap'); ap.position.set(0, 2.2 + .02 * sin(t * 3), .35); };
  },
  shots: `
1 wide push | al:happy+wave, mia:happy+wave | #ding
.@mistake cu al crash | al:proud+hips | #badum
2 cam kx crash | mia:sus+cross, al:happy | !kx ; #pop ; #thud@T#1
.@Who's cu mia crash | mia:angry+pointcam | !nokx ; #sting
3 cu al crash | al:shock+stop | #scratch
4 cu mia crash | mia:evil+cross | #thud
5 cu al crash | al:cry+bothup | #boom
6 cu waiter crash | waiter:at>wt+flat+pinch | #badum
7 cu al crash | al:focus+present | #tick
.@touching cu mia crash | mia:sus+look>left | #sting:.5
8 cu mia crash | mia:shock+gasp | #gasp
9 cu al crash | al:shock+headhold | #scratch
10 cu mia crash | mia:rage+cheer | #boom
11 wide crash | al:cringe+facepalm, mia:angry+cross, waiter:sus | #flatline:.4
.@table cam t4 crash | - | #slide ; #clink
12 cu al push | al:sad+droop | #tick
.@want cu al crash | al:cry+pray | #sad:.5
13 cu mia crash | mia:sus+chin | #tick
.@someone cu mia push | mia:flat+pointcam | #sting
14 cam t4 crash | - | #gasp ; #crowd:.5
15 cu al crash | al:dead+droop | #wah
16 cu mia | mia:sus+shrug | #tick
17 wide crash | al:focus+phone, mia:focus+pointL, waiter:happy | !ap ; #typefast
.@Between cu waiter crash | waiter:at>wt+happy+present | !noap ; #ding
.@pasta wide crash | al:star+thumbs, mia:happy+clap | !ap ; !sent ; #fanfare
18 two al,mia push | al:happy+phone, mia:happy+heart | !noap ; #heart
`,
};
D6['609'] = {
  mood: 'sea', title: 'HE EMPTIED\n*THE SEA*', end: { mode: 'market', who: 'pip,guard', arm: ['hips', 'slowclap'] }, stk: { q: 'People still in the sea', b: 0, k: 2 }, music: 'surf',
  cast: { pip: ['s2 h:mop/blond t:tee/white l:shorts/royal bare f:none'.replace(' f:none', ''), -.55, .6, 20, { to: 'swim' }], swim: ['s1 h:buzz/ginger t:vest/orange l:shorts/navy bare red mo:ginger', .75, .7, -30, { to: 'pip' }], guard: ['s5 h:flat/black t:tee/red l:shorts/red bare hat:cap/white g:shades w:1.15', 9, .5, -30, { to: 'cam' }], kid: ['s4 h:curly/brown t:tee/yellow l:shorts/lime bare', 9, .9, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(22, 7, '#f2dca8').at(0, 0, 1.2), PR.cloud(-2.8, 5.2, -13, 1.3), PR.cloud(3.4, 5.8, -14, 1.0)); const sea = s.add(B(44, .1, 24, '#38a8c8', 0, -.10, -14.2)); const wv = N(4, i => { const m = B(7, .04, .12, '#ffffff', -6 + i * 4.4, -.02, -2.7 - (i % 2) * 1.6); s.add(m); return m; }); const twr = G(...[-1, 1].flatMap(a => [-1, 1].map(b => rod([a * .5, 0, b * .4], [a * .35, 1.3, b * .3], .05, '#ffffff'))), R(1.0, .1, .9, '#e0383e', 0, 1.3, 0, .02), R(1.0, .9, .08, '#ffffff', 0, 1.4, -.4, .02), stkLogo(.75, 0, 1.85, -.34, 0, { bg: '#2f5bff' })).at(-2.6, 0, -.9); s.add(twr); const swm = N(26, i => { const e = s.extra(randSpec(rng('sw' + i)), -3.6 + (i % 9) * .92, -3.4 - ((i / 9) | 0) * 1.1, (i * 47) % 360, { act: '' }); e.position.y = -.85; return e; }); const fin = s.prop('fin', poly([[-.35, 0], [.3, 0], [.18, .62]], .06, '#5a6b7e')); s.add(fin); const bag = s.prop('bag', S(.24, '#1b1626', 0, 0, 0, 1)); s.add(bag); const heli = s.prop('hel', G(S(.5, '#e0383e', 0, 0, 0, 1).sc(1.4, .8, .8), rod([.5, .1, 0], [1.6, .25, 0], .08, '#e0383e'), B(2.4, .03, .12, '#23252f', 0, .5, 0), rod([0, .3, 0], [0, .5, 0], .03, '#23252f'), rod([-.4, -.55, .25], [.4, -.55, .25], .03, '#23252f'))); s.add(heli); const ban = s.prop('ban', tube([[-.8, .5, 0], [-.5, .12, 0], [0, 0, 0], [.5, .12, 0], [.8, .5, 0]], .2, '#ffd23f')); s.add(ban); const cry = s.extra('s4 h:swim/none t:vest/pink l:shorts/pink bare'.replace('h:swim/none', 'h:bald'), 2.3, -3.2, 0, { act: '' }); const trk = s.prop('trk', G(R(.4, .2, .22, '#ff5fa0', 0, 0, 0, .05), R(.18, .16, .22, '#ff5fa0', -.11, -.12, 0, .04), R(.18, .16, .22, '#ff5fa0', .11, -.12, 0, .04))); s.add(trk);
    s.cam('sea', [0, 1.9, 4.2], [0, .6, -3.4], 48); s.cam('bg', [.6, 1.1, 1.0], [.6, .1, -3.0], 36); s.cam('sky', [1.5, 1.7, 5.0], [1.7, 1.9, -2.4], 48); s.mark('gd', .6, .4, -10); s.mark('kd', .7, 1.0, -10); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.25, -.6], fov: 44 };
    const RUN = swm.map((e, i) => ({ x: e.position.x, z: e.position.z, tx: -4.8 + (i % 13) * .8, tz: -1.5 + ((i / 13) | 0) * .5 }));
    return (t, c) => { wv.forEach((m, i) => m.position.z = -2.7 - (i % 2) * 1.6 + .25 * sin(t * 1.4 + i)); const q = c.cue('run'); swm.forEach((e, i) => { const r = RUN[i]; const k = q >= 0 ? cl((q - (i % 5) * .08) / 1.5) : 0; e.position.x = lerp(r.x, r.tx * 1.05, k); e.position.z = lerp(r.z, r.tz, k); e.position.y = lerp(-.85 + .05 * sin(t * 3 + i), 0, cl(k * 1.4)) + (k > 0 && k < 1 ? .25 * abs(sin(t * 14 + i)) : 0); if (k > 0) e.rotation.y = k < 1 ? 0 : (i * 31 % 60 - 30) * PI / 180; e.visible = !c.on('empty') && !(c.on('bag') && c.cue('bag') < 2.2); }); fin.visible = vis(c, 'fin', 'nofin'); fin.position.set(-1.1 + c.cue('fin') * 1.0, -.06, -2.75); fin.scale.setScalar(1.5); bag.visible = c.on('bag'); bag.position.set(.6, .06 + .04 * sin(t * 3), -3.0); bag.rotation.y = t; heli.visible = c.on('hel') && !c.on('nohel'); heli.position.set(1.4 + .4 * sin(t), 3.3 + .1 * sin(t * 3), -2.6); heli.children[2].rotation.y = t * 22; ban.visible = cry.visible = c.on('hel') && !c.on('nohel'); ban.position.set(2.3, .1 + .05 * sin(t * 3), -3.0); cry.position.set(2.3, -.55, -3.1); trk.visible = c.on('trk') && !c.on('nohel'); trk.position.set(-.4, .05 + .04 * sin(t * 3), -2.6); };
  },
  shots: `
1 wide push | pip:happy+wave, swim:happy | #gull ; #splash:.4
.@trading cu pip crash | pip:proud+hips | #ding
.@shark cam sea crash | pip:at>-9/-9, swim:at>-9/-9 | !fin ; #sting
2 cu swim crash | swim:at>.75/.7/-30+sus+pinch | !nofin ; #tick
3 cu pip crash | pip:at>-.55/.6/20+happy+cheer | #ding
4 cu swim crash | swim:shock+gasp2 | #sting
5 cu guard crash | guard:at>gd+shock+megaphone, pip:at>-1.0/.7/40, swim:at>9/-9 | #siren ; #alarm:.4
6 cam sea crash | guard:at>-9/-9, pip:at>-9/-9 | !run ; #crowd ; #splash ; #splash@sea
.@trunks cam sea crash | - | !trk ; #boing
7 cu pip crash | pip:at>-.55/.6/20+shock+stop2 | #scratch
.@options cu pip | pip:cry+present | #squeak
8 cu guard crash | guard:at>gd+rage+megaphone, pip:at>-1.0/.7/40 | #whistle
9 cam sky crash | guard:at>-9/-9, pip:at>-9/-9 | !hel ; #wind ; #engine:.5
.@Somebody's cam sky push | - | #moan
10 cu kid crash | kid:at>kd+star+both | !nohel ; #sting
11 cu kid push | kid:proud+hips | #tick
.@bin cam bg crash | kid:at>9/9 | !bag ; #badum
12 cu pip crash | pip:at>-.55/.6/20+cry+shrug | #sad:.5
13 wide crash | pip:focus+pointup, guard:at>.7/.4/-20+shock | #ding
.@Everyone wide y15 | pip:think+chin, guard:scared+run | #crowd:.6 ; #whoosh
.@market cu pip push | pip:focus+pointcam | #zap
14 cam sea crash | pip:at>-9/-9, guard:at>9/9 | !empty ; #gull ; #wind:.3
15 cam sea crash | pip:at>.1/-3.0/180+happy+float | #splash
.@whole cam sea push | pip:proud+wave+turn>0 | #ding ; #cheer:.4
16 cu guard crash | guard:at>gd+wow+slowclap | #badum
17 wide push | pip:at>-.55/.6/20+happy+hips, guard:at>.7/.4/-20+happy+thumbs | #gull
`.replace('happy+float', 'happy+wave'),
};
D6['610'] = {
  mood: 'day', title: 'HE GAVE A TOUR\n*BY ACCIDENT*', end: { mode: 'oa', who: 'ash,lady', arm: ['present', 'clap'] }, stk: { qs: [['15% of 80', ['8', '10', '12', '15'], 2], ['35% of 60', ['18', '21', '24', '27'], 1]] }, music: 'march',
  cast: { ash: ['s4 h:side/black t:sweater/navy l:tan f:brown', -.6, .7, 25, { to: 'lady' }], lady: ['s1 h:curly/blond t:tee/pink l:shorts/cream lash g:shades f:white', .7, .65, -30, { to: 'ash' }], kid: ['s2 h:side/brown t:tee/red/white l:shorts/navy f:white hat:cap/royal', 9, 1.0, 0, { to: 'ash' }], boss: ['s1 h:grey/slick t:suit/green/white l:green'.replace('h:grey/slick', 'h:slick/grey') + ' mo:grey', 9, .4, -30, { to: 'ash' }] },
  set(s) {
    out(s, 0); const st = '#b9b3a5', sd = '#a59f90'; const cren = (x0, x1, y, z) => N(Math.round((x1 - x0) / .55), i => B(.32, .3, .5, st, x0 + .28 + i * .55, y, z)); s.add(B(9, 3.4, .8, st, 0, 0, -4.2), ...cren(-4.5, 4.5, 3.4, -4.2), ...[-1, 1].flatMap(q => [C(1.0, 1.1, 4.8, sd, q * 3.3, 0, -3.8, 14), ...N(8, i => B(.3, .32, .3, st, q * 3.3 + cos(i * PI / 4) * .82, 4.8, -3.8 + sin(i * PI / 4) * .82))]), B(1.5, 2.1, .1, '#3b2415', 0, 0, -3.8), poly([[-.75, 0], [.75, 0], [0, .6]], .1, '#3b2415', 0, 2.1, -3.8), ...[-1.7, 1.7].map(x => B(.22, .8, .05, '#2a2a30', x, 1.6, -3.78)), stkLogo(1.2, 0, 3.2, -3.77, 0, { bg: '#2f5bff' }), flag('SIMPLYTK', '#2f5bff', .9, .5, 2.2).at(-3.3, 4.6, -3.8), B(1.6, .02, 5, '#d8cfb8', 0, .002, -1.4)); const tour = bg(s, 'usa', 18, i => [-2.6 + (i % 6) * 1.04, -.6 - ((i / 6) | 0) * .75, (i % 5 - 2) * 14, ['phone', '', 'phone', 'clap'][i % 4]]); s.prop('fla', G(rod([0, -.1, 0], [0, .9, 0], .018, '#c9ccd4'), sign('THIS WAY', .55, .28, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .01 }, .3, .76, 0)), [0, .02, .04, 0, 0, 0]).at(0, -6, 0); const hole = s.prop('hol', G(C(.6, .6, .06, '#2a2a30', 0, 0, 0, 18).rx(PI / 2), T(.62, .08, sd, 0, 0, 0, 18), sign('INTERNS', .9, .2, { bg: '#fff', c: '#c8202f', font: 'InterX', d: .02 }, 0, -.75, .05))).at(20, 1.7, -1.5); s.add(hole, PR.floor(9, 6, '#7fbf6a').at(20, 0, 0), B(9, 5, .4, st, 20, 0, -1.9), stkLogo(1.0, 21.9, 3.1, -1.65, 0, { bg: '#2f5bff' })); const pot = G(S(.4, '#3a3d48', 0, 0, 0, 1).sc(1, .8, 1), T(.36, .05, '#23252f', 0, .2, 0, 16).rx(PI / 2)); s.add(pot); const por = PR.puff(14, .35, '#e8dcc0', { sc: .16, up: -2.0, op: .9 }); s.add(por); s.mark('gi', 20, .6, 0); s.mark('ha', -.6, .7, 25);
    room2(s, 40, '#b08a5a', '#e8d8b8', { logo: [1.5, 3.2] }); s.add(sign('GIFT SHOP', 1.8, .4, { bg: '#7a1f2a', c: '#ffe0a0', font: 'Pacifico' }, 39.8, 3.4, -2.8), ...N(12, i => PR.mug ? PR.mug(38.4 + (i % 6) * .55, 1.0 + ((i / 6) | 0) * .6, -2.4, ['#e0383e', '#2f5bff', '#ffd23f'][i % 3]) : G()), B(3.6, .05, .4, '#8a5a34', 39.8, .98, -2.4), B(3.6, .05, .4, '#8a5a34', 39.8, 1.58, -2.4)); const gd = s.extra('s2 h:ring/ginger t:suit/green/white l:green', 39.9, .2, 0, { act: '' });
    s.cam('hol', [20, 1.7, 3.6], [20, 1.6, -1], 42); s.cam('gft', [39.9, 1.65, 3.6], [39.9, 1.4, 0], 42); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.6, -1], fov: 45 };
    return (t, c) => { tour.forEach(e => e.visible = c.on('tour')); const p = c.on('por'); pot.visible = p; pot.position.set(20, 3.3, -.9); pot.rotation.z = p ? cl(c.cue('por') / .5) * 1.8 : 0; por.visible = p; por.position.set(19.75, 3.0, -.9); por.run && por.run(t); gd.rotation.x = .25; gd.position.y = -.04 + .03 * abs(sin(t * 9)); };
  },
  shots: `
1 wide push | ash:happy+wave, lady:happy+phone | #march:.0 ; #horn:.3
.@castle cu ash crash | ash:proud+hips | #sting:.4
.@problem wide crash | ash:shock+look>up, lady:sus | #badum
2 cu lady crash | lady:happy+wave | #ding
3 cu ash crash | ash:nerv+stop | #tick
4 cu lady crash | lady:sus+pointcam | #thud
5 cu ash crash | ash:sweat+look>down | #tick
.@castle#1 cu ash | ash:nerv+look>up | #ding
.@forty wide crash | ash:shock+hold=fla, lady:happy+clap | !tour ; #crowd ; #shutter
6 cu ash push | ash:smug+present | #horn
7 cu ash crash | ash:worry+chin | #squeak
.@knows cu ash crash | ash:focus+pointup | #ding
8 wide crash | ash:proud+hold=fla, lady:wow+phone | #shutter
.@hole cam hol crash | ash:at>18.9/.3/40+proud+present, lady:at>21.1/.4/-40+shock | #creak ; #drop:.5
9 cu lady crash | lady:shock+gasp | #gasp
10 cu ash crash | ash:evil+rub | #riser
.@wrong cam hol crash | ash:flat+pointup, lady:scared+headhold | !por ; #splat
11 cu kid crash | kid:at>20.1/.9/0+star+reachup | #tick
12 cu ash push | ash:sus+pointcam | #clock
13 cu kid crash | kid:star+cheer | #ding ; pop:12~green~380~220
14 cam hol crash | ash:proud+bow, kid:proud+hips, lady:happy+clap | #fanfare
15 wide crash | ash:at>ha+star+bothup, lady:at>.7/.65/-30+love+clap, kid:at>9/-9 | #cheer ; stk:five~0 ; #ding
.@guide's cam gft crash | - | #moan ; #sad:.5
16 cu boss crash | boss:at>.75/.4/-30+sus+pointcam, lady:at>-9/-9 | #door
17 cu ash crash | ash:nerv+pinch | #tick
18 two ash,boss push | ash:happy+hold=fla, boss:happy+thumbs | #ding
`.replace('#march:.0 ; ', '').replace('stk:five~0 ; ', 'pop:5 STARS~yellow~380~150 ; ').replace('ash:proud+bow', 'ash:proud+present'),
};
D6['611'] = {
  mood: 'day', title: 'SHE NEEDED\n*A PLUMBER*', end: { mode: 'market', who: 'oz,pam', arm: ['hips', 'clap'] }, stk: { q: 'Buckets to empty the kitchen', b: 11, k: 13 }, music: 'quirky*1.05',
  cast: { oz: ['s2 h:mop/black t:hoodie/black l:char f:white', -.6, .5, 25, { to: 'pam' }], pam: ['s1 h:bun/grey t:apron/lilac/white l:navy lash g', .7, .35, -30, { to: 'oz' }], cat: ['s4 h:bald t:overall/royal/white l:royal mo:black hat:cap/red w:1.2'.replace('t:overall/royal/white', 't:shirt/tan').replace('hat:cap/red', 'hat:cap/navy'), 9, .3, -30, { to: 'oz' }] },
  set(s) {
    out(s, 0, '#9aa3b2'); s.add(house(.9, -2.8, { w: 3.6, h: 2.8, c: '#e8d0b0', roof: '#a5492a' }), house(-3.4, -3.2, { w: 2.6, h: 2.6, c: '#c8d8e8' }), stkLogo(1.1, .9, 2.6, -1.95, 0, { bg: '#2f5bff' }), PR.tree(3.4, -2.2, { h: 2.4 }));
    room2(s, 20, '#c9d4e0', '#d8f0e4', { w2: '#b8e0d0', logo: [-1.7, 3.3], wd: 8 }); s.add(R(3.4, .9, .7, '#ffffff', 20.4, 0, -2.2, .03), B(3.5, .06, .8, '#8a8d96', 20.4, .9, -2.2), G(R(.9, .06, .5, '#c9ccd4', 0, 0, 0, .02), tube([[0, 0, -.15], [0, .5, -.15], [0, .55, .05], [0, .42, .12]], .035, '#c9ccd4')).at(20.2, .94, -2.15)); const drp = PR.rain(60, 3.2, 3.6, 1.6, { c: '#6fc4f0@.8', len: .22 }).at(20.2, 0, -.6); s.add(drp); const wat = s.add(R(7.6, .16, 5, '#6fc4f0@.75', 20, 0, 0, .02)); const spn = s.prop('spn', G(R(.06, .4, .03, '#c9ccd4', 0, 0, 0, .01), T(.07, .03, '#c9ccd4', 0, .44, 0, 10, {}, TAU * .75)), [0, -.05, .05, 0, 0, 3.14]).at(0, -6, 0);
    out(s, 40); s.add(house(36.6, -2.8, { w: 3, h: 2.6, c: '#e8d0b0', roof: '#a5492a' }), ...N(12, i => B(.5, 1.3, .06, i % 2 ? '#c99a62' : '#b98a54', 37.4 + i * .52, 0, -2.4)), PR.tree(43.2, -3.2, { h: 2.6 }), stkLogo(1.1, 40.4, 1.6, -2.34, 0, { bg: '#2f5bff' })); const nb = bg(s, 'nbr', 11, i => [37.4 + i * .54, -.5 + (i % 2) * .22, i % 2 ? 60 : -60, '']); const bk = N(11, i => { const g = G(C(.13, .1, .2, ['#e0383e', '#2f5bff', '#ffd23f', '#1f9d55'][i % 4], 0, 0, 0, 12), C(.12, .12, .02, '#6fc4f0', 0, .18, 0, 12)); s.add(g); return g; }); const sd = s.prop('sd', G(R(2.3, .8, .05, '#ffffff', 0, -.4, 0, .06), texq(2.2, .72, (g, w, h) => { block(g, 'IN', w * .04, h * .1, w * .4, h * .28, { font: 'InterX', c: '#1f7fd0' }); block(g, 'OUT', w * .56, h * .1, w * .4, h * .28, { font: 'InterX', c: '#e0202a' }); g.fillStyle = '#1f7fd0'; g.fillRect(w * .08, h * .5, w * .32, h * .32); g.fillStyle = '#e0202a'; g.fillRect(w * .6, h * .5, w * (c0(s, 'bal') ? .32 : .1), h * .32); }, 0, 0, .03, 0, { dyn: 1, res: 420 }))); s.add(sd);
    s.mark('ks', 19.6, -1.0, 10); s.mark('kp', 21.1, -.2, -35); s.mark('gd', 39.6, .7, 10); s.mark('gp', 40.9, .8, -20); s.mark('pl', 21.3, -.6, -60); s.cam('kit', [20.2, 1.85, 4.6], [20.2, 1.35, -.6], 45); s.cam('gdn', [40, 1.9, 5.4], [40, 1.25, 0], 46); s.cam('sd', [20.2, 2.0, 5.0], [20.2, 1.85, 0], 44);
    return (t, c) => { s.now = t; drp.run && drp.run(t); drp.visible = !c.on('off'); const lv = c.on('off') ? .02 : c.on('bal') ? .1 : .3; wat.position.y = lv - .12 + .015 * sin(t * 3); wat.visible = !c.on('off'); bk.forEach((m, i) => { const k = (t * .8 + i / 11) % 1; m.position.set(37.2 + k * 6, 1.05 + .08 * sin(k * 40), -.05); m.visible = c.on('bk'); }); nb.forEach((e, i) => e.position.y = .03 * abs(sin(t * 7 + i))); sd.visible = vis(c, 'sd', 'nosd'); sd.position.set(20.2, 2.4 + .02 * sin(t * 3), .2); };
  },
  shots: `
1 wide push | oz:happy+walk, pam:at>9/-9 | #bark:.4 ; #tick
.@He#1 cu oz crash | oz:proud+hips | #sting:.4
2 cu pam crash | pam:at>.7/.35/-30+shock+cheer | #door ; #gasp
3 cu oz crash | oz:nerv+stop | #tick
4 cu pam crash | pam:scared+pull | #splash ; #whoosh
5 cam kit crash | oz:at>ks+shock+hold=spn, pam:at>kp+scared+headhold | #splash ; #rain
.@spanner cu oz crash | oz:worry+hold=spn | #squeak
6 cu pam | pam:scared+pray | #splash:.4
7 cam sd crash | oz:think, pam:worry | !sd ; #tick
8 cu pam crash | pam:star+clap | #ding
9 cu oz crash | oz:cringe+pinch | !nosd ; #badum
.@supply cu oz | oz:nerv+shrug | pop:CHAPTER 1~yellow~380~160 ; #paper
10 cu oz push | oz:focus+pointup | #tick
.@away cam sd crash | oz:proud, pam:wow | !sd ; !bal ; #zap ; #ding
11 cam gdn crash | oz:at>gd+focus+steer, pam:at>gp+happy+clap | !nosd ; !bk ; #crowd:.5 ; #splash@Eleven#2
.@garden cam gdn push | oz:happy+steer, pam:happy+cheer | #cheer:.5
12 cu pam crash | pam:sus+chin | #tick
13 cu oz crash | oz:proud+present | #ding
.@middle cam gdn crash | oz:happy+steer, pam:happy | #whoosh ; #splash:.5
14 cu oz push | oz:proud+pointup | pop:MARKET MAKER~green~380~150 ; #fanfare
15 cam kit crash | cat:at>pl+flat+hips, oz:at>19.4/.2/40+wet, pam:at>20.2/.6/10+sus | #door
.@tap cu cat crash | cat:flat+pinch | !off ; #click ; #badum
16 cu oz crash | oz:cringe+shrug | #wah
17 cam kit push | oz:happy+thumbs, pam:laugh+clap, cat:flat+cross | #laugh:.5
`.replace('oz:at>19.4/.2/40+wet', 'oz:at>19.4/.2/40+shock').replace('oz:happy+walk', 'oz:happy+wave'),
};
D6['612'] = {
  mood: 'day', title: "HE'S SIGNED FOR\n*41 PARCELS*", end: { mode: 'hire', who: 'lee,van', arm: ['cross', 'headhold'] }, stk: { title: 'Mock HireVue' }, music: 'funk',
  cast: { lee: ['s4 h:curtain/black t:hoodie/char l:navy f:white', -.45, .45, 15, { to: 'van' }], van: ['s2 h:buzz/brown t:tee/orange l:shorts/char hat:cap/orange beard:brown', .8, .35, -30, { to: 'lee' }], lady: ['s1 h:curly/white t:puffer/lilac l:grey g wr', 9, .6, -30, { to: 'lee' }], pol: ['s5 h:flat/black t:shirt/white/black l:black hat:police/navy w:1.15', 9, .5, -30, { to: 'lee' }] },
  set(s) {
    s.add(PR.floor(16, 4, '#b8bfca').at(0, 0, .4), B(20, .02, 5, '#4a4f5c', 0, -.02, 4.6), B(20, .08, .14, '#d8dce6', 0, 0, 2.4), ...N(5, i => house(-5 + i * 2.5, -3.2, { w: 2.4, h: 2.8, c: ['#e8c8a0', '#c8d8e8', '#e8b8b0', '#d0e0c0', '#e8d8a0'][i], roof: ['#8a4a3a', '#4a5a7a'][i % 2] })), stkLogo(1.2, 0, 2.7, -2.35, 0, { bg: '#2f5bff' }), PR.post(-2.7, -.9)); const vn = G(R(1.5, 1.5, 3.0, '#ffffff', 0, .3, 0, .08), R(1.4, .9, .9, '#ffffff', 0, .3, 1.8, .1), B(1.2, .5, .05, '#3a4a6a', 0, 1.0, 2.24), sign('PARCELS', 1.6, .5, { bg: '#e2702d', c: '#fff', font: 'InterX', d: .02 }, 0, 1.3, 0), ...[-1, 1].flatMap(a => [-1, 1.4].map(b => C(.3, .3, .2, '#1b1626', 0, 0, 0, 14).rz(PI / 2).at(a * .75, .3, b)))); vn.children[3].rotation.y = PI / 2; vn.children[3].position.x = .77; vn.rotation.y = -PI / 2; s.add(vn); vn.at(2.9, 0, -1.2); vn.scale.setScalar(.92); const r = rng(41); const px = N(41, i => { const w = .28 + r() * .3; const m = crate(w, ['#c8a06a', '#b98a54', '#d8b88a'][i % 3], i % 5 === 0 ? 'FRAGILE' : ''); s.add(m); return { m, x: -3.3 + (i % 9) * .42, y: (i / 9 | 0) * .42, z: -1.2 - (i % 2) * .3 }; }); const so = s.prop('so', PR.sofa ? G(PR.sofa(0, 0, 0, '#c8322b')) : R(1.6, .8, .7, '#c8322b', 0, 0, 0, .1)); s.add(so); so.at(-2.5, 0, .5).ry(.5); const ct = s.prop('ct', PR.cat ? G(PR.cat('#e2902d')) : S(.2, '#e2902d', 0, 0, 0, 1)); s.add(ct); ct.at(-2.4, .52, .6); s.prop('pad', G(R(.3, .22, .03, '#23252f', 0, 0, 0, .02), Q(.26, .17, '#bfe0f0', 0, .11, .017)), [0, .02, .1, -.5, 0, 0]).at(0, -6, 0); s.prop('tub', G(C(.12, .12, .14, '#ffffff', 0, 0, 0, 14), C(.125, .125, .04, '#ff8fc0', 0, .14, 0, 14), sign('HIP', .16, .08, { bg: '#ff8fc0', c: '#fff', font: 'InterX', d: .004 }, 0, .1, .122)), [0, 0, .1, 0, 0, 0]).at(0, -6, 0); const cnt = s.prop('cnt', lab(s, c => c.on('many') ? '41' : c.n('sg') + '', .9, .5, -1.9, 2.95, -1.0, 0, { bg: '#1b1626', c: '#ffb03a', font: 'Mono' })); s.add(cnt); const qx = bg(s, 'hip', 7, i => [1.55 + i * .5, .5 + (i % 2) * .2, -80, ['', 'phone'][i % 2]]);
    s.cam('pil', [-1.6, 1.8, 4.6], [-1.6, 1.2, -.4], 46); s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.4, -.4], fov: 44 };
    return (t, c) => { s.now = t; const n = c.on('many') ? 41 : c.n('sg') * 2; px.forEach((q, i) => { q.m.visible = i < n; const k = c.on('many') ? cl((c.cue('many') - i * .02) / .25) : 1; q.m.position.set(q.x, q.y + (1 - k) * 2, q.z); }); so.visible = ct.visible = c.on('sof'); cnt.visible = c.n('sg') > 0 || c.on('many'); qx.forEach(e => e.visible = vis(c, 'que', 'noque')); vn.visible = !vis(c, 'que', 'noque'); };
  },
  shots: `
1 wide push | lee:bored+pocket, van:at>9/-9 | #gull:.2
.@hoodie cu lee crash | lee:proud+hips | #sting:.4
.@van wide crash | lee:sus+look>van, van:at>.8/.35/-30+flat | #squeak ; #engine:.5
2 cu van crash | van:flat+hold=pad | #ding
3 cu lee crash | lee:sus+shrug | #tick
4 cu van crash | van:happy+offer+hold=pad | !sg ; #stamp ; #scrib
5 wide crash | lee:shock+hold, van:happy+wave | #clock
6 cu van crash | van:flat+hold=pad | #ding
7 cu lee | lee:nerv+stop | #scratch
8 cu van crash | van:happy+offer+hold=pad | !sg ; #stamp
9 cam pil crash | lee:cry+headhold, van:at>9/-9 | !many ; #count ; #thud ; !sof@sofa ; #thud@sofa ; #squeak@cat
10 cu lady crash | lady:at>.7/.6/-30+happy+wave | #bell
11 cu lee crash | lee:sus+chin | #badum
12 wide crash | lee:focus+pointcam, lady:happy | !que ; #tick
.@Hip cu lee crash | lee:proud+present+hold=tub | #ding
.@Nobody wide y12 | lee:smug+dust, lady:love+clap | #whoosh
13 cu pol crash | pol:at>.75/.5/-30+sus+hips, lady:at>9/-9 | !noque ; #siren:.4
14 cu lee crash | lee:cry+bothup | #boom
15 cu pol crash | pol:flat+pointcam | #badum
16 cam pil crash | lee:sad+droop, pol:at>9/-9 | #sad:.5
.@But cu lee push | lee:worry+chin | #clock
17 cu van crash | van:at>.8/.35/-30+flat+hold=pad | #ding ; #riser
18 cu lee crash | lee:focus+stop | #boom
19 two lee,van push | lee:proud+hips, van:shock+gasp | #cheer:.5
`,
};
const W6 = {
  601: { ben: { torso: [() => fband('QRT', { h: .24 })], head: [] } },
  602: { raf: { torso: [() => fband('D. E. SHAW')], head: [() => fcap('D. E. SHAW')] } },
  603: { dev: { torso: [() => fband('TWO SIGMA', { h: .24 })] } },
  604: { theo: { torso: [() => fband('JUMP', { h: .24 })], head: [() => fcap('JUMP')] } },
  605: { jay: { torso: [() => fband('FIVE RINGS', { h: .24 })] } },
  606: { luke: { torso: [() => fband('MAN GROUP', { h: .24 })], head: [() => fbobble('MAN GROUP')] } },
  607: { gil: { torso: [() => fband('G-RESEARCH')], head: [() => fcap('G-RESEARCH')] } },
  608: { al: { torso: [() => fband('XTX', { h: .26 })] } },
  609: { pip: { torso: [() => fband('MAKO', { h: .26 })], head: [() => fcap('MAKO')] } },
  610: { ash: { torso: [() => fband('CITADEL', { h: .24 })], head: [() => fcap('CITADEL')] } },
  611: { oz: { torso: [() => fband('FLOW TRADERS', { h: .24, tx: 'FLOW\nTRADERS' })], head: [() => fcap('FLOW TRADERS', 'FLOW')] } },
  612: { lee: { torso: [() => fband('JANE STREET', { h: .26, tx: 'JANE\nSTREET' })], head: [() => fbobble('JANE STREET')] } },
};
wear(D6, Object.fromEntries(Object.entries(W6).filter(([k]) => D6[k])));
export default D6;
