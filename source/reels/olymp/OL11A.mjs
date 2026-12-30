// OL11A: Buffon's needle, part 1. A château salon by daylight: floorboards seen from straight above (cracks across the screen), silver needles, the count and the Italian.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, rod, texq, N, rng, rr, fit, cl, eo, back, sin, cos, abs, PI, TAU } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960) => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24, bc) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); if (bc) { g.lineWidth = 6; g.strokeStyle = bc; g.stroke(); } };
const INK = '#24140a', CREAM = '#fbf1da', RED = '#c8322b', BLUE = '#1f55c8', GOLD = '#ffd23f';

// the needles used in the diagrams: x, z (cracks run at z = k + 0.5, board width 1 = needle length), angle to the cracks in degrees
const DEMO = [[-1.15, -.3, 62], [1.1, .02, 14], [0, -.52, 108]];
const crosses = (z, a) => { const h = .5 * abs(sin(a * PI / 180)), d = abs(z - (Math.round(z - .5) + .5)); return d <= h; };

const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const pop = (u, x, y, f) => { const k = Math.max(.01, back(u / .22)); g.save(); g.translate(x, y); g.scale(k, k); f(); g.restore(); };
  const tag = (x, y, str, bg, col = '#fff', size = 54) => { g.font = `${size}px InterX`; const w = g.measureText(str).width + 44; box(g, x - w / 2, y - size * .75, w, size * 1.5, bg, 22, INK); tx(g, str, x, y + 3, size, col, 'InterX', w); };
  if (!on(2)) {
    box(g, 50, 185, 980, 520, 'rgba(36,20,10,.94)', 36, GOLD);
    tx(g, 'BUFFON, 1700s', 540, 270, 90, GOLD, 'Anton', 900);
    if (!on(1, 'Can')) {
      tx(g, 'DROP A NEEDLE,', 540, 405, 112, '#fff', 'Anton', 900); tx(g, 'FIND π', 540, 535, 140, '#fff', 'Anton', 900);
      if (on(1, 'six')) tx(g, on(1, 'fiddled') ? '6 decimal places... FIDDLED?' : '1901: π to 6 decimal places', 540, 645, 58, on(1, 'fiddled') ? '#ff6a55' : '#ffe9b0', 'InterX', 900);
    } else { tx(g, 'CAN YOU', 540, 425, 150, '#fff', 'Anton', 900); tx(g, 'SOLVE IT?', 540, 595, 160, GOLD, 'Anton', 900); }
  } else if (!on(10)) {
    // the notes: each line arrives once and stays
    const rows = [
      [on(3, 'exactly'), 'needle length = board width', INK],
      [on(4, "What's"), 'CHANCE it crosses a crack = ?', RED],
      [on(5, 'pi'), 'the answer has π in it', BLUE],
      [on(7, 'three'), 'Lazzarini: 3,408 drops', INK],
      [on(8, 'half'), 'MORE than ½, or LESS?', RED],
    ].filter(r => r[0]);
    if (rows.length) { box(g, 60, 186, 960, 40 + rows.length * 76, 'rgba(251,241,218,.96)', 28, '#8a6a30'); rows.forEach((r, i) => tx(g, r[1], 540, 246 + i * 76, 58, r[2], 'InterX', 900)); }
    const p = n => S_.P(n);
    if (on(3, 'exactly') && !on(4)) { const q = p('n0'); if (q) { tag(q[0] + 250, q[1], 'needle = 1', '#ffffff', INK); if (on(3, 'wide')) tag(q[0] - 260, q[1], '1 board', GOLD, INK); } }
    if (on(3, 'boards') && !on(3, 'exactly')) tag(540, 500, 'wooden floorboards', '#ffffff', INK);
    if (on(4) && !on(5)) {
      [['n1', 4, 'Drop', 'CROSSES'], ['n2', 4, 'anywhere', 'misses'], ['n3', 4, 'angle', 'CROSSES']].forEach(([id, n, w, str], i) => {
        const u = at(n, w) - .08; const q = p(id); if (u < 0 || !q) return; const hit = str === 'CROSSES'; pop(u, q[0], q[1] + (i === 2 ? -165 : 165), () => tag(0, 0, (hit ? '✓ ' : '✗ ') + str, hit ? '#1f7a45' : '#6a6a6a', '#fff', 46));
      });
      if (on(4, 'crack')) tag(540, 1470, 'a crack = where two boards meet', '#ffd23f', INK, 44);
    }
    if (on(5, 'circles') && !on(6)) tag(540, 1470, 'but no circles anywhere!', '#ffffff', INK, 52);
    if (on(6, 'work') && !on(7)) pop(at(6, 'work'), 540, 1490, () => tag(0, 0, 'needles → π', GOLD, INK, 70));
    if (on(7) && !on(8)) {
      tag(540, 640, 'Mario Lazzarini, 1901', '#ffffff', INK, 52);
      if (on(7, 'three')) { const n = Math.round(3408 * cl(at(7, 'three') / 2.2)); tag(540, 1490, 'drops: ' + n.toLocaleString('en-GB'), INK, GOLD, 70); }
      if (on(7, 'stop')) pop(at(7, 'stop'), 830, 760, () => { g.rotate(-.18); tag(0, 0, 'STOP!', RED, '#fff', 88); });
    }
    if (on(2, 'Buffon') && !on(3)) tag(540, 1480, 'COUNT BUFFON', CREAM, INK, 66);
    if (on(8) && !on(10)) {
      const pl = on(9) ? 1 + .04 * sin(t * 7) : 1;
      if (on(8, 'more')) { g.save(); g.translate(300, 1500); g.scale(pl, pl); box(g, -215, -70, 430, 140, '#1f7a45', 30, INK); tx(g, 'MORE than ½', 0, 4, 56); g.restore(); }
      if (on(8, 'less')) { g.save(); g.translate(780, 1500); g.scale(pl, pl); box(g, -215, -70, 430, 140, BLUE, 30, INK); tx(g, 'LESS than ½', 0, 4, 56); g.restore(); }
      if (on(9, 'comment')) tag(540, 1660, 'comment your guess', GOLD, INK, 56);
    }
  } else {
    const e = at(10); g.fillStyle = `rgba(30,16,8,${.8 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    pop(e, 540, 520, () => { box(g, -440, -250, 880, 500, CREAM, 40, GOLD); tx(g, 'PART 2', 0, -85, 250, INK, 'Anton', 800); tx(g, 'more than ½, or less?', 0, 80, 62, RED, 'InterX', 800); tx(g, 'no hard maths at all', 0, 170, 56, INK, 'InterX', 800); });
    if (on(10, 'Follow')) { const k = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 920); g.scale(k, k); box(g, -290, -80, 580, 160, BLUE, 80); tx(g, '+  Follow', 0, 6, 90); g.restore(); tx(g, 'so you don’t miss it', 540, 1065, 52); }
  }
  box(g, 40, 96, 230, 72, GOLD, 36); tx(g, 'PART 1/2', 155, 134, 40, INK);
};

const needle = (len = 1, c = '#e8edf4', tip = '#d8322b') => G(rod([-len / 2 + .03, 0, 0], [len / 2 - .03, 0, 0], .036, c, 8), ...[-1, 1].map(q => S(.052, tip, q * (len / 2 - .045), 0, 0, 1)), rod([-len / 2, -.02, .035], [len / 2, -.02, .035], .014, '#3a2414', 4));

export default {
  OL11A: {
    mood: 'gold', hook: false, noend: true, music: 'waltz*.5', look: { key: [1.15, 1.04, .86], bloom: .25, vig: .4, bgt: [.45, .34, .2], bgb: [.8, .66, .44] }, apron: false, hud,
    cast: { b: ['s3 h:curly/white t:suit/navy/white/gold l:char', 1.0, -4.6, -8, { to: 'cam', arm: 'present' }] },
    set(s) {
      const r = rng('OL11A'), W = ['#c8904e', '#bd8242', '#d29c58', '#b57a3c'];
      // boards run across, one unit wide, with a dark crack between each pair
      for (let k = -5; k <= 7; k++) { s.add(B(14, .1, .985, W[((k % 4) + 4) % 4], 0, -.1, k)); for (let i = 0; i < 26; i++) s.add(B(.25 + r() * .8, .003, .008 + r() * .008, '#96602c', -6 + r() * 12, 0, k - .4 + r() * .8, { cast: false })); }
      for (let k = -5; k <= 6; k++) s.add(B(14, .012, .048, '#2c170a', 0, -.008, k + .5, { cast: false }));
      // the salon: panelled wall, two tall windows, a fireplace, a chandelier
      s.add(B(16, 7, .2, '#d9cba6', 0, 0, -5.7), B(16, .9, .1, '#8a6a46', 0, 0, -5.56), B(16, .06, .12, '#c9a043', 0, .9, -5.55));
      for (const x of [-4.4, -2.2, 0, 2.2, 4.4]) s.add(G(B(1.5, .05, .06, '#c9a043', 0, 1.2, 0), B(1.5, .05, .06, '#c9a043', 0, 4.2, 0), B(.05, 3, .06, '#c9a043', -.75, 1.2, 0), B(.05, 3, .06, '#c9a043', .75, 1.2, 0)).at(x, 0, -5.57));
      for (const x of [-2.2, 2.2]) s.add(G(R(1.25, 2.9, .06, '#cfe8ff!', 0, 1.2, 0, .3), B(.06, 2.9, .08, '#f4ead2', 0, 1.2, .02), ...[2.0, 2.8, 3.5].map(y => B(1.25, .05, .08, '#f4ead2', 0, y, .02)), R(.35, 3.1, .15, '#8e1f2b', -.82, 1.1, .1, .1), R(.35, 3.1, .15, '#8e1f2b', .82, 1.1, .1, .1)).at(x, 0, -5.5));
      s.add(G(B(1.7, 1.15, .35, '#e8e2d4', 0, 0, 0), B(1.0, .75, .05, '#2a1a12', 0, 0, .18), B(2.0, .1, .5, '#e8e2d4', 0, 1.15, 0), S(.18, '#ff8a2a!', 0, .16, .2, 1), S(.12, '#ffd23f!', .15, .12, .22, 1), C(.1, .14, .4, '#c9a043', 0, 1.25, 0, 8)).at(0, 0, -5.35));
      s.add(G(rod([0, 1.3, 0], [0, .4, 0], .015, '#c9a043'), T(.55, .035, '#c9a043', 0, 0, 0, 20).rx(PI / 2), ...N(8, i => G(C(.025, .025, .18, '#fbf1da', 0, 0, 0, 6), S(.05, '#ffd76a!', 0, .24, 0, 1)).at(.55 * cos(i * PI / 4), 0, .55 * sin(i * PI / 4)))).at(0, 3.6, -4.2));
      // the Italian, with his box of needles
      const laz = s.extra('s1 h:parted/black t:suit/brown/white/red l:brown mo:black', -1.5, -4.4, 12, { sc: 1.05 });
      s.add(G(R(.8, .08, .5, '#6b4320', 0, .8, 0, .02), ...[-.33, .33].map(x => B(.07, .8, .4, '#4e2f16', x, 0, 0)), B(.3, .12, .2, '#8e1f2b', 0, .88, 0)).at(-.75, 0, -4.2));

      // diagram pieces
      const strip = s.prop('strip', G(B(9, .004, .95, '#ffd23f+@.4', 0, .002, 0, { cast: false }))); strip.at(0, 0, 0);
      const glows = N(2, i => { const q = B(9, .006, .07, '#ffd23f!', 0, .004, i ? .5 : -.5, { cast: false }); s.add(q); return q; });
      const nd = N(4, i => s.prop('n' + i, G(needle())));
      const hit = N(4, () => { const q = G(T(.13, .028, '#ffd23f!', 0, 0, 0, 20).rx(PI / 2)); s.add(q); return q; });
      const rr_ = rng('rain'), rain = N(46, i => { const q = G(needle(1, '#f4f6fa')); const x = -1.3 + rr_() * 2.6, z = -.9 + rr_() * 3.3, a = rr_() * 180; q.P = [x, z, a]; q.ry(a * PI / 180); s.add(q); return q; });

      const PITCH = 84 * PI / 180, D_ = 14.93, LZ = .18;
      s.cam('top', [0, D_ * sin(PITCH), LZ + D_ * cos(PITCH)], [0, 0, LZ], 26);
      s.cam('salon', [0, 2.7, 4.2], [0, 1.45, -4.4], 38);
      s.cam('buf', [1.0, 1.75, -.9], [1.0, 1.4, -4.6], 34);
      s.cam('laz2', [-1.1, 1.75, 1.0], [-1.1, 1.45, -4.4], 36);
      s.cam('laz', [-1.1, 1.85, .9], [-1.1, 1.35, -4.4], 36);

      return (t) => {
        const w = (n, x) => s.wt(n, x), since = (n, x) => t - w(n, x);
        laz.visible = true;
        // drop a needle: falls from above, turning, and lands
        const drop = (m, t0, x, z, a) => { const u = t - t0; m.visible = u >= 0; if (u < 0) return; const k = cl(u / .45), f = 1 - k * k; m.position.set(x + .15 * f, .04 + 1.6 * f, z - .25 * f); m.rotation.set(0, a * PI / 180 + 3.2 * f, 0); m.scale.setScalar(1 + .35 * f); };
        nd.forEach(m => m.visible = false); strip.visible = false; glows.forEach(q => q.visible = false); hit.forEach(q => q.visible = false);
        const lit = (i, x, z, a) => { if (!crosses(z, a)) return; const ck = Math.round(z - .5) + .5, d = ck - z, th = a * PI / 180; const along = d / -sin(th); hit[i].visible = true; hit[i].position.set(x + cos(th) * along, .06, ck); };
        if (t < w(2)) { drop(nd[0], w(1, 'dropping') - .2, .1, .25, 55); drop(nd[1], w(1, 'needle') - .2, -.9, .85, 8); drop(nd[2], w(1, 'floor') - .35, .8, 1.3, 140); }
        else if (t >= w(3) && t < w(4)) {
          strip.visible = t >= w(3, 'board#2') - .1; glows.forEach(q => q.visible = t >= w(3, 'boards') - .05);
          const k = eo(cl(since(3, 'exactly') / .6)); if (since(3, 'exactly') >= 0) { nd[0].visible = true; nd[0].position.set(0, .04, 0); nd[0].rotation.set(0, k * PI / 2, 0); nd[0].scale.setScalar(1); }
        } else if ((t >= w(4) && t < w(5)) || t >= w(8)) {
          const list = t < w(5) ? [[1, w(4, 'Drop') - .4, DEMO[0]], [2, w(4, 'anywhere') - .4, DEMO[1]], [3, w(4, 'angle') - .4, DEMO[2]]] : [[1, w(8), [0, -.3, 62]]];
          for (const [i, t0, [x, z, a]] of list) { drop(nd[i], t0, x, z, a); if (t > t0 + .45) lit(i, x, z, a); }
          const crackOn = t < w(5) && t >= w(4, 'crack'); glows.forEach(q => q.visible = crackOn);
        }
        const n6 = t >= w(6) && t < w(7) ? Math.floor(cl(since(6, 'dropping') / 1.8) * rain.length) : 0;
        rain.forEach((q, i) => { q.visible = i < n6; if (q.visible) { const u = since(6, 'dropping') - i * 1.8 / rain.length; const f = 1 - cl(u / .3); q.position.set(q.P[0], .035 + (i % 5) * .004 + 1.2 * f * f, q.P[1]); } });
      };
    },
    shots: `
1 cam top static | - | #whoosh
.@Italian cam laz2 static | - | #tick
.@just cam top static | - | #clack@dropping ; #clack@needle ; #clack@floor
.@Most cam laz2 static | - | #wrong:.5@fiddled
.@Can cam top static | - | #ding
2 cam buf static | b:smug+present | #pop@Buffon
3 cam top static | - | #tick@boards ; #slideup:.5@exactly ; #ding@needle
4 cam top static | - | #clack@Drop ; #clack@anywhere ; #clack@angle ; #tick@crack ; #right@angle
5 cam buf static | b:sus+shrug | #boing:.5@circles
6 cam top static | - | #cards@dropping ; #clack@needles
7 cam laz static | - | #count@three ; #stamp@stop
.@Most cam salon static | - | #tick
8 cam top static | - | #clack@So ; #tick@more ; #tick@less
9 cam top static | - | #ding@comment
10 cam salon static | b:happy+wave | #whoosh ; #ding@Follow
`,
  },
};
