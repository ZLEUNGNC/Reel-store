// RN07 NEVER FLIP A COIN WITH RENN. A throne hall in a mountain castle. The coin stands on its edge, then leaves down the mountain road.
import { PR, G, B, R, C, S, T, D, poly, texq, block, rod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, THREE, vis } from '../../core/base2.mjs';
import { PAL } from '../../core/pal.mjs';
import { RENN } from './_renn.mjs';

const INK = '#1b1626', GOLD = '#e0b23a', RED = '#9e2433', ST = '#7f8799', ST2 = '#6d7587', SNOW = '#eef4ff';
const X = 40, TAN = .42, hill = z => TAN * (2 - z);   // the mountain outside: its height at each depth
const banner = (w, h, x, y, z) => { const [a, b] = PAL['TWO SIGMA']; return G(B(w + .24, .09, .09, GOLD, 0, h / 2, 0), texq(w, h, (g, W, H) => { g.fillStyle = a; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(W / 2, H * .86); g.lineTo(0, H); g.closePath(); g.fill(); g.strokeStyle = '#ffd86a'; g.lineWidth = W * .04; g.stroke(); block(g, 'TWO SIGMA', W * .07, H * .2, W * .86, H * .5, { font: 'Serif', c: b }); }, 0, 0, .05, 0, { cut: true, res: 440 })).at(x, y, z); };
const coinBig = (r) => G(PR.coin(r, 'H', 'T'));
// the thick rim that makes it readable as standing on its edge
const rim = r => G(C(r * .99, r * .99, r * .42, '#b88a22', 0, 0, 0, 30).rx(PI / 2).at(0, 0, -r * .21), ...N(36, i => { const a = i / 36 * TAU; return B(r * .05, r * .06, r * .43, '#ffe58a', 0, 0, 0).at(cos(a) * r * .985, sin(a) * r * .985 - r * .03, 0).rz(a); }));
const pine = (x, y, z, h) => G(C(.06, .08, h * .25, '#5b4030'), ...N(3, i => G(C(0, h * (.3 - i * .06), h * .36, '#2f6b4a', 0, h * (.18 + i * .23), 0, 7), C(0, h * (.15 - i * .03), h * .16, SNOW, 0, h * (.39 + i * .23), 0, 7)))).at(x, y, z);
// the road down, from the castle gate to the bottom of the picture
const ROAD = [[0, -10.6], [2.3, -8.6], [-2.1, -6.3], [2.1, -3.8], [-1.6, -1.4], [1.3, .9], [-.5, 3.2], [.2, 6]].map(([x, z]) => new THREE.Vector3(X + x, hill(z) + .07, z));
const LEN = ROAD.slice(1).map((p, i) => p.distanceTo(ROAD[i])), TOT = LEN.reduce((a, b) => a + b, 0);
const along = d => { d = cl(d, 0, TOT - .001); let i = 0; while (d > LEN[i]) { d -= LEN[i]; i++; } const a = ROAD[i], b = ROAD[i + 1]; return { p: a.clone().lerp(b, d / LEN[i]), dx: b.x - a.x, dz: b.z - a.z }; };

