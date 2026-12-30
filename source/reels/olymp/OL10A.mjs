// OL10A: the happy ending problem, part 1. City Park, Budapest, 1933: friends by the statue of Anonymous, and the dots are pigeons on the paving, seen from above with a red ribbon round them.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, Q, rod, setRod, tube, texq, bake, sign, poly, lathe, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, shade } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };

// the three paving circles, each looked at from high above
const SX = [0, 14, 28], PITCH = 68 * PI / 180, FOV = 24, F = 960 / Math.tan(FOV * PI / 360), DIST = F / 220, ZL = .83;
const proj = (u, v) => { const z = -v, dy = -sin(PITCH) * DIST, dz = z - ZL - cos(PITCH) * DIST; const depth = -sin(PITCH) * dy - cos(PITCH) * dz, up = cos(PITCH) * dy - sin(PITCH) * dz; return [540 + u / depth * F, 960 - up / depth * F]; };

const FIVE = [[-1.5, .45], [-.25, 1.4], [1.5, .75], [.95, -1.05], [-.25, -.05]];      // hull of four, one inside
const TRI = [[0, 1.45], [-1.6, -1.05], [1.6, -1.05], [.05, -.1]], EXTRA = [1.35, .75];
const KITE = [[0, 1.3], [-.72, .5], [0, -1.05], [.72, .5]].map(([u, v]) => [u - 1.12, v]);
const ARROW = [[0, 1.3], [.82, -1.05], [0, -.3], [-.82, -1.05]].map(([u, v]) => [u + 1.12, v]);

