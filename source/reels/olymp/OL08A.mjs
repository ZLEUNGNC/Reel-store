// OL08A: IMO 1986 problem 3, part 1. A five-sided square in Warsaw at sunset: a number on each of five lamp posts, the move shown with lights running from post to post.
import { K } from '../../core/player.mjs';
const { THREE, G, B, C, S, T, rod, poly, texq, bake, N, rng, rr, fit, cl, eio, back, sin, cos, PI, TAU } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 920, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
// the main camera looks down on the square
const PITCH = 38 * PI / 180, D = 16.5, FOV = 34, LOOK = [0, .15, 0], EYE = [0, LOOK[1] + D * sin(PITCH), D * cos(PITCH)];
const F = new THREE.Vector3(0, -sin(PITCH), -cos(PITCH)), RT = new THREE.Vector3(1, 0, 0), UP = new THREE.Vector3().crossVectors(RT, F);
const face = o => { o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(RT, UP, F.clone().negate())); return o; };
const put = (o, px, py, dist) => { const k = 2 * dist * Math.tan(FOV * PI / 360) / 1920; o.position.set(...EYE).addScaledVector(F, dist).addScaledVector(RT, (px - 540) * k).addScaledVector(UP, (960 - py) * k); o.scale.setScalar(k * 240); return face(o); };
const RAD = 1.8, V = N(5, i => [RAD * sin(i * TAU / 5), -RAD * cos(i * TAU / 5)]), LH = 1.0;   // the five corners, clockwise from the back

// ---- the board in the air (1000 x 370): the rules, then the example
const board = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); g.fillStyle = '#211a2e'; g.fillRect(0, 0, 1000, 370); g.strokeStyle = '#ffca6a'; g.lineWidth = 12; g.strokeRect(6, 6, 988, 358);
  const on = (n, w) => t >= s.wt(n, w);
  if (on(2, 'corner')) tx(g, 'a whole number at each corner' + (on(2, 'zero') ? ',  total > 0' : ''), 500, 56, 48, '#fff');
  else tx(g, 'THE PENTAGON GAME', 500, 185, 90, '#ffd23f', 'Anton');
  if (on(2, 'negative') && !on(3, 'move')) tx(g, 'some can be negative', 500, 140, 50, '#ff8a7a');
  if (on(3, 'move')) tx(g, 'the move, on a negative y:', 500, 125, 42, '#c8b8e0');
  if (on(4, 'So')) tx(g, 'x, y, z' + (on(4, 'becomes') ? '  →  x+y' : '') + (on(4, 'minus') ? ', −y' : '') + (on(4, 'z#2') ? ', z+y' : ''), 500, 196, 66, '#ffd23f');
  if (on(5, 'total') && !on(8)) tx(g, 'the total stays the same  ✓', 500, 276, 48, '#8dffb0');
  if (on(6, 'keep') && !on(8)) { g.fillStyle = '#211a2e'; g.fillRect(20, 244, 960, 66); tx(g, on(6, 'which') ? 'any negative left? go again. YOU pick which' : 'any negative left? go again', 500, 276, 46, '#8fd0ff'); }
  if (on(7, 'stop') && !on(8)) { box(g, 60, 308, 880, 52, '#ffd23f', 12); tx(g, on(7, 'forever') ? 'does it always STOP… or go round FOREVER?' : 'does it always STOP?', 500, 335, 40, '#211a2e', 'InterX', 850); }
  if (on(8, 'two')) tx(g, 'try:  total = 2 + 3 − 4 + 1 − 1 = 1', 500, 270, 48, '#fff');
  if (on(8, 'Fix')) { const two = on(9, 'two'), ask = on(10, 'comment'); if (ask) box(g, 60, 308, 880, 52, '#ffd23f', 12); tx(g, ask ? 'COMMENT: does it always stop?' : two ? 'fixed one negative…  TWO new ones!' : 'fix the −4', 500, 335, 44, ask ? '#211a2e' : two ? '#ff8a7a' : '#8fd0ff'); }
};

// what each lamp says at time t: [text, negative?]
const lampText = (s, i, t) => {
  const on = (n, w) => t >= s.wt(n, w);
  if (on(8)) {
    const first = [[8, 'two', '2'], [8, 'three', '3'], [8, 'minus', '−4'], [8, 'one', '1'], [8, 'minus#2', '−1']][i];
    if (!on(first[0], first[1])) return ['', 0];
    let v = first[2];
    if (i === 1 && on(8, 'one#3')) v = '−1'; if (i === 2 && on(8, 'positive')) v = '4'; if (i === 3 && on(8, 'three#3')) v = '−3';
    return [v, v[0] === '−'];
  }
  if (on(3, 'x') && i === 1) return [on(4, 'becomes') ? 'x+y' : 'x', 0];
  if (on(3, 'z') && i === 3) return [on(4, 'z#2') ? 'z+y' : 'z', 0];
  if (on(3, 'y') && i === 2) return on(4, 'minus') ? ['−y', 0] : ['y', 1];
  if (on(3, 'negative') && i === 2) return ['−', 1];
  if (on(3)) return ['', 0];
  if (on(2, 'negative') && i === 2) return ['−?', 1];
  return ['?', 0];
};

