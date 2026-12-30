// 80x mog battles, 81x apples and forks
import { THREE, bake, G, B, R, C, S, T, Q, D, poly, rod, Tex, texq, sign, block, fit, N, sin, cos, abs, cl, lerp, eio, eo, back, noise, rng, mix, shade, PI, TAU, rr } from '../core/kit.mjs';
import * as PR from '../core/props.mjs'; import { STK } from '../core/ui.mjs'; import * as U from '../core/ui.mjs'; import { stkLogo, stkPoster, lab } from '../core/base2.mjs'; import { randSpec } from '../core/people.mjs';
import { mogKit, setMog, sizeOf, poster } from '../core/mog.mjs';
const brick = (w, h, c, x, y, z, ry = 0) => { const L = []; const r = rng(w * 7 + h); for (let j = 0; j < h / .22; j++) for (let i = 0; i < w / .5; i++) if (r() < .5) L.push([.46, .19, .02, shade(c, .85 + r() * .3), -w / 2 + .25 + i * .5 + (j % 2) * .22, j * .22 + .015, .07]); const g = G(B(w, h, .12, c, 0, 0, 0, { cast: false }), bake(L, { cast: false })).at(x, y, z).ry(ry); g.isWall = true; return g; };
const D8 = {}; import { folder } from "./folder.mjs"; Object.assign(D8, await folder("mog"));   // b4: one file per reel in reels/mog/
import { hooks } from "../core/hooks.mjs"; hooks(D8);   // 805H and so on: new hook and CTA (kit/vary.py)
export default D8;
// Queen's Tower: pale stone shaft, arched belfry, four turrets and a green copper dome
const queensTower = () => { const st = '#e9dfca', lt = '#f6efdf', dk = '#4a4152', cu = '#6fb39c', cd = '#4f9480', gd = '#e0b040'; const face = f => N(4, i => { const g = G(); f(g); return g.ry(i * PI / 2); });
  return G(B(2.5, .3, 2.5, '#cfc4ae'), B(2.15, .55, 2.15, '#dccfb6', 0, .3, 0), B(1.7, 6.0, 1.7, st, 0, .6, 0), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].flatMap(([a, b]) => [B(.34, 6.2, .34, lt, a * .76, .6, b * .76), C(.2, .22, 2.0, lt, a * .74, 6.75, b * .74, 8), C(.25, .25, .08, st, a * .74, 8.7, b * .74, 8), S(.22, cu, a * .74, 8.8, b * .74, 1).sc(1, 1.25, 1), C(.012, .03, .34, gd, a * .74, 9.02, b * .74, 5)]),
    ...[2.3, 4.5, 6.55].map(y => B(1.98, .11, 1.98, lt, 0, y, 0)), B(1.5, 1.6, 1.5, st, 0, 6.6, 0), B(1.92, .14, 1.92, lt, 0, 8.15, 0),
    ...face(g => { for (const x of [-.36, 0, .36]) { B(.13, .95, .04, dk, x, 1.05 + 1.5, .85).in(g); B(.13, .95, .04, dk, x, 4.9, .85).in(g); B(.24, .95, .05, dk, x, 6.8, .75).in(g); C(.12, .12, .05, dk, x, 7.75, .75, 12).rx(PI / 2).in(g); B(.04, 1.2, .06, lt, x + .18, 6.75, .77).in(g); } B(.07, .5, .04, '#ffd98a!', 0, 3.75, .86).in(g); B(.52, .95, .06, dk, 0, .6, 1.0).in(g); C(.26, .26, .06, dk, 0, 1.55, 1.0, 14).rx(PI / 2).in(g); C(.2, .2, .05, '#fdf6e3', 0, 5.95, .87, 18).rx(PI / 2).in(g); }),
    C(.62, .68, .42, lt, 0, 8.28, 0, 12), S(.66, cu, 0, 8.72, 0, 2).sc(1, 1.12, 1), ...N(8, i => rod([cos(i / 8 * TAU) * .66, 8.74, sin(i / 8 * TAU) * .66], [0, 9.47, 0], .022, cd)), C(.13, .15, .3, lt, 0, 9.4, 0, 8), S(.15, cu, 0, 9.74, 0, 1), C(.012, .035, .5, gd, 0, 9.85, 0, 5)); };
// UCL: the Portico. Ten columns on a podium, a shallow pediment, a grey ribbed dome behind, wings either side
const portico = () => { const st = '#e6e0d0', sh = '#cfc8b6', dk = '#4b5063', dm = '#8d97a8'; const col = (x) => G(C(.125, .15, 2.55, st, 0, 0, 0, 14), ...N(7, i => B(.018, 2.5, .02, sh, cos(i / 7 * PI) * .13, 0, sin(i / 7 * PI) * .14)), C(.21, .14, .24, st, 0, 2.5, 0, 10), B(.4, .07, .4, st, 0, 2.72, 0), B(.38, .08, .38, st)).at(x, 1.3, .55);
  const wing = q => G(B(5.6, 3.5, 1.4, '#ddd5c2', 0, 0, 0), B(5.7, .16, 1.55, st, 0, 1.25, 0), B(5.7, .22, 1.6, st, 0, 3.45, 0), ...N(6, i => B(.42, 1.0, .05, dk, -2.2 + i * .88, 1.85, .7)), ...N(6, i => B(.42, .62, .05, dk, -2.2 + i * .88, .35, .7)), ...N(14, i => C(.05, .06, .3, st, -2.6 + i * .4, 3.67, .55, 6)), B(5.7, .06, .2, st, 0, 3.97, .55)).at(q * 6.15, 0, -.7);
  return G(B(6.5, 1.3, 2.2, '#d6cfbd', 0, 0, -.2), B(6.6, .1, 2.3, st, 0, 1.24, -.2), ...N(7, i => B(2.1, .17, .28, i % 2 ? st : sh, 0, 0, 2.3 - i * .19).sc(1, (i + 1), 1)), ...[-1, 1].map(q => B(.3, 1.45, 1.5, '#d6cfbd', q * 1.2, 0, 1.5)), B(6.1, 2.8, .2, '#7d7a80', 0, 1.3, -.75), ...N(3, i => B(.6, 1.5, .06, dk, -1.6 + i * 1.6, 1.3, -.62)), ...N(10, i => col(-2.79 + i * .62)), B(6.35, .42, 1.6, st, 0, 4.1, -.05), B(6.55, .1, 1.75, sh, 0, 4.5, -.05), poly([[-3.3, 0], [3.3, 0], [0, .95]], 1.6, st, 0, 4.6, -.05), poly([[-2.75, 0], [2.75, 0], [0, .74]], .05, sh, 0, 4.68, .8), wing(-1), wing(1),
    C(1.28, 1.34, .95, st, 0, 4.6, -2.0, 18), ...N(12, i => B(.1, .7, .1, dk, cos(i / 12 * TAU) * 1.3, 4.75, -2.0 + sin(i / 12 * TAU) * 1.3)), S(1.24, dm, 0, 5.55, -2.0, 2).sc(1, .98, 1), ...N(14, i => { const a = i / 14 * TAU; return G(...N(5, j => { const u = j / 5 * PI / 2, v = (j + 1) / 5 * PI / 2; return rod([cos(a) * cos(u) * 1.25, sin(u) * 1.23, sin(a) * cos(u) * 1.25], [cos(a) * cos(v) * 1.25, sin(v) * 1.23, sin(a) * cos(v) * 1.25], .022, '#727c8e'); })).at(0, 5.55, -2.0); }), C(.24, .28, .42, st, 0, 6.72, -2.0, 10), S(.24, dm, 0, 7.16, -2.0, 1), C(.012, .04, .5, '#d9a92f', 0, 7.36, -2.0, 5)); };
// Durham: the cathedral over Palace Green. Big middle tower, long nave, two pinnacled towers at one end, two spires at the other
const cathedral = () => { const a = '#c9a878', b = '#d8bb8c', d = '#4d3f42', rf = '#8f8a86'; const pin = (x, y, z, h = .5) => G(B(.16, h * .5, .16, b), C(0, .11, h * .7, b, 0, h * .5, 0, 4)).at(x, y, z); const lan = (x, y, z, h, w = .16) => G(B(w, h, .05, d), C(w / 2, w / 2, .05, d, 0, h, 0, 10).rx(PI / 2).at(0, h, .025)).at(x, y, z);
  const tw = (x, w, h, dd, n) => G(B(w, h, dd, a), ...[-1, 1].flatMap(q => [-1, 1].map(k => B(.2, h + .1, .2, b, q * w / 2, 0, k * dd / 2))), ...[.36, .6, .84].map(f => B(w + .14, .09, dd + .14, b, 0, h * f, 0)), ...N(n, i => lan(-w / 2 + (i + .5) * w / n, h * .63, dd / 2 + .02, h * .15, w / n * .42)), ...N(n, i => lan(-w / 2 + (i + .5) * w / n, h * .87, dd / 2 + .02, h * .07, w / n * .36)), ...N(n * 2 + 1, i => B(.13, .2, .13, b, -w / 2 + i * w / (n * 2), h, dd / 2)), ...[-1, 1].flatMap(q => [-1, 1].map(k => pin(q * w / 2, h, k * dd / 2, .8)))).at(x, 0, 0);
  return G(B(12.4, 2.7, 2.0, a, .2, 0, -.2), poly([[-1.05, 0], [1.05, 0], [0, .62]], 12.4, rf, 0, 0, 0).ry(PI / 2).at(.2, 2.7, -.2), B(12.4, 1.35, 1.0, b, .2, 0, 1.2), B(12.5, .1, 1.1, a, .2, 1.35, 1.2), ...N(11, i => lan(-5.4 + i * 1.12, .35, 1.72, .55, .26)), ...N(11, i => lan(-5.4 + i * 1.12, 1.65, .82, .6, .22)), ...N(12, i => B(.16, 2.7, .3, b, -5.95 + i * 1.12, 0, .95)),
    B(2.3, 3.0, 1.8, a, -.1, 0, 1.0), poly([[-1.2, 0], [1.2, 0], [0, .9]], 1.8, b, -.1, 3.0, 1.0), G(...N(4, i => lan(-.54 + i * .36, 1.0, 0, 1.3, .22)), T(.6, .05, b, 0, 2.4, .02, 16, {}, PI)).at(-.1, 0, 1.92), B(.5, 3.7, .5, b, -1.3, 0, 1.75), B(.5, 3.7, .5, b, 1.1, 0, 1.75), pin(-1.3, 3.7, 1.75, .8), pin(1.1, 3.7, 1.75, .8),
    tw(-.1, 2.1, 7.4, 2.0, 2).at(-.1, 0, -.6), tw(0, 1.35, 5.1, 1.3, 2).at(4.7, 0, .4), tw(0, 1.35, 5.1, 1.3, 2).at(6.3, 0, -.5), ...[-5.6, -4.1].map(x => G(B(.62, 3.4, .62, b), C(0, .42, 2.0, '#a88d68', 0, 3.4, 0, 8)).at(x, 0, .5))); };
// the opening shot: a wall of fight posters, on its own set so nobody stands in front of it
const wallOf = (s, a, b, po, brickC = '#8a4a3a') => { const X0 = 60; s.add(PR.floor(9, 6, '#4a4d5c').at(X0, 0, 1), brick(7, 4.6, brickC, X0, 0, -.2)); for (const [dx, y, rz, w] of [[-1.34, 1.72, .05, 1.1], [1.36, 1.8, -.04, 1.1], [-2.6, 1.9, -.03, 1.1], [2.65, 1.7, .03, 1.1], [-.7, 3.45, .03, 1.1], [.72, 3.5, -.03, 1.1]]) s.add(poster(a, b, w, X0 + dx, y, -.1, { ...po, rz })); s.prop('pw', poster(a, b, 1.2, 0, 0, 0, { ...po, glow: 1 })).at(X0, 1.86, -.04); s.cams.post = { eye: [X0 + .3, 1.6, 4.35], look: [X0, 1.42, -.05], fov: 42 }; };
// a pavement crowd that reacts
const mob = (s, L) => L.forEach(([sp, x, z, y, act]) => s.extra(sp, x, z, y, { act: act || 'nod' }));

