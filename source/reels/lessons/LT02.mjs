// LT02 linearity of expectation: a house-party cloakroom. Ten coats on numbered hooks (two rows of five), the working on a board above them, guests in a queue.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, poly, rod, tube, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, shade } = K;

const COL = ['#e0383e', '#2f7bff', '#ffd23f', '#2f9d55', '#a04fd0', '#ff8a2a', '#ff6fae', '#22b8c0', '#e8e4da', '#8a5a34'];
const NOW = [4, 0, 8, 3, 9, 1, 5, 2, 6, 7];   // whose coat ends up on each hook after the random hand-back: only number 4 gets their own
const hook = i => ({ x: (i % 5 - 2) * .6, y: i < 5 ? 3.05 : 1.82 });
const coat = (c, n) => {   // hangs from its collar at 0,0
  const d = shade(c, .72);
  return G(T(.05, .012, '#c9ccd4', 0, .03, 0, 10), rod([-.19, -.12, 0], [0, -.02, 0], .012, '#c9ccd4'), rod([.19, -.12, 0], [0, -.02, 0], .012, '#c9ccd4'),
    poly([[-.19, -.1], [.19, -.1], [.23, -.84], [-.23, -.84]], .1, c, 0, 0, 0),
    ...[-1, 1].map(q => poly([[q * .17, -.11], [q * .27, -.2], [q * .3, -.68], [q * .21, -.69]], .08, d, 0, 0, .01)),
    poly([[-.09, -.09], [0, -.27], [.09, -.09]], .02, d, 0, 0, .065), B(.014, .5, .012, d, 0, -.8, .055),
    sign(String(n), .2, .2, { bg: '#fffdf7', font: 'InterX', pad: .06 }, 0, -.46, .09));
};

const board = s => (g, W, H, t) => {
  const k = W / 1000; g.scale(k, k);
  g.fillStyle = '#17352a'; g.fillRect(0, 0, 1000, 400); g.strokeStyle = '#c89a5a'; g.lineWidth = 16; g.strokeRect(8, 8, 984, 384);
  const on = (n, w) => t >= s.wt(n, w), line = n => t >= s.u[n - 1].s - .05 && (t < s.u[n] ?.s - .05 || n === s.u.length);
  const tx = (str, x, y, size, c = '#fff', font = 'InterX', maxW = 940) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const W_ = '#fdfbf2', Y = '#ffd23f', Gr = '#7dffa8', Rd = '#ff8a80';
  if (!on(3)) {
    tx('LINEARITY OF EXPECTATION', 500, 62, 56, Y, 'Anton');
    tx('average of the TOTAL', 500, 160, 76, W_); if (on(2, 'just')) tx('= total of the AVERAGES', 500, 260, 76, Gr);
    if (on(2, 'tangled')) tx('even when everything is tangled up', 500, 345, 42, Rd);
  } else if (!on(4)) {
    tx('10 guests · 10 coats', 500, 140, 90, W_, 'Anton'); if (on(3, 'random')) tx('HANDED BACK AT RANDOM', 500, 275, 90, Y, 'Anton');
  } else if (!on(5)) {
    tx('On average, how many get', 500, 120, 70, W_); tx('their OWN coat back?', 500, 230, 82, Y); if (on(4, 'own')) tx('number on the coat = number on the hook', 500, 330, 40, Gr);
  } else if (!on(6)) {
    tx('list every way they can go...', 500, 60, 46, W_);
    const step = Math.floor((t - s.wt(5)) * 9);
    for (let i = 0; i < 4; i++) { const r = rng('perm' + (step + i)), a = N(10, j => j + 1); for (let j = 9; j > 0; j--) { const q = Math.floor(r() * (j + 1)); [a[j], a[q]] = [a[q], a[j]]; } tx(a.join(' '), 500, 120 + i * 46, 38, i === 3 ? '#8fb7a4' : '#c9e8da', 'Mono'); }
    const q = cl((t - s.wt(5, 'There')) / Math.max(.6, s.wt(5, 'million') - s.wt(5, 'There'))); if (q > 0) tx(Math.round(3628800 * q * q).toLocaleString('en-GB') + ' ways', 500, 340, 80, Rd, 'Anton');
  } else if (!on(7)) {
    tx('ONE person at a time', 500, 80, 74, W_, 'Anton');
    if (on(6, 'one#2')) tx('chance of own coat: 1 in 10', 500, 200, 70, Y); if (on(6, "That's")) tx('= 0.1', 500, 320, 110, Gr, 'Mono');
  } else if (!on(9)) {
    const a = s.wt(7, 'all'), b = s.wt(7, 'times'), n = Math.floor(cl((t - a) / Math.max(.8, b - a)) * 10 + .001);
    tx('add up all ten people', 500, 62, 52, W_);
    tx(n ? N(n, () => '0.1').join('+') : '', 500, 145, 62, Y, 'Mono');
    if (on(7, "That's")) tx('10 × 0.1 = 1', 500, 260, 130, Gr, 'Mono'); else tx((n / 10).toFixed(1), 500, 260, 130, Gr, 'Mono');
    if (on(8, 'Averages')) tx('AVERAGES JUST ADD', 500, 352, 56, Y, 'Anton'); else if (on(8, 'coat')) tx('tangled up? it doesn’t matter', 500, 352, 46, Rd);
  } else if (!on(10)) {
    const row = (str, y, c) => tx(str, 500, y, 72, c, 'Mono');
    row('10 × 1/10 = 1', 75, W_); if (on(9, 'hundred')) row('100 × 1/100 = 1', 165, Y); if (on(9, 'million')) row('1,000,000 × 1/1,000,000 = 1', 255, Gr);
    if (on(9, 'always')) tx('ALWAYS ONE', 500, 345, 74, Y, 'Anton');
  } else {
    tx('3,628,800 ways to list', 500, 70, 50, '#8fb7a4'); g.fillStyle = Rd; if (on(10, 'turns')) g.fillRect(230, 68, 540, 7);
    if (on(10, 'one')) { tx('own coats = 10 × 0.1 = 1', 500, 200, 84, Gr, 'Mono'); tx('ONE LINE', 500, 322, 100, Y, 'Anton'); } else tx('a horrible question', 500, 220, 80, W_);
  }
};

