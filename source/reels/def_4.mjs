import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const max0 = x => Math.max(0, x);
// a pull-up banner with a firm's name in plain letters
const popup = (tx, bg, c, x, z, ry = 0, sub = 'HIRING', font = 'InterX') => G(R(.95, .06, .3, '#5a5f6e', 0, 0, 0, .02), R(.9, 2.1, .03, bg, 0, .05, 0, .01), texq(.8, 1.9, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); block(g, tx, w * .04, h * .08, w * .92, h * .24, { font, c }); g.fillStyle = c; g.fillRect(w * .1, h * .36, w * .8, h * .008); block(g, sub, w * .08, h * .42, w * .84, h * .3, { font: 'InterB', c }); U.logo(g, w * .5, h * .9, w * .13, { al: 'center', c1: c, c2: c, m: c }); }, 0, 1.1, .02, 0, { res: 420 })).at(x, 0, z).ry(ry);
const bln = (x, y, z, c, r = .2) => G(S(r, c, 0, 0, 0, 2).sc(1, 1.15, 1), C(.02, .035, .04, c, 0, -r * 1.2, 0, 6), rod([0, -r * 1.2, 0], [.03, -r * 1.2 - .7, 0], .004, '#fff')).at(x, y, z);
const D4 = {};
const tag5 = (tx = '5%', w = .3, bg = '#ffd23f', c = '#1b1626') => G(sign(tx, w, w * .5, { bg, c, font: 'InterX', d: .012 }), S(.018, '#ffffff', -w * .4, 0, .012, 0));
const party = (s, x, { f, w, w2, sk = '#f4ead8', cs = ['#ffd23f', '#ff8fc0', '#5fb0ff'], bun = ['#2f5bff', '#ffffff', '#ffd23f'], d = 7, wd = 9, n = 10, seed = 1, logo = [.2, 3.5] } = {}) => { const bl = N(n, i => bln(x - 2.7 + (i * 1.37 * seed % 5.4), 3.15 + (i % 3) * .27, -1.7 - (i % 3) * .5, cs[i % cs.length])); s.add(PR.room(wd, d, 4.3, { f, w1: w, w2, skirt: sk }).at(x, 0, 0), bunting(x - 3, x + 3, 4.05, -d / 2 + .55, bun), stkLogo(1.25, x + logo[0], logo[1], -d / 2 + .1, 0, { bg: '#2f5bff', glow: 1 }), ...bl); return t => bl.forEach((m, i) => m.rotation.z = .07 * sin(t * 1.5 + i)); };
D4['401'] = {
  mood: 'nightin', title: "She went as a *GCHQ* recruiter. They listen in for a living, so *nobody knows what she's come as.*", hook: false, end: { mode: 'puzzle', who: 'nina,host', arm: ['crossed', 'headhold'] }, stk: { q: 'What comes next? 2, 3, 5, 7, 11...', a: ['12', '13', '14', '15'], i: 1 }, music: 'spy*1.05',
  cast: { nina: ['s2 h:bob/black t:suit/char/white/black l:char g:shades f:black lan:navy/GCHQ lips:red', .6, .5, -30, { to: 'cam' }], host: ['s3 h:crop/brown t:shirt/teal/white l:navy hat:party/yellow f:white', -.7, .5, 40, { to: 'nina' }], a: ['s1 h:slick/blond t:hoodie/orange l:tan f:white hat:cap/green', 19.35, .6, 30, { to: 'cam' }], nan: ['s1 h:bun/grey t:sweater/lilac l:grey f:pink g:shades lash', 40, -.5, 0, { to: 'cam', seat: .5, base: 'sit' }] },
  set(s) {
    const pr = party(s, 0, { f: '#7a5a8a', w: '#3f6f8a', cs: ['#ffd23f', '#5dffd0', '#ff8fc0'] }); s.add(PR.sofa(-1.7, -2.5, { w: 1.9, c: '#e08a4a' }), PR.shelf(2.3, -3.1, { w: 1.2, h: 2.2 }), sign('HAPPY BIRTHDAY STEVE', 2.5, .42, { bg: '#ffd23f', c: '#1b1626', font: 'Anton', d: .02 }, -.1, 2.85, -3.35), PR.table(1.1, .6, .78, '#6b4028', { x: 0, z: -1.0 }), PR.plate(.3).at(0, .79, -1.0), PR.gift(.42, .78, -1.05, { w: .24, h: .2, d: .24, c: '#1f9d55', r: '#ffffff' })); const ck = G(C(.24, .24, .13, '#f7e7b8', 0, 0, 0, 22), C(.25, .25, .04, '#c98a4a', 0, 0, 0, 22), C(.2, .2, .03, '#c8202f', 0, .13, 0, 22)).at(0, .81, -1.0); s.add(ck);
    s.prop('gft', G(PR.gift(0, 0, 0, { w: .34, h: .28, d: .34, c: '#1f9d55', r: '#ffffff' }), sign('GARAGE £4', .3, .1, { bg: '#fff', c: '#e0383e', font: 'InterX', d: .01 }, .05, .06, .19)), [0, .1, .12, 0, 0, 0]).at(0, -6, 0);
    s.add(PR.room(6, 5, 4, { f: '#5a6a7a', w1: '#c8a45a', skirt: '#ffffff' }).at(20, 0, 0), PR.door(20.35, 0, -2.4, 0, { c: '#2f6f86', w: 1.1, h: 2.3 }), stkLogo(1.0, 18.5, 3.1, -2.4, 0, { bg: '#2f5bff' }), PR.plant(21.8, -1.9, { h: 1.2 })); const code = s.prop('cod', G(R(1.0, .5, .04, '#fffdf4', 0, -.25, 0, .02), ...[-.3, 0].map(x => poly([[-.12, -.12], [.12, -.12], [0, .12]], .02, '#2f5bff', x, 0, .03)), S(.1, '#ffd23f', .3, 0, .02, 2).sc(.85, 1.15, .3))).at(20.35, 2.75, -2.3); s.add(code);
    s.add(PR.room(6, 5, 4, { f: '#7a5a8a', w1: '#3f6f8a', skirt: '#f4ead8' }).at(40, 0, 0), PR.armchair(40, -.6, { c: '#8a3b5f' }), PR.lampF(41.1, -1.2, { c: '#ffd23f' }), stkPoster('SAY\nNOTHING.', .8, 1.0, 38.7, 2.7, -2.4), stkLogo(1.0, 40.2, 3.1, -2.4, 0, { bg: '#2f5bff' })); s.prop('tea', PR.mug(0, -.05, 0, { c: '#ffffff', tx: '1989' }), [0, .05, .07, 0, 0, 0]).at(0, -6, 0);
    s.cam('tol', [20.1, 1.9, 4.2], [20.1, 1.85, 0], 46); s.cam('tab', [.15, 1.7, 1.6], [.05, .95, -1.0], 38); s.cam('nn', [40.2, 1.6, 4.0], [40, 1.35, 0], 42); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; pr(t); ck.visible = !c.on('off'); };
  }, hold0: { nan: 'tea' },
  shots: `
1 wide push | nina:flat+behind, host:happy+wave | #ding
.@They're cu nina crash | nina:sus+ears | #beep ; #sting
.@So wide crash | host:sus+chin, nina:flat+pocket | #scratch
2 cu host crash | host:sus+point | #tick
3 cu nina crash | nina:flat+stop | #thud
4 cu host | host:think+chin | #heart
5 cu nina crash | nina:flat+crossed | #badum
6 wide | nina:smug+point, host:happy+rest | pop:YOUR NAME~yellow~320~150@name ; #beep@name
.@dog's cu host crash | host:shock+gasp | #bark ; #sting
.@Steve's ins gft crash | host:cringe+show+hold=gft | #cash ; #wrong@garage
7 cu host crash | host:shock+drop+surrender | #heart
8 cu nina crash | nina:smug+call | #ring ; #sting@phone
9 cam tol crash | a:sus+chin | #slide ; #ding
.@code ins cod crash | - | #beep ; #spark
10 cu a crash | a:sweat+pointup | #tick
11 cu nina crash | nina:flat+cross | #wrong ; #badum
12 wide crash | host:happy+cheer, nina:flat+pocket | #clock
.@second wide | host:shock | black^1.1 ; #thud ; #vault
.@back wide crash | nina:at>9/-9, host:shock+headhold | !off ; #sting
.@So's cam tab crash | - | #wah ; #boom
13 cu host | host:sus+shrug | #wind
.@Except cam nn crash | nan:smug+sip | #spark
.@She's cu nan crash | nan:evil+hush | #boom ; #sting
14 cam nn push | nan:smug+sip | #ding
`.replace('nan:evil+hush', 'nan:evil+pointcam'),
};
D4['402'] = {
  mood: 'warm', title: "He went as an *Amazon* recruiter. He'll arrive some time between 8am and 10pm, so *check with your neighbour.*", hook: false, end: { mode: 'streak', who: 'omar,host', arm: ['give', 'headhold'] }, stk: { from: 1, to: 42 }, music: 'funk',
  cast: { omar: ['s4 h:buzz/black t:puffer/char/orange l:navy hat:cap/char/AMAZON lan:orange/AMAZON beard:black', 20.35, .6, -15, { to: 'cam' }], host: ['s1 h:quiff/ginger t:shirt/sky/white l:tan hat:party/pink', -.55, .55, 25, { to: 'cam' }], a: ['s6 h:pigtails/black t:dress/yellow l:yellow hat:party/teal lash', .75, .2, -25, { to: 'host' }] },
  set(s) {
    const pr = party(s, 0, { f: '#c98a5a', w: '#8fc8b0', cs: ['#ff8a3a', '#ffffff', '#2f5bff'], bun: ['#ff8a3a', '#2f5bff', '#ffffff'], logo: [-.9, 3.4] }); const ck = G(PR.cake(.3, .28, { n: 2, candle: 1 })).at(0, .79, -1.1); const b1 = G(R(.8, .62, .7, '#c8955a', 0, 0, 0, .02), B(.81, .02, .16, '#e8c68a', 0, .61, 0), sign('CAKE', .34, .16, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .01 }, 0, .32, .36)).at(0, .79, -1.1), b2 = G(R(1.5, 1.25, 1.1, '#b9854c', 0, 0, 0, .02), B(1.51, .02, .24, '#e8c68a', 0, 1.24, 0), sign('CAKE\n(BOX 2 OF 2)', .7, .34, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .01 }, 0, .72, .56)).at(0, .79, -1.1); const pz = N(2, i => G(R(.62, .07, .62, '#e8d5b0', 0, 0, 0, .01), texq(.5, .2, (g, w, h) => block(g, 'PIZZA', 0, 0, w, h, { font: 'Anton', c: '#c8202f' }), 0, .075, 0, 0, { cut: true }).rx(-PI / 2)).at(-.36 + i * .72, .79, -1.05)); s.add(PR.table(1.8, .8, .78, '#6b4028', { x: 0, z: -1.1 }), ck, b1, b2, ...pz);
    const cr = N(12, i => s.extra(randSpec(rng('am' + i)), -2.3 + (i % 6) * .92, -1.9 - (i / 6 | 0) * .7, 0, { act: 'talk' })); const rd = N(6, i => { const e = s.extra(randSpec(rng('rd' + i)), 40 - 1.5 + (i % 3) * 1.5, -.9 - (i / 3 | 0) * 1.0, 0, { sit: .46 }); s.add(PR.chair(40 - 1.5 + (i % 3) * 1.5, -.95 - (i / 3 | 0) * 1.0, { c: '#5a7a9a' }), PR.paper('lines', {}, 40 - 1.5 + (i % 3) * 1.5, 1.0, -.45 - (i / 3 | 0) * 1.0, .32, .44).rx(-.5)); return e; }); s.add(PR.room(7, 6, 4.2, { f: '#c98a5a', w1: '#8fc8b0', skirt: '#f4ead8' }).at(40, 0, 0), sign('SPEECH.\nPAGE 4 OF 6', 1.5, .62, { bg: '#fffdf4', c: '#1b1626', font: 'InterX' }, 40, 3.05, -2.85), stkLogo(1.0, 41.8, 2.6, -2.88, 0, { bg: '#2f5bff' }));
    s.add(PR.room(6, 5, 4, { f: '#8a6a5a', w1: '#d8a0a8', skirt: '#ffffff' }).at(20, 0, 0), PR.door(18.6, 0, -2.4, 0, { c: '#3f8f5a' }), sign('NUMBER 14', .8, .22, { bg: '#1b1626', c: '#fff', font: 'InterX' }, 20.4, 2.8, -2.4), PR.shelf(21.5, -2.2, { w: 1.0, h: 1.6 }), stkLogo(1.0, 20.4, 3.3, -2.4, 0, { bg: '#2f5bff' })); s.extra('s2 h:bun/grey t:robe/pink l:pink f:pink', 19.45, .35, 25, { act: 'talk' }); const lbl = sign('OMAR\nFRAGILE', .42, .26, { bg: '#ffffff', c: '#e0383e', font: 'InterX', d: .012 }); s.add(lbl);
    s.prop('crd', G(R(.95, .66, .02, '#ffffff', 0, -.33, 0, .02), texq(.88, .6, (g, w, h) => { block(g, 'SORRY WE MISSED YOU', w * .04, h * .06, w * .92, h * .2, { font: 'InterX', c: '#ff7a1a' }); block(g, 'Your cake is: somewhere safe', w * .04, h * .38, w * .92, h * .18, { font: 'InterB', c: '#1b1626' }); U.logo(g, w * .5, h * .82, w * .1, { al: 'center', c1: '#2f5bff', c2: '#2f5bff', m: '#2f5bff' }); }, 0, 0, .014, 0, { res: 520 }))).at(80, 1.5, 0); s.add(s.p.crd, PR.wall(6, 5, '#c98a5a', 80, -1.2));
    s.add(PR.floor(14, 9, '#7a828f').at(60, 0, 0), PR.wall(9, 6, '#b5653a', 60, -2.2), PR.win(61.9, 2.4, -2.1, 0, { w: 1.2, h: 1.1 }), stkPoster('NO\nCAKE', .8, 1.0, 58.4, 2.9, -2.1), stkLogo(1.1, 60.1, 3.2, -2.1, 0, { bg: '#2f5bff' })); const bn = G(R(.86, 1.15, .8, '#2f7d3e', 0, .12, 0, .05), R(.9, .08, .3, '#25652f', 0, 1.26, -.42, .03).rx(-1.0), ...[-1, 1].map(q => C(.12, .12, .08, '#1b1626', q * .36, .12, -.36, 12).rz(PI / 2))).at(60, 0, -.7); s.add(bn, PR.cake(.3, .28, { n: 2, candle: 1 }).at(60, 1.16, -.7).rz(.25)); s.mark('bn', 58.9, .1, 45); s.mark('in', .75, .55, -25);
    s.cam('nb', [20, 1.8, 4.6], [20, 1.65, 0], 44); s.cam('tab', [.1, 1.95, 2.0], [0, 1.25, -1.1], 46); s.cam('rd', [40, 1.95, 5.2], [40, 1.6, -.8], 46); s.cam('bin', [59.8, 1.75, 4.4], [59.8, 1.35, -.4], 44); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; pr(t); cr.forEach((e, i) => e.visible = !c.on('go22') || i > 99); pz.forEach(m => m.visible = !c.on('bx1')); ck.visible = !c.on('bx1'); b1.visible = c.on('bx1') && !c.on('bx2'); b2.visible = c.on('bx2') && !c.on('gone'); const o = s.P.omar.root.position; lbl.visible = !c.on('go22') && o.x > 10; lbl.position.set(o.x, 1.12, o.z + .26); };
  },
  shots: `
1 wide push | host:sus+look>left, a:bored+cross | #ding
.@He cu host crash | host:sus+call | box:8am to 10pm~white~330 ; #clock
2 cu host crash | host:worry+call | #ring
3 cam nb crash | omar:happy+wave | #bell ; #badum@neighbour
4 cam tab crash | host:at>9/-9, a:at>9/-9 | #ding@two ; #thud@big
5 cu omar crash | omar:at>in+sus+fingers | #tick
6 wide crash | omar:evil+pointL, host:at>-.55/.55/25+shock | #whistle
.@home wide crash | host:sad+wave, omar:proud+dust | !go22 ; #whoosh ; #door
7 cu omar crash | omar:flat+stop | #scratch
.@reads cu host crash | host:worry+write | #paper
.@So cam rd crash | - | #wah
8 cam rd push | - | #clock ; #paper@Page
9 cu a crash | a:at>.75/.2/-25+bored+pray, omar:at>9/-9 | #heart
10 cu omar crash | omar:at>in+flat+pointup, a:at>9/-9 | #badum
11 cam tab crash | omar:at>9/-9, a:at>9/-9, host:at>9/-9 | #scratch ; !bx1@box ; #paper@box
.@He's cam tab crash | - | !bx2 ; #paper ; #thud@bigger
.@Then cam tab crash | - | !gone ; #whoosh ; #wind
12 cu host crash | host:at>-.55/.55/25+shock+gasp | #heart
13 ins crd crash | - | #paper ; #sting@safe
14 cam bin crash | host:at>bn+shock+headhold | #crash ; #wah
15 cam bin push | host:cry+headhold | #ding
`,
};
D4['403'] = {
  mood: 'warm', title: "She went as a *Google* recruiter. They're known for lots of interviews, so *it takes four rounds to get in the door.*", hook: false, end: { mode: 'hire', who: 'a,lena', arm: ['offer', 'thumbs'] }, stk: { q: 'Why do you want to come to this party?' }, music: 'quirky',
  cast: { lena: ['s2 h:curly/ginger t:hoodie/white l:jean f:green lan:royal/GOOGLE g'.replace('l:jean', 'l:navy'), .62, .1, -20, { to: 'a' }], a: ['s4 h:side/black t:shirt/pink/white l:tan f:brown', -.62, .75, 35, { to: 'lena' }], b: ['s3 h:mop/blond t:tee/orange l:navy f:white hat:party/teal', 40.0, .7, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(16, 10, '#6f9a5a'), B(3, .06, 5, '#c8b8a0', 0, 0, 1.4), PR.wall(12, 6, '#b5523a', 0, -1.6), PR.door(0, 0, -1.5, 0, { c: '#2f5bff', w: 1.2, h: 2.4 }), ...[-2.0, 2.0].map(x => PR.win(x, 2.0, -1.5, 0, { w: 1.1, h: 1.2, night: 0 })), stkLogo(1.3, 0, 3.4, -1.5, 0, { bg: '#2f5bff', glow: 1 }), PR.tree(-2.7, -.5, { h: 1.3 }), PR.tree(2.7, -.5, { h: 1.3 })); const bl = N(6, i => bln(-1.1 + (i % 2) * 2.2 + (i % 3) * .1, 2.3 + (i % 3) * .3, -1.2, ['#e0383e', '#ffd23f', '#1f9d55', '#5fb0ff'][i % 4])); s.add(...bl); const old = N(2, i => bln(-1.0 + i * 2.0, .35, -1.0, ['#e0383e', '#ffd23f'][i], .13)); s.add(...old); const rnd = s.prop('rnd', lab(s, c => c.on('late') ? 'PARTY: OVER' : c.on('r4') ? 'ROUND 4 OF 4' : c.on('r3') ? 'ROUND 3 OF 4' : c.on('r2') ? 'ROUND 2 OF 4' : 'ROUND 1 OF 4', 1.5, .34, 0, 2.8, -1.4, 0, { bg: '#ffffff', c: '#1f9d55' })); s.add(rnd);
    const qu = () => G(C(.2, .16, .07, '#c98a4a', 0, 0, 0, 20), C(.17, .17, .02, '#f2d06b', 0, .065, 0, 20), ...N(4, i => S(.025, '#1f9d55', cos(i * 1.7) * .1, .085, sin(i * 1.7) * .1, 0))); s.prop('qui', qu(), [0, .07, .12, 0, 0, 0]).at(0, -6, 0); s.prop('qu2', G(qu(), sign('KEITH', .24, .1, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .01 }, 0, .14, .12), ...N(5, i => S(.03, '#6fae5a', cos(i * 1.3) * .12, .09, sin(i * 1.3) * .12, 0))), [0, .07, .12, 0, 0, 0]).at(0, -6, 0);
    s.add(PR.room(7, 6, 4.2, { f: '#a5a0b8', w1: '#ffd98a', skirt: '#ffffff' }).at(20, 0, 0), stkLogo(1.1, 20, 3.5, -2.9, 0, { bg: '#2f5bff' }), ...N(3, i => PR.shelf(18.2 + i * 1.8, -2.6, { w: 1.6, h: 2.6, n: 6, pal: ['#e0383e', '#ffd23f', '#1f9d55', '#5fb0ff', '#ff8fc0'] })), B(3.6, .9, .7, '#f4f1ec', 20, 0, -.5), ...N(14, i => PR.doughnut(.13, ['#e58aa8', '#8fd0ff', '#ffe08a'][i % 3]).at(18.5 + (i % 7) * .5, .92 + (i / 7 | 0) * .09, -.55 + (i / 7 | 0) * .12))); N(6, i => s.extra(randSpec(rng('gk' + i)), 18.4 + i * .64, .35 + (i % 2) * .3, 180 + (i % 3 - 1) * 30, { act: 'eat' }));
    s.add(PR.room(7, 8, 5, { f: '#c98a5a', w1: '#b8d8f0', skirt: '#ffffff' }).at(40, 0, -1), stkPoster('MIND THE\nSLIDE', .8, 1.0, 38.3, 2.9, -4.85), stkLogo(1.1, 41.7, 3.2, -4.85, 0, { bg: '#2f5bff' })); const sl = G(...N(9, i => B(1.4, .3, .42, '#d9b88a', 0, i * .3, -i * .4))).at(40, 0, -1.0); const sd = tube([[40, 3.0, -4.3], [40, 2.6, -3.9], [40, 1.0, -1.7], [40, .4, -.7], [40, .3, .1]], .5, '#ffd23f').sc(1, 1, 1); s.add(sl, sd);
    s.add(PR.room(8, 6, 4.2, { f: '#7a6a8a', w1: '#c8d8a8', skirt: '#ffffff' }).at(60, 0, 0), stkLogo(1.1, 60, 3.5, -2.9, 0, { bg: '#2f5bff' }), B(3.4, .08, .8, '#8a5a34', 60, .76, .1), ...[-1.4, 1.4].map(q => B(.1, .76, .7, '#6b4426', 60 + q, 0, .1))); const pn = [['s1 h:crop/brown t:shirt/teal/white l:navy hat:party/yellow', -1.05, 'HOST'], ['s1 h:curly/grey t:sweater/pink l:navy g lash', 0, "HOST'S MUM"], ['s2 h:bald t:sweater/grey l:grey mo:grey', 1.05, 'PHIL']].map(([sp, x, n]) => { s.extra(sp, 60 + x, -.5, 0, { sit: .5 }); const g = sign(n, .8, .2, { bg: '#fff', c: '#1b1626', font: 'InterX' }, 60 + x, .98, .4); s.add(PR.chair(60 + x, -.55, { c: '#5a7a9a' }), g); return g; });
    s.mark('ph', 60, 2.0, 180); s.cam('pnl', [60, 1.75, 4.9], [60, 1.35, 0], 44); s.cam('phl', [61.05, 1.5, 2.2], [61.05, 1.35, -.4], 38); s.cam('kit', [20, 1.9, 4.8], [20, 1.5, 0], 46); s.cam('sld', [40, 1.7, 5.0], [40, 1.5, -.5], 46); s.cams.wide = { eye: [0, 1.8, 5.7], look: [0, 1.7, -.3], fov: 42 };
    return (t, c) => { s.now = t; bl.forEach((m, i) => { m.visible = !c.on('late'); m.rotation.z = .08 * sin(t * 1.4 + i); }); old.forEach(m => m.visible = c.on('late')); const q = c.cue('whee'); if (q >= 0) { const k = cl(q / .8); const r = s.P.b.root; r.position.set(40, lerp(2.3, .25, k), lerp(-3.4, .5, k)); r.rotation.x = -.5 * (1 - k); } };
  }, hold0: { a: 'qui' },
  shots: `
1 wide push | lena:smile+write, a:happy+show+hold=qui | #ding
.@So cu lena crash | lena:proud+fingers | #level ; #thud@door
2 cu a crash | a:happy+show+hold=qui | #bell
3 cu lena crash | lena:star+thumbs | !r2 ; #ding
4 cam pnl crash | a:at>ph+focus+drop | #tick ; #ding@mum
.@Round#3 cam phl crash | a:at>9/-9 | !r4 ; #sting ; #wah@Phil
5 cam kit crash | - | #pop ; #chew
.@Nobody's cam kit crash | - | #chew ; #clock
6 cu b crash | b:star+pointL | #boing
7 cu lena crash | lena:flat+no | #scratch
8 cam sld crash | b:sit=.46+laugh+bothup | !whee ; #slidedown ; #splat
9 wide crash | a:at>-.62/.75/35+nerv+show+hold=qui | #heart
10 cu lena crash | lena:smile+heart | #spark
.@We#2 cu lena crash | lena:flat+present | #wrong ; #badum
11 wide crash | lena:rest, a:sad+droop | !late ; #wind ; #clock ; #rewind
12 cu lena crash | lena:happy+cheer | #fanfare
13 cu a crash | a:flat+show+hold=qu2 | #scratch
14 cu a push | a:sad+show+hold=qu2 | #chew
.@It's cu a crash | a:love+show+hold=qu2 | #heart ; #badum
15 wide push | a:happy+wave, lena:happy+thumbs | #ding
`,
};
D4['404'] = {
  mood: 'warm', title: "He went as a *BCG* recruiter. They're famous for sorting things into four boxes, and *one of them is called Dogs.*", hook: false, end: { mode: 'market', who: 'theo,a', arm: ['present', 'droop'] }, stk: { q: 'Price of one party guest, in crisps', b: 12, k: 15 }, music: 'swingx'.replace('swingx', 'bossa'),
  cast: { theo: ['s1 h:side/brown t:suit/green/white/green l:green lan:green/BCG g f:brown', .85, .7, -30, { to: 'cam' }], a: ['s4 h:mop/black t:sweater/orange l:navy f:white hat:party/ylw'.replace('/ylw', '/pink'), 20.62, .35, 0, { to: 'cam' }], host: ['s5 h:bun/black t:dress/purple l:purple lash ear:gold', -.8, .5, 30, { to: 'theo' }] },
  set(s) {
    const pr = party(s, 0, { f: '#d8b48a', w: '#e07a6a', cs: ['#1f9d55', '#ffffff', '#ffd23f'], bun: ['#1f9d55', '#ffffff', '#2f5bff'] }); s.add(PR.sofa(-1.6, -2.7, { w: 1.8, c: '#5a7ac8' }), PR.lampF(2.6, -2.6, { c: '#ffd23f' }));
    s.add(PR.room(8, 8, 5, { f: '#d8b48a', w1: '#e07a6a', skirt: '#f4ead8' }).at(20, 0, 0), stkLogo(1.2, 20, 3.9, -3.88, 0, { bg: '#2f5bff', glow: 1 }), ...[-1.5, 0, 1.5].map(q => B(.09, .012, 3.6, '#1f7a45', 20 + q, .002, -.4)), ...[-2.2, -.4, 1.4].map(q => B(3.1, .012, .09, '#1f7a45', 20, .002, q))); const nm = [['STARS', -.75, -2.05, '#ffd23f'], ['?', .75, -2.05, '#8a5ad0'], ['CASH COWS', -.75, 1.2, '#1f9d55'], ['DOGS', .75, 1.2, '#e0383e']]; s.add(...nm.map(([t, x, z, c]) => { const g = sign(t, 1.2, .3, { bg: c, c: t === 'STARS' ? '#1b1626' : '#ffffff', font: 'InterX', d: .02 }); g.position.set(20 + x, z < 0 ? .16 : .03, z); g.rotation.x = z < 0 ? 0 : -1.25; return g; }));
    s.extra('s6 h:pony/blond t:dress/teal l:black lash', 19.25, -1.35, 0, { act: 'cheer' }); const cow = s.extra('s3 h:curly/red t:shirt/red/white l:navy', 19.25, .35, 0, { act: 'talk' }); const btl = G(C(.05, .06, .3, '#2f5a3e', 0, 0, 0, 12), C(.02, .02, .12, '#2f5a3e', 0, .3, 0, 8)).at(19.58, .95, .55); s.add(btl); s.extra('s1 h:flat/grey t:tee/khaki l:brown g'.replace('khaki', 'olive'), 20.75, -1.35, 0, {}); const dg = PR.dog({ c: '#c98a4a', c2: '#f6ead6', col: '#2f5bff', flop: 1 }); s.add(dg); const lan = G(sign('STAR', .2, .12, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .01 })); dg.add(lan); lan.position.set(0, .42, .42); const mic = G(C(.025, .03, 1.0, '#8a90a0', 0, 0, 0, 8), S(.07, '#23252f', 0, 1.05, 0, 1)).at(19.25, 0, .02 - .75); s.add(mic);
    s.prop('crs', G(R(.3, .4, .12, '#1f9d55', 0, -.2, 0, .05), texq(.24, .16, (g, w, h) => block(g, 'CRISPS', 0, 0, w, h, { font: 'InterX', c: '#ffd23f' }), 0, 0, .065, 0, { cut: true })), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); s.prop('bil', held('BILL:\n£900,000', .5, .56, { font: 'InterX', c: '#e0383e' }), GP).at(0, -6, 0); s.mark('st', 19.2, 1.75, 150); s.mark('hd', -.8, .5, 30);
    s.cam('flr', [20, 4.3, 5.2], [20, .7, -.4], 42); s.cam('str', [19.3, 1.6, 2.6], [19.3, 1.2, -1.2], 42); s.cam('cow', [19.3, 1.7, 3.2], [19.3, 1.4, .3], 40); s.cam('qst', [20.75, 1.7, 1.4], [20.75, 1.5, -1.3], 40); s.cam('dgs', [20.65, 1.35, 3.6], [20.65, .95, .3], 46); s.cam('sng', [19.5, .95, 1.3], [19.3, .72, -1.0], 40); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; pr(t); const u = c.cue('up'), k = u < 0 ? 0 : eio(cl(u / .9)); dg.position.set(lerp(21.05, 19.25, k), .05 * abs(sin(t * 7)) * (k > 0 && k < 1 ? 1 : .25), lerp(.45, -1.0, k)); dg.rotation.y = k > 0 && k < 1 ? -2.2 : 0; cow.visible = btl.visible = !vis(c, 'sta', 'cow') && !c.on('lan'); lan.visible = c.on('lan'); mic.visible = c.on('lan'); };
  }, hold0: { theo: 'bil' },
  shots: `
1 wide push | theo:proud+hips+drop, host:happy+wave | #ding
.@They're cu theo crash | theo:smug+fingers | #thud
.@So cam flr crash | - | #slide ; #ding@floor
2 cu theo crash | theo:evil+bothup+drop | #sting
3 cam str crash | a:at>9/-9 | !sta ; #spark ; #cheer:.4
.@Box#2 cam cow crash | - | !cow ; #cash ; #ding@wine
4 cam qst crash | - | #scratch ; #tick
.@Nobody cam qst crash | - | #wind ; #badum
5 cu a crash | a:at>20.62/.35/0+sus+shrug | #tick
6 cu theo crash | theo:flat+pointcam+drop | #boom
7 cam dgs crash | a:flat+pointL | #bark ; #wah
8 cam dgs push | a:sad+droop | #thud
9 cu theo crash | theo:flat+stop+drop | #tick ; #sting@stop
10 cam dgs crash | theo:at>19.9/1.5/90+smug+show+hold=crs, a:cry+reach | #paper ; #wah
11 cam flr crash | theo:at>9/-9, a:shock+point | !up ; #bark ; #whoosh
12 cu theo crash | theo:at>.85/.7/-30+star+heart+drop | #spark
13 cam sng crash | - | !lan ; #fanfare ; #bark
.@microphone cam sng crash | - | #cheer ; #bark ; #ding@lanyard
14 cu host crash | host:sus+hips | #scratch
15 cu theo crash | theo:smug+show+hold=bil | #cash ; #boom@bill
16 wide push | theo:smug+show+hold=bil, host:shock+headhold | #ding
`,
};
D4['405'] = {
  mood: 'day', title: "She went as a *BlackRock* recruiter. They own a little slice of nearly everything, *including your hat.*", hook: false, end: { mode: 'prob', who: 'vera,a', arm: ['proud', 'headhold'].map((x, i) => i ? x : 'crossed') }, stk: { from: 1, to: 20 }, music: 'funk*.95',
  cast: { vera: ['s1 h:slick/black t:suit/black/white/black l:black f:black lan:black/BLACKROCK lash ear:gold', .65, .55, -30, { to: 'a' }], a: ['s3 h:curtain/brown t:shirt/yellow/white l:navy hat:bowler/purple f:brown', -.68, .55, 38, { to: 'vera' }], b: ['s6 h:locs/black t:dress/orange l:orange lash hat:party/lime', 9, .5, 30, { to: 'vera' }], host: ['s2 h:quiff/red t:suit/teal/white/pink l:teal hat:party/yellow', 9, .5, 30, { to: 'vera' }] },
  set(s) {
    const pr = party(s, 0, { f: '#e8e0d0', w: '#f0a8a0', cs: ['#1b1626', '#ffffff', '#ffd23f'], bun: ['#1b1626', '#ffd23f', '#2f5bff'], sk: '#ffffff', logo: [-1.2, 3.4] }); const ck = PR.cake(.34, .3, { n: 2, candle: 1 }).at(-.35, .79, -1.5); s.add(PR.sofa(-1.75, -2.7, { w: 1.7, c: '#3f8f86' }), PR.table(1.4, .7, .78, '#8a5a34', { x: 0, z: -1.5 }), ck); const bowl = G(C(.28, .2, .22, '#cfe6ff@.55', 0, 0, 0, 18, { ds: true }), C(.25, .19, .16, '#e0383e', 0, .02, 0, 18)); s.add(bowl); const pud = N(5, i => C(.32 + i * .06, .32 + i * .06, .012, '#e0383e', .1 + (i - 2) * .22, .002 + i * .001, -.55 + (i % 2) * .2, 20)); s.add(...pud); const kar = G(R(.7, 1.1, .5, '#5a3ad0', 0, .3, 0, .06), ...[[-.28, -.18], [.28, -.18], [-.28, .18], [.28, .18]].map(([x, z]) => C(.04, .04, .32, '#c9ccd4', x, 0, z, 8)), texq(.56, .3, (g, w, h) => block(g, 'KARAOKE', 0, 0, w, h, { font: 'Anton', c: '#ffd23f' }), 0, 1.15, .255, 0, { cut: true, glow: 1 })).at(1.95, 0, -2.2); s.add(kar);
    const tg = [tag5('5% VERA').at(-.35, 1.05, -1.18), tag5('5% VERA', .42).at(-1.75, .62, -2.24), tag5('1 LEG. VERA', .42).at(1.67, .2, -1.9)]; s.add(...tg); const ht = tag5('5%', .24); s.add(ht); const cr = mob(s, 1, { x0: -2.4, x1: 2.5, z0: -2.1, n: 6 }); s.mark('ha', -.68, .55, 38);
    const lt = s.prop('lot', G(C(.1, .1, .02, '#ffd98a', -.32, 0, 0, 12).rx(PI / 2), G(S(.16, '#ff8fc0', 0, 0, 0, 2).sc(.55, 1.1, 1)).at(0, 0, 0), sign('A BIT\nOF GARY', .34, .24, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .012 }, .36, 0, 0))).at(60, 1.5, .2); s.add(PR.room(6, 5, 4, { f: '#4a4e60', w1: '#5a6a8a' }).at(60, 0, -.6), lt, stkLogo(1.1, 60, 3.0, -3.0, 0, { bg: '#2f5bff' }));
    s.cam('tab', [-.1, 1.65, 1.0], [-.2, 1.0, -1.5], 44); s.cam('sof', [-1.5, 1.4, .8], [-1.7, .75, -2.5], 42); s.cam('kar', [1.7, 1.2, .7], [1.8, .85, -2.2], 46); s.cam('pun', [.1, 2.5, 2.6], [.1, .3, -.7], 46); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; pr(t); const p = c.cue('pch'); bowl.position.set(p < 0 ? .3 : .3 + .1 * cl(p / .25), p < 0 ? .79 : Math.max(.12, .79 - p * p * 5), p < 0 ? -1.5 : lerp(-1.5, -.8, cl(p / .35))); bowl.rotation.x = p < 0 ? 0 : 1.7 * cl(p / .3); pud.forEach((m, i) => { m.visible = p > .3; m.scale.setScalar(.2 + .8 * eo(cl((p - .3 - i * .05) / .5))); }); tg.forEach(m => m.visible = c.on('own')); const h = s.P.a.head; const w = wpos(h); ht.visible = c.on('hat') && w.x > -3; ht.position.set(w.x + .16, w.y + .34, w.z + .28); ht.rotation.y = .4; };
  },
  shots: `
1 wide push | vera:flat+pocket, a:happy+wave | #ding
.@They cu vera crash | vera:proud+fingers | #cash
.@So wide crash | vera:evil+present, a:sus | #sting@everything
2 cu vera crash | vera:smug+pointcam | #tick
.@Five cu a crash | a:shock+gasp | !hat ; #stamp ; #cash@mine
3 cu a crash | a:sus+headhold | #heart
4 cu vera crash | vera:flat+call | #badum
5 cam tab crash | - | !own ; #stamp
.@slice#2 cam sof crash | - | #stamp
.@one cam kar crash | - | #stamp ; #creak
6 cu b crash | a:at>9/-9, b:at>ha+happy+cheer | #ding
7 cu vera crash | vera:flat+no | #scratch
.@But cu vera crash | vera:smug+count | #cash
8 cam pun crash | b:at>9/-9 | !pch ; #crash ; #splash
.@All cam pun push | - | #splat ; #wah
9 cu host crash | host:at>ha+rage+hips | #boom
10 wide crash | host:rage+point, vera:flat+pocket, crowd:vera | #sting ; #wind
11 cu vera crash | vera:nerv+pinch | #tick ; #badum
12 cu vera crash | vera:proud+count | #ding
.@One ins lot crash | - | #crisp ; #squeak@balloon ; #sting@Gary
13 cu a crash | host:at>9/-9, a:at>ha+shock+gasp2 | #wah
14 wide push | a:sus, vera:smug+cross | #ding
`.replace('#crisp ;', '#pop ;').replace('vera:smug+count', 'vera:smug+fingers').replace('vera:proud+count', 'vera:proud+fingers'),
};
D4['406'] = {
  mood: 'nightin', title: "He went as a *Goldman Sachs* recruiter. Their juniors get Saturdays off, so *he found out what hands are for.*", hook: false, end: { mode: 'streak', who: 'miles,a', arm: ['call', 'eat'].map((x, i) => i ? 'cheer' : x) }, stk: { from: 1, to: 42 }, music: 'lofi*1.15',
  cast: { miles: ['s2 h:slick/brown t:shirt/sky/white/navy l:char lan:navy/GOLDMAN f:black bags', .62, .5, -28, { to: 'cam' }], host: ['s4 h:curly/black t:dress/green l:green lash ear:gold hat:party/pink', -.72, .5, 36, { to: 'miles' }], a: ['s1 h:afro/ginger t:hoodie/purple l:navy hat:party/yellow', 9, .5, 36, { to: 'miles' }] },
  set(s) {
    const pr = party(s, 0, { f: '#6b4a3a', w: '#2f5a6a', cs: ['#ffd23f', '#5fb0ff', '#ff8fc0'], bun: ['#5fb0ff', '#ffffff', '#ffd23f'], logo: [-1.1, 3.5] }); const clk = lab(s, c => c.on('bng') ? 'SUN 09:00' : c.on('nin') ? 'FRI 21:00' : 'FRI 20:15', 1.3, .4, 1.4, 2.85, -3.36, 0, { bg: '#1b1626', c: '#ffd23f', font: 'Mono' }); s.add(clk, PR.desk(1.75, -1.5, { w: 1.2, c: '#a5744a', ry: -.2 }), PR.laptop('chart', 1.75, .74, -1.5, -.3), PR.sofa(-1.7, -2.5, { w: 1.9, c: '#c8643c' }), stkPoster('BED\n(UNUSED)', .7, .9, -2.7, 2.7, -3.36)); const cups = N(9, i => PR.cup(1.35 + (i % 5) * .14, .74 + 0, -1.25 - (i / 5 | 0) * .15, {})); s.add(...cups);
    const kv = PR.plant(0, 0, { h: .5, pot: '#5fb0ff' }); s.prop('kev', G(kv.sc ? kv : kv), [0, -.1, .14, 0, 0, 0]).at(0, -6, 0); s.prop('srl', G(C(.05, .05, .26, '#d9a066', 0, -.13, 0, 12), C(.035, .035, .3, '#b5654a', 0, -.15, 0, 10)).rz(PI / 2), [0, .05, .07, 0, 0, PI / 2]).at(0, -6, 0); s.prop('mob', PR.phone('chat', 0, 0, 0, { h: .2, o: {} }), [0, -.06, .05, -.5, 0, 0]).at(0, -6, 0); const wz = s.extra('s2 h:long/grey t:robe/navy/gold l:navy beard:grey', -.35, .05, 90, { act: 'hug' }); const hat = G(C(0, .24, .6, '#24346b', 0, 0, 0, 12), C(.38, .38, .03, '#24346b', 0, 0, 0, 18)); s.add(hat); const ex = N(5, i => s.extra(randSpec(rng('gs' + i)), -2.0 + i * 1.0, -1.4 - (i % 2) * .4, 0, { act: 'dance' })); const disco = N(18, i => { const m = D(.16, ['#ffd23f', '#5dffd0', '#ff8fc0'][i % 3] + '@.5', 0, 0, 0, 12); s.add(m); return m; });
    s.mark('ha', -.72, .5, 36); s.mark('md', .1, .75, 0); s.cam('clk', [1.2, 2.5, 1.2], [1.35, 2.65, -3.3], 32); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; pr(t); const d = c.on('dnc') && !c.on('bng'); wz.visible = hat.visible = c.on('wiz') && !c.on('kvn'); hat.position.set(-.35, 1.86, .05); ex.forEach(e => e.visible = !c.on('hrs') || d); disco.forEach((m, i) => { m.visible = d; const a = i * 1.7 + t * .8; m.position.set(2.6 * sin(a), 1.6 + 1.6 * sin(i * 2.1), -3.3); }); };
  }, hold0: { miles: 'mob' },
  shots: `
1 wide push | miles:tired+focus+hold=mob, host:happy+wave | #ding
.@They cu miles crash | miles:tired+hold=mob+look>down | #typefast ; #clock
.@So wide crash | miles:tired+call, host:shock | #snore ; #sting@Tuesday
2 cu host crash | host:sus+hips | #scratch
3 cu miles crash | miles:focus+hold=mob | #tick
4 cu a crash | host:at>9/-9, a:at>ha+sus+chin | #clock
5 cu miles crash | miles:tired+stop+hold=mob | #badum
6 cu miles crash | miles:tired+hold=mob+look>down | #tick
.@Juniors cu a crash | a:wow+pointup | #ding
.@It cam clk crash | - | #clock ; #riser
7 cam clk crash | - | !nin ; #bell ; #boom@nine
.@He cu miles crash | miles:sad+drop+droop | #thud ; #paper@lanyard
.@hands cu miles crash | miles:wow+give+look>down | #spark
8 cu miles crash | miles:scared+shrug | #heart
9 wide crash | a:happy+hold=srl+show, miles:star+look>a | #ding ; #chew@sausage
10 cu miles crash | miles:love+happy+show+hold=srl | #harp ; #heart
11 wide crash | miles:at>md+happy+dance+cheer, a:happy+cheer | !dnc ; #cheer ; #fanfare
.@He cu miles crash | miles:love+hug | !wiz ; #spark ; #heart
.@tells wide crash | miles:star+present, a:sus+chin | !kvn ; #tick
12 cu miles crash | miles:love+show+hold=kev | #ding
13 cam clk crash | - | !hrs ; #wind ; #rewind
.@And cu miles crash | miles:shock+rest+drop | !bng ; #bell ; #sting ; #buzz@bing
14 wide crash | miles:run>9/-1+sad, a:sad+wave | #whoosh ; #door ; #wah
15 wide push | a:happy+thumbs | #ding
`.replace('miles:at>md+happy+dance+cheer', 'miles:at>md+happy+cheer'),
};
D4['407'] = {
  mood: 'day', title: "She went as an *Aldi* recruiter. They scan things very fast, so *30 guests got in in 9 seconds.*", hook: false, end: { mode: 'oa', who: 'becks,a', arm: ['thumbs', 'headhold'] }, stk: { qs: [['9 × 7', ['56', '63', '72', '54'], 1], ['30 ÷ 9', ['3.3', '2.7', '3.9', '3.0'], 0]], per: 1 }, music: 'chip',
  cast: { becks: ['s2 h:pony/brown t:shirt/navy/white l:navy f:white lan:orange/ALDI lash', .75, -.15, -15, { to: 'cam' }], a: ['s4 h:curly/black t:sweater/yellow l:brown hat:party/teal', -.6, .8, 30, { to: 'becks' }], b: ['s1 h:quiff/blond t:shirt/lilac/white l:tan hat:party/orange', 19.3, .5, 20, { to: 'cam' }], host: ['s5 h:locs/black t:dress/red l:red lash hat:crown', 20.75, .5, -20, { to: 'cam' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.2, { f: '#c8ccd4', w1: '#f2b48a', skirt: '#ffffff' }), PR.door(-.6, 0, -3.35, 0, { c: '#2f5bff', w: 1.2, h: 2.4 }), stkLogo(1.3, .2, 3.6, -3.38, 0, { bg: '#2f5bff', glow: 1 }), bunting(-3, 3, 4.0, -2.9, ['#ff8a3a', '#2f5bff', '#ffffff']), R(2.5, .82, .9, '#5a6478', -.2, 0, -.95, .04), R(2.3, .05, .7, '#23252f', -.2, .82, -.95, .02), R(.5, .9, .5, '#8a93a3', 1.25, .5, -1.1, .05), sign('PARTY TILL', .9, .24, { bg: '#ff8a3a', c: '#ffffff', font: 'InterX' }, 1.3, 2.4, -1.3), rod([1.3, 1.4, -1.35], [1.3, 2.3, -1.35], .025, '#8a90a0')); const beam = B(.03, .02, .7, '#ff3a3a!', .72, .885, -.95); s.add(beam); const cnt_ = lab(s, c => { const q = c.cue('scn'); return q < 0 ? 'GUESTS: 0' : 'GUESTS: ' + Math.min(30, Math.floor(q * 9)); }, 1.4, .36, -.6, 2.95, -3.3, 0, { bg: '#1b1626', c: '#5dffd0' }); s.add(cnt_);
    const gs = N(10, i => { const e = s.extra(randSpec(rng('al' + i)), 0, -.95, 90, { y: .87, act: i % 2 ? 'gasp' : 'cheer' }); return e; }); const its = N(8, i => { const g = i % 3 === 0 ? PR.gift(0, 0, 0, { w: .3, h: .24, d: .3, c: ['#e0383e', '#1f9d55', '#8a5ad0'][i % 3] }) : i % 3 === 1 ? R(.4, .12, .3, ['#5fb0ff', '#ff8fc0'][i % 2], 0, 0, 0, .04) : G(C(.14, .16, .14, '#5a3a26', 0, 0, 0, 14), C(.24, .24, .02, '#5a3a26', 0, 0, 0, 16)); s.add(g); return g; });
    s.add(PR.room(8, 7, 4.2, { f: '#d8dce4', w1: '#a8c8e8', skirt: '#ffffff' }).at(20, 0, 0), sign('THE MIDDLE AISLE', 2.2, .4, { bg: '#ff8a3a', c: '#ffffff', font: 'Anton' }, 20, 3.0, -3.3), stkLogo(1.0, 20, 3.6, -3.38, 0, { bg: '#2f5bff' }), ...[-1.9, 0, 1.9].map(q => G(B(1.7, .1, .9, '#8a93a3', 20 + q, .72, -2.0), B(1.7, .72, .8, '#aeb7c4', 20 + q, 0, -2.0)))); const saw = (x, z) => G(R(.34, .22, .2, '#ff7a1a', 0, 0, 0, .04), R(.5, .1, .03, '#c9ccd4', .38, .07, 0, .02), T(.09, .02, '#23252f', -.05, .26, 0, 12)).at(x, .82, z); s.add(...N(5, i => saw(19.75 + (i % 3) * .28 - .1, -2.2 + (i / 3 | 0) * .4)), G(S(.13, '#e8c0a0', 0, .34, 0, 1), C(0, .15, .3, '#e0383e', 0, .42, 0, 10), C(.12, .16, .28, '#2f5bff', 0, 0, 0, 10)).at(18.3, .82, -1.9), G(S(.13, '#e8c0a0', 0, .34, 0, 1), C(0, .15, .3, '#1f9d55', 0, .42, 0, 10), C(.12, .16, .28, '#8a5ad0', 0, 0, 0, 10)).at(17.9, .82, -2.1), PR.stack(21.8, .82, -2.0, .4)); const ck = PR.cake(.34, .26, { n: 2, candle: 1 }).at(20.62, .82, -1.75); s.add(ck);
    const kay = G(S(.3, '#ff5a3a', 0, 0, 0, 2).sc(4.4, .62, .9), S(.16, '#23252f', 0, .12, 0, 1).sc(1.6, .4, .9)); kay.position.set(19.3, 1.55, .62); kay.rotation.z = .12; s.add(kay); s.prop('msk', G(R(.42, .5, .3, '#23252f', 0, -.25, 0, .1), B(.26, .1, .02, '#5dffd0', 0, .04, .155)), [0, .12, .08, 0, 0, 0]).at(0, -6, 0); s.prop('bfl', G(R(.42, .46, .16, '#ff8a3a', 0, -.23, 0, .02), sign('BAG FOR LIFE', .36, .14, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .01 }, 0, -.02, .085), T(.1, .015, '#ffffff', 0, .26, 0, 14)), [0, -.22, .04, 0, 0, 0]).at(0, -6, 0);
    s.add(PR.floor(16, 10, '#5a6270').at(40, 0, 0), ...N(5, i => PR.tower(36.5 + i * 1.8, -5 - (i % 2), { w: 1.5, h: 3 + (i % 3), c: ['#7a6a9a', '#9a6a7a'][i % 2], lit: 1, seed: i })), stkLogo(1.4, 40, 3.5, -3.6, 0, { bg: '#2f5bff', glow: 1 }), rod([39.6, 0, -3.65], [39.6, 3.4, -3.65], .04, '#c9ccd4'), rod([40.4, 0, -3.65], [40.4, 3.4, -3.65], .04, '#c9ccd4')); const car = PR.car(40, -.3, { c: '#2f5bff', ry: .5, lights: 1 }); s.add(car, sign('COMPANY CAR', 1.2, .26, { bg: '#ff8a3a', c: '#fff', font: 'InterX' }, 40, 2.35, -.4)); s.mark('cr', 38.75, .9, 25); s.mark('ca', 41.2, .8, -25); s.mark('ai', 20.75, .5, -20);
    s.cam('bel', [.1, 1.95, 3.0], [-.1, 1.35, -.9], 48); s.cam('ail', [20, 1.9, 5.0], [20, 1.55, -.6], 46); s.cam('saw', [20.3, 1.65, .6], [20.25, .95, -1.9], 40); s.cam('str', [40, 1.6, 5.8], [40, 1.35, 0], 46); s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.55, -.5], fov: 44 };
    return (t, c) => { s.now = t; const q = c.cue('scn'), on = q >= 0 && !c.on('stopb'); gs.forEach((e, i) => { const k = ((max0(q) * 1.9 + i * .52) % 5.2) / 5.2; e.visible = on && i % 2 === 0; e.position.set(lerp(-1.5, 1.2, k), .87, -.95); }); its.forEach((m, i) => { const k = ((max0(q) * 1.9 + i * .65 + .26) % 5.2) / 5.2; m.visible = on; m.position.set(lerp(-1.4, 1.1, k), .9, -.72); }); beam.visible = (t * 9 % 1) < .6; };
  },
  shots: `
1 wide push | becks:proud+wave, a:happy+show | #ding
.@They cu becks crash | becks:focus+typefast | #beep ; #beep@very ; #beep@fast
.@So cam bel crash | becks:focus+typefast, a:at>9/-9 | !scn ; #beep ; #whoosh
2 cam bel crash | becks:rage+typefast | #beep ; #beep@Coat#2 ; #beep@Hat ; #beep@Gift ; #boing@Next
3 cu a crash | a:at>-.6/.8/30+shock+bothup | !stopb ; #scratch
4 cu becks crash | becks:flat+pointL | #badum
5 cam bel crash | becks:focus+typefast, a:at>9/-9 | !scn ; #count
.@One cu becks crash | becks:evil+shrug | !stopb ; #squeak ; #wah
6 cam ail crash | b:rest, host:at>9/-9 | #slide ; #ding@aisle
.@It's cam saw crash | b:at>9/-9 | #scratch
7 cam ail crash | b:at>19.3/.5/20+sad+hug | #splash
8 cu a crash | a:at>20.75/.5/-20+flat+show+hold=msk | #clank
9 cu host crash | a:at>9/-9, host:at>ai+sus+headhold | #heart
10 cam saw crash | b:at>9/-9, host:at>9/-9 | #engine ; #boom@chainsaws
11 cu a crash | a:at>-.6/.8/30+wow+show+hold=bfl | #stamp
12 wide crash | becks:smile+heart, a:happy+show+hold=bfl | #cheer ; #cash@twenty
13 cu becks crash | becks:happy+thumbs | #ding
14 cam str crash | becks:at>cr+proud+present, a:at>ca+star+cheer | #horn ; #fanfare
15 cam str push | becks:smug+hips, a:happy+cheer | #ding
`.replace('#clank', '#clack'),
};
D4['408'] = {
  mood: 'nightin', title: "He went as a *Bloomberg* recruiter. Traders pay a fortune for a black screen with orange writing, so *nobody can work the karaoke.*", hook: false, end: { mode: 'puzzle', who: 'girl,kit', arm: ['hips', 'typefast'] }, stk: { q: 'What comes next? 1, 1, 2, 3, 5...', a: ['6', '7', '8', '9'], i: 2 }, music: 'synthx'.replace('synthx', 'house'),
  cast: { kit: ['s1 h:slick/ginger t:shirt/black/orange l:char lan:orange/BLOOMBERG g f:black', .72, .55, -25, { to: 'cam' }], a: ['s4 h:afro/black t:shirt/sky/white l:navy hat:party/orange', -.7, .6, 25, { to: 'kit' }], b: ['s2 h:long/brown t:dress/teal l:teal lash hat:party/yellow', 9, .5, 25, { to: 'cam' }], host: ['s1 h:bald t:sweater/maroon l:navy beard:brown hat:party/pink'.replace('maroon', 'wine'), 9, .5, 25, { to: 'kit' }], girl: ['s6 h:bun/black t:hoodie/royal l:navy g f:white', 2.3, -1.5, -20, { to: 'cam' }] },
  set(s) {
    const pr = party(s, 0, { f: '#4a3a5a', w: '#2a3050', w2: '#343a60', cs: ['#ff8a1f', '#ffffff', '#5fb0ff'], bun: ['#ff8a1f', '#ffffff', '#2f5bff'], n: 6, logo: [1.7, 3.6] }); const L = [['<HELP> FOR HELP', 'LOVE <YEL> <GO>', '1) SONGS', '2) NOT SONGS', '3) WHEAT'], ['ORDER FILLED', 'BUY 9T WHEAT', '@ £212.40', 'SONG: NONE'], ['*** BREAKING ***', 'SAUSAGE ROLLS -40%', 'SOURCE: TABLE'], ['*** BREAKING ***', 'IT WAS DAVE'], ['CRISPS     +12%', 'DIP        -71%', 'HUMMUS    HALTED', 'DAVE       -100%'], ['NOW PLAYING', '♪ ♪ ♪ ♪ ♪ ♪']]; const scr = s.prop('scr', G(R(2.7, 1.75, .12, '#15161d', 0, -.875, 0, .04), texq(2.5, 1.55, (g, w, h) => { const c = s.ctl(s.now || 0); const k = c.on('ply') ? 5 : c.on('mkt') ? 4 : c.on('dav') ? 3 : c.on('brk') ? 2 : c.on('wht') ? 1 : 0; g.fillStyle = '#05060a'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3a8a'; g.fillRect(0, 0, w, h * .12); block(g, 'PARTY  <GO>', w * .02, h * .015, w * .5, h * .09, { font: 'Mono', c: '#ffffff', al: 'left' }); L[k].forEach((q, i) => block(g, q, w * .04, h * (.18 + i * .16), w * .92, h * .125, { font: 'Mono', c: i && k === 4 ? (/-|HAL/.test(q) ? '#ff5a4a' : '#5dffa0') : '#ff9a2a', al: 'left' })); if ((s.now || 0) % 1 < .5) { g.fillStyle = '#ff9a2a'; g.fillRect(w * .04, h * .9, w * .03, h * .06); } }, 0, 0, .065, 0, { dyn: 1, glow: 1, res: 420 }))).at(0, 2.3, -2.4); scr.scale.setScalar(.74); s.add(scr, C(.05, .05, 1.6, '#8a90a0', 0, 0, -2.45, 8), R(1.0, .06, .5, '#8a90a0', 0, 0, -2.45, .02));
    const kb = s.prop('kbd', G(R(1.5, .07, .5, '#23252f', 0, 0, 0, .03), ...N(4, r => N(14, i => R(.08, .035, .085, r === 0 ? ['#ffd23f', '#e0383e', '#ffd23f', '#1f9d55'][i % 4] : i === 13 ? '#1f9d55' : '#4a4e60', -.67 + i * .102, .06, -.17 + r * .11, .012))).flat())).at(0, 1.0, -1.35); s.add(kb, PR.table(1.7, .7, .98, '#5a3a8a', { x: 0, z: -1.35 })); const li = N(5, i => { const m = C(.02, .7, 3.6, ['#ff8a1f', '#5fb0ff', '#ff8fc0', '#5dffd0', '#ffd23f'][i] + '@.22', 0, -3.6, 0, 16); const g = G(m).at(-2.2 + i * 1.1, 4.1, -1.8); s.add(g); return g; }); s.mark('ha', -.7, .6, 25); s.mark('key', .1, -.65, 180);
    s.cam('scr', [.05, 1.95, 2.1], [0, 1.8, -2.4], 44); s.cam('kbd', [.2, 1.95, .1], [0, 1.05, -1.35], 44); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.6], fov: 42 };
    return (t, c) => { s.now = t; pr(t); li.forEach((g, i) => { g.visible = c.on('ply'); g.rotation.z = .5 * sin(t * 2.2 + i * 1.3); }); };
  },
  shots: `
1 wide push | kit:proud+present, a:happy+wave | #ding
.@Traders cam scr crash | - | #beep ; #cash@fortune
.@So wide crash | kit:smug+hips, a:sus+look>scr | #scratch
2 cu a crash | a:happy+present | #heart
3 cu kit crash | kit:focus+fingers | #beep ; #beep@yellow ; #beep@go
4 cu a crash | a:flat+shrug | #badum
5 cam scr crash | - | !wht ; #cash ; #boom@wheat
6 wide crash | a:nerv+chin, kit:proud+cross, crowd:nod | #scratch
.@But cu a crash | a:nerv+smile+thumbs | #tick
7 cu b crash | a:at>9/-9, b:at>ha+nerv+present | #badum@orange
8 cam scr crash | b:at>9/-9 | #level ; #sting@party
9 cam scr crash | - | !brk ; #siren:.4 ; #boom
.@Sausage cu kit crash | kit:focus+call | #wrong@forty
10 cu host crash | host:at>ha+rage+point | #tick
11 cam scr crash | - | !dav ; #siren:.4 ; #boom@Dave
12 cam scr crash | host:at>9/-9 | !mkt ; #count
.@Somebody's cu b crash | b:at>ha+scared+headhold | #alarm:.4 ; #chew
13 wide crash | b:at>9/-9, girl:walk>key+rest, kit:sus+look>girl | #wind ; #step
.@She cam kbd crash | girl:at>.9/-1.0/-120+typefast+focus | #beep ; #beep@three ; #beep@keys
.@lights wide crash | girl:at>key+turn>0+proud, kit:shock+gasp | !ply ; #boom ; #cheer ; #fanfare
14 cu a crash | a:at>ha+wow+headhold | #heart
15 cu girl crash | girl:smug+dust+turn>0 | #ding
16 wide push | girl:happy+cheer, a:happy+cheer, kit:star+cheer | #cheer:.5
`.replace(' ; #step', ' ; #tick'),
};
D4['409'] = {
  mood: 'warm', title: "He went as a *Monzo* recruiter. It's the bank that splits everything, so *he charged someone for a hug.*", hook: false, end: { mode: 'streak', who: 'ty,b', arm: ['show', 'hug'].map((x, i) => i ? 'heart' : x) }, stk: { from: 1, to: 42 }, music: 'trap*.9',
  cast: { ty: ['s6 h:flat/black t:hoodie/coral l:navy f:white lan:coral/MONZO'.replace(/coral/g, 'orange'), .65, .55, -28, { to: 'a' }], a: ['s5 h:curly/black t:dress/yellow l:yellow lash hat:party/sky', -.7, .55, 36, { to: 'ty' }], b: ['s1 h:bob/ginger t:sweater/green l:navy lash hat:party/pink', 9, .55, 36, { to: 'ty' }], greg: ['s2 h:side/brown t:shirt/navy/white l:tan mo:brown b:1.15', 9, .55, 30, { to: 'ty' }] },
  set(s) {
    const pr = party(s, 0, { f: '#b8785a', w: '#5a7ac0', cs: ['#ff6a5a', '#ffd23f', '#ffffff'], bun: ['#ff6a5a', '#ffffff', '#2f5bff'] }); s.add(PR.table(1.3, .7, .78, '#6b4028', { x: 0, z: -1.3 }), PR.sofa(-1.7, -2.6, { w: 1.8, c: '#e8b84a' }), PR.shelf(2.4, -3.0, { w: 1.1, h: 2.0 })); const ck = PR.cake(.4, .32, { n: 2, candle: 1 }).at(0, .79, -1.3); s.add(ck); const pd = sign('PAID', .5, .24, { bg: '#1f9d55', c: '#ffffff', font: 'Anton', d: .02 }).at(0, 1.55, -1.1); pd.rotation.z = -.12; s.add(pd); const tgs = [tag5('19p', .3, '#ffffff').at(-1.5, 3.0, -1.2), tag5('19p', .3, '#ffffff').at(.7, 3.1, -1.2), tag5('4p', .22, '#ffffff').at(.15, 1.32, -1.05)]; s.add(...tgs);
    const cr = N(7, i => s.extra(randSpec(rng('mz' + i)), -2.4 + i * .8, -2.0 - (i % 2) * .35, 0, { act: 'phone' })); const pg = N(12, i => { const g = sign(['PING', '£', 'PING'][i % 3], .3, .14, { bg: '#ff6a5a', c: '#fff', font: 'InterX', d: .01 }); s.add(g); return g; }); const wife = s.extra('s1 h:long/blond t:dress/wine l:wine lash', -1.25, .1, 60, {}); s.prop('crp', C(.07, .07, .015, '#ffd98a', 0, 0, 0, 10), [0, .04, .06, 1.2, 0, 0]).at(0, -6, 0); s.prop('crd', G(R(.34, .22, .012, '#ff6a5a', 0, -.11, 0, .02), B(.06, .045, .004, '#ffd98a', -.09, .0, .008)), [0, .1, .05, 0, 0, 0]).at(0, -6, 0);
    const rec = s.prop('rec', G(R(.9, 1.5, .02, '#fffdf7', 0, -.75, 0, .01), texq(.8, 1.4, (g, w, h) => { block(g, "GREG'S YEAR", w * .05, h * .04, w * .9, h * .12, { font: 'InterX', c: '#1b1626' });[['RENT', '12'], ['GYM', '1'], ['SALAD', '0'], ['KEBABS', '206']].forEach((q, i) => { block(g, q[0], w * .06, h * (.24 + i * .17), w * .55, h * .11, { font: 'InterB', c: '#1b1626', al: 'left' }); block(g, q[1], w * .62, h * (.24 + i * .17), w * .32, h * .11, { font: 'InterX', c: i === 3 ? '#e0383e' : '#1b1626' }); }); }, 0, 0, .014, 0, { res: 480 }))).at(20, 1.7, 0); s.add(rec, PR.wall(6, 6, '#5a7ac0', 20, -1.2), stkLogo(.8, 20, 2.75, -1.1, 0, { bg: '#2f5bff' }));
    s.mark('ha', -.7, .55, 36); s.cam('cak', [.1, 1.85, 1.2], [0, 1.2, -1.3], 42); s.cam('txi', [0, 1.7, 4.4], [.3, 1.6, 0], 42); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; pr(t); tgs.forEach(m => m.visible = c.on('tgs')); pd.visible = c.on('paid'); wife.visible = c.on('wif') && !c.on('nowif'); pg.forEach((m, i) => { const q = (t * 1.1 + i * .37) % 1.4; m.visible = vis(c, 'png', 'nopng') && q < 1; m.position.set(-2.3 + (i * .83 % 4.6), 2.0 + q * .9, -1.5); m.scale.setScalar(back(cl(q / .2))); }); };
  }, hold0: { ty: 'crd' },
  shots: `
1 wide push | ty:proud+show+hold=crd, a:happy+wave | #ding
.@It's cu ty crash | ty:smug+show+hold=crd | #cash
.@app wide crash | ty:happy+call, a:sus | !png ; #msg ; #msg@splits ; #ding@everything
2 cu ty crash | ty:flat+pointcam+drop | !nopng ; #count
3 cu a crash | a:shock+show+hold=crp | #scratch
4 cu ty crash | ty:smug+type | #msg ; #cash@request
5 wide crash | ty:focus+pointup, a:sus | !tgs ; #stamp ; #stamp@candles
.@taxi cu ty crash | ty:flat+call | #horn:.4
.@He cu ty crash | ty:sad+shrug | #wah
6 cu b crash | a:at>9/-9, b:at>ha+shock+call | #msg ; #heart
7 cu ty crash | ty:smug+clock+fingers | #badum
8 wide crash | ty:focus+write, b:sus | !png ; #msg ; #count
.@So cu ty crash | ty:evil+megaphone | !nopng ; #sting@loud
9 cu ty crash | b:at>9/-9, greg:at>ha, ty:focus+scan | #paper
.@You ins rec crash | - | #tick ; #boom@Two
10 wide crash | greg:shock+gasp, ty:rest | !wif ; #sting ; #thunder:.4
11 cu greg crash | greg:sweat+surrender | #badum ; #squeak
12 cam cak crash | greg:at>9/-9 | !nowif ; #wind ; #heart
.@And cam cak crash | - | !paid ; #stamp ; #ding
13 cu a crash | a:at>ha+love+heart | #harp
14 cu ty crash | ty:blush+shrug | #heart ; #ding@up
15 wide push | ty:happy+thumbs, a:happy+cheer | #ding
`.replace('ty:smug+clock+fingers', 'ty:smug+fingers').replace('ty:focus+scan', 'ty:focus+type'),
};
D4['410'] = {
  mood: 'day', title: "She went as a *Civil Service* recruiter. You need form 7 to get in, and *form 7 is inside.*", hook: false, end: { mode: 'cv', who: 'joyce,a', arm: ['write', 'droop'] }, stk: { from: 41, to: 88 }, music: 'waltz',
  cast: { joyce: ['s1 h:bun/grey t:suit/beige/white/green l:navy g lan:green/CIVIL lash'.replace('beige', 'tan'), .7, .45, -28, { to: 'a' }], a: ['s4 h:crop/black t:puffer/red l:navy f:white', -.68, .85, 36, { to: 'joyce' }], host: ['s3 h:mop/ginger t:tee/yellow l:sky hat:party/royal', 40, .3, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(16, 10, '#7a9a6a'), B(3.4, .06, 6, '#b8b0a0', 0, 0, 1.6), PR.wall(12, 6, '#c8b090', 0, -1.4), PR.door(0, 0, -1.3, 0, { c: '#1b3a2a', w: 1.25, h: 2.5 }), sign('PARTY\nPLEASE TAKE A NUMBER', 1.5, .5, { bg: '#fffdf4', c: '#1b3a2a', font: 'InterX' }, 0, 2.95, -1.28), stkLogo(1.1, 0, 3.6, -1.3, 0, { bg: '#2f5bff', glow: 1 }), ...[-2.2, 2.2].map(x => PR.win(x, 2.0, -1.3, 0, { w: 1.0, h: 1.3 })), bunting(-2, 2, 3.25, -1.2, ['#1f7a45', '#ffffff'])); const mates = N(4, i => s.extra(randSpec(rng('cs' + i)), -1.6 + i * .9, -.35 - (i % 2) * .25, 0, { act: i % 2 ? 'sip' : 'talk' }));
    s.prop('clp', G(R(.36, .48, .02, '#6b4426', 0, -.24, 0, .02), R(.31, .42, .01, '#ffffff', 0, -.23, .012, .004), B(.14, .04, .03, '#c9ccd4', 0, .22, .01)), [0, .06, .1, -.3, 0, 0]).at(0, -6, 0); s.prop('fm7', held('FORM 7', .34, .44, { font: 'InterX', c: '#1b3a2a' }), GP).at(0, -6, 0);
    s.add(PR.room(6, 5, 4, { f: '#8a5a3a', w1: '#d8c8a8', skirt: '#ffffff' }).at(20, 0, 0), stkLogo(1.0, 21.2, 3.0, -2.4, 0, { bg: '#2f5bff' }), R(1.4, .14, .06, '#6b4426', 20, 1.95, -2.38, .02), ...N(4, i => rod([19.5 + i * .33, 2.0, -2.32], [19.5 + i * .33, 1.95, -2.15], .025, '#d9a92f'))); const coat = G(R(.5, .9, .2, '#e0383e', 0, -.95, 0, .08), ...[-1, 1].map(q => R(.14, .7, .16, '#c8303a', q * .3, -.85, 0, .06))).at(20.16, 1.95, -2.05); s.add(coat);
    s.add(PR.room(8, 6, 4.2, { f: '#6a7a8a', w1: '#e8d8b8', skirt: '#ffffff' }).at(40, 0, 0), stkLogo(1.1, 41.7, 3.4, -2.9, 0, { bg: '#2f5bff' }), PR.table(2.6, 1.0, .76, '#8a5a34', { x: 40, z: -.7 })); const mt = N(4, i => s.extra(randSpec(rng('ct' + i)) + ' g', 38.8 + i * .8, -1.55, 0, { sit: .48 })); const ttl = s.prop('ttl', lab(s, c => c.on('mar') ? 'MARCH: APPROVED' : c.on('mtg') ? 'MEETING ABOUT THE MEETING' : 'MEETING: CAKE', 2.4, .36, 40, 2.75, -2.85, 0, { bg: '#1b3a2a', c: '#ffffff' })); s.add(ttl); const ck = PR.cake(.36, .32, { n: 2, candle: 1 }).at(40, .76, -.6); s.add(ck); const sl = N(6, i => G(PR.plate(.15), wedge ? B(.12, .1, .18, '#fbeee0', 0, .02, 0) : G(), B(.125, .03, .185, '#e58aa8', 0, .12, 0)).at(38.95 + i * .42, .77, -.45)); s.add(...sl);
    s.mark('hk', 19.55, -.9, 150); s.mark('jh', 20.95, .1, -40); s.mark('ho', 40, .35, 0); s.cam('hal', [20, 1.8, 4.4], [20.1, 1.65, -.6], 46); s.cam('hok', [20.1, 1.75, .6], [20.1, 1.6, -2.2], 42); s.cam('mtg', [40, 1.95, 4.7], [40, 1.55, -.8], 46); s.cam('slc', [40, 2.1, 1.6], [40, .8, -.5], 46); s.cams.wide = { eye: [0, 1.8, 5.6], look: [0, 1.7, -.3], fov: 42 };
    return (t, c) => { s.now = t; mates.forEach(e => e.visible = c.on('mts')); coat.visible = c.on('coat'); ck.visible = !c.on('cut'); sl.forEach(m => m.visible = c.on('cut')); };
  }, hold0: { joyce: 'clp' },
  shots: `
1 wide push | joyce:smile+write+hold=clp, a:happy+wave | #ding
.@To cu joyce crash | joyce:flat+pointup | #stamp@seven
2 cu a crash | a:sus+shrug | #tick
3 cu joyce crash | joyce:smile+thumbs | #badum ; #boom
4 wide crash | a:bored+cross, joyce:write+focus | !mts ; #clock
.@He's cu a crash | a:happy+cheer | #cheer:.4
5 cu joyce crash | joyce:sus+fingers | #paper
.@You cu joyce crash | joyce:proud+pointup | #ding@example
6 cam hal crash | joyce:at>jh+smile+write, a:at>20/.4/20 | #door ; #scrib
7 cu a crash | a:sus+chin | #tick
8 cu joyce crash | joyce:focus+write | #scrib
9 cam hok crash | a:at>hk+turn>30+sus+point, joyce:at>9/-9 | !coat ; #thud@coat's ; #ding@hook
10 cu joyce crash | joyce:at>jh+star+fingers | pop:4~green~380~200 ; #stamp@four
11 cam mtg crash | joyce:at>9/-9, a:at>9/-9, host:at>9/-9 | #gavel ; #paper
.@Then cam mtg crash | - | !mtg ; #gavel ; #wah
12 cu host crash | host:at>ho+sad+pray | #heart
13 cu joyce crash | joyce:at>40.9/.3/-20+flat+stop, host:at>9/-9 | #stamp
14 cam mtg crash | joyce:rest+smile, host:at>39.2/.35/20+tired | !mar ; #stamp ; #fanfare@March
.@And cam slc crash | joyce:at>9/-9, host:at>9/-9 | !cut ; #ding ; #cheer:.4
15 cu joyce push | joyce:at>jh+smug+write | #ding
`,
};
const room2 = (s, x, f, w, { w2, sk = '#ffffff', d = 6, wd = 7, logo = [1.4, 3.2], h = 4.2 } = {}) => s.add(PR.room(wd, d, h, { f, w1: w, w2, skirt: sk }).at(x, 0, 0), stkLogo(1.05, x + logo[0], logo[1], -d / 2 + .1, 0, { bg: '#2f5bff', glow: 1 }));
D4['411'] = {
  mood: 'day', title: 'YOUR INTERVIEWER\n*IS THREE*', end: { mode: 'hire', who: 'you,kid', arm: ['show', 'cheer'] }, stk: { q: 'Why do you want this job? And why? And why?' }, music: 'quirky*1.05',
  cast: { you: ['s2 h:parted/brown t:suit/navy/white/sky l:navy f:black', -.6, .35, 32, { to: 'kid', seat: .3, base: 'sit' }], kid: ['s4 h:pigtails/black t:dress/yellow l:orange lash b:.62', .62, .3, -28, { to: 'you', seat: .3, base: 'sit' }] },
  set(s) {
    room2(s, 0, '#f0c8a0', '#8fd0e8', { logo: [0, 3.5] }); s.add(...N(3, i => PR.win(-2 + i * 2, 2.3, -2.9, 0, { w: 1.1, h: 1.1 })).filter((m, i) => i !== 1), PR.table(.8, .6, .52, '#ff8a6a', { x: 0, z: .45 }), ...[[-.6, .3, '#5fb0ff'], [.62, .25, '#ffd23f']].map(([x, z, c]) => PR.chair(x, z, { c, h: .3, back: .3 })), D(1.5, '#ffe08a', 0, .012, .4, 30).rx(-PI / 2), ...N(9, i => { const c = ['#e0383e', '#ffd23f', '#1f9d55', '#5fb0ff', '#8a5ad0'][i % 5]; return G(R(.24, .24, .24, c, 0, 0, 0, .03), texq(.18, .18, (g, w, h) => block(g, 'WHY?'[i % 4], 0, 0, w, h, { font: 'InterX', c: '#fff' }), 0, .12, .122, 0, { cut: true })).at(-1.9 + (i % 4) * .27 + (i > 3 ? .13 : 0) + (i > 6 ? .13 : 0), i < 4 ? 0 : i < 7 ? .24 : .48, -1.6); }), sign('INTERVIEW ROOM', 1.5, .3, { bg: '#fff', c: '#8a5ad0', font: 'Anton' }, 0, 2.9, -2.88)); const why = N(4, i => { const g = sign('WHY?', .6 + i * .14, .3 + i * .06, { bg: ['#ffd23f', '#ff8a3a', '#ff5a4a', '#e0383e'][i], c: '#1b1626', font: 'Anton', d: .02 }); g.position.set([-1.1, .95, -.95, .9][i], [2.35, 2.45, 2.75, 2.85][i], -.8); g.rotation.z = [.15, -.12, -.1, .12][i]; s.add(g); return g; });
    const dino = () => G(R(.16, .2, .26, '#4bc07a', 0, .1, 0, .05), R(.13, .14, .2, '#4bc07a', 0, .28, .1, .04), C(0, .06, .24, '#4bc07a', 0, 0, 0, 8).rx(-2.0).at(0, .16, -.1), ...[-1, 1].flatMap(q => [R(.05, .12, .07, '#3a9a60', q * .05, 0, .05, .02), S(.018, '#1b1626', q * .055, .38, .19, 0)]), ...N(4, i => C(0, .03, .06, '#ffd23f', 0, .3 - i * .05, -.02 - i * .05, 4)), R(.07, .025, .02, '#ff8fc0', 0, .43, .1, .01)); s.prop('din', dino().sc(1.35), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); s.cams.wide = { eye: [0, 1.5, 5.0], look: [0, 1.15, 0], fov: 42 };
    return (t, c) => { s.now = t; const n = c.n('why'); why.forEach((m, i) => { m.visible = n > i && !c.on('nowhy'); m.scale.setScalar(1 + .05 * sin(t * 8 + i)); }); };
  },
  shots: `
1 wide push | you:nerv+deskfold, kid:flat | #ding ; #scratch@three
2 cu kid crash | kid:sus+pointcam | #squeak
3 cu you crash | you:proud+fingers | #tick
4 cu kid crash | kid:flat | !why ; #boing
5 cu you crash | you:smile+present | #tick
6 cu kid crash | kid:sus+chin | !why ; #boing
7 cu you crash | you:sus+shrug | #clock
8 cu kid crash | kid:evil+pointcam | !why ; #boom
9 wide crash | you:sweat+present, kid:bored+chin | !why ; #clock
.@He's cu you crash | you:cry+heart | #wah@parents
10 cu kid crash | kid:star+show+hold=din | !nowhy ; #ding
11 cu you crash | you:nerv+thumbs | #tick ; #badum@leadership
12 cu kid crash | kid:rage+hug+hold=din | #wrong ; #boom
13 cu you crash | you:sweat+headhold | #heart
14 cu kid crash | kid:flat+pointcam+drop | #sting
15 cu you | you:proud+dust | #spark
16 cu kid crash | kid:sleep+surrender | #snore ; #wrong
17 wide crash | kid:smug+cross, you:shock | #ding
.@And cu you crash | you:think+chin | #tick
.@good wide crash | you:focus, kid:flat | box:Survive 3 whys~white~330 ; #ding
18 cu you crash | you:happy+heart | #harp
19 cu kid crash | kid:love+give+hold=din | #spark
20 wide push | you:star+show+hold=din, kid:happy+cheer | #fanfare
`,
};
D4['412'] = {
  mood: 'day', look: { key: [1.3, 1.15, 1.0], sky: [.7, .66, .72] }, title: 'YOUR INTERVIEWER\n*IS A SAT NAV*', end: { mode: 'hire', who: 'you', arm: ['thumbs'] }, stk: { q: 'Tell me about yourself. In 40 seconds.' }, music: 'synth'.replace('synth', 'techno') + '*.85',
  cast: { you: ['s5 h:locs/black t:suit/char/white/orange l:char f:black', .05, .1, 0, { to: 'cam', seat: .5, base: 'sit' }], nav: ['s1 h:bald t:sweater/black', 0, -9, 0, { to: 'cam' }] },
  set(s) {
    s.add(B(12, .05, 60, '#3a3f4e', 0, -.35, -20)); const ln = N(12, i => { const m = B(.12, .02, 1.6, '#ffffff', 0, -.31, 0); s.add(m); return m; }); const sc = N(14, i => { const g = i % 3 === 0 ? PR.tower(0, 0, { w: 1.4, d: 1.2, h: 3 + (i % 4), c: ['#6a5a8a', '#8a6a7a', '#5a6a9a'][i % 3], lit: 1, seed: i }) : PR.tree(0, 0, { h: 2.2 }); s.add(g); return g; }); const car = G(R(2.5, .9, .5, '#e0383e', 0, .0, 1.05, .12), R(2.5, .4, 2.6, '#c8303a', 0, -.25, -.2, .1), R(.9, .16, .8, '#23252f', .05, .3, .1, .06), R(.9, 1.0, .18, '#2f3340', .05, .35, -.38, .08), ...[-1, 1].map(q => rod([q * 1.15, .85, 1.15], [q * 1.0, 2.35, -.1], .06, '#c8303a')), R(2.2, .1, 1.4, '#c8303a', 0, 2.3, -.75, .06), T(.24, .035, '#1b1c24', .05, 1.02, .72, 20).rx(-.5), stkLogo(.7, 0, .55, 1.32, 0, { bg: '#2f5bff' })); s.add(car);
    const scr = s.prop('nvs', G(R(1.5, 1.05, .1, '#15161d', 0, -.52, 0, .06), texq(1.38, .94, (g, w, h) => { const c = s.ctl(s.now || 0); const t = s.now || 0; g.fillStyle = '#1c2a4a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a5f8a'; g.lineWidth = w * .05; g.lineCap = 'round'; const P = (a) => { g.beginPath(); a.forEach((p, i) => i ? g.lineTo(p[0] * w, p[1] * h) : g.moveTo(p[0] * w, p[1] * h)); g.stroke(); }; P([[.5, 1.1], [.5, .3], [.9, .1]]); P([[0, .6], [1, .5]]); g.strokeStyle = c.on('ok') ? '#4be08a' : '#5fb0ff'; g.lineWidth = w * .035; if (c.on('rnd') && !c.on('rec')) { g.beginPath(); g.arc(w * .5, h * .52, w * .16, 0, TAU); g.stroke(); const a = t * 3; g.fillStyle = '#ff5a4a'; g.beginPath(); g.arc(w * .5 + cos(a) * w * .16, h * .52 + sin(a) * w * .16, w * .04, 0, TAU); g.fill(); } else { P([[.5, 1.1], [.5, .55], [.5, .3], [.9, .1]]); g.fillStyle = '#ff5a4a'; g.beginPath(); g.arc(w * .5, h * (c.on('ok') ? .3 : .78), w * .045, 0, TAU); g.fill(); } g.fillStyle = c.on('ok') ? '#1f9d55' : c.on('bad') && !c.on('rec') ? '#e0383e' : '#2f5bff'; g.fillRect(0, 0, w, h * .24); const tx = c.on('off') ? 'OFFER: ON THE LEFT' : c.on('ok') ? 'YOU HAVE ARRIVED' : c.on('q3') ? 'WHERE NEXT?' : c.on('q2') ? 'WHERE BEFORE?' : c.on('rec') ? 'WHERE NOW?' : c.on('rnd') ? '3 MIN ON THIS' : c.on('ut') ? 'MAKE A U-TURN' : c.on('bad') ? 'WRONG WAY' : 'ABOUT YOURSELF'; block(g, tx, w * .04, h * .04, w * .92, h * .16, { font: 'InterX', c: '#fff' }); }, 0, 0, .055, 0, { dyn: 1, glow: 1, res: 420 }), rod([0, -.5, -.02], [0, -.85, -.1], .04, '#23252f'))).at(-1.0, 1.75, .85); scr.rotation.y = .28; s.add(scr); const off = s.prop('ofl', PR.envelope('OFFER', { w: .7 })).at(-2.4, 1.7, -.4); s.add(off);
    s.cam('drv', [.35, 1.75, 4.5], [-.15, 1.45, 0], 42); s.cam('nvc', [-.35, 1.8, 4.3], [-1.0, 1.5, .8], 42); s.cam('sid', [-3.6, 1.8, 4.6], [-.7, 1.4, 0], 40); s.cams.wide = s.cams.drv;
    return (t, c) => { s.now = t; const rn = vis(c, 'rnd', 'rec'); ln.forEach((m, i) => m.position.z = ((i * 3.2 + t * 9) % 38.4) - 34); sc.forEach((g, i) => { g.position.set((i % 2 ? 1 : -1) * (4.0 + (i % 3) * .8), -.35, ((i * 3.1 + t * 7) % 43) - 40); }); car.position.y = .012 * sin(t * 21); car.rotation.z = rn ? .07 : .006 * sin(t * 13); off.visible = c.on('off'); off.position.y = 1.7 + .05 * sin(t * 4); };
  },
  shots: `
1 cam drv push | you:happy+push | #engine ; #ding
.@sat cam nvc crash | - | #beep ; #ding
2 cam nvc crash | - | #beep ; #tick
3 cu you crash | you:happy+talk | #heart
4 cam nvc crash | - | !bad ; #wrong
5 cu you crash | you:proud+fingers | #bell
6 cam nvc crash | - | !ut ; #horn ; #squeak
7 cu you crash | you:star+present | #harp
8 cam nvc crash | - | !rnd ; #wrong ; #wah
9 cam drv crash | you:spiral+push | #squeak ; #clock
.@They cu you crash | you:sus+chin | #tick
.@motorway cam drv crash | you:shock+push | #horn
10 cam nvc crash | - | !rec ; #rewind ; #ding
11 cu you crash | you:focus+thumbs | #right
12 cam nvc crash | - | !q2 ; #ding
13 cu you crash | you:happy+pinch | #right
14 cam nvc crash | - | !q3 ; #riser
15 cu you crash | you:nerv+pointcam | #heart
16 cam nvc crash | - | !ok ; #fanfare
17 cam drv crash | you:proud+push | box:Now~white~300 ; #ding ; #ding@Then ; #ding@Next
.@It cu you crash | you:smug+dust | #clock
18 cam sid crash | you:star+look>left | !off ; #spark
19 cam drv push | you:happy+push | #engine
`.replace("box:Now~white~300", "box:Now. Then. Next.~white~300"),
};
D4['413'] = {
  mood: 'day', title: '"WHEN I TAP\n*THE TABLE..."*'.replace('"WHEN I TAP\n*THE TABLE..."*', 'EMERGENCY\n*EXAMPLE*'), end: { mode: 'hire', who: 'you,ex', arm: ['cheer', 'write'].map((x, i) => i ? 'thumbs' : x) }, stk: { q: 'Tell me about a time you failed.' }, music: 'tense*.95',
  cast: { you: ['s1 h:curly/ginger t:suit/slate/white/lime l:slate f:black', -.62, .1, 34, { to: 'ex', seat: .48, base: 'sit' }], ex: ['s2 h:flat/grey t:shirt/white/green l:grey g mo:grey lan:green/EXAMINER f:black', .66, .05, -32, { to: 'you', seat: .48, base: 'sit' }] },
  set(s) {
    room2(s, 0, '#7a8a9a', '#e8d090', { logo: [-1.5, 3.4] }); s.add(PR.table(1.5, .7, .76, '#8a5a34', { x: 0, z: .35 }), PR.chair(-.62, .02, { c: '#e0383e' }), PR.chair(.66, -.03, { c: '#e0383e' }), sign('TEST CENTRE', 1.6, .34, { bg: '#ffffff', c: '#e0383e', font: 'Anton' }, .8, 3.2, -2.88), G(poly([[-.4, 0], [.4, 0], [0, .7]], .03, '#e0383e'), poly([[-.29, .06], [.29, .06], [0, .57]], .034, '#ffffff', 0, 0, .002), texq(.2, .3, (g, w, h) => block(g, '!', 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, .22, .022, 0, { cut: true })).at(2.2, 1.9, -2.86), ...N(4, i => G(C(.0, .16, .5, '#ff7a1a', 0, .03, 0, 12), C(.075, .1, .12, '#ffffff', 0, .2, 0, 12), B(.38, .03, .38, '#ff7a1a')).at([-2.4, -1.6, 1.7, 2.5][i], 0, -1.9))); s.prop('clp', G(R(.4, .54, .02, '#23252f', 0, -.27, 0, .02), R(.35, .47, .01, '#ffffff', 0, -.26, .012, .004), ...N(6, i => B(.27, .012, .004, '#5a6278', 0, .13 - i * .06, .02))), [0, .06, .1, -.3, 0, 0]).at(0, -6, 0); const lp = s.prop('lpl', G(R(.5, .5, .02, '#ffffff', 0, -.25, 0, .02), texq(.42, .42, (g, w, h) => block(g, 'L', 0, 0, w, h, { font: 'InterX', c: '#e0383e' }), 0, 0, .014, 0, { cut: true }))).at(-.05, 1.25, .75); s.add(lp);
    const van = PR.car(0, 0, { c: '#ffffff' }); van.scale.set(1.15, 1.5, 1.1); van.position.set(-1.5, 0, -1.7); van.rotation.y = .5; s.add(van); const qu = N(4, i => s.extra(randSpec(rng('dx' + i)), .1 + i * .62, -1.7 - (i % 2) * .3, -10, { act: 'cross' })); const tp = N(3, i => T(.1 + i * .1, .012, '#ffd23f!', .35, .78, .5, 20).rx(PI / 2)); s.add(...tp); s.prop('cer', G(R(.62, .44, .02, '#fffdf4', 0, -.22, 0, .01), texq(.56, .38, (g, w, h) => { block(g, 'PASS', w * .1, h * .1, w * .8, h * .5, { font: 'Anton', c: '#1f9d55' }); block(g, '4 minors', w * .1, h * .66, w * .8, h * .22, { font: 'InterB', c: '#474d6e' }); }, 0, 0, .014, 0, { cut: true })), GP).at(0, -6, 0); s.cam('tap', [.6, 1.6, 2.0], [.3, .85, .4], 40); s.cams.wide = { eye: [0, 1.75, 5.2], look: [0, 1.35, 0], fov: 42 };
    return (t, c) => { s.now = t; lp.visible = !c.on('pas'); van.visible = vis(c, 'jam', 'nojam'); qu.forEach(e => e.visible = vis(c, 'jam', 'nojam')); const q = c.cue('tap'); tp.forEach((m, i) => { m.visible = q >= 0 && q < .6; m.scale.setScalar(1 + max0(q) * 2.2); }); };
  }, hold0: { ex: 'clp' },
  shots: `
1 wide push | you:nerv+deskfold, ex:flat+write+hold=clp | #ding ; #horn@examiner
2 cu ex crash | ex:flat+hold=clp+show | #engine
3 cu you crash | you:proud+hips | #tick
4 cu ex crash | ex:focus+write+hold=clp+look>down | #scrib
5 cu you crash | you:scared+point | #heart
6 cu ex crash | ex:flat+hug+hold=clp | #badum
7 cu ex crash | ex:rage+write+hold=clp | #scrib ; #sting
8 cu ex crash | ex:flat+pointup | #tick ; #riser
9 cam tap crash | ex:flat+reach | !tap ; #knock ; #boom
10 cu you crash | you:shock+bothup | #squeak ; #crash@coffee ; #ding@fixed
11 cu ex crash | ex:smile+drop+stop | #ding ; #badum@again
12 cu ex crash | ex:sus+pinch+drop | #cash
.@And cu you crash | you:spiral+rest | #wah@stalls
.@There's wide crash | you:sweat+push, ex:flat+chin | !jam ; #horn ; #horn@van's
13 cu ex crash | ex:flat+write+hold=clp | !nojam ; #scrib
14 cu you crash | you:scared+pray | #heart
15 cu ex crash | ex:flat+show+hold=cer | !pas ; #riser
.@have wide crash | ex:smile+show+hold=cer, you:star+cheer | #fanfare ; conf
16 cu you crash | you:happy+thumbs | #ding
.@You cu ex crash | ex:smile+stop+drop | #crash:.4
17 wide push | you:proud+push, ex:happy+thumbs | #ding
`,
};
D4['414'] = {
  mood: 'day', title: '"YOU HAVE TO\n*RING AT 8"*'.replace('"YOU HAVE TO\n*RING AT 8"*', 'YOU MUST RING\n*AT 8 EXACTLY*'), end: { mode: 'streak', who: 'you,rec', arm: ['call', 'type'] }, stk: { from: 1, to: 42 }, music: 'lounge'.replace('lounge', 'bossa*.95'),
  cast: { you: ['s6 h:mop/black t:hoodie/orange l:grey f:white', -.05, .3, 0, { to: 'cam' }], rec: ['s1 h:bob/red t:sweater/teal/white l:navy g lash lips:pink', 20.05, -.35, 0, { to: 'cam', seat: .5, base: 'sit' }] },
  set(s) {
    room2(s, 0, '#a8845a', '#9a86c8', { logo: [1.6, 3.4] }); s.add(PR.sofa(-1.3, -2.1, { w: 2.0, c: '#4a8f86' }), PR.lampF(1.9, -2.2, { c: '#ffd23f' })); const ck = s.prop('ck', lab(s, c => c.on('nxt') ? '08:00:01' : c.on('wai') ? 'MONDAY... THURSDAY' : '08:00:00', 1.9, .46, 0, 2.95, -2.85, 0, { bg: '#1b1626', c: '#ff8a3a', font: 'Mono' })); s.add(ck); const qu = s.prop('que', lab(s, c => c.on('nxt') ? 'YOU ARE NUMBER 1' : 'YOU ARE NUMBER 46', 1.9, .36, 0, 2.5, -2.85, 0, { bg: '#2f5bff', c: '#ffffff' })); s.add(qu); s.prop('mob', PR.phone('chat', 0, 0, 0, { h: .2, o: {} }), [0, -.06, .05, -.5, 0, 0]).at(0, -6, 0); const nt = N(4, i => { const g = G(S(.09, '#ff8fc0', 0, 0, 0, 1).sc(1.2, .9, .6), rod([.09, .02, 0], [.09, .42, 0], .02, '#ff8fc0')); s.add(g); return g; });
    s.add(PR.room(8, 6, 4.2, { f: '#b8c4c8', w1: '#bfe0c8', skirt: '#ffffff' }).at(20, 0, 0), stkLogo(1.1, 18.3, 3.4, -2.9, 0, { bg: '#2f5bff' }), R(3.4, 1.02, .5, '#f4f1ec', 20, 0, .45, .04), R(3.5, .06, .62, '#8a5a34', 20, 1.02, .45, .02), sign('RECEPTION', 1.7, .34, { bg: '#1f7a6a', c: '#fff', font: 'InterX' }, 20, 3.1, -2.88), stkPoster('BE NICE.\nWE TRY.', .8, 1.0, 21.9, 2.9, -2.9), PR.monitor('sheet', 20.7, 1.08, .3, -.4, { w: .6, h: .38 }), G(R(.26, .1, .2, '#23252f', 0, 0, 0, .03), R(.3, .06, .07, '#23252f', 0, .11, 0, .02)).at(19.4, 1.08, .42)); s.prop('hnd', G(R(.07, .07, .3, '#23252f', 0, -.03, 0, .03)), [0, .02, .05, 0, 0, 0]).at(0, -6, 0);
    const sl = s.prop('slt', G(R(1.1, .7, .02, '#ffffff', 0, -.35, 0, .02), texq(1.0, .62, (g, w, h) => { const c = s.ctl(s.now || 0); block(g, c.on('gne') ? 'GONE' : '1 SLOT', w * .05, h * .06, w * .9, h * .4, { font: 'InterX', c: c.on('gne') ? '#e0383e' : '#1f9d55' }); block(g, 'IN 19 DAYS. SWINDON.', w * .05, h * .6, w * .9, h * .24, { font: 'InterB', c: '#474d6e' }); }, 0, 0, .014, 0, { dyn: 1, res: 420 }))).at(20.0, 2.5, .3); s.add(sl); s.add(PR.room(7, 6, 4.2, { f: '#b8c4c8', w1: '#bfe0c8', skirt: '#ffffff' }).at(40, 0, 0), stkLogo(1.1, 40, 3.4, -2.9, 0, { bg: '#2f5bff' }), ...N(5, i => PR.chair(38.4 + i * .8, -1.3, { c: '#4a8fc0' })), PR.plant(42.6, -2.2, { h: 1.2 })); N(3, i => s.extra(randSpec(rng('gp' + i)), 38.4 + i * 1.6 * (i > 1 ? 1 : 1), -1.25, 0, { sit: .46, act: ['', 'sip', 'phone'][i] })); s.add(sign('RUNNING 2 HOURS LATE', 2.0, .34, { bg: '#e0383e', c: '#fff', font: 'InterX' }, 40, 2.8, -2.88)); s.mark('wt', 40.0, -1.25, 0);
    s.cam('dsk', [20, 1.8, 4.3], [20, 1.6, 0], 42); s.cam('wtg', [40, 1.75, 4.6], [40, 1.35, -.8], 44); s.cam('clk', [0, 2.3, 1.6], [0, 2.6, -2.8], 36); s.cams.wide = { eye: [0, 1.85, 5.4], look: [0, 1.7, -.3], fov: 42 };
    return (t, c) => { s.now = t; nt.forEach((m, i) => { const q = (t * .7 + i * .35) % 1.4; m.visible = vis(c, 'wai', 'nowai') && q < 1; m.position.set(.4 + i * .28 - .3, 1.7 + q * .9, .1); }); sl.visible = c.on('slt') && !c.on('nosl'); };
  }, hold0: { you: 'mob', rec: 'hnd' },
  shots: `
1 wide push | you:happy+call | #ring
.@receptionist cam dsk crash | rec:flat+call | #ding
2 cu rec crash | rec:flat+pointup | #tick ; #boom@exactly
3 cam clk crash | - | #clock
.@He's cu you crash | you:shock+call | #wah
4 cu rec crash | rec:sus+type | #typefast:.5
5 cu you crash | you:nerv+call | #heart
6 cu rec crash | rec:sus+chin | #badum
7 cu you crash | you:happy+fingers | #ding
8 cu rec crash | rec:flat+write | #scrib ; #wrong
9 wide crash | you:tired+call | !wai ; #sad:.5 ; #clock
.@It's cu you crash | you:dead+call | #bell ; #wah@Monday
10 cu rec crash | rec:flat+type | !nowai ; #typefast:.4
.@It's cam dsk crash | rec:rest | !slt ; #ding ; #badum@Swindon
11 cu you crash | you:rage+bothup | #boom
12 cam dsk crash | rec:flat+shrug | !gne ; #wrong ; #wah
13 cam clk crash | - | !nxt ; !nosl ; #clock ; #riser
.@he cu you crash | you:evil+call+focus | #ring ; #boom@eight
14 cu rec crash | rec:shock+gasp | #scratch
15 cu you crash | you:smug+dust | box:First come, first served~white~330 ; #tick
.@They cu you crash | you:sus+pointcam | #sting@deadline
.@So wide crash | you:proud+hips | #ding
16 cu rec crash | rec:smile+present | #ding
.@He's cam wtg crash | you:at>wt+sit=.46+sleep+rest | #clock ; #snore
17 cam wtg push | you:happy+thumbs | #ding
`,
};
D4['415'] = {
  mood: 'warm', title: 'YOUR NAN\n*DOES THE INTERVIEW*', end: { mode: 'hire', who: 'nan,you', arm: ['offer', 'eat'] }, stk: { q: 'So what is it you do, love?' }, music: 'folk',
  cast: { you: ['s2 h:side/ginger t:suit/navy/white/red l:navy f:black', -.62, .15, 32, { to: 'nan', seat: .48, base: 'sit' }], nan: ['s2 h:bun/grey t:dress/lilac l:grey f:pink g lash scarf:teal', .66, .1, -30, { to: 'you', seat: .48, base: 'sit' }] },
  set(s) {
    room2(s, 0, '#a5683f', '#d8b8a0', { logo: [-1.6, 3.5], sk: '#f4ead8' }); s.add(PR.table(1.6, .8, .76, '#8a5a34', { x: 0, z: .4 }), R(1.5, .012, .7, '#ffffff', 0, .765, .4, .01), PR.chair(-.62, .05, { c: '#6b4426' }), PR.chair(.66, 0, { c: '#6b4426' }), PR.shelf(2.2, -2.6, { w: 1.2, h: 2.0 }), PR.curtain(.6, 1.8, '#e58aa8', -.75, 1.5, -2.8), PR.curtain(.6, 1.8, '#e58aa8', .75, 1.5, -2.8), PR.win(0, 2.3, -2.88, 0, { w: 1.3, h: 1.4 }), PR.clock(1.4, 3.0, -2.88, { r: .24 }), ...N(5, i => G(R(.3, .36, .03, '#d9a92f', 0, -.18, 0, .01), B(.24, .3, .034, ['#8fc8e8', '#ffd98a', '#c8e8b0'][i % 3], 0, -.15, .002), S(.05, '#e8c0a0', 0, .02, .03, 1)).at(-2.5 + (i % 3) * .42, 2.2 + (i / 3 | 0) * .48, -2.86)));
    const pl = G(PR.plate(.24), ...N(9, i => S(.065, '#e8c060', cos(i * .7) * .11 * (i % 3 ? 1 : .2), .06 + (i / 5 | 0) * .06, sin(i * .7) * .11, 1))).at(-.35, .775, .5); s.add(pl); const big = N(16, i => { const m = S(.08, '#e8c060', -.35 + cos(i * 1.3) * .14, .92 + (i / 5 | 0) * .1, .5 + sin(i * 1.3) * .14, 1); s.add(m); return m; }); s.add(G(S(.17, '#5f9ad0', 0, .14, 0, 2), tube([[.13, .12, 0], [.26, .18, 0], [.3, .28, 0]], .028, '#5f9ad0'), S(.03, '#ffd23f', 0, .32, 0, 1)).at(.45, .775, .55)); const cb = s.prop('cbt', G(B(1.7, .06, .8, '#8a93a3', 0, 0, 0), ...N(6, i => [PR.mug(-.6 + i * .24, .06, 0, { c: ['#e0383e', '#ffd23f', '#5fb0ff'][i % 3] })][0]), sign('50p EACH', .6, .24, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .01 }, 0, .42, .1))); cb.at(20, .9, -.6); s.add(PR.floor(12, 8, '#7ab05a').at(20, 0, 0), PR.car(20, -2.2, { c: '#8a5ad0', ry: PI / 2 }), cb, ...[-1, 1].map(q => rod([20 + q * .7, 0, -.6], [20 + q * .7, .9, -.6], .03, '#8a93a3')), bunting(18, 22, 3.3, -2.6), stkLogo(1.1, 20, 2.75, -2.6, 0, { bg: '#2f5bff' }), rod([19.5, 0, -2.65], [19.5, 2.7, -2.65], .03, '#8a90a0'), rod([20.5, 0, -2.65], [20.5, 2.7, -2.65], .03, '#8a90a0'));
    const bd = s.prop('bed', G(PR.room(6, 5, 4, { f: '#8a6a5a', w1: '#5a7aa8', skirt: '#ffffff' }), R(1.5, .5, 2.0, '#8a5a34', .7, 0, -1.2, .04), R(1.4, .2, 1.9, '#e0383e', .7, .5, -1.15, .06), ...N(22, i => { const r = rng('bd' + i); return R(.3 + r() * .2, .1, .26, ['#ffd23f', '#1f9d55', '#ff8fc0', '#5fb0ff', '#ffffff'][i % 5], -1.9 + r() * 3.2, .02 + (i % 4) * .08, -1.8 + r() * 2.3, .04).ry(r() * 3); }), PR.pint(-1.2, .1, .6, {}), stkPoster('10 MINS\nA DAY', .8, 1.0, -1.4, 2.8, -2.4)).at(40, 0, 0)); s.add(bd); s.mark('cb', 20.2, -1.25, 0);
    s.cam('plt', [-.1, 1.45, 1.75], [-.35, .92, .45], 42); s.cam('cbt', [20.1, 1.7, 3.6], [20.1, 1.35, -.6], 44); s.cam('bed', [40, 1.9, 4.2], [40, .9, -.6], 46); s.cams.wide = { eye: [0, 1.75, 5.2], look: [0, 1.4, 0], fov: 42 };
    return (t, c) => { s.now = t; pl.visible = c.on('plt'); big.forEach((m, i) => m.visible = c.on('mor') && i < 16); };
  },
  shots: `
1 wide push | you:proud+deskfold, nan:smile | #ding
2 cu nan crash | nan:sus+hips | #tick
3 cu you crash | you:smile+stop2 | #heart
4 cu nan crash | nan:flat+pointcam | #boom ; #badum
5 cam plt crash | - | !plt ; #thud ; #pop
.@He cu you crash | you:shock+gasp | #whoosh ; #squeak
6 cu nan crash | nan:smile+chin | #tick
7 cu you crash | you:proud+present | #level
8 cu nan crash | nan:cringe+ears | #scratch
9 cu you crash | you:think+fingers | #tick
10 cu nan crash | nan:star+heart | #ding
.@Like cam cbt crash | nan:at>cb+stand+happy+present | #cash
11 cu you crash | nan:at>.66/.1/-30+sit=.48, you:wow+pointcam | #spark
12 wide crash | you:proud+hips, nan:happy+clap | #fanfare
.@If cu nan crash | nan:proud+dust | #ding ; #ding@whole
13 cu nan crash | nan:sus+pointcam | #sting
14 cu you crash | you:smug+chin | #tick
15 cu nan crash | nan:flat+cross | #scratch
.@bedroom cam bed crash | - | #crash ; #wah
16 wide crash | nan:smile+rest, you:nerv | !mor ; #wind ; #pop
17 cu nan crash | nan:smile+heart | #harp
18 cu you crash | you:love+heart | #heart
.@first cam plt crash | - | #thud ; #ding
`,
};
D4['416'] = {
  mood: 'day', title: 'UNEXPECTED ITEM\n*IN YOUR CV*', end: { mode: 'cv', who: 'you', arm: ['cheer'] }, stk: { from: 38, to: 94 }, music: 'chip*.95',
  cast: { you: ['s1 h:fringe/black t:suit/grey/white/green l:grey f:brown', -.6, .55, 30, { to: 'cam' }], till: ['s1 h:bald t:sweater/black', 0, -9, 0, { to: 'cam' }], man: ['s4 h:buzz/black t:vest/navy/orange l:navy lan:orange/STAFF f:black', 9, .1, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#d8dce4'), PR.wall(12, 5, '#8fc8a0', 0, -3.0, 0, { skirt: '#ffffff' }), stkLogo(1.4, 0, 3.9, -2.9, 0, { bg: '#2f5bff', glow: 1 }), sign('10 SKILLS OR FEWER', 2.4, .4, { bg: '#e0383e', c: '#ffffff', font: 'Anton' }, 0, 3.3, -2.9), ...[-3.0, 3.0].map(q => PR.shelf(q, -2.6, { w: 1.6, h: 2.2, n: 5, pal: ['#e0383e', '#ffd23f', '#1f9d55', '#5fb0ff', '#ff8fc0'] }))); const M = c => c.on('off') ? ['TAKE YOUR', 'OFFER', '#1f9d55'] : c.on('ok') ? ['TUCK SHOP', '£40 to £200', '#1f9d55'] : c.on('nr2') ? ['PEOPLE PERSON', 'NOT RECOGNISED', '#e0383e'] : c.on('nr') ? ['HARD WORKER', 'NOT RECOGNISED', '#e0383e'] : c.on('wt') ? ['PLEASE', 'WAIT', '#ff8a1f'] : c.on('unx') ? ['UNEXPECTED', 'EXPERIENCE', '#e0383e'] : ['PLACE YOUR', 'EXPERIENCE', '#2f5bff']; const mc = s.prop('mch', G(R(.95, 1.0, .7, '#e6e9f2', 0, 0, 0, .06), R(.95, .06, .7, '#23252f', 0, 1.0, 0, .02), B(.5, .015, .3, '#ff3a3a@.7', 0, 1.06, .1), R(.12, .7, .12, '#aeb7c4', 0, 1.0, -.25, .03), R(1.05, .74, .1, '#23252f', 0, 1.6, -.2, .05), texq(.95, .64, (g, w, h) => { const q = M(s.ctl(s.now || 0)); g.fillStyle = q[2]; g.fillRect(0, 0, w, h); block(g, q[0], w * .06, h * .1, w * .88, h * .32, { font: 'InterX', c: '#fff' }); block(g, q[1], w * .06, h * .48, w * .88, h * .38, { font: 'InterX', c: '#fff' }); }, 0, 1.97, -.142, 0, { dyn: 1, glow: 1, res: 420 }), C(.03, .03, .5, '#aeb7c4', .6, 2.0, -.2, 8))).at(.35, 0, -.55); s.add(mc); const lt = S(.12, '#ff3a3a!', .95, 2.6, -.75, 1), lg = S(.12, '#3aff7a!', .95, 2.6, -.75, 1); s.add(lt, lg, R(.75, .7, .7, '#c9ccd4', 1.35, 0, -.55, .04), sign('BAGGING AREA', .7, .16, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .01 }, 1.35, .5, -.19));
    const bags = [sign('2 WEEKS\nGARAGE', .5, .34, { bg: '#ffd23f', c: '#1b1626', font: 'InterX' }), sign('TUCK SHOP\n£40 to £200', .6, .36, { bg: '#1f9d55', c: '#fff', font: 'InterX' })]; bags.forEach((b, i) => { b.position.set(1.35, .92, -.5); b.rotation.x = -.35; s.add(b); }); const env = s.prop('ofr', PR.envelope('OFFER', { w: .62 })); env.position.set(.35, 1.2, .0); s.add(env); s.prop('kc', G(R(.2, .13, .01, '#ff8a3a', 0, -.06, 0, .01)), [0, .05, .05, 0, 0, 0]).at(0, -6, 0); s.mark('mn', 1.1, .35, -150); s.mark('yo', -.6, .55, 30);
    s.cam('mch', [.4, 1.85, 2.4], [.4, 1.7, -.6], 42); s.cam('bag', [1.0, 1.75, 1.6], [1.1, 1.05, -.55], 44); s.cams.wide = { eye: [.2, 1.8, 5.2], look: [.2, 1.6, -.2], fov: 42 };
    return (t, c) => { s.now = t; const g = c.on('ok'); lg.visible = g; lt.visible = !g && (t * 3 % 1) < .55; bags[0].visible = vis(c, 'gar', 'wt'); bags[1].visible = c.on('ok'); env.visible = c.on('off'); env.position.y = 1.35 + .04 * sin(t * 4); };
  },
  shots: `
1 wide push | you:nerv+pocket | #ding
.@self-checkout cam mch crash | - | #beep
2 cam mch crash | - | #beep
3 cu you crash | you:proud+pinch | #ding
4 cam bag crash | - | !gar ; !unx ; #beep ; #wrong
5 cu you crash | you:rage+present | #boom
6 cam mch crash | - | !wt ; #beep ; #alarm:.3
7 wide crash | man:at>mn+flat+give+hold=kc, you:sus | #tick ; #beep@card
.@leaves wide crash | man:walk>3.4/.6+rest, you:sad+wave | #wah
8 cu you crash | you:star+hips | #ding
9 cam mch crash | - | !nr ; #wrong
10 cu you crash | you:nerv+shrug | #tick
11 cam mch crash | - | !nr2 ; #wrong
.@Everybody cu you crash | you:cringe+headhold | #badum
12 cu you crash | you:think+chin | #tick ; #riser
13 cu you crash | you:focus+fingers | #cash
.@two cam mch crash | - | !ok ; #right
14 cam mch crash | - | #beep ; #ding
15 wide crash | you:shock+cheer | #fanfare
16 cu you crash | you:smug+no | #wrong@Nice ; #right@Numbers
.@What wide crash | you:happy+present | box:What. How much. What changed.~white~330 ; #ding
17 cam mch crash | - | !off ; #beep ; #fanfare
18 wide push | you:star+cheer | #ding
`,
};
D4['417'] = {
  mood: 'day', title: 'THE POST-INTERVIEW\n*PRESS CONFERENCE*', end: { mode: 'oa', who: 'you,boss', arm: ['cheer', 'cross'] }, stk: { qs: [['17 × 4', ['58', '64', '68', '72'], 2], ['23 × 6', ['138', '128', '148', '132'], 0]], per: 1 }, music: 'stadium*.95',
  cast: { boss: ['s2 h:slick/grey t:puffer/black l:black lan:white/COACH f:black', .5, -.3, 0, { to: 'cam', seat: .5, base: 'sit' }], you: ['s3 h:curtain/brown t:suit/royal/white/ylw l:navy'.replace('/ylw', '/yellow'), -.6, -.3, 0, { to: 'cam', seat: .5, base: 'sit' }], press: ['s6 h:pony/black t:shirt/teal/white l:navy lash', 20, .3, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(10, 8, '#3a4256'), PR.wall(10, 5, '#1f3a7a', 0, -1.7), ...N(15, i => stkLogo(.62, -2.1 + (i % 5) * 1.05, 1.5 + (i / 5 | 0) * .75, -1.62, 0, i % 2 ? { bg: '#ffffff' } : { bg: '#2f5bff' })), PR.table(3.0, .7, .78, '#23252f', { x: 0, z: .35 }), R(2.9, .7, .05, '#2f5bff', 0, .06, .7, .01), sign('POST-INTERVIEW', 1.7, .3, { bg: '#2f5bff', c: '#fff', font: 'InterX', d: .01 }, 0, .42, .74), ...[-.6, .5].flatMap(x => [rod([x, .78, .5], [x + .02, 1.05, .35], .012, '#8a90a0'), S(.05, '#23252f', x + .02, 1.08, .34, 1)]), ...N(4, i => PR.bottle(-.95 + i * .62, .78, .5, '#5fb0ff', .24))); const pr = N(5, i => s.extra(randSpec(rng('pr' + i)), 18.7 + i * .66, -.7 - (i % 2) * .4, 0, { act: 'phone' })); s.add(PR.floor(9, 7, '#3a4256').at(20, 0, 0), PR.wall(9, 5, '#2a3350', 20, -2.2), stkLogo(1.2, 20, 3.2, -2.1, 0, { bg: '#2f5bff' })); const fl = N(6, i => { const m = D(.35, '#ffffff@.8', 18.6 + i * .56, 1.5 + (i % 2) * .3, -.3, 14); s.add(m); return m; }); s.prop('mic', G(C(.03, .025, .22, '#23252f', 0, -.12, 0, 10), S(.05, '#8a90a0', 0, .13, 0, 1)), [0, .05, .05, .6, 0, 0]).at(0, -6, 0);
    s.add(PR.room(6, 5, 4, { f: '#5a6270', w1: '#c8b8e0', skirt: '#ffffff' }).at(40, 0, 0), stkPoster('WATCH IT\nBACK', .8, 1.0, 38.6, 2.9, -2.4), stkLogo(1.0, 41.6, 3.2, -2.4, 0, { bg: '#2f5bff' }), lab(s, c => { const q = c.cue('um'); return 'UM: ' + (q < 0 ? 41 : Math.max(3, Math.round(41 - q * 22))); }, 1.3, .46, 40, 2.9, -2.38, 0, { bg: '#1b1626', c: '#ffd23f' }), PR.phone('hire', 40.0, 1.35, -1.0, { h: 1.0, o: {} })); s.add(PR.floor(30, 20, '#4a9a4a').at(60, 0, 0), ...N(5, i => B(30, .01, 1.8, '#54a854', 60, .004, -8 + i * 3.6)), B(16, 5, .3, '#2a3350', 60, 0, -7), stkLogo(2.0, 60, 4.2, -6.7, 0, { bg: '#2f5bff', glow: 1 })); const cr = N(44, i => { const g = G(S(.2, ['#e8c0a0', '#8a5a3a', '#c89068'][i % 3], 0, .3, 0, 1), R(.44, .4, .3, ['#2f5bff', '#ffffff', '#ffd23f'][i % 3], 0, -.15, 0, .06)); g.position.set(55.5 + (i % 11) * .9, 1.0 + (i / 11 | 0) * .75, -6.4 + (i / 11 | 0) * .02); s.add(g); return g; }); const mum = s.extra('s3 h:long/brown t:dress/pink l:pink lash', 61.4, -1.0, -30, { act: 'cheer' }); s.mark('pt', 60, .4, 0); s.mark('rb', 41.0, .3, -30); s.mark('ry', 38.95, .3, 30);
    s.cam('prs', [20, 1.75, 4.2], [20, 1.55, 0], 42); s.cam('rvw', [40, 1.85, 4.6], [40, 1.7, -.6], 44); s.cam('pit', [60, 1.5, 5.0], [60, 1.75, -1], 46); s.cams.wide = { eye: [0, 1.6, 4.9], look: [0, 1.4, 0], fov: 42 };
    return (t, c) => { s.now = t; fl.forEach((m, i) => { m.visible = ((t * 2.3 + i * .37) % 1) < .08; }); cr.forEach((g, i) => g.position.y = 1.0 + (i / 11 | 0) * .75 + (c.on('goal') ? .3 * abs(sin(t * 7 + i)) : .02 * sin(t * 3 + i))); mum.visible = c.on('mum'); if (c.on('mum')) mum.position.set(lerp(63.5, 60.95, eo(cl(c.cue('mum') / .7))), .12 * abs(sin(t * 8)), .2); };
  }, hold0: { press: 'mic' },
  shots: `
1 wide push | boss:flat+cross, you:sad+droop | #shutter ; #shutter@post-match
2 cam prs crash | press:sus+show+hold=mic | #shutter
3 cu boss crash | boss:tired+rest | #tick
.@lad's cu boss crash | boss:rage+present | #thud
4 cu press crash | press:flat+show+hold=mic | pop:17 × 4~yellow~380~240 ; #ding
5 cu boss crash | boss:sweat+shrug | #tick
6 cu press crash | press:sus+show+hold=mic | pop:THURSDAY~red~380~190 ; #wrong
7 cu boss crash | boss:flat+hug | #heart
.@He'll cu you crash | you:cry+droop | #sad:.5
8 cu press crash | press:shock+show+hold=mic | #shutter ; #sting@Mum
9 cu boss crash | boss:flat+stop | #badum
10 wide crash | press:rest, you:cringe+facepalm, boss:nerv | #shutter ; #wah
11 cam rvw crash | boss:at>rb+stand+focus+chin, you:at>ry+stand+focus+write | #rewind
12 cu boss crash | boss:focus+count+fingers | #count
.@We've cam rvw crash | boss:proud+thumbs, you:happy+fist | !um ; #count ; #ding@three
13 cam pit crash | you:at>pt+focus+hips, boss:at>9/-9 | #whistle ; #crowd
14 cu you crash | you:rage+bothup | pop:68~green~380~300 ; #boom ; #right
15 cam pit crash | you:star+cheer | !goal ; #cheer ; #fanfare ; conf
.@There's cam pit crash | you:shock | !mum ; #cheer:.5
.@It's cu you crash | you:love+hug | #heart
16 cam pit push | you:happy+cheer | #cheer:.4
`.replace('boss:focus+count+fingers', 'boss:focus+fingers'),
};
D4['418'] = {
  mood: 'warm', title: 'YOUR INTERVIEWER\n*IS A CAT*', end: { mode: 'hire', who: 'you', arm: ['hug'] }, stk: { q: 'Any questions for us? (She is asleep.)' }, music: 'lofi*1.1',
  cast: { you: ['s4 h:side/black t:suit/teal/white/orange l:teal f:brown', -.55, .2, 28, { to: 'cat', seat: .48, base: 'sit' }] },
  set(s) {
    room2(s, 0, '#8a6a9a', '#f0c890', { logo: [-1.5, 3.4] }); s.add(PR.table(1.7, .9, .76, '#6b4426', { x: .1, z: .35 }), PR.chair(-.55, .1, { c: '#3f6f8a' }), PR.shelf(2.3, -2.6, { w: 1.1, h: 2.2 }), PR.plant(-2.6, -2.2, { h: 1.3 }), sign('HEAD OF HIRING', 1.6, .3, { bg: '#1b1626', c: '#ffd23f', font: 'InterX' }, .6, 3.0, -2.88)); const dr = G(PR.door(0, 0, 0, 0, { c: '#2f6f86', w: 1.0, h: 2.2 })).at(1.2, 0, -2.85); s.add(dr); const gap = B(.92, 2.1, .02, '#fff3c0!', 1.2, .02, -2.84); s.add(gap);
    const body = '#e8913a', dk = '#c8702a'; const ct = G(R(.34, .4, .46, body, 0, 0, -.08, .12), R(.3, .1, .3, '#fff3e0', 0, .0, .08, .04), ...[-1, 1].map(q => R(.1, .1, .16, '#fff3e0', q * .1, 0, .2, .04))); const hd = G(R(.42, .34, .34, body, 0, 0, 0, .1), R(.2, .12, .06, '#fff3e0', 0, .05, .16, .03), S(.028, '#ff8fa0', 0, .16, .2, 0), ...[-1, 1].flatMap(q => [C(0, .09, .16, body, q * .14, .31, 0, 4), C(0, .05, .1, '#ff8fa0', q * .14, .32, .03, 4), ...[0, 1].map(k => rod([q * .1, .12 + k * .03, .18], [q * .3, .1 + k * .07, .17], .004, '#ffffff'))])).at(0, .36, .08); const eo_ = [-1, 1].map(q => G(S(.05, '#d8f060', q * .1, .21, .16, 1), S(.026, '#1b1626', q * .1, .21, .2, 0).sc(.5, 1.2, .8))); const es = [-1, 1].map(q => rod([q * .14, .21, .19], [q * .06, .2, .19], .009, '#1b1626')); hd.add(...eo_, ...es); const tail = tube([[0, .1, -.3], [.12, .16, -.44], [.2, .34, -.46], [.16, .5, -.42]], .04, dk); const lan = G(sign('BOSS', .16, .1, { bg: '#2f5bff', c: '#fff', font: 'InterX', d: .01 })).at(0, .27, .2); ct.add(hd, tail, lan); const cat = s.prop('cat', G(ct)); cat.at(.62, .76, .3); cat.scale.setScalar(1.25); s.add(cat);
    const cv = held('CV', .32, .42, { font: 'Anton' }); s.add(cv); s.cam('cat', [.25, 1.45, 2.3], [.6, 1.15, .3], 38); s.cam('flr', [.9, 1.5, 2.6], [.75, .55, .6], 46); s.cam('dor', [.7, 1.6, 2.2], [1.05, 1.0, -2.4], 48); s.cam('lap', [-.5, 1.4, 2.8], [-.45, 1.1, .3], 40); s.cams.wide = { eye: [0, 1.75, 5.0], look: [0, 1.35, 0], fov: 42 };
    return (t, c) => { s.now = t; const n = c.n('psh'), q = c.cue('psh'), a = c.on('dor') && !c.on('bck'), lp = c.on('lap'); const k = cl(q / .55); const on = n === 0 || (n === 1 && c.on('pk') && c.cue('pk') > .4 && c.cue('pk') < 99 && c.n('psh') === 1); if (on) { cv.position.set(.22, .785, .62); cv.rotation.set(-PI / 2, 0, .1); } else { cv.position.set(lerp(.22, .85, k), Math.max(.03, .79 - max0(q - .18) ** 2 * 9), lerp(.62, 1.0, k)); cv.rotation.set(-PI / 2 + (k < 1 ? k * 5 : 0), 0, .1 + k * 1.2); } cv.visible = !lp; const sh = c.on('slp') && !c.on('wak') || lp; es.forEach(m => m.visible = sh); eo_.forEach(m => m.visible = !sh); hd.rotation.y = lp ? .2 : a ? 0 : q >= 0 && q < .7 ? -.5 : -.45 + .1 * sin(t * .9); hd.rotation.x = q >= 0 && q < .7 ? .3 : 0; tail.rotation.y = .4 * sin(t * 2.1); if (lp) { cat.position.set(-.55, .72 + .01 * sin(t * 3), .62); cat.rotation.y = .5; } else if (a) { cat.position.set(1.15, 0, -1.9); cat.rotation.y = .25; } else { cat.position.set(.62, .76, .3); cat.rotation.y = q >= 0 && q < .6 ? -.3 : 0; } const o = c.on('dor'); dr.rotation.y = o ? -1.3 * eo(cl(c.cue('dor') / .4)) : 0; gap.visible = o; };
  },
  shots: `
1 wide push | you:proud+deskfold | #ding
.@cat cam cat crash | - | #boing ; #ding
2 wide | you:nerv+smile | #tick
.@She#2 cam cat crash | - | #tick
.@pushes cam flr crash | you:shock | !psh ; #slide ; #thud ; #paper
3 cu you crash | you:nerv+give | !pk ; #paper
4 cam flr crash | - | !psh ; #slide ; #thud ; #badum
5 cu you crash | you:smile+thumbs | #tick
6 cam cat crash | - | !slp ; #snore ; #ding@good
.@or cam cat crash | - | #badum
7 cu you crash | you:sus+chin | #tick
8 cam dor crash | you:rest | !wak ; !dor ; #door ; #scratch
.@She cam dor crash | - | #wind ; #wah
9 wide crash | you:nerv+deskfold | !bck ; #wind ; #clock
.@That's cu you crash | you:sweat+deskfold | #heart
.@Nobody cam cat crash | - | #clock ; #wind
.@just cu you crash | you:spiral+talk | #heart
10 cu you crash | you:scared+present | #bell ; #badum@swan
11 cu you crash | you:shock+stop2 | #boom
.@Finish wide crash | you:closed+deskfold | box:Finish. Then stop.~white~330 ; #ding
12 cam cat crash | - | #clock ; #tick@Four
13 cam lap crash | you:shock | !lap ; #boing ; #heart
14 cu you crash | you:star+rest | #ding
15 cam lap crash | you:flat | #snore ; #badum@Thursday
16 cam lap push | you:love+hug | #harp
`,
};
D4['419'] = {
  mood: 'day', title: '"ANY WAFFLE\n*IN THE BAG?"*'.replace('"ANY WAFFLE\n*IN THE BAG?"*', 'SECURITY FOUND\n*WAFFLE IN HIS CV*'), end: { mode: 'cv', who: 'you,sec', arm: ['show', 'thumbs'].map((x, i) => i ? x : 'cheer') }, stk: { from: 34, to: 91 }, music: 'spy*.95',
  cast: { sec: ['s2 h:buzz/blond t:shirt/navy/white l:navy lan:orange/SECURITY f:black', .75, -.2, -20, { to: 'you' }], you: ['s3 h:afro/black t:sweater/lime l:navy f:white', -.7, .55, 32, { to: 'sec' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#aeb7c4'), PR.wall(12, 5, '#8fa8d8', 0, -3.0, 0, { skirt: '#ffffff' }), stkLogo(1.3, -.6, 3.9, -2.9, 0, { bg: '#2f5bff', glow: 1 }), sign('CV SECURITY', 2.0, .4, { bg: '#ffd23f', c: '#1b1626', font: 'InterX' }, -.4, 3.4, -2.9), ...[-2.9, 2.9].map(q => PR.plant(q, -2.4, { h: 1.2 }))); const ar = G(...[-.62, .62].map(q => R(.2, 2.4, .5, '#e6e9f2', q, 0, 0, .05)), R(1.44, .26, .5, '#e6e9f2', 0, 2.4, 0, .05), texq(.8, .16, (g, w, h) => { const c = s.ctl(s.now || 0); block(g, c.on('red') && !c.on('grn') ? 'WAFFLE' : 'CLEAR', 0, 0, w, h, { font: 'InterX', c: c.on('red') && !c.on('grn') ? '#e0383e' : '#1f9d55' }); }, 0, 2.53, .26, 0, { dyn: 1, res: 420 })).at(-1.05, 0, -1.5); const rl = S(.12, '#ff3a3a!', -1.05, 2.82, -1.5, 1), gl = S(.12, '#3aff7a!', -1.05, 2.82, -1.5, 1); s.add(ar, rl, gl, R(1.9, .78, .8, '#5a6478', .85, 0, -1.3, .04), R(1.9, .05, .66, '#23252f', .85, .78, -1.3, .02), R(.95, .75, .85, '#e6e9f2', 1.2, .83, -1.35, .06));
    const w = (tx, bg, c = '#fff') => sign(tx, 1.15, .32, { bg, c, font: 'InterX', d: .03 }); const wd = [w('PASSIONATE', '#e0383e'), w('PASSIONATE', '#e0383e'), w('DYNAMIC', '#ff8a1f'), w('SELF-STARTER', '#ff8a1f'), w('SYNERGY', '#8a5ad0')]; const tb = G(R(1.9, .06, .9, '#c9ccd4', 0, .78, 0, .02), ...[-.85, .85].map(q => B(.06, .78, .8, '#8a93a3', q, 0, 0))).at(20, 0, 0); s.add(PR.floor(9, 7, '#aeb7c4').at(20, 0, 0), PR.wall(9, 5, '#8fa8d8', 20, -2.4, 0, { skirt: '#ffffff' }), stkLogo(1.1, 20, 3.4, -2.3, 0, { bg: '#2f5bff' }), tb, ...wd.slice(0, 4)); wd.slice(0, 4).forEach((m, i) => { m.position.set(20 + [-.32, .3, -.3, .32][i], .98 + (i % 2) * .34, .1 + (i % 2) * -.1); m.rotation.z = [.06, -.08, .05, -.05][i]; });
    const bin = G(C(.48, .4, .95, '#5a5f6e', 0, 0, 0, 20), C(.5, .5, .06, '#474c5a', 0, .93, 0, 20), sign('VAGUE', .6, .2, { bg: '#e0383e', c: '#fff', font: 'InterX' }, 0, .5, .47)).at(40.35, 0, -.2); s.add(PR.floor(9, 7, '#aeb7c4').at(40, 0, 0), PR.wall(9, 5, '#8fa8d8', 40, -2.4, 0, { skirt: '#ffffff' }), stkLogo(1.1, 40, 3.4, -2.3, 0, { bg: '#2f5bff' }), bin, wd[4]); s.add(...N(5, i => { const m = w(['HARD-WORKING', 'TEAM PLAYER', 'GO-GETTER', 'LEVERAGE', 'DYNAMIC'][i], ['#e0383e', '#ff8a1f', '#1f7ad0', '#c23a8a', '#ff8a1f'][i]).at(40.35 + (i - 2) * .06, 1.05 + i * .13, -.25); m.scale.setScalar(.72); m.rotation.z = (i - 2) * .22; return m; })); wd[4].position.set(39.55, 1.25, .45); wd[4].scale.setScalar(.6); s.extra('s1 h:long/ginger t:dress/navy l:navy lash', 39.45, .1, 40, { act: 'hug' }); const bg = s.prop('bgx', G(R(.4, .32, .2, '#2f5bff', 0, -.16, 0, .06), T(.08, .016, '#1b1626', 0, .2, 0, 12)), [0, -.24, .04, 0, 0, 0]); bg.at(0, -6, 0); s.mark('arc', -1.05, -2.3, 0); s.mark('ot', -1.0, .3, 0);
    s.cam('arc', [-.7, 1.8, 2.9], [-.8, 1.65, -1.4], 46); s.cam('tbl', [20, 1.75, 3.0], [20, 1.15, 0], 44); s.cam('bin', [40, 1.75, 4.0], [40, 1.25, 0], 44); s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.65, -.4], fov: 42 };
    return (t, c) => { s.now = t; const r = c.on('red') && !c.on('grn'); rl.visible = r && (t * 4 % 1) < .55; gl.visible = c.on('grn'); wd[2].visible = wd[3].visible = c.on('dyn'); wd[0].visible = wd[1].visible = !c.on('dyn'); };
  },
  shots: `
1 wide push | sec:flat+hips, you:happy+wave | #ding ; #plane:.4
2 cu sec crash | sec:flat+give | #tick ; #sting@waffle
3 cu you crash | you:nerv+shrug | #heart
4 cam arc crash | you:at>-1.05/-1.0/0+shock+surrender | !red ; #alarm:.5 ; #wrong
5 cu sec crash | you:at>-.7/.55/32, sec:flat+pointcam | #scratch
.@passionate cam tbl crash | sec:at>20.95/-.75/-25, you:at>9/-9 | #slide ; #boom@Twice
6 cu you crash | sec:at>.75/-.2/-20, you:at>-.7/.55/32+shock+no | #badum
7 cu sec crash | sec:sus+pinch | #tick
8 cam tbl crash | sec:at>20.95/-.75/-25, you:at>19.05/-.75/25+sad+present | !dyn ; #slide ; #wah@gift
9 cu sec crash | sec:flat+cross | #wrong
10 cam bin crash | sec:at>9/-9, you:at>9/-9 | #crash ; #paper
.@There's cam bin crash | - | #heart ; #wah@synergy
11 cu sec crash | sec:at>.75/-.2/-20+flat+fingers | #tick
12 cu you crash | you:at>-.7/.55/32+cringe+pointup | #heart
13 cu sec crash | sec:flat+pointcam | #clock ; #boom
14 cu you crash | you:think+scratch+chin | #tick ; #paper
.@one wide crash | you:proud+hold=bgx | #ding
15 cu you crash | you:proud+fingers+drop | #level
.@Ninety cu you crash | you:star+present | pop:90 PEOPLE~green~380~190 ; #ding
16 cam arc crash | you:at>arc+walk>ot+happy+hold=bgx | !grn ; #right ; #wind
17 cu sec crash | sec:happy+salute | #plane:.4 ; #ding
18 wide push | you:at>-.7/.55/32+happy+hold=bgx, sec:smile+thumbs | #ding
`.replace('you:think+scratch+chin', 'you:think+chin'),
};
D4['420'] = {
  mood: 'day', title: 'YOUR HAIRDRESSER\n*DOES THE INTERVIEW*', end: { mode: 'hire', who: 'you,hair', arm: ['chin', 'present'] }, stk: { q: 'What does a good first month look like?' }, music: 'funk',
  cast: { you: ['s1 h:wild/brown t:robe/sky/white l:navy f:brown', 0, .25, 0, { to: 'cam', seat: .55, base: 'sit' }], hair: ['s2 h:quiff/pink t:vest/black/white l:black f:pink lash ear:gold lips:red', .62, -.35, -12, { to: 'cam' }] },
  set(s) {
    room2(s, 0, '#e8e0f0', '#5ac0b8', { logo: [0, 3.55] }); s.add(PR.swivel(0, .2, { c: '#e0383e', h: .5 }), ...[-1.9, 1.9].map(q => G(PR.swivel(q, -1.4, { c: '#e0383e' }), R(.9, 1.4, .05, '#d9a92f', q, 1.2, -2.86, .06), B(.78, 1.28, .06, '#cfe6ff', q, 1.26, -2.86))), sign('SHEAR LUCK', 1.7, .38, { bg: '#ff5fa0', c: '#fff', font: 'Anton' }, 0, 3.05, -2.88), B(2.0, .06, .4, '#ffffff', 0, 1.0, -2.6), ...N(7, i => C(.06, .06, .24, ['#ff5fa0', '#ffd23f', '#5fb0ff', '#1f9d55'][i % 4], -.8 + i * .26, 1.06, -2.6, 10))); const hr = N(16, i => { const r = rng('hr' + i); return R(.1, .02, .05, '#6b4a30', -.9 + r() * 1.8, .01, -.3 + r() * 1.3, .008).ry(r() * 3); }); s.add(...hr); s.prop('sci', G(rod([-.02, 0, 0], [.03, .26, 0], .012, '#c9ccd4'), rod([.02, 0, 0], [-.03, .26, 0], .012, '#c9ccd4'), T(.035, .01, '#ff5fa0', -.03, -.04, 0, 10), T(.035, .01, '#ff5fa0', .03, -.04, 0, 10)), [0, .05, .05, .3, 0, 0]).at(0, -6, 0); s.prop('mir', G(T(.26, .03, '#ffd23f', 0, .3, 0, 22), C(.25, .25, .02, '#cfe6ff', 0, 0, 0, 22).rx(PI / 2).at(0, .3, 0), C(.025, .025, .3, '#ffd23f', 0, -.12, 0, 8)), [0, .05, .06, 0, 0, 0]).at(0, -6, 0); const sal = s.prop('sal', lab(s, c => c.on('snp') ? '£18,000' : '£30,000', 1.3, .4, -.05, 2.75, -.6, 0, { bg: '#ffffff', c: '#1f9d55' })); s.add(sal); const bk = s.prop('bck', G(R(1.5, 1.5, .06, '#d9a92f', 0, -.75, 0, .08), R(1.36, 1.36, .07, '#cfe6ff', 0, -.68, 0, .06), G(R(.62, .62, .1, '#e8b48a', 0, -.42, .02, .08), ...N(9, i => i === 4 || i === 5 ? null : R(.2, .22, .1, '#6b4a30', -.24 + (i % 3) * .24, .04 - (i / 3 | 0) * .17, .06, .03)).filter(Boolean)))).at(20, 1.7, 0); s.add(bk, PR.wall(6, 6, '#5ac0b8', 20, -1.2), stkLogo(.9, 20, 2.8, -1.1, 0, { bg: '#2f5bff' }));
    s.cams.wide = { eye: [.2, 1.75, 5.0], look: [.2, 1.5, 0], fov: 42 };
    return (t, c) => { s.now = t; sal.visible = vis(c, 'sal', 'nosal'); hr.forEach((m, i) => m.visible = c.on('snp') || i < 5); };
  }, hold0: { hair: 'sci' },
  shots: `
1 wide push | you:nerv, hair:happy+wave | #ding ; #bell@hairdresser
2 cu hair crash | hair:star+hips | #heart
3 cu you crash | you:nerv+shrug | #tick
4 cu hair crash | hair:happy+show+hold=sci | #ding
5 cu you crash | you:proud+thumbs | #cash
6 cu hair crash | hair:wow+gasp+drop | #fire:.4 ; #badum@Hot
7 cu you crash | you:spiral+rest | #wind
.@He's wide crash | you:worry, hair:happy+talk | #clock
8 cu hair crash | hair:smile+pinch+hold=sci | #tick
9 cu you crash | you:sus | #scratch
10 cu hair crash | hair:evil+show+hold=sci | !sal ; #sting
11 wide crash | hair:smile+reach+hold=sci, you:shock | !snp ; #swish ; #cash
12 cu hair crash | hair:smile+show+hold=mir | !nosal ; #riser
13 cu hair crash | hair:star+show+hold=mir | #sting
14 ins bck crash | - | #wrong ; #wah
15 cu you crash | you:cringe+thumbs | #badum
16 cu you crash | you:shock+stop | #boom
.@At wide crash | you:think+chin, hair:sus | #ding
17 cu you crash | you:focus+present | #tick
18 cu hair crash | hair:love+heart+drop | #heart ; #fanfare
19 wide push | you:proud+thumbs, hair:happy+clap | #ding
`,
};
D4['421'] = {
  mood: 'day', title: '£1,000,000\n*OR 1p?*', end: { mode: 'streak', who: 'b,a', arm: ['cheer', 'droop'] }, stk: { from: 1, to: 30 }, music: 'bossa*1.1',
  cast: { a: ['s2 h:quiff/blond t:shirt/pink/white l:white f:brown g:shades', -.68, .55, 28, { to: 'cam' }], b: ['s5 h:braids/black t:sweater/teal l:tan f:white lash', .7, .55, -28, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(16, 8, '#e8d0a0'), B(40, .04, 20, '#3fa8d8', 0, -.02, -13), ...N(4, i => PR.cloud(-4 + i * 2.7, 4.6 + (i % 2) * .7, -11, 1.1)), stkLogo(1.3, 0, 4.0, -3.4, 0, { bg: '#2f5bff', glow: 1 }), rod([-.45, 0, -3.45], [-.45, 3.9, -3.45], .04, '#8a5a34'), rod([.45, 0, -3.45], [.45, 3.9, -3.45], .04, '#8a5a34')); const boat = c => G(poly([[-1.5, .55], [1.7, .55], [1.1, 0], [-1.2, 0]], .8, '#ffffff'), R(1.3, .5, .6, c, -.2, .55, 0, .08), R(.9, .16, .62, '#1b1626', -.1, .72, .01, .03), rod([-.9, 1.0, 0], [-.9, 1.9, 0], .025, '#c9ccd4'), poly([[0, 0], [.5, -.12], [0, -.26]], .02, c, -.88, 1.88, 0)); const b1 = boat('#e0383e'), b2 = boat('#ff8a1f'); s.add(b1, b2); const day = s.prop('day', lab(s, c => { const k = ['d30', 'd28', 'd20', 'd10', 'd5', 'd1'].find(q => c.on(q)); return k ? 'DAY ' + k.slice(1) : 'PICK ONE'; }, 1.5, .4, 0, 3.35, -3.3, 0, { bg: '#ffffff', c: '#1b1626' })), amt = s.prop('amt', lab(s, c => c.on('d30') ? '£5,368,709' : c.on('d28') ? '£1,342,177' : c.on('d20') ? '£5,242' : c.on('d10') ? '£5.12' : c.on('d5') ? '16p' : '1p', 2.3, .6, 0, 2.8, -3.3, 0, { bg: '#1b1626', c: '#4be08a' })); s.add(day, amt);
    s.prop('snd', G(R(.24, .05, .24, '#e8c998', 0, 0, 0, .02), R(.26, .03, .26, '#5fb04a', 0, .05, 0, .01), R(.24, .05, .24, '#e8c998', 0, .08, 0, .02)), [0, .05, .08, 0, 0, 0]).at(0, -6, 0); s.prop('sou', G(C(.14, .09, .1, '#ff8a3a', 0, 0, 0, 16), C(.12, .12, .01, '#c8303a', 0, .095, 0, 16)), [0, .06, .08, 0, 0, 0]).at(0, -6, 0); s.prop('pny', PR.coin(.09, '1p', '1p', '#c87a4a'), [0, .1, .03, 0, 0, 0]).at(0, -6, 0); s.prop('csh', G(...N(3, i => R(.34, .07, .17, '#7ac07a', 0, i * .075, 0, .01)), B(.06, .23, .18, '#ffffff', 0, 0, 0)), [0, .04, .08, 0, 0, 0]).at(0, -6, 0); const pil = N(60, i => { const r = rng('pl' + i); const m = PR.coin(.11, '1p', '1p', '#c87a4a'); m.position.set(.2 + (r() - .5) * 3.2, .1 + r() * r() * 1.3, -1.6 - r() * .9); m.rotation.set(r() * 3, r() * 3, 0); s.add(m); return m; });
    s.cam('brd', [.1, 2.6, 2.2], [0, 2.75, -3.3], 46); s.cam('bot', [-1.2, 1.7, 4.4], [-1.7, 1.2, -4.5], 44); s.cams.wide = { eye: [0, 1.85, 5.8], look: [0, 1.75, -.4], fov: 44 };
    return (t, c) => { s.now = t; [[b1, 'b1', -2.0, -5.4], [b2, 'b2', 1.6, -6.6]].forEach(([m, q, x, z]) => { const k = c.cue(q); m.visible = k >= 0; m.position.set(x + 5 * (1 - eo(cl(k / .8))), -.05 + .06 * sin(t * 1.8 + x), z); m.rotation.z = .03 * sin(t * 1.5 + x); }); const n = c.on('d30') ? 60 : c.on('d28') ? 24 : c.on('d20') ? 6 : 0; pil.forEach((m, i) => m.visible = i < n); };
  }, hold0: { a: 'csh', b: 'pny' },
  shots: `
1 wide push | a:happy+show+hold=csh, b:sus+chin | #cash ; #coin@penny
.@But cam brd crash | - | #coin ; #riser:.5
2 cu a crash | a:smug+show+hold=csh | #cash
3 cu b crash | b:smile+show+hold=pny | #coin
4 cam brd crash | - | !d1 ; #ding ; !d5@five ; #ding@Sixteen
5 cam bot crash | a:rest | !b1 ; #horn ; #splash
6 cam brd crash | - | !d10 ; #ding
7 cu b crash | b:proud+show+hold=snd | #badum
8 cu a crash | a:laugh+pointcam+drop | #laugh
9 cam brd crash | - | !d20 ; #count
.@He's cam bot crash | a:proud+hips | !b2 ; #horn ; #splash
10 cu b crash | b:flat+show+hold=sou | #badum
11 cam brd crash | - | !d28 ; #count ; #boom@million
12 cu a crash | a:shock+headhold | #scratch ; #wah
13 cam brd crash | - | !d30 ; #count ; #fanfare@million
14 cu b crash | b:smug+pointL+drop | #cash ; #horn
15 cu a crash | a:sad+pray | #heart
16 wide crash | a:cry+droop, b:proud+cross | #wind ; #boom@everything
17 wide push | b:happy+thumbs, a:sad+droop | #ding
`,
};
D4['422'] = {
  mood: 'day', title: '23 PEOPLE. 1 PITCH.\n*TWO SHARE A BIRTHDAY*', end: { mode: 'prob', who: 'ref,b', arm: ['droop', 'cheer'] }, stk: { from: 1, to: 20 }, music: 'stadium*.95',
  cast: { a: ['s6 h:bob/ginger t:puffer/white l:navy lash scarf:red', -.6, .5, 25, { to: 'cam' }], b: ['s4 h:curly/black t:hoodie/royal l:navy hat:beanie/yellow', .65, .5, -25, { to: 'cam' }], ref: ['s2 h:bald t:tee/black/yellow l:black mo:brown f:black', 20, .7, 0, { to: 'cam' }], goalie: ['s1 h:buzz/brown t:sweater/lime l:black glove:orange f:orange', 19.45, .4, 35, { to: 'striker' }], striker: ['s5 h:locs/black t:tee/red/white l:white f:yellow', 20.65, .4, -35, { to: 'goalie' }] },
  set(s) {
    s.add(PR.floor(30, 26, '#54a854').at(10, 0, -4), ...N(7, i => B(30, .008, 1.8, '#4a9a4a', 10, .002, -14 + i * 3.6)), B(.1, .012, 20, '#ffffff', 10, .004, -6), T(2.2, .05, '#ffffff', 20, .012, -3.5, 40).rx(PI / 2), B(18, 3.4, .3, '#2a3350', 10, 0, -15), stkLogo(2.4, 1, 3.0, -13, 0, { bg: '#2f5bff', glow: 1 }), stkLogo(1.6, 20, 3.3, -8, 0, { bg: '#2f5bff' }), B(3.6, .62, .1, '#2f5bff', 0, 0, 1.1), stkLogo(1.3, 0, .32, 1.17, 0, { bg: '#ffffff', d: .01 })); const goal = G(rod([-1.8, 0, 0], [-1.8, 2, 0], .05, '#ffffff'), rod([1.8, 0, 0], [1.8, 2, 0], .05, '#ffffff'), rod([-1.8, 2, 0], [1.8, 2, 0], .05, '#ffffff'), ...N(12, i => rod([-1.8 + i * .327, 2, 0], [-1.8 + i * .327, 0, -.8], .008, '#ffffff')), ...N(6, i => rod([-1.8, .3 + i * .3, -.7 + i * .12], [1.8, .3 + i * .3, -.7 + i * .12], .008, '#ffffff'))).at(20, 0, -6.4); s.add(goal); const ball = G(S(.16, '#ffffff', 0, 0, 0, 2), ...N(5, i => S(.05, '#1b1626', cos(i * 1.26) * .13, sin(i * 1.26) * .13, .06, 0))); s.add(ball);
    const pl = N(20, i => { const tm = i % 2; const e = s.extra(`s${1 + i % 6} h:${['crop', 'curly', 'buzz', 'pony', 'side'][i % 5]}/${['black', 'brown', 'blond', 'ginger'][i % 4]} t:tee/${tm ? 'red/white l:white' : 'royal/white l:royal'}`, -2.6 + (i % 7) * .87, -3.0 - (i / 7 | 0) * 1.5, (i * 47) % 60 - 30, { act: i % 3 ? '' : 'talk' }); return e; }); const e2 = N(8, i => s.extra(`s${1 + i % 6} h:${['crop', 'curly', 'buzz', 'side'][i % 4]}/${['black', 'brown', 'blond', 'ginger'][i % 4]} t:tee/${i % 2 ? 'red/white l:white' : 'royal/white l:royal'}`, 17.4 + (i % 4) * 1.75, -3.2 - (i / 4 | 0) * 1.2, 0, {}));
    const P = N(11, i => { const a = i / 11 * TAU; return [40 + cos(a) * 1.05, 1.75 + sin(a) * 1.05]; }); const dots = P.map((q, i) => S(.12, ['#e0383e', '#2f5bff'][i % 2], q[0], q[1], 0, 1)); const L = []; for (let i = 0; i < 11; i++) for (let j = i + 1; j < 11; j++) { const r = rod([P[i][0], P[i][1], -.06], [P[j][0], P[j][1], -.06], .012, '#ffd23f'); L.push(r); } s.add(PR.wall(7, 6, '#1f5a3a', 40, -.8), stkLogo(.9, 40, 3.45, -.7, 0, { bg: '#2f5bff' }), ...dots, ...L);
    s.cam('pit', [20, 1.75, 5.2], [20, 1.5, -.5], 46); s.cam('web', [40, 1.75, 4.6], [40, 1.7, 0], 40); s.cams.wide = { eye: [0, 1.9, 5.8], look: [0, 1.6, -1], fov: 44 };
    return (t, c) => { s.now = t; const n = c.on('all') ? 55 : c.on('n2') ? 19 : c.on('n1') ? Math.min(10, Math.floor(c.cue('n1') * 14)) : 0; const m2 = c.on('all') ? Math.min(55, 19 + Math.floor(c.cue('all') * 30)) : n; L.forEach((m, i) => m.visible = i < m2); const g = c.cue('goal'); const k = cl(g / .5); ball.position.set(lerp(21.5, 20.6, k), lerp(.16, 1.3, k) + (g > .5 ? -Math.min(1.1, (g - .5) * 2) : 0), lerp(-2.6, -6.7, k)); ball.rotation.x = -max0(g) * 9; };
  },
  shots: `
1 wide push | a:happy+pointL, b:happy+cheer | #crowd ; #whistle@referee
2 cu a crash | a:sus+chin | #tick
3 cu b crash | b:think+fingers | pop:23 / 365~yellow~380~210 ; #ding
.@So cu b crash | b:proud+shrug | pop:6%~yellow~380~300 ; #tick
4 wide crash | a:shock, b:shock | pop:MORE THAN HALF~green~300~170 ; #boom ; #wrong
5 cu b crash | b:shock+headhold | #scratch
6 cu a crash | a:sus+pointcam | #tick
.@Think cam web crash | - | #ding@pairs
7 cam web crash | - | !n1 ; #count ; !n2@next ; #count@next
.@Keep cam web crash | - | !all ; #riser ; #boom@handshakes
8 cu ref crash | ref:flat+write | #whistle
9 cu goalie crash | goalie:happy+thumbs | #tick
10 cu striker crash | striker:shock+gasp | #sting
11 cam pit crash | goalie:at>19.85/.3/60+love+hug, striker:at>20.2/.3/-60+love+hug, ref:at>9/-9 | #harp ; #heart
.@Somebody's cam pit crash | goalie:shock+look>left, striker:shock | !goal ; #punch ; #cheer
12 wide crash | a:wow, b:wow+headhold | pop:70 PEOPLE: 99.9%~green~300~160 ; #ding
13 cu ref crash | ref:at>20/.7/0+sad+present, goalie:at>9/-9, striker:at>9/-9 | #sad:.5
14 cam pit crash | ref:droop+sad | #wind ; #wah
15 cu b crash | b:happy+megaphone | #cheer:.5
16 cam pit push | ref:love+heart | #harp ; conf
`,
};
D4['423'] = {
  mood: 'warm', title: '3 SWITCHES. 1 BULB.\n*ONE TRIP UP*', end: { mode: 'puzzle', who: 'a,b', arm: ['headhold', 'hips'] }, stk: { q: 'Three switches, one bulb, one trip upstairs. What else does a bulb do?', a: ['Hums', 'Gets hot', 'Spins', 'Smells'], i: 1 }, music: 'quirky',
  cast: { a: ['s1 h:mop/brown t:tee/orange l:navy f:white', -.55, .5, 25, { to: 'cam' }], b: ['s4 h:long/black t:shirt/green/white l:tan f:brown lash', .72, .5, -25, { to: 'a' }] },
  set(s) {
    room2(s, 0, '#a5744a', '#a8c0e0', { logo: [1.5, 3.5] }); const sw = N(3, i => { const lv = R(.09, .16, .06, '#5a6278', 0, 0, .05, .02); const g = G(R(.34, .5, .05, '#ffffff', 0, -.25, 0, .04), lv, texq(.16, .14, (q, w, h) => block(q, String(i + 1), 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, -.16, .03, 0, { cut: true })).at(-.62 + i * .5, 2.05, -2.86); g.lv = lv; g.led = S(.035, '#4be08a!', 0, .19, .04, 0); g.add(g.led); s.add(g); return g; }); s.add(B(3.6, .06, .6, '#6b4426', 1.0, .92, -2.5), B(3.6, .92, .5, '#e8dcc8', 1.0, 0, -2.5)); const tst = G(R(.42, .3, .26, '#e0383e', 0, 0, 0, .06), ...[-.07, .07].map(z => B(.3, .02, .05, '#1b1626', 0, .3, z)), ...[-.07, .07].map(z => R(.24, .16, .035, '#d9a066', 0, .22, z, .02))).at(.6, .98, -2.45); s.add(tst); const stm = PR.puff(8, .25, '#ffffff', { sc: .06, up: .9, seed: 'ts', op: .5 }).at(.6, 1.4, -2.45); s.add(stm);
    s.add(PR.floor(6, 6, '#8a6a4a').at(20, 0, 0), wedge ? G(B(5, .1, 6, '#6b4a34', -1.75, 2.6, 0).rz(.78), B(5, .1, 6, '#6b4a34', 1.75, 2.6, 0).rz(-.78)).at(20, .2, 0) : G(), PR.wall(6, 5, '#7a5a40', 20, -2.4), stkLogo(.9, 20.2, 1.2, -2.3, 0, { bg: '#2f5bff' }), ...N(4, i => crate(.5, ['#c8a06a', '#b0885a'][i % 2]).at(18.3 + (i % 2) * .55, (i / 2 | 0) * .5, -1.6)), PR.gift(21.7, 0, -1.6, {}), rod([20.1, 4.2, -.2], [20.1, 2.75, -.2], .02, '#1b1626')); const blb = G(S(.2, '#fff6d8', 0, 0, 0, 2), C(.09, .09, .14, '#8a90a0', 0, .15, 0, 12)).at(20.1, 2.5, -.2), glw = S(.21, '#ffe98a!', 20.1, 2.5, -.2, 2), hal = D(.8, '#ffe98a@.35', 20.1, 2.5, -.45, 30), hot = D(.55, '#ff7a3a@.45', 20.1, 2.5, -.44, 30); s.add(blb, glw, hal, hot); const chart = s.prop('cht', G(R(2.0, 1.7, .05, '#fffdf4', 0, -.85, 0, .03), texq(1.9, 1.6, (g, w, h) => { const c = s.ctl(s.now || 0);[['ON', '2', '#ffb03a', 'r2'], ['OFF, WARM', '1', '#ff6a3a', 'r1'], ['OFF, COLD', '3', '#5fb0ff', 'r3']].forEach((q, i) => { if (!c.on(q[3])) return; g.fillStyle = q[2]; rr(g, w * .05, h * (.06 + i * .31), w * .9, h * .26, 14); g.fill(); block(g, q[0], w * .09, h * (.11 + i * .31), w * .55, h * .16, { font: 'InterX', c: '#1b1626', al: 'left' }); block(g, '= ' + q[1], w * .66, h * (.09 + i * .31), w * .26, h * .2, { font: 'InterX', c: '#1b1626' }); }); }, 0, 0, .03, 0, { dyn: 1, res: 420 }))).at(40, 1.85, 0); s.add(chart, PR.wall(7, 6, '#a8c0e0', 40, -1), stkLogo(.9, 40, 3.1, -.9, 0, { bg: '#2f5bff' }));
    s.mark('ts', .15, -1.6, 160); s.mark('at', 19.75, .15, 20); s.cam('swt', [0, 2.0, .9], [-.1, 1.95, -2.8], 40); s.cam('atc', [20, 1.6, 4.4], [20, 1.75, -.2], 46); s.cam('cht', [40, 1.75, 4.9], [40, 1.7, 0], 48); s.cam('tst', [.4, 1.85, 1.6], [.4, 1.4, -2.0], 42); s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.6, -.5], fov: 42 };
    return (t, c) => { s.now = t; const S1 = vis(c, 's1', 'o1'), S2 = c.on('s2'); sw.forEach((g, i) => { const on = i === 0 ? S1 : i === 1 ? S2 : false; g.led.visible = on; g.lv.rotation.x = on ? -.5 : .5; }); stm.visible = c.on('ow'); stm.run(t); const w = c.on('up1'); glw.visible = hal.visible = c.on('up0') && !w ? false : false; hot.visible = w; hot.scale.setScalar(1 + .1 * sin(t * 6)); };
  },
  shots: `
1 wide push | a:happy+pointup, b:rest | #ding
.@One cam atc crash | - | #creak ; #wind
.@You cam swt crash | - | #tick ; #sting@once
2 cu a crash | a:smug+hips | #tick
3 cu b crash | b:sus+chin | #scratch
4 cu a crash | a:think+chin | #badum@oh
5 cam swt crash | - | !s1 ; #click ; !o1@off ; #click@off
.@So wide crash | a:sus+cross, b:sus+chin | #riser:.5 ; #ding@answer
6 cu b crash | b:sus+shrug | #tick
7 cu a crash | a:nerv+pointup | #ding
8 cu b crash | b:flat+present | #tick
9 cam tst crash | a:at>ts+rest | #squeak
10 cam tst crash | a:shock+bothup | !ow ; #zap ; #boom
.@It cu a crash | a:at>-.55/.5/25+star+pointup | #ding ; #spark@hot
11 cam swt crash | - | !s1 ; #click@Switch ; #clock@Wait ; !o1@off ; #click@off ; !s2@two ; #click@two
.@go wide crash | a:run>-3/-2, b:happy+pointup | #whoosh
12 cam cht crash | a:at>9/-9 | !r2 ; #ding ; !r1@off ; #ding@warm ; !r3@cold ; #ding@three
13 cam atc crash | a:at>at+focus+reach | !up1 ; #creak ; #sting@grabs
14 cu a crash | a:rage+bothup | #zap ; #boom ; #fire:.4
15 wide push | a:at>-.55/.5/25+headhold+sad, b:laugh+clap | #ding
`,
};
D4['424'] = {
  mood: 'nightin', title: 'IT BEEPED\n*AT KEITH*', end: { mode: 'prob', who: 'keith,guard', arm: ['wave', 'droop'] }, stk: { from: 1, to: 20 }, music: 'horror*.9',
  cast: { guard: ['s1 h:buzz/brown t:puffer/navy l:black f:black lan:yellow/SECURITY b:1.12', .72, .35, -28, { to: 'keith' }], keith: ['s2 h:side/grey t:apron/green/white l:tan mo:grey f:brown g', -.68, .5, 32, { to: 'guard' }] },
  set(s) {
    s.add(PR.floor(14, 9, '#4a4a5e'), PR.wall(12, 6, '#6a4a7a', 0, -2.4), PR.door(0, 0, -2.3, 0, { c: '#2a1f3a', w: 1.3, h: 2.6 }), sign('NO VAMPIRES', 1.9, .4, { bg: '#e0383e', c: '#fff', font: 'Anton' }, 0, 3.15, -2.3), stkLogo(1.2, 0, 3.8, -2.3, 0, { bg: '#2f5bff', glow: 1 }), ...[-1.9, 1.9].map(q => PR.lampF(q, -1.9, { c: '#ffb04a', h: 1.7 })), PR.plant(-2.6, -1.6, { h: 1.0 })); const wand = G(R(.09, .62, .07, '#23252f', 0, -.05, 0, .03), R(.16, .22, .09, '#ffd23f', 0, .5, 0, .03)); const bl = S(.045, '#ff3a3a!', 0, .62, .05, 0); wand.add(bl); s.prop('wnd', wand, [0, .08, .05, .5, 0, 0]).at(0, -6, 0);
    const pp = N(100, i => { const vm = i === 37, fp = [4, 12, 21, 29, 45, 53, 66, 71, 84, 92].includes(i); const g = G(S(.075, '#e8c0a0', 0, .13, 0, 1), R(.13, .16, .1, vm ? '#1b1626' : fp ? '#ffb03a' : '#8a93a8', 0, -.08, 0, .03), vm && poly([[-.13, 0], [.13, 0], [.08, .2], [-.08, .2]], .02, '#c8202f', 0, -.12, -.06)); g.position.set(38.6 + (i % 10) * .31, 3.1 - (i / 10 | 0) * .31, 0); g.vm = vm; g.fp = fp; s.add(g); return g; }); s.add(PR.wall(7, 7, '#2a2440', 40, -.8), stkLogo(.9, 40, 3.75, -.7, 0, { bg: '#2f5bff' })); const ri = pp.filter(g => g.vm || g.fp).map(g => { const m = T(.16, .022, g.vm ? '#ff3a3a!' : '#ffd23f!', g.position.x, g.position.y + .02, .1, 18); m.vm = g.vm; s.add(m); return m; });
    s.add(PR.room(6, 5, 4, { f: '#3a3a4e', w1: '#3f5a6a', skirt: '#ffffff' }).at(60, 0, 0), PR.win(61.3, 2.3, -2.4, 0, { w: 1.1, h: 1.2, night: 1 }), stkLogo(1.0, 58.7, 3.2, -2.4, 0, { bg: '#2f5bff' }), rod([59.0, 3.2, -.4], [61.0, 3.2, -.4], .04, '#8a90a0'), stkPoster('SLEEP\n8 HOURS', .7, .9, 58.6, 2.4, -2.4), PR.shelf(61.4, -2.2, { w: .9, h: 1.0 })); s.prop('tb', G(R(.025, .3, .02, '#5fb0ff', 0, -.15, 0, .008), R(.03, .07, .04, '#ffffff', 0, .12, .02, .008)), [0, .05, .05, .4, 0, 0]).at(0, -6, 0); s.mark('bt', 60, -.2, 0); s.mark('hg', 60, -.4, 0);
    s.cam('grd', [40, 1.8, 5.6], [40, 1.75, 0], 44); s.cam('bed', [60, 1.75, 4.4], [60, 1.7, -.3], 46); s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.65, -.3], fov: 42 };
    return (t, c) => { s.now = t; bl.visible = c.on('bp') && (t * 5 % 1) < .6; pp.forEach((g, i) => g.scale.setScalar(c.on('one') ? 1 : .001 + eo(cl((c.cue('grd') - i * .008) / .25)))); ri.forEach((m, i) => { m.visible = m.vm ? c.on('one') : c.on('ten') && c.cue('ten') > (i % 11) * .06; }); const h = c.on('hng'); const r = s.P.keith.root; if (h) { r.rotation.z = PI + .05 * sin(t * 1.6); r.position.set(60, 3.18, -.4); } };
  }, hold0: { guard: 'wnd' },
  shots: `
1 wide push | guard:flat+show+hold=wnd, keith:happy+wave | #wind ; #ding@vampires
.@It's cu guard crash | guard:proud+show+hold=wnd | #tick
.@And wide crash | guard:shock+point+hold=wnd, keith:flat | !bp ; #beep ; #sting@Keith
2 cu guard crash | guard:scared+pointcam | #thunder ; #boom
3 cu keith crash | keith:flat+shrug | #badum
4 wide crash | guard:sus+cross, keith:rest | #tick
5 cu guard crash | guard:proud+pointup | pop:99%~yellow~380~300 ; #ding
6 cu keith crash | keith:smug+fingers | pop:9%~green~380~320 ; #boom
7 cu guard crash | guard:shock+headhold+drop | #scratch
8 cam grd crash | - | !grd ; #count
.@It cam grd crash | - | !one ; #beep ; #sting
9 cam grd crash | - | !ten@So ; #beep@So ; #beep@ten ; #beep@too
10 cam grd push | - | #ding ; #badum@vampire
11 cu keith crash | keith:smile+shrug | #tick
12 cu guard crash | guard:sad+heart+drop | #sad:.5
13 cu keith crash | keith:happy+thumbs | #ding
14 wide crash | keith:walk>-3/1+happy, guard:sad+wave | #tick
.@brushes cam bed crash | keith:at>bt+happy+hold=tb+eat, guard:at>9/-9 | #scrib
.@hangs cam bed crash | keith:at>hg+closed+drop+cross | !hng ; #sting ; #wah ; #snore@sleep
15 cu guard crash | guard:at>.72/.35/-28+think+chin | #tick
.@rare cu guard crash | guard:happy+thumbs | #ding
`,
};
D4['425'] = {
  mood: 'day', title: '30 MPH THERE.\n*HOW FAST BACK?*', end: { mode: 'puzzle', who: 'nan,a', arm: ['offer', 'headhold'] }, stk: { q: '30 miles at 30 mph. How fast home to average 60?', a: ['90 mph', '120 mph', '60 mph', 'Impossible'], i: 3 }, music: 'western*.95',
  cast: { a: ['s1 h:spiky/brown t:hoodie/red l:navy f:white', -.6, .8, 25, { to: 'cam' }], b: ['s5 h:bun/black t:shirt/yellow/white l:navy lash f:white', .68, .8, -25, { to: 'a' }], nan: ['s2 h:bun/white t:sweater/lilac l:grey f:pink g lash', 0, -1.0, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(18, 10, '#7ab05a'), B(18, .012, 2.6, '#6a7080', 0, .003, 1.3), house(0, -3.2, { w: 3.4, h: 2.4, d: 1.6, c: '#f0d8b0', roof: '#b5523a', door: '#2f5bff' }), PR.tree(-2.8, -2.4, { h: 2.4 }), PR.tree(2.9, -2.6, { h: 2.0 }), stkLogo(1.1, 2.0, 1.4, -1.9, 0, { bg: '#2f5bff' }), ...[1.65, 2.35].map(q => rod([q, 0, -1.95], [q, 1.3, -1.95], .03, '#8a5a34'))); const car = PR.car(1.9, -.3, { c: '#ff8a1f', ry: -.5 }); s.add(car);
    s.add(PR.wall(8, 7, '#c8e0f0', 20, -.9), stkLogo(.9, 20, 3.75, -.8, 0, { bg: '#2f5bff' })); const brow = (y, tx, bg, w, cu) => { const g = sign(tx, w, .42, { bg, c: '#fff', font: 'InterX', d: .03 }); g.position.set(20 - 1.35 + w / 2, y, 0); s.add(g); g.w0 = w; g.cu = cu; return g; }; const L = [brow(3.0, 'THERE: 30 miles at 30', '#ff8a1f', 2.7, 'br1'), brow(2.54, '= 1 HOUR', '#e0383e', 2.7, 'br2'), brow(1.98, 'WHOLE TRIP: 60 at 60', '#2f5bff', 2.7, 'br3'), brow(1.52, '= 1 HOUR', '#e0383e', 2.7, 'br4')];
    s.add(PR.floor(20, 40, '#7ab05a').at(40, 0, -10), B(3.6, .012, 40, '#6a7080', 40, .003, -10)); const ln = N(9, i => { const m = B(.12, .01, 1.4, '#fff', 40, .02, 0); s.add(m); return m; }); const tr = N(10, i => { const m = PR.tree(0, 0, { h: 2 }); s.add(m); return m; }); const c2 = PR.car(40, 0, { c: '#ff8a1f', ry: PI / 2 }); const fc = G(c2.sc ? PR.car(0, 0, { c: '#ff8a1f', ry: -PI / 2 }) : c2).at(40, 0, 0); s.add(fc); const pig_ = G(S(.17, '#8a93a8', 0, 0, 0, 1).sc(1, .85, 1.2), S(.1, '#6a7088', 0, .16, .1, 1), C(0, .03, .08, '#ffb03a', 0, .15, .2, 6).rx(PI / 2), ...[-1, 1].flatMap(q => [S(.035, '#ffffff', q * .06, .19, .17, 0), poly([[0, 0], [q * .4, .16], [q * .34, -.12]], .02, '#7a83a0', q * .1, .02, 0)])).at(40, 1.28, .92); s.add(pig_); const spd = s.prop('spd', lab(s, c => { const q = c.cue('go'); return Math.round(30 + 270 * cl(max0(q) / 1.2)) + ' MPH'; }, 1.6, .5, 40, 3.0, -1.2, 0, { bg: '#1b1626', c: '#ff5a4a' })), av = s.prop('avg', lab(s, () => 'AVERAGE: 54.5', 1.9, .36, 40, 2.5, -1.2, 0, { bg: '#ffffff', c: '#1b1626' })); s.add(spd, av, stkLogo(1.0, 40, 3.55, -1.3, 0, { bg: '#2f5bff' }));
    s.prop('scf', G(R(.5, .09, .12, '#1f9d55', 0, 0, 0, .03), R(.12, .4, .05, '#1f9d55', -.2, -.38, .03, .02), ...[0, 1].map(i => B(.125, .05, .055, '#ffffff', -.2, -.3 + i * .16, .03))), [0, .04, .08, 0, 0, 0]).at(0, -6, 0); s.prop('tea', PR.mug(0, -.05, 0, { c: '#ffffff', tx: 'TEA', steam: 0 }), [0, .05, .07, 0, 0, 0]).at(0, -6, 0); s.mark('nn', -.3, .2, 0);
    s.cam('brd', [20, 1.9, 7.5], [20, 1.9, 0], 48); s.cam('rod', [40.2, 1.5, 5.0], [40, 1.5, 0], 46); s.cams.wide = { eye: [0, 1.75, 6.0], look: [0, 1.55, 0], fov: 42 };
    return (t, c) => { s.now = t; L.forEach(m => { const q = c.cue(m.cu); m.visible = q >= 0; const k = eo(cl(q / .4)); m.scale.set(.01 + .99 * k, 1, 1); m.position.x = 20 - 1.35 + m.w0 * k / 2; }); ln.forEach((m, i) => m.position.z = ((i * 3 - t * 26) % 27 + 27) % 27 - 22); tr.forEach((m, i) => m.position.set(40 + (i % 2 ? 1 : -1) * (2.6 + (i % 3) * .5), 0, ((i * 2.8 - t * 26) % 28 + 28) % 28 - 24)); fc.position.y = .02 * abs(sin(t * 40)); av.visible = c.on('avg'); pig_.position.y = 1.28 + .02 * sin(t * 33); pig_.rotation.z = .1 * sin(t * 21); };
  }, hold0: { nan: 'tea' },
  shots: `
1 wide push | a:happy+wave, b:smile, nan:happy+wave | #ding ; #horn
.@How cu b crash | b:sus+chin | #tick ; #sting@sixty
2 cu a crash | a:smug+pointcam | pop:90~yellow~380~320 ; #ding
3 wide crash | a:proud+cross, b:nod+smile | #tick
4 cu b crash | b:proud+fingers | #tick
5 cam brd crash | - | !br1@Thirty ; #ding@Thirty ; !br2@That ; #boom@hour
6 cam brd crash | - | !br3 ; #ding ; !br4@takes ; #boom@hour
7 cu a crash | a:shock+gasp | #scratch ; #wah
8 cu nan crash | nan:smug+sip | #badum
9 cu b crash | b:shock+shrug | #tick
10 wide crash | nan:at>nn+happy+show+hold=tea, a:sad, b:love | #harp ; #ding
11 cu a crash | a:rage+fist | #engine
12 cam rod crash | a:at>9/-9, b:at>9/-9, nan:at>9/-9 | !go ; #engine ; #whoosh
.@There's cam rod crash | - | #squeak ; #badum@windscreen
.@And cam rod crash | - | !avg ; #ding@half
13 cu nan crash | nan:at>nn+shock+show+hold=scf | #wind
14 cam brd crash | - | #wrong ; #right@time
15 wide push | nan:happy+wave+hold=scf, a:at>-.6/.8/25+headhold, b:at>.68/.8/-25+laugh | #ding
`,
};
D4['426'] = {
  mood: 'day', title: '1 LIFT. 1 DOG. 1 CAKE.\n*1 TODDLER*', end: { mode: 'puzzle', who: 'mum,kid', arm: ['hips', 'cheer'] }, stk: { q: 'How many rides get the dog, the toddler and the cake upstairs?', a: ['3', '5', '7', '9'], i: 2 }, music: 'chip*.95',
  cast: { dad: ['s1 h:crop/brown t:shirt/sky/white l:tan beard:brown f:brown', -.75, .6, 25, { to: 'cam' }], mum: ['s4 h:curly/black t:dress/orange l:orange lash f:white', .8, .6, -25, { to: 'dad' }], kid: ['s2 h:pigtails/ginger t:tee/yellow l:sky f:pink lash b:.55', 0, .9, 0, { to: 'cam' }] },
  set(s) {
    room2(s, 0, '#c8b8a0', '#e8a8b8', { logo: [0, 3.75] }); const lf = G(R(1.5, 2.6, .1, '#aeb7c4', 0, 0, 0, .03), B(.62, 2.3, .06, '#d8dee8', -.32, .02, .04), B(.62, 2.3, .06, '#d8dee8', .32, .02, .04)).at(0, 0, -2.85); s.add(lf, lab(s, c => c.on('win') ? 'RIDE 7' : 'LIFT: YOU + 1', 1.3, .32, 0, 2.95, -2.8, 0, { bg: '#1b1626', c: '#ffd23f' })); const dog = (x, z) => { const d = PR.dog({ c: '#c98a4a', c2: '#f6ead6', col: '#2f5bff', flop: 1 }); d.position.set(x, 0, z); s.add(d); return d; }; const d1 = dog(-1.55, -.5); const ck = PR.cake(.3, .28, { n: 2, candle: 1 }); ck.at(1.6, .5, -.6); s.add(ck, PR.stool(1.6, -.6, { h: .5 })); const cr = N(9, i => S(.035, '#5fb0ff', 1.35 + (i % 3) * .16, .52, -.7 + (i / 3 | 0) * .14, 0)); s.add(...cr);
    s.add(PR.wall(7, 8, '#8fc0d8', 20, -.8), ...[2.2, .35].map(y => B(4.4, .08, 1.0, '#8a5a34', 20, y, -.2)), sign('UP', .5, .24, { bg: '#1f9d55', c: '#fff', font: 'InterX' }, 18.75, 3.35, -.6), sign('DOWN', .6, .24, { bg: '#e0383e', c: '#fff', font: 'InterX' }, 18.8, 1.5, -.6), stkLogo(.9, 20.6, 3.75, -.7, 0, { bg: '#2f5bff' }), ...[-.5, .5].map(q => rod([20 + q, .35, -.25], [20 + q, 4, -.25], .03, '#5a6278'))); const cab = G(B(.95, .05, .8, '#5a6278'), B(.95, .05, .8, '#5a6278', 0, 1.35, 0), B(.95, 1.35, .04, '#e6e9f2', 0, 0, -.38)).at(20, .4, 0); s.add(cab); const md = PR.dog({ c: '#c98a4a', c2: '#f6ead6', col: '#2f5bff', flop: 1 }); md.scale.setScalar(.85); const mc = PR.cake(.3, .24, { n: 2, candle: 1 }); const mk = G(R(.26, .3, .18, '#ffd23f', 0, .14, 0, .06), R(.3, .28, .26, '#f0c8a0', 0, .44, 0, .05), R(.33, .1, .29, '#e8843a', 0, .66, 0, .04), ...[-1, 1].flatMap(q => [S(.06, '#e8843a', q * .19, .6, 0, 1), S(.025, '#1b1626', q * .07, .58, .135, 0), R(.08, .15, .1, '#5fb0ff', q * .07, 0, 0, .02)])); s.add(md, mc, mk); const cnt_ = s.prop('rds', lab(s, c => 'RIDES: ' + Math.max(0, c.n('ride')), 1.2, .32, 20, 4.2 - .06, -.6, 0, { bg: '#1b1626', c: '#ffd23f' })); s.add(cnt_);
    // rides: who is in the lift, and which way it goes
    const R_ = [['k', 1], ['', 0], ['d', 1], ['k', 0], ['c', 1], ['', 0], ['k', 1]]; s.cam('map', [20, 2.2, 5.6], [20, 2.15, 0], 46); s.cam('ck', [1.45, 1.35, 1.4], [1.6, .75, -.6], 42); s.cams.wide = { eye: [0, 1.8, 5.8], look: [0, 1.5, -.3], fov: 42 };
    return (t, c) => { s.now = t; const n = c.n('ride'), q = max0(c.cue('ride')), k = n ? eio(cl((q - .12) / .5)) : 0; const st = { k: 0, d: 0, c: 0 }; for (let i = 0; i < n - 1; i++) if (R_[i] && R_[i][0]) st[R_[i][0]] = R_[i][1]; const cur = n ? R_[Math.min(6, n - 1)] : null; const from = cur ? 1 - cur[1] : 0, y = cur ? lerp(from, cur[1], k) : 0; cab.position.y = .4 + y * 1.85; const put = (m, id, sx) => { const riding = cur && cur[0] === id; const lv = riding ? null : st[id]; if (riding && q < .75) m.position.set(20, cab.position.y + .05, .1); else m.position.set(20 + sx, (riding ? cur[1] : lv) ? 2.29 : .44, .1); }; put(mk, 'k', -1.0); put(md, 'd', -1.65); put(mc, 'c', 1.15); mk.scale.setScalar(.95); const e = c.on('ate') && !c.on('fix'); ck.visible = !e; cr.forEach(m => m.visible = e); d1.position.y = .04 * abs(sin(t * 6)); };
  },
  shots: `
1 wide push | dad:happy+wave, mum:smile, kid:happy+cheer | #bell
.@You've wide crash | dad:sus+fingers, kid:star | #bark ; #ding@cake
2 cu kid crash | kid:rage+bothup | #gasp ; #bark
.@Leave#2 cu kid crash | kid:evil+eat | #chew ; #badum@no
3 cu dad crash | dad:proud+pointup | #ding
4 cam ck crash | dad:rest | !ate ; #wah ; #chew
.@toddler's cu kid crash | kid:star+eat | #burp
5 cu mum crash | mum:flat+pointcam | !fix ; #rewind
.@toddler cam map crash | - | !ride ; #lift ; !ride@come ; #lift@come ; !ride@dog ; #lift@dog
6 cu dad crash | dad:shock+present | #bark ; #sting
7 cam map crash | - | !ride ; #lift
8 cu dad crash | dad:rage+headhold | #scratch
9 cu mum crash | mum:smug+dust | #ding
10 cam map crash | - | !ride@Take ; #lift@Take
.@dog wide crash | - | #wind ; #bark@cake#2
11 cu dad crash | dad:sus+pointL | #badum
12 cam map crash | - | !ride ; #lift ; !ride@For ; #lift@For
13 wide crash | dad:star+cheer, mum:happy+clap, kid:happy+cheer | !win ; #fanfare
14 cu kid crash | kid:star+bothup | #boing
15 wide push | dad:tired+droop, mum:laugh, kid:happy+cheer | #ding
`.replace('#burp', '#pop'),
};
D4['427'] = {
  mood: 'nightin', title: 'HOW MANY SOCKS\n*IN THE DARK?*', end: { mode: 'puzzle', who: 'b,a', arm: ['hips', 'sleepdesk'].map((x, i) => i ? 'droop' : x) }, stk: { q: '10 black socks, 10 white socks, no light. How many for a black pair?', a: ['3', '4', '11', '12'], i: 3 }, music: 'spy',
  cast: { b: ['s4 h:mop/black t:pj/sky/white l:sky f:white', -.5, .35, 20, { to: 'cam' }], a: ['s1 h:bald t:sweater/char l:black f:black', 1.3, -1.35, -12, { to: 'cam', y: .42, seat: .3, base: 'sit' }], boss: ['s2 h:slick/grey t:suit/char/white/red l:char g f:black', 20.75, -.4, -25, { to: 'b', seat: .5, base: 'sit' }] },
  set(s) {
    room2(s, 0, '#5a4a6a', '#3a4a7a', { logo: [-1.5, 3.4] }); s.add(PR.win(.4, 2.5, -2.88, 0, { w: 1.2, h: 1.3, night: 1 }), G(R(1.5, .4, 2.0, '#8a5a34', 0, 0, 0, .04), R(1.42, .18, 1.9, '#e0785a', 0, .4, .04, .06), R(.8, .16, .4, '#ffffff', 0, .56, -.7, .06)).at(1.5, 0, -1.8)); const dr = G(R(1.5, .9, .6, '#a5744a', 0, 0, 0, .03), R(1.36, .3, .5, '#8a5a34', 0, .52, .3, .02), ...[-.35, .35].map(q => S(.035, '#ffd23f', q, .67, .57, 0))).at(-1.2, 0, -1.7); s.add(dr); const sock = c => G(R(.09, .24, .08, c, 0, 0, 0, .03), R(.09, .09, .2, c, 0, -.04, .06, .03), B(.095, .03, .085, c === '#ffffff' ? '#5fb0ff' : '#e0383e', 0, .19, 0)); s.add(...N(12, i => sock(i % 2 ? '#ffffff' : '#23252f').at(-1.72 + (i % 6) * .21, .86 + (i % 3) * .04, -1.42 + (i / 6 | 0) * -.14).rz((i % 5 - 2) * .3)));
    s.add(PR.wall(7, 7, '#2a3358', 40, -.8), stkLogo(.9, 40, 3.65, -.7, 0, { bg: '#2f5bff' })); const A = N(12, i => { const c = i < 10 ? '#ffffff' : '#23252f'; const g = sock(c); g.scale.setScalar(1.7); g.position.set(38.95 + (i % 5) * .52 + (i > 9 ? .8 : 0), i < 5 ? 2.55 : i < 10 ? 1.85 : 1.1, 0); s.add(g); return g; }); const Bk = N(3, i => { const g = sock(['#23252f', '#ffffff', '#23252f'][i]); g.scale.setScalar(2.4); g.position.set(39.2 + i * .8, 1.9, 0); s.add(g); return g; }); const hl = N(2, i => T(.4, .03, '#4be08a!', 39.2 + i * 1.6, 2.05, .05, 22)); s.add(...hl); s.add(PR.wall(.01, .01, '#2a3358', 40, -2));
    room2(s, 20, '#8a9ab0', '#e0d8c8', { logo: [1.4, 3.3] }); s.add(PR.table(1.6, .7, .76, '#6b4426', { x: 20, z: .15 }), PR.chair(20.75, -.45, { c: '#2f3a5a' })); s.prop('trc', G(C(.035, .035, .2, '#23252f', 0, -.1, 0, 10), C(.06, .04, .07, '#ffd23f', 0, .1, 0, 12)), [0, .05, .05, .5, 0, 0]).at(0, -6, 0); s.prop('arm', G(...N(8, i => sock(i % 3 ? '#ffffff' : '#23252f').at((i % 4) * .1 - .15, (i / 4 | 0) * .13, (i % 2) * .05).rz((i - 4) * .25))), [0, .02, .12, 0, 0, 0]).at(0, -6, 0); const sk = [sock('#23252f'), sock('#23252f')]; s.add(...sk); sk.forEach((m, i) => { m.scale.setScalar(1.5); m.position.set(19.08 + i * .24, .08, .72); }); s.mark('iv', 19.2, .35, 25);
    s.cam('sok', [40, 1.85, 5.4], [40, 1.75, 0], 48); s.cam('itv', [20, 1.75, 4.8], [20, 1.35, 0], 44); s.cam('ft', [19.3, .9, 2.6], [19.2, .35, .5], 40); s.cams.wide = { eye: [0, 1.8, 5.6], look: [0, 1.5, -.5], fov: 42 };
    return (t, c) => { s.now = t; const n = c.on('w2') ? 12 : c.on('w1') ? Math.min(10, Math.floor(c.cue('w1') * 9) + 1) : 0; A.forEach((m, i) => { m.visible = i < n; m.rotation.z = .08 * sin(t * 3 + i); }); const b3 = c.on('g2') && !c.on('w1'); Bk.forEach((m, i) => m.visible = b3 && (i < 2 || c.on('g3'))); hl.forEach(m => m.visible = b3 && c.on('g3')); };
  }, hold0: { b: 'trc' },
  shots: `
1 wide push | b:sus+tiptoe+show+hold=trc, a:sleep | #snore ; #wind
.@There's cu b crash | b:sus+look>down+show+hold=trc | #creak ; #tick
2 cu a crash | a:shock+bothup | #boom
3 cu b crash | b:rage+stop2 | #shush
4 cu b crash | b:rest+wow+fingers | pop:3~green~380~320 ; #ding
5 cu a crash | a:sus+chin | #scratch
6 cam sok crash | - | !g2 ; #pop ; #pop@different
.@So cam sok crash | - | !g3 ; #ding ; #right@them
7 cu b crash | b:worry+pray | #tick ; #sting@interview
8 wide crash | a:sus+chin, b:nerv | #riser:.5
9 cu a crash | a:nerv+shrug | #badum
10 cam sok crash | - | !w1 ; #count
.@Then cam sok crash | - | !w2 ; #ding ; #ding@black
11 cu b crash | b:proud+fingers | pop:12~green~380~280 ; #boom
12 wide crash | b:happy+hug+hold=arm, a:sleep+rest | #whoosh
.@dark cu b crash | b:closed+hold=arm+hug | #crash ; #squeak
13 cam itv crash | b:at>iv+stand+proud+hips, boss:sus | #clock ; #ding
14 cu boss crash | boss:shock+gasp | #scratch ; #wah
15 cam ft crash | b:proud | #spark ; #badum
16 cam itv push | b:happy+thumbs, boss:facepalm+tired | #ding
`.replace('b:sus+tiptoe+show', 'b:sus+show'),
};
D4['428'] = {
  mood: 'day', title: 'HOW FAR DOES\n*THE SEAGULL FLY?*', end: { mode: 'puzzle', who: 'b,a', arm: ['hips', 'headhold'] }, stk: { q: 'Two vans, 60 miles apart, 30 mph each. A gull at 50 mph flies between them. How far?', a: ['30 miles', '50 miles', '60 miles', 'Forever'], i: 1 }, music: 'surf'.replace('surf', 'funk*1.05'),
  cast: { a: ['s5 h:curly/black t:tee/coral l:sky f:white g lash'.replace('coral', 'pink'), -.6, .5, 25, { to: 'cam' }], b: ['s1 h:side/brown t:shirt/teal/white l:tan f:brown', .7, .5, -25, { to: 'a' }], d1: ['s2 h:bald t:apron/white/red l:navy mo:grey', 40, -9, 0, { to: 'cam' }] },
  set(s) {
    const van = (c, n) => G(R(1.9, .95, .95, '#fff6e0', 0, .28, 0, .1), R(.6, .62, .93, '#fff6e0', 1.05, .28, 0, .1), B(.04, .3, .7, '#8fd0ff', 1.34, .56, 0), B(1.0, .42, .03, '#8fd0ff', -.15, .68, .48), B(1.94, .2, .97, c, 0, .32, 0), R(1.15, .05, .35, c, -.15, 1.13, .6, .02), sign(n, .8, .18, { bg: c, c: '#fff', font: 'Anton', d: .01 }, -.15, .42, .5), ...[-.65, .75].flatMap(x => [-1, 1].map(q => C(.2, .2, .12, '#23252f', x, .2, q * .45, 14).rx(PI / 2))), C(0, .15, .38, '#d9a066', -.2, 1.24, 0, 10).rx(PI).at(-.2, 1.62, 0), S(.19, c === '#ff5fa0' ? '#ffb8d0' : '#b8f0d8', -.2, 1.72, 0, 1)); s.add(PR.floor(20, 9, '#e8d0a0'), B(60, .04, 24, '#3fa8d8', 0, -.02, -15), ...N(4, i => PR.cloud(-4 + i * 2.7, 4.8 + (i % 2) * .6, -12, 1.1)), stkLogo(1.3, 0, 3.7, -3.2, 0, { bg: '#2f5bff', glow: 1 }), ...[-.45, .45].map(q => rod([q, 0, -3.25], [q, 3.6, -3.25], .04, '#8a5a34')), PR.table(1.0, .6, .74, '#ffffff', { x: 0, z: .1 })); const sh = N(4, i => { const m = G(B(.54, .5, .006, '#fffdf4', 0, -.25, 0), texq(.5, .46, (g, w, h) => { const L = [['37.5', '+ 9.4', '+ 2.3'], ['+ 0.59', '+ 0.15', '+ 0.04'], ['+ 0.009', '+ 0.002', '+ ...'], ['+ still', 'going', '+ help']][i]; L.forEach((q, k) => block(g, q, w * .08, h * (.05 + k * .31), w * .84, h * .27, { font: 'Hand', c: i === 3 && k === 2 ? '#e0383e' : '#24346b' })); }, 0, 0, .008, 0, { res: 420 })); m.position.set((i % 2 ? .045 : -.045) + i * .012, .75 + i * .009, .1); m.rotation.set(-PI / 2, 0, [-.1, .12, -.06, .05][i]); s.add(m); return m; });
    s.add(B(16, .012, 3, '#6a7080', 20, .003, .2), PR.floor(16, 8, '#7ab05a').at(20, -.01, 0), B(60, .04, 24, '#3fa8d8', 20, -.03, -16), ...N(9, i => B(.7, .012, .1, '#fff', 14 + i * 1.5, .012, .2)), stkLogo(1.2, 20, 3.55, -2.4, 0, { bg: '#2f5bff' }), ...[-.4, .4].map(q => rod([20 + q, 0, -2.45], [20 + q, 3.5, -2.45], .04, '#8a5a34'))); const v1 = van('#ff5fa0', 'ICES'), v2 = van('#1f9d8a', 'CONES'); v1.scale.setScalar(.62); v2.scale.set(-.62, .62, .62); v1.position.z = v2.position.z = .1; s.add(v1, v2); const gul = G(R(.18, .15, .34, '#ffffff', 0, 0, 0, .07), R(.14, .13, .14, '#ffffff', 0, .1, .2, .05), C(0, .03, .12, '#ffb03a', 0, .14, .32, 6).rx(PI / 2), ...[-1, 1].map(q => S(.018, '#1b1626', q * .05, .2, .27, 0)), R(.03, .03, .2, '#ffd98a', 0, .13, .36, .01).ry(1.2)); const wg = [-1, 1].map(q => { const w = G(poly([[0, -.08], [q * .42, .02], [0, .1]], .02, '#c9d0dc')); w.rotation.x = -PI / 2; w.position.set(q * .07, .04, 0); gul.add(w); w.q = q; return w; }); s.add(gul); const trl = N(40, i => { const m = S(.022, '#e0383e!', 0, -6, 0, 0); s.add(m); return m; });
    const jam = G(van('#ff5fa0', 'ICES').at(-1.15, 0, -.6), van('#1f9d8a', 'CONES').at(1.15, 0, -.7)).at(40, 0, 0); jam.children[1].scale.x = -1; s.add(jam, B(16, .012, 4, '#6a7080', 40, .003, -.2), PR.floor(16, 8, '#7ab05a').at(40, -.01, 0), stkLogo(1.2, 40, 3.55, -2.4, 0, { bg: '#2f5bff' }), ...[-.4, .4].map(q => rod([40 + q, 0, -2.45], [40 + q, 3.5, -2.45], .04, '#8a5a34'))); s.extra('s2 h:bald t:apron/pink/white l:navy mo:grey', 39.5, .55, 70, { act: 'rage' }); s.extra('s4 h:curly/ginger t:apron/teal/white l:navy', 40.55, .55, -70, { act: 'rage' }); s.add(...N(70, i => { const q = rng('sp' + i); return R(.05, .014, .016, ['#e0383e', '#ffd23f', '#5fb0ff', '#ff8fc0', '#4be08a'][i % 5], 38.6 + q() * 2.8, .02, -.1 + q() * 1.9, .004).ry(q() * 3); })); const lbl = s.prop('lbl', lab(s, c => c.on('a50') ? '1 HOUR × 50 = 50 MILES' : c.on('hr') ? 'THEY MEET IN 1 HOUR' : '60 MILES APART', 2.4, .4, 20, 2.75, -2.3, 0, { bg: '#ffffff', c: '#1b1626' })); s.add(lbl);
    s.cam('rod', [20, 1.7, 5.4], [20, 1.5, 0], 46); s.cam('jam', [40, 1.7, 5.4], [40, 1.35, -.2], 46); s.cam('sht', [.04, 1.95, .75], [.01, .75, .27], 40); s.cam('gul', [40.6, 2.3, 2.6], [40, 2.05, .3], 40); s.cams.wide = { eye: [0, 1.8, 5.6], look: [0, 1.6, -.3], fov: 42 };
    return (t, c) => { s.now = t; const ln = s.shotT || 0; const p = c.on('run') ? cl(c.cue('run') / 6) : 0; const x1 = lerp(-1.75, -.5, p), x2 = lerp(1.75, .5, p); v1.position.x = 20 + x1; v2.position.x = 20 + x2; const w = (t * 1.3) % 2, u = w < 1 ? w : 2 - w; const L = 20 + x1 + .55, Rr = 20 + x2 - .55; const jm = c.on('jam'); if (jm) { gul.position.set(40 + .25 * sin(t * 1.4), 2.05 + .06 * sin(t * 5), .4); gul.rotation.y = .3 * sin(t); } else { gul.position.set(lerp(L, Rr, u), 1.55 + .22 * sin(u * PI), .5); gul.rotation.y = w < 1 ? PI / 2 : -PI / 2; } wg.forEach(m => m.rotation.y = m.q * .5 * sin(t * 13)); trl.forEach((m, i) => { const tt = t - i * .045, w2 = ((tt * 1.3) % 2 + 2) % 2, u2 = w2 < 1 ? w2 : 2 - w2; m.visible = !jm && c.on('run'); m.position.set(lerp(L, Rr, u2), 1.55 + .22 * sin(u2 * PI), .42); }); const n = c.n('sh'); sh.forEach((m, i) => m.visible = i < (c.on('all4') ? 4 : n)); };
  },
  shots: `
1 cam rod push | - | #horn ; #ding
.@Driving cam rod crash | - | !run ; #engine ; #horn
2 cam rod crash | - | !run ; #gull ; #crisp
.@How cu a crash | a:sus+chin | #gull ; #sting@fly
3 cu a crash | a:focus+write | !sh ; #scrib
.@And#2 cam sht crash | a:focus+write | !sh ; #scrib ; #paper
4 cam sht crash | a:spiral+write | !all4 ; #paper ; #scrib
5 cu a crash | a:rage+headhold | #boom
6 cu b crash | b:sus+chin | #tick
7 cu a crash | a:think+fingers | #tick
.@one cam rod crash | - | !hr ; #ding@hour
8 cu b crash | b:smug+pointup | #tick
9 cu a crash | a:shock+gasp | #ding
10 cam rod crash | - | !a50 ; #gull ; #right@miles
11 cu a crash | a:cry+headhold | #paper ; #wah
12 wide crash | b:proud+cross, a:sad+droop | #clock ; #ding@clock
13 cam jam crash | - | !jam ; #horn ; #crash
.@There's cam jam crash | - | #pop ; #splat
14 cam gul crash | - | #gull ; #harp
15 wide push | a:tired+thumbs, b:happy+wave | #ding
`.replace('#crisp', '#pop'),
};
D4['429'] = {
  mood: 'warm', title: '3 LUNCHBOXES.\n*EVERY LABEL IS WRONG*', end: { mode: 'puzzle', who: 'b,a', arm: ['give', 'eat'] }, stk: { q: 'Every label is wrong. Which box do you open first?', a: ['CHEESE', 'HAM', 'BOTH', 'Any'], i: 2 }, music: 'quirky*1.05',
  cast: { a: ['s2 h:crop/ginger t:shirt/sky/white l:navy f:brown lan:navy/ME', -1.0, -.75, 15, { to: 'cam' }], b: ['s6 h:bob/black t:sweater/yellow l:tan f:white lash', 1.0, -.75, -15, { to: 'cam' }], boss: ['s1 h:slick/grey t:suit/char/white/teal l:char f:black mo:grey', 20, .3, 0, { to: 'cam' }] },
  set(s) {
    room2(s, 0, '#b8c4c0', '#f0b088', { logo: [-1.4, 3.4] }); s.add(PR.table(2.7, .8, .8, '#ffffff', { x: 0, z: .1 }), R(.95, 2.1, .8, '#e6e9f2', 2.1, 0, -2.3, .06), B(.96, .02, .82, '#aeb7c4', 2.1, 1.35, -2.3), sign('STAFF KITCHEN', 1.6, .3, { bg: '#1b1626', c: '#ffd23f', font: 'InterX' }, .3, 2.9, -2.88), B(2.0, .9, .6, '#d8dee8', -.6, 0, -2.5), PR.mug(-1.0, .9, -2.4, { c: '#e0383e' }), PR.mug(-.7, .9, -2.4, { c: '#5fb0ff' })); const cols = ['#ffb03a', '#ff7a8a', '#8a6ad0'], nm = ['CHEESE', 'HAM', 'BOTH'], ans = ['HAM', 'BOTH', 'CHEESE'], cu = ['fx3', 'fx2', 'fx1']; const lids = [], tags = nm.map((n, i) => { const x = -.86 + i * .86; const bx = G(R(.68, .34, .46, cols[i], 0, 0, 0, .05), R(.12, .05, .04, '#ffffff', 0, .2, .235, .01)).at(x, .8, .15); const ld = G(R(.7, .08, .48, shade(cols[i], .85), 0, 0, .24, .03), T(.09, .02, shade(cols[i], .7), 0, .09, .24, 12)).at(x, 1.14, -.09); s.add(bx, ld); lids.push(ld); const a = sign(n, .56, .19, { bg: '#ffffff', c: '#e0383e', font: 'InterX', d: .012 }, x, .95, .392), z = sign(ans[i], .56, .19, { bg: '#1f9d55', c: '#ffffff', font: 'InterX', d: .012 }, x, .95, .394); s.add(a, z); return [a, z, cu[i]]; });
    const sw = (f, bit) => G(poly([[-.17, 0], [.17, 0], [0, .24]], .045, '#f0d8a8', 0, 0, .05), poly([[-.18, -.01], [.18, -.01], [0, .235]], .04, f, 0, 0, 0), poly([[-.17, 0], [.17, 0], [0, .24]], .045, '#f0d8a8', 0, 0, -.05), bit && S(.08, '#f0b088', .13, .05, .02, 1)); s.prop('hms', sw('#ff8fa0'), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); s.prop('hmb', sw('#ff8fa0', 1), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); s.prop('chs', sw('#ffd23f'), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); room2(s, 20, '#b8c4c0', '#f0b088', { logo: [0, 3.3] }); s.add(PR.door(20.6, 0, -2.9, 0, { c: '#2f6f86' }));
    s.cam('tab', [0, 1.95, 3.6], [0, 1.05, .1], 50); s.cam('bos', [20, 1.75, 4.0], [20, 1.55, 0], 42); s.cams.wide = { eye: [0, 1.9, 5.0], look: [0, 1.35, -.1], fov: 44 };
    return (t, c) => { s.now = t; tags.forEach(([a, z, q]) => { const o = c.on(q); a.visible = !o; z.visible = o; if (o) z.scale.setScalar(1 + .35 * Math.exp(-c.cue(q) * 5)); }); lids[0].rotation.x = c.on('o1') && !c.on('cl1') ? -1.4 * eo(cl(c.cue('o1') / .3)) : 0; lids[2].rotation.x = c.on('o3') ? -1.4 * eo(cl(c.cue('o3') / .3)) : 0; };
  },
  shots: `
1 wide push | a:happy, b:happy | #ding
.@One's cam tab crash | - | #ding@cheese ; #ding@ham ; #ding@both
.@And cam tab crash | - | #stamp ; #wrong@wrong
2 cu b crash | b:focus+pointup | #tick
.@No cu a crash | a:sus+stop2 | #badum ; #ding@labels
3 cu a crash | a:proud+pointcam | #tick
4 cam tab crash | - | !o1 ; #door
.@So cu a crash | a:happy+show+hold=hms | #scratch
.@He's wide crash | a:sad+show+hold=hms, b:flat+cross | #wah
5 cu a crash | a:nerv+give+hold=hms | #tick
6 cu a crash | a:cringe+eat+hold=hmb | !cl1 ; #chew ; #badum
7 cu b crash | b:smug+pointL | #ding
8 cu a crash | a:sus+shrug+drop | #tick
9 cu b crash | b:proud+fingers | #ding ; #boom@isn't
10 cu b crash | b:focus+show+hold=chs | !o3 ; #door ; #ding@cheese
.@So cam tab crash | - | !fx1 ; #stamp ; #right@box
11 cam tab crash | - | #tick ; !fx2@both ; #stamp@both ; !fx3@last ; #stamp@last ; #right@ham
12 cu a crash | a:wow+headhold | #spark
13 cu b crash | b:smug+eat+hold=chs | #chew
14 cam bos crash | boss:sus+chin | #door ; #sting@tuna
15 wide push | a:shock+gasp, b:shock+gasp+drop | #ding
`,
};
D4['430'] = {
  mood: 'day', title: 'SHOULD YOU BUY\n*THE WARRANTY?*', end: { mode: 'market', who: 'b,sales', arm: ['stop', 'offer'] }, stk: { q: 'Fair price of cover on a £300 telly that breaks 1 in 20', b: 14, k: 16 }, music: 'swing'.replace('swing', 'show'),
  cast: { sales: ['s2 h:quiff/black t:suit/red/white/yellow l:red f:white lan:yellow/SALES mo:black', .8, .3, -28, { to: 'cam' }], a: ['s1 h:afro/brown t:hoodie/sky l:navy f:white', -.95, .45, 35, { to: 'sales' }], b: ['s5 h:pony/black t:puffer/green l:black f:white lash', -.2, .2, 25, { to: 'sales' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#c8ccd8'), PR.wall(12, 5, '#5a4ab0', 0, -2.8, 0, { skirt: '#ffffff' }), stkLogo(1.4, 0, 3.8, -2.7, 0, { bg: '#2f5bff', glow: 1 }), sign('TELLIES!', 2.0, .46, { bg: '#ffd23f', c: '#e0383e', font: 'Anton' }, 0, 3.2, -2.7), ...N(6, i => PR.monitor(['chart', 'chart', 'chart'][i % 3], -2.2 + (i % 3) * 2.2, .85 + (i / 3 | 0) * 1.0, -2.45, 0, { w: 1.3, h: .8 })), B(7, .8, .6, '#3a3280', 0, 0, -2.4)); const bx = G(R(1.3, .9, .3, '#c8955a', 0, 0, 0, .02), sign('TELLY £300', .8, .24, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .01 }, 0, .5, .16)).at(-1.35, 0, -.35); s.add(bx);
    s.add(PR.wall(8, 7, '#3a3280', 20, -.9), stkLogo(.9, 20, 3.7, -.8, 0, { bg: '#2f5bff' })); const tv = N(20, i => { const g = G(R(.42, .3, .05, '#15161d', 0, 0, 0, .02), B(.36, .23, .055, i === 7 ? '#e0383e' : '#5fd0a0', 0, .035, .003), B(.16, .05, .05, '#15161d', 0, -.05, 0)); g.position.set(18.95 + (i % 5) * .52, 2.75 - (i / 5 | 0) * .46, 0); s.add(g); return g; }); const sm = lab(s, c => c.on('ev2') ? '£15, NOT £90' : '1 in 20 × £300 = £15', 2.25, .4, 20, .75, .1, 0, { bg: '#ffffff', c: '#1b1626' }); s.add(sm);
    s.prop('wrn', G(R(.5, .66, .02, '#fffdf4', 0, -.33, 0, .01), texq(.44, .6, (g, w, h) => { block(g, 'WARRANTY', w * .04, h * .06, w * .92, h * .2, { font: 'InterX', c: '#1b1626' }); block(g, '£90', w * .08, h * .34, w * .84, h * .34, { font: 'Anton', c: '#e0383e' }); block(g, '(free pen)', w * .12, h * .76, w * .76, h * .14, { font: 'InterB', c: '#474d6e' }); }, 0, 0, .014, 0, { cut: true })), GP).at(0, -6, 0); const vio = G(S(.13, '#b5622a', 0, 0, 0, 1).sc(1, 1.1, .45), S(.1, '#b5622a', 0, .2, 0, 1).sc(1, 1, .45), R(.035, .36, .035, '#3a2418', 0, .26, .02, .01), rod([-.3, .02, .1], [.32, .14, .1], .008, '#f4ead2')); s.prop('vio', vio, [0, .02, .08, 0, 0, .4]).at(0, -6, 0); s.prop('pen', G(C(.016, .016, .26, '#2f5bff', 0, -.13, 0, 8), C(0, .016, .05, '#ffd23f', 0, -.18, 0, 8), sign('PEN', .1, .05, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .004 }, .05, .08, 0)), [0, .08, .04, .4, 0, 0]).at(0, -6, 0);
    s.add(PR.floor(14, 9, '#6a9a5a').at(40, 0, 0), house(40, -2.4, { w: 3.0, h: 2.2, d: 1.5, c: '#f0c8a8', roof: '#8a3b2f', door: '#2f5bff' }), stkLogo(1.1, 42.0, 1.4, -1.4, 0, { bg: '#2f5bff' }), rod([41.7, 0, -1.45], [41.7, 1.3, -1.45], .03, '#8a5a34'), rod([42.3, 0, -1.45], [42.3, 1.3, -1.45], .03, '#8a5a34')); const pn = G(C(.05, .05, .8, '#2f5bff', -.45, 0, 0, 10).rz(PI / 2 + .1), C(.05, .05, .7, '#2f5bff', .5, .02, .1, 10).rz(PI / 2 - .25), ...N(6, i => S(.05 + (i % 3) * .02, '#1b2a8a', -.1 + i * .06, .02, .2 + (i % 2) * .12, 0))); pn.position.set(60, .1, 0); s.add(PR.floor(9, 9, '#8a93a8').at(60, 0, 0), pn, stkLogo(.8, 60, .5, -.9, 0, { bg: '#2f5bff' })); s.mark('ho', 40.3, .7, 0);
    s.cam('grd', [20, 1.8, 5.4], [20, 1.75, 0], 44); s.cam('hou', [40, 1.7, 5.6], [40, 1.6, 0], 46); s.cam('pen', [60.2, 1.6, 2.4], [60, .15, 0], 40); s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.6, -.3], fov: 44 };
    return (t, c) => { s.now = t; sm.visible = c.on('ev'); tv[7].rotation.z = c.on('brk') ? .25 + .06 * sin(t * 20) : 0; tv[7].children[1].visible = !c.on('brk') || (t * 6 % 1) < .5; };
  }, hold0: { sales: 'wrn' },
  shots: `
1 wide push | a:happy+cheer, b:happy, sales:at>9/-9 | #cash
.@And wide crash | a:shock, b:sus, sales:at>2.6/-.6/-60+run>.8/.3+star | #whoosh ; #sting
2 cu sales crash | sales:star+show+hold=wrn | #ding ; #cash@ninety
3 cu a crash | a:worry+pray | #heart
4 cu sales crash | sales:sad+show+hold=vio | #sad
5 cu sales crash | sales:cry+show+hold=vio | #sad ; #badum@where
6 cu b crash | b:sus+chin | #scratch
7 cu sales crash | sales:nerv+shrug+drop | #tick
8 cam grd crash | - | !brk ; #zap ; !ev@times ; #ding@fifteen
9 cu b crash | b:flat+fingers | #tick ; #boom@ninety
10 cu sales crash | sales:nerv+show+hold=pen | #badum ; #spark
11 cam grd crash | - | !ev2 ; #ding ; #right@cost
12 cu a crash | a:scared+shrug | #tick
13 cam hou crash | a:at>ho+shock+hug | #fire:.4 ; #boom
.@You#2 cu a crash | a:love+hug | #heart
14 cu sales crash | a:at>-.95/.45/35, sales:star+show+hold=pen | #ding
15 cu b crash | b:flat+stop | #boom
16 cam pen crash | - | #crash ; #wah
17 wide push | b:proud+thumbs, a:happy+thumbs, sales:sad+wave+drop | #ding
`,
};
export default D4;