D8['801'] = {
  mood: 'dusk', title: 'LONDON MOG BATTLE\n*2026*', hook: false, end: { mode: 'board', who: 'harv,lse', arm: ['mogpose', 'facepalm'], x: ['mogsmirk', 'sad'] }, stk: { board: { me: 'harvey' } }, music: 'phonk*1.15', site: { who: 'harv', scr: 'board, unis@uni', x: 'mogsmirk+hold' },
  look: { key: [1.3, .86, .78], sky: [.42, .36, .62], backc: [.5, .4, 1] },
  cast: { lse: ['s1 h:slick/brown t:vest/char/white l:navy f:brown', -.72, .35, 42, { to: 'harv' }], harv: ['s3 h:curtain/black t:puffer/royal l:black f:white hat:phones/white', .72, .35, -42, { to: 'lse', x: 'bored' }], ref: ['s5 h:buzz/black t:stripe/white/black l:black f:black mo:black', 0, -.55, 0, { to: 'cam' }], w: ['s2 h:curly/ginger t:puffer/forest l:navy f:white', -4.4, 3.6, 10, { to: 'cam', arm: 'rest' }] },
  set(s) {
    // Queen's Lawn at sunset: the Queen's Tower at the far end, campus blocks either side, fight posters stuck in the grass
    s.add(PR.floor(60, 60, '#6fa653'), ...N(9, i => B(1.5, .012, 26, i % 2 ? '#79b35b' : '#669b4c', -6 + i * 1.5, 0, -10, 0)), B(26, .02, 1.5, '#d8cfbd', 0, 0, -9.2), B(1.5, .022, 16, '#d8cfbd', 0, 0, -17), s.prop('qt', queensTower()).at(.05, 0, -20.5).sc(.9));
    const blk = (x, z, w, h, c, gl, ry) => G(B(w, h, 2.4, c), ...N(Math.floor(h / .62), j => B(w * .94, .34, 2.46, j % 3 === 1 ? '#ffe2a0!' : gl, 0, .3 + j * .62, 0))).at(x, 0, z).ry(ry); s.add(blk(-7.4, -13, 5.2, 4.3, '#c9c3b6', '#6f8fb4', .5), blk(7.4, -13, 5.2, 3.8, '#8d95ad', '#8fb7e6', -.5), blk(-9.5, -5, 4.6, 3.4, '#b9b0a2', '#7a95b8', 1.25), blk(9.5, -5, 4.6, 3.6, '#a9a2b4', '#7a95b8', -1.25), sign('IMPERIAL', 2.2, .5, { bg: '#0000cd', c: '#ffffff', font: 'InterX', glow: 1 }, 5.6, 3.2, -11.2, -.5), stkLogo(1.5, -5.1, 3.5, -11.2, .5, { bg: '#2f5bff', glow: 1 }));
    s.add(...[[-4.4, -8], [4.5, -8.2], [-6.2, -6.4], [6.4, -6.2], [-3.4, -11.5], [3.5, -11.8]].map(([x, z], i) => PR.tree(x, z, { h: 2.3 + (i % 3) * .35, c: ['#3f8f4a', '#5aa04c', '#37804a'][i % 3] })), PR.bench(-3.2, -4.6, { ry: .3 }), PR.bench(3.3, -4.8, { ry: -.3 }), PR.post(-2.4, -6.4, { h: 2.4 }), PR.post(2.4, -6.4, { h: 2.4 }));
    const po = { ca: '#0000cd', cb: '#e0112b', line: "1PM. QUEEN'S LAWN.", city: 'LONDON' }; for (const [x, z, y, w, rz] of [[-2.15, -2.7, 1.72, .92, .03], [2.2, -2.8, 1.66, .92, -.04], [-3.5, -.9, 1.3, .6, -.03], [3.5, -.9, 1.3, .6, .04]]) s.add(B(.05, y - w * .6, .05, '#5a4632', x, 0, z - .04), poster('IMPERIAL', 'LSE', w, x, y, z, { ...po, rz, ry: -x * .06 }));
    mob(s, [['s2 h:bob/black t:sweater/wine l:char', -2.0, -.7, 40], ['s6 h:crop/black t:puffer/orange l:navy', -2.55, .1, 60], ['s1 h:pony/ginger t:coat/teal l:black'.replace('coat', 'hoodie'), -1.35, -1.35, 25], ['s4 h:afro/black t:tee/yellow l:navy', 2.0, -.7, -40], ['s2 h:side/blond t:sweater/forest l:tan', 2.55, .1, -60], ['s7 h:bun/black t:hoodie/lilac l:char', 1.35, -1.35, -25], ['s3 h:curly/brown t:shirt/sky l:navy', .55, -1.7, 0], ['s5 h:crop/black t:sweater/red l:grey', -.55, -1.7, 0]]);
    s.prop('cof', PR.mug(0, -.06, 0, { h: .16, c: '#f4f1ec', liq: '#3b2417' }), [0, .05, .07, 0, 0, 0]).at(0, -6, 0);
    s.lm = mogKit(s.P.lse); s.hm = mogKit(s.P.harv); s.ring = s.prop('ring', G(T(1.75, .035, '#ffffff!', 0, .03, .1, 40).rx(PI / 2)));
    s.cams.vox = { eye: [-4.15, 1.62, 6.6], look: [-4.4, 1.5, 3.5], fov: 34 }; s.cams.wide = { eye: [0, 1.7, 6.8], look: [0, 1.62, -.4], fov: 42, deep: 45 }; s.cams.est = { eye: [0, 1.15, 8.4], look: [0, 2.35, -.4], fov: 44, deep: 60 }; s.cams.low = { eye: [0, .55, 4.4], look: [0, 1.5, -.2], fov: 44 }; s.cams.post = { eye: [-2.2, 1.55, .85], look: [-2.35, 1.42, -3.05], fov: 42 };
    wallOf(s, 'IMPERIAL', 'LSE', po, '#6d7488');
    return (t, c) => {
      const mg = c.cue('mog'), rise = c.cue('rise'); const k2 = mg < 0 ? 0 : cl((mg - .1) / 1.1); setMog(s.lm, mg < 0 ? 1 : 1 - eo(k2)); sizeOf(s.P.lse, mg < 0 ? 1.03 : lerp(1.03, .5, back(k2))); const r = rise < 0 ? 0 : cl(rise / 2.6); setMog(s.hm, .22 + .78 * eio(r)); sizeOf(s.P.harv, 1 + .1 * eio(r));
    };
  },
  shots: `
1 cam post push | lse:mog+mogpose | #boom
.@LSE's low lse crash | lse:mog+mogpose+slowturn | #mogged:.5
.@Imperial cam est push | lse:mogsmirk+mogpose, harv:bored+hold=cof+hold+look>lse | crowd:gasp ; #gasp
2 mcu ref crash | ref:sus+jab | #whistle
3 cu lse d.8 | lse:mog+chinup | tilt:lse~+4° ; #ding
4 cu lse y25 | lse:mog+jaw | tier:CHADLITE~300 ; #rankup
.@jaw mcu lse y-30 | lse:mog+mew | scan:lse~JAW 9.4~TILT +4°~FRAME 8.8^2.6 ; #type
.@coffee cu lse | lse:mogsmirk+mogpose+slowturn | #swish
5 ms harv push | harv:bored+hold=cof+hold+look>cam | #scratch
.@didn't cu harv crash | harv:bored+look>lse | #tick
.@just mcu harv y20 | harv:flat+sip | pop:JUST GETTING COFFEE~yellow~380~120 ; #pop
6 cu ref | ref:flat+thumbs2 | tier:MTN~300 ; #over
7 wide crash | harv:bored+sip, lse:mogsmirk+mogpose, ref:wow+gasp2 | crowd:gasp ; #whoosh:.5
8 cu lse | lse:mog+slowturn+mogpose | #boom:.6
.@cheekbone xcu lse y35 | lse:mog+jaw | #spark
9 cam vox crash | w:wow+talk | tag:w~A WITNESS ; #shutter
.@left cam vox | w:walk>-7/3.6~1.4+shock | #whoosh
10 low lse | lse:mogsmirk+cross+look>harv | #swish
11 cu harv push | harv:bored+hold+look>lse | #clock
12 xcu lse crash | lse:mogpain | #heart
13 cu harv crash | harv:flat+hold | pop:76 / 80~green~360~260 ; #ding
14 mcu harv | harv:bored+sip | #tick
15 mcu harv y20 | harv:flat+hold | stk:board~760 ; #ding
.@He#2 cu harv y25 | harv:smug+sip | pop:#11~green~380~260 ; #level
.@Hang mcu harv push | harv:mog+hold | !rise ; #riser
.@Has low harv crash | harv:mog+mogpose+slowturn | #boom
16 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low harv crash | harv:mog+mogpose | tier:CHAD~300 ; #rankup ; conf
17 two harv,lse | harv:mogsmirk+hold, lse:mogpain+headhold | !mog ; #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
.@explaining ms lse | lse:nerv+talk | pop:QS: DOESN'T COUNT~yellow~360~120 ; #squeak
18 top lse | lse:cry+fist | #squeak
19 wide crash | harv:mog+mogpose+chinup, ref:wow+headhold, lse:sad+droop | crowd:gasp ; #boom:.6
20 wide | harv:mog+walk>3.6/1.6~2.4+hold, ref:wow+gasp2, lse:sad+look>harv | #whoosh:.4 ; #bell
.@nobody's cu ref crash | ref:flat+shrug | #tick
`,
};

