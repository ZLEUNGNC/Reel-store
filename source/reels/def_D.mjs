import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {};
// CV card pinned in the air next to a friend: title, bullets, score ring
export const cvCard = (name, lines, x, y, z, ry, { c = '#24346b', w = .95, h = 1.2, font = 'InterX' } = {}) => (s, cue, score) => { const m = texq(w, h, (g, W, H, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); g.fillStyle = c; g.fillRect(0, 0, W, H * .15); block(g, name, W * .05, H * .02, W * .9, H * .11, { font, c: '#fff' }); lines.forEach((l, i) => { g.fillStyle = c; g.beginPath(); g.arc(W * .08, H * (.245 + i * .155), W * .016, 0, TAU); g.fill(); block(g, l, W * .13, H * (.18 + i * .155), W * .82, H * .135, { font: 'InterB', al: 'left', max: H * .06, c: '#262b3d' }); }); const q = s.cue(cue, t); if (q >= 0) { const v = Math.round(score * eo(q / .7)); const col = v > 70 ? '#1f9d55' : v > 45 ? '#f5a623' : '#e0383e'; g.fillStyle = col; g.beginPath(); g.arc(W * .8, H * .84, W * .16, 0, TAU); g.fill(); block(g, String(v), W * .66, H * .765, W * .28, H * .15, { font: 'Bricolage', c: '#fff' }); } }, 0, 0, .03, 0, { key: t => String(s.cue(cue, t) < 0 ? -1 : Math.round(Math.min(1, s.cue(cue, t)) * 14)), res: 640 }); return G(R(w + .06, h + .06, .05, c, 0, -h / 2 - .03, 0, .02), m).at(x, y, z).ry(ry); };
D2.D01 = {
  mood: 'warm', title: 'FOUNDER & CEO\nvs *TESCO*', end: { mode: 'cv', who: 'you,m', arm: ['cross', 'headhold'] }, music: 'funk*.8', foot: false,
  cast: { m: ['s1 h:slick/blond t:suit/white/sky l:tan f:tan g:gold', -.62, .25, 22, { base: 'sit', seat: .46, y: 0, to: 'you', arm: 'desk' }], you: ['s7 h:crop/black t:sweater/royal l:char', .62, .25, -22, { base: 'sit', seat: .46, to: 'm', arm: 'desk' }] },
  set(s) {
    s.add(PR.floor(12, 10, '#9a6a45'), PR.wall(12, 7, '#7b2f3a', 0, -5.2, 0, { skirt: '#4a1a24' })); for (let j = 0; j < 4; j++) { const z = .8 - j * 1.05, y = j * .34; s.add(B(9, y + .01, 1.05, '#8a5a38', 0, 0, z - .52), R(8.6, .06, .42, '#d9a566', 0, y + .72, z, .02), B(8.5, .55, .04, '#b57f48', 0, y + .18, z + .16)); } PR.crowd(s, 3, { x0: -3.2, x1: 3.2, z0: -.85, dz: -1.05, y0: .34, dy: .34, n: 6, sit: .46, seed: 61, act: 'write' }, randSpec);
    const L = cvCard('FOUNDER & CEO', ['Passionate entrepreneur with a vision', 'Disrupted the hoodie space', 'Scaled to 1 customer'], -.85, 2.15, .55, .22, { c: '#c99a2c', font: 'Serif' })(s, 'sL', 38), M = cvCard('TESCO, SHELVES', ['Restocked 6 aisles a shift', 'Trained 4 new starters', 'Cut waste by 12%'], .85, 2.15, .55, -.22, { c: '#24346b' })(s, 'sR', 81); s.prop('cvL', L); s.prop('cvR', M); const hood = s.prop('hood', G(R(.5, .5, .14, '#e58aa8', 0, 0, 0, .05), ...[-1, 1].map(q => R(.15, .42, .12, '#e58aa8', q * .31, .06, 0, .04).rz(q * .2)), T(.1, .035, '#d97a98', 0, .5, .02, 10).rx(1.2), sign('CEO', .26, .13, { d: 0, bg: '#e58aa8', c: '#fff', font: 'InterX' }, 0, .28, .075)), [0, .05, .1, 0, 0, 0, 1]); hood.at(0, -6, 0); const mum = s.prop('mum', PR.pic((g, w, h) => { g.fillStyle = '#ffe3ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#e58aa8'; rr(g, w * .24, h * .56, w * .52, h * .5, 26); g.fill(); g.fillStyle = '#f0cbb0'; rr(g, w * .32, h * .2, w * .36, h * .38, 22); g.fill(); g.fillStyle = '#c9c9ce'; rr(g, w * .28, h * .12, w * .44, h * .16, 24); g.fill(); g.fillStyle = '#1b1626'; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(w * (.5 + q * .08), h * .37, w * .025, h * .035, 0, 0, TAU); g.fill(); } g.lineWidth = 6; g.strokeStyle = '#1b1626'; g.beginPath(); g.arc(w * .5, h * .46, w * .06, .2, PI - .2); g.stroke(); block(g, '1 SOLD', w * .3, h * .7, w * .4, h * .16, { font: 'InterX', c: '#fff' }); }, .8, 1.0, 0, 1.95, .7, 0, '#d9a92f')); s.cams.wide = { eye: [0, 2.0, 6.0], look: [0, 1.5, -.3], fov: 42 };
    return (t, c) => { L.visible = c.on('L'); M.visible = c.on('R'); L.scale.setScalar(Math.max(.01, back(c.cue('L') / .3))); M.scale.setScalar(Math.max(.01, back(c.cue('R') / .3))); mum.visible = c.on('mum') && !c.on('nomum'); mum.rotation.z = .04 * sin(t * 5); };
  },
  shots: `
1 wide push | m:smug+look>cam, you:bored+write | #tick
.@mate cu m | m:grin+look>you+lean+hug | #whoosh
2 mcu m push | m:proud+heart | #spark
.@Founder two m,you | m:smug+show, you:sus | !L ; #ding
.@CEO cu m crash | m:star+pointup | pop:CEO~yellow~380~220 ; #fanfare
3 cu you | you:sus+rest | #scratch
4 mcu m | m:proud+hold=hood+show | #whoosh
5 ins mum p2 d1.2 crash | m:blush+drop, you:laugh | !mum ; #cash ; cnt:0~1~hoodie sold~.4
.@mum#1 cu m | m:blush+scratch | #wah
6 cu you push | you:neutral+shrug | !nomum ; !R ; box:Shelf stacker~white~330
7 wide | m:evil+rub, you:smile+rest | #riser ; stk:cv~640
8 ins cvL p2 d1.1 push | m:proud | !sL@Thirty ; #wrong@thirty ; #scrib
.@Thirty cu m crash | m:shock+gasp2 | pop:38~red~380~260
9 ins cvR p2 d1.1 push | you:smile | !sR@Eighty ; #right@Eighty ; #scrib
.@Eighty cu you crash | you:star+cheer | pop:81~green~380~260 ; conf
10 cu m shake | m:rage+jab | #boing
11 xcu you | you:smug+look>cam+shrug | #badum
12 two m,you push | m:cry+droop, you:grin+pat | pop:Numbers > titles~yellow~420~130 ; #ding
`.replace('+lean+hug', '+hug').replace('you:grin+pat', 'you:grin+giveL'),
};
D2.D02 = {
  mood: 'cool', title: '5 INTERNSHIPS.\n*ZERO NUMBERS.*', end: { mode: 'cv', who: 'you,m', arm: ['thumbs2', 'shrug'] }, music: 'techno*.6', foot: false,
  cast: { m: ['s1 h:flat/blond t:lab/white/mint/forest l:slate g:round', -.7, .1, 18, { to: 'you' }], you: ['s5 h:braids/black t:lab/white/orange l:navy lash hat:visor/lime', .7, .1, -18, { to: 'm' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.8, { f: '#b8c6cc', w1: '#dfe9ec', skirt: '#8fa5ad', tiles: { s: .7, c: '#a9b8bf' } }), PR.table(3.4, .8, .92, '#2f3a44', { z: .75, leg: '#1f272e' }), PR.shelf(-2.6, -3.1, { w: 1.6, pal: ['#4be08a', '#ff8fc0', '#6fe3ff', '#ffd23f', '#b08aff'], full: .6 }), PR.shelf(2.6, -3.1, { w: 1.6, seed: 5, pal: ['#4be08a', '#ff8fc0', '#6fe3ff', '#ffd23f'], full: .6 }), sign('LAB 3', 1, .34, { bg: '#2f7f86', c: '#fff' }, 0, 3.9, -3.4)); PR.crowd(s, 1, { x0: -2.4, x1: 2.4, z0: -1.7, n: 5, seed: 81, act: 'write', specs: ['s2 h:bob/brown t:sweater/white l:navy g', 's7 h:buzz/black t:sweater/white l:char', 's4 h:pony/dark t:sweater/white l:brown', 's1 h:mop/ginger t:sweater/white l:navy g', 's6 h:locs/black t:sweater/white l:slate'] }, randSpec);
    const fl = [['#4be08a', -1.25], ['#ff8fc0', -.3], ['#6fb0ff', .35], ['#ffb52e', 1.3]].map(([c, x], i) => { const g = G(C(.03, .13, .2, '#dff3fa@.35', 0, .0, 0, 10), C(.03, .03, .12, '#dff3fa@.35', 0, .2, 0, 8), C(.07, .125, .11, c, 0, .005, 0, 10)).at(x, .92, .75); const b = PR.puff(8, .07, c, { sc: .03, up: .5, op: .8, seed: 'f' + i }).at(0, .3, 0).in(g); g.b = b; s.add(g); return g; }); s.prop('flask', fl[1]); const L = cvCard('5 INTERNSHIPS', ['Assisted with various tasks', 'Assisted with further tasks', 'Assisted senior tasks', 'Assisted'], -.9, 2.25, .55, .22, { c: '#1f4a34' })(s, 'sL', 52), M = cvCard('1 PROJECT', ['Predicts when the library is empty', 'Tested for 30 days', 'Right on 26 of 30'], .9, 2.25, .55, -.22, { c: '#e2702d' })(s, 'sR', 84); s.prop('cvL', L); s.prop('cvR', M); const gr = s.prop('grave', G(R(.6, .7, .14, '#9aa1ad', 0, 0, 0, .13), sign('ASSISTED\nR.I.P.', .5, .42, { d: 0, bg: '#9aa1ad', font: 'Serif' }, 0, .4, .075), S(.05, '#ff8fc0', -.2, .05, .16, 0), S(.05, '#ffd23f', .18, .05, .16, 0)).at(-.05, .92, .75)); const dev = s.prop('dev', G(R(.42, .28, .2, '#ffb52e', 0, 0, 0, .04), texq(.32, .17, (g, w, h, t) => { g.fillStyle = '#0e1424'; g.fillRect(0, 0, w, h); block(g, 'LIBRARY\nEMPTY 14:20', 4, 4, w - 8, h - 8, { font: 'Mono', c: '#4be08a' }); }, 0, .15, .103, 0, { glow: 1, res: 900 }), C(.006, .006, .25, '#333', .16, .28, 0, 4), S(.025, '#ff4a4a!', .16, .54, 0, 0)), [0, .02, .1, 0, 0, 0, 1]); dev.at(.75, .92, .75); s.cams.wide = { eye: [0, 2.0, 6.0], look: [0, 1.5, -.3], fov: 42 };
    return (t, c) => { L.visible = c.on('L'); M.visible = c.on('R'); L.scale.setScalar(Math.max(.01, back(c.cue('L') / .3))); M.scale.setScalar(Math.max(.01, back(c.cue('R') / .3))); fl.forEach((g, i) => { g.b.run(t); g.visible = !c.on('grave') || i !== 1; }); gr.visible = c.on('grave'); gr.scale.y = Math.max(.01, back(c.cue('grave') / .3)); };
  },
  shots: `
1 wide push | m:proud+hips, you:focus+pinch | #bubble
.@five cu m crash | m:smug+pointcam | cnt:0~5~internships~.6 ; #count
.@You've cu you | you:neutral+shrug | pop:1 project~white~380~150 ; #tick
.@compare two m,you | m:grin+cross, you:smile+hips | !L ; !R ; #whoosh
2 cu m push | m:proud+talk1 | #scrib
3 mcu m | m:grin+pointup | #scrib
4 cu m push | m:wow+think | #squeak
.@senior ins cvL p2 d1.15 | m:proud | stamp:ASSISTED?~red~1010 ; #stamp
5 mcu you push | you:smile+hold=dev+show | #beep
.@Tested ins dev p4 d1.7 crash | - | box:30 days~white~330 ; #tick
.@twenty-six cu you | you:grin+pointup | big:26/30~green ; #right
6 two m,you y8 | m:sus+cross, you:smile+drop | list:Internships  ✗~What you did  ✓ ; #wrong ; #right@did
7 ins cvL p2 d1.1 | - | !sL ; #wrong ; pop:52~yellow~1010~200
.@Eighty-four ins cvR p2 d1.1 crash | - | !sR ; #right ; pop:84~green~1010~200
8 cu m push | m:sad+beg | #wah
9 ins grave p12 d1.4 crash | m:cry+droop, you:closed+pray | !grave ; #church ; box:Here lies "Assisted"~white~330
.@bullet two m,you | m:cry+eyes, you:cringe+giveL | #thud
`,
};
D2.D03 = {
  mood: 'court', title: 'WHAT YOUR CV\n*REALLY MEANS*', end: { mode: 'cv', who: 'a,b', arm: ['thumbs', 'cheer'] }, music: 'waltz*.9', foot: false, vfx: { n: 'hall' },
  cast: { a: ['s6 h:bun/black t:robe/wine/cream lash', -.6, .3, 24, { base: 'sit', seat: .46, to: 'b', arm: 'read' }], b: ['s2 h:curtain/brown t:robe/navy/cream g', .6, .3, -24, { base: 'sit', seat: .46, to: 'a', arm: 'read' }] },
  set(s) {
    s.add(PR.floor(12, 14, '#5b3a28'), PR.wall(12, 9, '#6e5a48', 0, -6), ...[-3.2, 0, 3.2].map((x, i) => G(texq(1.5, 4.2, (g, w, h) => { const cs = [['#c8202f', '#e3a12e', '#2f5bff'], ['#2f7d3e', '#e3a12e', '#6a3fa0'], ['#2f5bff', '#c8202f', '#7cc4a4']][i]; g.fillStyle = '#1b1626'; g.fillRect(0, 0, w, h); for (let a = 0; a < 4; a++) for (let b = 0; b < 10; b++) { g.fillStyle = cs[(a * 2 + b) % 3]; g.beginPath(); g.moveTo(w * (a + .5) / 4, h * (b + .06) / 10); g.lineTo(w * (a + .94) / 4, h * (b + .5) / 10); g.lineTo(w * (a + .5) / 4, h * (b + .94) / 10); g.lineTo(w * (a + .06) / 4, h * (b + .5) / 10); g.fill(); } }, 0, 0, 0, 0, { glow: 1, res: 200 })).at(x, 4.2, -5.9)), ...[-2.1, 2.1].map(x => C(.22, .28, 8, '#83705c', x, 0, -4.6, 8)), ...[-1, 1].map(q => PR.pend(q * 1.5, 3.7, -1.6, { c: '#d9a92f', r: .3, len: 3 }))); for (let j = 0; j < 3; j++) s.add(R(8, .07, .45, '#7a4a30', 0, .74, .85 - j * 1.4, .02), B(8, .7, .06, '#5f3824', 0, 0, .72 - j * 1.4), B(8, .06, .35, '#6b4028', 0, .4, .25 - j * 1.4)); s.add(R(8, .18, .56, '#54311f', 0, 0, .98, .02)); PR.crowd(s, 2, { x0: -3, x1: 3, z0: -1.15, dz: -1.4, dy: 0, n: 5, sit: .46, seed: 91, act: 'write', pal: ['wine', 'navy', 'forest', 'char'] }, randSpec); s.add(...[-1.6, 1.6].map(x => G(C(.02, .03, .22, '#d9a92f', x, .8, .85, 6), C(.018, .018, .12, '#fff6e0', x, 1.02, .85, 6), S(.03, '#ffd23f!', x, 1.18, .85, 0))));
    const vg = s.prop('vg', G()); const mk = (o, x) => { o.at(x, 1.75, .6); s.add(o); return o; }; const ch = s.prop('chairs', mk(G(...N(4, i => PR.chair(0, 0, { c: '#c8643c' }).at(0, i * .16, 0).sc(.8))), -.05)); const chk = s.prop('chick', mk(G(C(.24, .18, .34, '#c8202f', 0, 0, 0, 10), sign("CLUCK'S", .34, .14, { d: 0, bg: '#fff', c: '#c8202f' }, 0, .18, .23), ...N(6, i => G(S(.07, '#d98a3a', 0, .1, 0, 1), C(.02, .02, .12, '#f4f1ec', 0, 0, 0, 5)).at(cos(i) * .1, .34, sin(i) * .08).rz(cos(i) * .4))), -.05)); const nug = s.prop('nug', mk(G(PR.plate(.34), ...N(9, i => R(.1, .06, .08, '#d99a4a', -.18 + (i % 3) * .18, .03 + .0, -.14 + Math.floor(i / 3) * .14, .03).ry(i))), -.05)); [ch, chk, nug].forEach(o => o.rx(.15)); const sc = (n, t) => sign(t, 1.7, .5, { bg: '#f3e3bd', c: '#3b2418', font: 'Serif', b: .05, bc: '#a9834a', d: .03 }, 0, 2.55, .5); const S1 = ['Spearheaded cross-functional logistics', 'Managed high-value client relationships', 'Leveraged data-driven insights to optimise nutrition'].map((t, i) => { const m = sc(i, t); s.add(m); return m; }); s.cams.wide = { eye: [0, 2.1, 6.2], look: [0, 1.55, -.3], fov: 42 };
    return (t, c) => { [['s1', S1[0]], ['s2', S1[1]], ['s3', S1[2]]].forEach(([q, m], i) => { const nx = ['s2', 's3', 'plain'][i]; m.visible = c.on(q) && !c.on(nx); m.scale.setScalar(Math.max(.01, back(c.cue(q) / .3))); m.rotation.z = .03 * sin(t * 2); }); [['o1', ch, 's2'], ['o2', chk, 's3'], ['o3', nug, 'plain']].forEach(([q, m, nx]) => { m.visible = c.on(q) && !c.on(nx); m.scale.setScalar(Math.max(.01, back(c.cue(q) / .25)) * (q === 'o1' ? .7 : 1)); m.rotation.y = t * 1.2; }); };
  },
  shots: `
1 wide push | a:smile+read, b:smile+read | #paper
.@back cu b | b:sus+read | #tick
.@mean cu a | a:smug+read+look>cam | pop:...and mean~yellow~400~130 ; #scratch
2 mcu a push | a:proud+pointup | !s1 ; #spark
.@logistics cu b | b:proud+hips+look>cam
3 ins chairs p4 d1.5 crash | b:blush+facepalm | !o1 ; #clack ; #thud
4 mcu b push | b:proud+pointup, a:smile | !s2 ; #spark
.@client cu a | a:proud+hips+look>cam
5 ins chick p4 d1.7 crash | a:blush+scratch | !o2 ; #quack ; #thud
6 mcu a push | a:laugh+pointup | !s3 ; #spark
.@optimise cu b | b:nerv+tie | #heart
7 ins nug p14 d1.6 crash | b:cry+facepalm | !o3 ; #count ; #thud
8 two a,b push | a:laugh+clap, b:laugh+droop | !plain ; #tick
.@What cu a | a:smile+count | list:What you did~How big~What changed ; #tick ; #tick@how ; #tick@what#2
9 cu b push | b:grin+talk1 | cnt:0~200~served a shift~.7 ; #count
.@halved mcu b | b:grin+pointup | pop:queue ÷ 2~green~380~150 ; #ding
10 cu a | a:wow+rest | #spark
11 two a,b | a:happy+clap, b:happy+cheer | pop:Plain beats fancy~yellow~420~120 ; #right
`,
};
D2.D04 = {
  mood: 'pastel', title: '4 STARS\nFOR *EXCEL*', end: { mode: 'cv', who: 'you,m', arm: ['shrug', 'proud'].slice(0, 1).concat('hips') }, music: 'lofi', foot: false,
  cast: { m: ['s4 h:quiff/dark t:shirt/pink l:navy scarf:purple/yellow', -.65, .25, 22, { base: 'sit', seat: .46, to: 'you', arm: 'desk', x: 'proud' }], you: ['s1 h:bob/chest t:hoodie/forest l:char g', .65, .25, -22, { base: 'sit', seat: .46, to: 'm', arm: 'desk' }] },
  set(s) {
    s.add(PR.room(9, 6, 5, { f: '#c9b8d8', w1: '#f3dfe6', skirt: '#d9b8c6' }), ...N(5, i => PR.shelf(-3.4 + i * 1.7, -2.75, { w: 1.6, h: 3.6, n: 7, seed: i + 2, c: '#b98a5a' })), PR.table(2.6, .8, .74, '#f4e6d0', { z: .8 }), R(1.0, 2.6, .5, '#7cc4a4', -1.75, 0, -.4, .2), R(1.0, 2.6, .5, '#7cc4a4', 1.75, 0, -.4, .2), PR.pend(0, 3.3, .3, { c: '#e58aa8', r: .4 }), sign('SHHH', .8, .3, { bg: '#fff', c: '#6a3fa0' }, 0, 3.95, -2.55)); const flash = s.prop('flash', G(B(.95, 1.25, .04, '#ff8fc0', 0, -.625, 0), texq(.9, 1.2, (g, w, h, t) => { const q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#ff8fc0'); q.addColorStop(.5, '#ffd23f'); q.addColorStop(1, '#6fe3ff'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.beginPath(); g.arc(w * .26, h * .19, w * .17, 0, TAU); g.fill(); g.fillStyle = '#c98e66'; rr(g, w * .17, h * .13, w * .18, h * .14, 12); g.fill(); g.fillStyle = '#1c1717'; rr(g, w * .16, h * .1, w * .2, h * .06, 10); g.fill(); g.fillStyle = '#1b1626'; g.fillRect(w * .2, h * .19, w * .03, h * .025); g.fillRect(w * .29, h * .19, w * .03, h * .025); const cs = ['#6a3fa0', '#e0383e', '#2f9d55', '#2f5bff']; let a0 = -.5; [.5, .25, .15, .1].forEach((v, i) => { g.fillStyle = cs[i]; g.beginPath(); g.moveTo(w * .7, h * .22); g.arc(w * .7, h * .22, w * .18, a0, a0 + v * TAU); g.fill(); a0 += v * TAU; }); block(g, 'my personality', w * .5, h * .37, w * .42, h * .06, { font: 'Comic' }); block(g, 'EXCEL', w * .06, h * .5, w * .34, h * .11, { font: 'Bang', al: 'left' }); const n = s.cue('stars', t) >= 0 ? 4 : 4; for (let i = 0; i < 5; i++) { g.fillStyle = i < n ? '#ffb300' : 'rgba(255,255,255,.7)'; g.font = `${h * .11}px DejaVu Sans`; g.textAlign = 'center'; g.fillText('\u2605', w * (.46 + i * .115), h * .595); } block(g, 'Confidence', w * .06, h * .68, w * .6, h * .1, { font: 'Script', al: 'left' }); g.fillStyle = '#6a3fa0'; rr(g, w * .06, h * .8, w * .88, h * .06, 12); g.fill(); }, 0, 0, .025, 0, { res: 620 }))).at(-.85, 2.15, .55).ry(.22); const plain = cvCard('J. OKORO', ['Served 200 people a shift', 'Cut queue time by half', 'Right on 26 of 30 days', 'Raised £1,840'], .85, 2.15, .55, -.22, { c: '#1b1626' })(s, 'sR', 88); s.prop('plain', plain); const star = s.prop('star', poly(N(10, i => [sin(i / 10 * TAU) * (i % 2 ? .12 : .28), cos(i / 10 * TAU) * (i % 2 ? .12 : .28)]), .08, '#ffb300')).at(-.65, 2.45, .5); s.cams.wide = { eye: [0, 2.0, 6.0], look: [0, 1.5, -.2], fov: 42 };
    return (t, c) => { flash.visible = c.on('L'); flash.scale.setScalar(Math.max(.01, back(c.cue('L') / .3))); flash.rotation.z = .03 * sin(t * 4); plain.visible = c.on('R'); plain.scale.setScalar(Math.max(.01, back(c.cue('R') / .3))); star.visible = c.on('stars') && !c.on('nostars'); star.rotation.y = t * 3; };
  },
  shots: `
1 wide push | m:proud+presentL, you:sus | !L@+.4 ; #spark@+.4
.@photo ins flash p2 d1.12 crash | - | #cards ; #drop@pie ; #squeak
.@four cu m | m:smug+pointup | !stars ; pop:★★★★☆~yellow~380~130 ; #slot
2 cu you push | you:sus+think | #tick
3 cu m crash | m:proud+heart | pop:Me.~yellow~380~220 ; #badum
4 cu you | you:flat+talk1 | #tick
5 xcu m push | m:closed+pinch | #church ; bub:m~...one day.
6 ins flash p2 d1.05 | - | !nostars ; list:2 pages~3 colours~1 skill ; #tick ; #tick@three ; #tick@one
.@Confidence cu m | m:star+cheer | pop:Confidence~pink~380~150 ; #cheer:.6
7 mcu you | you:neutral+shrug | !R ; #paper
.@Every ins plain p2 d1.1 | - | #scrib
.@boring cu you | you:bored+chin | pop:(boring)~white~400~130 ; #snore
8 ins plain p2 d1.05 crash | - | !sR ; #right ; pop:88~green~1010~220
9 cu m push | m:grin+rub | #riser
10 cu you | you:cringe+tie | pop:4~red~380~260 ; #thud
.@hundred cu m crash shake | m:shock+headhold | pop:4 / 100~red~380~200 ; #wrong ; #slide
11 two m,you | m:cry+droop, you:smile+cross | pop:Boring gets read~yellow~420~120 ; #ding
`,
};
export default D2;
