import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const max0 = x => Math.max(0, x);
const loo = (x, z, ry = 0) => G(C(.2, .15, .36, '#ffffff', 0, 0, .05, 14), C(.24, .22, .07, '#f4f6fa', 0, .36, .07, 16), R(.44, .42, .18, '#ffffff', 0, .4, -.22, .04), C(.03, .03, .03, '#c9ccd4', 0, .82, -.22, 8)).at(x, 0, z).ry(ry);
D2.Z01 = {
  mood: 'warm', title: '"MY SON\'S\n*A QUANT*"', end: { mode: 'oa', who: 'you,mum', arm: ['headhold', 'clap'] }, stk: { per: .8 }, music: 'bossa*1.05', vfx: { a: 'none', c: 'phone' },
  cast: { mum: ['s5 h:bun/black t:dress/gold/red lash ear:gold lips:red', -.65, .35, 40, { to: 'a' }], a: ['s5 h:bob/black t:dress/teal/gold lash g ear:gold', .7, .35, -40, { to: 'mum' }], b: ['s4 h:curly/ginger t:dress/purple/gold lash ear:gold lips:red', 20.7, .4, -35, { to: 'cam' }], c: ['s2 h:long/chest t:sweater/navy/white hat:beanie/red lash scarf:red', 40, .5, 0, { to: 'cam' }], you: ['s5 h:mop/black t:hoodie/grey l:navy', 60, .2, 0, { to: 'cam', seat: .46, base: 'sit' }] },
  set(s) {
    s.add(PR.room(8, 6, 4, { f: '#c98a5a', w1: '#f4d8a0', skirt: '#a5683a' }), R(3.6, .9, .6, '#a5483a', 0, 0, -2.3, .03), B(3.7, .06, .7, '#f4ead8', 0, .9, -2.3), ...N(3, i => G(C(.17, .15, .22, ['#c9ccd4', '#e0383e', '#2f7f86'][i], 0, 0, 0, 14), C(.18, .18, .03, '#8a8d96', 0, .22, 0, 14)).at(-1 + i * .9, .96, -2.3)), stkLogo(1.2, 0, 2.9, -2.95, 0, { bg: '#2f5bff' })); const sm = PR.puff(8, .3, '#ffffff', { sc: .12, up: 1, op: .5 }).at(-.1, 1.3, -2.3); s.add(sm); s.add(PR.room(8, 6, 4, { f: '#7a4a5a', w1: '#c8a0c8', skirt: '#5a3048' }).at(20, 0, 0), PR.sofa(20, -1.6, { w: 2.2, c: '#5a3a8a' }), PR.pic((g, w, h) => { g.fillStyle = '#ffe08a'; g.fillRect(0, 0, w, h); block(g, 'BANK', w * .1, h * .3, w * .8, h * .4, { font: 'Serif', c: '#1f9d55' }); }, 1.0, .8, 20, 3.0, -2.95)); const cash = N(26, i => { const m = R(.3, .09, .16, ['#3fae5a', '#4fc06a'][i % 2], 0, 0, 0, .01); m.at(19.1 + (i % 5) * .32, Math.floor(i / 5) * .09, -.5 + (i % 2) * .05); s.add(m); return m; }); const bk = s.prop('bk', G(...N(4, i => pillar(-.45 + i * .3, 0, .75, '#f4f1ec', .05)), poly([[-.7, 0], [.7, 0], [0, .35]], .5, '#e0dccf', 0, .75, 0), B(1.4, .08, .5, '#e0dccf'), sign('HIS BANK', .8, .16, { bg: '#1f9d55', c: '#fff', font: 'InterX', d: .02 }, 0, .72, .27))).at(19.4, 1.9, .2); s.add(bk);
    s.add(PR.floor(20, 12, '#8abf6a').at(40, 0, 0), G(R(2.6, 2.6, 1, '#d8d0c0', 0, 0, 0, .03), ...N(5, i => B(.32, .35, 1.02, '#d8d0c0', -1.1 + i * .55, 2.6, 0)), ...[-1, 1].map(q => G(C(.55, .6, 3.6, '#cfc6b4', 0, 0, 0, 12), C(0, .7, 1.4, '#4a5a9a', 0, 3.6, 0, 12)).at(q * 1.6, 0, 0)), R(.8, 1.4, 1.05, '#5a3a24', 0, 0, .02, .1), stkLogo(1.1, 0, 2.2, .52, 0, { bg: '#2f5bff' })).at(40, 0, -5), B(12, .02, 1.3, '#4a9ad0', 40, .005, -3.2), flag('FRANCE', '#e0383e', .8, .45, 2.6).at(38.7, 0, -1.6), PR.cloud(38, 5.6, -11, 1.2)); const cr = s.prop('cr', G(C(.24, .22, .14, '#ffcf4a', 0, 0, 0, 14, { ds: true }), ...N(7, i => C(0, .05, .12, '#ffcf4a', cos(i * TAU / 7) * .22, .13, sin(i * TAU / 7) * .22, 5)))); s.add(cr); s.add(PR.room(7, 6, 3.8, { f: '#5a6a8a', w1: '#7a8ab0', skirt: '#3a4668' }).at(60, 0, 0), PR.desk(60, .75, { w: 1.5, c: '#8a5a34' }), PR.win(61.4, 1.5, -2.92, 0, { w: 1.1, h: 1.2 }), stkPoster('QUESTION 1\nOF 80', .9, 1.1, 58.6, 2.8, -2.92)); s.add(PR.laptop('oa', 60, .74, .8, PI, { w: .5 })); const nt = N(11, i => { const m = sign(['Nice moat?', 'How big is the moat?', 'MOAT??', 'Any vacancies in the castle?'][i % 4], .85, .24, { bg: '#ffffff', c: '#1b1626', font: 'InterB', d: .02 }); s.add(m); return m; }); s.prop('hat_', G(C(.55, .55, .03, '#ff8fc0', 0, 0, 0, 20), C(.24, .27, .2, '#ff8fc0', 0, .02, 0, 16), C(.275, .275, .06, '#ffffff', 0, .04, 0, 16), ...N(4, i => S(.07, ['#e0383e', '#ffd23f'][i % 2], .22 + (i % 2) * .08, .12 + i * .03, .12 - i * .06, 1)))); const ht = s.p.hat_; s.add(ht); s.mark('mm', 60.95, .45, -40); s.mark('a2', 20.65, .4, -30); s.cam('k2', [20.1, 1.75, 5.6], [20.1, 1.6, 0], 42); s.cam('fr', [40, 1.75, 6.2], [40, 1.9, 0], 42); s.cam('yo', [60.2, 1.75, 5.2], [60.2, 1.55, 0], 42); s.mark('off', 9, -6, 0); s.cams.wide = { eye: [0, 1.75, 5.6], look: [0, 1.5, 0], fov: 42 };
    return (t, c) => { sm.run(t); cash.forEach((m, i) => m.visible = c.on('cash') && c.cue('cash') > i * .03); bk.visible = c.on('bank'); bk.position.y = 1.9 + .05 * sin(t * 3); const q = c.cue('crown'); cr.visible = q >= 0 && !c.on('yo'); cr.position.set(40, 2.05 + 1.2 * (1 - eo(max0(q) / .4)), .5); nt.forEach((m, i) => { const w = c.cue('moat') - i * .09; m.visible = c.on('moat') && w > 0 && !c.on('nomoat'); m.position.set(59.3 + (i * .61 % 1.8), 2.05 + (i % 6) * .28, .1 + (i % 3) * .2); m.scale.setScalar(back(cl(w / .2))); }); const h = c.on('hat'); ht.visible = h; if (h) { const n = wpos(s.P.mum.neck); ht.position.set(n.x, n.y + .5, n.z); } };
  },
  shots: `
1 cu mum crash | mum:proud+heart | #fanfare
.@quant wide | mum:proud+present, a:shock | #ding
2 cu a crash | a:sus+tilt | #scratch
3 cu mum | mum:smug+fingers | #count ; #ding@bank
4 wide crash | mum:wave, a:wow+phone2 | #ring
5 cam k2 crash | a:at>a2+star+phone2, b:rest+at>30/-9 | !cash ; #cash ; #coin ; box:Lunchtime~white~330
.@All cu a crash | a:star+bothup | #cash
6 cam k2 | a:happy+phone2 | #ring ; box:Dinner~white~330
7 cam k2 crash | b:at>20.7/.4/-35+proud+present, a:at>9/-9 | !bank ; #boom
.@owns cu b crash | b:star+hug | #cash
8 cam fr crash | b:at>9/-9, c:wow+phone2 | #ring ; box:Sunday~white~330
9 cu c crash | c:wow+phone2 | !crown@count ; #sting@count
.@castle cam fr crash | c:love+present | #fanfare
10 cam yo crash | you:tired+type | !yo ; #type ; #tick
.@And cam yo crash | you:shock+headhold | !moat ; #msg ; #msg ; #count
11 cu you crash | you:cry+pray | !nomoat ; #heart
12 cam yo crash | mum:at>mm+smile+talk, you:cringe | #tick
.@bought cu mum crash | mum:proud+salute | !hat ; #fanfare ; #sting
`.replace('b:rest+at>30/-9', 'b:at>30/-9'),
};
D2.Z01.vfx = { c: 'phone' };
D2.Z02 = {
  mood: 'office', title: '"JUST WALK IN\n*AND ASK*"', end: { mode: 'oa', who: 'you,dad', arm: ['facepalm', 'thumbs'] }, stk: { per: .8 }, music: 'quirky*1.05',
  cast: { dad: ['s2 h:side/grey t:suit/brown/yellow/green l:brown f:black mo:grey w:1.1', -.35, .75, 25, { to: 'rec' }], you: ['s2 h:curtain/brown t:sweater/navy/white l:grey', -1.15, .3, 40, { to: 'dad' }], rec: ['s6 h:long/black t:suit/royal/white l:royal lash headset ear:gold lips:red', .75, -1.0, -20, { to: 'dad' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#d8dce4'), PR.wall(12, 5.2, '#f0f2f6', 0, -3), sign('MORGAN STANLEY', 3.0, .5, { bg: '#ffffff', c: '#1b2a4a', font: 'Serif' }, 0, 4.1, -2.9), stkLogo(1.3, 0, 3.4, -2.9, 0, { bg: '#2f5bff' }), R(2.2, 1.05, .55, '#24346b', .85, 0, -.3, .04), B(2.3, .05, .65, '#ffffff', .85, 1.05, -.3)); const pl = s.prop('pl', PR.plant(-1.35, .95, { h: 1.35 })); s.add(pl); const mon = s.prop('mon', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); if (c.on('four')) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); block(g, '4 / 80', w * .1, h * .15, w * .8, h * .5, { font: 'InterX', c: '#e0383e' }); block(g, 'Thank you for your interest', w * .08, h * .72, w * .84, h * .16, { font: 'InterB', c: '#474d6e' }); } else U.screen(g, w, h, 'oa', c.on('test') ? c.cue('test') : 0, { per: .7, wrong: 1, nohead: 1 }); }, .1, 2.05, .2, 0, { w: 1.7, h: 1.15, stand: 0 })); s.add(mon); s.add(PR.floor(6, 5, '#5a5f6e').at(20, 0, 0), PR.wall(6, 4.4, '#8a90a0', 20, -1.6), R(2.3, 2.6, .12, '#c9ccd4', 20, 0, -1.5, .02), Q(2.0, 2.4, '#fff3d0!', 20, 1.25, -1.42), PR.digi(t => ['1', '2', '3', '4', '5'][Math.floor(t * 2) % 5], .5, .4, 20, 3.0, -1.5, 0, {}), stkLogo(1.0, 20, 3.55, -1.5, 0, { bg: '#2f5bff' })); const mg = N(11, i => s.extra(['s2 h:side/brown', 's5 h:buzz/black', 's1 h:bob/blond', 's7 h:afro/black', 's4 h:slick/black', 's3 h:parted/grey'][i % 6] + ' t:suit/' + ['char', 'navy', 'slate'][i % 3] + '/white/' + ['red', 'sky', 'gold'][i % 3] + ' l:char', 19.2 + (i % 4) * .52 + (Math.floor(i / 4) % 2) * .15, .35 - Math.floor(i / 4) * .55, 0, { act: i % 2 ? 'blink' : 'nod' })); s.mark('dk', 1.0, -1.05, 10); s.mark('ot', 1.95, -1.1, -40); s.cam('lift', [20, 1.75, 5.2], [20, 1.6, 0], 42); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; mon.visible = vis(c, 'mon', 'nomon'); pl.rotation.z = vis(c, 'shake', 'noshake') ? .08 * sin(t * 16) : 0; };
  },
  shots: `
1 cu dad push | dad:proud+tie, you:cringe | #tick
.@shoes wide crash | dad:proud+dust, you:facepalm | #sting ; pop:GOOD SHOES~yellow~200~170
2 cu dad | dad:smug+pinch | #ding ; #ding@Ask
3 cu you crash | you:cringe+shrug | #scratch
4 cu dad crash | dad:proud+pointup | #badum
5 wide crash | dad:at>-.75/.95/-95+happy+offer, rec:sus+look>dad, you:at>-.1/.1/0+facepalm | !shake ; #door ; #squeak
6 cu dad crash | dad:at>-.35/.75/25+proud+present | !noshake ; #ding
7 cu rec | rec:smile+type | #type
8 cu dad crash | dad:proud+stretch | #splash ; #badum
9 wide | rec:flat+call, you:cringe | #ring
.@They're cam lift crash | - | #lift ; #ding ; #flatline:.4
10 cu dad crash | dad:focus+dust | #tick
11 wide crash | dad:at>dk+focus+type, rec:at>ot+shock, you:headhold | !mon ; !test ; #type ; #clock
.@four ins mon d1.1 crash | dad:sad, rec:cringe | !mon ; !four ; #wrong ; #wah
12 cu dad push | dad:sad+rub | !nomon ; #heart
.@tall wide crash | dad:proud+stretch, rec:flat, you:love+heart | #badum
`,
};
D2.Z03 = {
  mood: 'office', title: '"TAKE YOUR TIME."\n*HE DIDN\'T MEAN IT.*', end: { mode: 'hire', who: 'you,int', arm: ['talk', 'beg'].map((x, i) => i ? 'thumbs' : 'present') }, stk: { q: 'Think out loud.' }, music: 'tense*.9',
  cast: { int: ['s1 h:side/brown t:suit/slate/white/red l:slate g', .75, -.25, -40, { to: 'you', seat: .5, base: 'sit' }], you: ['s6 h:pigtails/black t:shirt/coral/white l:navy lash'.replace('coral', 'orange'), -.75, .35, 45, { to: 'int', seat: .5, base: 'sit' }] },
  set(s) {
    s.add(PR.room(9, 7, 4, { f: '#6a7a6a', w1: '#e0e8d8', skirt: '#5a6a5a' }), PR.win(1.5, 1.5, -3.4, 0, { w: 1.3, h: 1.3 }), stkLogo(1.3, -.5, 3.2, -3.4, 0, { bg: '#2f5bff' }), PR.table(1.3, .8, .74, '#a5744a', { x: .1, z: .35 }), PR.chair(.8, -.35, { c: '#3a3d48', ry: -.6 }), PR.chair(-.85, .3, { c: '#3a3d48', ry: .7 })); const tri = s.prop('tri', G(R(1.3, 1.0, .03, '#fffdf4', 0, -.5, 0, .02), texq(1.18, .9, (g, w, h) => { g.strokeStyle = '#1b1626'; g.lineWidth = w * .012; g.beginPath(); g.moveTo(w * .12, h * .85); g.lineTo(w * .88, h * .85); g.lineTo(w * .3, h * .15); g.closePath(); g.stroke(); const c = s.ctl(s.now || 0); if (c.on('split')) { g.strokeStyle = '#2f5bff'; g.setLineDash([12, 8]); g.beginPath(); g.moveTo(w * .3, h * .15); g.lineTo(w * .3, h * .85); g.stroke(); g.setLineDash([]); } block(g, '?', w * .14, h * .68, w * .12, h * .15, { font: 'Marker', c: '#e0383e' }); }, 0, 0, .02, 0, { dyn: 1 }))).at(-.1, 2.2, -.6); s.add(tri); const pot = G(C(.17, .13, .26, '#c86a3a', 0, 0, 0, 12), C(.02, .025, 1.6, '#3f8a3a', 0, .2, 0, 6)).at(1.75, 0, -1.4); s.add(pot); const lv = N(12, i => { const a = i * 2.2; const m = S(.15, i % 2 ? '#5fb04a' : '#4a9a3f', 1.75 + cos(a) * .22, .55 + i * .12, -1.4 + sin(a) * .2, 1); m.sc(1.3, .5, .9); s.add(m); return m; }); const bis = s.prop('bis', G(C(.12, .12, .04, '#d9a35a', 0, 0, 0, 14).rx(PI / 2), ...N(5, i => S(.014, '#8a5a2a', cos(i * 1.25) * .06, sin(i * 1.25) * .06, .045, 0))), [0, .06, .08, 0, 0, 0]).at(0, -6, 0); const bb = G(...N(7, i => S(.03 + (i % 2) * .01, '#8a8d96', -.09 + i * .03, -.09 - .02 * (3 - abs(i - 3)), .04, 0))); bis.add(bb); const beard = G(R(.44, .3, .16, '#6b4a30', 0, -.42, .16, .05), R(.34, .5, .14, '#6b4a30', 0, -.8, .16, .06), R(.2, .4, .12, '#6b4a30', 0, -1.1, .16, .05)); let att = 0; const ck = s.prop('ck', PR.digi(t => { const c = s.ctl(t); return c.on('m1') ? '1:00' : c.on('t30') ? '0:30' : c.on('t10') ? '0:10' : c.on('t5') ? '0:05' : '0:00'; }, 1.0, .42, .4, 2.75, -1.6, 0, {})); s.add(ck); const cob = G(...N(6, i => rod([0, 0, 0], [cos(i * .31) * .5, -sin(i * .31) * .5, 0], .006, '#ffffff')), ...N(3, j => tube(N(6, i => [cos(i * .31) * (.15 + j * .15), -sin(i * .31) * (.15 + j * .15), 0]), .005, '#ffffff'))).at(.3, 3.9, -3.3); s.add(cob); cob.scale.setScalar(1.8); s.cams.wide = { eye: [.05, 1.8, 5.7], look: [.05, 1.5, -.4], fov: 42 };
    return (t, c) => { s.now = t; const P = s.P.int; if (P && P.head && !att) { P.head.add(beard); beard.position.set(0, -.03, .06); att = 1; } const q = c.cue('m1'); beard.visible = q >= 0; beard.scale.set(1, .2 + .8 * eo(max0(q) / 1.2), 1); bb.visible = c.on('bbd'); cob.visible = q >= 0; tri.visible = vis(c, 'tri', 'notri'); const n = c.on('m1') ? 12 : c.on('t30') ? 8 : 5; lv.forEach((m, i) => { m.visible = i < n; }); };
  },
  shots: `
1 cu int push | int:smile+pinch | #tick
.@Take wide crash | int:happy+give, you:smile | !tri ; #ding
2 cu you crash | you:think+chin | #clock
3 wide crash | you:think+chin, int:flat+cross | !t5 ; #tick ; !t10@Ten ; #tick@Ten
.@biscuit cu int crash | int:sus+show+hold=bis | #squeak
4 wide crash | you:closed+chin, int:tired+eat+hold=bis | !t30 ; #clock ; #pop@leaf
5 cu you push | you:closed+think | #flatline:.4
.@You're#2 cu you crash | you:evil+rub | #heart
.@doesn't cu int | int:sad+droop | #wind
6 wide crash | int:tired+rest, you:think+chin | !m1 ; #boom ; #slidedown
.@beard cu int crash | int:tired+show+hold=bis | !bbd@beard,#2 ; #sting
7 cu int crash | int:cry+pray | #heart ; #wind
8 cu you crash | you:shock+gasp | #ding
.@Think wide crash | you:smile+present, int:wow | #tick ; pop:OUT LOUD~green~200~180
9 cu you | you:talk+smile | !split@splitting ; #ding@splitting
10 cu int crash | int:cry+bothup | #fanfare ; #cheer
11 ins tri d1.1 | you:pointL+smile, int:happy+nodding | #tick
.@head cu you | you:smile+pointup | #ding
`.replace(' ; #slidedown', ' ; #slide').replace('you:talk+smile', 'you:smile+talk'),
};
D2.Z04 = {
  mood: 'nightin', title: 'THE GROUP CHAT\n*GOES QUIET*', end: { mode: 'seq', who: 'a,b', arm: ['selfie', 'type'] }, music: 'lofi*1.1', look: { key: [1.3, 1.2, 1.1], sky: [.6, .6, .72] },
  cast: { a: ['s3 h:long/black t:pj/purple/white l:purple lash bare', 0, .35, 0, { to: 'cam' }], b: ['s1 h:crop/ginger t:hoodie/slate l:navy', 20, .45, 90, { to: 'none' }], c: ['s4 h:bun/brown t:sweater/mint l:navy lash g', 40, -.05, 0, { to: 'cam', seat: .46, base: 'sit' }], d: ['s7 h:afro/black t:tee/orange l:navy lash', 60, .4, 0, { to: 'cam' }] },
  set(s) {
    const rm = (x, w, f) => PR.room(6, 5.5, 3.8, { f, w1: w, skirt: '#f4f1ec' }).at(x, 0, 0); s.add(rm(0, '#6a4a9a', '#8a6a5a'), rm(20, '#4a6a8a', '#a5603a'), rm(40, '#3f7a6a', '#8a6a4a'), rm(60, '#a5603a', '#5a4a6a')); s.add(stkPoster('OFFER\nWALL', .9, 1.1, -1.2, 2.8, -2.7), PR.lampF ? PR.lampF(1.6, -1.6) : null, PR.sofa(20.1, -1.5, { w: 2, c: '#3a4a6a' }), stkLogo(1.1, 20, 2.7, -2.7, 0, { bg: '#2f5bff' }), PR.desk(40, .6, { w: 1.5, c: '#c98a5a' }), stkLogo(1.1, 41.2, 2.9, -2.7, 0, { bg: '#2f5bff' }), PR.shelf(61.5, -2.4, { w: 1.2, h: 2.2, n: 4 }), stkLogo(1.1, 59.4, 2.8, -2.7, 0, { bg: '#2f5bff' })); const lg = s.prop('lg', scrn(s, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); rr(g, w * .05, h * .1, w * .9, h * .2, 20); g.fillStyle = '#eef0fa'; g.fill(); block(g, 'is it too late to be a vet', w * .08, h * .12, w * .84, h * .16, { font: 'InterB', c: '#1b1626' });['vet school age limit', 'vet but only small ones', 'how big is a cow'].forEach((q, i) => block(g, q, w * .08, h * (.4 + i * .18), w * .7, h * .13, { font: 'InterM', c: '#2f5bff', al: 'left' })); }, 40, 2.05, .2, 0, { w: 1.7, h: 1.05 })); s.add(lg); const chat = s.prop('chat', PR.phone('oa', 0, 0, 0, { h: .01 })); s.add(chat); chat.visible = false; const big = s.prop('big', G(R(1.35, 2.0, .06, '#15161d', 0, 0, 0, .1), texq(1.22, 1.84, (g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#e8edf8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f5bff'; g.fillRect(0, 0, w, h * .1); block(g, 'offer watch  (4)', w * .06, h * .015, w * .7, h * .07, { font: 'InterX', c: '#fff' }); const L = [['guys', 'g1a', 0], ['Guys... I got the OFFER', 'g2a', 0], ['Yes! So happy for you!', 'g3a', 1], ["Knew you'd do it!", 'g4a', 2], ['What did you DO, though?', 'g5a', 3]]; let y = h * .14; L.forEach(q => { if (!c.on(q[1])) return; rr(g, w * .06, y, w * .82, h * .13, 16); g.fillStyle = ['#ffffff', '#d8f5e2', '#ffeecb', '#e2dcff'][q[2]]; g.fill(); block(g, q[0], w * .1, y + h * .025, w * .74, h * .08, { font: 'InterB', c: '#1b1626', al: 'left' }); y += h * .16; }); }, 0, 1.0, .035, 0, { dyn: 1, res: 420 }))); s.add(big); s.prop('ph', PR.phone('seq', 0, 0, 0, { h: .28, o: { per: .7 } }), [0, -.04, .07, -.4, 0, 0]).at(0, -6, 0); s.prop('ph2', PR.phone('seq', 0, 0, 0, { h: .28, o: { per: .9 } }), [0, -.04, .07, -.4, 0, 0]).at(0, -6, 0); s.add(PR.floor(7, 4, '#dfe6ee').at(80, 0, 0), PR.wall(7, 3.6, '#8fc8d8', 80, -1.4), ...N(5, i => B(.06, 2.4, 1.6, '#2f5bff', 78.5 + i * .75, .15, -.5)), stkLogo(1.8, 80, 3.2, -1.32, 0, { bg: '#2f5bff' })); const Lx = [78.88, 79.63, 80.38, 81.13]; s.add(...Lx.map(x => loo(x, -.55))); Lx.forEach((x, i) => s.mark('l' + 'abcd'[i], x, -.42, 0)); s.cam('r2', [20, 2.1, 4.6], [20, .55, .2], 42); s.cam('r3', [40, 1.75, 5.0], [40, 1.6, 0], 42); s.cam('r4', [60, 1.7, 5.0], [60, 1.5, 0], 42); s.cam('loo', [80, 1.75, 7.0], [80, 1.45, -.3], 42); s.cams.wide = { eye: [0, 1.7, 5.0], look: [0, 1.5, 0], fov: 42 };
    return (t, c) => { s.now = t; big.visible = vis(c, 'big', 'nobig'); const x = c.on('at3') ? 60 : c.on('at2') ? 40 : c.on('at1') ? 20 : 0; big.position.set(x, .85, 1.0); lg.visible = vis(c, 'lg', 'nolg'); };
  }, hold0: { a: 'ph' },
  shots: `
1 wide push | a:nerv+type+hold=ph | box:7:38 p.m.~white~330 ; #type
.@guys ins big d.9 crash | - | !big ; !g1a ; #msg ; #sting
2 cu a crash | a:nerv+look>left+hold=ph | !nobig ; #heart
3 cu a crash | a:cry+selfie+hold=ph | #heart
.@offer ins big d.9 crash | a:happy | !big ; !g1a ; !g2a ; #msg ; #fanfare
4 cam r2 crash | b:shock+phone | !nobig ; !at1 ; #clock ; #tick ; pop:4 SECONDS~white~200~220@Four
5 cu b crash | b:happy+type | #msg ; #ding
6 cam r2 crash | b:at>19.35/.35/90+lieF+dead+droop | #thud ; #wah
7 cam r3 crash | c:happy+type | !at2 ; #msg ; #ding
8 ins lg d1.05 crash | c:cry+type | !lg ; #type ; #badum@vet
9 cam r4 crash | d:think+type+hold=ph2 | !nolg ; !at3 ; #msg
.@though ins big d.9 crash | d:think | !big ; !g3a ; !g4a ; !g5a ; #msg
10 cu d push | d:proud+pinch | !nobig ; #ding ; #fanfare:.5
11 cu a crash | a:proud+fingers | #tick
.@toilet cam loo crash | a:at>lb+sit=.44+smile+type+hold=ph | #splash ; #badum
12 cam loo crash | a:at>la+sit=.44+happy+type, b:at>lb+sit=.44+focus+type, c:at>lc+sit=.44+focus+type, d:at>ld+sit=.44+focus+type | #type ; #splash ; #splash@different
13 cu b | b:happy+clap | #heart
.@Then cam loo push | a:happy+present, b:star+look>a, c:star+look>a, d:happy+thumbs | #ding
`,
};
D2.Z05 = {
  mood: 'office', title: "THERE'S\n*ALWAYS ONE*", end: { mode: 'hire', who: 'e,a', arm: ['give', 'pointup'] }, stk: { q: 'Tell me about a time you worked in a team.' }, music: 'western*.9',
  cast: { a: ['s4 h:slick/black t:shirt/white/red l:navy tie wr beard:black'.replace(' tie', ''), -1.55, .15, 40, { to: 'cam' }], b: ['s1 h:long/blond t:sweater/pink l:grey lash', -.8, -.75, 20, { to: 'cam' }], c: ['s2 h:side/brown t:suit/char/white/navy l:char g', 0, -1.0, 0, { to: 'cam' }], d: ['s7 h:afro/black t:shirt/yellow l:navy', .8, -.75, -20, { to: 'cam' }], e: ['s3 h:bob/ginger t:sweater/green l:navy lash', 1.55, .15, -40, { to: 'cam' }] },
  set(s) {
    s.add(PR.room(11, 7, 4.2, { f: '#a5b0c0', w1: '#f0e4d0', skirt: '#c8a070' }), sign('ASSESSMENT CENTRE', 2.6, .42, { bg: '#24346b', c: '#fff', font: 'InterX' }, 0, 3.6, -3.4), stkLogo(1.3, 0, 3.0, -3.4, 0, { bg: '#2f5bff' }), PR.table(2.3, .9, .74, '#ffffff', { x: 0, z: .1 }), ...N(4, i => R(.26, .01, .34, '#fff8d0', -.75 + i * .5, .74, .1, .005).ry(i * .4))); const hel = s.extra('s2 h:curly/grey t:suit/purple/white l:purple g ear:gold lan:royal/HELEN', 1.6, -1.8, -20, { act: 'write' }); const kid = s.extra('s6 h:mop/black t:hoodie/slate l:navy', 2.35, .45, -60, { act: 'blink' }); const num = N(5, i => { const m = sign(String(i + 1), .55, .6, { bg: '#ffd23f', font: 'Anton' }); m.at([-1.05, -.8, 0, .8, 1.05][i], 2.55, [.3, -.6, -.8, -.6, .3][i]); s.add(m); return m; }); const br = s.prop('br', G(R(.7, .5, .22, '#6b3a1f', 0, -.25, 0, .03), tube([[-.12, .25, 0], [0, .36, 0], [.12, .25, 0]], .02, '#4a2815'), R(.1, .08, .03, '#d9a92f', 0, .05, .12, .01))).at(0, 1.02, .35); s.add(br); const sd = s.prop('sd', G(R(.34, .06, .34, '#e8c998', 0, 0, 0, .03), R(.36, .03, .36, '#5fb04a', 0, .06, 0, .01), R(.34, .06, .34, '#e8c998', 0, .09, 0, .03))).at(0, 1.3, .4); s.add(sd); const tm = PR.digi(t => { const c = s.ctl(t); const q = max0(c.cue('tim')); const k = Math.max(0, 240 - Math.floor(q * 5)); return Math.floor(k / 60) + ':' + String(k % 60).padStart(2, '0'); }, .95, .4, -1.2, 2.95, -1.6, 0, {}); s.add(tm); const nmx = s.prop('nmx', lab(s, c => c.on('hel') ? 'HELEN' : 'SUSAN?', 1.0, .4, 1.6, 2.35, -1.4, 0, { bg: '#ffffff', c: '#c8202f' })); s.add(nmx); s.mark('hh', 1.0, -1.6, 70); s.cam('all', [0, 2.6, 8.3], [0, 1.4, -.6], 42); s.cam('he', [.45, 1.8, 1.5], [1.3, 1.65, -1.75], 40); s.cam('ki', [1.6, 1.7, 4.1], [1.85, 1.45, .3], 40); s.cams.wide = { eye: [0, 2.2, 7.4], look: [0, 1.5, -.5], fov: 42 };
    return (t, c) => { s.now = t; const k = c.on('n5') ? 4 : c.on('n4') ? 3 : c.on('n3') ? 2 : c.on('n2') ? 1 : c.on('n1') ? 0 : -1; num.forEach((m, i) => { const q = c.cue('n' + (i + 1)); m.visible = i === k && q < 1.6 || (k < 0 && c.on('allx')); m.scale.setScalar(back(cl(max0(i === k ? q : c.cue('allx')) / .2))); }); br.visible = c.on('n3') && !c.on('n4'); sd.visible = c.on('snd') && !c.on('n4'); sd.position.y = 1.3 + .05 * sin(t * 4); tm.visible = c.on('tim') && !c.on('n2'); nmx.visible = vis(c, 'nmx', 'nonmx'); };
  },
  shots: `
1 cam all push | a:hips, b:smile+rest, c:rest, d:happy+wave, e:smile+rest | !allx ; #tick
.@You're cu c crash | c:shock+point | #sting
2 cu a crash | a:focus+pointup | !n1 ; #ding
3 cu a crash | a:rage+bothup | !tim ; #whistle ; #clock
.@fifty cam all crash | a:rage+bothup, b:cringe, c:cringe, d:cringe, e:cringe | #whistle
4 cu a push | a:proud+dust | #badum
5 cu b crash | b:smile+hips | !n2 ; #ding
6 cu b | b:smile+pinch | #tick
.@yes cu b crash | b:happy+thumbs | #badum
7 cu c crash | c:proud+hips | !n3 ; #ding
.@briefcase ins br d1.4 crash | c:proud+present | #thud
8 cu c crash | c:nerv+shrug | !snd ; #squeak ; #badum
9 cu d crash | d:happy+wave | !n4 ; #ding
10 cam he crash | d:at>hh+laugh+pointR | #laugh ; !nmx
11 cam he | d:shock | !nmx ; !hel ; #scratch ; #wah
12 cu e crash | e:smile+hips, d:at>.8/-.75/-20 | !nonmx ; !n5 ; #ding
.@quiet cam ki crash | e:smile+look>right+chin | #heart
13 cam ki | e:smile+give | #ding
14 cam he crash | - | #scrib ; #fanfare
`.replace('d:at>hh+laugh+pointR', 'd:at>hh+laugh+point').replace('| - | #scrib', '| d:at>-9/-9 | #scrib'),
};
export default D2;
