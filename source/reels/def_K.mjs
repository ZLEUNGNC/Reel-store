import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const { STK, card, txt } = U; const OUT = '#1b1626', YEL = '#ffd23f';
D2.K01 = {
  mood: 'day', title: '360,000\n*HANDSHAKES*', ho: { size: 150 }, end: { mode: 'streak', who: 'you,g', arm: ['offer', 'give'] }, stk: { to: 42 }, music: 'march',
  cast: { you: ['s2 h:quiff/brown t:suit/navy/white/red l:navy', -.85, .2, 60, { to: 'none', nolook: 1, arm: 'offer' }], g: ['s5 h:bun/black t:suit/wine/white l:wine lash', 1.6, -1.9, -20, { to: 'cam', arm: 'write' }] },
  set(s) {
    const sky = [['#7fb6ea', '#dff0ff'], ['#f0a35a', '#ffe0b0'], ['#101638', '#2c2f63'], ['#f0a0a8', '#ffe6c0']]; s.add(PR.floor(60, 60, '#b9b4a8').at(0, 0, -10)); PR.tilesOn(s.scene, 24, 20, { s: 1.4, c: '#aca696' }); const hall = G(B(7, 5.4, .4, '#d9cbb0', 0, 0, 0), ...N(6, i => C(.2, .22, 3.9, '#efe6d2', -2.9 + i * 1.16, 0, .5, 10)), B(7.2, .5, 1.3, '#efe6d2', 0, 3.9, .3), sign('GOLDMAN SACHS', 4.2, .4, { bg: '#efe6d2', c: '#24346b', font: 'Serif' }, 0, 4.15, .97), ...N(3, i => B(7.4 + i * .5, .14 * (3 - i), .5, '#cbbfa6', 0, 0, .9 + i * .42)), Q(1.4, 2.7, '#3a2a1a', 0, 1.35, .22)).at(-2.6, 0, -5.2); s.add(hall); const V = rng(3); const qn = 30; const qs = N(qn, i => { const e = s.extra(randSpec(V), 0, 0, -90, { act: 'idle' }); e.i = i; return e; }); const shaker = s.prop('hands', G(R(.2, .16, .16, '#e9b896', 0, 0, 0, .05), R(.2, .15, .15, '#a86f4a', .15, .01, .01, .05))).at(-.42, 1.12, .28); s.add(shaker); const sun = S(.55, '#fff2b0!', 0, 0, -20, 1), moon = S(.45, '#e8ecff!', 0, 0, -20, 1); s.add(sun, moon); const dayg = N(4, i => { const m = G(R(.8, .8, .05, '#fff', 0, 0, 0, .05), B(.8, .2, .06, '#e0383e', 0, .6, 0), sign('DAY ' + (i + 1), .7, .5, { d: 0, bg: '#fff', font: 'InterX' }, 0, .3, .03)); s.add(m); return m; }); s.look0 = null; s.cams.wide = { eye: [.2, 1.8, 6.4], look: [.25, 1.45, -.3], fov: 42 }; s.cam('line', [-1.9, 2.3, 3.0], [1.8, 1.15, -.6], 46); s.cam('far', [-2.2, 4.4, 5.4], [3.2, 1.0, -2.8], 50); const lk = { ...s.lk };
    return (t, c) => { const sp = c.on('fast') && !c.on('small') ? 9 : c.on('small') ? 6 : 2.6; if (s.pp === undefined) { s.pp = 1; } const T0 = c.on('fast') ? s.cues.fast[0] : 1e9, T1 = c.on('small') ? s.cues.small[0] : 1e9; const dist = Math.min(t, T0) * 2.6 + Math.max(0, Math.min(t, T1) - T0) * 9 + Math.max(0, t - T1) * 6; const few = c.on('small'); const left = few ? Math.max(0, 9 - (t - T1) * 6 * .75) : 99; qs.forEach((e, i) => { const k = ((i - dist / 1.0) % qn + qn) % qn; const x = -.05 + k * .62, bend = Math.max(0, k - 5); e.position.set(bend ? -.05 + 5 * .62 + bend * .42 : x, 0, bend ? .2 - bend * .62 : .2); e.rotation.y = bend ? -.6 : -PI / 2; e.b.position.y += .03 * abs(sin(t * 12 + i)); e.visible = few ? k < left : true; }); const sh = sin(t * 19); shaker.position.y = 1.13 + .05 * sh; shaker.visible = !(few && left <= 0); shaker.children[1].material = shaker.children[1].material; const q = c.cue('fast'), dd = q >= 0 ? cl(q / 2.4) : 0; const ph = few ? .3 : c.on('fast') ? (dd * 4.17) % 1 : .3; const night = ph > .55 && ph < .95; const el = (ph / .55) * PI; sun.visible = !night; sun.position.set(-4 * cos(Math.min(PI, el)), 5.4 * sin(Math.min(PI, el)) + .8, -12); moon.visible = night; moon.position.set(4 * cos((ph - .55) / .4 * PI) * -1, 4.8 * sin((ph - .55) / .4 * PI) + 1, -12); const a = night ? { key: [.5, .6, 1.0], sky: [.26, .3, .5], bgt: [.06, .08, .22], bgb: [.17, .18, .39] } : ph > .42 || ph < .08 ? { key: [1.4, .95, .7], sky: [.5, .42, .5], bgt: [.5, .45, .7], bgb: [1, .75, .55] } : { key: lk.key, sky: lk.sky, bgt: lk.bgt, bgb: lk.bgb }; Object.assign(s.lk, a); dayg.forEach((m, i) => { const on = c.on('days') && c.cue('days') > i * .2 && !c.on('nodays'); m.visible = on; m.position.set(-1.4 + (i % 2) * 1.0 + 0, 3.1 - Math.floor(i / 2) * 1.0, .2); m.scale.setScalar(Math.max(.01, back((c.cue('days') - i * .2) / .2))); }); };
  },
  shots: `
1 wide push | you:smile+offer | #tick ; #tick@+.5 ; #tick@+1
.@everyone cam line | you:smile+offer | #tick ; #tick@+.4
.@One cu you | you:grin+offer | pop:1 PER SECOND~yellow~380~140 ; #clock
.@sleep cam far crash | you:shock+offer | !fast ; pop:NO SLEEP~red~380~170 ; #whoosh ; #rewind:.5
2 cu you crash | you:tired+offer | !days@four ; #count
.@four#2 wide y-8 | you:sleep+offer | #bell ; pop:4 DAYS 4 HOURS~yellow~1010~118
3 cam far push | - | !nodays ; cnt:0~360000~applicants~.9 ; #count ; note:Over 360,000 applications for summer 2025 (Fortune)
4 cam line crash | you:wow+offer, g:happy+clap | !small ; #scratch
.@in cu g | g:grin+present | pop:2,600 PLACES~green~380~140 ; #ding
5 wide crash | you:star+cheer, g:clap+happy | pop:43 MINUTES~green~380~150 ; #boom ; #cheer
6 two you,g d1.02 | you:think+look>g, g:smile+write | #tick
.@hand mcu you y-10 | you:sus+offer+look>g | #scratch
.@difference cu g push | g:smug+pointcam | #heart
.@joined cu you | you:focus+typefast | stk:streak~780 ; #level
`,
};
const ukTrain = () => G(...N(4, i => G(R(4.6, 2.35, 1.7, '#f4f4fa', 0, .3, 0, .18), B(4.2, .8, 1.72, '#1c1f33', 0, 1.35, 0), B(4.62, .34, 1.72, '#7a5ac8', 0, .85, 0), ...[-1.2, 1.2].map(x => R(1.0, 1.75, 1.74, '#e0dcf2', x, .42, 0, .05)), ...[-1.2, 1.2].map(x => B(.7, .75, 1.76, '#1c1f33', x, 1.25, 0))).at(i * 4.75, 0, 0)));
D2.K02 = {
  mood: 'cool', title: '77 TRAINS OF\n*APPLICANTS*', ho: { size: 135 }, end: { mode: 'oa', who: 'g,w', arm: ['megaphone', 'cheer'].reverse() }, music: 'techno*.85', look: { key: [1.1, 1.05, 1.2], bgt: [.3, .25, .5], bgb: [.55, .5, .75] },
  cast: { g: ['s6 h:curly/black t:vest/purple/white/yellow l:navy lash hat:hard/purple', 1.05, .9, -25, { to: 'cam', arm: 'hold' }], w: ['s2 h:pony/ginger t:puffer/forest l:navy lash pack:tan', -.9, 1.0, 160, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(30, 6, '#d9d6e6').at(0, 0, 1.6), B(30, .02, .22, '#ffd23f', 0, 0, -1.1), B(30, 1.2, 3, '#4a4660', 0, -1.3, -2.9), PR.wall(30, 9, '#c4bfe0', 0, -5), ...N(9, i => T(4.2, .16, '#e6e2f4', 0, 0, -4.9 + i * 0, 20)).slice(0, 0), ...N(12, i => B(.18, 7, .3, '#d6d1ec', -13 + i * 2.4, 0, -4.8)), ...N(6, i => B(3.2, .06, .3, '#ffffff!', -9 + i * 3.8, 4.4, .6)), G(T(.42, .11, '#7a5ac8', 0, 0, 0, 20), sign('ELIZABETH LINE', 1.3, .2, { d: .02, bg: '#24346b', c: '#fff', font: 'InterX' }, 0, 0, .1)).at(-1.9, 3.1, -4.6), G(T(.42, .11, '#7a5ac8', 0, 0, 0, 20), sign('ELIZABETH LINE', 1.3, .2, { d: .02, bg: '#24346b', c: '#fff', font: 'InterX' }, 0, 0, .1)).at(3.1, 3.1, -4.6)); const tr = ukTrain(); tr.at(-9, 0, -2.4); s.add(tr); const nb = s.prop('nb', G()); const board = s.prop('board', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#0d1018'; g.fillRect(0, 0, w, h); const n = c.on('few') ? 'IN' : String(Math.max(1, Math.min(77, 1 + Math.floor(Math.max(0, c.cue('tr')) * 26)))); block(g, 'TRAIN', w * .05, h * .08, w * .4, h * .26, { font: 'Mono', c: '#ffb02f', al: 'left' }); block(g, c.on('few') ? '2 CARRIAGES' : n + ' OF 77', w * .05, h * .4, w * .9, h * .5, { font: 'Mono', c: '#ffb02f' }); }, 0, 2.95, .1, 0, { w: 1.7, h: .75, stand: 0 })); s.add(board, rod([-.7, 3.7, .1], [-.7, 4.4, .1], .03, '#5a6372'), rod([.7, 3.7, .1], [.7, 4.4, .1], .03, '#5a6372')); PR.crowd(s, 3, { x0: -3.4, x1: 3.4, z0: .3, dz: -.45, dy: 0, n: 10, yaw: 180, seed: 222, act: 'sway' }, randSpec); const cr = s.extras.slice(); s.prop('mic', G(C(.03, .13, .32, '#ffffff', 0, 0, 0, 10), C(.03, .03, .1, '#7a5ac8', 0, -.08, 0, 8)), [0, .05, .06, 1.3, 0, 0]).at(0, -6, 0); const wins = N(8, i => { const e = s.extra(randSpec(rng(300 + i * 7)), 0, 0, 0, { act: 'jump' }); return e; }); const gap = s.prop('gap', G(sign('MIND THE GAP', 1.56, .3, { d: .02, bg: '#ffd23f', c: '#1b1626', font: 'InterX' }).rx(-PI / 2).at(0, .02, 1.75))); s.add(gap); s.cams.wide = { eye: [.1, 2.5, 6.6], look: [0, 1.72, -1.0], fov: 43 }; s.cam('side', [-4.2, 3.3, 3.6], [.9, 1.15, -2.0], 46); s.cam('gapc', [0, 3.0, 4.6], [0, .4, .9], 42);
    return (t, c) => { s.now = t; const q = c.cue('tr'); if (c.on('few')) { const k = c.cue('few'); tr.position.x = lerp(12, -2.4, eo(k / .8)); tr.children.forEach((m, i) => m.visible = i < 2); } else { tr.children.forEach(m => m.visible = true); tr.position.x = q >= 0 ? 16 - ((q * 30) % 44) : lerp(14, -7, eo(t / 1.4)); } cr.forEach((e, i) => { e.visible = c.on('few') ? true : (i * 37 % 10) / 10 < 1; if (c.on('few')) e.b.position.y *= 1; }); wins.forEach((e, i) => { e.visible = c.on('few'); e.position.set(tr.position.x - 1.5 + i * .9, .55, -2.2); e.scale.setScalar(.8); }); gap.visible = c.on('gap'); };
  }, hold0: { g: 'mic' },
  shots: `
1 wide push | w:neutral+look>board, g:neutral+hold | cnt:0~115900~applications~1.0 ; #count ; crowd:sway
.@Citadel cu g crash | g:grin+megaphone | #train:.4
.@Elizabeth cam side | w:shock | #train ; note:Citadel and Citadel Securities, 2026: over 115,900 applications, about 350 interns (Fortune)
2 cu g push | g:smile+pinch | pop:1,500 A TRAIN~yellow~380~140 ; #ding
.@seventy ins board p-4 d1.15 crash | - | !tr ; #count ; #train
.@One#1 cam side | - | !tr ; #train ; #whoosh
.@over cu w | w:spiral+rest | pop:3 HOURS+~red~380~190 ; #clock ; #train:.4
3 wide crash | g:smug+present, w:wow+look>board | !few ; #scratch ; #bell
.@three cu w | w:sus+scan | pop:350~green~380~280 ; #tick
4 cu g | g:no+smug | #tick
.@two cam side crash | - | pop:2 CARRIAGES~green~1040~130 ; #cheer ; #door
5 cu g push | g:smile+megaphone | #tick
.@mind cam gapc crash | - | !gap ; crowd:sad ; #train:.5 ; #wah
`.replace("g:no+smug", 'g:smug+shrug').replace('crowd:sad', 'crowd:still').replace("5 cu g push | g:smile+megaphone | #tick", "5 cu w push | w:sad+droop | #tick"),
};
const minster = c => G(B(1.6, 1.5, 1.0, c, 0, 0, 0), ...[-1, 1].map(q => G(B(.55, 2.6, .55, shade(c, 1.05), q * .75, 0, .5), ...[-1, 1].flatMap(a => [-1, 1].map(b => C(0, .07, .3, c, q * .75 + a * .2, 2.6, .5 + b * .2, 4))))), D(.32, '#5a4a7a', 0, 1.2, .51, 16), wedge(1.6, .5, 1.0, shade(c, .8), 0, 1.5, 0));
D2.K03 = {
  mood: 'day', title: 'THE QUEUE\nREACHES *YORK*', ho: { size: 140 }, end: { mode: 'oa', who: 'greg,s', arm: ['droop', 'present'] }, music: 'western*.9', look: { exp: 1.04 },
  cast: { greg: ['s1 h:ring/ginger t:puffer/orange l:brown g mo:ginger', 24.55, 1.0, -10, { to: 'cam', arm: 'phone' }], s: ['s4 h:bob/black t:suit/royal/white l:royal lash', -1.15, 1.1, 40, { to: 'cam', arm: 'present' }] },
  set(s) {
    const V = rng(77); s.add(PR.floor(90, 40, '#8fc47a').at(20, 0, -8), B(90, .03, 2.0, '#d8c9a4', 20, 0, .1)); const qs = N(64, i => { const e = s.extra(randSpec(V), 0, .35, 90, { act: 'idle' }); e.i = i; return e; }); /* Westminster */ s.add(G(B(1.5, 6.2, 1.5, '#d9b878', 0, 0, 0), B(1.75, 1.6, 1.75, '#e6c98a', 0, 6.2, 0), ...[0, 1, 2, 3].map(k => G(D(.62, '#fffbe8', 0, 0, .89, 20), B(.05, .4, .02, OUT, 0, 0, .9), B(.3, .05, .02, OUT, .14, -.02, .9)).at(0, 7.0, 0).ry(k * PI / 2)), C(0, 1.25, 2.4, '#5a6a5a', 0, 7.8, 0, 4).ry(PI / 4)).at(-2.4, 0, -3.6), G(B(7, 2.2, 1.2, '#d9b878', 0, 0, 0), ...N(9, i => B(.12, 2.8, .2, '#c9a868', -3.2 + i * .8, 0, .6)), ...N(8, i => Q(.4, 1.1, '#5a4a3a', -2.8 + i * .8, 1.1, .62))).at(2.6, 0, -4.4)); const post_ = (x, a, n) => G(C(.05, .05, 2.3, '#6a7080', 0, 0, 0, 8), sign(a, 1.9, .5, { bg: '#1f7a45', c: '#fff', font: 'InterX', d: .05 }, 0, 2.35, .05), sign(n, 1.1, .26, { bg: '#fff', font: 'InterB', d: .04 }, 0, 1.95, .05)).at(x, 0, -1.4); s.add(post_(9.4, 'WATFORD', '25 km'), post_(16.4, 'LEICESTER', '143 km'), post_(23.2, 'DONCASTER', '235 km'), post_(31, 'YORK', '280 km')); s.add(...N(26, i => { const r = rng(i * 5 + 1); return PR.tree(6 + i * 1.15, -3.4 - r() * 4, { h: 1.6 + r() * 1.4, c: ['#4f9a4a', '#6fae4a', '#3f8a5a'][i % 3] }); }), ...N(6, i => PR.mount(8 + i * 5.2, -14, { r: 5, h: 3.4, c: '#7fb06a', snow: null })), ...N(7, i => PR.sheep({ seed: i }).at(12 + i * 2.7, 0, -2.6 - (i % 2) * .7).ry(i)), ...N(10, i => PR.cloud(-2 + i * 3.8, 6 + (i % 3) * .6, -12)), minster('#d9cdb8').sc(1.5).at(32.4, 0, -4.2)); /* British Museum */ s.add(G(B(7, .4, 3, '#cfc8b8', 0, 0, .4), B(6.4, 3.0, 1.6, '#d9d2c2', 0, .4, 0), ...N(8, i => C(.2, .23, 2.8, '#f1ebdc', -2.8 + i * .8, .4, 1.2, 10)), B(6.8, .4, 1.4, '#efe8d8', 0, 3.2, .7), poly([[-3.4, 0], [3.4, 0], [0, 1.1]], .5, '#e6dfcd', 0, 3.6, .9), sign('BRITISH MUSEUM', 3.0, .34, { bg: '#efe8d8', font: 'Serif' }, 0, 3.4, 1.42)).at(-14, 0, -3.6), PR.floor(16, 14, '#c9c3b4').at(-14, .002, 0)); const rope = PR.rope([[-13.2, .1], [-13.2, 1.2], [-13.2, 2.3]], '#e0383e'); s.add(rope, sign('OFFERS END HERE', 1.9, .42, { bg: '#e0383e', c: '#fff' }, -13.3, 2.05, .6)); const mq = N(14, i => s.extra(randSpec(V), -18.4 + i * .62 + (i > 8 ? .7 : 0), .35, 90, { act: i > 8 ? 'gasp' : 'jump' })); s.add(sign('YOU ARE HERE', .01, .01, {}, 0, -5, 0)); s.cams.wide = { eye: [-.2, 2.2, 7.0], look: [-.4, 2.6, -1.2], fov: 46 }; s.cam('fly', t => 0); s.cams.fly = t => { const a = s.wt(3, 'queue'), b = s.u[2].e; const k = cl((t - a) / (b - a)); const x = lerp(3, 31.6, eio(k)); return { eye: [x - 2.2, 2.6, 5.6], look: [x + .7, 1.35, -1.2], fov: 46 }; }; s.cams.mus = { eye: [-13.8, 2.1, 6.8], look: [-13.4, 1.8, -.6], fov: 44 }; s.cams.row = { eye: [-.9, 1.6, 4.2], look: [1.4, 1.2, .1], fov: 42 };
    return (t, c) => { qs.forEach((e, i) => { e.position.set(-.2 + i * .56, 0, .35 + .1 * sin(i * 3)); }); };
  },
  shots: `
1 wide push | s:happy+present | cnt:0~630000~applied~1.0 ; #count
.@J.P. cu s | s:smile+pointL | note:J.P. Morgan 2025: 630,000 applications, 4,100 places (Fortune) ; #tick
.@queue cam row | s:grin+hips | pop:QUEUE!~yellow~380~240 ; #whistle
2 wide y10 | s:smug+pointup | #bell
.@One cam row push | - | pop:50 cm EACH~yellow~380~160 ; #slide
3 cam fly long | - | #horn:.5 ; #sheep:.1 ; #baa@Leicester
.@York cu greg crash | greg:shock+phone | #church:.5
4 cu s | s:sus+shrug | #heart
.@Four cu s y-14 | s:flat+pinch | pop:4,100~green~380~260 ; #ding
5 cam mus crash | - | #scratch
.@British cam mus d.8 | - | pop:2 KM IN~red~380~190 ; #wah ; crowd:gasp
6 cu greg | greg:sad+droop | #wind
.@can wide | s:proud+cross | pop:START EARLY~yellow~420~150 ; #ding
.@start cu s | s:smug+pointcam | #level
`.replace(' ; #sheep:.1', ''),
};

D2.K04 = {
  mood: 'nightin', title: 'THIS VIDEO IS\n*32 SECONDS LONG*', ho: { size: 120 }, end: { mode: 'cv', who: 'greg', arm: ['typefast'] }, stk: { from: 22, to: 81 }, music: 'doc*.9', gap: { fit: 32 }, look: { key: [1.25, 1.0, .72], exp: 1.12 },
  cast: { greg: ['s1 h:ring/ginger t:sweater/gold l:brown wr g:round mo:ginger w:1.1', 0, -.25, 0, { base: 'sit', seat: .5, to: 'none', arm: 'type', head: 'down' }] },
  set(s) {
    s.add(PR.room(5.4, 4.8, 4.6, { f: '#7a5a42', w1: '#4a5a7a', skirt: '#33405a' }), PR.desk(0, .55, { w: 1.9, d: .75, c: '#a5744a' }), PR.swivel(0, -.3), PR.bin(1.5, .9, { h: .55, r: .24 }), PR.shelf(-2.0, -2.1, { seed: 17, w: 1.2 }), PR.plant(2.1, -1.8, { h: .8, dead: 1 }), PR.lampD(.78, .74, .6, { c: '#e3a12e' }), PR.mug(-.72, .74, .72, { c: '#e0383e', steam: 1 }), PR.pic('HANG IN\nTHERE', .9, .7, 1.55, 2.5, -2.32, 0), PR.win(-.25, 1.35, -2.32, 0, { w: 1.5, h: 1.4, night: 1 })); const lap = s.prop('lap', PR.laptop((g, w, h, t) => { const c = s.ctl(t); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3a5a'; g.fillRect(0, 0, w, h * .14); block(g, 'CAREERS PORTAL', w * .04, h * .02, w * .6, h * .1, { font: 'InterX', c: '#fff', al: 'left' }); if (c.on('sent')) { g.fillStyle = '#e4f8e8'; g.fillRect(0, h * .14, w, h); block(g, 'APPLICATION\nRECEIVED', w * .1, h * .28, w * .8, h * .42, { font: 'InterX', c: '#1f9d55' }); return; } if (c.on('letter')) { block(g, 'Dear Sir or Madam,', w * .06, h * .2, w * .7, h * .14, { font: 'Hand', al: 'left' }); ['I am writing to express my', 'passion for passion. I have always', 'been a hard-working team player'].forEach((q, i) => block(g, q, w * .06, h * (.38 + i * .13), w * .85, h * .1, { font: 'Hand', al: 'left' })); return; } if (c.on('form')) { ['Name', 'University', 'Everything', 'Everything again'].forEach((q, i) => { block(g, q, w * .06, h * (.19 + i * .19), w * .4, h * .07, { font: 'InterM', al: 'left' }); g.strokeStyle = '#aab4c8'; g.lineWidth = 3; g.strokeRect(w * .06, h * (.27 + i * .19), w * .88, h * .09); const n = Math.floor(cl(c.cue('form') * 1.1 - i * .5) * 22); block(g, 'see CV see CV see CV see CV'.slice(0, n), w * .08, h * (.275 + i * .19), w * .8, h * .08, { font: 'InterB', al: 'left' }); }); return; } block(g, 'greg_cv_FINAL_final2.docx', w * .06, h * .26, w * .88, h * .14, { font: 'InterB' }); g.fillStyle = '#e4e9f2'; rr(g, w * .1, h * .52, w * .8, h * .12, 20); g.fill(); g.fillStyle = '#2f5bff'; const k = c.on('up') ? cl(c.cue('up') / 1.1) : .05; rr(g, w * .1, h * .52, w * .8 * Math.max(.05, k), h * .12, 20); g.fill(); block(g, Math.round(k * 100) + '%', w * .3, h * .7, w * .4, h * .16, { font: 'InterX' }); }, 0, .74, .5, PI, { w: .5 })); s.add(lap); const cat = PR.cat('#4d5564'); s.prop('cat', cat); s.add(cat.at(.95, .74, .3).ry(-.8).sc(.9)); const back_ = s.prop('scr', PR.monitor((g, w, h, t) => { }, 0, -9, 0, 0)); const cg = N(26, i => { const r = rng(i * 11 + 4); const m = PR.paper('cv', { name: ['Sam', 'Ana', 'Raj', 'Lou', 'Tom', 'Mei'][i % 6], res: 200 }, 0, 0, 0, .3, .42); m.rot = [r() * 6, r() * 6, r() * 6]; m.q = [-.9 + r() * 1.8, r()]; s.add(m); return m; }); const pile = s.prop('pile', PR.stack(12, 0, 0, 3.4, { w: 1.0, d: 1.3, n: 60, seed: 5 })); const pl2 = [[11, -.8, 2.4], [13.1, -.6, 2.9], [10.6, .6, 1.3], [13.5, .7, 1.6]].map(([x, z, h], i) => PR.stack(x, 0, z, h, { w: 1.0, d: 1.3, n: 36, seed: 6 + i })); s.add(pile, pl2, PR.floor(12, 10, '#5a6a8a').at(12, 0, 0), PR.wall(12, 9, '#7f92b8', 12, -3)); const gp = s.prop('gp', PR.paper('cv', { name: 'GREG' }, 0, 0, 0, .8, 1.1)); s.cams.wide = { eye: [.35, 1.85, 5.2], look: [0, 1.4, -.2], fov: 42 }; s.cam('scr', [.1, 1.62, -.5], [0, .93, .53], 40); s.cam('pile', [11.6, 2.4, 6.2], [12, 2.0, 0], 44); s.cam('pilet', [12, 5.2, 3.4], [12, 3.4, 0], 44);
    return (t, c) => { cg.forEach((m, i) => { m.visible = c.on('mill') && !c.on('end'); const k = ((t - (s.cues.mill ? s.cues.mill[0] : 0)) * .55 + m.q[1]) % 1; m.position.set(12 + m.q[0] * 1.8, 6 - k * 5.2, .3 + m.q[0]); m.rotation.set(m.rot[0] + t * 2, m.rot[1] + t, m.rot[2]); }); const q = c.cue('drop'); gp.visible = q >= 0; const k = cl(q / 1.4); gp.position.set(12 + .5 * sin(k * 9) * (1 - k), lerp(6.2, 3.46, k), .1); gp.rotation.set(-PI / 2 * k, 0, .4 * sin(k * 9) * (1 - k) + .1); cat.head && (cat.head.rotation.y = .4 * sin(t * .8)); let cu = null; for (const q of s.cuts || []) if (q.t <= t) cu = q; s.P.greg.root.visible = !(cu && /cam scr/.test(cu.cam)); };
  },
  hud(g, t, c) { const s = c.show; if (t > s.tEnd - .05) return; const D_ = s.dur, left = Math.max(0, D_ - t); const x = 540, y = 1690, R_ = 92; const f = t / D_; g.lineWidth = 34; g.strokeStyle = OUT; g.beginPath(); g.arc(x, y, R_, 0, TAU); g.stroke(); g.fillStyle = 'rgba(20,18,30,.72)'; g.fill(); g.lineWidth = 20; g.strokeStyle = left < 6 ? '#ff5a5a' : YEL; g.beginPath(); g.arc(x, y, R_, -PI / 2, -PI / 2 + TAU * f); g.stroke(); txt(g, String(Math.ceil(left)), x, y + 4, 104, '#fff', { o: 0 }); },
  shots: `
1 wide push | greg:focus+type | #clock ; #tick@+1
.@By cu greg y-14 | greg:focus+type | #clock
.@McKinsey cam pile | - | !mill ; #paper ; #cards ; note:About 1 million applications a year = one every 32 seconds (McKinsey)
2 wide crash | greg:happy+wave+level | !end ; #ding ; tag:greg~GREG
3 cam scr crash | greg:focus+type | !up ; #type ; #count
.@Now cam scr push | - | !form ; #type ; #type@+.6
.@already cu greg | greg:rage+typefast | #typefast ; #thud
4 cam scr | - | !letter ; #type
.@Greg cu greg push | greg:smug+chin | #scratch
.@No cu greg crash | greg:shock+rest | pop:NO.~red~380~300 ; #wrong
5 cam pile push | - | !mill ; cnt:0~1000000~applications a year~1.0 ; #count ; #paper
.@They#2 cu greg y-10 crash | greg:worry+gasp2 | pop:UNDER 1 IN 100~red~380~140 ; #boom
.+1.7 cam pile y18 d.8 push | - | #paper
6 cu greg crash | greg:nerv+reach | big:3~white ; #beep
.@Two cu greg | greg:scared+pray | big:2~white ; #beep
.@One cam scr crash | greg:pray | big:1~yellow ; #beep2 ; !sent@+.35
7 cam pilet crash | - | !drop ; #ding ; #slide
.@Good wide | greg:star+cheer+level | #cheer:.5 ; #sting
`.replace('#typefast ; ', ''),
};
D2.K05 = {
  mood: 'day', title: 'YOUR CV vs\n*THE 100 METRES*', ho: { size: 125 }, end: { mode: 'cv', who: 'r,rec', arm: ['cheer', 'bin'].map(x => x === 'bin' ? 'cross' : x) }, stk: { from: 38, to: 90, lines: ['The job', 'What you did', 'How much'] }, music: 'dnb*.9', look: { exp: 1.02 },
  cast: { r: ['s7 h:buzz/black t:vest/yellow/lime/lime l:shorts/forest f:yellow', -1.0, .55, 90, { to: 'none', nolook: 1 }], rec: ['s2 h:bob/chest t:suit/purple/cream l:purple lash g:square', 14, -.35, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'read' }], st: ['s1 h:ring/grey t:suit/red/white/white l:white hat:flat/white', 1.05, -.45, -40, { to: 'r', arm: 'rest' }] },
  set(s) {
    s.add(PR.floor(90, 14, '#7fb86a').at(20, 0, -6), B(90, .02, 6.2, '#c8553a', 20, 0, .4), ...N(6, i => B(90, .025, .06, '#fff', 20, 0, -2.6 + i * 1.22)), ...N(34, i => B(.05, .026, 6.2, '#ffffff', -4 + i * 2.6, 0, .4)).slice(0, 0)); const ts = N(26, i => B(.3, .03, .9, '#ffffff', 0, 0, .55)); s.add(ts); for (let j = 0; j < 4; j++) s.add(B(60, .5 * (j + 1), .9, j % 2 ? '#8a93a8' : '#7a8398', 0, 0, -4.4 - j * .9)); PR.crowd(s, 4, { x0: -6, x1: 6, z0: -4.4, dz: -.9, y0: .5, dy: .5, n: 13, seed: 81, act: 'jump' }, randSpec); s.add(B(30, .8, .1, '#2f5bff', 0, 0, -3.4), sign('SIMPLYTK    OA PREP    1V1    SEQUENCES', 11, .5, { d: 0, bg: '#2f5bff', c: '#fff', font: 'Bricolage' }, 0, .4, -3.34)); const riv = N(2, i => { const e = s.extra(['s2 h:pony/blond t:vest/red l:navy', 's5 h:crop/black t:vest/sky l:navy'][i], -1.0, -.7 - i * 1.22 + .02, 90, {}); return e; }); const tape = s.prop('tape', G(B(.02, .09, 4.2, '#ffffff', 0, 1.1, .4), ...[-1, 1].map(q => C(.05, .05, 1.7, '#e0383e', 0, 0, .4 + q * 2.1, 8)), B(.6, .02, 6.2, '#ffffff', 0, .012, .4))); s.add(tape); const blk = G(wedge(.3, .22, .3, '#23252f', -1.35, 0, .4).ry(PI / 2), wedge(.3, .22, .3, '#23252f', -1.2, 0, .72).ry(PI / 2)); s.add(blk); /* desk */ s.add(PR.room(5.4, 4.6, 4.4, { f: '#8a93a8', w1: '#d8e0ee', skirt: '#aeb8cc' }).at(14, 0, 0), PR.desk(14, .5, { w: 1.9, c: '#c9a27a' }), PR.stack(13.35, .74, .5, .5, { seed: 3 }), PR.stack(14.72, .74, .45, .3, { seed: 4 }), PR.bin(15.3, .75, { h: .6, r: .26, c: '#e0383e' }), PR.clock(14.9, 2.7, -2.22, { r: .3 })); const cv = s.prop('cv', PR.paper((0, 'cv'), { name: 'YOUR CV' }, 0, 0, 0, .5, .68), [0, .16, .06, 0, 0, 0, 1]); cv.at(14, 1.05, .72); const line = B(.44, .035, .012, '#ffd23f@.6', 0, 0, .012); cv.add(line); s.look2 = 0; s.cams.wide = { eye: [-.1, 1.5, 6.4], look: [-.25, 1.3, 0], fov: 42 }; s.cam('run', [.15, 1.2, 5.2], [-.72, 1.28, .4], 40); s.cam('desk', [14.1, 1.75, 4.3], [14, 1.35, 0], 40); s.cam('cvc', [14.2, 1.5, 2.5], [14, 1.12, .7], 34); s.mark('fin', -1.0, .55, 90);
    s.T = t => { const u = s.u; const a = u[2].s, b = s.wt(3, 'bin') + .1, d = s.wt(4, 'eight') + .25; return t < a ? 0 : t < b ? 7.4 * (t - a) / (b - a) : t < d ? 7.4 + 2.18 * (t - b) / (d - b) : 9.58; };
    return (t, c) => { const run = t > s.u[2].s - .05, T_ = s.T(t); const d = run ? (T_ < 9.58 ? T_ * 8 : 9.58 * 8 + (t - (s.wt(4, 'eight') + .25)) * 3) : 0; s.P.r.xtra = run ? { cyc: d * .32 } : {}; ts.forEach((m, i) => { m.position.x = 14 - ((d + i * 1.3) % 33.8) - 6; m.visible = m.position.x > -8 && m.position.x < 6; }); blk.visible = d < 3; blk.position.x = -d; tape.position.x = run ? (9.58 * 8 - d) * .5 - .75 : 40; tape.visible = T_ < 9.6 && T_ > 7; riv.forEach((e, i) => { e.position.x = -1.0 - (run ? Math.min(1.3, T_ * .1 * (i + 1)) : 0); const q = run ? sin(d * 1.0 + i * 2) : 0; e.b.position.y += run ? .06 * abs(q) : -.12; e.b.rotation.x = run ? .18 : .5; }); line.visible = c.on('read'); const w = ['name', 'uni', 'job', 'hobbies', 'team'].map(q => t - s.wt(3, q)); let k = 0; w.forEach((q, i) => { if (q > -.1) k = i; }); line.position.y = .28 - k * .125; };
  },
  hud(g, t, c) { const s = c.show; if (t < s.u[2].s - .1 || t > s.u[4].e + .1) return; const T_ = s.T(t), b = T_ >= 7.4, f = T_ >= 9.58; const row = (y, n, v, col, done) => { card(g, 110, y, 860, 118, { r: 26, bg: done ? (n === 'YOUR CV' ? '#ffd9d4' : '#d8f7d0') : '#fff', bc: OUT, bw: 7, sh: 10, sc: OUT }); txt(g, n, 146, y + 62, 58, OUT, { font: 'Anton', o: 0, al: 'left' }); txt(g, v, 934, y + 64, 74, col, { font: 'Mono', o: 0, al: 'right' }); }; row(168, 'YOUR CV', (b ? 7.4 : T_).toFixed(2) + (b ? ' BIN' : 's'), b ? '#e0383e' : OUT, b); row(306, '100 METRES', T_.toFixed(2) + 's', f ? '#1f9d55' : OUT, f); },
  shots: `
1 cam desk push | rec:neutral+hold=cv+read, st:neutral | note:First look at a CV: 7.4 seconds on average (Ladders, 2018) ; #clock
.@seven cu rec crash | rec:sus | pop:7.4 SECONDS~yellow~380~150 ; #clock
.@race cam run | r:focus+kneel+desk, st:smug+pointup | #cheer:.5
2 wide push | r:focus, st:focus+pointup | #heart ; crowd:still
.@fastest cu r | r:focus | #heart
.@your cu rec | rec:evil+rub | #sting
3 cam run crash | r:run+rage | #punch ; #cheer ; crowd:jump
.@name cam cvc | rec:drop | !read ; #tick
.@uni cam run y-16 | r:run+focus | #engine:.3
.@job cu rec | rec:bored+hold=cv+read | #tick
.@hobbies cam cvc y12 d.8 | rec:drop | #whoosh
.@team cu rec crash | rec:flat+read+hold=cv | #scratch
.@Twice cam run y10 | r:run+rage | #cheer:.5
.@bin cam desk crash | rec:evil+throwit+drop | pop:BIN~red~1010~200 ; #thud ; #crash@+.15
4 cam run | r:run+rage | #cheer
.@Nine cam run crash | r:run+star+cheer | flash:white@eight ; #shutter@eight ; #fanfare@eight
5 cu r | r:laugh+run+pointcam | #cheer:.6
.@before cu rec | rec:smug+dust | #badum
6 cam desk push | rec:happy+hold=cv+read | list:The job~What you did~How much ; #tick@job ; #tick@What ; #ding@How
`.replace('r:focus+kneel+desk', 'r:focus+crouch'),
};
D2.K06 = {
  mood: 'office', title: 'PAID IN\n*MEAL DEALS*', ho: { size: 150 }, end: { mode: 'prob', who: 'you,boss', arm: ['eat', 'give'] }, stk: { qs: [['1,140 meal deals ÷ 7 days?', ['163', '143', '183', '153'], 0]] }, music: 'funk',
  cast: { you: ['s6 h:mop/black t:hoodie/forest l:navy lan:forest/INTERN', 0, .35, 0, { to: 'cam' }], boss: ['s1 h:side/grey t:vest/slate/white/forest l:slate', 1.25, -.2, -35, { to: 'you' }] },
  set(s) {
    s.add(PR.room(6.6, 5.6, 5.0, { f: '#5a6a62', w1: '#dfe8e0', skirt: '#aebdb2' }), PR.win(-1.6, 1.3, -2.72, 0, { w: 1.7, h: 1.9, city: 1 }), PR.win(1.5, 1.3, -2.72, 0, { w: 1.7, h: 1.9, city: 1 }), PR.desk(-1.8, -1.6, { w: 1.4 }), PR.monitor(PR.chart({ up: 1, seed: 2 }), -1.8, .74, -1.6, 0), sign('PAYROLL', 1.6, .4, { bg: '#1f4a34', c: '#fff', font: 'InterX' }, 0, 3.75, -2.7)); const sw = (c1, c2) => G(poly([[-.16, 0], [.16, 0], [.16, .28]], .05, '#f4e2b8', 0, 0, 0), poly([[-.15, .01], [.15, .01], [.15, .27]], .03, c1, 0, 0, .05), poly([[-.15, .01], [.15, .01], [.15, .27]], .02, c2, 0, 0, .08), poly([[-.16, 0], [.16, 0], [.16, .28]], .05, '#f4e2b8', 0, 0, .1)); const dk = c => G(C(.055, .055, .24, c, 0, 0, 0, 8), C(.025, .05, .05, c, 0, .24, 0, 8), C(.028, .028, .03, '#fff', 0, .29, 0, 8)); const cr = c => G(R(.2, .28, .07, c, 0, 0, 0, .03), B(.14, .06, .075, '#fff', 0, .15, 0)); const make = (n, f, sd) => fuse(G(...N(n, i => { const r = rng(sd + i * 7); const m = i % 3 === 0 ? sw(['#ff8a7a', '#ffb0a0', '#f2d06b'][i % 9 / 3 | 0], '#5fc06a') : i % 3 === 1 ? dk(['#e0383e', '#ff8f2f', '#3f8a3a'][(i / 3 | 0) % 3]) : cr(['#2f5bff', '#c8202f', '#2f9d55', '#ffb02f'][(i / 3 | 0) % 4]); const p = f(i, r); m.position.set(...p); m.rotation.set(r() * 6, r() * 6, r() * 6); return m; }))); const hero = s.prop('hero', G(sw('#ff9a8a', '#5fc06a').at(-.24, 0, 0), dk('#ff8f2f').at(.08, 0, .05), cr('#2f5bff').at(.32, 0, 0)), [0, -.02, .1, 0, 0, 0, 1]); hero.at(0, -6, 0); const pile = make(200, (i, r) => { const a = r() * TAU, q = Math.sqrt(r()); return [cos(a) * q * 2.9, (1 - q) * 1.25 + r() * .1, sin(a) * q * 1.6 - .3]; }, 5); s.add(pile); const falls = N(3, k => { const m = make(36, (i, r) => [(r() - .5) * 5, r() * 4.2, (r() - .5) * 2.4 - .2], 50 + k * 40); s.add(m); return m; }); const chute = G(R(1.3, .9, .9, '#8a93a3', 0, 0, 0, .06), Q(1.0, .6, '#15161d', 0, .4, .46)).at(0, 4.2, -.4); s.add(chute); const bed = G(R(1.5, .35, 2.2, '#f4f1ec', 0, .15, 0, .06), R(1.52, .16, 1.5, '#2f7d5e', 0, .45, .3, .06), R(1.0, .16, .45, '#ffffff', 0, .5, -.75, .06), B(1.6, 1.0, .1, '#7a4a2f', 0, 0, -1.12)).at(9, 0, 0); s.add(bed, PR.room(5, 5, 4.4, { f: '#5a4a6a', w1: '#3a4a7a' }).at(9, 0, 0), PR.win(10.2, 1.4, -2.4, 0, { night: 1 }), PR.clock(7.6, 2.5, -2.42, { r: .3, h: 3, m: 9 })); const sl = G(R(.5, .48, .44, '#8a5a3a', 0, -.24, 0, .1), R(.54, .2, .48, '#1c1717', 0, .1, -.02, .08), ...[-1, 1].map(q => B(.12, .02, .02, '#1b1626', q * .12, .0, .225)), S(.05, '#1b1626', 0, -.13, .22, 0)).at(9, .95, -.55).rx(-.9); s.add(sl); const bd = N(10, i => { const m = i % 3 === 0 ? sw('#ff9a8a', '#5fc06a') : i % 3 === 1 ? dk('#e0383e') : cr('#2f9d55'); s.add(m); return m; }); s.cams.wide = { eye: [.1, 1.95, 6.0], look: [0, 1.6, -.3], fov: 42 }; s.cam('bed', [9.5, 2.5, 3.9], [9, 1.0, -.1], 42);
    return (t, c) => { const q = c.cue('av'); const on = q >= 0 && q < 3.4; falls.forEach((m, k) => { m.visible = on; m.position.y = 4.4 - ((q * 5.2 + k * 1.7) % 5.6); }); pile.visible = q >= 0; const h = q >= 0 ? lerp(-1.3, c.on('big') ? .15 : -.55, eio(q / 1.6)) : -2; pile.position.y = c.on('big') ? lerp(-.55, .12, eio(c.cue('big') / .8)) : h; if (pile.position.y > -.9 && q >= 0) { const k = cl((pile.position.y + .9) / 1.0); s.P.you.root.position.y += .5 * k; s.P.boss.root.position.y += .15 * k; } bd.forEach((m, i) => { const p = c.cue('bed') - i * .28; m.visible = p > 0; const y = p > 0 ? Math.max(.6 + (i % 4) * .06, 4 - 6 * p * p) : 9; m.position.set(8.55 + (i * 37 % 10) / 11, y, -.3 + (i * 23 % 10) / 10); m.rotation.set(i, i * 2, i * 3 + (y > .9 ? p * 5 : 0)); }); };
  },
  shots: `
1 wide push | you:happy+present, boss:smug+cross | #tick
.@Jane cu boss | boss:smile+pinch | #ding
.@meal ins hero p4 d1.6 crash | you:wow+hold=hero+show | #fanfare ; #pop
2 cu boss push | boss:proud+pointup | cnt:0~300000~a year, pro rata~.9~$ ; #count ; note:Advertised New York intern rate: $300,000 a year, paid pro rata (Jane Street)
.@five cu you | you:star+hold=hero+hold | pop:$5,700 A WEEK~green~380~130 ; #cash
3 wide crash | you:shock+drop+look>up, boss:evil+pointup | !av ; #rumble ; #crash@+.5
.@eleven wide y12 d.9 | you:scared+headhold | !big ; cnt:0~1100~meal deals a week~.8 ; #crash ; #count ; note:£1 = $1.28, meal deal £4
4 cu you crash | you:spiral+flail | pop:160 A DAY~yellow~380~170 ; #clock
.@One cu boss | boss:smug+hold=hero+offer | pop:1 EVERY 9 MIN~yellow~380~130 ; #clock
.@asleep cam bed crash | - | !bed ; #snore ; #pop ; #pop@+.28 ; #pop@+.56
5 cu boss push | boss:flat+stop | #thud
.@think cu you | you:focus+think | stk:prob~800 ; #ding
`,
};
D2.K07 = {
  mood: 'dusk', title: 'EVERY OPTIVER INTERN\n*= 2 BUSES*', ho: { size: 108 }, end: { mode: 'oa', who: 'you,drv', arm: ['cheer', 'thumbs'] }, stk: { qs: [['12 × 12', ['144', '124', '142', '121'], 0], ['80 questions. 8 minutes. Each?', ['8 s', '6 s', '10 s', '4 s'], 1]] }, music: 'chip*.8', look: { key: [1.35, 1.0, .85] },
  cast: { you: ['s4 h:curtain/black t:hoodie/slate l:navy pack:orange', 9.3, 1.05, 75, { to: 'drv' }], drv: ['s1 h:none hat:cap/navy t:shirt/sky tie:navy l:navy mo:grey big:1.05', 10.5, .1, -45, { base: 'sit', seat: .5, y: .45, to: 'you', arm: 'steer' }] },
  set(s) {
    s.add(PR.floor(70, 24, '#c4b8a8'), B(70, .02, 5.4, '#5a5a6e', 0, 0, -1.9), ...N(20, i => B(1.0, .025, .1, '#fff', -19 + i * 2, .0, -1.9)), ...N(12, i => PR.tower(-13 + i * 2.5, -8 - (i % 3), { h: 3.4 + (i * 5 % 4), w: 2.1, c: ['#b89aa8', '#a8a0c0', '#c0a898'][i % 3], seed: i + 3, lit: 1 })), ...N(6, i => PR.post(-10 + i * 4, -5.2, { h: 3 }))); const mk = (n, d) => { const b = PR.bus(0, 0, { c: '#d8262f', num: n, dest: d }); const g = G(b); b.ry(PI / 2); return g; }; const b1 = s.prop('b1', mk('100', 'OPTIVER')), b2 = s.prop('b2', mk('150', 'OPTIVER')); s.add(b1, b2); const V = rng(9); const ps = N(20, i => { const e = s.extra(randSpec(V, ['orange', 'orange', 'white']), 0, 0, 0, { act: 'jump' }); return e; }); const stop = G(C(.05, .05, 2.8, '#c9ccd4'), T(.28, .07, '#e0383e', 0, 2.95, 0, 16), sign('BUS STOP', .66, .16, { bg: '#2448c8', c: '#fff', font: 'InterX' }, 0, 2.95, .06), R(3.4, .1, 1.1, '#5a6372', 1.9, 2.4, 0, .03), ...[.35, 3.45].map(x => C(.04, .04, 2.4, '#5a6372', x, 0, -.45, 6)), Q(3.0, 1.7, '#cfe4f0@.35', 1.9, 1.35, -.45)).at(-3.8, 0, 2.2); s.add(stop); PR.crowd(s, 5, { x0: -6.4, x1: 6.4, z0: 2.3, dz: .85, dy: 0, n: 13, yaw: 180, seed: 700, act: 'sway' }, randSpec); const cr = s.extras.slice(20); s.prop('cr', G(B(6, 1.6, .02, '#ffffff@.01', 0, .4, 2.6))); /* the door */ s.add(R(.16, 3.4, .3, '#d8262f', 9.75, 0, -.35, .03), R(.16, 3.4, .3, '#d8262f', 11.4, 0, -.35, .03), R(1.9, .5, .3, '#d8262f', 10.6, 3.0, -.35, .03), B(2.2, .32, 1.3, '#23252f', 10.6, 0, -.1), R(.62, .7, .1, '#23252f', 10.25, .95, .55, .03), R(.4, .3, .08, '#ffd23f', 10.0, 1.35, .62, .02), sign('EXACT\nANSWERS ONLY', .62, .3, { d: .02, bg: '#fff', font: 'InterX' }, 11.0, 2.75, -.18), T(.2, .025, '#1b1626', 10.35, 1.55, .5, 14).rx(-.9), B(3, 3.2, .1, '#7a1a22', 10.6, 0, -1.3)); const tk = s.prop('tk', sign('ADMIT ONE', .42, .22, { d: .01, bg: '#ffd23f', font: 'InterX' }), [0, .06, .05, 0, 0, 0, 1]); tk.at(0, -6, 0); s.cams.wide = { eye: [.2, 2.7, 9.4], look: [0, 2.05, -1.6], fov: 44 }; s.cam('stop', [0, 3.6, -1.6], [0, 1.0, 3.2], 50); s.cam('door', [9.6, 1.75, 5.2], [10.0, 1.55, .3], 40);
    return (t, c) => { const q1 = c.cue('b1'), q2 = c.cue('b2'), q3 = c.cue('go'); const x1 = q1 >= 0 ? lerp(-9, 1.35, eo(q1 / .7)) : t < s.u[1].s ? lerp(-9, .4, eo(t / .8)) : .4, x2 = q2 >= 0 ? lerp(-12, -1.9, eo(q2 / .7)) : -14; const off = q3 >= 0 ? 12 * q3 * q3 : 0; b1.position.set(x1 + off, .012 * sin(t * 30), -2.2); b2.position.set(x2 + off, .012 * sin(t * 28), -1.0); ps.forEach((e, i) => { const second = i >= 11; const b = second ? b2 : b1; e.visible = second ? q2 >= 0 && i < 18 : q1 >= 0; e.position.set(b.position.x - 1.8 + ((i % 11) % 6) * .7, (i % 11) > 5 ? .85 : 2.35, b.position.z + .62 - .3); e.scale.setScalar(.62); e.rotation.y = 0; }); cr.forEach(e => e.visible = c.on('else') || c.on('w')); stop.visible = c.on('else') || c.on('w'); };
  },
  shots: `
1 wide push | - | !b1 ; !b2@fits ; #horn ; #engine:.4
.@two ins b1 p5 d.8 crash | - | pop:2 BUSES~yellow~380~200 ; #horn
2 wide y8 | - | cnt:0~150~interns a year, estimated~.8~100–~ ; #count ; note:Third-party estimate (Extern, Quantt). Optiver does not publish a number.
.@Every#1 ins b1 p5 d.95 | - | pop:EVERY OFFICE~white~380~150 ; #tick
3 wide crash | - | !b1 ; pop:BUS 1: FULL~yellow~380~150 ; #horn
.@Second wide y-8 d.95 | - | !b2 ; pop:BUS 2: NEARLY~yellow~380~140 ; #horn
.@Ding ins b2 p5 d.9 | - | #ding ; #ding@+.25
.@everyone wide | - | !go ; #engine
4 wide y10 d1.05 | - | !w ; #wind
.@everybody cam stop crash | - | !else ; #gasp ; crowd:gasp ; pop:EVERYBODY ELSE~red~380~140
5 cam door push | you:nerv+pocket, drv:sus+rest | #tick
.@eighty cu drv | drv:smug+pinch | pop:80 IN 8~yellow~380~230 ; #clock
6 cu drv crash | drv:sus+pointcam | pop:12 × 12?~white~380~190 ; #sting
7 cu you crash | you:rage+pointup | pop:144!~green~380~260 ; #right
8 cam door | drv:happy+give, you:star+cheer | #ding ; #door
`,
};
export default D2;
