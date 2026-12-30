// LT03 variance: two archers on a castle range. Same average (the bullseye), very different spreads; a parchment under each target keeps the working.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, poly, rod, tube, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, shade, THREE } = K;

const TX = [-.86, .86], TY = 3.45, TZ = -2, RAD_ = .72, AMT = ['£1', '£100'], DX = [.15, .52];

// the target face: bet 0 or 1. Squares on the distances appear at "square", the typical swing at the square root
const face = (s, b) => (g, W, H, t) => {
  const u = W / (2 * RAD_), cx = W / 2, cy = H / 2, on = (n, w) => t >= s.wt(n, w);
  g.clearRect(0, 0, W, H);
  ['#f6f1e4', '#2c2c34', '#3b86c8', '#d8453c', '#f2c02e'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(cx, cy, u * RAD_ * [1, .84, .66, .46, .07][i], 0, TAU); g.fill(); });
  g.fillStyle = '#fff'; g.fillRect(cx - u * RAD_, cy - 3, 2 * u * RAD_, 6);
  const d = DX[b] * u;
  if (on(6, 'square')) for (const q of [-1, 1]) { g.fillStyle = 'rgba(255,230,90,.55)'; g.strokeStyle = '#1b1626'; g.lineWidth = 6; const x = q < 0 ? cx - d : cx; g.fillRect(x, cy, d, d); g.strokeRect(x, cy, d, d); }
  const tag = (str, x, y, size, bg) => { g.font = `${size}px InterX`; const w = g.measureText(str).width + size * .5; g.fillStyle = bg; rr(g, x - w / 2, y - size * .66, w, size * 1.32, size * .3); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 2); };
  const show = [on(3, 'pound'), on(4, 'hundred')][b];
  if (show) { const lx = b ? d : .27 * u; if (on(3, 'Tails')) tag('−' + AMT[b], cx - lx, cy - u * .34, u * .14, '#c22f2f'); tag('+' + AMT[b], cx + lx, cy - u * .34, u * .14, '#1f7a45'); }
  tag('£0', cx, cy - u * .59, u * .11, '#1b1626');
};

const scroll = (s, b) => (g, W, H, t) => {
  const k = W / 640; g.scale(k, k); g.fillStyle = '#f3e3bd'; g.fillRect(0, 0, 640, 500); g.strokeStyle = '#8a5a2a'; g.lineWidth = 18; g.strokeRect(9, 9, 622, 482);
  const on = (n, w) => t >= s.wt(n, w);
  const tx = (str, y, size, c = '#3b2417', font = 'InterX') => { fit(g, str, 590, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, 320, y); };
  const row = (y, c) => { g.fillStyle = c; g.fillRect(26, y - 47, 588, 94); };
  if (on(3, 'Heads') && !b || b && on(4, 'hundred')) { tx('heads +' + AMT[b], 55, 62, '#1f7a45'); if (b || on(3, 'Tails')) tx('tails −' + AMT[b], 125, 62, '#c22f2f'); }
  else tx(b ? 'BET TWO' : 'BET ONE', 90, 84, '#8a5a2a', 'Anton');
  if (on(5, 'nothing')) tx('average: £0', 208, 66);
  if (on(6, 'far')) tx(on(6, 'square') ? `${b ? '100' : '1'}² = ${b ? '10,000' : '1'}` : `${AMT[b]} from £0`, 290, 68, '#3b2417', 'Mono');
  if (on(7, b ? 'ten' : 'one#2')) { row(378, '#ffd23f'); tx('VARIANCE ' + (b ? '10,000' : '1'), 380, 76, '#1b1626', 'Anton'); }
  if (on(8, 'root')) { const v = on(8, b ? 'hundred' : 'One'); tx(v ? 'swing: √ = ' + AMT[b] : '√ ...', 455, 62, '#24346b'); }
};

