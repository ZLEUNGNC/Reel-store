import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const max0 = x => Math.max(0, x);
// a pull-up banner with a firm's name in plain letters
const popup = (tx, bg, c, x, z, ry = 0, sub = 'HIRING', font = 'InterX') => G(R(.95, .06, .3, '#5a5f6e', 0, 0, 0, .02), R(.9, 2.1, .03, bg, 0, .05, 0, .01), texq(.8, 1.9, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); block(g, tx, w * .04, h * .08, w * .92, h * .24, { font, c }); g.fillStyle = c; g.fillRect(w * .1, h * .36, w * .8, h * .008); block(g, sub, w * .08, h * .42, w * .84, h * .3, { font: 'InterB', c }); U.logo(g, w * .5, h * .9, w * .13, { al: 'center', c1: c, c2: c, m: c }); }, 0, 1.1, .02, 0, { res: 420 })).at(x, 0, z).ry(ry);
const bln = (x, y, z, c, r = .2) => G(S(r, c, 0, 0, 0, 2).sc(1, 1.15, 1), C(.02, .035, .04, c, 0, -r * 1.2, 0, 6), rod([0, -r * 1.2, 0], [.03, -r * 1.2 - .7, 0], .004, '#fff')).at(x, y, z);
const D5 = {};
const party = (s, x, { f, w, w2, sk = '#f4ead8', cs = ['#ffd23f', '#ff8fc0', '#5fb0ff'], bun = ['#2f5bff', '#ffffff', '#ffd23f'], d = 7, wd = 9, n = 10, seed = 1, logo = [.2, 3.5] } = {}) => { const bl = N(n, i => bln(x - 2.7 + (i * 1.37 * seed % 5.4), 3.15 + (i % 3) * .27, -1.7 - (i % 3) * .5, cs[i % cs.length])); s.add(PR.room(wd, d, 4.3, { f, w1: w, w2, skirt: sk }).at(x, 0, 0), bunting(x - 3, x + 3, 4.05, -d / 2 + .55, bun), stkLogo(1.25, x + logo[0], logo[1], -d / 2 + .1, 0, { bg: '#2f5bff', glow: 1 }), ...bl); return t => bl.forEach((m, i) => m.rotation.z = .07 * sin(t * 1.5 + i)); };
const room2 = (s, x, f, w, { w2, sk = '#ffffff', d = 6, wd = 7, logo = [1.4, 3.2], h = 4.2 } = {}) => s.add(PR.room(wd, d, h, { f, w1: w, w2, skirt: sk }).at(x, 0, 0), stkLogo(1.05, x + logo[0], logo[1], -d / 2 + .1, 0, { bg: '#2f5bff', glow: 1 }));
const c0 = (s, n) => s.ctl(s.now || 0).on(n);
const clip = (s) => s.prop('clp', G(R(.36, .48, .02, '#6b4426', 0, -.24, 0, .02), R(.31, .42, .01, '#ffffff', 0, -.23, .012, .004), B(.14, .04, .03, '#c9ccd4', 0, .22, .01)), [0, .06, .1, -.3, 0, 0]).at(0, -6, 0);
D5['501'] = {
  mood: 'day', title: 'HE CAME TO THE\n*WEDDING TO HIRE*', end: { mode: 'cv', who: 'ray,bride', arm: ['write', 'headhold'] }, stk: { from: 41, to: 88 }, music: 'waltz*1.05',
  cast: { ray: ['s2 h:slick/brown t:suit/royal/white/orange l:royal lan:orange/HIRING f:black g', .75, .7, -25, { to: 'cam' }], bride: ['s4 h:bun/black t:dress/white l:white lash ear:gold f:white', -.62, .2, 25, { to: 'cam' }], vicar: ['s1 h:side/white t:robe/char/white l:char g f:black', 0, -1.1, 0, { to: 'cam' }], mum: ['s4 h:curly/grey t:suit/lilac/white l:lilac lash hat:cap/lilac f:purple'.replace('hat:cap/lilac ', ''), 9, .5, 20, { to: 'cam' }] },
  set(s) {
    const roses = N(26, i => { const a = i / 25 * PI; return S(.12, ['#ff8fb0', '#ffffff', '#ffd0dc'][i % 3], cos(a) * 1.35, 1.5 + sin(a) * 1.6, -2.0, 1); }); s.add(PR.floor(16, 12, '#8fc87a'), B(1.7, .014, 9, '#ffffff', 0, .003, 1.5), rod([-1.35, 0, -2], [-1.35, 1.6, -2], .05, '#ffffff'), rod([1.35, 0, -2], [1.35, 1.6, -2], .05, '#ffffff'), ...roses, PR.tree(-3.2, -3.4, { h: 2.8 }), PR.tree(3.3, -3.6, { h: 2.6 }), stkLogo(1.1, 0, 2.55, -2.05, 0, { bg: '#2f5bff', glow: 1 }), hill(-3, -12, 6, '#7ab86a'), hill(4, -13, 7, '#6aa85a')); const gst = N(8, i => { const x = (i % 2 ? 1 : -1) * (1.35 + (i / 4 | 0) * .7), z = -.9 - (i % 4 / 2 | 0) * .8; return s.extra(randSpec(rng('wd' + i)), x, z, i % 2 ? -30 : 30, { act: ['clap', '', 'phone', ''][i % 4] }); }); const grm = s.extra('s1 h:crop/brown t:suit/char/white/white l:char f:black', -1.15, -.35, 25, {});
    clip(s); const bq = () => G(...N(7, i => S(.06, ['#ff8fb0', '#ffffff', '#ffd23f'][i % 3], cos(i * .9) * .08, .12 + (i % 2) * .04, sin(i * .9) * .08, 1)), C(.03, .02, .16, '#4a9a4a', 0, -.05, 0, 8)); s.prop('boq', bq(), [0, .05, .06, 0, 0, 0]).at(0, -6, 0); const fly = bq(); s.add(fly); const pl = s.prop('pln', G(R(1.5, 1.6, .05, '#fffdf4', 0, -.8, 0, .02), texq(1.4, 1.5, (g, w, h) => { block(g, c0(s, 'pl2') ? 'SECOND ROUND' : 'TABLE PLAN', w * .05, h * .04, w * .9, h * .13, { font: 'InterX', c: '#2f5bff' });[['Auntie Jo', '✓'], ['Best man', '?'], ['The DJ', '✓'], ['Groom', 'MAYBE'], ['Vicar', '✓']].forEach((q, i) => { block(g, q[0], w * .06, h * (.23 + i * .14), w * .56, h * .1, { font: 'InterB', c: '#1b1626', al: 'left' }); if (c0(s, 'pl2')) block(g, q[1] === '✓' ? 'YES' : q[1], w * .64, h * (.23 + i * .14), w * .32, h * .1, { font: 'InterX', c: q[1] === '✓' ? '#1f9d55' : '#e0383e' }); }); }, 0, 0, .03, 0, { dyn: 1, res: 420 }), rod([-.6, -.8, -.03], [-.7, -1.75, -.2], .03, '#8a5a34'), rod([.6, -.8, -.03], [.7, -1.75, -.2], .03, '#8a5a34'))).at(20, 1.75, 0); s.add(pl, PR.floor(9, 7, '#8fc87a').at(20, 0, 0), PR.wall(9, 5, '#ffe0e8', 20, -1.6), stkLogo(.9, 20, 3.1, -1.5, 0, { bg: '#2f5bff' }));
    s.add(PR.room(6, 5, 4, { f: '#a5744a', w1: '#c8d8f0', skirt: '#ffffff' }).at(40, 0, 0), stkLogo(1.0, 41.4, 3.2, -2.4, 0, { bg: '#2f5bff' }), PR.phone('chat', 39.2, 1.5, .1, { h: .01 })); const em = s.prop('eml', G(R(1.5, 1.0, .04, '#ffffff', 0, -.5, 0, .04), texq(1.4, .9, (g, w, h) => { g.fillStyle = '#2f5bff'; g.fillRect(0, 0, w, h * .24); block(g, 'YOUR WEDDING', w * .05, h * .05, w * .9, h * .15, { font: 'InterX', c: '#fff' }); block(g, 'Unfortunately,', w * .06, h * .34, w * .88, h * .2, { font: 'InterX', c: '#e0383e' }); block(g, 'you are not the bride.', w * .06, h * .62, w * .88, h * .18, { font: 'InterB', c: '#1b1626' }); }, 0, 0, .024, 0, { res: 420 }))).at(40, 2.65, -.6); s.add(em); s.mark('bm', 40, .3, 0); s.mark('ha', -.62, .4, 25);
    s.cam('pln', [20, 1.75, 4.3], [20, 1.6, 0], 42); s.cam('eml', [40, 1.95, 4.6], [40, 1.85, 0], 44); s.cam('arc', [0, 1.75, 5.4], [0, 1.7, -1], 42); s.cams.wide = { eye: [0, 1.85, 5.8], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; const q = c.cue('thr'); fly.visible = q >= 0 && q < .85; const k = cl(q / .85); fly.position.set(lerp(-.5, .75, k), 1.6 + 1.5 * sin(k * PI), lerp(.3, .8, k)); fly.rotation.z = q * 7; gst.forEach((e, i) => { e.position.y = q >= .1 && q < 1.2 ? .28 * abs(sin((q + i * .1) * 6)) : 0; }); };
  }, hold0: { ray: 'clp' },
  shots: `
1 wide push | ray:smile+write+hold=clp, bride:happy+wave, vicar:smile | #bell
.@He's cu ray crash | ray:proud+hug+hold=clp | #sting
2 cu ray crash | ray:smile+write+hold=clp | #tick
3 cu bride crash | bride:sus+shrug | #badum
4 cu ray crash | ray:flat+pinch | #scratch
5 cam pln crash | - | #paper
.@It's cam pln crash | - | !pl2 ; #stamp ; #ding
6 cu vicar crash | vicar:flat+present | #church:.5
7 cu ray crash | ray:sus+pointup+drop | #sting ; #boom@gap
8 cu bride crash | bride:flat+cross | #scratch
9 cu ray crash | ray:smile+write+hold=clp | #scrib
10 wide crash | ray:focus+stop2, bride:sus | #clock ; #ding@ninety
11 cu ray crash | ray:flat+cross | #gavel
12 cu bride crash | bride:cringe+facepalm | #badum
13 wide crash | bride:happy+bothup, ray:rest+look>left | !thr ; #whoosh ; #cheer:.4
.@Ray cu ray crash | ray:wow+show+hold=boq | #ding ; #sting
14 cu ray crash | ray:smug+show+hold=boq | #tick
15 cu mum crash | bride:at>9/-9, mum:at>ha+rage+pointcam | #boom
16 cam eml crash | bride:at>bm+sus+call, ray:at>9/-9, mum:at>9/-9 | #clock ; #msg@email
.@Unfortunately cam eml crash | bride:shock+headhold | #boom ; #wah
17 wide push | ray:at>.75/.7/-25+smile+thumbs, bride:at>-.62/.2/25+cross+flat | #ding
`,
};
D5['502'] = {
  mood: 'nightin', title: 'HE BROUGHT A\n*SCORECARD TO DINNER*', end: { mode: 'hire', who: 'dan,zoe', arm: ['droop', 'write'] }, stk: { q: 'Any questions for us?' }, music: 'bossa',
  cast: { dan: ['s1 h:parted/black t:shirt/white/navy l:navy f:black lan:navy/HIRING g', .72, .05, -32, { to: 'zoe', seat: .48, base: 'sit' }], zoe: ['s4 h:long/ginger t:dress/green l:green lash ear:gold f:brown', -.72, .05, 32, { to: 'dan', seat: .48, base: 'sit' }], waiter: ['s1 h:slick/black t:vest/black/white l:black mo:black f:black', 9, -.6, 0, { to: 'cam' }] },
  set(s) {
    room2(s, 0, '#6a3a2a', '#c85a3a', { logo: [-1.6, 3.5], sk: '#f4ead8' }); s.add(sign('PIZZA PALACE', 1.7, .36, { bg: '#1f7a45', c: '#fff', font: 'Anton' }, .5, 3.1, -2.88), PR.table(1.0, 1.0, .76, '#ffffff', { r: 1, x: 0, z: .2 }), candle(.2).at(0, .78, .0), PR.chair(-.72, 0, { c: '#4a2a1a' }), PR.chair(.72, 0, { c: '#4a2a1a' }), ...[-1.8, 0, 1.8].map(x => PR.pend(x, 4.1, -.9, { c: '#1f7a45', len: .9 })), bunting(-3, 3, 3.95, -2.6, ['#1f7a45', '#ffffff', '#e0383e'])); const tb = [[-1.75, -1.7, 6], [1.75, -1.7, 9]].map(([x, z, n]) => { s.add(PR.table(.7, .7, .74, '#ffffff', { r: 1, x, z }), sign(String(n), .2, .2, { bg: '#1b1626', c: '#ffd23f', font: 'InterX', d: .01 }, x, .95, z + .1)); return n; }); const w1 = s.extra('s2 h:bob/black t:dress/pink l:pink lash lan:navy/6', -1.75, -2.15, 0, { sit: .48 }), w2 = s.extra('s6 h:curly/brown t:shirt/yellow l:navy lash lan:navy/9', 1.75, -2.15, 0, { sit: .48 }); s.add(PR.pizza(.27).at(.0, .775, .42));
    const card = (n, a) => G(R(.62, .84, .02, '#fffdf4', 0, -.42, 0, .02), texq(.56, .78, (g, w, h) => { block(g, n, w * .04, h * .04, w * .92, h * .13, { font: 'InterX', c: '#2f5bff' }); a.forEach((q, i) => { block(g, q[0], w * .05, h * (.25 + i * .18), w * .6, h * .11, { font: 'InterB', c: '#1b1626', al: 'left' }); block(g, q[1], w * .66, h * (.25 + i * .18), w * .3, h * .11, { font: 'InterX', c: '#1f9d55' }); }); }, 0, 0, .014, 0, { cut: true })); s.prop('scd', card('ZOE', [['Smile', '4/5'], ['Sharing', '2/5'], ['Goat', '5/5']]), [0, .1, .1, 0, 0, 0]).at(0, -6, 0); s.prop('sc2', card('DAN', [['Listening', '?'], ['Fun', '?'], ['Water', '0/5']]), [0, .1, .1, 0, 0, 0]).at(0, -6, 0); const gw = s.prop('gtw', G(R(1.2, .8, .04, '#fffdf4', 0, -.4, 0, .02), texq(1.1, .7, (g, w, h) => block(g, 'GOAT', w * .05, h * .15, w * .9, h * .7, { font: 'InterX', c: '#1b1626' }), 0, 0, .024, 0, { cut: true }))).at(20, 1.6, 0); s.add(gw, PR.wall(6, 5, '#c85a3a', 20, -1), stkLogo(.9, 20, 2.55, -.9, 0, { bg: '#2f5bff' })); const gls = G(C(.05, .04, .16, '#cfe6ff@.6', 0, 0, 0, 12)).at(.28, .775, .5); s.add(gls); const pud = D(.3, '#8fd0ff@.7', .38, .772, .52, 22).rx(-PI / 2); s.add(pud); s.mark('wt', 0, -.75, 0);
    s.cam('tbs', [0, 1.9, 3.6], [0, 1.35, -1.8], 46); s.cam('gt', [20, 1.65, 3.0], [20, 1.6, 0], 42); s.cams.wide = { eye: [0, 1.75, 5.0], look: [0, 1.4, 0], fov: 42 };
    return (t, c) => { s.now = t; const q = c.cue('spl'); gls.rotation.z = q >= 0 ? -PI / 2 * cl(q / .15) : 0; pud.visible = q > .1; pud.scale.setScalar(.2 + eo(cl(q / .5))); };
  },
  shots: `
1 wide push | dan:proud+deskfold, zoe:smile | #harp:.5
.@And cu dan crash | dan:happy+fingers | #ding
2 cu dan crash | dan:smile+present | #tick
3 cu zoe crash | zoe:sus+shrug | #badum
4 cu dan crash | dan:focus+write+hold=scd | #scrib
5 cu zoe crash | zoe:shock+point | #sting
6 cu dan crash | dan:smile+heart+drop | #tick
7 cu zoe crash | zoe:rage+hips | #boom
8 cam tbs crash | - | #sting ; #ding@table ; #ding@nine
.@They've cam tbs crash | - | #badum@lanyards
9 cu waiter crash | waiter:at>wt+smile+give | #tick
10 cu dan crash | waiter:at>9/-9, dan:flat+stop | #scratch
11 cu zoe crash | zoe:laugh+present | #goat ; #splash@canoe
.@He cu dan crash | dan:flat+write+hold=scd | #scrib
12 cu zoe crash | zoe:sus+pointcam | #tick
13 cam gt crash | - | #stamp ; #goat
14 wide crash | zoe:evil+reach, dan:shock+drop | #whoosh
.@turns cu zoe crash | zoe:smug+show+hold=sc2 | #paper ; #sting
15 cu zoe crash | zoe:smug+write+hold=sc2 | #tick
16 cu dan crash | dan:wow+heart | #heart
17 wide crash | dan:blush+headhold, zoe:laugh+drop | #squeak ; !spl@knocked ; #splash@knocked
18 wide push | dan:love+chin, zoe:happy+heart | #harp
`,
};
D5['503'] = {
  mood: 'day', title: 'HE TRIED TO HIRE\n*THE PENGUINS*', end: { mode: 'cv', who: 'gus,kid', arm: ['give', 'cheer'] }, stk: { from: 30, to: 90 }, music: 'march*1.05',
  cast: { gus: ['s2 h:side/ginger t:suit/tan/white/green l:tan f:brown lan:green/HIRING g', .7, .7, -20, { to: 'cam' }], keeper: ['s4 h:pony/brown t:shirt/green/white l:olive lash hat:bucket/olive f:brown', 60.9, .6, -25, { to: 'gus' }], kid: ['s5 h:puffs/black t:tee/orange l:sky f:white b:.62'.replace('h:puffs/black', 'h:pigtails/black'), 81.1, 1.0, -150, { to: 'cam' }] },
  set(s) {
    const pen = (x, c, nm, wall = '#8a9a7a') => s.add(PR.floor(9, 8, c).at(x, 0, 0), PR.wall(9, 5, wall, x, -2.4), sign(nm, 1.2, .28, { bg: '#6b4426', c: '#ffe9b0', font: 'Anton' }, x - 1.2, 3.0, -2.3), stkLogo(.95, x + 1.0, 3.05, -2.3, 0, { bg: '#2f5bff' })); pen(0, '#d8b878', 'LIONS', '#b08a5a'); pen(20, '#5a9a5a', 'PARROTS', '#3f7a4a'); pen(40, '#6aaa5a', 'SLOTHS', '#4a7a3a'); pen(60, '#c8b070', 'GIRAFFES', '#8fb8d8'); pen(80, '#d8ecf8', 'PENGUINS', '#5a9ac8');
    const lion = G(R(.62, .5, 1.1, '#e0a040', 0, .12, 0, .16), G(S(.44, '#a5581f', 0, 0, -.06, 1), R(.44, .4, .36, '#e8b050', 0, -.2, .14, .1), R(.22, .14, .12, '#fff0d0', 0, -.16, .34, .04), S(.05, '#3a2418', 0, -.02, .4, 0), ...[-1, 1].flatMap(q => [rod([q * .16, .06, .33], [q * .06, .05, .34], .012, '#3a2418'), S(.09, '#e8b050', q * .3, .34, .02, 1)])).at(0, .62, .6), tube([[0, .4, -.5], [.3, .3, -.7], [.5, .15, -.5]], .04, '#e0a040'), S(.09, '#a5581f', .5, .16, -.48, 1)).at(-.35, 0, -.9); lion.rotation.y = .25; s.add(lion); const zz = N(3, i => { const g = texq(.3, .3, (q, w, h) => block(q, 'Z', 0, 0, w, h, { font: 'Anton', c: '#ffffff' }), 0, 0, 0, 0, { cut: true }); s.add(g); return g; });
    const par = G(R(.22, .34, .22, '#e0383e', 0, 0, 0, .08), R(.24, .24, .24, '#e0383e', 0, .3, .02, .08), C(0, .07, .14, '#ffd98a', 0, .36, .18, 6).rx(PI / 2 + .5), ...[-1, 1].flatMap(q => [S(.05, '#ffffff', q * .09, .44, .11, 1), S(.024, '#1b1626', q * .1, .44, .155, 0), R(.05, .3, .16, '#2f5bff', q * .13, .02, -.02, .03)]), R(.1, .34, .06, '#ffd23f', 0, -.28, -.1, .02), sign('ME', .14, .08, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .01 }, 0, .14, .125)).at(19.7, 1.75, -.4); s.add(par, rod([18.7, 1.7, -.4], [20.7, 1.7, -.4], .05, '#6b4426'), rod([18.9, 0, -.45], [18.9, 1.7, -.42], .05, '#6b4426'));
    const slo = G(R(.36, .36, .5, '#a58a6a', 0, 0, 0, .12), G(R(.34, .32, .28, '#c8b090', 0, 0, 0, .1), R(.26, .18, .04, '#f0e0c0', 0, .06, .14, .02), S(.035, '#3a2418', 0, .12, .17, 0), ...[-1, 1].map(q => rod([q * .11, .19, .165], [q * .05, .18, .165], .014, '#3a2418'))).at(0, -.08, .34), ...[-1, 1].flatMap(q => [rod([q * .14, .3, .14], [q * .1, .78, .14], .05, '#8a7050'), rod([q * .14, .3, -.18], [q * .1, .78, -.18], .05, '#8a7050')])).at(39.8, 1.5, -.5); s.add(slo, rod([38.4, 2.3, -.5], [41.4, 2.3, -.5], .08, '#6b4426'), sign('QUESTION 1 OF 1', 1.2, .22, { bg: '#ffffff', c: '#1b1626', font: 'InterX' }, 39.8, 1.05, -.3));
    const gir = G(R(.7, .8, 1.2, '#f0c050', 0, 1.0, 0, .1), R(.34, 2.3, .34, '#f0c050', 0, 1.5, .42, .08).rx(.14), G(R(.38, .34, .58, '#f0c050', 0, 0, 0, .08), ...[-1, 1].flatMap(q => [S(.06, '#ffffff', q * .19, .2, .08, 1), S(.03, '#1b1626', q * .235, .2, .1, 0), rod([q * .1, .34, -.1], [q * .1, .52, -.1], .025, '#8a5a34'), S(.045, '#8a5a34', q * .1, .54, -.1, 0)])).at(0, 3.7, .84), ...[-.24, .24].flatMap(x => [-.4, .4].map(z => R(.16, 1.1, .16, '#f0c050', x, 0, z, .03))), ...N(12, i => R(.16, .16, .02, '#c07a2a', (i % 4 - 1.5) * .18, 1.1 + (i / 4 | 0) * .24, .61, .02)), ...N(11, i => T(.24, .02, ['#1f9d55', '#ffffff'][i % 2], 0, 1.75 + i * .17, .5 + i * .024, 16).rx(PI / 2)), sign('HIRED?', .34, .2, { bg: '#fff', c: '#1f9d55', font: 'InterX', d: .01 }, 0, 1.62, .74)).at(59.5, 0, -.9); gir.rotation.y = .35; s.add(gir);
    const pg = N(12, i => { const p = PR.penguin(i === 7 ? {} : {}); const g = G(p); g.position.set(78.6 + (i % 6) * .56, 0, -.6 - (i / 6 | 0) * .75); g.rotation.y = .1 * (i % 3 - 1); s.add(g); return g; }); const fs = G(S(.09, '#ff8a3a', 0, 0, 0, 1).sc(1.9, 1, .7), poly([[0, 0], [.12, .09], [.12, -.09]], .02, '#ff8a3a', .13, 0, 0)); s.add(fs); s.prop('pcv', held('CV\nSUIT: YES', .34, .42, { font: 'InterX' }), GP).at(0, -6, 0); clip(s);
    for (const [n, x] of [['ma', 0], ['mb', 20], ['mc_', 40], ['md', 60], ['me', 80]]) s.mark(n, x + .85, .75, -20); s.cam('zl', [0, 1.6, 4.6], [0, 1.25, 0], 46); s.cam('zp', [20, 1.8, 4.2], [20.1, 1.75, 0], 44); s.cam('zs', [40, 1.75, 4.4], [40, 1.65, 0], 44); s.cam('zg', [60, 1.2, 6.2], [60, 2.0, 0], 50); s.cam('zn', [80, 1.6, 5.0], [80, 1.1, -.3], 46); s.cams.wide = s.cams.zl;
    return (t, c) => { s.now = t; zz.forEach((m, i) => { const q = (t * .6 + i / 3) % 1; m.position.set(.2 + q * .5, 1.3 + q * 1.0, -.3); m.scale.setScalar(.4 + q); }); lion.scale.y = 1 + .025 * sin(t * 2); par.position.y = 1.75 + .04 * abs(sin(t * 7)); slo.rotation.z = .05 * sin(t * .8); pg.forEach((g, i) => { g.rotation.z = .09 * sin(t * 4 + i * .7); if (i === 7) { const w = c.on('fsh'); g.position.z = lerp(-1.35, .15, eo(cl(c.cue('fsh') / .6))); g.position.x = lerp(79.16, 79.6, eo(cl(c.cue('fsh') / .6))); fs.visible = true; fs.position.set(g.position.x, .98 + .02 * sin(t * 5), g.position.z); } }); };
  }, hold0: { gus: 'clp' },
  shots: `
1 cam zl push | gus:proud+write+hold=clp | #ding
.@It cu gus crash | gus:focus+write+hold=clp | #scrib
2 cam zl crash | gus:sus+write+hold=clp | #growl ; #snore@Slept
3 cu gus crash | gus:flat+shrug+drop | #badum
4 cam zp crash | gus:at>mb+smile+present | #squeak ; #ding
5 cu gus crash | gus:love+thumbs | #squeak
6 cam zs crash | gus:at>mc_+tired+write+hold=clp | #clock ; #snore:.4
7 cam zg crash | gus:at>md+happy+reach, keeper:rage+hips | #whistle
8 cu gus crash | gus:proud+pointup+drop | #tick
9 cu keeper crash | keeper:flat+cross | #badum
10 cam zn crash | gus:at>me+star+bothup, keeper:at>9/-9, kid:at>9/-9 | #march:.3 ; #ding@suits
.@And cu gus crash | gus:shock+show+hold=pcv | #paper ; #sting
11 cu gus crash | gus:spiral+headhold | #scratch
12 cam zn crash | gus:think+chin | #tick ; #boom@suit
13 cu kid crash | kid:at>81.1/1.0/-20+star+pointL | #ding
14 cam zn crash | kid:at>9/-9, gus:wow+point | !fsh ; #splat ; #fanfare
.@I cu gus crash | gus:love+heart | #heart
15 cam zn crash | gus:proud+clap | #cheer:.4 ; #wind@cold
16 cam zn push | gus:happy+thumbs | #ding
`.replace('#growl', '#rumble').replace('#march:.3', '#drum:.4'),
};
D5['504'] = {
  mood: 'night', title: '"TELL ME ABOUT\n*YOUR TENT"*'.replace('"TELL ME ABOUT\n*YOUR TENT"*', 'THE OWL INTERVIEWED\n*THE RECRUITER*'), end: { mode: 'hire', who: 'bev,sam_', arm: ['talk', 'eat'].map((x, i) => i ? 'droop' : 'call') }, stk: { q: 'Who?' }, music: 'folk*.95', look: { key: [.95, .95, 1.2], sky: [.5, .52, .78] },
  cast: { bev: ['s2 h:bob/brown t:puffer/red l:navy g lash f:brown lan:white/BEV', .72, .5, -28, { to: 'sam_' }], sam_: ['s4 h:mop/black t:sweater/teal l:tan f:brown hat:beanie/orange', -.75, .5, 30, { to: 'bev' }], owl: ['s1 h:bald t:sweater/black', 40, -9, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(18, 12, '#3a6a4a'), ...N(9, i => PR.tree(-5 + i * 1.25, -4.2 - (i % 3), { h: 3 + (i % 3) * .6, c: '#24583a' })), ...N(40, i => { const r = rng('sr' + i); return S(.03, '#ffffff!', -8 + r() * 16, 4 + r() * 5, -11, 0); }), S(.8, '#fff6d0!', 3.2, 6.2, -11, 2)); const tent = (x, c) => G(poly([[-1.1, 0], [1.1, 0], [0, 1.5]], 1.9, c, 0, 0, -.2), poly([[-.42, 0], [.42, 0], [0, 1.15]], .02, '#ffe9a0!', 0, 0, .77)).at(x, 0, -2.0); s.add(tent(1.0, '#ff8a3a'), stkLogo(1.1, -1.7, 1.7, -2.2, 0, { bg: '#2f5bff', glow: 1 }), ...[-2.1, -1.3].map(q => rod([q, 0, -2.25], [q, 1.6, -2.25], .035, '#8a5a34'))); const fl = N(3, i => PR.flame(.42 - i * .08).at((i - 1) * .1, .1, .45)); s.add(...fl, ...N(5, i => C(.05, .05, .55, '#6b4426', 0, 0, 0, 8).rx(PI / 2).ry(i * 1.25).at(0, .06, .45)), ...N(9, i => S(.09, '#8a8f9c', cos(i * .7) * .42, .04, .45 + sin(i * .7) * .36, 1))); const six = sign('6/10', .5, .28, { bg: '#ffffff', c: '#e0383e', font: 'Anton' }, 0, 1.1, .5); s.add(six);
    s.prop('mal', G(C(.03, .03, .34, '#8a5a34', 0, -.17, 0, 8), C(.08, .08, .2, '#5a6278', 0, .2, 0, 12).rz(PI / 2).at(.1, .2, 0)), [0, .05, .05, .3, 0, 0]).at(0, -6, 0); s.prop('msh', G(rod([0, -.2, 0], [0, .3, 0], .01, '#8a5a34'), R(.11, .13, .11, '#ff9ab8', 0, .25, 0, .03)), [0, .05, .05, .4, 0, 0]).at(0, -6, 0);
    s.add(PR.floor(9, 7, '#2a4a3a').at(20, 0, 0), poly([[-2.4, 0], [2.4, 0], [0, 3.6]], .05, '#ff9a4a', 20, 0, -1.2), S(.14, '#ffe9a0!', 20, 2.6, -.4, 1), stkLogo(.8, 20, 1.9, -1.1, 0, { bg: '#2f5bff' }), R(1.5, .14, .7, '#2f7f86', 20, 0, .1, .06)); const o = G(R(.5, .62, .42, '#8a5a34', 0, 0, 0, .16), R(.36, .4, .04, '#e8c898', 0, .04, .2, .02), ...[-1, 1].flatMap(q => [S(.15, '#ffffff', q * .13, .52, .16, 2), S(.08, '#1b1626', q * .13, .52, .27, 1), C(0, .07, .14, '#8a5a34', q * .17, .64, 0, 4), R(.08, .4, .3, '#6b4426', q * .27, .08, 0, .04)]), C(0, .05, .12, '#ffb03a', 0, .44, .28, 6).rx(PI / 2 + .6)).at(40, 1.9, 0); s.add(o, rod([38.4, 1.88, 0], [41.8, 1.95, 0], .08, '#4a2f1a'), PR.wall(12, 8, '#1a2448', 40, -3), ...N(16, i => { const r = rng('os' + i); return S(.03, '#fff!', 37.5 + r() * 5, 2 + r() * 2.5, -2.9, 0); }), stkLogo(.9, 40, 3.45, -2.8, 0, { bg: '#2f5bff', glow: 1 })); const eyes = o; s.mark('tn', 20, .15, 0); s.mark('om', 41.1, .75, -25); const hrs = lab(s, c => { const q = c.cue('hrs'); return q < 0 ? '01:00' : ['01:20', '01:50', '02:30', '03:00'][Math.min(3, Math.floor(q * 2.4))]; }, .9, .3, 40, 1.35, .3, 0, { bg: '#1b1626', c: '#ffd23f', font: 'Mono' }); s.add(hrs);
    s.cam('fir', [.2, 1.4, 2.6], [0, .75, .4], 42); s.cam('tnt', [20, 1.5, 4.0], [20, 1.25, 0], 44); s.cam('owl', [40, 2.2, 2.9], [40, 2.2, 0], 40); s.cams.wide = { eye: [0, 1.75, 5.6], look: [0, 1.45, -.3], fov: 42 };
    return (t, c) => { s.now = t; fl.forEach((f, i) => f.scale.y = 1 + .25 * sin(t * 11 + i * 2)); six.visible = c.on('six') && !c.on('nos'); o.rotation.z = .06 * sin(t * 2); o.position.y = 1.95; hrs.visible = c.on('hrs'); const b = s.speaker ? s.speaker(t) : null; };
  },
  shots: `
1 wide push | bev:happy+stretch, sam_:smile | #fire:.4 ; #ding
.@She's#2 cu bev crash | bev:proud+cross | #badum
2 cu sam_ crash | sam_:happy+give | #tick
3 cu bev crash | bev:sus+show+hold=mal | #scratch
4 cam fir crash | bev:rest+drop | !six ; #fire ; #stamp@ten
.@It cu bev crash | bev:flat+fingers | !nos ; #wah@develop
5 cu sam_ crash | sam_:happy+show+hold=msh | #ding
6 cu bev crash | bev:sus+chin | #tick
7 cu sam_ crash | sam_:sus+show+hold=msh | #squeak
8 cu bev crash | bev:flat+no | #wrong
9 cam tnt crash | bev:at>tn+sit=.2+scared+hug, sam_:at>9/-9 | #wind ; #creak@noise
10 cam owl crash | - | #owl ; #sting
11 cu bev crash | bev:proud+fingers | #tick
12 cam owl crash | - | #owl
13 cu bev crash | bev:smile+heart | #ding
14 cam owl crash | - | #owl ; #badum
15 cam owl crash | - | !hrs ; #clock
.@She's cu bev crash | bev:cry+present | #sad:.5 ; #owl@divorce
16 cam tnt crash | bev:wow+stretch | #harp
17 cu bev crash | bev:love+heart | #heart ; #owl
18 wide push | bev:at>.72/.5/-28+stand+smile+thumbs, sam_:at>-.75/.5/30+happy | #ding
`.replace(/\+stretch/g, '+bothup'),
};
D5['505'] = {
  mood: 'day', title: "HE'LL GET BACK TO YOU\n*IN 6 WEEKS*", end: { mode: 'streak', who: 'girl,kev', arm: ['cheer', 'droop'] }, stk: { from: 1, to: 42 }, music: 'surf'.replace('surf', 'house*.95'),
  cast: { kev: ['s4 h:quiff/blond t:tee/red/white l:red lan:white/HELLO g:shades f:tan', .78, -.2, -18, { to: 'cam', y: 0 }], swimmer: ['s2 h:wild/brown t:tee/sky l:navy', -.65, .4, 25, { to: 'cam', y: -.72 }], girl: ['s5 h:bun/black t:dress/yellow l:yellow lash f:pink b:.66', 9, .5, 20, { to: 'cam' }] },
  set(s) {
    const pool = (x) => s.add(PR.floor(10, 3.4, '#e8e0d0').at(x, 0, -2.2), B(10, .06, .2, '#ffffff', x, 0, -.55), B(10, .02, 6, '#4ac0e8@.85', x, -.12, 2.4), B(10, .02, 6, '#2f9ac8', x, -1.0, 2.4)); pool(0); s.add(PR.wall(10, 6, '#8fd8d0', 0, -3.6), stkLogo(1.3, 0, 3.7, -3.5, 0, { bg: '#2f5bff', glow: 1 }), sign('DEPTH: 1 METRE', 1.5, .3, { bg: '#ffffff', c: '#e0383e', font: 'InterX' }, -.9, 2.7, -3.5), G(...[[-.4, -.3], [.4, -.3], [-.4, .3], [.4, .3]].map(([a, b]) => rod([a * 1.2, 0, b * 1.2], [a * .8, 1.6, b * .8], .04, '#ffffff')), B(.9, .06, .7, '#e0383e', 0, 1.6, 0), B(.9, .7, .06, '#e0383e', 0, 1.6, -.35)).at(2.0, 0, -2.4)); const wv = N(9, i => { const m = T(.3, .015, '#ffffff@.7', -.65, -.1, .4, 22).rx(PI / 2); s.add(m); return m; }).slice(0, 4); const spl = N(18, i => { const m = S(.045, '#dff4ff', 0, -6, 0, 0); s.add(m); return m; }); const ring = G(T(.42, .12, '#ff8a3a', 0, 0, 0, 22).rx(PI / 2), ...N(4, i => R(.14, .26, .26, '#ffffff', cos(i * PI / 2) * .42, -.13, sin(i * PI / 2) * .42, .05))); s.add(ring); const fm = s.prop('frm', G(R(1.1, 1.3, .03, '#fffdf4', 0, -.65, 0, .02), texq(1.0, 1.2, (g, w, h) => { block(g, 'RESCUE FORM', w * .04, h * .04, w * .92, h * .13, { font: 'InterX', c: '#e0383e' });['Name', 'Why this pool?', 'Reference 1', 'Reference 2'].forEach((q, i) => { block(g, q, w * .06, h * (.23 + i * .18), w * .88, h * .08, { font: 'InterB', c: '#474d6e', al: 'left' }); g.strokeStyle = '#1b1626'; g.lineWidth = 3; g.strokeRect(w * .06, h * (.32 + i * .18), w * .88, h * .065); }); }, 0, 0, .018, 0, { res: 480 }))).at(20, 1.6, 0); s.add(fm, PR.wall(6, 5, '#4ac0e8', 20, -1), stkLogo(.8, 20, 2.6, -.9, 0, { bg: '#2f5bff' })); s.prop('bdg', G(C(.15, .15, .03, '#ffd23f', 0, 0, 0, 18).rx(PI / 2), texq(.24, .14, (g, w, h) => block(g, 'HERO', 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, 0, .02, 0, { cut: true })), [0, .1, .05, 0, 0, 0]).at(0, -6, 0); s.mark('gr', -.2, -.95, 0);
    s.cam('sw', [-.6, 1.0, 3.4], [-.6, .7, .3], 40); s.cams.wide = { eye: [0, 1.75, 5.4], look: [0, 1.15, -.3], fov: 44 };
    return (t, c) => { s.now = t; const up = c.on('up'), r = s.P.swimmer.root; const k = eo(cl(c.cue('up') / .5)); r.position.y = up ? lerp(-.72, -.4, k) + .0 : -.95 + .16 * sin(t * 7); r.rotation.z = up ? 0 : .12 * sin(t * 9); wv.forEach((m, i) => { const q = (t * .8 + i / 4) % 1; m.scale.setScalar(.6 + q * 2.6); m.material && (m.visible = true); }); spl.forEach((m, i) => { const q = (t * 1.6 + i * .17) % 1; m.visible = !up; const a = i * 1.3; m.position.set(-.65 + cos(a) * q * .7, -.05 + q * 1.3 - q * q * 1.3, .4 + sin(a) * q * .4); }); const f = c.cue('rng'); ring.visible = f >= 0; const q = cl(f / .6); ring.position.set(lerp(.7, -.05, q), lerp(1.3, -.05, q) + .6 * sin(q * PI), lerp(-.2, .75, q)); };
  },
  shots: `
1 wide push | kev:proud+hips, swimmer:happy+bothup | #splash ; #whistle@lifeguard
2 cam sw crash | swimmer:scared+bothup | #splash ; #boom
3 cu kev crash | kev:happy+wave | #ding ; #badum
4 cam sw crash | swimmer:rage+bothup | #splash
5 cu kev crash | kev:smile+present | #tick ; #wah@everyone
6 wide crash | swimmer:scared+bothup, kev:flat+write | #splash ; #boom@metre
7 cu kev crash | kev:sus+chin | #tick
8 cam sw crash | swimmer:rage+bothup | #splash
9 cu kev crash | kev:flat+cross | #scratch
10 wide crash | kev:happy+push, swimmer:shock | !rng ; #whoosh ; #splash
.@There's ins frm crash | - | #paper ; #sting
11 cam sw crash | swimmer:cry+bothup | #splash ; #wrong
12 cu girl crash | kev:at>9/-9, girl:at>gr+flat+chin | #squeak
13 cam sw crash | girl:at>9/-9, swimmer:shock+rest | !up ; #splash ; #badum
14 cu kev crash | kev:at>.78/-.2/-18+flat+stop | #stamp ; #wah
15 wide crash | girl:at>gr+proud+show+hold=bdg, swimmer:sad+droop, kev:smile+clap | #fanfare
.@was cu girl crash | girl:smug+pointup | #ding
16 cu kev crash | kev:star+pray | #heart
17 cu girl crash | girl:flat+shrug | #badum
18 wide push | girl:happy+thumbs, swimmer:cringe+facepalm, kev:happy | #ding
`,
};
const shelfB = (x, z, w, c = '#a5744a') => G(B(w, .06, .5, c, x, .9, z), B(w, .06, .5, c, x, 1.4, z - .1), B(w, .9, .45, shade(c, .8), x, 0, z));
D5['506'] = {
  mood: 'warm', title: '400 APPLIED FOR\n*A SAUSAGE ROLL*', end: { mode: 'streak', who: 'b,pat', arm: ['give', 'write'] }, stk: { from: 1, to: 42 }, music: 'bossa*1.05',
  cast: { pat: ['s1 h:side/ginger t:apron/white/pink l:navy hat:chef lan:royal/HIRING g mo:ginger', .1, -.75, 0, { to: 'cam' }], a: ['s4 h:afro/black t:hoodie/lime l:navy f:white', -.75, .75, 150, { to: 'pat' }], b: ['s2 h:pony/brown t:suit/royal/white l:royal lash f:brown', 9, .75, -150, { to: 'pat' }] },
  set(s) {
    room2(s, 0, '#c89a6a', '#f4c8a0', { logo: [-1.7, 3.5], sk: '#ffffff' }); s.add(R(3.6, 1.0, .7, '#ff9ab0', 0, 0, .05, .05), B(3.7, .06, .8, '#ffffff', 0, 1.0, .05), sign('BAKERY', 1.6, .42, { bg: '#b5523a', c: '#fff', font: 'Anton' }, .5, 3.35, -2.88), shelfB(0, -2.5, 4.2)); const roll = () => G(C(.06, .06, .3, '#d9a055', 0, -.15, 0, 10).rz(PI / 2), C(.045, .045, .33, '#b5654a', 0, -.165, 0, 10).rz(PI / 2)); s.add(...N(30, i => roll().at(-1.65 + (i % 10) * .365, 1.03 + (i > 19 ? .5 : i > 9 ? .1 : 0), -2.45 + (i > 9 && i < 20 ? .1 : 0)))); const tix = lab(s, c => c.on('noon') ? 'SOLD: 0' : 'APPLICANTS: 400', 1.6, .36, .3, 2.85, -2.85, 0, { bg: '#1b1626', c: '#ffd23f' }); s.add(tix); s.prop('sr', G(roll().sc(1.2)), [0, .05, .07, 0, 0, 0]).at(0, -6, 0); s.prop('tik', held('No.\n387', .26, .32, { bg: '#ffd23f', font: 'InterX' }), GP).at(0, -6, 0); clip(s);
    s.add(PR.room(9, 7, 4.2, { f: '#b8a890', w1: '#c8d8b0', skirt: '#ffffff' }).at(20, 0, 0), sign('ASSESSMENT CENTRE', 2.2, .34, { bg: '#2f5bff', c: '#fff', font: 'InterX' }, 20, 2.9, -3.38), stkLogo(1.0, 20, 3.4, -3.38, 0, { bg: '#2f5bff' }), PR.table(2.6, .9, .76, '#8a5a34', { x: 20, z: 0 })); s.add(...N(9, i => C(.05, .05, .95, '#d9a055', 0, -.47, 0, 10).rz(i % 3 ? (i % 2 ? .7 : -.7) : PI / 2).at(19.0 + (i % 5) * .5, 1.05 + (i > 4 ? .3 : 0), .05 + (i % 2) * .1))); N(4, i => s.extra(randSpec(rng('bk' + i)), 18.7 + i * .85, -.95, 0, { act: ['chin', 'talk', 'write', 'gasp'][i] === 'chin' ? '' : 'talk' }));
    s.add(PR.floor(18, 10, '#9aa0ae').at(40, 0, 0), PR.wall(12, 6, '#d88a6a', 40, -2.6), PR.win(41.8, 2.0, -2.5, 0, { w: 1.3, h: 1.4 }), PR.door(39.6, 0, -2.5, 0, { c: '#ff9ab0' }), stall ? sign('BAKERY', 1.6, .4, { bg: '#b5523a', c: '#fff', font: 'Anton' }, 40, 3.1, -2.5) : G(), stkLogo(1.0, 40, 3.7, -2.5, 0, { bg: '#2f5bff' }), G(poly([[-.7, 0], [.7, 0], [0, 1.0]], 1.1, '#5fb0ff')).at(41.9, 0, -.7)); N(9, i => s.extra(randSpec(rng('bq' + i)), 38.2 + i * .5, -.3 + sin(i * .9) * .7, 60, { act: ['phone', '', 'talk'][i % 3] })); s.mark('ca', -.75, .75, 150); s.mark('cb', .85, .75, -150);
    s.cam('ass', [20, 1.8, 4.8], [20, 1.4, 0], 46); s.cam('str', [40, 1.75, 5.6], [40, 1.4, 0], 48); s.cam('shf', [.2, 1.9, .4], [0, 1.35, -2.5], 46); s.cams.wide = { eye: [0, 1.95, 4.8], look: [0, 1.5, -.4], fov: 46 };
    return (t, c) => { s.now = t; };
  }, hold0: { pat: 'clp' },
  shots: `
1 wide push | pat:smile+write+hold=clp, a:happy | #bell
.@So cu pat crash | pat:proud+hips | #ding
2 cu a crash | a:happy+pointup | #tick
3 cu pat crash | pat:sus+write+hold=clp | #sting ; #count@hundred
4 cam shf crash | - | #ding ; #badum@shelf
5 cu pat crash | pat:smile+chin | #tick
6 cu a crash | a:flat+shrug | #badum
7 cu a crash | a:sad+show+hold=tik | #paper
.@There's cam ass crash | a:at>9/-9 | #gavel ; #paper
8 cu b crash | b:at>cb+sus+shrug | #tick
9 cu pat crash | pat:proud+present | #crash ; #badum
10 wide crash | pat:sweat+headhold, b:at>9/-9, a:at>9/-9 | #clock ; #wrong@nothing
.@queue cam str crash | - | #crowd ; #horn@tent
11 wide crash | b:at>cb+focus, pat:nerv | #bell ; #tick
.@She#2 cu b crash | b:sus+look>pat | #tick@Pat
12 cu b crash | b:focus+fingers | #count
.@I'll cu b crash | b:smile+give | #cash@twelve
13 cu pat crash | pat:shock+gasp | #cash ; #ding
14 wide crash | b:proud+dust, pat:love+give+hold=sr | #fanfare
15 cu a crash | b:at>9/-9, a:at>ca+sad+pray | #heart
16 cu pat crash | pat:flat+write+hold=clp | #stamp ; #wah
17 wide push | pat:smile+thumbs, a:sad+droop | #ding
`,
};
D5['507'] = {
  mood: 'day', title: "HE'S NOT LIFTING.\n*HE'S SCREENING.*", end: { mode: 'streak', who: 'b,tone', arm: ['cheer', 'write'] }, stk: { from: 1, to: 84 }, music: 'techno*.95',
  cast: { tone: ['s2 h:slick/black t:vest/navy/white l:navy lan:orange/HIRING f:white b:1.1', .72, .55, -28, { to: 'cam' }], a: ['s1 h:curly/ginger t:tee/red l:black f:white', -.75, .45, 30, { to: 'tone' }], b: ['s5 h:braids/black t:tee/lime l:purple f:white lash', 9, .4, 30, { to: 'tone' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#3a3f4e'), PR.wall(12, 5, '#ffb03a', 0, -3.0, 0, { skirt: '#23252f' }), stkLogo(1.4, -1.0, 3.8, -2.9, 0, { bg: '#2f5bff', glow: 1 }), sign('NO CV, NO GAINS', 2.0, .42, { bg: '#1b1626', c: '#ffd23f', font: 'Anton' }, 1.0, 3.2, -2.9)); const bar = (w = 1.7, n = 2) => G(C(.022, .022, w, '#c9ccd4', 0, -w / 2, 0, 10).rz(PI / 2), ...[-1, 1].flatMap(q => N(n, i => C(.24 - i * .04, .24 - i * .04, .07, ['#e0383e', '#2f5bff', '#1f9d55'][i % 3], q * (w / 2 - .1 - i * .09), 0, 0, 20).rz(PI / 2).at(0, 0, 0)))); s.add(G(R(.5, .12, 1.4, '#23252f', 0, .42, 0, .04), ...[-.5, .5].map(z => B(.4, .42, .08, '#8a93a3', 0, 0, z)), ...[-.42, .42].map(x => rod([x, 0, -.55], [x, 1.1, -.55], .035, '#8a93a3'))).at(-1.6, 0, -1.6), bar().at(-1.6, 1.1, -2.15), G(...N(3, r => B(1.7, .06, .4, '#8a93a3', 0, .3 + r * .42, 0)), ...N(12, i => PR.dbell(.32, ['#e0383e', '#2f5bff', '#1f9d55', '#ffd23f'][i % 4]).at(-.6 + (i % 4) * .4, .45 + (i / 4 | 0) * .42, 0))).at(1.7, 0, -2.4)); const mt = R(.7, .03, 1.5, '#8a5ad0', 9, 0, .5, .01); s.add(mt);
    s.add(PR.floor(9, 8, '#3a3f4e').at(20, 0, 0), PR.wall(9, 5, '#5ac0b8', 20, -2.2), stkLogo(1.1, 20, 3.4, -2.1, 0, { bg: '#2f5bff' }), G(R(.9, .22, 1.9, '#23252f', 0, 0, 0, .04), ...[-.42, .42].map(x => rod([x, .2, -.8], [x, 1.25, -.95], .04, '#8a93a3')), R(1.0, .5, .1, '#15161d', 0, 1.2, -.95, .04)).at(20, 0, -.6)); const scr = lab(s, c => 'HERE', .8, .34, 20, 1.46, -1.47, 0, { bg: '#0c1a14', c: '#4be08a', font: 'Mono' }); s.add(scr); const nb = s.prop('nbk', G(R(1.7, 1.5, .06, '#fffdf4', 0, -.75, 0, .03), texq(1.6, 1.4, (g, w, h) => { [['WEEK 1', 'bar: no'], ['WEEK 4', 'bar: yes'], ['WEEK 8', 'bar + 20'], ['WEEK 12', 'bar + Gary']].forEach((q, i) => { block(g, q[0], w * .05, h * (.06 + i * .23), w * .42, h * .15, { font: 'InterX', c: '#2f5bff', al: 'left' }); block(g, q[1], w * .5, h * (.06 + i * .23), w * .46, h * .15, { font: 'InterB', c: i === 3 ? '#1f9d55' : '#1b1626', al: 'left' }); }); }, 0, 0, .035, 0, { res: 420 }))).at(40, 1.75, 0); s.add(nb, PR.wall(7, 6, '#ffb03a', 40, -1), stkLogo(.9, 40, 2.95, -.9, 0, { bg: '#2f5bff' })); s.prop('nb2', G(R(.3, .4, .03, '#2f5bff', 0, -.2, 0, .01), R(.27, .37, .02, '#ffffff', 0, -.19, .012, .004)), [0, .06, .08, -.3, 0, 0]).at(0, -6, 0); clip(s); s.prop('mtx', G(C(.13, .13, .7, '#8a5ad0', 0, -.35, 0, 16).rz(PI / 2)), [0, .02, .1, 0, 0, 0]).at(0, -6, 0);
    const bb = bar(1.7, 3); s.add(bb); s.mark('ha', -.75, .45, 30); s.mark('md', -.1, .1, 0); s.cam('trd', [20, 1.8, 3.8], [20, 1.2, -.6], 42); s.cam('nb', [40, 1.6, 4.1], [40, 1.32, 0], 42); s.cam('lft', [0, 1.6, 5.2], [0, 1.75, 0], 46); s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { s.now = t; const L = c.on('lif') && !c.on('put'); const k = eo(cl(c.cue('lif') / .6)); bb.visible = L; bb.position.set(-.1, lerp(1.0, 2.22, k) + .02 * sin(t * 9), .22); const r = s.P.a.root; if (L) { r.position.set(-.1, lerp(1.0, 2.3, k) + .02 * sin(t * 9), .1); r.rotation.y = PI / 2; r.scale.setScalar(1); } else r.scale.setScalar(1); };
  }, hold0: { tone: 'clp' },
  shots: `
1 wide push | tone:sus+write+hold=clp, a:tired | #clank
.@You cu tone crash | tone:focus+write+hold=clp | #scrib ; #sting@screening
2 cu tone crash | tone:smile+pinch+drop | #tick
3 cu a crash | a:nerv+fingers | #tick
4 cu tone crash | tone:flat+stop | #wrong
5 cu a crash | a:sad+shrug | #heart
6 cu tone crash | tone:proud+present | #badum ; #boom
7 cam trd crash | - | #level ; #beep@here
8 cu b crash | a:at>9/-9, b:at>ha+smile+show+hold=mtx | #ding
9 cu tone crash | tone:flat+cross | #count ; #scratch
10 wide crash | b:at>-.75/-.2/20+focus+write+hold=nb2, tone:sus+look>b | #tick
.@But cu b crash | b:focus+write+hold=nb2 | #scrib ; #ding@down
11 cu tone crash | tone:sus+point | #tick
12 cu b crash | b:proud+show+hold=nb2 | #paper
.@And cam nb crash | - | #ding
13 cam nb crash | - | #count
.@Now cam lft crash | b:at>md+rage+bothup+drop, a:at>9/-9 | #riser
.@and cam lft crash | b:proud+bothup, a:shock | !lif ; #fanfare ; #boom@Gary
14 cu a crash | a:scared+rest | #squeak ; #badum
15 cu tone crash | a:at>9/-9, tone:love+pray | !put ; #heart ; #thud
16 wide push | b:at>ha+happy+thumbs, tone:star+clap | #ding
`.replace('#clank', '#clack'),
};
D5['508'] = {
  mood: 'dusk', title: 'HE ONLY PICKS UP\n*STRONG CANDIDATES*', end: { mode: 'hire', who: 'b,len', arm: ['pointcam', 'chin'] }, stk: { q: 'Talk me through your journey.' }, music: 'lofi*1.15', look: { key: [1.15, 1.0, .95], sky: [.62, .56, .68] },
  cast: { len: ['s1 h:flat/grey t:sweater/char/white l:navy lan:orange/HIRING mo:grey hat:cap/char'.replace(' hat:cap/char', ''), .42, .35, 0, { to: 'cam', seat: .5, base: 'sit' }], a: ['s4 h:mop/black t:puffer/orange l:navy', -.5, -.75, 0, { to: 'len', seat: .5, base: 'sit' }], b: ['s2 h:bob/ginger t:suit/teal/white l:teal lash', 9, -.75, 0, { to: 'len', seat: .5, base: 'sit' }] },
  set(s) {
    const cab = G(R(2.4, .5, 1.0, '#1b1c24', 0, -.05, 1.25, .1), R(2.4, .18, 3.0, '#23252f', 0, -.2, -.2, .06), ...[-1, 1].flatMap(q => [rod([q * 1.12, .45, 1.35], [q * .98, 2.35, .7], .055, '#1b1c24'), rod([q * 1.12, .3, -1.5], [q * .98, 2.35, -1.3], .06, '#1b1c24'), R(.1, .55, 2.9, '#1b1c24', q * 1.14, 0, -.1, .04)]), R(2.15, .1, 2.4, '#1b1c24', 0, 2.33, -.3, .05), R(2.0, .3, .6, '#8a2f3a', 0, .12, -.85, .06), R(2.0, .95, .16, '#8a2f3a', 0, .35, -1.2, .06), R(.62, .9, .16, '#3a3f52', .42, .4, .02, .06), T(.2, .03, '#0c0d14', .42, 1.0, .92, 18).rx(-.5), sign('TAXI', .7, .2, { bg: '#ffb03a', c: '#1b1626', font: 'InterX', glow: 1 }, 0, 2.55, .5), stkLogo(.75, 0, .22, 1.78, 0, { bg: '#2f5bff' })); s.add(cab); const met = lab(s, (c, t) => '£' + (3.2 + t * .42).toFixed(2), .62, .24, -.45, 1.02, .85, 0, { bg: '#1b1626', c: '#ff5a3a', font: 'Mono' }); s.add(met); const st = N(12, i => { const g = PR.tower(0, 0, { w: 1.5, d: 1.2, h: 3 + (i % 4) * .8, c: ['#5a5a80', '#7a5a70', '#4a6a80'][i % 3], lit: 1, seed: i }); s.add(g); return g; }); s.add(B(14, .05, 60, '#3a3f4e', 0, -.4, -22)); const rn = PR.rain(90, 9, 6, 6, { c: '#cfe6ff@.5', len: .3 }).at(0, 0, 3.2); s.add(rn);
    const tm = s.prop('trn', lab(s, c => c.on('go') ? 'KING\'S CROSS 16:10' : 'TRAIN IN 9 MIN', 1.8, .36, 20, 2.7, -1.4, 0, { bg: '#1b1626', c: '#ffb03a', font: 'Mono' })); s.add(tm, PR.floor(12, 8, '#4a5060').at(20, 0, 0), PR.wall(9, 5, '#8a5a4a', 20, -1.6), stkLogo(1.1, 20, 3.3, -1.5, 0, { bg: '#2f5bff' }), G(R(.5, .8, .3, '#ff5fa0', 0, .1, 0, .06), rod([-.14, .9, -.08], [-.14, 1.25, -.08], .015, '#c9ccd4'), rod([.14, .9, -.08], [.14, 1.25, -.08], .015, '#c9ccd4'), R(.32, .05, .05, '#23252f', 0, 1.24, -.08, .02), ...[-.18, .18].map(x => C(.06, .06, .05, '#23252f', x, .05, 0, 10).rx(PI / 2))).at(20.2, 0, 0)); const rn2 = PR.rain(60, 5, 4, 2.5, { c: '#cfe6ff@.55', len: .3 }).at(20, 0, .5); s.add(rn2);
    s.cam('cse', [20.1, 1.6, 4.2], [20.1, 1.5, 0], 42); s.cam('met', [-.35, 1.45, 2.6], [-.42, 1.15, .85], 30); s.cams.wide = { eye: [-.1, 1.75, 5.0], look: [-.05, 1.35, 0], fov: 42 };
    return (t, c) => { s.now = t; rn.run && rn.run(t); rn2.run && rn2.run(t); const g = c.cue('go'); const v = g >= 0 ? (g * 9) : 0; st.forEach((m, i) => m.position.set((i % 2 ? 1 : -1) * (4.2 + (i % 3) * .5), -.4, ((i * 2.6 + v) % 32) - 30)); cab.position.y = g >= 0 ? .012 * sin(t * 24) : .004 * sin(t * 30); };
  },
  shots: `
1 wide push | len:smile+push, a:happy | #horn:.4 ; #rain
.@At cu len crash | len:proud+push | #ding
2 cu a crash | a:happy+pointL | #tick
3 cu len crash | len:sus+chin | #scratch
4 cu a crash | a:sus+shrug | #badum
5 cu len crash | len:flat+cross | #tick
6 cam met crash | - | #count ; #cash@running
.@The#2 wide crash | len:smile+rest, a:worry | #wind
7 cu len crash | len:focus+write | #tick
8 cu a crash | a:rage+bothup | #boom
9 cam cse crash | - | #rain
.@There's#2 cam cse crash | - | #train:.5
.@He's cu a crash | a:cry+headhold | #sad:.5
10 cu len crash | len:smile+present | #tick
11 cu a crash | a:sus+pointcam | #sting
12 cu len crash | len:wow+fingers | #badum
13 wide crash | a:at>9/-9, len:sad+wave | #door
.@girl wide crash | b:at>-.5/-.75/0+focus, len:sus | #door ; #ding
14 cu b crash | b:focus+pointcam | #ding ; #right@left
15 wide crash | len:shock+push, b:smile | !go ; #engine ; #whoosh
16 cu len crash | len:love+push | #heart
17 cu b crash | b:smug+call | #ding
18 wide push | b:happy+thumbs, len:happy+push | #engine:.4 ; #ding
`,
};
D5['509'] = {
  mood: 'nightin', title: 'NO ROOM AT THE INN.\n*TRY NEXT YEAR.*', end: { mode: 'hire', who: 'kid,jan', arm: ['cheer', 'write'].map((x, i) => i ? 'megaphone' : x) }, stk: { q: 'What would you bring to the donkey?' }, music: 'xmas*.95',
  cast: { jan: ['s2 h:bob/grey t:suit/burg/white l:char g lash lan:orange/HIRING f:black'.replace('burg', 'wine'), .85, .75, -30, { to: 'cam' }], kid: ['s4 h:curly/black t:pj/grey/white l:grey f:grey b:.62', -.55, .4, 20, { to: 'cam' }], kid_: ['s2 h:mop/ginger t:robe/brown/tan l:brown f:brown b:.64', 20.55, -.5, -10, { to: 'cam', y: .4 }], teacher: ['s1 h:side/brown t:sweater/green l:tan beard:brown f:brown', 9, .5, 20, { to: 'jan' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#c8a070'), PR.wall(12, 5, '#8fb8a0', 0, -2.8, 0, { skirt: '#ffffff' }), stkLogo(1.2, -.9, 3.8, -2.7, 0, { bg: '#2f5bff', glow: 1 }), sign('SCHOOL HALL', 1.6, .34, { bg: '#e0383e', c: '#fff', font: 'Anton' }, .9, 3.3, -2.7), PR.xmas(2.1, -1.9, { h: 2.0 }), PR.bench(-1.6, -2.2, { w: 1.6 }), bunting(-3, 3, 4.1, -2.4, ['#e0383e', '#1f9d55', '#ffffff'])); const ears = G(...[-1, 1].map(q => R(.1, .36, .07, '#8a93a3', q * .15, .2, 0, .03).rz(-q * .18))); let eo_ = 0; clip(s);
    const wise = [['s5 h:short/black t:robe/purple/gold l:purple hat:crown'.replace('h:short', 'h:crop'), 39.1, 'GOLD'], ['s2 h:bob/brown t:robe/teal/gold l:teal hat:crown', 40, '???'], ['s4 h:curly/black t:robe/orange/gold l:orange hat:crown', 40.9, '???']].map(([sp, x, n]) => { const e = s.extra(sp + ' b:.7', x, -.3, 0, { act: 'give' }); const g = G(R(.34, .26, .28, '#ffd23f', x, .72, .15, .02), sign(n, .3, .12, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .01 }, x, .85, .3)); s.add(g); return [e, g]; }); const cut = [40, 40.9].map(x => { const g = sign('CUT', .7, .32, { bg: '#e0383e', c: '#fff', font: 'Anton' }, x, 1.05, .4); g.rotation.z = .2; s.add(g); return g; }); s.add(PR.floor(9, 7, '#c8a070').at(40, 0, 0), PR.wall(9, 5, '#8fb8a0', 40, -1.8), stkLogo(1.0, 40, 2.9, -1.7, 0, { bg: '#2f5bff' }));
    s.add(B(6, .4, 3.0, '#8a5a34', 20, 0, -1.2), PR.wall(9, 6, '#24346b', 20, -2.9), ...N(18, i => { const r = rng('st' + i); return S(.04, '#ffe9a0!', 17.5 + r() * 5, 2.4 + r() * 2, -2.8, 0); }), ...[-1, 1].map(q => PR.curtain(.9, 4.0, '#c8202f', 20 + q * 2.4, .4, .2)), G(B(1.9, 1.9, .1, '#b5854a', 0, 0, 0), poly([[-1.15, 0], [1.15, 0], [0, .7]], .12, '#8a5a34', 0, 1.9, 0), B(.7, 1.4, .12, '#3a2418', 0, 0, .02), sign('INN', .6, .24, { bg: '#ffd23f', c: '#1b1626', font: 'Anton' }, 0, 1.62, .1)).at(20.6, .4, -1.6), stkLogo(.9, 19.0, 3.6, -2.7, 0, { bg: '#2f5bff' })); const hd = N(10, i => G(S(.17, ['#8a5a3a', '#e8c0a0', '#c89068'][i % 3], 0, 0, 0, 1), S(.175, ['#c9ccd4', '#6b4a30', '#1b1626', '#ffffff'][i % 4], 0, .05, -.0, 1), R(.13, .2, .02, '#15161d', .05, .26, -.05, .01), B(.11, .17, .004, '#8fd0ff!', .05, .275, -.065)).at(18.4 + (i % 5) * .8, .95 + (i / 5 | 0) * -.12, 1.5 + (i / 5 | 0) * .5)); s.add(...hd); const dk = G(R(.5, .42, .9, '#8a93a3', 0, .4, 0, .1), G(R(.28, .3, .42, '#8a93a3', 0, 0, 0, .07), R(.24, .18, .14, '#d8dee8', 0, .0, .22, .04), ...[-1, 1].flatMap(q => [S(.03, '#1b1626', q * .12, .2, .15, 0), R(.07, .28, .05, '#8a93a3', q * .1, .28, -.08, .02)])).at(0, .82, .5), ...[-.16, .16].flatMap(x => [-.3, .3].map(z => R(.12, .42, .12, '#6a7284', x, 0, z, .02)))).at(19.2, .4, -.6); dk.rotation.y = .5; s.add(dk); const slp = G(S(.14, '#e8c0a0', 0, .1, .28, 1), S(.15, '#d8843a', 0, .15, .25, 1), R(.32, .2, .6, '#5fb0ff', 0, 0, -.12, .08)); s.add(slp); s.mark('stg', 19.75, -.5, 15); s.mark('wg', 21.4, .9, -40);
    s.cam('stg', [20, 1.75, 4.4], [20, 1.35, -.5], 46); s.cam('wis', [40, 1.6, 4.0], [40, 1.2, 0], 44); s.cams.wide = { eye: [0, 1.65, 5.2], look: [0, 1.35, -.2], fov: 42 };
    return (t, c) => { s.now = t; if (!eo_ && s.P.kid) { s.P.kid.head.add(ears); ears.position.set(0, .2, 0); eo_ = 1; } cut.forEach(m => m.visible = c.on('cut')); hd.forEach((m, i) => m.position.y = .95 + (i / 5 | 0) * -.12 + .015 * sin(t * 2 + i)); slp.visible = c.on('slp'); slp.position.set(18.62, .42, -.05); };
  }, hold0: { jan: 'clp' },
  shots: `
1 wide push | jan:proud+write+hold=clp, kid:happy+wave | #sleigh ; #ding
2 cu jan crash | jan:smile+write+hold=clp | #tick
.@What cu jan crash | jan:sus+pointcam+drop | #sting
3 cu kid crash | kid:star+bothup | #boing ; #ding
4 cu jan crash | jan:wow+thumbs | #ding
5 cam wis crash | - | #scratch ; !cut@same ; #stamp@same
6 cu teacher crash | teacher:at>-.6/.5/30+rage+hips, kid:at>9/-9 | #boom
7 cu jan crash | jan:flat+shrug | #badum
8 cam stg crash | jan:at>9/-9, teacher:at>9/-9 | #crowd:.4 ; #sleigh
.@Everybody's cam stg push | - | #shutter
9 cu kid_ crash | kid_:nerv+pray | #heart
10 cu jan crash | jan:at>wg+evil+hush | #shush ; #sting
11 cu kid_ crash | kid_:proud+present | #boom ; #badum
12 cam stg crash | jan:at>9/-9, kid_:sad+droop | #sad:.6 ; #gasp@October
13 cu kid crash | kid:at>stg+sad+pray | #heart
14 cu jan crash | jan:at>wg+rage+bothup | #scratch
15 cam stg crash | jan:at>9/-9, kid:love+hug | !slp ; #harp ; #heart@aww
.@So cu jan crash | jan:at>wg+love+heart | #ding
16 cam stg push | jan:at>9/-9, kid:happy+cheer, kid_:happy+cheer | #sleigh ; #cheer:.4
`.replace('jan:at>wg+evil+hush', 'jan:at>wg+evil+megaphone').replace('#shush ; ', ''),
};
D5['510'] = {
  mood: 'day', title: 'THE RECRUITER\n*IS STILL HIDING*', end: { mode: 'streak', who: 'kid_,lou', arm: ['pointcam', 'surrender'] }, stk: { from: 1, to: 42 }, music: 'quirky*1.05',
  cast: { kid: ['s4 h:mop/black t:tee/orange l:navy f:white b:.66', -.6, .6, 20, { to: 'cam' }], kid_: ['s2 h:pigtails/ginger t:dress/teal l:teal f:pink lash b:.66', .6, .6, -20, { to: 'cam' }], lou: ['s2 h:wild/brown t:suit/grey/white/navy l:grey beard:brown lan:orange/HIRING f:black', 20.1, -1.75, 0, { to: 'cam' }] },
  set(s) {
    const home = x => { s.add(PR.room(9, 7, 4.2, { f: '#b8845a', w1: '#a8d8c0', skirt: '#ffffff' }).at(x, 0, 0), stkLogo(1.1, x - 1.6, 3.5, -3.38, 0, { bg: '#2f5bff', glow: 1 }), PR.sofa(x + 1.7, -2.5, { w: 1.7, c: '#e0785a' })); }; home(0); home(20); const cur = x => { const g = G(...[-1, 1].map(q => PR.curtain(.95, 2.9, '#5a7ad0', q * .5, .1, 0, { n: 7 }))); g.position.set(x, 0, -2.6); s.add(g); return g; }; s.add(PR.win(0, 2.2, -3.38, 0, { w: 1.6, h: 1.5 }), PR.win(20.1, 2.2, -3.38, 0, { w: 1.6, h: 1.5 })); cur(0); const c2 = [-1, 1].map(q => { const g = PR.curtain(.95, 2.9, '#5a7ad0', 0, .1, 0, { n: 7 }); s.add(g); return g; }); const shoe = N(2, i => [0, 20.1].map(x => R(.14, .1, .26, '#1b1626', x - .1 + i * .2, 0, -2.38, .03))).flat(); s.add(...shoe); const cal = s.prop('cal', lab(s, c => c.on('mar') ? 'MARCH' : c.on('tue') ? 'TUESDAY' : 'BEDTIME', 1.5, .5, 40, 2.4, -1.2, 0, { bg: '#ffffff', c: '#e0383e' })); s.add(cal, PR.room(6, 5, 4, { f: '#7a5a8a', w1: '#3a4a7a', skirt: '#ffffff' }).at(40, 0, 0), stkLogo(.9, 40, 3.1, -1.3, 0, { bg: '#2f5bff' }), PR.wall(.01, .01, '#3a4a7a', 40, -1), G(R(1.5, .4, 1.8, '#8a5a34', 0, 0, 0, .04), R(1.4, .2, 1.7, '#ffd23f', 0, .4, .04, .06)).at(40, 0, -.4)); s.add(PR.floor(9, 7, '#7ab05a').at(60, 0, 0), house(60, -1.6, { w: 2.0, h: 1.7, d: 1.0, c: '#a5744a', roof: '#6b4426', door: '#3a2418' }), stkLogo(1.0, 61.9, 1.4, -.9, 0, { bg: '#2f5bff' }), rod([61.9, 0, -.95], [61.9, 1.3, -.95], .03, '#8a5a34')); const em = N(2, i => { const g = G(R(1.05, .62, .03, '#ffffff', 0, -.31, 0, .02), texq(.96, .54, (g, w, h) => { block(g, 'Hi Uncle Lou,', w * .05, h * .08, w * .9, h * .24, { font: 'InterX', c: '#2f5bff', al: 'left' }); block(g, i ? 'Just following up!' : 'Hope you are well.', w * .05, h * .46, w * .9, h * .2, { font: 'InterB', c: '#1b1626', al: 'left' }); }, 0, 0, .018, 0, { cut: true })).at(60 - .2 + i * .3, 2.95 - i * .75, .3); s.add(g); return g; }); const dog = PR.dog({ c: '#f0e0c8', c2: '#ffffff', col: '#e0383e', flop: 1 }).at(1.4, 0, -.9); s.add(dog); const dad = s.extra('s4 h:crop/black t:shirt/yellow/white l:tan f:brown', -1.55, -1.3, 20, { act: 'wave' });
    s.mark('bk', 39.55, .75, 10); s.mark('bg', 40.5, .75, -10); s.mark('sh', 59.2, .6, 20); s.mark('kc', 19.3, .1, 160); s.mark('gc', 20.95, .1, -160); s.cam('hom', [0, 1.6, 5.4], [0, 1.4, -.6], 44); s.cam('cur', [.15, 1.7, 1.6], [0, 1.3, -2.6], 44); s.cam('bed', [40, 1.6, 4.4], [40, 1.35, 0], 46); s.cam('shd', [60, 1.8, 5.2], [60, 1.7, 0], 46); s.cam('rev', [20.1, 1.7, 3.6], [20.1, 1.45, -1.6], 44); s.cams.wide = s.cams.hom;
    return (t, c) => { s.now = t; const o = c.on('rev') ? eo(cl(c.cue('rev') / .35)) : 0; c2.forEach((g, i) => { const q = i ? 1 : -1; g.position.set(20.1 + q * lerp(.48, 1.15, o), 0, -1.45); g.scale.x = lerp(1, .55, o); }); s.P.lou.root.visible = c.on('lou'); em.forEach((m, i) => { m.visible = c.n('ems') > i || c.on('em2'); }); dad.visible = dog.visible = !c.on('fnd') ? true : true; };
  },
  shots: `
1 cam hom push | kid:happy+wave, kid_:happy+wave | #ding ; #sting@recruiter
2 cu kid crash | kid:closed+eyes | #count
.@Coming cu kid crash | kid:star+pointcam | #whistle
3 cam hom crash | kid:happy+pointL, kid_:happy+cheer | #ding ; #bark@dog
.@They#3 cu kid_ crash | kid_:sus+shrug | #scratch
4 cu kid_ crash | kid_:sus+megaphone | #wind
5 cam cur crash | kid:at>9/-9, kid_:at>9/-9 | #wind ; #squeak
6 cu kid crash | kid:at>-.6/.6/20+sus+headhold | #tick ; #badum@touch
7 cam bed crash | kid:at>bk+sus+look>down, kid_:at>bg+sus+look>down | #scratch
.@shed cam shd crash | kid:at>sh+sus+chin, kid_:at>9/-9 | #door ; !em2@emails ; #msg@emails ; #ding@emails
8 cam bed crash | kid:at>bk+tired, kid_:at>bg+tired | #clock ; !tue@Tuesday ; #ding@Tuesday ; !mar@March ; #boom@March
9 cu kid_ crash | kid_:sad+heart | #sad:.6
10 cam cur crash | kid:at>9/-9, kid_:at>-.45/-1.5/170+rest | #tick
.@She#2 cu kid_ crash | kid_:at>.6/.6/-20+think+chin | #ding
11 cu kid_ crash | kid_:focus+pointcam | #tick ; #sting@no
12 cam rev crash | kid_:at>gc, kid:at>kc, lou:rest | #wind ; #badum
13 cam rev crash | kid:shock+point, kid_:wow, lou:shock+surrender | !lou ; !rev ; #whoosh ; #fanfare
14 cam rev crash | lou:nerv+surrender | #clock
.@He's#2 cu lou crash | lou:cringe+chin | #wah@beard
15 cu lou crash | lou:cry+pray | #sad:.6
16 cam rev push | kid:laugh, kid_:proud+hips, lou:sad+droop | #ding
`,
};
export default D5;
