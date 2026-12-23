import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {};
D2.C01 = {
  mood: 'nightin', title: 'INSIDE\n*GOLDMAN SACHS*', end: { mode: 'streak', who: 'you,md', arm: ['pray', 'thumbs2'] }, music: 'heist*1.1', look: { key: [1.25, 1.05, .8], sky: [.42, .42, .54], maxsh: 9 },
  cast: { you: ['s4 h:mop/black t:shirt/white tie:red l:navy lan:orange/INTERN', -1.45, .2, 0, { to: 'cam' }], man: ['s1 h:ring/grey t:vest/slate/white/navy l:char wr bags g', .55, 0, 0, { base: 'sit', seat: .48, arm: 'type', to: 'cam' }], a1: ['s5 h:quiff/black t:shirt/sky tie:navy l:navy', .1, .3, 60, { y: 3.2, to: 'a2' }], a2: ['s2 h:pony/blond t:shirt/pink l:char lash', 1.25, .3, -60, { y: 3.2, to: 'a1' }], tired: ['s7 h:buzz/black t:shirt/white tie:wine l:navy bags', .3, .3, 0, { y: 6.4, x: 'tired' }], boss3: ['s8 h:slick/brown t:suit/char/white/gold l:char', 1.4, .1, -40, { y: 6.4, to: 'tired' }], w1: ['s3 h:curtain/black t:sweater/olive l:brown', .25, .4, 30, { y: 9.6, to: 'w2' }], w2: ['s6 h:bob/black t:sweater/wine l:char lash', -.35, .3, 40, { y: 9.6, to: 'printer' }], md: ['s1 h:slick/white t:suit/navy/white/gold l:navy wr', .7, -.3, 0, { y: 12.8, base: 'sit', seat: .5, to: 'cam', arm: 'steeple' }] },
  set(s) {
    const cols = ['#c9a878', '#7f9fb8', '#8a7fb0', '#7a4a4a', '#c8a14a']; for (let i = 0; i < 5; i++) { const y = i * 3.2; s.add(B(5, .2, 3.4, '#3a3f55', 0, y - .2, -.3), B(5, 3.0, .1, cols[i], 0, y, -2, { cast: false }), B(.12, 3.2, 3.4, '#4a5070', 2.5, y - .2, -.3), B(.1, 3.0, 3.2, '#4a5070', -.92, y, -.3, { cast: false }), PR.tubeL(.9, y + 2.75, -.4, 1.6), sign(String(i + 1), .34, .34, { bg: '#1b2340', c: '#ffd23f', font: 'InterX' }, 2.15, y + 2.5, -1.9)); } s.add(B(5, .4, 3.4, '#2a2f45', 0, 15.8, -.3), sign('GOLDMAN SACHS', 3.2, .42, { bg: '#1b2a4a', c: '#f2d9a0', font: 'Serif' }, .5, 16.5, .5), B(.1, 16, 3.4, '#4a5070', -2.5, -.2, -.3));
    const lift = s.prop('lift', G(B(1.4, .08, 1.6, '#8a8d96', 0, -.06, 0), B(1.4, .08, 1.6, '#8a8d96', 0, 2.5, 0), B(1.4, 2.5, .06, '#c9ccd4', 0, 0, -.8), B(.05, 2.5, 1.6, '#c9ccd4', .68, 0, 0), S(.09, '#ffe9b0!', 0, 2.42, .1, 1), C(.015, .015, 14, '#333', 0, 2.58, 0, 4))); s.add(lift);
    s.add(PR.desk(.55, .5, { w: 1.5, ry: PI, c: '#8a5a34' }), PR.swivel(.55, -.05), PR.plant(2.0, -1.2, { seed: 3, h: 1.1 })); const lg = s.prop('logo', texq(1.7, 1.0, (g, w, h, t) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const q = s.ctl(t).k('px', .15); g.strokeStyle = '#ff5ad1'; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(w * .5, 0); g.lineTo(w * .5, h); g.stroke(); g.setLineDash([]); g.fillStyle = '#6fa0dc'; g.fillRect(w * .32 - q * w * .012, h * .22, w * .36, h * .36); block(g, 'LOGO', w * .34 - q * w * .012, h * .28, w * .32, h * .24, { font: 'Serif', c: '#fff' }); block(g, `x: ${412 - Math.round(q * 2)} px`, w * .05, h * .74, w * .9, h * .18, { font: 'Mono' }); }, .75, 1.95, -1.93, 0, { dyn: 1, glow: 1 })); s.add(B(1.8, 1.1, .05, '#1b1e28', .75, 1.4, -1.97));
    PR.crowd(s, 1, { x0: -.5, x1: 2.1, z0: -.9, n: 6, y0: 3.2, seed: 12, act: 'jump' }, randSpec); const big = [['10', '#2f5bff', -.05], ['10.5', '#e0383e', 1.45]].map(([l, c, x]) => { const m = sign(l, .75, .5, { bg: c, c: '#fff', font: 'Serif' }, x, 5.35, .5); s.add(m); return m; }); s.add(PR.clock(1.0, 8.6, -1.9, { r: .3, h: 11, m: 0 }), PR.table(1.5, .6, .74, '#6b5a8a', { x: 1.0, z: -.9, y: 6.4 }), PR.monitor(PR.sheetTex({}), .8, 7.14, -.9, 0, { dyn: 0 }), PR.monitor(PR.chart({}), 1.45, 7.14, -.9, 0, {})); const pr = s.prop('printer', G(R(.95, .95, .7, '#d9dde6', 0, 0, 0, .05), R(1.0, .28, .75, '#4d5564', 0, .95, 0, .05), B(.7, .04, .4, '#f4f1ec', 0, .72, .5), S(.05, '#ff3a3a!', -.34, 1.14, .38, 1), S(.05, '#ff3a3a!', .34, 1.14, .38, 1), B(.6, .08, .02, '#ff3a3a!', 0, 1.02, .39))).at(1.7, 9.6, -.9); s.add(pr); const jam = N(9, i => { const p = PR.paper('lines', { seed: i }); s.add(p); return p; }); s.add(PR.desk(.7, .4, { w: 2.0, ry: PI, c: '#5b3522', y: 12.8 }), PR.armchair(.7, -.4, { c: '#5b2a24', y: 12.8 }), PR.win(.1, 13.7, -1.93, 0, { w: 1.2, h: 1.5, night: 1, city: 1 }), PR.win(1.6, 13.7, -1.93, 0, { w: 1.2, h: 1.5, night: 1, city: 1 }), PR.trophy(.35).at(1.45, 13.54, .4)); const dk = s.prop('deck', PR.paper('text', { t: '3 WEEKS\nOF WORK', bg: '#dbe6ff', c: '#24346b', max: .2 }, 0, 0, 0, .5, .36), [0, .04, .06, 0, 0, 0, 1]); dk.at(0, -5, 0);
    [0, 1, 2, 3, 4].forEach(i => { s.mark('f' + (i + 1), -1.45, .2, 0, i * 3.2); s.cam('fl' + (i + 1), [.55, i * 3.2 + 1.7, 6.2], [.55, i * 3.2 + 1.45, 0], 32); s.cam('l' + (i + 1), [-.45, i * 3.2 + 1.8, 9.2], [-.45, i * 3.2 + 1.5, 0], 36); }); s.cams.wide = { eye: [0, 8.4, 27], look: [0, 8.2, 0], fov: 40 }; s.pre = (t) => { lift.position.set(-1.72, s.P.you.root.position.y, .1); };
    return (t, c) => { lift.position.set(-1.72, s.P.you.root.position.y, .1); big.forEach((m, i) => { m.rotation.z = .12 * sin(t * 9 + i * 2); m.position.y = 5.35 + .12 * abs(sin(t * 8 + i)); }); jam.forEach((p, i) => { const q = (c.cue('jam') * .7 + i / 9) % 1; p.visible = c.on('jam'); p.position.set(1.7 + (q - .2) * -1.6 * (i % 2 ? 1 : .6), 10.4 + 1.1 * sin(q * PI), -.3 + q * 1.4); p.rotation.set(q * 8, i, q * 5); }); pr.position.x = 1.7 + (c.on('jam') ? .02 * sin(t * 60) : 0); };
  },
  shots: `
1 wide push d.75 | you:nerv | #lift
.@Get cam l1 crash | you:nerv+wave, man:tired | #lift
2 cam fl1 push | man:focus+type | #click
.@two ins logo p2 d1.1 crash | - | !px ; #click ; pop:2 px~yellow~1010~150
.@He cu man push | man:tired+type+look>cam | box:Started: 2019~white~330 ; #clock
3 cam l2 crash | you:at>f1+walk>f2~.01 | #lift
.@Forty cam fl2 push | a1:rage+jab, a2:rage+jab | #scratch
.@Ten cu a1 crash | a1:rage+fist | pop:10~blue~380~220 ; #punch
.@ten#2 cu a2 crash | a2:rage+flail | pop:10.5~red~380~220 ; #punch
4 cam l3 crash | you:at>f3+worry | #lift
.@Someone cam fl3 | boss3:grin+talk, tired:neutral+look>boss3 | bub:boss3~Quick turn? ; #sting
.@Someone#2 cam fl3 d.9 | tired:ko+faint, boss3:shock+gasp2 | #slide ; #thud@+.5
5 cam l4 crash | you:at>f4+scared | #lift ; tint:red~.1
.@printer ins printer p6 d1.4 push | - | !jam ; #glitch ; tint:red~.1
.@Nobody two w2,w1 | w1:scared+hug, w2:scared+reach | #heart ; tint:red~.1
6 cam l5 crash | you:at>f5+wow | #lift
.@managing cu md push | md:proud+steeple | #boom
.@He mcu md | md:focus+read+hold=deck | #paper
.@one xcu md snap | md:neutral+read | cnt:0~1~second~.3 ; #tick
7 cu md push | md:happy+drop+thumbs | #ding
.@blue cu md | md:smile+tilt+give | pop:blue?~blue~380~190
8 ins deck p2 d1.5 crash | md:smile+show+hold=deck | #scratch
.@Back cam l1 crash | you:at>f1/~0+cry+headhold, man:tired+type | #slide
9 cu you push | you:sad+droop | cnt:100~1~in 100, at best~.8 ; note:Goldman interns, 2026: under 1% got in (Fortune) ; #count
.@So cam l1 | you:beg+look>cam | #lift
`.replace('you:at>f1+walk>f2~.01', 'you:at>f2').replace('you:at>f1/~0+cry', 'you:at>f1+cry').replace('you:beg+look>cam', 'you:sad+beg+look>cam'),
};
D2.C02 = {
  place: 'INSIDE|GOLDMAN SACHS',
  mood: 'office', title: 'DAY 3 AT GOLDMAN.\n*REPLY ALL.*', end: { mode: 'streak', who: 'you,guy', arm: ['facepalm', 'shrug'] }, music: 'funk*.9', stk: { from: 3, to: 28 },
  cast: { you: ['s2 h:parted/chest t:shirt/sky tie:navy l:navy lan:royal/NEW', -.45, .2, 0, { base: 'sit', seat: .48, arm: 'type', to: 'cam' }], guy: ['s7 h:afro/dark t:shirt/lilac l:char g:square', .85, .2, 0, { base: 'sit', seat: .48, arm: 'type', to: 'you', x: 'bored' }], md: ['s1 h:slick/grey t:suit/char/white/red l:char wr bush w:1.1', .4, -1.6, 0, { y: 0, to: 'you' }] },
  set(s) {
    s.add(PR.room(9, 8, 5, { f: '#7f8796', w1: '#cdd6e2', skirt: '#9aa5b5', left: 0, right: 0 }), sign('GOLDMAN SACHS', 2.2, .34, { bg: '#1b2a4a', c: '#f2d9a0', font: 'Serif' }, .2, 3.7, -3.9), PR.win(-2.4, 1.0, -3.92, 0, { w: 1.6, h: 1.8, city: 1 }), PR.win(2.7, 1.0, -3.92, 0, { w: 1.6, h: 1.8, city: 1 }), PR.table(3.0, .7, .74, '#dfe4ec', { x: .2, z: .75 }), PR.table(1.4, .8, .74, '#c2cad6', { x: .4, z: -1.6 }), PR.swivel(-.45, .15), PR.swivel(.85, .15)); PR.crowd(s, 2, { x0: -2.6, x1: 2.9, z0: -1.1, dz: -1.1, dy: 0, n: 6, sit: .48, seed: 71, act: 'write', skip: (x) => x > -.5 && x < 1.3 }, randSpec);
    const scr = s.prop('scr', PR.laptop((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e9edff'; g.fillRect(0, 0, w, h * .2); block(g, 'To: EVERYONE (11,000)', w * .04, h * .03, w * .9, h * .14, { font: 'InterB', c: '#c8202f', al: 'left' }); block(g, 'This place is run by clowns.', w * .06, h * .3, w * .88, h * .34, { font: 'InterM' }); g.fillStyle = '#2f5bff'; g.fillRect(w * .06, h * .74, w * .34, h * .17); block(g, 'SENT', w * .06, h * .75, w * .34, h * .15, { font: 'InterB', c: '#fff' }); }, -.45, .74, .72, PI, { w: .5, dyn: 0 })); s.add(scr); const big = s.prop('big', PR.monitor((g, w, h, q) => { g.fillStyle = '#0e1330'; g.fillRect(0, 0, w, h); block(g, 'REPLY ALL', w * .05, h * .08, w * .9, h * .3, { font: 'InterX', c: '#ff5a5a' }); block(g, 'This place is run by clowns.', w * .05, h * .46, w * .9, h * .4, { font: 'InterB', c: '#fff' }); }, .2, 1.9, -3.85, 0, { w: 2.4, h: 1.3, stand: 0 })); s.add(big); const sh = N(3, i => { const g = G(...N(9, k => B(1.7, .19, .06, k % 2 ? '#8f96a3' : '#a3aab8', 0, -k * .2, 0))); g.x = [-2.4, 2.7, .2][i]; if (i < 2) s.add(g); return g; }); const red = S(.14, '#ff2a2a!', 1.6, 4.4, -3.6, 1); s.add(red);
    const rep = s.prop('rep', PR.paper('text', { t: 'PROJECT\nCLOWN\n60 pages', max: .2, font: 'InterX', c: '#c8202f' }, 0, 0, 0, .5, .64), [0, .16, .06, 0, 0, 0, 1]); rep.at(0, -5, 0); const pg = s.prop('pg', texq(.56, .7, (g, w, h) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'PRIME SUSPECT', w * .05, h * .03, w * .9, h * .12, { font: 'InterX', c: '#c8202f' }); g.fillStyle = '#dfe4ec'; g.fillRect(w * .15, h * .17, w * .7, h * .6); g.fillStyle = '#7fb4e6'; g.fillRect(w * .27, h * .66, w * .46, h * .11); g.fillStyle = '#e9b896'; rr(g, w * .27, h * .3, w * .46, h * .36, 26); g.fill(); g.fillStyle = '#6b3a22'; rr(g, w * .25, h * .24, w * .5, h * .12, 16); g.fill(); g.fillStyle = '#1b1626'; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(w * (.5 + q * .1), h * .46, w * .035, h * .04, 0, 0, TAU); g.fill(); } g.fillRect(w * .43, h * .57, w * .14, h * .014); g.save(); g.translate(w * .83, h * .87); g.rotate(-.28); g.fillStyle = '#24346b'; g.fillRect(-w * .13, -h * .045, w * .26, h * .09); block(g, 'LOGO', -w * .12, -h * .04, w * .24, h * .08, { font: 'Serif', c: '#fff' }); g.restore(); block(g, 'p. 42', w * .05, h * .84, w * .3, h * .08, { font: 'InterB' }); }, 0, 0, 0, 0, { res: 900 }), [0, .16, .06, 0, 0, 0, 1]); pg.at(0, -5, 0); const nose = S(.055, '#ff2a3a', 0, 0, 0, 1); s.P.md.head.add(nose); nose.at(0, -.01, .25); s.mark('desk', .4, -1.5, 0, .74); s.mark('floor', .35, 1.5, 200); s.cams.wide = { eye: [.2, 2.2, 6.8], look: [.2, 1.6, -.5], fov: 42 };
    return (t, c) => { sh.forEach((g, i) => { if (i > 1) return; const k = c.k('lock', .35, ei); g.visible = c.on('lock'); g.position.set(g.x, lerp(4.7, 2.75, k), -3.8); }); red.visible = c.on('lock') && t % .5 < .25; big.visible = c.on('sent'); nose.visible = c.on('nose') && !c.on('nonose'); };
  },
  shots: `
1 cu you push | you:proud+type | #type
.@just ins scr p10 d1.25 crash | - | !sent ; #click ; pop:REPLY ALL~red~400~170 ; #boom
2 ins scr p8 d1.05 | you:shock | #heart
.@clowns cu you crash | you:shock+gasp2 | #scratch
.@Eleven wide | crowd:cam, guy:shock+look>you, you:scared+surrender | cnt:0~11000~people~.7 ; #count ; #msg@thousand
3 cu you | you:sweat+shrug | bub:you~I was hacked? ; #squeak
.@Now wide shake | crowd:gasp, you:scared+headhold | !lock ; #alarm ; #vault ; tint:red~.12
4 low md push | md:at>desk+angry+hips | #thud ; crowd:md
5 cu md crash | md:rage+jab | !nose ; #quack
6 two you,guy | you:scared, guy:bored+look>cam | !nonose
7 cu guy push | guy:flat+shrug | #badum
8 mcu md | md:focus+pointup, you:nerv | #drop
.@Project ins rep p4 d1.2 crash | md:evil+show+hold=rep | #stamp
.@Due cu md | md:evil+drop+pointcam | pop:DUE MONDAY~red~360~140 ; #thud
9 cu you crash | you:shock+rest | #sting
.@finding two you,guy | you:sweat+look>cam, guy:laugh+pointL | #laugh
10 mcu you push | you:tired+typefast | #type ; box:Sat 02:14~white~330
.@Page ins pg p2 d1.12 crash | you:scared+show+hold=pg | #boom
.@face cu you | you:nerv+drop | #heart
11 mcu md | md:at>floor+turn>10+neutral+read+hold=pg | #paper
.@He#1 cu md push | md:sus+read+hold=pg | #heart
.@looks xcu you | you:scared+tremble+stand+look>md | #riser
12 cu md | md:sus+drop+shrug | #scratch
13 cu you | you:wow+look>cam | pop:+2 px~yellow~380~160 ; #click
.@promoted wide | you:laugh+cheer, crowd:jump, md:happy+clap, guy:shock | conf ; #cheer ; pop:PROMOTED~green~380~170
14 two you,guy | you:proud+hips+sit=.48, guy:sus+cross | #tick
`,
};
D2.C03 = {
  mood: 'nightin', title: '3AM. ONE PENNY\n*MISSING.*', look: { exp: 1.3, sky: [.42, .42, .58] }, end: { mode: 'puzzle', who: 'cleaner', arm: 'hips', x: 'smug' }, stk: { q: 'Total is out by 1p. First check?', a: ['A typed-in cell', 'The font', 'The intern'], ok: 0 }, music: 'tense*1.1',
  cast: { b1: ['s2 h:side/brown t:shirt/white tie:navy l:navy bags', -.7, .1, 20, { to: 'scr' }], b2: ['s5 h:bun/black t:shirt/lilac l:char lash bags', .35, .15, -10, { to: 'scr' }], sleeper: ['s8 h:wild/ginger t:shirt/sky tie:red l:brown bags', 1.85, -1.48, 0, { base: 'sit', seat: .46, x: 'sleep', arm: 'sleepdesk', nolook: 1 }], partner: ['s1 h:slick/grey t:pj/wine/pink l:wine f:tan wr', 6, 1.0, -90, { to: 'b1' }], cleaner: ['s3 h:bun/grey t:apron/mint/white l:navy hat:visor/sky lash', -6, 1.1, 90, { to: 'cam' }] },
  set(s) {
    s.add(PR.room(8, 6.5, 4.6, { f: '#3f4a5e', w1: '#55617a', skirt: '#2f384a' }), ...[-2.4, 0, 2.4].map(x => PR.win(x, 1.3, -3.17, 0, { w: 1.7, h: 1.9, night: 1, city: 1, f: '#2f384a' })), PR.table(2.6, .8, .74, '#8a6a4a', { x: -.2, z: .75 }), PR.table(1.6, .8, .74, '#8a6a4a', { x: 2.1, z: -1.0 }), PR.clock(-3.0, 3.4, -3.15, { r: .3, h: 3, m: 0 }), PR.pend(-.2, 3.1, .6, { c: '#e3a12e' }), ...N(5, i => PR.cup(-1.35 + i * .13, .74, .95 + (i % 2) * .1, {})));
    const scr = s.prop('scr', PR.monitor(PR.sheetTex({ hot: [5, 2], hotT: '£0.01', seed: 9 }), -.2, .74, .55, 0, { w: .95, h: .62, dyn: 0 })); s.add(scr); const det = s.prop('det', G(rod([0, .1, 0], [0, -1.0, .35], .018, '#3a3d48'), C(.2, .2, .03, '#ff8a1f', 0, -1.06, .37, 14), R(.1, .1, .14, '#23252f', 0, .02, .02, .02)), [0, 0, 0, -.3, 0, 0]); det.at(0, -6, 0); const dog = s.prop('dog', PR.dog({ c: '#8a5a34', c2: '#e8d3b0', flop: 1, col: '#c8202f' })); const cell = s.prop('cell', texq(1.5, .9, (g, w, h) => { PR.sheetTex({ rows: 5, cols: 3, hot: [3, 1], hotT: '4,217.01', seed: 9 })(g, w, h); g.strokeStyle = '#c21f2a'; g.lineWidth = 9; g.beginPath(); g.ellipse(w * .5, h * .82, w * .22, h * .13, 0, 0, TAU); g.stroke(); block(g, 'typed by: PARTNER', w * .56, h * .12, w * .42, h * .12, { font: 'Hand', c: '#c21f2a' }); }, -.2, 1.6, .9, 0, { glow: 1, res: 600 })); const penny = s.prop('penny', PR.coin(.3, '1p', '1p', '#c87a3a')).at(-.2, 2.35, .4); const zz = N(3, i => sign('Z', .2, .2, { bg: '#55617a', c: '#fff', d: 0 }, 0, 0, 0)); s.add(zz); s.cams.wide = { eye: [.1, 2.0, 6.6], look: [.1, 1.4, -.3], fov: 42 }; s.mark('p', 1.35, .95, -60); s.mark('c', -.9, 1.25, 150); s.mark('throne', -.2, -.1, 0);
    return (t, c) => { penny.visible = c.on('penny') && c.cue('penny') < 2.2; penny.rotation.y = t * 3; cell.visible = c.on('cell'); dog.visible = c.on('dog'); const q = c.cue('dog'); const k = cl(q / .9); dog.position.set(lerp(-3.4, .9, k), 0, 1.75 - .2 * k); dog.scale.setScalar(1.15); dog.rotation.y = 1.4; PR.step(dog, k < 1 ? t : 0, 15, .6 * (k < 1)); dog.tail.rotation.z = .7 * sin(t * 18); if (c.on('sniff')) { dog.head.rotation.x = .3 + .1 * sin(t * 16); dog.rotation.y = 1.9; } zz.forEach((z, i) => { const p = (t * .5 + i / 3) % 1; z.visible = c.on('zz'); z.position.set(2.05 + .2 * sin(p * 5), 1.35 + p * 1.0, -1.0); z.scale.setScalar(.5 + p); }); };
  },
  shots: `
1 wide push | b1:tired+headhold, b2:tired+think | #clock
.@one ins scr p6 d1.15 crash | - | !penny ; pop:£0.01~red~400~210 ; #boom
2 two b1,b2 push | b1:cry+beg, b2:dead | #thunder:.5
3 cu b2 | b2:focus+typefast | #type
.@under low b1 | b1:focus+crouch+scan | #squeak
.@Somebody ms b1 | b1:stand+focus+hold=det+walk>-1.4/1.2 | #beep ; #beep@+.3 ; #beep@+.6 ; box:Metal detector~white~330
.@dog wide | b2:wow+look>dog | !dog ; #bark
4 ins dog p10 d1.25 | b1:drop+look>dog | !sniff ; !zz ; #bark
.@asleep mcu sleeper F u-.1 | sleeper:sleep | !zz ; #snore ; pop:since Thursday~white~380~120
5 mcu partner push | partner:at>3.4/1.1/-90+walk>p+angry | #door ; box:4 a.m.~white~330
.@He cu partner crash | partner:rage+jab, b1:shock | bub:partner~It was the intern! ; #punch
6 mcu cleaner push | cleaner:at>-3.2/1.3/90+walk>c+smile | box:5 a.m.~white~330 ; #tick
.@points ins cell p2 d1.1 crash | cleaner:smile+point>cell | !cell ; #ding
7 cu cleaner F | cleaner:smug+hips+turn>20 | #badum
8 cu partner crash | partner:shock+gasp2 | arrow:partner~red ; #scratch
.@partner wide | b1:rage+point>partner, b2:rage+point>partner, partner:scared+surrender | #gasp
9 cu cleaner F push | cleaner:at>throne+proud+steeple+sit=.62 | conf ; #fanfare ; pop:HEAD OF DIVISION~yellow~360~110
10 ins scr p6 d1.3 | cleaner:smile | #right
`,
};
D2.C04 = {
  mood: 'warm', title: 'INSIDE\n*JANE STREET*', end: { mode: 'prob', who: 'a,b', arm: ['money', 'cross'] }, music: 'bossa', look: { key: [1.35, 1.15, .9], sky: [.5, .48, .56], fogm: 0 },
  cast: { you: ['s4 h:crop/dark t:sweater/cream l:navy pack:royal', -1.05, .95, 150, { to: 'a' }], a: ['s2 h:curly/ginger t:tee/forest l:tan g', -.15, -.2, 10, { to: 'you' }], b: ['s6 h:long/black t:turtle/rust l:navy lash g:gold', .9, -.25, -20, { to: 'a' }] },
  set(s) {
    s.add(PR.room(8, 6, 4.6, { f: '#a9744a', w1: '#e8c9a0', skirt: '#8a5a34' }), ...[-2.6, 2.6].map(x => PR.win(x, 1.1, -2.92, 0, { w: 1.4, h: 1.8, city: 1, sky: ['#ffb27a', '#ffe6c4'] })), sign('JANE STREET', 1.8, .34, { bg: '#1f4a34', c: '#fff', font: 'Serif' }, 0, 3.7, -2.9), PR.table(3.2, 1.0, .78, '#7a4a2f', { z: .4 })); const od = s.prop('odds', PR.board((g, w, h, t) => { const c = s.ctl(t); const L = [['Toilet on left', '3/1'], ['Next sneeze', c.on('sn') ? '4/6' : '9/2'], ['Fire is real', c.on('sixty') ? '60%' : c.on('nine') ? '9%' : c.on('eight') ? '8%' : '-']]; block(g, "TODAY'S MARKETS", w * .04, h * .04, w * .92, h * .16, { font: 'Marker', c: '#ffd23f' }); L.forEach(([a, b], i) => { block(g, a, w * .05, h * (.26 + i * .24), w * .6, h * .18, { font: 'Hand', c: '#fff', al: 'left' }); block(g, b, w * .68, h * (.26 + i * .24), w * .27, h * .18, { font: 'Hand', c: '#7cf0a4' }); }); }, 2.2, 1.5, 0, 1.7, -2.88, 0, { bg: '#20352c', key: t => ['sn', 'nine', 'eight', 'sixty'].map(q => +s.ctl(t).on(q)).join('') })); PR.crowd(s, 1, { x0: -2.6, x1: 2.6, z0: -1.4, n: 6, seed: 52, skip: x => abs(x) < .4 }, randSpec);
    const lunch = [['🥪', '#e0a94f', 'SANDWICH'], ['', '#d9443a', 'APPLE'], ['', '#8fc46a', 'SOUP']].map(([, c, l], i) => { const g = G(PR.plate(.18), i === 1 ? S(.09, c, 0, .1, 0, 1) : i === 0 ? G(B(.2, .035, .14, c, 0, .02, 0), B(.21, .02, .15, '#7cc04a', 0, .055, 0), B(.2, .035, .14, c, 0, .075, 0)) : G(C(.12, .08, .09, '#f4f1ec', 0, .02, 0, 12), C(.1, .1, .01, c, 0, .1, 0, 12))).at(-.55 + i * .55, .79, .55); const p = sign(['£4', '£1', '£3'][i], .22, .13, { bg: '#ffd23f' }, -.55 + i * .55, 1.12, .62); s.add(g, p); return [g, p]; }); s.prop('lunch', G(B(1.4, .3, .02, '#ffffff@.01', 0, .8, .6))); const gav = s.prop('gav', G(C(.05, .05, .16, '#5b3522', 0, 0, 0, 8).rz(PI / 2).at(.08, .3, 0), C(.014, .014, .3, '#8a5a34')), [0, 0, .04, .8, 0, 0]); gav.at(0, -6, 0); const al = s.prop('al', G(R(.34, .34, .12, '#d3202f', 0, 0, 0, .04), S(.09, '#ff5a4a!', 0, .17, .08, 1))).at(1.55, 2.85, -2.8); const fl = N(5, i => PR.flame(.45 + (i % 2) * .2).at(2.75 + (i % 3) * .3, 0, -1.9 + i * .28)); s.add(fl); const sm = PR.puff(26, 2.2, '#8a8078', { sc: .34, up: 2.6, op: .5, sp: .5, seed: 'fs' }).at(1.2, .6, -.9); s.add(sm); s.cams.wide = { eye: [.1, 2.1, 6.2], look: [.1, 1.5, -.3], fov: 42 };
    return (t, c) => { const on = c.on('alarm'); al.children[1].visible = !on || t % .4 < .2; al.scale.setScalar(on ? 1 + .1 * sin(t * 40) : 1); sm.visible = c.on('smoke'); sm.run(t); fl.forEach((f, i) => { f.visible = c.on('smoke'); f.flick(t + i); }); lunch.forEach(([g, p], i) => { g.visible = p.visible = c.on('lunch') && !c.on('nolunch'); p.position.y = 1.12 + .04 * sin(t * 6 + i); }); };
  },
  shots: `
1 wide push | you:smile, a:smile, b:sus | #bubble
.@You cu you | you:blush+shrug | bub:you~Toilet?
2 cu a crash | a:smug+pinch | pop:3 to 1~yellow~380~180 ; #coin
.@left ins odds p2 d1.15 | - | #tick
3 cu you | you:smile+stand | #tick
.@auction ins lunch p16 d1.4 crash | b:evil+hold=gav+swing | !lunch ; #gavel ; box:SOLD! £4~yellow~330
4 mcu b | b:cringe+sleep+drop+facepalm | !nolunch ; #gasp ; bub:b~ACHOO
.@Four wide crash | crowd:jump, a:star+pointcam, b:blush, you:shock | !sn ; #cash ; pop:NEXT SNEEZE~yellow~380~140
5 ins al p-4 d2 crash | crowd:still | !alarm ; #alarm
.@Nobody wide | a:think+chin, b:think+chin, you:scared+look>al | #alarm
.@pricing cu a | a:think+count, you:shock | #count
6 cu b push | b:smug+pinch | !eight ; pop:8%~white~380~220 ; #tick
7 cu a crash | a:grin+pointcam | !nine ; pop:9%~yellow~380~220 ; #tick
8 wide crash | you:scared+flail | !smoke ; #fire ; #gasp
9 cu a push | a:star+cheer | !sixty ; pop:60%~red~380~240 ; #cash
.@sixty two a,b | a:laugh+money, b:evil+rub | #fire
10 cu you | you:shock+stand+pointL | box:Bayes~white~330 ; #ding
.@And two a,b push | a:smug+look>cam+cross, b:smug+look>cam+cross | #fire
`.replace('b:cringe+sleep+drop', 'b:cringe+drop').replace(/\+money/g, '+pinch').replace("arm: ['money'", "arm: ['pinch'"),
};
D2.C04.end.arm = ['pinch', 'cross'];
D2.C05 = {
  place: 'INSIDE|OPTIVER',
  mood: 'office', title: 'THE COFFEE QUEUE\n*CRASH*', end: { mode: 'market', who: 'c,b', arm: ['shrug', 'sip'] }, stk: { q: 'One place in the queue', b: '£5.50', k: '£6' }, music: 'swing', look: { key: [1.2, 1.1, .98] },
  cast: { a: ['s1 h:crop/ginger t:shirt/mint l:navy lan:orange/TRADER', -.55, .5, 60, { to: 'b' }], b: ['s4 h:pony/dark t:sweater/red l:char lash lan:orange/TRADER', .4, .5, -60, { to: 'a' }], c: ['s7 h:flat/black t:hoodie/orange l:navy txt:INTERN', .1, .8, 0, { to: 'cam' }], nan: ['s2 h:curly/white t:dress/lilac/white lash wr g:gold b:.86', 1.5, .9, -40, { to: 'c' }] },
  set(s) {
    s.add(PR.room(9, 6, 4.6, { f: '#c9b08a', w1: '#f2e6d0', skirt: '#e2702d' }), sign('OPTIVER', 1.5, .34, { bg: '#e2702d', c: '#fff', font: 'InterX' }, 1.4, 3.75, -2.9), PR.win(2.8, 1.2, -2.92, 0, { w: 1.4, h: 1.7, city: 1 })); const mach = (x, c) => G(B(1.1, .9, .7, '#7a4a2f'), R(.8, .75, .5, c, 0, .9, 0, .06), B(.5, .05, .3, '#23252f', 0, 1.0, .2), C(.03, .03, .12, '#23252f', -.12, 1.2, .26, 6), C(.03, .03, .12, '#23252f', .12, 1.2, .26, 6), S(.03, '#4be08a!', .28, 1.55, .26, 0), PR.cup(0, 1.05, .22, { lid: '#f4f1ec' })).at(x, 0, -1.9); const m1 = s.prop('m1', mach(-2.4, '#c8202f')); const m2 = s.prop('m2', mach(2.9, '#2f7f86')); m2.at(2.9, 0, -.6).ry(-.6); s.add(m1, m2);
    const tk = s.prop('tick', PR.monitor((g, w, h, q) => { const t = s.now || 0; const c = s.ctl(t); g.fillStyle = '#0e1424'; g.fillRect(0, 0, w, h); const P = c.on('crash') ? Math.max(0, 6 - c.cue('crash') * 14) : c.on('six') ? Math.min(6, 2 + c.cue('six') * 2.2) : c.on('done') ? 1.8 : c.on('p') ? 2 : 1.5; block(g, '1 PLACE IN QUEUE', w * .04, h * .05, w * .92, h * .16, { font: 'InterB', c: '#aab4d6' }); block(g, '£' + P.toFixed(2), w * .05, h * .24, w * .5, h * .36, { font: 'Mono', c: c.on('crash') ? '#ff5a5a' : '#4be08a' }); g.strokeStyle = c.on('crash') ? '#ff5a5a' : '#4be08a'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 40; i++) { const k = i / 40; let y = c.on('crash') && k > .75 ? lerp(.55, .96, (k - .75) / .25) : .95 - .38 * k ** 2 * (c.on('six') ? 1 : .3) + .02 * sin(i * 2.1); g.lineTo(w * (.05 + .9 * k), h * y); } g.stroke(); }, -.4, 1.9, -2.85, 0, { w: 2.1, h: 1.25, stand: 0 })); s.add(tk); const sp = ['s2 h:side/brown t:sweater/navy l:char', 's6 h:bob/black t:sweater/yellow l:navy', 's1 h:long/blond t:sweater/teal l:char', 's5 h:buzz/black t:sweater/purple l:brown', 's8 h:mop/ginger t:sweater/green l:navy', 's3 h:fringe/black t:sweater/pink l:char', 's7 h:locs/black t:sweater/sky l:navy']; const q = sp.map((p, i) => s.extra(p, -1.75 + i * .62, -1.35 + .05 * (i % 2), -90, { act: 'sway' })); const tix = N(11, i => { const g = sign(String(i + 1), .2, .14, { bg: '#ffd23f', d: .01 }); s.add(g); return g; }); s.cams.wide = { eye: [.1, 2.1, 6.4], look: [.1, 1.55, -.6], fov: 42 };
    return (t, c) => { s.now = t; m2.visible = c.on('m2'); const e = c.cue('crash'); q.forEach((b, i) => { if (e > 0) { const k = eio(cl((e - i * .04) / .9)); b.position.x = lerp(-1.75 + i * .62, 2.0 + (i % 4) * .4, k); b.position.z = lerp(-1.35, .1 - Math.floor(i / 4) * .6, k); b.rotation.y = 1.5; b.b.position.y += .1 * abs(sin(t * 16 + i)) * (k < 1); } }); const own = c.on('own'); tix.forEach((m, i) => { m.visible = own; const a = i / 11 * PI - PI; m.position.set(s.P.c.root.position.x + cos(a) * .55, 1.15 - sin(a) * .9 * (c.on('crash') ? Math.max(0, 1 - e * 1.2) : 1) + (c.on('crash') ? -.9 * Math.min(1, e * 1.2) : 0), s.P.c.root.position.z + .25); m.rotation.z = -cos(a) * .5; }); s.P.nan.root.visible = c.on('nan'); s.P.c.root.visible = c.on('own'); };
  },
  shots: `
1 wide push | a:smug, b:smile | #steam
.@coffee ins tick p4 d1.15 | - | !p ; #tick ; box:Bid £1.80 · Offer £2~yellow~330
2 cu a push | a:grin+pinch | pop:£2~yellow~380~200 ; #coin
3 cu b crash | b:smug+pinch | pop:£1.80~yellow~380~200 ; #coin
4 two a,b | a:happy+give, b:happy+give | !done ; stamp:DONE~green ; #stamp
5 mcu c F crash | c:evil+hips, a:at>-3.6/1.6, b:at>-3.2/2.4 | !own ; #boom ; pop:Owns the queue~yellow~350~130
.@Places ins tick p4 d1.05 push | - | !six ; #riser ; #count
.@His mcu nan crash | nan:star+money | !nan ; bub:nan~I'll take two, love. ; #squeak
6 cu c | c:proud+cross | box:9:15~white~330 ; #clock
.@second ins m2 p8 d1.5 crash | nan:at>-3/2.5 | !m2 ; #ding ; #steam
7 wide crash shake | c:shock+headhold | !crash ; #crash ; pop:CRASH~red~420~260 ; #gasp
8 cu c push | c:cry+reach | #wah
.@queue wide | c:sad+droop | #wind
9 cu c F push | c:sweat+cross | #squeak
10 ins tick p4 d1.1 | - | #tick
.@every cu c | c:tired+shrug | list:Tulips~Dotcom~Coffee queue ; #tick ; #tick@+.28 ; #tick@+.56
`.replace('nan:star+money', 'nan:money+pinch'),
};
D2.C05.music = 'show*.9';

