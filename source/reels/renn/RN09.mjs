// RN09: never interrupt Renn's lunch. A trading-floor canteen with a glass wall onto tiers of screens. One sip and every screen shows the same number.
import { RENN } from './_renn.mjs';
import { PR, G, B, R, C, S, T, D, sign, texq, block, lathe, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, shade, tube, rod, THREE } from '../../core/base2.mjs';

const NUM = '64', BOWL = [.14, .8, .13];

export default {
  RN09: {
    mood: 'office', title: "NEVER INTERRUPT\nRENN'S *LUNCH*", music: 'renn*.45',
    end: { mode: 'oa', who: 'renn,tr', arm: ['inpockets', 'thumbs'], x: ['smug', 'happy'] },
    cast: {
      renn: [RENN, 0, -.42, 0, { arm: 'inpockets', x: 'flat', base: 'sit', seat: .46, nolook: 1 }],
      tr: ['s4 h:quiff/black t:shirt/white tie:red l:navy f:black firm:Citadel', 2.9, .25, -80, { to: 'renn' }],
    },
    set(s) {
      // canteen floor in big checks, serving hatch on the left, tables with diners
      s.add(PR.floor(8, 8, '#e9e1cf').at(0, 0, 1.4)); PR.tilesOn(s.scene, 8, 8, { s: .55, c: '#7fa89a', two: 1 }, 1.4);
      s.add(B(1.0, .95, 2.0, '#2f7f86', -2.15, 0, -.7), B(1.1, .06, 2.1, '#c9ccd4', -2.15, .95, -.7), C(.27, .24, .34, '#9aa3b2', -2.0, 1.01, -.35, 18), C(.245, .245, .01, '#d9542c', -2.0, 1.33, -.35, 18), rod([-1.93, 1.3, -.35], [-1.7, 1.66, -.3], .018, '#c9ccd4'), ...N(5, i => C(.14, .14, .03, '#ffffff', -2.1, 1.01 + i * .032, -1.25, 16)));
      const steam = PR.puff(7, .1, '#ffffff', { sp: .5, sc: .05, op: .35, up: .5 }); steam.position.set(-2.0, 1.36, -.35); s.add(steam);
      s.add(PR.board((g, W, H) => { block(g, 'TODAY:\nTOMATO\nSOUP', W * .08, H * .08, W * .84, H * .84, { font: 'Marker', c: '#f6f4e8' }); }, .8, .9, -1.75, 1.75, -1.82, 0, { tray: 0 }));
      // the glass wall: posts, rails and a faint pane
      s.add(...[-2.6, -1.3, 1.3, 2.6].map(x => B(.07, 3.3, .09, '#2a2f3c', x, 0, -1.9)), B(5.3, .09, .11, '#2a2f3c', 0, 3.25, -1.9), B(5.3, .5, .09, '#2a2f3c', 0, 0, -1.9), B(5.25, 2.75, .01, '#bfe0f0@.08', 0, .5, -1.91, { cast: false }));
      s.add(sign('CITADEL', 1.7, .38, { bg: '#0d2a55', c: '#ffffff', d: .05 }, 0, 3.55, -1.86));
      // the right hand side of the wall has the door the trader bursts through
      s.add(B(.12, 2.5, .12, '#c8322b', 2.5, 0, -.55), B(.12, 2.5, .12, '#c8322b', 2.5, 0, 1.05), B(.12, .14, 1.72, '#c8322b', 2.5, 2.5, .25));
      // the trading floor beyond: five tiers of screens, each row higher than the one in front
      s.add(B(9, .1, 7, '#141c30', 0, -.08, -5.4), B(9, 6, .1, '#0c1222', 0, 0, -8.6, { cast: false }));
      const scr = [];
      for (let r = 0; r < 5; r++) {
        const z = -2.9 - r * 1.05, y = .75 + r * .56;
        s.add(B(4.4, y - .06, .35, ['#242d45', '#2b3552'][r % 2], 0, 0, z - .2), B(4.5, .06, .55, '#59627f', 0, y - .06, z - .12));
        for (let k = 0; k < 4; k++) {
          const x = -1.23 + k * .82, seed = r * 7 + k * 13 + 3;
          const st = { flip: -1, q: 0, frozen: 0 };
          const face = texq(.7, .44, (g, W, H) => {
            if (st.done) { g.fillStyle = '#0d5a34'; g.fillRect(0, 0, W, H); g.strokeStyle = '#6dffa9'; g.lineWidth = H * .07; g.strokeRect(0, 0, W, H); block(g, NUM, W * .05, H * .04, W * .9, H * .94, { font: 'InterX', c: '#ffffff' }); return; }
            const q = rng(seed * 977 + st.q), up = q() > .5; g.fillStyle = up ? '#10231c' : '#2a1218'; g.fillRect(0, 0, W, H); block(g, (10 + q() * 89).toFixed(q() > .5 ? 1 : 2), W * .08, H * .06, W * .84, H * .5, { font: 'Mono', c: up ? '#4be08a' : '#ff6b5e' }); g.strokeStyle = up ? '#4be08a' : '#ff6b5e'; g.lineWidth = H * .035; g.beginPath(); for (let i = 0; i < 9; i++) { const px = W * (.08 + i * .105), py = H * (.62 + q() * .3); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
          }, 0, .26, .03, 0, { res: 330, glow: 1, key: () => st.done ? 'd' : 'q' + st.q });
          const m = G(R(.75, .49, .05, '#0b0e18', 0, .015, 0, .015), face, B(.06, .03, .06, '#0b0e18', 0, -.01, 0)).at(x, y + .02, z); s.add(m); scr.push({ m, st, seed, r, k });
        }
      }
      // floor traders between the rows: busy, then stock still, all looking at one man's lunch
      const NM = ['s2 h:crop/brown t:shirt/sky l:navy', 's5 h:bun/black t:shirt/white l:char', 's3 h:side/blond t:sweater/navy l:tan', 's6 h:afro/black t:shirt/mint l:black', 's1 h:bob/ginger t:shirt/white l:navy', 's7 h:buzz/black t:shirt/pink l:char'];
      const floor = [[-2.0, -2.55], [1.95, -2.55], [-2.25, -3.7], [2.3, -3.9], [-2.1, -5.0], [2.15, -5.2]].map(([x, z], i) => s.extra(NM[i], x, z, x < 0 ? 40 : -40, { sc: .85, act: 'dance' }));
      // Renn's table: tray, bowl, spoon he never touches, bread
      s.add(PR.table(1.5, .74, .72, '#c9a27a', { z: .12 }), PR.chair(0, -.56, { c: '#e2702d' }), R(.52, .025, .38, '#e0383e', BOWL[0], .72, BOWL[2], .01), R(.16, .08, .11, '#d9a35c', .48, .72, .22, .04), B(.02, .008, .2, '#c9ccd4', -.17, .748, .18).ry(.2), C(.045, .038, .13, '#bfe0f0@.5', -.44, .72, .15, 12));
      const bowl = G(lathe([[.01, .0], [.1, .005], [.165, .075], [.17, .09], [.152, .09], [.09, .025], [.01, .022]], '#ffffff', 0, 0, 0, 20)); const soup = D(.135, '#d9542c', 0, .072, 0, 24).rx(-PI / 2); const bits = N(4, i => B(.022, .012, .022, '#f2c14e', .05 * cos(i * 2.2), .072, .05 * sin(i * 2.2) + .01)); bowl.add(soup, ...bits); s.prop('bowl', bowl).at(BOWL[0], .745, BOWL[2]);
      const soupSteam = PR.puff(5, .03, '#ffffff', { sp: .45, sc: .018, op: .3, up: .25 }); soupSteam.position.set(BOWL[0], .84, BOWL[2]); s.add(soupSteam);
      const ripple = N(3, () => { const m = T(.05, .004, '#ffd0b0', 0, 0, 0, 22).rx(PI / 2); s.add(m); return m; });
      // the clock over the hatch, and hanging lamps
      const clk = PR.clock(1.75, 2.6, -1.8, { r: .26, sec: 1 }); s.add(clk, PR.pend(-1.2, 3.1, -.6, { c: '#2f7f86' }), PR.pend(1.35, 3.1, -.6, { c: '#2f7f86' }));
      for (const [x, z, c] of [[-1.75, 1.0, '#e3a12e']]) s.add(PR.table(.6, .6, .7, '#c9a27a', { x, z, r: 1 }), C(.09, .06, .05, c, x, .7, z, 12));

      s.cams.wide = { eye: [.25, 2.05, 5.0], look: [0, 1.45, -.9], fov: 43 };
      // opening: from the soup, back and up to find the man and then the whole wall
      s.cams.open = (t, lt) => { const k = eio((lt - .15) / 2.1); return { eye: [lerp(.5, .2, k), lerp(1.35, 2.15, k), lerp(1.55, 4.9, k)], look: [lerp(.14, 0, k), lerp(.86, 1.55, k), lerp(.12, -1.1, k)], fov: lerp(34, 45, k) }; };
      s.cams.floor = { eye: [0, 2.75, -1.55], look: [0, 1.95, -6], fov: 52 };
      s.cams.glass = { eye: [-.15, 2.0, 4.4], look: [0, 1.55, -2], fov: 46 };
      s.cams.sipcam = { eye: [-1.22, 1.34, 1.06], look: [.07, 1.0, -.08], fov: 38 };
      s.mark('near', .95, .42, -58);

      const P = () => s.P.renn; const v = new THREE.Vector3(), q = new THREE.Quaternion();
      const M = new THREE.Vector3(.03, -.112, .212), E = new THREE.Vector3(.205, -.03, .418), d0 = E.clone().sub(M);
      return (t, c) => {
        steam.run(t); soupSteam.run(t);
        // the clock ticks until the market stops to wait
        const stop = s.wt(10); clk.set(12, 4, Math.floor(Math.min(t, stop)) % 60);
        const fl = c.cue('flip'), panic = c.on('moving') && fl < 0;
        scr.forEach(o => { const ft = fl < 0 ? -1 : fl - (abs(o.k - 1.5) * .09 + o.r * .13); o.st.done = ft >= .09; o.st.q = o.st.done ? 0 : Math.floor(t * (panic ? 7 : 1.6) + o.seed * .37); o.m.scale.y = ft > 0 && ft < .18 ? Math.max(.06, abs(1 - ft / .09)) : 1; o.m.scale.x = ft >= .18 && ft < .34 ? 1 + .1 * sin((ft - .18) / .16 * PI) : 1; });
        floor.forEach(b => { b.act = fl >= 0 ? 'still+renn' : panic ? 'jump+sway' : 'sway'; });
        // the straw: out as usual, then down into the bowl
        const h = P().head, sw = P().straw; P().root.updateMatrixWorld(true);
        const k = eio(c.cue('dip') / .5);
        if (sw) { v.set(BOWL[0] - .03, .79, BOWL[2] - .02); h.worldToLocal(v); const tip = E.clone().lerp(v, cl(k)), d1 = tip.sub(M); const len = d1.length() / d0.length(); q.setFromUnitVectors(d0.clone().normalize(), d1.normalize()); const sc = lerp(1, len, cl(k)); sw.scale.setScalar(sc); sw.quaternion.copy(q); sw.position.copy(M).sub(M.clone().multiplyScalar(sc).applyQuaternion(q)); }
        // the sip: the soup drops, rings spread
        const sp = c.cue('sip'), drop = eo(sp / .5); soup.position.y = .072 - .022 * drop; bits.forEach(b => { b.position.y = .072 - .022 * drop; }); soup.scale.setScalar(1 - .1 * drop);
        ripple.forEach((m, i) => { const a = (sp - i * .16) / .55; m.visible = sp >= 0 && a > 0 && a < 1; m.position.set(BOWL[0] - .02, .745 + soup.position.y + .004, BOWL[2] - .02); m.scale.setScalar(.35 + 2.3 * cl(a)); });
      };
    },
    shots: `
1 cam open long static | renn:flat | #tick
.@lunch cu renn | renn:smug
2 wide | tr:run>near~1.1+rage | #door ; #whoosh
.@shouting cu tr crash | tr:rage+headhold | #thud
3 cu tr | tr:rage+jab
.@this two renn,tr | tr:angry+offer
.@Now cu tr crash | tr:rage+pointcam | #alarm:.5
4 two renn,tr | renn:flat, tr:sus+hips+look>renn
.@drank cam sipcam push long | renn:down | !dip ; #bubble:.6
.@straw cu renn d1.25 p6 y18 | renn:closed+down | #tick
5 cam floor long | tr:scared+headhold | !moving ; #alarm:.6
.@moving cu tr crash | tr:scared+flail | #scratch
6 cu renn static | renn:closed+down | #clock:.3
.@sip cam sipcam static long | - | !sip ; #bubble ; #drop
7 cam floor long static | - | -
.@flipped - | - | !flip ; #swoop ; #typefast
.@same - | - | #boom:.8
.@number cam glass pull long | tr:wow+gasp2+look>up, renn:flat | #ding
8 cu tr | tr:shock+shrug+look>renn
9 cu renn | renn:smug+level
10 cam glass long | renn:closed+down, tr:worry+rest | #clock:.4 ; !sip
.@finish cam sipcam static long | - | !sip ; #bubble
11 cu renn | renn:flat+level
12 two renn,tr | renn:flat, tr:nerv+thumbs+look>cam | #tick
`,
  },
};
