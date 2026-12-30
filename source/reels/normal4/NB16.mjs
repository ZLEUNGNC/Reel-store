// NB16: the night before the Optiver test. One bedroom at night: the desk, the clock, sheep counted over the bed, somebody at the door.
import { PR, G, B, R, C, S, T, D as Disc, sign, texq, block, rod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const LX = 20;   // the laptop, close up
const FIRM = { firm: 'Optiver', drills: ['Mental Maths', 'Sequences', 'Probability'] };

const D = {};
D.NB16 = {
  mood: 'nightin', look: { key: [1.2, .96, .72], sky: [.42, .44, .66] },
  title: 'THE NIGHT BEFORE THE\n*OPTIVER TEST*', music: 'tense*.6',
  end: { mode: 'firms', who: 'y,s', arm: ['shrug', 'cross'], x: ['tired', 'smile'] }, stk: FIRM,
  cast: {
    y: ['s2 h:mop/brown t:hoodie/slate l:shorts/black f:white hat:cap/navy/Optiver firm:Optiver', -.1, -.42, 0, { base: 'sit', seat: .48, to: 'cam', arm: 'desk' }],
    s: ['s3 h:bun/ginger t:robe/lilac/white l:char f:white lash', 2.05, -1.55, -25, { to: 'y', arm: 'cross' }],
  },
  set(s) {
    const A = {};
    // ---- the room
    s.add(PR.floor(9, 8, '#5a4636').at(.3, 0, 0), ...N(16, i => B(.015, .004, 8, '#46362a', -3.6 + i * .52, 0, 0, { cast: false })), B(3.4, .02, 2.0, '#31566b', .1, 0, .1));
    s.add(PR.wall(8.6, 5, '#3f4a78', .3, -2.5), B(8.6, .14, .06, '#d8d4e8', .3, 0, -2.42));
    s.add(PR.win(-1.75, 2.05, -2.42, 0, { w: .9, h: 1.1, night: 1, city: 1 }), S(.11, '#f4f1d8!', -1.55, 2.35, -2.36, 1), ...[-1, 1].map(q => B(.3, 1.45, .06, '#7a3b5a', -1.75 + q * .62, 1.28, -2.36)));
    // the bed behind the desk
    s.add(G(R(2.9, .34, .9, '#6b4a30', 0, 0, 0, .04), R(2.8, .2, .84, '#e8e6f4', 0, .34, 0, .09), R(1.9, .08, .88, '#2f5bff', .42, .5, 0, .04), R(.55, .16, .6, '#ffffff', -1.05, .5, 0, .07), B(.12, .95, .94, '#6b4a30', -1.5, 0, 0), B(.12, .65, .94, '#6b4a30', 1.5, 0, 0)).at(-.15, 0, -1.9));
    // door, the light from the landing
    s.add(B(1.02, 2.2, .03, '#ffd9a0!', 2.05, 0, -2.42));
    const door = PR.door(2.56, 0, -2.36, 0, { w: 1.02, h: 2.2, c: '#8a6a4f' }); door.scale.x = -1; s.add(door);
    const shut = B(1.02, 2.2, .05, '#8a6a4f', 2.05, 0, -2.34); s.prop('shut', shut);
    // ---- the desk, the lamp, the cans
    s.add(R(1.9, .06, .66, '#a5744a', 0, .68, .18, .02), ...[-.9, .9].map(x => B(.07, .68, .6, '#7a5236', x, 0, .18)), PR.chair(-.1, -.5, { c: '#23252f' }));
    s.prop('lamp', PR.lampD(-.72, .74, .12, { c: '#e0383e' }));
    const can = (c, x, z, ry = 0, lie) => { const g = G(C(.052, .052, .19, c, 0, 0, 0, 12), C(.046, .046, .012, '#c9ccd4', 0, .19, 0, 12), sign('VOLT', .085, .075, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .004 }, 0, .095, .054)); if (lie) g.rz(PI / 2); g.position.set(x, .74 + (lie ? .052 : 0), z); g.rotation.y = ry; return g; };
    s.add(can('#2f9d55', .42, .34, -.2), can('#2f5bff', .58, .22, .15), can('#2f9d55', .72, .36, -.3), can('#b5283a', .5, .0, 0), can('#6a3fa0', -.5, .38, .4, 1));
    s.add(G(R(.46, .02, .3, '#c9ccd4', 0, 0, 0, .006), G(R(.46, .3, .014, '#c9ccd4', 0, -.01, 0, .006), Disc(.035, '#ffffff', 0, .14, -.012, 16).ry(PI)).at(0, .02, .15).rx(.3)).at(.08, .74, .34));
    // the wall: tomorrow, and the clock
    const note = sign('OPTIVER TEST\nTOMORROW 9AM', 1.45, .62, { bg: '#fffdf7', c: '#1b1626', font: 'InterX', d: .02 }, 0, 2.1, -2.42); s.add(note);
    const clock = PR.digi(t => t >= s.wt(9) ? '3:12' : t >= s.wt(8) ? '2:00' : t >= s.wt(5) ? '1:00' : t >= s.wt(3) ? '12:00' : t >= s.wt(2) ? '11:00' : '10:47', 1.05, .46, 0, 2.78, -2.4, 0, { c: '#ff4b3a' }); s.prop('clock', clock);
    // ---- the sheep, counted in sevens
    const num = ['7', '14', '21', '28'];
    const flock = num.map((n, i) => { const g = G(PR.sheep({ seed: i + 2 }), ...[[-.2, -.3, .17], [.05, -.34, .21], [.26, -.3, .15]].map(([x, y, r]) => S(r, '#8f9be0', x, y, 0, 1)), sign(n, .42, .3, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .02 }, 0, 1.08, .3)); s.add(g); return g; });
    const asker = G(PR.sheep({ seed: 9 })); s.prop('asker', asker);
    const ask = G(sign('18% of 250?', .95, .34, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .02 })); s.prop('ask', ask);
    const ans = sign('= 45 ✓', .95, .34, { bg: '#4be08a', c: '#0e1330', font: 'InterX', d: .02 }); s.prop('ans', ans);
    // ---- the sum nobody should do at 2 a.m.
    const sum = texq(1.3, .92, (g, W, H, t) => { g.fillStyle = '#fff59a'; g.fillRect(0, 0, W, H); const c = '#1b1626'; block(g, 'IF I DROP OFF NOW', W * .05, H * .06, W * .9, H * .2, { font: 'InterX', c }); block(g, '2:00 → 7:00', W * .05, H * .34, W * .9, H * .24, { font: 'Marker', c }); if (t >= A.much) block(g, '= 5 HOURS', W * .05, H * .66, W * .9, H * .27, { font: 'Marker', c: '#c8202f' }); }, 0, 0, 0, 0, { res: 330, dyn: 1, glow: 1 });
    const sumG = G(sum); sumG.position.set(.05, 2.08, -.7); s.add(sumG);
    // ---- the laptop, close: the real screen
    s.add(PR.floor(6, 5, '#241c2e').at(LX, -.9, 0), PR.wall(6, 6, '#232a4a', LX, -1.2, 0, { y: -.9 }), R(2.6, .1, 1.1, '#a5744a', LX, -.1, .1, .03), PR.spot(LX - 1.2, 2.9, .2, LX - .5, 0, '#fff0c0', { op: .08 }));
    let which = 'oa';
    const face = texq(1.42, 1.86, (g, W, H, t) => { if (which === 'oa') screen(g, W, H, 'oa', Math.max(0, t - A.test) * .35, { of: 80, n0: 1, clock: 480, rate: 14, lab: 'Optiver OA prep' }); else screen(g, W, H, 'firms', Math.max(0, t - A.firm), { ...FIRM }); }, 0, .98, .05, 0, { glow: 1, dyn: 1, res: 420 });
    const lap = G(R(1.52, 1.98, .08, '#c9ccd4', 0, -.01, 0, .05), face, R(1.6, .07, .62, '#c9ccd4', 0, -.06, .32, .02), ...N(40, i => B(.11, .012, .075, '#23252f', -.66 + (i % 10) * .147, .01, .14 + Math.floor(i / 10) * .11))); lap.position.set(LX, .06, -.1); s.add(lap);
    s.add(...[[-.98, .3, '#2f9d55'], [.98, .2, '#2f5bff'], [1.1, .45, '#b5283a']].map(([x, z, c]) => G(C(.09, .09, .34, c, 0, 0, 0, 12), C(.08, .08, .02, '#c9ccd4', 0, .34, 0, 12)).at(LX + x, 0, z)));
    A.much = s.wt(8, 'much') - .05; A.test = s.wt(1, 'Eighty') - .1; A.firm = s.wt(10, 'OA') - .2; A.sum = s.wt(8, "You've") - .05;
    const hop = [s.wt(4, 'Seven'), s.wt(4, 'Fourteen'), s.wt(4, 'Twenty'), s.wt(4, 'eight')];
    s.cams.open = { eye: [.7, 1.95, 4.8], look: [0, 1.6, -.8], fov: 40 };
    s.cams.clock = { eye: [.6, 1.6, 2.6], look: [.62, 2.22, -2.4], fov: 33 };
    s.cams.sheep = { eye: [0, 1.6, 4.6], look: [0, 1.72, -.9], fov: 40 };
    s.cams.ask = { eye: [-.4, 1.6, 4.3], look: [.22, 1.45, 0], fov: 36 };
    s.cams.sum = { eye: [-.2, 1.65, 4.2], look: [.05, 1.6, -.5], fov: 34 };
    s.cams.mum = { eye: [.6, 1.6, 2.9], look: [1.65, 1.35, -1.6], fov: 34 };
    s.cams.scr = { eye: [LX, 1.25, 4.7], look: [LX, .72, 0], fov: 32 };
    return (t, c) => {
      let cam = ''; for (const q of s.cuts) if (q.t <= t) cam = q.cam;
      lap.visible = /^cam scr/.test(cam); which = t >= s.wt(10) - .1 ? 'firm' : 'oa';
      // sheep hop in from the left, each to its own place on the bed, and stay
      const flockOn = t >= s.wt(3, 'sheep') - .1 && t < s.wt(5) - .05;
      flock.forEach((g, i) => { const k = cl((t - hop[i] + .35) / .55); g.visible = flockOn && k > 0; const x1 = -.78 + i * .52; g.scale.setScalar(.78); g.position.set(lerp(-2.4, x1, k), 2.02 + .4 * sin(PI * k) + (k >= 1 ? .03 * sin(t * 3 + i * 2) : 0), -.9); g.rotation.y = lerp(PI / 2, 0, cl((k - .75) / .25)); });
      const aq = t >= s.wt(5, 'A') - .1 && t < s.wt(7, 'Now') - .05; const k = eo((t - s.wt(5, 'A') + .1) / .8);
      asker.visible = aq; asker.position.set(lerp(2.0, .66, k), .74, .2); asker.rotation.y = lerp(-PI / 2, -.35, k); asker.scale.setScalar(.85);
      ask.visible = aq && t >= s.wt(5, 'eighteen') - .1; ask.position.set(.3, 2.0, .2);
      ans.visible = aq && t >= s.wt(6) - .05 && t < s.wt(7) - .1; ans.position.set(.38, 1.62, .35);
      sumG.visible = t >= A.sum && t < s.wt(9) - .05; note.visible = !flockOn && !sumG.visible; clock.visible = !flockOn; clock.position.y = sumG.visible ? 3.02 : 2.78;
      s.P.s.root.visible = t >= s.wt(7) - .25; shut.visible = t < s.wt(7) - .3 || t >= s.wt(8) - .05;
    };
  },
  shots: `
1 cam open push | y:focus+desk | #clock
.@Eighty cam scr long | - | #tick ; #tick@Eight
2 cam clock push | y:smug+desk | #tick@midnight
.@You cu y push | y:smile+thumbs | #ding@midnight
3 cam sheep long | y:closed+desk | #clock ; #baa@sheep
4 cam sheep long | y:think+chin | #baa@Seven ; #baa@Fourteen ; #baa@Twenty
.@Was cam sheep long | y:worry+scratch | #squeak
5 cam ask long | y:sus+desk+look>asker | #baa@sheep ; #ding@fifty
6 cam ask long | y:star+pointup | #right
7 cam mum long | s:flat+cross, y:shock+look>s | #door ; #creak
.@Now cu s push | s:sus+pointcam>y | -
8 cam sum long | y:worry+chin+look>cam | #tick ; #ding@much ; #clock@drop
9 xcu y static | y:spiral+desk+look>cam | #flatline:.5
10 cu y push | y:sleep+desk+down | #snore
.@OA cam scr long | - | #pop ; #ding@SimplyTK
`,
};
export default D;
