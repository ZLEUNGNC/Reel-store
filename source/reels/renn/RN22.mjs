// RN22: a duel ring on a hilltop, the 1v1 screen between the fighters. Two challengers leave; the third comes up from behind the mountain.
import { PR, U, G, B, R, C, S, T, D, sign, texq, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const BZ = -36, BS = 12;   // the boss: depth and size
const OR = '#f0562a', NV = '#15233f';
const D22 = {};
D22.RN22 = {
  mood: 'dawn', look: { sun: [.6, .6, .7], key: [1.35, 1.02, .82], sky: [.50, .48, .68], ground: [.32, .28, .30], bgt: [.24, .28, .58], bgb: [1, .66, .52] },
  title: 'NEVER *1V1*\nHIM', music: 'lofi*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn',
  gap: { 2: .6, 3: .5, 4: .5, 5: .5, 6: 1.2, 7: .6, 8: 1.4, 9: 3, 10: 1.3, 11: 1.2, 12: 4, 13: .5 },
  end: { mode: '1v1', who: 'renn,a', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { s: [41, 80], names: ['You', 'Renn'] },
  cast: {
    renn: [RENN, 1.2, .5, -18, { arm: 'inpockets', x: 'flat' }],
    a: ['s2 h:mop/ginger t:shirt/white tie:#f0562a l:navy f:black firm:OPTIVER', -1.2, .5, 24, { to: 'renn' }],
    b: ['s5 h:curly/black t:hoodie/#6a3fa0 l:char f:white g', -3.6, -.4, 40, { to: 'renn' }],
    boss: ['s3 h:crop/black t:shirt/#343a4c l:#23262f f:black beard:#8e2b22', .4, BZ, 0, { to: 'renn', y: -26 }],
  },
  set(s) {
    // the hilltop: grass, a round stone ring, low standing stones, hills falling away
    s.add(PR.floor(80, 90, '#6f8a4a').at(0, 0, -20));
    s.add(C(4.6, 4.8, .012, '#8d8794', 0, 0, -.6, 40), T(4.3, .06, '#d9a92f', 0, .02, -.6, 48).rx(PI / 2), T(2.1, .03, '#6a6474', 0, .016, -.6, 40).rx(PI / 2));
    s.add(...N(11, i => { const a = PI * (.08 + i * .084) + PI, x = cos(a) * 5.4, z = sin(a) * 4.6 - .6; return abs(x) < 1.6 ? null : G(R(.55, .9 + (i * 7 % 5) * .18, .4, '#79737f', 0, 0, 0, .1), R(.6, .12, .45, '#8d8794', 0, .9 + (i * 7 % 5) * .18, 0, .04)).at(x, 0, z).ry(-a); }));
    // banners on poles, Optiver orange
    const frame = G(); s.add(frame); for (const q of [-1, 1]) frame.add(C(.07, .09, 7.4, '#3a2c28', q * 3.0, 0, -3.8, 10), S(.14, '#d9a92f', q * 3.0, 7.45, -3.8, 1));
    const ban = [-1, 1].map(q => { const b = G(B(.86, 2.3, .05, OR, 0, -2.3, 0), texq(.8, .5, (g, w, h) => { g.fillStyle = '#fff'; g.font = `${h * .5}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OPTIVER', w / 2, h / 2, w * .95); }, 0, -.7, .04, 0, { cut: true, res: 300 }), poly([[-.43, 0], [.43, 0], [0, -.45]], .05, OR, 0, -2.3, 0)).at(q * 3.55, 5.6, -3.8); s.add(b); return b; });
    const vs = sign('VS', 2.2, 1.0, { bg: NV, c: '#ffd23f', font: 'Anton', d: .14, b: .06, bc: '#ffd23f', res: 240, glow: 1 }, 0, 7.0, -3.8); s.add(vs); frame.add(B(6, .07, .07, '#3a2c28', 0, 7.5, -3.8), ...[-.9, .9].map(x => B(.03, .5, .03, '#3a2c28', x, 7.0, -3.8)));
    // braziers
    const fires = [-1, 1].map(q => { const f = PR.flame(.55); f.position.set(q * 2.5, .75, -2.2); s.add(C(.1, .22, .7, '#2a2b33', q * 2.5, 0, -2.2, 10), C(.3, .18, .18, '#3a3a46', q * 2.5, .62, -2.2, 14), f); return f; });
    // the 1v1 screen
    const SW = 3.6, SH = 4.32, A = {};
    const who = (g, w, h, name, sc, t0, t) => U.screen(g, w, h, '1v1', Math.max(0, t - t0), { s: sc, names: [name, t >= A.in ? 'Renn' : '???'], game: 'Mental Maths · one ranked run each', d: .9 });
    const run = (g, w, h, t) => U.screen(g, w, h, 'oa', t, { lab: "Renn's 1v1 run", title: 'Mental Maths', per: .45, n0: 1, of: 40, clock: 45, rate: 1 });
    const draw = (g, w, h, t) => {
      if (t >= A.r3) return who(g, w, h, 'Boss', [52, 80], A.r3, t);
      if (t >= A.p3) return who(g, w, h, 'Boss', [0, 0], t, t);
      if (t >= A.r2) return who(g, w, h, 'Two', [38, 80], A.r2, t);
      if (t >= A.p2) return who(g, w, h, 'Two', [0, 0], t, t);
      if (t >= A.r1) return who(g, w, h, 'One', [27, 80], A.r1, t);
      if (t >= A.run) return run(g, w, h, t - A.run + .3);
      return who(g, w, h, t >= A.a ? 'One' : '???', [0, 0], t, t);
    };
    const scr = G(R(SW + .22, SH + .22, .18, NV, 0, -.11, 0, .08), texq(SW, SH, draw, 0, SH / 2, .1, 0, { glow: 1, dyn: 1, res: 160 })); scr.position.set(0, 1.95, -3.5); s.prop('scr', scr);
    scr.add(...[-1.4, 1.4].map(x => B(.18, 1.95, .18, '#3a2c28', x, -1.95, -.05)));
    // the mountain the boss comes over, and the range behind
    s.add(PR.mount(-1.5, -26, { r: 10, h: 8, c: '#5f5a80', n: 7 }), PR.mount(8.5, -27, { r: 7, h: 5.5, c: '#6d6890', n: 6 }), PR.mount(-12, -30, { r: 9, h: 7, c: '#6d6890', n: 6 }), PR.mount(18, -40, { r: 12, h: 9, c: '#7b759c', n: 7 }), PR.mount(-24, -44, { r: 13, h: 10, c: '#7b759c', n: 7 }));
    // the boss's armour
    const P = s.P.boss, iron = '#5a6078', gold = '#d9a92f';
    P.torso.add(R(.56, .5, .34, iron, 0, .05, 0, .09), R(.6, .09, .37, gold, 0, .05, 0, .03), S(.075, '#ff4030!', 0, .36, .19, 1), T(.1, .018, gold, 0, .36, .185, 14),
      ...[-1, 1].map(q => G(S(.19, iron, 0, 0, 0, 1), T(.17, .022, gold, 0, -.02, 0, 16).rx(PI / 2), C(0, .06, .2, gold, 0, .14, 0, 6)).at(q * .33, .5, 0)));
    P.head.add(S(.29, iron, 0, .1, -.03, 2).sc(1, .8, 1), T(.27, .028, gold, 0, .12, -.02, 20).rx(PI / 2), ...[-1, 1].map(q => G(C(.05, .075, .24, '#efe4cf', 0, 0, 0, 8), C(0, .05, .22, '#efe4cf', 0, .22, 0, 8).rz(q * -.3)).at(q * .24, .18, -.02).rz(q * -.75)), ...[-1, 1].map(q => S(.022, '#ff5a30!', q * .085, .0, .222, 0)));
    // the suitcase, the signpost, and dust for the big arrivals
    const bag = G(R(.62, .46, .22, '#a5603a', 0, 0, 0, .06), B(.64, .05, .235, '#5c361c', 0, .2, 0), T(.09, .02, '#2a2b33', 0, .5, 0, 12), texq(.22, .14, (g, w, h) => { g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h); g.fillStyle = NV; g.font = `${h * .6}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BYE', w / 2, h / 2); }, .12, .12, .117, 0, { res: 500 })); s.add(bag);
    const post = G(C(.05, .06, 1.9, '#5c4030'), sign('← ANOTHER\nCOUNTRY', 1.25, .6, { bg: '#f4ead2', font: 'InterX', d: .06, res: 340 }, 0, 1.75, .06)).at(-2.75, 0, -1.3); s.add(post);
    const dust = [-6, -2, 2, 6].map((x, i) => { const d = PR.puff(14, 2.2, '#e8d0c0', { up: 2, sc: .9, sp: .55, seed: 'b' + i }); d.position.set(x - .5, 6, -27); s.add(d); return d; });
    const thud = [-4, -1.5, 1.5, 4].map((x, i) => { const d = PR.puff(14, 1.6, '#e8d0c0', { up: 1.4, sc: .7, sp: .6, seed: 'k' + i }); d.position.set(x, .3, -10); s.add(d); return d; });
    const wave = T(1, .05, '#ffe9b0!', 0, .06, -.6, 56).rx(PI / 2); s.add(wave);
    A.a = s.wt(3); A.run = s.wt(4); A.r1 = s.wt(5, 'saw'); A.p2 = s.wt(6); A.r2 = s.wt(7, 'saw'); A.p3 = s.wt(9); A.r3 = s.wt(11, 'played'); A.in = s.wt(4) - .07;   // he isn't there at all until his line
    const come = s.wt(8, 'third'), big = s.wt(8, 'mountain') + .3, knee = s.wt(11, 'asked'), gone = s.wt(7, 'moved'), inn = s.wt(5, 'off', 1, 'e') + .2;
    s.mark('aoff', -5.2, -1.2, -90); s.mark('bin', -1.2, .5, 26); s.mark('boff', -4.6, -1.5, -90);
    s.cams.est = { eye: [1.4, 2.6, 13], look: [0, 3.7, -4], fov: 42, deep: 60 };
    s.cams.line = { eye: [-2.3, 1.9, 9.6], look: [-2.3, 2.0, -.6], fov: 40, deep: 40 };
    s.cams.duel = { eye: [0, 1.8, 9], look: [0, 3.05, -3.5], fov: 38, deep: 40 };
    s.cams.scr = { eye: [-.5, 2.2, 5.4], look: [0, 3.75, -3.5], fov: 39, deep: 40 };
    s.cams.off = { eye: [-1.2, 2.1, 8.2], look: [-2.4, 1.45, -.8], fov: 40, deep: 40 };
    s.cams.boss = (t, lt, k) => ({ eye: [0, 1.0, 9.5], look: [0, lerp(8.5, 10.8, eio(k)), -34], fov: 50, deep: 120 });
    s.cams.bosslow = { eye: [2.6, .7, 7], look: [-.2, 10, -34], fov: 46, deep: 120 };
    s.cams.kneel = (t, lt, k) => ({ eye: [lerp(-3.6, -1.6, eio(k)), 2.4, 12.5], look: [.2, 5.4, -13], fov: 50, deep: 120 });
    const base = { bgt: s.lk.bgt, bgb: s.lk.bgb, key: s.lk.key }, dark = { bgt: [.10, .05, .20], bgb: [.75, .24, .20], key: [1.25, .76, .62] };
    return (t, c) => {
      s.P.renn.root.visible = t >= A.in && !(t >= s.wt(9) - .07 && t < s.wt(10) - .07);   // and not peeping in at the edge of the boss's close shot
      fires.forEach((f, i) => f.flick(t + i)); ban.forEach((b, i) => b.rotation.x = .08 * sin(t * 2 + i * 2) + (t > big && t < big + 2 ? .25 * sin(t * 14) : 0));
      // the sky goes dark as he comes, and warms again once he is on his knee
      const d = eio((t - come + .3) / 1.6) * (1 - .7 * eio((t - knee - .5) / 2)); for (const k in base) s.lk[k] = base[k].map((v, i) => lerp(v, dark[k][i], d));
      // the screen sinks away while he rises, so nothing stands in front of him
      const hide = (t >= come - .25 && t < A.r3 - .5) || t >= knee - .1; scr.visible = !hide; vs.visible = t < come - .25; post.visible = t >= s.wt(7) && t < come;
      // up from behind the mountain; then down in front of it, on one knee
      const rise = eo((t - come) / (big - come + .5)); P.root.visible = t >= come - .1; frame.visible = t < come - .25;
      if (t < knee) { P.root.scale.setScalar(BS); P.root.position.set(.4, lerp(-26, -1.2, rise), BZ); }
      else { P.root.scale.setScalar(8.5); P.root.position.set(-.6, lerp(3.5, 0, cl((t - knee) / .35) ** 2), -13); P.root.rotation.y = .95;   // side on, so the knee reads; head down
        const k = eio((t - knee - .3) / .7); P.torso.rotation.x = .3 * k; P.head.rotation.x += .38 * k; }
      const hit = t - knee - .35; thud.forEach(o => { o.visible = hit >= 0 && hit < 2.5; o.run(hit); });
      // suitcase goes where the second one goes
      const b = s.P.b; bag.visible = t >= gone - .1 && t < come; bag.position.set(b.root.position.x + .42, .3 + .03 * abs(sin(t * 7)), b.root.position.z + .12);
      s.P.a.root.visible = t < A.p2 + .9; s.P.b.root.visible = t < come;
      const q = c.cue('quake'); dust.forEach(o => { o.visible = q >= 0 && q < 4; o.run(q); });
      const w = c.cue('knee'); wave.visible = w >= 0 && w < 1.6; if (wave.visible) { const r = 1 + w * 12; wave.scale.set(r, r, 1); }
      const p = s.P.renn; p.straw.rotation.x = w >= 0 && w < .9 ? -.12 * sin(w * 17) * (1 - w / .9) : 0;
    };
  },
  shots: `
1 cam est push long | a:hips+smug | #wind:.6
2 cam line long | a:smug+cross, b:smile+hips | pop:3 TRIED~yellow~430@Three ; #ding@Three
3 cam duel long | a:point>renn+smug | #whoosh
4 low renn orbit long f26 | renn:flat | #tick
.@Hands cam scr push long | - | #tick
5 cam duel long | a:shock+headhold | #ding@saw
.@logged mcu a push long | a:sad+facepalm | pop:LOGGED OFF~red~430 ; #wah:.6
.@off cam off long | a:droop+sad+walk>aoff~2.2 | #slidedown:.6
6 cam duel long | b:walk>bin~2.6+smug | #swoop
.@practising cam scr long | b:point>renn+proud | #tick
7 cam duel long | b:shock+gasp | #ding@saw ; #wah:.6@saw
.@moved cam off long | b:sad+walk>boff~1.5 | #slide:.5
8 cam boss long | b:shock | #rumble@third ; #boom@mountain ; !quake@third ; #horn@mountain
9 cam bosslow push long | boss:proud+cross | #mogged
10 xcu renn static dutch long | renn:flat | #ding
11 cam duel long | boss:sus | #ding@run
.@asked cam kneel shake long | boss:kneel+worry+rest | !knee ; !quake ; #boom ; #crash ; #rumble
.@end+2.2 low renn orbit- long f28 | renn:smug | #wind:.6
12 cam kneel long | - | #tick
13 low renn orbit long f24 dutch- | renn:smug | #tick
`,
};
export default D22;
