// LR03 correlation: a beach. Three striped huts carry the charts, the ice-cream van has a queue, and the sun hangs over the lot.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, poly, rod, setRod, tube, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, shade } = K;

const HX = [-1.45, 0, 1.45], BZ = -1.96, BY = 2.75, BW = 1.22, BH = 1.6, MX = -.72;
const SUN = [MX, 5.35, -4];
// a board is 610 x 800 units
const INK = '#1b2a63', RED = '#d7402f', GRN = '#1f9d55';
// take any lean out of the cloud, so that its correlation really is zero
function flat(P) { const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n, k = P.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / P.reduce((a, p) => a + (p[0] - mx) ** 2, 0); return P.map(([x, y]) => [x, y - k * (x - mx)]); }
const PTS = (() => { const r = rng('lr03s'); return [N(16, i => { const x = .06 + i * .059; return [x, x]; }), N(16, i => { const x = .06 + i * .059; return [x, 1 - x]; }), flat(N(34, () => [.07 + r() * .86, .07 + r() * .86]))]; })();
const ICE = [3, 4, 6, 5, 8, 10], BURN = [2, 3, 5, 4, 7, 9];
const OIL = [2, 2.4, 2.2, 3.2, 3.9, 3.6, 4.8, 5.6, 5.3, 6.6, 7.4, 8.2];
const AIR = [OIL.map((v, i) => 10 - v + [0, .1, -.1, 0, .1, 0, -.1, 0, .1, 0, -.1, 0][i]), OIL.map((v, i) => 9 - v + [0, .1, -.1, 0, .1, 0, -.1, 0, .1, 0, -.1, 0][i])];

const board = (s, b) => (g, W, H, t) => {
  g.scale(W / 610, W / 610); g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 610, 800);
  const at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const tx = (str, x, y, size, c = INK, font = 'InterX', maxW = 570) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const axes = () => { g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(60, 170); g.lineTo(60, 700); g.lineTo(565, 700); g.stroke(); };
  const line = (P, k, c, w = 13) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); const n = (P.length - 1) * cl(k); P.forEach((p, i) => { if (i > n) return; i ? g.lineTo(...p) : g.moveTo(...p); }); const i = Math.floor(n), f = n - i; if (f > 0) g.lineTo(lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)); if (n > 0) g.stroke(); };

  if (!on(3, 'Plus')) {
    if (b === 0) { tx('THING A', 305, 120, 90); tx('🡑🡓', 305, 400, 10); }
    if (b === 1) tx('THING B', 305, 120, 90);
    if (b === 2) { tx('CORRELATION', 305, 120, 90, RED, 'Anton'); tx('do A and B', 305, 330, 80); tx('move', 305, 440, 100); tx('together?', 305, 550, 100); }
    if (b < 2) { // the same wiggle on both, moving as one
      axes(); const k = cl((t - s.wt(2, 'move')) / 1.4); line(N(9, i => [70 + i * 60, 560 - i * 32 - (b ? 1 : 1) * [0, 60, 20, 90, 50, 110, 60, 130, 90][i] + 40]), k, b ? '#2f6fd0' : RED);
    }
    return;
  }
  if (!on(4, 'Ice')) {   // one kind of picture per hut
    const title = ['+1', '−1', '0'][b], col = [GRN, RED, '#4a5270'][b];
    const shown = [on(3, 'Plus'), on(3, 'Minus'), on(3, 'zero')][b];
    tx(['PLUS ONE', 'MINUS ONE', 'ZERO'][b], 305, 62, 66, col, 'Anton');
    if (!shown) return;
    axes(); const t0 = s.wt(3, ['Plus', 'Minus', 'zero'][b]);
    PTS[b].forEach((p, i) => { if (t < t0 + i * .035) return; g.fillStyle = col; g.beginPath(); g.arc(75 + p[0] * 470, 690 - p[1] * 500, 17, 0, TAU); g.fill(); });
    if (b < 2 && t > t0 + .65) line([[75 + .03 * 470, 690 - (b ? .97 : .03) * 500], [75 + .97 * 470, 690 - (b ? .03 : .97) * 500]], (t - t0 - .65) / .4, INK, 7);
    tx([on(3, 'up') ? 'perfect line, going up' : '', on(3, 'down') ? 'perfect line, going down' : '', on(3, 'no') ? 'no straight line' : ''][b], 305, 755, 54, col);
    return;
  }
  if (b === 2) { tx('?', 305, 400, 300, '#c9c2ae', 'Anton'); return; }
  if (!on(7, 'markets')) {   // ice creams and sunburn, week by week
    tx(b ? 'SUNBURNS' : 'ICE CREAMS', 305, 66, 84, b ? RED : '#2f6fd0', 'Anton'); tx(b ? 'each week' : 'sold each week', 305, 134, 40);
    axes();
    (b ? BURN : ICE).forEach((v, i) => { const q = eo((t - s.wt(4, 'Ice') - i * .5) / .4); if (q <= 0) return; g.fillStyle = b ? RED : '#2f6fd0'; g.fillRect(90 + i * 78, 696 - v * 50 * q, 54, v * 50 * q); });
    if (on(4, 'correlated')) tx(on(4, 'other') ? 'up together ↗' : 'correlated', 305, 755, 56, GRN);
    if (on(6, 'together')) { rr(g, 80, 176, 450, 90, 20); g.fillStyle = GRN; g.fill(); tx('TOGETHER ✓', 305, 223, 58, '#fff'); }
    if (on(6, 'why')) { rr(g, 80, 280, 450, 90, 20); g.fillStyle = RED; g.fill(); tx('WHY?  ✗', 305, 327, 58, '#fff'); }
    return;
  }
  tx(b ? 'AIRLINE B' : 'AIRLINE A', 305, 66, 84, b ? '#2f6fd0' : RED, 'Anton'); tx('share price (made-up)', 305, 134, 40);
  axes();
  const P = AIR[b].map((v, i) => [70 + i * 44.5, 690 - v * 58]), k = cl((t - s.wt(7, 'two')) / Math.max(1, s.wt(7, 'other', 1, 'e') - s.wt(7, 'two')));
  line(P, k, b ? '#2f6fd0' : RED);
  if (on(7, 'oil')) tx('oil ↑  so shares ↓', 305, 755, 54);
  else if (on(7, 'closely')) tx(on(7, 'Not') ? 'not because of each other' : 'move as one', 305, 755, 48, GRN);
};

