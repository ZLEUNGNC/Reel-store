import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const max0 = x => Math.max(0, x);
D2.W01 = {
  mood: 'day', title: 'THE THREE LITTLE PIGS\n*DID AN OA*', end: { mode: 'oa', who: 'pigc,wolf', arm: ['cross', 'headhold'] }, stk: { per: .8 }, music: 'quirky', vfx: { wolf: 'boss' },
  cast: { piga: ['s1 h:bald t:tee/yellow l:shorts/navy bare', -3.0, .55, 0, { to: 'cam' }], pigb: ['s1 h:bald t:shirt/sky l:navy', 0, .55, 0, { to: 'cam' }], pigc: ['s1 h:bald t:sweater/royal/white l:navy', 3.0, .55, 0, { to: 'wolf' }], wolf: ['s4 h:bald t:vest/char/red/white l:char w:1.15', -8, 1.2, 60, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(30, 16, '#7ac05a'), ...[-7, -1.8, 2, 7].map((x, i) => hill(x, -9 - i % 2, 3.6, i % 2 ? '#6ab04a' : '#5aa040')), ...[-5.2, -1.5, 1.5, 5.2].map(x => PR.tree(x, -3.6, { h: 2.6 })), PR.cloud(-3, 6, -12, 1.3), PR.cloud(3.4, 6.6, -13, 1.4)); const r = rng('hs'); const straw = [...N(46, i => { const a = i * 2.4, y = (i % 8) * .2; return R(.06, .62, .06, ['#f2d060', '#e8c048', '#f8dc80'][i % 3], cos(a) * .72 - 3, y, -1.3 + sin(a) * .6, .01).rz((r() - .5) * .5); }), ...N(20, i => { const a = i * PI / 10; return R(.08, 1.0, .08, '#d9b040', -3 + cos(a) * .4, 1.65, -1.3 + sin(a) * .35, .01).rz(cos(a) * .7).rx(-sin(a) * .7); })]; const stick = [...N(34, i => { const f = i < 14; return f ? rod([-.8, .1 + i * .13, .55], [.8, .13 + i * .13, .55], .045, i % 2 ? '#8a5a34' : '#a06a3c') : rod([(i % 2 ? .8 : -.8), .1 + (i - 14) * .09, .55], [(i % 2 ? .8 : -.8), .12 + (i - 14) * .09, -.5], .045, '#7a4c2a'); }), ...N(14, i => rod([i % 2 ? .95 : -.95, 1.85, .7 - i * .09], [0, 2.7, .7 - i * .09], .05, '#6a4024'))].map(m => { m.position.x += 0; m.position.z += -1.3; return m; }); s.add(straw, stick); s.add(G(...N(56, i => { const row = Math.floor(i / 7); return R(.24, .22, .5, ['#c8503a', '#b5442f', '#d06048'][i % 3], -.84 + (i % 7) * .27 + (row % 2) * .06, row * .235, .3, .02); }), R(1.85, 1.9, 1.0, '#a53c2a', 0, 0, -.2, .02), poly([[-1.1, 0], [1.1, 0], [0, .9]], 1.5, '#4a5a78', 0, 1.88, 0), R(.5, 1.15, .06, '#2f5bff', 0, 0, .57, .03), stkLogo(1.2, 0, 1.55, .585, 0, { bg: '#ffffff' }), R(.3, .9, .3, '#a53c2a', .6, 2.1, -.2, .02)).at(3, 0, -1.3), ...['STRAW', 'STICKS', 'BRICKS'].map((q, i) => G(C(.03, .03, .8, '#8a6238'), sign(q, .75, .26, { bg: '#fffdf0', font: 'Marker', d: .03 }, 0, .85, 0)).at(-3 + i * 3 + .95, 0, .4))); const S1 = scatter(straw, 1, 1.1), S2 = scatter(stick, 2, 1); const hs = [headOn(s, 'piga', critter('pig', '#ffb0c0')), headOn(s, 'pigb', critter('pig', '#ff9ab0')), headOn(s, 'pigc', critter('pig', '#ffc0c8')), headOn(s, 'wolf', critter('wolf', '#7a8090', { li: '#c8ccd6' }), { sc: 1.1 })]; const pf = PR.puff(18, .7, '#ffffff', { sc: .2, up: .3, op: .55 }); s.add(pf); const tb = s.prop('tb', lab(s, c => c.on('ans') ? '17 × 6 = 102' : '17 × 6 = ?', 1.7, .45, 3, 3.35, -.4, 0, { bg: '#2f5bff', c: '#fff' })); s.add(tb); for (const [n, x] of [['ha', -3], ['hb', 0], ['hc', 3]]) s.cam(n, [x + .1, 1.7, 5.9], [x + .1, 1.4, -.4], 42); s.cam('all', [.2, 3.2, 15.5], [0, 1.4, -.5], 40); s.mark('w1', -2.1, 1.35, -150); s.mark('w2', .9, 1.35, -150); s.mark('w3', 2.15, 1.1, 60); s.mark('wt', -8, 1.2, 60); s.cams.wide = s.cams.hc;
    return (t, c) => { hs.forEach(f => f()); pf.run(t); S1(c.cue('b1')); S2(c.cue('b2')); const q = c.on('b2') ? c.cue('b2') : c.cue('b1'); pf.visible = q >= 0 && q < 1.4; pf.position.set(c.on('b2') ? 0 : -3, .8, -.6); tb.visible = c.on('tb'); };
  },
  shots: `
1 cam hb push | piga:at>-.85/.95/12+happy+wave, pigb:happy+wave, pigc:at>.85/.95/-12+happy+wave | #gull:.3
.@online cam hb crash | piga:shock+gasp2, pigb:shock+gasp2, pigc:rest+cross | #sting
2 cu piga crash | piga:at>-3/.55/0+shrug | #ding
3 cam ha crash | piga:present | #tick ; #whoosh@straw
4 cu pigb crash | pigb:thumbs | #tick ; #squeak@Last
5 cam hb crash | pigb:hips | #crack
6 cu pigc crash | pigc:at>3/.55/0+cross | #ding ; #ding@September
7 cam hc crash | pigc:hips | #thud ; #boom
.@Then cu wolf crash | wolf:at>w3+hips, pigc:look>wolf | #sting ; #thunder:.3
8 cu wolf push | wolf:bothup | #wind
.@eighty cu wolf crash | wolf:pointcam | #boom ; pop:80 IN 8:00~red~380~170
9 cam ha crash | wolf:at>w1+bothup, piga:flail | !b1 ; #wind ; #crash ; p
.@Sticks cam hb crash | wolf:at>w2+bothup, pigb:flail | !b2 ; #wind ; #crash
10 cu wolf crash | wolf:at>w3+pointL | !tb ; #tick ; #sting
11 cam hc crash | pigc:dust, wolf:gasp2 | !ans ; #ding ; #ding@two
.@Anything cu pigc crash | pigc:cross | #tick
12 cu wolf | wolf:pray+droop | #squeak
13 cam hc | wolf:heart, pigc:offer | #tick
.@timed cu wolf | wolf:wipe | #clock
`.replace(' ; p\n', '\n').replace('wolf:pray+droop', 'wolf:pray'),
};
D2.W02 = {
  mood: 'night', title: 'THE PORTAL TURNS\n*INTO A PUMPKIN*', end: { mode: 'streak', who: 'cin,fairy', arm: ['selfie', 'hips'] }, stk: { from: 1, to: 42 }, music: 'waltz', vfx: { port: 'radio' }, look: { key: [1.15, 1.1, 1.2], sky: [.5, .5, .7] },
  cast: { cin: ['s2 h:bun/blond t:dress/sky/white lash lips:pink ear:gold f:sky', .15, .35, 0, { to: 'cam', seat: .46, base: 'sit' }], fairy: ['s4 h:curly/pink t:dress/pink/white lash lips:red g cape:purple f:gold w:1.15', -1.05, .5, 40, { to: 'cin' }] },
  set(s) {
    s.add(PR.floor(20, 12, '#3a4a6a'), ...N(6, i => B(4.6 - i * .3, .22, .7, i % 2 ? '#c8cce0' : '#dfe2f0', 0, i * .22, -1.0 - i * .6)), R(4.4, 4.2, .8, '#8a90c0', 0, 1.3, -5.2, .04), ...[-1, 1].flatMap(q => [C(.6, .65, 5.4, '#9aa0d0', q * 2.3, 0, -5, 12), C(0, .8, 1.4, '#5a4a9a', q * 2.3, 5.4, -5, 12), ...N(2, i => Q(.3, .6, '#ffe08a!', q * 2.3, 2.6 + i * 1.3, -4.33))]), ...N(3, i => Q(.6, 1.0, '#ffe08a!', -1.1 + i * 1.1, 2.2, -4.78)), stkLogo(1.7, 0, 1.75, -4.76, 0, { bg: '#2f5bff', glow: 1 }), ...N(18, i => S(.025, '#ffffff!', -4 + (i * 1.93 % 8), 5 + (i * .77 % 3), -9, 0)), S(.8, '#f4f0d8!', 2.2, 7.6, -11, 2)); const ck = s.prop('ck', G(C(.78, .78, .1, '#d9a92f', 0, 0, 0, 28).rx(PI / 2), C(.7, .7, .11, '#fffdf0', 0, 0, 0, 28).rx(PI / 2), ...N(12, i => B(.04, .1, .02, '#1b1626', sin(i * PI / 6) * .6, cos(i * PI / 6) * .6 - .05, .12)))).at(0, 4.35, -4.6); const hh = B(.07, .36, .03, '#1b1626', 0, 0, 0), mh = B(.05, .56, .03, '#c8202f', 0, 0, 0); const H = G(hh).at(0, 0, .13), M = G(mh).at(0, 0, .15); ck.add(H, M); s.add(ck); s.add(R(.95, .72, .5, '#6a5aa0', .15, 0, .95, .03)); const lp = s.prop('lp', PR.laptop((g, w, h) => {}, .15, .72, .95, PI, { w: .5 })); s.add(lp); const sc = s.prop('sc', scrn(s, (g, w, h, c, t) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a4a9a'; g.fillRect(0, 0, w, h * .13); block(g, 'CAREERS PORTAL', w * .04, h * .015, w * .6, h * .1, { font: 'InterX', c: '#fff' }); if (c.on('cl')) { block(g, 'Cover letter *', w * .06, h * .2, w * .88, h * .16, { font: 'InterX', c: '#e0383e' }); block(g, '(required)', w * .06, h * .4, w * .5, h * .1, { font: 'InterB', c: '#e0383e' }); g.strokeStyle = '#e0383e'; g.lineWidth = 5; g.strokeRect(w * .06, h * .55, w * .88, h * .34); } else if (c.on('exp')) { block(g, 'Your session\nhas expired', w * .08, h * .25, w * .84, h * .45, { font: 'InterX', c: '#1b1626' }); block(g, ':(', w * .4, h * .74, w * .2, h * .16, { font: 'InterX', c: '#8a90a8' }); } else ['Upload your CV', 'Type out your CV', 'Every job since age 9'].forEach((q, i) => { if (i && !c.on('q' + (i + 1) + 'a')) return; g.fillStyle = '#eef0fa'; g.fillRect(w * .05, h * (.19 + i * .26), w * .9, h * .22); block(g, q, w * .08, h * (.21 + i * .26), w * .84, h * .18, { font: 'InterX', c: '#24346b' }); }); }, .1, 2.25, .3, 0, { w: 1.9, h: 1.25 })); s.add(sc); const pk = s.prop('pk', G(...N(9, i => S(.3, i % 2 ? '#ff8a2a' : '#f07818', cos(i * TAU / 9) * .2, .32, sin(i * TAU / 9) * .2, 1).sc(1, 1.1, 1)), C(.04, .06, .18, '#3f8a3a', 0, .6, 0, 7), texq(.5, .24, (g, w, h) => block(g, 'CAREERS\nPORTAL', 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, .34, .5, 0, { cut: true }))).at(.15, .72, .95); s.add(pk); const sm = PR.puff(14, .5, '#e0c8ff', { sc: .2, up: .8, op: .7 }).at(.15, 1.0, .95); s.add(sm); const ms = s.prop('ms', G(S(.17, '#a8aebd', 0, .16, 0, 1).sc(1, 1, .9), S(.11, '#b8becd', 0, .38, .04, 1), ...[-1, 1].flatMap(q => [C(.07, .07, .02, '#ffb8c8', 0, 0, 0, 10).rx(PI / 2).at(q * .1, .48, .02), S(.016, '#111', q * .04, .4, .14, 0)]), S(.02, '#ff8fa0', 0, .36, .15, 0), R(.05, .14, .02, '#1b1626', .13, .3, .08, .01).rz(-.3))).at(.98, 0, .95); s.add(ms); const hf = s.prop('hf', G(poly([[-.5, 0], [.5, 0], [.5, .5], [.3, .42], [.1, .56], [-.1, .42], [-.3, .55], [-.5, .45]], .02, '#ffffff'), texq(.8, .3, (g, w, h) => block(g, 'First name: Cinder', 0, 0, w, h, { font: 'InterB', c: '#1b1626' }), 0, .2, .02, 0, { cut: true }))).at(0, .1, 1.6); hf.rotation.x = -.3; s.add(hf); s.cam('ck', [0, 3.6, 1.2], [0, 4.0, -4.6], 36); s.cams.wide = { eye: [0, 1.9, 6.4], look: [0, 1.75, -.6], fov: 42 };
    return (t, c) => { s.now = t; const mn = c.on('mid') ? 60 : c.on('m59') ? 59 : c.on('m52') ? 52 : c.on('m30') ? 30 : 5; const T0 = lerp(mn - 4, mn, eo(max0(c.on('mid') ? c.cue('mid') : c.on('m59') ? c.cue('m59') : c.on('m52') ? c.cue('m52') : max0(c.cue('m30'))) / .4)); M.rotation.z = -T0 / 60 * TAU; H.rotation.z = -(11 + T0 / 60) / 12 * TAU; const w = c.on('pk'); pk.visible = w; lp.visible = !w; sm.run(t); sm.visible = w && c.cue('pk') < 1.6; sc.visible = vis(c, 'sc', 'nosc'); ms.visible = c.on('ms') && !w; ms.position.y = .06 * abs(sin(t * 9)); hf.visible = c.on('hf'); ck.scale.setScalar(c.on('mid') ? 1 + .06 * sin(t * 24) * Math.exp(-c.cue('mid') * 1.4) : 1); };
  },
  shots: `
1 cu fairy push | fairy:hips+sus | #spark
.@Then wide crash | fairy:pointL+smug, cin:smile+type | #sting ; #squeak@pumpkin
2 cu cin crash | cin:smug+dust | #ding
3 cam ck crash | cin:rest | !m30 ; #clock ; #bell:.5
4 ins sc d.95 crash | cin:nerv+typefast | !sc ; #tick ; #type ; !q2a@Now#1 ; #thud@Now#1 ; !q3a@Now#2 ; #thud@Now#2
.@since cu cin crash | cin:shock+headhold | !nosc ; #squeak
5 ins sc d.92 crash | cin:rage+bothup | !sc ; !exp ; #wrong ; #wah
6 cam ck crash | - | !nosc ; !m52 ; #clock
.@reference wide crash | cin:nerv+call, fairy:facepalm | !ms ; #ring
.@mouse ins ms d1.3 crash | cin:nerv+call | #squeak
7 cam ck crash | - | !m59 ; #clock ; #heart
.@She cu cin crash | cin:focus+typefast | #type
.@cover ins sc d.95 crash | cin:shock+gasp2, fairy:shock | !sc ; !cl ; #boom
8 cam ck crash | - | !nosc ; !mid ; #church ; #boom
9 wide crash | cin:shock+gasp2, fairy:cross+flat | !pk ; !hf ; #spark ; #splash
.@half ins hf d1.8 crash | - | #wah
10 cu fairy crash | fairy:flat+cross | #badum
11 wide push | cin:sad+droop, fairy:hips+smug | #bell:.4
.@ball cu cin | cin:cry+wipe | #heart
`.replace("fairy:hips+sus", "fairy:sus+hips"),
};
D2.W03 = {
  mood: 'warm', title: 'GOLDILOCKS AND\n*THE THREE CVS*', end: { mode: 'cv', who: 'gold,baby', arm: ['thumbs', 'cheer'] }, stk: { from: 34, to: 92 }, music: 'folk*.95',
  cast: { gold: ['s1 h:pigtails/gold t:dress/red/white lash f:white', -.35, .75, 15, { to: 'cam' }], dad: ['s4 h:bald t:shirt/rust/white l:brown w:1.25', 9, -.5, -90, { to: 'gold' }], baby: ['s4 h:bald t:tee/sky l:shorts/navy', 9.8, .3, -90, { to: 'gold' }] },
  set(s) {
    s.add(PR.floor(10, 8, '#b5804a'), PR.wall(10, 4.4, '#c89058', 0, -2.8), ...N(9, i => B(10, .03, .03, '#a5703c', 0, .3 + i * .48, -2.72)), PR.door(1.9, 0, -2.7, 0, { w: 1.1, h: 2.4, c: '#7a4a2a' }), PR.win(-1.9, 1.3, -2.7, 0, { w: 1.2, h: 1.2 }), sign('THE BEARS', 1.3, .35, { bg: '#7a4a2a', c: '#ffe08a', font: 'Serif' }, 1.9, 2.85, -2.68), stkLogo(1.2, -.1, 3.5, -2.7, 0, { bg: '#2f5bff' }), R(2.9, .1, .8, '#8a5a34', 0, .78, -.75, .03), ...[-1, 1].map(q => B(.12, .78, .6, '#7a4c2a', q * 1.25, 0, -.75))); const pg = (w, h, L, o = {}) => G(R(w + .06, h + .06, .03, '#e8dcc0', 0, -.03, 0, .01), texq(w, h, (g, W, H) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, W, H); if (o.long) { for (let i = 0; i < 42; i++) { g.fillStyle = '#8a90a8'; g.fillRect(W * .08, H * (.04 + i * .0225), W * (.6 + (i * 7 % 5) * .05), H * .008); } block(g, '25m BADGE', W * .1, H * .4, W * .8, H * .07, { font: 'InterX', c: '#e0383e' }); block(g, '50m BADGE', W * .1, H * .58, W * .8, H * .07, { font: 'InterX', c: '#e0383e' }); } else L.forEach((q, i) => { if (o.hl) { g.fillStyle = '#d8f5e2'; g.fillRect(W * .06, H * (.06 + i * .235), W * .88, H * .19); } block(g, q, W * .09, H * (.075 + i * (o.hl ? .235 : .45)), W * .82, H * (o.hl ? .16 : .36), { font: 'InterX', c: '#1b1626' }); }); }, 0, h / 2, .02, 0, { res: 420 })); const p1 = s.prop('pA', pg(.62, 2.3, [], { long: 1 })).at(-.88, .88, -.7), p2 = s.prop('pB', pg(.42, .42, ['Works hard.', 'Likes people.'])).at(0, .88, -.7), p3 = s.prop('pC', pg(.72, .98, ['Sold 212 pots', 'Cut waste 18%', 'Led 6 bears', '£940 raised'], { hl: 1 })).at(.85, .88, -.7); s.add(p1, p2, p3); const hs = [headOn(s, 'dad', critter('bear', '#8a5a34', { li: '#d9b088' }), { sc: 1.15 }), headOn(s, 'baby', critter('bear', '#a87444', { li: '#e8c8a0' }), { sc: 1.05 })]; s.mark('d1a', .85, -.05, -55); s.mark('b1a', .7, .95, -50); s.cams.wide = { eye: [.12, 1.9, 6.2], look: [.12, 1.6, -.6], fov: 42 };
    return (t, c) => { hs.forEach(f => f()); s.P.baby.root.scale.setScalar(.72); };
  },
  shots: `
1 wide push | gold:evil+tiptoe | #door ; #squeak
.@three cu gold crash | gold:star+gasp | #ding
2 cu gold crash | gold:sus+chin | #paper
.@This ins pA d1 crash | gold:cringe+look>left | #whoosh
3 ins pA d.75 | gold:cringe | #splash ; #badum@badges
4 cu gold | gold:sus+pinch | #tick
.@This ins pB d2.6 crash | - | #squeak
5 ins pC d1.6 crash | gold:rest | #ding ; #ding@Four ; #ding@number
6 cu gold crash | gold:love+heart | #spark
7 cu gold | gold:focus+chin | #clock ; pop:7 SECONDS~green~380~170@seven ; #ding@seven
.@Then wide crash | gold:shock+look>right, dad:at>2.2/-1.2/-60+walk>d1a~1.2, baby:at>2.4/-.6/-60+walk>b1a~1.2 | #door ; #thud ; #thud@home
8 cu dad crash | dad:at>d1a+hips | #sting ; #rumble
9 cu gold crash | gold:flat+shrug | #tick
.@problem wide crash | dad:at>d1a+facepalm, baby:at>b1a+gasp, gold:flat+cross | #badum
10 cu baby crash | baby:pray | #squeak
11 cu gold push | gold:smile+pointcam | #ding ; #fanfare@Monday
12 wide push | baby:cheer+jump, dad:cry+droop, gold:happy+clap | conf ; #cheer
`.replace('dad:cry+droop', 'dad:droop'),
};
D2.W04 = {
  mood: 'dawn', title: 'PULL OUT\n*THE OFFER*', end: { mode: 'streak', who: 'girl,kn', arm: ['show', 'headhold'] }, stk: { from: 1, to: 42 }, music: 'epic', vfx: { n: 'hall' }, look: { bgt: [.45, .6, .85], bgb: [1, .85, .65] },
  cast: { kn: ['s1 h:slick/blond t:sweater/slate/white hat:knight l:slate cape:red glove:slate'.replace('hat:knight ', ''), -.95, .55, 40, { to: 'cam' }], kn2: ['s2 h:side/brown t:sweater/grey/royal l:grey cape:royal glove:grey mo:brown', .95, .55, -40, { to: 'cam' }], girl: ['s5 h:braids/black t:shirt/tan/green l:brown f:brown lash', 9, .9, -90, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(24, 16, '#6a9a4a'), ...[-5, 0, 5].map((x, i) => hill(x, -9, 3.4, i % 2 ? '#5a8a3f' : '#4f7d38')), G(R(3.6, 3.2, 1, '#9a9fb0', 0, 0, 0, .03), ...N(6, i => B(.36, .4, 1.02, '#9a9fb0', -1.5 + i * .6, 3.2, 0)), ...[-1, 1].map(q => G(C(.7, .75, 4.2, '#8a90a4', 0, 0, 0, 12), C(0, .85, 1.3, '#b5283a', 0, 4.2, 0, 12)).at(q * 2.1, 0, 0)), R(1.0, 1.7, 1.05, '#5a3a24', 0, 0, .02, .1)).at(0, 0, -7), ...[-1, 1].map(q => { const f = flag('SIMPLYTK', '#2f5bff', .9, .5, 3.4); return f.at(q * 1.9 - (q < 0 ? .4 : 0), 0, -2.4); }), stkLogo(1.4, 0, 2.95, -6.45, 0, { bg: '#2f5bff' }), S(1.0, '#8a8f9c', 0, .3, -.3, 1).sc(1.25, .75, 1), S(.5, '#7a7f8c', -.8, .1, -.1, 1), S(.45, '#9a9fac', .75, .1, -.05, 1)); const cr = mob(s, 1, { x0: -2.3, x1: 2.3, z0: -2.0, n: 6, seed: 616, act: 'clap' }); const ev = s.prop('ev', G(PR.envelope('OFFER', { w: .8 }).at(0, .35, 0), S(.6, '#ffe08a@.18', 0, .1, 0, 2))); s.add(ev); const ray = N(8, i => { const m = B(.05, 1.0, .02, '#ffe08a@.35', 0, .5, 0); const g = G(m).at(0, 1.35, -.35); g.rotation.z = i * PI / 4; s.add(g); return g; }); const tn = s.prop('tn', G(S(.16, '#f4e8f0', 0, 0, 0, 1), S(.13, '#a05aa0', 0, .06, 0, 1), ...N(3, i => rod([0, .14, 0], [(i - 1) * .1, .34, 0], .015, '#4f9a3a'))), [0, 0, .06, 0, 0, 0]).at(0, -6, 0); s.mark('st', 0, .62, 180); s.mark('sg', .55, .55, -50); s.cams.wide = { eye: [0, 1.9, 6.2], look: [0, 1.5, -.5], fov: 42 };
    return (t, c) => { const q = c.cue('out'); const tw = c.cue('tw'); const pull = vis(c, 'tug', 'notug') ? .02 * sin(t * 40) : 0; ev.position.set(pull, q >= 0 ? .95 + 1.35 * eo(q / .6) + .05 * sin(t * 3) : .95 + (c.on('lft') ? .12 : 0), -.35 + (q >= 0 ? .4 : 0)); ev.rotation.y = q >= 0 ? .2 * sin(t * 2) : tw >= 0 ? (c.on('tw2') ? .8 - 1.6 * cl(c.cue('tw2') / .3) : .8 * cl(tw / .3)) : 0; ray.forEach((m, i) => { m.visible = true; m.rotation.z = i * PI / 4 + t * .4; m.scale.y = q >= 0 ? 1.9 : 1; m.position.y = q >= 0 ? 2.2 : 1.2; }); };
  }, hold0: {},
  shots: `
1 ins ev d1.9 crash | kn:hips, kn2:hips | #church ; #spark
.@shall wide push | kn:proud+hips, kn2:proud+cross | #fanfare
2 cu kn crash | kn:smug+stop | #ding
.@very cu kn | kn:proud+dust | #tick
3 wide crash | kn:at>-.35/.45/150+rage+pull | !tug ; #squeak ; #crack@pops
.@It's cu kn crash | kn:at>-.95/.55/40+shock+headhold | !notug ; #wah
4 cu kn2 crash | kn2:smug+pinch | #ding
5 wide crash | kn2:at>.4/.45/-150+rage+pull, kn:flat+cross | !tug ; #squeak
.@LinkedIn cu kn2 crash | kn2:at>.95/.55/-40+flat+shrug | !notug ; #badum
6 wide crash | girl:at>1.9/1.25/-90+walk>.5/1.05/-150~1.5, kn:sus+look>girl, kn2:sus+look>girl | #tick
.@looks cu girl crash | girl:at>.5/1.05/-60+think+chin | #ding
7 cu girl | girl:smile+pinch | #ding
8 cu kn crash | kn:shock | #scratch
9 wide crash | girl:at>.45/.5/-150+focus+give | !tw ; #crack ; !lft@Lift ; #ding@Lift ; !tw2@right ; #crack@right
.@turnip cu girl crash | girl:at>.55/.75/-20+proud+show+hold=tn | #pop
10 wide crash | girl:star+pointup, kn:shock+gasp2, kn2:shock+gasp2 | !out ; #spark ; #fanfare ; conf
11 cu kn2 crash | kn2:cry+pointL | #squeak
12 ins ev d2 | girl:proud | #church:.4
.@done cu girl push | girl:smug+dust | #ding
`,
};
D2.W05 = {
  mood: 'dawn', title: '10,000 BC:\n*THE FIRST CRASH*', end: { mode: 'market', who: 'ug,og', arm: ['headhold', 'cross'] }, stk: { q: 'One rock, in fish', b: 1, k: 10 }, music: 'tense*.85', look: { bgt: [.55, .35, .45], bgb: [1, .7, .45] },
  cast: { ug: ['s4 h:wild/brown t:vest/tan/brown l:shorts/brown bare bigbeard:brown w:1.15', -.8, .5, 45, { to: 'og' }], og: ['s5 h:wild/black t:vest/brown/tan l:shorts/tan bare beard:black w:1.2', .8, .5, -45, { to: 'ug' }] },
  set(s) {
    s.add(PR.floor(26, 16, '#c89a5a'), ...[[-1.8, -2.4, 1.5, 2.8], [1.9, -2.6, 1.6, 3.0]].map(q => S(q[2], '#8a6a4a', q[0], .8, q[1], 1).sc(1, 1.2, .8)), S(1.6, '#7a5a3e', 0, 2.9, -2.9, 1).sc(1.5, .6, .8), S(1.0, '#2a1a15', 0, .8, -2.75, 1).sc(1, 1.2, .6), ...[-5, 4.6].map(x => C(0, 2.6, 5, '#7a5a5a', x, 0, -10, 7)), stkLogo(1.2, 0, 2.85, -1.55, 0, { bg: '#8a6a4a', c1: '#fff3d0', c2: '#fff3d0', m: '#fff3d0', d: 0 }), G(...N(5, i => rod([cos(i * 1.25) * .3, 0, sin(i * 1.25) * .3], [0, .3, 0], .04, '#5a3a24'))).at(0, 0, 1.25)); const fr = PR.flame(.4).at(0, .1, 1.25); s.add(fr);
    const mt = s.prop('mt', G(C(0, 3.6, 6, '#8a8f9c', 0, 0, 0, 7), C(0, .9, 1.5, '#ffffff', 0, 4.52, 0, 7), ...N(20, i => S(.3 + (i % 3) * .1, ['#9a9fac', '#7a7f8c'][i % 2], cos(i * 2.4) * (3.2 - (i % 6) * .4), (i % 6) * .65, 1.8 + sin(i * 2.4) * .8, 0)))).at(20, 0, -5); s.add(mt, PR.floor(16, 10, '#b58a50').at(20, 0, 0), sign('ROCK', 1.6, .6, { bg: '#fffdf0', font: 'Marker' }, 20, 6.7, -4.4));
    const fish = () => G(S(.13, '#5fb0ff', 0, 0, 0, 1).sc(1.6, .8, .5), poly([[-.12, -.1], [0, 0], [-.12, .1]], .03, '#3f8ad0').at(-.2, 0, 0), S(.02, '#111', .12, .03, .06, 0)); s.prop('fsh', fish(), [0, 0, .08, 0, 0, 0]).at(0, -6, 0); s.prop('rck', S(.13, '#8a8f9c', 0, 0, 0, 0), [0, 0, .08, 0, 0, 0]).at(0, -6, 0); const fs = N(10, i => { const f = fish(); f.at(-.1 + (i % 5) * .24, 2.65 - Math.floor(i / 5) * .3, .3); s.add(f); return f; }); const bigR = S(.3, '#9a9fac', -.65, 2.5, .3, 0); s.add(bigR); s.prop('exc', G(B(2.0, .9, .02, '#ffffff@.01', .1, 2.05, .3))); s.add(s.p.exc);
    const wl = s.prop('wl', G(R(2.1, 1.35, .12, '#a5825a', 0, 0, 0, .2), texq(1.85, 1.1, (g, w, h) => { const c = s.ctl(s.now || 0); g.strokeStyle = c.on('cr') ? '#c8202f' : '#fff3d0'; g.lineWidth = w * .03; g.lineCap = 'round'; const k = c.on('cr') ? 1 : cl(c.cue('ch') / 1.4); const P = [[.06, .85], [.2, .76], [.32, .8], [.46, .58], [.58, .62], [.72, .3], [.84, .12], [.95, .95]]; const n = c.on('cr') ? 8 : 2 + Math.floor(k * 5); g.beginPath(); P.slice(0, n).forEach((p, i) => i ? g.lineTo(p[0] * w, p[1] * h) : g.moveTo(p[0] * w, p[1] * h)); g.stroke(); }, 0, .68, .07, 0, { cut: true, dyn: 1 }))).at(0, 1.95, -.4); s.add(wl); const st = N(16, i => { const m = S(.1 + (i % 4) * .05, '#8a8f9c', 0, 0, 0, 0); s.add(m); return m; }); s.cam('mt', [20, 1.8, 7.5], [20, 3.2, -4], 44); s.cams.wide = { eye: [0, 1.8, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; fr.flick(t); const e = vis(c, 'ex', 'noex'); const n = c.on('f10') ? 10 : c.on('f5') ? 5 : c.on('f2') ? 2 : 1; fs.forEach((f, i) => { f.visible = e && i < n; f.rotation.z = .15 * sin(t * 6 + i); }); bigR.visible = e; bigR.rotation.y = t; wl.visible = vis(c, 'ch', 'noch') || vis(c, 'cr', 'noch'); const q = c.cue('fall'); st.forEach((m, i) => { m.visible = q >= 0 && q < 2.6; m.position.set(-1.3 + (i * .73 % 2.6), Math.max(.08, 4.5 + (i % 5) * .5 - 4.9 * max0(q - i * .04) ** 2), .2 + (i % 3) * .5); }); };
  }, hold0: { ug: 'fsh', og: 'rck' },
  shots: `
1 wide push | ug:proud+show, og:proud+show | #wind:.4 ; box:10,000 BC~white~330
.@Ug cu ug crash | ug:happy+show | #splash
.@Og cu og crash | og:happy+show | #thud
2 cu ug push | ug:happy+offer | #ding
3 wide crash | ug:give, og:give+happy | #fanfare
4 ins exc d1 crash | ug:shock+look>up, og:smug | !ex ; #ding ; !f2@Two ; #pop@Two ; !f5@Five ; #pop@Five ; !f10@Ten ; #pop@Ten
5 cu ug crash | ug:star+pointup | !noex ; #ding
.@go ins wl d.9 crash | ug:star+pointup | !ch ; #slideup
6 wide crash | ug:evil+bothup, og:sus+cross | !noch ; #cash ; #thud@cave
.@all cu ug crash | ug:star+hug | pop:ALL IN~green~380~250 ; #boom
7 cu og push | og:think+look>up | #tick
.@mountain cam mt crash | - | #sting
8 cu og crash | og:flat+point | #tick
.@made cam mt crash | - | #boom
9 ins wl d.9 crash | ug:shock+headhold, og:cross | !cr ; #slide ; #crash
.@crash wide crash | ug:scared+surrender, og:cringe+look>up | !noch ; !fall ; #crash ; #rumble
10 cu ug crash | ug:cry+cross | pop:DIAMOND HANDS~cyan~380~130 ; #ding
11 cu og crash | og:flat+shrug | #badum
12 wide push | ug:cry+droop, og:facepalm | #wind:.4
.@trousers cu ug | ug:flat+look>down | #squeak
13 cu og push | og:smug+pinch | #tick
`,
};
D2.W06 = {
  mood: 'office', title: 'HE SNUCK INTO GOLDMAN\n*IN A HORSE*', end: { mode: 'prob', who: 'gus,ga', arm: ['shrug', 'salute'] }, stk: { qs: [['Two dice. Chance of a seven?', ['1/12', '1/6', '1/7', '1/36'], 1]] }, music: 'heist',
  cast: { gus: ['s8 h:mop/brown t:hoodie/rust l:navy', 40, .1, 0, { to: 'cam', seat: .3, base: 'sit' }], ga: ['s5 h:buzz/black t:suit/navy/white/navy hat:police/navy l:navy w:1.2', -1.1, .75, 40, { to: 'cam' }], gb: ['s2 h:side/grey t:suit/navy/white/navy hat:police/navy l:navy mo:grey', 1.1, .75, -40, { to: 'cam' }] },
  set(s) {
    const hall = (x, wall, fl) => G(PR.floor(12, 9, fl), PR.wall(12, 5.2, wall, 0, -3.4), ...[-1, 1].map(q => pillar(q * 2.3, -2.6, 5, '#e6e0d0', .24))).at(x, 0, 0); s.add(hall(0, '#c8b89a', '#e0d8c8'), sign('GOLDMAN SACHS', 3.0, .55, { bg: '#1b2a4a', c: '#ffffff', font: 'Serif' }, 0, 4.2, -3.3), stkLogo(1.3, 0, 3.5, -3.3, 0, { bg: '#2f5bff' }), R(2.6, 1.0, .6, '#5a4030', 0, 0, -2.4, .03), PR.plant(-2.5, -1.0, { h: 1.4 }), PR.plant(2.5, -1.0, { h: 1.4 })); s.add(hall(20, '#24304a', '#4a5468'), ...N(5, i => PR.monitor(PR.chart({ seed: i + 60, up: i % 2 }), 18.2 + i * .9, 2.5, -3.2, 0, { w: .8, h: .55, stand: 0 })), PR.digi(t => 'RATES  4.12  +0.03  FX  1.27', 4.2, .3, 20, 3.7, -3.25, 0, {}), PR.desk(18.6, -1.6, { w: 1.3, c: '#dfe3ea' }), PR.desk(21.4, -1.6, { w: 1.3, c: '#dfe3ea' })); [[18.6, -2.1], [21.4, -2.1]].map((p, i) => s.extra(['s7 h:afro/black t:shirt/white l:navy', 's1 h:bob/red t:shirt/sky l:navy lash'][i], p[0], p[1], 0, { act: 'nod' }));
    const hz = s.prop('hz', G(R(1.9, .95, .85, '#b5824a', 0, 1.0, 0, .06), ...N(5, i => B(.02, .96, .87, '#8a5a30', -.72 + i * .36, 1.0, 0)), R(.5, 1.0, .5, '#b5824a', .95, 1.65, 0, .05).rz(-.35), R(.75, .42, .42, '#c08c52', 1.45, 2.4, 0, .06), ...[-1, 1].flatMap(q => [C(0, .07, .2, '#8a5a30', 1.15, 2.82, q * .13, 5), S(.06, '#fff', 1.5, 2.68, q * .21, 1), S(.032, '#111', 1.52, 2.68, q * .255, 1), S(.025, '#5a3a20', 1.79, 2.6, q * .1, 0)]), ...N(6, i => B(.09, .26, .12, '#4a3020', .72 + i * .06, 2.62 - i * .17, 0)), ...[-1, 1].flatMap(q => [-.7, .7].map(x => G(R(.18, .9, .18, '#a5743f', 0, .15, 0, .03), C(.16, .16, .1, '#4a3020', 0, 0, 0, 14).rx(PI / 2).at(0, .16, .1 * q)).at(x, 0, q * .3))), tube([[-.95, 1.9, 0], [-1.2, 1.75, 0], [-1.25, 1.3, 0]], .06, '#4a3020'), stkLogo(1.1, -.1, 1.72, .435, 0, { bg: '#b5824a', d: 0 }), tube([[.95, 2.35, .28], [1.02, 1.85, .34], [1.1, 2.3, .3]], .015, '#2f5bff'), R(.3, .4, .02, '#ffffff', 1.02, 1.45, .44, .01), texq(.26, .32, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); block(g, 'HORSE\nvisitor', w * .04, h * .15, w * .92, h * .7, { font: 'InterX', c: '#24346b' }); }, 1.02, 1.65, .46, 0, {}))); s.add(hz); hz.scale.setScalar(.86);
    s.add(G(PR.floor(4, 3, '#7a5230'), ...N(10, i => B(.32, 2.2, .06, i % 2 ? '#8a5e38' : '#7a5230', -1.5 + i * .33, 0, -.8)), B(4, .1, 2, '#6a4628', 0, 2.05, 0), ...[-1, 1].map(q => B(.08, 2.2, 2, '#6a4628', q * 1.35, 0, 0)), R(.7, .3, .4, '#5a3a22', 0, 0, .05, .02), Q(.4, .16, '#ffe9b0!', .6, 1.55, -.76), stkLogo(.7, -.65, 1.75, -.76, 0, { bg: '#2f5bff' })).at(40, 0, 0)); const dc = [0, 1].map(i => { const m = G(R(.36, .36, .36, '#ffffff', 0, -.18, 0, .05), ...[[-.1, .1], [.1, -.1], ...(i ? [[-.1, -.1], [.1, .1], [0, 0]] : [])].map(p => S(.035, '#1b1626', p[0], p[1], .175, 0))); s.add(m); return m; }); s.cam('tfl', [20.1, 2.1, 7.0], [20.1, 1.7, -.4], 44); s.cam('inn', [40, 1.35, 3.6], [40, 1.1, 0], 44); s.mark('ma', 19.0, .9, 45); s.mark('mb', 21.25, 1.0, -45); s.cams.wide = { eye: [.1, 2.0, 7.2], look: [.12, 1.75, -.6], fov: 44 };
    return (t, c) => { s.now = t; const b = c.on('home'); const f = c.on('tf') && !b; hz.position.set(f ? 19.95 : c.on('in') && !b ? lerp(-3.4, -.2, eo(c.cue('in') / .9)) : b ? lerp(-.2, -.8, eo(c.cue('home') / 1)) : -.2, .02 * abs(sin(t * 8)), f ? -.35 : -.9); hz.rotation.z = .02 * sin(t * 6); dc.forEach((m, i) => { m.visible = vis(c, 'dice', 'nodice'); m.position.set(19.85 + i * .5, 3.2 + .05 * sin(t * 4 + i), .5); m.rotation.set(t * .8, t * .9 + i, 0); }); };
  },
  shots: `
1 wide push | ga:flat+hips, gb:flat+cross | !in ; #thud ; #squeak
.@So cam inn crash | gus:evil+pinch | #sting ; #squeak
2 cu ga crash | ga:sus+chin+look>right | #tick
3 cu gb | gb:sus+point | #tick ; #ding@lanyard
4 cu ga crash | ga:happy+thumbs | #badum
5 wide crash | ga:salute, gb:salute | #ding
.@All cam tfl crash | ga:at>ma+hips, gb:at>mb+hips | !tf ; #slide ; #cheer:.3
6 cam tfl | ga:sus+look>right, gb:sus+look>left | #flatline:.4 ; #sting@question
7 cu gb crash | gb:sus+pointcam | #tick
.@Two cam tfl crash | gb:present | !dice ; #ding ; #sting@seven
8 cam tfl | ga:flat+cross, gb:flat+cross | #clock
.@Inside cam inn crash | gus:sweat+fingers | !nodice ; #heart
9 cu gus crash | gus:shock+gasp | #squeak
10 cu ga crash | ga:flat+pinch | pop:1/6~green~380~260 ; #ding
11 wide crash | ga:at>-1.1/.75/40+pointL, gb:at>1.1/.75/-40+wave, gus:rest | !home ; #slide
.@They cu gb crash | gb:love+hug | #heart
12 wide crash | ga:flat+hips, gb:proud+present | #cash ; #fanfare@promoted ; pop:PROMOTED~green~200~190
13 cam inn push | gus:cry+droop | #tick
.@hard cu gus | gus:think+chin | #ding
`,
};
D2.W07 = {
  mood: 'dusk', title: 'THE PORTAL\n*ROLLED BACK DOWN*', end: { mode: 'oa', who: 'sis,gob', arm: ['push', 'write'] }, stk: { per: .8 }, music: 'orch', vfx: { gob: 'tannoy' },
  cast: { sis: ['s3 h:curly/brown t:robe/white/cream l:cream bare bigbeard:brown w:1.2', -1.2, .4, 70, { to: 'cam' }], gob: ['s5 h:spiky/black t:vest/purple/white l:purple g', 20, .1, 0, { to: 'cam' }] },
  set(s) {
    const sl = 22 * PI / 180; const by = x => x * Math.tan(sl); const hl = poly([[-9, -5], [9, -5], [9, by(9)], [-9, by(-9)]], 3.2, '#c8864a'); hl.position.z -= .2; s.add(hl); s.add(...N(16, i => S(.12 + (i % 3) * .08, '#a56a3a', -5 + i * .7, by(-5 + i * .7) + .02, 1.15 - (i % 4) * .8, 0)), ...N(3, i => PR.cloud(-3 + i * 3, 3.6 + i, -10, 1.2)), S(1.3, '#ffb060!', 2.6, 5.6, -13, 2), ...[-4.5, 5].map(x => C(0, 3, 4.5, '#8a4a5a', x, -2, -10, 6)), flag('SUBMIT', '#1f9d55', .9, .45, 1.9).at(1.75, by(1.75), -.9), G(...[-1, 1].map(q => pillar(q * .7, 0, 2.2, '#f4ead8', .12)), B(2, .2, .5, '#f4ead8', 0, 2.2, 0), stkLogo(1.5, 0, 2.95, .1, 0, { bg: '#2f5bff' })).at(-.9, by(-1.6), -1.4));
    const bl = s.prop('bl', G(S(.92, '#8a8f9c', 0, 0, 0, 2), texq(1.05, .78, (g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a4a9a'; g.fillRect(0, 0, w, h * .2); block(g, 'CAREERS PORTAL', w * .05, h * .02, w * .9, h * .16, { font: 'InterX', c: '#fff' }); block(g, c.on('fn') ? 'First Name' : c.on('err') ? 'Oops! Error' : c.on('p9') ? 'Page 9 of 9' : c.on('p2') ? 'Page 2 of 9' : 'Page 1 of 9', w * .08, h * .28, w * .84, h * .28, { font: 'InterX', c: c.on('err') && !c.on('fn') ? '#e0383e' : '#1b1626' }); g.strokeStyle = '#8a90a8'; g.lineWidth = 4; g.strokeRect(w * .08, h * .64, w * .84, h * .22); }, 0, 0, .95, 0, { dyn: 1, res: 300 }))); s.add(bl);
    s.add(PR.floor(9, 6, '#7a5a8a').at(20, 0, 0), PR.wall(9, 4.6, '#4a3560', 20, -2), R(2.0, .95, .5, '#6a4a80', 20, 0, .65, .03), sign('GODS OF ADMIN', 1.9, .4, { bg: '#ffe08a', font: 'Serif' }, 20, 3.0, -1.9), stkLogo(1.0, 20, .72, .92, 0, { bg: '#2f5bff' }), ...N(16, i => R(.34, .05, .44, i % 2 ? '#ffffff' : '#f4ead2', 18.9 + (i % 2) * .05, i * .06, -.6, .005)), ...N(20, i => R(.34, .05, .44, i % 2 ? '#ffffff' : '#f4ead2', 21.1 + (i % 2) * .05, i * .06, -.6, .005))); s.cams.wide = { eye: [-.3, 2.0, 7.4], look: [-.25, 1.35, -.4], fov: 44 }; s.cam('gb', [20, 1.75, 5.0], [20, 1.55, 0], 42);
    return (t, c) => { s.now = t; const K = c.on('top') ? ['top', .45, .95] : c.on('p9') ? ['p9', .05, .45] : c.on('p2') ? ['p2', -.4, .05] : ['up', -.4, -.4]; let x = lerp(K[1], K[2], eio(max0(c.cue(K[0])) / .7)); const sx = x; const q = c.cue('down'); if (q >= 0) x = Math.max(-7, .95 - q * q * 4); bl.position.set(x + .1, by(x + .1) + .92 / cos(sl) - .02 + .012 * sin(t * 20), .1); bl.children[0].rotation.z = -x * 1.6; bl.children[1].rotation.z = .05 * sin(t * 3) + (q >= 0 ? q * 9 : 0); const px = q >= 0 ? .55 : sx - .95; const P = s.P.sis.root; P.position.set(px, by(px) - .02, q >= 0 ? 1.0 : .3); };
  },
  shots: `
1 wide push | sis:sweat+push | #wind ; #thunder:.4
.@gave cu sis crash | sis:shock+look>right+push | #boom
2 cam gb crash | gob:flat+type | #ding
3 cu sis crash | sis:angry+push | #thud
4 cu gob | gob:flat+no+write | #wrong
5 cu sis crash | sis:rage+push | #badum
6 wide crash | sis:sweat+push | !up ; #squeak ; !p2@Page#2 ; #thud@Page#2 ; !p9@Page#3 ; #thud@Page#3
7 cu gob crash | gob:smile+type | #tick
.@American cu gob crash | gob:evil+pinch | pop:MM/DD/YY~red~380~170 ; #sting
8 wide crash | sis:star+push | !top ; #ding
.@see cu sis crash | sis:love+reachup | #heart
9 cu gob crash | gob:flat+type | #wrong ; pop:OOPS!~red~380~230
10 wide crash | sis:shock+gasp2+turn>-60 | !err ; !down ; #rumble ; #slide ; #crash@All
.@First cu sis | sis:dead+droop | #wah
11 cu sis crash | sis:rage+bothup | #thunder
12 wide | sis:tired+wipe | #wind
.@save cu sis | sis:think+chin | #ding
`,
};
export default D2;
