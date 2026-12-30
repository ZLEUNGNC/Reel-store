// LB05 time value of money: a railway station. £100 now on the left platform, next year's train at the right. The departure board keeps the working;
// the money from the train crosses back to today and shrinks; then notes further and further down the line, and into one case.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, sign, texq, rng, rr, fit, cl, eio, eo, back, sin, PI, N } = K;

const OUT = '#1b1626', AMB = '#ffc94a', WHT = '#f4f7ff', GRN = '#7dffa8', PNK = '#ff9a9a', BRD = '#0d1017';
const pop = (m, k, sc = 1) => { m.visible = k >= 0; if (m.visible) m.scale.setScalar(Math.max(.01, sc * back(cl(k / .25)))); };
// a banknote, w wide, the figure big on it
const note = (txt, w, c = '#bff0c8') => G(R(w, w * .52, .035, '#2f7a4a', 0, -w * .26, -.02, .012), texq(w * .94, w * .46, (g, W, H) => {
  g.fillStyle = c; g.fillRect(0, 0, W, H); g.strokeStyle = '#2f7a4a'; g.lineWidth = H * .05; g.strokeRect(H * .08, H * .08, W - H * .16, H - H * .16);
  for (const x of [H * .3, W - H * .3]) { g.beginPath(); g.arc(x, H / 2, H * .1, 0, PI * 2); g.stroke(); }
  g.fillStyle = OUT; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, txt, W * .7, H * .6, 'Anton'); g.fillText(txt, W / 2, H * .54);
}, 0, 0, .004, 0, { glow: 1, res: 420 }));

