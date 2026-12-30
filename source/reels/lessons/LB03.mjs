// LB03 EBITDA: a café. The year's £500,000 is one tall cake; each cost is a layer the knife takes off, and the menu board keeps the tally.
// Then the letters on the café window, and two shops' cakes side by side.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, ei, back, sin, cos, abs, PI, TAU } = K;

const COL = { cost: '#8a4a2a', da: '#5a7a9a', int: '#8a4fc0', tax: '#d8434e', net: '#f2b632' };
const H = .0033;   // cake height per £1,000
// one layer of cake: sponge, a band of cream on top
const layer = (r, h, c) => G(C(r, r, h - .02, c, 0, 0, 0, 30), C(r + .025, r + .025, .02, '#fff4dc', 0, h - .02, 0, 30));

export default {
  LB03: lesson('LB03', 'WHAT IS\nENTERPRISE VALUE?', {
    mood: 'pastel', music: 'waltz*.7', look: { key: [1.18, 1.04, .94], exp: 1.02 },
    end: { mode: 'oa', who: 'barista,cust', arm: ['cheer', 'thumbs2'] }, stk: { qs: [['£500k in, £350k running costs. EBITDA?', ['£150k', '£90k', '£500k', '£850k'], 0]], per: 3 },
    cast: { barista: ['s3 h:bob/brown t:tee/forest l:char f:brown lash', -1.85, .2, 25, { to: 'cam' }], cust: ['s2 h:curly/black t:sweater/orange l:navy g', 1.8, .3, -25, { to: 'barista' }] },
    set(s) {
      const at = (n, w) => t => t - s.wt(n, w);
      // ---- the café: boards, panelled wall, windows, lamps, the coffee machine
      s.add(B(22, .1, 14, '#b9825a', 3, -.1, 4), ...N(26, i => B(.02, .004, 14, '#9a6a48', -8 + i * .9, 0, 4)), B(22, 5.6, .1, '#2f6f68', 3, 0, -2.0), B(22, 1.0, .06, '#e9dcc4', 3, 0, -1.93), B(22, .07, .08, '#c9a86a', 3, 1.0, -1.92));
      for (const x of [-4.4, 2.15, 10.6]) s.add(PR.win(x, 1.7, -1.9, 0, { w: 1.2, h: 1.6 }));
      s.add(...[-1.9, 1.9, 6.0, 10.0].map(x => G(rod([0, 0, 0], [0, -1.0, 0], .012, '#333'), C(.07, .26, .2, '#e8b040', 0, -1.2, 0, 14), S(.07, '#fff2c0!', 0, -1.22, 0, 1)).at(x, 5.2, -1.2)));
      s.add(G(R(.9, .62, .5, '#c9ccd4', 0, 0, 0, .06), B(.76, .1, .02, '#1b1626', 0, .42, .26), ...[-.2, .2].map(x => G(C(.06, .06, .12, '#444', 0, 0, 0, 10), C(.07, .055, .1, '#fff', 0, -.18, .02, 10)).at(x, .26, .3)), R(.94, .08, .54, '#b8303a', 0, .62, 0, .03)).at(-3.2, 1.2, -1.1));
      s.add(B(2.4, .09, .7, '#6a4024', -3.2, 1.11, -1.2), B(2.3, 1.11, .6, '#4a2c1c', -3.2, 0, -1.25));
      // ---- the cake counter
      s.add(R(3.6, .1, 1.2, '#f3eee6', 0, 1.02, -.6, .03), R(3.4, 1.02, 1.0, '#c86a5a', 0, 0, -.65, .04), ...N(12, i => B(.14, .9, .02, '#e8a090', -1.54 + i * .28, .06, -.14)));
      s.add(C(.34, .4, .05, '#e8ecf2', -.8, 1.12, -.6, 24), C(.72, .72, .04, '#ffffff', -.8, 1.17, -.6, 36));
      const Y0 = 1.21, X = -.8;
      const L = [['net', 90], ['tax', 30], ['int', 10], ['da', 20], ['cost', 350]].map(([k, v]) => ({ k, h: Math.max(.065, v * H), v }));
      let y = Y0; for (const l of L) { l.y = y; l.m = layer(.58, l.h, COL[l.k]).at(X, y, -.6); y += l.h; s.add(l.m); }
      const top = L[4]; top.m.add(...N(3, i => C(.586, .586, .035, '#f7c9a0', 0, .28 + i * .36, 0, 30)), ...N(9, i => { const a = i / 9 * TAU; return S(.055, '#c8202f', cos(a) * .42, top.h + .04, sin(a) * .42, 1); }));
      // the knife
      const knife = G(B(1.25, .035, .12, '#e8ecf2', 0, 0, 0), B(.4, .07, .13, '#2a1c14', .82, -.015, 0)); s.add(knife);
      // what's left, on a flag stuck in the cake
      const flag = texq(1.2, .46, (g, W, h, t) => {
        const [a, b, c] = at(7, 'ninety')(t) >= 0 ? ['£90,000', 'NET PROFIT', '#f2b632'] : at(7, 'Tax')(t) >= 0 ? ['£90,000', 'left', '#fff'] : at(7, 'Interest')(t) >= 0 ? ['£120,000', 'left', '#fff'] : at(6, 'thirty')(t) >= 0 ? ['£130,000', 'left', '#fff'] : at(4, 'hundred')(t) >= 0 ? ['£150,000', 'EBITDA', '#8bf0b0'] : at(3, 'five')(t) >= 0 ? ['£500,000', 'REVENUE', '#ffd98a'] : ['ONE YEAR', 'of coffee', '#fff'];
        g.fillStyle = '#1b1626'; rr(g, 0, 0, W, h, h * .16); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; fit(g, a, W * .9, h * .54, 'Anton'); g.fillText(a, W / 2, h * .37); fit(g, b, W * .9, h * .24, 'InterX'); g.fillText(b, W / 2, h * .8);
      }, X, 3.5, -.45, 0, { dyn: 1, glow: 1, res: 460, cut: true }); s.add(flag);
      const pin = B(.025, .3, .025, '#c9a86a', X, 3.0, -.55); s.add(pin);
      // ---- the menu board: the tally, every line stays
      const board = texq(1.46, 2.46, (g, W, h, t) => {
        g.save(); const k = W / 600; g.scale(k, k); const Hh = h / k;
        const tx = (str, x, y, size, c = '#f4f1ea', font = 'InterB', al = 'left', maxW = 540) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, x, y); };
        g.fillStyle = '#20282a'; g.fillRect(0, 0, 600, Hh);
        if (at(3, 'coffee')(t) < 0) {
          [['REVENUE?', 'Revenue', '#ffd98a'], ['PROFIT?', 'profit', '#ff9ac4'], ['EBITDA?', 'EBITDA', '#8bf0b0']].forEach(([w, q, c], i) => { const d = at(2, q)(t); if (d < 0) return; const z = back(cl(d / .25)); g.save(); g.translate(300, 230 + i * 250); g.rotate((i - 1) * .06); g.scale(z, z); tx(w, 0, 0, 130, c, 'Marker', 'center'); g.restore(); });
        } else {
          tx('THE TALLY', 300, 52, 58, '#ffd98a', 'Serif', 'center');
          const row = (y, on, label, val, c) => { if (!on) return; tx(label, 34, y, 38, '#c9d4d0'); tx(val, 566, y + 52, 62, c, 'Mono', 'right'); };
          const band = (y, on, label, val, c) => { if (!on) return; rr(g, 16, y - 34, 568, 134, 16); g.fillStyle = c; g.fill(); tx(label, 34, y, 40, '#14141c', 'InterX'); tx(val, 566, y + 56, 68, '#14141c', 'Mono', 'right'); };
          row(128, true, 'REVENUE', at(3, 'five')(t) >= 0 ? '£500,000' : '', '#ffd98a');
          row(246, at(4, 'Staff')(t) >= 0, '− staff, beans, milk', at(4, 'three')(t) >= 0 ? '−£350,000' : '', '#e0a070');
          band(368, at(4, 'hundred')(t) >= 0, 'EBITDA', '£150,000', '#8bf0b0');
          row(508, at(6, 'wear')(t) >= 0, '− machines wearing out', at(6, 'twenty')(t) >= 0 ? '−£20,000' : '', '#9cc4ee');
          row(626, at(7, 'Interest')(t) >= 0, '− interest on the loan', at(7, 'ten')(t) >= 0 ? '−£10,000' : '', '#c89af0');
          row(744, at(7, 'Tax')(t) >= 0, '− tax', at(7, 'thirty')(t) >= 0 ? '−£30,000' : '', '#ff8a90');
          band(862, at(7, 'ninety')(t) >= 0, 'NET PROFIT', '£90,000', '#f2b632');
        }
        g.restore();
      }, .68, 2.42, -.62, 0, { dyn: 1, glow: 1, res: 460 }); s.add(B(1.56, 2.58, .05, '#8a5a34', .68, 1.13, -.66), board);
      // ---- the letters, painted on a big pane
      const abc = texq(2.3, 2.5, (g, W, h, t) => {
        g.save(); const k = W / 920; g.scale(k, k);
        const tx = (str, x, y, size, c, font = 'InterX', al = 'left', maxW = 700) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, x, y); };
        g.fillStyle = '#fff6e4'; g.fillRect(0, 0, 920, 1000);
        [['E', 'earnings', 'earnings', '#1c7a45'], ['B', 'before', 'before', '#1b1626'], ['I', 'interest', 'interest', '#8a4fc0'], ['T', 'tax', 'tax', '#c8303a'], ['D', 'depreciation', 'depreciation', '#3a6a9a'], ['A', 'amortisation', 'amortisation', '#3a6a9a']].forEach(([l, rest, w, c], i) => {
          const d = at(5, w)(t), y = 80 + i * 124; tx(l, 100, y, 130, d >= 0 ? c : '#d8ccb4', 'Anton', 'center'); if (d >= 0) tx(rest, 200, y + 4, 82, c);
        });
        if (at(5, 'roughly')(t) >= 0) { g.fillStyle = '#1b1626'; g.fillRect(40, 790, 840, 6); tx('what the business itself earns', 460, 850, 56, '#1b1626', 'Serif', 'center', 860); }
        if (at(5, 'before#2')(t) >= 0) tx('before accountants and lenders', 460, 935, 50, '#8a6a4a', 'InterB', 'center', 860);
        g.restore();
      }, 4.3, 2.45, -1.5, 0, { dyn: 1, glow: 1, res: 440 }); s.add(B(2.44, 2.64, .06, '#8a5a34', 4.3, 1.13, -1.56), abc);
      // ---- two shops: the same £150k of EBITDA, cut differently
      s.add(R(3.2, .1, 1.1, '#f3eee6', 8.3, 1.02, -.6, .03), R(3.0, 1.02, .9, '#c86a5a', 8.3, 0, -.65, .04));
      const h2 = .0075;
      const shop = (x, parts, name) => { let yy = 1.16; s.add(C(.56, .56, .04, '#ffffff', x, 1.12, -.6, 32)); for (const [k, v] of parts) { s.add(layer(.46, v * h2, COL[k]).at(x, yy, -.6)); yy += v * h2; } s.add(sign(name, .84, .24, { bg: '#ffffff', font: 'InterX' }, x, .86, .0)); };
      shop(7.65, [['net', 90], ['tax', 30], ['int', 10], ['da', 20]], 'SHOP A');
      shop(8.95, [['net', 60], ['tax', 20], ['int', 50], ['da', 20]], 'SHOP B');
      const two = texq(2.56, 1.3, (g, W, h, t) => {
        g.save(); const k = W / 1000; g.scale(k, k);
        const tx = (str, x, y, size, c = '#f4f1ea', font = 'InterB', al = 'center', maxW = 320) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, x, y); };
        g.fillStyle = '#20282a'; g.fillRect(0, 0, 1000, 510);
        tx('SHOP A', 560, 48, 56, '#ffd98a', 'Serif'); tx('SHOP B', 840, 48, 56, '#ffd98a', 'Serif');
        const loan = at(8, 'loan')(t) >= 0; if (loan) { tx('small loan', 560, 112, 42, '#c89af0'); tx('BIG loan', 840, 112, 46, '#c89af0', 'InterX'); }
        const lit = at(8, 'compare')(t) >= 0; if (lit) { rr(g, 20, 150, 960, 112, 18); g.fillStyle = '#8bf0b0'; g.fill(); }
        const row = (y, l, a, b, c) => { tx(l, 40, y, 54, c, 'InterX', 'left', 360); tx(a, 560, y, 66, c, 'Mono', 'center', 260); tx(b, 840, y, 66, c, 'Mono', 'center', 260); };
        row(206, 'EBITDA', '£150k', '£150k', lit ? '#14141c' : '#8bf0b0');
        if (loan) row(330, 'interest', '£10k', '£50k', '#c89af0');
        if (at(8, 'doesn')(t) >= 0) row(440, 'net profit', '£90k', '£60k', '#f2b632');
        g.restore();
      }, 8.3, 3.2, -.62, 0, { dyn: 1, glow: 1, res: 420 }); s.add(B(2.68, 1.42, .05, '#8a5a34', 8.3, 2.49, -.66), two);
      // cameras
      const view = (n, x, y, d, z = -.6) => s.cam(n, [x, y + .7, z + d], [x, y, z], 30);
      view('cake', -.02, 1.7, 10.4); view('abc', 4.3, 1.82, 9.6, -1.5); view('two', 8.3, 1.9, 9.6);
      s.cams.wide = { eye: [.3, 3.0, 11.4], look: [0, 1.8, -.6], fov: 40 };
      return (t) => {
        // each cost comes off when its words are said: the knife goes through under it, then it lifts away to the left
        const CUT = [[4, s.wt(4, 'What')], [3, s.wt(6, 'Spread')], [2, s.wt(7, 'ten')], [1, s.wt(7, 'thirty')]];
        let surf = Y0 + L.reduce((a, l) => a + l.h, 0), k = null;
        for (const [i, t0] of CUT) { const l = L[i], q = t - t0; const u = eio(cl((q - .35) / .8)); l.m.visible = u < 1; l.m.position.set(X - 2.3 * u, l.y + .55 * sin(PI * u * .7), -.6); l.m.rotation.z = .5 * u; if (q >= 0 && q < .7) k = [l.y, q / .7]; if (q > .35) surf = l.y; }
        knife.visible = !!k; if (k) knife.position.set(X + 1.3 - 2.0 * eio(k[1]), k[0], .05);
        flag.position.y = surf + .44; pin.position.y = surf - .05;
      };
    },
    shots: `
1 wide | barista:smile, cust:smile
2 wide push | barista:happy+present, cust:think+chin | #bubble
.@Three cam cake long | - | #pop@Three
3 cam cake long | - | #cash@five ; #ding@revenue
4 cam cake long | - | #tick@Staff ; #swish@What ; #ding@hundred
5 cam abc long | - | #tick@earnings ; #tick@before ; #tick@interest ; #tick@tax ; #tick@depreciation ; #tick@amortisation
6 cam cake long | - | #steam ; #swish@Spread ; #ding@thirty
7 cam cake long | - | #swish@ten ; #swish@thirty ; #ding@ninety
8 cam two long | - | #pop ; #tick@loan ; #ding@compare
`,
  }),
};
