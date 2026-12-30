// Paper, batch 8: a long strip of paper folded six times on a craft table (filter: paper). Runs on core/lesson.mjs
import { G, B, R, C, S, T, rod, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, orbit, guest, mouth, plate, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
const INK = '#3a2216', COR = '#e8603c';
const look = (bgt, bgb, o = {}) => ({ sun: [-.55, 1, .55], key: [1.26, 1.2, 1.08], sky: [.6, .6, .64], ground: [.44, .4, .36], bgt, bgb, bloom: 0, vig: 0, ao: .7, aor: .18, sat: 1.1, ...o });
const FIN = { ...SK.paper.fin, back: (g, a) => { g.save(); g.translate(0, (1 - a) * 1920); g.drawImage(sky(), -60, -60); cut(g, hill(300, 26, .006, 1), '#fff4dc', { sh: 30 }); g.drawImage(grain(), 0, 0); g.restore(); } }; const skin = { ...SK.paper, fin: FIN }; const F = {};
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
const soft = (P, n = 6) => P.flatMap((p1, i) => { const p0 = P[(i + P.length - 1) % P.length], p2 = P[(i + 1) % P.length], p3 = P[(i + 2) % P.length]; return N(n, j => { const t = j / n, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3); return [f(0), f(1)]; }); });
const circ = (r, n = 30, w = 0, sd = 0) => N(n, i => { const a = i / n * TAU, q = r * (1 + w * sin(a * 7 + sd)); return [q * cos(a), q * sin(a)]; });
const up = (pts, c, x = 0, y = 0, z = 0, d = .05) => poly(pts, d, c, x, y, z);
const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
const card4 = (w, h, r = .1) => soft([[-w / 2, -h / 2 + r], [-w / 2 + r, -h / 2], [w / 2 - r, -h / 2], [w / 2, -h / 2 + r], [w / 2, h / 2 - r], [w / 2 - r, h / 2], [-w / 2 + r, h / 2], [-w / 2, h / 2 - r]], 3);
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .7, ly: .4 }); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const cam = (s, at, rest, ask, wk) => orbit(s, [[{ t: 0 }, { at, az: 0, el: 2, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { at, az: 0, el: 2, fov: 34, h: rest * 1.02 }, 1.7], [ask, { at, az: 0, el: 2, fov: 34, h: rest * 1.05 }, 1], [`${wk}+-.8`, { at, az: 0, el: 2, fov: 34, h: rest }, 1.1]], .05);
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));