// ---------- UCL vs King's: a man in a glass box
D8['802'] = {
  mood: 'day', title: 'MEWING SINCE\n*1832*', hook: false, end: { mode: 'streak', who: 'jer,u', arm: ['rest', 'bothup'], x: ['mog', 'happy'] }, stk: { streak: { to: 42 } }, music: 'phonk*1.1', site: { who: 'u', scr: 'streak, daily@day', x: 'grin+present' },
  look: { key: [1.15, 1.08, 1.0], sky: [.5, .56, .74] },
  cast: { k: ['s2 h:quiff/blond t:tee/red l:navy f:white', -.95, .5, 40, { to: 'jer' }], u: ['s6 h:curly/black t:hoodie/purple l:char f:white lash', 1.75, .1, -35, { to: 'k' }], jer: ['s1 h:long/white t:suit/brown/cream/cream l:tan f:black'.replace('suit/brown', 'suit/chest'), .8, -.05, -28, { to: 'none', nolook: 1, noblink: 1, base: 'sit', seat: .5, x: 'mog', y: .14 }], ref: ['s2 h:crop/ginger t:stripe/white/black l:black f:black beard:ginger', -.05, -1.05, 0, { to: 'cam' }], w: ['s4 h:crop/black t:puffer/yellow l:navy f:white', -5.2, 3.4, 10, { to: 'cam' }] },
  set(s) {
    // the UCL quad: lawn, paving and the Portico at the far end, posters on sticks
    s.add(PR.floor(46, 40, '#c4bfae'), ...[-1, 1].map(q => B(6.6, .03, 7.5, '#79a85c', q * 5.0, 0, -5.8)), portico().at(0, 0, -12.2), stkLogo(1.7, 0, .8, -9.75, 0, { bg: '#2f5bff', glow: 1 }), PR.tree(-6.2, -7.6, { h: 2.6 }), PR.tree(6.2, -7.8, { h: 2.8 }), PR.post(-2.0, -7.2, { h: 2.2 }), PR.post(2.0, -7.2, { h: 2.2 }));
    const po = { ca: '#5a2a9b', cb: '#c8202f', line: '1PM. THE PORTICO.', city: 'LONDON' }; for (const [x, z, y, w, rz] of [[-2.6, -2.6, 1.6, .85, .03], [2.9, -2.6, 1.5, .85, -.04]]) s.add(B(.06, y - w * .6, .06, '#5a4632', x, 0, z - .05), poster('UCL', "KING'S", w, x, y, z, { ...po, rz, ry: -x * .05 }));
    // the box: oak frame, glass front, a chair, a hat, a stick. It rolls in on wheels
    const oak = '#7a4a2a'; const bx = s.prop('bx', G(B(1.3, .12, 1.1, oak), B(1.3, .1, 1.1, oak, 0, 2.05, 0), B(1.3, 2.1, .06, '#5a3520', 0, 0, -.52), ...[[-.62, -.52], [.62, -.52], [-.62, .52], [.62, .52]].map(p => B(.08, 2.1, .08, oak, p[0], 0, p[1]).sc(.6, 1, .6)), Q(1.2, 1.95, '#d8efff@.1', 0, 1.08, .54), ...[-1, 1].map(q => Q(1.0, 1.95, '#d8efff@.08', q * .62, 1.08, 0).ry(q * PI / 2)), ...[[-.5, -.4], [.5, -.4], [-.5, .4], [.5, .4]].map(p => C(.08, .08, .05, '#23252f', 0, 0, 0, 12).rx(PI / 2).at(p[0], -.02, p[1])), sign('J. BENTHAM', .8, .14, { bg: '#d9a92f', c: '#1b1626', font: 'Serif', d: .02 }, 0, 2.1, .56), PR.chair(0, -.12, { c: '#5a3520', h: .5, y: .12 }))); bx.at(.8, 0, 0).ry(-10 * PI / 180);
    const J = s.P.jer; G(C(.34, .36, .03, '#cbb27a', 0, 0, 0, 18), C(.2, .22, .2, '#cbb27a', 0, .02, 0, 14), C(.223, .223, .05, '#3b2a20', 0, .03, 0, 14)).at(0, .2, -.02).in(J.head); rod([.32, -.62, .42], [.2, .22, .36], .018, '#3b2a20').in(J.torso);
    s.kP = mogKit(s.P.k); s.jP = mogKit(s.P.jer); setMog(s.jP, 1);
    mob(s, [['s6 h:crop/black t:puffer/orange l:navy', -1.55, -1.25, 30], ['s1 h:pony/ginger t:hoodie/teal l:black', -.85, -1.7, 15], ['s4 h:afro/black t:tee/yellow l:navy', 1.0, -1.65, -10], ['s2 h:side/blond t:sweater/forest l:tan', 1.95, -1.3, -30], ['s7 h:bun/black t:hoodie/lilac l:char', 2.6, -.6, -50]]);
    // a cabinet with the head, for 1975
    s.add(PR.floor(8, 6, '#5a4a6a').at(20, 0, 0), PR.wall(8, 4.4, '#7a6a8a', 20, -1.6), sign('1975', 1.2, .4, { bg: '#ffd23f', c: '#1b1626', font: 'Retro' }, 20, 3.1, -1.5), PR.table(1.2, .7, .8, '#7a4a2a', { x: 20, z: -.3 })); const hb = s.prop('hb', G(R(.46, .42, .42, '#a9825a', 0, 0, 0, .02), sign('HEAD', .36, .16, { bg: '#ffffff', c: '#e0383e', font: 'Anton', d: .01 }, 0, .2, .215))); hb.at(20, .8, -.3); const tn = s.prop('tn', G(R(.42, .22, .01, '#a86a3a', 0, -.11, 0, .004), sign('£10', .2, .14, { d: 0, bg: '#a86a3a', c: '#fff' }, 0, 0, .008))); tn.at(20.45, 1.02, -.05).ry(-.2);
    s.extra('s2 h:mop/brown t:turtle/orange l:tan', 19.25, -.2, 40, { act: 'gasp' }); s.extra('s4 h:afro/black t:shirt/lime l:navy', 20.85, -.35, -40, { act: 'dance' });
    s.cams.vox = { eye: [-4.95, 1.62, 6.4], look: [-5.2, 1.5, 3.3], fov: 34 }; s.cams.wide = { eye: [.1, 1.75, 6.5], look: [.15, 1.62, -.4], fov: 43, deep: 45 }; s.cams.est = { eye: [0, 1.2, 8.2], look: [0, 2.2, -.4], fov: 46, deep: 60 }; s.cams.face = { eye: [.35, 1.5, 6.0], look: [-.02, 1.5, .2], fov: 40, deep: 45 }; s.cams.sev = { eye: [20, 1.45, 3.5], look: [20, .85, -.4], fov: 42 };
    wallOf(s, 'UCL', "KING'S", po, '#9a9182');
    const x0 = .8; return (t, c) => { const r = c.cue('roll'), k = r < 0 ? 0 : eio(cl(r / 1.1)); const x = lerp(5.5, x0, k); if (!c.on('roll')) { bx.position.x = 5.5; J.root.position.x = 5.5; } else { bx.position.x = x; J.root.position.x = x; } const m = c.cue('mog'), q = m < 0 ? 0 : cl((m - .1) / 1.0); setMog(s.kP, m < 0 ? 1 : 1 - eo(q)); sizeOf(s.P.k, m < 0 ? 1.08 : lerp(1.08, .62, back(q))); };
  },
  shots: `
1 cam post push | k:mog+mogpose | #boom
.@We're cam est push | k:mogsmirk+mogpose, ref:sus | #whoosh
.@King's cu k crash | k:mog+jaw+slowturn | tier:CHADLITE~300 ; #rankup
2 cu ref crash | ref:sus+chin | #tick
3 cu k y25 | k:mogsmirk+mogpose | #swish
4 cu ref crash | ref:wow+gasp2 | #ding
5 xcu k crash | k:mogpain+look>left | #scratch
6 wide crash | k:sad+droop, ref:shock+gasp2, u:happy | crowd:gasp ; #whoosh:.5
7 cam face crash | k:shock+rest, ref:shock | !roll ; #train:.3
.@1832 cu jer crash | jer:mog | #boom
8 cu u | u:flat+shrug | #tick
9 cam est push | k:sus+cross, ref:sus+chin | crowd:gasp ; #gasp
.@real cu jer crash | jer:mog | pop:REAL PERSON~yellow~360~130 ; #ding
.@student cam face | k:sus+cross | #creak
10 cu ref crash | ref:happy+fist | #bell
11 cu k push | k:mog+jaw | tape:OLLIE~JEREMY~6ft 3/SITTING/HEIGHT~21/278/AGE~ICE BATH/NONE/BATHS ; #type
.@Six xcu k | k:mog+chinup | tilt:k~+5° ; #ding
.@three#2 cu k | k:sad+hug | pop:3 DAYS~red~380~130 ; #count
12 cu jer crash | jer:mog | scan:jer~BODY FAT 0%~SKIN WAX~BLINKS 0^3.4 ; #type
.@He's cu jer y30 push | jer:mog | pop:194 YEAR STREAK~green~360~130 ; #level
13 cu k crash | k:mogpain+pointL>jer | tilt:jer~0° ; #wrong
14 cu u crash | u:flat+cross, k:mogpain+rest | pop:NO PULSE~red~360~150 ; #flatline
15 cu ref crash | ref:focus+sip | #whistle:1.3
.@Two cam face push | k:mog+mogpose, ref:sus+cross | pop:2 MINUTES LATER~yellow~380~130 ; #clock
.@lip xcu k | k:mogpain | #heart
.@Jeremy xcu jer | jer:mog | #wind:.3
16 cam vox crash | w:wow+talk | tag:w~A WITNESS ; #shutter
.@left cam vox | w:walk>-8/3.4~1.4+shock | #whoosh
17 cu k crash | k:cry+gasp | #splat ; #laugh:.4
18 wide crash | k:shock+headhold, u:happy+bothup, ref:wow+pointL>jer | !mog ; #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5 ; crowd:gasp
19 ms k | k:sad+droop | tier:LTN~300 ; #over
.@about top k | k:sad+rest | pop:4ft 6~red~380~160 ; #slidedown
20 cu k | k:cry+facepalm | #wah
21 cam sev crash | - | tag:hb~Jeremy's~real ; #rewind
.@asked ins hb p10 d1.6 | - | pop:£100 PLEASE~yellow~380~130 ; #paper
.@tenner ins tn p10 d2.2 crash | - | #coin ; #badum
22 two u,jer push | u:happy+hips, jer:mog | #tick
`,
};

