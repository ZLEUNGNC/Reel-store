// OL11B: Buffon's needle, part 2. The château's long gallery by candlelight: dark boards running away from us, a needle that is bent, a wire that becomes a circle and unrolls to pi.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, rod, setRod, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960) => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24, bc) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); if (bc) { g.lineWidth = 6; g.strokeStyle = bc; g.stroke(); } };
const INK = '#101426', PAPER = '#f4ecd6', RED = '#c2302a', BLUE = '#2456c8', GOLD = '#ffd23f';
const W = 1.1;   // board width = needle length; cracks run away from us at x = (k + 1/2) W
const dist = x => abs(x - (Math.round(x / W - .5) + .5) * W), crosses = (x, a) => W / 2 * abs(cos(a)) >= dist(x);

// sixty needles for the last experiment, with the crossings worked out from where they land
const RAIN = (() => { const r = rng('OL11B-rain24'); return N(60, () => { const x = -1.6 + r() * 3.2, z = -.85 + r() * 1.75, a = r() * PI; return { x, z, a, hit: crosses(x, a) }; }); })();
let rainN = 0;

const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0, p = n => S_.P(n);
  const pop = (u, x, y, f) => { const k = Math.max(.01, back(u / .22)); g.save(); g.translate(x, y); g.scale(k, k); f(); g.restore(); };
  const tag = (x, y, str, bg = PAPER, col = INK, size = 54) => { g.font = `${size}px InterX`; const w = g.measureText(str).width + 46; box(g, x - w / 2, y - size * .75, w, size * 1.5, bg, 22, INK); tx(g, str, x, y + 3, size, col, 'InterX', w); };
  if (!on(2, 'Instead')) {
    box(g, 50, 185, 980, 450, 'rgba(14,18,40,.94)', 36, GOLD);
    tx(g, 'BUFFON, 1700s', 540, 265, 84, GOLD, 'Anton', 900);
    tx(g, 'DROP A NEEDLE.', 540, 390, 104, '#fff', 'Anton', 900);
    tx(g, 'CHANCE IT CROSSES A CRACK?', 540, 510, 82, '#fff', 'Anton', 900);
    tx(g, 'needle length = board width', 540, 590, 46, '#cfd8ff');
  } else if (t < s.tEnd) {
    const rows = [
      [on(2, 'chance#2'), 'average crossings = chance', INK],
      [on(3, 'added'), 'bent: add up the bits', INK],
      [on(4, 'Twice'), '2 × length → 2 × crossings', INK],
      [on(6, 'two'), 'π boards of wire → 2 crossings', BLUE],
      [on(7, 'two'), '1 board → 2 ÷ π ≈ 0.64 ≈ 64%', RED],
    ].filter(r => r[0]);
    if (rows.length) { box(g, 60, 186, 960, 36 + rows.length * 74, 'rgba(244,236,214,.97)', 28, '#8a6a30'); rows.forEach((r, i) => tx(g, r[1], 540, 242 + i * 74, 56, r[2], 'InterX', 900)); }
    if (on(2, 'trick') && !on(2, 'average')) tag(540, 1490, on(2, 'crossings') ? 'count the CROSSINGS' : 'a trick…', GOLD, INK, 66);
    if (on(2, 'zero') && !on(3)) { const q = p('a'); if (q) pop(at(2, 'zero'), q[0], 1075, () => tag(0, 0, '0 crossings', '#8a8f9c', '#fff', 48)); }
    if (on(2, 'once') && !on(3)) { const q = p('b'); if (q) pop(at(2, 'once'), q[0] + 40, 1075, () => tag(0, 0, '1 crossing', '#1f7a45', '#fff', 48)); }
    if (on(2, 'average') && !on(2, 'chance#2') ) tag(540, 1490, 'each drop scores 0 or 1', PAPER, INK, 48);
    if (on(3, 'two') && !on(4)) {
      tag(270, 1060, 'bit 1: 0', BLUE, '#fff', 48); tag(810, 1060, 'bit 2: 1', RED, '#fff', 48);
      if (on(3, 'average')) tag(540, 1490, on(3, 'added') ? 'bent needle: 0 + 1' : 'work out each bit…', PAPER, INK, 58);
    }
    if (on(4) && !on(5)) {
      if (on(4, 'shape') && !on(4, 'Twice')) { tag(270, 1060, 'straight', PAPER, INK, 48); tag(810, 1060, 'wiggly', PAPER, INK, 48); tag(540, 1490, 'same length → same average', GOLD, INK, 54); }
      if (on(4, 'Twice')) tag(540, 1060, '2 boards long: 2 crossings', GOLD, INK, 52);
    }
    if (on(5, 'wide') && !on(6)) tag(540, 1490, on(5, 'exactly#2') ? (on(5, 'Every') ? 'EVERY time: exactly 2' : 'crosses exactly 2 times') : 'a wire circle, 1 board across', on(5, 'exactly#2') ? GOLD : PAPER, INK, 58);
    if (on(6, 'pi') && !on(8)) {
      for (let i = 1; i <= 3; i++) { const q = p('m' + i); if (q) tag(q[0], q[1] + 85, '' + i, PAPER, INK, 48); }
      const q = p('m4'); if (q) tag(Math.max(180, Math.min(q[0], 900)), q[1] - 85, 'π = 3.14…', GOLD, INK, 48);
      tag(540, 1490, on(7) ? 'our needle = 1 of those π boards' : 'the circle, unrolled: π boards', PAPER, INK, 52);
      if (on(7, 'one')) tag(p('m1') ? p('m1')[0] - 130 : 300, 1060, 'our needle', RED, '#fff', 48);
    }
    if (on(8) && !on(9)) { pop(at(8, 'two'), 540, 830, () => { box(g, -420, -190, 840, 380, PAPER, 40, RED); tx(g, 'CHANCE = 2 ÷ π', 0, -90, 92, INK, 'Anton', 760); if (on(8, 'sixty')) tx(g, '≈ 64%', 0, 80, 180, RED, 'Anton', 760); }); }
    if (on(9) && !on(10)) {
      const n = rainN, h = RAIN.slice(0, n).filter(q => q.hit).length;
      box(g, 90, 1420, 900, 270, 'rgba(14,18,40,.94)', 30, GOLD);
      tx(g, `drops: ${n}     crossings: ${h}`, 540, 1485, 58, '#fff');
      tx(g, 'π ≈ 2 × drops ÷ crossings', 540, 1565, 58, GOLD);
      if (h && on(9, 'work')) tx(g, `= ${2 * n} ÷ ${h} ≈ ${(2 * n / h).toFixed(2)}`, 540, 1645, 58, '#fff');
    }
    if (on(10) && !on(11)) {
      box(g, 80, 650, 920, 440, 'rgba(14,18,40,.96)', 36, GOLD);
      tx(g, 'Lazzarini’s answer', 540, 715, 50, '#cfd8ff');
      tx(g, '355 ÷ 113', 540, 815, 110, '#fff', 'Anton');
      const digits = (y, lead, str, n) => { g.font = '74px InterX'; const full = lead + str, w = g.measureText(full).width; let x = 540 - w / 2; g.textAlign = 'left'; g.textBaseline = 'middle'; [...full].forEach((ch, i) => { g.fillStyle = i >= lead.length && i < lead.length + n && on(10, 'six') ? GOLD : '#fff'; g.fillText(ch, x, y); x += g.measureText(ch).width; }); };
      digits(935, '= ', '3.1415929…', 8); if (on(10, 'pi')) digits(1025, 'π = ', '3.1415926…', 8);
      if (on(10, 'Suspiciously')) pop(at(10, 'Suspiciously'), 800, 1110, () => { g.rotate(-.12); tag(0, 0, 'too perfect?', RED, '#fff', 56); });
    }
    if (on(11) && !on(12)) tag(540, 1490, '3,408 drops. Not one more.', PAPER, INK, 58);
  }
  box(g, 40, 96, 230, 72, '#8fb4ff', 36); tx(g, 'PART 2/2', 155, 134, 40, INK);
};

