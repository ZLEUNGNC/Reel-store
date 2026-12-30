// 817 MIT vs Imperial: the Infinite Corridor, a booked sunset, and a motion sensor
import { G, B, R, C, S, T, Q, D, poly, rod, texq, sign, block, bake, rr, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, mix, PI, TAU } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import * as U from '../../core/ui.mjs';
import { mogKit, setMog, sizeOf } from '../../core/mog.mjs';

const W_ = '#e6ddc8', OAK = '#8a5a36', DK = '#2a2b38';
const up = o => { o.isWall = true; return o; };
const notice = seed => texq(1.0, .75, (g, W, H) => { const r = rng(seed); g.fillStyle = '#a9773f'; g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { const x = W * (.04 + (i % 3) * .31 + r() * .03), y = H * (.05 + Math.floor(i / 3) * .31); g.fillStyle = ['#ffffff', '#ffd23f', '#9fd6ff', '#ff9bb0', '#c9f0b0'][Math.floor(r() * 5)]; g.fillRect(x, y, W * .26, H * .26); g.fillStyle = '#444a5c'; for (let k = 0; k < 4; k++) g.fillRect(x + W * .03, y + H * (.05 + k * .05), W * (.1 + r() * .1), H * .018); } });
const corridor = () => {
  const floor = [[4.8, .06, 56, '#b7a78c', 0, -.06, -20], [1.7, .012, 56, '#cfc0a2', 0, 0, -20]];
  for (const x of [-.87, .87]) floor.push([.06, .016, 56, '#6e4a3a', x, 0, -20]);
  for (let z = 6; z > -47; z -= 1.5) floor.push([4.8, .01, .025, '#94856c', 0, .001, z]);
  const side = q => { const L = [[.2, 3.6, 56, W_, q * 2.5, 0, -20], [.06, 1.0, 56, '#c9bb9c', q * 2.39, 0, -20], [.08, .07, 56, OAK, q * 2.37, 1.0, -20], [.1, .14, 56, DK, q * 2.38, 0, -20]]; const more = [];
    for (let i = 0; i < 17; i++) { const z = 4.6 - i * 3; L.push([.16, 3.6, .3, '#f4eedd', q * 2.36, 0, z - 1.5]); if ((i + (q > 0 ? 1 : 0)) % 2) { L.push([.08, 2.45, 1.15, OAK, q * 2.38, 0, z], [.1, .95, .85, '#cfe6f2', q * 2.37, 1.35, z], [.12, .06, .06, '#d9a92f', q * 2.33, 1.15, z + .38]); more.push(sign('7-' + (101 + i * 4 + (q > 0 ? 1 : 0)), .5, .17, { bg: '#2a2b38', c: '#ffffff', font: 'InterB', d: .02 }, q * 2.34, 2.55, z, -q * PI / 2)); } else more.push(G(notice(i * 7 + q + 3)).at(q * 2.385, 1.75, z).ry(-q * PI / 2)); }
    return up(G(bake(L, { cast: false }), ...more)); };
  const beams = []; for (let z = 4; z > -46; z -= 3) beams.push([5, .26, .24, '#f4eedd', 0, 3.34, z]);
  return G(bake(floor, { cast: false }), side(-1), side(1), up(G(bake([[5.2, .1, 56, '#d8cfba', 0, 3.6, -20], ...beams], { cast: false }))));
};
const dome = () => {
  const st = '#e9dfc8', sh = '#d2c6ac', dk = '#4a4a60';
  const col = x => G(C(.2, .24, 3.4, st, 0, 0, 0, 12), B(.56, .14, .56, st, 0, 3.4, 0), B(.56, .12, .56, sh)).at(x, .9, .9);
  const wing = q => G(B(5.4, 4.0, 2, sh), B(5.5, .2, 2.1, st, 0, 4.0, 0), ...N(6, i => G(B(.42, 1.1, .06, dk, 0, .6, 0), B(.42, 1.1, .06, dk, 0, 2.3, 0)).at(-2.1 + i * .84, 0, 1.01))).at(q * 6.6, 0, -1.2);
  return G(...N(5, i => B(7.6 - i * .2, .18, .4, i % 2 ? st : sh, 0, i * .18, 2.6 - i * .34)), B(7.4, .9, 2.4, st, 0, 0, -.3), B(7.2, 3.6, .4, '#8d8676', 0, .9, -.4), ...N(8, i => col(-3.15 + i * .9)),
    B(7.6, .7, 2.6, st, 0, 4.45, -.2), sign('MASSACHUSETTS INSTITUTE OF TECHNOLOGY', 7.0, .34, { bg: st, c: '#4a4438', font: 'Serif' }, 0, 4.8, 1.13), B(7.8, .14, 2.8, sh, 0, 5.15, -.2),
    B(5.4, .7, 2.2, st, 0, 5.29, -.6), C(2.55, 2.55, 1.0, st, 0, 5.99, -1.6, 28), ...N(18, i => B(.16, .66, .16, dk, cos(i / 18 * TAU) * 2.53, 6.12, -1.6 + sin(i / 18 * TAU) * 2.53)), C(2.3, 2.45, .25, sh, 0, 6.99, -1.6, 28), S(2.25, '#d9d0ba', 0, 7.2, -1.6, 3).sc(1, .72, 1), C(.6, .7, .3, st, 0, 8.7, -1.6, 16), C(.02, .05, .7, '#d9a92f', 0, 9.0, -1.6, 5), wing(-1), wing(1),
    B(3.4, .03, 14, '#cfc0a2', 0, 0, 9), ...[-7, -5.2, 5.2, 7].map((x, i) => PR.tree(x, 2.4 + (i % 2) * 2.2, { h: 2.6 + (i % 2) * .5, c: '#5a8a3e' })));
};
const suitcase = () => G(R(.46, .66, .26, '#c8323a', 0, .06, 0, .06), ...[-.12, .12].map(x => B(.03, .64, .28, '#8a1f28', x, .07, 0)), ...[-.09, .09].map(x => C(.014, .014, .26, '#c9ccd4', x, .72, 0, 6)), B(.22, .045, .045, DK, 0, .97, 0), ...[-.17, .17].map(x => C(.04, .04, .05, DK, x, .04, 0, 10).rz(PI / 2)), sign('LHR', .18, .09, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .006 }, .04, .48, .137));
const crisps = () => G(R(.19, .25, .07, '#2f9d55', 0, -.12, 0, .03), B(.21, .022, .022, '#c9ccd4', 0, .13, 0), sign('CRISPS', .17, .07, { bg: '#ffd23f', c: '#8a2a1a', font: 'Anton', d: .006 }, 0, .01, .042), ...[-.04, .03].map((x, i) => D(.032, '#f2c34a', x, .15 + i * .012, 0, 8)));