const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w);
  if (t < s.wt(2) - .06) {
    box(g, 60, 220, 960, 680, 'rgba(30,16,36,.92)', 40); g.strokeStyle = '#ffca6a'; g.lineWidth = 8; rr(g, 76, 236, 928, 648, 30); g.stroke();
    tx(g, 'IMO 1986 · PROBLEM 3', 540, 325, 76, '#ffd23f', 'Anton', 860);
    if (at(1, 'Can') < 0) { tx(g, 'ONLY 12 OF 210', 540, 490, 150, '#fff', 'Anton', 860); tx(g, 'TOP TEENAGERS', 540, 650, 100, '#fff', 'Anton', 860); tx(g, 'GOT FULL MARKS', 540, 790, 112, '#ff7a5a', 'Anton', 860); }
    else { tx(g, 'CAN YOU', 540, 520, 180, '#fff', 'Anton', 860); tx(g, 'SOLVE IT?', 540, 735, 180, '#ffd23f', 'Anton', 860); }
  }
  const e = at(11);
  if (e >= 0) {
    g.fillStyle = `rgba(20,8,24,${.8 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 480); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
    tx(g, 'does the game always end?', 540, 710, 60, '#fff');
    if (at(11, 'Follow') >= 0) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 905); g.scale(p, p); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92, '#fff'); g.restore(); tx(g, 'so you don’t miss it', 540, 1055, 52, '#fff'); }
  }
  box(g, 40, 100, 220, 70, '#ffd23f', 35); tx(g, 'PART 1/2', 150, 137, 40, '#211a2e');
};

export default {
  OL08A: {
    mood: 'dusk', hook: false, noend: true, music: 'tense*.5', look: { bloom: .25, vig: .4 }, apron: false,
    cast: {}, hud,
    set(s) {
      // cobbles
      const r = rng('OL08A'), L = [B(40, .1, 40, '#6a5a60', 0, -.14, 0)].slice(1);
      for (let x = -9; x < 9; x += .46) for (let z = -10; z < 9; z += .46) { const v = r(); L.push([.42, .08, .42, ['#8a7a78', '#7c6c6e', '#968480', '#83726c'][Math.floor(v * 4)], x + (Math.round(z / .46) % 2) * .2, -.08, z]); }
      s.add(B(40, .1, 40, '#5a4a52', 0, -.16, 0), bake(L, { cast: false }));
      // old town tenements round the square: tall ones behind, low ones at the sides
      const COL = ['#d9735a', '#e8b04a', '#7aa07a', '#c85a6a', '#e8d0a0', '#6a8ab0', '#b56a9a'], H = [];
      const house = (x, z, w, h, c, roofY = true) => { H.push([w - .05, h, 1.2, c, x, 0, z]); for (let k = 0; k < 4; k++) H.push([w * (1 - k * .24), .2, 1.0, '#8a3a32', x, h + k * .2, z]); H.push([w, .1, 1.3, '#f4e8d0', x, h - .05, z]); for (let j = 0; j < Math.floor((h - .5) / .62); j++) for (const q of [-.25, .25]) H.push([w * .24, .34, .06, r() < .5 ? '#ffd98a' : '#4a3a55', x + q * w, .7 + j * .62, z + .62]); H.push([w * .3, .5, .06, '#4a2a22', x, 0, z + .62]); };
      let i = 0; for (let x = -7.5; x < 7.6; x += 1.35) { house(x, -6.2 - (i % 2) * .15, 1.35, 2.4 + r() * 1.3, COL[i % COL.length]); i++; }
      for (const q of [-1, 1]) for (let z = -4.6; z < 3; z += 1.5) { house(q * 5.0, z, 1.3, 1.2 + r() * .7, COL[i % COL.length]); i++; }
      s.add(bake(H));
      // the king on his column
      s.add(G(C(.3, .36, .2, '#c8b8a0', 0, 0, 0, 8), C(.12, .15, 2.4, '#a5584a', 0, .2, 0, 10), C(.22, .22, .14, '#c8b8a0', 0, 2.6, 0, 8), B(.18, .4, .12, '#3f6a5a', 0, 2.74, 0), S(.1, '#3f6a5a', 0, 3.24, 0, 1), B(.05, .55, .05, '#3f6a5a', .16, 2.95, 0), B(.24, .05, .05, '#3f6a5a', .16, 3.35, 0)).at(-3.3, 0, -3.6));
      // the pentagon set into the paving
      s.add(...N(5, i => rod([V[i][0], .03, V[i][1]], [V[(i + 1) % 5][0], .03, V[(i + 1) % 5][1]], .05, '#ffca6a!')));
      // five lamp posts, each with its number on a round plate
      let now = 0;
      const lamps = V.map(([x, z], i) => {
        s.add(G(C(.2, .26, .14, '#2a2430', 0, 0, 0, 10), C(.06, .08, LH - .2, '#2a2430', 0, .1, 0, 8), T(.42, .035, '#ffca6a!', 0, .05, 0, 24).rx(PI / 2)).at(x, 0, z));
        const plate = texq(.86, .86, (g, W, Hh) => { const [v, neg] = lampText(s, i, now); g.clearRect(0, 0, W, Hh); g.beginPath(); g.arc(W / 2, Hh / 2, W * .47, 0, TAU); g.fillStyle = neg ? '#c8202f' : '#fff3d6'; g.fill(); g.lineWidth = W * .06; g.strokeStyle = '#2a2430'; g.stroke(); tx(g, v, W / 2, Hh / 2 + W * .03, W * .56, neg ? '#fff' : '#211a2e', 'InterX', W * .76); }, 0, 0, 0, 0, { key: () => lampText(s, i, now).join(), glow: 1, cut: true, res: 260 });
        face(plate).position.set(x, LH, z); s.add(plate);
        const glow = T(.56, .05, '#ffe45a!', x, .1, z, 32).rx(PI / 2); s.add(glow);
        return { plate, glow };
      });
      // the light that carries y to a neighbour
      const orb = G(S(.3, '#ff4a3a!', 0, 0, 0, 1)); const olab = texq(.62, .46, (g, W, Hh) => { g.clearRect(0, 0, W, Hh); box(g, 0, 0, W, Hh, '#c8202f', Hh / 2); tx(g, now >= s.wt(8) ? '−4' : '+y', W / 2, Hh / 2 + 3, Hh * .72, '#fff', 'InterX', W * .85); }, 0, 0, 0, 0, { key: () => now >= s.wt(8) ? 1 : 0, glow: 1, cut: true, res: 260 }); face(olab).position.set(0, .12, .36); orb.add(olab); s.add(orb);

      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      const panel = texq(1000 / 240, 370 / 240, board(s), 0, 0, 0, 0, { key: words, glow: 1, res: 240 }); put(panel, 540, 372, 9); s.add(panel);
      // a few townsfolk, seen in the opening shot
      const folk = [['s2 h:bun/brown t:shirt/red l:navy', -2.9, 1.4, 60], ['s4 h:crop/black t:sweater/tan l:char', 2.9, .4, -70], ['s6 h:bob/blond t:shirt/olive l:slate', 2.4, -2.6, -20]].map(([sp, x, z, y]) => s.extra(sp, x, z, y));

      s.cam('open', [5.5, 3.6, 10.5], [0, 1.7, -1], 38);
      s.cam('sq', EYE, LOOK, FOV);
      s.cam('end', [-6, 6.5, 11], [0, .8, -.5], 36);

      const fly = [[s.wt(4, 'Add'), s.wt(4, 'positive'), 1], [s.wt(4, 'Add'), s.wt(4, 'positive'), 3], [s.wt(8, 'Three#2'), s.wt(8, 'one#3'), 1], [s.wt(8, 'one#4'), s.wt(8, 'three#3'), 3]];
      return (t) => {
        now = t; panel.visible = t >= s.wt(2) - .06; folk.forEach(f => f.visible = t < s.wt(2));
        const lit = i => {
          const on = (n, w) => t >= s.wt(n, w);
          if (on(9, 'two') && !on(10)) return i === 1 || i === 3;
          if (on(8, 'Fix') && !on(9)) return i === (on(8, 'one#4') ? 3 : on(8, 'positive') || !on(8, 'Three#2') ? 2 : 1);
          if (on(3, 'negative') && !on(3, 'neighbours')) return i === 2;
          if (on(3, 'neighbours') && !on(4)) return i === 1 || i === 3;
          return false;
        };
        lamps.forEach((l, i) => { l.glow.visible = !!lit(i); l.glow.scale.setScalar(1 + .08 * sin(t * 8)); });
        // one light at a time: during line 4 it goes to x, then to z
        let f = null;
        fly.forEach((q, k) => { let a = q[0], b = q[1]; if (k < 2) { const m = (a + b) / 2; if (k === 0) b = m; else a = m; } else a = Math.max(a, b - .7); if (t >= a && t < b) f = { u: eio((t - a) / (b - a)), to: q[2] }; });
        orb.visible = !!f; if (f) { const p = V[2], q = V[f.to]; orb.position.set(p[0] + (q[0] - p[0]) * f.u, LH + .25 + .5 * sin(PI * f.u), p[1] + (q[1] - p[1]) * f.u); }
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@twelve
.@Can cam open static | - | #pop
2 cam sq static keep | - | #chalk@corner ; #wrong:.3@negative
3 cam sq static keep | - | #pop@negative ; #pop@x ; #pop@z
4 cam sq static keep | - | #whoosh@Add ; #right@z#2
5 cam sq static keep | - | #ding@total
6 cam sq static keep | - | #tick@keep ; #pop@which
7 cam sq static keep | - | #ding@stop ; #wrong:.3@forever
8 cam sq static keep | - | #pop@two ; #pop@three ; #pop@minus ; #pop@one ; #pop@minus#2 ; #tick@Fix ; #whoosh@Three#2 ; #right@positive ; #whoosh@one#4
9 cam sq static keep | - | #wrong:.5@two
10 cam sq static keep | - | #tick ; #ding@always
11 cam end pull | - | #whoosh ; #ding@Follow
`,
  },
};
