// LR02 mean vs median: a village pub. Ten locals on £30k stand under the chalkboard; someone very rich walks through the door and the average jumps.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, setRod, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const CW = 3.0, CH = 1.5, CY = 3.75, CZ = -2.3;
const CHALK = '#f1efe4', PINK = '#ff9fb0', YEL = '#ffe27a', BLUE = '#9fdcff';
// ten places: five at the back on the raised floor, five in front. [x, y, z]; index 7 is the middle of the queue
const SPOTS = [...N(5, i => [-1.3 + i * .55, .92, -1.55]), ...N(5, i => [-1.22 + i * .5, .41, -.3])];
const MID = 7;

const chalkboard = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000);
  g.fillStyle = '#1f3a30'; g.fillRect(0, 0, 1000, 500);
  const r = rng('dust'); g.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 260; i++) g.fillRect(r() * 1000, r() * 500, 2 + r() * 34, 2);
  const w = (n, q) => s.wt(n, q), on = (n, q) => t >= w(n, q);
  const tx = (str, x, y, size, c = CHALK, font = 'Hand', maxW = 940) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const rule = (x0, y0, x1, y1, c = CHALK, lw = 5) => { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  const ring = (x, y, rw, rh, c, lw = 8) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.ellipse(x, y, rw, rh, 0, 0, TAU); g.stroke(); };

  if (on(8, 'Market')) {   // the same two averages on share returns
    tx('TEN DAYS OF ONE SHARE (example)', 500, 46, 46);
    const zero = 190; rule(40, zero, 960, zero, CHALK, 3);
    for (let i = 0; i < 10; i++) {
      const x = 75 + i * 94, bad = i === 6; if (bad && !on(8, 'crash')) continue;
      const q = bad ? eo((t - w(8, 'crash')) / .5) : cl((t - w(8, 'Market') - i * .06) / .25);
      g.fillStyle = bad ? PINK : '#a5f0a0'; if (bad) g.fillRect(x - 30, zero, 60, 140 * q); else g.fillRect(x - 30, zero - 46 * q, 60, 46 * q);
      tx(bad ? '−20%' : '+1%', x, bad ? zero - 30 : zero - 68, bad ? 52 : 40, bad ? PINK : CHALK);
    }
    if (on(8, 'mean')) { tx('MEAN', 260, 376, 50, PINK); tx('(9 − 20) ÷ 10', 260, 424, 46); tx('−1.1%', 260, 468, 58, PINK); }
    if (on(8, 'away')) { tx('MEDIAN', 740, 376, 50, BLUE); tx('the middle day', 740, 424, 46); tx('+1%', 740, 468, 58, BLUE); }
    if (on(8, 'check')) { ring(260, 430, 170, 66, YEL); }
    if (on(8, 'both')) { ring(740, 430, 170, 66, YEL); }
    return;
  }
  const rich = on(5, 'mean'), big = on(5, 'ninety');
  // the two columns
  tx('MEAN', 255, 62, 92, PINK); tx('MEDIAN', 745, 62, 92, BLUE); rule(500, 26, 500, on(3, 'Ten') ? 370 : 470);
  if (!on(3, 'Ten')) {
    tx('share it out', 255, 200, 56); tx('equally', 255, 270, 56); if (on(2, 'averages')) { tx('the one in', 745, 200, 56); tx('the middle', 745, 270, 56); }
    if (on(2, 'completely')) tx('TWO VERY DIFFERENT STORIES', 500, 420, 58, YEL);
    return;
  }
  if (on(3, 'mean')) {
    const k = cl((t - w(5, 'mean')) / Math.max(.4, w(5, 'million') - w(5, 'mean')));
    const v = rich ? Math.round(lerp(30000, 90936364, k * k)) : 30000;
    if (big) { tx('£' + (v / 1e6).toFixed(1) + ' MILLION', 255, 180, 84, PINK, 'Hand', 470); }
    else tx('£' + v.toLocaleString('en-GB'), 255, 180, 92, rich ? PINK : CHALK, 'Hand', 460);
    tx(rich ? '£1,000,300,000 ÷ 11' : '£300,000 ÷ 10', 255, 284, 60, CHALK, 'Hand', 470);
  }
  if (on(3, 'median')) {
    tx('£30,000', 745, 180, 92, CHALK, 'Hand', 460); tx(rich ? '6th of 11 in line' : 'middle two of 10', 745, 284, 60, CHALK, 'Hand', 470);
    if (on(6, 'Still')) ring(745, 178, 200, 76, YEL);
  }
  // under them: everyone's pay, in order
  const n = on(4, 'billionaire') ? 11 : 10;
  if (on(7, 'listens') || on(6, 'median')) {
    for (let i = 0; i < n; i++) {
      const x = 500 + (i - (n - 1) / 2) * 87, gold = i === 10;
      const inward = on(7, 'median') ? Math.floor((t - w(7, 'median')) / .22) : -1;
      const gone = inward >= 0 && i !== 5 && Math.min(i, 10 - i) <= inward;
      g.globalAlpha = gone ? .25 : 1;
      g.fillStyle = i === 5 && (inward >= 4 || (!on(7, 'listens') && on(6, 'middle'))) ? BLUE : gold ? YEL : '#d8d4c4';
      rr(g, x - 39, 342, 78, 66, 10); g.fill(); tx(gold ? '£1bn' : '£30k', x, 377, 34, '#14261f', 'InterX', 74); g.globalAlpha = 1;
    }
    if (on(7, 'everyone') && !on(7, 'median')) tx('every pound counts towards the mean', 500, 446, 52, PINK);
    else if (on(7, 'middle') || (!on(7, 'listens') && on(6, 'middle'))) tx('5 below · THE MIDDLE ONE · 5 above', 500, 446, 52, BLUE);
  } else {
    if (on(3, 'year') && !rich) tx('ten people · £30,000 a year each', 500, 430, 66);
    if (on(4, 'billionaire') && !big) tx('+ one earning £1 billion a year', 500, 430, 66, YEL);
    if (big) tx(on(5, 'richer') ? 'but nobody is any richer' : 'the average of 11 people', 500, 430, 68, on(5, 'richer') ? YEL : CHALK);
  }
};

