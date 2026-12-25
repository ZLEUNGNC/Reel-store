// Christmas reels
import song333 from './song333.mjs'; import pause334 from './pause334.mjs';
import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, headOn, critter, scatter, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';

// ---- things that turn up at Christmas
export const hearth = (x, z, { c = '#a5563f', ry = 0, n = 3, sc = 1 } = {}) => { const f = [PR.flame(.36), PR.flame(.26), PR.flame(.24)]; const g = G(R(1.9, 1.25, .42, c, 0, 0, 0, .03), B(1.0, .78, .06, '#1b1216', 0, .08, .19), B(2.1, .1, .56, '#f1e3d0', 0, 1.25, .03), B(1.2, .05, .5, '#5a3a2a', 0, 0, .32), ...f.map((q, i) => q.at((i - 1) * .24, .16, .27)), ...[-1, 1].map(q => C(.05, .05, .7, '#6b4a30', 0, 0, 0, 7).rz(PI / 2).at(.35, .12 + (q > 0 ? .06 : 0), .3)), ...N(n, i => stocking(['#c8202f', '#2f9d55', '#2f5bff', '#ffb02f'][i % 4]).at(-.62 + i * 1.24 / Math.max(1, n - 1), 1.24, .32))).at(x, 0, z).ry(ry); g.scale.setScalar(sc); g.run = t => f.forEach((q, i) => q.flick(t + i)); return g; };
export const turkey = (sc = 1, { tray = 1, c = '#c8803a' } = {}) => { const g = G(tray && R(.74, .05, .5, '#e8ecf2', 0, 0, 0, .03), S(.25, c, 0, .2, 0, 2).sc(1.15, .85, .95), S(.17, shade(c, 1.08), 0, .27, .1, 2).sc(1.1, .7, .9), ...[-1, 1].map(q => G(S(.1, shade(c, .95), 0, 0, 0, 1).sc(1, 1.3, 1), C(.03, .045, .17, shade(c, .9), 0, .06, 0, 7), S(.04, '#f4f1ea', 0, .25, 0, 1)).rz(q * -1.05).at(q * .24, .2, .1)), ...N(5, i => S(.04, ['#7cc04a', '#e0a94a'][i % 2], -.3 + i * .15, .07, .2, 1))); g.scale.setScalar(sc); return g; };
export const sock = (c = '#2f5bff', c2 = '#ffd23f') => G(R(.11, .26, .08, c, 0, -.12, 0, .03), R(.2, .1, .08, c, .05, -.2, 0, .04), R(.13, .06, .095, c2, 0, .1, 0, .02), R(.07, .1, .085, c2, .13, -.2, 0, .03));
export const crk = (c = '#c8202f', c2 = '#ffd23f') => G(C(.05, .05, .24, c, 0, 0, 0, 10).rz(PI / 2).at(.12, 0, 0), ...[-1, 1].map(q => C(.065, .03, .1, c2, 0, 0, 0, 8).rz(q * PI / 2).at(q * .12, 0, 0)));
export const gravyB = (c = '#ffffff') => G(S(.11, c, 0, .1, 0, 2).sc(1.5, .75, .8), C(.06, .08, .04, c, 0, 0, 0, 12), C(.13, .11, .012, '#6b3a1c', 0, .145, 0, 14).sc(1.25, 1, .62), T(.05, .014, c, -.2, .12, 0, 10), poly([[0, -.03], [.1, .03], [0, .03]], .07, c).at(.13, .13, -.035));
export const sprouts = (n = 12, r = .16) => { const q = rng('sp' + n); return G(C(r * 1.2, r * .8, .09, '#f4f1ec', 0, 0, 0, 14), ...N(n, i => { const a = i * 2.4, d = r * .85 * Math.sqrt(q()); return S(.045, ['#6aa53a', '#7cbc4a'][i % 2], cos(a) * d, .1 + .05 * (1 - d / r), sin(a) * d, 1); })); };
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
D3[302] = {
  mood: 'warm', title: 'A COMPLETELY\n*NORMAL CHRISTMAS*', ho: { size: 108 }, end: { mode: 'puzzle', who: 'you,mum', arm: ['cheer', 'clap'] }, stk: { per: .8 }, music: 'bossa*.8', foot: false, look: { key: [1.25, 1.06, .86], exp: 1.06 },
  cast: { nan: ['s1 h:bun/white t:dress/lilac lash wr g:gold hat:crown/pink b:.92', -.62, -1.42, 8, { base: 'sit', seat: .48, to: 'cam' }], you: ['s2 h:side/brown t:pj/red l:red', .5, -1.42, -6, { base: 'sit', seat: .48, to: 'mum' }], dad: ['s2 h:side/grey t:sweater/forest l:tan mo:grey hat:crown/yellow w:1.1', -2.05, -.55, 42, { base: 'sit', seat: .48, to: 'cam' }], mum: ['s2 h:bob/chest t:sweater/red l:navy lash ear:gold hat:crown/green', 1.75, -.85, -32, { to: 'you' }], sis: ['s2 h:pigtails/brown t:pj/pink l:pink lash b:.72 big:1.18', -8, .95, 90, { to: 'cam' }] },
  set(s) {
    const ha = hearth(-3.05, -2.3, { ry: .5 }); s.add(PR.room(8.4, 6.2, 4.2, { f: '#b9805a', w1: '#8fb8b0', skirt: '#f4ead8', rail: '#f4ead8' }), PR.win(-.1, 1.75, -3.02, 0, { w: 1.7, h: 1.4, sky: ['#cfe0ee', '#f4f8ff'] }), PR.sofa(-.05, -1.6, { w: 2.5, c: '#c86a4a' }), PR.armchair(-2.05, -.7, { c: '#5a7a4a', ry: .7 }), PR.xmas(2.55, -2.2, { h: 2.9, seed: 7 }), Q(4.6, 2.4, '#d8b89a', 0, .006, .3).rx(-PI / 2), ha, ...N(5, i => PR.gift([2.0, 2.5, 2.95, 2.25, 2.75][i], 0, [-1.35, -1.25, -1.4, -1.75, -1.8][i], { w: .36, h: .26 + .06 * (i % 3), d: .34, c: ['#c8202f', '#2f5bff', '#ffb02f', '#2f9d55', '#7a4fd0'][i], r: '#fff', ry: i * .5 })), ...N(9, i => { const m = R(.16 + .1 * (i % 3), .03, .14, ['#c8202f', '#ffd23f', '#2f9d55', '#fff'][i % 4], 0, 0, 0, .01); return m.at(-1.8 + i * .42, .02, .5 + .3 * sin(i * 2.1)).ry(i); }));
    const tv = s.prop('tv', G(B(1.1, .45, .4, '#7a4a2f', 0, 0, 0))); tv.at(3.35, 0, .2).ry(-.9); const scr_ = PR.monitor((g, w, h, t) => { const c = s.ctl(t); if (c.on('off')) { g.fillStyle = '#0a0a10'; g.fillRect(0, 0, w, h); return; } g.fillStyle = '#c8202f'; g.fillRect(0, 0, w, h); block(g, 'CAROLS\nLIVE', w * .1, h * .15, w * .8, h * .7, { font: 'Lilita', c: '#fff' }); if (c.on('telly')) { g.strokeStyle = '#0a0a10'; g.lineWidth = h * .02; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(w * .4, h * .5); g.lineTo(w * (.4 + .7 * cos(i * .9)), h * (.5 + .8 * sin(i * .9))); g.stroke(); } } }, 0, .47, 0, 0, { w: 1.15, h: .68, stand: 0 }); tv.add(scr_); s.add(tv);
    const sc = s.prop('sco', G(R(.16, .04, .62, '#ff5a9a', 0, .1, 0, .01), ...[-1, 1].map(q => C(.07, .07, .04, '#1b1626', 0, 0, 0, 12).rz(PI / 2).at(.02, .07, q * .3)), rod([0, .1, .28], [0, .82, .22], .02, '#c9ccd4'), rod([-.2, .82, .22], [.2, .82, .22], .022, '#1b1626'))); s.add(sc);
    const js = (w, h, o = {}) => sign('JANE STREET', w, h, { bg: '#c8202f', c: '#d02d3b', font: 'InterB', d: .001, ...o }); const pres = s.prop('pr', G(B(.36, .5, .025, '#c8202f', 0, -.25, 0), ...N(8, i => js(.15, .045).at(-.085 + (i % 2) * .17, -.2 + Math.floor(i / 2) * .125, .0145)), B(.05, .5, .03, '#ffd23f', 0, -.25, 0), B(.365, .05, .03, '#ffd23f', 0, -.03, 0), ...[-1, 1].map(q => T(.05, .014, '#ffd23f', q * .045, 0, .03, 10)), sign('YOU', .12, .07, { bg: '#ffffff', c: '#1b1626', font: 'Lilita', d: .004 }, -.09, -.2, .02)), [0, .06, .1, .1, 0, 0, 1]); pres.at(2.0, .5, -1.0).ry(-.3).rx(-.18); s.add(pres);
    s.prop('sk', G(sock('#2f5bff', '#ffd23f').at(-.07, 0, 0), sock('#2f5bff', '#ffd23f').at(.06, 0, .05)), [0, .1, .1, 0, 0, 0, 1]); s.p.sk.at(0, -9, 0);
    // nan's feet
    const slp = c => G(R(.15, .09, .28, c, 0, 0, 0, .04), S(.05, '#ffffff', 0, .09, .07, 1)); s.add(PR.floor(4, 3, '#b9805a').at(14, 0, 0), PR.wall(4, 3, '#8fb8b0', 14, -.9), R(2.6, .42, .5, '#c86a4a', 14, .12, -.42, .05), R(2.4, .2, .6, '#d87a58', 14, .5, -.4, .07), Q(3, 1.8, '#d8b89a', 14, .006, 0).rx(-PI / 2), ...[-1, 1].flatMap(q => [C(.065, .075, .52, '#d9a98a', 14.0 + q * .13, .06, -.06, 10), R(.17, .2, .4, '#a892d8', 14.0 + q * .13, .52, -.12, .05), slp('#ff8fc0').at(14.0 + q * .13, 0, .03)]), G(R(.5, .12, .36, '#fffdf7', 0, 0, 0, .01), ...[-1, 1].map(q => slp('#ff8fc0').at(q * .11, .1, 0)), B(.52, .1, .02, '#2f9d55', 0, .02, .19)).at(14.62, 0, .2).ry(-.25)); s.prop('ft', G(B(1.2, .7, .4, '#000000@0'))).at(14.25, 0, .1); s.p.ft.visible = false;
    // the letter
    s.add(PR.floor(6, 4, '#7a4a3a').at(24, 0, 0), PR.wall(6, 6, '#7a2f3a', 24, -1.2)); const let_ = s.prop('let', G(B(1.24, 1.7, .02, '#fffdf7', 0, -.85, 0), sign('JANE STREET', .95, .24, { bg: '#fffdf7', c: '#1b1626', d: 0, font: 'InterB' }, 0, .44, .014), texq(1.1, 1.05, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'INTERNSHIP', 0, 0, W, H * .22, { font: 'InterX', c: '#1b1626' }); block(g, 'OFFER', W * .2, H * .24, W * .6, H * .24, { font: 'InterX', c: '#1f9d55' }); g.fillStyle = '#c9ccd4'; for (let i = 0; i < 4; i++) g.fillRect(W * .06, H * (.58 + i * .095), W * (i === 3 ? .5 : .88), H * .03); }, 0, -.18, .014, 0))).at(24, 1.2, 0); s.add(let_);
    const rec = s.prop('rec', G(B(.26, .5, .004, '#fffdf7', 0, -.25, 0), texq(.25, .48, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'RECEIPT', W * .1, H * .03, W * .8, H * .13, { font: 'Mono', c: '#1b1626' }); block(g, '1 x internship', W * .06, H * .22, W * .88, H * .1, { font: 'Mono', c: '#1b1626' }); block(g, 'Jane Street', W * .06, H * .33, W * .88, H * .1, { font: 'Mono', c: '#1b1626' }); block(g, 'EXCHANGE FOR', W * .06, H * .52, W * .88, H * .09, { font: 'Mono', c: '#c8202f' }); block(g, 'OPTIVER', W * .06, H * .62, W * .88, H * .17, { font: 'InterX', c: '#c8202f' }); block(g, 'until 31 Jan', W * .1, H * .86, W * .8, H * .08, { font: 'Mono', c: '#1b1626' }); }, 0, 0, .004, 0, { res: 1400 })), [0, .16, .1, 0, 0, 0, 1]); rec.at(0, -9, 0);
    s.mark('box', 1.0, -1.0, -10); s.cams.wide = { eye: [.15, 1.9, 6.3], look: [.05, 1.35, -.9], fov: 42 }; s.cam('tr', [1.35, 1.35, 2.3], [2.2, .75, -1.3], 42); s.cam('tv', [1.6, 1.5, 4.0], [2.5, .95, .3], 42);
    return (t, c) => { ha.run(t); const p = s.pos(s.P.sis, t); sc.position.set(p.x, 0, p.z); sc.rotation.y = p.yaw; sc.visible = p.x > -5; const k = c.on('telly') ? eo(cl(c.cue('telly') / .3)) : 0; tv.rotation.x = -.32 * k; tv.position.y = .02 * k; };
  },
  shots: `
1 wide push | nan:smile+rest, you:smile, dad:happy, mum:smile+rest | #sleigh:.7 ; #fire:.4
2 cu dad crash | dad:think+look>down+pinch | #paper
.@socks cu dad crash | dad:flat+hold=sk+rest | pop:SOCKS~yellow~380~300 ; #wah
3 cu dad crash | dad:star+hold=sk+show | #fanfare
4 cu dad | dad:flat+droop | list:Socks 2023~Socks 2024~Socks 2025 ; #count
.@voice cu dad crash | dad:star+show | #ding
5 ins ft p10 d.7 crash | - | #boing
.@same ins ft p6 d.5 crash | - | #squeak
6 cu nan push | nan:proud+heart | #heart
7 wide d.82 crash | sis:at>-2.9/.75/90+happy+steer, you:shock, mum:shock+headhold | #whoosh ; #engine:.5
.@scooter - | sis:slide>2.65/.75/90~1.25 | -
.@telly cam tv crash shake | sis:nerv+steer, dad:shock+headhold | !telly ; #crash ; #clink
8 cam tr push | mum:at>9/-9 | #squeak
.@name ins pr d1.4 crash | - | #ding
.@flat ms you crash | you:at>box/-1.0+stand+sus+read+hold=pr | #paper
.@bends cu you | you:think+tilt | #boing
9 cu you crash | you:sus+hold=pr+read | #scratch
10 cu mum push | mum:at>1.75/-.85/-32+smile+rest | #tick
11 cu you crash | you:focus+pinch | #paper
.@Jane ins let p0 d1.05 crash | - | !off ; #boom ; #fanfare
12 cu you crash | you:shock+drop+headhold+look>mum, dad:shock, nan:shock, sis:shock | #heart
13 cu mum crash | mum:proud+hold=rec+show | #coin
.@case ins rec p2 d1.15 crash | mum:hold=rec+show | #stamp
14 two dad,nan push | dad:sad+hold=sk+droop, nan:flat | #wah
.@socks cu dad push | dad:cry+hold=sk+show | #flatline:.5
`.replace(' ; #clink', '').replace('you:at>box/-1.0+stand', 'you:at>box+stand'),
};
D3[303] = {
  mood: 'nightin', title: 'A J.P. MORGAN\n*INTERNSHIP*', ho: { size: 112 }, end: { mode: 'oa', who: 'you,sis', arm: ['headhold', 'hips'] }, stk: { per: .8 }, music: 'show*.85', look: { key: [1.25, 1.02, .78], sky: [.46, .42, .5], exp: 1.1 },
  cast: { you: ['s2 h:curtain/blond t:sweater/navy/white l:tan', -.95, .35, 32, { to: 'cam' }], mum: ['s2 h:bun/chest t:suit/royal/white l:royal lash g:black ear:gold', 21.1, -.75, 0, { base: 'sit', seat: .5, to: 'sis', arm: 'deskfold' }], dad: ['s2 h:bald/brown t:sweater/orange l:navy beard:brown g:black', 10.95, -.35, -25, { base: 'sit', seat: .46, to: 'you' }], sis: ['s2 h:pigtails/blond t:dress/pink lash hat:crown/yellow b:.68 big:1.2', 20.15, .55, 150, { to: 'mum' }] },
  set(s) {
    const ha = hearth(-2.9, -2.2, { ry: .45, c: '#7a6a5a', n: 4 }); const jl = (w, h, o = {}) => sign('JPMORGAN CHASE', w, h, { bg: '#ffffff', c: '#3b2a20', font: 'Serif', d: .01, ...o }); s.add(PR.room(8.4, 6.2, 4.6, { f: '#8a5a3a', w1: '#2f5a4a', skirt: '#f1e3d0', rail: '#f1e3d0' }), PR.xmas(1.35, -1.9, { h: 3.6, seed: 11 }), ha, PR.win(-.7, 1.7, -3.02, 0, { w: 1.3, h: 1.5, night: 1 }), Q(4.4, 2.3, '#b5283a', .3, .006, .2).rx(-PI / 2), PR.armchair(3.0, -.9, { c: '#c8a57a', ry: -.7 })); const big = s.prop('big', G(B(1.45, 1.35, 1.0, '#ffffff'), B(.2, 1.36, 1.01, '#c8a24a'), jl(1.3, .42).at(0, .8, .52), ...[-1, 1].map(q => T(.2, .05, '#c8a24a', q * .19, 1.47, 0, 14).sc(1.2, .8, 1)), sign('TO: YOU', .4, .16, { bg: '#c8202f', c: '#fff', font: 'Lilita', d: .01 }, .45, .28, .53))); big.at(.75, 0, -.35).ry(-.12); s.add(big); const cardq = s.prop('crd', G(B(.62, .84, .012, '#fffdf7', 0, -.42, 0), texq(.6, .8, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'STAGES', W * .1, H * .03, W * .8, H * .12, { font: 'InterX', c: '#c8202f' }); ['Form', 'Maths test', 'Game', 'HireVue', 'Group task', 'Final round', 'Present'].forEach((x, i) => { g.strokeStyle = '#1b1626'; g.lineWidth = H * .006; g.strokeRect(W * .08, H * (.2 + i * .11), H * .06, H * .06); block(g, x, W * .2, H * (.19 + i * .11), W * .7, H * .08, { font: 'InterB', c: i === 6 ? '#1f9d55' : '#1b1626', al: 'left' }); }); }, 0, 0, .008, 0, { res: 1000 }))); cardq.at(36, 1.3, 0); s.add(PR.floor(5, 3, '#2f5a4a').at(36, 0, 0), PR.wall(5, 5, '#c8202f', 36, -.8), cardq);
    // group exercise in the kitchen
    s.add(PR.room(7, 5.6, 4, { f: '#d8c8a8', w1: '#e8b04a', skirt: '#f4ead8' }).at(10, 0, 0), PR.table(2.4, 1.2, .74, '#f4f1ec', { x: 10, z: .3 }), PR.cabinet(8.0, -2.3, { w: 1.2, h: .95, c: '#5a8a7a' }), PR.cabinet(9.3, -2.3, { w: 1.2, h: .95, c: '#5a8a7a' }), PR.win(11.4, 1.5, -2.72, 0, { w: 1.1, h: 1.1, night: 1 }), PR.pend(10, 3.4, .2, { c: '#c8202f', r: .34 }), PR.chair(10.95, -.45, { ry: -.4 }), PR.pic('GROUP\nEXERCISE', 1.1, .8, 9.6, 2.85, -2.72, 0, '#1b1626')); const jr = rng('jig'); const jig = N(26, i => { const c = ['#4a9ad0', '#7cc04a', '#e8edf2', '#c8202f'][Math.floor(i / 7)]; const m = G(R(.15, .02, .13, c, 0, 0, 0, .02), C(.03, .03, .021, c, .085, 0, 0, 10)); const done = i < 11; m.at(done ? 9.6 + (i % 4) * .152 : 9.2 + jr() * 1.6, .745, done ? .15 + Math.floor(i / 4) * .135 : .0 + jr() * .75).ry(done ? 0 : jr() * 6); s.add(m); return m; });
    s.mark('kit', 9.0, -.35, 28); s.mark('fin', 21.75, .75, 215);
    // the final round
    s.add(PR.room(7, 6, 4.4, { f: '#5a4a6a', w1: '#3a2f56', skirt: '#1b1626' }).at(20.7, 0, 0), PR.desk(21.1, .05, { w: 2.2, c: '#5a3a28', d: .8 }), PR.swivel(21.1, -.85, { c: '#1b1626', h: .56 }), sign('FINAL ROUND', 2.5, .5, { bg: '#c8202f', c: '#fff', font: 'Lilita' }, 20.9, 3.1, -2.9), PR.stool(20.15, .55, { h: .62, c: '#ff8fc0' }), PR.chair(21.95, .95, { ry: PI + .5 }), PR.mug(21.8, .74, .1, { c: '#c8202f' }), PR.paper ? G() : G(), ...N(10, i => S(.05, ['#ff5a4a!', '#ffd23f!', '#4be08a!', '#5fa8ff!'][i % 4], 18.6 + i * .48, 2.35 - .15 * sin((i % 5) / 4 * PI), -2.85, 0))); s.P.sis.opt.seat = .62;
    // june
    s.add(PR.room(8, 6, 4.4, { f: '#4a5276', w1: '#e8ecf4', skirt: '#c9ccd4' }).at(50, 0, 0), PR.win(48.4, 1.3, -2.92, 0, { w: 2.2, h: 1.8, city: 1 }), jl(1.9, .5).at(51.4, 3.0, -2.9), R(2.9, .12, 1.3, '#5a3420', 50.4, .92, -.75, .03), B(2.7, .92, 1.0, '#6b4028', 50.4, 0, -.8), PR.desk(48.5, .85, { w: .8, d: .45, c: '#d8c8a8', drawers: 0 }), PR.stool(48.5, .35, { h: .46 }), sign('SOPHIE, 4', .8, .2, { bg: '#d9a92f', c: '#1b1626', font: 'Serif' }, 50.4, 1.05, -.05), R(1.2, 1.5, .2, '#1b1626', 50.4, .9, -1.75, .1)); s.mark('sisd', 50.4, -1.25, 0, .55); s.mark('dadd', 48.5, .3, 20); s.cam('jn', [49.9, 1.75, 5.9], [49.9, 1.35, 0], 42); s.cam('k', [10, 1.75, 4.6], [10, 1.35, 0], 42); s.cam('f', [20.9, 1.7, 5.2], [20.95, 1.4, 0], 42); s.cam('fs', [22.2, 1.6, -1.2], [20.2, 1.35, .6], 40);
    s.cams.wide = { eye: [.1, 1.75, 5.8], look: [.1, 1.45, -.5], fov: 42 };
    return t => { ha.run(t); const u = s.u[4]; jig.forEach((m, i) => { if (i === 11) m.position.y = .745 + (t > u.s && t < u.e ? .12 * abs(sin(t * 6)) : 0); }); };
  },
  shots: `
1 wide push | you:shock+gasp2 | #sleigh ; #fanfare:.6
.@wrapped ins big p4 d1.05 crash | - | #ding
.@name cu you crash | you:star+bothup | #heart
2 cu you crash | you:wow+headhold | #gasp
3 cu mum crash | mum:at>1.75/.5/-35+stand+smug+hips, you:shock | #tick
4 ins crd p0 d1.05 crash | - | #scrib ; #count
.@seven ins crd p0 d.8 crash | - | pop:7 STAGES~red~1150~150 ; #thud
5 cam k crash | you:at>kit+sweat+typefast, dad:focus+pinch | #clock
.@group cam k d.75 | you:worry+reach, dad:think+chin | #boing
.@jigsaw two you,dad crash | you:sweat, dad:smile+hold2 | #wah
6 cu dad crash | dad:smug+steeple | #ding
7 cam f push | mum:at>21.1/-.75/0+sit+focus+deskfold, you:at>fin+stand+nerv+pray, sis:flat+rest+sit=.62 | #riser
.@sister cu sis crash | sis:smug+rest | tag:sis~AGE 4 ; #sting
8 cu mum push | mum:focus+steeple | #clock
9 cu sis crash | sis:flat+cross | pop:NO.~red~360~260 ; #thud
10 cu mum crash | mum:wow+write | #scrib
.@why cu mum | mum:happy+chin | #tick
11 cu sis crash | sis:star+heart | #spark
12 cam jn push | sis:at>sisd+sit=.5+smug+deskfold, dad:at>dadd+sit=.46+sad+type, you:at>30/0 | #fanfare
.@bigger cu sis crash | sis:smug+call | #cash
.@Dad cu dad crash | dad:cringe+typefast | #squeak
`.replace('dad:smile+hold2', 'dad:smile+present').replace('sis:at>sisd+sit=.5', 'sis:at>sisd+sit=.62'),
};
D3[304] = {
  mood: 'nightin', title: "SANTA'S MOVED\n*TO WORKDAY*", ho: { size: 116 }, end: { mode: 'board', who: 'kid,santa', arm: ['headhold', 'phone2'] }, stk: { per: .8 }, music: 'quirky*.9', foot: false, look: { key: [.9, .92, 1.1], sky: [.44, .46, .66], exp: 1.12 },
  cast: { kid: ['s4 h:spiky/black t:pj/teal l:teal b:.74 big:1.2', -.15, -.55, 10, { base: 'sit', seat: .56, to: 'cam', arm: 'type' }], santa: ['s1 h:none hat:santa/red t:santa/red l:red f:black bigbeard:white mo:white w:1.4 b:1.08 g:gold headset', 20.1, -.7, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'desk' }] },
  set(s) {
    s.add(PR.room(7, 6, 4.2, { f: '#7a5a8a', w1: '#3f4f8a', skirt: '#2a3468' }), PR.win(-1.75, 1.45, -2.92, 0, { w: 1.4, h: 1.5, night: 1 }), PR.desk(.15, .1, { w: 1.7, c: '#e8b04a' }), PR.swivel(-.15, -.65, { c: '#c8202f', h: .56 }), PR.xmas(2.35, -1.9, { h: 1.9, seed: 13 }), R(1.5, .5, 1.0, '#2f7f86', -2.4, 0, -.9, .06), R(1.45, .16, .95, '#ff9a5a', -2.4, .46, -.9, .06), R(.6, .16, .4, '#fff', -2.75, .6, -1.1, .06), ...N(14, i => S(.045, ['#ff5a4a!', '#ffd23f!', '#4be08a!', '#5fa8ff!'][i % 4], -3.2 + i * .5, 3.4 - .2 * sin((i % 7) / 6 * PI), -2.85, 0)), PR.pic((g, w, h) => { g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h); block(g, 'SPACE', w * .1, h * .3, w * .8, h * .4, { font: 'Lilita', c: '#3f4f8a' }); }, .9, .7, .7, 2.9, -2.9), PR.mug(.8, .74, .2, { c: '#ff5a4a', steam: 1 })); s.add(PR.laptop((g, w, h) => { g.fillStyle = '#f4f8ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#0a66c2'; g.fillRect(0, 0, w, h * .2); }, .35, .74, .1, PI + .25, { w: .5 }));
    // the form itself, taller and taller
    const UI = (g, w, h, t) => { const c = s.ctl(t); const L = (n, q) => t >= s.wt(n, q) - .05; g.fillStyle = '#f4f6fb'; g.fillRect(0, 0, w, h); g.fillStyle = '#0b5cab'; g.fillRect(0, 0, w, h * .13); block(g, 'Workday', w * .04, h * .025, w * .4, h * .08, { font: 'InterX', c: '#fff', al: 'left' }); block(g, 'North Pole careers', w * .55, h * .04, w * .4, h * .05, { font: 'InterM', c: '#cfe4ff' }); const T_ = (x, a, y, z = .07, col = '#1b1626', f = 'InterB') => block(g, x, w * a, h * y, w * (.94 - a), h * z, { font: f, c: col, al: 'left' }); const F = (y, tx, col = '#1b1626', bc = '#9aa4b8') => { rr(g, w * .06, h * y, w * .88, h * .13, h * .02); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = bc; g.lineWidth = h * .008; g.stroke(); if (tx) block(g, tx, w * .1, h * (y + .03), w * .78, h * .07, { font: 'InterB', c: col, al: 'left' }); }; const Bt = (y, tx, col) => { rr(g, w * .06, h * y, w * .5, h * .12, h * .06); g.fillStyle = col; g.fill(); block(g, tx, w * .1, h * (y + .025), w * .42, h * .07, { font: 'InterB', c: '#fff' }); }; const cur = t % .8 < .4 ? '|' : '';
      if (t < s.wt(4)) { if (!L(2, 'Type')) { T_('Upload your letter', .06, .2, .1); rr(g, w * .06, h * .38, w * .88, h * .34, h * .03); g.fillStyle = L(2, 'Great') ? '#dff6e6' : '#e4ecf8'; g.fill(); block(g, L(2, 'Great') ? 'letter.pdf  ✓' : 'Drop letter here', w * .15, h * .47, w * .7, h * .15, { font: 'InterB', c: L(2, 'Great') ? '#1f9d55' : '#5a6478' }); if (L(2, 'Great')) Bt(.8, 'Next', '#1f9d55'); } else { T_('Type out your letter', .06, .2, .1); T_('Yes, the one you just uploaded', .06, .33, .055, '#5a6478', 'InterM'); const n = Math.floor(cl((t - s.wt(2, 'Type')) / 3) * 12); F(.44, 'Dear Santa'.slice(0, n) + cur); F(.61, ''); F(.78, ''); } return; }
      if (t < s.wt(7)) { T_('Create an account', .06, .18, .09); F(.31, 'kid4823@northpole'); F(.48, t < s.wt(5) ? 'Password' : 'Blitzen1', t < s.wt(5) ? '#aab2c4' : '#1b1626', t >= s.wt(6) ? '#e0383e' : '#9aa4b8'); [['A capital', 'capital'], ['A number', 'number'], ['A reindeer', 'reindeer']].forEach(([x, q], i) => { if (L(4, q)) { const ok = t >= s.wt(5, 'Blitzen') + .4 && t < s.wt(6); block(g, (t >= s.wt(6) ? '✕ ' : ok ? '✓ ' : '• ') + x, w * (.06 + i * .3), h * .64, w * .28, h * .06, { font: 'InterB', c: t >= s.wt(6) ? '#e0383e' : ok ? '#1f9d55' : '#5a6478', al: 'left' }); } }); if (t >= s.wt(6)) { rr(g, w * .06, h * .75, w * .88, h * .16, h * .03); g.fillStyle = '#ffe1e1'; g.fill(); block(g, 'Too similar to previous Blitzen', w * .1, h * .79, w * .8, h * .08, { font: 'InterB', c: '#c8202f' }); } return; }
      if (t < s.wt(9)) { T_('Presents, last 5 years', .06, .18, .09); ['2026  Lego', '2025  Scooter', '2024  Drum', '2023', '2022'].forEach((x, i) => { const gap = i > 2 && L(7, 'gaps'); rr(g, w * .06, h * (.31 + i * .125), w * .88, h * .105, h * .02); g.fillStyle = gap ? '#ffe1e1' : '#fff'; g.fill(); g.strokeStyle = gap ? '#e0383e' : '#c9d2e4'; g.lineWidth = h * .006; g.stroke(); block(g, x + (gap ? '   Explain this gap' : ''), w * .1, h * (.33 + i * .125), w * .78, h * .062, { font: 'InterB', c: gap ? '#c8202f' : '#1b1626', al: 'left' }); }); return; }
      if (t < s.wt(10)) { T_('Do you have a relative', .06, .24, .1); T_('at the North Pole?', .06, .36, .1); ['Yes', 'No', 'I would rather not say'].forEach((x, i) => { g.beginPath(); g.arc(w * .1, h * (.6 + i * .12), h * .025, 0, TAU); g.strokeStyle = '#1b1626'; g.lineWidth = h * .008; g.stroke(); block(g, x, w * .15, h * (.565 + i * .12), w * .7, h * .07, { font: 'InterM', c: '#1b1626', al: 'left' }); }); return; }
      if (!L(10, 'session')) { T_('Page 41 of 41', .06, .25, .1); Bt(.55, 'Submit', L(10, 'submit') ? '#0a3a70' : '#1f9d55'); return; } g.fillStyle = '#c8202f'; g.fillRect(0, h * .13, w, h * .87); block(g, 'SESSION\nEXPIRED', w * .08, h * .25, w * .84, h * .55, { font: 'InterX', c: '#fff' }); };
    s.add(PR.floor(6, 4, '#2a3468').at(12, 0, 0), PR.wall(6, 6, '#2a3468', 12, -1.4)); const fm = s.prop('fm', G(R(1.9, 1.62, .08, '#23252f', 0, -.81, -.05, .04), PR.monitor(UI, 0, -.74, 0, 0, { w: 1.72, h: 1.48, stand: 0, res: 620 }))); fm.at(12, 1.3, 0); s.add(fm);
    // north pole HR
    s.add(PR.room(7, 6, 4.2, { f: '#8a5a3a', w1: '#c8d8e8', skirt: '#7a90a8' }).at(20, 0, 0), PR.win(18.3, 1.4, -2.92, 0, { w: 1.6, h: 1.5, sky: ['#8ec4f0', '#ffffff'] }), PR.desk(20.1, .1, { w: 1.8, c: '#7a3f22' }), PR.swivel(20.1, -.8, { c: '#1f4a34' }), sign('HUMAN (AND ELF)\nRESOURCES', 1.5, .6, { bg: '#1f6b3c', c: '#fff', font: 'InterX' }, 21.4, 3.0, -2.9), PR.stack(19.35, .74, .1, .5, { seed: 2 }), PR.stack(19.6, .74, -.05, .36, { seed: 4 }), PR.mug(20.85, .74, .3, { c: '#c8202f', steam: 1 }), PR.xmas(22.6, -1.9, { h: 2.4, seed: 3 })); const st = s.prop('stm', G(C(.05, .05, .2, '#5a3a28', 0, .05, 0, 10), R(.2, .06, .14, '#c8202f', 0, 0, 0, .01)), [0, -.05, .02, 0, 0, 0]); st.at(20.5, .76, .2); s.add(st);
    s.cams.wide = { eye: [.1, 1.75, 5.4], look: [.05, 1.35, -.4], fov: 42 }; s.cam('hr', [20.1, 1.65, 4.6], [20.1, 1.35, -.3], 42);
    return (t, c) => { const b = c.on('exp') ? c.cue('exp') : 9; fm.position.x = 12 + (b < .4 ? .03 * sin(b * 60) : 0); };
  },
  shots: `
1 wide push | kid:happy+typefast | #type
.@Workday cu kid crash | kid:nerv+headhold | #thud
2 ins fm p0 d0.61 crash | - | #slideup
.@Great cu kid crash | kid:star+thumbs | #right
.@Step#2 ins fm p0 d0.54 crash | - | #wrong
3 cu kid crash | kid:rage+bothup | #boing
4 ins fm p0 d0.61 push | - | #type ; #tick@capital ; #tick@number ; #ding@reindeer
5 cu kid crash | kid:focus+typefast | #type
6 ins fm p0 d0.51 crash | - | #wrong
.@previous cu kid crash | kid:flat+facepalm | #wah
7 ins fm p0 d0.61 push | - | #scrib
.@gaps ins fm p-4 d0.43 crash | - | #sting
8 cu kid crash | kid:cry+shrug | #squeak
9 ins fm p0 d0.60 push | - | #clock
.@North cu kid | kid:sus+chin | #tick
10 cu kid push | kid:tired+typefast | pop:4 HOURS~yellow~360~230 ; #clock
.@presses cu kid crash | kid:star+pray | #click
.@session ins fm p0 d0.57 crash shake | - | !exp ; #flatline ; #crash
11 cam hr push | santa:smile+type | #sleigh
.@position cu santa crash | santa:smug+hold=stm+give | stamp:FILLED~red~420 ; #stamp
12 cu kid crash | kid:sad+droop | #tick
`,
};
// ---- churches. each one is a different building
export const glass = (w, h, x, y, z, cs, glow = 1) => texq(w, h, (g, W, H) => { g.clearRect(0, 0, W, H); g.save(); g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .32); g.quadraticCurveTo(0, 0, W / 2, 0); g.quadraticCurveTo(W, 0, W, H * .32); g.lineTo(W, H); g.closePath(); g.fillStyle = '#1b1626'; g.fill(); g.clip(); const r = rng('g' + x + w); const n = 4, m = 8; for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { g.fillStyle = cs[Math.floor(r() * cs.length)]; g.beginPath(); const a = W * i / n + 3, b = H * k / m + 3, u = W / n - 6, v_ = H / m - 6; g.moveTo(a + (r() * u * .3), b); g.lineTo(a + u, b + r() * v_ * .3); g.lineTo(a + u - r() * u * .3, b + v_); g.lineTo(a, b + v_ - r() * v_ * .3); g.closePath(); g.fill(); } g.restore(); }, x, y, z, 0, { glow, cut: true, res: 260 });
export const pew = (x, z, w = 3.2, c = '#7a4a2a') => G(R(w, .07, .42, c, 0, .4, 0, .02), R(w, .62, .07, shade(c, .92), 0, .42, -.2, .02), B(w, .4, .05, shade(c, .8), 0, 0, -.16), ...[-1, 1].map(q => R(.09, .98, .5, shade(c, 1.12), q * w / 2, 0, 0, .03))).at(x, 0, z);
D3[305] = {
  mood: 'nightin', title: "HE HASN'T SLEPT\n*SINCE OCTOBER*", ho: { size: 112 }, end: { mode: 'streak', who: 'an,vic', arm: ['headhold', 'call'] }, stk: { to: 21 }, music: 'church*.8', look: { key: [1.2, .92, .62], sky: [.36, .34, .5], ground: [.3, .22, .2], exp: 1.14, bloom: .7 },
  cast: { an: ['s2 h:side/brown t:suit/navy/white/sky l:navy lan:royal/GOLDMAN_SACHS', -.38, .1, 4, { base: 'sit', seat: .47, to: 'none', nolook: 1 }], you: ['s6 h:bob/black t:puffer/red l:navy scarf:cream lash', .5, .1, -10, { base: 'sit', seat: .47, to: 'an' }], vic: ['s1 h:bald/white t:robe/white f:black g:gold wr', 20, -.6, 0, { to: 'cam' }], old: ['s1 h:bun/white t:dress/purple lash wr g:gold b:.86 scarf:lilac', -9, .6, 90, { to: 'an' }] },
  set(s) {
    const cs = ['#5fa8ff', '#ff5a6a', '#ffd23f', '#7a5aff', '#4be0b0']; s.add(PR.floor(10, 12, '#6a5a52').at(0, 0, 0), PR.wall(10, 7, '#7a6a66', 0, -5.4), ...[-1, 1].flatMap(q => [pillar(q * 2.4, -2.6, 5.2, '#9a8a80', .24), pillar(q * 2.4, -4.6, 5.2, '#9a8a80', .24)]), ...[-1.35, 0, 1.35].map((x, i) => glass(.95, i === 1 ? 2.7 : 2.1, x, i === 1 ? 3.3 : 3.0, -5.3, cs)), pew(0, .02, 3.4), pew(0, -1.15, 3.4), pew(0, -2.3, 3.4)); const cd = []; for (const [x, z, h] of [[-1.55, -.55, 1.15], [1.65, -.55, 1.15], [-2.0, -3.6, 1.4], [2.0, -3.6, 1.4], [-.7, -4.7, 1.2], [.7, -4.7, 1.2]]) { const c = candle(.26); c.at(x, h, z); cd.push(c); s.add(c, C(.02, .02, h, '#c8a24a', x, 0, z), C(.09, .05, .04, '#c8a24a', x, h - .03, z, 10)); }
    const con = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const q = s.extra(['s1 h:crop/grey t:sweater/navy', 's2 h:bob/ginger t:sweater/forest', 's4 h:side/black t:suit/char', 's6 h:curly/black t:sweater/wine', 's1 h:bun/white t:sweater/lilac', 's3 h:long/chest t:sweater/teal', 's2 h:slick/brown t:suit/brown', 's5 h:pony/black t:sweater/gold', 's1 h:bald/white t:suit/navy', 's2 h:pigtails/blond t:sweater/red'][r * 5 + i], -1.45 + i * .72, -1.0 - r * 1.15, 0, { act: 'idle', sc: .93 }); q.ox = q.position.x; q.oz = q.position.z; con.push(q); }
    const bl = s.prop('bl', G(R(.82, .5, .4, '#c8202f', 0, -.02, 0, .08), ...N(4, i => B(.83, .03, .41, '#ffd23f', 0, .06 + i * .11, 0)))); bl.at(0, -9, 0); s.add(bl); const zz = N(3, i => { const m = texq(.26, .26, (g, W, H) => { g.clearRect(0, 0, W, H); block(g, 'Z', 0, 0, W, H, { font: 'Lilita', c: '#ffffff' }); }, 0, -9, 0, 0, { cut: true, glow: 1 }); s.add(m); return m; });
    // pulpit
    s.add(PR.floor(8, 7, '#6a5a52').at(20, 0, 0), PR.wall(8, 7, '#5a4a56', 20, -3), glass(1.5, 3.1, 20, 3.3, -2.9, ['#ff8a3a', '#ffd23f', '#ff5a6a', '#ffe9b0']), G(R(1.15, 1.02, .5, '#7a4a2a', 0, 0, 0, .04), R(1.25, .07, .6, '#9a6a3a', 0, 1.0, 0, .02), B(.09, .5, .02, '#d9a92f', 0, .32, .26), B(.3, .09, .02, '#d9a92f', 0, .58, .26), R(.5, .05, .34, '#fffdf7', 0, 1.07, .02, .01)).at(20, 0, -.05), ...[-1, 1].map(q => { const c = candle(.3); c.at(20 + q * 1.3, 1.25, -.3); cd.push(c); return G(C(.025, .025, 1.25, '#c8a24a', 20 + q * 1.3, 0, -.3), c); })); const ph = s.prop('ph', G(R(.09, .19, .02, '#1b1626', 0, -.09, 0, .01), B(.08, .15, .004, '#4be08a!', 0, -.075, .012))); ph.at(.02, .5, .35).rx(-1.2); s.add(ph); s.mark('pw', .55, .75, -120); s.mark('od', -1.35, .62, 120);
    s.cams.wide = { eye: [.1, 1.75, 5.2], look: [.05, 1.5, -.8], fov: 44 }; s.cam('pul', [20, 1.75, 4.6], [20, 1.65, -.6], 42); s.cam('bk', [.3, 2.3, 4.6], [.1, 1.15, -1.0], 46);
    return (t, c) => { cd.forEach((k, i) => k.f && k.f.flick && k.f.flick(t + i)); const zs = t > s.wt(1, 'opened') && t < s.wt(9); zz.forEach((m, i) => { const q = (t * .55 + i / 3) % 1; m.visible = zs; m.position.set(-.2 + q * .35, 1.55 + q * .8, .35); m.scale.setScalar(.35 + q * .75); m.rotation.z = -.25 * sin(t * 2 + i); }); const g = c.on('tip') ? c.cue('tip') : -1; con.forEach((q, i) => { const d = Math.max(0, g - i * .1); q.position.x = q.ox + Math.min(d * 1.5, 7); q.position.y = d > 0 ? .06 * abs(sin(d * 9)) : 0; q.visible = q.position.x < 5; }); bl.position.set(-.38, c.on('tuck') ? .5 + .5 * Math.max(0, 1 - c.cue('tuck') / .25) : -9, .3); const r = c.on('ring') && !c.on('pick'); ph.visible = !c.on('pick'); ph.rotation.z = r ? .2 * sin(t * 50) : 0; };
  },
  shots: `
1 wide push | an:tired+pray, you:smile+rest, vic:smile+present | #church:.8
.@analyst cu an crash | an:tired+rest+nodding | tag:an~GOLDMAN SACHS ; #ding
.@closed cu an push | an:sleep+pray+down | #bell:.6
.@opened two an,you crash | an:sleep+droop+tilt, you:sus | #snore
2 cu an | an:sleep+droop+tilt | pop:OCTOBER~yellow~380~260 ; #clock
3 cam pul push | vic:proud+bothup | #church:.7
4 cu an crash | an:sleep+droop+tilt | #snore ; #snore@tune
.@tune two an,you | you:cringe+ears, an:sleep+droop+tilt | #boing
5 cu vic crash | vic:smile+hush | #squeak
6 cam bk push | you:proud+rest, an:sleep+droop+tilt | #church
.@mean cu you | you:love+heart | #heart
7 cam bk | an:sleep+droop+tilt, you:at>9/9 | !tip ; #squeak
.@old cu old crash | old:at>od+smile+give | #heart
.@tucks ms an crash | old:smile+reach, an:sleep+rest+tilt | !tuck ; #whoosh:.5
8 ins ph p20 d1.5 crash | old:at>9/9 | !ring ; #buzz ; #buzz@rings
.@vicar two vic,an crash | vic:at>pw+call+think, an:sleep+rest+tilt | !pick ; #click
9 cu vic crash | vic:think+call | #beep2:.4
10 cu vic push | vic:proud+call+up | #church
11 cu vic crash | vic:flat+call | #sting
.@call cu an push | an:shock+rest | #gasp
`.replace('vic:smile+hush', 'vic:smile+stop').replace(' | #beep2:.4', ' | #tick'), vfx: { boss: 'phone' },
};
D3[306] = {
  mood: 'warm', title: 'WHAT EVERY FIRM\n*GETS YOU*', ho: { size: 116 }, end: { mode: 'firms', who: 'kid,sis', arm: ['cheer', 'bothup'] }, music: 'xmas*.9', foot: false, look: { key: [1.25, 1.02, .82], exp: 1.1 },
  cast: { kid: ['s2 h:curtain/brown t:pj/royal l:royal', 0, -1.05, 0, { to: 'cam' }], sis: ['s2 h:pony/chest t:pj/orange l:orange lash', 1.05, -1.1, -12, { to: 'cam' }] },
  set(s) {
    const F = [['GOLDMAN SACHS', '#7399c6', '#ffffff'], ['MCKINSEY', '#0c2c54', '#ffffff'], ['DELOITTE', '#1b1b1f', '#86bc25'], ['JANE STREET', '#f4f1ea', '#1b1626'], ['CITADEL', '#0b2a5b', '#ffffff'], ['JPMORGAN CHASE', '#6b3f26', '#ffffff'], ['BLACKROCK', '#111114', '#ffffff'], ['HUDSON RIVER TRADING', '#e8502a', '#ffffff']];
    s.add(PR.room(9, 6.4, 4.6, { f: '#a5714a', w1: '#c8503a', skirt: '#f4ead8', rail: '#f4ead8' }), PR.xmas(-2.1, -1.9, { h: 3.6, seed: 21 }), PR.xmas(2.4, -2.1, { h: 3.0, seed: 22 }), ...F.map(([n, bg, c], i) => { const x = -1.75 + (i % 4) * 1.15, z = i < 4 ? .55 : -.25; return G(PR.gift(0, 0, 0, { w: .82, h: .62, d: .6, c: bg, r: '#ffd23f' }), sign(n, .72, .26, { bg, c, d: .004 }, 0, .3, .306)).at(x, i < 4 ? 0 : .0, z).ry((i % 3 - 1) * .1); }));
    // one stage per firm: its own colour, its own present
    const X = i => 14 + i * 9; const box = (i, h = .9) => { const [n, bg, c] = F[i]; const g = G(B(1.5, h, 1.0, bg, 0, 0, 0), B(1.55, .05, 1.05, shade(bg, 1.2), 0, h - .05, 0), sign(n, 1.32, .42, { bg, c, d: .006 }, 0, h * .5, .51)); return g.at(X(i), 0, .1); }; F.forEach(([n, bg], i) => { const wl = ['#c9dcf2', '#3a6ab0', '#cdea8a', '#c8a2e8', '#5f8fd8', '#e0b98a', '#8a93a8', '#ffc9a8'][i]; s.add(PR.floor(7, 6, shade(wl, .82)).at(X(i), 0, 0), PR.wall(7, 7, wl, X(i), -2.2), box(i), ...N(5, k => S(.05, ['#ff5a4a!', '#ffd23f!', '#4be08a!'][k % 3], X(i) - 1.6 + k * .8, 3.35 - .16 * sin(k / 4 * PI), -2.0, 1))); });
    const P = []; const put = (i, o, y = 1.75) => { const g = s.prop('g' + i, o); g.y0 = y; g.at(X(i), y, .1); s.add(g); P[i] = g; };
    put(0, G(R(.95, .95, .4, '#24346b', 0, -.48, 0, .1), B(.03, .95, .42, '#c9ccd4', 0, -.48, .005), ...N(4, k => B(.96, .02, .41, '#1b2852', 0, -.34 + k * .23, 0)), C(.2, .24, .12, '#1b2852', 0, .43, 0, 12)), 1.7);
    put(1, G(B(1.7, 1.0, .05, '#23252f', 0, -.5, -.03), texq(1.6, .9, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); block(g, 'You do not need\na present', W * .06, H * .08, W * .88, H * .42, { font: 'Serif', c: '#0c2c54' }); ['#0c2c54', '#5fa8ff', '#c9d4e4'].forEach((c, k) => { g.fillStyle = c; g.fillRect(W * (.12 + k * .28), H * (.85 - .12 * (3 - k)), W * .18, H * .12 * (3 - k)); }); }, 0, 0, .0, 0)), 1.85);
    put(2, G(PR.pizza(.4).rx(1.2).at(.35, 0, 0), T(.26, .025, '#86bc25', -.45, .2, 0, 16), R(.3, .4, .02, '#ffffff', -.45, -.42, .02, .02), sign('VISITOR', .26, .09, { bg: '#1b1b1f', c: '#fff', d: .004 }, -.45, -.2, .035)), 1.75);
    put(3, G(...['APPLES', 'ORANGES', 'BOTH'].map((tx, k) => G(crate(.5, ['#c8a06a', '#b88f58', '#d8b27a'][k]), sign(tx, .44, .16, { bg: '#fffdf7', c: '#1b1626', font: 'InterX', d: .01 }, 0, .14, .27)).at(-.62 + k * .62, -.25, 0)), texq(.5, .3, (g, W, H) => { g.clearRect(0, 0, W, H); block(g, '???', 0, 0, W, H, { font: 'Lilita', c: '#c8202f' }); }, 0, .55, .1, 0, { cut: true })), 1.55);
    put(4, G(R(.62, .3, .36, '#1b1626', 0, -.15, 0, .08), ...[-1, 1].map(q => R(.2, .38, .26, '#1b1626', q * .28, -.28, .04, .08)), C(.07, .07, .05, '#5f8fd8', -.2, .13, .06, 10), C(.07, .07, .05, '#5f8fd8', .2, .13, .06, 10), ...N(3, k => S(.03, ['#ff5a4a!', '#ffd23f!', '#4be08a!'][k], .1 + k * .06, .16, .1, 1))), 1.75);
    put(5, G(B(1.5, .95, .03, '#c9ccd4', 0, -.48, -.02), texq(1.42, .87, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); block(g, 'From: no-reply', W * .06, H * .06, W * .7, H * .12, { font: 'InterM', c: '#7a8094', al: 'left' }); block(g, 'Your present is\nunder review', W * .06, H * .28, W * .88, H * .42, { font: 'InterB', c: '#1b1626' }); block(g, 'Do not reply', W * .06, H * .8, W * .5, H * .1, { font: 'InterM', c: '#7a8094', al: 'left' }); }, 0, 0, .001, 0)), 1.8);
    put(6, G(PR.xmas(0, 0, { h: 1.5, seed: 30 }).at(0, -.75, 0), sign('PROPERTY OF', .7, .16, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .02 }, 0, .05, .5), sign('BLACKROCK', .7, .2, { bg: '#111114', c: '#fff', d: .02 }, 0, -.14, .52)), 1.8);
    put(7, G(...N(9, k => { const a = k * .7; return R(.3, .02, .22, ['#e8502a', '#ffffff', '#ffd23f'][k % 3], cos(a) * (.25 + k * .05), -.72 + .01 * k, sin(a) * .3 + .1, .01).ry(a); }), sign('OPENED: 24 DEC', .95, .24, { bg: '#1b1626', c: '#4be08a', font: 'Mono', d: .02 }, 0, -.1, .1)), 1.75);
    s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.45, -.4], fov: 42 }; F.forEach((f, i) => { s.cam('q' + i, [X(i) + (i % 2 ? .45 : -.45), 1.75, 5.0], [X(i), 1.35, 0], 40); s.cam('n' + i, [X(i), 1.7, 3.4], [X(i), 1.5, 0], 40); s.mark('m' + i, X(i) - .02, -1.1, 0); s.mark('l' + i, X(i) - 1.15, -.5, 25); });
    return (t, c) => { P.forEach((g, i) => { const u = s.u[i + 1]; const q = t - (u.s + (i === 7 ? .1 : .55)); const k = back(cl(q / .3)); g.visible = q > 0; g.position.y = lerp(.6, g.y0, k) + .03 * sin(t * 2.2); g.rotation.y = .16 * sin(t * 1.3 + i); g.scale.setScalar(Math.max(.01, .4 + .6 * k)); }); };
  },
  shots: `
1 wide push | kid:star+rub, sis:happy+clap | #sleigh ; #fanfare:.7
2 cam q0 crash | kid:at>9/-9 | #ding ; #pop@gilet
.@wearing cam n0 crash | kid:at>m0+smug+hips | #boing
3 cam q1 crash | kid:at>9/-9 | #ding ; #slideup@slide
.@need cam n1 crash | - | pop:DENIED~red~330~200 ; #wrong
4 cam q2 crash | - | #ding ; #pop@lanyard
.@slice cam n2 crash | - | #boing
.@team cam q2 crash | kid:at>l2+cry+droop | #wah
5 cam q3 crash | kid:at>9/-9 | #ding ; #thud@boxes
.@labels cam n3 crash | - | #sting
.@luck cam q3 crash | kid:at>l3+think+chin | #clock
6 cam q4 crash | kid:at>l4+star+beg, sis:at>m4+evil | #ding ; #spark@wanted
.@brother cam n4 crash | sis:at>63.6/-.5/-25+angry+fist, kid:angry+fist | #zap
.@Go cam q4 crash | sis:rage+reach, kid:rage+reach | #whistle ; #punch
7 cam q5 crash | kid:at>9/-9, sis:at>9/-9 | #ding ; #msg@email
.@under cam n5 crash | - | #wah
8 cam q6 crash | - | #ding
.@turns cam n6 crash | - | #sting ; #cash@tree
9 cam q7 crash | - | #zap
.@opened cam q7 d.9 | kid:at>m7+shock+headhold | #scratch
.@yesterday cam n7 crash | kid:shock+gasp2 | #boom
`,
};
D3[307] = {
  mood: 'office', title: 'SANTA OPENS A\n*BANK ACCOUNT*', ho: { size: 112 }, end: { mode: 'hire', who: 'santa,sus', arm: ['shrug', 'type'] }, stk: { per: .8 }, music: 'spy*.8', look: { key: [1.05, 1.0, .92], sky: [.58, .56, .52] },
  cast: { sus: ['s2 h:bob/blond t:suit/char/white l:char lash g:black lan:red/HSBC', .85, -.75, -30, { base: 'sit', seat: .5, to: 'santa', arm: 'type' }], santa: ['s1 h:none hat:santa/red t:santa/red l:red f:black bigbeard:white mo:white w:1.45 b:1.1 g:gold', -.75, .35, 50, { base: 'sit', seat: .4, to: 'sus' }] },
  set(s) {
    s.add(PR.room(7.6, 6, 4.0, { f: '#9a9286', w1: '#d8cfc0', skirt: '#a89c88' }), PR.table(1.7, .85, .74, '#c8b89a', { x: .45, z: .0, ry: -.35 }), PR.swivel(.95, -.95, { c: '#5a5248', ry: -.5 }), PR.chair(-.85, .28, { c: '#8a7a66', h: .36, ry: .9 }), sign('HSBC', 1.5, .46, { bg: '#ffffff', c: '#db0011', d: .03 }, .1, 3.35, -2.9), PR.win(-2.3, 1.5, -2.92, 0, { w: 1.2, h: 1.3, sky: ['#b8c2cc', '#e4e8ec'] }), PR.plant(2.7, -2.2, { h: 1.1, dead: 1 }), PR.pic((g, w, h) => { g.fillStyle = '#cfc6b4'; g.fillRect(0, 0, w, h); block(g, 'YOUR\nMONEY\nIS SAFE', w * .1, h * .12, w * .8, h * .76, { font: 'InterB', c: '#5a5248' }); }, .9, 1.1, 1.75, 2.9, -2.9), PR.monitor((g, w, h) => { g.fillStyle = '#e8ecf0'; g.fillRect(0, 0, w, h); }, .62, .74, -.28, 2.5, { w: .52, h: .34 }), PR.mug(.0, .74, .12, { c: '#ffffff' }), PR.tubeL(0, 3.9, -.4, 1.6)); s.add(G(S(.38, '#7a4a2a', 0, .32, 0, 2).sc(1, 1.05, .9), C(.09, .18, .2, '#7a4a2a', 0, .66, 0, 10)).at(-1.75, 0, .25));
    const names = ['Santa Claus', 'Father Christmas', 'Saint Nicholas', 'Kris Kringle']; const form = s.prop('fo', G(B(1.3, 1.7, .02, '#fffdf7', 0, -.85, 0), PR.monitor((g, w, h, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'NEW ACCOUNT', w * .06, h * .03, w * .88, h * .09, { font: 'InterX', c: '#db0011' }); const at_ = [s.wt(3, 'Santa'), s.wt(5, 'Father'), s.wt(5, 'Saint'), s.wt(5, 'Kris')]; names.forEach((n, i) => { if (t > at_[i]) block(g, n, w * .08, h * (.17 + i * .1), w * .84, h * .075, { font: 'Pacifico', c: '#24346b', al: 'left' }); }); if (t > s.wt(6, 'four') - .1) { block(g, '4 ALIASES', w * .08, h * .62, w * .84, h * .14, { font: 'InterX', c: '#db0011' }); g.strokeStyle = '#db0011'; g.lineWidth = h * .012; g.strokeRect(w * .05, h * .6, w * .9, h * .18); } }, 0, -.8, .012, 0, { w: 1.2, h: 1.58, stand: 0, res: 560 }))); form.at(14, 1.35, 0); s.add(PR.floor(5, 4, '#a89c88').at(14, 0, 0), PR.wall(5, 6, '#8a7f6e', 14, -1), form);
    // the button
    const bt = s.prop('bt', G(R(1.5, .5, .9, '#c8b89a', 0, .72, 0, .03), R(.34, .06, .34, '#ffd23f', 0, .63, .1, .02), C(.11, .11, .08, '#ff2a2a!', 0, .55, .1, 16))); bt.at(24, .75, 0); const hd = G(R(.16, .07, .2, '#e9b896', 0, 0, 0, .03), ...N(4, i => R(.034, .035, .13, '#e9b896', -.055 + i * .037, .04, -.13, .015)), R(.15, .12, .5, '#2f323c', 0, -.02, .36, .04)); s.add(PR.floor(5, 4, '#7a7060').at(24, 0, 0), PR.wall(5, 5, '#6a6152', 24, -1.2), bt, hd); s.prop('bz', G(B(.9, .8, .6, '#000000@0'))).at(24, .95, .25); s.p.bz.visible = false;
    // the night job
    s.add(PR.floor(9, 8, '#dfe8f6').at(36, 0, 0), house(36, -1.8, { w: 3.0, h: 2.2, c: '#5a6aa0', roof: '#e8eef8', door: '#c8202f' }), R(.6, 1.1, .55, '#8a4a3a', 36.7, 2.9, -1.8, .02), S(.6, '#fff6d0!', 38.0, 4.6, -5, 2), PR.wall(12, 9, '#141a3e', 36, -5.4), PR.tree(33.8, -1, { k: 1, c: '#2f5a4a' }), PR.tree(38.3, -.8, { k: 1, c: '#2f5a4a', h: 1.8 })); const lg = G(C(.13, .13, .5, '#c8202f', -.14, 0, 0, 10), C(.13, .13, .5, '#c8202f', .14, 0, 0, 10), R(.2, .13, .3, '#1b1626', -.14, .5, .04, .05), R(.2, .13, .3, '#1b1626', .14, .5, .04, .05)); lg.at(36.7, 3.9, -1.8); s.add(lg);
    const pony = s.prop('po', G(B(1.0, 1.2, .02, '#fffdf7', 0, -.6, 0), texq(.94, 1.12, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'Dear Santa', W * .06, H * .04, W * .8, H * .14, { font: 'Pacifico', c: '#c8202f', al: 'left' }); block(g, 'I want a PONY', W * .06, H * .22, W * .88, H * .16, { font: 'Pacifico', c: '#24346b', al: 'left' }); g.strokeStyle = '#8a5a34'; g.lineWidth = W * .025; g.lineCap = 'round'; g.beginPath(); g.ellipse(W * .48, H * .62, W * .2, H * .09, 0, 0, TAU); g.stroke(); for (const x of [.34, .42, .54, .62]) { g.beginPath(); g.moveTo(W * x, H * .69); g.lineTo(W * x, H * .84); g.stroke(); } g.beginPath(); g.moveTo(W * .65, H * .58); g.lineTo(W * .74, H * .46); g.lineTo(W * .82, H * .5); g.stroke(); block(g, 'Susan, 6   1994', W * .3, H * .87, W * .64, H * .1, { font: 'Pacifico', c: '#24346b', al: 'left' }); }, 0, 0, .012, 0, { res: 900 }))); pony.at(48, 1.35, 0); s.add(PR.floor(5, 4, '#c8202f').at(48, 0, 0), PR.wall(5, 5, '#c8202f', 48, -1), pony); const dc = s.prop('dc', G(R(.34, .22, .012, '#db0011', 0, -.11, 0, .02), sign('HSBC', .2, .06, { bg: '#db0011', c: '#fff', d: .002 }, -.04, .05, .009), B(.05, .04, .003, '#ffd23f', -.11, -.05, .008), sign('S CLAUS', .2, .045, { bg: '#db0011', c: '#fff', font: 'Mono', d: .002 }, -.04, -.075, .009)), [0, .08, .08, 0, 0, 0, 1]); dc.at(0, -9, 0);
    s.cams.wide = { eye: [.1, 1.75, 5.2], look: [.05, 1.4, -.4], fov: 42 }; s.cam('nt', [36, 2.6, 6.6], [36.1, 2.6, -1.5], 44);
    return (t, c) => { const u = s.u[10]; const k = cl((t - u.s) / (u.e - u.s)); hd.position.set(24.02, .98 + .14 * k, 1.5 - .5 * k); hd.rotation.x = .25; lg.rotation.z = .1 * sin(t * 9); lg.position.y = 3.95 + .08 * sin(t * 7); };
  },
  shots: `
1 wide push | santa:smile+rest, sus:flat+type | #door ; #sleigh:.6
.@account cu santa | santa:happy+wave | #ding
2 cu sus crash | sus:flat+type | #type
3 cu santa crash | santa:proud+hips | #sleigh
.@Claus ins fo p0 d.78 crash | - | #scrib
4 cu sus | sus:sus+type | #tick
5 cu santa crash | santa:think+count | #count
.@Nicholas ins fo p0 d.78 | - | #scrib ; #scrib@Kris
6 ins fo p-4 d.62 crash | - | #stamp ; #sting
7 cu sus push | sus:sus+steeple | #clock
8 cu santa crash | santa:smile+rest | #tick
.@houses cam nt push | - | #wind ; #squeak
9 cu sus crash | sus:nerv+type | #heart
10 cu santa crash | santa:flat+shrug | #thud
11 ins bz p4 d.95 push | - | #heart ; #riser
.@button ins bz p4 d.72 crash | - | #clock ; #sting
12 cu santa push | santa:smile+point>sus | #sleigh
.@pony ins po p0 d.8 crash | - | #spark
13 cu sus crash | sus:shock+gasp | #heart
.@form cu sus | sus:cry+look>down | #tick
14 cu sus crash | sus:love+hold=dc+show | #fanfare
.@debit two sus,santa crash | santa:star+thumbs, sus:happy+show | #cash
`,
};
D3[308] = {
  mood: 'day', title: "YOUR INTERVIEWER'S\n*IN CHURCH*", ho: { size: 108 }, end: { mode: 'hire', who: 'you,nan', arm: ['headhold', 'hips'] }, stk: { per: .8 }, music: 'show*.8', look: { key: [1.2, 1.12, .96], sky: [.6, .64, .7], exp: 1.05 },
  cast: { you: ['s2 h:curtain/brown t:sweater/red l:navy', -.12, -.05, 4, { to: 'cam' }], int: ['s2 h:slick/black t:suit/char/white/royal l:char lan:navy/MORGAN_STANLEY', .72, -.05, -8, { to: 'you' }], nan: ['s1 h:bun/white t:dress/teal lash wr g:gold hat:bowler/teal b:.94 w:1.1', -.95, -.05, 14, { to: 'cam' }], vic: ['s1 h:bald/white t:robe/white f:black g:gold wr scarf:green', 20, -.65, 0, { to: 'cam' }] },
  set(s) {
    const cs = ['#8fe0d0', '#ffd86a', '#ff9a6a', '#7ab8ff', '#ffffff', '#b6e07a']; s.add(PR.floor(10, 11, '#c8b090'), PR.wall(10, 6.6, '#f4ead4', 0, -4.6), ...[-2.5, 0, 2.5].map((x, i) => glass(1.2, 2.5, x, 3.1, -4.5, cs)), ...[-1, 1].map(q => B(.22, 6.6, .3, '#a5714a', q * 1.25, 0, -4.4)), ...N(4, i => pew(0, -.6 - i * 1.05, 4.2, '#a5714a')), ...N(7, i => G(C(0, .22, .5, '#2f7d3e', 0, 0, 0, 7), S(.05, '#c8202f', .06, .16, .16, 1), S(.05, '#c8202f', -.06, .1, .18, 1)).at(-3.6 + i * 1.2, 1.55, -4.35))); const con = N(8, i => s.extra(['s1 h:crop/grey t:suit/navy', 's2 h:bob/blond t:sweater/pink', 's4 h:side/black t:sweater/forest', 's6 h:bun/black t:dress/gold', 's3 h:curly/chest t:sweater/royal', 's1 h:bun/white t:sweater/red', 's2 h:side/ginger t:suit/tan', 's5 h:long/black t:sweater/lilac'][i], -1.65 + (i % 4) * 1.1, -1.1 - Math.floor(i / 4) * 1.05, 0, { act: 'idle', sc: .94 }));
    const hy = s.prop('hy', G(R(.74, .46, .05, '#24346b', 0, -.23, 0, .02), sign('HYMNS', .5, .16, { bg: '#24346b', c: '#ffd23f', font: 'Serif', d: .004 }, 0, .04, .03))); hy.at(.3, -9, .42); s.add(hy);
    s.add(PR.floor(8, 7, '#c8b090').at(20, 0, 0), PR.wall(8, 7, '#e8dcc0', 20, -3), glass(1.7, 3.2, 20, 3.4, -2.9, cs), G(R(1.2, 1.0, .5, '#f4f1ec', 0, 0, 0, .05), R(1.3, .07, .62, '#c8a24a', 0, .98, 0, .02), B(.09, .5, .02, '#c8a24a', 0, .32, .26), B(.3, .09, .02, '#c8a24a', 0, .56, .26)).at(20, 0, -.05), ...[-1, 1].map(q => PR.xmas(20 + q * 1.9, -1.7, { h: 2.3, seed: 4 + q })));
    // nan's old job
    s.add(PR.floor(14, 12, '#7cbc5a').at(40, 0, 0), hill(37, -6, 4, '#6aa84a'), hill(43.5, -6.5, 5, '#5f9a44'), PR.cloud(38.5, 4.6, -8, 1.1), PR.cloud(42, 5.2, -9, .9), G(B(2.4, 1.8, 1.8, '#c8503a'), poly([[-1.4, 0], [1.4, 0], [0, 1.1]], 2.0, '#5a4a4a', 0, 1.8, 0), B(.9, 1.3, .05, '#f4f1ec', 0, 0, .91)).at(42.6, 0, -4), ...N(7, i => G(B(.09, .8, .09, '#c8a57a', 38 + i * .75, 0, -1.8), B(.76, .08, .05, '#c8a57a', 38.4 + i * .75, .5, -1.8)))); const sh = s.prop('shp', PR.sheep ? PR.sheep() : G(), [0, -.12, .12, 0, 0, 0, 1]); sh.at(40, -9, 0); s.add(sh); s.mark('farm', 40, .1, 0); s.mark('shake', -.08, .3, 80); s.mark('kn', .82, .3, -75); s.mark('yy', -1.35, -.05, 25);
    s.cams.wide = { eye: [.05, 1.8, 5.0], look: [-.05, 1.5, -.6], fov: 44 }; s.cam('pul', [20, 1.75, 4.6], [20, 1.65, -.6], 42); s.cam('fm', [40, 1.6, 4.4], [40.1, 1.35, 0], 44); s.cam('low', [.35, .9, 3.1], [.32, 1.0, .2], 46);
    return (t, c) => { hy.position.y = c.on('book') && !c.on('nobook') ? 1.1 : -9; };
  },
  shots: `
1 wide push | you:smile+rest, nan:proud+rest, int:rest+look>cam | #church:.6 ; #bell:.5
.@guy cu int crash | int:smug+rest | #ding
.@rejected cu you crash | you:shock+gasp2 | tag:you~REJECTED ; #sting
.@Tuesday cu int | int:flat+rest | pop:TUESDAY~yellow~380~260 ; #thud
2 cu int crash | int:shock+look>you | #boing
.@You've cu you crash | you:nerv+look>int | #boing
.@sharing two you,int crash | you:nerv+read, int:nerv+read | !book ; #paper ; #squeak
3 cam pul push | vic:smile+bothup | #church:.7
4 cu you crash | you:star+cheer | !nobook ; #fanfare ; flash:white
5 cu vic crash | vic:sus+present | #scratch
.@sign two you,int | you:cringe+droop, int:sus | #wah
6 two you,int push | you:nerv+give+turn>int, int:flat+give+turn>you | #clock
.@longest two you,int d.8 | you:sweat, int:sweat | pop:1:47~yellow~330~260 ; #tick
7 cu you | you:nerv+give | #heart
8 cu int crash | int:smug+give | #stamp
9 cu nan crash | nan:angry+point>int | #sting
.@didn't cu int crash | int:scared+surrender | #gasp
10 two nan,int crash | nan:at>shake+smile+give, int:at>kn+smile+give, you:at>yy+shock | #tick
.@farmer cam fm crash | nan:at>farm+proud+hold=shp | #baa ; #moan
.@He's cam low crash shake | nan:at>shake+drop+evil+give, int:kneel+cry+give, you:laugh | #crack ; #crash
11 cu int push | int:kneel+cry+give | #squeak
.@opened cu nan crash | nan:proud+dust, int:stand+cry+thumbs | #fanfare
`,
};
D3[309] = {
  mood: 'office', title: 'YOU CAME AS\n*THE TREE*', ho: { size: 124 }, end: { mode: 'market', who: 'tr,boss', arm: ['shrug', 'thumbs2'] }, stk: { per: .8 }, music: 'heist*.8',
  cast: { tr: ['s2 h:side/chest t:sweater/forest l:forest f:brown nomark', -1.45, -1.05, 18, { to: 'cam' }], boss: ['s1 h:side/grey t:suit/navy/white/red l:navy f:black lan:royal/GOLDMAN_SACHS', .15, -.75, -10, { base: 'sit', seat: .5, to: 'cl', arm: 'desk' }], cl: ['s2 h:slick/blond t:suit/grey/white/sky l:grey g:black', 1.3, .2, -70, { base: 'sit', seat: .5, to: 'boss', arm: 'desk' }], mate: ['s4 h:crop/black t:shirt/sky l:navy', 20.6, .1, -30, { to: 'tr' }] },
  set(s) {
    // the costume: skirts of branches on the body, the tip on the head
    const P = s.P.tr; const sk = G(C(.3, .62, .5, '#2f7d3e', 0, -.02, 0, 9), C(.42, .74, .46, '#267036', 0, -.36, 0, 9), ...N(16, i => { const a = i * 1.7, k = (i % 4) / 4; return S(.05, ['#ff4a3a!', '#ffd23f!', '#5fa8ff!', '#ff8fc0!'][i % 4], cos(a) * (.42 + k * .26), .3 - k * .62, sin(a) * (.42 + k * .26), 1); })); P.torso.add(sk.at(0, .06, 0)); P.head.add(G(C(0, .36, .5, '#2f7d3e', 0, .16, 0, 9), C(.1, .33, .3, '#389048', 0, .1, 0, 9), S(.1, '#ffd23f!', 0, .7, 0, 0), ...N(5, i => S(.04, ['#ff4a3a!', '#5fa8ff!', '#ffd23f!'][i % 3], cos(i * 1.3) * .28, .24 + (i % 2) * .1, sin(i * 1.3) * .28, 1))));
    s.add(PR.room(7.4, 6.2, 4.2, { f: '#7a8296', w1: '#dfe4ee', skirt: '#aab2c4' }), PR.win(-1.2, 1.2, -3.02, 0, { w: 2.0, h: 1.9, city: 1 }), PR.win(1.4, 1.2, -3.02, 0, { w: 2.0, h: 1.9, city: 1 }), sign('GOLDMAN SACHS', 1.9, .46, { bg: '#7399c6', c: '#ffffff', font: 'Serif' }, .1, 3.75, -3.0), PR.table(2.0, 1.15, .74, '#5a4032', { x: .35, z: .15 }), PR.swivel(.15, -.85), PR.swivel(1.42, .2, { ry: -1.2 }), PR.cup(-.1, .74, .3), PR.cup(.85, .74, .35, { band: '#24346b' }), R(.9, .16, .9, '#8a5a34', -1.45, 0, -1.05, .04), ...N(3, i => PR.gift(-2.05 + i * .5, 0, -.45 + (i % 2) * .1, { w: .3, h: .24, d: .26, c: ['#c8202f', '#2f5bff', '#ffb02f'][i], r: '#fff' })));
    s.add(PR.room(7, 6, 4.2, { f: '#8a92a6', w1: '#c8d0e0', skirt: '#9aa4b8' }).at(20, 0, 0), PR.desk(21.4, -1.2, { w: 1.4 }), PR.monitor((g, w, h) => { g.fillStyle = '#0e1330'; g.fillRect(0, 0, w, h); }, 21.4, .74, -1.2, 0), PR.desk(18.7, -1.6, { w: 1.4 }), PR.plant(22.8, -2, { h: 1.2 })); const cr = N(5, i => s.extra(['s1 h:side/blond t:suit/navy', 's4 h:bun/black t:shirt/white', 's6 h:crop/black t:suit/char', 's2 h:bob/ginger t:shirt/sky', 's3 h:slick/brown t:suit/grey'][i], 18.4 + i * .85, -1.0 - (i % 2) * .5, 0, { act: 'idle' }));
    // the price
    const pc = s.prop('pc', G(R(1.5, .8, .06, '#1b2a4a', 0, -.4, 0, .04), PR.digi(t => t > s.wt(12, 'another') ? '£1.1bn' : '£900m', 1.35, .66, 0, 0, .01, 0, { c: '#ffd23f', bg: '#1b2a4a', font: 'InterX' }))); pc.at(34, 1.45, 0); s.add(PR.floor(5, 4, '#7399c6').at(34, 0, 0), PR.wall(5, 5, '#7399c6', 34, -1), pc);
    const can = s.prop('can', G(C(.13, .15, .24, '#4a9ad0', 0, -.12, 0, 12), rod([.1, -.04, 0], [.36, .12, 0], .025, '#4a9ad0'), C(.06, .03, .05, '#4a9ad0', .38, .12, 0, 10), T(.1, .015, '#2f6fa0', -.13, .02, 0, 12)), [0, .02, .06, 0, -1.4, 0]); can.at(0, -9, 0); const dr = N(10, i => { const m = S(.022, '#8fd0ff!', 0, -9, 0, 0); s.add(m); return m; }); const cal = PR.digi(t => t > s.wt(13) - .1 ? 'FEB' : 'DEC', .7, .42, 2.55, 2.55, -2.95, 0, { c: '#c8202f', bg: '#ffffff', font: 'InterX' }); s.add(cal);
    s.mark('off', 20, .15, 5); s.mark('cor', -1.45, -1.05, 18); s.mark('wat', -.5, -.65, -110); s.cams.wide = { eye: [.0, 1.75, 5.2], look: [-.05, 1.45, -.4], fov: 44 }; s.cam('of', [20, 1.75, 5.0], [20.1, 1.45, 0], 42); s.cam('co', [-.7, 1.6, 2.6], [-1.45, 1.3, -1.0], 42);
    return (t, c) => { const w = c.on('wat'); dr.forEach((m, i) => { const q = (t * 1.7 + i / 10) % 1; const h = wpos(s.P.tr.neck); m.position.set(h.x + .25 - .3 * q, w ? h.y + .75 - q * .9 : -9, h.z + .2 + .1 * sin(i)); }); };
  },
  shots: `
1 cam of push | tr:at>off+happy+hips+look>cam, mate:laugh+point>tr | #sleigh ; #fanfare:.6
.@tree cu tr crash | tr:star+bothup | #ding
2 cam of d.9 crash | tr:shock+droop, mate:laugh+point | #scratch
.@mate cu mate crash | mate:laugh+point | #laugh
.@client cu tr crash | tr:scared+headhold | #sting
3 cu tr | tr:nerv+look>left | #tick
.@corner cam co crash | tr:at>cor+neutral+rest, mate:at>50/0 | #squeak ; #boing
.@blink cu tr push | tr:wow+rest | #clock
4 cu cl crash | cl:smile+present | #ding
5 cu boss crash | boss:smug+shrug | #tick
6 wide push | tr:nerv+look>right, boss:focus+deskfold, cl:focus+typefast | #paper
7 cu cl crash | cl:smug+steeple | #slot
.@nine ins pc p0 d1.0 crash | - | #cash
8 cu tr crash shake | tr:cringe+gasp | #shush ; #boing
9 cu boss crash | boss:sus+look>tr | #scratch
.@Sorry cu cl crash | cl:sus+look>tr | #squeak
10 cu tr push | tr:focus+no | #creak ; #tick
.@head cu tr d.85 | tr:sus+no | #creak
11 cu boss push | boss:think+chin | #clock
.@more cu cl crash | cl:sweat+droop | #wah
12 ins pc p0 d.8 crash | - | #count ; #cash ; #fanfare@hundred
13 wide crash | boss:happy+deskfold, cl:flat, tr:tired | #ding
.@every cu tr crash | tr:tired+rest | tag:tr~HEAD OF DEALS ; #tick
.@water cam co crash | boss:at>wat+stand+happy+hold=can+give, tr:closed+up | !wat ; #rain ; #splash
`, foot: undefined,
};
delete D3[309].foot;
D3[310] = {
  mood: 'nightin', title: 'WHY SANTA SKIPS\n*J.P. MORGAN*', ho: { size: 116 }, end: { mode: 'streak', who: 'int,santa', arm: ['fist', 'thumbs2'] }, stk: { to: 10 }, music: 'spy*.85', look: { key: [1.0, .98, 1.02], sky: [.46, .5, .64], exp: 1.1 },
  cast: { santa: ['s1 h:none hat:santa/red t:santa/red l:red f:black bigbeard:white mo:white w:1.4 b:1.08 g:gold', 60, -.1, 10, { base: 'sit', seat: .55, to: 'cam', arm: 'steer', y: .3 }], int: ['s4 h:side/black t:shirt/white/navy l:navy lan:navy/J.P._MORGAN', .1, -.2, 0, { to: 'cam', y: .46 }], md: ['s1 h:side/grey t:suit/char/white/red l:char g:black', 1.15, .55, -30, { to: 'none' }], an: ['s2 h:bob/ginger t:shirt/pink l:navy lash', -1.15, .45, 28, { to: 'none' }] },
  set(s) {
    // the tower
    const WN = 9, HN = 20; const litR = rng('lit'); const cold = N(WN * HN, () => litR()); s.add(PR.wall(30, 20, '#10163a', 40, -9), PR.floor(26, 16, '#dfe8f6').at(40, 0, 0), ...N(6, i => B(2.6, 3.5 + (i * 2.3 % 4), 2, ['#1b2452', '#222c60', '#18204a'][i % 3], 33.5 + i * 2.7, 0, -6.4)), S(.9, '#fff6d0!', 44.4, 11.2, -8.4, 2)); const tw = PR.monitor((g, w, h, t) => { g.fillStyle = '#4a5068'; g.fillRect(0, 0, w, h); const off = t > s.wt(8, 'Click') ? (t - s.wt(8, 'Click')) / 1.5 : 0; for (let r = 0; r < HN; r++) for (let k = 0; k < WN; k++) { const on = r / HN >= off; g.fillStyle = on ? (cold[r * WN + k] > .5 ? '#ffe9a0' : '#fff6d0') : '#141a38'; g.fillRect(w * (.05 + k * .102), h * (.025 + r * .0485), w * .078, h * .033); } }, 40, .4, -2.98, 0, { w: 4.4, h: 11, stand: 0, res: 150 }); s.add(B(4.7, 11.8, 2.4, '#3a4058', 40, 0, -4.25), tw, sign('JPMORGAN CHASE', 3.4, .7, { bg: '#3a4058', c: '#ffffff', font: 'Serif', glow: 1 }, 40, 12.2, -3.0)); const sl = G(R(.95, .3, .42, '#c8202f', 0, .12, 0, .1), rod([-.5, .05, .16], [.6, .05, .16], .03, '#ffd23f'), S(.18, '#c8202f', -.05, .5, 0, 1), S(.12, '#f4d2b8', -.05, .74, 0, 1), C(0, .13, .22, '#c8202f', -.05, .82, 0, 8), S(.12, '#7a4a2a', -.36, .5, 0, 1), ...N(3, i => G(R(.34, .18, .15, '#8a5a34', 0, .2, 0, .05), S(.09, '#8a5a34', .22, .42, 0, 1), rod([.2, .48, 0], [.12, .64, .05], .012, '#5a3a24'), rod([.24, .48, 0], [.32, .64, -.05], .012, '#5a3a24')).at(.95 + i * .48, .06, 0))); s.add(sl); const sn = snowf(s, 120, 12, 11, 6, 40, 1);
    // santa's seat
    s.add(PR.wall(12, 9, '#141c4a', 60, -4.5), ...N(26, i => S(.03, '#ffffff!', 55.5 + (i * 1.73 % 9), 1 + (i * 2.31 % 5), -4.3, 0)), G(R(1.9, .75, 1.0, '#c8202f', 0, 0, 0, .16), R(1.5, .9, .2, '#a5182a', 0, .55, -.42, .1), R(2.0, .1, 1.1, '#ffd23f', 0, .68, 0, .04), ...[-1, 1].map(q => rod([-1.1, .02, q * .4], [1.3, .02, q * .4], .035, '#ffd23f'))).at(60, .0, .05), S(.4, '#7a4a2a', 60.75, 1.0, -.1, 2));
    // inside, and the same floor with the lights off
    const fl = (x, on) => { const w1 = on ? '#e4e0d4' : '#1b2350', f = on ? '#8a8f9c' : '#141a3c', d = on ? '#c8a57a' : '#2a3060'; return [PR.room(8, 6.4, 3.6, { f, w1, skirt: on ? '#b8b2a4' : '#10163a' }).at(x, 0, 0), PR.win(x - 1.7, 1.2, -3.12, 0, { w: 2.0, h: 1.5, night: 1, city: 1 }), PR.win(x + 1.5, 1.2, -3.12, 0, { w: 2.0, h: 1.5, night: 1, city: 1 }), ...N(4, i => G(PR.desk(x - 2.6 + (i % 2) * 5.2, -.6 - Math.floor(i / 2) * 1.4, { w: 1.4, c: d }), PR.monitor((g, w, h) => { g.fillStyle = on ? '#2a5ad0' : '#0a0e24'; g.fillRect(0, 0, w, h); }, x - 2.6 + (i % 2) * 5.2, .74, -.65 - Math.floor(i / 2) * 1.4, .1, { w: .55, h: .34 }))), on && PR.tubeL(x - 1, 3.45, -.3, 1.6), on && PR.tubeL(x + 1.2, 3.45, -.3, 1.6)]; }; s.add(fl(0, 1), fl(80, 0), PR.chair(.1, -.2, { h: .46 })); ['s2 h:side/blond t:shirt/sky', 's6 h:bun/black t:shirt/white', 's5 h:crop/black t:sweater/grey', 's1 h:bob/chest t:shirt/mint'].forEach((q, i) => s.extra(q, -2.1 + i * 1.35, -1.55 - (i % 2) * .5, 0, { act: 'still' })); const zs = N(6, i => { const m = texq(.34, .34, (g, W, H) => { g.clearRect(0, 0, W, H); block(g, 'Z', 0, 0, W, H, { font: 'Lilita', c: '#cfe0ff' }); }, 0, -9, 0, 0, { cut: true, glow: 1 }); s.add(m); return m; });
    const ph = s.prop('ph', G(R(.44, .1, .3, '#1b1626', 0, 0, 0, .03), R(.4, .08, .1, '#2a2d36', 0, .11, -.06, .03), B(.12, .02, .1, '#ff3a2a!', .1, .1, .07))); ph.at(100, .8, 0); s.add(PR.floor(4, 3, '#8a8f9c').at(100, 0, 0), PR.wall(4, 4, '#e4e0d4', 100, -1), PR.table(1.4, .8, .8, '#c8a57a', { x: 100, z: 0 }), ph); const ck = s.prop('ck', G(R(1.3, .6, .1, '#1b1626', 0, -.3, -.05, .05), PR.digi(t => { const a = s.wt(7), b = s.wt(8, 'Click'); const v = t < a ? 0 : Math.min(600, 540 + 60 * (t - a) / (b - a)); return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(Math.floor(v % 60)).padStart(2, '0')}`; }, 1.2, .5, 0, 0, .01, 0, { c: '#ffd23f' }))); ck.at(100, 2.1, -.85); s.add(ck);
    // the morning
    const pil = x => G(R(.6, .2, .4, '#ffffff', 0, 0, 0, .09), B(.09, .205, .41, '#c8202f', 0, 0, 0), ...[-1, 1].map(q => T(.07, .02, '#c8202f', q * .06, .24, 0, 10))).at(x, .74, 0); s.add(PR.room(8, 6, 3.6, { f: '#a8b0c0', w1: '#ffe9c8', skirt: '#d8c8a8' }).at(120, 0, 0), PR.win(120, 1.3, -2.92, 0, { w: 3.4, h: 1.6, sky: ['#ffd0a0', '#fff2d8'] }), ...N(6, i => { const x = 118.5 + (i % 3) * 1.5, z = i < 3 ? .5 : -1.0; return G(PR.desk(x, z, { w: 1.2, d: .6, c: '#c8a57a' }), pil(x).at(x, .74, z)); })); s.prop('pil', G(B(.8, .5, .5, '#000000@0'))).at(120, .9, .5); s.p.pil.visible = false;
    s.mark('sl1', 80, .35, 0, 0); s.mark('sl2', 78.9, .3, 20, 0); s.mark('sl3', 81.1, .25, -20, 0); s.cam('tw', [40, 3.2, 18.5], [40, 9.1, -3], 46); s.cam('tw2', [40, 5.5, 11.5], [40, 7.6, -3], 46); s.cams.wide = { eye: [.0, 1.85, 5.2], look: [0, 1.6, -.5], fov: 44 }; s.cam('dk', [80, 1.25, 4.4], [80, .95, 0], 44); s.cam('mo', [120, 2.0, 4.8], [120, 1.05, -.2], 42);
    return (t, c) => { sn(t); const a = t * .9; sl.position.set(40 + cos(a) * 3.3, 6.4 + .5 * sin(t * 1.7), -.4 + sin(a) * 2.2 + 1.2); sl.rotation.y = -a - PI / 2; ph.rotation.z = c.on('ring') ? .06 * sin(t * 55) : 0; zs.forEach((m, i) => { const q = (t * .45 + i / 6) % 1; m.position.set(78.7 + (i % 3) * 1.2 + q * .3, c.on('dark') ? 1.3 + q * 1.3 : -9, .6); m.scale.setScalar(.4 + q * .8); }); };
  },
  shots: `
1 cam tw push | santa:smile+steer | #sleigh ; #wind:.4
.@nobody wide crash | int:at>.1/-.2/0/0+tired+typefast, md:tired+phone2, an:tired+phone2 | #type
.@present cu an crash | an:sad+droop | pop:SINCE 2004~yellow~360~250 ; #wah
2 cu santa crash | santa:sweat+steer | #whoosh
.@three cam tw2 push | - | #sleigh ; #clock
.@Every cam tw2 d.8 | - | #tick
3 cu santa crash | santa:sus+shrug | #boing
4 wide push | int:think+chin, md:tired+phone2 | #beep
.@nobody cu int crash | int:star+pointup | #ding
5 wide crash | int:at>.1/-.2/0/.46+focus+bothup | #slideup
6 cu int crash | int:rage+stop2, md:shock+rest, an:shock+rest | #thud ; #scratch
7 ins ck p0 d.95 crash | - | #clock
.@phone's ins ph p14 d1.1 crash shake | - | !ring ; #ring
.@managing cu md push | md:cringe+hush, an:nerv | #squeak ; #riser
8 ins ck p0 d.72 crash | - | #tick
.@Click cam tw2 crash | - | #click ; #thud ; #lift
.@first cam dk push | int:at>sl1+sit=.02+sleep+droop+tilt, md:at>sl3+sit=.02+sleep+droop, an:at>sl2+sit=.02+sleep+droop | !dark ; #snore ; #heart
9 cam mo push | int:at>.1/-.2/0/.46+happy+rest+up | #sleigh ; #spark
.@pillow ins pil p10 d1.0 crash | - | #boing ; #fanfare
`.replace('md:cringe+hush', 'md:cringe+gasp2').replace('pop:SINCE 2004', 'pop:LAST: 2004'),
};
D3[311] = {
  mood: 'pastel', title: "SANTA'S GROTTO\n*IS A HIREVUE*", ho: { size: 116 }, end: { mode: 'hire', who: 'bro,big', arm: ['stop', 'clap'] }, stk: { per: .8 }, music: 'xmas*.85', foot: false,
  cast: { bro: ['s2 h:side/blond t:suit/navy/white/red l:navy b:.7 big:1.2', .1, .45, 0, { to: 'wc', arm: 'rest' }], big: ['s2 h:long/blond t:puffer/teal l:navy lash', -1.3, .05, 40, { to: 'bro' }], k1: ['s4 h:pigtails/black t:sweater/yellow l:pink b:.68 big:1.18 lash', 19.3, .4, 15, { to: 'cam' }], k2: ['s1 h:crop/ginger t:sweater/green l:navy b:.68 big:1.18', 20.1, .35, 0, { to: 'cam' }], k3: ['s6 h:afro/black t:sweater/red l:navy b:.68 big:1.18', 20.9, .4, -12, { to: 'cam' }] },
  set(s) {
    const cane = (x, z, h = 1.9) => G(...N(9, i => C(.07, .07, h / 9, i % 2 ? '#ffffff' : '#e0383e', x, i * h / 9, z, 10)), ...N(6, i => { const a = PI * i / 5; return S(.08, i % 2 ? '#ffffff' : '#e0383e', x + .2 - .2 * cos(a), h + .2 * sin(a), z, 1); })); s.add(PR.floor(9, 8, '#f4e4ea'), PR.wall(9, 6, '#f0a8b8', 0, -2.6), PR.curtain(5.4, 3.3, '#c8202f', 0, 0, -2.35, { n: 14 }), sign("SANTA'S GROTTO", 2.7, .55, { bg: '#1f6b3c', c: '#ffd23f', font: 'Lilita' }, 0, 3.7, -2.2), cane(-1.95, -.9), cane(1.75, -.9), R(1.5, .22, 1.3, '#ffffff', .1, 0, -1.45, .05), PR.armchair(.1, -1.65, { c: '#c8202f', y: .2 }), ...N(5, i => PR.gift(1.95 + (i % 2) * .4 - (i > 2 ? 4.4 : 0), 0, -.2 - i * .3, { w: .4, h: .34, d: .36, c: ['#2f9d55', '#ffb02f', '#c8202f', '#2f5bff', '#ff8fc0'][i], r: '#fff' })), PR.xmas(-3.1, -1.6, { h: 2.6, seed: 41 }), PR.xmas(3.1, -1.6, { h: 2.6, seed: 42 }));
    // the webcam
    const wb = G(C(.025, .025, .62, '#3a3d48', 0, -.72, 0, 8), S(.23, '#2a2d36', 0, 0, 0, 2), C(.13, .13, .08, '#0a0a12', 0, 0, 0, 16).rx(PI / 2).at(0, .02, .17), C(.07, .07, .02, '#5fb0ff!', 0, 0, 0, 14).rx(PI / 2).at(0, .02, .25), S(.026, '#ff2a2a!', .13, .13, .17, 0)); const bd = G(R(.36, .26, .13, '#ffffff', 0, -.42, .1, .06), ...N(3, i => S(.1, '#ffffff', -.12 + i * .12, -.2, .15, 1)), S(.06, '#fff', -.09, -.11, .22, 1).sc(1.4, .7, .7), S(.06, '#fff', .09, -.11, .22, 1).sc(1.4, .7, .7)); const ht = G(C(.26, .26, .09, '#ffffff', 0, .13, 0, 12), C(.03, .23, .34, '#e0383e', 0, .2, 0, 9), S(.07, '#ffffff', 0, .56, 0, 1)); wb.add(bd, ht); const wc = s.prop('wc', wb); wc.at(.1, 1.62, -1.35); wc.scale.setScalar(1.15); s.add(wc); const tr_ = N(8, i => { const m = S(.022, '#7fd0ff!', 0, -9, 0, 0); s.add(m); return m; }); const tm = PR.digi(t => { const a = s.wt(4), b = s.wt(9, 'Thirty'); const v = t < a ? 30 : Math.max(0, 30 - 30 * (t - a) / (b - a)); return '0:' + String(Math.ceil(v)).padStart(2, '0'); }, .8, .36, 1.05, 2.45, -2.1, 0, { c: '#ff4b3a' }); s.add(tm);
    // the queue
    s.add(PR.floor(8, 6, '#e8d8f0').at(20, 0, 0), PR.wall(8, 6, '#b8a0e0', 20, -2.2), sign('QUEUE HERE', 1.8, .4, { bg: '#ffffff', c: '#c8202f', font: 'Lilita' }, 20, 3.1, -2.1), PR.rope([[18.5, -.2], [20, -.2], [21.5, -.2]]));
    // the evidence
    const ham = (sc = 1) => { const g = G(S(.2, '#e0a060', 0, .17, 0, 2).sc(1.1, .9, 1.2), S(.14, '#e8b478', 0, .3, .16, 2), ...[-1, 1].map(q => S(.045, '#ffb8c0', q * .09, .42, .13, 1)), ...[-1, 1].map(q => S(.022, '#1b1626', q * .055, .32, .285, 1)), S(.02, '#ff8fa8', 0, .275, .3, 0), ...[-1, 1].map(q => S(.03, '#ffd0b0', q * .08, .12, .22, 0))); g.scale.setScalar(sc); return g; }; const hm = s.prop('hm', ham(1.7)); hm.at(34, .52, .1); s.add(PR.floor(5, 4, '#c8e8d0').at(34, 0, 0), PR.wall(5, 5, '#7cc4a4', 34, -1.1), PR.table(1.9, .9, .5, '#ffffff', { x: 34, z: 0 }), ...N(9, i => rod([33.15 + i * .21, .5, -.36], [33.15 + i * .21, 1.55, -.36], .012, '#c9ccd4')), B(1.75, .03, .03, '#c9ccd4', 34, 1.55, -.36), T(.3, .03, '#ff8fc0', 34.62, .86, -.1, 18)); const ch = s.prop('ch', G(B(1.5, 1.1, .03, '#ffffff', 0, -.55, -.02), texq(1.4, 1.0, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); block(g, 'FED AT 6:00', W * .05, H * .04, W * .9, H * .2, { font: 'InterX', c: '#1b1626' }); for (let i = 0; i < 28; i++) { const x = W * (.07 + (i % 7) * .127), y = H * (.32 + Math.floor(i / 7) * .16); g.strokeStyle = '#c9ccd4'; g.lineWidth = H * .008; g.strokeRect(x, y, W * .105, H * .13); block(g, '✓', x, y, W * .105, H * .13, { font: 'DejaVu Sans', c: '#1f9d55' }); } }, 0, 0, 0, 0))); ch.at(34, 2.5, -.95); s.add(ch);
    const rb = s.prop('rb', G(S(.24, '#ffffff', 0, .22, 0, 2).sc(1, .95, 1.15), S(.17, '#ffffff', 0, .5, .14, 2), ...[-1, 1].map(q => G(C(.045, .055, .36, '#ffffff', 0, 0, 0, 8), C(.022, .03, .3, '#ffc0d0', 0, .03, .035, 6)).at(q * .075, .6, .1).rz(q * -.12)), ...[-1, 1].map(q => S(.026, '#1b1626', q * .07, .53, .285, 1)), S(.022, '#ff8fa8', 0, .47, .31, 0), R(.05, .06, .02, '#ffffff', 0, .39, .3, .005), S(.09, '#fff', 0, .2, -.28, 1)), [0, -.2, .16, 0, 0, 0, 1]); rb.at(0, -9, 0);
    s.cams.wide = { eye: [.1, 1.7, 5.4], look: [.08, 1.45, -.8], fov: 44 }; s.cam('qu', [20.1, 1.35, 4.2], [20.1, 1.15, 0], 42); s.cam('wcm', [.1, 1.62, 1.2], [.1, 1.62, -1.35], 36); s.cam('hc', [34, 1.6, 4.4], [34, 1.35, -.2], 40);
    return (t, c) => { const w = c.on('cry'); const sp = s.speaker(t); wc.rotation.z = sp && sp.who === 'web' ? .06 * sin(t * 9) : .02 * sin(t); wc.rotation.x = .12 + (sp && sp.who === 'web' ? .05 * sin(t * 13) : 0); bd.scale.y = w ? 1.25 : 1; tr_.forEach((m, i) => { const q = (t * 1.2 + i / 8) % 1; m.position.set(.1 + (i % 2 ? .1 : -.1), w ? 1.62 - q * .8 : -9, -1.02); }); hm.position.y = .5 + .05 * abs(sin(t * 6)); };
  },
  shots: `
1 wide push | bro:happy+wave, big:smile+rest | #sleigh
.@There's cu bro crash | bro:sus+rest | #scratch
.@webcam cam wcm crash | - | #sting
.@beard cam wcm d.85 | - | #boing
2 cam wcm push | - | #beep
.@thirty wide | bro:focus+rest, big:shock | #clock
3 cam qu crash | k1:cry+rub, k2:cry+headhold, k3:cry+droop | #wah ; #sad
.@Not cu bro crash | bro:smug+tie | #ding
.@practising cu bro | bro:mogsmirk+fist | #spark
4 cu bro crash | bro:focus+present | #type
.@hamster ins hm p6 d1.0 crash | - | #squeak
5 cu bro crash | bro:focus+count | #count
.@fed ins ch p0 d.95 crash | - | #right ; #right@every
6 cu bro push | bro:proud+chin | #clock
.@alive cam hc crash | - | pop:ALIVE~green~360~220 ; #fanfare
7 cu bro | bro:smug+cross | list:Situation~Action~Result~Rodent ; #pop ; #pop@Action ; #pop@Result ; #badum@Rodent
8 cu bro crash | bro:happy+present | #ding
.@dog cu bro push | bro:love+heart | #bark
9 wide crash | bro:proud+hips, big:shock+gasp2 | #bell
.@beard's cam wcm crash | - | !cry ; #splash
.@crying cam wcm d.8 shake | - | #wah
10 cam wcm push | - | #sleigh ; #fanfare
11 cu bro crash | bro:shock+hold=rb+show | #boing
`.replace(' ; #sad', ''),
};
D3[312] = {
  mood: 'gold', title: 'THE GUY NEXT TO\n*YOU IN CHURCH*', ho: { size: 112 }, end: { mode: 'prob', who: 'tr,vic', arm: ['headhold', 'present'] }, music: 'waltz*.8', look: { key: [1.35, 1.08, .74], sky: [.5, .42, .42], exp: 1.08, bloom: .6 },
  cast: { tr: ['s4 h:side/black t:shirt/white/navy l:char firm:JANE_STREET g:black', .3, .05, -6, { to: 'vic' }], you: ['s2 h:bob/chest t:turtle/wine l:navy lash ear:gold', -.62, .0, 14, { to: 'tr' }], vic: ['s1 h:bald/white t:robe/cream f:black g:gold wr scarf:red', 1.4, .5, -55, { to: 'tr' }], pas: ['s1 h:long/black t:robe/black f:black mo:black', 40, -.1, 0, { to: 'cam' }] },
  set(s) {
    const cs = ['#ff7a3a', '#ffd23f', '#c83a5a', '#7a3ac8', '#ff9ac0', '#3a6ac8']; s.add(PR.floor(12, 14, '#b89a6a'), ...N(20, i => Q(1.1, 1.1, i % 2 ? '#c8aa78' : '#a88a5a', -2.6 + (i % 5) * 1.3, .004, 1.8 - Math.floor(i / 5) * 1.3).rx(-PI / 2)), PR.wall(12, 9, '#8a6a4a', 0, -6), T(1.35, .16, '#d9a92f', 0, 5.0, -5.85, 28), glass(.01, .01, 9, -9, 0, cs), texq(2.6, 2.6, (g, W, H) => { g.clearRect(0, 0, W, H); const r = rng('rose'); for (let a = 0; a < 16; a++) for (let q = 0; q < 4; q++) { g.fillStyle = cs[Math.floor(r() * cs.length)]; g.beginPath(); g.arc(W / 2, H / 2, W * (.12 + q * .115), a * TAU / 16 + .03, (a + 1) * TAU / 16 - .03); g.arc(W / 2, H / 2, W * (.025 + q * .115), (a + 1) * TAU / 16 - .03, a * TAU / 16 + .03, true); g.fill(); } }, 0, 5.0, -5.8, 0, { glow: 1, cut: true, res: 260 }), ...[-1, 1].flatMap(q => N(3, i => pillar(q * 2.5, -1.2 - i * 2.0, 5.8, '#e8d0a0', .26))), ...[-1, 1].map(q => glass(1.0, 2.4, q * 1.5, 1.9, -5.8, cs)), pew(0, -.55, 4.0, '#5a3420'), pew(0, -1.7, 4.0, '#5a3420'), pew(0, -2.8, 4.0, '#5a3420')); N(7, i => s.extra(['s1 h:crop/white t:suit/char', 's2 h:bun/ginger t:dress/teal', 's6 h:curly/black t:sweater/gold', 's3 h:side/chest t:suit/navy', 's1 h:bob/white t:sweater/lilac', 's5 h:long/black t:sweater/red', 's2 h:crop/blond t:sweater/forest'][i], -1.6 + (i % 4) * 1.05 + (i > 3 ? .5 : 0), -1.05 - Math.floor(i / 4) * 1.1, 0, { act: 'idle', sc: .94 }));
    const pl = s.prop('pl', G(C(.3, .2, .06, '#d9a92f', 0, 0, 0, 20), C(.27, .27, .012, '#8a1f2f', 0, .055, 0, 20), ...N(7, i => C(.04, .04, .014, ['#d9b84a', '#c9ccd4', '#c87a3a'][i % 3], cos(i * 2.2) * .15, .07 + (i % 3) * .012, sin(i * 2.2) * .13, 12))), [0, -.06, .16, 0, 0, 0, 1]); s.P.vic.ev.hold.unshift({ t: -9, v: 'pl', h: 'R' }); const it = [G(R(.2, .06, .15, '#5a3420', 0, 0, 0, .02), B(.12, .02, .1, '#4fc06a', .02, .05, 0)), G(T(.075, .018, '#1b1626', 0, .03, 0, 14).rx(PI / 2), C(.05, .05, .025, '#e8ecf2', 0, .02, .075, 12)), G(T(.045, .01, '#c9ccd4', 0, .03, 0, 12).rx(PI / 2), B(.03, .02, .13, '#c9ccd4', .05, .02, .02), R(.07, .03, .1, '#1b1626', -.06, .02, .02, .01))]; it.forEach((m, i) => { m.at([-.09, .1, 0][i], .07, [.03, .02, .1][i]); pl.add(m); }); const coat = s.prop('coat', G(R(.56, .62, .3, '#7a1f4a', 0, -.3, 0, .1), ...[-1, 1].map(q => R(.17, .5, .2, '#6a1a40', q * .34, -.28, 0, .06)), ...N(3, i => S(.022, '#ffd23f', 0, .15 - i * .15, .16, 0))), [0, .18, .16, 0, 0, 0, 1]); coat.at(0, -9, 0);
    const sheet = s.prop('sh', G(B(1.3, 1.6, .02, '#fffdf2', 0, -.8, 0), PR.monitor((g, w, h, t) => { g.fillStyle = '#fffdf2'; g.fillRect(0, 0, w, h); block(g, 'Hymn 41', w * .08, h * .03, w * .84, h * .1, { font: 'Serif', c: '#8a6a4a' }); g.fillStyle = '#d8ccb0'; for (let i = 0; i < 6; i++) g.fillRect(w * .1, h * (.17 + i * .045), w * (i % 2 ? .6 : .78), h * .014); const A = (n, q) => t > s.wt(n, q); const c = '#1f3fae'; if (A(6)) block(g, 'E = p × payout', w * .06, h * .46, w * .88, h * .11, { font: 'Pacifico', c }); if (A(7, 'probability')) block(g, 'p = ?', w * .06, h * .59, w * .5, h * .11, { font: 'Pacifico', c, al: 'left' }); if (A(9, 'Anything')) block(g, '? × ∞ = ∞', w * .06, h * .73, w * .88, h * .17, { font: 'Serif', c: '#c8202f' }); }, 0, -.75, .012, 0, { w: 1.2, h: 1.5, stand: 0, res: 560 }))); sheet.at(20, 1.35, 0); s.add(PR.floor(5, 4, '#5a3420').at(20, 0, 0), PR.wall(5, 6, '#6a4228', 20, -1), sheet);
    s.add(PR.room(7, 6, 4.4, { f: '#5a3a28', w1: '#3a4a3a', skirt: '#2a1d15' }).at(40, 0, 0), PR.table(1.6, .7, .8, '#6b4028', { x: 40, z: .65 }), PR.stack(40.55, .8, .6, .3, { c: '#d8c8a0', seed: 5 }), ...[-1, 1].map(q => { const c = candle(.3); return c.at(40 + q * .62, .8, .75); }), PR.board((g, w, h) => { block(g, 'p × ∞ = ∞', w * .08, h * .3, w * .84, h * .4, { font: 'Serif', c: '#f4f1ea' }); }, 2.0, 1.0, 40, 2.9, -2.9, 0), ...[0, 1].map(i => PR.die ? PR.die(.13).at(39.75 + i * .2, .87, .85).ry(i) : G()));
    s.mark('yc', -.62, 0, 14); s.cams.wide = { eye: [.2, 1.85, 5.4], look: [.2, 1.55, -.6], fov: 44 }; s.cam('ps', [40, 1.6, 4.0], [40, 1.45, -.1], 40);
    return (t, c) => { coat.visible = t < s.wt(13); const g = ['wallet', 'watch', 'keys']; it.forEach((m, i) => { m.visible = c.on(g[i]); m.position.y = .07 + .5 * Math.max(0, 1 - c.cue(g[i]) / .18); }); };
  },
  shots: `
1 wide push | tr:smile+rest, you:smile+rest, vic:smile | #church:.7
.@guy cu tr crash | tr:smug+rest | #ding
.@collection two tr,vic crash | vic:happy+present, tr:sus+look>pl | #coin
2 cu tr crash | tr:focus+steeple | #tick
3 cu vic crash | vic:think+tilt | #church:.5
4 cu tr crash | tr:shock+gasp2 | #boom
5 cu vic | vic:smile+nod | #tick
6 cu tr crash | tr:focus+write | #scrib
.@hymn ins sh p0 d.62 crash | - | #scrib ; #paper
7 cu tr | tr:think+chin | #clock
.@probability ins sh p-3 d.55 crash | - | #scrib
8 cu vic crash | vic:proud+present | #ding
9 cu tr push | tr:sus+count | #riser
.@Anything ins sh p-6 d.5 crash | - | #sting ; #boom
10 cu tr crash | tr:shock+headhold, you:sus | #heart
.@wallet ins pl p26 d1.0 crash | - | !wallet ; #thud
.@watch ins pl p26 d.95 | - | !watch ; #ding
.@car ins pl p26 d.9 | - | !keys ; #coin
11 cam ps push | pas:smug+hips | tag:pas~PASCAL, 1623 TO 1662 ; #paper
.@famous cu pas crash | pas:smug+pointup | #spark
12 two tr,vic crash | tr:love+hold=coat+show, vic:sus | #scratch
.@your cu you crash | you:rage+hips, tr:rest+up | #sting
`,
};
D3[313] = {
  mood: 'nightin', title: 'ARE YOU SEEING\n*ANYONE?*', ho: { size: 124 }, end: { mode: 'hire', who: 'you,nan', arm: ['heart', 'thumbs2'] }, stk: { per: .8 }, music: 'bossa*.8', look: { key: [1.25, .98, .74], sky: [.46, .4, .46], exp: 1.12 },
  cast: { you: ['s2 h:curtain/chest t:shirt/cream l:navy hat:crown/purple', 0, -.85, 0, { base: 'sit', seat: .47, to: 'aunt', arm: 'desk' }], nan: ['s1 h:bun/white t:dress/purple lash wr g:gold hat:crown/yellow b:.92 ear:gold', .92, -.8, -14, { base: 'sit', seat: .47, to: 'you', arm: 'desk' }], aunt: ['s2 h:long/ginger t:dress/forest/gold lash lips:red ear:gold hat:crown/red', -.98, -.78, 18, { base: 'sit', seat: .47, to: 'you', arm: 'desk' }], unc: ['s2 h:bald/brown t:sweater/orange mo:brown hat:crown/blue w:1.15', 1.62, .25, -66, { base: 'sit', seat: .47, to: 'you', arm: 'eat' }], cou: ['s2 h:bob/blond t:sweater/sky lash hat:crown/pink', -1.66, .25, 66, { base: 'sit', seat: .47, to: 'you', arm: 'eat' }] },
  set(s) {
    s.add(PR.room(8, 6.4, 4.4, { f: '#5a3a2a', w1: '#28486a', skirt: '#e8d8c0', rail: '#e8d8c0' }), PR.table(2.7, 1.35, .74, '#6b4028', { z: .2 }), Q(2.62, 1.28, '#fbf6ea', 0, .747, .2).rx(-PI / 2), Q(2.62, .34, '#1f6b3c', 0, .751, .2).rx(-PI / 2), turkey(1.0).at(0, .755, .42), sprouts(12, .15).at(-.72, .755, .42), gravyB().at(.68, .755, .5), ...[-1, 0, 1].map(q => G(PR.plate(.17).at(q * .92, .755, -.2), crk(['#c8202f', '#2f9d55', '#2f5bff'][q + 1]).at(q * .92 + .26, .8, -.12))), ...[-.42, .42].map(x => G(C(.02, .05, .16, '#d9a92f', 0, 0, 0, 8), candle(.2).at(0, .15, 0)).at(x, .75, .1)), PR.win(-2.1, 1.4, -3.12, 0, { w: 1.2, h: 1.5, night: 1 }), PR.xmas(2.75, -2.3, { h: 2.9, seed: 51 }), PR.pend(0, 4.1, .1, { c: '#d9a92f', r: .4 }), PR.pic((g, w, h) => { g.fillStyle = '#e8b04a'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8502f'; g.beginPath(); g.arc(w * .5, h * .6, w * .28, 0, TAU); g.fill(); }, .9, .8, .25, 2.75, -3.1));
    // how they met
    s.add(PR.room(8, 6, 4.2, { f: '#5a6a8a', w1: '#00aeef', skirt: '#0a3a6a' }).at(20, 0, 0), sign('BARCLAYS', 2.4, .6, { bg: '#ffffff', c: '#00aeef', d: .03 }, 20, 3.3, -2.9), PR.table(.7, .7, 1.0, '#ffffff', { r: 1, x: 20.05, z: .25 }), ...N(4, i => PR.pint(19.88 + i * .11, 1.0, .2 + (i % 2) * .1)), sign('HELLO MY NAME IS', .1, .1, { d: .001 }, 20, -5, 0)); const cr = N(6, i => s.extra(['s2 h:slick/brown t:suit/navy', 's4 h:bun/black t:suit/char', 's6 h:crop/black t:suit/grey', 's2 h:bob/ginger t:suit/royal', 's5 h:long/black t:suit/wine', 's1 h:side/blond t:suit/tan'][i], 17.9 + i * .85, -1.4 - (i % 2) * .4, 0, { act: 'idle' })); const eag = s.prop('eag', G(S(.2, '#00aeef', 0, 0, 0, 2).sc(1, 1.2, .9), S(.13, '#00aeef', 0, .3, .04, 2), C(0, .045, .13, '#ffd23f', 0, 0, 0, 6).rx(PI / 2).at(0, .28, .16), ...[-1, 1].map(q => poly([[0, 0], [.42, .2], [.36, -.06], [.24, -.14], [0, -.16]], .05, '#0090cc').ry(q > 0 ? 0 : PI).at(q * .1, .1, 0)), ...[-1, 1].map(q => S(.03, '#ffffff', q * .055, .33, .13, 0)), ...[-1, 1].map(q => S(.016, '#1b1626', q * .06, .33, .155, 0)))); eag.at(20.75, 1.45, .3); s.add(eag); s.mark('ev', 19.35, .3, 55); const hrt = N(6, i => { const m = texq(.2, .2, (g, W, H) => { g.clearRect(0, 0, W, H); block(g, '♥', 0, 0, W, H, { font: 'DejaVu Sans', c: '#ff5a7a' }); }, 0, -9, 0, 0, { cut: true, glow: 1 }); s.add(m); return m; });
    // four thousand other people
    s.add(PR.floor(30, 40, '#00aeef').at(60, 0, -10)); mob(s, 9, { x0: 56.5, x1: 63.5, z0: 0, dz: -1.0, dy: .16, n: 9, seed: 8 });
    const pl = s.prop('let', G(B(1.3, 1.1, .02, '#ffffff', 0, -.55, 0), sign('BARCLAYS', .8, .2, { bg: '#ffffff', c: '#00aeef', d: 0 }, 0, .3, .014), sign('6 TO 8 WEEKS', 1.05, .3, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: 0 }, 0, -.15, .014))); pl.at(40, 1.4, 0); s.add(PR.floor(5, 4, '#28486a').at(40, 0, 0), PR.wall(5, 5, '#28486a', 40, -1), pl);
    s.cams.wide = { eye: [0, 1.95, 5.0], look: [0, 1.35, -.2], fov: 44 }; s.cam('ev', [20.05, 1.7, 4.4], [20.05, 1.5, 0], 42); s.cam('q', [60, 2.7, 6.4], [60, 1.5, -2.4], 48);
    return (t, c) => { eag.position.y = 1.45 + .06 * sin(t * 3); eag.rotation.y = -.35 + .1 * sin(t * 2); const h = c.on('love'); hrt.forEach((m, i) => { const q = (t * .6 + i / 6) % 1; m.position.set(20.05 + .35 * sin(i * 2 + t), h ? 1.5 + q * 1.1 : -9, .5); m.scale.setScalar(.5 + q); }); };
  },
  shots: `
1 wide push | aunt:smug+lean2, you:shock, nan:smile, unc:happy, cou:grin | #sleigh:.5
.@special cu aunt crash | aunt:smug+chin | #ding
2 cu you crash | you:blush+scratch | #heart
.@early cu you | you:blush+look>down | #tick
3 wide crash | *:shock, you:blush | #scratch
.@Nan cu nan crash | nan:focus+ears | #beep2 ; #beep
4 cu nan push | nan:sus+chin | #clock
5 cu you crash | you:love+heart | pop:BARCLAYS~blue~380~190 ; #boom ; #heart
6 cu aunt crash | aunt:star+clap | #spark
7 cam ev crash | you:at>ev+stand+love+give | !love ; #coin
.@four cu you crash | you:love+chin | pop:4 MINUTES~yellow~360~230 ; #heart
.@every cam ev d.8 | you:love+heart | #heart
8 cu aunt crash | aunt:worry+pray, you:at>0/-.85/0+sit=.47 | #tick
9 cu you | you:worry+shrug | #tick
.@six ins let p0 d.95 crash | - | #stamp ; #wah
10 two you,nan push | nan:sad+reach, you:sad+droop | #heart
11 cu nan | nan:sad+tilt | #tick
.@four cam q crash | - | pop:4,000~red~360~240 ; #crowd
.@people cu you crash | you:cry+droop | #flatline:.5
`.replace('aunt:smug+lean2', 'aunt:smug+chin').replace('#beep2 ; ', '').replace(' ; #crowd', ' ; #boom'),
};
D3[314] = {
  mood: 'warm', title: 'GRANDAD FOUND\n*YOUR HIREVUE*', ho: { size: 120 }, end: { mode: 'hire', who: 'gd,you', arm: ['thumbs', 'headhold'] }, stk: { per: .8 }, music: 'folk*.8', look: { key: [1.28, 1.05, .8] },
  cast: { gd: ['s1 h:bald/white t:sweater/green l:tan hat:crown/orange wr mo:white g:black w:1.12', 0, -.35, 0, { base: 'sit', seat: .48, to: 'cam', arm: 'desk' }], you: ['s2 h:side/brown t:hoodie/royal l:navy', 1.85, -1.5, -25, { to: 'gd' }], yg: ['s2 h:side/brown t:sweater/navy l:navy hat:beanie/navy w:1.1', 30, .2, 0, { to: 'cam' }], rec: ['s4 h:bob/black t:suit/navy/white l:navy lash lan:navy/MORGAN_STANLEY', 50, -.55, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'desk' }] },
  set(s) {
    const ha = hearth(-2.4, -2.35, { ry: .3, c: '#8a9a7a', n: 3 }); s.add(PR.room(7.6, 6, 4.0, { f: '#8a5a3a', w1: '#d8a05a', skirt: '#f4ead8' }), ha, PR.table(1.5, .8, .72, '#7a4a2a', { z: .3 }), PR.armchair(0, -.5, { c: '#7a5a8a' }), PR.xmas(2.7, -2.2, { h: 2.6, seed: 61 }), PR.win(.7, 1.6, -2.92, 0, { w: 1.4, h: 1.3, sky: ['#cfe0ee', '#fff8ee'] }), PR.mug(.55, .72, .35, { c: '#c8202f', steam: 1 }), PR.laptop((g, w, h) => { g.fillStyle = '#0e1330'; g.fillRect(0, 0, w, h); }, -.05, .72, .42, PI, { w: .5 }), PR.lampF(-1.5, -1.6, { c: '#ffd86a' }));
    // what the webcam sees: his eyebrow, then his ear, then most of him
    const SC = (g, w, h, t) => { g.fillStyle = '#0b1020'; g.fillRect(0, 0, w, h); const L = [2, 4, 6, 8].filter(n => t >= s.wt(n) - .05).pop() || 2; const tx = { 2: 'A time you worked under pressure?', 4: 'What did you do?', 6: 'Your greatest weakness?', 8: 'Where will you be in 5 years?' }[L]; const live = t >= s.u[L].s - .05; rr(g, w * .05, h * .05, w * .9, h * .28, h * .03); g.fillStyle = '#ffffff'; g.fill(); block(g, tx, w * .09, h * .08, w * .82, h * .22, { font: 'InterB', c: '#1b1626' }); rr(g, w * .05, h * .38, w * .9, h * .56, h * .03); g.fillStyle = '#e8b896'; g.fill(); g.save(); g.clip(); const wob = 8 * sin(t * 3); g.fillStyle = '#f0c8ac'; g.beginPath(); g.arc(w * .5 + wob, h * 1.0, w * .62, 0, TAU); g.fill(); g.fillStyle = '#f4f1ec'; g.fillRect(w * .14 + wob, h * .5, w * .3, h * .055); g.fillRect(w * .56 + wob, h * .47, w * .3, h * .055); g.fillStyle = '#1b1626'; for (const x of [.29, .71]) { g.beginPath(); g.ellipse(w * x + wob, h * .7, w * .05, h * .08, 0, 0, TAU); g.fill(); g.lineWidth = w * .014; g.beginPath(); g.arc(w * x + wob, h * .7, w * .15, 0, TAU); g.stroke(); } g.restore(); g.fillStyle = '#ff3a3a'; g.beginPath(); g.arc(w * .11, h * .45, h * .018, 0, TAU); g.fill(); block(g, live ? 'REC' : '...', w * .15, h * .425, w * .15, h * .05, { font: 'InterB', c: '#1b1626', al: 'left' }); const v = live ? Math.max(0, 30 - (t - s.u[L].s) * 3) : 30; block(g, '0:' + String(Math.floor(v)).padStart(2, '0'), w * .74, h * .425, w * .18, h * .055, { font: 'Mono', c: '#1b1626' }); }; const lp = s.prop('lp', G(R(2.0, 1.95, .08, '#3a3d48', 0, -.97, -.05, .06), PR.monitor(SC, 0, -.9, 0, 0, { w: 1.84, h: 1.8, stand: 0, res: 460 }), S(.03, '#4be08a!', 0, .94, .0, 0))); lp.at(12, 1.4, 0); s.add(PR.floor(5, 4, '#d8a05a').at(12, 0, 0), PR.wall(5, 5, '#c88a4a', 12, -1), lp);
    // 1968
    s.add(B(16, .1, 12, '#2a6a9a', 30, -.5, -3), R(6.4, .5, 3.2, '#e8ecf2', 30, -.42, 0, .2), B(6.4, .3, 3.21, '#c8202f', 30, -.44, 0), R(2.6, 1.5, 1.2, '#ffffff', 30.7, .08, -1.4, .04), ...N(3, i => C(.13, .13, .04, '#2f3f6a', 0, 0, 0, 12).rx(PI / 2).at(30.0 + i * .65, 1.0, -.78)), C(.32, .32, 1.1, '#c8202f', 31.2, 1.55, -1.4, 14), ...N(6, i => rod([27.1 + i * 1.15, .08, 1.5], [27.1 + i * 1.15, .7, 1.5], .022, '#c9ccd4')), rod([27, .7, 1.5], [33, .7, 1.5], .022, '#c9ccd4'), sign('1968', 1.0, .36, { bg: '#1b1626', c: '#ffd23f', font: 'Serif' }, 28.3, 2.7, -1.6), PR.wall(18, 9, '#8a9ab0', 30, -8)); const fls = N(5, i => { const m = PR.flame(.75 + .3 * (i % 3)); m.at(29.55 + i * .55, .1, -.62); s.add(m); return m; }); const smo = PR.puff(12, .5, '#4a4f5c', { sc: .3, up: 1.8, op: .6 }).at(30.7, 1.4, -.9); s.add(smo); const bk = s.prop('bk', G(C(.16, .12, .26, '#8a93a8', 0, -.2, 0, 12, { ds: true }), T(.15, .012, '#5a6478', 0, .06, 0, 14)), [0, -.05, .05, 0, 0, 0]); bk.at(0, -9, 0); const wat = N(14, i => { const m = S(.05, '#8fd0ff!', 0, -9, 0, 0); s.add(m); return m; });
    // his knee, and the call
    s.add(PR.floor(4, 4, '#8a5a3a').at(40, 0, 0), PR.wall(4, 4, '#d8a05a', 40, -1.2)); const kn = s.prop('kn', G(R(.24, .22, .62, '#c8a57a', 0, .38, -.2, .06), R(.22, .5, .22, '#c8a57a', 0, -.08, .1, .05), S(.15, '#e8c8a8', 0, .44, .14, 2), T(.2, .02, '#ff3a3a!', 0, .46, .26, 20))); kn.at(40, .5, .1); s.add(kn); s.add(PR.room(6, 5, 4, { f: '#4a5276', w1: '#e4e8f0', skirt: '#b8c0d0' }).at(50, 0, 0), PR.desk(50, .2, { w: 1.6, c: '#c8a57a' }), PR.swivel(50, -.65), sign('MORGAN STANLEY', 2.2, .44, { bg: '#ffffff', c: '#1b2a4a', font: 'Serif' }, 50, 3.0, -2.4), PR.win(51.7, 1.3, -2.42, 0, { w: 1.2, h: 1.4, city: 1 })); const bis = s.prop('bis', G(PR.plate(.2), ...N(5, i => R(.12, .025, .08, ['#d9a05a', '#7a4a2a'][i % 2], cos(i * 1.3) * .08, .03 + i * .022, sin(i * 1.3) * .07, .01).ry(i))), [0, .05, .12, 0, 0, 0, 1]); bis.at(0, -9, 0);
    s.mark('nr', .95, -.55, -45); s.cams.wide = { eye: [.1, 1.8, 4.9], look: [.1, 1.35, -.4], fov: 42 }; s.cam('sh', [29.8, 1.6, 5.6], [30.1, 1.35, 0], 44); 
    return (t, c) => { ha.run(t); fls.forEach((f, i) => { f.flick(t + i); const o = c.on('out') ? 1 - cl(c.cue('out') / .5) : 1; f.scale.multiplyScalar(Math.max(.001, o)); }); smo.run(t); const w = c.on('out') ? c.cue('out') : -1; wat.forEach((m, i) => { const q = w - i * .02; m.position.set(30 + .5 * q * 2 + (i % 4) * .15, q > 0 && q < .7 ? 1.4 + q * 1.5 - 4 * q * q + (i % 3) * .1 : -9, .4 - q * 2); }); };
  },
  shots: `
1 wide push | gd:smile+wave, you:happy+rest | #fire:.4
.@HireVue ins lp p0 d.68 crash | gd:focus+lean3 | #beep
.@Grandad cu gd crash | gd:happy+wave | #ding
2 ins lp p0 d.62 push | - | #tick
3 cu gd crash | gd:flat+rest | #ding
.@ferry cam sh crash | yg:shock+headhold | #fire ; #siren:.6 ; #horn
4 ins lp p0 d.6 crash | - | #tick
5 cu gd crash | gd:flat+shrug | #thud
.@out cam sh crash | yg:proud+hold=bk+give | !out ; #splash ; #steam
6 ins lp p0 d.6 crash | - | #tick
7 cu gd crash | gd:flat+point | #thud
.@knee ins kn p10 d1.1 crash | - | #creak ; pop:LEFT KNEE~red~330~200
8 ins lp p0 d.6 push | - | #tick
9 cu gd crash | gd:sus+chin | #clock
.@push cu gd | gd:smile+no | #badum
10 cu you crash | you:at>nr+wow+gasp2, gd:rest | #spark
.@passionate cu gd crash | gd:mogsmirk+cross | #sting
.@ten ins lp p0 d.6 | - | pop:9 SECONDS~green~330~210 ; #right
11 cu rec crash | rec:star+call | #ring
12 cu you crash | you:shock+call+look>gd | #gasp
13 cu gd push | gd:sus+tilt | #tick
.@biscuits cu gd crash | gd:happy+hold=bis+show | #ding ; #chew
`.replace('gd:focus+lean3', 'gd:focus+pinch'),
};
D3[315] = {
  mood: 'club', title: 'YOUR APPLICATIONS\n*WRAPPED*', ho: { size: 118 }, end: { mode: 'cv', who: 'you', arm: ['headhold'] }, stk: { per: .8 }, music: 'house*.85', foot: false, look: { key: [1.1, 1.0, 1.05], sky: [.6, .55, .7], exp: 1.1, bloom: .4 },
  cast: { you: ['s5 h:curly/black t:hoodie/cream l:navy', 0, .55, 0, { to: 'cam' }] },
  set(s) {
    // a dark stage and one giant card that changes with every line
    const CS = [['#ff4632', '#ffd23f'], ['#1ed7a0', '#1b1626'], ['#ffd23f', '#c8202f'], ['#7a3af0', '#ff9ad0'], ['#ff8ad0', '#24145a'], ['#2f5bff', '#c8ff4a'], ['#ff7a2a', '#24145a'], ['#1b1626', '#ff4632']]; s.add(PR.floor(12, 10, '#2a1a4a'), PR.wall(14, 9, '#3a1f6a', 0, -3.4)); const blobs = N(7, i => { const m = S(.5 + .2 * (i % 3), CS[i % 7][0], 0, 0, 0, 2); s.add(m); return m; });
    const card_ = (g, w, h, t) => { const n = Math.max(1, s.u.findIndex(u => t < u.e + .08) + 1 || 9); const k = n <= 7 ? n : 7; const [bg, fg] = CS[k - 1]; const T0 = s.u[k - 1].s; const lt = t - T0; const p = back(cl(lt / .35)); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.save(); g.globalAlpha = .22; g.fillStyle = fg; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w * (.5 + .55 * cos(t * .5 + i * 1.05)), h * (.5 + .5 * sin(t * .4 + i * 1.7)), w * (.12 + .05 * (i % 3)), 0, TAU); g.fill(); } g.restore(); const wh = bg === '#ffd23f' || bg === '#1ed7a0' || bg === '#ff8ad0' ? '#1b1626' : '#ffffff'; const S_ = (x, y, z, c = wh, f = 'InterB') => block(g, x, w * .07, h * y, w * .86, h * z, { font: f, c }); const at_ = q => { try { return t >= s.wt(k, q) - .04; } catch { return true; } };
      const num = (q, to, d = .9) => Math.round(to * eo(cl((t - s.wt(k, q)) / d))); g.save(); g.translate(w / 2, h / 2); g.scale(p, p); g.translate(-w / 2, -h / 2);
      if (k === 1) S_('2026', .36, .36, fg, 'Anton');
      if (k === 2) { S_('You applied to', .08, .08); S_(String(num('84', 84)), .17, .34, fg, 'Anton'); S_('firms', .5, .08); if (at_('wrote')) S_('"always been passionate"  x84', .6, .07, wh); if (at_('have#2') ) { S_('YOU HAVE NOT', .78, .15, '#c8202f', 'Anton'); } }
      if (k === 3) { S_('Workday accounts', .06, .08); S_(String(num('61', 61)), .15, .28, fg, 'Anton'); if (at_('remember')) { S_('Passwords remembered', .46, .07); S_('0', .54, .22, fg, 'Anton'); } }
      if (k === 4) { S_('You typed out your CV\nafter uploading your CV', .1, .18); if (at_('total')) { S_(num('nineteen', 19, .5) + 'h', .34, .4, fg, 'Anton');  } }
      if (k === 5) { S_('Most played email', .06, .08); rr(g, w * .12, h * .18, w * .76, h * .32, w * .04); g.fillStyle = fg; g.fill(); S_('✉', .2, .28, '#ffffff', 'DejaVu Sans'); if (at_('no')) S_('NO-REPLY', .54, .2, fg, 'Anton'); }
      if (k === 6) { S_('Longest relationship', .08, .09); if (at_('under')) S_('"Under review"', .2, .13, fg, 'InterX'); if (at_('hundred')) { S_(String(num('hundred', 140)), .34, .26, fg, 'Anton'); S_('days', .61, .07); } if (at_('still')) S_('Still together', .82, .1); }
      if (k === 7) { S_('You are in the', .06, .08); S_('TOP 1%', .16, .24, fg, 'Anton'); S_('of people who told', .43, .07); if (at_('J.P')) S_('J.P. Morgan', .53, .13, '#ffffff', 'Serif'); if (at_('love')) S_('how much they love', .69, .07); if (at_('Morgan#2')) S_('Morgan Stanley', .79, .13, '#ffffff', 'Serif'); } g.restore(); }; const cd = s.prop('cd', G(R(2.5, 3.1, .1, '#0e0a1a', 0, -1.55, -.06, .12), PR.monitor(card_, 0, -1.46, 0, 0, { w: 2.34, h: 2.92, stand: 0, res: 320 }))); cd.at(0, 2.9, -1.2); s.add(cd); s.add(PR.sofa(20, -.2, { w: 1.8, c: '#ff5a9a' }), PR.room(7, 6, 4.4, { f: '#3a2a6a', w1: '#5a3ac8', skirt: '#24145a' }).at(20, 0, 0), PR.xmas(21.9, -1.9, { h: 2.4, seed: 71 }), PR.lampF(18.4, -1.2, { c: '#ff9ad0' })); s.mark('sf', 20, .0, 0); s.mark('bh', 20, -.75, 0);
    s.cams.wide = { eye: [0, 1.85, 5.6], look: [0, 1.85, -.8], fov: 46 }; s.cam('cl', [0, 2.95, 4.3], [0, 2.75, -1.2], 44); s.cam('so', [20, 1.5, 4.2], [20, 1.15, -.2], 42);
    return t => { const n = s.u.findIndex(u => t < u.e + .08); const lt = n >= 0 ? t - s.u[n].s : 9; cd.rotation.y = (lt < .3 && n > 0 && n < 7 ? (1 - lt / .3) * 1.4 : 0) + .05 * sin(t * 1.1); blobs.forEach((m, i) => m.position.set(-3 + i * 1.0 + .3 * sin(t + i), 1.2 + 2.6 * ((t * .12 + i * .31) % 1), -2.6)); };
  },
  shots: `
1 wide push | you:happy+dance | #fanfare:.7 ; #spark@Wrapped
2 cam cl crash | - | #whoosh ; #count
.@wrote cam cl d.92 | - | #type
.@have#2 cu you crash | you:cringe+headhold | #wrong ; #boing
3 cam cl crash | - | #whoosh ; #count
.@remember wide crash | you:nerv+shrug | #wah
4 cam cl crash | you:tired+typefast | #whoosh ; #type
.@total wide d.9 crash | you:tired+typefast | #clock ; #type
5 cam cl crash | - | #whoosh ; #msg
.@no wide crash | you:sad+droop | #sting
6 cam cl crash | - | #whoosh ; #heart
.@hundred cam cl d.92 | - | #count
.@still cu you crash | you:love+heart | #heart
7 cam cl crash | - | #whoosh ; #fanfare:.6
.@told wide crash | you:proud+hips | #ding
.@Morgan#2 cu you crash | you:shock+gasp2 | #flatline ; #boom
8 cam so crash | you:at>sf+sit=.46+cringe+pray | #tick
9 cam so d.85 crash | you:at>bh+crouch+scared+rest | #wrong ; #slidedown
.@change cam so d.8 | you:at>sf+sit=.46+focus+fist | #spark
`,
};
D3[316] = {
  mood: 'nightin', title: 'FIRMS AS\n*YOUR FAMILY*', ho: { size: 128 }, end: { mode: 'firms', who: 'you,mum', arm: ['cheer', 'clap'] }, music: 'bossa*.9', foot: false, look: { key: [1.28, 1.02, .76], sky: [.48, .42, .44], exp: 1.12 },
  cast: { gs: ['s2 h:slick/blond t:vest/navy/white/sky l:tan firm:GOLDMAN_SACHS', -3.6, -.6, 0, { to: 'cam' }], mck: ['s1 h:side/grey t:suit/navy/white l:navy g:black firm:MCKINSEY', -2.4, -.65, 0, { to: 'cam' }], mum: ['s2 h:bun/chest t:apron/green/white l:navy lash firm:DELOITTE', -1.2, -.6, 0, { to: 'cam' }], js: ['s4 h:bob/black t:hoodie/cream l:navy lash g:gold firm:JANE_STREET', 0, -.65, 0, { to: 'cam' }], cit: ['s2 h:crop/brown t:polo/navy/white l:tan mo:brown w:1.12 firm:CITADEL', 1.2, -.6, 0, { to: 'cam' }], blk: ['s1 h:bald/white t:suit/black/white wr mo:white firm:BLACKROCK', 2.4, -.65, 0, { to: 'cam' }], jp: ['s2 h:curly/ginger t:dress/brown/gold lash lips:red ear:gold firm:J.P._MORGAN', 3.6, -.6, 0, { to: 'cam' }], you: ['s2 h:curtain/brown t:sweater/red l:navy', 6.2, .1, 0, { base: 'sit', seat: .26, to: 'cam', arm: 'desk' }] },
  set(s) {
    for (const k of ['gs', 'mck', 'mum', 'js', 'cit', 'blk', 'jp']) s.P[k].opt.nolook = 1;
    s.add(PR.floor(16, 8, '#6b4030'), PR.wall(16, 5, '#8a2f3a', 0, -2.6), B(16, .1, .2, '#f1e3d0', 0, .95, -2.5), PR.table(8.6, 1.1, .74, '#5a3420', { z: .3 }), Q(8.5, 1.02, '#fbf6ea', 0, .747, .3).rx(-PI / 2), Q(8.5, .26, '#1f6b3c', 0, .751, .3).rx(-PI / 2), ...N(7, i => PR.plate(.18).at(-3.6 + i * 1.2, .755, .1)), turkey(1).at(-2.4, .76, .42), sprouts(12, .16).at(-1.0, .76, .5), gravyB().at(.7, .76, .5), sprouts(10, .13).at(1.9, .76, .5), turkey(.8).at(3.0, .76, .46), ...N(6, i => crk(['#c8202f', '#2f9d55', '#2f5bff'][i % 3]).at(-3.0 + i * 1.2, .8, .12)), ...N(5, i => G(C(.02, .05, .15, '#d9a92f'), candle(.2).at(0, .15, 0)).at(-3.1 + i * 1.55, .75, .32)), PR.xmas(-5.2, -1.5, { h: 3.0, seed: 81 }), ...N(4, i => PR.win(-3.8 + i * 2.6, 1.55, -2.52, 0, { w: 1.3, h: 1.4, night: 1 })), ...N(24, i => S(.05, ['#ff5a4a!', '#ffd23f!', '#4be08a!', '#5fa8ff!'][i % 4], -7 + i * .6, 3.7 - .2 * sin((i % 6) / 5 * PI), -2.45, 0)));
    // the kids' table
    s.add(PR.table(1.3, .8, .42, '#ffb02f', { x: 6.2, z: .75 }), PR.stool(6.2, .1, { h: .26, c: '#ff5a9a' }), PR.plate(.13, '#5fb0ff').at(6.2, .42, .75), ...N(3, i => R(.13, .035, .045, '#d98a3a', 6.12 + i * .06, .45 + i * .03, .72, .01))); s.extra('s4 h:pigtails/black t:sweater/yellow b:.6', 5.45, .55, 45, { sc: .66, act: 'idle' }); s.extra('s2 h:spiky/ginger t:sweater/green b:.6', 6.95, .55, -45, { sc: .66, act: 'idle' });
    const lg = (n, bg, c, i) => sign(n, .95, .26, { bg, c, d: .03 }, -3.6 + i * 1.2, 2.45, -.5); const sg = [['GOLDMAN SACHS', '#7399c6', '#fff'], ['MCKINSEY', '#0c2c54', '#fff'], ['DELOITTE', '#1b1b1f', '#86bc25'], ['JANE STREET', '#fff', '#1b1626'], ['CITADEL', '#0b2a5b', '#fff'], ['BLACKROCK', '#111114', '#fff'], ['JPMORGAN CHASE', '#6b3f26', '#fff']].map((a, i) => { const g = s.prop('s' + i, G(lg(a[0], a[1], a[2], i))); s.add(g); return g; });
    // the dog. he was already there
    const D_ = PR.dog({ c: '#e8502a', c2: '#ffd9c0' }); D_.scale.setScalar(1.5); D_.at(20, 0, .2); s.add(PR.floor(6, 5, '#6b4030').at(20, 0, 0), PR.wall(6, 4, '#8a2f3a', 20, -1.6), sign('HUDSON RIVER TRADING', 1.4, .4, { bg: '#e8502a', c: '#fff', d: .03 }, 20, 2.3, -1.5), D_); const saus = s.prop('sau', G(C(.05, .05, .26, '#c8643c', 0, 0, 0, 10).rz(PI / 2).at(.13, 0, 0), S(.05, '#c8643c', -.13, 0, 0, 1), S(.05, '#c8643c', .13, 0, 0, 1))); s.add(saus); s.prop('dg', G(B(1.4, 1.4, .6, '#000000@0'))).at(20, .7, .1); s.p.dg.visible = false; s.add(PR.floor(6, 5, '#e8d8c0').at(32, 0, 0), house(32, -2.2, { w: 4.4, h: 3.0, c: '#e8d5b0', roof: '#6b3f26', door: '#6b3f26' }), sign('JPMORGAN CHASE', 1.7, .3, { bg: '#e8d5b0', c: '#6b3f26', font: 'Serif' }, 32, 2.6, -1.36), ...N(3, i => PR.xmas(30.2 + i * 1.8 + (i === 1 ? 9 : 0), -.9, { h: 1.6, seed: 90 + i }))); s.mark('dr', 32.0, -.85, 180);
    const bg = s.prop('bg', G(R(1.1, .03, .8, '#2f9d55', 0, 0, 0, .02), ...N(7, i => B(.1, .012, .1, ['#ffd23f', '#c8202f', '#ffffff'][i % 3], -.42 + i * .14, .02, .3)), sign('SOLVED', .6, .2, { bg: '#c8202f', c: '#fff', font: 'Anton', d: .01 }, 0, 0, 0).rx(-PI / 2).at(0, .035, -.05))); bg.at(0, .77, .35); s.add(bg);
    s.cams.wide = { eye: [0, 2.0, 7.4], look: [0, 1.35, 0], fov: 46 }; s.cam('pan', (t, lt, k) => ({ eye: [lerp(-2.6, 2.6, k), 1.85, 4.2], look: [lerp(-2.6, 2.6, k), 1.35, -.3], fov: 42 })); s.cams.pan = (t, lt, k) => ({ eye: [lerp(-2.7, 2.7, eio(k)), 1.85, 4.4], look: [lerp(-2.7, 2.7, eio(k)), 1.45, -.3], fov: 42 }); s.cam('ki', [6.2, 1.35, 4.0], [6.2, .95, .2], 42); s.cam('hs', [32.3, 1.7, 4.6], [32.1, 1.5, -1.2], 44);
    return (t, c) => { sg.forEach((g, i) => { const u = s.u[i + 1]; const q = t - u.s; g.visible = q >= 0; }); const q = c.on('drop') ? c.cue('drop') : -1; saus.visible = q >= 0 && q < .42; saus.position.set(20.5, 1.6 - Math.max(0, q) * 2.6, .5); D_.position.set(20 + (q > .3 && q < .7 ? .35 : 0), q > .3 && q < .6 ? .15 : 0, .2); D_.rotation.y = q > .2 && q < .8 ? .5 : -.1 + .1 * sin(t * 2); };
  },
  shots: `
1 cam pan long | gs:smug+phone2, mck:think+chin, mum:tired+rest, js:smug+cross, cit:focus+fist, blk:flat+rest, jp:proud+hips | #sleigh ; #ding
2 cu gs crash | gs:smug+phone2 | #ding
.@hour ms gs crash | gs:smug+tie | #clock
.@four cu gs | gs:happy+count | pop:X4~yellow~360~230 ; #count
3 cu mck crash | mck:think+steeple | #ding
.@three ms mck crash | mck:smug+present | list:Is it turkey?~Smaller turkey?~No turkey? ; #pop ; #pop@thoughts ; #pop@on
4 cu mum crash | mum:tired+dust | #ding
.@five cu mum | mum:tired+headhold | #clock
.@Nobody's cu mum push | mum:cry+rest | #wah
5 cu js crash | js:smug+cross | #ding
.@ruined ins bg p30 d1.1 crash | - | #stamp
.@because cu js crash | js:smug+shrug | #spark
6 cu cit crash | cit:focus+fist | #ding
.@blinked xcu cit push | cit:wow+rest | pop:2 O'CLOCK~red~330~200 ; #tick
7 cu blk crash | blk:flat+rest | #ding
.@owns ms blk push | blk:smug+present | #cash
8 cu jp crash | jp:proud+present | #ding
.@knocking cam hs crash | you:at>dr+stand+tired+fist, jp:at>50/0 | #knock ; #door:.6
9 ins dg p6 d1.1 crash | - | #bark
.@dropped ins dg p6 d1.0 | - | !drop ; #whoosh
.@What ins dg p2 d.85 crash | - | #bubble ; #zap
10 cam ki crash | you:at>6.2/.1/0+sit=.26+sad+desk | #wah
.@now cu you push | you:focus+fist | #riser
`.replace('#knock ; ', '').replace('#bubble ; ', ''),
};
D3[317] = {
  mood: 'warm', title: 'PRIVATE EQUITY\n*COOKS CHRISTMAS*', ho: { size: 112 }, end: { mode: 'market', who: 'pe,nan', arm: ['steeple', 'fist'] }, stk: { per: .8 }, music: 'heist*.85', foot: false, look: { key: [1.2, 1.02, .84] },
  cast: { pe: ['s2 h:slick/brown t:vest/navy/white/sky l:tan f:brown g:black', .15, -.55, -4, { to: 'cam' }], mum: ['s2 h:bob/ginger t:sweater/cream l:navy lash hat:crown/green', -1.45, .1, 40, { to: 'pe' }], dad: ['s2 h:bald/brown t:sweater/wine l:tan mo:brown hat:crown/yellow w:1.1', 1.6, .1, -40, { to: 'pe' }], nan: ['s1 h:bun/white t:dress/sky lash wr g:gold b:.92', 14.1, .1, -10, { to: 'cam' }] },
  set(s) {
    s.add(PR.room(7.6, 6, 4.1, { f: '#c8a878', w1: '#4a7a8a', skirt: '#f4ead8' }), ...N(4, i => PR.cabinet(-2.7 + i * 1.25, -2.4, { w: 1.2, h: .92, d: .6, c: '#f4ead8', n: 2 })), B(5.2, .06, .66, '#8a5a3a', -.8, .92, -2.4), PR.win(-1.0, 1.5, -2.92, 0, { w: 1.5, h: 1.2, sky: ['#cfe0ee', '#ffffff'] }), R(1.1, 1.1, .7, '#2a2d36', 2.6, 0, -2.35, .03), B(.8, .5, .02, '#ff8a3a!', 2.6, .3, -1.99), PR.table(1.9, .95, .8, '#a5714a', { z: .25 }), PR.pend(0, 3.8, .2, { c: '#c8202f', r: .3 }), PR.xmas(-3.1, -1.3, { h: 2.0, seed: 101 }));
    const tk = s.prop('tk', G(turkey(1.35))); tk.at(0, .81, .3); s.add(tk); const tags = [['£40', '#ffffff', '#1b1626'], ['OWES NAN £36', '#c8202f', '#ffffff'], ['CLOSED', '#1b1626', '#ff5a4a']].map(([x, bg, c], i) => { const g = G(sign(x, i ? .78 : .42, .24, { bg, c, font: 'InterX', d: .02 }, 0, 0, 0)); g.at(0, .2, .58); tk.add(g); return g; });
    const bar = s.prop('bar', G(...[['#1f9d55', 4], ['#c8202f', 36]].map(([c, v], i) => G(B(.6, v * .038, .4, c, -.5 + i * 1.0, 0, 0), sign(i ? "NAN'S £36" : 'HIS £4', .82, .24, { bg: '#ffffff', c, font: 'InterX', d: .02 }, -.5 + i * 1.0, v * .038 + .2, .1))))); bar.at(24, .95, 0); s.add(B(2.1, .95, .6, '#a5714a', 24, 0, 0), PR.floor(5, 4, '#4a7a8a').at(24, 0, 0), PR.wall(5, 5, '#f4ead8', 24, -1), bar);
    s.add(PR.room(5, 5, 4, { f: '#a5714a', w1: '#e8b8c8', skirt: '#f4ead8' }).at(14, 0, 0), PR.armchair(14.9, -1.2, { c: '#7a5a8a', ry: -.4 }), PR.win(13.0, 1.5, -2.42, 0, { w: 1.1, h: 1.2 })); const pur = s.prop('pur', G(R(.34, .24, .12, '#7a3a8a', 0, -.12, 0, .05), T(.06, .014, '#d9a92f', 0, .13, 0, 12), R(.2, .02, .12, '#4fc06a', 0, .12, .02, .005)), [0, .02, .12, 0, 0, 0, 1]); pur.at(0, -9, 0);
    // parsnips leaving with their boxes
    const psn = N(4, i => { const g = G(C(.13, .02, .62, '#efe0b0', 0, .02, 0, 9), C(.14, .13, .07, '#e0cf98', 0, .62, 0, 9), ...N(3, k => C(.012, .012, .2, '#5fa53a', -.04 + k * .04, .68, 0, 5)), ...[-1, 1].map(q => S(.024, '#1b1626', q * .045, .46, .1, 0)), T(.03, .008, '#1b1626', 0, .36, .095, 10), R(.26, .17, .2, '#c8a06a', 0, .12, .16, .01), C(.012, .012, .14, '#3f8f4a', .04, .28, .16, 5)); s.add(g); return g; }); s.add(PR.floor(9, 6, '#dfe8f6').at(36, 0, 0), PR.wall(9, 5, '#8a9ac0', 36, -2.4), PR.door(37.7, 0, -2.3, 0, { c: '#4a7a8a', open: .8 }), PR.xmas(33.4, -1.4, { h: 2, seed: 102 })); const psnow = snowf(s, 60, 8, 4.4, 4, 36, 0);
    const gb = s.prop('gb', G(gravyB('#ffffff'), sign('£2 A POUR', .5, .15, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .01 }, 0, .28, 0), R(.2, .26, .14, '#8a8d96', .42, 0, 0, .02), B(.08, .012, .02, '#1b1626', .42, .2, .075))); gb.scale.setScalar(1.6); gb.at(46, .82, .1); s.add(PR.floor(5, 4, '#c8a878').at(46, 0, 0), PR.wall(5, 5, '#4a7a8a', 46, -1.2), PR.table(1.8, .9, .8, '#a5714a', { x: 46, z: 0 }), gb); const coins = N(6, i => { const m = C(.05, .05, .016, '#ffd23f', 0, -9, 0, 12); s.add(m); return m; });
    const spr = s.prop('spr', G(sprouts(14, .14), ...N(5, i => R(.16, .01, .08, '#4fc06a', -.1 + i * .05, .2 + i * .012, .02 * i, .003).ry(i))), [0, .02, .12, 0, 0, 0, 1]); spr.at(0, -9, 0);
    s.mark('md', -1.3, .35, 40); s.cams.wide = { eye: [.1, 1.8, 5.1], look: [.05, 1.35, -.2], fov: 42 }; s.cam('psn', [36, 1.3, 4.2], [36, .85, 0], 42); s.cam('bs', [24, 1.6, 4.2], [24, 1.3, 0], 42);
    return (t, c) => { if (t > s.wt(10)) spr.visible = false; const st = t > s.wt(7, 'bust') ? 2 : t > s.wt(3, 'turkey') ? 1 : 0; tags.forEach((g, i) => { g.visible = i === st && t > s.wt(2); g.rotation.z = .05 * sin(t * 3); }); if (st === 2) { tk.rotation.z = lerp(tk.rotation.z, .0, 1); } psnow(t); const p = c.on('psn') ? c.cue('psn') : 0; psn.forEach((g, i) => { g.position.set(34.6 + i * .62 + p * .28, .04 * abs(sin(t * 6 + i)), .3 - (i % 2) * .25); g.rotation.z = .08 * sin(t * 6 + i); g.rotation.y = .45; }); coins.forEach((m, i) => { const q = ((t * 1.3 + i / 6) % 1); m.position.set(46.67, 1.9 - q * .75, .1); m.visible = c.on('gb'); m.rotation.x = q * 9; }); const k = c.on('bars') ? eo(cl(c.cue('bars') / .5)) : 0; bar.children.forEach((g, i) => g.scale.y = Math.max(.02, i ? eo(cl((t - s.wt(2, 'borrowed')) / .4)) : k)); };
  },
  shots: `
1 wide push | pe:smug+steeple, mum:worry+rest, dad:sus+cross | #sting ; #tick
.@guy cu pe crash | pe:mogsmirk+tie | #ding
2 ins tk p10 d1.0 crash | - | #ding
.@four cam bs crash | - | !bars ; #coin
.@borrowed cu nan crash | nan:happy+hold=pur+show | #cash
3 cu pe crash | pe:smug+no | #tick
.@turkey ins tk p8 d.95 crash | - | #stamp ; #wah
4 cu pe | pe:focus+write | #scrib
.@stuffing cu mum crash | mum:shock+gasp2 | #scratch
.@parsnips cam psn push | - | !psn ; #squeak ; #wind:.5
5 cu mum crash | mum:cry+beg | #wah
6 ins gb p10 d1.0 crash | - | !gb ; #door
.@renting ins gb p10 d.9 | - | #coin ; #coin@two ; #cash@pour
7 ins tk p8 d1.0 push | - | #clock
.@bust wide crash | dad:shock+headhold, mum:shock, pe:rest+smug | #crash ; #flatline
8 cu dad crash | dad:angry+hips | #tick
9 cu pe crash | pe:smug+pointup | #ding
.@fee cu pe push | pe:money+hold=spr+show | #cash
`,
};
// == garden and farm things
export const hedge = (w, h, d = .6, c = '#2f7d3a', k = 30) => { const r = rng('hd' + w + h + k); return G(R(w, h, d, c, 0, 0, 0, .08), ...N(k, i => S(.06 + .05 * r(), [c, shade(c, 1.16), shade(c, .88)][i % 3], (r() - .5) * w, .1 + r() * (h - .08), i % 4 ? d / 2 - .02 : (r() - .5) * d, 1))); };
export const shears = () => G(...[-1, 1].map(q => G(B(.05, .4, .014, '#dfe5ee', 0, 0, q * .008), C(.022, .026, .26, '#e0383e', 0, -.27, 0, 8)).rz(q * .17)), S(.026, '#3a3d48', 0, 0, .012, 1));
export const crownH = (c = '#ffd23f', r = .12) => G(C(r, r, .05, c, 0, 0, 0, 12, { ds: true }), ...N(7, i => C(0, r * .36, .1, c, cos(i / 7 * TAU) * r * .82, .04, sin(i / 7 * TAU) * r * .82, 5)));
export const gob = () => { const c = '#7a4a2c', b = '#7aa0d8'; const h = G(S(.12, b, 0, 0, 0, 2), C(0, .04, .12, '#ffb02f', 0, 0, 0, 7).rx(PI / 2).at(0, -.02, .14), S(.045, '#e0383e', 0, -.1, .1, 1), S(.036, '#e0383e', 0, -.165, .09, 1), ...[-1, 1].map(q => G(S(.042, '#ffffff', q * .06, .035, .09, 1), S(.02, '#1b1626', q * .063, .035, .126, 1)))).at(0, 1.14, .34); const g = G(...N(9, i => G(R(.15, .56, .03, ['#c8803a', '#8a5230', '#e0a04a'][i % 3], 0, .12, 0, .06), S(.055, '#f4ead0', 0, .66, 0, 1)).rz(-1.25 + i * .3125).at(0, .6, -.3)), S(.38, c, 0, .6, 0, 2).sc(1, .95, 1.1), ...[-1, 1].map(q => R(.08, .36, .44, shade(c, .85), q * .37, .42, -.02, .04)), tube([[0, .78, .22], [0, .95, .36], [0, 1.12, .33]], .075, b), ...[-1, 1].map(q => G(rod([q * .14, .3, .02], [q * .15, .03, .05], .025, '#f0852b'), B(.13, .025, .16, '#f0852b', q * .15, 0, .1))), h); g.head = h; return g; };
// scr 318 puzzle@interview
D3[318] = {
  mood: 'snow', title: "NAN THINKS IT'S\n*HEDGES*", ho: { size: 124 }, end: { mode: 'prob', who: 'you,nan', arm: ['headhold', 'thumbs2'] }, stk: { per: .8 }, music: 'folk*.85', foot: false, look: { key: [1.25, 1.1, .96], sky: [.62, .68, .8], exp: 1.06 },
  cast: { you: ['s6 h:crop/black t:apron/forest/white l:navy', .5, .1, -14, { to: 'nan' }], nan: ['s5 h:bun/white t:dress/lilac lash wr g:gold scarf:red b:.92', -.5, .15, 14, { to: 'you' }], vic: ['s1 h:side/grey t:suit/black/white l:char wr scarf:purple', 21.05, .25, -50, { to: 'you' }], boss: ['s2 h:slick/black t:vest/navy/white/sky l:navy', 60, -.4, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'desk' }] },
  set(s) {
    s.add(PR.floor(60, 30, '#edf3fb').at(20, 0, 0), house(0, -3.4, { w: 4.2, h: 2.7, d: 1.6, c: '#c8705a', roof: '#f4f7fc', door: '#2f5bff' }), hedge(2.0, .85, .5).at(-2.9, 0, -1.5), hedge(2.0, .85, .5).at(2.9, 0, -1.5), PR.xmas(-3.5, -.7, { h: 2.0, seed: 111 }), R(2.0, .09, .3, '#ffffff', -2.9, .83, -1.5, .04), R(2.0, .09, .3, '#ffffff', 2.9, .83, -1.5, .04));
    const sh = s.prop('sh', shears(), [0, .02, .14, 0, 0, 0, 1]); sh.at(0, -9, 0);
    // the queue of clients
    s.add(house(17.6, -4.2, { w: 3.6, h: 2.6, c: '#e8c890', roof: '#f4f7fc', door: '#2f7d3a' }), house(22.4, -4.8, { w: 3.6, h: 2.6, c: '#a8c0d8', roof: '#f4f7fc', door: '#c8202f' })); ['s1 h:bun/white t:dress/pink', 's5 h:bob/grey t:dress/teal', 's2 h:curly/white t:sweater/red', 's1 h:bald/white t:suit/char', 's6 h:bun/grey t:dress/gold', 's2 h:bob/white t:sweater/royal', 's1 h:curly/white t:dress/lilac', 's4 h:bald/white t:sweater/forest', 's1 h:bob/white t:dress/orange', 's3 h:bun/grey t:sweater/mint'].forEach((q, i) => s.extra(q + ' wr', 20.35 + (i % 2) * .55 + Math.floor(i / 2) * .28, -.35 - Math.floor(i / 2) * .62, -22, { act: 'idle' })); s.mark('yo', 19.15, .45, 35);
    // nine feet of Doris, and Doris
    s.add(hedge(3.4, 3.4, .9, '#2f7d3a', 90).at(40, 0, -1.0), R(3.4, .12, .8, '#ffffff', 40, 3.36, -1.0, .05), sign('9 FT', .9, .4, { bg: '#ffffff', c: '#c8202f', font: 'InterX' }, 41.0, 2.4, -.45)); s.extra('s1 h:bun/white t:dress/pink wr', 40.35, .3, 12, { act: 'jump' }); s.mark('dor', 39.35, .15, 150);
    // the topiary
    const g1 = '#2f7d3a', g2 = '#3a9048'; const ch = s.prop('ch', G(hedge(1.5, 1.0, .9, g1, 24).at(.35, 0, 0), hedge(.7, 1.7, .7, g2, 18).at(-.65, 0, 0), C(0, .5, .85, g1, -.65, 1.68, 0, 4).ry(PI / 4), poly([[-.85, 0], [.85, 0], [0, .55]], .9, g2, .35, .98, 0), B(.05, .3, .05, '#ffd23f', -.65, 2.5, 0), B(.2, .05, .05, '#ffd23f', -.65, 2.62, 0), R(.34, .6, .06, '#1f5a2a', .35, 0, .46, .1))); ch.at(50, 0, 0); const swn = () => G(hedge(1.3, .3, .8, '#24652f', 12), S(.55, g2, 0, .72, 0, 2).sc(1.25, .75, .8), ...[-1, 1].map(q => S(.36, g1, -.12, .9, q * .32, 2).sc(1.35, .75, .35)), C(0, .2, .42, g1, -.72, .82, 0, 8).rz(1.0), tube([[.5, .8, 0], [.86, 1.15, 0], [.62, 1.55, 0], [.7, 1.88, 0], [.88, 1.9, 0]], .115, g2), S(.17, g2, .86, 1.9, 0, 2), C(0, .06, .22, '#ff9a2f', 0, 0, 0, 7).rz(-PI / 2).at(1.0, 1.88, 0), ...[-1, 1].map(q => S(.03, '#1b1626', .93, 1.95, q * .13, 1))); const sw = s.prop('sw', swn()); sw.at(54, 0, 0).ry(-.35); s.add(ch, sw, ...[48, 51.7, 56].map((x, i) => PR.xmas(x, -3.2, { h: 2.4 + i * .3, seed: 113 + i })));
    // wasps
    const nest = s.prop('ws', G(rod([-.9, .55, 0], [.9, .62, 0], .06, '#6b4a30'), ...N(5, i => R(.34 + .16 * sin((i + .6) / 5 * PI), .13, .34 + .16 * sin((i + .6) / 5 * PI), i % 2 ? '#c8a26a' : '#b58c52', 0, -.12 + i * .125, 0, .06)), S(.07, '#1b1216', 0, .08, .24, 1))); nest.at(70, 1.35, 0); s.add(nest, PR.wall(7, 5, '#8fc4e8', 70, -2.4), PR.floor(6, 4, '#edf3fb').at(70, 0, 0)); const was = N(9, i => { const m = G(S(.035, '#ffd23f', 0, 0, 0, 1).sc(1.5, 1, 1), B(.022, .05, .05, '#1b1626', 0, -.025, 0), ...[-1, 1].map(q => S(.022, '#ffffff', 0, .035, q * .03, 0))); s.add(m); return m; });
    // the real one rings
    const phn = s.prop('phn', G(R(.98, 1.9, .1, '#1b1626', 0, -.95, 0, .1), PR.monitor((g, w, h, t) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#24346b'); q.addColorStop(1, '#0e1330'); g.fillStyle = q; g.fillRect(0, 0, w, h); block(g, 'A hedge fund', w * .06, h * .16, w * .88, h * .1, { font: 'InterB', c: '#fff' }); block(g, '(a real one)', w * .06, h * .27, w * .88, h * .06, { font: 'InterM', c: '#a8b4e0' }); [['#ff453a', .28], ['#30d158', .72]].forEach(([c, x], i) => { g.fillStyle = c; g.beginPath(); g.arc(w * x, h * .8, w * (.13 + (i ? .015 * sin(t * 12) : 0)), 0, TAU); g.fill(); }); }, 0, -.88, .052, 0, { w: .86, h: 1.76, stand: 0, res: 460 }))); phn.at(80, 1.5, 0); s.add(phn, PR.floor(5, 4, '#a8323a').at(80, 0, 0), PR.wall(5, 5, '#c8505a', 80, -1.2)); s.add(PR.room(6, 5, 4, { f: '#23294a', w1: '#1b2140', skirt: '#0e1330' }).at(60, 0, 0), PR.win(60, 1.2, -2.42, 0, { w: 4.2, h: 2.0, night: 1, city: 1 }), PR.desk(60, .35, { w: 1.8, c: '#2a2d36' }), PR.swivel(60, -.5), ...[-1, 1].map(q => PR.monitor(PR.chart({ up: 1, seed: 4 + q }), 60 + q * .72, .74, .35, -q * .3 + PI * 0, { w: .56, h: .36 })));
    // business is good
    const vn = G(hedge(1.6, .6, .5).at(0, 0, 0)); s.add(swn().at(91.5, 0, -1.3).ry(-.3), hedge(5, 1.0, .6, '#2f7d3a', 60).at(90, 0, -2.4), house(88.4, -5, { w: 3.6, h: 2.8, c: '#c8705a', roof: '#f4f7fc' }), PR.floor(12, 10, '#edf3fb').at(90, 0, 0), sign('HEDGE FUND', 2.0, .55, { bg: '#ffffff', c: '#2f7d3a', font: 'Lilita' }, 90, 2.55, -1.9), ...[-1, 1].map(q => B(.07, 2.4, .07, '#6b4a30', 90 + q * .8, 0, -1.98))); s.mark('ok', 90.0, .2, 0); s.mark('nk', 88.9, -.35, 20); s.mark('vk', 91.05, -.35, -20);
    const sn = [0, 20, 40, 52, 90].map(x => snowf(s, 34, 8, 4.4, 5, x, 0)); s.cams.wide = { eye: [.05, 1.75, 5.0], look: [0, 1.4, -.4], fov: 42 }; s.cam('qu', [19.3, 1.9, 5.4], [20.3, 1.35, -1], 46); s.cam('do', [40, 1.6, 6.2], [40, 1.75, -.5], 44); s.cam('bz', [90, 1.75, 5.0], [90, 1.55, -.5], 44);
    return (t, c) => { sn.forEach(f => f(t)); was.forEach((m, i) => { const a = t * (2.6 + i * .3) + i * 1.7, r = .45 + .1 * (i % 3); m.position.set(70 + cos(a) * r, 1.6 + .28 * sin(a * 1.3 + i), .15 + sin(a) * r * .5); m.rotation.y = -a; }); phn.rotation.z = c.on('ring') ? .05 * sin(t * 50) : 0; };
  },
  shots: `
1 wide push | nan:happy+rest, you:smile+rest | #ding
.@told cu nan crash | nan:star+clap | #boing
.@shears ins sh p4 d1.15 crash | nan:proud+hold=sh+show | #clink ; #spark
2 cu nan crash | nan:proud+drop+clap | #church:.4
3 cu you crash | you:worry+stop | #scratch
4 cu nan crash | nan:wow+gasp | #ding
.@nine cam do crash | you:at>50/9 | #boom
5 cam qu crash | you:at>yo+shock+gasp2, vic:smile+rest | #whoosh ; #ding
.@eleven cam qu d.85 | you:at>yo+scared+headhold | pop:11 CLIENTS~yellow~360~220 ; #count
6 cu vic crash | vic:smile+steeple | #church:.5
7 cu you crash | you:nerv+shrug | #tick
8 cu vic crash | vic:flat+point | #tick
.@wasps ins ws p0 d1.05 crash | - | #buzz ; #sting
9 cu you crash | you:worry+scratch | #tick
.@Doris's cam do crash | you:at>dor+focus+reach | #clink ; #zap
.@church ins ch p6 d.78 crash | - | #clink ; #church:.4
.@swan ins sw p4 d.78 crash | - | #clink ; #spark
.@cries cu vic crash | vic:cry+heart | #heart
10 ins phn p0 d.95 crash | - | !ring ; #ring
11 cu boss push | boss:smug+phone2 | #tick
12 cu you crash | you:at>ok+smug+phone2, nan:at>nk+proud+clap, vic:at>vk+happy+cheer | #ding
.@already cam bz crash | you:proud+hips, nan:proud+clap, vic:happy+cheer | #cheer ; #fanfare
`,
};
// scr 319 puzzle@questions
D3[319] = {
  mood: 'nightin', title: "THERE'S A RUN ON\n*THE GRAVY*", ho: { size: 116 }, end: { mode: 'hire', who: 'mum,nan', arm: ['headhold', 'hips'] }, stk: { per: .8 }, music: 'epic*.8', foot: false, look: { key: [1.3, 1.0, .7], sky: [.36, .36, .42], exp: 1.1, bloom: .5 },
  cast: { st: ['s2 h:side/brown t:sweater/gold l:tan mo:brown w:1.12 hat:crown/red', -1.02, .55, 72, { base: 'sit', seat: .47, to: 'mum', arm: 'desk' }], dad: ['s2 h:bald/brown t:shirt/royal l:navy hat:crown/green', 1.02, .55, -72, { base: 'sit', seat: .47, to: 'st', arm: 'desk' }], jean: ['s2 h:curly/ginger t:dress/teal lash ear:gold lips:red hat:crown/pink', -1.02, -.65, 72, { base: 'sit', seat: .47, to: 'dad', arm: 'desk' }], kid: ['s2 h:spiky/blond t:sweater/red b:.8 hat:crown/blue', 1.02, -.65, -72, { base: 'sit', seat: .56, to: 'st', arm: 'desk' }], mum: ['s2 h:bob/chest t:sweater/cream lash hat:crown/purple', 0, -2.05, 0, { base: 'sit', seat: .47, to: 'cam', arm: 'desk' }], nan: ['s1 h:bun/white t:dress/purple lash wr g:gold ear:gold w:1.05', 40, -1.2, 0, { to: 'cam' }] },
  set(s) {
    const lv = t => { const K = [[-1, 100], [s.wt(4, 'Dad'), 100], [s.wt(4, 'extra'), 78], [s.wt(4, 'lot'), 74], [s.wt(4, 'lot') + .7, 38], [s.wt(4, 'Somebody\'s'), 34], [s.u[3].e, 14], [s.u[6].s, 9], [s.u[6].s + .8, 0], [99, 0]]; let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const [a, b] = [K[i], K[i + 1]]; return lerp(a[1], b[1], cl((t - a[0]) / Math.max(.01, b[0] - a[0]))); };
    s.add(PR.room(6.6, 8, 4.4, { f: '#3a2418', w1: '#1f4038', skirt: '#c8a04a', rail: '#c8a04a', z0: -.8 }), PR.table(1.35, 3.5, .74, '#5a3420', { z: -.5 }), Q(1.3, 3.44, '#fbf6ea', 0, .747, -.5).rx(-PI / 2), Q(.34, 3.44, '#8a1f2f', 0, .751, -.5).rx(-PI / 2), turkey(1.0).at(0, .755, -1.35), sprouts(12, .14).at(.02, .755, .92), ...[[-.42, .55], [.42, .55], [-.42, -.65], [.42, -.65]].map(([x, z], i) => G(PR.plate(.17), S(.05, '#e8c878', -.05, .05, .02, 1), S(.05, '#e8c878', .05, .05, -.02, 1), S(.03, '#6aa53a', .0, .05, .07, 1)).at(x, .755, z)), ...[-.75, .55].map(z => G(C(.02, .05, .2, '#d9a92f', 0, 0, 0, 8), candle(.2).at(0, .19, 0)).at(z > 0 ? -.13 : .13, .755, z)), PR.pend(0, 4.2, -.4, { c: '#c8a04a', r: .42 }), ...[-1, 1].map(q => PR.win(q * 1.9, 1.6, -4.72, 0, { w: 1.1, h: 1.7, night: 1 })), PR.xmas(-2.5, -3.6, { h: 2.6, seed: 121 }), hearth(2.45, -3.9, { c: '#5a4a48', n: 3 }));
    const gj = s.prop('gj', G(gravyB('#ffffff'))); gj.scale.setScalar(1.5); gj.at(0, .755, .1).ry(.4); s.add(gj);
    // the gravy, up close, with its price ticker
    const big = s.prop('big', G(gravyB('#ffffff'))); big.scale.setScalar(4.2); big.at(20, .8, .2); s.add(big, PR.table(2.6, 1.4, .8, '#5a3420', { x: 20, z: 0 }), PR.floor(6, 5, '#3a2418').at(20, 0, 0), PR.wall(7, 6, '#1f4038', 20, -1.6), PR.digi(t => `GRAVY ${Math.round(lv(t))}%`, 1.7, .42, 20, 2.0, -.8, 0, { c: '#ffd23f' })); const lvl = C(.13, .1, .012, '#6b3a1c', 0, 0, 0, 14).sc(1.25, 1, .62); big.add(lvl); s.prop('bx', G(B(1.7, 1.7, .4, '#000000@0'))).at(20, .85, 0); s.p.bx.visible = false;
    // a mug of it
    const mg = s.prop('mg', G(C(.3, .27, .62, '#c8202f', 0, 0, 0, 18, { ds: true }), T(.16, .045, '#c8202f', .36, .32, 0, 12), sign('MUG', .34, .16, { bg: '#c8202f', c: '#ffffff', d: .001 }, 0, .3, .29))); mg.at(30, .8, .1); const gr = C(.28, .25, .5, '#6b3a1c', 0, .05, 0, 18); mg.add(gr); const jet = C(.045, .05, 1.3, '#7a4422', 30, 1.0, .1, 10); s.add(mg, jet, PR.table(2.2, 1.2, .8, '#5a3420', { x: 30, z: 0 }), PR.floor(6, 5, '#3a2418').at(30, 0, 0), PR.wall(7, 6, '#8a1f2f', 30, -1.4), PR.mug(29.25, .8, -.1, { h: .3, c: '#ffd23f' }), PR.mug(30.85, .8, -.2, { h: .36, c: '#2f5bff' }));
    // the dry end of the table
    const pt = s.prop('pt', G(C(.62, .45, .05, '#f4f1ec', 0, 0, 0, 22), ...N(6, i => S(.15, ['#e8c878', '#d9b464'][i % 2], cos(i * 1.05) * .3, .15, sin(i * 1.05) * .22, 1).sc(1.15, .8, .9)), S(.15, '#f0d48a', 0, .3, 0, 1).sc(1.15, .8, .9))); pt.at(60, .8, .1); s.add(pt, PR.table(2.2, 1.2, .8, '#5a3420', { x: 60, z: 0 }), PR.floor(6, 5, '#3a2418').at(60, 0, 0), PR.wall(7, 6, '#4a5268', 60, -1.4)); const tw = G(...N(7, i => T(.1 + i * .012, .014, '#c8a878', 0, i * .02, 0, 12).rx(PI / 2))); tw.scale.setScalar(1.6); s.add(tw);
    // nan and the reserve
    const jug = s.prop('jug', gravyB('#ffd23f'), [0, -.3, .2, 0, 0, 0, 1]); jug.scale.setScalar(1.5); jug.at(0, -9, 0); s.add(PR.floor(9, 8, '#3a2418').at(40, 0, 0), PR.wall(10, 7, '#1f4038', 40, -3.2), Q(1.5, 2.7, '#fff0c0!', 40, 1.35, -3.12), ...[-1, 1].map(q => B(.14, 2.8, .2, '#f4ead8', 40 + q * .8, 0, -3.1)), B(1.8, .16, .2, '#f4ead8', 40, 2.76, -3.1)); const boe = s.prop('boe', G(...[-1.75, -1.15, 1.15, 1.75].map(x => pillar(x, -.2, 3.0, '#f1e8d4', .17)), R(4.3, .42, .7, '#f1e8d4', 0, 3.0, -.2, .02), poly([[-2.2, 0], [2.2, 0], [0, .85]], .6, '#e6dabf', 0, 3.42, -.2), sign('BANK OF ENGLAND', 3.6, .34, { bg: '#f1e8d4', c: '#3a2418', font: 'Serif', d: .02 }, 0, 3.21, .17), R(4.6, .16, 1.3, '#e6dabf', 0, 0, .1, .02))); boe.at(40, -9, -1.5); s.add(boe); s.mark('up', 40, -.75, 0, .16);
    s.cams.wide = { eye: [0, 2.35, 4.9], look: [0, 1.15, -.9], fov: 42 }; s.cam('bo', [40, 1.35, 5.8], [40, 2.1, -1], 46); s.cam('en', [40, .8, 3.2], [40, 1.35, -1], 44);
    return (t, c) => { if (t > s.wt(12)) jug.visible = false; const v = lv(t) / 100; lvl.position.y = .03 + .115 * v; lvl.visible = v > .01; const k = cl((t - s.wt(4, "Somebody's")) / 1.4); gr.scale.y = Math.max(.02, k); jet.visible = k < 1; big.rotation.z = c.on('shake') ? .04 * sin(t * 18) : 0; const b = c.on('boe') ? back(cl(c.cue('boe') / .5)) : 0; boe.position.y = c.on('boe') ? -4.6 * (1 - b) : -9; const w = c.on('dry') ? c.cue('dry') : 0; tw.position.set(59.0 + w * .55, .95, .55); tw.rotation.z = -w * 5; };
  },
  shots: `
1 ins bx p6 d1.0 push | - | #boom ; #wind:.4
2 wide push | st:smile+eat, dad:happy+eat, jean:smile+eat, kid:happy+eat, mum:happy+rest | #sleigh:.6
.@Uncle cu st crash | st:sus+chin | #tick
3 cu st push | st:sus+point>dad | #clock
.@all ins bx p10 d.85 crash | - | #sting
4 wide crash | *:shock+desk | #scratch
.@Dad cu dad crash | dad:nerv+reach | #tick
.@Auntie cu jean crash | jean:evil+reach | #ding
.@lot#1 ins bx p10 d.85 crash | - | !shake ; #splash
.@Somebody's ins mg p6 d1.0 crash | - | #bubble ; #splash
5 cu mum crash | mum:nerv+stop2 | #gasp
6 cu mum push | mum:scared+headhold | #sting
7 wide crash shake | st:rage+reach, dad:rage+reach, jean:rage+reach, kid:rage+reach, mum:cry+headhold | #siren:.6 ; #crash
.@gone ins bx p12 d.8 crash | - | #flatline
.@dry ins pt p10 d1.0 crash | - | !dry ; #wind
8 cu dad push | dad:sad+droop | #heart
.@thought cu kid crash | kid:shock+headhold | #boom
9 cam en crash | nan:flat+hold=jug+show | #door ; #thud
.@jug ins jug p6 d1.0 crash | nan:flat+hold=jug+show | #spark
10 cu nan crash | nan:angry+hold=jug+show | #gavel
.@Down cu nan d.8 crash | nan:rage+hold=jug+show | #gavel ; #thud
11 cam en push | nan:at>up+proud+hold=jug+show | #riser
.@Bank cam bo crash | nan:at>up+proud+hold=jug+show | !boe ; #boom ; #fanfare
`,
};
// scr 320 market
D3[320] = {
  mood: 'day', title: 'DAD BOUGHT THE\n*TURKEY IN JULY*', ho: { size: 120 }, end: { mode: 'market', who: 'dad,kid', arm: ['cheer', 'clap'] }, stk: { per: .8 }, music: 'folk*.85', foot: false, look: { key: [1.25, 1.1, .9], exp: 1.08 },
  cast: { dad: ['s2 h:side/brown t:polo/orange/white l:tan mo:brown w:1.1', 20.55, .1, -8, { to: 'cam' }], kid: ['s2 h:curly/chest t:sweater/royal l:navy b:.74', 41.35, .3, -40, { to: 'cam' }], man: ['s4 h:crop/black t:polo/forest/white l:char hat:cap/forest', 40.55, -1.25, -10, { to: 'cam' }], mum: ['s2 h:bob/ginger t:sweater/mint lash hat:crown/pink', 58.8, -.55, 25, { base: 'sit', seat: .47, to: 'gary', arm: 'eat' }] },
  set(s) {
    // July
    s.add(PR.floor(14, 12, '#7cc04a').at(20, 0, 0), PR.wall(18, 10, '#7fd0ff', 20, -5), S(.85, '#ffe04a!', 22.0, 4.4, -4.8, 2), ...N(9, i => B(.62, 1.1, .06, i % 2 ? '#d9a55a' : '#c8924a', 17.4 + i * .66, 0, -2.6)), PR.cloud(18.4, 4.0, -4.4, .7), G(C(.03, .03, 1.5, '#6b4a30', 0, 0, 0, 7), sign('TURKEY £31', 1.15, .46, { bg: '#ffffff', c: '#c8202f', font: 'Lilita' }, 0, 1.4, .03)).at(19.52, 0, -.35), ...N(3, i => G(C(.012, .012, .3, '#3f8f4a', 0, 0, 0, 5), S(.09, ['#ff7ab0', '#ffd23f', '#ff8a4a'][i], 0, .34, 0, 1)).at(21.5 + i * .3, 0, -1.6 + i * .3)));
    // the price
    const gp = s.prop('gp', G(R(1.9, 1.75, .07, '#2a2d36', 0, -.87, -.05, .05), PR.monitor((g, w, h, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e4dcc8'; g.lineWidth = 2; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(w * .06, h * i / 5); g.lineTo(w * .94, h * i / 5); g.stroke(); } const k = cl((t - s.wt(2, "They're")) / .9); const X = q => w * (.08 + q * .84), Y = v => h * (.86 - (v - 25) / 60 * .66); g.lineWidth = w * .018; g.strokeStyle = '#c8202f'; g.beginPath(); for (let i = 0; i <= 40 * Math.max(.02, k); i++) { const q = i / 40; const v = 31 + 49 * Math.pow(q, 1.6) + 2.2 * sin(q * 22); i ? g.lineTo(X(q), Y(v)) : g.moveTo(X(q), Y(v)); } g.stroke(); g.strokeStyle = '#2f9d55'; g.setLineDash([w * .04, w * .025]); g.beginPath(); g.moveTo(X(0), Y(31)); g.lineTo(X(1), Y(31)); g.stroke(); g.setLineDash([]); block(g, 'JUL', w * .05, h * .9, w * .2, h * .07, { font: 'InterB', c: '#6b6f7e', al: 'left' }); block(g, 'DEC', w * .78, h * .9, w * .18, h * .07, { font: 'InterB', c: '#6b6f7e' }); block(g, 'DAD PAYS £31', w * .4, h * .812, w * .52, h * .075, { font: 'InterX', c: '#2f9d55' }); if (k >= 1) block(g, '£80', w * .56, h * .06, w * .38, h * .17, { font: 'Anton', c: '#c8202f' }); }, 0, -.8, 0, 0, { w: 1.76, h: 1.6, stand: 0, res: 480 }))); gp.at(30, 1.5, 0); s.add(gp, PR.floor(6, 4, '#5aa8d8').at(30, 0, 0), PR.wall(6, 6, '#7fd0ff', 30, -1.2));
    // the contract, all of it
    const kt = s.prop('kt', G(B(1.5, 2.0, .02, '#fffdf2', 0, -1.0, 0), PR.monitor((g, w, h, t) => { g.fillStyle = '#fffdf2'; g.fillRect(0, 0, w, h); block(g, 'FORWARD CONTRACT', w * .06, h * .05, w * .88, h * .09, { font: 'Serif', c: '#1b1626' }); [['1 turkey', .2], ['Price today: £31', .31], ['Pay on: 24 December', .42]].forEach(([x, y]) => block(g, x, w * .08, h * y, w * .84, h * .075, { font: 'InterB', c: '#1b1626', al: 'left' })); block(g, 'Dad', w * .52, h * .82, w * .4, h * .12, { font: 'Pacifico', c: '#1f3fae' }); g.fillStyle = '#1b1626'; g.fillRect(w * .5, h * .94, w * .42, h * .004); const on = t > s.wt(4, "didn't") - .05; if (on) { g.fillStyle = '#ffe36a'; g.fillRect(w * .06, h * .565, w * .88, h * .075); } block(g, 'Delivery: physical', w * .08, h * (on ? .575 : .585), w * (on ? .8 : .3), h * (on ? .055 : .024), { font: 'InterB', c: on ? '#c8202f' : '#8a8d96', al: 'left' }); }, 0, -.97, .012, 0, { w: 1.42, h: 1.92, stand: 0, res: 520 }))); kt.at(35, 1.5, 0); s.add(kt, PR.floor(6, 4, '#a5714a').at(35, 0, 0), PR.wall(6, 6, '#c8925a', 35, -1.2)); const mg = s.prop('mg', G(C(.13, .12, .3, '#ffffff', 0, -.15, 0, 16), T(.08, .022, '#ffffff', .15, 0, 0, 10), sign('TURKEY\nGENIUS', .2, .17, { bg: '#ffffff', c: '#c8202f', font: 'Lilita', d: .001 }, 0, 0, .127)), [0, .02, .13, 0, 0, 0, 1]); mg.at(0, -9, 0);
    // the front door, on Christmas Eve
    s.add(PR.room(7, 5, 4, { f: '#a5714a', w1: '#e8b86a', skirt: '#f4ead8', front: 0 }).at(40, 0, 0), Q(1.5, 2.4, '#bfe0ff!', 40.4, 1.2, -2.38), ...[-1, 1].map(q => B(.12, 2.5, .2, '#f4ead8', 40.4 + q * .8, 0, -2.36)), B(1.72, .14, .2, '#f4ead8', 40.4, 2.42, -2.36), PR.xmas(37.7, -1.5, { h: 2.4, seed: 131 }), T(.24, .06, '#2f7d3a', 40.4, 2.95, -2.3, 14)); const clip = s.prop('clip', G(R(.3, .4, .02, '#7a4a2a', 0, -.2, 0, .01), B(.26, .33, .004, '#ffffff', 0, -.19, .012), B(.1, .04, .02, '#c9ccd4', 0, .15, .014), ...N(4, i => B(.18, .012, .002, '#8a8d96', 0, .08 - i * .06, .016))), [0, .02, .12, 0, 0, 0, 1]); clip.at(0, -9, 0);
    const crate_ = G(...[-1, 1].flatMap(q => N(4, i => B(1.1, .16, .04, '#d9a55a', 0, .06 + i * .24, q * .42))), ...[-1, 1].flatMap(q => N(4, i => B(.04, .16, .84, '#c8924a', q * .54, .06 + i * .24, 0))), ...[-1, 1].flatMap(a => [-1, 1].map(b => B(.07, 1.0, .07, '#b07a3a', a * .52, 0, b * .4)))); crate_.at(39.25, 0, -.35); s.add(crate_); const gary = s.prop('gary', gob()); s.add(gary); const hat = crownH('#c8202f', .125); hat.position.set(0, .1, 0); gary.head.add(hat);
    // dinner
    s.add(PR.room(7.4, 6, 4.2, { f: '#7a4a32', w1: '#c8505a', skirt: '#f4ead8' }).at(60, 0, 0), PR.table(2.7, 1.2, .74, '#6b4028', { x: 60, z: .3 }), Q(2.62, 1.14, '#fbf6ea', 60, .747, .3).rx(-PI / 2), Q(2.62, .3, '#1f6b3c', 60, .751, .3).rx(-PI / 2), ...[-.8, .8].map(x => G(R(.72, .04, .72, '#d9a55a', 0, 0, 0, .01), PR.pizza(.32).at(0, .045, 0)).at(60 + x, .755, .42)), ...[-1.2, 0, 1.2].map(x => PR.plate(.16).at(60 + x, .755, -.05)), crk().at(60.0, .8, .55), PR.win(58.0, 1.5, -2.92, 0, { w: 1.2, h: 1.4, sky: ['#cfe0ee', '#ffffff'] }), PR.xmas(62.7, -1.9, { h: 2.7, seed: 132 }), PR.stool(60, -.55, { h: .42, c: '#c8202f', r: .26 })); s.mark('ds', 61.2, -.55, -25); s.mark('ks', 60.0, -9, 0);
    const conf = N(24, i => { const m = B(.05, .05, .01, ['#ffd23f', '#5fb0ff', '#ff7ab0', '#4fc06a'][i % 4], 0, -9, 0); s.add(m); return m; });
    s.cams.wide = { eye: [20, 1.7, 5.0], look: [20, 1.55, -.4], fov: 42 }; s.cam('dr', [39.9, 1.75, 4.9], [39.95, 1.3, -.6], 44); s.cam('di', [60, 1.85, 4.9], [60, 1.35, -.2], 42);
    return (t, c) => { const din = t >= s.u[10].s - .05; hat.visible = din; const out = c.on('alive'); const q = out ? back(cl(c.cue('alive') / .35)) : 0; if (din) { gary.position.set(60, .42, -.55); gary.rotation.y = .15 * sin(t * 1.4); } else { gary.position.set(39.25, out ? .02 + .3 * q : -2.2, -.35); gary.rotation.y = .3 + .25 * sin(t * 2.2); } gary.head.position.z = .34 + .05 * Math.max(0, sin(t * 7)); gary.head.rotation.z = .12 * sin(t * 2.3); const w = out && !din ? c.cue('alive') : -1; conf.forEach((m, i) => { const a = i * 2.4, v = .9 + (i % 5) * .2; m.position.set(39.25 + cos(a) * v * w, w > 0 && w < 1.6 ? 1.2 + 2.2 * w - 2.4 * w * w + (i % 3) * .1 : -9, -.2 + sin(a) * v * w * .5); m.rotation.set(t * 5 + i, t * 3, 0); }); };
  },
  shots: `
1 wide push | dad:smug+hips | #ding ; #cash
.@July cu dad crash | dad:mogsmirk+thumbs | #spark
.@everyone cu dad push | dad:proud+megaphone | #horn:.5
2 cu dad crash | dad:star+cheer | #coin
.@They're ins gp p0 d.72 crash | - | #slideup ; #wrong
3 ins gp p0 d.66 push | - | #tick
.@fix ins kt p0 d.7 crash | - | #stamp
.@forward ins kt p0 d.62 crash | - | pop:FORWARD~green~330~200 ; #ding
4 cu dad crash | dad:proud+pointup | #spark
.@mug ins mg p2 d1.2 crash | dad:proud+hold=mg+show | #ding
.@didn't ins kt p-2 d.5 crash | - | #sting ; #zap
5 cam dr crash | dad:at>41.1/-.1/-35+happy+drop+rest, kid:at>9/-9, man:flat+hold=clip+show | #bell ; #door
6 cu man crash | man:flat+hold=clip+show | #tick
.@Sign cu man d.85 | man:flat+hold=clip+show | #scrib
7 cam dr crash | dad:shock+gasp2, man:flat | !alive ; #crash ; #boing
.@alive ins gary p0 d1.0 crash | - | #quack ; #sting
8 cu kid crash | kid:at>40.45/.55/-30+star+pray | #heart
9 cu dad crash | dad:angry+stop2 | #scratch
.@name cu dad d.85 | dad:rage+stop2 | #thud
10 cu kid crash | kid:happy+cheer | #cheer:.6 ; #quack
11 cam di crash | dad:at>ds+sit=.47+flat+desk, kid:at>58.75/.75/50+stand+happy+clap, mum:happy+eat | #sleigh ; #quack
.@paper ins gary p2 d.85 crash | - | #boing
.@pizza cam di d.85 crash | dad:flat+eat | #ding
12 cu dad push | dad:nerv+shrug | #badum
`,
};
// scr 321 prob@SimplyTK
D3[321] = {
  mood: 'nightin', title: "UNCLE STEVE'S\n*STOCK TIP*", ho: { size: 122 }, end: { mode: 'prob', who: 'q,st', arm: ['steeple', 'pointup'] }, stk: { per: .8 }, music: 'funk*.8', look: { key: [1.25, 1.0, .78], sky: [.44, .42, .5], exp: 1.12 },
  cast: { st: ['s2 h:bald/brown t:sweater/orange l:tan mo:brown w:1.18 hat:crown/yellow', -.72, -.35, 32, { base: 'sit', seat: .47, to: 'q', arm: 'eat' }], q: ['s4 h:bob/black t:turtle/navy l:char lash g:gold firm:CITADEL', .74, -.35, -32, { base: 'sit', seat: .47, to: 'st', arm: 'desk' }], kid: ['s2 h:curtain/chest t:sweater/teal l:navy hat:crown/red', 0, -1.0, 0, { base: 'sit', seat: .47, to: 'st', arm: 'desk' }] },
  set(s) {
    s.add(PR.room(7, 6, 4.2, { f: '#5a3a4a', w1: '#4a3a78', skirt: '#d8c8e8', rail: '#d8c8e8' }), PR.table(1.0, 1.0, .74, '#6b4028', { r: 1, z: .15 }), C(.98, .98, .01, '#fbf6ea', 0, .741, .15, 24), PR.plate(.18).at(-.45, .752, .1), PR.plate(.18).at(.45, .752, .1), PR.plate(.16).at(0, .752, -.35), G(S(.06, '#c8803a', -.03, .05, 0, 1), S(.04, '#6aa53a', .06, .05, .03, 1), S(.04, '#6aa53a', .04, .05, -.05, 1)).at(-.45, .755, .1), turkey(.8).at(0, .752, .5), ...[-.24, .24].map(x => G(C(.02, .05, .15, '#d9a92f', 0, 0, 0, 8), candle(.2).at(0, .14, 0)).at(x, .752, -.02)), PR.pint(-.8, .752, .35), PR.pint(-.68, .752, .5, { full: 0 }), PR.xmas(2.5, -1.9, { h: 2.6, seed: 141 }), PR.win(-1.7, 1.45, -2.92, 0, { w: 1.4, h: 1.5, night: 1 }), PR.armchair(-2.6, -1.5, { c: '#c8505a', ry: .5 }), PR.pend(0, 4.0, 0, { c: '#ffb02f', r: .34 }));
    // eleven years of it
    const T_ = ['Fax machines', 'Pagers', 'Phone boxes', 'Video tapes', 'Fidget spinners', 'Phone books', 'Dial-up', 'Dodo futures', 'MiniDiscs', 'Umbrellas, Dubai', 'Sundials']; const lb = s.prop('lb', G(R(1.9, 2.5, .07, '#6b4a30', 0, -1.25, -.05, .05), PR.monitor((g, w, h, t) => { g.fillStyle = '#1f4038'; g.fillRect(0, 0, w, h); block(g, "STEVE'S TIPS", w * .1, h * .025, w * .8, h * .09, { font: 'Lilita', c: '#ffd23f' }); const a = s.wt(1, 'never') - .1, b = s.wt(1, 'eleven') + .3; T_.forEach((x, i) => { const y = h * (.135 + i * .077); block(g, String(2015 + i), w * .05, y, w * .15, h * .05, { font: 'Mono', c: '#a8c8b8', al: 'left' }); block(g, x, w * .24, y, w * .56, h * .054, { font: 'InterB', c: '#ffffff', al: 'left' }); if (t > lerp(a, b, i / 10)) { g.strokeStyle = '#ff5a4a'; g.lineWidth = w * .016; g.lineCap = 'round'; const X = w * .89, Y = y + h * .026, r = h * .018; g.beginPath(); g.moveTo(X - r, Y - r); g.lineTo(X + r, Y + r); g.moveTo(X + r, Y - r); g.lineTo(X - r, Y + r); g.stroke(); } }); }, 0, -1.17, 0, 0, { w: 1.76, h: 2.34, stand: 0, res: 440 }))); lb.at(20, 1.6, 0); s.add(lb, PR.floor(6, 4, '#5a3a4a').at(20, 0, 0), PR.wall(6, 6, '#c8703a', 20, -1.2));
    // always wrong, turned upside down
    const gp = s.prop('gp', G(R(1.96, 2.0, .07, '#1b1626', 0, -1.0, -.05, .05), PR.monitor((g, w, h, t) => { g.fillStyle = '#0e1430'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, h * i / 6); g.lineTo(w, h * i / 6); g.stroke(); } const a = s.wt(5) - .1, o = s.wt(5, 'just') - .15; const L = (c, sg, k) => { g.lineWidth = w * .022; g.strokeStyle = c; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 44 * k; i++) { const q = i / 44, y = h * (.5 - sg * (q * .33 + .022 * sin(q * 26))); i ? g.lineTo(w * (.06 + q * .88), y) : g.moveTo(w * (.06 + q * .88), y); } g.stroke(); }; L('#ff5a4a', -1, cl((t - a) / 1.8)); block(g, 'DOING WHAT STEVE SAYS', w * .06, h * .9, w * .88, h * .07, { font: 'InterB', c: '#ff8a7a' }); if (t > o) { L('#4be08a', 1, cl((t - o) / .7)); block(g, 'DOING THE OPPOSITE', w * .06, h * .035, w * .88, h * .08, { font: 'InterX', c: '#4be08a' }); } }, 0, -.93, 0, 0, { w: 1.82, h: 1.86, stand: 0, res: 460 }))); gp.at(30, 1.55, 0); s.add(gp, PR.floor(6, 4, '#24345a').at(30, 0, 0), PR.wall(6, 6, '#2f4a8a', 30, -1.2));
    const cn = s.prop('cn', G(C(.62, .62, .1, '#ffd23f', 0, -.05, 0, 28).rx(PI / 2), T(.56, .035, '#d9a02f', 0, 0, .05, 28), sign('50%', .74, .42, { bg: '#ffd23f', c: '#8a5a12', font: 'Anton', d: .001 }, 0, 0, .062), sign('50%', .74, .42, { bg: '#ffd23f', c: '#8a5a12', font: 'Anton', d: .001 }, 0, 0, -.062, PI))); cn.at(40, 1.5, 0); s.add(cn, PR.floor(6, 4, '#7a2f4a').at(40, 0, 0), PR.wall(6, 6, '#c8486a', 40, -1.4));
    // the desk
    const bt = s.prop('bt', G(R(1.1, .2, .8, '#2a2d36', 0, 0, 0, .05), C(.3, .3, .06, '#8a1f2a', 0, .2, 0, 20))); const cap = C(.26, .27, .14, '#ff3a3a', 0, .24, 0, 20); const lab_ = sign('SELL', .34, .16, { bg: '#ff3a3a', c: '#ffffff', font: 'Anton', d: .001 }, 0, .142, 0).rx(-PI / 2); cap.add(lab_); bt.add(cap); bt.at(50, .8, .1); s.add(bt, PR.table(2.4, 1.2, .8, '#c8a57a', { x: 50, z: 0 }), PR.floor(6, 5, '#24345a').at(50, 0, 0), PR.wall(6, 6, '#3a5a9a', 50, -1.6)); const hnd = G(R(.16, .12, .2, '#b87a52', 0, -.06, 0, .05), C(.034, .03, .2, '#b87a52', 0, -.2, .0, 8), R(.2, .2, .34, '#24346b', 0, -.06, -.26, .06)); s.add(hnd);
    // the glass office
    s.add(PR.room(6.6, 5, 4.2, { f: '#3a4468', w1: '#dfe6f2', skirt: '#24346b' }).at(60, 0, 0), sign('CITADEL', 2.3, .46, { bg: '#0b2a5b', c: '#ffffff', d: .03 }, 60, 3.25, -2.4), sign('ASK STEVE.\nDO THE OPPOSITE.', 1.5, .6, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .03 }, 60, 2.45, -2.4), PR.desk(60, .35, { w: 1.7, c: '#c8a57a' }), PR.swivel(60, -.5, { c: '#c8202f' }), ...[-1, 1].map(q => PR.monitor(PR.chart({ up: q > 0, c: q > 0 ? '#4be08a' : '#ff5a4a', seed: 5 + q }), 60 + q * .62, .74, .3, -q * .25, { w: .5, h: .34 })), PR.win(57.8, 1.3, -2.42, 0, { w: 1.2, h: 1.6, city: 1 }), PR.win(62.2, 1.3, -2.42, 0, { w: 1.2, h: 1.6, city: 1 })); const nb = s.prop('nb', G(sign('NO BOOKS\nNO NEWS\nNO LEARNING', 1.5, 1.2, { bg: '#ffffff', c: '#c8202f', font: 'InterX', d: .03 }, 0, 0, 0))); nb.at(70, 1.55, 0); s.add(nb, PR.floor(6, 4, '#3a4468').at(70, 0, 0), PR.wall(6, 6, '#8aa0c8', 70, -1.2)); s.mark('of', 60, -.45, 0);
    const up4 = s.prop('up4', G(R(1.96, 1.7, .07, '#1b1626', 0, -.85, -.05, .05), PR.monitor((g, w, h, t) => { g.fillStyle = '#0c2a1c'; g.fillRect(0, 0, w, h); const k = cl((t - s.wt(12)) / 1.0); g.lineWidth = w * .024; g.strokeStyle = '#4be08a'; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 40 * k; i++) { const q = i / 40; const y = h * (.86 - .4 * Math.pow(q, 1.4) - .02 * sin(q * 24)); i ? g.lineTo(w * (.06 + q * .88), y) : g.moveTo(w * .06, y); } g.stroke(); sign; if (t > s.wt(12, 'four') - .05) block(g, '+4%', w * .2, h * .07, w * .6, h * .34, { font: 'Anton', c: '#ffffff' }); }, 0, -.78, 0, 0, { w: 1.82, h: 1.56, stand: 0, res: 440 }))); up4.at(80, 1.5, 0); s.add(up4, PR.floor(6, 4, '#1f5a3a').at(80, 0, 0), PR.wall(6, 6, '#2f8a5a', 80, -1.2));
    s.cams.wide = { eye: [0, 1.85, 5.1], look: [0, 1.3, -.2], fov: 42 }; s.cam('of', [60, 1.85, 4.9], [60, 1.75, -.6], 44);
    return (t, c) => { cn.rotation.y = c.on('flip') ? c.cue('flip') * 7 : 0; const q = c.on('sell') ? c.cue('sell') : -1; const d = q >= 0 ? Math.max(0, 1 - abs(q - .22) / .16) : 0; cap.position.y = .24 - .07 * d; hnd.position.set(50, 1.62 - .22 * d + (q > .5 ? (q - .5) * .4 : 0), .12); };
  },
  shots: `
1 wide push | st:smug+eat, q:flat+eat, kid:smile+eat | #ding
.@stock cu st crash | st:smug+pointup | #spark
.@He's ins lb p0 d.62 crash | - | #tick ; #wrong
.@Not ins lb p0 d.56 | - | #wrong ; #count
2 cu st crash | st:smug+point>kid | #ding
.@coming cu st push | st:mogsmirk+cross | #wah
3 cu q crash | q:flat+rest | #ding
.@fork cu q push | q:wow+rest | #clink ; #sting
4 cu q d.85 crash | q:focus+steeple | #tick
5 ins gp p0 d.72 crash | - | #slidedown ; #sad
.@just ins gp p0 d.64 crash | - | #slideup ; #right
6 ins cn p0 d1.0 crash | - | !flip ; #coin
7 two q,st crash | q:focus+write, st:happy+eat | #clock
.@oil cu st crash | st:think+chin | #tick
8 cu st d.85 crash | st:smug+thumbs | #ding
9 ins bt p34 d1.0 crash | - | !sell ; #click ; #cash
10 cam of crash | st:at>of+sit=.5+proud+desk | #whoosh ; #ding
.@million cu st crash | st:shock+count | pop:£1,000,000~yellow~360~190 ; #cash
.@learn ins nb p0 d.85 crash | - | #stamp ; #gavel
11 cu st crash | st:flat+shrug | #tick
.@finished cu st d.85 | st:sus+cross | #thud
12 ins up4 p0 d.78 crash | - | #slideup ; #fanfare
`,
};
// scr 322 salary@SimplyTK
D3[322] = {
  mood: 'cool', title: "THE BANKER'S\n*OUT OF OFFICE*", ho: { size: 120 }, end: { mode: 'salary', who: 'mum,an', arm: ['hips', 'droop'] }, stk: { per: .8 }, music: 'bossa*.85', look: { key: [1.1, 1.05, 1.0], exp: 1.12 },
  cast: { an: ['s3 h:side/black t:shirt/sky/navy l:navy firm:J.P._MORGAN', 0, -.4, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'type' }], mum: ['s3 h:bob/chest t:apron/red/white l:navy lash ear:gold', 30, -.45, 0, { to: 'cam' }], boss: ['s1 h:slick/grey t:suit/navy/white/red l:navy', 44, -.5, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'phone2' }] },
  set(s) {
    s.add(PR.room(7, 5.4, 4, { f: '#5a6480', w1: '#c9d4e6', skirt: '#8a96b0' }), PR.desk(0, .35, { w: 1.9, c: '#b58a5a' }), PR.swivel(0, -.55), ...[-1.9, 1.9].map(x => PR.win(x, 1.25, -2.62, 0, { w: 1.7, h: 1.7, city: 1, sky: ['#8ab0d8', '#dfe9f6'] })), sign('JPMORGAN CHASE', 1.7, .34, { bg: '#ffffff', c: '#4a2e20', font: 'Serif' }, 0, 2.26, -2.6), PR.stack(-.78, .74, .35, .34, { seed: 4 }), PR.stack(.8, .74, .3, .52, { seed: 6 }), PR.mug(.5, .74, .5, { c: '#c8202f', steam: 1 }), PR.mug(.42, .74, .3), G(PR.xmas(0, 0, { h: .5, seed: 151 })).at(-.45, .74, .35));
    // the email itself
    const em = s.prop('em', G(R(1.74, 2.3, .08, '#24283a', 0, -1.15, -.05, .06), PR.monitor((g, w, h, t) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a2e20'; g.fillRect(0, 0, w, h * .13); block(g, 'OUT OF OFFICE', w * .08, h * .035, w * .84, h * .065, { font: 'InterX', c: '#ffffff' }); const L = [[2, 'nine', 'Away from', .16, .04, '#8a8d96'], [2, 'nine', '9:00am, 25 December', .205, .062, '#1b1626'], [2, 'until', 'Back', .29, .04, '#8a8d96'], [2, 'ten', '10:00am, 25 December', .335, .062, '#c8202f'], [3, 'urgent', 'Urgent?', .42, .04, '#8a8d96'], [3, 'mobile', 'Call my mobile', .465, .062, '#1b1626'], [3, 'not', 'Not urgent?', .55, .04, '#8a8d96'], [3, 'mobile#2', 'Call my mobile', .595, .062, '#1b1626'], [4, 'mum', 'CALL MY MUM', .7, .1, '#1f5fd8']]; for (const [n, k, x, y, z, c] of L) if (t > s.wt(n, k) - .08) block(g, x, w * .07, h * y, w * .86, h * z, { font: z > .06 ? 'InterX' : 'InterM', c, al: 'left' }); }, 0, -1.06, 0, 0, { w: 1.6, h: 2.12, stand: 0, res: 520 }))); em.at(20, 1.65, 0); s.add(em, PR.floor(6, 4, '#5a6480').at(20, 0, 0), PR.wall(6, 6, '#8aa4c8', 20, -1.2));
    // the kitchen
    s.add(PR.room(7, 5.4, 4, { f: '#d8b888', w1: '#ffd9a0', skirt: '#ffffff' }).at(30, 0, 0), ...N(5, i => PR.cabinet(27.6 + i * 1.2, -2.3, { w: 1.16, h: .92, d: .6, c: '#4a8a9a', n: 2 })), B(6.1, .06, .66, '#f4ead8', 30, .92, -2.3), PR.win(30, 1.45, -2.62, 0, { w: 1.6, h: 1.2, sky: ['#cfe0ee', '#ffffff'] }), PR.table(2.1, .9, .82, '#a5714a', { x: 30, z: .3 }), sprouts(16, .2).at(29.3, .82, .4), PR.xmas(32.7, -1.4, { h: 2.2, seed: 152 }), turkey(.9).at(31.9, .98, -2.25)); const lt = PR.laptop((g, w, h) => { g.fillStyle = '#1f7a4a'; g.fillRect(0, 0, w, h); }, 30.35, .82, .42, PI, { w: .5 }); s.add(lt); const mph = s.prop('mph', G(R(.5, .96, .05, '#1b1626', 0, -.48, 0, .05), PR.monitor((g, w, h) => { g.fillStyle = '#4a2e20'; g.fillRect(0, 0, w, h); block(g, "Tom's boss", w * .08, h * .2, w * .84, h * .12, { font: 'InterB', c: '#fff' }); block(g, '09:04', w * .2, h * .36, w * .6, h * .1, { font: 'InterM', c: '#e8d8c8' }); [['#ff453a', .28], ['#30d158', .72]].forEach(([c, x]) => { g.fillStyle = c; g.beginPath(); g.arc(w * x, h * .78, w * .13, 0, TAU); g.fill(); }); }, 0, -.44, .026, 0, { w: .44, h: .88, stand: 0, res: 760 }))); mph.at(29.05, 1.36, .62); mph.rotation.x = -.12; s.add(mph, B(.3, .14, .2, '#a5714a', 29.05, .82, .58));
    // the boss is somewhere warm
    s.add(PR.floor(9, 7, '#f0d8a0').at(44, 0, 0), PR.wall(12, 8, '#7fd8f0', 44, -5), B(12, .9, .1, '#2fa0c8', 44, 0, -4.9), S(.7, '#ffe04a!', 45.7, 4.2, -4.8, 2), ...[42.3, 46.0].map((x, i) => G(tube([[0, 0, 0], [.1, 1.2, 0], [.35, 2.4, 0]], .09, '#a5744a'), ...N(6, k => { const a = k * 1.05; return poly([[0, .06], [.95, -.18], [0, -.08]], .02, k % 2 ? '#3a9a4a' : '#2f7d3a').ry(a).at(.35, 2.42, 0); }))).map((g, i) => g.at([42.4, 45.6][i], 0, -2 - i * .6)), G(C(.025, .025, 2.3, '#f4f1ec', 0, 0, 0, 7), C(.05, 1.0, .42, '#ff5a4a', 0, 2.1, 0, 10, { ds: true })).at(44.75, 0, -1.0), R(.8, .42, .8, '#ffffff', 44, 0, -.5, .05), PR.stool(43.15, .1, { h: .5, c: '#ffffff', r: .22 }), G(C(.06, .04, .2, '#ff9a2f', 0, 0, 0, 10), S(.05, '#e0383e', .03, .22, 0, 1)).at(43.15, .5, .1));
    // the model
    const md = s.prop('md', G(R(1.96, 1.9, .08, '#24283a', 0, -.95, -.05, .06), PR.monitor((g, w, h, t) => { const ok = t > s.wt(8, 'fixed') + .15; g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = ok ? '#1f9d55' : '#c8202f'; g.fillRect(0, 0, w, h * .13); block(g, ok ? 'BALANCED' : 'DOES NOT BALANCE', w * .08, h * .03, w * .84, h * .075, { font: 'InterX', c: '#fff' }); for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) { const x = w * (.04 + k * .235), y = h * (.17 + r * .11); g.fillStyle = r ? '#f2f4f8' : '#dfe5ee'; g.fillRect(x, y, w * .222, h * .095); const bad = !ok && (r * 3 + k * 5) % 7 < 3 && r; block(g, r ? (bad ? '#REF!' : String(((r * 37 + k * 91) % 90) + 10) + '.' + ((r + k) % 10)) : ['Q1', 'Q2', 'Q3', 'Q4'][k], x + w * .02, y + h * .02, w * .18, h * .055, { font: 'Mono', c: bad ? '#e0383e' : '#1b1626' }); } for (let i = 0; i < 14; i++) { g.fillStyle = i === Math.floor(t * 4) % 14 ? '#ffd23f' : ['#8ac8a0', '#a0b8e0', '#e0b0a0'][i % 3]; g.fillRect(w * (.02 + i * .0688), h * .87, w * .06, h * .09); } }, 0, -.88, 0, 0, { w: 1.82, h: 1.76, stand: 0, res: 460 }))); md.at(56, 1.5, 0); s.add(md, PR.floor(6, 4, '#d8b888').at(56, 0, 0), PR.wall(6, 6, '#4a8a9a', 56, -1.2));
    // vice president
    s.add(PR.room(7, 5.4, 4.2, { f: '#5a6480', w1: '#c9d4e6', skirt: '#8a96b0' }).at(68, 0, 0), PR.desk(68, .35, { w: 1.9, c: '#6b4028' }), PR.swivel(68, -.55, { c: '#6b4028' }), sign('JPMORGAN CHASE', 1.9, .36, { bg: '#ffffff', c: '#4a2e20', font: 'Serif' }, 68, 3.1, -2.6), PR.win(66.2, 1.2, -2.62, 0, { w: 1.4, h: 1.7, city: 1 }), PR.win(69.8, 1.2, -2.62, 0, { w: 1.4, h: 1.7, city: 1 }), sign('MUM\nVICE PRESIDENT', .82, .34, { bg: '#d9a92f', c: '#1b1626', font: 'InterX', d: .04 }, 68, .98, .62), turkey(.55).at(68.72, .74, .35)); s.mark('vp', 68, -.5, 0); s.mark('pe', 30, -.45, 0); s.add(...N(9, i => S(.085, ['#d9b06a', '#c89a55'][i % 2], 30.5 + (i % 4) * .13, .88 + Math.floor(i / 4) * .11, .28 + (i % 3) * .09, 1).sc(1.2, .85, .9)));
    s.cams.wide = { eye: [.1, 1.8, 4.8], look: [0, 1.45, -.4], fov: 42 }; s.cam('ki', [30, 1.8, 4.8], [30, 1.4, -.4], 42); s.cam('vp', [68, 1.8, 4.8], [68, 1.5, -.4], 42);
    return (t, c) => { mph.rotation.z = c.on('ring') ? .06 * sin(t * 50) : 0; mph.visible = t < s.u[5].e + .1; lt.visible = t < s.wt(11); };
  },
  shots: `
1 wide push | an:tired+type | #type
.@out cu an crash | an:smile+type | #ding
2 ins em p0 d.8 push | - | #type
.@ten ins em p0 d.72 crash | - | #scratch
.@from#2 cu an crash | an:proud+thumbs | #tick
3 ins em p0 d.74 crash | - | #type
.@not ins em p0 d.7 crash | - | #type ; #boing
4 cu an push | an:tired+droop | #tick
.@mum ins em p-3 d.66 crash | - | #sting ; #stamp
5 cam ki crash | mum:smile+rest | #sleigh:.6
.@phone ins mph p4 d1.0 crash | - | !ring ; #ring
6 cu boss crash | boss:angry+phone2 | #splash:.5 ; #thud
7 cu mum crash | mum:smile+phone2 | #ding
.@tabs ins md p0 d.76 crash | - | #count
8 ins md p0 d.7 push | - | #type
.@fixed ins md p0 d.66 crash | - | #right ; #spark
.@sprouts cu mum crash | mum:smug+dust | #ding
9 cu boss crash | boss:shock+phone2 | #gasp
10 cu mum crash | mum:proud+phone2 | #boom
.@page cu mum d.85 crash | mum:angry+phone2+look>cam | #gavel
11 cam vp crash | mum:at>vp+sit=.5+smug+steeple | #fanfare
.@potatoes cam ki crash | an:at>pe+stand+tired+write, mum:at>vp | #wah ; #clink
`.replace('.@from#2 cu an crash | an:proud+thumbs | #tick\n', ''),
};
// scr 323 puzzle@questions
D3[323] = {
  mood: 'snow', title: 'EVERY CHRISTMAS\n*FILM*', ho: { size: 130 }, end: { mode: 'hire', who: 'her,him', arm: ['hips', 'heart'] }, stk: { per: .8 }, music: 'waltz*.85', look: { key: [1.3, 1.02, .8], sky: [.6, .62, .8], exp: 1.08, bloom: .5 },
  cast: { her: ['s2 h:long/chest t:suit/navy/white l:navy lash lips:red ear:gold firm:GOLDMAN_SACHS', -.62, .35, 24, { to: 'cam' }], him: ['s2 h:side/blond t:shirt/red l:navy', 20.45, .15, -26, { to: 'her' }] },
  set(s) {
    const vil = (x, k) => [PR.floor(16, 14, '#eef3fc').at(x, 0, 0), ...N(5, i => house(x - 4 + i * 2.0, -4.6 - (i % 2) * .8, { w: 1.7, h: 1.6 + (i % 3) * .3, d: 1.2, c: ['#e8b86a', '#c8705a', '#8ab0c8', '#e8d8b0', '#b87a8a'][(i + k) % 5], roof: '#f8faff', door: ['#c8202f', '#2f7d3a', '#2f5bff'][i % 3] })), ...[-1, 1].map(q => PR.post(x + q * 2.2, -2.4, { h: 2.4 })), ...N(14, i => S(.05, ['#ff5a4a!', '#ffd23f!', '#4be08a!', '#5fa8ff!'][i % 4], x - 2.2 + i * .338, 2.6 - .3 * sin(i / 13 * PI), -2.4, 0))]; s.add(vil(0, 0)); const smk = PR.puff(10, .22, '#8a8f9c', { sc: .2, up: 1.3, op: .6 }).at(.95, .95, .45); s.add(PR.car(.95, -.35, { c: '#1e1e26', ry: -.75 }), smk, B(1.0, .04, .5, '#1e1e26', 1.1, 1.12, .55).rx(-.9), sign('SNOWY LITTLE VILLAGE', 1.5, .34, { bg: '#2f7d3a', c: '#ffffff', font: 'Lilita' }, .05, 1.98, -1.6), ...[-1, 1].map(q => B(.06, 1.88, .06, '#6b4a30', .05 + q * .55, 0, -1.65)));
    // the farm
    s.add(PR.floor(20, 16, '#eef3fc').at(20, 0, 0), ...N(16, i => PR.xmas(16.6 + (i % 6) * 1.35 + (i > 5 ? .6 : 0) * (i > 11 ? 0 : 1), -2.2 - Math.floor(i / 6) * 1.5, { h: 1.7 + (i * 7 % 5) * .15, seed: 160 + i, star: '#ffffff' })), sign('TREE FARM', 1.5, .42, { bg: '#a5714a', c: '#fff8e6', font: 'Lilita' }, 20.0, 2.6, -1.5), ...[-1, 1].map(q => B(.07, 2.5, .07, '#6b4a30', 20.0 + q * .6, 0, -1.55))); s.mark('hf', 19.45, .2, 30); const acc = s.prop('acc', G(R(.62, .8, .04, '#7a2f3a', 0, -.4, 0, .02), B(.56, .72, .01, '#fffdf2', 0, -.36, .022), sign('ACCOUNTS', .46, .12, { bg: '#fffdf2', c: '#1b1626', font: 'InterX', d: .001 }, 0, .26, .029), ...N(5, i => B(.24, .02, .002, '#8a8d96', -.12, .14 - i * .09, .029)), ...N(5, i => B(.12, .022, .002, '#e0383e', .16, .14 - i * .09, .029))), [0, .02, .13, 0, 0, 0, 1]); acc.at(0, -9, 0);
    // the books
    const bk = s.prop('bk', G(B(1.6, 1.9, .03, '#fffdf2', 0, -.95, 0), PR.monitor((g, w, h, t) => { g.fillStyle = '#fffdf2'; g.fillRect(0, 0, w, h); block(g, 'TREE FARM LTD', w * .08, h * .05, w * .84, h * .1, { font: 'Serif', c: '#2f5a3a' }); [['Trees sold', '£41,000', '#1b1626'], ['Trees bought', '£44,000', '#1b1626'], ['Tinsel', '£9,000', '#1b1626']].forEach(([a, b, c], i) => { block(g, a, w * .08, h * (.23 + i * .12), w * .46, h * .07, { font: 'InterM', c, al: 'left' }); block(g, b, w * .58, h * (.23 + i * .12), w * .34, h * .07, { font: 'InterB', c, al: 'right' }); }); g.fillStyle = '#1b1626'; g.fillRect(w * .08, h * .6, w * .84, h * .006); block(g, '-£12,000', w * .2, h * .65, w * .6, h * .17, { font: 'Anton', c: '#e0383e' }); }, 0, -.92, .017, 0, { w: 1.5, h: 1.8, stand: 0, res: 480 }))); bk.at(32, 1.5, 0); s.add(bk, PR.floor(6, 4, '#7a4a32').at(32, 0, 0), PR.wall(6, 6, '#2f6a48', 32, -1.2));
    // five farms
    const map = s.prop('map', G(R(3.0, .1, 2.5, '#eef3fc', 0, 0, 0, .04), ...[[0, .1], [-1.0, -.65], [1.0, -.65], [-1.0, .75], [1.0, .75]].map(([x, z], i) => G(house(0, 0, { w: 2, h: 1.6, d: 1.5, c: ['#c8705a', '#e8b86a', '#8ab0c8', '#b87a8a', '#a8c08a'][i], roof: '#a5492a' }).sc(.22), ...N(4, k => PR.xmas(-.32 + k * .21, .32, { h: .34, seed: 180 + i * 5 + k }))).at(x, .1, z)))); map.at(44, .9, 0); const pins = [[0, .1], [-1.0, -.65], [1.0, -.65], [-1.0, .75], [1.0, .75]].map(([x, z]) => { const g = G(C(.018, .018, .5, '#c9ccd4', 0, 0, 0, 6), sign('SOLD', .5, .22, { bg: '#c8202f', c: '#ffffff', font: 'InterX', d: .02 }, 0, .55, 0)); g.at(44 + x, -9, z); s.add(g); g.ux = z; return g; }); s.add(map, PR.table(3.2, 2.7, .9, '#6b4028', { x: 44, z: 0 }), PR.floor(8, 6, '#4a3a5a').at(44, 0, 0), PR.wall(8, 6, '#6a5aa0', 44, -2.2));
    // new year's eve
    s.add(vil(60, 2)); const nw = N(26, i => { const m = S(.05, ['#ffd23f!', '#ff7ab0!', '#5fd0ff!'][i % 3], 0, -9, -3.4, 0); s.add(m); return m; }); const rib = sign('HEAD OF TREES', .66, .17, { bg: '#d9a92f', c: '#1b1626', font: 'InterX', d: .02 }, 0, 0, 0); const bdg = s.prop('bdg', G(rib), [0, .02, .13, 0, 0, 0, 1]); bdg.at(0, -9, 0); s.mark('hn', 59.45, .2, 24); s.mark('mn', 60.5, .2, -24); const pct = s.prop('pct', G(sign('11%', 1.7, 1.0, { bg: '#c8202f', c: '#ffffff', font: 'Anton', d: .06 }, 0, 0, 0), T(.14, .045, '#ffd23f', -.12, .62, 0, 12), T(.14, .045, '#ffd23f', .12, .62, 0, 12), B(.16, 1.0, .07, '#ffd23f', -.66, -.5, 0))); pct.at(72, 1.45, 0); s.add(pct, PR.floor(6, 4, '#eef3fc').at(72, 0, 0), PR.wall(6, 6, '#24345a', 72, -1.8), PR.xmas(70.4, -1.0, { h: 2.4, seed: 191 }), PR.xmas(73.7, -1.0, { h: 2.4, seed: 192 }));
    const sn = [0, 20, 60, 72].map(x => snowf(s, 46, 8, 4.6, 5, x, 0)); const glow = N(8, i => { const m = texq(.18, .18, (g, W, H) => { g.clearRect(0, 0, W, H); block(g, '♥', 0, 0, W, H, { font: 'DejaVu Sans', c: '#ff5a7a' }); }, 0, -9, 0, 0, { cut: true, glow: 1 }); s.add(m); return m; });
    s.cams.wide = { eye: [.1, 1.75, 5.0], look: [.1, 1.45, -.4], fov: 42 }; s.cam('fa', [20, 1.7, 4.9], [20, 1.45, -.4], 42); s.cam('ny', [60, 1.7, 4.9], [60, 1.5, -.4], 42);
    return (t, c) => { smk.run(t); sn.forEach(f => f(t)); if (t > s.wt(12)) bdg.visible = false; const a = c.on('five') ? c.cue('five') : -1; pins.forEach((g, i) => { const q = a - (i ? .75 + i * .22 : 0); g.position.y = q > 0 ? 1.12 + 1.2 * Math.max(0, 1 - q / .14) : -9; }); const h = c.on('love') && !c.on('acc'); glow.forEach((m, i) => { const q = (t * .5 + i / 8) % 1; m.position.set(20 + .5 * sin(i * 2.1), h ? 1.5 + q * 1.2 : -9, .4); m.scale.setScalar(.5 + q); }); nw.forEach((m, i) => { const q = (t * .7 + (i % 2) * .5) % 1, a_ = i * .483, r = q * 1.3; m.position.set(60 + (i % 2 ? 1.3 : -1.2) + cos(a_) * r, 3.7 + sin(a_) * r - q * q * .5, -3.4); m.scale.setScalar(1.3 * (1 - q)); }); };
  },
  shots: `
1 wide push | her:smile+phone2 | #sleigh:.6
.@banker cu her crash | her:smug+phone2 | #ding
.@breaks wide crash | her:shock+gasp2 | #crash ; #steam
2 cu him crash | him:smile+hips | #spark ; #ding
.@losing ins bk p0 d.74 crash | - | #paper ; #sad
3 cu him crash | him:love+heart, her:at>hf+flat | #heart
4 cu her crash | her:flat+shrug | #scratch
.@claim cu her d.85 | her:sus+count | #cash
5 cam fa crash | her:flat+give, him:love+give | !love ; #wind:.4 ; #heart
.@She cu her crash | her:happy+hold=acc+read | !acc ; #paper ; #ding
6 cu him push | him:love+pray | #heart
7 cu her crash | her:sus+drop+shrug | #scratch
8 cam ny crash | her:at>hn+happy+cheer, him:at>mn+love+rest | #cheer:.7 ; #boom
.@bought ins map p30 d.74 crash | - | !five ; #stamp ; #cash
9 cu him crash | him:worry+heart | #heart
10 cu her crash | her:proud+point | #gavel
.@Trees cu him crash | him:shock+hold=bdg+show | #boing ; #badum
11 cam ny push | her:smile+heart, him:flat+hold=bdg+show | #heart
.@eleven ins pct p0 d.95 crash | - | #fanfare ; #spark
`,
};
// scr 324 oa@tests,hire@HireVues,track@tracker
D3[324] = {
  mood: 'stage', title: 'THE 12 DAYS\n*OF REJECTION*', ho: { size: 122 }, end: { mode: 'track', who: 'you,c1', arm: ['headhold', 'cheer'] }, stk: { per: .8 }, music: 'xmas*.95', look: { key: [1.3, 1.08, .9], sky: [.5, .42, .5], exp: 1.14 },
  cast: { you: ['s2 h:curtain/brown t:sweater/cream l:navy scarf:red', 0, 1.25, 0, { to: 'cam' }], c1: ['s6 h:bun/black t:sweater/red l:navy scarf:green lash', -1.05, .1, 6, { to: 'cam' }], c2: ['s2 h:bob/ginger t:sweater/forest l:navy scarf:gold lash', -.36, .1, 2, { to: 'cam' }], c3: ['s4 h:side/black t:sweater/royal l:navy scarf:red g:black', .36, .1, -2, { to: 'cam' }], c4: ['s1 h:spiky/blond t:sweater/purple l:navy scarf:green', 1.05, .1, -6, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(12, 12, '#6b2a2a'), PR.curtain(9.5, 6.4, '#a8202f', 0, 0, -2.6, { n: 19 }), R(4.6, .3, .8, '#8a4a2a', 0, 0, -.75, .03), R(4.6, .6, .8, '#7a3f22', 0, 0, -1.5, .03), ...N(9, i => S(.07, '#ffe9a0!', -2.4 + i * .6, .06, 2.1, 1)), PR.xmas(-2.6, -1.1, { h: 2.7, seed: 201 }), PR.xmas(2.6, -1.1, { h: 2.7, seed: 202 }));
    ['s5 h:crop/black t:sweater/teal scarf:gold', 's2 h:long/chest t:sweater/wine lash scarf:green', 's3 h:bob/black t:sweater/orange lash scarf:red', 's1 h:curly/ginger t:sweater/navy scarf:gold', 's6 h:curly/black t:sweater/yellow scarf:red', 's2 h:side/brown t:sweater/mint scarf:green'].forEach((q, i) => { const e = s.extra(q, (i % 3 - 1) * .92 + (i > 2 ? .45 : -.05), i > 2 ? -1.5 : -.75, 0, { act: 'sway' }); e.y0 = i > 2 ? .6 : .3; });
    const D_ = [[1, 'first', 'DAY 1', '#1f6b3c', ''], [3, 'second', 'DAY 2', '#1f6b3c', ''], [5, 'skip', 'DAY 12', '#1f6b3c', ''], [6, 'Twelve', '12', '#c8202f', 'TABS OPEN'], [6, 'Eleven', '11', '#2f5bff', 'LOGINS LOCKED'], [6, 'Ten', '10', '#2f9d55', 'QUICK TESTS'], [6, 'Nine', '9', '#7a3af0', 'HOURS OF WORKDAY'], [7, 'Eight', '8', '#c8202f', 'MINUTE MATHS'], [7, 'Seven', '7', '#e08a1f', 'STAGES'], [7, 'Six', '6', '#24346b', "WEEKS' SILENCE"], [8, 'Five', '5', '#d9a92f', ''], [8, 'Round', '5', '#d9a92f', 'ROUND'], [8, 'Super', '5', '#d9a92f', 'ROUND SUPERDAYS'], [9, 'Four', '4', '#2f9d55', 'COVER LETTERS'], [9, 'Three', '3', '#c8202f', 'BROKEN LINKS'], [9, 'Two', '2', '#2f5bff', 'HIREVUES'], [10, 'And', '1', '#1b1626', 'NO REPLY']];
    const cur = t => { let k = 0; D_.forEach((q, i) => { if (t >= s.wt(q[0], q[1]) - .06) k = i; }); return k; }; const bd = s.prop('bd', G(R(2.75, 1.75, .1, '#d9a92f', 0, -.87, -.06, .06), PR.monitor((g, w, h, t) => { const i = cur(t), [n, q, big, bg, sm] = D_[i]; const p = back(cl((t - s.wt(n, q) + .06) / .2)); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.09)'; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(w / 2, h * .45); g.arc(w / 2, h * .45, w, k * TAU / 9 + t * .3, (k + .5) * TAU / 9 + t * .3); g.fill(); } g.save(); g.translate(w / 2, h / 2); g.scale(p, p); g.translate(-w / 2, -h / 2); if (t > 2.6) block(g, big, w * .06, h * (sm ? .1 : .2), w * .88, h * (sm ? .52 : .6), { font: 'Anton', c: '#ffffff' }); if (sm) block(g, sm, w * .06, h * .69, w * .88, h * .24, { font: 'InterX', c: '#ffe36a' }); g.restore(); }, 0, -.8, 0, 0, { w: 2.6, h: 1.6, stand: 0, res: 330 }))); bd.at(0, 3.25, -1.95); s.add(bd);
    const rg = N(5, i => { const m = T(.24, .05, '#ffd23f', 0, -9, .6, 20); s.add(m); return m; });
    const em = s.prop('em', G(R(1.8, 1.3, .06, '#2a2d36', 0, -.65, -.04, .04), PR.monitor((g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#eef1f6'; g.fillRect(0, 0, w, h * .24); block(g, 'From: no-reply', w * .06, h * .06, w * .88, h * .13, { font: 'InterX', c: '#1b1626', al: 'left' }); block(g, 'Thank you for your interest', w * .06, h * .32, w * .88, h * .11, { font: 'InterB', c: '#1b1626', al: 'left' }); block(g, 'Unfortunately...', w * .06, h * .5, w * .88, h * .17, { font: 'InterX', c: '#c8202f', al: 'left' }); g.fillStyle = '#dfe3ea'; g.fillRect(w * .06, h * .76, w * .8, h * .04); g.fillRect(w * .06, h * .85, w * .6, h * .04); }, 0, -.58, 0, 0, { w: 1.68, h: 1.16, stand: 0, res: 460 }))); em.at(30, 1.5, 0); s.add(em, PR.floor(6, 4, '#6b2a2a').at(30, 0, 0), PR.wall(6, 6, '#a8323a', 30, -1.2)); const hv = s.prop('hv', G(...[-1, 1].map(q => G(R(.9, 1.15, .06, '#2a2d36', 0, -.57, -.04, .04), PR.monitor((g, w, h, t) => { g.fillStyle = '#0e1330'; g.fillRect(0, 0, w, h); block(g, 'HIREVUE ' + (q < 0 ? '1' : '2'), w * .08, h * .07, w * .84, h * .12, { font: 'InterX', c: '#ffffff' }); g.fillStyle = q < 0 ? '#e8b896' : '#c89068'; g.beginPath(); g.arc(w * .5, h * .55, w * .2, 0, TAU); g.fill(); g.fillRect(w * .22, h * .76, w * .56, h * .24); g.fillStyle = '#1b1626'; for (const x of [.42, .58]) { g.beginPath(); g.arc(w * x, h * .54, w * .025, 0, TAU); g.fill(); } g.fillStyle = Math.floor(t * 2) % 2 ? '#ff3a3a' : '#5a1a2a'; g.beginPath(); g.arc(w * .13, h * .28, w * .035, 0, TAU); g.fill(); }, 0, -.5, 0, 0, { w: .82, h: 1.02, stand: 0, res: 560 })).at(q * .52, 0, 0).ry(-q * .12)))); hv.at(40, 1.55, 0); s.add(hv, PR.floor(6, 4, '#24346b').at(40, 0, 0), PR.wall(6, 6, '#2f5bd8', 40, -1.2));
    // the partridge, and his father
    const bird = (sc, c, o = {}) => { const h = G(S(.17, '#c8803a', 0, 0, 0, 2), S(.12, '#f0d8b0', 0, -.05, .07, 1), C(0, .04, .11, '#e0483a', 0, 0, 0, 6).rx(PI / 2).at(0, -.02, .19), ...[-1, 1].map(q => G(S(.045, '#ffffff', q * .075, .045, .13, 1), S(.022, '#1b1626', q * .078, .045, .17, 1))), o.hat && G(C(.17, .17, .02, '#1b1626', 0, .14, 0, 14), C(.11, .11, .22, '#1b1626', 0, .15, 0, 14), C(.113, .113, .04, '#c8202f', 0, .16, 0, 14)), o.hat && T(.062, .009, '#ffd23f', .078, .045, .17, 14)).at(0, .62, .06); const g = G(S(.3, c, 0, .3, 0, 2).sc(1, 1.05, .95), poly([[-.1, .16], [.1, .16], [0, -.12]], .02, '#ffffff', 0, .34, .285), B(.045, .2, .02, o.hat ? '#d9a92f' : '#2f5bff', 0, .22, .3), ...[-1, 1].map(q => R(.07, .3, .2, shade(c, .8), q * .29, .16, 0, .03)), ...N(3, i => R(.08, .3, .02, '#8a5230', -.08 + i * .08, .1, -.3, .02).rx(-.7)), ...[-1, 1].map(q => rod([q * .09, .04, 0], [q * .09, -.12, .02], .018, '#f0852b')), h); g.scale.setScalar(sc); g.head = h; return g; };
    const tr = G(C(.16, .24, 1.5, '#6b4a30', 0, 0, 0, 9), ...[[0, 2.15, 0, .85], [-.75, 1.75, .1, .55], [.78, 1.8, .05, .58], [-.4, 2.65, -.1, .55], [.45, 2.6, -.1, .55]].map(([x, y, z, r]) => S(r, '#2f8a45', x, y, z, 2)), rod([-.2, 1.25, .35], [1.15, 1.32, .75], .06, '#6b4a30'), ...[[-.85, 1.35], [-.35, 1.75], [.25, 2.2], [.95, 2.25], [-.65, 2.45], [.05, 2.8]].map(([x, y]) => G(S(.1, '#e8d84a', 0, 0, 0, 1), S(.07, '#e8d84a', 0, .1, 0, 1), C(.01, .01, .08, '#6b4a30', 0, .15, 0, 5)).at(x, y, .72))); tr.at(20, 0, -.4); const kid = s.prop('kid', G(bird(.95, '#24346b'))); kid.at(20.75, 1.44, .22); const pop = s.prop('pop', G(bird(1.75, '#1b1626', { hat: 1 }))); pop.at(19.4, .2, .55).ry(.35); s.add(tr, kid, pop, PR.floor(12, 10, '#7cc04a').at(20, 0, 0), PR.wall(12, 8, '#8fd0f0', 20, -4), sign("DAD'S TREE", 1.0, .3, { bg: '#ffffff', c: '#1f6b3c', font: 'Lilita' }, 20.55, .78, .5)); const stk = sign('HIRED', .5, .2, { bg: '#2f9d55', c: '#ffffff', font: 'InterX', d: .02 }, 20.75, 2.5, .3); s.add(stk);
    s.cams.wide = { eye: [0, 2.0, 7.0], look: [0, 1.95, -.6], fov: 44 }; s.cam('ch', [0, 2.0, 5.9], [0, 2.1, -.9], 45); s.cam('tr', [20.0, 1.8, 5.2], [20.0, 1.72, 0], 44);
    return (t, c) => { const i = cur(t); bd.scale.setScalar(1 + .05 * Math.max(0, 1 - (t - s.wt(D_[i][0], D_[i][1]) + .06) / .2)); const r = c.on('rings') && t < s.u[8].s; rg.forEach((m, k) => { const q = r ? c.cue('rings') - k * .12 : -1; m.position.set((k - 2) * .56, q > 0 ? 2.1 + .12 * sin(t * 5 + k) : -9, .75); m.rotation.y = t * 3 + k; m.scale.setScalar(q > 0 ? back(cl(q / .25)) : .01); }); kid.children[0].head.rotation.y = .5 * sin(t * 1.6); pop.children[0].head.rotation.y = .3 * sin(t * 1.1 + 1); stk.visible = t > s.wt(12, 'job') - .05; };
  },
  shots: `
1 wide push | c1:happy+rest, c2:happy+rest, c3:happy+rest, c4:happy+rest, you:smile+rest | #sleigh:.7
.@Morgan cu you crash | you:star+pray | #bell
2 cu you crash | you:flat+droop | #sad
.@no ins em p0 d.86 crash | - | #wah
3 cam ch crash | c1:happy+cheer, c4:happy+cheer | #sleigh:.7
4 ins hv p0 d.86 crash | - | #beep
.@And ins em p0 d.8 crash | - | #wah
5 cu you crash | you:tired+shrug | #rewind
6 cam ch crash | *:shock+headhold, you:tired+rest | #boom ; #cheer:.4
.@Eleven cam ch d.86 crash | c2:rage+fist | #wrong
.@Ten cam ch crash | c3:nerv+count | #ding
.@Nine cam ch d.86 crash | c1:tired+droop, c4:cry+droop | #clock
7 cam ch crash | *:scared+count, you:nerv+count | #tick
.@Seven cam ch d.86 crash | *:shock+gasp2 | #slideup
.@Six cam ch crash | *:flat+rest | #wind
8 cu c1 crash | c1:wow+cheer | #horn
.@Round cu c3 crash | c3:wow+cheer | #horn
.@Super cam ch d.92 crash | *:happy+cheer | !rings ; #fanfare
9 cam ch crash | *:tired+write | #type
.@Three cam ch d.86 crash | *:rage+fist | #wrong
.@Two cam ch crash | *:nerv+rest | #beep
10 cu you push | you:flat+droop | #sad ; #wah
11 cam tr crash | - | #quack ; #boing
12 ins kid p-4 d1.1 crash | - | #ding ; #right
.@His ins pop p-2 d1.0 crash | - | #cash ; #sting
`,
};
// scr 325 cv@rate
D3[325] = {
  mood: 'day', title: 'CHRISTMAS ON\n*LINKEDIN*', ho: { size: 126 }, end: { mode: 'cv', who: 'nan,cous', arm: ['thumbs2', 'phone2'] }, stk: { per: .8 }, music: 'quirky*.85', foot: false, look: { key: [1.15, 1.08, 1.0], exp: 1.1 },
  cast: { cous: ['s2 h:slick/chest t:vest/navy/white/sky l:tan hat:crown/yellow', 0, -.7, 0, { base: 'sit', seat: .47, to: 'cam', arm: 'phone2' }], mum: ['s2 h:bob/ginger t:sweater/red l:navy lash hat:crown/green', -1.05, -.35, 34, { base: 'sit', seat: .47, to: 'cous', arm: 'eat' }], nan: ['s1 h:bun/white t:dress/lilac lash wr g:gold hat:crown/pink b:.92', 1.05, -.35, -34, { base: 'sit', seat: .47, to: 'cous', arm: 'eat' }] },
  set(s) {
    s.add(PR.room(7.4, 6, 4.2, { f: '#b98b62', w1: '#5a9ad8', skirt: '#ffffff', rail: '#ffffff' }), PR.table(2.9, 1.25, .74, '#ffffff', { z: .25 }), Q(2.9, .3, '#c8202f', 0, .745, .25).rx(-PI / 2), turkey(1.05).at(0, .75, .48), sprouts(10, .13).at(-.68, .75, .52), gravyB().at(.66, .75, .52), ...[-1, 0, 1].map(q => PR.plate(.17).at(q * .95, .75, -.12)), PR.xmas(2.8, -2.0, { h: 2.6, seed: 211 }), PR.win(-2.2, 1.45, -2.92, 0, { w: 1.3, h: 1.5, sky: ['#cfe4f4', '#ffffff'] }), PR.pic((g, w, h) => { g.fillStyle = '#ffd86a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0605a'; g.fillRect(w * .15, h * .5, w * .3, h * .35); g.fillStyle = '#2f7d6a'; g.fillRect(w * .5, h * .25, w * .32, h * .6); }, 1.0, .75, .3, 2.7, -2.9));
    // posts
    const post = (n, w_, nm, role, tx, cnt, col) => { const P = s.prop(n, G(R(1.86, 2.1, .07, '#ffffff', 0, -1.05, -.05, .08), PR.monitor((g, w, h, t) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = col; g.beginPath(); g.arc(w * .13, h * .11, w * .075, 0, TAU); g.fill(); block(g, nm[0], w * .08, h * .07, w * .1, h * .08, { font: 'InterX', c: '#fff' }); block(g, nm, w * .24, h * .06, w * .7, h * .06, { font: 'InterX', c: '#1b1626', al: 'left' }); block(g, role, w * .24, h * .125, w * .7, h * .042, { font: 'InterM', c: '#7a8090', al: 'left' }); tx.forEach((L, i) => block(g, L, w * .07, h * (.22 + i * .105), w * .86, h * .085, { font: 'InterB', c: '#1b1626', al: 'left' })); g.fillStyle = '#e6e9ef'; g.fillRect(w * .07, h * .66, w * .86, h * .004); const v = cnt(t); block(g, '♥', w * .07, h * .69, w * .12, h * .1, { font: 'DejaVu Sans', c: '#e0486a' }); block(g, v.toLocaleString('en-GB'), w * .21, h * .69, w * .7, h * .1, { font: 'InterX', c: '#1f5fd8', al: 'left' }); }, 0, -1.0, 0, 0, { w: 1.76, h: 2.0, stand: 0, res: 470 }))); P.at(w_, 1.55, 0); s.add(P, PR.floor(6, 4, '#3a7ac0').at(w_, 0, 0), PR.wall(6, 6, '#5a9ad8', w_, -1.2)); return P; };
    post('po1', 20, 'Your cousin', 'Thought leader. Dreamer. Nephew.', ["I'm humbled and", 'honoured to announce', "that I've had a", 'second helping.'], t => Math.round(400 * eo(cl((t - s.wt(3)) / 1.0))), '#24346b');
    post('po2', 30, 'Nan', 'Nan', ["He still can't", 'tie his own', 'laces.', 'Agree?'], t => Math.round(40000 * Math.pow(cl((t - s.wt(9)) / 1.3), 1.6)), '#a892d8');
    const sk = s.prop('sk', G(sock('#c8202f', '#ffffff').at(-.09, 0, 0), sock('#c8202f', '#ffffff').at(.1, -.03, .05)), [0, .05, .12, 0, 0, 0, 1]); sk.at(0, -9, 0);
    // a lecture from a turkey
    s.add(PR.floor(9, 7, '#24346b').at(44, 0, 0), PR.curtain(8, 6, '#1f3a7a', 44, 0, -2.4, { n: 16 }), PR.table(.8, .6, .95, '#ffffff', { r: 1, x: 44.62, z: .05 }), turkey(1.1).at(44.62, .96, .05), sign('WHAT A TURKEY\nTAUGHT ME', 1.9, .62, { bg: '#ffffff', c: '#1f5fd8', font: 'InterX', d: .03 }, 44, 2.75, -1.6), PR.spot(44, 5, 1.5, 44, 0)); s.mark('st', 43.52, .05, 10);
    // nan and her laces
    s.add(PR.room(6, 5, 4, { f: '#a5714a', w1: '#e8a0b0', skirt: '#ffffff' }).at(56, 0, 0), PR.armchair(56, -.55, { c: '#7a5a8a' }), PR.lampF(57.3, -1.1, { c: '#ffd86a' }), PR.win(54.6, 1.5, -2.42, 0, { w: 1.1, h: 1.3 }), PR.shelf(57.9, -2.1, { w: 1.1, h: 1.9, seed: 3 })); s.mark('ar', 56, -.4, 0); const shp = s.prop('shp', G(...[-1, 1].map(q => G(R(.34, .22, .8, '#ffffff', 0, 0, 0, .09), R(.36, .07, .84, '#c9ccd4', 0, 0, 0, .03), ...N(3, i => B(.26, .02, .03, '#c8202f', 0, .215, .02 + i * .1)), tube([[-.06, .22, .24], [-.2 - .1 * q, .1, .5], [q * .06, .02, .62], [.2, .02, .75]], .016, '#c8202f'), tube([[.06, .22, .24], [.22, .1, .46], [.1, .02, .66], [-.16, .02, .8]], .016, '#c8202f'), C(.1, .11, .4, '#f0c8ac', 0, .2, -.2, 10)).at(q * .27, 0, 0).ry(q * .12)))); shp.at(66, .7, 0); s.add(shp, PR.table(2.2, 1.6, .7, '#b98b62', { x: 66, z: 0 }), PR.floor(5, 4, '#b98b62').at(66, 0, 0), PR.wall(6, 6, '#ffd86a', 66, -1.6));
    const gs = s.prop('gs', G(R(1.8, 1.4, .06, '#ffffff', 0, -.7, -.04, .05), sign('GOLDMAN SACHS', 1.3, .5, { bg: '#ffffff', c: '#1b2a4a', font: 'Serif', d: .001 }, 0, .3, .002), sign('Hello Nan. Can we\nsee your CV?', 1.5, .5, { bg: '#ffffff', c: '#1b1626', font: 'InterB', d: .001 }, 0, -.32, .002))); gs.at(76, 1.5, 0); s.add(gs, PR.floor(6, 4, '#24346b').at(76, 0, 0), PR.wall(6, 6, '#7399c6', 76, -1.2));
    const hh = N(12, i => { const m = texq(.2, .2, (g, W, H) => { g.clearRect(0, 0, W, H); block(g, '♥', 0, 0, W, H, { font: 'DejaVu Sans', c: '#ff5a7a' }); }, 0, -9, 0, 0, { cut: true, glow: 1 }); s.add(m); return m; });
    s.cams.wide = { eye: [0, 1.9, 5.1], look: [0, 1.4, -.2], fov: 42 }; s.cam('ta', [44, 1.75, 5.0], [44, 1.6, -.2], 42);
    return (t, c) => { const X = t >= s.u[8].s && t < s.u[8].e ? 30 : t >= s.u[2].s && t < s.u[2].e ? 20 : 0; hh.forEach((m, i) => { const q = (t * .8 + i / 12) % 1; m.position.set(X + (i % 2 ? 1 : -1) * (.75 + .1 * (i % 3)), X ? .6 + q * 2.2 : -9, .3); m.scale.setScalar(.6 + .5 * (i % 3) / 2); }); };
  },
  shots: `
1 wide push | cous:mogsmirk+phone2, mum:flat+eat, nan:smile+eat | #ding
.@cousin's cu cous crash | cous:smug+phone2 | #msg
2 cu cous push | cous:love+heart | #heart
.@second cu cous d.85 crash | cous:proud+prayer | #spark
3 ins po1 p0 d.78 crash | - | #count ; #ding
4 cu cous crash | cous:think+rest | #tick
.@socks ins sk p2 d1.25 crash | cous:think+hold=sk+show | #boing
.@Most cu nan crash | nan:flat+eat | #clink
.@what cu cous crash | cous:mogsmirk+drop+steeple | #sting
5 cu mum crash | mum:flat+point>cous | #boing
6 cam ta crash | cous:at>st+stand+proud+present | #fanfare:.5
.@One cu cous crash | cous:smug+count | list:1. Preparation~2. It gets hot~3. Agree? ; #pop ; #pop@Two ; #pop@Three
.@Agree cu cous d.85 crash | cous:smug+chin+look>cam | #wah
7 cu nan crash | nan:at>ar+sit=.47+focus+typefast | #type
.@very cu nan push | nan:focus+pinch | #type ; #tick
8 cu nan crash | nan:flat+shrug | #ding
.@tie ins shp p24 d.95 crash | - | #boing
.@Agree cu nan crash | nan:smug+cross | #boom
9 ins po2 p0 d.78 crash | - | #count ; #riser
.@Goldman's ins gs p0 d.84 crash | - | #cash ; #fanfare
`.replace('cous:proud+prayer', 'cous:proud+pray'),
};
// scr 326 oa@test,hire@HireVue,streak@nine
D3[326] = {
  mood: 'nightin', title: 'MUM FRAMED YOUR\n*REJECTION*', ho: { size: 100 }, end: { mode: 'oa', who: 'you,mum', arm: ['headhold', 'clap'] }, stk: { per: .8 }, music: 'church*.8', look: { key: [1.3, 1.02, .74], sky: [.44, .4, .44], exp: 1.12, bloom: .45 },
  cast: { you: ['s2 h:side/brown t:sweater/royal l:navy hat:crown/orange', .55, .35, -18, { to: 'mum' }], mum: ['s2 h:bob/brown t:dress/red lash lips:red ear:gold hat:crown/yellow', -.55, .35, 18, { to: 'cam' }], gd: ['s1 h:bald/white t:sweater/forest l:tan wr mo:white g:black hat:crown/purple', 20, -.45, 0, { base: 'sit', seat: .46, to: 'cam', arm: 'rest' }] },
  set(s) {
    const mail = (g, w, h) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'Dear Tom,', w * .08, h * .07, w * .6, h * .12, { font: 'Serif', c: '#1b1626', al: 'left' }); g.fillStyle = '#c9c4b4'; for (let i = 0; i < 3; i++) g.fillRect(w * .08, h * (.27 + i * .075), w * [.84, .78, .6][i], h * .028); }; const fr = (sc, big) => G(R(1.5 * sc, 1.1 * sc, .07, '#d9a92f', 0, -.55 * sc, 0, .03), R(1.36 * sc, .96 * sc, .07, '#a87a1a', 0, -.48 * sc, .008, .02), PR.monitor((g, w, h, t) => { mail(g, w, h); const on = big && t > s.wt(4, 'unfortunately') - .1 && t < s.wt(8); if (on) { g.fillStyle = '#ffe36a'; g.fillRect(w * .06, h * .52, w * .78, h * .17); } block(g, 'Unfortunately', w * .08, h * (on ? .535 : .55), w * (on ? .74 : .3), h * (on ? .14 : .05), { font: 'Serif', c: on ? '#c8202f' : '#8a8676', al: 'left' }); block(g, 'Goldman Sachs', w * .5, h * .8, w * .42, h * .1, { font: 'Serif', c: '#1b2a4a', al: 'right' }); }, 0, -.43 * sc, .05, 0, { w: 1.26 * sc, h: .86 * sc, stand: 0, res: big ? 620 : 380 }), ...[-1, 1].flatMap(a => [-1, 1].map(b => S(.055 * sc, '#ffe08a', a * .73 * sc, b * .53 * sc, .03, 1))));
    const ha = hearth(0, -2.35, { c: '#a5563f', n: 4 }); s.add(PR.room(7.4, 6, 4.2, { f: '#6b3f28', w1: '#7a2f3a', skirt: '#e8d8c0', rail: '#e8d8c0' }), ha, fr(.95).at(0, 2.35, -2.75), PR.xmas(2.75, -2.1, { h: 2.8, seed: 221 }), s.prop('ban', G(sign('WELL DONE TOM', 2.5, .42, { bg: '#ffffff', c: '#c8202f', font: 'Lilita', d: .01 }, 0, 3.35, -2.6))), ...N(11, i => S(.12, ['#ffd23f', '#5fb0ff', '#ff7ab0'][i % 3], -3.2 + (i % 4) * .25, 2.7 + Math.floor(i / 4) * .25, -2.6, 1)));
    const nb = N(12, i => s.extra(['s1 h:crop/grey t:sweater/navy', 's2 h:bob/ginger t:dress/teal', 's6 h:curly/black t:shirt/white', 's4 h:bun/black t:sweater/pink', 's1 h:side/white t:suit/char wr', 's2 h:long/blond t:dress/lilac', 's5 h:crop/black t:sweater/gold', 's2 h:curly/chest t:sweater/mint', 's3 h:bob/black t:dress/orange', 's1 h:bald/brown t:shirt/sky', 's2 h:bun/grey t:dress/wine wr', 's6 h:side/black t:sweater/grey'][i], -2.35 + (i % 6) * .94, -.75 - Math.floor(i / 6) * .75, 0, { act: 'idle' }));
    const big = s.prop('big', fr(1.35, 1)); big.at(10, 1.5, 0); s.add(big, PR.floor(6, 4, '#6b3f28').at(10, 0, 0), PR.wall(6, 6, '#7a2f3a', 10, -.8));
    // a cake shaped like a bank
    const ck = s.prop('ck', G(C(.95, .95, .06, '#d9a92f', 0, 0, 0, 28), R(1.35, .2, .95, '#fbeee0', 0, .06, 0, .04), R(1.2, .75, .7, '#fbeee0', 0, .26, -.05, .03), ...N(5, i => C(.065, .07, .68, '#ffffff', -.48 + i * .24, .26, .38, 10)), R(1.35, .13, .95, '#ff9ac0', 0, .98, 0, .04), poly([[-.7, 0], [.7, 0], [0, .38]], .8, '#fbeee0', 0, 1.1, 0), B(.24, .42, .03, '#7a4a2a', 0, .26, .31), ...N(7, i => S(.05, ['#ff7ab0', '#ffd23f', '#5fb0ff'][i % 3], -.6 + i * .2, 1.12, .44, 1)), sign('GOLDMAN SACHS', .9, .11, { bg: '#ff9ac0', c: '#ffffff', font: 'Serif', d: .001 }, 0, 1.045, .478), candle(.22).at(0, 1.46, 0))); ck.at(30, .8, 0); s.add(ck, PR.table(2.2, 1.4, .8, '#6b4028', { x: 30, z: 0 }), PR.floor(6, 5, '#6b3f28').at(30, 0, 0), PR.wall(6, 6, '#2f5a6a', 30, -1.6));
    // grandad's corner
    s.add(PR.room(6, 5, 4.2, { f: '#6b3f28', w1: '#7a2f3a', skirt: '#e8d8c0', rail: '#e8d8c0' }).at(20, 0, 0), PR.armchair(20, -.6, { c: '#4a5a3a' }), PR.lampF(21.3, -1.0, { c: '#ffd86a' }), PR.pic('1962', .6, .5, 18.8, 2.4, -2.4)); s.mark('up', 20, .1, 0);
    const cal = s.prop('cal', G(R(1.5, 1.7, .06, '#ffffff', 0, -.85, -.04, .03), R(1.5, .36, .07, '#c8202f', 0, .5, -.035, .03), PR.monitor((g, w, h, t) => { const k = Math.min(8, Math.floor(max0(t - s.wt(9, 'nine')) / .12)); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8202f'; g.fillRect(0, 0, w, h * .23); block(g, ['DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP'][k], w * .1, h * .04, w * .8, h * .15, { font: 'InterX', c: '#fff' }); block(g, String(9 - k), w * .1, h * .28, w * .8, h * .48, { font: 'Anton', c: '#1b1626' }); block(g, 'MONTHS LEFT', w * .1, h * .8, w * .8, h * .1, { font: 'InterX', c: '#8a8d96' }); }, 0, -.8, 0, 0, { w: 1.4, h: 1.6, stand: 0, res: 460 }))); cal.at(40, 1.5, 0); s.add(cal, PR.floor(6, 4, '#24346b').at(40, 0, 0), PR.wall(6, 6, '#3a5a9a', 40, -1.2));
    s.cams.wide = { eye: [0, 1.95, 5.4], look: [0, 1.75, -.6], fov: 44 };
    return (t, c) => { ha.run(t); s.p.ban.visible = t > 2.6; };
  },
  shots: `
1 wide push | mum:proud+clap, you:scared+rest | #ding ; #cheer:.4
.@mum cu mum crash | mum:proud+heart | #spark
.@Dear cu you crash | you:shock+gasp2 | #gasp
.@framed ins big p0 d.85 crash | - | #boom ; #fanfare
2 cu mum crash | mum:star+cheer | #cheer:.6
3 wide crash | mum:proud+hips, you:sweat+rest | #crowd:.5
.@There's ins ck p8 d.95 crash | - | #ding ; #boing
4 cu you crash | you:nerv+point | #tick
.@unfortunately ins big p-2 d.62 crash | - | #sting
5 cu mum crash | mum:happy+heart | #heart
.@modest cu you crash | you:cringe+facepalm | #wah
6 cu gd push | gd:flat+rest | #clock
.@hasn't fs gd crash | gd:at>up+stand+proud+rest | #creak ; #boom
7 cu gd crash | gd:proud+salute | #church:.6
.@hear cu gd d.85 push | gd:cry+heart | #heart
8 ins big p0 d.8 push | - | #tick
.@cake ins ck p8 d.85 crash | - | #tick
.@you've cu you push | you:worry+chin | #clock
9 cu you crash | you:sweat+gasp | #tick
.@nine ins cal p0 d.85 crash | - | #count ; #riser
10 cu you crash | you:grin+thumbs2 | #boom ; #badum
`.replace(' ; #crowd:.5', '').replace('#crowd:.5', '#cheer:.5'),
};
// scr 327 hire
D3[327] = {
  mood: 'nightin', title: 'A HIREVUE ON\n*CHRISTMAS DAY*', ho: { size: 122 }, end: { mode: 'hire', who: 'you,dad', arm: ['thumbs2', 'headhold'] }, stk: { per: .8 }, music: 'tense*.8', look: { key: [1.22, 1.02, .84], sky: [.48, .48, .6], exp: 1.12 },
  cast: { you: ['s2 h:side/chest t:suit/navy/white/red l:sky', 0, .15, 0, { base: 'sit', seat: .48, to: 'cam', arm: 'desk' }], dad: ['s2 h:bald/brown t:sweater/red l:tan mo:brown hat:crown/yellow w:1.1', 9, -9, -20, { to: 'you' }], nan: ['s1 h:bun/white t:dress/purple lash wr g:gold hat:crown/pink b:.92', 9, -9, 20, { to: 'you' }] },
  set(s) {
    const tract = (g, x, y, k) => { g.fillStyle = '#e0383e'; g.fillRect(x, y, k * .6, k * .28); g.fillRect(x, y - k * .24, k * .28, k * .26); g.fillStyle = '#1b1626'; g.beginPath(); g.arc(x + k * .14, y + k * .32, k * .19, 0, TAU); g.fill(); g.beginPath(); g.arc(x + k * .52, y + k * .36, k * .12, 0, TAU); g.fill(); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x + k * .14, y + k * .32, k * .08, 0, TAU); g.arc(x + k * .52, y + k * .36, k * .05, 0, TAU); g.fill(); };
    s.add(PR.room(6.6, 5.6, 3.9, { f: '#a5714a', w1: '#4a7ab0', skirt: '#ffffff' }), G(R(2.7, .34, 1.5, '#f4f1ec', 0, .1, 0, .06), R(2.8, .16, 1.55, '#8fd07a', 0, .42, .02, .06), R(2.9, .95, .12, '#e8d8c0', 0, .1, -.76, .04), ...[-.75, .75].map(x => R(.8, .2, .4, '#ffffff', x, .55, -.5, .08))).at(0, 0, -1.55), texq(2.7, .5, (g, W, H) => { g.fillStyle = '#8fd07a'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) tract(g, W * (.02 + i * .17), H * .42, H * .9); }, 0, .34, -.76, 0, { res: 300 }), PR.pic((g, w, h) => { g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h); tract(g, w * .18, h * .5, w * .95); }, .9, .7, .95, 2.75, -2.7), PR.shelf(2.75, -2.45, { w: .9, h: 1.7, seed: 7 }), PR.stool(0, .15, { h: .48, c: '#c8202f', r: .24 }), PR.table(1.5, .6, .74, '#c8a57a', { z: .75 }), PR.stack(0, .74, .75, .18, { n: 5, seed: 9, c: '#2f7d5a' }), PR.laptop((g, w, h) => { g.fillStyle = '#0e1330'; g.fillRect(0, 0, w, h); }, 0, .92, .72, PI, { w: .46 }), PR.xmas(-2.8, -.9, { h: 1.6, seed: 231 }));
    s.add(PR.win(-1.55, 1.35, -2.72, 0, { w: 1.25, h: 1.4, night: 1 }), PR.door(1.75, 0, -2.74, 0, { c: '#ffffff', open: .9 }), B(.95, 2.05, .02, '#ffe9b0!', 2.23, 0, -2.79)); const cu = [-1, 1].map(q => { const m = PR.curtain(.55, 1.75, '#e8605a', -1.55 + q * .72, 1.12, -2.58, { n: 4 }); s.add(m); return m; }); const cf = N(6, i => { const m = PR.flame(.5 + .25 * (i % 3)); m.at(-2.45 + i * .36, 1.2 + (i % 2) * .5, -2.45); s.add(m); return m; });
    // pudding, on fire
    const pud = s.prop('pud', G(PR.plate(.24), S(.17, '#3a2015', 0, .14, 0, 2), S(.12, '#fff8e6', 0, .25, 0, 1).sc(1.1, .6, 1.1), ...[-1, 1].map(q => S(.05, '#2f7d3a', q * .04, .34, 0, 1))), [0, .05, .16, 0, 0, 0, 1]); pud.at(0, -9, 0); const pfl = N(5, i => { const m = PR.flame(.26 + .1 * (i % 3), i % 2 ? '#5fa8ff' : '#ff8a1f'); m.at(cos(i * 1.26) * .09, .22, sin(i * 1.26) * .09); pud.add(m); return m; });
    const jug = s.prop('jug', G(C(.12, .1, .3, '#ff9a3a@.85', 0, -.15, 0, 12), T(.07, .018, '#e8ecf2', .15, 0, 0, 10), C(.125, .125, .02, '#e8ecf2', 0, .15, 0, 12)), [0, .02, .13, 0, 0, 0, 1]); jug.at(0, -9, 0);
    // what the firm sees
    const vw = s.prop('vw', G(R(1.94, 2.2, .08, '#24283a', 0, -1.1, -.05, .06), PR.monitor((g, w, h, t) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); const L = t >= s.wt(2) - .1; block(g, L ? 'A time you stayed calm under pressure' : 'Closes at midnight', w * .07, h * .06, w * .86, h * .22, { font: 'InterX', c: '#1b1626' }); g.fillStyle = '#4a7ab0'; g.fillRect(w * .07, h * .33, w * .86, h * .5); const bob = 4 * sin(t * 3); g.fillStyle = '#f0c8ac'; rr(g, w * .36, h * .44 + bob, w * .28, h * .22, w * .03); g.fill(); g.fillStyle = '#6b3f26'; g.fillRect(w * .35, h * .41 + bob, w * .3, h * .07); g.fillStyle = '#1b1626'; for (const x of [.44, .56]) { g.beginPath(); g.arc(w * x, h * .55 + bob, w * .018, 0, TAU); g.fill(); } g.fillStyle = '#24346b'; g.fillRect(w * .28, h * .68 + bob, w * .44, h * .15 - bob); g.fillStyle = Math.floor(t * 2) % 2 ? '#ff3a3a' : '#7a1a2a'; g.beginPath(); g.arc(w * .13, h * .38, w * .025, 0, TAU); g.fill(); block(g, L ? 'REC' : 'READY', w * .17, h * .355, w * .2, h * .05, { font: 'InterX', c: '#ffffff', al: 'left' }); block(g, t > s.wt(12) ? '0:0' + Math.max(0, 9 - Math.floor((t - s.wt(12)) * 3)) : '0:30', w * .7, h * .355, w * .2, h * .05, { font: 'Mono', c: '#ffffff' }); }, 0, -1.02, 0, 0, { w: 1.8, h: 2.04, stand: 0, res: 460 }))); vw.at(20, 1.55, 0); s.add(vw, PR.floor(6, 4, '#a5714a').at(20, 0, 0), PR.wall(6, 6, '#4a7ab0', 20, -1.2));
    const dog = s.prop('dg', PR.dog({ c: '#d9a066' })); dog.scale.setScalar(1.35); s.add(dog); const pd2 = G(PR.plate(.24), S(.17, '#3a2015', 0, .14, 0, 2), S(.12, '#fff8e6', 0, .25, 0, 1).sc(1.1, .6, 1.1)); s.add(pd2); s.add(PR.room(6, 4.4, 3.9, { f: '#a5714a', w1: '#4a7ab0', skirt: '#ffffff' }).at(34, 0, 0)); dog.at(33.75, 0, -.1); dog.rotation.y = .7; pd2.at(34.45, .01, .4);
    const sq = N(16, i => { const m = S(.05, '#ff9a3a!', 0, -9, 0, 0); s.add(m); return m; }); const sm = PR.puff(12, .4, '#5a5f6c', { sc: .28, up: 1.2, op: .55 }).at(-1.5, 1.9, -2.2); s.add(sm); const snw = N(46, i => { const m = S(.022 + .008 * (i % 3), '#ffffff!', 0, -9, 0, 0); s.add(m); return m; }); const cap = G(...N(7, i => S(.06 + .02 * (i % 3), '#ffffff', -.2 + i * .066, .29 + .03 * sin(i * 2), .02 * (i % 2), 1))); s.P.you.head.add(cap);
    // well done
    const cm = s.prop('cm', G(R(1.8, 1.3, .06, '#ffffff', 0, -.65, -.04, .05), sign('BANK OF AMERICA', 1.4, .32, { bg: '#ffffff', c: '#1b2a4a', d: .001 }, 0, .36, .002), sign('Best live example\nwe have ever seen', 1.55, .5, { bg: '#ffffff', c: '#1b1626', font: 'InterB', d: .001 }, 0, -.22, .002))); cm.at(46, 1.5, 0); s.add(cm, PR.floor(6, 4, '#24346b').at(46, 0, 0), PR.wall(6, 6, '#c8404a', 46, -1.2));
    s.mark('dr', 1.55, -.85, -28); s.mark('dw', -1.35, -1.75, 200); s.mark('nr', -1.3, -.55, 35); s.mark('nw', -1.0, -1.35, 190); s.cams.wide = { eye: [.05, 1.7, 5.0], look: [.02, 1.4, -.5], fov: 42 };
    return (t, c) => { pfl.forEach((m, i) => m.flick(t + i)); const f = c.on('fire') ? cl(c.cue('fire') / .6) * (c.on('wet') ? 1 - cl((c.cue('wet') - .25) / .4) : 1) : 0; cf.forEach((m, i) => { m.flick(t + i); m.scale.multiplyScalar(Math.max(.001, f)); m.visible = f > .02; }); const burnt = c.on('wet'); cu.forEach(m => m.visible = !(burnt && c.cue('wet') > .5)); sm.visible = c.on('fire') && t < s.wt(13); if (sm.visible) sm.run(t); const sn = c.on('snow'); snw.forEach((m, i) => { const q = (t * (.35 + (i % 5) * .05) + i * .381) % 1; m.position.set(-.95 + ((i * .618) % 1) * 1.9 + .1 * sin(t + i), sn ? 3.4 - q * 3.4 : -9, -.7 + ((i * .37) % 1) * 1.5); }); cap.visible = sn; if (t > s.wt(11)) pud.visible = false; const w = burnt ? c.cue('wet') : -1; sq.forEach((m, i) => { const q = w - i * .015; m.position.set(-1.0 - q * 1.3 - (i % 4) * .08, q > 0 && q < .6 ? 1.35 + q * 1.6 - 2.6 * q * q + (i % 3) * .1 : -9, -1.3 - q * 2.0); }); dog.position.y = c.on('nom') ? .03 * abs(sin(t * 14)) : 0; pd2.scale.setScalar(c.on('nom') ? Math.max(.3, 1 - c.cue('nom') * .5) : 1); };
  },
  shots: `
1 wide push | you:sweat+desk | #clock
.@midnight ins vw p0 d.8 crash | - | #sting
.@You're cu you crash | you:nerv+tie | #tick
.@tractor wide crash | you:flat+rest | #boing
2 ins vw p0 d.72 push | - | #beep
3 cu you crash | you:smile+steeple | #tick
.@Behind wide crash | dad:at>dr+happy+hold=pud+show, you:smile+steeple | #door ; #creak
.@He's#2 cu dad crash | dad:proud+hold=pud+show | #fire ; #whoosh
4 cu dad push | dad:happy+hold=pud+show | #fire
5 cu you crash | you:grin+talk | #tick
6 wide crash | you:nerv+rest, dad:shock+gasp2 | !fire ; #fire ; #siren:.5
7 cu you crash | you:sweat+talk | #fire
8 cu nan crash | nan:at>nr+happy+wave | #ding
9 cu you crash | you:proud+pointup | #sting
10 wide crash | you:focus+point, dad:at>dw+focus+reach, nan:at>nr+rest | #whoosh
.@Nan wide d.86 crash | nan:at>nw+focus+hold=jug+give, dad:shock+headhold | !wet ; #splash ; #steam
.@dog ins dg p8 d.95 crash | - | !nom ; #chew ; #bark
11 cu you crash | you:closed+pray, dad:at>9/-9 | #church:.5
12 ins vw p0 d.74 crash | - | #clock ; #tick
.@You cu you crash | you:grin+rest | !snow ; #ding
.@snowing wide crash | you:grin+rest, nan:at>nr+smile+wave | #wind ; #spark
13 ins cm p0 d.84 crash | - | #fanfare
`,
};
// scr 328 oa@test
D3[328] = {
  mood: 'warm', title: 'DAD GOT\n*A GILET*', ho: { size: 136 }, end: { mode: 'oa', who: 'mumg,dads', arm: ['hips', 'headhold'] }, stk: { per: .8 }, music: 'heist*.85', look: { key: [1.25, 1.05, .86], exp: 1.12 },
  cast: { dad: ['s2 h:slick/chest t:vest/navy/white/sky l:tan firm:GOLDMAN_SACHS', 0, .05, 0, { to: 'cam' }], dads: ['s2 h:side/chest t:shirt/sky l:tan', 40, -9, 0, { to: 'cam' }], dadp: ['s2 h:side/chest t:pj/green l:green', 0, .05, 0, { to: 'cam' }], mum: ['s2 h:bob/blond t:apron/red/white l:navy lash ear:gold', 20.72, -.15, -26, { to: 'cam' }], mumg: ['s2 h:bob/blond t:vest/navy/white/sky l:navy lash ear:gold firm:GOLDMAN_SACHS', 60, .1, 0, { to: 'cam' }] },
  set(s) {
    const liv = x => [PR.room(7, 5.6, 4, { f: '#a5714a', w1: '#5a8a7a', skirt: '#f4ead8' }).at(x, 0, 0), PR.xmas(x + 2.4, -1.8, { h: 2.6, seed: 241 }), hearth(x - 2.1, -2.35, { c: '#c8a088', n: 3 }), PR.win(x + .35, 1.4, -2.72, 0, { w: 1.5, h: 1.4, sky: ['#cfe4f4', '#ffffff'] })]; s.add(liv(0), PR.gift(1.35, 0, .3, { w: .6, h: .3, d: .5, c: '#2f5bff', r: '#ffffff' }), PR.gift(-1.4, 0, .4, { w: .5, h: .42, d: .4, c: '#c8202f' }), PR.gift(1.6, 0, -.5, { w: .4, h: .5, d: .4, c: '#ffb02f', r: '#ffffff' }));
    const ds = s.prop('ds', G(sign('MANAGING DIRECTOR', 1.9, .32, { bg: '#d9a92f', c: '#1b1626', font: 'InterX', d: .04 }, 0, .28, 0), sign('GOLDMAN SACHS', 1.9, .5, { bg: '#ffffff', c: '#1b2a4a', font: 'Serif', d: .04 }, 0, -.2, 0))); ds.at(0, -9, -1.2); s.add(ds);
    // kitchen
    s.add(PR.room(7, 5.6, 4, { f: '#c8a878', w1: '#ffc86a', skirt: '#ffffff' }).at(20, 0, 0), ...N(5, i => PR.cabinet(17.6 + i * 1.2, -2.4, { w: 1.16, h: .92, d: .6, c: '#5a7ac0', n: 2 })), B(6.1, .06, .66, '#f4ead8', 20, .92, -2.4), PR.win(20, 1.5, -2.72, 0, { w: 1.5, h: 1.2, sky: ['#cfe4f4', '#ffffff'] }), PR.table(1.9, .85, .8, '#a5714a', { x: 20.1, z: .55 }), ...N(9, i => S(.09, ['#e8c878', '#d9b464'][i % 2], 19.75 + (i % 4) * .15, .87 + Math.floor(i / 4) * .1, .55 + (i % 3) * .09, 1).sc(1.2, .85, .9)), sprouts(12, .16).at(20.65, .8, .6)); const ov = s.prop('ov', G(R(1.4, 1.5, .8, '#e8ecf2', 0, -.75, 0, .04), B(1.1, .78, .02, '#3a2015', 0, -.55, .41), B(1.0, .68, .02, '#ff9a3a!', 0, -.5, .412), turkey(.95).at(0, -.42, .42), B(1.1, .05, .06, '#8a8d96', 0, .3, .43), ...N(4, i => C(.05, .05, .05, '#2a2d36', 0, 0, 0, 10).rx(PI / 2).at(-.42 + i * .28, .52, .41)))); ov.at(30, 1.1, 0); s.add(ov, PR.floor(6, 4, '#c8a878').at(30, 0, 0), PR.wall(6, 6, '#ffc86a', 30, -1.0));
    const sl = s.prop('sl', G(R(1.95, 1.5, .07, '#24283a', 0, -.75, -.05, .05), PR.monitor((g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); block(g, 'Potatoes: strategic options', w * .06, h * .05, w * .88, h * .11, { font: 'InterX', c: '#1b2a4a', al: 'left' }); [['Roast', .78, '#2f5bff'], ['Mash', .52, '#5fb0ff'], ['Outsource', .95, '#d9a92f']].forEach(([a, v, c], i) => { const y = h * (.24 + i * .23); block(g, a, w * .06, y, w * .28, h * .11, { font: 'InterB', c: '#1b1626', al: 'left' }); g.fillStyle = c; g.fillRect(w * .37, y, w * .56 * v, h * .13); }); }, 0, -.69, 0, 0, { w: 1.82, h: 1.38, stand: 0, res: 460 }))); sl.at(36, 1.5, 0); s.add(sl, PR.floor(6, 4, '#24346b').at(36, 0, 0), PR.wall(6, 6, '#7399c6', 36, -1.2)); s.mark('dk', 19.42, -.15, 22); s.mark('di', 0, -.1, 0);
    // three o'clock
    s.add(liv(50), PR.armchair(50, -.5, { c: '#8a4a3a' })); s.mark('ch', 50, -.35, 0); const clk = s.prop('clk', G(PR.clock(0, 0, 0, { r: .6, h: 2, m: 58 }))); clk.at(90, 1.55, 0); s.add(clk, PR.floor(6, 4, '#a5714a').at(90, 0, 0), PR.wall(6, 6, '#5a8a7a', 90, -.6));
    // the zip
    const zp = s.prop('zp', G(R(2.2, 2.6, .2, '#24346b', 0, -1.3, -.12, .08), ...N(4, i => B(2.2, .035, .03, '#1a2850', 0, -.95 + i * .6, 0)), sign('GOLDMAN SACHS', .55, .2, { bg: '#24346b', c: '#ffffff', font: 'Serif', d: .001 }, .6, .55, .0))); const tee = N(22, i => { const m = B(.09, .05, .05, '#e8ecf2', (i % 2 ? .03 : -.03), 1.15 - i * .105, .0); zp.add(m); return m; }); const gap = poly([[-.34, .6], [.34, .6], [0, -.6]], .02, '#ffffff', 0, 0, -.002); zp.add(gap); const pull = G(R(.17, .22, .08, '#d9a92f', 0, -.11, 0, .03), T(.07, .02, '#d9a92f', 0, -.2, .02, 12), R(.09, .2, .03, '#d9a92f', 0, -.42, .02, .02)); zp.add(pull); const hd = G(R(.24, .18, .3, '#f0c8ac', 0, -.09, 0, .07), ...N(2, i => R(.08, .1, .22, '#f0c8ac', -.05 + i * .1, -.16, -.18, .03)), C(.06, .055, .7, '#f0c8ac', 0, -.05, .45, 8).rx(PI / 2.6)); zp.add(hd); zp.at(70, 1.5, 0); s.add(zp, PR.floor(6, 4, '#5a8a7a').at(70, 0, 0), PR.wall(6, 6, '#c8a088', 70, -1.2));
    s.add(liv(60), PR.armchair(61.25, -.95, { c: '#8a4a3a', ry: -.5 })); s.mark('c2', 61.2, -.82, -28); const zs = N(5, i => { const m = texq(.3, .3, (g, W, H) => { g.clearRect(0, 0, W, H); block(g, 'Z', 0, 0, W, H, { font: 'Lilita', c: '#ffffff' }); }, 0, -9, 0, 0, { cut: true, glow: 1 }); s.add(m); return m; });
    const lb = N(20, i => { const m = B(.045, .4, .01, ['#ffd23f!', '#ffffff!'][i % 2], 0, -9, 0); s.add(m); return m; });
    s.cams.wide = { eye: [.05, 1.75, 4.9], look: [.02, 1.45, -.4], fov: 42 }; s.cam('kt', [20.05, 1.8, 5.1], [20.05, 1.45, -.4], 42); s.cam('ar', [50, 1.6, 4.4], [50, 1.2, -.4], 42); s.cam('mg', [60.3, 1.75, 4.9], [60.3, 1.5, -.4], 42);
    return (t, c) => { const on = c.on('gilet'); s.P.dadp.root.visible = !on && t < s.tEnd; if (!on) s.P.dad.root.visible = false; else if (t < s.tEnd) s.P.dad.root.visible = true; ds.position.y = c.on('md') ? 2.75 + 1.6 * (1 - back(cl(c.cue('md') / .4))) : -9; const q = on ? c.cue('gilet') : -1; lb.forEach((m, i) => { const a = i / 20 * TAU, r = .4 + q * 3; m.position.set(cos(a) * r, q >= 0 && q < .45 ? 1.2 + sin(a) * r : -9, .5); m.rotation.z = a - PI / 2; }); const T0 = s.wt(10, 'Very'), T1 = s.wt(10, 'Slowly') + .7; const k = cl((t - T0) / (T1 - T0)); const y = lerp(1.05, -.85, Math.floor(k * 9) / 9 * .7 + k * .3); pull.position.set(0, y, .06); hd.position.set(.02, y - .36, .16); hd.rotation.x = .5; tee.forEach((m, i) => m.visible = 1.15 - i * .105 < y); gap.scale.set(.25 + k * .9, Math.max(.02, (1.2 - y) / 1.2), 1); gap.position.y = (1.2 + y) / 2; zs.forEach((m, i) => { const w = (t * .45 + i / 5) % 1; const at = t >= s.wt(9, 'asleep') ? (t >= s.wt(10, 'And') ? 61.4 : 50.35) : 0; m.position.set(at + w * .5, at ? 1.55 + w * 1.1 : -9, -.2); m.scale.setScalar(.4 + w * .8); }); };
  },
  shots: `
1 wide push | dadp:smile+rest | #ding
.@He wide d.94 crash | dad:proud+tie | !gilet ; #zap ; #whoosh
.@quarter cu dad crash | dad:mogsmirk+tie | #tick ; #slideup
.@managing wide crash | dad:proud+hips | !md ; #fanfare
2 cu dad push | dad:smug+steeple | #ding
3 cu mum crash | mum:flat+rest, dad:at>dk+smug+rest | #tick
.@oven ins ov p2 d1.0 crash | - | #fire:.5
4 cu dad crash | dad:sus+tie | #badum
5 cam kt crash | dad:at>dk+smug+hips, mum:sus+hips | #tick
.@options ins sl p0 d.78 crash | - | #slideup ; #ding
6 cu dad crash | dad:think+chin | #tick
.@upside cu dad d.85 crash | dad:mogsmirk+slideup | #sting
7 cu mum crash | mum:angry+point>dad | #gavel
8 cu dad crash | dad:smug+call | #ding
9 ins clk p0 d1.0 crash | - | #clock ; #tick
.@asleep cam ar crash | dad:at>ch+sit=.48+sleep+droop | #snore
10 ins zp p0 d.72 crash | - | #creak ; #tick@Very#2 ; #tick@Slowly
.@tries cu mumg crash | mumg:star+tie, dads:at>c2+sit=.48+sleep+droop | #zap ; #spark
11 cam mg push | mumg:evil+hips | #boom ; #sting
`.replace('dad:mogsmirk+slideup', 'dad:mogsmirk+steeple'),
};
// scr 329 puzzle@questions
D3[329] = {
  mood: 'nightin', gap: { 10: .85 }, title: '£130 MILLION\n*BY ACCIDENT*', ho: { size: 126 }, end: { mode: 'hire', who: 'nar,man', arm: ['steeple', 'cheer'] }, stk: { per: .8 }, music: 'spy*.85', look: { key: [1.25, .98, .74], sky: [.32, .32, .44], exp: 1.12, bloom: .5 },
  cast: { nar: ['s2 h:slick/black t:suit/char/white/red l:char mo:black', 0, -.45, 0, { base: 'sit', seat: .47, to: 'cam', arm: 'steeple' }], man: ['s2 h:side/brown t:pj/royal l:royal hat:santa/red', 40, .0, 0, { to: 'cam' }], lady: ['s4 h:bun/black t:suit/red/white l:char lash lan:red/SANTANDER', 51.35, .35, -40, { to: 'man' }] },
  set(s) {
    const ha = hearth(-1.75, -2.35, { c: '#4a3038', n: 3 }); s.add(PR.room(6.6, 5.6, 4.2, { f: '#3a2018', w1: '#3a2438', skirt: '#1b1020' }), ha, PR.armchair(0, -.6, { c: '#7a1f2a' }), PR.xmas(1.95, -1.9, { h: 2.6, seed: 251 }), PR.lampF(1.15, -1.3, { c: '#ffb84a' }), PR.table(.5, .5, .55, '#3a2018', { r: 1, x: -.85, z: .05 }), C(.05, .035, .12, '#e8b04a@.85', -.85, .55, .05, 10));
    // money, coming down like snow
    const note = () => G(B(.34, .17, .008, '#7cc48a'), sign('£', .12, .13, { bg: '#5aa86a', c: '#ffffff', font: 'InterX', d: .001 }, 0, .085, .006)); s.add(PR.floor(18, 14, '#e6edf8').at(20, 0, 0), PR.wall(24, 12, '#141c4a', 20, -7), ...N(5, i => house(16.4 + i * 1.8, -3.2 - (i % 2) * .6, { w: 1.6, h: 1.6 + (i % 3) * .3, d: 1.2, c: ['#c8705a', '#e8b86a', '#7a98b8', '#b87a8a', '#d8c8a8'][i], roof: '#f4f8ff' })), PR.post(18.2, -1.2, { h: 2.3 }), PR.post(22, -1.2, { h: 2.3 }), S(.55, '#fff6d0!', 22.4, 5.4, -6.8, 2)); const rn = rng('mny'); const mn = N(64, i => { const m = note(); s.add(m); return { m, x: 17.8 + rn() * 4.4, z: -2.0 + rn() * 3.2, p: rn(), v: .22 + rn() * .16, q: rn() * 6 }; });
    // paid. and paid again
    const phn = s.prop('phn', G(R(1.1, 2.0, .1, '#1b1626', 0, -1.0, 0, .11), PR.monitor((g, w, h, t) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#5a7ae0'); q.addColorStop(1, '#8a5ad0'); g.fillStyle = q; g.fillRect(0, 0, w, h); block(g, '08:00', w * .2, h * .06, w * .6, h * .12, { font: 'InterB', c: '#ffffff' }); block(g, 'Saturday 25 December', w * .16, h * .185, w * .68, h * .035, { font: 'InterM', c: '#e8ecff' }); const N_ = [s.wt(2) - .05, s.wt(2, 'twice') - .15]; N_.forEach((a, i) => { if (t < a) return; const k = back(cl((t - a) / .22)); const y = h * (.27 + i * .2); g.save(); g.translate(w / 2, y + h * .085); g.scale(k, k); g.translate(-w / 2, -y - h * .085); rr(g, w * .06, y, w * .88, h * .17, w * .05); g.fillStyle = 'rgba(255,255,255,.94)'; g.fill(); block(g, i ? 'Paid again' : 'You have been paid', w * .12, y + h * .025, w * .76, h * .038, { font: 'InterB', c: '#5a6070', al: 'left' }); block(g, '+ £1,840.00', w * .12, y + h * .075, w * .76, h * .07, { font: 'InterX', c: '#1f9d55', al: 'left' }); g.restore(); }); }, 0, -.94, .052, 0, { w: 1.0, h: 1.88, stand: 0, res: 460 }))); phn.at(30, 1.5, 0); s.add(phn, PR.floor(6, 4, '#a5714a').at(30, 0, 0), PR.wall(6, 6, '#e0a04a', 30, -1.2));
    s.add(PR.room(6, 5, 4, { f: '#c8a878', w1: '#ffc86a', skirt: '#ffffff' }).at(40, 0, 0), PR.win(39.0, 1.4, -2.42, 0, { w: 1.3, h: 1.3, sky: ['#cfe4f4', '#ffffff'] }), PR.xmas(41.7, -1.4, { h: 2.4, seed: 252 }), ...N(4, i => PR.cabinet(37.8 + i * 1.0, -2.1, { w: .96, h: .9, d: .55, c: '#4a8a7a', n: 2 })));
    const gl = s.prop('gl', G(R(1.85, 1.5, .07, '#1b1626', 0, -.75, -.05, .05), PR.monitor((g, w, h, t) => { const on = Math.floor(t * 4) % 2; g.fillStyle = '#0e1430'; g.fillRect(0, 0, w, h); block(g, 'PAYMENTS SCHEDULE', w * .07, h * .07, w * .86, h * .1, { font: 'Mono', c: '#8ab8ff' }); ['25 DEC   RUN 1   SENT', '25 DEC   RUN 1   SENT'].forEach((x, i) => { g.fillStyle = i ? (on ? '#c8202f' : '#6a1a2a') : '#1f5a3a'; g.fillRect(w * .07, h * (.27 + i * .22), w * .86, h * .17); block(g, x, w * .1, h * (.305 + i * .22), w * .8, h * .1, { font: 'Mono', c: '#ffffff' }); }); block(g, 'x 75,000', w * .2, h * .74, w * .6, h * .2, { font: 'Anton', c: '#ffd23f' }); }, 0, -.7, 0, 0, { w: 1.72, h: 1.4, stand: 0, res: 460 }))); gl.at(34.5, 1.5, 0); s.add(gl, PR.floor(4, 4, '#24346b').at(34.5, 0, 0), PR.wall(4, 6, '#2f4a8a', 34.5, -1.2));
    // he's bought a hot tub
    s.add(PR.floor(14, 12, '#edf3fb').at(50, 0, 0), PR.wall(18, 9, '#8ac0ea', 50, -5), house(47.3, -3.4, { w: 3.0, h: 2.5, c: '#c8705a', roof: '#f8faff' }), PR.xmas(53.3, -2.0, { h: 2.6, seed: 253 }), C(1.0, 1.0, .78, '#7a4a2a', 50, 0, .1, 24, { ds: true }), T(1.0, .06, '#a5714a', 50, .8, .1, 24).rx(PI / 2), C(.95, .95, .02, '#6ad0f0', 50, .7, .1, 24), ...N(12, i => S(.07 + .03 * (i % 3), '#ffffff', 50 + cos(i * 2.4) * (.3 + (i % 4) * .15), .73, .1 + sin(i * 2.4) * (.3 + (i % 4) * .15), 1)), sign('SOLD', .5, .22, { bg: '#c8202f', c: '#ffffff', font: 'InterX', d: .02 }, 50, .42, 1.12)); const stm = PR.puff(12, .5, '#ffffff', { sc: .16, up: 1.1, op: .25 }).at(50, .9, -.3); s.add(stm); s.mark('tub', 50, .0, 0); const clip = s.prop('clip', G(R(.3, .4, .02, '#1b1626', 0, -.2, 0, .01), B(.26, .33, .004, '#ffffff', 0, -.19, .012), ...N(4, i => B(.18, .012, .002, '#8a8d96', 0, .08 - i * .06, .016))), [0, .02, .12, 0, 0, 0, 1]); clip.at(0, -9, 0);
    // all the other banks
    const bk = s.prop('bk', G(...N(5, i => G(R(.62, .1, .5, '#e6dabf', 0, 0, 0, .02), R(.52, .5, .36, ['#e8dcc4', '#d4dce8', '#e8d0c8', '#d0e4d4', '#e0d4e8'][i], 0, .1, -.03, .02), ...N(3, k => C(.03, .035, .48, '#ffffff', -.18 + k * .18, .1, .18, 8)), poly([[-.33, 0], [.33, 0], [0, .2]], .46, '#e6dabf', 0, .6, 0), G(S(.13, '#4fa06a', 0, .12, 0, 1), C(.03, .06, .07, '#4fa06a', 0, .22, 0, 8), sign('£', .1, .11, { bg: '#4fa06a', c: '#ffffff', font: 'InterX', d: .001 }, 0, .12, .125)).at(.18, 0, .42)).at(-1.35 + i * .675 + 0, (i % 2) * .0, (i % 2) * -.55)))); bk.at(60, .85, 0); s.add(bk, PR.table(3.6, 1.8, .85, '#5a3420', { x: 60, z: 0 }), PR.floor(8, 6, '#3a2018').at(60, 0, 0), PR.wall(9, 7, '#24483a', 60, -2.2));
    // and its name
    const LT = 'SANTANDER'.split('').map((ch, i) => { const sa = i < 5; const g = G(sign(ch, .42, .62, { bg: sa ? '#c8202f' : '#ffffff', c: sa ? '#ffffff' : '#c8202f', font: 'Lilita', d: .16 }, 0, 0, 0)); s.add(g); return g; }); s.prop('nm', G(B(2.7, 1.6, .2, '#000000@0'))).at(80, 1.0, 0); s.p.nm.visible = false; const hat = G(C(.0, .2, .42, '#c8202f', 0, .06, 0, 10).rz(.25), T(.2, .06, '#ffffff', 0, .05, 0, 12).rx(PI / 2), S(.075, '#ffffff', -.12, .47, 0, 1)); s.add(hat); const lg = sign('SANTANDER', 2.2, .48, { bg: '#ffffff', c: '#ec0000', d: .03 }, 80, 3.25, -1.0); s.add(lg, PR.floor(12, 8, '#edf3fb').at(80, 0, 0), PR.wall(14, 9, '#1b2456', 80, -2.6), PR.xmas(78.1, -1.4, { h: 2.5, seed: 254 }), PR.xmas(81.9, -1.4, { h: 2.5, seed: 255 })); const sn = snowf(s, 60, 6, 5, 4, 80, 0), sn2 = snowf(s, 40, 6, 4.5, 4, 50, 0);
    s.cams.wide = { eye: [.0, 1.6, 4.5], look: [0, 1.35, -.5], fov: 42 }; s.cam('sky', [20, 1.5, 5.6], [20, 2.1, -.8], 48); s.cam('tb', [50.3, 1.75, 4.9], [50.35, 1.2, 0], 42); s.cam('nm', [80, 1.6, 6.0], [80, 1.7, 0], 42);
    return (t, c) => { ha.run(t); stm.run(t); sn(t); sn2(t); mn.forEach(o => { const q = (t * o.v + o.p) % 1; o.m.position.set(o.x + .25 * sin(t * 1.5 + o.q), 5.4 - q * 5.4, o.z); o.m.rotation.set(sin(t * 2.2 + o.q) * .9, t * .8 + o.q, .4 * sin(t * 1.7 + o.q)); }); phn.rotation.z = t < s.wt(2, 'Wages') || (t > s.wt(2, 'twice') - .1) ? .03 * sin(t * 55) * (t > s.wt(2) - .1 ? 1 : 0) : 0; const a = s.wt(9) - .05, b = s.u[8].w && s.u[8].w[1] ? s.u[8].w[1][0] - .05 : a + 1; LT.forEach((g, i) => { const sa = i < 5; const q = t - (sa ? a + i * .05 : b + (i - 5) * .06); const k = q > 0 ? back(cl(q / .25)) : 0; const x = sa ? 80 + (i - 2) * .455 : 80 + (i - 6.5) * .455; const y = sa ? 2.02 : 1.36; g.position.set(x, q > 0 ? y + (1 - k) * (sa ? 1.4 : -1.2) : -9, .2); g.rotation.z = sa ? .03 * sin(t * 3 + i) : 0; }); hat.position.set(80 - 2 * .455 - .06, t > a + .3 ? 2.3 : -9, .25); hat.rotation.z = .2; lg.visible = t > b + .35; };
  },
  shots: `
1 wide push | nar:flat+steeple | #fire:.4 ; #sting
.@Christmas cu nar crash | nar:sus+pointup | #tick
.@gave cam sky crash | - | pop:£130,000,000~yellow~360~170 ; #cash ; #coin@million
.@accident cu nar crash | nar:mogsmirk+shrug | #badum
2 ins phn p0 d.86 crash | - | #msg
.@Wages ins phn p0 d.8 | - | #tick
.@Everybody cam sky crash | - | #slot ; #coin
.@twice ins phn p0 d.74 crash | - | #msg ; #cash
3 cu man crash | man:star+cheer | #cheer:.6 ; #ding
4 ins gl p0 d.86 crash | - | #wrong ; #glitch
.@ask cu nar crash | nar:flat+rub | #wah
5 two lady,man crash | man:at>tub+sit=.55+happy+rest, lady:nerv+hold=clip+show | #tick
.@have cu lady crash | lady:sweat+tilt+pray | #ding
6 cam tb crash | man:at>tub+sit=.55+proud+thumbs2, lady:shock+rest | #splash ; #bubble
7 ins bk p16 d.62 crash | - | #coin ; #tick
.@After cu nar crash | nar:sus+count | #badum
8 cu nar push | nar:smug+chin | #clock ; #riser
9 cam nm crash | - | #sleigh ; #boom
`,
};
// scr 330 hire@camera
D3[330] = {
  mood: 'nightin', title: "HER DAD'S\n*AN MD*", ho: { size: 136 }, end: { mode: 'hire', who: 'you,dad', arm: ['tie', 'cross'] }, stk: { per: .8 }, music: 'tense*.8', look: { key: [1.22, 1.02, .84], sky: [.42, .42, .5], exp: 1.12 },
  cast: { dad: ['s4 h:side/grey t:suit/navy/white/gold l:navy g:black firm:J.P._MORGAN', 0, -1.35, 0, { base: 'sit', seat: .48, to: 'you', arm: 'steeple' }], mum: ['s4 h:bob/black t:dress/wine lash ear:gold', -.92, -1.3, 8, { base: 'sit', seat: .48, to: 'you', arm: 'desk' }], gf: ['s4 h:long/black t:sweater/cream l:navy lash hat:crown/pink', .92, -1.3, -8, { base: 'sit', seat: .48, to: 'dad', arm: 'desk' }], you: ['s2 h:curtain/brown t:shirt/sky/navy l:navy', 0, 1.35, 180, { base: 'sit', seat: .48, to: 'dad', arm: 'desk' }], ex: ['s3 h:slick/black t:suit/tan/white l:tan', 40, .05, 0, { to: 'cam' }] },
  set(s) {
    const cardN = (tx, x) => sign(tx, .42, .15, { bg: '#ffffff', c: '#1b1626', font: 'Serif', d: .02 }, x, .83, -.42).rx(-.2); s.add(PR.room(6.6, 6.4, 4.2, { f: '#5a3a28', w1: '#2f3f5a', skirt: '#d8c8a8', rail: '#d8c8a8' }), PR.table(2.9, .8, .74, '#5a3420', { z: -.7 }), cardN('DAD', 0), cardN('MUM', -.92), cardN('SOPHIE', .92), C(.09, .07, .26, '#bfe4f4@.6', .46, .74, -.6, 12), C(.08, .07, .16, '#8fd0ff@.6', .46, .75, -.6, 12), ...[-.3, .7].map(x => C(.035, .03, .11, '#dff0fa@.6', x, .74, -.6, 8)), PR.stack(-.35, .74, -.75, .05, { n: 2, seed: 3 }), PR.xmas(2.55, -2.3, { h: 2.7, seed: 261 }), PR.pic((g, w, h) => { g.fillStyle = '#e8d8b8'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a2e20'; block(g, 'OUR VALUES', w * .1, h * .1, w * .8, h * .2, { font: 'Serif', c: '#4a2e20' }); block(g, 'Roast. Pudding.', w * .1, h * .42, w * .8, h * .16, { font: 'Serif', c: '#7a5a3a' }); block(g, 'Punctuality.', w * .1, h * .64, w * .8, h * .16, { font: 'Serif', c: '#7a5a3a' }); }, 1.5, .85, -1.2, 2.75, -3.1), PR.win(1.15, 1.6, -3.12, 0, { w: 1.1, h: 1.4, night: 1 }), PR.chair(0, 1.45, { ry: PI, c: '#7a4a2f' }), PR.plant(-2.8, 2.4, { h: 1.2 }), PR.shelf(1.9, 2.9, { w: 1.3, h: 2.0, ry: PI, seed: 5 }), PR.lampF(-1.6, 2.6, { c: '#ffd86a' }), PR.pic('HOME', .9, .5, 0, 2.5, 3.08, PI));
    // the agenda
    const page = (n, x, dr, bg) => { const p = s.prop(n, G(B(1.6, 2.0, .02, '#fffdf7', 0, -1.0, 0), PR.monitor((g, w, h, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); dr(g, w, h, t); }, 0, -.96, .012, 0, { w: 1.5, h: 1.9, stand: 0, res: 480 }))); p.at(x, 1.5, 0); s.add(p, PR.floor(6, 4, '#5a3a28').at(x, 0, 0), PR.wall(6, 6, bg, x, -1.2)); return p; }; page('ag', 20, (g, w, h) => { block(g, 'AGENDA', w * .08, h * .05, w * .84, h * .13, { font: 'Serif', c: '#4a2e20' }); [['12:00', 'Introductions'], ['12:05', 'Why us?'], ['12:30', 'Numerical test'], ['13:00', 'Group exercise'], ['13:30', 'Pudding']].forEach(([a, b], i) => { block(g, a, w * .08, h * (.23 + i * .095), w * .24, h * .06, { font: 'Mono', c: '#8a7a6a', al: 'left' }); block(g, b, w * .36, h * (.23 + i * .095), w * .58, h * .062, { font: 'InterB', c: '#1b1626', al: 'left' }); }); }, '#4a6a8a');
    const ts = s.prop('ts', G(C(.95, .7, .07, '#f4f1ec', 0, 0, 0, 28), G(B(.78, .012, 1.0, '#ffffff', 0, .08, 0), PR.monitor((g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); block(g, 'NUMERICAL TEST', w * .08, h * .05, w * .84, h * .11, { font: 'InterX', c: '#c8202f' }); ['12 prawns,', '5 guests.', 'Prawns each?'].forEach((x, i) => block(g, x, w * .1, h * (.22 + i * .13), w * .8, h * .1, { font: 'InterB', c: '#1b1626', al: 'left' })); ['A  2', 'B  2.4', 'C  ask Mum'].forEach((x, i) => block(g, x, w * .14, h * (.65 + i * .1), w * .7, h * .075, { font: 'InterM', c: '#4a5060', al: 'left' })); }, 0, 0, 0, 0, { w: .74, h: .96, stand: 0, res: 700 }).rx(-PI / 2).at(0, .1, .48)).ry(.12), ...N(4, i => T(.07, .03, '#ff9a7a', -.62 + (i % 2) * .08, .1, -.3 + i * .2, 10).rx(PI / 2)), S(.1, '#5fa53a', .62, .12, -.2, 1), S(.08, '#7cbc4a', .66, .11, .05, 1), rod([.98, .03, -.4], [.98, .03, .5], .02, '#c9ccd4'))); ts.at(26, .8, 0); s.add(ts, PR.table(2.8, 1.9, .8, '#5a3420', { x: 26, z: 0 }), PR.floor(6, 5, '#5a3a28').at(26, 0, 0), PR.wall(6, 6, '#7a3a4a', 26, -1.8));
    // group exercise
    s.add(PR.room(6, 5, 4, { f: '#c8a878', w1: '#8ac0b0', skirt: '#ffffff' }).at(33, 0, 0), PR.table(2.6, .75, .86, '#f4ead8', { x: 33, z: .45 }), R(1.0, .12, .55, '#c9ccd4', 33, .84, .45, .03), ...N(14, i => S(.08 + .03 * (i % 3), '#ffffff', 32.65 + (i % 7) * .115, 1.0 + (i > 6 ? .08 : 0), .4 + (i % 2) * .1, 1)), ...[0, 1].map(k => G(...N(9, i => C(.2, .15, .03, i % 2 ? '#ffffff' : '#dfe8f6', .015 * sin(i * 3), i * .036, 0, 16))).at(k ? 34.05 : 31.95, .86, .45)), PR.win(33, 1.5, -2.42, 0, { w: 1.5, h: 1.2, night: 1 }), sign('GROUP EXERCISE', 1.6, .3, { bg: '#ffffff', c: '#4a2e20', font: 'InterX', d: .02 }, 33, 3.05, -2.4)); s.mark('w1', 33, -.25, 0); s.mark('w2', 32.3, -.25, 12); s.mark('w3', 33.7, -.25, -12);
    // the other candidate
    s.add(PR.room(6, 5, 4, { f: '#5a3a28', w1: '#2f3f5a', skirt: '#d8c8a8' }).at(40, 0, 0), Q(1.3, 2.4, '#24346b!', 40, 1.2, -2.38), ...[-1, 1].map(q => B(.12, 2.5, .2, '#f4ead8', 40 + q * .7, 0, -2.36)), B(1.52, .14, .2, '#f4ead8', 40, 2.42, -2.36), T(.26, .06, '#2f7d3a', 40, 2.95, -2.3, 14), PR.xmas(42.0, -1.4, { h: 2.3, seed: 262 })); const cb = s.prop('cb', G(R(.72, .04, .4, '#a5714a', 0, 0, 0, .02), poly([[0, 0], [.26, 0], [.26, .16]], .14, '#ffd23f', -.32, .04, 0), S(.1, '#fff4d8', .08, .09, .02, 1).sc(1.2, .6, 1.2), R(.13, .12, .13, '#f4a03a', .27, .04, .0, .02), ...N(5, i => S(.03, '#6a2f7a', .0 + (i % 3) * .05, .06 + Math.floor(i / 3) * .05, .15, 1))), [0, .02, .2, 0, 0, 0, 1]); cb.at(0, -9, 0);
    const em = s.prop('em', G(R(1.8, 1.5, .06, '#24283a', 0, -.75, -.04, .05), PR.monitor((g, w, h, t) => { const on = t > s.wt(11, 'to#2') - .1; g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a2e20'; g.fillRect(0, 0, w, h * .16); block(g, "From: Sophie's dad", w * .06, h * .035, w * .8, h * .09, { font: 'InterB', c: '#ffffff', al: 'left' }); block(g, 'We are delighted to', w * .07, h * .22, w * .86, h * .1, { font: 'InterB', c: '#1b1626', al: 'left' }); block(g, 'invite you to', w * .07, h * .34, w * .6, h * .1, { font: 'InterB', c: '#1b1626', al: 'left' }); if (on) block(g, 'EASTER', w * .1, h * .47, w * .8, h * .34, { font: 'Anton', c: '#2f9d55' }); }, 0, -.69, 0, 0, { w: 1.68, h: 1.38, stand: 0, res: 460 }))); em.at(50, 1.5, 0); s.add(em, PR.floor(6, 4, '#5a3a28').at(50, 0, 0), PR.wall(6, 6, '#5a8a7a', 50, -1.2));
    s.cams.wide = { eye: [.55, 2.15, 3.1], look: [-.05, 1.15, -1.0], fov: 46 }; s.cam('pn', [.75, 1.9, 2.75], [-.02, 1.2, -1.2], 54); s.cam('wu', [33, 1.75, 5.0], [33, 1.5, -.2], 42); s.cam('ex', [40, 1.6, 4.5], [40, 1.4, -.2], 42);
    return (t, c) => { };
  },
  shots: `
1 cam pn push | dad:flat+steeple, mum:flat+rest, gf:nerv+facepalm, you:rest | #sting ; #tick
.@dad cu dad crash | dad:sus+steeple | #ding
.@He's ins ag p0 d.8 crash | - | #paper
2 cu dad push | dad:flat+steeple | #clock
3 cu you crash | you:smile+heart | #heart
4 cu dad crash | dad:sus+write | #scrib
.@Which cu dad d.85 crash | dad:flat+tilt+look>cam | #sting
5 cu you crash | you:sweat+shrug | #tick
.@roast cu you d.85 | you:grin+tie | #badum
6 ins ts p44 d.68 crash | - | #ding ; #count
.@group cam wu crash | you:at>w1+stand+focus+rub, gf:at>w2+stand+sad+rub, mum:at>w3+stand+flat+cross | #splash ; #bubble
.@washing cam wu d.86 crash | you:tired+rub | #squeak
7 cu dad push | dad:smug+tie, you:at>0/1.35/180+sit=.48+rest, gf:at>.92/-1.3/-8+sit=.48+rest, mum:at>-.92/-1.3/8+sit=.48+rest | #tick
.@candidate cu you crash | you:shock+gasp | #gasp ; #boom
8 cam ex crash | ex:smug+hips | #bell ; #door
.@her cu ex crash | ex:mogsmirk+tie | #sting
.@cheeseboard ins cb p12 d1.1 crash | ex:smug+hold=cb+give | #spark
9 cu gf crash | gf:angry+stop2 | #gavel
10 cu you crash | you:tired+phone2 | #clock
.@you ins em p0 d.84 crash | - | #msg
11 ins em p0 d.8 push | - | #riser
.@to#2 ins em p0 d.72 crash | - | #fanfare ; #cheer:.5
`.replace(' mo:none', ''),
};
// == hampers
export const hamper = (sc = 1, { bow = '#c8202f', aaa, open = 0, c = '#c89a5a' } = {}) => { const lid = G(R(1.0, .12, .7, shade(c, 1.12), 0, 0, .35, .03), B(.12, .125, .71, bow, 0, 0, .35), ...[-1, 1].map(q => T(.13, .035, bow, q * .12, .2, .35, 10).rz(q * .5)), S(.06, bow, 0, .16, .35, 1)).at(0, .56, -.35); lid.rotation.x = -open; const g = G(R(.96, .56, .66, c, 0, 0, 0, .04), ...N(3, i => B(.98, .035, .68, shade(c, .82), 0, .1 + i * .17, 0)), ...N(5, i => B(.03, .54, .68, shade(c, .9), -.38 + i * .19, .01, 0)), B(.12, .57, .68, bow, 0, 0, 0), lid, aaa && G(C(.17, .17, .02, '#ffd23f', 0, 0, 0, 16).rx(PI / 2), sign('AAA', .26, .13, { bg: '#ffd23f', c: '#7a4a12', font: 'InterX', d: .001 }, 0, 0, .026)).at(.27, .3, .35)); g.lid = lid; g.scale.setScalar(sc); return g; };
export const uglyC = () => { const h = G(C(.2, .23, .5, '#b8a04a', 0, 0, 0, 10), ...N(7, i => C(.03, .05, .12 + .07 * (i % 3), '#c8b05a', cos(i * .9) * .2, .5 - .12 - .07 * (i % 3), sin(i * .9) * .2, 6)), C(.012, .012, .1, '#1b1626', 0, .5, 0, 5), ...[-1, 1].map(q => G(S(.06, '#ffffff', 0, 0, 0, 1), S(.03, '#1b1626', .01 * q, -.01, .045, 1)).at(q * .085, .3, .19)), rod([-.08, .14, .215], [.08, .16, .215], .014, '#1b1626'), sign('PINE & HAM', .3, .09, { bg: '#e8dcb0', c: '#6b5a1a', font: 'InterX', d: .001 }, 0, .06, .235)); return h; };
// scr 331 puzzle@questions
D3[331] = {
  mood: 'warm', gap: { 10: .6 }, title: 'THE CANDLE THAT\n*BROKE THE ECONOMY*', ho: { size: 100 }, end: { mode: 'hire', who: 'mark,jean', arm: ['shrug', 'hips'] }, stk: { per: .8 }, music: 'epic*.75', foot: false, look: { key: [1.25, 1.04, .84], exp: 1.12 },
  cast: { you: ['s2 h:side/brown t:sweater/royal l:navy hat:crown/red', 19.0, -.1, 10, { to: 'cam' }], jean: ['s2 h:curly/ginger t:dress/teal lash lips:red ear:gold', 19.68, -.1, 4, { to: 'cam' }], carol: ['s5 h:bun/black t:dress/gold lash', 20.36, -.1, -4, { to: 'cam' }], st: ['s2 h:bald/brown t:sweater/orange l:tan mo:brown w:1.15', 21.06, -.1, -10, { to: 'cam' }], mark: ['s2 h:slick/blond t:suit/navy/white/red l:navy g:black', 40, -.4, 0, { to: 'cam' }] },
  set(s) {
    const cn0 = s.prop('cn0', uglyC()); cn0.scale.setScalar(2.1); cn0.at(0, .75, 0); s.add(cn0, C(.75, .85, .75, '#f1e3d0', 0, 0, 0, 20), PR.floor(7, 6, '#8a5a3a').at(0, 0, 0), PR.wall(8, 7, '#7a3a5a', 0, -1.8), PR.spot(1.2, 5, 2.5, 0, 0));
    s.add(PR.room(7, 6, 4, { f: '#a5714a', w1: '#e8b86a', skirt: '#ffffff' }).at(20, 0, 0), PR.xmas(22.3, -1.9, { h: 2.6, seed: 271 }), PR.win(19.0, 1.5, -2.92, 0, { w: 1.4, h: 1.3, sky: ['#cfe4f4', '#ffffff'] }), PR.sofa(20.4, -2.0, { w: 2.0, c: '#5a8a9a' })); const cd = uglyC(); cd.scale.setScalar(.72); s.add(cd); s.prop('cdm', cd);
    // the idea
    s.add(PR.room(6.6, 5.4, 4, { f: '#5a4a6a', w1: '#4a5a8a', skirt: '#d8d0e8' }).at(40, 0, 0), PR.table(2.3, .9, .8, '#c8a57a', { x: 40, z: .3 }), PR.win(38.6, 1.4, -2.62, 0, { w: 1.4, h: 1.5, night: 1, city: 1 }), sign('THE BANK', 1.3, .34, { bg: '#ffffff', c: '#24346b', font: 'Serif', d: .03 }, 40.7, 3.0, -2.6)); const bits = [G(uglyC()).sc(.8), G(R(.26, .4, .16, '#9ad0e8', 0, 0, 0, .03), sign('BATH\nSALTS', .2, .2, { bg: '#ffffff', c: '#2f7f9a', font: 'InterX', d: .001 }, 0, .2, .082)), G(C(.14, .14, .3, '#a5502a@.9', 0, 0, 0, 14), C(.15, .15, .05, '#d9a92f', 0, .3, 0, 14), sign('CHUTNEY\n1998', .2, .17, { bg: '#fff8e6', c: '#6b3a1c', font: 'InterX', d: .001 }, 0, .15, .142))]; bits.forEach(b => s.add(b)); const hm = s.prop('hm', G(hamper(1.0, { aaa: 1 }))); s.add(hm); s.prop('tb', G(B(1.6, .8, .4, '#000000@0'))).at(40, 1.15, .4); s.p.tb.visible = false;
    // everybody wants one
    s.add(PR.floor(20, 16, '#b8c8e0').at(60, 0, 0), PR.wall(22, 10, '#6a4ab0', 60, -7)); mob(s, 5, { x0: 57.6, x1: 62.4, z0: -1.1, dz: -.85, dy: .1, n: 7, seed: 21, act: 'jump' }); const hu = G(hamper(1.25, { aaa: 1 })); s.add(hu); const price = PR.digi(t => '£' + Math.round(30 * Math.pow(18, cl((t - s.wt(5)) / Math.max(.5, s.u[4].e - s.u[4].s - .6)))), 1.6, .62, 60, 3.15, -.6, 0, { c: '#4be08a' }); s.add(price, B(.08, 2.6, .08, '#3a3d48', 60, 0, -.7));
    const loan = s.prop('loan', G(R(1.7, 1.25, .06, '#ffffff', 0, -.62, -.04, .04), sign('LOAN', 1.4, .42, { bg: '#ffffff', c: '#1b1626', font: 'Anton', d: .001 }, 0, .3, .002), sign('for: hampers', 1.2, .22, { bg: '#ffffff', c: '#5a6070', font: 'InterB', d: .001 }, 0, -.08, .002), sign('APPROVED', 1.2, .3, { bg: '#ffffff', c: '#2f9d55', font: 'InterX', d: .001 }, 0, -.4, .004).rz(.08))); loan.at(70, 1.5, 0); s.add(loan, PR.floor(6, 4, '#24346b').at(70, 0, 0), PR.wall(6, 6, '#4a6ad0', 70, -1.2));
    // hampers full of hampers
    const nest = s.prop('nest', G(hamper(1.7, { aaa: 1, open: 1.9 }), hamper(.95, { bow: '#2f9d55', open: 1.9 }).at(0, .62, .05), hamper(.5, { bow: '#2f5bff', open: 1.9 }).at(0, 1.0, .08), hamper(.27, { bow: '#ffd23f' }).at(0, 1.22, .1))); nest.at(80, .5, 0); s.add(nest, PR.table(2.4, 1.6, .5, '#7a4a2a', { x: 80, z: 0 }), PR.floor(6, 5, '#8a5a3a').at(80, 0, 0), PR.wall(7, 7, '#2f7a6a', 80, -1.7));
    // somebody looks
    s.add(PR.room(6.6, 5.4, 4, { f: '#a5714a', w1: '#c8505a', skirt: '#ffffff' }).at(92, 0, 0), PR.table(1.8, .95, .72, '#6b4028', { x: 92, z: .35 }), PR.xmas(94.2, -1.6, { h: 2.6, seed: 272 }), PR.win(90.6, 1.5, -2.62, 0, { w: 1.3, h: 1.3, night: 1 })); const h1 = G(hamper(1.0, { aaa: 1 })); h1.at(92.3, .72, .35); s.add(h1); const c1 = uglyC(); s.add(c1); s.prop('c1', G(B(1.0, 1.1, .4, '#000000@0')))  .at(92.3, 1.35, .35); s.p.c1.visible = false; s.mark('jo', 91.35, -.3, 24);
    // all of them
    const W_ = N(12, i => { const x = 104 + (i % 4 - 1.5) * .95 * .8, y = Math.floor(i / 4) * .62; const g = G(hamper(.72, { bow: ['#c8202f', '#2f9d55', '#2f5bff'][i % 3], aaa: 1 })); const k = uglyC(); k.scale.setScalar(.62); g.add(k); g.k = k; s.add(g); return { g, x, y, i, z: -Math.floor(i / 4) * .35 }; }); s.add(PR.floor(9, 8, '#5a3a4a').at(104, 0, 0), PR.wall(10, 8, '#3a2a5a', 104, -2.6), ...N(3, r => B(3.3, .06, .62, '#8a5a3a', 104, .32 + r * .62 + .0, -r * .35))); s.prop('wa', G(B(3, 2.2, .6, '#000000@0'))).at(104, 1.35, 0); s.p.wa.visible = false;
    const yr = s.prop('yr', G(sign('2008', 2.1, 1.0, { bg: '#1b1626', c: '#ff5a4a', font: 'Anton', d: .06 }, 0, 0, 0))); yr.at(116, 1.7, 0); s.add(yr, PR.floor(9, 8, '#3a4052').at(116, 0, 0), PR.wall(12, 9, '#1b2036', 116, -4), ...N(6, i => house(0, 0, { w: 2.1, h: 1.8, d: 1.5, c: ['#c8705a', '#e8b86a', '#7a98b8'][i % 3], roof: '#3a4052' }).sc(.42).at(113.6 + i * .96, 0, -1.6 - (i % 2) * .5))); const hs = N(6, i => { const g = sign('SOLD', .3, .15, { bg: '#c8202f', c: '#fff', font: 'InterX', d: .01 }, 113.6 + i * .96, .95, -.95 - (i % 2) * .5); s.add(g); return g; }); const rn = PR.rain ? null : null;
    s.cam('ro', [20.02, 1.75, 4.9], [20.02, 1.4, -.2], 42); s.cam('md', [40, 1.75, 4.7], [40, 1.35, -.2], 42); s.cam('mo', [60, 1.9, 5.8], [60, 1.75, -1], 46); s.cam('jo', [92, 1.7, 4.4], [92, 1.35, -.2], 42);
    return (t, c) => { const K = [['You', 0], ['Jean', 1], ['Carol', 2], ['Steve', 3]].filter(k => t >= s.wt(1, k[0]) - .04).length; const X = [19.0, 19.68, 20.36, 21.06]; const T_ = ['You', 'Jean', 'Carol', 'Steve'].map(k => s.wt(1, k)); const j = Math.max(0, K - 1); const q = eio(cl((t - T_[j]) / .28)); const x = j ? lerp(X[j - 1], X[j], q) : X[0]; cd.position.set(x + .02, 1.0 + (j ? .35 * sin(q * PI) : 0), .28); cd.rotation.z = j ? -q * TAU * (q < 1 ? 1 : 0) : 0; cn0.rotation.y = .5 * sin(t * .9); const bw = t > s.wt(3, 'bow') - .1; const Z = [['candle', -.5], ['bath', -.02], ['chutney', .47]]; bits.forEach((b, i) => { const a = t - s.wt(3, Z[i][0]) + .05; const k = a > 0 ? back(cl(a / .2)) : 0; b.position.set(40 + Z[i][1], a > 0 && !bw ? .8 + (1 - k) * .8 : -9, .35); b.scale.setScalar(i ? 1.25 : .9); }); const kb = bw ? back(cl((t - s.wt(3, 'bow') + .1) / .3)) : 0; hm.position.set(40, bw ? .8 : -9, .35); hm.scale.setScalar(Math.max(.01, kb)); hu.position.set(60, 1.35 + .12 * sin(t * 4), .0); hu.rotation.y = t * 1.2; const o = cl((t - s.wt(6, 'looks') + .1) / .5); h1.children[0].lid.rotation.x = -1.9 * eo(o); const ck = c.on('see') ? back(cl(c.cue('see') / .35)) : 0; c1.scale.setScalar(.8); c1.position.set(92.3, c.on('see') ? .78 + .5 * ck : -9, .35); W_.forEach(({ g, x, y, z, i }) => { const a = cl((t - s.wt(8) - .25 - i * .07) / .28); g.position.set(x, .38 + y, z); g.children[0].lid.rotation.x = -1.9 * eo(a); g.k.position.set(0, a > .3 ? .12 + .3 * back(cl((a - .3) / .7)) : -9, .03); }); yr.rotation.z = c.on('bang') ? .1 * Math.exp(-c.cue('bang') * 5) * sin(c.cue('bang') * 40) : 0; hs.forEach((g, i) => { g.rotation.z = .1 * sin(t * 2 + i); }); };
  },
  shots: `
1 ins cn0 p4 d1.1 push | - | #sting ; #wind:.4
.@You cam ro crash | you:smile+give, jean:smile+rest, carol:smile+rest, st:smile+rest | #whoosh
.@Jean#2 cam ro d.94 | jean:nerv+give, you:happy+rest | #whoosh ; #whoosh@Carol
.@Steve cam ro d.9 | st:happy+rest, jean:happy+rest, carol:nerv+give | #whoosh
.@Steve#2 cu st crash | st:happy+eat | #chew ; #boing@cheese
2 ins cdm p4 d1.5 crash | - | #tick
.@Nobody's cam ro d.9 crash | *:nerv+shrug | #wah
3 cu mark crash | mark:smug+chin | #ding
.@idea cu mark d.85 crash | mark:star+pointup | #spark
.@takes cam md crash | mark:focus+present | #pop@candle ; #pop@bath ; #pop@chutney
.@bow cam md d.88 crash | mark:proud+hips | #zap ; #fanfare:.6
4 cu mark crash | mark:mogsmirk+present | #ding ; #cash
5 cam mo crash | - | #cheer:.6 ; #slideup
.@borrowing ins loan p0 d.88 crash | - | #stamp
.@hampers#2 cam mo d.88 crash | - | #cash
.@full ins nest p16 d1.0 crash | - | #boing ; #pop
6 cam jo crash | jean:at>jo+smile+reach | #clock ; #riser
.@inside cu jean push | jean:sus+look>down | #creak
7 ins c1 p6 d1.05 crash | jean:flat+rest | !see ; #sting ; #boom
8 ins wa p2 d.66 crash | - | #pop ; #pop@everybody ; #pop@opens ; #pop@theirs
.@all ins wa p0 d.52 crash | - | #crash ; #boom
9 ins yr p0 d.8 crash shake | - | !bang ; #thunder ; #boom
.@mortgages ins yr p2 d1.05 crash | - | #sad ; #flatline:.4
`,
};
// scr 332 firms@firm
D3[332] = {
  mood: 'nightin', title: 'CHRISTMAS DINNER,\n*PLEASE FIX*', ho: { size: 92 }, end: { mode: 'firms', who: 'you,nan', arm: ['headhold', 'thumbs2'] }, stk: { per: .8 }, music: 'tense*.8', look: { key: [1.1, 1.06, 1.0], sky: [.46, .5, .6], exp: 1.12 },
  cast: { you: ['s4 h:side/black t:apron/white/navy l:navy', 0, -.35, 0, { to: 'cam' }], sis: ['s4 h:bob/black t:suit/char/white l:char lash g:black firm:MORGAN_STANLEY', 1.0, -.45, -24, { to: 'you' }], dad: ['s4 h:crop/grey t:vest/navy/white l:tan mo:grey', 30, -.4, 0, { base: 'sit', seat: .47, to: 'cam', arm: 'rest' }], mum: ['s4 h:bun/black t:suit/navy/white l:navy lash lips:red ear:gold firm:MORGAN_STANLEY', 9, -9, 20, { to: 'you' }], nan: ['s4 h:curly/white t:dress/lilac lash wr g:gold hat:crown/pink', 60, -.55, 0, { base: 'sit', seat: .47, to: 'cam', arm: 'desk' }] },
  set(s) {
    const pot = (x, y, z, k = 1, c = '#d9b06a') => S(.11 * k, c, x, y, z, 1).sc(1.25, .85, .95); s.add(PR.room(7, 5.6, 3.9, { f: '#7a8498', w1: '#a8b8cc', skirt: '#ffffff' }), PR.tubeL(-.9, 3.55, .2, 1.5), PR.tubeL(1.1, 3.55, .2, 1.5), ...N(5, i => PR.cabinet(-2.5 + i * 1.22, -2.45, { w: 1.18, h: .92, d: .6, c: '#5a6a8a', n: 2 })), B(6.1, .06, .66, '#e8ecf2', 0, .92, -2.45), PR.win(-1.4, 1.5, -2.72, 0, { w: 1.4, h: 1.2, night: 1 }), PR.table(2.4, .9, .8, '#c8a57a', { z: .4 }), ...N(26, i => { const r = Math.floor(Math.sqrt(i)); return pot(-.72 + (i % 6) * .15 + (Math.floor(i / 6) % 2) * .07, .88 + Math.floor(i / 6) * .13, .38 + (i % 3) * .1, 1, ['#b98a4a', '#a97a3e', '#c89a58'][i % 3]); }), ...N(5, i => pot(.42 + i * .17, .88, .35 + (i % 2) * .16, .9, '#f0dca0')), s.prop('wl', G(PR.digi(() => '03:00', .72, .26, .55, 2.45, -2.66, 0, { c: '#ff4b3a' }), sign('MORGAN STANLEY', 1.4, .28, { bg: '#ffffff', c: '#1b2a4a', font: 'Serif', d: .02 }, .55, 2.95, -2.68))));
    // alignment
    const al = s.prop('al', G(R(2.3, .06, 1.5, '#ffffff', 0, 0, 0, .02), ...N(9, i => pot(-.7 + (i % 3) * .7 + [0, .06, -.05, .04, -.07, .02, 0, .08, -.04][i], .14, -.42 + Math.floor(i / 3) * .42 + [0, .05, 0, -.05, .03, 0, .06, 0, -.04][i], 1.35, '#f0dca0')), ...N(4, i => B(.012, .01, 1.45, '#ff3a3a!', -1.05 + i * .7, .062, 0)), ...N(4, i => B(2.2, .01, .012, '#ff3a3a!', 0, .062, -.63 + i * .42)), G(B(.16, .02, 1.5, '#ffd23f', 0, 0, 0), ...N(14, i => B(i % 2 ? .05 : .09, .022, .008, '#1b1626', -.04, 0, -.68 + i * .105))).at(1.08, .07, 0))); al.at(20, .85, 0); s.add(al, PR.table(2.8, 1.9, .85, '#c8a57a', { x: 20, z: 0 }), PR.floor(6, 5, '#7a8498').at(20, 0, 0), PR.wall(6, 6, '#a8b8cc', 20, -1.8));
    const fx = s.prop('fx', G(R(1.9, 1.2, .06, '#ffe36a', 0, -.6, -.04, .02), sign('Pls fix.', 1.6, .62, { bg: '#ffe36a', c: '#1b1626', font: 'Pacifico', d: .001 }, 0, .12, .002), sign('Thx', .6, .3, { bg: '#ffe36a', c: '#1b1626', font: 'Pacifico', d: .001 }, .45, -.38, .002))); fx.at(25, 1.5, 0); s.add(fx, PR.floor(4.5, 4, '#24346b').at(25, 0, 0), PR.wall(4.6, 6, '#4a5a8a', 25, -1.2));
    // dad and the gravy
    s.add(PR.room(5.4, 5, 4, { f: '#a5714a', w1: '#6a7a5a', skirt: '#f4ead8' }).at(30, 0, 0), PR.armchair(30, -.55, { c: '#8a4a3a' }), PR.lampF(31.3, -1.0, { c: '#ffd86a' }), PR.win(28.7, 1.5, -2.42, 0, { w: 1.1, h: 1.3, night: 1 })); const gv = s.prop('gv', G(R(1.1, 1.5, .5, '#a5502a', 0, 0, 0, .05), sign('GRAVY', .92, .4, { bg: '#ffd23f', c: '#a5282a', font: 'Lilita', d: .001 }, 0, 1.05, .252), sign('Opened: never', .92, .2, { bg: '#fff8e6', c: '#1b1626', font: 'InterB', d: .001 }, 0, .62, .252), sign('Promised: October', .92, .2, { bg: '#fff8e6', c: '#c8202f', font: 'InterB', d: .001 }, 0, .36, .252), ...N(6, i => S(.03, '#8a8d96', -.4 + i * .16, 1.52, .1 * (i % 2), 0)))); gv.at(36, .8, 0); s.add(gv, PR.table(2.0, 1.2, .8, '#c8a57a', { x: 36, z: 0 }), PR.floor(5, 4, '#7a8498').at(36, 0, 0), PR.wall(5, 6, '#6a7a5a', 36, -1.4));
    const tk = s.prop('tk', G(turkey(1.7))); tk.at(42, .8, .1); s.add(tk, PR.table(2.4, 1.3, .8, '#c8a57a', { x: 42, z: 0 }), PR.floor(6, 4, '#7a8498').at(42, 0, 0), PR.wall(6, 6, '#a8b8cc', 42, -1.6), PR.digi(t => (Math.max(0, Math.min(4, (t - s.wt(7, 'looks')) * 1.9))).toFixed(1) + 's', .9, .34, 42, 2.35, -1.3, 0, { c: '#ff4b3a' }));
    // nineteen versions
    const fl = s.prop('fl', G(R(1.94, 2.1, .08, '#24283a', 0, -1.05, -.05, .06), PR.monitor((g, w, h, t) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, w, h * .11); block(g, 'Christmas dinner', w * .06, h * .025, w * .7, h * .065, { font: 'InterB', c: '#fff', al: 'left' }); const F = ['turkey_v1', 'turkey_v2', 'turkey_v7_mum comments', 'turkey_v12_as a chicken', 'turkey_v13_back to turkey', 'turkey_v18_final', 'turkey_v19_FINAL', 'turkey_v19_FINAL_final', 'turkey_v19_FINAL_final USE THIS']; const k = Math.min(F.length, 1 + Math.floor(Math.max(0, t - s.wt(9)) / Math.max(.3, (s.wt(9, 'Use') - s.wt(9)) / 8))); for (let i = 0; i < k; i++) { const y = h * (.13 + i * .073), L = i === F.length - 1; if (L) { g.fillStyle = '#d8f0dc'; g.fillRect(w * .03, y - h * .004, w * .94, h * .07); } g.fillStyle = '#c8803a'; g.fillRect(w * .06, y + h * .008, w * .055, h * .044); block(g, F[i], w * .16, y + h * .006, w * .78, h * .05, { font: L ? 'InterX' : 'InterM', c: '#1b1626', al: 'left' }); } }, 0, -.97, 0, 0, { w: 1.8, h: 1.94, stand: 0, res: 470 }))); fl.at(50, 1.5, 0); s.add(fl, PR.floor(6, 4, '#24346b').at(50, 0, 0), PR.wall(6, 6, '#5a7ab8', 50, -1.2));
    // the client
    s.add(PR.room(7, 5.8, 4.1, { f: '#6b3f28', w1: '#8a2f3a', skirt: '#f1e3d0', rail: '#f1e3d0' }).at(60, 0, 0), PR.table(2.4, 1.1, .74, '#5a3420', { x: 60, z: .25 }), Q(2.36, 1.06, '#fbf6ea', 60, .747, .25).rx(-PI / 2), Q(2.36, .28, '#1f6b3c', 60, .751, .25).rx(-PI / 2), PR.xmas(62.4, -1.9, { h: 2.7, seed: 281 }), PR.win(58.4, 1.5, -2.82, 0, { w: 1.3, h: 1.4, sky: ['#ffd8b0', '#fff4e0'] }), crk().at(59.3, .8, .5), ...[-.75, .75].map(x => G(C(.02, .05, .16, '#d9a92f', 0, 0, 0, 8), candle(.2).at(0, .15, 0)).at(60 + x, .75, .05))); const t2 = s.prop('t2', G(turkey(.95)), [0, -.02, .24, 0, 0, 0, 1]); t2.at(0, -9, 0); const t3 = G(turkey(1.0)); s.add(t3); s.mark('sv', 61.25, -.1, -55); const sp = s.prop('sp', G(C(.52, .34, .3, '#ffffff', 0, 0, 0, 24, { ds: true }), C(.485, .485, .012, '#e8803a', 0, .295, 0, 24), T(.51, .03, '#c8202f', 0, .3, 0, 24).rx(PI / 2), C(.75, .6, .05, '#ffffff', 0, -.05, 0, 26), rod([.3, .28, .1], [.72, .62, .1], .025, '#c9ccd4'), ...N(4, i => S(.035, '#4f9a4a', cos(i * 1.7) * .2, .31, sin(i * 1.7) * .2, 0)))); sp.at(70, .85, .1); const stm = PR.puff(9, .3, '#ffffff', { sc: .12, up: .9, op: .4 }).at(70, 1.2, .1); s.add(sp, stm, PR.table(2.2, 1.3, .8, '#5a3420', { x: 70, z: 0 }), PR.floor(6, 4, '#6b3f28').at(70, 0, 0), PR.wall(6, 6, '#c8703a', 70, -1.6));
    s.mark('dr', -1.0, -.6, 32); s.cams.wide = { eye: [.15, 1.8, 4.9], look: [.15, 1.45, -.4], fov: 42 }; s.cam('nn', [60.35, 1.75, 4.8], [60.35, 1.35, -.3], 42);
    return (t, c) => { s.p.wl.visible = t > 2.55; stm.run(t); t3.position.set(60.1, c.on('served') ? .755 : -9, .42); if (c.on('served')) t2.visible = false; al.rotation.y = 0; gv.rotation.y = .12 * sin(t * 1.2); };
  },
  shots: `
1 wide push | you:tired+rub, sis:flat+cross | #clock ; #squeak
.@You're#1 cu you crash | you:tired+droop | #tick
.@Your wide d.88 crash | you:tired+rub, sis:sus+cross | #ding
.@you're#2 cu you d.85 crash | you:cringe+facepalm | #sting
2 cu sis crash | sis:smug+cross | #ding
.@She#2 cu sis d.85 | sis:flat+rest | #tick
.@She's ins al p34 d.95 crash | - | #scrib ; #beep
3 cu sis crash | sis:sus+point>you | #tick
4 cu you crash | you:flat+shrug | #boing
5 cu sis crash | sis:flat+tie | #ding
.@fix ins fx p0 d.85 crash | - | #stamp ; #sting
6 cu dad crash | dad:sleep+droop | #snore
.@gravy ins gv p4 d1.0 crash | - | #tick
.@October ins gv p2 d.72 crash | - | #wah
7 low mum crash | mum:at>dr+flat+hips, you:scared+rest, sis:nerv+rest | #thud ; #boom
.@managing cu mum crash | mum:flat+cross | #sting
.@She#2 ins tk p6 d.92 crash | - | #clock ; #tick
8 cu mum push | mum:sus+tilt+chin | #scratch
.@chicken cu you crash | you:shock+gasp2 | #cluck
9 ins fl p0 d.8 crash | - | #type ; #count
.@Use ins fl p-4 d.64 crash | - | #right
10 cam nn crash | nan:smile+desk, you:at>sv+proud+hold=t2+give | #sleigh
.@put cam nn d.88 crash | nan:smile+clap, you:proud+rest | !served ; #thud ; #fanfare:.6
11 cu nan crash | nan:flat+no | #scratch
.@soup cu nan d.85 | nan:smile+tilt | #ding
12 cu you crash | you:flat+look>cam | #flatline
.@soup ins sp p18 d.95 crash | - | #splash ; #sad
`.replace('#cluck', '#quack'),
};
D3[334] = pause334; D3[333] = song333;   // the twelve days, sung all the way through
export default D3;
