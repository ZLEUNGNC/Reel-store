import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const { STK, card, txt } = U;
D2.F01 = {
  capY: 1405,
  mood: 'court', title: '99% ACCURATE.\n*SO IS HE GUILTY?*', end: { mode: 'puzzle', who: 'm,you', arm: ['shrug', 'think'] }, stk: { q: '99% accurate alarm, 1 in 1,000 cheat. Chance he cheated?', a: ['99%', '50%', '9%'], ok: 2 }, music: 'tense*1.1', foot: false, vfx: { p: 'hall' },
  cast: { m: ['s4 h:mop/black t:hoodie/mint l:navy', -.05, -.2, 0, { base: 'sit', seat: .46, to: 'you', arm: 'desk' }], you: ['s1 h:quiff/blond t:robe/black/white', 1.15, .55, -40, { to: 'm' }], p: ['s7 h:slick/grey t:robe/red/white hat:wig/white//long wr g:gold', -1.25, -.85, 25, { to: 'm', y: .55, base: 'sit', seat: .5, arm: 'desk' }] },
  set(s) {
    s.add(PR.room(9, 7, 5.4, { f: '#7a4a30', w1: '#8a5a3c', skirt: '#4a2a1a', rail: '#5a3420' }), R(2.0, 1.4, .8, '#5b3420', -1.25, 0, -.3, .05), R(2.2, .1, .95, '#7a4a2f', -1.25, 1.38, -.3, .03), R(1.5, .95, .1, '#5b3420', -.05, 0, .35, .03), R(1.6, .07, .3, '#7a4a2f', -.05, .92, .35, .02), sign('MOOT COURT', 2.2, .4, { bg: '#3b2018', c: '#f2c14e', font: 'Serif' }, 0, 4.5, -3.4), T(.5, .07, '#d9a92f', -1.25, 3.2, -3.4, 20)); const al = s.prop('al', G(C(.16, .2, .12, '#3a3d48', 0, 0, 0, 12), S(.15, '#ff3a3a!', 0, .14, 0, 1))).at(-.05, 2.2, .3); const cone = C(.02, .8, 1.8, '#ff3a3a+@.12', -.05, .4, .3, 16); s.add(cone); s.prop('gav', G(C(.05, .05, .16, '#5b3522', 0, 0, 0, 8).rz(PI / 2).at(.08, .3, 0), C(.014, .014, .3, '#8a5a34')), [0, 0, .04, .8, 0, 0]).at(0, -6, 0); PR.crowd(s, 2, { x0: -3.4, x1: 3.4, z0: -2.2, dz: -.8, y0: .1, dy: .3, n: 7, sit: .46, seed: 161 }, randSpec); s.cams.wide = { eye: [.1, 2.0, 6.2], look: [0, 1.5, -.2], fov: 42 };
    return (t, c) => { const on = c.on('al') && !c.on('noal'); al.children[1].visible = !on || t % .36 < .2; cone.visible = on && t % .36 < .2; al.rotation.y = t * 6; };
  },
  hud(g, t, c) { const s = c.show, a = s.wt(6, 'test'), e = s.u[6].s; if (t < a || t > s.u[7].e) return; const k1 = s.wt(6, 'catches'), k2 = s.wt(6, 'flags'); const cols = 40, rows = 25; const X = 130, Y = 215, z = 20.5; card(g, 100, 185, 880, rows * z + 60, { r: 30, bg: '#14182c', bc: STK.navy, bw: 6, sh: 11 }); const r = rng(5); const idx = N(1000, i => i).sort(() => r() - .5); const good = new Set(idx.slice(0, 1)), bad = new Set(idx.slice(1, 11)); for (let i = 0; i < 1000; i++) { const x = X + (i % cols) * z + 10, y = Y + Math.floor(i / cols) * z + 10; const G1 = good.has(i) && t > k1, B1 = bad.has(i) && t > k2 + (i % 7) * .05; g.fillStyle = G1 ? '#4be08a' : B1 ? '#ff5a5a' : '#46508a'; const q = G1 || B1 ? 9.5 : 5.2; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); } txt(g, '1 dot = 100 essays', 540, Y + rows * z + 6, 30, '#aab4e6', { o: 0, font: 'InterB' }); if (t > k1) U.pill(g, '99 real cheats', 330, 830, 50, { bg: '#1f9d55' }); if (t > k2) U.pill(g, '999 honest', 755, 830, 50, { bg: '#e0383e' }); },
  shots: `
1 wide push | m:neutral+write, you:neutral, p:bored | #tick
.@alarm ins al p-4 d3 crash | m:shock+surrender | !al ; #alarm
.@cheated cu m shake | m:shock+surrender | stamp:CHEATED ; #stamp
2 mcu p push | p:proud+pointup | cnt:0~99~% accurate~.6 ; #gavel
3 cu you crash | you:star+pointcam | pop:99% guilty!~red~380~150 ; #boom ; !noal
4 cu m push | m:sus+talk1 | #scratch
5 cu p | p:neutral+shrug | pop:1 in 1,000~yellow~380~170 ; #tick
6 mcu m u.3 long push | m:focus+talk1 | #count
.@It ms m u.5 | m:smile+pointup, you:think+chin | #right@ninety-nine ; #wrong@flags
.@nine mcu m u.3 long | m:grin+present | #count
7 mcu you u.3 push | you:sweat+count | box:99 ÷ (99 + 999)~yellow~610 ; #clock
8 cu m crash | m:laugh+cheer | big:9%~yellow ; #right
9 mcu p | p:flat+hold=gav+swing | #gavel ; stamp:CASE DISMISSED~green~420
10 ots you>m push | you:sus+chin, m:nerv | #heart
11 xcu m | m:smug+look>cam | pop:9%~yellow~360~220 ; #badum
12 two m,you | m:grin+thumbs, you:laugh+facepalm | pop:BAYES~yellow~400~200 ; #ding
`,
};
D2.F02 = {
  mood: 'warm', title: '30MPH THERE.\n*AVERAGE 60?*', end: { mode: 'puzzle', who: 'you,m', arm: ['hips', 'headhold'] }, stk: { q: '30 mph there. How fast back to average 60?', a: ['90 mph', '120 mph', 'Impossible'], ok: 2 }, music: 'funk*.85', foot: false,
  cast: { you: ['s6 h:bob/dark t:apron/yellow/slate l:navy lash', -.75, -.05, 18, { to: 'm' }], m: ['s2 h:buzz/ginger t:shirt/sky l:navy hat:hard/orange beard:ginger', .75, -.05, -18, { to: 'you' }] },
  set(s) {
    s.add(PR.room(9, 6, 5, { f: '#8a8d96', w1: '#d9a45a', skirt: '#a9713a' }), sign('WORKSHOP', 1.8, .4, { bg: '#1b1626', c: '#ffd23f', font: 'Anton' }, 0, 4.1, -2.9)); const peg = N(16, i => { const x = -2.6 + (i % 8) * .74, y = 2.0 + Math.floor(i / 8) * .85; return i % 3 === 0 ? G(C(.02, .02, .45, '#8a5a34', x, y, -2.85, 5), R(.22, .1, .08, '#5a5f6e', x, y + .42, -2.85, .02)) : i % 3 === 1 ? G(T(.1, .025, '#c9ccd4', x, y + .4, -2.85, 10), B(.05, .4, .03, '#c9ccd4', x, y - .05, -2.85)) : B(.12, .5, .03, '#e0383e', x, y, -2.85); }); s.add(peg, PR.table(3.0, 1.0, .82, '#8a5a34', { z: .75 }), PR.shelf(-3.6, -2.6, { w: 1.2, pal: ['#5a5f6e', '#e2702d', '#2f7f86'], seed: 4 })); const L = [[2.7, .01, .22, '#3a3d48', 0, .825, .8]]; for (let i = 0; i < 9; i++) L.push([.16, .012, .022, '#ffffff', -1.2 + i * .3, .826, .8]); s.add(bake(L), G(R(.34, .26, .28, '#f4e6d0', 0, 0, 0, .02), wedge(.4, .2, .2, '#c8504a', 0, .26, .08), wedge(.4, .2, .2, '#c8504a', 0, .26, -.08).ry(PI)).at(-1.22, .82, .5), G(B(.4, .34, .26, '#d9c7a0'), ...N(4, i => C(.02, .02, .3, '#fff', -.15 + i * .1, .02, .15, 6)), wedge(.44, .12, .3, '#b0a07a', 0, .34, 0), sign('UNI', .22, .09, { d: 0, bg: '#24346b', c: '#fff' }, 0, .4, .17)).at(1.22, .82, .5)); const car = s.prop('car', PR.car(0, 0, { c: '#e0383e' })).sc(.13); const clk = s.prop('clk', PR.clock(0, 3.05, -2.86, { r: .5, h: 12, m: 0 })); s.cams.wide = { eye: [0, 2.0, 5.8], look: [0, 1.5, 0], fov: 42 };
    return (t, c) => { let x = -.95, ry = PI / 2; const g = c.cue('go'), h = c.cue('home'); if (g >= 0) x = lerp(-.95, .95, cl(g / 2.0)); if (h >= 0) { x = .95; ry = -PI / 2; } if (c.on('fast')) { const q = c.cue('fast'); x = lerp(.95, -.95, (q * (1 + q * 2)) % 1); } car.position.set(x, .83, .8); car.rotation.y = ry; car.visible = !c.on('gone') || t % .3 < .15 && c.cue('gone') < .5; const m = c.on('hour') ? 60 * eo(c.cue('hour') / 1.4) : 0; clk.set(12 + m / 60, m); };
  },
  shots: `
1 wide push | m:proud+cross, you:smile+hips | #clack
.@So cu you | you:evil+rub | tag:m~ENGINEER~certified
2 ins car p26 d8 push | you:smile+point>car, m:neutral | !go ; #engine ; box:There: 30 mph~white~330
.@How cu you | you:smile+talk1 | !home ; #tick
.@sixty mcu you | you:grin+pointup | pop:Average 60?~yellow~380~150 ; #ding
3 cu m crash | m:smug+fist | big:90~yellow ; #thud
.@Easy cu m | m:proud+pocket | #tick
4 cu you | you:flat+rest | stamp:NOPE ; #wrong
5 mcu m push | m:rage+count | pop:(30 + 90) ÷ 2 = 60~white~380~100 ; #tick
.@engineer xcu m | m:proud+heart | #horn
6 mcu you push | you:smile+talk1 | box:30 miles there~white~330 ; !go
.@Getting ins clk p-3 d1.5 | - | !hour ; #clock ; pop:1 hour used~red~900~120
.@To cu you | you:think+pointup | box:60 miles ÷ 60 mph = ?~yellow~330 ; #tick
7 cu m | m:smile+shrug | pop:1 hour~white~380~160 ; #tick
8 xcu m push | m:shock+rest | #boom ; #heart@used
9 cu you | you:smug+cross | #badum
10 mcu m | m:sweat+typefast | !fast ; #engine ; pop:200?~white~380~180
.@Nine cu m crash | m:rage+flail | pop:900?!~red~380~220 ; #engine
11 xcu you | you:smug+look>cam+pinch | !gone ; #zap ; #spark
12 two you,m push | you:grin+present, m:cry+headhold | box:Total distance ÷ total TIME~yellow~330 ; #ding
.@time wide | you:laugh, m:ko+faint | pop:IMPOSSIBLE~red~430~150 ; #thud
13 cu you | you:smile+phone | #msg
`,
};
D2.F03 = {
  mood: 'gold', title: 'HEADS-HEADS OR\n*HEADS-TAILS?*', end: { mode: 'puzzle', who: 'm,you', arm: ['pinch', 'facepalm'] }, stk: { q: 'Average flips until heads-heads?', a: ['4', '5', '6'], ok: 2 }, music: 'march*.7', foot: false,
  cast: { you: ['s2 h:curly/chest t:sweater/slate l:tan', .75, .3, -20, { base: 'sit', seat: .46, to: 'm', arm: 'desk' }], m: ['s5 h:locs/black t:sweater/yellow l:navy lash ear:gold', -.7, .3, 20, { base: 'sit', seat: .46, to: 'you', arm: 'desk' }], p: ['s1 h:ring/white t:gown/cream/wine sash:wine wr', 0, -2.5, 0, { y: .35, to: 'you' }] },
  set(s) {
    s.add(PR.floor(14, 12, '#d9cba8'), PR.wall(14, 8, '#c79a5a', 0, -5), B(6, .35, 2.4, '#efe4c8', 0, 0, -3.2), ...N(6, i => G(C(.22, .24, 4.2, '#f6efdc', 0, .2, 0, 10), B(.62, .2, .62, '#efe4c8'), B(.62, .22, .62, '#efe4c8', 0, 4.4, 0)).at(-4.2 + i * 1.68, 0, -4.2)), B(11, .5, .8, '#efe4c8', 0, 4.6, -4.2), wedge(11, 1.3, .7, '#e6d8b4', 0, 5.1, -4.2)); const st = s.prop('caesar', G(B(.6, .9, .6, '#d9cba8'), C(.2, .26, .5, '#f6efdc', 0, .9, 0, 8), R(.34, .36, .32, '#f6efdc', 0, 1.42, 0, .08), ...N(7, i => S(.05, '#d9a92f', cos(i / 7 * PI) * .2, 1.68, sin(i / 7 * PI) * -.04 + .1, 0)), ...[-1, 1].map(q => B(.05, .03, .01, '#8a8068', q * .08, 1.62, .165)), B(.1, .02, .01, '#8a8068', 0, 1.5, .165)).at(2.5, .35, -2.6)); s.add(PR.table(2.8, .7, .74, '#b98a52', { z: .85 })); for (const q of [-1, 1]) s.add(rod([2.5, 1.7, -2.3], [2.5 + q * .5, 2.2, -1.9], .02, '#c9ccd4'), B(.02, .3, .05, '#c9ccd4', 2.5 + q * .5, 2.1, -1.9)); const co = s.prop('co', PR.coin(.3, 'H', 'T')); const mk = (l) => G(sign(l, .34, .34, { bg: l === 'H' ? '#e0b23a' : '#c9ccd4', c: '#1b1626', font: 'Serif' })); const A = ['T', 'H', 'H', 'H', 'T'].map(mk), Bq = ['H', 'T', 'H', 'T', 'T', 'H', 'H'].map(mk); s.add(A, Bq); PR.crowd(s, 1, { x0: -3, x1: 3, z0: -1.1, n: 5, sit: .46, seed: 181, skip: x => abs(x) < .3 }, randSpec); s.prop('row', G(B(2.4, .4, .02, '#ffffff@.01', 0, 2.2, .7))); s.cams.wide = { eye: [0, 2.1, 6.2], look: [0, 1.65, -.3], fov: 42 };
    return (t, c) => { const q = c.cue('flip'); co.visible = c.on('coin') && !c.on('ht') && !c.on('hh'); co.position.set(0, 1.75 + (q >= 0 ? 1.1 * abs(sin(q * 3)) * Math.exp(-q * .6) : 0), .7); co.rotation.y = q >= 0 && q < 1.2 ? q * 18 : t * 1.4; const f = (L, k, x0) => L.forEach((m, i) => { const z = back((c.cue(k) - i * .28) / .2); m.visible = c.on(k) && c.cue(k) > i * .28; m.position.set(x0 + i * .4, 2.25, .7); m.scale.setScalar(Math.max(.01, z)); }); f(A, 'ht', -.8); f(Bq, 'hh', -1.2); if (c.on('hh')) A.forEach(m => m.visible = false); };
  },
  shots: `
1 wide push | m:smile+pinch, you:bored+write, p:smile+talk | #march
.@Your cu m crash | m:evil+pinch | !coin ; #coin
2 ins co p4 d1.8 | m:smile+talk1 | !flip ; #coin
.@Heads-heads cu m | m:smug+present | list:HH?~HT? ; #tick ; #tick@heads-tails
3 cu you push | you:bored+shrug | pop:Same.~white~380~180 ; #tick
4 mcu m | m:smile+count | cnt:0~4~flips for HT~.5 ; #count
.@Heads-heads cu m crash | m:grin+pointup | cnt:0~6~flips for HH~.6 ; #count
5 cu you crash | you:rage+gavel | #scratch ; stamp:ILLEGAL
6 ins row p4 d.62 | m:smile+talk1 | !ht ; #tick ; #tick@+.28 ; #tick@+.56
.@You cu m | m:grin+present | #tick
.@halfway mcu m | m:grin+thumbs | pop:Miss? Still halfway~green~380~110 ; #ding
7 ins row p4 d.66 | m:evil+talk1 | !hh ; #tick ; #tick@+.28 ; #tick@+.56
.@That's cu m | m:evil+pinch | #slide
.@Back mcu m crash | m:laugh+throwit | pop:Miss? Back to zero~red~380~110 ; #thud
8 cu you push | you:cry+headhold | #wah
9 mcu p crash | p:angry+hips | #sting
.@Caesar ins caesar p4 d1.2 crash | p:cry+heart | #crack
10 two m,you | m:cringe, you:cringe+pray | pop:6 vs 4. Same coin.~yellow~420~120 ; #coin
`.replace('#march', '#tick').replace('you:rage+gavel', 'you:rage+jab'),
};
D2.F04 = {
  mood: 'cool', title: "WHAT'S THE CHANCE\n*YOU GET YOUR SEAT?*", ho: { size: 108 }, end: { mode: 'puzzle', who: 'you,m', arm: ['cross', 'headhold'] }, stk: { q: 'Last of 100 to board. Chance your seat is free?', a: ['1/100', '1/2', '99/100'], ok: 1 }, music: 'bossa*.95', foot: false, side: 0,
  cast: { you: ['s6 h:pony/black t:sweater/orange l:navy lash pack:teal', -.28, 1.35, 150, { to: 'm' }], m: ['s1 h:side/ginger t:tee/royal l:tan', .3, .9, -30, { to: 'you' }], first: ['s2 h:ring/grey t:shirt/yellow l:brown g:round bags', .95, -.9, 0, { base: 'sit', seat: .5, x: 'spiral' }] },
  set(s) {
    s.add(PR.floor(4.2, 16, '#5d6c86').at(0, 0, -4), B(.75, .012, 16, '#7d8ca8', 0, 0, -4)); for (const q of [-1, 1]) { s.add(G(B(.1, 3, 16, '#e6ebf2', q * 1.95, 0, -4, { cast: false })), R(.8, .42, 16, '#f4f6fa', q * 1.5, 2.15, -4, .12)); for (let i = 0; i < 9; i++) s.add(R(.03, .36, .26, '#8fd0ff!', q * 1.89, 1.12, 1.5 - i * 1.05, .012)); } s.add(B(4.2, .1, 16, '#f4f6fa', 0, 2.95, -4, { cast: false }), ...N(8, i => B(.5, .03, .8, '#ffffff!', 0, 2.9, 2 - i * 1.6)), B(4, 3, .1, '#c9d3e2', 0, 0, -11.5)); const sp = []; for (let r = 0; r < 9; r++) for (const x of [-1.35, -.85, .85, 1.35]) { const z = .2 - r * 1.05; s.add(R(.44, .12, .42, '#2f4f8f', x, .38, z, .04), R(.44, .78, .12, '#3a5fa8', x, .44, z - .26, .05), R(.3, .2, .05, '#f4f6fa', x, 1.0, z - .19, .02)); if (!(r === 1 && x === .85) && !(r === 1 && x === 1.35)) sp.push([x, z]); } const r2 = rng(6); const ps = sp.map(([x, z], i) => { const b = s.extra(randSpec(r2), x, z + .02, 0, { sit: .46, act: i % 3 ? 'idle' : 'nod' }); b.i = i; return b; }); const baby = s.prop('baby', G(R(.24, .26, .2, '#e58aa8', 0, 0, 0, .08), R(.3, .28, .27, '#eebf9b', 0, .27, 0, .1), S(.024, '#1b1626', -.06, .42, .14, 0), S(.024, '#1b1626', .06, .42, .14, 0), C(.05, .05, .02, '#1b1626', 0, 0, 0, 8).rx(PI / 2).at(0, .33, .135), S(.04, '#c98e4a', 0, .57, 0, 0))).at(1.35, .5, -.85); const his = s.prop('his', sign('1A', .42, .24, { bg: '#ffd23f', font: 'InterX' }, .85, 1.55, -.85)), mine = s.prop('mine', sign('YOURS', .5, .24, { bg: '#4be08a', font: 'InterX' }, -.85, 1.55, -.85)); s.prop('cabin', G(B(2.6, 1.4, .02, '#ffffff@.01', 0, .7, -2))); s.cams.wide = { eye: [0, 2.0, 5.6], look: [0, 1.25, -1.5], fov: 46 }; s.mark('up', 0, .4, 180); s.cam('aisle', [0, 2.15, 3.0], [0, .95, -3.2], 52); s.mark('seat', .95, -.9, 0);
    return (t, c) => { const n = c.on('board') ? Math.min(ps.length, Math.floor(c.cue('board') * 22)) : c.on('all') ? 999 : 0; ps.forEach((b, i) => b.visible = i < n || c.on('all')); if (c.on('chaos')) ps.forEach((b, i) => { b.position.x = sp[i][0] + .12 * sin(t * 13 + i); b.b.position.y = b.y0 + .1 * abs(sin(t * 12 + i)); }); else ps.forEach((b, i) => b.position.x = sp[i][0]); baby.visible = c.on('baby'); baby.rotation.z = .1 * sin(t * 9); his.visible = mine.visible = c.on('two'); his.rotation.y = mine.rotation.y = .2 * sin(t * 3); };
  },
  shots: `
1 wide push | first:at>up+stand+spiral+scratch, you:at>-1.2/2.6/150, m:at>1.2/2.6/210 | !board ; #lift ; cnt:0~100~people~1
.@first cu first | first:spiral+pocket+turn>10 | box:Lost his boarding pass~white~330 ; #paper
.@anywhere wide | first:at>seat+sit=.5+happy | #thud ; pop:anywhere~yellow~430~150
2 cam aisle | - | !all ; #tick
.@unless cam aisle d.8 crash | - | !chaos ; #crash:.5 ; #cards
.@You're cu you | you:at>-.28/1.35/40+worry | pop:Last on~white~380~150 ; #tick
.@What's cam aisle d.9 y6 | - | #clock ; q:Chance *your* seat is free?~210
3 cu m push | m:flat+pointup+turn>-10 | pop:1/100~white~380~200 ; #thud
4 cu you crash | you:smug+cross | big:½~yellow ; #boom
5 mcu m shake | m:rage+present | #crash:.6
6 mcu you push | you:smile+talk1 | !two ; #ding
.@His ins his p4 d3 | - | #tick
.@mine ins mine p4 d3 | - | #tick
.@And cu you | you:grin+pinch | box:Equally likely to pick either~yellow~330 ; #coin
7 cu m | m:think+pinch | #coin
8 xcu you | you:smug+nod | #badum
9 mcu m | m:shock+pointL+look>baby | !baby ; #gasp
.@baby ins baby p8 d1.7 crash | - | #squeak ; bub:baby~50/50.
10 two you,m | you:laugh+shrug, m:cry+droop | pop:50 / 50~yellow~420~200 ; #ding
`,
};
D2.F05 = {
  mood: 'pastel', title: 'SPIN THE BOX,\nOR *TAKE THE NEXT?*', ho: { size: 112 }, end: { mode: 'prob', who: 'you,m', arm: ['shrug', 'thumbs2'] }, stk: { qs: [['1 jam gone. Chance the next one is mustard?', ['1/4', '1/3', '2/5', '1/6'], 0]] }, music: 'western*.9', foot: false,
  cast: { m: ['s7 h:flat/black t:hoodie/lilac l:char', -.78, -.15, 20, { to: 'you' }], you: ['s2 h:fringe/ginger t:stripe/navy/white l:navy lash', .78, -.15, -20, { to: 'm' }] },
  set(s) {
    s.add(PR.room(9, 6, 5, { f: '#e8c9d2', w1: '#fbe9d8', skirt: '#f0b8c4', tiles: { s: .6, two: 1, c: '#f7dfe4' } }), sign('CANTEEN', 1.8, .4, { bg: '#e0566b', c: '#fff', font: 'Retro' }, 0, 4.0, -2.9), PR.table(2.4, 1.1, .8, '#ffffff', { z: .7 }), PR.win(-2.8, 1.4, -2.92, 0, { w: 1.4, h: 1.6 }), PR.win(2.8, 1.4, -2.92, 0, { w: 1.4, h: 1.6 })); PR.crowd(s, 1, { x0: -3, x1: 3, z0: -1.7, n: 6, seed: 201 }, randSpec); const box_ = s.prop('box', G(C(.62, .62, .06, '#8a5a34', 0, 0, 0, 24), C(.12, .12, .1, '#5b3420', 0, .06, 0, 12))).at(0, .81, .7); const ds = N(6, i => { const a = i / 6 * TAU; const g = PR.doughnut(.13, '#e58aa8', '#d9a066', i).at(cos(a) * .4, .06, sin(a) * .4); box_.add(g); return g; }); const must = [2, 3].map(i => { const a = i / 6 * TAU; const g = G(...N(7, k => S(.03, '#e8c21c', cos(k * .9) * .1, .16 + (k % 2) * .02, sin(k * .9) * .1, 0))).at(cos(a) * .4, 0, sin(a) * .4); box_.add(g); return g; }); const xr = N(6, i => { const a = i / 6 * TAU; const g = sign(['jam', 'jam', 'mustard', 'mustard', 'jam', 'jam'][i], .3, .12, { bg: i === 2 || i === 3 ? '#e8c21c' : '#c8202f', c: i === 2 || i === 3 ? '#1b1626' : '#fff', d: .01 }, cos(a) * .4, .32, sin(a) * .4); box_.add(g); return g; }); const held = s.prop('dn', PR.doughnut(.11, '#e58aa8'), [0, -.05, .09, 1.2, 0, 0, 1]); held.at(0, -6, 0); const squirt = PR.puff(18, .5, '#e8c21c', { sc: .05, up: .4, op: 1, seed: 'mu' }); s.add(squirt); s.cams.wide = { eye: [0, 2.1, 5.8], look: [0, 1.4, 0], fov: 42 };
    return (t, c) => { const q = c.cue('spin'); box_.rotation.y = q >= 0 ? 14 * (1 - Math.exp(-q * 1.3)) + (c.on('spin') ? 0 : 0) : .3 * sin(t * .5); const x = c.on('xray'); must.forEach(m => m.visible = x || c.on('hint') && t % .4 < .2); xr.forEach((m, i) => { m.visible = x && !c.on('nox'); m.rotation.y = -box_.rotation.y; }); ds.forEach((d, i) => { d.visible = !(i === 1 && c.on('bite')) && !(i === 2 && c.on('take')); d.position.y = .06 + (c.on('jams') && [0, 1, 4, 5].includes(i) ? .08 * abs(sin(t * 6 + i)) : 0); }); squirt.position.copy(s.P.you.root.position); squirt.position.y = 1.55; squirt.position.z += .35; squirt.run(c.cue('squirt'), true); squirt.visible = c.on('squirt') && c.cue('squirt') < 1.2; };
  },
  shots: `
1 ins box p38 d1.15 push | m:wow, you:wow | cnt:0~6~doughnuts~.5 ; #tick
.@Two ins box p44 d1 | - | !hint ; pop:2 × mustard~yellow~380~140 ; #sting
.@Your cu m | m:happy+hold=dn+eat | !bite ; #chew
.@jam cu m | m:happy+thumbs+drop | pop:jam~red~380~190 ; #right
2 cu you push | you:nerv+chin | #clock
.@Take ins box p38 d1.1 | - | list:Next one?~Or spin? ; #tick ; #whoosh@spin
3 cu m | m:smug+shrug | #tick
4 ins box p40 d1.1 | you:think+talk1 | !spin ; #slot
.@One cu you | you:think+pointup | pop:2/6 = 1/3~white~380~170 ; #ding
5 cu m | m:sus+cross | #tick
6 ins box p42 d1.02 crash | you:focus+talk1 | !xray ; !jams ; box:4 jams he could have had~white~330 ; #tick
.@Only ins box p42 d.95 | - | box:Only 1 sits before mustard~yellow~330 ; #ding
.@So cu you | you:grin+cross | !nox ; pop:1/4~green~380~240 ; #right
7 cu m | m:think+chin | #tick
8 xcu you | you:evil+pinch | pop:Don't spin~yellow~380~150 ; #thud
9 mcu you push | you:proud+hold=dn+eat | !take ; #ding ; #chew
.@Bad cu you crash shake | you:shock+drop+gasp2 | !squirt ; #splash ; #wah
10 cu you | you:cry+wipe, m:laugh | pop:25% happens~white~380~140 ; #badum
11 two m,you | m:laugh+pointcam, you:tired+shrug | pop:That's trading~yellow~420~140 ; #cash
`,
};

