// RN15: the basement of a Morgan Stanley bank. One look and the round vault door falls flat, then the whole wall it sat in bows over backwards.
import { PR, G, B, R, C, S, T, sign, block, texq, N, sin, cos, PI, TAU, cl, lerp, eio, eo, rng, bake } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const WZ = -3, CY = 2.05, DR = 1.7, HW = 4.5, WH = 5.4;   // wall line, door centre height and radius, wall half width and height
const D = {};
D.RN15 = {
  mood: 'nightin', look: { key: [1.3, 1.08, .82], sky: [.42, .42, .56], ground: [.34, .28, .26], bloom: .45, vig: .4 }, apron: false,
  title: 'NEVER ASK RENN\nTO OPEN THE *VAULT*', music: 'heist*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.6, 3: 0.6, 4: 1.3, 5: 0.5, 6: 1.3, 7: 1.2, 8: 1.4, 9: 0.9, 10: 4, 11: 2, 12: 0.6 },
  end: { mode: 'hire', who: 'renn,md', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { q: 'The vault is jammed. What do you do?' },
  cast: { renn: [RENN, 2.35, 1.5, -40, { arm: 'inpockets', x: 'flat' }], md: ['s1 h:ring/white t:suit/navy/white l:navy tie:red g mo:white wr firm:MORGAN_STANLEY', -1.75, 2.0, 55, { to: 'renn' }] },
  set(s) {
    // basement: stone floor, brick sides, pipes and caged lamps
    s.add(PR.floor(12, 26, '#5b5560').at(0, 0, -3), bake([...N(9, i => [.025, .012, 26, '#47424d', -4.8 + i * 1.2, 0, -3]), ...N(22, i => [12, .012, .025, '#47424d', 0, 0, -15 + i * 1.2])]));
    const brick = ['#8a5446', '#7c493d', '#956052', '#83503f'], side = [];
    for (const q of [-1, 1]) for (let j = 0; j < 30; j++) for (let i = 0; i < 24; i++) side.push([.3, .27, .97, brick[(i * 3 + j * 5) % 4], q * 5.25, j * .29, -15 + i + (j % 2) * .5]);
    s.add(bake(side), B(12, 9, .3, '#1d1a26', 0, 0, -15.6));
    for (const q of [-1, 1]) {
      s.add(C(.09, .09, 24, '#8a93a3', q * 4.95, 0, 0, 8).rx(-PI / 2).at(q * 4.95, 4.7, 8), C(.06, .06, 24, '#b07a3a', q * 4.97, 0, 0, 8).rx(-PI / 2).at(q * 4.97, 4.35, 8));
      for (const z of [-1.6, 2.6]) s.add(S(.14, '#ffd27a!', q * 4.98, 3.0, z, 1), ...N(3, i => T(.17, .014, '#23252f', q * 4.98, 3.0, z, 12).ry(i * PI / 3)), B(.1, .24, .24, '#23252f', q * 5.07, 2.88, z));
      // the frame piers that stay standing
      s.add(B(.7, WH + .5, .75, '#6c6776', q * (HW + .37), 0, WZ), B(.84, .22, .9, '#8b8696', q * (HW + .37), WH + .5, WZ));
    }
    // the wall the door sits in: courses of pale stone with a round hole, hinged at its back foot so that it can bow over
    const L = [], pale = ['#a8a2b0', '#9b95a5', '#b3adba', '#a29cab'];
    const H = .24;
    for (let j = 0; j * H < WH - .01; j++) {
      const y = j * H, dy = Math.max(0, Math.abs(y + H / 2 - CY) - H / 2), ch = dy < DR + .04 ? Math.sqrt((DR + .04) ** 2 - dy ** 2) : 0;
      for (const [a, b] of ch ? [[-HW, -ch], [ch, HW]] : [[-HW, HW]]) for (let x = a, i = 0; x < b - .02; i++) { const w = Math.min(i ? .8 : (j % 2 ? .4 : .8), b - x); L.push([w - .014, H - .012, .4, pale[(i + j * 3) % 4], x + w / 2, y, .2]); x += w; }
    }
    const wall = G(bake(L), T(DR + .1, .13, '#5d6070', 0, CY, .41, 40), T(DR + .28, .05, '#d9a92f', 0, CY, .41, 40), ...N(16, i => S(.06, '#d9a92f', (DR + .28) * cos(i / 16 * TAU), CY + (DR + .28) * sin(i / 16 * TAU), .44, 0)), sign('MORGAN STANLEY', 3.4, .6, { bg: '#002b51', c: '#ffffff', font: 'InterX', b: .06, bc: '#d9a92f' }, 0, 4.55, .45));
    wall.position.set(0, 0, WZ - .2); s.add(wall);
    // the door: a thick steel drum with a wheel, pivoting at its bottom edge
    const face = G(C(DR, DR, .46, '#8f95a6', 0, 0, 0, 40).rx(PI / 2).at(0, 0, -.23), C(DR * .86, DR * .86, .08, '#aab0c0', 0, 0, 0, 40).rx(PI / 2).at(0, 0, .22), C(DR * .5, DR * .5, .06, '#777d90', 0, 0, 0, 32).rx(PI / 2).at(0, 0, .3),
      T(DR * .93, .05, '#c9ccd8', 0, 0, .24, 40), ...N(16, i => S(.085, '#d5d8e2', DR * .76 * cos(i / 16 * TAU), DR * .76 * sin(i / 16 * TAU), .31, 0)),
      T(.5, .06, '#d9a92f', 0, 0, .56, 28), ...N(3, i => B(1.16, .08, .08, '#d9a92f', 0, -.04, .56).rz(i * PI / 3)), ...N(6, i => S(.1, '#e0b23a', .6 * cos(i * PI / 3), .6 * sin(i * PI / 3), .56, 1)), C(.14, .14, .3, '#b98d28', 0, 0, 0, 14).rx(PI / 2).at(0, 0, .3),
      // the back of the door, which ends up on top
      C(DR * .8, DR * .8, .06, '#70768a', 0, 0, 0, 40).rx(PI / 2).at(0, 0, -.29), T(DR * .55, .05, '#c9ccd8', 0, 0, -.32, 32), ...N(8, i => B(DR * .62, .14, .1, '#c9ccd8', DR * .4, -.07, -.3).rz(0)).map((b, i) => G(b).rz(i * PI / 4)));
    face.position.y = DR; const door = G(face); door.position.set(0, CY - DR, WZ + .24); s.prop('door', door);
    const hinges = [1.05, 3.05].map((y, i) => { const h = G(R(.62, .34, .26, '#4a4d5c', 0, -.17, 0, .05), C(.11, .11, .5, '#d9a92f', .26, -.25, .06, 12)); h.position.set(-DR - .08, y, WZ + .55); s.add(h); return { h, y, i }; });
    // what was behind it: the gold
    const gold = [], gc = ['#e8bb3a', '#d9a92f', '#f4cf5a'];
    const stack = (x, z, rows, n) => { for (let j = 0; j < rows; j++) for (let i = 0; i < n - (j % 2); i++) for (let k = 0; k < 2; k++) gold.push([.46, .19, .26, gc[(i + j + k) % 3], x + (i - (n - 1 - (j % 2)) / 2) * .5, j * .2, z + k * .3]); };
    stack(-3.3, -9.6, 14, 4); stack(-1.0, -11.2, 20, 4); stack(1.3, -10.3, 16, 4); stack(3.5, -11.6, 22, 4); stack(3.7, -9.2, 9, 3); stack(-3.6, -12.4, 26, 3); stack(.2, -13.4, 30, 5);
    s.add(bake(gold), ...[-2.2, 2.4].map(x => S(.22, '#fff0b8!', x, 4.9, -11.5, 1)), ...[-2.2, 2.4].map(x => C(.015, .015, 3.5, '#23252f', x, 5.05, -11.5, 4)));
    const glints = N(26, i => { const r = rng('g' + i); const m = S(.05, '#fffbe0!', -4 + r() * 8, .3 + r() * 5, -9.2 - r() * 3, 0); s.add(m); return { m, p: r() * 9 }; });
    const dust = (n, seed, x, y, z, sc) => { const d = PR.puff(n, .9, '#cfc6c0', { up: .8, sc, sp: .55, op: .4, seed }); d.position.set(x, y, z); d.visible = false; s.add(d); return d; };
    const d1 = [-1.6, 0, 1.6].map((x, i) => dust(12, 'a' + i, x, .2, -.2 + (i % 2) * .7, .2)), d2 = [-3.6, -1.2, 1.2, 3.6].map((x, i) => dust(14, 'b' + i, x, .2, -7.4, .34));
    const crumbs = N(34, i => { const r = rng('c' + i); const m = B(.1 + r() * .12, .1, .14, pale[i % 4]); m.visible = false; s.add(m); return { m, x: -4.2 + r() * 8.4, z: -3 + r() * .4, vx: (r() - .5) * 2, vz: .5 + r() * 2.4, vy: 1 + r() * 2.5, y: .2 + r() * .8 }; });
    s.cams.est = { eye: [1.2, 2.9, 11.6], look: [0, 2.2, -3], fov: 44 };
    s.cams.vault = { eye: [-1.4, 2.0, 4.6], look: [0, 2.3, -3], fov: 40 };
    s.cams.door = { eye: [-.6, 3.0, 8.6], look: [0, 1.5, -1.6], fov: 42 };
    s.cams.big = { eye: [2.4, 5.4, 10.4], look: [-.2, 1.5, -5.6], fov: 46 };
    s.cams.gold = { eye: [-2.6, 3.1, 1.4], look: [.4, 1.7, -9], fov: 48 };
    s.cams.ruin = { eye: [.6, 1.3, 9.6], look: [.3, 1.9, -3], fov: 48 };
    return (t, c) => {
      // hinges burst, the door shudders, stands a moment, then goes over
      const o = c.cue('off'), q = c.cue('slam');
      const fall = q < 0 ? 0 : cl(q / .62) ** 2.4;
      const bounce = q > .62 && q < 1.0 ? .05 * sin((q - .62) / .38 * PI) : 0;
      door.rotation.x = PI / 2 * fall - bounce + (o >= 0 && q < 0 ? .045 * cl(o / .3) + .025 * sin(o * 26) * Math.exp(-o * 3) : 0);
      door.position.z = WZ + .24 + (o >= 0 ? .2 * eo(o / .25) : 0); door.position.y = lerp(CY - DR, .3, fall);
      hinges.forEach(({ h, y, i }) => { const d = o < 0 ? 0 : o - i * .18; if (d <= 0) { h.position.set(-DR - .08, y, WZ + .55); h.rotation.set(0, 0, 0); return; } const u = Math.min(d, (1.2 + Math.sqrt(1.44 + 18 * (y - .15))) / 9); h.position.set(-DR - .08 - u * (.9 + i * .3), Math.max(.15, y + 1.2 * u - 4.5 * u * u), WZ + .55 + u * 1.6); h.rotation.set(u * 7, u * 4, u * 6); });
      d1.forEach(d => { const k = q - .62; d.visible = k >= 0 && k < 2.2; if (d.visible) d.run(k, 1); });
      // the wall bows over backwards, slowly and then all at once
      const w = c.cue('wall'), wk = w < 0 ? 0 : cl(w / 1.7) ** 3;
      wall.rotation.x = -PI / 2 * wk - (w >= 0 && w < .5 ? .02 * sin(w * PI * 2) : 0);
      wall.position.y = .02 * wk;
      d2.forEach(d => { const k = w - 1.7; d.visible = k >= 0 && k < 3; if (d.visible) d.run(k * .8, 1); });
      crumbs.forEach(p => { const d = w - 1.7; p.m.visible = d >= 0; if (d < 0) return; const u = Math.min(d, (p.vy + Math.sqrt(p.vy * p.vy + 14 * p.y)) / 7); p.m.position.set(p.x + p.vx * u, Math.max(0, p.y + p.vy * u - 3.5 * u * u), -8.3 + p.vz * u); p.m.rotation.set(u * 4, u * 3, 0); });
      glints.forEach(g => { g.m.visible = wk > .9 && sin(t * 3 + g.p * 4) > .8; });
      const p = s.P.renn; p.straw.rotation.x = w > 1.7 && w < 2.5 ? -.14 * sin((w - 1.7) * 18) * (1 - (w - 1.7) / .8) : 0;
    };
  },
  shots: `
1 cam est push long | - | #wind:.4
2 cam vault push long | md:worry | #creak@jammed
3 two md,renn long | md:smile+present
4+-1.0 xcu renn static dutch long | renn:flat | #tick
5+-.3 mcu md long | md:sus+shrug
6+-1.1 low renn orbit long f26 | renn:flat | #tick
7+-.9 low renn orbit- long f30 | renn:look>door | #heart@looked
8+-1.3 cam door static long | md:shock | #heart
.@came - | - | !off ; #vault ; #clack ; #clack@+.2
.@fell - | md:gasp | !slam ; #whoosh ; #boom@+.6 ; #thud@+.62 ; #rumble@+.65
9+-.9 cam big quake long | md:shock+headhold, renn:look>none | #tick
.@wall - | - | !wall ; #creak ; #crash@+1.7 ; #boom@+1.7 ; #rumble@+1.75
9@end+1.6 cam gold push long | - | #spark ; #harp@+.4
10 mcu md long | md:tired+headhold | #wah:.6@pull
11+-1.2 low renn orbit- long f28 | renn:smug | #ding
12 cam ruin pull long | md:tired+droop | #wind:.4
`,
};
export default D;
