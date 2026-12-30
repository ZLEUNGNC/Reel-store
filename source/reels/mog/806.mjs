// 806 Cambridge vs LSE: on the Mathematical Bridge, seen from the river
import { G, B, R, C, S, T, Q, rod, texq, sign, block, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU, rr } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import * as U from '../../core/ui.mjs';
import { mogKit, setMog, sizeOf } from '../../core/mog.mjs';

const WD = '#b98f5e', WD2 = '#a47a4c', HALF = 3.7;
const deckY = x => .95 + .55 * (1 - (x / HALF) ** 2);
// straight timbers only: tangents that make the arch, radial posts, the rail, and a bolt at every joint
const truss = (z, bolts) => {
  const L = [], A = x => .22 + 1.0 * (1 - (x / HALF) ** 2), n = 10, xs = N(n + 1, i => -HALF + i * 2 * HALF / n);
  xs.forEach((x, i) => { const top = deckY(x) + .66; if (i < n) { const b = xs[i + 1]; L.push(rod([x, A(x), z], [b, A(b), z], .065, WD, 6), rod([x, deckY(x) + .66, z], [b, deckY(b) + .66, z], .055, WD, 6), rod([x, deckY(x) + .3, z], [b, deckY(b) + .3, z], .028, WD2, 6)); }
    L.push(rod([x * 1.035, A(x) - .14, z], [x * .985, top + .06, z], .05, WD2, 6)); if (i + 2 <= n && i < n / 2) L.push(rod([x, A(x), z + .04], [xs[i + 2], A(xs[i + 2]) + .42, z + .04], .04, WD, 6)); if (i - 2 >= 0 && i > n / 2) L.push(rod([x, A(x), z + .04], [xs[i - 2], A(xs[i - 2]) + .42, z + .04], .04, WD, 6));
    if (bolts) for (const y of [A(x), deckY(x) + .3, top]) L.push(S(.033, '#3a3d48', x, y, z + .075, 0)); });
  return G(...L);
};
const willow = (x, z, h = 3.4) => { const r = rng(Math.round(x * 13 + z * 7)); return G(C(.13, .22, h * .55, '#6b5138'), S(h * .3, '#8fb04f', 0, h * .78, 0, 1).sc(1.2, .75, 1), ...N(26, i => { const a = r() * TAU, q = h * (.22 + r() * .15), L = h * (.28 + r() * .3); return B(.07, L, .05, i % 2 ? '#9cbc55' : '#83a646', cos(a) * q, h * .8 - L, sin(a) * q * .8); })).at(x, 0, z); };
// Queens': red brick straight out of the water, stone-edged windows, chimneys
const queens = () => { const br = '#b0573f', st = '#eee0c4', gl = '#4b5878'; const L = [B(1.6, 3.6, 13, br, 0, 0, 0), B(1.68, .14, 13.1, st, 0, .55, 0), B(1.68, .14, 13.1, st, 0, 3.6, 0), B(1.4, .8, 13, '#8a4438', -.1, 3.7, 0)]; for (let i = 0; i < 9; i++) { const z = 5.4 - i * 1.35; for (const y of [1.0, 2.35]) L.push(B(.06, .78, .62, st, .81, y - .05, z), B(.06, .68, .5, gl, .83, y, z), B(.07, .68, .04, st, .84, y, z)); if (i % 3 === 1) L.push(B(.4, 1.3, .4, br, -.1, 4.0, z), B(.5, .12, .5, st, -.1, 5.3, z)); } return G(...L); };
const punt = (c = '#9a6b3f') => G(R(.95, .24, 3.3, c, 0, .0, 0, .1), B(.8, .03, 2.9, shade(c, .7), 0, .245, 0), ...[-1, 1].map(q => B(.07, .09, 3.3, shade(c, 1.2), q * .46, .2, 0)), B(.9, .06, .55, shade(c, 1.25), 0, .26, -1.3));
const rugby = () => G(S(.15, '#f0e3c8', 0, 0, 0, 2).sc(1.45, .92, .92), B(.22, .02, .03, '#5a2a2a', 0, .135, 0));

const CVL = ['Three spring weeks', 'Two internships', 'Garamond Bold'];
const ROW = ['Rowing, 2nd VIII', 'Captain of rowing', 'Enjoys rowing', 'Rowing (2024)', 'Charity rowing', 'Indoor rowing', 'Rowing society', 'Fluent in rowing', 'Rowing, socially', 'Skills: rowing', 'Other: rowing'];