// ------------------------------------------------------------------ 534 · fold it six times. A craft table: one long paper strip, seen edge on so the layers can be counted
const CREAM = '#fffbee', MUST = '#f0a021', UP = '#e8432c', DOWN = '#2458d6', YC = 2.2, GAP = [.36, .36, .36, .34, .24, .14, .068];
// really fold it (right over left): which way each of the 63 creases goes, +1 up, -1 down
const DIR = (() => { let st = [N(64, i => [i, true])]; const d = []; for (let k = 0; k < 6; k++) { const w = st[0].length / 2; for (const L of st) { const [a, u] = L[w - 1], [b] = L[w]; d[Math.max(a, b)] = u ? -1 : 1; } st = [...st.map(L => L.slice(0, w)), ...st.slice().reverse().map(L => L.slice(w).reverse().map(([c, u]) => [c, !u]))]; } return d; })();
// layers after k folds, bottom to top: is each one upside down?
const FLIPS = N(7, k => { let f = [false]; for (let i = 0; i < k; i++) f = [...f, ...f.slice().reverse().map(x => !x)]; return f; });
const stackAt = F => { const k = Math.min(5, Math.floor(F)), f = F >= 6 ? 1 : F - k, p = eio(f / .7), q = eio((f - .7) / .3), m = 2 ** k, g = lerp(GAP[k], GAP[k + 1], p); return { k, f, p, q, m, g, y0: YC - m * (1 + p) * g / 2, X: x => -3.5 + (x + 3.5) * (1 + q) }; };
F.QQ534 = teased({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Sequences', 'Interview questions'], mood: 'day', look: look([.24, .5, .48], [.34, .6, .55], { key: [1.12, 1.08, 1.0] }), post: paper, music: 'lofi*.55', cy: [850, 920, 655], y0: 992, rowZ: 44, rowH: 58,
  facts: [['2@6', 'fold', '6 times', 'g'], ['2@right', '', 'right over left', 'b'], ['3@up', '', 'up or down?', 'r']],
  work: [['7@1', '1', '7@2', ' + 2', '7@4', ' + 4', '7@8', ' + 8', '7@16', ' + 16', '7@32', ' + 32', '7@63', ' = {g|63}'], ['8@dips', 'first crease: down'], ['10@31#1', '62 after it: 31 up, 31 down'], ['10@add', 'down: 31 + 1 = {g|32}']], answer: ['11@31', '31 up, 32 down'],
  cast: { w: ['s2 h:mop/blond t:hoodie/green l:navy f:white nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'w:sad+hold+look>cam', 13: 'w:flat+hold+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the craft room: a pinboard wall, the table with a cutting mat, scissors, glue, a pot of pencils
    s.add(B(30, 24, .2, '#3f7a72', 0, -8, -3.2), R(9.6, 7.6, .16, '#4c887e', 0, -1.4, -3.05, .1), ...[[-3.9, 5.6, '#f0a021'], [3.6, 5.9, '#e8603c'], [-4.1, -.6, '#fffbee']].map(([x, y, c]) => up(circ(.14, 16), c, x, y, -2.9, .08)));
    s.add(B(30, .5, 6, '#a86a3c', 0, -2.9, -.4), R(8.4, .06, 3.6, '#2f6f66', 0, -2.4, .2, .02), B(30, 5, .3, '#8a5530', 0, -7.9, 2.5));
    s.add(G(T(.26, .08, '#e8432c', -.3, 0, 0, 20), T(.26, .08, '#e8432c', .3, 0, 0, 20), rod([-.2, .2, 0], [.55, 1.1, 0], .06, '#c9ccd4'), rod([.2, .2, 0], [-.55, 1.1, 0], .06, '#c9ccd4')).at(-3.3, -2.05, .6).rz(-1.2), G(C(.45, .4, .9, '#2458d6', 0, 0, 0, 18), ...[['#f0a021', -.2, .2], ['#e8432c', .1, -.1], ['#fffbee', .28, .28]].map(([c, x, z]) => rod([x, .5, 0], [x * 1.9, 1.75, z], .07, c))).at(3.4, -2.35, -.5));
    // the strip as layers (left and right halves), each cream on one side and mustard on the other
    const half = () => { const top = B(1, 1, .34, CREAM), bot = B(1, 1, .34, MUST, 0, -1, 0), g = G(top, bot); s.add(g); return { g, set(flip) { const a = flip ? bot : top, b = flip ? top : bot; a.position.y = 0; b.position.y = -1; } }; };
    const LH = N(64, half), RH = N(64, half);
    // the strip opened out: 64 pieces, two halves each
    const SEG = N(128, () => { const top = B(1, .08, .9, CREAM, 0, 0, 0), bot = B(1, .08, .9, MUST, 0, -.08, 0), g = G(top, bot); s.add(g); return g; });
    const k0 = signboard(s, 'D. E. SHAW', 'Fold it six times #534', [0, YC - 1.3, 3], 0);
    // ---- how many folds are done at each moment, and how far it is laid out in rows
    const FK = [[0, 0]], fk = (t, v, d) => { const last = FK[FK.length - 1][1]; FK.push([t, last], [t + d, v]); };
    fk(w(2, 'fold'), 1, 1.3); fk(w(2, '6') - .1, 2, .6); fk(w(2, 'right') - .1, 3, 1.1); fk(w(2, 'left') + .3, 6, w(2, 'Then') - w(2, 'left') - .1); fk(w(2, 'open') - .25, 0, 1.0);
    fk(w(6, 'Every') - .1, 1, .8); fk(w(6, 'goes'), 2, .7); fk(w(6, 'at#1'), 3, .9);
    fk(w(7) - .25, 0, .55);
    const at7 = ['1', '2', '4', '8', '16', '32'].map(q => w(7, q)); at7.forEach((t, i) => fk(Math.max(FK[FK.length - 1][0], t - .2), i + 1, .75));
    fk(w(8) - .1, 1, .8); fk(w(8, 'always') - .1, 2, .8);
    fk(w(9, 'fold') - .1, 3, 1.0);
    fk(w(10) - .15, 0, .8);
    const foldAt = t => { let v = 0; for (let i = 1; i < FK.length; i += 2) { const [a, x] = FK[i], [b, y] = FK[i + 1]; if (t < a) break; v = lerp(x, y, cl((t - a) / Math.max(.01, b - a))); } return v; };
    const RK = [[w(2, 'open') + .7, 1], [w(6, 'Count') - .05, 0], [w(10) + .65, 1]];
    const rowsAt = t => { let v = 0; for (const [a, x] of RK) if (t >= a) v = lerp(v, x, eio((t - a) / .7)); return v; };
    const up1 = DIR.findIndex((d, i) => i > 2 && i < 14 && d === 1), down1 = DIR.findIndex((d, i) => i > up1 + 2 && i < 16 && d === -1);
    const bend = (i, t) => { if (!DIR[i]) return 0; let v = 0; if (i === up1) v = eio((t - w(3, 'roof') + .3) / .5); if (i === down1) v = eio((t - w(3, 'dip') + .2) / .5); if (i === up1 || i === down1) v *= 1 - eio((t - w(4) + .1) / .5); const q = DIR[i] > 0 ? w(10, '31#1') : w(10, '31#2'); if (i !== 32) v = Math.max(v, eio((t - q) / .5)); else v = Math.max(v, eio((t - w(10, 'add')) / .5)); return v * DIR[i] * .27; };
    const point = (i, row, t, R_) => { const fx = -3.5 + 7 * i / 64, rx = -3.75 + 7.5 * (i - 16 * row) / 16, ry = 3.85 - 1.1 * row; return [lerp(fx, rx, R_), lerp(YC, ry, R_) + bend(i, t)]; };
    s.my = { foldAt, rowsAt, point, up1, down1, at7 };
    s.sfx.push(...[1, 3, 5].map(i => ({ n: 'paper', t: FK[i][0], g: .5 })), { n: 'paper', t: w(2, 'open'), g: .6 }, { n: 'paper', t: w(6, 'Every'), g: .5 }, ...at7.map(t => ({ n: 'paper', t: t - .2, g: .45 })), { n: 'paper', t: w(9, 'fold'), g: .5 }, { n: 'pop', t: w(10, '31#1'), g: .4 }, { n: 'pop', t: w(10, '31#2'), g: .4 }, { n: 'ding', t: w(11, '31'), g: .5 });
    const own = guest(s, 'w', { from: 'left', x: 340, y: 640, h: 240, yaw: .2 });
    // the swan that wasn't: a crumpled strip with a sorry neck
    const sw = [[-.9, -.1], [-.45, .25], [-.15, -.2], [.2, .2], [.45, -.15], [.6, .5], [.5, .9], [.85, .95], [1.05, .7]];
    const swan = G(...sw.slice(1).map((b, i) => { const a = sw[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return G(B(L + .06, .1, .5, CREAM, 0, 0, 0), B(L + .06, .1, .5, MUST, 0, -.1, 0)).at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, i * .012).rz(Math.atan2(b[1] - a[1], b[0] - a[0])); })); swan.add(up(circ(.24, 16), CREAM, 1.08, .74, .1, .3), up([[0, .12], [.45, -.06], [0, -.12]], '#e8432c', 1.22, .72, .1, .2), up(circ(.05, 10), INK, 1.14, .8, .3, .06), up([[-.75, 0], [.15, .05], [-.95, .8]], CREAM, 0, .08, .2, .1), up([[-.6, .06], [-.05, .08], [-.75, .55]], MUST, 0, .08, .3, .08)); s.add(swan);
    const AT = [0, YC, 0];
    orbit(s, [[{ t: 0 }, { at: [0, YC - 1.3, 3], el: 2, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { at: AT, el: 7, h: 16.4, fov: 22 }, 1.5], [{ t: s.u[3].s - .82 }, { at: AT, el: 7, h: 16.6, fov: 22 }, .9]], .05);
    return t => {
      k0(t); own(t); swan.visible = t >= s.gst + .25; if (swan.visible) place(s, t, swan, { x: 660, y: 720, h: 190, unit: 1.2, up: .35, near: .5, roll: .06 });
      const Fv = foldAt(t), R_ = rowsAt(t), flat = Fv < .001, S_ = stackAt(Fv);
      SEG.forEach((o, j) => { o.visible = flat; if (!flat) return; const cell = j >> 1, row = cell >> 4, a = point(cell, row, t, R_), b = point(cell + 1, row, t, R_), mid = [(a[0] + b[0]) / 2, lerp(YC, 3.85 - 1.1 * row, R_)], P0 = j % 2 ? mid : a, P1 = j % 2 ? b : mid; o.position.set((P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2, 0); o.rotation.z = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]); o.scale.set(Math.hypot(P1[0] - P0[0], P1[1] - P0[1]) * 1.02, 1.5, 1); });
      const { m, p, q, g, y0, X } = S_, th = g * .3, folding = !flat && Fv < 6, ax = y0 + m * g;
      for (let j = 0; j < 64; j++) {
        const L = LH[j], R2 = RH[j], on = !flat && (Fv >= 6 ? j < 64 : j < m);
        L.g.visible = R2.g.visible = false; if (!on) continue;
        if (Fv >= 6) { L.g.visible = true; L.set(FLIPS[6][j]); L.g.position.set(0, YC - 32 * GAP[6] + (j + .5) * GAP[6], 0); L.g.scale.set(7, GAP[6] * .3, 1); L.g.rotation.z = 0; continue; }
        const y = y0 + (j + .5) * g, fl = FLIPS[S_.k][j];
        L.g.visible = R2.g.visible = true; L.set(fl); R2.set(fl);
        L.g.position.set(X(-1.75), y, 0); L.g.scale.set(3.5 * (1 + q), th, 1); L.g.rotation.z = 0;
        const th_ = PI * p, r = 1.75, dy = y - ax; R2.g.position.set(X(r * cos(th_) - dy * sin(th_)), ax + r * sin(th_) + dy * cos(th_), 0); R2.g.scale.set(3.5 * (1 + q), th, 1); R2.g.rotation.z = th_;
      }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.5) return;
    const Fv = m.foldAt(t), R_ = m.rowsAt(t), u = P([.5, YC, 0])[0] - P([-.5, YC, 0])[0];
    const tag = (txt, x, y, col, q, z = 48) => k.tag(txt, P([x, y, .45]), col, { z, k: q });
    const top = (txt, col, q, z = 50) => k.tag(txt, [540, 362], col, { z, k: q });
    const tri = (x, y, d, col, r = 17, a = 1) => k.pts([[x - r, y + r * .6 * d], [x + r, y + r * .6 * d], [x, y - r * d]], col, 3, { close: 1, fill: col, a });
    // ---- the strip opened out: creases
    if (Fv < .001 && R_ > .98) {
      for (let i = 1; i < 64; i++) { const row = (i - 1) >> 4, [x, y] = m.point(i, row, t, 1), ry = 3.85 - 1.1 * row, b = y - ry; const p = P([x, y, .46]);
        if (Math.abs(b) < .02) { const a = P([x, ry + .12, .46]), c = P([x, ry - .16, .46]); k.seg(a[0], a[1], c[0], c[1], '#7a5a40', 4, { casing: null }); }
        else { const d = b > 0 ? 1 : -1, q = P([x, y + d * .36, .46]); tri(q[0], q[1], d, d > 0 ? UP : DOWN, 17); } }
    }
    if (past('2@open') && !past(3)) top('opened out flat', 'w', on('2@open+.8', .3), 46);
    if (past('3@roof') && !past(4)) { const a = m.point(m.up1, 0, t, 1); tag('up: a roof', a[0], a[1] + .95, 'r', on('3@roof', .3), 46); if (past('3@dip')) { const b = m.point(m.down1, 0, t, 1); tag('down: a valley', b[0] + .5, b[1] - .75, 'b', on('3@dip', .3), 46); } }
    // ---- right over left
    if (past('2@right') && !past('2@Then')) { const q = on('2@right', .7); const pts = N(15, i => { const a = PI * i / 14 * 1; return [2.2 * cos(a), YC + 1.75 + 1.0 * sin(a), .5]; }); k.path(pts, 'r', 11, { k: q }); if (q >= 1) { const e = P(pts[14]); k.pts([[e[0], e[1] + 8], [e[0] - 24, e[1] - 30], [e[0] + 24, e[1] - 30]], 'r', 3, { close: 1, fill: 'r' }); } }
    // ---- creases in the layers: a dot beside each layer that just got one
    // the fold just made (k + 1) went through 2^k layers: one dot each, spread beside the stack in the same order
    const dots = (colour, q) => { const n = 2 ** (Math.round(Fv) - 1), gap = Math.min(.36, 4.4 / n), rr = Math.max(5, Math.min(15, gap * u * .4)); for (let j = 0; j < n; j++) { const p = P([3.9, YC + (j - (n - 1) / 2) * gap, .45]); k.disc('', p[0], p[1], rr, colour ? (FLIPS[Math.round(Fv) - 1][j] ? UP : DOWN) : 'g', { a: q }); } };
    const settled = Math.abs(Fv - Math.round(Fv)) < .001 && Fv > .5;
    if (past('6@crease') && !past(7) && settled) { dots(false, on('6@crease', .25)); top('through 4 layers: 4 creases', 'g', on('6@crease', .3), 46); }
    else if (past(6) && !past(7)) top('every layer gets one', 'w', on('6@layers', .3), 46);
    if (past(7) && !past(8)) { const i = m.at7.filter(q => t >= q - .2).length; if (i > 0) { const n = 2 ** (i - 1); if (settled && Math.round(Fv) === i) dots(false, 1); top(past('7@63') ? '63 creases' : `${n} layer${n > 1 ? 's' : ''}: ${n} crease${n > 1 ? 's' : ''}`, 'g', 1, 50); } }
    if (past('8@dips') && !past('8@After')) { const p = P([3.95, YC, .45]); tri(p[0], p[1], -1, DOWN, 26, on('8@dips', .3)); top('first crease: down', 'b', on('8@dips', .3)); }
    if (past('8@half') && !past(9)) { const n = Math.round(Fv); if (settled) { const fl = FLIPS[n], gg = GAP[n]; fl.forEach((f, j) => { if (!f) return; const y = YC + (j - (fl.length - 1) / 2) * gg, a = P([-3.75, y, .45]); k.seg(a[0] - 34, a[1], a[0] - 4, a[1], 'g', 12); }); } top('half are upside down', 'g', on('8@half', .3)); tag('orange side up = upside down', 0, YC - 2.0, 'g', on('8@upside', .3), 44); }
    if (past(9) && !past(10)) { if (settled && Math.round(Fv) === 3) { dots(true, on('9@half#1', .25)); } if (past('9@half#1')) top('4 new: 2 down, 2 up', 'w', on('9@half#1', .3)); else top('fold again', 'w', 1, 46); }
    // ---- the count
    if (past(10) && !past(12)) {
      const first = P([3.75, 3.85 - 1.1, .46]);
      if (past('10@62') && !past('10@31#1')) top('62 after the first', 'w', on('10@62', .3));
      if (past('10@31#1')) k.tag('31 up', [300, 362], 'r', { z: 52, k: on('10@31#1', .3) });
      if (past('10@31#2')) k.tag(past('11@32') ? '32 down' : past('10@add') ? '31 + 1 down' : '31 down', [750, 362], 'b', { z: 52, k: on('10@31#2', .3) });
      if (past('10@add') && !past('11@31')) { k.pts(N(25, i => [first[0] + 40 * cos(TAU * i / 24), first[1] + 40 + 62 * sin(TAU * i / 24)]), 'g', 9, { a: on('10@add', .3) }); }
    }
  },
});
export default F;
