// NB07: Optiver cap at the January sales. A department store on Oxford Street: the doors, the coats, the till, a queue for one woman's percentages.
import { PR, G, B, R, C, S, T, D as Disc, sign, texq, block, tube, rod, mob, randSpec, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const OX = -12, QX = 7, WX = 14;   // the street, the queue, the window screen
const QS = [['£100: 40% off, then 20% off. Total off?', ['60%', '52%', '48%', '68%'], 1], ['15% of 240', ['36', '32', '34', '38'], 0], ['£80 plus 25%', ['£96', '£105', '£100', '£85'], 2], ['30% off £90', ['£60', '£63', '£57', '£67'], 1]];
const SO = { qs: QS, title: 'Percentages', per: 1.1 };

const D = {};
D.NB07 = {
  mood: 'cool', look: { key: [1.18, 1.1, 1.0], sky: [.58, .60, .70] },
  title: 'OPTIVER CAP AT THE\n*JANUARY SALES*', music: 'quirky*.9',
  end: { mode: 'oa', who: 'p,w', arm: ['shrug', 'cheer'], x: ['worry', 'star'] }, stk: SO,
  cast: {
    p: ['s3 h:bun/black t:sweater/navy l:char f:white lash hat:cap/white firm:Optiver', OX + .1, 1.3, 0, { to: 'cam' }],
    w: ['s2 h:curly/ginger t:puffer/red l:brown lash ear:gold w:1.15', .62, .3, -55, { to: 'p' }],
    c: ['s5 h:side/black t:shirt/forest l:black g', 3.7, -.55, -10, { to: 'cam' }],
    m: ['s1 h:crop/grey t:puffer/slate l:navy beard:grey', QX + .72, .35, -60, { to: 'p' }],
    th: ['s4 h:long/blond t:puffer/gold l:black', -3.4, -.3, -90, { nolook: 1 }],
  },
  set(s) {
    const A = {};
    // ---- the street: a wet pavement, the store front with its pillars, red banners, doors that slide
    s.add(PR.floor(9, 9, '#8d929e').at(OX, 0, .5), ...N(9, i => B(.02, .004, 9, '#767b87', OX - 4 + i, 0, .5, { cast: false })));
    s.add(PR.wall(9, 7, '#d9cbb0', OX, -1.6), B(9.1, .2, .5, '#bfae8e', OX, 3.05, -1.45), B(9.1, .25, .55, '#bfae8e', OX, 6.4, -1.45),
      ...[-3.6, -1.75, 1.75, 3.6].map(x => G(B(.34, 3.0, .28, '#e9ddc4'), B(.5, .16, .42, '#bfae8e', 0, 2.9, 0), B(.5, .2, .42, '#bfae8e')).at(OX + x, 0, -1.4)),
      ...N(5, i => G(B(1.0, 1.5, .06, '#f4f1ec'), B(.86, 1.38, .04, '#2b3550', 0, .06, .03), B(.05, 1.38, .02, '#f4f1ec', 0, .06, .06)).at(OX - 3.2 + i * 1.6, 4.55, -1.52)),
      sign('OXFORD STREET', 2.6, .34, { bg: '#1b1626', c: '#ffffff', font: 'InterX' }, OX - 2.4, 6.05, -1.5),
      sign('JANUARY SALE', 4.4, .9, { bg: '#e0182d', c: '#ffffff', font: 'Anton' }, OX, 3.75, -1.4));
    for (const q of [-1, 1]) s.add(sign('UP TO\n70%\nOFF', .95, 1.7, { bg: '#e0182d', c: '#ffffff', font: 'Anton', d: .03 }, OX + q * 2.7, 1.75, -1.38), sign('SALE', 1.1, .42, { bg: '#ffd23f', c: '#c8102f', font: 'Anton' }, OX + q * 2.7, .6, -1.3));
    s.add(B(2.9, 2.75, .06, '#2b2730', OX, 0, -1.56), B(2.6, 2.6, .02, '#ffdf9e!', OX, 0, -1.52));
    const doors = [-1, 1].map(q => { const g = G(B(1.3, 2.6, .05, '#bfe0f0@.45'), B(1.3, .12, .08, '#b08a3a'), B(1.3, .1, .08, '#b08a3a', 0, 2.5, 0), B(.08, 2.6, .08, '#b08a3a', -q * .62, 0, 0), B(.05, .7, .09, '#e8c66a', -q * .48, .85, .03)); g.position.set(OX + q * .65, 0, -1.4); s.add(g); return { g, q }; });
    s.add(...N(9, i => { const a = i < 5 ? -1 : 1; return C(.04, .05, .9, '#b08a3a', OX + a * (1.0 + (i % 5) * .32), 0, -.5 + (i % 5) * .25, 8); }));
    mob(s, 1, { x0: OX - 2.5, x1: OX - .8, z0: -.55, n: 4, yaw: 165, seed: 3, act: 'jump' }, randSpec);
    mob(s, 1, { x0: OX + .8, x1: OX + 2.5, z0: -.55, n: 4, yaw: 195, seed: 8, act: 'jump' }, randSpec);
    // ---- the shop floor: cream marble, a mezzanine rail, rails of coats
    s.add(PR.floor(16, 8, '#e8ded0').at(2.6, 0, .2), ...N(22, i => B(.015, .004, 8, '#cfc2ae', -5 + i * .72, 0, .2, { cast: false })), ...N(10, i => B(16, .004, .015, '#cfc2ae', 2.6, 0, -3 + i * .72, { cast: false })));
    s.add(PR.wall(17, 6.6, '#2f5550', 2.8, -3.0), B(17, .28, .5, '#e9ddc4', 2.8, 3.55, -2.75), ...N(40, i => B(.04, .5, .04, '#c9a24a', -5.5 + i * .42, 3.83, -2.55)), B(17, .06, .08, '#c9a24a', 2.8, 4.33, -2.55));
    const coat = (c, x, y, z, big = 1) => G(T(.07, .012, '#c9ccd4', 0, .06, 0, 10, {}, PI), rod([-.24, -.02, 0], [0, .06, 0], .012, '#8a5a3a'), rod([0, .06, 0], [.24, -.02, 0], .012, '#8a5a3a'), C(.23, .31, .8, c, 0, -.83, 0, 8).sc(1, 1, .42), ...[-1, 1].map(q => rod([q * .22, -.08, 0], [q * .34, -.62, .02], .065, shade2(c))), B(.02, .74, .02, '#1b1626', 0, -.8, .13)).at(x, y, z).sc(big);
    const shade2 = c => c;
    const rail = (x0, z, n, seed) => { const r = rng(seed); const cols = ['#24346b', '#b5283a', '#2f7d3e', '#23252f', '#8a5a34', '#6a3fa0', '#2f7f86']; s.add(C(.025, .025, 1.75, '#c9a24a', x0 - .15, 0, z, 8), C(.025, .025, 1.75, '#c9a24a', x0 + n * .34 - .2, 0, z, 8), rod([x0 - .15, 1.74, z], [x0 + n * .34 - .2, 1.74, z], .025, '#c9a24a'), ...N(n, i => coat(cols[Math.floor(r() * cols.length)], x0 + i * .34, 1.64, z).ry((r() - .5) * .5 + .9))); };
    rail(-2.7, -1.5, 5, 2); rail(1.1, -1.5, 5, 5); rail(QX - 2.6, -2.2, 6, 7); rail(QX + .9, -2.2, 5, 9);
    // her coat: the gold one, on its own stand
    const hers = coat('#f2b01e', 0, 0, 0, 1.05); const tag = sign('HERS\n£100', .3, .26, { bg: '#ffffff', c: '#c8102f', font: 'InterX', d: .01 }, .3, -.3, .2); hers.add(tag); s.prop('hers', hers).at(-.05, 1.72, -.85);
    s.add(C(.02, .02, 1.78, '#c9a24a', -.05, 0, -.9, 8), C(.24, .26, .04, '#c9a24a', -.05, 0, -.9, 12));
    s.add(sign('SALE', 1.0, .4, { bg: '#e0182d', c: '#ffffff', font: 'Anton' }, -2.0, 2.45, -2.9), sign('COATS', 1.2, .36, { bg: '#1b1626', c: '#ffd23f', font: 'InterX' }, 1.8, 2.4, -2.9));
    // ---- the working: a hanging sale board, each row appearing on its word
    const at = (n, w) => s.wt(n, w) - .05;
    A.a = at(3, 'Forty'); A.b = at(3, 'another'); A.x = at(3, 'sixty'); A.n = at(4, 'No'); A.c = at(4, 'sixty'); A.d = at(4, 'eighty'); A.e = at(4, 'forty'); A.f = at(4, 'fifty');
    const line = (g, W, y, h, l, r, bg, fg = '#fff') => { g.fillStyle = bg; rr(g, W * .04, y, W * .92, h, h * .22); g.fill(); block(g, l, W * .07, y + h * .1, W * .52, h * .8, { font: 'InterX', c: fg, al: 'left' }); block(g, r, W * .62, y + h * .08, W * .32, h * .84, { font: 'Anton', c: fg }); };
    const calc = texq(1.85, 1.5, (g, W, H, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'COAT £100', 0, H * .02, W, H * .17, { font: 'Anton', c: '#c8102f' }); const h = H * .18, y = i => H * (.21 + i * .195);
      if (t < A.n) { if (t >= A.a) line(g, W, y(0), h, '40% off', '£60', '#1b1626'); if (t >= A.b) line(g, W, y(1), h, 'then 20% off', '?', '#1b1626'); if (t >= A.x) line(g, W, y(2), h, '40 + 20', '60%?', '#e0383e'); }
      else { if (t >= A.c) line(g, W, y(0), h, 'pay 60%', '£60', t < A.d ? '#2f5bff' : '#1b1626'); if (t >= A.d) line(g, W, y(1), h, 'then 80% of £60', '£48', t < A.f ? '#2f5bff' : '#1b1626'); if (t >= A.f) line(g, W, y(2), h, 'you save', '52%', '#1f9d55'); if (t >= A.e && t < A.f) line(g, W, y(2), h, 'you pay', '48%', '#2f5bff'); if (t >= A.f) line(g, W, y(3), h, 'NOT 60% OFF', '✓', '#1f9d55'); } }, 0, 2.55, -1.28, 0, { res: 330, dyn: 1, glow: 1 });
    const calcG = G(calc, B(1.97, 1.62, .06, '#c8102f', 0, 1.74, -1.34), ...[-.8, .8].map(x => rod([x, 3.35, -1.32], [x, 4.4, -1.32], .012, '#c9ccd4'))); s.add(calcG);
    // ---- the till
    s.add(R(1.9, 1.0, .65, '#7a4a2f', 3.6, 0, .05, .04), B(2.0, .06, .75, '#e9ddc4', 3.6, 1.0, .05), sign('PAY HERE', 1.0, .24, { bg: '#1b1626', c: '#ffd23f', font: 'InterX' }, 3.6, .6, .39), sign('TILLS', 1.1, .38, { bg: '#1b1626', c: '#ffffff', font: 'InterX' }, 3.6, 2.6, -2.9));
    const till = PR.digi(t => t >= s.wt(6, 'that') ? '60%?!' : t >= s.wt(5) ? 'ERROR' : '£ --', .55, .28, 2.75, 1.34, .2, .25, { c: '#ff4b3a' }); s.prop('till', till); s.add(R(.45, .16, .34, '#23252f', 2.75, 1.06, .18, .03));
    // ---- the queue: ten minutes later, a little advice desk
    s.add(R(.9, .95, .5, '#c8102f', QX - .72, 0, .75, .04), sign('ASK THE\nCAP', .7, .4, { bg: '#ffffff', c: '#c8102f', font: 'Anton' }, QX - .72, .55, 1.02));
    mob(s, 1, { x0: QX + 1.5, x1: QX + 3.9, z0: .1, n: 5, yaw: -80, seed: 21, act: 'sway' }, randSpec);
    mob(s, 1, { x0: QX + 1.2, x1: QX + 3.6, z0: -1.0, n: 5, yaw: -65, seed: 27, act: 'nod' }, randSpec);
    A.q1 = at(8, 'Three'); A.q2 = at(8, 'twenty'); A.q3 = at(9, 'third'); A.q4 = at(9, 'wins');
    const two = texq(1.85, 1.3, (g, W, H, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, t < A.q1 ? 'WHICH DEAL?' : 'SAME £10 ITEMS', 0, H * .03, W, H * .17, { font: 'Anton', c: '#c8102f' });
      if (t >= A.q1) line(g, W, H * .24, H * .32, '3 for 2', t >= A.q3 ? '33%' : '?', t >= A.q4 ? '#1f9d55' : '#1b1626'); if (t >= A.q2) line(g, W, H * .62, H * .32, '25% off', '25%', t >= A.q4 ? '#8a8d96' : '#2f5bff'); }, QX, 2.55, -1.3, 0, { res: 330, dyn: 1, glow: 1 });
    s.add(two, B(1.97, 1.42, .06, '#c8102f', QX, 1.84, -1.36), ...[-.8, .8].map(x => rod([QX + x, 3.25, -1.34], [QX + x, 4.4, -1.34], .012, '#c9ccd4')));
    // ---- the last window: a shop screen with the real SimplyTK pages
    A.prac = at(11, 'Practise');
    const SW = 1.7, SH = 2.1, SY = .62;
    const face = texq(SW, SH, (g, W, H, t) => { if (t < A.prac) screen(g, W, H, 'oa', Math.max(0, t - s.wt(11)) + .3, SO); else screen(g, W, H, 'firms', t - A.prac, { firm: 'Optiver' }); }, WX, SY + SH / 2, .07, 0, { glow: 1, dyn: 1, res: 340 });
    s.add(PR.floor(7, 7, '#e8ded0').at(WX, 0, .2), PR.wall(7, 6, '#c8102f', WX, -.7), face, B(SW + .14, SH + .14, .1, '#0e1330', WX, SY - .07, -.01), sign('JANUARY SALE', 2.0, .34, { bg: '#ffffff', c: '#c8102f', font: 'Anton' }, WX, SY + SH + .34, -.02), ...N(10, i => S(.05, i % 2 ? '#ffd23f!' : '#ffffff!', WX - .9 + i * .2, SY + SH + .13, .02, 0)));
    // the Optiver logo on her cap
    s.P.p.hat.add(texq(.36, .13, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); block(g, 'Optiver', W * .02, H * .05, W * .96, H * .9, { font: 'InterX', c: '#15171c' }); }, 0, .235, .215, 0, { res: 900, glow: 1 }));
    s.cams.street = { eye: [OX, 2.0, 7.7], look: [OX, 2.45, -1], fov: 42 };
    s.cams.coats = { eye: [.0, 1.85, 5.2], look: [0, 1.35, -.3], fov: 37 };
    s.cams.calc = { eye: [0, 1.95, 4.7], look: [0, 2.22, -1.2], fov: 35 };
    s.cams.till = { eye: [2.25, 1.8, 3.9], look: [3.2, 1.4, -.2], fov: 37 };
    s.cams.queue = { eye: [QX - .2, 2.6, 7.2], look: [QX + .7, 1.7, -.4], fov: 42 };
    s.cams.two = { eye: [QX, 1.95, 4.8], look: [QX, 2.15, -1.2], fov: 35 };
    s.cams.coat = { eye: [-1.4, 1.75, 4.6], look: [-1.5, 1.35, -.5], fov: 40 };
    s.cams.tv = { eye: [WX, 1.6, 5.9], look: [WX, 1.5, 0], fov: 32 };
    return (t, c) => {
      const open = eo((t - s.wt(1, 'January')) / .5); doors.forEach(d => d.g.position.x = OX + d.q * (.65 + 1.05 * open));
      calcG.visible = t >= s.wt(3) - .1 && t < s.wt(5) - .1; two.visible = t >= s.wt(7) - .1; face.visible = t >= s.wt(11) - .2;
      s.P.c.root.visible = true; s.P.th.root.visible = t >= s.wt(10) - .1; hers.visible = t < s.wt(10) - .1;
    };
  },
  shots: `
1 cu p long push u.15 | p:proud+pointup | #crowd ; #ding@Optiver
.@January cam street long push | crowd:jump | #door ; #cheer
.@Big cu p long u.15 | p:shock+look>left | #wrong
2 cam coats long | p:at>-.62/.45/55+wow+rest, w:grin+reach>p@grabs | #whoosh ; #thud@grabs
3 cu w long push | w:sus+pinch | #tick
.@Forty cam calc long | w:think+point | #slideup ; #slideup@another
.@That's cu w long | w:happy+shrug | #wrong@sixty
4 cu p long | p:smug+no@No | #tick
.@You cam calc long push | p:focus+pointup | #slideup@sixty ; #slideup@eighty ; #slideup@forty ; #right@fifty
5 cam till long push | c:shock+look>p | #ding ; #cash@up
6 cu c long | c:sus+shrug | #squeak
7 cam queue long | p:at>${QX - .72}/.3/50+nerv+rest, m:smile | #crowd
8 cu m long push | m:think+chin | #tick
.@or cam two long | - | #slideup ; #slideup@twenty
9 cam two long | p:smug+pointup | #ding@third ; #right@wins
10 cu p long | p:sad+look>left+at>-.4/.7/-60 | #squeak
.@found cam coat long | p:shock+headhold, th:walk>-.9/-.1/-90~2.2+smile | #slide ; #sad@coat
11 cam tv long | - | #tick
.@Practise cam tv long push | - | #type ; #ding@SimplyTK
`,
};
export default D;