export default {
  LR02: lesson('LR02', 'WHAT IS\nCORRELATION?', {
    mood: 'warm', music: 'waltz*.6', look: { key: [1.3, 1.08, .82], exp: 1.08 },
    end: { mode: 'prob', who: 'p,b', arm: ['shrug', 'cheer'] }, stk: { qs: [['Five salaries in £k: 30, 30, 30, 30, 180. The median?', ['£30k', '£60k', '£105k', '£180k'], 0]] },
    cast: { p: ['s4 h:mop/brown t:sweater/forest l:brown f:brown', SPOTS[MID][0], SPOTS[MID][2], 0, { to: 'cam' }], b: ['s2 h:slick/grey t:suit/navy/white/gold l:navy f:black g:gold hat:bowler/black mo:grey w:1.2', 2.45, -2.0, 0, { to: 'cam' }] },
    set(s) {
      const at = (n, w) => s.wt(n, w);
      // ---- the pub
      s.add(PR.room(6.6, 7, 5.4, { f: '#7a4c30', w1: '#e8d6b0', skirt: '#5a3420', rail: '#5a3420', front: 0 }), ...N(10, i => B(.035, .012, 7, '#5f3822', -3.1 + i * .7, .002, 0)));
      for (const x of [-2.55, -1.75, 1.75, 2.95]) s.add(B(.13, 5.4, .06, '#4a2c1a', x, 0, -3.4));
      s.add(...[-2.2, 0].map(z => B(6.6, .2, .24, '#4a2c1a', 0, 4.95, z)), R(CW + .2, CH + .2, .08, '#8a5a30', 0, CY - CH / 2 - .1, CZ - .07, .03), texq(CW, CH, chalkboard(s), 0, CY, CZ, 0, { dyn: 1, res: 420, em: .35 }), B(1.6, .05, .14, '#8a5a30', -.4, CY - CH / 2 - .14, CZ + .03), R(.14, .03, .03, '#fff', -.7, CY - CH / 2 - .09, CZ + .06), R(.14, .03, .03, '#ffb0c0', -.4, CY - CH / 2 - .09, CZ + .06));
      s.add(sign('THE PLOUGH', 1.3, .3, { bg: '#2c4a36', c: '#f4d58a', font: 'Serif' }, 0, 4.68, -2.35));
      // the raised floor at the back
      s.add(B(3.3, .92, 1.1, '#5f3822', -.1, 0, -1.65), B(3.4, .06, 1.14, '#8a5a30', -.1, .88, -1.65), B(3.5, .41, 1.1, '#6b4226', 0, 0, -.3), B(3.56, .05, 1.14, '#a8743f', 0, .37, -.3), B(.8, .41, .8, '#6b4226', 1.25, 0, .15), ...N(8, i => B(.03, .36, .02, '#3f2414', -1.6 + i * .45, 0, .26)));
      // bar with pumps and bottles on the left, fire and dartboard
      s.add(R(.8, 1.05, 2.6, '#5a3420', -2.75, 0, -.9, .04), B(.92, .07, 2.7, '#a8743f', -2.72, 1.05, -.9), ...N(3, i => G(C(.03, .03, .3, '#d9a92f', 0, 0, 0, 8), S(.05, '#23252f', 0, .33, 0, 1)).at(-2.45, 1.12, -1.6 + i * .3)), ...[1.9, 2.4].map(y => B(1.1, .05, .24, '#6b4226', -2.65, y, -3.25)), ...N(12, i => PR.bottle(-3.1 + (i % 6) * .19, 1.95 + Math.floor(i / 6) * .5, -3.25, ['#2f7d3e', '#8a3a1a', '#d9a02f'][i % 3], .28)));
      s.add(G(C(.3, .3, .06, '#14101f', 0, 0, 0, 24).rx(PI / 2), D(.25, '#e8dcc0', 0, 0, .065), D(.17, '#c2342c', 0, 0, .068), D(.1, '#2f7d3e', 0, 0, .071), D(.035, '#c2342c', 0, 0, .074)).at(2.15, 2.75, -3.35));
      const fire = PR.flame(.42); s.add(B(.9, 1.3, .3, '#9a5a44', -1.95, 0, -3.3), B(.56, .6, .05, '#1b1210', -1.95, .1, -3.13), fire.at(-1.95, .14, -3.05), B(1.1, .1, .4, '#6b4226', -1.95, 1.3, -3.28));
      for (const x of [-1.9, 1.9]) s.add(PR.pend(x, 4.95, -.6, { c: '#3a2a1a', r: .26, len: .7, glow: '#ffd98a' }));
      // the door the money comes through
      s.add(B(1.12, 2.55, .06, '#4a2c1a', 2.5, 0, -3.42), B(.92, 2.38, .02, '#ffe9b8!', 2.5, 0, -3.38));
      const leaf = G(R(.92, 2.38, .07, '#7a2f22', .46, 0, 0, .02), ...[.35, 1.45].map(y => B(.62, .75, .03, '#8f3b2c', .46, y, .04)), S(.05, '#d9a92f', .8, 1.15, .07, 1)).at(2.04, 0, -3.34); s.add(leaf);
      // tables in the foreground, pints
      for (const x of [-1.55, .2]) s.add(PR.table(.8, .8, .66, '#8a5a30', { r: 1, x, z: 1.35 }), PR.pint(x - .15, .66, 1.35), PR.pint(x + .18, .66, 1.45, { full: .5 }));
      // ---- the ten locals
      const specs = ['s1 h:bun/white t:sweater/lilac l:slate', 's3 h:buzz/dark t:shirt/sky l:navy', 's6 h:curly/black t:tee/orange l:char', 's2 h:bob/ginger t:sweater/red l:navy', 's5 h:side/black t:tee/lime l:char', 's1 h:bald t:sweater/slate l:brown g', 's7 h:afro/black t:shirt/pink l:slate', null, 's2 h:pony/blond t:tee/teal l:navy', 's4 h:flat/grey t:sweater/navy l:brown'];
      const folk = SPOTS.map((p, i) => specs[i] && s.extra(specs[i], p[0], p[2], 0, { y: p[1] }));
      const tags = SPOTS.map((p, i) => { const q = sign('£30k', .45, .19, { bg: '#fffdf2', font: 'InterX', d: .02 }, p[0], p[1] + 1.95, p[2]); s.add(q); return q; });
      const richTag = sign('£1bn a year', .8, .24, { bg: '#ffd23f', font: 'InterX', d: .02 }, 0, 0, 0); s.add(richTag);
      const midTag = sign('MIDDLE', .66, .2, { bg: '#2f5bff', c: '#fff', font: 'InterX', d: .02 }, SPOTS[MID][0], 2.36, -.25); s.add(midTag);
      const ring = T(.34, .035, '#5fd0ff!', SPOTS[MID][0], .45, SPOTS[MID][2], 24).rx(PI / 2); s.add(ring);
      // line 7: a string from every head to the mean
      const hub = [-CW / 4 - .02, CY - CH / 2 - .02, CZ + .12];
      const strings = [...SPOTS.map((p, i) => ({ a: [p[0], p[1] + 2.05, p[2]], r: .014, c: '#ff9fb0!' })), { a: [1.1, 2.7, .15], r: .04, c: '#ffd23f!' }].map(q => { const m = rod(q.a, hub, q.r, q.c, 5); s.add(m); return { ...q, m }; });
      const knot = S(.1, '#ff9fb0!', ...hub, 1); s.add(knot);
      const halo = T(.36, .04, '#ffd23f!', 0, 0, 0, 24).rx(PI / 2); s.add(halo);
      s.mark('rich', 1.1, .15, -12, .41);
      s.cams.wide = { eye: [0, 2.5, 6.9], look: [0, 2.0, -2.3], fov: 40 };
      s.cam('low', [-2.0, 1.7, 6.6], [0, 2.15, -2.0], 42);
      s.cam('board', [0, 2.9, 5.9], [0, 2.5, -2.3], 38);
      s.cam('door', [-1.2, 2.5, 7.4], [.55, 2.15, -1.6], 40);
      s.cam('locals', [.9, 2.7, 6.3], [0, 2.22, -1.6], 39);
      return (t, c) => {
        fire.flick(t);
        const come = at(4) - .1, in_ = t >= come;
        leaf.rotation.y = 1.9 * eio((t - come) / .35);
        s.P.b.root.visible = in_;
        const r = s.P.b.root.position; richTag.visible = in_ && t < at(8, 'Market'); richTag.position.set(r.x - .14, r.y + 2.28 + .02 * sin(t * 4), r.z);
        const glow = in_ && t < at(8, 'Market'); halo.visible = glow; halo.position.set(r.x, r.y + .04, r.z);
        const stare = t >= at(4, 'billionaire'), gasp = t >= at(5, 'ninety') && t < at(6);
        folk.forEach((b, i) => { if (!b) return; b.act = gasp ? 'gasp' : stare && t < at(5) ? 'turnL' : 'idle'; });
        const listen = t >= at(7, 'listens') && t < at(7, 'median');
        tags.forEach((q, i) => { q.visible = t >= at(3) + i * .12 && t < at(8, 'Market'); const hop = t - at(5, 'richer') - i * .03; q.position.y = SPOTS[i][1] + 1.95 + (hop > 0 && hop < .3 ? .09 * sin(hop / .3 * PI) : 0); });
        const med = (t >= at(6, 'middle') && t < at(7)) || (t >= at(7, 'middle') && t < at(8, 'Market'));
        midTag.visible = med; ring.visible = med; tags[MID].visible = tags[MID].visible && !med;
        strings.forEach((q, i) => { const k = cl((t - at(7, 'listens') - (i === 10 ? .5 : i * .05)) / .4); q.m.visible = listen && k > 0; if (q.m.visible) setRod(q.m, q.a, q.a.map((v, j) => lerp(v, hub[j], k))); });
        knot.visible = listen;
      };
    },
    shots: `
1 wide long static | - |
2 cam low long static | p:smile | #whoosh ; #clink:.6@averages ; #sting:.4@completely
3 wide long static | p:happy | #chalk@mean ; #chalk@median ; #pop@Ten ; #clink@pub
.@mean cam board long static | - | #chalk ; #ding@thirty#2
.@And cam locals long static | p:smile+wave | #chalk ; #ding@too
4 cam door long static | p:shock+rest, b:at>2.6/-1.6/0, b:walk>rich~1.3+smug | #door ; #boom:.6@billionaire ; #cash@walks
5 cam board long static | p:shock+rest, b:smug+hips | #count@mean ; #count@ninety ; #cash@million ; #gasp@pounds
.@Nobody wide long static | p:sad+shrug, b:grin+hips | #wah:.5@richer
6 cam locals long static | p:smile+rest, b:smug+rest | #chalk@median ; #ding@thirty ; #tick@middle
7 wide long static | p:neutral, b:proud+present | #whoosh@listens ; #slideup@huge ; #tick@median ; #ding@middle
8 cam board long static | b:smug+rest | #paper@Market ; #slidedown@crash ; #wrong:.5@away ; #chalk@check ; #right@both
`,
  }),
};
