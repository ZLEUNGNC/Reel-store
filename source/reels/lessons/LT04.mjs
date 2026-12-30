// LT04 market maker: a fish market on the quay at dawn. A ticket tout has a stall among the fishmongers, outside tonight's gig; his chalkboard keeps bid, ask and spread.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, poly, rod, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const CH = '#f4f1e6', YEL = '#ffd96a', GRN = '#8ff0a8', RED = '#ff9a8a', BLU = '#9ed0ff';
const pen = g => (s, x, y, size, c = CH, font = 'Hand', max = 940) => { fit(g, s, max, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };

const chalkboard = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const Hh = H * 1000 / W, tx = pen(g);
  g.fillStyle = '#1f3a34'; g.fillRect(0, 0, 1000, Hh);
  const r = rng('dust'); g.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 90; i++) g.fillRect(r() * 1000, r() * Hh, 30 + r() * 90, 6);
  const at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const line = (x0, y0, x1, y1, c = CH, w = 7) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  const pop = (n, w, x, y, f) => { if (!on(n, w)) return; const q = back(at(n, w) / .22); g.save(); g.translate(x, y); g.scale(q, q); f(); g.restore(); };
  if (!on(4, 'buy')) {
    tx('MARKET MAKER', 500, 130, 150, YEL, 'Marker'); line(160, 225, 840, 225);
    pop(2, 'two', 500, 360, () => tx('always gives TWO prices', 0, 0, 108));
    pop(2, 'buy', 500, 550, () => { tx('one to BUY at', 0, 0, 130, GRN); });
    pop(2, 'sell', 500, 730, () => { tx('one to SELL at', 0, 0, 130, RED); });
    return;
  }
  if (!on(7, 'danger')) {
    const bid = on(5, 'bid'), ask = on(5, 'ask');
    const row = (y, label, sub, val, c) => { tx(label, 300, y - (sub ? 24 : 0), 124, c, 'Marker', 500); if (sub) tx(sub, 300, y + 66, 60, c); tx(val, 760, y, 185, CH, 'Hand', 380); };
    row(150, bid ? 'BID' : 'I BUY', bid ? 'he buys at' : '', '£90', GRN);
    if (on(4, 'sell')) row(420, ask ? 'ASK' : 'I SELL', ask ? 'he sells at' : '', on(4, 'hundred') ? '£100' : '...', RED);
    if (!on(6, 'One')) {
      if (on(5, 'gap')) { line(120, 560, 880, 560, YEL, 6); tx('£100 − £90 = £10', 500, 650, 110, YEL); }
      pop(5, 'spread', 500, 795, () => { rr(g, -360, -74, 720, 148, 24); g.fillStyle = YEL; g.fill(); tx('SPREAD = £10', 0, 4, 100, '#1f3a34', 'Marker', 680); });
      return;
    }
    line(60, 535, 940, 535);
    if (on(6, 'ninety')) { tx('ticket IN', 270, 605, 70, GRN); tx('− £90', 270, 695, 110, CH); }
    if (on(6, 'Another')) tx('ticket OUT', 730, 605, 70, RED); if (on(6, 'hundred')) tx('+ £100', 730, 695, 110, CH);
    pop(6, 'ten', 500, 830, () => { rr(g, -400, -70, 800, 140, 24); g.fillStyle = YEL; g.fill(); tx(on(6, 'never') ? "+£10, whoever's playing" : 'MADE £10', 0, 4, 100, '#1f3a34', 'Marker', 750); });
    return;
  }
  if (!on(8, 'job')) {
    tx('EVERYONE SELLS', 500, 130, 140, RED, 'Marker');
    tx('he keeps buying...', 500, 300, 92);
    const n = on(7, 'sells') ? Math.min(24, Math.floor(at(7, 'sells') / .07)) : 0;
    tx('tickets he is stuck with', 500, 450, 84, YEL); tx(String(n), 500, 650, 300, CH, 'Hand');
    if (on(7, 'stuck')) tx('and nobody wants them', 500, 845, 92, RED);
    return;
  }
  tx('HOW WIDE?', 500, 100, 110, YEL, 'Marker');
  const wide = eio((t - s.wt(8, 'wide')) / .5), tight = on(8, 'tight');
  const hw = tight ? lerp(90, 340, wide) : 200;
  const yy = 330; line(80, yy, 920, yy, 'rgba(244,241,230,.4)', 5); line(500 - hw, yy, 500 + hw, yy, YEL, 22);
  for (const [q, c, l] of [[-1, GRN, 'BID'], [1, RED, 'ASK']]) { g.fillStyle = c; g.beginPath(); g.arc(500 + q * hw, yy, 30, 0, TAU); g.fill(); tx(l, 500 + q * hw, yy - 90, 76, c, 'Marker', 200); }
  if (tight) { const a = wide < .5 ? 1 : .35; g.globalAlpha = a; tx('TIGHT  →  you get the trades', 500, 525, 92, GRN); g.globalAlpha = 1; }
  if (on(8, 'wide')) tx('WIDE  →  you survive', 500, 670, 98, BLU); if (on(8, 'surprises')) tx('the surprises', 500, 790, 98, BLU);
};

