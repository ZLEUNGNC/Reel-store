# Starting a new batch: always in a new chat

ZL, 28 Dec: **a new chat for each batch**, and **every script checked for missing rules before any scene is built**. A long chat gets re-read on every step, which is a lot of his usage.

**When a batch is finished**, the old chat updates the top of `BATCH.md` and gives ZL this to paste into a new chat:

> New batch of SimplyTK reels. Repo ZLEUNGNC/liferaft (private: attach it with add_repo, push access), branch reel-source, folder source. Read NEXT_BATCH.md, then the top of BATCH.md, and follow them. I want: [how many, what kind, which days].

**Order of work**
1. Clone `reel-source`, `kit/setup.sh`, `kit/doctor.py`. Clone `quant-reels` without its videos to `/home/claude/qr`.
2. Pick the questions. Compare with every earlier batch: no repeats.
3. Write **all** the scripts, titles, captions and answer checks (`kit/short/bN/`, `reels/checks/`).
4. **Script check on every one: `python3 kit/rules.py bN`**, using `reels/SCRIPT_CHECK.md`. Fix, then mark with `ok`. `kit/ship.sh` refuses any reel that isn't marked.
5. Record once, for the whole batch. Then the real timings.
6. Scenes: 3 Sonnet writers at most, each with `reels/tools/task_b3.md` (change the batch name). **Every reel gets its own scene. Never reuse a layout to save usage.**
7. Look at every sheet, `kit/ship.sh`, ZL draws on his laptop, look at every finished video, `kit/up.py`.
8. `kit/tracker.py`, `kit/plan.py`. Schedule only days ZL has said yes to. A Sonnet worker a day can do the Coconut calls from a list; then compare Coconut with the plan yourself.

**Limits:** never draw full videos in the cloud, never use his Downloads folder, never touch the Fish key, nothing private in this repo (it's public).

**Laptop folders (ZL 30 Dec 22:55):** `finished\gpu\Reel bank` = made reels no week uses yet; `finished\gpu\sorted\week of ...\Day` = one week each. `kit/sort.py` builds both. New batch: add its ids to `kit/weeks/bank.txt`. New week: a CSV in `kit/weeks` and a line in WEEKS. No new mog battles: 2 of the made ones a week, 1 MIT vs Imperial every other week.
The ideas for each week are NOT kept in this public repo: they are in the project files, `ideas-bank/` (ZL 30 Dec 23:10). New quants are half our style, half simplytk.quant_uk (ZL 30 Dec 23:03).
