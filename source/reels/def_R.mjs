import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
D2.R01 = {
  place: 'INTERVIEW|OPTIVER',
  mood: 'warm', title: '*"WHY TRADING?"*', end: { mode: 'hire', who: 'you,th', arm: ['thumbs', 'write'] }, stk: { q: 'Why trading?' }, music: 'lofi*.95',
  cast: { you: ['s6 h:crop/black t:hoodie/orange l:navy f:white', -.75, .35, 40, { to: 'th', seat: .5, base: 'sit' }], th: ['s1 h:bun/grey t:turtle/olive l:brown g:round ear:gold wr', .95, .15, -45, { to: 'you', seat: .5, base: 'sit', arm: 'write' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.2, { f: '#a5744a', w1: '#8fae9a', skirt: '#f4ead2' }), G(R(2.2, .34, .85, '#8e4a3a', 0, .12, 0, .1), R(.5, .6, .8, '#a5583f', -.95, .3, 0, .14), R(.6, .16, .6, '#f2d9a8', -.7, .46, 0, .07)).at(-.85, 0, -.05), PR.armchair(1.0, -.15, { c: '#2f4a5a', ry: -.6 }), PR.shelf(-2.7, -3.1, { c: '#5a3a28' }), PR.plant(2.7, -2.4, { h: 1.6 }), PR.lampF(1.9, -1.3, { c: '#f2c14e' }), PR.pic((g, w, h) => { g.fillStyle = '#fffdf0'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1626'; for (let i = 0; i < 26; i++) { const a = i * 2.4, q = (i % 6) / 6; for (const m of [-1, 1]) { g.beginPath(); g.ellipse(w / 2 + m * w * .32 * q, h * (.2 + .6 * ((i * .37) % 1)), w * .07, h * .08, a, 0, TAU); g.fill(); } } }, 1.1, .9, 0, 2.9, -3.4), PR.table(.6, .5, .5, '#6b4226', { x: 0, z: .9, r: 1 }), R(.2, .1, .14, '#7fb4e6', 0, .5, .9, .02), stkLogo(.7, -1.55, 3.0, -3.4, 0, { bg: '#ffffff' })); const pad = s.prop('pad', G(B(.36, .46, .02, '#ffe9a0', 0, 0, 0), texq(.32, .42, (g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#ffe9a0'; g.fillRect(0, 0, w, h); block(g, c.on('pad2') ? 'MONEY' : 'money', w * .1, h * .2, w * .8, h * .3, { font: 'Marker' }); if (c.on('pad2')) { g.fillStyle = '#c8202f'; g.fillRect(w * .12, h * .55, w * .76, h * .03); g.fillRect(w * .12, h * .63, w * .76, h * .03); } }, 0, .23, .012, 0, { dyn: 1, res: 700 }))).at(.0, 1.35, 1.2); s.add(pad); const bd = s.prop('bd', scrn(s, (g, w, h, c, t) => { g.fillStyle = '#1f3a2a'; g.fillRect(0, 0, w, h); const q = c.cue('odds'); block(g, 'HALLS SWEEPSTAKE', w * .04, h * .04, w * .92, h * .16, { font: 'Marker', c: '#ffd23f' }); [['Brazil', [5, 4, 3, 2]], ['France', [6, 6, 7, 8]], ['Wales', [50, 60, 80, 100]]].forEach(([n, o], i) => { const v = o[Math.min(3, Math.max(0, Math.floor(q / .5)))]; block(g, n, w * .06, h * (.28 + i * .22), w * .5, h * .17, { font: 'Marker', c: '#fff', al: 'left' }); block(g, v + ' / 1', w * .56, h * (.28 + i * .22), w * .4, h * .17, { font: 'Marker', c: i ? '#fff' : '#ff8a7a', al: 'right' }); }); }, 0, 2.55, -1.2, 0, { w: 2.2, h: 1.3 })); s.add(bd); s.cams.wide = { eye: [0, 1.7, 5.9], look: [.05, 1.15, -.3], fov: 42 };
    return (t, c) => { s.now = t; pad.visible = c.on('pad') && !c.on('nopad'); bd.visible = c.on('odds') && !c.on('noodds'); };
  },
  shots: `
1 wide push | you:smile+rest, th:smile+write | #clock ; #scrib
.@trading cu th crash | th:sus+chin | #ding
2 cu you crash | you:grin+rub | pop:THE MONEY~green~380~170 ; #cash
3 cu th push | th:sus+steeple | #clock
4 cu you | you:nerv+shrug | #squeak
5 cu th | th:flat+write | #scrib
6 cu you | you:proud+pinch | #cash
7 ins pad p4 d1.5 crash | - | !pad ; #scrib
.@Twice ins pad p4 d1.3 crash | - | !pad2 ; #scrib ; #sting
8 cu you push | you:sigh+headhold | !nopad ; #tick
.@Everyone ins bd p2 d.95 crash | - | !odds ; #cash
.@changing ins bd p2 d.9 | - | #count
.@wrong cu you crash | you:rage+flail | !noodds ; #crash
.@couldn't cu you push | you:star+talk | #heart
9 cu th crash | th:shock+pointcam | #ding
10 two you,th push d1.12 | you:happy+dust, th:smile+nod | pop:UNPAID = REAL~yellow~380~150 ; #ding
11 cu th crash | th:smug+offer | pop:£90~red~380~260 ; #cash ; #badum
`.replace('you:sigh+headhold', 'you:tired+headhold'),
};
D2.R02 = {
  place: 'INTERVIEW|BANK OF AMERICA',
  mood: 'stage', title: '"TELL ME ABOUT\n*A CONFLICT"*', end: { mode: 'hire', who: 'you,coach', arm: ['cheer', 'thumbs2'] }, stk: { q: 'Tell me about a conflict in your team.' }, music: 'march*1.05',
  cast: { you: ['s2 h:buzz/brown t:tee/white l:shorts/red glove:red f:black', -.35, .2, 20, { to: 'coach' }], coach: ['s3 h:ring/grey t:sweater/grey l:navy hat:beanie/navy w:1.25 mo:grey', -1.45, 1.05, 50, { to: 'you' }], ref: ['s1 h:slick/black t:shirt/white l:black bow', 1.0, .1, -40, { to: 'you' }] },
  set(s) {
    s.add(PR.floor(20, 16, '#14121c'), R(5.4, .5, 4.6, '#2f5bff', 0, -.52, 0, .03), B(5.2, .02, 4.4, '#e8e4dc', 0, -.02, 0), stkLogo(2.4, 0, 0, 0, 0, { bg: '#e8e4dc', d: 0 }).rx(-PI / 2).at(0, .012, .9), ...[[-2.4, -2.0], [2.4, -2.0]].map((p, i) => C(.09, .09, 1.6, i ? '#e0383e' : '#2f5bff', p[0], 0, p[1])), ...N(3, i => rod([-2.4, .55 + i * .42, -2.0], [2.4, .55 + i * .42, -2.0], .025, ['#e0383e', '#ffffff', '#2f5bff'][i])), ...[-1, 1].flatMap(q => N(3, i => rod([q * 2.4, .55 + i * .42, -2.0], [q * 2.4, .55 + i * .42, 1.4], .025, ['#e0383e', '#ffffff', '#2f5bff'][i]))), ...[-1, 1].map(q => PR.spot(q * 2.4, 5.4, 0, q * .3, 0, '#fff3c4', { op: .1, r: 1.6 })), PR.stool(-1.95, .5, { h: .5 }), G(C(.2, .2, .06, '#d9a92f', 0, 0, 0, 18).rx(PI / 2)).at(1.9, 1.9, -1.9)); mob(s, 3, { x0: -3, x1: 3, z0: -3.0, dz: -.7, dy: .3, y0: -.3, n: 9, seed: 71, act: 'jump' }); const n = s.prop('n', lab(s, (c, t) => c.on('win') ? 'WIN' : c.on('n5') ? '5' : c.on('n4') ? '4' : c.on('n3') ? '3' : c.on('n2') ? '2' : c.on('n1') ? '1' : 'ROUND 1', 1.3, .55, 0, 3.3, -2.0, 0, { bg: '#0d1018', c: '#ffd23f', font: 'Mono' })); s.add(n); const w = G(R(.32, .1, .16, '#1b1626', 0, 0, 0, .04)); s.mark('dn', -.35, .2, 20); s.cams.wide = { eye: [0, 1.7, 6.2], look: [0, 1.3, -.3], fov: 42 };
    return (t, c) => { const d = vis(c, 'ko', 'up'); const p = s.P.you.root; if (d) { const k = eo(c.cue('ko') / .3); p.rotation.x = -1.45 * k; p.position.y = .16 * k; p.position.z = .5; } else p.rotation.x = 0; };
  },
  shots: `
1 wide push | you:focus+fist, ref:flat+hips, coach:sus+cross | #bell ; crowd:jump ; #cheer:.4
.@conflict cu you crash | you:nerv+look>cam | #ding
2 cu you | you:smug+shrug | #tick
.@have wide crash shake | you:ko, coach:shock+headhold, ref:shock | !ko ; #hit ; #boom
3 cu ref crash | ref:rage+count | !n1 ; !n2@Two ; !n3@Three ; #thud ; #thud@Two ; #thud@Three
4 cu coach crash | coach:rage+megaphone | #horn:.4
5 cu you crash | you:rage+pointup | !up ; #tick
.@right wide crash shake | you:ko, ref:shock | !ko ; #hit ; #boom
6 cu ref | ref:rage+count | !n4 ; !n5@Five ; #thud ; #thud@Five
7 cu coach | coach:cry+facepalm | #wah
8 cu you crash | you:focus+fist | !up ; #sting
.@asked cu you push | you:think+talk | #tick
.@deadline cu you | you:proud+pinch | pop:THE DEADLINE~yellow~380~150 ; #ding
.@split wide | you:happy+present, ref:wow+gasp, coach:star+fist | #ding
.@finished cu you crash | you:star+cheer | pop:1 DAY EARLY~green~380~150 ; #cheer
9 wide crash | you:proud+bothup, ref:happy+clap, coach:cry+cheer | !win ; #bell ; #bell@+.35 ; #bell@+.7 ; conf ; crowd:jump
10 cu coach push | coach:star+count | list:What he wanted~What you did~How it ended^2.8 ; #tick ; #tick@did ; #ding@ended
11 two you,ref | you:happy+hug, ref:happy+thumbs | #ding
`,
};
D2.R03 = {
  place: 'INTERVIEW|FIDELITY',
  mood: 'day', title: '"WHAT STOCK\n*WOULD YOU BUY?"*', end: { mode: 'hire', who: 'you,st', arm: ['hold', 'present'].map((x, i) => i ? x : 'proud').map(x => x === 'proud' ? 'hips' : x) }, stk: { q: 'What stock would you buy, and why?' }, music: 'funk*1.05',
  cast: { st: ['s1 h:slick/ginger t:apron/green/white l:brown hat:flat/grey w:1.35 mo:ginger red', 0, -.75, 0, { to: 'you' }], you: ['s5 h:pony/black t:suit/navy/white l:navy lash lan:royal/ME', .85, 1.15, -150, { to: 'st' }] },
  set(s) {
    const fr = (c, x, z, n = 9, r = .09) => G(R(.62, .14, .5, '#a5744a', 0, 0, 0, .02), ...N(n, i => S(r, c, -.2 + (i % 3) * .2, .17 + (i > 8 ? .12 : 0), -.14 + Math.floor((i % 9) / 3) * .15, 1))).at(x, .92, z).rx(.22);
    s.add(PR.floor(18, 12, '#9aa0a8'), PR.wall(14, 5, '#b5785a', 0, -3.4), stall(0, -.15, { w: 2.9, d: 1.0, h: 2.75, c: '#1f9d55', c2: '#fffdf0', tx: 'FRESH STOCK' }), fr('#e0383e', -1.0, -.05), fr('#ff9b3d', -.33, -.05), fr('#7fc24a', .33, -.05), fr('#ffd23f', 1.0, -.05), stkPoster('FRESH\nDAILY', .8, 1.1, 2.3, 3.0, -3.3), sign('OPEN', .7, .3, { bg: '#e0383e', c: '#fff' }, -2.2, 2.6, -3.3), barrel('#6a8a5a', 'KALE').at(-1.9, 0, .5), ...N(7, i => S(.16, '#2f7d3e', -1.9 + cos(i) * .16, .86, .5 + sin(i) * .16, 1))); const pr = s.prop('pr', PR.monitor(PR.chart({ up: 1, seed: 8, label: 'BIG AI CO' }), 0, 0, 0, 0, { w: 1.5, h: .95, stand: 0 })).at(-.45, 1.75, 1.0); s.add(pr); const mel = G(S(.24, '#4f9a3a', 0, .22, 0, 2).sc(1.15, 1, 1), ...N(6, i => T(.236, .012, '#2f6a2a', 0, .22, 0, 18).ry(i * PI / 6).sc(1.15, 1, 1)), C(.02, .03, .06, '#6b4226', 0, .45, 0, 5)); const m = s.prop('mel', mel, [0, -.12, .1, 0, 0, 0, 1]).at(1.75, .0, .75); s.add(crate(.5, '#c8a06a').at(1.75, -.5, .75)); const bx = N(9, i => { const c = crate(.34, i % 2 ? '#d9b27c' : '#c8a06a'); c.at(-.55 + (i % 3) * .37, .02 + Math.floor(i / 3) * .35, 1.5); s.add(c); return c; }); s.prop('bx', bx[4]); s.cams.wide = { eye: [0, 1.95, 6.8], look: [0, 1.45, -.2], fov: 42 };
    return (t, c) => { pr.visible = c.on('ai') && !c.on('noai'); const k = c.on('bx') ? Math.floor(c.cue('bx') * 7) : 0; bx.forEach((b, i) => b.visible = c.on('bx') && !c.on('nobx') && i <= k); mel.visible = true; };
  },
  shots: `
1 wide push | st:happy+wave, you:smile+look>st | #tick
.@stock cu st | st:smug+hips | #ding
2 cu st push | st:grin+present | #horn:.3
3 cu you crash | you:star+pointup | #ding
.@gone ins pr p2 d1.05 crash | - | !ai ; #slideup
4 cu st crash | st:flat+cross | !noai ; pop:MY RENT~red~380~200 ; #scratch
5 cu you | you:nerv+shrug | #squeak
6 cu st crash | st:flat+pointL | pop:KALE~green~380~250 ; #badum
7 cu you push | you:think+chin | #tick
.@This ms you crash | you:focus+both+hold=mel | #thud
.@dropped cu you | you:sus+hold=mel | pop:−33%~red~380~230 ; #slide
.@counted wide crash | you:proud+hold=mel, st:wow+look>you | !bx ; #count
.@more cu you crash | you:smug+hold=mel | pop:MORE BOXES~green~380~160 ; #ding
8 cu st | st:sus+chin | !nobx ; #clock
9 cu you push | you:focus+stop | pop:I'M OUT~yellow~380~200@out ; #tick
10 wide | you:proud+hold=mel, st:happy+nod | list:What everyone thinks~What you've seen~What changes your mind^3.4 ; #tick ; #tick@seen ; #ding@mind
11 cu st crash | st:star+clap | #fanfare
`,
};
D2.R04 = {
  place: 'INTERVIEW|NOMURA',
  mood: 'dusk', title: '"ANY QUESTIONS\n*FOR US?"*', end: { mode: 'hire', who: 'you,sh', arm: ['hips', 'thumbs'] }, stk: { q: 'Any questions for us?' }, music: 'western*.95', look: { key: [1.6, 1.0, .6] },
  cast: { sh: ['s3 h:slick/grey t:vest/brown/cream l:tan hat:cowboy/brown mo:grey bigbeard:grey wr medal:gold', 1.0, .1, -40, { to: 'you' }], you: ['s8 h:curtain/black t:suit/char/white/navy l:char', -1.0, .4, 40, { to: 'sh' }], pi: ['s1 h:bald t:vest/red/white l:black hat:bowler/black mo:black', -1.7, -1.5, 90, { to: 'none', nolook: 1, seat: .5, base: 'sit', arm: 'typefast' }], bar: ['s4 h:curly/red t:dress/wine/black lash lips:red', 1.7, -1.75, -20, { to: 'you', arm: 'wipe' }] },
  set(s) {
    s.add(PR.planks(9, 8, '#8a5a34', { n: 12 }), PR.wall(9, 5, '#a5744a', 0, -2.8), ...N(9, i => B(.03, 5, .02, '#7a5230', -4 + i, 0, -2.73)), R(2.2, 1.05, .5, '#6b3f22', 1.7, 0, -1.2, .03), ...N(3, j => B(2.2, .06, .3, '#5a3420', 1.7, 1.3 + j * .55, -2.55)), ...N(24, i => PR.bottle(.72 + (i % 8) * .27, 1.36 + Math.floor(i / 8) * .55, -2.55, ['#2f7d3e', '#8a5a2a', '#b5283a', '#d9a92f'][i * 7 % 4], .36)), G(R(1.3, 1.25, .5, '#4a2818', 0, 0, 0, .04), B(1.2, .08, .3, '#fffdf0', 0, .72, .35), ...N(12, i => B(.04, .03, .18, '#1b1626', -.52 + i * .095, .8, .3))).at(-1.0, 0, -1.5).ry(-PI / 2), sign('SALOON', 1.8, .5, { bg: '#5a3420', c: '#ffd98a', font: 'Serif' }, 0, 4.0, -2.7), stkLogo(1.1, 0, 3.2, -2.68, 0, { bg: '#5a3420', c1: '#fff', c2: '#ffd98a', m: '#ffd98a' }), PR.pend(0, 5, -.4, { c: '#5a3420', len: 1.2 })); const tw = s.prop('tw', G(S(.34, '#b08a50', 0, 0, 0, 1), ...N(9, i => T(.32, .02, '#8a6a3a', 0, 0, 0, 10).ry(i * .7).rx(i)))); s.add(tw); const hs = s.prop('hs', PR.horse({ c: '#7a4a2a' })).at(.15, 0, -2.0).ry(.5); hs.sc(.95); s.add(hs); s.cams.wide = { eye: [0, 1.85, 6.6], look: [0, 1.4, -.5], fov: 42 };
    return (t, c) => { const q = c.cue('tw'); tw.visible = q >= 0 && q < 2.6; tw.position.set(-3 + q * 2.5, .34 + .25 * abs(sin(q * 5)), 1.3); tw.rotation.z = -q * 7; const h = c.cue('hl'); hs.visible = !(h > 1.1); if (h >= 0) { hs.position.x = .15 + h * 3.6; hs.rotation.y = PI / 2; } hs.head.rotation.x = .1 * sin(t * 1.4); };
  },
  shots: `
1 wide push | sh:sus+hips, you:nerv, bar:flat+wipe | #whistle ; box:12:00~white~330
.@say cu sh crash | sh:smug+pointcam | #sting
2 cu you crash | you:smile+shrug | #tick
3 wide crash | pi:shock+rest+look>you, sh:flat+cross, bar:shock+gasp2 | !tw ; #scratch ; #wind
4 cu you | you:nerv+fingers | #squeak
5 wide crash | pi:walk>-3.6/-.6/-90~1.2+sad+droop, sh:dead+cross | #door ; #wah
6 cu you crash | you:cringe+shrug | #flatline:.5
7 wide crash | pi:at>-20/0, sh:rage+facepalm | !hl ; #train:.2 ; #wah
8 cu you push | you:focus+chin | #clock
.@week cu you crash | you:proud+talk | pop:WEEK ONE~yellow~380~180 ; #ding
9 cu sh crash | sh:shock+gasp | #flatline:.4
.@quiet wide | bar:wow+gasp, sh:shock+headhold | #wind
10 cu sh push | sh:happy+present | #ding
11 cu bar | bar:grin+pointcam | #coin ; #badum
12 two you,sh | you:proud+hips, sh:grin+thumbs | list:Bring three~About the work^2.4 ; #tick ; #ding@work
`,
};
D2.R05 = {
  place: 'INTERVIEW|LAZARD',
  mood: 'day', title: '"WALK ME THROUGH\n*YOUR CV"*', end: { mode: 'cv', who: 'you,dr', arm: ['megaphone', 'steer'] }, stk: { from: 34, to: 88, lines: ['3 stops, not 11', 'What changed', 'Why here'] }, music: 'bossa*1.1',
  cast: { you: ['s2 h:side/sand t:suit/red/white/navy l:white lan:red/GUIDE', 0, -1.2, 0, { to: 'cam', y: 1.5 }], p: ['s1 h:bob/white t:puffer/lilac l:tan wr g hat:bucket/yellow', -.6, .55, 170, { to: 'you', y: 1.5, seat: .4, base: 'sit' }], dr: ['s3 h:crop/grey t:shirt/navy l:navy hat:cap/navy mo:grey w:1.2', 20, 0, 0, { to: 'cam', seat: .5, base: 'sit', arm: 'steer', y: .3 }] },
  set(s) {
    s.add(B(3.2, .12, 6.4, '#c8202f', 0, 1.38, -.4), B(3.3, 1.4, 6.4, '#c8202f', 0, 0, -.4), ...[-1, 1].map(q => B(.08, .55, 6.4, '#c8202f', q * 1.6, 1.5, -.4)), B(3.2, .55, .08, '#c8202f', 0, 1.5, -3.5), stkLogo(2.0, 0, 1.95, -3.44, 0, { bg: '#c8202f', c1: '#fff', c2: '#fff', m: '#fff', d: .01 })); const seats = [[-.75, .5], [.75, .5], [-.75, 1.4], [.75, 1.4]]; s.add(...seats.map(p => G(R(.7, .1, .5, '#24346b', 0, .36, 0, .04), R(.7, .55, .1, '#24346b', 0, .4, .3, .04)).at(p[0], 1.5, p[1]))); const pas = [['s4 h:crop/black t:tee/mint l:navy', .75, .5], ['s1 h:long/ginger t:sweater/gold l:navy', -.95, 1.4], ['s7 h:afro/black t:hoodie/teal l:char', .75, 1.4]].map(a => s.extra(a[0], a[1], a[2], 180, { y: 1.5, sit: .4, act: 'idle' })); const mk = (tx, c, w = 2.1) => { const g = G(C(.05, .05, 2.2, '#8a8d96'), sign(tx, w, .75, { bg: c, c: '#fff', font: 'InterX' }, 0, 2.7, 0)); s.add(g); return g; }; const sg = [mk('2019\nGCSE GEOGRAPHY', '#7a4a2a'), mk('BRONZE D of E\nLOST: 4 HOURS', '#a5692a'), mk('DEPUTY FORM\nCAPTAIN', '#5a5f6e'), mk('MATHS →\nECONOMICS', '#2f5bff'), mk('SOCIETY:\nSOLD TICKETS', '#1f9d55'), mk('THIS JOB', '#d9a92f')]; const carp = G(B(2.6, .05, 1.8, '#5a5f6e'), ...N(4, i => B(.04, .02, 1.4, '#fff', -1 + i * .65, .05, 0)), PR.car(-.7, 0, { c: '#8fb0d8' }).sc(.6), PR.car(.6, .1, { c: '#e8e4dc' }).sc(.6)); s.add(carp); const bin = PR.bin(0, 0, { h: .9, r: .3 }); s.add(bin); s.add(PR.floor(60, 30, '#8a8f98'), ...N(8, i => PR.tower(-14 + i * 4, -13 - (i % 2) * 2, { h: 7 + (i * 5 % 5), w: 2.4, c: ['#c9a88a', '#b0b8c8', '#c8907a'][i % 3], seed: i }))); s.add(PR.floor(4, 4, '#3a3d48').at(20, 0, 0), PR.wall(4, 4, '#c8202f', 20, -1.2), Q(2.2, 1.2, '#bfe0f0', 20, 2.6, -1.1), T(.34, .04, '#1b1626', 20, 1.15, .55, 18).rx(-.6), R(.8, .6, .2, '#23252f', 20, .3, .8, .04)); s.cam('low', [2.4, .9, 9.2], [0, 1.9, 0], 44); s.cams.wide = { eye: [.2, 3.6, 5.6], look: [0, 2.6, -.8], fov: 44 };
    return (t, c) => { const cur = c.on('s6') ? 5 : c.on('s5') ? 4 : c.on('s4') ? 3 : c.on('s3') ? 2 : c.on('s2') ? 1 : c.on('s1') ? 0 : -1; sg.forEach((g, i) => { g.visible = i === cur; const q = c.cue('s' + (i + 1)); g.position.set(-2.15 + (i % 2) * 4.3, .6, lerp(-6, -2.6, cl(q / 2.6))); g.position.set(0, 1.55, lerp(-8.5, -4.0, eo(q / 1.2))); }); carp.visible = cur === 0; carp.position.set(1.0, 2.0, -5.0); bin.visible = cur === 2; bin.position.set(-.5, 1.6, -4.3); const j = c.on('jump') && !c.on('s4'); pas.forEach((e, i) => { e.visible = true; if (j) { const q = Math.max(0, c.cue('jump') - i * .25); e.position.x = [.75, -.95, .75][i] + [1, -1, 1][i] * q * 2.4; e.position.y = 1.5 + 1.1 * q - 3.4 * q * q; } else { e.position.set([.75, -.95, .75][i], 1.5, [.5, 1.4, 1.4][i]); } }); };
  },
  shots: `
1 cu dr crash | dr:smile+steer | #engine ; #horn
.@Walk wide push | you:happy+wave, p:smile | #bell
2 cu you push | you:grin+megaphone | #ding
.@On wide crash | you:happy+pointL | !s1 ; #tick
3 wide | you:proud+present, p:flat+scan | #crickets ; #wah@car
4 cu you | you:happy+megaphone | #tick
.@bronze wide crash | you:proud+pointL | !s2 ; #tick
.@lost cu you crash | you:nerv+fingers | #clock
5 cu p crash | p:sad+look>cam | #badum
6 wide crash | you:proud+hips | !s3 ; #tick
7 wide crash | you:shock+look>right, p:tired | !jump ; #whoosh ; #splat ; #whoosh@jumping
8 cu dr crash | dr:rage+megaphone | pop:3 STOPS~yellow~380~200 ; #horn
9 cu you crash | you:focus+fist | #sting
.@liked wide crash | you:happy+pointL, p:happy | !s4 ; #ding
.@ran wide | you:happy+point | !s5 ; #ding
.@now cu you push | you:star+present | !s6 ; pop:NOW THIS~green~380~200 ; #ding
10 wide crash | you:proud+cheer, p:happy+clap | !s6 ; list:Started~Changed~Why here^2.8 ; #tick ; #tick@changed ; #bell@Ding
`.replace(' #crickets ;', '').replace(' #splat ;', ''),
};
D2.R06 = {
  place: 'INTERVIEW|JEFFERIES',
  mood: 'storm', title: '"HOW DO YOU\n*HANDLE PRESSURE?"*', end: { mode: 'hire', who: 'you,cap', arm: ['salute', 'cross'] }, stk: { q: 'How do you handle pressure?' }, music: 'heist*1.05', look: { key: [1.55, 1.3, 1.1], sky: [.62, .68, .78], bgt: [.05, .08, .12], bgb: [.1, .16, .2] },
  cast: { cap: ['s1 h:ring/ginger t:turtle/navy l:navy hat:police/white bigbeard:ginger w:1.25', .75, -.25, -30, { to: 'you' }], you: ['s4 h:parted/black t:sweater/red l:char lan:white/INTERN', -.8, .45, 35, { to: 'cap' }] },
  set(s) {
    const tb = G(...N(9, i => T(2.35, .09, '#6b7a5a', 0, 1.7, -2.6 + i * .7, 22)), lathe([[2.4, 0], [2.4, 6.4]], '#4a5644', 0, 0, 0, 22).rx(PI / 2).at(0, 1.7, -3.2)); tb.isWall = false; s.add(B(3.8, .1, 7, '#3a4236', 0, -.1, 0), tb, C(.95, .95, .2, '#5a6650', 0, 0, 0, 22).rx(PI / 2).at(0, 1.75, -2.95), T(.95, .08, '#c98a3a', 0, 1.75, -2.8, 24), T(.32, .05, '#c98a3a', 0, 1.75, -2.65, 16), ...[-1, 1].map(q => tube([[q * 1.7, .4, -2.8], [q * 1.9, 1.8, -1], [q * 1.7, 2.9, 1]], .07, q < 0 ? '#c98a3a' : '#c8322b')), stkLogo(.9, -1.25, 2.6, -2.7, .2, { bg: '#ffffff' })); const per = s.prop('per', G(C(.09, .09, 2.2, '#8a909e', 0, 1.5, 0, 10), B(.6, .06, .06, '#c98a3a', 0, 1.6, .05), B(.26, .22, .2, '#5a5f6e', 0, 1.62, .1))).at(.2, 0, -1.3); s.add(per); const dg = s.prop('dg', PR.digi(t => { const c = s.ctl(t); return (c.on('up') ? Math.max(0, 300 - Math.floor(c.cue('up') * 260)) : c.on('d3') ? 300 : c.on('d2') ? 200 : c.on('d1') ? 100 : 0) + ' m'; }, 1.0, .4, -.0, 3.05, -1.9, 0, { c: '#ff5a5a' })); s.add(dg); const lt = S(.14, '#ff3a3a!', 1.2, 3.0, -1.4, 1); s.add(lt); const bolts = N(5, i => { const m = C(.05, .05, .1, '#c98a3a', 0, 0, 0, 6); s.add(m); return m; }); const jet = N(3, i => { const p = PR.rain(16, .3, 1.8, .3, { c: '#8fd0ff@.8', len: .3, sp: 6, slant: 0 }); s.add(p); return p; }); const wat = B(3.8, .02, 7, '#4a90b8@.6', 0, 0, 0); s.add(wat); s.rig = [tb]; s.cams.wide = t => { const c = s.ctl(t); const a = c.on('d2') && !c.on('up') ? .22 : c.on('d1') && !c.on('up') ? .07 : 0; return { eye: [0, 1.75, 6.2], look: [a * 2, 1.5 + a, -.4], fov: 42 }; };
    return (t, c) => { const d = c.on('up') ? 0 : c.on('d3') ? 3 : c.on('d2') ? 2 : c.on('d1') ? 1 : 0; lt.visible = d > 0 && Math.floor(t * 4) % 2 === 0; bolts.forEach((m, i) => { const q = c.cue('bolt') - i * .5; m.visible = q >= 0 && q < 1; m.position.set(-1.4 + q * 3 + i * .1, 2.4 - 1.2 * q * q, .3 - i * .2); m.rotation.z = q * 20; }); jet.forEach((p, i) => { p.visible = d > i; p.at([-1.5, 1.4, -.2][i], .9, [-1, -.4, -1.8][i]); p.run(t); }); wat.position.y = c.on('up') ? 0 : d * .16 + .02 * sin(t * 3); wat.visible = d > 0; };
  }, vfx: { cap: 'hall' },
  shots: `
1 wide push | cap:angry+cross, you:nerv | #rumble ; #bubble
.@pressure cu you | you:nerv+look>cam | #ding
2 cu cap crash | cap:rage+pointL | !d1 ; #alarm:.5
.@One wide crash quake | cap:rage+hips, you:scared+look>up | !d1 ; #siren:.4
3 cu you crash | you:smug+hips | #tick
4 wide crash shake | you:shock+look>up, cap:angry | !bolt ; #coin ; #steam
5 cu cap crash | cap:rage+megaphone | !d2 ; pop:200 m~red~380~230 ; #boom
6 cu you | you:closed+pray | #steam
7 wide dutch crash quake | you:scared+flail, cap:angry+hips | !d2 ; !bolt ; #crash
8 cu cap crash | cap:rage+jab | !d3 ; pop:300 m~red~380~230 ; #alarm
9 cu you crash | you:focus+fist | #sting
.@wrote cu you push | you:focus+write | #scrib
.@fixed cu you | you:proud+fingers | pop:TOP 2~yellow~380~240 ; #ding
.@Two#2 cu you crash | you:star+cheer | pop:200 CAME~green~380~190 ; #cheer
.@Nobody cu you | you:smug+dust | #tick
10 wide crash | cap:star+pointup, you:happy+cheer | !up ; #lift ; #fanfare
11 cu cap | cap:flat+stop | #tick
.@day two you,cap push | cap:proud+nod, you:smile+salute | #ding
`,
};
import DRN from "./renn.mjs"; Object.assign(D2, DRN);
export default D2;
