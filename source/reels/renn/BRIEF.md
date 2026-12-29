# Renn reels: brief for scene writers

Work in `/home/claude/chk/Reel-store/source`. No git. One command at a time.

## What these are

Short vertical meme reels (1080x1920) in our own 3D engine for SimplyTK's Instagram. They copy the shape of the "Renn" memes:
"In this town, you never [do X to] Renn." Somebody does. Renn, calm, hands in his pockets, straw in his mouth, wins in one tiny move with an enormous result. A deadpan line. "And that's why." Then the SimplyTK line.

Scripts: `reels/renn_1.txt` (already recorded or being recorded: never change a word; if a line is wrong or unclear, report it). Scripts are also in `reels/scripts.json`.
Timings: `build/timing/RNxx.json` are estimates for now. The real ones replace them later. **Tie everything to spoken words** (`.@word` cuts, `!cue` on a shot line, `s.wt(line, 'word')` in code), never to seconds, so it all moves by itself when the real timings go in.

## Your file

One file per reel: `reels/renn/RNxx.mjs`, exporting `default { RNxx: { ... } }`. Every `.mjs` in `reels/renn/` not starting with `_` is loaded by itself (see `reels/renn.mjs`). Don't edit anyone else's file, or any file in `core/`. If you truly need an engine change, report it instead.

## Learn the format from these

- `reels/def_9.mjs` (901 to 905): the newest normal reels. Copy the *way* they are written: `mood`, `title`, `end`, `stk`, `music`, `cast`, `set(s)` returning `(t, c) => {}`, and the `shots` text. Don't copy their sets.
- `reels/def_D.mjs` (mog battles): dramatic moments, crowds, big reveals.
- `core/player.mjs`: how `shots` is read (camera words, `ins`, `cam`, `two`, `push`, `crash`, `at>`, `look>`, `!cue`, `#sound`, `pop:`, `box:`, `.@word`).
- `core/people.mjs`: `EXPR` (faces) and the arm poses near `pocket:`.
- `core/props.mjs` (`PR.*`), `core/base2.mjs` and `core/kit.mjs` (shapes `G B R C S T D`, `texq`, `block`, `sign`, `house`, `tree`, `hill`, `lamp`, ...).

## Renn

`import { RENN } from './_renn.mjs';` and use `RENN` as his cast spec. Never change his look.
- Face: mostly `flat` (half-lidded, bored) or `smug`. Never shocked, never laughing.
- Arms: `inpockets` ALWAYS (hands hidden in his trouser pockets, bulges at his sides). From RN11 on his hands never come out, ever. Never use `pocket`.
- He never runs, jumps or waves. He walks slowly, or doesn't move at all. Everyone else moves a lot.
- His lines are tiny. Give each one a close-up.
- His straw is the group `person.straw` on his head (see `has('straw')` in `core/people.mjs`). You may tilt it in your scene's update (for a sip, or a twitch at the payoff), never remove it.

## What ZL wants (his taste, from months of feedback)

1. **Every reel looks different.** Your place is given below. No set, layout or camera plan shared with another reel, not even to save time. No ready-made scene parts.
2. Real places with character, not plain blocks. A camera move that reveals something. Sharp text.
3. **The payoff must be big and clear**: its own shot, a beat of stillness, then the effect (things crack, fall, fly, freeze), with sound. Then cut back to Renn not caring.
4. One thing moves or is lit at a time. Figures walk to places, they don't jump. No label on top of the thing it's about. Labels (`pop:`, `box:`) only where they add something.
5. Would someone with the sound off follow it?
6. Sounds: only those in `FXS` in `core/sound.py`. Music: one style per reel from the ones used in `reels/def_*.mjs` (`phonk`, `epic`, `orch`, `folk`, `waltz`, `tense`, `spy`, `western`, `horror`...). Don't all pick the same one.
7. End card: `end: { mode: ..., who: 'renn,X', arm: ['pocket', ...] }` with `stk` to match (see how 901 to 905 do it, and the modes in `core/ui.mjs`).
8. The firm in the title line shows its own logo on its people (`firm:NAME` or `lan:colour/NAME` in a spec) or a sign (`sign`, see `fsign` in `def_9.mjs`). Every reel should show its firm early.

