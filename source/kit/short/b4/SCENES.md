# Batch b4 scenes: brief for writers (lessons, normal, mog battles, two-part problems)

Work in `/home/user/src/source`. No git. One command at a time.

**Read first:** `reels/renn/BRIEF.md`, the sections "Learn the format from these", "What ZL wants", "Checks" and "Finish with". They hold for you too (put your reel id where it says RNxx). Then this file. Where they differ, this file wins.

## Your file

One file per reel, exporting `default { ID: { ... } }`:

| Reels | Folder | Loaded by |
|-|-|-|
| LT01-LT09, LR01-LR08, LB01-LB08 (lessons) | `reels/lessons/ID.mjs` | `reels/def_L.mjs` |
| NB01-NB19 (normal) | `reels/normal4/ID.mjs` | `reels/def_N.mjs` |
| 805-810, 816-820 (mog battles) | `reels/mog/ID.mjs` (key as a string: `{ '805': {...} }`) | `reels/def_8.mjs` |
| OL01A-OL13B (two-part problems) | `reels/olymp/ID.mjs` | `reels/def_O.mjs` |

Imports from a folder file start with `../../core/...` and `../../reels/...`. Don't edit anyone else's file or anything in `core/`. If you truly need an engine change, report it.

Scripts: `reels/script_E.txt` (lessons), `script_F.txt` (normal), `script_D2.txt` and `script_D3.txt` (mog), `script_O.txt` (problems). They're being recorded: **never change a word**. Report any line that's wrong or unclear. Timings in `build/timing/ID.json` are estimates; the real ones come in later. Tie everything to words (`.@word`, `!cue`, `s.wt(line, 'word')`), never to seconds. Real voices run about 30% faster than the estimates.

**Every reel looks different.** Use the place given below. No set, layout or camera plan shared with any other reel, not even the other part of the same problem. No ready-made scene parts.

## Lessons (LT, LR, LB): "Part N of 16 of becoming a quant trader / researcher / an investment banker"

- **Opening shot, every lesson:** the firm's logo (the FIRM field; logos in `assets/logos/`, see how `def_9.mjs` and `def_N.mjs` show a firm) big and sharp, with the lesson question (the TITLE) on screen under it. The voice says "Part N of 16..." over it. It never says the firm or the question; the picture does. Put "PART N/16" small in a corner through the reel.
- Then the lesson in its own world. Numbers and working stay on screen once they appear. One thing moves or is lit at a time. Small worked example before the general idea, as the script does.
- The last line ("Next up: X. Follow for part N") gets its own card: the next topic as a question, with "PART N/16" and a follow arrow. Lessons are a series: the opening card and the next-up card look the same in every lesson of one series (T, R or B); everything between them is new.
- End card mode that fits (see `core/ui.mjs`), `stk` matching. Look at `def_N.mjs` (N01-N09 are earlier money lessons) for how a teaching reel is built. Don't copy their sets.

| Reel | Place |
|-|-|
| LT01 expected value | A seaside arcade at night, a dice booth with a neon "6 WINS £10" sign; a counter ticks through 600 rolls |
| LT02 linearity | A house-party cloakroom, ten coats on numbered hooks, guests in a queue |
| LT03 variance | Two archers at a castle range; arrow spreads on two targets |
| LT04 market maker | A fish market at dawn, a chalkboard with bid and ask |
| LT05 make a market | An interview room high in a glass tower, a whiteboard where the quote narrows |
| LT06 conditional probability | A casino table, two dice under a cup, the 36-square grid lit on the felt |
| LT07 Bayes | A football stadium filled with 1,000 people; the positives stand up |
| LT08 Kelly | A racecourse betting ring, a pot of coins growing or shrinking with each bet |
| LT09 option | Whatever thing the script uses, in a real shop or venue for it |
| LR01 what a QR does | A research lab with walls of charts at night |
| LR02 mean vs median | A village pub; someone very rich walks in and the average jumps |
| LR03 correlation | A beach: ice-cream van queue and sunburn, two charts on beach huts |
| LR04 regression | An allotment, plant heights against sunlight, the line through the points |
| LR05 overfitting | A tailor's shop: a suit that fits one mannequin perfectly and nobody else |
| LR06 Sharpe | A theme park, two rollercoasters with the same height, different rides |
| LR07 normal / CLT | A museum hall with a giant bean machine (Galton board) |
| LR08 backtesting traps | A detective's office with old newspapers pinned up |
| LB01 what a banker does | A City skyscraper deal room at midnight, the view over the river |
| LB02 three statements | A bakery: three ledgers on the counter, flour on everything |
| LB03 EBITDA | A café; the numbers peel off in layers like a cake being cut |
| LB04 enterprise value | Buying a whole shop: the till, the loan, the cash in the drawer |
| LB05 time value of money | A railway station: £100 now on one platform, next year's train on the other |
| LB06 DCF | An orchard; future harvests shrink as they get further away |
| LB07 comps | An estate agent's window and a street of similar houses |
| LB08 LBO | A rooftop bar bought with a crane lifting blocks of debt |

## Normal (NB): past hit topics, with SimplyTK features

- Show the firm (FIRM field) in the first second: logo on a sign, a lanyard, a cap, a tote.
- **Each reel shows its feature's real screen, big and readable**, when the script talks about it: `screen(g, W, H, mode, t, o)` in `core/ui.mjs`, modes `climb`, `1v1`, `cv`, `oa`, `board`. Read `reels/renn/BRIEF.md` "RN21 to RN30" for how, and the facts you may show. Climb reels end "Comment Climb for an invite": `word: 'CLIMB', wordfor: 'for an invite'` in the def.

