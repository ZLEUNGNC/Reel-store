// LB08 what an LBO is: a rooftop bar at sunset, bought with a tower crane lifting blocks of debt on to it.
// The bar counter is the working: each block is £10m. Gold is the buyer's own money, red is debt (the crane takes it away as it is paid), green is the sale.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, rod, setRod, sign, texq, block, N, rng, cl, lerp, eio, eo, ei, back, sin, cos, abs, PI, TAU, rr } = K;

const BH = .25, BW = 1.05, Y0 = 1.06;                 // one £10m block, and the top of the counter
const RED = '#d22f3f', GOLD = '#ffcb3d', GRN = '#23a862', INK = '#1b1626';

export default {
  LB08: lesson('LB08', 'WHAT IS WACC?', {
    mood: 'dusk', music: 'bossa*.7', look: { key: [1.25, 1.02, .9], sky: [.55, .46, .62], bloom: .35, exp: 1.1 },
    end: { mode: 'oa', who: 'bk,buy', arm: ['present', 'thumbs'] }, stk: { q: 'What is an LBO?' },
    cast: {
      buy: ['s3 h:bob/brown t:suit/teal/white l:char lash ear:gold f:black', -2.35, .55, 35, { to: 'cam' }],
      bar: ['s2 h:curly/ginger t:apron/white/teal l:navy f:brown', -1.9, -1.0, 20, { to: 'buy' }],
      bk: ['s5 h:slick/black t:suit/navy/white/red l:navy f:black firm:GOLDMAN_SACHS', 2.45, .55, -35, { to: 'cam' }],
    },
    set(s) {
      const at = (n, w) => t => t - s.wt(n, w);
      // ---- the roof: deck boards, glass rail, the building under it
      s.add(...N(26, i => B(.36, .1, 9, i % 2 ? '#8a5a3c' : '#7c4f35', -4.6 + i * .37, -.1, .6)));
      s.add(B(9.8, 6, 9.2, '#3a3350', .03, -6.2, .6));
      s.add(B(9.6, .06, .06, '#d9dce6', 0, 1.0, -3.6), B(9.6, .85, .03, '#bfe6ff@.22', 0, .1, -3.6), ...N(9, i => B(.05, 1.0, .05, '#d9dce6', -4.8 + i * 1.2, 0, -3.6)));
      // ---- the city at sunset and the river
      s.add(B(80, .1, 40, '#3b4a78', 0, -7, -24));
      const r = rng('lb8'); for (let i = 0; i < 26; i++) { const x = -19 + i * 1.5 + r() * .6, h = 4 + r() * 6.5; s.add(PR.tower(x, -16 - r() * 9, { h, w: 1.1 + r() * .5, d: 1, c: ['#4a3d68', '#5c4570', '#3d3a62'][i % 3], win_: i % 2 ? '#ffd98a!' : '#ffb59a!', lit: .7, seed: i + 3, y: -7, top: i % 7 === 3 ? 'spire' : 0 })); }
      s.add(S(1.5, '#ffb35c!', -7.5, 2.6, -30, 2));
      // ---- the bar itself: back shelf, bottles, neon name, umbrellas, string lights, planters
      s.add(R(3.4, 1.9, .3, '#2a1f35', -2.2, 0, -3.0, .05), ...[.75, 1.3].map(y => B(3.1, .05, .3, '#c9a86a', -2.2, y, -2.82)), ...N(24, i => PR.bottle(-3.6 + (i % 12) * .26, i < 12 ? .8 : 1.35, -2.8, ['#2f7d3e', '#e3a12e', '#b5283a', '#3b8fd6'][i % 4], .34)));
      const neon = sign('THE ROOFTOP BAR', 1.6, .4, { bg: '#1a1030', c: '#ff8fd0', font: 'Neon', glow: 1, d: .08 }, -1.5, 4.3, -3.2); const sold = sign('SOLD', 1.5, .56, { bg: GRN, c: '#ffffff', font: 'Anton', glow: 1, d: .08 }, -1.5, 3.7, -3.1); s.add(neon, sold, rod([-2.1, 1.9, -3.25], [-2.1, 4.2, -3.25], .03, '#2a2340'), rod([-.2, 0, -3.25], [-.2, 4.2, -3.25], .03, '#2a2340'));
      const bulbs = []; for (const [z, y] of [[-3.4, 3.5], [-1.9, 4.0]]) for (let i = 0; i < 22; i++) { const x = -4.6 + i * .44, yy = y - .28 * sin((i % 11) / 11 * PI); const b = S(.045, ['#ffd98a!', '#ff9ac4!', '#8fe0ff!'][i % 3], x, yy, z, 0); bulbs.push(b); s.add(b); }
      for (const [x, c] of [[-4.0, '#2f7f86'], [4.1, '#b5283a']]) s.add(G(C(.03, .03, 2.2, '#c9ccd4'), C(.02, 1.0, .4, c, 0, 2.05, 0, 8), C(.4, .42, .05, '#f4f1ec', 0, .7, 0, 14)).at(x, 0, -1.6), PR.stool(x + .7, -1.4), PR.plant(x * 1.08, -2.8, { h: 1.1, seed: x > 0 ? 3 : 7 }));
      // ---- the counter the numbers stand on
      s.add(R(3.9, .96, .74, '#5a3428', 0, 0, 0, .04), R(4.05, .1, .86, '#e7c98a', 0, .96, 0, .03), ...N(9, i => B(.04, .8, .03, '#c9a24a', -1.72 + i * .43, .08, .38)), B(3.9, .05, .05, '#ff9ac4!', 0, .1, .4));
      // ---- the tower crane
      const mast = []; for (let y = -6; y < 5.2; y += .5) { for (const x of [3.3, 3.75]) mast.push(rod([x, y, -1.2], [x, y + .5, -1.2], .035, '#f2b21f')); mast.push(rod([3.3, y, -1.2], [3.75, y + .5, -1.2], .02, '#f2b21f'), rod([3.3, y, -1.2], [3.75, y, -1.2], .02, '#f2b21f')); }
      s.add(...mast, B(.6, .5, .55, '#f2b21f', 3.52, 5.1, -1.2), B(.34, .28, .02, '#bfe6ff', 3.4, 5.22, -.9));
      const JY = 4.72; for (const y of [JY, JY + .26]) s.add(rod([-3.4, y, -.25], [4.9, y, -.25], .035, '#f2b21f')); for (let x = -3.4; x < 4.8; x += .42) s.add(rod([x, JY, -.25], [x + .21, JY + .26, -.25], .018, '#f2b21f'), rod([x + .21, JY + .26, -.25], [x + .42, JY, -.25], .018, '#f2b21f'));
      s.add(B(1.0, .5, .5, '#6a6f80', 4.7, JY - .25, -.3));
      const trolley = G(B(.34, .16, .3, '#23252f', 0, -.12, 0)), cable = rod([0, 0, 0], [0, 1, 0], .014, '#1b1626'), hook = G(T(.09, .028, '#ffcb3d', 0, -.08, 0, 10, {}, PI * 1.5), B(.16, .12, .14, '#f2b21f', 0, 0, 0)); s.add(trolley, cable, hook);
      const strap = [-1, 1].map(() => { const m = rod([0, 0, 0], [0, 1, 0], .012, '#1b1626'); s.add(m); return m; });
      // ---- the blocks
      const blk = (c, ink, tx = '£10m') => { const b = sign(tx, BW, BH - .012, { bg: c, c: ink, font: 'Anton', d: .42, side: K.shade(c, .72), pad: .1 }); s.add(b); return b; };
      const gold = N(3, () => blk(GOLD, INK)), debt = N(7, () => blk(RED, '#ffffff')), sale = N(12, () => blk(GRN, '#ffffff')), worth = N(10, () => blk('#4a6fd0', '#ffffff'));
      const lab = (tx, w, h, bg, c = '#ffffff') => { const q = sign(tx, w, h, { bg, c, font: 'Anton', d: .05, pad: .1, glow: 1, res: 300 }); s.add(q); return q; };
      // labels
      const price = lab('PRICE\n£100m', 1.3, .66, INK, '#ffffff'), lOwn = lab('THEIR\nOWN\n£30m', .74, .72, GOLD, INK), lDebt = lab('DEBT\n£70m', .74, .66, RED);
      const years = N(5, i => lab('YEAR ' + (i + 1), 1.0, .34, '#ffffff', INK)), owed = [60, 50, 40, 30].map(v => lab('DEBT\n£' + v + 'm', .74, .66, RED));
      const sell = lab('SOLD FOR\n£120m', 1.15, .62, GRN), pay = lab('PAY OFF\n£30m', .82, .6, RED), keep = lab('THEY KEEP\n£90m', 1.15, .62, GRN);
      const putIn = lab('PUT IN\n£30m', 1.0, .6, GOLD, INK), gotBack = lab('GOT BACK\n£90m', 1.0, .6, GRN), times = lab('3×', 1.0, .72, '#ffffff', INK);
      const grew = lab('THE COMPANY:\n£100m → £120m', 2.5, .72, INK), fifth = lab('UP ONLY ⅕', 1.7, .46, GOLD, INK);
      const say = lab('SAY IT SELLS FOR £80m', 2.5, .34, INK), wVal = lab('WORTH\n£80m', .98, .56, '#4a6fd0'), wDebt = lab('DEBT STILL\n£70m', .98, .56, RED), left = lab('YOU PUT IN £30m\nYOU GET £10m', 2.4, .62, '#ffffff', '#c41f30');
      // the till and the takings that fly to the debt
      const till = G(R(.5, .3, .36, '#2a2b36', 0, 0, 0, .03), R(.42, .2, .06, '#4a4d5c', 0, .28, -.08, .02).rx(-.35), sign('TILL', .3, .1, { bg: '#8fffc0', c: '#0e3020', font: 'Mono', glow: 1 }, 0, .4, -.02)).at(-1.45, 1.06, .05); const drawer = B(.44, .09, .3, '#c9ccd4', -1.45, 1.07, .12); s.add(till, drawer);
      const notes = N(14, i => { const m = G(B(.22, .012, .12, '#7ddc95'), B(.07, .016, .07, '#2f7d4a')); s.add(m); return m; });
      // line 2's loads: a big crate of borrowed money on the hook, a small one of their own
      const bigLoad = G(R(2.0, 1.15, .8, RED, 0, 0, 0, .05), sign('BORROWED\nMONEY', 1.8, .95, { bg: RED, c: '#ffffff', font: 'Anton', d: 0, glow: 1 }, 0, .575, .415)); const small = G(R(.95, .42, .6, GOLD, 0, 0, 0, .03), sign('OWN CASH', .85, .3, { bg: GOLD, c: INK, font: 'Anton', d: 0 }, 0, .21, .31)); s.add(bigLoad, small);
      // line 9: the four steps, above the banker and the buyer
      const STEPS = ['1  BUY', '2  BORROW', '3  PAY BACK', '4  SELL'];
      const off = STEPS.map((n, i) => lab(n, 1.55, .36, '#4a4660', '#b8b4c8')), on = STEPS.map((n, i) => lab(n, 1.55, .36, GOLD, INK));
      const rainP = PR.rain(150, 8, 6, 5, { c: '#cfe6ff@.55' }); s.add(rainP);
      // ---- cameras
      s.cam('est', [-5.2, 3.2, 14.4], [.1, 2.5, -1.2], 43);
      s.cam('work', [0, 2.2, 10.2], [0, 1.85, 0], 36);
      s.cam('work7', [.35, 2.35, 10.2], [0, 1.87, 0], 36);
      s.cam('till', [-1.5, 2.4, 9.3], [-.15, 1.75, 0], 35);
      s.cam('bad', [0, 2.2, 10.2], [0, 1.85, 0], 36);
      s.cam('adv', [0, 2.0, 8.4], [0, 1.95, 1.0], 38);
      s.mark('bkA', .75, 1.25, -12); s.mark('buyA', -.75, 1.25, 12);
      const L = s.lk, warm = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb] };

      const T2 = {
        load: [s.wt(2), s.wt(2, 'borrowed')], price: s.wt(3, 'hundred'), own: s.wt(3, 'Thirty'), debt: s.wt(3, 'Seventy'),
        cash: s.wt(4, 'cash'), pays: s.wt(4, 'pays'), y1: s.wt(4, 'year'), y2: s.wt(4, 'year#2'),
        five: s.wt(5, 'Five'), down: s.wt(5, 'down'), sell: s.wt(5, 'sell'), hundred5: s.wt(5, 'hundred'),
        pay: s.wt(6, 'Pay'), keep: s.wt(6, 'keep'),
        put: s.wt(7, 'thirty'), got: s.wt(7, 'ninety'), times: s.wt(7, 'three'), from: s.wt(7, 'from'), fifth: s.wt(7, 'fifth'),
        l8: s.wt(8), other: s.wt(8, 'other'), badly: s.wt(8, 'badly'), shrink: s.wt(8, 'shrink'),
        l9: s.wt(9), bankers: s.wt(9, 'bankers'), every: s.wt(9, 'every'),
      };
      const yearAt = [T2.y1, T2.y2, T2.five + .1, T2.five + .5, T2.five + .9];
      // when each paid block leaves (top one first): two in line 4, two as the five years pass
      const gone = [T2.y1 + .15, T2.y2 + .15, T2.five + .35, T2.down + .1];
      s.sfx.push({ n: 'ding', t: T2.price }, { n: 'coin', t: T2.own }, { n: 'thud', t: T2.debt + .65 }, { n: 'cash', t: T2.cash }, ...gone.map(t => ({ n: 'whoosh', t })), { n: 'stamp', t: T2.sell + .1 }, { n: 'clack', t: T2.hundred5 + .5 }, { n: 'swoop', t: T2.pay + .1 }, { n: 'right', t: T2.keep + .2 }, { n: 'level', t: T2.times }, { n: 'rumble', t: T2.badly }, { n: 'thud', t: T2.shrink }, ...N(4, i => ({ n: 'pop', t: T2.every + i * .22 })));

      return (t, c) => {
        const bad = t >= T2.l8 && t < T2.l9;
        const w = bad ? cl((t - T2.other) / .8) : 0;
        L.key = [lerp(warm.key[0], .55, w), lerp(warm.key[1], .66, w), lerp(warm.key[2], .9, w)]; L.sky = [lerp(warm.sky[0], .3, w), lerp(warm.sky[1], .36, w), lerp(warm.sky[2], .55, w)];
        L.bgt = warm.bgt.map((v, i) => lerp(v, [.08, .1, .2][i], w)); L.bgb = warm.bgb.map((v, i) => lerp(v, [.26, .3, .42][i], w));
        rainP.visible = w > .3; if (w > .3) rainP.run(t); bulbs.forEach((b, i) => b.visible = !(w > .5 && i % 3));
        sold.visible = t >= T2.sell && t < T2.l8;

        // where the hook is this frame: [x, y (top of its load), z]
        let hk = [1.9 + .12 * sin(t * .7), 3.95 + .08 * sin(t * 1.1), -.25], straps = 0;
        // ---- line 2: the loads
        const l2 = t < s.wt(3) - .05;
        bigLoad.visible = small.visible = l2;
        if (l2) { const k = eio((t - T2.load[0]) / Math.max(.4, T2.load[1] - T2.load[0])), x = lerp(1.9, -.35, k), y = lerp(3.0, 2.2, k); bigLoad.position.set(x, y, -.1); bigLoad.rotation.z = .05 * sin(t * 2.1); small.position.set(1.1, 1.06, .1); hk = [x, y + 1.75, -.25]; straps = .85; }

        // ---- the £100m column: 3 gold, 7 red on top
        const showCol = t >= s.wt(3) - .05 && t < T2.pay + 9, cx = 0;
        const slideDebt = eio((t - T2.sell + .1) / .5);       // the debt moves left to make room for the sale
        const gx = lerp(cx, -.62, slideDebt);
        gold.forEach((b, i) => { const q = t - T2.own - i * .13; b.visible = t < T2.l8 && q >= 0 && !(t >= T2.sell - .1 && t < T2.put - .05); const y = Y0 + i * BH + BH / 2 + 1.2 * (1 - eo(q / .3)); b.position.set(t >= T2.put - .05 ? -.62 : cx, y, 0); b.scale.setScalar(1); });
        // debt: all seven come down together on the hook
        const down = eio((t - T2.debt) / .7), lift = 1.55 * (1 - down);
        let n = 7; for (const g of gone) if (t >= g) n--;
        debt.forEach((b, i) => {
          b.visible = false; b.rotation.set(0, 0, 0); if (t < T2.debt - .05 || t >= T2.l8 || t >= T2.put - .05) return;
          const top = 6 - i;                                   // 0 = topmost
          // after the sale the gold is no longer part of the stack, so the last three sit on the counter
          const baseY = lerp(Y0 + 3 * BH, Y0, slideDebt);
          let x = gx, y = baseY + i * BH + BH / 2;
          if (i >= 3) { const out = gone[top], q = out === undefined ? -1 : t - out; if (q >= .6) return; if (q >= 0) { const u = ei(q / .6); x = gx + 2.6 * u; y += 1.7 * eo(q / .35); hk = [x, y + BH / 2 + .05, 0]; } }
          if (t >= T2.pay + .1) { const u = t - T2.pay - .1 - (2 - i) * .12; if (u >= .5) return; if (u >= 0) { const k = ei(u / .5); x -= 2.2 * k; y += 1.2 * k; b.rotation.z = k * 1.5; } }
          b.visible = true; b.position.set(x, y + lift, 0);
        });
        if (t >= T2.debt - .05 && down < 1) { hk = [0, Y0 + 10 * BH + lift + .28, 0]; straps = .34; } else if (t >= T2.debt + .7 && t < T2.debt + 1.2) { const u = eo((t - T2.debt - .7) / .5); hk = [1.9 * u, Y0 + 10 * BH + .28 + .8 * u, -.25 * u]; }

        // the company itself: ten blue blocks, swapped from the bottom up for the two kinds of money
        const whole = t >= T2.price && t < T2.debt + .65;
        // labels for line 3
        const L3 = t >= s.wt(3) - .05 && t < s.wt(4) - .05;
        price.visible = t >= T2.price && L3; price.position.set(0, Y0 + 10 * BH + .42, .1); price.scale.setScalar(Math.max(.01, back((t - T2.price) / .25)));
        if (L3 && t >= T2.debt && down < 1) price.position.y = Y0 + 10 * BH + .42 + lift + .5;
        const own = (t >= T2.own && t < T2.sell - .1); lOwn.visible = own; lOwn.position.set(-1.02, Y0 + 1.5 * BH, .15);
        const owedI = t >= gone[3] ? 3 : t >= gone[2] ? 2 : t >= gone[1] ? 1 : t >= gone[0] ? 0 : -1;
        lDebt.visible = t >= T2.debt + .5 && owedI < 0 && t < T2.sell - .1; lDebt.position.set(1.02, Y0 + 6.5 * BH, .15);
        owed.forEach((m, i) => { const after = i === 3 && t >= T2.sell - .1 && t < T2.pay; m.visible = (i === owedI && t < T2.sell - .1) || after; if (after) m.position.set(-.62, Y0 + 3 * BH + .38, .2); else m.position.set(1.02, Y0 + (3 + n / 2) * BH, .15); });
        const yi = yearAt.reduce((a, v, i) => t >= v ? i : a, -1);
        years.forEach((m, i) => { m.visible = i === yi && t < T2.sell - .1; m.position.set(0, Y0 + 10 * BH + .3, .15); });

        // the takings: from the till up into the debt
        drawer.position.z = .12 + (t >= T2.cash && t < T2.sell ? .14 : 0);
        till.visible = drawer.visible = t >= s.wt(4) - .1 && t < T2.sell - .1;
        notes.forEach((m, i) => { const q = t - T2.pays - i * .24, k = q / .6; m.visible = t < T2.sell && k >= 0 && k < 1 && q < 6; if (!m.visible) return; m.position.set(lerp(-1.45, -.45, k), 1.4 + (Y0 + 3 * BH + n * BH - 1.5) * k + .7 * sin(PI * k), .35); m.rotation.set(.9 + sin(q * 14) * .4, q * 6, 0); });

        // ---- the sale: twelve green blocks, then three of them pay the debt off
        const sx = .62;
        sale.forEach((b, i) => {
          b.visible = false; b.rotation.set(0, 0, 0); if (t < T2.hundred5 - .1 || t >= T2.l8) return;
          let x = sx, y = Y0 + i * BH + BH / 2, k = eo((t - T2.hundred5 + .1 - i * .03) / .45); y += 1.0 * (1 - k);
          if (i >= 9) { const u = t - T2.pay - .1 - (11 - i) * .12; if (u >= .5) return; if (u >= 0) { const q = eio(u / .5); x = lerp(sx, -.62, q); y = lerp(y, Y0 + (11 - i) * BH + BH / 2, q) + .5 * sin(PI * q); } }
          if (t >= T2.put - .05) x = .62;
          b.visible = true; b.position.set(x, y, 0);
        });
        sell.visible = t >= T2.sell && t < T2.pay; sell.position.set(.62, t >= T2.hundred5 - .1 ? Y0 + 12 * BH + .38 : 2.6, .2); sell.scale.setScalar(Math.max(.01, back((t - T2.sell) / .25)));
        pay.visible = t >= T2.pay && t < T2.keep; pay.position.set(-.62, Y0 + 3 * BH + .38, .2);
        keep.visible = t >= T2.keep && t < T2.put; keep.position.set(.62, Y0 + 9 * BH + .38, .2);
        // line 7: in and out side by side
        const L7 = t >= T2.put - .05 && t < T2.from - .05;
        putIn.visible = L7; putIn.position.set(-.62, Y0 + 3 * BH + .36, .2);
        gotBack.visible = t >= T2.got && t < T2.from - .05; gotBack.position.set(.62, Y0 + 9 * BH + .36, .2);
        times.visible = t >= T2.times && t < T2.from - .05; times.position.set(-.62, Y0 + 9 * BH - .1, .25); times.scale.setScalar(Math.max(.01, 1.15 * back((t - T2.times) / .3)));
        const L7b = t >= T2.from - .05 && t < T2.l8;
        grew.visible = L7b; grew.position.set(0, Y0 + 9 * BH + .9, .5);
        fifth.visible = L7b && t >= T2.fifth; fifth.position.set(0, Y0 + 9 * BH + .26, .55); fifth.scale.setScalar(Math.max(.01, back((t - T2.fifth) / .3)));
        if (L7b) { sale.forEach((b, i) => { b.visible = i < 9; }); }

        // ---- line 8: it goes the other way. The company's worth drops off; the debt stays
        worth.forEach((b, i) => {
          const pre = whole && !(i < 3 && t >= T2.own + i * .13 + .2), q = pre ? t - T2.price - i * .03 : t - T2.l8 - i * .03; b.visible = pre || (bad && q >= 0); if (!b.visible) return; b.rotation.set(0, 0, 0);
          let x = pre ? 0 : -.55, y = Y0 + i * BH + BH / 2 + .8 * (1 - eo(q / .3));
          if (i >= 8 && bad) { const u = t - T2.badly - (9 - i) * .25; if (u >= 0) { x -= 1.1 * u; y = y + .9 * u - 4.5 * u * u; b.rotation.z = u * 3.5; if (y < .1) b.visible = false; } }
          b.position.set(x, y, pre ? -.03 : .02);
        });
        if (bad) { const shake = t >= T2.shrink && t < T2.shrink + .4 ? .03 * sin(t * 60) : 0; debt.forEach((b, i) => { b.visible = true; b.position.set(.55 + shake, Y0 + i * BH + BH / 2 + .8 * (1 - eo((t - T2.l8 - i * .05) / .3)), .02); }); }
        say.visible = bad && t >= T2.badly && t < T2.shrink; say.position.set(0, Y0 + 10 * BH + .5, .3);
        wVal.visible = bad && t >= T2.badly + .45; wVal.position.set(-.55, Y0 + 8 * BH + .34, .3);
        wDebt.visible = bad && t >= T2.other + .4; wDebt.position.set(.55, Y0 + 7 * BH + .34 + (t >= T2.badly ? 0 : 0), .3);
        left.visible = bad && t >= T2.shrink; left.position.set(0, Y0 + 10 * BH + .62, .3); left.scale.setScalar(Math.max(.01, back((t - T2.shrink) / .3)));

        // ---- line 9: the steps
        const L9 = t >= T2.l9 - .08;
        STEPS.forEach((_, i) => { const lit = t >= T2.every + i * .22; off[i].visible = L9 && !lit; on[i].visible = L9 && lit; for (const m of [off[i], on[i]]) m.position.set(0, 3.62 - i * .42, .8); });
        for (const p of [s.P.bar]) p.root.visible = !L9;
        till.visible = till.visible && !L9;

        // the crane's hook, cable and straps
        trolley.position.set(hk[0], JY, -.25); hook.position.set(hk[0], hk[1], hk[2]); setRod(cable, [hk[0], JY - .1, -.25], [hk[0], hk[1] + .1, hk[2]]);
        cable.visible = hook.visible = trolley.visible = !(L9 || (t >= T2.pay && t < T2.l9));
        strap.forEach((m, i) => { m.visible = straps > 0; if (straps > 0) setRod(m, [hk[0], hk[1] - .1, hk[2]], [hk[0] + (i ? 1 : -1) * straps, hk[1] - .5 - (l2 ? .1 : 0), hk[2] + .1]); });
      };
    },
    shots: `
1 wide | - | -
2 cam est push long | buy:smile+pointup>up, bar:happy | #whoosh ; #creak@borrowed
3 cam work long | - | #tick
4 cam till long | bar:grin | #cash@cash
.@year cam work long | - | #tick ; #tick@year#2
5 cam work long | - | #tick
.@sell cam work long | - | stamp:SOLD~green~330@sell^.7
6 cam work long | - | #tick
7 cam work7 long | - | #ding@ninety
.@from cam work long | - | #slide ; #pop@fifth
8 cam bad long | - | #thunder:.5@other
9 cam adv push long | buy:at>buyA+smile+look>bk, bk:at>bkA+smile+present | #ding@bankers
`,
  }),
};
