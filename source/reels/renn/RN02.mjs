// RN02: a grand bank on a city street at dusk. One handshake, the pillars come down and every window on the street falls out together.
import { PR, G, B, R, C, S, T, D as disc, poly, sign, texq, block, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const PX = [-2.55, -.95, .95, 2.55], PZ = -2.5, NK = 5, DH = .86;   // pillar places, and each pillar's stack of drums
const D = {};
D.RN02 = {
  mood: 'dusk', look: { key: [1.12, .76, .58], sky: [.40, .36, .62] }, title: 'NEVER SHAKE\nRENN\'S *HAND*', music: 'renn*.45',
  end: { mode: 'hire', who: 'renn,md', arm: ['inpockets', 'thumbs'] }, stk: { q: 'Why should we hire you?' },
  cast: { renn: [RENN, -.5, .55, 74, { to: 'md', arm: 'inpockets', x: 'flat' }], md: ['s2 h:slick/blond t:suit/navy/white/#6b4228 l:navy f:black g firm:J.P._MORGAN', .5, .55, -74, { to: 'renn' }] },
  set(s) {
    const stone = '#e4d8c0', dark = '#2b2230', r = rng('rn2');
    // road, pavement and kerb
    s.add(PR.floor(30, 30, '#6f6772').at(0, 0, 0), B(30, .02, 4.6, '#b3a59a', 0, 0, -.6, { cast: false }), ...N(9, i => B(.9, .022, .14, '#e8dcc0', -8 + i * 2, 0, 3.2, { cast: false })), B(30, .06, .16, '#d8ccb8', 0, 0, 1.75));
    // the bank
    const bank = G();
    bank.add(B(6.5, .18, 1.6, '#cfc3ac', 0, 0, PZ), B(6.1, .18, 1.2, '#d8ccb6', 0, .18, PZ - .1), B(6.2, 9.4, .6, '#c9b89c', 0, 0, PZ - 1.5), B(1.35, 2.5, .05, '#4a2f22', 0, .36, PZ - 1.18), B(1.6, .16, .12, '#d9a92f', 0, 2.86, PZ - 1.16), ...[-1, 1].map(q => B(.05, .5, .08, '#d9a92f', q * .14, 1.45, PZ - 1.13)));
    const drums = [];
    PX.forEach((x, i) => { bank.add(B(.82, .16, .82, stone, x, .36, PZ)); for (let k = 0; k < NK; k++) { const d = G(C(.29, .3, DH - .012, k % 2 ? '#e9ddc6' : stone, 0, -DH / 2, 0, 16), ...N(8, j => { const a = j * TAU / 8 + .2; return B(.035, DH - .05, .02, '#cdbfa4', 0, 0, 0).at(.292 * sin(a), -DH / 2 + .02, .292 * cos(a)).ry(a); })); const y = .52 + k * DH + DH / 2; d.position.set(x, y, PZ); bank.add(d); drums.push({ d, x, y, k, i, dx: (r() - .5) * 1.5 + (i - 1.5) * .14, dz: .25 + r() * 1.35 * (.35 + k / NK), ry: (r() - .5) * 2.4, late: (NK - k) * .035 + r() * .08 }); } });
    // cracks across the front of each pillar
    const cracks = PX.map((x, i) => { const g = G(); let cx = 0, cy = .9; for (let n = 0; n < 12; n++) { const nx = ((n % 2) * 2 - 1) * (.09 + .05 * r()), ny = cy + .26, dx = nx - cx, len = Math.hypot(dx, .26); g.add(B(.035, len, .02, '#2a1d20', 0, 0, 0).at(cx, cy, 0).rz(-Math.atan2(dx, .26))); cx = nx; cy = ny; } g.position.set(x, .1 * (i % 2), PZ + .315); bank.add(g); return g; });
    const ped = G(B(6.3, .42, .95, stone, 0, 0, 0), poly([[-3.25, 0], [3.25, 0], [0, 1.15]], .8, '#d8ccb4', 0, .42, 0), B(6.5, .12, 1.0, '#d9a92f', 0, .38, 0),
      G(B(3.3, .62, .08, '#ffffff', 0, -.31, -.01), texq(3.1, .5, (g, w, h) => block(g, 'J.P. MORGAN', w * .02, h * .08, w * .96, h * .84, { font: 'Serif', c: '#1f1a17' }), 0, 0, .04, 0, { cut: true, res: 420 })).at(0, .42, .55));
    ped.position.set(0, .52 + NK * DH, PZ); bank.add(ped); s.add(bank);
    // the windows: the bank's own upper floors and the houses down both sides of the street
    const panes = [];
    const wins = (g, cols, rows, x0, dx, y0, dy, z, w, h) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = x0 + i * dx, y = y0 + j * dy; g.add(B(w + .14, h + .14, .04, '#efe6d2', x, y - h / 2 - .07, z), B(w, h, .03, dark, x, y - h / 2, z + .02), B(w + .24, .08, .16, '#efe6d2', x, y - h / 2 - .12, z + .07)); const p = G(B(w - .03, h - .03, .025, (i * 5 + j * 3) % 4 ? '#ffd98a!' : '#9fc4e8!', 0, -h / 2, 0), B(.04, h - .03, .04, '#efe6d2', 0, -h / 2, 0), B(w, .04, .04, '#efe6d2', 0, -.02, 0)); p.position.set(x, y, z + .06); g.add(p); panes.push({ g, p, x, y, z: z + .06, w, h, a: r(), b: r() }); } };
    const front = G(); wins(front, 5, 2, -2.3, 1.15, 7.45, 1.2, PZ - 1.17, .62, .82); s.add(front);
    [-1, 1].forEach(q => { const h = G(B(3.2, 10.6, 1.2, q < 0 ? '#a5543c' : '#5f6f8a', 0, 0, -.6), B(3.45, .28, 1.45, '#efe6d2', 0, 10.6, -.6), B(3.3, .2, 1.3, '#efe6d2', 0, 2.05, -.6), B(1.9, 1.5, .06, '#ffcf7a!', 0, .2, .02), B(2.2, .24, .5, q < 0 ? '#2f7d4a' : '#8a2f3a', 0, 1.78, .2)); h.position.set(q * 4.75, 0, -2.0); h.rotation.y = -q * .38; wins(h, 3, 6, -1, 1, 2.95, 1.3, .02, .6, .86); s.add(h); });
    // a second row of roofs behind, and street lamps
    s.add(...N(9, i => B(2.4, 6 + (i * 7 % 5) * 1.3, 1, ['#4a3f66', '#564a70', '#3f3760'][i % 3], -10.4 + i * 2.6, 0, -8, { cast: false })), ...[-1, 1].map(q => G(C(.04, .07, 2.7, '#23252f'), S(.15, '#ffe6a8!', 0, 2.82, 0, 1), C(.02, .19, .13, '#23252f', 0, 2.94, 0, 8)).at(q * 2.25, 0, 1.4)));
    // broken glass, one little heap under each window
    const shards = panes.map((o, i) => { const g = G(...N(3, k => B(.14 - k * .03, .012, .08 + k * .02, k ? '#cfe6ff' : '#ffffff', (k - 1) * .16, .004 * k, (k % 2) * .11).ry(k * 2.1 + i))); g.visible = false; o.g.add(g); g.position.set(o.x + (o.a - .5) * .4, .03, o.z + .45 + o.b * .5); return g; });
    // the shockwave, on the air and along the pavement
    const ring = G(T(1, .025, '#fff6d8!', 0, 0, 0, 40)), flat = G(T(1, .03, '#fff6d8!', 0, 0, 0, 40).rx(PI / 2)); ring.position.set(0, 1.08, .65); flat.position.set(0, .06, .55); s.add(ring, flat);
    const puffs = N(4, i => { const d = PR.puff(16, 1.1, '#d9c9b4', { up: 1.1, sc: .34, sp: .45, op: .7, seed: 'bk' + i }); d.position.set(PX[i], .3, PZ + .9); s.add(d); return d; });
    // the offer, and the barriers that keep him out
    const mail = s.prop('mail', G(B(.82, .6, .02, '#2f5bff', 0, -.3, -.015), sign('YOU GOT\nTHE JOB\nwork from home', .76, .54, { bg: '#fffdf7', font: 'InterX', d: .01 }, 0, 0, .012)));
    const bar = [-1, 0, 1].map(q => { const g = G(...[-.5, .5].map(x => B(.07, .8, .3, '#e8e4da', x, 0, 0)), B(1.28, .2, .08, '#ffd23f', 0, .58, 0), ...N(5, i => B(.13, .2, .09, '#1b1626', -.48 + i * .24, .58, 0).rz(0)), q === 0 ? [B(.07, 2.4, .07, '#e8e4da', .02, .6, 0), sign('NO RENN', 1.7, .55, { bg: '#d3202f', c: '#ffffff', font: 'InterX', b: .08 }, .02, 3.05, .05)] : null); s.add(g); return g; });
    s.mark('cov', .2, .62, -84, -.27); s.mark('r2', -.55, .65, 6);
    const t0 = s.wt(1, 'town'), t1 = s.wt(1, 'hand');
    s.cams.bankup = t => { const k = eio((t - t0) / (t1 - t0 + .4)); return { eye: [lerp(.3, 0, k), lerp(1.35, 2.3, k), lerp(4.6, 15.5, k)], look: [lerp(-.3, 0, k), lerp(1.4, 3.35, k), lerp(.5, -2.4, k)], fov: lerp(34, 43, k) }; };
    s.cams.pair = { eye: [0, 1.6, 6.4], look: [0, 1.28, .3], fov: 34 };
    s.cams.shk = { eye: [.1, 1.3, 3.5], look: [0, 1.02, .55], fov: 27 };
    s.cams.pil = { eye: [.6, 1.9, 13.2], look: [0, 2.75, -2.2], fov: 43 };
    s.cams.street = { eye: [0, 4.2, 21], look: [0, 4.55, -2.5], fov: 43 };
    s.cams.pock = { eye: [.15, 1.35, 4.8], look: [-.15, .98, .6], fov: 30 };
    s.cams.ruin = { eye: [-.7, 2.6, 13.6], look: [0, 1.9, -1], fov: 41 };
    const tShake = s.wt(5, 'handshake'), tHeld = s.wt(5);
    return (t, c) => {
      // the shake itself: both bob a little
      const pump = c.cue('pump'); const hop = pump >= 0 && pump < .9 ? .025 * sin(pump * 22) * (1 - pump / .9) : 0; s.P.renn.body.position.y = 0; s.P.md.body.position.y = hop;
      const w = c.cue('wave'); [ring, flat].forEach((g, i) => { g.visible = w >= 0 && w < .8; const k = eo(w / .8) * (i ? 6.5 : 2.6) + .15; g.scale.set(k, i ? 1 : k, i ? k : 1); });
      const cr = c.cue('crack'); cracks.forEach((g, i) => { g.visible = cr >= i * .09 && !c.on('fall'); g.scale.set(1, cl((cr - i * .09) / .25) + .001, 1); });
      const f = c.cue('fall'); drums.forEach(o => { const q = f - o.late - (o.i % 2) * .08; const { d } = o; if (q <= 0) { d.position.set(o.x, o.y, PZ); d.rotation.set(0, 0, 0); return; } const rest = .36 + .28, T_ = Math.sqrt(Math.max(.05, o.y - rest) / 4.6), k = cl(q / T_); d.position.set(o.x + o.dx * k, lerp(o.y, o.k ? rest + (o.k % 2) * .1 : o.y - .1, o.k ? k * k : k), PZ + (o.k ? o.dz * k : .1 * k)); d.rotation.set(o.k ? PI / 2 * eio(k) : .04 * k, o.ry * k, o.k ? o.dx * .4 * k : .06 * k * (o.i % 2 ? 1 : -1)); });
      const pk = f < 0 ? 0 : cl((f - .18) / .75); ped.position.y = lerp(.52 + NK * DH, 1.5, pk * pk); ped.rotation.z = .12 * eio(pk); ped.rotation.x = .09 * pk;
      puffs.forEach(d => { d.visible = f >= .45; d.run(f < .45 ? -1 : f - .45, 1); });
      const g_ = c.cue('glass'); panes.forEach((o, i) => { const { p } = o; if (g_ < 0) { p.visible = true; p.position.set(o.x, o.y, o.z); p.rotation.set(0, 0, 0); shards[i].visible = false; return; } const y = o.y - 4.9 * g_ * g_; const down = y < .1; p.visible = !down; p.position.set(o.x, y, o.z + Math.min(.6, g_ * .9)); p.rotation.set(Math.min(1.2, g_ * (.7 + o.a)), 0, (o.b - .5) * g_ * 1.4); shards[i].visible = down; });
      const m = c.cue('mail'); mail.visible = m >= 0 && !c.on('nomail'); const mk = eo(m / .5); mail.position.set(lerp(2.2, -.03, mk), lerp(2.9, 1.52, mk) + .015 * sin(t * 3), lerp(.4, 1.25, mk)); mail.rotation.z = lerp(.7, -.04, mk);
      const b = c.cue('shut'); bar.forEach((g, i) => { const k = eo((b - i * .16) / .4); g.visible = b >= i * .16; g.position.set((i - 1) * 1.45, lerp(2.4, 0, k), -.62); });
      const p = s.P.renn; p.straw.rotation.x = c.cue('twitch') >= 0 && c.cue('twitch') < .7 ? -.14 * sin(c.cue('twitch') * 17) * (1 - c.cue('twitch') / .7) : 0;
    };
  },
  shots: `
1 cam bankup static | renn:flat, md:smile | #wind:.6
2 mcu md push | md:smug+talk1 | #tick
.@firm cam pair | md:happy+offer | #tick
3 cu md crash | md:smile+give | #tick
4 cam pair | renn:pocket1@out, md:sus+give | #swish@out
.@one cam shk push | renn:pocketgive | #clack
5 cam shk | renn:pocketgive, md:smile+give | !pump@handshake ; #click@handshake
.@firm cam pair shake | md:shock+give | !wave ; #boom ; #zap:.5
.@bank's cam pil static | renn:inpockets, md:shock+rest | !crack@pillars ; #crack@pillars ; !fall@were ; #crash@were ; #rumble@were
.@not#1+0.7 cam pil | md:scared+headhold | #thud
6 cu md | md:shock+rub, renn:inpockets | #tick
7 cam street static | renn:turn>6, md:scared+gasp2 | !glass@fell ; #crack@fell ; #crash@same ; #glitch:.6@same
8 cu md crash | md:scared+point>renn, renn:at>r2 | #squeak
9 cu renn push | renn:smug | !twitch@firmer ; #ding
10 cam pock crash | md:dash>cov~.3+scared+reach2+kneel | #whoosh
.@Keep#2 cu md push | md:nerv+reach2 | #heart
11 cam pair | md:tired+rest+stand, md:at>.75/.55/-30/0 | !mail@email ; #msg@email
.@They cam ruin static | md:sus+hips, renn:flat | !nomail ; !shut@back ; #thud@back ; #thud@building
12 cu renn | renn:flat | #tick
13 mcu md | md:tired+droop | #wah:.6
`,
};
export default D;
