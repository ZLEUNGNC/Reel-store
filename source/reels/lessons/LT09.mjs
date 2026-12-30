// LT09 options: an old share shop. The share's price card rides up and down a brass rail past a red bar at £110 (your fixed price);
// a long till receipt keeps the working; a blind pulls down to draw the profit of a call.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, lathe, texq, sign, N, rng, fit, rr, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const RX = -.56, PY = p => 1.3 + (p - 80) / 60 * 2.0;   // the price rail: height of £p

// marks: the moments the receipt changes
const MARKS = [[2, 'right'], [2, 'fixed'], [2, 'duty'], [3, 'share'], [3, 'two'], [3, 'ten'], [3, 'month'], [4, 'thirty'], [4, 'buy'], [4, 'twenty'], [4, 'Minus'], [4, 'eighteen'], [5, 'ninety'], [5, 'use'], [5, 'two'], [5, 'all'], [7, 'call'], [7, 'buy'], [8, 'Pricing'], [8, 'expected'], [8, 'part']];

const pen = g => (str, x, y, size, c = '#2a2118', font = 'Type', max = 540, al = 'center') => { fit(g, str, max, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, x, y); };

const receipt = s => (g, W, H, t) => {
  g.scale(W / 600, W / 600); const tx = pen(g), on = (n, w) => t >= s.wt(n, w);
  g.fillStyle = '#fdf8ea'; g.fillRect(0, 0, 600, 1225);
  const dash = y => { g.strokeStyle = '#8a7a60'; g.lineWidth = 4; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(24, y); g.lineTo(576, y); g.stroke(); g.setLineDash([]); };
  const bar = (y, h, c) => { g.fillStyle = c; rr(g, 18, y - h / 2, 564, h, 16); g.fill(); };
  tx('MARKET ST. SHARE SHOP', 300, 48, 42, '#6a5a40'); dash(92);
  if (on(8, 'Pricing')) {
    tx('WHAT IS IT', 300, 190, 80, '#2a2118', 'InterX'); tx('WORTH TODAY?', 300, 285, 80, '#2a2118', 'InterX'); dash(360);
    if (on(8, 'expected')) { bar(465, 150, '#ffe08a'); tx('EXPECTED', 300, 430, 70, '#14261c', 'InterX'); tx('VALUE', 300, 503, 70, '#14261c', 'InterX'); }
    if (on(8, 'part')) { tx('from PART 1', 300, 600, 62, '#1f6b42', 'InterX'); dash(660); tx('toy example:', 300, 715, 46, '#6a5a40'); tx('1 time in 10: worth £20', 300, 795, 52); tx('9 times in 10: £0', 300, 870, 52); tx('(20 + 0×9) ÷ 10 = £2', 300, 975, 58, '#1f6b42', 'InterX'); }
    return;
  }
  if (!on(3, 'share')) {
    tx('AN OPTION', 300, 210, 100, '#2a2118', 'InterX');
    if (on(2, 'right')) { tx('the', 300, 340, 64); tx('RIGHT', 300, 460, 170, '#1f6b42', 'Anton'); tx('to buy or sell', 300, 590, 62); }
    if (on(2, 'fixed')) tx('at a fixed price', 300, 680, 62);
    if (on(2, 'duty')) { dash(770); tx('never the', 300, 850, 64); tx('DUTY', 300, 975, 170, '#c8202f', 'Anton'); }
    return;
  }
  const row = (a, b, y, c) => { tx(a, 36, y, 48, '#2a2118', 'Type', 340, 'left'); tx(b, 566, y, 58, c || '#2a2118', 'InterX', 200, 'right'); };
  row('share today', '£100', 145);
  if (on(3, 'two')) row('option costs', '£2', 215, '#c8202f');
  if (on(3, 'ten')) row('lets you buy at', '£110', 285, '#c8202f');
  if (on(3, 'month')) row('any time for', '1 month', 355);
  if (on(4, 'thirty')) { dash(415); tx('IF IT HITS £130', 300, 470, 56, '#1f6b42', 'InterX'); }
  if (on(4, 'buy')) row('buy at £110', '', 540);
  if (on(4, 'twenty')) row('worth £130: gain', '+£20', 610, '#1f6b42');
  if (on(4, 'Minus')) row('what you paid', '−£2', 680, '#c8202f');
  if (on(4, 'eighteen')) { bar(765, 86, '#bdf0c8'); tx('UP £18', 300, 768, 74, '#0f4a2a', 'InterX'); }
  if (on(5, 'ninety')) { dash(840); tx('IF IT FALLS TO £90', 300, 895, 52, '#c8202f', 'InterX'); }
  if (on(5, 'use')) row('don’t use it', '£0', 970);
  if (on(5, 'two')) row('what you paid', '−£2', 1040, '#c8202f');
  if (on(5, 'all')) { bar(1135, 92, '#ffd0c8'); tx('LOSE £2. ALL.', 300, 1138, 66, '#8a1620', 'InterX'); }
};

