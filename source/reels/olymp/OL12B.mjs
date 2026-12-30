// OL12B: Putnam 2002 A2, part 2. From the grey rocks of a moon: the lighthouse keeper looks up at the same planet and cuts it through two of its lamps.
import { K } from '../../core/player.mjs';
const { THREE, G, B, C, S, T, D, rod, lathe, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960) => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24, bc) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); if (bc) { g.lineWidth = 6; g.strokeStyle = bc; g.stroke(); } };
const INK = '#0a1024', GOLD = '#ffd23f', ICE = '#eaf2ff', RED = '#c2302a', BLUE = '#2456c8';

const V = (x, y, z) => new THREE.Vector3(x, y, z), unit = (x, y, z) => V(x, y, z).normalize(), Y = V(0, 1, 0), Z = V(0, 0, 1);
const RAD_ = 1.25, CY = 3.62;
const DOTS = [unit(-.75, .35, .56), unit(.65, -.1, .75), unit(-.2, .85, .5), unit(.6, .65, .46), unit(-.1, -.75, .65)];   // the same five as part 1
const TWO = DOTS[0].clone().cross(DOTS[1]).normalize();   // the one slice through the centre and dots A and B
const TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => unit(...v).applyEuler(new THREE.Euler(.22, .2, .04)));
const side = (p, n) => p.dot(n) > 1e-6 ? 1 : p.dot(n) < -1e-6 ? -1 : 0;
const NAME = ['A', 'B', 'C', 'D', 'E'];