const fish = (c, s = 1) => G(S(.1, c, 0, 0, 0, 1).sc(1.9, .42, .75), poly([[0, 0], [-.14, .09], [-.14, -.09]], .02, c, -.17, 0, 0), S(.016, '#14101f', .11, .035, .04, 0)).sc(s);
const iceTray = (x, z, seed) => { const r = rng('ice' + seed); return G(R(1.0, .12, .62, '#5a6b78', 0, .5, 0, .03), ...[-1, 1].map(q => B(.06, .5, .5, '#4a3a2c', q * .42, 0, 0)), ...N(40, i => B(.09, .06, .09, i % 3 ? '#e8f6ff' : '#cfe8f8', -.43 + r() * .86, .6 + r() * .03, -.25 + r() * .5).ry(r() * 3)), ...N(8, i => fish(['#9db4c4', '#e8836a', '#7f9bb0'][(i + seed) % 3]).at(-.3 + (i % 4) * .2, .7, -.13 + Math.floor(i / 4) * .26).ry((r() - .5) * .5 + (i % 4 < 2 ? 0 : PI)))).at(x, 0, z); };
const awning = (w, c) => G(...N(10, i => R(w / 10, .07, 1.0, i % 2 ? c : '#f2ece0', -w / 2 + (i + .5) * w / 10, 0, 0, .02)), ...N(10, i => S(w / 20, i % 2 ? c : '#f2ece0', -w / 2 + (i + .5) * w / 10, 0, .5, 1).sc(1, .8, .2)));
const ticket = () => G(B(.26, .012, .13, '#ffd23f', 0, 0, 0), B(.05, .014, .132, '#d8453c', .07, 0, 0));