| Reel | Place |
|-|-|
| NB01 larping Jane Street | A Shoreditch coffee shop, laptop stickers, a lanyard worn to order a flat white |
| NB02 larping Citadel | A packed Jubilee line train to Canary Wharf |
| NB03 larping Goldman | A gym; he's "on a call" between sets |
| NB04 Father Time skips Jane Street | A clockmaker's workshop in the sky, giant hourglasses |
| NB05 Tooth Fairy skips Citadel | A child's bedroom at night, moonlight, the fairy at the window |
| NB06 HRT cap at the darts | Alexandra Palace darts stage, crowd in fancy dress, the scoreboard |
| NB07 Optiver cap at the January sales | A department store on Oxford Street, sale signs, a queue at the doors |
| NB08 D. E. Shaw tote at Borough Market | Market stalls, oysters, a scale reading 250 g |
| NB09 firms as flatmates | A shared flat as a cut-away doll's house, one firm per room |
| NB10 firms as a group project | A library study room at 2 a.m., whiteboard chaos |
| NB11 firms as New Year's resolutions | The river by the London Eye at midnight, fireworks |
| NB12 day 1 at Citadel | A trading floor, rows of screens, one chair that matters |
| NB13 day 2 at Jane Street | The canteen; lunch decided by a bet |
| NB14 day 1 at BlackRock | A city street where everything carries a small BlackRock tag |
| NB15 "my daughter's at Jane Street" | A Christmas dinner table, relatives, crackers |
| NB16 the night before the Optiver test | A bedroom desk at 2 a.m., desk lamp, energy drinks |
| NB17 almost winning the 1v1 | A lecture hall, phone under the desk, the 1v1 screen |
| NB18 Jane Street's pace | An athletics track; questions fly past like hurdles |
| NB19 came home from uni | A terraced street; Mum at the door, neighbours at windows |

## Mog battles (805-810, 816-820)

- Learn from `reels/def_8.mjs` (801-804) and `core/mog.mjs` (`mogKit`, `setMog`, `sizeOf`, `TIERS`, `poster`): the slow turn ("the light hits the cheekbone"), shrinking characters, tier calls on screen, the witness to camera, crowd "Ooooohhhh!".
- **The MOGGED moment, once per reel, on the knockout only:** the shot carries `#mogged ; bw^1.5 ; mogged:MOGGED~360^1.5` (see 801's shot 17). Nobody speaks over those 1.5 seconds.
- University names are plain text, no crests. Real landmarks, as in the table.
- 816-820 have picture notes in `reels/notes_816_820.md`; follow them (in 816 the whale stays out of shot until the reveal). They're drawn at 15 fps and half size later; build them normally.

| Reel | Place |
|-|-|
| 805 Oxford vs Imperial | Exhibition Road to the Round Pond in Kensington Gardens; a swan at the end |
| 806 Cambridge vs LSE | The Mathematical Bridge over the Cam, Queens' College; the Backs behind |
| 807 Cambridge vs Warwick | Punts on the Cam; the pole stuck in the mud; the goose |
| 808 Oxford vs Warwick | Radcliffe Square, the Radcliffe Camera; the nan with her phone |
| 809 King's vs Imperial | The Somerset House ice rink at night, its Christmas tree, the Strand |
| 810 UCL vs LSE | Inside the LSE library: the spiral ramp under the glass roof, a strict librarian |
| 816-820 | As in the notes file |

## Two-part problems (OL01A-OL13B)

- These are proper maths. **Clarity first**: would someone who has never seen the problem follow it with the sound off? Numbers and working stay on screen once they appear. One thing moves or is lit at a time. Figures walk, they don't jump. Exact numbers and checks are in `reels/checks/b4_ol.py`.
- Opening shot: the source (e.g. "IMO 1988 · PROBLEM 6" or "PUTNAM 1992 · A6") and the hook statistic as big text, then the question. Put "PART 1/2" or "PART 2/2" in a corner.
- Part A ends on the problem still open, with a "PART 2" card for "Follow so you don't miss it". Part B opens with a short recap of the question.
- Part A and part B are in the same world, so viewers know it's the same problem, but **different sets and camera plans** (e.g. outside, then inside).

| Problem | World |
|-|-|
| OL01 Vieta jumping | A tall library ladder; the pairs are rungs; a frog jumps down them to zero |
| OL02 windmill | Dutch tulip fields; the dots are posts, the line is a long windmill sail |
| OL03 magician | A theatre stage with red, white and blue boxes and 100 cards |
| OL04 counters | A café table in Istanbul, a board that runs off the edges; diagonal colour stripes |
| OL05 random dots on a ball | A planetarium dome; the circle warm-up on a clock face first |
| OL06 party | A house party; friendships as red strings, strangers as blue |
| OL07 split 1976 | An Alpine sweet shop: 1976 sweets split into bags |
| OL08 pentagon game | A pentagon-shaped town square in Warsaw, numbers on five lamp posts |
| OL09 any 10 numbers | A market with price tags and two baskets on scales |
| OL10 happy ending | City Park in Budapest in 1933; the dots are pigeons, the rubber band a ribbon |
| OL11 Buffon's needle | A French château's wooden floor; needles, then a wire circle |
| OL12 five dots on a ball | A planet with five lighthouses, sliced by a glowing plane |
| OL13 lion and man | A Roman arena seen from above, sand, the lion's and man's paths drawn |
