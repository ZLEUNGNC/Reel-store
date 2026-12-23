import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {};
D2.A01 = {
  mood: 'court', hook: 'plain', title: 'EMPTY CV.\n*GOT THE JOB.*', end: { mode: 'prob', who: 'leo,int', arm: ['thumbs2', 'clap'] }, music: 'heist',
  cast: { marcus: ['s2 h:slick/brown t:suit/navy/white/red l:navy f:brown', -.62, -.15, 18, { to: 'int' }], leo: ['s5 h:locs/black t:hoodie/yellow l:slate', .55, -.1, -14, { to: 'int' }], int: ['s1 h:bob/ginger t:turtle/forest l:char g:gold lash', 0, 1.25, 180, { to: 'leo', seat: .48, base: 'sit' }] },
  set(s) {
    s.add(PR.room(6, 5, 3.4, { f: '#7a4a35', w1: '#2f5d50', skirt: '#1f4038', tiles: { s: .7, c: '#6a3f2d' } }), PR.win(1.7, 1.15, -2.42, 0, { w: 1.3, h: 1.6, city: 1, f: '#d9a92f' }), PR.pic('J A N E  S T R E E T', 1.7, .34, -.55, 2.55, -2.42, 0, '#d9a92f'), PR.shelf(-2.35, -2.15, { w: 1.1, h: 2.3, seed: 4 }), PR.pend(0, 2.55, .6, { c: '#d9a92f', r: .26 }), PR.plant(2.5, -1.9, { h: 1.2, pot: '#d9a92f' }));
    s.add(PR.table(2.3, 1.0, .76, '#5b3522', { x: 0, z: .62 }), Q(2.0, .8, '#2f7d5a', 0, .772, .62).rx(-PI / 2), PR.swivel(0, 1.3, { c: '#7a2f2f', ry: PI }));
    const cvM = G(PR.paper('cv', { name: 'MARCUS', n: 16 }), PR.paper('cv', { n: 15, seed: 5 }).at(.02, -.01, -.01), PR.paper('cv', { n: 14, seed: 7 }).at(.04, -.02, -.02)); s.prop('cvM', cvM, [0, .12, .06, -.12, 0, 0, 1]); s.prop('cvL', PR.paper('text', { t: 'Leo', max: .14, font: 'Hand' }), [0, .12, .06, -.12, 0, 0, 1]);
    cvM.at(-.62, .79, .5).rx(-PI / 2); s.p.cvL.at(.55, .785, .5).rx(-PI / 2);
    const deck = s.prop('deck', G(R(.16, .09, .22, '#24346b', 0, 0, 0, .01))).at(0, .775, .62); const row = N(10, i => PR.cardP(['9S', 'KC', '4S', '7H', '2C', 'JS', '8C', 'QD', '5S', 'AC'][i], [3, 7].includes(i), { w: .17 }).at(-.82 + i * .182, .78, .42).in(s.scene)); s.prop('row', G(...row)); const nx = s.prop('next', PR.cardP('6H', true, { w: .2 })).at(0, .79, .66); const pound = s.prop('pound', PR.coin(.07, '£1')).at(.3, .79, .75).rx(-PI / 2);
    return (t, c) => { const q = c.cue('deal'); row.forEach((r, i) => { const k = cl((q - i * .045) / .22); r.visible = q > 0; r.position.x = lerp(0, -.82 + i * .182, eo(k)); r.position.y = .785 + .22 * sin(k * PI); r.rotation.set(lerp(PI / 2, -PI / 2, eo(k)), 0, 0); }); deck.visible = c.on('deck'); deck.position.y = .775 + .5 * ei(1 - cl(c.cue('deck') / .16)); const f = c.k('flip', .35); nx.visible = c.on('deck'); nx.position.y = .87 + .28 * sin(f * PI); nx.rotation.set(PI / 2 - f * PI, 0, 0); pound.visible = c.on('pound'); pound.position.y = .79 + .35 * abs(sin(c.cue('pound') * 9)) * Math.exp(-c.cue('pound') * 5); };
  },
  shots: `
1 two marcus,leo push | marcus:proud+hips, leo:neutral, int:sus | tag:marcus~MARCUS^1.3 ; tag:leo~LEO^1.3 ; #whoosh
.@the ins cvL p55 d1.1 crash | - | #paper
.@job cu leo L | leo:grin+shrug | #ding
2 mcu marcus R push | marcus:proud+show+hold=cvM
.@Five ins cvM p10 d1.2 y10 | marcus:show+hold=cvM | list:5 societies~4 internships~1 marathon ; #tick ; #tick@four ; #tick@one
3 cu leo push | leo:smile+show+hold=cvL
.@name ins cvL p8 d1.15 crash | leo:blush+show+hold=cvL | #pop
4 cu int | int:bored, marcus:drop+desk+worry, leo:drop+smile
.@neither mcu int R | int:flat+hold=deck+throwit | #whoosh
.@deck ins deck p38 d2.6 crash | int:drop+rest+smug | !deck ; #thud
5 ins row p52 d1.05 F | int:present+smug | !deal ; #cards ; box:32 cards left~white~330
.@Eight ins row p60 d.9 push | - | box:8 of the 10 were black~white~330 ; #ding
.@if ins next p35 d2.2 | - | box:Red +£1. Black −£1.~yellow~330 ; !pound@pound
.@Want cu int push | int:smug+tilt
6 mcu marcus shake | marcus:cringe+heart | bub:marcus~I was President! ; #boing
7 ins row p62 d1 | leo:think, marcus:sus | cnt:0~24~reds left~.7 ; #count
.@out cu leo | leo:focus+think | cnt:24~42~cards left~.5
.@Yeah mcu leo L push | leo:smug+thumbs | pop:57% red~green~400~170 ; #ding@play ; !flip@play
8 two marcus,leo y14 | marcus:sad+droop+hold=cvM, leo:happy+cheer
.@Leo ots int>leo | leo:grin+talk1, int:happy+clap | #riser
.@Only ins next p38 d1.8 crash | - | !flip ; #cards
`,
};

