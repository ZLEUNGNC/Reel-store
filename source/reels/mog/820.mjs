// 820 MIT vs Imperial: the wind tunnel. Inside the test section looking downstream: fan behind the camera, the open end ahead with the Queen's Tower beyond it
import { B, R, C, S, T, Q, D, G, bake, rod, poly, texq, sign, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU, rr, block } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs';
import { mogKit, setMog } from '../../core/mog.mjs';

const WALL = '#b9c6d6', RIB = '#44536e', LOW = '#8d9bb0';
// the octagonal tunnel, from z = +10 (the fan) to z = -11 (the open end). A window in the left wall looks into the gallery
const WZ0 = -4.0, WZ1 = -1.4;
const tunnel = () => { const L = []; const box = (w, h, d, c, x, y, z, rz = 0) => G(B(w, h, d, c, 0, -h / 2, 0, { cast: false })).at(x, y, z).rz(rz);
  const g = G(B(6.6, .1, 21, '#6d7890', 0, -.1, -.5), B(3.0, .012, 21, '#7b879e', 0, 0, -.5));
  const seg = (z0, z1) => { const d = z1 - z0, z = (z0 + z1) / 2; box(.2, 2.6, d, WALL, 3.1, 1.9, z).in(g); box(.2, 2.6, d, WALL, -3.1, 1.9, z).in(g); };
  // right wall whole; left wall in two pieces with the window between them
  box(.2, 2.6, 21, WALL, 3.1, 1.9, -.5).in(g); box(.2, 2.6, WZ0 + 11, WALL, -3.1, 1.9, (WZ0 - 11) / 2).in(g); box(.2, 2.6, 10 - WZ1, WALL, -3.1, 1.9, (10 + WZ1) / 2).in(g);
  box(.2, .45, WZ1 - WZ0, WALL, -3.1, .82, (WZ0 + WZ1) / 2).in(g); box(.2, .45, WZ1 - WZ0, WALL, -3.1, 2.98, (WZ0 + WZ1) / 2).in(g);
  for (const q of [-1, 1]) { box(.2, 1.15, 21, LOW, q * 2.72, .34, -.5, q * PI / 4).in(g); box(.2, 1.3, 21, WALL, q * 2.66, 3.62, -.5, -q * PI / 4).in(g); }
  box(4.6, .2, 21, '#cbd6e4', 0, 4.1, -.5).in(g);
  for (const z of [-10.8, -8.4, -6.0, -.2, 2.2, 4.6, 7.0]) { for (const q of [-1, 1]) { B(.09, 2.6, .2, RIB, q * 2.96, .6, z, { cast: false }).in(g); box(.09, 1.25, .2, RIB, q * 2.55, 3.55, z, -q * PI / 4).in(g); box(.09, 1.1, .2, RIB, q * 2.6, .4, z, q * PI / 4).in(g); } B(4.3, .08, .2, RIB, 0, 3.94, z, { cast: false }).in(g); B(1.5, .05, .34, '#f4f8ff!', 0, 3.93, z - .9, { cast: false }).in(g); }
  // the window frame, and the yellow ring of the turntable
  for (const z of [WZ0, (WZ0 + WZ1) / 2, WZ1]) B(.26, 1.75, .09, '#20283a', -3.08, 1.03, z).in(g);
  for (const y of [1.03, 2.72]) B(.26, .09, WZ1 - WZ0 + .09, '#20283a', -3.08, y, (WZ0 + WZ1) / 2).in(g);
  D(1.9, '#ffc93c', 0, .016, 0, 40).rx(-PI / 2).in(g); D(1.78, '#596479', 0, .022, 0, 40).rx(-PI / 2).in(g);
  return g; };
