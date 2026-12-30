// NB13: day 2 at Jane Street. The canteen: a bet on the queue, a debt board, and at night the menu screen plays Climb.
import { PR, G, B, R, C, S, T, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eo, eio, shade, chalk } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const SW = 2.0, SH = 2.2, MX = -1.5, MY = 1.45, MZ = -3.2;   // the menu screen over the counter
const SPECS = ['s1 h:mop/ginger t:hoodie/teal l:slate', 's4 h:bun/black t:sweater/rust l:char', 's6 h:afro/black t:shirt/white l:navy', 's2 h:bob/blond t:tee/sky l:brown', 's5 h:side/brown t:turtle/forest l:char', 's3 h:curly/brown t:shirt/pink l:slate', 's7 h:buzz/black t:hoodie/slate l:navy', 's8 h:pony/brown t:sweater/wine l:char'];
const D = {};
D.NB13 = {
  mood: 'day', look: { key: [1.22, 1.10, .94], sky: [.58, .58, .66], ground: [.38, .32, .28] },
  title: 'DAY 2 AT JANE STREET.\n*LUNCH IS A BET.*', music: 'funk*.8',
  end: { mode: 'climb', who: 'y,t', arm: ['hips', 'shrug'], x: ['smug', 'nerv'] }, stk: { per: .9 }, word: 'CLIMB', wordfor: 'for an invite',
  cast: {
    t: ['s3 h:parted/sand t:sweater/forest l:tan f:brown lan:slate/JANE_STREET g', -.42, .85, 38, { base: 'sit', seat: .5, to: 'y' }],
    y: ['s5 h:curtain/black t:hoodie/sky l:navy f:white lan:slate/JANE_STREET', .72, .85, -38, { base: 'sit', seat: .5, to: 't' }],
  },
  set(s) {
    // checked canteen floor, a two-tone wall, the firm over the till
    s.add(PR.floor(18, 14, '#e8dfcc'), ...N(14 * 12, i => { const c = i % 14, r = Math.floor(i / 14); return (c + r) % 2 ? B(.7, .004, .7, '#8fb3a8', -4.55 + c * .7, 0, -3.4 + r * .7, { cast: false }) : null; }));
    s.add(PR.wall(16, 5.6, '#f3e6c8', 0, -3.4), B(16, 1.1, .03, '#2f6f62', 0, 0, -3.33));
    s.add(sign('Jane Street', 2.0, .55, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .08 }, .55, 2.12, -3.28));
    for (const x of [-2.6, .2, 2.6]) s.add(PR.pend(x, 4.0, -1.2, { c: '#2f6f62', r: .26 }));
    // the serving counter: steel trays of food under a glass guard
    s.add(R(4.4, .92, .6, '#c9ccd4', -1.7, 0, -2.72, .04), B(4.5, .06, .7, '#8a8f9c', -1.7, .92, -2.72), ...N(7, i => G(B(.48, .07, .36, '#6b7080'), ...N(9, j => S(.06, ['#d9741f', '#4f8a3a', '#f2d06b', '#b5283a', '#e8d3b0', '#8a5a34', '#f4f1ec'][i], -.14 + (j % 3) * .14, .08, -.09 + Math.floor(j / 3) * .09, 0))).at(-3.55 + i * .62, .98, -2.7)), B(4.4, .03, .3, '#cfe6ff@.45', -1.7, 1.36, -2.55));
    s.add(G(R(.5, .9, .4, '#8a8f9c', 0, 0, 0, .04), PR.plate(.2).at(0, .92, 0)).at(1.0, 0, -2.75));
    // the menu screen: menu by day, Climb by night
    const A = {};
    const draw = (g, w, h, t) => {
      if (t >= A.night - .1 && !(t >= A.mon && t < A.last)) { screen(g, w, h, 'climb', Math.max(0, t - (t >= A.last ? A.last - 3 : A.night)), { per: .85 }); return; }
      g.fillStyle = '#23483c'; g.fillRect(0, 0, w, h); block(g, "TODAY'S MENU", w * .06, h * .05, w * .88, h * .13, { font: 'InterX', c: '#ffd23f' }); ['Soup of the day', 'Katsu curry', 'Jacket potato', 'Mystery pie'].forEach((q, i) => block(g, q, w * .08, h * (.27 + i * .16), w * .84, h * .1, { font: 'Hand', c: '#f6f4e8' }));
    };
    const face = texq(SW, SH, draw, 0, SH / 2, .06, 0, { glow: 1, dyn: 1, res: 300 });
    const menu = G(R(SW + .12, SH + .12, .09, '#15161d', 0, -.06, 0, .04), face); menu.position.set(MX, MY, MZ); s.prop('menu', menu);
    // when lunch is
    const when = G(B(1.3, .62, .08, '#15161d', 0, -.04, 0), texq(1.22, .54, (g, W, H, t) => { const e = t >= A.early; g.fillStyle = '#10131c'; g.fillRect(0, 0, W, H); block(g, 'LUNCH OPENS', 0, H * .06, W, H * .28, { font: 'InterB', c: '#fff' }); block(g, e ? '11:15' : '12:30', 0, H * .38, W, H * .56, { font: 'Mono', c: e ? '#ff5a5a' : '#4be08a' }); }, 0, .27, .05, 0, { glow: 1, dyn: 1, res: 240 })); s.prop('when', when).at(2.3, 3.05, -3.27);
    // the debt board
    const owe = G(B(1.16, 1.3, .06, '#7a5236', 0, -.05, 0), texq(1.04, 1.18, (g, W, H, t) => { g.fillStyle = '#23483c'; g.fillRect(0, 0, W, H); chalk(g, 'YOU OWE', W / 2, H * .15, H * .15, '#f6f4e8', 'center'); const n = t < A.owe ? 0 : Math.min(4, 1 + Math.floor((t - A.owe) / .22)); ['Priya', 'Sam', 'Tom', 'Mo'].slice(0, n).forEach((q, i) => chalk(g, `${q}: 1 lunch`, W * .1, H * (.37 + i * .16), H * .12, '#ffd23f')); }, 0, .59, .04, 0, { dyn: 1, res: 240 })); s.prop('owe', owe).at(2.3, 1.25, -3.25);
    // the house odds, on a stand by the table
    const odds = G(B(.92, .74, .05, '#7a5236', 0, -.03, 0), texq(.84, .68, (g, W, H) => { g.fillStyle = '#23483c'; g.fillRect(0, 0, W, H); chalk(g, "TODAY'S BETS", W / 2, H * .14, H * .15, '#ffd23f', 'center'); [['Lift is late', '2/1'], ['Soup is tomato', '5/1'], ['Boss says "edge"', '1/9'], ['Rain by 3', 'EVS']].forEach(([a, b], i) => { chalk(g, a, W * .06, H * (.38 + i * .165), H * .11); chalk(g, b, W * .94, H * (.38 + i * .165), H * .11, '#8fe0ff', 'right'); }); }, 0, .34, .035, 0, { res: 420 }), C(.03, .03, .9, '#7a5236', 0, -.9, -.03, 6)); s.prop('odds', odds).at(1.75, .9, -.5);
    // the table they bet over
    s.add(G(C(.5, .5, .05, '#f4f1ec', 0, .72, 0, 24), C(.05, .05, .72, '#8a8d96', 0, 0, 0, 8), C(.3, .32, .03, '#8a8d96', 0, 0, 0, 16)).at(.15, 0, 1.0));
    s.add(PR.stool(-.42, .85, { c: '#e3a12e', h: .5 }), PR.stool(.72, .85, { c: '#e3a12e', h: .5 }), G(PR.plate(.14), S(.07, '#d9741f', 0, .05, 0, 0)).at(.0, .77, 1.05), PR.mug(.38, .77, .9, { c: '#2f6f62' }));
    // the queue: 23 of them on the first day, 9 the next
    const tray = () => B(.34, .03, .22, '#c8643c', 0, .5, .24);
    const q = N(23, i => { const row = Math.floor(i / 8), k = i % 8; const x = row % 2 ? -3.25 + k * .47 : .05 - k * .47; const e = s.extra(SPECS[(i * 3 + row) % 8], x, -1.95 + row * .72, row % 2 ? 90 : -90, {}); e.add(tray()); return e; });
    const four = N(4, i => { const e = s.extra(SPECS[[3, 1, 6, 0][i]], -.9 + i * .66, -.15 - (i % 2) * .3, 0, { act: 'cam' }); e.add(tray()); return e; });
    A.early = s.wt(4, 'They') - .05; A.owe = s.wt(5, 'owe') - .1; A.night = s.wt(7); A.mon = s.wt(8); A.last = s.wt(10) - .1;
    s.cams.open = { eye: [.3, 2.1, 6.3], look: [.1, 1.3, -.8], fov: 41 };
    s.cams.queue = { eye: [1.6, 5.3, 3.6], look: [-1.55, .55, -1.3], fov: 39, deep: 20 };
    s.cams.debt = { eye: [.2, 1.9, 5.6], look: [.7, 1.35, -1.2], fov: 40, deep: 20 };
    s.cams.night = { eye: [1.9, 1.7, 3.8], look: [-.55, 1.7, -2.2], fov: 42, deep: 20 };
    s.cams.menu = { eye: [MX + .5, 1.9, MZ + 6.0], look: [MX, 2.3, MZ], fov: 32, deep: 30 };
    const L = s.lk, day = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb] };
    return (t, c) => {
      const night = t >= A.night - .05 && t < A.mon - .05 || t >= A.last;
      L.key = night ? [.42, .48, .82] : day.key; L.sky = night ? [.24, .28, .46] : day.sky; L.bgt = night ? [.04, .05, .14] : day.bgt; L.bgb = night ? [.1, .12, .26] : day.bgb;
      const n = t < s.wt(4) - .05 ? 23 : t < s.wt(5) - .05 ? 9 : t < A.night - .05 ? 0 : night ? 0 : 5;
      q.forEach((e, i) => e.visible = i < n);
      const debt = t >= s.wt(5) - .05 && t < s.wt(5, 'two') - .1; four.forEach(e => e.visible = debt);
      const count = t >= s.wt(2, 'queue') - .1 && t < s.wt(2, 'pay') - .1 || t >= s.wt(3, 'There') - .1 && t < s.wt(4) - .05 || t >= s.wt(4, 'There') - .1 && t < s.wt(4, 'They') - .1; s.P.t.root.visible = !night && !count; s.P.y.root.visible = !count;
      odds.visible = t >= s.wt(6) - .1 && t < A.night - .05;
    };
  },
  shots: `
1 cam open push | t:smug+offer, y:sus | #thud:.5
.@lunch two t,y push | y:think+chin | #ding
2 cu t push | t:smug+point | #tick
.@queue cam queue long | - | #whoosh
.@pay two t,y | t:proud+pointcam, y:nerv |
3 cu y push | y:proud+pointup | pop:12~yellow~330~240@twelve ; #ding@twelve
.@There cam queue push | t:smug+cross | cnt:1~23~~.9 ; #count ; #wrong@three
4 two t,y | y:focus+pointup, t:smug+nod | pop:30~yellow~330~240@thirty ; #tick
.@There cam queue push | - | pop:9~white~330~260@nine ; #wah@nine
.@They ins when d1.25 push | - | #alarm:.5
5 cam debt push | y:shock+headhold, t:laugh+hips | #cash@owe ; #tick@four
.@two cu y push | y:tired+think |
6 ins odds d1.35 push | - | #ding
.@Two cu t push | t:smug+chin | #tick
.@faster two t,y push | t:smug+pointcam, y:flat+rest | #thud
7 cam night push | y:focus+phone+stand+at>.55/-.95/-8 | #clock
.@Forty cam menu long | - | #level
8 cam open push | y:flat+rest+sit+at>.72/.85/-38, t:smug+offer | #door
.@price cu y crash | y:smug+pointup | pop:2 SECONDS~yellow~330~170@two ; #right@two
9 two t,y | t:nerv+scratch, y:smug+cross |
.@never cam open push | t:worry+stand+walk>-2.6/.9~1.6 | #slide
10 cam menu long | - | #ding
.@Forty cam menu long d1.02 | - | #tick
`,
};
export default D;
