# Reel source

Everything needed to re-render the reels in `ready/` (on `main`) from scratch. 1080x1920, 30 fps, H.264 + AAC.

No text-to-speech is needed: the voice clips and their word timings are already here. Nothing here needs a key or an account.

- `READY.txt`: the 173 codes that are in `ready/`, separated by commas
- `INDEX.md`: every code with its file name, firm, scene line, script line, on-screen label, and whether its merch has been blanked

**Running the factory** (setup, checks, planning, uploading): `kit/`. Start with `bash kit/setup.sh`, then `python3 kit/doctor.py`. The newest state is at the top of `BATCH.md`.

## Get it

This branch only has the source in it, so the videos aren't (since 31 Dec 2026 it lives in the private ZLEUNGNC/liferaft; it needs a GitHub sign-in with access to it).

```
git clone --depth 1 --single-branch --branch reel-source https://github.com/ZLEUNGNC/liferaft
```

## Set up (once)

Made with Node 22.24.0, npm 10.9.9, Python 3.13.18, ffmpeg 6.1.1 (with libx264 and rubberband) and g++ 13.3.0, on Ubuntu 24.04.

```
cd liferaft/source
npm ci
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
(cd core && bash build.sh)     # builds the fast renderer, rast.so (needs g++)
```

**Do run `build.sh`.** Without it, `core/rast.wasm` draws the same picture but a reel takes about 14 minutes instead of 3. `core/rast.dll` is the fast one for Windows. `make.py` says which one it's using on its first line: "native renderer" is the fast one.

## Render

One reel:

```
.venv/bin/python core/make.py 801 --force
```

A few: `core/make.py 801,703,S01 --force`

Every reel in `ready/`:

```
.venv/bin/python core/make.py $(cat READY.txt) --force
```

They come out in `finished/` with the same file names as in `ready/`. Every reel is cut into pieces that render side by side, so the whole machine is busy even for one reel. `W=4` uses four cores at a time (16 on a big machine by default). On a 13900HX a one-minute reel takes about half a minute when the machine is full. Without `--force`, reels already in `finished/` are skipped, so a stopped run can carry on.

`core/make.py all` also renders about 100 older reels that aren't in `ready/`.

## Leave it running (Windows)

`queue.txt` is a list of reel numbers. `watch.ps1` pulls this branch every 20 seconds and renders whatever is new. Paste this into PowerShell to start it:

```
cd C:\Users\sleun\reel-factory; git stash -q; git pull -q --ff-only; powershell -ExecutionPolicy Bypass -File source\watch.ps1
```

- `QQ35` means draw it. `QQ35#2`, then `QQ35#3`, means draw it again. `END` stops the loop once everything is drawn.
- It uses 16 pieces at a time, draws up to 20 reels in one go, and keeps the laptop awake while the window is open.
- It remembers what it has drawn in `build/tmp/done.txt`, so stopping and starting it again doesn't redraw anything.
- Everything it prints is also saved in `finished/_log.txt`.

## Three things `make.py` does by itself

**Checks first.** Before drawing, it looks at every reel for missing voice clips or word timings, mistakes in a scene, and sounds or music that don't exist. A reel with a problem is named at the start and skipped, and the rest carry on. To run only the check:

```
.venv/bin/python core/precheck.py 801,703        # or: all
```

**Only redraws shots that changed.** Each finished shot is kept in `build/shots/<ID>/` at full quality. On the next `--force`, shots that would come out the same are reused and the rest are drawn. Nothing needs to be said about what changed: it works it out from everything that goes into each picture. Reused shots are the same files, not encoded again.

- Changing the length of a line moves everything after it, so later shots are usually drawn again.
- `FRESH=1` in front draws the whole reel again. Deleting `build/shots` does the same.
- It takes roughly 15 to 25 MB a reel. It isn't in git.

**Keeps files under 95 MB.** GitHub takes 100 MB at most, so a long reel is saved again in two slow passes that use all of that.

## Check a change without a full render

```
node core/render.mjs check 703,801           # does the scene still build
node core/render.mjs still 703 2.5,8,20      # single frames, saved in /tmp/s/703_2.5.jpg
bash build/sheet.sh /tmp/703.jpg 703         # every shot of the reel on one picture (needs Pillow in python3)
```

## Where logos, merch and signs are built

### Chest logo (the white dumbbell on every character)

