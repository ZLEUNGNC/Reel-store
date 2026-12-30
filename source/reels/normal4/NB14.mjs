// NB14: day 1 at BlackRock. A walk down a street where every single thing has a BlackRock tag on it; the bus-stop advert is the CV rater.
import { PR, G, B, R, C, S, T, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eo, eio, back, shade } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const SW = 1.7, SH = 1.87, CVX = 22, CVY = 1.45, CVZ = -1.4;
const ST = { tech: 4, bank: 7.6, shop: 11.2, fuel: 14.8, cafe: 18.4 };
const D = {};
D.NB14 = {
  mood: 'day', look: { key: [1.24, 1.12, .96], sky: [.56, .62, .78], ground: [.32, .30, .30], bgt: [.46, .64, .92], bgb: [.86, .91, .98] },
  title: 'DAY 1 AT BLACKROCK.\n*THEY OWN IT.*', music: 'quirky*.8', apron: false,
  end: { mode: 'cv', who: 'y,m', arm: ['shrug', 'cross'], x: ['nerv', 'smug'] }, stk: { from: 60, to: 91 },
  cast: {
    y: ['s2 h:mop/ginger t:shirt/white l:navy f:black txt:BlackRock', -.48, .25, 22, { to: 'm' }],
    m: ['s6 h:crop/black t:suit/char/white l:char f:black b:1.08 w:1.15 txt:BlackRock g', .55, .15, -24, { to: 'y' }],
  },
  set(s) {
    // pavement in flagstones, kerb and road in front, the City behind
    s.add(PR.floor(44, 6, '#c3c0b8').at(10, 0, -.7), ...N(44, i => B(.015, .004, 6, '#a7a49c', -11.5 + i, 0, -.7, { cast: false })), B(44, .06, .16, '#8a867e', 10, 0, 2.35), PR.floor(44, 7, '#55565e').at(10, -.02, 5.8), ...N(20, i => B(1, .004, .12, '#e8e2c8', -9 + i * 2.2, -.015, 4.2, { cast: false })));
    s.add(...N(16, i => PR.tower(-10 + i * 2.8, -9 - (i % 3), { h: 5 + (i * 5 % 4) * 1.4, c: ['#7f93b0', '#93a4bd', '#6c7f9c'][i % 3], seed: i })));
    // the tag: on everything
    const tags = [];
    const tag = (x, y, z, k = 1) => { const g = G(C(.006, .006, .26, '#3a3d48', 0, .15, 0, 4), R(.72, .36, .03, '#ffffff', 0, -.18, 0, .04), texq(.66, .28, (c, W, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); block(c, 'BlackRock', 0, 0, W, H, { font: 'InterX', c: '#000000' }); }, 0, 0, .02, 0, { res: 360 }), S(.025, '#1b1626', -.31, .11, .025, 0)); g.position.set(x, y, z); g.scale.setScalar(k); g.k = k; tags.push(g); s.add(g); return g; };
    const front = (x, w, c) => s.add(B(w, 4.2, .4, c, x, 0, -2.6), B(w + .1, .18, .5, shade(c, .7), x, 4.2, -2.6));
    // 0: the office
    front(0, 3.3, '#2b2f3a'); s.add(B(2.3, 2.0, .05, '#9fc3d6', 0, 0, -2.38), ...[-.58, 0, .58].map(x => B(.05, 2.0, .06, '#c9ccd4', x, 0, -2.36)), sign('BlackRock', 2.3, .56, { bg: '#ffffff', c: '#000000', font: 'InterX', d: .08 }, 0, 2.55, -2.3));
    // 1: big tech
    front(ST.tech, 3.4, '#e8e9ee'); s.add(sign('BIG TECH', 2.5, .5, { bg: '#1b1626', c: '#8fe0ff', font: 'InterX', d: .08 }, ST.tech, 3.2, -2.3), ...N(3, i => G(B(.72, .5, .06, '#15161d'), B(.62, .4, .01, ['#3f7ae0', '#8b4fe0', '#2f9d8f'][i] + '!', 0, .05, .035), B(.1, .12, .08, '#c9ccd4', 0, -.12, 0)).at(ST.tech - .85 + i * .85, 1.0, -2.3)), B(2.8, .1, .5, '#c9a06a', ST.tech, .78, -2.2));
    // 2: the bank
    front(ST.bank, 3.4, '#d9cdb0'); s.add(sign('BANK', 2.2, .56, { bg: '#24346b', c: '#f4e6c0', font: 'InterX', d: .08 }, ST.bank, 3.2, -2.26), ...[-1.25, -.55, .55, 1.25].map(x => G(C(.14, .16, 2.5, '#f4efe0', 0, .12, 0, 14), B(.4, .12, .4, '#f4efe0'), B(.4, .14, .4, '#f4efe0', 0, 2.6, 0)).at(ST.bank + x, 0, -2.2)), B(.8, 1.7, .05, '#5a3420', ST.bank, 0, -2.38));
    // 3: the supermarket
    front(ST.shop, 3.4, '#4f8a5a'); s.add(sign('SUPERMARKET', 2.9, .5, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .08 }, ST.shop, 3.2, -2.3), B(2.6, 1.7, .05, '#cfe6ff', ST.shop, .35, -2.38), ...N(2, r => G(B(2.4, .07, .45, '#8a5a34', 0, 0, 0), ...N(12, i => S(.1, ['#e0383e', '#f0a030', '#ffd23f', '#6fae3a'][(i + r) % 4], -1.05 + i * .19, .14, .05, 1))).at(ST.shop, .6 + r * .55, -2.15)));
    // 4: energy: a petrol pump under a canopy
    front(ST.fuel, 3.4, '#aab4c2'); s.add(sign('ENERGY', 2.4, .56, { bg: '#e0383e', c: '#ffffff', font: 'InterX', d: .08 }, ST.fuel, 3.2, -2.3), G(R(.66, 1.5, .45, '#e0383e', 0, 0, 0, .08), B(.46, .34, .02, '#10131c', 0, 1.0, .23), B(.36, .08, .02, '#4be08a!', 0, 1.14, .245), R(.1, .3, .12, '#1b1626', .4, .75, .05, .03)).at(ST.fuel + .35, 0, -1.9));
    // 5: the coffee place
    front(ST.cafe, 3.4, '#8a5236'); s.add(sign('COFFEE', 2.2, .5, { bg: '#f4e6d0', c: '#3b2417', font: 'InterX', d: .08 }, ST.cafe, 3.2, -2.3), B(2.3, 1.7, .05, '#ffdf9e', ST.cafe, .3, -2.38), ...N(9, i => B(.34, .08, .7, i % 2 ? '#f4f1ec' : '#c8322b', ST.cafe - 1.36 + i * .34, 2.3, -2.05).rx(.3)), PR.table(.7, .6, .74, '#c98a4a', { x: ST.cafe + .55, z: -1.55 }), PR.cup(ST.cafe + .5, .74, -1.5), PR.cup(ST.cafe + .72, .74, -1.62));
    // the tags on the shops
    const big = { tech: tag(ST.tech + .2, 2.45, -1.75, 1.35), bank: tag(ST.bank + .2, 2.45, -1.75, 1.35), shop: tag(ST.shop + .2, 2.45, -1.75, 1.35), fuel: tag(ST.fuel + .3, 2.05, -1.4, 1.35), cafe: tag(ST.cafe + .2, 2.2, -1.5, 1.35) };
    // and on every other thing: lamp posts, bins, a car, a tree, a pigeon, strangers, a cloud
    for (const [i, x] of [2.0, 5.8, 9.4, 13, 16.6, 20.2].entries()) { s.add(PR.post(x, -1.9, { h: 2.9 })); tag(x + .1, 2.05 - (i % 2) * .3, -1.7, .7); }
    s.add(PR.bin(1.35, -1.0, { c: '#2f6f4a' }), PR.car(-2.6, 3.3, { c: '#2a54e8', ry: PI / 2 }), PR.tree(-2.4, -1.6, { h: 2.8 }), PR.car(13, 3.4, { c: '#e3a12e', ry: PI / 2 }));
    tag(1.35, .62, -.72, .55); tag(-2.0, 1.9, -1.0, .8); tag(-2.3, 1.2, 4.0, .9); tag(13.2, 1.2, 4.1, .9);
    const pig = G(S(.13, '#8f9ab0', 0, .14, 0, 1).sc(.85, .8, 1.3), S(.07, '#8f9ab0', 0, .28, .12, 1), C(0, .018, .06, '#f0a030', 0, .27, .2, 4).rx(PI / 2)); s.add(pig.at(1.0, 0, .9).ry(-.6)); tag(1.0, .47, 1.05, .3);
    for (const [spec, x, z, y] of [['s4 h:bob/brown t:dress/teal l:char', -1.9, -.9, 30], ['s1 h:side/blond t:hoodie/rust l:slate', 2.7, -1.0, 10], ['s5 h:bun/black t:sweater/pink l:navy', 9.5, -1.15, -10], ['s3 h:curly/brown t:puffer/forest l:char', 16.5, -1.0, 15]]) { s.extra(spec, x, z, y, {}); tag(x + .12, 1.95, z + .25, .5); }
    s.add(PR.cloud(1.2, 4.9, -5, 1.3)); tag(1.2, 4.6, -4.4, 1.2); s.add(PR.cloud(22.8, 4.2, -4, 1.0)); tag(22.8, 3.95, -3.5, 1.0);
    // the bus stop: the advert is the CV rater
    const A = {};
    const draw = (g, w, h, t) => { screen(g, w, h, 'cv', t < A.count ? 0 : t - A.count, { from: 60, to: 91, lines: ['Add a number', 'Lead with a verb', 'Cut "hard-working"'] }); };
    const face = texq(SW, SH, draw, 0, SH / 2, .06, 0, { glow: 1, dyn: 1, res: 300 });
    const ad = G(R(SW + .14, SH + .14, .09, '#1b1d26', 0, -.07, 0, .04), face); ad.position.set(CVX, CVY, CVZ); s.prop('ad', ad);
    s.add(...[-1.05, 1.05].map(x => B(.09, 3.65, .09, '#c8202f', CVX + x, 0, CVZ - .08)), R(2.5, .12, .9, '#c8202f', CVX, 3.6, CVZ + .1, .04), B(2.0, .06, .06, '#c8202f', CVX, .9, CVZ - .08), sign('BUS STOP', .9, .24, { bg: '#ffffff', c: '#c8202f', font: 'InterX', d: .05 }, CVX, 3.9, CVZ + .5));
    tag(CVX + .85, 3.5, CVZ + .6, .75);
    A.count = s.wt(9, 'sixty') - .1;
    const hit = { tech: s.wt(2, 'tech') - .1, bank: s.wt(2, 'banks') - .1, shop: s.wt(2, 'supermarkets') - .1, fuel: s.wt(4, 'energy') - .1, cafe: s.wt(6, 'coffee') - .1 };
    const st = (n, x, y = 1.85) => { s.cams[n] = { eye: [x + .4, 1.9, 5.3], look: [x, y, -1.8], fov: 40, deep: 20 }; };
    for (const [n, x] of Object.entries(ST)) st(n, x);
    s.cams.open = { eye: [.25, 1.9, 5.9], look: [0, 1.8, -1], fov: 40, deep: 20 };
    s.cams.street = { eye: [-2.6, 4.3, 6.6], look: [8.5, 1.3, -2], fov: 42, deep: 40 };
    s.cams.ad = { eye: [CVX + .25, 1.9, CVZ + 6.4], look: [CVX, 2.1, CVZ], fov: 32, deep: 30 };
    s.cams.stop = { eye: [CVX + .2, 1.9, 6.0], look: [CVX, 1.7, -.8], fov: 40, deep: 20 };
    return (t, c) => {
      tags.forEach((g, i) => { g.rotation.z = .09 * sin(t * 2.2 + i * 1.3); g.scale.setScalar(g.k); });
      for (const [n, g] of Object.entries(big)) { const q = t - hit[n]; if (q >= 0) { g.scale.setScalar(g.k * (1 + .35 * Math.exp(-q * 3) * abs(cos(q * 9)))); g.rotation.z += .35 * Math.exp(-q * 2) * sin(q * 11); } }
    };
  },
  shots: `
1 cam open push | y:smile+wave, m:smug+cross | #thud:.5
.@manager two y,m push | m:sus+offer, y:think+chin | #tick
2 cu y push | y:smug+pointup+at>.2/.25/0 |
.@big cam tech push | y:smug+present+at>3.45/-.3/12 | #ding
.@banks cam bank push | y:smug+point+at>7/-.3/12 | #ding
.@supermarkets cam shop push | y:smug+present+at>10.6/-.3/12 | #ding
3 two y,m push | m:flat+cross+at>11.6/.15/-25, y:shock+rest+at>10.45/.2/25 | #thud
4 cam fuel push | y:nerv+offer+at>14.3/-.3/12, m:flat+cross+at>15.5/-.2/-20 | #ding
5 cu m push | m:smug+nod | #thud
6 cam cafe push | y:sweat+pointL+at>17.8/-.3/12, m:flat+cross+at>19/-.2/-20 | #ding
7 cu m push | m:smug+chin |
8 cam street long | y:cringe+facepalm+at>3.2/.6/-20, m:flat+cross+at>4.3/.5/-20 | #whoosh ; cnt:0~10~TRILLION+~1.1~$ ; #count
.@You've cu y push | y:scared+facepalm | #wah
9 cam ad long | y:happy+fist+at>20.8/.2/35, m:flat+cross+at>23.3/-.1/-35 | #level@ninety ; #right@flagged
10 cu m push | m:sus+chin+at>22.6/.2/-20 | #tick
11 cu y push | y:smile+shrug+at>21.3/.3/20 | #ding@everywhere
12 cu m push | m:smug+nod | #gong:.6
13 cam ad long | y:happy+present+at>20.8/.2/35, m:smug+cross+at>23.3/-.1/-35 | #ding
.@tells cam ad long d.96 | - | #tick
`,
};
export default D;
