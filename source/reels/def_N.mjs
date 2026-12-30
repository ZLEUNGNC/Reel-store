import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
D2.N01 = {
  mood: 'day', title: "HE SOLD HIS FLATMATE'S\n*AIR FRYER*", end: { mode: 'market', who: 'you,flat', arm: ['shrug', 'cross'] }, stk: { q: 'One second-hand air fryer', b: 50, k: 80 }, music: 'funk',
  cast: { you: ['s2 h:mop/blond t:hoodie/teal l:slate', -.7, .55, 30, { to: 'fr' }], flat: ['s4 h:buzz/dark t:robe/wine/cream l:char w:1.3 beard:dark', 3.4, .3, -60, { to: 'you' }] },
  set(s) {
    s.add(stkLogo(.5, -2.7, 1.6, -1.72, 0)); s.add(PR.room(8, 6.5, 4.4, { f: '#e6dcc8', w1: '#f2c14e', skirt: '#ffffff', right: 0 })); PR.tilesOn(s.scene, 8, 6, { s: .7, c: '#d6c8ae' }); s.add(R(4.4, .9, .7, '#3f6f8a', 0, 0, -2.3, .03), B(4.5, .06, .78, '#f4f1ec', 0, .9, -2.3), ...[-1.4, 0, 1.4].map(x => R(1.2, .8, .4, '#3f6f8a', x, 2.0, -2.6, .03)), G(R(.8, 1.9, .7, '#e6e8ee', 0, 0, 0, .05), B(.03, .5, .05, '#8a8d96', -.3, .9, .36)).at(-2.7, 0, -2.1), PR.mug(-1.3, .96, -2.2, { c: '#e0383e' })); const mk = c => G(R(.5, .55, .5, c, 0, 0, 0, .1), R(.36, .24, .06, shade(c, .7), 0, .08, .25, .03), B(.2, .05, .1, '#c9ccd4', 0, .16, .3), D(.09, '#38e08a!', 0, .44, .255)); const fr = s.prop('fr', mk('#23252f')).at(.55, .96, -2.2); s.add(PR.table(1.2, .7, .74, '#c98a4a', { x: .7, z: .75 })); const fr2 = s.prop('fr2', mk('#e0383e')).at(.7, .74, .75); const tag = s.prop('tag', lab(s, c => c.on('sold') ? 'SOLD' : c.on('k3') ? '£300' : c.on('k2') ? '£200' : c.on('k1') ? '£100' : c.on('fifty') ? '£50' : '£80', .9, .42, .7, 1.85, .75, 0, { c: '#c8202f' })); s.add(tag); const chk = s.prop('chk', G(S(.2, '#d98a3a', 0, .17, 0, 1).sc(1.2, .85, 1), ...[-1, 1].map(q => rod([q * .16, .1, .1], [q * .3, .22, .2], .035, '#d98a3a')), PR.plate(.32))).at(.7, 1.3, .75); const ph = s.prop('ph', PR.phone((g, w, h, t) => { g.fillStyle = '#14101f'; g.fillRect(0, 0, w, h); g.font = `${h * .22}px Lilita`; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('🍗', w / 2, h * .4); block(g, 'AIR FRYER CHICKEN', w * .06, h * .52, w * .88, h * .16, { c: '#ffd23f', font: 'InterX' }); block(g, '41M views', w * .06, h * .72, w * .88, h * .1, { c: '#fff', font: 'InterB' }); }, 0, 0, 0, { h: 1.2 })).at(.7, 2.35, .3); s.add(ph); s.cams.wide = { eye: [.3, 1.75, 6.4], look: [.1, 1.35, -.6], fov: 42 };
    return (t, c) => { fr.visible = !c.on('take') || (c.on('back') && !c.on('gone')); fr2.visible = c.on('take') && !(c.on('back') && !c.on('gone')); fr2.position.y = c.on('sell') && !c.on('buy') ? .74 + 6 * ei(c.cue('sell') / .6) : .74; tag.visible = c.on('tag') && !(c.on('viral') && !c.on('kk')); ph.visible = c.on('viral') && !c.on('kk'); chk.visible = false; };
  },
  shots: `
1 wide push | you:smug+rub | #tick
.@flatmate's ins fr d1.6 crash | - | #ding ; arrow:fr~red
2 wide crash | you:grin+present | !take ; !tag ; #whoosh
.@sell ins fr2 d2 | - | !sell ; #cash ; pop:+£80~green~380~200
.@drop cu you push | you:smug+chin | #slide
3 ins tag d1.8 crash | - | !fifty ; !buy ; #slide ; #paper
.@back cu you | you:star+dust | !back ; #right ; pop:+£30~green~380~220@Thirty
4 cu you crash | you:proud+hips | #fanfare
5 wide | you:evil+rub | !gone ; !sell ; #cash
.@Then ins ph d1.1 crash | - | !viral ; #sting
6 ins tag d1.7 crash | - | !kk ; !k1 ; #slideup
.@Two ins tag d1.4 crash | - | !k2 ; #slideup
.@Three cu you crash | you:shock+headhold | !k3 ; pop:£300~red~380~230 ; #alarm:.5
7 ms flat crash | flat:walk>.95/.4/-50~.6+sus+hips | #door ; #thud
8 cu you | you:nerv+shrug | #squeak
9 cu flat push | flat:flat+cross | pop:MAX LOSS: £80~white~380~120@most ; #tick
.@short cu you push | you:scared+look>up | pop:NO CEILING~red~380~150@ceiling ; #slideup
`,
};
D2.N02 = {
  mood: 'neon', title: 'HE PAID *£5*\nFOR *£100* TRAINERS', end: { mode: 'market', who: 'you,bloke', arm: ['present', 'cross'] }, stk: { q: 'Trainers on Friday', b: 40, k: 200 }, music: 'trap*.9',
  cast: { you: ['s5 h:flat/black t:tee/lime/white l:char f:grey bags', -.75, .5, 35, { to: 'bloke' }], bloke: ['s1 h:bald t:puffer/slate l:char b:1.08 w:1.25 mo:sand ear:gold', .75, -.1, -35, { to: 'you', arm: 'cross' }] },
  set(s) {
    s.add(stkLogo(1.3, 0, 2.95, -2.45, 0, { bg: '#0e1330', glow: 1 })); s.add(PR.floor(12, 10, '#352f4a'), PR.wall(12, 6, '#4a3f6a', 0, -2.6), ...N(18, i => { const m = R(.6, .3, .34, ['#e2702d', '#2f5bff', '#f4f1ec', '#e0383e', '#2f7d3e'][i * 7 % 5], -2.2 + (i % 6) * .88, .5 + Math.floor(i / 6) * .8, -2.3, .03); return m; }), ...N(3, i => B(5.6, .05, .5, '#c9ccd4', 0, .45 + i * .8, -2.3)), sign('KICKS', 2.2, .7, { bg: '#1b1630', c: '#5dffd0', font: 'Neon', glow: 1 }, 0, 3.6, -2.5)); const shoe = (c, c2) => G(R(.24, .1, .56, '#ffffff', 0, 0, 0, .04), R(.2, .16, .4, c, 0, .08, -.06, .06), R(.18, .1, .2, c, 0, .08, .16, .05), R(.17, .14, .16, c2, 0, .22, -.16, .05), ...N(3, i => B(.14, .015, .03, '#fff', 0, .22 - i * .02, -.02 + i * .07))); const pair = s.prop('pair', G(shoe('#5dffd0', '#ff4fa0').at(-.16, 0, 0), shoe('#5dffd0', '#ff4fa0').at(.16, 0, 0))).at(0, 1.05, .35); const ped = C(.42, .48, 1.0, '#1b1630', 0, 0, .3, 16); s.add(ped, T(.45, .02, '#5dffd0!', 0, 1.0, .3, 24).rx(PI / 2)); const tag = s.prop('tag', lab(s, c => c.on('forty') ? '£40' : c.on('reset') ? '£100' : c.on('two') ? '£200' : '£100', .75, .4, 0, 2.05, .3, 0, { bg: '#5dffd0' })); s.add(tag); const res = s.prop('res', sign('HELD TILL\nFRIDAY', .7, .34, { bg: '#ffd23f', d: .02 }, 0, .72, .8)); s.add(res); s.prop('five', G(B(.34, .18, .01, '#5fa3a6'), texq(.3, .15, (g, w, h) => block(g, '£5', 0, 0, w, h, { font: 'InterX', c: '#fff' }), 0, .09, .008, 0, { cut: true })), [0, 0, .08, 0, 0, 0]).at(0, -6, 0);
    s.add(PR.floor(16, 10, '#1b1630').at(20, 0, 0), R(5, 1.15, 3, '#2a2348', 20, 0, -1.2, .04), PR.spot(18, 5, 1, 20, -1, '#ff4fa0', { op: .16 }), PR.spot(22, 5, 1, 20, -1, '#5dffd0', { op: .16 })); const rap = s.extra('s7 h:locs/black t:puffer/gold l:white f:mint g:shades', 20, -.9, 0, { y: 1.15, act: 'dance' }); mob(s, 2, { x0: 18.6, x1: 21.4, z0: 1.4, dz: .6, dy: 0, n: 5, yaw: 180, seed: 12, act: 'jump' }); s.mark('rm', 20, -.9, 0, .7); s.cam('gig', [20, 2.9, 7.2], [20, 1.75, -.6], 42); s.cams.wide = { eye: [0, 1.8, 6.2], look: [0, 1.35, 0], fov: 40 };
    return (t, c) => { res.visible = c.on('held'); const f = c.cue('fall'); if (f >= 0) { rap.rotation.z = -1.9 * eo(f / .4); rap.position.x = 20 + 1.6 * eo(f / .5); rap.position.y = 1.15 + .9 * sin(cl(f / .5) * PI) - .75 * cl(f / .5); } pair.rotation.y = t * .9; };
  },
  shots: `
1 ins pair p10 d1.7 crash | - | #sting ; pop:£100~white~1020~150
.@five cu you crash | you:cringe+shrug | pop:YOU: £5~red~380~180 ; #wah
2 two you,bloke | you:happy+hold=five, bloke:sus+give | #paper
.@hold ins pair p6 d1.9 | - | !held ; #stamp
3 cu bloke push | bloke:angry+stop | #thud
4 cam gig push | - | #cheer ; crowd:jump ; box:Thursday~white~330
.@two ins tag d1.6 crash | - | !two ; #slideup
.@You're cu you crash | you:money+cheer | pop:+£95~green~380~230 ; #cash
5 cam gig | - | #cheer ; box:Or…~white~330
.@falls cam gig crash shake | - | !fall ; #slide ; #crash@off
6 ins tag d1.6 crash | - | !forty ; #slide ; #wah
.@don't cu you | you:closed+phone | #tick
.@lost cu you push | you:smile+shrug | pop:−£5~yellow~380~230 ; #coin
7 cu bloke crash | bloke:rage+megaphone | #horn
8 cu you | you:smug+wave | #tick
9 two you,bloke push | you:proud+pointup, bloke:sad+droop | list:Right to buy~Not obliged^3 ; #ding
.@Never cu bloke | bloke:cry+facepalm | #badum
`.replace('^3 ;', '^2.4 ;'),
};
D2.N03 = {
  mood: 'dawn', title: 'THE BADGER\n*WAS INSURED*', end: { mode: 'prob', who: 'g,farm', arm: ['proud', 'facepalm'].map((x, i) => i ? x : 'hips') }, stk: { qs: [['You own a £200 put. The pumpkin is now worth £0. You get…', ['£0', '£10', '£190', '£200'], 3]] }, music: 'folk',
  cast: { g: ['s2 h:ring/white t:vest/olive/cream l:brown hat:flat/brown mo:white wr f:forest', -.95, .5, 30, { to: 'pk' }], farm: ['s1 h:crop/ginger t:shirt/red l:navy hat:cowboy/tan w:1.25 beard:ginger', 1.15, .3, -35, { to: 'g', arm: 'hips' }] },
  set(s) {
    s.add(PR.floor(26, 20, '#8a6a42'), ...N(6, i => R(9, .12, .5, '#6b4f30', 0, 0, -4 + i * .9, .05)), hill(-6, -10, 6, '#7a9a4a'), hill(6, -11, 7, '#8fae5a'), house(-2.6, -4.6, { w: 1.8, h: 1.7, c: '#b5583a', roof: '#4d3a2a', door: '#2f7d3e' }), ...N(9, i => G(B(.08, .8, .05, '#c8a57a'), B(.7, .06, .04, '#c8a57a', .35, .55, 0), B(.7, .06, .04, '#c8a57a', .35, .25, 0)).at(-3 + i * .7, 0, -2.4)), PR.tree(3.2, -3.6, { h: 3 })); const pk = s.prop('pk', G(...N(9, i => { const a = i / 9 * TAU; return S(.42, i % 2 ? '#e8842a' : '#d9741f', cos(a) * .3, .42, sin(a) * .3, 1).sc(.72, 1, .72); }), C(.05, .08, .2, '#4f7a2a', 0, .8, 0, 6), poly([[0, 0], [.35, .1], [.3, .3], [.05, .2]], .02, '#4f9a3a', .1, .82, 0))).at(.05, 0, .15); const bg = G(R(.34, .3, .62, '#5a5f6e', 0, .1, 0, .13), R(.24, .24, .3, '#f4f1ec', 0, .2, .38, .08), ...[-1, 1].map(q => B(.06, .22, .24, '#1b1626', q * .075, .22, .42)), S(.04, '#1b1626', 0, .28, .55, 1), ...[-1, 1].map(q => S(.018, '#ffffff!', q * .075, .36, .54, 0)), ...[-1, 1].flatMap(a => [-1, 1].map(b => C(.05, .05, .14, '#1b1626', a * .11, 0, b * .2)))); const bad = s.prop('bad', bg); const bits = N(16, i => S(.07 + (i % 3) * .03, i % 2 ? '#e8842a' : '#f2b25a', cos(i * 2.4) * (.5 + (i % 4) * .14), .05, .15 + sin(i * 2.4) * (.45 + (i % 3) * .1), 0)); s.add(bits); const half = s.prop('half', G(...N(5, i => { const a = PI + i / 5 * PI; return S(.42, i % 2 ? '#e8842a' : '#d9741f', cos(a) * .3, .36, sin(a) * .3, 1).sc(.72, .82, .72); }))).at(.05, 0, .15); s.prop('ten', G(B(.32, .17, .01, '#d98a4a'), texq(.28, .14, (g, w, h) => block(g, '£10', 0, 0, w, h, { font: 'InterX', c: '#fff' }), 0, .085, .008, 0, { cut: true })), [0, 0, .08, 0, 0, 0]).at(0, -6, 0); s.prop('dl', held('SUNDAY\nPAY £200', .36, .4, { font: 'Type' }), GP).at(0, -6, 0); const tag = s.prop('tag', lab(s, c => c.on('eat') ? '£0' : '£200', .7, .36, .05, 1.6, .1, 0, { c: '#c8202f' })); s.add(tag); s.cams.wide = { eye: [.1, 1.75, 6.4], look: [.05, 1.1, -.2], fov: 42 };
    const L = s.lk, day = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb] }; return (t, c) => { const n = c.on('night') && !c.on('morn'); L.key = n ? [.45, .55, 1] : day.key; L.sky = n ? [.22, .26, .5] : day.sky; L.bgt = n ? [.04, .05, .16] : day.bgt; L.bgb = n ? [.14, .16, .36] : day.bgb; const e = c.on('eat'); pk.visible = !e; half.visible = e; bits.forEach(b => b.visible = e); bad.visible = c.on('night'); const k = c.cue('night'); bad.position.set(e ? .05 : lerp(-2.6, -.7, cl(k / 1.1)), e ? .25 : 0, e ? .25 : .7); bad.rotation.y = e ? .2 * sin(t * 2) : PI / 2; bad.position.y += e ? .02 * abs(sin(t * 9)) : .03 * abs(sin(t * 12)); };
  },
  shots: `
1 wide push | g:proud+present | #bird
.@worth ins tag d1.6 crash | - | #ding
.@worried cu g crash | g:worry+pray | #wah
2 two g,farm | g:think+hold=ten, farm:sus+reach | #paper
.@Sunday cu farm | farm:smile+hold=dl | #stamp ; pop:£200 ON SUNDAY~yellow~380~130
3 cu farm push | farm:laugh+shrug | #laugh:.4
4 wide crash | g:at>30/0/0, farm:at>30/0/0 | !night ; #cym ; #moan:.3
.@badger ins bad d1.6 crash | - | !eat ; #sting ; #chew ; stamp:BADGER~red
5 cu g crash | g:at>-.95/.5/30+smile+offer, farm:at>1.15/.3/-35+shock+gasp2 | !morn ; #ding
6 wide | farm:rage+point>bad, g:proud+behind | #squeak
7 cu g push | g:smug+dust | #badum
8 two g,farm crash | g:grin+cheer, farm:cry+give | #cash ; pop:+£190~green~380~200
.@crash ins half d1.6 | - | #slide
.@Grandad cu g | g:proud+sip | #ding
`.replace('#bird', '#gull:.4').replace("proud+sip", 'proud+thumbs'),
};
D2.N04 = {
  mood: 'cool', title: 'FREE MONEY.\n*UNTIL LUNCH.*', end: { mode: 'market', who: 'a,b', arm: ['facepalm', 'shrug'] }, stk: { q: 'A packet of prawn cocktail', b: 79, k: 81 }, music: 'quirky*1.05',
  cast: { a: ['s4 h:parted/black t:shirt/orange l:navy f:white g', -.2, .7, 20, { to: 'cam' }], b: ['s1 h:pigtails/ginger t:sweater/forest l:tan lash', 6, .8, -40, { to: 'a' }] },
  set(s) {
    const vend = (c, tx, col) => { const g = G(R(1.1, 2.1, .7, c, 0, 0, 0, .05), Q(.72, 1.3, '#18202e', -.12, 1.25, .356), ...N(20, i => R(.13, .18, .05, ['#ff8fc0', '#5fb0ff', '#ffd23f', '#4be08a'][i % 4], -.38 + (i % 5) * .135, .7 + Math.floor(i / 5) * .3, .37, .02)), B(.2, .5, .03, '#c9ccd4', .4, 1.0, .35), B(.7, .18, .04, '#0d1018', -.12, .3, .35), sign(tx, 1.0, .24, { bg: col, c: '#fff', d: .02 }, 0, 2.05, .37)); return g; };
    s.add(stkPoster('10 MINUTES\nA DAY', .8, 1.1, 0.05, 2.5, -1.7)); s.add(PR.floor(16, 10, '#c9d6e0'), PR.wall(6, 4.4, '#8fa8bf', -2.6, -1.8), PR.wall(6, 4.4, '#d98a7a', 3.4, -1.8), PR.shelf(-2.3, -1.55, { w: 1.3 })); const v1 = s.prop('v1', vend('#2f5bff', 'LIBRARY', '#24346b')).at(-1.05, 0, -1.2), v2 = s.prop('v2', vend('#e0383e', 'GYM', '#8e1f2b')).at(1.15, 0, -1.2); s.add(PR.bench(2.6, -1.0, { c: '#23252f' }), PR.dbell(.5, '#23252f').at(2.6, .6, -1.0)); const P1 = c => c.on('eq') ? 80 : c.on('q2') ? 75 : c.on('q1') ? 70 : 60, P2 = c => c.on('eq2') ? 80 : c.on('q3') ? 85 : c.on('q2') ? 90 : c.on('q1b') ? 90 : 100; const t1 = s.prop('t1', lab(s, c => P1(c) + 'p', .9, .46, -1.05, 2.85, -.8, 0, { c: '#1f7a45' })), t2 = s.prop('t2', lab(s, c => P2(c) >= 100 ? '£1' : P2(c) + 'p', .9, .46, 1.15, 2.85, -.8, 0, { c: '#c8202f' })); s.add(t1, t2); s.prop('bag', G(R(.2, .28, .08, '#ff8fc0', 0, 0, 0, .03), B(.2, .03, .06, '#e27aa8', 0, .27, 0)), [0, -.12, .08, 0, 0, 0, 1]).at(0, -6, 0); const tro = s.prop('tro', G(R(.6, .4, .9, '#c9ccd4@.5', 0, .4, 0, .04), ...N(26, i => R(.18, .24, .08, ['#ff8fc0', '#ff9b3d', '#ffd23f'][i % 3], -.18 + (i % 3) * .18, .5 + Math.floor(i / 9) * .16, -.3 + (i % 9 / 9) * .7, .03)), ...[-1, 1].flatMap(p => [-1, 1].map(q => C(.06, .06, .05, '#222', p * .25, 0, q * .35)))));  const cl8 = N(8, i => s.extra(['s4 h:parted/black t:shirt/orange l:navy g', 's4 h:side/black t:shirt/orange l:navy g'][i % 2], 0, 0, 0, { act: 'walk' })); const mnt = N(70, i => { const m = R(.2, .28, .09, ['#ff8fc0', '#ff9bc8', '#ff7ab0'][i % 3], -1.7 + (i % 12) * .3 + (Math.floor(i / 12) % 2) * .1, Math.floor(i / 12) * .22, .1 - Math.floor(i / 12) * .1, .03); m.rz((i % 5 - 2) * .15); s.add(m); return m; }); s.cams.wide = { eye: [.05, 1.85, 7.6], look: [.05, 1.6, -.6], fov: 40 }; s.mark('l', -1.0, .25, 180); s.mark('r', 1.15, .25, 180);
    return (t, c) => { tro.visible = c.on('tro') && !c.on('done'); tro.position.set(-1.6 + (t * 1.3 % 3.4), 0, .9); tro.rotation.y = PI / 2; cl8.forEach((e, i) => { e.visible = c.on('nine') && !c.on('done') && !c.on('hid'); const k = ((t * .45 + i / 8) % 1); const x = k < .5 ? lerp(-1.6, 1.7, k * 2) : lerp(1.7, -1.6, k * 2 - 1); e.position.x = x; e.position.z = k < .5 ? .1 : .9; e.rotation.y = k < .5 ? PI / 2 : -PI / 2; }); mnt.forEach(m => m.visible = c.on('done')); };
  },
  shots: `
1 ins t1 d2.2 u-.5 crash | a:at>l | #tick
.@gym ins t2 d2.2 u-.5 crash | - | #tick ; #ding@pound
2 cu a crash | a:at>-.2/.7/20+star+pointup | #ding
3 wide | a:at>-1/.6/90+walk>1.15/.6/60~1.0+happy+hold=bag | #coin
.@Forty cu a push | a:money+dust+drop | pop:+40p~green~380~230 ; #cash
4 wide crash | a:run>-1.1/.7/20~.7+grin | !tro ; #train:.2
.@eleven wide crash | a:shock+look>left | !nine ; #scratch
5 ins t1 d2 u-.4 crash | - | !q1 ; #slideup
.@gym ins t2 d2 u-.4 crash | - | !q1b ; #slide
6 wide push | a:nerv+look>up | !q2 ; !q3@Eighty-five ; !eq@Eighty#2 ; !eq2@Eighty#3 ; #tick ; #tick@Eighty-five ; #ding@Eighty#2 ; #ding@Eighty#3
7 cu a | a:sad+shrug | !hid ; #flatline:.6
.@dies cu a push | a:cry+look>cam | pop:GAP: 0p~red~380~200 ; #wah
8 wide crash | b:at>.75/.75/-35+sus+hips, a:at>-.6/.75/30+cringe+headhold | !done ; #drop:.6
9 two a,b push | a:focus+pointcam, b:flat+eat | #ding
`.replace("!eq@Eighty#2 ; !eq2@Eighty#3", "!eq@Eighty#2 ; !eq2@Eighty#3"),
};
D2.N05 = {
  mood: 'dusk', title: '£10. £90 BORROWED.\n*ONE PIGEON.*', end: { mode: 'market', who: 'you,kev', arm: ['headhold', 'cross'] }, stk: { q: 'One racing pigeon', b: 90, k: 110 }, music: 'bossa*1.05',
  cast: { you: ['s2 h:curtain/sand t:tee/sky/white l:brown f:red', -.75, .45, 35, { to: 'kev' }], kev: ['s3 h:buzz/brown t:puffer/forest l:char w:1.3 b:1.06 beard:brown hat:beanie/char', .85, .1, -35, { to: 'you', arm: 'pocket' }] },
  set(s) {
    s.add(PR.floor(14, 9, '#6a5a6a'), B(14, .5, .3, '#8a4a3a', 0, 0, -2.0), ...N(5, i => PR.tower(-5 + i * 2.5, -8, { h: 4 + (i * 7 % 3), c: ['#6a5a8a', '#7a5a7a', '#5a5a86'][i % 3], lit: 1, y: -3, seed: i })), G(R(1.5, 1.2, .7, '#a5744a', 0, .5, 0, .03), ...N(6, i => R(.4, .42, .1, '#3b2417', -.48 + (i % 3) * .48, .62 + Math.floor(i / 3) * .54, .32, .03)), wedge(1.7, .4, .9, '#5a3420', 0, 1.7, 0), ...[-1, 1].map(q => B(.08, .5, .08, '#5a3420', q * .6, 0, 0))).at(-1.7, 0, -1.3), C(.02, .02, 2.4, '#8a8d96', 1.9, 0, -1.6), ...N(3, i => B(1.0 - i * .25, .03, .03, '#8a8d96', 1.9, 1.7 + i * .3, -1.6))); const pg = c => { const wing = [-1, 1].map(q => G(poly([[0, 0], [q * .38, .1], [q * .34, -.12], [0, -.12]], .02, shade(c, .8))).at(q * .07, .17, 0)); const hd = G(S(.075, c, 0, 0, 0, 1), C(0, .02, .06, '#f0a030', 0, 0, 0, 4).rx(PI / 2).at(0, -.01, .06), ...[-1, 1].map(q => S(.014, '#ff5a2a', q * .05, .02, .045, 0)), T(.055, .018, '#4be0a8', 0, -.07, 0, 8).rx(PI / 2)).at(0, .33, .1); const g = G(S(.15, c, 0, .16, 0, 1).sc(.85, .8, 1.3), hd, ...wing, poly([[-.07, 0], [.07, 0], [.1, -.2], [-.1, -.2]], .015, shade(c, .7)).rx(-1.4).at(0, .17, -.14), ...[-1, 1].map(q => rod([q * .04, 0, .02], [q * .03, .07, 0], .008, '#e58a5a')), sign('7', .1, .1, { bg: '#2f5bff', c: '#fff', d: .005 }, .125, .24, .02, PI / 2)); g.w = wing; g.hd = hd; return g; }; const p = s.prop('pg', pg('#8f9ab0')).sc(1.5); s.add(R(.9, .95, .6, '#8a4a3a', .05, 0, .25, .02)); const others = N(3, i => { const q = pg(['#c9ccd4', '#6a5a4a', '#b0a0c0'][i]).sc(1.2); s.add(q); return q; }); const chip = s.prop('chip', G(...N(5, i => B(.05, .05, .26, '#f2c14e', -.1 + i * .05, .02 + (i % 2) * .05, 0).ry(i)))).at(.3, .95, .45); const tag = s.prop('tag', lab(s, c => c.on('ninety') ? '£90' : c.on('again') ? '£100' : c.on('win') ? '£110' : '£100', .75, .38, .05, 2.25, .2, 0, { c: '#1f7a45' })); s.add(tag); const bar = (x, w, c, tx) => { const m = G(B(w, .34, .1, c), texq(w * .9, .28, (g, W, H) => block(g, tx, 0, 0, W, H, { font: 'InterX', c: '#fff' }), 0, .17, .06, 0, { cut: true })).at(x, 2.75, .2); s.add(m); return m; }; const b1 = bar(-.85, .3, '#2f5bff', '£10'), b2 = bar(.2, 1.75, '#e0383e', "KEV'S £90"); s.cams.wide = { eye: [.1, 1.8, 6.3], look: [.05, 1.5, -.3], fov: 42 };
    return (t, c) => { const race = c.on('race') && !c.on('land'); const q = c.cue('race'); const ey = c.on('chip'); if (race) { p.position.set(lerp(-1.7, 1.9, (q * .8) % 1), 2.1 + .2 * sin(q * 5), .1); p.rotation.y = PI / 2; } else { p.position.set(.05, .95 + (ey ? .02 * abs(sin(t * 12)) : 0), .25); p.rotation.y = .4 * sin(t * .8); } p.w.forEach((w, i) => w.rotation.z = race ? (i ? 1 : -1) * .8 * sin(t * 26) : (i ? -1.25 : 1.25)); p.hd.rotation.x = ey ? .5 + .5 * abs(sin(t * 10)) : .1 * sin(t * 6); others.forEach((o, i) => { o.visible = race; o.position.set(lerp(-2.4, 1.0, (q * .8) % 1) - i * .35, 1.7 + i * .35, -.4); o.rotation.y = PI / 2; o.w.forEach((w, j) => w.rotation.z = (j ? 1 : -1) * .8 * sin(t * 22 + i)); }); chip.visible = ey; b1.visible = c.on('bars') && !c.on('lose'); b2.visible = c.on('bars'); };
  },
  shots: `
1 cu you crash | you:happy+pinch | pop:£10~yellow~380~230 ; #coin
.@ninety cu kev | kev:sus+give | !bars ; pop:+£90~red~380~230 ; #cash
.@pigeon ins pg p6 d1.6 crash | - | #coo ; #ding
2 wide crash | you:star+cheer, kev:wow+look>pg | !race ; #whistle ; #whoosh
.@worth ins tag d1.5 crash | - | !win ; !land ; #slideup
.@back cu kev | kev:smile+pinch | pop:−£90~white~380~200 ; #cash
.@doubled cu you crash | you:money+cheer | pop:£10 → £20~green~380~190 ; #fanfare
3 cu you push | you:star+flail | #cash
4 wide | you:evil+rub, kev:sus+give | !again ; !race ; #whoosh
5 ins pg p6 d1.5 crash | - | !chip ; !land ; #chew ; #scratch
6 ins tag d1.6 crash | - | !ninety ; #slide
.@hundred cu you crash | you:shock+headhold | !lose ; pop:−100%~red~380~230 ; #crash
.@Because cu kev push | kev:smug+hips | pop:£90 = KEV'S~red~380~160 ; #thud
7 two you,kev | kev:flat+pointL>pg, you:cry+droop | #tick
8 cu you | you:sad+look>cam | pop:10×~yellow~380~260 ; #tick
.@louder wide crash shake | you:shock+ears, kev:shock+ears | #horn ; #boom
`.replace(' #coo ;', ''),
};
D2.N06 = {
  mood: 'sea', title: 'NEVER LEND TO A MAN\n*WITH A JET SKI*', end: { mode: 'market', who: 'a,gary', arm: ['cross', 'thumbs2'] }, stk: { q: "Gary's IOU: £100 in a year", b: 50, k: 55 }, music: 'wave*.95',
  cast: { gary: ['s8 h:slick/blond t:shirt/yellow l:shorts/pink f:white g:shades mo:blond', 0, -.3, 0, { to: 'cam' }], a: ['s5 h:bun/black t:dress/teal/white lash ear:gold', -1.05, .7, 40, { to: 'b' }], b: ['s4 h:side/grey t:suit/tan/sky/navy l:tan wr', 1.05, .7, -40, { to: 'a' }] },
  set(s) {
    s.add(PR.floor(20, 5, '#f0dcae').at(0, 0, 1.2), B(30, .1, 12, '#3fa8d0', 0, -.12, -7), ...N(6, i => B(3, .03, .08, '#ffffff', -6 + i * 2.6, 0, -2.0 - (i % 3) * 1.4)), PR.cloud(-3, 4.4, -12, 1.4), PR.cloud(3, 5.2, -13, 1.2), ...[-2.6, 2.7].map((x, i) => G(rod([0, 0, 0], [.2, 2.2, 0], .07, '#a5744a'), ...N(6, j => poly([[0, 0], [.5, .15], [1.0, -.25], [.5, 0]], .02, '#3f9a4a', .2, 2.2, 0).ry(j * 1.05))).at(x, 0, -.8 - i * .4))); const js = s.prop('js', G(R(.62, .32, 1.7, '#e0383e', 0, .12, 0, .12), R(.4, .26, .8, '#ffffff', 0, .4, -.2, .1), rod([0, .5, .3], [0, .86, .45], .03, '#23252f'), rod([-.26, .88, .42], [.26, .88, .42], .03, '#23252f'))).at(0, -.05, -1.9); const dog = s.prop('dog', PR.dog({ c: '#8a5a34', c2: '#f4e6d0', col: '#ffd23f' })); const helm = S(.2, '#2f5bff', 0, .1, .02, 1); dog.head.add(helm); s.prop('iou', held('I.O.U.\n£100\n— Gary', .4, .46, { font: 'Marker' }), GP).at(0, -6, 0); const tag = s.prop('tag', lab(s, c => c.on('p50') ? '£50' : c.on('p80') ? '£80' : c.on('p95') ? '£95' : '£100', .85, .42, .0, 2.55, .5, 0, { c: '#24346b' })); s.add(tag); const see = s.prop('see', G()); const plank = G(R(2.4, .08, .3, '#c98a4a', 0, 0, 0, .02), sign('PRICE', .7, .3, { bg: '#2f5bff', c: '#fff', d: .04 }, -.85, .4, 0), sign('YIELD', .7, .3, { bg: '#1f9d55', c: '#fff', d: .04 }, .85, .4, 0)); see.add(C(0, .25, .5, '#6b4226', 0, 0, 0, 4), plank.at(0, .5, 0)); see.at(20, 0, 0); s.add(PR.floor(9, 7, '#f0dcae').at(20, 0, 0)); const gs = N(7, i => s.extra(`s${1 + i % 8} h:slick/blond t:shirt/yellow l:pink g:shades mo:blond`, -1.8 + i * .6, -1.2 - (i % 2) * .5, 0, { act: 'wave' })); s.cam('see', [20, 1.5, 8.8], [20, 1.0, 0], 34); s.cams.wide = { eye: [0, 1.8, 6.6], look: [0, 1.45, -.4], fov: 40 };
    return (t, c) => { const j = c.on('jet') && !c.on('beach'); js.visible = c.on('jet'); js.position.x = j ? 1.2 * sin(t * 1.4) : 1.5; js.position.y = -.05 + .07 * sin(t * 4); js.rotation.y = j ? PI / 2 * Math.sign(cos(t * 1.4)) : .6; const G_ = s.P.gary.root; if (j) { G_.position.x = js.position.x; G_.position.z = -1.9; G_.position.y = -.05 + .07 * sin(t * 4); G_.rotation.y = js.rotation.y; } dog.visible = c.on('dog'); dog.at(.75, 0, .1).ry(-.4); dog.tail.rotation.z = .8 * sin(t * 15); plank.rotation.z = c.on('yup') ? .28 * eo(c.cue('yup') / .4) : 0; gs.forEach(g => g.visible = c.on('garys')); };
  },
  shots: `
1 cu gary crash | gary:grin+thumbs2 | pop:OWES YOU £100~yellow~380~130 ; #ding
.@IOU cu a push | a:think+hold=iou | #paper
2 cu b | b:smile+pinch | !p95 ; pop:£95~green~380~230 ; #tick
3 wide crash | gary:at>0/-1.9/0+wow+steer+sit=.6 | !jet ; #engine ; #splash
4 cu b crash | b:sus+stop | !p80 ; pop:£80~yellow~380~230 ; #slide
5 wide crash | gary:at>0/-.3/0+proud+present | !beach ; !dog ; #bark
6 cu b crash | b:angry+no | !p50 ; pop:£50~red~380~230 ; #slide
7 cu gary | gary:nerv+pray | #squeak
8 cu a push | a:smug+hold=iou | #sting
.@fifty two a,b | a:evil+hold=iou, b:sus+cross | #tick
.@doubled cu a crash | a:money+cheer | pop:£50 → £100~green~380~160 ; #cash
9 cam see push | - | !yup ; #slideup ; #ding@Yield
.@They're wide crash | gary:grin+wave | !garys ; #laugh:.5
`,
};
D2.N07 = {
  mood: 'day', title: 'SHE SELLS ICE CREAM.\n*HE SELLS UMBRELLAS.*', end: { mode: 'market', who: 'ice,um', arm: ['shrug', 'thumbs'] }, stk: { q: 'What you both make tomorrow', b: 49, k: 51 }, music: 'folk*1.1',
  cast: { ice: ['s2 h:pony/pink t:apron/pink/white l:white lash', -1.05, -1.0, 15, { to: 'um' }], um: ['s3 h:curly/brown t:turtle/navy l:char hat:bowler/black mo:brown', 1.05, -1.0, -15, { to: 'ice', arm: 'cross' }] },
  set(s) {
    s.add(PR.floor(20, 14, '#cfd6c0'), B(20, .06, 2, '#b8bfae', 0, 0, 2.6), hill(-5, -9, 5, '#86b05a'), hill(5, -9, 6, '#9cc06a'), stall(-1.1, -.35, { w: 1.7, c: '#ff8fc0', c2: '#fff', top: '#ffd9e8', tx: 'ICE CREAM', h: 2.4 }), stall(1.1, -.35, { w: 1.7, c: '#24346b', c2: '#7f93c0', top: '#4d5a80', tx: 'UMBRELLAS', h: 2.4 }), ...N(3, i => G(C(.09, 0, .22, '#d9a066', 0, 0, 0, 8), S(.11, ['#ff8fc0', '#fff3c4', '#7cc4a4'][i], 0, .26, 0, 1)).at(-1.5 + i * .3, .98, -.2)), ...N(3, i => G(rod([0, 0, 0], [0, .5, 0], .015, '#6b4226'), C(.0, .1, .4, ['#e0383e', '#ffd23f', '#2f7d3e'][i], 0, .1, 0, 7)).at(.8 + i * .3, .98, -.2).rz(.2))); const sun = s.prop('sun', G(S(.8, '#ffd23f!', 0, 0, 0, 1), ...N(8, i => B(.1, .4, .05, '#ffd23f!', cos(i * .785) * 1.1, sin(i * .785) * 1.1 - .2, 0)))).at(0, 4.9, -5); s.add(sun); const cs = [-1.4, 0, 1.4].map(x => PR.cloud(x, 4.4, -3, 1.2, '#7a8296')); s.add(cs); const rn = PR.rain(90, 7, 5, 5, { c: '#bfe0ff@.6' }); s.add(rn); const sn = PR.rain(90, 7, 5, 5, { ball: .035, c: '#ffffff', sp: 1.2 }); s.add(sn); const sl = s.prop('sl', G(R(.5, .06, 1.1, '#c8322b', 0, .2, 0, .02), ...[-1, 1].map(q => B(.05, .2, 1.2, '#6b4226', q * .2, 0, 0)))).at(0, 0, 1.0); const m1 = s.prop('m1', lab(s, c => c.on('half') ? '£50' : c.on('rain') ? '£0' : '£100', .75, .4, -1.05, 3.0, .1, 0, { c: '#e0508a' })), m2 = s.prop('m2', lab(s, c => c.on('half') ? '£50' : c.on('rain') ? '£100' : '£0', .75, .4, 1.05, 3.0, .1, 0, { c: '#24346b' })); s.add(m1, m2); const q1 = mob(s, 1, { x0: -1.6, x1: -.7, z0: .9, n: 3, yaw: 180, seed: 6 }), q2 = mob(s, 1, { x0: .7, x1: 1.6, z0: .9, n: 3, yaw: 180, seed: 16 }); s.cams.wide = { eye: [0, 1.9, 9.4], look: [0, 1.8, -.8], fov: 42 };
    const L = s.lk, d = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb] }; return (t, c) => { const r = c.on('rain') && !c.on('sun2') || (c.on('rain2') && !c.on('snow')), w = c.on('snow'); L.key = r ? [.6, .68, .85] : w ? [1.1, 1.12, 1.25] : d.key; L.bgt = r ? [.28, .33, .42] : w ? [.6, .7, .85] : d.bgt; L.bgb = r ? [.5, .55, .62] : w ? [.92, .95, 1] : d.bgb; sun.visible = !r && !w; sun.rotation.z = t * .3; cs.forEach(x => x.visible = r || w); rn.visible = r; rn.run(t); sn.visible = w; sn.run(t); m1.visible = m2.visible = c.on('m'); q1.forEach(e => e.visible = !r && !w && c.on('m') && !c.on('half')); q2.forEach(e => e.visible = r && !c.on('half')); sl.visible = c.on('snow'); };
  },
  shots: `
1 wide push | ice:proud+wave, um:proud+present | #tick
.@hate two ice,um crash | ice:angry+cross, um:angry+hips | #thunder:.5
2 wide crash | ice:money+cheer, um:sad+droop | !m ; #cash
.@nothing cu um | um:cry+beg | #wah
3 wide crash | um:money+cheer, ice:sad+rest | !rain ; #rain ; #thunder
.@flake cu ice | ice:dead+show | #splash:.5
4 cu um push | um:think+offer | #ding
5 wide crash | ice:sus+chin, um:smile+pinch | !half ; !sun2 ; #ding ; #ding@Rain ; !rain2@Rain
.@Every wide push | ice:smile+shrug, um:smile+shrug | pop:£50. EVERY DAY.~yellow~380~140@Every ; #cash
6 cu ice crash | ice:pout+hips | #squeak
7 cu um | um:proud+pointup | #ding
8 two ice,um | ice:think+chin, um:smug+nod | list:Sell the best day~Lose the worst^2.6 ; #tick
9 wide crash | ice:shock+look>up, um:shock+look>up | !snow ; #bell ; #wind
10 cu um push | um:nerv+shrug | #badum
11 cu ice | ice:tremble+hug | #tick
`,
};
D2.N08 = {
  mood: 'pastel', title: "HE'S EIGHT. HE'S A\n*MARKET MAKER.*", end: { mode: 'market', who: 'kid,t', arm: ['proud', 'facepalm'].map((x, i) => i ? x : 'cross') }, stk: { q: 'One football sticker', b: 40, k: 50 }, music: 'chip*.95',
  cast: { kid: ['s6 h:afro/black t:sweater/red l:shorts/slate f:black b:.74 tie:navy', 0, -.2, 0, { to: 'cam', y: .0 }], c: ['s1 h:mop/ginger t:sweater/red l:shorts/slate f:black b:.72', -1.0, .75, 40, { to: 'kid' }], t: ['s3 h:bob/brown t:dress/forest/tan g lash', 4, .4, -50, { to: 'kid' }] },
  set(s) {
    s.add(stkLogo(1.2, 2.1, 2.2, -3.05, 0, { bg: '#2f5bff' })); s.add(PR.floor(20, 14, '#8a90a0'), PR.wall(12, 3.4, '#c8745a', 0, -3.2), sign('OAKFIELD PRIMARY', 3, .4, { bg: '#24346b', c: '#fff', font: 'InterX' }, 0, 3.0, -3.1), ...N(5, i => B(.6, .02, .6, ['#ffd23f', '#e0383e', '#4be08a', '#5fb0ff', '#ff8fc0'][i], -1.8, 0, -2.4 + i * .65)), T(1.3, .03, '#ffffff', 1.9, .01, 1.2, 24).rx(PI / 2), PR.tree(-3, -2.4), G(R(1.5, .62, .6, '#c98a4a', 0, 0, 0, .03), sign('BUY 40p   SELL 50p', 1.35, .36, { bg: '#fffdf7', font: 'Marker', d: .02 }, 0, .46, .32)).at(0, 0, .35)); const stk_ = (c, n) => G(R(.17, .22, .01, '#fff', 0, 0, 0, .01), B(.14, .13, .012, c, 0, .06, 0), S(.035, '#d9a066', 0, .14, .01, 0), B(.08, .05, .02, c, 0, .06, .005)); const al = s.prop('al', G(R(.5, .04, .36, '#2f5bff', 0, 0, 0, .01), ...N(6, i => stk_(['#e0383e', '#4be08a', '#ffd23f'][i % 3]).rx(-PI / 2 + .1).at(-.16 + (i % 3) * .16, .05, -.02 + Math.floor(i / 3) * .16)))).at(-.3, .63, .35); s.add(al); const cash = s.prop('cash', G(...N(14, i => C(.05, .05, .02, i % 3 ? '#e0b23a' : '#c9ccd4', (i % 4) * .08, .63 + Math.floor(i / 4) * .022, .42 - (i % 2) * .1)))).at(.25, 0, 0); s.add(cash); const tr = s.prop('tr', G(R(.7, .5, .9, '#e0383e', 0, .25, 0, .04), ...N(28, i => stk_('#4be0a8').at(-.24 + (i % 4) * .16, .7 + Math.floor(i / 4) * .06, -.3 + (i % 7) * .09).rz((i % 3 - 1) * .2)), ...[-1, 1].flatMap(a => [-1, 1].map(b => T(.12, .04, '#222', a * .38, .12, b * .3, 10).ry(PI / 2)))));  s.prop('stt', stk_('#e0383e').sc(1.4), [0, 0, .08, 0, 0, 0]).at(0, -6, 0); const line = mob(s, 1, { x0: -2.0, x1: -1.0, z0: 1.3, n: 4, yaw: 150, seed: 33, sc: .68 }); const p2 = s.prop('p2', lab(s, c => c.on('ten') ? 'BUY 10p' : 'BUY 40p', 1.0, .36, 0, 1.75, -.2, 0, { c: '#c8202f' })); s.add(p2); s.cams.wide = { eye: [.2, 1.45, 5.4], look: [0, .95, -.2], fov: 42 };
    return (t, c) => { tr.visible = c.on('gk'); tr.position.set(lerp(-3, -1.75, eo(c.cue('gk') / .6)), 0, .55); tr.rotation.y = PI / 2; p2.visible = c.on('gk'); line.forEach((e, i) => { e.visible = !c.on('gk') && !c.on('teach'); }); cash.scale.y = 1; };
  },
  shots: `
1 cu kid push | kid:smug+present | #ding
.@sell wide crash | kid:proud+give, c:happy+hold=stt | #cash
2 cu kid crash | kid:flat+cross | box:Age 8~white~330 ; #tick
.@cleared ins cash d1.6 | - | pop:£9~green~380~240 ; #cash
3 cu c | c:happy+show+hold=stt | #tick
4 cu kid crash | kid:sus+stop | #scratch
.@Who's cu kid push | kid:smug+pointcam | pop:NEXT~yellow~380~240 ; #ding
5 wide | kid:focus+give, c:star+reach | list:Buys at 40~Sells at 50~Keeps 10^3 ; #tick ; #tick@guess ; #ding@gap
6 wide crash | c:proud+push | !gk ; #train:.3 ; #scratch
.@All#1 ins tr p8 d1.5 crash | - | pop:60 GOALKEEPERS~red~380~130 ; #wah
7 cu kid push | kid:think+chin | #clock
.@ten cu kid crash | kid:smug+pinch | !ten ; pop:10p~red~380~260 ; #thud
8 cu c | c:shock+gasp2 | #slide
.@Nobody cu kid | kid:proud+dust | #fanfare
9 wide crash | t:at>1.05/.35/-45+angry+hips, kid:nerv+behind | !teach ; #door
10 cu kid push | kid:smug+shrug | #badum
11 cu t | t:shock+gasp | #ding
`,
};
D2.N09 = {
  mood: 'dusk', title: "SAME AVERAGE.\n*ONE'S ON TWO WHEELS.*", end: { mode: 'prob', who: 'you,b', arm: ['cross', 'steer'] }, stk: { qs: [['Same return. Which has the better Sharpe ratio?', ['The bumpy one', 'The smooth one'], 1]] }, music: 'spy*1.05',
  cast: { you: ['s1 h:bun/blond t:suit/cream/sky l:cream lash', 0, 1.25, 10, { to: 'cam' }], a: ['s8 h:side/grey t:vest/slate/white l:char g mo:grey', -1.35, .35, 20, { to: 'you', arm: 'behind' }], b: ['s3 h:wild/black t:shirt/red l:tan g:shades bigbeard:black ear:gold', 1.35, .35, -20, { to: 'you', arm: 'hips' }] },
  set(s) {
    s.add(PR.floor(24, 16, '#5a5a6a'), B(24, .08, 1.0, '#b0a8b0', 0, 0, 1.6), ...N(6, i => B(.9, .02, .12, '#fff', -5 + i * 2, .0, -2.6)), ...N(5, i => PR.tower(-5 + i * 2.5, -8, { h: 5 + (i * 5 % 4), c: ['#7a6a9a', '#8a6a8a'][i % 2], lit: 1, seed: i + 2 })), PR.post(-2.6, 1.5), PR.post(2.6, 1.5), sign('TAXIS', 1.1, .35, { bg: '#ffd23f', font: 'InterX' }, 0, 3.0, -1.2), C(.03, .03, 2.9, '#8a8d96', 0, 0, -1.25)); const ca = s.prop('ca', PR.car(0, 0, { c: '#4d5564', taxi: 1 })).at(-1.45, 0, -.9), cb = s.prop('cb', PR.car(0, 0, { c: '#e0383e', taxi: 1 })).at(1.45, 0, -.9); ca.ry(.5); cb.ry(-.5); const rd = s.prop('rd', G(PR.floor(12, 7, '#5a5a6a'), ...N(6, i => B(.9, .02, .1, '#fff', -5 + i * 2, 0, .1)), ...N(4, i => PR.tree(-4 + i * 2.6, -2.4, { h: 2.4, c: '#5a8a5a' })))).at(20, 0, 0); s.add(rd); const c2 = s.prop('c2', PR.car(0, 0, { c: '#e0383e', taxi: 1 })); const pl = PR.puff(12, .4, '#d9d2dc', { sc: .16 }); s.add(pl); const ch = s.prop('ch', scrn(s, (g, w, h, c, t) => { g.fillStyle = '#17182a'; g.fillRect(0, 0, w, h); const A = [28, 32, 30, 29, 31, 30], Z = [4, 56, 12, 58, 8, 42]; const k = cl(c.cue('ch') / .9); const dr = (L, y0, col, tx) => { block(g, tx, w * .04, h * y0, w * .4, h * .1, { font: 'InterX', c: col, al: 'left' }); L.forEach((v, i) => { const bh = h * .34 * v / 60 * k; g.fillStyle = col; g.fillRect(w * (.05 + i * .155), h * (y0 + .45) - bh, w * .12, bh); }); g.strokeStyle = '#ffd23f'; g.lineWidth = h * .012; g.setLineDash([w * .03, w * .02]); g.beginPath(); const y = h * (y0 + .45) - h * .17; g.moveTo(w * .04, y); g.lineTo(w * .96, y); g.stroke(); g.setLineDash([]); }; dr(A, .02, '#8fb0d8', 'TAXI A'); dr(Z, .51, '#ff6a5a', 'TAXI B'); }, 0, 2.1, .6, 0, { w: 1.5, h: 1.9 })); s.add(ch); s.cam('rd', [20, 1.6, 8.2], [20, 1.0, 0], 42); s.cams.wide = { eye: [0, 1.75, 7.6], look: [0, 1.35, -.2], fov: 42 };
    return (t, c) => { s.now = t; const q = c.cue('go'); c2.visible = q >= 0; const x = 17.6 + ((q * 3.4 + 1.1) % 5.2); c2.position.set(x, 0, .2); c2.rotation.set(0, PI / 2, 0); c2.rotation.order = 'YXZ'; c2.rotation.z = .55 + .12 * sin(t * 13); c2.position.y = .3; pl.visible = q >= 0; pl.at(x - 1.2, .2, .2); pl.run(t); ch.visible = c.on('ch') && !c.on('noch'); cb.rotation.z = c.on('tilt') ? .5 : 0; cb.position.y = c.on('tilt') ? .28 : 0; };
  },
  shots: `
1 cu you crash | you:worry+look>left | #plane
.@two#1 wide crash | a:smile+wave, b:grin+pointcam | #horn
.@average wide push | - | pop:30 MIN. BOTH.~yellow~380~150 ; #ding
2 cu a push | a:smile+pinch | list:28~32~30^2.4 ; #tick ; #tick@Thirty-two ; #tick@Thirty#2
3 cu b crash | b:laugh+steer | pop:4 MIN~red~380~210 ; #whoosh
.@Another cam rd crash shake | - | !go ; #horn ; #squeak
.@cousin's cu b push | b:proud+present | #bell
4 cu you | you:think+chin | #clock
5 cam rd crash | - | !go ; #train:.3 ; #horn
.@two cu you crash | you:shock+point>cb | #scratch
6 wide crash | you:at>9/9/0 | !ch ; #slideup
.@bumpy ins ch d1.1 crash | - | #tick ; arrow:ch~red
.@Divide cu a | a:proud+pointup | pop:REWARD ÷ BUMPS~yellow~380~130 ; #ding
7 cu a crash | a:proud+hips | !noch ; box:Sharpe ratio~white~330 ; #fanfare
.@lucky cu b | b:laugh+flail | #laugh:.5
8 cu b push | b:evil+present | !tilt ; #engine
9 cu you | you:at>0/1.25/10+cringe+no | #tick
`,
};
import { folder } from "./folder.mjs"; Object.assign(D2, await folder("normal4"));   // b4: one file per reel in reels/normal4/
import { hooks } from "../core/hooks.mjs"; hooks(D2);   // NB03H and so on: new hook and CTA (kit/vary.py)
export default D2;
