// NB12: day 1 at Citadel. You're in the head of trading's chair; the floor's video wall runs the 1v1 for it.
import { PR, G, B, R, C, S, T, rod, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, eo, eio, shade, stkLogo } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const SW = 2.4, SH = 2.6, SY = 2.5, SZ = -3;   // the video wall: bottom edge, depth
const D = {};
D.NB12 = {
  mood: 'office', look: { key: [1.18, 1.08, .98], sky: [.42, .48, .66], ground: [.24, .24, .32], bgt: [.10, .14, .26], bgb: [.20, .26, .42], vig: .45 },
  title: 'DAY 1 AT CITADEL.\n*WRONG CHAIR.*', music: 'tense*.8',
  end: { mode: '1v1', who: 'y,h', arm: ['hips', 'cross'], x: ['smug', 'flat'] }, stk: { names: ['You', 'Him'], s: [35, 34] },
  cast: {
    y: ['s2 h:curtain/brown t:shirt/sky l:char f:black lan:royal/CITADEL', 0, .02, 0, { base: 'sit', seat: .6, to: 'cam' }],
    h: ['s4 h:slick/grey t:suit/navy/white/navy l:navy f:black b:1.13 w:1.18 lan:royal/CITADEL mo:grey', .78, -.75, -8, { arm: 'cross', x: 'flat', to: 'y' }],
  },
  set(s) {
    // carpet tiles, the far wall with two banks of market screens, strip lights
    s.add(PR.floor(20, 16, '#39415a'), ...N(19, i => B(.015, .004, 16, '#2a3046', -9 + i, 0, 0, { cast: false })), ...N(15, i => B(20, .004, .015, '#2a3046', 0, 0, -7 + i, { cast: false })));
    s.add(PR.wall(20, 7, '#1a2038', 0, -7.2));
    for (const side of [-1, 1]) for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s.add(G(B(1.26, .8, .06, '#0a0d18', 0, -.04, 0), texq(1.16, .7, PR.chart({ seed: 3 + r * 7 + c + (side > 0 ? 40 : 0), c: (r + c) % 3 ? '#4be08a' : '#ff6a6a', live: 0 }), 0, .36, .035, 0, { glow: 1, res: 120 })).at(side * (1.9 + c * 1.34), 1.0 + r * .9, -7.1));
    // a ticker strip over the lot
    s.add(sign('CITADEL', 2.4, .55, { bg: '#ffffff', c: '#0b2a5b', d: .08 }, -3.4, 5.1, -7.0), sign('CITADEL', 2.4, .55, { bg: '#ffffff', c: '#0b2a5b', d: .08 }, 3.4, 5.1, -7.0));
    // rows of desks, screens back to us, a trader behind each
    const tr = [];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = -3.75 + i * 1.5 + (r ? .3 : 0), z = -3.9 - r * 1.5; if (!r && abs(x) < 1.0) continue;
      s.add(B(1.3, .06, .6, '#c9ccd4', x, .72, z), B(.06, .72, .5, '#5a6078', x - .6, 0, z), B(.06, .72, .5, '#5a6078', x + .6, 0, z));
      for (const q of [-.3, .3]) s.add(G(B(.5, .34, .04, '#0d1018', 0, .08, 0), B(.4, .02, .005, '#2f8fff!', 0, .14, .024), B(.05, .1, .05, '#3a3d48')).at(x + q, .78, z + .12));
      tr.push(s.extra(['s1 h:crop/black t:shirt/white l:char', 's5 h:bun/brown t:shirt/sky l:navy', 's3 h:side/blond t:sweater/navy l:char', 's6 h:buzz/black t:shirt/white l:slate', 's2 h:pony/ginger t:blazer/slate l:char'][(i + r * 2) % 5], x, z - .5, 0, { y: -.05 })); }
    // the chair: tall oxblood leather, brass studs, gold finials
    const leg = N(5, i => G(B(.07, .05, .46, '#d9a92f', 0, .07, .23), S(.055, '#1b1626', 0, .05, .45, 1)).ry(i * TAU / 5 + .3));
    const chair = G(...leg, C(.06, .08, .42, '#d9a92f', 0, .08, 0, 10), R(.7, .12, .62, '#7e1f2c', 0, .48, 0, .05), R(.74, 1.22, .15, '#7e1f2c', 0, .52, -.34, .09),
      R(.56, 1.0, .05, '#932838', 0, .66, -.27, .05), ...N(9, i => S(.022, '#e0b23a', -.32 + i * .08, 1.68, -.255, 0)), ...[-1, 1].flatMap(q => [R(.14, .09, .5, '#6a1824', q * .41, .8, -.04, .04), B(.07, .28, .07, '#d9a92f', q * .41, .54, .14), S(.075, '#e0b23a', q * .37, 1.82, -.34, 1), S(.05, '#e0b23a', q * .41, .86, .22, 1)]));
    s.prop('chair', chair);
    s.add(PR.spot(0, 5.2, .2, 0, 0, '#ffe8b0', { op: .07, r: .9 }), C(1.0, 1.0, .02, '#4a5578', 0, 0, 0, 32));
    // left: whose chair it is. right: the timer
    const st = (x, z) => G(C(.3, .3, .04, '#c9ccd4', 0, .76, 0, 18), C(.035, .035, .76, '#8a8d96', 0, 0, 0, 8), C(.22, .24, .03, '#8a8d96', 0, 0, 0, 14)).at(x, 0, z);
    s.add(st(-1.05, .25), st(1.05, .25));
    const plate = G(B(.62, .2, .06, '#b88a22', 0, -.01, 0), sign('HEAD OF\nTRADING', .58, .2, { bg: '#f0cc62', c: '#1b1626', font: 'InterX', d: .004 }, 0, .2, .035)); s.prop('plate', plate).at(-1.05, .8, .25);
    s.add(PR.mug(-1.28, .8, .1, { c: '#1b1626' }));
    const timer = G(R(.52, .26, .14, '#15161d', 0, 0, 0, .03)); const A = {};
    const dg = PR.digi(t => { const q = t - A.timer; return '0:' + String(Math.max(0, 45 - Math.floor(Math.max(0, q) * 9))).padStart(2, '0'); }, .46, .2, 0, .13, .08, 0, { c: '#ff4b3a' }); timer.add(dg); s.prop('timer', timer).at(1.05, .8, .25);
    // the video wall, hung over the floor: the firm, then the duel
    const draw = (g, w, h, t) => {
      if (t < A.duel) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); block(g, 'CITADEL', w * .08, h * .6, w * .84, h * .24, { font: 'InterX', c: '#0b2a5b' }); block(g, 'TRADING FLOOR', w * .12, h * .87, w * .76, h * .08, { font: 'InterB', c: '#0b2a5b' }); return; }
      const him = 34 * eo(cl((t - A.him) / .35)), me = 35 * eo(cl((t - A.me) / .35)), done = t >= A.me + .4, k = eo(.5);
      screen(g, w, h, '1v1', done ? 9 : .5, { names: ['You', 'Him'], d: 1, s: done ? [35, 34] : [Math.max(.001, me) / k, Math.max(.001, him) / k], title: 'Play a 1v1' });
    };
    const face = texq(SW, SH, draw, 0, SH / 2, .06, 0, { glow: 1, dyn: 1, res: 300 });
    const vw = G(R(SW + .14, SH + .14, .09, '#0a0d18', 0, -.07, 0, .04), face); vw.position.set(0, SY, SZ); s.prop('vw', vw);
    s.add(...[-.9, .9].map(x => C(.025, .025, 3, '#8a8d96', x, SY + SH, SZ, 6)), stkLogo(1.0, 0, SY - .2, SZ + .02, 0, { bg: '#2f5bff' }));
    A.stand = s.wt(2, 'standing') - .15; A.duel = s.wt(7) - .1; A.timer = s.wt(9, 'timer') - .2; A.him = s.wt(9, 'thirty') - .05; A.me = s.wt(9, 'thirty#2') - .05;
    s.cams.open = { eye: [.25, 2.0, 6.3], look: [0, 2.05, -.6], fov: 40 };
    s.cams.vw = { eye: [0, 2.3, 5.6], look: [0, 3.22, SZ], fov: 32, deep: 30 };
    s.cams.floor = { eye: [-2.9, 2.7, 4.6], look: [.1, 1.15, -1.2], fov: 40, deep: 20 };
    s.cams.behind = { eye: [-1.0, .85, 3.5], look: [.35, 1.6, -.5], fov: 38 };
    s.cams.day2 = { eye: [2.5, 1.9, 4.3], look: [0, 1.25, -.4], fov: 36 };
    return (t, c) => {
      s.P.h.root.visible = t >= A.stand;
      timer.visible = !c.line(11);
    };
  },
  shots: `
1 cam open push | y:smile+sit | #thud:.5
.@wrong cu y push | y:nerv | #squeak
2 ins plate d1.5 push | - | #ding
.@standing cam behind push | h:flat+cross, y:scared+look>up | #sting
3 cu h push | h:sus+tilt | #heart
4 two y,h | y:worry+look>up, h:flat+look>y | #tick
.@everyone's cam floor long | crowd:y | #whoosh
5 cu y push | y:smug+chin+nod |
6 low h orbit long f30 | h:evil+cross+chinup | #gong
7 cu h push | h:smug+pointcam |
.@Mental cam vw long | - | #whoosh ; #level@Winner
8 cam floor crash | crowd:jump+y, y:shock, h:smug | #gasp
9 cam day2 long | y:focus+phone, h:focus+phone, crowd:still+y | pop:…~white~330~120
.@Someone ins timer d1.5 push | - | #clock
.@He cam vw long | - | #count ; #count@thirty#2 ; #right@thirty#2
.@You've cu y push | y:smug+cross | pop:SINCE SEPTEMBER~yellow~330~110@September ; #ding@September
10 cu h | h:sad+down | #wah:.5
11 cam day2 push | y:happy+sip, h:flat+at>1.7/-.7/-35+look>y | pop:DAY 2~yellow~330~170 ; #bird
.@Nobody cam floor long | y:think+look>cam, crowd:turnL | pop:YOUR DESK?~white~330~120@desk
12 cam vw long | - | #ding
.@One cam vw push d.93 | - | #tick
`.replace('#bird', '#pop'),
};
export default D;
