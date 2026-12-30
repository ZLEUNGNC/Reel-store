// OL06B: Putnam 1953, part 2. The morning after, in the hallway: the guests' instant photos pinned to a cork board, red and blue yarn between them.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, rod, setRod, texq, bake, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180), LX = 12, QX = 23;   // a level camera: 240 px = 1 unit at z = 0
const wx = (px, X = 0) => X + (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const RED = '#e8231a', BLUE = '#1466e0', GREY = '#5a5050';
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };

// ---- the instant photos: 0 is Amy; 1 to 5 the others
const NAMES = ['Amy', 'Ben', 'Cal', 'Dev', 'Eve', 'Fay'];
const LOOKS = [['#d9a07a', '#3a1c10', '#e8453a', 1], ['#f0c8a0', '#c8702a', '#2f8a5a', 0], ['#8a5a3a', '#161010', '#e8a020', 0], ['#c68a62', '#20140c', '#6a4ab0', 0], ['#f4d0b0', '#e8c050', '#2f9ab0', 1], ['#a8704a', '#100c0c', '#d0508a', 1]];
const photo = (i, named) => (g, W, H) => {
  const [skin, hair, shirt, long] = LOOKS[i]; g.scale(W / 200, H / 236);
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, 200, 236); g.fillStyle = i ? '#bfe0e8' : '#ffd9a0'; g.fillRect(12, 12, 176, 168);
  g.save(); g.beginPath(); g.rect(12, 12, 176, 168); g.clip();
  const circ = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  if (long) box(g, 50, 50, 100, 120, hair, 40); circ(100, 190, 62, shirt); circ(100, 90, 46, hair); circ(100, 103, 41, skin);
  g.fillStyle = hair; g.beginPath(); g.arc(100, 90, 43, PI, TAU); g.fill();
  circ(84, 102, 5.5, '#14100c'); circ(116, 102, 5.5, '#14100c'); g.strokeStyle = '#7a2a20'; g.lineWidth = 5; g.beginPath(); g.arc(100, 115, 15, .2 * PI, .8 * PI); g.stroke();
  g.restore();
  if (named) tx(g, NAMES[i], 100, 210, 44, '#1b1626', 'InterX', 180);
};

// where each photo is (pixels) at each stage
const ROW = [[540, 400], [130, 790], [335, 790], [540, 790], [745, 790], [950, 790]];
const GRP = [[540, 385], [130, 780], [295, 780], [460, 780], [705, 780], [890, 780]];
const TRIA = [[540, 655], [540, 340], [215, 860], [865, 860], [760, 1500], [920, 1500]];
const state = s => {
  const w = (n, x) => s.wt(n, x);
  const mix = (a, b, k) => a.map((p, i) => [p[0] + (b[i][0] - p[0]) * k, p[1] + (b[i][1] - p[1]) * k]);
  return t => {
    const k1 = eio((t - w(3, 'two')) / .7), k2 = eio((t - w(4)) / .9);
    const pos = mix(mix(ROW, GRP, k1), TRIA, k2);
    const swap = t >= w(7, 'swapped');
    return { pos, k1, k2, swap, out: t >= w(4) + .35 };
  };
};

