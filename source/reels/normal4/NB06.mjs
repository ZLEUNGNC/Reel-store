// NB06: HRT cap at the darts. Ally Pally: the rose window, the stage, the board, fancy dress; a banana who can check out 121.
import { PR, G, B, R, C, S, T, D as Disc, sign, texq, block, tube, rod, mob, randSpec, N, sin, cos, abs, PI, TAU, cl, lerp, eo, back, rng } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const BX = .75, BY = 2.02, BZ = -3.05, BR = .6;                 // the dartboard
const TX = 6.4, TZ = -.8, SW = 1.7, SH = 2.1, SY = .62;          // the hall's big screen
const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const hit = (n, f) => { const a = ORDER.indexOf(n) / 20 * TAU; return [BX + (process.env.VARY === 'mirror' ? -1 : 1) * sin(a) * f * BR, BY + cos(a) * f * BR]; };

const D = {};
D.NB06 = {
  mood: 'stage', look: { key: [1.45, 1.3, 1.1], sky: [.40, .36, .52], bgt: [.07, .05, .14], bgb: [.20, .12, .22], vig: .45 },
  title: 'HRT CAP\nAT THE *DARTS*', music: 'funk*.8', word: 'CLIMB', wordfor: 'for an invite',
  end: { mode: 'climb', who: 'd,b', arm: ['thumbs', 'cheer'], x: ['nerv', 'happy'] }, stk: { per: .8 },
  cast: {
    d: ['s2 h:buzz/brown t:tee/navy l:slate f:white hat:cap/white firm:HUDSON_RIVER_TRADING', -.52, .35, 14, { to: 'b' }],
    b: ['s4 h:buzz/dark t:sweater/yellow l:yellow f:brown w:1.12', .62, .15, -18, { to: 'd' }],
    pl: ['s1 h:bald t:tee/red l:black f:black w:1.35 beard:ginger', -.55, -2.75, 82, { y: .75, nolook: 1, arm: 'rest' }],
  },
  set(s) {
    // the hall floor: dark red carpet with a gold grid
    s.add(PR.floor(22, 16, '#4a1f2e'), ...N(15, i => B(.025, .004, 16, '#7a4a35', -7 + i, 0, 0, { cast: false })), ...N(17, i => B(22, .004, .025, '#7a4a35', 0, 0, -8 + i, { cast: false })));
    // the brick wall of the Great Hall, tall arches and the rose window
    s.add(PR.wall(20, 8, '#5a2c34', 0, -5.2));
    for (const x of [-5.2, -3.2, 3.2, 5.2]) s.add(B(1.1, 3.0, .08, '#e3c58a', x, .8, -5.12), B(.86, 2.8, .06, '#2b3f7a', x, .9, -5.07), T(.55, .09, '#e3c58a', x, 3.8, -5.1, 18, {}, PI), Disc(.46, '#2b3f7a', x, 3.8, -5.06), B(.05, 3.3, .02, '#e3c58a', x, .9, -5.03));
    const RY = 4.55;
    s.add(Disc(1.45, '#2b3f7a', 0, RY, -5.08), T(1.45, .11, '#e3c58a', 0, RY, -5.04, 32), T(.55, .07, '#e3c58a', 0, RY, -5.02, 20), Disc(.2, '#f2c14e', 0, RY, -5.0),
      ...N(16, i => { const a = i / 16 * TAU; return rod([cos(a) * .55, RY + sin(a) * .55, -5.0], [cos(a) * 1.45, RY + sin(a) * 1.45, -5.0], .03, '#e3c58a'); }),
      ...N(16, i => { const a = (i + .5) / 16 * TAU; return Disc(.14, ['#e0383e!', '#ffd23f!', '#4be08a!', '#5fb0ff!'][i % 4], cos(a) * 1.12, RY + sin(a) * 1.12, -5.02); }));
    // the stage, its lip of lights, and the oche
    s.add(B(6.6, .75, 2.7, '#171526', 0, 0, -3.45), B(6.6, .05, .12, '#ffd23f!', 0, .71, -2.08), ...N(22, i => S(.045, i % 2 ? '#ffffff!' : '#ffd23f!', -3.15 + i * .3, .45, -2.08, 0)));
    s.add(B(.07, .03, .7, '#f4f1ec', -.3, .75, -2.75), B(3.4, .02, .9, '#1f7a45', .1, .75, -2.8));
    // the board: black cabinet, then the real numbers in the real order
    const board = texq(BR * 2.7, BR * 2.7, (g, W, H) => { const c = W / 2, U = W / 2.7; const ring = (r, col) => { g.fillStyle = col; g.beginPath(); g.arc(c, c, r * U, 0, TAU); g.fill(); }; const sec = (i, r0, r1, col) => { const a = (i - .5) / 20 * TAU - PI / 2, b = a + TAU / 20; g.fillStyle = col; g.beginPath(); g.arc(c, c, r1 * U, a, b); g.arc(c, c, r0 * U, b, a, true); g.fill(); };
      ring(1.33, '#111015'); ORDER.forEach((n, i) => { const d = i % 2; sec(i, 0, 1, d ? '#f1e4c3' : '#17161b'); sec(i, .57, .68, d ? '#1f8a4c' : '#d3202f'); sec(i, .9, 1, d ? '#1f8a4c' : '#d3202f'); const a = i / 20 * TAU; g.fillStyle = '#fff'; g.font = `${U * .18}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), c + sin(a) * U * 1.17, c - cos(a) * U * 1.17); }); ring(.13, '#1f8a4c'); ring(.06, '#d3202f'); }, BX, BY, BZ, 0, { res: 620, cut: true, glow: 1 });
    s.add(board, B(.09, BY - BR - .75, .09, '#c9ccd4', BX, .75, BZ - .1), R(BR * 2.9, BR * 2.9, .1, '#24346b', BX, BY - BR * 1.45, BZ - .08, .08));
    // the scoreboard over the board: what's left, and the route as it is thrown
    const A = {};
    const sc = texq(1.5, .9, (g, W, H, t) => { const n = t >= A.h3 ? 0 : t >= A.h2 ? 16 : t >= A.h1 ? 61 : 121; g.fillStyle = '#0d1018'; g.fillRect(0, 0, W, H); g.fillStyle = '#e0383e'; g.fillRect(0, 0, W, H * .06);
      block(g, String(n), 0, H * .08, W, H * .56, { font: 'InterX', c: n ? '#ffd23f' : '#4be08a' });
      [['T20', A.h1], ['T15', A.h2], ['D8', A.h3]].forEach(([k, at], i) => { const on = t >= at; g.fillStyle = on ? '#1f9d55' : '#23283a'; g.fillRect(W * (.04 + i * .32), H * .68, W * .28, H * .26); block(g, on ? k : '?', W * (.04 + i * .32), H * .69, W * .28, H * .24, { font: 'InterX', c: on ? '#fff' : '#6a7390' }); }); }, BX, 3.3, BZ, 0, { res: 380, dyn: 1, glow: 1 });
    s.add(sc, B(1.6, 1.0, .08, '#c9ccd4', BX, 2.8, BZ - .08));
    s.add(sign('ALLY PALLY', 2.3, .52, { bg: '#0e1330', c: '#ffd23f', font: 'InterX', glow: 1 }, -1.95, 3.1, -3.4));
    // lighting rig
    s.add(B(7.4, .1, .1, '#2a2d38', 0, 5.6, -2.3), ...N(7, i => G(C(.1, .15, .22, '#2a2d38', 0, -.22, 0, 8), S(.09, ['#ff4fa0!', '#5dd0ff!', '#ffd23f!'][i % 3], 0, -.24, 0, 0)).at(-3.3 + i * 1.1, 5.6, -2.3)));
    // the darts themselves
    const dart = c => G(rod([0, 0, 0], [0, 0, .14], .012, '#c9ccd4'), rod([0, 0, .14], [0, 0, .24], .02, '#23252f'), B(.11, .006, .09, c, 0, 0, .27), B(.006, .11, .09, c, 0, -.055, .27));
    const darts = [hit(20, .625), hit(15, .625), hit(8, .95)].map(([x, y], i) => { const q = dart(['#5dd0ff', '#ffd23f', '#4be08a'][i]); q.scale.setScalar(1.7); s.add(q); return { q, x, y }; });
    // tables and pints, fans in fancy dress either side of the stage walk
    const pint = (x, y, z) => G(C(.065, .052, .17, '#e8a32a', 0, 0, 0, 10), C(.068, .065, .045, '#fffdf7', 0, .17, 0, 10), T(.045, .012, '#e9e4d8', .075, .09, 0, 8)).at(x, y, z);
    for (const [x, z] of [[-2.25, -.85], [2.3, -.85], [-2.9, .75], [3.0, .75]]) s.add(PR.table(1.25, .65, .72, '#8a5a3a', { x, z }), ...N(5, i => pint(x - .45 + i * .23, .72, z + (i % 2 ? .13 : -.1))));
    const fancy = ['hat:santa/red', 'hat:crown/gold', 'hat:chef/white', 'hat:cowboy/tan', 'hat:party/pink', 'hat:wig/white', 'hat:hard/yellow', 'hat:police/navy', 'hat:viking/grey'].filter(h => !/viking/.test(h));
    const costume = r => randSpec(r, ['pink', 'lime', 'teal', 'orange', 'purple', 'red', 'sky']) + ' ' + fancy[Math.floor(r() * fancy.length)];
    mob(s, 2, { x0: -4.0, x1: -1.7, z0: -1.45, dz: -.01, n: 3, yaw: 35, seed: 4, act: 'jump' }, costume);
    mob(s, 2, { x0: 1.9, x1: 4.0, z0: -1.45, dz: -.01, n: 3, yaw: -35, seed: 9, act: 'sway' }, costume);
    mob(s, 1, { x0: -3.6, x1: -1.9, z0: .15, n: 3, yaw: 40, seed: 11, act: 'laugh' }, costume);
    mob(s, 1, { x0: 2.0, x1: 3.7, z0: .15, n: 3, yaw: -40, seed: 17, act: 'jump' }, costume);
    // Dan's cap says HRT
    const P = s.P.d; P.hat.add(texq(.34, .12, (g, W, H) => { g.fillStyle = '#0e1330'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = `${H * .86}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HRT', W / 2, H * .55); }, 0, .235, .215, 0, { res: 900, glow: 1 }));
    s.prop('pint', G(C(.062, .05, .17, '#e8a32a', 0, -.08, 0, 10), C(.065, .062, .045, '#fffdf7', 0, .09, 0, 10)), [0, .02, .06, 0, 0, 0, 1]).at(0, -6, 0);
    // the banana: a big curved skin up his back and over his head, peel flaps at the sides
    const bt = s.P.b.torso; const Y = '#ffd92e';
    bt.add(tube([[0, -.42, -.3], [0, -.1, -.36], [0, .45, -.38], [0, .95, -.36]], .22, Y), tube([[0, .95, -.36], [0, 1.22, -.24], [0, 1.36, -.1]], .14, Y), S(.22, Y, 0, .95, -.36, 2), S(.18, Y, 0, -.42, -.3, 2), S(.14, Y, 0, 1.36, -.1, 2));
    bt.add(S(.07, '#6b4a1f', 0, 1.46, 0, 0), S(.07, '#6b4a1f', 0, -.6, -.3, 0), ...[-1, 1].map(q => tube([[q * .16, .78, -.3], [q * .42, .55, -.08], [q * .4, .1, .02]], .055, '#ffe76a')));
    // the hall's big screen, on a truss stand: the real Climb game
    const face = texq(SW, SH, (g, W, H, t) => screen(g, W, H, 'climb', Math.max(0, t - A.climb), { per: .85 }), 0, SH / 2, .07, 0, { glow: 1, dyn: 1, res: 340 });
    const scr = G(R(SW + .14, SH + .14, .1, '#0e1330', 0, -.07, 0, .05), face); scr.position.set(TX, SY, TZ); s.prop('scr', scr);
    s.add(PR.wall(5, 6, '#3a1d2c', TX, TZ - .7), C(.06, .06, SY, '#8a8d96', TX - .55, 0, TZ, 8), C(.06, .06, SY, '#8a8d96', TX + .55, 0, TZ, 8), sign('ALLY PALLY', 1.5, .3, { bg: '#0e1330', c: '#ffd23f', font: 'InterX', glow: 1 }, TX, SY + SH + .34, TZ));
    s.add(...N(10, i => S(.05, i % 2 ? '#ffd23f!' : '#ffffff!', TX - .9 + i * .2, SY + SH + .12, TZ + .02, 0)));
    A.h1 = s.wt(7, 'twenty') + .05; A.h2 = s.wt(7, 'fifteen') + .05; A.h3 = s.wt(7, 'eight') + .05; A.climb = s.wt(11, 'Climb') - .1;
    s.cams.open = { eye: [.2, 2.0, 7.6], look: [0, 2.35, -2.2], fov: 46 };
    s.cams.fans = { eye: [-.6, 1.7, 2.9], look: [-2.75, 1.25, -.9], fov: 38 };
    s.cams.fans2 = { eye: [.6, 1.7, 2.9], look: [2.75, 1.25, -.9], fov: 38 };
    s.cams.board = { eye: [BX - .35, 2.2, 2.55], look: [BX, 2.42, BZ], fov: 27 };
    s.cams.oche = { eye: [-.35, 2.1, 3.3], look: [.15, 2.15, -2.9], fov: 34 };
    s.cams.tv = { eye: [TX, 1.6, TZ + 5.9], look: [TX, 1.5, TZ], fov: 32 };
    return (t, c) => {
      face.visible = t >= s.wt(11) - .2;
      darts.forEach((d, i) => { const at = [A.h1, A.h2, A.h3][i], k = cl((t - at + .28) / .28); d.q.visible = k > 0 && t < s.wt(9); d.q.position.set(lerp(-.15, d.x, k), lerp(2.15, d.y, k) + .18 * sin(PI * k), lerp(-2.7, BZ + .04, k)); d.q.rotation.y = lerp(-1.2, 0, eo(k)); });
      const clear = c.line(7) || (t >= s.wt(5) - .1 && t < s.wt(5, "What's") - .06); s.P.b.root.visible = s.P.d.root.visible = !clear; const pl = s.P.pl; pl.root.visible = t < s.wt(10) - .1;
    };
  },
  shots: `
1 cu d push long u.2 | d:proud+hold=pint | #crowd
.@Ally cam open push long | pl:focus | #cheer:.6
.@Thousands cam fans push long | crowd:jump | #clink
2 two d,b crash long | b:wow+look>d, d:happy+sip@cap | #boing
3 cu b push long | b:sus+point>d | #ding@maths
4 cu d long | d:nerv+scratch | #squeak
5 cam oche push long | pl:focus+throwit@twenty | #tick
.@What's two d,b long | b:think+chin | #tick
6 cu d static | d:shock+rest | #flatline:.7
.@banana cu b crash long | b:happy+dance | #pop
7 cam board long | pl:focus+throwit, b:focus+pointup, d:wow | #whoosh ; #thud@twenty ; #whoosh@Leaves ; #thud@fifteen ; #whoosh@Leaves#2 ; #thud@Double ; #ding@eight
8 cam open crash shake long | pl:proud+cheer, b:happy+cheer, d:shock+headhold, crowd:jump | #cheer
9 cam fans2 push long | crowd:nod | #crowd
.@After cam fans push long | crowd:laugh | #clink ; #clink@pints
10 cu d push long | d:worry+shrug+hold=pint | #squeak
11 cu b push long | b:proud+pointcam | #tick
.@Climb cam tv long | - | #level
12 cam tv long | - | #tick ; #right@Forty ; #right@many ; #ding@can
`,
};
export default D;
