import { K, U, PR, randSpec } from '../core/player.mjs';
import { wear, band, panel, bobble, cap, PAL, fband, fbobble, fcap, fpanel } from '../core/merch.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const { STK, card, txt } = U;
const brick = (w, h, c, x, y, z, ry = 0) => { const L = []; const r = rng(w * 7 + h); for (let j = 0; j < h / .22; j++) for (let i = 0; i < w / .5; i++) if (r() < .5) L.push([.46, .19, .02, shade(c, .85 + r() * .3), -w / 2 + .25 + i * .5 + (j % 2) * .22, j * .22 + .015, .07]); const g = G(B(w, h, .12, c, 0, 0, 0, { cast: false }), bake(L, { cast: false })).at(x, y, z).ry(ry); g.isWall = true; return g; };
D2.G01 = {
  mood: 'neon', title: 'OPTIVER CAP AT\n*MINISTRY OF SOUND*', end: { mode: 'market', who: 'adam,b', arm: ['cheer', 'cross'] }, stk: { q: 'People inside tonight', b: '1,190', k: '1,210' }, music: 'house', look: { key: [.95, .8, 1.0], sky: [.32, .32, .55] },
  cast: { adam: ['s2 h:crop/brown t:puffer/orange l:navy hat:cap/orange/OPTIVER f:brown', -.55, .7, 150, { to: 'b' }], b: ['s7 h:bald t:suit/black/black l:black w:1.35 b:1.12 beard:black headset', .55, -.45, -20, { to: 'adam', arm: 'cross' }], girl: ['s5 h:long/black t:dress/purple/pink lash ear:gold lips:red', -1.6, 1.0, 110, { to: 'b', arm: 'phone' }] },
  set(s) {
    s.add(PR.floor(20, 14, '#2b2a3f'), brick(14, 7, '#5a3a4a', 0, 0, -2.2), G(B(1.9, 2.9, .2, '#17131f'), Q(1.6, 2.6, '#ff4fa0!', 0, 1.35, .11)).at(1.7, 0, -2.1), sign('MINISTRY OF SOUND', 3.6, .55, { bg: '#17131f', c: '#ffffff', font: 'InterX', glow: 1 }, .3, 3.9, -2.0), T(.42, .05, '#ffffff!', -2.3, 3.9, -2.0, 24), PR.rope([[-.2, .1], [.95, .3], [2.3, .3]]), PR.post(-3.2, -1.2, { h: 3.4 }), ...N(3, i => PR.spot(1.7, 3.2, -1.6, 1.0 + i * .7, 1.2, ['#ff4fa0', '#4fc8ff', '#ffd23f'][i], { op: .09 }))); const qs = ['s1 h:quiff/blond t:sweater/mint l:navy', 's6 h:afro/black t:sweater/yellow l:char', 's3 h:bob/dark t:sweater/red l:navy', 's8 h:spiky/black t:sweater/royal l:char'].map((p, i) => s.extra(p, -2.4 - (i % 2) * .5, .9 - i * .75, 80, { act: 'dance' })); s.mark('in', 1.7, -1.7, 180); s.mark('front', -.45, .65, 150); const bus = s.prop('bus', PR.bus(0, 0, { num: '188', dest: 'ELEPHANT' })); bus.at(-14, 0, -1.0).ry(PI / 2); const chips = s.prop('chips', G(C(.12, .07, .2, '#f4f1ec', 0, 0, 0, 8), ...N(12, i => B(.025, .18, .025, '#ffd23f', cos(i) * .06, .14, sin(i) * .06).rz(cos(i) * .3))), [0, -.05, .08, 0, 0, 0, 1]); chips.at(0, -6, 0); const shoes = s.prop('shoes', G(B(.8, .3, .02, '#ffffff@.01', -.5, 0, .75))); const nan = s.extra('s2 h:curly/white t:sweater/lilac l:slate g', 1.4, 1.7, -60, {}); const tags = [['11', '14'], ['22', '26'], ['81', '84']]; const tg = tags.map(([a, d]) => sign(`${a}  /  ${d}`, .8, .24, { bg: '#ffd23f', font: 'InterX' })); s.add(tg); s.cams.wide = { eye: [-.2, 1.9, 7.0], look: [-.2, 1.5, -.3], fov: 42 };
    return (t, c) => { qs.forEach(b => b.visible = !c.on('train') || c.on('back')); s.P.girl.root.visible = !c.on('gone'); const q = c.cue('train'); bus.position.x = q >= 0 && !c.on('back') ? lerp(-9, 0.6, eo(q / .7)) : -30; nan.visible = c.on('train') && !c.on('back'); tg[0].visible = q > .3 && !c.on('chips'); tg[0].position.set(.6, 2.7, 2.6); tg[1].visible = c.on('chips') && !c.on('nan'); tg[1].position.set(-.2, 2.3, 1.2); tg[2].visible = c.on('nan') && !c.on('back'); tg[2].position.set(1.4, 2.25, 1.8); };
  },
  shots: `
1 wide push | adam:proud+hips, b:sus+cross, girl:bored+phone | #thud:.6 ; crowd:dance
.@Ministry cu adam | adam:smug+pocket | #thud:.6
.@bouncer cu b crash | b:sus+cross | #thud
2 cu b push | b:flat+cross | pop:OPTIVER?~orange~380~150 ; #thud
3 xcu adam | adam:proud+nod | #tick
4 low b push | b:evil+pointcam | pop:MAKE ME A MARKET~yellow~380~110 ; #boom
.@How cu b | b:sus+pinch | #clock
5 cu adam crash | adam:sweat+shrug | pop:"loads"~white~380~170 ; #squeak
6 mcu b | b:flat+stop | stamp:NOT TONIGHT ; #wrong
7 mcu girl push | girl:bored+phone, adam:sad+droop | #tick
8 cu girl | girl:bored+phone | pop:1,200 / 1,300~green~380~150 ; #ding
9 cu b | b:happy+present | #lift
.@go wide | girl:walk>in~1.0+grin+wave, adam:shock+look>girl | #whoosh
10 mcu adam | adam:at>-.4/1.4/60+focus+pinch, b:at>9/9, girl:at>9/9 | !gone ; !train ; box:6 weeks~white~330 ; #level
.@bus two adam,bus | adam:grin+pointL>bus | #horn ; #tick
.@chips cu adam | adam:happy+hold=chips | !chips ; #tick
.@nan ms adam | adam:laugh+present | !nan ; #tick
11 cu adam F crash | adam:at>front+smug+pinch+drop+look>cam, b:at>.55/-.45/-20+sus+cross | !back ; pop:1,190 / 1,210~green~380~160 ; #ding
12 cu b push | b:smile+thumbs | #right
.@Not cu b | b:flat+look>shoes+pointcam | #scratch
.@shoes ins shoes p20 d.52 crash | adam:shock | arrow:shoes~red ; #badum
13 two adam,b | adam:cry+facepalm, b:laugh+cross | #laugh
`,
};
D2.G02 = {
  mood: 'club', title: '"SORRY,\n*JANE STREET ONLY*"', end: { mode: 'prob', who: 'ollie,girl', arm: ['facepalm', 'cross'] }, stk: { qs: [['Three coins. Exactly two heads?', ['3/8', '1/2', '1/4', '2/3'], 0]] }, music: 'club*.95', look: { key: [1.1, .72, 1.0], sky: [.38, .28, .58] },
  cast: { ollie: ['s2 h:quiff/sand t:shirt/white l:shorts/navy f:brown', -.6, .8, 140, { to: 'b' }], b: ['s1 h:buzz/ginger t:tux/wine/white bow l:black w:1.2 b:1.08 beard:ginger', .55, -.4, -25, { to: 'ollie' }], tout: ['s8 h:slick/black t:suit/brown/tan/orange l:brown hat:flat/brown mo:black', -7, .4, 30, { to: 'cam' }], girl: ['s6 h:braids/black t:turtle/forest l:black lash ear:gold', 7.6, .1, -30, { to: 'ollie' }] },
  set(s) {
    s.add(PR.floor(30, 14, '#3a2550'), brick(10, 7, '#6a3a6a', 0, 0, -2.2), sign('HEAVEN', 2.6, .9, { bg: '#1b1030', c: '#8fe8ff', font: 'Neon', glow: 1, d: 0 }, .6, 3.7, -2.05), ...[-1, 1].map(q => poly([[0, 0], [q * 1.3, .6], [q * 1.6, .1], [q * 1.1, -.1], [q * 1.2, -.4], [q * .6, -.3]], .05, '#ff9ae0!', .6 + q * 1.3, 3.8, -2.0)), G(B(1.6, 2.7, .2, '#120a20'), Q(1.35, 2.4, '#7fb8ff!', 0, 1.25, .11)).at(1.75, 0, -2.1), PR.rope([[-1.6, -.2], [-.3, -.1], [1.0, .1]], '#ff5ab0')); const L = [-1.6, -2.2, -2.8].map((x, i) => s.extra(['s7 h:locs/black t:sweater/teal l:char', 's1 h:pony/blond t:sweater/red l:navy', 's4 h:mop/dark t:sweater/lime l:navy'][i], x, .9 - i * .3, 90, { act: 'dance' })); const sk = (c, tx) => G(R(.17, .36, .17, c, 0, 0, 0, .04), R(.18, .08, .18, shade(c, 1.3), 0, .3, 0, .03), sign(tx, .16, .09, { d: 0, bg: c, c: '#fff', font: 'InterX' }, 0, .2, .088)); const gs = [-.1, .1].map(x => { const m = sk('#24346b', 'GS'); s.P.ollie.root.add(m); m.at(x * 1.1, .06, .01); return m; }), js = [-.1, .1].map(x => { const m = sk('#1f6b3c', 'JS'); s.P.ollie.root.add(m); m.at(x * 1.1, .06, .01); return m; }); s.prop('feet', G(B(.7, .5, .02, '#ffffff@.01', -.6, 0, .85)));
    s.add(PR.floor(6, 8, '#2a2740').at(-7, .004, 0), brick(6, 6, '#4a4a66', -7, 0, -1.8), PR.post(-8.3, -.7, { h: 3.2 }), G(R(1.2, .1, .5, '#8a5a34', 0, .8, 0, .02), R(1.2, .5, .06, '#a9713a', 0, .88, -.24, .02), ...N(6, i => sk('#1f6b3c', 'JS').at(-.5 + i * .2, .9, .05).sc(.8)), sign('SOCKS £40', 1.0, .24, { d: .02, bg: '#ffd23f' }, 0, 1.55, -.2)).at(-6.3, 0, .75)); s.prop('stall', G(B(1.3, 1.4, .02, '#ffffff@.01', -6.3, .4, .75))); s.add(PR.floor(7, 8, '#1d1030').at(7.4, .004, 0), B(3.2, 1.1, .6, '#5a2a7a', 7.6, 0, .75), B(3.3, .06, .75, '#ff7ad0!', 7.6, 1.1, .75), ...N(12, i => PR.bottle(6.3 + i * .24, 1.9 + (i % 2) * .5, -1.6, ['#4be08a', '#ff8fc0', '#6fe3ff', '#ffd23f'][i % 4])), B(3.2, .05, .3, '#8a5ab0', 7.6, 1.87, -1.6), B(3.2, .05, .3, '#8a5ab0', 7.6, 2.37, -1.6), PR.wall(7, 6, '#3a1a5a', 7.4, -1.9), S(.32, '#e8f0ff', 7.6, 4.0, -.4, 1)); const cs = N(3, i => { const m = PR.coin(.16, i < 2 ? 'H' : 'T', i < 2 ? 'H' : 'T').at(7.0 + i * .45, 1.75, .9); s.add(m); return m; }); s.prop('coins', G(B(1.2, .4, .02, '#ffffff@.01', 7.45, 1.55, .9))); PR.crowd(s, 1, { x0: 5.6, x1: 9.4, z0: -.9, n: 5, seed: 41, act: 'dance' }, randSpec); s.mark('stallm', -5.7, 1.35, 200); s.mark('bar', 6.85, .1, 30); s.mark('exit', 9.8, .6, 90); s.cams.wide = { eye: [-.1, 1.8, 6.8], look: [-.1, 1.45, -.3], fov: 42 }; s.cam('bar', [7.4, 1.8, 6.0], [7.4, 1.5, .2], 40);
    return (t, c) => { gs.forEach(m => m.visible = !c.on('js')); js.forEach(m => m.visible = c.on('js')); cs.forEach((m, i) => { m.visible = c.on('co'); m.rotation.y = c.cue('co') < .9 + i * .2 ? t * 14 : 0; m.position.y = 1.75 + .05 * sin(t * 3 + i); }); };
  },
  shots: `
1 wide push | ollie:proud+hips, b:sus+cross | #thud:.6 ; crowd:dance
.@New cu ollie | ollie:smug+tie | #spark
.@Goldman ins feet p14 d1.5 crash | - | #ding ; arrow:feet~yellow
.@bouncer cu b crash | b:sus+down | #thud
2 cu b push | b:flat+stop | stamp:JANE STREET ONLY ; #wrong
3 mcu tout push | ollie:at>stallm+sad, tout:evil+rub | #zap
.@Forty ins stall p14 d1.1 | - | pop:£40~yellow~380~200 ; #cash
4 cu tout crash | tout:laugh+cheer | bub:tout~GET YOUR SOCKS! ; #squeak
5 wide crash | ollie:at>-.6/.8/140+walk>1.7/-1.4+star+cheer, b:happy+present | !js ; #fanfare
.@four cam bar | ollie:at>bar+dance+grin, girl:smile | cnt:0~4~minutes~.6 ; #count
.@works cu girl push | girl:evil+cross | tag:girl~JANE STREET~actually ; #boom
6 mcu girl | girl:smug+pointup | !co ; #coin ; #coin@+.25
.@What's ins coins p4 d1.4 | - | q:Exactly *two* heads?~200 ; #clock
7 cu ollie push | ollie:sweat+drinkface | #squeak
8 cu girl | girl:sus+shrug | pop:3/8~yellow~380~240 ; #badum
9 cam bar | ollie:run>exit~.9+scared, girl:laugh+waveL | #whoosh ; #door
.@socks ins feet p14 d1.6 | ollie:at>-.6/.8/60 | box:Socks: 4 minutes~white~330 ; #tick
.@keeps cu girl push | girl:grin+pinch+look>cam | box:Maths: all night~yellow~330 ; #ding
`.replace('ollie:sweat+drinkface', 'ollie:sweat+back>6.3/.6+shrug'),
};
D2.G03 = {
  site: { who: 'zac', scr: 'board, unis@uni, league@league', x: 'grin+present' }, mood: 'night', title: 'THE GUEST LIST IS\n*A LEADERBOARD*', end: { mode: 'streak', who: 'zac,door', arm: ['proud', 'thumbs'].map((x, i) => i ? 'thumbs' : 'hips') }, stk: { streak: { to: 30 }, board: { me: 'zac' }, league: { me: 'zac' } }, music: 'techno', look: { key: [1.0, .8, .72], sky: [.34, .34, .52], backc: [1, .3, .3] },
  cast: { zac: ['s1 h:side/blond t:puffer/navy l:tan f:brown txt:CITADEL', -.55, .75, 145, { to: 'door' }], door: ['s7 h:mohawk/pink t:tee/black l:black lash g:shades ear:gold', .6, -.3, -20, { to: 'zac', arm: 'hold' }], crocs: ['s4 h:mop/black t:hoodie/lime l:shorts/char f:lime lash', -2.6, 1.6, 90, { to: 'none', x: 'bored' }] },
  set(s) {
    s.add(PR.floor(20, 14, '#33313b'), brick(14, 7, '#7a4038', 0, 0, -2.2), G(B(2.2, 3.0, .24, '#1a1a20'), ...N(7, i => B(2.0, .34, .05, i % 2 ? '#2f2f38' : '#3a3a45', 0, .1 + i * .4, .12)), Q(.8, 2.3, '#ff3a3a!', .45, 1.2, .16)).at(1.6, 0, -2.1), sign('fabric', 1.9, .7, { bg: '#1a1a20', c: '#ffffff', font: 'InterX', glow: 1 }, -.6, 3.6, -2.05), ...N(5, i => C(.05, .05, 6, '#5a5a66', -4 + i * .18, 0, -2, 6)), PR.bin(-2.9, -1.2, { h: 1.0, r: .35, c: '#2f4a3a' }), PR.rope([[-1.4, 0], [-.1, .1], [1.0, .3]], '#c8202f', '#8a8d96')); const lb = s.prop('lb', G(R(.72, 1.0, .05, '#1b1e28', 0, 0, 0, .03), texq(.66, .92, (g, w, h, t) => { const c = s.ctl(t); g.fillStyle = STK.bg; g.fillRect(0, 0, w, h); g.fillStyle = STK.blue; g.fillRect(0, 0, w, h * .15); block(g, 'LEADERBOARD', w * .05, h * .025, w * .9, h * .1, { font: 'Bricolage', c: '#fff' }); const R_ = c.on('up') ? [[87, 'maya_k'], [88, 'tomm0'], [89, 'zac'], [90, 'ella99'], [91, 'raj.p']] : c.on('third') ? [[1, 'jewel7'], [2, 'oat_flat'], [3, 'crocs_girl'], [4, 'kofi_a'], [5, 'sam.r']] : [[4209, 'dave_b'], [4210, 'a cat'], [4211, 'zac'], [4212, 'bot_7'], [4213, 'zac_alt']]; R_.forEach(([n, a], i) => { const y = h * (.19 + i * .155); rr(g, w * .04, y, w * .92, h * .135, 14); g.fillStyle = i === 2 ? '#ffd23f' : '#fff'; g.fill(); block(g, '#' + n, w * .06, y, w * .32, h * .13, { font: 'Mono', al: 'left' }); block(g, a, w * .42, y, w * .5, h * .13, { font: 'InterB', al: 'left' }); }); }, 0, .5, .03, 0, { glow: 1, key: t => `${s.cue('up', t) >= 0}${s.cue('third', t) >= 0 && s.cue('nothird', t) < 0}`, res: 900 }))).at(-.15, 1.55, .45).ry(-.1); const cr = [-.11, .11].map(x => { const m = G(R(.18, .11, .3, '#9cff4a', 0, 0, .05, .04), ...N(5, i => S(.012, '#4a9a1a', -.05 + i * .025, .1, .12, 0))); s.P.zac.root.add(m); return m.at(x, .0, .02); }); s.prop('feet', G(B(.8, .5, .02, '#ffffff@.01', -.55, 0, .85))); s.mark('home', -5.5, 1.2, -90); s.mark('inn', 1.9, -1.8, 180); s.cams.wide = { eye: [-.1, 1.8, 6.8], look: [-.1, 1.45, -.3], fov: 42 }; s.extra('s2 h:bun/brown t:sweater/purple l:char', -2.2, .6, 90, { act: 'dance' }); s.extra('s5 h:buzz/black t:sweater/yellow l:navy', -2.8, .3, 90, { act: 'dance' });
    return (t, c) => { cr.forEach(m => m.visible = c.on('up')); };
  },
  shots: `
1 wide push | zac:proud+hips, door:bored | #thud:.6 ; crowd:dance
.@It's ins lb p2 d1.15 crash | - | #boom ; pop:The OA leaderboard~yellow~1010~90
2 cu door push | door:flat+hold | #tick
3 cu zac crash | zac:smug+present | #spark
4 mcu door | door:sus+tilt | #scratch
5 xcu zac | zac:nerv+rest | #squeak
6 cu door | door:bored+pointL>lb | #type
.@Four ins lb p2 d1.0 crash | - | pop:#4,211~red~1010~200 ; #wrong
7 wide | crocs:walk>.6/.6/90~1.1+bored+phone, zac:shock+look>crocs | #squeak ; #squeak@+.3 ; #squeak@+.6
8 cu door | door:happy+wave, crocs:walk>inn~1.0 | pop:#3~green~380~260 ; !third ; #right
9 mcu zac | zac:sad+droop+walk>home~1.4 | !nothird ; #wah
.@Every say zac F | zac:at>-.9/1.4/20+focus+typefast | stk:board~780 ; #level
.@One#1 cu zac | zac:grin+typefast | stk:streak~760 ; #type
10 ins lb p2 d1.05 crash | zac:at>-.55/.75/145+smug+cross | !up ; pop:#89~green~1010~230 ; #level
.@He's#3 ins feet p16 d1.4 crash | - | #quack ; arrow:feet~green
11 cu door crash | door:star+clap | #cheer
12 two zac,door | zac:proud+hips, door:smile+giveL | pop:Gilet: 0 points~red~420~110 ; #tick
.@They ins lb p2 d1.1 | - | pop:Score: in~green~1010~140 ; #ding
`,
};
D2.G04 = {
  mood: 'dusk', title: 'THE CAB DRIVER WAS\n*A TRADER*', end: { mode: 'oa', who: 'zain,d', arm: ['headhold', 'thumbs2'] }, music: 'heist*.9', side: 0, look: { key: [1.3, .95, .8] },
  cast: { zain: ['s4 h:quiff/black t:hoodie/forest l:char txt:JANE_STREET', .32, -.55, 0, { base: 'sit', seat: .5, y: .3, to: 'cam' }], d: ['s1 h:flat/grey t:shirt/sky l:navy hat:flat/char mo:grey wr w:1.1', -.34, .55, 0, { base: 'sit', seat: .5, y: .3, arm: 'steer', to: 'cam' }] },
  set(s) {
    s.floorY = 0; const road = G(...N(16, i => B(.14, .02, 1.6, '#ffffff', 2.1, 0, -20 + i * 3), ), ...N(16, i => B(.14, .02, 1.6, '#ffffff', -2.1, 0, -20 + i * 3))); s.add(PR.floor(60, 70, '#6d7a5a').at(0, -.04, -6), B(9, .02, 70, '#4a4d5a', 0, -.02, -6), road); const tr = N(16, i => { const t = PR.tree((i % 2 ? 1 : -1) * (6 + (i % 3)), 0, { h: 3 + (i % 4) * .5, c: '#5a7a4a' }); s.add(t); t.z0 = -26 + i * 2.6; return t; }); const sg = s.prop('sg', G(B(5, 2, .1, '#1f5fb0'), sign('M25', 1.6, .7, { d: 0, bg: '#1f5fb0', c: '#fff', font: 'InterX' }, 0, 1.4, .06), sign('NEXT EXIT 11 MILES', 4.4, .6, { d: 0, bg: '#1f5fb0', c: '#fff', font: 'InterX' }, 0, .6, .06), B(.14, 4, .14, '#8a8d96', -2, -4, 0), B(.14, 4, .14, '#8a8d96', 2, -4, 0))); const cab = s.prop('cab', G(R(1.7, .5, 3.6, '#1a1b22', 0, .22, -.1, .1), B(.07, 1.32, .08, '#1a1b22', -.8, .7, 1.05).rx(-.2), B(.07, 1.32, .08, '#1a1b22', .8, .7, 1.05).rx(-.2), R(1.7, .12, 1.9, '#1a1b22', 0, 2.08, -.4, .05), B(.07, 1.4, .1, '#1a1b22', -.82, .7, -1.3), B(.07, 1.4, .1, '#1a1b22', .82, .7, -1.3), R(1.55, .5, .14, '#3a3d48', 0, .55, -1.0, .05), R(1.5, .8, .1, '#4a4d5a', 0, .6, -.95, .05), T(.2, .022, '#2a2b33', -.34, 1.02, 1.0, 14).rx(-.9), R(1.6, .2, .3, '#2a2b33', 0, .78, 1.25, .05), R(.26, .08, .04, '#1a1b22', .02, 1.95, .55, .02), Q(.23, .06, '#9fc8e0', .02, 1.99, .572))); s.add(cab, sg); const fr = sign('£19.40', .3, .13, { bg: '#111', c: '#ff5a3a', font: 'Mono', glow: 1 }, .32, .98, 1.42); s.add(fr); s.cams.wide = { eye: [.55, 1.75, 5.3], look: [0, 1.35, 0], fov: 38 }; s.cam('zain', [.95, 1.55, 2.6], [.32, 1.42, -.6], 34); s.cam('drv', [-1.0, 1.5, 3.1], [-.34, 1.4, .5], 34); s.cam('side', [5.6, 1.9, 1.6], [0, 1.1, -.1], 38);
    return (t, c) => { const st = c.on('stop'); const v = 9; road.position.z = st ? 0 : (t * v) % 3; tr.forEach(x => { x.position.z = -26 + ((x.z0 + 26 + (st ? 0 : t * v)) % 42); }); const q = c.cue('mway'); sg.visible = q >= 0 && q < 2; sg.position.set(0, 4.2, lerp(-26, 3, cl(q / 1.9))); cab.position.y = .012 * sin(t * 22); };
  },
  shots: `
1 wide push | zain:smug+cross, d:neutral+steer | #engine:.5
.@Jane cam zain crash | zain:proud+hips | #spark
.@driver cam drv | d:sus+steer+up | #sting
2 cam drv push | d:smile+steer | #tick
.@eleven cu d | d:grin+pointup | cnt:0~11~years on a desk~.6 ; #count
.@Fifteen cu d y-20 crash | d:evil+steer | q:15% of 240?~200 ; #boom
3 cam zain | zain:nerv+shrug | #squeak
4 cu d crash | d:grin+steer | pop:36~yellow~380~260 ; #ding
.@Seven cu d y25 | d:evil+steer | q:⅞ as a decimal?~200 ; #boom
5 cam zain push | zain:scared+point | #heart
6 wide | d:flat+steer | !mway ; #horn
.@motorway cu d | d:smug+look>cam | #badum
7 cam side push | zain:sad+headhold, d:laugh+talk1 | cnt:0~19~questions~.8 ; #count
.@He#1 cam zain crash | zain:cry+facepalm | pop:2 / 19~red~380~200 ; #wrong
8 cu zain | zain:tired+phone | pop:★★★★★~yellow~380~130 ; #slot
.@The cu d crash | d:evil+pinch | pop:★★☆☆☆~red~380~130 ; #thud
9 cam drv | d:neutral+write | box:"Polite. Can't do fractions."~white~190 ; #scrib
10 cam zain | zain:focus+typefast | pop:0.875~green~380~170 ; #ding
`,
};
D2.G05 = {
  mood: 'day', title: 'THE WHOLE STAND\n*FOUND OUT*', end: { mode: 'oa', who: 'cal,fan', arm: ['cheer', 'clap'] }, music: 'stadium', look: { exp: 1.02 },
  cast: { cal: ['s2 h:curly/ginger t:puffer/slate l:navy scarf:teal/white txt:IMC', -.35, .5, 10, { to: 'fan', arm: 'pocket' }], fan: ['s1 h:bald t:kit/red/white/7 l:navy w:1.25 beard:ginger', .55, .45, -30, { to: 'cal' }] },
  set(s) {
    const r = rng(77); for (let j = 0; j < 7; j++) s.add(B(16, .36 * (j + 1), .85, j % 2 ? '#9aa3b2' : '#8a93a2', 0, 0, -.35 - j * .85)); PR.crowd(s, 6, { x0: -3.6, x1: 3.6, z0: -.45, dz: -.85, y0: .36, dy: .36, n: 9, seed: 303, pal: ['red', 'white', 'red', 'wine', 'cream'], skip: (x, z, i, j) => false }, randSpec); s.add(PR.floor(20, 6, '#b8bfca').at(0, 0, 2), PR.floor(44, 16, '#5fae4e').at(0, .006, 9.62), ...N(5, i => B(44, .012, 1.5, '#69b957', 0, .006, 4.2 + i * 3)), B(44, .02, .12, '#ffffff', 0, .008, 2.4), B(16, .9, .1, '#c8202f', 0, 0, 1.35), sign('SIMPLYTK · 1V1 · OA PREP', 6, .5, { d: 0, bg: '#2f5bff', c: '#fff', font: 'Bricolage' }, 0, .5, 1.42)); const scr = s.prop('scr', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = c.on('did') ? '#1f9d55' : '#1b2a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a8d96'; rr(g, w * .06, h * .5, w * .34, h * .6, 30); g.fill(); g.fillStyle = '#e9b896'; rr(g, w * .11, h * .14, w * .24, h * .42, 26); g.fill(); g.fillStyle = '#c4602c'; rr(g, w * .09, h * .07, w * .28, h * .16, 30); g.fill(); g.fillStyle = '#1b1626'; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(w * (.23 + q * .055), h * .34, w * .016, h * .04, 0, 0, TAU); g.fill(); } g.fillStyle = '#2f7f86'; g.fillRect(w * .08, h * .56, w * .3, h * .1); block(g, c.on('did') ? "HE'S DONE\nTHE OA" : "HE'S NEVER\nAPPLIED", w * .43, h * .1, w * .54, h * .8, { font: 'Anton', c: '#fff' }); }, 0, 4.7, -7.2, 0, { w: 4.6, h: 2.3, stand: 0, res: 240 })); s.add(scr, B(16, 5, .2, '#6fa0c8', 0, 3, -7.6)); const ref = s.extra('s7 h:buzz/black t:sweater/black l:char', 2.4, 2.6, 200, {}); s.prop('stand', G(B(5, 2.5, .02, '#ffffff@.01', 0, .8, -1.5))); s.cams.wide = { eye: [0, 2.0, 7.0], look: [0, 1.8, -1], fov: 44 };
    return (t, c) => { s.now = t; scr.visible = c.on('scr'); ref.visible = c.on('ref') && !c.on('later'); s.extras.forEach((b, i) => { if (b === ref) return; const k = c.on('did') || c.on('chant'); const on = k || c.on('all') || (c.on('row') && b.position.z > -.8) || (c.on('one') && i === 4); b.b.position.y += on ? .13 * abs(sin(t * 7.2 + (k ? 0 : i))) : 0; }); };
  },
  shots: `
1 wide push | cal:proud+pocket, fan:neutral+clap | #cheer:.5
.@Nineteen ins stand p10 d1.2 | - | cnt:0~19000~people~.7 ; #count
.@one cu fan crash | fan:sus+look>cal | tag:fan~IMC~actually works there ; #boom
2 mcu fan push | fan:evil+jab | #punch
3 cu cal crash | cal:sweat+shrug | pop:the brown one?~white~380~120 ; #squeak
4 cu fan | fan:laugh+pointcam | !one ; #laugh
.@Then ins stand p8 d1.0 | - | !row ; #clap:.1 ; crowd:cam
.@whole wide crash | cal:shock+rest | !all ; #cheer
5 wide push | cal:scared+ears, fan:laugh+cheer | !chant ; pop:HE'S NEVER APPLIED~red~420~120 ; #boo
.@He's#2 cu cal shake | cal:cry+headhold | pop:HE'S NEVER APPLIED~red~380~110 ; #thud ; #thud@applied#2
6 wide y20 | - | #boo
.@referee two cal,fan | cal:cringe+facepalm, fan:laugh+dance | !ref ; #whistle
7 ins scr p-6 d.95 crash | - | !scr ; #sting
8 cu cal | cal:focus+typefast | !later ; stk:oa~760 ; #type
.@Same wide | cal:smug+pocket, fan:sus+cross | #tick
9 wide crash | cal:star+cheer, fan:star+cheer | !did ; pop:HE'S DONE THE OA~green~420~130 ; #cheer
.@He's#2 ins scr p-6 d.95 | - | conf ; #cheer
10 cu cal push | cal:proud+heart | pop:EARN IT~yellow~380~190 ; #whistle
`.replace('#clap:.1 ; ', ''),
};
D2.G20 = {
  mood: 'day', title: 'THE WHOLE STAND\n*FOUND OUT*', end: { mode: 'oa', who: 'cal,fan', arm: ['cheer', 'clap'] }, music: 'stadium', look: { exp: 1.02 },
  cast: { cal: ['s2 h:curly/ginger t:puffer/white l:char f:white', -.35, .5, 10, { to: 'fan', arm: 'pocket' }], fan: ['s1 h:bald t:kit/red/white/7 l:navy w:1.25 beard:ginger', .62, .4, -30, { to: 'cal' }] },
  set(s) {
    const wq = o => { o.updateWorldMatrix(true, false); return o.getWorldPosition(s.scr0 = s.scr0 || ref.position.clone()).clone(); }; const vis = (c, a, z) => c.on(a) && (!c.on(z) || c.cue(a) <= c.cue(z)); const GR = '#161616', TR = '#9a9da3', W_ = '#ffffff';
    const r = rng(77); for (let j = 0; j < 7; j++) s.add(B(16, .36 * (j + 1), .85, j % 2 ? '#9aa3b2' : '#8a93a2', 0, 0, -.35 - j * .85)); PR.crowd(s, 6, { x0: -3.6, x1: 3.6, z0: -.45, dz: -.85, y0: .36, dy: .36, n: 9, seed: 303, pal: ['red', 'white', 'red', 'wine', 'cream'], skip: (x, z, i, j) => false }, randSpec); s.add(PR.floor(20, 6, '#b8bfca').at(0, 0, 2), PR.floor(44, 16, '#5fae4e').at(0, .006, 9.62), ...N(5, i => B(44, .012, 1.5, '#69b957', 0, .006, 4.2 + i * 3)), B(44, .02, .12, '#ffffff', 0, .008, 2.4), B(16, .9, .1, '#c8202f', 0, 0, 1.35), sign('SIMPLYTK · 1V1 · OA PREP', 6, .5, { d: 0, bg: '#2f5bff', c: '#fff', font: 'Bricolage' }, 0, .5, 1.42));
    const scr = s.prop('scr', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = c.on('did') ? '#1f9d55' : '#1b2a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f6fa'; rr(g, w * .06, h * .6, w * .34, h * .6, 30); g.fill(); g.fillStyle = '#e9b896'; rr(g, w * .11, h * .16, w * .24, h * .42, 26); g.fill(); g.fillStyle = GR; rr(g, w * .09, h * .04, w * .28, h * .2, 30); g.fill(); block(g, 'JANE STREET', w * .1, h * .09, w * .26, h * .1, { font: 'InterX', c: '#fff' }); g.fillStyle = '#1b1626'; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(w * (.23 + q * .055), h * .38, w * .016, h * .04, 0, 0, TAU); g.fill(); } g.fillStyle = GR; g.fillRect(w * .05, h * .6, w * .36, h * .2); block(g, 'JANE STREET', w * .06, h * .62, w * .34, h * .16, { font: 'InterX', c: '#fff' }); block(g, c.on('did') ? "HE'S DONE\nTHE OA" : "HE'S NEVER\nAPPLIED", w * .45, h * .1, w * .52, h * .8, { font: 'Anton', c: '#fff' }); }, 0, 4.7, -7.2, 0, { w: 4.6, h: 2.3, stand: 0, res: 240 })); s.add(scr, B(16, 5, .2, '#6fa0c8', 0, 3, -7.6)); const ref = s.extra('s7 h:buzz/black t:sweater/black l:char', 2.4, 2.6, 200, {}); s.prop('stand', G(B(5, 2.5, .02, '#ffffff@.01', 0, .8, -1.5)));
    // the merch: scarf round the neck with two wide tails, a bobble hat, and a full-size scarf held overhead
    const face = (tx, w, h, x, y, z, o = {}) => texq(w, h, (g, a, b) => { g.fillStyle = GR; g.fillRect(0, 0, a, b); block(g, tx, a * .03, b * .08, a * .94, b * .84, { font: 'InterX', c: W_ }); }, x, y, z, o.ry || 0, { res: 700 });
    const tail = (tx, q) => G(R(.2, .66, .045, GR, 0, -.66, 0, .015), ...[-.09, -.6].map(y => B(.202, .05, .047, W_, 0, y, 0)), ...N(5, i => B(.022, .09, .02, i % 2 ? W_ : GR, -.08 + i * .04, -.74, 0)), G(face(tx, .42, .15, 0, 0, 0)).rz(-PI / 2).at(0, -.345, .026)); const neck = G(T(.205, .092, GR, 0, 0, 0, 20).rx(PI / 2).sc(1.12, 1, 1), ...N(8, i => { const a = i / 8 * TAU; return T(.205, .094, W_, 0, 0, 0, 3); }).slice(0, 0), G(R(.62, .19, .06, GR, 0, -.095, 0, .03), B(.625, .02, .062, TR, 0, .075, 0), B(.625, .02, .062, TR, 0, -.11, 0), face('JANE STREET', .58, .15, 0, 0, .033)).at(0, -.02, .235), tail('JANE', -1).at(-.2, -.1, .245).rz(-.06), tail('STREET', 1).at(.2, -.1, .245).rz(.06));
    const hat = G(S(.33, GR, 0, 0, 0, 2).sc(1, .82, 1), C(.335, .34, .06, TR, 0, .035, 0, 22), C(.345, .345, .17, W_, 0, -.13, 0, 22), S(.1, W_, 0, .3, 0, 1), G(R(.5, .17, .05, W_, 0, -.085, 0, .02), texq(.47, .14, (g, a, b) => { g.fillStyle = W_; g.fillRect(0, 0, a, b); block(g, 'JANE STREET', a * .02, b * .06, a * .96, b * .88, { font: 'InterX', c: GR }); }, 0, 0, .027, 0, { res: 700 })).at(0, -.045, .325));
    const big = G(R(1.62, .42, .035, GR, 0, -.21, 0, .012), B(1.2, .025, .038, TR, 0, .185, 0), B(1.2, .025, .038, TR, 0, -.21, 0), ...[-1, 1].flatMap(q => [B(.07, .425, .037, W_, q * .72, -.2125, 0), B(.03, .425, .037, TR, q * .64, -.2125, 0), ...N(8, i => B(.1, .022, .02, i % 2 ? W_ : GR, q * .86, -.18 + i * .052, 0))]), face('JANE STREET', 1.2, .34, 0, 0, .019), G(face('JANE STREET', 1.2, .34, 0, 0, 0)).ry(PI).at(0, 0, -.019)); s.add(big); let on = 0; const BT = .76;
    s.cams.wide = { eye: [0, 2.0, 7.0], look: [0, 1.85, -1], fov: 44 }; s.cam('mer', [-.2, 1.75, 4.2], [-.3, 1.65, .4], 36); s.cam('sca', [-.15, 1.5, 2.3], [-.33, 1.2, .6], 34); s.cam('hld', [-.15, 1.95, 4.4], [-.33, 1.98, .4], 44);
    return (t, c) => { s.now = t; const P = s.P.cal; if (!on && P) { P.torso.add(neck); neck.position.set(0, .47, 0); P.head.add(hat); hat.position.set(0, .345, 0); on = 1; } scr.visible = c.on('scr'); ref.visible = c.on('ref') && !c.on('later'); const h1 = wq(P.arms[0].h), h2 = wq(P.arms[1].h); const hv = vis(c, 'hld', 'nohld'); big.visible = hv && h1.y > 1.5; const m = h1.clone().add(h2).multiplyScalar(.5); big.position.set(m.x, m.y + .47 + .02 * sin(t * 9), m.z + .1); big.rotation.set(0, P.root.rotation.y, Math.atan2(h1.x > h2.x ? h1.y - h2.y : h2.y - h1.y, abs(h1.x - h2.x) + .01) * .8);
      const q = Math.max(c.cue('did'), -1) >= 0 ? c.cue('did') : c.cue('chant'); const sg = (c.on('did') || (c.on('chant') && !c.on('hush'))) && q < 6.2; const bt = abs(sin(PI * ((q - .10) / BT - .5))); s.extras.forEach((b, i) => { if (b === ref) return; const on2 = c.on('all') || (c.on('row') && b.position.z > -.8) || (c.on('one') && i === 4); b.b.position.y += sg ? .2 * bt : on2 ? .1 * abs(sin(t * 7.2 + i)) : 0; }); };
  },
  shots: `
1 cam mer push | cal:proud+pocket, fan:neutral+clap | #cheer:.5
.@to cam hld crash | cal:happy+bothup | !hld ; #whoosh ; #ding
.@Nineteen ins stand p10 d1.2 | cal:proud+pocket | !nohld ; cnt:0~19000~people~.7 ; #count
.@one cu fan crash | fan:sus+look>cal | tag:fan~JANE STREET~actually works there ; #boom
2 mcu fan push | fan:evil+jab | #punch
3 cu cal crash | cal:sweat+shrug | pop:the brown one?~white~380~120 ; #squeak
4 cu fan | fan:laugh+pointcam | !one ; #laugh
.@Then ins stand p8 d1.0 | - | !row ; crowd:cam
.@whole wide crash | cal:shock+rest | !all ; #cheer
5 wide crash | cal:scared+ears, fan:laugh+cheer | !chant
.@He's#2 cu cal crash | cal:cry+headhold | #thud:.2
.@Callum cam sca crash | cal:cringe+look>down+rest | #ding:.4
.@He's#3 wide y20 crash | cal:sad+droop, fan:laugh+cheer | #thud:.2
6 wide y20 | - | !hush ; #crowd
.@referee two cal,fan | cal:cringe+facepalm, fan:laugh+dance | !ref ; #whistle
7 ins scr p-6 d.95 crash | - | !scr ; #sting
8 cu cal | cal:focus+typefast | !later ; stk:oa~760 ; #type
.@Same cam mer crash | cal:smug+pocket, fan:sus+cross | #tick
9 cam hld crash | cal:star+bothup, fan:star+cheer | !did ; !hld
.@He's#2 wide crash | cal:happy+bothup, fan:love+cheer | conf
.@Callum cu cal crash | cal:proud+dust | !nohld
.@He's#3 ins scr p-6 d.95 crash | - | conf
10 cam hld push | cal:proud+bothup, fan:happy+clap | !hld ; pop:EARN IT~yellow~260~190 ; #whistle
`.replace('fan:laugh+dance', 'fan:laugh+cheer'),
};
D2.G06 = {
  mood: 'snow', title: 'STUCK WITH A\n*REAL TRADER*', end: { mode: 'prob', who: 'finn,man', arm: ['cheer', 'thumbs'] }, stk: { qs: [['Two cards. Chance they are a pair?', ['1/13', '1/17', '1/4', '1/52'], 1]] }, music: 'folk*.85',
  cast: { finn: ['s2 h:crop/sand t:puffer/red l:char glove:navy f:navy', -.42, 0, 12, { base: 'sit', seat: .5, y: 0, to: 'man', arm: 'desk' }], man: ['s1 h:slick/blond t:puffer/forest l:black g:shades glove:black f:white beard:blond hat:visor/orange', .46, 0, -12, { base: 'sit', seat: .5, y: 0, to: 'finn', arm: 'desk' }] },
  set(s) {
    s.floorY = -40; const ch = s.prop('chair', G(R(1.9, .08, .5, '#c8202f', 0, .42, 0, .03), R(1.9, .75, .07, '#c8202f', 0, .45, -.28, .03), rod([-.95, .5, -.25], [-.95, 1.15, .4], .03, '#c9ccd4'), rod([.95, .5, -.25], [.95, 1.15, .4], .03, '#c9ccd4'), rod([-.95, 1.0, .4], [.95, 1.0, .4], .03, '#c9ccd4'), C(.05, .05, 3.0, '#c9ccd4', 0, 1.0, -.32), R(.5, .14, .2, '#3a3d48', 0, 3.95, -.32, .04))); s.add(ch); const cable = rod([-14, 4.3, -2.6], [14, 3.8, 1.9], .025, '#3a3d48'); s.add(cable, PR.mount(-5, -16, { r: 7, h: 11, c: '#8fa3bf', y: -7, n: 6 }), PR.mount(4.5, -19, { r: 8, h: 14, c: '#7f95b5', y: -8, n: 5, ry: .4 }), PR.mount(12, -17, { r: 6, h: 9, c: '#9fb2cc', y: -7 }), PR.mount(-13, -18, { r: 6, h: 9, c: '#94a8c4', y: -7, n: 7 })); const pines = N(26, i => { const r = rng(i * 3); const p = PR.tree(-9 + r() * 18, -5 - r() * 8, { h: 2 + r(), k: 1, c: '#3f6f5a', y: -5.5 + r() }); p.children.slice(2).forEach(() => { }); s.add(p); return p; }); s.add(PR.floor(60, 40, '#f4f8ff').at(0, -5, -12)); const sn = PR.rain(80, 9, 6, 6, { ball: .035, c: '#ffffff', sp: .9 }).at(0, -1.2, 0); s.add(sn); const other = N(2, i => { const g = G(R(1.6, .08, .4, '#2f5bff', 0, 0, 0, .03), R(1.6, .6, .06, '#2f5bff', 0, .05, -.22, .03), C(.04, .04, 2.6, '#c9ccd4', 0, .5, -.25)); g.i = i; s.add(g); return g; }); const cd = [PR.cardP('7H', 1, { w: .34 }), PR.cardP('7S', 0, { w: .34 })]; s.add(cd); s.prop('cds', G(B(.9, .55, .02, '#ffffff@.01', .02, 1.35, .6))); const goat = s.prop('door', sign('EXIT?', .5, .24, { bg: '#2f9d55', c: '#fff' }, -1.7, 1.4, .3)); s.cams.wide = { eye: [.3, 1.5, 6.4], look: [0, 1.25, 0], fov: 42 };
    return (t, c) => { sn.run(t); const st = c.on('stop'); const sw = st ? .05 * sin(t * 2.2) * Math.exp(-c.cue('stop') * .3) + .012 * sin(t * 1.3) : .01 * sin(t * 3); ch.rotation.z = sw; for (const p of Object.values(s.P)) p.root.rotation.z = sw; other.forEach(g => { const q = st ? s.cues.stop[0] : t; g.position.set(-6 + g.i * 9 + q * .5, 1.6 - g.i * .3, -2.4 + g.i * .6); }); pines.forEach((p, i) => { p.position.x += 0; }); cd.forEach((m, i) => { const k = back((c.cue('cards') - i * .25) / .3); m.visible = c.on('cards') && !c.on('nocards') && k > 0; m.position.set(-.16 + i * .4, 1.62 + .03 * sin(t * 3 + i), .62); m.scale.setScalar(Math.max(.01, k)); m.rotation.set(0, c.cue('cards') < .8 + i * .3 ? PI : 0, .06 * (i ? -1 : 1)); }); goat.visible = c.on('exit') && !c.on('cards'); };
  },
  shots: `
1 wide push | finn:smug+hips+sit=.5, man:neutral | #wind
.@SIG cu finn | finn:proud+pointup | #spark
.@And cu man crash | man:smug+look>finn | tag:man~SIG~really ; #boom
2 wide crash | finn:shock+rest, man:neutral | !stop ; #clack ; #squeak
3 mcu man push | man:sus+tilt | #heart
4 cu finn crash | finn:sweat+shrug | pop:a standing desk~white~380~110 ; #badum
5 cu finn | finn:nerv+scan | !exit ; #tick
.@It's cu finn F y0 p38 d1.6 | finn:shock+look>down | #wind ; #slide
6 mcu man | man:smile+pinch | !cards ; #cards
.@What's ins cds p2 d1.3 | - | q:Two cards. Chance of a *pair*?~210 ; #clock
7 cu finn push | finn:focus+chin | #clock ; #wind
8 xcu finn | finn:nerv+count | pop:3 / 51~yellow~380~210 ; #tick
9 cu man push | man:sus+cross | pop:= 1 / 17~yellow~380~200 ; #heart
.@correct cu man crash | man:laugh+thumbs | #right ; !nocards
.@Are mcu man y14 | man:smile+give, finn:wow | #tick
10 cu finn | finn:blush+scratch | pop:2nd year~white~380~160 ; #squeak
11 mcu man push | man:grin+pointcam | pop:APPLY~green~380~230 ; #ding
.@Then two finn,man | finn:star+cheer, man:happy+thumbs2 | pop:then wear the hat~yellow~420~110 ; #cheer
`,
};

