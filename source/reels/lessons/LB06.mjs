// LB06 DCF: an orchard. A harvest further off is a crate further away. First a path of crates coming back to today's cart; then the cider press
// that pays three crates on three terraces; then the long field (a company); then the rate gauge the farmer and the banker argue over.
import { K } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, sign, rng, cl, eio, eo, back, sin, cos, PI, N } = K;

const OUT = '#1b1626', CRM = '#fff6e2', GOLD = '#ffd66b', WOOD = '#a8713c', DK = '#3a2416';
const pop = (m, k, sc = 1) => { m.visible = k >= 0; if (m.visible) m.scale.setScalar(Math.max(.01, sc * back(cl(k / .25)))); };
const tree = (x, z, sc = 1, seed = 1) => { const r = rng('t' + seed + x + z); return G(C(.09, .13, .8, '#6b4a30', 0, 0, 0, 8), S(.55, '#4f8f3f', 0, 1.25, 0, 1), S(.4, '#62a648', .33, 1.05, .1, 1), S(.4, '#437d38', -.33, 1.1, -.05, 1),
  ...N(11, () => { const a = r() * 6.3, e = r() * 1.3 - .3; return S(.065, '#e0393c', cos(a) * cos(e) * .58, 1.2 + sin(e) * .55, sin(a) * cos(e) * .58 + .06, 1); })).at(x, 0, z).sc(sc, sc, sc); };
// a crate of apples with the cash written on the front; its base is at y = 0
const crate = (sum, when) => { const r = rng('c' + sum + when); return G(B(.6, .34, .42, WOOD), ...[.02, .29].map(y => B(.63, .045, .45, '#7a4a26', 0, y, 0)),
  ...N(14, i => S(.075, ['#e0393c', '#f06a3a', '#c92c3f'][i % 3], -.21 + (i % 5) * .105 + r() * .02, .37 + (i > 9 ? .07 : 0), -.11 + Math.floor(i / 5) * .1, 1)),
  sign(sum, .48, .2, { bg: CRM, font: 'InterX', glow: 1 }, 0, .17, .235), when && sign(when, .42, .11, { bg: DK, c: GOLD, font: 'InterX', d: 0, glow: 1 }, 0, -.07, .235)); };

