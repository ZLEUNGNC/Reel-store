// NB10: firms as your group project. A library study room at 2 a.m.; the whiteboard spins round into the CV rater.
import { PR, G, B, R, C, S, T, sign, texq, block, rod, shade, rng, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const BZ = -2.15, BW = 2.5, BH = 2.6, BY = 2.34, WZ = -3.5;
const D = {};
D.NB10 = {
  mood: 'nightin', look: { key: [1.28, 1.08, .86], sky: [.44, .44, .60], ground: [.34, .27, .24] },
  title: 'FIRMS AS YOUR\n*GROUP PROJECT*', music: 'spy*.9',
  end: { mode: 'cv', who: 'you,gs', arm: ['shrug', 'present'], x: ['tired', 'grin'] }, stk: { from: 44, to: 86, lines: ['Cut "team player"', 'Say what you did', 'Add one number'] },
  cast: {
    gs: ['s2 h:slick/brown t:suit/navy/white l:navy lan:royal/GOLDMAN_SACHS', -1.85, .25, 0, { x: 'proud', arm: 'rest' }],
    jpm: ['s3 h:side/dark t:shirt/sky l:char g lan:navy/JPMORGAN', 3.05, -2.6, -25, { x: 'smile' }],
    mil: ['s6 h:buzz/black t:vest/slate/white l:char lan:black/MILLENNIUM', 1.7, -1.75, -20, { x: 'focus', arm: 'cross' }],
    des: ['s1 h:fringe/black t:hoodie/char l:slate lan:black/DE_SHAW', .0, -1.12, 0, { base: 'sit', seat: .52, x: 'tired' }],
    js: ['s8 h:curtain/sand t:sweater/forest l:tan g lan:royal/JANE_STREET', 1.55, -1.12, -10, { base: 'sit', seat: .52, x: 'smug' }],
    ts: ['s4 h:bob/black t:shirt/teal l:char lash lan:royal/TWO_SIGMA', -2.15, -1.12, 10, { base: 'sit', seat: .52, x: 'focus' }],
    cit: ['s5 h:parted/black t:suit/char/white l:char lan:navy/CITADEL', 3.75, .35, 40, { x: 'grin' }],
    lec: ['s1 h:ring/white t:sweater/olive l:brown g mo:white', 4.8, .2, -55, { x: 'tired', arm: 'cross' }],
    you: ['s2 h:mop/ginger t:hoodie/grey l:navy', .75, .75, -8, { base: 'sit', seat: .5, x: 'tired' }],
  },
  set(s) {
    const W = (n, w) => s.wt(n, w);
    const A = { gs: W(2) - .1, brief: W(2, "Hasn't"), inc: W(2, 'incredible'), cal: W(3, 'Booked'), moved: W(3, 'moved'), split: W(4, 'Split') + .3, fired: W(4, 'Fired'), tue: W(4, 'Tuesday'), night: W(5, 'three'), never: W(5, 'Never'), name: W(5, 'name'), found: W(6, 'mistake'), early: W(7, 'week'), fb: W(7, 'feedback'), model: W(8, 'Built'), mark: W(8, 'sixty'), bib: W(9, 'You'), cv: W(10, 'CV'), make: W(10, 'make'), rater: W(10, 'SimplyTK'), skip: W(10, 'fix') };
    // carpet, walls, bookshelves, windows with night outside
    s.add(PR.floor(16, 12, '#5a3f4a'), B(6.6, .012, 3.6, '#7a4a52', 0, 0, -.1), B(12, 4.6, .12, '#cdb48c', 0, 0, WZ), B(12, .9, .16, '#6b4330', 0, 0, WZ + .02));
    const books = ['#b5283a', '#2a54e8', '#2f7d3e', '#d9a92f', '#6a3fa0', '#e2702d', '#efe4cf'], r = rng('nb10');
    for (const bx of [-3.6, 4.65]) { s.add(B(1.9, 3.6, .1, '#4a2e22', bx, 0, WZ + .1), ...[0, 1, 2, 3, 4].map(i => B(1.9, .07, .42, '#6b4330', bx, .1 + i * .72, WZ + .34))); for (let i = 0; i < 4; i++) { let x = -.86; while (x < .82) { const w = .07 + r() * .08, h = .38 + r() * .22; s.add(B(w * .9, h, .28, books[Math.floor(r() * 7)], bx + x + w / 2, .17 + i * .72, WZ + .33)); x += w; } } }
    s.add(PR.win(-1.95, 2.75, WZ + .1, 0, { w: .85, h: 1.5, night: 1 }), sign('SILENT STUDY', 1.5, .3, { bg: '#1f4a34', c: '#f4f1ec', font: 'InterX', d: .04 }, -1.3, 3.85, WZ + .1));
    const clock = PR.digi(t => (t >= A.night - .05 && t < W(6) - .07 ? '03:00' : '02:00'), .95, .4, .0, 3.82, WZ + .12, 0, { c: '#ff4b3a' }); s.add(clock);
    // the table, chairs, lamps and the mess on it
    s.add(B(4.6, .09, .95, '#8a5a36', 0, .7, -.45), ...[-2.15, 2.15].flatMap(x => [-.35, .35].map(z => B(.1, .7, .1, '#5a3a22', x, 0, -.45 + z))));
    for (const [x, z] of [[-1.55, -1.18], [0, -1.18], [1.55, -1.18]]) s.add(G(B(.5, .08, .46, '#2f323c', 0, .42, 0), B(.5, .6, .08, '#2f323c', 0, .5, -.24), C(.04, .04, .42, '#8a8d96', 0, 0, 0, 8)).at(x, 0, z));
    s.add(G(C(.2, .2, .08, '#2f323c', 0, .42, 0, 14), C(.04, .04, .42, '#8a8d96', 0, 0, 0, 8)).at(.75, 0, .72));
    for (const x of [-.75, .75]) s.add(G(C(.12, .14, .03, '#c9a23a', 0, 0, 0, 14), C(.015, .015, .34, '#c9a23a', 0, .03, 0, 8), R(.38, .11, .17, '#2f7d3e', 0, .34, 0, .05), B(.3, .012, .12, '#fff3c0!', 0, .335, 0)).at(x, .79, -.6));
    s.add(PR.mug(-.45, .79, -.2, { c: '#f4f1ec' }), PR.mug(.4, .79, -.62, { c: '#e0383e' }), G(B(.55, .06, .5, '#d98a3a'), B(.5, .02, .45, '#e8c070', 0, .06, 0), ...N(5, i => C(.04, .04, .012, '#b5283a', -.15 + (i % 3) * .13, .08, -.1 + (i % 2) * .18))).at(.55, .79, -.25), ...N(14, i => B(.24, .006, .32, '#fffdf7', -1.9 + r() * 3.8, .791 + i * .0005, -.78 + r() * .65).ry(r() * 3)), ...N(9, i => S(.055, '#f4f1ec', -2.6 + r() * 5.2, .05, .2 + r() * 1.3, 0)));
    // the whiteboard: front is the plan, back is the CV rater
    const front = texq(BW, BH, (g, w, h, t) => {
      g.fillStyle = '#fbfcff'; g.fillRect(0, 0, w, h);
      const q = t - A.split;
      if (q < -.5 || t >= W(5) - .1) {
        block(g, 'GROUP PROJECT', w * .05, h * .03, w * .9, h * .13, { font: 'Marker', c: '#1b2a6b' }); block(g, 'DUE FRIDAY 9AM!!', w * .08, h * .17, w * .84, h * .09, { font: 'Marker', c: '#d3202f' });
        ['GOLDMAN SACHS', 'JPMORGAN', 'MILLENNIUM', 'DE SHAW', 'JANE STREET', 'CITADEL', 'TWO SIGMA', 'you (?)'].forEach((n, i) => block(g, n, w * (i % 2 ? .53 : .05), h * (.31 + Math.floor(i / 2) * .15), w * .42, h * .11, { font: 'Marker', c: i === 7 ? '#d3202f' : '#1b1626' }));
        g.strokeStyle = '#2f7d3e'; g.lineWidth = w * .008; g.beginPath(); for (let i = 0; i <= 60; i++) { const x = w * (.08 + i * .014), y = h * (.93 + .025 * sin(i * 1.3) * cos(i * .37)); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      } else {
        block(g, 'SPLIT INTO 12', w * .05, h * .03, w * .9, h * .14, { font: 'Marker', c: '#1b2a6b' });
        N(12, i => { const k = back((q + .3 - i * .05) / .2); if (q + .3 < i * .05) return; const x = w * (.14 + (i % 4) * .24), y = h * (.32 + Math.floor(i / 4) * .24); g.save(); g.translate(x, y); g.scale(Math.max(.01, k), Math.max(.01, k)); g.fillStyle = ['#ffe27a', '#bfe3ff', '#d5f1d0'][i % 3]; g.fillRect(-w * .1, -h * .095, w * .2, h * .19); const n = [2, 7, 9].indexOf(i); if (!(n >= 0 && t >= A.fired + n * .22)) block(g, String(i + 1), -w * .1, -h * .09, w * .2, h * .18, { font: 'InterX', c: '#1b1626' }); if (n >= 0 && t >= A.fired + n * .22) { g.strokeStyle = '#d3202f'; g.lineWidth = w * .022; g.beginPath(); g.moveTo(-w * .1, -h * .095); g.lineTo(w * .1, h * .095); g.moveTo(w * .1, -h * .095); g.lineTo(-w * .1, h * .095); g.stroke(); block(g, 'FIRED', -w * .11, -h * .03, w * .22, h * .09, { font: 'Anton', c: '#d3202f' }); } g.restore(); });
      }
    }, 0, 0, .045, 0, { dyn: 1, res: 300 });
    const backf = texq(BW - .08, BH - .08, (g, w, h, t) => { const q = t - A.rater + .15; const v = q < 0 ? 0 : lerp(44, 86, eio((t - A.skip) / .9)); screen(g, w, h, 'cv', Math.max(0, q), { from: v, to: v, lines: ['Skipped: "team player"', 'Skipped: a long intro', 'Missing: a number'] }); }, 0, 0, -.045, PI, { dyn: 1, glow: 1, res: 320 });
    const board = G(B(BW + .14, BH + .14, .07, '#c9ccd4', 0, -BH / 2 - .07, 0), front, backf); board.position.set(0, BY, BZ); s.add(board);
    s.add(...[-1, 1].map(q => G(B(.08, BY + .2, .08, '#8a8d96'), B(.1, .07, .7, '#8a8d96')).at(q * (BW / 2 + .15), 0, BZ)));
    // Goldman: an easel of very beautiful slides, and the brief still sealed
    const slides = texq(1.0, 1.3, (g, w, h, t) => { const i = Math.floor(Math.max(0, t - A.gs) / .85) % 3; const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, ['#0b1f4a', '#3a1060', '#08403a'][i]); gr.addColorStop(1, ['#2f7fd6', '#e0567a', '#2fbf8f'][i]); g.fillStyle = gr; g.fillRect(0, 0, w, h); block(g, ['SYNERGY\n2027', 'UNLOCKING\nVALUE', 'THE ROAD\nAHEAD'][i], w * .07, h * .05, w * .86, h * .3, { font: 'Bricolage', c: '#fff' }); const k = eo(((t - A.gs) % .85) / .4); N(5, j => { g.fillStyle = j === 4 ? '#ffd23f' : 'rgba(255,255,255,.85)'; const bh = h * (.1 + j * .09) * k; g.fillRect(w * (.1 + j * .17), h * .88 - bh, w * .12, bh); }); if (t >= A.inc) N(9, j => { const x = w * (.08 + (j * .37) % .86), y = h * (.08 + (j * .61) % .84), z = w * .05 * (.6 + .4 * sin(t * 9 + j)); g.fillStyle = '#fff6b0'; g.beginPath(); for (let a = 0; a < 8; a++) { const rr_ = a % 2 ? z * .25 : z, an = a * PI / 4; a ? g.lineTo(x + cos(an) * rr_, y + sin(an) * rr_) : g.moveTo(x + cos(an) * rr_, y + sin(an) * rr_); } g.fill(); }); }, 0, 0, .035, 0, { dyn: 1, glow: 1, res: 320 });
    s.add(G(B(1.08, 1.38, .05, '#15161d', 0, -.69, 0), slides).at(-2.75, 1.6, .25).ry(.18), ...[-.4, .4].map(x => rod([-2.75 + x, 0, .45], [-2.75 + x * .5, 1.0, .2], .025, '#8a5a36')));
    const brief = G(R(.62, .44, .03, '#d8c6a5', 0, -.22, 0, .01), sign('THE BRIEF', .48, .13, { bg: '#d8c6a5', font: 'Type', d: .005 }, 0, .1, .022), S(.07, '#b5283a', 0, -.04, .03, 1), sign('UNREAD', .34, .1, { bg: '#e0383e', c: '#fff', font: 'InterX', d: .005 }, 0, -.15, .03)); brief.position.set(-1.25, 1.02, .05); brief.rotation.x = -.12; s.add(brief);
    // J.P. Morgan: the shared calendar
    const cal = texq(1.45, 1.65, (g, w, h, t) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#24346b'; g.fillRect(0, 0, w, h * .14); block(g, 'CALENDAR', 0, h * .02, w, h * .1, { font: 'InterX', c: '#fff' }); const days = ['MON', 'TUE', 'WED', 'THU', 'FRI']; days.forEach((d, i) => { const y = h * (.17 + i * .165); g.fillStyle = '#dfe3f0'; g.fillRect(0, y, w, 3); block(g, d, w * .02, y + h * .03, w * .2, h * .1, { font: 'InterB', c: '#474d6e' }); }); const mv = eio((t - A.moved) / .35), y = h * (.17 + (1 + 3 * mv) * .165) + h * .01; if (t >= A.cal) { const k = back((t - A.cal) / .25); g.save(); g.translate(w * .61, y + h * .072); g.scale(Math.max(.01, k), Math.max(.01, k)); rr(g, -w * .36, -h * .07, w * .72, h * .14, 16); g.fillStyle = mv > .9 ? '#e0383e' : '#2f5bff'; g.fill(); block(g, mv > .9 ? 'MOVED: meeting to\nplan the meeting' : 'Meeting to plan\nthe meeting', -w * .34, -h * .06, w * .68, h * .12, { font: 'InterX', c: '#fff' }); g.restore(); } }, 0, 0, .03, 0, { dyn: 1, res: 300 });
    s.add(G(B(1.53, 1.73, .05, '#c9ccd4', 0, -.865, 0), cal).at(2.35, 2.45, WZ + .12));
    // Millennium: three of them leave with their boxes
    s.add(G(B(1.0, 2.4, .08, '#4a2e22', 0, 0, 0), B(.84, 2.28, .03, '#1b1420', 0, 0, .04), sign('EXIT', .5, .2, { bg: '#1f9d55', c: '#fff', font: 'InterX', d: .02 }, 0, 2.6, .03)).at(3.55, 0, WZ + .1));
    const box = () => G(B(.36, .22, .26, '#c8a06a'), B(.38, .05, .28, '#a5804a', 0, .2, 0), C(.04, .05, .14, '#2f7d3e', .08, .24, 0, 8), B(.1, .12, .02, '#f4f1ec', -.08, .24, 0));
    const gone = N(3, i => { const e = s.extra(['s3 h:crop/brown t:shirt/white l:char tie:navy', 's6 h:pony/black t:shirt/sky l:navy lash', 's8 h:curly/ginger t:sweater/wine l:char'][i], -.6, -1.8, 0, { act: 'walk' }); const b = box(); b.position.set(0, .86, .36); e.add(b); return e; });
    // D. E. Shaw: the whole report, and the cover sheet without them
    const rep = G(R(.5, .2, .38, '#fffdf7', 0, 0, 0, .01), B(.52, .025, .4, '#2f323c', 0, .2, 0), ...N(5, i => B(.505, .006, .385, '#c9ccd4', 0, .03 + i * .033, 0))); rep.position.set(.0, .79, -.25); s.add(rep);
    const cover = G(texq(.92, 1.2, (g, w, h) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'GROUP PROJECT', w * .06, h * .04, w * .88, h * .1, { font: 'InterX', c: '#1b1626' }); block(g, 'By:', w * .06, h * .16, w * .88, h * .07, { font: 'Type', c: '#474d6e' }); ['Goldman Sachs', 'J.P. Morgan', 'Millennium', 'Jane Street', 'Citadel', 'Two Sigma'].forEach((n, i) => block(g, n + ' ', w * .1, h * (.26 + i * .11), w * .8, h * .09, { font: 'Type', c: '#1b1626' })); block(g, '"you"', w * .1, h * .91, w * .8, h * .07, { font: 'Type', c: '#1b1626' }); }, 0, 0, .012, 0, { res: 500 }), B(.95, 1.23, .015, '#24346b', 0, -.615, -.01)); cover.position.set(0, 1.42, .3); s.add(cover);
    // Jane Street: the marking scheme adds up to 110
    const scheme = texq(.95, 1.15, (g, w, h, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'MARKING SCHEME', w * .05, h * .03, w * .9, h * .12, { font: 'InterX', c: '#1b1626' }); [['Report', '50%'], ['Slides', '30%'], ['Talk', '30%'], ['TOTAL', '100%']].forEach(([a, b], i) => { const y = h * (.2 + i * .15) + (i === 3 ? h * .04 : 0); block(g, a, w * .08, y, w * .5, h * .11, { font: i === 3 ? 'InterX' : 'InterM', c: '#1b1626', al: 'left' }); block(g, b, w * .55, y, w * .38, h * .11, { font: 'InterX', c: '#1b1626', al: 'right' }); }); g.fillStyle = '#1b1626'; g.fillRect(w * .06, h * .655, w * .88, 5); const q = t - A.found; if (q > 0) { g.strokeStyle = '#d3202f'; g.lineWidth = w * .022; g.beginPath(); g.ellipse(w * .73, h * .745, w * .24, h * .085, -.08, -PI / 2, -PI / 2 + TAU * cl(q / .35)); g.stroke(); } if (q > .4) block(g, '= 110%!', w * .2, h * .83, w * .76, h * .15, { font: 'Marker', c: '#d3202f' }); }, 0, 0, .012, 0, { dyn: 1, res: 450 });
    const sch = G(B(.99, 1.19, .015, '#8a5a36', 0, -.595, -.01), scheme); sch.position.set(1.75, 1.55, -.05); sch.rotation.y = -.1; s.add(sch);
    // Citadel: handed in a week early
    s.add(G(B(1.05, 2.3, .1, '#6b4330', 0, 0, 0), B(.85, 2.15, .04, '#8a5a36', 0, 0, .06), S(.05, '#d9a92f', -.3, 1.1, .12, 1), sign('LECTURER', .6, .18, { bg: '#f4f1ec', font: 'InterX', d: .02 }, 0, 1.75, .09)).at(4.75, 0, -.75).ry(-.25));
    const early = sign('HANDED IN\n7 DAYS EARLY', 1.0, .5, { bg: '#fffdf7', c: '#1f7a45', font: 'Anton', d: .03, b: .08, bc: '#1f7a45' }); early.position.set(3.95, 2.3, .2); s.add(early);
    const rep2 = G(R(.32, .4, .08, '#2a54e8', 0, -.2, 0, .01), B(.24, .1, .01, '#fffdf7', 0, .02, .045)); s.prop('rep2', rep2, [0, .06, .08, 0, 0, 0]); rep2.position.set(0, -9, 0); s.P.cit.ev.hold.push({ t: -9, v: 'rep2', h: 'R' }); s.P.cit.ev.arm[0].v = 'hold';
    // Two Sigma: the model that knows your mark
    const mod = texq(1.15, .9, (g, w, h, t) => { g.fillStyle = '#0e1424'; g.fillRect(0, 0, w, h); block(g, 'PREDICTED MARK', w * .05, h * .04, w * .9, h * .14, { font: 'InterB', c: '#6fe3ff' }); const k = cl((t - A.model) / Math.max(.4, A.mark - A.model)); const rd = rng('pt'); g.fillStyle = 'rgba(111,227,255,.55)'; N(60, i => { const x = rd(), y = rd(); if (i < 60 * k) g.fillRect(w * (.06 + x * .88), h * (.86 - x * .25 - y * .28), 6, 6); }); block(g, t >= A.mark ? '62' : String(Math.floor(20 + 70 * abs(sin(t * 7)))), 0, h * .28, w, h * .55, { font: 'InterX', c: t >= A.mark ? '#ffd23f' : '#ffffff' }); }, 0, 0, .026, 0, { dyn: 1, glow: 1, res: 320 });
    const lap = G(B(1.21, .96, .05, '#8a8d96', 0, -.48, 0), mod); lap.position.set(-1.45, 1.3, -.35); lap.rotation.y = .12; s.add(lap, B(1.0, .04, .4, '#8a8d96', -1.45, .79, -.2));
    // you: the bibliography
    const bib = G(B(.66, .5, .015, '#fffdf7', 0, -.25, 0), texq(.62, .46, (g, w, h) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'BIBLIOGRAPHY', w * .04, h * .04, w * .92, h * .24, { font: 'InterX', c: '#1b1626' }); ['[1] Wikipedia.', '[2] Also Wikipedia.', '[3] A YouTube man.'].forEach((q, i) => block(g, q, w * .06, h * (.34 + i * .2), w * .88, h * .17, { font: 'Type', c: '#1b1626', al: 'left' })); }, 0, 0, .012, 0, { res: 500 })); bib.position.set(.75, .92, 1.15); bib.rotation.x = -.2; s.add(bib);
    // your CV, flying into the board
    const cv = G(B(.5, .66, .012, '#fffdf7', 0, -.33, 0), texq(.46, .62, (g, w, h) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'YOUR CV', w * .08, h * .04, w * .84, h * .14, { font: 'InterX', c: '#1b1626' }); block(g, 'Group project\n(team player)', w * .08, h * .22, w * .84, h * .22, { font: 'InterM', c: '#474d6e' }); g.fillStyle = '#c9ccd4'; for (let i = 0; i < 6; i++) g.fillRect(w * .1, h * (.52 + i * .07), w * (.8 - (i % 3) * .14), h * .025); }, 0, 0, .008, 0, { res: 500 })); s.add(cv);

    s.cams.top = { eye: [1.9, 4.6, 9.4], look: [0, 1.65, -1.2], fov: 42 };
    s.cams.gs = { eye: [-1.3, 1.75, 6.0], look: [-2.3, 1.3, .1], fov: 31 };
    s.cams.brief = { eye: [-1.2, 1.55, 3.0], look: [-1.27, 1.14, 0], fov: 29 };
    s.cams.cal = { eye: [2.0, 2.2, 2.6], look: [2.5, 1.98, WZ], fov: 31 };
    s.cams.board = { eye: [0, 2.55, 4.9], look: [0, 1.95, BZ], fov: 40 };
    s.cams.exit = { eye: [.6, 2.3, 4.4], look: [2.45, 1.05, -2.0], fov: 37 };
    s.cams.night = { eye: [-1.7, 1.9, 2.9], look: [0, 1.15, -.9], fov: 33 };
    s.cams.cover = { eye: [0, 1.5, 3.9], look: [0, 1.25, .3], fov: 30 };
    s.cams.scheme = { eye: [1.45, 1.75, 3.6], look: [1.72, 1.12, -.1], fov: 34 };
    s.cams.door = { eye: [2.9, 1.9, 7.0], look: [4.2, 1.35, 0], fov: 32 };
    s.cams.lap = { eye: [-1.0, 1.9, 4.3], look: [-1.55, 1.3, -.4], fov: 30 };
    s.cams.bib = { eye: [.1, 1.5, 4.8], look: [.75, .8, .9], fov: 30 };
    s.cams.kiosk = { eye: [0, 2.3, 5.6], look: [0, 1.74, BZ], fov: 33.5 };

    const L = s.lk, base = { key: [...L.key], sky: [...L.sky], ground: [...L.ground] };
    return (t, c) => {
      const night = t >= A.night - .05 && t < W(6) - .07; L.key = night ? [.42, .52, .95] : base.key; L.sky = night ? [.2, .24, .46] : base.sky; L.ground = night ? [.14, .12, .2] : base.ground;
      const ln = n => t >= (n === 1 ? 0 : W(n) - .08) && (n === 10 || t < W(n + 1) - .08);
      const P = s.P, onBoard = ln(4) || ln(10);
      for (const k of ['ts', 'js', 'mil', 'gs', 'jpm', 'cit', 'lec']) P[k].root.visible = !night && !ln(10);
      P.mil.root.visible = !night && !ln(10) && !onBoard; P.ts.root.visible &&= !ln(4); P.js.root.visible &&= !ln(4); P.des.root.visible = !ln(4) && !ln(10); P.you.root.visible = !night && !ln(10) && !ln(4) && !ln(5);
      P.gs.root.visible &&= !ln(5) && !ln(8) && !ln(6);
      if (ln(3)) for (const k of ['js', 'ts', 'des', 'mil', 'you']) P[k].root.visible = false;
      brief.visible = ln(1) || ln(2); rep.visible = ln(5) && t >= A.never - .1; cover.visible = ln(5) && t >= A.name - .15;
      sch.visible = ln(6); early.visible = ln(7) && t >= A.early - .05; early.scale.setScalar(Math.max(.01, back((t - A.early + .05) / .25))); lap.visible = ln(8) || ln(1); bib.visible = ln(9);
      gone.forEach((e, i) => { const q = t - (A.fired + .25 + i * .3); e.visible = ln(4) && q > -.8; const k = cl(q / 2.2); e.position.set(lerp(1.3 + i * .55, 3.55, k), 0, lerp(-1.0 - i * .1, WZ + .45, eio(k))); e.rotation.y = q < 0 ? 0 : 2.4; e.act = q < 0 ? 'idle' : 'walk'; });
      // the CV leaves your hands, the board spins round
      const fk = eio((t - A.cv + .1) / Math.max(.5, A.rater - A.cv - .2)); cv.visible = ln(10) && fk < 1; cv.position.set(lerp(.55, 0, fk), lerp(1.6, 2.4, fk) + .3 * sin(PI * fk), lerp(1.6, BZ + .15, fk)); cv.rotation.set(0, .3 * (1 - fk), .2 * sin(fk * 9)); cv.scale.setScalar(1.25 - .5 * cl((fk - .7) / .3));
      board.rotation.y = PI * eio((t - (A.rater - .35)) / .5);
    };
  },
  shots: `
1 cam top push | - | #tick
2 cam gs push long | gs:proud+present | #slideup
.@Hasn't cam brief push long | - | #thud:.5@brief
.@The#3 cam gs long | gs:star+cheer@incredible | #fanfare:.6@incredible
3 cam cal push long | jpm:smile+type | #pop@Booked ; #slide@moved ; #wah:.4@moved
4 cam board long | - | #tick@twelve ; #stamp@Fired
.@by cam exit push long | - | #door ; #squeak@Tuesday
5 cam night push long | des:tired+type | #clock@three ; #tick@mentions
.@Their cam cover push long | - | #paper ; #wah:.4@on
6 cam scheme long | js:smug+pointup | #scratch@mistake ; #ding@scheme
7 cam door push long | cit:grin+present | #stamp@week
.@Then cam door static long | cit:star+reach, lec:dead+facepalm@feedback | #squeak@feedback
8 cam lap push long | ts:smug | #count@model ; #ding@sixty
9 cam bib push long | you:sad+hold | #paper@bibliography ; #wah:.6@bibliography
10 cam kiosk long | - | #whoosh@CV ; #swoop@make ; #ding@SimplyTK ; #ding@fix
`,
};
export default D;