D2.A02 = {
  mood: 'office', title: 'THE *DRUMMER* BEAT\nTHE MATHS GENIUS', end: { mode: 'oa', who: 'drum,genius', arm: ['drum', 'facepalm'], x: ['laugh', 'cry'] }, music: 'funk',
  cast: { genius: ['s1 h:parted/blond t:vest/wine/white/navy l:char g:square', -.95, .2, 8, { base: 'sit', seat: .46, arm: 'write', to: 'drum' }], drum: ['s4 h:wild/black t:tee/black short l:shorts/red f:white hat:phones/orange', .95, .1, -8, { base: 'sit', seat: .5, arm: 'rest', to: 'genius' }] },
  set(s) {
    s.add(PR.floor(14, 14, '#d9a25f'), PR.wall(14, 6, '#d8e2ea', 0, -4.2, 0, { skirt: '#3f6fa0' })); const L = []; for (const x of [-3, 0, 3]) L.push([.06, .01, 12, '#ffffff', x, 0, 0]); for (let i = 0; i < 9; i++) L.push([2.6, .06, .06, '#b5763c', -4.6, .5 + i * .42, -4.05]); L.push([.1, 4.2, .1, '#8a5a2c', -5.9, 0, -4.05], [.1, 4.2, .1, '#8a5a2c', -3.3, 0, -4.05]); s.add(bake(L), T(1.6, .03, '#e0383e', 0, .006, -1.6, 30).rx(PI / 2)); for (const x of [-1.8, 1.8, 4.4]) s.add(PR.win(x, 3.6, -4.1, 0, { w: 1.6, h: 1.1 }));
    const clk = s.prop('clk', PR.digi(t => { const q = s.cue('go', t); const v = q < 0 ? 480 : Math.max(0, 480 - q * 72); return `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, '0')}`; }, 1.5, .62, 0, 2.75, -4.05, 0));
    PR.crowd(s, 2, { x0: -3, x1: 3, z0: -1.9, dz: -1.25, dy: 0, n: 5, sit: .46, seed: 5, act: 'write', jit: .05 }, randSpec); for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) s.add(PR.table(.7, .45, .72, '#e8d2ac', { x: -3 + 1.5 * i + (j % 2 ? .6 : 0), z: -1.45 - j * 1.25 }));
    s.add(PR.table(1.1, .6, .74, '#e8d2ac', { x: -.95, z: .75 }), PR.stack(-1.35, .74, .75, .34, { c: '#b5283a', n: 5, w: .24 }), PR.laptop('oa', -.85, .74, .82, PI, { o: { per: 2.4 } }), PR.stool(-.95, .15, { h: .46, c: '#8a5a2c' }));
    const kd = G(C(.34, .34, .42, '#e2702d', 0, 0, 0, 16).rx(PI / 2), C(.31, .31, .43, '#fff8e6', 0, -.005, 0, 16).rx(PI / 2), texq(.44, .3, (g, w, h) => block(g, '6s', 0, 0, w, h, { c: '#e2702d' }), 0, 0, .43, 0, { cut: true })).at(.95, .36, .62); const sn = C(.19, .19, .16, '#e2702d', .62, .62, .55, 14), tm1 = G(C(.15, .15, .16, '#e2702d', 0, 0, 0, 12), C(.14, .14, .165, '#fff8e6', 0, 0, 0, 12)).at(.8, .92, .75).rx(.4), tm2 = G(C(.15, .15, .16, '#e2702d', 0, 0, 0, 12), C(.14, .14, .165, '#fff8e6', 0, 0, 0, 12)).at(1.12, .92, .75).rx(.4); const cy = [[.35, 1.12, .55], [1.6, 1.25, .5]].map(p => { const g = G(C(.02, .25, .04, '#e8c34a', 0, 0, 0, 16)).at(...p); s.add(C(.012, .012, p[1], '#b9bdc6', p[0], 0, p[2], 6)); return g; });
    s.add(C(.19, .19, .01, '#fff8e6', .62, .785, .55, 14), C(.012, .012, .62, '#b9bdc6', .62, 0, .55, 6), sn, tm1, tm2, cy, PR.stool(.95, .05, { h: .5, c: '#1e1e26' })); s.prop('kit', kd); s.prop('lap', PR.laptop('oa', 1.45, .95, .95, -2.5, { w: .4, o: { per: .55 } })); s.add(C(.02, .02, .95, '#b9bdc6', 1.45, 0, .95, 6), C(.2, .2, .02, '#b9bdc6', 1.45, .93, .95, 10));
    const st = [0, 1].map(i => rod([0, 0, 0], [0, -.42, .1], .011, '#e8c890')); st.forEach((m, i) => s.P.drum.arms[i].h.add(m)); const sA = s.prop('sA', PR.digi(t => Math.round(31 * s.ctl(t).k('gs', 1.6)), .6, .4, -.95, 2.15, .1, 0, { c: '#5fb0ff' })), sB = s.prop('sB', PR.digi(t => Math.round(64 * s.ctl(t).k('ds', 1.9)), .6, .4, .95, 2.15, .1, 0, { c: '#ffd23f' })); s.cams.wide = { eye: [0, 2.2, 7.2], look: [0, 1.5, 0], fov: 40 };
    return (t, c) => { const on = c.on('beat') ? Math.exp(-((t * 2.6) % 1) * 5) : 0; kd.scale.setScalar(1 + .07 * on); cy.forEach((m, i) => m.rotation.z = .25 * on * sin(t * 22 + i)); sA.visible = c.on('gs'); sB.visible = c.on('ds'); };
  },
  shots: `
1 two genius,drum d1.08 push | genius:focus, drum:grin+drum | !beat ; #badum
.@drummer cu drum crash | drum:laugh+drum
.@beat cu genius | genius:angry+write
.@Here's two genius,drum y-12 | drum:smug+cross, genius:sus+cross
2 ins clk p2 d1.3 crash | genius:focus+write, drum:grin+drum | !go ; #beep2 ; pop:80 questions~yellow~430
.@Eight ins clk p2 d1.05 | - | pop:8 minutes~yellow~430
.@One wide push | - | pop:1 every 6 seconds~white~430
3 cu genius push | genius:focus+write | #scrib
.@twice xcu genius | genius:sus+nod | bub:genius~7 × 8 is 56...
.@Thirty-one ins sA d1.6 | genius:proud+hips | !gs ; #count
.@perfect mcu genius | genius:happy+pointup | #ding
.@Time's mcu genius shake | genius:shock+gasp2 | stamp:TIME ; #alarm
4 mcu drum push | drum:proud+drum | !beat
.@He's low drum | drum:happy+drum | box:10 min a day · 6 weeks~white~330
.@So cu drum | drum:closed+drum | #clock
.@beat ins kit d1.9 crash | drum:laugh+drum | big:6s~yellow ; #thud
5 ins sB d1.6 crash | drum:grin+cheer | !ds ; #count ; conf
6 cu genius shake | genius:cry+headhold | #wah
7 cu drum push | drum:smug+pointcam
8 wide | drum:happy+drum, genius:sad+droop | pop:Not a maths test~white~400
.@rhythm ms drum | drum:laugh+drum, crowd:dance | #badum
.@reps two genius,drum | drum:grin+drum, genius:think+drum | pop:REPS~yellow~400~220
`,
};
D2.A03 = {
  mood: 'nightin', look: { exp: 1.32, sky: [.42, .42, .6] }, title: 'KNEW *LESS*.\nGOT THE OFFER.', end: { mode: 'hire', who: 'tom,banker', arm: ['thumbs', 'clap'] }, music: 'lofi', stk: { q: 'Why this team? What do you want to know?' },
  cast: { olivia: ['s2 h:pony/chest t:suit/red/white l:char g lash', -.75, .55, 160, { base: 'sit', seat: .46, to: 'banker' }], tom: ['s7 h:buzz/black t:shirt/sky tie:navy l:navy', 3.2, 1.4, -90, { to: 'banker' }], banker: ['s1 h:ring/grey t:suit/char/white/wine l:char wr mo:grey bags w:1.15', 0, -1.05, 0, { base: 'sit', seat: .5, arm: 'deskfold', to: 'olivia' }] },
  set(s) {
    s.add(PR.room(6.4, 5.4, 3.3, { f: '#4a2f28', w1: '#3a4263', skirt: '#23283f', right: 0 }), PR.win(-1.55, .8, -2.62, 0, { w: 1.7, h: 2.0, night: 1, city: 1, f: '#23283f' }), PR.win(1.55, .8, -2.62, 0, { w: 1.7, h: 2.0, night: 1, city: 1, f: '#23283f' }), PR.pic('GOLDMAN SACHS', 1.5, .3, 0, 2.95, -2.6, 0, '#d9a92f'), PR.desk(0, -.45, { w: 2.2, d: .9, c: '#6b3a26', ry: PI }), PR.armchair(0, -1.1, { c: '#3b2018' }), PR.lampD(-.85, .74, -.45, { c: '#2f7d3e' }), PR.stack(.8, .74, -.5, .4, { seed: 3 }), PR.shelf(-2.9, -1.2, { ry: PI / 2, seed: 8, w: 1.6 }), PR.chair(-.75, .6, { ry: PI, c: '#7a4a2f' }), PR.chair(.75, .6, { ry: PI, c: '#7a4a2f' }), PR.lampF(2.6, -2.1, { c: '#f2c14e' }));
    const cof = s.prop('cof', PR.mug(0, 0, 0, { h: .15, c: '#efe4cf' })).at(.28, .75, -.18); const ice = N(9, i => C(.022, 0, .1 + (i % 3) * .05, '#a9dcff', cos(i / 9 * TAU) * .06, -.1, sin(i / 9 * TAU) * .06, 5).in(cof)); const cap = C(.066, .066, .03, '#d6f0ff', 0, .14, 0, 8).in(cof); const st = PR.puff(7, .05, '#ffffff', { sc: .04, up: .35, op: .4 }).at(0, .16, 0).in(cof); const fr = G(...[-1, 1].flatMap(q => N(3, i => C(.016, 0, .07 + .03 * (i % 2), '#bfe8ff', q * (.05 + i * .035), .05, .225, 5)))).in(s.P.banker.head); const fb = R(.5, .06, .46, '#eaf7ff', 0, .2, 0, .02).in(s.P.banker.head); s.mark('seat', .75, .55, 200); const moon = s.prop('moon', PR.clock(2.2, 2.4, -2.58, { r: .3, h: 11, m: 55 }));
    return (t, c) => { const k = c.k('ice', .7) * (1 - c.k('thaw', .5)); ice.forEach(m => m.scale.setScalar(Math.max(.001, k))); cap.scale.set(1, Math.max(.001, k), 1); fr.visible = fb.visible = k > .05; fr.scale.setScalar(Math.max(.01, k)); st.visible = k < .3; st.run(t); if (c.on('nine')) moon.set(11, 55 + c.cue('nine') * 3); };
  },
  shots: `
1 two olivia,banker y16 push | olivia:grin+talk, banker:neutral
.@less cu tom | tom:at>.9/.9/200, tom:smile | tag:tom~TOM^1.1 ; #whoosh
.@Here's mcu banker | banker:sus
2 cu olivia push | olivia:happy+pointup | tag:olivia~OLIVIA^1
.@Founded cu olivia | olivia:proud+count | list:Founded 1869~The share price~The canteen menu ; #tick ; #tick@share ; #tick@canteen
3 ots olivia>banker | olivia:grin+talk, banker:bored | cnt:0~9~minutes~1.2 ; !nine ; #clock
.@his cu banker push | banker:flat+facepalm
4 ins cof p22 d1.05 push | - | !ice ; #crack
.@So cu banker crash | banker:dead+deskfold | tint:#7fc4ff~.16 ; #wind
5 mcu tom | olivia:at>-3.2/3.4, tom:at>2.4/.55/-90+walk>seat, banker:tired | #door
.@asks cu tom | tom:think+look>banker
6 ots banker>tom push | tom:smile+talk1, banker:neutral
.@midnight cu banker | banker:shock+rest | #boom
7 xcu banker push | banker:cry+heart | !thaw ; #spark
8 wide | tom:laugh+talk, banker:laugh+talk1 | cnt:0~40~minutes~1 ; !nine ; #laugh@still
9 cu banker | banker:smile+rest | pop:Most facts?~red~380~130
.@problem two tom,banker y-14 push | tom:grin+give, banker:happy+give | pop:The problem.~yellow~380~140 ; #ding
10 cu tom F push | tom:smug+cross+look>cam
`,
};
D2.A04 = {
  mood: 'warm', title: 'THE *TYPO* GOT\nTHE INTERVIEW', end: { mode: 'cv', who: 'maya', arm: 'thumbs2' }, music: 'quirky', maxsh: 9,
  cast: { ethan: ['s1 h:side/ginger t:sweater/teal l:brown g', -4, .15, 0, { base: 'sit', seat: .48, arm: 'type', to: 'cam' }], maya: ['s6 h:afro/dark t:hoodie/pink l:navy lash', 4, 1.2, 180, { to: 'cam' }], clerk: ['s3 h:bun/black t:suit/navy/white l:navy lash', 4.0, -1.15, 0, { x: 'smile', to: 'maya' }] },
  set(s) {
    s.add(PR.floor(18, 8, '#c08a5c'), PR.wall(7.6, 3.6, '#35506b', -4.2, -1.6, 0, { skirt: '#22384c' }), PR.wall(8, 3.6, '#e9dcc3', 4.1, -2.4, 0, { skirt: '#8a6a4a' }), PR.desk(-4, .75, { w: 1.7, c: '#9a6a42', ry: PI }), PR.swivel(-4, .05, { c: '#b5283a' }), PR.plant(-5.4, -1.1, { seed: 3 }), PR.lampD(-4.65, .74, .75, { c: '#e3a12e' }), PR.shelf(-6.4, -1.3, { seed: 9, w: 1.2 }));
    const cal = s.prop('cal', texq(.9, 1.05, (g, w, h, t) => { const m = s.month || 0; const n = ['SEP', 'OCT', 'NOV', 'DEC'][m]; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); g.fillStyle = ['#e2702d', '#6a3fa0', '#5b4a3a', '#c8202f'][m]; g.fillRect(0, 0, w, h * .26); block(g, n, 8, 6, w - 16, h * .24, { c: '#fff', font: 'Anton' }); for (let i = 0; i < 30; i++) { g.fillStyle = m > 0 || i < 9 ? '#d0d4e0' : '#8f96aa'; g.fillRect(w * .1 + (i % 6) * w * .14, h * .34 + Math.floor(i / 6) * h * .125, w * .1, h * .08); } }, -2.65, 2.0, -1.5, 0, { key: () => 'm' + s.month })); s.add(B(.98, 1.13, .05, '#3b2a20', -2.65, 1.435, -1.54));
    const big = s.prop('big', PR.paper('cv', { name: 'ETHAN', n: 17, font: 'Serif' }, -4, 1.62, 1.0, .62, .86)); const rul = s.prop('rul', G(B(.8, .07, .012, '#ffd23f'), ...N(16, i => B(.004, i % 4 ? .02 : .035, .014, '#1b1626', -.38 + i * .05, .035, 0)))).at(-4, 1.98, 1.04); const cvm = s.prop('cvm', PR.paper('cv', { name: 'MAYA', lines: ['Barista, 2 years', '+18% tips', '!attention to detial', 'Chess captain'], max: 6 }), [0, .12, .05, -.1, 0, 0, 1]); cvm.at(4.3, 1.03, .1).rx(-PI / 2);
    s.add(B(3.2, 1.0, .5, '#24346b', 4, 0, -.25), B(3.4, .06, .7, '#8a5a34', 4, 1.0, -.2), B(.14, 2.9, .5, '#24346b', 2.35, 0, -.4), B(.14, 2.9, .5, '#24346b', 5.65, 0, -.4), sign('J.P. MORGAN  APPLICATIONS', 3.4, .46, { bg: '#1b2a4a', c: '#f2d9a0', font: 'Serif' }, 4, 2.75, .0)); const sh = s.prop('sh', G(...N(12, i => B(3.1, .13, .05, i % 2 ? '#a9b0bd' : '#939bab', 0, -i * .135, 0))));
    const q = ['s2 h:crop/brown t:sweater/olive l:char', 's5 h:bob/black t:sweater/red l:navy', 's7 h:buzz/black t:sweater/yellow l:brown', 's1 h:long/blond t:sweater/purple l:slate', 's4 h:spiky/dark t:sweater/mint l:navy', 's8 h:mop/ginger t:sweater/sky l:char'].map((p, i) => s.extra(p, 2.0 + i * .82 + (i % 2) * .1, .85 + (i % 3) * .28, 200 - i * 9)); const chs = N(5, i => PR.chair(2.1 + i * .95, .75, { ry: PI, c: '#c8643c' })); s.add(chs); s.mark('desk', 4, .62, 180); s.cam('desk', [-4, 1.75, 5.2], [-4, 1.45, .6], 34); s.cam('shop', [4, 1.8, 6.6], [4, 1.5, 0], 38); s.month = 0;
    return (t, c) => { s.month = c.on('dec2') ? 3 : c.on('day1') ? 0 : c.on('dec') ? 3 : c.on('nov') ? 2 : c.on('oct') ? 1 : 0; const f = c.k('shut', .35, ei); sh.position.set(4, lerp(4.35, 2.55, f), .18); sh.visible = c.on('shut') || t > 1e9; const late = c.on('dec2'); q.forEach((b, i) => b.visible = late); chs.forEach((m, i) => { m.visible = !late || c.cue('dec2') < .12 + i * .1; }); big.visible = c.on('big') && !c.on('nov'); rul.visible = big.visible && c.on('oct'); rul.position.y = 1.98 - .55 * eio((c.cue('oct') - .2) / .8); rul.rotation.z = .05 * sin(t * 6); };
  },
  shots: `
1 cam desk push | ethan:proud+type | !big ; #type
.@typo mcu maya | maya:at>desk, maya:grin+hold=cvm, clerk:smile | #whoosh
.@Here's ins cvm d1.3 crash | maya:smile+show+hold=cvm | #pop
2 cu ethan push | ethan:proud+hips, maya:drop | tag:ethan~ETHAN^1
.@September ins big d1.15 y12 | ethan:focus+type | box:September: the font~white~330 ; #scrib
.@October ins big d1.05 crash | - | !oct ; box:October: the margins~white~330 ; #paper ; #tick@margins
3 cu ethan | ethan:think+chin | !nov ; #paper
.@helped mcu ethan crash | ethan:evil+typefast | pop:helped~white~380~130
.@spearheaded xcu ethan | ethan:star+typefast | pop:spearheaded~yellow~380~140 ; #spark
4 cu ethan push | ethan:closed+pointup
.@submit ins cal d1.2 crash | ethan:happy+jab | !dec ; #click ; #boom
5 mcu maya | maya:smile+show+hold=cvm | !day1 ; tag:maya~MAYA^1 ; #whoosh
.@detial ins cvm d.85 crash | maya:grin+show+hold=cvm | #squeak ; arrow:cvm~red
.@day cam shop | maya:happy+give, clerk:happy+giveL | pop:Day 1~green~380~180 ; #ding ; #stamp
6 mcu clerk push | clerk:grin+read, maya:drop
.@December cam shop push | clerk:at>4/-1.15/0/-4, maya:at>8.5/4 | !dec2 ; !shut@queue ; #crash@queue
.@chairs cam shop d.75 p-6 crash | crowd:gasp | bub:cvm~No chairs. ; #scratch
7 cu ethan | ethan:at>4/2.0/180, ethan:cry+headhold+stand | pop:Perfect, December~red~360~110
.@good cu maya F | maya:at>4/.62/20, maya:smug+cross | pop:Good, September~green~360~110 ; #ding
8 cu maya F push | maya:blush+thumbs
9 two maya,ethan F push | maya:at>3.35/1.1/8+star+cheer, ethan:at>4.65/1.1/-8+stand+sad+droop | #lift
`,
};

