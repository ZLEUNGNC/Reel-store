import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const { STK, card, txt } = U; const OUT = '#1b1626', YEL = '#ffd23f';
D2.J01 = {
  mood: 'nightin', title: '"WHY SHOULD WE\n*HIRE YOU?"*', ho: { size: 114 }, end: { mode: 'hire', who: 'you,bad', arm: ['rest', 'offer'] }, stk: { q: 'Why should we hire you?', top: '#8a93a3', skin: '#e9b896', hair: '#6b3f2a' }, music: 'tense', look: { key: [1.4, 1.22, .9], sky: [.34, .38, .48], exp: 1.3, vig: .5 },
  cast: { you: ['s2 h:curtain/chest t:sweater/slate l:navy', 0, -.62, 0, { base: 'sit', seat: .48, to: 'cam', arm: 'desk' }], bad: ['s1 h:slick/black t:shirt/char tie:red l:black mo:black bush w:1.3 b:1.06', -1.15, .75, 125, { to: 'you' }], good: ['s6 h:crop/grey t:suit/brown/cream/navy l:brown wr g:round', 1.2, .55, -120, { to: 'you', arm: 'hold' }] },
  set(s) {
    s.add(PR.room(6, 5, 4.6, { f: '#4a5260', w1: '#5a6678', skirt: '#3a4250' }), Q(2.8, 1.25, '#1f2a38', 0, 2.05, -2.42), R(3.0, .1, .1, '#2a313d', 0, 1.36, -2.42, .02), R(3.0, .1, .1, '#2a313d', 0, 2.68, -2.42, .02), PR.table(1.7, .8, .76, '#9aa3b2', { z: .1, leg: '#5a6372' })); const lamp = G(C(.008, .008, 1.3, '#111', 0, 0, 0, 4), C(.05, .36, .26, '#2f7d3e', 0, -.24, 0, 14, { ds: true }), S(.1, '#fff2c0!', 0, -.22, 0, 1), C(.1, 1.0, 1.9, '#fff3c4+@.07', 0, -2.15, 0, 18)); lamp.at(0, 3.35, .1); s.add(lamp); const tape = s.prop('tape', G(R(.42, .1, .26, '#23252f', 0, 0, 0, .02), ...[-1, 1].map(q => G(C(.075, .075, .02, '#c9ccd4', 0, 0, 0, 10), ...N(3, i => B(.13, .022, .02, '#5a6372').ry(i / 3 * PI))).at(q * .1, .1, 0)), S(.018, '#ff4a4a!', .17, .1, .1, 0))).at(-.5, .77, .22); const ket = s.prop('ket', G(C(.15, .2, .26, '#c9ccd4', 0, 0, 0, 14), C(.08, .15, .06, '#9aa3b2', 0, .26, 0, 14), S(.03, '#23252f', 0, .34, 0, 0), T(.13, .022, '#23252f', -.2, .17, 0, 10, {}, PI).rz(PI / 2), C(.02, .045, .2, '#c9ccd4', .2, .1, 0, 7).rz(-.7), B(.26, .05, .02, '#23252f', 0, .1, .19)), [0, -.02, .16, 0, 0, 0, 1]); ket.at(0, -6, 0); const kst = PR.puff(8, .1, '#ffffff', { sc: .05, up: .8, op: .5 }); s.add(kst); const cof = s.prop('cof', PR.mug(0, 0, 0, { h: .15, c: '#fff' }), [0, -.02, .08, 0, 0, 0, 1]); cof.at(0, -6, 0); /* next door */ s.add(PR.room(7, 7, 4.6, { f: '#6a7280', w1: '#7f8aa0' }).at(12, 0, -1), sign('ROOM 2: HARD WORKERS', 3.2, .5, { bg: '#ffd23f' }, 12, 3.4, -4.4)); PR.crowd(s, 6, { x0: 9.4, x1: 14.6, z0: 1.3, dz: -.8, y0: 0, dy: .22, n: 9, seed: 11, act: 'jump' }, randSpec); const lab = ['PROBLEM', 'WHAT YOU DID', 'ONE NUMBER'].map((q, i) => { const m = sign(q, .85, .24, { bg: ['#ff8a7a', '#ffd23f', '#6fe09a'][i] }); s.add(m); return m; }); s.cams.wide = { eye: [.1, 1.95, 5.6], look: [0, 1.45, -.4], fov: 42 }; s.cam('nxt', [12, 2.6, 6.2], [12, 1.7, -1], 44); s.cam('over', [0, 3.6, 2.9], [0, 1.1, -.4], 40);
    return (t, c) => { const cc = s.cuts.find(q => t >= q.t && t < q.e); lamp.children[3].visible = !cc || !/^(cu|xcu|mcu|low|ms)/.test(cc.cam); lamp.rotation.z = .16 * sin(t * 2.1); tape.children[1].rotation.y = tape.children[2].rotation.y = t * 4; const h = ket.held; kst.visible = !!h && c.on('ket') && c.cue('ket') < 3; if (h) { const v = new THREE.Vector3(); ket.getWorldPosition(v); kst.position.set(v.x + .3, v.y + .28, v.z); } kst.run(t); lab.forEach((m, i) => { m.visible = c.on('l' + i) && !c.on('nolab'); m.position.set((i - 1) * .92, 2.45 + (i % 2) * .3, -.55); m.scale.setScalar(Math.max(.01, back(c.cue('l' + i) / .22))); }); };
  },
  shots: `
1 wide push | you:nerv+desk, bad:sus+cross, good:neutral+rest | #thud
.@HireVue ins tape p14 d1.7 | - | #clack ; #tick
.@Why cu bad crash | bad:rage+pointcam | #sting ; #thud
2 mcu bad y12 push | bad:rage+hips | #punch
3 cu you crash | you:sweat+heart | pop:hard worker~white~380~140 ; #squeak
4 cu bad | bad:flat+hold=ket+show | !ket ; #steam
.@kettle ins ket p6 d1.6 crash | - | #ding
5 cu you | you:nerv+present, bad:drop+cross | pop:passionate~white~380~150 ; #squeak
6 cu good push | good:flat+cross | #tick
.@people cam nxt crash | - | cnt:0~400~hard workers~.6 ; #cheer:.5
7 cu you crash | you:cry+surrender | #heart
.@I#1 cam over push | you:focus+talk | !l0@losing ; #tick ; #wrong@losing
.@I#2 cu you | you:focus+pinch | !l1 ; #ding
.@It#2 wide crash | you:proud+pointup, bad:wow, good:wow | !l2 ; pop:£90~green~380~260 ; #boom ; #cash@ninety
8 cu bad push | bad:love+give, good:hold=cof+hold | !nolab ; #spark
.@coffee cu good | good:happy+hold=cof+offer | #ding
9 mcu you | you:smile+sip | list:1. The problem~2. What you did~3. One number ; #tick ; #tick@+.28 ; #ding@+.56
.@That's two you,good | you:happy+thumbs, good:smile+write | #stamp
`,
};
D2.J02 = {
  mood: 'stage', title: '"TELL ME ABOUT\n*YOURSELF"*', end: { mode: 'hire', who: 'c,gm', arm: ['proud', 'cross'].map(x => x === 'proud' ? 'hips' : x) }, stk: { q: 'Tell me about yourself.', top: '#2f9d8a', skin: '#8a5a3a', hair: '#1c1717' }, music: 'show', capY: 1262,
  cast: { gm: ['s1 h:bald t:vest/gold/char l:black w:1.45 b:1.1 mo:black bush', 1.75, -.85, -40, { to: 'cam', arm: 'cross' }], a: ['s2 h:mop/ginger t:sweater/lime l:navy', 0, .35, 0, { to: 'cam', arm: 'rest' }], b: ['s1 h:slick/blond t:suit/slate/white/sky l:slate g:square', 7, 0, 0, { to: 'cam' }], c: ['s6 h:pony/black t:sweater/teal l:navy lash ear:gold', 7.9, 0, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(9, 5, '#7a4326').at(0, 0, 0), B(9, .5, .2, '#4a2614', 0, -.5, 2.5), PR.curtain(8.4, 6, '#a01f35', 0, 0, -2.3, { n: 15 }), PR.floor(5, 4, '#5a3a5a').at(7.5, 0, 0), PR.wall(5, 5, '#6a4a7a', 7.5, -1.6), sign('NEXT', 1.0, .4, { bg: '#ffd23f' }, 7.5, 3.1, -1.5), ...N(11, i => S(.06, '#ffeab0!', -2.6 + i * .52, .07, 2.3, 0))); const spots = [PR.spot(-2.6, 5.4, 1.5, 0, .35, '#fff3c4', { r: .95, op: .045 }), PR.spot(3.4, 5.4, 1.2, 1.75, -.85, '#ffb0d0', { r: .9, op: .045 })]; s.add(spots); const gg = G(C(1.02, 1.02, .07, '#d9a92f', 0, 0, 0, 28).rx(PI / 2), T(.93, .05, '#b8851f', 0, 0, .05, 28), C(.24, .3, .07, '#f0cf6a', 0, 0, 0, 16).rx(PI / 2).at(0, 0, .06)); const gong = s.prop('gong', G(...[-1, 1].map(q => R(.12, 2.75, .12, '#5a2c18', q * 1.2, 0, 0, .03)), R(2.7, .14, .14, '#5a2c18', 0, 2.7, 0, .03), gg)); gg.at(0, 1.55, 0); gong.at(.95, 0, -1.55); s.add(gong); const mal = s.prop('mal', G(C(.022, .022, .6, '#7a4a2f', 0, 0, 0, 7), S(.13, '#f4f1ec', 0, .66, 0, 1)), [0, -.05, .02, .5, 0, 0]); mal.at(0, -6, 0); const app = s.prop('app', PR.phone((g, w, h, t) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f9d8a'; g.fillRect(0, 0, w, h * .2); block(g, 'SPLIT THE GAS', w * .06, h * .05, w * .88, h * .11, { font: 'InterX', c: '#fff' }); ['Tom £12', 'Ama £12', 'Lou £12', 'Dave £0'].forEach((q, i) => { rr(g, w * .06, h * (.25 + i * .16), w * .88, h * .13, 16); g.fillStyle = i === 3 ? '#ffe0dc' : '#e6f6ee'; g.fill(); block(g, q, w * .1, h * (.265 + i * .16), w * .8, h * .1, { font: 'InterB', c: i === 3 ? '#c8202f' : '#1b1626' }); }); }, 0, 0, 0, { h: .5, res: 900 }), [0, .02, .06, 0, 0, 0, 1]); app.at(0, -6, 0); s.mark('mic', 0, .35, 0); s.mark('off', -3.6, .35, -90); s.add(G(C(.16, .18, .03, '#23252f'), C(.014, .014, 1.18, '#8a8d96'), S(.05, '#23252f', 0, 1.22, 0, 1)).at(.02, 0, .95)); s.cams.wide = { eye: [.2, 1.75, 6.4], look: [.35, 1.5, -.4], fov: 42 }; s.cam('gong', [.6, 1.6, 2.7], [1.15, 1.55, -1.4], 40); s.cam('wing', [7.4, 1.6, 4.4], [7.45, 1.4, 0], 38);
    return (t, c) => { const q = c.cue('g'); gg.rotation.x = q >= 0 ? .2 * sin(q * 34) * Math.exp(-q * 2.2) : 0; };
  }, hold0: { gm: 'mal' },
  shots: `
1 wide push | a:nerv, gm:flat+cross | #roll
.@Tell cu a | a:nerv+look>cam | #heart
.@thirty mcu a | a:sweat+tie | pop:30 SECONDS~yellow~380~150 ; #clock
.@gong cam gong crash | gm:evil+hold | #sting
2 cu a push | a:smile+wave | #squeak
.@Slough cam gong crash | gm:rage+jab, a:shock | !g ; #gong ; pop:GONG!~red~380~260
3 cu b crash | a:run>off~.6, b:at>mic+proud+present | #whoosh
.@dynamic wide shake | gm:rage+jab, b:shock | !g ; #gong ; lines
4 cu a crash | b:at>off+rest, a:at>mic+grin+present | #boing
.@sign cam gong crash | gm:rage+swing, a:shock | !g ; #gong ; pop:GONG!~red~380~260 ; #crash@+.2
5 cam wing | a:at>off, c:focus+dust | #tick
.@engineering cu c push | c:at>mic+smile+talk, gm:sus+cross | tag:c~ENGINEER~Leeds ; #tick
.@Last cu c | c:hold=app+showL+happy | #ding
.@Ninety ins app p2 d1.4 crash | - | pop:90 PEOPLE~green~380~150 ; #count
.@I#3 cu gm | gm:wow+hold | #heart
.@bigger wide crash | c:proud+drop+present, gm:love+clap | #fanfare ; #cheer ; crowd:jump
6 cu c push | c:smug+count | list:What you do~One thing you built~Why here ; #tick ; #tick@One ; #ding@Why
.@Fifteen cu gm | gm:smile+cross | pop:NO GONG~green~380~170 ; #right
`.replace(/hold=app\+showL/, 'hold=app+show').replace('gm:rage+swing', 'gm:rage+jab'),
};
D2.J03 = {
  mood: 'court', title: '"WHY *J.P. MORGAN?"*', ho: { size: 122 }, end: { mode: 'hire', who: 'you,l', arm: ['cheer', 'cross'] }, stk: { q: 'Why J.P. Morgan?', top: '#5a6fc0', skin: '#c98e66', hair: '#1c1717' }, music: 'orch*.8', vfx: { j: 'hall' },
  cast: { j: ['s1 h:none hat:wig t:robe/red/white l:black wr bush g:gold w:1.1', 0, -1.9, 0, { y: .95, to: 'you', base: 'sit', seat: .4, arm: 'desk' }], l: ['s2 h:none hat:wig t:gown/black/white l:black lash lips:red', -1.2, .75, 45, { to: 'you', arm: 'hips' }], you: ['s4 h:side/black t:suit/royal/white/sky l:royal', 1.2, .1, -35, { to: 'j', arm: 'desk', y: .32 }] },
  set(s) {
    s.add(PR.room(7.4, 7, 5.2, { f: '#6b4530', w1: '#7a5236', skirt: '#4a2f1c', rail: '#a9713a' }), R(2.6, 1.55, .8, '#5a3520', 0, 0, -1.3, .04), R(2.8, .08, .95, '#8a5a34', 0, 1.55, -1.3, .02), R(1.2, 1.7, .2, '#5a3520', 0, 1.4, -2.75, .1), D(.42, '#d9a92f', 0, 3.6, -3.4, 24), sign('⚖', .5, .5, { d: 0, bg: '#d9a92f', font: 'DejaVu Sans' }, 0, 3.6, -3.38), PR.lampD(-1.05, 1.63, -1.35, { c: '#2f7d3e' })); s.add(G(R(1.25, .32, .95, '#5a3520', 0, 0, 0, .03), ...[-1, 1].map(q => B(.07, 1.0, .9, '#7a4a2f', q * .6, .32, 0)), B(1.27, 1.0, .06, '#7a4a2f', 0, .32, .47), ...N(5, i => C(.025, .025, .8, '#a9713a', -.44 + i * .22, .4, .52, 6)), B(1.35, .07, .16, '#a9713a', 0, 1.3, .47)).at(1.2, 0, .1)); const jury = N(8, i => s.extra(['s1 h:curly/white t:sweater/pink l:slate g', 's5 h:afro/black t:sweater/yellow l:navy', 's2 h:bald t:sweater/forest l:brown', 's8 h:pony/black t:sweater/sky l:char', 's3 h:ring/grey t:sweater/orange l:navy', 's7 h:locs/black t:sweater/lilac l:slate', 's1 h:bob/ginger t:sweater/red l:char', 's4 h:mop/brown t:sweater/mint l:navy'][i], -3.2 + (i % 4) * .02 + Math.floor(i / 4) * .55, -1.3 + (i % 4) * .72, 80, { sit: .45, y: .25 - Math.floor(i / 4) * .2 })); s.add(R(.1, .95, 3.2, '#5a3520', -2.05, 0, -.2, .02), R(.16, .06, 3.3, '#a9713a', -2.05, .95, -.2, .02)); const gav = s.prop('gav', G(C(.018, .018, .3, '#8a5a34', 0, 0, 0, 7), C(.05, .05, .17, '#5a3520', 0, 0, 0, 10).rz(PI / 2).at(.085, .32, 0)), [0, 0, .03, .9, 0, 0]); gav.at(0, -6, 0); const folder = s.prop('fold', G(R(.4, .5, .03, '#d9b36a', 0, 0, 0, .01), sign('EXHIBIT A', .3, .1, { d: 0, bg: '#fff' }, 0, .3, .018)), [0, .02, .06, 0, 0, 0, 1]); folder.at(0, -6, 0); s.cams.wide = { eye: [.2, 2.1, 6.3], look: [.05, 1.6, -.5], fov: 42 }; s.cam('jury', [.15, 1.75, -.75], [-2.8, 1.12, -.2], 50);
    return () => { };
  },
  shots: `
1 cu j push | j:flat+hold=gav+hold | #church:.5 ; #gavel
.@Why wide | j:sus+pointcam, l:smug, you:nerv | #gavel
.@J.P. cu you | you:sweat+desk | #heart
2 cu you crash | you:nerv+shrug | pop:the culture?~white~380~140 ; #squeak
3 cu l crash | l:rage+pointcam | stamp:OBJECTION!~red~560 ; #boom
.@every two l,you | l:rage+hips, you:cringe | #tick
4 cu j crash | j:flat+swing | pop:SUSTAINED~yellow~380~160 ; #gavel ; #gavel@+.3
5 cu you | you:nerv+stretch | pop:global reach?~white~380~140 ; #squeak
6 low l crash | l:rage+pointup | stamp:OBJECTION!~red~560 ; #boom
.@airline wide | l:evil+stretch, j:sus, you:shock | #plane:.5
7 cu you push | you:scared+pray | pop:the people?~white~380~140 ; #squeak
8 xcu l crash | l:evil | pop:NAME ONE~red~380~170 ; #sting ; crowd:gasp
9 cu you push | you:focus+hold=fold+show | #paper
.@someone mcu you | you:focus+talk | tag:you~A REAL CONVERSATION ; #tick
.@risk cam jury | - | crowd:lean ; #gasp
.@That's cu you crash | you:proud+drop+pointcam | #boom ; #cheer:.5
10 cu l | l:sad+surrender | pop:NO FURTHER QUESTIONS~green~380~110 ; #paper
11 wide push | j:happy+clap, you:star+cheer, l:flat+cross | #gavel ; crowd:jump
.@none cu j | j:proud+pointcam | pop:TWO BANKS = NONE~yellow~380~120 ; #gavel
`.replace('j:flat+swing', 'j:flat+jab'),
};
D2.J04 = {
  mood: 'office', title: '"YOUR GREATEST\n*WEAKNESS?"*', end: { mode: 'hire', who: 'you,doc', arm: ['thumbs', 'write'] }, stk: { q: 'What is your greatest weakness?', top: '#ffb7a0', skin: '#e9b896', hair: '#c98a3a' }, music: 'quirky', look: { key: [1.1, 1.12, 1.1] },
  cast: { doc: ['s6 h:bun/black t:lab/teal/white l:navy lash g:round', -.92, .2, 40, { to: 'you', arm: 'hold' }], you: ['s2 h:mop/sand t:robe/sky/white l:slate short', .72, -.35, -25, { base: 'sit', seat: .72, y: .12, to: 'doc', arm: 'desk' }], nur: ['s5 h:pony/black t:tee/pink l:pink lash f:white', 5, .4, -90, { to: 'you' }] },
  set(s) {
    s.add(PR.room(6.4, 5.4, 4.6, { f: '#dfeef0', w1: '#c8ecea', skirt: '#8fd0cc', rail: '#8fd0cc', tiles: { s: .7, c: '#cfe4e6' } }), R(1.0, .5, 2.0, '#f4f7fa', .85, .2, -.6, .06), R(1.0, .14, 2.0, '#4bb8b0', .85, .7, -.6, .05), R(1.0, .5, .14, '#4bb8b0', .85, .8, -1.5, .05), PR.desk(-2.2, -1.7, { c: '#ffffff', ry: .2 }), PR.plant(2.6, -2.1, { h: 1.0 }), sign('DR WEAK\nGREATEST CLINIC', 1.5, .5, { bg: '#fff', c: '#1f7a74', font: 'InterX', b: .03, bc: '#1f7a74' }, 1.7, 3.3, -2.6)); const xr = s.prop('xr', G(R(1.35, 1.6, .1, '#e8edf4', 0, 0, 0, .04), texq(1.2, 1.45, (g, w, h, t) => { const c = s.ctl(t); g.fillStyle = '#0d2440'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fd8f8'; rr(g, w * .28, h * .12, w * .44, h * .42, 60); g.fill(); rr(g, w * .36, h * .5, w * .28, h * .14, 20); g.fill(); g.fillStyle = '#0d2440'; for (const q of [.4, .6]) { g.beginPath(); g.arc(w * q, h * .33, w * .055, 0, TAU); g.fill(); } g.fillRect(w * .4, h * .46, w * .2, h * .03); const L = c.on('x3') ? 'CURED' : c.on('x2') ? 'CARES TOO MUCH' : c.on('x1') ? 'OVERWORKITIS' : 'PERFECTIONIST'; block(g, L, w * .04, h * .7, w * .92, h * .22, { font: 'InterX', c: c.on('x3') ? '#5dff9a' : '#ff7a6a' }); }, 0, .8, .06, 0, { glow: 1, key: t => ['x1', 'x2', 'x3'].map(n => s.cue(n, t) >= 0).join() }))).at(-.55, 1.7, -2.6); s.add(xr); const cl_ = s.prop('clip', G(R(.3, .4, .02, '#7a4a2f', 0, -.05, 0, .01), Q(.26, .34, '#fffdf7', 0, .16, .012)), [0, .02, .06, -.2, 0, 0]); cl_.at(0, -6, 0); const syr = s.prop('syr', G(C(.09, .09, .55, '#cfeaf6@.6', 0, 0, 0, 10), C(.082, .082, .3, '#5fd08a', 0, .02, 0, 10), C(.02, .02, .3, '#c9ccd4', 0, .55, 0, 6), C(.12, .12, .03, '#c9ccd4', 0, .85, 0, 10), C(.008, .012, .3, '#c9ccd4', 0, -.3, 0, 5)), [0, .05, .05, 1.4, 0, 0]); syr.at(0, -6, 0); /* waiting room */ s.add(PR.room(7, 7, 4.6, { f: '#dfeef0', w1: '#c8ecea' }).at(-12, 0, -1), sign('PERFECTIONISTS\nPLEASE WAIT (PERFECTLY)', 3.0, .7, { bg: '#fff', c: '#1f7a74', font: 'InterX' }, -12, 3.3, -4.4)); PR.crowd(s, 5, { x0: -14.3, x1: -9.7, z0: 1.0, dz: -.95, dy: .16, n: 8, sit: .45, seed: 41, jit: .02 }, randSpec); s.cams.wide = { eye: [0, 1.9, 5.9], look: [0, 1.55, -.4], fov: 42 }; s.cam('q', [-12, 2.5, 6.0], [-12, 1.5, -1], 44); s.mark('ns', 1.75, .55, -60);
    return () => { };
  }, hold0: { doc: 'clip' },
  shots: `
1 wide push | doc:smile+hold, you:nerv | #tick
.@What's cu doc | doc:sus+hold | #heart
2 cu you crash | you:smug+chest | pop:a perfectionist~white~380~140 ; #boing
.@perfectionist ins xr p2 d1.1 | - | #beep
3 cu doc | doc:bored+write | #scrib
.@You're cam q crash | - | cnt:0~40~today~.6 ; #count
4 cu you | you:nerv+shrug | !x1 ; pop:I work too hard?~white~380~130 ; #squeak
5 mcu doc push | doc:scared+drop+stop2 | #siren:.4 ; pop:CONTAGIOUS~red~380~150
6 cu you | you:love+heart | !x2 ; pop:I care too much?~white~380~130 ; #squeak
7 cu doc crash shake | doc:rage+megaphone | #siren
.@Nurse wide y-10 | nur:run>ns~.5+hold=syr+evil+hold, you:shock+surrender | #whoosh ; #sting
8 cu you crash | you:scared+stop2 | #heart
.@I#2 cu you push | you:focus+talk1, nur:sus+drop+cross | box:What it was~white~330 ; #tick
.@missed cu doc | doc:sus+chin | box:What it cost~yellow~330 ; #wrong
.@Now cu you | you:smile+pinch | box:What changed~green~330 ; #ding
9 ins xr p2 d1.05 crash | - | !x3 ; #right ; #spark
.@Cured wide | doc:happy+clap, you:star+cheer, nur:happy+clap | conf ; #cheer
10 cu doc push | doc:grin+count | list:A real weakness~What it cost~What you changed ; #tick ; #tick@What ; #ding@What#2
`.replace('you:smug+chest', 'you:smug+heart'),
};
D2.J05 = {
  mood: 'dawn', title: `*THERE'S NO "WE"*\nIN TEAM`, end: { mode: 'hire', who: 'you,cox', arm: ['cheer', 'megaphone'] }, stk: { q: 'A time you worked in a team?', top: '#1f9d8a', skin: '#e9b896', hair: '#c4602c' }, music: 'sea*1.05', look: { exp: 1.02 },
  cast: { cox: ['s1 h:none hat:cap/navy/COX/white t:puffer/navy/white l:navy mo:ginger b:.9 w:1.15', 0, 2.35, 180, { base: 'sit', seat: .16, y: .34, to: 'you', arm: 'megaphone' }], you: ['s2 h:quiff/ginger t:vest/teal/teal/teal l:shorts/navy', 0, 1.15, 0, { base: 'sit', seat: .2, y: .3, to: 'cox', arm: 'pull' }] },
  set(s) {
    s.floorY = -.1; const wat = B(60, .1, 60, '#3f8fb8', 0, -.12, -10); s.add(wat, ...[-1, 1].flatMap(q => [B(8, .5, 60, '#6fa86a', q * 13, -.1, -12), ...N(9, i => PR.tree(q * (9.8 + (i % 3) * .9), 6 - i * 4.4, { h: 2.6 + (i % 3) * .5, y: .35, c: ['#4f9a4a', '#7ab04a', '#3f8a5a'][i % 3] }))])); const rip = N(34, i => { const r = rng(i * 7 + 1); const m = B(.5 + r() * .8, .012, .035, '#9fd8f0', 0, -.015, 0); m.x0 = (r() - .5) * 13; m.z0 = r() * 26; s.add(m); return m; }); const br = G(...[-1, 1].map(q => G(B(1.0, 3.4, 1.6, '#c9b8a0', q * 5.4, -.2, 0), S(.5, '#c9b8a0', q * 5.4, 3.6, 0, 1))), B(16, .5, 1.7, '#d9cab2', 0, 3.2, 0), ...N(9, i => B(.1, .4, .1, '#f1e6d0', -4 + i, 3.7, .8)), B(9, .08, .12, '#f1e6d0', 0, 4.1, .8)); s.add(br); const boat = G(poly([[-.34, 0], [.34, 0], [.26, .28], [-.26, .28]].map(p => p), 7.2, '#e2702d', 0, 0, -3.6), C(0, .33, 1.5, '#e2702d', 0, 0, 0, 5).rx(-PI / 2).at(0, .12, -3.6), R(.44, .05, 6.8, '#fff1d8', 0, .27, 0, .02)); s.add(boat); const crew = N(7, i => { const e = s.extra(['s5 h:crop/black', 's1 h:mop/blond', 's7 h:buzz/black', 's2 h:flat/brown', 's8 h:slick/black', 's1 h:bald', 's4 h:curly/black'][i] + ' t:vest/teal/teal l:navy' + (i === 2 ? ' g:shades' : ''), 0, .3 - i * .72, 0, { sit: .2, y: .28, act: i % 3 === 0 ? 'sleep' : i % 3 === 1 ? 'idle' : 'sway' }); return e; }); const oar = G(rod([.2, .45, 0], [2.5, -.02, 0], .022, '#f1e6d0'), B(.5, .2, .03, '#e2702d', 2.6, -.16, 0)); const oars = [[1, 1.15]].map(([q, z]) => { const m = oar; s.add(m); m.z0 = z; return m; }); const idle = N(7, i => { const q = i % 2 ? 1 : -1; const m = G(rod([q * .2, .45, 0], [q * 2.3, .95, 0], .02, '#f1e6d0'), B(.5, .2, .03, '#e2702d', q * 2.4, .9, 0)); m.at(0, 0, .3 - i * .72); s.add(m); return m; }); const spl = PR.puff(12, .25, '#e6f7ff', { sc: .06, up: .8, op: .8 }).at(2.6, 0, 1.15); s.add(spl); const mg = s.prop('mg', G(C(.04, .15, .32, '#ffffff', 0, 0, 0, 10), C(.03, .04, .08, '#e0383e', 0, -.07, 0, 8)), [0, .05, .06, 1.3, 0, 0]); mg.at(0, -6, 0); /* the event */ s.add(PR.room(6, 5, 4.6, { f: '#c9a27a', w1: '#ffd9a0' }).at(20, 0, 0), sign('CHARITY NIGHT', 2.6, .55, { bg: '#1f9d8a', c: '#fff', font: 'Bangers' }, 20, 3.2, -2.4)); PR.crowd(s, 3, { x0: 18, x1: 22, z0: .4, dz: -.8, dy: .1, n: 7, seed: 51, act: 'dance' }, randSpec); s.cams.wide = { eye: [2.6, 2.5, 6.6], look: [.15, .95, 0], fov: 40 }; s.cam('boat', [-3.4, 2.1, 4.6], [0, .85, -.8], 42); s.cam('ev', [20, 1.9, 5.0], [20, 1.5, -.6], 42); s.cam('back', [1.5, 2.3, -5.2], [0, .8, 0], 42);
    return (t, c) => { const sp = c.on('go') ? 3.2 : .9; const d = c.on('go') ? (s.cues.go[0] * .9 + c.cue('go') * 3.2) : t * .9; rip.forEach(m => { m.position.set(m.x0, .0, 9 - ((m.z0 - d * 2.2) % 26 + 26) % 26); m.position.z = -17 + ((m.z0 + d * 2.2) % 26); }); br.position.z = -14 + (d * 2.2) % 40; const ph = t * (c.on('go') ? 7 : 4.5); const m = oars[0]; m.position.z = m.z0; m.rotation.y = .4 * sin(ph); m.rotation.z = .07 * cos(ph); m.rotation.x = 0; spl.visible = cos(ph) < 0; spl.run(t); const bob = .02 * sin(t * 2); boat.position.y = bob; if (c.on('go')) crew.forEach((e, i) => { e.b.rotation.x = .25 * sin(ph + .2); }); idle.forEach((o, i) => { if (c.on('go')) { const q = i % 2 ? 1 : -1; o.rotation.z = -q * (.42 + .07 * cos(ph)); o.rotation.y = q * .35 * sin(ph); } else { o.rotation.z = 0; o.rotation.y = 0; } }); };
  }, hold0: { cox: 'mg' },
  shots: `
1 wide push | cox:rage+megaphone, you:tired+pull | #oar ; #oar@+1.2
.@Tell cam boat | you:nerv+pull | #oar
2 cu you crash | you:smile+present | #tick
.@We#2 cam ev | - | #cheer:.5
.@worked cu you | you:proud+hug | pop:WE WE WE~white~380~170 ; #squeak ; #squeak@+.2 ; #squeak@+.4
3 cu cox crash | cox:rage+megaphone | #whistle
.@boat cam back | - | cnt:0~8~people~.4 ; #count
.@One cam boat crash | you:tired+pull | tag:you~1 ROWING~7 watching ; #ding
.@Which cu cox | cox:sus+pointcam | #sting
4 cu you | you:nerv+shrug | pop:We?~white~380~250 ; #boing
5 cu cox push | cox:flat+drop+cross | pop:NO "WE" IN TEAM~red~380~130 ; #thud
6 cu you crash | you:focus+heart | pop:I~yellow~380~330 ; #boom
.@rang cu you y14 | you:focus+phone | cnt:0~40~companies I rang~.6 ; #ring ; #count
.@Six wide | you:proud+count | pop:6 SAID YES~green~380~160 ; #ding
.@paid cu you push | you:proud+hips | #cash
7 cam boat crash | cox:star+cheer, you:rage+pull | !go ; #oar ; #cheer ; #horn
8 cam back | cox:happy+clap | box:Result: WE~white~330 ; #oar
.@Say#2 cu you crash | you:smug+pointup | box:Work: I~yellow~330 ; #ding
`.replace("pop:We?~white~380~250", 'pop:"We"?~white~380~230'),
};

D2.J06 = {
  mood: 'day', title: 'EXPLAIN A SHARE\n*TO A 5-YEAR-OLD*', end: { mode: 'hire', who: 'you,kid', arm: ['thumbs', 'cross'] }, stk: { q: 'Explain a share to a five-year-old.', top: '#5fb0ff', skin: '#e9b896', hair: '#3b2a20' }, music: 'doc*1.05', look: { exp: 1.03 },
  cast: { you: ['s2 h:side/brown t:suit/sky/white/orange l:sky', -.9, .15, 50, { base: 'crouch', to: 'kid' }], kid: ['s6 h:pigtails/black t:dress/yellow/red lash b:.6 big:1.3', .62, -.12, -20, { to: 'you', arm: 'hips', y: .28 }] },
  set(s) {
    s.add(PR.floor(30, 20, '#8fce7a'), B(30, .02, 1.8, '#d8d2c4', 0, 0, 1.9), ...N(5, i => PR.tree(-5 + i * 2.6, -4.5 - (i % 2), { h: 2.6 + (i % 3) * .4 })), ...N(12, i => G(B(.14, .8, .05, '#ffffff', 0, 0, 0), poly([[-.07, 0], [.07, 0], [0, .09]], .05, '#ffffff', 0, .8, -.025)).at(-3.6 + i * .62, 0, -2.4)), B(8, .06, .04, '#ffffff', 0, .5, -2.42), G(R(3.4, 2.6, .3, '#ffe0c0', 0, 0, 0, .03), wedge(3.9, 1.3, 1.4, '#c8553a', 0, 2.6, 0).ry(0), PR.door(-.4, 0, .16, 0, { c: '#2f7f86' }), PR.win(1.1, 1.0, .17, 0, { w: .8, h: .8 })).at(-2.2, 0, -6), ...N(3, i => PR.cloud(-3 + i * 3.2, 5.4, -10))); const lemon = (x, y, z, r = .06) => G(S(r, '#ffe14a', 0, 0, 0, 1).sc(1.25, 1, 1), S(r * .3, '#ffe14a', r * 1.2, 0, 0, 0)).at(x, y, z); s.add(G(R(1.6, .74, .55, '#ffd23f', 0, 0, 0, .03), R(1.75, .06, .7, '#fff6d8', 0, .74, 0, .02), sign('LEMONADE £1', 1.4, .34, { d: .01, bg: '#fff', c: '#e2702d', font: 'Bangers' }, 0, .42, .285), ...[-1, 1].map(q => C(.03, .03, 1.75, '#fff', q * .8, .3, -.25, 6)), ...N(7, i => wedge(.26, .34, .9, i % 2 ? '#fff' : '#ff8f3a', -.78 + i * .26, 2.0, 0))).at(.62, 0, .45)); const jug = s.prop('jug', G(C(.12, .1, .3, '#e8f6ff@.4', 0, 0, 0, 12), C(.105, .09, .2, '#ffe45a', 0, .02, 0, 12), T(.08, .016, '#c9e4f0', .15, .16, 0, 9))).at(.25, .8, .5); s.add(jug, lemon(.02, .86, .55), lemon(.1, .86, .42), lemon(.98, .86, .6)); const cups = N(4, i => { const m = G(C(.045, .035, .1, '#ff8fb8', 0, 0, 0, 10)).at(.62 + (i % 2) * .12, .8, .42 + Math.floor(i / 2) * .13); s.add(m); return m; }); const coin = s.prop('coin', PR.coin(.12, '£1'), [0, .1, .05, 0, 0, 0, 1]); coin.at(0, -6, 0); const pie = s.prop('pie', G(D(.62, '#ffd23f', 0, 0, 0, 40), poly([[0, 0], ...N(7, i => [sin(i / 6 * TAU / 10) * .64, cos(i / 6 * TAU / 10) * .64])], .05, '#2f5bff', 0, 0, .02), sign('YOU 1/10', .5, .15, { d: 0, bg: '#2f5bff', c: '#fff' }, .42, .72, .08), sign('ME 9/10', .5, .15, { d: 0, bg: '#ffd23f' }, -.1, -.2, .03), T(.62, .03, '#1b1626', 0, 0, 0, 40))).at(.62, 2.75, .8); s.add(pie); const cs = N(10, i => { const m = PR.coin(.08, '£1'); s.add(m); return m; }); const drk = s.prop('drk', G(C(.05, .04, .14, '#ff8fb8', 0, 0, 0, 10), C(.006, .006, .2, '#fff', .02, .1, 0, 5)), [0, .02, .05, 0, 0, 0, 1]); drk.at(0, -6, 0); const cat = PR.cat('#8a8d96'); s.add(cat.at(-2.3, 0, .9).ry(.9)); s.prop('jugp', jug); s.cams.wide = { eye: [.05, 1.5, 5.5], look: [0, 1.3, 0], fov: 42 };
    return (t, c) => { pie.visible = c.on('pie') && !c.on('nopie'); pie.scale.setScalar(Math.max(.01, back(c.cue('pie') / .3))); cs.forEach((m, i) => { const n = c.on('ten') ? 10 : 0; m.visible = c.on('ten') && !c.on('pie') && c.cue('ten') > i * .05; m.position.set(-.15 + (i % 5) * .19, 1.9 + Math.floor(i / 5) * .2, .75); m.rotation.y = t * 3 + i; }); jug.children[1].scale.y = c.on('drunk') ? Math.max(.02, 1 - c.cue('drunk') * 1.6) : 1; };
  },
  shots: `
1 wide push | you:smug+tie, kid:neutral+hips | #tick
.@share cu you | you:proud+pointup | pop:A SHARE~yellow~380~180 ; #ding
.@So cu kid crash | kid:sus+cross | #sting ; tag:kid~FIVE YEARS OLD
2 cu you push | you:smug+steeple | box:unit of equity ownership~white~330 ; #type
3 cu kid crash | kid:flat+cross | pop:BORING~red~380~230 ; #wrong
4 cu you y-14 | you:nerv+steeple | box:residual claim~white~330 ; #type
5 wide crash | kid:rage+pointL, you:shock | #siren:.3 ; pop:TELLING MUM~red~420~150
6 cu you | you:smile+talk1 | #tick
.@lemonade wide | you:smile+present, kid:happy | !ten ; pop:£10~yellow~420~200 ; #count
.@I#1 cu you | you:hold=coin+offer+happy | #coin
.@Now two you,kid | you:drop+smile, kid:wow+look>pie | !pie ; #ding
7 cu kid push | kid:think+chin | #spark
8 cu you crash | you:star+cheer | #right
9 cu kid crash | kid:evil+hold=drk+drink | !nopie ; #bubble
.@all ins jugp p4 d2.4 | kid:evil+drink | !drunk ; #bubble ; #bubble@+.3
10 cu you | you:flat+shrug | pop:£0~red~380~300 ; #wah
11 wide | kid:proud+drop+hips, you:laugh+clap | #cheer:.5
.@so cu kid push | kid:smug+pointcam | pop:SHE GETS IT~green~380~160 ; #right
`,
};
const dragon = () => { const c = '#3f9a5a', c2 = '#f2d98a', c3 = '#c8402a'; const jaw = G(R(.62, .14, .8, c, 0, -.14, .38, .06), ...N(5, i => C(0, .035, .1, '#fffbe8', -.24 + i * .12, .0, .7, 4))).at(0, -.12, .1); const h = G(R(.85, .62, .8, c, 0, -.1, 0, .16), R(.66, .34, .75, c, 0, -.02, .55, .1), jaw, ...[-1, 1].flatMap(q => [C(0, .1, .55, c2, 0, 0, 0, 7).rx(-.8).at(q * .28, .5, -.25), S(.17, '#ffe45a', q * .26, .48, .32, 1), R(.06, .2, .03, '#1b1626', q * .27, .38, .48, .01), R(.3, .08, .12, c, q * .27, .58, .4, .02).rz(q * -.25), S(.05, '#1b1626', q * .16, .28, .93, 0), poly([[0, 0], [q * .4, .22], [q * .34, -.12]], .04, c3, q * .42, .2, -.1)]), ...N(4, i => C(0, .035, .1, '#fffbe8', -.21 + i * .14, 0, 0, 4).rx(PI).at(-.21 + i * .14, 0, .88))); h.jaw = jaw; return h; };
D2.J07 = {
  mood: 'hell', title: 'SELL A PEN\n*TO A DRAGON*', end: { mode: 'hire', who: 'c,b', arm: ['write', 'facepalm'] }, stk: { q: 'Sell me this pen.', top: '#d9a92f', skin: '#a86f4a', hair: '#1c1717' }, music: 'epic*.9', vfx: { dr: 'cave' }, look: { key: [1.35, .82, .55], sky: [.42, .28, .34], bgt: [.08, .04, .08], bgb: [.3, .12, .08], exp: 1.15 },
  cast: { a: ['s2 h:curly/sand t:suit/sky/white/navy l:sky', -1.0, 1.45, 150, { to: 'dgh' }], b: ['s1 h:slick/blond t:suit/slate/white/red l:slate g:square', -.35, 1.75, 165, { to: 'dgh' }], c: ['s5 h:bob/black t:suit/wine/white l:wine lash', .85, 1.25, 205, { to: 'dgh' }] },
  set(s) {
    s.add(PR.floor(16, 14, '#4a2f33'), ...N(22, i => { const r = rng(i * 13 + 2); const a = PI * (.02 + .96 * i / 21); return C(.0, .7 + r() * .5, 2.5 + r() * 3.5, shade('#5a3a40', .8 + r() * .3), -cos(a) * 5.2, 0, -sin(a) * 4.6 - .6, 6); }), ...N(9, i => { const r = rng(i * 7 + 90); return C(.35 + r() * .2, 0, 1.0 + r() * 1.2, '#4f3238', -3.4 + i * .85, 5.6, -2 - r() * 1.4, 6); })); const gold = fuse(G(...N(150, i => { const r = rng(i * 3 + 7); const a = r() * TAU, q = Math.sqrt(r()); return C(.1, .1, .03, ['#ffd23f', '#e8b52f', '#ffe27a'][i % 3], cos(a) * q * 2.9, (1 - q) * 1.0 + r() * .06, sin(a) * q * 1.5 - 1.6, 8).rx(r() * .9).rz(r() * .9); }), C(.2, 3.0, 1.0, '#d9a020', 0, -.03, -1.6, 14))); s.add(gold, PR.trophy(.5).at(-1.7, .45, -.9), PR.trophy(.42, '#c9ccd4').at(1.9, .35, -.8)); const h = dragon(); const neck = N(6, i => { const m = G(S(.42 - i * .035, '#3f9a5a', 0, 0, 0, 1), C(0, .12, .3, '#c8402a', 0, .3, -.1, 4)); s.add(m); return m; }); const body = G(S(1.25, '#3f9a5a', 0, .9, -2.7, 2).sc(1.1, .9, 1), S(1.0, '#f2d98a', 0, .8, -2.15, 1).sc(.9, .8, .7), ...[-1, 1].map(q => { const w = G(poly([[0, 0], [q * 1.9, 1.5], [q * 2.3, .4], [q * 1.75, .45], [q * 1.55, -.25], [q * 1.0, .1], [q * .6, -.45]], .06, '#c8402a')).at(q * .75, 1.55, -2.7); w.q = q; return w; }), ...[-1, 1].map(q => G(S(.28, '#3f9a5a', q * .95, .5, -1.6, 1), ...N(3, k => C(0, .05, .16, '#fffbe8', q * .95 + (k - 1) * .13, .42, -1.34, 4).rx(PI / 2))))); s.add(body, h); const dgh = s.prop('dgh', h); dgh.sc(1.0); const fire = N(12, i => { const m = S(.16 + i * .035, i % 2 ? '#ffb02f!' : '#ff6a1f!', 0, 0, 0, 1); s.add(m); return m; }); const pen = s.prop('pen', G(C(.018, .018, .26, '#2f5bff', 0, 0, 0, 8), C(0, .018, .05, '#d9a92f', 0, .26, 0, 8), B(.012, .1, .02, '#c9ccd4', .02, .04, 0)), [0, .02, .05, .5, 0, 0]); pen.at(0, -6, 0); const map = s.prop('map', PR.paper('lines', { t: 'MAP' }, 0, 0, 0, .1, .1)); map.at(0, -6, 0); const soot = {}; for (const n of ['a', 'b']) { const L = []; s.P[n].root.traverse(o => { if (o.isMesh) L.push(o); }); soot[n] = L; } const sm = ['a', 'b'].map((n, i) => { const m = PR.puff(8, .15, '#3a3434', { sc: .07, up: .8, op: .6, seed: n }); s.add(m); return m; }); const sk = ['a', 'b'].map(n => { const g = G(R(.56, .54, .5, '#1d1a1c', 0, -.29, -.004, .1), ...[-1, 1].map(q => S(.055, '#ffffff', q * .11, .0, .25, 1)), ...[-1, 1].map(q => S(.022, '#1b1626', q * .11, .0, .3, 0)), ...N(7, i => C(0, .05, .22, '#1d1a1c', -.2 + i * .066, .22, 0, 4).rz((i - 3) * -.18))); s.P[n].head.add(g); return g; }); s.cams.wide = { eye: [.3, 1.9, 6.6], look: [0, 1.75, -.6], fov: 44 }; s.cam('dr', [.26, 1.85, 2.75], [.05, 2.4, -.9], 44); s.cam('three', [1.0, 1.75, -1.35], [-.12, 1.32, 1.5], 50); s.cam('caves', [0, 1.6, 4], [0, 1.6, 0], 40);
    return (t, c) => { const sp = c.spk && c.spk.who === 'dr'; const look = c.on('melt') ? .15 : 0; const hy = 2.55 + .06 * sin(t * 1.4) - (c.on('low') ? .55 * eio(c.cue('low') / .5) : 0), hx = .25 * sin(t * .7), hz = -.95 + (c.on('low') ? .35 : 0); h.position.set(hx, hy, hz); h.rotation.set(.12 + .05 * sin(t * 1.1), .12 * sin(t * .8), .05 * sin(t)); h.jaw.rotation.x = (sp ? .1 + .3 * s.env(c.spk, t) : .02) + (c.cue('fire') >= 0 && c.cue('fire') < .7 ? .45 : 0); neck.forEach((m, i) => { const k = i / 5; const bx = 0, by = 1.5, bz = -2.5; m.position.set(lerp(bx, hx, k) + .1 * sin(t + i), lerp(by, hy - .05, k) + .45 * sin(k * PI), lerp(bz, hz - .35, k)); }); body.children.forEach(w => { if (w.q) w.rotation.z = w.q * .12 * sin(t * 2.2); }); const n = c.n('fire'), q = c.cue('fire'); const tg = n === 1 ? s.P.a : s.P.b; fire.forEach((m, i) => { const k = (q * 2.6 + i / 12) % 1; m.visible = q >= 0 && q < .6; const tx = tg.root.position.x, tz = tg.root.position.z; m.position.set(lerp(hx, tx, k) + .1 * sin(i * 5 + t * 30), lerp(hy + .1, 1.35, k), lerp(hz + .9, tz, k)); m.scale.setScalar(.5 + k * 1.4); }); sk.forEach((m, i) => { m.visible = n > i && !(n === i + 1 && q < .3); }); sm.forEach((m, i) => { m.visible = sk[i].visible; const p = s.P[i ? 'b' : 'a'].root.position; m.position.set(p.x, 1.95, p.z); m.run(t); }); };
  }, hold0: { c: 'pen' },
  shots: `
1 wide push | a:nerv, b:nerv, c:neutral | #fire:.4 ; #thunder:.3
.@pen ins pen p4 d3.2 | c:smug+hold=pen+show | #ding
.@dragon cam dr crash | - | #boom ; pop:DRAGON~red~380~200
2 cam three push | a:smile+present | #tick
.@ink cam dr | a:shock | !fire ; #fire ; #boom
3 cam three crash | a:flat, b:smile+present | #steam
.@colours wide shake | b:shock | !fire ; #fire ; #boom
4 cam three | c:sus+cross, b:flat+droop, a:flat+droop | #steam ; #badum
.@third cu c push | c:smug+rest | #tick
5 cu c | c:sus+pinch | #heart
.@lose cam dr push | c:focus | !low ; #slide
6 cam dr crash | - | pop:MY GOLD~yellow~380~180 ; #sting
.@cave cam dr y-8 | - | pop:CAVE 3? CAVE 9?~white~380~104 ; #squeak
7 cu c push | c:sus+tilt | #tick
8 cam dr crash | - | pop:ALL OF IT~yellow~380~180 ; #thud ; #coin
9 cu c push | c:smile+hold=pen+offer | #spark
.@down wide | c:smug+offer | #heart
10 cam dr crash | c:star+cheer, a:flat+clap, b:flat+clap | pop:×40~green~380~300 ; #cash ; #cheer
11 cu c | c:proud+count | list:Ask first~Sell second ; #tick ; #ding@Sell
`,
};
D2.J08 = {
  mood: 'neon', title: '"WHERE DO YOU SEE\nYOURSELF IN *5 YEARS?"*', ho: { size: 100 }, end: { mode: 'hire', who: 'you,t', arm: ['facepalm', 'phone'] }, stk: { q: 'Where do you see yourself in five years?', top: '#d0452f', skin: '#c98e66', hair: '#1c1717' }, music: 'spy*.9', look: { key: [1.05, .78, 1.1], sky: [.4, .3, .6], bgt: [.1, .04, .18], bgb: [.25, .1, .35], exp: 1.12 },
  cast: { t: ['s2 h:wild/ginger t:robe/purple/gold l:purple lash lips:red ear:gold big:1.05', 0, -1.0, 0, { base: 'sit', seat: .46, to: 'you', arm: 'desk' }], you: ['s4 h:quiff/black t:suit/red/white/navy l:red', .55, 1.35, 195, { base: 'sit', seat: .46, to: 't', arm: 'desk' }] },
  set(s) {
    s.add(PR.floor(10, 9, '#4a2a5a'), ...N(16, i => { const a = PI * (-.1 + 1.2 * i / 15); return B(1.15, 4.6, .06, i % 2 ? '#7a3f9a' : '#5a2a7a', -cos(a) * 3.1, 0, -sin(a) * 2.9 - .2, { cast: false }).ry(a - PI / 2); }), ...N(12, i => { const a = i / 12 * TAU; return wedge(1.5, 2.2, .06, i % 2 ? '#7a3f9a' : '#5a2a7a', 0, 0, 0); }).slice(0, 0), C(.72, .74, .72, '#c8402a', 0, 0, .1, 16), T(.73, .03, '#ffd23f', 0, .7, .1, 18).rx(PI / 2), C(.74, .74, .03, '#e2553a', 0, .72, .1, 16), PR.lampF(-1.9, -1.6, { c: '#ff8fb8', h: 1.9 }), PR.lampF(1.9, -1.6, { c: '#8fd8ff', h: 1.9 }), sign('MYSTIC MO\nSEES YOUR CAREER', 2.0, .6, { bg: '#ffd23f', c: '#5a2a7a', font: 'Retro' }, 0, 3.55, -2.85), ...N(20, i => S(.03, '#ffe9b0!', -2.6 + (i % 10) * .58, 3.2 + .25 * sin(i * 1.7), -2.6 - (i > 9 ? .1 : 0), 0))); const ball = s.prop('ball', G(C(.16, .22, .12, '#d9a92f', 0, 0, 0, 12), S(.33, '#b48cff@.55', 0, .38, 0, 2), S(.12, '#e8dcff!', 0, .38, 0, 1).sc(.6))).at(-.05, .75, .15); s.add(ball); const mist = PR.puff(14, .5, '#d8c8ff', { sc: .14, up: .25, op: .28 }).at(0, .85, .1); s.add(mist); const vis = {}; const V = (n, ...o) => { const g = G(...o); g.at(-.05, 1.62, .15); s.add(g); vis[n] = g; return g; }; V('sec', R(.11, .16, .07, '#24346b', 0, -.12, 0, .02), S(.06, '#e9b896', 0, .1, 0, 1), C(.07, .07, .03, '#24346b', 0, .14, 0, 10)); V('beach', B(.36, .04, .1, '#f2d98a', 0, -.14, 0), C(.012, .018, .22, '#8a5a34', .08, -.1, 0, 5), ...N(5, i => B(.1, .012, .03, '#2f9d55', .08 + cos(i * 1.25) * .05, .12, sin(i * 1.25) * .05).ry(-i * 1.25)), S(.04, '#ffd23f!', -.1, .1, 0, 1)); V('book', R(.14, .2, .04, '#2f5bff', -.09, -.1, 0, .01), B(.12, .05, .03, '#4be08a', .08, -.1, 0), B(.03, .1, .03, '#4be08a', .06, -.05, 0), B(.03, .16, .03, '#4be08a', .11, -.05, 0)); V('mail', PR.envelope('ROUND 2', { w: .34 })); const ph = s.prop('ph', PR.phone((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0383e'; g.fillRect(0, 0, w, h * .16); block(g, 'YOUR INBOX', w * .06, h * .03, w * .88, h * .1, { font: 'InterX', c: '#fff' }); rr(g, w * .06, h * .22, w * .88, h * .2, 18); g.fillStyle = '#e4f8e8'; g.fill(); block(g, 'Second round invite', w * .1, h * .24, w * .8, h * .16, { font: 'InterB' }); rr(g, w * .06, h * .46, w * .88, h * .14, 18); g.fillStyle = '#f1f3f8'; g.fill(); block(g, 'Your parcel is late', w * .1, h * .48, w * .8, h * .1, { font: 'InterM' }); }, 0, 0, 0, { h: .32, res: 900 }), [0, .02, .06, 0, 0, 0, 1]); ph.at(0, -6, 0); s.cams.wide = { eye: [-.5, 1.95, 5.7], look: [.1, 1.45, -.3], fov: 42 }; s.cam('t', [.15, 1.6, 1.9], [0, 1.38, -1.0], 42); s.cam('y', [-1.35, 1.6, -.95], [.42, 1.32, 1.3], 40);
    return (t, c) => { mist.run(t); ball.children[2].material.opacity = 1; for (const [n, g] of Object.entries(vis)) { const q = c.cue(n); let on = q >= 0; for (const m of Object.keys(vis)) if (m !== n && c.cue(m) >= 0 && c.cue(m) < q) on = false; if (c.on('clear') && c.cue('clear') < q) on = false; g.visible = on; g.rotation.y = .5 * sin(t * 2); g.scale.setScalar(Math.max(.01, back(q / .25)) * 1.55); g.position.y = 1.72 + .03 * sin(t * 3); } };
  },
  shots: `
1 cam t push long | t:evil+reach2, you:nerv | #thunder:.4 ; #spark
.@Where wide | t:grin+present, you:nerv | #tick
.@five cu t | t:smug+stretch | pop:5 YEARS~yellow~380~200 ; #bell
2 cam y crash | you:grin+pointcam | pop:"your job"~white~380~150 ; #boing
3 ins ball p10 d1.35 push | t:sus+reach2 | #heart
.@security ins ball p6 d1.2 u.36 crash | - | !sec ; pop:SECURITY~red~1040~150 ; #siren
4 ins ball p6 d1.2 u.36 crash | t:sus | !beach ; #gull ; #wave:.1
5 cam t push | t:flat+stop2 | !clear ; #thud
.@serious cu t crash | t:rage+pointcam | !clear ; pop:BE SERIOUS~red~380~160 ; #thunder:.6
6 cam y push | you:focus+talk | !clear ; box:One skill~white~330 ; #tick
.@Trusted cam y y10 | you:smile+give | box:One responsibility~yellow~330 ; #ding
.@And cu you | you:proud+hips | #spark
7 ins ball p6 d1.15 push | t:shock+reach2 | !clear ; #riser
.@second ins ball p6 d1.2 u.36 crash | - | !mail ; pop:SECOND ROUND~green~1040~130 ; #fanfare
8 cam y crash | you:star+gasp2 | #gasp
9 cam t crash | t:flat+hold=ph+show | #scratch
.@email ins ph p2 d1.3 crash | t:flat+show | !clear ; #badum
10 cu you | you:blush+facepalm | list:One skill~One responsibility~No beach ; #tick ; #tick@One#2 ; #wrong@No
`.replace(' ; #wave:.1', ''),
};
export default D2;