// ---------- LSE goes to Warwick
const goose = () => { const bd = G(S(.3, '#e9e5dc', 0, .5, 0, 1).sc(.85, .8, 1.3), S(.2, '#8a6f55', 0, .56, -.22, 1).sc(1.1, .7, 1.3), ...[-1, 1].map(q => C(.022, .022, .28, '#f0852b', q * .1, 0, .02, 6)), ...[-1, 1].map(q => R(.13, .025, .18, '#f0852b', q * .1, 0, .08, .01))); const nk = G(C(.065, .1, .62, '#2c2a2e', 0, 0, 0, 9), S(.15, '#2c2a2e', 0, .76, .0, 1), S(.085, '#f4f1ec', 0, .74, .03, 1).sc(1.15, .7, .9), C(.0, .05, .16, '#23212a', 0, 0, 0, 6).rx(PI / 2).at(0, .76, .12), ...[-1, 1].map(q => G(B(.095, .042, .012, '#ffffff'), B(.036, .042, .016, '#2f6fb0', q * .012, 0, .002), B(.115, .026, .018, '#e9e5dc', 0, .04, .002)).at(q * .068, .79, .115).ry(q * .42).rz(q * .3))).at(0, .62, .26); const g = G(bd, nk); g.nk = nk; return g; };
D8['803'] = {
  mood: 'day', title: 'LSE vs WARWICK\n*HE GOT LOST*', hook: false, end: { mode: 'firms', who: 'lse,ref', arm: ['facepalm', 'pointcam'] }, music: 'phonk*1.05', site: { who: 'lse', scr: 'firms', x: 'nerv+present' },
  cast: { lse: ['s1 h:slick/brown t:vest/char/white l:navy f:brown', 20, .5, 0, { to: 'cam' }], war: ['s4 h:quiff/black t:puffer/purple l:navy f:white', -.75, .35, 35, { to: 'ref' }], ref: ['s2 h:crop/ginger t:stripe/white/black l:black f:black beard:ginger', .25, -.7, 0, { to: 'war' }], man: ['s2 h:flat/white t:apron/red/white l:char f:brown g bigbeard:white', 21.2, -.75, -20, { to: 'lse' }], w: ['s6 h:bun/black t:puffer/red l:char f:white lash', -5.0, 3.2, 10, { to: 'cam' }], nan: ['s2 h:curly/white t:sweater/lilac l:grey g pack:pink'.replace(' pack:pink', ''), 40.62, -.1, -35, { to: 'lse', base: 'sit', seat: .5 }] },
  set(s) {
    const po = { ca: '#5b2a86', cb: '#e0112b', line: '1PM. ON OUR CAMPUS.' };
    // Warwick campus: lawn, the lake, pale blocks with long windows, a big outdoor screen, the sign, and geese everywhere
    const blk = (x, z, w, h, c, ry = 0) => G(B(w, h, 2.2, c), ...N(Math.floor(h / .75), k => B(w * .94, .36, 2.26, k % 3 ? '#7fa3c4' : '#a9c8e2!', 0, .32 + k * .75, 0)), B(w + .1, .12, 2.3, '#f4f1ea', 0, h, 0)).at(x, 0, z).ry(ry);
    s.add(PR.floor(46, 40, '#74a852'), B(26, .02, 2.0, '#d2ccbd', 0, 0, .4), Q(24, 5.6, '#5b9fc6', 0, .018, -5.2).rx(-PI / 2), ...N(9, i => Q(1.5, .05, '#a9d3ea', -6 + (i * 37 % 13), .024, -3.4 - (i * 23 % 9) * .4).rx(-PI / 2)), B(24, .06, .3, '#cfc8b8', 0, 0, -8.1), blk(-5.4, -11.5, 5.6, 3.8, '#ece8df', .12), blk(5.6, -11.6, 5.8, 3.1, '#e3ddd0', -.12), blk(.2, -13.2, 4.6, 5.0, '#f2efe8'), ...N(7, i => PR.tree(-7.5 + i * 2.5, -9.2 - (i % 2) * .5, { h: 2.0 + (i % 3) * .4, c: ['#3f8f4a', '#5aa04c'][i % 2] })), sign('WARWICK', 2.6, .62, { bg: '#5b2a86', c: '#ffffff', font: 'InterX', glow: 1 }, .2, 4.2, -12.0), G(B(2.5, 1.5, .14, '#1b1b22'), ...[-1, 1].map(q => B(.1, 1.1, .1, '#3a3f52', q * 1.0, -1.1, 0)), stkLogo(2.1, 0, .75, .09, 0, { bg: '#2f5bff', glow: 1 })).at(3.0, 1.5, -8.7).ry(-.15));
    const flock = [[-2.5, -1.7, .6, .8], [-3.1, -1.2, 2.1, .72], [2.5, -1.8, -.9, .8], [3.2, -1.2, -2.0, .7], [-1.5, -3.4, 1.2, .62], [1.7, -3.9, -1.4, .6]].map(([x, z, ry, k]) => { const g = goose(); g.at(x, 0, z).ry(ry).sc(k); s.add(g); return g; });
    const p1 = s.prop('po', poster('WARWICK', 'LSE', .95, 0, 0, 0, { ...po, glow: 1 })); p1.at(-2.15, 1.65, -1.5).ry(.1); s.add(B(.06, 1.1, .06, '#5a4632', -2.15, 0, -1.56), poster('WARWICK', 'LSE', .75, 2.05, 1.5, -1.5, { ...po, ry: -.12 }), B(.06, 1.1, .06, '#5a4632', 2.05, 0, -1.56));
    // the sign on the way in: the whole problem on one board
    s.add(PR.floor(9, 7, '#74a852').at(60 + 20, 0, 0), B(9, .02, 1.6, '#8a8d96', 80, 0, 1.5), ...N(4, i => PR.tree(76.8 + i * 2.1, -2.6, { h: 2.3 })), G(B(.12, 2.4, .12, '#8a8d96', -1.0, 0, 0), B(.12, 2.4, .12, '#8a8d96', 1.0, 0, 0), R(2.5, 1.35, .1, '#5b2a86', 0, 1.15, .05, .06), sign('UNIVERSITY OF', 1.5, .24, { bg: '#5b2a86', c: '#ffffff', font: 'InterX', d: .02 }, 0, 2.18, .12), sign('WARWICK', 2.2, .46, { bg: '#5b2a86', c: '#ffffff', font: 'InterX', d: .02 }, 0, 1.78, .12), sign('COVENTRY', 1.7, .28, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .02 }, 0, 1.36, .12)).at(80, 0, -.3), goose().at(78.95, 0, .55).ry(.5), goose().at(81.1, 0, .35).ry(-.7).sc(.85)); s.cams.sgn = { eye: [80.3, 1.4, 6.6], look: [80, 1.2, -.2], fov: 42, deep: 30 };
    mob(s, [['s2 h:bob/black t:sweater/wine l:char', 1.3, -.9, -40], ['s6 h:crop/black t:puffer/orange l:navy', -1.3, -1.0, 40], ['s7 h:bun/black t:hoodie/lilac l:char', 1.9, -.3, -60]]);
    // Warwick, the town: a castle and a fudge stall
    s.add(PR.floor(22, 14, '#9ab86a').at(20, 0, 0), B(12, .02, 2.4, '#cbbfa4', 20, 0, .5), ...[-3, -1, 1, 3].map((x, i) => G(C(.75, .8, 3.6 + (i % 2) * .8, '#b8ab92', 0, 0, 0, 10), ...N(6, j => B(.24, .3, .24, '#b8ab92', cos(j / 6 * TAU) * .62, 3.6 + (i % 2) * .8, sin(j / 6 * TAU) * .62))).at(20 + x * 1.15, 0, -5)), B(7, 2.5, .8, '#c8bca2', 20, 0, -5), B(1.0, 1.6, .1, '#4a3a2a', 20, 0, -4.55), PR.flag ? G() : G(), sign('WARWICK CASTLE', 2.4, .36, { bg: '#5a3520', c: '#ffe9a8', font: 'Serif' }, 20, 2.9, -4.5)); s.add(PR.table(1.4, .6, .85, '#c8322b', { x: 21.2, z: -.25 }), sign('FUDGE', 1.3, .36, { bg: '#ffd23f', c: '#8a3a1a', font: 'Retro' }, 21.2, 2.35, -.6), ...[-.62, .62].map(q => rod([21.2 + q, 0, -.6], [21.2 + q, 2.2, -.6], .03, '#8a6a4a')), ...N(10, i => R(.14, .1, .14, ['#8a4a2a', '#c98a4a', '#e8c89a'][i % 3], 20.72 + (i % 5) * .22, .85, -.35 + Math.floor(i / 5) * .2, .02)), stkLogo(.9, 18.2, 2.2, -3.6, 0, { bg: '#2f5bff' }));
    // the bus
    s.add(PR.floor(6, 3.4, '#3a4660').at(40, 0, 0), B(6, .9, .1, '#c8322b', 40, 0, -.85), B(6, .7, .1, '#e8e4da', 40, 1.95, -.85), ...[-1.5, 0, 1.5].map(x => PR.win(40 + x, .95, -.8, 0, { w: 1.35, h: .95, sky: ['#6a7ac0', '#ffb27a'], f: '#23252f', dyn: 1, bars: 0 })), ...[[-.62, '#2f5bff'], [.62, '#2f5bff']].map(([x, c]) => G(R(.6, .12, .5, c, 0, .4, 0, .04), R(.6, .8, .12, c, 0, .45, -.28, .05)).at(40 + x, 0, -.2)), rod([38.4, 1.9, .3], [41.6, 1.9, .3], .025, '#ffd23f'), lab(s, c => c.on('b2') ? 'BUS 2 OF 2' : 'BUS 1 OF 2', 1.6, .24, 40, 2.35, -.76, 0, { bg: '#0c0c10', c: '#ffb400', font: 'Mono' })); s.mark('bus', 39.38, -.1, 25); s.mark('camp', .95, .35, -35); s.mark('town', 20, .5, 0);
    const gs = s.prop('gs', goose()); gs.at(0, -5, 0); s.wM = mogKit(s.P.war); s.lM = mogKit(s.P.lse); s.dark = s.prop('dark', G(B(.001, .001, .001, '#000000')));
    const lf = [-1, 1].map(q => R(.12, .1, .24, '#d9a92f', 0, 0, 0, .02)); s.add(lf);
    s.cams.vox = { eye: [-4.75, 1.62, 6.2], look: [-5.0, 1.5, 3.1], fov: 34 }; s.cams.wide = { eye: [.1, 1.8, 6.4], look: [0, 1.55, -.5], fov: 43, deep: 45 }; s.cams.town = { eye: [20.3, 1.8, 6.0], look: [20.3, 1.55, -1], fov: 44 }; s.cams.bus = { eye: [40, 1.45, 4.3], look: [40, 1.25, -.3], fov: 42 }; s.cams.gh = { eye: [.35, 1.55, 2.9], look: [.05, 1.42, .7], fov: 40 }; s.cams.lake = { eye: [.25, .9, 4.8], look: [0, 1.4, -.6], fov: 45, deep: 30 };
    wallOf(s, 'WARWICK', 'LSE', po, '#8f8a80');
    return (t, c) => { setMog(s.wM, 1); const la = c.cue('late'); setMog(s.lM, la < 0 ? 1 : .25); sizeOf(s.P.lse, la < 0 ? 1.06 : .92); sizeOf(s.P.war, 1.04); lf.forEach((m, i) => { m.visible = la >= 0; m.position.set(1.35 + i * .22, .02, .75 + i * .12); m.rotation.y = i * .7; }); flock.forEach((f, i) => { f.nk.rotation.x = .25 + .35 * sin(t * (.9 + i * .17) + i * 2); f.nk.rotation.y = .4 * sin(t * .6 + i); }); const g = c.cue('goose'); if (g < 0) gs.position.y = -5; else { const k = eio(cl(g / 1.8)); gs.position.set(lerp(-.1, .05, k), .0 + .03 * abs(sin(g * 9)) * (k < 1 ? 1 : 0), lerp(-2.6, .7, k)); gs.scale.setScalar(1.25); gs.nk.rotation.x = -.08 + .05 * sin(t * 3); gs.nk.rotation.y = c.on('look') ? .5 * eio(c.k ? c.k('look', .5) : 0) : 0; } };
  },
  shots: `
1 cam post push | war:mog+mogpose | #boom
.@One wide crash | war:mog+mogpose, ref:happy+pointL>war | crowd:nod ; #bell
2 cam town push | lse:at>town+mog+mogpose, man:smile | #train
.@Warwick low lse crash | lse:mog+slowturn+jaw | #mogged:.4
3 cu lse | lse:sus+scan | #wind:.4
4 cam town | lse:sus+look>up | #creak
.@fudge cu man crash | man:happy+present | pop:FUDGE~yellow~380~180 ; #ding
.@There's#3 cam town y15 | lse:nerv+scan, man:smile+wave | pop:UNIVERSITY: 0~red~380~120 ; #wrong
5 cu man | man:flat+shrug | #tick
6 xcu lse crash | lse:shock | #boom ; #sting
7 cu lse | lse:mog+jaw | #spark
.@walk ms lse | lse:mog+mogpose+slowturn | #swish
.@didn't cu lse y25 crash | lse:sad+facepalm | #wah
8 cam sgn push | - | #ding ; #badum
.@loads cam town y-12 crash | man:laugh+pointcam, lse:sad+droop | #laugh:.4
9 cam bus push | lse:at>bus+mog+sit=.5+jaw, nan:sus | #engine
.@another cam bus y14 crash | lse:bored+rest, nan:flat | !b2 ; #engine ; #horn:.6
.@mogs cu lse y40 crash | lse:mog+jaw+look>left | tilt:lse~+4° ; #squeak
.@lady cu nan y-25 | nan:flat+phone | stk:oa~760 ; #type
.@full cu nan crash | nan:smug+phone | pop:80 / 80~green~380~240 ; #ding
10 cu nan crash | nan:sad+reach | #badum
11 wide crash | war:mog+mogpose+tremble, ref:bored+rest | cnt:1~5~O'CLOCK~2 ; #clock
12 xcu war | war:mogpain | #squeak
13 cu ref crash | ref:flat+cross | #cym
14 cam wide crash | lse:at>camp+sad+droop, war:mogpain+mogpose | !late ; tier:LTN~300 ; #over
.@lifts cu lse | lse:cry+headhold | pop:THE LIFTS FELL OUT~yellow~380~120 ; #thud
.@six#2 top lse | lse:sad+rest | #slidedown
15 xcu war push | war:mogpain | #creak
.@locked cu war crash | war:mogpain+headhold | pop:JAW: LOCKED~red~380~130 ; #clack
16 cu ref | ref:flat+shrug | #tick
17 cam lake crash | war:shock+rest, lse:shock+rest, ref:shock | !goose ; #splash ; #riser
.@Long cam lake push | - | scan:gs~NECK LONG~EYES HUNTER~FEAR 0^3 ; #type
.@No cam gh crash | - | tier:CHAD~260 ; #rankup
18 cam lake crash | war:cry+headhold, lse:cry+surrender, ref:wow+gasp2 | #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5 ; crowd:jump
19 cam vox crash | w:wow+talk | tag:w~A WITNESS ; #shutter
.@left cam vox | w:walk>-8/3.2~1.4+shock | !look ; #whoosh ; #goat
20 two lse,ref | lse:sad+rest, ref:smile+hips | #tick
`,
};