const needle = (len = W, c = '#f4f6fa', tip = '#ff4a3a') => G(rod([-len / 2 + .03, 0, 0], [len / 2 - .03, 0, 0], .034, c + '!', 8), ...[-1, 1].map(q => S(.05, tip + '!', q * (len / 2 - .045), 0, 0, 1)));

export default {
  OL11B: {
    mood: 'nightin', hook: false, nofeat: true, music: 'folk*.5', look: { key: [1.15, .95, .7], sky: [.34, .34, .52], bgt: [.04, .05, .12], bgb: [.1, .1, .2], bloom: .45, vig: .45 }, apron: false, hud,
    end: { mode: 'puzzle', who: 'b', arm: ['present'] }, stk: { q: 'Needle HALF a board long. Chance it crosses a crack?', a: ['1/2', '1/π', '2/π'], ok: 1 },
    cast: { b: ['s3 h:curly/white t:suit/navy/white/gold l:char', 1.25, -5.0, -12, { to: 'cam' }] },
    set(s) {
      const r = rng('OL11B'), COL = ['#9a6238', '#8a5630', '#a66c40', '#925c34'];
      // dark boards running away down the gallery
      for (let k = -5; k <= 5; k++) { s.add(B(W - .02, .1, 26, COL[((k % 4) + 4) % 4], k * W, -.1, -4)); for (let i = 0; i < 22; i++) s.add(B(.008 + r() * .007, .003, .3 + r() * 1.1, '#8a5a36', k * W - .44 + r() * .88, 0, -12 + r() * 16, { cast: false })); }
      for (let k = -5; k <= 5; k++) s.add(B(.06, .012, 26, '#140a05', (k + .5) * W, -.008, -4, { cast: false }));
      // stone walls, a row of night windows with the moon, candelabra on either side
      s.add(B(18, 8, .2, '#39344a', 0, 0, -12));
      for (const x of [-3.6, 0, 3.6]) s.add(G(R(1.5, 3.6, .08, '#22305e!', 0, .9, 0, .5), B(.07, 3.6, .1, '#b09a68', 0, .9, .03), ...[1.9, 2.9].map(y => B(1.5, .06, .1, '#b09a68', 0, y, .03))).at(x, 0, -11.85));
      s.add(S(.32, '#f4f0d0!', .45, 3.75, -11.7, 2));
      const flames = [];
      for (const q of [-1, 1]) for (const z of [-2.6, -6.2, -9.6]) { const c = G(C(.2, .26, .08, '#b8913f', 0, 0, 0, 10), C(.04, .05, 1.35, '#b8913f', 0, .08, 0, 8), B(.6, .05, .05, '#b8913f', 0, 1.42, 0), ...[-.28, 0, .28].map(x => C(.035, .035, .22, '#f4ead2', x, 1.47, 0, 8))).at(q * 2.75, 0, z); for (const x of [-.28, 0, .28]) { const f = S(.055, '#ffc45a!', x, 1.76, 0, 1).sc(.8, 1.5, .8); c.add(f); flames.push(f); } s.add(c); }

      // the pieces: two needles, a bent one, a wiggly one, a double one, a wire, sixty more
      const a = s.prop('a', G(needle())), b = s.prop('b', G(needle()));
      const bits = [needle(W / 2, '#5f9bff', '#5f9bff'), needle(W / 2, '#ff6a55', '#ff6a55')].map(m => { s.add(m); return m; });
      const wig = G(); { const pts = N(9, i => [-.4 + i * .1, 0, (i % 2 ? 1 : -1) * .045 * (i > 0 && i < 8)]); for (let i = 0; i < 8; i++) wig.add(rod(pts[i], pts[i + 1], .03, '#f4f6fa!', 6)); } s.add(wig);
      const dbl = G(needle(2 * W)); s.add(dbl);
      const NS = 48, wire = N(NS, () => { const m = rod([0, 0, 0], [.1, 0, 0], .03, '#ffd23f!', 6); s.add(m); return m; });
      const gold = rod([0, 0, 0], [W, 0, 0], .06, '#ff4a3a!', 8); s.add(gold);
      const dots = N(2, () => { const q = G(S(.085, '#ffffff!', 0, 0, 0, 1), T(.15, .022, '#ffffff!', 0, 0, 0, 20).rx(PI / 2)); s.add(q); return q; });
      const marks = N(4, i => { const x = i < 3 ? -PI * W / 2 + (i + 1) * W : PI * W / 2; return s.prop('m' + (i + 1), G(B(.035, .05, i < 3 ? .34 : .5, '#ffffff!', 0, 0, 0))).at(x, .02, 0); });
      const rain = RAIN.map(q => { const m = G(needle(W, q.hit ? '#ffd23f' : '#aab4cc', q.hit ? '#ffd23f' : '#aab4cc')); m.ry(q.a); s.add(m); return m; });

      // the wire: k = 0 a circle one board across, k = 1 pulled straight (pi boards long)
      const shape = (k, cx, cz) => { const L = PI * W; const P = N(NS + 1, i => { const u = i / NS; const th = -PI / 2 + (u - .5) * TAU; const C_ = [cx + cos(th) * W / 2, cz - sin(th) * W / 2]; const L_ = [(u - .5) * L, 0]; return [C_[0] + (L_[0] - C_[0]) * k, .045, C_[1] + (L_[1] - C_[1]) * k]; }); wire.forEach((m, i) => setRod(m, P[i], P[i + 1])); };

      const PITCH = 68 * PI / 180, D_ = 14.93, LZ = .37;
      s.cam('floor', [0, D_ * sin(PITCH), LZ + D_ * cos(PITCH)], [0, 0, LZ], 28);
      s.cam('buf', [1.25, 1.7, -1.0], [1.25, 1.37, -5.0], 34);
      s.cam('hall', [1.2, 2.3, 6.4], [0, 1.25, -3], 40);

      return (t) => {
        const w = (n, x) => s.wt(n, x), since = (n, x) => t - w(n, x), after = (n, x) => t >= w(n, x);
        flames.forEach((f, i) => f.scale.set(.8, 1.5 + .25 * sin(t * 11 + i * 2.7), .8));
        [a, b, wig, dbl, gold, ...wire, ...dots, ...marks, ...bits, ...rain].forEach(m => m.visible = false);
        const lay = (m, x, z, ang, u = 1) => { m.visible = u >= 0; if (u < 0) return; const f = 1 - cl(u / .4) ** 2; m.position.set(x, .05 + 1.3 * f, z); m.rotation.set(0, ang + 2.5 * f, 0); };
        if (t < w(2)) lay(a, .3, .55, .45);
        else if (t < w(3)) {   // zero times, or once
          lay(a, -W, .05, 1.2, since(2, 'trick')); lay(b, W / 2, .05, .5, since(2, 'once') + .3);
          if (after(2, 'once')) { dots[0].visible = true; dots[0].position.set(W / 2, .08, .05); }
        } else if (t < w(4)) {   // the bend: two straight bits, one joint
          const J = [.3, .12], k = eio(cl(since(3, 'bend') / .9)), h = W / 2;
          [[PI + .62 * k, 0], [-.42 * k, 1]].forEach(([th, i]) => { const m = bits[i]; m.visible = true; m.position.set(J[0] + cos(th) * h / 2, .06, J[1] - sin(th) * h / 2); m.rotation.set(0, th, 0); });
          if (k >= .99 && after(3, 'crossings')) { const th = -.42, u = (W / 2 - J[0]) / cos(th); dots[0].visible = true; dots[0].position.set(W / 2, .09, J[1] - sin(th) * u); }
        } else if (t < w(5)) {
          if (!after(4, 'Twice')) { lay(a, -W * .9, .1, .35); if (after(4, 'shape')) { wig.visible = true; wig.position.set(W * .9, .06, .1); wig.rotation.set(0, -.3, 0); } }
          else { lay(dbl, 0, .1, .12, since(4, 'Twice')); if (since(4, 'Twice') > .4) dots.forEach((d, i) => { const x = (i - .5) * W; d.visible = true; d.position.set(x, .09, .1 - x * Math.tan(.12)); }); }
        } else if (t < w(8)) {
          // the circle: bent, then dropped three times, then unrolled
          const bend = eio(cl(since(5, 'bend') / 1.4)), unroll = eio(cl(since(6, 'circle') / 1.3));
          let cx = 0, cz = 0;
          if (after(5, 'Drop')) { const spots = [[w(5, 'Drop'), -.33, -.15], [w(5, 'exactly#2') - .2, .85, .2], [w(5, 'Every'), -.8, .25], [w(5, 'time') + .2, .2, -.1]]; let q = spots[0]; for (const x of spots) if (t >= x[0]) q = x; [, cx, cz] = q; }
          const k = after(6) ? unroll : 1 - bend; shape(k, cx, cz); wire.forEach(m => m.visible = true);
          if (after(5, 'crosses') && !after(6)) { const ck = (Math.round(cx / W - .5) + .5) * W, dx = ck - cx, h = Math.sqrt(Math.max(0, W * W / 4 - dx * dx)); dots.forEach((d, i) => { d.visible = true; d.position.set(ck, .1, cz + (i ? h : -h)); }); }
          marks.forEach((m, i) => m.visible = after(6, 'pi') && unroll > .95);
          if (after(7, 'one')) { gold.visible = true; setRod(gold, [-PI * W / 2, .09, 0], [-PI * W / 2 + W, .09, 0]); }
        } else if (t >= w(9) && t < w(10)) {
          rainN = Math.floor(cl(since(9, 'Drop') / Math.max(1, w(9, 'pi') - w(9, 'Drop'))) * RAIN.length);
          rain.forEach((m, i) => { if (i >= rainN) return; const q = RAIN[i]; lay(m, q.x, q.z, q.a); m.position.y = .045 + (i % 7) * .006; });
        }
      };
    },
    shots: `
1 cam hall static | - | #whoosh
2 cam floor static | - | #tick@crossings ; #clack@needle ; #clack@once ; #right@chance#2
3 cam floor static | - | #boing:.5@bend ; #tick@two ; #ding@added
4 cam floor static | - | #tick@shape ; #clack@Twice ; #ding@many
5 cam floor static | - | #swoop@bend ; #clack@Drop ; #clack@exactly#2 ; #clack@Every ; #ding@time
6 cam floor static | - | #slide@circle ; #ding@two
7 cam floor static | - | #tick@one ; #right@two
8 cam floor static | - | #stamp@sixty
9 cam floor static | - | #cards@Drop ; #ding@pi
10 cam floor static | - | #tick@three ; #spark@six ; #wrong:.5@Suspiciously
11 cam buf static | b:sus+shrug | #gavel:.6@one
12 cam hall static | b:smug+present | #whoosh
`,
  },
};
