// RN30: a careers library. All sixty-nine firm guides leave the shelves at once and stack into one tower, out through the roof and into the clouds.
import { PR, U, G, B, R, C, S, T, sign, texq, block, scrn, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, bake } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const TZ = -1.4, BH = .3, NB = 69, H_ = 6;   // where the tower stands, how thick a guide is, how many, and the ceiling
const COLS = ['#2f5bff', '#c8322b', '#1f8a5a', '#e0a526', '#6a3fa0', '#1d8a96', '#d85a2a'];
const D = {};
D.RN30 = {
  mood: 'court', apron: false,
  title: 'NEVER MAKE RENN\nPICK A *FIRM*', music: 'doc*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 1.0, 3: 1.2, 4: 1.4, 5: 1.1, 6: 1.0, 7: 4, 8: 1.3, 9: 1.2, 10: .8 },
  end: { mode: 'firms', who: 'renn,car', arm: ['inpockets', 'shrug'], x: ['flat', 'worry'] }, stk: { firm: 'Morgan Stanley' },
  cast: {
    renn: [RENN, -2.5, 2.6, 160, { arm: 'inpockets', talk: 'inpockets', x: 'flat' }],
    car: ['s4 h:bob/brown t:suit/navy/white l:navy f:black lash g lan:navy/MORGAN_STANLEY firm:MORGAN_STANLEY', 1.35, .2, -30, { to: 'renn', arm: 'rest' }],
  },
  set(s) {
    // ---- the library: boards, panelled walls, a ceiling with a skylight over the middle
    s.add(PR.floor(9.4, 12, '#7a4f32').at(0, 0, 1.6), bake(N(38, i => [.02, .004, 12, '#5f3b24', -4.6 + i * .25, 0, 1.6])), B(3.4, .012, 7, '#7a2a33', 0, 0, .3), B(3.0, .014, 6.6, '#93404a', 0, 0, .3));
    const walls = G(B(9.4, H_, .2, '#4a3226', 0, 0, -4.5), ...[-1, 1].map(q => B(.2, H_, 12, '#4a3226', q * 4.7, 0, 1.6))); s.add(walls);
    const HO = 1.15, zA = TZ - HO, zB = TZ + HO, roofC = '#d9cdb4';
    s.add(B(9.6, .25, 3.2 + zA + 1.4, roofC, 0, H_, (zA - 4.6) / 2), B(9.6, .25, 7.7 - zB, roofC, 0, H_, (zB + 7.7) / 2), ...[-1, 1].map(q => B(4.8 - HO, .25, HO * 2, roofC, q * (HO + (4.8 - HO) / 2), H_, TZ)), ...[-1, 1].flatMap(q => [B(.14, .34, HO * 2 + .14, '#8a6a3a', q * HO, H_ - .06, TZ), B(HO * 2 + .14, .34, .14, '#8a6a3a', 0, H_ - .06, TZ + q * HO)]));
    s.add(...[-1, 1].flatMap(q => [-2.6, -.3, 2.0, 4.3].map(z => PR.shelf(q * 4.42, z, { w: 2.2, h: 4.4, d: .36, c: '#8a5a34', n: 7, ry: -q * PI / 2, seed: 3 + z * q, full: .82 }))), ...[-3.45, -1.15, 1.15, 3.45].map(x => PR.shelf(x, -4.2, { w: 2.2, h: 4.4, d: .36, c: '#8a5a34', n: 7, seed: 9 + x })));
    s.add(sign('CAREERS LIBRARY', 3.8, .55, { bg: '#2a1c14', c: '#f4d27a', font: 'InterX', b: .08, bc: '#d9a92f' }, 0, 5.3, -4.3), sign('MORGAN STANLEY', 2.6, .42, { bg: '#0b2d5c', c: '#ffffff', font: 'InterX' }, 0, 4.75, -4.3));
    s.add(...[-1, 1].map(q => G(C(.03, .03, 4.6, '#c9a24a').rz(q * .16), ...N(11, i => B(.4, .04, .06, '#c9a24a', -q * (i * .42 + .2) * .16, i * .42 + .2, 0))).at(q * 3.95, 0, q < 0 ? -1.4 : .9)));
    const lampd = (x, z) => s.add(G(PR.table(1.0, .6, .72, '#6a4328'), C(.09, .12, .03, '#c9a24a', 0, .72, 0, 10), C(.015, .015, .28, '#c9a24a', 0, .74, 0, 6), R(.34, .12, .16, '#1f7a4a', 0, .98, 0, .05), B(.28, .015, .1, '#ffe9a0!', 0, .975, 0), B(.22, .04, .16, '#c8322b', -.3, .72, .08)).at(x, 0, z));
    lampd(-3.0, -1.0); lampd(3.0, 1.2); lampd(-3.0, 2.2);
    // ---- outside, above the roof: a parapet, chimneys, town round about, and clouds the tower goes up through
    s.add(...[-1, 1].flatMap(q => [B(.3, .5, 12.3, '#b4573f', q * 4.75, H_ + .25, 1.55), B(9.8, .5, .3, '#b4573f', 0, H_ + .25, q < 0 ? -4.6 : 7.7)]), ...[[-3.6, -3.4], [3.6, -3.4], [3.6, 4.6]].map(([x, z]) => G(B(.6, 1.2, .6, '#b4573f'), B(.74, .14, .74, '#eadfc8', 0, 1.2, 0)).at(x, H_ + .25, z)));
    const r = rng('rn30');
    s.add(B(70, .1, 70, '#8aa86a', 0, -.2, -5, { cast: false }), ...N(46, i => { const a = i * 2.4, d = 9 + (i % 7) * 2.6, w = 1.2 + r() * 1.6, h = 1 + r() * 3; return G(B(w, h, w, ['#c98a5a', '#b4573f', '#e3d3bd', '#8a96b0'][i % 4]), B(w + .15, .18, w + .15, '#4f5a76', 0, h, 0)).at(cos(a) * d, 0, -5 + sin(a) * d); }));
    const clouds = N(22, i => { const a = i / 22 * TAU * 2 + r(), d = 2.8 + (i % 4) * 1.5, y = i < 14 ? 13 + r() * 1.6 : 18 + r() * 3; const m = PR.cloud(cos(a) * d, y, TZ + sin(a) * d * .8 - (i > 13 ? 3 : 0), 1.1 + r() * .9); s.add(m); return { m, x: m.position.x, i }; });
    // ---- the screen at the side of the room
    const t2 = s.wt(2) - .2, t4 = s.wt(4, 'came') - .25, t5 = s.wt(5) - .2, t6 = s.wt(6) - .2, tStop = s.wt(6, 'stopped'), t10 = s.wt(10) - .1, tTop = tStop + 1.6;
    const big = scrn(s, (g, w, h, c, t) => {
      const firms = q => U.screen(g, w, h, 'firms', q, { firm: 'Morgan Stanley', drills: ['Mental Maths', 'Sequences', 'Probability', 'Memory'] });
      if (t >= t10) return firms(t - t10 + .3);
      if (t < t6) return firms(Math.max(0, t - t2));
      const n = Math.min(69, 1 + Math.floor(68 * cl((t - t6) / (s.wt(6, 'before') - t6))));
      U.screen(g, w, h, 'oa', t - t6, { per: .17, n0: n === 69 ? 80 : 1, rate: 40, lab: n === 69 ? '✓ All 69 practice tests done' : `Practice test ${n} of 69`, ...(n === 69 ? { per: 1000 } : {}) });
    }, 2.75, .8, -2.2, -.3, { w: 1.9, h: 2.55, res: 340, c: '#15161d' });
    big.face.tex.key = () => Math.floor((s.now || 0) * 15);
    s.add(big, G(C(.06, .06, .8, '#c9a24a'), C(.4, .46, .07, '#c9a24a', 0, 0, 0, 16)).at(2.75, 0, -2.2));
    const count = sign('69 FIRM GUIDES', 2.3, .46, { bg: '#f4ead2', c: '#2a1c14', font: 'InterX', b: .08, bc: '#c9a24a' }, -2.55, 4.0, -3.9); s.add(count);
    // ---- the sixty-nine guides: on the shelves, then in the air, then one on top of the other
    const label = (n, c) => texq(.84, .24, (g, W, H) => { g.fillStyle = '#fff8e6'; g.fillRect(0, 0, W, H); g.fillStyle = c; g.fillRect(0, 0, W * .07, H); g.fillRect(W * .93, 0, W * .07, H); block(g, `FIRM GUIDE ${n}`, W * .1, H * .08, W * .8, H * .84, { font: 'InterX', c: '#1b1626' }); }, 0, BH / 2, .361, 0, { glow: 1, res: 190 });
    const books = N(NB, i => { const c = COLS[i % COLS.length]; const m = G(R(1.02, BH - .025, .72, c + '!', 0, .012, 0, .03), label(i + 1, c)); s.add(m);
      const side = i < 46 ? (i % 2 ? 1 : -1) : 0, k = i < 46 ? Math.floor(i / 2) : i - 46, rows = .66 + (k % 6) * .627;
      const home = side ? { x: side * 4.12, y: rows, z: -3.3 + Math.floor(k / 6) * 1.55 + (k % 3) * .16, ry: -side * PI / 2 } : { x: -3.9 + (k % 8) * 1.1, y: .66 + Math.floor(k / 8) * 1.254, z: -3.9, ry: 0 };
      const a = i * 2.399, rad = 1.5 + (i % 5) * .34;
      return { m, i, home, a, rad, y: .7 + (i * 1.37) % 4.3, land: lerp(t5, tStop, Math.pow(i / (NB - 1), .85)) + (i === NB - 1 ? .5 : 0) }; });
    const dust = PR.puff(20, 1.0, '#f4ead2', { up: .6, sc: .18, sp: .8, seed: 'b' }); dust.position.set(0, .05, TZ); s.add(dust);
    const halo = T(.9, .035, '#ffd23f!', 0, 0, TZ, 40).rx(PI / 2); s.add(halo);
    s.sfx.push({ n: 'swoop', t: t4, g: 1 }, { n: 'cards', t: t4 + .1, g: 1 }, { n: 'whoosh', t: t4 + .3, g: 1 }, { n: 'wind', t: t4 + .5, g: .8 }, ...N(12, i => ({ n: 'clack', t: lerp(t5, tStop, Math.pow(i / 12, .85)) + .1, g: .8 })), { n: 'riser', t: t5 + .6, g: .7 }, { n: 'typefast', t: t6 + .2, g: .7 }, { n: 'right', t: s.wt(6, 'before'), g: .8 }, { n: 'boom', t: tStop + .5, g: .8 }, { n: 'gong', t: tStop + .55, g: .7 }, { n: 'spark', t: tStop + .7, g: 1 });
    s.cams.hall = t => ({ eye: [.5, 2.3, lerp(7.4, 6.2, eio(t / 4))], look: [0, 3.0, -2], fov: 52 });
    s.cams.scr = { eye: [2.75 - sin(.3) * 6.6, 2.1, -2.2 + cos(.3) * 6.6], look: [2.75, 2.03, -2.2], fov: 33 };
    s.cams.off = t => ({ eye: [.6, 1.4, lerp(5.6, 6.8, eio((t - t4) / 2))], look: [0, 2.7, -2], fov: 62 });
    s.cams.up = t => ({ eye: [2.0, .5, 3.4], look: [0, lerp(2.0, 5.3, eio((t - t5) / 2.2)), TZ], fov: 60 });
    s.cams.sky = t => ({ eye: [7.5, lerp(9, 13.5, eio((t - s.wt(5, 'clouds') + .1) / 3)), 14], look: [0, lerp(9, 12.5, eio((t - s.wt(5, 'clouds') + .1) / 3)), TZ], fov: 50 });
    s.cams.top = t => { const y = lerp(16, NB * BH - .4, eio((t - tStop - 1.1) / 1.6)); return { eye: [2.6, y + .9, TZ + 6.4], look: [0, y - .2, TZ], fov: 40 }; };
    s.mark('m', -2.0, .5, 15); s.mark('c', 1.55, .3, -40);
    return (t, c) => {
      s.now = t;
      // which shot we are in: nothing may stand or float between the camera and the screen or Renn, and it is day above the roof
      let shot = ''; for (const q of s.cuts) if (q.t <= t) shot = q.cam;
      const onScr = /^cam scr/.test(shot), close = onScr || /renn|^mcu/.test(shot), out = /^cam (sky|top)/.test(shot);
      s.P.car.root.visible = !onScr;
      s.lk.bgt = out ? [.34, .56, .93] : [.35, .25, .2]; s.lk.bgb = out ? [.82, .91, 1] : [.55, .42, .32];
      clouds.forEach(o => { o.m.position.x = o.x + .35 * sin(t * .4 + o.i); });
      books.forEach(o => {
        const { m, home: h } = o; const u = eio((t - t4 - (o.i % 9) * .03) / .7);   // off the shelf
        const spin = o.a + Math.max(0, t - t4) * 1.6; const air = { x: cos(spin) * o.rad * 1.35, y: o.y + .12 * sin(t * 3 + o.i), z: TZ + .5 + sin(spin) * o.rad, ry: .35 * sin(t * 2 + o.i) };
        const v = eio((t - o.land + .55) / .55);   // onto the tower
        const x = lerp(lerp(h.x, air.x, u), 0, v), y = lerp(lerp(h.y, air.y, u), o.i * BH, v) + sin(v * PI) * .7, z = lerp(lerp(h.z, air.z, u), TZ, v);
        m.visible = !(close && u > .02 && v < .98);
        m.position.set(x, y, z); m.rotation.set(0, lerp(lerp(h.ry, air.ry, u), ((o.i * 7) % 5 - 2) * .05, v), (1 - v) * u * .18 * sin(t * 2.6 + o.i));
      });
      dust.visible = t > t4 && t < t4 + 1.2; dust.run(t - t4, 1);
      halo.visible = t > tStop + .5; halo.position.y = NB * BH + .25 + .05 * sin(t * 3); halo.scale.setScalar(Math.max(.01, back((t - tStop - .5) / .4)));
      const p = s.P.renn; p.straw.rotation.x = t > tStop + .5 && t < tStop + 1.4 ? -.12 * sin((t - tStop) * 18) * (1 - (t - tStop - .5) / .9) : 0;
    };
  },
  shots: `
1 cam hall long | renn:walk>m~3.2, car:present | #tick
2 mcu car push long | car:smile+present | -
.@sixty cam scr long push | - | -
3 xcu renn static dutch long | renn:flat | #tick
4 cam off long shake | car:shock+look>up+headhold, renn:flat | -
5 cam up long | - | -
.@clouds cam sky long | - | #wind:.6
6 cam scr long push | - | -
.@before cam sky long | - | #tick
6@stopped+1.3 cam top long | - | -
6@stopped+3.8 low renn orbit long f24 dutch- | renn:flat | #ding:.6
7 mcu car long push | renn:at>m, car:at>c+angry+point>renn | #tick
8 low renn orbit- long f30 | renn:flat, car:tired+droop | -
10 cam scr long push | - | #ding
`,
};
export default D;