const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const banner = (rows) => { box(g, 50, 215, 980, 40 + rows.length * 76, 'rgba(30,22,14,.9)', 30); rows.forEach(([str, col, size = 56], i) => tx(g, str, 540, 272 + i * 76, size, col, 'InterX', 920)); };
  if (t < s.wt(2) - .06) {
    box(g, 50, 225, 980, 710, 'rgba(46,34,20,.92)', 36); g.strokeStyle = '#e8c478'; g.lineWidth = 7; rr(g, 68, 243, 944, 674, 24); g.stroke();
    tx(g, 'BUDAPEST, 1933', 540, 335, 92, '#ffd23f', 'Anton', 880);
    if (!on(1, 'Can')) {
      tx(g, 'OVER 90 YEARS OLD', 540, 510, 150, '#fff', 'Anton', 880);
      if (on(1, 'part')) { tx(g, 'AND PART OF IT IS', 540, 685, 84, '#fff', 'Anton', 880); tx(g, 'STILL UNSOLVED', 540, 815, 130, '#ff7a5a', 'Anton', 880); }
    } else { tx(g, 'CAN YOU', 540, 540, 180, '#fff', 'Anton', 880); tx(g, 'SOLVE IT?', 540, 760, 180, '#ffd23f', 'Anton', 880); }
  }
  else if (on(3) && !on(4)) {
    const rows = [[on(3, 'five') ? '5 pigeons = 5 dots' : '…', '#fff']];
    if (on(3, 'three')) rows.push(['no 3 in a straight line', '#cfe0ff', 50]);
    if (on(3, 'Prove')) rows.push([on(3, 'dent') ? 'PROVE: 4 make a shape with NO DENT' : 'PROVE: 4 of them …', '#ffd23f', 52]);
    banner(rows);
  } else if (on(4) && !on(5)) {
    banner([['NO DENT = every corner points OUT', '#ffd23f', 52]]);
    const lab = (p, str, col) => { const [x, y] = proj(p, -1.45); box(g, x - 215, y - 38, 430, 76, col, 38); tx(g, str, x, y + 2, 46, '#fff', 'InterX', 400); };
    if (on(4, 'kite')) lab(-1.12, 'kite: no dent ✓', '#1c7a3e');
    if (on(4, 'arrowhead')) lab(1.12, 'arrowhead: dent ✗', '#b3261e');
  } else if (on(5) && !on(6)) {
    const rows = [['with FOUR dots…', '#fff']];
    if (on(5, 'However')) rows.push([on(5, 'there’s') ? 'way 3 of 3: a dent  ✗' : on(5, 'join') ? 'way 2 of 3: a dent  ✗' : 'way 1 of 3: a dent  ✗', '#ff9d8a']);
    if (on(5, 'dent')) rows.push(['so four can FAIL', '#ff9d8a']);
    banner(rows);
  } else if (on(6) && !on(6, 'Two')) {
    banner([['Esther: with FIVE dots,', '#fff'], [on(6, 'always') ? 'you ALWAYS get one' : '…', '#ffd23f']]);
  } else if (on(7) && !on(8)) {
    if (on(7, 'famous')) banner([['one of the most famous', '#fff'], ['problems in maths', '#ffd23f']]);
  } else if (on(8) && !on(9)) {
    banner(on(8, 'Why') ? [['5 dots, no 3 in a line', '#fff'], ['WHY is there always a 4 with no dent?', '#ffd23f', 52]] : [['pause and have a go', '#fff']]);
  }
  const e = at(9);
  if (e >= 0) {
    g.fillStyle = `rgba(22,14,8,${.8 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 450); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
    tx(g, 'the proof,', 540, 665, 80, '#fff'); if (on(9, 'why')) tx(g, 'and why the ending is happy', 540, 765, 62, '#fff', 'InterX', 920);
    if (on(9, 'Follow')) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 950); g.scale(p, p); box(g, -300, -80, 600, 160, '#2f5bff', 80); tx(g, '+  Follow', 0, 6, 90, '#fff'); g.restore(); tx(g, 'so you don’t miss it', 540, 1095, 52, '#fff'); }
  }
  pill(g, 'PART 1/2', 150, 135, 40, '#ffd23f', '#1d1408');
};

const pigeonMesh = k => {
  const body = ['#8d97ad', '#a2a7b8', '#7f8aa4', '#b4aeb0', '#93a0b0'][k % 5], wing = shade(body, .78);
  const head = G(S(.095, shade(body, .88), 0, 0, 0, 2), S(.082, '#3f9a80', 0, -.055, -.015, 1), ...[-1, 1].map(q => S(.022, '#ff8a2a!', q * .066, .025, .055, 1)), poly([[-.03, 0], [.03, 0], [0, -.045]], .09, '#e8b04a', 0, -.005, .115)).at(0, .17, .16);
  const g = G(S(.17, body, 0, 0, 0, 2).sc(.95, .85, 1.3), ...[-1, 1].map(q => G(S(.13, wing, 0, 0, 0, 1).sc(.35, .55, 1.15), B(.035, .02, .2, '#3c4256', q * .035, .01, -.03)).at(q * .14, .03, -.03)), head,
    poly([[-.05, 0], [.05, 0], [.12, -.2], [-.12, -.2]], .03, '#4a5068', 0, .02, -.2).rx(1.3), ...[-1, 1].map(q => rod([q * .06, -.11, .02], [q * .065, -.22, .03], .018, '#d9605a')));
  const out = G(g.at(0, .22, 0)); out.body = g; out.head = head; return out;
};

export default {
  OL10A: {
    mood: 'warm', hook: false, noend: true, music: 'waltz*.45', apron: false, hud,
    look: { key: [1.3, 1.08, .8], bgt: [.45, .62, .85], bgb: [.99, .82, .6], vig: .35, bloom: .25 },
    cast: {
      e: ['s1 h:bob/brown t:sweater/red l:navy lash', -12.82, .5, 12, { to: 'g' }],
      g: ['s2 h:parted/black t:suit/navy/white/red l:char', -11.98, .2, 0, { to: 'e' }],
      p: ['s3 h:wild/dark t:suit/brown/white/navy l:brown g', -11.16, .5, -14, { to: 'e' }],
    },
    set(s) {
      const r = rng('OL10A');
      // the park: grass, fallen leaves, autumn trees, the lake and the castle beyond
      s.add(B(90, .1, 60, '#6f8a48', 6, -.16, -4));
      s.add(bake(N(900, i => [.14, .012, .1, ['#d9801e', '#c8531e', '#e3b02a', '#9a5a20'][i % 4], -18 + r() * 52, -.055, -7 + r() * 13, r() * 3])));
      const tree = (x, z, h, c) => G(C(.12, .18, h, '#5a3a24', 0, 0, 0, 8), S(h * .36, c, 0, h * 1.08, 0, 1), S(h * .27, shade(c, 1.14), -h * .26, h * .92, .1, 1), S(h * .24, shade(c, .86), h * .28, h * .96, -.05, 1)).at(x, 0, z);
      const AUT = ['#d97a1e', '#c8531e', '#e3b02a', '#8a9a30', '#b5421e'];
      for (let i = 0; i < 24; i++) { const x = -22 + i * 2.1 + r(), z = -7.5 - r() * 3; if (abs(x + 12) > 1.8) s.add(tree(x, z, 1.8 + r() * 1.5, AUT[i % 5])); }
      s.add(B(80, .02, 3.2, '#6f9ec0', 0, -.05, -12.5));
      const tower = (x, h, w, roof) => G(B(w, h, w, '#d8c4a0'), C(0, w * .78, h * .42, roof, 0, h, 0, 4).ry(PI / 4), ...N(3, i => B(w * .18, .34, .04, '#4a3a30', 0, h * .3 + i * h * .22, w / 2 + .01))).at(x, 0, -15.5);
      s.add(tower(-16.5, 4.2, 1.3, '#8a3a2a'), tower(-13.4, 6.0, 1.1, '#3a5a4a'), tower(-9.6, 4.8, 1.5, '#a5442a'), tower(-6.8, 3.6, 1.0, '#3a4a6a'), B(12, 2.2, .8, '#cdb690', -11.6, 0, -16), B(12.4, .5, 1.0, '#8a3a2a', -11.6, 2.2, -16));
      // Anonymous: a hooded bronze figure on a stone bench
      const br = '#4f7a68', brd = '#345648';
      s.add(G(R(2.6, .35, 1.3, '#bfb4a2', 0, 0, 0, .04), R(2.1, .6, .8, '#cfc4b0', 0, .35, -.1, .05), R(2.2, 1.1, .22, '#c4b9a5', 0, .95, -.48, .05),
        lathe([[0, 0], [.46, .02], [.36, .45], [.27, .8], [.12, .92], [0, .92]], br, 0, .95, -.05, 12), S(.27, br, 0, 2.02, 0, 2).sc(1, 1.12, 1), C(0, .26, .34, br, 0, 2.14, -.06, 10), S(.16, '#16211d!', 0, 1.97, .17, 2).sc(.95, 1.05, .6),
        ...[-1, 1].map(q => G(rod([q * .3, 1.65, 0], [q * .42, 1.25, .28], .1, br), rod([q * .42, 1.25, .28], [q * .1, 1.22, .48], .085, br), R(.24, .3, .6, brd, q * .17, .95, .28, .08))),
        rod([.1, 1.22, .48], [.3, 1.55, .55], .018, '#d9a84e')).at(-12, 0, -1.55));
      s.add(B(6, .03, 3.6, '#cdbfa6', -12, -.07, .2), bake(N(120, i => [.46, .016, .36, i % 3 ? '#c2b49a' : '#d8cbb2', -14.75 + (i % 12) * .5, -.045, -1.4 + Math.floor(i / 12) * .39])));
      const flock = N(7, i => { const b = pigeonMesh(i); b.position.set(-14 + [0, .55, 3.4, 3.9, 1.3, 2.8, .2][i], 0, [1.5, 1.9, 1.6, 1.1, 2.1, 2.2, -.3][i]); b.rotation.y = r() * 5; b.sc(.95); s.add(b); return b; });
      const names = [['ESTHER KLEIN', -12.9, 1.05, 2, 'Esther'], ['GEORGE SZEKERES', -11.98, .8, 6, 'George'], ['PAUL ERDŐS', -11.08, 1.05, 6, 'Paul']].map(([n, x, z, line, word]) => { const q = sign(n, .84, .2, { bg: '#fff6dc', c: '#2a1a0a', font: 'InterX', d: .02 }, x, .7, z); s.add(q); return { q, line, word }; });

      // the paving circles
      for (const x of SX) {
        s.add(C(2.75, 2.75, .05, '#8f8270', x, -.09, 0, 48), C(2.6, 2.6, .05, '#d3c6ae', x, -.075, 0, 48));
        for (const rr_ of [.9, 1.75]) s.add(T(rr_, .012, '#b8aa90', x, -.022, 0, 48).rx(PI / 2));
        s.add(...N(12, i => rod([x, -.022, 0], [x + cos(i * PI / 6) * 2.6, -.022, sin(i * PI / 6) * 2.6], .008, '#b8aa90')));
      }
      const spot = (o, u, v) => { const g = G(D(.27, '#fffaf0', 0, 0, 0, 24).rx(-PI / 2), T(.27, .018, '#5a4a36', 0, 0, 0, 30).rx(PI / 2)).at(SX[o] + u, -.008, -v); s.add(g); return g; };
      const bird = (o, k) => { const b = pigeonMesh(k); b.sc(1.45); s.add(b); return b; };
      const fill = (o, pts, col) => { const q = poly(pts, .006, col).rx(-PI / 2).at(SX[o], -.004, 0); s.add(q); return q; };
      const loop = n => N(n, () => { const m = rod([0, 0, 0], [0, 1, 0], .04, '#d3202c'); s.add(m); return m; });
      // lay the ribbon round these points; grow (0..1) draws it on
      const lay = (L, o, pts, grow = 1) => { const n = pts.length; L.forEach((m, i) => { const q = cl(grow * n - i); m.visible = i < n && q > 0; if (!m.visible) return; const a = pts[i], b = pts[(i + 1) % n]; setRod(m, [SX[o] + a[0], .04, -a[1]], [SX[o] + lerp(a[0], b[0], q), .04, -lerp(a[1], b[1], q)]); }); };
      const T_ = (n, w) => s.wt(n, w);

      // circle 0: five pigeons walk in from the edge
      const five = FIVE.map((p, i) => ({ p, b: bird(0, i), sp: spot(0, ...p), from: [p[0] * 1.9 + (i === 4 ? -2.6 : 0), p[1] * 1.9 - (i === 4 ? 1.6 : 0)] }));
      const l0 = loop(4), f0 = fill(0, FIVE.slice(0, 4), '#ffd23f@.55');
      // circle 1: a kite and an arrowhead
      const kite = [fill(1, KITE, '#4bd07a@.55'), ...KITE.map((p, i) => { const b = bird(1, i); b.position.set(SX[1] + p[0], 0, -p[1]); b.sc(.95); return b; })], lk = loop(4);
      const arw = [fill(1, ARROW, '#ff5a4a@.5'), ...ARROW.map((p, i) => { const b = bird(1, i + 1); b.position.set(SX[1] + p[0], 0, -p[1]); b.sc(.95); return b; })], la = loop(4);
      const dentRing = G(T(.34, .035, '#e0202c!', 0, 0, 0, 30).rx(PI / 2)).at(SX[1] + ARROW[2][0], .12, -ARROW[2][1]); s.add(dentRing);
      const outs = KITE.map((p, i) => { const d = [[0, 1], [-1, 0], [0, -1], [1, 0]][i]; const q = G(poly([[-.06, -.14], [.06, -.14], [.06, .02], [.13, .02], [0, .17], [-.13, .02], [-.06, .02]], .02, '#1c7a3e!')).at(SX[1] + p[0] + d[0] * .36, .1, -p[1] - d[1] * .36); q.children[0].rotation.set(-PI / 2, 0, 0); q.rotation.y = Math.atan2(-d[0], d[1]); s.add(q); return q; });
      // circle 2: a triangle and one in the middle; then a fifth
      const tri = TRI.map((p, i) => ({ p, b: bird(2, i), sp: spot(2, ...p) })); const fifth = { p: EXTRA, b: bird(2, 4), sp: spot(2, ...EXTRA) };
      const l2 = loop(4), ways = [[0, 1, 2, 3], [0, 1, 3, 2], [0, 3, 1, 2]], fw = ways.map(w => fill(2, w.map(i => TRI[i]), '#ff5a4a@.45'));
      const good = [0, 4, 2, 1], fg = fill(2, good.map(i => i === 4 ? EXTRA : TRI[i]), '#ffd23f@.55');
      const ring = G(T(.36, .035, '#e0202c!', 0, 0, 0, 30).rx(PI / 2)).at(SX[2] + TRI[3][0], .08, -TRI[3][1]); s.add(ring);

      const look = x => [x, 0, ZL], eye = x => [x, sin(PITCH) * DIST, ZL + cos(PITCH) * DIST];
      SX.forEach((x, i) => s.cam('top' + i, eye(x), look(x), FOV));
      s.cam('open', [-9.2, 3.2, 13.5], [-11.4, 2.3, -3], 40);
      s.cam('statue', [-12, 2.3, 11.4], [-12, 1.25, 0], 32);
      s.cam('park', [-14.8, 3.9, 13], [-11.8, 1.6, -2], 36);

      // a pigeon walking from a to b: body bobs, head pecks forward
      const walk = (o, b, a, z, u, t, i, sc = 1.45) => {
        const k = eio(u), moving = u > 0 && u < 1;
        b.position.set(SX[o] + lerp(a[0], z[0], k), moving ? abs(sin(t * 14 + i)) * .03 : 0, -lerp(a[1], z[1], k));
        b.rotation.y = moving ? Math.atan2(z[0] - a[0], -(z[1] - a[1])) : .5 * sin(i * 2.3);
        b.head.position.z = .16 + (moving ? .04 * sin(t * 20 + i) : 0); b.head.position.y = .17 - (!moving && sin(t * 2.3 + i * 1.9) > .93 ? .09 : 0); b.scale.setScalar(sc);
      };
      return (t) => {
        names.forEach(n => n.q.visible = t >= T_(n.line, n.word));
        flock.forEach((b, i) => b.head.position.y = .17 - (sin(t * 3 + i * 2.1) > .7 ? .12 : 0));
        // circle 0
        const last = t >= T_(8);
        five.forEach((f, i) => {
          const go = T_(3, 'five') + i * .28, u = last ? 1 : cl((t - go) / .9); f.b.visible = t >= go || last; f.sp.visible = last || u >= 1;
          walk(0, f.b, f.from, f.p, u, t, i);
        });
        const g0 = last ? 0 : cl((t - T_(3, 'four')) / 1.1);
        lay(l0, 0, FIVE.slice(0, 4), g0); f0.visible = !last && t >= T_(3, 'shape');
        // circle 1
        const ks = t >= T_(4), as = t >= T_(4, 'not');
        kite.forEach(m => m.visible = ks); lay(lk, 1, KITE, ks ? cl((t - T_(4)) / .9) : 0); outs.forEach((q, i) => q.visible = t >= T_(4, 'outwards') + i * .1);
        arw.forEach(m => m.visible = as); lay(la, 1, ARROW, as ? cl((t - T_(4, 'not')) / .7) : 0); dentRing.visible = t >= T_(4, 'arrowhead'); dentRing.scale.setScalar(1 + .12 * sin(t * 7));
        // circle 2
        const five2 = t >= T_(6);
        tri.forEach((f, i) => { const go = i < 3 ? T_(5, 'three') + i * .18 : T_(5, 'one'), u = cl((t - go) / .5); f.b.visible = f.sp.visible = t >= go; walk(2, f.b, [f.p[0] * 1.35, f.p[1] * 1.35 - (i === 3 ? 1.6 : 0)], f.p, u, t, i + 2); });
        const w = five2 ? -1 : t >= T_(5, 'there’s') ? 2 : t >= T_(5, 'join') ? 1 : t >= T_(5, 'However') ? 0 : -1;
        fw.forEach((m, i) => m.visible = i === w); ring.visible = w >= 0; ring.scale.setScalar(1 + .12 * sin(t * 7));
        const go5 = T_(6, 'five'), u5 = cl((t - go5) / .9); fifth.b.visible = t >= go5; fifth.sp.visible = u5 >= 1; walk(2, fifth.b, [3.2, 2.2], EXTRA, u5, t, 4);
        const yes = t >= T_(6, 'always'); fg.visible = yes;
        if (yes) lay(l2, 2, good.map(i => i === 4 ? EXTRA : TRI[i]), cl((t - T_(6, 'always')) / .8));
        else lay(l2, 2, w >= 0 ? ways[w].map(i => TRI[i]) : TRI.slice(0, 3), five2 ? 0 : w >= 0 ? 1 : cl((t - T_(5, 'triangle')) / .7));
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@unsolved
.@Can cam open d.92 static | - | #ding
2 cam statue push | e:happy+present, g:smile+chin, p:think+cross | #pop@Esther
.@shows cam statue static | e:happy+point, g:smile+look>e, p:smug+look>e | #swish@this
3 cam top0 static | - | #pop@five ; #pop@dots ; #tick@three ; #swish@four ; #ding@dent
4 cam top1 static | - | #swish ; #ding@outwards ; #swish@not ; #wrong:.5@arrowhead
5 cam top2 static | - | #pop@three ; #pop@one ; #wrong:.4@However ; #wrong:.4@join ; #wrong:.4@there’s
6 cam top2 static | - | #pop@five ; #right@always
.@Two cam statue static | e:happy+cross, g:think+chin, p:think+think | #pop@Paul ; #pop@George
7 cam park push | g:think+chin, p:wow+pointup, e:smile+cross | #ding@famous
8 cam top0 static | - | #tick ; #tick@Why ; #ding@work
9 cam top0 | - | #whoosh ; #ding@Follow
`,
  },
};
