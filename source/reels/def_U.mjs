import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const max0 = x => Math.max(0, x);
D2.U01 = {
  mood: 'tube', title: 'SAME GUY. SAME TEST.\n*TWO TUBES.*', end: { mode: 'oa', who: 'you', arm: ['thumbs'] }, stk: { per: .8 }, music: 'tense*1.05', vfx: { ann: 'tannoy' }, look: { sky: [.62, .62, .7] },
  cast: { you: ['s6 h:crop/black t:hoodie/yellow l:navy pack:royal', -.75, .55, 20, { to: 'cam' }], tw: ['s6 h:crop/black t:hoodie/yellow l:navy pack:royal', 60.7, .1, 0, { to: 'cam', seat: .46, base: 'sit' }] },
  set(s) {
    s.add(PR.floor(14, 3.4, '#8a8f98').at(0, 0, .7), B(14, .02, .14, '#ffd23f', 0, .005, -.75), B(14, .6, 4, '#2a2d36', 0, -.7, -3), PR.wall(14, 4.6, '#e8ecf0', 0, -4.6), B(14, .5, .05, '#2f5bff', 0, 2.9, -4.5), sign('GET PRACTISING', 1.8, .42, { bg: '#ffd23f', c: '#1b1626', font: 'InterX' }, .55, 3.4, -.95), rod([.55, 3.6, -.95], [.55, 5, -.95], .03, '#5a5f6e')); const tr = G(R(7, 2.5, 1.4, '#e8ecf2', 0, 0, 0, .12), B(7.02, .5, 1.42, '#e0383e', 0, .1, 0), ...N(4, i => Q(.9, .8, '#fff3c0!', -2.6 + i * 1.75 + (i > 1 ? .3 : 0), 1.7, .72)), stkLogo(1.3, -1.9, 1.0, .72, 0, { bg: '#2f5bff' }), stkLogo(1.3, 2.1, 1.0, .72, 0, { bg: '#2f5bff' }), Q(1.24, 1.9, '#2a2d36', .1, 1.15, .715)); const d1 = B(.6, 1.9, .05, '#c9ced8', -.2, .2, .74), d2 = B(.6, 1.9, .05, '#c9ced8', .4, .2, .74); tr.add(d1, d2); s.add(tr); s.prop('door', G(B(1.2, 1.9, .02, '#ffffff@.01', .1, .2, -1.9))); s.add(s.p.door);
    s.add(PR.room(7, 6, 3.6, { f: '#6b5a7a', w1: '#4a4a78', skirt: '#33335a' }).at(20, 0, 0), G(R(1.5, .35, 2.3, '#5a3a2a', 0, 0, 0, .05), R(1.4, .22, 2.2, '#f4f1ec', 0, .35, 0, .07), R(.7, .16, .4, '#ffffff', 0, .56, -.8, .07), R(1.5, 1.0, .1, '#5a3a2a', 0, 0, -1.15, .04)).at(20, 0, -.4), PR.win(21.9, 1.2, -2.9, 0, { w: 1.2, h: 1.2 })); const duv = s.prop('duv', R(1.55, .3, 1.55, '#e0383e', 0, 0, 0, .12)).at(20, .62, .05); s.add(duv);
    s.add(PR.floor(4, 8, '#5a5f78').at(40, 0, 0), PR.wall(4, 3, '#c9d2de', 40, -2.6), ...[-1, 1].flatMap(q => [B(.1, 3, 8, '#e0383e', 40 + q * 1.95, 0, 0), B(.12, .8, 3.4, '#1b1f2e', 40 + q * 1.92, 1.3, -.4), ...N(3, i => R(.5, .5, .55, ['#2f4a9a', '#3a5ab0'][i % 2], 40 + q * 1.5, .0, -1.7 + i * .62, .06))]), ...[-1, 1].map(q => rod([40 + q * .75, 0, -.6], [40 + q * .75, 2.8, -.6], .025, '#ffd23f')), PR.tubeL ? PR.tubeL(40, 2.75, -.3, 2.4) : null, stkPoster('NOTHING\nTO LOOK AT?\nPRACTISE.', 1.5, 1.1, 40, 2.5, -2.52)); s.prop('ph', PR.phone('oa', 0, 0, 0, { h: .3, o: { per: .8 } }), [0, -.04, .07, -.4, 0, 0]).at(0, -9, 0);
    s.add(PR.floor(10, 7, '#3a4070').at(60, 0, 0), PR.wall(5, 4.6, '#5a2a3a', 57.5, -2.4), PR.wall(5, 4.6, '#2a5a4a', 62.5, -2.4), B(.06, 4.6, 5, '#ffffff', 60, 0, -.2), PR.desk(59.3, .6, { w: 1.1, c: '#f4f1ec' }), PR.desk(60.7, .6, { w: 1.1, c: '#f4f1ec' }), ...[59.3, 60.7].map((x, i) => PR.monitor('oa', x, 2.05, -.6, 0, { w: 1.15, h: .85, stand: 0, o: { per: i ? .7 : 9, nohead: 1 } })), PR.digi(() => '10:00', .7, .3, 60, 3.6, -2.2, 0, {})); s.mark('gap', -.05, -.55, 180); s.mark('bed', 20, .25, 0, .74); s.mark('gp2', .1, -.95, 0, .0); s.mark('car', 40, .2, 0); s.mark('t1', 59.3, .0, 0); s.cam('bed', [20.2, 2.9, 4.4], [20, .95, -.2], 42); s.cam('car', [40, 1.7, 5.2], [40, 1.5, 0], 42); s.cam('sp', [60, 1.9, 6.0], [60, 1.75, -.3], 42); s.cams.wide = { eye: [0, 1.7, 5.9], look: [0, 1.6, -1], fov: 42 };
    return (t, c) => { const q = c.cue('shut'); const o = q >= 0 ? cl(q / .35) : 0; const op = c.on('open_') ? 1 : 0; const k = c.on('catch') ? 0 : o; d1.position.x = -.2 - .55 * (1 - k); d2.position.x = .4 + .55 * (1 - k); const g = c.cue('go'); tr.position.set(g >= 0 ? -g * g * 3 : 0, 0, -1.65 - .1); const sl = c.on('dep') ? c.cue('dep') : -1; if (sl >= 0) tr.position.x = sl * sl * 2; duv.visible = true; s.cams.car.eye[0] = 40 + .015 * sin(t * 11); };
  },
  shots: `
1 wide | you:happy+walk | #train:.6 ; #beep2
2 cu you push | you:sleep+rub | #tick
.@Same#2 cu you | you:tired+phone | #tick ; pop:TEST: 10:00~yellow~380~170@test
.@Watch ins door d1.4 crash | you:shock | !shut ; #slide ; #thud
3 wide crash | you:sad+at>gap+turn>20+droop | !shut ; !go ; #train ; #wah
.@back cam bed crash | you:at>bed+sleep+lie | #snore ; #thud
4 wide crash | you:at>gp2+stand+happy+bothup | !catch ; #slide ; #ding
.@nothing cam car | you:at>car+stand+bored+look>left | #train:.5
.@ten cam car crash | you:happy+hold=ph+look>down | #ding ; #ding@practice
5 cam bed crash | you:at>bed+sleep+lie | box:Tuesday~white~330 ; #snore ; #bell@Wednesday ; box:Wednesday~white~330@Wednesday
.@Ten cam car crash | you:at>car+stand+smile+hold=ph | #ding ; pop:10 MINUTES~green~380~170
.@Bed#2 cam bed crash | you:at>bed+sleep+lie | #snore
.@Ten#2 cam car crash | you:at>car+stand+proud+hold=ph | #ding ; #cash
6 cam sp crash | you:at>t1+sit=.46+nerv+rest, tw:happy+rest | #clock ; #bell
7 cu you crash | you:shock+headhold | #flatline:.5 ; #wrong
8 cu tw crash | tw:smile+stretch | #ding
9 cu you crash | you:at>car+stand+smug+wave | #spark ; #fanfare
10 cam sp static | you:at>t1+sit=.46+spiral+headhold, tw:proud+typefast | #tick ; #ding@time
11 wide | you:at>-.75/.55/20+stand+happy+wave, tw:at>60/-9 | !dep ; #beep2 ; #train
`,
};
D2.U02 = {
  mood: 'libr', title: 'THE *QUIETEST*\n1V1 EVER', end: { mode: '1v1', who: 'you,lib', arm: ['proud', 'stop2'].map((x, i) => i ? x : 'crossed') }, stk: { s: [10, 9], names: ['You', 'Mate'], game: 'Sequences', title: 'You won. Quietly.' }, music: 'spy*.85',
  cast: { you: ['s1 h:fringe/red t:turtle/forest l:navy g lash', -.75, -.1, 35, { to: 'm', seat: .46, base: 'sit' }], m: ['s4 h:quiff/black t:tee/orange l:navy', .75, -.1, -35, { to: 'you', seat: .46, base: 'sit' }], lib: ['s2 h:bun/grey t:sweater/purple/white l:char g wr', 0, -1.95, 0, { to: 'm' }] },
  set(s) {
    s.add(PR.room(10, 8, 4.8, { f: '#6b4a34', w1: '#4a3528', skirt: '#33241a' }), ...[-3.0, -1.75, 1.75, 3.0].map((x, i) => PR.shelf(x, -3.0, { w: 1.15, h: 3.4, n: 7, c: '#5a3a26', seed: i })), sign('SILENCE', 1.6, .42, { bg: '#1b1626', c: '#ffd98a', font: 'Serif' }, 0, 3.9, -3.4), stkLogo(1.0, 0, 3.2, -3.4, 0, { bg: '#2f5bff', glow: 1 }), PR.table(2.4, .85, .74, '#8a5a34', { x: 0, z: .55 }), R(1.5, 1.0, .5, '#5a3a26', 0, 0, -1.45, .03), G(C(.06, .09, .04, '#d9a92f', 0, 0, 0, 12), S(.05, '#d9a92f', 0, .06, 0, 1)).at(.4, 1.0, -1.4), ...[-.55, .55].map(x => G(C(.02, .02, .3, '#d9a92f', 0, 0, 0, 8), C(.11, .16, .1, '#2f7d3e!', 0, .3, 0, 12)).at(x, .74, .35))); const pap = s.prop('seq', lab(s, c => c.on('q3') ? '1, 4, 9, 16, 25, ?' : c.on('q2') ? '2, 6, 18, 54, ?' : '3, 5, 9, 17, ?', 1.9, .5, 0, 2.75, .2, 0, { c: '#1b1626' })); s.add(pap); const sc = [-1, 1].map(q => { const m = lab(s, c => c.on('nine') ? (c.on('ten') && q < 0 ? '10' : '9') : c.on('q2') ? '1' : c.on('pt') && q < 0 ? '1' : '0', .4, .36, q * .85, 2.05, -.4, 0, { bg: q < 0 ? '#2f5bff' : '#e0383e', c: '#fff' }); s.add(m); return m; }); const db = s.prop('db', PR.digi(t => { const c = s.ctl(t); const q = c.cue('loud'); return q >= 0 ? (q < 1.6 ? '112 dB' : '12 dB') : '12 dB'; }, 1.0, .36, 0, 1.32, .98, 0, {})); db.position.set(0, .22, .99); s.add(db); s.add(PR.phone('seq', -.5, .76, .7, { h: .3, rx: -1.1, o: { nohead: 1 } }), PR.phone('seq', .5, .76, .7, { h: .3, rx: -1.1, o: { nohead: 1 } })); const bk = N(10, i => { const m = R(.14, .4, .3, ['#b5283a', '#24346b', '#e3a12e', '#2f7d3e'][i % 4], 0, 0, 0, .01); s.add(m); return m; }); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.65, -.6], fov: 42 };
    return (t, c) => { s.now = t; pap.visible = vis(c, 'sq', 'nosq'); sc.forEach(m => m.visible = c.on('bd')); const q = c.cue('loud'); bk.forEach((m, i) => { m.visible = q >= 0 && q < 2.4; const y = 3 - max0(q - i * .05) ** 2 * 4; m.position.set(-2.2 + i * .5, Math.max(.05, y), -1.9 + (i % 3) * .5); m.rotation.z = q * (3 + i % 4); }); };
  },
  shots: `
1 wide push | you:sus+hold+finger, m:grin+rest, lib:write+look>down | #clock:.6 ; !bd
.@one two you,m crash | you:evil+rub, m:smug+pinch | #tick ; !sq
.@noise cu lib crash | lib:angry+stop2 | !nosq ; #shush ; #sting:.4
2 ins seq d.75 crash | you:think+chin, m:think+count | !sq ; #tick ; #tick@five ; #tick@nine ; #tick@seventeen
3 cu you crash | you:sus+finger | !nosq ; pop:33~white~380~260 ; #ding:.4
4 cu lib | lib:sus+look>left | !pt ; #tick ; stamp:LEGAL~green~600@Legal
5 ins seq d.75 crash | m:think+chin | !sq ; !q2 ; #tick ; #tick@six ; #tick@eighteen
6 cu m | m:smug+finger | !nosq ; pop:162~white~380~250 ; #ding:.4
7 cu lib crash | lib:angry+look>up+hips | #tick ; #sting@up
8 wide crash | you:sweat+pray, m:sweat+pray | !nine ; #clock ; #heart
.@Last ins seq d.75 | you:focus+chin, m:focus+chin | !sq ; !q3 ; #tick@one ; #tick@four ; #tick@nine#2 ; #tick@sixteen
9 cu m crash | m:rage+bothup | !nosq ; !loud ; #boom ; pop:36!!!~red~380~260 ; #crash
10 wide crash | you:shock+ears, m:shock+gasp2, lib:rage+hips | #flatline ; #thud
11 cu lib crash | lib:rage+pointcam | stamp:OUT~red~600 ; #gavel
12 cu m | m:cry+shrug | #squeak
13 cu lib | lib:flat+cross+nod | #tick
.@loud cu lib crash | lib:angry+finger | #thud
14 cu you crash | you:star+gasp | !ten ; #tick ; #ding:.4
.@best cu you push | you:proud+bothup | #cheer:.12 ; conf
.@can't wide | you:blush+finger, lib:look>left+sus, m:at>0/-9 | #shush
`.replace(/\+hold\+finger/g, '+cross').replace(/\+finger/g, '+pinch').replace('lib:write+look>down', 'lib:flat+write'),
};
D2.U03 = {
  mood: 'warm', title: 'THE LOSER\n*PAYS THE BILL*', end: { mode: 'market', who: 'she,he', arm: ['thumbs', 'heart'] }, stk: { q: 'People in this restaurant', b: 48, k: 54 }, music: 'bossa', look: { key: [1.3, 1.0, .8] },
  cast: { she: ['s5 h:locs/black t:dress/teal/gold lash ear:gold lips:red', -.72, .05, 55, { to: 'he', seat: .46, base: 'sit' }], he: ['s1 h:side/brown t:suit/navy/white/pink l:navy', .72, .05, -55, { to: 'she', seat: .46, base: 'sit' }], wa: ['s2 h:slick/black t:vest/black/white l:black mo:black', 9, -.7, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.room(11, 8, 4.4, { f: '#7a3a3a', w1: '#a5483a', skirt: '#4a2020' }), sign('LA SPREAD', 2.2, .55, { bg: '#2a1015', c: '#ffcf4a', font: 'Pacifico', glow: 1 }, 0, 3.6, -3.4), stkLogo(1.1, 2.3, 2.6, -3.4, 0, { bg: '#2f5bff' }), PR.table(.95, .95, .74, '#ffffff', { r: 1, x: 0, z: .35 }), PR.chair(-.78, -.02, { c: '#4a2a20', ry: 1.0 }), PR.chair(.78, -.02, { c: '#4a2a20', ry: -1.0 }), PR.plate(.16).at(-.25, .74, .4), PR.plate(.16).at(.27, .74, .4), G(C(.03, .03, .1, '#c98a5a', 0, 0, 0, 6), S(.05, '#e0383e', 0, .17, 0, 1)).at(.12, .74, .1), ...[-1.4, 1.4].map(x => PR.pend(x, 4.4, -.8, { c: '#ffcf4a' })), ...N(5, i => PR.bottle(-2.6 + i * .16, 1.3, -3.1, '#2f7d3e', .4)), R(1.1, 1.3, .4, '#4a2a20', -2.3, 0, -3.1, .03)); const cn = candle(.24, '#fff3d0').at(-.05, .74, .25); s.add(cn); const tb = [[-2.0, -1.6], [0, -2.1], [2.0, -1.6]]; tb.forEach(p => s.add(PR.table(.8, .8, .74, '#ffffff', { r: 1, x: p[0], z: p[1] }))); const ex = ['s2 h:long/blond t:dress/pink lash', 's6 h:buzz/black t:shirt/mint l:navy', 's4 h:bob/black t:sweater/gold l:navy lash', 's1 h:curly/red t:tee/royal l:navy', 's7 h:afro/black t:shirt/white l:navy', 's2 h:quiff/brown t:tee/lime l:navy'].map((q, i) => s.extra(q, tb[Math.floor(i / 2)][0] + (i % 2 ? .5 : -.5), tb[Math.floor(i / 2)][1] - .1, i % 2 ? -60 : 60, { sit: .46, act: 'talk' })); const ph = s.prop('ph', PR.phone('market', 0, 0, 0, { h: .36, o: { q: 'People in this restaurant', b: 40, k: 60 } })); ph.rotation.x = -1.2; s.add(ph); const mk = [0, 1].map(j => { const m = lab(s, c => j ? '40 / 60' : '48 / 54', .85, .36, j ? .6 : -.6, 2.45, .2, 0, { bg: j ? '#e0383e' : '#2f5bff', c: '#fff' }); s.add(m); return m; }); const num = s.prop('num', lab(s, () => '51', .9, .6, 0, 3.0, .2, 0, { bg: '#1f9d55', c: '#fff' })); s.add(num); s.prop('bill', G(R(.26, .5, .01, '#fffdf7', 0, -.25, 0, .01), ...N(5, i => B(.18, .02, .005, '#8a90a8', 0, .14 - i * .06, .008)), B(.18, .04, .005, '#e0383e', 0, -.2, .008)), [0, .1, .06, 0, 0, 0]).at(0, -6, 0); const wch = s.prop('wch', PR.chair(0, 0, { c: '#4a2a20' })); s.add(wch); const bx = N(13, i => { const m = G(C(.16, .16, .03, '#fff', 0, 0, 0, 14), ...N(4, j => S(.05, '#ffd23f', cos(j * PI / 2) * .23, .02, sin(j * PI / 2) * .23, 0))); m.at(-.9 + (i % 5) * .45, 3.35 - Math.floor(i / 5) * .5, .1); m.rotation.x = PI / 2; s.add(m); return m; }); s.prop('bx', G(B(2.3, 1.5, .02, '#ffffff@.01', 0, 2.1, .05))); s.add(s.p.bx); s.cams.wide = { eye: [0, 1.75, 5.5], look: [0, 1.55, -.2], fov: 42 };
    return (t, c) => { s.now = t; cn.f.flick && cn.f.flick(t); const q = c.cue('sl'); const k = q < 0 ? 0 : eo(q / .5); ph.position.set(lerp(-.3, .12, k), .77, .62); ph.rotation.z = k * .3; mk[1].visible = vis(c, 'm1', 'nom'); mk[0].visible = vis(c, 'm2', 'nom'); num.visible = vis(c, 'num', 'nonum'); wch.visible = c.on('wch'); wch.position.set(0, 0, -.72); bx.forEach((m, i) => m.visible = vis(c, 'bx', 'nobx') && c.cue('bx') > i * .07); };
  },
  shots: `
1 wide push | she:smile+talk, he:happy+laugh | #tick
.@Then two she,he crash | she:evil+give, he:sus+look>down | !sl ; #slide ; #sting
2 cu she crash | she:smug+pinch | #ding ; pop:LOSER PAYS~yellow~380~160@Loser ; #cash@Loser
3 cu he | he:sad+shrug | #squeak
4 cu she push | she:evil+chin | #clock
5 cu he crash | he:nerv+count | !m1 ; #tick
.@sixty wide | he:proud+hips, she:flat | #tick
6 cu she crash | she:smug+dust | !m2 ; #sting
.@fifty wide crash | she:proud+cross, he:shock+gasp2 | #boom
7 wide | she:smile, he:sweat, wa:at>1.9/-.7/-60+walk>0/-.72/0~1+smile | #tick ; #slide@pulls ; !wch@pulls
8 cu wa crash | wa:proud+pointup | !num ; #fanfare ; #tick@seated
9 cu he crash | he:shock+headhold | !nonum ; !nom ; #boom
10 ins bx d.95 crash | she:proud+fingers | !bx ; #count ; #ding@four
.@How cu she push | she:love+chin | !nobx ; #heart
11 cu he | he:nerv+pinch | #tick
12 cu she crash | she:smug+pointup | pop:2?~yellow~380~280 ; #ding
13 cu he | he:love+heart | #heart
14 wide push | he:happy+show+hold=bill, she:laugh+clap, wa:happy+clap | #cash
.@He's cu he | he:love+hug+hold=bill | conf ; #cheer:.4
`,
};
D2.U04 = { place: 'OA PRACTICE|OPTIVER',
  mood: 'warm', title: 'NEVER 1V1 YOUR NAN\n*AT MEMORY*', end: { mode: '1v1', who: 'nan,you', arm: ['wave', 'headhold'] }, stk: { s: [14, 8], names: ['Nan', 'You'], game: 'Memory', title: 'Nan wins' }, music: 'quirky*.95',
  cast: { nan: ['s2 h:curly/white t:sweater/lilac/white l:purple g wr f:pink', .6, -.35, -15, { to: 'you', seat: .5, base: 'sit' }], you: ['s2 h:crop/brown t:hoodie/green l:navy', -.95, .45, 45, { to: 'nan' }] },
  set(s) {
    s.add(PR.room(9, 7, 3.9, { f: '#a5603a', w1: '#f0c8b0', skirt: '#fff3e0' }), G(...N(8, i => B(.03, 3.9, .02, '#e0a890', -4 + i * 1.15, 0, -3.42))), PR.armchair ? PR.armchair(.6, -.5, { c: '#8a3a5a', ry: -.2 }) : PR.sofa(.6, -.5, { w: 1.2, c: '#8a3a5a' }), C(1.6, 1.6, .02, '#d98a5a', 0, .005, .4, 26), C(1.2, 1.2, .022, '#f4e0c0', 0, .006, .4, 26), PR.lampF ? PR.lampF(1.9, -1.2) : null, G(R(1.6, .9, .4, '#f4ead8', 0, 0, 0, .03), R(.8, .65, .1, '#2a1a15', 0, 0, .18, .02), B(1.8, .08, .5, '#e0c8a0', 0, .92, 0)).at(-1.6, 0, -3.1), ...N(3, i => PR.pic((g, w, h) => { g.fillStyle = ['#bfe0f0', '#f9d0d8', '#d8f0c0'][i]; g.fillRect(0, 0, w, h); g.fillStyle = '#e9b896'; rr(g, w * .3, h * .3, w * .4, h * .4, 6); g.fill(); block(g, ['KEVIN', 'STEVE', 'BRENDA'][i], w * .05, h * .74, w * .9, h * .2, { font: 'InterX', c: '#1b1626' }); }, .48, .58, -2.2 + i * .62, 2.2 + (i % 2) * .15, -3.4)), stkLogo(1.1, 1.2, 3.1, -3.4, 0, { bg: '#2f5bff' })); const cat = PR.cat('#d98a3a').at(-1.35, 0, 1.15).ry(.7); cat && s.add(cat); const nd = s.prop('nd', G(...[-1, 1].map(q => rod([q * .12, 0, 0], [q * -.04, .16, .1], .008, '#c9ccd4')), R(.2, .12, .02, '#e0383e', 0, -.08, .02, .01)), [0, .04, .1, 0, 0, 0]).at(0, -6, 0); const D_ = '483 172 905 641 38'.replace(/ /g, ''); const tiles = N(14, i => { const m = G(R(.26, .32, .03, ['#ffffff', '#ffe08a', '#bfe0ff', '#c8f0c0', '#ffd0dc'][Math.floor(i / 3)], 0, -.16, 0, .03), texq(.22, .26, (g, w, h) => block(g, D_[i], 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, 0, .02, 0, { cut: true })); s.add(m); return m; }); const scarf = N(9, i => { const m = G(R(.36, .34, .04, ['#e0383e', '#ffd23f', '#2f5bff'][i % 3], 0, 0, 0, .01), B(.36, .03, .045, '#ffffff', 0, .15, 0)); s.add(m); return m; }); s.prop('nums', G(B(2.3, .8, .02, '#ffffff@.01', 0, 2.3, .5))); s.add(s.p.nums); s.cams.wide = { eye: [0, 1.85, 6.0], look: [-.05, 1.5, -.3], fov: 42 };
    return (t, c) => { const n = !vis(c, 'nm', 'nonm') ? 0 : c.on('d14') ? 14 : c.on('d12') ? 12 : c.on('d11') ? 11 : c.on('d10') ? 10 : c.on('d9') ? 9 : c.on('d8') ? 8 : c.on('d7') ? 7 : 6; const g3 = c.on('chunk'); tiles.forEach((m, i) => { m.visible = i < n; if (g3) { const gr = Math.floor(i / 3), k = i % 3; m.position.set((gr < 3 ? -.95 + gr * .95 : -.5 + (gr - 3) * 1.0) + (k - 1) * .27, gr < 3 ? 2.85 : 2.4, .5); } else { const row = Math.floor(i / 7), cn = Math.min(7, n - row * 7); m.position.set((i % 7 - (cn - 1) / 2) * .29, 2.85 - row * .42, .5); } }); const L = Math.min(9, 1 + n * .6); scarf.forEach((m, i) => { m.visible = i < L; const x = .62 - .05 * i; if (i < 2) m.at(.35, .62 - i * .3, .28 + i * .12); else { m.at(.3 - (i - 2) * .32, .06, .75 + .1 * sin(i)); m.rotation.x = -PI / 2; m.rotation.z = PI / 2 + .1 * sin(i * 2); } }); };
  }, hold0: { nan: 'nd' },
  shots: `
1 cu nan push | nan:smile+hold | #clock:.5
.@nan#1 wide crash | nan:evil+hold, you:smug+hips | #sting ; #ding@memory
2 cu nan crash | nan:think+hold+tilt | #tick ; #tick@Karen ; #bark@dog
3 cu you | you:flat+talk | #scratch
4 cu nan crash | nan:happy+hold | #ding
5 wide crash | you:focus+chin, nan:smile+hold | !nm ; #count
.@Seven ins nums d.66 crash | you:focus+count, nan:happy+hold | !d7 ; #tick ; !d8@Eight ; #tick@Eight
.@You're cu you crash | you:sweat+headhold | !nonm ; #heart
6 cu nan crash | nan:closed+hold | #scrib ; #badum
7 wide crash | you:ko+faint, nan:happy+hold | !nm ; !d9 ; #thud ; #wrong
.@Nan ins nums d.66 crash | nan:happy+hold | !d10@Ten ; #ding@Ten ; !d11@Eleven ; #ding@Eleven ; !d12@Twelve ; #fanfare@Twelve
8 cu you crash | you:shock+headhold | !nonm ; #boom
9 cu nan push | nan:smile+hold | #tick
.@threes ins nums d.66 crash | nan:proud+hold | !nm ; !chunk ; #zap ; #ding
10 wide crash | you:wow+clap, nan:proud+hold | !d14 ; #count ; #ding
11 cu nan crash | nan:laugh+wave | !nonm ; #laugh:.4
12 ins nums d.7 | you:think+chin | !nm ; pop:CHUNKING~green~560~150 ; #ding
.@Ask cu nan crash | nan:evil+hold | !nonm ; #sting
13 wide crash | - | list:ONLINE TESTS~Optiver: memory~IMC: memory~Nan: memory^4.6 ; #ding ; #tick@Practise
14 wide push | - | conf ; #ding
`.replace('you:ko+faint', 'you:ko+droop').replace(/\+hold(?=[ ,+])/g, '+write'),
};
D2.U05 = {
  mood: 'day', title: 'TWO MATES.\n*ONE CV.*', end: { mode: 'cv', who: 'a,b', arm: ['thumbs', 'thumbs'] }, stk: { from: 31, to: 86 }, music: 'chip*.9',
  cast: { a: ['s1 h:curtain/brown t:sweater/grey/white l:navy g', -.62, -.05, 25, { to: 'b', seat: .46, base: 'sit' }], b: ['s1 h:curtain/brown t:sweater/grey/white l:navy g', .62, -.05, -25, { to: 'a', seat: .46, base: 'sit' }] },
  set(s) {
    s.add(PR.room(10, 8, 3.9, { f: '#5a7a9a', w1: '#dfe8c8', skirt: '#8a9a6a' }), sign('COMPUTER ROOM 2', 2.0, .3, { bg: '#2f7d3e', c: '#fff', font: 'InterX' }, 0, 3.55, -3.4), stkPoster('NO TWO CVS\nSHOULD\nMATCH.', 1.0, 1.25, -2.4, 3.0, -3.4), stkLogo(1.2, 2.3, 2.9, -3.4, 0, { bg: '#2f5bff' }), PR.table(2.7, .7, .74, '#d8c8a8', { x: 0, z: .6 }), ...N(4, i => PR.table(1.2, .6, .74, '#d8c8a8', { x: -2.4 + (i % 2) * 4.8, z: -.9 - Math.floor(i / 2) * 1.2 })), ...N(4, i => PR.monitor((g, w, h) => { g.fillStyle = '#5fb0ff'; g.fillRect(0, 0, w, h); }, -2.4 + (i % 2) * 4.8, .74, -.9 - Math.floor(i / 2) * 1.2, 0, { w: .55 }))); const sheet = (x) => { const m = G(R(.98, 1.32, .03, '#ffffff', 0, 0, 0, .02), texq(.9, 1.24, (g, w, h, t) => { const c = s.ctl(s.now || 0); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const nw = c.on('new_'); block(g, 'CURRICULUM VITAE', w * .05, h * .03, w * .9, h * .08, { font: 'Serif', c: '#1b1626' }); const L = nw ? (x > 0 ? ['Fixed 40 bikes', 'Sold 38', 'Kept 2', '£1,140 raised'] : ['Ran the chess club', '9 members → 31', 'Built a maths bot', '212 users']) : ['Results-driven team player', 'Delivering value', 'Fast-paced environment', 'Exploring new challenges']; const n = nw ? 4 : c.on('l4') ? 4 : c.on('l3') ? 3 : c.on('l2') ? 2 : 1; L.slice(0, n).forEach((q, i) => { g.fillStyle = nw ? '#d8f5e2' : '#fff0b0'; g.fillRect(w * .05, h * (.17 + i * .2), w * .9, h * .16); block(g, q, w * .07, h * (.18 + i * .2), w * .86, h * .14, { font: 'InterX', c: '#1b1626' }); }); }, 0, .66, .02, 0, { res: 420, dyn: 1 })); m.at(x, 1.72, .15); s.add(m); return m; }; const sh = [sheet(-.53), sheet(.53)]; s.prop('shs', G(B(2.1, 1.35, .02, '#ffffff@.01', 0, 1.72, .15))); s.add(s.p.shs); const mon = s.prop('mon', PR.monitor((g, w, h) => { const t = s.now || 0, c = s.ctl(t); const nw = c.on('new_'); const q = nw ? c.cue('mon2') : c.cue('mon'); for (const j of [0, 1]) { g.save(); g.beginPath(); g.rect(j * w / 2, 0, w / 2 - 3, h); g.clip(); g.translate(j * w / 2, 0); U.screen(g, w / 2 - 3, h, 'cv', max0(q - (nw ? 0 : j * .9)), { from: nw ? 31 : 0, to: nw ? 86 : 31 }); g.restore(); } }, 0, 2.05, .1, 0, { w: 2.0, h: 1.45, stand: 0, res: 520 })); s.add(mon); const bi = c => G(...[-1, 1].map(q => T(.27, .035, '#1b1626', q * .42, .3, 0, 18)), tube([[-.42, .3, 0], [-.1, .68, 0], [.3, .68, 0], [.42, .3, 0]], .025, c), tube([[-.1, .68, 0], [0, .3, 0], [.3, .68, 0]], .025, c), rod([0, .3, 0], [-.42, .3, 0], .025, c), B(.2, .05, .1, '#1b1626', -.12, .76, 0), rod([.28, .7, 0], [.3, .9, 0], .02, c), rod([.3, .9, -.18], [.3, .9, .18], .02, '#1b1626')); s.add(PR.floor(12, 9, '#c9b48a').at(20, 0, 0), PR.wall(12, 4.4, '#8a5a3a', 20, -3), sign('BIKES', 1.6, .55, { bg: '#ffd23f', font: 'Anton' }, 20, 3.4, -2.9)); const bk = N(12, i => { const m = bi(['#e0383e', '#2f5bff', '#1f9d55', '#ff8a3a', '#a55ad0'][i % 5]); m.at(18.9 + (i % 3) * 1.1, Math.floor(i / 6) * 1.1, -2.2 + (Math.floor(i / 3) % 2) * .7); s.add(m); return m; }); const kp = [0, 1].map(i => { const m = bi(['#e0383e', '#2f5bff'][i]); m.at(19.4 + i * 1.25, 0, 1.05); s.add(m); return m; }); s.mark('bb', 20, .3, 0); s.cam('bk', [20, 1.8, 6.0], [20, 1.4, -.4], 42); s.cams.wide = { eye: [0, 1.75, 5.8], look: [0, 1.5, -.2], fov: 42 };
    return (t, c) => { s.now = t; sh.forEach((m, i) => { m.visible = vis(c, 'sh', 'nosh'); const q = c.cue('del'); m.rotation.z = q >= 0 && !c.on('new_') ? q * 3 * (i ? 1 : -1) : 0; m.position.y = 1.72 - (q >= 0 && !c.on('new_') ? q * q * 5 : 0); }); mon.visible = vis(c, 'mon', 'nomon') || vis(c, 'mon2', 'nomon'); const s_ = c.cue('sold'); bk.forEach((m, i) => m.visible = c.on('bikes') && !(s_ > i * .06)); };
  },
  shots: `
1 wide push | a:happy+typefast, b:happy+typefast | #type
.@Let's two a,b crash | a:smug+show, b:smug+show | !sh ; #paper
2 cu a crash | a:proud+present | !nosh ; pop:TEAM PLAYER~yellow~380~150 ; #ding
3 cu b crash | b:sus+look>left | #scratch
4 ins shs d.74 crash | a:nerv+present, b:shock | !sh ; !l2 ; #ding
5 cu b | b:shock+gasp2 | !nosh ; #tick
6 ins shs d.74 crash | a:shock, b:shock | !sh ; !l2 ; !l3 ; #tick ; #tick@font ; #tick@hobbies ; !l4@exploring ; #ding@exploring
7 cu a crash | a:sus+chin | !nosh ; #sting
8 cu b crash | b:sus+chin | #sting
9 ins mon d.72 crash | a:nerv, b:nerv | !mon ; #count ; #wrong@Thirty ; #wrong@thirty
10 wide crash | a:rage+throwit, b:rage+throwit | !nomon ; !sh ; !del ; #whoosh ; #paper
.@write two a,b | a:focus+typefast, b:focus+typefast | !nosh ; #type
11 cam bk crash | b:at>bb+stand+proud+present | !bikes ; #ding ; #cash@Sold ; !sold@Sold ; #ding@Kept
12 ins mon d.72 crash | b:at>.62/-.05/-25+sit=.46 | !new_ ; !mon2 ; #fanfare
13 wide push | a:happy+cheer, b:happy+cheer | !nomon ; conf ; #cheer
`,
};
D2.U06 = {
  mood: 'neon', title: 'THE CHICKEN SHOP\n*RATED HIS CV*', end: { mode: 'cv', who: 'boss,you', arm: ['cross', 'show'] }, stk: { from: 22, to: 83 }, music: 'lofi*1.05', look: { key: [.95, .82, .74], sky: [.5, .46, .56] }, hold0: { you: 'cv' },
  cast: { you: ['s8 h:mop/black t:hoodie/royal l:grey pack:black', -.75, .75, 35, { to: 'boss' }], mate: ['s7 h:braids/black t:puffer/purple l:black lash ear:gold', .95, .85, -35, { to: 'you' }], boss: ['s4 h:buzz/black t:apron/white/red l:black hat:cap/red beard:black w:1.25', 0, -1.15, 0, { to: 'you' }] },
  set(s) {
    s.add(PR.room(8, 6, 4.2, { f: '#d8d8e0', w1: '#f4f1ec', skirt: '#e0383e' }), PR.tilesOn ? null : null, R(4.2, 1.05, .6, '#e0383e', 0, 0, -.45, .03), B(4.3, .06, .7, '#f4f1ec', 0, 1.05, -.45), G(R(1.2, .5, .5, '#c9ccd4', 0, 0, 0, .03), Q(1.05, .36, '#ffb04a!', 0, .26, .26), ...N(5, i => S(.09, '#b56a2a', -.4 + i * .2, .16, .28, 1))).at(1.35, 1.11, -.55), sign('CLUCKONOMICS', 3.0, .5, { bg: '#c8202f', c: '#ffd23f', font: 'Anton', glow: 1 }, 0, 3.75, -2.85), ...N(3, i => PR.pic((g, w, h) => { g.fillStyle = '#1b1626'; g.fillRect(0, 0, w, h); block(g, ['2 WINGS\n£2.50', 'BURGER\n£3.99', 'CV RATING\nFREE'][i], w * .06, h * .1, w * .88, h * .8, { font: 'InterX', c: i === 2 ? '#4be08a' : '#ffd23f' }); }, .9, .6, -1.15 + i * 1.15, 3.0, -2.85)), stkLogo(1.4, -1.2, .75, -.14, 0, { bg: '#2f5bff', glow: 1 }), ...N(3, i => PR.bottle(-1.6 + i * .13, 1.11, -.3, ['#e0383e', '#ffd23f', '#f4f1ec'][i], .26))); const q_ = mob(s, 1, { x0: -2.6, x1: 2.6, z0: -.0 + 1.9, n: 4, yaw: 180, seed: 71 }); q_.forEach((e, i) => { e.position.set([-2.0, -1.55, 1.75, 2.15][i], 0, [.3, 1.3, .3, 1.3][i]); }); s.prop('cv', G(R(.3, .4, .01, '#ffffff', 0, -.2, 0, .01), ...N(6, i => B(.22, .015, .004, '#8a90a8', 0, .12 - i * .05, .008))), [0, .08, .06, 0, 0, 0]).at(0, -6, 0); const big = s.prop('big', lab(s, c => c.on('b3') ? '400 orders a night. 1 burnt in March.' : c.on('b2') ? '"Fluent in Excel"' : '"Passionate about customer service"', 1.9, .62, 0, 2.55, -.1, 0, {})); s.add(big); const nk = s.prop('nk', G(R(1.1, 1.1, .03, '#fff8ec', 0, -.55, 0, .02), texq(.98, .98, (g, w, h) => { block(g, '1,140 MEALS\nOUT ON TIME\n0 COMPLAINTS*', w * .06, h * .12, w * .88, h * .6, { font: 'Marker', c: '#1b1626' }); block(g, '*one, about the music', w * .1, h * .8, w * .8, h * .1, { font: 'Marker', c: '#8a5a3a' }); }, 0, 0, .02, 0, { cut: true }), S(.12, '#c8202f', .35, -.38, .02, 1).sc(1, 1, .15))).at(0, 1.9, .4); s.add(nk); const mon = s.prop('mon', PR.monitor((g, w, h) => U.screen(g, w, h, 'cv', max0(s.ctl(s.now || 0).cue('mon')), { from: 22, to: 83 }), 0, 1.75, .3, 0, { w: 1.1, h: 1.45, stand: 0 })); s.add(mon); s.prop('wing', G(S(.08, '#b56a2a', 0, 0, 0, 1).sc(1.4, 1, .8), rod([.08, 0, 0], [.2, .02, 0], .018, '#f4ead2')), [0, .02, .06, 0, 0, 0]).at(0, -6, 0); const fc = G(R(.3, .4, .01, '#ffffff', 0, -.2, 0, .01), ...N(6, i => B(.22, .015, .004, '#8a90a8', 0, .12 - i * .05, .008))); s.add(fc); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.65, -.6], fov: 42 };
    return (t, c) => { s.now = t; big.visible = vis(c, 'big', 'nobig'); nk.visible = vis(c, 'nk', 'nonk'); mon.visible = vis(c, 'mon', 'nomon'); const q = c.cue('fall'); fc.visible = q >= 0 && !c.on('up'); const k = cl(max0(q) / .7); fc.position.set(lerp(-.7, -.2, k), 1.12 + (1 - k) * .7, lerp(.6, -.3, k)); fc.rotation.set(-PI / 2 * k, 0, (1 - k) * 4); };
  },
  shots: `
1 wide push | you:tired+droop, mate:tired+phone, boss:flat+wipe | #buzz:.4 ; box:2:00 a.m.~white~330
.@falls wide crash | you:shock+gasp2+drop, boss:sus+look>down | !fall ; #paper ; #thud
2 cu boss crash | boss:sus+show+hold=cv | !up ; #scratch
.@Passionate cu boss crash | boss:flat+read+hold=cv | pop:"PASSIONATE"~yellow~380~140 ; #badum
3 cu boss | boss:flat+look>left | #clock
.@queue wide crash | boss:sus+look>right, you:nerv, mate:smug+cross | #cough
4 cu boss crash | boss:angry+pointcam | #thud
.@please cu you | you:cringe+facepalm | #wah
5 cu mate | mate:laugh+shrug | #ding
6 ins big d1 crash | boss:sus+read+hold=cv | !big ; !b2 ; #tick
.@country cu boss crash | boss:angry+no+shrug | !nobig ; #badum
7 cu you | you:pout+hips | #tick
8 cu boss push | boss:proud+cross | #sting ; pop:400~yellow~380~270
.@burnt cu boss crash | boss:sad+look>down+heart | #fire:.4 ; #church:.4
.@don't cu boss crash | boss:rage+stop | #thud
9 wide crash | you:star+gasp, mate:shock+gasp2, boss:proud+dust | !big ; !b3 ; #fanfare
.@sauce cu you | you:happy+eat+hold=wing | !nobig ; #chew
10 cu you crash | you:focus+write | #scrib
.@napkin ins nk d.95 crash | - | !nk ; #paper
.@napkin#2 ins mon d1 crash | - | !nonk ; !mon ; #count ; #ding@eighty
11 wide push | boss:proud+thumbs, you:happy+bothup, mate:happy+clap | !nomon ; #cash
.@Lose cu boss crash | boss:flat+pointcam | #thud
`.replace(' ; #cough', '').replace('| #cough', '| #tick'),
};
export default D2;