- `core/people.mjs`, line 108, `class Person`, constructor, "chest mark". It's stored as `this.mark` and attached to `this.torso`.
- Line 202, `bean()`: the same mark on background people.
- In a character's spec string, `nomark` removes it and `mk:1.2` resizes it.

### Firm names on clothes (blanked at the moment)

Firm names are left off anything worn or carried. That happens in one place: `isFirm()` in `core/pal.mjs`, line 7. Run any command with `LETTERS=1` in front and the lettering comes back:

```
LETTERS=1 .venv/bin/python core/make.py G01,604 --force
```

| What | Where |
|---|---|
| Firm colours `[main, second, trim]` | `PAL`, `core/pal.mjs` line 2 |
| Firm names as written on screen | `FIRMS`, `fullName()`, `core/pal.mjs` lines 10 to 18 |
| The flat face every merch panel is drawn on | `face()`, `core/merch.mjs` line 5 |
| Chest or back panel | `panel()`, `fpanel()`, `core/merch.mjs` lines 6 and 14 |
| Band round the torso (T-shirt or hoodie front and back) | `band()`, `fband()`, lines 7 and 11 |
| Bobble hat | `bobble()`, `fbobble()`, lines 8 and 12 |
| Big cap | `cap()`, `fcap()`, lines 9 and 13 |
| Putting merch on a character | `wear()`, line 16 |
| Small hats from a spec string (`hat:cap/red/TEXT`) | `hat()`, `core/people.mjs` line 78 |
| Small text on a top (`txt:TEXT`) | `core/people.mjs` line 107 |
| Lanyard card (`lan:royal/TEXT`) | `core/people.mjs` line 126 |

**To change all the big merch at once, change `face()`.** Which reel wears what is in the `wear(...)` call at the bottom of `def_G.mjs`, `def_S.mjs`, `def_6.mjs` (table `W6`) and `def_7.mjs`. A few props carried in the S reels (bottles, laptops, umbrellas) call `isFirm` inside their own scene in `def_S.mjs`.

### Wall signs

- `sign(text, w, h, {bg, c, font, d, glow}, x, y, z, ry)` in `core/kit.mjs`, line 53: a board with text on the front.
- `texq(w, h, draw, x, y, z, ry, opts)`, line 52: a flat panel you draw on yourself. `block()`, line 51, fits text into a box.
- **"Inside X" reels (702 to 706):** `fsign(firm, width, x, y, z)`, line 4 of `reels/def_7.mjs`, builds the framed firm sign in the firm's colours. `office()`, line 5, builds the room with that sign on the back wall. Changing `fsign()` changes all of them.
- Everywhere else, each sign is placed inside its scene's `set(s)`.
- `lab()` in `core/base2.mjs`, line 7: signs whose text changes during the reel.
- SimplyTK boards and posters: `stkLogo()` and `stkPoster()`, `core/base2.mjs` lines 29 and 30. The wordmark itself is `logo()`, `core/ui.mjs` line 19.
- Fight posters in the mog battles: `poster()`, `core/mog.mjs` line 21.

Firm signs written straight into a scene (reels in `ready/`). `block()` means the name is drawn on a prop:

| Reel | Name | Built with | Line |
|---|---|---|---|
| 203 | CITADEL | `sign()` | `def_2.mjs:77` |
| 205 | JPMORGAN CHASE | `sign()` | `def_2.mjs:137` |
| 206 | SIG | `sign()` | `def_2.mjs:167` |
| 207 | DELOITTE | `block()` | `def_2.mjs:201` |
| 603 | TWO SIGMA | `block()` | `def_6.mjs:86` |
| 702 | JANE STREET | `office()` | `def_7.mjs:10` |
| 703 | CITADEL | `office()`, `fsign()` | `def_7.mjs:43` |
| 704 | D. E. SHAW | `fsign()` | `def_7.mjs:72` |
| 705 | GOLDMAN SACHS | `office()` | `def_7.mjs:103` |
| 705 | GOLDMAN SACHS | `fsign()` | `def_7.mjs:104` |
| 706 | IMC | `office()`, `sign()` | `def_7.mjs:137` |
| 706 | IMC | `fsign()` | `def_7.mjs:138` |
| 706 | IMC | `fsign()` | `def_7.mjs:139` |
| S01 | OPTIVER | `block()` | `def_S.mjs:8` |
| S04 | SIG | `block()` | `def_S.mjs:90` |
| S09 | CITADEL | `block()` | `def_S.mjs:222` |
| T01 | DELOITTE | `sign()` | `def_T.mjs:9` |
| T02 | OPTIVER | `sign()` | `def_T.mjs:41` |
| T03 | BARCLAYS | `sign()` | `def_T.mjs:70` |
| T04 | UBS | `sign()` | `def_T.mjs:103` |
| W06 | GOLDMAN SACHS | `sign()` | `def_W.mjs:156` |
| Z02 | MORGAN STANLEY | `sign()` | `def_Z.mjs:39` |

