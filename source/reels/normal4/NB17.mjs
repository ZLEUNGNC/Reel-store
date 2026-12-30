// NB17: almost winning the 1v1. A lecture hall in rows, the phone held under the desk, a rival two seats up; then a week of nights and the same sum.
import { PR, G, B, R, C, S, T, D as Disc, sign, texq, block, rod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const UX = 24;   // under the desk
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

const D = {};
D.NB17 = {
  mood: 'office', look: { key: [1.16, 1.04, .94], sky: [.50, .52, .66] },
  title: 'WHEN YOU *ALMOST*\nWIN THE 1V1', music: 'phonk*.6',
  end: { mode: '1v1', who: 'hero,o', arm: ['hips', 'cross'], x: ['smug', 'flat'] }, stk: { names: ['You', 'Rival'], s: [36, 35] },
  cast: {
    hero: ['s3 h:curtain/black t:hoodie/orange l:navy f:white', -.2, -.45, 0, { base: 'sit', seat: .5, to: 'cam', arm: 'desk' }],
    o: ['s1 h:slick/blond t:sweater/teal l:char f:white g', .72, -1.85, -6, { base: 'sit', seat: .5, y: .5, to: 'hero', arm: 'desk' }],
  },
  set(s) {
    const A = {};
    // ---- the hall: three tiers of long desks climbing away, steps down one side
    s.add(PR.floor(12, 10, '#6d5a4c').at(0, 0, 1));
    s.add(...[1, 2, 3].map(i => B(8, .5 * i, 1.4, i % 2 ? '#7a6656' : '#6f5c4e', 0, 0, -.45 - i * 1.4, { cast: false })));
    for (let i = 0; i < 4; i++) { const y = i * .5, z = -.05 - i * 1.4; s.add(B(5.4, .07, .5, '#c8935a', -.1, y + .74, z), B(5.4, .5, .05, '#8a5a34', -.1, y + .24, z + .22), ...[-2.75, -.95, .95, 2.55].map(x => B(.07, .74, .4, '#5a3a24', x, y, z))); for (const x of [-1.6, -.2, 1.2]) s.add(B(.5, .5, .08, '#31566b', x, y + .48, z - .72), B(.46, .06, .4, '#31566b', x, y + .42, z - .52)); }
    s.add(PR.wall(10, 7, '#d8cdb8', 0, -6.0), B(10, .18, .1, '#8a5a34', 0, 2.55, -5.9));
    const sit = (spec, x, row, o = {}) => s.extra(spec, x, -.45 - row * 1.4, (o.yaw || 0), { y: row * .5 - .12, act: o.act || 'idle' });
    sit('s5 h:bun/black t:sweater/wine l:navy lash', -1.6, 0); sit('s2 h:mop/brown t:tee/green l:char', 1.2, 0, { act: 'sway' }); sit('s4 h:long/blond t:hoodie/lilac l:slate lash', -1.6, 1); sit('s6 h:buzz/black t:puffer/navy l:char', -.55, 1); sit('s1 h:curly/ginger t:shirt/forest l:brown', -1.3, 2); sit('s3 h:side/black t:tee/rust l:navy g', .2, 2); sit('s2 h:pony/brown t:sweater/cream l:char lash', 1.6, 2); sit('s4 h:crop/black t:hoodie/slate l:black', -.3, 3); sit('s5 h:afro/black t:tee/yellow l:navy', 1.3, 3);
    // the sum on the hall clock-board, and the week on the back wall
    const timer = PR.digi(t => t >= s.wt(2) ? '0:01' : '0:03', .9, .42, -.75, 3.05, -5.9, 0, { c: '#ff4b3a' }); s.prop('timer', timer);
    const days = texq(3.4, 1.7, (g, W, H, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, '1v1 EVERY NIGHT', 0, H * .03, W, H * .25, { font: 'InterX', c: '#1b1626' }); const n = Math.floor(cl((t - A.week) / 1.9) * 7.001); DAYS.forEach((d, i) => { const row = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4, w = W * .22, x = W * .045 + col * W * .233 + (row ? W * .117 : 0), y = H * (.32 + row * .33); g.fillStyle = i < n ? '#2f5bff' : '#e3e8ff'; rr(g, x, y, w, H * .29, H * .04); g.fill(); block(g, d, x, y + H * .01, w, H * .12, { font: 'InterB', c: i < n ? '#fff' : '#1b1626' }); if (i < n) block(g, '✓', x, y + H * .13, w, H * .15, { font: 'DejaVu Sans', c: '#ffd23f' }); }); }, 0, 0, .05, 0, { glow: 1, dyn: 1, res: 260 });
    const cal = G(R(3.55, 1.85, .08, '#5a3a24', 0, -.925, 0, .03), days); cal.position.set(0, 4.25, -5.86); cal.scale.setScalar(.68); s.add(cal);
    const cup = PR.cup(.22, .81, -.02, { c: '#f4f1ec' }); s.prop('cup', cup, [0, -.05, .03, 0, 0, 0, 1]);
    // ---- under the desk: the wood above, knees, two thumbs, the real 1v1 screen
    s.add(PR.floor(6, 5, '#2a2028').at(UX, -.7, 0), PR.wall(6, 6, '#1b1a2a', UX, -1.3, 0, { y: -.7 }), B(3.4, .3, 1.3, '#8a5a34', UX, 2.25, -.4), B(3.4, .06, .08, '#c8935a', UX, 2.25, .26));
    for (const q of [-1, 1]) s.add(G(R(.42, 1.5, .5, '#24346b', 0, 0, 0, .18)).at(UX + q * .96, -.7, -.15));
    const face = texq(1.2, 2.22, (g, W, H, t) => {
      const mode = t >= A.win ? 'win' : t >= A.lost ? 'lost' : 'tie';
      screen(g, W, H, '1v1', 9, { lab: mode === 'tie' ? 'Ranked 1v1' : mode === 'lost' ? 'Final score' : 'One week later', names: ['You', 'Rival'], s: mode === 'tie' ? [34, 35] : mode === 'lost' ? [34, 35] : [36, 35] });
      if (mode !== 'tie') return; const u = W / 400, top = 50 * u, by = top + (H - top) * .05 + 284 * u;
      g.fillStyle = '#fff'; g.fillRect(34 * u, by + 28 * u, W - 68 * u, 34 * u); g.fillStyle = '#e0383e'; g.font = `${22 * u}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3 seconds left', W / 2, by + 45 * u); }, 0, 0, .065, 0, { glow: 1, dyn: 1, res: 420 });
    const phone = G(R(1.29, 2.33, .1, '#15161d', 0, -1.165, 0, .09), face, ...[-1, 1].map(q => G(R(.26, .7, .3, '#e8b58a', 0, -.35, 0, .12), R(.16, .34, .14, '#e8b58a', -q * .1, .12, .14, .07).rz(q * .5)).at(q * .74, -.75, 0))); phone.position.set(UX, 1.05, 0); s.add(phone);
    A.lost = s.wt(4, 'first') + .25; A.win = s.wt(10) - .1; A.week = s.wt(7, 'week') - .05;
    s.cams.scr = { eye: [UX, 1.3, 5.2], look: [UX, .93, 0], fov: 32 };
    s.cams.hall = { eye: [-.9, 2.5, 4.6], look: [.15, 1.35, -1.3], fov: 40 };
    s.cams.both = { eye: [-1.5, 2.1, 3.4], look: [.25, 1.45, -1.1], fov: 38 };
    s.cams.cal = { eye: [.1, 3.1, 2.4], look: [0, 3.25, -5.9], fov: 33 };
    s.cams.side = { eye: [2.1, 1.7, 2.6], look: [-.2, 1.2, -.4], fov: 34 };
    return (t, c) => {
      let cam = ''; for (const q of s.cuts) if (q.t <= t) cam = q.cam;
      phone.visible = /^cam scr/.test(cam); phone.position.y = 1.05 + .008 * sin(t * 11);
      days.visible = t >= s.wt(7) - .2; cal.visible = days.visible; timer.visible = t < s.wt(4);
    };
  },
  shots: `
1 cam scr long | - | #clock ; #tick@Thirty
.@got cu hero push | hero:sweat+desk | #heart
2 cam hall push | hero:focus+desk | pop:17 × 6~yellow~430~170@Seventeen ; #sting@Seventeen
3 xcu hero static | hero:think+chin+up | #tick ; #tick@oh
.@two cu hero push | hero:star+pointup | #ding
4 cu hero crash | hero:focus+typefast | #typefast
.@timer cam both push | o:smug+look>hero, hero:shock+look>o | #typefast
.@first cu o crash | o:smug+pointcam | #click ; #stamp
5 cam scr long | - | #wrong ; #wah@question
6 ms hero push | hero:sad+headhold+down | #sad
.@seventeen xcu hero crash | hero:rage+fist | #thud ; #thunder:.5
7 cam cal long | - | #tick@week ; #typefast@1v1s ; #ding@night
8 cam side push | hero:flat+desk | #tick
.@He cu hero push | hero:closed+sip+hold=cup+look>up | #whoosh
9 cu hero push | hero:smug+desk+drop+look>cam | #right
10 cam scr long | - | #fanfare@wins
11 cu o push | o:sus+cross+look>hero | #squeak
12 cu hero crash | hero:smug+pointcam+look>o | #boom:.6
13 cam scr long | - | #ding ; #right@mates
`,
};
export default D;
