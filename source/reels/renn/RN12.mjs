// RN12: a town square at dusk. A meteor fills the sky, stops dead when Renn looks up, then goes back where it came from.
import { PR, G, B, R, C, S, T, sign, texq, block, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng, bake, abs, THREE } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const P0 = [-23, 27, -22], P1 = [-.6, 8.4, -8], P2 = [-34, 42, -28];   // where the meteor starts, where it stops, where it goes
const Q = 'firm:TWO_SIGMA';
const D = {};
D.RN12 = {
  mood: 'dusk', apron: false,
  title: 'NEVER BET\nAGAINST *RENN*', music: 'quirky*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.8, 3: 0.8, 4: 1, 5: 1.2, 6: 1.6, 7: 4, 8: 2.2, 9: 1.3, 10: 2, 11: 0.8 },
  end: { mode: 'puzzle', who: 'renn,q', arm: ['inpockets', 'shrug'] }, stk: { q: '99% it hits. Do you bet on it?', a: ['Bet it hits', 'Ask who is there', 'Sell the town'], ok: 1 },
  cast: {
    renn: [RENN, 0, .6, 0, { arm: 'inpockets', talk: 'inpockets', x: 'flat' }],
    q: [`s2 h:side/ginger t:shirt/sky tie:navy l:navy f:black g ${Q}`, -1.55, .1, 32, { to: 'renn', arm: 'show' }],
    t1: ['s4 h:bun/grey t:dress/red l:brown f:black', 1.9, -1.2, -20, { x: 'smile' }], t2: ['s6 h:crop/black t:hoodie/orange l:navy f:white', 2.6, .5, -50, { x: 'smile' }],
    t3: ['s3 h:mop/ginger t:sweater/olive l:brown f:brown', -2.4, -2.2, 30], t4: ['s7 h:bob/black t:shirt/white l:char f:black', .9, -3.2, 0],
  },
  set(s) {
    // cobbled square
    s.add(B(46, .2, 44, '#9a7b74', 0, -.21, -8));
    const r = rng('rn12'); const cob = []; for (let i = 0; i < 26; i++) for (let j = 0; j < 30; j++) cob.push([.5, .012, .34, ['#a98a80', '#8f726e', '#b39689'][(i * 3 + j) % 3], -7.6 + i * .6 + (j % 2) * .3, -.012, -10 + j * .44]); s.add(bake(cob));
    // houses round the square, gable roofs and lit windows
    const home = (x, z, w, h, c, roof, ry = 0) => G(B(w, h, 2.2, c), ...[-1, 1].map(q => B(w * .62, .14, 2.5, roof, q * w * .25, h + w * .17, 0).rz(-q * .6)), ...[-1, 1].flatMap(q => [1.1, 2.4].filter(y => y < h - .4).map(y => B(.44, .55, .05, '#ffd27a!', q * w * .26, y, 1.11))), B(.55, 1.0, .05, '#4a2c22', 0, 0, 1.11)).at(x, 0, z).ry(ry);
    s.add(home(-6.8, -10, 2.6, 3.4, '#d7a27e', '#6b3040'), home(-3.6, -11, 2.8, 4.3, '#c9808a', '#4d2a3c'), home(3.8, -11, 2.6, 3.8, '#e2b86f', '#7a3830'), home(6.8, -10, 2.8, 3.0, '#a88bb0', '#46304f'), home(-8, -4.5, 3, 3.6, '#c99a72', '#5a2e38', PI / 2), home(8, -4, 3, 4.0, '#d8a080', '#4d2a3c', -PI / 2), home(8.2, 2.5, 3, 3.2, '#b7846c', '#6b3040', -PI / 2), home(-8.2, 2.5, 3, 3.0, '#d7b07e', '#46304f', PI / 2));
    // the Two Sigma office on the corner of the square
    s.add(G(B(3.0, 2.7, 1.2, '#2f3550'), B(3.2, .18, 1.4, '#1c2036', 0, 2.7, 0), ...[-.95, 0, .95].map(x => B(.66, 1.2, .05, '#8fd6ff!', x, .25, .61)), sign('TWO SIGMA', 2.6, .5, { bg: '#ffffff', c: '#101a3a', font: 'InterX' }, 0, 2.18, .65)).at(-2.6, 0, -7.4).ry(.18));
    // fountain, lamps, bunting, a fruit stall
    s.add(G(C(1.0, 1.08, .38, '#b9a7b0', 0, 0, 0, 14), C(.86, .86, .02, '#6fb6d8', 0, .37, 0, 14), C(.13, .18, 1.0, '#b9a7b0', 0, .3, 0, 8), C(.42, .2, .14, '#b9a7b0', 0, 1.25, 0, 10), S(.12, '#b9a7b0', 0, 1.5, 0, 1)).at(3.5, 0, -3.6));
    s.add(...[[-3.6, -3.4], [4.4, -.4], [-4.2, 1.6], [2.2, -6]].map(([x, z]) => PR.post(x, z, { h: 2.4 })));
    s.add(...[-1, 1].map(q => bake(N(16, i => { const k = (i + .5) / 16; return [.16, .2, .02, ['#e0383e', '#ffd23f', '#4be08a', '#5fb0ff'][i % 4], q * lerp(.4, 6.4, k), 3.7 - .55 * sin(PI * k), -8.6]; }))));
    s.add(G(B(1.5, .8, .7, '#8a5a34'), ...N(14, i => S(.11, ['#e0383e', '#ffb02f', '#7bc043'][i % 3], -.6 + (i % 7) * .2, .9 + (i > 6 ? .1 : 0), (i % 2) * .18 - .08, 1)), B(1.7, .06, .9, '#d8433c', 0, 1.9, 0), ...[-1, 1].map(q => C(.03, .03, 1.9, '#5a4030', q * .75, 0, .3, 6))).at(4.3, 0, -1.8).ry(-.6));
    // what's on the model
    const tab = s.prop('tab', G(R(.5, .62, .035, '#171a26', 0, -.31, 0, .03), texq(.46, .57, (g, w, h) => { g.fillStyle = '#0e1424'; g.fillRect(0, 0, w, h); block(g, 'TWO SIGMA', w * .08, h * .03, w * .84, h * .11, { font: 'InterX', c: '#8fd6ff' }); block(g, '99%', w * .04, h * .2, w * .92, h * .42, { font: 'InterX', c: '#ff5a4a' }); block(g, 'IT HITS', w * .08, h * .68, w * .84, h * .2, { font: 'InterX', c: '#ffffff' }); }, 0, 0, .02, 0, { res: 900 })), [0, .14, .06, -.05, 0, 0, 1]);
    // the meteor: black rock, a skin of fire and a tail
    const met = G(), rock = G(S(1.6, '#4a2418', 0, 0, 0, 1), ...N(14, i => { const a = i * 2.4, y = -.85 + i * .13, q = Math.sqrt(Math.max(0, 1 - y * y)); return S(.34 + (i % 3) * .1, i % 2 ? '#5a2c20' : '#ff8a2a!', 1.45 * q * cos(a), 1.45 * y, 1.45 * q * sin(a), 0); }));
    const glow = G(S(2.05, '#ff6a1f@.4', 0, 0, 0, 2, { cast: false }), S(2.6, '#ffb02f@.22', 0, 0, 0, 2, { cast: false }));
    const tail = G(); const fl = N(34, i => { const k = i / 34, m = S(1.35 * (1 - k * .8), ['#ffd23f@.75', '#ff8a1f@.6', '#e8481f@.45', '#7a3a48@.4'][Math.min(3, Math.floor(k * 4))], 0, 0, 0, 1, { cast: false }); tail.add(m); return { m, k, a: i * 2.4 }; });
    met.add(rock, glow, tail); s.prop('met', met);
    const ring = T(1, .06, '#fff1c0!', 0, 0, 0, 40, { cast: false }); s.add(ring);
    // sparks and loose papers that hang in the air once it stops
    const bits = N(46, i => { const m = i % 3 ? S(.05 + r() * .06, i % 2 ? '#ffd23f!' : '#ff8a1f!', 0, 0, 0, 0, { cast: false }) : B(.22, .012, .3, '#fff8ea', 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 9, y: 1.4 + r() * 6, z: -7 + r() * 6, sp: .5 + r(), p: r() * 9 }; });
    s.cams.square = { eye: [1.6, 2.4, 9.6], look: [-.5, 3.4, -5], fov: 46 };
    s.cams.skyup = () => ({ eye: [1.4, .8, 6.5], look: [met.position.x * .72, met.position.y * .68, met.position.z * .72], fov: 52 });
    s.cams.flee = { eye: [.6, 3.6, 8.6], look: [0, .9, -1.2], fov: 46 };
    s.cams.stop = { eye: [.9, .5, 6.6], look: [-.3, 4.6, -5], fov: 56 };
    s.cams.stare = { eye: [3.4, .6, 2.6], look: [-.5, 3.6, -3.5], fov: 54 };
    s.cams.back = { eye: [1.4, .6, 5.8], look: [-3.0, 8, -13], fov: 52 };
    s.cams.calm = { eye: [-1.2, 3.0, 9.2], look: [-.3, 2.0, -3], fov: 44 };
    s.mark('r1', 6.5, -2.4, 90); s.mark('r2', 6.5, 4, 90); s.mark('r3', -7, -.5, -90); s.mark('r4', 6.5, -6, 90);
    // more of the town, running for it behind him
    const mob = N(10, i => { const b = s.extra(`s${1 + i % 8} h:${['crop', 'bun', 'mop', 'bob'][i % 4]}/${['black', 'brown', 'ginger', 'grey'][i % 4]} t:${['shirt/white', 'hoodie/orange', 'dress/red', 'sweater/olive', 'turtle/olive'][i % 5]} l:navy f:black`, 9, 0); return { b, d: i % 2 ? 1 : -1, z: -5.6 + (i % 5) * .75, o: i * .28, v: 2.6 + (i % 3) * .5 }; });
    const see = s.wt(2), stopT = s.wt(6, 'stopped', 1, 'e'), turnT = s.wt(7, 'round');
    s.sfx.push({ n: 'rumble', t: see, g: .7 }, { n: 'fire', t: see + .4, g: .8 }, { n: 'rumble', t: s.wt(3), g: .7 }, { n: 'crowd', t: s.wt(4), g: .7 }, { n: 'rumble', t: s.wt(5), g: .9 }, { n: 'boom', t: stopT, g: 1 }, { n: 'gong', t: stopT + .05, g: .5 }, { n: 'swoop', t: turnT, g: 1 }, { n: 'fire', t: turnT + .2, g: 1 }, { n: 'ding', t: turnT + 3.4, g: .8 });
    const v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    return (t, c) => {
      // the meteor's way: in, stop, out
      let p, dir, tt = t;
      if (t < stopT) { const k = cl((t - see) / (stopT - see)); const e = .25 * k + .75 * k * k * (3 - 2 * k); p = P0.map((a, i) => lerp(a, P1[i], e)); dir = P0.map((a, i) => a - P1[i]); }
      else if (t < turnT) { p = P1; dir = P0.map((a, i) => a - P1[i]); tt = stopT; }
      else { const k = cl((t - turnT - .6) / 3.6); p = P1.map((a, i) => lerp(a, P2[i], k * k)); const f = eio((t - turnT) / .6); const a = P0.map((x, i) => x - P1[i]), b = P1.map((x, i) => x - P2[i]); dir = a.map((x, i) => lerp(x, b[i], f)); }
      met.position.set(...p); met.visible = t < turnT + 4.3; const sc = 1.15; met.scale.setScalar(t > turnT + .6 ? sc * (1 - .5 * cl((t - turnT - .6) / 3.6)) : sc);
      rock.rotation.set(tt * .8, tt * .5, 0); glow.scale.setScalar(1 + .05 * sin(tt * 19));
      v.set(...dir).normalize(); tail.quaternion.setFromUnitVectors(up, v);
      fl.forEach(o => { const w = .35 + o.k * .9; o.m.position.set(cos(o.a + tt * 9) * w * .6 * o.k, .6 + o.k * 9, sin(o.a + tt * 7) * w * .6 * o.k); o.m.scale.setScalar(1 + .18 * sin(tt * 23 + o.a)); });
      // its light on the square
      const near = t < see ? 0 : t < turnT ? cl((t - see) / (stopT - see)) : 1 - cl((t - turnT) / 3); s.lk.key = [1.5 + .5 * near, .86 - .06 * near, .55 - .15 * near];
      const q = t - stopT; ring.visible = q >= 0 && q < 1.3; if (ring.visible) { ring.position.set(...P1); ring.scale.setScalar(1.8 + q * 9); ring.rotation.set(-.3, 0, 0); }
      bits.forEach((o, i) => { const u = tt - see; o.m.visible = t >= see + 1.2 && t < turnT + 2.5; const fall = t > turnT ? (t - turnT) * 1.6 : 0; o.m.position.set(o.x + .3 * sin(u * 2 * o.sp + o.p), Math.max(.05, o.y + .4 * sin(u * 3 * o.sp + o.p) - fall), o.z); o.m.rotation.set(u * 2 * o.sp, o.p, u * o.sp); });
      const run = c.cue('run'); mob.forEach(o => { const u = run - o.o; o.b.visible = run >= 0 && u > 0 && u < 5; const x = o.d * (-4.5 + o.v * u); o.b.position.set(x, .12 * abs(sin(u * 11)), o.z); o.b.rotation.set(.18, o.d * PI / 2, 0); });
      const pl = s.P.renn; pl.straw.rotation.x = q > 0 && q < .9 ? -.12 * sin(q * 18) * (1 - q / .9) : 0;
    };
  },
  shots: `
1 cam square long | q:hold=tab+show, t1:talk, t2:talk1 | #wind:.6
2 cam skyup long | q:scared+look>met, t1:shock+look>met, t2:shock+look>met, t3:shock+look>met, t4:shock+look>met | #tick
3 mcu q long | q:worry | #tick
.@ninety ins tab static d1.35 | - | #ding
4 cam flee shake long | t1:run>r1~3.4, t2:run>r2~3.0, t3:run>r3~3.6, t4:run>r4~3.8, q:scared | !run
5 low renn orbit long f26 | t1:at>12/-3, t2:at>12/6, t3:at>-12/-1, t4:at>12/-7 | #tick
.@looked xcu renn static dutch long | renn:up | -
6 cam stop quake long | q:scared+headhold+look>met, renn:up | -
6+4.2 cam stare long | - | #tick
7 cam back long | renn:level+flat, q:shock+show+look>met | -
8 cu q long | q:drop+shock+tilt+look>renn | #tick
9 xcu renn static dutch long | renn:smug+level | #ding
10 cam calm long pull | q:sad+droop | #tick
11 low renn orbit- long f28 | renn:flat | #tick
`,
};
export default D;