export default {
  LR03: lesson('LR03', 'WHAT IS LINEAR\nREGRESSION?', {
    mood: 'sea', music: 'quirky*.6', look: { key: [1.35, 1.2, .95], exp: 1.04 },
    end: { mode: 'prob', who: 'v,r', arm: ['present', 'thumbs2'] }, stk: { qs: [['Two shares always move in exactly opposite straight-line steps. Correlation?', ['−1', '0', '+1', '2'], 0]] },
    cast: { v: ['s2 h:curtain/blond t:tee/yellow l:sky f:brown', -2.35, .4, 40, { to: 'cam' }], r: ['s5 h:pony/black t:vest/navy/white/sky l:tan g:shades hat:bucket/cream', -7, 1, 180, { to: 'cam' }] },
    set(s) {
      const at = (n, w) => s.wt(n, w);
      // ---- sand, sea, sky
      s.add(PR.floor(30, 14, '#eccf8e').at(0, 0, -1), ...N(5, i => B(34, .1, 2.2, ['#2f86b8', '#2a7aad', '#3a96c4'][i % 3], 0, -.08 + i * .004, -9 - i * 2.1)), ...N(26, i => { const r = rng('sh' + i); return B(.5 + r(), .02, .08, '#f4fbff!', -12 + r() * 24, .04, -8.2 - r() * 7); }), ...N(120, i => { const r = rng('pb' + i); return S(.02 + r() * .03, ['#c9a86a', '#fff2d0', '#b8945a'][i % 3], -5 + r() * 11, .015, -1.4 + r() * 5, 0); }));
      s.add(PR.cloud(-6, 6.4, -13, 1.3), PR.cloud(5, 7.2, -14, 1.6), PR.cloud(7.5, 4.6, -12, .9));
      // ---- the huts
      const cols = ['#e0564a', '#2f86b8', '#f2a93b'];
      HX.forEach((x, i) => {
        s.add(B(1.36, 3.62, 1.1, '#f7f1e1', x, 0, -2.56), ...N(8, k => k % 2 === 0 && B(.17, 3.62, .02, cols[i], x - .595 + k * .17, 0, -2.0)), poly([[-.76, 0], [.76, 0], [0, .42]], 1.3, cols[i], x, 3.62, -2.52), S(.07, '#fff', x, 4.08, -1.9, 1), B(BW + .08, BH + .08, .03, '#6b4a30', x, BY - BH / 2 - .04, BZ - .025), B(.62, 1.5, .03, shade(cols[i], .8), x, .04, -1.99), S(.035, '#ffd23f', x + .2, .8, -1.95, 0), B(1.4, .14, .5, '#a5744a', x, 0, -1.8));
        s.add(texq(BW, BH, board(s, i), x, BY, BZ, 0, { dyn: 1, res: 520, em: .3 }));
      });
      s.add(G(rod([0, 0, 0], [0, 1.9, 0], .03, '#f4f1ec'), C(0, 1.0, .4, '#e0564a', 0, 1.75, 0, 10), C(0, .55, .42, '#f7f1e1', 0, 1.77, 0, 10)).at(-3.0, 0, -.6).rz(.12), B(.9, .02, 1.6, '#2f86b8', -2.9, .002, .4), S(.2, '#ff5a8a', 2.0, .2, .9, 2), G(C(.2, .14, .3, '#2f9d55', 0, 0, 0, 10), T(.14, .012, '#2f9d55', 0, .3, 0, 12, {}, PI)).at(-1.6, 0, .6));
      // ---- the van and its queue
      const scoop = (x, y, z, c) => G(C(.05, .004, .16, '#d99a4a', 0, -.16, 0, 8), S(.07, c, 0, .03, 0, 1)).at(x, y, z);
      s.add(G(R(2.1, 1.55, 1.1, '#fff6e6', 0, .35, 0, .14), R(2.14, .34, 1.14, '#ff8fb0', 0, .5, 0, .05), B(1.0, .62, .03, '#3a2b3f', -.2, 1.0, .56), B(1.1, .06, .26, '#ff8fb0', -.2, .96, .66), ...N(6, k => B(.19, .05, .36, k % 2 ? '#ff8fb0' : '#ffffff', -.675 + k * .19, 1.68, .7).rx(.3)), sign('ICE CREAM', 1.3, .26, { bg: '#2a1f4a', c: '#fff', font: 'Lilita' }, -.1, 2.1, .5), ...[-.7, .7].map(q => C(.3, .3, .16, '#23252f', q, .3, .5, 14).rx(PI / 2)), C(.34, .03, .8, '#d99a4a', .55, 1.9, -.1, 12), S(.34, '#ffd6e4', .55, 2.85, -.1, 1), S(.25, '#fff6e6', .55, 3.22, -.1, 1)).at(4.5, 0, -1.0));
      const Q = [[4.3, -.1], [3.75, .08], [3.2, .26], [2.65, .44], [2.1, .62]];
      const specs = ['s3 h:buzz/dark t:tee/orange l:navy', 's1 h:pigtails/ginger t:tee/pink l:sky', 's6 h:curly/black t:tee/lime l:tan', 's2 h:side/brown t:tee/red l:slate', 's7 h:afro/black t:tee/white l:teal'];
      const queue = Q.map(([x, z], i) => { const b = s.extra(specs[i], x, z, 82); if (i < 2) s.add(scoop(x + .24, 1.05, z - .2, i ? '#8a5a34' : '#ffd6e4')); return b; });
      // sunburnt nose and cheeks on the man by the towel
      s.P.v.head.add(...[[-.12, -.07], [.12, -.07], [0, -.03]].map(([x, y]) => S(.05, '#ff3b2f@.75', x, y, .2, 1)));
      // the researcher's binoculars
      const bino = s.prop('bino', G(...[-1, 1].map(q => C(.055, .07, .2, '#23252f', q * .07, 0, 0, 10).rx(PI / 2)), B(.08, .04, .05, '#23252f', 0, -.01, .09)));
      // ---- the sun, the thing that drives both
      const sun = G(S(.46, '#ffd23f!', 0, 0, 0, 3), ...N(12, i => { const a = i / 12 * TAU; return rod([cos(a) * .58, sin(a) * .58, 0], [cos(a) * .84, sin(a) * .84, 0], .035, '#ffb81c!'); })).at(...SUN); s.add(sun);
      const arrow = (c, r) => { const m = rod([0, 0, 0], [0, 1, 0], r, c, 6), h = C(0, r * 3.6, r * 8, c, 0, 0, 0, 8); s.add(m, h); return (a, b, k) => { m.visible = h.visible = k > 0; if (k <= 0) return; const e = a.map((v, j) => lerp(v, b[j], eo(k))); setRod(m, a, e); const d = e.map((v, j) => v - a[j]), L = Math.hypot(...d) || 1; h.position.set(e[0] - d[0] / L * r * 6, e[1] - d[1] / L * r * 6, e[2] - d[2] / L * r * 6); h.quaternion.copy(m.quaternion); }; };
      const beamA = arrow('#ffb81c!', .04), beamB = arrow('#ffb81c!', .04);
      // line 2: the scale, minus one to one
      const scale = texq(3.0, .6, (g, W, H, t) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, W, H); const x = v => W / 2 + v * W * .39; g.fillStyle = RED; g.fillRect(x(-1), H * .64, x(0) - x(-1), H * .13); g.fillStyle = GRN; g.fillRect(x(0), H * .64, x(1) - x(0), H * .13); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${H * .46}px InterX`; [[-1, '−1', RED], [0, '0', INK], [1, '+1', GRN]].forEach(([v, str, c]) => { if (v && t < s.wt(2, v < 0 ? 'minus' : 'one#2')) return; g.fillStyle = c; g.fillText(str, x(v), H * .32); }); const a = eio((t - s.wt(2, 'minus') + .3) / .3), b = eio((t - s.wt(2, 'to') + .05) / .5), v = -a + 2 * b; g.fillStyle = INK; g.beginPath(); g.moveTo(x(v), H * .66); g.lineTo(x(v) - H * .16, H * .97); g.lineTo(x(v) + H * .16, H * .97); g.fill(); }, 0, 4.36, -1.8, 0, { dyn: 1, res: 360 }); s.add(scale);
      // the wrong arrow: ice cream -> sunburn, struck out
      const wrong = G(texq(2.3, .42, (g, W, H, t) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, W, H); g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; const str = 'ICE CREAM  →  SUNBURN'; fit(g, str, W * .92, H * .5, 'InterX'); g.fillText(str, W / 2, H * .53); if (t >= s.wt(5, 'burn')) { g.strokeStyle = RED; g.lineWidth = H * .13; g.beginPath(); g.moveTo(W * .36, H * .12); g.lineTo(W * .64, H * .9); g.moveTo(W * .64, H * .12); g.lineTo(W * .36, H * .9); g.stroke(); } }, 0, 0, 0, 0, { dyn: 1, res: 420 })).at(MX, 4.02, -1.7); s.add(wrong);
      // ---- the banner plane
      const plane = (c, sc = 1) => { const prop = B(.03, .36, .03, '#23252f', -.36, -.18, 0); const g = G(R(.62, .17, .17, c, 0, -.085, 0, .07), B(.2, .03, .8, shade(c, .85), -.04, -.01, 0), poly([[0, 0], [.16, 0], [.2, .22], [.1, .22]], .03, shade(c, .85), .14, .06, 0), prop).sc(sc); g.propeller = prop; s.add(g); return g; };
      const towP = plane('#e0564a', 1.1);
      const banner = G(texq(1.9, .5, (g, W, H, t) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, W, H); g.strokeStyle = RED; g.lineWidth = H * .09; g.strokeRect(0, 0, W, H); const why = t >= s.wt(6, 'never'); const str = why ? 'BUT WHY ??' : 'THEY MOVE TOGETHER'; g.fillStyle = why ? RED : INK; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, str, W * .9, H * .6, 'Anton'); g.fillText(str, W / 2, H * .55); }, 0, 0, 0, 0, { dyn: 1, res: 420 }), rod([-.95, .2, 0], [-1.22, 0, 0], .008, '#23252f'), rod([-.95, -.2, 0], [-1.22, 0, 0], .008, '#23252f')); s.add(banner);
      // ---- two airlines and a barrel of oil
      const jets = [plane(RED, .95), plane('#2f6fd0', .95)];
      const oil = G(C(.36, .36, .82, '#2c2f3a', 0, -.41, 0, 16), ...[-.41, -.05, .37].map(y => T(.368, .022, '#8a8d96', 0, y, 0, 18).rx(PI / 2)), sign('OIL', .5, .28, { bg: '#ffd23f', font: 'InterX' }, 0, 0, .37)).at(MX, 5.1, -4); s.add(oil);
      const oilA = arrow('#23252f', .035), oilB = arrow('#23252f', .035);
      // the cloud that hides the sun
      const cloud = G(...[[0, 0, 0, .62], [.62, -.1, .05, .46], [-.62, -.12, 0, .48], [.15, .28, -.05, .48], [-.3, .2, .1, .4], [1.05, -.2, 0, .3]].map(p => S(p[3], '#dfe6ee', p[0], p[1], p[2], 2))); s.add(cloud);

      // ---- cameras
      const one = x => ({ eye: [x * .9, 2.35, BZ + 4.75], look: [x, 2.3, BZ], fov: 40 });
      s.cams.wide = { eye: [.5, 2.0, 8.9], look: [0, 2.55, -2], fov: 40 };
      // line 3: slide from hut to hut as each is named
      const track = t => { const a = eio((t - at(3, 'Minus') + .1) / .6), b = eio((t - at(3, 'zero') + .3) / .6); return one(HX[0] + (HX[1] - HX[0]) * a + (HX[2] - HX[1]) * b); };
      s.cams.track = track;
      s.cam('two', [MX - .15, 2.3, 5.1], [MX, 2.52, -1.96], 40);
      s.cam('van', [1.7, 2.7, 8.3], [3.55, 2.0, -.5], 40);
      s.cam('hunt', [.55, 1.15, 4.0], [-.65, 4.0, -3], 52);
      return (t, c) => {
        const l3 = at(3), l4 = at(4), l6 = at(6), l7 = at(7), l8 = at(8);
        // sun: there except while oil takes its place
        const oilUp = t >= at(7, 'oil') && t < l8 - .1;
        sun.visible = !(t >= l7 - .1 && t < l8 - .1); sun.position.y = t >= l8 - .1 ? SUN[1] + .75 : SUN[1]; sun.rotation.z = t * .15; sun.scale.setScalar(1 + .12 * eio((t - at(5, 'sun')) / .3) - .12 * eio((t - at(6)) / .3) + .2 * eio((t - at(8, 'sun')) / .4));
        const drive = t >= at(5, 'sun') && t < l6, found = t >= at(8, 'sun');
        const ba = drive ? (t - at(5, 'drives')) / .5 : found ? (t - at(8, 'sun')) / .4 : -1;
        beamA([MX - .25, sun.position.y - .6, -3.7], [HX[0] + .25, 3.66, -1.9], ba); beamB([MX + .25, sun.position.y - .6, -3.7], [HX[1] - .25, 3.66, -1.9], ba);
        scale.visible = t < l3 - .1;
        wrong.visible = t >= at(5) - .05 && t < at(5, 'sun');
        // banner plane crosses on line 6 and hangs over the huts
        const fly = t >= l6 - .1 && t < l7 - .1; towP.visible = banner.visible = fly;
        if (fly) { const u = eo((t - l6 + .1) / 1.1), x = lerp(2.6, MX - .42, u) - .04 * cl(t - l6 - 1), y = 4.03 + .04 * sin(t * 2.2); towP.position.set(x - .9, y, -1.5); banner.position.set(x + .5, y, -1.5); banner.rotation.y = .04 * sin(t * 3); towP.propeller.rotation.x = t * 30; }
        const air = t >= l7 - .1 && t < l8 - .1;
        jets.forEach((j, i) => { j.visible = air; if (!air) return; const fall = eio((t - at(7, 'oil')) / 1.2); j.position.set((i ? .2 : -1.62) - .12 * sin(t * .7), 4.4 + .08 * sin(t * 2.4) - .22 * fall, -1.7); j.rotation.z = .2 * fall; j.propeller.rotation.x = t * 30; });
        oil.visible = oilUp; if (oilUp) { oil.scale.setScalar(Math.max(.01, back((t - at(7, 'oil')) / .3))); oil.rotation.y = .2 * sin(t * 1.4); }
        const oa = oilUp ? (t - at(7, 'oil') - .25) / .4 : -1;
        oilA([MX - .42, 4.9, -3.8], [-1.45, 4.55, -1.9], oa); oilB([MX + .42, 4.9, -3.8], [0, 4.55, -1.9], oa);
        const hid = t >= l8 - .1; cloud.visible = hid; if (hid) cloud.position.set(SUN[0] + 2.4 * eio((t - at(8, 'hidden') + .05) / .7), SUN[1] + .6, -3.3);
        bino.visible = t >= l8 - .1 && t < s.u[8].s; bino.position.set(-1.0, 1.62, -1.23); bino.rotation.set(.5, PI, 0);
        queue.forEach(b => b.visible = t >= l4 - .1); queue.forEach((b, i) => b.act = t >= at(4, 'goes') && t < l6 ? 'jump' : 'idle');
      };
    },
    shots: `
1 wide long static | - |
2 wide long static | - | #gull ; #slideup@move ; #ding@one
3 cam track long static | - | #tick@Plus ; #slot@up ; #whoosh@Minus ; #slidedown@down ; #whoosh@zero ; #click@no
4 cam van long push | - | #bell ; #splash:.4
.@sunburn cam two long static | - | #count@sunburn ; #right@correlated ; #level@goes
5 cam two long static | - | #wrong:.5@burn ; #harp@sun ; #whoosh@drives
6 cam two long static | - | #plane ; #ding@together ; #sting:.5@why
7 cam two long static | - | #swoop@airline ; #tick@closely ; #wrong:.4@other ; #boom:.5@oil
8 cam hunt long push | r:at>-1.0/-0.95/180+think | #wind ; #spark@sun
`,
  }),
};
