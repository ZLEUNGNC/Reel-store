# The 200 quant batch (started 25 Dec 2026)

**Starting a new batch? Read `NEXT_BATCH.md` first: a new chat, and every script checked before any scene.**

ZL asked for 200 more quant reels from `reels/questions_500.tsv`, spread evenly over the 11 styles and over two endings, on top of the 25 already made.

**State, 30 Dec 02:15, the 100 (b4) (this wins over everything below):**

- ZL, 30 Dec 01:19: 100 reels in four groups of 25. "DO NOT COMPROMISE ON QUALITY OR VARIETY". Be ready for 100 more in the same split.
  - **Quant QQ501-QQ526** (`kit/short/b4/`, checks `reels/checks/b4_q.py`, all 26 marked by `kit/rules.py`). Each ends with a teaser line (`kit/short/b4/tease.txt`, `TEASE` in `kit/gen.py`, read fast in `core/voice.py`) over a sped-up clip of the next reel being solved (`kit/teaser.py`, to do). Chain order is by number: post them in that order. Consecutive reels never share a style.
  - **Lessons LT01-09, LR01-08, LB01-08** (`reels/script_E.txt`): opener card is a firm logo with the question (TITLE); the voice says "Part N of 16 of becoming a quant trader / researcher / an investment banker" and ends "Next up: X. Follow for part N+1."
  - **Normal NB01-NB19** (`reels/script_F.txt`) and **mog battles 805-810** (`reels/script_D2.txt`). MIT vs Imperial **816-820** (`reels/script_D3.txt`, from the MIT thread) are drawn at 15 fps, 540x960 (`reels/lofi.txt`, done in `core/make.py`). Picture notes: `reels/notes_816_820.md`.
  - **Two-part harder problems OL01A/B-OL13A/B**: being written. UK audience: say what the competition is in one line.
- `voices/add_scripts.py script_E ...` adds only those script files (never `build_lines.py`). `kit/contracts.py` checks lesson openers and endings, mog matchups and lines, Climb endings, and that no teased reel is the same style as the next.

**State, 29 Dec 05:00, Renn reels (this wins over everything below):**

- ZL, 29 Dec 04:28: "yes go" on the Renn memes. His character: green top, brown trousers, boots, **red and gold scarf**, a straw in his mouth, hands in his pockets, "the look should be close". He says the 12 Renn videos he sent are his own.
- Format, from those videos: "In this town, you never [X] Renn." Somebody does. Renn wins with one tiny move and a huge result. Deadpan line. "And that's why." Then the SimplyTK line.
- 30 ideas: `kit/short/renn/all30.txt`. The best 10 are `reels/renn_1.txt`, ids **RN01 to RN10**, one firm each. Voices: `voices/add_renn.py` (like add_quant), being recorded on GitHub. Captions: `kit/short/renn/captions.txt`.
- Renn's look is `reels/renn/_renn.mjs` (`RENN` spec). New in `core/people.mjs`: `straw`, `bell`, `flake`, and arm poses `pocket1`, `pocketgive`, `pocketpoint`, `pocketup`. Nothing else uses them.
- Scenes: one file per reel in `reels/renn/`, loaded by `reels/renn.mjs` from `def_R.mjs`. Writers' brief with a different place for each reel: `reels/renn/BRIEF.md`. `kit/draft_renn.py` makes estimated timings.
- **05:06: all 10 are drawn on the laptop and checked** (eight moments each, every Renn line, sound transcribed back, sizes). In `finished\gpu` as `RN01-...mp4` to `RN10-...mp4`, 26 to 34 seconds. RN02's last word was re-recorded as "Even firmer" (heard as "fermor"). RN03 was drawn twice (`RN03#2`) so the split dice read as two halves.
- **09:47: all 10 drawn again with ZL's own phonk track** (`assets/music/renn.flac`, `music: 'renn*.8'`; `core/sound.py` now plays a real file if `assets/music/NAME.flac` exists).
- **29 Dec 11:30: 21 more Renn reels drawn and checked**, all in `finished\gpu`:
  - RN11-RN20 (`reels/renn_2.txt`): aura-farmer feats (earth split, meteor, wave, mountain...), slow RN01 pacing.
  - RN21-RN30 (`reels/renn_3.txt`): the features ZL wants pushed: **Climb, 1v1, CV Rater, OA prep**. Climb ones end "Comment Climb for an invite" (def `word: 'CLIMB', wordfor`). New Climb app screen in `core/screens2.mjs`.
  - RN31 (`reels/renn_4.txt`): fast cuts on normal music, phonk only on shots whose camera has `aura` (def `drop: 'renn*.7'`, mixed in `core/sound.py` `drops`).
  - His hands: pose `inpockets` (arms down, hands hidden, bulges in the trouser pockets). Music: ZL's phonk `assets/music/renn.flac` at .45. Voices for RN reels are slower (`aura` in `core/voice.py`).
  - `every.mjs` runs out of memory here on RN26 and RN27 (7 GB machine); the laptop drew them fine.
