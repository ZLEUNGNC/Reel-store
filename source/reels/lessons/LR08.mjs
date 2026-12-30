// LR08 backtesting traps: a detective's office at night. Evidence boards on the wall (the case file, the 9 a.m. / lunch timeline),
// the old front pages laid out on the desk and seen from above (the companies that went bust), and a blind over the future.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const M = process.env.VARY === 'mirror' ? -1 : 1;   // mirrored (kit/vary.py): graphs still read from left to right
const { G, B, R, C, S, T, D, rod, tube, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, ei, back, sin, cos, abs, PI, TAU } = K;

const INK = '#231c18', PAPER = '#efe4c8', RED = '#d3342b', GOLD = '#ffd23f', GREEN = '#1f8a4c';
const txt = (g, s, x, y, size, c = INK, font = 'InterX', maxW = 9999, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
// an old front page
const page = (mast, head, sub, seed) => (g, W, H) => {
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H); const r = rng('pg' + seed);
  txt(g, mast, W / 2, H * .085, H * .09, INK, 'Serif', W * .9); g.fillStyle = INK; g.fillRect(W * .05, H * .15, W * .9, H * .012); g.fillRect(W * .05, H * .175, W * .9, H * .004);
  txt(g, head, W / 2, H * .29, H * .15, INK, 'Anton', W * .9); if (sub) txt(g, sub, W / 2, H * .41, H * .065, '#5a4a3a', 'InterB', W * .88);
  g.fillStyle = '#9d8f74'; for (let c = 0; c < 3; c++) for (let y = H * .49; y < H * .93; y += H * .04) g.fillRect(W * (.06 + c * .31), y, W * .27 * (.7 + r() * .3), H * .012);
};
// the companies on the desk: seven still here, five gone (made-up names)
const FIRMS = ['NORTHGATE', 'PILOT FOODS', 'VEXA VIDEO', 'BRIGHTLINE', 'OAKWELL', 'KODEX FILM', 'HARBOR BANK', 'SUNDIAL', 'PAGERLINK', 'MERIDIAN', 'DIAL-A-DISC', 'CALDER'];
const BUST = [2, 5, 6, 8, 10];