// ---------- Durham vs St Andrews
D8['804'] = {
  mood: 'dusk', title: 'MY FATHER WILL HEAR\n*ABOUT THIS*', hook: false, gap: { 17: 1.0 }, end: { mode: '1v1', who: 'ora,dur', arm: ['bothup', 'facepalm'], x: ['happy', 'sad'] }, stk: { '1v1': { names: ['You', 'Hugo'] } }, music: 'phonk*1.05', site: { who: 'ora', scr: '1v1', x: 'smug+present' },
  look: { key: [1.35, .95, .75] },
  cast: { dur: ['s2 h:side/blond t:kit/purple/white l:shorts/white f:black', -1.0, .4, 38, { to: 'sta' }], sta: ['s4 h:side/ginger t:vest/navy/sky l:tan f:brown scarf:red/white', 1.0, .4, -38, { to: 'dur' }], ref: ['s6 h:buzz/black t:stripe/white/black l:black f:black mo:black', 0, -.75, 0, { to: 'cam' }], w: ['s2 h:slick/brown t:puffer/forest l:tan f:brown', -6.2, 3.4, 10, { to: 'cam' }], fat: ['s2 h:slick/grey t:suit/olive/white/gold l:tan f:brown hat:flat/brown mo:grey wr', 0, 0, 0, { to: 'cam', base: 'sit', seat: 1.12 }], ora: ['s7 h:pony/black t:sweater/teal l:navy f:white lash', 60 + 40, -.35, 0, { to: 'cam' }], kid: ['s2 h:side/blond t:suit/navy/white/red l:shorts/grey f:black', 19.55, .7, 10, { to: 'cam' }] },
  set(s) {
    // Palace Green as a rugby pitch at sunset: white lines, big posts, a marquee, a muddy old 4x4, and Durham Cathedral behind it all
    const po = { ca: '#68246d', cb: '#00539b', line: '1PM. IF CONVENIENT.' };
    s.add(PR.floor(50, 50, '#b9a98a'), B(17, .03, 14.5, '#7fa85a', 0, 0, -4.4), ...N(6, i => B(1.4, .034, 14.5, '#76a052', -7 + i * 2.8, 0, -4.4)), ...[-1.9, -5.6].map(z => B(16, .038, .09, '#f4f1ec', 0, 0, z)), ...[-6.4, 6.4].map(x => B(.09, .038, 14, '#f4f1ec', x, 0, -4.4)), cathedral().at(0, 0, -16.5), ...[[-6.6, -11.5], [6.6, -11.8]].map(([x, z], i) => PR.tree(x, z, { h: 2.4, c: i ? '#5f8f45' : '#4a7f3f' })), stkLogo(1.4, 0, 1.62, -5.62, 0, { bg: '#2f5bff', glow: 1 }));
    s.add(...[-1.5, 1.5].map(x => G(C(.05, .06, 6.2, '#f8f6f0', 0, 0, 0, 10), C(.13, .13, 1.3, '#68246d', 0, 0, 0, 12)).at(x, 0, -5.6)), rod([-1.5, 2.1, -5.6], [1.5, 2.1, -5.6], .05, '#f8f6f0'), G(S(.15, '#f0e3c8', 0, .13, 0, 2).sc(1.35, .85, .85), B(.02, .02, .27, '#68246d', 0, .24, 0)).at(-.15, 0, 1.15).ry(.5));
    s.add(G(B(2.3, 1.3, 1.6, '#f3ead6'), ...N(5, i => B(.23, 1.32, 1.62, '#68246d', -.92 + i * .46, 0, 0)), poly([[-1.35, 0], [1.35, 0], [0, .85]], 1.8, '#f3ead6', 0, 1.3, 0), C(0, .03, .3, '#d9a92f', 0, 2.1, 0, 5)).at(-4.5, 0, -5.9).ry(.35), G(R(1.9, .62, 1.0, '#3f5a3c', 0, .34, 0, .08), R(1.15, .5, .94, '#4a6847', .25, .9, 0, .06), B(1.0, .32, .96, '#8fb0c0', .25, .98, 0), ...[-.6, .6].flatMap(x => [-1, 1].map(q => C(.23, .23, .14, '#1b1b22', x, .24, q * .46, 14).rx(PI / 2))), B(1.92, .1, 1.02, '#6a5236', 0, .32, 0)).at(4.5, 0, -5.4).ry(-.4));
    for (const [x, z, y, w, rz] of [[-2.7, -2.7, 1.55, .85, .03], [2.8, -2.8, 1.5, .85, -.04]]) s.add(B(.06, y - w * .6, .06, '#5a4632', x, 0, z - .05), poster('DURHAM', 'ST ANDREWS', w, x, y, z, { ...po, rz, ry: -x * .05 }));
    // prep school: a castle with washing out, and a very small Hugo with a very big trunk
    const cr = (n, w, y, c) => N(n, i => B(.3, .32, .3, c, -w / 2 + (i + .5) * w / n, y, 0)); s.add(PR.floor(16, 10, '#7fa85a').at(20, 0, 0), B(1.7, .03, 7, '#d8cba8', 20, 0, .6), C(3.6, 4.6, .5, '#6f9a4a', 20, 0, -4.2, 18), G(C(1.7, 1.8, 3.6, '#c9b48e', 0, 0, 0, 8), C(1.85, 1.85, .16, '#d8c7a4', 0, 3.6, 0, 8), ...N(16, i => B(.32, .4, .3, '#d8c7a4', cos(i / 16 * TAU) * 1.7, 3.76, sin(i / 16 * TAU) * 1.7).ry(-i / 16 * TAU + PI / 2)), ...N(3, i => B(.3, .75, .08, i === 1 ? '#ffd98a!' : '#3d3340', -.75 + i * .75, 2.2, 1.68)), B(.75, 1.25, .1, '#4a3524', 0, 0, 1.72)).at(20, .45, -4.0), ...[-2.9, 2.9].map(q => G(B(2.4, 2.1, .8, '#bfa981'), ...cr(4, 2.4, 2.1, '#cdb992'), B(.26, .6, .06, '#3d3340', 0, 1.0, .42)).at(20 + q, .2, -3.5)), sign('PREP SCHOOL', 2.0, .4, { bg: '#1f2f5b', c: '#ffe9a8', font: 'Serif', glow: 1 }, 20, 2.15, -2.05), sign('AGES 4 TO 13', 1.4, .24, { bg: '#ffe9a8', c: '#1f2f5b', font: 'InterX' }, 20, 1.78, -2.05), ...[-1.15, 1.15].map(q => rod([20 + q, 0, -2.1], [20 + q, 2.35, -2.1], .03, '#8a5a34')), stkLogo(1.0, 21.75, 1.3, -1.9, -.2, { bg: '#2f5bff' }));
    s.add(G(R(.95, .52, .5, '#6b3f22', 0, 0, 0, .04), ...[-.3, .3].map(q => B(.07, .54, .52, '#d9a92f', q, 0, 0)), sign('HUGO', .34, .15, { bg: '#f4f1ec', c: '#1b1626', font: 'InterX', d: .01 }, 0, .27, .26), G(S(.11, '#b98a55', 0, .1, 0, 1), S(.085, '#c99a63', 0, .26, .01, 1), ...[-1, 1].map(q => S(.035, '#b98a55', q * .07, .33, 0, 0)), ...[-1, 1].map(q => S(.013, '#1b1626', q * .03, .275, .085, 0))).at(.05, .5, 0)).at(20.35, 0, .55).ry(-.15));
    // the touchline table with the oranges
    s.add(PR.floor(14, 9, '#7fa85a').at(100, 0, 0), B(14, .035, .09, '#f4f1ec', 100, 0, -1.6), B(14, 1.5, .06, '#5f8f45', 100, 0, -3.4), ...N(5, i => PR.tree(96.6 + i * 1.7, -4.2, { h: 2.3 + (i % 2) * .4 })), PR.table(1.5, .6, .82, '#ffffff', { x: 100, z: .25 }), B(1.56, .4, .64, '#f4f1ec', 100, .46, .25), sign('HALF TIME', 1.0, .22, { bg: '#ff8a1f', c: '#ffffff', font: 'InterX', d: .02 }, 100, .66, .585), C(.34, .3, .03, '#ffffff', 99.68, .87, .25, 18), ...N(9, i => G(C(.085, .085, .05, '#ff9a2e', 0, 0, 0, 12), C(.07, .07, .052, '#ffc774', 0, 0, .001, 12)).rx(PI / 2 - .5).at(99.68 + cos(i / 9 * TAU) * .2, .95, .25 + sin(i / 9 * TAU) * .14).ry(i)), ...N(5, i => S(.085, '#ff8a1f', 100.35 + (i % 3) * .16, .92 + (i > 2 ? .13 : 0), .22 + (i % 2) * .08, 1)), stkLogo(1.1, 101.25, 1.75, -2.6, -.15, { bg: '#2f5bff' }));
    const hs = s.prop('hs', PR.horse({ c: '#3a2620', m: '#14100f' })); hs.at(9, 0, 0); G(R(.36, .07, .42, '#6a3f22', 0, 1.08, -.05, .03)).in(hs);
    // the ski tan: a pale band where the goggles were
    const H = s.P.sta.head; H.add(Q(.4, .155, '#ffe9d8', 0, .012, .2027)); for (const q of [-1, 1]) H.add(Q(.3, .1, '#ffe9d8', q * .2325, .012, .02).ry(q * PI / 2));
    s.dM = mogKit(s.P.dur); s.sM = mogKit(s.P.sta); s.fM = mogKit(s.P.fat); setMog(s.dM, .8); setMog(s.sM, .7); setMog(s.fM, 1);
    mob(s, [['s2 h:bob/black t:vest/navy/white l:tan', -3.0, .0, 60], ['s6 h:crop/black t:suit/char/white l:char', -1.15, -1.75, 15], ['s1 h:pony/ginger t:puffer/forest l:tan', 1.15, -1.75, -15], ['s4 h:crop/black t:suit/wine/white l:black', 2.6, -1.0, -40], ['s2 h:side/brown t:vest/forest/white l:navy', -2.0, -1.2, 35], ['s1 h:slick/blond t:vest/wine/white l:tan', 1.95, -1.5, -30]]);
    s.mark('l1', -1.0, .4, 38); s.mark('r1', 1.0, .4, -38); s.mark('sl', -.5, .45, 78); s.mark('sr', .5, .45, -78); s.mark('asd', 1.25, .3, -40); s.mark('dl', -.85, .75, 40);
    s.cams.vox = { eye: [-5.95, 1.62, 6.4], look: [-6.2, 1.5, 3.3], fov: 34 }; s.cams.wide = { eye: [0, 1.75, 6.6], look: [0, 1.68, -.5], fov: 43, deep: 45 }; s.cams.est = { eye: [0, 1.2, 8.2], look: [0, 2.35, -.5], fov: 46, deep: 60 }; s.cams.scr = { eye: [0, 1.25, 3.5], look: [0, 1.32, .4], fov: 40 }; s.cams.fall = { eye: [-1.2, 1.1, 5.3], look: [-1.5, .95, .4], fov: 45, deep: 40 }; s.cams.rid = { eye: [.3, 1.35, 6.8], look: [.2, 1.85, 0], fov: 46, deep: 40 }; s.cams.fcu = { eye: [-.75, 1.75, 3.0], look: [.1, 2.12, .1], fov: 40 }; s.cams.sch = { eye: [20.3, .95, 4.6], look: [20.05, 1.25, -1.2], fov: 46, deep: 30 }; s.cams.ora = { eye: [100.25, 1.5, 3.9], look: [100, 1.28, 0], fov: 42 };
    wallOf(s, 'DURHAM', 'ST ANDREWS', po, '#9c8c72');
    return (t, c) => {
      sizeOf(s.P.kid, .56); const kn = c.cue('knee'), up = c.on('up'); const D = s.P.dur; D.root.rotation.z = kn < 0 || up ? 0 : 1.2 * eio(cl((kn - .15) / .45)); if (kn >= 0 && !up) { D.root.position.x += .35 * eio(cl((kn - .15) / .45)); D.root.position.y += .12 * eio(cl((kn - .15) / .45)); }
      const r = c.cue('ride'), k = r < 0 ? 0 : eo(cl(r / 1.5)); const x = r < 0 ? 9 : lerp(5.5, .12, k), y = k < 1 && r >= 0 ? .07 * abs(sin(r * 10)) : 0; hs.position.set(x, y, .05); hs.rotation.y = -.5; const F = s.P.fat.root; F.position.x = x; F.position.y += y; F.position.z = .05; F.rotation.y = -.5; hs.legs.forEach((l, i) => l.rotation.x = k < 1 && r >= 0 ? .6 * sin(r * 11 + (i % 3) * 1.6) : 0);
      const m = c.cue('mog'), z = m < 0 ? 0 : cl((m - .1) / .9); setMog(s.dM, kn < 0 ? .8 : lerp(.35, 0, eo(z))); sizeOf(D, m < 0 ? 1.03 : lerp(1.03, .62, back(z))); setMog(s.sM, m < 0 ? .7 : 0); sizeOf(s.P.sta, m < 0 ? 1 : lerp(1, .75, back(z)));
    };
  },
  shots: `
1 cam post push | dur:smug+hips | #boom
.@poshest cam est push | dur:smug+hips, sta:smug+cross, ref:sus | #fanfare
2 cu dur crash | dur:happy+offer | #tick
3 cu sta crash | sta:happy+offer | #tick
4 mcu ref crash | ref:angry+jab | #whistle
5 cu dur | dur:smug+chin | #tick
.@four cam sch crash | kid:sad+rest | pop:AGE 4~yellow~380~170 ; #bell
6 cu sta crash | sta:smug+cross | #badum ; #sting:.4
7 cu dur y25 | dur:mog+jaw | #rankup
.@It's cu dur crash | dur:mog+chinup | scan:dur~TIMES BROKEN 4~BY OWN TEAM 2^2.6 ; #crack ; #crack@Twice
8 cu sta crash | sta:mog+slowturn | #spark
.@goggles xcu sta | sta:smug+chinup | pop:NOVEMBER~yellow~380~120@November ; #ding@November
9 cu ref | ref:angry+jab | #tick
10 cu sta y25 | sta:smug+chin | pop:ASK NANNY~yellow~380~140 ; #scratch
11 cu ref crash | ref:focus+sip | #whistle:1.3
.@They wide crash | dur:mog+mogpose, sta:mog+mogpose | #boom ; crowd:nod
.@most xcu dur y25 | dur:mog+chinup | #heart
.@since xcu sta y-25 | sta:mog+chinup | #wind:.4
12 cam fall crash | dur:at>l1+shock+headhold, sta:at>r1+mogsmirk+mogpose | !knee ; #crack ; #thud
.@polo cu dur crash | dur:cry+heart | !up ; #sad:.5
13 wide crash | dur:at>l1+sad+droop, sta:mogsmirk+mogpose, ref:wow+gasp2 | crowd:gasp ; #whoosh:.5
14 cu dur crash | dur:rage+pointup | #thunder:.6 ; #sting
15 cam rid crash | sta:at>asd+shock+rest, dur:at>dl+shock+rest, fat:mog, ref:shock | !ride ; #horse ; #thunder:.4 ; crowd:gasp
.@owns cam fcu push | fat:mog+chinup | #boom
16 cam rid crash | fat:mog+chinup, dur:cry+headhold, sta:shock+headhold | !mog@boy ; #mogged@boy ; bw@boy^1.25 ; mogged:MOGGED BY FATHER~360@boy^1.25
17 cu ref crash | ref:shock+headhold | tier:CHAD~300 ; #rankup
18 cam fcu push | fat:mog+slowturn | scan:fat~JAW 1066~ACRES 900~HUGS 0^3 ; #type
19 cam vox crash | w:wow+talk | tag:w~A WITNESS ; #shutter
.@left cam vox | w:walk>-9/3.2~1.4+shock | #whoosh
20 cu dur y40 crash | dur:sad+rest+look>up | #sad:.6
21 cam fcu | fat:mogsmirk+chinup | #badum
22 cam ora crash | ora:bored+phone | #crowd:.3
.@nine cu ora | ora:flat+phone | stk:1v1~760 ; #ding
.@Nobody cu ora y25 crash | ora:smug+cross | pop:9 WINS~green~380~180 ; #level
`,
};

