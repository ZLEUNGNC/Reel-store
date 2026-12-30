// LB02 the three statements: an early-morning bakery, three big ledgers standing open on the counter, a lemonade stand at one end,
// the bread blackboard at the other for how they join up. Flour on everything.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, texq, sign, poly, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const INK = '#2a1c14', GRN = '#1c7a45', RED = '#b8322a', FAINT = '#8a7660';

export default {
  LB02: lesson('LB02', 'WHAT ARE REVENUE,\nPROFIT AND EBITDA?', {
    mood: 'warm', music: 'folk*.8', look: { key: [1.3, 1.1, .86], sky: [.56, .5, .54], exp: 1.06 },
    end: { mode: 'puzzle', who: 'kid,bk', arm: ['cheer', 'present'] }, stk: { q: 'You buy a £10 oven tray with cash. Today’s profit changes by?', a: ['£0', '−£10', '+£10'], ok: 0 },
    cast: { bk: ['s4 h:bun/black t:sweater/cream l:char f:brown lash', -1.1, -1.35, 10, { to: 'cam' }], kid: ['s2 h:mop/blond t:tee/yellow l:navy', -3.75, -.95, -35, { to: 'cam', sc: .8 }] },
    set(s) {
      const at = (n, w) => t => t - s.wt(n, w);
      // ---- the shop: brick wall, shelves of bread, the oven glowing, floorboards
      s.add(B(18, .1, 9, '#8a5f3c', 0, -.1, 2), B(18, 5.2, .1, '#b4694a', 0, 0, -2.3), ...N(17, j => B(18, .025, .02, '#d9a58a', 0, .3 + j * .29, -2.24)), ...N(280, i => B(.025, .29, .02, '#d9a58a', -8.4 + (i % 20) * .86 + (Math.floor(i / 20) % 2) * .43, .3 + Math.floor(i / 20) * .29, -2.235)));
      const loaf = (x, y, z, i) => i % 3 === 0 ? G(C(.07, .07, .62, '#d99a4a', 0, 0, 0, 8).rz(PI / 2 - .12).at(.3, .08, 0)).at(x, y, z) : G(S(.17, ['#c88438', '#b87030'][i % 2], 0, .11, 0, 1).sc(1.35, .75, .9), ...N(3, k => B(.03, .02, .2, '#f0d0a0', -.1 + k * .1, .22, 0).ry(.5))).at(x, y, z);
      for (const [y, x0, x1] of [[2.95, -6.2, 3.4], [3.6, -6.2, 6.6]]) { s.add(B(x1 - x0, .07, .5, '#6a4024', (x0 + x1) / 2, y, -2.0), ...N(Math.floor((x1 - x0) / .56), i => loaf(x0 + .3 + i * .56, y + .07, -2.0, i + Math.round(y)))); }
      s.add(G(R(1.1, 1.5, .3, '#7a3a2a', 0, 0, 0, .2), B(.8, .6, .04, '#1a0c08', 0, .55, .16), B(.66, .2, .02, '#ff9a3d!', 0, .57, .19), ...N(5, i => S(.05, '#ffd23f!', -.24 + i * .12, .66, .2, 0))).at(-6.0, 0, -2.0));
      // the counter
      s.add(B(12.4, 1.0, 1.1, '#6f9a94', -.4, 0, -.55), R(12.6, .09, 1.3, '#e2c49a', -.4, .96, -.5, .02), ...N(16, i => B(.03, .76, .02, '#578079', -6.3 + i * .8, .1, .01)));
      // flour: drifts, handprints, sacks, dust in the air
      const fr = rng('flour'); const drift = (x, y, z, r, i) => S(r, '#fffaf0', x, y, z, 1).sc(1.4 + (i % 3) * .4, .12, .8 + (i % 2) * .4);
      s.add(...N(46, i => drift(-6 + fr() * 11.6, 1.052, -.05 - fr() * .5, .025 + fr() * .08, i)), ...N(40, i => drift(-6 + fr() * 12, .005, .2 + fr() * 2.2, .04 + fr() * .14, i)), ...N(120, i => D(.008 + fr() * .016, '#fff6e6', -6 + fr() * 11.6, .1 + fr() * .8, .022, 8)));
      for (const [x, z] of [[-1.25, .9], [3.7, .7], [-5.6, -1.7]]) s.add(G(R(.6, .7, .45, '#efe6d2', 0, 0, 0, .2), sign('FLOUR', .4, .18, { d: 0, bg: '#efe6d2', c: '#8a3a2a', font: 'Serif' }, 0, .4, .235), S(.2, '#fffaf0', 0, .68, 0, 1).sc(1.1, .4, .8)).at(x, 0, z));
      const dust = PR.rain(50, 11, 4, 1.6, { ball: .012, c: '#fff6e6', sp: .06, seed: 'fl' }); dust.position.set(-.4, 0, -.2); s.add(dust);

      // ---- the ledgers: a stand, a leather cover, two pages with the working
      const ledger = (x, cover, draw) => {
        const pg = texq(1.66, 1.42, (g, W, H, t) => {
          g.save(); const k = W / 1000; g.scale(k, k); const Hh = H / k;
          const tx = (str, X, y, size, c = INK, font = 'Serif', al = 'center', maxW = 920) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, X, y); };
          g.fillStyle = '#fbf2dc'; g.fillRect(0, 0, 1000, Hh); g.strokeStyle = 'rgba(70,110,170,.2)'; g.lineWidth = 3; for (let y = 180; y < Hh; y += 70) { g.beginPath(); g.moveTo(30, y); g.lineTo(970, y); g.stroke(); }
          const q = g.createLinearGradient(450, 0, 550, 0); q.addColorStop(0, 'rgba(90,60,30,0)'); q.addColorStop(.5, 'rgba(90,60,30,.16)'); q.addColorStop(1, 'rgba(90,60,30,0)'); g.fillStyle = q; g.fillRect(450, 0, 100, Hh);
          const row = (label, val, y, c = INK, size = 60) => { tx(label, 55, y, size, c, 'InterB', 'left', 590); tx(val, 945, y, size + 8, c, 'Mono', 'right', 320); };
          const total = (label, val, y, c) => { rr(g, 30, y - 62, 940, 124, 18); g.fillStyle = c; g.fill(); tx(label, 60, y + 2, 68, '#fff', 'InterX', 'left', 520); tx(val, 940, y + 2, 92, '#fff', 'Mono', 'right', 360); };
          draw({ g, tx, row, total, t, Hh });
          const r = rng('p' + x); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 90; i++) { const a = i % 2 ? 900 + r() * 100 : r() * 90, b = i % 2 ? Hh - r() * 90 : r() * 60; g.beginPath(); g.arc(a, b, 2 + r() * 9, 0, TAU); g.fill(); }
          g.restore();
        }, x, 1.29 + .71, -.6, 0, { dyn: 1, glow: 1, res: 560 });
        s.add(R(1.8, 1.54, .08, cover, x, 1.23, -.67, .03), pg, R(1.9, .07, .24, '#6a4024', x, 1.17, -.58, .02), ...[-1, 1].map(q => B(.1, .14, .2, '#6a4024', x + q * .6, 1.04, -.6)), ...N(5, i => drift(x - .7 + i * .34 + (i % 2) * .08, 2.775, -.66, .04 + (i % 3) * .02, i)));
      };
      // 1: income statement
      ledger(-2.2, '#7a2a2a', ({ tx, row, total, t }) => {
        if (at(2, 'Every')(t) < 0) return;
        tx('INCOME STATEMENT', 500, 92, 80, RED);
        if (at(3, 'Over')(t) >= 0) tx('one summer of lemonade', 500, 190, 48, FAINT, 'InterB');
        if (at(3, 'sold')(t) >= 0) row('Lemonade sold', '£1,000', 320);
        if (at(3, 'Lemons')(t) >= 0) row('Lemons + cups', '−£600', 450, RED);
        if (at(3, 'Profit')(t) >= 0) total('PROFIT', '£400', 660, GRN);
      });
      // 2: balance sheet
      ledger(0, '#1f4a3a', ({ tx, row, total, g, t }) => {
        if (at(2, 'Every')(t) < 0) return;
        tx('BALANCE SHEET', 500, 82, 80, GRN);
        if (at(4, 'snapshot')(t) >= 0) tx('one moment: end of summer', 500, 162, 46, FAINT, 'InterB');
        if (at(4, 'own')(t) >= 0) tx('YOU OWN', 55, 240, 44, FAINT, 'InterX', 'left');
        if (at(4, 'stand')(t) >= 0) row('The stand', '£200', 310);
        if (at(4, 'cash')(t) >= 0) row('Cash in the tin', '£400', 395);
        if (at(4, 'owe')(t) >= 0) { tx('YOU OWE', 55, 490, 44, FAINT, 'InterX', 'left'); row('Your mum', '£100', 560, RED); }
        if (at(5, 'What')(t) >= 0) { g.fillStyle = INK; g.fillRect(40, 620, 920, 6); tx('own £600', 210, 675, 56, INK, 'Mono'); }
        if (at(5, 'minus')(t) >= 0) tx('− owe £100', 640, 675, 56, RED, 'Mono');
        if (at(5, 'left')(t) >= 0) total('YOURS', '£500', 780, '#24508a');
        const f = at(4, 'snapshot')(t); if (f >= 0 && f < .3) { g.fillStyle = `rgba(255,255,255,${1 - f / .3})`; g.fillRect(0, 0, 1000, 860); }
      });
      // 3: cash flow
      ledger(2.2, '#24386a', ({ tx, row, total, g, t }) => {
        if (at(2, 'Every')(t) < 0) return;
        tx('CASH FLOW', 500, 92, 84, '#24508a');
        if (at(6, 'Where')(t) >= 0) { tx('where the cash actually went', 500, 190, 46, FAINT, 'InterB'); row('Tin at the start', '£0', 290); }
        if (at(6, 'cash#2')(t) >= 0) row('Lemonade money in', '+£1,000', 385, GRN);
        if (at(6, 'went')(t) >= 0) { row('Lemons + cups out', '−£600', 480, RED); total('TIN NOW', '£400', 615, '#24508a'); }
        const w = at(6, 'If')(t);
        if (at(6, 'Profit')(t) >= 0 && w < 0) tx('PROFIT ≠ CASH', 500, 780, 88, RED, 'InterX');
        if (w >= 0) {
          const q = back(cl(w / .25)); g.save(); g.translate(500, 780); g.rotate(-.025); g.scale(q, q); g.fillStyle = '#ffe36a'; g.fillRect(-470, -100, 940, 180);
          tx('WHAT IF a café still owes you £50?', 0, -52, 48, INK, 'InterX', 'center', 890);
          if (at(6, 'profit#2')(t) >= 0) tx('profit still £400', -225, 32, 48, GRN, 'InterX', 'center', 430);
          if (at(6, 'got')(t) >= 0) tx('tin only £350', 225, 32, 48, RED, 'InterX', 'center', 430);
          g.restore();
        }
      });
      // ---- the lemonade stand at the end of the counter
      const st = G(B(.95, .5, .42, '#f2c14e', 0, 0, 0), sign('LEMONADE', .86, .22, { bg: '#fff8e0', c: '#b8322a', font: 'Lilita' }, 0, .25, .23), ...[-1, 1].map(q => B(.05, 1.12, .05, '#8a5a34', q * .45, 0, -.18)), ...N(8, i => B(.14, .07, .56, i % 2 ? '#ffffff' : '#e0483e', -.49 + i * .14, 1.12 + .02, -.05).rx(.2)), C(.09, .075, .22, '#ffe36a@.85', -.18, .5, .06, 12), T(.06, .014, '#e8ecf2', -.08, .6, .06, 10), ...N(3, i => C(.035, .03, .09, '#fff3a0@.9', .06 + i * .09, .5, .12, 8)), ...N(4, i => S(.05, '#ffd23f', -.4 + i * .06, .53 + (i % 2) * .04, -.08, 1).sc(1.25, 1, 1))).at(-4.6, 1.05, -.55); s.add(st);
      const tin = G(C(.13, .13, .15, '#c9ccd4', 0, 0, 0, 14), C(.138, .138, .025, '#9aa0ac', 0, .15, 0, 14), sign('TIN', .14, .07, { d: 0, bg: '#fff', font: 'InterX' }, 0, .075, .134)).at(-3.98, 1.05, -.18); s.add(tin);
      s.add(G(...N(5, i => C(.07, .07, .025, '#ffd23f', 0, i * .027, 0, 14))).at(.6, 1.05, -.15));

      // ---- the bread blackboard: how the three join, then one change through all three
      const bb = texq(1.96, 1.66, (g, W, H, t) => {
        g.save(); const k = W / 1000; g.scale(k, k); const Hh = H / k;
        const tx = (str, x, y, size, c = '#f4f1ea', font = 'Marker', maxW = 930) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
        g.fillStyle = '#1f2a28'; g.fillRect(0, 0, 1000, Hh); const r = rng('bb'); g.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(r() * 1000, r() * Hh, 20 + r() * 80, 8 + r() * 20, r() * 3, 0, TAU); g.fill(); }
        const box = (y, h, head, c) => { rr(g, 50, y, 900, h, 22); g.strokeStyle = c; g.lineWidth = 7; g.stroke(); tx(head, 500, y + 45, 46, c, 'InterX'); };
        const arrow = (y, label) => { g.fillStyle = '#ffd66b'; g.beginPath(); g.moveTo(190, y - 34); g.lineTo(230, y - 34); g.lineTo(230, y); g.lineTo(255, y); g.lineTo(210, y + 36); g.lineTo(165, y); g.lineTo(190, y); g.closePath(); g.fill(); tx(label, 580, y, 48, '#ffd66b', 'Marker', 600); };
        const A = '#ff9a8a', Bc = '#8be0a8', Cc = '#9cc4ff';
        if (at(8, 'interviews')(t) < 0) {
          if (at(7, 'three')(t) >= 0) tx('ALL LINKED', 500, 62, 76, '#ffd66b');
          box(125, 170, 'INCOME STATEMENT', A); tx('profit £400', 500, 240, 68);
          if (at(7, 'Profit')(t) >= 0) arrow(345, 'profit flows in');
          if (at(7, 'balance')(t) >= 0) { box(395, 200, 'BALANCE SHEET', Bc); tx('yours £500', 500, 490, 68); tx('= £100 you put in + £400 profit', 500, 558, 48, '#e4ece8', 'InterB'); }
          if (at(7, 'cash')(t) >= 0) { arrow(650, 'and the tin?'); box(700, 140, 'CASH FLOW', Cc); if (at(7, 'tin')(t) >= 0) tx('£0 → +£1,000 − £600 → £400', 500, 797, 50); }
        } else {
          tx('INTERVIEW QUESTION', 500, 60, 70, '#ffd66b');
          if (at(8, 'walk')(t) >= 0) tx('one more £10 of lemonade, paid in cash', 500, 145, 46, '#f4f1ea', 'InterB');
          const lit = at(8, 'all')(t);
          const step = (y, head, body, c, on) => { if (on) { if (lit >= 0) { rr(g, 50, y, 900, 190, 22); g.fillStyle = 'rgba(255,214,107,.2)'; g.fill(); } box(y, 190, head, c); tx(body, 500, y + 130, 64); } };
          step(210, 'INCOME STATEMENT', 'profit +£10', A, at(8, 'how')(t) >= 0);
          step(425, 'BALANCE SHEET', 'cash +£10 · yours +£10', Bc, at(8, 'change')(t) >= 0);
          step(640, 'CASH FLOW', 'tin +£10', Cc, at(8, 'moves')(t) >= 0);
        }
        g.restore();
      }, 4.75, 2.18, -.93, 0, { dyn: 1, glow: 1, res: 500 });
      s.add(B(2.1, 1.8, .06, '#8a5a34', 4.75, 1.28, -.98), bb, ...[-.8, .8].map(q => B(.07, .3, .07, '#6a4024', 4.75 + q, 1.04, -.97)));

      // cameras
      const view = (n, x, y = 1.62, d = 5.9, z = -.6) => s.cam(n, [x, y + .42, z + d], [x, y, z], 30);
      view('is', -2.2); view('bs', 0); view('cf', 2.2); view('bb', 4.75, 1.72, 6.6, -.93); view('stand', -4.45, 1.5, 4.7, -.55);
      s.cams.pan = (t) => { const q = eio(cl(at(2, 'Every')(t) / Math.max(1, s.wt(2, 'Picture') - s.wt(2, 'Every')))), x = lerp(-2.2, 2.2, q); return { eye: [x * .8, 2.6, 8.0], look: [x, 1.7, -.6], fov: 30 }; };
      s.cams.wide = { eye: [-.4, 2.5, 8.4], look: [-1.0, 1.6, -.6], fov: 40 };
      return (t) => {
        dust.run(t);
      };
    },
    shots: `
1 wide | bk:smile, kid:happy
2 cam pan static | bk:happy+present | #paper@statements ; #whoosh
.@Picture cam stand long | kid:grin+present | #ding@lemonade
3 cam is long | - | #paper ; #cash@sold ; #coin@Lemons ; #ding@Profit
4 cam bs long | - | #paper ; #shutter@snapshot ; #tick@stand ; #tick@cash ; #tick@owe
5 cam bs long | - | #tick@What ; #ding@left
6 cam cf long | - | #paper ; #coin@went ; #wrong:.4@Profit ; #slide@If
7 cam bb long | - | #chalk ; #chalk@Profit ; #chalk@balance ; #chalk@cash
8 cam bb long | - | #chalk@how ; #chalk@change ; #chalk@moves ; #ding@all
`,
  }),
};
