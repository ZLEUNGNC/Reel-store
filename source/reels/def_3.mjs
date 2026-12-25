// Christmas reels
import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D3 = {}; const max0 = x => Math.max(0, x);
export const snowf = (s, n, w, h, d, x = 0, z = 0) => { const r = rng('sn' + x); const L = N(n, () => ({ m: S(.022 + .02 * r(), '#ffffff!', 0, 0, 0, 0), x: x + (r() - .5) * w, z: z + (r() - .5) * d, p: r() * h, v: .5 + r() * .5, q: r() * 6 })); L.forEach(o => s.add(o.m)); return t => L.forEach(o => o.m.position.set(o.x + .15 * sin(t + o.q), h - ((t * o.v + o.p) % h), o.z)); };
export const stocking = (c = '#c8202f') => G(R(.15, .3, .07, c, 0, -.3, 0, .03), R(.25, .13, .07, c, .055, -.38, 0, .05), R(.18, .08, .09, '#ffffff', 0, -.05, 0, .03));
D3[301] = {
  mood: 'nightin', title: "'TWAS THE NIGHT\n*BEFORE CHRISTMAS*", ho: { size: 108 }, end: { mode: 'oa', who: 'a,boss', arm: ['headhold', 'thumbs2'] }, stk: { per: .8 }, music: 'xmas*.85', look: { key: [.95, .9, 1.0], sky: [.42, .46, .66], exp: 1.12 },
  cast: { a: ['s2 h:side/brown t:shirt/sky/navy l:navy lan:royal/GOLDMAN', -.75, -.2, 8, { to: 'cam', base: 'sit', seat: .5, arm: 'type' }], boss: ['s1 h:none hat:santa/red t:santa/red l:red f:black w:1.3 b:1.08 g:black', 2.35, -2.75, -20, { to: 'a' }] },
  set(s) {
    const col = '#39406a'; s.add(PR.room(9, 6.6, 3.9, { f: '#4a5276', w1: col, skirt: '#2a3052' }), ...[-2.9, -.7].map(x => PR.win(x, 1.25, -3.22, 0, { w: 1.9, h: 1.6, night: 1, city: 1 })), sign('GOLDMAN SACHS', 2.0, .42, { bg: '#ffffff', c: '#1b2a4a', font: 'Serif' }, -1.8, 3.4, -3.2));
    s.add(PR.desk(-.75, .5, { w: 1.9, c: '#c8a57a' }), PR.swivel(-.75, -.3), PR.mug(-.1, .74, .55, { c: '#c8202f', steam: 1 }), PR.mug(.03, .74, .38, { c: '#ffffff' }), PR.mug(-.02, .74, .72, { c: '#2f5bff' }), PR.stack(-1.45, .74, .4, .34, { seed: 3 }), PR.lampD ? G() : G());
    // rows of people still working
    for (let i = 0; i < 4; i++) { const x = -3.4 + i * 1.35, z = -1.75; s.add(PR.desk(x, z + .42, { w: 1.2, c: '#a98a62', d: .55 }), PR.monitor((g, w, h) => { g.fillStyle = '#0e1330'; g.fillRect(0, 0, w, h); g.fillStyle = ['#4be08a', '#ffd23f', '#5fb0ff', '#ff8a5a'][i]; for (let k = 0; k < 6; k++) g.fillRect(w * .1, h * (.12 + k * .14), w * (.3 + .5 * abs(sin(k * 3 + i))), h * .07); }, x + .3, .74, z + .5, PI * .92, { w: .5, h: .32 })); s.extra(['s4 h:bun/black t:shirt/white l:navy', 's6 h:crop/black t:shirt/sky l:char', 's1 h:side/blond t:shirt/pink l:navy', 's3 h:bob/chest t:sweater/grey l:navy'][i], x, z, 0, { act: 'idle' }); }
    // the tree is awake too
    const tr = PR.xmas(3.65, -1.35, { h: 2.5, seed: 5 }); const eyes = [-1, 1].map(q => G(S(.17, '#ffffff', 0, 0, 0, 2), S(.075, '#1b1626', 0, -.01, .125, 1), T(.17, .02, '#7a5a8a', 0, -.05, .06, 16)).at(3.65 + q * .19, 1.38, -.92)); const lids = eyes.map(e => { const m = S(.178, '#2f7d4a', 0, .03, -.004, 2).sc(1, .8, 1); e.add(m); return m; }); s.add(tr, ...eyes); s.prop('tree', G(B(.9, 1.2, .3, '#000000@0'))).at(3.65, .85, -.9); s.p.tree.visible = false;
    // printer with stockings
    const pr = G(R(1.25, .95, .7, '#d8dce4', 0, 0, 0, .05), R(1.1, .12, .6, '#aeb4c2', 0, .95, 0, .03), B(.7, .03, .4, '#ffffff', 0, 1.06, .05).rx(.12), B(.18, .06, .02, '#4be08a!', .4, .84, .355), ...N(3, i => stocking(['#c8202f', '#2f9d55', '#c8202f'][i]).at(-.36 + i * .36, .82, .4).rz((i - 1) * .05))).at(20, 0, 0); s.add(PR.floor(9, 7, '#4a5276').at(20, 0, 0), PR.wall(9, 5, col, 20, -1.4), pr, PR.win(18.7, 1.7, -1.32, 0, { w: 1.3, h: 1.4, night: 1 }), ...N(12, i => S(.05, ['#ff5a4a!', '#ffd23f!', '#4be08a!', '#5fa8ff!'][i % 4], 18.6 + i * .26, 1.28 - .12 * sin((i % 4) / 3 * PI), .4, 0))); const coin = G(...['A', 'B', 'C'].map((k, i) => texq(.15, .13, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); block(g, ['P45', 'IOU', '10p'][i], W * .06, H * .1, W * .88, H * .8, { font: 'InterX', c: '#1b1626' }); }, 19.64 + i * .36, .8, .47, 0, { res: 900 }))); s.add(coin); s.prop('sto', G(B(1.3, 1.0, .5, '#000000@0'))).at(20, .4, .2); s.p.sto.visible = false;
    // the email
    s.add(PR.floor(6, 4, '#2a3052').at(30, 0, 0), PR.wall(6, 5, '#2a3052', 30, -1)); const em = PR.monitor((g, w, h, t) => { const n = Math.floor(cl((t - s.wt(3, 'email')) / 1.8) * 236) + 4; g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8ecf6'; g.fillRect(0, 0, w, h * .15); g.fillStyle = '#1b1626'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = `${h * .075}px InterB`; g.fillText('To: the client', w * .04, h * .08); g.font = `${h * .085}px InterM`; g.fillText('Dear client,', w * .04, h * .24); const pl = 30; g.fillStyle = '#c8202f'; for (let r = 0; r * pl < n && r < 8; r++) g.fillText('e'.repeat(Math.min(pl, n - r * pl)), w * .04, h * (.36 + r * .085)); }, 30, .9, 0, 0, { w: 1.7, h: 1.25, res: 520, stand: 0 }); s.prop('em', em); s.add(em);
    // lift
    const LX = 2.35; s.add(B(1.9, 2.55, .1, '#aeb4c2', LX, 0, -3.2), B(1.36, 2.25, .06, '#ffeab0!', LX, 0, -3.13)); const dr = [-1, 1].map(q => { const m = G(B(.68, 2.25, .05, '#d9a92f', 0, 0, 0), B(.5, 1.9, .02, '#c08a1e', 0, .18, .03), B(.03, 2.25, .06, '#8a6212', -q * .33, 0, .005)).at(LX + q * .34, 0, -2.28); s.add(m); return m; }); s.add(B(.12, 2.45, 1.0, '#aeb4c2', LX - .76, 0, -2.75), B(.12, 2.45, 1.0, '#aeb4c2', LX + .76, 0, -2.75), B(1.64, .3, 1.0, '#aeb4c2', LX, 2.25, -2.75), sign('3', .3, .22, { bg: '#1b1626', c: '#ff5a4a', font: 'Mono', d: .02 }, LX, 2.29, -2.22)); const sack = s.prop('sack', G(S(.42, '#8a5a34', 0, .38, 0, 2).sc(1, 1.05, .9), C(.1, .2, .2, '#8a5a34', 0, .74, 0, 10), T(.12, .03, '#d9a92f', 0, .78, 0, 12).rx(PI / 2))).at(LX - .1, -9, 0); s.add(sack);
    // the beard comes off
    const beard = () => G(R(.42, .3, .14, '#ffffff', 0, -.38, 0, .07), S(.13, '#ffffff', -.15, -.14, .03, 1), S(.13, '#ffffff', .15, -.14, .03, 1), S(.12, '#ffffff', 0, -.36, .05, 1), ...[-1, 1].map(q => S(.075, '#f4f1ec', q * .075, -.035, .1, 1).sc(1.4, .7, .7))); const bd = beard().at(0, -.05, .2); s.P.boss.head.add(bd); const bh = s.prop('bh', beard(), [0, .1, .1, 0, 0, 0, 1]); bh.at(0, -9, 0); const deck = s.prop('deck', G(R(.62, .3, .82, '#fffdf7', 0, 0, 0, .01), ...N(6, i => B(.625, .006, .825, '#c9ccd4', 0, .04 + i * .042, 0)), texq(.6, .8, (g, W, H) => { g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, W, H); block(g, 'DECK', W * .08, H * .12, W * .84, H * .3, { font: 'InterX', c: '#fff' }); block(g, '200 pages', W * .08, H * .5, W * .84, H * .2, { font: 'InterB', c: '#ffd23f' }); block(g, 'v41 FINAL final', W * .08, H * .74, W * .84, H * .12, { font: 'InterM', c: '#c9d4f0' }); }, 0, .301, 0, 0).rx(-PI / 2))); deck.at(0, -9, 0); s.add(deck); const ck = PR.digi(() => '02:45', .8, .3, .95, 2.9, -3.18, 0); s.add(ck);
    // the street
    s.add(PR.floor(16, 12, '#e8eef8').at(44, 0, 0), B(16, .02, 2.6, '#5a6078', 44, .005, 1.0), ...N(5, i => { const h = 4 + (i * 1.7 % 3); return G(B(2.3, h, 2, ['#2a3358', '#343f6a', '#262e50'][i % 3]), ...N(18, k => (k * 7 + i) % 3 ? Q(.28, .3, '#ffe08a!', -.75 + (k % 4) * .5, .7 + Math.floor(k / 4) * .75, 1.01) : null)).at(39 + i * 2.5, 0, -4.4); }), sign('GOLDMAN SACHS', 2.0, .4, { bg: '#ffffff', c: '#1b2a4a', font: 'Serif' }, 44, 2.6, -3.36), PR.post(41.6, -1.1), PR.post(46.4, -1.1), PR.xmas(47.6, -2, { h: 2.6, seed: 9 })); const cab = s.prop('cab', PR.car(0, 0, { c: '#1e1e26', ry: PI / 2, taxi: 1, lights: 1 })); s.add(cab); const sn = snowf(s, 90, 9, 5, 6, 44, 0); s.mark('cabm', 44, 1.0, 0);
    s.mark('des', .55, .25, -70); s.mark('up', -.75, -.2, 40); s.cams.wide = { eye: [.2, 1.85, 6.0], look: [.1, 1.45, -.6], fov: 42 }; s.cam('li', [1.7, 1.55, 2.6], [2.3, 1.35, -2.6], 40); s.cam('st', [44, 1.7, 7.4], [44, 1.55, 0], 42); s.cam('wd', [-.1, 1.5, 3.9], [-.15, 1.35, -.2], 42);
    return (t, c) => { const o = c.on('open') ? eo(cl(c.cue('open') / .7)) : 0; dr.forEach((m, i) => m.position.x = LX + (i ? 1 : -1) * (.34 + .62 * o)); const w = .5 + .5 * sin(t * .9); eyes.forEach((e, i) => { e.rotation.y = .25 * sin(t * .8); }); lids.forEach(m => m.position.y = lerp(.12, .06, w)); const off = c.on('beard'); bd.visible = !off; const dk = c.on('deck'); if (dk) { const q = c.cue('deck'); deck.position.set(-.55, .74 + .9 * max0(1 - q / .16), .52); deck.rotation.y = .12; } const inl = t < s.wt(7, 'pulled') && c.on('open'); sack.position.set(inl ? LX - .62 : .95, c.on('open') ? 0 : -9, inl ? -2.35 : .35); cab.position.set(c.on('cab') ? s.pos(s.P.boss, t).x : 43, 0, .9); sn(t); };
  },
  shots: `
1 wide push | a:tired+typefast | #wind:.5 ; #type:.6
.@Not cu a crash | a:tired+typefast | #type:.6 ; #tick
.@Not#2 ins tree p2 d1.35 crash | - | #boing
2 ins sto p6 d.95 push | - | #sleigh:.7
.@bonus ins sto p4 d.62 crash | - | pop:BONUS?~yellow~380~330 ; #coin
3 cu a push | a:sleep+sleepdesk | #snore
.@email ins em p0 d.66 static | - | #type ; #type@Es
4 cam li push | - | #ding
.@such cam li d.85 crash shake | - | #crash ; #thud ; pop:CLATTER~yellow~380~330
.@sprang cu a crash | a:shock+stand+at>up+gasp2 | #slideup ; #gasp
.@see cam li push | - | !open ; #lift ; #door
5 low boss crash | boss:smile+hips | #sleigh ; #sting
.@sack cam li d.8 | boss:happy+wave | #sleigh
6 cu a crash | a:star+pray | #heart
.@snack cu a crash | a:love+heart | #boing
7 cu boss push | boss:at>des+grin | #spark
.@pulled cu boss | boss:evil+reach | #tick
.@deck cam wd crash | a:shock+at>up/0+stand, boss:grin+present | !deck ; #boom ; #paper
8 cu boss crash | boss:smug+point>a | #thud
.@check cu a crash | a:cry+headhold | #wah
9 cu boss crash | boss:smug+holdL=bh | !beard ; #zap ; #pop
.@Greg cu boss push | boss:mogsmirk+hips | tag:boss~GREG, MD ; #sting
10 two boss,a crash | boss:smug+phone2, a:shock+droop | #clock
.@three cu a crash | a:dead+droop | pop:02:45~red~380~330 ; #thud
11 cam st push | boss:at>43.0/.9/20/.3+happy+wave | !cab ; #horn ; #engine
.@heard - | boss:slide>45.3/.9/20/.3~5.5 | -
12 ms boss crash | boss:laugh+wave | #sleigh
.@need cu a crash | a:cry+typefast | #type ; #flatline:.6
`.replace('a:shock+at>up/0+stand', 'a:shock+stand'),
};
export default D3;