// the Queen's Tower, seen out of the open end
const tower = () => { const st = '#e9dfca', cu = '#5fae96'; return G(B(1.3, 5.2, 1.3, st), ...[1.6, 3.2, 4.6].map(y => B(1.5, .12, 1.5, '#f6efdf', 0, y, 0)), ...[-.3, 0, .3].map(x => B(.13, .8, .04, '#4a4152', x, 3.5, .66)), ...[-.3, 0, .3].map(x => B(.13, .8, .04, '#4a4152', x, 1.9, .66)), ...[-1, 1].flatMap(a => [-1, 1].map(b => G(C(.15, .17, .9, st, 0, 0, 0, 8), S(.17, cu, 0, .95, 0, 1)).at(a * .66, 5.1, b * .66))), C(.55, .6, .5, st, 0, 5.2, 0, 10), S(.62, cu, 0, 5.85, 0, 2).sc(1, 1.15, 1), C(.1, .12, .35, st, 0, 6.5, 0, 8), S(.13, cu, 0, 6.95, 0, 1), C(.012, .03, .5, '#e0b040', 0, 7.0, 0, 5)); };
// a single-seater with no badges on it
const racer = () => { const a = '#e8502a', d = '#1d2233'; const wheel = (x, z) => G(C(.3, .3, .3, '#17171d', 0, -.15, 0, 16).rz(PI / 2), C(.14, .14, .32, '#c9ccd4', 0, -.16, 0, 10).rz(PI / 2)).at(x, .3, z);
  return G(R(.62, .26, 2.0, a, 0, .2, 0, .08), poly([[-.24, 0], [.24, 0], [.07, .8], [-.07, .8]], .16, a, 0, 0, 0).rx(PI / 2).at(0, .34, .95), B(1.45, .05, .28, d, 0, .16, 1.75), ...[-.72, .72].map(x => B(.05, .2, .34, a, x, .12, 1.75)), R(.3, .28, .9, a, 0, .42, -.45, .08), S(.14, '#f4f1ec', 0, .6, .05, 2), T(.2, .025, d, 0, .68, .12, 14, {}, PI), B(1.2, .06, .34, d, 0, .82, -1.1), B(1.2, .06, .24, a, 0, .98, -1.18), ...[-.6, .6].map(x => B(.05, .55, .42, d, x, .5, -1.12)), ...[-.58, .58].map(x => R(.34, .2, .9, d, x, .16, -.15, .06)), wheel(-.82, .95), wheel(.82, .95), wheel(-.82, -.8), wheel(.82, -.8), rod([0, 0, -.2], [0, .22, -.2], .07, '#c9ccd4')); };
const rail = () => { const y = '#ffc93c'; return G(rod([-.5, .98, 0], [.5, .98, 0], .045, y), ...[-.48, .48].map(x => rod([x, 0, 0], [x, .98, 0], .04, y)), ...[-.48, .48].map(x => C(.11, .13, .05, '#20283a', x, 0, 0, 10))); };
const gauge = () => G(R(.9, .9, .1, '#20283a', 0, -.45, 0, .1), D(.37, '#f4f1ea', 0, 0, .056, 24), ...N(9, i => { const a = PI * 1.25 - i / 8 * PI * 1.5; return rod([cos(a) * .27, sin(a) * .27, .062], [cos(a) * .34, sin(a) * .34, .062], .01, i > 6 ? '#d8343c' : '#20283a', 4); }));