export default {
  LB06: lesson('LB06', 'WHAT ARE\nCOMPS?', {
    mood: 'day', music: 'folk*.6', look: { key: [1.3, 1.05, .78], bgt: [.36, .56, .86], bgb: [1, .82, .58] },
    end: { mode: 'puzzle', who: 'farmer,banker', arm: ['cheer', 'present'] }, stk: { q: '£121 arrives in two years. Discount rate 10%. Worth today?', a: ['£100', '£97', '£110', '£101'], ok: 0 },
    cast: { farmer: ['s2 h:mop/ginger t:shirt/white l:brown f:brown hat:flat/forest', -15.0, 1.3, 30, { to: 'cam' }], banker: ['s4 h:parted/black t:suit/navy/white/red l:navy g', 40, 0, -30, { to: 'farmer' }] },
    set(s) {
      const at = (n, w, i) => t => t - s.wt(n, w, i);
      s.add(B(90, .1, 70, '#7fae4e', 10, -.12, -20));
      const card = (text, w, h, x, y, z, o = {}) => { const m = sign(text, w, h, { bg: CRM, font: 'InterX', glow: 1, b: .03, bc: '#7a4a26', ...o }, x, y, z); s.add(m); return m; };
      const trees = (X, zs, dx) => zs.forEach((z, i) => s.add(tree(X - dx - (i % 2) * .2, z, 1, i), tree(X + dx + (i % 2) * .2, z - .8, 1, i + 9)));
      // ---- 1: a path through the orchard (x = -14): crates further off, today's cart in front
      const A = -14; s.add(B(1.7, .02, 40, '#c9a46a', A, -.02, -16)); trees(A, [-.5, -3, -5.5, -8, -11, -14, -18, -23], 2.0);
      const cart = G(B(1.0, .09, .6, WOOD, 0, .42, 0), ...[-.47, .47].map(x => B(.06, .24, .6, '#7a4a26', x, .5, 0)), ...[-.56, .56].map(x => G(T(.2, .04, DK, 0, 0, 0, 16).ry(PI / 2), C(.03, .03, .06, DK, 0, -.03, 0, 8)).at(x, .22, 0)),
        sign('TODAY', .62, .2, { bg: GOLD, font: 'InterX', glow: 1 }, 0, .4, .33)).at(A, .0, 1.0); s.add(cart);
      const path = [[-.45, -.6], [.45, -2.4], [-.45, -4.4], [.45, -6.6]].map(([x, z], i) => { const g = crate('£100', 'YEAR ' + (i + 1)); s.add(g); return { g, x: A + x, z, y: .5 + i * .16 }; });
      const a1 = card('A DCF', 1.5, .42, A, 3.15, -1.0), a2 = card('ADD UP THE FUTURE CASH', 2.5, .34, A, 2.7, -1.0), a3 = card('SHRUNK BACK TO TODAY', 2.5, .34, A, 2.32, -1.0, { bg: GOLD });
      // ---- 2: three terraces and the cider press (x = 0)
      const POS = [[-.82, .72, .45], [.05, 1.17, -.45], [.9, 1.62, -1.35]];
      POS.forEach(([x, y, z]) => s.add(B(.86, y - .09, .8, '#8a5a36', x, 0, z), B(.9, .09, .86, '#6fa043', x, y - .09, z)));
      trees(0, [-3.4, -6, -9], 1.9); s.add(tree(-2.3, -.6, 1, 31), tree(2.35, -1.2, 1, 32), tree(0, -4.6, 1.1, 33), tree(-1.0, -7.5, 1, 34), tree(1.1, -7, 1, 35));
      const press = G(B(.62, .36, .46, '#8a4a2a'), B(.07, .62, .07, DK, -.27, .36, 0), B(.07, .62, .07, DK, .27, .36, 0), B(.66, .09, .14, DK, 0, .94, 0), C(.2, .2, .26, '#c98a4a', 0, .36, 0, 14), C(.035, .035, .46, '#c9ccd4', 0, .6, 0, 8), T(.14, .025, '#c9ccd4', 0, 1.09, 0, 16).rx(PI / 2),
        sign('MACHINE', .56, .17, { bg: GOLD, font: 'InterX', glow: 1 }, 0, .18, .24));
      const stand = G(B(.8, 1.72, .7, '#8a5a36'), B(.86, .08, .76, '#6fa043', 0, 1.72, 0)).at(-.78, 0, -1.5); press.position.set(-.78, 1.8, -1.45); s.add(stand, press);
      const smoke = N(6, i => { const m = S(.11, '#6a6670', 0, 0, 0, 1); s.add(m); return m; });
      const dead = card('DEAD', .5, .18, -.78, 2.18, -1.1, { bg: '#c92c3f', c: '#ffffff' });
      const hill = POS.map(([x, y, z], i) => { const g = crate('£100', 'YEAR ' + (i + 1)); s.add(g); return g; });
      const WORTH = [['£91', '÷ 1.1'], ['£83', '÷ 1.1²'], ['£75', '÷ 1.1³']];
      const worth = POS.map(([x, y, z], i) => card(`≈ ${WORTH[i][0]}\n${WORTH[i][1]}`, .8, .44, x, y + .8, z + .05));
      const rate = card('DISCOUNT RATE: 10%', 1.75, .26, 0, 3.08, -1.0, { bg: DK, c: GOLD });
      const q300 = card('3 × £100 = £300?', 2.3, .46, 0, 2.8, -1.0), no = card('NO', .7, .4, .55, 2.34, -.8, { bg: '#c92c3f', c: '#ffffff' });
      const later = card('LATER MONEY IS WORTH LESS', 2.4, .28, 0, 3.08, -1.0, { bg: DK, c: GOLD });
      const sum = card('£91 + £83 + £75', 2.3, .34, 0, 3.04, -1.0), total = card('≈ £249 TODAY', 1.65, .4, -.3, 2.64, -.95, { bg: GOLD });
      // ---- 3: a company, a longer flight of years (x = 14)
      const F = 14; trees(F, [-4, -7, -10, -13, -17], 1.9); s.add(tree(F, -8.5, 1.3, 91));
      const step = (x, y, z, w) => G(B(w, y - .08, .42, '#8a5a36'), B(w + .03, .08, .45, '#6fa043', 0, y - .08, 0)).at(x, 0, z);
      const steps = [], long = N(5, i => { const g = crate('YEAR ' + (i + 1), ''), x = F - 1.0 + i * .5, y = .7 + i * .23, z = .2 - i * .42; g.position.set(x, y, z); const st = step(x, y, z, .46); steps.push(st); s.add(st, g); return g; });
      const aft = sign('+ EVERYTHING\nAFTER', 1.15, .56, { bg: GOLD, font: 'InterX', glow: 1, b: .05, bc: '#7a4a26' }, F + .6, 2.35, -1.7); s.add(aft);
      const c0 = card('A COMPANY: A BIGGER MACHINE', 2.5, .28, F, 3.46, -1.0, { bg: DK, c: GOLD }), c1 = card('FORECAST THE CASH', 2.2, .26, F, 3.14, -1.0), c3 = card('DISCOUNT EVERY YEAR', 2.2, .26, F, 2.85, -1.0);
      // ---- 4: the rate gauge (x = 28)
      const H = 28; trees(H, [-2.5, -5, -8], 1.9); s.add(tree(H, -6.5, 1.2, 55));
      const k0 = card('£100 A YEAR, FOR EVER', 2.3, .29, H, 2.96, -.6, { bg: DK, c: GOLD });
      const v10 = card('AT 10%  →  £1,000', 2.2, .29, H, 2.64, -.6), v8 = card('AT 8%  →  £1,250', 2.2, .29, H, 2.32, -.6, { bg: '#cdf5c8' }), v12 = card('AT 12%  →  £833', 2.2, .29, H, 2.0, -.6, { bg: '#ffc9c0' });
      s.add(B(.12, 1.1, .12, '#6b4a30', H, 0, -.3), D(.6, DK, H, 1.15, -.24, 32), D(.54, CRM, H, 1.15, -.23, 32), B(1.24, .5, .02, DK, H, .6, -.215), sign('DISCOUNT RATE', .95, .17, { bg: DK, c: GOLD, font: 'InterX', d: 0, glow: 1 }, H, .93, -.19));
      for (const [txt, a] of [['8%', .9], ['10%', 0], ['12%', -.9]]) s.add(sign(txt, .25, .13, { bg: CRM, font: 'InterX', d: 0, glow: 1 }, H - sin(a) * .39, 1.15 + cos(a) * .39, -.2));
      const needle = G(B(.035, .42, .015, '#c92c3f')).at(H, 1.15, -.17); s.add(needle, S(.05, OUT, H, 1.15, -.16, 1));

      s.cam('path', [A, 2.9, 7.4], [A, 1.55, -1.4], 38);
      s.cam('main', [0, 2.7, 7.6], [0, 1.26, -.8], 37);
      s.cam('field', [F, 2.7, 7.6], [F, 1.55, -.8], 37);
      s.cam('gauge', [H, 2.2, 6.5], [H, 1.4, -.5], 36);
      s.mark('cart', A - .95, .9, 25); s.mark('argF', H - .86, .1, 40); s.mark('argB', H + .86, .1, -40); s.mark('off', 40, 0, 0);
      return (t, c) => {
        // the path: the crates come back to the cart and shrink
        pop(a1, at(2, 'DCF')(t)); pop(a2, at(2, 'adding')(t)); pop(a3, at(2, 'shrunk')(t));
        path.forEach((p, i) => { pop(p.g, at(2, 'cash')(t) - i * .18); const k = eio(cl((at(2, 'shrunk')(t) - i * .22) / .9)); p.g.position.set(p.x + (A - .27 + (i % 2) * .54 - p.x) * k, p.y * (1 - k) + (.52 + Math.floor(i / 2) * .25) * k + .8 * sin(PI * k), p.z + (1.0 - p.z) * k); if (p.g.visible && k > 0) p.g.scale.setScalar(1 - (.22 + i * .08) * k); });
        // the press pays three crates, then dies
        const drop = [at(3, 'hundred'), at(3, 'year'), at(3, 'three')], die = at(3, 'dies')(t);
        const shrink = [at(5, 'ninety'), at(6, 'eighty'), at(6, 'seventy')], sc = [.91, .83, .75];
        hill.forEach((g, i) => { const k = eio(cl(drop[i](t) / .6)), [x, y, z] = POS[i]; g.visible = drop[i](t) >= 0; g.position.set(-.78 + (x + .78) * k, 2.0 + (y + .08 - 2.0) * k + .7 * sin(PI * k), -1.45 + (z + 1.45) * k); const q = eio(cl(shrink[i](t) / .5)); let z_ = (.3 + .7 * k) * (1 - (1 - sc[i]) * q); const L = at(4, 'later')(t); if (i && L >= 0 && L < 1.2) z_ *= 1 - .09 * i * sin(PI * L / 1.2); g.scale.setScalar(z_); });
        const busy = t >= s.wt(3, 'machine') && die < 0; press.rotation.z = die < 0 ? (busy ? .025 * sin(t * 22) : 0) : .2 * eo(die / .3); dead.visible = die > .2 && at(4, 'worth')(t) < 0;
        smoke.forEach((m, i) => { const q = die - i * .12; m.visible = q >= 0 && q < 1.6; if (m.visible) { m.position.set(-.78 + .18 * sin(i * 2.3), 2.75 + q * .5, -1.4); m.scale.setScalar(.4 + q * .8 * (1 - q / 1.6)); } });
        const L4 = at(4, 'later')(t), in5 = t >= s.wt(5, 'Say'), in7 = t >= s.wt(7, 'Add');
        pop(q300, L4 < 0 ? at(4, 'three')(t) : -1); pop(no, L4 < 0 ? at(4, 'No')(t) : -1); pop(later, !in5 ? L4 : -1);
        pop(rate, in5 && !in7 ? at(5, 'ten')(t) : -1);
        worth.forEach((m, i) => pop(m, shrink[i](t)));
        pop(sum, in7 ? at(7, 'Add')(t) : -1); pop(total, in7 ? at(7, 'two')(t) : -1);
        // the company
        steps.forEach((m, i) => { m.visible = t >= s.wt(8, 'company') + i * .15; }); long.forEach((g, i) => { pop(g, at(8, 'company')(t) - i * .15, .7); const q = eio(cl((at(8, 'discount')(t) - i * .18) / .5)); if (g.visible) g.scale.multiplyScalar(1 - q * i * .1); });
        pop(aft, at(8, 'everything')(t)); pop(c0, at(8, 'bigger')(t)); pop(c1, at(8, 'forecast')(t)); pop(c3, at(8, 'discount')(t));
        // the gauge
        pop(k0, at(9, 'Change')(t)); pop(v10, at(9, 'rate')(t)); pop(v8, at(9, 'answer')(t)); pop(v12, at(9, 'lot')(t));
        const k1 = eio(cl(at(9, 'little')(t) / .5)), k2 = eio(cl(at(9, 'lot')(t) / .5)), ar = at(9, 'arguments')(t);
        needle.rotation.z = ar < 0 ? .9 * k1 - 1.8 * k2 : -.9 + 1.8 * (.5 - .5 * cos(ar * 4.5));
      };
    },
    shots: `
1 cam path long | -
2 cam path long | farmer:at>cart+smile+present | #ding@DCF ; #pop@cash ; #swoop@shrunk
3 cam main long | farmer:at>off | #engine:.4@machine ; #coin@hundred ; #coin@year ; #coin@three ; #steam@dies ; #wah:.6@dies
4 cam main long | - | #pop@three ; #wrong@No ; #slide@later
5 cam main long | - | #tick@ten ; #ding@ninety
6 cam main long | - | #ding ; #ding@seventy
7 cam main long | - | #tick@Add ; #cash@two
8 cam field long | - | #whoosh ; #pop@forecast ; #slide@discount ; #fanfare:.4@everything
9 cam gauge long | farmer:at>argF+happy+present, banker:at>argB+smile+rest | #tick@rate ; #ding@answer ; #slidedown@lot
.@That's cam gauge long | farmer:angry+point>banker, banker:angry+shrug | #boing@arguments
`,
  }),
};
