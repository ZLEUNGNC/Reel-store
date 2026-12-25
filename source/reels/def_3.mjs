// Christmas reels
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
    const js = (w, h, o = {}) => sign('JANE STREET', w, h, { bg: '#c8202f', c: '#ff8a8a', font: 'InterB', d: .001, ...o }); const pres = s.prop('pr', G(B(.36, .5, .025, '#c8202f', 0, -.25, 0), ...N(8, i => js(.15, .045).at(-.085 + (i % 2) * .17, -.2 + Math.floor(i / 2) * .125, .0145)), B(.05, .5, .03, '#ffd23f', 0, -.25, 0), B(.365, .05, .03, '#ffd23f', 0, -.03, 0), ...[-1, 1].map(q => T(.05, .014, '#ffd23f', q * .045, 0, .03, 10)), sign('YOU', .12, .07, { bg: '#ffffff', c: '#1b1626', font: 'Lilita', d: .004 }, -.09, -.2, .02)), [0, .06, .1, .1, 0, 0, 1]); pres.at(2.0, .5, -1.0).ry(-.3).rx(-.18); s.add(pres);
    s.prop('sk', G(sock('#2f5bff', '#ffd23f').at(-.07, 0, 0), sock('#2f5bff', '#ffd23f').at(.06, 0, .05)), [0, .1, .1, 0, 0, 0, 1]); s.p.sk.at(0, -9, 0);
    // nan's feet
    const slp = c => G(R(.15, .09, .28, c, 0, 0, 0, .04), S(.05, '#ffffff', 0, .09, .07, 1)); s.add(PR.floor(4, 3, '#b9805a').at(14, 0, 0), PR.wall(4, 3, '#8fb8b0', 14, -.9), Q(3, 1.8, '#d8b89a', 14, .006, 0).rx(-PI / 2), ...[-1, 1].flatMap(q => [C(.065, .075, .7, '#d9a98a', 14.0 + q * .13, .06, -.05, 10), slp('#ff8fc0').at(14.0 + q * .13, 0, .03)]), G(R(.5, .12, .36, '#fffdf7', 0, 0, 0, .01), ...[-1, 1].map(q => slp('#ff8fc0').at(q * .11, .1, 0)), B(.52, .1, .02, '#2f9d55', 0, .02, .19)).at(14.62, 0, .2).ry(-.25)); s.prop('ft', G(B(1.2, .7, .4, '#000000@0'))).at(14.25, 0, .1); s.p.ft.visible = false;
    // the letter
    s.add(PR.floor(6, 4, '#7a4a3a').at(24, 0, 0), PR.wall(6, 6, '#7a2f3a', 24, -1.2)); const let_ = s.prop('let', G(B(1.24, 1.7, .02, '#fffdf7', 0, -.85, 0), sign('JANE STREET', .95, .24, { bg: '#fffdf7', c: '#1b1626', d: 0, font: 'InterB' }, 0, .44, .014), texq(1.1, 1.05, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'INTERNSHIP', 0, 0, W, H * .22, { font: 'InterX', c: '#1b1626' }); block(g, 'OFFER', W * .2, H * .24, W * .6, H * .24, { font: 'InterX', c: '#1f9d55' }); g.fillStyle = '#c9ccd4'; for (let i = 0; i < 4; i++) g.fillRect(W * .06, H * (.58 + i * .095), W * (i === 3 ? .5 : .88), H * .03); }, 0, -.18, .014, 0))).at(24, 1.2, 0); s.add(let_);
    const rec = s.prop('rec', G(B(.26, .5, .004, '#fffdf7', 0, -.25, 0), texq(.25, .48, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'RECEIPT', W * .1, H * .03, W * .8, H * .13, { font: 'Mono', c: '#1b1626' }); block(g, '1 x internship', W * .06, H * .22, W * .88, H * .1, { font: 'Mono', c: '#1b1626' }); block(g, 'Jane Street', W * .06, H * .33, W * .88, H * .1, { font: 'Mono', c: '#1b1626' }); block(g, 'EXCHANGE FOR', W * .06, H * .52, W * .88, H * .09, { font: 'Mono', c: '#c8202f' }); block(g, 'OPTIVER', W * .06, H * .62, W * .88, H * .17, { font: 'InterX', c: '#c8202f' }); block(g, 'until 31 Jan', W * .1, H * .86, W * .8, H * .08, { font: 'Mono', c: '#1b1626' }); }, 0, 0, .004, 0, { res: 1400 })), [0, .16, .1, 0, 0, 0, 1]); rec.at(0, -9, 0);
    s.mark('box', 1.0, -1.0, -10); s.cams.wide = { eye: [.15, 1.9, 6.3], look: [.05, 1.35, -.9], fov: 42 }; s.cam('tr', [1.35, 1.35, 2.3], [2.2, .75, -1.3], 42); s.cam('tv', [1.6, 1.5, 4.0], [2.5, .95, .3], 42);
    return (t, c) => { ha.run(t); const p = s.pos(s.P.sis, t); sc.position.set(p.x, 0, p.z); sc.rotation.y = p.yaw; sc.visible = p.x > -5; const k = c.on('telly') ? eo(cl(c.cue('telly') / .3)) : 0; tv.rotation.x = -.32 * k; tv.position.y = .02 * k; };
  },
  shots: `
1 wide push | nan:smile+rest, you:smile, dad:happy, mum:smile+rest | #sleigh:.7 ; #fire:.4
2 cu dad crash | dad:think+look>down+pinch | #paper
.@socks cu dad crash | dad:flat+holdL=sk+rest | pop:SOCKS~yellow~380~300 ; #wah
3 cu dad crash | dad:star+holdL=sk+show | #fanfare
4 cu dad | dad:flat+droop | list:Socks 2023~Socks 2024~Socks 2025 ; #count
.@voice cu dad crash | dad:star+show | #ding
5 ins ft p10 d1.0 crash | - | #boing
.@same ins ft p6 d.8 crash | - | #squeak
6 cu nan push | nan:proud+heart | #heart
7 wide crash | sis:at>-2.9/.75/90+happy+steer, you:shock, mum:shock+headhold | #whoosh ; #engine:.5
.@scooter - | sis:slide>2.65/.75/90~1.25 | -
.@telly cam tv crash shake | sis:nerv+steer, dad:shock+headhold | !telly ; #crash ; #glass
8 cam tr push | - | #tiptoe
.@name ins pr d1.4 crash | - | #ding
.@flat cu you crash | you:at>box/-1.0+stand+sus+show+hold=pr | #paper
.@bends cu you | you:think+tilt | #boing
9 cu you crash | you:sus+hold=pr+show | #scratch
10 cu mum push | mum:smile+rest | #tick
11 cu you crash | you:focus+pinch | #paper
.@Jane ins let p0 d1.05 crash | - | !off ; #boom ; #fanfare
12 cu you crash | you:shock+drop+headhold+look>mum, dad:shock, nan:shock, sis:shock | #heart
13 cu mum crash | mum:proud+holdL=rec+show | #coin
.@case ins rec p2 d1.15 crash | mum:holdL=rec+show | #stamp
14 two dad,nan push | dad:sad+holdL=sk+droop, nan:flat | #wah
.@socks cu dad push | dad:cry+holdL=sk+show | #flatline:.5
`.replace(' ; #glass', '').replace('you:at>box/-1.0+stand', 'you:at>box+stand'),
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
  cast: { kid: ['s4 h:mop/black t:pj/teal l:teal b:.74 big:1.2', -.15, -.55, 10, { base: 'sit', seat: .56, to: 'cam', arm: 'type' }], santa: ['s1 h:none hat:santa/red t:santa/red l:red f:black bigbeard:white mo:white w:1.4 b:1.08 g:gold headset', 20.1, -.7, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'desk' }] },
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
2 ins fm p0 d1.02 crash | - | #slideup
.@Great cu kid crash | kid:star+thumbs | #right
.@Step#2 ins fm p0 d.9 crash | - | #wrong
3 cu kid crash | kid:rage+bothup | #boing
4 ins fm p0 d1.02 push | - | #type ; #tick@capital ; #tick@number ; #ding@reindeer
5 cu kid crash | kid:focus+typefast | #type
6 ins fm p0 d.85 crash | - | #wrong
.@previous cu kid crash | kid:flat+facepalm | #wah
7 ins fm p0 d1.02 push | - | #scrib
.@gaps ins fm p-4 d.72 crash | - | #sting
8 cu kid crash | kid:cry+shrug | #squeak
9 ins fm p0 d1.0 push | - | #clock
.@North cu kid | kid:sus+chin | #tick
10 cu kid push | kid:tired+typefast | pop:4 HOURS~yellow~360~230 ; #clock
.@presses cu kid crash | kid:star+pray | #click
.@session ins fm p0 d.95 crash shake | - | !exp ; #flatline ; #crash
11 cam hr push | santa:smile+type | #sleigh
.@position cu santa crash | santa:smug+hold=stm+give | stamp:FILLED~red~420 ; #stamp
12 cu kid crash | kid:sad+droop | #tick
`,
};
export default D3;
