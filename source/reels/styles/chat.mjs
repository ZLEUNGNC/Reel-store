// 196 · two thirds · a group chat. The messages are the captions
import { flat, W, H, N, cl, lerp, eio, eo, back, sin, cos, PI, TAU, stroke, fill, dot, box, text, row, board, floor, abs, ring, arc3, once } from '../../core/flat.mjs';
export const BG = '#0f1420', IN = '#232b3d', ME = '#3a5bff', TX = '#f3f5fb', SUB = '#8b94a9'; export const WHO = { m: ['Maya', '#ff8fb1'], s: ['Sam', '#6fd3ff'], j: ['Jack', '#ffc14d'], l: ['Liz', '#8ff0a4'] };
export const face = (g, w, x, y, r, { talk = 0, sad } = {}) => { const [, c] = WHO[w]; dot(g, x, y, r, c); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); const sk = { m: '#c98a5e', s: '#f2c79a', j: '#f0b48a', l: '#8a5a3a' }[w], hr = { m: '#2a1a14', s: '#7a4a24', j: '#e0a03a', l: '#1c1416' }[w]; g.translate(x, y); g.scale(r / 50, r / 50); if (w === 'm' || w === 'l') fill(g, [[-34, -20], [-36, 44], [36, 44], [34, -20], [0, -46]], hr, { smooth: 1 }); dot(g, 0, 70, 38, { m: '#7a3fd0', s: '#1f7a80', j: '#d8343a', l: '#e8a02e' }[w]); dot(g, 0, 6, 26, sk); fill(g, w === 'j' ? [[-30, 0], [-32, -26], [-10, -40], [20, -38], [32, -20], [28, 0], [14, -14], [-14, -14]] : [[-29, 4], [-30, -20], [0, -36], [30, -20], [29, 4], [18, -12], [-10, -16]], hr, { smooth: 1 }); for (const q of [-1, 1]) dot(g, q * 10, 6, 3.4, '#15121a'); if (talk > .15) dot(g, 0, 19, 5, '#7a1f1f', { ry: 2 + 6 * talk }); else stroke(g, sad ? arc3([-7, 21], [0, 15], [7, 21], 5) : arc3([-7, 16], [0, 23], [7, 16], 5), '#15121a', 3); g.restore(); };
export const plain = w => w.replace(/\*/g, '');
export const wrap = (g, ws, z, max) => { g.font = `${z}px InterM`; const sp = g.measureText(' ').width, R = [[]]; let x = 0; ws.forEach((w, i) => { const q = g.measureText(plain(w)).width; if (x + q > max && R[R.length - 1].length) { R.push([]); x = 0; } R[R.length - 1].push([plain(w), i, x, q]); x += q + sp; }); return { R, w: Math.max(...R.map(r => r[r.length - 1][2] + r[r.length - 1][3])) }; };
export default flat({
  music: 'lofi*.8', drift: 0, gaps: [[2, .35], [3, .5], [10, 2.3], [14, .3]], num: {}, capt: null,
  fin: { bg: 'rgba(15,20,32,.97)', chip: ME, chipT: '#fff', chipI: '#fff', chipIT: ME, r: 38, way: 1, w2: '#7d95ff' },
  draw(k) { const { g, t, L, on, off, said, s } = k; g.fillStyle = BG; g.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { g.save(); g.globalAlpha = .035; g.translate((i * 197) % 1080, (i * 331) % 1920); g.rotate(i); const q = i % 4; if (q === 0) stroke(g, [[-20, 0], [20, 0], [0, -30]], '#fff', 6, { close: 1, smooth: 0 }); else if (q === 1) text(g, '?', 0, 0, 60, '#fff'); else if (q === 2) dot(g, 0, 0, 20, null, { sc: '#fff', sw: 6 }); else text(g, '⅔', 0, 0, 54, '#fff', { font: 'LMB' }); g.restore(); }
    // layout: every message once, newest at the bottom, older ones pushed up
    const M = s.cm ||= (() => { const m = [{ kind: 'card', t0: -1, h: 560, gap: 40 }]; s.u.forEach((u, i) => { if (i === s.u.length - 1) return; m.push({ kind: 'msg', u, i, t0: u.s - .12, who: u.who, typing: i > 1 && [4, 9, 12].includes(i) ? 1 : 0 }); if (i === 8) m.push({ kind: 'line', t0: u.e + .15, h: 330, gap: 26 }); if (i === 11) m.push({ kind: 'sys', t0: u.e + .1, h: 70, gap: 16, tx: 'Answer: 0' }); }); return m; })();
    const Z = 47, MX = 700; let y = 0; const pos = []; M.forEach(m => { if (m.kind === 'msg' && !m.w) { const q = wrap(g, m.u.ws, Z, MX); m.R = q.R; m.w = q.w; m.first = m.i === 0 || s.u[m.i - 1].who !== m.who || m.i === 9; m.h = q.R.length * 60 + 48 + (m.first && m.who !== 'm' ? 46 : 0); m.gap = m.first ? 26 : 10; } });
    const top0 = 230, bottom = 1490; let tot = 0; M.forEach(m => { const q = eio((t - m.t0 + .05) / .28); m.k = cl(q); m.y = tot; tot += (m.h + m.gap) * m.k; }); const tyA = said(9, 'end') && !said(10) ? eio((t - L(9, 'end') - .7) / .35) : 0; const off_ = Math.min(0, bottom - top0 - tot - 116 * tyA); const zoom = 1 - eio(cl((t - .95) / 1.2));
    g.save(); g.beginPath(); g.rect(0, 196, W, 1360); g.clip(); const zz = lerp(1, 1.07, zoom); g.translate(540, lerp(0, 330, zoom)); g.scale(zz, zz); g.translate(-540, top0 + off_);
    for (const m of M) { if (m.k <= 0 || m.y + off_ > 1500 || m.y + m.h + off_ < -60) continue; g.save(); g.translate(0, m.y);
      if (m.kind === 'card') { box(g, 40, 0, 1000, 560, 34, '#ffffff'); board(g, s, 80, 40, 920, 400, '#0f1420', { font: 'InterB', fz: .098, lh: .5, lw: .8, ly: .4, ty: .92 }); box(g, 40, 480, 1000, 80, 0, '#e8ecf6'); text(g, 'Pinned: quiz tiebreak', 80, 520, 36, '#4a5470', { font: 'InterM', al: 'left' }); text(g, '19:42', 1000, 520, 34, '#8b94a9', { font: 'InterM', al: 'right' }); }
      else if (m.kind === 'sys') { g.globalAlpha = m.k; box(g, 390, 0, 300, 66, 33, '#3fcf7a'); text(g, m.tx, 540, 34, 38, '#07210f'); }
      else if (m.kind === 'line') { g.globalAlpha = m.k; box(g, 130, 0, 820, 330, 34, IN); const A = [[50, 3], [33, 4], [22, 5], [15, 7], [10, 8]], x = v => lerp(190, 890, v / 50), t0 = m.t0 + .3; g.fillStyle = SUB; g.fillRect(190, 236, 700, 5); [0, 10, 20, 30, 40, 50].forEach(v => { g.fillRect(x(v) - 2, 228, 4, 20); text(g, String(v), x(v), 278, 30, SUB, { font: 'InterM' }); }); const ext = [50, 33.3, 22.2, 14.8, 9.9, 6.6, 4.4, 2.9, 1.9, 1.3, .8, .5, .2, 0], sh = said(10) ? cl((t - L(10)) / 2.4) * (ext.length - 1) : cl((t - t0) / 1.2) * 4; for (let i = 0; i <= sh && i < ext.length; i++) { const a = x(ext[i]); if (i && i <= sh) stroke(g, arc3([x(ext[i - 1]), 224], [(a + x(ext[i - 1])) / 2, 224 - Math.max(20, (x(ext[i - 1]) - a) * .8)], [a, 224], 12), '#7d95ff', 5); dot(g, a, 236, 11, i < 5 ? '#ffffff' : '#7d95ff'); if (i < 5) text(g, String(Math.round(ext[i])), a, 60 + (i ? 60 + i * 6 : 100), 40, '#fff', { a: 1 }); } if (said(11, '0')) { const kk = back(on(11, '0')); dot(g, x(0), 236, 26 * kk, '#3fcf7a'); text(g, '0', x(0), 160, 64, '#3fcf7a', { k: kk }); } }
      else { const me = m.who === 'm', nm = m.first && !me, bw = m.w + 64, bh = m.h - (nm ? 46 : 0), x = me ? 1040 - bw : 130, y0 = nm ? 46 : 0, q = back((t - m.t0) / .3); if (nm) { text(g, WHO[m.who][0], 150, 22, 34, WHO[m.who][1], { al: 'left', a: m.k }); } if (!me && m.first) face(g, m.who, 72, y0 + 44, 42 * Math.max(.01, q), { talk: k.who() === m.who && t < m.u.e && t > m.u.s ? k.amp() : 0, sad: m.i === 13 }); g.save(); g.translate(me ? 1040 : 130, y0 + bh); g.scale(Math.max(.01, q), Math.max(.01, q)); g.translate(me ? -1040 : -130, -(y0 + bh)); box(g, x, y0, bw, bh, 34, me ? ME : IN); if (m.first) box(g, me ? x + bw - 34 : x, me ? y0 + bh - 34 : y0, 34, 34, 6, me ? ME : IN); m.R.forEach((r, j) => r.forEach(([w, i, wx, ww]) => { const [a] = m.u.w[i], o = cl((t - a + .05) / .12), num = /^\d+\W?$/.test(w); text(g, w, x + 32 + wx, y0 + 54 + j * 60, Z, num ? '#ffd76a' : TX, { font: num ? 'InterB' : 'InterM', al: 'left', a: lerp(.32, 1, o) }); })); g.restore();
        const re = { 2: ['50', '#ffc14d', 1.2] }[m.i]; }
      g.restore(); }
    // somebody is typing
    const ty = said(9, 'end') && !said(10) ? ['s', 'l', 'j'] : null; if (ty) { const y = tot + 22; const a = cl((t - L(9, 'end') - .8) / .3); ty.forEach((w, i) => face(g, w, 72 + i * 58, y + 44, 40 * a)); g.save(); g.globalAlpha *= a; box(g, 270, y, 190, 88, 34, IN); for (let i = 0; i < 3; i++) dot(g, 320 + i * 45, y + 44 - 8 * Math.max(0, sin(t * 7 - i * .8)), 11, SUB); g.restore(); }
    g.restore();
    // bars at the top and bottom
    g.fillStyle = '#161d2d'; g.fillRect(0, 0, W, 196); g.fillStyle = '#263048'; g.fillRect(0, 194, W, 3); stroke(g, [[70, 108], [46, 132], [70, 156]], '#7d95ff', 9, { smooth: false }); ['l', 's', 'j', 'm'].forEach((w, i) => face(g, w, 140 + i * 40, 132, 32)); text(g, 'Quiz night', 320, 114, 46, TX, { al: 'left' }); const sp = k.who(); text(g, said(9, 'end') && !said(10) ? 'Sam, Liz and Jack are typing' : sp && sp !== 'm' ? WHO[sp][0] + ' is typing' : '4 people', 320, 160, 32, sp && sp !== 'm' || said(9, 'end') && !said(10) ? '#8ff0a4' : SUB, { font: 'InterM', al: 'left' });
    g.fillStyle = '#161d2d'; g.fillRect(0, 1548, W, 400); g.fillStyle = '#263048'; g.fillRect(0, 1546, W, 3); box(g, 60, 1580, 830, 96, 48, BG); text(g, t % 1.1 < .6 ? 'Message |' : 'Message', 104, 1630, 42, SUB, { font: 'InterM', al: 'left' }); dot(g, 966, 1628, 50, ME); fill(g, [[944, 1606], [992, 1628], [944, 1650], [954, 1628]], '#fff'); },
  over({ g, t, s, L, said }, e) { if (e > .3) { const n = s.u.length, u = s.u[n - 1]; } },
  capt2: null,
  shots: `
1 cam path long static | | #msg
2 cam path long static | | #msg
3 cam path long static | | #pop
4 cam path long static | | #msg
5 cam path long static | | #msg
6 cam path long static | | #pop
7 cam path long static | | #msg
8 cam path long static | | #msg
9 cam path long static | | #msg ; #type:.7@write
10 cam path long static | | #msg ; #slidedown:.4@shrinking
11 cam path long static | | #msg ; #ding@0
12 cam path long static | | #right:.7
13 cam path long static | | #pop ; #wrong:.6@50
14 cam path long static | | #msg
15 cam path long static | | #swoop ; #pop:.6@simplytk.com ; #ding@link
`,
});
