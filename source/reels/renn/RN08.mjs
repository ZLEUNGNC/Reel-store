// RN08: never ask Renn to make a market. A trading desk on a hilltop, a weather board, a dial thermometer, and clouds that get out of the way.
import { RENN } from './_renn.mjs';
import { PR, G, B, R, C, S, T, D, sign, texq, block, lab, hill, lamp, scatter, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, shade, mix, rod, tube } from '../../core/base2.mjs';

const wood = '#8a5a34', dkw = '#5e3b22';

export default {
  RN08: {
    mood: 'day', title: 'NEVER ASK RENN\nTO *MAKE A MARKET*', music: 'renn*.45', apron: false,
    end: { mode: 'market', who: 'renn,tr', arm: ['inpockets', 'shrug'], x: ['smug', 'happy'] },
    cast: {
      renn: [RENN, -.55, .35, 18, { arm: 'inpockets', x: 'flat', nolook: 1 }],
      tr: ['s2 h:curly/ginger t:puffer/navy l:tan hat:flat/char firm:Jane_Street f:brown', .62, .2, -28, { to: 'renn' }],
    },
    set(s) {
      // the hill: a round grass top, the valley far below, other hills behind
      s.add(C(3.9, 6.4, 3.2, '#79b64a', 0, -3.2, -.4, 28), C(3.92, 3.97, .06, '#8cc65a', 0, -.07, -.4, 28), B(90, .1, 80, '#a9c97a', 0, -7, -20, { cast: false }));
      [[-11, -22, 8, '#6da152'], [9, -26, 9.5, '#5f9150'], [0, -40, 13, '#86ab78'], [-19, -34, 10, '#739c66'], [18, -38, 11, '#8fb583']].forEach(([x, z, r, c]) => s.add(S(r, c, x, -7 - r * .42, z, 2)));
      const rr = rng('rn08');
      for (let i = 0; i < 70; i++) { const a = rr() * TAU, q = Math.sqrt(rr()) * 3.6, x = cos(a) * q, z = -.4 + sin(a) * q; s.add(i % 4 ? C(0, .03, .12 + rr() * .08, '#5f9a3a', x, 0, z, 4) : S(.035, i % 8 ? '#ffd23f' : '#ffffff', x, .05, z, 0)); }
      // dry stone wall round the back edge
      for (let i = 0; i < 40; i++) { const a = PI + i / 39 * PI, x = cos(a) * 3.55, z = -.4 + sin(a) * 3.1; s.add(R(.3, .2 + rr() * .1, .26, ['#9a9da6', '#b3b5bc', '#83868f'][i % 3], x, 0, z, .08).ry(-a + PI / 2)); }
      // two sheep, a windsock
      const sheep = (x, z, ry) => { const g = G(S(.27, '#f4f1ea', 0, .38, 0, 1).sc(1.35, 1, 1), S(.13, '#2a2730', .38, .5, 0, 1), ...[-.15, .15].flatMap(a => [-.1, .1].map(b => C(.028, .028, .22, '#2a2730', a, 0, b, 6)))).at(x, 0, z).ry(ry); s.add(g); };
      sheep(-2.3, -2.1, -.5); sheep(2.45, -1.7, 2.4);
      s.add(C(.025, .035, 2.6, '#c9ccd4', 2.0, 0, -2.3, 8)); const sock = G(C(.05, .14, .6, '#f2702d', 0, 0, 0, 10).rz(PI / 2).at(.6, 0, 0), T(.14, .014, '#ffffff', .02, 0, 0, 12).ry(PI / 2)).at(2.0, 2.55, -2.3); s.add(sock);
      // the trading desk: trestle top, screens, a phone, papers, and the firm's board across the front
      s.add(PR.desk(.05, -.9, { w: 2.1, d: .62, c: wood, drawers: 0, panel: 0 }), PR.monitor('chart', -.55, .74, -1.02, .25, { w: .56, h: .34 }), PR.monitor('chart', .7, .74, -1.02, -.25, { w: .56, h: .34 }),
        R(.2, .07, .14, '#c8322b', .12, .74, -.75, .02), tube([[.02, .83, -.75], [.12, .87, -.75], [.22, .83, -.75]], .022, '#c8322b'), sign('JANE STREET', 1.5, .27, { bg: '#141414', c: '#ffffff', d: .03 }, .05, .42, -.56));
      const papers = N(9, i => { const m = B(.17, .006, .23, i % 2 ? '#fffdf7' : '#f2ead8', -.75 + (i % 5) * .36, .75 + (i % 3) * .008, -.82 - (i % 2) * .12).ry((i - 4) * .3); s.add(m); return m; }); const fly = scatter(papers, 8, .8);
      // the weather board
      const st = { buy: '?', sell: '?', mid: '', shut: 0, hot: 0 };
      const face = texq(2.0, 1.2, (g, W, H) => {
        g.fillStyle = '#213a30'; g.fillRect(0, 0, W, H);
        if (st.shut) { block(g, 'NO MORE\nMARKETS\nFOR RENN', W * .05, H * .08, W * .9, H * .84, { font: 'Marker', c: '#ffd23f' }); return; }
        block(g, "TOMORROW'S TOP °C", W * .04, H * .05, W * .92, H * .17, { font: 'Marker', c: '#f6f4e8' });
        [['BUY AT', st.buy, .04, '#7fe0a0', 1], ['SELL AT', st.sell, .63, '#ff8a80', 2]].forEach(([lb, v, x, c, k]) => { g.strokeStyle = st.hot === k ? '#ffd23f' : c; g.lineWidth = st.hot === k ? H * .035 : H * .014; g.strokeRect(W * x, H * .28, W * .33, H * .66); block(g, lb, W * x, H * .31, W * .33, H * .14, { font: 'InterX', c }); block(g, v, W * (x + .02), H * .47, W * .29, H * .45, { font: 'Marker', c: '#ffffff' }); });
        if (st.mid) block(g, st.mid, W * .385, H * .45, W * .23, H * .34, { font: 'Marker', c: st.mid === 'GAP' ? '#ffd23f' : '#ff6b5e' });
        if (st.mid === 'GAP') { g.strokeStyle = '#ffd23f'; g.lineWidth = H * .018; g.beginPath(); for (const [a, d] of [[.39, 1], [.61, -1]]) { g.moveTo(W * (a + d * .035), H * .77); g.lineTo(W * a, H * .82); g.lineTo(W * (a + d * .035), H * .87); } g.moveTo(W * .39, H * .82); g.lineTo(W * .61, H * .82); g.stroke(); }
      }, 0, 0, .045, 0, { res: 460, key: () => [st.buy, st.sell, st.mid, st.shut, st.hot].join('|') });
      const bd = s.prop('board', G(B(2.14, 1.34, .08, wood, 0, -.67, 0), face)).at(.34, 2.62, -1.75);
      const legs = G(...[-.9, .9].map(x => B(.09, 2.0, .09, dkw, .34 + x, 0, -1.8)), B(2.3, .08, .16, dkw, .34, 3.3, -1.75)); s.add(legs);
      // the thermometer: a big dial on a post. Ten is straight up
      const dial = G(C(.43, .43, .09, '#c23b2a', 0, 0, 0, 30).rx(PI / 2).at(0, 0, -.1), texq(.78, .78, (g, W, H) => {
        g.fillStyle = '#fffdf7'; g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, TAU); g.fill();
        for (let v = 0; v <= 20; v++) { const a = (v - 10) / 10 * 2.2, big = v % 5 === 0; g.strokeStyle = '#1b1626'; g.lineWidth = big ? W * .014 : W * .006; g.beginPath(); g.moveTo(W / 2 + sin(a) * W * .47, H / 2 - cos(a) * W * .47); g.lineTo(W / 2 + sin(a) * W * (big ? .39 : .43), H / 2 - cos(a) * W * (big ? .39 : .43)); g.stroke(); if (big) { const q = v === 10 ? .2 : .12; block(g, String(v), W / 2 + sin(a) * W * .29 - W * q / 2, H / 2 - cos(a) * W * .29 - H * q / 2, W * q, H * q, { font: 'InterX', c: v === 10 ? '#c8322b' : '#1b1626' }); } }
        block(g, '°C', W * .38, H * .68, W * .24, H * .17, { font: 'InterX', c: '#6a6f80' });
      }, 0, 0, .004, 0, { res: 620 }));
      const needle = G(B(.035, .34, .012, '#c8322b', 0, -.04, 0)).at(0, 0, .022); dial.add(needle, S(.045, '#1b1626', 0, 0, .03, 1));
      s.prop('dial', dial).at(-1.22, 2.38, -1.3); const post = C(.045, .06, 1.95, '#4d5564', -1.22, 0, -1.34, 8); s.add(post);
      const hour = lab(s, c => { const k = c.cue('day'); return k < 1.0 ? '7 AM' : k < 2.0 ? '10 AM' : k < 3.0 ? '1 PM' : k < 4.0 ? '5 PM' : '9 PM'; }, .56, .2, -1.22, 2.97, -1.3, 0, { bg: '#1b1626', c: '#ffd23f' }); s.add(hour);
      // the sky: a sun with rays, and a lid of cloud that slides apart
      const sun = G(S(.95, '#ffd23f!', 0, 0, 0, 2, { cast: false }), S(.72, '#fff3a8!', 0, 0, .4, 2, { cast: false })); const rays = G(...N(12, i => G(B(.14, .85, .05, '#ffe27a!', 0, 1.2, 0, { cast: false })).rz(i / 12 * TAU))); sun.add(rays); s.add(sun);
      const CL = []; [[-.5, 5.0], [1.7, 5.6], [-2.4, 6.0], [.3, 6.9], [2.7, 7.4], [-1.6, 7.7], [.7, 8.5], [-.4, 7.6], [-2.8, 8.9], [2.0, 9.3], [-.9, 9.6], [.2, 5.9], [-.3, 10.8], [2.6, 4.4], [-2.6, 4.6], [1.2, 7.7]].forEach(([x, y], i) => { const m = PR.cloud(x, y, -11.5 + (i % 3) * .5, 1.75 + (i % 3) * .2, i % 2 ? '#e8ecf3' : '#d6dce8'); s.add(m); CL.push({ m, x, y, side: x < .1 ? -1 : 1 }); });
      const extra = [[-3.4, 7.5, -18], [4.2, 5.6, -20]].map(([x, y, z]) => { const m = PR.cloud(x, y, z, 1.4); s.add(m); return m; });
      s.cams.wide = { eye: [0, 2.15, 6.3], look: [0, 1.75, -.4], fov: 41 };
      // opening: from down the slope, up over the brow, to find the desk
      s.cams.reveal = (t, lt) => { const k = eio(lt / 2.0); return { eye: [lerp(2.6, .25, k), lerp(-.55, 2.2, k), lerp(8.6, 6.3, k)], look: [lerp(.8, 0, k), lerp(2.6, 1.75, k), -.4], fov: 41 }; };
      s.cams.sky = { eye: [0, 3.9, -2.6], look: [0, 6.9, -12], fov: 46 };
      s.cams.day = { eye: [-1.08, 1.7, 3.4], look: [-1.2, 2.3, -1.3], fov: 40 };
      s.mark('bd', 1.12, -.25, -12);
      return (t, c) => {
        st.buy = c.on('ten1') ? '10' : c.on('buy') ? '9' : '?'; st.sell = c.on('ten2') ? '10' : c.on('sell') ? '12' : '?';
        st.mid = c.on('ten2') ? 'NO\nGAP' : c.on('gap') ? 'GAP' : ''; st.hot = c.on('ten1') ? 0 : c.on('gap') ? 0 : c.on('sell') ? 2 : c.on('buy') ? 1 : 0; st.shut = c.on('shut') ? 1 : 0;
        bd.rotation.z = c.on('ten2') && !c.on('shut') ? .03 * sin(c.cue('ten2') * 30) * Math.exp(-c.cue('ten2') * 6) : 0;
        const day = c.on('day') && !c.on('noday'), k = day ? cl(c.cue('day') / 4.6) : 0;
        const p = c.cue('part'), open = p < 0 ? 0 : eio(p / 1.25);
        // clouds: a lid before, gone after
        CL.forEach((q, i) => { const o = p < 0 ? 0 : eio((p - (i % 4) * .05) / 1.15); q.m.position.x = q.x + q.side * o * 6.2 + (p < 0 ? .06 * sin(t * .5 + i) : 0); q.m.position.y = q.y; q.m.visible = !day; });
        extra.forEach((m, i) => { m.visible = !day; m.position.x = (i ? 4.2 : -3.4) + .2 * sin(t * .2 + i) + (i ? 1 : -1) * open * 3; });
        if (day) { sun.position.set(-1.2 + lerp(-2.0, 2.0, k), 3.55 + 2.0 * sin(PI * k), -10); sun.scale.setScalar(.55); }
        else { sun.position.set(0, 7.5, -13.5); sun.scale.setScalar(p < 0 ? .8 : .85 + .3 * back(p / 1.1)); }
        sun.visible = day || p >= 0; rays.visible = sun.visible; rays.rotation.z = t * .4;
        if (day) { const a = eio(k / .35), b = eio((k - .65) / .35); s.lk.bgt = [lerp(lerp(.55, .30, a), .28, b), lerp(lerp(.50, .56, a), .22, b), lerp(lerp(.72, .92, a), .50, b)]; s.lk.bgb = [lerp(lerp(1, .84, a), 1, b), lerp(lerp(.76, .93, a), .55, b), lerp(lerp(.62, 1, a), .36, b)]; s.lk.key = [1.3, lerp(lerp(1.0, 1.18, a), .82, b), lerp(lerp(.8, 1.05, a), .55, b)]; }
        else { s.lk.bgt = [lerp(.42, .24, open), lerp(.47, .53, open), lerp(.56, .94, open)]; s.lk.bgb = [lerp(.66, .84, open), lerp(.69, .93, open), lerp(.75, 1, open)]; s.lk.key = [lerp(.92, 1.45, open), lerp(.95, 1.25, open), lerp(1.04, .96, open)]; }
        needle.rotation.z = c.on('day') ? 0 : .66;
        const hideP = day; for (const P of Object.values(s.P)) P.root.visible = !hideP; bd.visible = !day; legs.visible = !day; hour.visible = day;
        sock.rotation.y = .5 + .15 * sin(t * 2.3) + .5 * open; sock.rotation.z = -.35 + .28 * open + .04 * sin(t * 5);
        fly(p > .12 && !day && !c.on('noday') ? p - .12 : -1);
        papers.forEach(m => { if (c.on('day')) m.visible = false; });
      };
    },
    shots: `
1 cam reveal long | renn:flat, tr:smile+hips | #wind:.5
.@make cu renn | renn:flat
2 cu tr | tr:grin+present | #tick
.@Tomorrow's ins board y0 d.92 | tr:pointup | !clear
.@degrees ins dial d.9 | - | #ding
3 ins board d.92 long static | tr:neutral+rest | #tick
.@buy - | - | !buy ; #pop
.@sell - | - | !sell ; #pop
.@between - | - | !gap ; #ding
4 cu renn push | renn:flat | !ten1 ; #click
.@Ten#2 ins board d.9 crash | tr:shock+headhold | !ten2 ; #stamp
5 cu tr crash | tr:shock+gasp2 | #scratch
.@You'll cu tr | tr:evil+jab
6 two renn,tr | tr:sus+hips | #clock:.5
.@looked cu renn p-12 push long | renn:up@looked, tr:sus+look>renn | #riser:.6
.@sky cam sky long static | - | -
7 cam sky long static | - | !part@moved ; #wind@moved ; #swoop@moved ; #harp@way
.@way+0.55 cu renn | renn:smug+level, tr:wow+gasp2+look>up | #ding
8 cam day long static | - | !day ; #clock:.6 ; #tick@ten
.@Exactly - | - | #tick
.@All - | - | #clock:.6
9 cu tr | tr:wow+shrug | !noday
10 cu renn | renn:smug
11 wide push | tr:walk>bd, renn:flat | #tick
.@Jane ins board d.92 | tr:sad+droop+look>board | !shut ; #stamp ; #wah:.6
12 cu renn | renn:flat | -
13 two renn,tr | renn:flat, tr:nerv+shrug+look>cam | #tick
`,
  },
};