export default {
  LB05: lesson('LB05', 'WHAT IS A DCF?', {
    mood: 'dawn', music: 'waltz*.6', look: { key: [1.15, .98, .85], exp: 1.05 },
    end: { mode: 'prob', who: 'trav,guard', arm: ['cheer', 'present'] }, stk: { qs: [['£110 arrives in one year. Interest is 10%. Worth today?', ['£100', '£99', '£110', '£121'], 0]] },
    cast: { trav: ['s3 h:pony/brown t:sweater/red l:navy', -1.02, .1, 16, { to: 'cam', y: .45 }], guard: ['s1 h:ring/grey t:suit/navy/white/red l:navy hat:flat/navy wr', -3.4, -3.2, 25, { to: 'trav', y: .45 }] },
    set(s) {
      const at = (n, w, i) => t => t - s.wt(n, w, i);
      // ---- the station: two platforms, the track, the iron and glass roof
      s.add(B(30, .1, 60, '#4a4348', 0, -.12, -20));
      s.add(B(6, .45, 40, '#9d9690', -2.95, 0, -12), B(.14, .012, 40, '#ffd23f', -.04, .45, -12), B(6, .45, 40, '#9d9690', 4.5, 0, -12), B(.14, .012, 40, '#ffd23f', 1.58, .45, -12));
      s.add(...[.4, 1.14].map(x => B(.07, .08, 44, '#b8bcc8', x, .05, -12)), ...N(60, i => B(1.16, .04, .16, '#5a3f2c', .77, 0, 6 - i * .6)));
      for (let i = 0; i < 6; i++) { const z = -4.5 - i * 4; s.add(T(4.3, .07, '#2f5b56', .3, 1.2, z, 24, {}, PI), T(3.9, .035, '#2f5b56', .3, 1.2, z, 24, {}, PI), ...[-4, 4.6].map(x => C(.09, .11, 1.3, '#2f5b56', x, 0, z, 10))); }
      for (const x of [-2.5, -1.3]) s.add(...[-6, -12, -18].map(z => G(C(.05, .06, 2.6, '#2f5b56', x - .6, .45, z, 8), S(.12, '#fff1c0!', x - .6, 3.1, z, 1))));
      s.add(B(14, 6, .3, '#8a4a3c', 0, 0, -32), ...[-3.6, -1.2, 1.2, 3.6].map(x => G(B(1.5, 2.4, .05, '#ffd9a0!', x, .9, -31.8), D(.75, '#ffd9a0!', x, 3.3, -31.78, 24))));
      // the station clock
      const clk = PR.clock(-1.28, 2.5, -1.3, { r: .24 }); clk.set(9, 0); s.add(clk, rod([-1.28, 2.74, -1.32], [-1.28, 4.6, -1.32], .02, '#2f5b56'));
      const pl1 = sign('TODAY', .8, .2, { bg: '#24346b', c: WHT, font: 'InterX', glow: 1 }, -.95, .24, 1.25), pl2 = sign('IN A YEAR', .8, .2, { bg: '#24346b', c: WHT, font: 'InterX', glow: 1 }, 2.0, .24, 1.25); s.add(pl1, pl2);
      // ---- next year's train
      const train = G(R(1.24, 1.75, 4.4, '#2c5ab8', 0, .22, -2.2, .12), B(1.26, .14, 4.42, '#ffd23f', 0, .62, -2.2), R(1.0, .55, .05, '#bfe6ff', 0, 1.02, .0, .06), B(.04, .55, .02, '#2c5ab8', 0, 1.02, .035),
        ...[-.38, .38].map(x => S(.08, '#fff6c0!', x, .45, .02, 1)), B(1.0, .1, .12, '#14161f', 0, .2, 0), ...[-.45, .45].map(x => C(.06, .06, .12, '#14161f', x, .28, .06, 10).rx(PI / 2)),
        sign('NEXT YEAR', 1.04, .25, { bg: BRD, c: AMB, font: 'Mono', glow: 1 }, 0, 1.79, .06));
      train.position.set(.77, 0, -1.3); s.add(train);
      // ---- the departure board, hung from the roof; each phase has its own rows
      s.add(B(2.74, 1.1, .08, BRD, 0, 2.85, -1.62), B(2.82, .05, .1, '#2f5b56', 0, 3.95, -1.62), ...[-1.1, 1.1].map(x => rod([x, 4.0, -1.62], [x, 5.4, -1.62], .02, '#2f5b56')));
      const row = (text, y, c, h = .3) => { const m = sign(text, 2.62, h, { bg: BRD, c, font: 'Mono', d: 0, pad: .05, glow: 1 }, 0, y - .08, -1.55); s.add(m); return m; };
      const a1 = row('£100 TODAY  beats', 3.68, WHT), a2 = row('£100 IN A YEAR', 3.3, AMB);
      const b1 = row('INTEREST: 5% A YEAR', 3.78, AMB), b2 = row('TODAY        £100', 3.42, WHT), b3 = row('IN 1 YEAR    £105', 3.09, GRN);
      const c1 = row('£100 IN 1 YEAR', 3.78, WHT), c2 = row('÷ 1.05', 3.46, AMB), c3 = row('= £95.24 TODAY', 3.13, GRN), c0 = row('DISCOUNTING', 2.73, PNK, .28);
      const d1 = row('1 YEAR:   £100 → £95', 3.68, WHT), d2 = row('10 YEARS: £100 → £61', 3.27, GRN);
      const e1 = row('EVERY VALUATION:', 3.74, AMB), e2 = row('FUTURE MONEY,', 3.4, WHT), e3 = row('SHRUNK BACK TO TODAY', 3.07, GRN);
      // ---- the money
      const now = note('£100', .78), later = note('£100', .66, '#cfe0ff'), grown = note('£105', .86), worth = note('£95.24', .74); s.add(now, later, grown, worth);
      // the trolley the money sits on
      const trolley = G(B(.05, 1.0, .05, '#7a4a2a', 0, .34, -.04), B(.3, .04, .12, '#7a4a2a', 0, 1.3, -.02), B(.5, .05, .4, '#7a4a2a', 0, .34, 0), B(.04, .34, .04, OUT, -.2, .05, 0), B(.04, .34, .04, OUT, .2, .05, 0), ...[-.2, .2].map(x => C(.07, .07, .05, OUT, x, .07, .1, 12).rx(PI / 2))).at(-.55, .45, .35); s.add(trolley);
      // prices going up, and the savings window
      const prices = G(sign('PRICES ▲', .75, .28, { bg: '#ffffff', c: '#c0303c', font: 'InterX', glow: 1 }, 0, 0, 0)).at(-.95, 2.15, -.6); s.add(prices);
      const kiosk = G(R(.92, 1.25, .5, '#2f6b52', 0, 0, 0, .04), B(.5, .34, .02, '#ffe9b0!', 0, .65, .26), B(.34, .04, .03, OUT, 0, .52, .27), ...N(6, i => B(.17, .06, .34, i % 2 ? '#fff6e2' : '#c8303a', -.425 + i * .17, 1.27, .14).rx(.3)),
        sign('SAVINGS\nPAYS INTEREST', 1.05, .42, { bg: '#fff6e2', c: '#1c5a3a', font: 'InterX', glow: 1 }, 0, 1.72, .2)).at(-.42, .45, -1.3); s.add(kiosk);
      // ---- further down the line: each note sized by what it is worth today
      const FAR = [['NOW', '£100', 1, -.66, 1.8, .9], ['1 YEAR', '£95', .952, .62, 1.92, -.1], ['5 YEARS', '£78', .784, -.6, 2.34, -.9], ['10 YEARS', '£61', .614, .58, 2.55, -1.3]];
      const far = FAR.map(([when, sum, k, x, y, z]) => { const w = .9 * k, g = G(note(sum, w), sign(when, .7, .17, { bg: BRD, c: AMB, font: 'Mono', glow: 1 }, 0, -w * .26 - .13, .02)).at(x, y, z); s.add(g); return g; });
      const kase = G(R(.9, .48, .3, '#6b3f26', 0, 0, 0, .05), T(.11, .025, OUT, 0, .5, 0, 14, {}, PI), sign('VALUE TODAY', .76, .17, { bg: '#ffd66b', font: 'InterX', glow: 1 }, 0, .24, .165)).at(0, 1.55, 1.0); s.add(kase);

      s.cam('st', [0, 2.8, 7.6], [0, 1.72, -1.2], 38);
      s.cam('left', [-.25, 2.75, 7.0], [-.12, 1.75, -1.2], 37);
      s.cam('line', [0, 2.9, 7.8], [0, 1.75, -1.2], 38);
      s.mark('win', -1.15, -.55, 30, .45); s.mark('home', -1.02, .1, 16, .45); s.mark('gone', -6, .1, 0, .45);
      return (t, c) => {
        const A = t < s.wt(3, 'Not'), Bp = !A && t < s.wt(5, 'So'), Cp = t >= s.wt(5, 'So') && t < s.wt(7, 'And'), Dp = t >= s.wt(7, 'And') && t < s.wt(8, 'Every'), E = t >= s.wt(8, 'Every');
        // the board
        const show = (m, on, k = 1) => pop(m, on ? k : -1);
        const A3 = t < s.wt(4, 'Say'); show(a1, A3, at(2, 'today')(t)); show(a2, A3, at(2, 'year')(t));
        show(b1, Bp && !A3, at(4, 'five')(t)); show(b2, Bp, at(4, 'today')(t)); show(b3, Bp, at(4, 'five', 2)(t));
        show(c1, Cp, at(5, 'year')(t)); show(c2, Cp, at(5, 'divide')(t)); show(c3, Cp, at(5, '£95.24')(t)); show(c0, Cp, at(6, 'discounting')(t));
        show(d1, Dp, 1); show(d2, Dp, at(7, 'sixty')(t));
        show(e1, E, at(8, 'Every')(t)); show(e2, E, at(8, 'built')(t)); show(e3, E, at(8, 'idea')(t));
        // the train pulls in on "year", and pulls out again when we look down the line
        const inK = eo(at(2, 'more')(t) / 1.6), outK = cl(at(7, 'And')(t) / 1.0) ** 2; train.position.z = -18 + 16.7 * inK - 22 * outK; train.visible = outK < 1;
        pl2.visible = pl1.visible = !Dp && !E;
        // the £100 in hand today
        const goSave = eio(cl(at(3, 'put')(t) / 1.4)), grow = at(4, 'becomes')(t);
        now.visible = (A || Bp) && grow < 0; now.position.set(-.48 + .05 * goSave, 1.98 - .7 * goSave, .35 - 1.35 * goSave); now.scale.setScalar(1 - .45 * goSave);
        if (A) { later.visible = at(2, 'than')(t) >= 0; later.position.set(.77, 1.55, -1.05); later.scale.setScalar(Math.max(.01, back(cl(at(2, 'than')(t) / .25)))); }
        // interest: it comes back out bigger
        grown.visible = Bp && grow >= 0; const gk = eio(cl(grow / .9)); grown.position.set(-.4 - .08 * gk, 1.3 + .68 * gk + .2 * sin(PI * gk), -1.0 + 1.35 * gk); grown.scale.setScalar(.55 + .45 * back(cl(grow / .9)));
        trolley.visible = A || Bp || Cp || E; if (E) trolley.position.set(0, .2, .9); else trolley.position.set(-.55, .45, .35);
        prices.visible = Bp && at(3, 'prices')(t) >= 0 && at(3, 'interest')(t) < 0; if (prices.visible) prices.position.y = 2.15 + .35 * eo(at(3, 'prices')(t) / 1.2);
        kiosk.visible = Bp && at(3, 'If')(t) >= 0;
        // flip it round: next year's £100 crosses back to today
        if (Cp) { later.visible = at(5, 'year')(t) >= 0; const k = eio(cl(at(5, 'divide')(t) / 1.6)); later.position.set(.62 - 1.02 * k, 1.75 + .23 * k + .45 * sin(PI * k), -.9 + 1.25 * k); later.scale.setScalar(1.12); if (at(5, '£95.24')(t) >= 0) later.visible = false; } else if (!A) later.visible = false;
        worth.visible = Cp && at(5, '£95.24')(t) >= 0; worth.position.set(-.45, 1.98, .36); worth.scale.setScalar(1 - .12 * eio(cl(at(6, 'shrunk')(t) / .5)) + .12 * eio(cl(at(6, 'compare')(t) / .5)));
        // further away, smaller
        const words = [at(7, 'further'), at(7, 'away'), at(7, 'shrinks'), at(7, 'ten')];
        far.forEach((m, i) => {
          if (Dp) { pop(m, words[i](t)); m.position.set(FAR[i][3], FAR[i][4], FAR[i][5]); }
          else if (E) { const k = eio(cl((at(8, 'valuation')(t) - i * .28) / .8)); m.visible = k < .98; m.position.set(FAR[i][3] * (1 - k), FAR[i][4] + (1.8 - FAR[i][4]) * k + .4 * sin(PI * k), FAR[i][5] + (1.0 - FAR[i][5]) * k); m.scale.setScalar(Math.max(.01, 1 - .7 * k)); }
          else m.visible = false;
        });
        pop(kase, E ? at(8, 'company')(t) : -1, 1 + .1 * Math.max(0, sin(cl(at(8, 'idea')(t) / .4) * PI)));
      };
    },
    shots: `
1 cam st long | -
2 cam st long | trav:smile+present | #train ; #ding@year
3 cam left long | trav:think+chin, trav:at>win+happy+give@put | #rewind:.3 ; #pop@prices ; #coin@interest
4 cam left long | trav:at>home+focus+rest | #tick ; #cash@becomes
5 cam st long | trav:think+chin, trav:happy+present@About | #whoosh@flip ; #slide@divide ; #ding@About
6 cam left long | trav:smile+rest | #stamp@discounting ; #swoop@shrunk
7 cam line long | trav:at>gone | #train:.5 ; #pop@further ; #pop@away ; #pop@shrinks ; #pop@ten ; #ding@sixty
8 cam line long | - | #whoosh ; #cash@valuation ; #fanfare:.4@idea
`,
  }),
};
