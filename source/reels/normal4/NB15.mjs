// NB15: "my daughter's at Jane Street". Christmas dinner; the rumour goes to the darts team, then the vicar; she is in the armchair on her twelfth 1v1.
import { PR, G, B, R, C, S, T, D as Disc, sign, texq, block, rod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const PX = -16, CX = 16, SX = 32;   // the pub, the church, her phone
const SO = { names: ['You', 'Flatmate'], s: [38, 35], lab: '1v1 number 12 tonight', d: 2.6 };

const D = {};
D.NB15 = {
  mood: 'warm', look: { key: [1.36, 1.12, .84], sky: [.56, .50, .56] },
  title: '"MY DAUGHTER\'S AT\n*JANE STREET*"', music: 'waltz*.8',
  end: { mode: '1v1', who: 'd,dd', arm: ['cheer', 'shrug'], x: ['proud', 'worry'] }, stk: { names: ['You', 'Flatmate'], s: [38, 35] },
  cast: {
    d: ['s2 h:side/grey t:sweater/forest l:brown f:red mo:grey hat:crown/gold firm:Jane_Street', 0, -.72, 0, { to: 'p1' }],
    p1: ['s3 h:crop/brown t:shirt/red l:navy beard:brown w:1.2 hat:crown/green', 1.08, -.72, -18, { base: 'sit', seat: .5, to: 'd' }],
    dd: ['s2 h:long/brown t:hoodie/purple l:slate lash hat:crown/red', 4.6, -.35, -18, { base: 'sit', seat: .46, to: 'd', arm: 'phone', talk: 'shrug' }],
    p2: ['s4 h:buzz/ginger t:tee/royal l:char w:1.25 beard:ginger', PX, -.1, 0, { to: 'cam' }],
    v: ['s1 h:side/white t:robe/black/white l:black g wr', CX, -.2, 0, { to: 'cam' }],
  },
  set(s) {
    const A = {};
    // ---- the dining room
    s.add(PR.floor(10, 8, '#8a5a3c').at(1, 0, 0), ...N(20, i => B(.015, .004, 8, '#6f4630', -4 + i * .52, 0, 0, { cast: false })));
    s.add(PR.wall(11, 5, '#8e2f3a', 1.2, -2.3), B(11, .09, .05, '#e9ddc4', 1.2, 1.0, -2.22), B(11, .95, .02, '#efe4cf', 1.2, 0, -2.23));
    // fireplace with stockings, the banner over it
    s.add(G(B(1.7, 1.25, .35, '#e9ddc4'), B(1.9, .1, .45, '#c8a57a', 0, 1.25, 0), B(1.05, .8, .04, '#1b1210', 0, 0, .17), ...[-.25, 0, .25].map((x, i) => PR.flame(.34 + (i === 1) * .14).at(x, .08, .22))).at(-1.55, 0, -2.05));
    [-2.15, -1.55, -.95].forEach((x, i) => s.add(G(R(.14, .3, .06, ['#2f7d3e', '#f4f1ec', '#2f5bff'][i], 0, .08, 0, .04), R(.22, .13, .06, ['#2f7d3e', '#f4f1ec', '#2f5bff'][i], .05, 0, 0, .05), B(.17, .07, .07, '#ffd23f', 0, .34, 0)).at(x, .83, -1.82)));
    s.add(sign('JANE STREET', 1.9, .42, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .03 }, .05, 2.52, -2.2), ...[-.95, 1.05].map(x => S(.07, '#ffd23f!', x, 2.52, -2.17, 1)));
    s.add(PR.win(1.95, 1.75, -2.2, 0, { w: 1.1, h: 1.1, night: 1 }), ...N(22, i => S(.016, '#ffffff!', 1.45 + (i * 37 % 100) / 100, 1.25 + (i * 53 % 100) / 100, -2.14, 0)));
    s.add(...N(26, i => { const x = -3.6 + i * .34, y = 3.15 - .16 * abs(sin(i * .62)); return G(S(.045, ['#ffd23f!', '#ff5a5a!', '#4be08a!', '#6fb0ff!'][i % 4], 0, 0, 0, 0), rod([0, .03, 0], [.34, .03, 0], .006, '#1f4a34')).at(x, y, -2.2); }));
    s.add(PR.xmas(3.3, -1.55, { h: 2.4, seed: 4 }), PR.gift(2.9, 0, -.95, { w: .36, h: .3, d: .36 }), PR.gift(3.45, 0, -.85, { w: .3, h: .22, d: .3, c: '#2f5bff' }), PR.gift(5.3, 0, -.9, { c: '#2f7d3e' }));
    // ---- the table: cloth, turkey, candles, crackers, glasses
    s.add(R(3.3, .06, .9, '#f4f1ec', 0, .68, 0, .02), B(3.34, .2, .02, '#b5283a', 0, .5, .45), ...[-1, 1].flatMap(a => [-1, 1].map(b => B(.08, .68, .08, '#5a3420', a * 1.5, 0, b * .32))));
    s.add(G(PR.plate(.3, '#d9a92f'), S(.2, '#b5652a', 0, .14, 0, 1).sc(1.3, .8, .95), ...[-1, 1].map(q => G(C(.03, .06, .2, '#a5562a'), S(.035, '#f4ead2', 0, .22, 0, 1)).at(q * .2, .1, .06).rz(-q * .9))).at(-.45, .74, .05));
    const cracker = (c, x, z, ry) => G(C(.055, .055, .2, c, 0, -.1, 0, 10).rz(PI / 2).at(.1, .055, 0), ...[-1, 1].map(q => C(.02, .06, .08, c, 0, -.04, 0, 8).rz(q * PI / 2).at(q * .14, .055, 0)), C(.058, .058, .04, '#ffd23f', 0, -.02, 0, 10).rz(PI / 2).at(.02, .055, 0)).at(x, .74, z).ry(ry);
    s.add(cracker('#2f7d3e', .35, .25, .5), cracker('#b5283a', -1.1, .2, -.3), cracker('#2f5bff', 1.25, .15, .2), cracker('#6a3fa0', -.1, .3, -.15));
    for (const x of [-.95, .6]) s.add(PR.plate(.16).at(x, .74, -.2), C(.045, .03, .14, '#cfe8f4@.55', x + .26, .74, -.12, 10), C(.035, .025, .08, '#8e1f2b', x + .26, .75, -.12, 10));
    for (const x of [-1.45, .95, 1.5]) s.add(C(.03, .035, .3, '#f4ead2', x, .74, -.18, 8), PR.flame(.09).at(x, 1.04, -.18));
    // relatives
    s.extra('s2 h:curly/white t:sweater/red l:brown g lash hat:crown/royal', -1.12, -.74, 18, { y: -.14, act: 'sway' });
    s.extra('s5 h:mop/black t:sweater/mint l:navy hat:crown/pink', -1.98, -.02, 90, { sc: .8, act: 'idle' });
    s.add(...[[-1.12, -.95], [1.08, -.95], [0, -1.15]].map(([x, z]) => PR.chair(x, z)), PR.armchair(4.6, -.55, { c: '#2f6b5a', ry: -.3 }));
    s.prop('ph', PR.phone((g, w, h) => { g.fillStyle = '#2f5bff'; g.fillRect(0, 0, w, h); block(g, '1v1', 0, h * .3, w, h * .3, { font: 'InterX', c: '#fff' }); }, 0, 0, 0, { h: .2, dyn: 0 }), [0, -.06, .05, -.5, PI, 0]);
    // ---- the pub: panelled wall, dartboard, bar, last orders
    s.add(PR.floor(7, 6, '#4a2f24').at(PX, 0, 0), PR.wall(7, 5, '#24402f', PX, -1.6), B(7, 1.1, .06, '#5a3420', PX, 0, -1.52), B(7, .1, .1, '#a5744a', PX, 1.1, -1.5));
    s.add(G(...[[.46, '#1b1626'], [.39, '#efe4cf'], [.33, '#b5283a'], [.28, '#1b1626'], [.19, '#2f7d3e'], [.15, '#efe4cf'], [.06, '#2f7d3e'], [.03, '#e0383e']].map(([r, c], i) => Disc(r, c, 0, 0, i * .006, 30)), rod([.05, .04, .3], [.02, .01, .06], .012, '#ffd23f'), rod([-.14, -.09, .3], [-.12, -.08, .06], .012, '#ffd23f')).at(PX - .85, 1.75, -1.48));
    s.add(sign('LAST ORDERS', 1.5, .34, { bg: '#1b1626', c: '#ffd23f', font: 'InterX' }, PX - .2, 3.05, -1.52), PR.clock(PX + 1.1, 2.5, -1.52, { r: .24, h: 10, m: 55 }), PR.pend(PX - .9, 3.3, -.6, { len: .7 }));
    s.add(G(R(1.3, 1.0, .5, '#5a3420', 0, 0, 0, .03), B(1.4, .06, .6, '#c8a57a', 0, 1.0, 0), ...N(3, i => PR.pint(-.4 + i * .38, 1.06, .05))).at(PX + 1.5, 0, -.9));
    const king = G(B(1.14, .78, .03, '#c8a57a', 0, -.39, -.02), texq(1.06, .7, (g, W, H) => { g.fillStyle = '#20302a'; g.fillRect(0, 0, W, H); block(g, 'MATHS FOR', 0, H * .08, W, H * .3, { font: 'Marker', c: '#f6f4e8' }); block(g, 'THE KING', 0, H * .42, W, H * .48, { font: 'Marker', c: '#ffd23f' }); }, 0, 0, .001, 0, { glow: 1 })); s.prop('king', king).at(PX + .3, 2.32, -1.44);
    s.extra('s6 h:bald t:tee/royal l:char w:1.2', PX - 1.0, -.45, 28, { act: 'sway' }); s.extra('s2 h:quiff/black t:tee/royal l:navy', PX + .95, -.3, -35, { act: 'sway' });
    // ---- the church: stone, a coloured window, pews, a lectern
    s.add(PR.floor(7, 6, '#8d877c').at(CX, 0, 0), PR.wall(7, 6, '#b9b0a0', CX, -1.9), ...N(12, i => B(7, .014, .01, '#9d9484', CX, .2 + i * .42, -1.83, { cast: false })));
    const glass = texq(1.5, 2.4, (g, W, H) => { g.fillStyle = '#2a2430'; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .34); g.quadraticCurveTo(0, H * .04, W / 2, 0); g.quadraticCurveTo(W, H * .04, W, H * .34); g.lineTo(W, H); g.fill(); g.save(); g.clip(); const r = rng('glass'), cs = ['#e0383e', '#2f5bff', '#ffd23f', '#2f9d55', '#6a3fa0', '#5fc8e8']; for (let i = 0; i < 5; i++) for (let j = 0; j < 10; j++) { g.fillStyle = cs[Math.floor(r() * cs.length)]; g.fillRect(i * W / 5 + 4, j * H / 10 + 4, W / 5 - 8, H / 10 - 8); } g.restore(); }, 0, 0, 0, 0, { glow: 1, cut: true });
    glass.position.set(CX - .55, 2.35, -1.8); s.add(glass);
    for (const q of [-1, 1]) for (const z of [.35, 1.05]) s.add(PR.bench(CX + q * 1.35, z, { w: 1.0, c: '#6b4a30' }));
    s.add(G(C(.06, .1, .92, '#6b4a30'), B(.6, .06, .4, '#8a5a3a', 0, .92, 0).rx(.25), B(.4, .03, .28, '#fffdf7', 0, .99, .02).rx(.25)).at(CX - .05, 0, .35));
    const crown = G(R(.62, .16, .5, '#6e1f35', 0, -.2, 0, .07), C(.2, .2, .16, '#e0b23a', 0, -.04, 0, 16), ...N(8, i => { const a = i / 8 * TAU; return G(C(0, .05, .17, '#e0b23a', 0, 0, 0, 6), S(.032, ['#e0383e', '#2f5bff', '#4be08a', '#ffffff'][i % 4], 0, .18, 0, 1)).at(cos(a) * .19, .1, sin(a) * .19); }), ...N(6, i => { const a = i / 6 * TAU; return S(.035, i % 2 ? '#e0383e!' : '#6fb0ff!', cos(a) * .2, .04, sin(a) * .2, 1); }), C(.06, .08, .9, '#8d877c', 0, -1.1, 0, 10));
    s.prop('crown', crown).at(CX + .72, 1.35, -.5);
    s.extra('s3 h:bun/grey t:sweater/purple l:brown lash g', CX - 1.05, -.6, 30, { act: 'idle' }); s.extra('s1 h:side/grey t:puffer/olive l:char', CX + 1.25, -.75, -35, { act: 'idle' });
    // ---- her screen: the 1v1, big, with fairy lights round it
    s.add(PR.floor(6, 4, '#3a2418').at(SX, -.6, 0), PR.wall(6, 7, '#123a2c', SX, -1.0, 0, { y: -.6 }), ...N(34, i => S(.035, ['#ffd23f!', '#ff5a5a!', '#4be08a!', '#6fb0ff!'][i % 4], SX + (i % 2 ? 1 : -1) * (.82 + .1 * sin(i * 3)), -.1 + i * .09, -.85, 0)));
    const face = texq(1.27, 2.38, (g, w, h, t) => screen(g, w, h, '1v1', cl(t - A.scr, 0, 9), { ...SO }), 0, 0, .065, 0, { glow: 1, dyn: 1, res: 420 });
    const ph = G(R(1.36, 2.5, .1, '#15161d', 0, -1.25, 0, .09), face); ph.position.set(SX, 1.3, 0); s.add(ph);
    A.king = s.wt(5, 'King') - .08; A.crown = s.wt(7, 'Crown') - .1; A.scr = s.wt(8, 'twelfth') - .1; A.again = s.wt(11) - .1;
    s.cams.open = { eye: [.25, 1.72, 4.5], look: [0, 1.52, -.8], fov: 37 };
    s.cams.table = { eye: [-.2, 2.3, 6.6], look: [0, 1.15, -.5], fov: 40 };
    s.cams.pub = { eye: [PX + .3, 1.65, 5.0], look: [PX, 1.6, -.6], fov: 40 };
    s.cams.church = { eye: [CX - .3, 1.5, 5.6], look: [CX, 1.75, -.7], fov: 40 };
    s.cams.jewels = { eye: [CX + .25, 1.55, 3.8], look: [CX + .42, 1.4, -.4], fov: 33 };
    s.cams.uncle = { eye: [.55, 1.45, 2.0], look: [1.08, 1.16, -.72], fov: 30 };
    s.cams.darts = { eye: [PX - .25, 1.6, 3.0], look: [PX + .05, 1.8, -.1], fov: 34 };
    s.cams.corner = { eye: [3.0, 1.6, 3.9], look: [4.2, 1.15, -.6], fov: 38 };
    s.cams.scr = { eye: [SX, 1.3, 5.45], look: [SX, 1.08, 0], fov: 32 };
    return (t, c) => {
      let cam = ''; for (const q of s.cuts) if (q.t <= t) cam = q.cam;
      ph.visible = /^cam scr/.test(cam); if (t >= A.again) A.scr = A.again;
      else A.scr = s.wt(8, 'twelfth') - .1;
      king.visible = t >= A.king; const k = back((t - A.king) / .3); king.scale.setScalar(t >= A.king ? k : 1);
      crown.visible = t >= A.crown; crown.rotation.y = t * .8; crown.scale.setScalar(t >= A.crown ? back((t - A.crown) / .35) : 1);
    };
  },
  shots: `
1 cam open push | d:proud+pointup, p1:neutral | #clink ; #cheer:.4
2 cam uncle push | p1:think+chin | #squeak
3 ms d push | d:happy+present, p1:sus | #paper
.@maths cu d | d:proud+chin | #cash@money
4 cam pub push | d:rest | #bell ; #door
5 cam darts push | p2:wow+pointup | #gasp@King
.@King cam pub long | p2:proud+cheer | #cheer:.6 ; #fanfare:.4
6 cam church push | - | #church ; box:SUNDAY~white~330
7 cu v push | v:wow+pray | #owl:.3
.@Crown cam jewels long | v:star+present>crown | #harp
8 cam corner push | dd:focus+phone+hold=ph, d:rest | #tick ; #typefast
.@twelfth cam scr long | - | #tick ; #right@night ; #ding@flatmate
9 cu dd push | dd:flat+look>d | #scratch
.@haven't cu dd | dd:worry+shrug
10 cu d push | d:flat+cross | #wah
.@told cam table long | d:proud+present, p1:shock+look>dd | #gasp ; #clink
11 cam scr long | - | #whoosh ; #right@mates
`,
};
export default D;