import { apple, fork, bouncer, bounce, forkTower, grow } from '../core/apple.mjs';
const KEV = 's2 h:curly/ginger t:sweater/royal l:grey f:black'; const pile = (n, x, y, z, w = .5) => N(n, i => { const f = fork(.26, i % 5 ? '#f4f6fa' : '#dfe6f2'); f.position.set(x + (((i * .618) % 1) - .5) * w, y + .01 + Math.floor(i / 14) * .02, z + (((i * .377) % 1) - .5) * w * .6); f.rotation.set(-PI / 2, 0, i * 1.7); return f; });

// ---------- the bouncy apple
D8['811'] = {
  mood: 'day', title: 'F STUDENTS\n*ARE INVENTORS*', end: { mode: 'seq', who: 'kev,lady', arm: ['bothup', 'facepalm'] }, stk: { to: 19 }, music: 'quirky', site: { who: 'kev', scr: 'seq', x: 'wow+present' },
  cast: { kev: [KEV, -.55, -.25, 15, { to: 'man' }], man: ['s4 h:slick/black t:vest/char/white l:navy f:brown g', 2.6, .1, -60, { to: 'kev' }], lady: ['s2 h:bun/grey t:apron/green/white l:grey f:white g hat:chef/white'.replace(' hat:chef/white', ''), 20, -.35, 0, { to: 'cam' }] },
  set(s) {
    s.add(PR.floor(18, 12, '#d9cfb4'), PR.wall(12, 4.6, '#8fd0c4', 0, -3), PR.wall(12, .9, '#f4efe0', 0, -2.93), ...[-3.6, -1.2, 3.4].map(x => PR.win(x, 1.6, -2.92, 0, { w: 1.5, h: 1.5 })), sign('LUNCH', 1.6, .42, { bg: '#e0383e', c: '#fff', font: 'Lilita' }, 1.2, 3.35, -2.9), stkLogo(1.3, -2.3, 3.6, -2.9, 0, { bg: '#2f5bff', glow: 1 }), PR.table(2.6, .95, .78, '#f4f1ea', { x: 0, z: .45, leg: '#8a8d96' }), ...[-2.8, 2.9].map((x, i) => PR.table(1.6, .8, .78, '#f4f1ea', { x, z: -1.5 })));
    const a3 = s.prop('a3', bouncer(3)); a3.at(.25, .78, .5); const a4 = s.prop('a4', bouncer(4, { c: '#7fb83a', h: .28 })); a4.at(.25, -5, .5); const a5 = s.prop('a5', bouncer(5, { h: .33, sp: .28 })); a5.at(.25, -5, .5); const nb = s.prop('nb', sign('', .62, .44, { bg: '#fffbe8' })); nb.at(-.05, -5, .8).rx(-.5);
    const nbT = s.prop('nbt', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#fffbe8'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fc3e8'; for (let i = 1; i < 6; i++) g.fillRect(0, h * i / 6, w, 3); [['3 forks', '5 cm', 'n3'], ['4 forks', '10 cm', 'n4'], ['5 forks', '20 cm', 'n5'], ['6 forks', c.on('n6') ? '40 cm' : '?', 'n5']].forEach(([a, b, q], i) => { if (!c.on(q)) return; block(g, a, w * .05, h * (.04 + i * .24), w * .45, h * .2, { font: 'Hand', c: '#24346b', al: 'left' }); block(g, b, w * .52, h * (.04 + i * .24), w * .42, h * .2, { font: 'Hand', c: i === 3 ? '#e0383e' : '#24346b' }); }); }, 0, 0, 0, 0, { w: 1.5, h: 1.05, stand: 0 })); nbT.at(40, 1.2, -.2);
    // the tower, on its own table
    s.add(PR.floor(9, 7, '#d9cfb4').at(60, 0, 0), PR.wall(9, 4.6, '#f0b85a', 60, -2), sign('CANTEEN', 1.6, .36, { bg: '#e0383e', c: '#fff' }, 61.6, 3.6, -1.9), PR.table(1.5, 1.1, .78, '#f4f1ea', { x: 60, z: -.2 })); const tw = s.prop('tw', forkTower(7, { w: .46, h: .33, r: .09, taper: .9 })); tw.at(60, .78, -.2); s.add(G(...N(5, i => rod([.5 + (i % 2) * .22, 1.74, -.1 + i * .06], [.5 + (i % 2) * .22, 1.95, -.1 + i * .06], .01, '#f4f6fa', 4)), R(.36, .03, .3, '#c98a4a', .62, 1.72, 0, .01), apple(.06, '#7fb83a').at(.66, 1.82, 0)).at(60, 0, -.2));
    [['s6 h:bun/black t:sweater/red l:char', 58.6, .2, 40], ['s4 h:crop/black t:sweater/red l:grey', 61.5, .3, -40], ['s1 h:pony/blond t:sweater/red l:char', 58.2, -.6, 50]].forEach(([q, x, z, y]) => s.extra(q, x, z, y, { act: 'gasp' })); s.mark('tower', 59.2, .5, 30);
    // the kitchen hatch, no forks
    s.add(PR.floor(7, 6, '#cfd4de').at(20, 0, 0), PR.wall(7, 4.4, '#7fb6d8', 20, -1.7), PR.table(1.8, .7, .9, '#c9ccd4', { x: 20, z: .25 }), sign('FORKS: 0', 1.7, .42, { bg: '#1b1626', c: '#ff5a5a', font: 'Mono', glow: 1 }, 20, 2.85, -1.6)); const bw = s.prop('bw', G(C(.2, .12, .13, '#ffffff', 0, 0, 0, 16), C(.18, .18, .01, '#e8842a', 0, .12, 0, 16))); bw.at(20, .9, .4);
    mob(s, [['s6 h:bun/black t:sweater/red l:char', -2.9, -.9, 30], ['s2 h:side/brown t:sweater/red l:grey', 2.6, -1.0, -30]]);
    s.mark('in', 1.25, .05, -45); s.cams.wide = { eye: [.2, 1.7, 5.4], look: [.15, 1.2, -.2], fov: 42 }; s.cams.ap = { eye: [.55, 1.25, 2.3], look: [.22, 1.08, .5], fov: 40 }; s.cams.tw = { eye: [60.3, 1.7, 5.2], look: [60, 1.85, -.3], fov: 44 }; s.cams.nb = { eye: [40, 1.6, 3.85], look: [40, 1.44, -0.2], fov: 44 };
    return (t, c) => { s.now = t; const four = c.on('four'), five = c.on('five'); a3.visible = !four; a4.position.y = -5; a5.position.y = -5; if (!four) bounce(a3, t, .14); else if (!five) { a4.y0 = .78; bounce(a4, t, .3); a4.visible = true; } else { a5.y0 = .78; bounce(a5, t, c.on('top') ? 2.1 : .6, c.on('top') ? .9 : 1.3); } const g = c.cue('build'); grow(tw, g < 0 ? 0 : cl(g / 2.4)); };
  },
  shots: `
1 cam ap push | kev:happy+rest | #boing ; #boing@One ; #boing@bounces
2 wide crash | kev:proud+hips | #tick
.@F cu kev crash | kev:happy+thumbs2 | #ding
3 cu kev push | kev:wow+present | pop:THE BOUNCY APPLE~yellow~380~130 ; #boing
4 cam tw push | kev:at>tower+focus+reach | !build ; #count ; #clack@Nine ; #clack@Sixty
.@It's cam tw d.75 y15 crash | kev:proud+hips | pop:A BALCONY~yellow~380~140 ; #ding
5 cam tw y-15 push | kev:proud+bothup | #cheer:.6 ; conf
6 mcu lady crash | lady:sad+rest | #wind
7 cu lady crash | lady:rage+both | #mogged ; bw^1.5
8 wide crash | kev:at>-.55/-.25/15+happy+rest, man:walk>in~1.6+neutral | #door
.@stares#1 cu man push | man:wow+chin | #heart
9 cu man | man:sus+chin | #tick
10 cu kev crash | kev:proud+cross | #boing
11 cu man push | man:focus+pointcam | #tick
12 cu kev push | kev:think+write | #scrib
13 cam nb | - | !n3 ; #scrib ; !four@Four ; !n4@Four ; #scrib@Four ; !n5@Five#2 ; #scrib@Five#2 ; #ding@Twenty
14 cu man crash | man:evil+pointcam | #sting:.5
15 cu kev push | kev:think+chin | !n6 ; #ding
16 cu man | man:grin+phone | stk:seq~780 ; #ding
.@Kev cu kev crash | kev:focus+typefast | stk:seq~780 ; #type ; #type@nineteen
17 cu kev y25 | kev:happy+typefast | pop:HE'S DOING MATHS~yellow~380~120 ; #shush
18 cam ap crash | - | !five ; !top ; #boing ; #crash
.@hit wide crash | kev:shock+look>up+headhold, man:shock+look>up | #thud ; #boing
19 two kev,man push | kev:happy+hips, man:happy+clap | #tick
`,
};

// ---------- the pitch
D8['812'] = {
  mood: 'nightin', title: 'HE WANTS £50,000\n*FOR AN APPLE*', end: { mode: 'puzzle', who: 'kev,three', arm: ['present', 'chin'] }, stk: { q: '£50,000 buys 10%. What is it all worth?', a: ['£500,000', '£5,000', '£55,000'], ok: 0, at: 1.1 }, music: 'heist*1.1', site: { who: 'kev', scr: 'puzzle', x: 'proud+present' },
  look: { key: [1.25, .98, .7] },
  cast: { kev: [KEV, -.55, 1.0, 180, { to: 'two' }], one: ['s6 h:slick/black t:suit/navy/white/red l:navy f:black', 18.75, -.4, 15, { to: 'kev', base: 'sit', seat: .56, arm: 'cross' }], two: ['s1 h:bob/black t:suit/wine/cream l:wine f:black lash ear:gold', 20, -.6, 0, { to: 'kev', base: 'sit', seat: .56 }], three: ['s2 h:side/grey t:suit/char/white/gold l:char f:brown g', 21.25, -.4, -15, { to: 'kev', base: 'sit', seat: .56, arm: 'chin' }] },
  set(s) {
    // Kev's side: a big brick room with a stand
    s.add(PR.floor(16, 12, '#6b4a34'), PR.wall(14, 6, '#7a4038', 0, -3.2), ...N(9, i => N(5, j => B(.9, .02, .02, '#5a2e28', -5 + i * 1.25 + (j % 2) * .6, .6 + j * 1.0, -3.13))), ...[-3.4, 3.4].map(x => PR.win(x, 1.6, -3.1, 0, { w: 1.7, h: 2.3, night: 1, city: 1 })), PR.table(1.0, .7, .92, '#2a1d15', { x: .35, z: -.2 }), stkLogo(1.5, 0, 4.2, -3.05, 0, { bg: '#2f5bff', glow: 1 }), sign('KEV LTD', 1.6, .5, { bg: '#ffd23f', c: '#1b1626', font: 'Marker' }, 0, 3.1, -3.05)); const a4 = s.prop('a4', bouncer(4, { r: .19, h: .3, sp: .3 })); a4.at(.35, .92, -.15);
    // the investors' side: three armchairs and little tables of cash
    s.add(PR.floor(9, 7, '#6b4a34').at(20, 0, 0), PR.wall(9, 5, '#4a3a5a', 20, -2.2), ...[18.75, 20, 21.25].map((x, i) => G(R(.95, .34, .8, '#8a5a34', 0, .2, 0, .06), R(.95, .8, .2, '#8a5a34', 0, .5, -.4, .06), ...[-1, 1].map(q => R(.17, .34, .8, '#7a4c2a', q * .46, .5, 0, .05))).at(x, 0, i === 1 ? -.62 : -.42).ry([15, 0, -15][i] * PI / 180)), ...[19.35, 20.65].map(x => G(C(.18, .18, .03, '#2a1d15', 0, .55, 0, 14), C(.03, .03, .55, '#2a1d15'), ...N(4, j => R(.2, .05, .11, '#4f9a5a', 0, .58 + j * .05, 0, .01))).at(x, 0, .1)), PR.win(20, 1.9, -2.12, 0, { w: 2.2, h: 1.6, night: 1, city: 1 }));
    const br = s.prop('br', G(apple(.16, '#7a4a26'), ...N(3, i => C(.0, .004, .05, '#1b1626', -.05 + i * .06, .16, 0, 4)))); br.at(40, 1.35, 0); s.add(PR.floor(4, 4, '#5a4a6a').at(40, 0, 0), PR.wall(5, 5, '#5a4a6a', 40, -1.6), PR.table(.8, .6, 1.18, '#e6d8c0', { x: 40, z: 0 }), sign('DAY 4', .9, .3, { bg: '#ffd23f', font: 'Anton' }, 40, 2.15, -.8)); const fl = N(3, i => S(.014, '#1b1626', 0, 0, 0, 0)); s.add(fl);
    s.mark('stand', -.55, .1, 0); s.cams.wide = { eye: [.1, 1.7, 5.4], look: [0, 1.45, -.4], fov: 42 }; s.cams.three = { eye: [20, 1.7, 7.2], look: [20, 1.15, -.4], fov: 42 }; s.cams.ap = { eye: [.75, 1.55, 1.7], look: [.35, 1.32, -.15], fov: 42 }; s.cams.br = { eye: [40.2, 1.55, 1.9], look: [40, 1.45, 0], fov: 42 };
    return (t, c) => { bounce(a4, t, c.on('bo') ? .4 : .05, 1.5); fl.forEach((f, i) => f.position.set(40 + sin(t * 5 + i * 2) * .3, 1.62 + cos(t * 7 + i) * .1, .1 + sin(t * 4 + i) * .2)); };
  },
  shots: `
1 wide push | kev:at>stand+proud+hips | #boing
.@investors cam three crash | one:flat+cross, two:sus, three:sus+chin | #boom
2 cu kev crash | kev:proud+present | pop:£50,000~green~380~200 ; #cash
.@ten ins a4 p10 d1.3 | - | pop:FOR 10%~yellow~380~170 ; #tick
3 cam three push | one:shock, two:wow, three:shock | cnt:0~500000~WHAT IT'S "WORTH"~1.4~£ ; #count
4 cu one crash | one:sus+pointcam | #tick
5 cam ap push | - | !bo ; #boing ; #boing@bounces
6 cu one crash | one:flat+stop | stamp:OUT~red ; #stamp
7 cu two push | two:focus+pointcam | #type
8 cu kev | kev:happy+fingers | pop:APPLE: 30p~green~380~140 ; #coin
.@forks cu kev y25 crash | kev:nerv+scratch | pop:FORKS: "BORROWED"~red~380~120 ; #squeak
9 cu kev push | kev:smug+phone | stk:puzzle~780 ; #ding
10 cu two crash | two:sus+chin | #sting:.5
11 cu kev crash | kev:proud+hips | pop:SOLD: 0~red~380~150 ; #wrong
.@two cu kev y-25 | kev:happy+bothup | cnt:0~2000000~VIEWS~1.2 ; #count
12 cu two push | two:focus+write | list:2,000,000 views~0 sales~1 apple ; #scrib
13 cu three crash | three:evil+rub | #clock
14 cam br crash | - | #wah ; #buzz
.@brown cu kev crash | kev:nerv+shrug | #mogged ; bw^1.5
15 cam br y15 push | - | pop:DEPRECIATION~yellow~400~120 ; #ding
16 cu three push | three:happy+offer | pop:£20~green~380~200 ; #cash
.@forks cam ap y20 | - | arrow:a4~green ; #tick
17 cu kev crash | kev:sad+surrender | #badum
18 cam three y-10 | one:smile+cross, two:smile, three:smile | list:£50,000 = 10%~All of it = £500,000 ; #ding
.@Always cu kev | kev:think+chin | #tick
`,
};

// ---------- A student vs F student: the tower
D8['813'] = {
  mood: 'office', title: 'A STUDENT vs\n*F STUDENT*', end: { mode: 'hire', who: 'ay,kev', arm: ['thumbs', 'cheer'] }, music: 'funk', site: { who: 'ay', scr: 'oa, hire@interview', x: 'happy+present' },
  cast: { int: ['s6 h:bob/black t:suit/teal/white l:teal f:black g lash', 0, -1.25, 0, { to: 'kev' }], ay: ['s4 h:bun/black t:suit/navy/white l:navy f:black g', -1.25, .1, 35, { to: 'int' }], kev: [KEV, 1.1, .1, -35, { to: 'int' }] },
  set(s) {
    s.add(PR.room(11, 7.4, 4.4, { f: '#a58a6a', w1: '#cfdcec', skirt: '#f4f1ec', left: 0, right: 0 }), PR.win(-2.6, 1.3, -3.62, 0, { w: 1.8, h: 1.9, city: 1 }), stkLogo(1.3, 1.9, 3.3, -3.58, 0, { bg: '#2f5bff', glow: 1 }), PR.table(3.0, 1.1, .74, '#ffffff', { x: 0, z: -.35, leg: '#8a8d96' }), PR.plant(3.6, -2.6, { h: 1.3 })); const nt = s.prop('nt', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); block(g, 'TOWER PLAN', w * .06, h * .04, w * .88, h * .13, { font: 'InterX', c: '#24346b' }); g.strokeStyle = '#2f5bff'; g.lineWidth = 7; const tri = (x, y, z) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + z, y); g.lineTo(x + z / 2, y - z * .87); g.closePath(); g.stroke(); }; for (let i = 0; i < 4; i++) tri(w * (.1 + i * .18), h * .82, w * .18); for (let i = 0; i < 3; i++) tri(w * (.19 + i * .18), h * .82 - w * .157, w * .18); block(g, 'v7 FINAL', w * .1, h * .86, w * .7, h * .1, { font: 'Hand', c: '#e0383e' }); }, 0, 0, 0, 0, { w: 1.1, h: .82, stand: 0 })); nt.at(-1.45, 2.05, -2.9);
    const tw = s.prop('tw', forkTower(9, { w: .34, h: .3, r: .075, taper: .93 })); tw.at(.55, .74, -.35); s.add(...pile(26, -.35, .74, -.25, .7), ...N(6, i => apple(.08, ['#d0312d', '#7fb83a'][i % 2]).at(-1.0 + (i % 3) * .17, .82, -.55 + Math.floor(i / 3) * .17)));
    // square against triangle
    s.add(PR.floor(7, 5, '#24346b').at(20, 0, 0), PR.wall(8, 5, '#2f4a9a', 20, -1.5)); const fr = (P, c) => G(...P.map((p, i) => rod(p, P[(i + 1) % P.length], .035, '#f4f6fa', 6)), ...P.map(p => apple(.12, c).at(...p))); const sq = s.prop('sq', fr([[-.45, 0, 0], [.45, 0, 0], [.45, .9, 0], [-.45, .9, 0]], '#d0312d')); sq.at(19.1, 1.0, 0); const tr = s.prop('tr', fr([[-.5, 0, 0], [.5, 0, 0], [0, .87, 0]], '#7fb83a')); tr.at(20.9, 1.0, 0); s.add(B(3.8, .9, .5, '#e8edfb', 20, 0, 0));
    // the outside of the building
    s.add(PR.floor(14, 10, '#7fae5a').at(40, 0, 0), PR.tower(40, -2.4, { h: 4.6, w: 4, d: 2, c: '#c9b89a', seed: 4 }), ...[-3.2, 3.2].map(x => PR.tree(40 + x, -1.4, { h: 2.4 })), stkLogo(1.2, 40, 4.1, -1.3, 0, { bg: '#2f5bff' })); const ot = s.prop('ot', forkTower(12, { w: .3, h: .34, r: .085, taper: .97 })); ot.at(40.5, 1.6, -.6).sc(1.5);
    s.cams.wide = { eye: [0, 1.9, 5.7], look: [0, 1.4, -.7], fov: 42 }; s.cams.tw = { eye: [.9, 1.8, 3.6], look: [.5, 1.85, -.4], fov: 44 }; s.cams.sh = { eye: [20, 1.6, 6.6], look: [20, 1.5, 0], fov: 42 }; s.cams.tb = { eye: [-.35, 1.7, 1.9], look: [-.45, .8, -.4], fov: 46 }; s.cams.out = { eye: [40.1, 1.4, 8.4], look: [40.2, 3.4, -1.2], fov: 46 };
    return (t, c) => { s.now = t; const a = c.cue('b1'), b = c.cue('b2'); grow(tw, b >= 0 ? .42 + .58 * cl(b / 2.2) : a >= 0 ? .42 * cl(.35 + a / 2) : 0); const w = c.cue('wob'); sq.rotation.z = 0; if (w >= 0) { const k = sin(w * 7) * .35 * Math.min(1, w * 2); sq.children.forEach(() => { }); sq.matrixAutoUpdate = true; sq.scale.set(1, 1 - abs(k) * .25, 1); sq.rotation.z = k * .55; } grow(ot, c.on('out') ? cl(c.cue('out') / 1.6) : 0); };
  },
  shots: `
1 wide push | ay:proud+hips, kev:happy+wave, int:flat | #tick
.@table cam tb | - | #paper
.@hundred cam wide y15 crash | ay:focus, kev:wow+rub | tag:ay~A STUDENT ; tag:kev~F STUDENT ; #clack
2 cu int crash | int:flat+pointcam | cnt:120~0~SECONDS~2 ; #whistle
3 cu ay | ay:smile+pointup | #tick
4 cam tw crash | kev:focus+reach2, int:shock | !b1 ; pop:3RD FLOOR~yellow~380~140 ; #clack ; #clack@third
5 cu int push | int:sus+chin | #scratch
6 cu kev crash | kev:think+shrug | #boing
7 cu ay push | ay:smug+cross | #ding
.@triangles cam sh crash | - | !wob ; #creak ; pop:SQUARE: WOBBLES~red~380~110@square^1.1 ; pop:TRIANGLE: CAN'T~green~380~110@can't ; #ding@can't
8 cu ay | ay:proud+phone | stk:hire~780 ; #ding
9 cu int crash | int:happy+pointcam | #tick
10 cu ay | ay:nerv+present | #squeak
.@plan ins nt p4 d1.2 crash | - | pop:VERSION 7~yellow~380~130 ; #mogged ; bw^1.5
11 two kev,ay | kev:happy+hips, ay:smug+cross | #tick
.@And cu ay | ay:sad+look>down | list:He can do it~She can explain it ; #ding
12 cu int push | int:sad+pointup | #sting:.5
13 cu ay crash | ay:focus+look>kev | #heart
.@He cam tw crash | kev:focus+reach2, ay:focus+point>kev | !b2 ; #clack
14 cu ay crash | ay:focus+jab | #tick
15 cu kev crash | kev:happy+typefast | #clack
16 cam tw push | kev:happy+reachup, ay:happy+pointup, int:shock+look>up | #riser
.@window cam out crash | - | !out ; #crash ; #boing
17 cu int crash | int:wow+fingers | pop:2 JOBS~green~380~200 ; #cash
18 two ay,kev push | ay:happy+clap, kev:happy+cheer | #clap ; conf
`,
};

