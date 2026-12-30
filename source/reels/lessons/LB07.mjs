// LB07 comparable companies: a high street in daylight. An estate agent's window carries the listings (companies with prices, the multiple,
// three coffee chains, the odd one out, comps beside a DCF). Up the hill, four houses alike; next door, our coffee shop.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, poly, rod, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, abs, PI } = K;

const INK = '#1b1626', CREAM = '#fff6e2', GOLD = '#f2bd45', RED = '#d3342b', GREEN = '#1f8a4c', TEAL = '#14463f', BLUE = '#2b5fb8';
const CAFE = -9, HILL = 9;

export default {
  LB07: lesson('LB07', 'WHAT IS AN\nLBO?', {
    mood: 'warm', music: 'folk*.55', look: { key: [1.2, 1.08, .92], sky: [.62, .66, .78], bloom: .25, exp: 1.06 },
    end: { mode: 'prob', who: 'ag,ow', arm: ['present', 'think'] }, stk: { qs: [['Similar firms: 8× EBITDA. Yours makes £200k. Value?', ['£200k', '£800k', '£1.6m', '£16m'], 2]] },
    cast: { ag: ['s4 h:bob/ginger t:suit/forest/cream l:char g:round lan:gold', -1.75, 1.0, 25, { to: 'cam' }], ow: ['s2 h:curly/black t:sweater/orange l:navy', 1.75, 1.0, -25, { to: 'cam' }] },
    set(s) {
      const at = (n, w) => s.wt(n, w);
      // ---- the street: sky, pavement, kerb, road
      s.add(B(60, 20, .1, '#a9d4ee!', 0, -1, -7), ...N(14, i => { const r = rng('cl' + i), x = -18 + i * 2.8 + r(), y = 5.4 + r() * 2; return G(...N(4, j => S(.32 + r() * .2, '#ffffff!', j * .36, (j % 2) * .12, 0, 2))).at(x, y, -6.6); }));
      s.add(B(40, .1, 5.2, '#cfc6b8', 0, -.1, .4), ...N(40, i => B(.02, .006, 5.2, '#a89f92', -19 + i, 0, .4)), B(40, .14, .2, '#8d877e', 0, -.1, 3.05), B(40, .02, 4, '#4a4a55', 0, -.16, 5.2));

      // ---- the estate agent: painted front, brick floor above, the big window
      s.add(B(4.6, 4.75, .3, TEAL, 0, 0, -.75), B(4.8, 1.9, .34, '#b5603f', 0, 4.75, -.8), ...N(7, i => B(4.8, .025, .02, '#8f4a30', 0, 4.95 + i * .25, -.62)), B(4.8, .14, .5, CREAM, 0, 4.68, -.66));
      s.add(sign('HARTLEY ESTATES', 3.5, .42, { bg: TEAL, c: '#ffdf8a', font: 'Serif', pad: .06 }, 0, 4.33, -.56));
      s.add(...[-1.2, 1.2].map(x => G(B(.9, .9, .06, CREAM, 0, 0, 0), B(.78, .78, .07, '#6d8fa8', 0, .06, 0), B(.05, .78, .08, CREAM, 0, .06, 0)).at(x, 5.35, -.62)));
      s.add(B(3.62, 2.82, .08, CREAM, 0, 1.36, -.58), B(3.7, .12, .3, CREAM, 0, 1.28, -.5), B(3.6, 1.1, .1, '#0f342f', 0, .1, -.56), ...[-1.15, 0, 1.15].map(x => B(.95, .75, .04, TEAL, x, .28, -.5)));
      for (const x of [-2.15, 2.15]) s.add(R(.3, 4.7, .3, '#0f342f', x, 0, -.55, .03), S(.13, '#d9a92f', x, 4.45, -.4, 2), PR.plant(x * 1.2, -.1));

      // ---- what hangs in the window
      const win = (g, W, H, t) => {
        g.save(); g.scale(W / 1000, W / 1000);
        const tx = (str, x, y, size, c = INK, font = 'InterX', maxW = 940) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
        const box = (x, y, w, h, c, r = 16) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
        // a card that pops in at time w, centred at x,y
        const card = (w, x, y, f) => { if (t < w) return; const q = back(cl((t - w) / .22)); g.save(); g.translate(x, y); g.scale(q, q); f(); g.restore(); };
        const listing = (w, h, edge = '#c9b98f') => { box(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14, edge, 22); box(-w / 2, -h / 2, w, h, CREAM, 16); };
        const q = g.createLinearGradient(0, 0, 1000, 760); q.addColorStop(0, '#24394a'); q.addColorStop(1, '#152530'); g.fillStyle = q; g.fillRect(0, 0, 1000, 760);
        g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; for (const x of [180, 500, 820]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 760); g.stroke(); }
        const cup = (x, y, c) => { box(x - 34, y - 26, 68, 60, c, 14); g.strokeStyle = c; g.lineWidth = 10; g.beginPath(); g.arc(x + 40, y, 17, -PI / 2, PI / 2); g.stroke(); box(x - 46, y + 38, 92, 10, c, 5); };
        const CHAINS = [['BEAN & CO', '£20m', '£2m', '10×', '#8a5a34'], ['DAILY GRIND', '£29m', '£2.9m', '10×', BLUE], ['CUP CORNER', '£51m', '£5m', '10.2×', GREEN]];
        if (t < at(4, 'For')) {
          // 2: similar ones already have a price
          tx('SIMILAR COMPANIES', 500, 70, 80, '#fff', 'Anton');
          CHAINS.forEach(([nm, ev, , , c], i) => card(at(2, 'similar') + i * .2, 180 + i * 320, 270, () => { listing(280, 250); cup(0, -55, c); tx(nm, 0, 30, 40, INK, 'Anton', 260); if (t >= at(2, 'price') + i * .1) { box(-120, 62, 240, 62, GOLD); tx(ev, 0, 95, 48); } }));
          card(at(2, 'value'), 500, 580, () => { listing(460, 250, GOLD); tx('YOUR COMPANY', 0, -65, 52, INK, 'Anton'); tx(t >= at(2, 'price') + .5 ? 'PRICE = ?' : '?', 0, 40, 84, RED); });
        } else if (t < at(5, 'Say')) {
          // 4: the multiple
          tx('THE MULTIPLE', 500, 70, 84, GOLD, 'Anton');
          if (t < at(4, 'common')) card(at(4, 'compare'), 500, 385, () => { listing(860, 260, GOLD); tx('A MULTIPLE', 0, -52, 80, INK, 'Anton', 800); tx('price ÷ yearly profit', 0, 55, 58, INK, 'InterB', 800); });
          card(at(4, 'enterprise'), 500, 240, () => { listing(880, 200); tx('ENTERPRISE VALUE', 0, -38, 76, BLUE, 'Anton', 840); tx('price of the whole business', 0, 50, 46, INK, 'InterB', 840); });
          if (t >= at(4, 'divided')) { box(140, 385, 720, 16, '#fff', 8); tx('÷', 70, 393, 110, '#fff'); tx('÷', 930, 393, 110, '#fff'); }
          card(at(4, 'EBITDA'), 500, 565, () => { listing(880, 260); tx('EBITDA', 0, -68, 84, GREEN, 'Anton'); tx('yearly profit before interest, tax,', 0, 20, 44, INK, 'InterB', 840); tx('depreciation and amortisation', 0, 78, 44, INK, 'InterB', 840); });
        } else if (t < at(7, 'Its')) {
          // 5: three chains, each about ten times
          tx('THREE COFFEE CHAINS', 500, 62, 76, '#fff', 'Anton'); tx('made-up example', 500, 126, 34, '#b9cbd6', 'InterB');
          CHAINS.forEach(([nm, ev, e, m, c], i) => card(at(5, 'three') + i * .2, 500, 240 + i * 168, () => { listing(920, 148); cup(-385, -5, c); tx(nm, -185, -36, 46, INK, 'Anton', 290); tx(ev + ' ÷ ' + e, -185, 32, 42, '#4a4560', 'Mono', 300); if (t >= at(5, 'ten') + i * .15) { box(150, -62, 280, 124, GOLD); tx(m, 290, 3, 80, INK, 'InterX', 260); } }));
        } else if (t < at(8, 'The')) {
          // 7: fast, and it is today's price
          tx('WHY BANKERS USE IT', 500, 70, 72, GOLD, 'Anton');
          card(at(7, 'fast'), 500, 255, () => { listing(860, 230); tx('FAST', -250, 0, 96, GREEN, 'Anton', 300); tx('one sum:', 170, -45, 46, '#4a4560', 'InterB', 440); tx('£150k × 10', 170, 35, 66, INK, 'Mono', 440); });
          card(at(7, 'market'), 500, 550, () => { listing(860, 270, GOLD); tx('WHAT THE MARKET PAYS', 0, -72, 56, INK, 'Anton', 820); if (t >= at(7, 'right')) { box(-250, -10, 500, 120, RED); tx('TODAY', 0, 52, 90, '#fff', 'Anton'); } });
        } else if (t < at(9, 'Bankers')) {
          // 8: the odd one out
          tx('PICK THE RIGHT ONES', 500, 62, 76, '#fff', 'Anton');
          const out = t >= at(8, 'isnt'), app = at(8, 'app');
          CHAINS.forEach(([nm, , , m, c], i) => card(at(8, 'skill') + i * .12, 180 + i * 320, 250, () => { listing(280, 230, t >= app && i === 1 ? GOLD : '#c9b98f'); cup(0, -48, c); tx(nm, 0, 32, 38, INK, 'Anton', 260); tx(m, 0, 82, 48); if (i === 1 && t >= app) { box(30, -152, 160, 68, BLUE); tx('+ APP', 110, -117, 38, '#fff'); } }));
          const gone = eio(cl((t - at(8, 'even')) / .5));
          if (gone < 1) card(at(8, 'coffee'), 500 + gone * 800, 490, () => { listing(520, 190, BLUE); tx('A TECH COMPANY', 0, -42, 54, BLUE, 'Anton', 480); tx('30× EBITDA', 0, 40, 56, INK, 'InterX'); if (out) { g.strokeStyle = RED; g.lineWidth = 22; g.beginPath(); g.moveTo(-230, -80); g.lineTo(230, 80); g.moveTo(230, -80); g.lineTo(-230, 80); g.stroke(); } });
          if (t >= at(8, 'tech') && gone < 1) { box(60, 605, 880, 90, RED); tx('with it: about 15× → £2.25m. Wrong!', 500, 652, 46, '#fff', 'InterX', 840); }
          if (gone >= 1) card(at(8, 'even') + .5, 500, 560, () => { box(-420, -80, 840, 160, GREEN); tx('an app is still a coffee chain', 0, -26, 44, '#fff', 'InterB', 800); tx('about 10×  →  £1.5m', 0, 34, 54, '#fff', 'InterX', 800); });
        } else {
          // 9: comps and a DCF side by side
          tx('TWO WAYS, SIDE BY SIDE', 500, 62, 72, GOLD, 'Anton'); tx('our coffee shop · made-up ranges', 500, 126, 34, '#b9cbd6', 'InterB');
          const X = v => 90 + (v - 1.25) / .5 * 820;
          if (t >= at(9, 'agree')) { g.fillStyle = 'rgba(242,189,69,.38)'; g.fillRect(X(1.4), 165, X(1.6) - X(1.4), 440); }
          [['COMPS', 1.4, 1.65, BLUE, at(9, 'comps')], ['DCF', 1.35, 1.6, GREEN, at(9, 'DCF')]].forEach(([nm, a, b, c, w], i) => { if (t < w) return; const y = 260 + i * 220, k = eo((t - w) / .5); tx(nm, 500, y - 58, 66, '#fff', 'Anton'); box(X(a), y, Math.max(30, (X(b) - X(a)) * k), 100, c, 20); tx('£' + a.toFixed(2) + 'm', X(a) + 85, y + 52, 40, '#fff', 'InterX', 160); tx('£' + b.toFixed(2) + 'm', X(b) - 85, y + 52, 40, '#fff', 'InterX', 160); });
          card(at(9, 'agree'), 500, 645, () => { box(-430, -55, 860, 110, GOLD); tx('THEY AGREE: £1.4m to £1.6m', 0, 3, 54, INK, 'InterX', 820); });
        }
        // the glass
        g.fillStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(60, 0); g.lineTo(250, 0); g.lineTo(0, 430); g.lineTo(0, 110); g.fill();
        g.restore();
      };
      // only redrawn while the camera can see it
      const seen = t => t < at(3, 'Its') - .2 || (t >= at(4, 'For') - .2 && t < at(6, 'Our') + .2) || t >= at(7, 'Its') - .2;
      s.add(texq(3.46, 2.63, win, 0, 2.775, -.53, 0, { key: t => seen(t) ? Math.round(t * 30) : -1, glow: 1, res: 330 }));

      // ---- up the hill: four houses alike, three sold, then yours
      s.add(B(6.0, .6, 1.4, '#7fae5a', HILL, 0, -.9));
      const houses = N(4, i => {
        const x = HILL - 1.62 + 1.08 * i, y = .6 + .6 * i, z = -.3 - .12 * i;
        s.add(B(1.08, y, 1.0, i % 2 ? '#8cbc66' : '#7fae5a', x, 0, z - .1), B(1.08, .07, 1.04, '#cfc6b8', x, y - .05, z - .09));
        const h = G(B(.98, 1.22, .8, '#e9c9a0', 0, 0, 0), poly([[-.56, 0], [.56, 0], [0, .52]], .86, '#8e3f32', 0, 1.22, 0), B(.12, .36, .12, '#8e3f32', .28, 1.4, 0), B(.26, .5, .03, ['#2f5bbf', '#d3342b', '#1f8a4c', '#f2bd45'][i], -.22, 0, .41), B(.28, .28, .03, '#bfe0f0', .22, .16, .41), ...[-.22, .22].map(q => B(.28, .28, .03, '#bfe0f0', q, .76, .41))).at(x, y, z); s.add(h);
        const tag = (bg, c, top, price) => { const m = G(sign(top, .92, .24, { bg, c, font: 'Anton' }, 0, .2, 0), sign(price, .92, .3, { bg: CREAM, c: INK, font: 'InterX' }, 0, -.07, 0)); m.position.set(x, y + .72, z + .48); s.add(m); return m; };
        return { x, y, z, tag };
      });
      const sold = [['£300k'], ['£310k'], ['£295k']].map(([p], i) => houses[i].tag(RED, '#fff', 'SOLD', p));
      const mine = houses[3].tag(BLUE, '#fff', 'YOURS', '?'), mine2 = houses[3].tag(BLUE, '#fff', 'YOURS', '≈ £300k'); mine2.position.z += .02;
      s.add(sign('THE SAME STREET', 2.9, .4, { bg: INK, c: '#fff', font: 'Anton' }, HILL - .5, 4.45, -.2));
      const glow = G(B(1.1, .05, .06, GOLD + '!', 0, 1.0, 0), B(1.1, .05, .06, GOLD + '!', 0, 0, 0), B(.05, 1.0, .06, GOLD + '!', -.55, 0, 0), B(.05, 1.0, .06, GOLD + '!', .55, 0, 0)); s.add(glow);

      // ---- next door but two: our coffee shop, the sum on the board over the door
      s.add(B(4.6, 5.2, .3, '#7a3f2c', CAFE, 0, -.75), B(4.8, .16, .5, CREAM, CAFE, 4.9, -.66), B(3.0, 1.15, .06, '#f6c97a!', CAFE, .35, -.57), ...[-1.5, -.5, .5, 1.5].map(x => B(.06, 1.2, .1, CREAM, CAFE + x, .33, -.53)));
      s.add(...N(9, i => B(.46, .1, .7, i % 2 ? CREAM : RED, CAFE - 1.84 + i * .46, 1.66, -.3).rx(.3)));
      s.add(sign('OUR COFFEE SHOP', 3.4, .4, { bg: CREAM, c: '#7a3f2c', font: 'Serif' }, CAFE, 4.45, -.55));
      const sum = (g, W, H, t) => {
        g.save(); g.scale(W / 1000, W / 1000); g.fillStyle = '#23262b'; g.fillRect(0, 0, 1000, 700); g.strokeStyle = '#a9774a'; g.lineWidth = 34; g.strokeRect(0, 0, 1000, 700);
        const tx = (str, y, size, c = '#fff', font = 'Marker', maxW = 900) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, 500, y); };
        if (t >= at(6, 'makes') - .1) { tx('EBITDA, one year', 90, 62, '#bfe0f0'); tx('£150,000', 200, 130, '#fff'); }
        if (t >= at(6, 'Ten')) tx('× 10', 345, 130, '#ffd66b');
        if (t >= at(6, 'that')) { g.fillStyle = '#fff'; g.fillRect(200, 430, 600, 8); }
        if (t >= at(6, 'one')) { tx('= £1,500,000', 540, 130, '#6dffab'); tx('about £1.5 million', 645, 50, '#ffffff'); }
        g.restore();
      };
      s.add(texq(3.2, 2.24, sum, CAFE, 3.05, -.55, 0, { key: t => t > at(6, 'Our') - .3 && t < at(7, 'Its') + .3 ? Math.round(t * 30) : -1, res: 330 }));
      s.add(PR.table(.7, .7, .75, '#8a5a34', { x: CAFE + 1.35, z: .7 }), PR.mug(CAFE + 1.25, .76, .75, { c: CREAM, steam: 1 }), PR.mug(CAFE + 1.5, .76, .6, { c: '#c8303a' }));

      // ---- cameras
      s.cam('street', [2.0, 2.8, 12.6], [0, 2.45, -.5], 38); s.cam('win', [0, 2.5, 9.7], [0, 2.4, -.55], 34); s.cam('winL', [-1.8, 2.6, 9.7], [0, 2.4, -.55], 34);
      s.cam('hill', [HILL + .6, 3.0, 13.0], [HILL, 2.15, -.4], 34); s.cam('cafe', [CAFE - .5, 2.7, 10.8], [CAFE, 2.4, -.55], 34);
      s.mark('ow6', CAFE - 1.45, .7, 25);

      return (t, c) => {
        const pop = (m, w) => { const u = t - w; m.visible = u >= 0; if (m.visible) m.scale.setScalar(Math.max(.01, back(cl(u / .25)))); };
        sold.forEach((m, i) => pop(m, Math.min(at(3, 'three') + i * .25, at(3, 'sold'))));
        // the two of them are only in the street and coffee shop shots
        const street = t < at(2, 'by') - .05, shop = t >= at(6, 'Our') - .07 && t < at(7, 'Its') - .07;
        s.P.ag.root.visible = street; s.P.ow.root.visible = street || shop;
        const done = t >= at(3, 'close'); pop(mine, at(3, 'yours')); mine.visible = mine.visible && !done; pop(mine2, at(3, 'close'));
        // one outline: it visits the three sales, then moves up to yours
        const k = t >= at(3, 'yours') ? 3 : t >= at(3, 'sold') ? 2 : t >= at(3, 'sold') - .3 ? 1 : 0; const H = houses[k];
        glow.visible = t >= at(3, 'three'); glow.position.set(H.x, H.y + .22, H.z + .52);
      };
    },
    shots: `
1 cam street static | - |
2 cam street push | ag:smile+present, ow:think | #bell
.@by cam win long | - | #pop@similar ; #cash@price
3 cam hill long | - | #knock@estate ; #stamp@three ; #stamp@sold ; #pop@yours ; #ding@close
4 cam win long | - | #pop@enterprise ; #swish@divided ; #pop@EBITDA
5 cam win long | - | #paper@three ; #ding@ten
6 cam cafe long | ow:at>ow6+smile+present | #chalk@makes ; #chalk@Ten ; #cash@million
7 cam winL long | - | #whoosh@fast ; #tick@market ; #stamp@right
8 cam win long | - | #paper@skill ; #wrong@isnt ; #swish@even ; #ding@app
9 cam win long | - | #slideup@comps ; #slideup@DCF ; #ding@agree
`,
  }),
};
