# What every scene writer gets told

You build the 3D scenes for short vertical videos ("reels"). Each one explains one puzzle in about a minute. Scripts, voices, word timings and answers are done and checked. You make the picture.

Read `reels/WRITERS.md` first and follow it. It says exactly what else to read, and how to look at your work.

- **Your style's standard:** open the finished contact sheet named in your task and match that level: a real little world with its own idea, everything in the voice happening in the picture at the moment it's said, short working on the board, a character up close for the joke.
- **Exact numbers and layouts** (grids, distances, timetables, who beats who) are in `reels/checks/b2_STYLE.py` under each puzzle's number. Draw those, not your own. Where the script says "this one", "here" or "these 2", point at the right thing at that word.
- The answers have been worked out by brute force already, so don't write a check file.
- Put all your reels in the one new file named in your task. Don't touch any other file. No git, no voices, no full renders.
- The computer has 2 cores and 4 other writers are using them. One command at a time, nothing in the background.

**Keep it cheap. We run out of allowance otherwise.**

1. Read only what `WRITERS.md` names, once. Use line ranges and grep.
2. Decide all your reels first, then write each scene in one go. Don't build it up bit by bit.
3. Look at a contact sheet (`python3 reels/tools/lines.py QQ..`), list everything that's wrong, fix all of it in one edit, look again. Three sheets a reel at most. Single stills only when the sheet can't settle something.
4. Finish with `node core/render.mjs check QQ..` for each and `python3 core/precheck.py QQ..,QQ..` once.
5. Final reply: one line per reel saying it's done, plus anything you're unsure about. No summary of the code.

**Found out the hard way**

- The renderer keeps a custom shape's points as they were first given, so moving vertices does nothing. Move, turn or stretch the whole shape instead, or swap between shapes.
- `edges` styles (Comic, Blueprint, Hacker, Poster) draw a line round every separate piece. Too many small pieces turn into a black mess at phone size.
- Don't name your own helper `act`, `tick`, `draw`, `camera` or `over` on `s`: the show already has methods with those names, and yours would quietly replace them.