export default { '817': {
  mood: 'warm', title: 'HE BOOKED\nTHE SUN', hook: 'strip', gap: { 11: 2.6 },
  end: { mode: 'firms', who: 'nad,log', arm: ['thumbs2', 'facepalm'], x: ['smile', 'sad'] }, stk: { firms: { firm: 'Optiver' } }, music: 'western*.9',
  look: { key: [1.12, 1.02, .9], sky: [.55, .55, .66], ground: [.40, .33, .28], bgt: [.25, .28, .4], bgb: [.6, .55, .55], vig: .4 },
  cast: {
    log: ['s2 h:side/blond t:hoodie/slate l:tan f:white w:1.14 b:1.02 txt:MIT', 0, 0, 0, { to: 'cam' }],
    nad: ['s4 h:pony/black t:puffer/teal l:navy f:white lash', 1.0, .65, -38, { to: 'log' }],
    ref: ['s6 h:crop/black t:stripe/white/black l:black f:black', -1.15, .2, 34, { to: 'log' }],
    w: ['s8 h:curly/ginger t:sweater/yellow l:navy f:white g', 1.0, -1.2, -10, { to: 'cam', arm: 'rest' }],
  },
  set(s) {
    s.add(corridor());
    // the far end window: grey evening, or the sun sitting right in it
    s.add(up(G(B(5.2, 3.6, .2, '#f4eedd', 0, 0, -46.3))));
    s.prop('grey', G(Q(3.8, 2.9, '#8f9fc4!', 0, 1.75, -46.1))); const sun = s.prop('sun', G(Q(3.8, 2.9, '#ff9a3c!', 0, 1.75, -46.1), D(1.15, '#ffe27a!', 0, 1.55, -46.05, 30), D(.75, '#fffbe0!', 0, 1.55, -46.0, 30))); sun.visible = false; sun.keep = 1;
    s.add(...[-1.27, 0, 1.27].map(x => B(.07, 2.9, .06, DK, x, .3, -45.95)), B(3.8, .07, .06, DK, 0, 1.75, -45.95));
    const gold = s.prop('gold', G(...[[1.6, .2], [2.6, .11], [4.4, .08]].map(([w, a]) => Q(w, 50, '#ffb020+@' + a, 0, .022 + w * .002, -21).rx(-PI / 2)), ...[-1, 1].map(q => Q(50, 1.6, '#ff9a20+@.12', q * 2.3, 1.3, -21).ry(q * PI / 2)), ...[.75, 1.3].map((r, i) => D(r * 1.6, '#ffc040+@' + (.2 - i * .07), 0, 1.6, -45.7, 30)))); gold.visible = false; gold.keep = 1;
    const lamps = s.prop('lamps', G(...N(16, i => B(1.3, .05, .3, '#fff6da!', 0, 3.53, 2.6 - i * 3, { cast: false })))); lamps.keep = 1;
    // hanging sign, countdown clock, and the sensor on the ceiling
    s.add(G(...[-.8, .8].map(x => C(.012, .012, .5, DK, x, .2, 0)), sign('INFINITE CORRIDOR', 2.1, .38, { bg: '#8a1f2f', c: '#ffffff', font: 'InterX' }, 0, 0, 0)).at(0, 2.88, -4.5));
    const dg = s.prop('clk', PR.digi(() => { const c = s.ctl(s.now || 0); return c.on('c0') ? '0:00' : c.on('c1') ? '1:00' : c.on('c2') ? '2:00' : '3:00'; }, .7, .3, 0, 0, 0, 0)); dg.at(1.5, 2.55, -1.4).ry(-.28); s.add(C(.012, .012, .8, DK, 1.5, 2.85, -1.45));
    const sen = s.prop('sen', G(C(.19, .19, .06, '#f4f1ec', 0, 0, 0, 20), S(.12, '#dfe8f0', 0, .0, 0, 2).sc(1, .75, 1), C(.205, .205, .02, '#8a8d96', 0, .045, 0, 20), S(.028, '#ff3b30!', .06, -.07, .1, 1))); sen.at(0, 3.45, -.2);
    // the booking
    s.prop('bk', G(C(.03, .03, 1.0, '#c8a050'), C(.2, .22, .04, DK), R(.95, .68, .05, '#c8a050', 0, .92, 0, .02), texq(.88, .61, (g, W, H) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, W, H); block(g, 'BOOKED', W * .05, H * .04, W * .9, H * .3, { font: 'Anton', c: '#c8202f' }); block(g, 'THE SUN ☀', W * .05, H * .36, W * .9, H * .32, { font: 'Anton', c: '#14141c' }); block(g, 'MIT · 1 PERSON', W * .08, H * .73, W * .84, H * .18, { font: 'InterX', c: '#14141c' }); }, 0, 1.26, .03, 0, { res: 500 }))).at(-.82, 0, .95).ry(.2);
    // Logan: a cereal bowl from breakfast, and one shiny cheek
    s.prop('bowl', G(C(.16, .09, .1, '#f4f1ec', 0, 0, 0, 14, { ds: true }), C(.14, .14, .01, '#e8c96a', 0, .075, 0, 14), rod([.05, .08, 0], [.22, .2, .04], .012, '#c9ccd4'))).at(.42, 0, .42);
    G(D(.042, '#ffffff!@.22', .13, -.05, .207, 14), D(.014, '#ffffff!@.8', .116, -.034, .21, 8)).in(s.P.log.head);
    s.prop('case', suitcase()).at(1.45, 0, .65).ry(-.4);
    s.prop('crisps', crisps(), [0, .03, .08, 0, 0, 0]).at(0, -6, 0);
    s.prop('cup', PR.cup(0, -.07, 0), [0, .03, .07, 0, 0, 0]).at(0, -6, 0);
    const look_ = s.prop('lk', PR.phone((g, W, H) => { g.fillStyle = '#10142a'; g.fillRect(0, 0, W, H); block(g, 'MIT SUNSET', W * .06, H * .08, W * .88, H * .1, { font: 'InterX', c: '#ffffff' }); g.fillStyle = '#ffb020'; g.beginPath(); g.arc(W / 2, H * .42, W * .26, 0, TAU); g.fill(); block(g, 'TOMORROW', W * .05, H * .65, W * .9, H * .17, { font: 'Anton', c: '#ffd23f' }); }, 0, 0, 0, { h: .5, dyn: 0 })); look_.visible = false;
    // students along the walls
    const crowd = [['s2 h:bob/black t:sweater/wine l:char', -1.95, -.8, 55], ['s6 h:crop/black t:puffer/orange l:navy', -1.9, -2.0, 45], ['s1 h:pony/ginger t:hoodie/teal l:black', -1.95, -3.4, 40], ['s4 h:afro/black t:tee/yellow l:navy', 1.95, -1.1, -55], ['s2 h:side/brown t:shirt/sky l:navy', 1.9, -2.4, -45], ['s7 h:bun/black t:hoodie/lilac l:char', 1.95, -3.8, -40], ['s3 h:mop/brown t:turtle/forest l:tan', -1.9, -5.4, 30]].map(([sp, x, z, y]) => s.extra(sp, x, z, y, { act: 'nod' }));
    // MIT's Great Dome
    s.add(PR.floor(50, 50, '#7a9a52').at(100, -.002, 2), dome().at(100, 0, -8));
    // Logan's room
    const R0 = -100; s.add(PR.floor(9, 8, '#8a6a4a').at(R0, 0, 0), up(G(B(9, 4, .2, '#5a5f86', R0, 0, -1.7))), PR.win(R0 + 1.5, 1.35, -1.57, 0, { night: 1 }), B(1.5, .42, 2.3, '#6b4a30', R0, 0, -.3), B(1.6, 1.1, .12, '#6b4a30', R0, 0, -1.5), R(1.42, .16, 2.2, '#f4f1ec', R0, .42, -.3, .06), R(.8, .2, .4, '#ffffff', R0, .56, -1.15, .08), R(1.48, .2, 1.35, '#2f5bff', R0, .5, .25, .09), B(1.49, .02, .2, '#ffffff', R0, .71, -.38), PR.table(.55, .5, .6, '#6b4a30', { x: R0 - 1.15, z: -1.1 }), PR.lampD(R0 - 1.2, .6, -1.1), sign('MIT', .6, .3, { bg: '#8a1f2f', c: '#ffffff', font: 'InterX' }, R0 - .9, 2.2, -1.57));
    s.mark('bed', R0, -.55, 0, .14); s.mark('far', -.5, -9, 0); s.mark('by', .75, 2.6, 0); s.mark('wfar', 1.0, -13, 180); s.mark('nmog', .55, .2, -12);
    // the big screen on the wall
    const scr = texq(1.12, 2.0, (g, W, H) => { const c = s.ctl(s.now || 0); U.screen(g, W, H, 'firms', Math.max(0, c.cue('site')), { firm: 'Optiver' }); }, 0, 1.6, .075, 0, { res: 520, glow: 1, dyn: 1 });
    const pan = s.prop('pan', G(R(1.26, 2.16, .13, DK, 0, .52, 0, .03), B(.16, .52, .1, DK), B(.7, .05, .45, DK), scr)); pan.at(-.55, 0, 1.1); pan.visible = false;
    s.lm = mogKit(s.P.log); s.nk = mogKit(s.P.nad);
    s.cams.open = { eye: [.35, 1.5, 5.6], look: [-.2, 1.45, -3], fov: 46, deep: 60 }; s.cams.hallway = { eye: [0, 1.7, 5.4], look: [0, 1.6, -12], fov: 40, deep: 90 }; s.cams.wide = { eye: [0, 1.6, 5.2], look: [0, 1.35, -.6], fov: 44, deep: 60 };
    s.cams.sunny = { eye: [.1, 1.1, 4.4], look: [0, 1.6, -10], fov: 42, deep: 90 }; s.cams.dome = { eye: [100, 1.6, 12], look: [100, 4.6, -8], fov: 52, deep: 90 }; s.cams.bed = { eye: [-99.4, 1.9, 3.5], look: [-100, 1.0, -.6], fov: 40, deep: 30 }; s.cams.away = { eye: [.2, 1.65, 3.6], look: [.7, 1.2, -6], fov: 40, deep: 60 };
    const base = { key: s.lk.key, sky: s.lk.sky, ground: s.lk.ground, backc: s.lk.backc, bgt: s.lk.bgt, bgb: s.lk.bgb, exp: s.lk.exp, bloom: s.lk.bloom, sun: s.lk.sun };
    return (t, c) => {
      s.now = t; const dark = c.on('off') && !c.on('lit'), au = (c.on('pre') && !c.on('unpre')) || c.on('gold');
      Object.assign(s.lk, base);
      if (dark) Object.assign(s.lk, { key: [.10, .13, .26], sky: [.06, .07, .15], ground: [.02, .03, .07], backc: [.1, .5, .3], bgt: [.01, .01, .02], bgb: [.01, .01, .03], exp: .85, bloom: .1 });
      else if (au) Object.assign(s.lk, { key: [1.42, .96, .50], sky: [.54, .40, .30], ground: [.42, .28, .14], backc: [1, .6, .1], bgt: [.45, .24, .18], bgb: [.95, .6, .26], bloom: .25, sun: [.1, .4, .9] });
      if (c.on('dm') && !c.on('undm')) Object.assign(s.lk, { key: [1.15, .76, .36], sky: [.34, .26, .28], ground: [.26, .18, .10], bgt: [.20, .14, .30], bgb: [.98, .56, .22], bloom: .12 });
      if (c.on('bed') && !c.on('unbed')) Object.assign(s.lk, { key: [.62, .66, .95], sky: [.30, .30, .48], ground: [.20, .18, .26], backc: [.3, .4, .9], bgt: [.05, .06, .16], bgb: [.16, .18, .36], bloom: .2 });
      lamps.visible = !dark; sun.visible = au; gold.visible = au; dg.visible = !c.on('next') && !dark; pan.visible = c.on('site') && !c.on('unsite');
      const day2 = c.on('next'); for (const b of crowd) b.visible = !day2; s.p.case.visible = !day2; s.p.bowl.visible = !day2;
      s.P.ref.root.visible = !day2 || c.on('unsolo'); s.P.log.root.visible = !day2 || c.on('bed'); s.P.w.root.visible = !day2 || (c.on('wit') && !c.on('unwit'));
      if (c.on('empty') && !c.on('unempty')) { for (const p of Object.values(s.P)) p.root.visible = false; s.p.case.visible = s.p.bowl.visible = s.p.bk.visible = false; for (const b of crowd) b.visible = false; } else { s.P.nad.root.visible = true; s.p.bk.visible = true; }
      const bed = c.on('bed') && !c.on('unbed'); if (c.on('unbed')) s.P.log.root.visible = false;
      setMog(s.lm, bed || c.on('off') ? .15 : 1); sizeOf(s.P.log, bed ? .75 : 1.04); setMog(s.nk, c.on('gold') ? eio(cl(c.cue('gold') / 1.2)) * .7 : 0);
      look_.visible = c.on('tell') && !c.on('next'); look_.position.set(.82, .92, .95); look_.rotation.y = -.25;
    };
  },
  shots: `
1 cam open push | log:mog+mogpose, nad:hold=crisps+hold, w:sus | #boom
.@In cam hallway push | - | #whoosh
.@booked ins bk d1.5 u-.1 p6 crash | log:mogsmirk+mogpose | #stamp
2 cam hallway long push | - | !empty ; #swish
.@Two cam hallway d.72 u.1 long push | - | cnt:0~251~METRES~1.6 ; #count
.@couple cam hallway u.2 long | - | pop:A COUPLE OF TIMES A YEAR~white~360~100 ; #tick
.@sunset cam sunny long push | - | !pre ; #harp
3 mcu ref y15 crash | ref:sus+chin | !unpre ; !unempty ; #whistle
4 cu log | log:mog+chinup | #ding
5 ms log y-18 push | log:mogsmirk+mogpose | tag:log~LOGAN~MIT
.@Chadlite cu log | log:mog+jaw | tier:CHADLITE~300 ; #rankup
.@since fs log y20 | log:mog+mogpose+down | pop:SINCE 08:00~yellow~360~130 ; #clock
.@moisturised xcu log y28 static | log:mog+level | pop:ONE SIDE~white~360~120 ; #spark
6 ms nad y20 push | nad:smile+hold=crisps+hold+look>cam | tag:nad~NADIA~IMPERIAL
.@suitcase ins case d1.3 y18 | - | #thud
.@crisps mcu nad y-15 crash | nad:happy+eat+hold=crisps | #chew
7 cu ref | ref:flat+shrug | tier:MTN~300 ; #over
8 ins clk d1.5 y-10 long | - | #tick ; #tick@sunset
.@Logan low log orbit long | log:mog+mogpose+slowturn | #riser
.@tilts cu log y22 | log:mog+tilt | tilt:log~+7° ; #ding
.@stops xcu log static long | log:mog+level | pop:BREATHING: 0~green~360~120 ; #heart
9 cam wide crash | ref:wow+headhold, w:wow+gasp2, nad:flat+eat+hold=crisps | crowd:gasp ; #gasp
10 cu log y-22 push | log:mog+jaw | #heart
.@isn't ins sen d1.5 p-30 static long | - | #beep
.@Two ins clk d1.3 static long | - | !c2 ; #beep
.@One ins clk d1.05 static long | - | !c1 ; #beep
.@This cam wide d.8 y8 long push | log:mog+mogpose | #riser
10@end+.15 cam wide d.66 u.1 static long | log:mog+mogpose, ref:flat+rest, w:flat+rest, nad:flat+eat+hold=crisps | !off ; !c0 ; #click
10@end+.45 cu log p4 static long | log:shock | #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
11 cam wide long | log:shock+rest, ref:wow+gasp2 | crowd:gasp ; #gasp:.6
12 cu log y20 crash | log:worry+look>up | !lit ; #click
13 cu nad y-20 | nad:flat+eat+hold=crisps+look>log | #tick
14 cu log y15 crash | log:shock+look>nad | #scratch
15 ms nad push | nad:smug+show+hold=crisps+look>log | !tell ; #msg
16 cam hallway long | nad:at>.4/-7/0+hold=cup+hold+smile, nad:walk>by~3.6 | !next ; pop:NEXT DAY~white~360~160 ; #whoosh
.@Nadia cam hallway d.82 u-.1 long | - | tag:nad~NADIA
.@And cam sunny long push | nad:at>.2/-.6/0+smile+hold=cup+hold | !gold ; #harp ; #riser:.6
.@whole cam dome long rise | - | !dm ; #church
17 cu ref crash | ref:shock+gasp+look>cam | !unsolo ; !undm ; tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low nad y15 push | nad:smug+sip+hold=cup | tier:CHAD~300 ; #rankup ; conf
18 mcu w crash | w:wow+talk | !wit ; tag:w~A WITNESS ; #shutter
.@Infinite cam hallway d.9 long | w:shock+gasp | #swish
.@left cam away long | w:walk>wfar~2.6+sad | #whoosh
19 cam bed push | log:at>bed+sleep+sit=.45+rest | !bed ; !unwit ; #snore
.@He's#2 cam bed d.72 y-12 | log:sleep | pop:4ft 6~red~380~160 ; #slidedown
20 low nad y-20 long orbit | nad:at>.2/-.6/0+smug+mogpose | !unbed ; #harp
.@know cu nad y20 push | nad:smile+look>cam | #ding
21 ins pan d.86 u-.05 static long | nad:at>1.0/.4/-25+happy+present+look>cam | !site ; #ding
.@So ins pan d.74 u-.05 y10 long | - | #level
`,
} };
