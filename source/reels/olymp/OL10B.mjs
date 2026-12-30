// OL10B: the happy ending problem, part 2. City Park at dusk, down on the boating lake: the pigeons stand on a timber landing stage, then the couple, a signboard and a bench by the water.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, Q, rod, setRod, tube, texq, bake, sign, poly, lathe, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, shade } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };

const PITCH = 54 * PI / 180, FOV = 26, F = 960 / Math.tan(FOV * PI / 360), DIST = F / 220, ZL = 1.0;
const PENT = [[0, 1.5], [-1.43, .46], [-.88, -1.21], [.88, -1.21], [1.43, .46]];
const IN4 = [-.15, -.15];                                                            // case two: the third pigeon walks inside
const C3 = [[0, 1.55], [-1.65, -1.2], [-.5, -.05], [.55, -.25], [1.65, -1.2]];       // case three: a triangle, two inside

const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  if (t < s.wt(2) - .06) {
    box(g, 50, 225, 980, 710, 'rgba(22,16,40,.92)', 36); g.strokeStyle = '#ffb27a'; g.lineWidth = 7; rr(g, 68, 243, 944, 674, 24); g.stroke();
    tx(g, 'BUDAPEST, 1933', 540, 335, 92, '#ffd23f', 'Anton', 880);
    tx(g, 'THE HAPPY', 540, 468, 145, '#fff', 'Anton', 880); tx(g, 'ENDING PROBLEM', 540, 610, 125, '#fff', 'Anton', 880);
    if (on(1, 'Five')) { tx(g, '5 dots, no 3 in a line:', 540, 735, 56, '#ffcfae'); tx(g, 'why do 4 always make a', 540, 810, 50, '#fff'); tx(g, 'shape with no dent?', 540, 872, 50, '#fff'); }
  } else if (!on(9)) {
    const done = [on(3, 'dent'), on(4, 'shape'), on(7, 'dent')], now = on(5) ? 2 : on(4) ? 1 : on(3) ? 0 : -1;
    const head = on(8) ? (on(8, 'always') ? 'so five dots ALWAYS work ✓' : 'so five dots …') : now >= 0 ? ['CASE 1: the band touches 5', 'CASE 2: the band touches 4', 'CASE 3: the band touches 3'][now] : on(2, 'Three') ? 'three things can happen' : 'a rubber band round all five';
    box(g, 45, 215, 990, 215, 'rgba(22,16,40,.92)', 28); tx(g, head, 540, 275, 54, on(8, 'always') ? '#8dffaa' : '#fff', 'InterX', 930);
    if (on(2, 'Three')) done.forEach((d, i) => { const x = 225 + i * 315; box(g, x - 145, 330, 290, 76, d ? '#1f8a4c' : i === now ? '#ffd23f' : '#3b3458', 38); tx(g, `touches ${5 - i}${d ? ' ✓' : ''}`, x, 370, 42, !d && i === now ? '#1d1408' : '#fff', 'InterX', 260); });
  } else if (on(9) && !on(10)) {
    if (on(9, 'Happy')) { box(g, 45, 215, 990, 210, 'rgba(120,28,60,.93)', 30); tx(g, 'THE HAPPY ENDING', 540, 280, 96, '#fff', 'Anton', 920); tx(g, 'PROBLEM', 540, 375, 80, '#ffd23f', 'Anton', 920); }
  } else if (on(12) && !on(13)) {
    const rows = [['George and Esther', '#fff', 60]];
    if (on(12, 'sixty')) rows.push(['married for 68 years', '#ffd23f', 60]);
    if (on(12, '2005')) rows.push([on(12, 'same') ? '2005: they died on the same day,' : '2005 …', '#fff', 46]);
    if (on(12, 'within')) rows.push(['within an hour of each other', '#fff', 46]);
    box(g, 45, 215, 990, 36 + rows.length * 76, 'rgba(22,16,40,.9)', 30); rows.forEach((r, i) => tx(g, r[0], 540, 270 + i * 76, r[2], r[1], 'InterX', 930));
  }
  pill(g, 'PART 2/2', 150, 135, 40, '#ffd23f', '#1d1408');
};

