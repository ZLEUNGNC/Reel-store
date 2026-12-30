import { readFileSync } from 'node:fs';
import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
D2.Q01 = {
  mood: 'office', title: 'GUESS MY\n*UNREAD EMAILS*', end: { mode: 'market', who: 'b,int', arm: ['proud', 'x'].map((x, i) => i ? 'cross' : 'hips') }, stk: { q: 'Unread emails', b: '10,000', k: '16,000' }, music: 'funk*.95',
  cast: { int: ['s3 h:side/grey t:suit/royal/white/gold l:royal wr mo:grey', 0, -1.2, 0, { to: 'a', seat: .5, base: 'sit' }], a: ['s2 h:fringe/brown t:shirt/pink tie:navy l:char', -1.0, .75, 150, { to: 'int' }], b: ['s5 h:bun/black t:suit/forest/cream l:forest lash g', 1.0, .75, -150, { to: 'int' }] },
  set(s) {
    s.add(PR.room(10, 8, 4.4, { f: '#5a6a7a', w1: '#c9d6e2', skirt: '#8a9ab0' }), ...[-2, 0, 2].map(x => PR.win(x, 1.3, -3.9, 0, { w: 1.7, h: 2.0, city: 1 })), PR.table(3.0, 1.1, .76, '#7a5236', { z: -.35 }), PR.swivel(0, -1.3), stkPoster('QUOTE\nTHEN\nBREATHE', .8, 1.1, 3.4, 2.7, -3.9), PR.mug(-.6, .77, -.5, { c: '#2f5bff', tx: 'BOSS' })); const lg = mob(s, 1, { x0: -1.9, x1: 1.9, z0: -2.3, n: 5, seed: 61, act: 'laugh' }); const ph = s.prop('ph', PR.phone((g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#5a7ad8'); q.addColorStop(1, '#2a2f6a'); g.fillStyle = q; g.fillRect(0, 0, w, h); rr(g, w * .22, h * .3, w * .56, w * .56, w * .13); g.fillStyle = '#ffffff'; g.fill(); g.fillStyle = '#2f5bff'; g.beginPath(); g.moveTo(w * .28, h * .36); g.lineTo(w * .5, h * .45); g.lineTo(w * .72, h * .36); g.lineTo(w * .72, h * .53); g.lineTo(w * .28, h * .53); g.fill(); rr(g, w * .5, h * .24, w * .46, h * .1, h * .05); g.fillStyle = '#ff3a3a'; g.fill(); const on = s.ctl(s.now || 0).on('num'); block(g, on ? '13,402' : '● ● ● ● ●', w * .52, h * .25, w * .42, h * .08, { font: 'InterX', c: '#fff' }); }, 0, 0, 0, { h: .95 })).at(0, 1.9, -.2); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.3, -.6], fov: 42 }; s.add(ph);
    return (t, c) => { s.now = t; ph.visible = vis(c, 'ph', 'off'); ph.rotation.y = .12 * sin(t * 2); lg.forEach(e => e.visible = c.on('lol') && !c.on('ph')); };
  },
  shots: `
1 cu int crash | int:smug+pointcam | #thud
.@unread wide push | a:nerv, b:think+chin | #msg ; #msg@emails
2 cu a crash | a:happy+present | pop:50–100~white~380~200 ; #tick
3 wide crash | a:shock+look>cam | !lol ; #laugh ; crowd:laugh
.@sit cu int | int:laugh+facepalm | #laugh:.6
4 cu int push | int:smug+sip | #tick
5 cu b crash | b:sus+reach | #ding
6 ins ph p2 d1.0 crash | - | !ph ; #zap
.@number ins ph p2 d.8 | - | arrow:ph~red ; #tick
7 cu b crash | b:proud+pinch | !off ; pop:10,000–16,000~green~380~140 ; #ding
8 cu int | int:sus+chin | #tick
9 cu b push | b:smug+fingers | list:5 digits~8 years^2.6 ; #tick ; #tick@eight
10 ins ph p2 d1.0 crash | int:shock | !ph ; !num ; #fanfare
11 cu b | b:happy+dust | !off ; #tick
.@big wide | b:proud+hips, a:wow+look>b, int:smile+clap | #ding
12 cu int crash | int:flat+pointL | #scratch
.@Colin cu a crash | a:cringe+wave | #badum
13 wide | a:sad+droop, b:grin+thumbs, int:laugh+hips | #tick
`,
};
D2.Q02 = {
  mood: 'dawn', title: 'HOW LONG IS\n*THE THAMES?*', end: { mode: 'market', who: 'a,int', arm: ['flail', 'cross'] }, stk: { q: 'Length of the Thames, in miles', b: 190, k: 230 }, music: 'folk',
  cast: { int: ['s1 h:slick/white t:suit/cream/navy/red l:cream hat:cap/navy mo:white wr', .62, 0, -80, { to: 'a', seat: .42, base: 'sit', y: .28, arm: 'cross' }], a: ['s4 h:crop/black t:tee/royal/white l:shorts/white', -.62, 0, 80, { to: 'int', seat: .42, base: 'sit', y: .28, arm: 'row' }] },
  set(s) {
    s.add(B(40, .1, 14, '#5a9ab0', 0, -.05, -2), hill(-7, -12, 6, '#7fa860'), hill(6, -13, 8, '#8fb86a'), B(40, .5, 1, '#8a7a5a', 0, 0, -7.4), ...N(6, i => PR.tree(-6 + i * 2.4, -7.6, { h: 2.4 + (i % 3) * .5, y: .4 }))); const sc = s.prop('sc', G()); const bb = G(B(.7, 5.2, .7, '#c9a86a'), B(.86, 1.0, .86, '#d9b87a', 0, 4.4, 0), ...[0, 1].map(i => D(.32, '#fffdf0', i ? 0 : 0, 4.9, i ? .44 : -.44)), C(0, .5, 1.1, '#5a6a5a', 0, 5.4, 0, 4)).at(1.8, 0, -7.2); s.add(bb); const boat = s.prop('boat', G(R(3.0, .34, .95, '#c8322b', 0, .02, 0, .14), R(2.7, .3, .7, '#e8d0a0', 0, .1, 0, .1), B(.3, .06, .9, '#8a5a3a', -.62, .38, 0), B(.3, .06, .9, '#8a5a3a', .62, .38, 0), stkLogo(1.0, 0, .2, .49, 0, { bg: '#c8322b', c1: '#fff', c2: '#fff', m: '#fff', d: .01 }))); s.add(boat); const oar = [-1, 1].map(q => { const m = G(rod([0, 0, 0], [0, 0, 1.4], .025, '#d9b98a'), B(.16, .02, .34, '#2f5bff', 0, 0, 1.4)).at(-.3, .5, q * .4); m.q = q; s.add(m); return m; }); const wv = N(12, i => { const m = B(.8, .02, .05, '#e8f6fa', 0, .06, 0); s.add(m); return m; }); const sw = G(S(.3, '#ffffff', 0, .2, 0, 1).sc(1.4, .8, .9), tube([[.3, .2, 0], [.5, .5, 0], [.42, .85, 0], [.6, .9, 0]], .055, '#ffffff'), C(0, .05, .16, '#f0852b', 0, 0, 0, 5).rz(-PI / 2).at(.6, .9, 0), S(.02, '#111', .55, .95, .05, 0)); const swan = s.prop('swan', sw); s.add(swan); const mp = s.prop('mp', scrn(s, (g, w, h, c, t) => { g.fillStyle = '#d8e8c0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a90b8'; g.lineWidth = w * .035; g.lineCap = 'round'; const wig = c.on('wig') ? eo(c.cue('wig') / .5) : 0; const k = cl(c.cue('map') / .8); g.beginPath(); for (let i = 0; i <= 80 * k; i++) { const x = i / 80; const y = .5 + wig * (.2 * sin(x * 21) + .08 * sin(x * 47)); g.lineTo(w * (.1 + .8 * x), h * y); } g.stroke(); block(g, 'COTSWOLDS', w * .02, h * .06, w * .4, h * .14, { font: 'InterX', c: '#2a4a2a' }); block(g, 'LONDON', w * .62, h * .06, w * .34, h * .14, { font: 'InterX', c: '#2a4a2a' }); block(g, wig ? '× 2' : '~100 miles', w * .25, h * .78, w * .5, h * .18, { font: 'Lilita', c: '#c8202f' }); }, 0, 2.3, 0, 0, { w: 1.9, h: 1.3, c: '#8a5a3a' })); s.add(mp); s.cams.wide = { eye: [.2, 1.9, 6.0], look: [0, 1.3, 0], fov: 42 };
    return (t, c) => { s.now = t; const st = c.on('stop') && !c.on('back'); const ph = st ? 0 : t * 3.4; const bobY = .04 * sin(t * 2); boat.position.y = bobY; s.P.int.root.position.y = .28 + bobY; s.P.a.root.position.y = .28 + bobY; oar.forEach(o => { o.rotation.set(o.q > 0 ? .25 + .25 * sin(ph) : PI - .25 - .25 * sin(ph), .5 * cos(ph) * o.q, 0); }); wv.forEach((m, i) => { m.position.set(((i * 1.7 - (st ? 6 : t * 1.6)) % 9 + 9) % 9 - 4.5, .06, 1.2 - (i % 6) * .9); }); bb.position.x = st ? 1.8 : 1.8 - .1 * sin(t); mp.visible = vis(c, 'map', 'nomap'); const q = c.cue('swan'); swan.visible = q >= 0; swan.position.set(lerp(1.9, 1.65, cl(q / .2)), .05 + .02 * sin(t * 5), .75); swan.rotation.set(0, PI + (q < .8 ? .3 * sin(q * 40) : 0), 0); };
  },
  shots: `
1 wide push | int:smug+cross, a:focus+row | #oar ; #oar@+.9 ; #oar@+1.8
2 cu a crash | a:tired+row | pop:50–500~white~380~200 ; #oar
3 cu int push | int:flat+hips | pop:WALES FITS~red~380~160 ; #scratch
4 wide | a:think+chin | !stop ; #splash:.5
.@thinking cu a push | a:focus+chin | #clock
5 ins mp d1.05 crash | - | !map ; #paper ; #scrib
6 cu int crash | int:sus+pointL | !nomap ; #tick
7 wide crash shake | int:shock+gasp2, a:shock+headhold | !swan ; #thud ; #honk
8 ins mp d1.05 crash | - | !map ; !wig ; #boing ; #ding@double
.@hundred#1 cu a crash | a:proud+pinch | !nomap ; pop:190–230~green~380~200 ; #ding
9 cu int crash | int:wow+clap | pop:215~green~380~290 ; #fanfare
10 cu a | a:happy+pointup | list:What do I know?~How's it wrong?^2.6 ; #tick
11 cu int push | int:smug+pointL | !back ; #oar ; #badum
12 wide push | a:cry+row, int:grin+steeple | #oar ; #splash:.4
`.replace(' ; #honk', ' ; #horn:.4').replace("c.on('map') && !c.on('nomap')", ''),
};
D2.Q03 = {
  mood: 'office', title: 'NEVER GUESS\n*THIS*', end: { mode: 'market', who: 'c,int', arm: ['pray', 'hips'] }, stk: { q: "The interviewer's age", b: 37, k: 39 }, music: 'tense*.95', look: { bgt: [.7, .72, .8] },
  cast: { int: ['s4 h:long/brown t:suit/red/white l:red lash lips:red ear:gold', 0, -1.15, 0, { to: 'a' }], a: ['s2 h:quiff/ginger t:shirt/sky tie:red l:navy', -1.0, .7, 150, { to: 'int' }], b: ['s1 h:parted/blond t:suit/tan/white/brown l:tan', 0, .95, 180, { to: 'int' }], c: ['s7 h:locs/black t:turtle/purple l:char lash g', 1.0, .7, -150, { to: 'int' }] },
  set(s) {
    s.add(PR.room(9, 8, 4.4, { f: '#8a8f9c', w1: '#e8e4ea', skirt: '#b0a8b8' }), PR.table(2.4, .8, .76, '#ffffff', { z: -.3 }), PR.pic((g, w, h) => { g.fillStyle = '#c8202f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(w / 2, h / 2, h * .3, 0, TAU); g.fill(); }, 1.5, .9, -1.9, 3.2, -3.9), PR.clock(1.9, 3.1, -3.85, { h: 3, m: 5 }), PR.plant(2.6, -2.8, { h: 1.4 }), stkLogo(1.1, 0, 3.7, -3.85, 0, { bg: '#ffffff' })); const tin = s.prop('tin', G(C(.24, .24, .2, '#24346b', 0, 0, 0, 18), sign('BISCUITS', .36, .1, { d: .01, bg: '#24346b', c: '#ffd23f', font: 'InterX' }, 0, .1, .245))).at(.45, .77, -.3); s.add(tin); const lid = C(.25, .25, .05, '#d9a92f', .45, .98, -.3, 18); s.add(lid); const bis = N(4, i => C(.07, .07, .025, '#c98a4a', 0, 0, 0, 12)); s.add(bis); const ice = N(26, i => { const m = C(.05, 0, .3 + (i % 4) * .1, '#bfe6ff', 0, 0, 0, 5); m.at(-2.8 + (i % 13) * .47, 3.85 - (i % 4) * .1, -3.7 + Math.floor(i / 13) * 5.0); s.add(m); return m; }); const trap = s.prop('trap', G(B(.95, .02, .95, '#0a0a10', 0, .005, 0), ...[-1, 1].map(q => B(.03, .04, .95, '#ffd23f', q * .48, 0, 0)))).at(0, 0, .95); s.add(trap); s.cams.wide = { eye: [0, 2.0, 6.6], look: [0, 1.35, -.4], fov: 42 };
    const L = s.lk, k0 = [...L.key]; return (t, c) => { const f = c.on('cold') && !c.on('warm'); L.key = f ? [.7, .85, 1.2] : k0; ice.forEach(m => m.visible = f); bis.forEach((m, i) => { const q = cl((c.cue('cold') - .8 - i * .14) / .3); m.position.set(lerp(.1 + i * .02 - .35, .45, q), .79 + .35 * sin(q * PI) + q * .1, -.2 + (i % 2) * .1); m.visible = q < 1; }); lid.position.y = c.on('cold') && c.cue('cold') > 1.6 ? .97 : 1.35 + 0 * t; lid.position.x = c.on('cold') && c.cue('cold') > 1.6 ? .45 : .8; if (!c.on('cold')) lid.position.y = .78; const q = c.cue('drop'); trap.visible = q >= 0 && q < 2.2; const b = s.P.b.root; if (q >= 0) { b.position.y = -4 * q * q * 3; b.visible = q < .7; } };
  },
  shots: `
1 cu int push | int:smile+hips | #tick
.@Low cu int crash | int:evil+cross | #sting ; #thunder
2 wide crash | a:scared+behind, b:scared+pray, c:nerv | !cold ; #wind ; #creep
.@biscuits ins tin p10 d2 | - | #paper ; #thud@tin
3 cu a crash | a:nerv+pinch | pop:21–22~white~380~210 ; #squeak
4 cu int | int:flat+hips | pop:MORTGAGE~red~380~160 ; #scratch
5 cu b crash | b:happy+pinch | pop:70–…~red~380~210 ; #boom
6 wide crash | a:shock+gasp2, c:shock+gasp2, int:smug+hips | !drop ; #slide ; #thud@+.7
7 cu c push | c:think+chin | #tick
8 cu int | int:sus+chin | !warm ; pop:2009~yellow~380~260 ; #tick
9 cu c crash | c:focus+fingers | #tick
.@Thirty-seven cu c push | c:proud+pinch | pop:37–39~green~380~210 ; #ding
10 cu int crash | int:angry+pointcam | pop:39?!~red~380~250 ; #sting
11 cu c crash | c:shock+headhold | #wah
12 cu int push | int:laugh+shrug | #laugh:.5
.@thirty-eight two int,c | int:happy+give, c:star+cheer | pop:38~green~380~290 ; #fanfare
13 cu c push | c:proud+dust | #tick
.@build wide | c:grin+present, a:cry+droop | list:2009~+ 21~= 38^2.4 ; #ding
`.replace(' ; #creep', ''),
};
D2.Q04 = {
  mood: 'day', title: '787 GUESSED. ALL\nWRONG. *SPOT ON.*', end: { mode: 'market', who: 'lad,farm', arm: ['wow', 'x'].map((x, i) => i ? 'cross' : 'cheer') }, stk: { q: 'Weight of the ox, in pounds', b: '1,190', k: '1,210' }, music: 'folk*1.1', look: { key: [1.35, 1.15, .85], bgt: [.55, .75, .9], bgb: [.98, .94, .8] },
  cast: { farm: ['s2 h:side/brown t:vest/brown/cream l:tan hat:flat/tan w:1.3 mo:brown f:brown', -1.25, 1.0, 30, { to: 'ox' }], lad: ['s1 h:mop/ginger t:shirt/white l:brown hat:cap/grey', 1.2, 1.0, -30, { to: 'ox' }], gal: ['s1 h:ring/white t:suit/black/white/black l:black hat:top/black bigbeard:white g', 6, .6, -60, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(26, 20, '#8fb05a'), hill(-7, -11, 6, '#7a9a4a'), hill(6, -12, 8, '#9cc06a'), bunting(-3.2, 3.2, 3.8, -1.6), bunting(-3.2, 3.2, 3.3, -2.6), G(...N(8, i => wedge(0, 0, 0, '#fff'))).hide(), G(C(1.4, 1.5, 1.6, '#f4ead2', 0, 0, 0, 12), C(0, 1.7, 1.2, '#c8322b', 0, 1.6, 0, 12)).at(-2.9, 0, -4.4), G(C(1.2, 1.3, 1.5, '#f4ead2', 0, 0, 0, 12), C(0, 1.5, 1.1, '#24346b', 0, 1.5, 0, 12)).at(3.0, 0, -4.8), sign('GUESS THE OX · 1906', 2.4, .4, { bg: '#fffdf0', font: 'Serif' }, 0, 2.95, -.9), ...[-1, 1].map(q => C(.04, .04, 3, '#8a5a34', q * 1.2, 0, -.95)), stkLogo(.8, 0, 2.45, -.88, 0, { bg: '#fffdf0', d: .01 })); const c = '#8a4a2a'; const hd = G(R(.44, .46, .5, c, 0, -.2, .1, .12), R(.36, .22, .2, '#e8c8a8', 0, -.24, .36, .07), ...[-1, 1].map(q => G(S(.055, '#fff', 0, 0, 0, 1), S(.03, '#111', 0, 0, .035, 0)).at(q * .13, .08, .34)), ...[-1, 1].map(q => tube([[q * .16, .22, .05], [q * .42, .3, .05], [q * .48, .52, .08]], .045, '#f4ead2')), ...[-1, 1].map(q => S(.028, '#5a2a1a', q * .08, -.14, .47, 0)), ...[-1, 1].map(q => R(.2, .06, .1, c, q * .3, .1, 0, .03))).at(0, 1.35, .72); const ox = s.prop('ox', G(R(.95, .95, 1.7, c, 0, .62, -.1, .22), hd, ...[-1, 1].flatMap(a => [-1, 1].map(b => R(.22, .7, .24, shade(c, .85), a * .32, 0, b * .58 - .1, .05))))).at(0, 0, -.25); ox.rotation.y = .25; ox.hd = hd; s.add(ox); const cr = mob(s, 2, { x0: -2.6, x1: 2.6, z0: -1.9, dz: -.7, dy: .25, n: 6, seed: 1906, act: 'jump' }); const r = rng(8); const tk = N(63, i => { const m = G(B(.2, .12, .008, i === 31 ? '#ffd23f' : '#fffdf0'), i === 31 && texq(.18, .1, (g, w, h) => block(g, '1,207', 0, 0, w, h, { font: 'InterX' }), 0, .06, .006, 0, { cut: true, res: 900 })); m.v = [r() - .5, r(), r() - .5]; s.add(m); return m; }); s.prop('mid', tk[31]); s.add(PR.floor(10, 6, '#8fb05a').at(20, 0, 0), PR.wall(10, 5, '#f4ead2', 20, -1.4)); s.cam('tk', [20, 1.6, 6.0], [20, 1.55, 0], 36); s.cams.wide = { eye: [0, 1.85, 6.8], look: [0, 1.4, -.5], fov: 42 };
    return (t, c2) => { hd.rotation.x = .08 * sin(t * 2); hd.rotation.y = .2 * sin(t * .9); tk.forEach((m, i) => { m.visible = c2.on('tk'); const k = eo((c2.cue('line') - i * .012) / .5); const sx = 20 + m.v[0] * 3, sy = .4 + m.v[1] * 2.4; const col = i % 9, row = Math.floor(i / 9); m.position.set(lerp(sx, 18.95 + col * .26, k), lerp(sy, 2.35 - row * .22, k), m.v[2] * .3 * (1 - k)); m.rotation.z = (1 - k) * m.v[0] * 3; if (i === 31 && c2.on('mid')) { const e = eo(c2.cue('mid') / .4); m.scale.setScalar(1 + 5 * e); m.position.set(20, lerp(m.position.y, 1.7, e), .5); } else m.scale.setScalar(1); }); };
  },
  shots: `
1 wide push | farm:think+chin, lad:wow+point>ox | #cheer:.4 ; crowd:jump
.@guess ins ox p6 d1.0 crash | - | #moan:.4
2 cu farm crash | farm:proud+megaphone | pop:500!~white~380~260 ; #thud
3 cu lad crash | lad:star+cheer | pop:2,000!~white~380~240 ; #thud
4 wide | farm:smug+hips, lad:happy+wave | crowd:jump ; #tick
.@cider cu farm | farm:nerv+drink | #bubble
5 ms gal crash | gal:at>.0/1.2/0+sus+hips, farm:at>-9/9, lad:at>9/9 | #door ; box:Francis Galton~white~330
.@lined cam tk crash | - | !tk ; !line ; #cards ; #paper
.@middle cam tk crash | - | !mid ; #ding
6 cam tk | - | !mid ; pop:< 1% OFF~green~1040~180 ; #fanfare ; note:Galton, Nature, 1907: 787 tickets, middle guess 1,207 lb, actual 1,198 lb
7 wide crash | gal:at>30/0, farm:at>-1.25/1/30+angry+point>lad, lad:at>1.2/1/-30+angry+point>farm | #wrong
.@directions wide push | farm:sus+cross, lad:sus+cross | list:Too high~Too low~Cancels out^3 ; #tick ; #ding@cancelled
8 cu lad crash | lad:star+pointup | #ding
9 cu farm push | farm:flat+pointL | #scratch ; #laugh:.4@Derek
10 wide push | farm:proud+present, lad:proud+present | crowd:jump ; #cheer:.4
.@number ins ox p6 d1.0 | - | #badum
`,
};
import DQ from "./quant.mjs"; import DQ2 from "./quant2.mjs"; Object.assign(D2, DQ, DQ2);
// QQ501H: the scene of QQ501 with a new hook and CTA (reels/vary_hooks.txt, kit/vary.py)
for (const s of JSON.parse(readFileSync(new URL('./scripts.json', import.meta.url), 'utf8'))) { const b = /^(QQ\d+)H$/.exec(s.id); if (b && D2[b[1]]) D2[s.id] = s.chips ? { ...D2[b[1]], feats: s.chips } : D2[b[1]]; }
export default D2;
