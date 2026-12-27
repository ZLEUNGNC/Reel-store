# Making 12 finished reels clearer

You are updating the 3D scenes of short puzzle videos that are already built. ZL watched some reels and said the explanation was too thin or the graphics were confusing. The words have been rewritten; you bring each picture in line with them. This is an edit, not a rebuild: keep the set, the look, the characters, everything up to the pause, the joke and the ending exactly as they are.

Work in `/home/claude/chk/Reel-store/source`. Read `reels/tools/writer_brief.md` (rules, checking steps) and the parts of `reels/WRITERS.md` you need. Then for each of your reels:

1. Old script: `git show c48a9f9:source/reels/scripts.json` (python: find your id, print the lines with numbers). New script: `reels/scripts.json`. Note which line numbers changed or moved. `n:`, `ask:`, `work`, `facts`, `answer`, `acts`, camera steps, `s.wt(line, 'word')`, `s.u[..]` and `at('9@..')`/`past('9@..')` in the scene all point at line numbers and at spoken words, so every one after the change has to be moved to the right line and to a word that is really there.
2. Every new sentence needs its own clear thing happening in the picture at the moment it is said. A worked example in the words is a worked example on screen, with the same numbers.
3. Keep it simple to look at: one idea at a time. Dim or hide what isn't being talked about. No tangle of crossing lines, no pile of labels, nothing on top of anything else. If a line, number or person is mentioned, it is the brightest thing there.
4. Board: at most four short working lines, each saying what was just worked out.
5. Edit only the `F.QQ..` block of your own reels in the file named. Another writer may be editing another reel in the same file, so use small Edit calls on your own block, never rewrite or reformat the file.

**Timings:** voices are being recorded now. Run `ls build/timing/QQ<id>.json` and check that its number of `u` entries equals the number of lines in the new script. Until it does, read and plan. If it isn't ready after 10 minutes of planning, wait with `sleep 60` and look again. Don't make timings yourself.

Check, in this order: `node core/render.mjs check QQ..`, `node gpu/labels.mjs QQ..`, `node reels/tools/every.mjs QQ..`, then `gpu/look.sh QQ..` (sheets come back in about 15 to 40 seconds, fetch with the tool named in writer_brief.md). Look at the sheet properly: would someone who has never seen this puzzle follow it with the sound off? Two sheets a reel, three at the most. Look only at your own lines and pictures.

No git except gpu/look.sh. No full renders. No other files. One command at a time. Finish with one line per reel.
