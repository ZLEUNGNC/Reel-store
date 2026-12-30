// OL06A: Putnam 1953, part 1. A house party seen from over the light fitting: guests stand on a round rug holding red strings (friends) and blue strings (strangers).
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, rod, setRod, bake, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const RED = '#ff3b30', BLUE = '#2f8fff';
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const key = (g, y) => { box(g, 90, y - 42, 900, 84, 'rgba(20,10,26,.92)', 42); g.fillStyle = RED; g.fillRect(135, y - 8, 90, 16); tx(g, 'friends', 245, y, 46, '#fff', 'InterX', 220, 'left'); g.fillStyle = BLUE; g.fillRect(560, y - 8, 90, 16); tx(g, 'strangers', 670, y, 46, '#fff', 'InterX', 290, 'left'); };

// ---- who is friends with whom
const PAIRS = []; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) PAIRS.push([a, b]);
const SIX_RED = ['01', '02', '12', '13', '34', '45'];   // a red triangle (0 1 2); the other nine are strangers, with a blue one too
const red6 = (a, b) => SIX_RED.includes('' + a + b);
const red5 = (a, b) => (b - a) === 1 || (b - a) === 4;        // five in a circle: neighbours are friends
const TRIPLES = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) TRIPLES.push([a, b, c]);
// in the six-person picture: one red triangle and one blue one
const redTri = [0, 1, 2], blueTri = (() => { for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) for (let c = b + 1; c < 6; c++) if (!red6(a, b) && !red6(a, c) && !red6(b, c)) return [a, b, c]; })();

// places on the rug: angle 0 = towards the camera
const RAD6 = 2.05, spot6 = i => { const a = PI + i * TAU / 6; return [sin(a) * RAD6, cos(a) * RAD6]; };
const spot5 = i => { const a = PI + i * TAU / 5; return [sin(a) * RAD6, cos(a) * RAD6]; };
const BX = 16;   // the number board's corner of the room

const state = s => {
  const w = (n, x) => s.wt(n, x);
  return t => {
    const five = t >= w(5) - .1 && t < w(7) - .08;
    const gone = five ? eio((t - w(5) + .1) / .7) : t >= w(7) - .08 && t < w(8) ? 1 - eio((t - w(7)) / .9) : 0;
    let tri = null, mode = five ? 5 : 6;
    if (t >= w(4, 'friends') && t < w(4, 'Or')) tri = redTri;
    else if (t >= w(4, 'Or') && t < w(5) - .1) tri = blueTri;
    if (t >= w(6) && t < w(7) - .08) { const t0 = w(6, 'never'), t1 = w(6, 'enough') - .3; tri = TRIPLES[t < t0 ? 0 : Math.min(9, Math.floor((t - t0) / ((t1 - t0) / 10)))]; }
    return { five, gone, tri, mode, shown: t < w(3) - .1 ? 0 : 1 };
  };
};

