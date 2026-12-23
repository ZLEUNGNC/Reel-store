import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const max0 = x => Math.max(0, x);
// a table-top stadium: fill(c) gives 0..1, mode 'corner' keeps only one corner lit
const stadium = (s, k, left) => { const g = G(); const W = 1.16, H = .86; g.add(R(W * .56, .05, H * .5, '#4fae4a', 0, 0, 0, .01), ...N(5, i => B(W * .056, .052, H * .5, '#5fc05a', -W * .22 + i * W * .112, .001, 0)), B(.01, .055, H * .5, '#fff', 0, .001, 0)); const tex = (w, h, seed) => texq(w, h, (c2, w2, h2) => { const c = s.ctl(s.now || 0); const f = cl(max0(c.cue('s' + k + 'a')) / .9); const go = c.on('home'), gq = c.cue('home'); c2.fillStyle = '#c8202f'; c2.fillRect(0, 0, w2, h2); const nx = Math.round(w * 34), ny = 7; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const r = ((x * 73 + y * 151 + seed * 37) % 97) / 97; let on = r < f; if (go) { on = left && seed === 1 && x < 5 && y > 3 ? true : r > gq / 1.1; } if (!on) continue; c2.fillStyle = ['#ffd23f', '#5fb0ff', '#ffffff', '#4be08a', '#ff8fc0', '#ff8a3a', '#1b1626'][(x * 7 + y * 3 + seed) % 7]; c2.fillRect((x + .12) * w2 / nx, (y + .12) * h2 / ny, w2 / nx * .76, h2 / ny * .76); } }, 0, 0, 0, 0, { dyn: 1, res: 260 }); const st = (w, x, z, ry, sd) => { const q = G(tex(w, .4, sd).rx(-.8).at(0, .17, .0), R(w + .04, .36, .05, '#dfe5ee', 0, 0, -.16, .02), B(w + .06, .03, .07, '#ffffff', 0, .37, -.17)); return q.at(x, 0, z).ry(ry); }; g.add(st(W * .72, 0, -H * .42, 0, 1), st(W * .72, 0, H * .42, PI, 2), st(H * .62, -W * .42, 0, PI / 2, 3), st(H * .62, W * .42, 0, -PI / 2, 4), tube([[-W * .5, .3, -H * .5], [-W * .28, .78, -H * .5], [0, .95, -H * .5], [W * .28, .78, -H * .5], [W * .5, .3, -H * .5]], .022, '#ffffff')); return g; };
D2.X01 = {
  mood: 'day', title: '4 FULL WEMBLEYS.\n*1 CORNER.*', end: { mode: 'streak', who: 'n', arm: ['present'] }, stk: { from: 1, to: 42 }, music: 'stadium',
  cast: { n: ['s2 h:quiff/ginger t:sweater/navy/white txt:GOLDMAN l:grey headset scarf:red', 0, -.7, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(14, 9, '#5aa84a'), ...N(7, i => B(1, .012, 9, i % 2 ? '#66b455' : '#5aa84a', -3 + i, 0, 0)), PR.wall(14, 5.4, '#7fc4f0', 0, -3.4), stkLogo(2.2, 0, 4.2, -3.3, 0, { bg: '#2f5bff', glow: 1 }), ...[-1, 1].map(q => PR.spot(q * 2.4, 5.2, -2, q * .6, 0, '#ffffff', { op: .09 })), R(2.7, .8, 2.3, '#2a6b34', 0, 0, .95, .05)); const S4 = [[-.64, .4], [.64, .4], [-.64, 1.42], [.64, 1.42]].map((p, i) => { const m = stadium(s, i + 1, i === 3); m.at(p[0], .8, p[1]); s.add(m); return m; }); s.prop('tab', G(B(3.4, .5, 2.2, '#ffffff@.01', 0, .8, .95))); s.add(s.p.tab); s.prop('crn', G(B(.4, .3, .2, '#ffffff@.01', .5, .85, 1.2))); s.add(s.p.crn); const nm = N(4, i => { const m = sign(['WEMBLEY 1', 'WEMBLEY 2', 'WEMBLEY 3', 'WEMBLEY 4'][i], .7, .16, { bg: '#fffdf0', font: 'InterX', d: .02 }); m.at([-.64, .64][i % 2], .62, 2.12); m.visible = i > 1; s.add(m); return m; }); const pie = N(24, i => { const m = G(C(.17, .13, .1, '#d9a35a', 0, 0, 0, 12), C(.175, .175, .03, '#c08040', 0, .1, 0, 12)); s.add(m); return m; }); s.cam('tp', [0, 6.0, 4.6], [0, .9, .75], 42); s.cam('s4', [.64, 3.0, 3.4], [.64, .85, 1.35], 38); s.cam('co', [.35, 1.9, 2.2], [.34, .95, 1.08], 32); s.cams.wide = { eye: [0, 3.1, 6.2], look: [0, 1.5, 0], fov: 42 };
    return (t, c) => { s.now = t; const q = c.cue('pie'); pie.forEach((m, i) => { m.visible = q >= 0 && q < 2.2; m.position.set(-1.5 + (i * .77 % 3), 5 - Math.max(0, q - (i % 8) * .06) * 4.2 + (i % 5) * .4, -.2 + (i % 4) * .5); m.rotation.set(q * 3 + i, 0, q * 2); }); };
  },
  shots: `
1 cu n push | n:happy+megaphone | #whistle ; #cheer:.4
.@Let's wide crash | n:evil+rub | #boom
2 cam tp crash | n:happy+present | !s1a ; #count ; #cheer:.6@Full ; pop:90,000~yellow~200~190
3 cam tp | n:happy+pointL | !s2a ; #cheer:.5 ; !s3a@Third ; #cheer:.6@Third
.@Third wide crash | n:shock+bothup | #boom ; pop:270,000~yellow~200~190
4 cam tp crash | n:shock+headhold | !s4a ; #cheer ; #boom@Full
5 cu n crash | n:wow+headhold | pop:360,000~red~380~200 ; #boom
.@pies wide crash | n:happy+bothup | !pie ; #pop ; #laugh:.4
6 cu n push | n:smile+pointcam | #clock
.@go cam tp crash | n:flat+wave | !home ; #whoosh ; #rumble ; #wah
7 cam s4 crash | n:flat | #flatline:.4
.@That's cam co crash | - | #ding ; #ding@corner
8 cam co push | - | #squeak ; #clock:.4
9 cu n crash | n:flat+stop | #tick
.@being cu n crash | n:smug+pinch | #whistle@kick-off
`,
};
D2.X02 = {
  mood: 'day', title: 'WHAT CAN YOU DO\n*IN 6 SECONDS?*', end: { mode: 'oa', who: 'n', arm: ['thumbs'] }, stk: { qs: [['15% of 320', ['45', '48', '52', '36'], 1], ['17 × 6', ['96', '102', '112', '108'], 1]], per: .9 }, music: 'chip', look: { bgt: [.42, .3, .85], bgb: [.95, .6, .85] },
  cast: { n: ['s8 h:bob/black t:hoodie/orange/white txt:OPTIVER l:navy lash f:white', 0, .35, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(12, 8, '#7a5ad0'), PR.wall(12, 5.4, '#9a7af0', 0, -2.6), ...N(14, i => R(.7, .7, .06, i % 2 ? '#a88af8' : '#8f6fe6', -3 + (i % 7) * 1.0, .4 + Math.floor(i / 7) * 1.0, -2.55, .06)), stkLogo(1.5, 0, 4.55, -2.5, 0, { bg: '#2f5bff', glow: 1 })); const ring = s.prop('ring', G(C(1.15, 1.15, .1, '#2a1f5a', 0, 0, 0, 36).rx(PI / 2), ...N(24, i => { const a = i * TAU / 24; return R(.1, .22, .08, '#ffffff!', sin(a) * .95, cos(a) * .95 - .11, .08, .02).rz(-a); }))).at(0, 3.0, -2.3); s.add(ring); const dg = PR.digi(t => { const c = s.ctl(t); const K = ['a1', 'a2', 'a3', 'a4', 'a5']; let q = -1; for (const k of K) if (c.on(k)) q = c.cue(k); return q < 0 ? '6' : String(Math.max(0, 6 - Math.floor(q * (c.on('a5') ? 1 : 2.2)))); }, .9, .9, 0, 2.55, -2.12, 0, { bg: '#2a1f5a', c: '#ffd23f', font: 'InterX' }); s.add(dg); const ticks = ring.children.slice(1); const cr = s.prop('cri', G(R(.3, .4, .12, '#e0383e', 0, -.2, 0, .05), texq(.24, .16, (g, w, h) => block(g, 'CRISPS', 0, 0, w, h, { font: 'InterX', c: '#ffd23f' }), 0, 0, .065, 0, { cut: true })), [0, .02, .08, 0, 0, 0]).at(0, -6, 0); const flk = N(16, i => { const m = C(.07, .07, .012, '#ffd98a', 0, 0, 0, 9); s.add(m); return m; }); const ph = s.prop('phx', PR.phone('oa', 0, 0, 0, { h: .3 })); s.add(ph); const mt = s.prop('mut', G(R(.95, .95, .06, '#e0383e', 0, -.475, 0, .47), R(.2, .4, .05, '#ffffff', 0, -.1, .04, .1), rod([0, -.12, .05], [0, -.28, .05], .025, '#ffffff'), rod([-.3, .3, .08], [.3, -.3, .08], .04, '#ffffff'))).at(0, 2.75, .2); s.add(mt); const q1 = s.prop('qq', PR.monitor((g, w, h) => { const t = s.now || 0, c = s.ctl(t); U.screen(g, w, h, 'oa', c.on('ans') ? .7 : .1, { qs: [['15% of 320', ['45', '48', '52', '36'], 1]], per: 9, nohead: 1, ...(c.on('ans') ? { per: 1 } : {}) }); }, 0, 1.95, .1, 0, { w: 1.55, h: 1.3, stand: 0 })); s.add(q1); const sp = N(14, i => { const m = S(.03, '#d8f0ff', 0, 0, 0, 0); s.add(m); return m; }); s.cams.wide = { eye: [0, 1.85, 5.9], look: [0, 1.85, -.3], fov: 42 };
    return (t, c) => { s.now = t; const K = ['a1', 'a2', 'a3', 'a4', 'a5']; let q = -1; for (const k of K) if (c.on(k)) q = c.cue(k); const f = cl(q / (c.on('a5') ? 6 : 2.7)); ticks.forEach((m, i) => m.visible = q < 0 || i / 24 >= f); flk.forEach((m, i) => { const w = c.cue('burst'); m.visible = w >= 0 && w < 1.2; const a = i * 2.4; m.position.set(cos(a) * w * 1.6, 1.35 + (1.8 + (i % 4) * .4) * w - 4 * w * w, .6 + sin(a) * w); m.rotation.set(w * 9 + i, i, w * 7); }); const d = c.cue('ph'); ph.visible = d >= 0 && !c.on('noph'); if (d >= 0) { const z = c.on('dr2') ? Math.max(.16, 1.25 - c.cue('dr2') ** 2 * 5) : c.on('ct') ? 1.25 : Math.max(.55, 1.4 - d * d * 3.2); ph.position.set(.28, z - .15, .75); ph.rotation.set(-.3, 0, c.on('ct') && !c.on('dr2') ? 0 : d * 7); } mt.visible = vis(c, 'mt', 'nomt'); q1.visible = vis(c, 'qq', 'noqq'); sp.forEach((m, i) => { const w = Math.min(...['z1', 'z2'].map(k => c.on(k) ? c.cue(k) : 9)); m.visible = w < .6; m.position.set((i % 5 - 2) * .12 * (1 + w * 5), 1.45 + (i % 3) * .05 - w * .5, .65 + w * 2.6); }); };
  },
  shots: `
1 wide push | n:smile+shrug | #clock ; #tick@six
2 cu n crash | n:cringe+gasp | !a1 ; !z1 ; #splash ; #pop
.@Twice cu n crash | n:ko+gasp | !z2 ; #splash ; #squeak
3 wide crash | n:rage+pull+hold=cri | !a2 ; #chew
.@easy cu n crash | n:happy+eat+hold=cri | !burst ; #pop ; #chew
4 wide crash | n:shock+reach+drop | !a3 ; !ph ; #whoosh ; !ct@catch ; #ding@catch
.@amazing cu n crash | n:proud+cheer | #fanfare
.@drop#2 wide crash | n:shock+headhold | !dr2 ; #crash ; #wah
5 cu n crash | n:flat+ears | !noph ; !a4 ; #beep2
.@mute wide crash | n:flat+talk1 | !mt ; #badum
6 cu n crash | n:smug+pointcam | !nomt ; #sting
.@Fifteen ins qq d1.1 crash | n:focus+chin | !a5 ; !qq ; #clock ; #tick@three
7 ins qq d1 crash | n:happy+pointup | !ans ; #ding ; #fanfare
8 cu n crash | n:smile+pinch | !noqq ; pop:6 SECONDS~orange~380~170 ; #tick
.@Then wide | n:nerv+count | !a5 ; #tick ; #tick@Then#2 ; #boom@Eighty ; pop:×80~orange~200~260@Eighty
9 cu n push | n:cry+headhold | #heart
.@By wide crash | n:smug+dust | pop:DAY 30~green~200~200 ; #ding
.@sneeze cu n crash | n:happy+gasp | !z1 ; #splash
`,
};
const giraffe = () => G(R(.95, .7, .5, '#f0b84a', 0, 1.9, 0, .1), ...[-1, 1].flatMap(q => [-.35, .35].map(x => C(.07, .08, 1.95, '#e0a53a', x, 0, q * .16, 8))), R(.28, 2.2, .26, '#f0b84a', .45, 2.3, 0, .06).rz(-.15), R(.5, .3, .28, '#f0b84a', .95, 4.45, 0, .07), ...[-1, 1].flatMap(q => [C(.025, .025, .22, '#8a5a2a', .82, 4.74, q * .08, 6), S(.045, '#8a5a2a', .82, 4.98, q * .08, 1), S(.04, '#1b1626', 1.02, 4.65, q * .15, 1)]), ...N(12, i => R(.16, .16, .02, '#a5682a', -.35 + (i % 4) * .22, 2.0 + Math.floor(i / 4) * .2, .255, .03)), ...N(6, i => R(.13, .16, .02, '#a5682a', .48 + i * .055, 2.7 + i * .3, .14, .03)));
D2.X03 = {
  mood: 'day', title: '115,000 CVS vs\n*ONE SANDWICH*', end: { mode: 'cv', who: 'n', arm: ['eat'] }, stk: { from: 40, to: 88 }, music: 'quirky*1.05',
  cast: { n: ['s1 h:curly/ginger t:shirt/teal/white txt:CITADEL l:navy f:brown beard:ginger', .45, 1.3, -15, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(40, 20, '#9aa0ac'), B(40, .02, 1.2, '#e8e4dc', 0, 0, 2.6), ...N(7, i => PR.tower(-9 + i * 3, -9, { h: 6 + (i * 5 % 4), c: ['#8aa0c0', '#a0a8c8', '#7a94b8'][i % 3], seed: i })), ...N(4, i => PR.cloud(-4 + i * 3, 8 + i * 1.2, -12, 1.3))); s.prop('cvx', held('CV', .3, .4, { font: 'Serif' }), GP).at(0, -6, 0); const pile = s.prop('pile', G(B(1.0, 1, 1.3, '#fffdf6'))); s.add(pile); const lines = N(46, i => { const m = B(1.02 + (i % 3) * .03, .02, 1.32, i % 2 ? '#d8d2c0' : '#c4bda8', (i % 4 - 1.5) * .012, .12 + i * .25, 0); s.add(m); return m; }); const top = G(R(1.0, .02, 1.3, '#ffffff', 0, 0, 0, .005), texq(.8, 1.1, PR.paperTex('cv', { name: 'CV' }), 0, .025, 0, 0, {}).rx(-PI / 2)); s.add(top); const px = -1.05; const yb = s.extra('s1 h:mop/brown t:tee/yellow l:navy', -.05, -.1, 0, { act: 'look' }), dad = s.extra('s1 h:bald t:sweater/green l:tan mo:brown', .75, -.4, 0, { act: 'nod' }); const gr = giraffe().at(1.2, 0, -.8); s.add(gr); const b1 = PR.bus(0, 0, { num: '29', dest: 'CV PILE' }), b2 = PR.bus(0, 0, { num: '38', dest: 'STILL GOING' }); const BH = new THREE.Box3().setFromObject(b1).max.y; const bs = [b1, b2].map((b, i) => { const m = G(b); b.position.set(0, 0, 0); m.scale.setScalar(4.38 / BH); m.at(2.2, i * 4.4, -2.6); s.add(m); return m; }); const hs = s.prop('hs', lab(s, (c, t) => (h_(c) < 11.4 ? h_(c).toFixed(1) : '11.5') + ' m', 1.5, .5, 0, 0, 0, 0, { bg: '#0e1330', c: '#ffd23f' })); s.add(hs); const h_ = c => { const seg = [['p0', .05, 1.7], ['p1', 1.7, 1.9], ['p2', 1.9, 5.0], ['p3', 5.0, 8.8], ['p4', 8.8, 11.5]]; let h = .05; for (const [k, a, b] of seg) if (c.on(k)) h = lerp(a, b, eo(c.cue(k) / (k === 'p4' ? 1.4 : 1.1))); return h; }; const sand = s.prop('snd', G(PR.plate(.3), R(.4, .06, .4, '#e8c998', 0, .03, 0, .03), R(.42, .02, .42, '#5fb04a', 0, .09, 0, .01), R(.38, .025, .38, '#ffb8a8', 0, .11, 0, .01), R(.4, .06, .4, '#e8c998', 0, .135, 0, .03), stkLogo(.32, 0, .4, 0, 0, { bg: '#2f5bff', d: .01 }), rod([0, .18, 0], [0, .4, 0], .008, '#c98a4a'))).at(20, .95, .6); s.add(sand, PR.floor(12, 9, '#c89a6a').at(20, 0, 0), PR.wall(12, 4.6, '#f0d8a0', 20, -2.4), PR.table(1.4, .8, .95, '#8a5a34', { x: 20, z: .5 }), sign('THE ONES WHO GOT IN', 2.3, .4, { bg: '#1b1626', c: '#ffd23f', font: 'InterX' }, 20, 3.1, -2.3), stkPoster('BE ON THE\nRIGHT PILE.', .9, 1.1, 21.6, 2.7, -2.32)); s.mark('sm', 20.85, .1, -25); const gi = giraffe(); gi.scale.setScalar(.55); gi.at(19.0, 0, -1.2); s.add(gi); const tie = poly([[-.05, 0], [.05, 0], [.08, -.4], [0, -.5], [-.08, -.4]], .03, '#c8202f', 19.33, 1.95, -1.0); s.add(tie); const V_ = (y, d) => ({ eye: [.1, y * .5 + 1.1, d], look: [-.05, y * .5 + .35, -.6], fov: 44 }); s.cam('a', [0, 1.7, 6.3], [-.1, 1.25, 0], 42); s.cam('b', [.2, 3.0, 11.5], [.1, 2.9, -.5], 44); s.cam('c', [.4, 5.2, 21], [.4, 5.4, -.5], 44); s.cam('dd', [20.1, 1.75, 5.4], [20.1, 1.6, 0], 42); s.cam('up', [-1.9, 1.0, 4.2], [-.9, 7.5, -.4], 58); s.cams.wide = s.cams.a;
    return (t, c) => { s.now = t; const h = h_(c); pile.position.set(px, 0, -.1); pile.scale.y = h; lines.forEach((m, i) => { m.position.x = px + (i % 4 - 1.5) * .012; m.position.z = -.1; m.visible = .12 + i * .25 < h; }); top.position.set(px, h, -.1); yb.visible = c.on('who1'); dad.visible = c.on('who2'); gr.visible = c.on('p2'); bs[0].visible = c.on('p3'); bs[1].visible = c.on('bus2'); const far = c.on('p3') ? 2.2 : c.on('p2') ? 1.3 : .9; hs.visible = c.on('p0') && !c.on('sand'); hs.scale.setScalar(far); hs.position.set(px + (c.on('p3') ? 0 : .25), h + .25 * far, .2); gi.visible = tie.visible = c.on('gi'); };
  },
  shots: `
1 cam a push | n:smile+show+hold=cvx | #paper
.@Now cam a crash | n:star+bothup+drop | !p0 ; #slideup ; #paper
2 cam a crash | n:at>1.05/1.3/-25+smug+pointL | !who1 ; !p1 ; #ding ; !who2@dad ; #ding@dad
.@giraffe cam b crash | n:shock+look>up | !p2 ; #slideup ; #boom
3 cam b | n:wow+look>up | #slideup
.@double-decker cam c crash | n:look>up | !p3 ; #horn ; #boom ; !bus2@bus,#2 ; #horn@bus,#2
4 cam up crash | - | !p4 ; #slideup ; #boom@metres
.@Over cam c crash | n:headhold | #boom ; pop:115,000~yellow~200~210
5 cu n crash | n:flat+pinch | #scratch
6 cam dd crash | n:at>sm+present+smile | !sand ; #ding ; #badum
7 ins snd d2.2 crash | n:cringe | #squeak ; pop:3.5 cm~yellow~380~250@three
8 cam dd crash | n:sad+heart | !gi ; #wah
.@Lovely cu n | n:smile+shrug | #badum
9 cam c crash | n:at>1.05/1.3/-25+rest | #wind
.@right ins snd d2 crash | n:at>sm+smile+present | #ding
`,
};
export default D2;