D2.A05 = {
  mood: 'cool', title: '9 SECONDS.\n*REJECTED.*', end: { mode: 'puzzle', who: 'ava', arm: 'wave', extra: s => { const p = PR.penguin({ s: 1.15 }).at(-.1, 0, .75).in(s); } }, stk: { q: 'A zoo is losing money. First question?', a: ['Raise prices', 'Revenue or costs?', 'Sell the lions'], ok: 1 }, music: 'quirky',
  cast: { james: ['s2 h:quiff/brown t:suit/royal/white/orange l:navy', -.92, .35, 28, { to: 'partner' }], ava: ['s3 h:fringe/black t:turtle/mint l:char g:gold lash', .92, .35, -28, { to: 'partner' }], partner: ['s6 h:slick/grey t:suit/slate/white/teal l:slate wr', 0, -1.55, 0, { to: 'ava', arm: 'steeple' }] },
  set(s) {
    s.add(PR.room(7, 6, 3.3, { f: '#8fa9b8', w1: '#dcebf2', skirt: '#a9c2cf', tiles: { s: .8, c: '#829cab' } }), PR.win(-2.1, .9, -2.92, 0, { w: 1.6, h: 1.7, f: '#ffffff' }), PR.table(3.2, 1.2, .74, '#f4f1ec', { z: -.35, leg: '#9aa5b0' }), PR.plant(2.9, -2.4, { h: 1.3, seed: 6 }), sign('THE ZOO', 1.4, .34, { bg: '#2f7d3e', c: '#fff' }, 1.6, 2.65, -2.9));
    const ch = s.prop('chart', PR.board((g, w, h, t) => { const L = [['Tickets', .7, '#2f7f86'], ['Staff', .35, '#e3a12e'], ['Buildings', .28, '#6a3fa0'], ['PENGUINS', .98 * s.ctl(t).k('bar', .5, back), '#e0383e']]; L.forEach(([n, v, c], i) => { const y = h * (.1 + i * .22); g.fillStyle = '#e6edf2'; g.fillRect(w * .36, y, w * .58, h * .13); g.fillStyle = c; g.fillRect(w * .36, y, w * .58 * Math.max(.01, v), h * .13); block(g, n, w * .03, y, w * .31, h * .13, { font: 'InterB', al: 'left' }); }); }, 1.7, 1.05, 1.55, 1.35, -2.9, 0, { bg: '#ffffff', f: '#c9d3da', key: t => s.ctl(t).k('bar', .5, back).toFixed(2) }));
    const pg = [[-1.9, -.55, 60], [-1.35, -1.25, 25], [1.35, -1.25, -25], [1.95, -.55, -60], [-2.1, .5, 80], [2.15, .55, -80]].map(([x, z, r], i) => { const p = PR.penguin({ s: 1.05 + (i % 3) * .1 }).at(x, i < 4 ? .46 : 0, z).ry(r * PI / 180); if (i < 4) s.add(PR.stool(x, z, { h: .46, c: '#5b7f95' })); if (i % 2 === 0) p.add(R(.12, .16, .05, '#e0383e', 0, .42, .2, .02)); s.add(p); return p; }); s.prop('pen', pg[2]); s.prop('pen0', pg[1]); const fan = s.prop('fan', G(...N(5, i => B(.16, .008, .08, '#7cc08a', 0, i * .01, 0)))).at(0, .75, .05);
    s.cams.wide = { eye: [0, 2.1, 6.4], look: [0, 1.25, -.6], fov: 40 };
    return (t, c) => { pg.forEach((p, i) => { const sh = c.k('guilt', .25), pa = c.on('party'); p.head.rotation.x = .75 * sh * (pa ? 0 : 1); p.head.rotation.y = (1 - sh) * .5 * sin(t * 1.3 + i * 1.7); p.rotation.z = pa ? .15 * sin(t * 11 + i) : .03 * sin(t * 2 + i); p.wing.forEach((w, q) => w.rotation.z = (q ? 1 : -1) * (.18 + (pa ? .7 * abs(sin(t * 12 + i)) : c.on('guilt') ? 0 : .1 * sin(t * 3 + i)))); }); };
  },
  shots: `
1 wide push | james:grin+hips, ava:think, partner:neutral | tag:james~JAMES^1.4 ; tag:ava~AVA^1.4
.@nine mcu james L crash | james:smug+pointcam | ring:9~860~700 ; #clock
.@Here's cu ava | ava:sus+think
2 mcu partner push | partner:flat+present
.@zoo ins pen d1.7 | - | #quack
3 cu james crash | james:star+cheer | lines ; #thud
4 mcu james | james:proud+hips | list:Confident~Loud ; #tick ; #tick@loud
.@Rejected cu partner | partner:flat+stop | stamp:REJECTED ; #stamp
5 cu ava push | ava:think+talk1, james:shock+rest
.@higher two ava,partner y-16 | ava:smile+shrug
6 cu partner | partner:sus+steeple | #ding
7 mcu ava | ava:smile+count | list:Staff?~Buildings?~Animals? ; #tick ; #tick@buildings ; #tick@animals
8 cu partner push | partner:nerv+tie
9 xcu ava push | ava:sus+jab
10 ins pen d1.35 | - | !guilt@looks ; #scratch@looks
.@floor wide d.8 | james:shock+look>pen, ava:smug+cross, partner:shock+facepalm | !bar ; #wrong
11 two james,ava y-14 | james:sad+droop, ava:smile | pop:An answer~red~390~130
.@Ava ins chart p4 d1.02 | ava:grin | pop:A way to find it~green~360~120 ; #ding
12 cu james | james:dead+rest | #wah
.@still ins pen0 d1.6 | - | !party ; #quack
`,
};
D2.A06 = {
  mood: 'office', title: 'GOT IT *WRONG*.\nGOT THE JOB.', end: { mode: 'puzzle', who: 'rosa', arm: 'cheer' }, stk: { q: 'How many tennis balls fit in this lift?', a: ['About 400', 'About 4,000', 'About 40,000'], ok: 2 }, music: 'spy',
  cast: { kai: ['s8 h:spiky/black t:puffer/orange l:char', -.55, -.35, 12, { to: 'int' }], rosa: ['s4 h:braids/dark t:sweater/royal l:tan lash', .5, -.35, -12, { to: 'int' }], int: ['s1 h:buzz/sand t:suit/black/white/black l:black beard:sand', 2.15, 1.15, 245, { to: 'kai', nolook: 0 }] },
  set(s) {
    const st = '#c3c9d2'; s.add(PR.floor(10, 8, '#6f7787'), PR.wall(10, 4, '#39435c', 0, -1.9, 0), sign('CITADEL', 1.7, .34, { bg: '#1c2a52', c: '#fff', font: 'InterX' }, 0, 3.15, -1.0), PR.plant(-2.6, .2, { h: 1.3, pot: '#d9d9e0' }), PR.lampF(3.3, -1.3, { c: '#ffe2a0' }));
    s.add(B(2.3, .06, 2.1, '#8d95a5', 0, 0, -.5), B(2.3, .1, 2.1, st, 0, 2.62, -.5), ...[[-1.12, .52], [1.12, .52], [-1.12, -1.52], [1.12, -1.52]].map(p => B(.09, 2.6, .09, st, p[0], .03, p[1])), Q(2.1, 2.5, '#9fd4ea@.22', -1.12, 1.33, -.5, PI / 2), Q(2.1, 2.5, '#9fd4ea@.22', 1.12, 1.33, -.5, PI / 2), B(2.2, .05, .05, '#e3a12e', 0, 1.0, -1.45), PR.tubeL(0, 2.52, -.5, 1.4));
    const disp = s.prop('disp', PR.digi(() => '42', .4, .26, 0, 2.86, .52, 0)); const r = rng(9); const M = []; for (let y = 0; y < 9; y++) for (let x = 0; x < 11; x++) for (let z = 0; z < 8; z++) { const e = x === 0 || x === 10 || z === 7 || y === 8 || z === 0 || (y > 5); if (!e) continue; M.push([-.98 + x * .196 + (y % 2) * .06, .14 + y * .17, -1.38 + z * .245 + (y % 2) * .05, y]); }
    const bl = N(9, y => { const g = G(...M.filter(m => m[3] === y).map((m, i) => S(.105, i % 5 ? '#d3ea3a' : '#c4dc2c', m[0], m[1], m[2], 1))); const f = K.fuse(g); s.add(f); return f; }); const fall = PR.rain(26, 1.8, 2.4, 1.5, { ball: .1, c: '#d3ea3a', sp: 3.4 }).at(0, .1, -.5); s.add(fall); const one = s.prop('one', S(.11, '#d3ea3a', 0, 0, 0, 2), [0, .06, .04]).at(2.3, 1.1, 1.4);
    s.cams.wide = { eye: [.35, 1.8, 7.0], look: [.35, 1.45, 0], fov: 36 };
    return (t, c) => { const n = c.on('fill') ? Math.floor(c.cue('fill') / .16) : 0; bl.forEach((b, i) => b.visible = i < n); fall.visible = c.on('fill') && n < 10; fall.run(t); };
  },
  shots: `
1 wide push | int:sus+cross, kai:grin, rosa:think | #lift
.@wrong cu rosa crash | rosa:blush+shrug | stamp:WRONG^.6 ; #wrong
.@job cu rosa | rosa:laugh+cheer | #right
2 mcu int push | int:smug+hold=one
.@tennis ins one p10 d1.8 | - | #pop
.@lift wide d.85 | kai:shock, rosa:shock
3 cu kai crash | kai:proud+pointup | cnt:0~14212~balls~.8 ; #count
4 cu int | int:sus+drop
5 mcu kai push | kai:sweat+scratch | bub:kai~I saw a video... ; #boing
6 mcu rosa push | rosa:think+present | box:2 m × 2 m × 2.5 m~white~330 ; #tick ; #tick@two#2
.@ten cu rosa | rosa:focus+count | pop:10 m³~white~390~170 ; #tick
.@third xcu rosa | rosa:think+pointup | pop:− ⅓ air~white~390~150 ; #tick
.@Call cu rosa crash | rosa:grin+shrug | cnt:0~40000~balls, roughly~.8 ; #count ; #ding@forty
7 cu int | int:think+chin | box:Real packing: about 42,000~yellow~330
.@Nobody mcu int | int:smile+clap | #cash
8 two kai,rosa y14 | kai:sad+droop, rosa:proud+hips | pop:An answer~red~380~130 ; !fill
.@She two rosa,kai y-10 push | rosa:grin+cheer, kai:shock+surrender | pop:A method~green~380~140 ; #ding ; #bubble
.@memorise wide push | kai:cry+reachup, rosa:happy+reachup, int:laugh+wave | #splash
`,
};
D2.A07 = {
  mood: 'gold', title: 'THE POKER PLAYER\n*LOST*', end: { mode: 'prob', who: 'ben,int', arm: ['thumbs', 'cross'] }, music: 'western',
  cast: { ace: ['s8 h:slick/black t:vest/black/white/red l:black hat:cowboy/brown mo:black g:shades', -1.0, .1, 22, { to: 'int', arm: 'hip1' }], ben: ['s2 h:mop/sand t:stripe/green/cream l:navy g', 1.0, .1, -22, { to: 'int' }], int: ['s5 h:pony/black t:dress/purple/gold lash lips:wine ear:gold', 0, -1.35, 0, { to: 'ben' }] },
  set(s) {
    s.add(PR.room(7, 6, 3.5, { f: '#5b2a24', w1: '#1f4a34', skirt: '#3b2018', rail: '#d9a92f' }), C(1.75, 1.75, .08, '#7a4a2f', 0, .72, -.35, 26).sc(1, 1, .62), C(1.62, 1.62, .02, '#2f8a5a', 0, .8, -.35, 26).sc(1, 1, .62), C(.3, .45, .72, '#5b3522', 0, 0, -.35, 10), sign('S I G', 1.2, .42, { bg: '#3b2018', c: '#f2c14e', font: 'Serif', b: .06, bc: '#d9a92f' }, 0, 2.95, -2.9), ...[-1.9, 1.9].map(x => PR.curtain(1.0, 2.9, '#8e1f2b', x, .1, -2.78)), PR.pend(0, 2.75, .2, { c: '#2f7d3e', r: .42, len: 1 }));
    const chip = (n, c, x, z) => bake(N(n, i => [.0001, .0001, .0001, c, x, i, z])); const stacks = (n, x, z, cs, seed) => { const r = rng(seed); return G(...N(n, i => { const h = 2 + Math.floor(r() * 7); return G(...N(h, k => C(.055, .055, .022, cs[(i + (k % 4 ? 0 : 1)) % cs.length], (r() - .5) * .008, k * .024, 0, 12))).at(x + (i % 4) * .125, .82, z + Math.floor(i / 4) * .13); })); }; const pileA = s.prop('pileA', stacks(8, -1.15, -.05, ['#b5283a', '#f4f1ec', '#1e1e26'], 4)); const pileB = s.prop('pileB', stacks(1, .82, .12, ['#2a54e8', '#f4f1ec'], 2)); const grow = N(14, i => stacks(1, .5 + (i % 5) * .13, -.12 + Math.floor(i / 5) * .13, ['#2a54e8', '#d9a92f', '#2f7d3e'], i + 20)); s.add(grow);
    const co = s.prop('co', PR.coin(.27, '£12', '−£10')); const many = N(40, i => PR.coin(.07, '+', '−').in(s.scene)); s.cams.wide = { eye: [0, 2.0, 6.0], look: [0, 1.35, -.2], fov: 40 };
    return (t, c) => { const q = c.cue('flip'); co.visible = !c.on('many'); if (q < 0) { co.position.set(0, 1.25 + .05 * sin(t * 2), -.3); co.rotation.set(0, t * 2.2, 0); } else { const k = cl(q / .8); co.position.set(0, lerp(1.25, .86, k) + 1.35 * sin(k * PI), -.3 + .3 * k); co.rotation.set(k < 1 ? -PI / 2 - k * PI * 9 : PI / 2, 0, k < 1 ? 0 : PI); } pileA.visible = c.cue('lose') < .25; if (c.on('lose')) pileA.position.z = -2.5 * c.cue('lose') * 3; const m = c.cue('many'); many.forEach((x, i) => { x.visible = m > 0; const p = (m * 1.1 + i * .137) % 1; x.position.set(-.85 + (i % 8) * .25, .85 + 1.1 * sin(p * PI), -.75 + Math.floor(i / 8) * .22); x.rotation.set(p * 16, i, 0); }); grow.forEach((g, i) => { const k = back((m - .4 - i * .1) / .2); g.visible = m > .4 + i * .1; g.scale.y = Math.max(.01, k); }); };
  },
  shots: `
1 wide push | ace:smug, ben:nerv, int:smile | tag:ace~POKER PLAYER^1.4 ; tag:ben~NEVER GAMBLED^1.4
.@poker mcu ace crash | ace:smug+cross | #zap
.@lost cu ace | ace:shock+gasp2 | #scratch
.@guy cu ben | ben:grin+shrug
2 ins co p6 d1.6 F | int:grin+present | #coin
.@Heads ins co p6 d1.25 F | - | box:Heads +£12 · Tails −£10~white~330 ; #tick ; #tick@tails
.@How cu int push | int:sus+tilt
3 mcu ace push | ace:evil+push | lines ; #whoosh
.@feel xcu ace | ace:smug+pointup | bub:ace~Heads. ; !flip@heads ; #slideup
4 ins co p55 d1.5 crash | ace:shock+headhold | !lose ; pop:TAILS~red~390~200 ; #wrong
5 cu ben push | ben:think+talk1, ace:cry+facepalm
.@thousand mcu int | int:shock+clap, ben:grin+shrug | pop:× 1,000~yellow~390~170 ; #ding
6 ins co p40 d3.4 | ben:smile | !many ; box:½ × £12 − ½ × £10 = +£1~white~330 ; #slot
.@One cu ace | ace:sad+droop | #tick
.@thousand ins pileB p30 d3 crash | ben:star+cheer | cnt:0~1000~pounds, on average~1~£ ; #cash
.@salary mcu ben | ben:money+thumbs2 | #cash
7 two ace,ben y10 | ace:blush+beg, ben:smug+cross | #wah
8 cu ace | ace:dead+rest | pop:right~red~400~160
.@Traders cu int push | int:smug+pointup | pop:right on average~green~390~120 ; #ding
`,
};