const hud = (g, t, c, S_) => {
  const s = S_.show, w = (n, x, k) => s.wt(n, x, k), on = (n, x) => t >= w(n, x);
  const st = S_.st ||= state(s);
  if (t < w(2) - .06) {
    box(g, 50, 220, 980, 720, 'rgba(34,10,40,.92)', 36); g.strokeStyle = '#ff8ac0'; g.lineWidth = 6; rr(g, 66, 236, 948, 688, 26); g.stroke();
    tx(g, 'PUTNAM 1953', 540, 325, 96, '#ffd23f', 'Anton', 880);
    if (t < w(1, 'Can')) {
      tx(g, 'CHANGE ONE NUMBER', 540, 485, 108, '#fff', 'Anton', 880); tx(g, 'AND NOBODY ON EARTH', 540, 635, 100, '#ff5a4a', 'Anton', 880); tx(g, 'KNOWS THE ANSWER', 540, 760, 100, '#ff5a4a', 'Anton', 880);
      if (on(1, 'hardest')) tx(g, 'America’s hardest maths exam', 540, 862, 46, '#ffd0e4', 'InterX', 820);
    } else { tx(g, 'CAN YOU', 540, 540, 190, '#fff', 'Anton', 880); tx(g, 'SOLVE IT?', 540, 760, 190, '#ffd23f', 'Anton', 880); }
  } else if (t < w(8) - .06 || t >= w(11) - .06 && t < w(12) - .06) {
    const q = st(t), late = t >= w(11) - .06;
    if (!late && on(3, 'friends') && !(t >= w(6, 'never') && t < w(7) - .08)) key(g, 1100);
    if (t < w(3)) pill(g, 'a party', 540, 230, 70, '#ffd23f', '#2a0e30');
    else if (t < w(4)) pill(g, on(3, 'between') ? 'every pair: friends OR strangers' : 'every two people', 540, 215, 50, '#ffd23f', '#2a0e30');
    else if (t < w(5) - .1) {
      pill(g, 'PROVE: with 6 people there are', 540, 195, 48, '#ffd23f', '#2a0e30');
      if (on(4, 'three')) pill(g, '3 all friends', 290, 290, 46, on(4, 'Or') ? '#5a1f2a' : RED, '#fff');
      if (on(4, 'Or')) pill(g, 'or 3 all strangers', 750, 290, 46, BLUE, '#fff');
    } else if (t < w(7) - .08) {
      pill(g, 'try 5 people', 540, 195, 58, '#ffd23f', '#2a0e30');
      if (on(5, 'next') && t < w(6)) pill(g, on(5, 'across') ? 'next to you: friend · across: stranger' : 'next to you: friend', 540, 290, 42, '#2a0e30', '#fff');
      if (t >= w(6)) {
        if (q.tri) { const n = TRIPLES.indexOf(q.tri), cs = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => red5(q.tri[i], q.tri[j]) ? RED : BLUE); box(g, 240, 250, 600, 90, 'rgba(20,10,26,.92)', 45); tx(g, `pick ${n + 1} of 10`, 420, 296, 48, '#fff', 'InterX', 300); cs.forEach((col, i) => { g.fillStyle = col; g.fillRect(600 + i * 70, 286, 54, 20); }); }
        if (on(6, 'So')) { const k = back((t - w(6, 'So')) / .25); g.save(); g.translate(540, 1100); g.scale(Math.max(.01, k), Math.max(.01, k)); box(g, -420, -55, 840, 110, '#b3261e', 55); tx(g, '5 IS NOT ENOUGH ✗', 0, 4, 70, '#fff', 'Anton', 780); g.restore(); }
        else if (on(6, 'never')) pill(g, on(6, 'never#2') ? 'never 3 friends, never 3 strangers' : 'never 3 friends', 540, 1100, 46, '#2a0e30', '#fff');
      }
    } else if (!late) { pill(g, '5: not enough ✗', 540, 195, 48, '#5a1f2a', '#fff'); pill(g, 'why is 6 ALWAYS enough?', 540, 295, 56, '#ffd23f', '#2a0e30'); }
    else { pill(g, '6 people', 540, 195, 70, '#ffd23f', '#2a0e30'); pill(g, 'always 3 friends or 3 strangers. why?', 540, 295, 44, '#2a0e30', '#fff'); key(g, 1100); }
  } else if (t < w(11) - .06) {
    box(g, 60, 190, 960, on(10, 'six') ? 500 : on(8, 'five') ? 360 : 140, 'rgba(16,12,30,.93)', 30);
    tx(g, '3 friends or 3 strangers → 6 people', 540, 262, 50, '#cfe0ff', 'InterX', 900);
    if (on(8, 'five')) tx(g, '5 friends or 5 strangers → ?', 540, 370, 56, '#ffd23f', 'InterX', 900);
    if (on(8, 'somewhere')) tx(g, on(8, 'forty#2') ? 'somewhere from 43 to 46' : on(8, 'forty') ? 'somewhere from 43 …' : 'somewhere …', 540, 472, 60, '#fff', 'InterX', 900);
    else if (on(8, 'Nobody')) tx(g, 'nobody knows', 540, 472, 60, '#ff6a5a', 'InterX', 900);
    if (on(10, 'six')) tx(g, '6 friends or 6 strangers → ??', 540, 610, 56, '#ff8a70', 'InterX', 900);
    if (on(9, 'Erd') && t < w(10)) pill(g, on(9, 'every') ? 'so: every computer, every mathematician' : 'Erdős: aliens demand the 5-and-5 number', 540, 1085, 42, '#1f8a4a', '#fff');
    if (on(10, 'attack')) { const k = back((t - w(10, 'attack')) / .25); g.save(); g.translate(540, 1085); g.scale(Math.max(.01, k), Math.max(.01, k)); box(g, -380, -52, 760, 104, '#b3261e', 52); tx(g, 'ATTACK THE ALIENS', 0, 4, 68, '#fff', 'Anton', 700); g.restore(); }
  } else {
    const e = t - w(12);
    g.fillStyle = `rgba(20,6,26,${.82 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 470); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
    tx(g, 'the 6-person proof', 540, 700, 82);
    if (on(12, 'Follow')) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 905); g.scale(p, p); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92); g.restore(); tx(g, 'so you don’t miss it', 540, 1055, 52); }
  }
  pill(g, 'PART 1/2', 150, 100, 40, '#ffd23f', '#2a0e30');
};

const GUESTS = ['s1 h:curly/ginger t:hoodie/gold l:navy', 's6 h:braids/black t:sweater/forest l:tan lash', 's3 h:bob/black t:shirt/white l:char', 's7 h:afro/black t:sweater/purple l:slate', 's4 h:pony/blond t:puffer/yellow l:navy lash', 's2 h:spiky/dark t:shirt/olive l:black'];

export default {
  OL06A: {
    mood: 'nightin', hook: false, noend: true, music: 'quirky*.45', apron: false, look: { key: [1.3, 1.05, .9], sky: [.5, .4, .55], bgt: [.08, .03, .12], bgb: [.18, .08, .2], bloom: .4, vig: .42 }, cast: {}, hud,
    set(s) {
      // the living room: floorboards, the round rug, sofa, snack table, lamps, a string of fairy lights
      const r = rng('OL06A'), L = [];
      for (let x = -12; x < 26; x += .7) L.push([.68, .1, 16, r() < .5 ? '#8a5636' : '#7e4c2e', x, -.1, -1]);
      for (let i = 0; i < 260; i++) { const x = -8 + r() * 16, z = -6 + r() * 11; if (x * x + z * z < 9) continue; L.push([.06, .012, .09, ['#ffd23f', '#ff5a8a', '#4be08a', '#5fb0ff'][i % 4], x, 0, z, r() * 3]); }
      s.add(bake(L));
      s.add(D(2.75, '#4a2450', 0, .012, 0, 48).rx(-PI / 2), D(2.55, '#e8cfa8', 0, .016, 0, 48).rx(-PI / 2));
      const sofa = (x, z, ry, c) => G(R(2.4, .5, .9, c, 0, 0, 0, .12), R(2.4, 1.0, .3, c, 0, .2, -.4, .14), R(.3, .75, .9, c, -1.15, 0, 0, .1), R(.3, .75, .9, c, 1.15, 0, 0, .1), R(.5, .4, .2, '#ffd23f', -.6, .55, -.2, .1), R(.5, .4, .2, '#4be0c8', .6, .55, -.2, .1)).at(x, 0, z).ry(ry);
      s.add(sofa(0, -4.1, 0, '#b5403a'), sofa(-4.1, -.6, PI / 2, '#3a6a8a'));
      const table = (x, z) => G(C(.55, .55, .08, '#c99a5a', 0, .65, 0, 20), C(.07, .2, .65, '#8a5c38'), ...N(5, i => C(.07, .05, .2, ['#ff5a5a', '#5fb0ff', '#ffd23f'][i % 3], cos(i * 1.26) * .32, .73, sin(i * 1.26) * .32, 8)), C(.2, .14, .12, '#fff4d8', 0, .73, 0, 12)).at(x, 0, z);
      s.add(table(3.4, -2.6), table(-3.2, 2.4));
      for (const [x, z] of [[3.6, .8], [-3.3, -3.4]]) s.add(G(C(.04, .1, 1.5, '#c49a4a'), C(.2, .38, .36, '#ffdf9a!', 0, 1.45, 0, 14)).at(x, 0, z));
      for (let i = 0; i < 40; i++) s.add(S(.06, ['#ffd23f!', '#ff5a8a!', '#4be08a!', '#5fb0ff!'][i % 4], -5 + i * .26, 2.2 - .3 * abs(sin(i * .5)), -5, 0));

      // ---- the guests and the strings
      const who = GUESTS.map((spec, i) => s.extra(spec, ...spot6(i), 0, { sc: .72 }));
      const H = .66, strings = PAIRS.map(() => { const red = rod([0, 0, 0], [0, 1, 0], .032, RED + '!'), blue = rod([0, 0, 0], [0, 1, 0], .032, BLUE + '!'); s.add(red, blue); return { red, blue }; });
      const thick = N(3, () => { const red = rod([0, 0, 0], [0, 1, 0], .1, RED + '!'), blue = rod([0, 0, 0], [0, 1, 0], .1, BLUE + '!'); s.add(red, blue); return { red, blue }; });
      const rings = N(3, () => { const m = T(.46, .05, '#ffd23f!', 0, .05, 0, 32).rx(PI / 2); s.add(m); return m; });
      const st = state(s);

      // ---- the corner with the window, where the big numbers go up, and what arrives outside it
      s.add(B(9, 8, .2, '#4a2a5a', BX, 0, -3.2), B(3.6, 2.9, .06, '#0a0a2a', BX, .55, -3.08), ...[-1.83, 1.83].map(x => B(.12, 3.1, .1, '#f1e2c8', BX + x, .45, -3.02)), B(3.8, .12, .1, '#f1e2c8', BX, 3.45, -3.02), B(3.9, .16, .3, '#f1e2c8', BX, .42, -2.95), B(.08, 2.9, .08, '#f1e2c8', BX, .55, -3.0),
        ...N(30, i => S(.018, '#ffffff!', BX - 1.6 + (i * .618 % 1) * 3.2, .7 + (i * .377 % 1) * 2.6, -3.03, 0)));
      const ufo = G(S(.62, '#a8b4c8', 0, 0, 0, 2).sc(1.4, .34, .5), S(.3, '#7dffb0!@.85', 0, .2, 0, 2).sc(1, .9, .6), ...N(7, i => S(.06, i % 2 ? '#ffd23f!' : '#ff5a5a!', -.66 + i * .22, -.06, .28, 0)), ...[-1, 1].map(q => S(.05, '#101010', q * .09, .27, .2, 0))); s.add(ufo);
      const cork = G(C(.09, .11, .26, '#e0b878', 0, 0, 0, 10), S(.1, '#e0b878', 0, .27, 0, 1)); s.add(cork);
      const host = [['s5 h:parted/brown t:shirt/red l:navy', -1.25, 30], ['s2 h:long/black t:dress/yellow/red l:navy lash', 1.25, -30]].map(([spec, x, yaw]) => s.extra(spec, BX + x, -1.0, yaw + 180, { sc: .8 }));

      s.cam('open', [-2.6, 4.2, 12.5], [0, .8, 0], 36);
      s.cam('rug', [0, 11.0, 10.1], [0, .12, 1.15], 35.5);
      s.cam('five', [0, 12.0, 8.5], [0, .12, 1.15], 35.5);
      s.cam('win', [BX, 2.1, 12.2], [BX, 2.35, -1], 33);
      s.cam('end', [3.4, 7.6, 11.0], [0, .3, 1.15], 33);

      const w = (n, x) => s.wt(n, x);
      return (t) => {
        const q = st(t);
        // places: six in a hexagon; for five the sixth walks off and the others shuffle round
        const pos = who.map((b, i) => {
          const a = spot6(i), five = i < 5 ? spot5(i) : [5.6, 3.6]; const x = a[0] + (five[0] - a[0]) * q.gone, z = a[1] + (five[1] - a[1]) * q.gone;
          b.position.set(x, q.gone > 0 && q.gone < 1 ? .05 * abs(sin(t * 11 + i)) : 0, z); b.visible = !(i === 5 && q.gone > .95);
          b.rotation.y = t < w(3) - .1 ? Math.atan2(-x, -z) + .5 * sin(t * 1.4 + i * 2) : Math.atan2(-x, -z); b.act = t < w(3) - .1 ? 'sway' : 'idle';
          return [x, H, z];
        });
        const sc = t < w(3) - .1 ? -1 : (t - w(3) + .1);
        const inTri = (a, b) => q.tri && q.tri.includes(a) && q.tri.includes(b);
        PAIRS.forEach(([a, b], k) => {
          const m = strings[k], isRed = q.mode === 5 ? red5(a, b) : red6(a, b);
          let show = sc >= 0 && sc > k * .12 && !(q.five && (a > 4 || b > 4)) && !(q.gone > 0 && q.gone < 1);
          if (q.five) show = !(a > 4 || b > 4) && (t >= w(5, 'next') && isRed || t >= w(5, 'stranger') && !isRed);
          if (t >= w(3, 'friends') - .3 && t < w(3, 'friends') && !q.five) show = show && k < 3;
          m.red.visible = show && isRed; m.blue.visible = show && !isRed;
          if (show) { const u = q.five ? eo((t - w(5, isRed ? 'next' : 'stranger')) / .5) : eo((sc - k * .12) / .3); setRod(isRed ? m.red : m.blue, pos[a], pos[a].map((v, i) => v + (pos[b][i] - v) * u)); }
        });
        thick.forEach((m, i) => {
          m.red.visible = m.blue.visible = false; if (!q.tri) return; const a = q.tri[i], b = q.tri[(i + 1) % 3], isRed = q.mode === 5 ? red5(a, b) : red6(a, b); const o = isRed ? m.red : m.blue; o.visible = true; setRod(o, [pos[a][0], H + .02, pos[a][2]], [pos[b][0], H + .02, pos[b][2]]);
        });
        rings.forEach((m, i) => { m.visible = !!q.tri; if (q.tri) m.position.set(pos[q.tri[i]][0], .05, pos[q.tri[i]][2]); });
        // the saucer drifts into the window, then takes a cork
        const come = eio((t - w(9, 'aliens')) / 1.1), hit = t - w(10, 'aliens');
        ufo.visible = t >= w(9, 'aliens'); ufo.position.set(BX + 3.4 - 3.0 * come + (hit > 0 ? hit * 3.2 : 0), 2.25 + .08 * sin(t * 3) + (hit > 0 ? hit * 1.6 : 0), -2.5); ufo.rotation.z = hit > 0 ? hit * 7 : .08 * sin(t * 2);
        const u = cl((t - w(10, 'attack')) / Math.max(.2, w(10, 'aliens') - w(10, 'attack'))); cork.visible = u > 0 && u < 1; cork.position.set(BX - 1.2 + 1.6 * u, 1.0 + 1.25 * u + .3 * sin(PI * u), -1.0 - 1.5 * u); cork.rotation.z = u * 8;
        host.forEach((b, i) => { b.act = t >= w(10, 'attack') ? 'jump' : t >= w(9, 'aliens') ? 'gasp' : 'idle'; });
      };
    },
    shots: `
1 cam open static | - | #whoosh ; #wrong:.4@nobody
.@Can cam open static | - | #ding
2 cam open pull | - | #pop@party
3 cam rug static | - | #swish@two ; #pop@friends ; #pop@strangers
4 cam rug static | - | #right@friends ; #ding@Or
5 cam five static | - | #swish@fail ; #tick@next ; #tick@stranger
6 cam five static | - | #count@never ; #wrong@enough
7 cam rug static | - | #swish ; #ding@six
8 cam win static | - | #pop@five ; #wrong:.4@Nobody ; #tick@forty
9 cam win static | - | #riser:.5@aliens
10 cam win static | - | #pop@attack ; #boom@aliens#1
11 cam end static | - | #ding@six
12 cam end pull | - | #whoosh ; #ding@Follow
`,
  },
};