## Checks (all must pass before you finish)

```
node core/render.mjs check RNxx
node gpu/labels.mjs RNxx
node reels/tools/every.mjs RNxx
node core/render.mjs still RNxx 1,5.5,12    # single frames in /tmp/s/RNxx_1.jpg etc.
bash build/sheet.sh /tmp/RNxx.jpg RNxx      # every shot on one picture
```
`python3 core/precheck.py RNxx` will say clips are missing until the voices are in: ignore only that.

**Look at your pictures yourself** and fix what you see: things inside each other, faces hidden, the payoff not visible, text over the thing, black blobs, empty frames. Two looks per reel at most, then move on.

## Places (one per reel, all different)

| Reel | Firm | Place and payoff |
|-|-|-|
| RN01 | Jane Street | Snowy mountain pass. A castle wall with three huge gates, a host in a fur coat. Door three opens on a goat. Renn walks through the wall between gates two and three (wall crumbles round his outline). The goat follows him. |
| RN02 | J.P. Morgan | A grand bank on a city street at dusk, big front pillars. One handshake: shockwave, pillars crack and fall, every window on the street drops out together. Banker covering Renn's other pocket. |
| RN03 | SIG | A candle-lit tavern, a wooden table, a SIG trader with chips. The die rolls, lands, splits clean in half (three up and four up). The trader pays him three coins and half a coin, cut. |
| RN04 | Goldman Sachs | An interview room high in a tower with a big window over a village. While Renn "looks", the window shows snow melting, blossom, apples, snow again; the interviewer's desk sign and chair get grander each time (promoted twice). |
| RN05 | Optiver | An exam hall inside a clock tower, rows of desks, a giant clock face on the wall. "Done" before the start. The tower clock's hands spin backwards; outside, the sun goes back the wrong way. |
| RN06 | Google | A very tall tower in a town square, floors numbered. Renn at the top. The egg falls; the camera follows it down. The pavement shatters into a crater; the egg sits in the middle, whole. Second egg in a frying pan at the end. |
| RN07 | Two Sigma | A king's throne hall in a mountain castle. The coin lands on its edge and stays. Then it rolls out of the hall, through the gates, down the snowy mountain road, the king running after it. |
| RN08 | Jane Street | An outdoor trading desk on a hilltop, open sky, a big weather board and a thermometer. Renn looks up; the clouds slide apart. Next day: the thermometer sits on 10 all day (show the sun moving, needle not moving). |
| RN09 | Citadel | A trading-floor canteen, glass wall onto rows of screens. A shouting trader. Renn sips soup through his straw (hands in pockets). One sip: every screen flips to the same number in a wave. |
| RN10 | Deloitte | An assessment-centre hall, one table, spaghetti, tape, a marshmallow, a group arguing. Renn puts the marshmallow on one strand and lets go: it shoots up through the roof, past clouds, past the moon (camera follows). Everyone points at Renn; Renn points at the marshmallow. |

## Finish with

