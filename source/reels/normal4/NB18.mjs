// NB18: Jane Street's pace. A floodlit athletics track; you run at the camera and each question is a hurdle.
// The hurdle drifting from the lens to your shins IS the five seconds. Then a finish tape, and Climb on the stadium's big screen.
import { PR, G, B, R, C, S, T, sign, texq, block, rr, fit, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const Qs = ['13²', '25% of 320', '7/8 as a\ndecimal', '54 ÷ 0.6', '39 × 11', '2¹⁰', '48 × 25'];
const As = ['169', '80', '0.875', '90', '429', '1024', '1200'];
const COL = ['#1f7a45', '#1f7a45', '#b9770e', '#b9770e', '#b9770e', '#c8202f', '#c8202f'];
const SX = -30, HX = -60, FX = 30, JX = 60;   // seven hurdles, the start, the finish, the big screen
const RZ = -.75;   // where you run

const D = {};
D.NB18 = {
  mood: 'dusk', look: { key: [1.45, 1.12, .9], sky: [.52, .52, .74], ground: [.36, .26, .28] },
  title: "CAN YOU KEEP UP WITH\n*JANE STREET'S PACE?*", music: 'dnb*.8', word: 'CLIMB', wordfor: 'for an invite',
  // five seconds to answer each one, counted from when the question appears
  gap: { 3: '=5', 4: '=1.5', 5: '=5', 6: '=1.5', 7: '=5', 8: '=1.6', 9: '=5', 10: '=1.5', 11: '=5', 12: '=1.5', 13: '=5', 14: '=1.5', 15: '=5', 16: '=1.6' },
  end: { mode: 'climb', who: 'r,p', arm: ['cheer', 'sip'], x: ['tired', 'smug'] },
  cast: {
    r: ['s2 h:quiff/brown t:tee/white l:shorts/navy f:white lan:royal/JANE_STREET', HX, 0, 0, { base: 'crouch', nolook: 1, arm: 'rest' }],
    p: ['s7 h:side/black t:suit/slate/white/navy l:slate g f:black hat:cap/navy/JANE_STREET', HX + 1.05, -.9, -12, { arm: 'rest', nolook: 1 }],
  },
  set(s) {
    const L = (n, w) => s.u[n - 1].s;
    // one long red track with white lane lines through every area
    s.add(PR.floor(170, 70, '#b9483a').at(0, 0, -20));
    s.add(...[HX, SX, 0, FX].flatMap(x => [-2.25, -.75, .75, 2.25].map(q => B(.05, .006, 50, '#f4efe6', x + q, 0, -18, { cast: false }))));
    // a stand full of people and four floodlights behind each area
    const r = rng('nb18');
    for (const x of [HX, SX, 0, FX, JX]) {
      const z = x === SX ? -19 : -13;
      s.add(...N(5, j => B(16, .5 + j * .55, .8, j % 2 ? '#39415e' : '#444d6e', x, 0, z - j * .8)));
      s.add(...N(70, i => S(.17, ['#ffd23f', '#e0383e', '#f4f1ec', '#5fb0ff', '#4be08a', '#ff8fc0'][i % 6], x - 7.4 + (i % 14) * 1.12 + r() * .3, .75 + Math.floor(i / 14) * .55, z - Math.floor(i / 14) * .8 + .2, 0, { cast: false })));
      s.add(...[-5.5, 5.5].map(q => G(C(.09, .12, 8, '#8a8d96', 0, 0, 0, 8), R(1.5, .8, .2, '#23252f', 0, 7.8, 0, .04), ...N(8, i => S(.13, '#fff7d0!', -.54 + (i % 4) * .36, 8.05 + Math.floor(i / 4) * .34, .14, 0))).at(x + q, 0, z - 4)));
    }
    // ---- the start: blocks, a banner with the firm on it, a starter's flag
    s.add(B(2.6, .012, .14, '#ffffff', HX, 0, .45), ...[-.16, .16].map(q => B(.14, .09, .3, '#23252f', HX + q, 0, -.3).rx(-.3)));
    s.add(G(...[-1.55, 1.55].map(q => C(.06, .06, 3.2, '#c9ccd4', q, 0, 0, 8)), R(3.2, .95, .08, '#ffffff', 0, 1.76, 0, .05), sign('JANE STREET', 3.0, .8, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .02 }, 0, 2.24, .06)).at(HX, 0, -2.4));
    const stopw = G(C(.13, .13, .05, '#c9ccd4', 0, 0, 0, 20).rx(PI / 2), C(.11, .11, .02, '#fffdf7', 0, 0, .04, 20).rx(PI / 2), B(.012, .09, .01, '#e0383e', 0, 0, .06), C(.02, .02, .05, '#8a8d96', 0, .13, 0, 8));
    s.prop('sw', stopw, [0, .08, .08, 0, 0, 0, 1]).at(HX + 1.0, 1.0, -.8);
    // ---- seven hurdles in a row, each taller than the last
    const line = N(7, i => {
      const leg = [-1, 1].map(q => G(B(.06, 1, .06, '#e8eaf0', q * .55, 0, 0), B(.08, .05, .45, '#e8eaf0', q * .55, 0, .18)));
      const bar = G(R(1.3, .4, .06, COL[i], 0, -.2, 0, .03), texq(.5, .36, (g, W, H) => block(g, String(i + 1), 0, 0, W, H, { font: 'InterX', c: '#fff' }), 0, 0, .04, 0, { cut: true }));
      const h = G(...leg, bar); h.position.set(SX - .55 + i * .2, 0, 1.0 - i * 1.55); h.leg = leg; h.bar = bar; s.add(h); return h;
    });
    // ---- the question hurdles
    const hur = N(7, q => {
      const A = () => s.u[2 + q * 2].s;
      const face = texq(1.36, .64, (g, W, H, t) => {
        const ans = t >= A() - .03; g.fillStyle = ans ? '#22c55e' : '#fffdf7'; g.fillRect(0, 0, W, H); g.fillStyle = ans ? '#0f7a39' : COL[q]; g.fillRect(0, 0, W, H * .13); g.fillRect(0, H * .87, W, H * .13);
        if (ans) block(g, As[q], W * .06, H * .16, W * .88, H * .68, { font: 'InterX', c: '#ffffff' }); else block(g, Qs[q], W * .05, H * .16, W * .9, H * .68, { font: 'InterX', c: '#14142a', lh: 1.02 });
      }, 0, 1.0, .045, 0, { glow: 1, res: 520, dyn: 1, key: t => (t >= A() - .03 ? 'a' : 'q') });
      const h = G(...[-.6, .6].map(x => G(B(.06, .72, .06, '#e8eaf0', x, 0, 0), B(.09, .05, .5, '#e8eaf0', x, 0, .2))), R(1.44, .72, .08, COL[q], 0, .64, 0, .04), face);
      h.position.set(0, 0, 4); h.visible = false; s.add(h); return h;
    });
    // painted distance bars and little flags that stream past
    const ticks = N(12, i => { const m = B(4.4, .008, .09, '#e9b9ae', 0, .002, 0, { cast: false }); s.add(m); return m; });
    const posts = N(12, i => { const m = G(C(.025, .025, 1.0, '#c9ccd4'), B(.34, .2, .02, i % 2 ? '#ffd23f' : '#2f5bff', .19, .78, 0)); s.add(m); return m; });
    // ---- the finish
    s.add(B(4.5, .012, .5, '#ffffff', FX, 0, .55), ...N(18, i => B(.25, .014, .25, '#14142a', FX - 2.125 + i * .25, 0, .55 + (i % 2 ? .125 : -.125))));
    const tape = [-1, 1].map(q => { const m = G(B(1.1, .09, .02, '#ffd23f', -q * .55, -.045, 0)); m.position.set(FX + q * 1.1, 1.05, .3); s.add(m, C(.05, .05, 1.15, '#c9ccd4', FX + q * 1.1, 0, .3, 8)); return m; });
    const sc = texq(2.3, 1.35, (g, W, H, t) => { g.fillStyle = '#0e1330'; g.fillRect(0, 0, W, H); block(g, 'YOUR SCORE', W * .06, H * .06, W * .88, H * .24, { font: 'InterX', c: '#ffd23f' }); block(g, '? / 7', W * .06, H * .34, W * .88, H * .5, { font: 'InterX', c: '#ffffff' }); block(g, 'comment it', W * .06, H * .83, W * .88, H * .13, { font: 'InterB', c: '#8fa6ff' }); }, 0, 0, .05, 0, { glow: 1, res: 340 });
    s.add(G(R(2.46, 1.5, .08, '#c9ccd4', 0, -.75, 0, .06), sc).at(FX, 2.75, -1.6), ...[-.9, .9].map(q => C(.05, .05, 2.1, '#8a8d96', FX + q, 0, -1.65, 8)));
    // ---- the big screen: Climb itself
    const jf = texq(2.4, 2.57, (g, W, H, t) => { const q = Math.max(0, t - s.u[16].s); screen(g, W, H, 'climb', q, { per: .85, n0: 4, pts0: 9 }); }, 0, 0, .09, 0, { glow: 1, dyn: 1, res: 360 });
    s.add(G(R(2.6, 2.77, .14, '#14142a', 0, -1.385, 0, .08), jf).at(JX, 2.55, -1.5), ...[-.9, .9].map(q => C(.09, .09, 1.3, '#8a8d96', JX + q, 0, -1.6, 8)));

    // cameras
    s.cams.start = { eye: [HX + .2, 1.5, 5.6], look: [HX + .1, 1.5, -1], fov: 40 };
    s.cams.pacer = { eye: [HX + 1.3, 1.5, 2.4], look: [HX + .95, 1.25, -.9], fov: 34 };
    s.cams.seven = { eye: [SX + 1.9, 4.9, 7.5], look: [SX - .3, .2, -3.0], fov: 40, deep: 40 };
    s.cams.run = { eye: [0, 1.4, 5.2], look: [0, .98, 0], fov: 40, deep: 40 };
    s.cams.runL = { eye: [-.55, 1.5, 5.15], look: [0, .98, 0], fov: 40, deep: 40 };
    s.cams.runR = { eye: [.55, 1.3, 5.15], look: [0, .98, 0], fov: 40, deep: 40 };
    s.cams.fin = { eye: [FX, 1.7, 6.6], look: [FX, 1.7, -.6], fov: 40 };
    s.cams.jumbo = { eye: [JX, 1.9, 6.3], look: [JX, 1.86, -1.5], fov: 37, deep: 30 };

    // pace: faster with every question
    const Tq = N(7, q => s.u[1 + q * 2].s), G0 = Tq[0] - .1, F = s.u[15].s;
    const dist = t => { let d = 0; for (let q = 0; q < 7; q++) { const a = q ? Tq[q] : G0, b = q < 6 ? Tq[q + 1] : F; d += cl(t - a, 0, b - a) * (2.2 + q * .35); } return d; };
    const jt = q => { const A = s.u[2 + q * 2], nx = q < 6 ? s.u[3 + q * 2].s : F; return Math.min(A.e + .3, nx - .5); };
    return (t, c) => {
      const run = t >= G0 && t < F, fin = t >= F && t < s.u[16].s - .05, d = dist(t);
      const r_ = s.P.r, p = s.P.p;
      line.forEach((h, i) => { const k = eo((t - s.wt(1, 'harder') - i * .06) / .35); const top = lerp(.75, .55 + i * .2, k); h.leg.forEach(l => l.scale.y = top); h.bar.position.y = top; h.visible = t < G0; });
      stopw.visible = t < G0;
      let jump = 0;
      hur.forEach((h, q) => {
        const S0 = Tq[q], A = s.u[2 + q * 2].s, J = jt(q);
        const on = run && t >= S0 - .2 && t < J + .55; h.visible = on; if (!on) return;
        let z;
        if (t < S0 + .12) z = lerp(3.9, 1.25, eo((t - S0 + .2) / .32));
        else if (t < J) z = lerp(1.25, .2, cl((t - S0 - .12) / Math.max(.1, A - S0 - .12)));
        else z = lerp(.2, -2.4, (t - J) / .55);
        h.position.z = z; const pop = back((t - A) / .2); h.scale.setScalar(t >= A && t < J ? 1 + .06 * (1 - cl((t - A) / .3)) : 1);
        const k = (t - J - .02) / .56; if (k > 0 && k < 1) jump = Math.max(jump, 1.25 * sin(PI * k));
      });
      ticks.forEach((m, k) => { m.visible = run; m.position.z = 5 - ((d + k * 1.5) % 18); });
      posts.forEach((m, k) => { m.visible = run; m.position.set(k % 2 ? 2.6 : -2.6, 0, 3 - ((d + Math.floor(k / 2) * 3) % 18)); });
      if (run) {
        r_.root.position.set(0, jump, RZ); r_.root.rotation.y = 0;
        p.root.position.set(.92, .04 * abs(sin(t * 5)), -2.1); p.root.rotation.y = -.05;
      } else if (fin) {
        const k = cl((t - F) / Math.max(.3, s.wt(16, 'score') - F)); r_.root.position.set(FX - .1, 0, lerp(-.9, .85, k)); r_.root.rotation.y = 0;
        p.root.position.set(FX + 1.25, 0, -.55); p.root.rotation.y = -.35;
        const snap = eo((t - s.wt(16, 'score') + .08) / .35); tape.forEach((m, i) => { m.rotation.y = (i ? 1 : -1) * -1.3 * snap; m.rotation.z = (i ? 1 : -1) * .5 * snap; });
      } else if (t >= s.u[16].s - .05) { r_.root.position.set(JX - 3, 0, 2); p.root.position.set(JX + 3, 0, 2); }
      jf.visible = t >= s.u[15].s;
    };
  },
  hud(g, t, c) {
    const s = c.show; if (t < s.u[1].s - .15 || t >= s.u[15].s - .05) return;
    let q = 0; while (q < 6 && t >= s.u[3 + q * 2].s - .15) q++;
    const S0 = s.u[1 + q * 2].s, A = s.u[2 + q * 2].s, ans = t >= A - .03, left = cl((A - t), 0, 5), span = Math.max(.1, A - S0);
    const k = back((t - S0 + .15) / .22);
    g.save();
    // which hurdle: seven pips
    rr(g, 90, 176, 900, 190, 44); g.fillStyle = 'rgba(14,19,48,.93)'; g.fill();
    g.font = '58px InterX'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(`Question ${q + 1} of 7`, 130, 238);
    for (let i = 0; i < 7; i++) { rr(g, 130 + i * 79, 296, 66, 30, 15); g.fillStyle = i < q || (i === q && ans) ? '#4be08a' : i === q ? '#ffd23f' : '#3a4070'; g.fill(); }
    // the five seconds
    const x = 868, y = 271; g.lineCap = 'round'; g.lineWidth = 20; g.strokeStyle = '#3a4070'; g.beginPath(); g.arc(x, y, 68, 0, TAU); g.stroke();
    g.strokeStyle = ans ? '#4be08a' : left < 2 ? '#ff5a5a' : '#ffd23f'; g.beginPath(); g.arc(x, y, 68, -PI / 2, -PI / 2 + TAU * (ans ? 1 : left / Math.min(5, span))); g.stroke();
    g.translate(x, y); const z = ans ? 1 : .8 + .2 * k + .08 * (left % 1); g.scale(z, z); g.textAlign = 'center'; g.font = `${ans ? 70 : 84}px InterX`; g.fillStyle = '#ffffff'; g.fillText(ans ? '✓' : String(Math.max(1, Math.ceil(left - .02))), 0, 4);
    g.restore();
  },
  shots: `
1 cam start push | r:focus, p:smug+rest+hold=sw | #whistle:.6
.@Seven cam seven static | - | #whoosh ; pop:7 QUESTIONS~yellow~380~150
.@Five cam pacer static | p:smug+show | #clock ; pop:5 SECONDS EACH~white~380~130
.@It cam seven push | - | #slideup@harder ; pop:HARDER~red~380~170@harder
2 cam run static | r:focus+run+run, p:flat+sip | #whistle:.5
3 cam run static | r:smile+run | #right
4 cam runL static | r:think+run | #tick
5 cam runL static | r:grin+run | #right
6 cam runR static | r:think+run | #tick
7 cam runR static | r:smile+run | #right
8 cam run static | r:worry+run | #tick
9 cam run static | r:smile+run | #right
10 cam runL static | r:sweat+run | #tick
11 cam runL static | r:grin+run | #right
12 cam runR static dutch | r:scared+run | #heart
13 cam runR static dutch | r:star+run | #right
14 cam run static dutch- | r:tired+run | #heart
15 cam run static | r:shock+run | #right
16 cam fin push | r:tired+run+cheer@score, p:flat+sip | #cheer@score ; #whoosh@score
.@Then cam fin push u.2 | r:focus+run | #tick
17 cam jumbo static | - | #ding ; #count@Forty
`,
};
export default D;
