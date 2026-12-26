# Building quant reel scenes: notes for writers

You get a few reels. The script, the voices and the word timings are done. You make the 3D scene, the labels and the working for each one, and hand it back finished and looked at.

## What is yours

- **Only your own scene file(s)**, named in your task, in `reels/formats/`. End each with `export default F;`. Nothing else in the repo changes. No git, no `add_quant.py`, no full renders, no other writer's file.
- If something in `core/` seems broken, work round it in your file and say so in your report.

## Read first, and only this

1. `core/lesson.mjs` (the whole file: every reel runs on it).
2. The existing file for your format (table below). Copy its header lines (imports, look, skin, little helpers) into your file, then write your own scene.
3. `sed -n 1,60p core/kit.mjs` and `core/base2.mjs` for shapes. Use grep for anything else. Don't print whole big files.

| Format | Copy the header from | Notes |
|---|---|---|
| Normal | `formats/scenes.mjs` | A proper place, with the firm's sign built into it (a sail, a sign over a bridge, a departures board). Not plain blocks on a plain colour. `SK.night`, `SK.dark` or `SK.light` |
| Blueprint | `formats/blueprint.mjs` | White lines on blue paper, measured lengths |
| Clay | `formats/clay.mjs` | Soft, dented, warm. Food and household things |
| Village | `formats/village.mjs` | A model village seen from above, in snow or grass |
| Comic | `formats/comic.mjs` | Flat colour, thick ink, speech balloons, action |
| Hacker | `formats/hacker.mjs` | Works from brightness: orange and red come out amber, everything else green |
| Paper | `formats/paper.mjs` | Cut-out layers, animals, nature |
| Noir | `formats/noir.mjs` | Black and white with one gold. Works from brightness. Casinos, detectives, safes |
| Vase | `formats/vase.mjs` | Near white = cream, mid grey = clay, near black = black. Rings, guards, warriors |
| Poster | `formats/poster.mjs` | Four flat colours. `orbit()` from fov 7 to 40 turns a flat poster into 3D. Good moment for that: the quip |
| Video call | `formats/call.mjs` | Three people in windows, one shared picture. The person who says the quip is `JOKE` |

## The script, line by line

`python3 -c "import json;[print(i+1,l['who'],l['text']) for s in json.load(open('reels/scripts.json')) if s['id']=='QQ49' for i,l in enumerate(s['lines'])]"`

Order of every reel: firm's sign, facts, question (`ask`), pause line, working, answer, quip (second to last line), ending (last line). `lesson()` runs all of that. You say what's in the scene and what goes on each line.

## What the picture has to do

