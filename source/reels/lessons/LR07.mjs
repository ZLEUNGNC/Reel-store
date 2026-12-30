// LR07 the normal distribution: a museum hall with one giant bean machine. Its bins are the chart all the way through: one die (flat),
// two dice (a triangle), ten dice (a hill), then the pegs themselves (the central limit theorem), the 68 and 95 bands, and the fat tails.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, tube, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, ei, back, sin, cos, abs, PI, TAU } = K;

const GOLD = '#ffd23f', CREAM = '#fff3dc', TEAL = '#5fd8c8', RED = '#ff5a4e', INK = '#1b1626', BRASS = '#d0a548';
const Y0 = 1.35, TOPY = 4.2, BW = 3.0;   // bins floor, where balls are let go, width of the bins
const curve = (i, sd = 2.7) => Math.exp(-((i - 10) ** 2) / (2 * sd * sd));
const MIRR = process.env.VARY === 'mirror';   // mirrored (kit/vary.py): right and left, crash and boom swap
const MODES = {
  one: { n: 6, k: 5, d: .09, c: N(6, i => [70, 69, 71, 70, 68, 70][i]) },
  two: { n: 11, k: 3, d: .08, c: N(11, i => 9 * (6 - abs(i - 5))) },
  ten: { n: 21, k: 2, d: .064, c: N(21, i => Math.round(46 * curve(i))) },
};
// where every ball of a mode ends up, in the order they are dropped
const layout = (name) => { const m = MODES[name], w = BW / m.n, P = []; m.c.forEach((c, i) => { for (let j = 0; j < c; j++) P.push({ i, x: -BW / 2 + w * (i + .5) + (j % m.k - (m.k - 1) / 2) * m.d, y: Y0 + m.d / 2 + Math.floor(j / m.k) * m.d, row: Math.floor(j / m.k) }); }); const r = rng('lr07' + name); P.forEach(p => p.o = p.row + r() * 4); P.sort((a, b) => a.o - b.o); return P; };
const LAY = { one: layout('one'), two: layout('two'), ten: layout('ten') };
const barTop = (name, i) => Y0 + Math.ceil(MODES[name].c[i] / MODES[name].k) * MODES[name].d;
const binX = (name, i) => -BW / 2 + BW / MODES[name].n * (i + .5);