D2.F06 = {
  mood: 'day', title: '100KG OF POTATOES.\n*WHERE DID THEY GO?*', ho: { size: 100 }, end: { mode: 'puzzle', who: 'you,m', arm: ['hips', 'headhold'] }, stk: { q: '100kg, 99% water. Dries to 98%. New weight?', a: ['99 kg', '98 kg', '50 kg'], ok: 2 }, music: 'folk*.9', foot: false,
  cast: { you: ['s6 h:afro/black t:apron/forest/tan l:navy f:olive lash', -.8, .2, 20, { to: 'm' }], m: ['s1 h:flat/sand t:shirt/red l:tan hat:cowboy/tan mo:sand w:1.1', .8, .2, -20, { to: 'you' }] },
  set(s) {
    s.add(PR.floor(14, 14, '#8a6a45'), ...N(6, i => B(12, .16, .5, i % 2 ? '#7a5a38' : '#6e5030', 0, 0, -1.8 - i * .9)), ...N(36, i => PR.plant(-3.6 + (i % 9) * .9, -1.8 - Math.floor(i / 9) * .9, { h: .5, pot: '#6e5030', sc: .8, seed: i, n: 6 })), PR.wall(14, 7, '#bfe6f5', 0, -6.5), ...N(8, i => B(.08, 5, .08, '#f4f1ec', -4.2 + i * 1.2, 0, -5.6)), ...N(4, i => B(9, .08, .08, '#f4f1ec', 0, 1.2 + i * 1.2, -5.6)), ...N(7, i => rod([-4.2 + i * 1.4, 4.8, -5.6], [-4.2 + i * 1.4, 5.8, 1], .04, '#f4f1ec')), S(.7, '#fff3c4!', 2.6, 6.2, -6.2, 2)); const sc = s.prop('scale', G(R(1.3, .1, .8, '#c9ccd4', 0, 0, 0, .03), C(.05, .05, 1.0, '#8a8d96', 0, .1, -.42))).at(0, 0, .75); const dg = PR.digi(t => { const c = s.ctl(t); return (c.on('dry') ? Math.round(100 - 50 * eo(c.cue('dry') / 1.2)) : 100) + ' kg'; }, .7, .3, 0, 1.25, .36, 0, { c: '#4be08a' }); s.add(dg); s.prop('dg', dg); const r = rng(9); const ps = N(34, i => { const l = Math.floor(i / 12), k = i % 12; const p = S(.13 + r() * .04, ['#c89a5a', '#b9884a', '#d4a868'][i % 3], (k % 4 - 1.5) * .26 + l * .05, .2 + l * .2, .75 + (Math.floor(k / 4) - 1) * .24, 1).sc(1.15, .9, .95).ry(i); s.add(p); return p; }); s.prop('pile', G(B(1.1, .7, .7, '#ffffff@.01', 0, .15, .75))); const eyes = [ps[29], ps[31]].map(p => { const g = G(S(.022, '#1b1626', -.05, .04, .14, 0), S(.022, '#1b1626', .05, .04, .14, 0)); p.add(g); return g; }); const jar = s.prop('jar', G(C(.2, .2, .34, '#dff3fa@.35', 0, 0, 0, 14), C(.18, .18, .07, '#c89a5a', 0, .01, 0, 14), sign('1 kg DRY', .36, .13, { d: .01, bg: '#fff', font: 'InterX' }, 0, .22, .21), C(.21, .21, .04, '#e0383e', 0, .34, 0, 14)), [0, .02, .12, 0, 0, 0, 1]); jar.at(0, -6, 0); const st = PR.puff(24, .6, '#ffffff', { sc: .1, up: 1.7, op: .5, seed: 'wt' }).at(0, .8, .75); s.add(st); s.cams.wide = { eye: [0, 2.0, 6.4], look: [0, 1.3, .1], fov: 42 };
    return (t, c) => { const k = c.on('dry') ? 1 - .5 * eo(c.cue('dry') / 1.2) : 1; ps.forEach((p, i) => { p.visible = i / 34 <= k + .01; }); eyes.forEach(e => e.visible = k > .9); st.visible = c.on('sun') || c.on('dry') && c.cue('dry') < 1.6; st.run(t); };
  },
  shots: `
1 wide push | m:proud+hips, you:smile | cnt:0~100~kg of potatoes~.7 ; #thud
.@ninety-nine ins pile p18 d1.4 crash | - | pop:99% water~blue~400~160 ; #splash
.@sun ins pile p10 d1.7 | m:wipe, you:wipe | !sun ; #steam ; tint:yellow~.12
.@ninety-eight ins pile p18 d1.2 | - | pop:98% water~blue~400~160 ; #tick
.@What cu m | m:think+chin | #clock
2 cu m crash | m:proud+pointup | big:99~white ; #tick
3 xcu you | you:smug+look>m | big:50~yellow ; #boom
4 mcu m shake | m:rage+jab | pop:ONE. PER CENT.~red~380~130 ; #punch ; #punch@lost
5 mcu you push | you:smile+hold=jar+show | #ding
.@At ins jar p6 d1.6 | - | box:1 kg = 1% of 100~white~330 ; #tick
.@Now cu you | you:grin+show | box:1 kg = 2% of ...~yellow~330 ; #tick
6 cu m push | m:shock+rest | pop:50~red~380~260 ; #sting
7 ins dg p2 d2.2 crash | m:cry+reach2 | !dry ; #slide ; #steam
.@potatoes cu m | m:cry+headhold | #wah
8 cu you push | you:closed+pointup+drop | pop:Watch the dry bit~yellow~380~120 ; #ding
.@That's two you,m | you:happy+thumbs2, m:cry+beg | #right
`,
};
D2.F07 = {
  mood: 'office', title: 'SHARE A BIRTHDAY:\n*HOW MANY PEOPLE?*', ho: { size: 108 }, end: { mode: 'puzzle', who: 'you,m', arm: ['shrug', 'facepalm'] }, stk: { q: 'People needed for a 50% shared birthday?', a: ['183', '253', '23'], ok: 2 }, music: 'wave*.85', foot: false,
  cast: { you: ['s7 h:curtain/black t:turtle/lilac l:char g', -.62, .75, 18, { base: 'sit', seat: .46, to: 'm', arm: 'desk' }], m: ['s2 h:spiky/chest t:hoodie/orange l:navy hat:party/pink//yellow', .62, .75, -18, { base: 'sit', seat: .46, to: 'you', arm: 'desk', x: 'smile' }] },
  set(s) {
    s.add(PR.floor(18, 16, '#4d5a78'), PR.wall(18, 9, '#5f6f94', 0, -7), R(3.0, .08, .55, '#f4f1ec', 0, .7, 1.3, .02), B(2.9, .5, .05, '#c9d3e6', 0, .2, 1.5)); const pos = N(21, i => { const a = PI * (.06 + .88 * i / 20); const rr_ = i % 2 ? 3.1 : 2.5; return [cos(a) * rr_, -1.2 - sin(a) * rr_ * .75, .15 + sin(a) * .7]; }); const r = rng(23); const ps = pos.map(([x, z, y], i) => { s.add(C(.42, .46, y + .02, i % 2 ? '#6f80a8' : '#7f90b8', x, 0, z, 12)); return s.extra(randSpec(r), x, z, -x * 16, { y, sit: 0, act: 'idle', sc: .82 }); }); const P0 = [[-.62, 1.35, .75], [.62, 1.35, .75], ...pos.map(([x, z, y]) => [x, y + 1.35, z])]; const ln = []; for (let i = 0; i < 23; i++) for (let j = i + 1; j < 23; j++) ln.push([i, j]); const Lm = ln.map(([i, j]) => { const me = i < 2; const m = rod(P0[i], P0[j], me ? .008 : .005, me ? '#ffd23f!' : '#8fd0ff!', 3); m.me = me; s.add(m); return m; }); const hats = ps.map((b, i) => { const g = G(C(0, .13, .3, ['#e58aa8', '#ffd23f', '#4be08a', '#6fb0ff'][i % 4], 0, .2, 0, 7), S(.04, '#fff', 0, .5, 0, 0)); b.h.add(g); return g; }); s.prop('all', G(B(4.4, 2, .02, '#ffffff@.01', 0, .8, -1.4))); s.cams.wide = { eye: [0, 3.0, 7.8], look: [0, 1.55, -1], fov: 44 };
    return (t, c) => { const n = c.on('pairs') ? Math.floor(eio(c.cue('pairs') / 1.8) * Lm.length) : 0; Lm.forEach((m, i) => { m.visible = !c.on('nop') && (c.on('mine') ? m.me && (i % 23 < 22) : i < n); }); hats.forEach((h, i) => h.visible = c.on('hats') && c.cue('hats') > i * .04 || i === 4); };
  },
  shots: `
1 wide push | m:smile, you:neutral | #tick ; !hats@share
.@birthday two you,m | m:happy+cheer, you:smile+look>cam | #spark ; pop:50 / 50~yellow~420~170
2 cu m push | m:think+count | pop:365 ÷ 2~white~380~170 ; #tick
.@So cu m | m:proud+pointup | big:183~white ; #thud
3 xcu you | you:smug+look>m | big:23~yellow ; #boom
4 cu m shake | m:rage+stop | #scratch
.@never mcu m | m:sad+heart | #wah
5 cu you push | you:neutral+pointup | pop:Different question~white~380~110 ; #tick
.@For mcu you | you:think+talk1 | cnt:23~253~to share YOURS~.8 ; #count
6 cu m | m:sus+shrug | #tick
7 ins all p26 d1.05 push | - | !pairs ; #riser ; cnt:0~253~pairs~1.8 ; #count
.@And wide | you:smile+present, m:wow+look>all | !mine ; pop:only 22 are yours~yellow~420~110 ; #ding
8 cu m push | m:shock+heart | #heart
9 cu you | you:flat+shrug | !nop ; #badum
10 two you,m | m:cry+droop, you:smile+giveL | #horn
`,
};
D2.F08 = {
  mood: 'dusk', title: 'EVERY ROLL\n*WAS EVEN*', end: { mode: 'puzzle', who: 'you,m', arm: ['pinch', 'headhold'] }, stk: { q: 'Roll until a six. All rolls were even. Average rolls?', a: ['6', '3', '1.5'], ok: 2 }, music: 'spy', foot: false, vfx: { n: 'hall', p: 'hall' },
  cast: { m: ['s4 h:quiff/black t:sweater/wine l:char', -.8, .4, 20, { to: 'you' }], you: ['s2 h:bob/blond t:turtle/black l:slate lash g:round', .8, .4, -20, { to: 'm' }], p: ['s1 h:wild/white t:gown/lilac/cream bigbeard:white wr bw:white', 0, -2.4, 0, { y: .5, to: 'cam', x: 'closed', arm: 'pray' }] },
  set(s) {
    s.add(PR.floor(18, 16, '#4a3f66'), C(2.2, 2.4, .5, '#6b5a94', 0, 0, -2.4, 24), ...N(7, i => G(C(.2, .24, 3.4 + (i % 3) * .5, '#a892d8', 0, 0, 0, 9), B(.6, .2, .6, '#c0aee8', 0, 3.4 + (i % 3) * .5, 0)).at(sin((i - 3) * .42) * 5, 0, -2.2 - cos((i - 3) * .42) * 3.4)), D(1.5, '#ffd9a0!', 0, 5.2, -9, 30, { nofog: 1 }), PR.cloud(-3.2, 5.4, -8, 1.3, '#e8b0c8'), PR.cloud(3.4, 6.2, -8.4, 1.5, '#d89ac0')); const th = G(R(.4, .2, .5, '#8a8078', 0, 0, 0, .04), R(.44, .5, .3, '#8a8078', 0, .2, -.05, .08), S(.2, '#8a8078', 0, .95, .05, 1)).at(-2.6, 0, -1.0); s.add(th); const d = s.prop('die', PR.die(.8)); const seq = [2, 4, 4, 6]; const lab = s.prop('lab', G()); const col = N(6, i => { const g = PR.die(.26); g.at(-1.0 + i * .4, 2.35, .3); s.add(g); return g; }); const xx = N(3, i => { const g = G(rod([-.13, -.13, 0], [.13, .13, 0], .025, '#ff4a4a!', 4), rod([-.13, .13, 0], [.13, -.13, 0], .025, '#ff4a4a!', 4)).at(-1.0 + i * .8, 2.35, .47); s.add(g); return g; }); s.prop('six', G(B(2.4, .4, .02, '#ffffff@.01', 0, 2.15, .3))); s.cams.wide = { eye: [0, 1.9, 6.8], look: [0, 1.5, -.4], fov: 42 }; const long_ = N(9, i => { const g = PR.die(.3).at(-1.6 + i * .4, .16, 1.6); s.add(g); return g; });
    return (t, c) => { const q = c.cue('roll'); const k = q >= 0 ? (q % .62) / .62 : 1; const f = q < 0 ? 6 : c.on('fast') ? 6 : seq[Math.min(3, Math.floor(q / .62))]; d.position.set(0, .42 + (q >= 0 ? .9 * sin(k * PI) : 0), .9); if (k < .75 && q >= 0 && q < 2.4) d.rotation.set(t * 13, t * 9, 0); else d.rotation.set(...PR.DIEUP[f]); d.visible = !c.on('row') || c.on('fast'); col.forEach((g, i) => { g.visible = c.on('row') && !c.on('norow'); g.rotation.set(...PR.DIEUP[[1, 2, 3, 4, 5, 6][i]]); g.rotation.x += PI / 2 - .35; }); xx.forEach(x => x.visible = c.on('odd') && !c.on('norow')); long_.forEach((g, i) => { g.visible = c.on('long') && !c.on('fast') && c.cue('long') > i * .1; g.rotation.set(...PR.DIEUP[[2, 4, 2, 6, 4, 2, 3, 4, 6][i]]); }); };
  },
  shots: `
1 wide push | m:neutral, you:neutral, p:closed+pray | #gong
.@roll ins die p26 d2.6 | m:wow+look>die, you:smile+look>die | !roll ; #clack ; #clack@+.6 ; #clack@+1.2
.@even ins die p24 d2 | - | pop:2 · 4 · 4 · 6~yellow~420~150 ; #ding
.@how cu m y-38 | m:think+chin | q:How many rolls, *on average*?~210
2 ins six p2 d.62 | m:grin+count | !row ; !odd ; #tick ; #tick@four ; #tick@six
.@One cu m y-38 | m:grin+pointup | pop:1 in 3~white~380~180 ; #tick
.@three#2 cu m crash | m:proud+cheer | big:3~white ; #thud
3 xcu you | you:smug+pinch | !norow ; big:1.5~yellow ; #boom
4 mcu m shake | m:rage+flail | #scratch
5 mcu you push | you:smile+talk1 | !long ; #clack ; #clack@+.3
.@So ins die p24 d2.2 | - | !fast ; #thud
.@fast cu you | you:grin+pinch | pop:Long games hit an odd~white~380~100 ; #ding
6 cu m push | m:spiral+rest | #heart
.@nothing xcu m | m:spiral | #gong
7 mcu p crash | p:star+cheer | #church
.@listening cu p | p:cry+heart | #spark
8 two m,you | m:ko+headhold, you:smug+cross | pop:1.5~yellow~420~240 ; #ding
.@It cu m y-38 | m:cry+droop | #badum
`,
};
D2.F09 = {
  mood: 'stage', title: 'THE HOST TRIPPED.\n*DO YOU SWITCH?*', ho: { size: 116 }, end: { mode: 'puzzle', who: 'm,you', arm: ['headhold', 'shrug'] }, stk: { q: 'Host opens a goat door BY ACCIDENT. Switch?', a: ['Yes, 2/3', 'No, 2/3', '50/50'], ok: 2 }, music: 'show', foot: false,
  cast: { m: ['s2 h:side/brown t:shirt/yellow l:navy', -.95, 1.35, 150, { to: 'none' }], you: ['s5 h:bun/black t:dress/teal/gold lash', .95, 1.35, -150, { to: 'm' }], host: ['s8 h:quiff/black t:tux/gold/white bow l:black f:black', .35, .1, 0, { to: 'cam', x: 'grin' }] },
  set(s) {
    s.add(C(4.2, 4.4, .2, '#6a2a5a', 0, -.2, .2, 32), PR.floor(16, 14, '#1f1024').at(0, -.18, 0), PR.wall(12, 7, '#3b1a44', 0, -2.8), ...N(22, i => S(.07, i % 2 ? '#ffd23f!' : '#ff8fc0!', -3.1 + (i % 11) * .62, i < 11 ? 3.55 : 3.9, -2.65, 0)), sign('THREE DOORS', 3, .6, { bg: '#ffd23f', c: '#8e1f2b', font: 'Retro' }, 0, 4.5, -2.6)); const ds = [-1.35, 0, 1.35].map((x, i) => { const d = PR.door(x, 0, -2.0, 0, { w: 1.0, h: 2.3, c: ['#e0383e', '#2f5bff', '#2f9d55'][i], f: '#ffd23f' }); const n = sign(String(i + 1), .5, .5, { d: 0, bg: ['#e0383e', '#2f5bff', '#2f9d55'][i], c: '#fff' }, .5, 1.55, .05); d.leaf.add(n); s.add(d); s.prop('dr' + (i + 1), G(B(1, 2.3, .02, '#ffffff@.01', x, 0, -1.9))); return d; }); const g1 = s.prop('goat', PR.goat()).at(1.35, 0, -2.55); const g2 = PR.goat({ c: '#c9b08a' }).at(0, 0, -2.5); s.add(g2); s.cams.wide = { eye: [0, 1.9, 7.4], look: [0, 1.6, -1], fov: 40 }; s.mark('h2', 1.0, -.6, 40); s.mark('fall', 1.35, -1.55, 180); const st = PR.puff(10, .5, '#ffd23f', { sc: .06, up: .5, op: 1, seed: 'str' }).at(1.35, .8, -1.5); s.add(st);
    return (t, c) => { const f = c.k('burst', .15); ds[2].leaf.rotation.y = -1.9 * f; g1.visible = c.on('burst'); g1.head.rotation.x = .2 * sin(t * 5); g1.head.rotation.z = .2 * sin(t * 7); g2.visible = false; st.run(c.cue('burst'), true); st.visible = c.on('burst') && c.cue('burst') < 1; };
  },
  shots: `
1 wide push | host:grin+present, m:smile, you:smile | #fanfare
.@Two ins dr2 p2 d1.3 | - | #roll ; #goat@goats
.@You cu m crash | m:star+pointcam+turn>-20 | pop:Door 1~red~380~190 ; #tick
2 mcu host | host:grin+walk>h2+wave | #tick
.@trips fs host y-28 crash | host:shock+flail+run>fall~.35 | #slide ; !burst@+.3 ; #crash@+.3
.@It's ins dr3 p4 d1.1 | host:ko+lieF | #goat
.@Do cu m | m:think+chin | q:Do you *switch*?~200 ; #clock
3 mcu m crash | m:rage+cheer | pop:SWITCH! ⅔!~yellow~380~150 ; #boom
.@Everyone xcu m | m:rage+jab | #punch
4 cu you push | you:sus+cross+turn>-20 | #scratch
5 mcu m | m:rage+pointL+look>goat | #goat
.@lying ins goat p6 d1.4 crash | - | #goat ; #moan
6 mcu you push | you:neutral+talk1 | pop:He fell. Luck.~white~380~130 ; #tick
.@He#2 ins dr2 p2 d1.2 | - | #riser
.@So cu you crash | you:grin+shrug | big:50/50~yellow ; #right
7 cu m | m:sad+rest | #tick
8 xcu you | you:flat+no | #thud
9 cu m push | m:cry+headhold | #wah
.@life mcu m | m:cry+droop | bub:m~My phone. My gym. My ex.
10 ins goat p4 d1.1 | - | list:Same goat~Different reason~Different answer ; #goat ; #tick@Different ; #ding@Different#2
`,
};
D2.F10 = {
  capY: 1405,
  mood: 'day', title: '25 HORSES.\n*HOW MANY RACES?*', end: { mode: 'puzzle', who: 'you,m', arm: ['cross', 'facepalm'] }, stk: { q: '25 horses, 5 lanes, no clock. Races for the top 3?', a: ['5', '6', '7'], ok: 2 }, music: 'folk', foot: false, vfx: { n: 'tannoy' },
  cast: { you: ['s6 h:braids/dark t:vest/forest/white/gold l:tan lash hat:flat/olive', -.78, 1.0, 20, { to: 'm' }], m: ['s1 h:slick/brown t:suit/tan/sky/wine l:tan hat:top/brown', .78, 1.0, -20, { to: 'you' }] },
  set(s) {
    s.add(PR.floor(40, 30, '#6fb04a'), B(20, .02, 5.4, '#b98a5a', 0, 0, -3.1), ...N(6, i => B(20, .03, .06, '#ffffff', 0, 0, -.5 - i * 1.04)), ...N(16, i => G(B(.08, .9, .08, '#ffffff'), B(1.3, .08, .05, '#ffffff', .65, .8, 0), B(1.3, .08, .05, '#ffffff', .65, .45, 0)).at(-9 + i * 1.3, 0, -6.2)), ...N(7, i => PR.tree(-9 + i * 3, -9 - (i % 2), { h: 3 + (i % 3) * .5 })), PR.cloud(-3, 5.8, -13, 1.4), PR.cloud(3.6, 6.6, -14, 1.6), G(B(6, 2.2, 2.4, '#f4f1ec'), wedge(6.4, 1.0, 2.8, '#c8202f', 0, 2.2, 0), sign('SIMPLY DERBY', 3.4, .6, { bg: '#1f4a34', c: '#ffd23f', font: 'Serif' }, 0, 1.5, 1.25)).at(4.8, 0, -9.5)); const cs = ['#8a5a34', '#3b2a20', '#d9b98a', '#6b4a35', '#a0522d']; const hs = N(5, i => { const h = PR.horse({ c: cs[i], n: i + 1, b: ['#e0383e', '#2f5bff', '#ffd23f', '#2f9d55', '#e58aa8'][i] }); h.position.z = -1.0 - i * 1.04; h.rotation.y = PI / 2; s.add(h); return h; }); s.prop('race', G(B(4, 1.6, .02, '#ffffff@.01', 0, .4, -2))); s.prop('sad', hs[3]); s.cam('gallop', [5.3, .95, .2], [1.2, 1.12, -2.5], 44); s.cam('grand', [-3.6, 2.0, 2.4], [.4, .85, -3.0], 44); s.prop('h1', hs[0]); s.cams.wide = { eye: [0, 2.2, 7.4], look: [0, 1.3, -1], fov: 42 };
    return (t, c) => { const q = c.cue('race'); hs.forEach((h, i) => { const sp = [2.6, 2.4, 2.2, 2.5, 1.9][i]; if (q >= 0) { h.position.x = ((q * sp * 1.9 + 3.4) % 8) - 4; PR.step(h, t + i, 17, .75); h.position.y = .12 * abs(sin(t * 9 + i)); } else { h.position.x = -1.8 + i * .5; PR.step(h, 0, 0, 0); h.position.y = 0; } h.head.rotation.x = .12 * sin(t * (q >= 0 ? 9 : 2) + i); if (c.on('sorry') && i === 3) { h.position.set(1.2, 0, .1); h.rotation.y = .4; h.head.rotation.x = .5; } }); };
  },
  hud(g, t, c) { const s = c.show, a = s.wt(5, 'five') - .3; const on = t >= s.u[4].s && t < s.u[6].s; const heat = t >= s.u[1].s && t < s.u[4].s; if (!on && !heat) return; const z = 96, X = 180, Y = 210; card(g, X - 40, Y - 38, 5 * z * 1.5 + 80, 5 * z + 70, { r: 30, bg: '#fff', bc: STK.navy, bw: 6, sh: 12 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const x = X + j * z * 1.5, y = Y + i * z; const win = i === 0 && j === 0; const sus = [[1, 0], [2, 0], [0, 1], [1, 1], [0, 2]].some(([p, q]) => p === i && q === j); let col = '#dfe4f2', tc = '#8a93b5'; if (heat) { const h = t - s.u[1].s; if (h > i * .16) { col = j === 0 ? '#ffd23f' : '#e9edff'; tc = STK.navy; } if (t >= s.u[2].s && t < s.u[3].e && i === 0 && j === 1) { col = '#e0383e'; tc = '#fff'; } } else { if (win) { col = '#4be08a'; tc = STK.navy; } else if (sus && t >= a) { col = '#ffd23f'; tc = STK.navy; } } rr(g, x, y, z * 1.4, z * .86, 18); g.fillStyle = col; g.fill(); txt(g, heat ? ['1st', '2nd', '3rd', '4th', '5th'][j] : win ? '1st' : sus && t >= a ? '?' : '✗', x + z * .7, y + z * .45, 40, tc, { o: 0, font: 'InterX' }); } txt(g, heat ? '5 HEATS' : 'AFTER 6 RACES', 540, Y + 5 * z + 6, 34, STK.navy, { o: 0, font: 'InterX' }); },
  shots: `
1 cam gallop | m:wow+telescope, you:smile | !race ; #train:.5 ; #whistle
.@Five cam grand push | - | #tick
.@No cu m | m:sus+scratch | pop:No stopwatch~white~380~130 ; #tick
.@What's wide | m:think+chin, you:smile+cross | q:Fewest races for the *3 fastest*?~210
2 mcu m u.27 push | m:grin+count | #tick ; #tick@+.2 ; #tick@+.4
.@Six mcu m u.27 crash | m:proud+pointup | pop:6~white~640~200 ; #thud
3 mcu you u.27 long push | you:sus+talk1 | #sting@second
4 mcu m u.27 | m:shock+rest | pop:Sent home~red~800~110 ; #wah
5 mcu you u.27 long push | you:focus+present | #tick
.@There's ms you u.55 | you:grin+count | pop:5 suspects~yellow~800~110 ; #ding
.@One ins race p10 d1.4 crash | - | #whistle ; #train:.5
6 cu m | m:nerv+pinch | pop:7?~white~380~200 ; #tick
7 cu you crash | you:smug+cross | big:7~green ; #right
8 cu m push | m:sad+look>sad+pointL | !sorry ; #tick
.@horse ins sad p6 d1.05 | - | bub:sad~It's fine. ; #moan
9 two you,m | you:smile+wave, m:cry+beg | pop:Losing once ≠ slow~yellow~420~120 ; #ding
`,
};
export default D2;
