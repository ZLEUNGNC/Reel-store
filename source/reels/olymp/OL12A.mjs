// OL12A: Putnam 2002 A2, part 1. Out in space: a blue planet with five lighthouses, a glowing plane that slices it through the middle.
import { K } from '../../core/player.mjs';
const { THREE, G, B, C, S, T, D, rod, lathe, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960) => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24, bc) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); if (bc) { g.lineWidth = 6; g.strokeStyle = bc; g.stroke(); } };
const INK = '#0a1024', GOLD = '#ffd23f', ICE = '#eaf2ff', RED = '#c2302a', BLUE = '#2456c8';

const V = (x, y, z) => new THREE.Vector3(x, y, z), unit = (x, y, z) => V(x, y, z).normalize(), Y = V(0, 1, 0), Z = V(0, 0, 1);
const RAD_ = 1.3, CY = 3.87;
const DOTS = [unit(-.75, .35, .56), unit(.65, -.1, .75), unit(-.2, .85, .5), unit(.6, .65, .46), unit(-.1, -.75, .65)];
const BOTH = V(0, .2, 1).cross(DOTS[1]).normalize().negate();   // a slice with dot 2 exactly on it
const RANDOM = unit(.93, -.35, .1);                              // a slice that splits them three and two
const TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => unit(...v).applyEuler(new THREE.Euler(.22, .2, .04)));
const sweep = t => unit(cos(t * .9), sin(t * .9), .25);
const away = k => TET[((k % 4) + 4) % 4].clone().negate();   // the half facing away from corner k holds exactly the other three
const count = (L, n) => L.filter(p => p.dot(n) >= -1e-6).length;
let pyr = 3;

