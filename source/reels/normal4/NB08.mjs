// NB08: D. E. Shaw tote at Borough Market. Under the green iron arches: a cheese scale, an oyster counter, a bag that fills with cheese.
import { PR, G, B, R, C, S, T, D as Disc, sign, texq, block, tube, rod, wedge, mob, randSpec, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const OX = 3.3, LX = -6;   // the oyster stall, the screen
const GREEN = '#1f5c48', CHEESE = ['#f2c14e', '#f4d77a', '#e89a3a', '#f1e3b0'];

const D = {};
D.NB08 = {
  mood: 'day', look: { key: [1.28, 1.12, .92], sky: [.52, .56, .66], bgt: [.55, .66, .72], bgb: [.86, .84, .78] },
  title: 'D. E. SHAW TOTE AT\n*BOROUGH MARKET*', music: 'folk*.8', word: 'CLIMB', wordfor: 'for an invite',
  end: { mode: 'climb', who: 't,o', arm: ['shrug', 'thumbs'], x: ['nerv', 'happy'] }, stk: { per: .8 },
  cast: {
    t: ['s1 h:curtain/sand t:shirt/sky l:tan f:brown firm:DE_Shaw', -.15, .72, -12, { to: 'ch' }],
    ch: ['s3 h:side/grey t:apron/forest/cream l:char mo:grey w:1.2 hat:flat/forest', -.75, -.75, 18, { to: 't' }],
    o: ['s2 h:curly/ginger t:apron/navy/white l:black beard:ginger w:1.25 hat:beanie/navy', OX + .25, -.75, -12, { to: 't' }],
  },
  set(s) {
    const A = {};
    // ---- cobbles, the brick viaduct, green iron columns and arches, a glass roof
    s.add(PR.floor(24, 14, '#8a7f74'), ...N(46, i => B(.02, .004, 14, '#6f655c', -11.5 + i * .5, 0, 0, { cast: false })), ...N(28, i => B(24, .004, .02, '#6f655c', 0, 0, -7 + i * .5, { cast: false })));
    s.add(PR.wall(24, 7, '#8d4a35', 0, -3.6), ...N(30, i => B(24, .018, .01, '#70392a', 0, .2 + i * .22, -3.53, { cast: false })));
    for (const x of [-7.6, -3.9, -2.2, 1.7, 5.0]) { s.add(C(.09, .11, 3.7, GREEN, x, 0, -2.2, 10), C(.16, .18, .22, GREEN, x, 0, -2.2, 10), C(.17, .1, .2, GREEN, x, 3.5, -2.2, 10)); }
    for (const [a, b] of [[-7.6, -3.9], [-2.2, 1.7], [1.7, 5.0]]) { const m = (a + b) / 2, r = (b - a) / 2; s.add(T(r, .07, GREEN, m, 3.65, -2.2, 24, {}, PI), T(r * .66, .04, GREEN, m, 3.65, -2.2, 20, {}, PI), ...N(5, i => { const q = (i + 1) / 6 * PI; return rod([m + cos(q) * r * .66, 3.65 + sin(q) * r * .66, -2.2], [m + cos(q) * r, 3.65 + sin(q) * r, -2.2], .025, GREEN); })); }
    const hall = sign('BOROUGH MARKET', 3.0, .46, { bg: GREEN, c: '#f4ead2', font: 'InterX' }, -.2, 4.25, -2.05); s.add(B(24, .2, .16, GREEN, 0, 5.75, -2.2), hall);
    // ---- the cheese stall: awning, counter, wheels and wedges, the scale
    const awning = (x, w, c) => s.add(...N(10, i => B(w / 10, .05, .8, i % 2 ? c : '#f4ead2', x - w / 2 + (i + .5) * w / 10, 3.6, -1.35).rx(.3)), ...N(10, i => B(w / 10 - .02, .16, .02, i % 2 ? c : '#f4ead2', x - w / 2 + (i + .5) * w / 10, 3.33, -.95)));
    awning(-.6, 2.9, '#8e1f2b'); awning(OX + .2, 2.7, '#1d4f7a');
    s.add(R(2.7, .92, .62, '#7a5236', -.55, 0, -.1, .03), B(2.8, .06, .72, '#e9ddc4', -.55, .92, -.1), sign('CHEESE', 1.1, .3, { bg: '#f4ead2', c: '#8e1f2b', font: 'InterX' }, -1.05, .55, .23));
    s.add(...[[-1.65, -.15, .22], [-1.3, -.25, .17]].map(([x, z, r], i) => G(C(r, r, .14, CHEESE[i], 0, 0, 0, 16), C(r * .9, r * .9, .12, CHEESE[2], .02, .14, 0, 16)).at(x, .98, z)), ...N(5, i => wedge(.2, .13, .24, CHEESE[i % 4], -.95 + i * .13, 1.05, -.32 + (i % 2) * .1).ry(i)));
    // the scale: brass pan, the weight big on its face
    const scale = G(R(.5, .17, .32, '#c9ccd4', 0, 0, 0, .03), C(.19, .21, .025, '#d9a92f', 0, .24, -.02, 16), C(.03, .03, .08, '#8a8d96', 0, .17, -.02, 8), wedge(.22, .14, .2, CHEESE[1], 0, .33, -.02), sign('250 g', .42, .13, { bg: '#10261c', c: '#7dffb0', font: 'Mono', glow: 1 }, 0, .085, .17));
    s.prop('scale', scale).at(.22, .98, .0);
    // ---- the oyster stall: a steel counter, crushed ice, oysters
    s.add(R(2.3, .92, .66, '#2f5d7c', OX, 0, -.1, .03), B(2.4, .06, .76, '#c9ccd4', OX, .92, -.1), sign('OYSTERS', 1.1, .3, { bg: '#f4ead2', c: '#1d4f7a', font: 'InterX' }, OX, .55, .25));
    const r = rng('ice'); s.add(...N(90, i => S(.035 + r() * .03, r() > .5 ? '#eef8ff' : '#cfe6f4', OX - 1.05 + r() * 2.1, 1.0, -.36 + r() * .52, 0)));
    s.add(...N(18, i => { const q = G(S(.085, '#8b8f86', 0, 0, 0, 1).sc(1.2, .38, .85), S(.06, '#e9e4d4', 0, .022, 0, 1).sc(1.15, .3, .8)); q.position.set(OX - .9 + (i % 6) * .36 + (r() - .5) * .08, 1.05, -.28 + Math.floor(i / 6) * .19); q.rotation.y = r() * 3; return q; }));
    s.add(...[0, 1].map(i => S(.08, '#ffe23f', OX + .95 + i * .11, 1.08, .12 - i * .09, 1).sc(1.2, .9, .9)));
    s.prop('lemon', G(S(.08, '#ffe23f', 0, 0, 0, 1).sc(1.25, .9, .9)), [0, -.02, .08, 0, 0, 0]).at(OX + .9, 1.08, .2);
    s.prop('phone', PR.phone((g, w, h) => { g.fillStyle = '#111420'; g.fillRect(0, 0, w, h); block(g, '32 ÷ 4', 0, h * .25, w, h * .3, { font: 'InterX', c: '#fff' }); }, 0, 0, 0, { h: .24 }), [0, -.06, .06, -.4, 0, 0]).at(0, -6, 0);
    // ---- chalkboards over the stalls: the working, one row at a time
    const at = (n, w) => s.wt(n, w) - .05;
    A.g = at(2, 'Two'); A.k = at(2, 'thirty'); A.e = at(4, 'Eight');
    A.o1 = at(6, 'Three'); A.o2 = at(6, 'two'); A.o3 = at(6, 'tenner'); A.gu = at(7, 'Two'); A.r = at(8, 'One');
    const chalkRow = (g, W, y, h, txt, c) => block(g, txt, W * .04, y, W * .92, h, { font: 'InterX', c });
    const b1 = texq(1.7, 1.2, (g, W, H, t) => { g.fillStyle = '#23483c'; g.fillRect(0, 0, W, H); chalkRow(g, W, H * .05, H * .2, t >= A.k ? '£32 a kilo' : 'PRICE THIS', '#ffd23f'); if (t >= A.g) chalkRow(g, W, H * .3, H * .18, '250 g = ¼ kilo', '#f6f4e8'); if (t >= A.e) { chalkRow(g, W, H * .52, H * .17, '£32 ÷ 4', '#f6f4e8'); chalkRow(g, W, H * .71, H * .26, '= £8', '#7dffb0'); } }, -.55, 2.68, -1.02, 0, { res: 330, dyn: 1, glow: 1 });
    s.add(b1, B(1.82, 1.32, .06, '#7a5236', -.55, 2.02, -1.08), ...[-.75, .75].map(x => rod([-.55 + x, 3.3, -1.06], [-.55 + x, 4.0, -1.06], .012, '#3a3d48')));
    const b2 = texq(1.7, 1.25, (g, W, H, t) => { g.fillStyle = '#23483c'; g.fillRect(0, 0, W, H); chalkRow(g, W, H * .04, H * .19, '£2.75 EACH', '#ffd23f'); if (t >= A.o1) chalkRow(g, W, H * .27, H * .17, t >= A.r ? '3 × £2.75 = £8.25' : '3 oysters', '#f6f4e8'); if (t >= A.o3) chalkRow(g, W, H * .47, H * .17, t >= A.r ? '£10 − £8.25' : 'you pay £10', '#f6f4e8'); if (t >= A.r) chalkRow(g, W, H * .68, H * .28, '= £1.75', '#7dffb0'); else if (t >= A.gu) { chalkRow(g, W, H * .68, H * .28, '£2.25?', '#ff6a5a'); } }, OX, 2.68, -1.02, 0, { res: 330, dyn: 1, glow: 1 });
    s.add(b2, B(1.82, 1.37, .06, '#7a5236', OX, 1.99, -1.08), ...[-.75, .75].map(x => rod([OX + x, 3.3, -1.06], [OX + x, 4.0, -1.06], .012, '#3a3d48')));
    // ---- shoppers behind, crates in front
    mob(s, 1, { x0: -4.4, x1: -2.6, z0: -1.2, n: 3, yaw: 40, seed: 5, act: 'nod' }, randSpec);
    mob(s, 1, { x0: 1.35, x1: 1.9, z0: -1.55, n: 2, yaw: -10, seed: 14 }, randSpec);
    mob(s, 1, { x0: 4.9, x1: 6.0, z0: -.6, n: 3, yaw: -50, seed: 23, act: 'sway' }, randSpec);
    s.add(...[[-2.6, .2], [5.0, .5]].map(([x, z]) => G(R(.6, .34, .42, '#a5744a', 0, 0, 0, .02), ...N(9, i => S(.08, ['#d8342c', '#8fbf3a', '#f08a24'][i % 3], -.18 + (i % 3) * .18, .38, -.12 + Math.floor(i / 3) * .12, 1))).at(x, 0, z)));
    // ---- the tote: the firm's own logo, on his shoulder; it fills with cheese
    const torso = s.P.t.torso;
    const tote = G(R(.44, .42, .15, '#f4ead2', 0, -.21, 0, .03), texq(.42, .2, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); block(g, 'D. E. Shaw', W * .03, H * .08, W * .94, H * .84, { font: 'InterX', c: '#15171c' }); }, 0, .0, .08, 0, { res: 900 }), ...[-1, 1].map(q => rod([q * .11, .2, .02], [q * .03 - .06, .66, -.02], .014, '#1b1626')));
    tote.position.set(.39, .1, .12); tote.rotation.y = .12; torso.add(tote);
    const full = G(...N(7, i => wedge(.19, .14, .17, CHEESE[i % 4], -.15 + (i % 4) * .1, .25 + Math.floor(i / 4) * .12, (i % 3 - 1) * .04).rz((i % 3 - 1) * .5).ry(i * 1.3)), rod([.08, .2, 0], [.16, .66, .04], .032, '#d9a35a')); tote.add(full);
    // ---- the screen at the end of the row: the real Climb game
    const SW = 1.7, SH = 2.1, SY = .62;
    const face = texq(SW, SH, (g, W, H, t) => screen(g, W, H, 'climb', Math.max(0, t - A.climb), { per: .8 }), LX, SY + SH / 2, .07, 0, { glow: 1, dyn: 1, res: 340 });
    s.add(face, B(SW + .14, SH + .14, .1, GREEN, LX, SY - .07, -.01), C(.06, .06, SY, GREEN, LX - .6, 0, 0, 8), C(.06, .06, SY, GREEN, LX + .6, 0, 0, 8), sign('BOROUGH MARKET', 1.8, .3, { bg: GREEN, c: '#f4ead2', font: 'InterX' }, LX, SY + SH + .32, -.02));
    A.climb = s.wt(10, 'Climb') - .1;
    s.cams.open = { eye: [.1, 1.95, 5.6], look: [-.15, 1.9, -.6], fov: 40 };
    s.cams.stalls = { eye: [1.4, 2.3, 8.0], look: [1.4, 1.8, -.7], fov: 44 };
    s.cams.cheese = { eye: [-.45, 2.0, 5.3], look: [-.45, 2.1, -.6], fov: 36 };
    s.cams.oyster = { eye: [OX - .15, 2.0, 5.5], look: [OX - .1, 2.08, -.6], fov: 36 };
    s.cams.tv = { eye: [LX, 1.6, 5.8], look: [LX, 1.5, 0], fov: 32 };
    return (t, c) => { hall.visible = t > s.wt(1, 'Every') - .1; full.visible = t >= s.wt(9) - .1; face.visible = t >= s.wt(10) - .2; };
  },
  shots: `
1 cam open long push | t:proud+hips, ch:sus+look>t | #crowd ; #ding@Shaw
.@Every cam stalls long | t:smile+wave | #gull:.5
2 cu ch long push | ch:sus+point>t | #thud
.@Two ins scale d1.7 long | t:think+rest | #ding ; #slideup@thirty
.@thirty cam cheese long | t:nerv+look>up, ch:smug+cross | #tick
3 cu t long | t:nerv+phone+hold=phone | #squeak
4 cam cheese long push | ch:smug+stop, t:sad+droop+drop | #right ; #bell@Next
5 cam stalls long push | t:walk>${OX - .55}/.72/22~1.6+worry, o:grin+wave | #swoop
6 cu o long push | o:happy+give | #coin
.@two cam oyster long | t:think+pinch | #slideup ; #cash@tenner
.@Change cu o long | o:sus+pinch | #tick
7 cu t long | t:sweat+scratch | #tick
.@twenty cam oyster long | o:flat+cross | #wrong
8 cam oyster long push | o:smug+give+hold=lemon, t:sad+reach | #right ; #pop@lemon
.@need cu o long | o:laugh+shrug | #laugh:.4
9 fs t long push | t:worry+hips | #pop ; #pop@cheese ; #slide@want
10 cu t long | t:focus+fist | #tick
.@Climb cam tv long | - | #level
.@forty cam tv long | - | #tick ; #right@five ; #right@day
`,
};
export default D;