export default {
  LT02: lesson('LT02', 'WHAT IS VARIANCE?', {
    mood: 'nightin', music: 'quirky*.6', capY: 1600, look: { key: [1.25, 1.1, .95], sky: [.5, .42, .55], exp: 1.12 },
    end: { mode: 'puzzle', who: 'h,g', arm: ['present', 'cheer'] }, stk: { q: 'Ten coats handed back at random. Average number who get their own?', a: ['1', '0.1', '5', '10'], ok: 0 },
    cast: { h: ['s2 h:pony/black t:sweater/lilac l:slate lash ear:gold hat:party/pink', 1.95, -.35, -40, { to: 'g' }], g: ['s4 h:mop/ginger t:shirt/sky l:navy g', -1.9, .2, 45, { to: 'h' }] },
    set(s) {
      // the room
      s.add(PR.floor(11, 8, '#6b4530').at(0, 0, .5), PR.wall(11, 6.4, '#5a2f5e', 0, -1.85), R(3.5, 2.75, .1, '#9a6a3e', 0, .45, -1.76, .05), ...[.45, 3.14].map(y => B(3.6, .09, .14, '#6b4226', 0, y, -1.72)), ...N(8, i => B(.02, 2.7, .02, '#80542e', -1.5 + i * .43, .47, -1.7)));
      s.add(sign('CLOAKROOM', 1.5, .3, { bg: '#ffd23f', font: 'Anton' }, 0, 5.05, -1.7), ...N(13, i => poly([[-.13, 0], [.13, 0], [0, -.28]], .01, COL[i % 8], -2.4 + i * .4, 5.55 - .25 * sin(PI * i / 12), -1.75)));
      for (const q of [-1, 1]) s.add(G(B(1.0, 2.4, .08, '#20102e', 0, 0, 0), ...N(14, i => S(.06, COL[(i * 3 + (q > 0 ? 1 : 0)) % 8] + '!', -.35 + (i * 7 % 10) * .08, .5 + (i * 5 % 9) * .2, .07, 0)), ...[-1, 1].map(p => B(.08, 2.5, .14, '#e8d8c0', p * .54, 0, 0))).at(q * 2.75, 0, -1.75), ...N(3, i => { const c = COL[(i + (q > 0 ? 3 : 0)) % 8], x = q * (2.0 + i * .24), y = 3.9 + (i % 2) * .4; return G(S(.22, c, x, y, -1.55, 2).sc(1, 1, 1), rod([x, y - .22, -1.55], [q * 2.15, 2.9, -1.7], .006, '#ddd')); }));
      // hooks with brass number plates
      for (let i = 0; i < 10; i++) { const h = hook(i); s.add(sign(String(i + 1), .2, .15, { bg: '#e8b84a', font: 'InterX', pad: .04 }, h.x, h.y + .17, -1.64), C(.02, .02, .14, '#c9ccd4', h.x, h.y - .03, -1.66, 8).rx(PI / 2)); }
      s.add(texq(3.0, 1.2, board(s), 0, 4.15, -1.68, 0, { dyn: 1, glow: 1, res: 340 }), B(3.14, 1.34, .05, '#6b4226', 0, 3.48, -1.74));
      const coats = N(10, i => { const c = coat(COL[i], i + 1); s.add(c); return c; });
      const frame = col => { const f = G(...[-1, 1].flatMap(q => [B(.04, 1.02, .02, col + '!', q * .29, -.9, 0), B(.62, .04, .02, col + '!', 0, q > 0 ? .1 : -.92, 0)])); s.add(f); return f; };
      const own = frame('#4be08a'), fa = frame('#ff5a5a'), fb = frame('#ff5a5a');
      const string = tube([[hook(0).x, 2.2, -1.45], [hook(0).x + .3, 2.0, -1.4], [hook(1).x, 2.2, -1.45]], .022, '#ff5a5a!'); s.add(string);
      const tangle = G(...N(7, i => { const a = hook(i), b = hook((i * 3 + 4) % 10); return tube([[a.x, a.y - .5, -1.44], [(a.x + b.x) / 2, (a.y + b.y) / 2 - .95, -1.38], [b.x, b.y - .5, -1.44]], .014, '#ff5a5a!'); })); s.add(tangle);
      const tags = N(10, i => { const h = hook(i), q = sign('0.1', .36, .19, { bg: '#4be08a', font: 'InterX', pad: .05 }, h.x, h.y - 1.0, -1.45); s.add(q); return q; });
      const card = sign('1 in 10 = 0.1', 1.15, .34, { bg: '#ffd23f', font: 'InterX' }, hook(0).x + .02, 1.86, -1.4); s.add(card);
      // the queue
      const SPEC = ['s1 h:curtain/brown t:sweater/red l:navy', 's2 h:bob/black t:dress/teal/white lash', 's3 h:buzz/dark t:hoodie/orange l:char', 's4 h:curly/chest t:sweater/forest l:tan lash', 's5 h:side/grey t:shirt/yellow l:slate', 's6 h:bun/black t:tee/lime/white l:navy', 's7 h:locs/black t:puffer/slate l:char', 's8 h:flat/black t:sweater/lilac l:brown', 's2 h:pigtails/ginger t:sweater/slate l:navy'];
      const queue = SPEC.map((sp, i) => s.extra(sp + (i % 3 === 0 ? ' hat:party/gold' : ''), -1.55 + i * .42, 1.15 + (i % 2) * .22, -82, { act: 'idle' }));
      s.cam('hk', [0, 2.9, 6.6], [0, 2.55, -1.6], 40); s.cam('one', [hook(0).x + .15, 2.25, 2.5], [hook(0).x + .04, 1.95, -1.6], 40); s.cam('two', [-.9, 2.15, 3.6], [-.9, 1.66, -1.6], 40);
      s.cams.wide = { eye: [.1, 2.7, 9.6], look: [0, 2.6, -1.2], fov: 42 };
      const perm = k => { const r = rng('sh' + k), a = N(10, j => j); for (let j = 9; j > 0; j--) { const q = Math.floor(r() * (j + 1)); [a[j], a[q]] = [a[q], a[j]]; } return a; };
      const home = i => hook(i), back_ = i => hook(NOW.indexOf(i));
      return (t, c) => {
        const th = s.wt(3, 'handed'), t5 = s.wt(5), t6 = s.wt(6), t7 = s.wt(7), one = t >= t6 - .05 && t < t7 - .05;
        const party = t < s.wt(2, 'total') - .03 || (t >= s.u[2].s - .07 && t < s.wt(3, 'At') - .03);   // the queue is only there in the wide shots
        queue.forEach((q, i) => { q.visible = party; q.position.x = -1.55 + i * .42 - .05 * sin(t * 2 + i); });
        coats.forEach((m, i) => {
          let a = home(i), b = back_(i), u = eio((t - th - i * .07) / .8), z = -1.56, sway = 0;
          let x = lerp(a.x, b.x, u), y = lerp(a.y, b.y, u); z += .55 * sin(PI * u);
          if (t >= t5 && t < t6 - .05) { const k = (t - t5) / .45, n = Math.floor(k), v = eio(cl((k - n) * 1.7)); const from = hook(n ? perm(n - 1).indexOf(i) : NOW.indexOf(i)), to = hook(perm(n).indexOf(i)); x = lerp(from.x, to.x, v); y = lerp(from.y, to.y, v); z = -1.56 + .3 * sin(PI * v); }
          if (c.on('tang') && t < th) sway = .09 * sin(t * 4 + i);
          m.visible = true;
          if (one) {   // one person: hook 1 tries all ten coats, then we see that one of the ten is theirs
            const d0 = s.wt(6, 'Each'), d1 = s.wt(6, "That's"), n = t < d0 ? NOW[0] : t >= d1 ? 0 : Math.floor((t - d0) / Math.max(1.2, d1 - d0) * 10) % 10;
            m.visible = i === n; x = hook(0).x; y = hook(0).y; z = -1.56;
          }
          m.position.set(x, y, z); m.rotation.z = sway;
        });
        tangle.visible = c.on('tang') && t < th;
        const show1 = one && t >= s.wt(6, "That's"); const h4 = hook(3);
        own.visible = show1 || (t >= s.wt(7, "That's") && t < s.wt(8)); const hh = show1 ? hook(0) : h4; own.position.set(hh.x, hh.y, -1.5);
        const pair = t >= s.wt(8, 'if') && t < s.wt(8, 'Averages'); fa.visible = pair; fb.visible = pair && t >= s.wt(8, 'you'); string.visible = fb.visible; fa.position.set(hook(0).x, hook(0).y, -1.45); fb.position.set(hook(1).x, hook(1).y, -1.45);
        const a7 = s.wt(7, 'all'), b7 = s.wt(7, 'times'), n7 = Math.floor(cl((t - a7) / Math.max(.8, b7 - a7)) * 10 + .001);
        tags.forEach((q, i) => { q.visible = t >= t7 && i < n7; });
        card.visible = one && t >= s.wt(6, 'one#2');
      };
    },
    shots: `
1 wide | g:smile, h:smile
2 wide push | h:happy+present, g:happy | #pop
.@total cam hk static | - | !tang@tangled ; #ding@just ; #boing@tangled
3 wide | h:smile+offer, g:smile+reach | #door
.@end cam hk static | - | #whoosh@handed ; #swish@random
4 cu g push | g:think+shrug | pop:WHICH ONE IS MINE?~white~330~110
.@how cam hk static | - | #tick@own
5 cam hk static | - | #cards ; #cards@coats ; #count@There ; #wah@million
6 cam one static | - | #tick@Each ; #count@one#2 ; #right@That's
7 cam hk static | - | #tick@all ; #tick@people ; #tick@Point ; #tick@one ; #tick@ten#2 ; #ding@That's
8 cam two static | - | #slide@if ; #wrong:.5@can't
.@Averages cam hk static | - | #ding
9 cam hk static | - | #ding@hundred ; #ding@million ; #fanfare:.6@always
10 cu h push | h:grin+pointcam | #spark
.@turns cam hk static | - | #chalk ; #right@one
`,
  }),
};