const pigeonMesh = k => {
  const body = ['#9aa0b8', '#b0adbc', '#8a90ac', '#bcb2b4', '#98a2b6'][k % 5], wing = shade(body, .76);
  const head = G(S(.095, shade(body, .88), 0, 0, 0, 2), S(.082, '#4aa88a', 0, -.055, -.015, 1), ...[-1, 1].map(q => S(.022, '#ff8a2a!', q * .066, .025, .055, 1)), poly([[-.03, 0], [.03, 0], [0, -.045]], .09, '#e8b04a', 0, -.005, .115)).at(0, .17, .16);
  const g = G(S(.17, body, 0, 0, 0, 2).sc(.95, .85, 1.3), ...[-1, 1].map(q => G(S(.13, wing, 0, 0, 0, 1).sc(.35, .55, 1.15), B(.035, .02, .2, '#3c4256', q * .035, .01, -.03)).at(q * .14, .03, -.03)), head,
    poly([[-.05, 0], [.05, 0], [.12, -.2], [-.12, -.2]], .03, '#4a5068', 0, .02, -.2).rx(1.3), ...[-1, 1].map(q => rod([q * .06, -.11, .02], [q * .065, -.22, .03], .018, '#d9605a')));
  const out = G(g.at(0, .22, 0)); out.head = head; return out;
};

