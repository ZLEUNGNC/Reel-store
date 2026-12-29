// RN16: a glass McKinsey meeting room high above the city. Renn nods: one clap rings out and every window in the street goes, near to far. Then the projector gives up.
import { PR, G, B, R, C, S, T, Q, sign, block, texq, N, sin, cos, PI, TAU, cl, lerp, eio, eo, rng } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const GZ = -2.8, LOW_Y = -16;
const D = {};
D.RN16 = {
  mood: 'cool', look: { bgt: [.30, .50, .86], bgb: [.86, .92, .98] }, apron: false,
  title: 'NEVER ASK RENN\nTO *CLAP*', music: 'lofi*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.5, 3: 0.5, 4: 1.3, 5: 1.3, 6: 1.1, 7: 1, 8: 4, 9: 0.9, 10: 1.3, 11: 2, 12: 0.6 },
  end: { mode: 'hire', who: 'renn,p', arm: ['inpockets', 'clap'], x: ['smug', 'shock'] }, stk: { q: 'Present your recommendation.' },
  cast: {
    renn: [RENN, .35, 1.35, -8, { arm: 'inpockets', x: 'flat' }],
    p: ['s8 h:bob/blond t:suit/black/white l:black f:black lash lips:red ear:gold firm:MCKINSEY', 1.55, -1.25, -30, { to: 'renn' }],
    c1: ['s2 h:side/black t:suit/navy/white l:navy tie:sky firm:MCKINSEY', -2.35, -1.2, 25, { to: 'p', seat: .48, base: 'sit' }],
    c2: ['s6 h:afro/black t:shirt/white l:char tie:navy firm:MCKINSEY', -1.35, -1.25, 30, { to: 'p', seat: .48, base: 'sit' }],
    c3: ['s1 h:pony/ginger t:turtle/teal l:black lash g firm:MCKINSEY', -.35, -1.2, 35, { to: 'p', seat: .48, base: 'sit' }],
  },
  set(s) {
    // the room: dark timber floor, a long white table, the glass wall
    s.add(B(9.6, .25, 13, '#6a5446', 0, -.25, GZ + 6.5), ...N(8, i => B(.014, .008, 13, '#574437', -4.2 + i * 1.2, 0, GZ + 6.5)), B(9.6, .5, .3, '#20283c', 0, -.75, GZ - .1));
    for (const q of [-1, 1]) s.add(B(.16, 5.4, 6.6, '#e6e9f0', q * 4.6, 0, GZ + 3.3), B(.2, .16, 6.6, '#2b3450', q * 4.56, 0, GZ + 3.3));
    s.add(...N(7, i => B(.08, 5.4, .1, '#2b3450', -4.56 + i * 1.52, 0, GZ)), B(9.3, .1, .12, '#2b3450', 0, 0, GZ), B(9.3, .1, .12, '#2b3450', 0, 3.3, GZ), B(9.3, .14, .14, '#2b3450', 0, 5.3, GZ));
    s.add(sign('McKINSEY & COMPANY', 2.6, .42, { bg: '#051c2c', c: '#ffffff', font: 'Serif' }, -1.55, 3.62, GZ + .12));
    s.add(R(3.3, .08, .95, '#f1efe9', -1.3, .7, -.5, .03), ...[-2.6, 0].map(x => B(.14, .7, .7, '#8a8f9c', x, 0, -.5)));
    s.add(...[-2.35, -1.35, -.35].map((x, i) => PR.swivel(x, [-1.2, -1.25, -1.2][i], { c: '#23304f', ry: [.4, .5, .6][i] })));
    s.add(...[-2.3, -1.3, -.4].flatMap((x, i) => [B(.24, .012, .32, '#fffdf7', x, .78, -.35), PR.mug(x + .28, .78, -.2, { c: '#051c2c' })]), PR.plant(-3.9, -1.9, { h: 1.6, seed: 5 }), PR.plant(3.9, -1.7, { h: 1.3, seed: 8 }));
    // projector screen and projector
    const scr = G(B(1.7, 1.25, .06, '#23252f', 0, -.625, 0), C(.04, .04, 1.1, '#8a8d96', 0, -1.7, -.02), B(.8, .05, .4, '#23252f', 0, -1.72, 0)); scr.position.set(2.55, 1.75, -1.95); scr.rotation.y = -.32;
    const live = texq(1.6, 1.15, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = '#051c2c'; g.fillRect(0, 0, W, H * .26); block(g, 'THE PLAN', W * .06, H * .03, W * .88, H * .2, { font: 'Serif', c: '#ffffff' }); ['#9fc3ee', '#6da0e2', '#2f7de1', '#051c2c'].forEach((c, i) => { g.fillStyle = c; g.fillRect(W * (.12 + i * .2), H * (.82 - i * .14), W * .14, H * (.08 + i * .14)); }); block(g, 'SLIDE 94 OF 94', W * .1, H * .91, W * .8, H * .07, { font: 'InterB', c: '#51607a' }); }, 0, 0, .034, 0, { glow: 1, res: 420 });
    const black = texq(1.6, 1.15, (g, W, H) => { g.fillStyle = '#0a0b10'; g.fillRect(0, 0, W, H); }, 0, 0, .036, 0, { res: 40 }); scr.add(live, black); s.prop('scr', scr);
    const lens = S(.05, '#fff7c8!', .2, .08, -.02, 1), proj = G(R(.46, .18, .36, '#c9ccd8', 0, 0, 0, .05), C(.075, .075, .08, '#23252f', .2, .02, 0, 12).rz(-PI / 2).at(.21, .08, 0), lens); proj.position.set(.05, .78, -.55); proj.rotation.y = .7; s.prop('proj', proj);
    const smoke = PR.puff(10, .2, '#4a4c58', { up: .9, sc: .12, sp: .6, seed: 'pj' }); smoke.position.set(.05, 1.0, -.55); smoke.visible = false; s.add(smoke);
    const zaps = N(8, i => { const m = S(.035, '#ffe14a!', 0, 0, 0, 0); m.visible = false; s.add(m); return m; });
    // the street below and the towers across it
    s.add(B(70, .2, 60, '#8b919e', 0, LOW_Y - .2, -30), B(6, .05, 60, '#3d4250', 0, LOW_Y, -30), ...N(20, i => B(.16, .02, 1.4, '#f4f1ec', 0, LOW_Y + .05, -4 - i * 2.8)));
    const panes = [], rr = rng('rn16');
    const tower = (x, z, w, top, col, ry = 0) => {
      const g = G(B(w, top - LOW_Y, 2.4, col, 0, LOW_Y, -1.2), B(w + .2, .25, 2.6, '#2b3450', 0, top, -1.2)); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); g.updateMatrixWorld(true);
      const cols = Math.floor(w / .95), cw = w / cols;
      for (let y = top - 1.0; y > -9; y -= 1.05) for (let i = 0; i < cols; i++) {
        const px = -w / 2 + (i + .5) * cw; g.add(B(cw * .72, .72, .03, '#141826', px, y, .02, { cast: false }));
        const glass = G(B(cw * .72, .72, .03, rr() < .2 ? '#eaf8ff' : '#8fd0f2', 0, 0, 0, { cast: false }), B(cw * .1, .5, .012, '#e8f8ff', -cw * .18, .12, .025, { cast: false }).rz(-.35)); glass.position.set(px, y, .06); g.add(glass);
        const bits = N(2, k => { const m = B(.2 + rr() * .2, .24 + rr() * .2, .02, '#cdeeff', 0, 0, 0, { cast: false }); m.visible = false; g.add(m); return { m, vx: (rr() - .5) * 2, vy: rr() * 1.6, vz: .6 + rr() * 1.8, w: rr() * 9 }; });
        const wp = g.localToWorld(glass.position.clone()); panes.push({ glass, bits, x: px, y, d: Math.hypot(wp.x, wp.z - 1.3) });
      }
    };
    tower(-7.2, -11, 4.2, 6.5, '#d9cbb6', .28); tower(6.6, -10, 3.8, 4.4, '#b7c2d6', -.3); tower(-2.3, -19, 4.4, 8.8, '#c98f78', .05); tower(3.6, -23, 4.6, 11, '#d5d9e3', -.08); tower(-10, -24, 4.6, 9.5, '#9fb0c8', .25); tower(11, -20, 4.6, 8, '#d9b98f', -.3); tower(.6, -34, 5, 14, '#aab6cc'); tower(-7, -37, 5, 11, '#c9a99a', .15); tower(9.5, -35, 5, 12.5, '#cfc6b6', -.15);
    // the room's own panes
    const own = N(6, i => { const x = -3.8 + i * 1.52; const whole = G(Q(1.42, 3.2, '#bfe3f4@.14', x, 1.7, GZ - .02), Q(.09, 2.2, '#ffffff@.35', x - .3, 1.9, GZ).rz(-.5)); s.add(whole); const bits = N(16, k => { const m = poly3(rr); m.visible = false; s.add(m); return { m, x: x + (rr() - .5) * 1.3, y: .3 + rr() * 2.9, vx: (rr() - .5) * 1.4, vy: rr() * 1.2, vz: -.6 - rr() * 1.8, w: rr() * 9 }; }); return { whole, bits, d: Math.abs(x) * .05 }; });
    function poly3(r) { return B(.1 + r() * .2, .1 + r() * .22, .012, '#d9f4ff', 0, 0, 0, { cast: false }); }
    // the clap itself
    const rings = N(3, i => { const m = T(1, .035, '#ffffff!', 0, 0, 0, 40); const g = G(m.rx(PI / 2)); g.position.set(.35, 1.15 + i * .02, 1.35); g.visible = false; s.add(g); return g; });
    s.cams.est = { eye: [.6, 2.3, 8.4], look: [0, 1.75, -2], fov: 46 };
    s.cams.slides = { eye: [.4, 1.9, 3.6], look: [1.95, 1.4, -1.7], fov: 40 };
    s.cams.claps = { eye: [.9, 2.0, 4.0], look: [-.75, 1.15, -.6], fov: 42 };
    s.cams.ring = { eye: [-.4, 3.6, 8.2], look: [0, 1.3, -1.5], fov: 48 };
    s.cams.street = { eye: [0, 2.3, -.9], look: [0, 1.9, -16], fov: 62 };
    s.cams.outer = { eye: [-.6, 4.6, -4.2], look: [.4, 1.2, -24], fov: 62 };
    s.cams.proj = { eye: [-.55, 1.6, 2.0], look: [1.1, 1.25, -1.1], fov: 40 };
    s.cams.after = { eye: [-.3, 1.6, 7.8], look: [0, 1.6, -3], fov: 46 };
    return (t, c) => {
      const clap = c.cue('clap'); rings.forEach((g, i) => { const k = clap - i * .3; g.visible = clap >= 0 && k > 0 && k < 1.5; if (g.visible) { const r = .35 + k * 6; g.scale.set(r, 1, r); } });
      const q = c.cue('smash');
      own.forEach(o => { const d = q - o.d; o.whole.visible = q < 0 || d < 0; o.bits.forEach(b => { b.m.visible = d >= 0 && d < 2.4; if (!b.m.visible) return; b.m.position.set(b.x + b.vx * d, b.y + b.vy * d - 3.6 * d * d, GZ + b.vz * d); b.m.rotation.set(d * b.w, d * b.w * .6, d * 3); }); });
      panes.forEach(o => { const d = q < 0 ? -1 : q - .25 - (o.d - 8) * .075; o.glass.visible = d < 0; o.bits.forEach(b => { b.m.visible = d >= 0 && d < 1.9; if (!b.m.visible) return; b.m.position.set(o.x + b.vx * d, o.y + .3 + b.vy * d - 4 * d * d, .2 + b.vz * d); b.m.rotation.set(d * b.w, d * 2, d * b.w * .5); }); });
      const dead = c.cue('dead'); const flick = dead >= 0 && dead < .5 && sin(dead * 50) > 0; live.visible = dead < 0 || flick; black.visible = !live.visible; lens.visible = dead < 0 || flick;
      smoke.visible = dead >= .3; if (smoke.visible) smoke.run(t);
      zaps.forEach((m, i) => { m.visible = dead >= 0 && dead < .8; if (m.visible) { const a = i / 8 * TAU; m.position.set(.05 + cos(a) * dead * .8, 1.0 + sin(a * 2) * .3 + dead * .6 - dead * dead, -.55 + sin(a) * dead * .8); } });
      const p = s.P.renn; p.straw.rotation.x = clap >= 0 && clap < .8 ? -.14 * sin(clap * 18) * (1 - clap / .8) : 0;
    };
  },
  shots: `
1 cam est push long | - | #wind:.4
2 cam slides push long | p:present+smile | #click
3 cam claps long | c1&c2&c3:clap+happy, p:proud | #clap ; #clap@+.7 ; #clap@+1.3
4 mcu p long | p:sus+cross, c1&c2&c3:rest+sus+look>renn
5+-1.1 low renn orbit long f26 | renn:flat | #tick
.@nodded xcu renn static dutch long | renn:nod+smug | #thud
6 cam ring long | c1&c2&c3:shock | !clap@clap ; #clap@clap ; #boom@clap ; #whoosh@clap
7 cam street quake long | - | !smash@window ; #crash@window ; #crash@+1.1 ; #spark@+1.6 ; #crash@+2.1
7@end+1.1 cam outer long | - | #crash ; #rumble
8 cam proj push long | p:shock, c1&c2&c3:shock+headhold | !dead@off ; #zap@off ; #flatline:.5@+1.2
9 mcu p long | p:worry+shrug | #wind:.4
10+-1.2 low renn orbit- long f28 | renn:smug | #ding
12 cam after pull long | p:tired+droop, c1&c2&c3:dead+rest | #wind:.4
`,
};
export default D;
