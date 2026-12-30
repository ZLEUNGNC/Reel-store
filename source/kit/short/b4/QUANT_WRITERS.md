# Batch b4 quant scenes (QQ501-QQ526): read this first, then reels/tools/b3_brief.md, writer_brief.md and reels/WRITERS.md

Work in `/home/user/src/source`. Where those files say `/home/claude/chk/Reel-store/source`, use this folder. Where they say `IDEAS_b3.md` or `reels/checks/b3_*.py`:

- The script of each reel is in `kit/short/b4/STYLE.txt` (and `reels/quant_b4_STYLE.txt`, `reels/scripts.json`). The scenario is in the script: build exactly that place and those things.
- Exact numbers and answers are worked out in `reels/checks/b4_q.py`. Draw exactly those.
- Your new file is `reels/formats/b7_STYLE_1.mjs` (one file for your group). Copy the header (imports, skin, helpers) from the newest file of your style, `reels/formats/b6_STYLE_1.mjs`, then make your own scenes. Never reuse a layout from another reel.
- Timings in `build/timing/QQ5xx.json` are estimates; the real voices come in later. Tie everything to words (`s.wt`), never to seconds.

**New in b4: the teaser line.** Each script now ends: ... quip, "And that's about it. ..." (the end card), then one fast line such as "Next problem's already solved. Follow, or you'll miss how." Leave the end card showing under that last line. Don't build anything for it: after drawing, `kit/teaser.py` replaces the picture of that line with the next reel's last steps, sped up.

ZL's standing feedback: explain why, not only what; one thing lit at a time; numbers stay on screen; real places with character; a camera move that reveals something; sharp text; every reel looks different.
