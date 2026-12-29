// RN20: an upstairs office over a snowed-in town. "Look outside": the roads clear, the river goes straight, the mountain slides out of the way.
import { PR, G, B, R, C, S, T, sign, texq, block, house, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng } from '../../core/base2.mjs';
import { PAL } from '../../core/merch.mjs';
import { RENN } from './_renn.mjs';

const GY = -6, RX = 2.2;   // the ground outside, and where the river ends up
const D = {};
D.RN20 = {
  mood: 'office', apron: false, look: { bgt: [.45, .58, .86], bgb: [.98, .84, .72] },
  title: 'NEVER CALL RENN\n*LAZY*', music: 'heist*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.6, 3: 0.6, 4: 1, 5: 1.3, 6: 1.7, 7: 1.4, 8: 4, 9: 1.3, 10: 2, 11: 0.8 },
  end: { mode: 'hire', who: 'renn,mg', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { q: 'Tell us when you went above and beyond.' },
  cast: {
    renn: [RENN, -.45, .35, 58, { arm: 'inpockets', x: 'flat', base: 'sit', seat: .52 }],
    mg: ['s3 h:side/black t:suit/#2b2f3a/white/#86bc25 l:char f:black g mo:black firm:DELOITTE', -3.0, -.5, 90, { to: 'renn' }],
  },
  set(s) {
    const r = rng('rn20'), wall = '#d8d2c6', wood = '#8a6a4a';
    // the room
    s.add(B(9, .12, 10, '#6f7f8c', 0, -.12, 1.5, { cast: false }), ...N(8, i => B(.02, .004, 10, '#64737f', -3.5 + i, .002, 1.5, { cast: false })));
    const wl = (w, h, d, c, x, y, z) => { const m = G(B(w, h, d, c, 0, 0, 0, { cast: false })).at(x, y, z); m.isWall = true; s.add(m); };
    wl(9, .6, .2, wall, 0, 0, -3.5); wl(9, 1.3, .2, wall, 0, 3.5, -3.5); for (const q of [-1, 1]) { wl(1.9, 2.9, .2, wall, q * 3.55, .6, -3.5); wl(.2, 4.8, 10, '#c9c2b4', q * 4.5, 0, 1.5); }
    s.add(B(5.4, .08, .42, wood, 0, .56, -3.4), ...[-2.6, 0, 2.6].map(x => B(.08, 2.9, .12, '#3a3d48', x, .6, -3.5)), B(5.3, .08, .14, '#3a3d48', 0, 3.46, -3.5));
    s.add(B(9, 6, .1, '#8a6f66', 0, -6.15, -3.62, { cast: false }));
    const [bg, fg] = PAL.DELOITTE;
    s.add(G(B(2.7, .66, .06, '#86bc25', 0, -.33, -.02), texq(2.6, .56, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); block(g, 'DELOITTE', w * .05, h * .08, w * .9, h * .84, { font: 'InterX', c: fg }); }, 0, 0, .03, 0, { res: 420 })).at(0, 3.93, -3.36));
    const clock = PR.clock(1.75, 2.75, -3.3, { r: .3, h: 5, m: 0 }); s.add(clock);
    // Renn's chair, the desk he has turned away from, the lamp and the plant
    s.add(PR.swivel(-.5, .33, { ry: 1.01, h: .52 }), PR.desk(-1.75, -.35, { w: 1.3, ry: .5 }), PR.laptop('chart', -1.75, .74, -.35, .6), PR.mug(-1.3, .74, -.5, { c: '#86bc25' }), PR.plant(3.6, -2.6, { h: 1.5 }), PR.desk(3.3, .2, { w: 1.3, ry: -PI / 2 }), PR.monitor('chart', 3.3, .74, .2, -PI / 2));
    // ---- the town below
    s.add(B(120, .2, 90, '#cdd8ea', 0, GY - .2, -49, { cast: false }));
    const at = (m, x, y, z) => { m.position.set(x, GY + y, z); s.add(m); return m; };
    // houses, clear of the river and the roads, with snow on the roofs
    const pal = ['#d96a52', '#e6b44c', '#5f8fb8', '#8ab06a', '#c87aa0', '#e8d5b0'];
    for (let j = 0; j < 7; j++) for (const x0 of [-12, -8.9, -6, -2.6, 8, 11]) { const x = x0 + (r() - .5) * .5, z = -9.5 - j * 4.4 + (r() - .5) * .6; if (Math.abs(z + 16) < 1.9 || Math.abs(z + 29) < 1.9 || (x0 === -2.6 && j > 4)) continue; const w = 1.5 + r() * .5, h = 1 + r() * .9; at(house(0, 0, { w, h, d: 1.4, c: pal[(j + Math.abs(Math.round(x0))) % 6], roof: '#f4f8ff', ry: (r() - .5) * .3 }), x, 0, z); }
    // roads: dark tarmac under lumps of snow that get swept off
    const roads = [[-4.3, -27, 1.5, 40], [-.5, -16, 17, 1.5], [-.5, -29, 17, 1.5], [6.2, -27, 1.3, 40]];
    const drifts = [];
    roads.forEach(([x, z, w, d], k) => { at(B(w, .05 + k * .004, d, '#3d3f4a', 0, 0, 0, { cast: false }), x, 0, z); const long = d > w, L = long ? d : w, n = Math.round(L / .9); for (let i = 0; i < n; i++) { const o = -L / 2 + (i + .5) * L / n; const px = long ? x : x + o, pz = long ? z + o : z; const m = at(B(long ? w + .1 : L / n + .03, .14, long ? L / n + .03 : d + .1, '#ffffff', 0, 0, 0, { cast: false }), px, .03, pz); drifts.push({ m, d: Math.hypot(px + 4, pz + 7) }); } for (let i = 0; i < n; i += 2) { const o = -L / 2 + (i + .5) * L / n; at(B(long ? .1 : .5, .012, long ? .5 : .1, '#ffd23f', 0, 0, 0, { cast: false }), long ? x : x + o, .06 + k * .004, long ? z + o : z); } });
    // cars that can move again
    const cars = [['#e0383e', -4.3, 0], ['#2f6fd0', 6.2, 1], ['#e6b44c', -4.3, 2]].map(([c, x, i]) => { const m = PR.car(0, 0, { c }); m.scale.setScalar(.7); at(m, x, .08, -12 - i * 9); return { m, i }; });
    // the river, in short straight lengths that can be pulled into one line
    const NR = 34, rz = i => -6.5 - i * 1.25, bend = i => RX + 2.9 * sin(i * .52 + .4) + .5 * sin(i * 1.3);
    const bank = N(NR, () => at(B(2.5, .07, 1, '#e4dcc4', 0, 0, 0, { cast: false }), 0, 0, 0));
    const water = N(NR, () => at(B(1.9, .1, 1, '#2f86e0', 0, 0, 0, { cast: false }), 0, 0, 0));
    const glint = N(16, i => at(B(.1, .012, .7, '#cfeaff', 0, 0, 0, { cast: false }), RX, .11, -8 - i * 2.4));
    for (const z of [-16, -29]) at(B(4.6, .16, 1.7, '#a8745a'), RX, .1, z).visible = false;
    const bridges = [-16, -29].map(z => at(G(B(4, .14, 1.7, '#a8745a'), ...[-1, 1].map(q => B(4, .3, .1, '#8a5a44', 0, .14, q * .8))), RX, .12, z));
    s.add(...N(44, i => { const side = i % 2 ? 1 : -1; const t = PR.tree(0, 0, { h: .9 + r() * .7, c: '#3f7a5a', k: 1 }); t.position.set(side * (14 + r() * 8), GY, -8 - r() * 34); return t; }));
    // the mountain that was in the way, the sun behind it, and the far hills
    const mt = G(C(0, 10, 12.5, '#66789a', 0, 0, 0, 9), C(0, 4.2, 5.25, '#f4f8ff', 0, 7.35, 0, 9)); at(mt, -1, 0, -52);
    const sun = G(S(3, '#ffd766!', 0, 0, 0, 2)); at(sun, 0, 9, -66);
    for (const [x, z, rr, h] of [[-27, -60, 13, 9], [-15, -68, 14, 8], [13, -70, 13, 7], [28, -62, 13, 10]]) at(PR.mount(0, 0, { r: rr, h, c: '#8296b4', n: 8 }), x, 0, z);
    const grind = N(5, i => { const d = PR.puff(14, 2.2, '#ffffff', { up: .8, sc: .9, sp: .6, seed: 'm' + i }); s.add(d); return d; });
    const fl = N(120, () => { const m = S(.04, '#ffffff', 0, 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 22, y: r() * 10, z: -5 - r() * 30, v: .4 + r() * .5, p: r() * 9 }; });
    s.mark('by', 1.05, -.35, -68); s.mark('win', 1.5, -2.55, 180); s.mark('out', 0, -30);
    const clr = s.wt(6, 'cleared') - .4, str = s.wt(7, 'straight') - .7, mv = s.wt(7, 'moved') - .25;
    s.cams.office = { eye: [1.3, 2.25, 6.2], look: [-.2, 1.75, -1.4], fov: 40 };
    s.cams.walk = { eye: [2.6, 1.9, 4.6], look: [-.4, 1.2, -.6], fov: 40 };
    s.cams.roads = (t, lt, k) => ({ eye: [0, lerp(3.4, 6.2, eio(k)), lerp(-3.9, -4.6, k)], look: [0, GY + 1, lerp(-24, -20, k)], fov: 56 });
    s.cams.river = (t, lt, k) => ({ eye: [RX, lerp(6.5, 7.5, k), -3.9], look: [RX - .3, GY, -22], fov: 52 });
    s.cams.hill = (t, lt, k) => ({ eye: [2, 3.0, lerp(-6, -10, k)], look: [2, .2, -48], fov: 54 });
    return (t, c) => {
      const front = t < clr ? -1 : (t - clr) * 15;
      drifts.forEach(o => { const q = front < 0 ? 0 : cl((front - o.d) / 3); o.m.visible = q < .97; o.m.scale.set(1 - q * .5, 1 - q, 1 - q * .5); });
      cars.forEach(o => { const q = front < 0 ? 0 : Math.max(0, t - clr - 1.2 - o.i * .25); o.m.position.z = -12 - o.i * 9 - (q * 2.2) % 26; });
      const st = eio((t - str) / 1.5);
      const px = i => lerp(bend(i), RX, eio(cl(st * 1.6 - i / NR * .6)));
      for (let i = 0; i < NR; i++) { const x0 = px(i), x1 = px(i + 1), dx = x1 - x0, dz = rz(i + 1) - rz(i), L = Math.hypot(dx, dz), a = Math.atan2(dx, dz); for (const [m, y] of [[bank[i], 0], [water[i], .02]]) { m.position.set((x0 + x1) / 2, GY + y + (i % 2) * .002, (rz(i) + rz(i + 1)) / 2); m.rotation.y = a; m.scale.z = L + .5; } }
      glint.forEach((g, i) => { const z = -7 - ((i * 2.6 + t * 1.6) % 40), k = (-z - 6.5) / 1.25, j = Math.floor(k); g.position.z = z; g.position.x = lerp(px(j), px(j + 1), k - j) + (i % 3 - 1) * .45; });
      bridges.forEach((b, i) => { const k = (-b.position.z - 6.5) / 1.25; b.position.x = px(Math.round(k)); });
      const m = eio((t - mv) / 2.2); mt.position.x = lerp(-1, 21, m) + (m > 0 && m < 1 ? .12 * sin(t * 45) : 0); sun.position.y = GY + 9 + 2 * m;
      grind.forEach((d, i) => { const q = t - mv; d.visible = q >= 0 && q < 3.2; if (d.visible) { d.position.set(mt.position.x - 8 + i * 4, GY + .4, -46 + (i % 2) * 2); d.run(q * .4, 1); } });
      fl.forEach(o => { const y = ((o.y - t * o.v) % 10 + 10) % 10; o.m.position.set(o.x + .2 * sin(t * .8 + o.p), GY + y, o.z); o.m.visible = t < clr + o.p * .2; });
      clock.set(5, Math.floor(t / 12), t);
    };
  },
  shots: `
1 cam office static long | renn:flat | #tick
2 cam walk long | mg:walk>by~2.6, renn:look>none | #clack@walked ; #clack@desk
3 mcu mg push long | mg:angry+point | #tick
4 low renn orbit long f26 | renn:down, mg:hips | #tick@up
5 xcu renn static dutch long d1.18 | renn:flat+level | #ding@outside
6 cam roads long | mg:walk>win~1.6 | #wind ; #whoosh@cleared ; #rumble:.6@cleared ; #harp@road
7 cam river long | - | #splash@straight ; #whoosh@straight
.@mountain cam hill shake long | - | #rumble@moved ; #boom@moved ; #crash:.6@moved ; #harp@view
8 mcu mg long y-24 | mg:turn>renn+shock+headhold | #wah:.5
9 low renn orbit- long f30 | renn:smug | #ding@lunch
`,
};
export default D;
