// RN24: a town square at night. The online tests fly in like post, stamp themselves, and every window in town lights up with an offer at once.
import { PR, U, G, B, R, C, S, T, D, sign, texq, block, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, shade } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const NV = '#0e1330', SW = 3.6, SH = 4.32, SZ = -9, SY = 2.0;   // the board at the end of the square
const D24 = {};
D24.RN24 = {
  mood: 'night', look: { key: [.78, .84, 1.18], sky: [.32, .36, .58], ground: [.22, .20, .30], bloom: .5 },
  title: 'NEVER SEND RENN\nAN *ONLINE TEST*', music: 'doc*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn',
  gap: { 2: .6, 3: .9, 4: .8, 5: .9, 6: .9, 7: 1.0, 8: 4, 9: 1.1, 10: 1.2, 11: .5 },
  end: { mode: 'firms', who: 'renn,rc', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { firm: 'Citadel' },
  cast: { renn: [RENN, .65, .7, -10, { arm: 'inpockets', x: 'flat' }], rc: ['s2 h:side/ginger t:suit/char/white tie:#0d2a55 l:char f:black g firm:CITADEL', -1.05, -.1, 28, { to: 'renn' }] },
  set(s) {
    const r = rng('rn24');
    s.add(PR.floor(60, 70, '#343a55').at(0, 0, -14), B(3.6, .012, 30, '#47506e', 0, 0, -8, { cast: false }), ...N(30, i => B(3.6, .014, .025, '#2a3048', 0, 0, 5 - i * .8, { cast: false })));
    // the town: houses down both sides of the square and rows behind the board; every window has a dark pane and a gold one
    const dark = [], gold = [], offers = [];
    const home = (x, z, w, h, ry, c, roof, sign_) => { const g = G(B(w, h, 1.6, c), poly([[-w / 2 - .14, 0], [w / 2 + .14, 0], [0, w * .42]], 1.8, roof, 0, h, 0), B(.4, .7, .04, shade(c, .55), 0, 0, .81));
      const cols = 2, rows = Math.max(1, Math.floor((h - .7) / .75));
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const wx = (j - .5) * w * .5, wy = .95 + i * .75; const a = B(.38, .44, .04, '#1b2036', wx, wy, .81), b = B(.38, .44, .05, ['#ffd23f!', '#ffe27a!', '#ffc43a!'][(i + j) % 3], wx, wy, .815); g.add(a, b, B(.46, .05, .1, '#c9ccd4', wx, wy - .05, .82), B(.03, .44, .06, '#2a2f45', wx, wy, .815)); dark.push(a); gold.push(b); }
      if (sign_) { const q = sign('OFFER', 1.15, .42, { bg: '#ffd23f', c: NV, font: 'InterX', d: .06, res: 200, glow: 1 }, 0, h + w * .42 + .2, .5); g.add(q); offers.push(q); }
      g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); };
    const WC = ['#7a5a7a', '#8a6a5a', '#5a6a8a', '#6a7a6a', '#8a5a5a', '#9a8a6a'], RC = ['#4a2e45', '#6a3328', '#2e3a5a'];
    [-1, -3.4, -5.8, -8.2, -10.6, -13].forEach((z, i) => [-1, 1].forEach(q => home(q * (4.3 + i * .12), z, 2.1, 2.3 + ((i * 7 + q + 9) % 3) * .55, -q * .7, WC[(i * 2 + (q > 0)) % 6], RC[(i + (q > 0)) % 3], i % 2 === (q > 0 ? 1 : 0))));
    [[-15, 7], [-20, 8], [-25.5, 9]].forEach(([z, n], j) => N(n, i => home((i - (n - 1) / 2) * 2.5 + (j % 2) * .6, z, 2.0, 2.2 + ((i * 5 + j * 3) % 4) * .6 + j * .9, 0, WC[(i + j * 2) % 6], RC[(i + j) % 3], (i + j) % 2 === 0)));
    s.add(G(B(1.6, 9, 1.6, '#4a4f70'), C(0, 1.35, 2.2, '#2e3a5a', 0, 9, 0, 4).ry(PI / 4), D(.55, '#ffeab0!', 0, 8.1, .81, 24), B(.05, .42, .02, NV, 0, 8.1, .83), B(.3, .05, .02, NV, .13, 8.08, .83)).at(-8.5, 0, -18));
    s.add(PR.post(-2.3, -2.6, { h: 2.8 }), PR.post(2.3, -5.4, { h: 2.8 }), PR.post(-2.3, -8, { h: 2.8 }), ...N(90, () => S(.022 + r() * .025, '#e8ecff!', (r() - .5) * 44, 9 + r() * 16, -34, 0)), S(1.1, '#f4f0d8!', 7.5, 15.5, -33, 2));
    // the board: the real OA prep screen, then a tick on every test
    const A = {};
    const draw = (g, w, h, t) => {
      U.screen(g, w, h, 'firms', t < A.guides ? 3 : t - A.guides, { firm: 'Citadel' });
      const u = w / 400, cy = 239.5 * u, rh = 54.6 * u;
      for (let i = 0; i < 4; i++) { const k = back((t - A.done - i * .16) / .22); if (k <= 0) continue; const y = cy + i * rh + 20 * u; g.save(); g.translate(335 * u, y); g.scale(k, k); g.fillStyle = '#22c55e'; g.beginPath(); g.roundRect(-33 * u, -15 * u, 66 * u, 30 * u, 9 * u); g.fill(); g.fillStyle = '#fff'; g.font = `${15 * u}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DONE', 0, u); g.restore(); }
    };
    const scr = G(R(SW + .24, SH + .24, .2, NV, 0, -.12, 0, .08), texq(SW, SH, draw, 0, SH / 2, .11, 0, { glow: 1, dyn: 1, res: 160 })); scr.position.set(0, SY, SZ); s.prop('scr', scr);
    s.add(...[-1.5, 1.5].map(x => B(.2, SY, .2, '#2a2f45', x, 0, SZ - .05)));
    const count = texq(3.6, .66, (g, w, h, t) => { const n = Math.floor(69 * eio((t - A.guides) / 1.0)); g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h); block(g, t >= A.done ? '69 of 69 DONE' : `${n} FIRM GUIDES`, w * .03, h * .08, w * .94, h * .84, { font: 'InterX', c: NV }); }, 0, SY + SH + .55, SZ + .1, 0, { glow: 1, dyn: 1, res: 170 }); s.add(count);
    // the tests: three letters from three directions
    const letter = (firm, c) => { const g = G(R(1.42, .9, .07, '#fdf8ea', 0, -.45, 0, .03), poly([[-.7, .44], [.7, .44], [0, .02]], .02, '#e8dfc4', 0, 0, .045), B(1.42, .13, .08, c, 0, -.45, 0), texq(1.3, .4, (q, w, h) => { block(q, firm, 0, 0, w, h * .5, { font: 'InterX', c: NV }); block(q, 'ONLINE TEST', 0, h * .52, w, h * .42, { font: 'InterB', c: '#e0242c' }); }, 0, -.15, .065, 0, { cut: true, res: 380 }));
      const st = sign('PASSED', 1.15, .42, { bg: '#fdf8ea', c: '#1f9d55', font: 'Anton', b: .12, bc: '#1f9d55', d: .02, res: 300 }, 0, .02, .12); st.rotation.z = -.2; g.add(st); g.st = st; s.add(g); return g; };
    const L = [[letter('OPTIVER', '#f0562a'), [-7, 3.2, -1], [-.76, 3.05, -.6], s.wt(2, 'Optiver'), .07], [letter('MORGAN STANLEY', '#00558a'), [7, 3.4, -1], [.76, 3.05, -.6], s.wt(2, 'Morgan'), -.07], [letter('CITADEL', '#0d2a55'), [-1.05, 1.1, .1], [0, 4.2, -.9], s.wt(2, 'Citadel'), .03]];
    const mk = s.wt(6, 'marked'); L.forEach((l, i) => { s.sfx.push({ n: 'whoosh', t: l[3] - .15 }, { n: 'stamp', t: mk + i * .28 }); });
    // the recruiter's inbox
    const box = texq(1.7, 1.05, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f5bff'; g.fillRect(0, 0, w, h * .26); block(g, 'Inbox  (1)', w * .06, h * .03, w * .88, h * .2, { font: 'InterX', c: '#ffffff', al: 'left' }); block(g, 'From: Renn', w * .06, h * .32, w * .88, h * .17, { font: 'InterB', c: NV, al: 'left' }); block(g, 'Citadel test: done.', w * .06, h * .53, w * .88, h * .2, { font: 'InterX', c: NV, al: 'left' }); block(g, 'No link needed.', w * .06, h * .76, w * .88, h * .15, { font: 'InterM', c: '#6b7080', al: 'left' }); }, 0, 0, .04, 0, { glow: 1, res: 300 });
    const mail = G(R(1.8, 1.15, .06, NV, 0, -.575, 0, .05), box); mail.position.set(-.55, 2.75, 0); s.add(mail);
    // gold paper when the offers land
    const conf = N(150, i => { const m = B(.06, .09, .012, ['#ffd23f!', '#fff0a8!', '#ff9b3d!'][i % 3], 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 11, y: 3 + r() * 6, z: -12 + r() * 14, v: .5 + r() * .7, p: r() * 9 }; });
    const lit = s.wt(7, 'once'); A.guides = s.wt(3); A.done = s.wt(3, 'every');
    const inbox = s.wt(9, 'inbox'); s.sfx.push({ n: 'msg', t: inbox }, { n: 'ding', t: A.done });
    s.cams.est = { eye: [0, 2.6, 9.6], look: [0, 3.5, -9], fov: 46, deep: 60 };
    s.cams.post = { eye: [0, 1.5, 8.6], look: [0, 2.95, -1], fov: 43, deep: 30 };
    s.cams.board = { eye: [0, 2.6, 3.4], look: [0, 4.12, SZ], fov: 35, deep: 40 };
    s.cams.town = (t, lt, k) => ({ eye: [0, lerp(5, 11, eio(k)), lerp(12, 17, eio(k))], look: [0, lerp(2.2, 1.6, k), -11], fov: 48, deep: 90 });
    s.cams.street = { eye: [1.6, 1.0, 5.6], look: [-.6, 2.6, -6], fov: 52, deep: 60 };
    s.cams.mail = { eye: [-.2, 1.7, 5.4], look: [-.5, 2.15, 0], fov: 40, deep: 20 };
    const base = { sky: s.lk.sky, ground: s.lk.ground, key: s.lk.key }, warm = { sky: [.52, .42, .46], ground: [.40, .28, .18], key: [1.1, .92, .80] };
    return (t, c) => {
      // the letters fly in, hang there, stamp themselves, and leave before the offers
      L.forEach(([g, a, b, tin, tilt], i) => { const k = eo((t - tin + .25) / .7), out = eio((t - s.wt(7) + .1) / .8); g.visible = t > tin - .25 && out < 1 && !(t >= s.wt(3) - .05 && t < s.wt(6) - .05); g.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + .06 * sin(t * 2.2 + i * 2) + out * 9, lerp(a[2], b[2], k)); g.rotation.set(0, (1 - k) * (i - 1) * 2.4, tilt + (1 - k) * (i - 1) * 1.2);
        const q = t - mk - i * .28; g.st.visible = q >= 0; g.st.scale.setScalar(q < .14 ? lerp(2.4, 1, cl(q / .14)) : 1); });
      // all of them, on the same frame
      const on = t >= lit; gold.forEach(m => m.visible = on); dark.forEach(m => m.visible = !on); offers.forEach(o => { o.visible = on; o.scale.setScalar(Math.max(.01, back((t - lit) / .35))); });
      const w = eo((t - lit) / .5); for (const k in base) s.lk[k] = base[k].map((v, i) => lerp(v, warm[k][i], w));
      conf.forEach(o => { const q = t - lit; o.m.visible = q >= 0 && q < 9; o.m.position.set(o.x + .25 * sin(q * 2 + o.p), Math.max(.03, o.y - q * o.v), o.z); o.m.rotation.set(q * 3 + o.p, o.p, q * 2); });
      mail.visible = t >= inbox - .05 && t < s.wt(10) - .1; mail.scale.setScalar(Math.max(.01, back((t - inbox) / .3)));
      const p = s.P.renn; p.straw.rotation.x = t >= lit && t < lit + .9 ? -.12 * sin((t - lit) * 17) * (1 - (t - lit) / .9) : 0;
    };
  },
  shots: `
1 cam est push long | rc:smug+hips | #wind:.6
2 cam post long | rc:point>renn+smug | #tick
3 cam board push long | - | #swoop
4 mcu rc push long | rc:smug+cross | #tick
5 xcu renn static dutch long | renn:flat | #ding
6 cam post long | rc:shock | #tick
.@themselves low renn orbit long f26 | renn:smug | #ding
7 cam street long | rc:shock+look>scr | #riser:.6
.@once cam town long | rc:shock+headhold | #fanfare ; #cheer:.7 ; #cash@Offers
.@end+2.6 low renn orbit- long f28 | renn:flat | #harp
8 mcu rc push long | rc:shock+shrug | #tick
9 cam mail long | renn:flat, rc:gasp+headhold | #tick
10 low renn orbit long f24 dutch- | renn:smug | #tick
11 cam board long | - | #ding
`,
};
export default D24;
