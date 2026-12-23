import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const { STK, card, txt } = U; const OUT = '#1b1626', YEL = '#ffd23f';
// which question is live: L = [[question line, answer line], ...]
const live = (s, t, n0, k) => { for (let i = k - 1; i >= 0; i--) { const q = n0 + i * 2; if (t >= s.u[q - 1].s - .05) { const nx = s.u[q + 1]; const ans = t >= s.u[q].s - .02; return { i, ans, q: t - s.u[q - 1].s, a: t - s.u[q].s, left: cl((s.u[q].s - t) / (s.u[q].s - s.u[q - 1].s)), end: nx ? nx.s - .05 : 1e9 }; } } return null; };
D2.I01 = {
  mood: 'cool', title: "OPTIVER'S PACE\n*7 IN A ROW*", end: { mode: 'oa', who: 'r,k', arm: ['plank', 'pointcam'] }, stk: { qs: [['17 × 4', ['68', '64', '58', '78'], 0], ['206 − 88', ['128', '118', '108', '122'], 1], ['3/8 as a decimal', ['0.375', '0.38', '0.365', '0.83'], 0]] }, music: 'dnb*.85', capY: 1300,
  gap: { 3: '=4.7', 4: '=1.3', 5: '=4.7', 6: '=1.3', 7: '=4.7', 8: '=1.3', 9: '=4.7', 10: '=1.3', 11: '=4.7', 12: '=1.3', 13: '=4.7', 14: '=1.3', 15: '=4.7', 16: '=1.3' }, look: { key: [1.05, 1.1, 1.25] },
  cast: { r: ['s2 h:quiff/brown t:tee/orange l:shorts/navy f:white', 0, 0, 0, { to: 'none', nolook: 1, y: .22, base: 'walk' }], k: ['s7 h:buzz/black t:hoodie/slate l:slate g:shades f:red', 1.25, -.35, -50, { to: 'r', arm: 'cross' }] },
  set(s) {
    s.add(PR.floor(14, 12, '#2a3040'), PR.wall(14, 7, '#38425a', 0, -3), ...N(7, i => B(.1, 6, .1, i % 2 ? '#ff8a2a!' : '#46526e', -3.6 + i * 1.2, 0, -2.92)), ...[-1, 1].map(q => PR.tubeL(q * 1.6, 3.9, -1.2, 1.6))); PR.tilesOn(s.scene, 14, 12, { s: 1, c: '#252b3a' }); const tm = G(R(1.0, .18, 2.2, '#1b1e28', 0, 0, .1, .05), ...[-1, 1].map(q => R(.13, .06, 2.1, '#ff8a2a', q * .45, .17, .1, .02)), ...[-1, 1].map(q => C(.03, .03, 1.02, '#c9ccd4', q * .5, .16, .85)), rod([-.5, 1.12, .85], [.5, 1.12, .85], .032, '#c9ccd4'), ...[-1, 1].map(q => rod([q * .5, 1.05, .85], [q * .5, .98, .3], .03, '#c9ccd4'))); s.add(tm); const st = N(11, i => { const m = B(.74, .012, .07, '#4a5266', 0, .182, 0); s.add(m); return m; }); const pg = PR.penguin(); s.p.pg = pg; s.add(G(R(.6, .12, 1.3, '#1b1e28', 0, 0, 0, .04), ...[-1, 1].map(q => C(.02, .02, .7, '#c9ccd4', q * .28, .1, .5))).at(-1.35, 0, -.5)); s.prop('pen', pg); pg.at(-1.35, .13, -.5); const shoe = [-1, 1].map(q => PR.flame(.24)); s.add(shoe); s.prop('feet', G(B(.6, .5, .5, '#ffffff@.01', 0, .15, 0))); const sm = PR.puff(10, .3, '#c9ccd4', { sc: .09, up: .8, op: .4 }).at(0, .25, -.6); s.add(sm); const sweat = PR.rain(8, .8, .7, .3, { ball: .025, c: '#8fd8ff', sp: 1.4 }).at(0, 1.3, .1); s.add(sweat); s.ph = 0; s.cams.wide = { eye: [.5, 1.45, 5.6], look: [.05, 1.05, 0], fov: 40 }; s.cam('side', [3.9, 1.35, 2.7], [.1, 1.5, 0], 44); s.cam('lowf', [-1.0, .5, 3.7], [0, 1.62, 0], 46); const lv = [0, 1.0, 1.25, 1.5, 1.8, 2.15, 2.6, 3.1]; s.lvl = t => { const L = live(s, t, 2, 7); return L ? lv[L.i + 1] : .9; }; // integral of speed over time, so legs and belt never jump
    const tb = [0]; for (let i = 1; i < 2400; i++) tb.push(tb[i - 1] + s.lvl(i / 30) / 30); s.dist = t => tb[Math.min(2399, Math.max(0, Math.round(t * 30)))]; pg.legsum = 0; return (t, c) => { const d = s.dist(t), L = live(s, t, 2, 7), i = L ? L.i : -1; st.forEach((m, k) => { m.position.z = 1.1 - ((d * 2.4 + k * .2) % 2.2); }); s.P.r.xtra = { cyc: d * 2.4, pace: Math.max(1, s.lvl(t)) }; pg.position.y = .13 + .04 * abs(sin(d * 9)); pg.rotation.z = .16 * sin(d * 9); shoe.forEach((m, k) => { m.visible = i >= 5; const f = s.P.r; m.position.set((k ? .12 : -.12), .2, -.3 - .1 * sin(t * 9 + k)); m.flick(t); }); sm.visible = i >= 4; sm.run(t); sweat.visible = i >= 2; sweat.run(t); if (c.on('fly')) { const q = c.cue('fly'); s.P.r.root.position.z -= q * 5; s.P.r.root.position.y += Math.max(0, 1.6 * q - 2.6 * q * q); s.P.r.root.rotation.x = -q * 4; s.P.r.root.visible = q < .55; } };
  },
  hud(g, t, c) {
    const s = c.show, A = [['17 × 4', '68'], ['206 − 88', '118'], ['3/8 as a decimal', '0.375'], ['12% of 50', '6'], ['14²', '196'], ['0.9 × 0.8', '0.72'], ['702 ÷ 9', '78']]; const L = live(s, t, 2, 7); if (!L || t > s.u[15].s - .05) return; const k = back(L.q / .22); g.save(); g.translate(540, 330); g.scale(.9 + .1 * k, .9 + .1 * k); g.translate(-540, -330); rr(g, 60, 158, 960, 356, 44); g.fillStyle = '#0b0d14'; g.fill(); rr(g, 60, 146, 960, 356, 44); g.fillStyle = '#23283a'; g.fill(); rr(g, 88, 172, 904, 226, 26); g.fillStyle = L.ans ? '#0f3a22' : '#0d1018'; g.fill(); txt(g, L.ans ? A[L.i][1] : A[L.i][0], 540, 290, L.ans ? 210 : 176, L.ans ? '#5dff9a' : '#ff9b3d', { font: 'Mono', o: 0, maxW: 850 }); rr(g, 88, 416, 640, 30, 15); g.fillStyle = '#0d1018'; g.fill(); if (!L.ans) { rr(g, 88, 416, Math.max(30, 640 * L.left), 30, 15); g.fillStyle = L.left < .3 ? '#ff5a5a' : '#ff9b3d'; g.fill(); } txt(g, `Q${L.i + 1}/7`, 96, 471, 36, '#aeb7cf', { font: 'Mono', o: 0, al: 'left' }); txt(g, `${(s.lvl(t) * 7).toFixed(1)} km/h`, 984, 452, 58, '#ffd23f', { font: 'Mono', o: 0, al: 'right' }); g.restore();
  },
  shots: `
1 cam lowf push | r:smug+walk, k:sus+cross | #thud:.6
.@Seven cu k | k:flat+pinch | pop:7 QUESTIONS~yellow~380~140 ; #whistle
.@treadmill wide | r:nerv+run, k:neutral+hold | #engine:.4
2 mcu r push u.08 | r:focus+run | #tick
.+1.6 cam side | r:focus+run | #tick
.+3.2 xcu r u.12 | r:think+run | #clock
3 wide | r:happy+run | #right
4 cu k u.1 | k:flat+cross | #tick
.+1.4 ins pen p6 d1.7 u.35 | - | #quack
.+3.0 mcu r u.08 y-14 | r:sweat+run | #clock
5 cam side | r:smile+run | #right
6 cam lowf | r:sweat+run | #tick
.+1.5 cu r u.1 push | r:worry+run | #heart
.+3.1 ins feet p8 d1.6 | - | #clock
7 mcu r u.08 | r:star+run | #right
8 wide y-18 | r:tired+run, k:grin+hips | #tick
.+1.5 cu k u.1 crash | k:evil+pointcam | #tick
.+3.0 cu r u.1 | r:tongue+run | #clock
9 cam lowf | r:happy+run | #right
10 ins feet p6 d1.5 crash | - | #steam ; #tick
.+1.4 cam side shake | r:scared+run | #heart
.+3.0 xcu r u.12 | r:scared+run | #clock
11 wide | r:laugh+run | #right
12 ins feet p6 d1.35 crash | - | #fire ; #siren:.4
.+1.4 cu r u.1 quake | r:cry+run | #heart
.+3.0 cam lowf quake | r:shock+run | #clock
13 mcu r u.08 shake | r:star+run | #right
14 wide quake | r:shock+run+headhold, k:laugh+pointcam | #siren:.4 ; #tick
.+1.5 cu r u.1 quake | r:spiral+run | #heart ; #riser@+.8
.+3.1 cam lowf quake | r:ko+run | #clock
15 cam side crash | r:proud+run+cheer | #fanfare
16 wide crash | r:shock+flail, k:shock | !fly ; #whoosh ; #crash@+.5
.@The cu k push | k:smug+cross | pop:80 IN 8 MINUTES~yellow~380~130 ; #boom
`.replace(/r:focus\+walk/g, 'r:smug+walk'),
};
D2.I02 = {
  mood: 'warm', title: '*WHAT COMES NEXT?*\nBEFORE IT\'S GONE', ho: { size: 120 }, end: { mode: 'seq', who: 'chef,cus', arm: ['offer', 'eat'] }, stk: { q: '7, 10, 16, 28, 52, ?', a: ['100', '104', '96', '88'], ok: 0 }, music: 'lofi*1.0', capY: 1330, foot: true,
  gap: { 3: 2.3, 5: 2.3, 7: 2.3, 9: 2.3, 11: 3.0, 4: .5, 6: .5, 8: .5, 10: .5, 12: .5 }, look: { key: [1.3, 1.1, .86] },
  cast: { chef: ['s4 h:buzz/black t:shirt/white l:navy hat:chef mo:black bush', 0, -1.15, 0, { to: 'cam', arm: 'cross' }], cus: ['s6 h:locs/black t:sweater/royal l:char lash ear:gold', 1.5, 1.05, 215, { base: 'sit', seat: .62, y: .12, to: 'chef', arm: 'desk' }] },
  set(s) {
    s.add(PR.floor(12, 10, '#7a5a42'), PR.wall(12, 7, '#f0e2c8', 0, -2.8), ...N(5, i => G(Q(.95, .85, '#24346b', 0, 0, 0), D(.24, '#f6f1e4', 0, .02, .01, 20)).at(-2.4 + i * 1.2, 3.25, -1.6)), C(.03, .03, 7, '#7a4a2f', 0, 0, 0, 6).rz(PI / 2).at(3.5, 3.72, -1.6), ...[-1.9, 1.9].map(x => G(S(.28, '#ff5a4a!', 0, 0, 0, 1).sc(1, 1.15, 1), C(.1, .1, .05, '#23252f', 0, .28, 0), C(.1, .1, .05, '#23252f', 0, -.33, 0)).at(x, 2.75, -1.3)), B(7, 1.0, .9, '#8a5a34', 0, 0, .15), B(7.1, .06, 1.06, '#c98f55', 0, 1.0, .15), B(7, .05, .55, '#2a2d38', 0, 1.06, .1), ...[-1, 1].map(q => B(7, .09, .04, '#c9ccd4', 0, 1.06, .1 + q * .3)), PR.stool(1.5, 1.05, { c: '#c8202f', h: .6 })); const slats = N(26, i => { const m = B(.02, .008, .53, '#4a5266', 0, 1.112, .1); s.add(m); return m; }); const SQ = [[2, [2, 6, 12, 20, 30], 42, [0, 1, 2, 3, 4]], [4, [3, 4, 7, 11, 18], 29, [0, 1, 2, 3, 4]], [6, [5, 11, 23, 47], 95, [0, 1, 2, 3]], [8, [1, 2, 6, 24, 120], 720, [0, 1, 2, 3, 4]], [10, [7, 10, 16, 28, 52], 100, [2, 3, 4, 5, 6]]]; s.SQ = SQ; const topp = [i => R(.2, .07, .12, '#ff8a5a', 0, .08, 0, .03), i => R(.2, .06, .12, '#ffd23f', 0, .08, 0, .02), i => S(.07, '#4bd07a', 0, .1, 0, 1).sc(1.2, .7, .9), i => R(.2, .06, .12, '#e0506a', 0, .08, 0, .03), i => G(C(.08, .08, .1, '#1f3a2a', 0, .02, 0, 10), C(.06, .06, .02, '#fff', 0, .12, 0, 10))]; const plates = SQ.map(([l, a, an], j) => [...a, '?'].map((v, i) => { const m = G(C(.2, .13, .035, ['#c8202f', '#2f5bff', '#2f9d55', '#d9a92f', '#7a4fb0'][j], 0, 0, 0, 14), i < a.length ? G(R(.2, .05, .11, '#fffdf7', 0, .035, 0, .02), topp[(i + j) % 5](i)) : S(.09, '#ffffff', 0, .1, 0, 1), sign(String(v), .34, .25, { bg: i < a.length ? '#fff' : YEL, d: .02, font: 'Bricolage' }, 0, .36, .02)); s.add(m); return m; })); s.prop('belt', G(B(3.0, .5, .02, '#ffffff@.01', 0, 1.1, .15))); const prawn = s.prop('prawn', G(R(.42, .1, .2, '#fffdf7', 0, 0, 0, .04), T(.13, .06, '#ff7a4a', 0, .14, 0, 9, {}, PI * 1.2), S(.03, '#ff7a4a', .13, .2, 0, 0)), [0, .02, .08, 0, 0, 0, 1]); prawn.at(0, -6, 0); s.cams.wide = { eye: [0, 1.95, 4.9], look: [0, 1.5, 0], fov: 42 }; s.cam('belt', [-.45, 2.0, 4.9], [-.02, 1.42, .1], 44); s.cam('top', [-.3, 3.9, 3.7], [0, 1.32, .1], 44);
    const u = s.u; return (t, c) => { slats.forEach((m, i) => { m.position.x = 3.4 - ((t * .16 + i * .27) % 7); }); plates.forEach((P, j) => { const [l, a, an, wi] = SQ[j]; const q0 = u[l - 1]; const A = u[l].s; P.forEach((m, i) => { const ts = i < a.length ? q0.w[wi[i]][0] - .1 : q0.e + .05; const on = t >= ts && t < A + 1.3; m.visible = on; if (!on) return; const n = a.length + 1; const x0 = (i - (n - 1) / 2) * .37; const run = t > A + .55 ? 9 * (t - A - .55) ** 2 : 0; m.position.set(x0 + .16 * (A - t) * .35 - run, 1.115 + .25 * (1 - eo((t - ts) / .18)), .12); m.scale.setScalar(Math.max(.01, back((t - ts) / .2))); }); }); };
  },
  hud(g, t, c) { const s = c.show; for (const [j, [l, a, an, wi]] of s.SQ.entries()) { const q = s.u[l - 1], A = s.u[l]; const nx = s.u[l + 1]; if (t < q.s - .02 || t > nx.s - .05) continue; const ans = t >= A.s; g.save(); g.translate(0, -30 * (1 - eo((t - q.s) / .2))); card(g, 70, 150, 940, 300, { r: 20, bg: '#fff8ea', bc: '#c8202f', bw: 12, sh: 14, sc: '#7a1420' }); txt(g, `PLATE ${j + 1} OF 5`, 540, 206, 40, '#c8202f', { font: 'InterX', o: 0 }); const n = a.filter((_, i) => t >= q.w[wi[i]][0] - .05).length; const cells = [...a.slice(0, n).map(String)]; const step = 860 / (a.length + 1); cells.forEach((v, i) => txt(g, v, 110 + step * (i + .5), 330, 104, OUT, { font: 'Bricolage', o: 0, maxW: step - 14 })); const x = 110 + step * (a.length + .5); if (t > q.e - .1) { const k = back((t - q.e + .1) / .2); rr(g, x - step * .46, 262, step * .92, 136, 26); g.fillStyle = ans ? '#2f9d55' : YEL; g.fill(); txt(g, ans ? String(an) : '?', x, 332, (ans ? 104 : 116) * Math.max(.1, ans ? back((t - A.s) / .2) : k), ans ? '#fff' : OUT, { font: 'Bricolage', o: 0, maxW: step * .84 }); } if (!ans && t > q.e) { const f = cl((A.s - t) / (A.s - q.e)); rr(g, 100, 418, 880 * f + 8, 14, 7); g.fillStyle = f < .3 ? '#e0383e' : '#c8202f'; g.fill(); } g.restore(); return; } },
  shots: `
1 wide push | chef:smug+cross, cus:happy+desk | #ding
.@Five cam belt | - | #slide
.@Miss cu chef | chef:sus+pointcam | #sting
2 cam belt push | chef:rest | #tick ; #tick@six ; #tick@twelve ; #tick@twenty ; #tick@thirty
.+3.2 cu cus u.1 | cus:think+chin | #clock
3 cam belt | chef:smile | #right ; #slide@+.55
4 cam top push | - | #tick ; #tick@four ; #tick@seven ; #tick@eleven ; #tick@eighteen
.+3.3 cu chef u.1 | chef:sus+chin | #clock
5 cam belt | cus:happy+cheer | #right ; #slide@+.55
6 cam belt push | - | #tick ; #tick@eleven ; #tick@twenty ; #tick@forty
.+3.2 cu cus u.1 y18 | cus:sweat+count | #clock ; #heart
7 cam top | cus:star | #right ; #slide@+.55
8 cam belt push | - | #tick ; #tick@two ; #tick@six ; #tick@twenty ; #tick@one#2
.+3.5 two chef,cus u.45 | chef:grin+cross, cus:scared+headhold | #clock
9 cam belt | cus:wow | #right ; #slide@+.55
10 cam top push | chef:evil | #boom ; #tick@Seven ; #tick@ten ; #tick@sixteen ; #tick@twenty ; #tick@fifty
.+4.2 cu cus u.1 y-14 | cus:nerv+think | #clock ; #heart
.+5.7 cu chef u.1 | chef:sus+tilt | #clock
11 cam belt crash | cus:star+cheer | #fanfare
12 cu chef push | chef:happy+hold=prawn+offer | pop:5 / 5 = PRAWN~yellow~380~140 ; #ding
.@prawn wide | chef:proud+cross, cus:love+eat | #cheer:.6
.@Comment cu cus | cus:sus+pointcam | pop:YOUR SCORE?~yellow~380~150 ; #tick
`,
};
D2.I03 = {
  mood: 'hell', title: '6 FRACTIONS\nBEFORE IT *BURNS*', ho: { size: 122 }, end: { mode: 'oa', who: 'p,cat', arm: ['headhold', 'x'] }, stk: { qs: [['3/16 as a decimal', ['0.1875', '0.316', '0.163', '0.2'], 0], ['11/25', ['0.42', '0.44', '0.4', '0.55'], 1], ['9/40', ['0.225', '0.25', '0.22', '0.94'], 0]] }, music: 'folk*1.05', capY: 1330,
  gap: { 3: 2.7, 5: 2.7, 7: 2.7, 9: 2.7, 11: 2.9, 13: 2.9, 4: .35, 6: .35, 8: .35, 10: .35, 12: .35, 14: .35 }, look: { key: [1.45, .86, .5], sky: [.5, .32, .3], bgt: [.25, .1, .08], bgb: [.5, .22, .1], exp: 1.05 },
  cast: { p: ['s2 h:curly/black t:apron/white/red l:navy mo:black bush w:1.2 hat:chef', -.95, -.2, 40, { to: 'cam', arm: 'hips' }] },
  set(s) {
    s.add(PR.floor(12, 10, '#6b3a2a'), PR.wall(12, 7, '#b5563a', 0, -2.6), bake(N(70, i => [.42, .17, .05, shade('#a5472f', .8 + (i * 37 % 10) / 22), -4 + (i % 14) * .62 + (Math.floor(i / 14) % 2) * .3, .3 + Math.floor(i / 14) * .95, -2.52]), { cast: false }), G(R(2.6, 2.0, 1.2, '#d8cbb8', 0, 0, 0, .12), C(1.25, 1.3, .9, '#e6dac8', 0, 2.0, 0, 14), Q(1.5, 1.0, '#2a0e08', 0, 1.25, .62), ...N(9, i => { const a = PI * i / 8; return B(.26, .2, .16, i % 2 ? '#a5472f' : '#c8603f', 0, 0, 0).rz(a - PI / 2).at(cos(a) * .86, .95 + sin(a) * .82, .62); }), C(.24, .24, 2.2, '#c9bca8', 0, 2.6, -.1, 10)).at(.75, 0, -1.7)); const fl = N(9, i => { const f = PR.flame(.4 + (i % 3) * .14); s.add(f); f.bx = .75 - .62 + i * .155; f.at(f.bx, .8, -1.05); return f; }); const tb = PR.table(2.0, .9, .86, '#e8dcc8', { x: .7, z: .5 }); s.add(tb); const pz = s.prop('pz', G(C(.62, .62, .05, '#8a6b4a', 0, -.05, 0, 22))).at(.55, 1.42, .62).rx(1.05); const FR = [['3', '5'], ['7', '20'], ['5', '8'], ['11', '25'], ['3', '16'], ['9', '40']]; const ch = ['#e0a94f', '#f2b83f', '#c8402a']; const sl = FR.map((f, i) => { const a0 = i / 6 * TAU + PI / 2, w = TAU / 6 - .05; const wd = (r, y, c, h) => { const pts = [[0, 0], ...N(6, k => { const a = a0 + w * k / 5; return [cos(a) * r, -sin(a) * r]; })]; const m = poly(pts, h, c, 0, 0, 0); m.rotation.x = PI / 2; m.position.y = y + h; return m; }; const mid = a0 + w / 2; const good = G(wd(.6, 0, ch[0], .04), wd(.54, .04, ch[1], .02), ...N(3, k => C(.055, .055, .015, ch[2], cos(mid + (k - 1) * .28) * (.2 + k * .13), .06, sin(mid + (k - 1) * .28) * (.2 + k * .13), 8))); const bad = G(wd(.6, 0, '#2a2220', .04), wd(.54, .04, '#3a2c26', .02)); const num = G(sign(f[0] + '/' + f[1], .26, .15, { d: .01, bg: '#fff', font: 'Bricolage' }).rx(-PI / 2).at(cos(mid) * .37, .085, sin(mid) * .37)); const g = G(good, bad, num); g.good = good; g.bad = bad; g.num = num; g.mid = mid; pz.add(g); return g; }); const sm = PR.puff(16, .45, '#5a4a48', { sc: .12, up: 1.0, op: .5 }).at(.55, 1.6, .5); s.add(sm); const cat = PR.cat('#e2702d'); s.prop('cat', cat); cat.at(1.55, .86, .55).ry(-.5); s.prop('mouth', G(B(1.7, 1.2, .02, '#ffffff@.01', .75, .9, -1.0))); s.cams.wide = { eye: [.1, 1.95, 5.2], look: [.1, 1.5, -.3], fov: 42 }; s.cam('pizza', [.45, 2.75, 4.0], [.55, 1.36, .6], 38);
    return (t, c) => { const L = live(s, t, 2, 6); const heat = L ? (L.i + (1 - L.left)) / 6 : 0; fl.forEach((f, i) => { f.flick(t + i); f.scale.multiplyScalar(.7 + 1.3 * heat); }); sl.forEach((g, i) => { const cur = L && L.i === i && !L.ans; const past = L && (L.i > i || (L.i === i && L.ans)); const lift = cur ? .1 + .025 * sin(t * 9) : past ? .04 : 0; g.position.set(cos(g.mid) * lift, lift * .7, sin(g.mid) * lift); const burn = cur && L.left < .16 && i % 2 === 1; g.good.visible = !burn; g.bad.visible = burn; g.num.visible = true; }); sm.visible = heat > .3; sm.run(t); };
  },
  hud(g, t, c) { const s = c.show, A = [['3', '5', '0.6'], ['7', '20', '0.35'], ['5', '8', '0.625'], ['11', '25', '0.44'], ['3', '16', '0.1875'], ['9', '40', '0.225']]; const L = live(s, t, 2, 6); if (!L || t > s.u[13].s) return; const k = back(L.q / .22); g.save(); g.translate(540, 330); g.scale(.85 + .15 * k, .85 + .15 * k); g.rotate(L.i % 2 ? .02 : -.02); g.fillStyle = '#3a1408'; rr(g, -330, -186, 660, 386, 24); g.fill(); rr(g, -330, -200, 660, 386, 24); g.fillStyle = '#d9a86a'; g.fill(); rr(g, -306, -176, 612, 338, 14); g.fillStyle = '#f3dcb8'; g.fill(); const [a, b, d] = A[L.i]; const x = L.ans ? -170 : -60; txt(g, a, x, -84, 150, '#c8202f', { font: 'Bricolage', o: 0 }); g.fillStyle = '#c8202f'; rr(g, x - 95, -10, 190, 16, 8); g.fill(); txt(g, b, x, 88, 150, '#c8202f', { font: 'Bricolage', o: 0 }); if (L.ans) { txt(g, '=', -22, 0, 120, OUT, { font: 'Bricolage', o: 0 }); txt(g, d, 158, 4, 150 * back(L.a / .2), '#1f7a3e', { font: 'Bricolage', o: 0, maxW: 270 }); } else { const r = 86, cx = 190, cy = -4; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, -PI / 2, -PI / 2 + TAU * L.left); g.closePath(); g.fillStyle = L.left < .3 ? '#1b1626' : '#ff7a2a'; g.fill(); g.lineWidth = 10; g.strokeStyle = '#3a1408'; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); } g.restore(); },
  shots: `
1 wide push | p:smug+hips | #fire:.5
.@Six cam pizza | - | #tick
.@burning ins mouth p4 d1.2 crash | - | #fire ; #siren:.4
.@Go cu p crash | p:rage+pointcam | #whistle
2 cam pizza push | - | #tick
.+1.6 cu p u.1 | p:sus+chin | #clock
3 cam pizza | - | #right
4 cam pizza y14 push | - | #tick
.+1.7 ins mouth p4 d1.0 u.3 | - | #fire:.5 ; #clock
5 cu p u.1 crash | p:happy+thumbs2 | #right
6 cam pizza push | - | #tick
.+1.6 ins cat p6 d2.4 u.25 | - | #clock ; #tick
7 cam pizza y-14 | - | #right
8 cam pizza push | - | #tick
.+1.9 cu p u.1 shake | p:rage+megaphone | #fire:.6 ; #clock
9 wide y10 | p:laugh+clap | #right
10 cam pizza push | - | #tick ; #siren:.3
.+1.7 ins mouth p2 d.85 u.25 quake | - | #fire ; #heart
.+3.0 cu p u.1 | p:scared+headhold | #clock
11 cam pizza crash | - | #right
12 cam pizza push quake | - | #tick ; #siren:.4
.+1.6 xcu p u.12 | p:sweat+pray | #heart
.+2.9 ins mouth p2 d.7 u.2 quake | - | #fire ; #clock
13 cam pizza crash | - | #fanfare
14 cu p push | p:smug+cross | pop:INSTANTLY~yellow~380~160 ; #ding
.@Not cu p y-20 | p:flat+no+pinch | #badum
.@Comment wide | p:proud+present | pop:SLICES SAVED?~yellow~380~150 ; #tick
`,
};
D2.I03.end = { mode: 'oa', who: 'p', arm: ['headhold'] };

