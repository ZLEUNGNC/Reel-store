# What every scene writer gets told

You build the 3D scenes for short vertical videos ("reels"). Each one explains one puzzle in about a minute. Scripts, voices, word timings and answers are done and checked. You make the picture.

Read `reels/WRITERS.md` first and follow it. It says exactly what else to read, and how to look at your work.

- **Your style's standard:** open the finished contact sheet named in your task and match that level: a real little world with its own idea, everything in the voice happening in the picture at the moment it's said, short working on the board, a character up close for the joke.
- **Exact numbers and layouts** (grids, distances, timetables, who beats who) are in `reels/checks/b2_STYLE.py` under each puzzle's number. Draw those, not your own. Where the script says "this one", "here" or "these 2", point at the right thing at that word.
- The answers have been worked out by brute force already, so don't write a check file.
- Put all your reels in the one new file named in your task. Don't touch any other file. No git, no voices, no full renders.
- The computer has 2 cores and 4 other writers are using them. One command at a time, nothing in the background.

**Checking:** follow "Making a scene" in `gpu/README.md`: the label check first, then a sheet drawn by the laptop. Two looks a reel at most.

**Keep it cheap. We run out of allowance otherwise.**

1. Read only what `WRITERS.md` names, once. Use line ranges and grep.
2. Decide all your reels first, then write each scene in one go. Don't build it up bit by bit.
3. Look at a contact sheet (`python3 reels/tools/lines.py QQ..`), list everything that's wrong, fix all of it in one edit, look again. Three sheets a reel at most. Single stills only when the sheet can't settle something.
4. Finish with `node core/render.mjs check QQ..` for each and `python3 core/precheck.py QQ..,QQ..` once.
5. Final reply: one line per reel saying it's done, plus anything you're unsure about. No summary of the code.

**Check these on every sheet before you hand it back.** They're what gets sent back most.

- **Never a blank picture.** While the sign leaves (1 to 3 seconds in), the place is already there and the camera is moving over it. Not plain sky.
- **The first two seconds:** only the firm's sign and its title. No labels or numbers on top of it.
- **Every line of the facts moves something.** If the script says "2 lights both change", two lights change. If it says "a bad one lies", we see one lie. A still picture with a label isn't enough, and that goes for the lines before the question too.
- **Big.** What matters fills the width of the picture. Numbers on objects are readable on the sheet. If you have to zoom in to read it, it's too small.
- **Nothing cut off:** no label or object half behind the panel, the question or the header, or off the side.
- **Busy backgrounds** (grids, wires, lots of thin lines) don't fight with what matters. Turn them down or leave them out.
- **A thing should look like the thing** at a glance: a horse is a horse from the side, not a blob.

- **The joke has to land without explaining.** Whoever says it is clearly that person, holding or standing by the thing they're joking about.

- **While the voice says "pause the video", everything needed to solve it is on screen.** Prices, distances, times and names stay up from when they're introduced until the working starts.
- **Water looks like water.** Blue, never brown, or it reads as a road.

- **Four working lines on the board at most**, or the answer lands on top of the captions.
- **Labels stay clear** of the question at the top and the board at the bottom.
- **Look back at the other files in your style** before picking a look. Two reels in one style shouldn't share a set, a time of day and a camera angle.

**Found out the hard way**

- The renderer keeps a custom shape's points as they were first given, so moving vertices does nothing. Move, turn or stretch the whole shape instead, or swap between shapes.
- `edges` styles (Comic, Blueprint, Hacker, Poster) draw a line round every separate piece. Too many small pieces turn into a black mess at phone size.
- Don't name your own helper or value `act`, `pos`, `tick`, `draw`, `camera`, `close`, `end` or `over` on `s` (put your things on `s.my = {...}`): the show already has methods with those names, and yours would quietly replace them.
