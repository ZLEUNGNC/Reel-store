// NB04: Father Time skips Jane Street. His clockmaker's workshop floats in the night sky; the trading floor is the next cloud along, Optiver the one after.
import { PR, G, B, R, C, S, T, D, poly, sign, texq, block, held, lab, mob, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, shade } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const JS = 16, OP = 32, CL = -16;   // the trading floor, the Optiver cloud, the Climb clock
const gear = (r, c, teeth = 10) => G(C(r, r, .07, c, 0, 0, 0, 18).rx(PI / 2), ...N(teeth, i => { const a = i / teeth * TAU; return B(r * .28, r * .28, .07, c, cos(a) * r * 1.05, sin(a) * r * 1.05 - r * .14, 0).rz(a); }), C(r * .3, r * .3, .09, '#3b2a20', 0, 0, .005, 10).rx(PI / 2));
// a giant hourglass, bottom at zero. run(k): how much has run through
const glass = (h, r) => { const wood = '#7a4a2f', gold = '#d9a92f'; const top = C(r * .82, .03, h * .36, '#ffd27a', 0, h * .52, 0, 14), bot = C(.03, r * .82, h * .3, '#ffd27a', 0, h * .08, 0, 14), trickle = C(.016, .016, h * .4, '#ffd27a!', 0, h * .1, 0, 5);
  const g = G(C(r * 1.2, r * 1.3, h * .07, wood, 0, 0, 0, 18), C(r * 1.3, r * 1.2, h * .07, wood, 0, h * .93, 0, 18), C(.04, r, h * .43, '#bfe4ff@.28', 0, h * .07, 0, 18), C(r, .04, h * .43, '#bfe4ff@.28', 0, h * .5, 0, 18), ...[0, 1, 2].map(i => { const a = i * TAU / 3 + .5; return C(.035, .035, h * .86, gold, cos(a) * r * 1.1, h * .07, sin(a) * r * 1.1, 8); }), top, bot, trickle, T(r * 1.22, .025, gold, 0, h * .07, 0, 20).rx(PI / 2), T(r * 1.22, .025, gold, 0, h * .93, 0, 20).rx(PI / 2));
  g.run = k => { top.scale.set(1 - .5 * k, 1 - .7 * k, 1 - .5 * k); bot.scale.y = .35 + .65 * k; }; return g; };
