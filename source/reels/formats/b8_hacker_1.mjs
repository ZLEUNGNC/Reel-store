// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, tube, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const sign0 = (firm, title, lw = .8) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 });
const base = { look: LOOK, post: hacker, mood: 'nightin' };
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
// the sign for a camera that looks down by `el` degrees from the start
const signEl = (s, firm, title, x, y, z, el, lw) => { intro(s, sign0(firm, title, lw), x, y, z, { up: 9, t0: 1.15, rx: -el * PI / 180 }); return [{ t: 0 }, { at: [x, y, z], el, h: 7.3, fov: 30 }, 0]; };
const quad = (g, Q_, fill, line, w = 5, a = 1) => { g.save(); g.globalAlpha *= a; g.beginPath(); Q_.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); } g.restore(); };


// ================================================================== 531 · counting the ones. A lamp board in an old computer hall: one row of 10 lamps for each number, lit = 1, dark = 0
{
const VAL = [0, 1, 2, null, 1021, 1022, 1023], Y = k => (3 - k) * .72, LX = i => -2.45 + i * .55, bits = v => N(10, i => (v >> (9 - i)) & 1);
const A = 668, Bv = 355;   // 1010011100 and 0101100011: 668 + 355 = 1023
const lamp = () => {
  const off = C(.235, .235, .12, '#141414', 0, -.06, 0, 24), dim = C(.235, .235, .2, '#777777', 0, -.1, 0, 24), on = C(.235, .235, .22, '#ffb838!', 0, -.11, 0, 24);
  const g = G(off, dim, on).rx(PI / 2); return { g, set(look) { off.visible = look === 0; dim.visible = look === 1; on.visible = look === 2; } };
};
F.QQ531 = teased({
  ...base, skin: { ...SK.hacker, askZ: 86 }, n: 13, ask: 3, feats: ['Quant puzzles', 'Mental maths', 'Timed OA prep'], music: 'lofi*.5', cy: [800, 920, 648], y0: 990,
  cast: { m: ['s3 w:1.15 h:side/grey mo:grey t:shirt/white l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'm:tired+hold+look>cam', 13: 'm:smile+hold+look>cam' },
  facts: [['2@0#1', '', '0 to 1,023'], ['2@binary', 'in', 'binary', 'g'], ['2@10', '', '10 digits each', 'b']],
  work: [['6@another', 'flip a number: its partner'], ['8@10', 'every pair: {g|10} ones'], ['9@512', '1,024 numbers = {g|512} pairs'], ['10@5,120', '512 × 10 = {g|5,120}']], answer: ['11@5,120', '5,120 ones'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the hall: two cabinets with tape reels behind, a floor, the lamp board on two legs, a desk with the counting button under it
    s.add(B(30, 26, .2, '#070707', 0, -10, -4));
    const reels = [];
    for (const q of [-1, 1]) { s.add(R(2.2, 9, 1.0, '#181818', q * 4.9, -6, -2.6, .08)); for (const y of [2.0, .2]) { const r = G(C(.62, .62, .14, '#4a4a4a', 0, -.07, 0, 24), B(1.0, .06, .12, '#141414', 0, .06, 0), B(.12, .06, 1.0, '#141414', 0, .06, 0)); const h = G(r.rx(PI / 2)).at(q * 4.75, y, -2.0); s.add(h); reels.push([h, q]); } }
    s.add(B(30, .3, 10, '#121212', 0, -6.3, 0));
    s.add(R(8.6, 5.7, .3, '#1a1a1a', 0, -2.75, -.45, .12), ...[-1, 1].map(q => B(.3, 3.6, .3, '#3a3a3a', q * 3.4, -6.1, -.5)));
    for (const k of [0, 1, 2, 4, 5, 6]) for (let i = 0; i < 10; i++) s.add(T(.26, .025, '#565656', LX(i), Y(k), -.24, 20));
    s.add(R(4.0, .2, 1.4, '#3a3a3a', 0, -4.5, .2, .05), ...[-1, 1].map(q => B(.16, 1.6, .16, '#2a2a2a', q * 1.7, -6.1, .2)), R(1.0, .3, .8, '#6a6a6a', 0, -4.3, .2, .05), C(.28, .3, .16, '#e8441c', 0, -4.0, .2, 24));
    const row = () => N(10, () => { const l = lamp(); s.add(l.g); return l; });
    const W_ = N(7, k => k === 3 ? null : row()), RA = row(), RB = row(), LAST = row();
    const k0 = signEl(s, 'HUDSON RIVER TRADING', 'Counting the ones #531', 0, .6, 3.4, 3, .86);
    // ---- where every row is at time t
    const T5 = w(5, 'Pair'), T6 = w(6, 'Take') - .15, T7 = w(7) - .15, T8 = w(8) - .15, T9 = w(9) - .15, M9 = w(9, '512') - .2;
    const born = [w(2, '0#1'), w(2, 'Write'), w(2, 'Write') + .15, 0, w(2, 'Write') + .3, w(2, 'Write') + .45, w(2, '1,023')];
    const ONES = w(2, 'ones'), ZEROS = w(2, 'zeros');
    const SW = [w(8, 'every'), w(8, 'zero') + .2], JOIN = w(8, 'So');
    const rows = t => {
      const out = [];   // { bits, x[], y[], look[], dig[] (0, 1 or null), label, a }
      const make = (v, y, look, dig, label, extra) => ({ y: N(10, () => y), x: N(10, i => LX(i)), look, dig, label, ly: y, flip: N(10, () => 1), ...extra });
      for (let k = 0; k < 7; k++) {
        if (k === 3) continue;
        const v = VAL[k], b = bits(v);
        const vis = t < 2.05 ? false : t >= born[k] && (t < T6 || (t >= T7 && t < T8) || t >= T9);
        if (!vis) { out.push({ m: W_[k] }); continue; }
        let y = Y(k), hi = 2;
        if (t >= T5 && t < T6) { if (k !== 0 && k !== 6) { out.push({ m: W_[k] }); continue; } y = lerp(Y(k), Y(k === 0 ? 2 : 4), eio((t - T5) / .6)); }
        if (t >= T7 && t < T8) { const P1 = w(7, '1#1'), P2 = w(7, 'every'); const g = k === 0 || k === 6 ? 0 : k === 1 || k === 5 ? 1 : 2; const cur = t >= P2 ? 2 : t >= P1 ? 1 : 0; hi = g === cur ? 2 : 1; }
        const shown = t >= T9 || t >= ONES + .03 * k;
        const look = b.map(x => shown && x ? hi : 0), dig = b.map(x => t >= T9 || (x ? t >= ONES : t >= ZEROS) ? x : null);
        const r = make(v, y, look, dig, v.toLocaleString('en-US'), { m: W_[k], k });
        if (t >= T9) {
          const top = k < 3, q = eio((t - M9 - (top ? k : 6 - k) * .16) / .55);
          if (t < M9) { r.look = b.map(x => x ? 1 : 0); }
          else if (top) { const done = q >= 1; r.look = b.map(x => x ? 2 : done ? 2 : 0); r.dig = b.map(x => x || done ? 1 : 0); r.label = 'pair ' + (k + 1); r.hideOff = q > .02 && !done; }
          else { const d = Y(6 - k) - Y(k); r.y = b.map(x => x ? Y(k) + d * q : Y(k)); r.look = b.map(x => x ? 2 : 0); r.gone = b.map(x => !x && q > .05 || q >= 1); r.label = q > .3 ? null : r.label; r.dig = b.map(x => x); }
        }
        out.push(r);
      }
      // the pair of rows used to show the flip, and again to slide together
      const inA = (t >= T6 && t < T7) || (t >= T8 && t < T9), a = bits(A), bb = bits(Bv);
      if (inA && t < T7) {
        const tA = w(6, 'number') - .2, tF = w(6, 'flip') - .1, o1 = w(6, 'ones#1'), z1 = w(6, 'zeros#1'), z2 = w(6, 'zeros#2'), o2 = w(6, 'ones#2');
        if (t >= tA) out.push(make(A, Y(2), a.map(x => x ? 2 : 0), a, String(A), { m: RA })); else out.push({ m: RA });
        if (t >= tF) {
          const y = lerp(Y(2), Y(4), eio((t - tF) / .55));
          let ni = 0, nz = 0; const flipAt = a.map(x => x ? o1 + (ni++) * Math.max(.05, (z1 - o1) / 6) : z2 + (nz++) * Math.max(.05, (o2 - z2) / 6));
          const q = flipAt.map(f => cl((t - f) / .3));
          const val = a.map((x, i) => q[i] < .5 ? x : 1 - x);
          out.push(make(Bv, y, val.map(x => x ? 2 : 0), val, t >= w(6, 'another') ? String(Bv) : null, { m: RB, flip: q.map(x => Math.max(.08, abs(cos(PI * x)))) }));
        } else out.push({ m: RB });
      } else if (inA) {
        const q = eio((t - JOIN) / .7), d = Y(2) - Y(4);
        const ra = make(A, Y(2), a.map(x => x ? 2 : 0), a.slice(), String(A), { m: RA });
        const rb = make(Bv, Y(4), bb.map(x => x ? 2 : 0), bb.slice(), String(Bv), { m: RB });
        if (t >= JOIN) { rb.y = bb.map(x => x ? Y(4) + d * q : Y(4)); ra.gone = a.map(x => !x && q > .5); rb.gone = bb.map(x => !x && q > .5); if (q >= 1) rb.label = null; }
        out.push(ra, rb);
      } else out.push({ m: RA }, { m: RB });
      // the last pair, number 512
      const L0 = M9 + .75;
      if (t >= L0) { const e = eo((t - L0) / .4); out.push(make(0, Y(4) - (1 - e) * .5, N(10, () => 2), N(10, () => 1), 'pair 512', { m: LAST })); } else out.push({ m: LAST });
      return out;
    };

    s.my = { rows, T5, T6, T7, T8, T9, M9, born, ONES, SW, JOIN };
    s.sfx.push({ n: 'click', t: w(2, '0#1'), g: .5 }, { n: 'click', t: w(2, '1,023'), g: .5 }, { n: 'beep', t: ONES, g: .25 }, { n: 'wrong', t: w(5, 'count'), g: .3 }, { n: 'slide', t: T5, g: .4 }, ...N(6, i => ({ n: 'click', t: w(6, 'ones#1') + i * .12, g: .35 })), ...N(4, i => ({ n: 'click', t: w(6, 'zeros#2') + i * .14, g: .35 })), { n: 'slideup', t: JOIN, g: .4 }, { n: 'ding', t: w(8, '10'), g: .5 }, { n: 'slide', t: M9, g: .4 });
    const own = guest(s, 'm', { from: 'left', x: 330, y: 630, h: 230, yaw: .2 });
    // the worn-out button he brings: the cap has sunk, a spring sticks out
    const btn = G(R(1.5, .55, .5, '#8a8a8a', 0, -.55, 0, .08), B(1.56, .1, .56, '#4a4a4a', 0, -.04, 0), C(.42, .46, .12, '#e8441c', .05, .04, 0, 24).rz(.28), tube([[-.45, 0, .1], [-.62, .18, .1], [-.42, .3, .1], [-.66, .46, .1], [-.46, .62, .1], [-.7, .72, .1]], .035, '#e8e8e8'), B(.03, .4, .02, '#101010', .25, -.5, .26).rz(.6), B(.03, .25, .02, '#101010', .36, -.3, .26).rz(-.5)); s.add(btn);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, 0], el: 3, h: 15.6, fov: 24 }, 1.4], [{ t: s.u[3].s - .82 }, { at: [0, 0, 0], el: 3, h: 15.8, fov: 24 }, .9]], .08);
    return t => {
      own(t); btn.visible = t >= s.gst + .25; if (btn.visible) place(s, t, btn, { x: 700, y: 790, h: 240, unit: 1, up: 0, near: .5, yaw: -.35 });
      reels.forEach(([h, q]) => { h.rotation.z = q * t * .7; });
      for (const r of rows(t)) r.m.forEach((l, i) => { const vis = !!r.x && !(r.gone && r.gone[i]) && !(r.hideOff && r.look[i] === 0); l.g.visible = vis; if (!vis) return; l.set(t >= s.gst && r.look[i] === 2 ? 1 : r.look[i]); l.g.position.set(r.x[i], r.y[i], 0); l.g.scale.set(1, 1, r.flip[i]); });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = P([.5, 0, .1])[0] - P([-.5, 0, .1])[0], rows = m.rows(t);
    // the 1s and 0s on the lamps, and the number beside each row
    for (const r of rows) { if (!r.x) continue;
      r.dig.forEach((d, i) => { if (d === null || (r.gone && r.gone[i]) || (r.hideOff && r.look[i] === 0) || r.flip[i] < .5) return; const p = P([r.x[i], r.y[i], .12]); mono(g, String(d), p[0], p[1], u * .34, r.look[i] === 2 ? BG : r.look[i] === 1 ? BG : '#6fbf92'); });
      if (r.label) { const p = P([-2.88, r.ly, .1]); const hot = r.look.includes(2) || (!r.look.includes(1)); mono(g, r.label, p[0], p[1], r.label.length > 5 ? 36 : 46, hot ? WH : '#7fc79c', 'right'); } }
    const tag = (txt, x, y, col, q, z = 48) => k.tag(txt, P([x, y, .2]), col, { z, k: q });
    const dots = (y, a = 1) => [-.18, 0, .18].forEach(d => { const p = P([.02, y + d, 0]); g.save(); g.globalAlpha *= a; g.fillStyle = '#7fc79c'; g.beginPath(); g.arc(p[0], p[1], 7, 0, TAU); g.fill(); g.restore(); });
    // the middle of the list
    if (t >= m.born[6] && (t < m.T5 || (t >= m.T7 && t < m.T8) || t >= m.T9)) { if (!(past('5@Don\'t') && !past(6))) dots(Y(3)); }
    // 10 digits: a length over the columns
    if (past('2@10') && !past(5)) k.dim([LX(0) - .2, Y(0) + .52, 0], [LX(9) + .2, Y(0) + .52, 0], '10 digits', 'b', { k: on('2@10', .5), dy: -34, z: 44 });
    // counting them one by one: no
    if (past('5@Don\'t') && !past('5@Pair')) { const n = 1 + Math.floor(cl((t - at('5@Don\'t')) / 1) * 6); tag('count: ' + N(Math.min(n, 3), i => i + 1).join(', ') + ' ...', 0, Y(3), 'w', on('5@Don\'t', .25), 50); if (past('5@count')) { const p = P([0, Y(3), .3]); k.cross(p[0], p[1], 52, 'r', on('5@count', .35)); } }
    // the first pair
    const brace = (ya, yb, d, col, q, x = 2.84) => { if (q <= 0) return; k.path([[x, ya, .1], [x + d, ya, .1], [x + d, yb, .1], [x, yb, .1]], col, 9, { k: q }); };
    if (past('5@Pair') && t < m.T6) { brace(Y(2), Y(4), .45, 'g', on('5@Pair+.45', .35)); tag('a pair', 0, Y(3), 'g', on('5@Pair+.5', .3), 52); }
    // flipping
    if (t >= m.T6 && t < m.T7) { if (past('6@number')) tag(past('6@another') ? 'also on the list' : past('6@flip') ? 'flip every digit' : 'any number', 0, past('6@flip') ? Y(3) : Y(1), 'g', 1, 50); if (past('6@another')) brace(Y(2), Y(4), .45, 'g', on('6@another', .35)); }
    // every number has a partner
    if (t >= m.T7 && t < m.T8) { const P1 = at('7@1#1'), P2 = at('7@every'); brace(Y(0), Y(6), 1.0, t >= P1 ? 's' : 'g', on('7@0#1', .5)); if (t >= P1) brace(Y(1), Y(5), .68, t >= P2 ? 's' : 'g', on('7@1#1', .45)); if (t >= P2) brace(Y(2), Y(4), .36, 'g', on('7@every', .4)); }
    // one pair, place by place
    if (t >= m.T8 && t < m.T9) {
      if (!past('8@So')) { if (past('8@pair') && !past('8@every')) brace(Y(2), Y(4), .45, 'g', on('8@pair', .3));
        const [a0, a1] = m.SW; if (t >= a0 && t < m.JOIN) { const i = Math.min(9, Math.floor(cl((t - a0) / Math.max(.5, a1 - a0)) * 10)); const p = P([LX(i), Y(2) + .34, .1]), q = P([LX(i), Y(4) - .34, .1]); k.pts([[p[0] - u * .29, p[1]], [p[0] + u * .29, p[1]], [p[0] + u * .29, q[1]], [p[0] - u * .29, q[1]]], 'w', 7, { close: 1 }); tag('one 1, one 0', 0, Y(1) + .1, 'w', on('8@every', .25), 48); } }
      else tag(past('8@10') ? '10 ones' : 'slide together', 0, Y(1) + .05, 'g', on('8@So', .3), past('8@10') ? 66 : 48);
    }
    // 512 pairs, 10 each
    if (t >= m.T9) {
      if (past('9@1,024') && !past('9@512')) tag('1,024 numbers', 0, Y(3), 'g', on('9@1,024', .3), 56);
      if (past('9@512') && !past(10)) tag('512 pairs', 0, Y(5) - .15, 'g', on('9@512+.7', .3), 62);
      if (past(10)) { [0, 1, 2, 4].forEach((kk, j) => { const p = P([3.3, Y(kk), .1]); const q = cl((t - at('10@10') - j * .08 + .1) / .25); if (q > 0) mono(g, '10', p[0], p[1], 50, AM, 'center', q); }); tag(past('11@5,120') ? '5,120 ones' : past('10@5,120') ? '512 × 10 = 5,120' : past('10@10') ? '512 × 10' : '512 pairs', 0, Y(5) - .15, 'g', 1, past('10@5,120') ? 62 : 58); }
    }
  },
});
}
export default F;