### "INSIDE" and "OA PRACTICE" labels

- Drawn in `core/player.mjs`, line 154, in `over()`. The colours come from `PAL`.
- Turned on by `place: 'INSIDE|CITADEL'` or `place: 'OA PRACTICE|OPTIVER'` in the scene. `INDEX.md` shows which reels have one.
- The small "Not affiliated with..." line is `OV.foot` in `core/ui.mjs`, line 88. It's called from `core/player.mjs`, lines 152 and 153.

### Putting an image on a surface

The scenes don't load any image files. Everything is drawn in code, so there are no image assets to find. To use one, put it in `source/assets/`, load it once at the top of the file and draw it in a `texq` (`texq` is already imported in `core/merch.mjs` and the scene files):

```js
import { loadImage } from '@napi-rs/canvas';
const img = await loadImage(new URL('../assets/name.png', import.meta.url).pathname);

// a panel with the picture fitted inside it
const pic = (w, h, bg = '#ffffff') => texq(w, h, (g, W, H) => {
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const k = Math.min(W * .86 / img.width, H * .8 / img.height);
  g.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k);
}, 0, 0, 0, 0, { res: 700 });
```

`w` and `h` are in scene units (a character is about 1.75 tall). `res` is pixels per unit.

## What's in each folder

| Folder | What it is |
|---|---|
| `core/` | The engine. `rast.cpp` renderer, `gfx.mjs` its wrapper, `kit.mjs` shapes and text, `props.mjs` props, `people.mjs` characters, `ui.mjs` captions and overlays, `screens2.mjs` the SimplyTK screens, `player.mjs` runs a reel, `render.mjs` command line, `voice.py` joins the clips, `sound.py` makes the music and effects and mixes, `make.py` does it all |
| `core/fonts/` | Every font used |
| `reels/def_*.mjs` | The scenes: set, cast, cameras and shots. The first character of a code picks the file (703 is in `def_7.mjs`) |
| `reels/script_*.txt` | The scripts. `scripts.json` is built from them by `python3 voices/build_lines.py` |
| `voices/fish/` | The voice clips |
| `build/align/` | Word timings for each clip |
| `build/timing/` | Line timings for each reel |
| `sfx/`, `sfx-kit/` | Recorded sound effects. The music and the other effects are made in `core/sound.py`, so there are no music files |

Changing a scene, sign or piece of merch doesn't touch the voices or the timing. Changing the words in a script does, because the new line needs its own clip.

## Firm logos

Firm names on merch, signs, lanyards, chests and the INSIDE / INTERVIEW / OA PRACTICE labels are drawn as the real logos from `assets/logos/` (white masks, tinted at draw time). This is on by default; `LOGOS=0` turns it off. New firms: add `assets/logos/<NAME>.png` (name in capitals, letters and digits only) or an alias in `core/logos.mjs`.

## Quant question reels (QQ...)

**The 500 questions are in `reels/questions_500.tsv`** (tab separated, one row each). Row 204 is reel QQ204. The `used` column is not kept up to date: a question has been done if its QQ number is in `reels/scripts.json`. Work out the answer again before using one (`reels/quant_check.py`).

Slower reels that solve one interview question. The number is the problem's row in ZL's sheet of 500, so QQ204 is problem 204. **3D only** (ZL, 25 Dec).

### The eleven formats

| Format | File | Reels |
|---|---|---|
| Normal | `reels/quant3.mjs` | QQ204, QQ35, QQ254 |
| Normal, on a film set | `reels/formats/scenes.mjs` | QQ440 (ship), QQ395 (bridge at night) |
| Blueprint | `reels/formats/blueprint.mjs` | QQ47, QQ420 |
| Clay | `reels/formats/clay.mjs` | QQ41, QQ227 |
| Model village | `reels/formats/village.mjs` | QQ127, QQ156 |
| Comic | `reels/formats/comic.mjs` | QQ42, QQ228 |
| Hacker | `reels/formats/hacker.mjs` | QQ96, QQ385 |
| Paper | `reels/formats/paper.mjs` | QQ218, QQ444 |
| Noir | `reels/formats/noir.mjs` | QQ201, QQ409 |
| Greek vase | `reels/formats/vase.mjs` | QQ229, QQ434 |
| Poster | `reels/formats/poster.mjs` | QQ9, QQ356 |
| Video call | `reels/formats/call.mjs` | QQ168, QQ368 |

