import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const { STK, card, txt } = U;
const vs = (g, a, an, b, bn, y = 210) => { [[-1, a, an, STK.blue], [1, b, bn, STK.red]].forEach(([d, v, n, c]) => { card(g, 540 + d * 235 - 205, y, 410, 150, { r: 30, bg: c, bc: STK.navy, bw: 6, sh: 11 }); txt(g, n, 540 + d * 235 - (d < 0 ? 60 : -60), y + 76, 54, '#fff', { o: 0, maxW: 230 }); txt(g, String(v), 540 + d * 235 + (d < 0 ? 128 : -128), y + 78, 104, '#fff', { o: .1 }); }); card(g, 492, y + 32, 96, 86, { r: 24, bg: '#fff', bc: STK.navy, bw: 6, sh: 0 }); txt(g, 'VS', 540, y + 78, 46, STK.navy, { o: 0, font: 'Bricolage' }); };
const qcard = (g, s, y, k, ans) => { const q = back(k / .22); g.save(); g.translate(540, y + 95); g.scale(Math.max(.01, q), Math.max(.01, q)); card(g, -440, -95, 880, 190, { r: 34, bc: STK.navy, bw: 7, sh: 13 }); txt(g, s, ans ? -110 : 0, 4, 98, STK.navy, { o: 0, font: 'Bricolage', maxW: ans ? 600 : 800 }); if (ans) { rr(g, 205, -62, 200, 124, 24); g.fillStyle = STK.green; g.fill(); txt(g, ans, 305, 4, 76, '#fff', { o: 0, font: 'Bricolage', maxW: 180 }); } g.restore(); };
D2.E01 = {
  mood: 'office', title: 'LECTURE 1V1:\n*MENTAL MATHS*', end: { mode: '1v1', who: 'you,m', arm: ['fist', 'facepalm'] }, stk: { s: [20, 19], names: ['You', 'Him'] }, music: 'chip*.8', foot: false, vfx: { p: 'hall' }, hookT: 2.2,
  cast: { m: ['s2 h:curtain/sand t:hoodie/red l:navy', -.62, .25, 22, { base: 'sit', seat: .46, to: 'you', arm: 'type' }], you: ['s5 h:fringe/black t:sweater/teal l:char g', .62, .25, -22, { base: 'sit', seat: .46, to: 'm', arm: 'type' }], p: ['s1 h:ring/white t:stripe/red/white l:navy hat:viking bigbeard:white wr', 0, 8.2, 180, { to: 'm' }] },
  set(s) {
    s.add(PR.floor(14, 24, '#a88a6a').at(0, 0, 3), PR.wall(14, 8, '#4f6d7a', 0, -5.2)); for (let j = 0; j < 4; j++) { const z = .8 - j * 1.05, y = j * .34; s.add(B(10, y + .01, 1.05, '#7d8a90', 0, 0, z - .52), R(9.4, .06, .42, '#f0e2c4', 0, y + .72, z, .02), B(9.4, .55, .04, '#d9c8a0', 0, y + .18, z + .16)); } PR.crowd(s, 3, { x0: -3.4, x1: 3.4, z0: -.85, dz: -1.05, y0: .34, dy: .34, n: 6, sit: .46, seed: 101, act: 'write' }, randSpec); s.add(PR.laptop('oa', -.62, .78, .8, PI, { w: .4 }), PR.laptop('oa', .62, .78, .8, PI, { w: .4 }));
    s.add(PR.wall(14, 8, '#c94f3f', 0, 10.5, PI)); s.add(PR.board((g, w, h) => { g.fillStyle = '#c8202f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w * .28, 0, w * .13, h); g.fillRect(0, h * .4, w, h * .2); g.fillStyle = '#1b2f6b'; g.fillRect(w * .315, 0, w * .06, h); g.fillRect(0, h * .455, w, h * .09); block(g, 'NORSK 101', w * .44, h * .06, w * .52, h * .28, { font: 'InterX', c: '#fff' }); block(g, 'elg = moose', w * .44, h * .66, w * .52, h * .24, { font: 'Hand', c: '#fff' }); }, 4.2, 2.3, 0, 1.9, 10.4, PI, { tray: 0 })); const moose = s.prop('moose', G(R(.9, .7, .4, '#6b4a35', 0, 0, 0, .12), R(.5, .42, .5, '#7d5a42', 0, -.18, .35, .14), ...[-1, 1].map(q => poly([[0, 0], [q * .5, .2], [q * .9, .15], [q * .95, .5], [q * .7, .35], [q * .6, .65], [q * .4, .4], [q * .15, .45]], .08, '#d9c39a', 0, .55, 0)), S(.05, '#111', -.2, .42, .2, 0), S(.05, '#111', .2, .42, .2, 0)).at(3.1, 2.6, 10.2).ry(PI)); s.add(PR.table(1.6, .6, .9, '#f0e2c4', { x: 0, z: 7.5 }), moose); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.4, 0], fov: 40 }; s.cam('board', [0, 2.2, 3.0], [0, 2.0, 9.4], 48);
    return () => { };
  },
  hud(g, t, c) { const s = c.show, L = [[3, '15% of 80', '12', 4], [5, '0.3 × 0.7', '0.21', 6], [7, '17 × 6', '102', 8]]; if (t < s.u[1].s || t > s.u[11].s) return; let a = 17, b = 17; if (t > s.u[3].s) a = 18; if (t > s.u[5].s) b = 18; if (t > s.u[7].s) a = 19; if (t > s.u[8].s) { a = 19; b = 19; } if (t > s.u[10].s + .35) a = 20; vs(g, a, 'YOU', b, 'HIM'); for (const [q, x, y, an] of L) if (t >= s.u[q - 1].s && t < s.u[q].s) qcard(g, x, 420, t - s.u[q - 1].s, t >= s.u[an - 1].s + .1 ? y : null); if (t >= s.wt(9, 'last') && t < s.u[11].s) qcard(g, '446 + 376', 420, t - s.wt(9, 'last'), t > s.u[10].s + .3 ? '822' : null); },
  shots: `
1 wide push | m:grin+give, you:bored+write | #tick
.@One#1 cu m crash | m:evil+rub | pop:1v1~yellow~420~240 ; #thud
.@Out cu you | you:shock+rest | bub:you~Out loud?! ; #sting
2 two m,you push | m:focus+type, you:focus+type | #ui:.5 ; #level
3 cu you | you:think+type | #beep
4 cu you crash | you:laugh+cheer | #right
5 cu m | m:think+type | #beep
6 cu m crash | m:laugh+fist | #right
7 two m,you y14 | m:focus+typefast, you:focus+typefast | #beep ; #type
8 cu you crash | you:star+pointup | #right
9 wide push | m:rage+typefast, you:rage+typefast | crowd:cam ; #heart
.@Last cu m push | m:sweat+typefast | #riser ; #clock
.@Four#1 cu you | you:sweat+count | #heart
10 xcu m push | m:nerv+count | #heart
11 xcu you crash | you:evil+pointcam | #riser
.@twenty-two wide crash | you:laugh+cheer, m:cry+headhold | #right ; #cheer ; conf
12 cu m push | m:sweat+reachup | #squeak
13 cu m | m:blush+reachup+look>p | #heart ; crowd:m
14 cam board crash | p:flat+hips | #horn ; #sting
.@Norwegian cu p | p:bored+cross+turn>180 | #badum
15 two m,you | m:shock+gasp2, you:laugh+pointL | #laugh
`.replace('#ui:.5 ; ', ''),
};
const ARW = (g, dirs, y, red, k) => { const q = back(k / .15); g.save(); g.translate(540, y); g.scale(Math.max(.01, q), Math.max(.01, q)); card(g, -455, -95, 910, 190, { r: 34, bc: STK.navy, bw: 7, sh: 13, bg: red ? '#ffe3e3' : '#fff' }); dirs.forEach((d, i) => { g.save(); g.translate((i - 2) * 168, 0); g.scale(d, 1); g.fillStyle = red ? '#e0383e' : i === 2 ? STK.blue : '#9aa5cc'; g.beginPath(); g.moveTo(66, 0); g.lineTo(6, -54); g.lineTo(6, -21); g.lineTo(-60, -21); g.lineTo(-60, 21); g.lineTo(6, 21); g.lineTo(6, 54); g.fill(); g.restore(); }); g.restore(); };
D2.E02 = {
  mood: 'dusk', title: 'THE LECTURER\n*JOINED OUR 1V1*', end: { mode: '1v1', who: 'p,you', arm: ['cross', 'pray'] }, stk: { s: [73, 49], names: ['Prof D', 'You'], game: 'Arrows' }, music: 'spy*1.1', foot: false, vfx: { p: 'hall' },
  cast: { m: ['s3 h:mop/black t:tee/orange l:navy', -.6, .3, 16, { base: 'sit', seat: .46, to: 'cam', arm: 'phone2' }], you: ['s2 h:pony/ginger t:hoodie/purple l:char lash', .6, .3, -16, { base: 'sit', seat: .46, to: 'cam', arm: 'phone2' }], p: ['s7 h:ring/grey t:suit/brown/cream/forest l:brown g:gold wr bw:grey', 0, 6.6, 180, { to: 'you' }] },
  set(s) {
    s.add(PR.floor(16, 20, '#8a7f9a').at(0, 0, 2)); for (let j = 0; j < 4; j++) { const z = .75 - j * 1.0, y = j * .3; s.add(B(13, y + .02, 1.0, ['#5a4f72', '#665a80'][j % 2], 0, 0, z - .5)); } for (let j = 0; j < 4; j++) s.add(...N(9, i => { const a = (i - 4) * .19, rad = 2.15 + j * 1.0; return R(.5, .06, .36, '#e8d5b0', sin(a) * (rad + .0) * 1.35, .72 + j * .3, 2.9 - cos(a) * (rad), .02).ry(-a * .7); })); PR.crowd(s, 3, { x0: -3.4, x1: 3.4, z0: -.8, dz: -1.0, y0: .3, dy: .3, n: 7, sit: .46, seed: 121, act: 'write' }, randSpec); s.add(PR.wall(18, 9, '#3f3560', 0, -6.4), PR.win(-3.4, 2.6, -6.3, 0, { w: 1.6, h: 3, sky: ['#5a4a9a', '#ff9a6a'] }), PR.win(3.4, 2.6, -6.3, 0, { w: 1.6, h: 3, sky: ['#5a4a9a', '#ff9a6a'] })); s.add(sign('NO\nLAPTOPS', 1.2, .9, { bg: '#fff', c: '#c8202f', font: 'InterX', b: .07 }, 0, 3.7, -6.2)); s.add(PR.wall(14, 7, '#6b5a94', 0, 9, PI), PR.board((g, w, h) => { block(g, 'NO LAPTOPS', w * .05, h * .3, w * .9, h * .4, { font: 'Hand', c: '#fff' }); }, 4, 2, 0, 1.6, 8.9, PI, {}), PR.table(1.6, .6, .95, '#4a3f66', { z: 5.8 })); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.4, 0], fov: 40 }; const p1 = s.prop('ph1', PR.phone('1v1', 0, 0, 0, { h: .24 }), [0, -.05, .05, 0, PI, 0, 1]), p2 = s.prop('ph2', PR.phone('1v1', 0, 0, 0, { h: .24 }), [0, -.05, .05, 0, PI, 0, 1]), p3 = s.prop('ph3', PR.phone('1v1', 0, 0, 0, { h: .24, o: { s: [73, 49] } }), [0, -.05, .05, 0, 0, 0, 1]); p1.at(0, -6, 0); p2.at(0, -6, 0); p3.at(0, -6, 0); return () => { };
  }, hold0: { m: 'ph1', you: 'ph2', p: 'ph3' },
  hud(g, t, c) { const s = c.show; const A = [[2, 'middle', [-1, -1, 1, -1, -1], 0], [3, 'Left', [1, 1, -1, 1, 1], 0], [3, 'Right', [-1, -1, 1, -1, -1], 0], [3, 'Right#2', [-1, 1, 1, 1, -1], 0], [3, 'Red', [-1, -1, 1, -1, -1], 1]]; let cur = null; for (const a of A) { const q = s.wt(a[0], a[1]) - .05; if (t >= q) cur = [q, a]; } if (cur && t < s.u[3].s) ARW(g, cur[1][2], 480, cur[1][3], t - cur[0]); if (t > s.u[3].s && t < s.u[5].s) { const q = s.wt(4, 'third'); vs(g, 45, 'YOU', 41, 'HIM', 215); if (t > q) { const k = back((t - s.wt(4, 'Username')) / .25); if (k > 0 && t > s.wt(4, 'Username')) { g.save(); g.translate(540, 500); g.scale(k, k); card(g, -330, -72, 660, 144, { r: 34, bg: '#1b1626', bc: '#ffd23f', bw: 7, sh: 12 }); txt(g, 'Prof D joined', 0, 4, 78, '#ffd23f', { o: 0 }); g.restore(); } } } if (t >= s.u[5].s && t < s.u[6].e) { [['HIM', 41, 'Forty-one'], ['YOU', 49, 'Forty-nine'], ['PROF D', 73, 'Seventy-three']].forEach(([n, v, w], i) => { const q = s.wt(6, w); if (t < q) return; const k = back((t - q) / .22); g.save(); g.translate(540, 300 + i * 158); g.scale(k, k); card(g, -400, -64, 800, 128, { r: 28, bg: ['#e0383e', '#2f5bff', '#ffd23f'][i], bc: STK.navy, bw: 6, sh: 10 }); txt(g, n, -340, 4, 66, i > 1 ? STK.navy : '#fff', { o: 0, al: 'left' }); txt(g, String(v), 340, 4, 86, i > 1 ? STK.navy : '#fff', { o: 0, al: 'right' }); g.restore(); }); } },
  shots: `
1 cu p push | p:angry+jab | #thud
.@So two m,you | m:evil+phone2, you:evil+phone2 | #tick
.@phones cu you | you:grin+phone2 | pop:1v1~yellow~420~220 ; #level
2 two m,you push | m:focus+phone2, you:focus+phone2 | #tick
.@Ignore cu m | m:focus+phone2 | #tick
.@red cu you | you:sus+phone2 | #alarm:.4
3 cu m | m:focus+phone2 | #right ; #right@right ; #right@right#2
.@Red xcu m shake | m:nerv+phone2 | #wrong
.@He wide | m:cry+headhold, you:laugh+cheer | #crash:.5
4 cu you push | you:smug+phone2 | #ding
.@Then two m,you crash | m:shock+phone2, you:shock+phone2 | #sting
.@Username cu m | m:scared+phone2 | #msg
.@Prof cu p crash | p:smug+phone2 | #boom
5 wide | m:scared+rest, you:scared+rest, crowd:p | #heart ; #heart@+.6
6 cu m | m:sad+phone2 | #thud
.@Forty-nine cu you | you:nerv+phone2 | #thud
.@Seventy-three low p crash | p:evil+phone2 | #boom ; #cheer
7 cu p push | p:flat+stop | #tick
.@And ots p>you | p:sus+jab, you:scared+surrender | #sting
8 cu you | you:nerv+shrug | #tick
`,
};
D2.E03 = {
  capY: 1405,
  mood: 'day', title: 'WE LOST A 1V1\nTO *A CHIMP*', end: { mode: '1v1', who: 'm', arm: 'facepalm', extra: s => { const c = PR.chimp().at(-.05, 0, .55).ry(.2).sc(1.05).in(s); c.arm[0].rotation.z = 2.6; c.arm[1].rotation.z = -2.6; } }, stk: { s: [13, 10], names: ['Chimp', 'You'], game: 'Chimp Test' }, music: 'quirky*1.1', foot: false,
  cast: { m: ['s2 h:quiff/chest t:shirt/yellow l:brown', -.75, .35, 20, { to: 'none', arm: 'phone2' }], you: ['s4 h:bob/black t:sweater/mint l:navy lash', .8, .35, -20, { to: 'm', arm: 'phone2' }], prof: ['s1 h:wild/white t:shirt/tan tie:forest l:olive short hat:pith/beige g:round wr', 2.4, -1.3, -30, { to: 'chimp' }] },
  set(s) {
    s.add(PR.floor(14, 12, '#a7b08a'), PR.wall(14, 8, '#6f8f5a', 0, -4.6)); for (let j = 0; j < 3; j++) s.add(B(10, .3 + j * .3, 1.0, '#8a744f', 0, 0, -1.6 - j * 1.0)); PR.crowd(s, 3, { x0: -3.2, x1: 3.2, z0: -1.5, dz: -1.0, y0: .3, dy: .3, n: 6, sit: .3, seed: 141 }, randSpec); s.add(...N(5, i => PR.tree(-5.5 + i * 2.7, -4.0, { h: 4.5, c: '#4f8a4a' })), G(C(.03, .03, 1.6, '#e8e0cc', 0, 0, 0, 5), ...N(6, i => T(.16 - i * .012, .018, '#e8e0cc', 0, .95 + i * .09, 0, 10).rx(PI / 2)), S(.12, '#e8e0cc', 0, 1.72, 0, 1)).at(-2.6, 0, -.4), sign('ZOO 201', 1.4, .4, { bg: '#4a3a24', c: '#ffd23f' }, 0, 4.2, -4.4)); const ch = s.prop('chimp', PR.chimp()); const crate = s.prop('crate', G(B(1.0, 1.15, .9, '#b5834a', 0, 0, 0), ...N(5, i => B(.06, 1.15, .02, '#8a5f30', -.4 + i * .2, 0, .46)), sign('GUEST', .8, .24, { d: 0, bg: '#fff', c: '#c8202f' }, 0, .75, .48))).at(.1, 0, -.3); const banana = G(T(.12, .035, '#ffd23f', 0, 0, 0, 8, {}, PI * .8)); s.add(banana); s.cams.wide = { eye: [0, 2.0, 6.4], look: [0, 1.35, -.2], fov: 42 };
    return (t, c) => { crate.visible = c.on('guest') && !c.on('out'); crate.position.y = Math.max(0, 4 * (1 - eo(c.cue('guest') / .35))); ch.visible = c.on('out'); ch.position.set(.05, 0, c.on('front') ? .55 : -.2); ch.rotation.y = c.on('shake') ? -.9 : 0; const play = c.on('play'), sig = c.on('sigh') && !play; ch.head.rotation.x = sig ? .25 : play ? .35 : 0; ch.head.rotation.y = c.on('shake') ? 0 : .2 * sin(t * 1.4) + (c.on('look') && !play ? -.7 : 0); ch.head.position.y = 1.0 - (sig ? .05 * abs(sin(c.cue('sigh') * 3)) : 0); ch.arm.forEach((a, i) => { a.rotation.x = play ? -1.4 + .3 * sin(t * 19 + i * 2) : c.on('shake') && i === 0 ? -1.4 + .2 * sin(t * 12) : -.15; a.rotation.z = c.on('win') ? (i ? -2.7 : 2.7) + .2 * sin(t * 10) : (i ? -.12 : .12); if (c.on('win')) a.rotation.x = 0; }); banana.visible = c.on('win'); banana.position.set(.05, 1.75, .6); banana.rotation.z = t * 2; };
  },
  hud(g, t, c) { const s = c.show; if (t < s.u[1].s || t > s.u[2].s) return; const hid = t > s.wt(2, 'hide') && t < s.u[2].s; const r = rng(t > s.u[2].s ? 9 : 4); const n = t > s.u[2].s ? 10 : 7; const tap = t > s.wt(2, 'tap') ? Math.floor((t - s.wt(2, 'tap')) / .16) : t > s.u[2].s ? Math.floor((t - s.u[2].s) / .14) : 0; card(g, 170, 200, 740, 560, { r: 36, bg: STK.bg, bc: STK.navy, bw: 7, sh: 13 }); const cells = N(20, i => i).sort(() => r() - .5).slice(0, n); cells.forEach((q, i) => { if (i < tap) return; const x = 205 + (q % 5) * 136, y = 232 + Math.floor(q / 5) * 126; rr(g, x, y, 120, 110, 18); g.fillStyle = STK.blue; g.fill(); if (!hid) txt(g, String(i + 1), x + 60, y + 58, 70, '#fff', { o: 0, font: 'Bricolage' }); }); },
  shots: `
1 wide push | m:grin+phone2, you:grin+phone2 | #level
.@Chimp cu m | m:smug+phone2 | pop:CHIMP TEST~yellow~420~160 ; #chimp
.@mistake cu you | you:nerv+phone2+look>cam | #sting
2 mcu you u.3 long push | you:focus+phone2 | #beep ; #zap@hide ; #click@tap ; #click@order
.@One#1 mcu m u.3 long | m:focus+phone2 | #tick
3 cu you | you:sad+shrug | pop:9~white~290~200 ; #tick
.@He#1 cu m crash | m:laugh+cheer | pop:10~green~290~220 ; #right
.@dance ms m | m:laugh+dance, you:bored+cross | #level
4 wide | prof:at>1.45/-.1/-30+smile+present, m:sus | !guest ; #thud@+.3
.@guest ins crate p10 d1.4 crash | - | #roll
5 ins chimp p6 d1.5 crash | m:wow, you:wow | !out ; !look ; #chimp
.@sighs ins chimp p6 d1.1 push | - | !sigh ; #moan
6 ins chimp p6 d1.2 crash | m:worry | !play ; !front ; pop:11~yellow~420~220 ; #click
.@Twelve cu m | m:nerv+gasp | pop:12~yellow~420~230 ; #click
.@Thirteen ins chimp p2 d1.3 crash | m:cry, you:star+cheer | !win ; pop:13~green~420~260 ; conf ; #chimp ; #fanfare
7 wide push | m:at>-.75/.55/50+sad+give, you:laugh+clap | !shake ; #squeak
.@gracious cu m | m:cry+rest | #moan
8 cu m push | m:sus+shrug+look>prof | #tick
9 two you,m | you:nerv+shrug, m:worry | #chimp
`,
};
export default D2;
