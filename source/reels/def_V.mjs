import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const max0 = x => Math.max(0, x);
const cvMan = (o = {}) => G(R(.95, 1.3, .07, '#fffdf4', 0, -.65, 0, .03), texq(.86, 1.2, (g, w, h, t) => { const k = o.k ? o.k(t) : {}; g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h); block(g, 'CV', w * .1, h * .02, w * .8, h * .15, { font: 'Serif', c: '#1b1626' }); g.fillStyle = '#c4c8d6'; for (let i = 0; i < 7; i++) for (const q of [0, 1]) g.fillRect(w * (.07 + q * .47), h * (.62 + i * .05), w * .38, h * .02); g.strokeStyle = g.fillStyle = '#1b1626'; g.lineWidth = w * .035; g.lineCap = 'round'; for (const q of [.32, .68]) { if (k.alive) { g.beginPath(); g.ellipse(w * q, h * .33, w * .05, h * .055, 0, 0, TAU); g.fill(); } else { const x = w * q, y = h * .33, r = w * .06; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); } } g.beginPath(); if (k.alive) g.arc(w * .5, h * .43, w * .13, .2, PI - .2); else g.arc(w * .5, h * .53, w * .1, PI + .3, -.3); g.stroke(); }, 0, 0, .037, 0, { dyn: 1, res: 420 }), ...[-1, 1].flatMap(q => [rod([q * .47, .1, 0], [q * .8, -.25, 0], .05, '#fffdf4'), rod([q * .22, -.65, 0], [q * .26, -1.05, 0], .06, '#fffdf4'), R(.16, .09, .22, '#1b1626', q * .27, -1.12, .04, .03)]));
D2.V01 = {
  mood: 'night', title: '*WHO KILLED*\nTHE CV?', end: { mode: 'cv', who: 'n,doc', arm: ['point', 'thumbs'] }, stk: { from: 9, to: 84 }, music: 'spy*.85', look: { key: [1.1, 1.0, .85], sky: [.4, .42, .55] },
  cast: { n: ['s2 h:slick/dark t:robe/tan/brown l:brown hat:bowler/brown f:brown', -.95, .6, 40, { to: 'cop' }], cop: ['s4 h:buzz/black t:suit/navy/white hat:police/navy l:navy mo:black', .95, .25, -40, { to: 'n' }], doc: ['s1 h:bun/blond t:lab/white/sky l:slate g glove:sky lash', .1, -1.0, 0, { to: 'cop' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#4a4030'), PR.wall(12, 5, '#2f3a4a', 0, -2.8), PR.win(-1.5, 1.4, -2.72, 0, { w: 1.5, h: 1.9, city: 1 }), ...N(9, i => B(1.5, .05, .06, '#1b2230', -1.5, 1.45 + i * .21, -2.6)), stkLogo(1.3, 1.6, 3.3, -2.72, 0, { bg: '#2f5bff', glow: 1 }), PR.desk(2.1, -1.8, { w: 1.4, c: '#5a3a26' }), PR.lampD ? PR.lampD(2.0, .74, -1.8) : null, ...[[-3, 1.0, 3, 1.05], [-3, 1.35, 3, .9]].map((q, i) => G(R(6.4, .16, .01, '#ffd23f', 0, 0, 0, .001), texq(6.2, .12, (g, w, h) => block(g, 'BUZZWORD SCENE   DO NOT CROSS   BUZZWORD SCENE', 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, .08, .008, 0, { cut: true, res: 200 })).at(0, i ? 1.25 : .95, -2.2).rz(i ? -.05 : .04))); const al = () => ({ alive: s.ctl(s.now || 0).on('live') }); const cv = s.prop('cv', cvMan({ k: al })); s.add(cv); s.prop('chk', G(...N(1, () => C(1.05, 1.05, .006, '#e8e8e8', 0, .004, .5, 26)), C(1.0, 1.0, .008, '#4a4030', 0, .005, .5, 26))); s.add(s.p.chk); const rn = PR.rain(60, 2.4, 3, .3, { c: '#9fc4ff@.5' }); rn.at(-1.5, 1.2, -2.9); const mk = [1, 2, 3].map(i => G(poly([[-.1, 0], [.1, 0], [.07, .2], [-.07, .2]], .02, '#ffd23f'), texq(.1, .14, (g, w, h) => block(g, String(i), 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, .1, .015, 0, { cut: true })).at([-.75, .8, .55][i - 1], 0, [1.2, .95, 1.35][i - 1])); s.add(mk); s.cam('dn', [0, 3.3, 3.4], [0, .1, .4], 40); s.cams.wide = { eye: [0, 2.1, 6.0], look: [0, 1.25, -.3], fov: 42 };
    return (t, c) => { s.now = t; const tw = c.on('tw') ? .08 * sin(t * 30) * (c.on('live') ? 0 : 1) : 0; if (c.on('up')) { const k = back(cl(c.cue('up') / .5)); cv.position.set(0, 1.2 * k + .06 * abs(sin(t * 6)), .75); cv.rotation.set(-PI / 2 * (1 - k), 0, .05 * sin(t * 5)); } else { cv.position.set(tw * .3, .08 + abs(tw), .5); cv.rotation.set(-PI / 2, 0, .15 + tw); } s.p.chk.visible = !c.on('up'); };
  },
  shots: `
1 cam dn push | n:flat, cop:look>down+sus, doc:look>down+think | #rain:.6 ; #thunder:.5
.@rain cu n crash | n:tired+drink | #thunder
.@CV cam dn crash | n:flat | #thud ; #sting:.5
2 cu cop crash | cop:flat+write | #scrib
3 cu doc | doc:sad+look>down | pop:7 SECONDS~red~380~180 ; #bell
4 cu n push | n:sus+chin | #rain:.5
.@photo cam dn crash | n:sus | list:2 columns~1 photo~0 margins^2.6 ; #tick ; #tick@Margins
5 cu doc crash | doc:sad+heart | #thud ; #heart
6 cu cop | cop:shock+gasp2 | pop:"SYNERGY"~red~380~180 ; #sting
7 cu n crash | n:angry+wipe+look>left | #thunder
8 wide push | n:think+chin, cop:flat+cross, doc:think+write | #clock
.@Not cu n crash | n:shock+pointup | pop:0 NUMBERS~yellow~380~170 ; #boom
9 cu n | n:sad+hips | #church:.3
10 cam dn crash | cop:shock+point, doc:shock+gasp2, n:shock | !tw ; #zap ; #squeak
11 wide crash | n:rage+pointL, doc:scared+run, cop:scared+call | !tw ; #siren:.4
12 cam dn crash | doc:focus+give, cop:pray | !tw ; #heart
.@pounds wide crash | cop:happy+cheer, doc:happy+clap, n:star | !live ; !up ; #fanfare ; #cash
13 cu n push | n:cry+wipe+smile | #cheer:.4
`.replace('n:cry+wipe+smile', 'n:happy+wipe'),
};
D2.V02 = {
  mood: 'office', title: "*IT'S RAW!*", end: { mode: 'cv', who: 'chef,b', arm: ['cross', 'thumbs'] }, stk: { from: 38, to: 91 }, music: 'tense*1.1',
  cast: { chef: ['s4 h:buzz/black t:suit/white/white l:char hat:chef/white beard:black w:1.25', 0, -.35, 0, { to: 'cam' }], a: ['s1 h:mop/ginger t:apron/white/royal l:navy', -1.05, .7, 50, { to: 'chef' }], b: ['s6 h:bun/black t:apron/white/green l:navy lash g', 1.05, .7, -50, { to: 'chef' }] },
  set(s) {
    s.add(PR.floor(12, 8, '#8a93a0'), PR.wall(12, 4.6, '#dfe6ea', 0, -2.8), ...N(7, i => B(.02, 4.6, .01, '#b8c2ca', -3 + i, 0, -2.74)), R(5.6, .95, .7, '#c9ccd4', 0, 0, -2.2, .03), R(2.6, .7, .7, '#c9ccd4', 0, 3.1, -2.1, .05), stkLogo(1.5, 0, 3.42, -1.73, 0, { bg: '#c9ccd4', d: 0 }), ...N(4, i => G(C(.17, .15, .2, ['#e0383e', '#5a5f6e', '#ff8a3a', '#2f7f86'][i], 0, 0, 0, 14), rod([.15, .14, 0], [.45, .16, 0], .02, '#1b1626')).at(-1.5 + i * 1.0, 1.05, -2.1)), PR.table(1.5, .7, .92, '#e8ecf0', { x: 0, z: .55 }), ...N(5, i => rod([-2.2 + i * .25, 2.7, -2.5], [-2.2 + i * .25, 2.35, -2.5], .012, '#5a5f6e'))); const fl = N(4, i => PR.flame(.22).at(-1.5 + i * 1.0, .93, -1.95)); s.add(fl); const dish = (ok) => G(PR.plate(.36), R(.36, .03, .46, '#fffdf4', 0, .03, 0, .01).ry(.2), ...N(6, i => B(.26, .006, .012, '#5a5f6e', 0, .062, -.16 + i * .06).ry(.2)), ok ? N(3, i => S(.05, '#5fb04a', .2 - i * .06, .06, .18, 0)) : [S(.06, '#5fb04a', .1, .1, -.1, 0), S(.07, '#e0383e', -.14, .09, .1, 1), C(.09, .12, .07, '#c8b070', .1, .06, .12, 8)]).at(0, .92, .55); const d1 = s.prop('dishA', dish(0)), d2 = s.prop('dishB', dish(1)); s.add(d1, d2); const cl_ = s.prop('clo', G(S(.36, '#d9dde6', 0, 0, 0, 2).sc(1, .75, 1), S(.05, '#d9a92f', 0, .3, 0, 1))); s.add(cl_); const rw = s.prop('rw', sign('RAW', 1.6, .8, { bg: '#e0383e', c: '#fff', font: 'Anton' })).at(0, 2.75, -1.2); s.add(rw); const st = N(3, i => sign(['Why them', 'What I did', "What I'd do"][i], 1.3, .34, { bg: ['#2f5bff', '#1f9d55', '#ff8a3a'][i], c: '#fff', font: 'InterX' }).at(0, 2.95 - i * .42, .3)); s.add(st); s.prop('sts', G(B(1.6, 1.3, .02, '#ffffff@.01', 0, 1.9, .3))); s.add(s.p.sts); ['s2 h:side/brown t:suit/white/white l:char hat:chef/white', 's7 h:bob/black t:suit/white/white l:char hat:chef/white lash'].forEach((q, i) => s.extra(q, -1.7 + i * 3.4, -1.55, i ? -30 : 30, { act: 'stretch' })); s.cams.wide = { eye: [0, 2.05, 6.0], look: [0, 1.5, -.4], fov: 42 };
    return (t, c) => { fl.forEach(f => f.flick(t)); d1.visible = !c.on('two'); d2.visible = c.on('two'); const q = c.on('two') ? c.cue('two') : c.cue('lift'); const k = q < 0 ? 0 : eo(q / .5); cl_.position.set(.9 * k, .97 + 1.2 * sin(k * PI * .5), .55); cl_.visible = k < .98; rw.visible = vis(c, 'raw', 'noraw'); rw.scale.setScalar(rw.visible ? .4 + .6 * back(cl(c.cue('raw') / .25)) : 1); st.forEach((m, i) => m.visible = vis(c, 'st', 'nost') && (i === 0 || c.on('s' + (i + 1) + 'a'))); if (c.on('fly') && !c.on('two')) { const w = c.cue('fly'); d1.position.set(-w * 3, .92 + w * 2.5 - w * w * 3, .55 + w); d1.rotation.z = w * 9; } else { d1.position.set(0, .92, .55); d1.rotation.z = 0; } };
  },
  shots: `
1 wide push | chef:angry+cross, a:nerv+behind, b:nerv+behind | #fire:.4 ; #sting@cover
2 cu a crash | a:nerv+present | !lift ; #bell
.@bed ins dishA p34 d2.1 crash | a:nerv+present | #tick
3 cu chef push | chef:sus+eat | #chew ; #clock:.5
4 cu chef crash | chef:rage+bothup | !raw ; #boom ; #crash
.@Who's#1 wide crash | chef:rage+point>a, a:scared+gasp2, b:shock | !raw ; #fire
5 cu a | a:sweat+shrug | !noraw ; #squeak
6 cu chef crash | chef:rage+pointcam | !fly ; #crash ; pop:NOBODY!~red~380~180
.@Get wide crash | a:cry+turn>-60+droop, chef:rage+pointL | #whistle:.5 ; #door
7 ins dishA p40 d2 | chef:flat | #scratch
.@esteemed cu chef crash | chef:cringe+wipe | pop:"ESTEEMED"~yellow~380~150 ; #wah
8 cu b crash | b:focus+present | !two ; #bell
.@One#1 ins sts d1 crash | b:smile+present | !st ; #tick ; !s2a@One#2 ; #tick@One#2 ; !s3a@One#3 ; #ding@One#3
9 cu chef push | chef:sus+eat | !nost ; #chew
.@kitchen wide crash | chef:flat+eat, b:scared+pray, a:scared+look>chef | #flatline:.4
10 cu chef crash | chef:shock+headhold | #sting
11 cu b | b:smile+shrug | #ding
12 cu chef crash | chef:cry+salute | #heart
.@Beautiful wide crash | chef:cry+cheer, b:star+gasp, a:sad+clap | conf ; #fanfare
`.replace('ins dishA p40 d2 |', 'ins dishA p40 d2.2 |').replace('!fly ; #crash ;', '#crash ;').replace('dishB p40', 'dishB p40').replace('.@Who\'s#1', ".@Who's"),
};
const cow = () => G(R(.95, .55, .45, '#f4f1ec', 0, .45, 0, .12), S(.16, '#2a2d36', -.15, .8, .16, 1), S(.18, '#2a2d36', .25, .7, .17, 1), R(.32, .32, .3, '#f4f1ec', .6, .75, 0, .06), R(.12, .18, .24, '#ffb8c8', .78, .77, 0, .04), ...[-1, 1].flatMap(q => [C(.05, .05, .45, '#2a2d36', .32, 0, q * .15, 7), C(.05, .05, .45, '#2a2d36', -.32, 0, q * .15, 7), C(0, .03, .1, '#e8dcc0', .58, 1.05, q * .1, 5), S(.02, '#111', .73, 1.0, q * .12, 0)]));
D2.V03 = {
  mood: 'office', title: 'WEATHER: 80% CHANCE OF\n*"UNFORTUNATELY"*', end: { mode: 'streak', who: 'n,farm', arm: ['brolly', 'headhold'] }, stk: { from: 1, to: 42 }, music: 'show*.9', vfx: { farm: 'phone' },
  cast: { n: ['s5 h:long/black t:dress/purple lash ear:gold lips:red f:black', .66, .75, -20, { to: 'cam' }], farm: ['s2 h:curly/grey t:puffer/forest l:brown f:forest hat:cap/tan beard:grey mic', 40, .5, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(14, 8, '#24346b'), PR.wall(14, 5.4, '#16224a', 0, -2.2), ...[-1, 1].map(q => B(.12, 5.4, .1, '#5fb0ff!', q * 2.6, 0, -2.1)), stkLogo(1.2, 1.15, 3.7, -1.9, 0, { bg: '#2f5bff', glow: 1 })); const st = () => { const c = s.ctl(s.now || 0); return c.on('aug') ? 5 : c.on('dec') ? 4 : c.on('nov') ? 3 : c.on('oct') ? 2 : c.on('sep') ? 1 : 0; }; const map = s.prop('map', PR.monitor((g, w, h) => { const k = st(), t = s.now || 0; g.fillStyle = ['#2f7fc8', '#4aa0e8', '#5a7a9a', '#4a5a78', '#33405a', '#4a5a78'][k]; g.fillRect(0, 0, w, h); g.fillStyle = k > 1 ? '#6a8a5a' : '#7ac46a'; g.beginPath(); [[.52, .08], [.62, .16], [.56, .26], [.7, .36], [.68, .5], [.82, .58], [.8, .7], [.88, .78], [.7, .86], [.42, .92], [.34, .86], [.48, .78], [.36, .7], [.44, .6], [.5, .5], [.42, .42], [.4, .28], [.42, .14]].forEach((p, i) => i ? g.lineTo(p[0] * w, p[1] * h) : g.moveTo(p[0] * w, p[1] * h)); g.fill(); const L = [[], ['APPLY', 'APPLY', 'OPEN', 'OPEN'], ['OA', 'OA', 'OA', 'OA', 'OA'], ['HIREVUE', 'HIREVUE', 'HIREVUE', 'HIREVUE'], ['NO', 'ON FILE', 'NO', 'NO', 'ON FILE', 'NO'], ['NO', 'ON FILE', 'NO', 'NO', 'NO']][k]; const P = [[.35, .2], [.66, .34], [.3, .52], [.7, .66], [.4, .8], [.72, .12]]; L.forEach((q, i) => { const x = P[i][0] * w + (k === 2 ? ((t * 60) % 80) - 60 : 6 * sin(t * 2 + i)), y = P[i][1] * h; if (k === 1) { g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x, y, w * .11, 0, TAU); g.fill(); } else { g.fillStyle = k === 4 || k === 5 ? '#5a6078' : '#e8ecf4'; g.beginPath(); g.arc(x - w * .08, y, w * .075, 0, TAU); g.arc(x, y - w * .05, w * .1, 0, TAU); g.arc(x + w * .09, y, w * .075, 0, TAU); g.fill(); g.fillRect(x - w * .1, y, w * .2, w * .075); g.strokeStyle = '#8ac4ff'; g.lineWidth = w * .01; for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(x - w * .08 + j * w * .055, y + w * .1 + (t * 60 + j * 9) % 14); g.lineTo(x - w * .09 + j * w * .055, y + w * .14 + (t * 60 + j * 9) % 14); g.stroke(); } } block(g, q, x - w * .13, y - w * .045, w * .26, w * .09, { font: 'InterX', c: k > 3 ? '#fff' : '#1b1626' }); }); if (k === 5) { g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(w * .56, h * .48, w * .15, 0, TAU); g.fill(); block(g, 'AUGUST', w * .43, h * .455, w * .26, h * .05, { font: 'InterX', c: '#1b1626' }); } }, -.5, 2.05, -1.6, 0, { w: 2.0, h: 2.7, stand: 0, res: 360 })); s.add(map); const tk = B(6, .34, .05, '#e0383e', 0, .02, 1.4); 
    s.add(PR.floor(16, 12, '#5f8f4a').at(40, 0, 0), ...N(7, i => B(.08, .8, .08, '#8a6a4a', 37 + i, 0, -1.8)), B(6.4, .08, .05, '#8a6a4a', 40, .55, -1.8), house(42.0, -4, { w: 2, h: 2.2, c: '#a5483a', roof: '#5a5f6e' }), stkLogo(1.2, 38.8, .55, -1.72, 0, { bg: '#2f5bff' })); const rn = PR.rain(120, 7, 5, 5, { c: '#cfe6ff@.6', len: .35, slant: 1.4 }).at(40, 0, 0); s.add(rn); const cw = N(5, i => { const m = cow(); s.add(m); return m; }); const ht = G(C(.2, .22, .16, '#b59a6a', 0, 0, 0, 10), R(.3, .03, .2, '#b59a6a', 0, 0, .22, .01)); s.add(ht); s.cam('fd', [40, 1.7, 5.8], [40, 1.6, 0], 42); s.cams.wide = { eye: [0, 1.9, 6.0], look: [0, 1.95, -.6], fov: 42 }; const L = s.lk, d = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb] };
    return (t, c) => { s.now = t; rn.run(t); const f = vis(c, 'fd', 'nofd'); L.key = f ? [.75, .85, 1] : d.key; L.bgt = f ? [.28, .33, .42] : d.bgt; L.bgb = f ? [.5, .56, .62] : d.bgb; cw.forEach((m, i) => { const q = (t * .9 + i * .37) % 1.85; m.position.set(37.8 + i * 1.1 + q * .5, 4.6 - q * 3.4, -.9 - (i % 2) * .8); m.rotation.z = q * 3 + i; m.rotation.y = i; }); const w = c.cue('hat'); ht.visible = w >= 0; ht.position.set(40 + max0(w) * 2.4, 1.95 + max0(w) * 1.1, .4); ht.rotation.z = -max0(w) * 7; };
  },
  shots: `
1 wide push | n:smile+present | #ding
2 cu n | n:happy+pointR | #tick
.@bright ins map d.8 crash | n:happy+present | !sep ; #ding ; #ding@City
3 cu n crash | n:sus+stop | #thunder:.5
.@October ins map d.8 crash | n:sad+present | !oct ; #wind ; #thud@online
4 wide crash | n:flat+cross | !nov ; #wind ; #thunder@HireVues
.@coat cu n | n:smile+shrug | #tick
.@shirt cu n crash | n:cringe+facepalm | #badum
5 ins map d.78 crash | n:sad+present | !dec ; #thunder ; pop:80%~yellow~200~240
.@Some cu n | n:sad+heart | #rain
.@file wide | n:sad+droop | #thunder
6 cam fd crash | farm:rage+surrender | !fd ; #wind ; #thunder ; #splash
7 cu n | n:flat+rest+look>left | !nofd ; #scratch
8 ins map d.76 crash | n:happy+present | !aug ; #ding ; #fanfare@August
.@people cu n push | n:happy+pointcam | #gull:.3
9 cu n crash | n:flat+present | #tick
10 cam fd crash | farm:shock+headhold | !fd ; !hat ; #wind ; #whoosh ; #wah
11 wide push | n:smug+hips | !nofd ; #tick
.@Pack cu n | n:happy+thumbs | #ding
`.replace(/n:happy\+pointR/, 'n:happy+point'),
};
D2.V04 = {
  mood: 'day', title: 'ONLY *£0.00!*', end: { mode: 'streak', who: 'n,h', arm: ['pointcam', 'headhold'] }, stk: { from: 3, to: 42 }, music: 'show', vfx: { call: 'phone' }, look: { bgt: [.95, .45, .75], bgb: [1, .8, .6] },
  cast: { h: ['s1 h:quiff/gold t:suit/pink/white/yellow l:white f:white', .8, .25, -25, { to: 'cam' }], n: ['s2 h:long/ginger t:dress/sky/white lash lips:red ear:gold f:red', -.8, .25, 25, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(12, 8, '#ff9ac0'), PR.wall(12, 5.4, '#ff6a9a', 0, -2.6), ...N(12, i => S(.09, i % 2 ? '#fff3a0!' : '#ffffff!', -2.75 + i * .5, 4.35, -2.4, 1)), sign('BARGAIN HOUR', 3.0, .55, { bg: '#ffffff', c: '#e0383e', font: 'Anton' }, 0, 3.95, -2.45), stkLogo(1.3, 0, 3.25, -2.45, 0, { bg: '#2f5bff', glow: 1 }), C(.62, .7, .9, '#ffffff', 0, 0, -.35, 24), C(.66, .66, .06, '#ffd23f', 0, .9, -.35, 24)); const bag = s.prop('bag', G(R(.62, .68, .16, '#f0e0c0', 0, -.34, 0, .03), tube([[-.17, .32, 0], [-.14, .62, 0], [.14, .62, 0], [.17, .32, 0]], .02, '#c8a870'), texq(.5, .4, (g, w, h) => block(g, 'I WORKED\nFOR A BAG', 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, 0, .09, 0, { cut: true }))).at(0, 1.32, -.35); s.add(bag); const pr = s.prop('pr', PR.digi(() => '£0.00', 1.3, .5, 0, 2.55, -1.2, 0, { bg: '#e0383e', c: '#ffffff', font: 'InterX' })); s.add(pr); const cd = PR.digi(t => { const q = s.ctl(t); return q.on('exp') ? '+ EXPOSURE' : q.on('jan') ? 'CALLER: JANET' : 'ONLY ' + Math.max(1, 412 - Math.floor(t * 9)) + ' LEFT'; }, 1.7, .3, 0, .42, .36, 0, { bg: '#1b1230', c: '#ffd23f', font: 'InterX' }); s.add(cd); const strip = N(8, i => { const m = G(R(.3, .3, .03, ['#ffd23f', '#4be08a', '#5fb0ff', '#ff8a3a'][i % 4], 0, -.15, 0, .15)); s.add(m); return m; }); const cam_ = G(R(.36, .3, .5, '#23252f', 0, 1.25, 0, .04), C(.1, .1, .16, '#111', 0, 1.4, -.26, 12).rx(-PI / 2), rod([0, 1.25, 0], [-.3, 0, .2], .02, '#5a5f6e'), rod([0, 1.25, 0], [.3, 0, .2], .02, '#5a5f6e'), rod([0, 1.25, 0], [0, 0, -.3], .02, '#5a5f6e')).at(2.05, 0, 1.0).ry(.7); s.add(cam_); const bld = s.prop('bld', G(R(.7, 1.1, .05, '#15161d', 0, -.55, 0, .07), texq(.62, 1.0, (g, w, h) => { g.fillStyle = '#e9fff1'; g.fillRect(0, 0, w, h); block(g, 'Bin Day\nReminder', w * .1, h * .1, w * .8, h * .3, { font: 'Bricolage', c: '#0e3a20' }); block(g, '64 users', w * .08, h * .5, w * .84, h * .22, { font: 'InterX', c: '#1f9d55' }); }, 0, 0, .03, 0, {}))).at(0, 2.0, .35); s.add(bld); s.cams.wide = { eye: [0, 1.85, 6.0], look: [0, 1.75, -.4], fov: 42 };
    return (t, c) => { bag.rotation.y = t * 1.5; bag.visible = !c.on('bld'); bld.visible = vis(c, 'bld', 'nobld'); pr.visible = vis(c, 'pr', 'nopr'); strip.forEach((m, i) => { const q = c.cue('more'); m.visible = q >= 0 && q < 2.2; const a = i * PI / 4 + t * 2; m.position.set(cos(a) * 1.35, 1.9 + sin(a) * 1.35, -1.1); }); };
  },
  shots: `
1 cu h crash | h:happy+present | #fanfare
.@Unpaid wide crash | h:star+present, n:wow+clap | #cheer:.5 ; pop:UNPAID EXPERIENCE~yellow~200~110
2 cu n | n:star+reach | #ding
3 cu h crash | h:happy+bothup | #cheer:.3 ; pop:NOTHING!~yellow~380~180
.@tote ins bag d1.5 crash | - | #ding ; #cheer:.4
4 cu n | n:smile+chin | #tick
5 cu h crash | h:evil+stop2 | #wrong@minimum ; #wrong@lunch
.@yours wide crash | h:star+bothup, n:sus+look>right | !pr ; #cash ; #cheer:.5
6 cu n crash | n:happy+phone2 | !jan ; #ring
7 wide | h:happy+ears, n:happy+ears | !nopr ; #tick ; #scratch@train
8 cu h crash | h:flat+cross | #beep2 ; #flatline:.5
9 cu n crash | n:shock+pointup | #boom ; !more
10 cu h crash | h:rage+bothup | !more ; #fanfare
.@exposure wide crash | h:star+show, n:cringe+look>cam | !exp ; #spark ; pop:EXPOSURE~white~200~170
11 cu n push | n:smile+talk | #tick
.@real wide crash | n:proud+present, h:shock+gasp2 | !bld ; #ding ; #ding@number
12 cu h crash | h:nerv+stop | #scratch
.@Sandra cu h | h:sweat+smile+look>left | #squeak
`.replace('h:sweat+smile+look>left', 'h:sweat+look>left'),
};
D2.V05 = {
  mood: 'day', title: '"I FOUND IT IN\n*MY NAN\'S ATTIC*"', end: { mode: 'oa', who: 'ex,lady', arm: ['wipe', 'headhold'] }, stk: { per: .8 }, music: 'folk',
  cast: { ex: ['s2 h:side/grey t:suit/tan/white/red l:brown g mo:grey f:brown', .72, .25, -45, { to: 'lady' }], lady: ['s1 h:curly/brown t:puffer/red l:navy ear:gold lash', -.72, .25, 45, { to: 'ex' }] },
  set(s) {
    s.add(PR.floor(24, 16, '#7ab55a'), G(R(6.4, 3.4, 1.2, '#e6d3a8', 0, 0, 0, .04), poly([[-1.2, 0], [1.2, 0], [0, .7]], 1.3, '#d9c494', 0, 3.4, 0), ...N(5, i => Q(.5, .9, '#5a7a9a', -2.4 + i * 1.2, 2.3, .62)), ...N(4, i => pillar(-1.05 + i * .7, .9, 3.4, '#f4e8c8', .1)), B(3, .14, .9, '#f4e8c8', 0, 0, 1.0)).at(0, 0, -7.4), ...[-1, 1].map(q => PR.tree(q * 3.1, -4.2, { h: 2.8, c: '#4f8a3a' })), bunting(-3, 3, 3.6, -2.6), PR.table(1.05, .7, .82, '#7a4a2f', { x: 0, z: .55 }), sign('ANTIQUES & REJECTIONS', 2.6, .36, { bg: '#7a2f3a', c: '#ffe08a', font: 'Serif' }, 0, 3.0, -2.4), ...[-1, 1].map(q => rod([q * 1.3, 0, -2.45], [q * 1.3, 3.2, -2.45], .03, '#e6dcc8')), stkLogo(1.3, 0, 2.55, -2.4, 0, { bg: '#2f5bff' }), G(R(.3, .5, .2, '#c98a4a', 0, 0, 0, .06), C(.02, .04, .3, '#c98a4a', 0, .5, 0, 6)).at(-.36, .82, .45), G(C(.1, .06, .2, '#2f5b9a', 0, 0, 0, 12), C(.13, .1, .06, '#e8f0f8', 0, .2, 0, 12)).at(.4, .82, .45)); const cr = mob(s, 1, { x0: -2.5, x1: 2.5, z0: -1.3, n: 7, seed: 515, act: 'clap' }); const fr = s.prop('fr', G(R(1.5, 1.95, .08, '#c89a3a', 0, -.975, 0, .04), texq(1.25, 1.7, (g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#f4e6c0'; g.fillRect(0, 0, w, h); if (c.on('flip')) { block(g, 'Yes.\nCome in.', w * .12, h * .25, w * .76, h * .45, { font: 'Pacifico', c: '#24346b' }); } else { block(g, '4th June 1984', w * .4, h * .06, w * .52, h * .08, { font: 'Pacifico', c: '#5a4a3a' }); block(g, 'Dear Sir,\nI should like a job.\nI can start\non Monday.', w * .08, h * .22, w * .84, h * .5, { font: 'Pacifico', c: '#24346b' }); block(g, 'Maureen', w * .3, h * .8, w * .6, h * .12, { font: 'Pacifico', c: '#24346b' }); } }, 0, 0, .045, 0, { dyn: 1, res: 380 }))).at(0, 2.15, .4); s.add(fr); s.prop('lt', G(R(.3, .4, .01, '#f4e6c0', 0, -.2, 0, .005), ...N(4, i => B(.2, .012, .004, '#24346b', 0, .08 - i * .06, .008))), [0, .08, .06, 0, 0, 0]).at(0, -6, 0); s.cams.wide = { eye: [0, 1.8, 6.0], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; fr.visible = vis(c, 'fr', 'nofr'); const q = c.cue('flip'); fr.rotation.y = q >= 0 && q < .4 ? PI * (1 - q / .4) * .9 : .06 * sin(t); };
  }, hold0: { lady: 'lt' },
  shots: `
1 cu lady push | lady:nerv+show+hold=lt | #gull:.3
.@cover wide crash | lady:nerv+give+drop, ex:shock+look>down | #sting:.5
2 cu ex crash | ex:shock+gasp2 | #ding
.@May cu ex | ex:love+hold=lt+offer | #paper
3 cu ex | ex:wow+read+hold=lt | #tick
.@Dear ins fr d.95 crash | ex:cry+heart | !fr ; #harp ; #ding@Monday
4 cu lady | lady:sus+tilt | !nofr ; #tick
5 cu ex crash | ex:cry+wipe | #heart
.@back ins fr d.95 crash | ex:wow | !fr ; !flip ; #whoosh ; #fanfare@Yes
6 wide crash | ex:cry+wipe, lady:shock | !nofr ; #cry ; #heart
7 cu lady crash | lady:nerv+talk | #tick
8 cu ex push | ex:smug+pinch | #tick
.@building cu ex crash | ex:proud+salute | pop:SHE FOUND IT~yellow~380~150 ; #fanfare
9 wide | ex:happy+fingers, lady:shock+headhold | list:No video interview~No numerical test~No portal^3 ; #tick@video ; #tick@numerical ; #tick@portal
10 cu ex | ex:sad+no+shrug | #gavel
11 cu lady crash | lady:think+pinch | #coin
12 cu ex crash | ex:flat+glasses | pop:80 QUESTIONS~red~380~150 ; #boom ; #boom@minutes
`.replace('+glasses', '+pinch').replace('#harp ; ', '').replace('#cry ; ', '#sad ; ').replace('#sad ; ', ''),
};
D2.V06 = {
  mood: 'day', title: 'IN THE EVENT OF\n*A BLANK MIND*', end: { mode: 'hire', who: 'n,pax', arm: ['smile', 'pray'].map((x, i) => i ? x : 'present') }, stk: { q: 'Tell me about a time.' }, music: 'bossa*.95', vfx: { cap: 'tannoy' },
  cast: { n: ['s5 h:bun/black t:suit/royal/white/red hat:crown/royal l:royal lash lips:red scarf:red'.replace('hat:crown/royal ', ''), 0, .1, 0, { to: 'cam' }], pax: ['s1 h:crop/brown t:suit/grey/white/navy l:stripe'.replace('l:stripe', 'l:pink'), .95, .75, -160, { to: 'n', seat: .46, base: 'sit' }] },
  set(s) {
    s.add(PR.floor(4.4, 10, '#3a4a7a'), PR.wall(4.4, 3.2, '#e8edf4', 0, -3.4), ...[-1, 1].flatMap(q => [B(.1, 3.2, 10, '#f4f6fa', q * 2.2, 0, 0), R(.6, .5, 9, '#dfe5ee', q * 1.8, 2.4, 0, .1), ...N(5, i => G(R(.05, .55, .42, '#c4d0e0', 0, 0, 0, .1), R(.06, .42, .3, '#8fd0ff!', 0, .065, 0, .08)).at(q * 2.13, 1.35, -2.8 + i * 1.3))]), B(1.2, .05, 3.4, '#fff8e0!', 0, 3.1, -1.7), stkPoster('KEEP CALM.\nSAY WHAT\nHAPPENED.', .95, 1.2, -1.2, 2.75, -3.3), stkLogo(1.1, .9, 2.4, -3.32, 0, { bg: '#2f5bff' }), ...[-1, 1].flatMap(q => N(4, i => i === 3 && q > 0 ? null : G(R(.62, .2, .55, '#2f5bff', 0, .28, 0, .05), R(.62, .95, .16, '#3a68ff', 0, .35, -.3, .07), R(.5, .2, .1, '#ffffff', 0, 1.12, -.24, .04)).at(q * 1.25, 0, -2.4 + i * 1.05)))); const seat = G(R(.62, .2, .55, '#2f5bff', 0, .28, 0, .05), R(.62, .8, .16, '#3a68ff', 0, .35, .3, .07)).at(.95, 0, .78); s.add(seat); ['s4 h:buzz/black t:suit/navy/white l:navy', 's7 h:afro/black t:suit/purple/white l:navy lash', 's2 h:side/blond t:suit/slate/white/green l:navy', 's6 h:pony/black t:suit/teal/white l:navy lash'].forEach((q, i) => s.extra(q, i % 2 ? 1.25 : -1.25, -2.35 + Math.floor(i / 2) * 1.05, 0, { sit: .46, act: i ? 'blink' : 'nod' })); const cams = N(3, i => { const m = G(R(.36, .24, .1, '#1b1e2a', 0, 0, 0, .04), C(.07, .07, .05, '#0a0c14', 0, .12, .05, 14).rx(PI / 2), S(.025, '#4be08a!', .13, .2, .05, 0)); m.at([-1.0, 0, 1.0][i], [2.25, 2.75, 2.25][i], .5); s.add(m); return m; }); const nt = s.prop('nt', G(R(.5, .62, .02, '#fff6b0', 0, -.31, 0, .01), texq(.42, .5, (g, w, h) => block(g, 'um\nteamwork\n???', 0, 0, w, h, { font: 'Marker', c: '#1b1626' }), 0, 0, .012, 0, { cut: true }))).at(-.75, .55, .85); nt.rotation.x = -.7; s.add(nt); const mask = s.prop('mask', G(C(.13, .09, .12, '#ffd23f', 0, 0, 0, 14), tube([[0, .1, 0], [.05, .6, 0], [0, 1.2, 0]], .012, '#ffffff'))); s.add(mask); const sg = N(3, i => sign(['WHAT HAPPENED', 'WHAT YOU DID', 'HOW IT ENDED'][i], 1.6, .32, { bg: ['#2f5bff', '#1f9d55', '#ff8a3a'][i], c: '#fff', font: 'InterX' }).at(0, 2.95 - i * .4, .45)); s.add(sg); s.prop('sg', G(B(1.7, 1.2, .02, '#ffffff@.01', 0, 1.95, .45))); s.add(s.p.sg); const fm = s.extra('s1 h:mop/brown t:towel l:tan bare'.replace('t:towel', 't:tee/white'), .5, -1.0, 0, { act: 'wave' }); const ex = sign('EXIT', .7, .28, { bg: '#1f9d55', c: '#fff', font: 'InterX', glow: 1 }, 0, 2.6, -3.3); s.add(ex); s.cams.wide = { eye: [0, 1.75, 5.7], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { cams.forEach((m, i) => m.visible = c.on('c' + (i + 1) + 'a') && !c.on('nocam')); nt.visible = vis(c, 'nt', 'nont'); const q = c.cue('mask'); mask.visible = q >= 0 && !c.on('nomask'); mask.position.set(0, lerp(3.0, 1.95, back(cl(max0(q) / .5))), .38); sg.forEach((m, i) => m.visible = vis(c, 'sg', 'nosg') && (i === 0 || c.on('g' + (i + 1) + 'a'))); fm.visible = vis(c, 'fm', 'nofm'); };
  },
  shots: `
1 wide push | n:smile+talk | #ding ; #plane:.3
.@rejected cu n crash | n:smug+tilt | #badum
2 wide crash | n:smile+bothup | !c1a ; #tick ; !c2a@Here#1 ; #tick@Here#1 ; !c3a@here#2 ; #tick@here
.@there wide | n:angry+no+pointL | !nocam ; !nt ; #wrong
.@notes ins nt d1.5 crash | n:angry | #scratch
3 cu n | n:smile+present | !nont ; #tick
.@blank cu n crash | n:dead+droop | #flatline ; #ding@normal
4 cu n crash | n:closed+chin | !mask ; #slide
.@what#1 ins sg d1 crash | n:smile+present | !nomask ; !sg ; #ding ; !g2a@did ; #ding@did ; !g3a@ended ; #ding@ended
5 cu n | n:happy+fingers | !nosg ; pop:30 SECS~yellow~380~200 ; #clock
.@panic cu n crash | n:evil+pointcam | #sting
6 cu pax crash | pax:scared+reach | #ding
7 cu n | n:flat+cross | #tick
8 wide crash | n:smile+look>up, pax:scared+look>up | #ding ; #rumble ; #thunder:.3
9 cu n | n:smile+talk | #tick
.@towel wide crash | n:at>-.45/.35/20+cringe+facepalm | !fm ; #badum ; #squeak
10 cu n push | n:at>0/.1/0+smile+present | !nofm ; #tick
.@behind cu n crash | n:evil+pointup | #sting
11 wide push | n:happy+salute, pax:happy+thumbs | #plane
`.replace('.@Here#1', '').replace('!c2a@Here#1 ; #tick@Here#1 ; !c3a@here#2 ; #tick@here', '!c2a@Here ; #tick@Here ; !c3a@here#2 ; #tick@here#2'),
};

D2.V07 = {
  mood: 'libr', title: 'THE YEAR IS *2126*', end: { mode: 'streak', who: 'kid,guide', arm: ['selfie', 'nod'].map((x, i) => i ? 'present' : x) }, stk: { from: 1, to: 42 }, music: 'doc*1.05', look: { key: [1.1, 1.15, 1.25], sky: [.55, .6, .72] },
  cast: { guide: ['s6 h:bob/purple t:suit/teal/white/gold l:teal lash ear:gold', -.85, .1, 35, { to: 'kid' }], kid: ['s1 h:mop/ginger t:tee/yellow l:shorts/navy pack:red g', .3, 1.0, -30, { to: 'guide' }], rob: ['s1 h:none t:tee/grey l:slate f:slate glove:slate'.replace('h:none', 'h:bald'), 1.05, .15, -40, { to: 'kid' }] },
  set(s) {
    s.add(PR.floor(14, 9, '#3a4258'), PR.wall(14, 5.6, '#28304a', 0, -3.2), sign('MUSEUM OF JOB HUNTING', 3.4, .5, { bg: '#e6dcc8', c: '#1b1626', font: 'Serif' }, 0, 4.4, -3.1), stkPoster('EST. 2026', .8, 1.0, 2.7, 3.6, -3.12), ...[-1, 1].map(q => pillar(q * 2.9, -2.3, 4.6, '#c8ccd8', .22)), ...N(3, i => PR.spot(-1.6 + i * 1.6, 5.2, -1, -1.5 + i * 1.5, -1.6, '#fff0c0', { op: .1 }))); const caseX = [-1.55, 0, 1.55]; s.add(...caseX.map((x, i) => G(R(1.05, .8, .7, '#e6e9f2', 0, 0, 0, .03), B(1.0, 1.2, .65, '#9fd8ff@.16', 0, .8, 0), ...[-1, 1].flatMap(q => [rod([q * .5, .8, .32], [q * .5, 2, .32], .012, '#d9a92f'), rod([q * .5, .8, -.32], [q * .5, 2, -.32], .012, '#d9a92f')]), B(1.05, .05, .7, '#d9a92f', 0, 2, 0), sign(['COVER LETTER c.2024', '"CAREERS PORTAL"', 'STILL WAITING'][i], .85, .16, { bg: '#d9a92f', font: 'InterX', d: .02 }, 0, .42, .36)).at(x, 0, -1.7))); const let_ = s.prop('let', G(R(.5, .68, .02, '#f4e6c0', 0, -.34, 0, .005), ...N(8, i => B(.36, .012, .006, '#5a4a3a', 0, .22 - i * .06, .013)))).at(-1.55, 1.38, -1.6); const por = s.prop('por', PR.monitor((g, w, h) => { const t = s.now || 0; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); block(g, t % 2 < 1 ? 'UPLOAD CV' : 'NOW TYPE IT ALL AGAIN', w * .08, h * .12, w * .84, h * .3, { font: 'InterX', c: '#24346b' }); for (let i = 0; i < 4; i++) { g.strokeStyle = '#8a90a8'; g.lineWidth = 3; g.strokeRect(w * .08, h * (.5 + i * .11), w * .84, h * .08); } }, 0, .95, -1.6, 0, { w: .8, h: .62, stand: 1 })); const bone = '#f4f0e0'; const sk = s.prop('sk', G(S(.15, bone, 0, .78, .02, 1), ...[-1, 1].map(q => S(.04, '#1b1626', q * .055, .8, .14, 0)), B(.1, .015, .02, '#1b1626', 0, .7, .14), rod([0, .28, 0], [0, .64, 0], .025, bone), R(.36, .34, .16, '#24346b', 0, .28, 0, .04), poly([[-.05, 0], [.05, 0], [.02, .2], [-.02, .2]], .02, '#c8202f', 0, .38, .09), ...[-1, 1].flatMap(q => [rod([q * .19, .55, 0], [q * .24, .3, .14], .02, bone), rod([q * .24, .3, .14], [q * .1, .34, .28], .02, bone), rod([q * .09, .28, 0], [q * .1, .26, .28], .025, bone), rod([q * .1, .26, .28], [q * .1, .0, .28], .025, bone)]), R(.12, .2, .02, '#15161d', 0, .3, .32, .01))).at(1.55, .84, -1.72); s.add(let_, por, sk); const rx = s.prop('rx', G(R(.46, .42, .42, '#b8c2d4', 0, 0, 0, .05), R(.36, .16, .02, '#0e1a2a', 0, .15, .215, .02), ...[-1, 1].map(q => S(.035, '#5dffd0!', q * .09, .23, .22, 1)), rod([0, .42, 0], [0, .58, 0], .012, '#5a6378'), S(.04, '#ff5a5a!', 0, .6, 0, 1), ...[-1, 1].map(q => C(.05, .05, .06, '#5a6378', q * .23, .2, 0, 10).rz(PI / 2)))); s.add(rx); s.cam('c1', [-1.4, 1.65, 1.9], [-1.55, 1.35, -1.6], 40); s.cam('c2', [.1, 1.65, 1.9], [0, 1.3, -1.6], 40); s.cam('c3', [1.45, 1.65, 1.8], [1.55, 1.25, -1.6], 40); s.cams.wide = { eye: [0, 2.0, 6.2], look: [0, 1.75, -.7], fov: 42 };
    return (t, c) => { s.now = t; const k = s.P.kid.root; k.scale.setScalar(.7); const h = s.P.rob; const p = h.root.position; const y = 1.32; rx.position.set(p.x, y + .015 * sin(t * 4), p.z); rx.rotation.y = h.root.rotation.y; h.head && (h.head.visible = false); };
  },
  shots: `
1 wide push | guide:smile+present, kid:wow+look>left, rob:rest | #bell:.4 ; box:2126~white~330 ; #ding
2 cam c1 crash | guide:at>-2.7/-1.2/40 | #ding
.@People cu guide crash | guide:at>-.85/.1/35+sad+write | #scrib
.@robot wide crash | rob:show, kid:shock+look>right | #beep
3 cu rob crash | rob:shrug+no | #beep2 ; #badum
4 cu kid | kid:sus+point | #tick
5 cam c2 crash | rob:at>1.05/.15/-40 | #ding ; #type ; #type@type
.@again wide crash | guide:flat+shrug, kid:shock+headhold | #thud
6 cu kid crash | kid:rage+bothup | #sting
7 cu guide | guide:nerv+shrug | #clock ; pop:40 YEARS~yellow~380~190@forty
8 cam c3 push | - | #church:.4
.@suit cam c3 crash | - | #wah
9 cu guide crash | guide:sad+heart | #heart
10 cu rob crash | rob:thumbs | #beep ; stamp:ON FILE~red~600
11 cu kid | kid:think+reach | #tick
12 cu guide push | guide:smug+pinch | #ding ; #fanfare@practised
13 wide push | guide:proud+present, kid:star+cheer, rob:nod+thumbs2 | #ding
`,
};
const f1 = (tx) => { const tyre = (x, z) => G(C(.24, .24, .2, '#1b1626', 0, 0, 0, 16).rz(PI / 2), C(.12, .12, .21, '#ffd23f', 0, 0, 0, 12).rz(PI / 2)).at(x, .24, z); const T_ = [[-.62, .85], [.62, .85], [-.62, -.75], [.62, -.75]].map(p => tyre(...p)); const g = G(R(.5, .26, 2.2, '#2f5bff', 0, .2, 0, .08), R(.32, .16, .7, '#ffffff', 0, .22, 1.3, .06), R(1.3, .05, .34, '#ffffff', 0, .14, 1.6, .02), R(1.1, .06, .28, '#ffffff', 0, .82, -1.05, .02), ...[-1, 1].map(q => R(.05, .5, .3, '#2f5bff', q * .55, .4, -1.05, .02)), stkLogo(.9, 0, .72, -1.2, PI, { bg: '#2f5bff' }), ...T_); g.T = T_; return g; };
D2.V08 = {
  mood: 'day', title: '*2.4 SECONDS*\nTO FIX YOUR CV', end: { mode: 'cv', who: 'eng,com', arm: ['thumbs', 'cheer'] }, stk: { from: 43, to: 87 }, music: 'dnb', vfx: { eng: 'radio' },
  cast: { com: ['s1 h:quiff/ginger t:suit/red/white/navy l:navy headset', 20, .2, 0, { to: 'cam' }], eng: ['s4 h:buzz/grey t:shirt/royal/white l:char headset beard:grey', 1.7, -.6, -35, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(24, 14, '#5a5f6e'), ...[-1, 1].map(q => B(.12, .01, 8, '#ffffff', q * 1.25, .005, 0)), R(9, 2.6, 1.6, '#2f5bff', 0, 0, -4.0, .06), Q(2.4, 1.9, '#16224a', 0, .95, -3.18), stkLogo(3.2, 0, 2.9, -3.15, 0, { bg: '#2f5bff' }), ...N(12, i => B(.5, .25, .05, i % 2 ? '#ffffff' : '#1b1626', -2.75 + i * .5, 3.4, -3.2)), ...[-2.3, 2.3].map(x => stkPoster('BOX BOX\nBOX', .7, .9, x, 1.75, -3.16))); const car = s.prop('car', f1()); const cv = cvMan({ k: () => ({ alive: 1 }) }); cv.scale.setScalar(.62); cv.position.set(0, 1.12, -.05); car.add(cv); s.add(car); const sm = PR.puff(16, .8, '#8a8f98', { sc: .2, up: 1.4, op: .6 }); s.add(sm); const sp = ['s2 h:buzz/black t:kit/white/royal hat:helmet/royal l:royal', 's6 h:buzz/black t:kit/white/royal hat:helmet/royal l:royal', 's5 h:buzz/black t:kit/white/royal hat:helmet/royal l:royal', 's1 h:buzz/black t:kit/white/royal hat:helmet/royal l:royal'].map((q, i) => s.extra(q, i % 2 ? 1.12 : -1.12, i < 2 ? 1.05 : -.65, i % 2 ? -90 : 90, { act: 'drum' })); const bits = [['HOBBIES', '#e0383e', 'off1'], ['PHOTO', '#e0383e', 'off2'], ['RESPONSIBLE FOR', '#e0383e', 'off3'], ['BUILT', '#1f9d55', 'on1'], ['SOLD', '#1f9d55', 'on2'], ['12%', '#1f9d55', 'on3'], ['200 PEOPLE', '#1f9d55', 'on4']].map((q, i) => { const m = sign(q[0], i === 2 ? 1.3 : .95, .3, { bg: q[1], c: '#fff', font: 'InterX' }); s.add(m); return { m, k: q[2], on: i > 2, i }; }); const tm = s.prop('tm', PR.digi(t => { const q = s.ctl(t).cue('clk'); return q < 0 ? '0.0' : Math.min(2.4, q).toFixed(1); }, 1.1, .5, 0, 3.05, .4, 0, { bg: '#0e1330', c: '#4be08a' })); s.add(tm);
    s.add(PR.floor(9, 7, '#24346b').at(20, 0, 0), PR.wall(9, 4.6, '#1b2450', 20, -1.6), Q(4, 1.7, '#8fd0ff!', 20, 2.2, -1.5), R(2.6, .95, .5, '#e0383e', 20, 0, .75, .04), stkLogo(1.6, 20, .7, 1.02, 0, { bg: '#e0383e', d: 0 }), G(C(.02, .02, .3, '#5a5f6e', 0, 0, 0, 6), S(.06, '#1b1626', 0, .33, 0, 1)).at(20.45, .95, .75)); s.add(PR.floor(30, 14, '#6a7080').at(60, 0, 0), B(30, .03, 1.0, '#7ab55a', 60, 0, -3), ...N(30, i => B(.98, .06, .3, i % 2 ? '#e0383e' : '#ffffff', 45.5 + i, 0, -2.2)), ...N(8, i => PR.tree ? PR.tree(53 + i * 2, -5, { h: 2 }) : null)); const riv = [['CAREER\nCHANGER', '#ff8a3a'], ['★★★☆☆', '#8a5ad0']].map(q => { const m = f1(); const p = sign(q[0], .9, .5, { bg: q[1], c: '#fff', font: 'InterX' }, 0, 1.15, 0); p.ry && p.ry(-PI / 2); m.add(p); s.add(m); return m; }); s.cam('tr', [60, 1.9, 6.2], [60, 1.0, 0], 44); s.cam('box', [20, 1.75, 5.2], [20, 1.55, 0], 42); s.cams.wide = { eye: [0, 2.3, 6.6], look: [0, 1.25, -.3], fov: 44 };
    return (t, c) => { s.now = t; sm.run(t); const q = c.cue('in'); const o = c.cue('out'); const z = c.on('trk') ? 0 : o >= 0 ? o * o * 12 : q < 0 ? -6 : lerp(-7, 0, eo(q / .8)); if (c.on('trk')) { const w = c.cue('trk'); cv.rotation.y = -PI / 2 + .3; car.position.set(57.6 + w * 1.2, 0, .6); car.rotation.y = PI / 2; riv.forEach((m, i) => { m.position.set(59.2 + i * 1.7 - w * .9, 0, -1.0 - i * .1); m.rotation.y = PI / 2; m.children.forEach(() => 0); }); } else { car.position.set(0, .06 * (c.on('jack') && o < 0 ? 1 : 0), z); car.rotation.y = 0; riv.forEach(m => m.position.set(90, 0, 0)); } sm.position.set(car.position.x, .9, car.position.z - .4); sm.visible = !c.on('on1') && !c.on('trk'); sp.forEach((e, i) => { e.visible = !c.on('trk'); }); bits.forEach(b => { const w = c.cue(b.k); b.m.visible = w >= 0 && w < 1.4 && o < 0 && !c.on('trk'); const k = cl(w / .9); if (b.on) b.m.position.set(lerp(b.i % 2 ? 2 : -2, 0, eo(k)), lerp(2.9, 1.9 - (b.i % 3) * .25, k), .9); else b.m.position.set((b.i - 1) * 1.6 * k, 1.5 + 2.2 * k - 1.2 * k * k, .9 + k); b.m.rotation.z = b.on ? (1 - k) * 2 : k * 3 * (b.i - 1 || 1); }); tm.visible = c.on('clk') && !c.on('trk'); };
  },
  shots: `
1 cam box crash | com:rage+megaphone | #engine
.@The wide crash | eng:shock+wave | !in ; #engine ; #squeak ; #steam@smoking
2 cu eng crash | eng:rage+pointcam | !in ; #siren:.3 ; pop:BOX BOX BOX~yellow~380~150
3 wide crash | eng:angry+pointL | !jack ; !off1 ; #zap ; #whoosh ; !off2@Off#2 ; #whoosh@Off#2
.@they're cam box | com:shock+headhold | #zap ; #zap@verbs
4 wide crash | eng:rage+pointL | !off3 ; #whoosh ; #crash
5 wide | eng:focus+cross | !clk ; !on1 ; #thud ; !on2@On#2 ; #thud@On#2
.@Here wide crash | eng:star+pointL | !on3@Twelve ; #ding@Twelve ; !on4@Two ; #ding@Two
6 cu eng crash | eng:rage+bothup | #whistle
.@Go,#3 wide crash | eng:rage+pointL | !out ; #engine ; #whoosh
7 cam box crash | com:star+bothup | pop:2.4 SECONDS~green~380~150 ; #fanfare ; #cheer
8 cam tr crash | eng:at>62.4/-9 | !trk ; #engine ; pop:43 → 87~green~380~190@eighty
9 cam tr crash | - | !trk ; #whoosh ; #whoosh@past#2
.@ratings cam box | com:laugh+cheer | #cheer:.4
10 cu eng push | eng:at>1.7/-.6/-35+happy+heart | #tick
11 cam box | com:happy+fingers | #ding ; #ding@number
.@Lose cam box crash | com:grin+thumbs | #ding
`.replace('eng:at>62.4/-9', 'eng:rest'),
};
D2.V09 = {
  mood: 'sea', title: '"I\'VE GOT A *TEXT!*"', end: { mode: 'seq', who: 'kay,jo', arm: ['selfie', 'cry'].map((x, i) => i ? 'headhold' : x) }, music: 'house*.9',
  cast: { kay: ['s3 h:long/blond t:dress/pink lash lips:pink ear:gold bare', -.25, .85, 0, { to: 'gs' }], gs: ['s1 h:slick/brown t:shirt/white l:shorts/navy bare lan:navy/GOLDMAN g:shades', 1.05, .05, -35, { to: 'kay' }], mc: ['s4 h:crop/black t:vest/char/white l:shorts/cream bare lan:royal/MCKINSEY', -1.2, -.05, 35, { to: 'kay' }], jo: ['s6 h:curly/black t:tee/lime l:shorts/orange bare', .15, -.65, 0, { to: 'kay' }] },
  set(s) {
    s.add(PR.floor(24, 16, '#f0dcc0'), G(R(6.4, 3.0, 1.4, '#ffffff', 0, 0, 0, .05), ...[-1, 1].map(q => Q(1.4, 1.9, '#9fd8f0', q * 1.8, 1.2, .72)), R(6.8, .18, 1.8, '#ff9a70', 0, 3.0, 0, .04)).at(0, 0, -6.2), B(3.4, .04, 1.9, '#38c0e0', 0, .0, -2.7), B(3.7, .03, 2.2, '#ffffff', 0, -.01, -2.7), sign('THE OFFER VILLA', 2.7, .6, { bg: '#ff4fa0', c: '#fff', font: 'Pacifico', glow: 1 }, 0, 3.9, -4.2), stkLogo(1.3, 0, 3.3, -4.15, 0, { bg: '#2f5bff', glow: 1 }), ...[-1, 1].map(q => PR.tree(q * 2.8, -3.6, { h: 3 })), ...N(4, i => S(.36, ['#ff8fc0', '#ffd23f', '#5dd0ff', '#ff8a3a'][i], -2.1 + i * 1.4, .18, -1.3, 1).sc(1.1, .7, 1)), G(C(.42, .42, .03, '#ff8a3a', 0, .02, 0, 18), PR.flame(.4).at(0, .1, 0)).at(1.9, 0, .9), ...[-1, 1].map(q => bunting(q < 0 ? -3 : 0, q < 0 ? 0 : 3, 3.4, -1.7, ['#ff8fc0', '#ffd23f', '#5dd0ff'], 7))); s.prop('ph', PR.phone('seq', 0, 0, 0, { h: .28 }), [0, -.04, .07, -.4, 0, 0]).at(0, -9, 0); const tx = N(4, i => { const m = sign(['OFFER?', 'OFFER?', 'OFFER?', 'OFFER?'][i], .7, .3, { bg: '#4be08a', c: '#0e3a20', font: 'InterX' }); s.add(m); return m; }); const big = s.prop('big', PR.phone('seq', 0, 0, 0, { h: 1.5, o: { per: .5 } })).at(.62, 1.1, 1.0); s.add(big); s.cams.wide = { eye: [0, 1.8, 6.4], look: [0, 1.55, -.3], fov: 42 };
    return (t, c) => { s.now = t; big.visible = vis(c, 'big', 'nobig'); const L = ['kay', 'gs', 'mc', 'jo']; tx.forEach((m, i) => { const q = c.cue('tx'); m.visible = vis(c, 'tx', 'notx') && q > i * .18; const x = [-.95, -.32, .32, .95][i]; m.position.set(x * 1.0, 2.7 + (i % 2) * .38 + .04 * sin(t * 4 + i), .5); }); };
  }, 
  shots: `
1 wide push | kay:bored+cross, gs:smug+hips, mc:smug+cross, jo:bored+phone | #gull ; box:Day 12~white~330 ; #ding
2 cu jo crash | jo:star+selfie+hold=ph | #msg ; #fanfare
3 cu jo | jo:sad+droop+hold=ph | #wah
4 cu kay crash | kay:love+heart | #heart
.@actually cu kay push | kay:sus+pinch | #sting
5 wide crash | gs:nerv+look>down+behind, mc:nerv+look>down+behind, jo:shock, kay:angry+hips | #flatline:.5
6 cu gs crash | gs:smug+heart | #tick
.@three cu gs crash | gs:grin+shrug | pop:360,000~red~380~200 ; #boom
7 cu kay crash | kay:shock+heart | #sting
8 cu gs | gs:smug+shades | #badum
9 cu mc crash | mc:sad+stop2 | #squeak ; pop:NOT READY~yellow~380~170
10 cu kay | kay:sad+droop | #tick
.@Kayleigh#2 cu kay crash | kay:focus+phone+hold=ph | !big ; #ding ; #ding@sequences
.@pool wide | kay:focus+phone+hold=ph, gs:sus, mc:sus, jo:wow+clap | !nobig ; #splash
11 wide crash | kay:rest, gs:shock+gasp2, mc:shock+gasp2, jo:happy+cheer | !tx ; #msg ; #msg@four ; #msg@text
12 cu kay crash | kay:smug+dust | !notx ; #boom
.@pick wide crash | kay:proud+hips, gs:pray+cry, mc:pray+cry, jo:love+heart | #cheer:.4
13 cu kay push | kay:smile+pointcam | #ding
`.replace('gs:smug+shades', 'gs:smug+dust'),
};
D2.V10 = {
  mood: 'night', title: 'WE CONTACTED\n*A RECRUITER WHO GHOSTED US*', end: { mode: 'streak', who: 'a,b', arm: ['pray', 'type'] }, stk: { from: 4, to: 42 }, music: 'horror*1.05', vfx: { gh: 'cave' }, look: { key: [1.05, .8, .65], sky: [.4, .36, .55] },
  cast: { med: ['s5 h:curly/purple t:dress/wine lash ear:gold lips:red scarf:purple g', 0, -.75, 0, { to: 'cam', seat: .46, base: 'sit' }], a: ['s2 h:fringe/black t:hoodie/orange l:navy', -.95, .1, 55, { to: 'med', seat: .46, base: 'sit' }], b: ['s6 h:bun/black t:sweater/mint l:navy lash', .95, .1, -55, { to: 'med', seat: .46, base: 'sit' }], gh: ['s1 h:bob/white t:suit/grey/white/sky l:grey lash lan:sky/HR', 0, -1.7, 0, { to: 'cam', y: 1.0, base: 'hang' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.6, { f: '#2a1f33', w1: '#3a2850', skirt: '#1f1530' }), ...[-1, 1].map(q => N(5, i => C(.12, .16, 4.2, i % 2 ? '#6a1f3f' : '#7d284b', q * (1.9 + i * .22), 0, -3.1, 8))), stkLogo(1.1, -2.1, 2.7, -2.7, .3, { bg: '#2f5bff', glow: 1 }), PR.pic((g, w, h) => { g.fillStyle = '#1b1230'; g.fillRect(0, 0, w, h); block(g, 'WE\'LL BE\nIN TOUCH', w * .1, h * .2, w * .8, h * .6, { font: 'Serif', c: '#c8b0ff' }); }, .8, 1.0, 2.2, 2.9, -2.8, -.3)); const tb = G(C(.78, .78, .06, '#5a2f4a', 0, .74, 0, 24), C(.8, .86, .45, '#7d284b', 0, .32, 0, 24), C(.07, .12, .4, '#3a2030', 0, 0, 0, 8)); s.add(tb); const cn = [candle(.26), candle(.2), candle(.3)]; cn.forEach((m, i) => { m.at([-.4, .38, .12][i], .8, [.2, .28, -.45][i]); tb.add(m); }); const ob = s.prop('ob', G(C(.12, .16, .08, '#d9a92f', 0, 0, 0, 14), S(.2, '#9fd0ff', 0, .26, 0, 2))).at(0, .8, .0); tb.add(ob); tb.at(0, 0, .1); const cd = s.prop('cd', G(R(1.35, .95, .03, '#ffffff', 0, -.475, 0, .03), texq(1.22, .82, (g, w, h) => { block(g, 'How would you rate\nthis experience?', w * .04, h * .06, w * .92, h * .46, { font: 'InterX', c: '#1b1626' }); block(g, '★ ☆ ☆ ☆ ☆', w * .1, h * .6, w * .8, h * .28, { font: 'DejaVu Sans', c: '#ff8a3a' }); }, 0, 0, .02, 0, { cut: true }))).at(0, 1.9, .75); s.add(cd); const gl = S(.75, '#9fc8ff@.13', 0, 2.2, -1.75, 2); s.add(gl); const fog = PR.puff(14, 1.4, '#b8a8e0', { sc: .3, up: .4, op: .25 }).at(0, .2, -1.4); s.add(fog); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.65, -.5], fov: 42 };
    return (t, c) => { s.now = t; fog.run(t); const out = vis(c, 'out', 'lit'); cn.forEach(m => { m.f.visible = !out; m.f.flick && m.f.flick(t); }); const lf = vis(c, 'lift', 'drop_'); const q = c.cue('lift'); tb.position.y = lf ? .22 * eo(q / .6) + .03 * sin(t * 9) : 0; tb.rotation.z = lf ? .05 * sin(t * 5) : 0; const g = vis(c, 'gh', 'nogh'); s.P.gh.root.visible = g; gl.visible = g; s.P.gh.root.position.y = 1.05 + .08 * sin(t * 2); cd.visible = vis(c, 'cd', 'nocd'); s.lk.key = vis(c, 'lights', 'nolights') ? [2.1, 1.9, 1.6] : out ? [.6, .7, 1.05] : [1.05, .8, .65]; s.lk.sky = vis(c, 'lights', 'nolights') ? [1.0, .95, .95] : out ? [.38, .42, .62] : [.4, .36, .55]; };
  },
  shots: `
1 wide push | med:closed+present, a:scared+pray, b:scared+pray | #wind ; #thunder:.4
.@tonight cu med crash | med:evil+present | #sting:.6
2 cu med | med:closed+headhold | #wind ; #knock@there
3 wide crash | med:shock+bothup, a:shock+gasp2, b:shock+gasp2 | !out ; #wind ; !lift@table ; #rumble@table
4 cu gh crash | gh:smile+heart, med:shock | !gh ; #thunder ; #sting
.@patience wide crash | gh:smile+wave, a:shock+pointcam, b:shock+gasp2, med:shock+look>up | !gh ; #moan
5 cu a crash | a:shock+point | #squeak
6 cu b crash | b:star+pray | #heart
7 cu gh push | gh:smile+talk | #wind
.@high cu gh crash | gh:evil+bothup | pop:HIGH VOLUME~cyan~380~150 ; #thunder
8 cu b crash | b:happy+cheer | #ding
9 cu gh | gh:closed+fingers | #moan
.@touch wide crash | gh:smile+wave, a:cry+reach, b:cry+reach | #spark
10 wide crash | a:shock+look>right, b:shock, med:shock | !nogh ; !lit ; !lights ; !drop_ ; #door ; #thud ; #zap@lights
.@card ins cd d1 crash | - | !cd ; #ding
11 cu med crash | med:flat+read | !nocd ; #tick
.@rate ins cd d.95 crash | a:rage+throwit, b:rage+throwit | !cd ; #badum
12 two a,b crash | a:focus+typefast, b:focus+typefast | !nocd ; #type ; pop:+10~green~380~260@ten
`,
};
D2.V11 = {
  mood: 'night', title: 'FIRST CONTACT.\n*IT\'S HR.*', end: { mode: 'hire', who: 'hu,al2', arm: ['present', 'love'].map((x, i) => i ? 'heart' : x) }, stk: { q: 'Why do you want to work on Zorb?' }, music: 'techno*.85', vfx: { al: 'hall', al2: 'hall' }, look: { key: [1.25, 1.25, 1.2], sky: [.55, .62, .72] },
  cast: { al: ['s1 h:bald t:suit/char/lime/navy l:char', -.9, -.45, 25, { to: 'hu', seat: .5, base: 'sit' }], al2: ['s1 h:bald t:suit/purple/lime/gold l:purple', .9, -.45, -25, { to: 'hu', seat: .5, base: 'sit' }], hu: ['s4 h:curly/brown t:shirt/white/red l:navy f:brown', 0, 1.15, 180, { to: 'al' }] },
  set(s) {
    s.add(C(4.2, 4.2, .1, '#2a3a5a', 0, -.1, -.5, 32), C(3.2, 3.2, .02, '#3a5a7a', 0, .0, -.5, 32), ...N(12, i => { const a = PI * i / 11; return G(R(.12, 5, .3, '#4a6a8a', 0, 0, 0, .04), S(.08, '#5dffd0!', 0, 1.2, .18, 1), S(.08, '#5dffd0!', 0, 2.6, .18, 1)).at(cos(a) * 3.8, 0, -.8 - sin(a) * 2.8).ry(PI / 2 - a); }), Q(9, 6, '#0e1430!', 0, 2.5, -4.6), ...N(26, i => S(.03, '#ffffff!', -4 + (i * 1.73 % 8), .6 + (i * .97 % 4.6), -4.4, 0)), S(.75, '#ffb04a!', -1.5, 3.7, -4.3, 2), S(.45, '#ff7a5a!', 1.5, 4.1, -4.3, 2), R(3.0, .74, .6, '#1f2a44', 0, 0, .15, .12), B(3.1, .05, .66, '#5dffd0!', 0, .74, .15), sign('ZORB CAREERS', 1.5, .3, { bg: '#1f2a44', c: '#5dffd0', font: 'InterX' }, 0, .4, .47), stkLogo(1.3, 0, 3.1, -2.6, 0, { bg: '#2f5bff', glow: 1 })); const hd = [['#6fd06a', 1], ['#5fc0b0', 2]].map((q, j) => { const g = G(S(.27, q[0], 0, .22, 0, 2).sc(1.1, .95, .95), ...(j ? [[-.12, .3], [.12, .3], [0, .42]] : [[0, .3]]).flatMap(p => [S(j ? .075 : .13, '#ffffff', p[0], p[1], .19, 1), S(j ? .035 : .06, '#1b1626', p[0], p[1], j ? .255 : .31, 1)]), ...N(4, i => B(.05, .025, .02, '#1b3a2a', -.09 + i * .06, .1, .245)), ...[-1, 1].flatMap(k => [tube([[k * .12, .42, 0], [k * .2, .6, 0], [k * .26, .66, .03]], .02, q[0]), S(.05, '#ffd23f!', k * .27, .67, .03, 1)])); const jw = G(R(.2, .05, .02, '#0e2a1a', 0, -.025, 0, .01)).at(0, .11, .25); g.add(jw); g.jaw = jw; return g; }); const ho = [headOn(s, 'al', hd[0], { y: -.2, sc: 1.15 }), headOn(s, 'al2', hd[1], { y: -.2, sc: 1.15 })]; const cv = s.prop('cur', G(B(1.5, .04, .05, '#d9a92f', 0, .9, 0), ...N(8, i => C(.1, .12, 1.0, i % 2 ? '#e0383e' : '#ffd23f', -.65 + i * .186, -.1, 0, 8)), S(.16, '#ffb04a!', -.35, .55, -.25, 1), S(.1, '#ff7a5a!', .35, .65, -.25, 1))).at(0, 2.35, -.4); s.add(cv); const gw = [0, 1].map(i => { const m = S(.55, '#ffe08a@.2', 0, 0, 0, 2); s.add(m); return m; }); const pl = N(9, i => { const m = S(.13 + (i % 3) * .05, ['#e0383e', '#5fb0ff', '#4be08a', '#ff8fc0', '#ffd23f'][i % 5], 0, 0, 0, 1); s.add(m); return m; }); s.cam('rv', [0, 1.75, -2.6], [0, 1.45, 1.2], 42); s.cams.wide = { eye: [0, 2.1, 6.2], look: [0, 1.5, -.3], fov: 42 };
    return (t, c) => { s.now = t; ho.forEach(f => f()); const v = s.P.al2.head ? wpos(s.P.al2.neck) : null; gw.forEach((m, i) => { m.visible = vis(c, 'glow', 'noglow') && i === 1; if (v) m.position.set(v.x, v.y + .35, v.z); m.scale.setScalar(1 + .15 * sin(t * 6)); }); cv.visible = vis(c, 'cur', 'nocur'); pl.forEach((m, i) => { m.visible = vis(c, 'pl', 'nopl'); const a = i * TAU / 9 + t * .8; m.position.set(cos(a) * 1.05, 2.75 + sin(a) * .35, .3 + sin(a) * .5); }); };
  },
  shots: `
1 wide push | al:rest, al2:rest, hu:nerv+behind | #rumble ; #door@opens
.@HR wide crash | al:wave, al2:present, hu:shock | #badum ; pop:HR~yellow~380~280
2 cu al crash | al:pinch | #zap ; #ding@light
3 cu hu crash | hu:sus+shrug | #scratch ; #tick@distance
4 cu al | al:write | #scrib
5 cu al2 crash | al2:pointcam | #sting
6 cu hu crash | hu:nerv+shrug | #tick ; pop:"CULTURE"~red~380~170
7 wide crash | al:facepalm, al2:droop, hu:cringe | #wind ; #wah
8 wide | al:present, al2:cross | !pl ; #count ; #thud@all
9 cu hu push | hu:smile+pinch | !nopl ; #ding
.@curtains ins cur d1.2 crash | hu:proud+present | !cur ; #fanfare
10 wide crash | al:gasp2, al2:heart, hu:nerv+pray | !nocur ; !glow ; #flatline:.4 ; #spark@glows
11 cu al2 push | al2:heart | !glow ; #heart
12 wide | al:nodding, al2:clap, hu:proud+hips | !noglow ; #tick
.@only cu hu | hu:grin+pointcam | #ding
`,
};
export default D2;
