// RN05 NEVER TIME RENN. An exam hall inside a clock tower; outside, the tower itself. "Done" before the start, and time goes back.
import { PR, G, B, R, C, S, T, D, poly, texq, block, rod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, lab, vis } from '../../core/base2.mjs';
import { PAL } from '../../core/pal.mjs';
import { RENN } from './_renn.mjs';

const INK = '#1b1626', GOLD = '#d9a92f', STONE = '#8d7a66', WOOD = '#6b4128';
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
// a big tower clock, face toward +z. set(min): the time in minutes past twelve
const bigClock = (r, x, y, z) => {
  const face = texq(r * 2, r * 2, (g, W) => { const c = W / 2; g.fillStyle = '#fff3d2'; g.beginPath(); g.arc(c, c, c * .97, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = W * .008; for (const k of [.93, .66]) { g.beginPath(); g.arc(c, c, c * k, 0, TAU); g.stroke(); }
    for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; g.lineWidth = W * (i % 5 ? .004 : .012); g.beginPath(); g.moveTo(c + sin(a) * c * .93, c - cos(a) * c * .93); g.lineTo(c + sin(a) * c * .87, c - cos(a) * c * .87); g.stroke(); }
    ROMAN.forEach((n, i) => { const a = i / 12 * TAU; g.save(); g.translate(c + sin(a) * c * .76, c - cos(a) * c * .76); block(g, n, -W * .075, -W * .05, W * .15, W * .1, { font: 'Serif', c: INK }); g.restore(); }); }, 0, 0, .01, 0, { cut: true, res: Math.min(900, 520 / r), em: .25 });
  const hand = (len, w, c, zz) => { const h = G(B(w, len, .02, c, 0, -len * .14, 0), poly([[-w, 0], [w, 0], [0, w * 2.6]], .02, c, 0, len * .82, 0)).at(0, 0, zz); return h; };
  const hh = hand(r * .52, r * .075, INK, .05), mm = hand(r * .82, r * .045, INK, .08), ss = hand(r * .86, r * .016, '#d0342c', .11);
  const g = G(C(r * 1.1, r * 1.1, .12, WOOD, 0, 0, 0, 36).rx(PI / 2).at(0, 0, -.13), T(r * 1.04, r * .06, GOLD, 0, 0, 0, 40), face, hh, mm, ss, S(r * .07, GOLD, 0, 0, .13, 1)).at(x, y, z);
  g.set = (m, sec = 0) => { hh.rotation.z = -m / 720 * TAU; mm.rotation.z = -m / 60 * TAU; ss.rotation.z = -sec / 60 * TAU; }; g.set(540); return g;
};
const gear = (r, c, x, y, z) => { const g = G(T(r, r * .13, c, 0, 0, 0, 22), C(r * .2, r * .2, .1, c, 0, 0, 0, 12).rx(PI / 2).at(0, 0, -.05), ...N(4, i => B(r * 1.9, r * .12, .06, c, 0, -r * .06, 0).rz(i * PI / 4)), ...N(14, i => { const a = i / 14 * TAU; return B(r * .18, r * .22, .08, c, 0, -r * .11, 0).at(cos(a) * r * 1.16, sin(a) * r * 1.16, 0).rz(a - PI / 2); })).at(x, y, z); return g; };
const fsign = (w, x, y, z) => { const [a, b, c] = PAL.OPTIVER; return G(R(w + .12, w * .3, .06, c, 0, -w * .03, 0, .03), R(w, w * .24, .08, a, 0, 0, .02, .02), texq(w, w * .24, (g, W, H) => block(g, 'OPTIVER', W * .08, H * .12, W * .84, H * .76, { font: 'InterX', c: b }), 0, w * .12, .065, 0, { cut: true, res: 500 })).at(x, y, z); };
const sheet = (head, big, c) => texq(.34, .44, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, head, W * .07, H * .04, W * .86, H * .13, { font: 'InterX', c: INK }); if (big) { g.strokeStyle = c; g.lineWidth = W * .035; g.beginPath(); g.ellipse(W / 2, H * .52, W * .43, H * .2, -.08, 0, TAU); g.stroke(); block(g, big, W * .13, H * .36, W * .74, H * .32, { font: 'InterX', c }); for (let i = 0; i < 3; i++) block(g, '✓ ✓ ✓ ✓ ✓', W * .1, H * (.74 + i * .075), W * .8, H * .07, { font: 'InterX', c: '#1f8a4c' }); } else for (let i = 0; i < 9; i++) { g.fillStyle = '#c3c8d4'; g.fillRect(W * .09, H * (.22 + i * .083), W * .5, H * .022); g.strokeStyle = '#8a90a0'; g.lineWidth = 2; g.strokeRect(W * .68, H * (.205 + i * .083), W * .23, H * .05); } }, 0, 0, 0, 0, { res: 800 });

