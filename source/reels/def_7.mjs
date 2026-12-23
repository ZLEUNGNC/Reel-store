import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
import { PAL, fband, wear, panel, band } from '../core/merch.mjs';
const D7 = {}; const cl_ = x => Math.max(0, Math.min(1, x)); const bg = (s, spec, n, fn) => N(n, i => { const [x, z, y, act] = fn(i); return s.extra(randSpec(rng(spec + i)), x, z, y, { act }); }); const c0 = (s, n) => s.ctl(s.now || 0).on(n);
const fsign = (f, w, x, y, z) => { const nm = f === 'IMC' ? 'IMC TRADING' : f; const [a, b, c] = PAL[f]; return G(R(w + .14, w * .24, .08, c, 0, 0, 0, .03), R(w + .06, w * .2, .1, a, 0, w * .02, 0, .02), texq(w, w * .17, (g, W, H) => block(g, nm, W * .03, H * .05, W * .94, H * .9, { font: 'InterX', c: b }), 0, w * .12, .056, 0, { cut: true, res: 420 })).at(x, y, z); };
const office = (s, x, f, { fl = '#c9ced8', w = '#e4e9f0', sk = '#ffffff', wd = 9, d = 7 } = {}) => s.add(PR.room(wd, d, 4.4, { f: fl, w1: w, skirt: sk }).at(x, 0, 0), fsign(f, 3.0, x, 3.15, -d / 2 + .1), stkLogo(.8, x + 2.6, 2.5, -d / 2 + .1, 0, { bg: '#2f5bff' }));
D7['702'] = {
  place: 'INSIDE|JANE STREET', mood: 'day', title: 'INSIDE\n*JANE STREET*', end: { mode: 'prob', who: 'a,b', arm: ['shrug', 'think'] }, stk: { qs: [['80% it is a raisin. Fair price for a £1 bet?', ['20p', '50p', '80p', '£1'], 2]] }, music: 'heist',
  cast: { a: ['s4 h:side/black t:shirt/sky l:char f:white lan:black/JS', -.95, .35, 45, { to: 'b' }], b: ['s1 h:bun/ginger t:sweater/teal l:navy lash g lan:black/JS', .95, .35, -45, { to: 'a' }], c: ['s2 h:slick/grey t:shirt/white l:navy mo:grey lan:black/JS', 1.45, -.75, -35, { to: 'a' }] },
  set(s) {
    office(s, 0, 'JANE STREET', { fl: '#d8d2c4', w: '#e8efe9' }); s.add(PR.table(1.0, .8, .9, '#ffffff', { x: 0, z: .15 }), R(4.6, .9, .6, '#ffffff', 0, 0, -3.0, .03), B(4.7, .06, .7, '#2a2a30', 0, .9, -3.0)); s.add(G(PR.plate(.26)).at(0, .92, .15)); const bi = s.prop('bi', G(C(.13, .13, .04, '#d9a35a', 0, 0, 0, 14), ...N(5, i => S(.022, '#5a3418', cos(i * 2.4) * .07, .04, sin(i * 2.4) * .07, 0)))); s.add(bi); const wb = s.prop('wb', G(R(2.4, 1.5, .06, '#8a8d96', 0, -.75, 0, .03), texq(2.25, 1.35, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); block(g, 'THE BISCUIT', w * .05, h * .04, w * .9, h * .18, { font: 'InterX', c: '#1b1626' });[['Wanted', '70%'], ['Stale', '35%'], ['Poked', '50%'], ['Raisin', '20%']].forEach((r, i) => { block(g, r[0], w * .07, h * (.29 + i * .17), w * .45, h * .13, { font: 'InterB', c: '#1b1626', al: 'left' }); block(g, r[1], w * .62, h * (.29 + i * .17), w * .3, h * .13, { font: 'InterX', c: '#e0383e' }); }); }, 0, 0, .035, 0, { res: 420 }))).at(0, 2.45, -1.7); s.add(wb); const cr = bg(s, 'jsx', 9, i => [-2.4 + i * .6, -1.35 - (i % 2) * .5, (4 - i) * 8, ['', 'phone', ''][i % 3]]); const cl = s.extra('s1 h:bob/grey t:apron/mint/white l:navy', 0, -.75, 0, { act: '' }); const od = lab(s, c => ['WANTED: 70%', 'WANTED: 80%', 'STALE: 35%', 'RAISIN: 1 IN 5'][Math.min(3, Math.max(0, c.n('od') - 1))], 2.2, .42, 0, 2.55, .3, 0, { bg: '#141414', c: '#ffffff', font: 'InterX' }); s.add(od);
    s.cam('bi', [0, 1.65, 2.0], [0, 1.0, .15], 40); s.cam('wb', [0, 2.0, 4.6], [0, 1.75, -1], 44); s.cam('cl', [0, 1.75, 3.6], [0, 1.45, -.4], 40); s.cams.wide = { eye: [0, 2.0, 5.8], look: [0, 1.75, -.6], fov: 44 };
    return (t, c) => { s.now = t; const e = c.cue('eat'); cl.visible = c.on('cln') && !c.on('gone'); cr.forEach(m => m.visible = c.on('mt') && !c.on('cln')); wb.visible = c.on('mt'); od.visible = c.on('od') && !c.on('mt'); const k = e >= 0 ? cl_(e / .4) : 0; bi.visible = !(e > .75); bi.position.set(0, .95 + k * .55 + .0 * t, .15 - k * .55); bi.rotation.x = k * 1.3; };
  },
  shots: `
1 wide push | a:happy+pocket, b:happy+hip1, c:flat | #ding
.@biscuit cam bi crash | - | #sting ; #thud@nobody's
2 cu a crash | a:sus+chin | !od ; #tick
3 cu b crash | b:focus+pinch | #tick
4 cu c crash | c:smug+pointup | !od ; #ding
5 wide crash | a:focus+pointcam, b:sus+chin, c:proud+hips | #count
.@meeting wide y15 crash | a:proud+hips, b:focus+write, c:focus+phone | #gavel
6 cam bi crash | - | #squeak ; !od
7 cu b crash | b:worry+pinch | #tick
8 cu c crash | c:evil+offer | #cash
9 cam wb crash | a:focus+present, b:focus+chin, c:focus+cross | !mt ; #scrib ; #door@York
10 cu a crash | a:proud+present | #tick
.@raisin cam wb crash | a:proud+hips, b:sad, c:sad | #sad:.5
11 wide crash | a:sad+droop, b:sad+droop, c:sad+droop | #flatline:.5 ; #creak@sits
12 cam cl crash | a:at>-1.5/.1/60+sus, b:at>1.5/.1/-60+sus, c:at>9/-9 | !cln ; #door
.@picks cam cl | a:shock+reach2, b:shock+gasp | !eat ; #whoosh
.@eats cam cl crash | a:shock+headhold, b:shock+gasp2 | #chew ; #boom
13 cu b crash | b:at>.95/.35/-45+shock+pray | #tick
14 cam cl push | a:worry, b:worry | #clock
.@leaves wide crash | a:at>-.95/.35/45+cry+reach, b:cry+reach, c:at>1.45/-.75/-35+shock | !gone ; #door
15 cu c crash | c:smug+dust | #badum
16 two a,b push | a:focus+pointup, b:happy+clap | #ding
`,
};
D7['703'] = {
  place: 'INSIDE|CITADEL', mood: 'office', title: 'INSIDE\n*CITADEL*', end: { mode: 'market', who: 'b,boss', arm: ['cross', 'thumbs'] }, stk: { q: 'What did the chair make?', b: 0, k: 1 }, music: 'spy',
  cast: { a: ['s2 h:quiff/blond t:vest/navy/white l:char f:brown lan:sky/CITADEL', -1.0, .3, 45, { to: 'b' }], b: ['s1 h:long/black t:suit/sky/white l:sky lash ear:gold lan:navy/CITADEL', 1.0, .3, -45, { to: 'a' }], boss: ['s4 h:buzz/grey t:suit/navy/white/sky l:navy g w:1.15', 9, .2, 0, { to: 'a' }] },
  set(s) {
    office(s, 0, 'CITADEL', { fl: '#2f3a52', w: '#dfe7f2', sk: '#0d2a55' }); s.add(PR.win(-2.7, 1.1, -3.4, 0, { w: 1.5, h: 1.7, city: 1 }), PR.win(2.7, .9, -3.4, 0, { w: 1.5, h: 1.3, city: 1 })); const ch0 = G(R(.55, .1, .5, '#23252f', 0, .45, 0, .04), R(.55, .7, .1, '#23252f', 0, .55, -.22, .04), C(.03, .03, .4, '#8a8d96', 0, .05, 0, 8), C(.28, .28, .05, '#8a8d96', 0, 0, 0, 10)); s.add(ch0.at(0, 0, -.2)); const mk = (c, k) => G(R(1.0 * k, .3, .9, c, 0, .35, 0, .08), R(1.0 * k, 1.5 * k, .3, shade(c, .85), 0, .5, -.4, .1), ...[-1, 1].map(q => R(.22, .5, .9, shade(c, .9), q * .55 * k, .35, 0, .06)), C(.4, .4, .3, '#8a8d96', 0, .03, 0, 12)); const cA = [mk('#0d2a55', 1.0), G(mk('#0d2a55', 1.55), ...N(3, i => S(.12, '#ffd23f!', -.6 + i * .6, 2.9, -.3, 1)), sign('PLANNING PERMISSION', 1.4, .3, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .02 }, 0, .55, .5))]; const cB = [mk('#4a9be0', 1.0), G(mk('#4a9be0', 1.25), R(.55, .9, .45, '#ffffff', .95, 0, .1, .04), sign('FRIDGE', .4, .14, { bg: '#fff', c: '#1f7fd0', font: 'InterX', d: .01 }, .95, .55, .34)), G(mk('#4a9be0', 1.45), R(.55, .9, .45, '#ffffff', 1.0, 0, .1, .04), rod([-1.0, 0, 0], [-1.0, 2.2, 0], .04, '#c9ccd4'), S(.2, '#fff6c0!', -.8, 2.2, .2, 1))]; s.add(cA, cB); const dent = s.extra('s5 h:bald t:lab/white/sky l:sky', 2.25, -.7, -30, { act: '' }); s.add(PR.floor(8, 7, '#2f3a52').at(20, 0, 0), PR.wall(8, 5, '#dfe7f2', 20, -2), fsign('CITADEL', 2.2, 20, 3.0, -1.9), crate(.6, '#c8a06a', 'BOX').at(20, 0, 0)); const girl = s.extra('s7 h:pigtails/black t:hoodie/mint l:navy lash', 20, 0, 0, { seat: .6 }); const mn = lab(s, c => '£' + Math.round(4e6 * eo(cl(c.cue('mil') / 1.0))).toLocaleString('en-GB'), 1.45, .36, 20, 2.35, .1, 0, { bg: '#0d2a55', c: '#5dffd0', font: 'Mono' }); s.add(mn);
    s.cam('box', [20, 1.8, 4.2], [20, 1.5, 0], 42); s.cam('chs', [0, 2.1, 6.4], [0, 1.6, -.4], 46); s.cams.wide = { eye: [0, 1.95, 5.8], look: [0, 1.7, -.6], fov: 44 };
    return (t, c) => { s.now = t; const nA = c.n('ca'), nB = c.n('cb'); ch0.visible = nA + nB === 0; cA.forEach((m, i) => { m.visible = nA === i + 1; m.position.set(-1.35, 0, -.75); m.rotation.y = .4; }); cB.forEach((m, i) => { m.visible = nB === i + 1; m.position.set(1.35, 0, -.75); m.rotation.y = -.4; }); dent.visible = nB >= 3; dent.position.set(2.5, 0, .1); mn.visible = c.on('mil'); };
  },
  shots: `
1 wide push | a:happy+hips, b:happy+hips | #ding
.@Two#1 wide crash | a:angry+pointL, b:angry+pointcam | #sting
2 cu a crash | a:rage+pointcam | #thud
3 cu b crash | b:evil+cross | #badum
4 wide crash | a:angry+cross, b:angry+cross | #boom:.6
5 cam chs crash | b:proud+hips, a:shock | !cb ; #ding ; !ca@bigger ; #boing@bigger ; !cb@fridge ; #door@fridge
6 cu a crash | a:smug+behind | #creak
7 cam chs crash | b:evil+present, a:shock+gasp | !cb ; #squeak
8 cam chs crash | a:proud+bothup, b:rage | !ca ; #rumble ; #creak@planning
.@planning cu b crash | b:shock+look>up | #thud
9 cu boss crash | boss:at>0/.9/0+shock+hips, a:at>-1.6/.6/60, b:at>1.6/.6/-60 | #door ; #scratch
10 cu a crash | a:nerv+shrug | #tick
11 cu boss push | boss:sus+cross | #sting
12 wide crash | a:sweat+droop, b:sweat+droop, boss:flat+cross | #flatline:.5
13 cam box crash | - | #squeak ; !mil@four ; #count@four
14 cu boss crash | boss:proud+pointcam | #ding ; #cheer:.4
15 cu b crash | b:pout+cross | #wah
16 cam box push | - | #type
`,
};
D7['704'] = {
  place: 'INSIDE|D. E. SHAW', mood: 'nightin', title: 'INSIDE\n*D. E. SHAW*', end: { mode: 'puzzle', who: 'a,c', arm: ['headhold', 'clap'] }, stk: { title: 'Lift puzzle', q: 'Up 7, down 3, up 5, down 9. Start on 4. Where?', k: '?', a: ['3', '4', '5', '6'], ans: 1 }, music: 'quirky*.95', look: { key: [1.25, 1.1, .95], sky: [.56, .54, .62] },
  cast: { a: ['s5 h:mop/black t:sweater/wine l:char g lan:grey/SHAW', -.7, .1, 30, { to: 'c' }], b: ['s2 h:side/brown t:suit/char/white/grey l:char beard:brown lan:grey/SHAW', .05, -.45, 0, { to: 'cam' }], c: ['s1 h:curly/white t:suit/tan/white l:tan bigbeard:white g wr lan:grey/SHAW', .75, .1, -30, { to: 'a' }] },
  set(s) {
    s.add(B(3.2, .1, 2.6, '#3a3d48', 0, -.1, -.3), B(3.2, 3.2, .1, '#b9bcc2', 0, 0, -1.6), ...[-1, 1].map(q => B(.1, 3.2, 2.6, '#a5a8ae', q * 1.6, 0, -.3)), B(3.2, .1, 2.6, '#d8dade', 0, 3.2, -.3), PR.tubeL(-.6, 3.12, -.3, 1.2), PR.tubeL(.6, 3.12, -.3, 1.2), ...[-1, 0, 1].map(q => B(.03, 3.1, .02, '#8a8d96', q * .8, 0, -1.54)), rod([-1.5, 1.0, -1.5], [1.5, 1.0, -1.5], .035, '#8a8d96'), fsign('D. E. SHAW', 1.9, 0, 2.55, -1.5), stkLogo(.7, 1.0, 2.2, -1.53, 0, { bg: '#2f5bff' })); const mir = s.prop('mir', G(texq(2.6, 1.0, (g, w, h) => { g.strokeStyle = '#d3104c'; g.lineWidth = h * .03; g.lineCap = 'round'; g.strokeRect(w * .08, h * .15, w * .2, h * .7); g.beginPath(); g.moveTo(w * .18, h * .7); g.lineTo(w * .18, h * .3); g.lineTo(w * .14, h * .42); g.moveTo(w * .18, h * .3); g.lineTo(w * .22, h * .42); g.stroke(); block(g, 'F = ma + ??', w * .36, h * .12, w * .56, h * .3, { font: 'Caveat', c: '#d3104c' }); block(g, 'UP / DOWN / TUESDAY', w * .36, h * .52, w * .58, h * .26, { font: 'Caveat', c: '#d3104c' }); }, 0, 0, 0, 0, { cut: true, res: 420 }))); s.add(mir.at(0, 2.1, -1.0)); const pnl = s.prop('pnl', G(R(.5, 1.0, .06, '#8a8d96', 0, -.5, 0, .03), ...N(6, i => C(.07, .07, .05, i === 5 ? '#ffd23f!' : '#ffffff', -.1 + (i % 2) * .2, .28 - (i >> 1) * .28, .04, 14).rx(PI / 2)), sign('PRESS', .4, .12, { bg: '#e0383e', c: '#fff', font: 'InterX', d: .01 }, 0, .42, .04))); s.add(pnl.at(20, 1.6, 0), PR.wall(6, 5, '#b9bcc2', 20, -.4), fsign('D. E. SHAW', 1.6, 20, 2.6, -.3)); const drs = [-1, 1].map(q => B(.8, 3.1, .06, '#c9ccd2', 0, 0, 0)); s.add(drs); const boy = s.extra('s7 h:buzz/black t:apron/red/white l:navy hat:cap/red', 20.6, .3, -30, { act: '' }); const tray = G(R(.7, .05, .45, '#c98a4a', 0, 0, 0, .02), ...N(4, i => poly([[-.1, 0], [.1, 0], [0, .16]], .1, '#f4ead2', -.22 + i * .15, .05, 0))); s.add(tray);
    s.cam('pn', [20.1, 1.7, 3.0], [20.15, 1.5, 0], 42); s.cam('mir', [0, 1.95, 3.4], [0, 1.9, -1], 42); s.cams.wide = { eye: [0, 1.75, 5.2], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; mir.visible = c.on('mir'); const o = c.on('opn') ? eo(c.cue('opn') / .7) : 1; drs.forEach((m, i) => { m.position.set((i ? 1 : -1) * 1.9, 0, 1.0); m.visible = false; }); boy.visible = tray.visible = c.on('opn'); tray.position.set(20.35, 1.05, .75); boy.position.x = 20.55; };
  },
  shots: `
1 wide push | a:happy, b:flat, c:happy | #bell
.@broken wide crash | a:shock+look>up, b:sus+look>up, c:sus | #thud ; #flicker:.0
2 cu a crash | a:proud+hips | #ding
3 cu b crash | b:smug+fingers | #ding
4 cu c crash | c:proud+pointup | #badum
5 cam pn crash | - | #sting
6 cu b crash | b:focus+present | #tick
7 cam mir crash | a:focus+write, b:focus+chin, c:happy | !mir ; #scrib
.@Nobody cu b crash | b:nerv+look>left | #squeak
8 cu a crash | a:focus+fingers | #tick
9 cu c crash | c:flat+shrug | #clock ; #badum@March
10 wide crash | a:star+write, b:star+chin, c:star+clap | #fanfare:.5
.@easy cam pn push | - | #wah
11 wide crash | a:shock, b:shock, c:shock | #bell ; #door
.@boy cam pn crash | - | !opn ; #ding
12 cu b crash | b:shock+headhold | #boom
13 cam pn crash | - | #click ; #ding
14 cu c crash | c:wow+slowclap | #cheer:.5
15 wide crash | a:star+clap, b:love+offer, c:star+clap | #cash
16 wide push | a:happy+thumbs, b:happy+thumbs, c:happy+wave | #ding
`.replace(' ; #flicker:.0', ''),
};
D7['705'] = {
  place: 'INSIDE|GOLDMAN SACHS', mood: 'night', title: 'INSIDE\n*GOLDMAN SACHS*', end: { mode: 'hire', who: 'you,md', arm: ['proud', 'thumbs'].map((x, i) => i ? x : 'hips') }, stk: { title: 'Mock HireVue' }, music: 'lofi', look: { key: [1.05, 1.0, 1.1], sky: [.5, .52, .66] },
  cast: { you: ['s4 h:curtain/black t:shirt/white l:navy f:black lan:sky/GOLDMAN', -.7, .45, 25, { to: 'vp' }], vp: ['s2 h:slick/black t:vest/navy/white l:char lan:sky/GOLDMAN', .85, .35, -35, { to: 'you' }], md: ['s1 h:bob/grey t:suit/navy/white l:navy lash g ear:gold', 20.0, -.55, 0, { to: 'cam', seat: .46, base: 'sit' }], it: ['s5 h:mop/ginger t:tee/purple l:navy g beard:ginger', 9, .3, -30, { to: 'you' }] },
  set(s) {
    office(s, 0, 'GOLDMAN SACHS', { fl: '#3a4460', w: '#5f7396', sk: '#1b2a4a' }); s.add(...[-2.6, 2.6].map(x => PR.win(x, 1.1, -3.4, 0, { w: 1.4, h: 1.7, city: 1, night: 1 })), PR.digi ? lab(s, c => c.on('seven') ? '07:00' : c.on('four') ? '04:00' : '02:00', 1.1, .4, 0, 2.6, -3.35, 0, { bg: '#1b1626', c: '#ff5a5a', font: 'Mono' }) : G()); const pr = G(R(1.2, .9, .8, '#e8ecf2', 0, 0, 0, .05), R(1.2, .3, .8, '#c9ccd4', 0, .9, 0, .05), R(.9, .04, .5, '#ffffff', 0, .72, .5, .01), B(.3, .14, .02, '#5dffd0!', .3, 1.02, .41), stkLogo(.4, -.25, 1.1, .41, 0, { bg: '#2f5bff', d: .01 })).at(.05, 0, -.75); s.add(pr); const pap = N(14, i => { const m = Q(.24, .32, '#ffffff', 0, 0, 0); s.add(m); return m; }); const pl = PR.plant(-2.6, -1.9, { h: 1.2 }); s.add(pl); const pg = s.prop('pg', G(R(1.1, 1.4, .04, '#ffffff', 0, -.7, 0, .02), texq(1.0, 1.3, (g, w, h) => { block(g, c0(s, 'one') ? 'YES.\nBUY IT.' : 'PAGE 9', w * .05, h * .04, w * .9, h * (c0(s, 'one') ? .5 : .14), { font: 'InterX', c: '#1b1626' }); g.fillStyle = '#b8bfca'; for (let i = 0; i < 9; i++) if (!(c0(s, 'one') && i < 5)) g.fillRect(w * .07, h * (.25 + i * .075), w * (.6 + (i * 37 % 25) / 100), h * .025); if (!c0(s, 'one')) { g.strokeStyle = '#e0383e'; g.lineWidth = 8; g.beginPath(); g.arc(w * .55, h * .49, w * .09, 0, TAU); g.stroke(); block(g, ',', w * .5, h * .44, w * .1, h * .09, { font: 'InterX', c: '#1b1626' }); } }, 0, 0, .024, 0, { dyn: 1, res: 420 }))); s.add(pg);
    s.add(PR.room(8, 6, 4.4, { f: '#8a6248', w1: '#cfd8e6', skirt: '#1b2a4a' }).at(20, 0, 0), fsign('GOLDMAN SACHS', 2.6, 20, 3.1, -2.9), PR.table(2.4, 1.0, .74, '#4a2c18', { x: 20, z: .15 })); const stack = N(4, i => R(.32, .26, .42, '#ffffff', 19.1 + i * .6, .75, .25, .01)); s.add(stack); const bb = bg(s, 'gsm', 3, i => [18.7 + i * 1.3 + (i > 0 ? .3 : 0), -.75, (1 - i) * 14, 'phone']); s.mark('mt', 21.6, .75, -50); s.mark('pr', -.05, .15, 170);
    s.cam('pg', [0, 1.95, 3.4], [0, 1.85, 0], 42); s.cam('mtg', [20.1, 1.95, 4.4], [20.1, 1.45, 0], 45); s.cams.wide = { eye: [0, 1.95, 5.8], look: [0, 1.65, -.6], fov: 44 };
    return (t, c) => { s.now = t; const j = c.on('jam') && !c.on('seven'); pr.rotation.z = j ? .02 * sin(t * 45) : 0; pap.forEach((m, i) => { m.visible = c.on('fly') && !c.on('seven'); const k = (t * .7 + i / 14) % 1; m.position.set(.05 + (i % 7 - 3) * .28 * (.4 + k), 1.1 + 1.6 * k - 1.9 * k * k, -.2 + k * 1.0); m.rotation.set(t * 3 + i, t * 2 + i, i); }); pl.rotation.z = c.on('die') ? -1.35 * eo(c.cue('die') / .5) : 0; pg.visible = vis(c, 'pg', 'nopg'); pg.position.set(c0(s, 'seven') ? 20 : 0, 2.35, c0(s, 'seven') ? .8 : .3); };
  },
  shots: `
1 wide push | you:tired, vp:angry+cross | #ding ; !jam@printer's ; #buzz@printer's
.@jammed wide crash | you:shock+headhold, vp:rage+bothup | !fly ; #paper ; #buzz
2 cu vp crash | vp:rage+pointcam | #clock
3 cu you crash | you:tired+droop | #count
.@Three cam mtg crash | md:bored | #slide
4 cu you | you:nerv+pointup | #tick
5 wide crash | you:shock, vp:shock+gasp2 | #gasp ; !die@dies ; #thud@dies
6 cam pg crash | vp:focus, you:sus | !pg ; #paper
7 cu you crash | you:sus+chin | !nopg ; #tick
8 cu vp push | vp:evil+pinch | #sting
9 wide crash | vp:proud+hips, you:flat | #cash
10 cu it crash | it:at>.95/.4/-35+flat+shrug, vp:at>9/-9 | #badum
11 cu you crash | you:cry+pull | #bark:.5 ; #buzz
12 wide crash | you:at>pr+cry+hug, it:at>9/-9 | !four ; #heart
.@mum cu you crash | you:sad+droop | #sad:.5
13 cam mtg crash | you:at>mt+tired+present, md:happy | !seven ; #thud
14 cu md crash | md:happy+look>cam | #tick
15 cu you crash | you:evil+pinch | #riser
.@paper cam mtg crash | you:proud+offer, md:star | !pg ; !one ; #paper ; #ding
16 cu md crash | md:love+clap | !nopg ; #fanfare
17 cam mtg push | you:cry+facepalm, md:happy | #wah
18 cam mtg push | you:focus+pointup, md:happy+thumbs | #ding
`,
};
D7['706'] = {
  place: 'INSIDE|IMC', mood: 'office', title: 'INSIDE\n*IMC*', end: { mode: '1v1', who: 'a,b', arm: ['run', 'cross'].map((x, i) => i ? x : 'cheer') }, stk: {}, music: 'dnb',
  cast: { a: ['s2 h:crop/brown t:tee/royal/white l:shorts/navy f:orange', -.7, .4, 20, { to: 'boss' }], b: ['s1 h:pony/black t:sweater/sky l:navy lash f:white', .75, .1, -25, { to: 'a' }], boss: ['s4 h:buzz/grey t:suit/navy/white/sky l:navy g', 1.5, -.7, -30, { to: 'a', arm: 'hold' }] },
  set(s) {
    office(s, 0, 'IMC', { fl: '#c4cede', w: '#dfe9f8', sk: '#0b3a8f' }); s.add(PR.desk(-2.0, -1.5, { w: 1.5, c: '#ffffff' }), PR.desk(2.3, -1.9, { w: 1.5, c: '#ffffff' }), sign('FIRE EXIT', 1.3, .34, { bg: '#1f9d55', c: '#fff', font: 'InterX', glow: 1 }, -2.4, 2.75, -3.38), B(1.1, 2.2, .08, '#0b3a8f', -2.4, 0, -3.36), G(R(.6, .7, .2, '#e0383e', 0, 0, 0, .05), C(.18, .18, .06, '#ffd23f', 0, .35, .12, 14).rx(PI / 2)).at(1.9, 1.9, -3.36)); const al = s.prop('al', D ? S(.16, '#ff3a3a!', 1.9, 2.9, -3.3, 1) : G()); s.add(al); s.prop('sw', G(C(.12, .12, .05, '#c9ccd4', 0, 0, 0, 16).rx(PI / 2), C(.1, .1, .052, '#fff', 0, 0, .005, 16).rx(PI / 2), B(.02, .08, .02, '#e0383e', 0, .0, .04)), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); s.prop('fl', G(rod([0, -.1, 0], [0, .5, 0], .015, '#c9ccd4'), sign('IMC', .32, .2, { bg: '#0b3a8f', c: '#fff', font: 'InterX', d: .01 }, .18, .4, 0)), [0, .02, .04, 0, 0, 0]).at(0, -6, 0);
    s.add(PR.floor(14, 9, '#5a606c').at(20, 0, 0), ...N(6, i => B(.08, .01, 2.4, '#fff', 17 + i * 1.2, .003, -1.6)), PR.tower(17.5, -5, { h: 6, w: 3, c: '#8fa8c8' }), PR.tower(22.8, -5.4, { h: 7.5, w: 3, c: '#a8bcd8' }), fsign('IMC', 2.4, 20.2, 2.7, -3.3), rod([19.2, 0, -3.35], [19.2, 2.7, -3.35], .05, '#8a8d96'), rod([21.2, 0, -3.35], [21.2, 2.7, -3.35], .05, '#8a8d96'), stkLogo(.9, 22.6, 2.2, -3.2, 0, { bg: '#2f5bff' })); const pk = bg(s, 'imcp', 12, i => [17.9 + (i % 6) * .85, -1.0 - ((i / 6) | 0) * .8, (i % 5 - 2) * 12, '']); const rc = lab(s, c => ['11.0 s', '6.0 s', '6.0 s'][Math.min(2, Math.max(0, c.n('rc') - 1))], 1.7, .5, 20.2, 2.1, .5, 0, { bg: '#1b1626', c: '#5dffd0', font: 'Mono' }); s.add(rc);
    s.add(PR.room(5, 4, 3.6, { f: '#c4cede', w1: '#7fa4d8', skirt: '#0b3a8f' }).at(40, 0, 0), R(2.6, .9, .6, '#c98a4a', 40, 0, -1.2, .03), fsign('IMC', 1.5, 40, 2.55, -1.9), G(R(.95, .55, .42, '#e0383e', 0, 0, 0, .1), B(.7, .03, .08, '#1b1626', 0, .55, .06), B(.7, .03, .08, '#1b1626', 0, .55, -.08), B(.05, .16, .06, '#1b1626', .5, .25, 0), sign('TOASTER', .6, .16, { bg: '#fff', c: '#e0383e', font: 'InterX', d: .01 }, 0, .2, .22)).at(40, .9, -1.1)); const fl = [0, 1, 2].map(i => { const f = PR.flame(.3 + i * .08).at(39.8 + i * .2, 1.44, -1.1); s.add(f); return f; }); const sm = PR.puff(12, .4, '#5a5a66', { sc: .2, up: 1.1, op: .5 }).at(40, 1.9, -1.1); s.add(sm); s.mark('pa', 19.4, .6, 15); s.mark('pb', 20.9, .5, -15); s.mark('po', 21.9, .2, -30);
    s.cam('pk', [20.2, 1.9, 5.4], [20.2, 1.5, -.4], 46); s.cam('ts', [40, 1.75, 2.6], [40, 1.45, -1], 44); s.cams.wide = { eye: [0, 1.95, 5.8], look: [0, 1.7, -.6], fov: 44 };
    return (t, c) => { s.now = t; al.visible = sin(t * 14) > 0; rc.visible = c.on('rc'); fl.forEach(f => f.flick && f.flick(t)); sm.run && sm.run(t); };
  }, hold0: { boss: 'sw' },
  shots: `
1 wide push | a:happy+stretch, b:flat+phone, boss:flat | #alarm:.4
.@race cu a crash | a:evil+rub | #whistle ; #riser
2 cu boss crash | boss:rage+megaphone | #horn
3 wide crash | a:focus+run+run>-2.2/-2.6/200~1.0, b:shock, boss:happy | #whoosh ; #alarm:.4
4 cu a crash | a:at>-.7/.4/20+proud+hips | #ding
5 cu a push | a:focus+stretch+hold=fl | #tick
.@stairs wide crash | a:closed+sleepdesk, b:sus+look>a | #snore
6 cu b crash | b:smug+pointcam | #door
7 cu a crash | a:rage+bothup | #boom
8 cu b push | b:flat+shrug | #badum
9 cam pk crash | a:at>pa+star+cheer, b:at>pb+smug+cross, boss:at>po+happy+hold=sw | !rc ; #cheer ; #ding
10 cu boss crash | boss:rage+megaphone | #whistle
11 cam pk crash | a:tired+droop, b:tired+droop, boss:star+cheer | !rc ; #count
.@taken cam pk push | a:shock, b:cringe+facepalm, boss:proud+hips | #drill:.0 ; #crash:.5
12 cu a crash | a:worry+pointup | #tick
13 cam ts crash | - | #fire ; #alarm:.5
.@since cam ts push | - | #badum
14 cu boss crash | boss:shock+megaphone | #horn ; #siren:.4
15 cam pk crash | a:star+cheer, b:laugh+cheer, boss:proud+bothup | !rc ; conf ; #fanfare
16 cam pk push | a:proud+thumbs, b:happy+thumbs, boss:happy | #ding
`.replace('#drill:.0 ; ', ''),
};
wear(D7, { 706: { a: { torso: [() => fband('IMC', { h: .24 })] } } });
export default D7;
