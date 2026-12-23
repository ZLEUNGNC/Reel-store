import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
D2.M01 = {
  mood: 'nightin', title: 'THE\n*$225 MILLION*\nTYPO', end: { mode: 'oa', who: 'tr,boss', arm: ['facepalm', 'cross'] }, music: 'tense', stk: { qs: [['1 × 610,000', ['610,000', '61,000', '6.1', '1'], 0], ['610,000 × 1', ['610,000', '1', '61', '6,100'], 0]] },
  cast: { tr: ['s8 h:parted/black t:shirt/white tie:red l:navy', 0, -.15, 0, { to: 'scr' }], boss: ['s8 h:slick/grey t:suit/char/white/wine l:char wr g:square', 1.5, -.5, -50, { to: 'tr' }] },
  set(s) {
    s.add(stkPoster('CHECK\nTWICE', .9, 1.2, 3.4, 3.1, -3.75)); s.add(PR.room(10, 8, 4.2, { f: '#3a4058', w1: '#57607e' }), ...[-3, -1, 1, 3].map((x, i) => PR.win(x, 1.3, -3.9, 0, { w: 1.6, h: 2.1, night: 1, city: 1 })), PR.desk(0, .55, { w: 1.9, c: '#c9ccd4', panel: 0, drawers: 0 }), sign('東京 2005', 1.6, .4, { bg: '#c8202f', c: '#fff', glow: 1 }, 0, 3.95, -3.8)); const kb = s.prop('kb', G(R(.6, .03, .2, '#23252f', 0, 0, 0, .01), ...N(24, i => B(.036, .02, .036, i % 7 ? '#e6e8ee' : '#ffd23f', -.24 + (i % 8) * .068, .03, -.055 + Math.floor(i / 8) * .055)))).at(0, .75, .62);
    const o = (c) => c.on('swap') ? ['610,000', '¥1'] : ['1', '¥610,000']; const scr = s.prop('scr', scrn(s, (g, w, h, c) => { const [a, b] = o(c); g.fillStyle = c.on('sold') ? '#4a0e14' : '#0e1a33'; g.fillRect(0, 0, w, h); block(g, 'SELL', w * .06, h * .06, w * .4, h * .2, { c: '#ffd23f', font: 'InterX', al: 'left' }); block(g, a, w * .06, h * .3, w * .88, h * .3, { c: '#fff', font: 'Mono' }); block(g, 'AT ' + b, w * .06, h * .64, w * .88, h * .28, { c: '#4be08a', font: 'Mono' }); }, 0, 1.95, -3.0, 0, { w: 2.6, h: 1.35 })); s.add(scr);
    const pile = N(41, i => { const m = PR.stack(-3.2 + (i % 9) * .34, Math.floor(i / 9) * .3, -2.4 + (i % 2) * .1, .28, { w: .3, c: '#fff3c4', seed: i }); s.add(m); return m; }); const one = s.prop('one', G(B(.5, .34, .03, '#fff3c4'), texq(.44, .28, (g, w, h) => block(g, '1 SHARE', 0, 0, w, h, { font: 'InterX' }), 0, .17, .02, 0, { cut: true }))).at(-.68, .75, .5); const btn = s.prop('btn', G(C(.3, .34, .14, '#5a5f6e', 0, 0, 0, 18), C(.24, .24, .1, '#4be08a!', 0, .13, 0, 18), texq(.4, .2, (g, w, h) => block(g, 'BUY', 0, 0, w, h, { font: 'InterX', c: '#0e3a20' }), 0, .235, 0, 0, { cut: true }).rx(-PI / 2))).at(20, .8, 0); s.add(PR.floor(12, 10, '#2f5bff').at(20, 0, 0)); const hands = N(9, i => s.extra(randSpec(rng(i + 51)), 18.4 + (i % 5) * .8, -.7 - Math.floor(i / 5) * .8, 0, { act: 'jump' }));
    s.add(PR.floor(12, 10, '#5a2a30').at(40, 0, 0), PR.wall(12, 5, '#7a3a42', 40, -2.6), PR.table(1.8, .7, .8, '#3b2a20', { x: 40, z: .5 }), ...N(4, i => C(.02, .02, .3, '#222', 39.6 + i * .27, .8, .6))); s.mark('press', 40, -.2, 0); s.cam('hall', [20, 2.0, 5.2], [20, 1.05, 0], 42); s.cam('press', [40, 1.6, 4.6], [40, 1.25, 0], 40); s.cams.wide = { eye: [.6, 1.9, 5.6], look: [0, 1.45, -1], fov: 44 };
    return (t, c) => { s.now = t; pile.forEach((m, i) => m.visible = c.on('swap') && c.cue('swap') > i * .02); one.visible = !c.on('swap'); hands.forEach((h, i) => h.position.y = .1 * abs(sin(t * 9 + i))); btn.children[1].position.y = .13 - .06 * abs(sin(t * 11)); };
  }, vfx: { boss: 'hall' },
  shots: `
1 wide push | tr:focus+type | #type
.@one#1 ins one d1.6 crash | - | #tick ; pop:1 SHARE~yellow~1020~120
.@six ins scr d1.1 | - | #tick ; pop:¥610,000~green~1020~130
2 cu tr crash | tr:smug+typefast | #type ; #scratch
3 ins scr d1.1 crash shake | - | !swap ; #zap
.@For wide | tr:shock+headhold | #boom ; stamp:EACH@Each
4 cu tr push | tr:scared+count+look>cam | #wah
.@about ins scr d1.4 | - | pop:ONLY ~14,000 EXIST~white~1030~110 ; #tick
5 wide crash | tr:cry+reach | !sold ; #click ; #siren:.4
.@everybody cam hall crash | - | crowd:jump ; #horn ; #click
6 cam press push | boss:at>press+sad+pray, tr:at>60/60 | flash:white ; #shutter ; cnt:0~225~MILLION DOLLARS~1.1~$
.@million cu boss | boss:cry+down | flash:white ; #shutter ; note:Mizuho Securities and J-Com, December 2005: a loss of about ¥27bn (Al Jazeera, Japan Times)
7 two boss,tr | tr:at>40.75/-.3/-40+sweat+behind, boss:at>39.55/-.2/40+angry+cross | #clock
8 cu tr crash | tr:at>0/-.15/0+cry+look>cam, boss:at>1.5/-.5/-50+flat+cross | #ding
.@check#2 xcu boss push | boss:sus+pointcam | #thud
`,
};
D2.M02 = {
  mood: 'court', title: "IT'S ILLEGAL TO\n*TRADE ONION FUTURES*", end: { mode: 'market', who: 'judge,cop', arm: ['cross', 'facepalm'] }, stk: { q: 'Price of a sack of onions', b: 0, k: 1 }, music: 'quirky', look: { bgt: [.3, .2, .16], bgb: [.5, .36, .26] },
  cast: { judge: ['s5 h:bald t:puffer/black/black hat:wig/white/x/long wr bush', 0, -1.6, 0, { y: .95, to: 'on', arm: 'rest' }], cop: ['s1 h:side/ginger t:shirt/navy l:navy hat:police/navy mo:ginger w:1.2', -1.5, -.2, 60, { to: 'on', arm: 'behind' }] },
  set(s) {
    s.add(PR.room(11, 9, 5, { f: '#7a4a2f', w1: '#9a6a48', skirt: '#5a3420', rail: '#5a3420' }), R(3, 1.7, .6, '#6b3f28', 0, 0, -1.0, .04), R(3.3, .12, .8, '#8a5638', 0, 1.7, -1.0, .03), sign('U.S.A. vs ONION', 2.0, .4, { bg: '#d9a92f', font: 'Serif' }, 0, 1.25, -.68), flag('★ ★ ★', '#24346b').at(-3.2, 0, -3), flag('★ ★ ★', '#b5283a').at(2.4, 0, -3)); const oni = (r, seed = 1) => { const g = G(S(r, '#d99a4a', 0, r, 0, 2).sc(1, .92, 1), C(0, r * .45, r * .7, '#c07f34', 0, r * 1.55, 0, 7), ...N(5, i => rod([0, r * 2.1, 0], [cos(i * 1.3 + seed) * r * .3, r * 2.7, sin(i * 1.3) * r * .3], .012, '#8fae4a', 4)), ...N(6, i => T(r * .93, .006, '#b5762e', 0, r, 0, 18).ry(i * PI / 6))); return g; };
    const on = s.prop('on', oni(.42)).at(.95, .95, .55); s.add(R(1.1, .95, .5, '#6b3f28', .95, 0, .5, .03)); const eye = [-1, 1].map(q => G(S(.075, '#ffffff', 0, 0, 0, 1), S(.035, '#1b1626', 0, 0, .055, 1)).at(q * .13, .52, .36)), mth = R(.18, .035, .03, '#5a2a12', 0, .3, .4, .01); on.add(...eye, mth); const tears = N(8, i => { const m = S(.04, '#6cc4f5', 0, 0, 0, 1); s.add(m); return m; }); const jury = mob(s, 2, { x0: 2.0, x1: 3.8, z0: -.6, dz: -.7, dy: .35, n: 4, yaw: -45, seed: 8, act: 'sad' }, randSpec);
    s.add(PR.floor(16, 10, '#8a9a5a').at(20, 0, 0), B(16, .1, 3.4, '#4a90c0', 20, .02, -2.4), PR.tower(16.6, -5.5, { h: 5, c: '#9aa3b2' }), PR.tower(19, -6, { h: 7, c: '#b0a08a' }), PR.tower(21.6, -5.6, { h: 5.6, c: '#8a94a8' }), PR.tower(23.8, -6, { h: 6.4, c: '#a08a7a' }), sign('CHICAGO, 1955', 2.2, .5, { bg: '#fffdf7', font: 'Type' }, 20, 3.6, -3.5)); const r = rng(5), hill_ = N(60, i => { const k = i / 60, a = i * 2.4; const m = oni(.17, i); m.at(20 + cos(a) * 1.3 * (1 - k), .05 + k * 1.35, .1 + sin(a) * .6 * (1 - k)); s.add(m); return m; }); const float = N(14, i => { const m = oni(.2, i); s.add(m); return m; }); const sack = s.prop('sack', G(S(.38, '#c8a57a', 0, .34, 0, 1).sc(1, .95, .8), C(.12, .2, .16, '#b08d62', 0, .62, 0, 8), sign('ONIONS', .5, .2, { d: .02, bg: '#c8a57a', c: '#3b2a20', font: 'Type' }, 0, .34, .31))).at(18.4, 0, 1.0); const tag = s.prop('tag', lab(s, c => c.on('crash') ? '0¢' : '$2.75', .7, .32, 18.4, 1.15, 1.0, 0, { c: '#c8202f' })); s.cam('chi', [20, 1.9, 6.2], [20, 1.25, 0], 42); s.cams.wide = { eye: [.2, 1.9, 6.4], look: [.1, 1.35, -.4], fov: 42 };
    return (t, c) => { const sp = s.speaker(t); const m = sp && sp.who === 'onion' ? s.env(sp, t) : 0; mth.scale.y = 1 + m * 4; on.rotation.z = .05 * sin(t * 3) + (m ? .06 * sin(t * 18) : 0); tears.forEach((q, i) => { q.visible = c.on('cry'); const k = (t * 1.2 + i * .13) % 1; q.position.set(-.35 + (i % 2) * .7 + (i > 3 ? -1.3 : 0), 2.45 - k * .8, -1.1 + (i > 3 ? 1.3 : 0)); }); hill_.forEach((q, i) => q.visible = !c.on('dump') || i < 60 - c.cue('dump') * 80); float.forEach((q, i) => { q.visible = c.on('dump'); q.position.set(15.5 + ((i * .7 + t * .9) % 9), .06 + .04 * sin(t * 3 + i), -1.6 - (i % 3) * .5); q.rotation.z = t + i; }); };
  }, vfx: { judge: 'hall' },
  shots: `
1 wide push | cop:proud+salute, judge:sus | #gavel
.@corn cu cop | cop:smile+count | #tick
.@onions ins on p4 d1.5 crash | judge:angry+point>on | stamp:ILLEGAL ; #gavel ; #boom
2 cu judge push | judge:sus+pointcam | #thud
3 ins on p4 d1.35 | - | #squeak
4 cam chi push | - | #whoosh ; box:1955~white~330
.@Then ins tag d1.4 crash | - | #tick ; pop:SELL EVERYTHING~red~1030~110
.@crash ins tag d1.5 crash shake | - | !crash ; #crash
5 ins sack p8 d1.6 | - | pop:SACK > ONIONS~yellow~380~120 ; #wah
6 cam chi crash | - | !dump ; #splash ; #splash@river
.@1958 wide crash | judge:rage+stomp, cop:smug+nod | #gavel ; #gavel@good ; box:28 August 1958~white~330
.@banned cu judge | judge:rage+point>on | note:Onion Futures Act, 1958. Still in force (Wikipedia, NPR)
7 two judge,cop | judge:cry+eyes, cop:cry+wipe | !cry ; #wah
.@crying wide | judge:cry+wipe, cop:cry+eyes | crowd:sad
8 ins on p4 d1.3 crash | - | #badum
9 cu cop push | cop:cry+thumbs+look>cam | #ding
`,
};
D2.M03 = {
  mood: 'warm', title: 'HE ATE A HOUSE.\n*FOR BREAKFAST.*', end: { mode: 'market', who: 'sa,me', arm: ['shrug', 'headhold'] }, stk: { q: 'One tulip bulb, 1637', b: 5000, k: 5500 }, music: 'waltz',
  cast: { sa: ['s4 h:wild/ginger t:stripe/navy/white l:navy hat:beanie/red bigbeard:ginger', -.75, .45, 40, { to: 'me' }], me: ['s1 h:bob/blond t:puffer/black/white l:black hat:top/black mo:blond scarf:white', 1.0, -.35, -35, { to: 'sa', arm: 'write' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.4, { f: '#6b4a30', w1: '#c9a06a', skirt: '#5a3420' }), PR.tilesOn ? 0 : 0, PR.win(-2.2, 1.2, -3.42, 0, { w: 1.5, h: 1.8, bars: 3, sky: ['#8fc3e6', '#e8f2f8'] }), PR.shelf(2.8, -3.1, { c: '#5a3420', w: 1.5 }), PR.desk(.35, .55, { w: 1.8, c: '#6b3f28' }), PR.pic((g, w, h) => { g.fillStyle = '#5fa3d9'; g.fillRect(0, 0, w, h); g.fillStyle = '#7ab648'; g.fillRect(0, h * .7, w, h); g.fillStyle = '#5a3a2a'; g.fillRect(w * .44, h * .35, w * .12, h * .4); g.strokeStyle = '#fff'; g.lineWidth = w * .03; for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .5; g.beginPath(); g.moveTo(w / 2, h * .36); g.lineTo(w / 2 + cos(a) * w * .3, h * .36 + sin(a) * w * .3); g.stroke(); } }, 1.1, 1.0, .3, 2.1, -3.4)); const bulb = s.prop('bulb', G(S(.13, '#b5762e', 0, .13, 0, 2).sc(1, 1.1, 1), C(0, .05, .14, '#8fae4a', 0, .24, 0, 6)), [0, -.05, .08, 0, 0, 0, 1]).at(.2, .81, .62); const cush = s.prop('cush', R(.42, .1, .34, '#8e1f2b', .2, .73, .6, .05)); const glow = PR.spot(.2, 3.6, .6, .2, .62, '#ffe7a0', { op: .1, r: .4 }); s.add(glow); s.prop('her', PR.fish({ c: '#9aa9b8', L: .5 }), [0, .02, .1, 0, 1.2, .4]).at(0, -6, 0); const pr = s.prop('pr', lab(s, c => c.on('fall') ? '0' : '10 YEARS\nOF WAGES', .9, .5, .2, 1.95, .5, 0, { c: '#8e1f2b' })); const hs = s.prop('hs', house(0, 0, { w: 1.6, h: 1.8, c: '#b5583a', roof: '#5a2a20', door: '#1f4a34' }).sc(.32)).at(.2, .82, .6);
    s.add(PR.floor(20, 12, '#8a9a7a').at(20, 0, 0), ...N(6, i => house(15.5 + i * 1.8, -3.6, { w: 1.6, h: 2.4 + (i % 3) * .5, c: ['#b5583a', '#e3c48a', '#7a8fae'][i % 3], roof: '#5a2a20', door: '#1f4a34' })), stall(20, -.3, { tx: 'TULIPS', c: '#e0608a', c2: '#ffffff' }), ...N(9, i => G(C(.012, .012, .3, '#3f8f4a'), lathe([[.01, 0], [.06, .04], [.06, .12], [.03, .16]], ['#e0383e', '#ffd23f', '#e27aa8'][i % 3])).at(19.2 + i * .2, .96, -.1))); const buy = mob(s, 2, { x0: 18.3, x1: 21.7, z0: 1.5, dz: .5, dy: 0, n: 6, yaw: 180, seed: 77, act: 'jump', hats: 0 }, randSpec); s.mark('st', 20, -.9, 0); s.cam('mkt', [20.2, 2.3, 6.0], [20, 1.15, 0], 42); s.cams.wide = { eye: [.1, 1.8, 5.9], look: [.1, 1.25, -.3], fov: 42 };
    return (t, c) => { const e = c.on('eat'); bulb.scale.set(1, e ? .55 : 1, 1); glow.visible = !e; hs.visible = c.on('house') && !e; hs.rotation.y = t * 1.4; bulb.visible = !hs.visible; pr.visible = !e || c.on('mk'); if (c.on('mk')) pr.position.set(20, 2.3, .5); buy.forEach((b, i) => b.visible = !c.on('fall')); };
  },
  shots: `
1 ins bulb p8 d2.4 push | - | #bell ; box:Holland, 1637~white~330@Holland
.@ten ins hs p6 d1.4 crash | - | !house ; #ding
2 wide crash | sa:walk>-.75/.45/40+happy+hold=her, me:sus+write | #door
.@herring cu sa crash | sa:grin+show | #squeak ; bub:sa~Got a herring.
3 cu sa push | sa:star+reach+hold=bulb | #sting
4 cu sa crash | sa:closed+eat+hold=bulb, me:shock+gasp2 | !eat ; #chew ; #crunch
5 cu me crash | me:rage+headhold | #thunder ; stamp:MY TULIP
6 cu sa | sa:flat+shrug+drop | #badum
7 cam mkt push | me:at>st+proud+present, sa:at>40/0/0 | !mk ; #crowd ; crowd:jump
.@nobody cam mkt crash | me:shock+look>left | !fall ; #wind ; #flatline
.@cliff ins pr d1.6 shake | me:cry+headhold | #slide ; #crash@cliff
8 cu sa crash | sa:at>-.75/.45/40+shock+look>cam, me:at>1/-.35/-35+flat | box:Probably made up~white~330 ; #scratch
.@prices cu me push | me:smug+pinch | pop:REAL~green~380~210@prices ; #ding ; note:Bulbs really did pass ten years' wages in 1637. The sailor story is probably a legend (Goldgar, Smithsonian)
9 two sa,me push d1.12 | sa:grin+rub, me:cry+facepalm | #chew
`.replace(' ; #crunch', '').replace(' ; #crowd ;', ' ; #cheer:.5 ;'),
};
D2.M04 = {
  mood: 'day', title: 'THEY PAID YOU TO\n*TAKE THE OIL*', end: { mode: 'market', who: 'you,del', arm: ['headhold', 'thumbs'] }, stk: { q: 'A barrel of oil, 20 April 2020', b: -40, k: -36 }, music: 'funk*.95',
  cast: { you: ['s6 h:afro/black t:robe/sky l:sky', -.65, .35, 35, { to: 'del' }], del: ['s2 h:crop/sand t:vest/orange l:navy hat:cap/orange/OIL beard:sand', 3.2, .4, -40, { to: 'you', arm: 'write' }] },
  set(s) {
    s.add(stkPoster('MIND\nTHE GAP', .7, .95, 3.0, 2.6, -3.35)); s.add(PR.room(9, 7, 5.6, { f: '#d9b98f', w1: '#9fd0c0', skirt: '#ffffff', right: 0 }), PR.door(1.6, 0, -3.35, 0, { c: '#e0383e' }), PR.sofa(-1.6, -1.6, { c: '#e8a23c' }), PR.lampF(-2.9, -1.4, { c: '#ffd23f' }), PR.plant(2.9, -2.6, { h: 1.3 }), PR.pic('HOME', .8, .5, -1.6, 2.4, -3.4)); const px = s.prop('px', scrn(s, (g, w, h, c, t) => { const v = c.on('neg2') ? -37.63 * eo(c.cue('neg2') / 1.3) : c.on('zero') ? 0 : c.on('one') ? 1 : c.on('ten') ? 10 : c.on('buy') ? 18.27 : -37.63 * eo(c.cue('neg') / 1.3); g.fillStyle = v < 0 ? '#3a0c12' : '#0e1424'; g.fillRect(0, 0, w, h); block(g, 'OIL', w * .05, h * .05, w * .9, h * .24, { c: '#aab4d6', font: 'InterX' }); block(g, (v < 0 ? '−$' : '$') + abs(v).toFixed(2), w * .05, h * .32, w * .9, h * .6, { c: v <= 0 ? '#ff5a5a' : '#ffd23f', font: 'Mono' }); }, -.1, 2.3, -3.3, 0, { w: 1.5, h: .85 })); s.add(px); const bs = N(22, i => { const m = barrel(['#24346b', '#2f7d3e', '#b5283a'][i % 3], 'OIL'); const L = i < 12 ? [[-2.8, .3], [-2.2, -.5], [-1.9, .9], [2.2, -1.9], [2.7, -1.0], [-.9, -2.7], [0, -2.6], [.8, -2.4], [-2.9, -.9], [1.9, -.9], [-1.4, -.6], [2.6, .1]][i] : [[-2.8, .3], [-2.2, -.5], [2.2, -1.9], [2.7, -1.0], [-.9, -2.7], [0, -2.6], [.8, -2.4], [-2.9, -.9], [1.9, -.9], [-1.4, -.6]][i - 12]; m.at(L[0], i < 12 ? 0 : .8, L[1]); s.add(m); return m; });
    s.add(PR.floor(6, 5, '#f4f1ec').at(20, 0, 0), PR.wall(6, 4, '#8fc3e6', 20, -1.6)); PR.tilesOn(s.scene, 0, 0, { c: '#ccc' }); const bath = s.prop('bath', G(R(1.9, .6, .9, '#ffffff', 0, .08, 0, .14), R(1.7, .05, .7, '#15161d', 0, .64, 0, .02), ...[-1, 1].map(q => C(.03, .03, .4, '#c9ccd4', q * .1, .66, -.38)), PR.duck('#ffcf2e', 1).at(.5, .66, .1), barrel('#24346b', 'OIL', .7).at(-.4, .35, -.05))).at(20, 0, 0); s.add(bath); const road = s.prop('road', G(PR.floor(14, 5, '#4d5564'), ...N(7, i => B(.8, .02, .12, '#fff', -6 + i * 2, 0, 0)), PR.tree(-2.5, -1.8), PR.tree(2.2, -1.9, { c: '#5a9a3a' }), PR.cloud(-1.2, 3.2, -6), PR.cloud(1.6, 3.8, -7, 1.2), sign('M25', .9, .5, { bg: '#2f5bff', c: '#fff', font: 'InterX' }, 0, 2.1, -1.6), C(.03, .03, 1.7, '#8a8d96', 0, 0, -1.65))).at(40, 0, 0); s.add(road); const wd = S(.28, '#c8a06a', 40, .3, .6, 1); s.add(wd); s.cam('road', [40, 1.5, 5.4], [40, .8, 0], 40); s.cams.wide = { eye: [.1, 1.85, 6.0], look: [.1, 1.25, -.5], fov: 44 };
    return (t, c) => { s.now = t; bs.forEach((m, i) => m.visible = c.on('fill') ? c.cue('fill') > i * .06 : c.on('del') && i < 4); wd.position.x = 37 + (t * 2.4 % 6); wd.rotation.z = -t * 8; };
  },
  shots: `
1 ins px d1.3 crash | - | !neg ; #slide ; note:US crude settled at minus $37.63 on 20 April 2020 (S&P Global, CFTC)
.@They'd cu you crash | you:wow+point>cam | pop:PAY YOU~green~380~200 ; #cash
2 cu you push | you:smug+phone | !buy ; #tick
.@never cu you | you:no+stop | #tick
.@sell ms you | you:happy+dust | #whoosh
3 cam road crash | - | #wind ; box:Nobody's driving~white~330
.@doorbell cu you crash | you:shock+look>del, del:at>.95/.35/-35 | #ring
4 two you,del crash | del:flat+write, you:shock | !del ; #thud ; #thud@Where
5 cu you | you:nerv+shrug | #clock
.@bath ins bath p14 d1.1 crash | - | #splash ; #bubble
6 wide crash | you:scared+headhold, del:happy+thumbs | !fill ; #thud ; #thud@everybody
.@Ten ins px d1.25 | - | !ten ; #tick
.@One#1 ins px d1.2 | - | !one ; #tick
.@Zero ins px d1.1 crash | - | !zero ; #flatline
7 ins px d1.15 push | - | !neg2 ; #slide ; tint:red~.12
8 cu del push | del:smug+give | #cash ; pop:−$37~red~380~230
9 two you,del | you:cry+write, del:happy+cross | #scrib
.@When cu you crash | you:think+pointup | pop:PRICE < 0~yellow~380~170 ; #ding
`,
};
D2.M05 = {
  mood: 'server', title: '*$10 MILLION*\nA MINUTE', end: { mode: 'oa', who: 'boss,tech', arm: ['headhold', 'surrender'] }, music: 'techno*.9',
  cast: { boss: ['s3 h:ring/grey t:shirt/sky tie:navy l:char w:1.3 mo:grey', -1.0, .75, 60, { to: 'tech' }], tech: ['s7 h:locs/black t:hoodie/purple l:char g:square', .55, .8, -30, { to: 'boss' }] },
  set(s) {
    s.add(stkLogo(1.2, 2.2, 3.3, -2.9, 0, { bg: '#0e1330', glow: 1 })); s.add(PR.floor(14, 12, '#1a2636'), PR.wall(14, 6, '#141f2e', 0, -3)); PR.tilesOn(s.scene, 14, 10, { s: .8, c: '#22344a' }); const rk = N(8, i => { const m = G(R(.62, 2.1, .6, '#0d1420', 0, 0, 0, .03)); const li = N(10, j => { const q = B(.44, .03, .02, '#38e08a!', 0, .25 + j * .17, .31); m.add(q); return q; }), rd = N(10, j => { const q = B(.44, .05, .02, '#ff3a3a!', 0, .25 + j * .17, .312); m.add(q); return q; }); m.li = li; m.rd = rd; m.add(sign(String(i + 1), .3, .3, { bg: '#0d1420', c: '#8fd8ff', font: 'Mono', d: .01 }, 0, 2.3, .28)); m.at(-2.66 + i * .76, 0, -1.6); s.add(m); return m; }); s.prop('r8', rk[7]); s.prop('r7', rk[3]); const ey = [-1, 1].map(q => { const e = G(S(.09, '#ff3a3a!', 0, 0, 0, 1), S(.04, '#fff!', 0, .02, .07, 0)).at(q * .15, 1.75, .3); rk[7].add(e); return e; }); const jaw = B(.4, .1, .03, '#ff3a3a!', 0, 1.42, .31); rk[7].add(jaw); const bill = N(60, i => { const m = B(.24, .01, .12, '#4fae6a'); s.add(m); return m; }); const tot = s.prop('tot', lab(s, (c, t) => { const q = c.on('upd') ? c.cue('go2') : c.cue('go'); return q < 0 ? '$0' : '−$' + Math.min(440, Math.floor(q * (c.on('all') ? 26 : 9))) + 'M'; }, 1.9, .5, 0, 3.4, -2.6, 0, { c: '#ff5a5a', bg: '#0a0f18', font: 'Mono' })); s.add(tot); const cl_ = s.prop('clk', PR.clock(0, 0, 0, { r: .4, h: 9, m: 30 })).at(-2.7, 3.2, -2.9); s.cams.wide = { eye: [0, 1.9, 6.2], look: [0, 1.65, -.8], fov: 46 }; const r = rng(4), v = N(60, () => [r() - .5, r(), r()]);
    return (t, c) => { rk.forEach((m, i) => { const g8 = c.on('go') && (!c.on('upd') || c.on('go2')); const bad = (i === 7 && g8) || c.on('all'); const old = i === 7 && !g8; m.li.forEach((q, j) => q.visible = !bad && !old && (c.on('upd') ? c.cue('upd') > i * .13 : 1) && sin(t * 9 + i * 2 + j * 3) > -.7); m.rd.forEach((q, j) => q.visible = bad && sin(t * 25 + j * 2 + i) > -.4); m.position.x = -2.66 + i * .76 + (bad ? .012 * sin(t * 60 + i) : 0); }); const g8 = c.on('go') && (!c.on('upd') || c.on('go2')); ey.forEach(e => e.visible = g8); jaw.visible = g8; jaw.scale.y = .4 + abs(sin(t * 14)); bill.forEach((m, i) => { m.visible = g8 && (c.on('all') || i < 26); const k = (t * (.7 + v[i][2] * .5) + v[i][1]) % 1, sx = c.on('all') ? rk[i % 8].position.x : rk[7].position.x; m.position.set(lerp(sx, sx + v[i][0] * 3.4, k), 1.4 + 2.2 * k - 3.2 * k * k, -1.2 + k * 1.9); m.rotation.set(t * 7 + i, t * 5, i); }); };
  },
  shots: `
1 ins r8 p2 d1.25 crash | - | !go ; #alarm:.5 ; #slide
.@ten wide crash shake | boss:shock+headhold, tech:shock+gasp2 | pop:$10M A MINUTE~red~700~120 ; #crash
.@forty cu boss | boss:cry+headhold | #clock
2 wide | boss:proud+hips, tech:focus+typefast | !upd ; #beep ; box:August 2012~white~330
.@Seven cu tech push | tech:smile+dust | #beep2
.@One ins r8 p2 d1.3 crash | - | #sting ; stamp:FORGOTTEN~red@forgotten
3 ins clk d1.6 | - | #bell ; pop:9:30~white~380~230
.@eight ins r8 p2 d1.2 push | - | !go2 ; #rumble
4 ins r8 d1.1 crash quake | - | pop:BUY HIGH~red~380~160 ; #zap
.@Sell#1 cu tech crash | tech:scared+headhold | pop:SELL LOW~yellow~380~160 ; #zap
.@Over wide quake | boss:rage+flail, tech:scared+typefast | #alarm ; pop:1,000+ A SECOND~white~700~110
5 cu boss crash | boss:rage+pointL>r8 | #siren:.4
6 cu tech | tech:star+pointup | #ding
7 wide push | tech:happy+type | #beep
.@problem wide crash quake | boss:shock+faint, tech:shock+surrender | !all ; #boom ; #alarm
8 ins tot d1.4 push | - | #slide ; #flatline@quarter ; note:Knight Capital, 1 August 2012: $440m in about 45 minutes (Fortune, SEC)
.@Gone cu boss | boss:dead+droop | #wind
9 cu tech push | tech:sad+look>cam+pointcam | #ding
.@Now two boss,tech | boss:dead+droop, tech:nerv+thumbs | #badum
`,
};
D2.M06 = {
  mood: 'warm', title: 'THE STOCK EXCHANGE\nWAS A *COFFEE SHOP*', end: { mode: 'market', who: 'tr,wig', arm: ['cheer', 'present'] }, stk: { q: 'A cup of coffee, 1698', b: 1, k: 2 }, music: 'bossa', look: { key: [1.3, 1.0, .7] },
  cast: { tr: ['s2 h:curly/brown t:suit/wine/cream l:shorts/cream f:brown w:1.2 beard:brown', -.8, .5, 40, { to: 'land' }], wig: ['s5 h:bald t:suit/teal/cream hat:wig/white l:shorts/cream f:black', .9, .6, -35, { to: 'tr' }], land: ['s1 h:bun/red t:apron/cream/brown l:brown', 0, -1.35, 0, { to: 'tr', arm: 'wipe' }] },
  set(s) {
    s.add(PR.room(10, 7.5, 4, { f: '#5a3a26', w1: '#8a6244', skirt: '#3b2417', rail: '#3b2417' }), R(3.6, 1.0, .5, '#4a2d1c', 0, 0, -.85, .03), B(3.8, .06, .62, '#7a4e30', 0, 1.0, -.85), PR.shelf(-2.6, -3.3, { c: '#3b2417' }), PR.shelf(2.6, -3.3, { c: '#3b2417', seed: 5 }), ...N(5, i => candle(.22).at(-1.6 + i * .8, 1.06, -1.0)), ...[-2.4, 2.4].map(x => G(PR.table(.9, .9, .7, '#6b4226', { r: 1 }), PR.mug(.15, .7, .1), PR.mug(-.2, .7, -.05)).at(x, 0, .3)), PR.pend(-1.2, 4, -.4, { c: '#3b2417', len: 1 }), PR.pend(1.2, 4, -.4, { c: '#3b2417', len: 1 })); const urn = s.prop('urn', G(lathe([[.05, 0], [.2, .05], [.22, .3], [.1, .42], [.12, .46]], '#c98a3a'), rod([.2, .15, 0], [.34, .2, 0], .02, '#c98a3a'))).at(1.1, 1.06, -.95); const sg = s.prop('sg', sign("JONATHAN'S\nCOFFEE HOUSE", 2.0, .7, { bg: '#2a1a10', c: '#ffd98a', font: 'Serif' }, 0, 3.45, -3.6)); s.add(sg); const list = s.prop('list', G(B(1.3, 1.4, .04, '#e8d8b4', 0, -.7, 0), texq(1.2, 1.3, (g, w, h) => { const L = ['TODAY', 'Salt ...... 4', 'Coal ...... 11', 'Paper ..... 7', 'Gold ...... 86', 'Buns ...... 1']; L.forEach((l, i) => block(g, l, w * .05, h * (.03 + i * .16), w * .9, h * .14, { font: i ? 'Type' : 'Serif', c: '#3b2417', al: i ? 'left' : 'center' })); }, 0, 0, .025, 0, { cut: true }))).at(0, 2.35, -3.62); const guys = mob(s, 2, { x0: -3.2, x1: 3.2, z0: -1.9, dz: -.7, dy: .15, n: 6, yaw: 0, seed: 1698, act: 'jump', hats: 0 }, randSpec);
    s.add(PR.floor(16, 10, '#8a8478').at(20, 0, 0), G(B(6, 4.2, .6, '#d8c9a8', 0, 0, 0), ...N(5, i => pillar(-2.4 + i * 1.2, .7, 3.6)), poly([[-3.4, 0], [3.4, 0], [0, 1.2]], .8, '#d8c9a8', 0, 3.8, .4), sign('ROYAL EXCHANGE', 3, .4, { bg: '#d8c9a8', font: 'Serif', d: .02 }, 0, 3.75, .95)).at(20, 0, -3)); s.mark('out', 19.4, .9, 30); s.mark('out2', 20.7, .9, -30); s.cam('ex', [20, 1.5, 6.4], [20, 1.55, -.5], 42); const n2 = s.prop('n2', lab(s, c => c.on('se') ? 'THE STOCK\nEXCHANGE' : c.on('nj') ? "NEW\nJONATHAN'S" : '', 1.9, .8, 20, 3.0, -2.2, 0, { bg: '#24346b', c: '#ffd98a', font: 'Serif' })); s.add(n2); s.cams.wide = { eye: [.1, 1.8, 6.3], look: [0, 1.4, -.8], fov: 44 };
    return (t, c) => { list.visible = c.on('list'); guys.forEach(g => g.visible = c.on('pile')); n2.visible = c.on('nj'); };
  },
  shots: `
1 wide push | land:smile+wipe, tr:happy+talk, wig:smile+sip | #bubble
.@rude cu tr crash | tr:rage+megaphone | #horn
2 cam ex crash | tr:run>out~.6+rage+flail, wig:run>out2~.7+shock, land:at>40/0/0 | box:1698~white~640 ; #door ; #thud@shouting
3 cu tr crash | tr:rage+flail | pop:INDOOR VOICE~yellow~380~140 ; #horn
4 wide crash | tr:at>-.8/.5/40+happy+cheer, wig:at>.9/.6/-35+grin, land:at>0/-1.35/0+shock | !pile ; #cheer ; crowd:jump
5 cu land push | land:sus+write | #scrib
.@four cu land crash | land:shock+look>cam | #scratch
6 ins list p2 d1.5 crash | - | !list ; #hammer ; #thud
.@that's wide | tr:star+cheer, wig:wow+point>list | crowd:jump ; #cash ; note:Jonathan's Coffee House, London, 1698 (London Stock Exchange)
7 cam ex | tr:at>out+proud+hips, wig:at>out2+proud+hips, land:at>40/0/0 | !nj ; #fanfare ; box:1773~white~640
.@New ins n2 d1.3 | - | #tick
8 cu wig push | wig:think+pointup | #tick
.@Stock ins n2 d1.3 crash | - | !se ; #bell
9 cu tr | tr:sus+no | #badum
10 two tr,wig push | tr:happy+drum, wig:proud+pointcam | #ding
`.replace('#hammer ; ', ''),
};
D2.M07 = {
  mood: 'day', title: 'ISAAC NEWTON\nHAD *FOMO*', end: { mode: 'streak', who: 'newt,mate', arm: ['headhold', 'present'] }, music: 'orch', look: { bgt: [.45, .7, .92], bgb: [.95, .95, .82] },
  cast: { newt: ['s1 h:long/white t:suit/brown/cream l:shorts/tan f:brown bow', -.5, .5, 20, { to: 'tel' }], mate: ['s6 h:slick/black t:suit/gold/white/purple l:shorts/white f:gold hat:top/purple mo', 6, .4, -50, { to: 'newt' }] },
  set(s) {
    s.add(PR.floor(30, 24, '#7fb65a'), hill(-7, -9, 6, '#6aa54a'), hill(6, -11, 8, '#8cc06a'), PR.tree(-1.5, -.6, { h: 3.8, c: '#4f9a3a' }), ...N(7, i => S(.09, '#e0383e', -1.9 + (i * .37 % 1.3), 2.2 + (i * .53 % .9), -.1 + (i % 3) * .1, 1)), house(3.6, -5, { w: 3, h: 2.6, c: '#c9a06a', roof: '#7a4a2f' }), PR.cloud(-3, 5, -10), PR.cloud(3, 6, -11, 1.3)); const tel = s.prop('tel', G(C(.09, .06, 1.0, '#d9a92f', 0, 0, 0, 10).rx(.9).at(0, 1.15, 0), ...N(3, i => rod([0, 1.2, .1], [cos(i * 2.1) * .35, 0, sin(i * 2.1) * .35 + .1], .02, '#6b4226')))).at(.45, 0, .3); const ap = s.prop('ap', G(S(.1, '#e0383e', 0, .1, 0, 1), rod([0, .18, 0], [.02, .26, 0], .012, '#5a3a20'))); const ch = s.prop('ch', scrn(s, (g, w, h, c, t) => { g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b5283a'; g.lineWidth = w * .02; g.lineJoin = 'round'; const P = [[0, .12], [.2, .16], [.38, .35], [.5, .62], [.6, .93], [.68, .9], [.76, .6], [.86, .25], [1, .12]]; const k = c.on('crash') ? .62 + .38 * eo(c.cue('crash') / 1.2) : c.on('dbl') ? .38 + .24 * eo(c.cue('dbl') / 1) : .38; g.beginPath(); for (let i = 0; i <= 60; i++) { const x = i / 60 * k; let j = 0; while (j < P.length - 2 && P[j + 1][0] < x) j++; const q = (x - P[j][0]) / (P[j + 1][0] - P[j][0]); const y = lerp(P[j][1], P[j + 1][1], q); g.lineTo(w * (.06 + .88 * x), h * (.92 - .8 * y)); } g.stroke(); const m = (x, y, tx, cc) => { g.fillStyle = cc; g.beginPath(); g.arc(w * (.06 + .88 * x), h * (.92 - .8 * y), w * .025, 0, TAU); g.fill(); g.font = `${h * .1}px Lilita`; g.textAlign = 'center'; g.fillText(tx, w * (.06 + .88 * x), h * (.92 - .8 * y) - h * .09); }; if (c.on('sold')) m(.38, .35, 'SOLD', '#1f9d55'); if (c.on('buy')) m(.6, .9, 'BOUGHT', '#c8202f'); block(g, 'SOUTH SEA CO.', w * .05, h * .03, w * .5, h * .12, { font: 'Serif', c: '#3b2417', al: 'left' }); }, 1.2, 1.75, -.9, -.15, { w: 1.9, h: 1.3, c: '#6b4226' })); s.add(ch, C(.04, .04, 1.4, '#6b4226', 1.35, 0, -1.0)); const car = N(2, i => { const m = G(R(1.6, .9, 1.0, '#d9a92f', 0, .5, 0, .12), ...[-1, 1].flatMap(a => [-1, 1].map(b => T(.32, .05, '#6b1f2b', a * .6, .32, b * .55, 12))), Q(.5, .4, '#fff3c4', 0, 1.05, .51)).at(3.0 + i * 1.6, 0, -1.6 - i * .6); s.add(m); return m; }); s.cams.wide = { eye: [.3, 1.8, 6.6], look: [.2, 1.45, -.4], fov: 42 };
    return (t, c) => { s.now = t; ch.visible = c.on('ch'); const q = c.cue('apple'); if (q >= 0) { const f = Math.min(1, q / .3); ap.position.set(-.5, lerp(3.4, 1.86, f * f) + (q > .3 ? .25 * sin(cl((q - .3) / .3) * PI) : 0) - (q > .6 ? 1.8 * (q - .6) * 2 : 0), .5 + (q > .3 ? (q - .3) * .8 : 0)); ap.visible = q < 1.1; } else ap.visible = false; car.forEach(m => m.visible = c.on('car')); };
  },
  shots: `
1 wide push | newt:focus+telescope | !apple ; #whistle
.@gravity cu newt crash | newt:shock+headhold | !apple ; #coconut ; #ding
.@FOMO cu newt push | newt:cry+facepalm | stamp:FOMO~yellow ; #wah
2 wide | newt:smug+present | !ch ; box:1720~white~330 ; #tick
.@sells ins ch d1.05 crash | - | !ch ; !sold ; #cash
.@Genius cu newt | newt:proud+dust | #ding
3 cu newt | newt:happy+telescope+look>up | #bubble
4 ins ch d1.05 crash | - | !dbl ; #slideup
.@Without cu newt crash | newt:shock+look>ch | #sting
5 two newt,mate crash | mate:walk>.85/.45/-40~.7+smug+present, newt:sus | !car ; #horse
.@apple cu mate | mate:smug+pinch | #badum
6 ins ch d1.05 push | - | !buy ; #cash ; pop:NEAR THE TOP~red~1030~120
7 cu newt push | newt:smug+cross | #clock
8 wide crash | newt:at>-.5/.5/20+shock+look>up | !apple ; !crash ; #whistle
.@Isaac#2 ins ch d1.05 shake | - | !crash ; #crash ; #slide
9 cu newt crash | newt:cry+headhold | #thud ; note:Newton sold early in 1720, bought back near the top and lost much of his fortune (Odlyzko, Physics Today)
10 cu newt | newt:sad+look>cam | #tick
.@plan two newt,mate push | newt:focus+write, mate:cry+droop | #ding
`.replace(' ; #coconut', ' ; #coin').replace('#horse', '#baa:.1'),
};
D2.M08 = {
  mood: 'pastel', title: '1,000 PHDS TOLD HER\n*SHE WAS WRONG*', end: { mode: 'prob', who: 'col,prof', arm: ['cross', 'facepalm'] }, stk: { qs: [['The host opens a goat on purpose. Switch and you win…', ['1/3', '1/2', '2/3', '1'], 2]] }, music: 'march*.9',
  cast: { col: ['s1 h:bob/dark t:dress/red/black lash lips:red ear:gold g', 0, -.15, 0, { to: 'none', seat: .5, base: 'sit', arm: 'desk' }], post: ['s2 h:side/grey t:shirt/royal l:navy hat:cap/navy mo:grey pack:brown', -3.4, .5, 60, { to: 'col' }], prof: ['s3 h:wild/white t:suit/olive/cream/brown l:brown g beard:white', 20, .2, 0, { to: 'cam' }] },
  set(s) {
    s.add(stkPoster('SWITCH?', .7, .95, 2.9, 2.6, -3.38)); s.add(PR.room(9, 7, 4.2, { f: '#c98a8a', w1: '#f0c9b0', skirt: '#ffffff' }), PR.win(-2.2, 1.2, -3.42, 0, { w: 1.6, h: 1.7 }), PR.desk(0, .5, { w: 1.8, c: '#8a5a3a' }), PR.swivel(0, -.25, { c: '#6a3fa0' }), PR.lampD(.72, .74, .4, { c: '#1f6b3c' }), sign('ASK HER', 1.6, .5, { bg: '#24346b', c: '#ffd23f' }, 1.4, 3.0, -3.4)); const r = rng(9); const L = N(260, i => { const lay = Math.floor(i / 40); const m = B(.3, .02, .2, ['#ffffff', '#fdf3dc', '#e8eef8'][i % 3], (r() - .5) * 4.6, .02 + lay * .11 + r() * .08, -1.7 + r() * 2.6); m.rotation.set(r() * .5, r() * 6, r() * .5); s.add(m); return m; }); const fly = N(26, i => { const m = G(B(.3, .02, .2, '#fff')); s.add(m); return m; }); const sac = s.prop('sac', G(S(.45, '#c8a57a', 0, .4, 0, 1).sc(1, 1, .8), sign('MAIL', .4, .2, { d: .01, bg: '#c8a57a', font: 'Type' }, 0, .45, .37)), [0, -.3, .2, 0, 0, 0, 1]).at(-2.6, 0, .5);
    s.add(PR.floor(8, 6, '#4a5a3a').at(20, 0, 0), PR.wall(8, 4.4, '#6d7a4a', 20, -1.6), PR.board((g, w, h) => { chalk(g, 'YOU ARE', w * .5, h * .3, h * .22, '#fff', 'center'); chalk(g, 'WRONG', w * .5, h * .68, h * .3, '#ffd23f', 'center'); }, 2, 1.1, 20, 1.6, -1.5, 0), PR.desk(20, .75, { w: 1.3 })); s.add(PR.floor(10, 7, '#5a2a8a').at(40, 0, 0), PR.wall(10, 5, '#7a3fb0', 40, -2.2)); const drs = N(3, i => { const x = 38.7 + i * 1.3; const beh = i === 0 ? PR.goat() : i === 1 ? PR.car(0, 0, { c: '#e0383e' }).sc(.42) : PR.goat({ c: '#c9b08a' }); beh.at(x, 0, -1.4); s.add(beh); const d = G(R(1.0, 2.1, .1, ['#e0383e', '#2f5bff', '#ffd23f'][i], .5, 0, 0, .03), sign(String(i + 1), .5, .5, { bg: '#fff', d: .02 }, .5, 1.45, .06)).at(x - .5, 0, -.75); s.add(d, B(.08, 2.2, .1, '#fff', x - .6, 0, -.78)); return d; }); s.prop("dra", drs[0]); s.prop("drb", drs[1]); s.cam('drs', [40, 1.9, 8.6], [40, 1.35, -.6], 40); const f1 = s.prop('f1', lab(s, () => '1/3', .7, .4, 38.7, 2.75, -.7, 0, { c: '#c8202f' })), f2 = s.prop('f2', lab(s, () => '2/3', 1.6, .5, 40.6, 2.85, -.7, 0, { c: '#1f7a45' })); s.add(f1, f2); s.cams.wide = { eye: [.1, 1.7, 5.6], look: [0, 1.25, -.4], fov: 44 };
    return (t, c) => { const n = c.on('flood') ? Math.floor(20 + c.cue('flood') * 160) : c.on('pile') ? 40 : 0; L.forEach((m, i) => m.visible = i < n); fly.forEach((m, i) => { m.visible = c.on('flood') && c.cue('flood') < 2.6; const k = (t * 1.3 + i * .137) % 1; m.position.set(-3.5 + (i * .618 % 1) * 6, 4 - k * 3.6, -.9 + (i % 5) * .3); m.rotation.set(t * 5 + i, i, t * 3); }); drs[2].rotation.y = -1.9 * eo(c.cue('open') / .4); drs[1].rotation.y = -1.9 * eo(c.cue('car') / .4); f1.visible = c.on('p1'); f2.visible = c.on('p2'); };
  }, vfx: { prof: 'hall' },
  shots: `
1 cu col push | col:smile+write | #scrib ; box:1990~white~1440
.@Ten wide crash | col:shock+desk | !flood ; #paper ; #paper@people ; #whoosh
.@wrong cu col crash | col:sus | stamp:WRONG ; #stamp
2 ms post crash | post:at>-1.35/.45/60+tired+hold=sac, col:dead | !pile ; #thud
3 ins sac d1.4 push | - | pop:~1,000 PhDs~yellow~380~150 ; #ding
4 mcu prof crash | prof:angry+jab | #chalk ; #gavel:.5
5 cam drs push | - | #tick ; #tick@car ; #goat@goats
.@pick ins dra d1.2 | - | pop:YOUR PICK~white~1010~120 ; #ding
.@host cam drs crash | - | !open ; #door ; #goat
.@switch cu col crash | col:think+chin | pop:SWITCH?~yellow~380~180 ; #clock
6 cu col push | col:proud+nod | #ding ; pop:SWITCH~green~380~210
7 cam drs | - | !open ; !p1 ; #tick
.@other cam drs crash | - | !p2 ; #ding ; !car@two ; #cheer@two ; note:Vos Savant, Parade magazine, 1990. About 10,000 letters, nearly 1,000 from PhDs (New York Times)
8 cu col crash | col:proud+cross | #fanfare
.@whole wide | col:grin+cheer, post:at>-1.35/.45/60+happy+clap | #cheer
9 mcu prof push | prof:cry+beg | #wah
10 cu col | col:smile+pointcam | #tick
.@Until cu col push | col:smug+dust | #ding
`,
};
export default D2;