- **11:50: music rule (ZL): the phonk plays exactly while Renn is on screen.** Defs RN11-RN31: `music: '<bed>*.35', drop: 'renn*.7', dropWho: 'renn'`; `core/render.mjs` `seenWin` steps through the frames and finds when his head or chest is in the picture. Surprise reveals (his name out of the script, unseen until his reveal line, phonk hits on the reveal): RN21, RN22, RN25, RN29, RN31. All 21 redrawn and checked.
- **12:05: endings (ZL):** from "And that's why" to the end card is one low slow shot of Renn, phonk to the last frame (`endWho: 'renn'`, optional `endCam`). All 21 redrawn.
- Coconut connector was down all morning (502). ZL: "don't post any renn stuff yet".
- **Not on `quant-reels` or Coconut.** Waiting for ZL to watch them. Captions are ready. The other 20 ideas are in `all30.txt` if he wants more.

**State, 28 Dec 02:10, new Claude (this wins over everything below):**

- **28 Dec, noon: batch b3 is FINISHED.** All 120 are drawn, checked, on `quant-reels` and in the tracker. **29 Dec to 3 Jan is all scheduled on Coconut** (301 posts, 8:45 to 21:00, plans in `plan-28-31-dec.csv` and `plan-1-3-jan.csv`). Nothing is planned after 3 Jan. Coconut only lists the next 200 posts. Nobody has listened to the 120. The six repeats taken out are in `kit/short/later/`. **Never reuse scene layouts to save usage: ZL wants reels kept different.**
- ZL said yes at 01:45 to **rewording 17** (the 14 below plus QQ22 kilometres, QQ433 what counts as one, QQ237 is it possible) and to **swapping 6 repeats**: QQ343 QQ12 QQ214 QQ213 QQ464 QQ293 are out of b3, kept in `kit/short/later/` for later in January. In their places, same style, firm and ending: QQ119 QQ195 QQ157 QQ297 QQ1 QQ172. QQ72 and QQ327, which do work, now also ask "Is it possible".
- The laptop drew all 38 at 00:44 to 00:56. The 12 clearer ones for 31 Dec have been looked at and **are on `quant-reels`** in place of the old ones.
- Redraw: QQ74 (firm's name ran over a roof). The six old ones QQ10 QQ191 QQ467 QQ37 QQ493 QQ93 need `#2` once their new line is recorded.
- ZL's drawing window is open and waiting.

**State, 28 Dec 00:40:**

**In the drawing queue now** (last 38 lines of `gpu/queue.txt`):
- 12 lines, 11 other reworked reels and the lion: QQ383 183 159 437 332 128 48 457 339 259 231 320. The videos on GitHub are the **old** versions. All are on 31 Dec, and must be replaced before that day is scheduled.
- 26 of the new 120: QQ7 464 477 77 374 279 208 5 202 488 213 146 17 147 479 83 343 58 369 289 366 74 45 350 84 263.

**The 120 for 1 to 3 Jan** ("do what you need for the 120 except drawing", "use 3 workers only to slow usage"). He then stopped the work at 19:20 on 27 Dec and hasn't restarted it, so ask first.
- All 120 are written, checked by code, captioned and **recorded**. 27 have real word timings. For the other 93: `core/voice.py align`, `kit/heard.py b3`, `kit/ready.py b3`.
- Scenes: groups 1 to 13 of 33 are done and looked at (52 reels). `kit/GROUPS_b3.md` has every group. 20 groups (68 reels) are left.
- Groups 14 (clay) and 16 (comic) are half written: the transfer package, not in the repo. Nobody has checked them. Group 15 (village) hasn't started.
- When a group is finished: `kit/ship.sh`. When all are: `kit/tracker.py b3`, then `kit/plan.py` for 1 to 3 Jan.

**To finish the 120, in this order:**
1. **26 scenes are finished but not in the drawing queue:** QQ22 QQ367 QQ158 QQ78 QQ89 QQ337 QQ121 QQ18 QQ206 QQ39 QQ12 QQ319 QQ370 QQ347 QQ163 QQ214 QQ15 QQ447 QQ397 QQ101 QQ451 QQ219 QQ245 QQ376 QQ358 QQ301. Apart from QQ337 they still have estimated timings. Run `ONLY=QQ..,QQ.. python3 core/voice.py align`, `python3 kit/heard.py b3`, `python3 kit/ready.py b3`, look again at quick moments, then `kit/ship.sh`. QQ163 and QQ337 wait for their new wording.
2. **Reword the 8 new ones** in the table below, if he says yes, **before** drawing their scenes: QQ163 QQ187 QQ251 QQ286 QQ299 QQ337 QQ394 QQ468. Change `kit/short/b3/STYLE.txt`, run `kit/gen.py b3`, `voices/add_quant.py`, push once. The changed lines get recorded.
3. **68 scenes to make**, groups 14 to 33 in `kit/GROUPS_b3.md`, 3 writers at a time (section 9 of the handover has the prompt): QQ44 QQ293 QQ148 QQ38 QQ70 QQ182 QQ287 QQ334 QQ330 QQ443 QQ393 QQ394 QQ491 QQ99 QQ425 QQ433 QQ11 QQ143 QQ252 QQ498 QQ407 QQ416 QQ388 QQ484 QQ242 QQ72 QQ454 QQ408 QQ275 QQ439 QQ281 QQ116 QQ144 QQ299 QQ300 QQ378 QQ468 QQ273 QQ251 QQ29 QQ123 QQ459 QQ237 QQ269 QQ465 QQ280 QQ52 QQ223 QQ181 QQ286 QQ448 QQ6 QQ327 QQ81 QQ160 QQ476 QQ225 QQ361 QQ184 QQ154 QQ312 QQ59 QQ345 QQ85 QQ187 QQ296 QQ145 QQ190. Ideas are in `reels/IDEAS_b3.md`, exact numbers in `reels/checks/b3_*.py`. Look at every sheet, fix, `kit/ship.sh`, mark "seen".
4. He opens the drawing window. Fetch, check, put on `quant-reels`.
5. `kit/tracker.py b3`, pick 29 unused normal reels, `kit/plan.py` for 1 to 3 Jan with the gym post at 9:00 on 1 Jan. Schedule only the days he names.

**Waiting on his yes: 14 reels to reword** (he said "dont fix yet"; he hasn't answered since). The rules that came from it are at the end of reels/tools/b3_brief.md.

| Reels | State | Problem |
|---|---|---|
| QQ10, QQ191, QQ467, QQ37 | drawn, planned 30 and 31 Dec | no solution, but asked as if there is one |
| QQ493, QQ93 | drawn, planned 30 and 31 Dec | "in order", without saying which end is first |
| QQ163, QQ337, QQ299 | new | no solution, but asked as if there is one |
| QQ394, QQ286 | new | which end is first |
| QQ468 | new | doesn't say you can start in any cave |
| QQ251 | new | "person 4": fourth in line, or strength 4? |
| QQ187 | new | doesn't tell you what to do with the tiles |

QQ377, QQ71 and QQ302 have the same fault but are already posted: leave them. QQ10 and QQ191 were taken off 28 Dec for this, and QQ494 and QQ303 went in. QQ337 is held out of the drawing queue. **Don't schedule any of the 14 until they're fixed.** The drawn ones need a new voice line and a redraw (`#2`).

**Older, 27 Dec 4pm:**

- **120 more quant reels for 1 to 3 Jan** (ZL, 3:39pm): 40 a day, 60 with each ending. "do what you need for the 120 except drawing", "use 3 workers only to slow usage". Batch **b3**. State at 4:25pm:
  1. **Done:** all 120 scripts (`kit/short/b3/`), every answer checked by code (`reels/checks/b3_a/b/c.py`), captions, a picture idea for each (`reels/IDEAS_b3.md`).
  2. **Recording on GitHub**, about 10 lines a minute, saved every 150 lines. 1,457 lines, so until about 7pm. If it has stopped with lines missing: `python3 voices/add_quant.py`, commit, push.
  3. **Scenes:** `kit/GROUPS_b3.md`, 33 groups, 3 writers at a time. They work on estimated timings (`kit/draft.py`) until the voices are in.
  4. **When clips arrive:** merge, `ONLY=QQ7,.. python3 core/voice.py align`, `python3 kit/heard.py b3`, `python3 kit/ready.py b3` (puts in the real timings). `kit/ship.sh` refuses reels without clips, so ship a group only after that.
  5. **After every group:** look at every sheet, `kit/ship.sh "QQ.. QQ.." "message"`, tick the group.
  6. At the end: `python3 kit/tracker.py b3`, `kit/plan.py` for 1 to 3 Jan with 29 unused normal reels plus the gym post. Drawing waits for the Legion.
- "We can fill those slots with sth else": no new mog battles or apple reels needed after they run out (29 and 30 Dec).
- New tools in `kit/` (setup, doctor, script maker, ship, tracker, planner). They replace the ones that were only in the old workspace. `kit/gen.py` must not be run for b2.
- A full transfer package for another Claude was made at 4pm. Only one Claude works on this branch at a time.

**27 Dec 2:55pm:**

- **12 reels were rewritten and rebuilt because they were hard to follow** (ZL, 2:18pm: "not enough explanation or the graphics are a bit confusing", like submarine 396, sweets 43 and lifejackets 110, which stay as posted). QQ383 183 159 437 332 128 48 457 339 259 231 320. More steps are said out loud, and the picture shows each step. They're 73 to 99 seconds (he said longer is fine if it's needed). Questions, quips, endings and captions are the same, so A against B isn't affected. The other 149 that weren't scheduled were read and looked at, and left alone.
- **They're at the end of `gpu/queue.txt` and NOT drawn yet.** The Legion was off. They draw when ZL opens the GPU window (about 5 minutes). Then: fetch from `finished\gpu`, look at eight moments of each, replace them in `quant/` on `quant-reels`, and put the new lengths and "planned, not scheduled" in `tracker.csv`. The videos of these 12 on GitHub now are the OLD ones, so don't add them to Coconut before that.
- **The plan has all 12 on 31 Dec**, traded for reels with the same ending. 40 quant and 10 normal a day still holds, no firm twice in a row.
- **Ram pump:** 904 is scheduled today at 17:30 (B05 gym came out). 902 on the 28th 17:30, 905 on the 29th 17:30, 901 on the 30th 11:15, 903 on the 31st 12:30. All five are on Coconut.
- Amazon quant reels are all on the 31st.
- 28 Dec is scheduled (50 posts, 8:45 to 21:00). 29 to 31 Dec is NOT: ZL said "Schedule tmrs", so ask before each day.
- What makes a reel hard to follow, for next time: a step the voice skips ("so it's 132"), a rule stated without why, more than one thing moving or lit at once, a label on top of the thing it's about, and a figure that jumps to a place it didn't walk to.

**27 Dec 9:10am:**

- **All 200 are drawn, checked and on GitHub**, branch `quant-reels`: `quant/` has all 225 videos, with `captions.txt` and `tracker.csv` (113 A, 112 B, posted times and links).
- Of the last 18, six had something hidden or overlapping (QQ401 457 108 126 402 36). Fixed and drawn again.
- **27 Dec is scheduled on Coconut:** 50 posts on simplytk.ai, 8:45 to 21:00, 40 quant and 10 normal. All 302 to 305 Christmas reels had already gone out under other names, so there were none left to post.
- **28 to 31 Dec is planned, NOT scheduled.** `plan-28-31-dec.csv` on `quant-reels` (time, reel, Coconut id, caption). It needs ZL's OK first. The quant ones aren't on Coconut yet: add them from `https://raw.githubusercontent.com/ZLEUNGNC/Reel-store/quant-reels/quant/FILE`. Mog battles run out on the 29th, Apple reels on the 30th.
- **Ram pump reels 901 to 905 are finished**: scenes in `reels/def_9.mjs`, videos in `ram-pump/` on `quant-reels`. Not on Coconut until ZL has watched them. `nofeat: 1` in a scene stops the first sentence of the closing line turning into a tick on the end card.
- `334-only-1-percent-can-pause` stays off Coconut until he says so (it needs a discount code).
- **Yesterday's 24 quant reels, read from Instagram at 9am:** 20 passed 1,000 views, middle one 1,239. Best: QQ35 Optiver 2,248, QQ229 J.P. Morgan 2,162, QQ385 HRT 2,084, QQ127 McKinsey 2,083, QQ440 Jane Street 1,881. Stuck: QQ204 Amazon 155, QQ409 UBS 163, QQ444 G-Research 433, QQ96 Amazon 657. All 24 had ending A, so nothing on A against B yet.

**Older state, 27 Dec 4:25am, 7% of the usage left (this wins over everything below):**

- Quant: the first 102 are drawn and looked at (the train too, fine to post). 80 of the last 98 are drawn and their sheets were looked at.
- **The last 18 are sent to the card WITHOUT anyone looking at their pictures**, to save usage: QQ401 457 108 437 36 320 436 235 126, then QQ310 115 445 383 417 14 200 466 402. At 8:05 look at each finished video first. Things to look for: the question covering the top of the scene after the pause, a caption running into the board, words hidden behind the board. Fix, then `QQ..#2` in `gpu/queue.txt`. If one isn't in the queue it didn't pass the checks or wasn't finished: see `gpu/GROUPS.md` 22, 26 to 30.
- **ZL, 4:18am:** put the finished reels on GitHub, and the ram pump scripts, voices and scenes too. He's asleep now.
- **Ram pump reels (ZL, 4:19am: "treat the 5 ram pump reels as normal production, but let me see them tmr basically").** So GitHub is fine, but nothing goes on Coconut until he has watched them. IDs 901 to 905, scripts in `reels/quant_ram.txt`, voices being recorded by the GitHub job. Still to do: word timings (`core/voice.py align` with ONLY=901,..), one new scene file `reels/def_9.mjs` in the old 3D style (like `def_S.mjs`, one shared ram pump prop that clacks), then the card, then show him. All 20 scripts: `/home/claude/ram/ram_pump_20.txt`.
- The ram pump trend: a wave of near-identical shorts from the last few weeks, all opening like "Your water tank sits 150 feet above a river. No motor, no fuel, no electricity. So how do you get the water up there?" The five scripts now open with a take on that. No separate meme page was found.

**27 Dec: what ZL asked for**

- **3:05am:** build the 98 that are left, 5 workers at a time, checked and drawn with the GPU factory (`gpu/README.md`). He's leaving the Legion on and may be awake at 3am to paste PowerShell lines.
  Start with the groups in `gpu/GROUPS.md` (30 groups, prompt included). First 5 reels through the card together: note the speed for ZL, he wants the real 5-at-once number.
- **How to spread them (ZL, 2:18am, this wins over anything below):** 40 quant + 10 normal a day, 27 to 31 Dec, so the 200 last 5 days. Don't put all the good ones in one day: spread the trading firm and bank quant reels, and the merch, evenly over the 5 days. 1 Apple and 1 mog battle a day at most. Never repost one that did badly. Only repost ones that did well (over about 1,800 views; around 1,200 is average). About 18 A and 22 B a day makes all 225 come out equal. At 8:05 plan all 5 days, but schedule only 27 Dec, show him the plan and get his OK for the rest.
- **What his analysis of 169 reels says** (whole text: `/home/claude/reel_analysis.txt`). His own priorities come first (Christmas, New Year, 1 Apple, 1 mog battle). Fill the rest of the 10 normal ones with firm merch, the best format: S01 bucket hat, G10 tie at a wedding, S08 tattoo, G08 fleece at the barber, if they're unposted. Quant: trading firms and banks did better than tech, UBS, BCG and Citadel on a small sample, so give the first ones the best slots. Every cover should show a firm.
- **8:05am:** "schedule a 8am upload of all 200 reels into github and posting of 40 tomorrow of quant reels and 10 or the normal reels, prioritizing christmas and new year based reels and apple fork and mog battle reels (only 1 mog battle reel and apple reel per day tho so only 1 each tmr)". Upload with captions (`/home/claude/cap/captions.txt`) and the A/B tracker (`/home/claude/cap/tracker.csv`), files under 100 MB, hosting branch `quant-reels`. Posts: 50 on simplytk.ai, 15 minutes apart, 40 quant split evenly over styles and endings.
- The train (`QQ9#3`) was drawn at 13:31 on 26 Dec. Look at it before posting: the view may only change after the answer.
- The first 102 are being drawn the old way (started 23:53).

**Where it's got to (26 Dec, 11pm)**

- 102 of the 200 are built, checked and in `queue.txt`, with `QQ9#3` (the train). None are drawn yet: ZL starts the loop when he has the Legion.
- ZL asked to stop there to save usage. 98 are left to build. Their scripts, voices and word timings are done, so only the scene is missing:
  - blueprint: 472 495 428
  - call: 66 118 134 136 138 153 180 331 403 410 125 311 71 328 310 115 445
  - clay: 283 360 398 405 421 427 493
  - comic: 93 192 265 308 339 346 359 375 414 473 487 110 164
  - hacker: 325 471
  - noir: 27 46 94 98 111 406 159 185 205 259 304 305 340 353 383 417 14
  - normal: 210 124 246
  - paper: 55 63 133 256 268 335 357 372 373 415 436 235 126
  - poster: 494 221 10
  - vase: 60 62 113 114 211 298 379 384 401 457 108 437 36 320 200 466 402
  - village: 313 438 20
- The endings only come out equal once all 200 are posted.
- Captions and the A/B tracker are ready in the working folder. They go on GitHub once the reels are drawn.

**Rules he set for this batch**

- Two endings. **A** is the old one. **B** says "Over 15,000 students use simplytk.com for puzzles like this." All 225 come to 113 A and 112 B. What matters is that it's equal once everything planned has been posted, not every day.
- No new reel goes on GitHub or Coconut until it's drawn and checked. Scripts, voices and scenes on this branch are fine.
- Don't post the runaway train (QQ9) until the new version is drawn: the view only changes after the answer, during the quip. `QQ9#3` is in the queue.
- Nothing is scheduled past 26 Dec until he says so. The plan is 25 a day, spread evenly over styles and endings.
- After a reel is drawn: caption in his style, and its ending (A or B) in the tracker.
- Later: try the graphics card (RTX 4060) for saving the videos.

**Where things are**

| What | Where |
|---|---|
| Scripts | `reels/quant_6.txt` (12, all B) and `reels/quant_b2_STYLE.txt` (188) |
| Every answer worked out again | `python3 reels/checks/run.py` (338 checks). The exact grids and numbers for the pictures are in there too |
| Scenes | `reels/formats/b2_*_a.mjs` (first 12), then `b3_*.mjs` and on |
| Notes for scene writers | `reels/WRITERS.md` |
| What's drawn | the laptop's `finished` folder, `queue.txt` for what's waiting |

**The questions, by style** (a bold number has ending B)

| Style | New | A | B | Questions |
|---|---|---|---|---|
| Normal | 15 | 5 | 10 | **49** **243** 65 129 4 215 197 **131** **209** **234** **239** **386** **210** **124** **246** |
| Blueprint | 19 | 9 | 10 | **365** 24 **48** 64 **68** 88 **128** 207 **240** 257 **363** 400 **441** 462 **472** 489 **495** 262 **428** |
| Clay | 19 | 9 | 10 | **382** 16 **25** 26 **43** 92 **117** 162 **171** 276 **283** 332 **360** 398 **405** 418 **421** 427 **493** |
| Village | 19 | 8 | 11 | **120** 2 **69** 87 **122** 155 **166** **170** 174 **183** **199** 231 **241** 302 **313** 371 **438** 449 **20** |
| Hacker | 19 | 9 | 10 | **483** **37** 40 **140** 151 **194** 253 **260** 325 **333** 362 **364** 387 **389** 396 **422** 455 **471** 474 |
| Poster | 19 | 8 | 11 | **467** **3** 31 **76** 165 **191** 233 **247** 258 **303** 377 **431** 446 **450** 456 **494** **221** 232 **10** |
| Comic | 18 | 8 | 10 | **323** **32** 67 **90** 93 **192** 248 **265** 308 **339** 346 **359** 375 **414** 473 **487** 110 **164** |
| Paper | 18 | 8 | 10 | **381** 28 **54** 55 **61** 63 **133** 161 **256** 268 **335** 357 **372** 373 **415** 436 **235** **126** |
| Noir | 18 | 8 | 10 | **244** 27 **46** 94 **98** 111 **406** 159 **185** 205 **259** 304 **305** 340 **353** 383 **417** **14** |
| Vase | 18 | 8 | 10 | **380** 60 **62** 113 **114** 211 **298** 379 **384** 401 **457** 108 **437** 36 **320** 200 **466** **402** |
| Video call | 18 | 8 | 10 | **413** 66 **118** 134 **136** 138 **153** 180 **331** 403 **410** 125 **311** 71 **328** 310 **115** **445** |
| All | 200 | 88 | 112 | |

The 25 made before this are all ending A.