// ---------- the fork ban
D8['814'] = {
  mood: 'day', title: 'THEY BANNED FORKS\n*HE HAD 400*', end: { mode: 'market', who: 'kev,nan', arm: ['headhold', 'hips'] }, stk: { q: 'One plastic fork, in Twixes', b: 1, k: 2 }, music: 'heist', site: { who: 'kev', scr: 'market', x: 'sad+present' },
  cast: { kev: [KEV + ' pack:navy', .35, -.35, 0, { to: 'kid' }], kid: ['s4 h:crop/black t:sweater/royal l:grey f:black b:.86', -.85, .35, 40, { to: 'kev' }], tea: ['s2 h:side/brown t:shirt/mint l:tan f:brown g tie:wine mo:brown', 20, .1, -15, { to: 'cam' }], nan: ['s2 h:curly/white t:sweater/lilac l:grey f:white g', 3.4, .5, -60, { to: 'kev' }] },
  set(s) {
    // the bike sheds
    s.add(PR.floor(22, 14, '#8a8f9c'), brick(12, 3.4, '#a8583e', 0, 0, -3), B(12.2, .12, 1.7, '#4a5a7a', 0, 2.75, -2.3), ...N(5, i => C(.05, .05, 2.75, '#3a4660', -4.6 + i * 2.3, 0, -1.5)), ...N(9, i => T(.3, .025, '#c9ccd4', -4 + i * .95, .3, -2.3, 14)), stkLogo(1.2, -2.4, 2.35, -2.9, 0, { bg: '#2f5bff', glow: 1 }), PR.table(1.3, .6, .8, '#c98a4a', { x: .35, z: .15 })); const pr = s.prop('pr', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#1b2a20'; g.fillRect(0, 0, w, h); block(g, 'FORK', w * .06, h * .06, w * .88, h * .26, { font: 'Marker', c: '#ffffff' }); block(g, c.on('zero') ? '0.1p' : c.on('bike') ? '1 BIKE' : c.on('p2') ? '2 TWIX' : c.on('p1') ? '1 TWIX' : 'FREE', w * .06, h * .38, w * .88, h * .52, { font: 'Marker', c: c.on('zero') ? '#ff6a5a' : '#ffd23f' }); }, 0, 0, 0, 0, { w: .95, h: .62, stand: 0 })); pr.at(1.55, 1.05, .05).ry(-.2); s.add(B(.05, 1.1, .05, '#6b4a30', 1.55, 0, -.02));
    s.add(...pile(34, .35, .81, .15, 1.0)); const bk = s.prop('bk', G(...[-.42, .42].map(x => T(.3, .03, '#23252f', x, .3, 0, 18)), rod([-.42, .3, 0], [-.05, .72, 0], .022, '#e0383e'), rod([-.05, .72, 0], [.3, .74, 0], .022, '#e0383e'), rod([.42, .3, 0], [.28, .9, 0], .022, '#e0383e'), rod([-.05, .72, 0], [-.05, .3, 0], .022, '#e0383e'), rod([-.05, .3, 0], [.3, .74, 0], .022, '#e0383e'), rod([.28, .9, -.2], [.28, .9, .2], .018, '#23252f'), R(.22, .05, .1, '#23252f', -.05, .76, 0, .02))); bk.at(-1.9, -5, .1);
    // the notice, and the staff room
    s.add(PR.floor(7, 6, '#c9b08a').at(20, 0, 0), PR.wall(7, 4.4, '#e8dcc0', 20, -1.7), sign('BUSINESS STUDIES', 2.0, .32, { bg: '#24346b', c: '#fff', font: 'InterX' }, 20, 3.0, -1.6)); const sal = s.prop('sal', G(C(.2, .13, .11, '#ffffff', 0, 0, 0, 14), ...N(7, i => S(.06, ['#4f9a3a', '#7fc45a', '#e0383e'][i % 3], cos(i * 2.4) * .1, .12 + (i % 2) * .03, sin(i * 2.4) * .1, 0))), [0, .1, .1, 0, 0, 0, 1]);
    s.add(PR.floor(5, 5, '#cfd4de').at(40, 0, 0), PR.wall(6, 5, '#7fb6d8', 40, -1.2), G(R(1.7, 1.9, .06, '#ffffff', 0, 0, 0, .02), sign('NO\nFORKS', 1.4, 1.0, { bg: '#e0383e', c: '#fff', font: 'Anton', d: .02 }, 0, 1.25, .05), sign('(because of the apples)', 1.4, .22, { bg: '#ffffff', c: '#1b1626', font: 'Hand', d: .01 }, 0, .4, .05)).at(40, .8, -1.1));
    const bx = s.prop('bx', G(R(.62, .4, .44, '#c89a62', 0, -.2, 0, .02), sign('1,000 FORKS', .52, .14, { bg: '#fff', c: '#1b1626', font: 'InterX', d: .01 }, 0, .06, .225), sign('£1', .24, .16, { bg: '#ffd23f', c: '#e0383e', font: 'Anton', d: .01 }, .16, -.1, .23), ...pile(16, 0, .2, 0, .5)), [0, .1, .16, 0, 0, 0, 1]); bx.at(0, -6, 0);
    const line = [['s6 h:bun/black t:sweater/royal l:grey', -1.7, -.5, 70], ['s1 h:pony/ginger t:sweater/royal l:grey', -2.35, -.4, 70], ['s2 h:side/blond t:sweater/royal l:grey', -3.0, -.5, 70], ['s5 h:afro/black t:sweater/royal l:grey', -3.65, -.4, 70]]; mob(s, line); s.extra('s4 h:crop/black t:sweater/royal l:grey', 1.05, -1.05, -10, { act: 'nod' });
    s.mark('nanin', 1.25, .85, -50); s.cams.wide = { eye: [-.2, 1.8, 6.4], look: [-.1, 1.25, -.4], fov: 42 }; s.cams.nt = { eye: [40, 1.75, 4.6], look: [40, 1.75, -1.1], fov: 44 }; s.cams.fk = { eye: [.5, 1.75, 1.9], look: [.35, .82, .1], fov: 44 }; s.cams.bk = { eye: [-1.7, 1.2, 3.2], look: [-1.8, .75, 0], fov: 42 };
    return (t, c) => { s.now = t; const b = c.cue('bike'); bk.position.y = b < 0 ? -5 : 0; };
  },
  shots: `
1 cam nt push | - | stamp:BANNED~red~1250 ; #stamp ; #alarm:.3
2 wide crash | kev:smug+cross, kid:sus | #sting
.@bag cam fk push | - | cnt:0~400~FORKS~1 ; #clack
3 cu kid crash | kid:sus+pointL>kev | #tick
4 cu kev push | kev:flat+shrug | pop:YESTERDAY: £0~white~380~120 ; #tick
.@Today cu kev crash | kev:smug+rub | !p1 ; pop:1 TWIX~yellow~380~170 ; #cash
5 ins pr p4 d1.3 crash | - | !p2 ; #level
.@Thursday cam bk crash | - | !bike ; pop:1 BIKE~yellow~380~180 ; #cash ; #bell
6 cu kid crash | kid:rage+surrender | #squeak
7 xcu kev | kev:smug+chin | pop:RARE~yellow~380~200 ; #spark
8 cu kev y25 | kev:proud+hips | pop:BUSINESS: F~red~380~130 ; #wrong
.@But cu kev | kev:focus+phone | stk:market~780 ; #ding
.@And ms tea crash | tea:nerv+hold=sal | #sting:.5
9 cu tea push | tea:sad+hold=sal | #badum
10 wide y-12 push | kev:smug+cross, kid:bored | crowd:nod ; #crowd:.5
.@calculator cu kev crash | kev:focus+typefast | #type
11 wide crash | nan:walk>nanin~1.6+happy+both+hold=bx | #door ; #scratch
.@box ins bx p8 d1.4 crash | - | cnt:0~1000~FORKS. £1~1 ; #count
12 cu nan crash | nan:happy+both | #ding
13 xcu kev crash | kev:shock | #mogged ; bw^1.5 ; mogged:MOGGED BY NAN~360^1.5
14 ins pr p4 d1.3 crash | - | !zero ; #slidedown ; #glitch
.@He's wide | kev:cry+headhold, nan:happy+hips, kid:laugh+point>kev | crowd:laugh ; #laugh
.@bike cam bk | - | #bell
15 two kev,nan push | kev:sad+droop, nan:smile+clap | #tick
`,
};

// ---------- the inventor's CV
D8['815'] = {
  mood: 'warm', title: 'HIS CV SAYS\n*"INVENTOR"*', end: { mode: 'cv', who: 'kev,sis', arm: ['fist', 'clap'] }, stk: { from: 4, to: 88, lines: ['14 versions built', 'Every one tested', '8 times better'] }, music: 'house', site: { who: 'sis', scr: 'cv', x: 'happy+present' },
  cast: { kev: [KEV, -.75, .25, 25, { to: 'sis' }], sis: ['s2 h:pony/ginger t:hoodie/lilac l:char f:white g', .75, .25, -25, { to: 'kev' }], rec: ['s6 h:slick/black t:suit/navy/white/sky l:navy f:black', 20.75, -.55, -25, { to: 'kev', base: 'sit', seat: .5 }] },
  set(s) {
    s.add(PR.floor(12, 9, '#b98a5a'), PR.wall(11, 4.6, '#6fa3b8', 0, -2.8), PR.win(-2.9, 1.5, -2.72, 0, { w: 1.6, h: 1.5, night: 1 }), PR.desk(0, -.75, { w: 2.4, d: .8, c: '#8a5a34' }), stkLogo(1.2, 2.7, 3.2, -2.7, 0, { bg: '#2f5bff', glow: 1 }), PR.shelf ? G() : G(), sign('KEV', .8, .4, { bg: '#e0383e', c: '#fff', font: 'Marker' }, -1.0, 3.2, -2.72)); s.add(B(4.8, .07, .4, '#7a4a2a', .4, 2.3, -2.55)); const PB = N(7, i => { const m = bouncer(3 + i % 3, { r: .12, h: .16, sp: .17, c: ['#d0312d', '#7fb83a', '#e8b33a'][i % 3] }); m.at(-1.6 + i * .66, 2.37, -2.5); s.add(m); return m; });
    const cv = s.prop('cv', PR.monitor((g, w, h) => { const c = s.ctl(s.now || 0); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); block(g, 'KEV', w * .06, h * .03, w * .5, h * .12, { font: 'InterX', c: '#1b1626', al: 'left' }); g.fillStyle = '#2f5bff'; g.fillRect(w * .06, h * .165, w * .88, 5); if (c.on('new')) ['Built 14 versions', 'Tested every one', 'Bounce: 5 cm to 40 cm', '8 times better'].forEach((q, i) => block(g, '• ' + q, w * .06, h * (.22 + i * .17), w * .88, h * .13, { font: 'InterB', c: '#1f9d55', al: 'left' })); else block(g, '• Put forks in an apple', w * .06, h * .26, w * .88, h * .15, { font: 'Hand', c: '#1b1626', al: 'left' }); }, 0, 0, 0, 0, { w: 1.15, h: 1.35, stand: 0 })); cv.at(0, .95, -.72);
    const hero = s.prop('hero', bouncer(5, { r: .17, h: .3, sp: .3 })); hero.at(-1.0, .74, -.55);
    s.add(PR.floor(9, 7, '#8f98a8').at(20, 0, 0), PR.wall(9, 4.6, '#c3cde0', 20, -2.2), PR.win(18.6, 1.4, -2.1, 0, { w: 1.9, h: 1.8, city: 1 }), PR.desk(20.2, .1, { w: 2.2, d: .7, c: '#3a4660' }), stkLogo(1.1, 21.2, 3.1, -2.1, 0, { bg: '#2f5bff' }), PR.chair(20.75, -.6, { c: '#23252f', h: .5, ry: -.4 }), PR.chair(19.45, .5, { c: '#23252f', h: .5, ry: .6 })); const h2 = s.prop('h2', bouncer(5, { r: .17, h: .3, sp: .3 })); h2.at(20.15, .74, .1);
    s.mark('iv', 19.4, .45, 50); s.cams.wide = { eye: [0, 1.7, 5.4], look: [0, 1.4, -.5], fov: 42 }; s.cams.cv = { eye: [0, 1.55, 2.35], look: [0, 1.4, -.7], fov: 44 }; s.cams.sh = { eye: [.4, 2.5, 1.2], look: [.4, 2.5, -2.5], fov: 44 }; s.cams.iv = { eye: [20.1, 1.6, 4.6], look: [20.1, 1.2, -.1], fov: 42 };
    return (t, c) => { s.now = t; const hi = c.on('hi'); bounce(hero, t, hi ? .9 : c.on('lo') ? .08 : .04, hi ? 1 : 1.8); bounce(h2, t, .35, 1.3); const f = c.cue('fall'); PB.forEach((m, i) => { m.rotation.z = f < 0 || i > 5 ? 0 : 1.45 * cl((f - i * .1) * 5); }); };
  },
  shots: `
1 wide push | kev:proud+hips, sis:sus | #tick
.@Put cam cv crash | - | #scrib ; #badum
2 cu sis crash | sis:shock+stop2 | #scratch
3 cu kev push | kev:sad+shrug | #wah
4 mcu sis | sis:focus+phone | stk:cvlow~780 ; #type
.@four cu kev crash | kev:sad+headhold | pop:4 / 100~red~380~200 ; #mogged ; bw^1.5
5 cu sis push | sis:sus+chin | #tick
6 cam sh crash | - | cnt:0~14~VERSIONS~1 ; #count
7 cu sis | sis:shock+tilt | #squeak
8 cam sh | - | !fall ; #clack ; #crash
9 cu sis push | sis:focus+write | #scrib
10 ins hero p8 d1.5 crash | - | !lo ; pop:FIRST: 5 cm~white~380~130 ; #boing
.@Last ins hero p4 d2 crash | - | !hi ; pop:LAST: 40 cm~green~380~150 ; #boing ; #spark
11 cam wide y15 push | kev:sus, sis:wow+fingers | list:14 versions~All tested~8× better@fourteen ; #ding
.@eight cu sis crash | sis:wow+bothup | pop:×8~green~380~230 ; #level
12 cu sis y25 push | sis:happy+pointL>kev | #spark
13 cu kev crash | kev:flat+shrug | #boing
14 cam cv push | - | !new ; #type ; #type
.@Back mcu kev | kev:wow+phone | stk:cv~780 ; #level
15 cam iv crash | kev:at>iv+happy, rec:smile+chin | #door
.@apple cu rec | rec:happy+chin | #tick
16 cu kev push | kev:grin+rub | #boing ; #ding
17 cam iv y12 | kev:happy+talk, rec:wow+write | pop:20 MINUTES LATER~white~380~110 ; #tick
`,
};