D2.G07 = {
  mood: 'nightin', title: 'HER DAD WORKS\n*AT GOLDMAN*', end: { mode: 'hire', who: 'sam,dad', arm: ['thumbs', 'offer'] }, stk: { q: 'Walk me through a DCF.', top: '#5fa3a6', skin: '#e9b896', hair: '#3b2a20' }, music: 'waltz*.9', look: { key: [1.25, .98, .66], sky: [.42, .38, .46], exp: 1.12 },
  cast: { dad: ['s1 h:slick/grey t:vest/wine/white/navy l:char wr bush w:1.1', .85, -.1, -45, { base: 'sit', seat: .46, to: 'sam', arm: 'desk' }], sam: ['s2 h:mop/brown t:sweater/aqua l:tan', -.85, -.1, 45, { base: 'sit', seat: .46, to: 'dad', arm: 'desk' }], gf: ['s1 h:long/chest t:dress/pink/white lash', 0, -1.0, 0, { base: 'sit', seat: .46, to: 'sam', arm: 'desk' }] },
  set(s) {
    s.add(PR.room(7, 6, 4.8, { f: '#6b4530', w1: '#3f5a52', skirt: '#2a3f39', rail: '#6b8a80' }), PR.table(1.9, 1.3, .74, '#7a4a2f', { z: .15 }), Q(1.3, 1.0, '#f4ead6', 0, .745, .15).rx(-PI / 2), PR.pend(0, 2.75, .1, { c: '#d9a92f', r: .34 }), PR.pic('GOLDMAN SACHS\nEmployee of the Year 2009', 1.2, .8, 1.5, 2.4, -2.92, 0, '#d9a92f'), PR.win(-1.6, 1.3, -2.92, 0, { w: 1.3, h: 1.5, night: 1 }), PR.shelf(3.1, -1.6, { ry: -PI / 2, seed: 6, w: 1.4 })); const las = s.prop('las', G(R(.62, .12, .42, '#c8553a', 0, 0, 0, .03), R(.58, .04, .38, '#ffd873', 0, .11, 0, .02), ...N(6, i => B(.1, .012, .09, '#e8a03a', -.2 + (i % 3) * .2, .15, -.08 + Math.floor(i / 3) * .16)), R(.66, .05, .46, '#e8ecf2', 0, -.01, 0, .02))).at(0, .76, .05); const st = PR.puff(8, .2, '#ffffff', { sc: .05, up: .5, op: .35 }).at(0, .95, .05); s.add(st); for (const [x, z] of [[-.62, .2], [.62, .2], [0, -.32]]) s.add(PR.plate(.16).at(x, .75, z)); const gb = s.prop('gb', G(R(.5, .1, .16, '#d9a04a', 0, 0, 0, .05), ...N(4, i => B(.02, .02, .17, '#7cc04a', -.15 + i * .1, .095, 0))), [0, .02, .12, 0, 0, 0, 1]); gb.at(0, -6, 0); const tote = s.prop('tote', G(R(.42, .46, .12, '#24346b', 0, -.46, 0, .02), T(.12, .014, '#24346b', 0, .02, 0, 10, {}, PI), sign('GOLDMAN\nSACHS', .34, .24, { d: 0, bg: '#24346b', c: '#fff', font: 'Serif' }, 0, -.24, .064)), [0, .1, .1, 0, 0, 0, 1]); tote.at(0, -6, 0); const dog = s.prop('dog', PR.dog({ c: '#c9b08a', flop: 1, col: '#c8202f' })); const fork = s.prop('fork', G(C(.008, .01, .18, '#d9dde6'), B(.035, .07, .008, '#d9dde6', 0, .18, 0)), [0, .02, .03, .6, 0, 0]); fork.at(0, -6, 0); const tables = 0; s.cams.wide = { eye: [0, 1.95, 5.6], look: [0, 1.35, 0], fov: 40 };
    return (t, c) => { st.run(t); const q = c.cue('dog'); dog.visible = !(q > 1.6); dog.position.set(q >= 0 ? lerp(-.3, -4, cl(q / 1.4)) : -.3, 0, 1.25); dog.rotation.y = q >= 0 ? -PI / 2 : .3; PR.step(dog, q >= 0 ? t : 0, 13, q >= 0 ? .5 : 0); dog.tail.rotation.z = q >= 0 ? 0 : .7 * sin(t * 14); };
  },
  shots: `
1 wide push | sam:smile+hold=tote+show, dad:neutral, gf:happy | #tick
.@Goldman ins tote p2 d1.2 crash | sam:proud+show+hold=tote | #spark
.@Guess cu dad push | dad:sus+cross | #sting ; tag:dad~DAD~Goldman, 24 years
2 cu dad y-10 | dad:sus+steeple | #heart
3 cu sam crash | sam:nerv+scratch+drop | pop:Ikea.~white~380~200 ; #boing
4 xcu dad push | dad:flat | pop:DIVISION~red~380~150 ; #thud
5 cu sam | sam:sweat+shrug | pop:7⟌1869~white~380~170 ; #squeak
6 mcu dad crash | dad:shock+hold=fork+hold, gf:cringe+facepalm | #clack
.@dog ins dog p10 d1.6 | - | !dog ; #tick ; #door@+1.1
7 cu dad push | dad:neutral+pointcam+drop | pop:DCF?~yellow~380~240 ; #boom
8 cu sam shake | sam:scared+pray | bub:sam~...Croydon? ; #wah
9 mcu sam | sam:focus+write | stk:hire~900 ; #level
.@Same wide | sam:smug+desk, dad:sus+cross, gf:smile | box:11 weeks later~white~330 ; #tick
10 cu sam crash | sam:grin+count | list:1. Project~2. Discount~3. Terminal value ; #ding ; #ding@Discount ; #ding@Add
11 cu dad push | dad:wow+rest | #riser
.@garlic ins gb p6 d1.6 crash | dad:laugh+hold=gb+show | #fanfare
.@bread wide | dad:laugh+hold=gb+offer, sam:star+cheer, gf:love+clap | conf ; #cheer
`,
};
D2.G08 = {
  mood: 'office', title: 'NEVER LIE TO\n*YOUR BARBER*', end: { mode: 'streak', who: 'you,b', arm: ['facepalm', 'cross'] }, music: 'bossa', look: { key: [1.2, 1.08, 1.0] },
  cast: { you: ['s2 h:side/chest t:hoodie/navy l:char txt:J.P.MORGAN', -.15, .15, 0, { base: 'sit', seat: .62, y: .1, to: 'cam', arm: 'desk' }], b: ['s4 h:quiff/black t:vest/red/white/black l:black mo:black beard:black', -1.05, -.35, 35, { to: 'you', arm: 'hold' }], kid: ['s7 h:spiky/black t:sweater/lime l:royal b:.62 big:1.25', 1.75, .5, -50, { base: 'sit', seat: .34, y: .25, to: 'you' }] },
  set(s) {
    s.add(PR.room(8, 6, 4.8, { f: '#f1e9dc', w1: '#2f6f73', skirt: '#1f4f52', tiles: { s: .55, two: 1, c: '#1b1626' } }), R(2.6, 1.7, .08, '#d9a92f', -.1, 1.15, -2.9, .04), Q(2.45, 1.55, '#bfe0ea!', -.1, 2.0, -2.84), PR.table(2.8, .45, .85, '#7a4a2f', { x: -.1, z: -2.6 }), ...N(8, i => PR.bottle(-1.3 + i * .34, .85, -2.6, ['#4be08a', '#e0383e', '#5fb0ff', '#ffd23f'][i % 4], .26)), PR.bench(1.9, .35, { w: 1.4, c: '#c8202f' }), sign('CUTS & CO', 1.7, .45, { bg: '#1b1626', c: '#ffd23f', font: 'Retro' }, 1.9, 3.5, -2.9)); const pole = s.prop('pole', G(C(.13, .13, 1.1, '#ffffff', 0, 0, 0, 12), ...N(9, i => T(.13, .028, i % 2 ? '#e0383e' : '#2f5bff', 0, .1 + i * .115, 0, 12).rx(PI / 2 + .35)), S(.15, '#d9a92f', 0, 1.2, 0, 1), S(.15, '#d9a92f', 0, -.05, 0, 1))).at(-2.9, 1.5, -2.6); s.add(G(C(.36, .4, .06, '#c9ccd4', 0, 0, 0, 16), C(.06, .06, .5, '#c9ccd4'), R(.62, .12, .6, '#c8202f', 0, .5, 0, .04), R(.6, .7, .12, '#c8202f', 0, .62, -.3, .05)).at(-.15, 0, .1)); const cape = C(.24, .52, .72, '#f4f1ec', 0, .6, .02, 12).in(s.P.you.body); s.P.you.root.add(cape); cape.at(0, .62, .06); const you = s.P.you.head; const bald = G(R(.26, .2, .45, '#e9b896', -.125, .06, -.01, .06), ...N(5, i => B(.02, .03, .01, '#6b3a22', -.2 + i * .045, .24, .16 - i * .06))); you.add(bald); const clip = s.prop('clip', G(R(.07, .2, .06, '#23252f', 0, -.05, 0, .02), B(.08, .03, .04, '#c9ccd4', 0, .15, 0), S(.012, '#4be08a!', 0, .05, .035, 0)), [0, .02, .03, .9, 0, 0]); const ph = s.prop('ph', PR.phone((g, w, h) => { g.fillStyle = '#1f9d55'; g.fillRect(0, 0, w, h); block(g, 'BRO', w * .1, h * .1, w * .8, h * .16, { font: 'InterX', c: '#fff' }); block(g, 'J.P. Morgan\n14th floor', w * .06, h * .3, w * .88, h * .2, { font: 'InterM', c: '#e6fff0' }); g.fillStyle = '#e0383e'; g.beginPath(); g.arc(w / 2, h * .78, w * .16, 0, TAU); g.fill(); }, 0, 0, 0, { h: .3 }), [0, .02, .06, 0, 0, 0, 1]); ph.at(0, -6, 0); clip.at(0, -6, 0); const lol = s.prop('lol', G(C(.008, .008, .2, '#fff'), S(.055, '#ff5aa0', 0, .22, 0, 1))); const hair = PR.puff(16, .3, '#6b3a22', { sc: .03, up: -.9, op: 1, seed: 'hr' }).at(-.15, 1.9, .2); s.add(hair); s.cams.wide = { eye: [.15, 2.0, 6.0], look: [.15, 1.4, -.3], fov: 42 };
    return (t, c) => { pole.rotation.y = t * 3; bald.visible = c.on('half'); hair.visible = c.on('buzz') && !c.on('stop'); hair.run(t); const q = c.cue('lol'); lol.position.set(1.42, q >= 0 ? Math.max(.03, 1.05 - 5 * q * q) : 1.05, .8); lol.rotation.z = q >= 0 ? Math.min(1.5, q * 5) : .3; };
  }, hold0: { b: 'clip' },
  shots: `
1 wide push | you:smug+rest, b:smile+hold, kid:happy | !buzz ; #buzz:.4
.@barber cu you | you:proud+pointup | pop:"J.P. Morgan"~white~380~130 ; #spark
2 cu b crash | b:star+cheer | #ding
.@I'll mcu b | b:grin+holdL=ph+showL | #ring
3 cu you push | you:nerv+rest | !half ; #buzz:.4
.@one cu you y-30 crash | you:shock+rest | arrow:you~red ; #scratch
.@leave wide | you:scared+plank, b:smug+showL | #sting
4 ins ph p2 d1.3 crash | b:evil+showL | bub:ph~Which floor? ; #heart
5 cu you crash | you:sweat+shrug | pop:Carpet?~white~380~190 ; #boing
6 cu b push | b:flat+hold | !stop ; #heart
.@whole wide | b:sus+cross, you:cry+rest, kid:sus | #wind
.@kid cu kid | kid:shock+rest | !lol ; #clack@+.45
7 cu b crash | b:flat+pinch | pop:× 2~red~380~260 ; #cash
8 ms you | you:at>3.6/2.0/-30+stand+sad+walk>2.2/2.2~2+droop, b:laugh+wave | #wah
.@full cu you push | you:focus+fist | #level
9 mcu you | you:smug+scratch | #buzz:.4
`,
};
D2.G09 = {
  mood: 'cool', title: '"OCCUPATION?"\n*"HFT TRADER."*', end: { mode: 'oa', who: 'jay,o', arm: ['eat', 'thumbs'] }, stk: { qs: [['9/16 as a decimal', ['0.5625', '0.56', '0.625', '0.9'], 0], ['5/8 as a decimal', ['0.58', '0.625', '0.65', '0.8'], 1], ['3/16 as a decimal', ['0.316', '0.1875', '0.3', '0.16'], 1]] }, music: 'tense',
  cast: { jay: ['s5 h:locs/black t:tee/yellow l:shorts/navy f:white pack:royal', -.7, .5, 40, { to: 'o' }], o: ['s1 h:bun/blond t:shirt/navy tie:navy l:navy lash hat:police/navy glove:sky', .75, -.1, -30, { to: 'jay' }] },
  set(s) {
    s.add(PR.floor(16, 12, '#c4ccd6'), PR.wall(16, 7, '#e3eaf0', 0, -4), PR.win(-2.4, 1.2, -3.9, 0, { w: 2.6, h: 2.2, f: '#fff' }), sign('SECURITY', 1.8, .4, { bg: '#ffd23f', font: 'InterX' }, .3, 4.0, -3.9)); PR.tilesOn(s.scene, 16, 12, { s: 1, c: '#b3bcc8' }); const pl = G(C(.22, .22, 2.6, '#ffffff', 0, 0, 0, 10).rx(PI / 2), B(3, .06, .5, '#c9d3e0', 0, .1, 1.2), B(.06, .7, .5, '#2f5bff', 0, .3, .2)).at(-3, 2.6, -5.2); s.add(R(3.2, .75, .85, '#5a6372', 0, 0, -1.0, .04), B(3.3, .04, .7, '#23262e', 0, .76, -1.0), ...N(9, i => C(.05, .05, .7, '#8a93a3', -1.4 + i * .35, 0, 0, 8).rx(PI / 2).at(-1.4 + i * .35, .8, -1.35)), R(1.3, 1.15, 1.0, '#8a93a3', 1.6, .76, -1.0, .06), B(.9, .7, .04, '#1b1e26', 1.6, .82, -.48)); s.add(G(...[-1, 1].map(q => R(.14, 2.3, .5, '#8a93a3', q * .6, 0, 0, .04)), R(1.4, .2, .5, '#8a93a3', 0, 2.3, 0, .04), S(.05, '#4be08a!', 0, 2.4, .27, 0)).at(-1.7, 0, -.6).ry(.5)); const bag = s.prop('bag', G(R(.6, .62, .34, '#2f5bff', 0, 0, 0, .08), R(.46, .26, .1, '#2448c8', 0, .08, .19, .04), sign('HUDSON RIVER TRADING', .5, .15, { d: 0, bg: '#2f5bff', c: '#fff', font: 'InterX' }, 0, .48, .172))).at(-.1, .8, -.95); const it = s.prop('it', G(G(T(.15, .045, '#ffd23f', 0, 0, 0, 9, {}, PI * .8)).at(-.42, 0, 0), PR.paper('text', { t: 'LIBRARY FINE\n£4.20', max: .24 }, .02, .05, 0, .3, .24), G(sign('OFFERS', .3, .12, { d: .01, bg: '#fff' }, 0, .1, 0), sign('0', .3, .16, { d: .01, bg: '#e0383e', c: '#fff' }, 0, -.06, 0)).at(.45, 0, 0))).at(-.1, 1.85, -.8); const gog = s.prop('gog', G(...[-1, 1].map(q => T(.07, .025, '#2f9d55', q * .09, 0, 0, 10)), R(.44, .28, .03, '#e0383e', 0, -.42, 0, .04))).at(-.1, 1.95, -.8); const trays = N(4, i => R(.5, .1, .4, '#9aa3b2', 0, .8, -.98, .03)); s.add(trays); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.4, -.3], fov: 42 }; const dep = s.prop('dep', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#10131f'; g.fillRect(0, 0, w, h); block(g, 'BA 178   NEW YORK', w * .04, h * .08, w * .92, h * .3, { font: 'Mono', c: '#ffd23f' }); block(g, c.on('miss') ? 'GATE CLOSED' : 'BOARDING', w * .04, h * .5, w * .92, h * .36, { font: 'Mono', c: c.on('miss') ? '#ff5a5a' : '#4be08a' }); }, 2.4, 2.6, -3.85, 0, { w: 1.9, h: .8, stand: 0 })); s.add(dep, pl);
    return (t, c) => { s.now = t; bag.visible = c.on('belt') && !c.on('later'); it.visible = c.on('open') && !c.on('later'); it.position.y = 1.85 + .04 * sin(t * 3); it.scale.setScalar(Math.max(.01, back(c.cue('open') / .3))); gog.visible = c.on('swim') && !c.on('later'); if (c.on('swim')) it.visible = false; trays.forEach((m, i) => { m.position.x = ((t * .5 + i * .8) % 3.2) - 1.6; }); pl.position.x = c.on('miss') ? -3 + 3.4 * c.cue('miss') : -3; pl.position.y = 2.2 + (c.on('miss') ? .7 * c.cue('miss') : 0); pl.position.z = -3.95 - .2; };
  },
  shots: `
1 wide push | jay:smug+hips, o:neutral+cross | #lift
.@He's cu jay | jay:proud+pocket | pop:HUDSON RIVER TRADING~blue~380~95 ; #spark
2 cu o push | o:flat+cross | #tick
3 cu jay | jay:smug+tie | pop:High-frequency trader~yellow~380~100 ; #zap
4 cu o crash | o:sus+tilt | pop:How high?~white~380~150 ; #scratch
5 cu jay | jay:sweat+reachup | pop:6 ft?~white~380~190 ; #boing
6 ins bag p14 d1.5 | o:sus+reach2, jay:nerv | !belt ; #slide
.@One#1 ins it p4 d1.25 crash | - | !open ; #pop ; #paper@library ; #wrong@zero
.@Zero cu jay | jay:cringe+facepalm | pop:0 offers~red~380~170
7 mcu o | o:flat+point>bag | #tick
.@swimming ins gog p4 d1.7 crash | o:sus | !swim ; #splash
8 ins dep p-4 d1.2 crash | jay:shock+gasp2 | !miss ; #wrong ; #plane
.@Six mcu jay | jay:tired+phone2+sit=.3 | stk:oa~820 ; #type
.@He#2 cu jay | jay:focus+phone2 | cnt:0~412~fractions~.8 ; #count
9 cu o push | o:neutral+cross | !later ; #tick
10 cu jay | jay:stand+smile+rest | pop:Student.~white~380~170 ; #tick
.@For cu jay | jay:smug+pinch | #ding
11 mcu o | o:happy+thumbs2 | #right
12 two jay,o | jay:happy+salute, o:smile+salute | #plane
`,
};
D2.G10 = {
  mood: 'gold', title: 'SPEAK NOW...', ho: { size: 150 }, end: { mode: 'hire', who: 'dan,bride', arm: ['pray', 'pointcam'] }, stk: { q: 'Why Jane Street?', top: '#24346b', skin: '#a86f4a', hair: '#1c1717' }, music: 'church', vfx: { vic: 'hall', man: 'hall' },
  cast: { dan: ['s5 h:side/black t:suit/navy/white/forest l:navy', 1.0, .55, -25, { to: 'vic' }], bride: ['s2 h:bun/blond t:gown/white/cream lash lips:pink', -.42, -.15, 60, { to: 'groom' }], groom: ['s4 h:slick/black t:tux/black/white bow l:black', .42, -.15, -60, { to: 'bride' }], vic: ['s1 h:ring/white t:gown/black/white g:round wr big:1', 0, -1.35, 0, { y: .3, to: 'cam', arm: 'read' }], man: ['s1 h:flat/sand t:suit/slate/white/yellow l:slate mo:sand', -1.75, 2.0, 160, { base: 'sit', seat: .45, to: 'dan' }] },
  set(s) {
    s.add(PR.floor(12, 16, '#a9886a'), B(1.5, .015, 12, '#c8202f', 0, 0, 2), PR.wall(12, 9, '#d9c9b0', 0, -4.2), B(4.4, .3, 2.2, '#c9b594', 0, 0, -2.0), ...[-1, 0, 1].map((x, i) => texq(.95, 3.2, (g, w, h) => { const cs = ['#c8202f', '#2f5bff', '#ffd23f', '#2f9d55', '#a45ad0']; const r = rng(i + 3); g.fillStyle = '#4a3b2a'; g.fillRect(0, 0, w, h); for (let a = 0; a < 4; a++) for (let b = 0; b < 11; b++) { g.fillStyle = cs[Math.floor(r() * 5)]; rr(g, w * a / 4 + 5, h * b / 11 + 5, w / 4 - 10, h / 11 - 10, 14); g.fill(); } }, x * 1.7, 3.6, -4.1, 0, { glow: 1, res: 200 })), ...[-1, 1].flatMap(q => N(4, i => R(2.4, .5, .12, '#7a5236', q * 2.35, .3, 1.5 + i * 1.0, .02))), ...[-1, 1].flatMap(q => N(3, i => G(C(.02, .02, .62, '#d9a92f'), ...N(6, k => S(.08, k % 2 ? '#ffffff' : '#ffb7c8', cos(k) * .1, .67 + sin(k * 2) * .05, sin(k) * .1, 0))).at(q * 1.0, 0, 1.6 + i * 1.3)))); PR.crowd(s, 3, { x0: -3.6, x1: -1.2, z0: 1.9, dz: 1.0, dy: 0, n: 3, sit: .45, yaw: 180, seed: 401, skip: (x, z) => x > -2.6 && x < -.9 && z > 1.2 }, randSpec); PR.crowd(s, 3, { x0: 1.45, x1: 3.1, z0: 1.9, dz: 1.0, dy: 0, n: 3, sit: .45, yaw: 180, seed: 402 }, randSpec); const ck = s.prop('cake', G(C(.42, .42, .8, '#f4f1ec', 0, 0, 0, 16), ...N(4, i => G(C(.36 - i * .075, .36 - i * .075, .24, '#fffaf0', 0, .8 + i * .24, 0, 16), C(.37 - i * .075, .37 - i * .075, .05, '#ffb7c8', 0, .98 + i * .24, 0, 16))), G(C(.03, .05, .13, '#1b1626', -.04, 1.76, 0, 6), C(.03, .06, .13, '#ffffff', .05, 1.76, 0, 6), S(.035, '#e9b896', -.04, 1.92, 0, 0), S(.035, '#e9b896', .05, 1.92, 0, 0)))).at(2.05, 0, -1.1); s.cams.wide = { eye: [.1, 2.1, 7.4], look: [.1, 1.5, -.6], fov: 40 }; s.mark('aisle', 0, 3.4, 0);
    return (t, c) => { const q = c.cue('lean'); ck.rotation.z = q >= 0 ? -.16 - .05 * sin(t * 5) * Math.exp(-q) : 0; };
  },
  shots: `
1 wide push | dan:smug+tie, bride:love, groom:love | #church
.@Jane cu dan crash | dan:proud+tie | pop:JANE STREET TIE~yellow~380~120 ; #spark
.@aunties two dan,groom | dan:star+wave | #shutter ; #shutter@+.25 ; flash:white ; crowd:dan
2 mcu vic push | vic:neutral+read | bars ; #church
.@should xcu vic | vic:sus | #heart
3 cu man crash shake | man:rage+stand+pointcam | #boom ; #scratch
.@Jane cu dan | dan:shock+gasp2 | #sting
4 wide | crowd:gasp+dan, bride:shock+gasp2, groom:shock+gasp2, vic:shock | #gasp
.@cake ins cake p6 d1.2 | - | !lean ; #squeak ; #slide
5 cu vic | vic:flat+shrug | #badum
6 mcu man | man:rage+jab | #punch ; crowd:laugh
7 cu dan push | dan:blush+scratch | pop:TUESDAY~white~380~180 ; #squeak
8 cu bride crash | bride:rage+hips | #thud
.@Go cu bride | bride:rage+pointcam | pop:GO AND PRACTISE~red~380~120 ; #boom
9 wide | dan:run>aisle~.8+scared, vic:smile+clap, bride:happy+clap | #whoosh ; #cheer ; stk:hire~760
`,
};
D2.G11 = {
  mood: 'warm', title: "NAN'S GOT A TENNER\n*ON YOU*", ho: { size: 112 }, end: { mode: 'seq', who: 'nan,you', arm: ['cheer', 'hug'].map(a => a === 'hug' ? 'heart' : a) }, music: 'xmas*.01', vfx: { caller: 'tannoy' },
  cast: { nan: ['s2 h:curly/white t:sweater/lilac l:slate lash wr g:gold b:.88 lips:pink', -.62, .3, 30, { base: 'sit', seat: .44, to: 'you' }], you: ['s2 h:crop/chest t:sweater/orange l:navy txt:OPTIVER', .62, .3, -30, { base: 'sit', seat: .44, to: 'nan' }], caller: ['s1 h:quiff/ginger t:tux/red/white bow l:black mo:ginger', 0, -3.6, 0, { y: .7, to: 'cam', arm: 'hold' }] },
  set(s) {
    s.add(PR.floor(16, 16, '#7a3040'), PR.wall(16, 8, '#5a2438', 0, -5.6), B(7, .7, 2.4, '#8a4a2f', 0, 0, -4.2), PR.curtain(6.6, 5, '#c8202f', 0, .7, -5.3, { n: 13 }), sign('BINGO', 2.8, .9, { bg: '#1b1626', c: '#ffd23f', font: 'Retro', glow: 1 }, 0, 4.9, -5.1), ...N(16, i => S(.08, i % 2 ? '#ffd23f!' : '#ff8fc0!', -1.6 + i * .213, 5.5, -5.0, 0)), PR.table(1.9, .7, .72, '#f4e6d0', { z: .85 })); const ball = s.prop('ball', G(S(.34, '#e2702d', 0, 0, 0, 2), D(.2, '#ffffff', 0, 0, .33, 20), texq(.3, .3, (g, w, h) => block(g, '4', 0, 0, w, h, { font: 'InterX' }), 0, 0, .336, 0, { cut: true }))).at(1.3, 2.3, -3.2); const cage = s.prop('cage', G(S(.45, '#ffffff@.22', 0, 0, 0, 1), ...N(12, i => { const m = S(.08, ['#e0383e', '#2f5bff', '#ffd23f', '#2f9d55'][i % 4], 0, 0, 0, 1); m.i = i; return m; }))).at(-1.2, 1.75, -3.4); for (let j = 0; j < 3; j++) for (const x of [-2.6, 0, 2.6]) s.add(PR.table(1.6, .6, .7, '#f4e6d0', { x: x + (j % 2) * .5, z: -.75 - j * .95 })); PR.crowd(s, 3, { x0: -3.2, x1: 3.2, z0: -1.1, dz: -.95, dy: 0, n: 6, sit: .42, seed: 421, specs: ['s1 h:curly/white t:sweater/pink l:slate g', 's6 h:bob/grey t:sweater/teal l:char', 's2 h:ring/white t:sweater/olive l:brown g', 's4 h:bun/grey t:sweater/yellow l:navy g', 's7 h:buzz/grey t:sweater/sky l:char', 's1 h:bob/white t:sweater/red l:slate', 's8 h:ring/grey t:sweater/navy l:brown'] }, randSpec); const odds = s.prop('odds', PR.board((g, w, h) => { block(g, 'JAMIE → OPTIVER', w * .04, h * .06, w * .92, h * .2, { font: 'Marker', c: '#ffd23f' }); block(g, '8 / 1', w * .05, h * .3, w * .9, h * .45, { font: 'Marker', c: '#fff' }); block(g, 'nan: £10', w * .05, h * .78, w * .9, h * .16, { font: 'Hand', c: '#9cf0b4' }); }, 1.7, 1.3, 0, 1.4, -.4, 0, { bg: '#20352c' })); const ten = s.prop('ten', G(R(.42, .22, .01, '#e2873a', 0, -.11, 0, .004), sign('£10', .2, .14, { d: 0, bg: '#e2873a', c: '#fff' }, 0, 0, .008)), [0, .06, .07, 0, 0, 0, 1]); ten.at(0, -6, 0); s.prop('mic', G(C(.02, .025, .18, '#23252f'), S(.045, '#8a8d96', 0, .2, 0, 1)), [0, .02, .03, .6, 0, 0]).at(0, -6, 0); const mail = s.prop('mail', PR.envelope('OFFER', { w: .7 })); const cash = N(16, i => { const m = R(.3, .16, .01, '#e2873a', 0, 0, 0, .003); s.add(m); return m; }); s.cams.wide = { eye: [0, 2.0, 6.0], look: [0, 1.5, -.6], fov: 42 };
    return (t, c) => { cage.rotation.y = t; cage.children.forEach((m, i) => { if (i) { const a = t * 6 + i * 1.7; m.position.set(cos(a) * .26, sin(a * 1.3) * .24, sin(a) * .2); } }); ball.visible = c.on('four') && c.cue('four') < 2.4; ball.scale.setScalar(Math.max(.01, back(c.cue('four') / .3))); odds.visible = c.on('odds') && !c.on('noodds'); const q = c.cue('mail'); mail.visible = q >= 0; mail.position.set(.62, Math.max(1.0, 4 - 5 * q), .8); mail.rotation.z = .15 * sin(t * 8); cash.forEach((m, i) => { m.visible = c.on('cash'); const k = (c.cue('cash') * .6 + i / 16) % 1; m.position.set(-1.4 + (i % 8) * .4, 3.2 * (1 - k) + .6, .2 + (i % 3) * .3); m.rotation.set(k * 9, i, k * 5); }); };
  }, hold0: { caller: 'mic' },
  shots: `
1 wide push | nan:happy+clap, you:smile+wave, caller:grin+megaphone | #slot
.@Nan cu nan | nan:proud+megaphone | crowd:cam ; #squeak
2 mcu caller crash | caller:laugh+megaphone | !four ; #ding ; pop:4!~yellow~380~260
.@Jamie's wide | you:shock+rest, nan:laugh+cheer, crowd:jump | #cheer ; pop:JAMIE'S AT OPTIVER~orange~420~120
3 cu you push | you:sweat+hug | bub:you~Nan... I haven't applied. ; #heart
.@Nan#2 cu nan | nan:neutral+rest | #tick
.@quiet xcu nan push | nan:flat | #wind
4 mcu nan crash | nan:sus+hold=ten+show | pop:£10 ON YOU~red~380~160 ; #boom
5 ins odds p2 d1.05 crash | nan:drop, you:shock | !odds ; #stamp
.@Sixty wide | crowd:you, you:scared+surrender | cnt:0~60~pensioners~.6 ; !noodds ; #count
6 cu nan push | nan:sus+jab | #punch
7 cu you | you:focus+write | stk:streak~780 ; #type
.@The wide crash | you:shock+look>mail, crowd:jump | !mail ; #riser ; #spark
8 cu nan crash | nan:money+cheer | !cash ; pop:£80!~green~380~260 ; #cash ; #cheer
.@And two nan,you | nan:happy+hug, you:cry+hug | #spark
9 cu nan | nan:sus+pointcam | #ding
`,
};
D2.G11.music = 'folk'; D2.G12 = {
  mood: 'warm', title: 'NEVER WEAR IT TO\n*A PUB QUIZ*', end: { mode: 'oa', who: 'you,host', arm: ['headhold', 'megaphone'] }, stk: { qs: [['13 squared', ['169', '156', '139', '159'], 0], ['17 squared', ['279', '289', '299', '269'], 1], ['12 × 12', ['124', '144', '142', '134'], 1]] }, music: 'sea', vfx: { host: 'tannoy' },
  cast: { you: ['s2 h:curtain/brown t:hoodie/forest l:navy txt:JANE_STREET', 0, .45, 0, { base: 'sit', seat: .5, to: 'host', arm: 'desk' }], host: ['s1 h:ring/ginger t:shirt/purple l:char bigbeard:ginger w:1.2', 1.5, -1.6, -25, { to: 'you', arm: 'hold' }], n9: ['s8 h:quiff/sand t:kit/yellow/navy/9 l:navy', -1.15, -.1, 55, { base: 'sit', seat: .5, to: 'you' }] },
  set(s) {
    s.add(PR.room(8, 7, 4.6, { f: '#5b3522', w1: '#6b2f35', skirt: '#3b2018', rail: '#8a5a34' }), B(3.4, 1.1, .6, '#7a4a2f', 1.8, 0, -2.6), B(3.5, .06, .75, '#a9713a', 1.8, 1.1, -2.6), ...N(9, i => PR.bottle(.4 + i * .34, 2.0, -3.3, ['#2f9d55', '#c8202f', '#e3a12e', '#5fb0ff'][i % 4])), B(3.4, .05, .3, '#8a5a34', 1.8, 1.97, -3.3), ...[-1, 1].map(q => PR.pend(q * 1.4, 3.1, .1, { c: '#2f7d3e', r: .3 })), sign('THE BROKEN QUANT', 2.4, .5, { bg: '#1f4a34', c: '#f2d06b', font: 'Serif', b: .05, bc: '#d9a92f' }, -1.5, 3.5, -3.4), PR.table(1.1, .8, .76, '#8a5a34', { z: 1.0, r: 1 }), PR.pint(.3, .76, 1.05), PR.table(1.0, .8, .76, '#8a5a34', { x: -1.5, z: .55, r: 1 }), sign('9', .24, .24, { bg: '#fff' }, -1.5, .95, .95)); PR.crowd(s, 2, { x0: -3, x1: 2.6, z0: -.9, dz: -.9, dy: 0, n: 5, sit: .46, seed: 441, skip: x => abs(x) < .5 }, randSpec); const pl = PR.plate(.2).at(0, .765, 1.0); s.add(pl); const chips = N(9, i => { const m = B(.035, .22, .035, '#ffd23f', 0, 0, 0); s.add(m); return m; }); s.prop('chips', G(B(.6, .3, .02, '#ffffff@.01', 0, .8, 1.05))); const pie = s.prop('pie', G(C(.17, .13, .09, '#d99a4a', 0, 0, 0, 14), C(.175, .175, .02, '#e8b060', 0, .09, 0, 14))); s.prop('mic', G(C(.02, .025, .18, '#23252f'), S(.045, '#8a8d96', 0, .2, 0, 1)), [0, .02, .03, .6, 0, 0]).at(0, -6, 0); s.cams.wide = { eye: [.1, 1.95, 6.0], look: [.1, 1.45, -.4], fov: 42 };
    return (t, c) => { const giv = c.cue('chips'), tk = c.cue('take'); chips.forEach((m, i) => { const k = eo(cl(giv / .4)); let x = lerp(-1.5, 0, k), z = lerp(.55, 1.0, k); const q = tk - .5 - i * .28; const away = q > 0; m.visible = c.on('chips') || t < 1e9 && giv >= 0; if (away) { const b = cl(q / .22); x = lerp(0, -1.5, b); z = lerp(1.0, .55, b); } m.position.set(x + ((i % 3) - 1) * .07, .79 + Math.floor(i / 3) * .035 + (away ? .3 * sin(cl(q / .22) * PI) : 0), z + (i % 2) * .05); m.rotation.set(PI / 2 - .2, 0, (i - 4) * .25); }); pl.visible = giv >= 0; const p = c.cue('pie'); pie.visible = p >= 0 && p < 1.6; pie.position.set(-.9, Math.max(.05, 1.6 - 6 * Math.max(0, p - .15) ** 2), .9); };
  }, hold0: { host: 'mic' },
  shots: `
1 cu you push | you:smug+rest | #bubble
.@pub wide | you:proud+pocket, host:grin+megaphone | crowd:you ; #cheer:.5
2 wide crash | you:laugh+cheer, crowd:jump+you | #cheer:.6
.@Table ins chips p22 d1.7 | n9:happy+give, you:happy | !chips ; #slide ; #ding
3 mcu host push | host:grin+megaphone | #roll
.@What's cu host | host:evil+megaphone | q:*13²* = ?~210 ; #boom
4 wide | crowd:you, you:nerv, n9:star | #heart
.@You cu you | you:sweat+down+rest | #heart
.@hoodie#2 xcu you | you:scared | pop:(it's a hoodie)~white~380~110 ; #squeak
5 cu you crash | you:cringe+shrug | big:150?~white ; #wrong
6 ins pie p10 d2 crash | crowd:gasp, n9:shock+gasp2 | !pie ; #gasp ; #splash@+.5
7 cu host shake | host:rage+megaphone | big:169!~red ; #punch
8 ins chips p24 d1.5 push | n9:flat+reach, you:sad | !take ; #tick@+.5 ; #tick@+.8 ; #tick@+1.1 ; #tick@+1.4 ; #tick@+1.7
.@One#1 cu n9 | n9:sus+eat | #chew ; #chew@+.5
9 cu you push | you:cry+droop | #wah
.@But cu you | you:focus+typefast | stk:oa~780 ; #type
`,
};

