import { U, PR, randSpec, chalk, STK, card, txt, OUT, YEL, wpos, scrn, lab, live, stall, barrel, crate, candle, hill, lamp, bunting, tomb, house, pillar, bridge, flag, held, GP, mob, vis, stkLogo, stkPoster, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } from '../core/base2.mjs';
const D2 = {};
const max0 = x => Math.max(0, x);
D2.T01 = {
  place: 'AT|DELOITTE',
  mood: 'office', title: 'TALKED THE MOST.\n*WENT HOME.*', end: { mode: 'hire', who: 'sam,ama', arm: ['thumbs', 'clap'] }, stk: { q: 'Tell me about a time you helped a team.' }, music: 'quirky',
  cast: { zed: ['s1 h:slick/blond t:suit/royal/white/red l:royal f:brown g:shades', -.95, .7, 25, { to: 'sam' }], sam: ['s6 h:curly/black t:sweater/mint l:navy g', .05, -.75, 0, { to: 'zed' }], ama: ['s5 h:bun/black t:shirt/rust l:char lash ear:gold', 1.0, -.1, -45, { to: 'zed' }] },
  set(s) {
    s.add(PR.room(9, 7, 4, { f: '#8fa3b8', w1: '#e4ecdc', skirt: '#5f7a4a' }), PR.board((g, w, h) => [['GROUP TASK', '#ffffff'], ['1 bridge', '#ffe08a'], ['1 melon', '#8af0a8'], ['25 minutes', '#ff9a9a']].forEach((q, i) => chalk(g, q[0], w * .5, h * (.18 + i * .22), h * .15, q[1])), 2.1, 1.3, -.9, 2.1, -3.4, 0, {}), sign('DELOITTE', 1.7, .4, { bg: '#1b1626', c: '#ffffff', font: 'InterX' }, 1.35, 3.2, -3.42), stkPoster('TALK LESS.\nPRACTISE\nMORE.', .8, 1.1, 2.6, 2.6, -3.42), PR.table(1.7, .75, .74, '#f4f1ec', { x: .05, z: .05 })); const bk = c => R(.34, .07, .3, c, 0, 0, 0, .01); s.add(...[-1, 1].flatMap(q => N(3, i => G(bk(['#e0383e', '#2f5bff', '#ffd23f'][(i + (q > 0)) % 3])).at(.05 + q * .55, .74 + i * .07, .05)))); const st = N(18, i => { const m = rod([-.5 + (i % 9) * .11, .02 * (i % 3), -.1 + Math.floor(i / 9) * .2], [-.5 + ((i + 2) % 11) * .11, .16 + .02 * (i % 2), -.1 + Math.floor(i / 9) * .2], .009, '#f2d27a'); return m; }); const br = s.prop('br', G(...N(4, i => rod([-.56, .01, -.12 + i * .08], [.56, .01, -.12 + i * .08], .01, '#f2d27a')), ...st)).at(.05, .95, .05); s.add(br); const snap = N(5, i => { const m = rod([0, 0, 0], [.16, 0, 0], .012, '#f2d27a'); s.add(m); return m; }); const mel = s.prop('mel', G(S(.2, '#3f9a4a', 0, 0, 0, 2).sc(1.2, 1, 1), ...N(6, i => T(.2, .012, '#2a6b34', 0, 0, 0, 16).ry(i * PI / 6)), C(.015, .02, .06, '#8a6a3a', 0, .19, 0, 6))); s.add(mel); const gl = s.prop('glue', G(C(.34, .4, .025, '#ffffff', 0, 0, 0, 14), S(.09, '#fff', .3, .01, .15, 1).sc(1, .3, 1), G(C(.05, .05, .18, '#2f5bff', 0, 0, 0, 10), C(.01, .035, .08, '#ff8a3a', 0, .18, 0, 8)).rz(PI / 2).at(.55, .05, .2))).at(-.95, 0, .75); s.add(gl); ['s2 h:side/brown t:suit/grey/white l:grey g', 's7 h:pony/black t:suit/navy/white l:navy lash'].forEach((q, i) => s.extra(q, -1.9 + i * 3.5, -2.0, i ? -25 : 25, { act: 'write' })); s.prop('one', sign('SAM', .5, .3, { bg: '#ffd23f', font: 'Marker', d: .02 })); const sg = s.p.one; sg.at(.05, 2.35, -.7); s.add(sg); s.cams.wide = { eye: [0, 1.95, 6.0], look: [0, 1.3, -.4], fov: 42 };
    return (t, c) => { const q = c.cue('mel'); mel.position.set(.05, q < 0 ? 3.9 : 1.33 + max0(1.6 * (1 - ei(q / .35))) + (q > .35 ? .05 * abs(sin((q - .35) * 12)) * Math.exp(-(q - .35) * 5) : 0), .05); mel.visible = c.on('mel') || c.on('melp'); if (!c.on('mel')) mel.position.set(.65, 1.15, .05); const w = c.cue('snap'); snap.forEach((m, i) => { m.visible = w >= 0 && w < 1.1; m.position.set(.05 + (i - 2) * .15 * (1 + w), 1.15 + w * 1.6 - w * w * 2.4, .1); m.rotation.z = w * (6 + i); }); br.rotation.z = w >= 0 && !c.on('fix') ? .06 * sin(t * 18) * cl(1.4 - w) : 0; sg.visible = vis(c, 'nm', 'nonm'); };
  },
  shots: `
1 wide push | zed:proud+talk, sam:flat+think, ama:smile+cross | #tick ; !melp
.@One cu zed crash | zed:smug+megaphone | cnt:0~22~minutes~1.1 ; #count
.@quiet cu sam crash | sam:nerv+wave | #ding ; !nm
2 ins br p14 d1.3 crash | sam:focus+give | !nonm ; #thud ; !melp
.@melon cu ama | ama:shock+look>left | #boom ; pop:1 MELON~green~380~200
3 cu zed crash | zed:grin+present | pop:SYNERGY~yellow~380~170 ; #sting
.@I'm#2 cu zed crash | zed:star+pointup | #ding
.@bridge wide crash | zed:closed+plank, ama:cringe+facepalm, sam:flat | #badum
4 ins glue p24 d1.15 crash | zed:flat | #squeak ; #wah
5 cu sam push | sam:nerv+point | #tick
6 cu zed crash | zed:smug+stop | #scratch ; stamp:PARKED~red~600
7 cu ama push | ama:sus+pointL | #ding
.@Sam two sam,ama crash | sam:shock+look>right, ama:smile+present | #tick
8 cu sam crash | sam:worry+point | !snap@snap ; #crack@snap
9 ins br p14 d1.2 crash | sam:focus+give, ama:focus+give | !fix ; #scrib
.@held ins br p10 d1.5 | sam:shock+look>down, ama:shock | !mel ; #whistle ; #thud@melon ; #cheer:.5@melon
.@clipboards wide crash | sam:happy, ama:happy+clap, zed:sus+look>left | !nm ; #scrib ; #ding@name
10 cu zed crash | zed:shock+look>down+reach | #squeak ; pop:STUCK~white~380~220
.@checking two sam,ama push | sam:proud, ama:happy+thumbs | #fanfare
`,
};
D2.T02 = {
  place: 'THE TEST|OPTIVER',
  mood: 'night', title: 'SAME 8 HOURS.\n*ONE GOT IN.*', end: { mode: 'oa', who: 'meg,bru', arm: ['thumbs', 'headhold'] }, stk: { per: .7 }, music: 'techno*.95',
  cast: { bru: ['s1 h:mop/brown t:hoodie/wine l:grey w:1.1', 0, -.2, 0, { to: 'cam', seat: .46, base: 'sit' }], meg: ['s7 h:pigtails/black t:sweater/yellow l:navy lash g', 20.2, .45, -15, { to: 'cam' }] },
  set(s) {
    s.add(PR.room(6, 6, 4, { f: '#4a3a52', w1: '#33304f', skirt: '#24213a' }), PR.win(-1.6, 1.5, -2.9, 0, { w: 1.2, h: 1.3, city: 1 }), PR.desk(0, .45, { w: 1.7, c: '#6b4a3a' }), PR.chair(0, -.3, { c: '#3a3d48' }), ...N(9, i => PR.bottle(-.75 + (i % 3) * .1, .74, .3 + Math.floor(i / 3) * .1, ['#4be08a', '#ffd23f'][i % 2], .2)), ...N(14, i => PR.paper ? R(.26, .004, .34, '#f4f1ec', -1.6 + (i * .73 % 3.2), .01, 1.1 + (i * .41 % 1.1), .005).ry(i) : null)); s.add(PR.lampD ? PR.lampD(.65, .74, .4) : null); const ck = s.prop('ck', PR.digi(t => ['16:00', '18:00', '20:00', '22:00', '00:00'][Math.min(4, Math.floor(t * 2) % 5)], 1.0, .42, 0, 3.1, -2.88, 0, {})); s.add(ck);
    s.add(PR.floor(9, 7, '#c98a5a').at(20, 0, 0), PR.wall(9, 4.2, '#ffd9a0', 20, -2.2), R(3.6, .9, .6, '#2f7f86', 20, 0, -1.6, .03), B(3.7, .06, .7, '#f4f1ec', 20, .9, -1.6), PR.win(19.5, 1.5, -2.12, 0, { w: 1.3, h: 1.1 })); const kt = s.prop('kt', G(C(.13, .17, .28, '#e0383e', 0, 0, 0, 14), C(.03, .05, .07, '#1b1626', 0, .28, 0, 8), tube([[-.16, .08, 0], [-.3, .16, 0], [-.15, .28, 0]], .02, '#1b1626'))).at(19.2, .96, -1.45); s.add(kt); const sm = PR.puff(8, .3, '#ffffff', { sc: .12, up: 1, op: .5 }).at(19.4, 1.2, -1.45); s.add(sm); const bu = PR.bus(0, 0, { num: '48', dest: 'DAYS' }); bu.scale.setScalar(.42); s.add(bu); s.add(scrn(s, (g, w, h, c) => { const k = c.on('cal') ? Math.floor(eo(c.cue('cal') / 1.7) * 48) : 0; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); for (let i = 0; i < 48; i++) { const x = w * .06 + (i % 8) * w * .113, y = h * .08 + Math.floor(i / 8) * h * .145; g.fillStyle = i < k ? '#4be08a' : '#e9edff'; rr(g, x, y, w * .095, h * .12, 4); g.fill(); if (i < k) { g.strokeStyle = '#0e3a20'; g.lineWidth = w * .012; g.beginPath(); g.moveTo(x + w * .02, y + h * .06); g.lineTo(x + w * .04, y + h * .09); g.lineTo(x + w * .078, y + h * .03); g.stroke(); } } }, 21.05, 2.05, -2.1, 0, { w: 1.3, h: 1.3, c: '#5a3a26' }));
    s.add(PR.floor(12, 9, '#3a4a7a').at(40, 0, 0), PR.wall(12, 5.4, '#24346b', 40, -2.6), sign('OPTIVER', 2.4, .6, { bg: '#ff7a1a', c: '#fff', font: 'InterX', glow: 1 }, 40, 4.4, -2.5), stkLogo(1.3, 40, 3.75, -2.5, 0, { bg: '#2f5bff', glow: 1 }), PR.desk(39.25, .5, { w: 1.1, c: '#ffffff' }), PR.desk(40.75, .5, { w: 1.1, c: '#ffffff' })); const tm = PR.digi(t => { const q = s.ctl(t).cue('go'); const k = Math.max(0, 480 - Math.floor(max0(q) * 40)); return Math.floor(k / 60) + ':' + String(k % 60).padStart(2, '0'); }, 1.5, .55, 40, 3.05, -2.4, 0, {}); s.add(tm); const sc = [0, 1].map(j => { const m = PR.digi(t => { const q = max0(s.ctl(t).cue('go')); return String(j ? Math.min(74, Math.floor(q * 9)) : Math.min(6, Math.floor(q * 1.2))) + '/80'; }, .8, .32, 39.25 + j * 1.5, .3, .87, 0, { c: j ? '#4be08a' : '#ff5a5a' }); s.add(m); return m; });
    s.add(PR.floor(9, 7, '#2a2d38').at(60, 0, 0), PR.wall(9, 4.6, '#c8322b', 60, -2.2), sign('GYM', 2, .8, { bg: '#1b1626', c: '#ffd23f', font: 'Anton' }, 60, 3.6, -2.1), stkPoster('REPS.\nNOT\nREGRETS.', .9, 1.2, 61.7, 2.7, -2.12), ...N(4, i => PR.dbell ? G(C(.12, .12, .3, '#5a6378', 0, 0, 0, 10).rz(PI / 2)).at(58.6 + i * .35, .15, -1.6) : null)); s.prop('bar', G(rod([-.75, 0, 0], [.75, 0, 0], .025, '#c9ccd4'), ...[-1, 1].flatMap(q => [C(.3, .3, .1, '#1b1626', 0, 0, 0, 18).rz(PI / 2).at(q * .7 + .05, 0, 0), C(.2, .2, .08, '#e0383e', 0, 0, 0, 16).rz(PI / 2).at(q * .82 + .04, 0, 0)]))).at(0, -9, 0); s.mark('e1', 39.25, -.15, 0); s.mark('e2', 40.75, -.15, 0); s.mark('gy', 60, .2, 0); s.cam('kit', [20.2, 1.7, 5.6], [20.3, 1.5, -.5], 42); s.cam('ex', [40, 1.9, 6.3], [40, 1.75, -.4], 42); s.cam('gym', [60, 1.5, 5.6], [60, 1.7, 0], 42); s.cams.wide = { eye: [0, 1.7, 5.2], look: [0, 1.5, -.3], fov: 42 }; const L = s.lk, d = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb], ground: [...L.ground] };
    return (t, c) => { s.now = t; sm.run(t); const o = c.on('day'); L.key = o ? [1.25, 1.15, 1] : d.key; L.sky = o ? [.55, .58, .68] : d.sky; L.ground = o ? [.42, .38, .36] : d.ground; bu.rotation.y = PI / 2; bu.position.set(18 + ((t * 1.5) % 5), 1.05, -2.9); const g = s.p.bar; if (c.on('gym')) { const p = s.P.bru.root.position; g.position.set(p.x, 2.12 + .12 * sin(t * 5), .35); } else g.position.y = -9; };
  },
  shots: `
1 cam ex push | bru:at>e1+type+nerv, meg:at>e2+type+smile | !day ; #clock ; #tick@Exactly
.@one cam ex crash | bru:shock, meg:proud+thumbs | #sting ; pop:1 GOT IN~yellow~380~170
2 wide crash | bru:at>0/-.2/0+star+type, meg:at>20.2/.45/-15 | #type ; box:The day before~white~330
.@go cu bru crash | bru:evil+fist | #boom
3 cu bru crash | bru:spiral+pinch | pop:7 × 8 = TUESDAY~red~380~130 ; #wrong
4 wide crash | bru:cry+headhold | box:Hour 6~white~330 ; #wah
.@crying cu bru | bru:cry+sleepdesk | pop:3/8~white~380~280 ; #heart
5 cam kit crash | meg:happy+type | !cal ; #ding ; #scrib ; #count
.@Between cu meg | meg:smile+drink | #horn:.4 ; #steam@kettle
6 cam ex crash | bru:at>e1+sweat+type, meg:at>e2+focus+type | #clock ; !go@Go ; #whistle@Go
7 cu bru crash | bru:shock+pointcam | #ding
.@can't cu bru | bru:cry+headhold | #wrong ; #heart
8 cu meg crash | meg:focus+point | #ding ; #ding@Next#2
.@Next#3 cam ex crash | meg:proud+type, bru:cry+headhold | #ding ; #fanfare
9 cam gym crash | bru:at>gy+stand+rage+bothup, meg:at>40.75/-9 | !gym ; #thud ; #crash:.4@marathon
10 cu bru crash | bru:grin+bothup | #badum ; #squeak
11 cam kit crash | meg:at>20.2/.45/-15+happy+thumbs, bru:at>0/-9 | #ding
`,
};
D2.T03 = {
  place: 'INSIDE|BARCLAYS',
  mood: 'office', title: 'HE BROKE IT.\n*HE GOT THE OFFER.*'.replace('HE GOT', 'SHE GOT').replace('HE BROKE IT', 'THEY BOTH BROKE IT'), end: { mode: 'hire', who: 'ta,boss', arm: ['smile', 'thumbs'].map((x, i) => i ? x : 'salute') }, stk: { q: 'Tell me about a mistake you made at work.' }, music: 'tense',
  cast: { ol: ['s2 h:side/brown t:shirt/white/navy l:navy lan:sky/INTERN', -.95, -.05, 0, { to: 'cam', seat: .46, base: 'sit' }], ta: ['s6 h:braids/black t:suit/teal/white l:teal lash lan:sky/INTERN', .95, -.05, 0, { to: 'cam', seat: .46, base: 'sit' }], boss: ['s4 h:bald t:suit/char/white/sky l:char beard:grey g', 20.55, .15, -35, { to: 'ta' }] },
  set(s) {
    s.add(PR.floor(12, 8, '#9fb4c8'), PR.wall(12, 4.6, '#e8f1f6', 0, -2.8), ...[-2, 2].map(x => PR.win(x, 1.2, -2.7, 0, { w: 1.6, h: 1.9, city: 1 })), sign('BARCLAYS', 1.7, .42, { bg: '#ffffff', c: '#1f8fc4', font: 'InterX' }, 0, 3.9, -2.72), PR.desk(-.95, .55, { w: 1.4, c: '#ffffff' }), PR.desk(.95, .55, { w: 1.4, c: '#ffffff' }), PR.cup(-1.5, .74, .5), PR.cup(.4, .74, .5), stkLogo(.7, .95, .5, .92, 0, { bg: '#2f5bff', d: .01 }), stkLogo(.7, -.95, .5, .92, 0, { bg: '#2f5bff', d: .01 })); const ck = PR.digi(t => { const c = s.ctl(t); return c.on('three') ? '15:00' : c.on('lunch') ? '12:30' : c.on('q') ? '09:15' : '09:10'; }, 1.05, .42, 0, 3.3, -2.7, 0, {}); s.add(ck); const sheet = (x, nm) => { const m = scrn(s, (g, w, h, c) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f9d55'; g.fillRect(0, 0, w, h * .14); block(g, nm, w * .03, 0, w * .5, h * .14, { font: 'InterB', c: '#fff' }); for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) { const e = r === 3 && k === 2 && c.on('err'); g.fillStyle = e ? '#e0383e' : (r + k) % 2 ? '#eef2ff' : '#ffffff'; g.fillRect(k * w / 4, h * (.14 + r * .143), w / 4, h * .143); block(g, e ? '×1000' : String(137 + r * 53 + k * 211), k * w / 4 + 6, h * (.15 + r * .143), w / 4 - 12, h * .115, { font: 'InterB', c: e ? '#fff' : '#474d6e' }); } }, x, 1.95, .1, 0, { w: 1.35, h: .8 }); s.add(m); return m; }; const s1 = s.prop('s1', sheet(-.95, 'rates_FINAL.xlsx')), s2 = s.prop('s2', sheet(.95, 'rates_FINAL.xlsx'));
    s.add(PR.floor(9, 7, '#7a8fa8').at(20, 0, 0), PR.wall(9, 4.4, '#cfe0ea', 20, -2.4), PR.desk(20.6, .75, { w: 1.4, c: '#5a4030' }), PR.plant(18.7, -1.8, { h: 1.4 }), stkPoster('OWN IT.\nFAST.', .9, 1.1, 19.2, 2.9, -2.32)); s.mark('bd', 19.35, .35, 55); s.mark('bd2', 19.3, .4, 50);
    s.add(PR.floor(18, 12, '#2a5a8a').at(40, 0, -2), Q(9, 6, '#cfe6ff!', 40, 2.4, -4)); const wm = s.prop('wm', G(S(1.35, '#4a90c8', 0, 0, 0, 2), ...N(16, i => { const a = i * 2.4, b = (i % 5 - 2) * .42; return S(.42, i % 3 ? '#5fb04a' : '#7ac46a', cos(a) * cos(b) * 1.1, sin(b) * 1.15, sin(a) * cos(b) * 1.1, 1); }))).at(40, 2.0, -.6); s.add(wm); const pn = [['LONDON', -.5, 2.85], ['SINGAPORE', .45, 1.35]].map(q => G(sign(q[0], .95, .24, { bg: '#e0383e', c: '#fff', font: 'InterX', d: .02 }, 0, .3, 0), C(0, .07, .2, '#e0383e', 0, 0, 0, 8)).at(40 + q[1], q[2], .9)); s.add(pn); const pl = G(C(.09, .06, .7, '#ffffff', 0, 0, 0, 10).rz(-PI / 2).at(-.35, 0, 0), poly([[-.1, 0], [.12, 0], [-.05, .5], [-.17, .5]], .03, '#e0383e').rx(PI / 2), poly([[-.1, 0], [.12, 0], [-.05, .5], [-.17, .5]], .03, '#e0383e').rx(-PI / 2), poly([[-.35, 0], [-.18, 0], [-.35, .2]], .03, '#e0383e')); s.add(pl); s.cam('bo', [20, 1.75, 5.6], [20, 1.5, 0], 42); s.cam('gl', [40, 2.1, 6.2], [40, 2.05, 0], 42); s.cams.wide = { eye: [0, 1.95, 6.6], look: [0, 1.75, -.3], fov: 42 }; s.prop('sui', G(R(.4, .5, .2, '#e0383e', 0, -.5, 0, .04), B(.18, .06, .04, '#1b1626', 0, 0, 0))).at(0, -9, 0);
    return (t, c) => { s.now = t; wm.rotation.y = t * .25; const q = c.cue('fly'); const k = cl(max0(q) / 1.6); pl.visible = q >= 0; pl.position.set(40 + lerp(-.75, .75, k), lerp(2.7, 1.75, k) + .9 * sin(PI * k), 1.0); pl.rotation.z = lerp(.9, -1.2, k); s1.visible = s2.visible = vis(c, 'sh', 'nosh'); };
  },
  shots: `
1 wide push | ol:happy+type, ta:happy+type | !sh ; #type ; #tick@Same ; #tick@Same#2
.@One cu ta crash | ta:proud+salute | !nosh ; #ding
2 wide crash | ol:shock+headhold, ta:smile+type | !sh ; !err ; #wrong
.@white cu ol crash | ol:shock+gasp2 | !nosh ; #flatline:.6
.@nothing cu ol | ol:flat+behind+look>left | #clock ; pop:NOTHING~white~380~190
3 cu ol crash | ol:nerv+thumbs2 | #heart
4 wide crash | ol:sweat+hips, ta:sus+look>left | !lunch ; #cards ; #tick
.@Singapore cam gl crash | ol:at>0/-9 | !three ; !fly ; #plane ; #boom
5 wide crash | ol:at>-.95/-.05/0, ta:shock+gasp2 | !sh ; #wrong
.@quarter cam bo crash | ta:at>bd+stand+focus+present, boss:flat+type | !nosh ; !q ; #door
6 cu ta crash | ta:focus+present | list:What I broke~What it touched~The fix^3.5 ; #tick ; #tick@Here's ; #ding@Here's#2
.@need cu ta push | ta:worry+pinch | #tick
7 cu boss crash | boss:flat+stop2 | pop:5 MIN~green~380~250 ; #ding
8 cam bo | ta:happy+thumbs, boss:smile+nod | #tick ; #cash@flight
.@flight cam gl crash | ta:at>0/-9 | !fly ; #plane ; pop:£££~red~380~260
9 cu boss crash | boss:angry+phone2 | #ring
10 wide crash | ol:cry+hold=sui+wave, ta:at>.95/-.05/0+sit+proud+salute | #badum
.@They cu ta | ta:happy+thumbs | #fanfare
`.replace('ol:cry+hold=sui+wave', 'ol:cry+droop'),
};
const bird = (c = '#8a93a8') => { const w = [-1, 1].map(q => poly([[0, -.06], [0, .1], [q * .34, .02]], .015, shade(c, .8)).rx(-PI / 2)); const g = G(S(.13, c, 0, 0, 0, 1).sc(1.4, 1, 1), S(.08, shade(c, .75), .17, .1, 0, 1), C(0, .025, .07, '#ffb02f', 0, 0, 0, 6).rz(-PI / 2).at(.25, .1, 0), S(.02, '#1b1626', .2, .13, .06, 0), ...w); g.w = w; return g; };
D2.T04 = {
  place: 'MESSAGING|UBS',
  mood: 'day', title: '600 WORDS. NO REPLY.\n*3 LINES. A CALL.*', end: { mode: 'hire', who: 'fa,jon', arm: ['call', 'cross'] }, stk: { q: 'Why did you reach out to us?' }, music: 'orch*1.05', vfx: { jon: 'hall' },
  cast: { jon: ['s1 h:parted/ginger t:suit/brown/cream/red l:brown mo:ginger', 0, .55, 15, { to: 'cam' }], fa: ['s6 h:top/black t:puffer/pink l:navy lash pack:navy'.replace('h:top/black', 'h:curly/black'), 40, .5, 0, { to: 'cam', seat: .46, base: 'sit' }], rec: ['s4 h:bob/brown t:suit/white/red l:white lash ear:red lan:red/UBS', 20, -.2, 0, { to: 'cam', seat: .46, base: 'sit' }] },
  set(s) {
    s.add(PR.floor(12, 8, '#7a4a5a'), PR.wall(12, 5, '#5a2f45', 0, -2.4), PR.shelf(-2, -2.1, { w: 1.7, h: 2.8, n: 5 }), PR.shelf(2, -2.1, { w: 1.7, h: 2.8, n: 5 }), G(C(.02, .02, 1.05, '#c98a4a', 0, 0, 0, 8), R(.6, .05, .45, '#8a5a34', 0, 1.02, 0, .02).rx(.35)).at(-.7, 0, .95), PR.candle ? null : null); s.add(candle(.3).at(1.2, .9, .3), G(C(.2, .25, .9, '#e6dcc8', 0, 0, 0, 12)).at(1.2, 0, .3), G(S(.2, '#e8a45a', 0, 0, 0, 1).sc(1.2, .9, 1), ...[-1, 1].map(q => S(.05, '#d98a3a', .1, .17, q * .09, 0)), S(.02, '#111', .22, .05, .08, 0)).at(-1.3, .2, 1.2), T(.32, .02, '#c9ccd4', -1.3, .34, 1.35, 18)); const scr = s.prop('scr', G(texq(.62, 2.6, (g, w, h) => { g.fillStyle = '#fff3d0'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a4a3a'; for (let i = 0; i < 46; i++) g.fillRect(w * .08, h * (.03 + i * .0205), w * (.6 + .24 * ((i * 7) % 5) / 5), h * .008); }, 0, -1.3, 0, 0, { res: 260 }), C(.04, .04, .72, '#8a5a34', 0, 0, 0, 8).rz(PI / 2).at(.36, 0, 0))).at(.75, 2.35, .9); s.add(scr);
    s.add(PR.floor(12, 8, '#d8dce6').at(20, 0, 0), PR.wall(12, 4.8, '#ffffff', 20, -2.6), PR.win(18.5, 1.3, -2.5, 0, { w: 1.6, h: 1.8, city: 1 }), sign('UBS', 1.3, .6, { bg: '#ffffff', c: '#d3202f', font: 'InterX' }, 20.9, 3.4, -2.52), stkLogo(1.1, 20.9, 2.7, -2.52, 0, { bg: '#2f5bff' }), PR.desk(20, .5, { w: 1.7, c: '#23252f' }), PR.chair(20, -.3, { c: '#d3202f' }), PR.plant(21.9, -1.6, { h: 1.3 })); const big = s.prop('big', G(R(.95, 1.65, .05, '#15161d', 0, 0, 0, .08), texq(.85, 1.5, (g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); if (c.on('fa')) { g.fillStyle = '#2f5bff'; g.beginPath(); g.arc(w * .16, h * .1, w * .09, 0, TAU); g.fill(); block(g, 'Farah', w * .3, h * .06, w * .4, h * .08, { font: 'InterX', c: '#0e1330' }); rr(g, w * .06, h * .2, w * .88, h * .5, 24); g.fillStyle = '#e9edff'; g.fill();['Second year, Leeds.', 'Saw you moved ops → sales.', 'What made that possible?'].forEach((q, i) => block(g, q, w * .1, h * (.23 + i * .15), w * .8, h * .13, { font: 'InterB', c: '#0e1330' })); } else { const y = -((s.now || 0) * (c.on('scroll') ? 900 : 60)) % (h * .5); g.fillStyle = '#8a90a8'; for (let i = 0; i < 70; i++) g.fillRect(w * .08, y + i * h * .034, w * (.55 + .3 * ((i * 7) % 5) / 5), h * .014); g.fillStyle = '#0e1330'; block(g, 'Dear esteemed professional', w * .06, h * .02, w * .88, h * .09, { font: 'Serif', c: '#0e1330' }); } }, 0, .83, .03, 0, { dyn: 1, res: 420 }))).at(20.0, 1.35, .75); s.add(big);
    s.add(PR.floor(18, 10, '#8abf6a').at(40, 0, 0), house(38.4, -4.2, { w: 2.4, h: 3, c: '#b5583a', roof: '#4a3a3a' }), house(41.6, -4.4, { w: 2.6, h: 3.4, c: '#a5492a', roof: '#3a3a4a' }), sign('LEEDS', 1.5, .42, { bg: '#1f9d55', c: '#fff', font: 'InterX' }, 40, 3.5, -2.8), PR.bench ? PR.bench(40, .35) : null, PR.tree(38.2, -1.4, { h: 2.4 }));
    s.add(...N(6, i => PR.cloud(57 + i * 1.6, 1 + (i * 1.3 % 4), -4 - (i % 2), .9)), ...N(5, i => PR.tower(57 + i * 1.6, -9, { h: 2.2 + (i % 3) }))); const bs = N(11, i => { const b = bird(['#8a93a8', '#a8aebd', '#6f7890'][i % 3]); s.add(b); return b; }); const load = s.prop('load', G(R(2.6, 1.7, .08, '#fff3d0', 0, -.85, 0, .03), ...N(12, i => B(2.1 - (i % 3) * .3, .035, .01, '#8a7a5a', -.1, .62 - i * .115, .045)))); s.add(load); const rp = N(11, i => { const m = C(.006, .006, 1, '#e8d9b0', 0, 0, 0, 5); s.add(m); return m; }); s.cam('sky', [60, 2.4, 6.4], [60, 2.35, 0], 42); s.cam('of', [20, 1.7, 5.7], [20, 1.6, 0], 42); s.cam('ld', [40, 1.6, 5.6], [40, 1.55, 0], 42); s.cams.wide = { eye: [0, 1.75, 5.6], look: [0, 1.5, 0], fov: 42 };
    return (t, c) => { s.now = t; big.visible = vis(c, 'big', 'nobig'); const y0 = 1.6 + .1 * sin(t * 3); load.position.set(60, y0, 0); load.rotation.z = .04 * sin(t * 2.2); const q = c.cue('ret'); bs.forEach((b, i) => { let x = 60 - 1.25 + (i % 6) * .5 + (i > 5 ? .22 : 0), y = 3.2 + (i > 5 ? .5 : 0) + .08 * sin(t * 6 + i); if (i === 2 && q >= 0) { y -= 5 * q * q; b.rotation.z = -q * 5; } b.position.set(x, y, .1); b.w.forEach((w, j) => w.rotation.z = (j ? 1 : -1) * .7 * sin(t * 22 + i)); const r = rp[i]; r.visible = !(i === 2 && q > 0); r.position.set(x, 2.4, .05); r.scale.y = max0(y - 2.4); }); };
  },
  shots: `
1 cam of push | rec:smile+type, jon:at>18.6/-9 | #type ; #ding@UBS
.@One cu jon crash | jon:proud+write, rec:rest | #scrib ; pop:600 WORDS~red~380~160
.@One#2 cu fa crash | fa:smile+type | #ding ; pop:3 LINES~green~380~190
.@Guess wide | jon:smug+dust | #sting
2 wide crash | jon:closed+present | #church:.3 ; #paper
.@four cu jon push | jon:cry+heart | #heart
3 cam sky crash | - | #whoosh ; #gull ; pop:11 PIGEONS~yellow~380~150
.@One cam sky crash | - | !ret ; #whistle ; #thud@retires
4 cam of crash | rec:smile+type | !big ; #ding
.@scrolls ins big d.95 crash | - | !scroll ; #spark ; #count
.@keeps ins big d.8 | - | #count
.@Her cu rec crash | rec:tired+show | !nobig ; #snore ; #wah
5 cam ld crash | fa:happy+type | #ding
.@saw cu fa | fa:smile+talk | #tick
.@What ins big d.95 crash | - | !big ; !fa ; #ding
6 cu rec crash | rec:star+typefast | !nobig ; #type ; pop:4 MINUTES~green~380~170 ; #fanfare@minutes
7 cam of | rec:happy+heart | #tick
.@her cu rec crash | rec:blush+pointL | #heart
8 cu jon crash | jon:cry+pray | #squeak
9 wide push | jon:sad+droop | #badum
`.replace('jon:at>18.6/-9 |', 'jon:rest |'),
};
export default D2;
