# Reel source

Everything needed to re-render the reels in `ready/` (on `main`) from scratch. 1080x1920, 30 fps, H.264 + AAC.

No text-to-speech is needed: the voice clips and their word timings are already here. Nothing here needs a key or an account.

- `READY.txt`: the 173 codes that are in `ready/`, separated by commas
- `INDEX.md`: every code with its file name, firm, scene line, script line, on-screen label, and whether its merch has been blanked

## Get it

This branch only has the source in it, so it downloads quickly (about 200 MB). The videos are on `main`.

```
git clone --depth 1 --single-branch --branch reel-source https://github.com/ZLEUNGNC/Reel-store
```

## Set up (once)

Made with Node 22.24.0, npm 10.9.9, Python 3.13.18, ffmpeg 6.1.1 (with libx264 and rubberband) and g++ 13.3.0, on Ubuntu 24.04.

```
cd Reel-store/source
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

They come out in `finished/` with the same file names as in `ready/`. On 2 CPU cores a reel takes about 3 to 4 minutes, two at a time, so all 173 take 5 to 6 hours. `W=4` renders four at a time. Without `--force`, reels already in `finished/` are skipped, so a stopped run can carry on.

`core/make.py all` also renders about 100 older reels that aren't in `ready/`.

## Two things `make.py` does by itself

**Checks first.** Before drawing, it looks at every reel for missing voice clips or word timings, mistakes in a scene, and sounds or music that don't exist. A reel with a problem is named at the start and skipped, and the rest carry on. To run only the check:

```
.venv/bin/python core/precheck.py 801,703        # or: all
```

**Only redraws shots that changed.** Each finished shot is kept in `build/shots/<ID>/` at full quality. On the next `--force`, shots that would come out the same are reused and the rest are drawn. Nothing needs to be said about what changed: it works it out from everything that goes into each picture. Reused shots are the same files, not encoded again.

- Changing the length of a line moves everything after it, so later shots are usually drawn again.
- `FRESH=1` in front draws the whole reel again. Deleting `build/shots` does the same.
- It takes roughly 15 to 25 MB a reel. It isn't in git.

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

Slower reels that solve one interview question. The number is the problem's row in ZL's sheet of 500, so QQ204 is problem 204.

- `reels/quant_1.txt`: the scripts. `python voices/add_quant.py` adds them to `scripts.json` and `lines.json` without touching any other reel, and lists the lines that still need a voice in `voices/todo_quant.txt`.
- `reels/quant.mjs`: the scenes. `core/quant.mjs`: everything the series shares (opening banner, header, captions, coloured numbers, answer box, ending).
- `voices` role `calm` is the narrator: the same voice as `rp`, slower and with longer pauses.
- Render: `core/make.py QQ204,QQ440 --force`

### Rules for new scripts
- **The first line is always, word for word: "[Firm] asked this question in a real interview."** Nothing before it. The story starts straight after. Never say "like this" anywhere, in the hook or the ending.
- **No countdown, no long thinking gap.** Say "Pause the video and try it yourself" and carry on after a very short pause (about 0.4 s). Word it differently in each reel: "Pause it here and have a go", "Pause now if you want to try it", "Have a go first. I'll wait."
- **Show something during the first line.** It runs 4 to 5 seconds, so don't leave the space under the banner empty.
- Ending: "And that's about it. Now lock in and ... at simplytk.com. Comment SimplyTK for the link." The middle changes, the website and the comment line don't.

### Drawing styles
The second set (scripts in `reels/quant_2.txt`) has one drawing style per reel. Each style is one file in `reels/styles/`, and `reels/quant2.mjs` says which reel uses which.

| File | Look | Reel |
|---|---|---|
| `notebook.mjs` | blue biro in a school notebook | QQ53 |
| `pixel.mjs` | 8-bit fantasy game | QQ424 |
| `comic.mjs` | comic book | QQ109 |
| `terminal.mjs` | green hacker terminal | QQ224 |
| `papercut.mjs` | cut-out paper | QQ97 |
| `neon.mjs` | neon signs | QQ392 |
| `noir.mjs` | black and white detective film, only the gold in colour | QQ411 |
| `vase.mjs` | Greek vase | QQ19 |
| `poster.mjs` | Swiss poster, huge type | QQ82 |
| `clay.mjs` | plasticine stop motion (3D) | QQ41 |
| `chat.mjs` | group chat, the messages are the captions | QQ196 |
| `news.mjs` | rolling news | QQ496 |
| `snow.mjs` | tiny model village (3D) | QQ127 |
| `crayon.mjs` | child's crayon drawing | QQ423 |
| `storybook.mjs` | watercolour picture book | QQ13 |
| `vase3d.mjs` | the first 3D look with the Greek vase filter over it | QQ229 |

**Which styles to keep making** (ZL, 24 Dec): default 3D (the first five: QQ204, QQ395 and so on count as one style), clay, snow, comic, terminal, papercut, noir, vase, poster, chat, and the 3D versions of the last seven. **Dropped, don't make more:** neon (QQ392), notebook (QQ53), pixel (QQ424), news (QQ496), crayon (QQ423), storybook (QQ13).

**Filters** (`core/filters.mjs`) go over a finished 3D frame, under the captions. Add `post: vase(clay)` to a 3D reel to get the vase look: black, orange clay and cream, ink round every shape, cracks. It works from brightness, so pick set colours by how light they are: near white = cream, mid grey = clay, near black = black.

`core/flat.mjs` is what they share: hand-drawn lines, paper and grain, seven kinds of caption, the moving view, and the SimplyTK ending in each reel's own colours. `k.L(5, 'coin')` is the moment "coin" is said in line 5, so drawings follow the voice even after a line is recorded again.
The pauses (`gaps`) are read by `node core/render.mjs meta`. Run that before `core/voice.py build` if you change them; `make.py` does it for you.

## Recording voices without a laptop

`.github/workflows/record-voices.yml` runs on GitHub whenever `voices/todo*.txt` changes on this branch. It records those lines with Fish and commits the clips to `voices/fish/`. The key is the repository secret `FISH_API_KEY`; it is not in any file. If the key is replaced, update the secret too.

## Christmas scripts

`reels/xmas_a.txt` is the ranked top 30, `reels/xmas_b.txt` the other 60. Header line: id, firm, title, best posting dates, funny /10, views /10. `look:` is the picture, `end:` the last line before the three feature bubbles and "Comment SimplyTK below for the link." None are recorded or drawn yet.