export default { RN07: {
  mood: 'snow', title: 'NEVER FLIP A COIN\nWITH *RENN*', music: 'renn*.45', look: { key: [1.25, 1.14, 1.0] },
  end: { mode: 'puzzle', who: 'renn,king', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { q: 'A fair coin. What is the chance of heads?', a: ['A half', 'A third', 'Ask the king'], ok: 0 },
  cast: {
    renn: [RENN, .82, .85, -38, { arm: 'inpockets', x: 'flat', to: 'king' }],
    king: ['s2 h:bald t:robe/wine/cream l:char f:black bigbeard:white hat:crown/gold/#b5283a firm:TWO_SIGMA', -.82, .9, 42, { to: 'renn' }],
  },
  set(s) {
    // ---- the throne hall
    s.add(PR.floor(9, 9, '#8b8f9e'));
    for (let i = -7; i <= 7; i++) for (let j = -6; j <= 8; j++) if ((i + j) % 2 === 0) s.add(B(.56, .006, .56, '#7d8192', i * .56, 0, j * .56, { cast: false }));
    s.add(B(1.3, .014, 7.6, RED, 0, 0, .3, { cast: false }), ...[-.6, .6].map(x => B(.06, .018, 7.6, GOLD, x, 0, .3, { cast: false })));
    const stoneW = (w, h, x, y, z) => { const g = G(B(w, h, .4, ST, 0, 0, 0, { cast: false })); const r = rng('rn07' + x + y); for (let j = 0; j < h / .42 - 1; j++) for (let i = 0; i < w / .8 - 1; i++) if (r() < .5) g.add(B(.7, .34, .03, r() < .5 ? ST2 : '#8b93a5', -w / 2 + .45 + i * .8 + (j % 2) * .35, .04 + j * .42, .2, { cast: false })); g.at(x, y, z); g.isWall = true; return g; };
    s.add(stoneW(3.1, 6.4, -2.65, 0, -3.5), stoneW(3.1, 6.4, 2.65, 0, -3.5), stoneW(2.2, 3.2, 0, 3.2, -3.5));
    s.add(PR.wall(9, 6.4, ST2, -4.2, .5, PI / 2), PR.wall(9, 6.4, ST2, 4.2, .5, -PI / 2));
    // the gate: a stone arch, two open doors, the mountains beyond
    s.add(T(1.1, .17, '#a9b0c0', 0, 2.25, -3.3, 18, {}, PI), ...[-1.12, 1.12].map(x => B(.34, 2.25, .44, '#a9b0c0', x, 0, -3.35)), ...[-1, 1].map(q => G(B(.1, 2.4, 1.0, '#6b4128', 0, 0, -.5), ...[.4, 1.2, 2.0].map(y => B(.13, .1, 1.0, '#33343c', 0, y, -.5))).at(q * 1.2, 0, -3.65).ry(q * -.45)));
    s.add(PR.floor(16, 14, SNOW).at(0, -.02, -11.6), ...[[-3, -13, 4, 5.5], [2, -15, 5, 7.5], [6, -13, 3.5, 4.5], [-7, -16, 5, 6]].map(([x, z, r, h]) => PR.mount(x, z, { r, h, c: '#6f7f9f' })));
    s.add(G(B(.95, .02, 7, '#b9c4da')).at(0, .005, -7.2), pine(-2.2, 0, -6.5, 1.8), pine(2.4, 0, -7.5, 2.2), pine(-1.6, 0, -9, 1.4));
    // throne, pillars, fire and banners
    s.add(G(B(1.5, .2, 1.3, '#a9b0c0'), B(.8, .42, .7, RED, 0, .2, .05), B(.9, 1.7, .2, GOLD, 0, .2, -.38), B(.66, 1.3, .05, RED, 0, .7, -.26), ...[-.46, .46].map(x => G(B(.16, .68, .7, GOLD, x, .2, .05), S(.1, GOLD, x, .96, .38, 1))), ...[-.38, 0, .38].map((x, i) => S(.09, GOLD, x, 1.98 + (i === 1 ? .12 : 0), -.38, 1))).at(-2.35, 0, -2.1).ry(.42));
    s.add(...[[-2.95, -.4], [2.75, -.4], [2.75, -2.6], [-3.2, 1.9]].map(([x, z]) => G(C(.34, .36, .24, '#a9b0c0', 0, 0, 0, 12), C(.23, .26, 4.6, '#99a1b3', 0, .24, 0, 12), C(.36, .28, .26, '#a9b0c0', 0, 4.84, 0, 12)).at(x, 0, z)));
    const bans = [banner(1.1, 1.9, -2.0, 2.95, -3.2), banner(1.1, 1.9, 2.0, 2.95, -3.2)]; s.add(bans); bans.forEach(b => { b.keep = 1; });
    const fl = [-1.5, 1.5].map(x => { const f = PR.flame(.3); f.at(x, 1.85, -3.12); s.add(f, C(.05, .03, .4, '#33343c', x, 1.45, -3.14), C(.1, .06, .1, '#33343c', x, 1.8, -3.12)); return f; });
    const chand = G(rod([0, 0, 0], [0, -1.2, 0], .02, '#33343c'), T(.72, .045, GOLD, 0, -1.35, 0, 24).rx(PI / 2), ...N(7, i => { const a = i / 7 * TAU; return G(C(.03, .03, .2, '#f4ead2', 0, 0, 0, 8), S(.045, '#ffd86a!', 0, .26, 0, 1)).at(cos(a) * .72, -1.34, sin(a) * .72); })).at(0, 5.3, -.8); s.add(chand); chand.keep = 1;
    const guards = [[-1.95, -.5, 62], [1.95, -.5, -62], [-2.05, -1.6, 55], [1.9, -1.8, -50]].map(([x, z, yaw], i) => { const g = s.extra(['s3', 's6', 's2', 's5'][i] + ' h:buzz/black t:puffer/slate l:char f:black hat:bucket/grey', x, z, yaw, {}); s.add(G(rod([0, 0, 0], [0, 1.75, 0], .022, '#6b4128'), C(0, .07, .22, '#dfe3ea', 0, 1.74, 0, 4)).at(x + (x < 0 ? .36 : -.36), 0, z + .18)); return g; });
    // ---- the coin
    const inHand = s.prop('hc', coinBig(.13), [0, .1, .06, 0, 0, 0, 1]);
    const CR = .24, coin = s.prop('coin', G(coinBig(CR))); coin.keep = 1; const disc = coin.children[0]; const face_ = disc.children[0]; face_.children.forEach((m, i) => { if (i > 1) m.position.z += (i === 2 ? 1 : -1) * CR * .11; }); face_.add(rim(CR));
    const ring = T(1, .035, '#ffe680!', 0, .04, 1.05, 40).rx(PI / 2); ring.keep = 1; s.add(ring);
    const cracks = []; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .15; let p = [cos(a) * .14, .022, 1.05 + sin(a) * .14]; for (let k = 0; k < 4; k++) { const q = [cos(a + (k % 2 ? .14 : -.14)) * (.4 + k * .4), .022, 1.05 + sin(a + (k % 2 ? .14 : -.14)) * (.4 + k * .4)]; const m = rod(p, q, .032 - k * .006, INK); m.keep = 1; s.add(m); cracks.push([m, k]); p = q; } }
    const bits = N(22, i => { const m = B(.06 + (i % 3) * .03, .05, .07, i % 2 ? '#6d7587' : '#a9b0c0', 0, 0, 0); m.keep = 1; s.add(m); return m; });
    // ---- outside: the mountain
    const th = Math.atan(TAN);
    s.add(G(B(34, .5, 28, SNOW, 0, -.5, 0, { cast: false })).at(X, hill(-4), -4).rx(th));
    ROAD.slice(1).forEach((b, i) => { const a = ROAD[i], x = b.clone().sub(a), L = x.length(); x.normalize(); const up = new THREE.Vector3(0, 1, TAN).normalize(), zz = x.clone().cross(up).normalize(), y = zz.clone().cross(x); const g = G(B(L + .25, .05, .75, '#a7b3cc', 0, -.05, 0, { cast: false }), ...[-.39, .39].map(q => B(L, .1, .07, '#7d879f', 0, -.05, q))); g.position.copy(a).lerp(b, .5); g.position.y -= .01 + i * .002; g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, zz)); s.add(g); });
    const r = rng('pines'); for (let i = 0; i < 34; i++) { const z = -9.5 + r() * 14, x = (r() - .5) * 11; if (ROAD.slice(1).some((b, k) => { const a = ROAD[k]; const u = cl(((X + x - a.x) * (b.x - a.x) + (z - a.z) * (b.z - a.z)) / ((b.x - a.x) ** 2 + (b.z - a.z) ** 2)); return Math.hypot(X + x - lerp(a.x, b.x, u), z - lerp(a.z, b.z, u)) < .9; })) continue; s.add(pine(X + x, hill(z) - .06, z, .8 + r() * .8)); }
    s.add(...[[-8, -19, 6, 12], [1, -23, 8, 16], [9, -19, 6, 11]].map(([x, z, rr_, h]) => PR.mount(X + x, z, { r: rr_, h, c: '#62739a', y: 1 })), PR.cloud(X - 4.5, 9.6, -13, 1.4), PR.cloud(X + 4.8, 8.4, -12, 1.1));
    const cy = hill(-10.6), tower_ = (x) => G(C(.62, .7, 2.6, '#9aa2b6', 0, 0, 0, 12), C(0, .82, 1.3, '#8a3b3f', 0, 2.6, 0, 12), B(.16, .4, .05, INK, 0, 1.6, .66), rod([0, 3.8, 0], [0, 4.4, 0], .025, '#33343c'), poly([[0, 0], [.55, -.14], [0, -.3]], .02, '#00a3b4', 0, 4.4, 0)).at(x, 0, 0);
    s.add(G(B(5.6, 1.4, 2.2, '#6f7f9f', 0, -1.45, -.4), B(3.6, 1.9, .8, '#8b93a7', 0, 0, -.5), ...N(8, i => B(.26, .24, .82, '#8b93a7', -1.62 + i * .46, 1.9, -.5)), B(.95, 1.05, .08, INK, 0, 0, -.06), T(.47, .1, '#c3c9d6', 0, 1.02, -.02, 14, {}, PI), tower_(-2.0), tower_(2.0), B(1.4, 2.6, 1.1, '#9aa2b6', 0, 0, -1.3), C(0, 1.05, 1.5, '#8a3b3f', 0, 2.6, -1.3, 4).ry(PI / 4), banner(.8, .62, 0, 1.6, -.03)).at(X, cy, -10.7));
    // a signpost by the road
    const post = G(B(.09, 1.0, .09, '#6b4128'), B(1.3, .42, .07, '#8a5a34', .12, .9, 0), texq(1.22, .36, (g, W, H) => block(g, 'FAIR BET →', W * .04, H * .1, W * .92, H * .8, { font: 'InterX', c: '#fff6e0' }), .12, 1.11, .05, 0, { cut: true, res: 500 })); s.add(post); post.keep = 1;

    s.cams.wide = { eye: [.2, 2.55, 7.6], look: [0, 1.55, -.4], fov: 41 };
    s.cams.land = { eye: [.1, 1.2, 3.9], look: [0, .02, .9], fov: 34 };
    s.cams.boom = { eye: [.3, 3.7, 7.0], look: [0, 1.0, -.6], fov: 43 };
    s.cams.exit = { eye: [3.4, 2.0, 3.6], look: [-.1, .35, -.8], fov: 48 };
    s.cams.peak = { eye: [X + .2, 8.3, 14], look: [X, 2.7, -3.6], fov: 43 };
    // how far down the road the coin is
    const dist = t => { const t0 = s.wt(8, 'down'); return t < t0 ? 0 : Math.min(TOT - 1.2, (t - t0) * 1.75 + .5); };
    s.cams.chase = t => { const a = along(dist(t)).p; return { eye: [a.x + .5, a.y + 2.0, a.z + 5.4], look: [a.x * .7 + X * .3, a.y + .55, a.z - .7], fov: 40 }; };
    // the signpost stands where the coin is as the last words are said
    const bend = along(dist(s.wt(12, 'before') + .6)).p; post.position.set(bend.x - 1.15, bend.y - .15, bend.z - .1);
    s.cams.sign = { eye: [bend.x - .2, bend.y + 2.2, bend.z + 5.6], look: [bend.x - .55, bend.y + .6, bend.z], fov: 38 };

    const tFlip = s.wt(7) - .05, tLand = s.wt(7, 'edge'), tRoll = s.wt(8), tOut = s.wt(8, 'down');
    return (t, c) => {
      fl.forEach((f, i) => { f.scale.set(1 + .08 * sin(t * 13 + i), 1 + .16 * sin(t * 17 + i * 3), 1); });
      inHand.visible = t < tFlip;
      const bm = c.cue('boom');
      // the coin: up, spinning, down on its edge; dead still; then off
      coin.visible = t >= tFlip; disc.rotation.set(0, 0, 0); coin.rotation.set(0, 0, 0);
      if (t < tLand) { const k = cl((t - tFlip) / (tLand - tFlip)); coin.position.set(lerp(-.45, 0, k), lerp(1.0, CR, k) + 2.0 * sin(PI * k) * (1 - k * .25), 1.05); disc.rotation.x = (1 - k) * PI * 9; coin.rotation.y = 1.02 * eio(k * 2 - 1); }
      else if (t < tRoll) { coin.position.set(0, CR, 1.05); coin.rotation.y = 1.02; }
      else if (t < tOut) { const k = cl((t - tRoll) / (tOut - tRoll)); const z = lerp(1.05, -5.4, k * k * .5 + k * .5), x = .35 * sin(k * PI); coin.position.set(x, CR, z); coin.rotation.y = lerp(1.02, PI / 2, eio(k * 3)); face_.rotation.z = -(1.05 - z) / CR; }
      else { const d = dist(t), a = along(d); coin.position.set(a.p.x, a.p.y + .42 + .06 * abs(sin(d * 5)), a.p.z); coin.rotation.y = Math.atan2(-a.dz, a.dx) * .35; face_.rotation.z = -d / .42; }
      coin.scale.setScalar(t >= tOut ? 1.75 : 1); if (t < tRoll) face_.rotation.z = 0;
      ring.visible = bm >= 0 && bm < .9; ring.scale.setScalar(.2 + eo(bm / .9) * 3.4);
      cracks.forEach(([m, k]) => { m.visible = bm >= k * .07; });
      bits.forEach((m, i) => { const a = i * 2.4, up = 1.6 + (i % 5) * .55, v = .5 + (i % 4) * .35, q = Math.min(Math.max(bm, 0), 2 * up / 9); m.visible = bm >= 0; m.position.set(cos(a) * (.4 + v * q), Math.max(.03, up * q - 4.5 * q * q), 1.05 + sin(a) * (.4 + v * q)); m.rotation.set(q * 9 + i, i, q * 6); });
      bans.forEach((b, i) => { const q = bm - .15 - i * .18; const d = q > 0 ? Math.min(2.05, 4 * q * q) : 0; b.position.y = 2.95 - d; b.rotation.z = (i ? -1 : 1) * .34 * cl(d / 2.05); });
      chand.rotation.z = bm >= 0 ? .2 * sin(bm * 4) * Math.exp(-bm * .5) : 0;
      // outside, the king runs after it
      const K_ = s.P.king, outdoor = t >= tOut;
      if (outdoor) { const d = Math.max(0, dist(t) - 2.3), a = along(d); K_.root.position.set(a.p.x, a.p.y - .04, a.p.z); K_.root.rotation.y = Math.atan2(a.dx, a.dz) * .55; }
      const straw = s.P.renn.straw; if (straw) { const tw = c.cue('twitch'); straw.rotation.x = tw >= 0 && tw < .7 ? .13 * sin(tw * 22) * (1 - tw / .7) : 0; }
    };
  },
  shots: `
1 wide push | renn:flat+inpockets, king:smug+hold=hc+offer | #gong:.5
2 cu king crash | king:proud+hold=hc+offer | #fanfare:.6
3 two king,renn | king:happy+hold=hc+offer | pop:HEADS: KING WINS~yellow~330~100@Heads ; #pop@Heads ; pop:TAILS: RENN LOSES~red~450~100@Tails ; #pop@Tails
4 cu renn push | renn:sus+inpockets | #tick
.@Of ins hc d1.2 crash | king:evil+hold=hc+offer | #click
5 cu renn crash | renn:smug+inpockets | !twitch ; #ding
6 cu king | king:shock+hold=hc+offer | #scratch
7 cam wide static | king:wow+present+look>up, renn:flat+inpockets+look>up | !flip ; #swish ; #roll:.5
.@edge cam land push | king:shock+look>coin, renn:smug+look>coin | #ding ; #heart
.@stayed cam land static | - | #heart
.@there cam boom static | king:shock+headhold, renn:flat+inpockets, *:look>coin | !boom ; #boom ; #crack ; #gong ; crowd:gasp
8 cam exit long | king:at>-1.1/0.2+scared+run+look>coin, renn:flat+inpockets | !roll ; #swoop ; #clack:.6
.@down cam peak long | king:scared+run | #wind ; #slide ; #coin:.6
.@mountain cam chase long | king:scared+run+flail | #clack ; #coin:.5
9 cu king | king:sweat+run | #wind:.6
10 cu renn push | renn:at>.15/-2.3/8+smug+inpockets+look>cam | !twitch ; #ding
11 cam peak push | king:scared+run+flail | #clack:.6 ; #gull:.3
12 cam chase long | - | #coin:.5
.@before cam sign long | king:cry+run+flail | pop:SPOT THE BAD BET~yellow~330~100 ; #clack:.6
`,
} };
