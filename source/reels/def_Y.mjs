import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const max0 = x => Math.max(0, x);
D2.Y01 = {
  mood: 'xmas', title: 'NOBODY KNOWS\n*WHAT DAY IT IS*', end: { mode: 'streak', who: 'you,mum', arm: ['type', 'eat'] }, stk: { from: 1, to: 9 }, music: 'xmas*.85',
  cast: { you: ['s1 h:mop/brown t:pj/royal/white l:royal bare', -.75, .7, 25, { to: 'mum', seat: .3, base: 'sit' }], mum: ['s2 h:curly/ginger t:robe/pink/white l:pink f:pink lash g hat:party/gold', .55, -.35, -15, { to: 'you', seat: .5, base: 'sit' }], dad: ['s2 h:side/grey t:pj/red/white l:red f:brown mo:grey hat:party/green', -.35, -.4, 15, { to: 'you', seat: .5, base: 'sit' }] },
  set(s) {
    s.add(PR.room(9, 7, 3.9, { f: '#8a5a3a', w1: '#3f6a5a', skirt: '#f4ead8' }), PR.sofa(.1, -.5, { w: 2.3, c: '#a5384a' }), PR.xmas(2.0, -2.0, { h: 2.6 }), PR.gift(1.6, 0, -1.2, { c: '#2f5bff', r: '#ffffff' }), PR.gift(2.15, 0, -1.0, { c: '#e0383e', w: .3 }), stkLogo(1.3, .1, 3.0, -3.4, 0, { bg: '#2f5bff', glow: 1 }), S(.5, '#e27aa8', -.75, .16, .62, 2).sc(1.25, .55, 1.1), bunting(-3, 3, 3.6, -3.2, ['#e0383e', '#ffd23f', '#1f9d55']), C(1.6, 1.6, .02, '#c8a070', 0, .005, .5, 26)); s.add(PR.table(.85, .55, .42, '#6b4028', { x: .5, z: 1.1 })); const wedgeC = (x, y, z, k = 1, c = '#ffd23f') => G(poly([[-.16, 0], [.16, 0], [.16, .2]], .14, c), S(.025, shade(c, .8), .05, .06, .075, 0)).at(x, y, z).sc(k, k, k); s.add(wedgeC(.35, .42, 1.1), wedgeC(.7, .42, 1.15, .8, '#f4e8c0'), ...N(5, i => R(.09, .02, .09, '#d9a35a', .45 + (i % 3) * .1, .42, 1.25 + Math.floor(i / 3) * .1, .005))); s.prop('chz', wedgeC(0, 0, 0, .8), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); const cal = s.prop('cal', lab(s, (c, t) => c.on('ch2') || (c.on('ch') && !c.on('spin')) ? 'CHEESE' : ['MONDAY?', 'TUESDAY?', 'SUNDAY?', 'DAY 361', 'WEDNESDAY?', 'CHEESE'][Math.floor(t * 3) % 6], 1.6, .5, .1, 2.45, -1.2, 0, { bg: '#fffdf0', c: '#c8202f' })); s.add(cal); s.prop('phn', PR.phone('oa', 0, 0, 0, { h: .3, o: { per: .8 } }), [0, -.04, .07, -.4, 0, 0]).at(0, -6, 0); const big = s.prop('big', G(R(1.5, .7, .04, '#ffffff', 0, -.35, 0, .08), texq(1.36, .56, (g, w, h) => { block(g, 'Applications close', w * .04, h * .06, w * .92, h * .32, { font: 'InterB', c: '#474d6e' }); block(g, '31 DECEMBER', w * .04, h * .42, w * .92, h * .5, { font: 'InterX', c: '#e0383e' }); }, 0, 0, .025, 0, { cut: true }))).at(-.1, 2.35, .7); s.add(big); const zz = N(6, i => { const m = texq(.22, .22, (g, w, h) => block(g, 'Z', 0, 0, w, h, { font: 'Lilita', c: '#ffffff' }), 0, 0, 0, 0, { cut: true }); s.add(m); return m; }); s.cams.wide = { eye: [0, 1.7, 5.6], look: [0, 1.35, -.3], fov: 42 };
    return (t, c) => { s.now = t; big.visible = vis(c, 'big', 'nobig'); cal.visible = !big.visible; const z = vis(c, 'zz', 'nozz'); zz.forEach((m, i) => { const q = (t * .6 + i / 6) % 1; m.visible = z; m.position.set((i % 2 ? .6 : -.3) + q * .3, 1.6 + q * 1.0, .2); m.scale.setScalar(.5 + q); }); };
  },
  shots: `
1 wide push | you:tired+droop, mum:happy+eat+hold=chz, dad:sleep+rest | #bell:.3 ; #tick
2 cu you | you:tired+rub | #tick
3 cu mum crash | mum:happy+show+hold=chz | !ch ; #badum ; pop:CHEESE~yellow~380~210
4 wide | you:flat+sleepdesk, mum:eat+happy, dad:sleep | !spin ; #snore
.@sofa's cu you crash | you:cringe+look>down | #squeak ; #sting:.4
5 cu dad crash | dad:sleep+shrug | #tick ; #scratch@didn't
6 cu you crash | you:shock+phone2+hold=phn | #msg
.@Applications ins big d1.1 crash | you:shock+gasp2 | !big ; #sting ; #boom@thirty-first
7 cu you crash | you:scared+headhold | !nobig ; #heart
8 cu mum | mum:happy+offer+hold=chz | !ch2 ; #badum
9 wide crash | mum:sleep+rest, dad:sleep+rest, you:sus+look>right | !zz ; #snore
.@You cu you crash | you:evil+rub | #ding
.@beanbag wide crash | you:star+cheer | !nozz ; #fanfare
10 cu you | you:focus+typefast+hold=phn | #type ; pop:10 MIN~green~380~230
.@Then cu you crash | you:happy+eat+hold=chz | #chew
11 cu dad crash | dad:proud+pointup | #tick
12 wide push | you:flat+no, mum:flat+no, dad:nerv | #wah
`,
};
D2.Y02 = {
  mood: 'day', title: 'THE GYM IN JANUARY\n*vs FEBRUARY*', end: { mode: 'streak', who: 'ron,newb', arm: ['wipe', 'headhold'] }, stk: { from: 1, to: 42 }, music: 'techno', look: { bgt: [.75, .82, .92], bgb: [.95, .95, .95] },
  cast: { ron: ['s5 h:ring/grey t:vest/char/white l:shorts/grey f:white beard:grey w:1.15', .45, .0, -10, { to: 'cam' }], newb: ['s1 h:crop/blond t:tee/lime/white l:shorts/orange f:lime band'.replace(' band', ''), -.65, .85, 20, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#3a3f4e'), PR.wall(12, 4.8, '#dfe5ee', 0, -3.4), B(12, .5, .03, '#2f5bff', 0, 1.0, -3.36), stkLogo(2.2, 0, 4.4, -3.35, 0, { bg: '#2f5bff', glow: 1 }), stkPoster('DAY 30\nIS THE\nFLEX.', .9, 1.2, -2.3, 3.3, -3.35)); const tm = x => G(R(.8, .16, 1.6, '#23262f', 0, 0, 0, .04), R(.62, .02, 1.5, '#4a4f5c', 0, .16, 0, .01), ...[-1, 1].map(q => rod([q * .36, .1, -.7], [q * .36, 1.25, -.75], .03, '#8a90a0')), R(.72, .32, .08, '#23262f', 0, 1.15, -.75, .03), Q(.5, .2, '#4be08a!', 0, 1.31, -.7)).at(x, 0, -1.0); s.add(tm(-1.5), tm(0.45), tm(2.0)); const rk = G(...[-1, 1].map(q => rod([q * .5, 0, 0], [q * .5, 2.3, 0], .04, '#e0383e')), rod([-.5, 2.3, 0], [.5, 2.3, 0], .04, '#e0383e'), rod([0, 2.3, 0], [0, 1.65, 0], .01, '#111'), R(.42, .6, .12, '#a5744a', 0, 1.0, .05, .05), R(.5, .12, .2, '#a5744a', 0, 1.55, .05, .05)).at(-.65, 0, -2.4); s.add(rk); const cr = mob(s, 5, { x0: -2.6, x1: 2.7, z0: 1.15, dz: -.75, dy: 0, n: 8, yaw: 0, seed: 1010, act: 'jump' }); const tw = N(3, i => { const m = S(.28, '#a58a6a', 0, .28, 0, 1); s.add(m); return m; }); const cd = s.prop('cd', lab(s, c => c.on('feb') ? '1 FEB' : c.on('j19') ? '19 JAN' : c.on('j9') ? '9 JAN' : '1 JAN', 1.3, .5, 0, 3.0, -.6, 0, { bg: '#ffffff', c: '#e0383e' })); s.add(cd); s.prop('mug', PR.mug ? PR.mug(0, 0, 0) : PR.cup(0, 0, 0), [0, -.05, .06, 0, 0, 0, 1]).at(0, -6, 0); s.cams.wide = { eye: [0, 2.1, 6.4], look: [0, 1.6, -.6], fov: 43 };
    return (t, c) => { const n = c.on('feb') ? 0 : c.on('j19') ? 3 : c.on('j9') ? 14 : 40; cr.forEach((e, i) => { const near = abs(e.position.x) < 1.15 && e.position.z > .3; e.visible = (i * 17 % 40) < n && !near; }); tw.forEach((m, i) => { const q = c.cue('feb'); m.visible = q >= 0 && q < 4; m.position.set(-4 + q * 2.6 - i * 1.4, .28 + .12 * abs(sin(q * 5 + i)), .6 + i * .3); m.rotation.z = -q * 6; }); s.P.newb.root.visible = !(c.on('j9') && !c.on('nb')); };
  },
  shots: `
1 wide push | newb:happy+cheer, ron:flat+run+rest | #whistle ; #cheer:.3 ; #slide:.4
2 cu newb crash | newb:star+cheer | #fanfare
3 wide crash | newb:nerv+scan, ron:flat+run | #boom ; #cheer:.3
.@One#1 cu ron crash | ron:sus+stand+look>left | #scratch
4 wide crash | ron:flat+run | !j9 ; #whoosh ; #tick
5 wide crash | ron:flat+run | !j19 ; #whoosh ; #tick
6 wide crash | ron:flat+run | !feb ; #wind ; #boom
7 cu ron push | ron:flat+run | #squeak
8 cu ron | ron:smile+stand+wave | #ding
9 wide | newb:at>-.65/.85/40+shock+look>ron, ron:flat+stand+drink+hold=mug | !nb ; #tick ; #ding@Everyone ; #wind@Nobody
10 cu newb crash | newb:sus+pray | #tick
11 cu ron push | ron:flat+shrug | #ding ; pop:10 MIN~green~380~230@ten
.@go cu ron crash | ron:smile+wave | #badum
12 wide crash | newb:happy+thumbs, ron:nod+cross | #tick ; #fanfare@February
`.replace('ron:nod+cross', 'ron:proud+cross'),
};
D2.Y03 = {
  mood: 'office', title: 'HE WAS COOL\n*UNDER PRESSURE*', end: { mode: 'hire', who: 'int', arm: ['brolly'].map(() => 'shrug') }, stk: { q: 'Give me an example.' }, music: 'quirky*.9',
  cast: { int: ['s2 h:slick/grey t:suit/char/white/red l:char g wr', .85, .1, -40, { to: 'sn', seat: .5, base: 'sit' }], sn: ['s1 h:bald t:sweater/white l:white', -.7, .25, 35, { to: 'int' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.2, { f: '#7a8aa0', w1: '#dfe8f0', skirt: '#5a6a80' }), PR.win(-1.6, 1.5, -3.4, 0, { w: 1.3, h: 1.4 }), sign('INTERVIEW ROOM 1', 1.7, .3, { bg: '#24346b', c: '#fff', font: 'InterX' }, .9, 3.45, -3.42), stkLogo(1.2, .9, 3.0, -3.42, 0, { bg: '#2f5bff' }), PR.desk(1.0, .55, { w: 1.3, c: '#6b4a34' })); const rad = G(...N(7, i => R(.14, .8, .16, c0(i), -.5 + i * .165, .15, 0, .05))); function c0() { return '#ff7a4a'; } rad.at(-1.6, 0, -3.1); s.add(rad); const th = s.prop('th', PR.digi(t => { const c = s.ctl(t); return (c.on('hot') ? Math.min(31, 22 + Math.floor(c.cue('hot') * 1.2)) : 19) + '°C'; }, .85, .36, -1.6, 2.95, -3.35, 0, {})); s.add(th); const W = '#f7fbff'; const bot = S(.52, W, 0, .42, 0, 2), mid = S(.38, W, 0, 1.08, 0, 2), hd = S(.29, W, 0, 1.62, 0, 2); const face = G(...[-1, 1].map(q => S(.035, '#1b1626', q * .1, 1.7, .26, 0)), C(0, .05, .3, '#ff8a2a', 0, 0, 0, 7).rx(PI / 2).at(0, 1.62, .26)); const jaw = G(...N(5, i => S(.02, '#1b1626', -.09 + i * .045, -.012 * (4 - (i - 2) ** 2), 0, 0))).at(0, 1.53, .27); const hat = G(C(.24, .24, .32, '#1b1626', 0, 0, 0, 14), C(.38, .38, .03, '#1b1626', 0, 0, 0, 16), C(.245, .245, .07, '#2f5bff', 0, .04, 0, 14)); const tie = G(...N(3, i => S(.03, '#1b1626', 0, 1.2 - i * .13, .36 - abs(i - 1) * .02, 0)), poly([[-.05, 0], [.05, 0], [.09, -.34], [0, -.42], [-.09, -.34]], .03, '#c8202f', 0, 1.36, .37)); const sc = T(.27, .07, '#2f5bff', 0, 1.36, 0, 18).rx(PI / 2); const arms = [-1, 1].map(q => G(rod([0, 0, 0], [q * .5, .25, .1], .025, '#6a4024'), rod([q * .38, .19, .08], [q * .45, .38, .1], .015, '#6a4024')).at(q * .33, 1.1, 0)); const sm = G(bot, mid, hd, face, jaw, hat, tie, sc, ...arms); s.add(sm); const pud = C(1, 1, .02, '#bfe0ff', 0, .005, 0, 22); s.add(pud); const dp = N(8, i => { const m = S(.03, '#bfe0ff', 0, 0, 0, 0); s.add(m); return m; }); s.prop('sno', G(B(1.2, 2.0, .05, '#ffffff@.01', -.7, 0, .25))); s.add(s.p.sno); s.cam('sn', [.15, 1.55, 3.0], [-.6, 1.35, .25], 34); s.cam('fl', [-.4, 1.6, 2.7], [-.7, .2, .25], 40); s.cams.wide = { eye: [.05, 1.85, 5.8], look: [.05, 1.45, -.4], fov: 42 };
    return (t, c) => { const m0 = c.on('hot') ? cl(c.cue('hot') / 13) : 0; const m = c.on('pud') ? 1 : m0 * .72; const P = s.P.sn; P.root.scale.setScalar(.001); const st = P.st || {}; sm.position.set(-.7, 0, .25); sm.rotation.y = .5 + (P.root.rotation.y - .6) * .3; const k = 1 - m; bot.scale.set(1 + m * .5, Math.max(.08, 1 - m * .95), 1 + m * .5); bot.position.y = .42 * Math.max(.1, k); mid.scale.setScalar(Math.max(.05, 1 - m * 1.0)); mid.position.y = 1.08 * k + .02; const hy = c.on('pud') ? .12 : 1.62 * k + .1 * m; hd.scale.setScalar(Math.max(.3, 1 - m * .55)); hd.position.y = hy; face.position.y = hy - 1.62; face.visible = !c.on('pud'); jaw.position.y = hy - .09 * (1 - m * .5); jaw.scale.y = 1 + (st.mo || 0) * 3; hat.position.set(0, c.on('pud') ? .08 : hy + .2 * (1 - m * .4), 0); hat.rotation.z = m * .35; tie.position.y = c.on('pud') ? -1.0 : -1.2 * m; tie.visible = m < .95; sc.position.y = hy - .24 * (1 - m * .4); arms.forEach((a, i) => { const off = i === 0 && c.on('arm'); const q = max0(c.cue('arm')); a.position.y = off ? Math.max(.05, 1.1 * k - q * q * 4) : Math.max(.05, 1.1 * k); a.rotation.z = off ? Math.min(1.6, q * 4) : .1 * sin(t * 3) + (c.on('pud') ? -.3 : 0); }); pud.position.set(-.7, 0, .3); pud.scale.set(.2 + m * .95, 1, .15 + m * .75); pud.visible = m > .02; dp.forEach((d, i) => { const q = (t * 1.3 + i * .37) % 1; d.visible = m > .02 && !c.on('pud'); d.position.set(-.7 + (i % 4 - 1.5) * .2, (1.3 - m * .8) * (1 - q), .55); }); rad.position.x = -1.6 + (c.on('hot') ? .01 * sin(t * 40) : 0); };
  },
  shots: `
1 wide push | int:sus+look>left | #door ; #bell:.3
.@snowman cam sn crash | - | #sting ; #squeak
2 cu int crash | int:flat+write | #tick
3 cam sn | - | #ding ; pop:COOL UNDER PRESSURE~cyan~300~120
4 wide crash | int:flat+wipe | !hot ; #steam ; #fire:.4
5 cu int | int:flat+pinch | #tick
6 cam sn crash | - | #splash:.5 ; #squeak
7 wide crash | int:shock+look>left | !arm ; #thud@arm ; #crack
8 cu int crash | int:sus+tilt | #sting
9 cam sn push | - | #steam ; #splash:.5
.@one wide | int:cringe | #slide ; #heart
10 cam fl crash | int:shock+look>down | !pud ; #splash ; #wah
.@hat cam fl | - | #squeak
11 cu int push | int:nerv+pinch | #clock ; #badum@round
12 wide | int:think+chin | #tick ; #ding@proof
.@Have cu int | int:smile+pointcam | #ding
`.replace(/ \| - \|/g, ' | - |'),
};
D2.Y04 = {
  mood: 'xmas', title: '"WHY IS THERE A GAP\n*IN YOUR CV?"*', end: { mode: 'hire', who: 'rud,san', arm: ['proud', 'thumbs'].map((x, i) => i ? x : 'salute') }, stk: { q: 'Why is there a gap in your CV?' }, music: 'xmas*.95',
  cast: { san: ['s2 h:curly/white t:santa/red l:red f:black hat:santa/red bigbeard:white g:half w:1.4'.replace(' g:half', ' g'), .8, -.75, -25, { to: 'rud', seat: .5, base: 'sit' }], rud: ['s4 h:bald t:sweater/green/white l:brown f:brown', -.75, .55, 35, { to: 'san' }], bl: ['s4 h:bald t:suit/navy/white/gold l:navy f:brown', -.45, -1.15, 5, { to: 'cam', seat: .5, base: 'sit' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#7a4a30'), PR.wall(12, 4.4, '#8a5534', 0, -3), ...N(8, i => B(12, .03, .03, '#6a3f26', 0, .3 + i * .52, -2.97)), PR.win(-1.4, 1.6, -2.95, 0, { w: 1.4, h: 1.3, night: 1 }), PR.xmas(2.4, -2.3, { h: 2.5 }), sign('NORTH POLE HR', 1.7, .4, { bg: '#c8202f', c: '#fff', font: 'Lilita' }, .6, 3.55, -2.95), stkLogo(1.2, .6, 3.0, -2.95, 0, { bg: '#2f5bff', glow: 1 }), PR.table(2.3, .8, .78, '#5a3420', { x: .2, z: -.35 }), bunting(-3, 3, 4.1, -2.7, ['#e0383e', '#ffffff', '#1f9d55']), ...N(3, i => PR.gift(-2.2 + i * .45, 0, -2.2 + (i % 2) * .3, { c: ['#2f5bff', '#e0383e', '#1f9d55'][i] }))); const sn = PR.puff(26, 5, '#ffffff', { sc: .05, up: -.8, op: .9 }); const feet = s.prop('feet', G(...[-1, 1].map(q => G(R(.13, .13, .5, '#24346b', 0, 0, 0, .04), R(.15, .2, .13, '#3a2015', 0, .0, .28, .03)).at(q * .12, .8, 0)))).at(-.62, 0, -.45); s.add(feet); const cv = s.prop('cvb', G(R(1.35, 1.0, .04, '#fffdf4', 0, -.5, 0, .02), texq(1.22, .88, (g, w, h) => { const c = s.ctl(s.now || 0); block(g, 'RUDOLPH', w * .04, h * .03, w * .92, h * .16, { font: 'InterX', c: '#1b1626' }); g.fillStyle = c.on('fill') ? '#d8f5e2' : '#ffe0e0'; g.fillRect(w * .04, h * .24, w * .92, h * .4); block(g, c.on('fill') ? '40 nights flying in fog' : 'THE GAP', w * .08, h * .3, w * .84, h * .28, { font: 'InterX', c: c.on('fill') ? '#1f9d55' : '#e0383e' }); g.fillStyle = '#e9edff'; g.fillRect(w * .04, h * .7, w * .92, h * .22); block(g, 'Last Christmas: 1 night', w * .08, h * .72, w * .84, h * .18, { font: 'InterB', c: '#24346b' }); }, 0, 0, .025, 0, { dyn: 1 }))).at(0, 2.25, .5); s.add(cv); const nose = S(.4, '#ff3a3a@.25', 0, 0, 0, 2); s.add(nose); s.add(S(1.2, '#f4f0d8!', 21.6, 4.6, -7, 2), Q(16, 9, '#1a2450!', 20, 3, -8), ...N(20, i => S(.03, '#fff!', 15 + (i * 1.7 % 10), 1 + (i * .93 % 6), -7.8, 0))); const fog = PR.puff(30, 4, '#c8d4e8', { sc: .55, up: .15, op: .5 }).at(20, .3, .2); s.add(fog); const beam = S(.9, '#ff5a5a@.2', 20.15, 1.9, .9, 2); s.add(beam); const hs = [headOn(s, 'rud', critter('deer', '#a8743f', { nose: '#ff2a2a!', li: '#d9b088' })), headOn(s, 'bl', critter('deer', '#7a5230', { li: '#b08860' }))]; s.mark('sky', 20, .3, 35); s.cam('sky', [20, 1.9, 6.0], [20, 1.9, 0], 42); s.cams.wide = { eye: [0, 1.95, 6.2], look: [0, 1.55, -.6], fov: 42 };
    return (t, c) => { s.now = t; hs.forEach(f => f()); fog.run(t); feet.visible = vis(c, 'ft', 'noft'); cv.visible = vis(c, 'cv', 'nocv'); const n = wpos(s.P.rud.neck); nose.position.set(n.x, n.y + .25, n.z + .1); nose.scale.setScalar(.75 + .15 * sin(t * 5)); nose.visible = c.on('gl'); if (c.on('fly') && !c.on('nofly')) s.P.rud.root.position.y = .7 + .12 * sin(t * 3); };
  },
  shots: `
1 cu san push | san:sus+write | !ft ; #bell:.4 ; #tick
.@There's ins cvb d1.05 crash | san:sus+read | !cv ; #sting
2 cu rud crash | rud:pray | !nocv ; #heart
3 cu bl crash | bl:pointR | !ft ; #squeak ; #badum
4 wide crash | bl:laugh+pointcam, rud:droop, san:flat | !ft ; #laugh:.5
.@Blitzen's ins feet d1.8 crash | - | #thud ; #squeak
5 cu san | san:sus+pinch | #clock
6 cu rud crash | rud:rest | #heart
.@waiting wide crash | bl:rub, san:flat+look>rud, rud:rest | #clock ; #sting:.5
7 cu rud push | rud:talk | !gl ; #ding
.@On#1 cam sky crash | rud:at>sky+bothup+hop | !fly ; #wind ; #gull ; pop:40 NIGHTS~yellow~200~170@Forty
8 wide crash | rud:at>-.75/.55/35+stand+hips, bl:shock+rest | !nofly ; !noft ; #squeak ; #thud
9 cu san crash | san:wow+look>left | #wind
10 cu rud crash | rud:cross | #ding
11 ins cvb d1.05 crash | rud:proud | !cv ; !fill ; #ding ; #scrib
.@Say wide push | rud:salute, san:happy+clap, bl:clap | !nocv ; #bell ; #cheer:.4
`.replace('bl:pointR', 'bl:point').replace('#gull ; ', ''),
};
export default D2;