export default {
  OL10B: {
    mood: 'dusk', hook: false, nofeat: true, music: 'lofi*.5', apron: false, hud,
    look: { key: [1.4, 1.02, .82], sky: [.55, .48, .7], bgt: [.24, .2, .46], bgb: [.98, .6, .42], bloom: .35, vig: .38 },
    end: {
      mode: 'puzzle', who: [], extra: e => { [[-.9, .7, .6], [-.5, .15, -.3], [-.12, 1.0, .2]].forEach(([x, z, ry], i) => { const b = pigeonMesh(i); b.sc(1.3); b.position.set(x, 0, z); b.rotation.y = ry; e.add(b); }); },
    },
    stk: { q: 'How many dots force a five sided shape with no dent?', a: ['7', '9', '17'], ok: 1 },
    cast: {
      g: ['s2 h:parted/black t:suit/navy/white/red l:char', 13.55, .2, 45, { to: 'e' }],
      e: ['s1 h:bob/brown t:dress/red l:navy lash', 14.45, .2, -45, { to: 'g' }],
      p: ['s3 h:wild/dark t:suit/brown/white/navy l:brown g', 15.12, -.9, -22, { to: 'e' }],
    },
    set(s) {
      const r = rng('OL10B');
      // the lake, the far bank with the castle, a low sun
      s.add(B(120, .1, 70, '#4a5c8a', 6, -.5, -8), bake(N(420, i => [.3 + r() * .7, .01, .03, ['#ffb27a', '#c98aa0', '#7a86b8'][i % 3], -28 + r() * 70, -.39, -13 + r() * 22])));
      s.add(B(100, .7, 4, '#2a2a40', 6, -.4, -18), D(2.1, '#ffc060!', 4, 4.0, -24, 36), D(1.4, '#ffe0a0!', 4, 4.0, -23.9, 36));
      const tower = (x, h, w) => G(B(w, h, w, '#3a2c48'), C(0, w * .8, h * .5, '#4a2c40', 0, h, 0, 4).ry(PI / 4), ...N(3, i => B(w * .16, .3, .04, '#ffd070!', 0, h * .25 + i * h * .24, w / 2 + .01))).at(x, 0, -17.5);
      s.add(tower(-19, 3.4, 1.2), tower(-15, 5.2, 1.0), tower(-11.5, 3.8, 1.6), tower(8.5, 3.2, 1.3), tower(12.5, 5.6, 1.0), tower(17, 3.9, 1.4));
      for (let i = 0; i < 34; i++) s.add(S(.8 + r() * .7, ['#3a2a40', '#4a2e38', '#2e2a48'][i % 3], -30 + i * 2.2, .2, -16.6, 1));
      // landing stages: planks on posts, with mooring posts and rope
      const stage = (x, w, z0, z1) => {
        const n = Math.round((z1 - z0) / .34);
        s.add(bake(N(n, i => [w, .08, .31, ['#a5764a', '#97683e', '#b08254'][Math.floor(r() * 3)], x, -.11, z0 + .17 + i * .34])), ...[-1, 1].flatMap(q => [G(...N(4, i => C(.08, .09, .7, '#5a3a26', 0, -.4, z0 + .2 + i * (z1 - z0 - .4) / 3, 8))).at(x + q * (w / 2 + .06), 0, 0), tube(N(7, i => [x + q * (w / 2 + .06), .23 - (i % 2) * .09, z0 + .2 + i * (z1 - z0 - .4) / 6]), .018, '#d8b888')]));
      };
      stage(0, 4.5, -2.2, 5); stage(14, 5.4, -1.6, 3); stage(-14, 5.0, -1.6, 3); stage(28, 5.4, -1.8, 3);
      const lampPost = (x, z) => G(C(.04, .06, 2.2, '#2a2438', 0, -.1, 0, 8), S(.13, '#ffdf9a!', 0, 2.2, 0, 2), S(.34, '#ffcf70+@.18', 0, 2.2, 0, 2), C(0, .18, .14, '#2a2438', 0, 2.3, 0, 8)).at(x, 0, z);
      for (const x of [11.9, 16.1, -16, -12, 26.0, 30.0]) s.add(lampPost(x, -1.3));

      // ---- the pigeons and the ribbon
      const birds = N(5, i => { const b = pigeonMesh(i); b.sc(1.45); s.add(b); return b; });
      const dot = () => { const g = G(D(.27, '#fff4e0', 0, 0, 0, 24).rx(-PI / 2), T(.27, .018, '#3a2a1a', 0, 0, 0, 30).rx(PI / 2)); s.add(g); return g; };
      const dots = N(5, dot);
      const mkRing = col => N(5, () => { const q = T(.37, .032, col, 0, .03, 0, 30).rx(PI / 2); s.add(q); return q; });
      const yel = mkRing('#ffd23f!'), blue = mkRing('#4ad8ff!');
      const band = N(64, () => { const m = rod([0, 0, 0], [0, 1, 0], .04, '#e0202c'); s.add(m); return m; });
      const lay = pts => { const n = pts.length; band.forEach((m, i) => { m.visible = i < n; if (i >= n) return; const a = pts[i], b = pts[(i + 1) % n]; setRod(m, [a[0], .045, -a[1]], [b[0], .045, -b[1]]); }); };
      // the band on its way from a big circle down onto the pentagon
      const stretch = k => N(60, i => { const a = PI / 2 + i * TAU / 60, d = [cos(a), sin(a)]; let hit = 9; for (let j = 0; j < 5; j++) { const p = PENT[j], q = PENT[(j + 1) % 5], e = [q[0] - p[0], q[1] - p[1]], den = d[0] * e[1] - d[1] * e[0]; if (abs(den) < 1e-6) continue; const u = (p[0] * e[1] - p[1] * e[0]) / den, v = (p[0] * d[1] - p[1] * d[0]) / den; if (u > 0 && v >= -1e-6 && v <= 1 + 1e-6) hit = Math.min(hit, u); } const rad = lerp(2.25, hit, k); return [d[0] * rad, d[1] * rad]; });
      const fill = (pts, col = '#ffd23f@.5') => { const q = poly(pts, .006, col).rx(-PI / 2).at(0, -.015, 0); s.add(q); return q; };
      const any4 = N(5, k => fill(PENT.filter((p, i) => i !== k)));
      const f4 = fill([PENT[0], PENT[1], PENT[3], PENT[4]]), f3 = fill([C3[1], C3[4], C3[3], C3[2]]);
      const cut = G(rod([0, 0, 0], [1, 0, 0], .028, '#ffffff!')); s.add(cut);
      const lineAt = u => { const [a, b] = [C3[2], C3[3]], m = (b[1] - a[1]) / (b[0] - a[0]); return [u, a[1] + m * (u - a[0])]; };

      // ---- the couple: a heart or two
      const heart = () => G(...[-1, 1].map(q => S(.09, '#ff4a7a!', q * .065, .04, 0, 2)), C(.15, 0, .17, '#ff4a7a!', 0, -.14, 0, 12).sc(1, 1, .6));
      const hearts = N(5, () => { const h = heart(); s.add(h); return h; });
      // ---- the signboard: how many dots each shape needs
      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      let now = 0;
      s.add(texq(1000 / 240, 900 / 240, (g, W, H) => {
        g.scale(W / 1000, W / 1000); const on = (n, w) => now >= s.wt(n, w);
        g.fillStyle = '#20283a'; g.fillRect(0, 0, 1000, 900); g.strokeStyle = '#d9a84e'; g.lineWidth = 16; g.strokeRect(8, 8, 984, 884);
        tx(g, 'a shape with NO DENT', 500, 80, 66, '#fff'); tx(g, 'sides', 180, 175, 46, '#9fb0d8'); tx(g, 'dots you need', 640, 175, 46, '#9fb0d8'); g.fillStyle = '#d9a84e'; g.fillRect(60, 215, 880, 6);
        const row = (y, n, val, col, note, lit) => { if (lit) box(g, 40, y - 68, 920, 136, '#34406a', 20); tx(g, String(n), 180, y + 4, 100, '#fff', 'Anton'); tx(g, val, 500, y + 4, 100, col, 'Anton'); if (note) tx(g, note, 760, y, 44, '#cfd8f0', 'InterX', 360); };
        row(295, 4, '5', '#8dffaa', 'just proved', !on(10, 'five'));
        if (on(10, 'five')) row(440, 5, on(10, 'nine') ? '9' : '…', '#8dffaa', '', !on(10, 'six'));
        if (on(10, 'six')) row(585, 6, on(10, 'seventeen') ? '17' : '…', '#8dffaa', on(10, '2006') ? (on(10, 'computer') ? '2006, computer' : 'proved 2006') : '', !on(11));
        if (on(11, 'seven')) row(730, 7, on(11, 'nobody') ? '?' : '…', '#ff7a5a', on(11, 'nobody') ? 'nobody knows' : '', true);
        if (on(11, 'now')) tx(g, 'still unsolved', 500, 850, 60, '#ff9d8a');
      }, -14, 3.2 + (960 - 640) / 240, 0, 0, { glow: 1, res: 240, key: t => { now = t; return words(t); } }));
      s.add(B(4.4, 3.95, .08, '#7a5030', -14, 3.2 + (960 - 1090) / 240 - .09, -.07), ...[-1, 1].map(q => B(.14, 3.2 + (960 - 1090) / 240 + .2, .14, '#5a3a22', -14 + q * 2.0, -.2, -.12)));
      // ---- the bench by the water, and the couple grown old
      s.add(G(B(2.3, .12, .65, '#8a5a36', 0, .42, -.05), B(2.3, .6, .12, '#8a5a36', 0, .72, -.4), ...[-1, 1].flatMap(q => [B(.12, .42, .6, '#2a2438', q * 1.0, 0, -.05), B(.1, .8, .1, '#2a2438', q * 1.0, .5, -.42), rod([q * 1.12, .75, -.4], [q * 1.12, .75, .2], .05, '#8a5a36')])).at(28, -.03, 0));
      const oldG = s.extra('s2 h:ring/white t:suit/char/white/navy l:char mo:white', 27.58, .02, 8, { sit: .5 }), oldE = s.extra('s1 h:bob/white t:sweater/purple l:slate lash', 28.42, .02, -8, { sit: .5 });
      const pair = N(2, i => { const b = pigeonMesh(i + 1); b.position.set(27.45 + i * 1.15, -.03, 1.05 - i * .15); b.rotation.y = i ? -.7 : .7; b.sc(1.05); s.add(b); return b; });
      const flock = N(5, i => { const b = pigeonMesh(i); b.position.set(14 + [-1.5, -.7, .5, 1.5, .1][i], -.03, [1.3, 1.9, 1.7, 1.1, 2.4][i]); b.rotation.y = r() * 5; s.add(b); return b; });
      const logo = sign('simplytk.com', 2.3, .46, { bg: '#2f5bff', c: '#fff', font: 'Bricolage' }, 14, 2.75, -.8); s.add(logo);

      const look = [0, 0, ZL], eye = [0, sin(PITCH) * DIST, ZL + cos(PITCH) * DIST];
      s.cam('deck', eye, look, FOV);
      s.cam('open', [-3.4, 4.2, 12.5], [0, 1.6, -1], 40);
      s.cam('couple', [14, 2.2, 10.8], [14.2, 1.45, 0], 31);
      s.cam('board', [-14, 3.2, 4 / Math.tan(15 * PI / 180)], [-14, 3.2, 0], 30);
      s.cam('bench', [28, 1.6, 8.6], [28, .92, 0], 31);
      s.cam('lake', [14, 2.6, 12.5], [14, 1.5, 0], 34);

      const T_ = (n, w) => s.wt(n, w);
      // each pigeon's places: [when it sets off, where to]
      const path = PENT.map((p, i) => [[-9, p]]);
      path[2].push([T_(4) + .1, IN4]);
      path[0].push([T_(5) + .1, C3[0]]); path[1].push([T_(5) + .1, C3[1]]); path[4].push([T_(5) + .4, C3[4]]); path[2].push([T_(5) + .7, C3[2]]); path[3].push([T_(5) + 1.0, C3[3]]);
      const DUR = .8;
      return (t) => {
        const pos = path.map((L, i) => {
          let a = L[0][1], z = L[0][1], u = 1; for (const m of L.slice(1)) { if (t < m[0]) break; a = z; z = m[1]; u = cl((t - m[0]) / DUR); }
          const k = eio(u), moving = u > 0 && u < 1, p = [lerp(a[0], z[0], k), lerp(a[1], z[1], k)], b = birds[i];
          b.position.set(p[0], moving ? abs(sin(t * 14 + i)) * .03 : 0, -p[1]); b.rotation.y = moving ? Math.atan2(z[0] - a[0], -(z[1] - a[1])) : .5 * sin(i * 2.3);
          b.head.position.z = .16 + (moving ? .04 * sin(t * 20 + i) : 0); b.head.position.y = .17 - (!moving && sin(t * 2.3 + i * 1.9) > .93 ? .09 : 0);
          dots[i].position.set(p[0], -.008, -p[1]); return p;
        });
        const walking = t >= T_(5) && t < T_(5) + 1.0 + DUR;
        // the band
        if (t < T_(2, 'rubber')) lay([]);
        else if (t < T_(3)) { const k = eio((t - T_(2, 'rubber')) / 1.4); lay(k < 1 ? stretch(k) : PENT); }
        else if (t < T_(4) + .1) lay(PENT);
        else if (t < T_(5) + .1) lay([0, 1, 3, 4].map(i => pos[i]));                       // it snaps back as the pigeon steps inside
        else if (t < T_(7, 'make') || walking) lay([0, 1, 4].map(i => pos[i]));
        else lay([1, 4, 3, 2].map(i => pos[i]));
        // case one: any four, leaving each one out in turn
        const k5 = t >= T_(3, 'any') && t < T_(4) ? Math.floor((t - T_(3, 'any')) / .42) % 5 : -1;
        any4.forEach((q, i) => q.visible = i === k5);
        f4.visible = t >= T_(4, 'Those') && t < T_(5);
        f3.visible = t >= T_(7, 'make');
        const g = t >= T_(6, 'line') && t < T_(8) ? cl((t - T_(6, 'line')) / .7) : t >= T_(8) ? 1 : 0;
        cut.visible = g > 0; if (g > 0) { const a = lineAt(-1.95), b = lineAt(lerp(-1.95, 1.95, eo(g))); setRod(cut.children[0], [a[0], .065, -a[1]], [b[0], .065, -b[1]]); }
        const lit = i => {
          if (t >= T_(7, 'make')) return 'y';
          if (t >= T_(5)) { if (t >= T_(7, 'inside')) return i === 0 ? '' : i === 2 || i === 3 ? 'b' : 'y'; if (t >= T_(6, 'two#2')) return i === 1 || i === 4 ? 'y' : i === 2 || i === 3 ? 'b' : ''; if (t >= T_(5, 'two')) return i === 2 || i === 3 ? 'b' : ''; return t >= T_(5, 'three') ? (i === 0 || i === 1 || i === 4 ? 'y' : '') : ''; }
          if (t >= T_(4)) return t >= T_(4, 'four') && i !== 2 ? 'y' : '';
          if (k5 >= 0) return i !== k5 ? 'y' : '';
          return t >= T_(3, 'five') && t < T_(4) ? 'y' : '';
        };
        for (let i = 0; i < 5; i++) { const v = lit(i), p = pos[i]; for (const [ring, key] of [[yel[i], 'y'], [blue[i], 'b']]) { ring.visible = v === key; ring.position.set(p[0], .03, -p[1]); } }
        // hearts over the couple
        hearts.forEach((h, i) => { const u = t - T_(9, 'love') - i * .45; h.visible = u >= 0 && t < T_(10); h.position.set(14 + .22 * sin(i * 2.4 + t), 1.85 + Math.min(u, 2.4) * .28 + .03 * sin(t * 3 + i), .35); h.scale.setScalar(u >= 0 ? Math.max(.01, back(u / .25)) * (.8 + (i % 3) * .15) : .01); });
        s.P.p.root.visible = t >= T_(9, 'Erdős') && t < T_(10);
        for (const b of [oldG, oldE]) b.h.rotation.y += b === oldG ? .3 : -.3;
        [...pair, ...flock].forEach((b, i) => b.head.position.y = .17 - (sin(t * 2.4 + i * 2.1) > .85 ? .1 : 0));
        logo.visible = t >= T_(13, 'Now');
      };
    },
    shots: `
1 cam open | - | #whoosh
2 cam deck static | - | #slideup@rubber ; #tick@Three
3 cam deck static | - | #pop@touches ; #tick@any ; #right@dent
4 cam deck static | - | #swish ; #pop@four ; #right@shape
5 cam deck static | - | #swish ; #pop@two
6 cam deck static | - | #chalk@line ; #ding@two#2
7 cam deck static | - | #tick ; #right@dent
8 cam deck static | - | #fanfare@always
9 cam couple push | g:smile+love, e:happy+love, p:smile+cross | #pop@love ; #ding@married ; #ding@Happy
10 cam board static | - | #chalk@nine ; #chalk@seventeen ; #ding@computer
11 cam board static | - | #tick@seven ; #wrong:.4@nobody
12 cam bench push | - | #ding:.5@sixty
13 cam lake pull | g:smile+look>cam, e:happy+look>cam | #whoosh
`,
  },
};