const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0, p = n => S_.P(n);
  const pop = (u, x, y, f) => { const k = Math.max(.01, back(u / .22)); g.save(); g.translate(x, y); g.scale(k, k); f(); g.restore(); };
  const tag = (x, y, str, bg = ICE, col = INK, size = 52) => { g.font = `${size}px InterX`; const w = g.measureText(str).width + 46; box(g, x - w / 2, y - size * .75, w, size * 1.5, bg, 22, INK); tx(g, str, x, y + 3, size, col, 'InterX', w); };
  const dot = (i, str, bg = ICE, col = INK, dx = 70, dy = -40) => { const q = p('d' + i); if (q) tag(q[0] + dx, q[1] + dy, str, bg, col, 44); };
  if (!on(2)) {
    box(g, 50, 185, 980, 340, 'rgba(8,12,34,.93)', 36, GOLD);
    tx(g, 'PUTNAM 2002', 540, 265, 90, GOLD, 'Anton', 900);
    tx(g, '5 dots on a ball.', 540, 375, 74); tx(g, 'Why does some half hold 4?', 540, 465, 66);
  } else if (t < s.tEnd) {
    const rows = [
      [on(2, 'both'), 'cut through the centre, A and B', INK],
      [on(3, 'both'), 'A, B count for BOTH halves', BLUE],
      [on(5, 'two#2'), '3 dots, 2 halves → one gets ≥ 2', INK],
      [on(6, 'Four'), '2 + 2 = 4 dots in one half ✓', '#146a38'],
    ].filter(r => r[0]);
    if (rows.length) { box(g, 60, 182, 960, 30 + rows.length * 64, 'rgba(234,242,255,.97)', 28, '#5a78c8'); rows.forEach((r, i) => tx(g, r[1], 540, 230 + i * 64, 50, r[2], 'InterX', 900)); }
    const bins = (top, bot) => { for (const [x, name, list, bg, col] of [[290, 'TOP half', top, GOLD, INK], [790, 'BOTTOM half', bot, BLUE, '#fff']]) { box(g, x - 225, 1430, 450, 200, bg, 30, INK); tx(g, name, x, 1475, 46, col); tx(g, list, x, 1565, 76, col, 'InterX', 420); } };
    if (on(2) && !on(3)) {
      if (on(2, 'two')) { dot(0, 'A', GOLD, INK, -55, -50); dot(1, 'B', GOLD, INK, 65, 45); }
      if (on(2, 'two') && !on(2, 'always')) tag(540, 1460, 'pick any 2 dots', ICE, INK, 58);
      if (on(2, 'always')) tag(540, 1460, on(2, 'both') ? 'through BOTH ✓' : 'swing the slice round…', on(2, 'both') ? GOLD : ICE, INK, 58);
    }
    if (on(3) && !on(4)) { dot(0, 'A', GOLD, INK, -55, -50); dot(1, 'B', GOLD, INK, 65, 45); bins(on(3, 'count') ? 'A B' : '', on(3, 'count') ? 'A B' : ''); }
    if (on(4) && !on(7)) {
      const done = on(6);
      dot(0, done ? '1' : 'A', GOLD, INK, -55, -50); dot(1, done ? '2' : 'B', GOLD, INK, 65, 45);
      const lit = [on(4, 'three'), on(4, 'one#2'), on(4, 'other#2')];
      if (!done) {
        [2, 3, 4].forEach((i, k) => { if (lit[k]) dot(i, NAME[i], side(DOTS[i], TWO) > 0 ? GOLD : '#2456c8', side(DOTS[i], TWO) > 0 ? INK : '#fff', k === 0 ? -55 : 65, k === 2 ? 45 : -45); });
        bins(['A B', ...[2, 3].filter((i, k) => lit[k]).map(i => NAME[i])].join(' '), ['A B', ...(lit[2] ? ['E'] : [])].join(' '));
        if (on(4, 'cut') && !on(5)) tag(540, 1700, 'on the cut? Even better: both', ICE, INK, 44);
      } else {
        if (on(6, 'plus')) { dot(2, '3', GOLD, INK, -55, -45); dot(3, '4', GOLD, INK, 65, -45); }
        tag(540, 1460, on(6, 'Four') ? 'top half: 4 dots' : on(6, 'plus') ? '2 on the cut + 2 more' : '2 on the cut…', GOLD, INK, 60);
        if (on(6, 'Done')) pop(at(6, 'Done'), 540, 1610, () => tag(0, 0, 'DONE ✓', '#1f7a45', '#fff', 100));
      }
    }
    if (on(7) && !on(8)) {
      tag(540, 1460, on(7, 'Through') ? 'cut THROUGH two dots' : on(7, 'random') ? 'not at random ✗' : 'the trick: WHERE to cut', on(7, 'Through') ? GOLD : ICE, INK, 62);
    }
    if (on(8) && !on(10)) {
      if (!on(9)) { tag(540, 1460, on(8, 'centre') ? 'the centre is INSIDE the pyramid' : on(8, 'no') ? 'no half holds all 4' : 'the 4-dot pyramid', on(8, 'centre') ? GOLD : ICE, INK, 52); if (on(8, 'centre')) { const q = p('mid'); if (q) tag(q[0], q[1] + 80, 'centre', '#ff8a7a', INK, 40); } }
      else {
        tag(540, 1460, on(9, 'four#2') ? 'a circle through 3 corners…' : on(9, 'only') ? 'so all 4 must be ON the cut' : on(9, 'every') ? 'all 4 on or above the floor…' : 'the cut = the floor', ICE, INK, 54);
        if (on(9, 'circle')) tag(540, 1590, '…misses the 4th', RED, '#fff', 62);
      }
    }
  }
  box(g, 40, 96, 230, 72, '#8fe0ff', 36); tx(g, 'PART 2/2', 155, 134, 40, INK);
};

const orient = (o, n, from = Y) => o.quaternion.setFromUnitVectors(from, n);
const house = () => {
  const off = S(.1, '#f4f6ff!', 0, .34, 0, 2), lit = G(S(.125, '#ffd23f!', 0, .34, 0, 2), T(.21, .022, '#ffd23f!', 0, .04, 0, 24).rx(PI / 2));
  const g = G(C(.14, .15, .05, '#6a5a48', 0, -.02, 0, 16), C(.055, .085, .27, '#f4f1ec', 0, .02, 0, 12), C(.075, .075, .06, '#d8322b', 0, .1, 0, 12), off, lit);
  g.off = off; g.lit = lit; return g;
};
const cutter = s => {   // the slice: a thin sheet of light, its circle, and a tint over the half it faces
  const disc = D(1.75, '#9ff4ff+@.2', 0, 0, 0, 48), ring = T(RAD_ + .025, .026, '#ffffff!', 0, 0, 0, 64), cap = lathe(N(13, i => [(RAD_ + .03) * sin(i * PI / 24), (RAD_ + .03) * cos(i * PI / 24)]), '#ffc21f+@.34', 0, 0, 0, 40);
  const g = { disc: G(disc), ring: G(ring), cap: G(cap) }; s.add(g.disc, g.ring, g.cap); g.disc.keep = g.ring.keep = g.cap.keep = 1;
  g.set = (n, { disc: d = 1, ring: r = 1, cap: k = 1, dx = 0 } = {}) => { for (const [o, v, from] of [[g.disc, d, Z], [g.ring, r, Z], [g.cap, k, Y]]) { o.visible = !!v; o.position.set(dx, CY, 0); orient(o, n, from); } };
  return g;
};