// a plank platform floating on a lump of rock and cloud
const island = (x, w, d, c, c2) => G(...N(14, i => B(w / 14 - .014, .12, d, i % 2 ? c : c2, -w / 2 + (i + .5) * w / 14, -.12, 0)), C(w * .42, .1, 2.6, '#3a3458', 0, -2.72, 0, 7), ...[[-.45, -.3], [.46, -.1], [-.1, -.6], [.2, .45], [-.3, .4]].map(([a, b], i) => PR.cloud(a * w, -.7 - (i % 2) * .4, b * d, 1.1 + (i % 3) * .3, '#8d86c4'))).at(x, 0, 0);
const D_ = {};
D_.NB04 = {
  mood: 'night', look: { key: [1.05, .92, 1.0], sky: [.44, .44, .70], ground: [.32, .24, .30], bgt: [.04, .05, .18], bgb: [.30, .24, .52], exp: 1.1 },
  title: 'WHY FATHER TIME\n*SKIPS JANE STREET*', music: 'waltz*.8', word: 'CLIMB', wordfor: 'for an invite',
  end: { mode: 'climb', who: 'ft,t', arm: ['cheer', 'cross'], x: ['star', 'smug'] }, stk: { per: .8 },
  cast: {
    ft: ['s2 h:ring/white t:robe/purple/gold l:slate bigbeard:white bw:white f:brown wr', -.75, .45, 20, { to: 'cam' }],
    t: ['s4 h:side/black t:shirt/white l:navy f:black g:square lan:royal/JANE_STREET', JS + .7, .1, -30, { to: 'ft' }],
  },
  set(s) {
    const r = rng('nb04');
    s.add(...N(150, () => B(.05, .05, .02, r() < .7 ? '#ffffff!' : '#ffe9b0!', -26 + r() * 68, -3 + r() * 13, -11 - r() * 3, { cast: false })));
    s.add(G(S(1.2, '#fff4c8!', 0, 0, 0, 2)).at(-3.6, 6.2, -10));
    s.add(...N(16, i => PR.cloud(-22 + i * 4, -1.6 + (i % 3) * .7, -5.5 - (i % 4), 1.6 + (i % 3) * .5, i % 2 ? '#6f68ac' : '#8d86c4')));
    // the workshop
    s.add(island(0, 6.6, 5, '#8a5c3a', '#764c30'));
    s.add(G(B(4.6, 3.2, .14, '#5b3a2a'), ...[-2.3, 0, 2.3].map(x => B(.16, 3.3, .18, '#3f271b', x, 0, .02)), B(4.8, .18, .22, '#3f271b', 0, 3.2, .02), poly([[-2.5, 0], [2.5, 0], [0, 1.1]], .16, '#6e1f35', 0, 3.36, 0)).at(0, 0, -1.9));
    s.add(PR.clock(0, 3.75, -1.76, { r: .46, h: 11, m: 59, rim: '#d9a92f' }));
    const gears = [[-1.85, 2.55, .34, 1], [-1.3, 2.95, .2, -1.7], [1.9, 2.7, .28, -1.2], [1.45, 3.0, .15, 2.2]].map(([x, y, rr, v]) => { const g = gear(rr, '#c9973a'); g.position.set(x, y, -1.74); s.add(g); return [g, v]; });
    s.add(...[-1.6, -1.05, 1.05, 1.6].map((x, i) => PR.clock(x, 1.95 + (i % 2) * .08, -1.8, { r: .17 + (i % 2) * .03, h: 3 + i * 2, m: 10 + i * 13 })), B(1.5, .06, .3, '#3f271b', -1.35, 1.55, -1.72), B(1.5, .06, .3, '#3f271b', 1.35, 1.55, -1.72));
    const g1 = glass(2.8, .55), g2 = glass(2.2, .45); g1.position.set(-1.28, 0, -1.25); g2.position.set(1.95, 0, -1.3); s.add(g1, g2);
    s.add(PR.table(1.0, .55, .8, '#8a5c3a', { x: -1.75, z: -.9 }), gear(.14, '#c9973a').rx(-PI / 2).at(-1.95, .84, -.9), PR.mug(-1.5, .8, -.8, { c: '#6a3fa0' }));
    // his round for the night: every house ticked, one struck off
    const board = texq(1.45, 1.75, (g, W, H, t) => { g.fillStyle = '#21303a'; g.fillRect(0, 0, W, H); block(g, "NEW YEAR'S ROUND", W * .06, H * .03, W * .88, H * .12, { font: 'Marker', c: '#ffd23f' }); ['No. 10', 'The Palace', 'Your nan'].forEach((q, i) => { const y = H * (.19 + i * .13); block(g, q, W * .08, y, W * .66, H * .11, { font: 'Hand', c: '#f6f4e8', al: 'left' }); block(g, '✓', W * .76, y, W * .18, H * .11, { font: 'DejaVu Sans', c: '#4be08a' }); });
      g.fillStyle = '#ffffff'; g.fillRect(W * .06, H * .6, W * .88, H * .22); block(g, 'JANE STREET', W * .08, H * .61, W * .84, H * .2, { font: 'InterX', c: '#1b1626' }); const k = cl((t - A.except) / .35); if (k > 0) { g.strokeStyle = '#e0242c'; g.lineWidth = W * .045; g.lineCap = 'round'; g.beginPath(); g.moveTo(W * .08, H * .84); g.lineTo(W * .08 + W * .84 * k, H * (.84 - .26 * k)); g.stroke(); block(g, 'SKIP', W * .25, H * .84, W * .5, H * .13, { font: 'Marker', c: '#ff5a5a' }); } }, 0, .875, .04, 0, { dyn: 1, res: 320, glow: 1 });
    const bd = G(B(1.56, 1.86, .06, '#d9a92f', 0, -.055, 0), board); s.prop('board', bd).at(.6, .55, -1.0); s.add(C(.03, .03, .6, '#3f271b', .1, 0, -1.0, 6), C(.03, .03, .6, '#3f271b', 1.1, 0, -1.0, 6));
    // the hourglass he carries
    s.prop('hg', glass(.55, .14), [0, -.22, .1, 0, 0, 0, 1]).at(0, -9, 0);
    // ---- the Jane Street floor
    s.add(island(JS, 8, 6, '#c9ced8', '#b9bfcc'));
    s.add(G(B(3.5, .86, .1, '#d9a92f', 0, -.43, -.03), sign('JANE STREET', 3.3, .7, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .06, glow: 1 }, 0, 0, .02)).at(JS, 3.35, -2.2), ...[-1.5, 1.5].map(x => C(.035, .035, 3, '#8a8d96', JS + x, 0, -2.3, 8)));
    const desk = (x, z, i) => s.add(PR.desk(JS + x, z, { w: 1.2, d: .55, c: '#f4f1ec', drawers: 0 }), PR.monitor('chart', JS + x - .22, .74, z - .06, 0, { w: .42, h: .28, dyn: 0 }), PR.monitor('chart', JS + x + .25, .74, z - .06, -.2, { w: .42, h: .28, dyn: 0, o: { seed: i } }));
    [-2.7, -1.35, 1.35, 2.7].forEach((x, i) => desk(x, -1.35, i)); [-2.7, 2.7].forEach((x, i) => desk(x, -.1, i + 4));
    const floor = mob(s, 1, { x0: JS - 3, x1: JS + 3, z0: -.75, n: 8, yaw: 0, seed: 41 }); floor.forEach((b, i) => { if (abs(b.position.x - JS) < .8) b.position.x += i % 2 ? 1.3 : -1.3; });
    // his hourglass, confiscated onto a desk, and next year being sold
    s.add(PR.desk(JS, -.85, { w: 1.5, d: .7, c: '#7a4a2f', drawers: 0 }));
    const dg = glass(.95, .25); s.prop('dg', dg).at(JS - .12, .74, -.8);
    const tag = s.prop('tag', sign('LOT 1\nHOURGLASS', .5, .3, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .02 }, 0, 0, 0)).at(JS + .34, .9, -.5);
    const A = {};
    const cal = texq(1.5, 1.6, (g, W, H, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); g.fillStyle = '#e0383e'; g.fillRect(0, 0, W, H * .28); block(g, 'FEBRUARY', W * .05, H * .04, W * .9, H * .2, { font: 'InterX', c: '#fff' }); for (let i = 0; i < 28; i++) block(g, String(i + 1), W * (.05 + (i % 7) * .13), H * (.34 + Math.floor(i / 7) * .15), W * .11, H * .12, { font: 'InterM', c: '#3a3f4e' }); const k = back((t - A.sold) / .22); if (k > 0) { g.save(); g.translate(W * .5, H * .63); g.rotate(-.22); g.scale(k, k); g.strokeStyle = g.fillStyle = '#d3202f'; g.lineWidth = W * .03; g.fillStyle = 'rgba(255,253,247,.85)'; g.fillRect(-W * .36, -H * .15, W * .72, H * .3); g.strokeRect(-W * .36, -H * .15, W * .72, H * .3); block(g, 'SOLD', -W * .33, -H * .13, W * .66, H * .26, { font: 'InterX', c: '#d3202f' }); g.restore(); } }, 0, .8, .035, 0, { glow: 1, dyn: 1, res: 280 });
    const cg = G(R(1.6, 1.7, .06, '#3f271b', 0, -.05, 0, .03), cal, ...[-.45, .45].map(x => T(.07, .016, '#c9ccd4', x, 1.63, .04, 10))); s.prop('cal', cg).at(JS - 6.2, .6, 0);
    // ---- Optiver's cloud
    s.add(island(OP, 5, 4, '#e2702d', '#cf6426'));
    s.add(sign('OPTIVER', 2.6, .66, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .09, glow: 1 }, OP + .1, 2.85, -1.4), ...[-1.2, 1.4].map(x => C(.035, .035, 2.6, '#8a8d96', OP + x, 0, -1.5, 8)), glass(1.7, .34).at(OP + 1.35, 0, -.5), PR.sofa ? PR.sofa(OP - 1.3, -.8, { c: '#2f7f86', w: 1.3 }) : null);
    const host = [s.extra('s5 h:bun/black t:shirt/orange l:char', OP + .85, .25, -30), s.extra('s1 h:crop/ginger t:shirt/orange l:navy', OP - 1.0, .1, 35)];
    // ---- Climb, hung in a clock face in the open sky
    s.add(island(CL, 5, 3, '#8a5c3a', '#764c30'));
    const SW = 2, SH = 2.2; const scr = texq(SW, SH, (g, W, H, t) => screen(g, W, H, 'climb', Math.max(0, t - A.climb), { per: .9, wrong: true }), 0, SH / 2, .06, 0, { glow: 1, dyn: 1, res: 320 });
    const face = G(R(SW + .14, SH + .14, .08, '#d9a92f', 0, -.07, 0, .04), scr); s.prop('scr', face).at(CL, .8, 0);
    const big = [[-1.5, 3.1, .42, 1], [1.5, 3.15, .3, -1.4], [-1.35, .55, .3, -1.3], [1.4, .5, .42, 1]].map(([x, y, rr, v]) => { const g = gear(rr, '#c9973a'); g.position.set(CL + x, y, -.2); s.add(g); return [g, v]; });
    s.add(PR.clock(CL, 3.55, -.1, { r: .4, h: 12, m: 0, rim: '#d9a92f' }), glass(1.4, .28).at(CL - 1.9, 0, -.5), glass(1.4, .28).at(CL + 1.9, 0, -.5));
    // countdown board on the trading floor
    const nums = 'Ten nine eight seven six five four three two one'.split(' ');
    const cd = PR.digi(t => { let n = 10; nums.forEach((w, i) => { if (t >= A.n[i]) n = 10 - i; }); return t >= A.done ? '0.8s' : t >= A.n[0] ? String(n) : '11:59'; }, 1.5, .62, JS, 2.62, -2.1, 0, { c: '#ff4b3a' }); s.prop('cd', cd);
    A.except = s.wt(1, 'Except') - .05; A.n = nums.map(w => s.wt(4, w)); A.done = s.wt(5, 'second') - .1; A.sold = s.wt(9, 'February') - .05; A.climb = s.wt(11, 'Climb') - .1;
    s.mark('js', JS - .75, .45, 35); s.mark('op', OP - .1, .3, 5);
    s.cams.open = { eye: [0, 1.8, 6.4], look: [-.15, 1.45, -.4], fov: 42 };
    s.cams.board = { eye: [.6, 1.6, 3.4], look: [.6, 1.3, -1.0], fov: 33 };
    s.cams.floor = { eye: [JS, 2.3, 7.4], look: [JS, 1.45, -.8], fov: 42, deep: 30 };
    s.cams.cd = { eye: [JS, 2.2, 3.4], look: [JS, 2.55, -2.1], fov: 41, deep: 30 };
    s.cams.desk = { eye: [JS + .5, 1.8, 2.5], look: [JS + .1, 1.05, -.8], fov: 38 };
    s.cams.cal = { eye: [JS - 6.2, 1.55, 5.6], look: [JS - 6.2, 1.2, 0], fov: 31 };
    s.cams.op = { eye: [OP + .3, 1.7, 5.6], look: [OP, 1.5, -.4], fov: 40 };
    s.cams.climb = { eye: [CL, 1.6, 6.9], look: [CL, 1.26, 0], fov: 32, deep: 30 };
    return (t, c) => {
      g1.run((t * .03) % 1); g2.run((t * .045 + .3) % 1); dg.run((t * .12) % 1);
      gears.concat(big).forEach(([g, v]) => g.rotation.z = t * v * .5);
      bd.visible = t < s.wt(2); const onDesk = t >= s.wt(9) - .1 && t < s.wt(10) - .1; dg.visible = tag.visible = onDesk;
      cg.position.x = t >= s.wt(9, 'By#2') - .1 && t < s.wt(10) - .1 ? JS - 6.2 : JS - 30; cg.visible = cg.position.x > 0;
      cd.visible = !onDesk; face.visible = t >= s.wt(11) - .2;
      const desk9 = t >= s.wt(9) - .1 && t < s.wt(10) - .1; s.P.t.root.visible = s.P.ft.root.visible = !desk9;
      s.P.t.root.visible = s.P.ft.root.visible = !onDesk;
      floor.forEach((b, i) => { const q = t - s.wt(4); const up = q >= 0 && t < s.wt(5, 'Then'); b.position.y = b.y + (up ? .22 * abs(sin(q * 9 + i)) : 0); });
    };
  },
  shots: `
1 cam open push | ft:smile+wave | #church:.6
.@Except cam board push | - | #scratch ; #stamp@Jane
2 ms ft | ft:at>js+proud+holdL=hg+showL | #whoosh
.@Eleven cam cd push | - | #clock
.@Hourglass ins hg d2.4 | ft:grin+showL | #tick
.@He's cam floor long | ft:proud+showL, t:flat+cross | #roll:.5
3 mcu ft crash | ft:grin+pointup+drop | #bell
4 cam floor long | ft:shock+gasp2 | !go ; #count ; #cheer:.6
.@five cam cd long | - | #count
5 cam cd | - | #ding@second
.@Then two ft,t push | t:smug+walk>${JS + .35}/.4/-45~.6+present@turned, ft:worry | #swoop@turned
6 ms t push | t:smug+pointup | pop:11:59  @  12:01~yellow~1020~110@eleven
7 cu ft push | ft:worry+think+drop | #wah:.4
8 mcu t crash | t:evil+point>ft | stamp:DONE~green@buy ; #gavel@buy
9 cam desk push long | - | #paper ; pop:2 A.M.~white~340~140
.@By#2 cam cal long | - | pop:3 A.M.~white~300~140 ; #stamp@February ; #cash@February
10 cam op push long | ft:at>op+smile+holdL=hg+showL | #whoosh
.@They mcu ft push | ft:star+pointup+drop | pop:TEN!~yellow~1050~170@ten ; #fanfare@ten ; #cheer:.5@ten
11 cam op | ft:happy+cheer | #tick
.@Climb cam climb long | - | #level ; #right@Three ; #wrong@minus
`,
};
export default D_;