D2.C06 = {
  mood: 'cool', title: 'A MCKINSEY\n*SANDWICH*', end: { mode: 'puzzle', who: 'p,man', arm: ['present', 'facepalm'] }, stk: { q: 'Sandwich going off. What do you do?', a: ['80 slides', 'Eat it', 'Phased bite'], ok: 1 }, music: 'quirky*.95', look: { key: [1.2, 1.15, 1.08] },
  cast: { man: ['s1 h:side/chest t:suit/slate/white/sky l:slate', -.05, -.75, 0, { base: 'sit', seat: .5, to: 'sand', arm: 'desk' }], p: ['s3 h:slick/dark t:suit/navy/white/navy l:navy g:square', 1.15, -.15, -35, { to: 'man' }], c1: ['s6 h:bun/black t:shirt/mint l:char lash', -1.2, -.1, 40, { to: 'sand' }] },
  set(s) {
    s.add(PR.room(8, 6, 4.8, { f: '#aab6c0', w1: '#eef3f6', skirt: '#c4d0d8', tiles: { s: .8, c: '#9da9b3' } }), PR.table(3.2, 1.2, .74, '#ffffff', { z: .25 }), PR.swivel(-.05, -.8, { c: '#24346b' }), PR.plant(3.0, -2.2, { h: 1.4, seed: 2 })); const sand = s.prop('sand', G(PR.plate(.24), R(.3, .05, .24, '#e6b566', 0, .025, 0, .02), B(.32, .022, .26, '#7cc04a', 0, .075, 0), B(.29, .025, .23, '#ff9aa0', 0, .097, 0), B(.3, .02, .24, '#ffd23f', 0, .122, 0), R(.3, .055, .24, '#e6b566', 0, .142, 0, .02))).at(-.05, .745, .45); const sm = PR.puff(10, .18, '#8fbf5a', { sc: .05, up: .5, op: .6, seed: 'gs' }).at(-.05, .95, .45); const mould = G(...N(7, i => S(.03 + .012 * (i % 3), '#7fae5a', -.12 + (i * .045), .2, -.08 + (i % 3) * .08, 0))).in(sand); const dome = s.prop('dome', G(S(.27, '#cfeaf5@.25', 0, 0, 0, 2), S(.03, '#c9ccd4', 0, .28, 0, 1)).at(-.05, .83, .45)); const fl = N(3, i => G(C(.01, .01, .04, '#333'), T(.03, .008, '#333', 0, .05, 0, 6)).at(-.4 + i * .35, 0, 0)); const mic = s.prop('mic', G(C(.02, .025, .2, '#23252f', 0, 0, 0, 8), S(.045, '#8a8d96', 0, .23, 0, 1)), [0, 0, .03, 1.2, 0, 0]); mic.at(0, -6, 0); s.add(sm);
    const r = rng(3); const notes = N(130, i => { const a = r(); const n = B(.17, .17, .006, ['#ffe45c', '#ff9ecb', '#8fe0ff', '#b6f08a'][i % 4], -2.6 + r() * 5.2, .5 + r() * 3.3, -2.92); if (a < .25) n.at(-1.5 + r() * 3, .75, -.2 + r() * .9).rx(-PI / 2); n.rotation.z = (r() - .5) * .4; s.add(n); return n; }); const faceN = N(6, i => { const n = B(.13, .13, .006, ['#ffe45c', '#ff9ecb', '#8fe0ff'][i % 3], -.16 + (i % 3) * .15, -.18 + Math.floor(i / 3) * .2, .225); s.P.man.head.add(n); return n; }); const bd = s.prop('bd', PR.board((g, w, h, t) => { const c = s.ctl(t); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); if (c.on('eighty')) { block(g, 'RECOMMENDATION', w * .05, h * .06, w * .9, h * .16, { font: 'InterX', c: '#24346b' }); block(g, c.on('eat') ? 'Eat the sandwich.' : '...', w * .05, h * .32, w * .9, h * .4, { font: 'Serif', c: '#1b1626' }); block(g, 'slide 80 of 80', w * .05, h * .84, w * .9, h * .1, { font: 'InterM', c: '#8a8d96' }); return; } if (!c.on('opt')) { g.fillStyle = '#24346b'; g.fillRect(0, 0, w, h); block(g, 'PROJECT\nSANDWICH', w * .08, h * .16, w * .84, h * .5, { font: 'Serif', c: '#fff' }); block(g, 'Strictly confidential', w * .15, h * .74, w * .7, h * .12, { font: 'InterM', c: '#9fb8ff' }); return; } ['1  Eat it', '2  Don\'t eat it', '3  Phased bite'].forEach((l, i) => { if (c.cue('opt') < i * .7) return; const y = h * (.1 + i * .29); g.fillStyle = ['#dff3e4', '#fbe1e3', '#e3e9ff'][i]; rr(g, w * .06, y, w * .88, h * .24, 18); g.fill(); block(g, l, w * .1, y, w * .8, h * .24, { font: 'InterB', al: 'left' }); }); }, 2.3, 1.45, .1, 1.75, -2.9, 0, { bg: '#ffffff', f: '#c4d0d8', tray: 0, dyn: 1 })); const gl = N(8, i => B(.36, .26, .008, '#ffffff', 0, 0, 0)); s.add(gl); s.cams.wide = { eye: [0, 2.0, 6.0], look: [0, 1.45, -.3], fov: 42 };
    return (t, c) => { const on = c.on('post'); notes.forEach((n, i) => n.visible = on && c.cue('post') > i * .009); faceN.forEach((n, i) => n.visible = on && c.cue('post') > .4 + i * .1 && !c.on('opt')); mould.visible = sm.visible = c.on('off'); sm.run(t); dome.position.y = c.on('eat2') ? .83 + 1.2 * c.k('eat2', .4) : .83; const q = c.cue('eighty'); gl.forEach((b, i) => { const k = (q - i * .06) / .5; b.visible = k > 0 && k < 1; b.position.set(1.8 - 2.6 * k, 1.9 + .5 * sin(k * PI) - i * .05, .6); b.rotation.set(k * 5, k * 3, 0); }); };
  },
  shots: `
1 wide push | man:happy+rub, p:sus+cross, c1:think | #tick
.@man ins sand p20 d1.4 | man:love+reach2 | #ding
.@can't cu man crash | man:shock+rest | #scratch
.@alignment two man,p | p:smile+stop, man:sad | pop:ALIGNMENT~yellow~380~140 ; #sting
2 mcu c1 push | c1:focus+hold=mic+give | box:DAY 1~white~330 ; #tick
.@interview ins sand p14 d1.2 | c1:sus+hold=mic+give | bub:sand~No comment. ; #squeak
.@Day#2 wide crash | c1:grin+drop+throwit, p:evil+cheer, man:cringe | !post ; box:DAY 3~white~330 ; #paper ; #cards
.@So cu man | man:tired+rest | #paper
3 ins bd p2 d1.05 push | p:present+smile | !opt ; #tick ; #tick@+.7 ; #tick@+1.4
.@Don't cu man | man:sad | #squeak
.@phased cu p crash | p:smug+pinch | pop:PHASED BITE~yellow~380~130 ; #chew
4 ins bd p2 d1.1 crash | - | !eighty ; cnt:0~80~slides~.7 ; #count
.@recommendation cu p push | p:proud+pointup | #roll
5 ins bd p2 d1 crash | p:laugh+cheer | !eat ; #ding
6 ins sand p18 d1.2 | man:love+reach2 | !eat2 ; !off ; #slide ; #bubble
.@gone cu man | man:ko+gasp2 | #wah
7 cu p push | p:smug+shrug | #cash
8 two man,c1 | man:cry+droop, c1:cringe | cnt:0~1000000~applications a year~1 ; note:About 1 million applications a year, under 1% hired (McKinsey) ; #count
.@fewer cu p | p:smile+cross | pop:under 1 in 100~yellow~380~130 ; #thud
`,
};
D2.C07 = {
  mood: 'cool', title: 'WHAT HAPPENS TO\n*YOUR CV*', end: { mode: 'cv', who: 'rec', arm: 'thumbs2' }, music: 'orch*.8', look: { bgt: [.20, .26, .40], bgb: [.52, .60, .74], fogm: .5, fog: [.45, .53, .68], fogn: 9, fogf: 32 },
  cast: { rec: ['s8 h:long/chest t:suit/forest/white l:forest lash g lips:wine', 0, 1.35, 180, { base: 'stand', to: 'cam' }] },
  set(s) {
    s.add(PR.floor(26, 22, '#5b6884')); const r = rng(7); const sh = N(620, i => { const y = r() ** 1.7; const a = r() * TAU, rad = 4.6 * (1 - y) * (.35 + .65 * r()); return [.34, .012, .46, ['#c9d1e2', '#d8dbe4', '#b8c2d8', '#ddd8c6'][i % 4], cos(a) * rad, y * 4.4 + .02, -4 + sin(a) * rad * .8, r() * 6]; }); s.add(bake(sh), C(0, 4.4, 4.2, '#aab5cc', 0, 0, -4, 16)); const fl = PR.rain(46, 8, 9, 5, { sp: 2.4, len: .02, r: .11, c: '#ffffff' }).at(0, 0, -3.4); fl.children.forEach(m => m.scale.set(1.2, 1, 1.6)); s.add(fl);
    const hero = s.prop('cv', G(R(.5, .68, .03, '#ffe27a', 0, 0, 0, .015), texq(.44, .3, (g, w, h) => { g.fillStyle = '#c79a2a'; for (let i = 0; i < 6; i++) g.fillRect(w * .08, h * (.1 + i * .15), w * (.8 - (i % 3) * .16), h * .06); }, 0, .17, .018, 0, { cut: true }), ...[-1, 1].map(q => S(.035, '#1b1626', q * .09, .5, .02, 1).sc(1, 1.4, .3)), T(.05, .009, '#1b1626', 0, .43, .02, 10, {}, PI).rz(PI))); const armW = G(rod([0, 0, 0], [0, .24, 0], .02, '#ffe27a'), S(.04, '#ffe27a', 0, .27, 0, 0)).at(.25, .42, 0).in(hero); G(rod([0, 0, 0], [-.04, -.2, 0], .02, '#ffe27a')).at(-.25, .4, 0).in(hero); hero.at(-1.35, .1, 1.0); const letters = ['630,000'].map(l => sign(l, 3.8, 1.1, { bg: '#1b2a4a', c: '#ffd23f', font: 'InterX', glow: 1 }, 0, 5.6, -5)); s.add(letters); s.prop('num', letters[0]); s.add(sign('J.P. MORGAN', 2.6, .42, { bg: '#1b2a4a', c: '#f2d9a0', font: 'Serif' }, 0, 6.6, -5));
    s.add(PR.desk(0, 2.1, { w: 1.7, c: '#7a4a2f' }), PR.lampD(-.6, .74, 2.1, { c: '#b5283a' }), PR.stack(.62, .74, 2.05, .3, { seed: 4 })); const bn = s.prop('bin', PR.bin(1.35, 1.75, { c: '#8a3b4a', h: .7, r: .28 })); const bad = s.prop('bad', PR.paper('cv', { name: 'Kevin', font: 'Comic', f2: 'Comic', lines: ['Dear Sir or Madam,', 'I am hard-working.', 'I am a team player.', 'I like finance.'], max: 6 }, 0, 0, 0, .5, .7), [0, .16, .06, -.05, 0, 0, 1]); bad.at(0, -6, 0); const good = s.prop('good', PR.paper('cv', { name: 'A. PATEL', lines: ['Cut queue time 50%', 'Served 200 a shift', '26 of 30 predictions right', 'Raised £1,840'], max: 6 }, 0, 0, 0, .5, .7), [0, .16, .06, -.05, 0, 0, 1]); good.at(0, -6, 0); const fly = s.prop('fly', PR.paper('cv', { name: 'Kevin', font: 'Comic' }, 0, 0, 0, .34, .48)); s.cams.wide = { eye: [0, 2.6, 7.6], look: [0, 2.3, -3], fov: 46 }; s.cam('low', [2.3, .45, 4.2], [-.5, 3.0, -3], 54); s.cam('over', [.3, 9.5, 2.2], [0, .6, -3.2], 50); s.mark('front', 0, 1.35, 0); s.cam('desk', [0, 1.7, 5.6], [0, 1.4, 1.4], 34);
    return (t, c) => { fl.run(t); fl.visible = !c.on('human'); armW.rotation.z = -.5 + .5 * sin(t * 11); hero.rotation.z = .08 * sin(t * 6); if (c.on('drop')) hero.position.set(-1.35, .1 + (c.cue('drop') < .5 ? 5 * (1 - c.k('drop', .5, ei)) : 0), 1.0); else hero.position.set(0, .75 + .05 * abs(sin(t * 5)), 2.15); hero.scale.setScalar(c.on('drop') ? 1 : 1.45); const q = c.cue('toss'); fly.visible = q >= 0 && q < .75; const k = cl(q / .6); fly.position.set(lerp(.2, 1.35, k), 1.5 + 1.0 * sin(k * PI) - .9 * k, lerp(1.9, 1.75, k)); fly.rotation.set(k * 6, k * 4, 0); };
  },
  shots: `
1 cam desk push | rec:at>0/-30/0 | #boing ; #click@submit
.@press ins cv p6 d2 crash | - | !drop ; #slide ; #thud@+.5
2 wide rise push | - | #whoosh
.@J ins num p4 d.95 crash | - | #boom ; note:630,000 applications for 4,100 places in 2025 (Fortune)
.@hundred cam low push | - | #rumble ; #paper
.@applications cam over push | - | #whoosh
.@one wide d.75 | - | #paper
3 ins cv p6 d1.5 push | - | #squeak ; arrow:cv~yellow
.@waving ins cv p4 d1.05 crash | - | bub:cv~Hi! ; #boing
4 cam desk crash | rec:at>front+neutral+read+hold=bad | !human ; #door
.@A mcu rec push | rec:bored+read+hold=bad | ring:7~860~640 ; note:First look: 7.4 seconds (Ladders eye-tracking study, 2018) ; #clock
5 ins bad p2 d1.15 | - | ring:3~860~640 ; box:Dear Sir or Madam~white~330 ; #tick
.@Two cu rec | rec:tired+read | box:Hard-working~white~330 ; #tick
.@Three ins bad p2 d.8 crash | - | box:Comic Sans~red~330 ; #scratch
.@Comic xcu rec shake | rec:shock | #sting
6 cam desk crash | rec:flat+drop+throwit | !toss ; #whoosh ; #clack@+.6 ; stamp:BIN
.@She cu rec push | rec:bored+dust+cross | pop:4 seconds left~white~380~120 ; #badum
7 mcu rec | rec:wow+read+hold=good | #spark
.@number ins good p2 d1.05 crash | rec:star+show+hold=good | #ding ; list:50%~200~26 of 30~£1,840
.@no cu rec | rec:love+show+hold=good | #right
8 cu rec push | rec:smug+drop+pointcam | #tick
`,
};
D2.C08 = {
  mood: 'day', title: 'YOUR BIG FOUR\n*INTERNSHIP*', end: { mode: 'cv', who: 'you', arm: 'shrug', extra: s => PR.sheep({ lan: '#e2702d' }).at(-.05, 0, .55).ry(.3).sc(.95).in(s) }, music: 'folk*.95', foot: false,
  cast: { you: ['s4 h:quiff/dark t:suit/navy/white/orange l:navy f:brown lan:orange/AUDIT', -.65, .3, 20, { to: 'm' }], m: ['s1 h:flat/sand t:puffer/olive l:brown hat:flat/brown mo:sand clip', .75, .1, -20, { to: 'you' }] },
  set(s) {
    s.add(PR.floor(40, 34, '#7cb85a'), ...N(6, i => S(5 + i % 3, i % 2 ? '#6aa84c' : '#76b456', -13 + i * 5.4, -3.6, -13 - (i % 2) * 3, 2)), PR.cloud(-2.6, 5.2, -12, 1.2), PR.cloud(3, 6, -14, 1.5), ...N(9, i => G(B(.09, .95, .09, '#9a7248', 0), B(1.2, .07, .05, '#a97f52', .6, .35, 0), B(1.2, .07, .05, '#a97f52', .6, .68, 0)).at(-5.4 + i * 1.2, 0, -3.4)), PR.tree(-3.4, -4.5, { h: 3.2 }), PR.tree(3.9, -5, { h: 2.6 }), G(R(2.2, 1.5, 1.8, '#c8504a', 0, 0, 0, .04), wedge(2.4, .9, 1.0, '#7a4a3a', 0, 1.5, .5), wedge(2.4, .9, 1.0, '#7a4a3a', 0, 1.5, -.5).ry(PI), B(.7, 1.0, .05, '#f4f1ec', 0, 0, .92)).at(5.2, 0, -8)); const r = rng(14); const fl = N(30, i => { const x = -3.4 + (i % 7) * 1.12 + (r() - .5) * .5, z = -1.0 - Math.floor(i / 7) * .95 + (r() - .5) * .4; const g = PR.sheep({ seed: i, c: i % 9 === 4 ? '#4a4653' : '#f3efe4' }); const f = g; f.at(x, 0, z).ry(r() * 6); f.i = i; f.r = f.rotation.y; s.add(f); return f; }); const star = s.prop('star', PR.sheep({ lan: '#e2702d', seed: 5 })).at(.15, 0, 1.15); const sky = s.prop('dream', G(...N(7, i => PR.tower(-4.5 + i * 1.5, -5 - (i % 2), { w: 1.1, h: 4 + (i * 7 % 5), seed: i, c: ['#8fb0d8', '#a6b8e0', '#7f9cc8'][i % 3], top: i % 2 ? 'spire' : 'flat' })), PR.wall(24, 14, '#cfe0f5', 0, -8))); const clipb = s.prop('clip', G(R(.26, .36, .02, '#8a5a34', 0, -.18, 0, .01), PR.paper('text', { t: 'SHEEP\nREPORT', max: .3 }, 0, -.02, .016, .22, .28)), [0, .1, .05, 0, 0, 0, 1]); clipb.at(0, -6, 0); const pen = s.prop('sg', sign('', .01, .01)); s.cams.wide = { eye: [.1, 2.2, 6.6], look: [.1, 1.25, -.8], fov: 42 };
    return (t, c) => { sky.visible = !c.on('field'); fl.forEach(f => { f.visible = c.on('field') && (c.on('more') || f.i % 2 === 0 || !c.on('nap')); f.head.rotation.x = .25 * sin(t * 1.4 + f.i) + .15; f.rotation.y = c.on('stare') ? Math.atan2(-.1 - f.position.x, 4 - f.position.z) : f.r; if (c.on('stare')) f.head.rotation.x = 0; }); star.visible = c.on('star'); star.head.rotation.z = .1 * sin(t * 3); star.rotation.y = c.on('stare') ? -1.9 : -.3; };
  },
  shots: `
1 wide push | you:proud+hips, m:at>8/3 | #spark
.@You're#1 wide crash | you:shock+rest, m:at>.75/.1/-20+grin | !field ; #baa ; #gull
2 cu m push | m:smile+hold=clip | #baa
.@Count cu m | m:grin+pointcam | cnt:0~400~sheep~.7 ; #count
3 mcu you | you:sus+look>cam | box:Real thing: a stock count~white~330 ; #ding
.@It's two you,m | you:cringe, m:proud+thumbs+drop
4 ins star p10 d2.2 | you:tired+count | pop:1~white~400~220 ; #baa
.@Two cu you | you:sleep+count | pop:2~white~400~220 ; !nap ; #baa
.@Three xcu you | you:sleep | pop:3...~white~400~200 ; #snore ; fade:.5
5 cu you crash | you:shock+rest | flash:white ; #gasp
.@more wide | you:shock+headhold | !more ; #baa ; #baa@+.3
.@One ins star p6 d1.1 crash | - | !star ; #sting ; arrow:star~red
6 cu m | m:sus+hips | #tick
7 two you,star y12 | you:sus+look>star | !stare ; #heart
.@looks ins star p4 d.9 push | - | #heart
8 cu you push | you:nerv+shrug | cnt:400~401~give or take~.8 ; #tick@me
9 ins star p8 d1.15 crash | you:cry+facepalm | stamp:SIGNED OFF~green~480 ; #scrib ; #baa
10 cu you | you:tired+look>cam+pointcam | #tick
`.replace('pop:3...', 'pop:3'),
};
D2.C08.cast.m[0] = 's1 h:flat/sand t:puffer/olive l:brown hat:flat/brown mo:sand';
D2.C09 = {
  mood: 'dawn', title: 'THE DOG IS\n*UP 12%*', end: { mode: 'prob', who: 'an', arm: 'facepalm', extra: s => PR.dog({ c: '#d9a066', col: '#2f5bff' }).at(-.1, 0, .6).ry(.35).sc(1.1).in(s) }, stk: { qs: [['Beats the market 5 weeks in a row. Skill?', ['Yes', 'Maybe luck'], 1]].concat([]) }, music: 'lofi*1.1', foot: false,
  cast: { boss: ['s2 h:slick/grey t:vest/navy/sky l:tan wr', -.75, .25, 25, { to: 'dog', arm: 'sip' }], scr: ['s8 h:fringe/black t:shirt/white l:char g', .75, .3, -25, { to: 'boss', arm: 'write' }], an: ['s5 h:pony/black t:shirt/pink l:navy lash lan:navy/PhD', 2.3, .9, -40, { to: 'dog' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.8, { f: '#8a7a6a', w1: '#d9c4b0', skirt: '#a08a74' }), ...[-2.7, 2.7].map(x => PR.win(x, 1.0, -3.42, 0, { w: 1.6, h: 2.2, city: 1, sky: ['#ff9a6a', '#ffe0b0'], sun: '#fff0c0' }))); const big = s.prop('chart', PR.monitor((g, w, h) => { const t = s.now || 0, c = s.ctl(t); g.fillStyle = '#0e1424'; g.fillRect(0, 0, w, h); const lv = c.on('sq') ? Math.max(.03, .95 - c.cue('sq') * 1.4) : .3 + .17 * c.n('bark') + .06 * cl(c.cue('bark') * 4); g.strokeStyle = c.on('sq') ? '#ff5a5a' : '#4be08a'; g.lineWidth = 9; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 30; i++) { const k = i / 30; const y = lerp(.22, lv, k ** 3) + .02 * sin(i * 2.7); g.lineTo(w * (.05 + .9 * k), h * (1 - y)); } g.stroke(); block(g, 'COPPER', w * .05, h * .04, w * .4, h * .14, { font: 'InterB', c: '#aab4d6', al: 'left' }); block(g, c.on('sq') ? '−100%' : `+${[0, 4, 9, 12][Math.min(3, c.n('bark'))]}%`, w * .5, h * .04, w * .45, h * .2, { font: 'Mono', c: c.on('sq') ? '#ff5a5a' : '#4be08a' }); }, 0, 1.95, -3.35, 0, { w: 2.3, h: 1.35, stand: 0 })); s.add(big);
    s.add(PR.table(1.7, .75, .7, '#7a5236', { z: -.9 }), PR.armchair(0, -1.7, { c: '#5b2a24' })); const six = N(6, i => PR.monitor(PR.chart({ seed: i + 4, up: 1 }), -.62 + (i % 3) * .62, .72 + Math.floor(i / 3) * .42, -.75, 0, { w: .56, h: .36, stand: 0 })); s.add(six); const dog = s.prop('dog', PR.dog({ c: '#d9a066', c2: '#f6ead6', col: '#2f5bff' })); const plate = s.prop('plate', sign('BISCUIT · HEAD OF COPPER', 1.3, .2, { bg: '#d9a92f', font: 'Serif' }, 0, .5, -.5)); const sq = s.prop('sq', PR.squirrel()).at(2.7, 1.05, -3.25); const tree_ = 0; const lead = rod([0, 0, 0], [0, 1, 0], .01, '#c8202f'); s.add(lead); s.cams.wide = { eye: [.1, 1.75, 6.4], look: [.1, 1.12, -.6], fov: 40 };
    return (t, c) => { s.now = t; const up = c.on('six') && !c.on('walk'); six.forEach((m, i) => m.visible = c.on('six') && c.cue('six') > i * .1 && !c.on('walk')); plate.visible = c.on('office'); let x = 0, y = 0, z = .75, ry = 0; if (up) { x = 0; y = .46; z = -1.55; } if (c.on('walk')) { x = lerp(-2.4, 1.0, cl(c.cue('walk') / 2.6)); y = 0; z = 1.2; ry = PI / 2; } if (c.on('sq')) { x = 1.0 + 0 * t; ry = 2.6; z = .6; } dog.position.set(x, y, z); dog.rotation.y = ry + .06 * sin(t * 2); PR.step(dog, c.on('walk') && !c.on('sq') ? t : 0, 11, c.on('walk') && !c.on('sq') ? .5 : 0); const b = c.cue('bark'); dog.jaw.visible = b >= 0 && b < .45; dog.head.position.y = .64 + (b >= 0 && b < .4 ? .07 * abs(sin(b * 16)) : 0); dog.head.rotation.y = c.on('sq') ? .4 : .25 * sin(t * 1.3); dog.tail.rotation.z = .8 * sin(t * 17); sq.visible = c.on('sq'); sq.tail.rotation.x = .3 * sin(t * 12); lead.visible = c.on('walk') && !c.on('sq'); if (lead.visible) { const h = new THREE.Vector3(); s.P.an.arms[1].h.getWorldPosition(h); setRod(lead, h.toArray(), [x + .25, .55, z]); } };
  },
  shots: `
1 wide d.7 push | boss:smug+sip, scr:focus+write | #clock ; box:6:30 a.m.~white~700
2 cu boss push | boss:closed+heart | bub:boss~I feel good about copper. ; #bubble
.@Another cu scr | scr:star+write | #scrib
3 ins dog p10 d1.9 | boss:wow, scr:wow | #squeak
.@barks ins dog p6 d1.4 crash | - | !bark ; #bark
.@chart#2 ins chart p2 d1.05 | - | #slideup ; pop:+4%~green~1010~150
4 ins dog p6 d1.3 | - | !bark ; #bark
.@up ins chart p2 d1.0 crash | boss:star+cheer, scr:shock | #slideup ; pop:+9%~green~1010~160
5 ins dog p6 d1.5 crash | boss:happy+clap | !six ; !bark ; #bark ; #tick
.@Friday ins dog p4 d2 | scr:happy+clap | !office ; #fanfare ; conf
6 wide | an:at>-2.9/1.3/90+walk>.55/1.3/90~2.6+tired+hold | !walk ; box:2 degrees~white~330 ; #wah
.@walking cu an | an:tired+look>cam | #tick
7 ins sq p2 d2.4 crash | - | !sq ; #sting
.@loses ins chart p2 d1.05 crash shake | an:shock+headhold, boss:shock+headhold, scr:shock+gasp2 | #slide ; #crash ; pop:−100%~red~1010~170
8 cu scr push | scr:sus+pointup | pop:1 week ≠ skill~yellow~380~130 ; #ding
.@And cu an | an:smug+shrug | box:Real interview question~white~330 ; #tick
`,
};
D2.C10 = {
  mood: 'gold', title: 'THE SPRING WEEK\n*STUDENT*', ho: { size: 116 }, end: { mode: 'streak', who: 'g,s', arm: ['wave', 'eat'] }, music: 'doc*1.2', vfx: { d: 'hall' }, look: { key: [1.42, 1.22, .82], fogm: .35, fog: [.92, .84, .62], fogn: 7, fogf: 26 },
  cast: { s: ['s2 h:quiff/ginger t:suit/royal/white/red l:royal lan:orange/SPRING', -1.7, 1.0, 60, { to: 'none' }], g: ['s6 h:braids/black t:suit/teal/white l:teal lash lan:orange/SPRING', 1.55, 1.15, -60, { to: 'none', x: 'think' }], md: ['s1 h:slick/white t:suit/char/white/gold l:char wr w:1.12', .1, -.45, 0, { to: 'none' }] },
  set(s) {
    s.add(PR.floor(18, 14, '#c9a25a'), PR.wall(18, 8, '#e8cf95', 0, -5.4), sign('MORGAN STANLEY', 3.0, .45, { bg: '#1b2a4a', c: '#f2d9a0', font: 'Serif' }, 0, 5.2, -5.3), PR.win(-3.2, 1.0, -5.32, 0, { w: 2, h: 3.4, sky: ['#ffcf7a', '#fff0cc'], sun: '#fff8dc' }), PR.win(3.2, 1.0, -5.32, 0, { w: 2, h: 3.4, sky: ['#ffcf7a', '#fff0cc'] })); const grass = N(60, i => { const r = rng(i * 7); const x = -4 + r() * 8, z = r() < .5 ? 2.3 + r() * .9 : -2.4 - r() * 1.6; const g = G(...N(4, k => C(0, .025, .45 + r() * .5, k % 2 ? '#c8a83a' : '#a9b84a', (k - 1.5) * .07, 0, 0, 4).rz((k - 1.5) * -.14))).at(x, 0, z); s.add(g); g.v = r() * 6; return g; }); s.add(G(C(.12, .2, 2.4, '#7a5a34', 0, 0, 0, 7), C(1.5, .4, .35, '#7f9a3f', 0, 2.4, 0, 9), C(1.0, .6, .3, '#8fae4a', .4, 2.75, 0, 9)).at(-3.6, 0, -3.2)); s.add(PR.table(2.0, .8, .84, '#ffffff', { x: .1, z: .35 }), B(2.02, .62, .82, '#fffaf0', .1, .2, .35)); s.prop('past', G(PR.plate(.32), ...N(9, i => G(T(.055, .03, '#d9943a', 0, 0, 0, 8, {}, PI * 1.3).rx(PI / 2)).at(-.16 + (i % 3) * .16, .05 + Math.floor(i / 6) * .06, -.12 + (Math.floor(i / 3) % 2) * .16))).at(.45, .85, .4)); const jam = s.prop('jam', G(C(.055, .055, .11, '#b5203a', 0, 0, 0, 12), C(.06, .06, .035, '#d9a92f', 0, .11, 0, 12)), [0, -.05, .06, 0, 0, 0, 1]).at(-.25, .85, .5);
    const herd = ['s3 h:bob/black t:suit/navy/white l:navy lan:orange/SPRING', 's7 h:buzz/black t:suit/slate/white l:slate', 's1 h:long/blond t:suit/wine/white l:char', 's5 h:curly/black t:suit/brown/white l:brown', 's2 h:crop/brown t:suit/navy/white l:navy', 's8 h:pony/dark t:suit/purple/white l:char', 's6 h:afro/black t:suit/forest/white l:char'].map((p, i) => s.extra(p, -2.5 + i * .82, -2.0 + (i % 3) * -.45, (i - 3) * -9)); s.prop('herd', G(B(4, 1.6, .02, '#ffffff@.01', 0, 0, -2.0))); const tagp = G(rod([0, 0, 0], [0, -.07, .02], .004, '#333', 4), sign('£89.99', .16, .1, { bg: '#fff', font: 'InterX', d: .006 }, 0, -.12, .03)); s.P.s.arms[1].lo.add(tagp); tagp.at(-.02, -.24, .05); s.prop('label', tagp); s.cams.wide = { eye: [.1, 1.9, 7.4], look: [.1, 1.6, -.6], fov: 42 }; s.mark('tb', -.75, .95, 60);
    return (t, c) => { grass.forEach(g => { g.rotation.z = .12 * sin(t * 1.6 + g.v); }); tagp.rotation.z = .5 * sin(t * 5); if (!jam.held) jam.position.set(-.25, .85, .5); };
  },
  shots: `
1 wide push | s:nerv+behind, g:think, md:at>.1/-3.4/0 | bars^x ; #gull:.4
.@spring ms s | s:nerv+scan | tag:s~Internus vernalis~habitat: free food
2 cu s push | s:proud+tie | #squeak
.@label ins label p6 d3 crash | s:proud+show | #ding ; arrow:label~red
3 mcu md push | md:walk>.1/-.45/0~1.6+smile | crowd:md ; #drop
.@herd ins herd p6 d1.05 crash | crowd:lean+md | #rumble:.6
4 ms s | s:evil+rub | #heart
5 cu s crash | s:run>tb~.35+star+give, md:shock | lines ; #whoosh
6 cu md push | md:flat+rest | #wah
.@Too two md,s | s:cringe+facepalm, md:sus | stamp:TOO EARLY ; #badum
7 cu g push | g:sus+think+look>md | #drop
.@Patient ms g | g:walk>.95/1.0/-50~1.2+focus | #tick
.@he ins jam p10 d2.2 | md:rage+hold=jam+both | #squeak ; #squeak@+.4
8 two g,md y10 | g:smile+give, md:wow+drop | #pop
.@So cu g | g:grin+talk1 | #ding
9 cu md push | md:love+heart | #spark
10 wide | s:sad+droop, g:laugh+talk, md:laugh+talk1 | pop:Only the prepared~yellow~470~110 ; #wind
`,
};
export default D2;
