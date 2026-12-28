# Script check: do this for the whole batch before recording and before any scene

In batch b3 about 40 of 120 scripts were changed late, some after their scene was built. Each of these cost a new voice line and a redraw. Read every script as somebody who only hears the voice, and try to answer it at the pause.

**Before the pause, does it say:**
1. **Every rule the answer needs?** Work out what a clever viewer could do that breaks the answer, then rule it out. (each coin only once; you need both tanks; a door used twice counts as 2; one thing in a bag counts twice; you can skip numbers)
2. **Diagonals**, on any grid? "Next to" isn't enough. Say if they're allowed.
3. **Which end is first, front, top or left?**
4. **What counts as one**, and in what units? (are two the same if they look the same? kilometres, minutes, squares)
5. **Fewest or most**, not just "how many"?
6. **What you're allowed to do each go**, and that you have to do it straight away if so?

**Does the question give it away?**
7. If the answer is "you can't", never ask "how". Ask "is it possible". Ask some yes ones the same way, so the wording isn't a clue.
8. The title and the caption mustn't hold the answer or the method. ("Four ambulances, five gates", "one move and it's sorted")

**After the pause:**
9. Is every line true at the moment it's said, not just the last one? Check running totals, "the others got better", "either of them works".
10. Is each number in the working in `reels/checks`? Run the check with the loophole allowed as well (with diagonals, with reuse): if the answer changes, the rule has to be said out loud.

**Then:** compare with every earlier batch, so no puzzle is a repeat. Scenes are never reused either: ZL wants every reel to look different.

Fix, `kit/gen.py`, then `python3 kit/rules.py BATCH ok QQ..`. `kit/ship.sh` refuses a reel whose script hasn't been marked.