export default {
  OL12B: {
    mood: 'night', hook: false, nofeat: true, music: 'epic*.45', look: { sun: [-.8, .5, .45], key: [1.35, 1.1, .85], sky: [.3, .32, .5], ground: [.2, .2, .26], bgt: [.01, .01, .04], bgb: [.14, .07, .18], bloom: .4, vig: .4 }, apron: false, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['present'] }, stk: { q: '3 dots on a ball. Is there always a half with all 3?', a: ['Yes', 'No', 'Only if close'], ok: 0 },
    cast: { q: ['s1 h:curtain/grey t:sweater/navy l:char hat:beanie/red w:1.1 beard:grey', 1.55, .2, -18, { to: 'cam' }] },
    set(s) {
      const r = rng('OL12B');
      // the moon's ground: grey rock, craters, the keeper's telescope and crate of spare lamps
      s.add(B(30, .4, 12, '#8d8a93', 0, -.4, 3));
      for (let i = 0; i < 46; i++) { const x = -9 + r() * 18, z = -2.6 + r() * 7; if (abs(x - 1.55) < .6 && abs(z - .2) < .6) continue; const k = .08 + r() * .22; s.add(T(k, k * .22, '#a9a6b0', x, 0, z, 14).rx(PI / 2), D(k * .9, '#6c6a74', x, .012, z, 14).rx(-PI / 2)); }
      for (let i = 0; i < 34; i++) { const m = S(.14 + r() * .42, r() < .5 ? '#77747f' : '#97939d', -9 + i * .55 + r() * .3, r() * .08, -2.9 - r() * .5, 0); m.scale.y = .6 + r() * .7; s.add(m); }
      s.add(G(...[-.3, 0, .3].map((x, i) => rod([x, 0, i === 1 ? -.3 : .2], [0, 1.0, 0], .03, '#4a4038')), G(C(.12, .17, 1.1, '#c9a043', 0, -.55, 0, 14), C(.19, .19, .1, '#6a5230', 0, .5, 0, 14)).at(0, 1.1, 0).rz(.7)).at(-1.65, 0, .1));
      s.add(G(B(.6, .42, .45, '#7a5a38'), ...[-.16, .06, .2].map(x => S(.09, '#ffd76a!', x, .5, 0, 1))).at(2.45, 0, -.4));
      s.add(...N(240, i => S(.012 + (r() < .06 ? .022 : r() * .008), r() < .25 ? '#ffd9a0!' : '#dfe8ff!', -10 + r() * 20, -.5 + r() * 12, -8 - r() * 5, 0)));
      s.add(S(.8, '#ffb46a!', -5.2, 1.2, -10, 3));
      const planet = G(S(RAD_, '#2a72c4', 0, 0, 0, 4)); for (let i = 0; i < 26; i++) { const n = unit(r() - .5, r() - .5, r() - .5); if (DOTS.some(d => d.dot(n) > .97)) continue; const m = S(.13 + r() * .19, r() < .7 ? '#3f9a52' : '#c9b06a', 0, 0, 0, 2); m.scale.set(1, .16, .7 + r() * .5); m.position.copy(n).multiplyScalar(RAD_ - .012); orient(m, n); planet.add(m); }
      planet.position.set(0, CY, 0); s.add(planet);
      const glass = G(S(RAD_ - .02, '#4f9fe8@.26', 0, 0, 0, 4)); glass.position.set(0, CY, 0); s.add(glass);
      const core = s.prop('mid', G(S(.09, '#ff6a55!', 0, 0, 0, 2))).at(0, CY, 0);
      const to = n => [n.x * RAD_, CY + n.y * RAD_, n.z * RAD_], place = (m, n) => { m.position.set(...to(n)); orient(m, n); };
      const dots = N(5, i => { const m = house(); place(m, DOTS[i]); return s.prop('d' + i, m); });
      const spokes = [0, 1].map(i => { const m = rod([0, CY, 0], to(DOTS[i]), .022, '#ffd23f!', 6); s.add(m); return m; });
      const tet = N(4, i => { const m = house(); place(m, TET[i]); s.add(m); return m; });
      const edges = G(); for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) edges.add(rod(to(TET[i]), to(TET[j]), .018, '#ffd23f!', 6)); s.add(edges);
      // the circle through three corners of the pyramid: the fourth (number 0, nearest the top right) is nowhere near it
      const axis = TET[0].clone().negate(), loop = T(RAD_ * Math.sqrt(8 / 9), .04, '#ff5a4a!', 0, 0, 0, 64); loop.position.set(axis.x * RAD_ / 3, CY + axis.y * RAD_ / 3, axis.z * RAD_ / 3); orient(loop, axis, Z); s.add(loop);
      const cut = cutter(s);

      const DIST = 4 / Math.tan(15 * PI / 180);
      s.cam('orb', [0, 3.2, DIST], [0, 3.2, 0], 30);
      s.cam('keeper', [1.0, 1.55, 4.4], [1.55, 1.38, .2], 34);
      s.cam('moon', [-4.6, 1.15, 10.5], [.3, 2.55, 0], 37);

      return (t) => {
        const w = (n, x) => s.wt(n, x), after = (n, x) => t >= w(n, x), since = (n, x) => t - w(n, x);
        const pyramid = after(8) && !after(10);
        planet.visible = !pyramid; glass.visible = pyramid; edges.visible = pyramid; core.visible = pyramid || (after(2, 'centre') && !after(4));
        dots.forEach(m => m.visible = !pyramid); tet.forEach(m => m.visible = pyramid); spokes.forEach(m => m.visible = false); loop.visible = false;
        cut.set(Y, { disc: 0, ring: 0, cap: 0 });
        let lit = () => false;
        if (!after(2)) { }
        else if (!after(3)) {
          lit = i => i < 2 && after(2, 'two');
          if (after(2, 'slice')) { const k = eio(cl(since(2, 'slice') / Math.max(1, w(2, 'both') - w(2, 'slice')))); const n = TWO.clone().applyAxisAngle(DOTS[0], 1.9 * (1 - k)); cut.set(n, { cap: 0 }); spokes[0].visible = after(2, 'centre'); spokes[1].visible = k >= 1; }
        } else if (!after(4)) { lit = i => i < 2; const flip = after(3, 'count') && Math.floor(since(3, 'count') / .7) % 2; cut.set(flip ? TWO.clone().negate() : TWO); spokes.forEach(m => m.visible = true); }
        else if (!after(7)) {
          const when = [w(4, 'three'), w(4, 'one#2'), w(4, 'other#2')];
          lit = i => i < 2 || t >= when[i - 2];
          cut.set(TWO, { cap: after(6) ? 1 : 0 });
          if (after(6)) lit = i => i < 2 || (i < 4 && after(6, 'plus'));
        } else if (!after(8)) {
          const k = after(7, 'Through') ? eio(cl(since(7, 'Through') / .6)) : 0;
          const wild = unit(cos(t * 1.7), sin(t * 2.3), .35);
          if (after(7, 'where')) cut.set(wild.lerp(TWO, k).normalize(), { cap: k >= 1 }); else cut.set(TWO);
          lit = i => k >= 1 && i < 4;
        } else if (pyramid) {
          if (after(9, 'four#2')) loop.visible = true;
          const miss = after(9, 'circle') && Math.floor(t * 4) % 2 === 0;
          tet.forEach((m, i) => { m.lit.visible = after(9, 'four#2') ? (i > 0 || miss) : false; m.off.visible = !m.lit.visible; });
        } else lit = i => i < 4;
        dots.forEach((m, i) => { m.lit.visible = lit(i); m.off.visible = !m.lit.visible; });
      };
    },
    shots: `
1 cam moon static | - | #whoosh
2 cam orb static | - | #pop@two ; #swoop@slice ; #right@both
3 cam orb static | - | #tick@cut ; #ding@both
4 cam orb static | - | #pop@three ; #pop@one#2 ; #pop@other#2
5 cam orb static | - | #tick@two ; #ding@two#2
6 cam orb static | - | #tick@two ; #pop@plus ; #ding@Four ; #fanfare:.7@Done
7 cam orb static | - | #swish@where ; #clack@Through
8 cam orb static | - | #wrong:.4@no ; #ding@inside
9 cam orb static | - | #tick@four#2 ; #wrong:.5@circle
10 cam keeper static | q:smug+shrug | #tick
11 cam moon static | q:happy+wave | #whoosh
`,
  },
};