export default {
  LT04: lesson('LT04', 'HOW DO YOU MAKE\nA MARKET IN\nAN INTERVIEW?', {
    mood: 'dawn', music: 'folk*.7', look: { key: [1.3, 1.02, .82], sky: [.52, .54, .74], exp: 1.08, bloom: .45 },
    end: { mode: 'market', who: 'jk,fa', arm: ['present', 'cheer'] }, stk: { q: 'Gig ticket, in £', b: 90, k: 100 },
    cast: {
      jk: ['s2 h:crop/dark t:sweater/navy l:char f:brown hat:flat/brown beard:dark', 0, -.42, 0, { to: 'cam' }],
      fa: ['s4 h:pony/black t:hoodie/purple l:slate', -4.4, .8, 90, { to: 'jk' }], fb: ['s1 h:curtain/ginger t:hoodie/rust l:navy', 4.4, .8, -90, { to: 'jk' }],
    },
    set(s) {
      // the quay: wet cobbles, harbour, boats, dawn sun
      s.add(PR.floor(13, 9, '#6d6a72').at(0, 0, -.5));
      const r = rng('cob'); s.add(...N(130, i => B(.22 + r() * .2, .008, .14, ['#77747d', '#625f69', '#827d84'][i % 3], -5 + r() * 10, .001, -3.5 + r() * 7.5)));
      s.add(B(40, .06, 14, '#41708c', 0, -.3, -12), ...N(30, i => B(.8 + r(), .012, .08, '#ffc9a0!', -8 + r() * 16, -.23, -5.5 - r() * 10)), B(13, .22, .25, '#8a8790', 0, 0, -4.9), S(1.1, '#ffd9a0!', -5.2, 2.6, -18, 2), PR.cloud(-3, 7, -16, 1.6, '#ffd5c2'), PR.cloud(4.5, 8, -17, 1.3, '#f4c2c8'));
      for (const [x, z, c] of [[-3.6, -6.6, '#a8332f'], [-.6, -8.5, '#24558a'], [-6, -9, '#e0d8c8']]) s.add(G(R(2.0, .5, .8, c, 0, -.15, 0, .2), R(.7, .45, .6, '#f0e8da', -.3, .34, 0, .05), rod([.4, .3, 0], [.4, 3.0, 0], .035, '#3a2a22'), rod([.4, 2.9, 0], [.95, .35, 0], .006, '#222'), poly([[0, 0], [.4, -.1], [0, -.25]], .02, '#ffd23f', .42, 2.95, 0)).at(x, 0, z));
      // the gig hall and its poster
      s.add(B(2.8, 5.4, 1.2, '#8a4a3a', 3.9, 0, -3.9), ...N(12, i => B(.34, .5, .03, i % 5 === 2 ? '#3a2f4a' : '#ffcf7a!', 3.0 + (i % 4) * .6, 1.6 + Math.floor(i / 4) * .85, -3.28)), B(.8, 1.3, .04, '#2a1d1a', 3.9, 0, -3.28), sign('QUAY HALL', 2.0, .42, { bg: '#1b1626', c: '#ffd23f', font: 'Anton', glow: 1 }, 2.7, 4.55, -3.25));
      const poster = texq(1.15, 1.6, (g, W, H, t) => {
        const tx = pen(g); g.fillStyle = '#2b1d52'; g.fillRect(0, 0, W, H); g.strokeStyle = '#ff8fc0'; g.lineWidth = W * .04; g.strokeRect(W * .03, W * .03, W * .94, H - W * .06);
        tx('LIVE', W / 2, H * .13, W * .2, '#ffd23f', 'Anton', W * .8); tx('TONIGHT', W / 2, H * .29, W * .22, '#ffd23f', 'Anton', W * .84); tx('THE', W / 2, H * .5, W * .13, '#fff', 'Anton'); tx('HADDOCKS', W / 2, H * .65, W * .23, '#fff', 'Anton', W * .84); tx('doors 7pm', W / 2, H * .83, W * .1, '#c9b8ff', 'InterB');
        const q = t - s.wt(7, 'cancels'); if (q >= 0) { const z = q < .12 ? lerp(2.2, 1, q / .12) : 1; g.save(); g.translate(W / 2, H * .5); g.rotate(-.3); g.scale(z, z); g.fillStyle = '#e0252f'; g.fillRect(-W * .46, -H * .075, W * .92, H * .15); tx('CANCELLED', 0, 4, W * .17, '#fff', 'Anton', W * .8); g.restore(); }
      }, 2.15, 2.05, -1.3, -.18, { dyn: 1, res: 400 });
      s.add(poster, rod([2.15, 0, -1.34], [2.15, 1.3, -1.34], .05, '#3a2a22'));
      // his stall: counter, striped canopy behind the board, the chalkboard
      s.add(R(1.5, .85, .55, '#8a5a34', 0, 0, .15, .03), B(1.62, .07, .66, '#b98552', 0, .85, .15), sign('GIG TICKETS', 1.25, .34, { bg: '#ffd23f', c: '#1b1626', font: 'Anton' }, 0, .48, .45));
      s.add(...[-1, 1].map(q => rod([q * 1.22, 0, -.95], [q * 1.22, 4.3, -.95], .055, '#5a3a24')), awning(2.6, '#2f7f86').at(0, 4.28, -.78));
      const bd = texq(2.2, 2.0, chalkboard(s), 0, 3.05, -.9, 0, { dyn: 1, res: 460 }); s.add(bd, B(2.34, 2.14, .06, '#7a5236', 0, 1.98, -.95));
      // the fishmongers either side
      s.add(iceTray(-2.15, -.1, 1).ry(.25), iceTray(-1.95, -1.7, 2), iceTray(2.3, .5, 3).ry(-.35), awning(1.5, '#b5283a').at(-2.3, 2.6, -1.9), ...[-1, 1].map(q => rod([-2.3 + q * .7, 0, -2.3], [-2.3 + q * .7, 2.6, -2.3], .04, '#5a3a24')));
      for (const [x, z] of [[-2.9, .9], [-3.2, -.9], [2.7, -.5]]) s.add(R(.5, .34, .4, '#a9793f', x, 0, z, .03), R(.46, .3, .38, '#b98a4c', x + .06, .34, z, .03));
      s.add(iceTray(-1.55, 1.95, 4).ry(.3), iceTray(1.55, 2.05, 5).ry(-.3));
      // tickets: one handed each way, then a heap
      const tA = ticket(), tB = ticket(); s.add(tA, tB);
      const rr_ = rng('heap'); const heap = N(24, i => { const m = ticket(); m.at(-.55 + rr_() * 1.1, .925 + i * .011, .02 + rr_() * .3).ry(rr_() * 3); s.add(m); return m; });
      // the sellers who rush in when the band cancels
      const rush = N(9, i => { const q = i % 2 ? 1 : -1, row = Math.floor(i / 2); const b = s.extra(['s2 h:crop/brown t:hoodie/teal l:char', 's5 h:bun/black t:sweater/orange l:navy', 's3 h:mop/chest t:hoodie/slate l:black', 's7 h:afro/black t:vest/purple/black l:char'][i % 4], q * 5, .9, q * -90, { act: 'still' }); b.to = [q * (.92 + (row % 3) * .36), .72 + (row % 3) * .42 + (row > 2 ? .3 : 0)]; b.from = q * (4 + row * .4); b.q = q; return b; });
      // the whole trade: a much bigger market, every stall with a ticking price
      const X0 = 40; s.add(PR.floor(30, 30, '#5f5c66').at(X0, 0, -8));
      const tags = N(6, k => (g, W, H, t) => { const q = rng('p' + k + '_' + Math.floor(t * (7 + k))); const b = 90 + Math.floor(q() * 900) / 100; g.fillStyle = '#14241f'; g.fillRect(0, 0, W, H); const tx = pen(g); tx(b.toFixed(2), W * .5, H * .28, H * .42, GRN, 'Mono', W * .9); tx((b + .02 + Math.floor(q() * 4) / 100).toFixed(2), W * .5, H * .73, H * .42, RED, 'Mono', W * .9); });
      for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) { const x = X0 - 4.4 + i * 2.2 + (j % 2) * .5, z = 1 - j * 2.5, c = ['#b5283a', '#2f7f86', '#e3a12e', '#2a54e8'][(i + j) % 4]; s.add(R(1.3, .7, .6, '#8a5a34', x, 0, z, .03), awning(1.5, c).at(x, 1.95, z - .2), ...[-1, 1].map(q => rod([x + q * .7, 0, z - .6], [x + q * .7, 1.95, z - .6], .035, '#5a3a24')), texq(.9, .62, tags[(i * 7 + j) % 6], x, 1.33, z - .1, 0, { dyn: 1, glow: 1, res: 190 }), fish('#9db4c4').at(x - .3, .76, z + .1), fish('#e8836a').at(x + .3, .76, z + .12)); }
      const total = texq(4.4, 1.9, (g, W, H, t) => {
        const tx = pen(g); g.fillStyle = '#0d1430'; g.fillRect(0, 0, W, H); g.strokeStyle = '#ffd23f'; g.lineWidth = 12; g.strokeRect(6, 6, W - 12, H - 12);
        const q = cl((t - s.wt(9, 'millions')) / 1.6); tx('TRADES A DAY', W * .5, H * .17, H * .15, '#c9d2ff', 'InterX', W * .9); tx(q >= 1 ? 'MILLIONS' : q > 0 ? Math.round(q * q * 999999).toLocaleString('en-GB') : '0', W * .5, H * .47, H * .34, '#fff', 'Mono', W * .9);
        if (t >= s.wt(9, 'fractions')) tx('each in a fraction of a second', W * .5, H * .8, H * .15, '#ffd23f', 'InterX', W * .92);
      }, X0, 4.6, -3.5, 0, { dyn: 1, glow: 1, res: 260 });
      const firm = sign('OPTIVER', 3.2, .9, { bg: '#ffffff', c: '#111111', font: 'Anton' }, X0, 6.15, -3.5); s.add(total, firm, ...[-1, 1].map(q => rod([X0 + q * 2.0, 0, -3.6], [X0 + q * 2.0, 5.6, -3.6], .07, '#3a2a22')));

      s.cam('bd', [0, 2.7, 5.55], [0, 2.52, -.9], 36); s.cam('bdc', [.25, 2.9, 4.9], [0, 2.62, -.9], 36);
      s.cam('trade', [0, 2.9, 7.9], [0, 2.3, -.4], 36); s.cam('post', [.8, 2.0, 3.6], [2.15, 1.7, -1.3], 40);
      s.cam('rush', [.2, 3.6, 8.2], [0, 1.65, 0], 38); s.cam('air', [X0 + .5, 7.8, 13.4], [X0, 3.1, -4], 46);
      s.cams.wide = { eye: [-.6, 3.3, 10.4], look: [.35, 2.25, -1], fov: 44 };
      s.mark('buyA', -1.12, .62, 112); s.mark('sellB', 1.12, .62, -112); s.mark('outA', -4.4, .8, -90); s.mark('outB', 4.4, .8, 90);
      return (t, c) => {
        // fan A sells him a ticket, fan B buys it
        const hand = (m, t0, t1, a, b) => { const u = cl((t - t0) / Math.max(.2, t1 - t0)); m.visible = t >= t0 - 1.2 && t < s.wt(7, 'danger'); m.position.set(lerp(a[0], b[0], eio(u)), lerp(a[1], b[1], eio(u)) + .25 * sin(PI * u), lerp(a[2], b[2], eio(u))); };
        hand(tA, s.wt(6, 'sells'), s.wt(6, 'ninety'), [-.92, 1.05, .66], [-.28, .93, .3]);
        hand(tB, s.wt(6, 'buys'), s.wt(6, 'hundred'), [-.28, .93, .3], [.92, 1.05, .66]); if (t < s.wt(6, 'buys')) tB.visible = false; else tA.visible = false;
        const n = t < s.wt(7, 'sells') ? 0 : Math.floor((t - s.wt(7, 'sells')) / .07); heap.forEach((m, i) => m.visible = i < n && t < s.wt(9));
        rush.forEach((b, i) => { const q = cl((t - s.wt(7, 'everyone#2') - i * .07) / .8); b.visible = q > 0 && t < s.wt(8); b.position.x = lerp(b.from, b.to[0], eo(q)); b.position.z = b.to[1]; b.position.y = q < 1 ? .05 * abs(sin(q * 16)) : .03 * abs(sin(t * 9 + i)); b.rotation.y = q < 1 ? b.q * -PI / 2 : b.q * -2.2; });
      };
    },
    shots: `
1 wide | jk:smile | #gull:.5 ; #splash:.3
2 cam bd static | jk:smile+rest | #chalk@two ; #chalk@buy ; #chalk@sell
3 wide push | jk:happy+wave | #gull:.4
.@guy cu jk | jk:grin+megaphone | #whoosh
4 cam bd static | jk:grin+megaphone | #chalk@ninety ; #chalk@hundred
5 cam bdc static | jk:smug+present | #chalk@bid ; #chalk@ask ; #chalk@gap ; #ding@spread
6 cam trade static | fa:walk>buyA~.9, jk:happy+offer | #coin@ninety
.@Another cam trade static | fb:walk>sellB~.8, fa:happy+hold | #cash@hundred
.@made cam bdc static | jk:proud+hips | #right@ten ; #ding@never
7 cam bd static | jk:worry+rest, fa:at>outA, fb:at>outB | #chalk@danger
.@If cam post static | - | #stamp@cancels ; #wrong:.5@cancels
.@everyone#2 cam rush static | jk:shock+headhold | #gasp@everyone#2 ; #cards@sells ; #crowd:.6@sells
.@And cam bd static | jk:cry+headhold | #chalk@stuck
8 cam bd static | jk:focus+think | #chalk@tight ; #slideup@wide ; #ding@surprises
9 cam air push | - | #whoosh ; #count@millions ; #count@trades ; #ding@fractions
`,
  }),
};