One line per reel (done, or what's left), and any script line that's wrong or unclear.


## RN11 to RN20: the aura style (ZL loved this, it wins over anything above)

Scripts: `reels/renn_2.txt`. **Copy the camera and pacing of `reels/renn/RN01.mjs`** (read its `shots` and its `gap`):
- Renn is shot from low down looking up: `low renn orbit long f26`, `low renn orbit- long f30`, `xcu renn static dutch long`. Slow orbits, long holds. Never a crash or snap on Renn.
- Fewer cuts: every shot line has `long` (or `static`), and use few `.@word` cuts. Aim for 2.5 to 3.5 s per shot on average (the sheet header shows it).
- Pauses: a `gap: { line: seconds }` in the def, like RN01: about 1 to 1.5 s before each Renn line and before "And that's why", and 2 to 3 s right after the big feat so the spectacle plays with no talking. Feats get footage: a long shot, things happening, sound.
- Everyone else can panic, snap and crash. Renn never moves fast and never takes his hands out.
- The feat is HUGE and readable: the earth splitting, a meteor stopping, a wave freezing, a mountain cracking. Debris, dust, shake, a wide shot that shows the scale, then a low shot of Renn not caring.

| Reel | Firm | Place and feat |
|-|-|-|
| RN11 | Citadel | A long straight road through snowy fields to a glass office, a trader blocking it. Renn's boot tap: the earth splits down the road, a chasm opens between the trader and the office. |
| RN12 | Two Sigma | A town square at dusk, a quant with a tablet showing 99%. A burning meteor fills the sky; people run. Renn looks up; it stops dead, then flies back up. |
| RN13 | Optiver | A seafront office. The sea rises into a giant wave over the building. It freezes solid into ice; Renn walks underneath it to the door. |
| RN14 | Jane Street | An office with a huge window onto a mountain. Two chairs facing, a staring contest, a clock speeding up. Renn blinks once: the mountain splits in half behind the interviewer. |
| RN15 | Morgan Stanley | A bank basement with a giant round vault door. He looks at it: it falls off its hinges flat, then the whole wall behind falls over. |
| RN16 | McKinsey | A glass-walled meeting room high up, a partner with slides. Everyone claps. Renn nods: a shockwave ring, every window in the street shatters in sequence, projector dies. |
| RN17 | BlackRock | A river gorge, a broken bridge, a guard. Renn walks off the edge; chunks of bridge rise out of the water under each step and drop behind him. |
| RN18 | Jane Street | A street with an office building, people carrying boxes. The whole building lifts off, floats over town and lands by a river; camera follows. |
| RN19 | Goldman Sachs | A snowy grey valley, analysts lined up for a photo, a photographer with a tripod camera. Renn half-smiles: clouds part, snow melts in a wave, flowers spread across the valley, the camera explodes. |
| RN20 | Deloitte | An office with a window onto a town. At "Look outside": the town shown cleared of snow, the river straight, a mountain sliding to a better spot. |

## RN21 to RN30: Renn and the SimplyTK features (newest, wins over everything above)

Scripts: `reels/renn_3.txt`. Same aura style as RN11 on (copy `RN01.mjs`'s camera and `gap`, 4 s silent hold after the big feat, low slow orbits on Renn, `inpockets` always, hands never out). Look at `reels/renn/ref/`: the real Climb app (`climb_demo_*.png`), our engine's Climb screen (`climb_screen_engine.png`) and a Renn reference (`renn_reference_nap.jpg`: golden light, epic sky, long quiet spectacle).

**Each reel shows its feature's real screen, big and readable**, at the moment the script talks about it. The screens are drawn by `screen(g, W, H, mode, t, o)` in `core/ui.mjs` (see `core/screens2.mjs` for `climb`): put one on a phone (`phone('climb', x, y, z, { h, o })`, see `reels/def_Z.mjs`), a laptop, a giant billboard or the sky (a `texq` that calls `screen`). Modes: `climb` (o: `{ done, score, right, wrong, per }`: at `done` seconds it lands on the final score, e.g. 60, "Summit"), `1v1`, `cv` (o: `{ from, to, lines }`: the score counts up from `from` to `to`, `lines` are its suggestions), `oa`, `firms`, `board` (leaderboard). Facts you may show: Climb is 45 s of mental maths, +3 right, −1 wrong, first finish counts, Summit = 20 right no misses = 60 pts. 1v1: one ranked run each, even hours apart. CV Rater: score out of 100 and which lines to change first. OA prep: guides for 69 firms. Never show a real player's name.

**Climb reels (RN21, RN25, RN29)** end on "Comment Climb for an invite": put `word: 'CLIMB', wordfor: 'for an invite'` in the def so the end card's comment box types CLIMB.

| Reel | Feature | Place and feat |
|-|-|-|
| RN21 | Climb | A golden-hour mountain valley. A Jane Street quant shows 50 pts on a giant Climb screen in the sky. Renn's run: the screen fills itself, lands on 60, Summit; the mountain behind grows a new peak with RENN carved in it. |
| RN22 | 1v1 | A duel arena on a hilltop, VS banner, the 1v1 screen huge between them. Three challengers one by one: one logs off and walks away, one leaves with a suitcase, then a giant armoured boss blots out the sky. "Next." The boss kneels. |
| RN23 | CV Rater | A Goldman office, the CV Rater on a big wall screen. The score climbs past 100 to 101, the screen cracks and sparks. Then the recruiter's own CV appears with red lines. |
| RN24 | OA prep | A town at night. Online tests fly in like letters from three directions; they stamp themselves. Every window in town lights up gold with an offer, at once. |
| RN25 | Climb | The Climb leaderboard becomes a literal mountain: players standing on ledges at their score heights, a creator with a ring light near the top. Camera rises past the clouds to Renn's name glowing in orbit. |
| RN26 | 1v1 | A student's bedroom at 3 a.m., phone glowing with the 1v1 screen. Cut to a moonlit barn: Renn asleep on a hay bale, the leaderboard above him says first. |
| RN27 | CV Rater | A grand JP Morgan lobby. The banker's six-page CV vs Renn's one page, both scanned on a big CV Rater screen: 41 vs 100. Renn's page says RENN in gold. The six pages fold in half by themselves. |
| RN28 | OA prep | Optiver exam room, then a vast valley from above. On "Three two three" the ground splits into giant 3, 2, 3 shaped chasms; camera pulls up to space. |
| RN29 | Climb | A uni campus square. A student plays Climb on a big screen: 40 pts. Renn's turn: the questions answer themselves; 60, Summit; clouds roll off the mountain behind like an audience. |
| RN30 | OA prep | A careers library with tall shelves. 69 glowing firm guides fly off the shelves and stack into a tower through the roof into the clouds. |

## RN31: fast cuts, phonk only on Renn

Script `reels/renn_4.txt`. The opposite pacing for everyone else: **lots of quick cuts** (1 s or less) round a busy town square full of people playing Climb on phones and a giant Climb screen, shouting scores, a nan with 38. Music: `music: 'quirky*.5'` (normal bed) and `drop: 'renn*.7'`, plus `word: 'CLIMB', wordfor: 'for an invite'`.
**Put the word `aura` in the camera of every shot that is on Renn doing something big** (from "Then it was Renn's turn" to "It bowed", and his line "You can"): only on those shots the normal music cuts out and the phonk plays. Those shots are the RN01 style: low, slow orbit, `long`, the town frozen and silent around him, the Climb screen filling to 60 Summit, the leaderboard bending forward like a bow. Everything else: fast, `crash`, `whip`, handheld.

## Music rule and surprise reveals (ZL, 29 Dec 11:40: newest, wins over everything)

- **The phonk plays exactly when Renn is on screen, and only then.** This is automatic now: defs have `music: '<bed>*.35', drop: 'renn*.7', dropWho: 'renn'`, and the mixer works out from the frames when Renn's head or chest is in the picture. Check it with `node core/render.mjs cues RNxx` (the `aura` list = the seconds the phonk plays). So a stray glimpse of Renn in the background = a blip of phonk: keep him fully out of shots he shouldn't be in.
- **Surprise reels: RN21, RN22, RN25, RN29, RN31.** Their scripts no longer say his name; he's "him". **Renn must not be seen at all until his reveal line** ("Then he stepped up" / "Then he played his run" / "Then he took his go" / "Then it was his turn"). Hide him (out of every frame: off to one side, behind something, or `root.visible = false` until the reveal word, then he's simply there). The reveal shot is the big moment: low, slow, the phonk hits. The first `aura` window in `cues` must start at the reveal word.