// the blind: profit against the share price at the end
const blind = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const tx = pen(g), on = (n, w) => t >= s.wt(n, w);
  g.fillStyle = '#f3e7c6'; g.fillRect(0, 0, 1000, 1010); g.strokeStyle = '#6b4a22'; g.lineWidth = 14; g.strokeRect(7, 7, 986, 996);
  if (on(7, 'call')) { g.fillStyle = '#14261c'; g.fillRect(14, 14, 972, 190); tx('THIS IS A “CALL”', 500, 70, 80, '#ffd96a', 'InterX', 940); if (on(7, 'buy')) tx('the right to BUY', 500, 155, 74, '#fff', 'InterX', 940); }
  else tx('YOUR PROFIT', 500, 105, 96, '#2a2118', 'Anton', 940);
  const X = p => 130 + (p - 80) / 60 * 780, Y = v => 760 - v * 21;
  g.strokeStyle = '#6a5a40'; g.lineWidth = 6; g.beginPath(); g.moveTo(X(80), 240); g.lineTo(X(80), 850); g.stroke(); g.beginPath(); g.moveTo(X(80), Y(0)); g.lineTo(X(140), Y(0)); g.stroke(); tx('£0', 70, Y(0), 46, '#6a5a40', 'InterX', 100);
  for (const p of [90, 110, 130]) tx('£' + p, X(p), 885, 56, p === 110 ? '#c8202f' : '#2a2118', 'InterX', 200); tx('share price at the end', 500, 955, 52, '#6a5a40', 'Type', 900);
  const q = cl((t - s.wt(6)) / Math.max(.8, s.wt(6, 'lose') - s.wt(6))), pt = 80 + 60 * q;
  g.strokeStyle = '#1f6b42'; g.lineWidth = 20; g.lineJoin = 'round'; g.beginPath(); g.moveTo(X(80), Y(-2)); g.lineTo(X(Math.min(pt, 110)), Y(-2)); if (pt > 110) g.lineTo(X(pt), Y(pt - 112)); g.stroke();
  const dot = (p, v, c, lab, dx, dy) => { g.fillStyle = c; g.beginPath(); g.arc(X(p), Y(v), 24, 0, TAU); g.fill(); tx(lab, X(p) + dx, Y(v) + dy, 64, c, 'InterX', 240); };
  if (q >= 1) { dot(130, 18, '#1f6b42', '+£18', -130, -10); dot(90, -2, '#c8202f', '−£2', 0, -66); }
  if (on(6, 'lose')) { g.strokeStyle = '#c8202f'; g.lineWidth = 6; g.setLineDash([20, 14]); g.beginPath(); g.moveTo(X(80), Y(-2) + 24); g.lineTo(X(140), Y(-2) + 24); g.stroke(); g.setLineDash([]); }
  if (on(6, 'paid')) { rr(g, 150, 250, 420, 150, 22); g.fillStyle = '#c8202f'; g.fill(); tx('MOST YOU', 360, 290, 54, '#fff', 'InterX', 390); tx('CAN LOSE: £2', 360, 357, 62, '#fff', 'InterX', 390); }
};