const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0, p = n => S_.P(n);
  const pop = (u, x, y, f) => { const k = Math.max(.01, back(u / .22)); g.save(); g.translate(x, y); g.scale(k, k); f(); g.restore(); };
  const tag = (x, y, str, bg = ICE, col = INK, size = 52) => { g.font = `${size}px InterX`; const w = g.measureText(str).width + 46; box(g, x - w / 2, y - size * .75, w, size * 1.5, bg, 22, INK); tx(g, str, x, y + 3, size, col, 'InterX', w); };
  if (!on(2)) {
    box(g, 50, 185, 980, 500, 'rgba(8,12,34,.93)', 36, GOLD);
    tx(g, 'PUTNAM 2002', 540, 270, 92, GOLD, 'Anton', 900);
    if (!on(1, 'Can')) {
      tx(g, 'THE HARDEST UNI MATHS EXAM', 540, 390, 72, '#fff', 'Anton', 900);
      if (on(1, 'eighty')) tx(g, '80+ years', 540, 490, 66, '#cfd8ff');
      if (on(1, 'five')) tx(g, 'ONLY 5 FULL MARKS', 540, 595, 100, '#ff6a55', 'Anton', 900);
    } else { tx(g, 'CAN YOU', 540, 420, 140, '#fff', 'Anton', 900); tx(g, 'SOLVE IT?', 540, 580, 150, GOLD, 'Anton', 900); }
  } else if (!on(9)) {
    const rows = [
      [on(2, 'Prove'), '5 dots: prove some half holds 4', INK],
      [on(3, 'counts'), 'on the cut = counts for BOTH', BLUE],
      [on(6, 'misses'), '4 dots can fail (pyramid)', RED],
    ].filter(r => r[0]);
    if (rows.length) { box(g, 60, 186, 960, 36 + rows.length * 74, 'rgba(234,242,255,.97)', 28, '#5a78c8'); rows.forEach((r, i) => tx(g, r[1], 540, 242 + i * 74, 56, r[2], 'InterX', 900)); }
    if (on(2) && !on(3)) {
      for (let i = 0; i < 5; i++) { const q = p('d' + i); if (q && on(2, 'five')) tag(q[0] + 62, q[1] - 40, '' + (i + 1), ICE, INK, 40); }
      if (on(2, 'four')) tag(540, 1460, 'at least 4 of the 5', GOLD, INK, 62);
    }
    if (on(3) && !on(4)) {
      if (on(3, 'slice') && !on(3, 'each')) tag(540, 1460, 'cut straight through the CENTRE', ICE, INK, 54);
      if (on(3, 'each') && !on(3, 'dot')) tag(540, 1460, 'two halves, each with the circle', ICE, INK, 54);
      if (on(3, 'dot')) { const q = p('d1'); if (q) pop(at(3, 'dot'), Math.min(q[0] + 30, 880), q[1] + 110, () => tag(0, 0, 'on the cut', GOLD, INK, 46)); tag(540, 1460, on(3, 'both') ? 'in this half AND that half' : 'a dot on the cut…', ICE, INK, 56); }
    }
    if (on(4) && !on(5)) {
      tag(540, 1700, 'warm-up: 3 dots on a CIRCLE', ICE, INK, 50);
      if (on(4, 'two')) tag(540, 1460, 'this half holds 2', GOLD, INK, 62);
      if (on(4, 'easy')) tag(540, 1580, 'easy ✓', '#1f7a45', '#fff', 58);
    }
    if (on(5) && !on(6) && on(5, 'Slice')) {
      if (on(5, 'three')) { tag(250, 1460, `this side: ${count(DOTS, RANDOM)}`, GOLD, INK, 58); tag(830, 1460, `that side: ${count(DOTS, RANDOM.clone().negate())}`, BLUE, '#fff', 58); }
      else tag(540, 1460, 'slice at random…', ICE, INK, 56);
    }
    if (on(6) && !on(7)) {
      if (on(6, 'perfect')) tag(540, 1590, '4 corners of a pyramid', ICE, INK, 50);
      if (on(6, 'Every')) tag(540, 1460, pyr === 3 ? 'this half: 3 of 4. One missed!' : `this half: ${pyr} of 4`, GOLD, INK, 58);
    }
    if (on(7)) {
      tag(540, 1460, 'but 5 dots ALWAYS work…', ICE, INK, 58);
      if (on(7, 'why') && !on(8, 'Comment')) pop(at(7, 'why'), 540, 1600, () => tag(0, 0, 'WHY?', GOLD, INK, 110));
      if (on(8, 'Comment')) tag(540, 1600, 'comment how you’d slice it', GOLD, INK, 58);
    }
  } else {
    const e = at(9); g.fillStyle = `rgba(4,6,20,${.66 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    pop(e, 540, 500, () => { box(g, -440, -240, 880, 480, ICE, 40, GOLD); tx(g, 'PART 2', 0, -75, 250, INK, 'Anton', 800); tx(g, 'the solution', 0, 85, 72, BLUE, 'InterX', 800); tx(g, 'why 5 always works', 0, 170, 52, INK, 'InterX', 800); });
    if (on(9, 'Follow')) { const k = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 890); g.scale(k, k); box(g, -290, -80, 580, 160, BLUE, 80); tx(g, '+  Follow', 0, 6, 90); g.restore(); tx(g, 'so you don’t miss it', 540, 1040, 52); }
  }
  box(g, 40, 96, 230, 72, GOLD, 36); tx(g, 'PART 1/2', 155, 134, 40, INK);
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
  OL12A: {
    mood: 'night', hook: false, noend: true, music: 'orch*.5', look: { key: [1.15, 1.08, 1.05], sky: [.34, .4, .66], bgt: [.015, .02, .07], bgb: [.06, .08, .2], bloom: .4, vig: .4 }, apron: false, hud, cast: {},
    set(s) {
      const r = rng('OL12A');
      s.add(...N(260, i => S(.012 + (r() < .06 ? .022 : r() * .008), r() < .2 ? '#ffd9a0!' : '#dfe8ff!', -9 + r() * 18, -3 + r() * 14, -7 - r() * 5, 0)));
      s.add(S(.55, '#c9c4b8', 2.9, 6.6, -5, 3), S(.12, '#a8a296', 2.75, 6.7, -4.5, 1), S(.08, '#a8a296', 3.05, 6.45, -4.5, 1));
      // the planet, solid and glass
      const planet = G(S(RAD_, '#2a72c4', 0, 0, 0, 4)); for (let i = 0; i < 26; i++) { const n = unit(r() - .5, r() - .5, r() - .5); if (DOTS.some(d => d.dot(n) > .97)) continue; const m = S(.14 + r() * .2, r() < .7 ? '#3f9a52' : '#c9b06a', 0, 0, 0, 2); m.scale.set(1, .16, .7 + r() * .5); m.position.copy(n).multiplyScalar(RAD_ - .012); orient(m, n); planet.add(m); }
      planet.position.set(0, CY, 0); s.add(planet);
      const glass = G(S(RAD_ - .02, '#4f9fe8@.26', 0, 0, 0, 4)); glass.position.set(0, CY, 0); s.add(glass);
      const core = S(.085, '#ff6a55!', 0, CY, 0, 2); s.add(core);
      const place = (m, n) => { m.position.set(n.x * RAD_, CY + n.y * RAD_, n.z * RAD_); orient(m, n); };
      const dots = N(5, i => { const m = house(); place(m, DOTS[i]); return s.prop('d' + i, m); });
      const tet = N(4, i => { const m = house(); place(m, TET[i]); s.add(m); return m; });
      const edges = G(); for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const a = TET[i], b = TET[j]; edges.add(rod([a.x * RAD_, CY + a.y * RAD_, a.z * RAD_], [b.x * RAD_, CY + b.y * RAD_, b.z * RAD_], .018, '#ffd23f!', 6)); } s.add(edges);
      const cut = cutter(s);
      // the warm-up: a circle, three dots, half of it lit
      const at_ = (deg, k = 1) => [cos(deg * PI / 180) * RAD_ * k, CY + sin(deg * PI / 180) * RAD_ * k, 0];
      const circle = G(T(RAD_, .03, '#eaf2ff!', 0, CY, 0, 80)), cd = [200, 80, -20].map(a => G(S(.13, '#f4f6ff!', ...at_(a), 2))), half = G(T(RAD_, .075, '#ffd23f!', 0, 0, 0, 48, {}, PI)), diam = rod(at_(-45, 1.3), at_(135, 1.3), .022, '#9ff4ff!', 6), cl2 = [80, -20].map(a => G(S(.16, '#ffd23f!', ...at_(a), 2)));
      half.position.set(0, CY, 0); half.rotation.z = -45 * PI / 180; s.add(circle, ...cd, half, diam, ...cl2);

      const DIST = 4 / Math.tan(15 * PI / 180);
      s.cam('orb', [0, 3.2, DIST], [0, 3.2, 0], 30);
      s.cam('far', [-4.2, 4.6, 12.5], [0, 3.55, 0], 32);

      return (t) => {
        const w = (n, x) => s.wt(n, x), after = (n, x) => t >= w(n, x), since = (n, x) => t - w(n, x);
        const warm = after(4) && !after(5), pyramid = after(6) && !after(7);
        planet.visible = !warm && !pyramid; glass.visible = pyramid; edges.visible = pyramid && after(6, 'perfect') ; core.visible = pyramid || (after(3, 'centre') && !after(3, 'each'));
        circle.visible = half.visible = diam.visible = false; cd.forEach(m => m.visible = false); cl2.forEach(m => m.visible = false);
        cut.set(Y, { disc: 0, ring: 0, cap: 0 });
        let lit = () => false;
        dots.forEach((m, i) => { const born = after(2) ? w(2, 'five') + i * .14 : -1; const u = born < 0 || t >= born; m.visible = !warm && !pyramid && u; m.scale.setScalar(born > 0 && t >= born ? Math.max(.01, back((t - born) / .25)) : 1); });
        tet.forEach(m => m.visible = pyramid);
        if (!after(2)) { /* the opening: all five, turning slowly into view */ }
        else if (!after(3)) { if (after(2, 'half')) cut.set(unit(.2, 1, .12), { disc: 0 }); lit = i => after(2, 'four') && DOTS[i].dot(unit(.2, 1, .12)) >= 0; }
        else if (!after(4)) {
          if (after(3, 'slice')) { const k = eio(cl(since(3, 'slice') / 1.0)); cut.set(BOTH, { dx: 3.6 * (1 - k), ring: k >= 1, cap: after(3, 'each') && !(after(3, 'both') && Math.floor(since(3, 'both') / .55) % 2) }); }
          if (after(3, 'both') && Math.floor(since(3, 'both') / .55) % 2) cut.set(BOTH.clone().negate());
          lit = i => i === 1 && after(3, 'dot');
        } else if (warm) {
          circle.visible = true; cd.forEach((m, i) => m.visible = since(4, 'three') > i * .12);
          if (after(4, 'half')) { half.visible = diam.visible = true; } if (after(4, 'two')) cl2.forEach(m => m.visible = true);
        } else if (pyramid) {
          if (after(6, 'Every')) { const u = since(6, 'Every') / .9 + 1, k = Math.floor(u); const n = away(k - 1).lerp(away(k), eio(cl((u - k) / .3))).normalize(); cut.set(n, { disc: 0 }); pyr = count(TET, n); tet.forEach((m, i) => m.lit.visible = TET[i].dot(n) >= 0); }
          tet.forEach(m => { if (!after(6, 'Every')) m.lit.visible = false; m.off.visible = !m.lit.visible; });
        } else if (!after(6)) {
          if (after(5, 'Slice')) { const k = eio(cl(since(5, 'Slice') / Math.max(.6, w(5, 'split') - w(5, 'Slice')))); const n = sweep(3 * (1 - k)).lerp(RANDOM, k).normalize(); cut.set(n); if (after(5, 'three')) lit = i => DOTS[i].dot(RANDOM) >= 0; }
        }
        dots.forEach((m, i) => { m.lit.visible = lit(i); m.off.visible = !m.lit.visible; });
      };
    },
    shots: `
1 cam far static | - | #whoosh ; #ding@five
.@Can cam orb static | - | #ding
2 cam orb static | - | #pop@five ; #tick@half ; #ding@four
3 cam orb static | - | #swoop@slice ; #tick@each ; #right@both
4 cam orb static | - | #pop@three ; #swish@half ; #ding@two
5 cam orb static | - | #swish@Slice ; #wrong:.4@two
6 cam orb static | - | #tick@pyramid ; #wrong:.5@misses
7 cam orb static | - | #ding@five
8 cam far static | - | #tick@Comment
9 cam far static | - | #whoosh ; #ding@Follow
`,
  },
};
