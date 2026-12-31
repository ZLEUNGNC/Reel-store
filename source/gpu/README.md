# The GPU factory

Draws check pictures and finished reels on the graphics card of ZL's laptop (RTX 4060).

**State (27 Dec, 3am):** works from end to end. On the RTX 4060 with nothing else running, a check sheet takes about 4 seconds and a finished reel about 23 (127 pictures a second), and it matches the old engine (0.25 of 255 at worst). GPU videos go in `finished\gpu`. Quality setting is CQ 23.

| File | What it does |
|---|---|
| `shaders.mjs`, `engine.mjs` | the drawing engine (WebGPU). Same steps and numbers as `core/rast.cpp` |
| `draw.mjs` | `video`, `still`, `sheet`, `same` (compares both engines), `card` |
| `labels.mjs` | the label check: `node gpu/labels.mjs QQ27,QQ94`, about a second a reel, runs anywhere |
| `factory.ps1` -> `factory.py` | the loop on the laptop, in its own folder `C:\Users\sleun\gpu-factory` |
| `variations.ps1` -> `../kit/window.py` | a second window in the same folder, only for the 7 variations. Primes go first; one run at a time |
| `look.txt`, `queue.txt` | jobs: check sheets, and finished reels |

**First, when picking this up:** read these in `C:\Users\sleun\reel-factory\source\finished` with the device tools: `_gpu_card.txt` (which card, and whether the pictures matched), `_gpu_log.txt` (what it has done), `_look\_same.txt` (one line per reel already drawn the old way: the difference at 8 moments. Over 1 outside Noir usually means two surfaces in the same place that flicker in the old engine: queue that reel in `gpu/queue.txt` to redraw it here).

**Making a scene**
1. Write the scene, then `node core/render.mjs check QQ27`, `node gpu/labels.mjs QQ27` and `node reels/tools/every.mjs QQ27` (every single frame, about 10 seconds). Fix what they say before looking at any picture.
2. `gpu/look.sh QQ27` asks for a sheet. Fetch the `.txt` and `.jpg` it names with `device_stage_files` (about 15 seconds), read them, fix, and look once more. Two looks a reel at most.
3. If the laptop doesn't answer: `python3 reels/tools/lines.py QQ27`, as before.
4. When a reel is good, add it to `gpu/queue.txt` (not `queue.txt`, which is the old loop).

**Variations of a finished quant reel** (`kit/vary.py`): `QQ501V` in `gpu/queue.txt` makes seven variants, one change each, in `finished\gpu\variations\QQ501`. On the laptop without Claude: `python kit/vary.py DIR QQ501` (or `QQ501 2,3,7` for some). Only number 4 (new hook and CTA) needs writing first: `reels/vary_hooks.txt`, then `voices/add_vary.py`, push, and `core/voice.py align`.

If the card can't draw a reel, `core/make.py` draws it the old way by itself.