D2.I04 = {
  mood: 'pastel', title: '5 QUESTIONS.\n*1 TEDDY.*', end: { mode: 'prob', who: 'b,kid', arm: ['present', 'cheer'] }, stk: { qs: [['Two dice. Chance of a double?', ['1/6', '1/12', '1/36', '1/3'], 0], ['One die. Chance of a prime?', ['1/3', '1/2', '2/3', '1/6'], 1]] }, music: 'waltz*1.05', capY: 1330,
  gap: { 3: 2.3, 5: 2.3, 7: 2.4, 9: 2.4, 11: 3.2, 4: .3, 6: .3, 8: .3, 10: .3, 12: .4 }, look: { exp: 1.0, bgt: [.55, .75, .95], bgb: [1, .86, .8] },
  cast: { b: ['s1 h:curtain/ginger t:vest/red/white/navy l:cream hat:bowler/yellow mo:ginger bow', 0, 1.05, 0, { to: 'cam', arm: 'hold' }], kid: ['s7 h:afro/black t:sweater/teal l:royal b:.66 big:1.2', 24.95, 1.0, -30, { to: 'cam', arm: 'cheer' }] },
  set(s) {
    const CL = [['#ff5a5a', '#fff6e6'], ['#2f9de0', '#fff6e6'], ['#ffb02f', '#fff6e6'], ['#7a4fd0', '#fff6e6'], ['#2fae6a', '#fff6e6']]; const NM = ['COIN TOSS', 'ROLL ONE', 'DOUBLES', 'THREE COINS', 'WIN THE BEAR']; s.add(PR.floor(50, 14, '#e8d2a0').at(12, 0, 0), ...N(12, i => PR.cloud(-5 + i * 3.1, 5.4 + (i % 3) * .7, -10, 1.1, '#ffffff'))); const wheel = G(T(3.2, .1, '#ff8fb8', 0, 0, 0, 28), T(2.7, .05, '#ffffff', 0, 0, 0, 28), ...N(8, i => rod([0, 0, 0], [cos(i / 8 * TAU) * 3.2, sin(i / 8 * TAU) * 3.2, 0], .05, '#ffffff'))); const pods = N(8, i => { const m = G(R(.7, .5, .5, CL[i % 5][0], 0, -.55, 0, .1), C(.42, .42, .08, '#fff', 0, 0, 0, 10)); s.add(m); return m; }); wheel.at(3.2, 4.0, -8); s.add(wheel, ...[-1, 1].map(q => rod([3.2, 4, -8.1], [3.2 + q * 1.8, 0, -8.1], .1, '#ffffff'))); s.add(...CL.map(([a, b], j) => G(B(3.6, 1.0, .7, a, 0, 0, .1), ...N(6, i => B(.3, 1.01, .02, b, -1.5 + i * .6, 0, .46)), B(3.7, .08, .9, '#fffaf0', 0, 1.0, .1), B(.12, 3.0, .12, '#fffaf0', -1.75, 0, -.9), B(.12, 3.0, .12, '#fffaf0', 1.75, 0, -.9), B(3.5, 2.2, .08, shade(a, .75), 0, .9, -1.0), ...N(9, i => wedge(.42, .75, 1.5, i % 2 ? b : a, -1.68 + i * .42, 2.95, -.1).rx(0)), sign(NM[j], 2.6, .5, { bg: '#fff', c: a, font: 'Bangers' }, 0, 2.72, .5)).at(j * 6, 0, 0))); const coins = [[-.55, 'H'], [.55, 'T']].map(([x, f]) => { const m = PR.coin(.36, f, f); m.x = x; s.add(m); return m; }); const die1 = PR.die(.6, '#fffdf7'); s.add(die1); const dd = [-1, 1].map(q => { const m = PR.die(.5, q < 0 ? '#ff5a5a' : '#2f5bff', '#fff'); m.q = q; s.add(m); return m; }); const c3 = [-.85, 0, .85].map((x, i) => { const m = PR.coin(.3, 'H', 'H', '#c9ccd4'); m.x = x; s.add(m); return m; }); const cards = [PR.cardP('KH', 1, { w: .5 }), PR.cardP('9D', 1, { w: .5 })]; s.add(cards); const bear = s.prop('bear', G(S(.85, '#c98a4a', 0, .95, 0, 2).sc(1, 1.05, .85), S(.62, '#e8c08a', 0, .85, .33, 1).sc(1, 1, .7), S(.62, '#c98a4a', 0, 2.1, 0, 2), S(.26, '#e8c08a', 0, 1.95, .48, 1), S(.09, '#3a2418', 0, 2.05, .72, 0), ...[-1, 1].flatMap(q => [S(.22, '#c98a4a', q * .46, 2.6, 0, 1), S(.06, '#1b1626', q * .22, 2.25, .53, 1), S(.33, '#c98a4a', q * .85, 1.15, .25, 1), S(.38, '#c98a4a', q * .5, .3, .5, 1), S(.2, '#e8c08a', q * .5, .3, .82, 1)]), R(.5, .16, .1, '#ff5a5a', 0, 1.52, .55, .05))).at(23.6, 1.05, -.55).sc(.72); s.add(bear); s.prop('mic', G(C(.03, .12, .3, '#ff5a5a', 0, 0, 0, 10), C(.03, .03, .1, '#fff', 0, -.08, 0, 8)), [0, .05, .06, 1.3, 0, 0]).at(0, -6, 0); s.cams.wide = { eye: [.2, 1.75, 5.9], look: [0, 1.6, 0], fov: 42 }; for (let j = 0; j < 5; j++) { s.cam('q' + 'abcde'[j], [j * 6 - .3, 1.75, 4.9], [j * 6, 1.62, 0], 42); s.cam('c' + 'abcde'[j], [j * 6 + .5, 1.9, 3.1], [j * 6, 1.72, 0], 40); if (j === 4) s.cam('ce', [24.35, 1.95, 4.3], [24, 1.72, .4], 42); s.mark('m' + j, j * 6 + (j === 4 ? .15 : 1.05), 1.0, j === 4 ? 0 : -20); }
    return (t, c) => { wheel.rotation.z = t * .2; pods.forEach((m, i) => { const a = i / 8 * TAU + t * .2; m.position.set(3.2 + cos(a) * 3.2, 4 + sin(a) * 3.2, -7.9); }); const u = s.u; const spin = (n, m, x, y, z, i) => { const q = t - u[n - 1].s, A = u[n].s - t; const th = Math.max(0, 1 - q / 1.1); m.position.set(x, y + .5 * th * abs(sin(q * 5 + i)), z); return th; }; coins.forEach((m, i) => { const th = spin(2, m, m.x, 1.62, .55, i); m.rotation.x = th > 0 ? t * 22 : 0; m.rotation.y = .1 * sin(t * 2 + i); }); { const th = spin(4, die1, 6, 1.55, .5, 0); die1.rotation.set(th > 0 ? t * 14 : 0, th > 0 ? t * 9 : .5, 0); } dd.forEach((m, i) => { const th = spin(6, m, 12 + m.q * .45, 1.5, .5, i); m.rotation.set(th > 0 ? t * (13 + i) : 0, th > 0 ? t * 9 : .5 * m.q, 0); }); c3.forEach((m, i) => { const th = spin(8, m, 18 + m.x, 1.6, .55, i); m.rotation.x = th > 0 ? t * (19 + i) : 0; }); cards.forEach((m, i) => { const q = t - u[9].s - 1.0 - i * .45; const k = cl(q / .35); m.visible = q > 0; m.position.set(24 + (i ? .36 : -.36) - .1, 1.62 + .03 * sin(t * 3 + i), 1.15); m.rotation.set(0, i && t < u[10].s ? PI : (1 - k) * PI, i ? -.06 : .06); m.scale.setScalar(Math.max(.01, k)); }); bear.rotation.y = .12 * sin(t * 2); bear.position.y = 1.05 + (c.on('win') ? .15 * abs(sin(t * 7)) : 0); };
  }, hold0: { b: 'mic' },
  hud(g, t, c) { const s = c.show, A = [['2 coins', 'at least one head?', '3/4'], ['1 die', 'a prime number?', '1/2'], ['2 dice', 'a double?', '1/6'], ['3 coins', 'all the same?', '1/4'], ['2 cards', 'both red?', '25/102']]; const L = live(s, t, 2, 5); if (!L || t > s.u[11].s - .05) return; const k = back(L.q / .24); g.save(); g.translate(540, 320); g.scale(Math.max(.01, k), 1); const pth = d => { g.beginPath(); g.moveTo(-460, -160 + d); g.lineTo(460, -160 + d); for (let i = 0; i < 8; i++) { g.lineTo(460 - (i % 2 ? 0 : 22), -140 + i * 40 + d); } g.lineTo(460, 170 + d); g.lineTo(-460, 170 + d); for (let i = 7; i >= 0; i--) g.lineTo(-460 + (i % 2 ? 0 : 22), -140 + i * 40 + d); g.closePath(); }; pth(16); g.fillStyle = '#7a1f3a'; g.fill(); pth(0); g.fillStyle = L.ans ? '#d8f7d0' : '#fff3c4'; g.fill(); g.lineWidth = 8; g.strokeStyle = OUT; g.stroke(); if (L.ans) { txt(g, A[L.i][2], 0, 0, 230 * back(L.a / .2), '#1f9d55', { font: 'Bangers', o: 0, maxW: 700 }); if (L.i === 4) txt(g, '= 24.5%', 0, 128, 58, OUT, { font: 'Bangers', o: 0 }); } else { txt(g, A[L.i][0].toUpperCase(), 0, -62, 150, '#e0383e', { font: 'Bangers', o: 0, maxW: 820 }); txt(g, A[L.i][1], 0, 58, 88, OUT, { font: 'Bangers', o: 0, maxW: 820 }); rr(g, -400, 118, Math.max(20, 800 * L.left), 24, 12); g.fillStyle = L.left < .3 ? '#e0383e' : '#2f9de0'; g.fill(); } g.restore(); },
  shots: `
1 cu b crash | b:grin+megaphone | #fanfare
.@Five wide | b:proud+present | #cheer:.5
.@giant ins bear p4 d1.15 crash | - | #ding ; pop:GIANT TEDDY~yellow~380~150
.@dignity cu b | b:evil+rub | #badum
2 cam qa push | b:at>m0+smile+point>cam | #coin ; #coin@+.3
.+1.9 cu b u.1 y-16 | b:sus+chin+hold | #clock
3 cam qa crash | b:happy+cheer | #right
4 cam qb push | b:at>m1+smile+present | #slot
.+1.8 cu b u.1 | b:sus+pinch | #clock
5 cam qb crash | b:happy+cheer | #right
6 cam qc push | b:at>m2+grin+present | #slot
.+1.8 cam cc d1.3 | b:sus | #clock
7 cam qc crash | b:happy+clap | #right
8 cam qd push | b:at>m3+smile+present | #coin ; #coin@+.2 ; #coin@+.4
.+2.0 cu b u.1 y20 | b:evil+chin | #clock
9 cam qd crash | b:happy+cheer | #right
10 cam qe push | b:at>24.95/1.0/-20+grin+megaphone, kid:at>23.05/1.0/25+wow | #roll
.@Two#1 cam ce u.12 | - | #cards ; #cards@+.45
.+4.3 cu kid u.1 | kid:nerv+pray | #heart ; #clock
11 cam qe crash | b:proud+pointup, kid:star+cheer | #right
.@red cam ce | - | pop:26/52 × 25/51~white~380~120 ; #tick
12 cam qe push | kid:love+cheer, b:laugh+clap | !win ; conf ; #fanfare
.@Comment cu b | b:smug+pointcam | pop:YOUR SCORE?~yellow~380~150 ; #tick
`,
};
const snail = () => { const g = G(R(.34, .16, .9, '#e8c79a', 0, 0, .1, .08), S(.1, '#e8c79a', 0, .3, .52, 1), rod([-.05, .34, .52], [-.09, .56, .58], .016, '#e8c79a'), rod([.05, .34, .52], [.09, .56, .58], .016, '#e8c79a'), S(.045, '#fff', -.09, .58, .58, 1), S(.045, '#fff', .09, .58, .58, 1), S(.022, '#1b1626', -.09, .58, .62, 0), S(.022, '#1b1626', .09, .58, .62, 0), T(.2, .13, '#c8603f', 0, .42, -.05, 14, {}, TAU, 8).ry(PI / 2), S(.13, '#e8a05f', 0, .42, -.05, 1), R(.3, .1, .06, '#ffd23f', 0, .3, -.42, .02)); return g; };
D2.I05 = {
  mood: 'dusk', title: 'HOLD THE SCREEN\nWHEN IT GOES *GREEN*', ho: { size: 112 }, end: { mode: 'streak', who: 'nan,cart', arm: ['cheer', 'headhold'] }, stk: { to: 21 }, music: 'techno*.9', capY: 1330, foot: false,
  gap: { 3: 3.6, 5: 2.6, 6: .9, 7: 4.4 }, look: { key: [1.3, .95, .85], bloom: .7 },
  cast: { nan: ['s2 h:curly/white t:puffer/purple l:slate hat:helmet/yellow g:gold', -1.0, .1, 0, { base: 'sit', seat: .5, y: .12, to: 'cam', arm: 'steer' }], cart: ['s5 h:spiky/black t:hoodie/lime l:navy hat:helmet/red', 1.0, .1, 0, { base: 'sit', seat: .34, y: .36, to: 'cam', arm: 'fist' }], bro: ['s7 h:afro/black t:sweater/red l:royal b:.62 big:1.25', 20, 0, 0, { to: 'cam', arm: 'phone2' }] },
  set(s) {
    s.add(PR.floor(16, 60, '#4a4d5a').at(0, 0, -20), ...[-1, 1].flatMap(q => [B(.5, .06, 60, '#fff', q * 3.2, -.02, -20), ...N(20, i => B(.52, .07, 1.0, '#e0383e', q * 3.2, -.02, 4 - i * 2)), B(3, 1.2, 40, '#6a7a5a', q * 5.4, -.4, -18)]), ...N(12, i => N(2, j => B(.55, .012, .55, (i + j) % 2 ? '#fff' : '#1b1626', -3.0 + i * .55, 0, 1.55 + j * .55))), ...N(3, i => B(.08, .012, 40, '#fff', [-2.1, 0, 2.1][i] * .6 + 0, .001, -19)).slice(1, 2)); s.add(...[-1, 1].map(q => C(.1, .1, 4.4, '#23252f', q * 2.9, 0, -.9, 8)), R(6.1, .34, .3, '#23252f', 0, 4.2, -.9, .05), R(3.6, 1.15, .34, '#15161d', 0, 3.05, -.8, .1)); const lamps = N(5, i => { const m = G(D(.27, '#2a2b33', 0, 0, .19, 20), D(.235, '#e0383e!', 0, 0, .2, 20), D(.235, '#3dff7a!', 0, 0, .2, 20), D(.235, '#4a9aff!', 0, 0, .2, 20)).at(-1.36 + i * .68, 3.62, -.8); s.add(m); return m; }); s.prop('lamps', G(B(3.6, 1.2, .02, '#ffffff@.01', 0, 3.02, -.6))); PR.crowd(s, 2, { x0: 4.4, x1: 7.4, z0: -1.4, dz: -1.4, y0: .8, dy: .3, n: 4, seed: 61, act: 'jump' }, randSpec); PR.crowd(s, 2, { x0: -7.4, x1: -4.4, z0: -1.4, dz: -1.4, y0: .8, dy: .3, n: 4, seed: 63, act: 'jump' }, randSpec); /* scooter */ const sco = s.prop('sco', G(R(.6, .12, 1.3, '#c8202f', 0, .16, .15, .05), R(.5, .1, .46, '#23252f', 0, .54, -.1, .04), R(.5, .55, .08, '#23252f', 0, .6, -.34, .04), B(.12, .32, .12, '#5a6372', 0, .24, -.1), rod([0, .25, .72], [0, 1.12, .52], .03, '#c9ccd4'), rod([-.28, 1.12, .52], [.28, 1.12, .52], .025, '#23252f'), R(.36, .28, .24, '#d9a04a', 0, .78, .76, .03), ...[[-.28, -.32], [.28, -.32], [-.22, .62], [.22, .62]].map(([x, z]) => C(.15, .15, .1, '#1a1b22', 0, 0, 0, 12).rz(PI / 2).at(x + .05, .15, z)))).at(-1.0, 0, .1); /* trolley */ const tr = G(...N(7, i => rod([-.34 + i * .113, .42, .72], [-.34 + i * .113, 1.0, .86], .012, '#c9ccd4')), ...N(4, i => rod([-.38, .45 + i * .18, .74 + i * .035], [.38, .45 + i * .18, .74 + i * .035], .012, '#c9ccd4')), ...[-1, 1].flatMap(q => [...N(6, i => rod([q * .36, .42, -.4 + i * .22], [q * .42, 1.0, -.44 + i * .24], .012, '#c9ccd4')), ...N(3, i => rod([q * .37, .5 + i * .22, -.44], [q * .37, .5 + i * .22, .8], .012, '#c9ccd4'))]), B(.74, .02, 1.16, '#aeb7c4', 0, .42, .15), ...[[-.3, -.3], [.3, -.3], [-.28, .62], [.28, .62]].map(([x, z]) => G(rod([x, .42, z], [x, .16, z], .02, '#8a93a3'), C(.09, .09, .06, '#1a1b22', 0, 0, 0, 10).rz(PI / 2).at(x + .03, .09, z)))).at(1.0, 0, .1); s.prop('tr', tr); const sn = s.prop('sn', snail()); sn.at(0, 0, .95).sc(1.25); s.prop('snf', G(B(.5, .5, .5, '#ffffff@.01', 0, .5, 1.2))); s.add(PR.floor(8, 8, '#7a5fae').at(20, 0, 0), PR.wall(8, 6, '#c8a8f0', 20, -2), PR.sofa(20, -1.0, { c: '#ff8fb8' }), PR.pic('WORLD CHAMPION\n(under 9s)', 1.4, .8, 20, 2.6, -1.92, 0)); s.cams.wide = { eye: [0, 1.7, 7.6], look: [0, 2.05, 0], fov: 42 }; s.cam('grid', [-.6, 1.1, 5.4], [0, 1.35, 0], 44); const go = s.go = () => ({ g1: s.u[1].e + 2.1, blue: s.u[3].e + .95, g2: 1e9, g3: s.u[5].e + 2.7 }); const T0 = go(); s.G = T0;
    return (t, c) => { const G_ = s.G; const red = i => { for (const [a, b] of [[s.u[1].s, G_.g1], [s.u[3].s, G_.blue], [s.u[5].s, G_.g3]]) if (t >= a && t < b) return t - a > .3 + i * .32; return false; }; const green = (t >= G_.g1 && t < G_.g1 + 1.5) || (t >= G_.g3 && t < G_.g3 + 1.7), blue = t >= G_.blue && t < s.u[4].e; lamps.forEach((m, i) => { m.children[1].visible = !green && !blue && red(i); m.children[2].visible = green; m.children[3].visible = blue; }); const mv = (a, v) => t >= a ? v * (t - a) + 3 * (t - a) ** 2 : 0; const r1 = t < s.u[3].s ? mv(G_.g1, .5) : t < G_.g3 ? 0 : mv(G_.g3, .5); const jit = .012 * sin(t * 40); const bl = blue ? Math.min(.55, mv(G_.blue, 1.2)) : 0; for (const [p, o, k] of [[s.P.nan, sco, 1], [s.P.cart, tr, .75]]) { const d = r1 * k + (p === s.P.cart ? bl : 0); o.position.z = .1 + d; o.position.y = jit * .4; p.root.position.z = .1 + d; p.root.position.y += jit * .4; } sn.position.z = .95 + (r1 > 0 ? .06 * r1 : 0) + .02 * sin(t * 3); };
  },
  hud(g, t, c) {
    const s = c.show, G_ = s.G; for (const [a, L] of [[G_.g1, 1.5], [G_.g3, 1.7]]) if (t >= a - .017 && t < a + L) { const ms = Math.max(0, Math.round((t - a) * 1000)); g.fillStyle = `rgba(35,230,110,${.34 + .4 * Math.exp(-(t - a) * 6)})`; g.fillRect(0, 0, 1080, 1920); g.lineWidth = 50; g.strokeStyle = '#2bff7f'; g.strokeRect(0, 0, 1080, 1920); txt(g, 'HOLD!', 540, 700, 190, '#fff', { font: 'Anton', o: .1 }); rr(g, 130, 800, 820, 300, 46); g.fillStyle = '#0d1018'; g.fill(); g.lineWidth = 10; g.strokeStyle = '#fff'; g.stroke(); txt(g, String(ms).padStart(3, '0'), 500, 955, 230, ms < 250 ? '#5dff9a' : ms < 450 ? '#ffd23f' : '#ff6a5a', { font: 'Mono', o: 0, maxW: 560 }); txt(g, 'ms', 860, 1000, 80, '#aeb7cf', { font: 'Mono', o: 0 }); return; }
    if (t >= G_.blue && t < s.u[4].s) { g.fillStyle = 'rgba(40,110,255,.42)'; g.fillRect(0, 0, 1080, 1920); g.lineWidth = 50; g.strokeStyle = '#4a9aff'; g.strokeRect(0, 0, 1080, 1920); return; }
    const w = [[s.u[1].e, G_.g1], [s.u[3].e, G_.blue], [s.u[5].e, G_.g3]].some(([a, b]) => t > a && t < b); if (w) { txt(g, 'WAIT...', 540, 470 + 8 * sin(t * 20), 150, '#ff6a5a', { font: 'Anton', o: .14 }); }
  },
  shots: `
1 wide push | nan:focus+steer, cart:rage+fist | #engine:.5
.@green ins lamps p-2 d1.0 crash | - | #beep
.@number cam grid | nan:smug, cart:nerv | pop:PAUSE = YOUR SCORE~yellow~380~110 ; #shutter
2 cam grid push | nan:focus, cart:focus | pop:ROUND 1~white~380~190 ; #beep ; #beep@+.35 ; #beep@+.7
.@Wait ins lamps p-2 d1.15 | - | #heart
.+2.0 wide static | nan:focus, cart:sweat | #heart ; #engine:.6
3 cu nan crash | nan:laugh+cheer | list:Under 250 ms = quick ; #cheer:.5
4 cam grid push | nan:focus+steer, cart:focus | pop:ROUND 2~white~380~190 ; #beep ; #beep@+.35 ; #beep@+.7
.@early cu cart | cart:nerv+fist | #heart ; #engine:.5
.+1.7 wide static | nan:sus | #heart
5 cu cart crash | cart:cringe+facepalm | pop:BLUE~blue~380~260 ; #wrong
.@Blue ins sn p8 d1.5 | - | #laugh ; #badum@green
6 cam grid push | nan:rage+steer, cart:rage+fist | pop:FINAL~yellow~380~230 ; #beep ; #beep@+.35 ; #beep@+.7
.@podium ins snf p6 d1.6 | - | #heart
.+1.7 wide static | nan:focus, cart:pray+sweat | #heart ; #engine:.8 ; #riser@+.4
7 cu nan crash | nan:cool+cheer | #ding
.@time cu nan y-16 | nan:smug+thumbs | #tick
.@brother cu bro crash | bro:evil+phone2 | tag:bro~LITTLE BROTHER~118 ms ; #laugh
`.replace('nan:cool+cheer', 'nan:proud+cheer'),
};
D2.I06 = {
  mood: 'cool', title: 'MOST PEOPLE\nBREAK AT *7*', end: { mode: 'oa', who: 'you,g', arm: ['headhold', 'salute'] }, stk: { qs: [['Memory: what was digit 4?', ['7', '2', '9', '5'], 2]] }, music: 'tense', capY: 1345, foot: false,
  gap: { 3: 2.4, 4: 3.8, 5: 4.8, 6: 3.7, 7: 2.6, 8: .3 }, look: { key: [1.12, 1.08, 1.0] },
  cast: { you: ['s2 h:mop/sand t:puffer/red l:navy pack:forest', -.45, 1.1, 165, { to: 'brd', arm: 'rest' }], g: ['s5 h:crop/black t:suit/navy/white/red l:navy hat:police/navy mo:black', 1.05, .55, -25, { to: 'you', arm: 'pocket' }] },
  set(s) {
    s.add(PR.floor(22, 16, '#cfd6de')); PR.tilesOn(s.scene, 22, 16, { s: 1.2, c: '#bcc5cf' }); s.add(PR.wall(22, 10, '#8fa3b5', 0, -6), ...N(5, i => G(B(.3, 9, .3, '#5a6b7c', -5 + i * 2.5, 0, -5.4), ...[-1, 1].map(q => rod([-5 + i * 2.5, 6.4, -5.4], [-5 + i * 2.5 + q * 1.2, 8.4, -5.4], .1, '#5a6b7c')))), ...N(4, i => Q(1.9, 3.4, '#d8ecfa!', -3.75 + i * 2.5, 5.0, -5.85))); const NUM = ['472', '80316', '5917384', '620958471']; s.NUM = NUM; const w = (l, e) => [s.u[l - 1].s, e]; const win = t => { const u = s.u; const V = [[u[1].s - .15, u[1].e + 1.0], [u[2].e - .1, u[2].e + 2.2], [u[3].e - .15, u[3].e + 2.9], [u[4].e - .15, u[4].e + 3.6]], RV = [u[2].s, u[3].s, u[4].s, u[6].s]; for (let i = 3; i >= 0; i--) { if (t < V[i][0]) continue; if (t < V[i][1]) return { i, a: V[i][0], b: V[i][1], show: 1 }; if (t >= RV[i]) return { i, a: RV[i], b: 1e9, show: 2 }; return { i, a: V[i][1], b: RV[i], show: 0 }; } return null; }; s.win = win; const flap = texq(3.5, 1.55, (g, W, H, t) => { g.fillStyle = '#14161f'; g.fillRect(0, 0, W, H); block(g, 'DEPARTURES', W * .03, H * .03, W * .6, H * .15, { font: 'InterX', c: '#ffd23f', al: 'left' }); const v = win(t); const st = v ? ['SAY IT', 'REMEMBER', 'ANSWER'][v.show] : 'PLATFORM 9'; block(g, st, W * .6, H * .04, W * .37, H * .13, { font: 'Mono', c: v && !v.show ? '#ff6a5a' : '#aeb7cf', al: 'right' }); const n = v ? NUM[v.i].length : 9; const cw = Math.min(W * .96 / n, W * .15), x0 = W / 2 - cw * n / 2; for (let i = 0; i < n; i++) { const x = x0 + i * cw + cw * .05, y = H * .27, cw2 = cw * .9, h2 = H * .56; rr(g, x, y, cw2, h2, 14); g.fillStyle = '#262a38'; g.fill(); let chd = ' '; if (v && v.show) { const q = t - v.a - i * .04; chd = q < .22 ? String(Math.floor(t * 40 + i * 3) % 10) : NUM[v.i][i]; } else if (v) chd = t - v.a < .25 ? String(Math.floor(t * 40 + i * 7) % 10) : '-'; if (chd) txt(g, chd, x + cw2 / 2, y + h2 / 2, h2 * .8, chd === '-' ? '#5a6372' : v && v.show === 2 ? '#5dff9a' : '#fff', { font: 'Mono', o: 0, maxW: cw2 * .92 }); g.fillStyle = '#14161f'; g.fillRect(x, y + h2 / 2 - 3, cw2, 6); } if (v && v.show && v.b < 1e8) { g.fillStyle = '#ffd23f'; g.fillRect(W * .03, H * .9, W * .94 * cl((v.b - t) / (v.b - v.a)), H * .04); } }, 0, 3.3, -1.45, 0, { dyn: 1, glow: 1, res: 300 }); const brd = s.prop('brd', G(R(3.7, 1.75, .14, '#0b0d14', 0, 2.43, -1.55, .04), flap, ...[-1, 1].map(q => C(.03, .03, 5, '#3a3d48', q * 1.4, 4.1, -1.55, 6)))); s.add(brd); const tr = G(...N(3, i => G(R(3.6, 2.0, 1.5, '#e8edf4', 0, .35, 0, .16), B(3.3, .6, 1.52, '#22304a', 0, 1.35, 0), B(3.62, .22, 1.52, '#c8202f', 0, .75, 0)).at(i * 3.75, 0, 0))); tr.at(12, 0, -4.2); s.add(tr); PR.crowd(s, 2, { x0: -2.6, x1: 2.6, z0: -.6, dz: 1.0, dy: 0, n: 6, yaw: 180, seed: 621, skip: (x, z) => abs(x) < 1.15 }, randSpec); s.add(G(R(.42, .6, .26, '#2f9d8a', 0, .08, 0, .05), C(.015, .015, .4, '#8a93a3', 0, .68, 0, 6)).at(-1.0, 0, 1.0)); s.cams.wide = { eye: [.1, 1.75, 6.9], look: [0, 2.35, -.8], fov: 43 }; s.cam('brd', [0, 2.7, 7.0], [0, 2.62, -1.45], 43); s.cam('face', [-.6, 1.65, -1.6], [-.45, 1.38, 1.1], 38);
    return (t, c) => { const q = c.cue('train'); tr.position.x = q >= 0 ? lerp(12, -3.6, eo(q / 1.2)) : 12; };
  },
  shots: `
1 wide push | you:smile+pocket, g:smug | #bell
.@disappears cam brd | - | #tick
.@loud cam face crash | you:focus+look>brd | pop:OUT LOUD~yellow~380~170 ; #whistle
2 cam brd static | - | #count ; #tick
.+2.3 cam face | you:think+look>brd | #clock
3 cam brd static | - | #right ; #count@digits
.+3.6 cam face push | you:think+count | #clock
4 cam brd | g:smile+thumbs | #right
.@Now cam brd static | - | #count@Seven ; #clock@Seven
.+4.5 cam face push | you:sweat+headhold | #heart ; #clock
5 cam brd | - | #right
.@break cu g crash | g:evil+rub | #riser:.5
.@Nine cam brd static | - | #count ; #clock@+1.4 ; #heart@+2.4
6 cam face crash | you:shock+headhold | #sting
.@Without cu g | g:sus+pointcam | #scratch
.+2.3 cam face push | you:nerv+count | #clock ; #heart
7 cam brd static | - | #slot
.@train's wide | you:star+cheer, g:happy+present | !train ; #train ; #whistle
8 cu g push | g:proud+hips | #tick
.@trained cam face | you:proud+fist | #level
.@Comment cu g | g:smug+pointcam | pop:3, 5, 7 OR 9?~yellow~380~140 ; #tick
`.replace(".+2.2 xcu you y180 u.2 | - | #clock ; #heart\n", ''),
};
D2.I07 = {
  mood: 'warm', title: 'THE SALE IS\n*LYING TO YOU*', end: { mode: 'oa', who: 'm,sh', arm: ['megaphone', 'headhold'] }, stk: { qs: [['40% off, then 20% off. Total?', ['60%', '52%', '48%', '50%'], 1], ['£60 after 25% off. Before?', ['£75', '£80', '£85', '£90'], 1]] }, music: 'chip*.8', capY: 1340, foot: false,
  gap: { 2: 2.4, 4: 2.2, 6: 2.4, 8: 2.2, 3: .35, 5: .35, 7: .35, 9: .4 }, look: { key: [1.2, 1.08, .95], bgt: [.9, .3, .35], bgb: [1, .8, .7] },
  cast: { m: ['s1 h:slick/blond t:suit/red/white/yellow l:red hat:none', 1.0, .3, -25, { to: 'cam', arm: 'hold' }], sh: ['s6 h:wild/black t:puffer/teal l:navy bags lash', -.95, .75, 25, { to: 'm' }] },
  set(s) {
    s.add(PR.floor(50, 14, '#f4efe6').at(12, 0, 0)); PR.tilesOn(s.scene, 40, 12, { s: 1, c: '#e2d8c8' }); s.add(PR.wall(60, 7, '#fbe3d0', 12, -3)); for (let j = 0; j < 4; j++) s.add(...N(5, i => G(B(.02, .5, .02, '#8a8d96', 0, 4.1, 0), sign('SALE', .8, .42, { bg: '#e0383e', c: '#fff', font: 'Anton' }, 0, 3.9, 0)).at(j * 8 - 2.4 + i * 1.2, 0, -1.6 - (i % 2) * .5))); /* 1 telly */ const tv = PR.monitor(PR.chart({ up: 1, seed: 4 }), 0, 1.25, -1.0, 0, { w: 1.9, h: 1.1 }); s.add(PR.table(2.4, .7, .8, '#ffffff', { z: -1.0, leg: '#c9ccd4' }), tv, ...[-2.3, 2.3].map((x, i) => PR.monitor(PR.chart({ up: 0, seed: 7 + i, c: '#ff6a5a' }), x, 1.25, -1.5, 0, { w: 1.2, h: .75 }))); /* 2 jacket */ const man_ = s.extra('s1 h:bald t:puffer/orange l:navy', 8, -.7, 10, { act: 'still', face: 0 }); s.add(C(.6, .66, .22, '#ffffff', 8, 0, -.7, 18)); man_.position.y = .22; const lift = G(); s.add(PR.shelf(6.2, -2.4, { w: 1.4, seed: 3 }), PR.shelf(9.8, -2.4, { w: 1.4, seed: 5 })); /* 3 toaster */ const toast = s.prop('toast', G(R(.7, .5, .42, '#c9ccd4', 0, 0, 0, .1), B(.5, .02, .08, '#23252f', 0, .5, -.08), B(.5, .02, .08, '#23252f', 0, .5, .1), R(.42, .3, .05, '#d9a04a', 0, .42, -.08, .05), R(.42, .3, .05, '#d9a04a', 0, .4, .1, .05), B(.05, .12, .06, '#23252f', .37, .25, 0))).at(16, .92, -.6); s.add(toast, C(.7, .8, .9, '#ffb7a0', 16, 0, -.6, 20), ...N(6, i => PR.gift(14.2 + (i % 3) * .5, Math.floor(i / 3) * .4, -1.9, { w: .42, h: .36, d: .4, c: ['#2f5bff', '#2f9d55', '#ffd23f'][i % 3], r: '#fff' })), ...N(6, i => PR.gift(17.1 + (i % 3) * .5, Math.floor(i / 3) * .4, -1.9, { w: .42, h: .36, d: .4, c: ['#7a4fd0', '#e0383e', '#4bc0d0'][i % 3], r: '#fff' }))); /* 4 gnomes */ const gn = N(3, i => { const m = G(C(.28, .34, .55, ['#2f5bff', '#e0383e', '#2f9d55'][i], 0, 0, 0, 10), S(.22, '#e9b896', 0, .72, 0, 1), C(0, .25, .55, ['#e0383e', '#2f9d55', '#ffb02f'][i], 0, .82, 0, 10), C(.2, .02, .4, '#ffffff', 0, .28, .15, 8), S(.05, '#e8a07a', 0, .7, .22, 0), ...[-1, 1].map(q => S(.028, '#1b1626', q * .08, .78, .2, 0))).at(24 - .85 + i * .85, .5, -.6).sc(1.15); s.add(m); return m; }); s.prop('gn', G(B(2.4, 1.6, .02, '#ffffff@.01', 24, .5, -.4))); s.add(R(3, .5, 1.0, '#8fd0a0', 24, 0, -.6, .05)); const price = s.prop('price', G(...['1', '2', '3', '4'].map(() => G()))); s.prop('mic', G(C(.03, .13, .32, '#ffd23f', 0, 0, 0, 10), C(.03, .03, .1, '#fff', 0, -.08, 0, 8)), [0, .05, .06, 1.3, 0, 0]).at(0, -6, 0); const mob = N(9, i => { const e = s.extra(randSpec(rng(900 + i * 17)), 0, 0, 90, { act: 'jump' }); e.i = i; return e; }); s.cams.wide = { eye: [0, 1.75, 5.9], look: [0, 1.7, -.3], fov: 42 }; for (let j = 0; j < 4; j++) s.cam('s' + 'abcd'[j], [j * 8 - .3, 1.8, 4.9], [j * 8, 1.78, -.4], 42); for (let j = 0; j < 4; j++) { s.mark('mm' + j, j * 8 + 1.1, .45, -25); s.mark('ss' + j, j * 8 - 1.05, .65, 25); } s.till = s.add(R(1.4, 1.0, .7, '#ffffff', 31.6, 0, -.2, .05), R(.5, .35, .4, '#23252f', 31.8, 1.0, -.2, .04)); s.cam('till', [31.4, 1.75, 4.6], [31.5, 1.55, -.2], 40); s.mark('mt', 32.0, -.95, 0); s.mark('st', 30.8, .35, 40);
    return (t, c) => { mob.forEach(e => { const q = t - e.i * .09; e.visible = t < 2.2; e.position.set(-4.5 + q * 5.2, 0, -.9 + (e.i % 3) * .35); e.b.position.y += .06 * abs(sin(t * 16 + e.i)); }); const u = s.u; if (t > u[2].s && t < u[4].s) { const q = t - u[2].s; man_.position.y = .22 + .35 * eio(q / .5) - .5 * eio((q - 1.6) / .5) * .7; } gn.forEach((m, i) => { m.position.y = .5 + (t > u[7].s && i === 2 ? .25 * abs(sin(t * 6)) : 0); m.rotation.y = .2 * sin(t * 2 + i); }); toast.position.y = .92 + (t > u[5].s && t < u[5].s + .4 ? .12 * sin((t - u[5].s) / .4 * PI) : 0); };
  }, hold0: { m: 'mic' },
  hud(g, t, c) { const s = c.show, A = [['40% OFF', 'then 20% OFF', '52%', '0.6 × 0.8 = 0.48'], ['+50%', 'then −50%', '−25%', '1.5 × 0.5 = 0.75'], ['£60', 'after 25% off', '£80', '60 ÷ 0.75 = 80'], ['3 FOR 2', 'real discount?', '1/3', 'pay for 2 of 3']]; let L = null; for (let i = 3; i >= 0; i--) { const q0 = i === 0 ? s.wt(1, 'Forty') : s.u[i * 2].s, as = s.u[i * 2 + 1].s; if (t >= q0 - .05) { L = { i, ans: t >= as - .02, q: t - q0 + .05, a: t - as, left: cl((as - t) / (as - q0)) }; break; } } if (!L || t > s.u[8].s - .05 || t < 2.55 && L.i === 0) return; const k = back(Math.min(L.q, i0(t)) / .22); g.save(); g.translate(540, 130); g.rotate(.035 * sin(t * 2.4)); g.translate(0, 200); g.scale(Math.max(.01, k), Math.max(.01, k)); const P = d => { g.beginPath(); g.moveTo(-440, -90 + d); g.lineTo(-330, -170 + d); g.lineTo(440, -170 + d); g.lineTo(440, 175 + d); g.lineTo(-330, 175 + d); g.lineTo(-440, 95 + d); g.closePath(); }; P(16); g.fillStyle = OUT; g.fill(); P(0); g.fillStyle = L.ans ? '#eafbe6' : '#fff'; g.fill(); g.lineWidth = 9; g.strokeStyle = OUT; g.stroke(); g.fillStyle = OUT; g.beginPath(); g.arc(-385, 2, 20, 0, TAU); g.fill(); if (L.ans) { txt(g, A[L.i][2], 50, -40, 178 * back(L.a / .2), '#1f9d55', { font: 'Anton', o: 0, maxW: 640 }); txt(g, A[L.i][3], 50, 118, 62, OUT, { font: 'InterX', o: 0, maxW: 680 }); } else { txt(g, A[L.i][0], 50, -66, 178, '#e0383e', { font: 'Anton', o: 0, maxW: 700 }); txt(g, A[L.i][1], 50, 66, 88, OUT, { font: 'Anton', o: 0, maxW: 700 }); rr(g, -290, 132, Math.max(18, 690 * L.left), 20, 10); g.fillStyle = L.left < .3 ? '#e0383e' : '#ffb02f'; g.fill(); } g.restore(); function i0(t) { return t - 2.5; } },
  shots: `
1 wide push | m:grin+megaphone, sh:shock | #bell ; #cheer:.6
.@Forty cam sa | m:proud+present, sh:star+look>m | #cash
.@another cu m u.1 crash | m:evil+megaphone | #cash
.@What's cu sh u.1 | sh:think+chin | #clock
2 cam sa crash | sh:wow+cheer, m:cringe+shrug | #right
.@Fifty cu m u.1 | m:sweat+scratch | #squeak
3 cam sb push | m:at>mm1+smile+present, sh:at>ss1+think | #slideup ; #slide@down
.+2.9 cu sh u.1 | sh:sus+count | #clock
4 cam sb crash | sh:rage+pointL, m:nerv+surrender | #right
5 cam sc push | m:at>mm2+grin+megaphone, sh:at>ss2+think | #pop
.@after ins toast p8 d2.1 u.35 | - | #ding
.+3.4 cu sh u.1 y14 | sh:focus+typefast | #clock
6 cam sc crash | sh:smug+cheer, m:cry+facepalm | #right
7 cam sd push | m:at>mm3+smile+present, sh:at>ss3+sus | #tick
.+2.2 cu m u.1 y10 | m:evil+rub | #clock ; #boing
8 cam sd crash | sh:proud+hips, m:scared+surrender | #right
9 cam till push | m:at>mt+flat, sh:at>st+smug+cross | pop:TILL ACCESS~green~380~140 ; #level
.@Numerical cu sh | sh:smug+pointcam | pop:NUMERICAL TESTS~yellow~380~120 ; #ding
`,
};
export default D2;
