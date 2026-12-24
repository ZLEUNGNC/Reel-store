// 96 · five switches · the 3D look redrawn in green characters (filter: ascii3d)
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, bounce, THREE } from '../../core/base2.mjs';
import { flat, W, H, box, text, row, stroke, ring, arc3, dot, fill, hs, floor, once } from '../../core/flat.mjs'; import { plate, glide } from '../../core/quant.mjs'; import * as X from '../../core/gfx.mjs'; import { ascii3d } from '../../core/filters.mjs';
const G1 = '#5dff9b', G2 = '#1f9d57', G3 = '#0d4a2a', AM = '#ffc14d', RD = '#ff5a5a', BGC = '#04100a'; const mono = (g, s, x, y, z, c, o = {}) => text(g, s, x, y, z, c, { font: 'Mono', ...o });
// every other go flip switch 1, in between flip the one after the first that is up: 31 flips, 32 different settings
export const FLIPS = (() => { const s = [0, 0, 0, 0, 0], o = []; for (let k = 1; k < 32; k++) { const i = k % 2 ? 0 : s.indexOf(1) + 1; s[i] ^= 1; o.push([i, [...s]]); } return o; })(); const num = s => s.reduce((a, b, i) => a + b * (1 << i), 0);
const LX = i => (i - 2) * .52;
export default flat({
  solid: true, mood: 'nightin', look: { sun: [-.4, .9, .8], key: [1.35, 1.3, 1.25], sky: [.34, .34, .36], ground: [.16, .16, .18], bgt: [.03, .03, .03], bgb: [.05, .05, .05], bloom: 0, vig: 0, ao: .7, aor: .3, sat: 1, blur: 0 }, deep: 40, post: ascii3d, music: 'techno*.6', gaps: [[2, .3], [5, .25], [6, .45], [8, .3], [11, .25], [12, .2]],
  num: { 5: AM, 32: AM, 31: '#ffffff', 1: AM, 2: AM }, capt: { font: 'Mono', z: 50, c: G1, c2: '#ffffff', mode: 'type', cur: 1, y: 1500, pre: '> ', acc: G2, link: '#ffffff', mc: 28, max: 980 },
  fin: { bg: 'rgba(3,12,8,.96)', w1: '#eafff2', w2: G1, w3: G2, bell: G1, chip: '#062515', chipS: G2, chipT: G1, chipI: G1, chipIT: BGC, box: '#062515', boxS: G1, boxT: '#eafff2', go: G1, goT: BGC, sent: G2, font: 'Mono', r: 6, rows: ['quant_questions', 'oa_prep', 'interview_prep'] },
  cast: { p: ['s1 h:side/black t:hoodie/white/black l:char f:white nomark', .26, -.5, 0, { to: 'cam', arm: 'rest' }] },
  setup(s) {
    const L = (n, w, o = 0) => s.wt(n, w) + o; s.P.p.root.scale.setScalar(.8); s.add(B(14, .2, 8, '#3a3a3a', 0, -.2, 0), ...N(9, i => B(14, .012, .025, '#777777', 0, .002, -2.6 + i * .7)), B(12, 7, .3, '#2a2a2a', 0, 0, -2.75), ...N(5, i => B(.07, 7, .05, '#4a4a4a', -4 + i * 2, 0, -2.58)));
    // the vault: a round door that swings open at the end
    const hole = C(1.24, 1.24, .1, '#050505', 0, 0, 0, 40).rx(PI / 2).at(0, 1.55, -2.62); const rim = T(1.3, .12, '#6a6a6a', 0, 1.55, -2.5, 40); const door = G(); const dz = G(C(1.2, 1.24, .26, '#343434', 0, 0, 0, 40).rx(PI / 2), T(.98, .05, '#8a8a8a', 0, 0, .28, 40), C(.5, .5, .1, '#262626', 0, 0, 0, 30).rx(PI / 2).at(0, 0, .26), ...N(10, i => C(.07, .07, .08, '#9a9a9a', 0, 0, 0, 10).rx(PI / 2).at(1.1 * cos(i * TAU / 10), 1.1 * sin(i * TAU / 10), .26))); const wheel = G(T(.42, .05, '#a0a0a0', 0, 0, 0, 30), ...N(3, i => rod([-.42 * cos(i * PI / 3), -.42 * sin(i * PI / 3), 0], [.42 * cos(i * PI / 3), .42 * sin(i * PI / 3), 0],   .035, '#a0a0a0')), S(.1, '#a0a0a0', 0, 0, 0, 1)).at(0, 0, .48); dz.add(wheel); dz.position.set(1.24, 0, 0); door.add(dz); door.position.set(-1.24, 1.55, -2.5); s.add(hole, rim, door);
    // a sandwich inside
    const lunch = G(R(.62, .1, .5, '#ffffff', 0, 0, 0, .04), R(.66, .05, .54, '#ffb347', 0, .1, 0, .02), R(.64, .05, .52, '#8a8a8a', 0, .15, 0, .02), R(.62, .12, .5, '#ffffff', 0, .2, 0, .05), C(.012, .012, .3, '#dddddd', 0, .3, 0, 6), S(.05, '#ff7a3a', 0, .6, 0, 1)).at(0, 1.2, -2.3); lunch.visible = false; s.add(lunch, R(1.1, .06, .7, '#bdbdbd', 0, 1.12, -2.38, .02));
    // the desk with the five switches
    s.add(B(3, .34, .6, '#3f3f3f', 0, 0, -.42)); s.add(R(3.0, .78, .72, '#565656', 0, 0, .35, .04), R(3.1, .07, .84, '#a8a8a8', 0, .78, .35, .02)); const lev = N(5, i => { const o = G(C(.045, .045, .46, '#e8e8e8', 0, 0, 0, 10), S(.12, '#ffa820', 0, .5, 0, 2)); o.position.set(LX(i), .86, .38); s.add(R(.3, .05, .42, '#2a2a2a', LX(i), .85, .38, .02), o); return o; });
    const bn = plate('AMAZON', 'Five switches #96', 2.9, 1.5, { bg: '#0a0a0a', c: '#ffffff', c2: '#0a0a0a', frame: '#8a8a8a', res: 500, fz: .11, lw: .86, ly: .4 }).at(0, 3.66, -1.7); s.add(bn, ...[-1, 1].map(q => rod([q * 1.2, 4.3, -1.8], [q * 1.2, 9, -1.8], .03, '#8a8a8a')));
    // when each flip happens: a few while it is explained, then the whole run
    const a = []; const demo = [L(4, 'flip', -.05), L(4, 'checks', .1)]; const t8 = L(8, 'flip', -.05), t9 = L(9, 'flip'), run = L(10) - .1, end = L(10, '31', .1); a.push([t8, 0], [t9, 1]); for (let k = 2; k < 31; k++) a.push([lerp(run, end, ((k - 2) / 28) ** .85), k]); s.FT = a; s.demo = demo; s.open = L(11, 'Access', .35); s.sfx.push(...a.map(([t], i) => ({ n: 'click', t, g: i < 2 ? .9 : .35 })), { n: 'click', t: demo[0], g: .8 }, { n: 'wrong', t: demo[1], g: .5 }, { n: 'creak', t: s.open, g: .7 }, { n: 'ding', t: L(11), g: .8 });
    s.at = t => { let k = 0; for (const [q, i] of a) if (t >= q) k = i + 1; return k; }; const far = [0, 2.4, 9.7], fl = [0, 2.08, 0], desk = [[0, 2.1, 6.3], [0, 1.2, 0], 36];
    glide(s, [[{ t: 0 }, [0, 3.62, 6.9], [0, 3.58, -1.7], 34], [{ t: .95 }, far, fl, 34, 1.9], [2, [0, 2.0, 5.9], [0, 1.25, 0], 36, 1.5], [3, [0, 2.0, 7.4], [0, 1.75, -1], 36, 1.4], [4, ...desk, 1.2], [5, far, fl, 34, 1.3], [11, [0, 2.0, 7.2], [0, 1.75, -1.5], 36, .8], [12, [.2, 1.9, .15], [0, 1.5, -2.3], 46, .8]], .5);
    return t => { const k = s.at(t), set = k ? FLIPS[k - 1][1] : [0, 0, 0, 0, 0]; const last = a.filter(q => t >= q[0]).pop(); lev.forEach((o, i) => { let up = set[i]; let r = up ? -.62 : .62; if (last && FLIPS[last[1]][0] === i) r = lerp(-r, r, eo((t - last[0]) / .14)); if (i === 2 && t < L(5)) { const u = eo((t - demo[0]) / .15) - eo((t - L(5) + .4) / .2) * (t > L(5) - .4 ? 1 : 0); if (t > demo[0]) r = lerp(.62, -.62, cl(u)); } o.rotation.x = r; });
      const o = eio((t - s.open) / 1.1); door.rotation.y = -1.9 * o; wheel.rotation.z = 5 * eio((t - s.open + .7) / .8) + (t > demo[0] && t < L(5) ? .25 * sin((t - demo[0]) * 18) * Math.exp(-(t - demo[0]) * 3) : 0); lunch.visible = o > .05; lunch.rotation.y = t * .8; lunch.position.y = 1.22 + .03 * sin(t * 2.4); s.P.p.root.position.set(.26 - 1.3 * eio((t - L(11)) / .7) * (t > L(11) ? 1 : 0), .34, -.42); s.P.p.root.rotation.y = t > L(11, 'Access', .4) ? 2.5 * eio((t - L(11, 'Access', .4)) / .5) : 0; };
  },
  draw(k) { const { g, t, L, on, off, said, s } = k; const P = p => X.project(s.camL, p), e = t >= k.tE;
    // title typed under the logo, stuck to the sign
    { const a = P([-1.45, 3.66 - .5, -1.6]), b = P([1.45, 3.66 - .5, -1.6]), w = b[0] - a[0]; if (a[1] > -80 && w > 100) { const z = w * .072; box(g, a[0] + w * .06, a[1] - z * .8, w * .88, z * 1.6, 4, 'rgba(4,16,10,.88)'); mono(g, '$ Five switches #96' + (t % .8 < .45 ? '_' : ' '), (a[0] + b[0]) / 2, a[1], z, '#eafff2'); } }
    const pan = (x, y, w, h, c = G1, a = 1) => { g.save(); g.globalAlpha *= a; box(g, x, y, w, h, 6, 'rgba(3,12,8,.93)', { sc: c, sw: 5 }); g.restore(); }; const kn = s.at(t), set = kn ? FLIPS[kn - 1][1] : [0, 0, 0, 0, 0];
    // up / down over each switch
    if ((said(2) && !said(3)) || said(8) && !said(11) || said(4) && !said(5)) N(5, i => { const kk = said(8) ? on(8) : said(4) ? on(4) : cl((t - L(2, '5') - i * .09) / .2); if (kk <= 0) return; const p = P([LX(i), 1.62, .38]); const fl = said(4) && !said(5) && i === 2 && t > s.demo[0]; const up = said(8) ? set[i] : said(2, 'up', -.1) && !said(3) ? (said(2, 'down', -.1) ? i % 2 : 1) : fl ? 1 : 0; g.save(); g.globalAlpha = kk; box(g, p[0] - 62, p[1] - 40, 124, 80, 6, 'rgba(3,12,8,.93)', { sc: up ? AM : G2, sw: 5 }); mono(g, up ? 'UP' : 'DN', p[0], p[1] + 3, 50, up ? AM : G1); mono(g, String(i + 1), p[0], p[1] + 66, 38, '#eafff2'); g.restore(); });
    if (said(3) && !said(4)) { const a = back(on(3, 'opens')); if (a > 0) { pan(540 - 330 * a, 1230, 660 * a, 130, AM); if (a > .8) mono(g, '1 setting opens it', 540, 1298, 54, AM); } }
    if (said(4, 'checks') && !said(5)) { const a = floor((t - L(4, 'checks')) * 6) % 3; pan(250, 230, 580, 130, RD); if (a || t > L(4, 'checks') + 1) mono(g, 'NOT THIS ONE', 540, 298, 66, RD); }
    if (said(4, 'fewest') && !said(6)) { pan(210, 1230, 660, 130); mono(g, 'fewest flips = ?', 540, 1298, 58, '#eafff2'); }
    if (said(5) && !said(6)) { const a = on(5); g.save(); g.globalAlpha = a; box(g, 540 - 130, 760, 260, 260, 10, 'rgba(3,12,8,.93)', { sc: G1, sw: 8 }); for (const q of [-1, 1]) box(g, 540 + q * 44 - 26, 815, 52, 150, 4, t % .9 < .6 ? G1 : G2); g.restore(); }
    if (said(6) && !said(8)) { pan(90, 730, 900, 140); row(g, [['2 x 2 x 2 x 2 x 2', G1, on(6, '2')], [' = 32', AM, on(6, '32', .3, -.1)]], 540, 803, 66, { font: 'Mono' }); if (said(7)) { pan(90, 890, 900, 140); row(g, [['32', AM, on(7)], [' - 1 free', G1, on(7, 'free', .3, -.2)], [' = 31', '#ffffff', on(7, '31', .3, -.1)]], 540, 963, 66, { font: 'Mono' }); } }
    // the settings fill up, one square each
    if (said(8) && !said(11, null, .6)) { const x0 = 156, y0 = 734, cs = 96; pan(110, 712, 860, 340); const seen = new Set([0]); let lastN = 0; for (let i = 0; i < kn; i++) { lastN = num(FLIPS[i][1]); seen.add(lastN); } for (let i = 0; i < 32; i++) { const x = x0 + (i % 8) * cs, y = y0 + floor(i / 8) * 62, on_ = seen.has(i), now = i === lastN; box(g, x, y, 86, 54, 4, now ? '#ffffff' : on_ ? G1 : 'rgba(31,157,87,.16)', { sc: G2, sw: 3 }); mono(g, i.toString(2).padStart(5, '0').split('').reverse().join(''), x + 43, y + 29, 24, on_ ? BGC : G2); } mono(g, `flips ${String(kn).padStart(2, '0')}/31`, 160, 1018, 46, AM, { al: 'left' }); mono(g, `tried ${seen.size}/32`, 920, 1018, 46, G1, { al: 'right' }); }
    // which switch the rule is talking about
    { const mk = (i, c, kk) => { if (kk <= 0) return; const p = P([LX(i), 1.62, .38]), b = 7 * abs(sin(t * 6)); box(g, p[0] - 70 - b, p[1] - 48 - b, 140 + b * 2, 96 + b * 2, 10, null, { sc: c, sw: 9 }); }; if (said(8, 'flip') && !said(9)) mk(0, AM, on(8, 'flip')); if (said(9, 'first') && !said(10)) mk(0, G1, on(9, 'first')); if (said(9, 'after', -.1) && !said(10)) mk(1, AM, on(9, 'after', .3, -.1)); }
    if (said(10, '31', .1) && !said(11, null, .6)) { const a = back((t - L(10, '31', .1)) / .3); g.save(); g.translate(540, 1250); g.scale(a, a); pan(-300, -90, 600, 180, G1); mono(g, '31 flips', 0, 8, 110, '#ffffff'); g.restore(); }
    if (said(11) && !e && !said(12)) { const a = floor(t * 7) % 2 || t > L(11) + .9; pan(110, 640, 860, 170); if (a) mono(g, 'ACCESS GRANTED', 540, 730, 98, G1); }
    if (said(12, 'lunch', -.3) && !e) { pan(300, 330, 480, 110, AM); mono(g, 'lunch.txt', 540, 388, 62, AM); }
    if (!e) { const q = g.createLinearGradient(0, 1400, 0, 1920); q.addColorStop(0, 'rgba(3,12,8,0)'); q.addColorStop(.16, 'rgba(3,12,8,.94)'); q.addColorStop(1, 'rgba(3,12,8,.94)'); g.fillStyle = q; g.fillRect(0, 1400, W, 520); } },
  shots: `
1 cam path long static | p:neutral+rest | #type:.5
2 cam path long static | p:think+rest | #click:.6@up ; #click:.6@down
3 cam path long static | p:worry+chin | #beep:.5@opens
4 cam path long static | p:focus+push, p:shock+rest@checks | -
5 cam path long static | p:think+chin | #tick
6 cam path long static | p:think+count | #beep:.4@2 ; #beep:.5@32
7 cam path long static | p:happy+rest | #beep:.5@31
8 cam path long static | p:focus+push | -
9 cam path long static | p:focus+push | -
10 cam path long static | p:focus+typefast | -
11 cam path long static | p:happy+cheer | -
12 cam path long static | p:shock+rest | #boing:.5
13 cam path long static | p:sus+rest | #pop:.6@simplytk.com ; #ding@link
`,
});