export default { '820': {
  mood: 'day', title: 'HIS JAW GENERATES\n*LIFT*', hook: false, apron: false, gap: { 16: 3.6, 22: 1.8 }, music: 'epic*1.05',
  end: { mode: 'oa', who: 'ife,dash', arm: ['thumbs', 'call'], x: ['smug', 'sad'] },
  look: { key: [1.12, 1.08, 1.02], sky: [.62, .68, .84], ground: [.44, .42, .48], bgt: [.34, .58, .94], bgb: [.82, .91, 1] },
  cast: {
    dash: ['s1 h:slick/blond t:tee/wine l:char f:white txt:MIT', -.7, .25, 14, { to: 'cam' }],
    ife: ['s5 h:buzz/black t:hoodie/navy l:grey f:white txt:IMPERIAL', .8, -.1, -8, { to: 'cam', arm: 'offer' }],
    ref: ['s3 h:side/brown t:stripe/white/black l:black f:black mo:black', .1, -1.7, 0, { to: 'cam' }],
    w: ['s2 h:curly/ginger t:puffer/forest l:navy f:white', 80, .4, 0, { to: 'cam' }],
    slp: ['s1 h:slick/blond t:tee/wine l:char f:white', -40, 1.0, 0, { to: 'cam', x: 'closed' }],
  },
  set(s) {
    const r = rng(8200);
    // ---- the test section
    s.add(tunnel());
    // beyond the open end: sky, roofs and the Queen's Tower
    s.add(B(24, .1, 14, '#8fb46a', 0, -.12, -18), tower().at(1.0, -.6, -22).sc(.8), ...[[-5.5, 1.6], [-3.6, 2.4], [-1.9, 1.3], [3.3, 2.0], [5.2, 1.5]].map(([x, h], i) => G(B(1.5, h, .6, ['#b25a41', '#c9b79a', '#d8cfbf'][i % 3], 0, 0, 0), ...N(3, j => B(.24, .34, .03, '#4c6077', -.45 + j * .45, h - .6, .31)), B(1.6, .12, .7, '#6d5348', 0, h, 0)).at(x, -.1, -19)));
    s.add(sign('TEST SECTION · IMPERIAL', 2.5, .26, { bg: '#10233f', c: '#ffffff', font: 'InterX' }, 0, 3.6, -5.9));
    // the gallery behind the window: a small room with its own floor, and people in it
    s.add(B(1.9, .1, WZ1 - WZ0 + 1.4, '#59627a', -4.1, .5, (WZ0 + WZ1) / 2), B(.1, 3.2, WZ1 - WZ0 + 1.4, '#e2c9a0', -5.0, .3, (WZ0 + WZ1) / 2), Q(.05, 1.6, '#bfe4ff@.35', -3.02, 1.9, -3.35, PI / 2));
    [['s2 h:bob/black t:sweater/wine l:char g', -3.75, -3.55], ['s6 h:crop/black t:sweater/yellow l:navy', -3.6, -2.7], ['s4 h:afro/black t:hoodie/teal l:black g', -3.75, -1.85], ['s1 h:bun/ginger t:hoodie/lilac l:char', -4.45, -3.1], ['s7 h:long/black t:tee/orange l:navy', -4.45, -2.25]].forEach(([sp, x, z]) => s.extra(sp, x, z, 90, { y: .6, act: 'nod' }));
    // gauge on the right wall, its needle follows the fan
    const gz = gauge(); s.add(G(gz).at(2.93, 2.2, -1.9).ry(-PI / 2)); const needle = G(rod([0, 0, 0], [0, .3, 0], .018, '#d8343c'), S(.04, '#20283a', 0, 0, 0, 1)); needle.at(0, 0, .085).in(gz);
    // the rail she holds, and the sign next to it (facing away down the tunnel: we only read it at the end)
    s.add(s.prop('rl', rail()).at(.82, 0, .34));
    const back_ = G(rod([0, 0, 0], [0, 1.15, 0], .035, '#c9ccd4'), C(.16, .18, .05, '#20283a', 0, 0, 0, 10), B(.92, .66, .05, '#ffc93c', 0, 1.15, 0), B(.82, .56, .012, '#5d6782', 0, 1.2, .03), B(.34, .06, .012, '#c9ccd4', 0, 1.62, .04), B(.5, .04, .012, '#c9ccd4', 0, 1.46, .04), texq(.82, .56, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = '#d8343c'; g.fillRect(0, 0, W, H * .24); block(g, 'WARNING', W * .1, H * .02, W * .8, H * .2, { font: 'InterX', c: '#ffffff' }); block(g, 'CHINS DOWN', W * .04, H * .34, W * .92, H * .48, { font: 'Anton', c: '#14121b' }); }, 0, 1.48, -.032, PI, { res: 560 }));
    back_.at(1.62, 0, -.55).ry(-.12); s.add(back_); s.marks.sgn = { x: 1.62, y: 0, z: -.55, yaw: 0 };
    // the racing car on the turntable, only while it is being talked about
    const car = s.prop('car', racer()); car.at(0, .05, -.6).ry(.62); car.visible = false;
    // smoke lines in the air, the blades behind the camera, and wind hair on Dash
    const lines = N(80, i => { const m = B(.026, .026, 1, i % 3 ? '#ffffff' : '#6fd0ff!', 0, 0, 0, { cast: false }); let x, y; do { x = (r() - .5) * 5.2; y = .2 + r() * 3.5; } while (abs(x) < 1.5 && y < 2.3 && i % 4); s.add(m); m.visible = false; return { m, x, y, z: r() * 15, k: .8 + r() * .5 }; });
    const blades = G(...N(9, i => G(poly([[-.09, .25], [.09, .25], [.34, 1.95], [-.2, 2.0]], .05, i % 2 ? '#2f3b57' : '#3d4b6c')).rz(i / 9 * TAU)), C(.34, .34, .3, '#ffc93c', 0, -.15, 0, 16).rx(PI / 2), S(.22, '#d8343c', 0, 0, -.2, 1));
    s.add(blades.at(0, 2.05, 9.6), T(2.12, .14, '#20283a', 0, 2.05, 9.6, 36), D(2.3, '#8d9bb0', 0, 2.05, 9.95, 32).ry(PI));
    const flow = N(14, i => { const q = i / 13 * 2 - 1, x = q * .25, y = .3 - q * q * .2, k = [x * .7 + (r() - .5) * .08, .1 + (r() - .5) * .08, -.34], e = [x * 1.5 + (r() - .5) * .12, .1 + (r() - .5) * .14, -.72];
      const st = G(rod([0, 0, 0], k, .05, i % 3 ? '#e9c45a' : '#f2d477', 5), rod(k, e, .03, '#e9c45a', 5)); st.at(x, y, -.05 - (i % 2) * .08).in(s.P.dash.head); st.visible = false; return st; });
    // tufts on Femi's rail stream out too
    const tufts = [-.42, -.14, .14, .42].map(x => { const t = G(rod([0, 0, 0], [0, 0, -.34], .009, '#e8502a', 4)); t.at(.82 + x, .98, .34); s.add(t); return t; });
    // ---- the hall outside, for the first look at the thing itself
    const HX = -80;
    s.add(B(30, .1, 20, '#9aa3b4', HX, -.1, 0), B(30, 9, .3, '#b06a4e', HX, 0, -4), ...N(7, i => B(1.5, 2.6, .05, '#bfe4ff!', HX - 9 + i * 3, 4.6, -3.82)), ...N(6, i => B(.18, 9, .2, '#3d4b6c', HX - 7.5 + i * 3, 0, -3.7)));
    const tube = G(C(1.55, 1.55, 5.2, '#4f8fd0', 0, -2.6, 0, 8).rz(PI / 2).at(2.6, 0, 0), ...[-2.5, -1.2, 1.2, 2.5].map(x => C(1.66, 1.66, .16, '#20283a', 0, -.08, 0, 8).rz(PI / 2).at(x + .08, 0, 0)), C(2.25, 1.56, 1.3, '#3a6fa8', 0, -.65, 0, 8).rz(PI / 2).at(-3.25, 0, 0), C(1.9, 1.9, .06, '#14121b', 0, -.03, 0, 8).rz(PI / 2).at(-3.87, 0, 0), B(1.5, .95, .05, '#bfe4ff!', .2, -.35, 1.6), B(1.64, 1.09, .04, '#20283a', .2, -.42, 1.57));
    s.add(tube.at(HX, 2.3, -.6), ...[-2.2, 0, 2.2].map(x => G(B(.22, .9, 1.6, '#c9ccd4'), B(.6, .08, 1.9, '#20283a')).at(HX + x, 0, -.6)), sign('IMPERIAL · WIND TUNNEL', 3.3, .42, { bg: '#10233f', c: '#ffffff', font: 'InterX' }, HX, 4.35, -.4));
    s.extra('s4 h:short/black t:vest/yellow/white l:char f:black'.replace('short', 'crop'), HX + 2.3, 1.7, -35, { act: 'idle' }); s.extra('s2 h:bun/brown t:sweater/green l:navy g', HX - 2.0, 1.9, 30, { act: 'idle' });
    s.cams.hall = { eye: [HX - 10.5, 2.6, 9.0], look: [HX - .8, 2.35, -.6], fov: 48, deep: 45 };
    // ---- the neck brace, at night, pointing north
    s.add(B(7, .1, 7, '#2a2f55', -40, -.1, 0), Q(9, 6, '#333b6e', -40, 2.4, -2.3), B(1.9, .45, 2.7, '#5a4632', -40, 0, -.1), B(1.76, .2, 2.56, '#e8ecf8', -40, .45, -.1), B(1.9, 1.25, .16, '#5a4632', -40, 0, -1.5), R(.9, .2, .5, '#ffffff', -40, .64, -1.05, .09), D(.34, '#fdf6d8!', -41.6, 2.9, -2.25, 24), ...N(14, i => S(.018, '#ffffff!', -42.3 + r() * 4.6, 2.2 + r() * 1.8, -2.25, 0)), sign('N ↑', .9, .46, { bg: '#d8343c', c: '#ffffff', font: 'Anton' }, -39.9, 2.0, -2.24));
    const duvet = R(1.8, .34, 1.45, '#3f6fd8', -40, .6, .52, .14); s.add(duvet);
    C(.15, .17, .15, '#f4f1ec', 0, -.04, 0, 14).in(s.P.slp.neck); C(.172, .172, .03, '#8d97a8', 0, .025, 0, 14).in(s.P.slp.neck);
    s.cams.bed = { eye: [-39.2, 3.0, 3.0], look: [-40, 1.15, -.9], fov: 42, deep: 25 };
    // ---- Slough
    const SX = 40;
    s.add(B(30, .1, 24, '#8fa070', SX, -.12, -4), B(30, .02, 4.2, '#5a5e6a', SX, -.01, -3.4), ...N(9, i => B(1.0, .012, .12, '#f4f1ec', SX - 12 + i * 3, .012, -3.4)), C(1.3, 1.3, .2, '#c9ccd4', SX + 3.4, 0, -3.4, 24), C(1.05, 1.05, .24, '#7da04c', SX + 3.4, 0, -3.4, 24), Q(60, 26, '#c3c9d4', SX, 6, -16),
      ...N(5, i => G(B(2.3, 2.2 + (i % 3) * .7, .6, ['#a9896c', '#8d95ad', '#b9a58a'][i % 3], 0, 0, 0), ...N(12, j => B(.34, .36, .03, '#4c6077', -.75 + (j % 4) * .5, .5 + Math.floor(j / 4) * .62, .31))).at(SX - 6 + i * 3, 0, -8.5)),
      G(rod([-.7, 0, 0], [-.7, 1.9, 0], .05, '#20283a'), rod([.7, 0, 0], [.7, 1.9, 0], .05, '#20283a'), sign('Welcome to\nSLOUGH', 2.0, .9, { bg: '#1f4a34', c: '#ffffff', font: 'InterX' }, 0, 2.2, .04)).at(SX - .05, 0, -1.6), PR.tree(SX - 3.4, -2.0, { h: 2.6, c: '#8f8a3a' }), PR.post(SX - 1.9, -1.4, { h: 2.6 }));
    s.mark('slo', SX - .2, .5, 0); s.cams.slo = { eye: [SX + .1, 1.55, 4.5], look: [SX - .1, 1.68, -.3], fov: 44, deep: 40 };
    s.prop('mob', G(B(.09, .18, .03, '#15161d', 0, -.04, 0), B(.076, .155, .005, '#8fd0ff!', 0, -.028, .018))).at(0, -6, 0);
    // ---- Hyde Park, across the road: the Serpentine and the Albert Memorial, and a very small man in the sky
    const PX = 80;
    s.add(B(40, .1, 40, '#72a852', PX, -.1, -8), B(12, .02, 4.5, '#5b98c4', PX + 4, .0, -7), ...N(12, i => B(.8, .01, .04, '#bfe4f4', PX + r() * 10 - 1, .022, -5.2 - r() * 3.6)), B(2.2, .02, 12, '#d8cfbd', PX - .2, 0, 0), ...[[-7, -8, 3.2], [-4.8, -13, 3.8], [7.5, -12, 3.4], [-9, -3, 2.8], [8.5, -4, 3.0], [3, -16, 3.6]].map(([x, z, h], i) => PR.tree(PX + x, z, { h, c: ['#3f8f4a', '#5aa04c', '#c4862c'][i % 3] })), PR.bench(PX + 2.4, -1.5, { ry: -.4 }));
    const gold = '#d9a92f', stone = '#e6dcc6';
    s.add(G(...N(3, i => B(3.2 - i * .5, .2, 3.2 - i * .5, stone, 0, i * .2, 0)), ...[-1, 1].flatMap(a => [-1, 1].map(b => G(C(.11, .11, 2.0, '#8a4a3a', 0, 0, 0, 8), B(.3, .14, .3, stone, 0, 2.0, 0)).at(a * .7, .6, b * .7))), B(1.8, .3, 1.8, stone, 0, 2.74, 0), ...[0, 1, 2, 3].map(i => G(poly([[-.85, 0], [.85, 0], [0, .8]], .1, gold, 0, 0, .85)).ry(i * PI / 2).at(0, 3.04, 0)), B(.9, .6, .9, stone, 0, 3.04, 0), C(0, .5, 2.2, gold, 0, 3.6, 0, 4).ry(PI / 4), S(.14, gold, 0, 5.85, 0, 1), C(.02, .02, .45, gold, 0, 5.9, 0, 5), B(.24, .04, .04, gold, 0, 6.16, 0), S(.36, gold, 0, 1.25, 0, 1).sc(.8, 1.3, .8)).at(PX - 4.2, 0, -8.5));
    s.cams.vox = { eye: [PX + .5, 1.7, 5.0], look: [PX - .25, 1.95, -.5], fov: 44, deep: 50 };
    // the dot: a tiny flying person with a red ring round him
    const dot = G(S(.13, '#e3b98e', 0, .25, 0, 1), B(.2, .32, .12, '#7e2434', 0, -.14, 0), B(.07, .3, .08, '#2b2f3c', -.07, -.42, 0), B(.07, .3, .08, '#2b2f3c', .07, -.42, 0)).at(PX + .2, 9.2, -16); const ring = T(.85, .07, '#ff3b3b!', PX + .2, 9.2, -16, 32); s.add(dot, ring);
    s.cams.dot = { eye: [PX + .3, 1.4, 6], look: [PX + .1, 7.6, -16], fov: 34, deep: 60 };
    // ---- cameras in the tunnel
    s.cams.open = { eye: [.1, 1.5, 7.0], look: [0, 1.75, -1], fov: 45, deep: 50 };
    s.cams.car = { eye: [1.2, 1.9, 5.2], look: [0, .75, -.7], fov: 40, deep: 50 };
    s.cams.gal = { eye: [2.5, 1.75, -2.7], look: [-3.6, 1.8, -2.7], fov: 45, deep: 25 };
    s.cams.rail = { eye: [-.3, 1.7, 3.6], look: [1.15, 1.2, 0], fov: 38, deep: 30 };
    s.cams.fan = { eye: [.0, 1.7, 2.3], look: [0, 2.05, 9.6], fov: 58, deep: 40 };
    s.cams.wind = { eye: [1.6, 1.6, 6.0], look: [0, 1.6, -.6], fov: 46, deep: 50 };
    s.cams.ko = { eye: [.15, 1.3, 6.6], look: [-.1, 1.85, -1.5], fov: 46, deep: 60 };
    s.cams.alone = { eye: [-.3, 2.1, 5.6], look: [.75, 1.25, -.2], fov: 40, deep: 50 };
    s.cams.sgn = { eye: [1.3, 1.6, -4.0], look: [1.64, 1.38, -.55], fov: 40, deep: 40 };
    s.dm = mogKit(s.P.dash); s.fm = mogKit(s.P.ife);
    return (t, c) => {
      // the fan: off, on, faster, faster again
      const on = c.cue('fan'), lv = on < 0 || c.on('calm') ? 0 : 1 + c.n('faster'); const spin = lv ? eio(cl(on / 1.2)) : 0;
      blades.rz(t * (lv ? 3 + 4 * lv * spin : 0)); needle.rz(2.35 - spin * [0, 1.4, 2.7, 3.9][lv] + (lv ? .06 * sin(t * 23) : 0));
      lines.forEach(q => { q.m.visible = lv > 0; if (!lv) return; const z = 6.5 - ((q.z + t * (5 + 4 * lv) * q.k) % 16); q.m.position.set(q.x, q.y + .03 * sin(t * 9 + q.z), z); q.m.scale.z = (.3 + .25 * lv) * spin; });
      const blown = c.cue('fan') >= 0; flow.forEach((st, i) => { st.visible = blown; if (!blown) return; const q = lv ? (.6 + .2 * lv) * spin : .8; st.scale.set(.6 + .4 * cl(q), .6 + .4 * cl(q), q); st.rotation.set(.1 * sin(t * 21 + i), .1 * sin(t * 17 + i * 2), 0); });
      tufts.forEach((u, i) => { u.rotation.set(lv ? .08 * sin(t * 19 + i) : -1.35, lv ? .15 * sin(t * 13 + i * 2) : 0, 0); });
      // the car, alone on the turntable
      const cr = c.on('car') && !c.on('nocar'); car.visible = cr; if (c.n('car') && cr) car.position.z = -.6;
      for (const n of ['dash', 'ife', 'ref']) s.P[n].root.visible = !cr; if (c.on('solo') && !c.on('unsolo')) s.P.ref.root.visible = false;
      const rl = s.p.rl; if (rl) rl.visible = !cr;
      back_.visible = !cr;
      // the referee gets out of the way before the fan starts
      if (on >= 0 && !c.on('calm')) s.P.ref.root.position.set(-4.0, .6, -2.2);
      // the neck brace
      const S_ = s.P.slp.root; S_.rotation.order = 'YXZ'; S_.rotation.set(-PI / 2, 0, 0); S_.position.set(-40, .86, .85);
      // chin first, off the floor, and away out of the far end
      const rise = c.cue('rise'), sh = c.cue('shoot');
      if (rise >= 0 && !c.on('land')) {
        const u = eio(cl(rise / 1.7)), v = sh < 0 ? 0 : cl((sh - .35) / 1.3), w = v * v; const D_ = s.P.dash.root; D_.rotation.order = 'YXZ';
        D_.position.set(lerp(-.7, .2, w), 1.25 * u + .05 * sin(t * 11) * u + 2.3 * w, lerp(.25, -15, w)); D_.rotation.set(-.3 * u - .5 * w, .24 * (1 - w), .06 * sin(t * 7) * u);
      }
      setMog(s.dm, 1); setMog(s.fm, c.on('hmog') ? eio(c.k('hmog', .7)) : 0);
    };
  },
  hud(g, t, c) {
    const s = c.show, e = s.u[0].e + .1;
    if (t < s.wt(1, "We're") - .05) { const k = back(t / .3); g.save(); g.translate(540, 330); g.scale(Math.max(.01, k), Math.max(.01, k)); g.fillStyle = 'rgba(14,26,52,.92)'; rr(g, -480, -200, 960, 400, 26); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 8; for (let i = 0; i < 4; i++) { const y = -150 + i * 100; g.beginPath(); g.moveTo(-470, y); g.bezierCurveTo(-440, y - 26, -420, y + 26, -385, y); g.stroke(); } block(g, 'HIS JAW GENERATES', -370, -178, 810, 110, { font: 'Anton', c: '#ffffff' }); block(g, 'LIFT', -370, -70, 810, 170, { font: 'Anton', c: '#ffd23f' }); block(g, 'MIT vs IMPERIAL · LONDON 2026', -440, 118, 880, 58, { font: 'InterX', c: '#ffffff' }); g.restore(); }
    // how hard the fan is blowing
    const on = c.cue('fan'), rise = c.cue('rise');
    if (on >= 0 && !c.on('calm') && !c.on('nowind')) { const n = c.n('faster'), v = [40, 90, 150][n] * eo(cl((n ? c.cue('faster') : on) / .8)) + (n ? [40, 90][n - 1] * (1 - eo(cl(c.cue('faster') / .8))) : 0); g.save(); rr(g, 290, 130, 500, 116, 30); g.fillStyle = 'rgba(14,26,52,.9)'; g.fill(); block(g, 'WIND', 320, 158, 170, 60, { font: 'InterX', c: '#ffffff' }); block(g, `${Math.round(v + (v > 5 ? sin(t * 31) : 0))} MPH`, 500, 145, 260, 86, { font: 'Anton', c: n > 1 ? '#ff6a5a' : '#ffd23f' }); g.restore(); }
    // the wing and the jaw
    const a = c.cue('wing'); if (a >= 0 && !c.on('unwing')) { const k = back(a / .3); g.save(); g.translate(540, 500); g.scale(Math.max(.01, k), Math.max(.01, k)); rr(g, -470, -240, 940, 450, 32); g.fillStyle = 'rgba(14,26,52,.92)'; g.fill();
      g.beginPath(); g.moveTo(-380, 40); g.bezierCurveTo(-370, -150, -40, -140, 380, 40); g.lineTo(-380, 40); g.fillStyle = '#e3b98e'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.stroke();
      block(g, 'WING = JAW', -430, -225, 860, 74, { font: 'Anton', c: '#ffd23f' }); block(g, 'CURVED ON TOP', -200, -22, 400, 46, { font: 'InterX', c: '#14121b' });
      if (c.on('flat')) { g.strokeStyle = '#ffd23f'; g.lineWidth = 14; g.beginPath(); g.moveTo(-380, 52); g.lineTo(380, 52); g.stroke(); block(g, 'FLAT UNDERNEATH', -300, 72, 600, 56, { font: 'InterX', c: '#ffffff' }); }
      if (c.on('lift')) { g.fillStyle = '#4be08a'; for (const x of [-250, 250]) { const b = 14 * abs(sin(t * 6 + x)); g.save(); g.translate(x, -70 - b); g.beginPath(); g.moveTo(0, -80); g.lineTo(46, -28); g.lineTo(18, -28); g.lineTo(18, 30); g.lineTo(-18, 30); g.lineTo(-18, -28); g.lineTo(-46, -28); g.closePath(); g.fill(); g.restore(); } block(g, 'LIFT', -90, -130, 180, 80, { font: 'Anton', c: '#4be08a' }); }
      g.restore(); }
  },
  shots: `
1 cam open push long | dash:mog+mogpose, ife:worry+offer | #boom
.@We're cam hall push long | - | #whoosh ; #ding@Imperial.
.@Formula cam car d1.2 push long | - | !car ; pop:F1 TEAMS HAVE USED IT~yellow~340~110@used ; #swish
2 cu ref crash | ref:sus+jab | !nocar ; #whistle
3 cu dash push long | dash:mog+chinup | tilt:dash~+9° ; #ding
.@It's xcu dash y35 static | dash:mog+jaw | pop:SWEPT BACK~white~330~130@swept ; #swish@swept
4 low dash push long | dash:mogsmirk+mogpose+slowturn | tag:dash~DASH~MIT ; tier:CHADLITE~300@Chadlite. ; #rankup@Chadlite.
.@He mcu dash y-30 long | dash:mog+mew | scan:dash~JAW: HOME MADE^2.2 ; #type
.@He#2 cam bed push long | - | pop:NECK BRACE~white~300~130@neck ; #ding@neck ; pop:FACING NORTH~yellow~450~130@north. ; #ding@north.
5 cam gal crash | - | crowd:jump
6 cu ife push long | ife:worry+offer | tag:ife~FEMI~IMPERIAL ; #tick
.@He's#2 cam rail push long | ife:worry+offer | pop:HOLDING THE RAIL~yellow~330~120@rail. ; #squeak@rail.
7 cu ref | ref:flat+thumbs2 | tier:MTN~300 ; #over
8 cu dash | dash:sus+look>ife+cross | #tick
9 cu ife push long | ife:flat+point+look>sgn | #click
.@sign cam rail d1.1 long | ife:flat+offer | #ding
10 low dash push long | dash:mogsmirk+cross+look>cam | #swish
11 cam fan static long | - | !fan ; #riser ; #wind
.@His cu dash y62 long | dash:mog+mogpose | #wind:.6
.@It cu dash long push | dash:mogsmirk+mogpose+slowturn | pop:INCREDIBLE~gold~420~130 ; #spark
.@light xcu dash y30 long push | dash:mog+jaw | #spark@cheekbone.
.@So cam wind crash long | dash:mog+mogpose, ife:scared+offer | #whoosh ; #wind
12 low dash crash | dash:mog+pointup | !faster ; #riser
13 cu ife | ife:worry+offer | #tick
14 xcu dash crash | dash:mog+chinup | !faster ; #wind ; #boom:.6
15 cu dash y68 long push | dash:mogsmirk+mogpose | !wing@wing's ; !nowind@wing's ; #paper@wing's ; !flat@flat ; #click@flat ; !lift@jaw. ; #boom@jaw.
15@end cam ko static long | dash:mogsmirk+mogpose, ife:scared+offer | !unwing ; !rise ; #riser ; #wind
.@end+1.8 cam ko static long | dash:mogsmirk+mogpose, ife:shock+offer | !shoot ; !nowind ; #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5 ; #whoosh
16 cam gal crash | ref:shock+headhold | crowd:jump ; !calm
17 cam vox crash long | w:wow+talk | tag:w~A WITNESS ; #shutter
.@felt cam vox d.75 y-12 long | w:shock+present | #heart
.@Hyde cam vox d1.15 push long | w:wow+talk | pop:HYDE PARK~white~330~130 ; #wind
.@to cam vox d.9 y10 long | w:sad+talk1 | #tick
.@left cam vox long | w:sad+walk>77.6/.6~2.6+droop | #slidedown
18 cam dot push long | - | pop:6ft 1 THIS MORNING~white~300~90 ; #tick ; pop:NOW: A DOT~yellow~430~140@dot. ; #ding@dot.
19 cam alone push long | ife:flat+offer | !solo ; pop:LAST ONE STANDING~white~330~110 ; #bell
.@High cu ref crash | ref:shock+gasp | !unsolo ; tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low ife push long | ife:smug+hips | !hmog ; tier:CHAD~300 ; #rankup ; conf
20 cam slo crash long | dash:at>slo+sad+call+hold=mob | !land ; #msg ; pop:20 MILES AWAY~white~330~120@Slough. ; #wrong@Slough.
21 cu ife push long | ife:flat+call+hold=mob | #tick
21@end cam sgn push long | ife:flat+rest+look>cam | #ding ; #boom:.6
22 cu ife push long | ife:smug+shrug | #tick
.@They cam sgn d.85 static long | ife:smug+present | #church@was.
23 say ife F long | ife:happy+present | stk:firms~780~own ; #ding
.@shows say ife F long | ife:happy+present | stk:oa~780~own ; #swish
`,
} };