D2.A08 = {
  mood: 'server', look: { exp: 1.45, sky: [.34, .46, .64] }, title: '200 LINES\nLOST TO *6*', end: { mode: 'puzzle', who: 'zoe', arm: 'fist' }, stk: { q: 'Which input breaks your code first?', a: ['A long list', 'An empty list', 'A sorted list'], ok: 1 }, music: 'techno*.8',
  cast: { dev: ['s2 h:curtain/dark t:hoodie/slate l:black beard:dark lan:lime/DEV', -.8, .1, 14, { to: 'zoe', arm: 'type' }], zoe: ['s6 h:bun/black t:turtle/yellow l:navy g:round lash', .85, .1, -14, { to: 'dev' }] },
  set(s) {
    s.add(PR.floor(12, 10, '#1b2733'), PR.wall(12, 4.4, '#16202c', 0, -3.2)); const L = []; const r = rng(3); for (let i = 0; i < 7; i++) { const x = -4.2 + i * 1.4; L.push([1.2, 2.9, .7, '#0d141c', x, 0, -2.7]); for (let k = 0; k < 13; k++) L.push([1.05, .15, .02, k % 3 ? '#1d2a38' : '#243547', x, .15 + k * .205, -2.34]); } s.add(bake(L)); const led = N(84, i => B(.035, .035, .02, ['#3dffa2!', '#3dc8ff!', '#ffd23f!', '#ff5a5a!'][Math.floor(r() * 3.4)], -4.6 + (i % 14) * .67, .2 + Math.floor(i / 14) * .41, -2.32)); s.add(led, sign('HUDSON RIVER TRADING', 2.4, .3, { bg: '#0d141c', c: '#6fe3ff', glow: 1, font: 'Mono' }, 0, 3.45, -3.1));
    for (const x of [-.8, .85]) s.add(PR.table(1.15, .62, 1.0, '#33475a', { x, z: .68, leg: '#0d141c' }));
    const code = (n, seed) => (g, w, h, t) => { g.fillStyle = '#0a0f16'; g.fillRect(0, 0, w, h); const q = rng(seed); const c = s.ctl(t); const m = n === 6 ? c.n('six') ? 6 : 0 : Math.floor(cl(c.cue('go') / 5, 0, 1) * 200); const off = Math.max(0, m - 13); g.font = `${h * .055}px Mono`; g.textAlign = 'left'; g.textBaseline = 'middle'; if (c.on('err') && n !== 6) { g.fillStyle = '#5a0d16'; g.fillRect(0, 0, w, h); block(g, 'IndexError:\nlist is empty', w * .06, h * .2, w * .88, h * .6, { font: 'Mono', c: '#ff8a8a' }); return; } if (c.on('ok') && n === 6) { block(g, '[ ]\nOK', w * .1, h * .15, w * .8, h * .7, { font: 'Mono', c: '#4be08a' }); return; } for (let i = 0; i < 13; i++) { const l = i + off; const ln = [q(), q(), q()]; if (l >= m) break; g.fillStyle = '#4a5a6e'; g.fillText(String(l + 1), w * .02, h * (.07 + i * .072)); const rr_ = rng(l * 7 + seed); g.fillStyle = ['#6fe3ff', '#ffd23f', '#c3a6ff', '#4be08a'][Math.floor(rr_() * 4)]; g.fillRect(w * (.13 + .05 * Math.floor(rr_() * 4)), h * (.055 + i * .072), w * (.12 + rr_() * .2), h * .03); g.fillStyle = '#8fa1b8'; g.fillRect(w * .52, h * (.055 + i * .072), w * rr_() * .35, h * .03); } };
    s.add(PR.laptop(code(200, 5), -.8, 1.0, .62, PI, { w: .42 }), PR.laptop(code(6, 9), .85, 1.0, .62, PI, { w: .42 })); s.add(PR.monitor(code(200, 5), -.8, 1.95, -.75, 0, { w: 1.0, h: .62, stand: 0 }), PR.monitor(code(6, 9), .85, 1.95, -.75, 0, { w: 1.0, h: .62, stand: 0 })); s.prop('sA', s.scene.children[s.scene.children.length - 2]); s.prop('sB', s.scene.children[s.scene.children.length - 1]); s.prop('duck', PR.duck('#ffcf2e', .8)).at(1.28, 1.0, .72).ry(.4); s.add(PR.mug(-1.22, 1.0, .7, { c: '#4be08a' })); const sm = PR.puff(16, .4, '#6b7686', { sc: .16, up: 1.0, seed: 'sm' }).at(-.8, 1.3, .7); const sp = PR.puff(14, .5, '#ffb52e', { sc: .05, up: .5, op: .95, seed: 'sp' }).at(-.8, 1.35, .75); s.add(sm, sp);
    return (t, c) => { led.forEach((m, i) => m.visible = sin(t * (3 + i % 5) + i * 1.7) > -.35); const e = c.cue('err'); sm.visible = e >= 0; if (e >= 0) sm.run(t); sp.run(e, true); sp.visible = e >= 0 && e < 1; };
  },
  shots: `
1 two dev,zoe push | dev:proud+type, zoe:neutral+cross | #type
.@One#2 ins sA d1.25 crash | - | !go ; pop:200 lines~red~330~120 ; #type
.@six ins sB d1.25 crash | zoe:smile | !six ; pop:6 lines~green~330~130 ; #ding
.@The cu zoe | zoe:smug+cross
2 cu dev crash | dev:focus+typefast | !go ; tag:dev~DEV^1 ; #type
.@Classes mcu dev | dev:evil+typefast | list:Classes~Factories~A factory factory ; #tick ; #tick@factories ; #tick@that ; #type@makes
.@makes ins sA d1.2 push | dev:laugh+typefast | cnt:0~200~lines~1
3 cu zoe push | zoe:think+rest+look>cam | tag:zoe~ZOE^1
.@She ins duck p12 d2.2 | - | #squeak
4 cu zoe | zoe:sus+pointup+look>dev
5 mcu dev | dev:proud+fist | #click@run
.@Run ins sA d1.2 | dev:star+cheer | #riser
6 mcu dev crash shake | dev:shock+gasp2 | !err ; #boom ; #alarm
7 cu dev shake | dev:rage+flail | tint:#ff3a3a~.14 ; #fire
8 mcu zoe push | zoe:neutral+jab | #click@run
.@Nothing ins sB d1.2 | - | !ok ; #right
.@Beautiful cu zoe | zoe:happy+heart | #spark
9 two dev,zoe y12 | dev:sad+droop, zoe:smile+hips | pop:The typing~red~380~130
.@question cu zoe push | zoe:smug+think | pop:The question first~green~380~120 ; #ding
.@before two dev,zoe | zoe:grin+pat, dev:cry
`.replace('zoe:grin+pat', 'zoe:grin+give'),
};
D2.A09 = {
  mood: 'day', title: 'HE WROTE THE\n*WRONG FIRM*', end: { mode: 'cv', who: 'rec', arm: 'cheer', o: 0 }, music: 'bossa',
  cast: { rec: ['s5 h:pony/black t:dress/sky/white lash lips:red lan:navy/HR', -.15, .35, 0, { to: 'cam' }], him: ['s1 h:slick/sand t:suit/brown/cream/olive l:brown mo:sand', 5, .3, 0, { to: 'cam' }], other: ['s7 h:locs/black t:sweater/lilac l:navy lash ear:gold', 6.7, .3, 0, { to: 'cam', x: 'smile' }] },
  set(s) {
    s.add(PR.floor(26, 14, '#c9b79a'), PR.wall(9, 6, '#f0e4cc', -1, -3.4, 0, { skirt: '#c8a57a' }), sign('BLACKROCK', 2.1, .4, { bg: '#1e1e26', c: '#ffffff', font: 'InterX' }, -.15, 2.95, -3.3), PR.win(-3.0, .9, -3.32, 0, { w: 1.5, h: 1.6, city: 1 }), PR.win(2.4, .9, -3.32, 0, { w: 1.5, h: 1.6, city: 1 })); PR.crowd(s, 3, { x0: -2.6, x1: 2.4, z0: -.75, dz: -.8, dy: 0, n: 5, sit: .48, seed: 21, act: 'write' }, randSpec); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) s.add(PR.monitor(PR.chart({ live: 0, seed: i + j * 5, up: 1 }), -2.6 + i * 1.25 + (j % 2 ? .5 : 0), .74, -.32 - j * .8, PI, { dyn: 0, w: .4, h: .26 }), PR.table(1.1, .4, .74, '#e8dcc4', { x: -2.6 + i * 1.25 + (j % 2 ? .5 : 0), z: -.35 - j * .8 }));
    const let_ = s.prop('let', PR.paper('text', { t: "Dear BlackRock,\nI've always dreamed of working at\nBLACKSTONE.", max: .13, font: 'Type' }, 0, 0, 0, .32, .42), [0, .14, .06, -.1, 0, 0, 1]); let_.at(0, -5, 0); const mg = s.prop('mg', PR.mug(0, 0, 0, { h: .2, c: '#f4f1ec', tx: 'I ♥ BLACKSTONE' }), [0, -.1, .1, 0, 0, 0, 1]); mg.at(0, -5, 0); const tan = s.prop('tan', G(C(.04, .06, .3, '#e2702d', 0, 0, 0, 8).rx(PI / 2), C(.05, .16, .2, '#f4f1ec', 0, 0, .28, 10).rx(-PI / 2)), [0, .02, 0, PI / 2, 0, 0]); tan.at(0, -5, 0);
    s.add(PR.wall(7, 6, '#46617a', 6, -2.0, 0)); const r = rng(5); const heap = G(...N(120, i => { const y = Math.sqrt(i / 120); return R(.34, .02, .22, i % 7 ? '#fff8e6' : '#f0dcb4', (r() - .5) * 1.7 * (1.05 - y), .02 + y * 1.0 + r() * .04, (r() - .5) * 1.0 * (1.05 - y), .005).ry(r() * 6).rz((r() - .5) * .3); })).at(5, 0, .95); s.prop('heap', K.fuse(heap)); s.add(s.p.heap); const three = N(3, i => PR.envelope(['FLOW', 'IMC', 'AON'][i], { w: .46 }).at(6.25 + i * .5, 1.05, .95)); s.add(three); const tk = [0, 1].map(i => sign('INTERVIEW', .5, .16, { bg: '#2f9d55', c: '#fff' }, 6.25 + i * .5, 1.42, .97)); s.add(tk); s.prop('three', G().at(6.75, 1.1, .95)); s.p.three.add(B(1.4, .4, .02, '#ffffff@.01', 0, -.2, 0));
    s.cams.wide = { eye: [-.15, 2.1, 6.4], look: [-.15, 1.4, -.6], fov: 40 }; s.cam('pair', [5.85, 1.8, 6.2], [5.85, 1.25, .3], 38);
    return (t, c) => { heap.visible; const k = c.k('heap', .5, back); s.p.heap.scale.setScalar(Math.max(.01, k)); three.forEach((e, i) => { const q = back((c.cue('three') - i * .12) / .25); e.visible = c.on('three'); e.scale.setScalar(Math.max(.01, q)); e.rotation.z = .06 * sin(t * 3 + i); }); tk.forEach((e, i) => { const q = back((c.cue('two') - i * .2) / .2); e.visible = c.cue('two') > i * .2; e.scale.setScalar(Math.max(.01, q)); }); };
  },
  shots: `
1 mcu rec push | rec:neutral+read+hold=let | #paper
.@always ins let d1.15 crash | rec:sus+read+hold=let | #type
.@Blackstone cu rec crash | rec:shock+gasp2+drop | stamp:WRONG FIRM~red~470 ; #scratch
2 mcu rec | rec:laugh+read+hold=let | #laugh
.@out low rec | rec:laugh+megaphone+drop+hold=tan | crowd:laugh ; #whoosh
.@whole wide push | rec:laugh+megaphone, crowd:laugh+cam | #laugh ; bub:rec~BLACKSTONE!
.@mug ins mg d1.3 crash | rec:smug+drop+show+hold=mg | #ding
3 cam pair push | him:proud+hips, other:think | !heap ; cnt:0~140~applications~.9 ; #paper
.@One#1 ins let d1.2 y0 | rec:sus+drop+read+hold=let | box:1 cover letter~white~330
.@Zero cu him | him:shock+headhold | big:0~red ; #wah
4 mcu other push | other:smile+present | !three ; #whoosh ; #tick@three
.@Each ins three d1.05 p6 | - | box:One line that only fits that firm~white~330 ; #scrib
5 ins three d1.25 p6 crash | - | !two@two ; pop:3 sent → 2 interviews~green~380~100 ; #stamp@two ; #stamp@interviews
.@interviews cu other | other:happy+cheer
6 two him,other y-8 push | him:sad+droop, other:sus+pointL>him | #tick
.@delete cu him crash | him:rage+eyes | stamp:DELETE~red ; #zap
7 cu rec push | rec:happy+drop+show+hold=mg | bub:rec~Mug's empty.
8 wide | crowd:laugh, rec:laugh+wave
`,
};
D2.A10 = {
  mood: 'stage', title: 'LEFT 9 BLANK.\n*WON.*', end: { mode: 'seq', who: 'amara,josh', arm: ['cross', 'headhold'], x: ['smug', 'cry'] }, music: 'show',
  cast: { josh: ['s2 h:flat/ginger t:shirt/orange tie:black l:char', -.72, .3, 14, { to: 'amara', arm: 'desk' }], amara: ['s6 h:mohawk/black t:sweater/aqua l:black lash ear:gold', .72, .3, -14, { to: 'josh', arm: 'desk' }] },
  set(s) {
    s.add(C(3.4, 3.6, .22, '#2a2350', 0, -.22, 0, 30), C(3.2, 3.2, .03, '#4b3aa0', 0, 0, 0, 30), PR.floor(16, 12, '#120d22').at(0, -.2, 0), PR.wall(12, 5, '#1b1436', 0, -2.6), ...N(9, i => B(.1, 4.6, .1, ['#ff5a9d!', '#5ad1ff!', '#ffd23f!'][i % 3], -4 + i, 0, -2.45))); for (const [x, c] of [[-.72, '#e2702d'], [.72, '#2f9da6']]) s.add(R(.95, 1.0, .5, c, x, 0, .75, .06), R(1.0, .06, .56, '#f4f1ec', x, 1.0, .75, .02));
    s.add(PR.spot(-2.4, 4.4, 1.6, -.7, .2, '#ffd9a0'), PR.spot(2.4, 4.4, 1.6, .7, .2, '#a0e8ff')); const mkB = (who, x, c) => { const cells = N(26, i => { const w = i < 15 ? 'ok' : who === 'j' ? (i < 17 ? 'ok' : 'no') : (i < 17 ? 'no' : 'blank'); const box_ = R(.2, .2, .06, '#2c2358', x - .62 + (i % 6) * .245, 2.95 - Math.floor(i / 6) * .245, -1.9, .03); const on = R(.2, .2, .07, w === 'ok' ? '#3ecf74!' : w === 'no' ? '#f0444a!' : '#8d86b8', box_.position.x, box_.position.y, -1.89, .03); const ic = w === 'ok' ? G(rod([-.05, 0, 0], [-.015, -.045, 0], .013, '#ffffff!', 4), rod([-.015, -.045, 0], [.06, .05, 0], .013, '#ffffff!', 4)) : w === 'no' ? G(rod([-.045, -.045, 0], [.045, .045, 0], .013, '#ffffff!', 4), rod([.045, -.045, 0], [-.045, .045, 0], .013, '#ffffff!', 4)) : B(.09, .014, .01, '#ffffff!', 0, -.007, 0); ic.at(box_.position.x, box_.position.y + .1, -1.84); s.add(box_, on, ic); return { on, ic, i }; }); s.add(B(1.6, 1.42, .05, '#0d0820', x, 1.86, -1.97)); return cells; };
    const J = mkB('j', -.78), A = mkB('a', .98); s.prop('bJ', G(B(1.5, 1.3, .02, '#ffffff@.01', -.78, 1.9, -1.8))); s.prop('bA', G(B(1.5, 1.3, .02, '#ffffff@.01', .98, 1.9, -1.8))); const sj = PR.digi(t => { const c = s.ctl(t); return c.on('js') ? 8 : c.on('jg') ? Math.max(8, 15 - Math.floor(Math.max(0, c.cue('jg') - .2) * 6)) : c.on('k15') ? 15 : 0; }, .62, .4, -.72, 1.0, 1.02, 0, { c: '#ffb06b' }), sa = PR.digi(t => { const c = s.ctl(t); return c.on('as') ? 13 : c.on('k15') ? 15 : 0; }, .62, .4, .72, 1.0, 1.02, 0, { c: '#7ff0ff' }); sj.position.y = sa.position.y = .78; s.prop('sj', sj); s.prop('sa', sa); PR.crowd(s, 1, { x0: -1.7, x1: 1.7, z0: 2.7, n: 5, yaw: 180, sit: .3, seed: 8, y0: -.75 }, randSpec);
    s.cams.wide = { eye: [0, 2.0, 6.6], look: [0, 1.7, -.4], fov: 40 };
    return (t, c) => { const f = (cs, k15, g, lim) => cs.forEach(({ on, ic, i }) => { const v = i < 15 ? c.cue(k15) > i * .035 : c.cue(g) > (i - 15) * lim; on.visible = ic.visible = v; }); f(J, 'k15', 'jg', .11); f(A, 'k15', 'ag', .2); };
  },
  shots: `
1 wide push | josh:grin+fist, amara:smile | tag:josh~JOSH^1.3 ; tag:amara~AMARA^1.3 ; #fanfare
.@nine cu amara crash | amara:smug+cross | #ding
.@Here's cu josh | josh:shock+gasp2 | #scratch
2 ins bJ d1.1 | - | box:26 questions~white~330 ; #tick
.@Right mcu amara | amara:smile+count | list:Right  +1~Wrong  −1~Blank  0 ; #right ; #wrong@minus ; #tick@Blank
3 wide | josh:grin+type, amara:focus+type | !k15 ; #count
.@Josh cu josh push | josh:evil+typefast | #type
4 ins bJ d1.05 crash | josh:star+cheer | !jg ; box:11 guesses, 2 right~white~330 ; #slot
.@Seventeen cu josh | josh:worry+look>bJ | pop:17 − 9~white~400~180 ; #tick@minus
.@Eight ins sj d1.8 crash | - | !js ; pop:8~red~360~260 ; #wrong
5 cu amara push | amara:think+chin | !ag ; #wrong
.@stopped mcu amara | amara:closed+stop | stamp:STOP~red~420 ; #thud
.@Thirteen ins sa d1.8 crash | amara:smug+cross | !as ; pop:13~green~360~260 ; #right
6 cu josh shake | josh:cry+beg
7 cu amara | amara:smug+shrug
8 ins bJ d1.1 | - | box:⅕ × 1 − ⅘ × 1 = −0.6~yellow~330 ; #tick
.@half wide | josh:sad+facepalm, amara:smile+pointup | #wah
9 two josh,amara y10 push | amara:grin+thumbs, josh:dead+droop | #ding
.@thirteen cu amara crash | amara:laugh+cheer | big:13~green ; conf ; #cheer
`,
};