export default { '806': {
  mood: 'gold', title: 'CAMBRIDGE vs LSE:\nNO NAILS', hook: 'meme', gap: { 18: 1.6 },
  end: { mode: 'cv', who: 'theo,hugo', arm: ['present', 'facepalm'], x: ['smug', 'sad'] }, stk: { cv: { from: 41, to: 94, lines: CVL } }, music: 'phonk*1.05',
  look: { key: [1.34, 1.05, .76], sky: [.5, .52, .66], ground: [.34, .34, .3] },
  cast: {
    hugo: ['s1 h:quiff/brown t:stripe/sky/navy l:cream f:brown b:1.1 w:1.28', -.78, .08, 34, { to: 'theo', y: deckY(.78) }], theo: ['s4 h:side/black t:suit/char/white/wine l:char f:black g', .78, .08, -34, { to: 'hugo', y: deckY(.78) }], ref: ['s2 h:curly/grey t:stripe/white/black l:black f:black', 0, -.42, 0, { to: 'cam', y: deckY(0) }],
    w: ['s6 h:pony/black t:puffer/pink l:navy f:white lash', 4.8, 1.3, -25, { to: 'cam', y: .42 }] },
  set(s) {
    // the Cam
    s.add(B(44, .1, 60, '#4f7f78', 0, -.1, -16), ...N(34, i => B(.5 + (i % 4) * .3, .004, .03, i % 3 ? '#8fc0b0' : '#e8cf8a', -3.4 + (i * 47 % 68) / 10, .004, 5 - (i * 31 % 170) / 10)));
    // the bridge and its two stone ends
    s.add(...N(25, i => { const x = -HALF + (i + .5) * 2 * HALF / 25; return B(2 * HALF / 25 + .02, .09, 1.25, i % 2 ? WD : WD2, x, deckY(x) - .09, 0).rz(Math.atan(-1.1 * x / HALF ** 2)); }));
    s.add(truss(.66, true)); s.add(truss(-.66, false));
    for (const q of [-1, 1]) s.add(B(1.2, 1.0, 1.9, '#cdbd9c', q * 4.25, 0, 0), B(1.3, .12, 2.0, '#e4d7b8', q * 4.25, 1.0, 0));
    // Queens' on the left, a lawn and brick wall on the right, the Backs behind
    s.add(queens().at(-5.6, 0, -4.2), B(9, .42, 30, '#8aa84e', 9.0, 0, -8), B(.3, .55, 30, '#a8583e', 4.55, 0, -8), B(6, .4, 10, '#8aa84e', -9, 0, -16), willow(-4.3, -13, 4.4), willow(4.9, -8.5, 3.8), willow(7.2, -3.4, 3.2), willow(-5.2, -19, 4.6), willow(5.6, -20, 4.8), B(40, .5, 1, '#7a9a48', 0, 0, -28),
      ...N(9, i => PR.tree(-14 + i * 3.6, -29 - (i % 2) * 2, { h: 3.4 + (i % 3) * .6, c: ['#5f8a3e', '#769a44', '#4f7a3a'][i % 3] })), punt('#8a5a34').at(-1.6, 0, -10).ry(.3), sign('QUEENS’ COLLEGE', 1.7, .3, { bg: '#eee0c4', c: '#5a2a22', font: 'Serif' }, -4.72, 1.85, -1.9, PI / 2));
    // the crowd on the bank and in a punt
    [['s2 h:bob/black t:sweater/wine l:char', 4.9, -.4, -60], ['s6 h:crop/black t:puffer/orange l:navy', 5.5, .3, -55], ['s1 h:side/blond t:sweater/forest l:tan', 4.8, -1.6, -65], ['s4 h:afro/black t:tee/yellow l:navy', 5.8, -1.0, -50], ['s7 h:bun/black t:hoodie/lilac l:char', 5.2, -2.6, -55]].forEach(([sp, x, z, y]) => s.extra(sp, x, z, y, { y: .42, act: 'nod' }));
    // Hugo's ball, Theo's CV
    const ball = s.prop('ball', rugby(), [0, -.02, .1, 0, 0, .3]); ball.at(0, -6, 0); const cvp = s.prop('cvp', PR.paper('cv', { name: 'THEO' }, 0, 0, 0, .34, .47), [0, .16, .06, -.1, 0, 0]); cvp.at(0, -6, 0);
    // the joint with the bolts, for the close look
    s.prop('bolt', G(S(.045, '#2a2d38', 0, 0, 0, 0))).at(-HALF + 3 * .74, deckY(1.48) + .3, .74);
    const rings = N(3, i => { const r = T(.11 + i * .0, .012, '#ffd23f!', 0, -5, 0, 24); s.add(r); return r; });
    // the screens, standing in a punt in front of the bridge
    const boat = s.prop('cvboat', punt()); boat.at(0, 0, 3.6).ry(PI / 2);
    const scr = texq(1.12, 1.98, (g, W, H) => { const c = s.ctl(s.now || 0); U.screen(g, W, H, 'cv', Math.max(0, c.cue('count')), { from: 41, to: 94, lines: CVL }); }, 0, .99, .05, 0, { res: 520, glow: 1, dyn: 1 });
    const scrG = s.prop('scr', G(R(1.24, 2.1, .08, '#1d1f28', 0, -.06, 0, .03), scr)); scrG.at(0, -6, 3.55);
    const sheet = texq(1.12, 1.98, (g, W, H) => { const c = s.ctl(s.now || 0), q = c.cue('rows'); g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'HUGO’S CV', W * .08, H * .025, W * .84, H * .08, { font: 'Serif', c: '#1b1626' }); const n = q < 0 ? 0 : Math.min(11, Math.floor(q / .13) + 1); ROW.forEach((l, i) => { const y = H * (.235 + i * .062); if (i < n) { g.fillStyle = '#ffd23f'; g.fillRect(W * .08, y, W * .84, H * .052); } block(g, l, W * .11, y, W * .78, H * .052, { font: 'Serif', c: '#1b1626', al: 'left' }); }); block(g, `“rowing” × ${n}`, W * .06, H * .115, W * .88, H * .1, { font: 'Anton', c: '#e0383e' }); }, 0, .99, .05, 0, { res: 520, glow: 1, dyn: 1 });
    const shG = s.prop('sheet', G(R(1.2, 2.06, .08, '#7a5236', 0, -.04, 0, .03), sheet)); shG.at(0, -6, 3.55);
    s.hm = mogKit(s.P.hugo); s.tm_ = mogKit(s.P.theo);
    s.mark('h', -.78, .08, 34, deckY(.78)); s.mark('t', .78, .08, -34, deckY(.78));
    s.cams.est = (t, lt, k) => ({ eye: [2.6 - 1.4 * eio(k), .9 + .5 * k, 10.6 - 1.2 * eio(k)], look: [0, 2.3, -1], fov: 44, deep: 70 });
    s.cams.wide = { eye: [.1, 3.3, 7.4], look: [0, 2.45, 0], fov: 41, deep: 45 }; s.cams.lowh = { eye: [.1, 1.7, 4.1], look: [-.72, 2.8, 0], fov: 36, deep: 45 }; s.cams.lowt = { eye: [-.1, 1.7, 4.1], look: [.72, 2.75, 0], fov: 36, deep: 45 };
    s.cams.bank = { eye: [2.2, 1.9, 3.4], look: [5.3, 1.25, -1], fov: 44, deep: 30 }; s.cams.vox = { eye: [3.5, 1.9, 4.6], look: [4.8, 1.75, 1.3], fov: 36, deep: 30 };
    s.cams.deck = { eye: [-6.2, 4.3, 4.4], look: [.1, 2.4, -.1], fov: 40, deep: 45 };
    s.cams.bolts = { eye: [-1.1, 2.0, 3.0], look: [-1.48, 1.74, .66], fov: 30, deep: 6 };
    s.cams.scr = { eye: [.15, 1.55, 7.9], look: [0, 1.15, 3.55], fov: 36, deep: 30 };
    return (t, c) => {
      s.now = t; const sh = c.cue('shrink'), k = sh < 0 ? 0 : eio(cl(sh / 1.6)); setMog(s.hm, 1 - k); sizeOf(s.P.hugo, lerp(1.08, .66, k)); const rs = c.cue('rise'), r = rs < 0 ? 0 : eio(cl(rs / .8)); setMog(s.tm_, .15 + .85 * r); sizeOf(s.P.theo, .96 + .14 * r);
      const bo = c.on('nobolt') ? -1 : c.cue('bolts'); rings.forEach((m, i) => { m.visible = bo >= 0; const u = bo < 0 ? 0 : (bo * .9 + i / 3) % 1; m.position.set(-HALF + 3 * .74, deckY(1.48) + .3, .76); const v = .5 + u * 1.6; m.scale.set(v, v, 1); if (i) m.visible = bo >= 0 && u < .8; });
      const site = c.on('site'), hu = c.on('rows'); boat.visible = site; scrG.position.y = site && !hu ? .42 : -6; shG.position.y = hu ? .42 : -6; scrG.visible = site && !hu; shG.visible = hu;
    };
  },
  shots: `
1 cam est | hugo:mog+mogpose, theo:bored+rest+look>cam | #boom
.@LSE cam deck push | hugo:mog+jab+look>theo, theo:sus | #swish
.@Mathematical cam wide pull | hugo:mogsmirk+mogpose, theo:neutral+rest | #whoosh
2 cu hugo y20 push | hugo:mog+chinup | #rankup
.@Rowing mcu hugo y-18 | hugo:mogsmirk+row | #oar
.@Rugby mcu hugo y22 | hugo:mog+hold=ball+hold | #thud
.@jaw xcu hugo | hugo:mog+jaw+drop | tilt:hugo~+6° ; #ding ; pop:DRAWBRIDGE~yellow~1000~120@drawbridge
3 cam lowh push | hugo:mog+present+look>theo | #tick
.@nails cu hugo y-20 | hugo:mogsmirk+chinup | pop:NO NAILS~white~360~150 ; #clack
.@maths cam lowh d.8 | hugo:mog+mogpose+slowturn | pop:PURE MATHS~gold~360~140 ; #level
4 cam bank crash | - | crowd:gasp+jump ; #gasp
5 mcu ref crash | ref:sus+jab+look>theo | #whistle
6 cu theo | theo:flat+rest+look>ref | #tick
7 cu ref y25 crash | ref:sus+shrug | pop:SIXTH FORM?~yellow~360~130@sixth ; #scratch
8 cam bank y10 crash | theo:sad+rest | crowd:gasp+jump ; #gasp
9 cu theo push | theo:smug+rest | #swish
.@Three mcu theo y22 | theo:smug+count | list:3 spring weeks~2 internships ; #pop ; #pop@Two
.@CV mcu theo y-10 | theo:proud+hold=cvp+show | pop:GARAMOND BOLD~white~330~120@Garamond ; #paper
10 cu ref | ref:flat+thumbs2, theo:drop | tier:MTN~300 ; #over
11 cam lowh push | hugo:mog+mogpose+slowturn, theo:bored+rest | #riser
.@light xcu hugo y26 | hugo:mog+jaw | #spark
12 cu theo y-16 push | theo:flat+pointup+look>hugo | #tick
.@built cam lowt | theo:flat+present | pop:BUILT: 1749~white~330~150 ; #stamp
.@Newton cu theo y20 | theo:smug+pointup | pop:NEWTON DIED: 1727~yellow~330~120 ; #stamp
13 wide crash | hugo:shock+rest+look>theo, theo:flat+cross, ref:wow+gasp2 | #sting:.5
.@Newton cam lowh d.9 | hugo:worry+rest | cnt:0~22~YEARS DEAD~1.2 ; #count
.@bridge cam bolts push | hugo:worry+look>down | !bolts ; pop:BOLTS~red~420~220@bolts ; #clack ; #clack@bolts
14 xcu hugo crash | hugo:mogpain+gasp | #heart
15 two hugo,theo | hugo:mogpain+droop+look>down, theo:smug+cross | !nobolt ; #creak
.@shrinking cam wide d.82 push | hugo:sad+droop+look>up | !shrink ; #slidedown
.@six ms hugo y16 long | hugo:sad+rest+look>up | pop:6ft 2 AT LUNCH~yellow~360~110 ; #wah
16 cam vox crash | w:wow+talk | tag:w~A WITNESS ; #shutter
.@left cam vox pull | w:walk>8.4/-.4/90/.42~1.6+shock | #whoosh
17 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's cam lowt crash | theo:mog+mogpose+level | !rise ; tier:CHAD~300 ; #rankup ; conf
17@end two hugo,theo static | theo:mogsmirk+mogpose+look>cam, hugo:mogpain+headhold+look>theo | #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
18 cam deck pull long | theo:smug+walk>.2/.1/0/1.5~1.4, hugo:sad+droop+look>down | #bell
19 cam scr d1.2 push | theo:smug+at>t, hugo:sad+at>h | !site ; #ding
.@checks cam scr d1.14 static | - | !count ; #count
.@ninety cam scr d1.08 static | - | pop:THEO~green~300~130 ; #level
.@Hugo's cam scr d1.14 static | - | !rows ; #type ; #type@rowing
.@eleven cam scr d1.08 static | - | #wrong
`,
} };
