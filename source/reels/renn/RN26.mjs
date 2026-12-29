// RN26: a student's bedroom at 3 a.m. with the 1v1 on a glowing phone, then a moonlit barn where Renn is asleep and first. His snore takes the roof off.
import { PR, G, B, R, C, S, T, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, bake, STK, card } from '../../core/base2.mjs';
import { screen, logo } from '../../core/ui.mjs';
import { RENN } from './_renn.mjs';

const BX = 40;   // the bedroom stands well away from the barn
const D = {};
D.RN26 = {
  mood: 'night', apron: false, look: { key: [.90, .96, 1.32], sky: [.42, .46, .70], ground: [.30, .24, .34], exp: 1.18 },
  title: 'NEVER TRY TO\n*DODGE* RENN', music: 'heist*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn',
  gap: { 2: .9, 3: 1, 4: .9, 5: 1, 6: 1.3, 7: 4, 8: 1.3, 9: 1.4, 10: 1 },
  end: { mode: '1v1', who: 'renn,a', arm: ['inpockets', 'shrug'] }, stk: { s: [51, 60], names: ['Them', 'Renn'] },
  cast: {
    renn: [RENN, 0, .9, 0, { arm: 'inpockets', talk: 'inpockets', x: 'sleep' }],
    a: ['s2 h:mop/ginger t:hoodie/#5a6b8a l:navy f:white firm:MORGAN_STANLEY', BX - .75, .1, 20, { x: 'smug', base: 'stand' }],
  },
  set(s) {
    const r = rng('rn26');
    // ---- the bedroom
    const room = G(); s.add(room);
    s.add(PR.floor(9, 8, '#6a4a52').at(BX, 0, .5));
    const wall = B(9, 5.4, .12, '#3d4470', BX, 0, -2.3); wall.isWall = 1; s.add(wall);
    s.add(PR.win(BX + 1.75, 1.75, -2.2, 0, { w: 1.0, h: 1.2, night: 1, city: 1 }));
    // bed, duvet, pillow, desk with books, a red clock, a poster for the firm they are applying to
    s.add(G(B(1.7, .3, 2.3, '#4a3428'), B(1.6, .2, 2.2, '#dfe4f4', 0, .3, 0), B(1.64, .08, 1.5, '#5a76c8', 0, .48, .36), B(1.1, .14, .42, '#ffffff', 0, .5, -.82), B(1.75, 1.0, .12, '#4a3428', 0, 0, -1.18)).at(BX + 1.55, 0, -.9));
    s.add(G(B(1.1, .06, .6, '#8a5a34', 0, .76, 0), ...[-.5, .5].map(x => B(.06, .76, .55, '#6b4326', x, 0, 0)), ...N(4, i => B(.34 - i * .03, .07, .26, ['#c0262e', '#3f8a3a', '#d9a92f', '#2f5bff'][i], -.3, .82 + i * .072, 0))).at(BX - 1.75, 0, -1.6));
    const clock = PR.digi(t => t < s.wt(4) - .1 ? '2:59' : '3:00', .7, .34, BX - 1.65, 1.35, -1.55, 0, { c: '#ff4b3a' }); s.add(clock);
    s.add(sign('MORGAN STANLEY\nSUMMER 2027', 1.35, .62, { bg: '#ffffff', c: '#10253f', font: 'Serif', b: .05, bc: '#10253f' }, BX - 1.2, 2.55, -2.21));
    // the phone, huge: their 1v1, then Renn's score
    const t2 = s.wt(2) - .1, t4 = s.wt(4) - .1, t5 = s.wt(5), show = s.wt(5, 'saw');
    const duel = (g, W, H, t) => {
      const playing = t >= t4, seen = t >= show; const q = playing ? Math.max(0, t - t4) : 0;
      screen(g, W, H, '1v1', seen ? 9 : q, { s: [51, 60], names: ['You', 'Renn'], d: 2.2 });
      const u = W / 400, top = 50 * u, y0 = top + (H - top) * .05, cy = y0 + 70 * u; g.textAlign = 'center'; g.textBaseline = 'middle';
      const hide = x => { card(g, x - 58 * u, cy + 140 * u, 116 * u, 66 * u, { r: 14 * u, bw: 2.4 * u, sh: 4 * u, bg: STK.muted }); g.fillStyle = STK.navy; g.font = `${44 * u}px Bricolage`; g.fillText('?', x, cy + 174 * u); };
      if (!seen) {
        if (!playing) hide(105 * u); hide(W - 105 * u);
        g.fillStyle = '#fff'; g.fillRect(28 * u, cy + 209 * u, W - 56 * u, 62 * u); g.fillStyle = STK.navy; g.font = `${20 * u}px InterX`; g.fillText(playing ? 'Your one ranked run' : 'One ranked run each.', W / 2, cy + 228 * u); g.fillStyle = STK.mt; g.font = `${17 * u}px InterB`; g.fillText(playing ? 'No retakes.' : 'Even hours apart.', W / 2, cy + 254 * u);
      }
    };
    const ph = G(R(1.62, 2.72, .09, '#15161d', 0, -.01, -.06, .12), texq(1.5, 2.56, duel, 0, 1.35, .0, 0, { dyn: 1, res: 560, glow: 1 }), B(.4, .07, .03, '#15161d', 0, 2.6, .01)).at(BX + .5, .55, -1.0); s.add(ph);
    s.add(G(S(.09, '#ffd9a0!', 0, 1.2, 0, 1), C(.02, .03, 1.1, '#2a2d36'), C(.16, .26, .22, '#c9823f', 0, 1.22, 0, 10)).at(BX + 2.7, 0, -1.6));
    // ---- the barn: plank walls, a roof that can leave, hay, a moon
    s.add(PR.floor(16, 14, '#6a5236').at(0, 0, 0));
    s.add(bake(N(17, i => [.42, 3.5, .14, ['#7a4a32', '#6c3f2b', '#85543a'][i % 3], -3.45 + i * .43, 0, -2.6])));
    s.add(...[-1, 1].map(q => bake(N(9, i => [.14, 3.5, .42, ['#6c3f2b', '#7a4a32', '#5f3826'][i % 3], q * 3.6, 0, -2.4 + i * .43]))));
    s.add(...[-1, 1].map(q => B(.24, 3.7, .24, '#4a2c1c', q * 3.6, 0, 1.6)));
    const roof = G(B(7.8, .2, .24, '#4a2c1c', 0, 3.6, 1.6), ...[-1, 1].flatMap(q => [G(B(4.3, .16, 4.8, '#8a3a32', 0, 0, 0), ...N(6, i => B(4.34, .05, .1, '#6c2a26', 0, .16, -2 + i * .8))).at(q * 1.9, 4.35, -.5).rz(-q * .38)]), B(.3, .22, 4.9, '#4a2c1c', 0, 5.12, -.5)); s.add(roof);
    const moon = G(S(1.25, '#fff6d8!', 0, 0, 0, 3, { cast: false }), S(1.6, '#fff0c0@.16', 0, 0, 0, 3, { cast: false })).at(-4.2, 10, -22); s.add(moon);
    s.add(...N(130, () => S(.035 + r() * .05, '#ffffff!', (r() - .5) * 34, 3 + r() * 22, -24 - r() * 3, 0, { cast: false })));
    s.add(...[[-9, -20, 8, 6], [2, -24, 10, 7], [12, -19, 7, 5]].map(([x, z, rr_, h]) => PR.mount(x, z, { r: rr_, h, c: '#2c3560', snow: null, n: 8 })));
    s.add(...[-6.2, -5, 5.2, 6.4].map((x, i) => G(C(.09, .11, .5, '#3a2a22'), C(0, .7, 1.7, '#1f3b3a', 0, .4, 0, 8), C(0, .5, 1.2, '#24453f', 0, 1.35, 0, 8)).at(x, 0, -3 - (i % 2))));
    // the hay he is asleep on: two bales and a loose heap, and a lantern
    const bale = (x, y, z, w = 1.1, ry = 0) => G(B(w, .5, .66, '#d9ad45'), ...[-.28, .28].map(k => B(.05, .52, .68, '#8a6a2a', k * w, 0, 0)), ...N(18, i => B(.16, .012, .016, '#f0cd72', (r() - .5) * w, .2 + r() * .3, .335).rz(r() * 3))).at(x, y, z).ry(ry);
    s.add(bale(-.55, 0, -.5), bale(.6, 0, -.55, 1.1, .06), bale(.02, .5, -.75, 1.2, -.04), bale(-2.3, 0, -1.4, 1.1, .5), bale(2.3, 0, -1.5, 1.1, -.4), bale(2.4, .5, -1.55, .9, -.2));
    s.add(G(S(.78, '#d4a63e', 0, 0, 0, 1)).at(0, .08, .15).sc(1.25, .55, .85));
    s.add(bake(N(220, i => [.2 + r() * .14, .012, .018, ['#f0cd72', '#c99b35', '#e6bd55'][i % 3], (r() - .5) * 5, .004 + (i % 5) * .002, -1 + r() * 3, r() * 3])));
    s.add(G(C(.09, .09, .22, '#ffb347!', 0, .03, 0, 8), C(.12, .12, .04, '#2a2d36', 0, .25, 0, 8), C(.12, .12, .04, '#2a2d36', 0, 0, 0, 8)).at(-1.6, 0, .5));
    // the leaderboard over him
    const lb = G(B(1.84, 1.54, .08, '#4a2c1c', 0, -.77, -.05), texq(1.72, 1.42, (g, W, H) => {
      g.fillStyle = STK.bg; g.fillRect(0, 0, W, H); const u = W / 400; logo(g, W / 2, 34 * u, 28 * u, { al: 'center' }); block(g, '1v1 leaderboard', 14 * u, 60 * u, W - 28 * u, 46 * u, { font: 'Bricolage', c: STK.navy });
      [['1', 'Renn', '60', '#ffd23f'], ['2', 'Them', '51', '#fff']].forEach(([n, nm, p, c_], i) => { const y = 118 * u + i * 100 * u; card(g, 16 * u, y, W - 32 * u, 82 * u, { r: 16 * u, bw: 3 * u, sh: 6 * u, bg: c_ }); g.textBaseline = 'middle'; g.fillStyle = STK.navy; g.textAlign = 'left'; g.font = `${40 * u}px Bricolage`; g.fillText(n, 36 * u, y + 42 * u); g.font = `${44 * u}px InterX`; g.fillText(nm, 84 * u, y + 42 * u); g.textAlign = 'right'; g.font = `${48 * u}px Bricolage`; g.fillStyle = STK.blue; g.fillText(p, W - 36 * u, y + 42 * u); });
    }, 0, 0, .0, 0, { res: 420, glow: 1 })).at(0, 2.75, -2.4); s.add(lb);
    const rays = G(...N(14, i => G(B(.09, 3.2, .03, '#ffd23f@.35', 0, 1.3, 0, { cast: false })).rz(i / 14 * TAU))); s.add(rays);
    // snores: rings that roll out of him, and Z's that float up
    const rings = N(5, () => { const m = T(1, .025, '#bfe0ff!', 0, 0, 0, 48, { cast: false }); s.add(m); return m; });
    const zed = i => texq(.3, .34, (g, W, H) => block(g, 'Z', 0, 0, W, H, { font: 'InterX', c: '#ffffff' }), 0, 0, 0, 0, { cut: true, res: 300, glow: 1 });
    const zs = N(4, i => { const m = zed(i); s.add(m); return m; });
    const straw = N(90, i => { const m = B(.2, .014, .022, ['#f0cd72', '#e6bd55', '#c99b35'][i % 3], 0, 0, 0, { cast: false }); s.add(m); return { m, a: r() * TAU, q: .5 + r() * 2.6, v: .4 + r() * .9, p: r() * 9 }; });
    // the owl on the beam
    const owl = G(S(.17, '#8a6a4a', 0, .2, 0, 1), S(.13, '#9a7a58', 0, .42, .02, 1), ...[-1, 1].map(q => G(S(.045, '#ffd23f!', q * .055, .44, .13, 1), S(.02, '#1b1626', q * .055, .44, .17, 0))), C(0, .03, .06, '#d98a2a', 0, .37, .15, 6)).at(-2.7, 0, -1.3); owl.position.y = .5; s.add(owl);
    // cameras
    s.cams.bed = { eye: [BX + .2, 2.2, 6.6], look: [BX + .1, 1.85, -1], fov: 44 };
    s.cams.phone = { eye: [BX + .5, 2.0, 4.3], look: [BX + .5, 1.72, -1], fov: 40 };
    s.cams.barn = (t, lt, k) => ({ eye: [lerp(1.6, .5, eio(k)), 2.0, lerp(8.6, 7.4, k)], look: [0, 1.9, -1], fov: 44 });
    s.cams.hay = (t, lt, k) => ({ eye: [lerp(-2.2, -1.4, k), 1.7, lerp(4.8, 4.2, k)], look: [0, 1.0, .1], fov: 36 });
    s.cams.first = { eye: [.3, 1.7, 11.6], look: [0, 3.5, -2], fov: 46 };
    s.cams.lift = (t, lt, k) => ({ eye: [lerp(-1.4, 1.0, eio(k)), lerp(1.4, 1.0, k), lerp(9, 11.5, eio(k))], look: [0, lerp(3, 4.4, eio(k)), -2], fov: 50 });
    s.cams.meet = { eye: [-.4, 2.0, 7.2], look: [.3, 1.55, -.4], fov: 42 };
    s.mark('door', 1.55, .6, -35);
    const barnT = s.wt(6) - .1, snoreT = s.wt(6, 'Snoring') - .1, lift = s.wt(6, 'First') - .1;
    s.sfx.push({ n: 'click', t: s.wt(4) - .1, g: 1 }, { n: 'ding', t: show, g: 1 }, { n: 'owl', t: barnT + .2, g: .9 }, { n: 'rumble', t: snoreT, g: .8 }, { n: 'whoosh', t: snoreT + 1.3, g: .6 }, { n: 'rumble', t: lift, g: 1 }, { n: 'crash', t: lift + .15, g: .9 }, { n: 'harp', t: lift + .8, g: 1 }, { n: 'gong', t: lift + 1.2, g: .5 });
    return (t, c) => {
      const inBarn = t >= barnT; const woke = c.on('wake');
      // Renn lies back on the hay for the whole reel: hands where they always are
      const p = s.P.renn, breath = .02 * sin((t - barnT) * 2.4);
      p.root.rotation.set(-.92 + breath, 0, 0); p.root.position.set(0, .52, .72);
      // the roof goes
      const q = t - lift, up = eio(q / 1.6);
      roof.position.set(3 * up * up, 9 * up, -3 * up); roof.rotation.set(-.5 * up, 0, -.55 * up); roof.visible = q < 1.8;
      lb.position.set(0, lerp(2.75, 5.3, eio((q - .2) / 1.6)), lerp(-2.4, -2.0, up)); lb.scale.setScalar(lerp(1, 2.05, back(cl((q - .2) / 1.4))));
      rays.visible = q > .9; rays.position.set(0, lb.position.y, -2.5); rays.rotation.z = t * .25; rays.scale.setScalar(Math.max(.01, eo(cl((q - .9) / 1))));
      // snore rings and Z's
      rings.forEach((m, i) => { const u = t - snoreT - i * .75; const big = q > 0 ? 1.15 : 1; m.visible = inBarn && u > 0 && u < 2; if (!m.visible) return; m.position.set(0, 1.0 + u * .3, -.1); m.rotation.set(PI / 2 - .25, 0, 0); m.scale.setScalar(.15 + u * u * 1.0 * big); });
      zs.forEach((m, i) => { const k = ((t * .45 + i / 4) % 1); m.visible = inBarn && !woke; m.position.set(.3 + k * .5 + .07 * sin(k * 9), 1.55 + k * 1.0, -.1); m.scale.setScalar(.45 + k * .8); m.rotation.z = .15 * sin(k * 7); });
      straw.forEach(o => { const u = q - .1; o.m.visible = u > 0 && u < 6; if (!o.m.visible) return; const a = o.a + u * .9; o.m.position.set(cos(a) * o.q * (1 + u * .25), Math.min(.2 + u * o.v * 1.3, 1 + o.v * 3) + .1 * sin(u * 3 + o.p), -.6 + sin(a) * o.q * .6); o.m.rotation.set(u * 3 + o.p, a, o.p); });
      owl.position.y = .5 + (q > 0 ? .08 * abs(sin(q * 9)) * (1 - cl(q / 2)) : 0);
      p.straw.rotation.x = inBarn ? -.07 * abs(sin((t - snoreT) * 2.4)) : 0;
    };
  },
  shots: `
1 cam bed long | a:smug | #tick
.@dodge mcu a push long | a:smug | #pop
2 cam phone long | - | #swish
3 mcu a long | a:proud+point@three | #tick@asleep
4 cam phone static long | a:rest | #typefast ; #ding@ever
5 cam phone push long | a:shock+headhold | -
.@score+0.9 mcu a long | a:shock+headhold | #wah:.6
6 cam barn long | a:at>-9/9, renn:sleep | #wind:.5
.@asleep cam hay long | - | -
.@Snoring xcu renn static long p26 | - | -
.@First cam lift long | - | -
7+-2.2 cam first long | - | #pop
7 cam meet long | a:at>door+shock+show+look>renn | #tick
.@played mcu a long | a:shock+shrug | -
8 xcu renn static long p26 | renn:flat | !wake ; #tick
9 cu renn orbit long p20 | renn:sleep | #ding
10 cam lift long | - | #owl
`,
};
export default D;