export default {
  LT09: lesson('LT09', 'WHAT IS\nA PUT?', {
    mood: 'warm', music: 'bossa*.75', look: { key: [1.32, 1.12, .9], sky: [.5, .46, .52], exp: 1.08, bloom: .35 },
    end: { mode: 'market', who: 'buy,bro', arm: ['present', 'cheer'] }, stk: { q: 'A £110 call, share ends at £130. Its value?', b: 19, k: 21, unit: '£' },
    cast: { bro: ['s1 h:side/grey t:vest/forest/white/red l:char mo:grey g:round', 1.4, .05, -34, { to: 'buy' }], buy: ['s5 h:long/chest t:sweater/rust l:navy lash', -1.38, 1.05, 48, { to: 'bro' }] },
    set(s) {
      s.add(PR.floor(12, 10, '#6b4528').at(0, 0, 0), ...N(17, i => B(.02, .004, 10, '#54341e', -4.8 + i * .6, .001, 0)), B(10, 5.4, .14, '#1f4a48', 0, 0, -.82), B(10, .12, .18, '#c9a24a', 0, .98, -.8), ...N(15, i => B(.05, .96, .05, '#17393a', -4.2 + i * .6, 0, -.74)), B(10, .12, .18, '#c9a24a', 0, 3.72, -.8));
      // shop window on the left, door on the right, ledgers and a clock
      s.add(PR.win(-2.55, 1.3, -.72, 0, { w: 1.5, h: 1.8, city: 1, f: '#c9a24a' }), sign('SHARES', 1.1, .26, { bg: '#10201c', c: '#ffd96a', font: 'Serif' }, -2.55, 3.38, -.68), PR.door(2.15, 0, -.72, 0, { w: 1.0, h: 2.6, c: '#5a2a1c', glass: 1 }), PR.shelf(3.6, -.55, { w: 1.1, h: 3.0, pal: ['#6e1f35', '#24346b', '#1f4a34', '#5b4a3a'] }), PR.clock(2.65, 3.2, -.72, { r: .24 }));
      s.add(sign('THE SHARE SHOP', 1.9, .3, { bg: '#10201c', c: '#ffd96a', font: 'Serif', pad: .1 }, 0, 4.05, -.68));
      for (const q of [-1, 1]) s.add(rod([q * 1.15, 3.95, -.74], [q * 1.15, 3.72, -.45], .015, '#c9a24a'), S(.085, '#fff1c0!', q * 1.15, 3.66, -.45, 1));
      // the price rail
      s.add(R(1.0, 2.34, .07, '#10201c', RX, 1.11, -.71, .05), ...[-1, 1].map(q => rod([RX + q * .2, 1.14, -.62], [RX + q * .2, 3.42, -.62], .018, '#d9a92f')));
      for (let p = 80; p <= 140; p += 10) s.add(B(.82, .008, .01, '#4f7468', RX, PY(p), -.668));
      for (const p of [90, 100, 130]) s.add(sign('£' + p, .2, .12, { bg: '#10201c', c: '#cfe8dc', font: 'InterX', d: 0, pad: .05 }, RX - .39, PY(p) + .07, -.655));
      const strike = G(B(.98, .045, .08, '#ff4a4a', 0, -.022, 0), sign('YOUR PRICE £110', .7, .15, { bg: '#c8202f', c: '#fff', font: 'InterX', d: .02, pad: .08 }, .06, .11, .07)).at(RX, PY(110), -.6); s.add(strike); strike.visible = false;
      const card = texq(.56, .36, (g, W, H, t) => { const tx = pen(g), p = priceAt(t); g.fillStyle = '#fff8e2'; g.fillRect(0, 0, W, H); g.strokeStyle = '#a5741f'; g.lineWidth = H * .06; g.strokeRect(H * .05, H * .05, W - H * .1, H * .9); tx('1 SHARE', W / 2, H * .24, H * .22, '#6a4a14', 'Serif', W * .84); tx('£' + p, W / 2, H * .65, H * .55, p > 100 ? '#0f6a32' : p < 100 ? '#c8202f' : '#2a2118', 'InterX', W * .9); }, RX, PY(100), -.53, 0, { res: 500, em: .2, key: t => priceAt(t) }); s.add(card);
      // the receipt, out of a brass slot
      s.add(texq(1.0, 2.04, receipt(s), .53, 2.32, -.66, 0, { res: 480, em: .12, key: t => { let n = 0; for (const [l, w] of MARKS) if (t >= s.wt(l, w)) n++; return n; } }), R(1.14, .12, .14, '#c9a24a', .53, 3.34, -.66, .04));
      // the blind
      const bl = G(texq(2.16, 2.18, blind(s), 0, -1.09, 0, 0, { res: 420, em: .15, dyn: 1 }), R(2.3, .08, .08, '#6b4a22', 0, -2.24, 0, .03)).at(0, 3.45, -.44); s.add(bl, R(2.36, .14, .16, '#6b4a22', 0, 3.43, -.5, .05)); bl.visible = false;
      // counter
      s.add(R(2.5, .9, .6, '#5a2a1c', 0, 0, .3, .03), R(2.66, .08, .76, '#8a4a2c', 0, .9, .3, .02), ...N(4, i => R(.48, .56, .04, '#6e3624', -.9 + i * .6, .17, .61, .02)), rod([-1.3, .86, .72], [1.3, .86, .72], .02, '#d9a92f'));
      s.add(lathe([[.13, 0], [.12, .06], [.07, .12], [.02, .14]], '#d9a92f', .98, .98, .38, 16), S(.022, '#d9a92f', .98, 1.14, .38, 0), PR.lampD(-1.02, .98, .2, { c: '#1f4a34' }));
      const ticket0 = G(R(.46, .25, .016, '#ffd23f', 0, -.125, 0, .006), texq(.43, .22, (g, W, H) => { const tx = pen(g); g.fillStyle = '#ffd23f'; g.fillRect(0, 0, W, H); g.strokeStyle = '#6a4a14'; g.lineWidth = H * .04; g.setLineDash([H * .09, H * .06]); g.strokeRect(H * .06, H * .06, W - H * .12, H * .88); tx('OPTION TO BUY', W / 2, H * .28, H * .2, '#3b2a08', 'InterX', W * .85); tx('£110', W / 2, H * .6, H * .38, '#3b2a08', 'Anton', W * .85); tx('1 MONTH', W / 2, H * .85, H * .14, '#3b2a08', 'InterX', W * .85); }, 0, 0, .011, 0, { res: 700, em: .2 })); const ticket = G(ticket0); s.add(ticket); ticket0.scale.setScalar(1.35);
      const paid = N(2, i => { const c = PR.coin(.075, '£1'); s.add(c); return c; });
      const cert = G(R(.5, .34, .016, '#fff8e2', 0, -.17, 0, .006), sign('1 SHARE', .44, .26, { bg: '#fff8e2', c: '#6a4a14', font: 'Serif', d: 0 }, 0, 0, .012)); s.add(cert);
      const bin = G(C(.13, .1, .24, '#3a3d48', 0, 0, 0, 14, { ds: true }), T(.13, .012, '#c9ccd4', 0, .24, 0, 18).rx(PI / 2)).at(-.78, .98, .42); s.add(bin);

      const path = [[0, 100], [s.wt(4, 'shoots'), 100], [s.wt(4, 'thirty') + .15, 130], [s.wt(5, 'falls'), 130], [s.wt(5, 'ninety') + .15, 90], [s.wt(6), 90], [s.wt(6) + .4, 100]];
      const priceAt = t => { let k = 0; while (k + 1 < path.length && path[k + 1][0] <= t) k++; const a = path[k], b = path[k + 1]; if (!b) return a[1]; const u = eio((t - (b[0] - .9)) / .9); return Math.round(lerp(a[1], b[1], u)); };

      s.cam('bd', [0, 2.15, 6.0], [0, 1.86, -.4], 40);
      s.cam('rail', [-.7, 2.1, 3.7], [-.45, 1.98, -.6], 36);
      s.cam('till', [.35, 2.6, 7.2], [0, 1.5, .2], 42);
      s.cams.wide = { eye: [.5, 2.3, 8.0], look: [0, 1.9, -.3], fov: 42 };
      const move = (o, a, b, u, lift = .25) => { o.position.set(lerp(a[0], b[0], eio(u)), lerp(a[1], b[1], eio(u)) + lift * sin(cl(u) * PI), lerp(a[2], b[2], eio(u))); };
      return (t, c) => {
        const p = priceAt(t); card.position.y = PY(p);
        strike.visible = t >= s.wt(3, 'ten'); strike.scale.x = eo((t - s.wt(3, 'ten')) / .35) || .01;
        // the ticket: handed over at "option", used at "you buy at", a new one binned when the price falls
        const tk = t - s.wt(3, 'option'), used = t - s.wt(4, 'buy'), drop = t - s.wt(5, 'use');
        ticket.visible = tk >= 0 && !(used >= .5 && t < s.wt(5)) && !(drop > .5);
        if (drop >= 0) { move(ticket, [-.22, 1.13, .5], [-.78, 1.08, .42], drop / .5, .4); ticket.rotation.set(0, 0, drop * 3); ticket.scale.setScalar(lerp(1, .4, cl(drop / .5))); }
        else if (used >= 0 && t < s.wt(5)) { move(ticket, [-.22, 1.13, .5], [.7, 1.1, .2], used / .5); ticket.rotation.set(0, 0, 0); ticket.scale.setScalar(1); }
        else { move(ticket, [.7, 1.1, .2], [-.22, 1.13, .5], tk / .6); ticket.rotation.set(-.12, .1, 0); ticket.scale.setScalar(1); }
        // the two pounds cross the counter the other way
        paid.forEach((m, i) => { const u = (t - s.wt(3, 'pay') - i * .12) / .55; m.visible = u >= 0; move(m, [-.75, 1.06, .55], [.5 + i * .17, 1.06, .52], cl(u), .35); });
        // buying at £110: the share comes down the counter to the buyer
        const sh = t - s.wt(4, 'buy') - .35; cert.visible = sh >= 0 && t < s.wt(5); move(cert, [.75, 1.16, .2], [-.4, 1.16, .5], sh / .7);
        const d = t - s.wt(6), up = t - s.wt(8); const k = d >= 0 ? eo(d / .45) * (1 - eio(up / .4)) : 0; bl.visible = k > .01; bl.scale.y = Math.max(.01, k);
      };
    },
    shots: `
1 wide | bro:smile, buy:smile
2 wide long push | bro:smile+present | #bell
.@right cam bd static | - | #type@right ; #wrong:.4@duty
3 cam rail static | - | #ding@hundred
.@You cam till long push | buy:think+rest, bro:smile+give | #coin@pay ; #paper@option
.@buy cam bd static | - | #type@buy ; #chalk@ten
4 cam bd static | - | #slideup@shoots ; #ding@thirty
.@buy cam till static | buy:wow+rest | #paper@buy ; #cash@buy
.@worth cam bd static | - | #type@twenty ; #right@eighteen
5 cam bd static | - | #slide@falls ; #type@two ; #thud@all
.@just cam till static | buy:flat+shrug | #swish@use
.@lose cam bd static | - | #coin@two ; #thud@all
6 cam bd static | buy:happy+present | #swoop ; #ding@paid
7 cam bd static | - | #bell@call ; #right@buy
8 cam bd static | - | #type@Pricing ; #ding@expected ; #spark@one
`,
  }),
};
