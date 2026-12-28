// Model village, batch six, three: a fire drill in a model house at twilight, a blossom-time town grid, five villages on a bright snowy morning. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, lathe, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, col, Tex, rod, fuse, rr, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, rich, widthOf } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const F = {}, O = (at, el, wd, fov = 12, az = 0) => ({ at, az, el, h: wd * 16 / 9, fov }), hue = (m, c) => { const q = col(c); m.r = q.r; m.g = q.g; m.b = q.b; };
// the village skin with another colour at the bottom of the screen. dark = white captions
const skin = (rgb, dark) => ({ ...SK.village, scrim: g => { const q = g.createLinearGradient(0, 1390, 0, 1920); q.addColorStop(0, `rgba(${rgb},0)`); q.addColorStop(.34, `rgba(${rgb},.94)`); q.addColorStop(1, `rgba(${rgb},.94)`); g.fillStyle = q; g.fillRect(0, 1390, 1080, 530); }, ...(dark ? { capt: { ...SK.village.capt, c: '#ffffff', c2: '#ffcf5e', sc: `rgba(${rgb},.96)` }, capt2: { c: '#13315c', link: '#1547e0' } } : {}) });
const lens = (s, t) => { const c = s.cams.path(t), h = 2 * Math.hypot(...c.look.map((v, i) => v - c.eye[i])) * Math.tan(c.fov * PI / 360); s.lk.aor = Math.min(.9, h * .027); s.lk.maxsh = Math.max(16, h * .62); return h; };
// a white card with one or more lines on it. rows: [text, size, colour]
const card = (k, p, rows, c, { k: q = 1, a = 1, sc = 1, bg = '#ffffff', dy = 0 } = {}) => { if (q <= 0 || a <= 0) return; const { g, S: K } = k, v = p.length === 3 ? k.P(p) : p, f = K.num, H = rows.map(r => r[1] * 1.13), w = Math.max(...rows.map(r => widthOf(g, K, r[0], r[1], f))) + 34, h = H.reduce((x, y) => x + y, 0) + 16, e = Math.max(.01, q >= 1 ? 1 : back(q)) * sc; g.save(); g.globalAlpha *= a * cl(q * 2); g.translate(v[0], v[1] + dy); g.scale(e, e); rr(g, -w / 2, -h / 2 + 6, w, h, 24); g.fillStyle = 'rgba(19,49,92,.26)'; g.fill(); rr(g, -w / 2, -h / 2, w, h, 24); g.fillStyle = bg; g.fill(); g.strokeStyle = k.C(c); g.lineWidth = 6; g.stroke(); let y = -h / 2 + 8; rows.forEach((r, i) => { rich(g, K, r[0], 0, y + H[i] / 2 + r[1] * .02, r[1], { al: 'center', font: f, c: k.C(r[2] || c) }); y += H[i]; }); g.restore(); };
const house = (x, z, k, roof, wall = '#f6e7d2', ry = 0, cap) => G(B(.9, .6, .72, wall), poly([[-.56, 0], [.56, 0], [0, .46]], .86, roof, 0, .6, -.43), cap && poly([[-.33, .19], [0, .48], [.33, .19], [0, .39]], .9, cap, 0, .6, -.45), B(.16, .32, .03, '#6b4128', 0, 0, .37), ...[-1, 1].map(q => B(.19, .19, .03, '#ffd072!', q * .28, .24, .37)), B(.13, .38, .13, '#a5533a', .24, .76, -.1)).at(x, 0, z).ry(ry).sc(k);
const fir = (x, z, k, c = '#2f7560', cap) => G(C(.05, .07, .18, '#6b4a30', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(0, .36 - i * .08, .38, c, 0, .13 + i * .22, 0, 8)), cap && C(0, .15, .18, cap, 0, .76, 0, 8)).at(x, 0, z).sc(k);
const bush = (x, z, k, c) => G(C(.06, .09, .4, '#7a5236', 0, 0, 0, 6), S(.34, c, 0, .62, 0, 1), S(.23, shade(c, 1.08), .17, .8, .06, 1), S(.2, shade(c, .9), -.2, .72, -.04, 1)).at(x, 0, z).sc(k);
const sink = (bd, t, y, d) => { const k = ei((t - 1.45) / .9); bd.position.y = y - d * k; bd.visible = k < 1; };
const sign = (firm, title, o = {}) => G(plate(firm, title, 3.4, 2.1, { bg: '#10243f', c: '#ffffff', c2: '#ffd76a', frame: '#f2ead8', res: 420, d: .1, fz: .068, ...o }), ...[-1, 1].map(q => C(.09, .09, 2.8, '#8a5f3c', q * 1.3, -3.6, -.08, 8)));
const moveB = (o, a, b, y = 0) => { o.position.set((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2); o.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); return o; };
const strip = (a, b, wd, th, c, y = 0) => moveB(B(wd, th, Math.hypot(b[0] - a[0], b[1] - a[1]), c), a, b, y);
// when a whole word is said (wt also matches longer words that start the same)
const ex = (s, n, word, nth = 1) => { const u = s.u[n - 1]; let c = nth; for (let i = 0; i < u.ws.length; i++) if (u.ws[i].replace(/[^A-Za-z0-9]/g, '').toLowerCase() === word.toLowerCase() && !--c) return u.w[i][0]; throw new Error(s.id + ': no word ' + word + ' in line ' + n); };
// where something is when it travels. legs: [arrival time, [x, z], seconds]
const travel = (legs, t) => { let p = legs[0][1], a = p, u = 1; for (const [t1, q, d = .55] of legs.slice(1)) { if (t < t1 - d) break; a = p; p = q; u = cl((t - t1 + d) / d); } const e = eio(u); return [lerp(a[0], p[0], e), lerp(a[1], p[1], e), u, a, p]; };
// a toy warden: orange coat, red helmet. About 1 unit tall
const warden = () => G(...[-1, 1].map(q => B(.11, .24, .13, '#1f2a44', q * .09, 0, 0)), R(.38, .38, .26, '#ff8a1f', 0, .22, 0, .08), B(.4, .07, .28, '#fff36a!', 0, .36, 0), ...[-1, 1].map(q => B(.08, .28, .1, '#ff8a1f', q * .24, .3, 0)), S(.17, '#f2c49a', 0, .75, 0, 2), ...[-1, 1].map(q => S(.022, '#1b1626', q * .06, .77, .162, 1)), S(.19, '#d8241c', 0, .84, -.01, 2).sc(1, .68, 1), C(.23, .23, .035, '#d8241c', 0, .83, 0, 16));
// ------------------------------------------------------------------ 280 · knocking on every door
const RM = { A: [-3.05, -1.6], B: [0, 0], C: [3.05, -1.6], D: [0, -3.0], E: [3.05, 1.6], F: [0, 3.0], G: [-3.05, 1.6] };
const DOORS = ['AB', 'AG', 'BC', 'BD', 'BE', 'BF', 'BG', 'CE'];
const LET = { A: [-.66, -.62], B: [.78, 0], C: [.66, -.62], D: [.78, -.5], E: [.66, .62], F: [.82, .55], G: [-.66, .62] };
const stand = v => v === 'F' ? [.42, 3.02] : RM[v];
F.QQ280 = lesson({
  skin: skin('14,34,52', 1), n: 16, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'dusk', look: { sun: [-.45, .8, .4], key: [1.12, .98, .9], sky: [.46, .52, .72], ground: [.3, .34, .42], bgt: [.08, .14, .32], bgb: [.3, .4, .56], bloom: .06, vig: .1, sat: 1.14, ao: .85, blur: 0 }, music: 'quirky*.45', cy: [760, 935, 660], y0: 1040, rowH: 56,
  facts: [['2@7', 'rooms', '7', 'b'], ['3@twice', 'door used twice', 'counts 2', 'r']],
  cast: { k: ['s2 h:crop/brown beard:brown t:tee/#eeb893 l:#eeb893 f:#eeb893 hat:beanie/#ff7fb0 nomark', -.3, 3.12, 0, { to: 'cam', arm: 'rest', base: 'sit', seat: .4 }] }, acts: { 15: 'k:flat+rest', 16: 'k:sus+rest' },
  work: [['6@6', 'never going back: {b|6 doors}'], ['10@4', 'D, F, AG, CE: {p|4 bits}'], ['11@again', '2 middle bits: back to B'], ['12@plus', '6 + 2 = {r|8}']], answer: ['14@8', '8 doors'],
  set(s) {
    const w = (n, q, nth) => ex(s, n, q, nth), add = (...o) => s.add(...o), r = rng('doors'), qp = s.u[14].s;
    add(B(90, .5, 90, '#3f7462', 0, -.56, 0)); const deco = G();
    for (let i = 0, n = 0; i < 1500 && n < 90; i++) { const x = (r() - .5) * 28, z = (r() - .5) * 30 - 2; if (abs(x) < 5.3 && z > -5 && z < 5.6 || abs(x) < 4.5 && z >= 5.6) continue; deco.add(n % 8 === 3 ? house(x, z, 1 + r() * .3, ['#d9473a', '#3f78c9', '#e0a02c', '#8a55b5'][n % 4], '#f6e7d2', r() - .5) : r() < .5 ? fir(x, z, .9 + r() * .8, '#255a4c') : bush(x, z, .7 + r() * .6, '#3f8c62')); n++; }
    add(fuse(deco));
    add(R(8.5, .1, 8.3, '#22485a', 0, -.12, 0, .2));
    // ---- the doors: a passage with a door frame half way, and a light strip
    const doors = DOORS.map((d, i) => { const a = RM[d[0]], b = RM[d[1]], m = strip(a, b, .5, .04, '#e3cfa6', -.03 + i * .0006), lit = strip(a, b, .2, .02, '#ffd23f!', .022), ang = Math.atan2(b[0] - a[0], b[1] - a[1]), mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; const fr = G(...[-1, 1].map(q => B(.09, .34, .12, '#8a5a34', q * .3, 0, 0)), B(.04, .28, .26, '#b9773f', -.3, 0, .15)).at(mx, 0, mz).ry(ang); add(m, lit, fr); return lit; });
    // ---- the rooms: a floor and corners of walls
    const floors = {}; for (const v in RM) { const [x, z] = RM[v], m = B(1.7, .06, 1.7, '#f6e7d2', x, -.05, z); add(m); floors[v] = m; add(G(...[-1, 1].flatMap(a => [-1, 1].flatMap(b => [B(.46, .26, .09, '#c9563f', a * .62, 0, b * .82), B(.09, .26, .46, '#c9563f', a * .82, 0, b * .62)]))).at(x, 0, z)); }
    // the bath in room F
    add(G(R(.86, .34, .68, '#ffffff', 0, 0, 0, .14), B(.72, .02, .54, '#8fd0f0', 0, .34, 0), ...N(16, () => S(.06 + r() * .06, '#ffffff', (r() - .5) * .7, .36 + r() * .04, .08 + r() * .2, 1)), S(.07, '#ffd23f', .3, .42, .22, 1), C(.02, .02, .2, '#c9ccd4', -.34, .34, -.2, 8)).at(-.3, 0, 3.18));
    // a fire in the corner of the house
    const fire = N(7, i => { const o = G(C(0, .2, .6, '#ff6a1f!', 0, 0, 0, 7), C(0, .11, .38, '#ffd23f!', 0, .02, .08, 7)).at(2.55 + (i % 4) * .42 + (i > 3 ? .2 : 0), -.04, -3.75 + (i > 3 ? .45 : 0)); add(o); return o; });
    const me = warden(); me.scale.setScalar(1.05); add(me);
    const bd = sign('KPMG', 'Knocking on every door #280', { fz: .075 }); bd.position.set(0, 2.5, 4.9); add(bd);
    // ---- where you walk
    const L = [[0, stand('B')]], go = (t, v, d) => L.push([t, stand(v), d]);
    go(w(3, 'back') + .1, 'A', .6); go(w(3, 'been') + .4, 'B', .6);
    go(w(3, 'door') + .3, 'D', .55); go(w(3, '2') + .1, 'B', .55);
    go(w(7, 'go') + .2, 'D', .7); go(w(7, 'out') + .2, 'B', .6);
    go(w(8, 'B') - .2, 'D', .7);
    go(w(9, 'saves') + .4, 'B', .8);
    go(w(12, '6') + .2, 'A', .8);
    const route = [['G', w(13, 'G')], ['B', w(13, 'B', 1)], ['C', w(13, 'C')], ['E', w(13, 'E')], ['B', w(13, 'B', 2)], ['D', w(13, 'D')], ['B', w(13, 'B', 3)], ['F', w(13, 'F')]];
    const steps = route.map(([v, t], i) => { const d = Math.min(.55, i ? t - route[i - 1][1] : .55); go(t + .1, v, d); return t + .1; });
    s.my = { qp, L, steps };
    orbit(s, [[{ t: 0 }, O([0, 2.5, 4.9], 6, 4.2, 30), 0], [{ t: 1.0 }, O([0, 0, 0], 63, 9.6, 14), 1.8], [{ t: s.u[5].s - .9 }, O([0, 0, 0], 63, 10.1, 14), .9], [{ t: qp - .65 }, O([.02, .55, 3.05], 24, 3.0, 28), 1.0]], .12);
    s.sfx.push({ n: 'fire', t: w(2, 'fire'), g: .3 }, ...steps.map(t => ({ n: 'tick', t, g: .4 })));
    return t => {
      lens(s, t); sink(bd, t, 2.5, 4.8);
      fire.forEach((o, i) => { o.visible = t > w(2, 'fire') - .15 && t < qp - .6; o.scale.set(1, .8 + .35 * sin(t * 9 + i * 2.1) * sin(t * 5.3 + i), 1); });
      const p = travel(L, t), moving = p[2] > 0 && p[2] < 1; me.position.set(p[0], moving ? .09 * abs(sin(p[2] * PI * 4)) : 0, p[1]); me.rotation.y = moving ? Math.atan2(p[4][0] - p[3][0], p[4][1] - p[3][1]) : 0;
      const man = s.P.k; man.root.position.set(-.3, -.05, 3.14); man.root.scale.setScalar(.6);
      // ---- what is lit
      const on = (a, b = 1e9) => t > a && t < b, bits = on(s.u[9].s - .1, s.u[12].s - .2);
      for (const v in RM) {
        let c = '#f6e7d2';
        if (on(w(3, 'any') - .1, w(3, 'And') - .1) && Math.floor((t - w(3, 'any')) * 7) % 7 === 'ABCDEFG'.indexOf(v)) c = '#ffd23f';
        if (on(s.u[6].s - .1, s.u[7].s - .1)) c = v === 'D' || v === 'F' ? '#ffd23f' : '#8f8a9a';
        if (on(s.u[7].s - .1, s.u[8].s - .1)) c = v === 'B' && t > w(8, 'B') - .1 ? '#ff8a6a' : v === 'D' || v === 'F' ? '#ffd23f' : '#8f8a9a';
        if (on(s.u[8].s - .1, s.u[9].s - .1)) c = v === 'D' || v === 'F' ? '#ffd23f' : '#8f8a9a';
        if (bits) {
          const ag = 'AG'.includes(v), ce = 'CE'.includes(v);
          c = v === 'B' ? (t > w(11, 'B') - .1 ? '#ff8a6a' : '#8f8a9a') : ag ? '#ffc04a' : ce ? '#6fcf8a' : v === 'D' ? '#b694f0' : '#5fb4f0';
          if (t < w(10, 'A') - .1 && v !== 'B') c = '#8f8a9a'; else if (t < w(10, 'C') - .1 && (ce || v === 'D' || v === 'F')) c = '#8f8a9a'; else if (t < w(10, '4') - .2 && (v === 'D' || v === 'F')) c = '#8f8a9a';
          if (on(w(11, '2') - .1) && (ag || v === 'F')) c = '#8f8a9a';
        }
        hue(floors[v].material, c);
      }
      DOORS.forEach((d, i) => { let c = null;
        if (on(w(2, 'lines') - .1 + i * .07, w(3, 'any') - .1)) c = '#ffd23f!';
        if (on(w(3, 'door') - .3, s.u[3].s - .1) && d === 'BD') c = '#ff4133!';
        if (on(w(7, 'only') - .1, s.u[8].s - .1) && (d === 'BD' || d === 'BF')) c = '#ff4133!';
        if (on(w(10, 'A') - .1, s.u[10].s - .1) && d === 'AG') c = '#ff8a1f!'; if (on(w(10, 'C') - .1, s.u[10].s - .1) && d === 'CE') c = '#1f9d5c!';
        if (on(w(11, 'come') - .1, s.u[12].s - .1) && (d === 'BD' || d === 'BC' || d === 'BE')) c = d === 'BD' ? '#8a55e5!' : '#1f9d5c!';
        steps.forEach((ts, j) => { const u = 'AGBCEBDBF', e = [u[j], u[j + 1]].sort().join(''); if (e === d && t > ts - .5 && t < qp - .65) c = '#ff8a1f!'; });
        doors[i].visible = !!c; if (c) hue(doors[i].material, c); });
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, M_ = s.my, w = (n, q, nth) => ex(s, n, q, nth), fade = 1 - cl((t - M_.qp + .65) / .25); if (fade <= 0) return;
    const at = (v, dx = 0, dz = 0, y = .2) => P([RM[v][0] + dx, y, RM[v][1] + dz]), mid = (a, b, dx = 0, dy = 0) => { const p = P([(RM[a][0] + RM[b][0]) / 2, .25, (RM[a][1] + RM[b][1]) / 2]); return [p[0] + dx, p[1] + dy]; };
    const line6 = t > s.u[5].s - .1 && t < s.u[6].s - .15;
    if (t > w(2, '7') - .2 && !line6) Object.keys(RM).forEach((v, i) => { const p = at(v, ...LET[v]); k.disc(v, p[0], p[1], 34, 'b', { k: cl((t - w(2, '7') - i * .08) / .3), a: fade, tc: '#ffffff' }); });
    if (past('2@fire+-.1') && t < w(3, 'any') - .2) card(k, [742, 345], [['fire!', 56]], 'r', { k: on('2@fire', .3) });
    // a door used twice
    const count = (p, t1, t2) => { if (t < t1) return; card(k, p, [[t < t2 ? '1' : '1 + 1 = 2', 56]], 'r', { k: cl((t - t1) / .25), a: fade }); };
    if (t < s.u[3].s - .1) count(mid('B', 'D', -175), w(3, 'door'), w(3, '2') - .3);
    // seven rooms in a row would need six doors
    if (line6) { const a = cl((t - s.u[5].s + .1) / .25) * (1 - cl((t - s.u[6].s + .4) / .25)); g.save(); g.globalAlpha *= a; g.fillStyle = 'rgba(10,24,48,.9)'; rr(g, 20, 420, 1040, 490, 40); g.fill(); card(k, [540, 530], [['never going back:', 56]], 'w', {});
      const X = i => 90 + i * 150; for (let i = 0; i < 7; i++) { const q = cl((t - w(6, '7') - i * .09) / .25); if (i) { const e = cl((t - w(6, 'back') - (i - 1) * .2) / .2); k.seg(X(i - 1) + 44, 690, X(i) - 44, 690, e > 0 ? 'g' : 's', 14); if (e > 0) k.disc(String(i), X(i) - 75, 620, 30, 'r', { k: e, tc: '#ffffff' }); } g.fillStyle = '#f6e7d2'; g.strokeStyle = '#c9563f'; g.lineWidth = 9; const z = Math.max(.01, back(q)); rr(g, X(i) - 44 * z, 690 - 44 * z, 88 * z, 88 * z, 12); g.fill(); g.stroke(); }
      if (past('6@6+-.1')) card(k, [540, 835], [['7 rooms, 6 doors', 62]], 'b', { k: on('6@6', .3) }); g.restore(); }
    if (t > w(7, 'D') - .2 && t < s.u[7].s - .1) { count(mid('B', 'D', -175), w(7, 'go') - .2, w(7, 'out') - .2); if (t > w(7, '1') - .1) card(k, mid('B', 'F', -175), [['1 door', 52]], 'r', { k: cl((t - w(7, '1') + .1) / .25) }); }
    if (past('8@middle+-.1') && t < s.u[8].s - .1) card(k, at('B', -1.75, 0), [['middle', 56]], 'r', { k: on('8@middle', .3) });
    if (t > s.u[8].s - .1 && t < s.u[9].s - .1) { const tag = (v, str, c, t0) => { if (t > t0 - .1) card(k, at(v, -1.75, 0), [[str, 54]], c, { k: cl((t - t0 + .1) / .25) }); }; tag('D', 'START', 'n', w(9, 'start')); tag('F', 'END', 'r', w(9, 'finish')); if (past('9@saves+-.1')) card(k, mid('B', 'D', 130), [['only 1', 54]], 'n', { k: on('9@saves', .3) }); }
    // four bits
    const num = (p, str, c, t0, b) => { if (t > t0 - .1 && t < b) k.disc(str, p[0], p[1], 48, c, { k: cl((t - t0 + .1) / .3), tc: '#ffffff' }); };
    const e10 = s.u[10].s - .1; num(at('A', 0, 1.6), '1', 'g', w(10, 'A'), e10); num(at('C', 0, 1.6), '2', 'n', w(10, 'C'), e10); num(at('D', -1.5, 0), '3', 'p', w(10, '4') - .2, e10); num(at('F', -1.5, 0), '4', 'b', w(10, '4'), e10);
    if (t > s.u[10].s - .1 && t < s.u[11].s - .1) { if (past('11@start+-.1')) card(k, at('A', .35, 1.6), [['START', 52]], 'n', { k: on('11@start', .3) }); if (past('11@finish+-.1')) card(k, at('F', -1.7, 0), [['END', 52]], 'r', { k: on('11@finish', .3) }); }
    if (past('11@come+-.1') && t < s.u[12].s - .1) for (const v of ['D', 'C', 'E']) { const a = at(v), b = at('B'), q = on('11@come', .5); k.arrow(lerp(a[0], b[0], .2), lerp(a[1], b[1], .2), lerp(a[0], b[0], .72), lerp(a[1], b[1], .72), 'r', 12, { k: q }); }
    if (t > s.u[11].s - .1 && t < s.u[12].s - .1) { if (past('12@2+-.1')) { card(k, mid('B', 'D', 150), [['+1', 60]], 'r', { k: on('12@2', .25) }); card(k, mid('C', 'E', -105), [['+1', 60]], 'r', { k: on('12@2+.2', .25) }); } if (past('12@6+-.1')) card(k, [300, 355], [[past('12@plus+.2') ? '6 + 2' : '6', 60]], 'r', { k: on('12@6', .25) }); }
    // the walk
    if (t > s.u[12].s - .1) { const n = M_.steps.filter(x => t >= x - .05).length; card(k, [285, 355], [[`doors: ${n}`, 56]], 'r', { k: cl((t - s.u[12].s + .1) / .3), a: fade }); }
  },
});
// ------------------------------------------------------------------ 52 · how many ways across. Corner (i, j): i blocks right, j blocks up
const U = 1.05, PT = (i, j, y = .1) => [(i - 3.5) * U, y, (3.5 - j) * U], WAYS = N(8, () => []);
for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) WAYS[i][j] = !i || !j ? 1 : WAYS[i - 1][j] + WAYS[i][j - 1] + WAYS[i - 1][j - 1];
const ROUTES = [['RRURDURRUUDU', '#e0383e'], ['UUDDRURRURRU', '#7c42c4'], ['DRRRUUUDRUU', '#1767dd'], ['URDRURDUDR', '#e8890c'], ['RDDDUURUDR', '#16834f']];
const route = str => { let i = 0, j = 0; const L = [[0, 0]]; for (const c of str) { if (c !== 'U') i++; if (c !== 'R') j++; if (i > 7 || j > 7) break; L.push([i, j]); } while (i < 7 || j < 7) { if (i < 7) i++; if (j < 7) j++; L.push([i, j]); } return L; };
F.QQ52 = lesson({
  skin: skin('252,236,240'), n: 15, ask: 4, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'day', look: { sun: [.6, .75, .45], key: [1.2, 1.05, .94], sky: [.52, .58, .76], ground: [.46, .42, .44], bgt: [.46, .68, .96], bgb: [1, .86, .9], bloom: .04, vig: .07, sat: 1.14, ao: .85, blur: 0 }, music: 'funk*.4', cy: [780, 1010, 700], y0: 1095, rowH: 60,
  facts: [['2@7', 'blocks', '7 each way', 'b'], ['3@right', 'go', 'right, up, diagonal', 'n']],
  cast: { y: ['s3 h:short/black beard:black t:shirt/#e8a13c l:navy f:brown hat:cap/#1767dd nomark', -6.3, 6.55, 0, { to: 'cam', arm: 'point' }] }, acts: { 14: 'y:smug+point', 15: 'y:happy+point' },
  work: [['7@1', 'bottom and side: {b|1} way each'], ['9@3', 'corner = left + below + diagonal'], ['12@63', '3 blocks each way: {b|63}']], answer: ['13@48', '48,639 ways'],
  set(s) {
    const w = (n, q, nth) => ex(s, n, q, nth), add = (...o) => s.add(...o), r = rng('town'), qp = s.u[13].s;
    add(B(90, .5, 90, '#8cc46a', 0, -.56, 0)); const deco = G(), BL = ['#f7a9c4', '#ffc6da', '#f28bb0'];
    for (let i = 0, n = 0; i < 1600 && n < 100; i++) { const x = (r() - .5) * 28, z = (r() - .5) * 30 - 2; if (abs(x) < 5 && z > -4.8 && z < 5 || abs(x + 3.6) < 3.2 && z >= 5 && z < 12) continue; deco.add(n % 6 === 2 ? house(x, z, 1 + r() * .35, ['#d9473a', '#3f78c9', '#2f8f6b', '#e0a02c'][n % 4], '#f6e7d2', r() - .5) : bush(x, z, .8 + r() * .7, n % 3 ? BL[n % 3] : '#4f9a52')); n++; }
    // the streets and blocks
    deco.add(B(7 * U + .36, .06, 7 * U + .36, '#8b91a8', 0, -.08, 0));
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const [x, , z] = PT(i + .5, j + .5); deco.add(B(U - .2, .05, U - .2, (i + j) % 2 ? '#9fd07a' : '#aad886', x, -.03, z), B(.09, .012, (U - .2) * 1.3, '#f4e2bc', x, .016, z).ry(-PI / 4)); for (const q of [-1, 1]) deco.add(S(.1, BL[(i * 3 + j + (q > 0 ? 1 : 0)) % 3], x + q * .25, .07, z + q * .25, 1)); }
    add(fuse(deco));
    // flags at the two corners
    for (const [i, j, c] of [[0, 0, '#1f9d5c'], [7, 7, '#d0342a']]) add(G(C(.035, .035, .8, '#f2f4fa', 0, 0, 0, 8), poly([[0, 0], [.42, .13], [0, .27]], .03, c, .02, .52, 0)).at(...PT(i, j, 0)));
    const me = warden(); me.scale.setScalar(.6); me.position.set(...PT(-.28, -.28, 0)); add(me);
    // the bus stop, and the bus that goes straight there
    add(G(C(.04, .04, 1.9, '#c9ccd4', 0, 0, 0, 8), C(.24, .24, .06, '#d0342a', 0, 1.9, 0, 20).rx(PI / 2), B(.3, .07, .08, '#ffffff', 0, 1.87, .02)).at(-5.5, 0, 6.4));
    const bus = G(R(2.3, .95, .95, '#d8332a', 0, .22, 0, .14), ...[-.75, -.25, .25, .75].map(x => B(.36, .34, .03, '#cfe9ff!', x, .66, .48)), B(2.32, .1, .97, '#fff3df', 0, .5, 0), ...[-1, 1].flatMap(a => [-1, 1].map(b => C(.2, .2, .14, '#222838', 0, -.07, 0, 14).rx(PI / 2).at(a * .75, .2, b * .45)))); add(bus);
    const bd = sign('JPMORGAN CHASE', 'How many ways across #52'); bd.position.set(0, 2.5, 4.8); add(bd);
    s.my = { qp };
    const full = O([0, 0, .02], 66, 9.9, 14), near = O(PT(.9, .95, 0), 66, 3.9, 14), mid4 = O(PT(1.5, 1.5, 0), 66, 4.8, 14);
    orbit(s, [[{ t: 0 }, O([0, 2.5, 4.8], 6, 4.2, 30), 0], [{ t: 1.0 }, full, 1.8], [{ t: w(3, 'corner') - .1 }, near, .8], [{ t: s.u[3].s - .05 }, full, 1.0], [{ t: s.wt(4) - .1 }, O([0, 0, .02], 66, 11, 14), .9], [{ t: s.u[5].s - .3 }, full, .9], [{ t: s.u[7].s - .5 }, near, 1.0], [{ t: s.u[11].s - .3 }, mid4, .9], [{ t: s.u[12].s - .05 }, full, 1.1], [{ t: qp - .85 }, O([-5.2, 1.15, 6.4], 9, 4.4, 30, 6), .9]], .12);
    s.sfx.push({ n: 'engine', t: qp - .3, g: .35 }, { n: 'pop', t: w(9, '3'), g: .4 }, { n: 'pop', t: w(10, '5'), g: .4 }, { n: 'pop', t: w(10, '13'), g: .4 });
    return t => {
      lens(s, t); sink(bd, t, 2.5, 4.8);
      bus.position.set(lerp(-11, -4.45, eo((t - qp + .4) / 1.6)), 0, 5.35); bus.visible = t > qp - .5;
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, M_ = s.my, w = (n, q, nth) => ex(s, n, q, nth), fade = 1 - cl((t - M_.qp + .85) / .25); if (fade <= 0) return;
    const at = (i, j) => P(PT(i, j));
    const num = (i, j, t0, { c = 'w', z = 72, dx = 0, dy = 0, bg = '#ffffff', a = 1 } = {}) => { if (t < t0 - .05) return; const p = at(i, j); card(k, [p[0] + dx, p[1] + dy], [[WAYS[i][j].toLocaleString('en-US'), z]], c, { k: cl((t - t0 + .05) / .25), a: a * fade, bg }); };
    const arr = (a, b, c, t0, wd = 14) => { if (t < t0 - .05) return; const p = at(...a), q = at(...b); k.arrow(lerp(p[0], q[0], .2), lerp(p[1], q[1], .2), lerp(p[0], q[0], .74), lerp(p[1], q[1], .74), c, wd, { k: cl((t - t0 + .05) / .35), h: 34 }); };
    // seven blocks each way
    if (t > w(2, '7') - .2 && t < w(3, 'corner') - .1) { const q = on('2@7', .4); k.dim(PT(0, -.45), PT(7, -.45), '7 blocks', 'b', { k: q }); k.dim(PT(-.4, 0), PT(-.4, 7), '', 'b', { k: q }); const p = at(0, 3.5); card(k, [p[0] + 55, p[1]], [['7', 64]], 'b', { k: q }); }
    if (t > w(2, 'this') - .1 && t < w(3, 'corner') - .1) { const a = at(0, 0), b = at(7, 7); card(k, [a[0] + 70, a[1] - 62], [['from here', 44]], 'n', { k: on('2@this', .3) }); if (past('2@opposite+-.1')) card(k, [b[0] - 90, b[1] + 66], [['to here', 44]], 'r', { k: on('2@opposite', .3) }); }
    // the three moves
    if (t > s.u[2].s - .1 && t < s.u[3].s) { for (const [to, str, c, t0, dx, dy] of [[[1, 0], 'right', 'b', w(3, 'right'), 40, 75], [[0, 1], 'up', 'n', w(3, 'up'), -10, -75], [[1, 1], 'diagonal', 'p', w(3, 'diagonally'), 70, -60]]) if (t > t0 - .1) { arr([0, 0], to, c, t0, 18); const p = at(...to); card(k, [p[0] + dx, p[1] + dy], [[str, 56]], c, { k: cl((t - t0 + .1) / .25) }); } }
    if (past('4@ways+-.3') && t < s.M.s) { const p = at(7, 7); card(k, [p[0] - 80, p[1] + 70], [['? ways', 60]], 'r', { k: on('4@ways', .3), a: 1 - cl((t - s.M.s + .3) / .3) }); }
    // drawing them all: a tangle, then wiped
    if (t > s.u[5].s && t < w(6, 'count') - .1) { const a = 1 - cl((t - w(6, 'just') + .1) / .35); ROUTES.forEach(([str, c], i) => { const t0 = w(6, 'try') + [0, .65, 1.15, 1.55, 1.9][i], q = cl((t - t0) / .6); if (q > 0) k.path(route(str).map(([x, y]) => PT(x, y)), c, 10, { k: q, a }); }); if (past('6@forever+-.1')) card(k, [540, 690], [['too many!', 76]], 'r', { k: on('6@forever', .3), a }); }
    if (t > w(6, 'each') - .2 && t < s.u[6].s) for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const q = cl((t - w(6, 'each') + .2 - (i + j) * .05) / .25), p = at(i, j); if (q > 0 && (i || j)) k.disc('?', p[0], p[1], 31, 'b', { k: q, tc: '#ffffff' }); }
    // along the bottom and up the side there is one way
    const tB = i => w(7, 'bottom') + (i - 1) * .2, tS = j => w(7, 'side') + (j - 1) * .12, zoom1 = t > s.u[7].s - .5 && t < s.u[12].s - .05, far = t > s.u[12].s - .05;
    const Z = far ? 34 : t > s.u[11].s - .3 ? 66 : zoom1 ? 80 : 46;
    if (t > s.u[6].s - .1 && !far) { const inside = (i, j) => t < s.u[7].s - .5 || (t > s.u[11].s - .3 ? i <= 3 && j <= 3 : i <= 2 && j <= 2); for (let i = 1; i < 8; i++) { if (inside(i, 0)) num(i, 0, tB(i), { c: 'b', z: Z }); if (inside(0, i)) num(0, i, tS(i), { c: 'b', z: Z }); } }
    if (t > w(7, 'keep') - .1 && t < s.u[7].s - .5) for (let i = 0; i < 3; i++) arr([i * 2, 0], [i * 2 + 2, 0], 'b', w(7, 'keep') + i * .15, 12);
    // the first corner: three ways in
    const e9 = s.u[9].s - .05;
    if (t > s.u[7].s - .1 && t < e9) { const p = at(1, 1); if (t < w(9, '3', 2) - .05) card(k, p, [['?', 90]], 'r', { k: on('8@corner', .3) }); arr([0, 1], [1, 1], 'r', w(8, 'left')); arr([1, 0], [1, 1], 'r', w(8, 'below')); arr([0, 0], [1, 1], 'r', w(8, 'diagonal'));
      // the three numbers slide in as they are added
      [[0, 1, w(9, '1', 1)], [1, 0, w(9, '1', 2)], [0, 0, w(9, '1', 3)]].forEach(([i, j, t0], n) => { const q = eio((t - t0) / .45); if (q <= 0 || t > w(9, '3', 2) - .05) return; const a = at(i, j), x = lerp(a[0], p[0] - 110 + n * 110, q), y = lerp(a[1], p[1] - 130, q); k.disc('1', x, y, 44, 'r', { tc: '#ffffff' }); }); }
    num(0, 0, w(9, '1', 3), { c: 'b', z: Z, a: far ? 0 : 1 });
    if (!far) {
      num(1, 1, w(9, '3', 2), { c: t < s.u[9].s ? 'r' : 'w', z: Z });
      const l10 = t > s.u[9].s - .1 && t < s.u[10].s - .1;
      if (l10) { const second = t > w(10, 'this') - .15, to = second ? [2, 2] : [2, 1], from = second ? [[1, 2], [2, 1], [1, 1]] : [[1, 1], [2, 0], [1, 0]]; from.forEach(a => arr(a, to, 'r', second ? w(10, 'this') : w(10, 'next'))); }
      num(2, 1, w(10, '5', 1), { z: Z }); num(1, 2, w(10, 'this') - .1, { z: Z }); num(2, 2, w(10, '13'), { c: t < s.u[10].s ? 'r' : 'w', z: Z });
      // the same three arrows at any corner
      if (t > s.u[10].s - .1 && t < s.u[11].s - .3) { const to = t < w(11, 'keep') - .1 ? [1, 2] : t < w(11, '3') - .1 ? [2, 1] : [2, 2]; for (const [a, b] of [[1, 0], [0, 1], [1, 1]]) arr([to[0] - a, to[1] - b], to, 'r', s.u[10].s); }
      if (t > s.u[11].s - .3) { for (const [i, j] of [[3, 1], [1, 3]]) num(i, j, w(12, 'big') , { z: Z }); for (const [i, j] of [[3, 2], [2, 3]]) num(i, j, w(12, 'fast') + .2, { z: Z }); num(3, 3, w(12, '63'), { c: 'r', z: 88 }); }
    } else {
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { if (i === 7 && j === 7) continue; const old = i <= 3 && j <= 3, t0 = old ? 0 : s.u[12].s + (i + j - 4) * .09, p = at(i, j); if (t < t0) continue; card(k, p, [[WAYS[i][j].toLocaleString('en-US'), 33]], i && j ? 'w' : 'b', { k: old ? 1 : cl((t - t0) / .2), a: fade }); }
      if (t > w(13, '48639') - .1) { const p = at(7, 7); card(k, [p[0] + 22, p[1]], [['48,639', 40, 'w']], 'r', { k: cl((t - w(13, '48639') + .1) / .3), a: fade, sc: 1 + .04 * sin(t * 6) }); }
    }
  },
});
// ------------------------------------------------------------------ 223 · the second best roads
const VL = { A: [-2.55, -2.9], B: [2.55, -2.3], C: [-2.55, -.35], D: [2.55, .75], E: [-1.45, 2.9] };
const RD = { AB: 1, BC: 2, AC: 3, CD: 4, BD: 5, DE: 6, CE: 7 };
const NUMAT = { AB: [0, -52], BC: [-6, -48], AC: [-68, 0], CD: [10, -48], BD: [68, 0], DE: [38, 44], CE: [-60, 26] };
F.QQ223 = lesson({
  // (WorldQuant's logo is very thin: the header is laid over itself to thicken it)
  skin: { ...skin('224,234,250'), head: g => { SK.village.panel(g, 195, 112, 690, 76, 'board'); g.save(); g.font = '40px Bricolage'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#13315c'; g.fillText('WorldQuant · The second best roads #223', 540, 152, 640); g.restore(); } }, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'snow', look: { sun: [-.7, .65, .45], key: [1.16, 1.03, .92], sky: [.48, .56, .78], ground: [.42, .46, .6], bgt: [.5, .7, .96], bgb: [.93, .95, 1], bloom: .03, vig: .08, sat: 1.16, ao: .85, blur: 0 }, music: 'folk*.45', cy: [760, 965, 699], y0: 1050, rowH: 56,
  facts: [['2@5', 'villages', '5', 'b'], ['3@13', 'cheapest', '13 km', 'n']],
  cast: { j: ['s2 h:side/ginger beard:ginger t:robe/#2f8f6b/#bfe6d0 l:navy f:brown hat:bobble/#d0342a scarf:#d0342a/#ffffff nomark'.replace('hat:bobble', 'hat:beanie'), 7.2, 3.0, 0, { to: 'cam', arm: 'hold' }] }, acts: { 14: 'j:flat+hold', 15: 'j:sad+hold' },
  work: [['9@1', 'add 3, take out 2: {r|+1}'], ['10@more', 'add 5, take out 4: {r|+1}'], ['11@more', 'add 7, take out 6: {r|+1}'], ['12@1', 'every swap: 13 + 1']], answer: ['13@14', '14 km'],
  set(s) {
    const w = (n, q, nth) => ex(s, n, q, nth), add = (...o) => s.add(...o), r = rng('passes'), qp = s.u[13].s;
    add(B(90, .5, 90, '#e8eefc', 0, -.56, 0)); const deco = G();
    for (let i = 0, n = 0; i < 1800 && n < 90; i++) { const x = (r() - .5) * 28, z = (r() - .5) * 30 - 2; if (abs(x) < 4.6 && z > -4.6 && z < 4.6 || x > 5.2 && x < 9.4 && z > 1 && z < 9) continue; deco.add(fir(x, z, .9 + r() * .8, '#3a7a70', '#ffffff')); n++; }
    for (let i = 0; i < 9; i++) deco.add(S(4 + r() * 3, '#d5ddf6', -28 + i * 7, -1.6, -24 - r() * 5, 2).sc(1.2, .8, 1));
    const RC = { A: '#e2523f', B: '#3f86d8', C: '#e7a51f', D: '#8a55b5', E: '#2f8f6b' };
    for (const v in VL) { const [x, z] = VL[v], dx = x < 0 ? -1 : 1; deco.add(C(.5, .5, .08, '#c9d4ee', x, -.07, z, 24), ...[[dx * .56, -.2, .52], [dx * .26, -.62, .45], [dx * .5, .42, .46]].map(([a, b, k]) => house(x + a, z + b, k, RC[v], '#f6e7d2', 0, '#ffffff'))); }
    for (const [x, z, c] of [[4.9, -.6, '#e2523f'], [5.2, 1.6, '#3f86d8'], [4.8, 3.6, '#e7a51f'], [5.3, 5, '#8a55b5']]) deco.add(house(x, z, .7, c, '#f6e7d2', -.3, '#ffffff'), fir(x - .3, z + 1, 1, '#3a7a70', '#ffffff'));
    add(fuse(deco));
    // the roads: tarmac under, snow on top
    const roads = {}; Object.keys(RD).forEach((e, n) => { const a = VL[e[0]], b = VL[e[1]], base = strip(a, b, .32, .03, '#4a5270', -.035 + n * .0008), lit = strip(a, b, .13, .015, '#ffc21f!', .004 + n * .0008), L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(L / .19); add(base, lit); const lumps = N(m - 3, i => { const u = (i + 2) / m, o = S(.13 + r() * .05, i % 3 ? '#ffffff' : '#dce4fa', lerp(a[0], b[0], u) + (r() - .5) * .08, 0, lerp(a[1], b[1], u) + (r() - .5) * .08, 1).sc(1.2, .55, 1.1); add(o); return o; }); roads[e] = { base, lit, lumps }; });
    const plough = G(R(.34, .22, .5, '#ff8a1f', 0, .08, -.02, .05), R(.3, .2, .22, '#ff8a1f', 0, .26, .06, .04), B(.24, .1, .02, '#cfe9ff!', 0, .33, .18), B(.56, .17, .07, '#ffd02e', 0, .02, .31), C(.05, .05, .07, '#ffb31f!', 0, .46, .06, 8)); add(plough);
    // his porch, with the snow still up to the knees
    add(G(B(2.2, 1.7, .5, '#f6d9b8', 0, 0, -.8), B(.7, 1.25, .04, '#6b4128', 0, 0, -.53), ...[-1, 1].flatMap(q => [C(.07, .07, 1.75, '#8a5f3c', q * .85, 0, .2, 8), B(.4, .4, .03, '#ffd072!', q * .7, .7, -.54)]), poly([[-1.25, 0], [1.25, 0], [0, .65]], 1.35, '#2f8f6b', 0, 1.75, -1.05), poly([[-.8, .24], [0, .68], [.8, .24], [0, .55]], 1.4, '#ffffff', 0, 1.75, -1.07), ...N(40, i => S(.17 + r() * .17, i % 3 ? '#ffffff' : '#dce4fa', (r() - .5) * 2.4, .05 + r() * .2, .42 + r() * .5, 1).sc(1.2, .8, 1))).at(7.2, 0, 3.0));
    const bd = sign('WORLDQUANT', 'The second best roads #223'); bd.position.set(0, 2.5, 4.4); add(bd);
    // ---- when each road is cleared or snowed. [time, 0 snowed / 1 clear]
    const T0 = { AB: w(3, '1'), BC: w(3, '2'), CD: w(3, '4'), DE: w(3, '6') };
    const ev = { AB: [[T0.AB, 1]], BC: [[T0.BC, 1], [w(8, '2'), 0], [s.u[9].s, 1]], CD: [[T0.CD, 1], [w(10, '4', 2), 0], [s.u[10].s, 1]], DE: [[T0.DE, 1], [w(11, '6', 2), 0], [s.u[11].s, 1]], AC: [[w(7, 'add'), 1], [s.u[9].s, 0], [w(13, 'answer'), 1]], BD: [[w(10, 'add'), 1], [s.u[10].s, 0]], CE: [[w(11, 'add'), 1], [s.u[11].s, 0]] };
    ev.BC.push([w(13, 'answer'), 0]);
    const amount = (e, t) => { let v = 0; for (const [t0, to] of ev[e]) { if (t < t0) break; v = lerp(v, to, cl((t - t0 + .0) / .6)); } return v; };
    // the plough goes A to B to C to D to E
    const legs = [[0, VL.A], [w(3, '1') + .5, VL.B, .6], [w(3, '2') + .5, VL.C, .6], [w(3, '4') + .5, VL.D, .6], [w(3, '6') + .5, VL.E, .6]];
    s.my = { qp, amount };
    orbit(s, [[{ t: 0 }, O([0, 2.5, 4.4], 6, 4.2, 30), 0], [{ t: 1.0 }, O([0, 0, 0], 64, 8.8, 14), 1.8], [{ t: qp - .95 }, O([7.2, 1.05, 3.1], 11, 3.2, 30, -5), .9]], .12);
    s.sfx.push({ n: 'engine', t: w(3, '1'), g: .35 }, ...[w(7, 'add'), w(10, 'add'), w(11, 'add')].map(t => ({ n: 'swoop', t, g: .35 })), ...[w(8, '2'), w(10, '4', 2), w(11, '6', 2)].map(t => ({ n: 'thud', t, g: .35 })));
    return t => {
      lens(s, t); sink(bd, t, 2.5, 4.8);
      const p = travel(legs, t), u = p[2]; const mv = [p[4][0] - p[3][0], p[4][1] - p[3][1]]; plough.position.set(p[0], 0, p[1]); plough.rotation.y = mv[0] || mv[1] ? Math.atan2(mv[0], mv[1]) : Math.atan2(5.1, .6); plough.visible = t > w(2, 'roads') - .2;
      const on = (a, b = 1e9) => t > a && t < b, L7 = on(w(7, 'loop') - .1, s.u[9].s - .1), L10 = on(w(10, 'loop') - .1, s.u[10].s - .1), L11 = on(w(11, 'loops') - .1, s.u[11].s - .1);
      for (const e in RD) { const o = roads[e], v = amount(e, t), n = o.lumps.length; o.lumps.forEach((m, i) => { const q = cl((v * 1.25 - i / n) * 4); m.visible = q < .98; m.position.y = .03; m.scale.set(1.2 * (1 - q) + .01, .55 * (1 - q) + .01, 1.1 * (1 - q) + .01); });
        let c = null;
        if (on(w(6, 'swap') - .1, s.u[6].s - .1) && 'AC BD CE'.includes(e)) c = sin(t * 8) > -.3 ? '#4aa8ff!' : null;
        if (on(w(7, 'this') - .1, w(7, 'loop') - .1) && e === 'AC') c = '#4aa8ff!';
        if (L7 && 'AB BC AC'.includes(e)) c = e === 'BC' && t > w(8, 'longest') - .1 ? '#ff3d2e!' : '#ffc21f!';
        if (L10 && 'BC CD BD'.includes(e)) c = e === 'CD' && t > w(10, 'So') - .1 ? '#ff3d2e!' : '#ffc21f!';
        if (L11 && 'CD DE CE'.includes(e)) c = e === 'DE' && t > w(11, 'So') - .1 ? '#ff3d2e!' : '#ffc21f!';
        if (on(s.u[11].s - .1, s.u[12].s - .1) && 'AC BD CE'.includes(e)) c = '#4aa8ff!';
        o.lit.visible = !!c; if (c) hue(o.lit.material, c); o.lit.position.y = v < .5 ? .12 : .004; }
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, M_ = s.my, w = (n, q, nth) => ex(s, n, q, nth), fade = 1 - cl((t - M_.qp + .95) / .25); if (fade <= 0) return;
    const mid = (e, u = .5) => P([lerp(VL[e[0]][0], VL[e[1]][0], u), .15, lerp(VL[e[0]][1], VL[e[1]][1], u)]);
    Object.keys(VL).forEach((v, i) => { const t0 = w(2, '5') + i * .1; if (t < t0 - .1) return; const p = P([VL[v][0], .75, VL[v][1]]); k.disc(v, p[0], p[1] - 14, 34, 'w', { k: cl((t - t0 + .1) / .3), a: fade, tc: '#ffffff' }); });
    // the lengths
    Object.keys(RD).forEach((e, i) => { const t0 = w(2, 'numbers') + i * .09; if (t < t0 - .1) return; const p = mid(e), o = NUMAT[e], used = M_.amount(e, t) > .5, lit = t > s.u[2].s - .1;
      let c = !lit ? 'b' : used ? 'n' : 's', sc = 1; if (e === 'AC' && t > w(7, '3') - .1 && t < s.u[8].s) { c = 'b'; sc = 1.3; } if (e === 'BC' && t > w(8, '2') - .2 && t < s.u[9].s - .1) c = 'r';
      k.disc(String(RD[e]), p[0] + o[0], p[1] + o[1], 36 * sc, c, { k: cl((t - t0 + .1) / .3), a: fade, tc: '#ffffff' }); });
    if (past('2@kilometres+-.1') && t < s.u[2].s) card(k, [540, 320], [['numbers = km', 48]], 'b', { k: on('2@kilometres', .25) });
    // the total, top right
    const tot = (str, c, t0, t1, z = 58) => { if (t > t0 - .1 && t < t1) card(k, [872, 325], [[str, z]], c, { k: cl((t - t0 + .1) / .25), a: fade }); };
    const l3 = s.u[2].s, a1 = w(3, '1'), a2 = w(3, '2'), a4 = w(3, '4'), a6 = w(3, '6');
    if (t > l3) { if (t < a1) tot('13 km', 'n', w(3, '13'), a1); else if (t < s.u[3].s) tot(t < a2 ? '1' : t < a4 ? '1+2' : t < a6 ? '1+2+4' : '1+2+4+6 = 13', 'n', a1, s.u[3].s, 50); }
    if (past('3@blocked+-.3') && t < s.u[3].s) for (const e of ['AB', 'BC', 'CD', 'DE']) { const p = mid(e, .32); k.disc('?', p[0], p[1], 34, 'r', { k: on('3@blocked', .3), tc: '#ffffff' }); }
    if (past('6@swap+-.1') && t < s.u[6].s - .1) card(k, [860, 325], [['swap 1 road', 50]], 'b', { k: on('6@swap', .3) });
    // a loop, and who is still joined up
    const loop = (str, t0, t1, e) => { if (t > t0 - .1 && t < t1) { const p = P([str.split('').reduce((a, v) => a + VL[v][0] / 3, 0), .2, str.split('').reduce((a, v) => a + VL[v][1] / 3, 0)]); card(k, [p[0] + e[0], p[1] + e[1]], [['loop', 52]], 'g', { k: cl((t - t0 + .1) / .25) }); } };
    loop('ABC', w(7, 'loop'), w(8, 'joined') - .1, [-30, 0]); loop('BCD', w(10, 'loop'), s.u[10].s - .1, [30, 0]); loop('CDE', w(11, 'loops'), s.u[11].s - .1, [-10, 0]);
    if (t > w(8, 'joined') - .1 && t < s.u[9].s - .1) Object.keys(VL).forEach((v, i) => { const p = P([VL[v][0], .75, VL[v][1]]); k.tick(p[0] + 52, p[1] - 30, 24, 'n', cl((t - w(8, 'joined') - i * .1) / .25), 13); });
    const cut = (e, t0, t1) => { if (t > t0 - .05 && t < t1) { const p = mid(e, .5); k.cross(p[0], p[1], 30, 'r', cl((t - t0 + .05) / .3), 14); } };
    cut('BC', w(8, '2') + .15, s.u[9].s - .1); cut('CD', w(10, '4', 2) + .15, s.u[10].s - .1); cut('DE', w(11, '6', 2) + .15, s.u[11].s - .1);
    if (t > s.u[8].s - .1 && t < s.u[9].s - .1) { if (past('9@3+-.1')) tot(past('9@2') ? '+3 −2' : '+3', 'r', w(9, '3'), w(9, '1') - .1); tot('13+1 = 14', 'r', w(9, '1'), s.u[9].s - .1, 52); }
    if (t > s.u[9].s && t < s.u[10].s - .1) { tot(past('10@So+.1') ? '+5 −4' : '+5', 'r', w(10, '5'), w(10, 'more') - .1); tot('13+1 = 14', 'r', w(10, 'more'), s.u[10].s - .1, 52); }
    if (t > s.u[10].s && t < s.u[11].s - .1) { tot(past('11@So+.1') ? '+7 −6' : '+7', 'r', w(11, '7'), w(11, 'more') - .1); tot('13+1 = 14', 'r', w(11, 'more'), s.u[11].s - .1, 52); }
    if (t > s.u[11].s - .1 && t < s.u[12].s - .1) ['AC', 'BD', 'CE'].forEach((e, i) => { const p = mid(e, e === 'BD' ? .7 : .3); card(k, p, [['+1', 58]], 'r', { k: cl((t - w(12, '1') + .3 - i * .15) / .25) }); });
    if (t > w(13, 'answer')) tot(past('13@14') ? '14 km' : '1+3+4+6', 'r', w(13, 'answer') + .1, 1e9, 56);
  },
});
export default F;
