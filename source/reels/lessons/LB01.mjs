// LB01 what an investment banker does: a deal room high over the river at midnight. The working is written in marker on the window glass,
// one pane per job (buy/sell, raise money, the fee), with the model for each on the sideboard under it. Then the junior's screen, the clock, the toolbox.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, texq, sign, N, rng, rr, fit, cl, eio, eo, ei, back, sin, cos, abs, PI, TAU } = K;

const W1 = '#ffffff', GOLD = '#ffd66b', GRN = '#6dffab', PNK = '#ff9ac4', BLU = '#8fd0ff';
// marker writing: a 1000-wide pane, transparent where nothing is written
const marker = draw => (g, W, H, t) => {
  g.clearRect(0, 0, W, H); g.save(); const k = W / 1000; g.scale(k, k);
  const tx = (str, x, y, size, c = W1, font = 'Marker', maxW = 950) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const pop = (dt, f, x, y) => { if (dt < 0) return; const q = back(cl(dt / .22)); g.save(); g.translate(x, y); g.scale(q, q); f(); g.restore(); };
  draw(g, tx, t, pop, H / k); g.restore();
};

export default {
  LB01: lesson('LB01', 'WHAT ARE THE THREE\nFINANCIAL STATEMENTS?', {
    mood: 'night', music: 'spy*.7', look: { key: [1.05, .95, 1.1], sky: [.42, .44, .66], bloom: .45, exp: 1.18 },
    end: { mode: 'hire', who: 'jr,md', arm: ['present', 'cross'] }, stk: { q: 'Why investment banking?', top: '#24346b' },
    cast: { md: ['s1 h:slick/grey t:suit/char/white/red l:char wr', -1.0, .3, 20, { to: 'jr' }], jr: ['s2 h:curtain/brown t:shirt/white tie:navy l:navy', 1.0, .5, -20, { to: 'md' }] },
    set(s) {
      const at = (n, w) => t => t - s.wt(n, w);
      // ---- the room: carpet, window frame, ceiling lights
      s.add(B(24, .1, 12, '#232a44', 3, -.1, 3.6), ...N(20, i => B(.02, .004, 12, '#2d3556', -7 + i * 1.1, 0, 3.6)));
      s.add(B(24, .08, .18, '#6a7296', 3, 0, -2.34), B(24, .5, .3, '#10142a', 3, 4.25, -2.3));
      s.add(...[-4.5, -1.5, 1.5, 4.5, 8.5, 11.5].map(x => B(.08, 4.3, .12, '#4a5278', x, 0, -2.34)), ...N(9, i => B(1.1, .03, .12, '#fff1c8!', -5.5 + i * 2.1, 4.22, -1.0)));
      // ---- outside, far below: the river, the bridge, the towers
      s.add(B(90, .1, 40, '#0d1a3c', 0, -3.4, -24), ...N(70, i => { const r = rng('w' + i); return B(.2 + r() * .7, .02, .06, ['#6f8fe0!', '#e8b860!', '#4a66b0!'][i % 3], -18 + r() * 40, -3.28, -6 - r() * 20); }));
      const r = rng('city'); for (let i = 0; i < 30; i++) { const x = -17 + i * 1.35 + r() * .5, h = 2.6 + r() * 3.6, z = -17 - r() * 9; s.add(PR.tower(x, z, { h, w: 1.0 + r() * .5, d: 1, c: ['#1c2246', '#262d58', '#171c3a'][i % 3], win_: ['#ffd98a!', '#bfe0ff!'][i % 2], lit: .7, seed: i + 2, y: -3.4 })); }
      // the Shard, the dome, Tower Bridge
      s.add(C(.02, 1.0, 7.6, '#3a5a8a', 6.2, -3.4, -15, 4), ...N(9, i => B(.5 - i * .045, .05, .05, '#cfe6ff!', 6.2, -1.6 + i * .55, -14.4 + i * .08)));
      s.add(G(C(.9, .9, 1.4, '#565d82', 0, 0, 0, 14), S(.9, '#7c86ac', 0, 1.4, 0, 2), C(.08, .08, .6, GOLD + '!', 0, 2.25, 0, 6), ...N(9, i => B(.08, .7, .05, '#ffe2a0!', -.7 + i * .175, .4, .9))).at(-6.4, -3.4, -14));
      const br = G(...[-1.3, 1.3].map(x => G(B(.5, 2.6, .5, '#8a86a8', x, 0, 0), C(0, .34, .7, '#4a6a9a', x, 2.6, 0, 4), ...N(3, j => B(.1, .24, .02, '#ffd98a!', x, .7 + j * .6, .26)))), B(7, .16, .4, '#4a7ab0', 0, .6, 0), B(2.2, .1, .3, '#bfe0ff!', 0, 1.9, 0), ...N(20, i => { const u = i / 19, x = -3.4 + 6.8 * u; return S(.05, '#bfe0ff!', x, x < -1.3 ? .8 + (x + 3.4) * .86 : x > 1.3 ? .8 + (3.4 - x) * .86 : 2.0, .3, 0); })).at(1.1, -3.3, -11); s.add(br);
      s.add(S(.7, '#fff4cc!', -8, 6.5, -30, 2), ...N(60, i => { const q = rng('st' + i); return S(.03 + q() * .03, '#ffffff!', -20 + q() * 46, 2.6 + q() * 8, -31, 0); }));

      // ---- the panes of writing
      const panes = [];
      const pane = (x, draw, w = 2.3, h = 1.35, y = 2.0) => { const p = texq(w, h, marker(draw), x, y + h / 2, -2.18, 0, { dyn: 1, glow: 1, cut: true, res: 440 }); const back_ = B(w + .1, h + .06, .02, '#070b22@.82', x, y - .03, -2.22); s.add(back_, p); panes.push(p, back_); return [p, back_]; };
      pane(-3, (g, tx, t, pop) => {
        if (at(3, 'One')(t) < 0) return; tx('1.', 75, 80, 110, GOLD);
        if (at(3, 'Buying')(t) >= 0) tx('BUY or SELL', 540, 80, 100, W1, 'Marker', 800);
        if (at(3, 'whole')(t) >= 0) tx('a whole company', 500, 200, 80, BLU);
        pop(at(3, 'mergers')(t), () => tx('mergers & acquisitions', 0, 0, 82, PNK), 500, 310);
        pop(at(3, 'M')(t), () => { tx('“M&A”', 0, 0, 170, GOLD); }, 500, 480);
      });
      const [p2, p2b] = pane(0, (g, tx, t, pop) => {
        if (at(4, 'Two')(t) < 0) return; tx('2.', 75, 80, 110, GOLD);
        if (at(4, 'Raising')(t) >= 0) tx('RAISE MONEY', 540, 80, 100, W1, 'Marker', 800);
        if (at(4, 'Selling')(t) >= 0) { tx('sell SHARES', 270, 210, 76, GRN, 'Marker', 440); tx('to the public', 270, 300, 60, W1, 'Marker', 440); }
        pop(at(4, 'IPO')(t), () => tx('= IPO', 0, 0, 120, GRN), 270, 450);
        if (at(4, 'borrowing')(t) >= 0) { g.fillStyle = '#ffffff88'; g.fillRect(498, 160, 5, 380); tx('BORROW', 750, 210, 76, PNK, 'Marker', 440); tx('from big investors', 750, 300, 60, W1, 'Marker', 450); }
        pop(at(4, 'bonds')(t), () => tx('= BONDS', 0, 0, 120, PNK, 'Marker', 430), 750, 450);
      });
      pane(3, (g, tx, t, pop) => {
        if (at(5, 'bank')(t) < 0) return; tx('THE BANK’S FEE', 500, 75, 100, GOLD);
        if (at(5, 'slice')(t) >= 0) tx('a small slice of the deal', 500, 185, 68);
        if (at(5, 'billion')(t) >= 0) tx('£1,000,000,000 deal', 500, 305, 84, BLU);
        if (at(5, 'lot')(t) >= 0) { tx('say 1%', 500, 410, 64); pop(at(5, 'lot')(t), () => tx('= £10,000,000', 0, 0, 108, GRN), 500, 515); }
      });
      // ---- the sideboard under the panes, with a model for each job (y = 1.35 is its top)
      s.add(R(9.2, .1, .8, '#c9a86a', 0, 1.25, -1.7, .03), R(9.0, 1.25, .7, '#3a2a2a', 0, 0, -1.72, .04), ...N(12, i => B(.02, 1.05, .02, '#5a4040', -4.1 + i * .75, .1, -1.36)));
      const model = (h, c, name) => G(R(.42, h, .34, c, 0, 0, 0, .02), ...N(Math.floor(h / .12), j => B(.32, .045, .02, '#fff3c0!', 0, .05 + j * .12, .17)), sign(name, .5, .13, { bg: W1, font: 'InterX' }, 0, .08, .24));
      const buyer = model(.56, '#2f5bbf', 'BUYER').at(-3.55, 1.35, -1.6), target = model(.38, '#d9604a', 'TARGET').at(-2.45, 1.35, -1.6);
      const ring = G(R(.98, .07, .46, GOLD, 0, 0, 0, .03)).at(-3.3, 1.55, -1.6); const cash = G(...N(5, i => B(.28, .035, .18, i % 2 ? '#4aa86a' : '#5fc484', 0, i * .037, 0))); s.add(buyer, target, ring, cash);
      // IPO bell and share slips; the bond with its coins
      const bell = G(C(.09, .17, .2, '#e0b040', 0, -.22, 0, 14), S(.09, '#e0b040', 0, -.02, 0, 1), S(.035, '#8a6a20', 0, -.24, 0, 0)).at(-.75, 1.85, -1.6); s.add(bell, rod([-.98, 1.35, -1.6], [-.98, 1.93, -1.6], .025, '#8a8f9a'), rod([-.98, 1.91, -1.6], [-.72, 1.91, -1.6], .022, '#8a8f9a'));
      const shares = N(7, i => { const m = G(B(.2, .13, .012, '#eafff0'), sign('SHARE', .18, .08, { d: 0, bg: '#eafff0', c: '#1c7a45', font: 'InterX' }, 0, .065, .01)); s.add(m); return m; });
      const bond = G(B(.46, .32, .02, '#ffe6f0', 0, 0, 0), sign('BOND', .4, .2, { d: 0, bg: '#ffe6f0', c: '#a82060', font: 'Serif' }, 0, .18, .016), D(.04, '#d9323f!', .15, .07, .018)).at(.55, 1.36, -1.55);
      const coins = N(14, i => { const m = C(.07, .07, .028, i % 2 ? '#ffd23f' : '#e8b840', .95 + (i % 2) * .15, 1.35 + Math.floor(i / 2) * .03, -1.55, 14); s.add(m); return m; }); s.add(bond);
      // the £1bn brick, with a thin slice that comes away
      const brick = G(R(.86, .46, .4, '#e0b040', 0, 0, 0, .02), sign('£1bn DEAL', .76, .2, { bg: '#ffe08a', font: 'InterX' }, 0, .24, .21)).at(2.85, 1.35, -1.6), slice = G(B(.05, .46, .4, '#ffd23f')).at(3.31, 1.35, -1.6); s.add(brick, slice);
      const fee = sign('FEE', .3, .14, { bg: GRN, font: 'InterX' }, 0, 0, 0); s.add(fee);
      // ---- the junior's corner: a big screen with the spreadsheet, then the slides
      s.add(R(3.0, .09, 1.0, '#6a4a3a', 6.5, 1.0, -1.5, .03), ...[-1.35, 1.35].map(x => B(.1, 1.0, .8, '#3a2a2a', 6.5 + x, 0, -1.5)));
      const scr = texq(2.2, 1.52, (g, W, H, t) => {
        g.save(); g.scale(W / 1000, W / 1000); const h = 691;
        const tx = (str, x, y, size, c = '#101a30', font = 'InterX', maxW = 900, al = 'center') => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, x, y); };
        g.fillStyle = '#f4f7fb'; g.fillRect(0, 0, 1000, h);
        if (at(6, 'slides')(t) < 0) {
          g.fillStyle = '#1c7a45'; g.fillRect(0, 0, 1000, 96); tx('WHAT IS IT WORTH?', 500, 50, 58, W1);
          g.strokeStyle = '#c4cede'; g.lineWidth = 3; for (let y = 96; y <= h; y += 92) { g.beginPath(); g.moveTo(0, y); g.lineTo(1000, y); g.stroke(); } g.beginPath(); g.moveTo(560, 96); g.lineTo(560, 556); g.stroke();
          [['Yearly profit', '£100m'], ['× similar firms', '10'], ['Cash', '£50m'], ['Debt', '−£50m']].forEach(([a, b], i) => { if (at(6, 'spreadsheets')(t) > i * .15) { tx(a, 40, 143 + i * 92, 48, '#3a4660', 'InterB', 500, 'left'); tx(b, 960, 143 + i * 92, 54, '#101a30', 'Mono', 360, 'right'); } });
          if (at(6, 'company')(t) >= 0) { g.fillStyle = GOLD; g.fillRect(0, 556, 1000, 135); tx('VALUE  =  £1bn', 500, 626, 84, '#101a30', 'Anton'); }
        } else {
          g.fillStyle = '#14285a'; g.fillRect(0, 0, 1000, 130); tx('WHY BUY THEM?', 500, 68, 74, W1, 'Serif');
          const q = eo(at(6, 'slides')(t) / .9); [120, 190, 250, 340].forEach((v, i) => { g.fillStyle = i < 3 ? '#8fa8e8' : '#2f9d55'; g.fillRect(110 + i * 150, 590 - v * q, 105, v * q); }); g.fillStyle = '#101a30'; g.fillRect(80, 590, 660, 6); tx('profit, year by year', 410, 640, 40, '#3a4660', 'InterB');
          if (at(6, 'convince')(t) >= 0) { tx('✓ growing', 850, 270, 48, '#1c7a45', 'InterX', 270); tx('✓ good price', 850, 350, 48, '#1c7a45', 'InterX', 270); }
          const b = at(6, 'buy')(t); if (b >= 0) { const z = back(cl(b / .2)); g.save(); g.translate(845, 500); g.rotate(-.14); g.scale(z, z); g.strokeStyle = '#d9323f'; g.lineWidth = 14; rr(g, -120, -72, 240, 144, 20); g.stroke(); tx('BUY', 0, 6, 120, '#d9323f', 'Anton'); g.restore(); }
        }
        g.restore();
      }, 6.9, 2.6, -2.0, 0, { dyn: 1, glow: 1, res: 450 }); s.add(B(2.32, 1.64, .05, '#14161f', 6.9, 1.78, -2.04), B(.14, .75, .08, '#14161f', 6.9, 1.09, -2.05), scr);
      s.add(G(B(.6, .03, .4, '#c9ccd4'), B(.6, .4, .02, '#c9ccd4', 0, .02, -.2).rx(-.2)).at(5.5, 1.09, -1.3).ry(.5), PR.mug(5.95, 1.09, -1.2, { c: '#e0383e', steam: 1 }));
      const boxes = G(...N(4, i => B(.55, .07, .55, i % 2 ? '#d9b07a' : '#c99a62', (i % 2) * .05, i * .075, 0).ry(i * .2))).at(7.55, 1.09, -1.25); s.add(boxes);
      // ---- the clock on the next pillar, with what's due under it
      s.add(B(2.6, 3.8, .1, '#1b2140', 10.3, .5, -2.3), D(.68, '#fff8e6!', 10.3, 2.82, -2.2, 40), T(.7, .05, GOLD, 10.3, 2.82, -2.19, 40), ...N(12, i => B(.035, .1, .01, '#1b1626', 0, .5, 0)).map((m, i) => G(m).at(10.3, 2.82, -2.185).rz(-i / 12 * TAU)));
      const hh = G(B(.07, .36, .015, '#1b1626', 0, -.05, 0)).at(10.3, 2.82, -2.17), mh = G(B(.045, .56, .015, '#d9323f', 0, -.06, 0)).at(10.3, 2.82, -2.15); s.add(hh, mh, S(.045, '#1b1626', 10.3, 2.82, -2.13, 1));
      s.add(texq(1.9, .42, (g, w, h, t) => { g.fillStyle = '#12040a'; g.fillRect(0, 0, w, h); const q = at(7, 'deadlines')(t) >= 0; fit(g, q ? 'DUE 9:00 AM' : 'LATE NIGHT', w * .92, h * .66, 'Mono'); g.fillStyle = q ? '#ff5a5a' : GOLD; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q ? 'DUE 9:00 AM' : 'LATE NIGHT', w / 2, h / 2); }, 10.3, 1.82, -2.2, 0, { dyn: 1, glow: 1, res: 420 }));
      s.add(PR.chair(9.5, -.75, { ry: .4 }), R(1.8, .09, .8, '#6a4a3a', 10.3, .72, -1.4, .03), B(1.6, .72, .6, '#3a2a2a', 10.3, 0, -1.4), ...N(3, i => B(.5, .07, .5, i % 2 ? '#d9b07a' : '#c99a62', 9.8, .81 + i * .075, -1.3).ry(i * .3)), ...N(5, i => C(.05, .045, .17, ['#4aa86a', '#e0383e', '#2f5bff'][i % 3], 10.4 + i * .16, .81, -1.2 - (i % 2) * .15, 10)));
      // ---- the toolbox and the tools: the rest of the series
      const box = G(R(.9, .34, .42, '#c8303a', 0, 0, 0, .04), B(.92, .05, .44, '#8a1a24', 0, .34, 0), T(.16, .03, "#c9ccd4", 0, .39, 0, 14, {}, PI), B(.1, .08, .03, GOLD, 0, .2, .22)).at(0, 1.35, -1.55); s.add(box);
      const TOOLS = ['3 STATEMENTS', 'EBITDA', 'ENTERPRISE VALUE', 'DCF', 'COMPS', 'LBO'];
      const tools = TOOLS.map((n, i) => { const m = sign(n, 1.04, .34, { bg: [GOLD, GRN, BLU, PNK, '#ffffff', '#ffb070'][i], font: 'InterX', pad: .12, glow: 1 }, 0, 0, 0); s.add(m); return m; });
      // cameras: one per pane, the desk, the clock
      const view = (n, x, y = 1.74, d = 8.3) => s.cam(n, [x, y + .62, -2.0 + d], [x, y, -2.0], 30);
      view('ma', -3); view('raise', 0); view('fee', 3); view('desk', 6.9, 1.88, 8.2); view('clock', 10.3, 1.73, 8.4); view('kit', 0, 1.8, 8.6);
      s.cam('room', [1.6, 3.0, 9.6], [.1, 1.95, -2], 40); s.cam('out', [.9, 3.3, -1.0], [.2, .9, -12], 50);
      s.cams.wide = { eye: [.3, 2.5, 7.6], look: [0, 1.65, -1], fov: 40 };
      s.mark('mdR', 1.3, -.6, -15); s.mark('jrM', -1.6, -.6, 15); s.mark('jrD', 6.0, -.75, 150); s.mark('jrC', 9.5, -.65, 25);
      return (t, c) => {
        panes.forEach(m => m.visible = t >= s.wt(3, 'One'));
        // M&A: the target slides over to the buyer, cash goes the other way, then one band round both
        const b = eio(cl(at(3, 'Buying')(t) / .9)), sl = eio(cl(at(3, 'selling')(t) / .8)), m = at(3, 'mergers')(t);
        target.position.x = -2.45 - .63 * b; cash.visible = at(3, 'selling')(t) >= 0; cash.position.set(-3.5 + 1.25 * sl, 1.35 + .55 * sin(PI * sl), -1.5);
        ring.visible = m >= 0; ring.scale.setScalar(Math.max(.01, back(cl(m / .3))));
        const ipo = at(4, 'IPO')(t); bell.rotation.z = ipo >= 0 ? .7 * sin(ipo * 14) * Math.exp(-ipo * 1.6) : 0;
        shares.forEach((m2, i) => { const q = at(4, 'Selling')(t) - i * .13; m2.visible = q >= 0 && at(4, 'borrowing')(t) < .6; const u = eo(q / .8); m2.position.set(-.75 + (i - 3) * .17 * u, 1.45 + .42 * u + .06 * sin(t * 3 + i), -1.45 + (i % 2) * .05); m2.rotation.z = (i - 3) * -.12 * u; });
        const bo = at(4, 'borrowing')(t); bond.visible = bo >= 0; coins.forEach((m2, i) => m2.visible = at(4, 'bonds')(t) > i * .06);
        const s5 = eio(cl(at(5, 'slice')(t) / .5)); slice.position.set(3.31 + .28 * s5, 1.35 + .02 * s5, -1.6); fee.visible = at(5, 'slice')(t) > .4; fee.position.set(3.6, 1.93, -1.55);
        const late = at(7, 'hours')(t), spin = late > 0 ? late * 2.2 : 0; mh.rotation.z = -spin * 2.4; hh.rotation.z = .25 - spin * .2;
        // line 8: the middle pane clears and the tools climb out of the box
        const kit = at(8, 'Everything')(t) >= 0; if (kit) { p2.visible = false; p2b.visible = false; } bell.visible = !kit; bond.visible = bond.visible && !kit; coins.forEach(m2 => m2.visible = m2.visible && !kit); box.visible = kit;
        tools.forEach((m2, i) => { const q = at(8, 'Everything')(t) - .25 - i * .3; m2.visible = kit && q >= 0; const u = eo(q / .45), x = i % 2 ? .57 : -.57, y = 3.15 - Math.floor(i / 2) * .43; m2.position.set(x * u, 1.7 + (y - 1.7) * u, -1.6 - .3 * u); m2.scale.setScalar(Math.max(.01, u)); });
      };
    },
    shots: `
1 wide | md:flat, jr:smile
2 cam out push | md:proud+present, jr:focus | #whoosh
.@companies cam room long | md:smile+present | #ding@biggest
3 cam ma long | jr:at>9/9, md:at>9/9 | #tick ; #slide@Buying ; #cash@selling ; #ding@mergers ; #clack@M
4 cam raise long | - | #tick ; #bell@IPO ; #paper@Selling ; #coin@bonds
5 cam fee long | - | #cash ; #swish:.5@slice ; #ding@lot
6 cam desk long | jr:at>jrD+focus+type | #type ; #ding@company ; #paper@slides ; #stamp@buy
7 cam clock long | jr:at>jrC+sit=.45+tired+headhold | #clock ; #tick@long ; #alarm:.3@deadlines
8 cam kit long | jr:at>9/9 | #pop ; #pop@+.3 ; #pop@+.6 ; #pop@+.9 ; #ding@job
`,
  }),
};
