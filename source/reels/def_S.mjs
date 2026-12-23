import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
import { wear, band, panel, bobble, cap, PAL, fband, fbobble, fcap, fpanel } from '../core/merch.mjs'; import { isFirm } from '../core/pal.mjs';
const D2 = {};
D2.S01 = {
  mood: 'dusk', title: 'THE SINGER\n*STOPPED THE SHOW*', end: { mode: 'market', who: 'tom,sing', arm: ['cheer', 'pointcam'] }, stk: { q: 'Queue for the toilets, in minutes', b: 35, k: 50 }, music: 'stadium', look: { key: [1.3, .8, .8] }, vfx: { sing: 'tannoy' },
  cast: { tom: ['s2 h:curly/sand t:tee/teal l:shorts/tan hat:bucket/orange/OPTIVER f:forest', 0, 1.0, 180, { to: 'sing' }], sing: ['s1 h:long/red t:vest/black/white l:black bigbeard:red g:shades', 0, -2.3, 0, { to: 'tom', y: 1.2, arm: 'dj' }] },
  set(s) {
    s.add(PR.floor(26, 18, '#6b5a3a'), ...N(9, i => C(.5 + (i % 3) * .2, .6, .015, '#4d3f28', -3 + (i * 1.7 % 6), 0, 1 + (i * .7 % 3), 9)), R(7, 1.2, 2.6, '#1b1626', 0, 0, -2.7, .03), ...[-1, 1].map(q => G(...N(6, i => B(.5, .5, .5, i % 2 ? '#23252f' : '#2f323c', 0, i * .52, 0))).at(q * 2.6, 1.2, -2.9)), ...N(5, i => PR.spot(-2.4 + i * 1.2, 5.6, -2, -1.6 + i * .8, 0, ['#ff4fa0', '#5dffd0', '#ffd23f', '#5fb0ff', '#ff8a3a'][i], { op: .1 })), stkLogo(2.6, 0, 5.6, -3.9, 0, { bg: '#2f5bff', glow: 1 }), ...[-1, 1].map(q => flag('MUD FEST', q < 0 ? '#e0383e' : '#1f9d55', .8, .5, 3.4).at(q * 2.6, 0, .4))); const big = s.prop('big', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#10142a'; g.fillRect(0, 0, w, h); const u = h; const sk = '#e9b896'; g.fillStyle = '#2f7f86'; g.fillRect(w * .28, h * .74, w * .44, h * .3); g.fillStyle = sk; rr(g, w * .33, h * .34, w * .34, h * .44, h * .05); g.fill(); g.fillStyle = '#e2702d'; rr(g, w * .3, h * .16, w * .4, h * .2, h * .04); g.fill(); g.fillRect(w * .24, h * .33, w * .52, h * .06); isFirm('OPTIVER') || block(g, 'OPTIVER', w * .32, h * .19, w * .36, h * .13, { font: 'InterX', c: '#fff' }); g.fillStyle = '#1b1626'; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(w * .5 + q * w * .075, h * .53, w * .025, h * (c.on('late') ? .015 : .06), 0, 0, TAU); g.fill(); } g.beginPath(); g.ellipse(w * .5, h * .67, w * (c.on('late') ? .06 : .03), h * .04, 0, 0, TAU); g.fill(); }, 0, 2.55, -3.95, 0, { w: 3.6, h: 2.3, stand: 0 })); s.add(big); const cr = mob(s, 3, { x0: -2.6, x1: 2.6, z0: 1.7, dz: -1.0, dy: 0, n: 7, yaw: 180, seed: 303, act: 'jump' }).filter(e => { const k = Math.abs(e.position.x) > .75; e.visible = k; return k; }); const nd = s.prop('nd', C(.05, .05, 1.0, '#ff4fa0', 0, 0, 0, 8)); const fg = s.prop('fg', G(S(.34, '#ff8fc0', 0, 0, 0, 1).sc(1.5, .7, 1), tube([[.4, 0, 0], [.6, .4, 0], [.5, .8, 0], [.7, .85, 0]], .07, '#ff8fc0'), C(0, .06, .16, '#1b1626', 0, 0, 0, 5).rz(-1.8).at(.72, .84, 0), S(.025, '#111', .6, .9, .06, 0))); s.add(fg); s.mark('fl', 0, .6, 0, 1.55); s.cams.wide = { eye: [0, 2.3, 7.2], look: [0, 1.95, -1], fov: 44 }; s.cam('rev', [0, 2.6, -1.6], [0, 1.35, 1.6], 46);
    return (t, c) => { s.now = t; const q = c.cue('nd'); nd.visible = q >= 0 && q < .9; nd.position.set(lerp(-2.4, .1, cl(q / .4)), 2.2 - (q > .4 ? (q - .4) * 2 : -.5 * sin(q / .4 * PI)), 1.0); nd.rotation.z = q * 9; fg.visible = c.on('fly'); const w = c.cue('fly'); if (w >= 0) { const x = .15 * sin(t * 2); fg.position.set(x, 1.55 + .06 * sin(t * 5), .75); const p = s.P.tom.root; p.position.set(x, 1.45 + .06 * sin(t * 5), .7); } };
  },
  shots: `
1 cam rev push | tom:happy+dance | crowd:jump ; #cheer:.5
.@Forty wide crash | sing:happy+dj | #cheer ; crowd:jump
.@singer wide | sing:sus+stop | #scratch ; #flatline:.5
2 cu sing crash | sing:grin+pointcam | #thud
.@screen ins big d.9 crash | - | #zap ; #cheer:.4
3 cu tom crash | tom:shock+look>cam+turn>0 | #boom
4 cu sing push | sing:evil+megaphone | #ding ; pop:TOILET QUEUE~yellow~380~150
5 cu tom | tom:nerv+pinch | pop:5?~white~380~280 ; #tick
6 wide crash | tom:cringe+headhold, sing:no | crowd:jump ; #boo
7 cu sing | sing:laugh+facepalm | pop:A WISH~red~380~200 ; #badum
8 cu tom crash | tom:shock+look>left | !nd ; #swish ; #pop@noodle
9 wide crash | tom:focus+hips, sing:happy+dj | box:One year later~white~330 ; #cheer:.4
.@Three cu tom push | tom:smug+dust | pop:300 QUESTIONS~yellow~380~140 ; #count
10 cu tom crash | tom:proud+pinch | !late ; pop:35 / 50~green~380~210 ; #ding
11 wide crash | sing:star+pointup, tom:star+cheer | crowd:jump ; #cheer ; conf
12 ins big d.9 | - | pop:41~green~380~260 ; #fanfare
.@carried wide crash | tom:at>0/.6/0+laugh+bothup | !fly ; crowd:jump ; #cheer
`.replace('tom:shock+look>cam+turn>0', 'tom:turn>0+shock+look>cam'),
};
D2.S02 = {
  mood: 'day', title: "HE THOUGHT IT WAS\n*A BUTCHER'S*", end: { mode: 'prob', who: 'unc,wo', arm: ['present', 'clap'] }, stk: { qs: [['70% it’s cooked. Would you bet your stomach?', ['Yes', 'No'], 1]] }, music: 'folk*1.1', look: { key: [1.45, 1.2, .8], bgt: [.45, .72, .95] },
  cast: { unc: ['s4 h:ring/black t:apron/white/black txt:JANE_STREET l:shorts/tan f:brown mo:grey g w:1.2', -.75, -.05, 25, { to: 'wo' }], wo: ['s1 h:long/ginger t:dress/white/navy lash ear:gold', .95, .55, -40, { to: 'unc' }], n: ['s5 h:bun/black t:tee/pink l:navy lash', -1.75, 1.0, 60, { to: 'unc' }] },
  set(s) {
    s.add(PR.floor(24, 16, '#6fae4a'), ...N(16, i => B(.42, 1.7, .06, i % 2 ? '#c99a62' : '#b98a54', -3.4 + i * .45, 0, -2.8)), PR.tree(-3.0, -3.6, { h: 3.4 }), house(3.0, -5.4, { w: 3, h: 2.8, c: '#e8d0b0', roof: '#8a4a3a' }), bunting(-3, 3, 3.3, -2.4), stkLogo(1.4, .6, 1.45, -2.74, 0, { bg: '#2f5bff' })); const bbq = G(...N(3, i => rod([cos(i * 2.1) * .2, .6, sin(i * 2.1) * .2], [cos(i * 2.1) * .4, 0, sin(i * 2.1) * .4], .025, '#23252f')), S(.42, '#23252f', 0, .78, 0, 1).sc(1, .55, 1), C(.4, .4, .03, '#5a5f6e', 0, .92, 0, 18), ...N(4, i => R(.07, .06, .26, '#a5502a', -.18 + i * .12, .95, .08, .03)), ...N(2, i => G(S(.1, '#d98a3a', 0, 0, 0, 1).sc(1.3, .7, .9), rod([.1, 0, 0], [.22, 0, 0], .018, '#f4ead2')).at(-.1 + i * .24, 1.0, -.16))).at(-.1, 0, .35); s.add(bbq); s.prop('ck', G(B(.4, .16, .3, '#ffffff@.01', -.1, .94, .2))); s.add(s.p.ck); const sm = PR.puff(12, .4, '#e8ecf0', { sc: .14, up: 1.1, op: .4 }).at(-.1, 1.0, .35); s.add(sm); const fl = [0, 1].map(i => PR.flame(.2).at(-.2 + i * .2, .82, .35)); s.add(fl); s.prop('fork', G(rod([0, 0, 0], [0, .5, 0], .014, '#c9ccd4'), R(.08, .3, .08, '#a5502a', 0, .42, 0, .03)), [0, -.05, .06, 0, 0, 0, 1]).at(0, -6, 0); s.prop('brg', G(C(.13, .13, .05, '#d9a35a', 0, 0, 0, 14), C(.135, .135, .03, '#6b3a1f', 0, .05, 0, 14), C(.14, .14, .015, '#5fb04a', 0, .08, 0, 10), S(.13, '#e0aa62', 0, .1, 0, 1).sc(1, .55, 1)), [0, -.05, .08, 0, 0, 0, 1]).at(0, -6, 0); s.cams.wide = { eye: [-.1, 1.7, 5.6], look: [-.1, 1.3, -.1], fov: 42 };
    return (t, c) => { sm.run(t); fl.forEach(f => f.flick(t)); };
  },
  shots: `
1 cu unc push | unc:happy+hold=fork | #fire:.5 ; #ding@Jane
.@butcher's cu n crash | n:flat+facepalm | #badum
2 wide crash | unc:proud+present, wo:shock+gasp, n:nerv | #fire:.4
.@works cu wo crash | wo:shock+point>unc | #sting
3 cu wo | wo:star+talk | #ding
4 cu unc crash | unc:proud+show+hold=fork | pop:SAUSAGES~yellow~380~180 ; #thud
5 cu wo | wo:laugh+clap | #laugh:.5
6 ins ck p20 d2.4 crash | wo:sus+chin | #fire
7 cu unc push | unc:think+chin | pop:70%~yellow~380~270 ; #tick
8 cu wo crash | wo:evil+pinch | pop:BET?~red~380~260 ; #sting
9 cu unc crash | unc:angry+no+stop | #scratch
.@You cu unc | unc:sus+fingers | list:Lose: hospital~Win: chicken^2.6 ; #tick@You ; #badum@win
10 wide crash | wo:shock+gasp2, unc:flat+hips, n:shock+look>unc | #flatline:.5
.@CV cu wo push | wo:star+reach | #ding
11 cu n | n:think+pointup | #tick
.@Uncle cu unc crash | unc:proud+show+hold=brg | pop:EXPECTED VALUE~green~380~140 ; #fanfare
12 two unc,wo push | unc:happy+hold=brg, wo:happy+clap | #fire:.4
`,
};
D2.S03 = {
  mood: 'storm', title: 'HE SHARED AN UMBRELLA\nWITH *AN INTERVIEWER*', end: { mode: 'prob', who: 'ed,wo', arm: ['proud', 'thumbs'].map((x, i) => i ? x : 'hips') }, stk: { qs: [['30% rain each day. Dry both days?', ['40%', '49%', '70%', '9%'], 1]] }, music: 'spy*.95', look: { key: [1.05, 1.1, 1.25], sky: [.6, .66, .8] },
  cast: { ed: ['s2 h:crop/ginger t:puffer/slate l:navy f:brown pack:navy', -.6, .55, 25, { to: 'wo', arm: 'brolly' }], wo: ['s7 h:bob/black t:suit/wine/cream l:wine lash ear:gold lan:royal/IMC', .6, .5, -25, { to: 'ed' }] },
  set(s) {
    s.add(PR.floor(26, 6, '#7a808c').at(0, 0, 1), B(26, .06, 5, '#4a4f5c', 0, -.08, -4.2), B(26, .1, .2, '#b0b4be', 0, 0, -1.8), ...N(6, i => PR.tower(-6 + i * 2.5, -8, { h: 5 + (i * 7 % 4), c: ['#5a6478', '#6a6478'][i % 2], lit: 1, seed: i + 9 })), PR.post(-2.6, -1.2), G(C(.04, .04, 2.6, '#e0383e'), C(.3, .3, .06, '#e0383e', 0, 0, 0, 20).rx(PI / 2).at(0, 2.75, 0), sign('BUS STOP', .8, .24, { bg: '#fff', c: '#e0383e', font: 'InterX', d: .02 }, 0, 2.35, .03)).at(1.9, 0, -.9), stkPoster("DON'T GET\nCAUGHT\nOUT", .85, 1.2, -1.7, 1.7, -1.0), C(.03, .03, 1.7, '#5a5f6e', -1.7, 0, -1.03)); const br = (c, tx) => { const g = G(C(0, .78, .34, c, 0, 0, 0, 8, { ds: true }), rod([0, -1.0, 0], [0, .38, 0], .018, '#3a3d48'), ...N(4, i => texq(.5, .16, (k, w, h) => isFirm(tx) || block(k, tx, 0, 0, w, h, { font: 'InterX', c: '#fff' }), 0, 0, 0, 0, { cut: true, res: 420 })).map((m, i) => G(m.at(0, .13, .56).rx(-1.12)).ry(i * PI / 2)), ...N(8, i => G(panel(tx, '#ffffff', c, .56, .2, .02).at(0, -.06, .72)).ry(i * PI / 4))); return g; }; s.prop('ua', br('#0b3a8f', 'IMC'), [0, .78, 0, 0, 0, 0, 1]); s.prop('ub', br('#0b3a8f', 'IMC'), [0, .78, 0, 0, 0, 0, 1]); const rn = PR.rain(110, 8, 5.5, 7, { c: '#cfe6ff@.5', len: .28 }); s.add(rn); const pud = N(5, i => C(.4, .4, .01, '#8fa6c0', -2 + i, .0, 1.2 + (i % 2) * .5, 14)); s.add(pud); const bs = PR.bus(0, 0, { num: 'N29', dest: 'EVERYWHERE' }); s.add(bs); s.cams.wide = { eye: [0, 1.75, 6.6], look: [0, 1.55, -.2], fov: 42 };
    return (t, c) => { rn.run(t); const q = c.cue('bus'); bs.visible = q >= 0; bs.rotation.y = PI / 2; bs.position.set(7 - ((q * 9) % 14), 0, -3.4); };
  }, hold0: { ed: 'ua', wo: 'ub' },
  shots: `
1 wide push | ed:smile+brolly, wo:smile+brolly | #rain ; #thunder:.4
.@Snap cu wo crash | wo:happy+brolly | #ding
2 cu wo push | wo:smug+brolly | #rain:.5
.@salary cu ed crash | ed:shock+brolly+look>wo | #boom ; pop:SALARY~green~380~200
3 cu wo | wo:sus+brolly | list:30% rain today~30% tomorrow~Dry both?^3 ; #tick ; #tick@tomorrow
.@both cu wo crash | wo:evil+brolly | #sting
4 cu ed crash | ed:nerv+brolly+look>left | #horn:.3
5 cu wo | wo:flat+brolly | #scratch
6 cu ed push | ed:scared+brolly+scan | #heart
.@wet wide | ed:sad+brolly, wo:smug+brolly | #thunder ; #rain
7 cu ed crash | ed:focus+brolly | pop:0.7 × 0.7~yellow~380~170 ; #tick
.@Forty cu ed | ed:proud+brolly | pop:49%~green~380~270 ; #ding
8 cu wo | wo:sus+brolly | #clock
9 wide crash | ed:shock+brolly+look>up, wo:shock+brolly+look>up | #thunder ; #rain
10 cu ed crash | ed:flat+brolly+look>cam | pop:100%~red~380~250 ; #badum
11 wide push | ed:happy+brolly, wo:laugh+brolly | !bus ; #splash ; #train:.2 ; #splash@Neither
12 two ed,wo | ed:happy+brolly, wo:happy+brolly | #tick
.@weather cu wo | wo:grin+brolly | #ding
`,
};
D2.S04 = {
  mood: 'warm', title: 'HE BEAT A HEN DO\nAT CARDS. *FOR 4 MINUTES.*', end: { mode: 'prob', who: 'moh,ben', arm: ['fingers', 'headhold'] }, stk: { qs: [['Three aces are gone. Chance the next card is the last ace?', ['1/52', '1/49', '1/13', '1/4'], 1]] }, music: 'club*.8',
  cast: { ben: ['s2 h:side/brown t:shirt/sky l:navy f:grey', -.95, -.05, 55, { to: 'bride', seat: .46, base: 'sit' }], bride: ['s1 h:curly/blond t:dress/white/pink lash lips:pink hat:party/pink ear:gold', .6, -.75, -25, { to: 'ben', seat: .46, base: 'sit' }], moh: ['s4 h:bun/dark t:dress/purple/pink sash:pink lash g wr', 1.15, .15, -60, { to: 'ben', seat: .46, base: 'sit' }] },
  set(s) {
    s.add(PR.floor(8, 6, '#4a5a7a'), PR.wall(8, 3.6, '#d8dce6', 0, -1.7), ...[-1.4, .9].map(x => PR.win(x, 1.1, -1.62, 0, { w: 1.7, h: 1.1, sky: ['#8fc3ea', '#cfe6c0'], f: '#aab2c4', dyn: 1, bars: 0 })), B(8, .3, 1, '#c8322b', 0, 3.3, -1.3), PR.table(1.1, 1.0, .74, '#f4f1ec', { x: 0, z: .1 }), ...[[-1.35, -.05, 1.2], [.65, -1.2, 0], [1.55, .15, -1.3]].map(p => G(R(.9, .16, .6, '#24346b', 0, .3, 0, .05), R(.9, .9, .16, '#2f4a9a', 0, .35, -.3, .06)).at(p[0], 0, p[1]).ry(p[2])), sign('COACH D · QUIET', 1.4, .22, { bg: '#24346b', c: '#fff', font: 'InterX', d: .02 }, 0, 2.95, -1.62), stkLogo(.9, 2.3, 2.5, -1.62, 0, { bg: '#2f5bff' }), ...N(3, i => G(S(.17, ['#ff8fc0', '#ffd23f', '#ffffff'][i], 0, 0, 0, 1), rod([0, -.17, 0], [0, -.9, 0], .005, '#fff')).at(.4 + i * .5, 2.6 + (i % 2) * .2, -1.2))); const sc = N(5, i => { const m = G(PR.tree(0, 0, { h: 1.0 })); return m; }); const deck = s.prop('deck', G(R(.16, .1, .23, '#1f9d55', 0, 0, 0, .01), texq(.14, .08, (g, w, h) => isFirm('SIG') || block(g, 'SIG', 0, 0, w, h, { font: 'InterX', c: '#fff' }), 0, .101, 0, 0, { cut: true, res: 900 }).rx(-PI / 2))).at(0, .74, .1); s.add(deck, G(R(.42, .56, .16, '#10151f', 0, 0, 0, .02), B(.425, .03, .165, '#2b6cb0', 0, .23, 0), panel('SIG', '#ffffff', '#10151f', .38, .24, .02).at(0, .50, .085), panel('PLAYING CARDS', '#2b6cb0', '#ffffff', .38, .1, .02).at(0, .16, .085)).at(-.02, .74, .32).ry(.12)); const cr = N(6, i => { const m = R(.14, .2, .05, ['#ff9b3d', '#e0383e', '#5fb0ff'][i % 3], 0, 0, 0, .02); s.add(m); return m; }); const cd = ['A♠', 'A♥', 'A♦', '?'].map((q, i) => { const k = PR.cardP(q, i === 1 || i === 2, { w: .34, back: '#16305c' }).at(-.6 + i * .4, 2.35, .5); s.add(k); return k; }); s.prop('cds', G(B(1.7, .5, .02, '#ffffff@.01', 0, 2.1, .5))); s.add(s.p.cds); s.prop('hand', G(...N(4, i => PR.cardP('x', 0, { w: .2, back: '#16305c' }).at(-.1 + i * .07, .05, i * .004).rz(.25 - i * .16))), [0, .02, .08, 0, PI, 0]).at(0, -6, 0); const sho = s.prop('sho', G(...[-1, 1].map(q => R(.13, .1, .27, '#8a8d96', q * .1, 0, 0, .03)))); s.add(sho); const st = s.prop('st', lab(s, c => c.on('pres') ? 'PRESTON' : c.on('crewe') ? 'CREWE' : 'EUSTON', 1.1, .3, -1.4, 2.65, -1.6, 0, { bg: '#0d1018', c: '#ffb02f', font: 'Mono' })); s.add(st); s.cams.wide = { eye: [0, 1.8, 5.4], look: [.05, 1.2, -.3], fov: 44 };
    return (t, c) => { cd.forEach((k, i) => { k.visible = vis(c, 'ace', 'noace') && c.cue('ace') > i * .15; k.position.y = 2.35 + .03 * sin(t * 3 + i); }); const m = c.on('crewe'); cr.forEach((q, i) => { const w = c.n('win'); const own = m ? 1 : i < w * 2 ? -1 : 0; q.position.set(own === 1 ? .38 + (i % 3) * .07 : own ? -.42 + (i % 3) * .08 : -.1 + (i % 3) * .1, .74, own ? .3 + Math.floor(i / 3) * .1 : -.15 + Math.floor(i / 3) * .08); }); sho.visible = c.on('pres'); sho.position.set(.35, .75, .02); s.cams.wide.eye[0] = .02 * sin(t * 9); };
  }, hold0: { ben: 'hand' },
  shots: `
1 wide push | ben:smile+hold, bride:happy+wave, moh:flat+phone | #train:.4
.@hen cu bride crash | bride:laugh+cheer | #cheer:.5
2 cu bride | bride:star+clap | #ding
3 cu ben crash | ben:nerv+hold | #scratch
.@free ins deck p24 d3 | - | pop:FREE~yellow~380~240 ; #tick
4 wide | ben:happy+hold, bride:pout | !win ; #cards ; !win@two ; #coin@two
.@system cu ben crash | ben:smug+pinch | pop:"A SYSTEM"~yellow~380~170 ; #ding
5 cu moh crash | moh:smile+pointup | #thud
6 cu moh push | moh:proud+hips | #bell
.@maths cu moh crash | moh:evil+rub | stamp:19 YEARS~red~640 ; #boom
7 ins cds d1.05 crash | - | !ace ; #cards ; #tick@aces
.@nothing cu ben crash | ben:shock+hold | !noace ; #wah
8 wide crash | ben:sad+hold, moh:smug+dust, bride:laugh | !crewe ; #coin ; box:Crewe~white~330@Crewe
.@Preston wide crash | ben:cry, moh:grin+hips | !pres ; #badum ; box:Preston~white~330
9 cu ben | ben:cry+pray | #squeak
10 cu moh crash | moh:evil+pointcam | #sting
11 cu ben push | ben:tired+count | #tick
.@deck two ben,moh | ben:focus+write, moh:smile+pointup | #ding
`,
};
D2.S05 = {
  mood: 'dawn', title: 'EVERYONE\n*RAN AFTER HIM*', end: { mode: 'cv', who: 'raj,rb', arm: ['run', 'offer'] }, stk: { from: 52, to: 90 }, music: 'techno*.95', look: { bgt: [.5, .7, .95], bgb: [1, .88, .72] },
  cast: { raj: ['s5 h:crop/black t:tee/lime/white l:shorts/navy f:orange', 0, .5, 90, { to: 'none', base: 'run' }], ra: ['s1 h:parted/blond t:tee/red l:shorts/black g f:white', -1.1, .1, 90, { to: 'raj', base: 'run' }], rb: ['s7 h:pony/black t:tee/white l:shorts/purple lash f:pink', -1.35, .95, 90, { to: 'raj', base: 'run' }], tm: ['s2 h:slick/grey t:vest/navy/white l:tan hat:cap/navy mo:grey wr txt:GOLDMAN', 20, .3, -20, { to: 'cam', arm: 'hold' }] },
  set(s) {
    s.add(PR.floor(40, 18, '#86b85a'), B(40, .02, 2.6, '#cdbf9a', 0, 0, .5)); const sc = N(9, i => { const m = PR.tree(-9 + i * 2.2, -2.6 - (i % 3) * .8, { h: 2.4 + (i % 3) * .6, k: i % 4 === 3 ? 1 : 0, c: ['#4f9a3a', '#6ab04a', '#3f8a4a'][i % 3] }); s.add(m); return m; }); const kms = N(3, i => { const m = G(C(.04, .04, 1.2, '#8a8d96'), sign(['1 KM', '2 KM', '4 KM'][i], .8, .4, { bg: '#ffd23f', font: 'InterX' }, 0, 1.55, 0)); s.add(m); return m; }); s.prop('btl', G(C(.12, .12, .44, '#7fb4e6', 0, 0, 0, 14), C(.06, .08, .1, '#24346b', 0, .44, 0, 12), C(.125, .125, .26, '#ffffff', 0, .09, 0, 14), ...[0, 1, 2, 3].map(i => G(texq(.21, .24, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); isFirm('GOLDMAN SACHS') || block(g, 'GOLDMAN\nSACHS', w * .02, h * .1, w * .96, h * .8, { font: 'InterX', c: '#24346b' }); }, 0, .22, .127, 0, { res: 900 })).ry(i * PI / 2))), [0, -.12, .06, 0, 0, 0, 1]).at(0, -6, 0); s.prop('cvl', G(R(.24, .32, .01, '#e8f4ff', 0, -.16, 0, .01), texq(.21, .29, PR.paperTex('cv', { name: 'CV' }), 0, 0, .008, 0, {})), [0, .08, .06, 0, 0, 0]).at(0, -6, 0); const mobs = mob(s, 5, { x0: -4.6, x1: -1.8, z0: 1.4, dz: -.5, dy: 0, n: 8, yaw: 90, seed: 777, act: 'run' }); s.add(PR.floor(12, 8, '#86b85a').at(20, 0, 0), G(...[-1, 1].map(q => C(.08, .08, 3.2, '#2f5bff', q * 1.5, 0, 0)), R(3.4, .7, .2, '#2f5bff', 0, 2.9, 0, .05), stkLogo(2.0, 0, 3.25, .12, 0, { bg: '#2f5bff', d: .01 })).at(20, 0, -1.0), B(3, .02, .3, '#ffffff', 20, .01, -.4)); s.prop('clip', G(R(.3, .4, .02, '#a5744a', 0, -.2, 0, .01), B(.25, .32, .01, '#fff', 0, -.18, .014), B(.12, .04, .03, '#8a8d96', 0, .17, .015)), [0, .08, .06, 0, 0, 0]).at(0, -6, 0); const dg = s.prop('dg', PR.digi(() => '17:04', 1.0, .42, 20, 2.5, -.7, 0, {})); s.add(dg); s.mark('fin', 19.15, .5, 35); s.cams.wide = { eye: [-.3, 1.8, 7.0], look: [-.3, 1.3, 0], fov: 42 }; s.cam('fin', [20, 1.8, 6.6], [20, 1.55, 0], 42); s.cam('top', [-1.6, 5.2, 6.6], [-1.6, .5, .3], 46);
    return (t, c) => { sc.forEach((m, i) => m.position.x = ((i * 2.2 - t * 3.6) % 19.8 + 19.8) % 19.8 - 9.9); kms.forEach((m, i) => { const q = c.cue(['k0', 'k2', 'k4'][i]); m.visible = q >= 0 && q < 3; m.position.set(3 - q * 3, 0, -1.2); }); const n = c.on('forty') ? 40 : c.on('eleven') ? 9 : 0; mobs.forEach((e, i) => { e.visible = i * 7 % 40 < n; e.position.y = .1 * abs(sin(t * 11 + i)); e.rotation.x = .12; }); };
  }, hold0: { raj: 'btl', tm: 'clip', rb: 'cvl' },
  shots: `
1 wide push | raj:happy+run | #whistle ; #gull:.2
.@chased wide crash | raj:shock+run | #sting ; #whoosh
2 cu ra crash | ra:happy+run | #ding
3 cu raj | raj:nerv+run | #tick
4 cu rb crash | rb:star+run+hold=cvl | #tick
.@laminated cu rb crash | rb:proud+run+hold=cvl | pop:LAMINATED~yellow~380~150 ; #squeak
5 wide | raj:sweat+run | !k2 ; !eleven ; #thud ; pop:2 KM: 11~white~380~170
.@Four cam top crash | raj:scared+run | !k4 ; !forty ; #rumble ; pop:4 KM: 40~red~380~180
6 cu raj crash | raj:cry+run | #siren:.3
.@fleeing cam top crash | raj:scared+flail | #whoosh ; #rumble
7 cam fin crash | raj:at>fin+tired+plank, ra:at>-20/0, rb:at>-20/0 | #cheer ; #fanfare ; pop:17:04~green~380~230@seventeen
.@record cu raj | raj:ko | conf ; #cheer
8 cu raj crash | raj:cry+flail | #scratch
9 cu tm push | tm:smug+hold=clip | #thud
.@I cu tm crash | tm:evil+hold=clip | stamp:I DO.~yellow~640 ; #boom
10 cam fin | raj:shock+gasp2, tm:grin+show+hold=clip | #flatline:.5
11 cu raj push | raj:scared+run | #whoosh
`.replace(/raj:ko \|/, 'raj:tired+wipe |'),
};
D2.S06 = {
  mood: 'warm', title: 'THE BARISTA\n*USED TO WRITE CODE*', end: { mode: 'oa', who: 'bar,leo', arm: ['cross', 'headhold'] }, stk: { qs: [['1,000,000 sorted names. Guesses needed?', ['500,000', '1,000', '20', '100'], 2]], title: 'Binary search' }, music: 'lofi*1.1',
  cast: { leo: ['s8 h:curtain/black t:hoodie/slate l:navy', -.55, .15, 20, { to: 'bar', seat: .5, base: 'sit' }], bar: ['s1 h:pigtails/blue t:apron/black/tan l:black ear:gold lash', .95, .45, -45, { to: 'leo' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.2, { f: '#8a6248', w1: '#d9c2a5', skirt: '#6b4a34' }), R(3.6, 1.05, .6, '#3f5a4a', .4, 0, -2.2, .03), B(3.7, .06, .7, '#c98a4a', .4, 1.05, -2.2), G(R(.9, .6, .5, '#c9ccd4', 0, 0, 0, .06), ...[-1, 1].map(q => C(.04, .03, .1, '#23252f', q * .2, .1, .27)), D(.09, '#ff5a5a!', .3, .45, .26), stkLogo(.5, -.08, .48, .26, 0, { bg: '#c9ccd4', d: 0 })).at(-.4, 1.11, -2.2), sign('BEAN THERE', 1.9, .45, { bg: '#2a1d15', c: '#ffd98a', font: 'Pacifico' }, .2, 3.5, -3.4), PR.table(1.0, .8, .74, '#a5744a', { x: -.55, z: .7 }), PR.pend(-.6, 4.2, .4, { c: '#c8322b' }), PR.pend(1.2, 4.2, -.6, { c: '#2f7f86' }), PR.plant(-2.7, -2.4, { h: 1.3 })); const lp = s.prop('lp', G(R(.62, .42, .03, '#c9ccd4', 0, .02, 0, .02), texq(.58, .36, (g, w, h) => { g.fillStyle = '#1b1626'; g.fillRect(0, 0, w, h); isFirm('HUDSON RIVER TRADING') || block(g, 'HUDSON RIVER\nTRADING', w * .03, h * .06, w * .94, h * .88, { font: 'InterX', c: '#fff' }); }, 0, .24, .03, 0), R(.6, .02, .4, '#aab0bc', 0, 0, -.2, .01))).at(-.55, .74, .95); lp.children[1].material && 0; s.add(lp); const sc = s.prop('sc', scrn(s, (g, w, h, c, t) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f7f86'; g.fillRect(0, 0, w, h * .14); if (!c.on('hw')) { block(g, 'What Is a Loop?', w * .05, h * .2, w * .9, h * .24, { font: 'Bricolage', c: '#0e1330' }); block(g, 'Chapter 1 of 40', w * .05, h * .46, w * .9, h * .12, { font: 'InterB', c: '#474d6e' }); rr(g, w * .28, h * .66, w * .44, h * .18, 12); g.fillStyle = '#4be08a'; g.fill(); block(g, 'BEGINNER', w * .3, h * .68, w * .4, h * .14, { font: 'InterX', c: '#0e3a20' }); } else { g.fillStyle = '#12182a'; g.fillRect(0, h * .14, w, h); block(g, 'pritn("Hello World")', w * .05, h * .2, w * .9, h * .22, { font: 'Mono', c: '#9fe0ff' }); block(g, 'NameError: pritn', w * .05, h * .52, w * .9, h * .22, { font: 'Mono', c: '#ff6a5a' }); } }, -.2, 2.2, .1, 0, { w: 1.8, h: 1.2 })); s.add(sc); const bn = N(21, i => B(.13, .5, .1, '#2f5bff', -1.35 + i * .135, 2.1, .3)); s.add(bn); s.prop('bn', G(B(2.8, .6, .02, '#ffffff@.01', 0, 2.0, .3))); s.add(s.p.bn); s.prop('cof', PR.cup(0, 0, 0, { h: .2 }), [0, -.08, .06, 0, 0, 0, 1]).at(0, -6, 0); const pp = mob(s, 1, { x0: -2.2, x1: 2.4, z0: -1.4, n: 4, seed: 21 }); s.cams.wide = { eye: [.1, 1.75, 6.0], look: [.1, 1.35, -.3], fov: 42 };
    return (t, c) => { s.now = t; sc.visible = vis(c, 'sc', 'nosc'); const on = vis(c, 'bin', 'nobin'); const k = on ? Math.floor(c.cue('bin') / .42) : 0; let lo = 0, hi = 20; for (let i = 0; i < Math.min(k, 4); i++) { const m = Math.floor((lo + hi) / 2); if (13 > m) lo = m + 1; else hi = m; } bn.forEach((b, i) => { b.visible = on; b.scale.y = i >= lo && i <= hi ? 1 : .15; }); };
  }, hold0: { bar: 'cof' },
  shots: `
1 ins lp p8 d1.7 crash | - | #stamp
.@whole wide push | leo:smug+type, bar:sus+hold=cof | #tick
2 ins sc d.95 crash | - | !sc ; #ding ; #laugh:.4@Loop
3 cu bar crash | bar:smile+offer+hold=cof | !nosc ; #bell
4 cu leo | leo:smug+pinch | pop:CONFIDENTIAL~yellow~380~140 ; #thud
5 ins sc d.95 crash | - | !sc ; !hw ; #wrong@error ; #tick
6 cu bar crash | bar:flat+pointL | !nosc ; #scratch
.@Go ins bn d.72 crash | - | !bin ; #tick ; #zap@half ; #zap@again
7 wide crash | leo:shock+gasp, bar:flat+drop+cross | !nobin ; #steam ; #flatline:.4
8 cu bar push | bar:smug+pinch | cnt:1000000~20~guesses~1.2 ; #count
9 cu leo crash | leo:shock+headhold | #boom
10 cu bar | bar:proud+shrug | #tick
.@beans cu bar crash | bar:happy+hug | pop:BEANS~green~380~230 ; #badum
11 two leo,bar push | leo:nerv+behind, bar:evil+hold=cof | #steam
.@milk cu leo | leo:focus+type | #type
`,
};
D2.S07 = {
  mood: 'sea', title: 'HE CORNERED\n*THE SUNBEDS*', end: { mode: 'market', who: 'kai,nan', arm: ['headhold', 'wave'] }, stk: { q: 'One sunbed, in ice creams', b: 1, k: 2 }, music: 'house*.85',
  cast: { kai: ['s4 h:spiky/blond t:tee/black/white l:shorts/red bare f:royal g:shades', 0, .55, 0, { to: 'cam' }], la: ['s1 h:ring/white t:shirt/cream l:shorts/navy red wr hat:bucket/cream', 1.05, .8, -40, { to: 'kai' }], nan: ['s2 h:curly/white t:dress/lilac/white g wr', 9, .9, -90, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(22, 8, '#f2dca8').at(0, 0, .6), B(40, .1, 20, '#38a8c8', 0, -.12, -12), ...N(4, i => B(5, .03, .1, '#fff', -6 + i * 4, -.02, -3.6 - i % 2)), PR.cloud(-2.6, 5.4, -12, 1.3)); const bed = c => G(R(.6, .08, 1.3, '#ffffff', 0, .28, .1, .03), R(.56, .05, 1.2, c, 0, .36, .1, .02), R(.6, .07, .6, '#ffffff', 0, 0, 0, .03).rx(-.9).at(0, .34, -.55), ...[-1, 1].flatMap(a => [-1, 1].map(b => B(.05, .28, .05, '#c9ccd4', a * .25, 0, b * .45 + .1)))); const beds = N(14, i => { const m = bed(['#e0383e', '#2f5bff', '#ffd23f', '#1f9d55'][i % 4]); m.at(-2.5 + (i % 7) * .84, 0, -.5 - Math.floor(i / 7) * 1.5); s.add(m); return m; }); const par = [-2.2, 0, 2.2].map((x, i) => G(rod([0, 0, 0], [0, 2.3, 0], .03, '#fff'), C(0, 1.0, .4, ['#e0383e', '#ffd23f', '#1f9d55'][i], 0, 2.1, 0, 8)).at(x, 0, -2.6)); s.add(par); const desk_ = G(R(1.5, .8, .5, '#c98a4a', 0, 0, 0, .03), stkLogo(.9, 0, .55, .26, 0, { bg: '#2f5bff', d: .01 }), sign('SUNBEDS  1 / 2 🍦', 1.4, .3, { bg: '#fffdf0', font: 'Marker', d: .02 }, 0, 1.25, 0)).at(0, 0, 1.0); s.add(desk_); const pr = s.prop('pr', lab(s, c => c.on('zero') ? '0' : '2 🍦', .9, .5, 0, 3.0, -.4, 0, { c: '#c8202f' })); s.add(pr); const cone = (c) => G(C(.07, 0, .18, '#d9a066', 0, 0, 0, 8), S(.09, c, 0, .22, 0, 1)); const ic = N(40, i => { const m = cone(['#ff8fc0', '#fff3c4', '#8a5a3a', '#7cc4a4'][i % 4]); m.at(-1.35 + (i % 10) * .3, Math.floor(i / 20) * .0, 1.55 + (Math.floor(i / 10)) * .22); s.add(m); return m; }); s.prop('ics', G(B(2.8, .4, .5, '#ffffff@.01', 0, 0, 1.8))); s.add(s.p.ics); const st = [['s7 h:afro/black t:tee/orange l:shorts/navy', -1.6], ['s2 h:pony/brown t:tee/orange l:shorts/navy', 1.6]].map(a => s.extra(a[0], a[1], .3, a[1] < 0 ? 40 : -40, { act: 'nod' })); const qu = mob(s, 1, { x0: -2.6, x1: -1.0, z0: 1.7, n: 5, yaw: 120, seed: 404 }); const ch = s.prop('ch', G(R(.5, .05, .45, '#ff8fc0', 0, .4, 0, .02), R(.5, .5, .05, '#ff8fc0', 0, .45, -.22, .02), ...[-1, 1].flatMap(q => [rod([q * .24, 0, .2], [q * .24, .45, -.2], .02, '#c9ccd4'), rod([q * .24, 0, -.2], [q * .24, .45, .2], .02, '#c9ccd4')])), [0, -.3, .1, 0, 0, 0, 1]).at(0, -6, 0); s.cams.wide = { eye: [0, 2.2, 6.8], look: [0, 1.3, -.4], fov: 43 };
    return (t, c) => { desk_.visible = vis(c, 'biz', 'nobiz'); st.forEach(e => e.visible = c.on('staff') && !c.on('zero')); qu.forEach(e => e.visible = c.on('q') && !c.on('zero') && !c.on('forty')); ic.forEach((m, i) => { m.visible = c.on('forty') && !c.on('sit') && c.cue('forty') > i * .02; const k = c.on('melt') ? eo(c.cue('melt') / 1.6) : 0; m.children[1].scale.set(1 + k * .9, 1 - .8 * k, 1 + k * .9); }); pr.visible = c.on('zero'); if (c.on('sit')) { ch.position.set(1.0, 0, 1.0); ch.visible = true; } beds.forEach((b, i) => b.visible = true); s.P.la.root.visible = c.on('biz') && !c.on('nan_'); };
  },
  shots: `
1 cu kai push | kai:smug+cross | #gull ; #wind:.3
.@sunbed wide crash | kai:proud+hips | #ding ; pop:EVERY SUNBED~yellow~380~140
2 cu kai crash | kai:grin+pinch | !biz ; pop:BUY 1 / SELL 2~green~380~150 ; #cash
3 wide | kai:happy+give | !biz ; #tick ; !q@queue ; #ding@queue ; !staff@staff ; #ding@staff
4 cu la crash | la:sus+pinch | #tick
5 cu kai | kai:star+thumbs | #cash
6 ins ics p20 d.62 crash | - | !forty ; #cash ; pop:+40~green~380~260
.@eat cu kai | kai:sweat+eat | #chew
.@melting ins ics p20 d.55 crash | kai:shock | !melt ; #splash ; #wah
7 wide crash | nan:at>2.4/1.1/-90+walk>1.0/1.15/-10~1.4+smile+hold=ch, kai:sus+look>nan | !nan_ ; #sting ; #whistle
8 cu nan crash | nan:happy+wave+drop | !sit ; #tick
9 wide crash | nan:proud+sit=.42+rest, kai:shock+headhold | !zero ; #slide ; #flatline@zero
.@zero ins pr d1.6 crash | - | #wrong
10 cu kai push | kai:cry+droop | !nobiz ; #tick
.@chair cu nan | nan:grin+drink | #badum
`,
};
D2.S08 = {
  mood: 'neon', title: 'NEVER GET THE TATTOO\n*BEFORE THE OFFER*', end: { mode: 'prob', who: 'dan,tat', arm: ['present', 'thumbs'] }, stk: { qs: [['Two brownies now, or a fair flip for four. Which is worth more?', ['Two now', 'The flip', 'Same'], 2]] }, music: 'trap*.85',
  cast: { dan: ['s1 h:mop/black t:tee/white l:navy', -.65, .3, 40, { to: 'tat' }], tat: ['s2 h:mohawk/pink t:vest/black/slate l:black bare glove:black w:1.2 beard:brown ear:gold', .75, .1, -40, { to: 'dan' }] },
  set(s) {
    s.add(PR.floor(9, 8, '#241c36'), PR.wall(9, 5, '#33264e', 0, -2.6), ...N(12, i => PR.pic((g, w, h) => { g.fillStyle = '#f4ead2'; g.fillRect(0, 0, w, h); block(g, ['★', '♥', '⚓', '☠', '⚡', '☼'][i % 6], w * .1, h * .1, w * .8, h * .8, { font: 'DejaVu Sans', c: ['#c8202f', '#24346b', '#1b1626'][i % 3] }); }, .42, .5, -2.2 + (i % 6) * .88, 2.4 + Math.floor(i / 6) * .7, -2.52)), sign('INK', 1.5, .7, { bg: '#1b1230', c: '#ff4fa0', font: 'Neon', glow: 1 }, 0, 4.2, -2.5), stkLogo(1.0, 2.6, 1.6, -2.5, 0, { bg: '#2f5bff', glow: 1 }), G(R(.7, .14, 1.3, '#c8322b', 0, .5, 0, .06), C(.06, .2, .5, '#8a8d96', 0, 0, 0, 10)).at(-1.6, 0, -.8)); const arm = s.prop('arm', G(R(2.4, .85, .4, '#f0cbb0', 0, 0, 0, .18), texq(2.0, .6, (g, w, h) => { const c = s.ctl(s.now || 0); const cup = c.on('cup'); block(g, "JANE'S TREAT", w * .02, h * (cup ? .1 : .15), w * (cup ? .72 : .96), h * .7, { font: 'Serif', c: '#1f3a6b' }); if (cup) { g.fillStyle = '#e27aa8'; g.beginPath(); g.arc(w * .87, h * .4, h * .2, PI, 0); g.fill(); g.fillStyle = '#8a5a3a'; g.beginPath(); g.moveTo(w * .8, h * .42); g.lineTo(w * .94, h * .42); g.lineTo(w * .92, h * .75); g.lineTo(w * .82, h * .75); g.fill(); g.fillStyle = '#e0383e'; g.beginPath(); g.arc(w * .87, h * .18, h * .06, 0, TAU); g.fill(); } }, 0, .42, .205, 0, { cut: true, dyn: 1, res: 460 }))).at(0, 1.6, 1.0); s.add(arm); const env = s.prop('env', PR.envelope('NO.', { w: .6, seal: '#1b1626' })).at(-.2, 1.9, 1.0); s.add(env);
    s.add(PR.floor(14, 9, '#d8c8b8').at(20, 0, 0), PR.wall(7, 5, '#ffb8d0', 20, -1.6), Q(2.2, 1.5, '#fff3d8!', 20, 1.75, -1.53), sign("JANE'S TREAT", 3.4, .7, { bg: '#1f3a6b', c: '#fff', font: 'Serif' }, 20, 4.1, -1.5), stall(20, -.5, { w: 2.6, c: '#ff8fc0', c2: '#ffffff', tx: 'BAKERY', h: 2.7 }), ...N(8, i => G(R(.18, .1, .18, '#4a2a1a', 0, 0, 0, .02)).at(19.2 + (i % 4) * .52, .96 + Math.floor(i / 4) * .1, -.3))); const qu = mob(s, 2, { x0: 18.3, x1: 21.6, z0: 1.5, dz: .55, dy: 0, n: 6, yaw: 180, seed: 90 }).filter(e => { const k = abs(e.position.x - 20) > .62; e.visible = k; return k; }); s.mark('sh', 20, -1.0, 0); s.cam('shop', [20.1, 2.5, 7.2], [20, 1.75, -.2], 42); s.cams.wide = { eye: [0, 1.8, 6.2], look: [0, 1.4, -.3], fov: 42 };
    return (t, c) => { s.now = t; arm.visible = vis(c, 'arm', 'noarm'); arm.rotation.z = .02 * sin(t * 2); env.visible = vis(c, 'env', 'noenv'); };
  },
  shots: `
1 cu dan push | dan:happy+thumbs | #buzz:.5 ; #ding@Jane
2 cu tat crash | tat:sus+chin | #buzz:.4
3 cu dan | dan:smug+shrug | #tick
4 cu dan crash | dan:sad+droop | !env ; #thud ; #wah
.@scab ins env d1.8 | - | #paper
5 ins arm d.72 crash | - | !noenv ; !arm ; #sting ; #scratch@treat
6 cu dan crash | dan:shock+headhold | !noarm ; #squeak
7 cu tat push | tat:happy+pinch | #ding
.@cupcake ins arm d.72 crash | - | !arm ; !cup ; #pop
8 wide | dan:cringe+look>cam, tat:proud+dust | !noarm ; #wah
9 cu dan push | dan:think+chin | #clock
.@opened cam shop crash | dan:at>sh+proud+present, tat:at>40/0 | #fanfare
10 cam shop | dan:happy+give | #cash ; #cash@traders
11 cu dan crash | dan:grin+pinch | pop:2 OR FLIP FOR 4~yellow~380~140 ; #coin
12 cam shop push | dan:star+cheer | #cash ; conf
.@practice cu dan | dan:smile+shrug | #ding
`,
};
D2.S09 = {
  mood: 'club', title: 'HE GOT THE\n*WRONG GILET BACK*', end: { mode: 'market', who: 'max,boss', arm: ['eat', 'cross'] }, stk: { q: "What's fair on this?", b: 41, k: 43 }, music: 'house', look: { key: [1.1, .7, .95], sky: [.34, .28, .55] },
  cast: { max: ['s2 h:quiff/blond t:shirt/white l:navy f:brown', -.7, .65, 40, { to: 'cl' }], cl: ['s1 h:bun/black t:turtle/black l:black lash wr ear:gold', .75, -1.15, -20, { to: 'max' }], boss: ['s3 h:buzz/grey t:shirt/sky l:char w:1.25 headset', 22.2, .1, -60, { to: 'max' }] },
  set(s) {
    s.add(PR.floor(10, 7, '#2a1a3f'), PR.wall(10, 5, '#3f2456', 0, -2.8), R(3.0, 1.05, .5, '#1b1230', .3, 0, -.6, .03), B(3.1, .05, .6, '#ff4fa0!', .3, 1.05, -.6), sign('KOKO', 2.0, .75, { bg: '#2a0f2a', c: '#ff5a5a', font: 'Anton', glow: 1 }, -.4, 4.2, -2.7), sign('CLOAKROOM', 1.4, .28, { bg: '#1b1230', c: '#fff', font: 'InterX' }, 1.3, 3.4, -2.7), rod([-3, 2.5, -1.9], [3, 2.5, -1.9], .03, '#c9ccd4'), stkPoster("DON'T\nLOSE YOUR\nTICKET", .8, 1.1, 2.3, 3.0 - .4, -2.72)); const gl = (tx) => { const g = G(R(.42, .56, .2, '#0d2a55', 0, -.6, 0, .07), ...N(3, i => B(.43, .015, .21, '#1a2650', 0, -.5 + i * .14, 0)), R(.2, .08, .16, '#1a2650', 0, -.05, 0, .03)); if (tx) g.add(panel(tx, '#ffffff', '#24346b', .38, .13, .02).at(0, -.18, .108)); return g; }; s.add(...N(13, i => gl(['', 'BANK', 'FUND'][i % 3]).at(-2.7 + i * .44, 2.45, -1.9))); s.prop('gg', gl('CITADEL'), [0, .3, .1, 0, 0, 0, 1]).at(0, -6, 0); const ps = s.prop('ps', G(R(.7, 1.0, .04, '#ffffff', 0, -.5, 0, .05), B(.7, .26, .045, '#24346b', 0, .24, 0), texq(.62, .2, (g, w, h) => isFirm('CITADEL') || block(g, 'CITADEL', 0, 0, w, h, { font: 'InterX', c: '#fff' }), 0, .37, .026, 0, { cut: true, res: 500 }), S(.13, '#d9a066', 0, -.02, .01, 1), R(.3, .14, .03, '#24346b', 0, -.32, .02, .03))).at(-.1, 2.0, .5); s.add(ps);
    s.add(PR.floor(10, 8, '#c9ced8').at(20.8, 0, 0), PR.wall(10, 4.6, '#e8ecf2', 20.8, -2.6), ...[-2, 0, 2].map(x => PR.win(20.8 + x, 1.2, -2.52, 0, { w: 1.7, h: 2, city: 1 })), PR.desk(20.4, .65, { w: 1.9, c: '#ffffff' }), ...N(3, i => PR.monitor(PR.chart({ seed: i + 30 }), 19.75 + i * .65, .74, .55, (1 - i) * .25)), G(PR.plate(.2), tube([[-.12, .06, 0], [0, .12, .04], [.12, .06, 0]], .05, '#d9973a')).at(21.2, .74, .8)); const cro = s.prop('cro', G(tube([[-.13, 0, 0], [-.05, .08, 0], [.05, .08, 0], [.13, 0, 0]], .055, '#d9973a')), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); s.add(PR.floor(14, 8, '#8a8f98').at(40, 0, 0), PR.tower(39, -4, { h: 8, w: 3 }), PR.tower(42.4, -5, { h: 10, w: 3, c: '#9aa3b2' }), G(R(1.6, 2.4, .2, '#5a6378', 0, 0, 0, .04), Q(1.3, 2.1, '#bfe0f0', 0, 1.15, .11)).at(40, 0, -1.6)); s.mark('dk', 20.4, -.05, 0); s.mark('pv', 40, .4, 0); s.cam('off', [20.7, 1.7, 5.9], [20.8, 1.35, 0], 42); s.cam('pav', [40, 1.6, 5.6], [40, 1.4, 0], 40); s.cams.wide = { eye: [0, 1.85, 6.4], look: [0, 1.6, -.6], fov: 42 }; const L = s.lk, d = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb], ground: [...L.ground] };
    return (t, c) => { ps.visible = vis(c, 'ps', 'nops'); ps.rotation.y = .5 * sin(t * 2.4); const o = c.on('mon'); L.key = o ? [1.2, 1.15, 1.05] : d.key; L.sky = o ? [.56, .6, .72] : d.sky; L.ground = o ? [.42, .4, .4] : d.ground; L.bgt = o ? [.55, .72, .92] : d.bgt; L.bgb = o ? [.9, .94, .98] : d.bgb; };
  },
  shots: `
1 wide push | cl:tired+wipe, max:happy+dance | #ding ; pop:400 GILETS~yellow~380~160@Four#2
2 cu cl crash | cl:sus+hold=gg | #tick
3 cu max | max:happy+reach+hold=gg | #tick
4 ins ps d1.2 crash | - | !ps ; #scratch ; #sting
.@Citadel cu max crash | max:star+gasp+hold=gg | !nops ; #boom
5 cam off crash | max:at>dk+smug+hips+drop, cl:at>-30/0 | !mon ; #door ; box:Monday~white~330
6 cam off | max:happy+eat+hold=cro | #chew ; #tick@Three
.@mate cu max crash | max:love+heart+drop | #heart ; pop:"MATE"~pink~380~230
7 cu boss crash | boss:angry+pointL | #thud ; #sting@pay
8 cu max crash | max:scared+look>left | #clock
9 cam pav crash | max:at>pv+sad+hold=cro, boss:at>-30/0 | #door ; #thud ; box:11:41 a.m.~white~330
.@croissant cu max | max:sad+show+hold=cro | #wah
10 cu max crash | max:happy+show+hold=cro | #ding
11 cam pav push | max:closed+eat+hold=cro | list:Gilet = breakfast~Practice = lunch^2.8 ; #tick ; #ding@lunch
`,
};
D2.S10 = {
  mood: 'nightin', title: 'THE NIGHT BUS KNOWS\n*MORE THAN YOU*', end: { mode: 'market', who: 'jo,ke', arm: ['headhold', 'eat'] }, stk: { q: "This Friday's floating leg, in £", b: 2, k: 14 }, music: 'lofi*.9', look: { key: [1.35, 1.2, 1.05], sky: [.6, .6, .74] },
  cast: { jo: ['s6 h:braids/black t:puffer/char l:black lash', -.62, .35, 20, { to: 'ke', seat: .45, base: 'sit' }], ke: ['s4 h:ring/black t:sweater/rust l:tan mo:black w:1.15', .62, .35, -20, { to: 'jo', seat: .45, base: 'sit' }], wo: ['s1 h:bob/pink t:dress/silver/black lash lips:pink'.replace('silver', 'grey'), .15, -.95, 0, { to: 'ke', seat: .45, base: 'sit' }] },
  set(s) {
    s.add(PR.floor(3.6, 8, '#3a4058'), PR.wall(3.6, 3, '#c8202f', 0, -3.2), ...[-1, 1].flatMap(q => [B(.08, 1.0, 8, '#c8202f', q * 1.8, 0, 0), B(.08, .35, 8, '#c8202f', q * 1.8, 2.4, 0), ...N(5, i => B(.1, 1.4, .08, '#c8202f', q * 1.8, 1, -3 + i * 1.6))]), B(3.6, .08, 8, '#e8e4dc', 0, 2.75, 0), ...[-1, 1].map(q => PR.tubeL(q * .8, 2.7, -.4, 1.4)), ...[[-.65, .0], [.65, .0], [-.65, -1.3], [.65, -1.3], [-.65, -2.4], [.65, -2.4]].map(p => G(R(.95, .12, .5, '#24346b', 0, .34, .15, .04), R(.95, .75, .12, '#2f4a9a', 0, .38, -.14, .05), rod([-.42, 1.15, -.14], [.42, 1.15, -.14], .025, '#ffd23f')).at(p[0], 0, p[1])), ...[-1, 1].map(q => rod([q * .12, 0, -.5], [q * .12, 2.75, -.5], .02, '#ffd23f')).slice(0, 1), stkPoster('YOUR STOP:\nPRACTICE', 1.1, .8, 0, 2.55, -3.1)); const ex = [[-.65, -1.25, 's7 h:afro/black t:tee/orange l:navy'], [-.4, -2.35, 's2 h:quiff/brown t:shirt/teal l:navy'], [.75, -2.35, 's8 h:long/black t:sweater/gold l:navy']].map(a => s.extra(a[2], a[0], a[1], 0, { sit: .45 })); const L_ = N(14, i => { const m = B(.02, .3, .5, i % 2 ? '#ffd98a!' : '#8fc3ff!', (i % 2 ? 1 : -1) * 2.6, 1.3 + (i % 3) * .4, 0); s.add(m); return m; }); s.prop('keb', G(C(.09, .04, .28, '#e8c998', 0, 0, 0, 10), ...N(6, i => S(.035, ['#8a4a2a', '#5fb04a', '#e0383e'][i % 3], cos(i) * .05, .29, sin(i) * .05, 0))), [0, -.12, .06, 0, 0, 0, 1]).at(0, -6, 0); const row = (y, fx) => N(4, i => { const g = fx ? G(R(.24, .2, .12, '#e0383e', 0, 0, 0, .03), ...N(5, j => B(.03, .14, .03, '#f2c14e', -.08 + j * .04, .16, 0))) : [G(R(.32, .07, .18, '#8a3a2a', 0, .05, 0, .05), PR.plate(.2)), G(poly([[-.12, 0], [.12, 0], [.06, .1], [-.06, .1]], .06, '#f2c14e', 0, .05, 0)), G(S(.13, '#e8c998', 0, .12, 0, 1)), G(C(.13, .13, .05, '#ffd873', 0, .04, 0, 12))][i]; g.at(-.75 + i * .5, y, .9); s.add(g); return g; }); const A = row(2.15, 1), Bb = row(1.65, 0); const la = s.prop('la', sign('FIXED', .6, .2, { bg: '#1f9d55', c: '#fff', font: 'InterX', d: .02 }, -.5, 2.6, .9)), lb = s.prop('lb', sign('FLOATING', .8, .2, { bg: '#2f5bff', c: '#fff', font: 'InterX', d: .02 }, .4, 2.6, .9)); s.add(la, lb); s.cams.wide = { eye: [0, 1.75, 5.6], look: [0, 1.4, -.4], fov: 42 };
    return (t, c) => { L_.forEach((m, i) => m.position.z = ((i * 1.3 + t * 7) % 9) - 5); A.forEach((m, i) => m.visible = c.on('fx') && c.cue('fx') > i * .25); Bb.forEach((m, i) => { m.visible = c.on('fl') && c.cue('fl') > i * .25; m.rotation.y = t + i; }); la.visible = c.on('names'); lb.visible = c.on('names'); if (c.on('end_')) { [...A, ...Bb, la, lb].forEach(m => m.visible = false); } s.cams.wide.eye[1] = 1.75 + .008 * sin(t * 13); };
  }, hold0: { ke: 'keb' },
  shots: `
1 wide push | jo:tired+rest, ke:smile+eat+hold=keb, wo:bored | #engine ; box:3:00 a.m.~white~330
.@kebab cu ke crash | ke:happy+eat+hold=keb | #chew
2 cu ke | ke:sus+hold=keb | #ding
.@swap cu ke crash | ke:smug+hold=keb | #sting
3 cu jo crash | jo:nerv+shrug | #squeak
4 wide crash | jo:cringe, ke:flat, wo:shock+look>jo | #flatline ; #bell
5 cu ke push | ke:smile+present | #tick
.@chips wide crash | ke:proud+present, jo:sus+look>up | !fx ; #pop ; #pop@Friday ; #pop@Same
6 wide | ke:happy+present, jo:think+chin | !fl ; #pop ; #ding@steak ; #wah@crisp
7 cu jo | jo:sus+chin | #tick
8 cu ke crash | ke:happy+shrug | #tick
.@So two jo,ke | ke:smile+give, jo:smile+give | #ding
9 wide crash | jo:wow+gasp, ke:proud+dust, wo:happy+clap | !names ; #fanfare ; #tick@fixed ; #tick@floating
10 cu wo | wo:smug+cross | !end_ ; #badum
11 wide push | jo:laugh+clap, ke:happy+bow, wo:happy+clap | #cheer:.5 ; #horn
`.replace('ke:happy+bow', 'ke:happy+wave'),
};
wear(D2, {
  S01: { tom: { torso: [() => fband('OPTIVER')], head: [() => fpanel('OPTIVER', .46, .17).at(0, .21, .27)] } },
  S02: { unc: { torso: [() => fpanel('JANE STREET', .5, .36, .04, 'JANE\nSTREET').at(0, .42, .26)] } },
  S07: { kai: { torso: [() => fband('FLOW TRADERS')] } },
  S09: { max: { torso: [() => G(...[-1, 1].map(q => R(.2, .6, .52, '#0d2a55', q * .23, -.04, 0, .05)), fband('CITADEL', { z: .255, r: .33, w: .54 }))], when: c => c.on('mon') } },
  S10: { jo: { torso: [() => fband('JANE STREET')], head: [() => fbobble('JANE STREET')] } },
});
export default D2;
