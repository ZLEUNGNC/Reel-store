import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const { STK, card, txt } = U; const OUT = '#1b1626', YEL = '#ffd23f';
const elfEars = (p, c) => p.head.add(...[-1, 1].map(q => C(0, .055, .24, c, 0, 0, 0, 5).rz(q * -1.35).at(q * .24, .0, 0)));
D2.L01 = {
  mood: 'warm', title: "SANTA'S ONLINE\n*ASSESSMENT*", end: { mode: 'streak', who: 'b,elf', arm: ['hips', 'facepalm'] }, stk: { to: 42 }, music: 'xmas', vfx: { santa: 'boss' }, look: { key: [1.35, 1.05, .78], exp: 1.05 },
  cast: { elf: ['s2 h:spiky/ginger t:sweater/lime l:red f:brown hat:santa/forest b:.72 big:1.18', -.85, .65, 30, { to: 'santa' }], santa: ['s1 h:none hat:santa/red t:santa/red l:red f:black bigbeard:white mo:white wr w:1.45 b:1.12 g:gold', 8.1, -.55, 0, { base: 'sit', seat: .5, to: 'elf', arm: 'desk' }], b: ['s6 h:bun/black t:sweater/red l:forest f:brown hat:santa/lime b:.72 big:1.18 lash', 16.2, .55, -10, { to: 'cam' }] },
  set(s) {
    elfEars(s.P.elf, '#e9b896'); elfEars(s.P.b, '#8a5a3a'); const log = (x) => [PR.room(6.6, 5.6, 4.6, { f: '#9a6a42', w1: '#a8653f', skirt: '#6b3f26' }).at(x, 0, 0), ...N(7, i => B(6.6, .03, .06, '#7f4a2c', x, .55 + i * .62, -2.73))]; s.add(log(0), log(8), PR.floor(9, 7, '#9a6a42').at(16.2, 0, 0), PR.wall(9, 7, '#3f6a4a', 16.2, -3)); s.add(PR.win(-1.5, 1.6, -2.72, 0, { w: 1.2, h: 1.2, night: 1, f: '#e0383e' }), PR.win(1.7, 1.6, -2.72, 0, { w: 1.2, h: 1.2, night: 1, f: '#e0383e' }), PR.xmas(2.5, -1.8, { h: 2.4 }), PR.xmas(10.4, -1.6, { h: 2.6, seed: 4 }), ...N(14, i => S(.055, ['#ff5a4a!', '#ffd23f!', '#4be08a!', '#5fa8ff!'][i % 4], -3 + i * .46, 3.5 - .22 * sin((i % 7) / 6 * PI), -2.6, 0))); /* belt */ s.add(R(5.6, .7, .8, '#6b3f26', .2, 0, -.55, .04), B(5.6, .06, .7, '#23252f', .2, .7, -.55)); const PG = N(9, i => PR.gift(0, .76, -.55, { w: .42, h: .34, d: .4, c: ['#c8202f', '#2f9d55', '#2f5bff', '#ffb02f', '#7a4fd0'][i % 5], r: ['#ffd23f', '#fff', '#fff', '#c8202f', '#ffd23f'][i % 5] })); s.add(PG); const board = s.prop('board', PR.monitor((g, w, h, t) => { const c = s.ctl(t); g.fillStyle = '#173a24'; g.fillRect(0, 0, w, h); block(g, 'ELF OA', w * .05, h * .06, w * .9, h * .2, { font: 'Retro', c: '#ffd23f' }); const m = c.on('wrong') ? -1 : 0; block(g, c.on('q') ? 'SCORE ' + m : '80 / 8:00', w * .05, h * .32, w * .9, h * .4, { font: 'Mono', c: m < 0 ? '#ff6a5a' : '#fff' }); block(g, 'wrong = −1', w * .05, h * .78, w * .9, h * .15, { font: 'InterB', c: '#ff9a8a' }); }, .1, 2.35, -2.55, 0, { w: 1.9, h: 1.05, stand: 0 })); s.add(board); const mys = s.prop('mys', G(PR.gift(0, 0, 0, { w: .5, h: .42, d: .1, c: '#e0383e', r: '#fff' }), ...[-1, 1].map(q => T(.13, .02, '#e0383e', q * .24, .04, 0, 14)), rod([-.24, .3, 0], [-.36, .56, 0], .02, '#e0383e'), rod([-.46, .56, 0], [-.26, .6, 0], .02, '#e0383e')), [0, 0, .18, 0, 0, 0, 1]); mys.at(0, -6, 0); const prn = s.prop('prn', G(R(.75, .34, .5, '#c9ccd4', 0, 0, 0, .04), B(.5, .02, .3, '#fff', 0, .34, -.08).rx(-.9), B(.52, .02, .34, '#fff', 0, .1, .32), B(.12, .04, .02, '#4be08a!', .24, .24, .255), poly([[-.12, 0], [0, .2], [.12, 0]], .02, '#ffd23f', 0, .42, .2))).at(-9, .72, .5); s.add(PR.room(4, 4, 4.4, { f: '#c9a27a', w1: '#ffd0a0' }).at(-9, 0, -.4), PR.table(1.1, .8, .72, '#8a5a34', { x: -9, z: .5 }), prn, PR.xmas(-10.4, -1.2, { h: 2.2, seed: 8 })); const kid = s.extra('s1 h:pigtails/blond t:pj/pink l:pink b:.6', -9.9, .7, 50, { act: 'still', sc: .72 }); /* santa's desk */ s.add(PR.desk(8.1, .25, { w: 1.9, c: '#7a3f22' }), PR.armchair(8.1, -.85, { c: '#7a1a22' }), PR.mug(7.45, .74, .3, { c: '#c8202f', steam: 1 }), PR.pic('NAUGHTY\nNICE\nWAITLISTED', 1.0, 1.1, 6.4, 2.6, -2.7, 0, '#d9a92f'), PR.chair(8.1, 1.55, { ry: PI })); const wall_ = N(64, i => { const m = PR.gift(0, 0, 0, { w: .44, h: .4, d: .4, c: ['#c8202f', '#ffd23f', '#2f5bff', '#ffffff', '#7a4fd0'][i * 7 % 5], r: ['#fff', '#c8202f', '#ffd23f', '#2f9d55', '#fff'][i * 7 % 5] }); s.add(m); return m; }); const cal = s.prop('cal', G(R(.8, .8, .04, '#fff', 0, -.4, 0, .03), B(.8, .2, .05, '#e0383e', 0, .2, 0), sign('JULY', .7, .5, { d: 0, bg: '#fff', font: 'InterX' }, 0, -.08, .03), S(.1, '#ffd23f!', .55, .42, 0, 1))).at(15.0, 2.6, -.4); s.add(cal); s.cams.wide = { eye: [.1, 1.75, 5.6], look: [.05, 1.5, -.4], fov: 42 }; s.cam('sd', [8.4, 1.6, 4.3], [8.05, 1.35, -.3], 42); s.cam('kid', [-8.8, 1.45, 3.7], [-9.2, 1.1, .3], 40); s.cam('wall', [16.0, 1.8, 6.4], [16.0, 1.7, -.8], 42); s.mark('chair', 8.1, 1.2, 180);
    return (t, c) => { const v = c.on('fast') ? 2.6 : .7; const d = c.on('fast') ? s.cues.fast[0] * .7 + c.cue('fast') * 2.6 : t * .7; PG.forEach((m, i) => { m.position.x = 3 - ((d + i * .66) % 5.94); }); wall_.forEach((m, i) => { const q = t - s.u[7].s; const r = Math.floor(i / 8), k = i % 8; const on = q > i * .022; m.visible = q > 0 && on; m.position.set(16.2 - 1.75 + k * .5, r * .42 + (q < i * .022 + .15 ? .6 * (1 - (q - i * .022) / .15) : 0), -1.3 - (r % 2) * .06); }); kid.position.y = 0; };
  },
  shots: `
1 wide push | elf:happy+typefast | #sleigh
.@elves cu elf crash | elf:proud+hips | #spark
2 ins board p-4 d1.1 crash | elf:focus+typefast | #tick ; #slot
.@Six wide y8 | elf:scared+typefast | !fast ; #engine:.4 ; #clock
.@negative cu elf | elf:sweat+headhold | pop:WRONG = −1~red~380~160 ; #sting
3 cu elf push | elf:think+hold=mys+show | #squeak
.@bike ins mys p4 d1.5 | - | pop:?~yellow~380~330 ; #clock
4 cu elf shake | elf:shock+drop+gasp2 | !q ; !wrong ; pop:−1~red~380~330 ; #wrong
.@That cam kid crash | - | #sleigh ; pop:A PRINTER~white~380~170 ; #badum
5 cam sd push | santa:sus+desk, elf:at>chair+rest | #sleigh:.6
.@hire cu santa | santa:sus+steeple | #heart
6 cu elf crash | elf:love+heart | pop:passionate~white~380~150 ; #boing
7 cu santa push | santa:flat+cross | #thud
.@Keith cu elf | elf:sad+droop | tag:elf~KEITH ; #wah
8 cam wall crash | b:proud+hips | #pop ; #pop@+.2 ; #pop@+.4 ; #count
.@July ins cal p2 d1.2 crash | - | pop:SINCE JULY~yellow~1010~170 ; #ding
9 cu b push | b:smug+dust | pop:64 PARCELS~green~380~150 ; #right
10 cu santa crash | santa:laugh+hips | #sleigh
.@hired cu santa crash | santa:grin+thumbs2 | stamp:HIRED~green~600 ; #fanfare
`,
};
D2.L02 = {
  mood: 'nightin', title: 'YOUR COUSIN GOT A\n*GOLDMAN OFFER*', ho: { size: 116 }, end: { mode: 'puzzle', who: 'you,gran', arm: ['eat', 'give'] }, stk: { q: 'Two ropes. One hour each, burning unevenly. Which can you time?', a: ['45 min', '35 min', '50 min', '25 min'], ok: 0 }, music: 'xmas*.8', look: { key: [1.3, 1.0, .68], sky: [.42, .36, .44], exp: 1.12 },
  cast: { you: ['s2 h:curtain/brown t:sweater/red l:navy hat:crown/orange', -.5, -.75, 6, { base: 'sit', seat: .46, to: 'aunt', arm: 'desk' }], cous: ['s2 h:slick/blond t:vest/navy/white/sky l:tan txt:GOLDMAN', .5, -.75, -6, { base: 'sit', seat: .46, to: 'you', arm: 'desk' }], aunt: ['s2 h:curly/chest t:sweater/forest l:wine lash ear:gold lips:red hat:crown/pink', 1.45, .1, -62, { base: 'sit', seat: .46, to: 'you', arm: 'desk' }], gran: ['s1 h:bun/white t:sweater/lilac l:slate lash wr g:gold hat:crown/yellow b:.92', -1.45, .1, 62, { base: 'sit', seat: .46, to: 'you', arm: 'desk' }] },
  set(s) {
    s.add(PR.room(7, 6.4, 4.8, { f: '#6b4530', w1: '#7a2f3a', skirt: '#f1e3d0', rail: '#f1e3d0' }), PR.xmas(-2.5, -2.3, { h: 3.0, seed: 3 }), PR.win(1.9, 1.4, -3.12, 0, { w: 1.2, h: 1.4, night: 1 }), PR.table(2.3, 1.3, .74, '#8a5a34', { z: .15 }), Q(2.2, 1.2, '#f4f1ea', 0, .746, .15).rx(-PI / 2), Q(.4, 1.2, '#c8202f', 0, .75, .15).rx(-PI / 2), PR.pend(0, 3.35, .1, { c: '#d9a92f', r: .36 }), PR.gift(2.4, 0, -1.6, { c: '#2f5bff' }), PR.gift(-1.7, 0, -2.3, { c: '#ffd23f', r: '#c8202f' })); const pot = (sc = 1) => S(.055, '#e0a94a', 0, .04, 0, 1).sc(1.25 * sc, .9 * sc, sc); s.add(G(R(.62, .06, .42, '#e8ecf2', 0, 0, 0, .03), R(.4, .2, .28, '#c8803a', 0, .05, 0, .1), ...[-1, 1].map(q => G(C(.05, .07, .16, '#c8803a', 0, 0, 0, 7), S(.035, '#f4f1ea', 0, .18, 0, 0)).rz(q * -1.1).at(q * .24, .12, .06))).at(.1, .76, .3)); const pots = N(9, i => { const m = pot(); m.at(-.72 + (i % 3) * .11, .77 + Math.floor(i / 6) * .08, .05 + Math.floor(i / 3 % 2) * .11); s.add(m); return m; }); const spud = pot(2.6); s.prop('spud', spud, [0, .02, .06, 0, 0, 0, 1]); spud.at(0, -6, 0); const inM = pot(2.1).at(0, -.13, .27); inM.visible = false; s.P.you.head.add(inM); const crk = s.prop('crk', G(C(.06, .06, .3, '#2f9d55', 0, 0, 0, 10).rz(PI / 2).at(.15, 0, 0), ...[-1, 1].map(q => C(.075, .035, .12, '#ffd23f', 0, 0, 0, 8).rz(q * PI / 2).at(q * .15, 0, 0)))).at(.95, 1.05, .1); s.add(crk); const rps = N(2, i => { const g = G(); const n = 14; g.segs = N(n, k => { const m = R(.093, .075, .075, k % 2 ? '#d9b36a' : '#c49a50', 0, 0, 0, .025); m.k = k; g.add(m); return m; }); g.fl = [PR.flame(.2), PR.flame(.2)]; g.add(...g.fl); s.add(g); return g; }); s.prop('rp', G(B(2.4, 1.1, .02, '#ffffff@.01', 0, 1.75, .3))); const un = s.extra('s1 h:ring/grey t:sweater/orange l:char', 2.05, -.95, -40, { sit: .46 }), gd = s.extra('s1 h:bald t:sweater/slate l:brown g', -2.05, -.95, 40, { sit: .46 }); const pud = s.prop('pud', G(S(.17, '#4a2a1c', 0, .15, 0, 2).sc(1, .9, 1), S(.12, '#fff6e6', 0, .27, 0, 1).sc(1.1, .4, 1.1), S(.03, '#e0383e', 0, .34, 0, 0), C(.24, .2, .02, '#e8ecf2', 0, 0, 0, 16)), [0, -.02, .12, 0, 0, 0, 1]); pud.at(0, -6, 0); s.cams.wide = { eye: [.1, 2.2, 5.9], look: [0, 1.35, -.2], fov: 42 }; s.cam('fam', [.2, 1.8, 3.9], [.05, 1.32, -.4], 46); s.cam('rope', [.05, 1.95, 3.5], [0, 1.78, 0], 44);
    return (t, c) => { inM.visible = c.on('mouth') && !c.on('swallow'); const eat = c.on('out') ? 9 : c.on('mouth') ? 3 : 0; pots.forEach((m, i) => m.visible = i >= eat || !(c.on('mouth') || c.on('out'))); if (c.on('out')) pots.forEach(m => m.visible = false); crk.visible = !c.on('pull'); const on = c.on('ropes') && !c.on('noropes'); rps.forEach((g, i) => { g.visible = on; g.position.set(0, 2.42 - i * .36, .35); const L = 14 * .088; let a = 0, b = 0; const q = c.cue('burn'); if (q >= 0) { const r1 = cl(q / 2.6); if (i === 0) { a = r1 * .5; b = r1 * .5; } else { a = r1 * .5; } const q2 = c.cue('burn2'); if (i === 1 && q2 >= 0) { const r2 = cl(q2 / 1.3); a = .5 + r2 * .25; b = r2 * .25; } } const wob = .02 * sin(t * 6 + i); g.segs.forEach(m => { const k = (m.k + .5) / 14; m.visible = k > a && k < 1 - b; m.position.set((k - .5) * L, wob * (m.k % 2 ? 1 : -1), 0); }); const lit = q >= 0 && a + b < .995; g.fl[0].visible = lit; g.fl[1].visible = lit && (i === 0 || c.cue('burn2') >= 0); g.fl[0].position.set((a - .5) * L, .04, 0); g.fl[1].position.set((.5 - b) * L, .04, 0); g.fl.forEach(f => f.flick(t)); }); };
  },
  shots: `
1 wide push | cous:smug+cross, you:sad+rest, aunt:happy, gran:smile | #bell
.@Your cu cous crash | cous:proud+hips | tag:cous~COUSIN~Goldman offer ; #spark
.@You've mcu you crash | you:flat+rest | tag:you~YOU~paper hat ; #badum
2 cam fam push | aunt:evil+chin, cous:smug, gran:smile | #sting
.@you cu aunt | aunt:grin+pointcam | #heart
3 mcu you crash | you:sweat+hold=spud+show | #squeak
.@mouth cu you | you:tired+drop+rest | !mouth ; #pop ; #chew
.@Genius cu you | you:smug+pointup | pop:GENIUS~green~380~200 ; #ding
4 wide | crowd:lean, you:nerv+eat | #tick
.@Grandad cam fam crash | aunt:sus+pointcam, cous:evil+pointcam, gran:sus+pointcam | #sting
.@out cu you | you:shock+rest | !out ; !swallow ; pop:0 LEFT~red~380~200 ; #wrong
5 cam fam crash | aunt:laugh+pull, cous:laugh+pull | !pull ; #crack ; flash:white
.@brainteaser cu cous | cous:grin+read | #paper
6 cam rope crash | cous:smug+read | !ropes ; #spark
.@unevenly cam rope y-6 | - | pop:1 HOUR EACH~yellow~380~130 ; #fire:.4
.@forty cu cous | cous:smug+pointcam | pop:45 MIN?~white~380~190 ; #clock
7 cu cous push | cous:nerv+scratch | #heart
.@know cam fam | aunt:shock+look>cous, gran:sus+look>cous, cous:scared+shrug | #scratch ; #gasp
8 mcu you crash | you:proud+pointup | #ding
.@both cam rope | - | !burn ; pop:30 MIN~yellow~1010~150 ; #fire
.@When cam rope crash | - | !burn2 ; pop:+ 15 MIN = 45~green~1010~140 ; #fire ; #right
9 cu gran crash | gran:rage+pointcam | !noropes ; #thud
.@pudding cu you | you:star+hold=pud+eat, gran:happy+clap | #fanfare ; #chew
`.replace('you:nerv+eat', 'you:nerv+rest'),
};
D2.L03 = {
  mood: 'cool', title: 'SECRET SANTA AT\n*GOLDMAN*', end: { mode: 'hire', who: 'int,md', arm: ['cross', 'clap'] }, stk: { q: 'A time you delivered under budget?', top: '#24346b', skin: '#8a5a3a', hair: '#1c1717' }, music: 'orch*.75',
  cast: { md: ['s1 h:slick/grey t:suit/char/white/red l:char wr bush w:1.15', 0, -1.6, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'desk' }], an: ['s2 h:bob/chest t:suit/slate/white l:slate lash g', -1.05, -.6, 60, { base: 'sit', seat: .5, to: 'md', arm: 'desk' }], leg: ['s4 h:side/black t:suit/brown/cream/navy l:brown g:round', 1.05, -.6, -60, { base: 'sit', seat: .5, to: 'md', arm: 'desk' }], int: ['s7 h:afro/black t:sweater/red l:navy lan:sky/INTERN', 1.95, 1.35, -120, { to: 'md', arm: 'behind' }] },
  set(s) {
    s.add(PR.room(6.8, 6.4, 4.8, { f: '#5a6478', w1: '#cfd8e6', skirt: '#9aa6ba' }), PR.win(-1.75, 1.2, -3.12, 0, { w: 2.0, h: 2.0, night: 1, city: 1 }), PR.win(1.75, 1.2, -3.12, 0, { w: 2.0, h: 2.0, night: 1, city: 1 }), PR.table(1.5, 2.6, .74, '#5a3a2a', { z: -.35 }), PR.xmas(-2.6, -2.4, { h: 2.0, seed: 7 }), ...N(12, i => S(.05, ['#ff5a4a!', '#ffd23f!', '#4be08a!'][i % 3], -2.9 + i * .53, 3.7 - .16 * sin((i % 6) / 5 * PI), -3.0, 0))); const scr = s.prop('scr', PR.monitor((g, w, h, t) => { const c = s.ctl(t); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); if (c.on('val')) { block(g, 'CANDLE DCF', w * .05, h * .05, w * .6, h * .14, { font: 'InterX', al: 'left' }); N(8, i => { g.fillStyle = '#2f5bff'; const q = h * (.55 - i * .055) * cl(c.cue('val') * 3 - i * .2); g.fillRect(w * (.07 + i * .108), h * .86 - q, w * .08, q); block(g, 'Y' + (i + 1), w * (.07 + i * .108), h * .88, w * .08, h * .08, { font: 'InterB' }); }); block(g, 'wax growth: 2%', w * .55, h * .2, w * .42, h * .1, { font: 'InterM', c: '#e0383e' }); } else { g.fillStyle = '#24346b'; g.fillRect(0, 0, w, h); block(g, 'PROJECT\nREINDEER', w * .08, h * .18, w * .84, h * .42, { font: 'Serif', c: '#fff' }); block(g, `Slide ${c.on('slides') ? Math.min(60, 1 + Math.floor(c.cue('slides') * 55)) : 1} of 60`, w * .25, h * .72, w * .5, h * .12, { font: 'InterM', c: '#9fb8ff' }); } }, 0, 2.05, -3.0, 0, { w: 2.0, h: 1.15, stand: 0 })); s.add(scr); const book = s.prop('book', PR.stack(.0, .74, -.3, .5, { n: 14, seed: 4 })); s.add(book); const can = s.prop('can', G(C(.07, .07, .2, '#f4e6d0', 0, 0, 0, 12), C(.006, .006, .04, '#222', 0, .2, 0, 4), PR.flame(.09).at(0, .23, 0))).at(-.38, .74, .3); s.add(can); const pie = s.prop('pie', G(C(.11, .08, .07, '#d99a4a', 0, 0, 0, 12), C(.115, .115, .015, '#e8b060', 0, .07, 0, 12), poly(N(10, i => { const a = i / 10 * TAU - PI / 2, r = i % 2 ? .025 : .055; return [cos(a) * r, sin(a) * r]; }), .01, '#f4d8a0', 0, .09, 0).rx(-PI / 2), PR.rope([[-.22, .18], [.22, .18]], '#e0383e').sc(.3).at(0, 0, .12))).at(.36, .74, .3); s.add(pie); const mg = s.prop('mg', PR.mug(0, 0, 0, { h: .2, c: '#c8202f' }), [0, -.02, .1, 0, 0, 0, 1]); mg.at(0, -6, 0); const sock = q => G(R(.11, .3, .11, ['#2f9d55', '#c8202f'][q], 0, 0, 0, .04), R(.11, .11, .24, ['#2f9d55', '#c8202f'][q], 0, -.03, .08, .045), R(.13, .06, .13, '#fff', 0, .27, 0, .02)); const socks = s.prop('socks', G(sock(0).at(-.08, 0, 0), sock(1).at(.08, 0, 0), sign('£4', .16, .1, { d: .01, bg: YEL }, 0, .16, .08)), [0, -.05, .12, 0, 0, 0, 1]); socks.at(0, -6, 0); const months = N(4, i => { const m = G(R(.62, .62, .04, '#fff', 0, 0, 0, .03), B(.62, .15, .05, '#e0383e', 0, .47, 0), sign(['SEP', 'OCT', 'NOV', 'DEC'][i], .54, .36, { d: 0, bg: '#fff', font: 'InterX' }, 0, .24, .03)); s.add(m); return m; }); const plq = s.prop('plq', sign('MANAGING DIRECTOR', 1.1, .22, { d: .08, bg: '#d9a92f', font: 'Serif' }, 0, .9, .82)); s.add(plq); s.cams.wide = { eye: [.2, 2.2, 5.9], look: [0, 1.5, -.7], fov: 42 }; s.cam('md', [0, 1.7, 1.2], [0, 1.4, -1.6], 40); s.mark('boss', 0, -1.6, 0); s.mark('off', 9, 9, 0);
    return (t, c) => { months.forEach((m, i) => { const q = c.cue('mon') - i * .16; m.visible = c.on('mon') && q > 0 && !c.on('nomon'); m.position.set(-.72 + (i % 2) * .78 + .3, 3.0 - Math.floor(i / 2) * .74, .3); m.scale.setScalar(Math.max(.01, back(q / .2))); }); can.children[2].flick(t); plq.visible = c.on('boss'); };
  },
  shots: `
1 wide push | md:sus+steeple, an:focus+type, leg:focus+write | #sleigh
.@Ten cu md | md:flat+pinch | pop:£10 LIMIT~yellow~380~150 ; #cash
.@four wide y-8 | md:bored+chin | !mon ; #tick ; #tick@+.16 ; #tick@+.32 ; #tick@+.48
2 ins scr p-2 d1.0 crash | - | !nomon ; #boom
.@Sixty ins book p10 d2.2 | an:proud+present | !slides ; cnt:0~60~slides~.6 ; #paper ; #count
3 ins can p6 d1.7 crash | an:sus+chin | #fire:.3
.@Assume ins scr p-2 d1.0 crash | an:proud+pointL | !val ; #slideup
.@eight cu an | an:smug+steeple | #ding
4 cu leg crash | leg:sus+pointcam | #scratch
.@mince ins pie p8 d1.8 | - | pop:NUTS? LIABILITY?~red~380~125 ; #siren:.4
5 cu md push | md:sus+hold=mg+show | pop:EXIT STRATEGY?~white~380~130 ; #tick
6 cu int crash | int:smile+hold=socks+show | #spark
.@socks ins socks p4 d1.7 crash | - | pop:£4~green~380~300 ; #fanfare
7 wide crash | md:shock+drop, an:shock+look>int, leg:shock+look>int, int:nerv+hold=socks+show | #scratch
.@time cu an | an:shock+gasp2 | pop:ON TIME?~yellow~380~180 ; #gasp
.@Under cu leg | leg:cry+gasp2 | pop:UNDER BUDGET?!~green~380~130 ; #cheer:.4
8 cu md crash | md:wow+pointcam | #sting
9 cam md crash | md:at>off, int:at>boss+drop+smug+sit=.5+steeple | !boss ; #boom
.@director cu int push | int:proud+cross | tag:int~MD~since Tuesday ; #ding
`,
};
const fw = (c, n = 26) => { const g = G(...N(n, i => { const m = S(.055, c + '!', 0, 0, 0, 0); return m; })); const r = rng(c + n); g.d = N(n, i => { const a = r() * TAU, b = Math.acos(2 * r() - 1); return [sin(b) * cos(a), sin(b) * sin(a), cos(b) * .5]; }); g.run = q => { g.visible = q >= 0 && q < 1.5; if (!g.visible) return; const k = 1 - Math.exp(-q * 3.2); g.children.forEach((m, i) => { m.position.set(g.d[i][0] * k * 1.7, g.d[i][1] * k * 1.7 - .5 * q * q, g.d[i][2] * k); m.scale.setScalar(Math.max(.02, 1.2 * (1 - q / 1.5))); }); }; return g; };
D2.L04 = {
  mood: 'night', title: '"THIS YEAR I\'M\n*APPLYING EARLY"*', end: { mode: 'streak', who: 'you,mate', arm: ['cheer', 'cheer'] }, stk: { to: 7 }, music: 'club*.85', look: { key: [.95, .85, 1.1], sky: [.34, .34, .58], bloom: .75, exp: 1.18 },
  cast: { you: ['s2 h:side/chest t:shirt/white tie:gold l:navy hat:party/gold', -.55, .6, 30, { to: 'mate' }], mate: ['s7 h:locs/black t:vest/purple/black/yellow l:black g:gold', .62, .5, -30, { to: 'you' }] },
  set(s) {
    s.add(PR.floor(9, 5, '#6b5a4a').at(0, 0, .6), ...N(12, i => B(.05, .012, 5, '#5a4a3c', -3.6 + i * .65, .002, .6)), B(9, .9, .16, '#4a4660', 0, 0, -1.8), B(9.1, .08, .26, '#6a6684', 0, .9, -1.8), ...N(15, i => PR.tower(-9 + i * 1.35, -8 - (i % 3) * 1.4, { h: 2.4 + (i * 7 % 6) * .8, w: 1.2, d: 1.2, c: ['#2a2f52', '#343a62', '#232845'][i % 3], win_: '#ffd98a!', lit: 1, seed: i + 5, y: -2.4 })), G(B(.9, 6.0, .9, '#8a7448', 0, 0, 0), B(1.1, 1.2, 1.1, '#a88c58', 0, 6.0, 0), D(.44, '#fff6d8!', 0, 6.6, .56, 20), B(.04, .32, .01, OUT, 0, 6.6, .58), B(.04, .38, .01, OUT, .0, 6.6, .59), C(0, .8, 1.5, '#4a5a4a', 0, 7.2, 0, 4).ry(PI / 4)).at(2.1, -2.4, -7), ...N(18, i => S(.05, ['#ffd98a!', '#ff9ad0!', '#8fd8ff!'][i % 3], -4 + i * .47, 3.0 - .28 * sin((i % 6) / 5 * PI), -1.2, 0))); PR.crowd(s, 2, { x0: -3.0, x1: 3.0, z0: -.6, dz: -.6, dy: 0, n: 7, seed: 91, act: 'dance', skip: (x, z, i, j) => j === 0 && abs(x) < .5, hats: ['party/pink', .6] }, randSpec); const F = [fw('#ffd23f'), fw('#ff5a8a'), fw('#5fd0ff'), fw('#7dff9a'), fw('#ff9a3d'), fw('#c08aff')]; s.add(F); const FP = [[-1.7, 4.9, -5], [1.5, 5.6, -6], [0, 6.2, -5.5], [2.4, 4.4, -5], [-2.6, 5.9, -6], [.6, 4.6, -4.6]]; F.forEach((f, i) => f.at(...FP[i])); const big = s.prop('big', texq(1.7, 1.7, (g, w, h, t) => { const c = s.ctl(t); const n = s.cd(t); if (!n) return; block(g, String(n), 0, 0, w, h, { font: 'Bricolage', c: '#ffe27a' }); }, 0, 3.55, -2.2, 0, { dyn: 1, glow: 1, cut: true, res: 260 })); s.add(big); s.cd = t => { const W_ = []; for (const [l, ws] of [[1, ['Ten', 'Nine', 'Eight']], [4, ['Seven', 'Six']], [6, ['Five', 'Four']], [8, ['Three', 'Two']], [10, ['One']]]) for (const w of ws) W_.push([s.wt(l, w), W_.length]); let n = 0; for (const [q, i] of W_) if (t >= q - .02) n = 10 - i; if (t > s.u[10].s) return 0; return n; }; const cf = PR.rain(60, 7, 5, 4, { ball: .03, c: '#ffd23f', sp: .9 }).at(0, 0, 0), c2 = PR.rain(50, 7, 5, 4, { ball: .03, c: '#ff8fc0', sp: .8, seed: 'k' }); s.add(cf, c2); s.prop('fiz', G(C(.022, .03, .02, '#fff', 0, 0, 0, 8), C(.006, .006, .1, '#fff@.7', 0, .02, 0, 5), C(.03, .02, .16, '#ffe9a0', 0, .12, 0, 8)), [0, .0, .04, 0, 0, 0, 1]).at(0, -6, 0); s.cams.wide = { eye: [.1, 1.8, 6.4], look: [0, 2.0, -.5], fov: 44 }; s.cam('crowd', [0, 2.0, 3.6], [0, 2.35, -1.2], 48); s.cam('sky', [0, 1.4, 5.2], [0, 3.9, -3], 52);
    return (t, c) => { const T0 = c.on('boom') ? s.cues.boom[0] : 1e9; F.forEach((f, i) => { let q = t > T0 ? (t - T0 - i * .22) % 1.7 : (t + i * 1.9) % 7.3 - 3; if (t < T0 && i > 1) q = -1; if (t > T0 && t < T0 + i * .22) q = -1; f.run(q); }); [cf, c2].forEach(m => { m.visible = c.on('boom'); m.run(t); }); const n = s.cd(t); big.visible = n > 0 && t > 2.45; big.scale.setScalar(1); };
  }, hold0: { mate: 'fiz' },
  shots: `
1 cam crowd push | you:star+cheer, mate:star+cheer | crowd:jump ; #cheer
.@Eight wide | you:happy+fist, mate:happy+hold | crowd:jump ; #heart
2 wide push | you:proud+pointup, mate:smile+hold | crowd:dance ; #tick
.@resolution cu you crash | you:proud+heart | pop:RESOLUTION~yellow~380~150 ; #spark
3 cu you push | you:star+fist | #ding
.@early cu you | you:grin+cheer | pop:EARLY!~green~380~250 ; #cheer:.4
4 cam crowd crash | - | crowd:jump ; #cheer
5 cu mate push | mate:sus+chin | #scratch
.@Loads cu mate y-16 | mate:cringe+shrug | #tick
.@July cu you crash | you:shock+rest | pop:JULY~red~380~280 ; #wrong
6 cam crowd crash | - | crowd:jump ; #cheer
7 cu you shake | you:scared+headhold | #heart
8 cam sky crash | - | crowd:jump ; #cheer
9 cu mate push | mate:smile+count | list:Off-cycles~Late spring weeks~Practice ; #tick@Off ; #tick@Late ; #ding@practice
10 cam sky crash | you:star+cheer, mate:star+cheer | !boom ; crowd:jump ; flash:white ; #boom ; #cheer
11 cam crowd | - | crowd:dance ; pop:"MONDAY"~white~380~190 ; #cheer:.5
.@You cu you push | you:focus+phone | stk:streak~780 ; #level
`,
};
import { folder } from "./folder.mjs"; Object.assign(D2, await folder("lessons"));   // b4: one file per reel in reels/lessons/
import { hooks } from "../core/hooks.mjs"; hooks(D2);   // NB03H and so on: new hook and CTA (kit/vary.py)
export default D2;