const hud = (g, t, c, S_) => {
  const s = S_.show, w = (n, x, k) => s.wt(n, x, k), on = (n, x) => t >= w(n, x);
  const panel = rows => { if (!rows.length) return; box(g, 50, 985, 980, 30 + rows.length * 62, 'rgba(24,14,10,.93)', 26); rows.forEach(([str, col], i) => tx(g, str, 540, 1031 + i * 62, 44, col, 'InterX', 930)); };
  if (t < w(2) - .06) {
    box(g, 50, 220, 980, 720, 'rgba(30,16,10,.93)', 36); g.strokeStyle = '#ffb060'; g.lineWidth = 6; rr(g, 66, 236, 948, 688, 26); g.stroke();
    tx(g, 'PUTNAM 1953', 540, 330, 96, '#ffd23f', 'Anton', 880);
    tx(g, 'CHANGE ONE NUMBER:', 540, 450, 68, '#ff8a6a', 'Anton', 880); tx(g, 'NOBODY KNOWS IT', 540, 535, 68, '#ff8a6a', 'Anton', 880);
    tx(g, '6 PEOPLE', 540, 680, 170, '#fff', 'Anton', 880); tx(g, on(1, 'party') ? '3 friends or 3 strangers. why?' : 'at a party', 540, 830, 54, '#ffe2c8', 'InterX', 860);
  } else if (t < w(8) - .06) {
    const st = S_.st ||= state(s), q = st(t);
    if (t < w(3)) pill(g, on(2, 'friend') ? 'each of the 5: friend or stranger' : 'pick anyone: Amy', 540, 200, 50, '#ffd23f', '#2a1608');
    else if (t < w(4)) {
      pill(g, '5 people, 2 groups', 540, 200, 56, '#ffd23f', '#2a1608');
      if (on(3, 'two')) { const lab = (x, wd, str, col) => { g.strokeStyle = col; g.lineWidth = 8; rr(g, x, 650, wd, 265, 26); g.stroke(); pill(g, str, x + wd / 2, 650, 40, col, '#fff'); }; lab(45, 500, 'friends', RED); lab(615, 365, 'strangers', BLUE); }
      if (on(3, 'at')) panel([['one group has at least 3', '#ffd23f'], ...(on(3, 'both') ? [[on(3, 'four') ? 'if both ≤ 2:  2 + 2 = 4, not 5' : 'if both ≤ 2 …', '#fff']] : [])]);
    } else {
      if (t < w(5)) pill(g, 'say: at least 3 friends', 540, 195, 52, RED, '#fff');
      else if (t < w(7)) {
        const case2 = t >= w(6);
        pill(g, case2 ? 'case 2: no two are friends' : 'case 1: two of them are friends', 540, 185, 48, '#ffd23f', '#2a1608');
        const rows = []; if (on(5, 'Done')) rows.push(['any two friends → 3 friends ✓', '#ff9a8a']); if (on(6, 'Done')) rows.push(['none → 3 strangers ✓', '#8fc4ff']); panel(rows);
      } else {
        pill(g, 'Amy a STRANGER to 3?', 540, 185, 54, '#ffd23f', '#2a1608');
        panel([['any two friends → 3 friends ✓', '#ff9a8a'], ['none → 3 strangers ✓', '#8fc4ff'], ...(on(7, 'swapped') ? [['other case: swap the colours ✓', '#8affb0']] : [])]);
      }
      // question marks on the pairs not yet known
      const p = q.pos, mid = (a, b) => [(p[a][0] + p[b][0]) / 2, (p[a][1] + p[b][1]) / 2], qm = (a, b) => { const m = mid(a, b); box(g, m[0] - 32, m[1] - 32, 64, 64, '#fff', 32); tx(g, '?', m[0], m[1] + 3, 46, '#2a1608'); };
      if (on(5, 'those') && t < w(6)) { if (!on(5, 'Ben')) qm(1, 2); qm(1, 3); qm(2, 3); }
      const stamp = (str, col, t0) => { const k = back((t - t0) / .22); if (t < t0) return; g.save(); g.translate(855, 535); g.rotate(.1); g.scale(Math.max(.01, k), Math.max(.01, k)); box(g, -200, -90, 400, 180, col, 30); tx(g, str, 0, -32, 56, '#fff', 'Anton', 370); tx(g, 'DONE ✓', 0, 40, 70, '#fff', 'Anton', 370); g.restore(); };
      if (t < w(6)) stamp('3 FRIENDS', '#c8221a', w(5, 'Done')); else if (t < w(7)) stamp('3 STRANGERS', '#1456c0', w(6, 'Done'));
    }
  } else if (t < w(11) - .06) {
    pill(g, on(8, 'Ramsey') ? 'the Ramsey numbers' : 'how many people do you need?', 540, 205, 50, '#ffd23f', '#2a1608');
    const row = (y, a, b, col, lit) => { box(g, 80, y - 85, 920, 170, lit ? '#3a2414' : 'rgba(30,18,12,.92)', 30); if (lit) { g.strokeStyle = '#ffd23f'; g.lineWidth = 7; rr(g, 80, y - 85, 920, 170, 30); g.stroke(); } tx(g, a, 120, y, 50, '#ffe2c8', 'InterX', 600, 'left'); tx(g, b, 880, y + 4, 110, col, 'Anton', 220); };
    row(400, '3 friends or 3 strangers', '6', '#8affb0', !on(9, 'four'));
    if (on(8, 'Five') && !on(9)) pill(g, '5 is not enough ✗   6 always is ✓', 540, 560, 44, '#2a1608', '#fff');
    if (on(9, 'four')) row(610, '4 friends or 4 strangers', on(9, 'eighteen') ? '18' : '…', '#ffd23f', !on(10, 'five'));
    if (on(9, 'proved')) pill(g, on(9, '1955') ? 'proved in 1955' : 'proved', 540, 728, 40, '#2a1608', '#fff');
    if (on(10, 'five')) row(850, '5 friends or 5 strangers', on(10, 'unknown') ? '?' : '…', '#ff6a5a', true);
    if (on(10, 'unknown')) pill(g, 'still unknown: 43 to 46', 540, 1040, 50, '#b3261e', '#fff');
  } else if (t >= w(12) - .06) {
    pill(g, '6 people: always enough', 540, 215, 56, '#ffd23f', '#2a1608');
    if (on(12, 'practise')) pill(g, 'practise the next one', 540, 1015, 50, '#2a1608', '#fff');
    if (on(12, 'simplytk.com')) pill(g, 'simplytk.com', 540, 1105, 54, '#2f5bff', '#fff');
  }
  pill(g, 'PART 2/2', 150, 100, 40, '#ffd23f', '#2a1608');
};