1. **Mute it. The picture alone must explain the working.** Every step in the voice happens in the scene at the moment it is said: things move, split, light up, get counted. A still scene with text over it is a fail.
2. **One idea that is only this reel's.** Compare with the finished reels in your format. The same layout with new props doesn't count as new.
3. **Numbers and working stay** once they appear, until the end card.
4. **The working panel is short:** 3 to 5 rows, about 30 characters each, plus the answer box. It's there to back the picture up.
5. **The final question** is all that shows big. `lesson()` does it from line `ask`.
6. **Readable at phone size.** In the contact sheet each picture is 216 wide. If you can't read a label there, it's too small or there's too much on screen. Labels in the scene: `z` 44 or more.
7. **Fill the space.** The thing that matters should be big, in the middle of the free area, never cut off by the sides, never under the panel, the pinned question or the captions. Keep words away from the right edge and the bottom (the app's buttons go there).
8. **The quip:** you see who says it, up close, mouth moving, looking at us or at the thing they're joking about. People: `guest()` or move the camera to somebody already in the scene. Animals and objects: a jaw driven by `mouth(s, who, t)`. No label over their face.
9. **The first second** is the firm's sign, whole and readable, with the title under it.
10. No real people, no known characters, nothing gory, no swearing.

## How to work

1. Read the script. Decide the one picture that explains it, and what moves on each line. Then write the whole reel in one go.
2. `node core/render.mjs check QQ49` : loads it and tries every shot. `SKIPPED` means a mistake in that file.
3. `python3 /home/claude/tools/lines.py QQ49` : about 30 pictures (two for each line, the first second, the quip) on one sheet, `/tmp/s/sheet_QQ49.jpg`. **Read it and look at every picture.** For detail: `node core/render.mjs still QQ49 53.4,54.1`, then read `/tmp/s/QQ49_53.4.jpg`.
4. Fix, and look again. Usually two or three rounds. Look hardest at: the first second, the moment the question arrives, the change of layout just after the pause line, anything entering or leaving, every camera move, the quip.
5. `python3 core/precheck.py QQ49` once at the end: it also checks every sound effect and the music.
6. Work out the answer yourself in the check file named in your task: brute force or simulation, not the formula from the script. If the script is wrong, stop and say so in your report.

## Cheat sheet

- **y is the bottom** of `B` box, `R` rounded box, `C` cylinder, `poly`, `lathe`. `S` ball, `Q` card and `T` ring use their centre. `G(...)` groups. `.at(x,y,z) .rx() .ry() .rz() .sc() .in(parent)` chain. `N(n, i => ...)` makes a list. A colour ending in `!` glows. `poly([[x,y],...], depth, colour)` is any flat shape with thickness. `texq(w, h, (g, W, H) => {...})` is a panel you draw on. `rod(a, b, r, c)` / `setRod(m, a, b)` for lines that move. `lab(s, fn, w, h, x, y, z)` is a sign whose text changes.
- Times: `s.wt(line, 'word')` is when a word is said, `s.wt(line, 'word#2')` the second one, `s.u[line - 1].s` and `.e` the start and end of a line. In `facts`, `work`, `answer` and in `k.on`, `k.past`: `'9@away'`, or just `9` for the start of the line. Words are the ones **shown** (`20`, not `twenty`). Never use seconds from the clock: the laptop's timing is a little different.
- `set(s)` builds things and returns `t => {...}`, called every frame. Work everything out from `t`. Never add up from one frame to the next: frames are drawn in any order by several workers. Random numbers only from `rng('name')`.
- `eio` smooth, `eo` slows down, `ei` speeds up, `back` overshoots, `cl` keeps 0 to 1, `lerp(a, b, k)`. A move from a to b starting at t0 over d seconds: `lerp(a, b, eio((t - t0) / d))` (they clamp).
- Camera: `view(s, [[when, eye, look, fov, seconds], ...])` or `orbit(s, [[when, {at, az, el, h, fov}, seconds], ...])`. `h` = how many units fit from the top to the bottom of the screen. The point looked at sits in the middle of the free part of the screen, which `cy: [facts, question, working]` sets in pixels. `y0` = top of the working panel.
- `const k0 = intro(s, plate('FIRM', 'Title #49', w, h, {...}), x, y, z)` is the sign that lifts away, and gives the first camera key.
- `draw(k)` is for labels and lines, drawn sharp on top. Points are in the scene: `k.dim(a, b, 'text', colour, {k: k.on('3@10', .5)})` a measured length, `k.tag('text', [x,y,z], colour, {k, dx, dy, z})`, `k.line`, `k.path`, `k.arrow(x0,y0,x1,y1,c)` (screen pixels), `k.cross`, `k.tick`, `k.disc('3', x, y, r, c)`. Colours: w normal, s soft, g gold, b blue, n green, r red, p purple. `s.labA = t => ...` fades all of them.
- People: `cast: { c: ['s3 h:crop/brown t:tee/white l:navy f:black nomark', x, y, turn, { to: 'cam', arm: 'rest' }] }`. Skin s1 to s8. Hair: buzz crop side bun curly long afro spiky quiff bob pony mohawk curtain fringe braids locs slick mop pigtails flat parted. Tops: tee suit lab tux shirt hoodie puffer turtle robe dress apron vest stripe kit. Hats: `hat:hard/yellow`, beanie cap bucket santa top chef party crown grad helmet cowboy bowler viking police swim visor. `lash` for lashes, `beard:ginger`. Always `nomark`.
- `acts: { 3: 'c:worry+chin, c:happy+point@word' }`: face + arms, with a word to wait for.
  Faces: neutral smile happy grin smug sus angry rage flat sad cry shock scared sweat worry think love star sleep proud cringe focus tired pout money laugh bored nerv.
  Arms: rest talk point pointL pointup pointcam shrug cross hips hip1 think chin facepalm scratch cheer fist wave clap type hold show both read present offer phone reach stop thumbs thumbs2 surrender headhold gasp salute rub count droop drink eat pull push throwit steer run telescope.
- Sounds: `s.sfx.push({ n: 'coin', t: s.wt(9, 'one'), g: .4 })`. Known: pop click slide coin train creak fire beep wrong whistle swoop swish paper horn whoosh splash oar engine wind tick thud slideup slidedown owl ding. A few, on things you see happen.
- Music, `music: 'spy*.6'`: lofi funk spy techno doc epic folk quirky heist waltz surf western march (only these). Pick one that suits, not the same for every reel.
- `feats`: three of Quant puzzles, Brainteasers, Logic games, Mental maths, Probability, Sequences, Make a market, Timed OA prep, OA leaderboards, Daily challenges, HireVue prep, Interview questions.

## Things that have gone wrong

- A colour changed and nobody looked: the plate came out as a black blob. Look after every change, however small.
- Labels sitting on somebody's face during the quip.
- A person half hidden behind the thing they're meant to be next to, when seen from the side.
- A long line in the working drawn tiny to make it fit. `STYLE_DEBUG=1` in front of the still command tells you.
- Seconds typed in by hand, so the picture ran ahead of the voice on the laptop.
- Too much on screen: if a label isn't needed any more to follow the working, don't draw it bigger, leave it small and still.
