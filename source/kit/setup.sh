#!/bin/bash
# Sets up a fresh Claude cloud workspace, from nothing to "ready to make reels". About a minute.
# The factory lives in the private ZLEUNGNC/liferaft since 31 Dec 2026: attach it to the session first (add_repo, push access), then
#   git clone -q --filter=blob:none --single-branch --branch reel-source https://github.com/ZLEUNGNC/liferaft /home/claude/chk/Reel-store && bash /home/claude/chk/Reel-store/source/kit/setup.sh
# The folder keeps its old name, because the briefs for the writers name it.
set -e; BASE=${BASE:-/home/claude}; mkdir -p $BASE/chk; cd $BASE/chk
[ -d Reel-store ] || git clone -q --filter=blob:none --single-branch --branch reel-source https://github.com/ZLEUNGNC/liferaft Reel-store
cd Reel-store/source; npm ci --no-audit --no-fund >/dev/null 2>&1; pip install -q --break-system-packages numpy scipy soundfile pyloudnorm pillow faster-whisper 2>&1 | tail -1
(cd core && bash build.sh); mkdir -p build/tmp build/voice build/stills finished /tmp/s
# the finished-videos branch, without downloading the 7 GB of videos. New ones can still be added and pushed from it (kit/up.py)
if [ ! -d $BASE/qr ]; then git clone -q --filter=blob:none --no-checkout --depth 1 --single-branch --branch quant-reels https://github.com/ZLEUNGNC/Reel-store $BASE/qr && (cd $BASE/qr && git sparse-checkout set --no-cone '/*.csv' '/*.txt' '/*.md' '/ram-pump/captions.txt' && git checkout -q quant-reels) || echo 'no quant-reels branch any more'; fi
node core/render.mjs check QQ440 | tail -1; python3 core/precheck.py QQ440 | tail -1; python3 kit/doctor.py
