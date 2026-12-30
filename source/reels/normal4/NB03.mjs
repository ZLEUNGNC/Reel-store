// NB03: larping Goldman in a gym. "On a call" between sets; the gym's big screen is the CV rater.
import { PR, G, B, R, C, S, T, sign, texq, block, held, stkLogo, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const TX = 3.9, TZ = -.5, SW = 1.7, SH = 1.87, SY = .78;   // the big screen on its wheeled stand
const D = {};
D.NB03 = {
  mood: 'office', look: { key: [1.22, 1.08, .94], sky: [.50, .52, .62], ground: [.30, .26, .28] },
  title: 'LARPING:\n*GOLDMAN SACHS*', music: 'trap*.8',
  end: { mode: 'cv', who: 'g,pt', arm: ['call', 'cross'], x: ['smug', 'flat'] }, stk: { from: 41, to: 88, lines: ['Say "passionate" once', 'Add a number', 'Lead with a verb'] },
  cast: {
    g: ['s2 h:slick/brown t:tee/slate l:shorts/black f:white lan:royal/GOLDMAN_SACHS hat:cap/navy/GOLDMAN_SACHS ear:white', 0, .25, 8, { base: 'sit', seat: .5, to: 'cam' }],
    pt: ['s5 h:buzz/black t:tee/rust l:char f:white w:1.3 beard:black', -2.3, -.5, 35, { arm: 'rest' }],
  },
  set(s) {
    // rubber floor in squares, brick wall, a long mirror, a red lifting platform
    s.add(PR.floor(20, 12, '#343843'), ...N(17, i => B(.02, .004, 12, '#23262f', -8 + i, 0, 0, { cast: false })), ...N(11, i => B(20, .004, .02, '#23262f', 0, 0, -5 + i, { cast: false })));
    s.add(PR.wall(14, 5.2, '#8d4a3c', 0, -3), ...N(22, i => B(14, .016, .01, '#74392d', 0, .15 + i * .23, -2.935, { cast: false })));
    s.add(B(6.4, 2.2, .05, '#2b2f3a', -.4, .35, -2.9), B(6.2, 2.0, .02, '#9fc3d6', -.4, .45, -2.86), ...[-2.6, -.4, 1.8].map(x => B(.04, 2.0, .02, '#6f93a8', x, .45, -2.84)), ...[-1.9, .9].map(x => B(.12, 2.3, .005, '#c9e2ee', x, .3, -2.835, { cast: false }).rz(-.5)));
    s.add(sign('NO DAYS OFF', 2.4, .42, { bg: '#1b1626', c: '#ffd23f', font: 'InterX', d: .06 }, -.4, 2.95, -2.88));
    s.add(B(2.6, .05, 2.0, '#a5492a', 0, 0, .1), B(2.2, .056, 1.7, '#c85a38', 0, 0, .1));
    // the bench he sits on
    s.add(R(1.35, .11, .46, '#1f2128', 0, .4, .1, .05), ...[-.52, .52].map(x => G(B(.09, .4, .09, '#c9ccd4'), B(.12, .05, .6, '#c9ccd4')).at(x, 0, .1)));
    // squat rack behind, dumbbell rack, loose plates, kettlebells
    s.add(...[-.72, .72].map(x => B(.09, 2.5, .09, '#e3a12e', x, 0, -1.3)), B(1.55, .09, .09, '#e3a12e', 0, 2.45, -1.3), C(.022, .022, 2.3, '#c9ccd4', 0, 0, 0, 8).rz(PI / 2).at(1.15, 1.5, -1.22));
    for (const q of [-1, 1]) s.add(...N(2, i => C(.3 - i * .07, .3 - i * .07, .08, i ? '#2a54e8' : '#1e1e26', 0, 0, 0, 16).rz(PI / 2).at(q * (.9 + i * .09) + .04, 1.5, -1.22)));
    s.add(G(B(1.9, .08, .45, '#4d5564', 0, .45, 0), B(1.9, .08, .45, '#4d5564', 0, .9, 0), ...[-.9, .9].map(x => B(.07, .95, .4, '#4d5564', x, 0, 0)), ...N(4, i => PR.dbell(.34, '#1e1e26').at(-.68 + i * .45, .65, 0)), ...N(4, i => PR.dbell(.4, '#2a54e8').at(-.68 + i * .45, 1.11, 0))).at(2.1, 0, -2.5));
    s.add(...[[-1.5, .75], [1.45, -.45]].map(([x, z]) => G(S(.16, '#b5283a', 0, .16, 0, 1), T(.09, .026, '#1e1e26', 0, .34, 0, 10)).at(x, 0, z)));
    // the gym bag: a tote with the firm on it, first thing in shot
    s.add(G(R(.68, .5, .26, '#f4f1ec', 0, 0, 0, .05), sign('GOLDMAN SACHS', .62, .28, { bg: '#f4f1ec', c: '#1b1626', font: 'InterX', d: .005 }, 0, .26, .14), ...[-1, 1].map(q => T(.11, .016, '#24346b', q * .15, .52, 0, 10, {}, PI))).at(.82, .05, .7).ry(-.25));
    // interval timer: one minute, running down
    const clock = PR.digi(t => { const q = t - s.wt(2); return '0:' + String(Math.max(0, Math.ceil(60 - (q < 0 ? 0 : q * 4)))).padStart(2, '0'); }, .95, .42, -2.15, 2.75, -2.85, 0, { c: '#ff4b3a' }); s.prop('clock', clock);
    // the profile panel: what he says he is, twice
    const A = {};
    const prof = texq(1.5, 1.5, (g, W, H, t) => { const ig = t >= A.ig; g.fillStyle = ig ? '#fdeef4' : '#eef4fd'; g.fillRect(0, 0, W, H); g.fillStyle = ig ? '#c13584' : '#0a66c2'; g.fillRect(0, 0, W, H * .17); block(g, ig ? 'Instagram' : 'LinkedIn', 0, H * .02, W, H * .13, { font: 'InterX', c: '#fff' });
      g.fillStyle = '#c8a57a'; g.beginPath(); g.arc(W / 2, H * .34, W * .13, 0, TAU); g.fill(); g.fillStyle = '#3b2a20'; g.fillRect(W * .39, H * .23, W * .22, H * .055); g.fillStyle = '#1b1626'; g.fillRect(W * .44, H * .32, W * .03, H * .025); g.fillRect(W * .53, H * .32, W * .03, H * .025);
      const k = ig ? back((t - A.md) / .25) : 1; if (!ig) { block(g, 'Aspiring', W * .05, H * .54, W * .9, H * .2, { font: 'InterX', c: '#1b1626' }); block(g, 'investment banking analyst', W * .08, H * .76, W * .84, H * .1, { font: 'InterM', c: '#4d5564' }); } else if (k > 0) { g.save(); g.translate(W / 2, H * .73); g.scale(k, k); block(g, 'MANAGING', -W * .46, -H * .2, W * .92, H * .19, { font: 'InterX', c: '#1b1626' }); block(g, 'DIRECTOR', -W * .46, 0, W * .92, H * .19, { font: 'InterX', c: '#c13584' }); g.restore(); } }, 0, .75, .035, 0, { glow: 1, dyn: 1, res: 300 });
    const pp = G(R(1.6, 1.62, .06, '#15161d', 0, -.06, 0, .06), prof); s.prop('pp', pp).at(-6, .6, 0);
    // the pitch book, and what is really in it
    const binder = G(R(.4, .52, .11, '#24346b', 0, -.26, 0, .02), sign('PITCH\nBOOK', .3, .26, { bg: '#f4f1ec', c: '#24346b', font: 'InterX', d: .005 }, 0, .04, .06), ...[-.17, .05].map(y => T(.03, .008, '#c9ccd4', -.2, y, 0, 8).rx(PI / 2))); s.prop('book', binder, [0, .12, .08, 0, 0, 0, 1]).at(-.75, .77, .3);
    const hw = G(B(1.66, 1.62, .05, '#24346b', 0, -.06, 0), texq(1.52, 1.5, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); g.fillStyle = '#bcd0ee'; for (let i = 0; i < 9; i++) g.fillRect(W * .05, H * (.22 + i * .085), W * .9, 2.5); block(g, 'Ma maison', W * .06, H * .03, W * .88, H * .16, { font: 'Marker', c: '#1b1626' }); ['J\u2019habite dans une', 'maison. J\u2019ai un', 'chien. Il est', 'grand.'].forEach((q, i) => block(g, q, W * .08, H * (.22 + i * .125), W * .84, H * .11, { font: 'Hand', c: '#1b2a6b', al: 'left' })); g.strokeStyle = '#d3202f'; g.lineWidth = W * .014; g.beginPath(); g.ellipse(W * .72, H * .82, W * .17, H * .11, -.15, 0, TAU); g.stroke(); block(g, '4/10', W * .58, H * .75, W * .28, H * .14, { font: 'Marker', c: '#d3202f' }); }, 0, .75, .03, 0, { glow: 1, res: 340 })); s.prop('hw', hw).at(-6, .5, 0);
    // the big screen: the CV rater
    const draw = (g, w, h, t) => { const q = t - A.rate; const v = q < 0 ? 0 : 41 * eio(q / .9); const fixing = t >= A.wrong;
      screen(g, w, h, 'cv', q < 0 ? 0 : q, { from: v, to: v, lines: q < 0 ? ['Drop your CV here'] : fixing ? ['Cut "passionate" × 5', 'Add one number', 'Lead with a verb'] : t >= A.six ? ['"Passionate about finance" × 6', 'No numbers', 'Weak first line'] : ['Reading your CV', 'Line by line'] });
      if (t >= A.six && !fixing) { const u = w / 400, k = back((t - A.six) / .25); g.save(); g.translate(w * .83, h * .46); g.rotate(-.12); g.scale(k, k); g.fillStyle = '#e0383e'; g.beginPath(); g.arc(0, 0, 40 * u, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${40 * u}px InterX`; g.fillText('×6', 0, 2 * u); g.restore(); } };
    const face = texq(SW, SH, draw, 0, SH / 2, .06, 0, { glow: 1, dyn: 1, res: 340 });
    const scr = G(R(SW + .1, SH + .1, .09, '#0e1330', 0, -.05, 0, .04), face); scr.position.set(TX, SY, TZ); s.prop('scr', scr);
    const lights = N(5, i => { const m = B(.07, .07, .03, '#4be08a!', TX - .32 + i * .16, SY + SH + .1, TZ + .03); s.add(m); return m; });
    s.add(stkLogo(1.1, TX, SY + SH + .34, TZ, 0, { bg: '#2f5bff' }), C(.05, .05, SY, '#8a8d96', TX - .5, 0, TZ, 8), C(.05, .05, SY, '#8a8d96', TX + .5, 0, TZ, 8), B(1.4, .07, .5, '#8a8d96', TX, 0, TZ));
    // the CV sheet that flies in
    const cvs = G(R(.34, .46, .012, '#fffdf7', 0, -.23, 0, .01), texq(.31, .43, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'CV', W * .1, H * .04, W * .8, H * .18, { font: 'InterX', c: '#1b1626' }); g.fillStyle = '#8a8d96'; for (let i = 0; i < 8; i++) g.fillRect(W * .12, H * (.28 + i * .08), W * (.76 - (i % 3) * .14), H * .025); }, 0, 0, .008, 0, { res: 500 })); s.prop('cvs', cvs).at(-6, 1, 0);
    s.mark('tvm', 2.55, .55, 55);
    A.ig = s.wt(4, 'Instagram') - .1; A.md = s.wt(4, 'managing') - .05; A.fly = s.wt(6, 'CV') - .2; A.rate = s.wt(7, 'Forty') - .15; A.six = s.wt(7, 'six') - .05; A.wrong = s.wt(10, 'wrong') - .1;
    s.cams.open = { eye: [1.0, 1.75, 4.7], look: [.15, 1.1, 0], fov: 37 };
    s.cams.timer = { eye: [-2.2, 1.6, 2.9], look: [-2.2, 1.75, -2.9], fov: 34 };
    s.cams.pp = { eye: [-6, 1.15, 5.4], look: [-6, 1.0, 0], fov: 31 };
    s.cams.apply = { eye: [1.8, 1.8, 6.0], look: [3.2, 1.3, -.2], fov: 37 };
    s.cams.tv = { eye: [TX, 1.5, TZ + 5.95], look: [TX, 1.27, TZ], fov: 32, deep: 30 };
    return (t, c) => {
      face.visible = t >= s.wt(6) - .1;
      const card = (c.line(4) || (t >= s.wt(4) - .1 && t < s.wt(5) - .1)) && t >= s.wt(4, 'LinkedIn') - .15; pp.position.x = card ? -6 : -12;
      hw.position.x = t >= s.wt(5, "It's") - .1 && t < s.wt(6) - .1 ? -6 : -14; pp.visible = card; hw.visible = !card;
      const k = eio((t - A.fly) / .8); cvs.visible = t >= s.wt(6, 'So') && k < 1; cvs.position.set(lerp(2.75, TX, k), lerp(1.45, 1.9, k) + .25 * sin(PI * k), lerp(.7, TZ + .15, k)); cvs.rotation.set(0, -.3 * (1 - k), .15 * sin(k * 9)); cvs.scale.setScalar(1 - .5 * cl((k - .7) / .3));
      const talk = c.spk && c.spk.who === 'r'; lights.forEach((m, i) => m.visible = !!talk && sin(t * 19 + i * 1.7) > -.3);
      const pt = s.P.pt; if (t >= s.wt(6)) pt.root.visible = false; else pt.root.visible = true;
    };
  },
  shots: `
1 cam open push | g:smug+call, pt:flat+fist | #thud:.6
2 cu g push | g:proud+call+pointup@Say | #tick
.@once cam timer push | pt:sus+look>g | #clock
3 ms g push | g:smug+call+talk@mental | pop:DEAL FLOW~yellow~1020~130@flow
4 cu g | g:smug+selfie | #shutter
.@LinkedIn cam pp long | - | #pop ; #whoosh@Instagram ; #fanfare:.6@managing
5 cu g push | g:proud+show+hold=book | #paper
.@It's cam pp long | g:drop | #paper ; #wah:.5@binder
6 cam open | g:think+at>0/.25/8+stand+rest | #tick
.@So cam apply push | g:at>tvm+stand+reach | #swoop@CV ; #ding@rater
7 cam tv long | - | #count ; #wrong@six
8 cu g push | g:worry+chin | #squeak
9 cam tv long | - | #ding
10 cam tv long | - | #tick ; #right@wrong
`,
};
export default D;
