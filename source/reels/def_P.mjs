import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const qcard = (g, x, y, w, h, bg, line, size, c, font = 'Lilita') => { rr(g, x, y + 12, w, h, 38); g.fillStyle = OUT; g.fill(); rr(g, x, y, w, h, 38); g.fillStyle = OUT; g.fill(); rr(g, x + 9, y + 9, w - 18, h - 18, 30); g.fillStyle = bg; g.fill(); txt(g, line, x + w / 2, y + h / 2, size, c, { font, o: 0, maxW: w - 70 }); };
const tbar = (g, y, k, c = YEL) => { rr(g, 70, y, 940, 28, 14); g.fillStyle = OUT; g.fill(); rr(g, 75, y + 5, Math.max(18, 930 * k), 18, 9); g.fillStyle = k < .3 ? '#ff5a5a' : c; g.fill(); };
const QG = (first, n, q = 4.4, a = 1.1, step = 2) => { const o = {}; for (let i = 0; i < n; i++) { o[first + i * step + 1] = '=' + q; if (i < n - 1) o[first + i * step + 2] = '=' + (Array.isArray(a) ? a[i] : a); } return o; };
D2.P01 = { place: 'OA PRACTICE|OPTIVER',
  mood: 'cool', title: 'GET IT WRONG AND\n*THE LIFT DROPS*', end: { mode: 'oa', who: 'a,b', arm: ['cheer', 'headhold'] }, stk: { qs: [['Which is bigger?', ['5/8', '0.6'], 0], ['Which is bigger?', ['3/7', '0.45'], 1]] }, music: 'dnb*.8', capY: 1330,
  gap: QG(2, 5, 4.6, 1.5),
  cast: { a: ['s2 h:side/ginger t:tux/black/white l:black mo:ginger', -.55, .15, 10, { to: 'b', nolook: 1 }], b: ['s5 h:afro/black t:dress/pink/white lash ear:gold', .55, .15, -10, { to: 'a', nolook: 1 }] },
  set(s) {
    const cab = G(R(2.6, .14, 2.2, '#3a3f55', 0, 0, 0, .03), B(2.6, 3.2, .1, '#c9a24a', 0, .14, -1.05), ...[-1, 1].map(q => B(.1, 3.2, 2.2, '#b08a3a', q * 1.25, .14, 0)), R(2.6, .16, 2.2, '#3a3f55', 0, 3.3, 0, .03), ...N(4, i => B(.5, 2.6, .03, '#e0bf6a', -.9 + i * .6, .4, -.98)), rod([-1.15, 1.0, -.92], [1.15, 1.0, -.92], .03, '#f4ead2'), PR.tubeL(0, 3.24, 0, 1.6), stkLogo(.9, 0, 2.55, -.95, 0, { bg: '#2f5bff', d: .02 })); s.add(cab); s.prop('cab', cab); const cb = [-1, 1].map(q => rod([q * .4, 3.4, 0], [q * .4, 14, 0], .025, '#23252f')); s.add(cb); const fl = N(12, i => { const m = G(B(9, .3, 3, '#5a6378', 0, 0, -3.4), B(9, 3, .1, i % 2 ? '#7d8bb0' : '#8f9cc0', 0, .3, -4.8), sign(String(i + 1), .9, .7, { bg: '#0d1018', c: '#ffd23f', font: 'Mono' }, 2.2, 2.2, -4.6), sign(String(i + 1), .9, .7, { bg: '#0d1018', c: '#ffd23f', font: 'Mono' }, -2.2, 2.2, -4.6)); s.add(m); return m; }); s.cams.wide = { eye: [.4, 1.9, 6.6], look: [0, 1.5, 0], fov: 42 }; s.cam('lowl', [-.6, .5, 4.6], [0, 1.65, 0], 44); s.cam('hi', [.5, 3.1, 5.2], [0, 1.35, 0], 42);
    return (t, c) => { const L = live(s, t, 2, 5); let h = 0; for (let i = 0; i < 5; i++) { const a = s.u[2 + i * 2].s; if (t > a) h += 3.3 * eio((t - a) / 1.2); } const j = c.cue('jolt'); const dr = j >= 0 && j < .5 ? -.5 * sin(j / .5 * PI) : 0; fl.forEach((m, i) => m.position.y = (i - 1) * 3.3 - h - dr); cab.position.y = .012 * sin(t * 31) * (L && !L.ans && L.left < .35 ? 1 : 0); cab.rotation.z = L && !L.ans && L.left < .35 ? .012 * sin(t * 22) : 0; };
  },
  hud(g, t, c) { const s = c.show, L = live(s, t, 2, 5); if (!L || t > s.u[11].s - .05) return; const A = [['5/8', '0.6', 1, '= 0.625'], ['3/7', '0.45', 0, '≈ 0.429'], ['7/9', '3/4', 1, '≈ 0.778'], ['√50', '7', 1, '≈ 7.07'], ['0.3²', '0.1', 0, '= 0.09']][L.i]; const w = back(L.q / .25); g.save(); g.translate(540, 320); g.scale(.9 + .1 * w, .9 + .1 * w); g.translate(-540, -320); qcard(g, 60, 170, 440, 250, '#ffffff', A[0], 170, OUT); qcard(g, 580, 170, 440, 250, YEL, A[1], 170, OUT); g.restore(); txt(g, 'vs', 540, 300, 80, '#fff'); if (!L.ans) tbar(g, 452, L.left); else { const b = back(L.a / .2); txt(g, A[2] ? '▲ HIGHER' : '▼ LOWER', 540, 505, 118 * Math.max(.05, b), A[2] ? '#4be08a' : '#ff6a5a', { maxW: 900 }); txt(g, A[3], 280, 465 - 18, 0.1, '#fff'); txt(g, A[0] + ' ' + A[3], 540, 610, 62, '#fff', { maxW: 800 }); } },
  shots: `
1 wide push | a:smile+wave, b:smile+wave | #bell ; #door
.@drops wide crash shake | a:shock+gasp2, b:shock+headhold | !jolt ; #slide ; #thud
2 wide static | a:think+chin, b:think+pinch | #tick ; #clock@+1.6 ; #clock@+2.8
3 cam lowl | a:happy+fist, b:happy+cheer | #ding ; #lift
4 wide static | a:sus+count, b:nerv+chin | #tick ; #clock@+1.6 ; #clock@+2.8
5 cam hi | a:grin+dust, b:happy+clap | #ding ; #lift
6 wide static | a:focus+chin, b:think+write | #tick ; #clock@+1.6 ; #clock@+2.8
7 cam lowl | a:proud+hips, b:grin+thumbs | #ding ; #lift
8 wide static | a:sweat+chin, b:sweat+pray | #tick ; #clock@+1.6 ; #clock@+2.8
9 cam hi | a:wow+gasp, b:star+cheer | #ding ; #lift
10 wide static | a:scared+hug, b:scared+hug | #tick ; #clock@+1.6 ; #heart@+2.4
11 cam lowl crash | a:cheer+star, b:cheer+star | #fanfare ; #lift
12 wide crash | - | list:OPTIVER TEST~80 sums~8 minutes^4.6 ; #ding ; #tick@Practise
13 wide push | a:proud+pointcam, b:laugh+dance | conf ; #cheer:.5 ; #ding
`.replace(/a:cheer\+star, b:cheer\+star/, 'a:star+cheer, b:star+cheer'),
};
D2.P02 = { place: 'OA PRACTICE|OPTIVER',
  mood: 'neon', title: 'TRUE OR FALSE.\n*NO THINKING.*', end: { mode: 'oa', who: 'h,x', arm: ['pointcam', 'headhold'] }, music: 'show', capY: 1330, stk: { qs: [['0.999… equals 1?', ['True', 'False'], 0], ['Is 111 prime?', ['Yes', 'No'], 1]] },
  gap: QG(2, 5, 4.3, 2.4),
  cast: { h: ['s3 h:quiff/blue t:suit/purple/yellow/pink l:purple f:yellow', 0, -1.1, 0, { to: 'cam', nolook: 1, y: .35 }], x: ['s1 h:bob/white t:sweater/lime l:navy lash g', -1.05, .4, 20, { to: 'cam', nolook: 1 }], y: ['s7 h:flat/black t:hoodie/orange l:char', 1.05, .4, -20, { to: 'cam', nolook: 1 }] },
  set(s) {
    s.add(PR.floor(14, 12, '#2a1a52'), PR.wall(14, 7, '#3a2470', 0, -3.4), R(2.2, .35, 1.6, '#ff4fa0', 0, 0, -1.2, .04), ...N(14, i => S(.09, i % 2 ? '#ffd23f!' : '#ffffff!', -2.6 + i * .4, 4.9, -3.2, 1)), stkLogo(2.4, 0, 4.4, -3.3, 0, { bg: '#2f5bff', glow: 1 })); const pod = (x, c) => G(R(.95, 1.0, .5, c, 0, 0, 0, .06), C(.2, .24, .08, '#23252f', 0, 1.0, 0, 16), S(.17, '#ffffff', 0, 1.08, 0, 2).sc(1, .6, 1)).at(x, 0, .85); s.add(pod(-1.05, '#5dffd0'), pod(1.05, '#ffd23f')); const T_ = s.prop('T', G(R(1.5, 1.5, .2, '#1f9d55', 0, -.75, 0, .08), texq(1.3, .9, (g, w, h) => block(g, 'TRUE', 0, 0, w, h, { font: 'Anton', c: '#fff' }), 0, 0, .11, 0, { cut: true, glow: 1 }))).at(-1.15, 2.85, -2.7), F_ = s.prop('F', G(R(1.5, 1.5, .2, '#e0383e', 0, -.75, 0, .08), texq(1.3, .9, (g, w, h) => block(g, 'FALSE', 0, 0, w, h, { font: 'Anton', c: '#fff' }), 0, 0, .11, 0, { cut: true, glow: 1 }))).at(1.15, 2.85, -2.7); s.add(T_, F_); const sp = [-1, 1].map(q => PR.spot(q * 2.6, 5.4, 1, q * .6, -.6, q < 0 ? '#5dffd0' : '#ff8fd0', { op: .1 })); s.add(sp); s.cams.wide = { eye: [0, 1.9, 7.0], look: [0, 1.75, -.6], fov: 42 }; s.cam('lo', [-.8, .7, 5.2], [0, 1.85, -.6], 44);
    return (t, c) => { const L = live(s, t, 2, 5); const ans = L && L.ans ? [0, 1, 0, 0, 0][L.i] : -1; const p = 1 + .12 * abs(sin(t * 8)); T_.scale.setScalar(ans === 1 ? 1.25 * p : ans === 0 ? .7 : 1); F_.scale.setScalar(ans === 0 ? 1.25 * p : ans === 1 ? .7 : 1); };
  },
  hud(g, t, c) { const s = c.show, L = live(s, t, 2, 5); if (!L || t > s.u[11].s - .05) return; const A = [['Every prime is odd', '2 is prime'], ['0.999… = 1', 'Exactly 1'], ['Double the sides = double the area', '4× the area'], ['111 is prime', '3 × 37'], ['½ of ⅓ is bigger than ⅕', '⅙ is smaller']][L.i]; const k = back(L.q / .22); g.save(); g.translate(540, 290); g.scale(.92 + .08 * k, .92 + .08 * k); g.translate(-540, -290); qcard(g, 60, 160, 960, 230, L.ans ? YEL : '#ffffff', L.ans ? A[1] : A[0], L.ans ? 130 : 96, OUT); g.restore(); if (!L.ans) tbar(g, 420, L.left, '#5dffd0'); },
  shots: `
1 wide push | h:grin+present, x:smile+rub, y:smug+cross | #fanfare
.@loud cu h crash | h:happy+pointcam | #ding
2 wide static | x:think+chin, y:happy+pointup, h:smug+cross | #tick ; #clock@+1.4 ; #clock@+2.6
3 cam lo crash | y:shock+headhold, x:grin+fist | #wrong
.@Two's cu h | h:smug+pinch | #badum
4 wide static | x:sus+count, y:sus+chin | #tick ; #clock@+1.4 ; #clock@+2.6
5 cam lo crash | x:rage+headhold, y:shock+gasp2 | #right
.@Sorry cu h | h:laugh+shrug | #laugh:.5
6 wide static | x:happy+pointup, y:happy+pointup | #tick ; #clock@+1.4 ; #clock@+2.6
7 cam lo crash | x:cry+facepalm, y:cry+facepalm | #wrong
8 wide static | x:sweat+count, y:sweat+scratch | #tick ; #clock@+1.4 ; #clock@+2.6
9 cam lo crash | x:shock+gasp, y:smug+dust | #wrong
.@three cu h | h:proud+pointup | #ding
10 wide static | x:spiral+headhold, y:spiral+headhold | #tick ; #clock@+1.4 ; #heart@+2.4
11 cam lo crash | x:star+cheer, y:dead+droop | #wrong ; #cheer:.4
12 wide crash | - | list:OPTIVER TEST~80 sums~No calculator^4.6 ; #ding ; #tick@Practise
13 cu h push | h:grin+pointcam | conf ; #cheer:.5
`,
};
D2.P03 = { place: 'OA PRACTICE|FLOW TRADERS',
  mood: 'snow', title: 'HOW HIGH\n*CAN YOU CLIMB?*', end: { mode: 'oa', who: 'c', arm: 'cheer' }, music: 'epic*1.1', capY: 1330, stk: { qs: [['35²', ['1,225', '1,205', '925', '1,325'], 0], ['19²', ['381', '361', '341', '329'], 1]] },
  gap: { ...QG(2, 5, 4.4, 1.3), 9: '=1.2', 10: '=5.0' },
  cast: { c: ['s2 h:pony/ginger t:puffer/red l:navy hat:beanie/yellow/x/white pack:orange lash f:brown'.replace('/x/white', ''), 0, 0, 0, { to: 'none', nolook: 1, arm: 'rest' }] },
  set(s) {
    const steps = N(6, i => { const y = i * 2.1, x = i % 2 ? .75 : -.75; const g = G(R(2.0, .5, 1.6, '#7f8ea6', 0, -.5, -.2, .1), R(1.9, .12, 1.5, '#f4f8ff', 0, -.06, -.2, .05)).at(x, y, 0); s.add(g); return [x, y]; }); s.add(PR.floor(14, 8, '#e8f0fa').at(0, -.05, 1), B(9, 26, 1, '#5f6f8a', 0, -1, -2.2), ...N(40, i => wedge(1 + (i % 3) * .5, .8 + (i % 4) * .3, .5, i % 2 ? '#6f809c' : '#54647e', -3.6 + ((i * .618) % 1) * 7.2, ((i * .377) % 1) * 20, -1.6)), ...N(16, i => R(1.4, .16, .5, '#f4f8ff', -3.4 + ((i * .73) % 1) * 6.8, ((i * .29) % 1) * 20, -1.55, .06))); const goats = [-1.6, 1.7].map((x, i) => { const g = PR.goat({ c: i ? '#d8cbb8' : '#efe9dc' }).at(x, 0, .9).ry(i ? -.8 : .8); s.add(g); return g; }); s.prop('goat', goats[0]); const fl = flag('1,225', '#2f5bff', 1.1, .6, 2.6).at(.0 + steps[5][0] + .6, steps[5][1], -.3); s.add(fl, stkLogo(.9, steps[5][0] - .5, steps[5][1] + 2.4, -1.4, 0, { bg: '#2f5bff' })); const sq = ['13²', '16²', '19²', '25²', '35²'].map((q, i) => { const m = sign(q, .9, .5, { bg: '#ffd23f', font: 'Lilita' }, steps[i + 1][0], steps[i + 1][1] + 1.9, -.95); s.add(m); return m; }); const sn = PR.rain(60, 6, 5, 4, { ball: .03, c: '#ffffff', sp: 1.4 }); s.add(sn); s.cy = t => { let y = 0, x = steps[0][0]; for (let i = 0; i < 5; i++) { const a = s.u[2 + i * 2].s; if (t > a) { const k = eio((t - a) / .7); y = lerp(steps[i][1], steps[i + 1][1], k) + .7 * sin(k * PI); x = lerp(steps[i][0], steps[i + 1][0], k); } } return [x, y]; }; const cam = (dx, dy, dz, fov, ly) => t => { let y = 0; for (let i = 0; i < 5; i++) { const a = s.u[2 + i * 2].s; if (t > a) y = lerp(steps[i][1], steps[i + 1][1], eio((t - a) / 1.0)); } return { eye: [dx, y + dy, dz], look: [0, y + ly, -.3], fov }; }; s.cams.wide = { eye: [0, 1.8, 7.2], look: [0, 1.75, 0], fov: 42 }; s.cams.trk = cam(0, 1.6, 7.6, 42, 1.75); s.cams.trl = cam(-2.4, .4, 5.4, 44, 1.75);
    return (t, c) => { const [x, y] = s.cy(t); const p = s.P.c; p.root.position.set(x, y, .1); goats.forEach((g, i) => g.head.rotation.x = .3 * sin(t * 2 + i)); sn.position.y = y; sn.run(t); sq.forEach((m, i) => { const L = live(s, t, 2, 5); m.visible = false; }); fl.children[1] && (fl.children[1].rotation.y = .15 * sin(t * 5)); };
  },
  hud(g, t, c) { const s = c.show, L = live(s, t, 2, 5); if (!L || t > s.u[11].s - .05) return; const A = [['13²', '169'], ['16²', '256'], ['19²', '361'], ['25²', '625'], ['35²', '1,225']][L.i]; const k = back((L.ans ? L.a : L.q) / .22); g.save(); g.translate(540, 300); g.scale(.85 + .15 * k, .85 + .15 * k); txt(g, L.ans ? A[1] : A[0], 0, 0, 300, L.ans ? '#4be08a' : '#fff', { maxW: 900, o: .14 }); g.restore(); if (!L.ans) tbar(g, 480, L.left); if (L.ans && L.i === 4 && t > s.wt(11, 'Three')) { txt(g, '3 × 4 = 12', 540, 520, 92, YEL); if (t > s.wt(11, 'twenty-five#2')) txt(g, '12 | 25', 540, 630, 92, '#fff'); } },
  shots: `
1 wide push | c:focus+hips | #wind ; #whoosh
.@goats ins goat p6 d1.1 crash | - | #goat ; #goat@+.4
2 cam trk static | c:think+chin | #tick ; #clock@+1.5 ; #clock@+2.7
3 cam trl | c:happy+reachup | #whoosh ; #ding
4 cam trk static | c:think+pinch | #tick ; #clock@+1.5 ; #clock@+2.7
5 cam trl | c:grin+reachup | #whoosh ; #ding
6 cam trk static | c:sweat+count | #tick ; #clock@+1.5 ; #clock@+2.7
7 cam trl | c:happy+reachup | #whoosh ; #ding
8 cam trk static | c:tired+hug | #wind ; #clock@+2 ; #clock@+3.2
9 cam trl | c:sweat+reachup | #whoosh ; #ding
10 cam trk static | c:scared+hug | #wind ; #clock@+2 ; #heart@+3
11 cam trl crash | c:star+cheer | #fanfare
.@Three cam trk | c:smug+pointup | #tick ; #ding@twenty-five#2
12 wide crash | - | list:FLOW TRADERS TEST~Timed maths~Then sequences^4.6 ; #ding ; #tick@Practise
13 cu c push | c:proud+pointcam | conf ; #cheer:.5
`,
};
D2.P04 = { place: 'OA PRACTICE|FLOW TRADERS',
  mood: 'warm', title: "WHO'S\n*GOOD AT MATHS?*", end: { mode: 'oa', who: 'you,d', arm: ['cross', 'shrug'] }, music: 'bossa*1.1', capY: 1330, stk: { qs: [['£48 + 12.5%', ['£52', '£54', '£56', '£60.50'], 1], ['£54 ÷ 5', ['£10.80', '£10.40', '£11', '£9.80'], 0]] },
  gap: { 4: '=4.8', 5: '=1.5', 6: '=3.4', 9: '=6.4', 10: '=1.6', 11: '=6.6' },
  cast: { you: ['s4 h:bob/black t:turtle/wine l:black lash ear:gold', 0, -1.0, 0, { to: 'cam', seat: .46, base: 'sit' }], d: ['s1 h:side/brown t:shirt/mint l:navy w:1.2 beard:brown', 1.15, -.25, -50, { to: 'you', seat: .46, base: 'sit' }], m1: ['s6 h:curly/black t:sweater/gold l:tan', -1.15, -.25, 50, { to: 'you', seat: .46, base: 'sit' }], w: ['s2 h:slick/black t:vest/black/white l:black mo:black', -2.6, -1.6, 40, { to: 'you' }] },
  set(s) {
    s.add(PR.room(9, 7, 4.4, { f: '#7a4a34', w1: '#8a3b3b', skirt: '#4a2418', rail: '#4a2418' }), PR.table(1.9, 1.3, .76, '#fffdf7', { r: 1, z: .1, leg: '#4a2418' }), ...[[-1.4, -.4, 1], [1.4, -.4, -1], [0, -1.25, 0]].map(p => PR.chair(p[0], p[1], { c: '#4a2418', ry: p[2] * 1.0 })), PR.pend(0, 4.4, .1, { c: '#c8322b', r: .3, len: 1.2 }), candle(.24).at(0, .77, .1), ...[[-.5, .3], [.5, .3], [0, -.3]].map(p => PR.plate(.18).at(p[0], .77, p[1])), PR.bottle(.3, .77, -.05, '#6e1f35'), PR.pic('DA MATEO', 1.4, .5, -1.6, 3.1, -3.4), PR.win(1.8, 1.3, -3.42, 0, { w: 1.5, h: 1.5, night: 1, city: 1 }), stkPoster('SPLIT\nTHAT', .8, 1.0, .1, 3.2, -3.4)); const bill = s.prop('bill', G(B(.3, .5, .01, '#fff'), texq(.27, .46, (g, w, h) => { ['Pasta 14', 'Pizza 12', 'Starter 6', 'Drinks 16'].forEach((l, i) => block(g, l, w * .06, h * (.06 + i * .14), w * .88, h * .12, { font: 'Type', al: 'left' })); block(g, '£48.00', w * .06, h * .68, w * .88, h * .24, { font: 'InterX' }); }, 0, .25, .008, 0, { cut: true, res: 700 })), [0, -.12, .06, 0, 0, 0, 1]).at(0, -6, 0); s.prop('card', G(R(.24, .15, .01, '#e0383e', 0, 0, 0, .01), B(.24, .03, .012, '#1b1626', 0, .1, 0)), [0, 0, .06, 0, 0, 0, 1]).at(0, -6, 0); s.mark('tb', -.75, -1.5, 25); s.cams.wide = { eye: [0, 1.95, 5.8], look: [0, 1.2, -.4], fov: 42 };
    return () => { };
  },
  hud(g, t, c) { const s = c.show; const Q = [[3, 4, '£48 + 12.5%', '£54'], [5, 6, '£54 ÷ 6', '£9'], [8, 9, '(£54 − £6) ÷ 5', '£9.60'], [10, 11, '£54 ÷ 5', '£10.80']]; for (let i = 3; i >= 0; i--) { const [a, b, q, r] = Q[i]; const t0 = a === 10 ? s.wt(10, 'Now') : s.u[a - 1].s; if (t < t0 - .05) continue; const nx = i < 3 ? s.u[Q[i][1]].s - .05 : s.u[11].s - .05; if (t > nx) return; const ans = t >= s.u[b - 1].s - .02; const k = back((ans ? t - s.u[b - 1].s : t - t0) / .22); g.save(); g.translate(540, 290); g.scale(.88 + .12 * k, .88 + .12 * k); g.translate(-540, -290); qcard(g, 90, 170, 900, 240, ans ? '#4be08a' : '#fffdf7', ans ? r : q, ans ? 190 : 118, OUT, ans ? 'Lilita' : 'Type'); g.restore(); if (!ans) tbar(g, 440, cl((s.u[b - 1].s - t) / (s.u[b - 1].s - t0))); return; } },
  shots: `
1 ms w crash | w:at>tb+smile+hold=bill | #bell ; #paper
2 wide crash | you:shock+gasp, d:nerv+look>down, m1:nerv+look>up, w:smug+hold=bill | #scratch
.@you cu you crash | you:nerv+look>cam | #thud
3 cu you static | you:focus+count | #tick ; #clock@+2 ; #clock@+3.6
4 wide crash | you:proud+pinch, w:happy+nod | #cash ; #ding
5 cu m1 | m1:think+fingers | #tick ; #clock@+1.6
6 wide | m1:happy+thumbs, you:smile+nod | #cash ; #ding
7 cu d crash | d:pout+stop | #scratch ; #wah
8 cu you push | you:flat+look>d | #tick ; #clock@+2 ; #clock@+3.6 ; #clock@+5
9 wide crash | you:smug+present, d:happy+thumbs | #cash ; #ding
10 cu d crash | d:shock+hold=card, w:no+sus | #wrong ; stamp:DECLINED~red~760^1.4
.@Now cu you static | you:rage+count | #tick ; #clock@+2 ; #heart@+3.6
11 wide | you:angry+cross, m1:angry+cross, d:nerv+shrug | #cash ; #badum
.@Thanks cu d | d:grin+wave | #ding
12 wide crash | - | list:FLOW TRADERS TEST~Timed maths~No Dave^4.6 ; #ding ; #tick@Practise
13 cu you push | you:proud+pointcam | conf ; #cheer:.4
`,
};
D2.P05 = { place: 'OA PRACTICE|IMC',
  mood: 'day', title: 'SAY THE *COLOUR.*\nNOT THE WORD.', end: { mode: 'oa', who: 'p', arm: 'facepalm' }, music: 'funk*1.05', capY: 1330, stk: { qs: [['Say the colour, not the word', ['RED', 'BLUE'], 0]] },
  gap: { 4: 1.3, 5: 2.7, 6: .5, 7: 5.2, 8: 0, 9: 3.6 },
  cast: { p: ['s3 h:mop/dark t:apron/slate/white l:navy hat:cap/white g', 0, -.7, 0, { to: 'cam', nolook: 1 }] },
  set(s) {
    const COLS = { r: '#e0302e', b: '#2a6ae0', g: '#25a54a', y: '#ffc81f', o: '#ff7a1a', p: '#8a3fd0', k: '#ff7ac0' }; const NM = { r: 'RED', b: 'BLUE', g: 'GREEN', y: 'YELLOW', o: 'ORANGE', p: 'PURPLE', k: 'PINK' }; s.COLS = COLS; s.NM = NM; s.add(PR.floor(12, 10, '#d8d2c8'), PR.wall(12, 6, '#f4f1ec', 0, -3), ...N(4, j => B(5.4, .06, .5, '#b98b62', 0, .55 + j * .95, -2.7)), ...N(36, i => { const c = Object.values(COLS)[(i * 5) % 7]; return G(C(.2, .2, .42, '#c9ccd4', 0, 0, 0, 12), C(.203, .203, .22, c, 0, .1, 0, 12), C(.18, .18, .02, c, 0, .42, 0, 12)).at(-2.2 + (i % 9) * .55, .61 + Math.floor(i / 9) * .95, -2.65); }), R(3.4, .95, .7, '#8a5a3a', 0, 0, .1, .03), B(3.5, .06, .8, '#a5744a', 0, .95, .1), stkLogo(1.5, 0, .72, .47, 0, { bg: '#2f5bff', d: .02 }), sign('PAINT', 2.0, .6, { bg: '#1b1626', c: '#fff' }, 0, 5.1, -2.9)); const tins = N(4, i => { const g = G(); s.add(g); return g; }); s.cams.wide = { eye: [0, 1.8, 6.6], look: [0, 1.65, -.4], fov: 42 };
    const drip = PR.puff(8, .5, '#ff7a1a', { sc: .05, up: -.8, op: 1 }); s.add(drip); return (t, c) => { drip.visible = c.on('spill'); drip.at(0, 2.3, -.3); drip.run(t); };
  },
  hud(g, t, c) { const s = c.show, { COLS, NM } = s; const rows = [[s.wt(3, 'Red'), 'rbg', 'rbg', .55], [s.u[3].s, 'b', 'y', 9], [s.u[5].s + .3, 'gropky', 'rbygrp', .82], [s.u[7].s + .2, 'ybpgro', 'gkoybr', .44]]; const ends = [s.u[3].s - .05, s.u[5].s - .05, s.u[6].s - .05, s.u[8].s - .05]; const show = (w, col, y, z, k) => { g.save(); g.translate(540, y); g.scale(Math.max(.01, k), Math.max(.01, k)); rr(g, -430, -150, 860, 300, 46); g.fillStyle = OUT; g.fill(); rr(g, -418, -140, 836, 276, 38); g.fillStyle = '#fffdf7'; g.fill(); txt(g, NM[w], 0, 0, z, COLS[col], { maxW: 760, o: 0 }); g.restore(); }; for (let i = 3; i >= 0; i--) { const [t0, col, wd, per] = rows[i]; if (t < t0) continue; if (t > ends[i]) return; const n = Math.min(col.length - 1, Math.floor((t - t0) / per)); const q = (t - t0) - n * per; if (i === 1) { show('y', 'b', 330, 230, back(q / .2)); } else { if (t - t0 > per * col.length + .25) return; show(wd[n], col[n], 330, 230, back(q / .12)); txt(g, `${n + 1}/${col.length}`, 920, 520, 60, '#fff'); } return; } },
  shots: `
1 wide push | p:smile+present | #whoosh
.@Not cu p crash | p:sus+stop | #thud
2 cu p | p:happy+thumbs | #tick
3 wide static | p:happy+count | #pop@Red ; #pop@Blue ; #pop@Green
4 cu p crash | p:evil+rub | #sting
.@wrong#1 wide static | p:evil+present | #pop@+.05
5 cu p push | p:laugh+pointcam | #wrong ; #laugh:.5
6 wide static | p:focus+drum | #tick ; #pop@+.3 ; #pop@+1.12 ; #pop@+1.94 ; #pop@+2.76 ; #pop@+3.58 ; #pop@+4.4
7 cu p | p:proud+pointup | #ding
.@Stroop cu p crash | p:smug+cross | box:The Stroop effect~yellow~330 ; #ding
8 wide static | p:wow+drum | #tick ; #pop@+.2 ; #pop@+.64 ; #pop@+1.08 ; #pop@+1.52 ; #pop@+1.96 ; #pop@+2.4
.@listening wide static | p:shock+ears | #knock
9 cu p | p:focus+pointup | #ding
10 wide crash | - | list:IMC TEST~Attention~Memory~Reactions^4.6 ; #ding ; #tick@Practise
11 cu p push | p:grin+pointcam | !spill ; conf ; #cheer:.4
`,
};
D2.P06 = { place: 'OA PRACTICE|IMC',
  mood: 'nightin', title: 'ONE OF THESE\n*NUMBERS IS GUILTY*', end: { mode: 'seq', who: 'cop', arm: 'cross' }, music: 'spy*.95', capY: 1330, stk: { qs: [['Odd one out: 97, 101, 91, 103', ['97', '91', '101', '103'], 1]] },
  gap: QG(2, 4, 5.6, 1.7),
  cast: { cop: ['s5 h:slick/grey t:suit/brown/cream/navy l:brown hat:bowler/brown mo:grey', -1.5, 1.5, 150, { to: 'none', nolook: 1, arm: 'cross' }] },
  set(s) {
    s.add(PR.floor(12, 8, '#4a4f5e'), PR.wall(12, 6, '#d8dde6', 0, -1.5), ...N(7, i => B(12, .03, .02, i % 2 ? '#8a94a8' : '#5a6378', 0, .5 + i * .45, -1.42)), ...N(5, i => sign(`${4 + i * .5}'`, .3, .2, { d: 0, bg: '#d8dde6', c: '#5a6378', font: 'InterX' }, -2.35, .62 + i * .45, -1.41)), stkLogo(1.3, 1.6, 4.4, -1.4, 0, { bg: '#2f5bff' }), PR.spot(0, 5.2, 2.4, 0, -.6, '#fff3c4', { op: .1, r: 2.4 })); const cols = ['#e0508a', '#2f7f86', '#e3a12e', '#6a3fa0', '#2f7d3e', '#c8322b']; const mk = (n, c, k) => { const f = texq(.62, .62, (g, w, h) => { block(g, String(n), 0, 0, w, h, { font: 'Lilita', c: '#fff' }); }, 0, .62, .19, 0, { cut: true, res: 460 }); const eye = [-1, 1].map(q => G(S(.075, '#fff', 0, 0, 0, 1), S(.036, '#111', 0, 0, .056, 0)).at(q * .13, 1.02, .16)); const g = G(R(.76, .84, .34, c, 0, .32, 0, .1), ...[-1, 1].map(q => rod([q * .17, 0, 0], [q * .17, .36, 0], .045, shade(c, .7))), ...[-1, 1].map(q => R(.17, .07, .24, '#1b1626', q * .17, 0, .05, .03)), ...[-1, 1].map(q => rod([q * .38, .75, 0], [q * .5, .42, .1], .04, shade(c, .8))), f, ...eye, R(.16, .03, .02, '#1b1626', 0, .85, .17, .008)); f.position.y = .58; g.eye = eye; return g; }; const SETS = [[3, 5, 9, 11, 13], [16, 25, 36, 48, 64], [1, 2, 3, 5, 8, 12], [97, 101, 91, 103]]; const BAD = [2, 3, 5, 2]; s.lin = SETS.map((L, j) => L.map((n, i) => { const w = L.length; const row = w > 4 ? (i < Math.ceil(w / 2) ? 0 : 1) : (i < 2 ? 0 : 1); const inRow = row ? w - (w > 4 ? Math.ceil(w / 2) : 2) : (w > 4 ? Math.ceil(w / 2) : 2); const k = row ? i - (w - inRow) : i; const m = mk(n, cols[(i + j * 2) % 6], i); m.at((k - (inRow - 1) / 2) * .92, row ? 0 : .95, row ? .35 : -.75); s.add(m); return m; })); s.add(R(3.2, .95, .8, '#7a8498', 0, 0, -.85, .03)); const bars = s.prop('bars', G(...N(7, i => C(.03, .03, 1.6, '#23252f', -.48 + i * .16, 0, .32)), B(1.1, .06, .1, '#23252f', 0, 0, .32), B(1.1, .06, .1, '#23252f', 0, 1.55, .32))); s.add(bars); s.cams.wide = { eye: [0, 1.6, 7.0], look: [0, .82, -.2], fov: 40 };
    return (t, c) => { const L = live(s, t, 2, 4); const j = L ? L.i : -1; s.lin.forEach((R_, a) => R_.forEach((m, i) => { m.visible = a === Math.max(0, j) && t < s.u[9].s - .05; const bad = L && L.ans && i === BAD[a]; m.rotation.z = bad ? .05 * sin(t * 30) : .03 * sin(t * 2 + i); m.scale.setScalar(L && L.ans && !bad ? .92 : 1); m.eye.forEach(e => e.children[1].position.set(.03 * sin(t * 1.5 + i), 0, .056)); })); bars.visible = !!(L && L.ans && t < s.u[9].s - .05); if (bars.visible) { const m = s.lin[L.i][BAD[L.i]]; bars.position.set(m.position.x, m.position.y + lerp(3, -.05, eo(L.a / .25)), m.position.z); } s.P.cop.root.visible = !(L && !L.ans) || true; };
  },
  hud(g, t, c) { const s = c.show, L = live(s, t, 2, 4); if (!L || t > s.u[9].s - .05) return; if (!L.ans) { tbar(g, 250, L.left); txt(g, `LINE-UP ${L.i + 1}/4`, 540, 195, 64, '#fff', { font: 'Type', o: .16 }); } else { const k = back(L.a / .2); txt(g, ['9 = 3 × 3', '48 = NOT A SQUARE', '5 + 8 = 13', '91 = 7 × 13'][L.i], 540, 230, 110 * Math.max(.05, k), YEL, { maxW: 960 }); } },
  shots: `
1 wide push | cop:sus+chin | #thunder:.5 ; #click
.@out cu cop crash | cop:at>-.9/1.4/20+sus+pointcam | #door
2 wide static | cop:at>-9/9 | #tick ; #clock@+2 ; #clock@+4
3 wide d.93 crash | - | #thud ; #door ; #ding
4 wide static | - | #tick ; #clock@+2 ; #clock@+4
5 wide d.93 crash | - | #thud ; #door ; #ding
6 wide static | - | #tick ; #clock@+2 ; #clock@+4
7 wide d.93 crash | - | #thud ; #door ; #ding
8 wide static | - | #tick ; #clock@+2.4 ; #heart@+4.2
9 wide d.93 crash | - | #thud ; #door ; #siren:.3
.@He's cu cop crash | cop:at>0/1.4/0+smug+cross | #badum
10 wide crash | - | list:IMC TEST~24 patterns~18 minutes^4.6 ; #ding ; #tick@Practise
11 cu cop push | cop:proud+pointcam | conf ; #cheer:.4
`,
};
D2.P07 = { place: 'OA PRACTICE|IMC',
  mood: 'office', title: 'HOW MANY\n*CRATES?*', end: { mode: 'oa', who: 'w', arm: 'thumbs2' }, music: 'techno*.85', capY: 1330, stk: { qs: [['3 × 3 × 3, four missing. How many?', ['23', '24', '27', '19'], 0]] },
  gap: { 3: '=4.6', 4: '=4.0', 5: '=5.2', 6: '=3.6', 7: '=6.4' },
  cast: { w: ['s6 h:buzz/black t:vest/orange/white l:navy hat:hard/yellow beard:black', 1.25, 1.1, -25, { to: 'cam', nolook: 1 }] },
  set(s) {
    s.add(PR.floor(16, 14, '#8d929e'), PR.wall(16, 8, '#a8b0bd', 0, -4.5), ...N(3, i => G(...N(3, j => B(2.6, .08, .8, '#e2702d', 0, .9 + j * 1.3, 0)), ...[-1, 1].map(q => B(.1, 4.2, .1, '#24346b', q * 1.3, 0, 0)), ...N(6, k => R(.6, .6, .6, ['#c8a06a', '#d9b27c', '#b98d58'][k % 3], -.85 + (k % 3) * .85, .98 + Math.floor(k / 3) * 1.3, 0, .02))).at(-3 + i * 3, 0, -3.8)), stkLogo(1.8, 0, 5.4, -4.4, 0, { bg: '#2f5bff' }), B(3.2, .14, 3.0, '#9a6a42', 0, 0, -.6)); const bx = (x, y, z, i) => { const c = ['#d9a860', '#e3b878', '#cf9a50'][(i * 7) % 3]; return G(R(.56, .56, .56, c, x * .58, .14 + y * .58, -.6 + z * .58, .02), B(.565, .06, .57, '#8a5a2a', x * .58, .14 + y * .58 + .25, -.6 + z * .58)); }; const SH = []; let L = []; const lev = [[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [0, 2]], [[0, 0], [1, 0], [0, 1]], [[0, 0]]]; lev.forEach((q, y) => q.forEach(([x, z], i) => L.push([x - 1, y, z - 1]))); SH.push(L); L = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 3 - y; x++) for (let z = 0; z < 3 - y; z++) L.push([x - 1 + y * .5, y, z - 1 + y * .5]); SH.push(L); L = []; const miss = ['1,2,1', '1,2,0', '0,2,1', '-1,2,1']; for (let y = 0; y < 3; y++) for (let x = -1; x < 2; x++) for (let z = -1; z < 2; z++) if (!miss.includes([x, y, z].join())) L.push([x, y, z]); SH.push(L); s.gr = SH.map(q => { const g = G(...q.map((p, i) => bx(...p, i))); s.add(g); return g; }); s.n = SH.map(q => q.length); const fk = s.prop('fk', G(R(.9, .7, 1.4, '#ffd23f', 0, .25, 0, .08), ...[-1, 1].map(q => B(.06, 1.4, .06, '#23252f', q * .4, .9, -.5)), B(.9, .06, .9, '#23252f', 0, 2.3, -.2), ...[-1, 1].flatMap(a => [-1, 1].map(b => T(.2, .08, '#1b1626', a * .45, .22, b * .5, 12).ry(PI / 2))), ...[-1, 1].map(q => B(.1, .05, 1.0, '#8a8d96', q * .22, .15, 1.1)), B(.7, 1.8, .06, '#5a5f6e', 0, .2, .72))); fk.at(-4, 0, 1.6).ry(PI / 2); s.cams.wide = { eye: [3.0, 3.0, 5.4], look: [0, 1.2, -.6], fov: 38 }; s.cams.b = { eye: [-2.7, 2.6, 5.6], look: [0, 1.2, -.6], fov: 38 }; s.cam('intro', [0, 1.9, 7.0], [0, 1.4, 0], 42);
    return (t, c) => { const i = c.on('s3') ? 2 : c.on('s2') ? 1 : 0; s.gr.forEach((g, j) => g.visible = j === i); fk.position.x = lerp(-4.5, 5, (t * .35) % 1); fk.visible = !c.on('s1') || c.on('fin'); };
  },
  hud(g, t, c) { const s = c.show; const Q = [[2, 3, '10', '6 + 3 + 1'], [4, 5, '14', '9 + 4 + 1'], [6, 7, '23', '27 − 4']]; for (let i = 2; i >= 0; i--) { const [a, b, r, w] = Q[i]; const t0 = s.u[a - 1].s; if (t < t0) continue; const e = i < 2 ? s.u[Q[i + 1][0] - 1].s - .05 : s.u[7].s - .05; if (t > e) return; const ans = t >= s.u[b - 1].s - .02; if (!ans) { txt(g, '?', 540, 270, 250, '#fff', { o: .14 }); tbar(g, 420, cl((s.u[b - 1].s - t) / (s.u[b - 1].s - t0))); } else { const k = back((t - s.u[b - 1].s) / .2); txt(g, r, 540, 270, 300 * Math.max(.05, k), '#4be08a', { o: .13 }); if (t > s.u[b - 1].s + .5) txt(g, w, 540, 460, 100, '#fff'); } return; } },
  shots: `
1 cam intro push | w:smile+present | #horn:.4
.@can't cu w crash | w:smug+pointcam | #ding
2 wide static | w:at>9/9 | !s1 ; #tick ; #clock@+1.6 ; #clock@+3
3 wide d.95 crash | - | #ding ; #thud
4 cam b static | - | !s2 ; #thud ; #clock@+1.6 ; #clock@+3
5 cam b d.95 crash | - | #ding ; #thud
6 wide static | - | !s3 ; #thud ; #clock@+2 ; #clock@+3.6 ; #heart@+4.6
7 wide d.95 crash | - | #fanfare
.@Four cam b | - | #tick
8 cu w crash | w:at>0/1.3/0+sus+chin | !fin ; #tick
.@quick cu w push | w:smug+dust | pop:27 − 4~yellow~380~220 ; #ding
9 wide crash | - | list:IMC TEST~4 games~1 clock^4.6 ; #ding ; #tick@Practise
10 cam intro | w:at>.6/1.1/-10+happy+pointcam | #horn:.5
`,
};
D2.P08 = { place: 'OA PRACTICE|OPTIVER',
  mood: 'nightin', title: 'DARTS PLAYERS ARE\n*FASTER THAN YOU*', end: { mode: 'oa', who: 'd', arm: 'cheer' }, music: 'stadium', capY: 1330, stk: { qs: [['501 − 140', ['361', '351', '371', '341'], 0], ['276 − 100', ['166', '176', '186', '276'], 1]] }, vfx: { n: 'tannoy' },
  gap: { 3: '=4.2', 4: '=1.6', 5: '=3.8', 6: '=1.6', 7: '=3.2', 8: '=1.3', 9: '=4.4', 10: 1.6 },
  cast: { d: ['s1 h:mohawk/red t:shirt/teal l:black w:1.35 beard:red b:1.05', -.85, .9, 155, { to: 'none', nolook: 1 }] },
  set(s) {
    s.add(PR.floor(12, 10, '#5a2430'), PR.wall(12, 7, '#2a3a5a', 0, -2.6), R(3.4, 3.6, .1, '#1b2338', 0, .9, -2.5, .03), stkLogo(1.7, 0, 5.0, -2.45, 0, { bg: '#2f5bff', glow: 1 }), ...[-1, 1].map(q => PR.spot(q * 2.4, 5.6, 0, 0, -2.2, '#fff3c4', { op: .08 }))); const O_ = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5]; const bd = texq(2.6, 2.6, (g, W) => { const c = W / 2, R_ = W * .5; g.fillStyle = '#14141c'; g.beginPath(); g.arc(c, c, R_, 0, TAU); g.fill(); const ring = (a, b, f) => O_.forEach((_, i) => { const t0 = -PI / 2 + (i - .5) * TAU / 20, t1 = t0 + TAU / 20; g.beginPath(); g.arc(c, c, R_ * b, t0, t1); g.arc(c, c, R_ * a, t1, t0, true); g.closePath(); g.fillStyle = f(i); g.fill(); }); ring(.0, .78, i => i % 2 ? '#f0e4c8' : '#1b1b22'); ring(.42, .48, i => i % 2 ? '#1f9d55' : '#e0383e'); ring(.72, .78, i => i % 2 ? '#1f9d55' : '#e0383e'); g.fillStyle = '#1f9d55'; g.beginPath(); g.arc(c, c, R_ * .09, 0, TAU); g.fill(); g.fillStyle = '#e0383e'; g.beginPath(); g.arc(c, c, R_ * .045, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.font = `${W * .06}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; O_.forEach((n, i) => { const a = -PI / 2 + i * TAU / 20; g.fillText(n, c + cos(a) * R_ * .89, c + sin(a) * R_ * .89); }); }, 0, 2.7, -2.42, 0, { res: 300 }); s.add(bd); s.prop('bd', G(B(2.6, 2.6, .02, '#ffffff@.01', 0, 1.4, -2.4))); s.add(s.p.bd); const dart = c => G(C(.0, .012, .12, '#c9ccd4', 0, 0, 0, 5).rx(-PI / 2), C(.03, .03, .22, '#8a8d96', 0, 0, 0, 6).rx(PI / 2).at(0, 0, .02), ...[0, 1].map(q => poly([[-.09, 0], [.09, 0], [0, .1]], .01, c).rx(PI / 2).rz(q * PI / 2).at(0, 0, .3))); const pt = (n, r) => { const i = O_.indexOf(n), a = -PI / 2 + i * TAU / 20; return [cos(a) * 1.3 * r, 2.7 - sin(a) * 1.3 * r]; }; const TH = [[pt(20, .45), pt(20, .46).map((v, i) => v + (i ? 0 : .07)), pt(20, .6)], [pt(19, .45), pt(16, .6), pt(12, .6)], [pt(20, .45), pt(20, .6), pt(20, .64)], [pt(20, .45), pt(20, .44), pt(16, .6)], [pt(20, .75)]]; s.d = TH.map((q, j) => q.map(p => { const m = dart(['#ffd23f', '#5fb0ff', '#ff8fc0', '#4be08a', '#ffd23f'][j]); m.tx = p; s.add(m); return m; })); const cr = mob(s, 2, { x0: -2.6, x1: 2.6, z0: 2.6, dz: .5, dy: 0, n: 7, yaw: 180, seed: 180, act: 'jump', sc: .82 }); s.cams.wide = { eye: [.3, 2.2, 7.4], look: [0, 2.15, -1], fov: 42 }; s.cam('brd', [0, 2.7, 3.2], [0, 2.75, -2.4], 40);
    return (t, c) => { const st = ['t1', 't2', 't3', 't4', 't5']; let cur = -1; st.forEach((k, i) => { if (c.on(k)) cur = i; }); s.d.forEach((q, j) => q.forEach((m, i) => { const w = c.cue(st[j]) - i * .16; m.visible = j === cur && w >= 0; const k = eo(w / .16); m.position.set(lerp(-.6, m.tx[0], k), lerp(1.8, m.tx[1], k), lerp(1.2, -2.36, k)); })); };
  },
  hud(g, t, c) { const s = c.show; const Q = [[2, 3, 501, '−140', 361], [4, 5, 361, '−85', 276], [6, 7, 276, '−100', 176], [8, 9, 176, '−136', 40]]; const box = (v, sub, col, k = 1) => { rr(g, 150, 150, 780, 330, 30); g.fillStyle = OUT; g.fill(); rr(g, 162, 162, 756, 306, 22); g.fillStyle = '#0d1018'; g.fill(); txt(g, String(v), 540, 285, 230 * Math.max(.4, k), col, { font: 'Mono', o: 0, maxW: 700 }); if (sub) txt(g, sub, 540, 425, 84, '#ff9b3d', { font: 'Mono', o: 0 }); }; if (t < s.u[1].s) { if (t > s.wt(1, 'Five')) box(501, '', '#ffd23f'); return; } if (t >= s.wt(9, 'So')) { if (t < s.u[9].s) box(40, 'TO FINISH?', '#ffd23f'); else if (t < s.u[10].s + 1.2) box(0, 'DOUBLE 20', '#4be08a'); return; } for (let i = 3; i >= 0; i--) { const [a, b, v, m, r] = Q[i]; if (t < s.u[a - 1].s) continue; const ans = t >= s.u[b - 1].s - .02; const k = back((t - s.u[b - 1].s) / .2); box(ans ? r : v, ans ? '' : m, ans ? '#4be08a' : '#ffd23f', ans ? k : 1); if (!ans) tbar(g, 505, cl((s.u[b - 1].s - t) / (s.u[b - 1].s - s.u[a - 1].s))); return; } },
  shots: `
1 wide push | d:focus+throwit | #cheer:.4 ; crowd:jump
.@Five cam brd crash | - | #ding
2 cam brd | - | !t1 ; #thud ; #thud@+.16 ; #thud@+.32 ; #clock@+2
3 wide d.95 | d:proud+fist | #cheer:.5 ; crowd:jump
4 cam brd | - | !t2 ; #thud ; #thud@+.16 ; #thud@+.32 ; #clock@+2
5 wide d.95 | d:happy+dust | #cheer:.5
6 cam brd | - | !t3 ; #thud ; #thud@+.16 ; #thud@+.32 ; #clock@+1.6
7 wide d.95 | d:grin+fist | #cheer:.5
8 cam brd | - | !t4 ; #thud ; #thud@+.16 ; #thud@+.32 ; #clock@+2
9 wide d.95 crash | d:sweat+rub | #drum:.3 ; #heart
10 cam brd crash | - | !t5 ; #thud ; #ding
11 wide crash | - | list:OPTIVER TEST~80 sums~6 seconds each^4.6 ; #ding ; #tick@Practise
12 wide crash | d:turn>0+star+cheer | #cheer ; #fanfare ; crowd:jump ; conf
.@reps cu d push | d:proud+pointcam | #ding
`.replace('#drum:.3 ; ', ''),
};
D2.P09 = { place: 'OA PRACTICE|AKUNA',
  mood: 'dawn', title: "THESE AREN'T\n*NUMBERS*", end: { mode: 'seq', who: 'g', arm: 'present' }, music: 'folk*1.05', capY: 1330, stk: { qs: [['O, T, T, F, F, S, S, ?', ['N', 'E', 'T', 'O'], 1]] },
  gap: { ...QG(2, 4, 5.4, 1.5) },
  cast: { g: ['s3 h:ring/white t:suit/navy/sky/red l:navy hat:police/navy mo:white wr', 1.0, 1.5, -20, { to: 'cam', nolook: 1 }] },
  set(s) {
    s.add(PR.floor(30, 5, '#b8a890').at(0, 0, 2.6), B(30, .05, .2, '#ffd23f', 0, 0, .3), B(30, .3, 3, '#6a5f55', 0, -.6, -1.4), ...[-1.9, -.9].map(z => B(30, .06, .08, '#8a8d96', 0, -.28, z)), ...N(24, i => B(.18, .05, 1.8, '#5a3a28', -11 + i, -.3, -1.4)), hill(-5, -9, 5, '#8fae5a'), hill(4, -10, 7, '#7a9a4a'), PR.tree(-3.4, -4.2), PR.tree(3.2, -4.6, { k: 1 }), stkPoster('MIND\nTHE GAP', .8, 1.05, -1.9, 2.5, 4.9 - 7.6), PR.bench(-1.7, 2.0, { c: '#2f7d3e' })); const TR = ['MTWTF?', 'JFMAM?', 'OTTFFSS?', 'SMHDWM?']; const AN = 'SJEY'; const cols = ['#e0383e', '#2f7f86', '#6a3fa0', '#e3842e']; s.tr = TR.map((q, j) => { const n = q.length; const cw = Math.min(.78, 3.3 / n); const g = G(); const car = [...q].map((ch, i) => { const f = texq(cw * .74, cw * .74, (k, w, h) => block(k, k.__a || ch, 0, 0, w, h, { font: 'Lilita', c: '#1b1626' }), 0, .62, .42, 0, { cut: true, res: 420, dyn: 0 }); const last = i === n - 1; const m = G(R(cw * .92, .74, .8, last ? '#ffd23f' : cols[j], 0, .18, 0, .05), R(cw * .78, .5, .03, '#fffdf7', 0, .36, .4, .03), last ? null : f, ...[-1, 1].map(w => T(.11, .04, '#23252f', w * cw * .28, .1, .36, 10))); m.at((i - (n - 1) / 2) * cw, 0, 0); if (last) { const qm = texq(cw * .74, cw * .74, (k, w, h) => block(k, '?', 0, 0, w, h, { font: 'Lilita', c: '#e0383e' }), 0, .62, .42, 0, { cut: true, res: 420 }), an = texq(cw * .74, cw * .74, (k, w, h) => block(k, AN[j], 0, 0, w, h, { font: 'Lilita', c: '#1f7a45' }), 0, .62, .425, 0, { cut: true, res: 420 }); m.add(qm, an); g.qm = qm; g.an = an; } g.add(m); return m; }); const eng = G(R(.7, .7, .8, shade(cols[j], .8), 0, .18, 0, .06), C(.22, .22, .7, shade(cols[j], 1.1), 0, .55, 0, 12).rz(PI / 2).at(-.15, .6, 0), C(.1, .07, .3, '#23252f', -.35, .85, 0)).at(-((n - 1) / 2) * cw - cw * .5 - .4, 0, 0); g.add(eng); s.add(g); g.sm = PR.puff(8, .3, '#ffffff', { sc: .13, up: 1.2 }); g.add(g.sm.at(eng.position.x - .35, 1.2, 0)); return g; }); s.prop('tr', G(B(3.6, 1.2, .02, '#ffffff@.01', 0, 1.3, -.9))); s.add(s.p.tr); s.cams.wide = { eye: [0, 1.8, 7.6], look: [0, 1.75, -.4], fov: 40 }; s.cam('cl', [0, 1.5, 9.0], [0, .75, -1.4], 40);
    return (t, c) => { const L = live(s, t, 2, 4); s.tr.forEach((g, i) => { const t0 = s.u[1 + i * 2].s; const inn = eo((t - t0 + .1) / .7); const nx = i < 3 ? s.u[3 + i * 2].s : s.u[9].s; const out = ei((t - nx + .3) / .35); g.visible = t > t0 - .3 && t < nx + .02; g.position.set(lerp(6, 0, inn) - 8 * out, .75 - .4, -1.4); g.scale.setScalar(1.0); const a = L && L.i === i && L.ans; g.qm.visible = !a; g.an.visible = a; g.sm.run(t); }); };
  },
  hud(g, t, c) { const s = c.show, L = live(s, t, 2, 4); if (!L || t > s.u[9].s - .05) return; if (!L.ans) { txt(g, `TRAIN ${L.i + 1}/4`, 540, 220, 88, '#fff'); tbar(g, 300, L.left); } else { const k = back(L.a / .2); txt(g, ['SATURDAY', 'JUNE', 'EIGHT', 'YEAR'][L.i], 540, 260, 180 * Math.max(.05, k), '#4be08a', { maxW: 940, o: .14 }); } },
  shots: `
1 cu g push | g:smile+present | #whistle
.@carriage wide crash | g:happy+wave | #train
2 cam cl static | g:at>9/9 | #train ; #clock@+2 ; #clock@+4
3 cam cl d.95 crash | - | #ding
4 cam cl static | - | #train ; #clock@+2 ; #clock@+4
5 cam cl d.95 crash | - | #ding
6 cam cl static | - | #train ; #clock@+2 ; #clock@+4
7 cam cl d.95 crash | - | #ding
.@eight cam cl d.9 | - | #fanfare
8 cam cl static | - | #train ; #horn ; #clock@+2.4 ; #heart@+4
9 cam cl d.95 crash | - | #ding
.@year cam cl d.9 crash | - | #fanfare
10 cu g | g:at>0/1.4/0+smug+pointup | #tick
.@list cu g push | g:proud+dust | pop:IT WAS A LIST~yellow~380~150 ; #ding
11 wide crash | - | list:AKUNA TEST~Number sequences~Letter sequences^4.6 ; #ding ; #tick@Practise
12 wide push | g:happy+pointcam | conf ; #whistle
`,
};
D2.P10 = { place: 'OA PRACTICE|IMC',
  mood: 'dusk', title: 'WHICH CUP IS THE\n*OFFER UNDER?*', end: { mode: 'streak', who: 'm', arm: 'pointcam' }, music: 'spy*1.15', capY: 1330,
  gap: { 3: 3.4, 4: '=1.9', 5: .3, 6: 3.6, 7: '=1.9', 8: .3, 9: 4.4, 10: '=2.2' },
  cast: { m: ['s1 h:slick/black t:vest/black/white l:black hat:bowler/black mo:black', 0, -.95, 0, { to: 'cam', nolook: 1 }] },
  set(s) {
    s.add(PR.floor(16, 10, '#6a5a6a'), PR.wall(16, 6, '#8a5a5a', 0, -3), ...N(5, i => B(1.2, .02, .06, '#7a4a4a', -4 + i * 2, 1.2 + (i % 2) * .8, -2.93)), PR.post(-2.2, -2.2), stkPoster('KEEP\nYOUR EYE\nON IT', .95, 1.25, 1.75, 3.3, -2.9), bunting(-3, 3, 4.4, -2.6), R(2.7, .06, 1.2, '#1f6b3c', 0, .92, .15, .03), R(2.8, .12, 1.3, '#6b3f28', 0, .82, .15, .03), ...[-1, 1].map(q => B(.1, .85, .1, '#6b3f28', q * 1.15, 0, .15)), PR.pend(0, 6, .2, { c: '#c8322b', r: .3, len: 2 })); const cups = N(3, i => { const g = G(C(.2, .29, .52, ['#e0383e', '#e0383e', '#e0383e'][i], 0, 0, 0, 18), T(.29, .025, '#ffd23f', 0, .03, 0, 20).rx(PI / 2), T(.2, .02, '#ffd23f', 0, .5, 0, 20).rx(PI / 2), D(.1, '#ffd23f', 0, .28, .255)); s.add(g); return g; }); const of = s.prop('of', PR.envelope('OFFER', { w: .42 })); s.add(of); const hands = [-1, 1].map(q => { const m = S(.09, '#f0cbb0', 0, 0, 0, 1); s.add(m); return m; }); s.prop('tb', G(B(2.5, .7, .02, '#ffffff@.01', 0, .95, .4))); s.add(s.p.tb); const mkSeq = (seed, n, startOffer, end) => { const r = rng(seed); let arr = [0, 1, 2]; const sw = []; for (let k = 0; k < 400; k++) { arr = [0, 1, 2]; const S_ = []; const q = rng(seed * 1000 + k); let last = -1; for (let i = 0; i < n; i++) { let p = Math.floor(q() * 3); if (p === last) p = (p + 1) % 3; last = p; const [a, b] = [[0, 1], [1, 2], [0, 2]][p]; S_.push([a, b]); const x = arr.indexOf(a), y = arr.indexOf(b); arr[x] = b; arr[y] = a; } if (arr[startOffer] === end) return S_; } return sw; }; const RD = [[mkSeq(3, 4, 1, 0), 1, .72], [mkSeq(5, 8, 2, 1), 2, .4], [mkSeq(9, 14, 0, 2), 0, .27]]; s.RD = RD; const X = [-.82, 0, .82]; s.cams.wide = { eye: [0, 2.0, 5.6], look: [0, 1.55, 0], fov: 42 }; s.cam('tb', [0, 2.2, 6.6], [0, 1.3, .15], 40);
    return (t, c) => { const st = [s.wt(2, 'slow'), s.wt(5, 'quicker'), s.u[7].e - .1], as = [s.u[2].s, s.u[5].s, s.u[8].s], rv = [s.u[3].s, s.u[6].s, s.u[9].s]; let i = t >= s.u[7].s - .1 ? 2 : t >= s.u[4].s - .1 ? 1 : 0; const [sq, o0, per] = RD[i]; const pos = [0, 1, 2]; const px = [X[0], X[1], X[2]], pz = [.35, .35, .35]; const q = (t - st[i] - .25) / per; for (let k = 0; k < sq.length; k++) { const [a, b] = sq[k]; if (q < k) break; const ca = pos.indexOf(a), cb = pos.indexOf(b); const f = cl(q - k); if (f < 1) { const e = eio(f); px[ca] = lerp(X[a], X[b], e); px[cb] = lerp(X[b], X[a], e); pz[ca] = .35 + .32 * sin(e * PI); pz[cb] = .35 - .32 * sin(e * PI); break; } pos[ca] = b; pos[cb] = a; px[ca] = X[b]; px[cb] = X[a]; } const pre = t < st[i]; const show = t >= rv[i]; const liftA = show ? eo((t - rv[i]) / .25) : 0; const liftB = pre ? 1 - eo((t - st[i] + .3) / .25) : 0; cups.forEach((g, j) => { const L_ = j === o0 ? Math.max(liftA, liftB) : 0; g.position.set(px[j], .98 + .75 * L_, pz[j]); g.rotation.z = L_ * .25; }); of.position.set(px[o0], 1.2, pz[o0]); of.visible = liftA > .02 || liftB > .02; const mov = q > 0 && q < sq.length; const kk = Math.min(sq.length - 1, Math.max(0, Math.floor(q))); hands.forEach((h, j) => { h.visible = mov; const cu = pos.indexOf(sq[kk][j]); if (cu >= 0) h.position.set(px[cu], 1.56, pz[cu]); }); };
  },
  hud(g, t, c) { const s = c.show; [[2, 3, 'LEFT'], [5, 6, 'MIDDLE'], [8, 9, 'RIGHT']].forEach(([a, b, w]) => { const t0 = s.u[a].s, t1 = s.u[b].s; if (t >= t0 && t < t1) { txt(g, 'WHICH ONE?', 540, 260, 150, YEL, { o: .15 }); tbar(g, 380, cl((t1 - t) / (t1 - t0))); ['1', '2', '3'].forEach((n, i) => 0); } else if (t >= t1 && t < t1 + 1.3) { txt(g, w, 540, 270, 230 * Math.max(.05, back((t - t1) / .2)), '#4be08a', { o: .14 }); } }); },
  shots: `
1 wide push | m:smug+present | #whoosh
.@Keep cam tb crash | m:evil+rub | #ding
2 cam tb static | m:focus+rest | #tick
3 cam tb static d.97 | m:smug+cross | #clock
4 cam tb crash d.94 | m:smile+present | #ding
.@That wide | m:laugh+shrug | #badum
5 cam tb static | m:focus+rest | #whoosh ; #swish@+1 ; #swish@+2 ; #swish@+3
6 cam tb static d.97 | m:smug+cross | #clock
7 cam tb crash d.94 | m:wow+present | #ding
8 cam tb static | m:evil+rest | #whoosh ; #swish@+1.4 ; #swish@+2 ; #swish@+2.6 ; #swish@+3.2 ; #swish@+3.8 ; #swish@+4.4
9 cam tb static d.97 | m:evil+cross | #heart
10 cam tb crash d.94 | m:shock+present | #fanfare
.@paying cu m crash | m:proud+clap | #cheer:.4
11 wide crash | - | list:IMC TEST~Attention~Memory~Reactions^4.6 ; #ding ; #tick@Practise
12 cu m push | m:smug+pointcam | conf ; #ding
`,
};
export default D2;
