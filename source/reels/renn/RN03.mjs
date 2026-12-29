// RN03: a candle-lit tavern. One die on the table rolls, stops, and splits clean down the middle: three up and four up.
import { PR, G, B, R, C, S, T, D as disc, poly, sign, texq, block, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng, shade, bake } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const TY = .76, DS = .24, DZ = .14;   // table top, die size, where the die stops
const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
// one half of the die (q = -1 the left half, 1 the right). Its outside face is a whole face of the die; the inside is the clean cut
const half = q => {
  const s = DS, g = G(R(s / 2 - .002, s, s, '#fff8e4', 0, -s / 2, 0, .016));
  const dot = (x, y, z, rx, ry, c = '#1b1626', r = .024) => { const d = disc(r, c, x, y, z, 14); d.rotation.set(rx, ry, 0); g.add(d); };
  for (const [a, b] of PIPS[q < 0 ? 3 : 4]) dot(q * (s / 4 + .001), b * s * .26, a * s * .26, 0, q * PI / 2, q < 0 ? '#1b1626' : '#c8202f');
  for (const [a, b] of PIPS[6]) if (a === q) dot(0, b * s * .26, s / 2 + .002, 0, 0);
  dot(0, s / 2 + .002, -q * s * .25, -PI / 2, 0);
  g.add(B(.003, s * .8, s * .8, '#e2cf9c', -q * (s / 4), -s * .4, 0));
  return g;
};
const D = {};
D.RN03 = {
  mood: 'nightin', look: { key: [1.32, .96, .64], sky: [.42, .34, .36], ground: [.34, .22, .16], vig: .45 }, title: 'NEVER LET RENN\nROLL THE *DICE*', music: 'folk*.75',
  end: { mode: 'puzzle', who: 'renn,sh', arm: ['pocket', 'shrug'] }, stk: { q: 'Fair price of one die roll?', a: ['3', '3.5', '4'], ok: 1 },
  cast: { renn: [RENN, -.95, -.05, 66, { to: 'sh', arm: 'pocket', base: 'sit', seat: .5, x: 'flat' }], sh: ['s1 h:mop/ginger bigbeard:ginger t:vest/#7a2a2a/#efe4cf l:char f:black firm:SIG', .95, -.05, -66, { to: 'renn', base: 'sit', seat: .5, arm: 'desk' }] },
  set(s) {
    const wood = '#7a4f30', beam = '#4a2e1c', r = rng('rn3');
    s.add(PR.planks(9, 9, '#6b4228', { n: 18 }).at(0, 0, .6));
    // stone back wall, timber frame, a window on the night
    const L = []; for (let j = 0; j < 14; j++) for (let i = 0; i < 13; i++) L.push([.66, .3, .2, ['#6a5c58', '#75665f', '#5d504e', '#7d6c62'][(i * 3 + j * 5) % 4], -4.2 + i * .69 + (j % 2) * .34, j * .32, -2.75]);
    const wall = bake(L); wall.isWall = true; s.add(wall);
    s.add(...[-3.1, -1.35, 2.25].map(x => B(.16, 4.4, .16, beam, x, 0, -2.58)), B(9, .2, .2, beam, 0, 2.95, -2.55), B(9, .16, .2, beam, 0, 1.05, -2.6));
    s.add(G(B(.9, .9, .06, beam, 0, -.45, -.03), B(.74, .74, .07, '#1b2450!', 0, -.37, -.02), S(.09, '#fff2c0!', .16, .12, .05, 1), B(.05, .74, .09, beam, 0, -.37, 0), B(.74, .05, .09, beam, 0, -.02, 0)).at(-.55, 2.3, -2.55));
    // fireplace
    s.add(G(B(1.6, 1.5, .5, '#8a7a70'), B(1.9, .18, .66, '#a08c7c', 0, 1.5, 0), B(1.0, 3, .36, '#8a7a70', 0, 1.68, -.06), B(1.05, .95, .1, '#150c0a', 0, .08, .22), ...[-.25, .2].map(x => C(.07, .07, .8, '#3a2012', 0, 0, 0, 8).rz(PI / 2).at(x + .4, .2, .34))).at(-2.3, 0, -2.3));
    const fire = [-.26, 0, .24].map((x, i) => { const f = PR.flame(.55 - Math.abs(x) * .6); f.position.set(-2.3 + x, .22, -1.97); s.add(f); return f; });
    // barrels, bottle shelf, the SIG sign on chains
    const barrel = (x, z, y = 0) => G(C(.34, .34, .86, '#7a4a26', 0, 0, 0, 14), ...[.06, .42, .78].map(k => T(.348, .022, '#3a3a42', 0, k, 0, 18).rx(PI / 2)), D_top()).at(x, y, z);
    function D_top() { return C(.31, .31, .02, '#9a6a3a', 0, .86, 0, 14); }
    s.add(barrel(2.55, -2.2), barrel(3.2, -1.7), barrel(2.9, -2.1, .88));
    s.add(B(1.7, .08, .3, wood, -.55, 1.45, -2.48), ...N(9, i => PR.bottle(-1.25 + i * .175, 1.53, -2.48, ['#2f7d3e', '#7a2a2a', '#c08a2a', '#2a4a7a'][i % 4], .26 + (i * 7 % 3) * .04)));
    s.add(G(C(.01, .01, .7, '#2a2a30', -.55, .3, 0), C(.01, .01, .7, '#2a2a30', .55, .3, 0), B(1.56, .76, .07, '#d9a92f', 0, -.38, -.02), B(1.44, .64, .09, '#fffdf7', 0, -.32, 0), texq(1.25, .52, (g, w, h) => block(g, 'SIG', 0, 0, w, h, { font: 'InterX', c: '#0b2a5b' }), 0, 0, .05, 0, { cut: true, res: 420 })).at(.55, 2.42, -2.35));
    // the sum on the slate
    const slate = G(B(1.5, .84, .05, wood, 0, -.42, -.03), B(1.38, .72, .06, '#26362f', 0, -.36, -.02)).at(1.45, 1.55, -2.42); s.add(slate);
    const ln = (tx, y, c, h) => { const q = texq(1.3, h, (g, W, H) => block(g, tx, 0, 0, W, H, { font: 'Marker', c }), 0, y, .02, 0, { cut: true, res: 520 }); slate.add(q); return q; };
    const sum1 = ln('1+2+3+4+5+6 = 21', .2, '#f4f1ea', .2), sum2 = ln('21 ÷ 6', -.02, '#f4f1ea', .2), sum3 = ln('= 3½', -.23, '#ffd23f', .24);
    // the table, two stools, candles, the trader's chips
    s.add(G(R(2.0, .09, 1.05, wood, 0, TY - .09, 0, .025), ...N(4, i => B(1.96, .004, .008, beam, 0, TY, -.39 + i * .26)), ...[-1, 1].flatMap(x => [-1, 1].map(z => B(.12, TY - .09, .12, beam, x * .84, 0, z * .38)))));
    s.add(...[-1, 1].map(q => PR.stool(q * .98, -.07, { c: beam, leg: beam, h: .5, r: .24 })));
    const flames = [[-.62, -.38], [.68, -.4]].map(([x, z]) => { const f = PR.flame(.11); f.position.set(x, TY + .27, z); s.add(C(.075, .085, .025, '#d9a92f', x, TY, z, 14), C(.032, .036, .25, '#f4ead2', x, TY + .02, z, 10), f); return f; });
    s.add(...[[.55, -.28, '#c8322b', 9], [.69, -.16, '#2f5bff', 6], [.45, -.14, '#2f7d4a', 4]].map(([x, z, c, n]) => G(...N(n, i => G(C(.055, .055, .02, c, 0, 0, 0, 14), C(.057, .057, .006, '#ffffff', 0, .007, 0, 6))).map((m, i) => m.at((i % 2) * .004, i * .023, 0))).at(x, TY, z)));
    s.add(PR.mug(.3, TY, -.38, { c: '#8a8f9c', h: .16 }));
    // the die: two halves that look like one until they part
    const dieG = s.prop('die', G()); const hl = half(-1), hr = half(1); hl.position.x = -DS / 4; hr.position.x = DS / 4; const seam = B(.04, DS - .006, DS - .006, '#fff8e4', 0, -DS / 2 + .003, 0); dieG.add(hl, hr, seam);
    // coins: three whole ones, and a fourth that gets chopped
    const flat = m => { m.rotation.x = -PI / 2; return m; };
    const coins = N(3, () => { const g = G(flat(PR.coin(.085, '£1'))); s.add(g); return g; });
    const whole = G(flat(PR.coin(.11, '£1'))); s.add(whole);
    const semi = q => { const pts = N(17, i => { const a = PI / 2 + q * -1 * 0 + i * PI / 16; return [q < 0 ? .11 * cos(a) : -.11 * cos(a), .11 * sin(a)]; }); const g = G(poly(q < 0 ? pts : pts.slice().reverse(), .024, '#e0b23a').rx(-PI / 2), flat(texq(.075, .1, (g2, w, h) => block(g2, q < 0 ? '£' : '1', 0, 0, w, h, { font: 'Fat', c: '#6b4d12' }), 0, 0, 0, 0, { cut: true, res: 1200 })).at(q * .048, .015, 0)); s.add(g); return g; };
    const hL = semi(-1), hR = semi(1);
    const knife = G(B(.012, .2, .34, '#dfe6f0', 0, 0, 0), B(.02, .04, .34, '#f4f8ff', 0, 0, 0), R(.05, .08, .22, beam, 0, .12, .28, .015)); s.add(knife);
    // cameras
    const t0 = s.wt(1, 'town'), t1 = s.wt(1, 'dice');
    s.cams.open = t => { const k = eio((t - t0) / (t1 - t0 + .5)); return { eye: [lerp(-.2, 0, k), lerp(1.45, 1.85, k), lerp(2.0, 6.4, k)], look: [lerp(-.75, 0, k), lerp(1.22, 1.34, k), lerp(-.2, -.3, k)], fov: lerp(32, 40, k) }; };
    s.cams.table = { eye: [0, 2.05, 5.6], look: [0, 1.2, -.3], fov: 38 };
    s.cams.slate = { eye: [1.3, 2.75, 2.0], look: [1.45, 1.52, -2.42], fov: 36 };
    s.cams.put = { eye: [.2, 1.6, 1.9], look: [.48, .86, .14], fov: 27 };
    s.cams.rollc = { eye: [.1, 1.75, 2.5], look: [.12, .84, 0], fov: 30 };
    s.cams.land = { eye: [0, 2.85, 2.0], look: [0, .84, DZ], fov: 27 };
    s.cams.gap = { eye: [.14, 1.36, 1.65], look: [0, .84, DZ], fov: 27 };
    s.cams.pay = { eye: [-.28, 2.3, 2.0], look: [-.3, .76, .34], fov: 29 };
    s.cams.chop = { eye: [.1, 1.85, 1.75], look: [.07, .78, .46], fov: 29 };
    const tThrow = s.wt(5, 'watched'), tLand = s.wt(6, 'landed') + .12, tPut = s.wt(2, 'put');
    const PAY = [[10, 'paid'], [10, 'three'], [10, 'pounds']].map(([n, w]) => s.wt(n, w));
    return (t, c) => {
      fire.forEach((f, i) => f.flick(t + i * 1.7)); flames.forEach((f, i) => f.flick(t * .7 + i * 2.1));
      sum1.visible = c.on('sum'); sum2.visible = c.cue('sum') >= .6; sum3.visible = c.cue('sum') >= 1.2;
      // the die waits in front of the trader, tumbles to the middle, then parts
      const k = cl((t - tThrow) / (tLand - tThrow)); dieG.visible = t >= tPut;
      if (t >= PAY[0] - .7) dieG.visible = false;
      const sp = c.cue('left'), sq = c.cue('right'); seam.visible = sp < 0;
      if (t < tThrow) { dieG.position.set(.48, TY + DS / 2, DZ + .04); dieG.rotation.set(0, -.35, 0); }
      else { const e = eo(k); const hop = Math.abs(sin(e * PI * 3)) * (1 - e) * .3; dieG.position.set(lerp(.48, 0, e), TY + DS / 2 + hop + (k < 1 ? .05 * sin(e * PI * 8) * (1 - e) : 0), lerp(DZ + .04, DZ, e)); dieG.rotation.set(0, -.35 * (1 - e), (1 - e) * TAU * 2); }
      [[hl, -1, sp], [hr, 1, sq]].forEach(([h, q, a]) => { if (a < 0) { h.position.set(q * DS / 4, 0, 0); h.rotation.set(0, 0, 0); return; } const u = cl(a / .28); h.position.set(q * lerp(DS / 4, .21, eo(u)), lerp(0, -DS / 4, u * u) + .12 * sin(PI * u) + (a > .28 && a < .46 ? .018 * sin(PI * (a - .28) / .18) : 0), 0); h.rotation.set(0, 0, q * PI / 2 * eio(u)); });
      coins.forEach((m, i) => { const a = t - PAY[i]; m.visible = a >= 0; const u = eo(a / .25); m.position.set(lerp(.3, -.49 + i * .19, u), TY + .014 + .16 * (1 - u), lerp(.1, .24, u)); });
      const four = c.cue('four4'), cut = c.cue('cut');
      whole.visible = four >= 0 && cut < 0; const u = eo(four / .22); whole.position.set(lerp(.4, .08, u), TY + .018 + .12 * (1 - u), .34);
      const part = eo(cut / .3); hL.visible = hR.visible = cut >= 0; hL.position.set(.08 - .012 - .05 * part, TY + .012, .34); hR.position.set(.08 + .012 + .07 * part, TY + .012, .34); hR.rotation.y = -.45 * part;
      const kn = c.cue('knife'); knife.visible = kn >= 0 && cut < .7; knife.position.set(.08, cut < 0 ? TY + .34 - .06 * cl(kn / .15) : TY + .01 + .28 * eio((cut - .25) / .4), .34); if (kn >= 0 && cut < 0 && c.cue('slam') >= 0) knife.position.y = lerp(TY + .28, TY + .01, cl(c.cue('slam') / .09) ** 2);
      const p = s.P.renn; p.straw.rotation.x = c.cue('twitch') >= 0 && c.cue('twitch') < .7 ? -.14 * sin(c.cue('twitch') * 17) * (1 - c.cue('twitch') / .7) : 0;
    };
  },
  shots: `
1 cam open static | renn:flat, sh:grin+rub | #fire
2 cu sh push | sh:smug | #tick
.@put cam put | sh:offer+happy | #clack@put
3 cu sh crash | sh:happy+pointup | #ding
.@whatever cam table push | sh:smile+offer, renn:flat | #coin:.6@lands
.@What cu renn | renn:flat | #tick
4 cam slate push | sh:think+desk | !sum ; #chalk ; #chalk@half ; #ding@half
.@average cu sh | sh:proud+nod | #tick
5 cu renn push | renn:flat+down | #tick
.@watched cam rollc | sh:sus+desk, renn:look>die | #roll:.6
6 cam land static | sh:shock+lean_ | #thud@landed ; !left@three ; #crack@three ; !right@four ; #crack@four ; #ding@time
7 cam gap push | - | #sting:.5
8 cu sh crash | sh:shock+scratch | #squeak
9 cu renn push | renn:smug+level, sh:worry+rest | !twitch@me ; #ding
10 cam pay | renn:look>die, sh:sad+desk | #coin@paid ; #coin@three ; #coin@pounds
.@and cam chop crash | - | !four4 ; !knife@half ; #swish@half
.@half#1+0.32 cam chop | - | !slam ; !cut@+0.09 ; #crack@+0.09 ; #thud@+0.09
.@Of cam chop push | - | #coin:.6
11 cu renn | renn:flat | #tick
12 mcu sh | sh:tired+facepalm | #wah:.6
`.replace('+lean_', '+headhold'),
};
export default D;