export default {
  LT03: lesson('LT03', 'WHAT IS A\nMARKET MAKER?', {
    mood: 'day', music: 'folk*.8', capY: 1605, look: { key: [1.25, 1.12, .95], exp: 1.05 },
    end: { mode: 'prob', who: 'a,b', arm: ['cheer', 'present'] }, stk: { qs: [['A coin flip wins or loses £100. The typical swing?', ['£0', '£10', '£100', '£10,000'], 2]] },
    cast: { a: ['s2 h:pony/ginger t:vest/forest/cream l:brown f:brown hat:flat/forest', -.8, 1.45, 176, { to: 't1' }], b: ['s4 h:mop/black t:vest/wine/cream l:char f:brown hat:flat/brown beard:dark', .8, 1.45, 184, { to: 't2' }] },
    set(s) {
      // the castle
      const stone = ['#a9a49a', '#989389', '#b6b0a4'];
      s.add(PR.floor(20, 16, '#6f9a45').at(0, 0, -1), B(2.6, .02, 9, '#c2a878', 0, .002, 0), B(14, 3.0, .5, '#a9a49a', 0, 0, -5.4), ...N(19, i => B(.45, .45, .5, '#a9a49a', -6.3 + i * .7, 3.0, -5.4)), ...N(60, i => { const r = rng('bk' + i); return B(.34 + r() * .2, .16, .03, stone[i % 3 === 0 ? 1 : 2], -6 + r() * 12, .2 + r() * 2.6, -5.14); }));
      for (const q of [-1, 1]) s.add(G(C(.95, 1.05, 5.2, '#b6b0a4', 0, 0, 0, 14), ...N(8, i => { const a = i / 8 * TAU; return B(.34, .4, .34, '#b6b0a4', cos(a) * .82, 5.2, sin(a) * .82); }), C(0, .9, 1.5, '#8a3a32', 0, 5.6, 0, 14), rod([0, 7.0, 0], [0, 8.0, 0], .025, '#555'), poly([[0, 0], [.7 * -q, -.2], [0, -.4]], .02, q < 0 ? '#d8453c' : '#3b86c8', 0, 8.0, 0), B(.22, .6, .1, '#2a2430', 0, 3.2, .98)).at(q * 4.0, 0, -5.3), PR.tree(q * 3.0, -3.8, { h: 2.0 }), ...N(3, i => R(.7, .42, .5, '#d9b85a', q * (2.3 + i * .18), 0, -1.2 + i * .75, .1).ry(q * .4 * i)));
      s.add(PR.cloud(-3.5, 7.6, -11, 1.4), PR.cloud(3.2, 8.6, -12, 1.1));
      const banner = sign('VARIANCE: how far things SWING\nfrom the average', 3.4, .9, { bg: '#24346b', c: '#fff', font: 'InterX', pad: .08 }, 0, 5.3, -2.6); s.add(banner, ...[-1, 1].map(q => rod([q * 1.8, 0, -2.65], [q * 1.8, 5.8, -2.65], .05, '#6b4226')));
      // the two targets, their names and their working
      for (const b of [0, 1]) {
        const x = TX[b];
        s.add(D(RAD_ + .06, '#c8a86a', x, TY, TZ - .05, 32), texq(2 * RAD_, 2 * RAD_, face(s, b), x, TY, TZ, 0, { dyn: 1, cut: true, res: 420 }), ...[-1, 1].map(q => rod([x + q * .62, 0, TZ - .25], [x + q * .2, TY - .3, TZ - .12], .045, '#6b4226')), rod([x, 0, TZ - .9], [x, TY, TZ - .15], .045, '#6b4226'));
        s.add(sign(b ? 'BET TWO  ±£100' : 'BET ONE  ±£1', 1.6, .34, { bg: b ? '#8a2432' : '#1f5a45', c: '#fff', font: 'InterX', pad: .08 }, x, 4.43, TZ + .02), texq(1.62, 1.27, scroll(s, b), x, 2.02, TZ + .1, 0, { dyn: 1, res: 420 }));
        s.mark('t' + (b + 1), x, TZ, 0, TY - 1.55);
      }
      // bows
      for (const q of [-1, 1]) s.add(G(tube([[0, -.55, 0], [0, -.3, -.2], [0, 0, -.26], [0, .3, -.2], [0, .55, 0]], .024, '#8a5a2a'), rod([0, -.55, 0], [0, .55, 0], .005, '#f4f1ec')).at(q * .72, 1.35, .9).rz(q * .22));
      // arrows: [time, bet, side, height] — heads lands right of the average, tails left
      const r = rng('lt03'); const A = [];
      const shot = (at, b, side) => A.push([at, b, side, (r() - .5) * (b ? .6 : .36), (r() - .5) * (b ? .12 : .06)]);
      shot(s.wt(3, 'Heads'), 0, 1); shot(s.wt(3, 'Tails'), 0, -1); [1, -1, 1, -1].forEach((q, i) => shot(s.wt(3, 'lose') + i * .22, 0, q));
      shot(s.wt(4, 'hundred'), 1, 1); shot(s.wt(4, 'either'), 1, -1); [1, -1, 1, -1].forEach((q, i) => shot(s.wt(4, 'way') + .2 + i * .22, 1, q));
      const UP = new THREE.Vector3(0, 0, 1);
      const arrows = A.map(([at, b, side, dy, jx]) => {
        const col = side > 0 ? '#35c46a' : '#ff5a4a';
        const m = G(rod([0, 0, 0], [0, 0, .5], .016, '#e8d0a0'), S(.038, col + '!', 0, 0, .01, 1), ...[0, 1, 2].map(i => poly([[0, 0], [.09, .06], [.09, .14], [0, .12]], .008, col, 0, 0, 0).rx(PI / 2).at(0, 0, .5).rz(i * TAU / 3))); s.add(m);
        const from = new THREE.Vector3(TX[b] < 0 ? -.72 : .72, 1.4, .75), to = new THREE.Vector3(TX[b] + (process.env.VARY === 'mirror' ? -1 : 1) * (side * DX[b] + jx), TY + dy, TZ + .03), dir = from.clone().sub(to).normalize();
        m.quaternion.setFromUnitVectors(UP, dir);
        return { m, at, from, to };
      });
      // the coin
      const coin = G(C(.3, .3, .07, '#ffd23f', 0, -.035, 0, 24), texq(.42, .42, (g, W, H) => { g.fillStyle = '#ffd23f'; g.fillRect(0, 0, W, H); g.fillStyle = '#8a6410'; g.font = `${H * .8}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('£', W / 2, H * .55); }, 0, .038, 0, 0, {}).rx(-PI / 2)); s.add(coin);
      s.cam('both', [0, 3.25, 6.6], [0, 2.62, -2], 40); s.cam('one', [TX[0] + .1, 3.35, 4.7], [TX[0], 2.82, -2], 40); s.cam('two', [TX[1] - .1, 3.35, 4.7], [TX[1], 2.82, -2], 40);
      s.cams.wide = { eye: [1.4, 3.7, 10.2], look: [0, 3.0, -2], fov: 44 };
      return (t, c) => {
        banner.visible = t < s.wt(3);
        for (const a of arrows) { const u = cl((t - a.at + .3) / .3); a.m.visible = u > 0; a.m.position.lerpVectors(a.from, a.to, u); if (u >= 1) a.m.position.z += .012 * sin((t - a.at) * 40) * Math.exp(-(t - a.at) * 7); }
        let q = -1; for (const at of [s.wt(3, 'Flip'), s.wt(4, 'Same')]) if (t >= at) q = t - at;
        coin.visible = q >= 0 && q < 1.7; if (coin.visible) { const u = cl(q / 1.0); coin.position.set(0, 4.75 + .75 * sin(u * PI), -1.6); coin.rotation.set(u * 5 * TAU + PI / 2, 0, 0); }
      };
    },
    shots: `
1 wide | a:smile+point>t1, b:smile+point>t2
2 wide push | - | #gull:.4
.@swing cam both static | - | #whoosh
3 cam both static | a:focus, b:neutral | #coin@Flip
.@Heads cam one static | - | #swish@Heads ; #thud@Heads ; #swish@Tails ; #thud@Tails ; #clack@lose
4 cam both static | b:focus | #coin@Same
.@hundred cam two static | - | #swish@hundred ; #thud@hundred ; #swish@either ; #thud@either ; #clack@way
5 cam both static | a:flat, b:shock | #ding@nothing ; #wrong:.4@same
6 cam both static | a:smile, b:focus | #tick@far ; #chalk@square
7 cam one static | - | #ding@one#2
.@For#2 cam two static | - | #boom:.6@ten
8 cam both static | a:smug, b:sus | #chalk@root ; #right@One ; #right@hundred
9 cu b push | b:sus+chin | #tick
.@They cam two static | - | #heart@hurt
`,
  }),
};
