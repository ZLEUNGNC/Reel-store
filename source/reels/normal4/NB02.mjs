// NB02 larping Citadel: a packed Jubilee line carriage to Canary Wharf (silver poles, blue seats, the tunnel going past), a gym corner for "even in the gym".
// Two ways of looking: down the aisle, and straight across at the seats (the near wall is taken away). The advert panel by the doors turns into SimplyTK's OA screen.
import { PR, G, B, R, C, S, T, rod, sign, texq, block, N, rng, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const GYM = 24, SILVER = '#9aa1ad', SEAT = '#3b4a9c', WALL = '#dfe2e8';
const ME = 's4 h:slick/black l:char f:white';
const D = {};
D.NB02 = {
  mood: 'office', title: 'LARPING:\n*CITADEL*', music: 'tense*.7', look: { key: [1.2, 1.08, .96], sky: [.55, .56, .66], exp: 1.08 },
  end: { mode: 'oa', who: 'c,b', arm: ['droop', 'hips'], x: ['sad', 'smile'] },
  cast: {
    c: [`${ME} t:vest/char/white lan:royal/CITADEL firm:CITADEL mk:1.1`, 0, 0, 0, { to: 'cam' }],
    f: ['s2 h:bun/ginger t:sweater/mint l:navy lash f:white', -.95, -.15, 55, { to: 'c' }],
    b: ['s6 h:buzz/grey t:sweater/olive l:brown f:brown beard:grey w:1.2', 1.28, -1.0, -90, { base: 'sit', seat: .5, to: 'c' }],
    g: [`${ME} t:vest/char/white firm:CITADEL mk:1.1 l:char`, GYM, -.3, 25, { base: 'run', to: 'cam' }],
  },
  set(s) {
    const A = {
      zip: s.wt(2, 'Zipped'), chin: s.wt(2, 'chin'), gym: s.wt(2, 'Even'), which: s.wt(3, 'which'), chat: s.wt(5, "It's"), nobody: s.wt(5, "Nobody's"),
      lean: s.wt(6, 'leans'), sum: s.wt(7, 'thirty'), ans: s.wt(9, 'Fifteen'), plumb: s.wt(9, 'plumber'), test: s.wt(10) - .1, eighty: s.wt(10, 'Every'), prac: s.wt(11) - .1, firm: s.wt(11, 'firm'),
    };
    // ---------------- the carriage: floor, ribbed strip, ceiling with light bars
    s.add(B(4.2, .1, 16, '#4a4d57', 0, -.1, -2), B(1.3, .012, 16, '#63666f', 0, 0, -2, { cast: false }), ...N(30, i => B(1.3, .004, .04, '#3a3c45', 0, .012, -9.6 + i * .52, { cast: false })));
    s.add(B(4.2, .12, 16, '#c9cdd6', 0, 3.35, -2, { cast: false }), ...[-.9, .9].map(x => B(.22, .03, 15, '#fff6da!', x, 3.31, -2)));
    // the tunnel outside each window
    const tunnel = seed => (g, w, h, t) => { g.fillStyle = '#0c0f1c'; g.fillRect(0, 0, w, h); const r = rng('tun' + seed); for (let i = 0; i < 7; i++) { const y = r() * h, len = w * (.15 + r() * .4), x = ((r() * w * 3 + t * w * (1.3 + r())) % (w * 2)) - w * .5; g.fillStyle = ['#ffd98a', '#8fbfff', '#ffffff'][i % 3]; g.globalAlpha = .7; g.fillRect(x, y, len, h * .012); } g.globalAlpha = 1; };
    const win = (x, z, side) => G(B(.04, 1.02, 1.42, '#8a90a0', 0, -.04, 0), texq(1.3, .9, tunnel(z + side * 9), -side * .025, .47, 0, -side * PI / 2, { glow: 1, dyn: 1, res: 150 })).at(x, 1.28, z);
    const moq = (z, len, side) => { const g = G(B(.62, .14, len, SEAT, 0, .36, 0), B(.14, .62, len, SEAT, side * .34, .48, 0), B(.5, .36, len, '#2b2e3a', side * .08, 0, 0)); for (let i = 0; i < len / .36; i++) g.add(B(.016, .1, .1, ['#e2702d', '#e8e8f0', '#7a4fb0'][i % 3], side * .26, .68 + (i % 2) * .16, -len / 2 + .18 + i * .36, { cast: false })); return g.at(side * 1.36, 0, z); };
    const wall = side => {
      const g = G(B(.14, 3.45, 16, WALL, side * 2.02, -.1, -2), B(.05, .1, 16, SILVER, side * 1.94, 2.45, -2));
      for (const z of [-7.4, -5.6, -3.4, -1.7, 0]) g.add(win(side * 1.93, z, side));
      for (const [z, len] of [[-6.5, 3.2], [-2.6, 2.6], [.35, 1.5]]) g.add(moq(z, len, side));
      for (const z of [-4.55, -1.2, 1.2]) g.add(G(B(.62, .82, .03, '#bfe6ff@.28', 0, .5, 0, { cast: false }), rod([-side * .31, 0, 0], [-side * .31, 3.3, 0], .028, SILVER), B(.66, .05, .05, SILVER, 0, 1.32, 0)).at(side * 1.6, 0, z));
      return g;
    };
    const left = wall(-1), right = wall(1); s.add(left, right);
    const rails = [-1, 1].map(q => rod([q * 1.2, 2.55, -9], [q * 1.2, 2.55, 5], .028, '#e3b52e')); s.add(...rails);
    // the far end of the car: a door and the next-station board
    s.add(B(4.2, 3.4, .12, WALL, 0, 0, -9.9), B(1.1, 2.35, .06, '#b9bec9', 0, 0, -9.82), win(0, -9.75, 1).ry(PI / 2));
    const board = G(B(2.1, .5, .12, '#15161d', 0, -.25, 0), texq(2.0, .42, (g, w, h, t) => { g.fillStyle = '#0b0b10'; g.fillRect(0, 0, w, h); block(g, t % 4 < 2 ? 'JUBILEE LINE' : 'NEXT: CANARY WHARF', w * .03, h * .08, w * .94, h * .84, { font: 'Mono', c: '#ffb02e' }); }, 0, 0, .065, 0, { glow: 1, dyn: 1, res: 260 })).at(0, 2.82, -3.6); s.add(board);
    const pole = G(rod([0, 0, 0], [0, 3.35, 0], .032, SILVER), S(.05, SILVER, 0, 1.55, 0, 0)).at(.46, 0, .1); s.add(pole);
    // ---------------- the crowd
    const R_ = rng('nb2'), spec = i => `s${1 + Math.floor(R_() * 8)} h:${['crop', 'bob', 'mop', 'curly', 'side', 'pony'][i % 6]}/${['brown', 'black', 'blond', 'ginger', 'dark'][i % 5]} t:${['sweater', 'shirt', 'puffer', 'tee'][i % 4]}/${['rust', 'teal', 'wine', 'tan', 'forest', 'purple', 'slate'][i % 7]} l:${['navy', 'char', 'brown', 'black'][i % 4]}`;
    const far = [[-.75, -1.9], [.55, -2.4], [-.2, -3.2], [.85, -3.9], [-.9, -4.3], [.15, -5.0], [-.55, -6.1], [.6, -6.6], [-.1, -7.8], [.9, -8.3], [-1.0, -8.0]].map(([x, z], i) => s.extra(spec(i), x, z, (i % 3 - 1) * 40, { act: 'idle' }));
    const near = [[-1.25, 1.35, 30], [1.22, 1.5, -35]].map(([x, z, ry], i) => s.extra(spec(i + 11), x, z, ry, { act: 'idle' }));
    const leftSit = [-6.9, -5.9, -3.2, -2.2, .4].map((z, i) => s.extra(spec(i + 5), -1.28, z, 90, { act: 'sit' }));
    leftSit.forEach(m => m.visible = true);
    // ---------------- the gilet: a collar right up to the chin and a zip whose pull climbs
    const zips = ['c', 'g'].map(n => { const P = s.P[n], g = G(C(.13, .15, .17, '#2f323c', 0, .53, -.005, 9, { open: true }), B(.016, .5, .01, '#c9ccd4', 0, .06, .175), B(.04, .08, .016, '#f2f4f8', 0, 0, .188)); P.torso.add(g); return g.children[2]; });
    const collar = s.P.c.torso.children.at(-1).children[0];
    // the front closing over the shirt as the pull goes up
    const flaps = ['c', 'g'].map(n => { const m = B(.21, 1, .012, '#2f323c', 0, 0, .179, { cast: false }); s.P[n].torso.add(m); return m; });
    // ---------------- his phone, and the group chat, big
    const chat = (g, w, h, t) => {
      const u = w / 400; g.fillStyle = '#0f1620'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d2a3a'; g.fillRect(0, 0, w, 96 * u); g.textBaseline = 'middle'; g.textAlign = 'left';
      g.fillStyle = '#ffffff'; g.font = `${30 * u}px InterX`; g.fillText('UNI LADS', 30 * u, 38 * u); g.fillStyle = '#8fa3bd'; g.font = `${19 * u}px InterM`; g.fillText('14 members', 30 * u, 72 * u);
      [['yo', '09:02'], ['big day at the fund', '09:15'], ['markets mental today', '11:40'], ['anyone?', '14:03'], ['lads', '17:58']].forEach(([m, when], i) => { const y = (135 + i * 108) * u; g.font = `${28 * u}px InterM`; const bw = Math.max(g.measureText(m).width + 40 * u, 130 * u); rr(g, w - bw - 20 * u, y, bw, 84 * u, 20 * u); g.fillStyle = '#2f5bff'; g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.fillText(m, w - bw, y + 32 * u); g.fillStyle = '#cdd8ff'; g.font = `${16 * u}px InterM`; g.textAlign = 'right'; g.fillText(when + '  ✓', w - 34 * u, y + 66 * u); });
      if (t >= A.nobody) { g.textAlign = 'center'; g.fillStyle = '#ff5a5a'; g.font = `${38 * u}px InterX`; g.fillText('0 replies', w / 2, 715 * u); }
    };
    s.prop('ph', PR.phone(chat, 0, 0, 0, { h: .24, clock: undefined }), [0, -.06, .05, -.5, 0, 0]);
    const big = PR.phone(chat, 0, .86, 1.5, { h: 1.35, res: 520 }); s.add(big);
    // ---------------- the plumber's tools
    const plunger = G(C(.022, .022, .85, '#c9975a', 0, -.12, 0, 8), C(.05, .15, .13, '#b5283a', 0, .71, 0, 10)); s.prop('plunger', plunger, [0, 0, .02, 0, 0, 0]);
    const bag = G(R(.34, .26, .6, '#a5492a', 0, 0, 0, .05), T(.13, .018, '#1b1626', 0, .26, 0, 10, {}, PI).ry(PI / 2), rod([0, .2, -.15], [-.08, .56, -.28], .025, SILVER), T(.055, .022, SILVER, -.09, .6, -.29, 10, {}, PI * 1.5).ry(PI / 2), sign('PLUMB CO', .5, .14, { bg: '#f4f1ec', font: 'InterX', d: .005 }, -.175, .13, 0, -PI / 2)).at(.78, 0, -1.6); s.add(bag);
    // ---------------- the advert panel by the doors: an ad, then SimplyTK
    const SW = 1.9, SH = 2.45;
    const panel = texq(SW, SH, (g, W, H, t) => {
      if (t < A.test) { g.fillStyle = '#ffcf4a'; g.fillRect(0, 0, W, H); block(g, 'MIND\nTHE GAP', W * .08, H * .2, W * .84, H * .4, { font: 'Anton', c: '#1b1626' }); block(g, 'on your CV', W * .1, H * .66, W * .8, H * .1, { font: 'InterX', c: '#1b1626' }); return; }
      if (t < A.prac) return screen(g, W, H, 'oa', Math.max(0, t - A.eighty), { n0: 1, per: .9, clock: 480, rate: 1 });
      screen(g, W, H, 'firms', t - A.prac, { firm: 'Citadel' });
    }, 0, 0, 0, -PI / 2, { glow: 1, dyn: 1, res: 340 });
    const scr = G(B(.08, SH + .14, SW + .14, '#0e1330', .05, -SH / 2 - .07, 0), panel); scr.position.set(1.84, 2.02, 2.6); s.add(scr);
    // ---------------- the gym corner: treadmill, mirror, dumbbells
    s.add(PR.floor(10, 9, '#343843').at(GYM, 0, 1), PR.wall(10, 4.6, '#31584f', GYM, -2.6), B(3.4, 2.2, .04, '#9fc3d6', GYM - .2, .45, -2.5), ...[-1.1, .5].map(x => B(.1, 2.4, .01, '#d7edf6', GYM + x, .35, -2.46, { cast: false }).rz(-.5)));
    s.add(sign('GYM · 7 A.M.', 2.0, .4, { bg: '#1b1626', c: '#8fffc0', font: 'InterX', glow: 1 }, GYM - .1, 3.0, -2.45));
    s.add(G(R(.8, .14, 1.6, '#23252f', 0, -.14, 0, .04), B(.56, .012, 1.4, '#4d5564', 0, 0, 0), ...[-.4, .4].map(x => rod([x, 0, .6], [x, 1.05, .75], .035, SILVER)), rod([-.4, 1.05, .75], [.4, 1.05, .75], .035, SILVER), B(.5, .22, .06, '#15161d', 0, 1.06, .76)).at(GYM, .02, -.3).ry(.44));
    s.add(G(B(1.2, .08, .4, '#4d5564', 0, .5, 0), ...[-.55, .55].map(x => B(.07, .55, .36, '#4d5564', x, 0, 0)), ...N(3, i => PR.dbell(.36, '#2a54e8').at(-.38 + i * .38, .7, 0))).at(GYM - 1.45, 0, -1.6));
    const lifter = s.extra('s7 h:pony/black t:tee/rust l:shorts/black lash', GYM + 1.35, -1.5, -30, { act: 'idle' });
    // ---------------- cameras
    s.cam('aisle', [-.1, 1.85, 4.7], [0, 1.4, -.4], 36);
    s.cam('zip', [.2, 1.36, 3.0], [0, 1.34, 0], 34);
    s.cam('gym', [GYM + .5, 1.9, 4.6], [GYM, 1.3, -.5], 38);
    s.cam('fund', [.75, 1.85, 4.3], [-.45, 1.38, -.1], 37);
    s.cam('stare', [.55, 1.75, 2.5], [0, 1.5, .1], 34);
    s.cam('chat', [0, 1.62, 4.55], [0, 1.52, 1.5], 31);
    s.cam('bench', [-4.6, 1.85, -.45], [1.3, 1.1, -.5], 36);
    s.cam('lean', [-3.7, 1.75, .15], [1.3, 1.15, -.55], 36);
    s.cam('plumb', [-2.7, 1.55, -1.75], [1.2, 1.05, -1.1], 38);
    s.cam('scr', [-5.0, 1.6, 2.6], [1.84, 1.38, 2.6], 36);
    s.cam('scr2', [-4.85, 1.6, 2.6], [1.84, 1.42, 2.6], 36);
    s.mark('cSit', 1.28, 0, -90);
    return (t, c) => {
      const li = k => c.line(k);
      const side = t >= s.wt(6) - .1;                       // from line 6 on we look across the car
      left.visible = !side; leftSit.forEach(m => m.visible = !side);
      far.forEach(m => m.visible = !side || m.position.x > .5);
      near.forEach(m => m.visible = !side && t < A.chat - .1);
      s.P.f.root.visible = !side && t < s.wt(5) - .1;
      board.visible = !side && t > s.u[1].s; pole.visible = !side;
      rails[0].visible = !side; rails[1].visible = t < A.test;
      s.p.plunger.visible = t >= A.plumb - .1; s.p.ph.visible = t >= s.wt(5) - .1;
      // the sway of the train
      far.forEach((m, i) => m.rotation.z = .02 * sin(t * 2.2 + i * .3));
      // the zip goes up as he is described
      const up = eio((t - A.zip) / Math.max(.4, A.chin - A.zip)); zips[0].position.y = .08 + .56 * up; zips[1].position.y = .64;
      flaps.forEach((m, i) => { const h = i ? .38 : Math.max(.001, zips[0].position.y - .26); m.scale.y = h; m.position.y = .26; m.visible = i > 0 || up > .02; });
      collar.visible = up > .85 || t < s.wt(2) - .1;
      // the next man leans across
      const k = eio((t - A.lean) / .6) * (t < A.plumb ? 1 : 0); if (side) s.P.b.torso.rotation.z = -.42 * k;
      big.visible = t >= A.chat - .1 && t < s.wt(6) - .1;
      scr.visible = !(big.visible || t < A.gym);
      lifter.visible = true;
    };
  },
  shots: `
1 cam aisle push long | c:smug, f:smile | #rumble:.5 ; #ding
2 cam zip push long | c:proud+chinup | #swoop@Zipped
.@Even cam gym long | g:focus | #thud:.5@gym
3 cam fund push long | c:smug+talk1, f:think | pop:SO WHERE DO YOU WORK?~white~330@Say^2 ; pop:WHICH FUND?~yellow~330@which
4 cu c push long | c:sus+look>right+stop | #tick
5 cam stare push long | c:focus+hold=ph+read | #tick ; #tick@market
.@It's cam chat push long | c:worry+drop | #pop ; #wah:.5@Nobody's
6 cam bench long | c:at>cSit+sit=.5+hold=ph+read+neutral, b:smile+look>c | #squeak@leans
7 cam lean push long | c:at>cSit+look>b+drop+worry, b:smile+talk1 | pop:37 × 43~yellow~300@thirty
8 cu c push long | c:at>cSit+nerv+look>b | #wah:.4
9 cam lean long | c:at>cSit+shock+look>b, b:smug+talk1 | pop:1591~green~300@Fifteen
.@plumber cam plumb push long | b:proud+hold=plunger+show+look>cam | #ding ; #pop
10 cam scr long | - | #tick ; #tick@Every ; #clock@timed
11 cam scr2 push long | - | #ding@SimplyTK
`,
};
export default D;
