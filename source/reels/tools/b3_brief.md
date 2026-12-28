# This batch (b3): read this first, then writer_brief.md, then WRITERS.md

The laptop is off. Never run `gpu/look.sh`. Draw sheets here: `python3 reels/tools/lines.py QQ7` makes `/tmp/s/sheet_QQ7.jpg`. Two sheets a reel, three at most.

- Your style's standard is the picture `kit/examples/sheet_QQ...jpg` named in your task. Copy the header (imports, skin, helpers) from the file named in your task, then make your own scenes.
- The idea for each reel is in `reels/IDEAS_b3.md`. Improve on it if you see something better.
- Exact layouts and numbers are in the comments of `reels/checks/b3_a.py` (or b3_b, b3_c). Draw exactly those.

**ZL's newest feedback (27 Dec): some reels weren't explained enough, or the graphics were confusing.** So every sheet has to pass this:

1. Someone who has never seen the puzzle follows it with the sound off.
2. **One thing at a time.** What the voice is talking about is the brightest, everything else is dimmed. Never two ideas lit at once.
3. Every step in the words happens in the picture at that word, with the same numbers. When the words try something that fails, we see it tried, and we see it fail.
4. **No label, tick, cross or number on top of the thing it's about.** Put it beside.
5. Things walk or slide to where they go. Nothing jumps to a place it didn't travel to, and nobody appears twice.
6. Lines that cross in a tangle are only shown when they're being talked about.
7. When a rule is stated, show it: "every step changes colour" means we see the colour change.
8. The figure or object that's "you" is the same one all the way through.

**Before you hand back:** `node core/render.mjs check`, `node gpu/labels.mjs`, `node reels/tools/every.mjs`, `python3 core/precheck.py`, then read your last sheet once more as a stranger. Finish with one line per reel. No git.

**Sent back so far in this batch, so check for them yourself:**

- The top of a tall thing (a stack, a ladder, a tower) hidden behind the pinned question once the working starts. Pull the camera back until all of it shows.
- A number in a label that's still counting up while the voice already says the total.
- Two roads or corridors that cross and look like a junction. Put one on a little bridge, or move it.
- If a script line is wrong or can't be drawn truthfully, say so in your report. Two were wrong, and the writers were right to say it.
- A header of your own needs `max` in `small(...)`, or a long title runs out of its box. Better: keep the style's own header.
- `s.wt(n, 'end')` is the end of the line, even if the line has the word "end" in it. Its third argument is which one of a repeated word, not a time.
- `s.wt(n, '1')` also matches 10, 11 and so on: pin it with `#n`, and look at where it lands.

**A fair question** (ZL, 27 Dec, about QQ377). Report the script if any of these is missing:
- No solution? It must ask "Is it possible?", never "Can you do it?".
- An order? It must say which end is first and which way things move. Show it too: label the front, or the way out.
- Every rule the answer needs is said before the pause.
