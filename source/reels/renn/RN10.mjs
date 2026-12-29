// RN10: never put Renn in a group task. An assessment-day hall, spaghetti, tape and one marshmallow that leaves through the roof.
import { RENN } from './_renn.mjs';
import { PR, G, B, R, C, S, T, D, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, scatter, bunting } from '../../core/base2.mjs';

const BASE = [-.12, .76, -.02], TOP = [-.12, 1.2, -.02];   // the one strand, and where the marshmallow sits on it

export default {
  RN10: {
    mood: 'day', title: 'NEVER PUT RENN\nIN A *GROUP TASK*', music: 'renn*.45', apron: false,
    end: { mode: 'hire', who: 'renn,c', arm: ['inpockets', 'write'], x: ['smug', 'wow'] }, stk: { q: 'How did you solve it?' },
    cast: {
      renn: [RENN, 0, -.6, 0, { arm: 'inpockets', x: 'flat', nolook: 1 }],
      a: ['s2 h:slick/blond t:suit/navy/white/red l:navy f:black lan:green/Deloitte', -.86, .12, 52, { to: 'b' }],
      b: ['s6 h:pony/black t:turtle/wine l:black lash f:black lan:green/Deloitte', .86, .12, -52, { to: 'a' }],
      c: ['s4 h:bun/grey t:suit/black/white l:black g:square firm:Deloitte f:black', .95, -1.25, -22, { to: 'cam', arm: 'write' }],
    },
    set(s) {
      // an old assessment hall: boards, panelling, tall arched windows, and a plaster ceiling we are about to lose
      s.add(PR.floor(8, 9, '#b98752').at(0, 0, 1.3), ...N(17, i => B(.02, .006, 9, '#8f6238', -4 + i * .5, 0, 1.3, { cast: false })));
      s.add(B(7.4, 4.2, .12, '#e8dcc2', 0, 0, -2.9, { cast: false }), B(7.4, 1.0, .06, '#5f7a5a', 0, 0, -2.82, { cast: false }), B(7.4, .08, .09, '#3f5540', 0, 1.0, -2.8, { cast: false }));
      for (const x of [-2.05, 0, 2.05]) s.add(B(1.05, 1.7, .03, '#9fd2ff!', x, 1.35, -2.82, { cast: false }), D(.525, '#9fd2ff!', x, 3.05, -2.8, 24), T(.56, .055, '#6b4a30', x, 3.05, -2.79, 24, {}, PI), B(.06, 2.2, .04, '#6b4a30', x, 1.35, -2.78), B(1.1, .06, .04, '#6b4a30', x, 2.2, -2.78), ...[-1, 1].map(q => B(.09, 1.75, .07, '#6b4a30', x + q * .56, 1.32, -2.78)), B(1.3, .09, .14, '#6b4a30', x, 1.28, -2.76));
      for (const x of [-3.15, 3.15]) s.add(B(.12, 4.2, 4.6, '#d8ccb0', x, 0, -.7, { cast: false }), B(.3, 4.2, .3, '#c9bb9c', x * .96, 0, -2.6, { cast: false }));
      s.add(sign('Deloitte', 1.5, .34, { bg: '#111111', c: '#ffffff', d: .03 }, 0, 3.78, -2.2), bunting(-1.9, 1.9, 4.05, -2.3, ['#86bc25', '#ffffff', '#2fa4e7'], 12));
      // the ceiling, in panels. The ones over the table come down
      const loose = [], NX = 8, NZ = 6, W = .8, Z = .66;
      for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
        const x = -3.2 + (i + .5) * W, z = -2.9 + (j + .5) * Z, hole = abs(x - BASE[0]) < .66 && abs(z - BASE[2]) < .55;
        const m = R(W - .025, .12, Z - .025, (i + j) % 2 ? '#e4d8bc' : '#dccfae', x, 4.25, z, .015, { cast: false }); s.add(m); if (hole) loose.push(m);
      }
      for (const x of [-2.4, -1.6, 1.6, 2.4]) s.add(B(.12, .16, 4.0, '#6b4a30', x, 4.11, -.9, { cast: false }));
      const fall = scatter(loose, 10, .55);
      const crumbs = N(34, i => { const m = B(.05 + (i % 3) * .03, .03, .06, ['#e4d8bc', '#c9bb9c', '#6b4a30'][i % 3], 0, 0, 0, { cast: false }); s.add(m); return m; });
      // the table and what they were given
      s.add(PR.table(1.7, .78, .74, '#f4f1ea', { z: .02, leg: '#8a8f9c' }));
      const rr = rng('rn10'), pasta = '#eac35a';
      const loosePasta = G(...N(16, i => { const x = -.62 + rr() * .24, z = .12 + rr() * .2; return rod([x, .75 + (i % 4) * .008, z], [x + .3 + rr() * .06, .75 + (i % 3) * .01, z - .1 + rr() * .2], .006, pasta, 4); })); s.prop('pasta', loosePasta);
      // somebody's tower: already leaning
      const leg = (a, b) => rod(a, b, .008, pasta, 4); const P0 = [[.3, .74, .05], [.56, .74, .05], [.43, .74, .27]], P1 = [[.38, .98, .11], [.56, .97, .1], [.5, .96, .24]];
      s.prop('tower', G(...P0.map((p, i) => leg(p, P1[i])), ...P1.map((p, i) => leg(p, P1[(i + 1) % 3])), ...P1.map(p => leg(p, [.56, 1.13, .15])), ...P1.map(p => S(.022, '#e8e2d0', ...p, 0))));
      const tape = s.prop('tape', G(T(.07, .028, '#c9a227', 0, .03, 0, 18).rx(PI / 2), T(.04, .012, '#efe4cf', 0, .032, 0, 14).rx(PI / 2))).at(.62, .75, .2);
      s.add(C(.05, .06, .025, '#c9a227', BASE[0], .74, BASE[2], 12), C(.12, .1, .02, '#5fa3a6', .08, .74, .24, 20));
      const strand = rod(BASE, TOP, .009, pasta, 6), strand2 = rod(BASE, TOP, .009, pasta, 6); s.add(strand, strand2);
      const mm = s.prop('mm', G(C(.075, .075, .12, '#fffaf2', 0, -.06, 0, 16), C(.06, .075, .016, '#fffaf2', 0, .06, 0, 16), C(.075, .06, .016, '#ffe9ea', 0, -.076, 0, 16))).at(...TOP);
      const trail = N(14, i => { const m = S(.05, '#ffffff@.6', 0, 0, 0, 1, { cast: false }); s.add(m); return m; });
      // above the roof: clouds, then the dark, stars and the moon
      const clouds = [[-.75, 9.6, -1.0, .8], [.9, 11.0, -1.2, .9], [-1.3, 12.4, -2.2, 1.1], [1.4, 13.3, -2.5, 1], [.55, 9.0, -2.4, .9]].map(([x, y, z, k]) => { const m = PR.cloud(x, y, z, k); s.add(m); return m; });
      const punch = [-1, 1].map(q => { const m = PR.cloud(q * .12, 11.6, -.1, .55); s.add(m); return { m, q }; });
      const moon = G(S(.85, '#f3efd9!', 0, 0, 0, 3, { cast: false }), ...[[-.3, .25, .2], [.28, -.2, .15], [.05, .45, .1], [-.15, -.4, .12], [.45, .25, .09]].map(([x, y, r]) => D(r, '#cfc9ae!', x, y, Math.sqrt(.85 * .85 - x * x - y * y) + .012, 16))).at(-.95, 22.9, -3.0); s.add(moon);
      const stars = N(90, i => { const m = S(.022 + rr() * .025, '#ffffff!', -5 + rr() * 10, 17 + rr() * 17, -5 - rr() * 2, 0, { cast: false }); s.add(m); return m; });

      s.cams.wide = { eye: [0, 2.15, 5.3], look: [0, 1.4, -.5], fov: 43 };
      // opening: from the ceiling and the arched windows down to the row at the table
      s.cams.hall = (t, lt) => { const k = eio((lt - .1) / 2.2); return { eye: [lerp(1.1, .1, k), lerp(2.0, 2.1, k), lerp(5.6, 5.1, k)], look: [0, lerp(3.55, 1.4, k), lerp(-2.0, -.45, k)], fov: lerp(48, 44, k) }; };
      s.cams.let = { eye: [.55, 1.5, 2.15], look: [-.08, 1.28, -.2], fov: 36 };
      s.cams.launch = { eye: [.25, 1.45, 5.0], look: [-.05, 2.7, -.3], fov: 52 };
      // the launch, word by word
      const go = s.wt(6, 'go'), L = go + .05, K = [[L, TOP[1]], [L + .45, 4.3], [s.wt(7, 'clouds'), 9.7], [s.wt(7, 'clouds') + .75, 13.5], [s.wt(7, 'moon'), 21.2], [s.wt(7, 'end') + .7, 24.6]];
      const my = t => { if (t <= L) return TOP[1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const k = (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return lerp(K[i - 1][1], K[i][1], i === 1 ? k * k : i === K.length - 1 ? eo(k) : k); } return K[K.length - 1][1] + .06 * sin(t * 2); };
      s.cams.fly = t => { const y = my(t); return { eye: [.3, y - .7, 4.1], look: [-.1, y - .05, -.1], fov: 42 }; };
      s.cams.moon = { eye: [.15, 23.2, 5.2], look: [-.35, 23.4, -1.5], fov: 40 };
      const hit = L + .45, REST = [.08, .82, .24];
      return (t, c) => {
        const up = t - L, y = my(t), x = up > 0 ? lerp(TOP[0], -.1, cl(up)) : TOP[0];
        // the strand bows as he lets go, then whips up
        const bend = t < go ? 0 : t < L ? eio((t - go) / .25) : 0, ring = up > 0 ? .13 * sin(up * 26) * Math.exp(-up * 3.5) : 0;
        const top = [TOP[0] + .2 * bend + ring, TOP[1] - .17 * bend, TOP[2]], mid = [BASE[0] + (top[0] - BASE[0]) * .25, (BASE[1] + top[1]) / 2 + .04 * bend, BASE[2]];
        setRod(strand, BASE, mid); setRod(strand2, mid, top);
        // it waits on its saucer until he puts it on the strand
        const q = c.cue('put'), on = q < 0 ? 0 : eio(q / .7);
        if (up > 0) mm.position.set(x, y, TOP[2]); else if (on < 1) mm.position.set(lerp(REST[0], top[0], on), lerp(REST[1], top[1] + .05, on) + .18 * sin(PI * on), lerp(REST[2], top[2], on)); else mm.position.set(top[0], top[1] + .05, top[2]);
        const big = up > .2; mm.scale.set(big ? 1.45 : 1, big ? 1.45 : 1 + (up > 0 ? .5 : -.12 * bend), big ? 1.45 : 1); mm.rotation.z = big ? .5 * sin(t * 3) : -.5 * bend;
        trail.forEach((m, i) => { const q = y - .16 - i * .14, on = up > .1 && t < s.wt(7, 'end') + .3 && q > 1.4; m.visible = on; m.position.set(x + .03 * sin(i * 2 + t * 20), q, TOP[2]); m.scale.setScalar(1.1 - i * .065); });
        // the roof gives way
        const h = t - hit; fall(h >= 0 ? h : -1); loose.forEach(m => { if (h > 1.3) m.visible = false; });
        crumbs.forEach((m, i) => { const q = h - (i % 5) * .03, a = i * 2.4, r = .2 + (i % 7) * .09; m.visible = q > 0 && q < 1.5; m.position.set(BASE[0] + cos(a) * r * (1 + q), Math.max(.03, 4.2 + (1 + (i % 4) * .5) * q - 4.6 * q * q), BASE[2] + sin(a) * r * (1 + q * .6)); m.rotation.set(q * 6 + i, q * 4, q * 5); });
        const pc = c.cue('punch'); punch.forEach(({ m, q }) => { const k = t - (s.wt(7, 'clouds') + .28); m.position.x = q * (.14 + 1.5 * eo(k / .6) * (k > 0)); });
        clouds.forEach((m, i) => { m.visible = true; m.position.y = [9.6, 11.0, 12.4, 13.3, 9.0][i] + .08 * sin(t + i); });
        // the sky gets darker as the camera climbs
        let cut = s.cuts[0]; for (const q of s.cuts) if (q.t <= t) cut = q; const cam = cut.cam.split(/\s+/), alt = cam[1] === 'fly' ? y : cam[1] === 'moon' ? 22 : 0;
        const k = eio((alt - 11) / 8); s.lk.bgt = [lerp(.42, .02, k), lerp(.66, .03, k), lerp(.95, .12, k)]; s.lk.bgb = [lerp(.82, .10, k), lerp(.91, .12, k), lerp(1, .32, k)]; moon.position.y = cam[1] === 'moon' ? 22.9 : 21.2;
        stars.forEach((m, i) => { m.visible = alt > 15; m.scale.setScalar(.8 + .5 * abs(sin(t * 3 + i))); });
        // the tower that was going to win falls over when the roof does
        const th = s.p.tower; const f = ei((h - .25) / .4); th.rotation.z = -.0; th.scale.y = 1 - .72 * cl(f); th.position.y = .74 * .72 * cl(f);
      };
    },
    shots: `
1 cam hall long static | a:angry+pointL, b:angry+point | #tick
.@group two a,renn,b push | renn:flat, a:angry+jab, b:angry+hips
2 cu c | c:smile+write | #paper
.@Build ins tower d1.1 push | a:worry+rest, b:sus+rest | #tick
.@Spaghetti ins pasta d1.15 | - | #tick
.@tape ins tape d1.3 | - | #tick
.@marshmallow ins mm d1.5 crash | - | #pop
3 cu a | a:proud+pointup | #ding
4 cu b crash | b:angry+pointcam | #whoosh
5 wide | a:angry+jab, b:angry+jab, renn:flat | #clock:.4
.@put cam let long static | renn:inpockets, a:shock+rest+look>mm, b:shock+rest+look>mm | !put@marshmallow ; #click@spaghetti
.@spaghetti ins mm d2.3 p4 static | - | #tick
6 cam let long static | renn:inpockets@let, renn:smug@go | #riser:.5 ; #boing@go
.@go cam launch long static | a:shock+headhold+look>up, b:shock+gasp2+look>up, c:wow+gasp+look>up | #slideup ; #whoosh ; #crash@+0.5 ; #boom@+0.5
7@past cam fly long static | - | #wind
.@clouds - | - | #swoop ; #whistle:.6
.@moon - | - | #spark
8 cu c p-8 | c:sus+chin+look>up | #tick
9 wide static | a:flat+point>renn, b:flat+point>renn, c:sus+point>renn, renn:flat | #ding
.@Renn#2 cu renn y-14 d1.2 | renn:inpockets+level+look>up, a:wow+look>renn, b:wow+look>renn | #click
.@marshmallow cam moon long static | - | #spark
10 cu renn push | renn:smug+inpockets | #tick
11 wide | renn:flat, a:sad+droop+look>cam, b:think+chin+look>up, c:smile+write | #tick
`,
  },
};
