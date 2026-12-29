// RN28: an Optiver exam hall. Renn says the answer and a whole valley splits open in the shape of 3, 2, 3, big enough to read from space.
import { PR, U, G, B, R, C, S, T, sign, texq, block, scrn, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, bake, THREE } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const VX = 200, SX = 500;   // where the valley and the view from space are built
// the two digits, as lines in a box from -1 to 1 (z down the page)
const THREE_ = [[-.92, -.72], [-.45, -.98], [.45, -1], [.92, -.7], [.82, -.24], [-.05, -.02], [.82, .2], [.98, .66], [.5, 1], [-.45, .98], [-.92, .7]];
const TWO_ = [[-.92, -.62], [-.5, -.98], [.45, -1], [.92, -.64], [.8, -.2], [.1, .32], [-.92, 1], [.98, 1]];
const DIGITS = [THREE_, TWO_, THREE_], DX = [-10.6, 0, 10.6], HW = 3.7, HD = 7.4;
// jagged path of one digit in the valley's own units, with the length walked at each point
const path = (i, r) => { const P = []; const L = DIGITS[i]; for (let k = 0; k < L.length - 1; k++) for (let j = 0; j < 4; j++) { const u = j / 4; P.push([DX[i] + lerp(L[k][0], L[k + 1][0], u) * HW + (r() - .5) * .42, lerp(L[k][1], L[k + 1][1], u) * HD + (r() - .5) * .42]); } const e = L[L.length - 1]; P.push([DX[i] + e[0] * HW, e[1] * HD]); return P; };
const D = {};
D.RN28 = {
  mood: 'office', apron: false,
  title: 'NEVER GIVE RENN\nA MATHS *TEST*', music: 'funk*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: .7, 3: .9, 4: .9, 5: 1.1, 6: 2.0, 7: 1.4, 8: 4, 9: 1, 10: 1.2, 11: .8 },
  end: { mode: 'oa', who: 'renn,ex', arm: ['inpockets', 'shrug'], x: ['flat', 'worry'] },
  cast: { renn: [RENN, -1.1, 1.9, 165, { arm: 'inpockets', talk: 'inpockets', x: 'flat', noblink: 1 }], ex: ['s3 h:parted/sand t:suit/char/white tie:#f0562a l:char f:black g lan:orange/OPTIVER firm:OPTIVER', 1.85, -1.7, -20, { to: 'renn', arm: 'rest' }] },
  set(s) {
    // ---- the hall: panelled walls, tall windows, rows of desks
    s.add(PR.room(10, 12, 5.8, { f: '#8d6a4c', w1: '#d9d2c2', w2: '#cfc6b2', skirt: '#4a3526', front: 0 }).at(0, 0, 1.9));
    s.add(bake(N(40, i => [.02, .004, 12, '#76563c', -4.9 + i * .25, 0, 1.9])));
    s.add(...[-1, 1].flatMap(q => [-2.2, .6, 3.4].map(z => PR.win(q * 4.96, 1.3, z, -q * PI / 2, { w: 1.5, h: 2.8, sky: ['#86bdf0', '#eaf6ff'] }))));
    s.add(...[-1, 1].map(q => G(B(.5, 5.8, .14, '#5a4030'), B(.62, .2, .18, '#f0562a', 0, 4.4, 0)).at(q * 2.35, 0, -4.02)));
    s.add(sign('OPTIVER', 3.2, .72, { bg: '#f0562a', c: '#ffffff', font: 'InterX', d: .06 }, 0, 4.85, -3.98));
    const clock = G(C(.45, .45, .08, '#23252f', 0, 0, 0, 24).rx(PI / 2), C(.39, .39, .1, '#fffdf4', 0, 0, 0, 24).rx(PI / 2), B(.04, .3, .02, '#1b1626', 0, 0, .12), B(.24, .04, .02, '#1b1626', .1, -.02, .12)).at(-3.6, 4.4, -4.0); s.add(clock);
    s.add(sign('SILENCE\nTEST IN PROGRESS', 1.5, .7, { bg: '#fffdf4', c: '#1b1626', font: 'InterX', b: .05, bc: '#5a4030' }, 3.55, 3.4, -3.98));
    const desk = (x, z) => { s.add(PR.desk(x, z, { w: 1.0, d: .6, c: '#a5744a', drawers: 0 }), B(.3, .006, .22, '#fffdf4', x, .745, z + .05), B(.42, .03, .15, '#2c2f3a', x, .745, z + .2)); };
    for (const x of [-3.5, 3.5]) for (const z of [-2.2, -.4, 1.4]) { desk(x, z); s.extra(`s${1 + Math.floor(abs(x * z * 3) % 7)} h:${['crop/black', 'bun/brown', 'curly/black', 'side/blond', 'long/ginger', 'mop/brown'][Math.floor(abs(z * 2 + x)) % 6]} t:shirt/white l:navy`, x, z - .55, 0, { act: 'idle' }); }
    desk(2.55, -1.6); desk(-2.6, 2.0);
    // ---- the big screen: the SimplyTK practice screen
    const tq = s.wt(2, 'first'), ta = s.wt(5, 'three', 1, 'e') + .25, tf = s.wt(11) - .1;
    const big = scrn(s, (g, w, h, c, t) => {
      if (t >= tf) return U.screen(g, w, h, 'firms', t - tf + .25, { firm: 'Optiver', drills: ['Mental Maths', 'Sequences', 'Probability', 'Memory'] });
      if (t < tq) { U.screen(g, w, h, 'oa', 0, { qs: [['Ready?', ['·', '·', '·', '·'], 0]], per: 1000, n0: 1, clock: 480 }); return; }
      U.screen(g, w, h, 'oa', t >= ta ? 72 + (t - ta) * .8 : .05, { qs: [['17 × 19', ['303', '313', '323', '333'], 2]], per: 100, n0: 1, clock: 480, rate: .02 });
    }, 0, 1.05, -3.9, 0, { w: 2.35, h: 3.1, res: 330, c: '#15161d' });
    big.face.tex.key = () => Math.floor((s.now || 0) * 15);   // redrawn fifteen times a second at most
    s.add(big);
    // the floor of the hall cracks too, after the valley
    const crack = G(...N(16, i => B(.62, .012, .08 - i * .003, '#1b1210', -1.5 + (i % 2) * .16 + i * .2, .004, 2.0 - i * .3).ry(1 + (i % 2 ? .45 : -.3)))); s.add(crack);
    // ---- the valley: painted fields, with the three chasms carved into them as they open
    const r = rng('rn28'); const paths = [0, 1, 2].map(i => path(i, r));
    const WD = 90, DP = 120, RS = 13;
    const t0 = s.wt(6, 'split'), cuts = [s.wt(6, 'three') - .7, s.wt(6, 'two') - .45, s.wt(6, 'another') - .1], dur = [1.3, 1.1, 1.3];
    const grown = (i, t) => cl((t - cuts[i]) / dur[i]);
    const fields = N(220, () => [(r() - .5) * WD, (r() - .5) * DP, 4 + r() * 9, 4 + r() * 9, ['#86b95a', '#9ec75f', '#c9c465', '#6fa650', '#b7a95a', '#8fbf62'][Math.floor(r() * 6)]]);
    const ground = texq(WD, DP, (g, W, H) => {
      const t = s.now || 0, X = x => (x + WD / 2) / WD * W, Y = z => (z + DP / 2) / DP * H, k = W / WD;
      g.fillStyle = '#8abb5c'; g.fillRect(0, 0, W, H); for (const [x, z, w, d, c] of fields) { g.fillStyle = c; g.fillRect(X(x), Y(z), w * k, d * k); g.strokeStyle = '#5f8f46'; g.lineWidth = .18 * k; g.strokeRect(X(x), Y(z), w * k, d * k); }
      const line = (P, n, c, lw, dx = 0, dz = 0) => { g.strokeStyle = c; g.lineWidth = lw * k; g.lineJoin = g.lineCap = 'round'; g.beginPath(); g.moveTo(X(P[0][0] + dx), Y(P[0][1] + dz)); for (let i = 1; i <= n; i++) g.lineTo(X(P[i][0] + dx), Y(P[i][1] + dz)); g.stroke(); };
      line([[-45, 17], [-20, 14], [-6, 19], [12, 13], [28, 18], [45, 12]], 5, '#4f9fd6', 2.0); line([[-45, -14], [-22, -12], [-2, -17], [20, -12], [45, -19]], 4, '#d9cba0', .9);
      const first = eo(cl((t - t0) / 1.1)); if (first > 0) { const P = N(40, i => [-22 + i * 1.13, 10.4 + ((i * 7) % 5 - 2) * .28]); line(P, Math.max(1, Math.floor(39 * first)), '#3a2415', .55); }
      paths.forEach((P, i) => { const q = grown(i, t); if (q <= 0) return; const n = Math.max(1, Math.floor((P.length - 1) * q)); line(P, n, '#e9d9ae', 3.5); line(P, n, '#5a3820', 2.9); line(P, n, '#2a150c', 2.25, 0, .18); line(P, n, '#d8461a', 1.1, 0, .34); line(P, n, '#ffb030', .46, 0, .38); });
    }, VX, 0, 0, 0, { res: RS, dyn: 1 });
    ground.tex.key = () => [eo(cl(((s.now || 0) - t0) / 1.1)), ...[0, 1, 2].map(i => grown(i, s.now || 0))].map(v => v.toFixed(2)).join();   // only redrawn while the ground is tearing
    ground.rotation.x = -PI / 2; s.add(ground);
    // broken slabs thrown up along the edges, and dust where the ground is tearing
    const lips = paths.map((P, i) => P.filter((p, j) => j % 1 === 0 && j < P.length - 1).map((p, j) => { const q = P[j + 1], a = Math.atan2(q[0] - p[0], q[1] - p[1]), side = j % 2 ? 1 : -1; const m = B(.55 + r() * .5, .3 + r() * .75, .8 + r() * .7, ['#8a6238', '#74512f', '#9a7444'][j % 3], VX + p[0] + cos(a) * side * 1.85, 0, p[1] - sin(a) * side * 1.85).ry(a); m.rz(side * .45); s.add(m); return { m, k: j / (P.length - 1), y: 0, side }; }));
    const dust = paths.map((P, i) => { const d = PR.puff(26, 1.6, '#d9c7a0', { up: 2.6, sc: .55, sp: .55, op: .6, seed: 'v' + i }); s.add(d); return d; });
    // villages, trees and mountains, clear of the chasms
    const clear = (x, z) => paths.every(P => P.every(p => Math.hypot(p[0] - x, p[1] - z) > 2.6));
    let placed = 0; for (let k = 0; k < 600 && placed < 70; k++) { const x = (r() - .5) * 46, z = (r() - .5) * 40; if (!clear(x, z)) continue; placed++; if (placed % 3) s.add(G(C(0, .5, 1.3, '#2f6a3a', 0, .2, 0, 6), C(.09, .09, .3, '#5a4030')).at(VX + x, 0, z)); else s.add(G(B(.9, .6, .7, '#f1e3c6'), C(0, .68, .5, '#c0442e', 0, .6, 0, 4)).at(VX + x, 0, z)); }
    s.add(...N(22, i => { const a = i / 22 * TAU; return PR.mount(VX + cos(a) * 34 + (r() - .5) * 5, sin(a) * 44 + (r() - .5) * 5 - 3, { r: 5 + r() * 4, h: 6 + r() * 7, c: ['#5d6c8c', '#6b7a99', '#52617f'][i % 3], n: 7 }); }).filter((m, i) => sin(i / 22 * TAU) < .75));
    // ---- from space: the world, with 323 burnt into it
    s.add(S(7, '#2a78c8', SX, 0, 0, 4));
    const bend = (w, h, R_, draw, res) => { const m = texq(w, h, draw, 0, 0, 0, 0, { res, cut: true, glow: 1 }); const geo = new THREE.PlaneGeometry(w, h, 40, 24); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sqrt(Math.max(1, R_ * R_ - x * x - y * y))); } geo.computeVertexNormals(); m.geometry = geo; return m; };
    const land = bend(12.4, 12.4, 7.05, (g, W, H) => { const q = rng('land'); g.fillStyle = '#6fb050'; for (const [cx, cy, rr] of [[.34, .4, .2], [.62, .5, .24], [.45, .66, .17], [.7, .3, .1], [.2, .62, .08]]) for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((cx + (q() - .5) * rr * 1.7) * W, (cy + (q() - .5) * rr) * H, (.02 + q() * .06) * W * rr * 3, 0, TAU); g.fill(); } g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 40; i++) { const x = q() * W, y = q() < .5 ? q() * .22 * H + .06 * H : H * .72 + q() * .2 * H; g.beginPath(); g.ellipse(x, y, W * .035, H * .011, 0, 0, TAU); g.fill(); } }, 70); land.position.x = SX;
    const marks = bend(9.4, 5.6, 7.14, (g, W, H) => { [0, 1, 2].forEach(i => { const P = DIGITS[i]; const cx = W * (.19 + i * .31), cy = H / 2, sx = W * .115, sz = H * .39; const line = (c, lw) => { g.strokeStyle = c; g.lineWidth = lw * W; g.lineJoin = g.lineCap = 'round'; g.beginPath(); P.forEach((p, j) => g[j ? 'lineTo' : 'moveTo'](cx + p[0] * sx, cy + p[1] * sz)); g.stroke(); }; line('#fff1c0', .068); line('#3a1508', .052); line('#ff7a1a', .027); line('#ffd23f', .01); }); }, 90); marks.position.x = SX;
    const halo = T(7.25, .16, '#9fd8ff!', SX, 0, -.2, 64); s.add(land, marks, halo);
    const stars = rng('st'); s.add(...N(150, () => S(.05 + stars() * .09, '#ffffff!', SX + (stars() - .5) * 46, (stars() - .5) * 74, -12 - stars() * 6, 0, { cast: false })));
    const rumble = s.wt(5, 'three', 1, 'e') + .5;
    s.sfx.push({ n: 'ding', t: tq, g: .8 }, { n: 'clock', t: tq + .2, g: .6 }, { n: 'right', t: ta, g: 1 }, { n: 'rumble', t: rumble, g: 1 }, { n: 'crack', t: t0, g: 1 }, { n: 'boom', t: t0 + .1, g: 1 }, { n: 'crash', t: cuts[0], g: 1 }, { n: 'rumble', t: cuts[0], g: 1 }, { n: 'crash', t: cuts[1], g: 1 }, { n: 'rumble', t: cuts[1] + .6, g: 1 }, { n: 'crash', t: cuts[2], g: 1 }, { n: 'boom', t: cuts[2] + dur[2], g: 1 }, { n: 'gong', t: s.wt(7, 'space'), g: .6 });
    s.cams.hall = t => ({ eye: [.9, 3.0, lerp(10.2, 8.2, eio(t / 4))], look: [0, 2.2, -2], fov: 44 });
    s.cams.scr = { eye: [0, 2.1, 4.1], look: [0, 2.08, -3.9], fov: 37 };
    s.cams.tear = t => ({ eye: [VX - 9, lerp(9, 13, eio((t - t0) / 2)), 30], look: [VX - 2, 0, 4], fov: 46 });
    s.cams.top = t => ({ eye: [VX, lerp(68, 90, eio((t - cuts[0]) / 5)), lerp(40, 50, eio((t - cuts[0]) / 5))], look: [VX, 0, 3], fov: 40 });
    s.cams.space = t => ({ eye: [SX, 0, lerp(19, 50, eio((t - s.wt(7) + .1) / 3.6))], look: [SX, lerp(0, -1.6, eio((t - s.wt(7)) / 3)), 0], fov: 40 });
    s.mark('m', -1.3, .1, 165); s.mark('e', 1.8, -.4, -35);
    return (t, c) => {
      s.now = t; const space = c.on('space') && !c.on('back'), val = c.on('val') && !c.on('back');
      s.lk.bgt = space ? [.01, .01, .04] : val ? [.45, .66, .95] : [.80, .85, .92]; s.lk.bgb = space ? [.03, .04, .10] : val ? [.85, .92, 1] : [.92, .93, .95];
      paths.forEach((P, i) => { const q = grown(i, t); lips[i].forEach(o => { const u = cl((q - o.k) * 9); o.m.visible = u > 0; o.m.scale.setScalar(Math.max(.01, back(u))); }); const h = P[Math.min(P.length - 1, Math.floor((P.length - 1) * q))]; dust[i].position.set(VX + h[0], .2, h[1]); dust[i].visible = q > 0 && q < 1.0001 && t < cuts[i] + dur[i] + .9; dust[i].run(t - cuts[i], 0); });
      crack.visible = t > rumble;
      const p = s.P.renn; p.straw.rotation.x = t > ta && t < ta + .9 ? -.12 * sin((t - ta) * 18) * (1 - (t - ta) / .9) : 0;
    };
  },
  shots: `
1 cam hall long | renn:walk>m~3.0, ex:present | #wind:.3
2 cam scr long push | - | -
3 mcu ex push long F | ex:pointcam+smug | #tick
4 xcu renn static dutch long | renn:flat | -
5 low renn orbit long f26 | renn:flat | -
.@three+0.6 cam scr long | ex:shock | -
6 cam tear long shake | renn:smug, ex:scared+headhold+look>down | !val
.@shape cam top long | - | -
7 cam top long | - | -
.@space cam space long | - | !space
7@space+1.7 low renn orbit long f24 | renn:smug | !back ; #ding:.6
8 mcu ex long push F | renn:at>m, ex:at>e+point>renn+worry | #tick
9 low renn orbit- long f30 | renn:flat | -
10 xcu renn static long | renn:up | #ding
11 cam scr long push | - | #ding
`,
};
export default D;