**Dropped, don't make more:** neon (QQ392), notebook (QQ53), pixel (QQ424), news (QQ496), crayon (QQ423), storybook (QQ13), and everything else in 2D. Their files stay in `reels/styles/` only so an old reel can be drawn again.

### How every one runs

1. The firm's sign fills the first second, then lifts away.
2. The facts. Each number appears when it is said, both in the scene and as a small plate, and **stays**.
3. The question, big. Only the last bit, the thing being asked ("What's the fewest flips that's sure to open it?"), not the whole problem again.
4. The pause line, with two bars on the question. Then the question shrinks and stays at the top until the end card.
5. The working. A panel under the scene fills up one line at a time, and nothing in it is ever taken away.
6. The answer in a box.
7. **A quip.** Somebody in the scene says one short, dry line about the problem, in a second voice, and you see them say it. Every quant reel has one (ZL, 25 Dec).
8. The ending with three real site features that suit the problem.

**Look (ZL, 25 Dec):** he likes a proper place with the firm's sign built into it (the sail on QQ440, the sign over the bridge on QQ395) more than plain blocks on a plain colour. QQ9 starts as a flat 2D poster and the camera swings round to show it is 3D: that is `orbit()` in `core/lesson.mjs`.

To check a finished video, `python core/look.py finished/QQ35-*.mp4` prints its length, loudness and last lines and makes a sheet of pictures. `--loop` measures the join of a looping reel.

For the quip, `guest(s, who, {...})` brings a person in front of the camera from any side, whatever angle the scene is seen from. `mouth(s, who, t)` opens the mouth of anything that isn't a person (the snowman in QQ127, the pigeon in QQ228). If the speaker is already in the scene, move the camera to them instead (QQ254, QQ440, QQ395).

`core/lesson.mjs` does all of that, and `core/skins.mjs` holds the plates, fonts, colours and captions of each format. A reel only says what is in the scene and what goes on each line, so a new one is about 30 lines.

### Rules for the scripts

- **The first line is always, word for word: "[Firm] asked this question in a real interview."** Nothing before it. Never say "like this" anywhere.
- **The question is a line of its own**, straight before the pause line.
- **The pause line is one of these:** "Pause the video, put your answer in the comments, and follow for more puzzles." or "Pause the video, try it yourself, and follow for more problems." (puzzles and problems can swap). No countdown, no long gap.
- One idea a line, and say why. Plain English. Keep jokes out of the explanation: there's one, and it's the quip.
- **The quip is the line just before "And that's about it."** Add its voice to the `voices` line (`voices n=calm r=jack`) and give it its own letter (`r: Is there a prize for {twenty fifth|25th}?`). Eight words or so, no swearing, and it only works for this problem.
- **Two endings, half the reels each (ZL, 25 Dec), so we can see which one works better.** The end card works with both.
  - **A:** "And that's about it. Now lock in, and practise the next one at simplytk.com. Comment SimplyTK for the link."
  - **B:** "And that's about it. Over {fifteen thousand|15,000} students use simplytk.com for puzzles like this. Comment SimplyTK for the link." (His own words, so "like this" is fine here and nowhere else.)

### What ZL wants from a batch (25 and 26 Dec)

- **Pick problems you can see.** If it's only numbers, choose another one. A graph is fine now and then. Don't use up all the good ones first.
- **The picture explains the working with the sound off**, and every scene has its own idea.
- Listen to every quip. A flat one gets recorded again. **It has to make sense from that reel alone**, using only what the voice has said and what's on screen. "Sorry everyone, I was on mute" went out after the bit it was about had been cut, and ZL spotted it (26 Dec). If you change a script, read the joke again.
- Look at the awkward moments: the first second, things entering, camera moves, the quip. Check it at phone size, and keep words clear of the bottom and the right edge.
- **Nothing goes on GitHub or Coconut until it's drawn and checked.** Post and schedule only what he says.
- The two endings have to come out equal over everything planned, and styles spread evenly.
- **5 scene writers a batch**, whole reels each. Scripts and voices first, in one push. Stills and contact sheets, never test videos.
- Captions: one short, casual, lowercase line that teases and never gives the answer away, then about 5 hashtags, `#simplytk.com` first, then the firm, then the topic. No emoji. `ready/CAPTIONS.md` on `main` has plenty to read first. Don't edit that file.
- After a week of posts, compare views and saves by style, hook, quip and ending, and make more of what works. Change one thing at a time.