export default {
  LR08: lesson('LR08', 'WHAT IS A\nP VALUE?', {
    mood: 'nightin', music: 'spy*.6', look: { key: [1.22, 1.0, .74], sky: [.38, .36, .5], bloom: .4, exp: 1.16 },
    end: { mode: 'puzzle', who: 'd,a', arm: ['cross', 'present'] }, stk: { q: 'A company goes bust. Leave it out of your backtest and returns look…', a: ['too high', 'too low', 'the same', 'negative'], ok: 0 },
    cast: { d: ['s1 h:side/grey t:suit/brown/cream/brown l:brown hat:flat/brown mo:grey', -2.0, .6, 40, { to: 'a' }], a: ['s4 h:bob/ginger t:turtle/black l:char g:round', 2.0, .6, -40, { to: 'd' }] },
    set(s) {
      const at = (n, w, k) => s.wt(n, w, k);
      // ---- the office: dark green walls over wood panelling, a rainy window, filing cabinets, a desk lamp
      s.add(PR.floor(20, 8, '#5a3f2c').at(1, 0, .8), B(22, 7, .2, '#2e463f', 1, 0, -1.6), B(22, 1.0, .26, '#4a2f1e', 1, 0, -1.56), B(22, .08, .3, '#8a6238', 1, 1.0, -1.55), ...N(30, i => B(.05, .9, .28, '#3a2416', -9 + i * .7, .05, -1.56)));
      s.add(PR.cabinet(-2.35, -1.2, { h: 1.35, c: '#6a7168' }), PR.cabinet(1.95, -1.2, { h: 1.35, c: '#6a7168' }), PR.cabinet(5.9, -1.2, { h: 1.35, c: '#6a7168' }), PR.stack(-2.35, 1.35, -1.2, .35, { seed: 3 }), PR.stack(5.9, 1.35, -1.2, .25, { seed: 5 }), PR.lampD(1.95, 1.35, -1.2));
      s.add(PR.win(8.6, 1.3, -1.48, 0, { w: 1.4, h: 1.9, night: 1, city: 1 }), PR.pend(0, 4.6, -.6, { c: '#2f5a3a', r: .34 }), PR.pend(4.0, 4.6, -.6, { c: '#2f5a3a', r: .34 }), PR.pend(-4.0, 4.6, -.6, { c: '#2f5a3a', r: .34 }));
      // old front pages pinned all over the wall
      const HEADS = ['MARKETS SOAR', 'BANK FAILS', 'BOOM!', 'CRASH', 'RATES UP', 'MERGER', 'RECORD HIGH', 'PANIC'];
      const pin = (x, y, z, w, h, draw, tilt = 0) => { const m = G(texq(w, h, draw, 0, 0, 0, 0, { res: 300 }), S(.035, RED, 0, h / 2 - .05, .02, 1)); m.position.set(x, y, z); m.rotation.z = tilt; s.add(m); return m; };
      [[-5.9, 2.9], [-5.7, 1.85], [-2.45, 3.1], [-2.3, 2.1], [1.95, 3.1], [2.05, 2.05], [5.9, 3.0], [6.0, 2.0], [7.3, 2.7], [-1.0, 4.35], [.8, 4.45], [3.2, 4.4], [4.8, 4.35], [-3.3, 4.4]].forEach(([x, y], i) => pin(x, y, -1.47 + (i % 3) * .004, .7, .9, page('THE DAILY LEDGER', HEADS[i % 8], '', i), (rng('t' + i)() - .5) * .16));

      // ---- board 1 (x = 0): the case file with the backtest chart
      s.add(B(3.0, 2.6, .06, '#8a6238', 0, .98, -1.47), B(2.86, 2.46, .03, '#b98a55', 0, 1.05, -1.43));
      const chart = (mode) => (g, W, H) => {
        g.fillStyle = '#fbf6e6'; g.fillRect(0, 0, W, H);
        txt(g, mode ? 'THE BACKTEST' : 'BACKTEST', W / 2, H * .09, H * .1, INK, 'Anton');
        txt(g, mode ? 'uses tomorrow’s news' : 'how it WOULD have done', W / 2, H * .185, H * .055, mode ? RED : '#5a4a3a', 'InterB');
        g.strokeStyle = '#c9bfa8'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { const y = H * (.27 + i * .12); g.beginPath(); g.moveTo(W * .07, y); g.lineTo(W * .95, y); g.stroke(); }
        txt(g, '2006', W * .12, H * .93, H * .055, INK, 'Mono'); txt(g, '2026', W * .9, H * .93, H * .055, INK, 'Mono');
      };
      const boardA = texq(2.3, 1.9, chart(0), 0, 2.28, -1.39, 0, { res: 330 }), boardB = texq(2.3, 1.9, chart(1), 0, 2.28, -1.385, 0, { res: 330 }); s.add(boardA, boardB);
      const P = (u, v) => [M * (2.0 * u - 1), 1.62 + 1.2 * v, -1.35];
      const line = (V, c) => V.slice(1).map((v, i) => { const m = rod(P(i / (V.length - 1), V[i]), P((i + 1) / (V.length - 1), v), .022, c); s.add(m); return m; });
      const honest = line([.08, .14, .1, .22, .2, .3, .27, .36, .42, .38, .5, .55, .52, .62], GREEN + '!');
      const cheat = line([.05, .1, .18, .24, .33, .4, .47, .56, .64, .7, .8, .86, .94, 1.0], '#2fbf66!');
      const stamp = (text, x, y, z, w, h) => { const m = sign(text, w, h, { bg: '#fbf6e6', c: RED, font: 'Anton', b: .09, pad: .06 }, x, y, z); m.rotation.z = -.14; s.add(m); return m; };
      const lies = stamp('THEY LIE', .15, 2.6, -1.25, 1.35, .42), cheating = stamp('CHEATING', .1, 2.3, -1.24, 1.7, .52);

      // ---- board 2 (x = 4): trap one, the timeline
      s.add(B(3.0, 2.9, .06, '#8a6238', 4, .98, -1.47), B(2.86, 2.76, .03, '#20342e', 4, 1.05, -1.43));
      s.add(sign('TRAP 1: NEWS FROM THE FUTURE', 2.6, .28, { bg: GOLD, c: INK, font: 'Anton' }, 4, 3.6, -1.38));
      // the office clock
      s.add(D(.43, '#fff8e6!', 4, 2.95, -1.37, 36), T(.44, .045, '#8a6238', 4, 2.95, -1.36, 36), ...N(12, i => G(B(.02, .07, .008, INK, 0, .32, 0)).at(4, 2.95, -1.355).rz(-i / 12 * TAU)));
      const hh = G(B(.05, .24, .01, INK, 0, -.03, 0)).at(4, 2.95, -1.34), mh = G(B(.03, .36, .01, RED, 0, -.04, 0)).at(4, 2.95, -1.33); s.add(hh, mh, S(.035, INK, 4, 2.95, -1.32, 1));
      const rail = G(rod([2.9, 1.75, -1.36], [5.1, 1.75, -1.36], .02, '#e8e0cc!')); s.add(rail);
      const tick = (x, label) => G(D(.075, '#fff!', x, 1.75, -1.33, 16), sign(label, .62, .2, { bg: PAPER, c: INK, font: 'Mono' }, x, 1.5, -1.34));
      const nine = tick(4 - .85 * M, '9:00'), noon = tick(4 + .85 * M, '12:00'); s.add(nine, noon);
      const news = G(texq(.8, .86, page('THE LUNCH POST', 'PROFITS UP!', 'out at 12:00', 40), 0, 0, 0, 0, { res: 420 }), S(.035, RED, 0, .39, .02, 1)); news.position.set(4 + .72 * M, 2.28, -1.3); s.add(news);
      const bought = sign('BUY', .52, .26, { bg: GREEN, c: '#fff', font: 'Anton' }, 4 - .85 * M, 2.1, -1.3); s.add(bought);
      const string = tube([[4.7, 1.88, -1.26], [4.3, 2.3, -1.24], [3.75, 2.38, -1.24], [3.38, 2.2, -1.26]], .018, RED + '!'), head = C(0, .07, .16, RED + '!', 3.36, 2.17, -1.26, 8).rz(PI * .72); s.add(string, head);
      const notYet = sign('NOT KNOWN\nAT 9:00', .84, .4, { bg: RED, c: '#fff', font: 'InterX' }, 3.87, 1.99, -1.3); s.add(notYet);

      // ---- the desk (x = -4), seen from above: the front pages
      s.add(R(3.3, .1, 2.7, '#6b4226', -4, .82, .35, .03), B(3.1, .82, 2.5, '#3f2616', -4, 0, .35), B(2.9, .006, 2.34, '#2f5a44', -4, .92, .35));
      const cards = FIRMS.map((n, i) => {
        const x = -4 + (i % 3 - 1) * .8, z = -.28 + Math.floor(i / 3) * .47, g = G(); g.position.set(x, .935 + (i % 3) * .002, z); g.rotation.y = (rng('c' + i)() - .5) * .08;
        const face = texq(.72, .41, (c, W, H) => { c.fillStyle = PAPER; c.fillRect(0, 0, W, H); txt(c, n, W / 2, H * .24, H * .26, INK, 'Anton', W * .92); c.fillStyle = INK; c.fillRect(W * .06, H * .43, W * .88, H * .03); c.fillStyle = '#9d8f74'; for (let y = H * .58; y < H * .92; y += H * .13) { c.fillRect(W * .07, y, W * .4, H * .04); c.fillRect(W * .54, y, W * .39, H * .04); } }, 0, 0, 0, 0, { res: 420 }); face.rotation.x = -PI / 2; g.add(face);
        const ring = G(B(.76, .012, .025, GOLD + '!', 0, 0, -.22), B(.76, .012, .025, GOLD + '!', 0, 0, .22), B(.025, .012, .46, GOLD + '!', -.37, 0, 0), B(.025, .012, .46, GOLD + '!', .37, 0, 0)); g.add(ring);
        const bust = sign('BUST', .5, .2, { bg: '#fff', c: RED, font: 'Anton', b: .1, d: .005 }, 0, 0, 0); bust.rotation.set(-PI / 2, 0, .2); bust.position.y = .025; g.add(bust);
        const q = sign('?', .2, .2, { bg: '#2b2b33', c: '#fff', font: 'Anton', d: .005 }, 0, 0, 0); q.rotation.x = -PI / 2; q.position.set(.2, .022, .06); g.add(q);
        s.add(g); return { g, ring, bust, q, x, z, i };
      });
      const flatSign = (text, w, h, o, x, y, z) => { const m = sign(text, w, h, { d: .005, ...o }, 0, 0, 0); m.rotation.x = -PI / 2; const g = G(m); g.position.set(x, y, z); s.add(g); return g; };
      const trap2 = flatSign('TRAP 2: ONLY THE SURVIVORS', 2.5, .3, { bg: GOLD, c: INK, font: 'Anton' }, -4, .95, -.75);
      const year = flatSign('BOUGHT: 2006', 1.3, .26, { bg: '#2b2b33', c: '#fff', font: 'Mono' }, -4, .95, -.75);
      const amazing = flatSign('survivors only: +320%', 2.1, .3, { bg: GREEN, c: '#fff', font: 'InterX' }, -4, .95, 1.88);
      const real = flatSign('all twelve: +145%', 2.1, .3, { bg: RED, c: '#fff', font: 'InterX' }, -4, .95, 1.88);
      const made = flatSign('made-up example', 1.0, .15, { bg: PAPER, c: INK, font: 'InterB' }, -4, .95, 2.23);
      const unknown = flatSign('2006: which ones survive?', 2.1, .3, { bg: '#2b2b33', c: '#fff', font: 'InterX' }, -4, .95, 1.88);

      // ---- board 3 (x = 8.6 is the window; this is at x = -8.5): the future behind a blind
      const X = -8.5;
      s.add(B(3.2, 3.0, .06, '#8a6238', X, .95, -1.47), B(3.06, 2.86, .03, '#fbf6e6', X, 1.02, -1.43));
      s.add(sign('THE WORLD AS IT LOOKED', 2.7, .3, { bg: INK, c: '#fff', font: 'Anton' }, X, 3.62, -1.38));
      const DAYS = ['3 MAR', '4 MAR', '5 MAR', '6 MAR', '7 MAR', '8 MAR', '9 MAR'];
      s.add(B(1.2, .72, .04, '#fff', X, 2.6, -1.38), B(1.2, .17, .05, RED, X, 3.19, -1.37), ...[-.35, .35].map(q => T(.06, .016, '#8a8f9a', X + q, 3.36, -1.34, 10)));
      const days = DAYS.map(d => { const m = sign(d + ' 2006', 1.12, .4, { bg: '#fff', c: INK, font: 'Anton', d: .004 }, X, 2.87, -1.34); s.add(m); return m; });
      const W = V => V.map((v, i) => [X + M * (i * .2 - 1.35), 1.25 + v, -1.36]);
      const PTS = W([.3, .42, .36, .55, .5, .66, .6, .78, .7, .92, .86, 1.02, .9, 1.08]);
      const path = PTS.slice(1).map((p, i) => { const m = rod(PTS[i], p, .024, '#24408a!'); s.add(m); return m; });
      const dot = S(.07, RED + '!', 0, 0, 0, 1); s.add(dot);
      // the blind: slats that cover everything after today
      const blind = G(B(1, 1.2, .03, '#3a4a5a', 0, 0, 0), ...N(9, i => B(1.0, .02, .012, '#56687c', 0, .08 + i * .13, .022))); s.add(blind);
      const q = sign('THE FUTURE', .9, .2, { bg: '#3a4a5a', c: '#fff', font: 'Anton' }, 0, 1.95, -1.25); s.add(q);
      const nopeek = stamp('NO PEEKING', X, 1.85, -1.2, 2.2, .55);

      // ---- cameras
      s.cam('case', [0, 2.35, 7.2], [0, 2.02, -1.4], 34); s.cam('line', [4, 2.4, 7.3], [4, 2.06, -1.4], 34); s.cam('desk', [-4, 7.6, 3.08], [-4, .9, .81], 34);
      s.cam('blind', [X, 2.4, 7.5], [X, 2.05, -1.4], 34); s.cam('room', [4.2, 2.9, 7.6], [-.4, 1.9, -1], 42);

      const show = (list, k) => list.forEach((m, i) => m.visible = i / list.length < k);
      return (t, c) => {
        const pop = (m, when, until = 1e9, sc = 1) => { const u = t - when; m.visible = u >= 0 && t < until; if (m.visible) m.scale.setScalar(Math.max(.01, back(cl(u / .25)) * sc)); };
        // lines 2 and 4: the chart
        const bad = t >= at(3, 'Trap'); boardA.visible = !bad; boardB.visible = bad;
        show(honest, bad ? 0 : cl((t - at(2, 'checks')) / Math.max(1, at(2, 'past') - at(2, 'checks'))));
        show(cheat, t >= at(4, 'The') ? cl((t - at(4, 'backtest')) / .9) : 0);
        pop(lies, at(2, 'lie'), at(3, 'Trap')); pop(cheating, at(4, 'cheating'));
        // line 3: nine o'clock, then lunch
        const h = 9 + 3 * eio((t - at(3, 'profits')) / Math.max(.6, at(3, 'lunch') - at(3, 'profits'))); hh.rotation.z = -M * (h % 12) / 12 * TAU; mh.rotation.z = -M * (h % 1) * TAU;
        pop(nine, at(3, 'nine') - .2); pop(bought, at(3, 'nine')); pop(noon, at(3, 'lunch') - .1); pop(news, at(3, 'profits'));
        string.visible = head.visible = t >= at(3, 'announced'); pop(notYet, at(3, 'lunch'));
        // lines 5 to 7: the desk
        const gone = t - at(5, 'around'), skip = t - at(7, 'skipped'), back2 = t >= at(7, 'Back');
        cards.forEach(k => {
          const dead = BUST.indexOf(k.i), isDead = dead >= 0;
          // the bust ones slide off the desk, then come back with a stamp
          let off = 0; if (isDead && gone >= 0) off = eio((gone - dead * .08) / .6); if (isDead && skip >= 0) off = 1 - eio((skip - dead * .1) / .6);
          if (back2) off = 0;
          k.g.position.x = lerp(k.x, -4 + (k.x < -4.1 ? -3 : k.x > -3.9 ? 3 : (dead % 2 ? -3 : 3)), off);
          k.ring.visible = !isDead && t >= at(6, 'biggest') && !back2;
          k.bust.visible = isDead && !back2 && t >= at(7, 'bust') + dead * .1;
          k.q.visible = back2 && t >= at(7, 'known') + k.i * .05;
        });
        pop(trap2, at(5, 'Trap'), at(6, 'bought')); pop(year, at(6, 'bought'));
        pop(amazing, at(6, 'Amazing'), at(7, 'bust')); pop(real, at(7, 'bust'), at(7, 'Back')); pop(unknown, at(7, 'Back')); made.visible = t >= at(6, 'Amazing') && !back2;
        // line 8: one day at a time, the blind moving back with it
        const d0 = at(8, 'rebuild'), d1 = at(8, 'No'), k = cl((t - d0) / Math.max(1, d1 - d0));
        const day = Math.min(6, Math.floor(k * 6.99)); days.forEach((m, i) => m.visible = i === day);
        const n = 3 + day; path.forEach((m, i) => m.visible = i < n); dot.position.set(...PTS[n]); dot.position.z = -1.33;
        const slam = eo((t - at(8, 'peeking')) / .25), left = Math.min(PTS[n][0] + .06 * M, X + 1.45 * M), right = Math.max(PTS[n][0] + .06 * M, X + 1.45 * M); blind.position.set((left + right) / 2, 1.12, -1.29); blind.scale.set(right - left, 1 + .05 * sin(slam * PI), 1);
        q.position.x = (left + right) / 2; q.scale.setScalar(Math.min(1, (right - left) / 1.0));
        pop(nopeek, at(8, 'future'));
      };
    },
    shots: `
1 cam case static | - |
2 cam case | - | #paper ; #scrib@checks ; #stamp@lie
.@And cam room long | d:sus+chin, a:flat+cross | #stamp@lie
3 cam line long | - | #clock@nine ; #click@nine ; #paper@profits ; #swish@announced ; #wrong:.5@lunch
4 cam case long | - | #slideup@looks ; #stamp@cheating ; #buzz:.5@cheating
5 cam desk long | - | #paper ; #swish@around ; #whoosh@around
6 cam desk long | - | #ding@biggest ; #click@bought ; #cash@Amazing
7 cam desk long | - | #swoop@skipped ; #stamp@bust ; #whoosh@Back ; #pop@known
8 cam blind long | - | #tick@rebuild ; #tick@exactly ; #tick@looked ; #tick@day ; #knock@peeking ; #stamp@future
`,
  }),
};