D2.G13 = {
  mood: 'cool', title: '11 OPTIVER CAPS.\n*0 EMPLOYEES.*', end: { mode: 'oa', who: 'w,a', arm: ['phone', 'facepalm'] }, stk: { qs: [['Q78. 7/16 as a decimal', ['0.4375', '0.45', '0.716', '0.4'], 0], ['Q79. 18 × 15', ['250', '270', '280', '260'], 1]] }, music: 'spy', look: { exp: 1.22, key: [1.2, 1.18, 1.1], bgt: [.03, .03, .06], bgb: [.05, .05, .09] },
  cast: { a: ['s2 h:crop/brown t:puffer/navy l:tan hat:cap/orange/OPTIVER', -.62, .55, 60, { to: 'b', arm: 'reachup' }], b: ['s6 h:bob/black t:sweater/teal l:navy hat:cap/orange/OPTIVER lash', .62, .5, -60, { to: 'a', arm: 'reachup' }], w: ['s4 h:long/black t:puffer/cream l:black lash scarf:grey/white', 0, -.72, 0, { base: 'sit', seat: .46, to: 'none', arm: 'phone', head: 'down' }] },
  set(s) {
    s.add(PR.floor(11, 2.9, '#39465e').at(0, 0, .1), B(11, .5, .5, '#2f5bff', 0, 0, -1.02), R(11, .5, .14, '#2f5bff', 0, .48, -1.18, .04), ...N(9, i => B(.03, .5, .16, '#c8202f', -4.4 + i * 1.1, .48, -1.17)), B(11, .95, .08, '#e8ecf2', 0, 0, -1.3), B(11, .32, .08, '#e8ecf2', 0, 1.9, -1.3), ...N(5, i => R(.42, 1.2, .08, '#e8ecf2', -4.4 + i * 2.2 + 1.1, .85, -1.3, .03)), B(11, .26, .06, '#f7f8fb', 0, 2.2, -1.12), ...N(7, i => sign(['MIND THE GAP YEAR', 'SIMPLYTK', 'ROLLING BASIS LINE', 'OA PREP', '1V1 ANYONE', 'STAND ON THE BID', 'SEQUENCES'][i], 1.35, .2, { d: 0, bg: ['#ffd23f', '#2f5bff', '#c8202f', '#ffffff', '#2f9d55', '#ffd23f', '#e2702d'][i], c: ['#1b1626', '#fff', '#fff', '#1b1626', '#fff', '#1b1626', '#fff'][i], font: 'InterX' }, -4.4 + i * 1.46, 2.33, -1.085)), B(11, .08, 2.9, '#f1f4f8', 0, 2.75, .1), ...[-1.4, 1.4].map(x => C(.026, .026, 2.75, '#ffd23f', x, 0, .1, 8)), C(.026, .026, 11, '#ffd23f', 0, 0, 0, 8).rz(PI / 2).at(5.5, 2.35, .35), ...N(3, i => B(1.6, .03, .22, '#ffffff!', -3 + i * 3, 2.72, .2))); const tl = N(6, i => { const m = B(.5, .06, .02, '#ffe9b0!', 0, 1.6 + (i % 2) * .15, -1.9); s.add(m); return m; }); const stn = G(B(12, 3, .1, '#e8e2d2', 0, 0, -2.4), sign('BANK', 1.6, .42, { d: 0, bg: '#1f3f9a', c: '#fff', font: 'InterX' }, 0, 1.45, -2.33), B(12, .3, .05, '#2f9d55', 0, 2.2, -2.34)); s.add(stn); const rr_ = rng(13); const xs = [[-.52, -.36, 14], [.54, -.38, -14], [1.35, .55, -60], [1.6, -.45, -75], [2.05, .1, -85], [2.5, .62, -70], [2.8, -.42, -80], [3.3, .2, -88], [3.8, .7, -70]]; const cap = ['s1 h:side/blond t:sweater/red l:navy', 's7 h:buzz/black t:suit/slate/white/yellow l:slate', 's3 h:pony/chest t:sweater/pink l:char', 's5 h:mop/black t:hoodie/lime l:navy', 's2 h:curly/ginger t:shirt/sky l:char', 's8 h:slick/black t:puffer/wine l:black', 's4 h:bun/brown t:sweater/lilac l:navy', 's6 h:crop/black t:sweater/yellow l:slate', 's1 h:ring/grey t:tee/forest l:tan g'].map((p, i) => { const e = s.extra(p + ' hat:cap/orange/OPTIVER', xs[i][0], xs[i][1], xs[i][2], {}); e.i = i; return e; }); s.mark('exitR', 6.5, .6, 90); s.mark('exitL', -6.5, .6, -90); s.cams.wide = { eye: [0, 1.75, 5.4], look: [0, 1.35, -.2], fov: 42 }; s.cam('aisle', [-3.6, 2.25, .62], [.5, 1.2, .02], 44); s.cam('aisle2', [-3.0, 2.1, .6], [1.4, 1.38, .05], 38); s.prop('row', G(B(3.6, 1, .02, '#ffffff@.01', 0, 1.35, .2)));
    return (t, c) => { const st = c.on('stn') && c.cue('stn') < 2.4; stn.visible = st; tl.forEach((m, i) => { m.visible = !st; m.position.x = 6 - ((t * 11 + i * 2.1) % 12.6); }); cap.forEach(e => { const n = e.i === 0 ? 'third' : e.i === 1 ? 'fourth' : 'eleven'; e.visible = c.on(n) && !c.on('gone'); if (c.on('go')) { const q = c.cue('go') - e.i * .03; e.position.x = xs[e.i][0] + (q > 0 ? q * q * 9 * (xs[e.i][0] < 0 ? -1 : 1) : 0); e.b.position.y += q > 0 ? .1 * abs(sin(q * 16)) : 0; } }); };
  }, noend: 0,
  shots: `
1 wide push | a:smug+reachup, b:proud+reachup | #train:.5
.@Optiver cu a | a:proud+reachup+look>b | #spark
.@get cu b | b:smug+reachup+look>a | #tick
.@Neither two a,b | a:sweat+reachup, b:sweat+reachup | pop:0 employees~red~380~120 ; #scratch
2 two a,b push | a:flat+nod+reachup, b:flat+nod+reachup | #tick ; #tick@+.35
.@busy cu a | a:smug+reachup+nod | bub:a~Busy day on the desk? ; #badum
.@Both xcu b | b:scared | #heart
3 wide | a:nerv, b:nerv | !stn ; #ding ; #ding@+.3 ; crowd:still
.@third wide crash | a:shock+look>b, b:shock+look>a | !third ; pop:3~yellow~380~260 ; #pop
.@fourth wide d.8 | a:scared, b:scared | !fourth ; pop:4~yellow~380~260 ; #pop
4 cam aisle push | a:at>-.95/-.4/-80+cringe+look>cam+rest, b:at>.2/.62/-80+cringe+look>cam+rest | !eleven ; cnt:4~11~caps~.5 ; #count ; crowd:cam
.@Zero cam aisle2 crash | - | pop:0 EMPLOYEES~red~380~130 ; #boom
5 mcu w push | w:neutral+phone, a:at>-.62/.55/60, b:at>.62/.5/-60 | #train:.4
.@looks cu w | w:sus+look>cam+tilt | #sting
6 cu w push | w:sus+shrug | #heart
.@work wide | a:shock+gasp2, b:shock+gasp2, w:sus+look>a | crowd:gasp ; #gasp
7 wide | a:run>exitL~.9+scared, b:run>exitR~.9+scared | !go ; #whoosh ; #door
.@station cam wide y12 d.8 | w:shock+look>cam | !gone ; #wind ; #badum
8 mcu w | w:neutral+phone+down | #train:.4
.@seventy cu w push | w:focus+phone | stk:oa~800 ; #type
`,
};
D2.G14 = {
  mood: 'club', title: 'HE WENT AS A\n*RECRUITER*', end: { mode: 'hire', who: 'theo,guest', arm: ['thumbs', 'cross'] }, stk: { q: 'Why Goldman Sachs?', top: '#7a4fb0', skin: '#a86f4a', hair: '#1c1717' }, music: 'funk', look: { key: [1.15, .85, 1.0], sky: [.42, .34, .56] },
  cast: { theo: ['s1 h:side/brown t:suit/navy/white/sky l:navy lan:navy/RECRUITER', .5, .3, -25, { to: 'guest' }], guest: ['s5 h:long/black t:dress/purple/lime lash hat:witch/purple cape:black', -.62, .5, 40, { to: 'theo' }], loo: ['s2 h:mop/sand t:pj/lime l:lime hat:swim/lime', -.75, .9, 30, { to: 'theo' }] },
  set(s) {
    s.add(PR.room(8, 7, 4.6, { f: '#6b4a5a', w1: '#5a3f7a', skirt: '#3a2850' }), PR.sofa(-2.6, -2.2, { c: '#e2702d', ry: .3 }), PR.table(2.0, .7, .85, '#7a4a2f', { x: 1.6, z: -2.3 }), ...N(5, i => PR.cup(.9 + i * .3, .85, -2.2, { c: ['#c8202f', '#2f5bff', '#ffd23f'][i % 3], lid: '#fff', band: '#fff' })), PR.cake(.3, .26, { c: '#8a4a2f', ice: '#7dff5a' }).at(2.3, .85, -2.35), PR.door(2.1, 0, -3.3, 0, { c: '#e8ecf2', label: 'WC' }), sign('FANCY DRESS', 2.6, .55, { bg: '#ffd23f', c: '#c8202f', font: 'Bangers' }, -.8, 3.55, -3.35)); const fl = N(18, i => { const x = -3.6 + i * .42; return poly([[-.13, 0], [.13, 0], [0, -.26]], .01, ['#ffd23f', '#ff5a5a', '#4be08a', '#6fa0ff'][i % 4], x, 3.05 - .25 * sin((i % 9) / 8 * PI), -3.1); }); s.add(fl); const ball = G(S(.32, '#dfe8ff', 0, 0, 0, 2), C(.01, .01, .8, '#888', 0, .3, 0, 4)).at(0, 3.5, -.6); s.add(ball); const lights = N(10, i => { const m = D(.12, ['#ff5ab0!', '#6fe3ff!', '#ffd23f!'][i % 3], 0, 0, -3.38, 12); s.add(m); return m; }); const ghost = s.extra('s1 h:bald t:robe/white/white l:white hat:none', -1.9, -.6, 40, { act: 'dance' }); const sheet = G(C(.2, .52, 1.55, '#f7f8ff', 0, .02, 0, 12), S(.31, '#f7f8ff', 0, 1.6, 0, 2), ...[-1, 1].map(q => S(.055, '#1b1626', q * .11, 1.65, .27, 0).sc(1, 1.5, .5))).at(-1.9, 0, -.6).ry(.5); s.add(sheet); ghost.visible = false; ghost.hid = 1; const ban = G(tube([[0, 0, 0], [.14, .5, 0], [.16, 1.1, 0], [.02, 1.75, 0]], .3, '#ffd23f', {}, 8), C(.06, .1, .2, '#6b4a30', 0, 1.8, 0, 6), ...[-1, 1].map(q => S(.05, '#1b1626', .1 + q * .1, 1.35, .3, 0)), T(.08, .018, '#1b1626', .1, 1.18, .29, 8, {}, PI).rz(PI)).at(1.95, .06, -.7).ry(-.3); s.add(ban); const box = G(R(.7, .85, .5, '#9aa3b2', 0, .55, 0, .03), R(.5, .45, .45, '#c9ccd4', 0, 1.45, 0, .03), B(.1, .55, .1, '#5a6372', -.18, 0, 0), B(.1, .55, .1, '#5a6372', .18, 0, 0), S(.05, '#ff5a5a!', -.11, 1.72, .23, 0), S(.05, '#ff5a5a!', .11, 1.72, .23, 0), B(.24, .05, .02, '#1b1626', 0, 1.55, .23)).at(-1.35, 0, -1.6).ry(.2); s.add(box); const cup = s.prop('cup', PR.trophy(.5), [0, -.02, .06, 0, 0, 0, 1]); cup.at(0, -6, 0); const clip = s.prop('clip', G(R(.3, .4, .02, '#7a4a2f', 0, -.05, 0, .01), Q(.26, .34, '#fffdf7', 0, .16, .012), B(.12, .04, .03, '#c9ccd4', 0, .33, .01)), [0, .02, .06, -.2, 0, 0]); clip.at(0, -6, 0); const cal = s.prop('cal', texq(1.0, 1.0, (g, w, h, t) => { const c = s.ctl(t); const q = c.cue('cal'); const d = Math.min(21, Math.max(1, Math.floor(q * 24))); g.fillStyle = '#fff'; rr(g, 0, 0, w, h, 30); g.fill(); g.fillStyle = '#e0383e'; g.fillRect(0, 0, w, h * .24); block(g, 'DAY', 0, h * .03, w, h * .18, { font: 'InterX', c: '#fff' }); block(g, String(d), w * .1, h * .28, w * .8, h * .66, { font: 'Bricolage' }); }, .1, 2.3, .4, 0, { dyn: 1 })); s.mark('doorm', 1.95, -2.75, 0); s.mark('past', -.35, .55, 60); s.cams.wide = { eye: [0, 1.9, 6.0], look: [0, 1.5, -.3], fov: 42 };
    return (t, c) => { ball.rotation.y = t; lights.forEach((m, i) => { m.position.x = 3.4 * sin(t * .7 + i * 1.3); m.position.y = 2.3 + 1.2 * cos(t * .9 + i * 2.1); }); const b = abs(sin(t * 6)); sheet.position.y = .06 * b; sheet.rotation.z = .08 * sin(t * 6); ban.position.y = .06 + .08 * abs(sin(t * 6 + 1)); ban.rotation.z = .1 * sin(t * 6 + 1); box.position.y = .05 * abs(sin(t * 6 + 2)); box.rotation.y = .2 + .3 * sin(t * 3); s.P.loo.root.visible = c.on('loo') && !c.on('win'); s.P.guest.root.visible = !c.on('loo') || c.on('win'); cal.visible = c.on('cal') && !c.on('win') && c.cue('cal') < 1.5; };
  }, hold0: { theo: 'clip' },
  shots: `
1 wide push | theo:smile+hold, guest:happy+dance | #thud:.6
.@Goldman mcu theo crash | theo:smug+hold | pop:GOLDMAN SACHS RECRUITER~white~380~100 ; #spark
.@ghosted wide y-10 | theo:slide>.5/-.3+neutral, guest:cringe+shrug | #whoosh ; #wind
2 cu guest push | theo:at>.5/.3/-25+neutral+hold, guest:love+wave | #pop
3 cu theo push | theo:smile+hold+nod | #type
.@We'll cu theo | theo:flat+hold | pop:we'll be in touch~white~380~110 ; #ding
4 cu guest | guest:sad+droop | #wah ; box:Seen~white~330
5 two guest,theo | guest:at>past+sus+point>doorm, theo:at>.42/-.1/-60+neutral+hold | #thud:.6
6 cu theo push | theo:neutral+stop | pop:HIGH VOLUME~red~380~150 ; #siren:.4
.@requests cu guest shake | guest:rage+headhold | #punch
7 mcu loo push | loo:scared+plank, theo:neutral+hold | !loo ; #squeak ; #squeak@+.4
.@He#1 ins cal p2 d1.2 | - | !cal ; #count
.@Unfortunately cu theo crash | theo:sad+shrug | pop:Unfortunately...~red~380~130 ; #wrong
8 wide crash | theo:star+hold=cup+cheer, guest:flat+clap | !win ; #fanfare ; conf ; crowd:clap
.@Nobody two guest,theo | theo:smug+hold=cup+hold, guest:rage+cross | box:Feedback: none~white~330 ; #scratch
9 cu guest push | guest:sus+cross | #heart
.@You#2 cu guest | guest:focus+fist | stk:hire~780 ; #level
`.replace('crowd:clap', 'crowd:jump').replace('guest:happy+dance', 'guest:happy+wave'),
};
D2.G15 = {
  mood: 'pastel', title: 'THE GROUP CHAT\n*ZOOMED IN*', end: { mode: 'streak', who: 'noah,a', arm: ['proud', 'thumbs2'].map(x => x === 'proud' ? 'hips' : x) }, stk: { to: 30 }, music: 'lofi', look: { exp: 1.0 },
  cast: { noah: ['s1 h:quiff/sand t:puffer/navy/white l:tan f:white txt:CITADEL', 0, .1, 10, { to: 'cam', arm: 'phone2' }], a: ['s7 h:locs/black t:sweater/mint l:char', -7.2, .2, 20, { base: 'sit', seat: .5, to: 'cam', arm: 'phone' }], b: ['s2 h:bob/ginger t:sweater/lilac l:navy lash g', 7.2, .2, -20, { base: 'sit', seat: .5, to: 'cam', arm: 'phone' }] },
  set(s) {
    s.add(PR.room(5, 5, 4.6, { f: '#c9a27a', w1: '#f2c9b8', skirt: '#ffffff' }), PR.shelf(-1.95, -2.2, { seed: 9, w: .9, h: 1.7 }), PR.desk(1.35, -1.9, { w: 1.6, c: '#e8dcc8' }), PR.plant(-1.2, -2.1, { h: .7 }), PR.pic((g, w, h) => { g.fillStyle = '#2f5bff'; g.fillRect(0, 0, w, h); block(g, 'HUSTLE\nQUIETLY', w * .08, h * .1, w * .84, h * .8, { font: 'Anton', c: '#fff' }); }, .9, 1.1, -.2, 2.35, -2.42, 0, '#fff')); const lap = s.prop('lap', PR.laptop((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8ecf4'; rr(g, w * .06, h * .08, w * .88, h * .17, 40); g.fill(); block(g, 'how to get a job at Citadel', w * .1, h * .09, w * .8, h * .15, { font: 'InterM', al: 'left' }); for (let i = 0; i < 3; i++) { block(g, ['Step 1: Apply', '10 tips (you need all 10)', 'Is a gilet enough? (No)'][i], w * .08, h * (.32 + i * .16), w * .84, h * .1, { font: 'InterB', c: '#2f5bff', al: 'left' }); } block(g, 'Page 1 of 1,000', w * .3, h * .84, w * .4, h * .09, { font: 'InterM', c: '#5a6372' }); }, 1.2, .74, -1.78, -.12, { w: .62 })); s.add(lap); s.prop('page', G(B(.32, .1, .01, '#ffffff@.01', 1.2, .8, -1.86))); const tg = s.prop('tagp', G(R(.16, .24, .01, '#ffffff', 0, -.24, 0, .006), sign('£89.99', .14, .08, { d: 0, bg: '#fff', c: '#e0383e', font: 'InterX' }, 0, -.1, .008), sign('30 DAYS', .13, .05, { d: 0, bg: '#fff', font: 'InterX' }, 0, -.18, .008), rod([0, 0, 0], [.02, .12, -.02], .004, '#8a8d96'))); s.P.noah.torso.add(tg); tg.at(.27, .13, .2); const mir = G(R(1.5, 2.5, .04, '#d9a92f', 0, .15, 0, .03)); s.add(PR.room(4, 4, 4.6, { f: '#8a6b52', w1: '#7fb0a8', z0: 0 }).at(-7.2, 0, 0), R(1.5, .5, 1.9, '#f4f1ec', -7.2, 0, -.2, .08), PR.lampF(-8.4, -1.2, { c: '#ffd23f' }), PR.pic('LIFT\nTRADE\nREPEAT', .8, .9, -6.4, 2.3, -1.94, 0), PR.room(4, 4, 4.6, { f: '#b08a9a', w1: '#e8a0b0', z0: 0 }).at(7.2, 0, 0), PR.armchair(7.2, .0, { c: '#7a4fb0' }), PR.plant(8.4, -1.2, { h: 1.2 }), PR.win(6.3, 1.4, -1.94, 0, { w: 1.1, h: 1.2 })); s.cams.wide = { eye: [.3, 1.6, 4.6], look: [.05, 1.3, -.4], fov: 40 }; s.cam('selfie', [.25, 1.5, 4.0], [.2, 1.25, -.6], 38); s.prop('ret', G(R(.7, .5, .5, '#b98b62', 0, 0, 0, .02), B(.12, .51, .51, '#e8d9b0', 0, 0, 0), sign('RETURN', .5, .18, { d: 0, bg: '#fff', font: 'InterX' }, 0, .28, .256))).at(-.95, 0, .9);
    return (t, c) => { s.p.ret.visible = c.on('ret'); tg.visible = !c.on('ret'); if (s.P.noah.cloth) s.P.noah.cloth.visible = 1; tg.rotation.z = .12 * sin(t * 2.4); };
  },
  shots: `
1 cam selfie push | noah:smug+phone2 | flash:white ; #shutter
.@Citadel mcu noah | noah:proud+phone2 | pop:CITADEL GILET~white~380~130 ; #spark
.@zoomed ins tagp p2 d2.2 crash | - | pop:ZOOM ×2~yellow~380~140 ; #slideup
2 cu a push | a:sus+phone | #scratch
.@price ins tagp p0 d1.2 crash | - | pop:£89.99~red~380~200 ; #cash
3 cu b crash | b:laugh+phone | pop:30-day return~yellow~380~130 ; #ding
4 cam selfie crash | noah:smug+phone2 | #slideup ; pop:ZOOM ×8~yellow~380~140
.@laptop ins lap p8 d1.35 crash | - | #slideup ; #pop
.@how ins lap p6 d1.0 push | - | #type
.@Citadel cu b | b:shock+gasp2 | #gasp
5 ins lap p6 d.8 crash | - | pop:ZOOM ×50~yellow~380~140 ; #slideup
6 cu a crash | a:laugh+pointcam | #laugh
.@page ins page p3 d1.5 crash | - | pop:PAGE 1~red~380~200 ; #boom
7 mcu noah push | noah:sad+droop | box:Noah left the chat~white~340 ; #door
.@And cu noah | noah:focus+phone2 | stk:streak~800 ; #level
8 wide | noah:at>.1/.3/-20+smile+point>ret | !ret ; pop:Day 30~yellow~380~150 ; #tick
.@score cu noah push | noah:smug+hips | pop:SCORE: KEPT~green~380~140 ; #right
9 cu a | a:love+heart | #spark
10 cu b crash | b:sus+phone | #scratch
.@Zoom cu noah crash | noah:shock+rest | pop:ZOOM ×100~yellow~380~140 ; #slideup ; #sting
`,
};
D2.G16 = {
  mood: 'office', title: '*"WHAT\'S\nYOUR MAX?"*', ho: { size: 170 }, end: { mode: 'oa', who: 'you,guy', arm: ['headhold', 'flex'].map(x => x === 'flex' ? 'cheer' : x) }, stk: { qs: [['12 squared', ['144', '124', '142', '121'], 0], ['0.6 × 0.7', ['4.2', '0.42', '0.13', '0.042'], 1], ['9/16', ['0.5625', '0.916', '0.625', '0.59'], 0]] }, music: 'trap', look: { key: [1.1, 1.1, 1.2] },
  cast: { you: ['s2 h:curtain/chest t:tee/orange l:shorts/char f:white txt:OPTIVER b:.92', -.68, .45, 35, { to: 'guy' }], guy: ['s5 h:bald t:tee/black l:shorts/slate f:red w:1.85 b:1.22 big:.86 beard:black', .72, 0, -30, { to: 'you' }] },
  set(s) {
    s.add(PR.floor(16, 12, '#33363f'), PR.wall(16, 7, '#c8cdd6', 0, -3.4), R(8.5, 2.6, .06, '#9fc8dc', 0, .5, -3.33, .02), sign('NO PAIN NO GAMMA', 5.2, .7, { bg: '#1b1e28', c: '#ffd23f', font: 'Anton' }, 0, 4.0, -3.3)); PR.tilesOn(s.scene, 16, 12, { s: 1, c: '#2c2f38' }); s.add(...[-2.3, 2.5].map((x, k) => G(B(1.9, .08, .4, '#23252f', 0, .4, 0), B(1.9, .08, .4, '#23252f', 0, .95, 0), ...[-.9, .9].map(q => B(.08, 1.2, .4, '#3a3d48', q, 0, 0)), ...N(4, i => PR.dbell(.36, ['#e0383e', '#2f5bff', '#ffd23f', '#2f9d55'][i]).at(-.66 + i * .44, .56, .05)), ...N(4, i => PR.dbell(.36, ['#2f9d55', '#ffd23f', '#2f5bff', '#e0383e'][i]).at(-.66 + i * .44, 1.11, .05))).at(x, 0, -2.3)), G(R(.5, .1, 1.5, '#c8202f', 0, .42, 0, .04), B(.08, .42, .08, '#3a3d48', 0, 0, .5), B(.08, .42, .08, '#3a3d48', 0, 0, -.5)).at(-2.3, 0, -.6).ry(.4)); const bar = s.prop('bar', G(C(.022, .022, 2.2, '#c9ccd4', 0, 0, 0, 8).rz(PI / 2).at(1.1, 0, 0))); const plates = [[1.0, '#e0383e', .3], [.88, '#2f5bff', .3], [.76, '#ffd23f', .26], [.66, '#2f9d55', .22]].map(([x, c, r]) => { const m = G(...[-1, 1].map(q => C(r, r, .09, c, 0, 0, 0, 16).rz(PI / 2).at(q * x + .045, 0, 0))); bar.add(m); return m; }); bar.at(-.68, 0, .6); const lab = ['12²', '0.6×0.7', '9/16'].map((q, i) => { const m = sign(q, .5, .26, { bg: '#fff', font: 'Bricolage' }); s.add(m); return m; }); const sp = s.extra('s6 h:pony/black t:tee/pink l:black', 2.6, -1.4, -30, { act: 'jump' }); s.extra('s1 h:crop/blond t:tee/lime l:shorts/navy', -3.0, -1.7, 40, { act: 'lean' }); const st = PR.puff(8, .1, '#ffffff', { sc: .05, up: .5, op: .4 }).at(-.68, 1.75, .45); s.add(st); s.cams.wide = { eye: [.05, 1.75, 5.6], look: [.05, 1.4, -.2], fov: 42 };
    return (t, c) => { const lift = c.on('lift'); const n = c.n('rep'); const q = c.cue('rep'); const y = !lift ? .3 : c.on('drop') ? Math.max(.3, 1.95 - 6 * c.cue('drop') ** 2) : q >= 0 ? lerp(1.35, 1.98, sin(cl(q / .5) * PI * .5) - .0) - (q > .5 ? .6 * eio((q - .5) / .4) : 0) : 1.35; bar.visible = lift; bar.position.set(-.68, y + (lift && !c.on('drop') ? .012 * sin(t * 37) : 0), .62); bar.rotation.z = lift && !c.on('drop') ? .03 * sin(t * 5) : 0; plates.forEach((m, i) => m.visible = i < 1 + n); lab.forEach((m, i) => { m.visible = lift && n > i && !c.on('drop'); m.position.set(-.68 + (i - 1) * .52, y + .42, .7); }); st.visible = c.on('drop'); st.run(t); };
  },
  shots: `
1 mcu you push | you:smug+rest | #thud
.@man cu guy crash | guy:sus+cross | #boom
.@fridge two you,guy | you:nerv+look>guy, guy:sus+hips | #thud ; #thud@+.35 ; pop:FRIDGE~white~380~160
2 cu guy push | guy:sus+pointcam | #sting
3 cu you crash | you:sweat+shrug | pop:60 kg?~white~380~170 ; #squeak
4 cu guy | guy:flat+stop | #thud
.@Eighty cu guy crash | guy:evil+pinch | pop:80 in 8~yellow~380~230 ; #boom
5 two you,guy | you:shock+look>cam, guy:grin+hips | #riser
6 wide crash | you:focus+cheer, guy:rage+megaphone | !lift ; !rep ; pop:12²~yellow~380~260 ; #clack
7 cu you shake | you:rage+cheer | pop:144~green~380~260 ; #ding
8 cu guy crash | guy:grin+cheer | #cheer:.6
.@Point ms you | you:focus+cheer | !rep ; pop:0.6 × 0.7~yellow~380~190 ; #clack
9 cu you shake | you:rage+cheer | pop:0.42~green~380~250 ; #ding
10 low guy crash | guy:rage+pointcam | #punch
.@Nine ms you push | you:scared+cheer | !rep ; pop:9/16~yellow~380~260 ; #clack ; #heart
11 cu you quake | you:cry+cheer | pop:0.5625?!~white~380~200 ; #squeak
12 wide crash | you:cry+plank, guy:love+clap | !drop ; #boom ; #crash@+.35
.@Never cu guy | guy:proud+cross | pop:NEVER SKIP BRAIN DAY~yellow~380~110 ; #ding
`,
};
D2.G17 = {
  mood: 'office', title: 'HE TYPED\n*"EXCITED TO SHARE"*', end: { mode: 'oa', who: 'josh,prof', arm: ['typefast', 'clap'] }, music: 'quirky', vfx: { prof: 'hall' },
  cast: { josh: ['s2 h:fringe/brown t:sweater/yellow l:navy', 0, .35, 0, { base: 'sit', seat: .5, to: 'none', arm: 'type', y: .1 }], prof: ['s1 h:ring/white t:suit/brown/cream/wine l:brown wr g:gold bush', -7.5, 0, 10, { to: 'cam' }] },
  set(s) {
    for (let j = 0; j < 5; j++) s.add(B(9, .22 * (j + 1), .95, j % 2 ? '#8a6b52' : '#7d5f48', 0, -.12, -.65 - j * .95), R(8.6, .06, .36, '#c9a27a', 0, .64 + j * .22, -.32 - j * .95, .02), B(8.6, .5, .04, '#a5815c', 0, .18 + j * .22, -.18 - j * .95)); s.add(PR.floor(12, 5, '#6d5340').at(0, 0, 1.6), PR.wall(12, 8, '#d8d2c4', 0, -5.6), R(2.2, .06, .42, '#d9b48a', 0, .74, .85, .02), B(2.2, .6, .04, '#a5815c', 0, .14, 1.04)); PR.crowd(s, 5, { x0: -3.6, x1: 3.6, z0: -.72, dz: -.95, y0: .1, dy: .22, n: 8, sit: .5, seed: 551 }, randSpec); s.add(PR.laptop((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); }, 0, .8, .9, PI, { w: .4 })); const scr = s.prop('scr', PR.monitor((g, w, h, t) => { const c = s.ctl(t); g.fillStyle = '#eef2f8'; g.fillRect(0, 0, w, h); rr(g, w * .05, h * .08, w * .9, h * .84, 30); g.fillStyle = '#fff'; g.fill(); g.fillStyle = '#e9b896'; g.beginPath(); g.arc(w * .15, h * .23, h * .08, 0, TAU); g.fill(); block(g, 'Josh', w * .24, h * .15, w * .4, h * .14, { font: 'InterX', al: 'left' }); const tx = 'Optiver. Excited to share'; const n = c.on('posted') ? tx.length : Math.floor(cl(c.cue('ty') / 1.8) * tx.length); block(g, tx.slice(0, n) + (t % .6 < .3 && !c.on('posted') ? '|' : ''), w * .08, h * .34, w * .84, h * .24, { font: 'InterB', al: 'left', max: h * .12 }); rr(g, w * .64, h * .7, w * .28, h * .15, 40); g.fillStyle = c.on('posted') ? '#4be08a' : '#2f5bff'; g.fill(); block(g, c.on('posted') ? 'POSTED' : 'Post', w * .66, h * .71, w * .24, h * .13, { font: 'InterX', c: '#fff' }); if (c.on('likes')) block(g, '👍'.length ? `${Math.min(400, Math.floor(c.cue('likes') * 700))} likes` : '', w * .08, h * .7, w * .5, h * .15, { font: 'InterX', c: '#2f5bff', al: 'left' }); }, 0, -6, 0, 0, { w: 2.0, h: 1.15, stand: 0, res: 500 })); scr.at(12, 1.6, 0); s.add(scr, R(3.2, 2.4, .1, '#23252f', 12, .7, -.35, .04)); const ht = s.extra('s1 h:bun/grey t:suit/purple/white l:purple g', 17, 0, 0, { sit: .5 }), de = s.extra('s7 h:crop/black t:lab/sky l:sky', 21.4, 0, 20, {}); s.add(PR.room(4, 4, 4, { f: '#9a7a5a', w1: '#a8c0a0' }).at(17, 0, 0), PR.desk(17, .75, { c: '#7a4a2f' }), PR.trophy(.4).at(16.5, .74, .7), sign('HEADTEACHER', .9, .2, { bg: '#d9a92f' }, 17.3, .84, 1.0), PR.room(4, 4, 4, { f: '#dfe8f0', w1: '#a8e0e0' }).at(22, 0, 0), R(.7, .2, 1.4, '#4be0c0', 22.4, .5, .5, .06), R(.7, .8, .2, '#4be0c0', 22.4, .6, -.2, .06), G(S(.2, '#ffffff', -.08, .2, 0, 1), S(.2, '#ffffff', .08, .2, 0, 1), C(.05, .1, .3, '#fff', -.1, -.12, 0, 6), C(.05, .1, .3, '#fff', .1, -.12, 0, 6)).at(22.9, 2.3, -1.7)); const tears = PR.rain(10, .3, .5, .1, { ball: .03, c: '#6fc8ff', sp: 1.6 }).at(17, 1.0, .35); s.add(tears); const pat = s.extra('s4 h:mop/ginger t:sweater/lime l:navy', 22.4, .3, 0, { sit: .62 }); s.add(PR.floor(6, 6, '#8a6b52').at(-7.5, 0, 0), PR.board((g, w, h) => { block(g, 'E[X] = Σ x p(x)', w * .1, h * .2, w * .8, h * .3, { font: 'Marker', c: '#fff' }); chalk(g, 'exam hint: this', w * .2, h * .75, h * .14); }, 3.2, 1.6, -7.5, 1.2, -1.6, 0), R(.7, 1.1, .5, '#7a4a2f', -6.7, 0, .5, .03)); const ph = s.prop('ph', PR.phone((g, w, h, t) => { const c = s.ctl(t); g.fillStyle = '#101a3a'; g.fillRect(0, 0, w, h); block(g, '11:42', w * .1, h * .06, w * .8, h * .14, { font: 'InterX', c: '#fff' }); const n = c.n('al'); const L = ['Someone at Optiver viewed your profile', 'Someone at Optiver viewed your profile', 'Someone at Optiver viewed your profile', 'Hi Josh. Quick question.']; for (let i = 0; i < n; i++) { rr(g, w * .05, h * (.24 + i * .18), w * .9, h * .165, 26); g.fillStyle = i === 3 ? '#ffd23f' : '#fff'; g.fill(); block(g, L[i], w * .09, h * (.245 + i * .18), w * .82, h * .155, { font: 'InterB', al: 'left' }); } }, -12.5, 1.0, 0, { h: 1.0, res: 700 })); s.add(ph, R(2.6, 2.6, .1, '#e2702d', -12.5, .2, -.4, .05)); s.cams.wide = { eye: [0, 2.1, 6.2], look: [0, 1.55, -.6], fov: 42 }; s.cam('head', [17.3, 1.6, 4.2], [17, 1.35, 0], 34); s.cam('dent', [21.9, 1.7, 4.6], [21.95, 1.4, 0], 36); s.cam('prof', [-7.2, 1.7, 5.2], [-7.4, 1.45, 0], 36);
    return (t, c) => { tears.run(t); ht.b.position.y += .02 * sin(t * 20); };
  },
  shots: `
1 wide push | josh:smile+type+down | !ty@Josh ; #type
.@Optiver ins scr p2 d1.05 crash | - | #type
.@And cu josh crash | josh:shock+rest | !posted ; #pop ; #sting
.@He wide | josh:scared+headhold | #heart
2 ins scr p2 d1.0 | - | !likes ; #count
.@His cam head crash | - | #wah
.@dentist cam dent crash | - | #ding
3 cam prof push | prof:neutral+rest | #tick
.@stops cu prof | prof:grin+present | #scratch
4 cu prof crash | prof:laugh+cheer | #fanfare
.@Optiver's cu josh | josh:shock+look>cam | pop:NEWEST TRADER~yellow~380~130 ; crowd:josh ; #boom
5 wide crash | josh:shock+stand | crowd:jump ; #cheer ; cnt:0~300~people clapping~.6
.@He mcu josh | josh:blush+bow | crowd:jump ; #cheer
.@Why cu josh | josh:cringe+facepalm | #badum
6 mcu josh | josh:sit=.5+smug+rest | #buzz ; #buzz@+.35 ; crowd:still
.@Someone ins ph p2 d.8 crash | - | !al ; #msg
7 ins ph p2 d.72 y10 | - | !al ; #buzz
.@again#2 xcu josh crash | josh:scared+tremble+look>cam | !al ; #buzz
8 ins ph p2 d.66 push | - | !al ; #sting
9 cu josh crash | josh:sit=.5+scared+type | pop:6 WEEKS~red~380~190 ; #boom
.@finish mcu josh push | josh:focus+typefast | stk:oa~780 ; #type
`.replace('josh:blush+bow', 'josh:blush+plank'),
};
D2.G18 = {
  mood: 'day', title: 'THE DOG GOT\n*THE INTERVIEW*', end: { mode: 'streak', who: 'you,w', arm: ['shrug', 'write'] }, stk: { to: 20 }, music: 'doc',
  cast: { you: ['s2 h:mop/sand t:sweater/orange l:navy f:white', -.62, .1, 25, { to: 'w' }], w: ['s4 h:long/black t:suit/navy/white l:navy lash ear:gold', 7.7, .25, -30, { to: 'you' }] },
  set(s) {
    s.add(PR.floor(40, 24, '#7fbf6a'), B(40, .02, 1.6, '#d9c49a', 0, 0, .3), ...N(9, i => PR.tree(-8 + i * 2.4 + (i % 2) * .6, -4.2 - (i % 3) * 1.1, { h: 2.6 + (i % 3) * .5, c: ['#4f9a4a', '#6fb04a', '#3f8a5a'][i % 3] })), PR.bench(-1.9, -.8, { w: 1.5, ry: .2 }), PR.post(2.0, -1.0, { on: 0 }), G(C(1.5, 1.5, .1, '#6fb8d9', 0, 0, 0, 24)).at(1.2, .01, -2.6), PR.duck().at(1.0, .1, -2.4), PR.duck('#ffffff').at(1.7, .1, -2.7), ...N(4, i => PR.cloud(-5 + i * 3.4, 5.2 + (i % 2) * .7, -9, .9)), PR.tree(6.4, -2.6, { h: 3 }), PR.tree(9.2, -2.2, { h: 2.6 }), PR.bench(8.8, -.9, { w: 1.4 })); const mk = () => { const d = PR.dog({ c: '#d9a066', c2: '#f4e6d0', flop: 1 }); const b = G(poly([[-.17, .06], [.17, .06], [0, -.2]], .03, '#e2702d', 0, .36, .27), sign('OPTIVER', .22, .055, { d: 0, bg: '#e2702d', c: '#fff', font: 'InterX' }, 0, .37, .305), T(.13, .03, '#e2702d', 0, .42, .16, 12).rx(PI / 2 - .3)); d.add(b); return d; }; const dog = s.prop('dog', mk()); dog.at(.45, 0, .55).ry(-.3); dog.sc(1.35); const st = [['s1 h:crop/grey t:suit/slate/white/red l:slate hat:bowler/black', 1.35, .1, -50], ['s6 h:pony/black t:tee/lime l:shorts/navy', 1.75, .8, -80], ['s3 h:curly/chest t:shirt/pink l:tan', -1.6, .9, 70]].map(([p, x, z, y]) => s.extra(p, x, z, y, { act: 'lean' })); const ch = s.prop('ch', PR.chart({ up: 1, label: '' }) && texq(1.5, .95, PR.chart({ up: 1, seed: 8 }), 1.5, 2.45, -.3, 0, { dyn: 1 })); const card = s.prop('card', PR.paper('text', { t: 'OPTIVER\nRecruiting', max: .3 }, 0, 0, 0, .34, .22), [0, .04, .05, 0, 0, 0, 1]); card.at(0, -6, 0); s.prop('note', G(R(.2, .28, .015, '#fffdf7', 0, -.02, 0, .004)), [0, .05, .05, -.4, 0, 0]).at(0, -6, 0); s.mark('u2', 6.75, .25, 45); s.mark('d2', 6.55, .9, 60); s.mark('sitm', 6.75, .25, 45); s.cams.wide = { eye: [0, 1.6, 6.0], look: [.1, 1.15, 0], fov: 42 }; s.cam('w2', [7.2, 1.65, 5.6], [7.2, 1.15, .2], 40);
    return (t, c) => { dog.tail.rotation.z = .7 * sin(t * 16); const b = c.cue('bark'); dog.head && (dog.head.rotation.x = b >= 0 && b < .22 ? -.4 * sin(b / .22 * PI) : .05 * sin(t * 2)); dog.position.y = b >= 0 && b < .22 ? .07 * sin(b / .22 * PI) : 0; if (c.on('two')) { dog.position.x = 7.15; dog.position.z = 1.0; dog.rotation.y = .5; } st.forEach(e => e.visible = c.on('crowd') && !c.on('two')); ch.visible = c.on('chart') && !c.on('two'); };
  },
  shots: `
1 ins dog p10 d1.3 push | you:proud+hips | #bark ; !bark
.@bandana ins dog p6 d.95 crash | - | pop:OPTIVER BANDANA~orange~380~110 ; #spark
.@strangers wide | you:sus+shrug | !crowd ; #tick ; crowd:lean
2 ins dog p6 d1.15 crash | - | !bark ; pop:BUY~green~380~260 ; #bark
.@Two ins dog p6 d1.05 y10 | - | !bark ; !bark@barks ; pop:SELL~red~380~260 ; #bark ; #bark@barks
.@He's wide y-8 | you:wow+rest | !chart ; cnt:0~9~~.5~+~% ; #count ; crowd:jump
3 cam w2 crash | you:at>u2+sus, w:smile+hold=card+offer | !two ; #tick
.@card cu w | w:happy+hold=card+show | #ding
4 cu w push | w:happy+present+look>dog | #tick
.@first ins dog p8 d1.15 | - | pop:FIRST ROUND~yellow~380~150 ; #bark ; !bark
5 cu you crash | you:rage+chest | #punch ; pop:I'M ALSO APPLYING~white~380~120
6 cu w push | w:sus+tilt+look>you | #scratch
7 cam w2 | you:sit=.16+smile+desk, w:sus+hold=note+write | #thud ; #squeak
.@She cu w | w:flat+write | #scrib
8 ins dog p8 d1.1 push | - | stk:streak~700 ; #level ; #bark@day ; !bark@day
.@What cu you crash | you:sad+shrug | pop:YOU: ?~red~380~200 ; #wah
9 two you,w | you:focus+fist, w:neutral+cross | #bark ; !bark
`.replace('you:rage+chest', 'you:rage+heart'),
};
wear(D2, {
  G03: { zac: { torso: [() => fband('CITADEL')] } },
  G06: { finn: { torso: [() => fband('SIG')], head: [() => fbobble('SIG')] } },
});
export default D2;