export default {
  LR07: lesson('LR07', 'WHAT ARE THE TRAPS\nIN BACKTESTING?', {
    mood: 'warm', music: 'waltz*.55', look: { key: [1.18, 1.05, .9], sky: [.52, .50, .60], bloom: .35, exp: 1.08 },
    end: { mode: 'prob', who: 'c,v', arm: ['present', 'think'] }, stk: { qs: [['Two dice, added. Chance of a 7?', ['1/12', '1/6', '1/7', '1/11'], 1]] },
    cast: { c: ['s4 h:bun/chest t:suit/forest/cream l:char g:round lan:gold', -2.55, .5, 35, { to: 'cam' }], v: ['s2 h:curly/black t:sweater/orange l:navy', 2.55, .5, -35, { to: 'cam' }] },
    set(s) {
      const at = (n, w, k) => s.wt(n, w, k);
      // ---- the museum hall: marble floor, pale wall, fluted columns, arches, a skeleton, busts, rope barriers
      s.add(PR.floor(18, 8, '#d9cfc0').at(0, 0, .8), ...N(18, i => N(9, j => (i + j) % 2 ? B(1, .006, 1, '#7a6a64', -8.5 + i, 0, -1.7 + j) : null)));
      s.add(B(20, 9, .2, '#7d2f38', 0, 0, -1.6), B(20, .9, .26, '#5a3a2a', 0, 0, -1.56), B(20, .09, .3, BRASS, 0, .9, -1.55), B(20, .3, .4, '#efe6d2', 0, 5.6, -1.5));
      for (const x of [-6.2, -3.5, 3.5, 6.2]) s.add(R(.7, .3, .7, '#cfc3ac', x, 0, -1.15), C(.24, .28, 5.0, '#efe6d2', x, .3, -1.15, 14), ...N(8, i => B(.03, 4.8, .03, '#d8ccb4', x + .26 * sin(i / 8 * TAU), .4, -1.15 + .26 * cos(i / 8 * TAU))), R(.8, .28, .8, '#cfc3ac', x, 5.3, -1.15));
      for (const x of [-4.85, 4.85]) s.add(T(.75, .07, '#efe6d2', x, 3.9, -1.45, 20, {}, PI), B(1.5, 2.3, .04, '#20263f', x, 1.6, -1.49), D(.75, '#20263f', x, 3.9, -1.47, 24), S(.09, '#fff4cc!', x + .25, 4.1, -1.42, 1));
      for (const x of [-4.4, 4.4]) s.add(R(.6, 1.1, .6, '#cfc3ac', x, 0, -.4), S(.22, '#f4efe4', x, 1.55, -.4, 2), R(.42, .26, .3, '#f4efe4', x, 1.1, -.4, .09));
      // a long-necked skeleton standing by the left wall
      const bone = '#f1e6cc', neck = [[-5.6, 1.9, -.6], [-4.9, 2.1, -.6], [-4.2, 3.0, -.6], [-3.6, 4.1, -.6], [-2.9, 4.6, -.6]];
      s.add(tube(neck, .06, bone), S(.17, bone, -2.75, 4.6, -.6, 1), ...N(6, i => T(.42 - abs(i - 2) * .05, .03, bone, -5.9 + i * .2, 1.6, -.6, 12, {}, PI).ry(PI / 2)), ...[-5.9, -5.1].map(x => rod([x, 0, -.5], [x + .05, 1.7, -.6], .06, bone)));
      for (const q of [-1, 1]) s.add(PR.rope([[q * 2.0, 1.5], [q * 2.9, 1.9], [q * 3.9, 2.0]], '#8e1f2b', BRASS, .7));

      // ---- the machine: a tall walnut case with brass trim
      s.add(B(3.4, 3.55, .08, '#173a34', 0, 1.15, -.14));
      for (const q of [-1, 1]) s.add(R(.16, 4.8, .34, '#5a3320', q * 1.74, 0, -.04, .03), B(.04, 3.4, .36, BRASS, q * 1.64, 1.25, -.04), S(.11, BRASS, q * 1.74, 4.9, -.04, 2));
      s.add(R(3.5, 1.1, .36, '#5a3320', 0, 0, -.04, .04), B(3.3, .05, .38, BRASS, 0, 1.1, -.04), R(3.62, .18, .4, '#5a3320', 0, 4.72, -.04, .04), ...N(3, i => B(.9, .6, .02, '#3f2416', -1.08 + i * 1.08, .25, .15)));
      // hopper and pegs
      for (const q of [-1, 1]) s.add(rod([q * .9, 4.33, 0], [q * .09, 4.08, 0], .025, BRASS));
      const pegs = []; for (let r = 0; r < 10; r++) for (let i = 0; i < 3 + 2 * r; i++) { if ((i + r) % 2) continue; const m = S(.022, BRASS, (i - (2 + 2 * r) / 2) * .14, 3.98 - r * .105, .0, 1); pegs.push(m); s.add(m); }

      // ---- the plate over the hopper, one per chapter
      const plate = (text, from, to, bg = CREAM) => { const m = sign(text, 3.0, .32, { bg, c: INK, font: 'Anton', pad: .1 }, 0, 4.52, .12); s.add(m); return { m, from, to }; };
      // ---- bins: thin brass dividers and the numbers under them
      const strip = draw => (g, W, H) => { g.fillStyle = CREAM; g.fillRect(0, 0, W, H); g.fillStyle = INK; g.font = `${H * .72}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; draw((t, x, c) => { g.fillStyle = c || INK; g.fillText(t, (x / 3.2 + .5) * W, H * .55); }); };
      const dividers = name => { const g = G(...N(MODES[name].n + 1, i => B(.008, 1.5, .03, '#8a7440', -BW / 2 + BW / MODES[name].n * i, Y0, -.04))); s.add(g); return g; };
      const axis = draw => { const m = texq(3.2, .2, strip(draw), 0, 1.22, .15, 0, { res: 420 }); s.add(m); return m; };
      const divs = { one: dividers('one'), two: dividers('two'), ten: dividers('ten') };
      const axes = {
        one: axis(p => N(6, i => p(String(i + 1), binX('one', i)))),
        two: axis(p => N(11, i => p(String(i + 2), binX('two', i)))),
        ten: axis(p => [0, 5, 10, 15, 20].forEach(i => p(String(15 + i * 2), binX('ten', i)))),
        sd: axis(p => [['−2', 5], ['−1', 7.6], ['0', 10], ['+1', 12.4], ['+2', 15]].forEach(([t, i]) => p(t, binX('ten', i)))),
        mkt: axis(p => { p(MIRR ? '◄ BOOM' : '◄ CRASH', -1.1, MIRR ? undefined : '#c3271c'); p('NORMAL DAY', 0); p(MIRR ? 'CRASH ►' : 'BOOM ►', 1.1, MIRR ? '#c3271c' : undefined); }),
      };

      // ---- the balls: a pool, each with a coat of every colour
      const COAT = [CREAM, GOLD, TEAL, RED];
      const balls = N(450, () => { const g = G(...COAT.map(c => S(.5, c, 0, 0, 0, 0))); g.visible = false; s.add(g); return g; });
      const coat = (b, k) => b.children.forEach((m, i) => m.visible = i === k);

      // ---- the dice on a plinth in front
      s.add(R(2.5, .1, .7, '#5a3320', 0, .42, 1.35, .03), B(2.3, .42, .55, '#3f2416', 0, 0, 1.35), B(2.52, .03, .72, BRASS, 0, .41, 1.35));
      const DICE = N(10, i => { const d = PR.die(1, i % 2 ? '#fffdf7' : '#ffe9c0'); s.add(d); return d; });

      // ---- the fund: a little glass tower of blocks that takes the hit
      const fund = N(18, i => { const m = G(R(.22, .15, .22, i % 2 ? '#3a6ea8' : '#4a86c8', 0, 0, 0, .015), B(.14, .05, .005, '#cfe6ff!', 0, .05, .113)); s.add(m); return m; });
      const fundSign = sign('THE FUND', .66, .15, { bg: GOLD, font: 'InterX' }, 0, .34, 1.75); s.add(fundSign);

      // ---- labels on the machine
      const tag = (text, w, h, x, y, o = {}) => { const m = sign(text, w, h, { bg: o.bg || INK, c: o.c || '#fff', font: o.font || 'InterX', pad: .12 }, x, y, o.z || .16); s.add(m); return m; };
      const counts = N(6, i => tag('≈167', .4, .17, binX('one', i), barTop('one', i) + .12, { bg: CREAM, c: INK }));
      const flat = G(rod([-1.5, barTop('one', 0) + .29, .14], [1.5, barTop('one', 0) + .29, .14], .028, GOLD + '!')); s.add(flat);
      const flatTag = tag('FLAT', 1.0, .34, 0, 3.35, { bg: GOLD, c: INK, font: 'Anton' });
      const sevens = tag('7 = MOST', .72, .2, 0, barTop('two', 5) + .17, { bg: GOLD, c: INK });
      const tri = G(rod([binX('two', 0), Y0 + .08, .14], [0, barTop('two', 5) + .02, .14], .022, GOLD + '!'), rod([0, barTop('two', 5) + .02, .14], [binX('two', 10), Y0 + .08, .14], .022, GOLD + '!')); s.add(tri);
      const triTag = tag('TRIANGLE', 1.3, .34, 0, 3.5, { bg: GOLD, c: INK, font: 'Anton' });
      // the bell curve itself, drawn in left to right
      const PEAK = barTop('ten', 10) - Y0 + .07, bx = u => -1.5 + 3 * u, by = x => Y0 + .03 + PEAK * Math.exp(-((x / (BW / 21)) ** 2) / (2 * 2.7 * 2.7));
      const bell = N(48, i => { const a = bx(i / 48), b = bx((i + 1) / 48); const m = rod([a, by(a), .15], [b, by(b), .15], .02, '#ffffff!'); s.add(m); return m; });
      const bellTag = tag('BELL CURVE', 1.5, .34, 0, 3.5, { bg: CREAM, c: INK, font: 'Anton' });
      // line 5
      const STEPS = [1, -1, 1, 1, -1, 1, -1, 1, 1, 1];
      const tally = N(11, k => { const m = tag(k ? STEPS.slice(0, k).map(v => v > 0 !== MIRR ? 'R' : 'L').join(' ') : '·', 1.7, .22, -.55, 3.15, { bg: INK, c: GOLD, font: 'Mono', z: .2 }); return m; });
      const tallyHead = tag('each peg: left or right', 1.7, .2, -.55, 3.42, { bg: CREAM, c: INK, z: .2 });
      const total = tag(MIRR ? 'total: 3 R, 7 L' : 'total: 7 R, 3 L', 1.15, .2, .95, 2.85, { bg: GOLD, c: INK, z: .2 });
      const demo = G(S(.075, GOLD + '!', 0, 0, 0, 2)); s.add(demo);
      const clt = tag('LOTS OF RANDOM PUSHES → A BELL', 2.7, .26, 0, 3.55, { bg: INK, c: '#fff', z: .2 });
      const fine = tag('(independent, none of them huge)', 1.9, .17, 0, 3.27, { bg: CREAM, c: INK, z: .2 });
      // line 6: brackets for one and two standard deviations
      const bracket = (half, y, c) => G(rod([-half, y, .18], [half, y, .18], .02, c + '!'), ...[-1, 1].map(q => rod([q * half, y - .13, .18], [q * half, y + .04, .18], .02, c + '!')));
      const h1 = 2.5 * BW / 21, h2 = 5.5 * BW / 21;
      const b1 = bracket(h1, 3.02, GOLD), b2 = bracket(h2, 3.55, TEAL); s.add(b1, b2);
      const t1 = tag('±1 SD:  about 68%', 1.75, .28, 0, 3.22, { bg: GOLD, c: INK, z: .2 }), t2 = tag('±2 SD:  about 95%', 1.75, .28, 0, 3.75, { bg: TEAL, c: INK, z: .2 });
      // lines 7 and 8: the tails
      const never = tag('BELL: almost never', 1.3, .24, -.82, 2.55, { bg: CREAM, c: INK, z: .2 });
      const often = tag('MARKETS: far more often', 1.5, .24, -.74, 2.9, { bg: RED, c: '#fff', z: .2 });
      const arrow = G(rod([-1.2, 2.4, .2], [-1.27, 1.93, .2], .022, RED + '!'), C(0, .07, .15, RED + '!', -1.28, 1.78, .2, 8)); s.add(arrow);
      const fat = [-1, 1].map(q => { const x0 = .42, P = N(10, i => { const x = x0 + i * .12, u = i / 9; return [q * x, lerp(by(x0), Y0 + .24, eo(u)) , .19]; }); const g = G(...N(9, i => rod(P[i], P[i + 1], .026, RED + '!'))); s.add(g); return g; });
      const fatTag = tag('FAT TAILS', 1.6, .42, 0, 3.3, { bg: RED, c: '#fff', font: 'Anton', z: .22 });
      const wreck = S(.2, RED, 0, 0, .12, 2); s.add(wreck);
      const boom = tag('BLOWN UP', 1.2, .34, 0, .55, { bg: RED, c: '#fff', font: 'Anton', z: 2.5 });

      const PL = [
        plate('THE HALL OF CHANCE', 0, at(2, 'Roll')),
        plate('1 DIE · 1,000 ROLLS', at(2, 'Roll'), at(3, 'Now')),
        plate('2 DICE, ADDED', at(3, 'Now'), at(4, 'Add')),
        plate('10 DICE, ADDED', at(4, 'Add'), at(5, 'Thats')),
        plate('CENTRAL LIMIT THEOREM', at(5, 'Thats'), at(6, 'And'), GOLD),
        plate('THE BELL’S RULE', at(6, 'And'), at(7, 'But')),
        plate('DAILY MARKET MOVES', at(7, 'But'), 1e9, '#ffd5cf'),
      ];

      // ---- cameras: the whole machine, closer on the bins, the pegs, the left tail; the hall
      s.cam('front', [0, 2.15, 11.5], [0, 1.95, 0], 37); s.cam('bins', [.0, 2.35, 11.4], [0, 1.97, 0], 36); s.cam('side', [-2.6, 2.45, 11.2], [0, 1.95, 0], 37); s.cam('pegs', [.5, 2.75, 11.0], [0, 2.05, 0], 36);
      s.cam('tail', [-1.3, 2.15, 11.2], [-.1, 1.95, 0], 37); s.cam('hall', [4.6, 2.5, 12.5], [-.6, 2.3, -.3], 42);

      return (t, c) => {
        PL.forEach(p => p.m.visible = t >= p.from && t < p.to);
        // which chapter the bins are in, when its balls start falling, and how long they take
        const T1 = at(2, 'thousand') - .2, T2 = at(3, 'add') - .2, T3 = at(4, 'ten') - .1, T5 = at(5, 'total') - .15;
        let name = 'one', from = T1, dur = Math.max(1.4, at(2, 'same') - T1), peg = false;
        if (t >= at(3, 'Now')) { name = 'two'; from = T2; dur = Math.max(1.2, at(3, 'Sevens') - T2); }
        if (t >= at(4, 'Add')) { name = 'ten'; from = T3; dur = Math.max(1.4, at(4, 'smooth') - T3); }
        if (t >= at(5, 'Thats')) { from = T5; dur = Math.max(1.6, at(5, 'whatever') - T5); peg = true; if (t >= at(6, 'And')) { from = -100; dur = 1; peg = false; } }
        for (const k in divs) divs[k].visible = k === name;
        const ax = t >= at(7, 'But') ? 'mkt' : t >= at(6, 'standard') ? 'sd' : name; for (const k in axes) axes[k].visible = k === ax;
        const L = LAY[name], M = MODES[name], e68 = t >= at(6, 'sixty'), e95 = t >= at(6, 'ninety');
        let used = 0;
        L.forEach((p, j) => {
          const b = balls[used++], q = t - (from + j / L.length * dur); b.visible = q >= 0; if (q < 0) return;
          const fall = peg ? .7 : .34, u = cl(q / fall);
          if (peg) { const y = lerp(TOPY, p.y, u); const k = cl((TOPY - y) / (TOPY - 3.0)); b.position.set(p.x * eio(k) + (k < 1 ? .05 * sin(k * 30 + j) : 0), y, .03); }
          else b.position.set(p.x * eo(u * 2), lerp(TOPY, p.y, u * u), .02);
          b.scale.setScalar(M.d * 1.02);
          let col = 0; const di = abs(p.i - 10);
          if (name === 'two' && p.i === 5 && t >= at(3, 'Sevens')) col = 1;
          if (name === 'ten' && t >= at(6, 'sixty') - .01) col = di <= 2 ? 1 : e95 && di <= 5 ? 2 : 0;
          coat(b, col);
        });
        // the market's own extra days out in the tails
        const EXTRA = [[0, 4], [1, 4], [2, 5], [19, 3], [20, 2]]; let n = 0;
        EXTRA.forEach(([i, cnt]) => { for (let j = 0; j < cnt; j++, n++) { const b = balls[used++], start = at(7, 'crash') + n * .13, q = t - start; b.visible = q >= 0; if (q < 0) continue; const u = cl(q / .4), x = binX('ten', i) + (j % 2 - .5) * .064, y = Y0 + .032 + (Math.floor(j / 2) + Math.ceil(MODES.ten.c[i] / 2)) * .064; b.position.set(x * eo(u * 2), lerp(TOPY, y, u * u), .03); b.scale.setScalar(.068); coat(b, 3); } });
        for (; used < balls.length; used++) balls[used].visible = false;

        // dice: one, then two, then ten. They hop and tumble when rolled
        const show = t < at(3, 'Now') ? 1 : t < at(4, 'Add') ? 2 : t < at(5, 'Thats') ? 10 : 0;
        const roll = t >= at(4, 'Add') ? at(4, 'Add') : t >= at(3, 'Now') ? at(3, 'roll') : at(2, 'Roll'), rolls = t - roll;
        DICE.forEach((d, i) => {
          d.visible = i < show; if (!d.visible) return;
          const size = show === 1 ? .46 : show === 2 ? .38 : .26, col = show === 10 ? i % 5 : i, row = show === 10 ? Math.floor(i / 5) : 0;
          const x = show === 1 ? 0 : show === 2 ? (i - .5) * .7 : (col - 2) * .44, z = 1.35 + (show === 10 ? (row - .5) * .32 : 0);
          const a = rolls >= 0 ? cl(rolls / 1.3 - i * .02) : 1, hop = rolls >= 0 && a < 1 ? abs(sin(a * PI * 3)) * .45 * (1 - a) : 0;
          d.position.set(x, .52 + size / 2 + hop, z); d.scale.setScalar(size);
          const spin = (1 - eo(a)) * 13, [fx, fy] = [[0, 0], [0, PI / 2], [PI / 2, 0], [0, -PI / 2], [-PI / 2, 0], [0, PI]][(i * 5 + 2 + Math.floor(Math.max(0, roll) * 3)) % 6]; d.rotation.set(fx + spin, fy + spin * .7 + (i % 3 - 1) * .12, spin * .4);
        });

        const pop = (m, when, until = 1e9) => { const q = t - when; m.visible = q >= 0 && t < until; if (m.visible) m.scale.setScalar(Math.max(.01, back(cl(q / .25)))); };
        counts.forEach((m, i) => pop(m, at(2, 'same') + i * .08, at(3, 'Now')));
        flat.visible = t >= at(2, 'flat') && t < at(3, 'Now'); pop(flatTag, at(2, 'flat'), at(3, 'Now'));
        pop(sevens, at(3, 'Sevens'), at(4, 'Add')); tri.visible = t >= at(3, 'triangle') && t < at(4, 'Add'); pop(triTag, at(3, 'triangle'), at(4, 'Add'));
        const drawn = cl((t - at(4, 'smooth')) / 1.1), market = t >= at(7, 'But');
        bell.forEach((m, i) => m.visible = t >= at(4, 'smooth') && i / 48 < drawn && !(t >= at(5, 'Thats') && t < at(5, 'looks')));
        pop(bellTag, at(4, 'bell'), at(5, 'Thats'));
        // one ball, peg by peg
        const d0 = at(5, 'Add'), step = Math.max(.1, (at(5, 'total') - d0) / 10), k = cl((t - d0) / step, 0, 10);
        demo.visible = t >= d0 - .3 && t < at(5, 'whatever');
        { const i = Math.min(9, Math.floor(k)), f = k - i; let x = 0; for (let j = 0; j < i; j++) x += STEPS[j] * .07; demo.position.set(x + STEPS[i] * .07 * eio(f), 4.08 - (k * .105) + .045 * sin(PI * f), .07); }
        const told = t >= d0 - .3 && t < at(5, 'looks');
        tallyHead.visible = told; tally.forEach((m, i) => m.visible = told && i === Math.floor(k + .001)); total.visible = t >= at(5, 'total') && t < at(5, 'looks');
        pop(clt, at(5, 'looks'), at(6, 'And')); pop(fine, at(5, 'start'), at(6, 'And'));
        b1.visible = e68 && !market; pop(t1, at(6, 'sixty'), at(7, 'But')); b2.visible = e95 && !market; pop(t2, at(6, 'ninety'), at(7, 'But'));
        pop(never, at(7, 'But') + .2, at(8, 'Researchers')); arrow.visible = t >= at(7, 'crash') && t < at(8, 'Researchers'); pop(often, at(7, 'often'), at(8, 'Researchers'));
        fat.forEach(g => g.visible = t >= at(8, 'fat')); pop(fatTag, at(8, 'fat'));
        // the ball that breaks the fund: down the left tail and out of the machine onto it
        const blow = at(8, 'blow'), w = cl((t - (blow - .75)) / .75); wreck.visible = t >= blow - .75 && t < blow + .05;
        wreck.position.set(lerp(-1.4, .0, eio(w)), lerp(2.3, .5, ei(w)) + .5 * sin(PI * w), lerp(.2, 2.4, w));
        const hit = t - blow, up = t >= at(7, 'But');
        fund.forEach((m, i) => {
          m.visible = up; m.scale.setScalar(.92); const col = i % 3, row = Math.floor(i / 3), x = (col - 1) * .215, y = row * .142;
          if (hit < 0) { m.position.set(x, y, 2.4); m.rotation.set(0, 0, 0); return; }
          const r = rng('f' + i), vx = (col - 1) * (.7 + r()) + (r() - .5) * .8, vy = 1.2 + r() * 2.2, vz = .2 + r() * .9;
          const yy = y + vy * hit - 4.5 * hit * hit; const land = Math.max(.02, yy); const h = yy > .02 ? hit : (vy + Math.sqrt(vy * vy + 18 * y)) / 9;
          m.position.set(x + vx * h, land, 2.4 + vz * h); m.rotation.set(h * (r() - .5) * 9, h * (r() - .5) * 6, h * (r() - .5) * 9);
        });
        fundSign.visible = up && hit < 0; fundSign.position.set(0, .1, 2.62); pop(boom, blow + .12);
      };
    },
    shots: `
1 cam front static | - |
2 cam front | - | #knock ; #count@thousand ; #tick@same ; #ding@flat
3 cam bins | - | #knock@roll ; #count@add ; #ding@Sevens ; #chalk@triangle
4 cam side | - | #knock@Add ; #count@ten ; #swoop@smooth ; #bell@bell
5 cam hall | c:smile+present, v:wow | #whoosh
.@Add cam pegs long | - | #tick@Add ; #clack@total ; #count@looks
6 cam front long | - | #ding@sixty ; #ding@ninety
7 cu v | v:sus+chin | #whoosh
.@Markets cam tail long | v:shock+look>cam | #drop@crash ; #thud@often
8 cam front long | c:flat | #sting@fat ; #swish@Trusting ; #boom@blow ; #crash@blow
`,
  }),
};
