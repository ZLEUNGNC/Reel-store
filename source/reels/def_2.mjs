import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const max0 = x => Math.max(0, x);
// a pull-up banner with a firm's name in plain letters
const popup = (tx, bg, c, x, z, ry = 0, sub = 'HIRING', font = 'InterX') => G(R(.95, .06, .3, '#5a5f6e', 0, 0, 0, .02), R(.9, 2.1, .03, bg, 0, .05, 0, .01), texq(.8, 1.9, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); block(g, tx, w * .04, h * .08, w * .92, h * .24, { font, c }); g.fillStyle = c; g.fillRect(w * .1, h * .36, w * .8, h * .008); block(g, sub, w * .08, h * .42, w * .84, h * .3, { font: 'InterB', c }); U.logo(g, w * .5, h * .9, w * .13, { al: 'center', c1: c, c2: c, m: c }); }, 0, 1.1, .02, 0, { res: 420 })).at(x, 0, z).ry(ry);
const bln = (x, y, z, c, r = .2) => G(S(r, c, 0, 0, 0, 2).sc(1, 1.15, 1), C(.02, .035, .04, c, 0, -r * 1.2, 0, 6), rod([0, -r * 1.2, 0], [.03, -r * 1.2 - .7, 0], .004, '#fff')).at(x, y, z);
D2['201'] = {
  mood: 'warm', title: "He went as an *Optiver* recruiter. Their test is 80 maths questions in 8 minutes, so *nobody's been to the toilet.*", hook: false, end: { mode: 'oa', who: 'rio,girl', arm: ['pointcam', 'eat'] }, stk: { qs: [['7 × 8', ['54', '56', '63', '48'], 1], ['17 × 6', ['96', '102', '112', '108'], 1]], per: 1 }, music: 'house', look: { key: [1.25, 1.1, 1.0], sky: [.55, .5, .62] },
  cast: { rio: ['s4 h:crop/black t:puffer/orange txt:OPTIVER l:navy hat:cap/orange/OPTIVER lan:orange/OPTIVER f:orange', .62, .55, -30, { to: 'a' }], a: ['s1 h:long/brown t:vest/red/white l:stripe beard:brown'.replace('l:stripe', 'l:black'), -.7, .45, 40, { to: 'rio' }], b: ['s6 h:long/black t:dress/purple hat:witch/purple lash lips:red', 9, .5, 40, { to: 'rio' }], girl: ['s2 h:braids/blond t:vest/brown/tan l:brown hat:viking/grey lash', 9, -.9, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.2, { f: '#d8c8a8', w1: '#6fb0a0', skirt: '#f4ead8' }), R(3.6, .9, .6, '#f4f1ec', -.6, 0, -2.6, .03), B(3.7, .06, .7, '#5a3a26', -.6, .9, -2.6), ...N(4, i => R(.7, .7, .35, '#f4f1ec', -2.0 + i * .74, 2.0, -3.1, .03)), popup('OPTIVER', '#ff7a1a', '#ffffff', -2.05, -1.6, .35, '80 QUESTIONS\n8 MINUTES\n0 MERCY'), bunting(-3, 3, 4.0, -2.8, ['#ff7a1a', '#ffffff', '#2f5bff']), stkLogo(1.1, -.4, 3.45, -3.42, 0, { bg: '#2f5bff', glow: 1 })); const fr = G(R(1.05, 2.3, .8, '#e6e9ee', 0, 0, 0, .06), B(1.06, .02, .82, '#aab0bc', 0, 1.5, 0), rod([-.42, 1.65, .44], [-.42, 2.1, .44], .02, '#8a90a0')).at(1.75, 0, -2.3); s.add(fr); const lb = s.prop('lbd', G(R(.86, 1.12, .02, '#fffdf4', 0, -.56, 0, .01), texq(.8, 1.05, (g, w, h) => { g.fillStyle = '#ff7a1a'; g.fillRect(0, 0, w, h * .18); block(g, 'LEADERBOARD', w * .05, h * .02, w * .9, h * .14, { font: 'InterX', c: '#fff' });[['1 VIKING', '71'], ['2 RIO', '70'], ['3 BISCUIT 🐶', '12'], ['4 WITCH', '3'], ['5 PIRATE', '-1']].forEach((q, i) => { if (i === 2) { g.fillStyle = '#fff0b0'; g.fillRect(0, h * (.2 + i * .155), w, h * .15); } block(g, q[0].replace(' 🐶', ' (DOG)'), w * .05, h * (.22 + i * .155), w * .66, h * .11, { font: 'InterB', c: '#1b1626', al: 'left' }); block(g, q[1], w * .76, h * (.22 + i * .155), w * .2, h * .11, { font: 'InterX', c: '#1b1626' }); }); }, 0, 0, .015, 0, { res: 520 }), ...[-1, 1].map(q => S(.04, '#2f5bff', q * .36, .5, .03, 1)))).at(1.75, 1.85, -1.86); s.add(lb); const dg = PR.dog({ c: '#d9a066', c2: '#f6ead6', col: '#ff7a1a' }).at(.75, 0, -1.4); dg.ry && dg.ry(-.3); s.add(dg); const bl = N(14, i => { const m = bln(-2.6 + (i * .83 % 5.2), 2.9 + (i % 4) * .28, -1.4 - (i % 3) * .5, ['#ff7a1a', '#ffffff', '#2f5bff', '#ffd23f'][i % 4]); s.add(m); return m; }); s.prop('blx', G(B(2, 1.2, .02, '#ffffff@.01', 0, 2.5, -1.4))); s.add(s.p.blx); s.prop('sw', G(C(.12, .12, .04, '#ffd23f', 0, 0, 0, 18).rx(PI / 2), C(.1, .1, .045, '#ffffff', 0, 0, 0, 18).rx(PI / 2), rod([0, 0, .03], [.05, .06, .03], .008, '#e0383e'), C(.02, .02, .05, '#8a8d96', 0, .12, 0, 8)), [0, .1, .06, 0, 0, 0]).at(0, -6, 0); const ph_ = G(poly([[-.36, 0], [.36, 0], [.24, .24], [0, .34], [-.24, .24]], .12, '#1b1626'), R(.6, .1, .5, '#1b1626', 0, -.03, -.02, .04), S(.06, '#ffffff', 0, .15, .08, 1), rod([-.09, .05, .075], [.09, .1, .075], .012, '#ffffff'), rod([.09, .05, .075], [-.09, .1, .075], .012, '#ffffff')); let pa = 0; const dgt = PR.digi(t => { const c = s.ctl(t); const q = c.cue('six'); return q < 0 ? '6' : String(Math.max(0, 6 - Math.floor(q * 1.4))); }, .6, .6, -.05, 2.35, .1, 0, { bg: '#1b1626', c: '#ff8a2a', font: 'InterX' }); s.add(dgt); s.prop('crp', C(.07, .07, .015, '#ffd98a', 0, 0, 0, 10), [0, .04, .06, 1.2, 0, 0]).at(0, -6, 0); const pz = N(6, i => G(R(.62, .07, .62, '#e8d5b0', 0, 0, 0, .01), texq(.5, .2, (g, w, h) => block(g, 'PIZZA', 0, 0, w, h, { font: 'Anton', c: '#c8202f' }), 0, .075, 0, 0, { cut: true }).rx(-PI / 2)).at(-.55 + (i % 2) * .02, i * .075, .95)); s.add(pz); s.prop('slc', G(poly([[-.09, .1], [.09, .1], [0, -.16]], .02, '#f2c14e'), S(.02, '#c8202f', .02, .04, .02, 0), S(.02, '#c8202f', -.03, -.02, .02, 0)), [0, .04, .06, 0, 0, 0]).at(0, -6, 0); s.mark('gl', .35, .75, -10); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; if (!pa && s.P.a) { s.P.a.head.add(ph_); ph_.position.set(0, .27, .06); pa = 1; } bl.forEach((m, i) => m.rotation.z = .08 * sin(t * 1.6 + i)); dgt.visible = vis(c, 'six', 'nosix'); pz.forEach(m => m.visible = c.on('pz')); };
  }, hold0: { rio: 'sw' },
  shots: `
1 wide push | rio:smug+show, a:wow | #ding
.@Their cu rio crash | rio:proud+dust | #thud
.@eighty cu rio | rio:evil+show | #count ; #clock
2 wide crash | rio:evil+pointcam, a:sus | #sting
3 cu a | a:happy+wave | #tick
4 cu rio crash | rio:sus+show | !six ; #clock ; pop:7 × 8~yellow~380~260 ; #boom@seconds
5 cu a crash | a:sweat+fingers | #heart
6 cu rio crash | rio:flat+stop | !nosix ; #wrong
.@Hold wide crash | a:cringe+pocket, rio:smug+hips | #badum
7 cu rio crash | rio:smug+eat+hold=crp | #chew ; pop:9 × 6~yellow~380~270 ; #ding
.@coat wide crash | rio:evil+stop, a:sad+reach | pop:17 × 4~yellow~200~210 ; #wrong
8 ins lbd d1.25 crash | - | #tick ; #bark@dog ; #ding@dog
9 cu b crash | a:at>9/-9, b:at>-.7/.45/40+happy+present | #ding
10 cu rio crash | rio:sus+show | !six ; #clock ; pop:12% OF 50~yellow~380~170
11 cu b | b:nerv+fingers | #heart
12 cu rio crash | rio:flat+shrug | !nosix ; #ding
.@Out cu b crash | b:shock+gasp | pop:6 / 10~red~380~250 ; #boom ; #wah
13 cu girl crash | b:at>9/-9, girl:at>gl+proud+eat+hold=slc | !pz ; box:Midnight~white~330 ; #chew
.@She's wide crash | girl:focus+eat+hold=slc, rio:at>-.75/.4/50+wow+look>girl | pop:71~green~200~260 ; #count
14 cu girl crash | girl:smug+pinch | pop:56~green~380~280 ; #ding ; #fanfare
15 two girl,rio | rio:love+heart, girl:happy+eat+hold=slc | #heart
`,
};
D2['202'] = {
  mood: 'dusk', title: "She went as a *Jane Street* recruiter. They love brain teasers, so *half the party is still outside.*", hook: false, end: { mode: 'puzzle', who: 'pri,b', arm: ['chin', 'headhold'] }, stk: { q: 'Three doors. One party. The host opens an empty one. Do you switch?', a: ['Switch', 'Stay', 'Makes no difference'] }, music: 'quirky', look: { key: [1.3, 1.1, .95], sky: [.62, .58, .74] },
  cast: { pri: ['s5 h:bob/black t:hoodie/forest txt:JANE_STREET l:grey lash g lan:forest/JANE_ST hat:beanie/forest/JANE_STREET', .62, .5, -30, { to: 'a' }], a: ['s2 h:quiff/blond t:tux/black/white l:black cape:red', -.7, .5, 40, { to: 'pri' }], b: ['s8 h:mop/ginger t:tee/yellow l:royal hat:crown/gold', 9, .4, 0, { to: 'pri' }] },
  set(s) {
    s.add(PR.floor(24, 16, '#5a9a4a'), ...N(16, i => B(.42, 1.8, .06, i % 2 ? '#a5744a' : '#96683f', -3.4 + i * .45, 0, -3.4)), PR.tree(-3.0, -4.6, { h: 3.4 }), PR.tree(3.2, -4.8, { h: 3.0 }), house(0, -7.5, { w: 4, h: 3.6, c: '#c86a4a', roof: '#4a3a4a' }), bunting(-3, 3, 3.6, -2.4, ['#1f6b3c', '#ffffff', '#2f5bff']), ...N(9, i => S(.05, '#ffe08a!', -2.8 + i * .7, 3.05 - .25 * sin(i * PI / 8), -1.8, 1)), popup('JANE STREET', '#14402a', '#ffffff', -2.0, -1.7, .35, 'HOW SURE\nARE YOU?', 'Serif'), stkLogo(1.3, 1.6, 1.55, -3.34, 0, { bg: '#2f5bff' }), PR.table(1.5, .7, .8, '#ffffff', { x: 0, z: -.35 }), G(C(.18, .14, .1, '#ffffff', 0, 0, 0, 14), C(.15, .15, .02, '#7fbf5a', 0, .09, 0, 14)).at(-.45, .8, -.2), ...N(6, i => poly([[-.05, 0], [.05, 0], [0, .1]], .01, '#f2c14e', -.2 + i * .07, .81, -.15).rx(-1.2))); const bk = s.prop('gbk', G(R(1.7, 1.15, .06, '#14402a', 0, -.575, 0, .02), ...[-1, 1].map(q => texq(.78, 1.05, (g, w, h) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h); (q < 0 ? ['GUEST BOOK', '', 'let rec sign', '  (g : guest) =', '  match g with', '  | Sure p ->'] : ['  if p > 0.6', '  then write g', '  else ask', '    "how sure?"', '  | _ -> failwith', '    "no pen"']).forEach((l, i) => block(g, l || ' ', w * .06, h * (.05 + i * .15), w * .88, h * .12, { font: i === 0 && q < 0 ? 'Serif' : 'Mono', c: '#1b1626', al: 'left' })); }, q * .41, 0, .035, 0, { res: 460 })))).at(0, 2.05, .25); s.add(bk); const ck = s.prop('cke', G(C(.46, .46, .28, '#ff9ac0', 0, 0, 0, 24), C(.48, .48, .06, '#ffffff', 0, .26, 0, 24), C(.33, .33, .2, '#ffffff', 0, .32, 0, 22), stkLogo(.55, 0, .2, .47, 0, { bg: '#2f5bff', d: .01 }))).at(.05, .8, -.2); s.add(ck); const cn = N(31, i => { const a = i * 2.39996, r = .06 + .4 * Math.sqrt(i / 31); const m = candle(.16, ['#5fb0ff', '#ffd23f', '#4be08a', '#ff8a3a'][i % 4]); m.at(cos(a) * r, r < .3 ? .52 : .32, sin(a) * r).sc(.5, 1, .5); ck.add(m); return m; }); const bd = s.prop('bdd', lab(s, (c, t) => c.on('won') ? '30 / 31' : c.on('ff') ? '£15' : '£10', 1.3, .5, 0, 2.75, -.4, 0, { bg: '#14402a', c: '#ffd23f', font: 'Mono' })); s.add(bd); const lbx = s.prop('cnl', sign('THE BET', 1.1, .24, { bg: '#ffffff', c: '#14402a', font: 'InterX' }).at(0, 3.1, -.4)); s.add(lbx); const cr = mob(s, 1, { x0: -2.4, x1: 2.4, z0: -1.5, n: 6, seed: 909, act: 'cheer' });
    s.add(PR.floor(14, 9, '#4a5a6a').at(20, 0, 0), PR.wall(14, 5, '#a5563f', 20, -2.4), ...N(9, i => B(14, .02, .02, '#8a4432', 20, .3 + i * .5, -2.38)), sign('PARTY', 1.5, .5, { bg: '#ffd23f', font: 'Anton', glow: 1 }, 20, 3.9, -2.3), stkLogo(1.3, 20, 3.3, -2.3, 0, { bg: '#2f5bff', glow: 1 }), popup('JANE STREET', '#14402a', '#ffffff', 21.75, -1.3, -.4, 'BRAIN\nTEASERS', 'Serif'), ...['1', '2', '3'].map((q, i) => G(R(.86, 2.2, .1, ['#2f5bff', '#e0383e', '#1f9d55'][i], 0, 0, 0, .03), S(.05, '#d9a92f', .3, 1.05, .08, 1), sign(q, .5, .56, { bg: '#ffffff', font: 'Anton', d: .02 }, 0, 1.65, .07)).at(18.95 + i * 1.05, 0, -2.2))); const rn = PR.rain(130, 5, 5, 4, { c: '#cfe6ff@.6', len: .32 }).at(20, 0, 0); s.add(rn); s.add(R(2.1, 3.0, .1, '#8a5a34', 40, 0, -1.0, .02), ...[-1, 1].map(q => R(.1, 3.0, 1.5, '#7a4c2a', 40 + q * 1.05, 0, -.3, .02)), B(2.2, .1, 1.5, '#7a4c2a', 40, 3.0, -.3), rod([39, 2.7, -.6], [41, 2.7, -.6], .03, '#c9ccd4'), PR.floor(9, 7, '#5a4a4a').at(40, 0, 0), PR.wall(9, 5, '#3a2f3a', 40, -1.3), stkLogo(1.1, 40, 3.55, -.5, 0, { bg: '#2f5bff' }), ...N(3, i => R(.3, .9, .12, ['#24346b', '#8a4a3a', '#2f7f86'][i], 39.3 + i * .7, 1.75, -.62, .05))); const cb = ['s1 h:long/red t:dress/purple hat:witch/purple lash', 's5 h:buzz/black t:suit/black/white hat:top/black', 's2 h:braids/blond t:vest/brown/tan hat:viking/grey lash', 's7 h:afro/black t:tee/lime', 's4 h:mop/black t:lab/white/sky g', 's3 h:pony/brown t:kit/red/white lash', 's6 h:curly/black t:sweater/gold hat:party/pink', 's8 h:bob/black t:hoodie/orange', 's2 h:crop/brown t:apron/white/red hat:chef/white'].map((q, i) => { const e = s.extra(q + ' l:navy', 39.42 + (i % 3) * .58, .12 - Math.floor(i / 3) * .36, 0, { act: i % 2 ? 'nod' : 'blink' }); e.position.y = Math.floor(i / 3) * .32; return e; }); s.mark('dp', 20.95, .55, -40); s.mark('da', 19.25, .55, 35); s.mark('ca', 40.0, 1.35, 180); s.cam('drs', [20.05, 1.85, 6.3], [20.05, 1.75, -.5], 42); s.cam('cup', [40, 1.95, 5.2], [40, 1.6, -.2], 42); s.mark('bt', -.78, .3, 45); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; rn.run(t); bk.visible = vis(c, 'gb', 'nogb'); const k = c.on('ck'); ck.visible = k; cn.forEach((m, i) => { m.f.flick && m.f.flick(t + i); }); bd.visible = lbx.visible = vis(c, 'mk', 'nomk'); };
  },
  shots: `
1 cam drs push | pri:at>dp+smug+cross, a:at>da+happy+wave | #rain:.6 ; #ding
.@They're cu pri crash | pri:smug+chin | #thud
.@you cam drs crash | pri:flat+stop2, a:shock | #sting ; #rain:.5
2 cu pri push | pri:evil+fingers | #tick
.@Behind cam drs crash | pri:evil+present, a:sus+look>left | #boom
3 cu a crash | a:sad+hug | #rain ; #thunder:.5
4 cu pri crash | pri:flat+pointcam | #clock
5 cu a | a:nerv+reach | #door ; #squeak
.@cupboard cam cup crash | a:at>ca+shock, pri:at>.62/.5/-30 | #badum ; #thud
.@nine cam cup push | a:gasp2 | pop:9~yellow~200~290 ; #boo:.3
6 cu pri crash | pri:proud+dust, a:at>-.7/.5/40 | #ding
.@OCaml ins gbk d1 crash | a:sus+chin | !gb ; #type ; #sting
7 ins gbk d.88 crash | a:shock+headhold | !gb ; #type
.@Nobody wide crash | a:cry+write, pri:smug+cross | !nogb ; #wah
8 cu a crash | a:cry+pray | #heart
9 cu pri crash | pri:flat+pointup | pop:MISSING: )~red~380~150 ; #wrong
10 wide crash | pri:star, a:happy+clap, b:at>bt+happy+present | !nogb ; !ck ; #ding ; #cheer:.4
11 cu pri crash | a:at>9/-9, pri:evil+offer | !mk ; #coin
12 cu b crash | b:sad+droop | #wah
13 cu pri crash | pri:evil+pinch | !ff ; pop:£15~green~380~280 ; #cash
14 wide crash | b:shock+headhold, pri:proud+cheer | !won ; #wind ; #wah
.@his cu pri crash | pri:proud+dust | #cash ; #chew@slice
.@slice cu b crash | b:cry+droop | !nomk ; #badum
15 cu pri push | pri:smile+pointcam | #knock ; #ding
`,
};
D2['203'] = {
  mood: 'day', title: "He went as a *Citadel* recruiter. They pay silly money, so now *the host's mum works for him.*", hook: false, end: { mode: 'market', who: 'hugo,mum', arm: ['call', 'offer'] }, stk: { q: 'Price of one bouncy castle, in £', b: 410, k: 440 }, music: 'house*1.05',
  cast: { hugo: ['s1 h:slick/brown t:vest/navy/white txt:CITADEL l:grey f:brown lan:navy/CITADEL headset', .55, .6, -20, { to: 'cam' }], host: ['s4 h:curly/black t:pj/sky/white l:sky f:pink', -.75, .5, 40, { to: 'hugo' }], dj: ['s7 h:locs/black t:hoodie/purple l:black headset g:shades', 9, -.6, 0, { to: 'hugo' }], mum: ['s4 h:bob/grey t:dress/teal/white g wr lash hat:witch/black', 9, .5, 0, { to: 'host' }] },
  set(s) {
    s.add(PR.floor(26, 18, '#78bf5a'), house(-3.4, -7, { w: 3.4, h: 3.2, c: '#e8d0b0', roof: '#8a4a3a' }), ...[3.4, -1.2].map(x => PR.tree(x, -6.5, { h: 3 })), bunting(-3, 3, 4.1, -2.3, ['#24346b', '#ffffff', '#2f5bff']), popup('CITADEL', '#16244a', '#ffffff', -2.1, -1.2, .4, 'WE START\nAT 5 A.M.'), stkLogo(1.3, 0, 3.75, -2.2, 0, { bg: '#2f5bff' }), rod([-.7, 3.4, -2.25], [-.7, 0, -2.25], .03, '#c9ccd4'), rod([.7, 3.4, -2.25], [.7, 0, -2.25], .03, '#c9ccd4')); const bc = s.prop('bcs', G(R(2.5, .5, 1.8, '#ffd23f', 0, 0, 0, .15), ...[-1, 1].flatMap(q => [-1, 1].map(w => G(C(.24, .26, 1.7, q * w > 0 ? '#e0383e' : '#2f5bff', 0, .3, 0, 12), C(0, .3, .5, '#ffd23f', 0, 2.0, 0, 12)).at(q * 1.1, 0, w * .75))), R(2.0, 1.0, .2, '#e0383e', 0, .4, -.8, .08), ...[-1, 1].map(q => R(.2, .7, 1.4, '#2f5bff', q * 1.1, .4, 0, .08)))).at(1.35, 0, -3.6); s.add(bc); const bs = s.prop('bsg', lab(s, c => c.on('own') ? 'CITADEL' : 'BOUNCY', 1.5, .42, 1.35, 1.1, -4.27 + .6, 0, { bg: '#ffffff', c: '#16244a' })); s.add(bs); const tb = G(PR.table(1.3, .6, .8, '#ffffff', { x: 0, z: 0 }), ...N(12, i => R(.1, .06, .2, '#d9a35a', -.5 + (i % 6) * .2, .8, -.12 + Math.floor(i / 6) * .24, .03))).at(-.55, 0, -.55); s.add(tb); s.add(PR.floor(14, 9, '#6ab04a').at(20, 0, 0), ...N(14, i => B(.44, 1.9, .06, i % 2 ? '#a5744a' : '#96683f', 17 + i * .46, 0, -2.4)), R(2.0, .95, .6, '#1b1230', 20.2, 0, -.05, .04), stkLogo(1.4, 20.2, .72, .27, 0, { bg: '#2f5bff', glow: 1 }), ...[-1, 1].flatMap(q => [C(.2, .2, .04, '#23252f', 20.2 + q * .45, .96, -.05, 18), R(.5, 1.2, .4, '#23252f', 20.2 + q * 1.45, 0, -.4, .03), C(.18, .18, .05, '#4a4f5c', 20.2 + q * 1.45, .75, -.18, 16).rx(PI / 2)]), bunting(17.5, 22.7, 3.4, -1.6)); s.prop('ph1', PR.phone('market', 0, 0, 0, { h: .24 }), [0, -.02, .07, -.4, 0, 0]).at(0, -6, 0); const px = [0, 1].map(i => PR.phone('oa', 0, 0, 0, { h: .2 })); s.add(px); s.prop('srl', R(.12, .07, .26, '#d9a35a', 0, 0, 0, .03), [0, .02, .06, 0, 0, 0]).at(0, -6, 0); s.add(PR.floor(16, 12, '#4f8a4a').at(40, 0, 0), ...N(14, i => B(.44, 1.9, .06, i % 2 ? '#8a654f' : '#7a5642', 37 + i * .46, 0, -4.2)), bunting(37.3, 42.7, 3.7, -3.6, ['#24346b', '#ffffff', '#2f5bff']), sign('CITADEL', 2.4, .55, { bg: '#16244a', c: '#fff', font: 'InterX', glow: 1 }, 40, 3.1, -4.1), stkLogo(1.2, 40, 2.45, -4.1, 0, { bg: '#2f5bff', glow: 1 }), S(.24, '#c9ccd4', 40, 4.2, -1.5, 1), ...N(3, j => PR.table(3.4, .5, .76, '#ffffff', { x: 40, z: -.55 - j * 1.15 })), ...N(9, i => PR.laptop('oa', 38.95 + (i % 3) * 1.05, .76, -.5 - Math.floor(i / 3) * 1.15, PI, { w: .34 }))); const wk = N(9, i => s.extra(['s1 h:long/red hat:witch/purple lash', 's5 h:buzz/black hat:top/black', 's2 h:braids/blond hat:viking/grey lash', 's7 h:afro/black', 's4 h:mop/black g', 's3 h:pony/brown hat:party/pink lash', 's6 h:curly/black hat:chef/white', 's8 h:bob/black hat:crown/gold', 's2 h:crop/brown hat:cowboy/brown'][i] + ' t:vest/navy/white l:grey', 38.95 + (i % 3) * 1.05, -1.0 - Math.floor(i / 3) * 1.15, 0, { act: 'type', sit: .46 })); s.mark('djm', 20.35, -.55, 0); s.mark('hd', 19.35, .65, 40); s.mark('gdn', 40.2, .5, 0); s.mark('mu', 19.4, .3, 0); s.cam('djb', [20.05, 1.8, 5.9], [20.05, 1.55, 0], 42); s.cam('gar', [40, 1.8, 6.0], [40, 1.5, 0], 42); s.cam('off', [40, 2.6, 6.2], [40, 1.35, -1.2], 44); s.mark('m2', 39.3, 1.15, 60); s.mark('h2', 40.95, 1.2, -60); s.cams.wide = { eye: [0, 1.95, 6.3], look: [0, 1.7, -.6], fov: 42 }; const L = s.lk, d = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb] };
    return (t, c) => { s.now = t; const dk = c.on('dawn') && !c.on('sun'), ng = c.on('night'); L.key = ng ? [.7, .8, 1.15] : dk ? [.95, .8, .85] : d.key; L.sky = ng ? [.42, .48, .72] : dk ? [.5, .46, .62] : d.sky; L.bgt = ng ? [.06, .08, .22] : dk ? [.3, .3, .5] : d.bgt; L.bgb = ng ? [.18, .22, .42] : dk ? [.95, .65, .55] : d.bgb; const P = s.P.hugo.root; const h = P.position; px.forEach((m, i) => { m.visible = !c.on('nop'); const a = P.rotation.y; m.position.set(h.x + (i ? .3 : -.28) * cos(a), 1.05 + i * .12, h.z + .28); m.rotation.y = a; m.rotation.x = -.3; }); bc.scale.y = 1 + .04 * sin(t * 3); };
  },
  shots: `
1 wide push | hugo:smug+hips, host:tired+droop | !dawn ; #ding
.@The cu hugo crash | hugo:proud+dust | #thud ; #ring
.@He cu hugo crash | hugo:evil+phone2 | #bell
2 cu host crash | host:tired+shrug | #snore:.5 ; #squeak
3 cu hugo crash | hugo:smug+pinch | #ding ; pop:TAX RETURN~green~380~150@tax ; #cash@tax
4 wide crash | hugo:evil+rub, host:sus+look>hugo | !sun ; #whoosh ; #cash@money
.@So cam djb crash | dj:at>djm+happy+dj, hugo:at>hd+smug+hips, host:at>9/-9 | #cheer:.3 ; #scratch
5 cu hugo crash | hugo:sus+pinch | #cash
6 cu dj | dj:flat+shrug | #tick
7 cu hugo crash | hugo:star+offer | pop:£0 × 2~green~380~210 ; #cash
8 cu dj crash | dj:grin+give | #badum ; stamp:HIRED~green~600
9 cam djb crash | dj:happy+cheer, hugo:proud+point | #fanfare
.@bouncy ins bcs d1.15 crash | hugo:at>-.95/.7/60+star+present, dj:at>9/-9 | !own ; #boing ; #cash
10 cu mum crash | mum:at>.0/.55/-10+proud+salute | #ding ; stamp:HIRED~green~600
11 wide crash | host:at>-.8/.6/40+shock+headhold, mum:happy+hips, hugo:at>.95/.35/-30+smug+cross | #boom ; #wah
12 cam off crash | hugo:at>40/.6/0+smug+hips, mum:at>9/-9, host:at>9/-9 | !night ; #type ; #clock ; box:10:00 p.m.~white~330
.@dancing cam off push | hugo:proud+scan | #flatline:.4 ; #type
13 cu hugo crash | hugo:evil+pointcam | #sting
14 cam off crash | hugo:smug+steeple | #type ; #badum@anyway
15 cu hugo push | hugo:smile+pinch | #tick ; #ding@ten
`,
};
D2['204'] = {
  mood: 'warm', title: "She went as a *McKinsey* recruiter. Companies pay them to find the problem. *It was Gary.*", hook: false, end: { mode: 'hire', who: 'cleo,host', arm: ['pointup', 'droop'] }, stk: { q: 'A client has nine people and eight chairs. What do you do?' }, music: 'lofi*1.15',
  cast: { cleo: ['s2 h:parted/black t:suit/grey/white/navy l:grey lash ear:gold lan:navy/MCKINSEY f:black', .6, .5, -30, { to: 'a' }], a: ['s6 h:afro/black t:tee/lime/purple l:purple cape:purple hat:party/lime', -.72, .5, 40, { to: 'cleo' }], host: ['s1 h:curly/red t:robe/burg/white l:navy hat:viking/gold beard:red'.replace('burg', 'wine'), 9, .4, 30, { to: 'cleo' }] },
  set(s) {
    s.add(PR.room(10, 7.5, 4.3, { f: '#a5683f', w1: '#5a5f9a', skirt: '#f4ead8' }), popup('McKINSEY & COMPANY', '#0f2a52', '#ffffff', -2.15, -1.9, .35, 'THERE ARE\nTHREE\nBUCKETS', 'Serif'), bunting(-3, 3, 4.1, -3.2, ['#0f2a52', '#ffffff', '#2f5bff']), stkLogo(1.3, .4, 3.7, -3.7, 0, { bg: '#2f5bff', glow: 1 }), PR.sofa(-1.0, -2.7, { w: 2, c: '#d97a4a' }), PR.table(1.1, .6, .78, '#6b4028', { x: -.05, z: -.7 }), G(C(.28, .2, .22, '#cfe6ff@.55', 0, 0, 0, 18, { ds: true }), C(.25, .19, .16, '#e0383e', 0, .02, 0, 18)).at(-.05, .78, -.7), ...N(8, i => bln(-2.8 + i * .8, 3.6 + (i % 2) * .25, -2.6, ['#ffd23f', '#ff8fc0', '#5fb0ff'][i % 3], .18))); const fl = s.prop('flp', G(rod([-.5, 0, .1], [-.42, 2.5, 0], .025, '#8a90a0'), rod([.5, 0, .1], [.42, 2.5, 0], .025, '#8a90a0'), R(1.15, 1.45, .05, '#ffffff', 0, 1.05, .03, .02), texq(1.05, 1.35, (g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); if (c.on('chr')) { block(g, 'PEOPLE', w * .06, h * .05, w * .5, h * .12, { font: 'InterX', c: '#0f2a52', al: 'left' }); block(g, '9', w * .64, h * .03, w * .3, h * .17, { font: 'InterX', c: '#e0383e' }); block(g, 'CHAIRS', w * .06, h * .28, w * .5, h * .12, { font: 'InterX', c: '#0f2a52', al: 'left' }); block(g, '8', w * .64, h * .26, w * .3, h * .17, { font: 'InterX', c: '#1f9d55' }); if (c.on('gry')) { g.fillStyle = '#ffe0e0'; g.fillRect(w * .05, h * .56, w * .9, h * .34); block(g, '− GARY', w * .1, h * .62, w * .8, h * .22, { font: 'InterX', c: '#e0383e' }); } } else if (c.on('s1x')) { block(g, c.on('s2x') ? 'SLIDE 2' : 'SLIDE 1', w * .05, h * .04, w * .9, h * .13, { font: 'InterX', c: '#474d6e' }); block(g, c.on('s2x') ? "CAN'T HEAR\nTHE MUSIC" : 'MUSIC\nTOO LOUD', w * .08, h * .3, w * .84, h * .4, { font: 'InterX', c: c.on('s2x') ? '#2f5bff' : '#e0383e' }); } else if (c.on('two2')) { block(g, 'SNACKS', w * .05, h * .02, w * .9, h * .11, { font: 'InterX', c: '#0f2a52' }); g.strokeStyle = '#0f2a52'; g.lineWidth = 6; g.strokeRect(w * .1, h * .16, w * .84, h * .74); g.beginPath(); g.moveTo(w * .52, h * .16); g.lineTo(w * .52, h * .9); g.moveTo(w * .1, h * .53); g.lineTo(w * .94, h * .53); g.stroke();[['CRISPS', .12, .24, '#1f9d55'], ['CARROTS', .54, .24, '#ff8a3a'], ['DIP', .12, .62, '#8a5ad0'], ['BREAD-\nSTICK', .54, .62, '#e0383e']].forEach(q => block(g, q[0], w * q[1], h * q[2], w * .38, h * .2, { font: 'InterX', c: q[3] })); block(g, 'HIGH CRUNCH  →', w * .1, h * .91, w * .84, h * .07, { font: 'InterB', c: '#474d6e' }); } else { block(g, 'YOUR PARTY', w * .05, h * .04, w * .9, h * .15, { font: 'InterX', c: '#0f2a52' });['A review', 'by Cleo', '60 slides'].forEach((q, i) => { const n = 1; if (n) block(g, q, w * .08, h * (.27 + i * .22), w * .84, h * .16, { font: 'InterX', c: ['#2f5bff', '#1f9d55', '#e0383e'][i], al: 'left' }); }); } }, 0, 1.78, .065, 0, { dyn: 1, res: 420 }), G(R(1.2, .06, .1, '#8a90a0', 0, 1.0, .08, .01)))).at(1.55, 0, -1.2); s.add(fl); const sgn = G(sign('GARY', .5, .2, { bg: '#ffffff', c: '#e0383e', font: 'InterX', d: .02 })).at(20.4, 2.25, .5); s.add(sgn); const mk = s.prop('mkr', C(.018, .018, .18, '#2f5bff', 0, -.09, 0, 8), [0, .06, .06, 0, 0, 0]); mk.at(0, -6, 0); s.add(PR.floor(16, 10, '#7a808c').at(20, 0, 0), B(16, .06, 4, '#a5a9b4', 20, 0, -1.5), G(R(6, 4.4, .6, '#a5563f', 0, 0, 0, .02), R(1.1, 2.2, .1, '#0f2a52', 0, .1, .32, .03), ...[-1, 1].map(q => Q(1.1, 1.2, '#ffe08a!', q * 1.8, 1.6, .32)), sign('PARTY', .8, .3, { bg: '#ffd23f', font: 'Anton' }, 0, 2.7, .33), stkLogo(1.2, 0, 3.6, .33, 0, { bg: '#2f5bff', glow: 1 })).at(20, 0, -3.2), PR.post(17.9, -1.0)); const ex = ['s2 h:side/ginger t:sweater/mustardx l:tan f:brown g hat:cowboy/brown mo:ginger'.replace('mustardx', 'gold')].map(q => s.extra(q, 20.4, .5, -10, { act: 'blink' })); const qui = s.prop('qui', G(C(.24, .19, .08, '#d9a35a', 0, 0, 0, 18), C(.21, .21, .02, '#ffe08a', 0, .07, 0, 18), ...N(5, i => S(.03, i % 2 ? '#5fb04a' : '#e0383e', cos(i * 1.3) * .11, .09, sin(i * 1.3) * .11, 0)))).at(20.4, 1.12, .86); s.add(qui); s.mark('hp', 19.45, .5, 15); const bx = N(1, i => { const m = crate(.36, '#c8a06a', 'GARY'); m.at(21.15, .06, .75); s.add(m); return m; }); const coats = G(...N(4, i => R(.42, .7, .14, ['#24346b', '#8a4a3a', '#2f7f86', '#e3a12e', '#5a5f6e'][i], [-.55, .55, -.62, .62, 0][i], [.95, .95, .5, .5, 1.25][i], .12 + (i % 2) * .06, .05))); s.add(coats); const bill = s.prop('bil', G(...N(12, i => R(.95, .035, .7, i % 2 ? '#ffffff' : '#e8ecf6', (i % 3 - 1) * .015, i * .04, 0, .005)), texq(.85, .3, (g, w, h) => block(g, 'INVOICE: BUY 1 CHAIR', 0, 0, w, h, { font: 'InterX', c: '#0f2a52' }), 0, .25, .36, 0, { cut: true }))).at(0, 1.35, .8); s.add(bill); s.mark('hm', -.72, .35, 30); s.cam('pav', [20, 1.85, 6.4], [20, 1.75, -.4], 42); s.cam('fpc', [1.2, 1.85, 2.7], [1.5, 1.8, -1.2], 40); s.cams.wide = { eye: [.1, 1.9, 6.0], look: [.1, 1.65, -.5], fov: 42 };
    return (t, c) => { s.now = t; coats.visible = false; if (coats.visible) { const p = s.P.host.root; coats.position.set(p.position.x, 0, p.position.z); coats.rotation.y = p.rotation.y; } bill.visible = vis(c, 'bill', 'nobill'); ex.forEach(e => e.visible = c.on('out')); };
  }, hold0: { cleo: 'mkr' },
  shots: `
1 wide push | cleo:smug+hips, a:happy+wave | #ding
.@Companies cu cleo crash | cleo:proud+dust | #thud ; #cash@pay
.@say cu cleo crash | cleo:evil+scan+write | #sting
2 cu a | a:happy+cheer | #cheer:.4
3 cam fpc crash | cleo:at>.72/-.75/50+smile+present | #slide ; #ding
4 cam fpc crash | cleo:at>.72/-.75/50+flat+present | !s1x ; #boom ; !s2x@Slide#2 ; #slide@Slide#2 ; #badum@hear
5 cu cleo crash | cleo:at>.6/.5/-30+flat+fingers | #tick
.@nine cam fpc crash | cleo:at>.72/-.75/50+present | !chr ; #ding ; #wrong@chairs
6 cu a crash | cleo:at>.6/.5/-30, a:sus+shrug | #tick
7 cu cleo crash | cleo:flat+no | #wrong
.@We cam fpc crash | cleo:at>.72/-.75/50+flat+present | !gry ; #gavel ; #boom
8 cam pav crash | cleo:rest | !out ; #door ; #thud ; #wah@quiche
9 cu host crash | host:at>hm+sus+point, a:at>9/-9, cleo:at>.6/.5/-30 | #tick
10 cu cleo | cleo:smile+heart | #ding
.@But cu cleo crash | cleo:flat+pointL | #sting
11 cam pav crash | host:at>hp+shock | #door ; #thud
.@At cam pav push | host:happy+eat | #chew ; #badum
12 cam pav crash | host:shock+gasp2 | #paper ; #cash
.@For wide crash | cleo:smug+offer, host:at>hm+cry+headhold | !bill ; #boom
13 cu cleo push | cleo:smug+pinch | !nobill ; #ding
`,
};
D2['205'] = {
  mood: 'nightin', title: "He went as a *J.P. Morgan* recruiter. They got 630,000 applications last year, so *now you apply for the toilet.*", hook: false, end: { mode: 'streak', who: 'dev,b', arm: ['stop', 'droop'] }, stk: { from: 1, to: 42 }, music: 'funk', look: { key: [1.3, 1.15, 1.0], sky: [.62, .58, .66] },
  cast: { dev: ['s6 h:side/black t:suit/navy/white/sky l:navy f:brown lan:navy/JPMORGAN g mo:black', .55, -.35, -20, { to: 'b', seat: .5, base: 'sit' }], b: ['s1 h:wild/brown t:vest/tan/brown l:shorts/brown bare hat:cowboy/brown', -.75, .6, 40, { to: 'dev' }] },
  set(s) {
    s.add(PR.room(8, 6.5, 4.4, { f: '#8a5a3a', w1: '#d9b88a', skirt: '#f4ead8' }), popup('JPMORGAN CHASE', '#3a2a20', '#ffffff', -2.0, -1.5, .35, 'PLEASE\nQUEUE\nHERE', 'Serif'), bunting(-3, 3, 4.2, -2.8, ['#3a2a20', '#ffffff', '#2f5bff']), stkLogo(1.2, -.3, 3.65, -3.15, 0, { bg: '#2f5bff', glow: 1 }), PR.door(-.85, 0, -3.1, 0, { w: 1.1, h: 2.3, c: '#ffffff' }), sign('TOILET', .9, .28, { bg: '#2f5bff', c: '#fff', font: 'InterX', d: .02 }, -.3, 2.75, -3.1), R(1.5, .76, .6, '#3a2a20', .55, 0, .2, .03), B(1.55, .04, .65, '#e6d8c0', .55, .76, .2), sign('JPMORGAN CHASE', 1.3, .28, { bg: '#ffffff', c: '#3a2a20', font: 'Serif', d: .02 }, .55, .42, .51), ...N(9, i => R(.24, .03, .32, i % 2 ? '#ffffff' : '#f4ead2', 1.02, .8 + i * .03, .15, .005))); const tn = s.prop('tns', G(...[-1, 1].map(q => G(R(.28, 1.0, .9, '#c9ccd4', 0, 0, 0, .05), R(.3, .04, .92, '#8a90a0', 0, 1.0, 0, .02), Q(.14, .14, '#4be08a!', 0, .88, .46)).at(q * .62, 0, 0)), ...N(3, i => rod([.48, .85, .25], [.48 - .62 * cos(i * 2.1 - .3), .85 - .4 * abs(sin(i * 2.1)), .25 + .45 * sin(i * 2.1)], .025, '#8a90a0')), sign('JPMORGAN CHASE', 1.5, .3, { bg: '#3a2a20', c: '#fff', font: 'Serif' }, 0, 1.95, -.35), rod([-.7, 1.0, -.35], [-.7, 1.9, -.35], .02, '#8a90a0'), rod([.7, 1.0, -.35], [.7, 1.9, -.35], .02, '#8a90a0'))).at(.0, 0, .75); tn.visible = false; s.add(tn); const lt = s.prop('ltt', lab(s, c => c.on('cv') ? 'NOW TYPE IT ALL AGAIN' : c.on('ap') ? 'HAVE YOU APPLIED?' : 'PLEASE QUEUE', 1.7, .34, 0, 2.5, .4, 0, { bg: '#0e1330', c: '#ff8a2a', font: 'Mono' })); s.add(lt); const wk = s.prop('wkk', G(R(2.1, .75, .04, '#fffdf4', 0, -.375, 0, .02), ...N(5, i => G(R(.36, .55, .03, '#e9edff', 0, -.275, .02, .02), texq(.32, .16, (g, w, h) => block(g, ['MON', 'TUE', 'WED', 'THU', 'FRI'][i], 0, 0, w, h, { font: 'InterX', c: '#24346b' }), 0, .16, .045, 0, { cut: true }), texq(.26, .26, (g, w, h) => block(g, '✓', 0, 0, w, h, { font: 'DejaVu Sans', c: '#1f9d55' }), 0, -.08, .045, 0, { cut: true })).at(-.8 + i * .4, 0, 0)))).at(0, 2.75, .5); s.add(wk);
    s.add(PR.floor(9, 14, '#6a4a34').at(20, 0, 0), PR.wall(9, 6.5, '#7a9ab0', 20, -4.4), ...N(7, i => R(1.7, .28, .52, i % 2 ? '#a5683f' : '#96603a', 19.7, i * .28 - .0, -.9 - i * .42, .02)), ...[-1, 1].map(q => rod([19.7 + q * .85, .9, -.7], [19.7 + q * .85, 2.75, -3.5], .03, '#f4ead8')), R(1.7, 1.96, .1, '#7a9ab0', 19.7, 1.96, -4.3), PR.door(19.7, 1.96, -4.0, 0, { w: 1.0, h: 2.1, c: '#ffffff' }), sign('BATHROOM', .9, .26, { bg: '#2f5bff', c: '#fff', font: 'InterX', d: .02 }, 19.7, 4.25, -3.95), stkLogo(1.1, 21.7, 3.4, -4.35, 0, { bg: '#2f5bff', glow: 1 })); const qs = ['s1 h:long/red t:dress/purple hat:witch/purple lash', 's5 h:buzz/black t:suit/black/white hat:top/black cape:red', 's2 h:braids/blond t:vest/brown/tan hat:viking/grey lash', 's7 h:afro/black t:tee/lime l:navy', 's4 h:mop/black t:lab/white/sky l:navy g', 's3 h:pony/brown t:kit/red/white l:white lash', 's6 h:curly/black t:sweater/gold l:navy'].map((q, i) => { const e = s.extra(q, 19.7 + (i % 2 ? .16 : -.16), i < 5 ? -3.05 + i * .62 : .25 + (i - 5) * .75, i % 2 ? 160 : 175, { act: i % 2 ? 'blink' : 'nod' }); e.position.y = i < 5 ? Math.max(0, 1.72 - i * .4) : 0; return e; });
    s.add(PR.floor(16, 10, '#7a808c').at(40, 0, 0), ...N(4, i => G(R(1.7, 3.2, .6, ['#a5563f', '#c8a070', '#7a8a9a', '#8a5a4a'][i], 0, 0, 0, .02), Q(1.3, 1.2, '#ffe9b0!', 0, .95, .32), sign(['CHICKEN', 'NAILS', 'BOOKIES', 'BAKERY'][i], 1.4, .34, { bg: ['#e0383e', '#ff8fc0', '#1f9d55', '#ffd23f'][i], c: i === 3 ? '#1b1626' : '#fff', font: 'Anton' }, 0, 2.05, .34)).at(37.3 + i * 1.8, 0, -2.6)), stkLogo(1.6, 40, 3.55, -2.3, 0, { bg: '#2f5bff', glow: 1 })); const q2 = mob(s, 2, { x0: 37.3, x1: 42.7, z0: .2, dz: -.7, dy: 0, n: 9, yaw: -90, seed: 630, act: 'nod' }); const dr_ = N(1, () => { const m = sign('REAL NUMBER', 1.5, .34, { bg: '#1f9d55', c: '#fff', font: 'InterX' }).at(40, 3.45, .9); s.add(m); return m; }); const cnt = s.prop('cnq', PR.digi(t => { const q = max0(s.ctl(t).cue('cn')); return Math.floor(630000 * eo(q / 1.6)).toLocaleString('en-GB'); }, 1.9, .5, 40, 2.95, .9, 0, { bg: '#3a2a20', c: '#ffd23f', font: 'InterX' })); s.add(cnt); s.add(PR.room(4.4, 4, 3.4, { f: '#e6ecf2', w1: '#9fd0c8', skirt: '#ffffff' }).at(60, 0, 0), G(C(.2, .15, .36, '#ffffff', 0, 0, .05, 14), C(.24, .22, .07, '#f4f6fa', 0, .36, .07, 16), R(.44, .42, .18, '#ffffff', 0, .4, -.22, .04)).at(60, 0, -.5), stkPoster('APPLIED:\nSEPTEMBER', .8, 1.0, 61.1, 2.6, -1.92), stkLogo(.9, 58.9, 2.4, -1.92, 0, { bg: '#2f5bff' })); const gl = s.extra('s2 h:bun/brown t:kit/purple/white l:purple lash g', 60, -.32, 0, { sit: .44, act: 'type' }); s.mark('sd', 20.95, .55, -50); s.mark('sb', 19.0 - .15, 1.35, 60); s.cam('st', [20.3, 2.2, 6.2], [20.0, 1.95, -1.5], 44); s.cam('sh', [40, 1.95, 6.4], [40, 1.75, -.4], 42); s.cam('wc', [60, 1.6, 4.2], [60, 1.25, -.4], 40); s.cams.wide = { eye: [0, 1.9, 6.2], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; wk.visible = false; lt.visible = c.on('ap'); dr_.forEach((m, i) => { m.visible = c.on('real'); }); };
  },
  shots: `
1 wide push | dev:proud+rest, b:nerv+droop | #ding
.@He's cu dev crash | dev:smug+steeple | #thud ; #splash@toilet
2 cu b crash | b:nerv+pray | #squeak
3 cu dev crash | dev:flat+stop | !ap ; #wrong
4 cu b crash | b:cry+pocket | #heart
.@wee wide crash | b:cry+pocket, dev:flat+cross | #badum
5 cu dev | dev:smile+offer | #paper
.@And cu dev crash | dev:evil+typefast | !cv ; #type ; #sting ; pop:AGAIN~red~380~250@again
6 cam st crash | dev:at>9/-9, b:at>sd+shock+look>left | #slide ; #clock
.@It#2 cam sh crash | b:rest | #whoosh ; #rumble
7 cam sh | - | !cn ; #count ; !real@thousand ; #boom@thousand
.@applications cu dev crash | dev:at>.55/-.35/-20+proud+dust, b:at>-.75/.6/40 | pop:630,000~yellow~380~190 ; #cash
8 cu b crash | b:shock+headhold | #wah
9 cu b crash | b:sweat+pocket | #heart ; #clock
10 cu dev crash | dev:flat+fingers | pop:8–10 WEEKS~red~380~160 ; #boom
11 cam wc crash | dev:rest | #ding ; #splash
.@September cam wc crash | - | pop:SEPTEMBER~yellow~200~170 ; #sting
12 wide push | dev:proud+wave, b:cry+droop | #tick
`,
};
D2['206'] = {
  mood: 'warm', title: "He went as a *SIG* recruiter. They train their traders with poker, so *he hasn't smiled since Tuesday.*", hook: false, end: { mode: 'prob', who: 'mack,b', arm: ['cross', 'laugh'].map((x, i) => i ? 'cheer' : x) }, stk: { qs: [['One card from a deck. Chance it’s a face card?', ['3/13', '1/4', '1/13', '4/13'], 0]] }, music: 'western', look: { key: [1.3, 1.05, .85], sky: [.55, .48, .52] },
  cast: { mack: ['s2 h:buzz/grey t:vest/forest/white/red txt:SIG l:char hat:visor/green g:shades lan:green/SIG mo:grey', .62, .45, -25, { to: 'a' }], a: ['s4 h:long/black t:dress/red hat:witch/red lash lips:red', -.72, .5, 40, { to: 'mack' }], b: ['s1 h:mop/blond t:robe/purple/gold l:navy hat:crown/gold', 9, .5, 0, { to: 'mack' }] },
  set(s) {
    s.add(PR.room(11, 8, 4.4, { f: '#7a2f3a', w1: '#2f5a44', skirt: '#d9a92f' }), popup('SIG', '#0f5a38', '#ffffff', -2.15, -1.9, .35, 'WHAT ARE\nTHE ODDS?'), bunting(-3, 3, 4.2, -3.4, ['#1f9d55', '#ffffff', '#2f5bff']), stkLogo(1.3, .2, 3.55, -3.92, 0, { bg: '#2f5bff', glow: 1 }), ...N(4, i => { const k = PR.cardP(['A♠', 'K♥', 'Q♣', 'J♦'][i], i % 2, { w: .5 }); return k.at(1.1 + i * .42, 3.0 - (i % 2) * .12, -3.85).rz(.12 - i * .08); }), PR.pend(0, 4.4, -.6, { c: '#1f9d55' }), G(C(.75, .75, .07, '#1f8a4e', 0, .82, 0, 26), T(.76, .05, '#6b3a1f', 0, .86, 0, 26).rx(PI / 2), C(.08, .3, .82, '#6b3a1f', 0, 0, 0, 10)).at(.05, 0, -.75), ...N(16, i => C(.055, .055, .022, ['#e0383e', '#2f5bff', '#ffd23f', '#1b1626'][Math.floor(i / 4)], -.3 + Math.floor(i / 4) * .17, .89 + (i % 4) * .024, -.6, 12))); s.prop('dkk', G(...N(5, i => PR.cardP(['A♠', 'K♥', 'Q♠', 'J♥', '10♠'][i], i % 2, { w: .17, back: '#1f9d55' }).at(-.1 + i * .05, .06, i * .004).rz(.3 - i * .15))), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); const srl = s.prop('srl', G(PR.plate(.2), R(.13, .1, .3, '#d9a35a', 0, .03, 0, .04))).at(.05, 2.0, .45); s.add(srl); const nin = PR.digi(t => { const q = s.ctl(t).cue('nine'); return '0' + Math.min(9, Math.floor(max0(q) * 6)) + ':00'; }, 1.0, .4, .05, 2.75, .3, 0, { bg: '#0f5a38', c: '#ffd23f' }); s.add(nin); const mum = s.extra('s2 h:curly/grey t:dress/pink/white lash g ear:gold wr', -.55, .1, 35, { act: 'show' }); const bab = s.prop('bab', G(R(1.25, 1.5, .06, '#d9a92f', 0, -.75, 0, .03), texq(1.1, 1.35, (g, w, h) => { g.fillStyle = '#bfe0f0'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; rr(g, w * .12, h * .62, w * .76, h * .34, 30); g.fill(); g.fillStyle = '#e9b896'; rr(g, w * .24, h * .2, w * .52, h * .5, 34); g.fill(); g.fillStyle = '#1f9d55'; g.fillRect(w * .16, h * .2, w * .68, h * .09); g.fillStyle = '#1b1626'; g.fillRect(w * .28, h * .36, w * .19, h * .1); g.fillRect(w * .53, h * .36, w * .19, h * .1); g.fillRect(w * .28, h * .37, w * .44, h * .025); g.fillRect(w * .42, h * .58, w * .16, h * .018); g.fillStyle = '#9a9a9f'; g.fillRect(w * .4, h * .535, w * .2, h * .035); block(g, 'MACK, AGE 1', w * .1, h * .84, w * .8, h * .1, { font: 'Marker', c: '#1b1626' }); }, 0, 0, .035, 0, { res: 420 }))).at(-.05, 2.2, .55); s.add(bab); const ch = N(9, i => { const a = PI * (.12 + i * .76 / 8); return PR.chair(20 - cos(a) * 1.55, -.75 - sin(a) * 1.0 + .6, { c: i % 2 ? '#d9a92f' : '#c8323a', ry: 0 }); }); s.add(PR.floor(11, 8, '#7a2f3a').at(20, 0, 0), PR.wall(11, 4.4, '#2f5a44', 20, -3.4), ...ch, stkLogo(1.4, 20, 3.6, -3.3, 0, { bg: '#2f5bff', glow: 1 })); const pl = N(9, i => { const a = PI * (.12 + i * .76 / 8); return s.extra(['s1 h:long/red t:dress/purple hat:witch/purple lash', 's5 h:buzz/black t:suit/black/white hat:top/black', 's2 h:braids/blond t:vest/brown/tan hat:viking/grey lash', 's7 h:afro/black t:tee/lime l:navy', 's4 h:mop/black t:lab/white/sky l:navy g', 's3 h:pony/brown t:kit/red/white l:white lash', 's6 h:curly/black t:sweater/gold l:navy hat:party/pink', 's8 h:bob/black t:hoodie/orange l:navy', 's2 h:crop/brown t:apron/white/red hat:chef/white'][i], 20 - cos(a) * 1.55, -.62 - sin(a) * 1.0 + .6, 0, { sit: .46, act: 'look' }); }); const stall_ = s.prop('stl', G(R(1.15, .95, .45, '#0f5a38', 0, 0, 0, .03), B(1.25, .05, .55, '#d9a92f', 0, .95, 0), sign('CHAIR INSURANCE', 1.15, .26, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .02 }, 0, .55, .24), sign('SIG', .5, .3, { bg: '#0f5a38', c: '#fff', font: 'InterX', d: .02 }, 0, 1.7, -.15), ...[-1, 1].map(q => rod([q * .5, .95, -.15], [q * .5, 1.9, -.15], .02, '#d9a92f')), stkLogo(.7, 0, .28, .235, 0, { bg: '#2f5bff', d: .01 }))).at(20.05, 0, 1.0); s.add(stall_); const tag = s.prop('tgg', lab(s, c => c.on('net') ? '£15 − £10 = £5' : c.on('p150') ? 'SELL: £1.50' : c.on('p1') ? 'WORTH: £1.00' : 'PAYS: £10', 1.6, .45, 20.05, 2.85, .4, 0, { bg: '#0f5a38', c: '#ffd23f' })); s.add(tag); const co = N(15, i => { const m = C(.075, .075, .03, '#ffd23f', 0, 0, 0, 14); s.add(m); return m; }); s.mark('sm', 20.05, .45, 0); s.mark('sb2', 19.0, 1.35, 50); s.mark('sa2', 21.05, 1.4, -50); s.cam('mc', [20.05, 2.3, 6.8], [20.05, 1.5, -.4], 42); s.cams.wide = { eye: [0, 1.9, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; srl.visible = nin.visible = vis(c, 'nine', 'nonine'); srl.rotation.y = t * .8; mum.visible = c.on('mum'); bab.visible = vis(c, 'bab', 'nobab'); bab.rotation.y = .1 * sin(t * 1.5); tag.visible = vis(c, 'tag', 'notag'); co.forEach((m, i) => { const q = c.cue('sold') - i * .06; m.visible = c.on('sold') && q > 0 && !(c.on('net') && i >= 5); const k = cl(q / .35); m.position.set(lerp(20.05 + (i % 2 ? 1.4 : -1.4), 19.65 + (i % 5) * .2, k), lerp(1.6, 1.0 + Math.floor(i / 5) * .035, k) + .5 * sin(k * PI), 1.05); }); const ju = c.on('mus') && !c.on('stopm'); pl.forEach((e, i) => { e.position.y = ju ? .05 * abs(sin(t * 8 + i)) : 0; }); };
  }, hold0: { mack: 'dkk' },
  shots: `
1 wide push | mack:flat+show, a:happy+wave | #ding
.@They cu mack crash | mack:flat+show | #cards ; #thud
.@actually cu mack crash | mack:flat | #gavel
2 cu mack push | mack:flat | #flatline:.4
.@And wide | mack:flat+cross, a:sus+tilt | #badum
3 cu a crash | a:happy+wave | #ding
4 cu mack crash | mack:flat+pinch | #sting
5 cu a | a:sus+pointup | #tick
.@hat wide crash | a:cringe+shrug, mack:flat+cross | #flatline:.3
6 cu b crash | a:at>9/-9, b:at>-.72/.5/40+happy+fist | #knock
7 cu mack crash | mack:flat+pointcam | #sting ; pop:BLUFFING~red~380~170
8 cu b crash | b:sad+shrug | #squeak
9 cu mack crash | mack:flat+chin | #thud
.@say wide crash | mack:flat+cross, b:shock+headhold | #badum
10 ins srl d2.6 crash | mack:flat+look>left | !nine ; #ding ; #clock
.@He cu mack push | mack:flat+chin | #clock ; #chew:.3
.@nine wide crash | mack:flat+chin, b:tired+droop | #snore
11 wide crash | b:at>9/-9, mack:flat | !nonine ; !mum ; #door ; #ding
.@baby ins bab d1.15 crash | mack:shock | !bab ; #boom ; #laugh
12 cu mack crash | mack:flat | !nobab ; #flatline:.5
13 xcu mack crash | mack:sweat | #zap ; #squeak ; #heart
14 cu a crash | a:at>-.95/.85/45+laugh+pointcam | #cheer ; #badum
15 cu mack push | mack:cry+headhold | #wah
.@Unless cu mack | mack:flat+dust | #ding
`,
};
D2['207'] = {
  mood: 'day', title: "She went as a *Deloitte* recruiter. They check everyone's sums, so *somebody is going down for that sausage.*", hook: false, end: { mode: 'cv', who: 'nia,bar', arm: ['write', 'eat'] }, stk: { from: 44, to: 89 }, music: 'folk*1.05',
  cast: { nia: ['s7 h:bun/black t:suit/black/white/lime l:black lash g lan:lime/DELOITTE pack:black f:black', .6, .5, -30, { to: 'a' }], a: ['s2 h:curly/brown t:tee/pink l:navy hat:party/pink lash', -.72, .5, 40, { to: 'nia' }], bar: ['s1 h:ring/ginger t:sweater/orange/white l:brown mo:ginger w:1.25', 9, .4, 0, { to: 'nia' }], host: ['s4 h:afro/grey t:dress/purple/gold lash ear:gold lips:red', 9, -.4, 0, { to: 'nia' }] },
  set(s) {
    s.add(PR.room(11, 8, 4.6, { f: '#c89a5a', w1: '#e8e0c8', skirt: '#7a9a6a' }), popup('DELOITTE', '#111418', '#ffffff', -2.15, -1.9, .35, 'IN OUR\nOPINION:\nPARTY'), sign('VILLAGE HALL', 2.0, .36, { bg: '#7a2f3a', c: '#ffe08a', font: 'Serif' }, .3, 4.0, -3.92), stkLogo(1.3, .3, 3.35, -3.92, 0, { bg: '#2f5bff' }), bunting(-3, 3, 4.35, -3.2, ['#8ac43f', '#1b1626', '#ffffff', '#2f5bff']), PR.table(1.7, .7, .8, '#ffffff', { x: .1, z: -.85 }), S(.24, '#ff9a5a', .6, .98, -.8, 2)); const sr = N(18, i => { const a = i * 2.4, r = .06 + .19 * Math.sqrt(i / 18); const m = G(rod([0, 0, 0], [0, .16, 0], .006, '#f4ead2'), R(.05, .05, .1, '#a5502a', 0, .14, 0, .02)).at(-.45 + cos(a) * r, .83, -.75 + sin(a) * r); s.add(m); return m; }); s.add(PR.plate(.3).at(-.45, .8, -.75)); s.prop('ssg', G(B(.7, .5, .3, '#ffffff@.01', -.45, .8, -.75))); s.add(s.p.ssg); const bl = N(9, i => { const m = bln(-1.9 + i * .5, 2.65 + (i % 3) * .22, -1.9, ['#8ac43f', '#ff8fc0', '#2f5bff', '#ffd23f'][i % 4], .22); s.add(m); return m; }); s.prop('bly', G(B(2.6, .9, .02, '#ffffff@.01', .1, 2.3, -1.9))); s.add(s.p.bly); const tl = N(9, i => { const m = sign(String(i + 1), .22, .22, { bg: '#fff', c: '#1f9d55', font: 'InterX', d: .02 }); m.at(-1.9 + i * .5, 2.95 + (i % 3) * .22, -1.6); s.add(m); return m; }); const cr = mob(s, 1, { x0: -2.5, x1: 2.6, z0: -2.7, n: 6, seed: 717, act: 'sway' }); const fm = s.prop('frm', G(R(.95, 2.2, .02, '#ffffff', 0, -1.1, 0, .01), texq(.86, 2.05, (g, w, h) => { const c = s.ctl(s.now || 0); block(g, 'DELOITTE', w * .08, h * .02, w * .6, h * .05, { font: 'InterX', c: '#111418', al: 'left' }); g.fillStyle = '#8ac43f'; g.beginPath(); g.arc(w * .86, h * .045, w * .04, 0, TAU); g.fill();[['Balloons', '9', 'n1'], ['Guests', '23', 'n2'], ['Sausages', '17 / 18', 'n3']].forEach((q, i) => { const y = h * (.12 + i * .13); g.fillStyle = '#f2f4ea'; g.fillRect(w * .05, y, w * .9, h * .1); block(g, q[0], w * .08, y + h * .02, w * .45, h * .06, { font: 'InterB', c: '#1b1626', al: 'left' }); if (c.on(q[2])) block(g, q[1], w * .56, y + h * .015, w * .36, h * .07, { font: 'InterX', c: i === 2 ? '#e0383e' : '#1f9d55' }); }); for (let i = 0; i < 9; i++) { g.fillStyle = '#d5d9e4'; g.fillRect(w * .08, h * (.54 + i * .03), w * (.6 + (i * 7 % 4) * .07), h * .01); } if (c.on('sig')) { block(g, 'True and fair', w * .1, h * .83, w * .8, h * .08, { font: 'Pacifico', c: '#24346b' }); g.strokeStyle = '#1f9d55'; g.lineWidth = 8; g.strokeRect(w * .08, h * .81, w * .84, h * .13); } }, 0, 0, .015, 0, { dyn: 1, res: 420 }))).at(0, 2.35, .6); s.add(fm); s.prop('clp', G(R(.28, .38, .02, '#1b1626', 0, -.19, 0, .01), B(.24, .32, .01, '#fff', 0, -.17, .014), B(.1, .04, .03, '#8a8d96', 0, .16, .015)), [0, .08, .06, 0, 0, 0]).at(0, -6, 0); s.prop('mpi', G(C(.1, .075, .06, '#d9a35a', 0, 0, 0, 12), S(.03, '#ffffff', 0, .07, 0, 0)), [0, .03, .06, 0, 0, 0]).at(0, -6, 0); s.prop('sge', G(rod([0, -.08, 0], [0, .14, 0], .007, '#f4ead2'), R(.05, .06, .13, '#a5502a', 0, .1, 0, .02)), [0, .03, .06, 0, 0, 0]).at(0, -6, 0); s.mark('bm', -.65, .4, 25); s.mark('ho', -.72, .45, 40); s.cams.wide = { eye: [0, 1.95, 6.2], look: [0, 1.65, -.5], fov: 42 };
    return (t, c) => { s.now = t; fm.visible = vis(c, 'fm', 'nofm'); sr.forEach((m, i) => m.visible = i < 17); tl.forEach((m, i) => { m.visible = c.on('n1') && !c.on('n3') && c.cue('n1') > i * .1; }); bl.forEach((m, i) => m.rotation.z = .07 * sin(t * 1.5 + i)); };
  }, hold0: { nia: 'clp', a: 'mpi' },
  shots: `
1 wide push | nia:flat+write, a:happy+wave | #ding
.@They cu nia crash | nia:proud+dust | #thud
.@So cu nia | nia:write | #scrib
2 cu a crash | a:happy+reach | #ding
3 cu nia crash | nia:flat+fingers | #tick
.@If ins bly d1.0 crash | nia:write, a:sus | #tick ; pop:9 − 1 = 8~yellow~200~200 ; #ding@eight
4 cu a | a:sus+tilt | #badum
5 cu nia crash | nia:flat+offer | #wrong
.@writing ins frm d1.02 crash | a:cry | !fm ; #paper
6 ins bly d1.0 crash | nia:write | !nofm ; !n1 ; #count ; !n2@counted#2 ; #tick@counted#2
.@She#3 ins ssg d1.9 crash | nia:write+look>down | !n3 ; #tick ; #tick@sticks ; #ding@Twice
7 cu nia crash | nia:shock+pointup | pop:17 / 18~red~380~220 ; #sting ; #boom@missing
8 wide crash | a:at>9/-9, bar:at>bm+nerv+behind, nia:sus+look>bar | #scratch ; #flatline:.5
.@Everybody cu bar crash | bar:sweat+look>left | #heart ; #sting@Barry
9 cu bar push | bar:sad+show+hold=sge | #squeak
10 cu nia crash | nia:angry+offer | #thud ; pop:RECEIPT?~yellow~380~200
11 cu bar crash | bar:cry+droop | #wah
12 cu nia crash | nia:evil+pinch | #siren:.4 ; #sting@worse
.@She#3 ins frm d1.02 crash | bar:shock+headhold | !fm ; #thud ; #paper
13 cu host crash | bar:at>-9/-9, host:at>ho+sus+hips, nia:flat+write | !nofm ; #tick
.@her wide crash | host:sus+point, nia:proud+salute | #badum
14 wide crash | host:flat+cross, nia:proud+dust | #tick ; #ding@job
`,
};
D2['208'] = {
  mood: 'night', title: "The theme was \"something scary\", so everyone came as a *recruiter*. *The ghost is the normal one.*", hook: false, end: { mode: 'hire', who: 'gh,gs', arm: ['wave', 'headhold'] }, stk: { q: 'What is your biggest weakness?' }, music: 'horror*1.1', look: { key: [1.15, 1.0, 1.1], sky: [.5, .46, .66] },
  cast: { gs: ['s2 h:slick/grey t:suit/navy/white/navy l:navy lan:navy/GOLDMAN', -1.05, -.1, 25, { to: 'gh' }], op: ['s4 h:crop/black t:puffer/orange txt:OPTIVER l:navy hat:cap/orange/OPTIVER lan:orange/OPTIVER', -.35, -.65, 10, { to: 'gh' }], mc: ['s6 h:bob/black t:suit/grey/white/navy l:grey lash ear:gold lan:navy/MCKINSEY', .38, -.65, -10, { to: 'gh' }], js: ['s1 h:curly/ginger t:hoodie/forest txt:JANE_STREET l:grey lan:forest/JANE_ST g', 1.08, -.1, -25, { to: 'gh' }], gh: ['s8 h:long/black t:dress/white lash f:white', 20, .4, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.room(12, 9, 5.2, { f: '#3a2a44', w1: '#4a3a66', skirt: '#2a1f3a' }), ...[-1, 1].map(q => N(4, i => C(.12, .16, 4.6, i % 2 ? '#5a1f3f' : '#6d284b', q * (2.3 + i * .22), 0, -4.0, 8))), PR.win(0, 2.0, -4.4, 0, { w: 1.6, h: 1.7, night: 1 }), G(...N(6, i => { const a = i * TAU / 6; return candle(.2).at(cos(a) * .55, .02, sin(a) * .55); }), T(.55, .025, '#8a6a2a', 0, 0, 0, 20).rx(PI / 2), rod([0, 0, 0], [0, 1.6, 0], .015, '#8a6a2a')).at(0, 3.5, -1.4), stkLogo(1.4, 0, 4.55, -4.35, 0, { bg: '#2f5bff', glow: 1 }), popup('GOLDMAN SACHS', '#1b2a4a', '#ffffff', -2.05, -1.9, .4, "WE'LL BE\nIN TOUCH", 'Serif'), popup('OPTIVER', '#ff7a1a', '#ffffff', -1.0, -2.6, .1, '6 SECONDS'), popup('McKINSEY & COMPANY', '#0f2a52', '#ffffff', 1.0, -2.6, -.1, 'TELL ME\nABOUT A TIME', 'Serif'), popup('JANE STREET', '#14402a', '#ffffff', 2.05, -1.9, -.4, "WHAT'S\nTHIS GAP?", 'Serif')); const web = G(...N(6, i => rod([0, 0, 0], [cos(i * .31) * .5, -sin(i * .31) * .5, 0], .006, '#ffffff')), ...N(3, j => tube(N(6, i => [cos(i * .31) * (.15 + j * .15), -sin(i * .31) * (.15 + j * .15), 0]), .005, '#ffffff'))).at(-2.9, 4.9, -4.2).sc(2.4, 2.4, 1); s.add(web); const cr = mob(s, 3, { x0: -2.7, x1: 2.7, z0: -1.55, dz: -.75, dy: .12, n: 9, seed: 440, act: 'nod' }, (r) => `s${1 + Math.floor(r() * 8)} h:${['slick', 'side', 'bob', 'bun', 'parted', 'buzz'][Math.floor(r() * 6)]}/${['black', 'brown', 'grey', 'blond', 'ginger'][Math.floor(r() * 5)]} t:suit/${['char', 'navy', 'slate', 'black'][Math.floor(r() * 4)]}/white/${['red', 'sky', 'gold'][Math.floor(r() * 3)]} l:char`); const fog = PR.puff(18, 4.5, '#b8a8d8', { sc: .35, up: .2, op: .25 }).at(0, .1, .2); s.add(fog);
    s.add(PR.floor(10, 8, '#3a2a44').at(20, 0, 0), PR.wall(10, 5, '#4a3a66', 20, -2.2), Q(1.25, 2.4, '#8fa8ff!', 20, 1.2, -2.12), stkLogo(1.1, 21.6, 3.2, -2.12, 0, { bg: '#2f5bff', glow: 1 })); const dr = G(B(1.25, 2.4, .08, '#5a3a24', .625, 0, 0), S(.05, '#d9a92f', 1.1, 1.1, .08, 1)).at(19.37, 0, -2.0); s.add(dr); const sheet = G(R(.62, .66, .56, '#ffffff', 0, -.36, 0, .16), C(.34, .5, .55, '#ffffff', 0, -.88, 0, 12), ...[-1, 1].map(q => S(.07, '#1b1626', q * .13, .02, .27, 1).sc(.8, 1.2, .5)), S(.05, '#1b1626', 0, -.16, .28, 1).sc(1, 1.2, .5)); const hs = headOn(s, 'gh', G(sheet), { y: .03, sc: 1 }); s.prop('crs', G(R(.3, .4, .12, '#e0383e', 0, -.2, 0, .05), texq(.24, .16, (g, w, h) => block(g, 'CRISPS', 0, 0, w, h, { font: 'InterX', c: '#ffd23f' }), 0, 0, .065, 0, { cut: true })), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); const of = N(4, i => { const m = PR.envelope(['GOLDMAN', 'OPTIVER', 'McKINSEY', 'JANE ST'][i], { w: .62, seal: ['#1b2a4a', '#ff7a1a', '#0f2a52', '#14402a'][i] }); s.add(m); return m; }); s.mark('gm', 0, 1.55, 180); s.mark('gf', 0, .85, 0); s.cam('dr', [20, 1.75, 5.6], [20, 1.5, -.3], 42); s.cam('ov', [.0, 2.15, 6.6], [0, 1.6, -.6], 43); s.cams.wide = { eye: [0, 2.0, 6.4], look: [0, 1.7, -.8], fov: 43 };
    return (t, c) => { s.now = t; hs(); fog.run(t); const q = c.cue('open_'); dr.rotation.y = q >= 0 ? -1.9 * eo(q / 1.0) : 0; of.forEach((m, i) => { m.visible = vis(c, 'off', 'nooff') && c.cue('off') > i * .18; m.position.set(-.72 + i * .48, 2.55 + (i % 2) * .22 + .04 * sin(t * 4 + i), 1.1); m.rotation.y = .2 * sin(t * 2 + i); }); };
  },
  shots: `
1 wide push | gs:evil+steeple, op:evil+hips, mc:evil+cross, js:evil+chin | #thunder ; #wind ; #bell:.4
.@So wide crash | gs:smug+dust, op:smug+pointcam, mc:smug+steeple, js:smug+chin | #boom ; #sting@recruiter
2 cu gs crash | gs:smile+heart | #thud ; #thunder
3 cu op crash | op:evil+pointcam | pop:OPTIVER~orange~380~210 ; #thud
4 cu mc crash | mc:evil+steeple | pop:McKINSEY~white~380~190 ; #thud ; #thunder
5 cu js crash | js:evil+pinch | pop:JANE STREET~green~380~160 ; #thud ; #sting@CV
6 wide push | gs:bored+cross, op:bored+cross, mc:bored+steeple, js:bored+cross | #wind ; #wah@recruit
7 cam dr crash | gh:tiptoe+rest | !open_ ; #door ; #squeak
.@She's cu gh crash | gh:stand+wave | #ding ; #sting@ghost
8 wide crash | gh:at>9/-9, gs:star, op:star, mc:star, js:star | #boom ; #whoosh
9 cu gs crash | gs:star+pointcam | #sting
10 cu gh crash | gh:at>gf+rest | #splash ; #badum ; pop:40°C~cyan~380~260
11 cu op crash | op:star+pointcam | #clock
12 cu gh crash | gh:bothup | #boom ; pop:BOO.~white~380~280
.@Boo cam ov crash | gh:bothup, gs:flat+write, op:flat+write, mc:flat+write, js:flat+write | #scrib
13 cu mc crash | mc:star+steeple | #tick
14 cam ov crash | gh:rest+hold=crs, gs:love+reach, op:love+reach, mc:love+reach, js:love+reach | #heart
.@crisps cu gh crash | gh:show+hold=crs | #badum ; #chew
15 cam ov crash | gh:shrug, gs:cry+pray, op:pray, mc:pray, js:pray | !off ; #paper ; #ding ; #ding@offers
.@She#2 cu gh push | gh:chin | #clock
.@And cu gh crash | gh:rest | #sting:.5
16 cu gh crash | gh:stop | !nooff ; #boom ; #scratch ; #wind
.@Unfortunately cam ov crash | gs:shock+headhold, op:shock+headhold, mc:shock+headhold, js:shock+headhold, gh:cross | #thunder ; #wah
17 wide push | gh:wave, gs:cry+droop, op:cry+droop, mc:cry+droop, js:cry+droop | #heart
`,
};
export default D2;