export default { RN05: {
  mood: 'court', title: 'NEVER TIME\n*RENN*', music: 'renn*.45', look: { key: [1.3, 1.12, .9] },
  end: { mode: 'oa', who: 'renn,p', arm: ['inpockets', 'facepalm'], x: ['smug', 'shock'] }, stk: { n0: 80, rate: 9 },
  cast: {
    renn: [RENN, .55, 1.0, -48, { seat: .46, base: 'sit', arm: 'inpockets', x: 'flat', to: 'p' }],
    p: ['s1 h:side/grey t:suit/char/white tie:wine l:char g lan:orange/OPTIVER f:black', -1.25, .1, 55, { to: 'renn' }],
  },
  set(s) {
    // ---- the hall, inside the tower
    s.add(PR.planks(9, 9, '#8a5a36', { n: 18 }), PR.wall(10, 8, STONE, 0, -3.3), PR.wall(8, 8, '#7c6a58', -3.7, .4, PI / 2), PR.wall(8, 8, '#7c6a58', 3.7, .4, -PI / 2));
    const blocks = rng('rn05'); s.add(N(90, i => B(.42, .2, .03, ['#9a8771', '#84715e', '#93806c'][i % 3], -3.2 + (i % 10) * .7 + (Math.floor(i / 10) % 2) * .3, .2 + Math.floor(i / 10) * .62 + blocks() * .06, -3.23, { cast: false })));
    s.add(...[-2.35, 2.35].map(x => B(.22, 8, .3, WOOD, x, 0, -3.1)), B(9, .26, .3, WOOD, 0, 1.85, -3.1));
    const face = s.prop('face', bigClock(1.45, 0, 3.72, -3.0)); face.keep = 1;
    const gears = [gear(.55, '#b08a3c', -2.0, 5.2, -3.05), gear(.36, '#8a6a30', -1.82, 4.22, -3.0), gear(.62, '#8a6a30', 2.05, 2.75, -3.05), gear(.34, '#b08a3c', 1.95, 5.15, -3.0)]; s.add(gears);
    s.add(fsign(1.5, -1.15, 1.32, -3.1));
    // tear-off calendar
    const cal = lab(s, c => c.on('yest') ? 'MON\n13' : 'TUE\n14', .62, .72, 1.45, 1.55, -3.05, 0, { bg: '#fffdf7', c: '#b5283a' }); s.add(cal);
    // desks in rows, every one facing the examiner
    const desk = (x, z, ry = 0) => G(B(.5, .05, .72, '#a9743f', 0, .7, 0), ...[-.3, .3].map(q => B(.42, .7, .05, WOOD, 0, 0, q)), B(.2, .012, .28, '#fffdf7', .03, .755, 0), rod([.12, .775, .12], [-.04, .775, .2], .011, '#e3a12e'), B(.4, .06, .42, WOOD, .58, .4, 0), B(.06, .55, .42, WOOD, .8, .42, 0), ...[-.16, .16].map(q => B(.05, .4, .05, WOOD, .58, 0, q))).at(x, 0, z).ry(ry);
    const SP = ['s3 h:bun/black t:sweater/navy l:char', 's6 h:curly/black t:shirt/sky l:navy', 's2 h:pony/blond t:sweater/rust l:black', 's5 h:afro/black t:hoodie/grey l:navy', 's4 h:crop/brown t:shirt/white l:char', 's7 h:bob/black t:sweater/teal l:black'];
    let k = 0; for (const [x, z] of [[.15, -.35], [1.35, -.45], [-.05, -1.7], [1.2, -1.75], [1.6, .65]]) { s.add(desk(x - .1, z)); s.extra(SP[k++], x + .48, z, -90, { sit: .46, act: 'write' }); }
    const rd = desk(.02, 1.34, -.33); rd.children[4].visible = rd.children[5].visible = rd.children[6].visible = rd.children[7].visible = false; s.add(rd); s.add(B(.42, .06, .42, WOOD, .6, .4, .98), ...[-.15, .15].map(q => B(.05, .4, .05, WOOD, .6 + q, 0, .98)));
    const ex = s.prop('pap', G(sheet('80 QUESTIONS', null).rx(-PI / 2))).at(.04, .775, 1.34); ex.rotation.y = .35;
    const res = s.prop('res', G(B(.42, .52, .015, '#c8322b', 0, -.26, -.01), sheet('OPTIVER TEST', '80/80', '#c8322b'))).at(.02, 1.16, 1.55);
    // the examiner's stopwatch
    const sw = G(C(.14, .14, .05, '#c9ccd4', 0, 0, 0, 24).rx(PI / 2).at(0, 0, -.03), B(.05, .06, .04, GOLD, 0, .13, -.01), lab(s, c => c.on('minus') ? '-0:02' : '8:00', .19, .11, 0, 0, .012, 0, { bg: '#10231a', c: '#7dffb0', font: 'Mono' }));
    s.prop('sw', sw, [0, .04, .12, 0, 0, 0, 1]);
    // dust and loose papers that fall UP once time turns round
    const fly = N(22, i => { const m = B(.17, .006, .23, '#fffdf7', 0, 0, 0); m.keep = 1; s.add(m); return m; });
    // ---- outside: the tower over the town
    const X = 40; s.add(PR.floor(30, 26, '#7b8b62').at(X, 0, -4));
    s.add(B(2.3, 6.6, 2.0, '#a8937a', X, 0, -1), B(2.6, .22, 2.3, WOOD, X, 4.55, -1), B(2.6, .22, 2.3, WOOD, X, 6.6, -1), poly([[-1.45, 0], [1.45, 0], [0, 2.1]], 2.2, '#8a3b2f', X, 6.82, -1), rod([X, 8.8, -1], [X, 9.35, -1], .03, GOLD), S(.11, GOLD, X, 9.4, -1, 1),
      B(.6, 1.05, .08, '#3b2a20', X, 0, .03), ...N(3, i => B(.2, .55, .06, '#ffd98a!', X, 1.5 + i * .95, .02)), ...N(34, i => B(.36, .17, .03, '#927e68', X - .92 + (i % 5) * .46 + (Math.floor(i / 5) % 2) * .12, .3 + Math.floor(i / 5) * .6, .02, { cast: false })));
    const out = bigClock(.86, X, 5.6, .14); s.add(out);
    for (const [dx, z, w, h, c, roof] of [[-3.3, -1.5, 1.8, 2.0, '#e8d5b0', '#a5492a'], [3.2, -1.2, 1.7, 2.5, '#d8c6e0', '#4d5564'], [-2.4, 2.0, 1.3, 1.1, '#c9d8c0', '#8a3b2f'], [2.6, 2.3, 1.4, 1.3, '#f0d0a0', '#6b4128'], [-5.6, -4, 2.2, 3.0, '#c8b4a0', '#8a3b2f'], [5.7, -4.2, 2.4, 3.4, '#b8c4d8', '#a5492a']]) s.add(G(B(w, h, 1.4, c), poly([[-w / 2 - .15, 0], [w / 2 + .15, 0], [0, w * .48]], 1.6, roof, 0, h, 0), ...[-1, 1].map(q => B(.3, .36, .03, '#ffd98a!', q * w * .24, h * .5, .71)), B(.34, .6, .03, '#5b4a3a', 0, 0, .71)).at(X + dx, 0, z));
    s.add(PR.tree(X - 1.7, .7, { h: 1.3 }), PR.tree(X + 1.8, .5, { h: 1.6, c: '#5f8f45' }));
    const sun = S(.55, '#ffd23f!', 0, 0, 0, 2, { cast: false }), rays = G(...N(10, i => B(.09, .36, .03, '#ffe680!', 0, .78, 0, { cast: false }).at(0, 0, 0))); rays.children.forEach((m, i) => { const a = i / 10 * TAU; m.position.set(sin(a) * .72, cos(a) * .72, 0); m.rotation.z = -a; m.scale.y = .7; }); const sg = G(sun, rays); s.add(sg);
    const moon = S(.38, '#e9eeff!', 0, 0, 0, 2, { cast: false }); s.add(moon);
    const birds = N(5, () => { const w = [-1, 1].map(q => B(.26, .03, .09, '#2a2d36', q * .12, 0, 0)); const b = G(w[0], w[1], S(.06, '#2a2d36', 0, 0, 0, 0), C(0, .04, .11, '#e3a12e', 0, 0, 0, 5).rz(-PI / 2).at(.05, 0, 0)); b.w = w; s.add(b); return b; });

    s.cams.wide = { eye: [.55, 3.0, 9.3], look: [0, 2.3, -.9], fov: 41 };
    s.cams.face = { eye: [.5, 2.9, 4.4], look: [0, 3.35, -3.0], fov: 38 };
    s.cams.out = { eye: [X + .7, 2.6, 13.4], look: [X, 4.7, -1], fov: 42 };
    s.cams.open = (t, lt, k) => { const q = eio(cl(lt / 2.3)); return { eye: [X + lerp(2.2, .4, q), lerp(1.3, 5.0, q), lerp(8.2, 6.4, q)], look: [X, lerp(1.6, 5.5, q), -.5], fov: 42 }; };
    s.cams.tclock = { eye: [X + .5, 5.2, 6.0], look: [X, 5.55, .1], fov: 36 };
    const base = { bgt: [...s.lk.bgt], bgb: [...s.lk.bgb], key: [...s.lk.key], sky: [...s.lk.sky] };
    const day = [[.45, .66, .95], [.88, .93, 1]], dawn = [[.34, .28, .56], [1, .60, .42]], night = [[.04, .05, .16], [.14, .16, .34]];
    const mix3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
    return (t, c) => {
      const q = c.cue('back'), gone = q < 0 ? 0 : q * q * 55 / (q + .8);   // minutes run backwards, faster and faster
      face.set(540 - gone * 3, -(gone * 40) % 60); out.set(540 - gone * 4, -(gone * 50) % 60);
      gears.forEach((g, i) => { g.rotation.z = (i % 2 ? -1 : 1) * (q < 0 ? Math.floor(t * 2) * .09 : Math.floor(c.show.wt(10) * 2) * .09 - q * 3.2) * (i % 3 ? 1.4 : 1); });
      res.visible = vis(c, 'res', 'nores'); ex.visible = !res.visible; res.position.y = 1.16 + .02 * sin(t * 2);
      fly.forEach((m, i) => { const k = q < 0 ? 0 : cl((q - .4 - i * .07) / 3); m.visible = k > 0; const a = i * 2.4 + q * 1.5 * (i % 2 ? 1 : -1); m.position.set(cos(a) * (.5 + (i % 5) * .4), .76 + k * (2.2 + (i % 4) * .6), -.5 + sin(a) * (.5 + (i % 3) * .4)); m.rotation.set(q * 3 + i, i, q * 2); });
      // the sun: crawls left to right until time turns, then runs back right to left
      const a = q < 0 ? 1.02 - .004 * t : 1.02 - .004 * c.show.wt(10) - 1.5 * q;   // angle from the left horizon
      const w = ((a % TAU) + TAU) % TAU; sg.position.set(X - cos(w) * 3.3, 4.2 + sin(w) * 4.0, -4.5); sg.visible = sin(w) > -.45; rays.rotation.z = -t * .5;
      moon.position.set(X + cos(w) * 3.3, 4.2 - sin(w) * 4.0, -4.5); moon.visible = -sin(w) > -.45;
      birds.forEach((b, i) => { const d = q < 0 ? t * .5 : c.show.wt(10) * .5 - q * 1.9; const u = ((d + i * 1.3) % 9 + 9) % 9 - 4.5; b.position.set(X + u, 7.3 + (i % 3) * .45 + .1 * sin(t * 3 + i), .4 - (i % 2) * .5); b.w.forEach((m, j) => { m.rotation.z = (j ? 1 : -1) * .5 * sin(t * 9 + i); }); });
      // sky follows the sun, only when we are outdoors
      const cur = [...c.show.cuts].reverse().find(x => x.t <= t), outside = cur && /^cam (out|open|tclock)/.test(cur.cam); const h = sin(w);
      if (outside) { const [bt, bb] = h > .5 ? day : h > 0 ? [mix3(dawn[0], day[0], h * 2), mix3(dawn[1], day[1], h * 2)] : [mix3(dawn[0], night[0], cl(-h * 2)), mix3(dawn[1], night[1], cl(-h * 2))]; s.lk.bgt = bt; s.lk.bgb = bb; s.lk.key = h > .3 ? [1.3, 1.2, 1.05] : h > 0 ? [1.4, .95, .7] : [.7, .78, 1.15]; s.lk.sky = h > 0 ? [.55, .58, .74] : [.3, .34, .55]; }
      else { s.lk.bgt = base.bgt; s.lk.bgb = base.bgb; s.lk.key = base.key; s.lk.sky = base.sky; }
      const straw = s.P.renn.straw; if (straw) { const tw = c.cue('twitch'); straw.rotation.x = tw >= 0 && tw < .7 ? .13 * sin(tw * 22) * (1 - tw / .7) : 0; }
    };
  },
  shots: `
1 cam open long | - | #church:.6
.@time wide push | renn:flat+inpockets | #tick
2 wide static | p:neutral+hold=sw | pop:80 QUESTIONS~white~360~120@eighty ; #pop@eighty ; pop:8 MINUTES~yellow~520~120@eight ; #pop@eight
.@One cu p push | p:smug+smile | #click
3 two p,renn | p:focus+talk | #tick
4 fs renn d.95 push | renn:bored+inpockets | #tick@hands
5 cu p crash | p:focus+nerv | pop:3~white~360~220^.55 ; #beep ; pop:2~yellow~360~220@Two ; #beep@Two
6 cu renn crash | renn:flat+inpockets | !twitch ; #ding ; #boom:.5
7 cu p | p:shock+hold | #scratch
.@clock ins sw d1.5 | - | #tick
8 cu renn push | renn:smug | -
9 ins res p10 d1.05 crash | - | !res ; #stamp ; pop:80 / 80~green~360~110
.@minus ins sw d1.4 push | p:scared+hold | !minus ; #slide ; pop:MINUS 2 SECONDS~red~360~110
10 cam face static | - | !nores ; #heart
.@running cam face push | - | !back ; #rewind ; #gong
.@backwards cam out push | - | #rewind ; #riser:.6
.@It's cam tclock static | - | #clock ; #rewind:.6
.@yesterday wide nofit | p:scared+headhold | !yest ; pop:YESTERDAY~yellow~360~120 ; #church:.7
.@since cam out | - | #rewind:.6
11 cu p crash | p:spiral+beg | #glitch:.5
12 cu renn push | renn:flat+inpockets | #tick
.@Tomorrow cu renn d.9 | renn:smug | !twitch ; #ding
13 two p,renn | p:tired+droop | #clock:.6
14 fs renn d1.05 push | renn:smug+inpockets | -
.@But wide push | p:worry+headhold | #whoosh:.5
`,
} };