export default {
  OL06B: {
    mood: 'dawn', hook: false, nofeat: true, music: 'folk*.45', apron: false, look: { bgt: [.5, .4, .35], bgb: [.7, .55, .45], bloom: .2, vig: .4, key: [1.1, .98, .85] }, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['shrug'] }, stk: { q: 'Six people at a party. What is always true?', a: ['3 friends or 3 strangers', '3 friends', '4 strangers'], ok: 0 },
    cast: { q: ['s4 h:bun/black t:sweater/purple l:navy lash g', QX + .25, .4, -6, { to: 'cam' }] },
    set(s) {
      // the hallway: striped wallpaper, a dado rail, floorboards
      const L = []; for (let x = -7; x < 30; x += .5) L.push([.5, 9, .2, (Math.round(x * 2) % 2) ? '#5f8a7a' : '#578070', x, 0, -1.6]);
      L.push([40, 1.3, .24, '#efe0c0', 11, 0, -1.55], [40, .12, .3, '#8a5c38', 11, 1.3, -1.52], [40, .1, 12, '#6a4428', 11, -.1, 2]);
      s.add(bake(L));
      // coat hooks, a coat, a lamp, last night's balloons
      s.add(G(B(1.6, .14, .08, '#7a5030', 0, 0, 0), ...[-.6, 0, .6].map(x => S(.06, '#c49a4a', x, .04, .1, 1)), R(.55, 1.2, .2, '#c8403a', -.6, -1.25, .12, .12), R(.5, 1.0, .2, '#2a4a7a', .6, -1.05, .12, .12)).at(-3.5, 4.2, -1.45));
      for (const [x, y, c] of [[3.0, 5.6, '#ff5a8a'], [3.45, 5.1, '#ffd23f'], [15.3, 5.8, '#4be0c8'], [20.8, 5.4, '#ff5a8a'], [25.5, 5.9, '#ffd23f']]) s.add(S(.34, c, x, y, -1.2, 2).sc(1, 1.18, 1), rod([x, y - .4, -1.2], [x + .15, y - 1.9, -1.25], .006, '#ffffff'));
      // ---- the cork board with the photos and the yarn
      const cork = (X, py0, py1) => { const h = (py1 - py0) / 240; s.add(B(4.6, h, .1, '#c8955a', X, wy(py1), -.2), ...[py0, py1].map(y => B(4.84, .12, .16, '#7a5030', X, wy(y) - .06, -.18)), ...[-1, 1].map(q => B(.12, h, .16, '#7a5030', X + q * 2.36, wy(py1), -.18))); };
      cork(0, 225, 1150);
      const cards = N(6, i => { const make = named => { const g = G(texq(.72, .85, photo(i, named), 0, 0, .02, 0, { glow: 1, res: 300 }), S(.05, i ? '#3a3a44' : '#c8221a', 0, .39, .06, 1)); s.add(g); return g; }; return { a: make(false), b: make(true) }; });
      const yarn = (rad, c) => { const m = rod([0, 0, 0], [0, 1, 0], rad, c + '!'); s.add(m); return m; };
      const amy = N(5, () => ({ red: yarn(.024, RED), blue: yarn(.024, BLUE) }));
      const pairs = [[1, 2], [1, 3], [2, 3]], others = pairs.map(() => ({ red: yarn(.024, RED), blue: yarn(.024, BLUE), grey: yarn(.016, GREY) }));
      const thick = N(3, () => ({ red: yarn(.065, RED), blue: yarn(.065, BLUE) }));
      const st = state(s);
      // under the ladder of numbers: a shoe bench with what people left behind
      s.add(G(R(3.0, .14, .6, '#a8764a', 0, .55, 0, .04), ...[-1.35, 1.35].map(x => B(.14, .55, .55, '#7a5030', x, 0, 0)), ...N(4, i => G(...[-.11, .11].map(x => R(.17, .14, .36, ['#c8403a', '#2a4a7a', '#22222a', '#e8a020'][i], x, 0, 0, .06))).at(-1.0 + i * .66, 0, .34)), R(.5, .36, .34, '#6a4ab0', -.6, .69, 0, .1), C(.11, .09, .28, '#ffd23f', .7, .69, 0, 12)).at(LX, 0, -1.0));
      // the kitchen doorway for the last word
      s.add(B(2.2, 3.4, .1, '#e8c48a', QX - .2, 0, -1.4), G(B(1.3, .9, .7, '#8a5c38', 0, 0, 0), ...N(5, i => C(.07, .06, .24, ['#ff5a5a', '#5fb0ff', '#ffd23f', '#4be08a', '#ff8ac0'][i], -.5 + i * .25, .9, .05, 8))).at(QX - 1.15, 0, -.4));

      s.cam('open', [-1.6, 3.9, 16.5], [0, 3.15, 0], 30);
      s.cam('board', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('table', [LX, Y0, DIST], [LX, Y0, 0], 30);
      s.cam('kit', [QX + .7, 2.0, 8.4], [QX, 1.35, 0], 31);

      const w = (n, x) => s.wt(n, x);
      return (t) => {
        const q = st(t), P = i => [wx(q.pos[i][0]), wy(q.pos[i][1]), -.04];
        const named = i => i === 0 ? t >= w(2, 'Amy') : i <= 3 && t >= w(4, i === 1 ? 'Ben' : i === 2 ? 'Cal' : 'Dev');
        cards.forEach((c, i) => {
          const gone = i > 3 && q.out, p = P(i);
          [c.a, c.b].forEach((g, k) => { g.visible = !gone && (k === 1) === named(i); g.position.set(p[0], p[1], 0); g.rotation.z = (i % 3 - 1) * .025; g.scale.setScalar(i && q.k1 > 0 && q.k2 < .5 ? 1 - .12 * q.k1 : 1); });
        });
        // Amy's five strings
        amy.forEach((m, j) => {
          const i = j + 1, isRed = (i <= 3) !== (t >= w(7, 'stranger')), t0 = w(2, 'other') + j * .25, show = t >= t0 && !(i > 3 && q.out);
          m.red.visible = show && isRed; m.blue.visible = show && !isRed;
          if (show) { const a = P(0), b = P(i), u = eo((t - t0) / .35); setRod(isRed ? m.red : m.blue, a, a.map((v, k) => v + (b[k] - v) * u)); }
        });
        // the three strings between Ben, Cal and Dev
        const case1 = t >= w(5, 'Ben') && t < w(6), case2 = t >= w(6, 'then') && t < w(7), later = t >= w(7);
        others.forEach((m, j) => {
          const [a, b] = pairs[j]; let col = 'grey';
          if (case1 && j === 0) col = 'red'; if (case2 || later) col = q.swap ? 'red' : later && t >= w(7, 'stranger') ? 'grey' : 'blue';
          const show = t >= w(5, 'those') && t < w(8);
          for (const k of ['red', 'blue', 'grey']) { m[k].visible = show && k === col; if (m[k].visible) setRod(m[k], P(a), P(b)); }
        });
        // the triangle that finishes the job
        const tri = t >= w(5, 'then') && t < w(6) ? [[0, 1], [1, 2], [2, 0]] : t >= w(6, 'Ben') && t < w(7) ? pairs : null;
        thick.forEach((m, j) => {
          m.red.visible = m.blue.visible = false; if (!tri) return;
          const u = t < w(6) ? t - w(5, 'then') - j * .4 : t - w(6, 'Ben') - j * .45; if (u < 0) return;
          const o = t < w(6) ? m.red : m.blue; o.visible = true; const [a, b] = tri[j], pa = P(a), pb = P(b), k = eo(u / .35); setRod(o, pa, pa.map((v, i) => v + (pb[i] - v) * k));
        });
        if (t >= w(8)) { cards.forEach(c => { c.a.visible = c.b.visible = false; }); amy.forEach(m => m.red.visible = m.blue.visible = false); }
        if (t >= w(12)) {   // the last look at the board: the two answers together
          cards.forEach((c, i) => { if (i < 4) { c.b.visible = true; c.b.position.set(...P(i).map((v, k) => k === 2 ? 0 : v)); } });
          amy.forEach((m, j) => { if (j < 3) { m.red.visible = true; setRod(m.red, P(0), P(j + 1)); } });
          others.forEach((m, j) => { m.blue.visible = true; setRod(m.blue, P(pairs[j][0]), P(pairs[j][1])); });
        }
      };
    },
    shots: `
1 cam open static | - | #whoosh ; #ding@party
2 cam board static | - | #pop@Amy ; #tick@other ; #swish@friend
3 cam board static | - | #swish@two ; #ding@three ; #wrong:.4@four
4 cam board static | - | #swish ; #pop@Ben ; #pop@Cal ; #pop@Dev
5 cam board static | - | #tick@those ; #clack@Ben ; #right@Done
6 cam board static | - | #swish@then ; #right@Done
7 cam board static | - | #ding@three ; #swoop@swapped
8 cam table static | - | #ding@enough ; #pop@Ramsey
9 cam table static | - | #tick@four#1 ; #ding@eighteen
10 cam table static | - | #wrong:.4@unknown
11 cu q static | q:flat+shrug@three | #badum@been
12 cam board static | q:happy+rest | #ding
`,
  },
};
