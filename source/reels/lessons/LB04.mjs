// LB04 enterprise value: buying a whole shop. The shop front, then over the counter: a slate on the back wall keeps the working,
// a toy house on the counter for the house example, then the till (the shares), the loan book (the debt) and the till drawer (the cash).
import { K } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, wedge, sign, rng, cl, eio, eo, back, sin, PI, N } = K;

const OUT = '#1b1626', GOLD = '#ffd66b', GRN = '#8dffb0', RED = '#ff9a8a', CRM = '#fff6e2', SLATE = '#15352c';
const pop = (m, k) => { m.visible = k >= 0; if (m.visible) m.scale.setScalar(Math.max(.01, back(cl(k / .25)))); };

export default {
  LB04: lesson('LB04', 'WHY IS £100 TODAY\nWORTH MORE?', {
    mood: 'warm', music: 'funk*.6', look: { key: [1.2, 1.05, .9], exp: 1.08 },
    end: { mode: 'puzzle', who: 'buyer,owner', arm: ['present', 'cheer'] }, stk: { q: 'Shares £400m, debt £100m, cash £50m. Enterprise value?', a: ['£450m', '£550m', '£350m', '£400m'], ok: 0 },
    cast: { buyer: ['s2 h:side/black t:suit/char/white/red l:char wr', 2.0, .75, -20, { to: 'cam' }], owner: ['s5 h:curly/grey t:sweater/forest l:brown g', -.84, -1.15, 12, { to: 'buyer', y: .04 }] },
    set(s) {
      const at = (n, w) => t => t - s.wt(n, w);
      // ---- inside the shop: boards on the floor, shelves of jars and tins, the back wall
      s.add(...N(14, i => B(.48, .1, 9, i % 2 ? '#a8774c' : '#96683f', -3.4 + i * .5, -.1, 1.5)));
      s.add(B(8, 4.6, .12, '#e7c79a', 0, 0, -2.05), B(8, 1.0, .14, '#8a3f34', 0, 0, -2.04));
      for (const sx of [-1, 1]) for (let j = 0; j < 4; j++) { const y = .9 + j * .55; s.add(B(.9, .05, .3, '#6b4128', sx * 1.65, y, -1.86)); const r = rng('j' + sx + j); for (let i = 0; i < 4; i++) { const x = sx * 1.65 - .32 + i * .21, c = ['#c8303a', '#2f8f7a', '#e0a23a', '#4a6ac0', '#f1e3c8'][Math.floor(r() * 5)]; s.add(C(.07, .07, .2 + r() * .12, c, x, y + .05, -1.86, 10), C(.075, .075, .03, '#d9c08a', x, y + .27 + .02, -1.86, 10)); } }
      s.add(...[-1.1, 1.1].map(x => G(C(.01, .01, 1.0, OUT, x, 3.4, -.9, 4), C(.07, .24, .18, '#2f6b52', x, 3.25, -.9, 14), S(.07, '#fff2c0!', x, 3.24, -.9, 1))));
      // ---- the counter
      s.add(R(2.75, .92, .7, '#7a4a2a', 0, 0, -.5, .03), R(2.9, .08, .84, '#d9a86a', 0, .92, -.5, .02), ...N(6, i => B(.34, .66, .02, '#8f5a34', -1.1 + i * .44, .12, -.14)));
      // ---- the slate on the back wall with its gold frame
      s.add(B(2.2, 1.16, .06, '#c79a45', 0, 1.9, -1.97), B(2.08, 1.04, .08, SLATE, 0, 1.96, -1.95));
      const row = (text, y, c, o = {}) => { const m = sign(text, o.w || 1.98, o.h || .23, { bg: SLATE, c, font: 'InterX', d: 0, pad: .06, glow: 1 }, 0, y, -1.89); s.add(m); return m; };
      const idle = row('THE CORNER SHOP', 2.48, GOLD, { h: .34 });
      // the house's working
      const h1 = row('HOUSE  £500,000', 2.84, CRM), h2 = row('MORTGAGE  £300,000', 2.59, RED), h3 = row('OWNER’S SHARE  £200,000', 2.34, GRN), h3b = row('≈ EQUITY VALUE', 2.34, GRN), h4 = row('THE WHOLE HOUSE: £200k + £300k', 2.09, GOLD);
      // the company's working
      const c1 = row('SHARES (EQUITY VALUE)  £800m', 2.84, GRN), c2 = row('+ DEBT  £300m', 2.59, RED), c3 = row('− CASH  £100m', 2.34, '#9fd4ff'), c4 = row('ENTERPRISE VALUE = £1bn', 2.08, GOLD, { h: .27 });
      // ---- the toy house, its mortgage weight and the split of its price
      const house = G(R(.42, .28, .3, '#f4ead2', 0, 0, 0, .01), G(wedge(.48, .18, .19, '#c0503c', 0, 0, .095), wedge(.48, .18, .19, '#c0503c', 0, 0, -.095).ry(PI)).at(0, .28, 0), B(.08, .15, .01, '#3a5a8a', 0, 0, .152), ...[-.13, .13].map(x => B(.08, .08, .01, '#8fd0ff', x, .12, .152))).at(.06, 1.0, -.42).sc(1.25, 1.25, 1.25); s.add(house);
      const tag = sign('£500k', .3, .11, { bg: CRM, font: 'InterX', glow: 1 }, 0.06, 1.08, -.18); s.add(tag);
      const weight = G(R(.42, .2, .24, '#4a4e5c', 0, 0, 0, .04), T(.07, .022, '#4a4e5c', 0, .22, 0, 14), sign('MORTGAGE', .38, .1, { bg: '#4a4e5c', c: '#ffffff', font: 'InterX', d: 0, glow: 1 }, 0, .1, .125)); s.add(weight);
      const block = (h, c, txt) => G(R(.46, h, .24, c, 0, 0, 0, .012), sign(txt, .43, Math.min(.2, h - .03), { bg: c, c: OUT, font: 'InterX', d: 0, glow: 1 }, 0, h / 2, .123));
      const red = block(.33, '#ff9a8a', 'OWED\n£300k'), green = block(.22, '#8dffb0', 'YOURS £200k'); s.add(red, green);
      // ---- the till (its drawer opens towards us), the loan book, the cash
      const till = G(R(.62, .17, .42, '#b0352f', 0, 0, 0, .03), R(.5, .14, .26, '#c8453a', 0, .17, -.05, .03), ...N(12, i => B(.06, .03, .045, CRM, -.15 + (i % 4) * .1, .31, -.11 + Math.floor(i / 4) * .06)), B(.05, .16, .05, '#8a2a24', 0, .31, -.16)).at(-.64, 1.0, -.45); s.add(till);
      const disp0 = sign('OPEN', .46, .17, { bg: '#08130c', c: '#8dffb0', font: 'Mono', glow: 1 }, -.62, 1.42, -.52), disp = sign('£800m', .52, .19, { bg: '#08130c', c: '#8dffb0', font: 'Mono', glow: 1 }, -.62, 1.43, -.52); s.add(disp0, disp);
      const drawer = G(B(.54, .05, .34, '#5a1a18'), B(.54, .09, .03, '#b0352f', 0, 0, .17), S(.02, GOLD, 0, .045, .2, 0)).at(-.64, 1.0, -.35); s.add(drawer);
      const notes = N(6, i => { const m = G(B(.2, .014, .12, i % 2 ? '#4aa86a' : '#6fd08c'), D(.035, CRM, 0, .016, 0, 12).rx(-PI / 2)); s.add(m); return m; });
      const cashTag = sign('CASH £100m', .48, .12, { bg: '#dff0ff', font: 'InterX', glow: 1 }, 0, 0, 0); s.add(cashTag);
      const loan = G(R(.5, .38, .14, '#7a1f2e', 0, 0, 0, .025), B(.46, .02, .1, CRM, .02, .38, 0), sign('LOAN\n£300m', .42, .26, { bg: GOLD, font: 'InterX', d: 0, glow: 1 }, 0, .2, .075)); s.add(loan);
      // the receipt coming out of the till
      const slip = G(B(.56, .62, .01, '#ffffff'), sign('£800m\n+ £300m\n− £100m\n━━━━\n£1bn', .52, .58, { bg: '#ffffff', font: 'Mono', d: 0, glow: 1, pad: .05 }, 0, .31, .008)).at(.02, 1.13, -.28); s.add(slip);
      // the shareholders' bag
      const bag = G(S(.17, '#c79a55', 0, .15, 0, 2).sc(1, .95, .8), C(.05, .09, .1, '#c79a55', 0, .28, 0, 10), T(.055, .018, '#7a1f2e', 0, .3, 0, 12).rx(PI / 2), sign('£800m', .27, .11, { bg: CRM, font: 'InterX', d: 0, glow: 1 }, 0, .14, .15)).at(-.55, 1.0, -.3); s.add(bag);
      // ---- the shop front, out on the street (x = 20)
      const F = 20;
      s.add(B(14, .1, 9, '#8d8a92', F, -.1, 2), B(3.0, 4.2, .2, '#a5583f', F, 0, -.2), ...N(12, i => B(3.0, .025, .02, '#c0765a', F, .2 + i * .34, -.09)));
      s.add(B(1.7, 1.35, .04, '#ffe9b0!', F - .48, .55, -.06), B(1.82, .09, .14, '#2f5b4a', F - .48, .46, -.02), ...[-1.36, -.48, .4].map(x => B(.06, 1.35, .06, '#2f5b4a', F + x, .55, -.02)), B(1.82, .08, .08, '#2f5b4a', F - .48, 1.88, -.02));
      s.add(...N(8, i => { const x = F - 1.24 + i * .22, c = ['#c8303a', '#2f8f7a', '#e0a23a', '#4a6ac0'][i % 4]; return G(C(.075, .075, .24 + (i % 3) * .09, c, x, .58, .02, 10), S(.07, '#d9a86a', x, 1.28, .02, 1)); }), B(1.7, .04, .12, '#6b4128', F - .48, 1.18, 0));
      s.add(B(.72, 1.9, .06, '#2f5b4a', F + .92, 0, -.07), B(.5, .8, .02, '#ffe9b0!', F + .92, .95, -.03), S(.035, GOLD, F + .68, .9, 0, 0));
      s.add(...N(10, i => B(.29, .06, .62, i % 2 ? CRM : '#2f8f5a', F - 1.305 + i * .29, 2.02, .18).rx(.42)));
      s.add(sign('THE CORNER SHOP', 2.6, .42, { bg: '#1f3d33', c: GOLD, font: 'Serif', glow: 1 }, F, 2.72, -.04));
      const forsale = sign('BUY THE\nWHOLE SHOP', 1.0, .5, { bg: '#ffffff', c: '#b0252f', font: 'InterX', glow: 1 }, F - .48, 1.55, .12); s.add(forsale);
      const price = sign('PRICE OF THE\nWHOLE BUSINESS\n£1bn', 1.9, .95, { bg: GOLD, font: 'InterX', glow: 1, b: .04 }, F, 3.55, .1); s.add(price);
      const hoop = G(B(2.6, .09, .05, GOLD + '!', 0, 2.95, 0), B(2.6, .09, .05, GOLD + '!', 0, .02, 0), ...[-1.26, 1.26].map(x => B(.09, 3.0, .05, GOLD + '!', x, 0, 0))).at(F, 0, .5); s.add(hoop);

      s.cam('front', [F, 2.1, 8.0], [F, 1.75, 0], 38);
      s.cam('shop', [0, 2.0, 6.15], [0, 1.36, -.9], 34);
      s.cam('near', [.12, 2.1, 5.6], [0, 1.4, -.9], 34);
      s.mark('buy', .86, -1.15, -12, .15); s.mark('door', F + 1.0, .65, -15);
      return (t, c) => {
        const inHouse = t >= s.wt(3, 'Start') && t < s.wt(5, 'Companies'), co = t >= s.wt(5, 'Companies');
        idle.visible = !inHouse && !co;
        forsale.visible = t >= s.wt(2, 'whole'); if (forsale.visible) forsale.scale.setScalar(Math.max(.01, back(cl(at(2, 'whole')(t) / .25))));
        hoop.visible = t >= s.wt(2, 'whole') && t < s.wt(3) || at(9, 'price')(t) >= 0;
        pop(price, at(9, 'price')(t));
        // the house
        house.visible = tag.visible = inHouse;
        [[h1, at(3, 'five')], [h2, at(3, 'mortgage')], [h4, at(4, 'pay')]].forEach(([m, f]) => pop(m, inHouse ? f(t) : -1));
        pop(h3, inHouse && at(4, 'equity')(t) < 0 ? at(4, 'two')(t) : -1); pop(h3b, inHouse && at(4, 'pay')(t) < .0 ? at(4, 'equity')(t) : -1);
        if (inHouse && at(4, 'pay')(t) >= 0) pop(h3, 1);
        const m = at(3, 'mortgage')(t), split = at(4, 'owners')(t);
        weight.visible = inHouse && m >= -.3 && split < 0; weight.position.set(.06, 1.58 + 1.2 * (1 - cl((m + .3) / .3) ** 2), -.42);
        const up = eio(cl((split) / .4)); red.visible = green.visible = inHouse && split >= 0; red.position.set(.55, 1.0, -.4); green.position.set(.55, 1.34 + .25 * (1 - up), -.4);
        if (at(4, 'pay')(t) >= 0) green.position.y = 1.34 + .03 * Math.abs(sin(at(4, 'pay')(t) * 6)) * cl(1.5 - at(4, 'pay')(t));
        // the company
        pop(c1, co ? at(5, 'eight')(t) : -1); pop(c2, co ? at(6, 'three')(t) : -1); pop(c3, co ? at(7, 'hundred')(t) : -1); pop(c4, co ? at(8, 'billion')(t) : -1);
        disp0.visible = !co || at(5, 'eight')(t) < 0; pop(disp, co ? at(5, 'eight')(t) : -1);
        const lk = at(6, 'three')(t), take = eio(cl(at(6, 'on')(t) / .6));
        loan.visible = co && lk >= 0; loan.position.set(.05 + .45 * take, 1.0 + 1.4 * (1 - cl(lk / .3)) ** 2, -.42);
        const open = eo(at(7, 'cash')(t) / .35); drawer.position.z = -.35 + .34 * open;
        const get = at(7, 'gets')(t);
        notes.forEach((n, i) => { const g = eio(cl((get - i * .08) / .5)); n.visible = open > .1 && at(8, 'So')(t) < 0; n.position.set(-.64 + (i % 2) * .03 + 1.25 * g, 1.08 + i * .022 + .5 * sin(PI * g), -.35 + .34 * open - .03); n.scale.setScalar(1.25); n.rotation.y = (i % 3 - 1) * .08; });
        cashTag.visible = co && at(7, 'cash')(t) >= 0 && at(8, 'So')(t) < 0; const gg = eio(cl((get - .2) / .5)); cashTag.position.set(-.6 + 1.15 * gg, 1.25, .0);
        // the sum: the receipt feeds up out of the counter
        const sl = eo(at(8, 'eight')(t) / 1.4); slip.visible = co && at(8, 'eight')(t) >= 0 && at(9, 'Equity')(t) < 0; slip.scale.set(1, Math.max(.02, sl), 1);
        if (slip.visible) loan.position.x = .5;
        bag.visible = co && at(9, 'Equity')(t) >= 0; if (bag.visible) bag.position.set(-.3, 1.0 + .3 * eo(at(9, 'shareholders')(t) / .4), -.3);
      };
    },
    shots: `
1 cam front long | -
2 cam front long | buyer:at>door+smile+present | #bell
3 cam shop long | buyer:at>buy+smile+rest, owner:smile+present | #whoosh ; #pop@five ; #thud@mortgage
4 cam near long | owner:worry+rest, buyer:think+chin | #slideup@owners ; #ding@equity ; #cash@pay
5 cam shop long | owner:proud+present, buyer:focus+rest | #whoosh ; #cash@eight
6 cam near long | buyer:sweat+rest, owner:smile | #thud@debt ; #paper@on
7 cam shop long | buyer:wow+happy, owner:flat+rest | #slide@cash ; #coin@gets
8 cam near long | buyer:focus+count, owner:smile | #type@eight ; #ding@billion
9 cam shop long | owner:happy+cheer, buyer:smile+rest | #cash@shareholders
.@Enterprise cam front long | buyer:at>door+proud+present | #whoosh ; #fanfare:.5@business
`,
  }),
};