A big batch has its own plan file: `BATCH.md` is the 200 from 25 Dec. `reels/IDEAS.md` has a picture idea for every one of them, `reels/WRITERS.md` and `reels/tools/` are what the scene writers use.

### Making a new one

1. Write the script in `reels/quant_5.txt` (or the next number) and run `python voices/add_quant.py`. It adds the script and its lines without touching any other reel, and lists what still needs a voice in `voices/todo_quant.txt`. Push, and GitHub records it (see the next section).
2. Add the answer to `reels/quant_check.py`, worked out by brute force or simulation, not copied from the sheet. `python reels/quant_check.py` runs all of them.
3. Add the reel to its format's file with `lesson({...})`:
   - `n` lines, `ask` = the line with the question, `feats` = the three features, `cy` = where the middle of the scene sits on screen during the facts, the question and the working, `y0` = top of the panel.
   - `facts: [['3@10', 'row on', '10 min', 'b']]`: when, label, value, colour.
   - `work: [['9@away', '{b|10 min} away', '9@back', ' + {n|10 min} back']]`: one row, its parts appearing as they are said. `{r: ['9@5', '5']}` at the end puts something on the right, `{b: '✗'}` changes the number in front.
   - `answer: ['12@3', '3 km an hour']`.
   - `set(s)` builds the scene and returns what moves. `draw(k)` draws lines, lengths and labels on it: `k.dim`, `k.tag`, `k.line`, `k.path`, `k.arrow`, `k.cross`, `k.disc`. They take points in the scene, so they stay attached to it.
   - `'9@away'` is the moment "away" is said in line 9; `'9@10#2'` is the second "10". Drawings follow the voice even after a line is recorded again.
4. `node core/render.mjs meta`, then `core/voice.py build QQ254`, then stills of every line, then `core/precheck.py QQ254`.
5. Add the number to `queue.txt`. `QQ254#2` draws it again after a fix.

`node core/render.mjs meta` also has to run whenever the pauses (`gaps`) change; `make.py` does it for you.

**Filters** (`core/filters.mjs`) go over the finished 3D frame, under the text, so numbers and labels are always sharp. Comic, hacker, paper, noir, vase and poster each have one. The vase, noir and hacker filters work from brightness, so pick scene colours by how light they are (vase: near white = cream, mid grey = clay, near black = black; hacker: orange and red come out amber, everything else green).

Voices: `calm` is the usual narrator (the same voice as `rp`, slower and with longer pauses).

## Recording voices without a laptop

`.github/workflows/record-voices.yml` runs on GitHub whenever `voices/todo*.txt` changes on this branch. It records those lines with Fish and commits the clips to `voices/fish/`. The key is the repository secret `FISH_API_KEY`; it is not in any file. If the key is replaced, update the secret too.

## Sung reels (333)

`voices/song/` holds the finished sound (`333.flac`) and the time of every word and beat (`333.json`). `make.py` uses those as they are. To change the song, edit `score333.py` (tune, words, speed), then run `prep333.py`, `make333.py` (about 4 minutes) and `mix333.py` in that folder. Those three need `fluidsynth`, `fluid-soundfont-gm`, `pocketsphinx`, `praat-parselmouth` and `mido`; rendering doesn't. The scene is `reels/song333.mjs`: one entry in `ROOM` for each day. The tune is public domain, the words are ours.

## "Only 1% can pause" reels (334)

`reels/pause334.mjs` is a loop of exactly 100 frames with one winning frame, so 1% is true. The offer is the text in `hud`. If the pose, the camera or `WIN` changes, make the outline again:

```
node core/outline.mjs 334 mask.png && python core/outline.py mask.png assets/pause/334.png
```

The sound is one loop of 8 beats from `voices/song/mix334.py`.

## Christmas scripts

`reels/xmas_a.txt` is the ranked top 30, `reels/xmas_b.txt` the other 60. Header line: id, firm, title, best posting dates, funny /10, views /10. `look:` is the picture, `end:` the last line before the three feature bubbles and "Comment SimplyTK below for the link." None are recorded or drawn yet.
