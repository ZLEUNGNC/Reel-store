import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
D2.O01 = {
  mood: 'day', title: 'WHEN WAS THE POND\n*HALF FULL?*', end: { mode: 'puzzle', who: 'you,m', arm: ['present', 'headhold'] }, stk: { q: 'A lily pad doubles daily. Full on day 48. Half full on…', a: ['Day 24', 'Day 47', 'Day 36'], ok: 1 }, music: 'lofi', look: { bgt: [.55, .8, .78], bgb: [.9, .97, .86] },
  cast: { m: ['s1 h:curly/ginger t:hoodie/mustard l:navy'.replace('mustard', 'gold'), -1.0, 1.55, 40, { to: 'you' }], you: ['s6 h:braids/black t:sweater/forest l:tan lash ear:gold', 1.0, 1.55, -40, { to: 'm' }] },
  set(s) {
    s.add(PR.floor(16, 4, '#b98b62').at(0, 0, 2.6), C(2.7, 2.7, .1, '#3f8fa8', 0, -.12, -1.2, 28), T(2.75, .16, '#c9c2b0', 0, 0, -1.2, 30).rx(PI / 2), ...N(5, i => G(rod([0, 0, 0], [0, 5, 0], .05, '#ffffff'), B(3.2, .06, .06, '#fff', 1.6, 4.9, 0)).at(-6 + i * 3, 0, -5)), Q(20, 6, '#cfeee6', 0, 3, -5.2), ...N(6, i => PR.plant(-3.4 + i * 1.36, -4.2 + (i % 2) * .3, { h: 1.8 + (i % 3) * .4, c: ['#2f7d3e', '#4f9a4a', '#1f6b4a'][i % 3], seed: i + 3 })), stkPoster('DAY 48', .7, .95, 2.5, 2.6, -4.9), PR.bench(-2.4, .9, { c: '#7a5236', ry: .6 })); const pads = []; const r = rng(48); for (let i = 0; i < 64; i++) { const a = i * 2.4, q = Math.sqrt((i + .5) / 64) * 2.45; const m = G(C(.36, .36, .03, i % 3 ? '#4f9a3a' : '#6ab54a', 0, 0, 0, 9), i % 7 === 0 && S(.09, '#ff9ac8', 0, .08, 0, 1)); m.at(cos(a) * q, .0 + (i % 4) * .008, -1.2 + sin(a) * q).ry(r() * 6); s.add(m); pads.push(m); } const fr = G(S(.2, '#6cc24a', 0, .16, 0, 1).sc(1.1, .85, 1), ...[-1, 1].map(q => G(S(.075, '#6cc24a', 0, 0, 0, 1), S(.05, '#fff', 0, .01, .04, 1), S(.028, '#111', 0, .01, .08, 0)).at(q * .1, .33, .06)), R(.24, .02, .03, '#2f6a1f', 0, .13, .19, .008), ...[-1, 1].map(q => S(.09, '#5aa83c', q * .2, .07, .05, 0))); const frog = s.prop('frog', fr).at(.05, .04, .55).sc(1.35); s.add(C(.38, .38, .03, '#6ab54a', .05, .01, .55, 9)); const day = s.prop('day', lab(s, c => c.on('d40') ? 'DAY 40' : c.on('d46') ? 'DAY 46' : c.on('d47') ? 'DAY 47' : 'DAY 48', 1.3, .46, 0, 2.9, -1.2, 0, { c: '#1f4a34' })); s.add(day); s.cams.wide = { eye: [0, 2.6, 7.2], look: [0, 1.25, -.4], fov: 42 }; s.cam('pond', [0, 4.6, 5.2], [0, .5, -1.0], 46);
    return (t, c) => { const n = c.on('d40') ? 1 : c.on('d46') ? 16 : c.on('d47') ? 32 : c.on('grow') ? Math.min(64, 2 ** Math.floor(c.cue('grow') / .32)) : 64; pads.forEach((p, i) => p.visible = i < n); const f = s.speaker(t); fr.scale.set(1.35, 1.35 * (1 + (f && f.who === 'frog' ? .12 * sin(t * 24) : .03 * sin(t * 3))), 1.35); };
  }, vfx: { frog: 'boss' },
  shots: `
1 cam pond push | m:at>9/9, you:at>-9/9 | !grow ; #pop ; #pop@every ; #pop@day#2
.@covers cam pond crash | - | #splash:.5 ; pop:DAY 48: FULL~white~380~150
.@half cam pond | - | pop:HALF?~yellow~380~240 ; #clock
2 cu m crash | m:at>-1/1.55/40+smug+pinch, you:at>1/1.55/-40+flat | pop:24~white~380~260 ; #tick
3 cu you push | you:smug+cross | pop:47~green~380~280 ; #ding
4 cu m crash | m:shock+gasp2 | #scratch
5 cam pond crash | - | !d47 ; #tick
.@quarter cam pond | - | !d46 ; #tick ; pop:A QUARTER~yellow~380~180
6 cu m | m:think+chin | #clock
7 cam pond crash | - | !d40 ; #flatline:.5 ; pop:0.4%~red~380~220
.@You cu you | you:smile+shrug | #tick
8 ins frog p6 d1.4 crash | - | #thud
9 cam pond push | - | !grow ; #rumble:.4 ; #pop
.@everything wide crash | m:scared+headhold, you:grin+present | #boom
`,
};
D2.O02 = {
  mood: 'night', title: '17 MINUTES.\n*4 MATES. 1 TORCH.*', end: { mode: 'puzzle', who: 'you,m', arm: ['proud', 'gasp'].map((x, i) => i ? x : 'cross') }, stk: { q: '1, 2, 5 and 10 minutes. One torch. Fastest?', a: ['19 min', '17 min', '15 min'], ok: 1 }, music: 'horror', look: { key: [.6, .85, .8], bgt: [.05, .09, .12], bgb: [.16, .3, .26] },
  cast: { m: ['s2 h:spiky/blond t:puffer/red l:navy f:white', -.55, .5, 25, { to: 'you' }], you: ['s4 h:pony/black t:puffer/yellow/black l:char lash', .5, .5, -25, { to: 'm' }], five_: ['s7 h:afro/black t:sweater/purple l:slate', -1.35, 0, 30, { to: 'you' }], ten_: ['s1 h:ring/grey t:vest/tan/white l:brown g w:1.25', 1.4, 0, -30, { to: 'm' }], z: ['s3 h:wild/dark t:shirt/olive l:char bags', -9, 0, 60, { to: 'cam', arm: 'reach2' }] },
  set(s) {
    s.P.z.root.traverse(o => { if (o.isMesh && !o.material.tex) { const m = o.material; o.material = { ...m, r: m.r * .6, g: Math.min(1, m.g * 1.15), b: m.b * .7 }; } }); s.add(PR.floor(8, 6, '#3a4a3a').at(0, 0, 0), tomb(-2.6, -1.8, 'RIP\nNOTES'), tomb(2.5, -1.6, 'RIP\nCV'), ...N(5, i => PR.tree(-3.6 + i * 1.9, -3.4, { h: 3, c: '#2a3a2a', tr: '#2a1d15' })), S(.7, '#eef4d0!', 1.6, 5.4, -9, 2)); s.add(PR.floor(4, 5, '#4a5e4a').at(16.9, 0, 0), PR.floor(4, 5, '#4a5e4a').at(23.1, 0, 0), bridge(2.2, 1.2, '#7a5a3a', 9).at(20, 0, 0), B(7, .1, 6, '#0a1418', 20, -3.2, 0), ...N(3, i => PR.tree(23.2 + i, -1.8, { h: 2.4, c: '#2a4a3a' }))); const who = [['1', '#e0383e', 's2 h:spiky/blond t:puffer/red l:navy f:white'], ['2', '#e3a12e', 's4 h:pony/black t:puffer/yellow l:char'], ['5', '#6a3fa0', 's7 h:afro/black t:sweater/purple l:slate'], ['10', '#c8a57a', 's1 h:ring/grey t:sweater/tan l:brown w:1.25']]; const bb = who.map(w => { const e = s.extra(w[2], 0, 0, 0, { sc: .85, act: 'walk' }); const g = sign(w[0], .4, .32, { bg: w[1], c: '#fff', font: 'InterX', d: .02 }); s.add(g); e.g = g; return e; }); const tch = G(C(.03, .05, .2, '#c9ccd4', 0, 0, 0, 8), S(.07, '#fff3a0!', 0, .22, 0, 1)); s.add(tch); s.prop('tc', tch); const glow = S(.5, '#ffe890+@.18', 0, 0, 0, 2); s.add(glow); const clk = s.prop('clk', lab(s, (c, t) => { const st = [[0, 'a0'], [2, 's1'], [3, 's2'], [13, 's3'], [15, 's4'], [17, 's5']]; let v = 0; for (const [n, k] of st) if (c.on(k)) v = n; return c.on('nine') && !c.on('s0') ? '19:00' : v + ':00'; }, 1.3, .5, 20, 2.75, 0, 0, { c: '#ff5a5a', bg: '#0d1018', font: 'Mono' })); s.add(clk); s.cam('br', [20, 1.9, 10.4], [20, 1.15, 0], 40); s.cams.wide = { eye: [0, 1.7, 6.6], look: [0, 1.3, -.2], fov: 42 };
    const plan = [['s1', [0, 1], 1, .9], ['s2', [0], -1, .6], ['s3', [2, 3], 1, 1.0], ['s4', [1], -1, .6], ['s5', [0, 1], 1, .9]]; return (t, c) => { const pos = [0, 0, 0, 0]; let mv = null; for (const [k, w, d, dur] of plan) { const q = c.cue(k); if (q < 0) break; const e = cl(q / dur); w.forEach(i => pos[i] = d > 0 ? e : 1 - e); mv = [w, d, e]; } if (c.on('nine') && !c.on('s0')) { pos.forEach((_, i) => pos[i] = [0, 1, .5, 0][i]); } let tx = 0; bb.forEach((e, i) => { const x = lerp(18.15 + i * .34, 20.85 + i * .34, pos[i]); e.position.set(x, 0, .05 + (i % 2) * .12); e.rotation.y = mv && mv[0].includes(i) && mv[2] < 1 ? mv[1] * PI / 2 : 0; e.g.position.set(x, 1.72, .1); if (mv && mv[0][0] === i) tx = x; if (!mv && i === 0) tx = x; }); tch.position.set(tx + .2, .75, .45); glow.position.set(tx + .2, 1.0, .5); };
  }, vfx: { z: 'cave' },
  shots: `
1 wide push | m:nerv+look>left, you:scared+look>right, five_:scared+gasp, ten_:worry+rest | #owl ; #wind
.@zombies ms z crash | z:at>-.4/-1.2/15+rage | #moan ; #thunder
2 cam br push | z:at>-9/0/60 | #tick ; #tick@two ; #tick@five ; #tick@ten
.@torch ins tc d2.6 crash | - | #click
3 cu m crash | m:smug+dust | #ding
4 cam br crash | - | !nine ; pop:19 MIN~red~380~210 ; #wrong
.@eaten cu m crash | m:shock+gasp2, z:at>-1.1/.2/60+evil+reach2 | #moan ; #chew
5 cam br crash | z:at>-9/0/60 | !s0 ; !s1 ; #whoosh ; !s2@runs ; #swish@runs ; !s3@five ; #whoosh@five ; #ding@Thirteen
6 cam br | - | !s4 ; #swish ; !s5@again ; #whoosh@again ; #fanfare@Seventeen
.@Seventeen cu you crash | you:smug+dust | pop:17~green~380~280
7 cu z crash | z:at>0/.6/0+wow+clap | #badum
8 two five_,ten_ d1.12 | five_:grin+hug, ten_:proud+hug, z:at>-9/0/60 | pop:5 + 10 TOGETHER~yellow~380~120 ; #ding
.@leave cu m | m:proud+run | #whoosh
`.replace('#owl ; ', ''),
};
D2.O03 = {
  mood: 'nightin', title: '8 GOLD BARS.\n*2 WEIGHINGS.*', end: { mode: 'puzzle', who: 'you,nick', arm: ['cross', 'both'] }, stk: { q: '8 bars, one heavier. How many weighings?', a: ['3', '2', '4'], ok: 1 }, music: 'heist',
  cast: { you: ['s5 h:bob/black t:turtle/black l:black lash glove:black', .95, -.6, -25, { to: 'nick' }], nick: ['s1 h:crop/brown t:stripe/black/white l:black hat:beanie/black w:1.2 beard:brown', -.95, -.6, 25, { to: 'you' }], boss: ['s3 h:slick/black t:suit/char/white/red l:char hat:bowler/black mo:black', 0, -1.75, 0, { to: 'you', arm: 'cross' }] },
  set(s) {
    s.add(PR.floor(10, 9, '#3a3f4d'), PR.wall(10, 5, '#5a6070', 0, -2.8)); PR.tilesOn(s.scene, 10, 8, { s: .9, c: '#2f3440' }); s.add(G(C(1.15, 1.15, .25, '#8a909e', 0, 0, 0, 28).rx(PI / 2), T(1.2, .09, '#c9ccd4', 0, 0, .1, 28), T(.4, .04, '#d9a92f', 0, 0, .32, 16), ...N(5, i => rod([0, 0, .3], [cos(i * 1.257) * .4, sin(i * 1.257) * .4, .32], .03, '#d9a92f')), ...N(10, i => S(.05, '#c9ccd4', cos(i * .628) * 1.0, sin(i * .628) * 1.0, .26, 0))).at(0, 1.9, -2.65), sign('DO NOT STEAL', 1.6, .32, { bg: '#c8202f', c: '#fff', font: 'InterX' }, 0, 3.75, -2.7), ...[-2.5, 2.5].map(x => G(...N(12, i => R(.42, .1, .2, i % 2 ? '#e0b23a' : '#d0a02a', (i % 3 - 1) * .44, Math.floor(i / 3) * .11, 0, .02))).at(x, 0, -2.0))); s.add(PR.table(2.5, .9, .8, '#4a5064', { z: .15 })); const beam = G(B(1.5, .04, .06, '#d9a92f'), ...[-1, 1].flatMap(q => [rod([q * .7, .02, 0], [q * .7 - .16, -.28, 0], .008, '#c9ccd4'), rod([q * .7, .02, 0], [q * .7 + .16, -.28, 0], .008, '#c9ccd4'), C(.24, .2, .03, '#c9ccd4', q * .7, -.31, 0, 16)])).at(0, 1.55, .1); s.add(C(.03, .05, .75, '#d9a92f', 0, .8, .1), C(.22, .26, .05, '#d9a92f', 0, .8, .1, 16), beam); s.prop('sc', beam); const bars = N(8, i => { const m = G(R(.2, .07, .1, '#f0c040', 0, 0, 0, .012), texq(.12, .05, (g, w, h) => block(g, String(i + 1), 0, 0, w, h, { font: 'InterX', c: '#7a5a10' }), 0, .035, .052, 0, { cut: true, res: 700 })); s.add(m); return m; }); s.prop('b8', bars[7]); const red = PR.spot(0, 4.6, 1, 0, 0, '#ff3a3a', { op: .12, r: 2 }); s.add(red); const n = s.prop('n', lab(s, c => c.on('w2') ? '2 / 2' : c.on('w1') ? '1 / 2' : '0 / 2', .8, .34, 0, 2.6, -.2, 0, { bg: '#0d1018', c: '#ff5a5a', font: 'Mono' })); s.add(n); s.cams.wide = { eye: [0, 1.9, 6.0], look: [0, 1.4, -.4], fov: 42 };
    const put = (i, side, k, n_) => { const m = bars[i]; if (side === 0) m.position.set(-.95 + i * .27, .8, .42); else { const a = beam.rotation.z; const v = new THREE.Vector3(side * .7 + (k % 2 - .5) * (n_ > 1 ? .21 : 0), -.28 + Math.floor(k / 2) * .075, .02).applyAxisAngle(new THREE.Vector3(0, 0, 1), a); m.position.set(v.x, 1.55 + v.y, .1 + v.z); } m.rotation.z = 0; };
    return (t, c) => { red.visible = c.on('al'); let A = [], Bb = [], tilt = 0; if (c.on('w2')) { A = [6]; Bb = [7]; tilt = -.22; } else if (c.on('w1')) { A = [0, 1, 2]; Bb = [3, 4, 5]; tilt = c.on('heavy') ? -.22 : 0; } else if (c.on('four')) { A = [0, 1, 2, 3]; Bb = [4, 5, 6, 7]; tilt = -.2; } if (c.on('h2')) { A = [3]; Bb = [4]; tilt = 0; } beam.rotation.z = tilt * eo(Math.min(c.cue('w2') >= 0 ? c.cue('w2') / .4 : 1, 1)) + .01 * sin(t * 5); for (let i = 0; i < 8; i++) { const a = A.indexOf(i), b = Bb.indexOf(i); a >= 0 ? put(i, -1, a, A.length) : b >= 0 ? put(i, 1, b, Bb.length) : put(i, 0); } if (c.on('hold')) { const h = wpos(s.P.nick.arms[1].grip); bars[5].position.set(h.x, h.y, h.z); } };
  }, vfx: { boss: 'hall' },
  shots: `
1 wide push | nick:nerv+look>left, you:focus+rub, boss:sus | #click ; #tick
.@heavier ins b8 p14 d3 crash | - | #ding
.@scales ins sc p6 d.78 | - | #creak ; pop:2 GOES~red~380~200 ; #stamp@twice
2 cu nick crash | nick:happy+count | !four ; #tick
3 ins sc p6 d.78 | - | #tick ; #tick@Then#2
.@three cu you | you:flat+stop | pop:3~red~380~280 ; #wrong
4 cu nick crash | nick:think+pull | #squeak
5 ins sc p6 d.78 crash | - | !w1 ; #ding
.@balance cu you push | you:smug+pinch | #tick
.@Weigh ins sc p6 d.78 crash | - | !w2 ; #ding ; pop:FOUND IT~green~380~170
6 cu nick | nick:sus+shrug | #tick
7 ins sc p6 d.78 | - | !w1 ; !heavy ; #thud
.@Weigh ins sc p6 d.78 crash | - | !h2 ; #ding
.@holding cu you crash | you:smug+pointcam | !hold ; #sting
8 cu nick crash | nick:shock+show | !hold ; #badum
9 wide push | boss:proud+nod, nick:cringe+behind, you:proud+cross | list:Halves: 3 goes~Thirds: 2 goes^3 ; #tick ; #ding@three
`.replace(' ; #creak', '').replace('| #creak ;', '|'),
};
D2.O04 = {
  mood: 'warm', title: '3 ANTS. 1 SLICE.\n*NO CRASHES?*', end: { mode: 'puzzle', who: [], extra: (e, w) => { const r = rng('O04'); r(); const f = r() < .5 ? 1 : -1; e.add(PR.pizza(.55).at(-f * .5, 0, .2)); [0, 1, 2].forEach(i => { const a = w.p['a' + i]; const h = G(a.clone().at(0, 0, 0)); h.children[0].rotation.set(0, 0, 0); h.at(-f * (.2 + i * .32), .04 + (i % 2) * .5, .3 - i * .05).sc(.95); e.add(h); }); } }, stk: { q: '3 ants, 3 corners. Chance nobody meets?', a: ['1/2', '1/8', '1/4'], ok: 2 }, music: 'quirky*1.1',
  cast: {},
  set(s) {
    s.add(PR.floor(16, 12, '#c8322b')); const L = []; for (let i = 0; i < 16; i++) for (let j = 0; j < 12; j++) if ((i + j) % 2) L.push([1, .012, 1, '#f4f1ec', -7.5 + i, 0, -5.5 + j]); s.add(bake(L, { cast: false })); const V = [[0, -2.1], [-1.55, 1.0], [1.55, 1.0]]; const tri = k => V.map(p => [p[0] * k, -p[1] * k]); s.add(C(3.2, 3.0, .12, '#f4f1ec', 0, 0, -.2, 36), poly(tri(1.18), .16, '#d99a4a').rx(-PI / 2).at(0, .2, -.2), poly(tri(1.02), .06, '#e8553a').rx(-PI / 2).at(0, .3, -.2), poly(tri(.95), .06, '#ffd873').rx(-PI / 2).at(0, .335, -.2), rod([-1.85, .34, .98], [1.85, .34, .98], .17, '#c98a3a', 8), ...[[0, -.7], [-.55, .3], [.55, .35], [0, .55]].map(p => C(.24, .24, .05, '#b5283a', p[0], .36, p[1] - .2, 14)), PR.mug(-2.7, .02, -2.4, { h: .9, c: '#2f5bff' }), stkLogo(1.1, 2.5, .9, -2.9, -.3, { bg: '#ffffff' }));
    const ant = (c, hatC, kind) => { const legs = N(6, i => rod([0, 0, 0], [(i % 2 ? 1 : -1) * .26, -.17, (Math.floor(i / 2) - 1) * .16], .016, shade(c, .8), 4)); const hd = G(S(.15, c, 0, 0, 0, 1), ...[-1, 1].map(q => G(S(.052, '#fff', 0, 0, 0, 1), S(.026, '#111', 0, 0, .036, 0)).at(q * .062, .045, .115)), ...[-1, 1].map(q => rod([q * .05, .12, .03], [q * .13, .28, .09], .012, c, 4)), kind === 1 ? G(C(.12, .13, .1, hatC, 0, .1, 0, 10), C(.2, .2, .02, hatC, 0, .1, 0, 12)) : kind === 2 ? G(S(.13, hatC, 0, .1, -.01, 1).sc(1.1, .5, 1.1), S(.03, '#fff', 0, .18, 0, 0)) : G(C(.17, .15, .06, hatC, .02, .11, 0, 12), S(.018, hatC, .02, .19, 0, 0))).at(0, .12, .27); const m = R(.07, .016, .02, '#111', 0, -.06, .14, .006); hd.add(m); const g = G(G(S(.12, c, 0, 0, 0, 1), S(.17, c, 0, .02, -.28, 1).sc(1, .9, 1.25), hd, ...legs).at(0, .2, 0)); g.legs = legs; g.hd = hd; g.m = m; return g; };
    const A = [ant('#c8502a', '#2f323c', 1), ant('#e8a02c', '#24346b', 2), ant('#8a5ad0', '#b5283a', 3)]; A.forEach((a, i) => { s.add(a); s.prop('a' + i, a); }); const P0 = i => [V[i][0] * .98, V[i][1] * .98 - .2]; const bang = s.prop('bang', G(...N(10, i => C(0, .07, .5, i % 2 ? '#ffd23f!' : '#ff7a2a!', 0, .1, 0, 4).rz(i * .628)))); s.add(bang); const arr = N(3, i => { const g = G(poly([[-.12, -.05], [.12, -.05], [.12, -.13], [.3, 0], [.12, .13], [.12, .05], [-.12, .05]], .03, ['#ff5a5a', '#5fb0ff', '#ffd23f'][i])); s.add(g); return g; }); s.cams.wide = { eye: [0, 4.3, 5.4], look: [0, .1, -.25], fov: 44 }; s.cam('lowc', [0, 1.1, 4.3], [0, .5, 0], 40);
    return (t, c) => { const crash_ = c.on('crash') && !c.on('rst'); const dirs = c.on('allw') ? [1, 1, 1] : crash_ ? [1, 1, -1] : [0, 0, 0]; const q = c.on('allw') ? c.cue('allw') * .42 : crash_ ? Math.min(.47, c.cue('crash') * .5) : 0; const sp = s.speaker(t); A.forEach((a, i) => { const d = dirs[i]; const k = d ? q % 3 : 0; const st = Math.floor(k), f = k - st; const i0 = ((i + d * st) % 3 + 3) % 3, i1 = ((i0 + (d || 1)) % 3 + 3) % 3; const p = P0(i0), r = P0(i1); a.position.set(lerp(p[0], r[0], f), .36, lerp(p[1], r[1], f)); let yaw = d ? Math.atan2(r[0] - p[0], r[1] - p[1]) : c.on('face') ? 0 : Math.atan2(-p[0], -p[1]); if (!d) yaw = Math.atan2(0 - p[0], 5 - p[1]) * .8; a.rotation.y = yaw; const w = d && !(crash_ && !c.on('allw') && q >= .47); a.legs.forEach((l, j) => l.rotation.x = l.rotation.x0 = (w ? .5 * sin(t * 30 + j * 2) : 0)); const me = sp && sp.who === 'abc'[i]; a.hd.rotation.x = me ? .12 * sin(t * 20) : .05 * sin(t * 3 + i); a.m.scale.y = me ? 1 + 4 * s.env(sp, t) : 1; a.scale.setScalar(1.5); }); bang.visible = crash_ && !c.on('allw') && q >= .47; bang.position.set(0, .7, .85); bang.rotation.z = t * 2; arr.forEach((g, i) => { g.visible = c.on('arr') && !c.on('allw') && !crash_; const p = P0(i), nx = P0((i + 1) % 3); const fl = Math.floor(t * 3 + i) % 2 ? 1 : 0; const T_ = fl ? nx : P0((i + 2) % 3); g.position.set(lerp(p[0], T_[0], .3), .5, lerp(p[1], T_[1], .3)); g.rotation.set(-PI / 2, 0, -Math.atan2(T_[1] - p[1], T_[0] - p[0])); }); };
  },
  shots: `
1 wide push | - | #ding ; #pop@ant ; #pop@corner
.@pick wide d.85 crash | - | !arr ; #tick
2 ins a0 p24 d1.7 | - | #clock
.@crashes wide crash | - | !crash ; #whoosh ; #crash@+.9
3 ins a0 p10 d.8 crash | - | !rst ; #tick
4 ins a1 p10 d.8 crash | - | #tick
5 ins a2 p10 d.8 crash | - | #badum
6 wide push | - | !rst ; !arr ; list:2 × 2 × 2~= 8 ways^2.8 ; #tick ; #ding@eight
7 wide d.9 crash | - | !allw ; #whoosh ; #cheer:.4
.@One wide push | - | pop:2 / 8 = 1/4~green~380~170 ; #fanfare
8 ins a0 p10 d.8 | - | #chew
9 cam lowc crash | - | #chew ; #badum
`,
};
D2.O05 = {
  mood: 'cool', title: 'ADD 1 METRE.\n*HOW BIG IS THE GAP?*', end: { mode: 'puzzle', who: 'you,m', arm: ['shrug', 'headhold'] }, stk: { q: 'Rope round the Earth, plus 1 metre. The gap is…', a: ['A hair', '16 cm', '1 metre'], ok: 1 }, music: 'spy', look: { bgt: [.06, .07, .2], bgb: [.2, .2, .45], key: [1.1, 1.05, 1.15] },
  cast: { m: ['s1 h:parted/brown t:shirt/red l:navy', -1.25, .9, 35, { to: 'you' }], you: ['s7 h:locs/black t:lab/white/teal l:char g lash', 1.25, .9, -35, { to: 'm' }] },
  set(s) {
    s.add(PR.floor(16, 12, '#2a2f55'), ...N(60, i => S(.02 + (i % 3) * .01, '#ffffff!', ((i * .618) % 1 - .5) * 13, 1.5 + ((i * .377) % 1) * 5.5, -6, 0)), sign('SCIENCE MUSEUM', 2.4, .36, { bg: '#ffffff', font: 'InterX' }, 0, 4.7, -3), C(1.5, 1.7, .25, '#4a5088', 0, 0, -.9, 28)); const globe = (r) => { const g = G(S(r, '#3f8fd0', 0, 0, 0, 3), ...N(11, i => { const a = i * 2.4, y = ((i * .37) % 1 - .5) * 1.4; const q = Math.sqrt(Math.max(.05, 1 - y * y * .8)); return S(r * (.28 + (i % 3) * .07), '#5fb04a', cos(a) * q * r * .78, y * r * .78, sin(a) * q * r * .78, 1); })); return g; }; const e = s.prop('earth', globe(1.05)).at(0, 1.75, -.9); const fb = s.prop('fb', G(S(.42, '#ffffff', 0, 0, 0, 2), ...N(9, i => { const a = i * 2.4, y = 1 - 2 * (i + .5) / 9, q = Math.sqrt(1 - y * y); return S(.13, '#1b1626', cos(a) * q * .32, y * .32, sin(a) * q * .32, 0); }))).at(0, 1.55, -.6); const pl = s.prop('pl', G(S(.75, '#e8b56a', 0, 0, 0, 2), T(1.15, .12, '#c98a4a', 0, 0, 0, 30, {}, TAU, 3).rx(1.9).sc(1, 1, 1))).at(0, 1.75, -.9); const rope = T(1, .035, '#ffd23f', 0, 0, 0, 40).rx(PI / 2 - .25); s.add(rope); const cat = s.prop('cat', PR.cat('#e2902d')); s.add(cat); const gap = s.prop('gap', lab(s, () => '16 cm', .8, .34, 0, 3.5, -.3, 0, { c: '#1f7a45' })); s.add(gap); s.cams.wide = { eye: [0, 1.9, 7.4], look: [0, 1.75, -.4], fov: 42 };
    return (t, c) => { const mode = c.on('pl') ? 2 : c.on('fb') ? 1 : 0; e.visible = !mode; fb.visible = mode === 1; pl.visible = mode === 2; e.rotation.y = t * .3; fb.rotation.y = t * .5; pl.rotation.y = t * .3; const base = [1.06, .43, .78][mode]; const lift = c.on('lift') ? .16 * eo(c.cue('lift') / .5) : 0; const L = (mode === 0 && !c.on('lift')) ? 0 : mode ? (c.on(mode === 1 ? 'l1' : 'l2') ? .16 : 0) : lift; rope.scale.setScalar(base + L + .03); rope.position.copy([e, fb, pl][mode].position); gap.visible = L > .1; cat.visible = c.on('cat') && mode === 0; cat.position.set(.15 + .3 * sin(t * 1.5), 2.76, -.55); cat.rotation.y = PI / 2; cat.rotation.z = .1 * sin(t * 6); cat.sc(.62); };
  },
  shots: `
1 wide push | m:happy+look>earth, you:smile+cross | #whoosh ; #squeak@Tight
.@one ins earth d1.0 crash | - | pop:+1 METRE~yellow~380~180 ; #ding
.@gap cu you | you:smug+chin | #clock
2 cu m crash | m:smug+dust | #tick
.@forty cu m push | m:laugh+shrug | #tick
3 ins earth d1.05 crash | - | !lift ; #slideup ; #ding
4 cu m crash | m:angry+no | #scratch
5 ins earth d.9 p20 crash | - | !cat ; #squeak ; arrow:cat~red
6 cu m push | m:sus+cross | #tick
.@football ins fb d1.5 crash | - | !fb ; #thud
7 ins fb d1.5 crash | - | !l1 ; #slideup ; #ding@Sixteen
8 ins pl d1.1 crash | m:spiral | !pl ; #gong:.5
9 ins pl d1.1 | - | !l2 ; #slideup ; #badum@centimetres
10 cu you push | you:proud+pointup | pop:1 ÷ 2π~yellow~380~220 ; #ding
.@size two m,you | m:cry+headhold, you:grin+present | #tick
`,
};
D2.O06 = {
  mood: 'nightin', title: 'FROM IMPOSSIBLE\n*TO 31%*', end: { mode: 'prob', who: 'you,g', arm: ['smug', 'headhold'].map((x, i) => i ? x : 'cross') }, stk: { qs: [['100 prisoners follow the chain. Chance they all win?', ['0%', '1%', '31%', '50%'], 2]] }, music: 'tense*1.05', look: { key: [1.1, 1, .85] },
  cast: { g: ['s2 h:buzz/ginger t:shirt/navy l:navy hat:police/black bigbeard:ginger w:1.35 b:1.1', 1.35, -.6, -40, { to: 'm', arm: 'cross' }], m: ['s1 h:mop/brown t:stripe/orange/cream l:orange', -.95, .55, 35, { to: 'you' }], you: ['s4 h:bun/black t:stripe/orange/cream l:orange lash g', .1, .75, -20, { to: 'm' }] },
  set(s) {
    s.add(PR.floor(12, 9, '#6a6e7a'), PR.wall(12, 7.5, '#8a8f9c', 0, -2.4), PR.tubeL(-1.2, 4.6, -.6, 1.6), PR.tubeL(1.2, 4.6, -.6, 1.6)); const bx = []; for (let i = 0; i < 100; i++) { const x = -1.35 + (i % 10) * .3, y = 3.75 - Math.floor(i / 10) * .3; const m = G(R(.27, .26, .3, '#c98a4a', 0, -.13, 0, .02), texq(.2, .13, (g, w, h) => block(g, String(i + 1), 0, 0, w, h, { font: 'InterX', c: '#3b2417' }), 0, 0, .153, 0, { cut: true, res: 320 })); m.at(x, y, -2.1); s.add(m); bx.push(m); } const seq = [70, 7, 41, 22]; const lid = s.prop('bxs', G()); const op = seq.map((k, j) => { const b = bx[k].position; const nx = [8, 42, 23, 71][j]; const g = G(R(.42, .4, .1, '#ffd23f', 0, -.2, 0, .03), texq(.36, .3, (q, w, h) => block(q, String(nx), 0, 0, w, h, { font: 'Lilita', c: '#1b1626' }), 0, 0, .06, 0, { cut: true, res: 500 })).at(b.x, b.y, -1.8); s.add(g); return g; }); const ln = N(3, j => { const a = bx[seq[j]].position, b = bx[seq[j + 1]].position; const r = rod([a.x, a.y, -1.72], [b.x, b.y, -1.72], .025, '#ff5a5a!'); s.add(r); return r; }); s.prop('wall', G(B(3, 3, .02, '#ffffff@.01', 0, .95, -2))); s.add(s.p.wall); const qu = mob(s, 3, { x0: -2.2, x1: 2.2, z0: -.2, dz: -.55, dy: .0, n: 8, yaw: 180, seed: 100, act: 'idle' }); qu.forEach(e => e.visible = false); const pc = s.prop('pc', lab(s, c => c.on('win') ? '31%' : '0%', 1.1, .5, 0, 4.55, -2.1, 0, { bg: '#0d1018', c: '#ffd23f', font: 'Mono' })); s.add(pc); s.cams.wide = { eye: [0, 1.95, 7.2], look: [0, 2.0, -1.2], fov: 42 };
    return (t, c) => { const n = c.on('ch') ? Math.floor(1 + c.cue('ch') / .9) : 0; op.forEach((g, i) => g.visible = c.on('b71') ? i < (c.on('b8') ? (c.on('fol') ? 4 : 2) : 1) : false); ln.forEach((g, i) => g.visible = c.on('b8') && i < (c.on('fol') ? 3 : 1)); qu.forEach(e => e.visible = c.on('all')); };
  }, vfx: { g: 'hall' },
  shots: `
1 wide push | m:worry+look>wall, you:think+chin, g:angry | #door ; pop:100 BOXES~yellow~380~150 ; #tick
.@fifty ins wall d.75 | - | #count
2 cu g crash | g:evil+megaphone | #thud ; #gavel
3 cu m | m:nerv+pinch | #coin
.@hundred cu m crash | m:cry+headhold | pop:½ × ½ × ½ × …~white~380~140 ; #slide
4 ins pc d2 crash | - | #flatline ; #wrong
.@Open cu you push | you:smug+pointL>wall | #ding
5 ins wall d.75 crash | - | !b71 ; #tick ; !b8@eight ; #tick@eight ; !fol@Follow ; #zap@Follow
6 cu m | m:sus+shrug | #squeak
7 wide crash | you:star+cheer, m:wow+look>wall | !all ; #cheer:.5
.@thirty-one ins pc d1.9 crash | - | !win ; #fanfare
8 cu g crash | g:shock+gasp | #scratch
9 cu you push | you:proud+shrug | #tick
.@separately two m,you | m:happy+hug, you:proud+hug | pop:TOGETHER~green~380~180 ; #ding
`,
};
D2.O07 = {
  mood: 'gold', title: '1,000 BOTTLES. *ONE*\n*TURNS YOU INTO A FROG*', end: { mode: 'puzzle', who: 'king,j', arm: ['headhold', 'present'] }, stk: { q: '1,000 bottles, one night. How many tasters?', a: ['500', '100', '10'], ok: 2 }, music: 'waltz*1.05',
  cast: { king: ['s3 h:curly/black t:robe/red/white l:char hat:crown/gold beard:black w:1.2 cape:purple', 0, -1.1, 0, { to: 'j', y: .35, arm: 'hips' }], j: ['s2 h:pigtails/pink t:kit/purple/yellow l:purple lash hat:party/yellow', -1.0, .6, 40, { to: 'king' }], t: ['s1 h:crop/ginger t:vest/brown/cream l:tan mo:ginger red', 1.0, .6, -40, { to: 'king' }] },
  set(s) {
    s.add(PR.room(10, 8, 5, { f: '#8a6a4a', w1: '#a08a78', skirt: '#6b4a30' }), R(2.4, .35, 1.6, '#8e1f2b', 0, 0, -1.4, .03), G(R(1.1, 2.4, .2, '#d9a92f', 0, .35, 0, .08), S(.12, '#b5283a', 0, 2.85, 0, 1)).at(0, 0, -1.95), ...[-1, 1].map(q => flag('★', q < 0 ? '#6a3fa0' : '#2f5bff', .7, 1.3, 4.2).at(q * 2.6 - .3, 0, -3.4)), ...[-1, 1].map(q => PR.flame(.4).at(q * 2.0, 2.5, -3.7))); const L = []; for (let i = 0; i < 260; i++) { const x = -2.9 + (i % 26) * .23, r = Math.floor(i / 26); L.push([.1, .3, .1, ['#2f7d3e', '#1f5a34', '#6e1f35'][i % 3], x, .1 + r * .42, -3.55]); L.push([.04, .1, .04, '#e8d8b4', x, .4 + r * .42, -3.55]); } s.add(bake(L, { cast: false }), ...N(10, i => B(6.2, .04, .3, '#5a3a22', 0, .06 + i * .42, -3.55))); const tst = N(10, i => { const e = s.extra(randSpec(rng(i + 900)), 18.2 + (i % 5) * .9, i < 5 ? 0 : -1.1, 0, { y: i < 5 ? 0 : .5 }); return e; }); s.add(PR.floor(12, 9, '#8a6a4a').at(20, 0, 0), PR.wall(12, 5, '#a08a78', 20, -2.4), B(6, .5, 1.2, '#7a5a3a', 20, 0, -1.1)); const bits = N(10, i => { const g = lab(s, c => c.on('bin') ? '1011010011'[i] : '?', .36, .36, 18.2 + (i % 5) * .9, (i < 5 ? 2.15 : 2.65), i < 5 ? 0 : -1.1, 0, { bg: i % 2 ? '#fffdf7' : '#ffe9a0', font: 'Mono' }); s.add(g); return g; }); const fr = N(10, i => { const c_ = '#6cc24a'; const g = G(S(.2, c_, 0, .16, 0, 1).sc(1.1, .85, 1), ...[-1, 1].map(q => G(S(.07, c_, 0, 0, 0, 1), S(.05, '#fff', 0, .01, .04, 1), S(.026, '#111', 0, .01, .08, 0)).at(q * .1, .33, .06)), R(.22, .02, .03, '#2f6a1f', 0, .13, .19, .008)); g.at(18.2 + (i % 5) * .9, i < 5 ? 0 : .5, i < 5 ? 0 : -1.1).sc(1.5); s.add(g); return g; }); s.prop('fr', fr[2]); s.prop('bt', PR.bottle(0, 0, 0, '#6e1f35', .5), [0, -.15, .06, 0, 0, 0, 1]).at(0, -6, 0); s.cam('row', [20, 1.7, 8.2], [20, 1.3, -.4], 38); s.cams.wide = { eye: [0, 1.85, 6.6], look: [0, 1.5, -.8], fov: 42 };
    return (t, c) => { const f = c.on('frog'); tst.forEach((e, i) => e.visible = !(f && '1011010011'[i] === '1')); fr.forEach((e, i) => { e.visible = f && '1011010011'[i] === '1'; e.position.y = (i < 5 ? 0 : .5) + .14 * abs(sin(t * 7 + i)); }); };
  }, vfx: { king: 'hall' },
  shots: `
1 wide push | king:proud+present, j:smile+hips, t:happy+wave | #fanfare
.@frog cu king crash | king:sus+pointcam | #sting ; pop:FROG~green~380~230
.@party cu t | t:nerv+gasp | #wah
2 cu king | king:think+chin | #clock
3 cu king crash | king:shock+shrug | #tick
4 cu j crash | j:smug+fingers | pop:10~green~380~300 ; #ding
5 cam row push | - | !bin ; #tick ; #beep@digit
.@sip cu t crash | t:happy+drink+hold=bt | #bubble
6 cam row crash | - | !frog ; #boing ; #pop ; #boing@number
.@number ins fr p6 d1.8 | - | pop:1011010011~yellow~380~140 ; #ding
7 cu j push | j:proud+count | list:2 × 2 × 2 …~× 10~= 1,024^2.8 ; #tick
8 cu t crash | t:spiral+sway+drink+hold=bt, king:flat | #slide ; #boing
9 wide push | king:happy+clap, j:proud+bow, t:ko+faint | #cheer:.5
`.replace('t:spiral+sway+drink+hold=bt, king:flat', 't:spiral+drink+hold=bt+sway, king:flat'),
};
D2.O08 = {
  mood: 'sea', title: 'IS THIS GAME\n*WORTH A FIVER?*', end: { mode: 'market', who: 'you,d', arm: ['no', 'shrug'].map((x, i) => i ? x : 'cross') }, stk: { q: 'One die, one re-roll, paid in pounds', b: 4, k: 4.5 }, music: 'western*1.1', look: { key: [1.4, 1.15, .85] },
  cast: { d: ['s1 h:slick/white t:suit/white/red/black l:white hat:cowboy/white mo:white goatee:white', 0, -.7, 0, { to: 'cam' }], m: ['s3 h:crop/dark t:shirt/royal l:tan w:1.15', -1.0, .85, 40, { to: 'd' }], you: ['s6 h:long/black t:dress/yellow/red lash ear:gold', 1.0, .85, -40, { to: 'd' }] },
  set(s) {
    s.add(PR.planks(9, 7, '#b5793f', { n: 16 }), B(30, .1, 14, '#4a90a8', 0, -.9, -9), ...[-1, 1].map(q => G(C(.06, .06, 3.6, '#fff', 0, 0, 0), C(.06, .06, 3.6, '#fff', 0, 0, -3)).at(q * 2.9, 0, .6)), B(6.4, .12, 5, '#c8322b', 0, 3.6, -1), ...N(16, i => B(.06, .7, .06, '#fff', -2.9 + i * .39, 0, -2.6)), B(6, .07, .1, '#fff', 0, .7, -2.6), G(T(1.3, .12, '#c8322b', 0, 0, 0, 24), ...N(8, i => B(.2, 2.6, .06, '#e8d8b4', 0, -1.3, 0).rz(0)).map((m, i) => G(m).rz(i * PI / 8))).at(3.4, 1.0, -4), bunting(-2.8, 2.8, 3.5, 1.4), PR.table(1.9, 1.1, .9, '#1f6b3c', { z: .2 }), stkLogo(.8, 0, .72, .77, 0, { bg: '#2f5bff', d: .01 })); const die = s.prop('die', PR.die(.42)).at(0, 1.12, .3); const val = s.prop('val', lab(s, c => c.on('ans') ? '£4.25' : c.on('avg2') ? '£3.50' : c.on('avg1') ? '£5.00' : c.on('one') ? '£3.50' : '£5 TO PLAY', 1.3, .44, 0, 2.55, -.5, 0, { c: '#c8202f' })); s.add(val); const dd = N(6, i => { const m = PR.die(.3); m.rotation.set(...PR.DIEUP[i + 1]); m.at(18.95 + (i % 3) * 1.05, 1.15 + (i < 3 ? .75 : -.35), 0); m.rx(m.rotation.x + .0); s.add(m); return m; }); s.add(PR.floor(9, 6, '#b5793f').at(20, 0, 0), PR.wall(9, 5, '#1f6b3c', 20, -.6)); const tick_ = N(6, i => { const g = sign(i < 3 ? 'ROLL AGAIN' : 'KEEP', .85, .24, { bg: i < 3 ? '#e0383e' : '#1f9d55', c: '#fff', font: 'InterX', d: .02 }, 18.95 + (i % 3) * 1.05, i < 3 ? 1.6 : .5, .1); s.add(g); return g; }); const nn = N(6, i => sign(String(i + 1), .5, .5, { bg: '#fffdf7', font: 'Lilita', d: .06 }, 18.95 + (i % 3) * 1.05, i < 3 ? 2.2 : 1.1, .05)); s.add(nn); dd.forEach(m => m.visible = false); s.cam('grid', [20, 1.35, 9.6], [20, 1.35, 0], 38); s.cams.wide = { eye: [0, 1.95, 6.7], look: [0, 1.5, -.3], fov: 42 };
    return (t, c) => { const q = c.cue('roll'); if (q >= 0 && q < .7) { die.position.y = 1.12 + 1.1 * sin(q / .7 * PI); die.rotation.set(q * 19, q * 13, q * 7); } else { die.position.y = 1.12; const v = [2, 5, 1][Math.max(0, c.n('roll') - 1) % 3]; die.rotation.set(...PR.DIEUP[v]); } tick_.forEach((g, i) => g.visible = i < 3 ? c.on('lo') : c.on('hi')); nn.forEach((g, i) => g.visible = c.on('hi')); };
  },
  shots: `
1 wide push | d:grin+present, m:happy+rub, you:sus+cross | !roll ; #cards ; #coin
.@Don't ins die p14 d2.2 crash | - | !roll ; #count
.@Five cu d push | d:evil+fingers | #cash ; pop:£5~red~380~280
2 cu m crash | m:smug+pinch | !one ; pop:£3.50~white~380~220 ; #tick
.@rip-off cu m | m:angry+jab | #thud
3 cu you push | you:smug+stop | #ding ; pop:2 ROLLS~yellow~380~200
4 cam grid crash | - | !hi ; !avg1 ; #tick ; #ding@averages ; pop:AVERAGE 5~green~380~150@averages
5 cam grid | - | !hi ; !lo ; #tick ; pop:AVERAGE 3.50~yellow~380~140@three#2
6 cu m | m:think+count | #clock
7 cu you crash | you:proud+present | !ans ; pop:£4.25~green~380~240 ; #fanfare
8 cu m crash | m:rage+point>d | #scratch
9 cu d push | d:nerv+shrug | #squeak
10 wide | you:smile+wave, m:proud+dust, d:sad+droop | #ding
.@wallet cu you | you:smug+pointcam | #cash
`,
};
D2.O09 = {
  mood: 'day', title: 'GO SECOND.\n*WIN 7 TIMES IN 8.*', end: { mode: 'prob', who: 'you,m', arm: ['shrug', 'reachup'] }, stk: { qs: [['HHH or THH. Which shows up first?', ['HHH', 'THH', 'Same'], 1]] }, music: 'sea', look: { bgt: [.5, .75, .95], bgb: [.93, .96, .92] },
  cast: { you: ['s2 h:bob/red t:stripe/teal/cream l:navy lash f:yellow', .85, .5, -35, { to: 'm' }], m: ['s4 h:quiff/black t:tee/pink l:shorts/slate g:shades', -.85, .5, 35, { to: 'you' }] },
  set(s) {
    s.add(PR.planks(9, 8, '#a07a55', { n: 14 }), B(40, .1, 20, '#3a86a8', 0, -1.2, -14), ...N(6, i => B(4, .03, .1, '#fff', -8 + i * 3.4, -1.1, -7 - (i % 3) * 3)), ...N(12, i => B(.07, .9, .07, '#ffffff', -3.4 + i * .62, 0, -2.4)), B(7.2, .08, .12, '#fff', 0, .9, -2.4), G(R(1.5, 1.9, .8, '#e0383e', 0, 0, 0, .06), Q(1.1, .8, '#0d1a2e', 0, 1.25, .41), sign('2p FALLS', 1.4, .3, { bg: '#ffd23f', d: .03 }, 0, 2.25, .3)).at(-2.0, 0, -1.4), G(R(1.2, 1.6, .7, '#2f5bff', 0, 0, 0, .06), stkLogo(1.0, 0, 1.3, .36, 0, { bg: '#2f5bff', d: .01 }), D(.22, '#ffd23f', 0, .6, .36)).at(2.1, 0, -1.4), bunting(-3, 3, 3.6, -1.6), PR.cloud(-2, 5.6, -12, 1.3), PR.cloud(3, 6.2, -12, 1.1)); const cn = N(7, i => { const v = 'HTTHTHH'[i]; const g = G(C(.22, .22, .06, v === 'H' ? '#e0b23a' : '#c9ccd4', 0, 0, 0, 20).rx(PI / 2), texq(.3, .3, (q, w, h) => block(q, v, 0, 0, w, h, { font: 'Fat', c: '#3b2417' }), 0, 0, .065, 0, { cut: true, res: 420 })); g.at(-1.38 + i * .46, 2.75, .1); s.add(g); return g; }); s.prop('row', G(B(3.2, .5, .02, '#ffffff@.01', 0, 2.5, .1))); s.add(s.p.row); const ring = s.prop('ring', R(1.5, .62, .04, '#4be08a@.35', 1.38 - .46, 2.44, .04, .08)); s.add(ring); const mk = (tx, x, c) => { const g = sign(tx, 1.15, .4, { bg: c, c: '#fff', font: 'Mono' }, x, 2.15, .3); s.add(g); return g; }; const a = mk('H H H', -.85, '#e0508a'), b = mk('T H H', .85, '#2f7f86'); s.prop('pa', a); s.prop('pb', b); const gu = G(S(.16, '#ffffff', 0, .2, 0, 1).sc(.8, .75, 1.35), S(.1, '#ffffff', 0, .38, .16, 1), C(0, .03, .13, '#f0a030', 0, 0, 0, 5).rx(PI / 2).at(0, .36, .24), ...[-1, 1].map(q => S(.016, '#111', q * .06, .4, .23, 0)), ...[-1, 1].map(q => rod([q * .05, 0, 0], [q * .05, .1, 0], .01, '#f0a030')), ...[-1, 1].map(q => { const w = G(poly([[0, 0], [q * .5, .12], [q * .42, -.08], [0, -.1]], .02, '#9aa3b0')).at(q * .08, .26, 0); return w; })); const gull = s.prop('gull', gu).sc(1.5); const cg = PR.coin(.12, 'H'); s.add(cg); s.cams.wide = { eye: [0, 1.9, 6.6], look: [0, 1.55, -.3], fov: 42 };
    return (t, c) => { a.visible = c.on('a'); b.visible = c.on('b'); const n = c.on('flip') ? Math.floor(c.cue('flip') / .26) + 1 : 0; cn.forEach((g, i) => { g.visible = i < n; const q = c.cue('flip') - i * .26; g.rotation.y = q < .25 ? q * 30 : 0; g.scale.setScalar(q < .2 ? 1 + .6 * (1 - q / .2) : 1); }); ring.visible = c.on('flip') && n > 7; const k = c.cue('gull'); gull.visible = k >= 0; if (k >= 0) { gull.position.set(lerp(-3.4, 3.4, k / 1.3), 2.6 - 1.3 * sin(cl(k / 1.3) * PI), .9); gull.rotation.y = PI / 2; gu.children.slice(-2).forEach((w, i) => w.rotation.z = (i ? 1 : -1) * .7 * sin(t * 24)); } cg.visible = k >= .6; cg.position.set(gull.position.x + .3, gull.position.y + .5, .95); };
  },
  shots: `
1 cu you push | you:smug+stop | #gull ; #ding
2 two you,m crash | you:happy+pinch | #coin
3 cu m crash | m:happy+cheer | !a ; pop:H H H~pink~380~200 ; #tick
4 cu you push | you:smile+present | !b ; pop:T H H~cyan~380~200 ; #tick
.@flipping ins row p2 d.68 crash | - | !flip ; #coin ; #cards
5 cu m | m:smug+cross | #tick
.@know cu you | you:evil+rub | #badum
6 cu m crash | m:angry+flail | #scratch
7 ins row p2 d.68 crash | - | !flip ; #coin
.@mine cu you crash | you:proud+dust | #ding
8 cu m push | m:sad+headhold | #wah
9 cu you push | you:smug+pointup | pop:1 IN 8~red~380~240 ; #ding
10 wide crash | m:shock+reachup, you:shock+look>up | !gull ; #gull ; #whoosh
`,
};
D2.O10 = {
  mood: 'warm', title: 'WHERE DID THE\n*OTHER POUND GO?*', end: { mode: 'puzzle', who: 'b,p', arm: ['cross', 'surrender'] }, stk: { q: '£27 paid. £25 in the till. The porter has…', a: ['£2', '£3', '£1'], ok: 0 }, music: 'spy*1.1',
  cast: { a: ['s2 h:quiff/brown t:shirt/teal l:navy pack:brown', -1.3, .75, 40, { to: 'b' }], b: ['s5 h:bob/dark t:dress/navy/white lash', 0, 1.05, 0, { to: 'a' }], c: ['s1 h:side/blond t:sweater/mint l:tan g:square', 1.3, .75, -40, { to: 'b' }], p: ['s3 h:slick/black t:suit/red/white l:red hat:bucket/red mo:black', 6, -.6, -60, { to: 'b' }] },
  set(s) {
    s.add(PR.room(10, 8, 4.6, { f: '#7a2f3a', w1: '#e8c98a', skirt: '#6b3f28' }), R(3.2, 1.05, .6, '#6b3f28', 0, 0, -1.6, .03), B(3.4, .07, .75, '#8a5638', 0, 1.05, -1.6), sign('RECEPTION', 1.8, .36, { bg: '#d9a92f', font: 'Serif' }, 0, 3.6, -3.85), ...N(15, i => B(.12, .2, .04, '#d9a92f', -.9 + (i % 5) * .45, 1.9 + Math.floor(i / 5) * .4, -3.85)), PR.clock(-2.4, 3.0, -3.85, { h: 11, m: 40 }), G(C(.09, .1, .02, '#d9a92f'), S(.07, '#d9a92f', 0, .02, 0, 1).sc(1, .7, 1)).at(.8, 1.12, -1.5), PR.plant(2.8, -2.8, { h: 1.5 }), PR.lampF(-2.9, -2.4, {})); const till = s.prop('till', G(R(.6, .3, .45, '#3a3d48', 0, 0, 0, .04), lab(s, c => c.on('t25') ? '£25' : '£30', .42, .2, 0, .5, 0, 0, { bg: '#0d1018', c: '#4be08a', font: 'Mono' }))).at(-.6, 1.12, -1.5); s.add(till); const cn = N(30, i => { const m = PR.coin(.11); s.add(m); return m; }); s.prop('cn', G(B(3, .8, .02, '#ffffff@.01', 0, 2.4, .5))); s.add(s.p.cn); const eq = s.prop('eq', lab(s, c => c.on('sol') ? '25 + 2 = 27 ✓' : c.on('w29') ? '27 + 2 = 29?' : '9 + 9 + 9 = 27', 2.0, .42, 0, 3.0, .3, 0, { c: '#24346b' })); s.add(eq); s.cams.wide = { eye: [0, 1.85, 6.8], look: [0, 1.6, -.4], fov: 42 };
    return (t, c) => { const st = c.on('split') ? 2 : c.on('five') ? 1 : 0; cn.forEach((m, i) => { m.visible = c.on('coins') && !c.on('hide'); let x = -1.35 + (i % 10) * .3, y = 2.75 - Math.floor(i / 10) * .3; if (st >= 1 && i >= 25) { x = -.6 + (i - 25) * .3; y = 1.75; if (st === 2) { if (i < 27) { x = 1.6 + (i - 25) * .26; y = 1.55; } else { x = [-1.3, 0, 1.3][i - 27]; y = 1.98; } } } m.position.set(x, y, .5); m.rotation.y = .3 * sin(t * 3 + i); }); eq.visible = c.on('eq'); };
  },
  shots: `
1 wide push | a:happy+give, b:smile+give, c:smile+give | !coins ; #coin ; pop:£30~yellow~380~240@Thirty ; #cash@Thirty
2 wide crash | p:walk>1.55/.1/-50~.9+smile+hold | !five ; !t25 ; #coin
.@keeps cu p crash | p:evil+pocket | #sting ; pop:£2~red~380~280
.@They wide d.85 | a:happy+cheer, b:happy+cheer, c:happy+cheer | !split ; #coin
3 cu a | a:think+count | !hide ; !eq ; #tick
4 cu b crash | b:sus+chin | !w29 ; #tick ; pop:29~red~380~300@Twenty-nine
5 cu c crash | c:rage+headhold | #scratch ; #boom
6 wide crash shake | a:rage+jab, b:rage+hips, c:rage+flail | #thunder:.5 ; #horn
7 cu b push | b:star+pointup | #ding
.@Twenty-five ins eq d.95 crash | - | !sol ; #cash ; #ding@pocket
8 cu a | a:wow+shrug | #tick
9 wide crash | p:run>9/-.6/90~.9+run+scared, a:shock+look>p, b:shock+look>p, c:shock+look>p | #whoosh ; #door
10 cu b push | b:focus+pointcam | list:Add it? No~Take it away^2.6 ; #tick
.@Tests cu c | c:flat+cross | #badum
`,
};
D2.O11 = {
  mood: 'cool', title: 'SAY NO TO\n*THE FIRST 37*', end: { mode: 'prob', who: 'you,ag', arm: ['stop', 'present'] }, stk: { qs: [['100 choices, one at a time. Reject the first…', ['10', '37', '50', '73'], 1]] }, music: 'house*.9',
  cast: { ag: ['s1 h:slick/blond t:suit/sky/pink/navy l:sky lan:pink/LETS f:brown', .95, -.1, -35, { to: 'm' }], m: ['s6 h:crop/black t:hoodie/orange l:navy', -1.0, .55, 40, { to: 'ag' }], you: ['s2 h:curly/ginger t:sweater/navy l:tan lash g', -.1, .85, 10, { to: 'ag' }] },
  set(s) {
    const rooms = [['#e8d5b0', '#c98a5a'], ['#a8d0c8', '#8a6a4a'], ['#e0a8a0', '#6a5a4a'], ['#b0b8e0', '#a58a6a']]; const W = rooms.map(([w, f]) => { const g = PR.room(8, 6, 4, { f, w1: w, skirt: '#fff' }); s.add(g); return g; }); const sh = s.prop('sh', G(R(.9, .1, .9, '#ffffff', 0, 0, 0, .03), Q(.9, 1.9, '#bfe0f0@.45', 0, 1.05, .44), rod([-.4, .1, -.4], [-.4, 2.2, -.4], .02, '#c9ccd4'), C(.12, .04, .06, '#c9ccd4', -.2, 2.1, -.3))).at(-.1, 0, -1.7); const coo = G(R(.8, .9, .6, '#e6e8ee', 0, 0, 0, .04), ...N(4, i => C(.1, .1, .02, '#23252f', -.18 + (i % 2) * .36, .9, -.14 + Math.floor(i / 2) * .28))).at(1.2, 0, -2.2); const sink = G(R(1.0, .9, .6, '#4d7a8a', 0, 0, 0, .03), R(.5, .04, .36, '#c9ccd4', 0, .9, 0, .02)).at(-1.6, 0, -2.3); s.add(sh, coo, sink); const bal = s.prop('bal', G(PR.win(0, .3, 0, 0, { w: 1.5, h: 2.2, city: 1, sill: 0 }), ...N(7, i => B(.03, .7, .03, '#23252f', -.6 + i * .2, .0, .12)), PR.plant(.9, .2, { h: .8 }))).at(-.6, 0, -2.85); s.add(bal); const dr = PR.door(1.3, 0, -2.85, 0, { c: '#2f5bff' }); s.add(dr); const n = s.prop('n', lab(s, (c, t) => 'FLAT ' + (c.on('f50') ? 50 : c.on('f3') ? 3 : c.on('fast') ? Math.min(37, 4 + Math.floor(c.cue('fast') * 22)) : 1), 1.4, .46, 0, 3.3, -1.0, 0, { c: '#24346b' })); s.add(n); const x = N(37, i => { const m = sign('NO', .2, .15, { bg: '#e0383e', c: '#fff', font: 'InterX', d: .01 }, -1.3 + (i % 9) * .32, 2.75 - Math.floor(i / 9) * .2, .1); s.add(m); return m; }); s.cams.wide = { eye: [0, 1.8, 6.6], look: [0, 1.5, -.4], fov: 42 };
    return (t, c) => { const k = c.on('f50') ? 3 : c.on('f3') ? 1 : c.on('fast') ? Math.floor(c.cue('fast') * 5) % 4 : 0; W.forEach((g, i) => g.visible = i === k); const one = k === 0 && !c.on('fast'); sh.visible = coo.visible = sink.visible = one; bal.visible = c.on('f3') || c.on('f50'); dr.visible = c.on('f50'); x.forEach((m, i) => m.visible = c.on('fast') && !c.on('f50') && !c.on('f3') && i < c.cue('fast') * 24); };
  },
  shots: `
1 wide push | ag:grin+present, m:happy+look>right, you:sus+cross | #door ; pop:100 FLATS~yellow~380~150
.@yes cu you | you:think+chin | #tick ; #tick@no
2 ins sh p4 d1.05 crash | m:at>-9/9, you:at>-9/9, ag:at>.95/-1.2/-35+present | #splash:.6 ; #wah
3 cu m crash | m:at>-1.0/.55/40+star+cheer, you:at>-.1/.85/10, ag:at>.95/-.1/-35 | #ding
4 cu you crash | you:flat+stop | pop:NO × 37~red~380~190 ; #stamp
5 cu m | m:shock+gasp2 | #scratch
6 wide crash | ag:shock+headhold, you:angry+stop, m:cry+beg | !fast ; #stamp ; #count
.@next cu you push | you:smug+pointup | #ding
7 ins bal d.9 crash | m:at>-9/9, you:at>-9/9, ag:at>-9/9 | !f3 ; #sparkle ; #lift
8 wide crash | you:at>-.1/.85/10+star+present, m:at>-1.0/.55/40+wow+look>bal, ag:at>.95/-.1/-35+happy+clap | !f50 ; #fanfare
.@door cu you | you:proud+dust | #door
9 cu you push | you:proud+cross | pop:37%~green~380~280 ; #ding
.@Nothing two you,m | m:happy+thumbs | #tick
10 cu ag crash | ag:nerv+call | #ring ; #badum
11 cu m push | m:cry+headhold | #thud
`.replace(' #sparkle ;', ''),
};
D2.O12 = {
  mood: 'day', title: '2 EGGS.\n*100 FLOORS.*', end: { mode: 'puzzle', who: 'you,m', arm: ['proud', 'headhold'].map((x, i) => i ? x : 'hips') }, stk: { q: '2 eggs, 100 floors. Fewest drops, worst case?', a: ['50', '19', '14'], ok: 2 }, music: 'march', look: { bgt: [.4, .66, .95], bgb: [.85, .94, 1] },
  cast: { m: ['s1 h:flat/blond t:tee/green l:navy', -1.15, .9, 35, { to: 'you' }], you: ['s3 h:locs/dark t:shirt/cream l:olive lash', 1.15, .9, -35, { to: 'm' }] },
  set(s) {
    s.add(PR.floor(24, 16, '#c9c4b8'), PR.tree(-3.2, -3, { h: 2.4 }), PR.tree(3.3, -3.4, { h: 2.8 }), PR.cloud(-2.4, 6.5, -8), PR.cloud(2.6, 8, -8, 1.3)); const FL = []; const tw = G(B(2.2, 10, 1.4, '#7f93b0', 0, 0, 0)); for (let i = 0; i < 100; i++) { FL.push([.17, .06, .02, i % 10 === 9 ? '#ffd23f' : '#d5e8f7', -.84 + (i % 10) * .187, .15 + Math.floor(i / 10) * .97 + .35, .71]); } s.add(tw.at(0, 0, -2.4)); const rows = N(100, i => { const m = B(1.9, .055, .02, '#d5e8f7', 0, .15 + i * .097, -1.69); s.add(m); return m; }); s.prop('tw', G(B(2.2, 9.8, .02, '#ffffff@.01', 0, .1, -1.6))); s.add(s.p.tw); const egg = (c = '#fff3dc') => S(.12, c, 0, 0, 0, 2).sc(.85, 1.1, .85); const e1 = s.prop('e1', G(egg())), e2 = s.prop('e2', G(egg('#e8c49a'))); const sp = s.prop('sp', G(C(.3, .34, .02, '#fffdf0', 0, .01, 0, 9), S(.1, '#ffc21f', 0, .04, 0, 1).sc(1, .5, 1), ...N(4, i => poly([[0, 0], [.1, 0], [.05, .1]], .01, '#fff3dc').at(cos(i * 1.6) * .28, .04, sin(i * 1.6) * .28)))).at(0, 0, .3); s.add(sp); const mk = N(12, i => { const f = [14, 27, 39, 50, 60, 69, 77, 84, 90, 95, 99, 100][i]; const g = G(B(.5, .05, .03, '#ff5a5a', 1.35, 0, 0), sign(String(f), .42, .28, { bg: '#ff5a5a', c: '#fff', font: 'InterX', d: .02 }, 1.8, .16, 0)).at(0, .15 + f * .097, -1.62); s.add(g); return g; }); const hen = s.prop('hen', G(S(.24, '#c8743a', 0, .3, 0, 1).sc(.85, .95, 1.2), S(.13, '#c8743a', 0, .58, .16, 1), C(0, .035, .1, '#f0a030', 0, 0, 0, 4).rx(PI / 2).at(0, .57, .27), ...[-1, 1].map(q => S(.022, '#111', q * .07, .62, .26, 0)), ...N(3, i => S(.045, '#e0383e', 0, .72 - i * .02, .2 - i * .06, 0)), poly([[0, 0], [-.25, .3], [0, .22], [.1, .34], [.12, .05]], .05, '#a5592a').ry(PI / 2).at(0, .3, -.2), ...[-1, 1].map(q => rod([q * .08, 0, 0], [q * .08, .12, 0], .014, '#f0a030')))).at(0, 0, .9); hen.sc(1.35); s.cam('all', [2.6, 3.4, 15.5], [.3, 5.0, -2], 40); s.cams.wide = { eye: [0, 1.7, 6.4], look: [0, 1.55, -.6], fov: 42 };
    return (t, c) => { hen.visible = c.on('hen'); hen.rotation.y = .2 * sin(t * 5); const st = c.on('fin') ? 14 : c.on('st') ? 1 + Math.floor(c.cue('st') / .55) : 0; mk.forEach((m, i) => m.visible = i < st); const q = c.cue('drop'); e1.visible = q >= 0 && q < .55; e1.position.set(0, lerp(5, .12, ei(cl(q / .55))), -1.2); sp.visible = q >= .55 && !c.on('clean'); sp.position.z = -1.0; e2.visible = c.on('two'); e2.position.set(.35, 1.1, .7); const h = c.on('drop') && !c.on('st') ? 50 : -1; rows.forEach((m, i) => { m.scale.x = i === h ? 1.1 : 1; }); };
  },
  shots: `
1 cam all push | - | #whistle ; pop:100 FLOORS~white~380~170
.@highest wide crash | m:look>up+wow+hold, you:think+chin | #clock
.@fewest cu you | you:smug+pinch | #tick
2 cu m crash | m:happy+throwit | #ding
3 wide crash | you:cringe+look>tw, m:shock+gasp2 | !drop ; #whistle ; #splash@now
.@floors cu you | you:flat+fingers | pop:49 LEFT~red~380~200 ; #slide
4 cu m | m:think+chin | !clean ; #tick
5 cu you | you:sus+shrug | pop:19~yellow~380~300 ; #tick
6 cam all crash | - | !st ; !clean ; #tick ; #tick@thirteen ; #tick@twelve
.@smaller cu you push | you:smug+pinch | pop:14, 13, 12…~yellow~380~150 ; #ding
7 cu m | m:wow+look>up | #clock
8 cam all crash | you:proud+hips | !fin ; pop:14~green~700~320 ; #fanfare
9 ins hen p6 d1.7 crash | - | !hen ; #squeak ; #badum
10 two m,you push d1.15 | m:scared+behind, you:nerv+shrug | #tick
`,
};
D2.O13 = {
  mood: 'sea', title: 'HE KEPT 98 COINS.\n*THEY VOTED YES.*', end: { mode: 'puzzle', who: 'cap,a', arm: ['cross', 'headhold'] }, stk: { q: '5 pirates, 100 coins. The captain keeps…', a: ['20', '50', '98'], ok: 2 }, music: 'sea*1.05',
  cast: { cap: ['s2 h:long/black t:suit/wine/cream/gold l:black hat:top/black bigbeard:black b:1.08', 0, -.9, 0, { to: 'cam', y: .4 }], a: ['s4 h:mohawk/ginger t:stripe/red/white l:brown w:1.25', -1.35, .55, 40, { to: 'cap' }], b: ['s1 h:slick/brown t:vest/navy/cream l:tan mo:brown', -.6, .95, 15, { to: 'cap' }], c: ['s6 h:braids/black t:turtle/olive l:char lash ear:gold hat:beanie/red', .6, .95, -15, { to: 'cap' }], e: ['s8 h:mop/grey t:shirt/tan l:brown wr beard:grey', 1.35, .55, -40, { to: 'cap' }] },
  set(s) {
    s.add(PR.planks(8, 7, '#9a6a3f', { n: 14 }), R(3.2, .4, 1.8, '#7a4e2c', 0, 0, -1.3, .03), B(40, .1, 30, '#2f8fb0', 0, -1.6, -14), C(.14, .18, 7, '#6b4226', 0, .4, -2.4), Q(3.6, 3, '#f4ead2', 0, 4.6, -2.3), texq(1.6, 1.4, (g, w, h) => { g.fillStyle = '#1b1626'; g.beginPath(); g.arc(w / 2, h * .42, w * .28, 0, TAU); g.fill(); g.fillRect(w * .34, h * .6, w * .32, h * .2); g.fillStyle = '#f4ead2'; for (const q of [-1, 1]) { g.beginPath(); g.arc(w / 2 + q * w * .11, h * .42, w * .075, 0, TAU); g.fill(); } }, 0, 4.7, -2.28, 0, { cut: true }), ...[-1, 1].map(q => B(.12, .7, 7, '#7a4e2c', q * 3.2, 0, 0)), B(.6, .08, 2.4, '#b5793f', 2.6, .5, -2.6).ry(.9), PR.cloud(-3, 6, -12, 1.4), PR.cloud(3.4, 5, -13, 1.2), barrel('#8a5a34', 'RUM').at(-2.5, 0, -1.6), G(rod([0, 0, 0], [0, .9, 0], .03, '#6b4226'), stkLogo(.8, 0, 1.2, 0, 0, { bg: '#0e1330' })).at(2.4, 0, -.6)); const chest = s.prop('chest', G(R(.9, .4, .5, '#7a4e2c', 0, 0, 0, .04), R(.95, .07, .54, '#d9a92f', 0, .36, 0, .02), ...N(26, i => C(.07, .07, .025, i % 2 ? '#ffd23f' : '#e0b23a', -.34 + (i % 7) * .115, .42 + Math.floor(i / 7) * .03, -.12 + (i % 3) * .12, 10).rx(.3 * (i % 3))))).at(0, .4, -.45); s.add(chest); const nm = { cap: 98, a: 0, b: 1, c: 0, e: 1 }; const tg = Object.keys(nm).map(k => { const g = s.prop('t' + k, lab(s, () => String(nm[k]), k === 'cap' ? .7 : .42, .36, 0, 0, 0, 0, { bg: nm[k] ? '#ffd23f' : '#e6e0d0' })); s.add(g); g.k = k; return g; }); s.cams.wide = { eye: [0, 2.0, 7.0], look: [0, 1.45, -.4], fov: 43 };
    return (t, c) => { tg.forEach(g => { const p = s.P[g.k], r = p.root.position; g.position.set(r.x, r.y + (g.k === 'cap' ? 2.55 : 2.05) * p.scale, r.z + .1); g.visible = g.k === 'cap' ? c.on('c98') : c.on('c' + g.k); if (c.on('back') && !c.on('done')) { const n = Math.min(4, 2 + Math.floor(c.cue('back') / .75)); g.visible = false; } }); };
  },
  shots: `
1 wide push | cap:proud+hips, a:angry+cross, b:sus+chin, c:sus+cross, e:tired+rest | #sail ; #gull
.@hundred ins chest p20 d1.2 crash | - | #coin ; #cash
.@plank cu cap | cap:evil+pointL | #splash
2 cu cap crash | cap:smug+pinch | !c98 ; pop:98~yellow~380~320 ; #cash
3 cu a crash | a:rage+flail | #scratch
4 cu a | a:cry | !ca ; pop:0~red~380~320 ; #wrong ; #coin@One
.@One cu b crash | b:wow+show | !cb ; pop:1~green~380~320
.@None#2 cu c | c:angry+hips | !cc ; pop:0~red~380~320 ; #wrong
.@One#2 cu e | e:happy+show | !ce ; pop:1~green~380~320 ; #coin
5 wide crash | b:happy+wave, e:happy+wave, cap:laugh+cheer, a:shock+gasp2, c:shock+gasp2 | #cheer ; pop:3 v 2~green~380~230
6 cu b | b:proud+shrug | #tick
7 cu e push | e:smile+pointup | pop:1 > 0~yellow~380~240@nothing ; #ding
8 cu cap push | cap:think+count | !back ; #tick ; #tick@three ; #tick@four
.@nothing cu cap crash | cap:smug+dust | #badum
9 wide push | cap:proud+present, a:sad+droop, c:sad+droop, b:happy+cheer, e:happy+cheer | !done ; #ding
.@better ins tb d2.2 | - | #coin
`.replace(' #sail ;', '').replace("b:sus+chin, c:sus+cross, e:tired", "b:sus+chin, c:sus+cross, e:tired").replace(/!c([abce]) ;/g, '!c$1 ;'),
};
import { folder } from "./folder.mjs"; Object.assign(D2, await folder("olymp"));   // b4: one file per reel in reels/olymp/
import { hooks } from "../core/hooks.mjs"; hooks(D2);   // NB03H and so on: new hook and CTA (kit/vary.py)
export default D2;