D2.A11 = {
  mood: 'nightin', title: 'HE SAID "UM"\n11 TIMES. *HE GOT IN.*', end: { mode: 'hire', who: 'jas', arm: 'wave' }, stk: { q: 'Tell me about a time you showed initiative.', top: '#e3a12e', skin: '#a86f4a' }, music: 'quirky*.9',
  cast: { harry: ['s1 h:side/brown t:suit/royal/white/red l:slate', -.85, -.35, 0, { base: 'sit', seat: .46, to: 'cam', arm: 'desk' }], jas: ['s5 h:turban/black t:hoodie/yellow l:navy hat:turban/teal beard:black', .85, -.35, 0, { base: 'sit', seat: .46, to: 'cam', arm: 'desk' }] },
  set(s) {
    s.add(PR.floor(12, 8, '#8a6a52'), PR.wall(4, 5, '#5a6f94', -2.05, -2.0, 0, { skirt: '#3d4d6b' }), PR.wall(4, 5, '#b8643c', 2.05, -2.0, 0, { skirt: '#83402a' }), B(.12, 5, 4.2, '#f4f1ec', 0, 0, 0)); s.add(PR.table(1.4, .6, .74, '#d9d2c4', { x: -.85, z: .25 }), PR.table(1.4, .6, .74, '#7a4a2f', { x: .85, z: .25 }), PR.chair(-.85, -.4, { c: '#3a3d48' }), PR.chair(.85, -.4, { c: '#8a5a34' }), PR.laptop('hire', -.85, .74, .3, PI, { o: { q: 'Why Barclays?' } }), PR.laptop('hire', .85, .74, .3, PI, {}));
    s.add(...N(6, i => PR.pic('BE PERFECT', .5, .34, -2.6 + (i % 3) * .62, 1.7 + Math.floor(i / 3) * .5, -1.92, 0, '#e9e4d8')), PR.pic((g, w, h) => { g.fillStyle = '#ffd98a'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8202f'; g.beginPath(); g.arc(w / 2, h * .55, h * .3, 0, TAU); g.fill(); }, .8, .6, 1.4, 2.0, -1.92, 0), PR.plant(2.3, -1.5, { h: 1.1 }), PR.lampF(.35, -1.5, { c: '#ffd98a' }), PR.shelf(-2.5, -1.75, { h: 1.3, w: .9 })); const bunt = N(11, i => poly([[-.09, 0], [.09, 0], [0, -.2]], .01, ['#ffd23f', '#e58aa8', '#5fa3a6'][i % 3], .5 + i * .24, 2.95 - .12 * sin(i / 10 * PI), -1.9)); s.add(bunt);
    const scr = s.prop('scr', PR.paper('text', { t: 'I AM\nPASSIONATE\nABOUT\nFINANCE', max: .2, font: 'Type' }, -1.42, 1.32, .5, .42, .56)); scr.ry(-.35); s.add(rod([-1.42, .74, .5], [-1.42, 1.05, .5], .012, '#777')); const post = s.prop('post', texq(.3, .3, (g, w, h) => { g.fillStyle = '#ffe45c'; g.fillRect(0, 0, w, h); ['• cake stall', '• sold out', '• 11am: x2'].forEach((l, i) => { block(g, l, w * .08, h * (.12 + i * .27), w * .86, h * .24, { font: 'Hand', al: 'left' }); }); }, 1.42, 1.16, .5, .3)); s.add(rod([1.42, .74, .5], [1.42, 1.02, .5], .012, '#777'));
    const stall = s.prop('stall', G(PR.table(1.6, .6, .8, '#f4f1ec', {}), B(1.7, .5, .02, '#e58aa8', 0, .28, .31), sign('CAKES', .9, .26, { bg: '#e58aa8', c: '#fff', d: 0 }, 0, .55, .33), ...[-1, 1].map(q => B(.05, 2.1, .05, '#fff', q * .78, 0, 0)), ...N(6, i => B(.27, .04, .7, i % 2 ? '#fff' : '#e58aa8', -.67 + i * .27, 2.1, 0)))).at(6, 0, 0); s.add(PR.floor(8, 8, '#8fc46a').at(7.9, .005, 0), PR.wall(8, 5, '#9fd4f2', 6.5, -2.2)); const ck = N(5, i => PR.cake(.2, .14, { ice: ['#e58aa8', '#7a4a2f', '#ffd23f', '#5fa3a6', '#b5283a'][i], n: 1, candle: 0 }).at(5.42 + i * .29, .8, .05)); s.add(ck); const pr = s.prop('price', texq(.5, .34, (g, w, h, t) => { g.fillStyle = '#1b1626'; g.fillRect(0, 0, w, h); block(g, s.cue('dbl', t) >= 0 ? '£4' : '£2', 0, 0, w, h, { font: 'Marker', c: s.cue('dbl', t) >= 0 ? '#ffd23f' : '#fff' }); }, 6.55, 1.35, .3, 0, { key: t => String(s.cue('dbl', t) >= 0) })); s.extra('s2 h:mop/ginger t:sweater/purple l:navy', 5.0, .75, 120); s.extra('s7 h:pony/black t:sweater/red l:char', 7.05, .8, -125); s.extra('s1 h:spiky/blond t:sweater/royal l:brown', 4.55, .1, 95); s.extra('s4 h:afro/black t:sweater/mint l:navy', 7.5, .15, -95); s.mark('stall', 6, -.45, 0); s.cam('stall', [6, 1.9, 5.4], [6, 1.35, 0], 36); s.cams.wide = { eye: [0, 1.75, 5.9], look: [0, 1.4, 0], fov: 36 };
    return (t, c) => { ck.forEach((m, i) => m.visible = !(c.cue('sell') > i * .16)); if (c.on('tw')) { const k = (c.cue('tw') * 1.1) % 1; s.P.harry.xtra = { ex: k < .8 ? lerp(-1, 1, k / .8) : lerp(1, -1, (k - .8) / .2) }; } else s.P.harry.xtra = null; };
  },
  shots: `
1 wide push | harry:proud, jas:smile | tag:harry~HARRY^1.4 ; tag:jas~JAS^1.4
.@um cu jas crash | jas:cringe+talk | cnt:0~11~ums~1 ; #count
.@got cu jas | jas:happy+cheer | #right
2 mcu harry push | harry:proud+pointup
.@Word ins scr p4 d1.2 crash | - | #type ; box:Word perfect~white~330
3 cu harry F push | harry:nerv+desk+level | #click@passionate ; #click@about ; #click@finance
4 xcu harry F | harry:wow+desk | !tw ; #type
.@Left#2 xcu harry F d.85 | harry:wow | #type ; #ding
.@typewriter mcu harry | harry:nerv+type | #type ; bub:harry~*ding*
5 mcu jas push | jas:smile+present
.@three ins post p4 d1.3 crash | - | #pop ; box:3 bullet points~yellow~330
6 cu jas push | jas:think+talk | pop:um~white~380~170 ; #drop
.@cake cam stall push | jas:at>stall+stand+grin+cheer | #whoosh ; crowd:jump
.@sold cam stall d.8 | jas:laugh+clap | !sell ; #cash ; pop:SOLD OUT~green~400~160
.@doubled ins price p6 d1.6 crash | jas:evil+rub | !dbl ; #cash
7 cu harry F | harry:at>-.85/-.35/0, harry:sad+droop, jas:at>.85/-.35/0+sit=.46+grin+wave | pop:perfect~red~390~150
.@other cu jas | jas:laugh+talk | pop:real~green~390~180 ; #ding
8 ins post p4 d1.15 | - | stamp:BULLETS, NOT SCRIPTS~green~1010 ; #stamp
.@Then wide | jas:grin+talk, harry:think+talk | pop:Out loud × 10~yellow~400~140 ; #count
`,
};
D2.A12 = {
  mood: 'day', title: '"I DON\'T KNOW"\n*GOT THE JOB*', ho: { size: 108 }, end: { mode: 'puzzle', who: 'nina', arm: 'cheer', extra: s => PR.llama({ rug: '#e2702d' }).at(-.15, 0, .6).ry(.4).sc(.75).in(s) }, stk: { q: 'Population of Peru, roughly?', a: ['12', '34 million', '340 million'], ok: 1 }, music: 'folk',
  cast: { callum: ['s1 h:quiff/sand t:suit/char/white/royal l:char', -.85, .55, 160, { base: 'sit', seat: .46, to: 'int' }], nina: ['s4 h:curly/chest t:sweater/orange l:navy lash', .8, .55, 200, { base: 'sit', seat: .46, to: 'int' }], int: ['s8 h:bob/grey t:shirt/white tie:wine l:slate g:square', 0, -1.0, 0, { base: 'sit', seat: .48, to: 'callum', arm: 'deskfold' }] },
  set(s) {
    s.add(PR.floor(16, 6, '#7fae5a').at(0, -.01, 0), ...N(6, i => B(9 - i * .9, .45, 1.1, i % 2 ? '#86b862' : '#76a853', 0, i * .42, -3.6 - i * .95)), ...N(6, i => B(9 - i * .9, .1, .12, '#b9ad94', 0, .36 + i * .42, -3.05 - i * .95)), PR.mount(-3.2, -11, { r: 4, h: 8.5, c: '#5f8a6a', snow: 0 }), PR.mount(1.6, -12, { r: 3.4, h: 10, c: '#4f7a66', snow: '#f4f8ff', n: 5 }), PR.mount(5, -11.5, { r: 3.8, h: 7.5, c: '#6c957a', snow: 0 }), PR.cloud(-2.6, 5.6, -8, 1.1), PR.cloud(2.8, 6.4, -8.5, .9)); for (let i = 0; i < 6; i++) s.add(B(.7, .5, .6, '#c9bda2', -2.8 + i * 1.1, .42 + (i % 3) * .42, -4.6 - (i % 3) * .95), wedge(.75, .3, .7, '#8a6a3c', -2.8 + i * 1.1, .92 + (i % 3) * .42, -4.6 - (i % 3) * .95));
    const wl = s.prop('wl', G(B(5.6, 4.4, .14, '#e3ddd0'), sign('DRW', 1.3, .5, { bg: '#1e1e26', c: '#fff', font: 'InterX' }, 0, 3.0, .1), PR.clock(1.8, 2.4, .1, { r: .24 })).at(0, 0, -2.0)); s.add(PR.floor(5.6, 5, '#a9825a').at(0, .005, .4), PR.desk(0, -.35, { w: 2.0, c: '#5b3a26', ry: PI }), PR.chair(-.85, .62, { ry: PI - .3, c: '#3a3d48' }), PR.chair(.8, .62, { ry: PI + .3, c: '#3a3d48' }), PR.swivel(0, -1.05));
    const ll = [[-1.75, -1.5, 60, '#e2702d', '#f4e6d0'], [1.75, -1.35, -50, '#2f7f86', '#c9925a'], [2.2, .2, -80, '#b5283a', '#6b4a35']].map(([x, z, r, rug, c]) => { const l = PR.llama({ rug, c }).ry(r * PI / 180); l.t = [x, z]; s.add(l); return l; }); s.prop('ll', ll[0]); s.prop('ll2', ll[1]); s.cams.wide = { eye: [0, 2.2, 6.4], look: [0, 1.5, -.5], fov: 42 }; const lan = s.prop('lan', G(T(.16, .018, '#2a54e8', 0, 0, 0, 14), B(.2, .28, .012, '#fff', 0, -.46, 0), B(.2, .08, .014, '#2a54e8', 0, -.26, 0))).at(0, 1.35, -.2);
    return (t, c) => { const f = c.k('peru', .55, ei); wl.rotation.x = -f * PI / 2; wl.position.z = -2.0; ll.forEach((l, i) => { const k = eo((c.cue('llama') - i * .15) / .8); l.visible = c.on('llama') && c.cue('llama') > i * .15; l.position.set(l.t[0] + (l.t[0] > 0 ? 3 : -3) * (1 - k), 0, l.t[1]); PR.step(l, k < 1 ? t : 0, 12, k < 1 ? .5 : 0); l.head.rotation.x = .1 * sin(t * 2 + i * 2); l.head.rotation.z = .12 * sin(t * 5 + i) * (c.on('chew') ? 1 : .3); }); lan.visible = c.on('lan') && c.cue('lan') < 1.4; lan.rotation.y = t * 3; };
  },
  shots: `
1 two callum,nina push | callum:smug+hip1, nina:worry | tag:callum~BLUFFER^1.3 ; tag:nina~HONEST^1.3
.@bluffed cu callum crash | callum:grin+pointcam | #zap
.@One#2 cu nina | nina:blush+shrug | #pop
.@Guess ins lan p4 d1.4 F | - | !lan ; #spark ; pop:Who got it?~yellow~400~130
2 cu int push | int:sus+deskfold
.@Peru wide crash | int:smile+present, callum:shock, nina:wow | !peru ; #whoosh ; #boom
3 cu callum push | callum:sweat+think
.@Twelve xcu callum | callum:proud+pointup | big:12~red ; #thud
4 mcu int | int:sus+desk
5 cu callum | callum:grin+thumbs
.@people wide | callum:proud+cheer, int:shock+facepalm, nina:cringe+facepalm | !llama ; #boing
6 cu nina push | nina:smile+shrug | #ding
.@bigger mcu nina | nina:think+count | box:Portugal: about 10m~white~330 ; #tick
.@smaller mcu nina | nina:focus+pointup | box:Spain: about 49m~white~330 ; #tick
.@thirty cu nina crash | nina:grin+present | big:30M~green ; #ding
7 cu int | int:happy+thumbs2 | big:34M~yellow ; #right
8 mcu int push | nina:proud+hips, int:smile+clap | pop:The end of an answer~red~390~100
.@start cu nina push | nina:laugh+fist | pop:The start of one~green~390~120 ; conf ; #cheer
9 two callum,ll y-10 | callum:think+look>ll+chin, int:tired | !chew ; bub:ll~... ; #goat
`,
};
D2.A13 = {
  mood: 'storm', look: { exp: 1.28, sky: [.42, .46, .6] }, title: 'HE LOST £200.\n*HE GOT HIRED.*', end: { mode: 'hire', who: 'rafi,int', arm: ['thumbs', 'cross'] }, stk: { q: 'What is your biggest failure?', top: '#6d7038', skin: '#d9a066' }, music: 'sad*1.1',
  cast: { seb: ['s2 h:slick/blond t:suit/sky/white/pink l:sky', -.8, -.1, 20, { to: 'int' }], rafi: ['s3 h:mop/black t:hoodie/olive l:char f:grey bags', .8, -.1, -20, { to: 'int' }], int: ['s7 h:long/black t:suit/black/white/black l:black lash hat:top/black', 0, -1.25, 0, { to: 'seb' }] },
  set(s) {
    s.add(PR.floor(16, 14, '#4f6b4a'), PR.wall(16, 7, '#3d4658', 0, -6), ...N(9, i => PR.tree(-6 + i * 1.5, -4.6 - (i % 2) * .6, { h: 2.6 + (i % 3) * .5, c: '#2f4a3a', k: 1 })), ...N(6, i => R(.5, .62 + (i % 2) * .2, .14, '#7d8492', -4 + i * 1.6 + (i > 2 ? 1 : 0), 0, -3.2, .06).rz((i % 3 - 1) * .06)), ...N(15, i => B(.05, .8, .05, '#1e222c', -5 + i * .72, 0, -4.1)), B(11, .05, .05, '#1e222c', 0, .72, -4.1));
    const gr = s.prop('grave', G(R(.62, .72, .16, '#9aa1ad', 0, 0, 0, .14), texq(.54, .5, (g, w, h) => { block(g, 'HERE LIES', w * .1, h * .06, w * .8, h * .22, { font: 'Serif', c: '#2c313c' }); block(g, '£200', w * .08, h * .28, w * .84, h * .42, { font: 'Serif', c: '#2c313c' }); block(g, 'gone at 3 a.m.', w * .1, h * .72, w * .8, h * .16, { font: 'Hand', c: '#2c313c' }); }, 0, .36, .084, 0, { cut: true }), R(.6, .12, .9, '#5b4632', 0, 0, .55, .05), ...N(5, i => S(.045, ['#e58aa8', '#fff', '#ffd23f'][i % 3], -.2 + i * .1, .15, .4 + (i % 2) * .15, 0)))).at(0, 0, .75); const cof = s.prop('cof', G(poly([[-.12, -.32], [.12, -.32], [.2, .12], [.1, .32], [-.1, .32], [-.2, .12]], .14, '#5b3522'), sign('£', .16, .2, { d: 0, bg: '#d9a92f' }, 0, 0, .08)));
    const frog = s.prop('frog', PR.coin(.26, (g, w, h) => { g.fillStyle = '#3f9f4a'; g.beginPath(); g.ellipse(w / 2, h * .6, w * .32, h * .24, 0, 0, TAU); g.fill(); for (const q of [-1, 1]) { g.fillStyle = '#3f9f4a'; g.beginPath(); g.arc(w / 2 + q * w * .17, h * .36, w * .11, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2 + q * w * .17, h * .35, w * .07, 0, TAU); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(w / 2 + q * w * .17, h * .36, w * .035, 0, TAU); g.fill(); } g.strokeStyle = '#1f5a2a'; g.lineWidth = w * .025; g.beginPath(); g.arc(w / 2, h * .56, w * .16, .2, PI - .2); g.stroke(); })).at(.02, 1.5, .4); const rn = PR.rain(110, 8, 5, 4, { sp: 9, slant: .5 }); s.add(rn); rn.position.z = -3.5; const umb = G(C(.02, .62, .26, '#1e1e26', 0, .0, 0, 10, { ds: true }), C(.012, .012, .8, '#8a8d96', 0, -.56, 0, 5)); s.prop('umb', umb, [0, .56, 0, 0, 0, 0, 1]); const note = s.prop('rule', PR.paper('text', { t: '1. Nothing after midnight\n2. Write down why FIRST', max: .16, font: 'Hand' }, 0, 0, 0, .34, .4), [0, .14, .06, -.1, 0, 0, 1]); note.at(0, -5, 0); const phn = s.prop('phn', PR.phone((g, w, h, q) => { g.fillStyle = '#0a0f16'; g.fillRect(0, 0, w, h); block(g, '03:00', w * .1, h * .05, w * .8, h * .14, { font: 'Mono', c: '#fff' }); PR.chart({ up: -1, c: '#ff5a5a', seed: 6, bg: 'rgba(0,0,0,0)' })(g, w, h, q); block(g, '−£200', w * .06, h * .78, w * .88, h * .16, { font: 'InterX', c: '#ff5a5a' }); }, 0, 0, 0, { h: .34 }), [0, -.05, .05, 0, 0, 0, 1]); phn.at(0, -5, 0); const crow = G(S(.09, '#15151c', 0, .1, 0, 1).sc(.8, .9, 1.3), S(.06, '#15151c', 0, .2, .09, 1), C(0, .02, .07, '#e2a02d', 0, 0, 0, 4).rx(PI / 2).at(0, .19, .14)).at(-.25, .72, .72); s.add(crow);
    s.cams.wide = { eye: [0, 1.9, 6.8], look: [0, 1.25, -.1], fov: 38 }; return (t, c) => { rn.run(t); gr.visible = c.on('grave'); const k = back(c.cue('grave') / .3); gr.scale.set(1, Math.max(.01, k), 1); frog.visible = c.on('frog') && !c.on('nofrog'); frog.rotation.y = c.cue('frog') * 4; crow.visible = c.on('crow'); crow.rotation.y = .5 * sin(t * 2); cof.visible = false; };
  }, hold0: { int: 'umb' },
  shots: `
1 wide push | seb:proud+hips, rafi:sad, int:neutral+brolly | #thunder
.@truth cu rafi crash | rafi:blush+scratch | #thud
.@embarrassing cu rafi | rafi:cringe+facepalm
.@job mcu rafi | rafi:grin+shrug | #ding
2 cu seb push | seb:closed+heart | #spark
.@care xcu seb | seb:cry+heart | bub:seb~too much. ; #squeak
3 cu int push | int:bored | cnt:0~9~times today~.6 ; #count
4 cu rafi | rafi:sad+droop | !grave ; pop:−£200~red~390~200 ; #cash
.@coin ins frog p4 d1.5 crash | - | !frog ; #boing
.@three ins phn p4 d1.2 | rafi:tired+show+hold=phn | !nofrog ; #flatline
5 wide | seb:cringe, int:shock, rafi:cringe | !crow ; #wind
6 cu rafi push | rafi:focus+talk1+drop
.@Nothing ins rule p4 d1.2 | rafi:focus+show+hold=rule | #scrib
.@before cu rafi | rafi:smile+pointup | #ding
7 cu int push | int:smile+brolly | pop:Everyone's lost money~white~390~100
.@next two int,rafi y10 | int:happy+brolly, rafi:smile+drop | pop:What did you do next?~yellow~390~110
8 ins grave p14 d1.2 | seb:sad+droop | list:Real mistake~Real fix~30 seconds ; #stamp ; #stamp@fix ; #stamp@thirty
`,
};
D2.A14 = {
  mood: 'gold', title: 'MET *40* PEOPLE.\nGOT NOTHING.', end: { mode: 'streak', who: 'isla,analyst', arm: ['wave', 'eat'] }, music: 'waltz',
  cast: { fred: ['s1 h:quiff/blond t:suit/royal/white/orange l:royal lan:orange/FREDDIE', -1.1, .3, 60, { to: 'cam' }], isla: ['s6 h:braids/dark t:dress/forest/gold lash', 2.6, .4, -30, { to: 'analyst' }], analyst: ['s8 h:wild/black t:shirt/sky tie:navy l:char bags', 3.55, -.35, 12, { to: 'isla', x: 'tired' }], waiter: ['s4 h:slick/black t:tux/black/white bow l:black', -.2, -.6, 20, { to: 'cam', arm: 'show' }] },
  set(s) {
    s.add(PR.room(12, 7, 5, { f: '#7a4a35', w1: '#f0dfc0', skirt: '#b08a50', rail: '#d9a92f', left: 0, right: 0 }), ...[-4, -1.3, 1.4, 4.2].map(x => PR.curtain(.7, 4.2, '#7a1f35', x, .2, -3.35)), ...[-2.6, 0.05, 2.8].map(x => PR.win(x, 1.1, -3.42, 0, { w: 1.5, h: 2.6, night: 1, city: 1, f: '#d9a92f' })), sign('MORGAN STANLEY  ·  MEET THE TEAM', 3.4, .36, { bg: '#1b2a4a', c: '#f2d9a0', font: 'Serif' }, 0, 4.25, -3.38)); for (const x of [-1.6, 2.4]) { const g = G(...N(10, i => S(.06, '#fff3c4!', cos(i / 10 * TAU) * .45, 0, sin(i / 10 * TAU) * .45, 0)), T(.45, .025, '#d9a92f', 0, -.06, 0, 18).rx(PI / 2), C(.01, .01, 1.4, '#d9a92f')).at(x, 3.6, -.8); s.add(g); }
    PR.crowd(s, 2, { x0: -4.6, x1: 1.9, z0: -1.3, dz: -1.0, dy: 0, n: 7, seed: 44, pal: ['navy', 'char', 'slate', 'wine', 'forest', 'grey', 'brown'], jit: .35, act: 'idle' }, randSpec); s.add(PR.table(1.5, .75, .82, '#f4f1ec', { x: 3.55, z: .35 }), B(1.52, .6, .77, '#fffaf0', 3.55, .2, .35)); const rolls = N(12, i => R(.16, .06, .06, i % 2 ? '#d99a4a' : '#e0a85a', 3.1 + (i % 4) * .19, .87 + Math.floor(i / 4) * .06, .5 - Math.floor(i / 4) * .02, .025)); s.prop('rolls', G(C(.44, .38, .025, '#d9d9e0', 3.38, .835, .48, 16).sc(1, 1, .5).at(3.38, .835, .48), ...rolls)); s.add(PR.plant(4.55, -.5, { h: 1.5, pot: '#d9a92f' })); const tray = s.prop('tray', G(C(.24, .24, .015, '#d9d9e0', 0, 0, 0, 14), ...N(5, i => PR.pint(cos(i * 1.26) * .13, .015, sin(i * 1.26) * .13)))); tray.at(0, -5, 0); s.p.tray.grip = [0, .02, .04, 0, 0, 0, 1]; const cv = s.prop('cv', PR.envelope("ISLA'S CV", { w: .5 }), [0, .06, .06, 0, 0, 0, 1]); cv.at(0, -5, 0); s.cam('hall', [-1.2, 1.9, 6.4], [-1.2, 1.45, -.3], 40); s.cams.wide = s.cams.hall; s.cam('corner', [3.1, 1.75, 5.2], [3.1, 1.4, 0], 34);
    return (t, c) => { rolls.forEach((r, i) => r.visible = !(c.cue('eat') > i * .09)); };
  }, hold0: { waiter: 'tray' },
  shots: `
1 cam hall push | fred:grin+wave, crowd:sway | #laugh:.4
.@forty mcu fred L crash | fred:evil+rub | cnt:0~40~people met~.8 ; #count
.@One#2 two isla,analyst push | isla:smile+wave, analyst:tired | pop:1~green~380~260 ; #ding
2 cam hall | fred:run>1.6/.6~1.6, fred:grin | #whoosh ; lines
.@Handshake cu fred | fred:at>.2/.4/20, fred:grin+give | list:Name~Handshake~LinkedIn~NEXT ; #click ; #click@linkedin ; #whoosh@next
.@Next mcu fred whip | fred:at>-2.2/.5/-20, fred:laugh+pointcam
3 cu fred push | fred:star+give | crowd:fred
.@What#2 two fred,waiter | fred:at>-.95/.2/40, fred:grin+talk1, waiter:sus+show+look>fred
4 cu waiter push | waiter:flat+show | pop:Connection #23~yellow~390~110
.@waiter mcu waiter crash | waiter:bored+show, fred:shock | stamp:WAITER ; #badum
5 cam corner push | isla:think+look>analyst, analyst:nerv+eat | #tiptoe
.@hiding cu analyst | analyst:scared+eat | #chew ; !eat
6 cu isla push | isla:smile+talk1
7 cu analyst push | analyst:dead+rest | pop:MONDAY~red~390~190 ; #thud
8 two isla,analyst y10 | isla:laugh+talk, analyst:laugh+talk1 | cnt:0~20~minutes~1 ; #laugh
.@He ins cv p4 d1.4 crash | analyst:grin+show+hold=cv | #paper
.@ran ins rolls p34 d1.3 | - | !eat ; #chew
9 cu fred | fred:at>-1.1/.3/10, fred:sad+droop | pop:A handshake~red~390~130
.@person two isla,analyst y-10 | isla:grin+cheer, analyst:smile+thumbs2 | pop:A person~green~390~150 ; #right
10 cu isla push | isla:smug+cross+look>cam | #tick
`.replace('#tiptoe', '#squeak'),
};
export default D2;
