#!/bin/bash
# Sets up a fresh Claude cloud workspace, from nothing to "ready to make reels". About 4 minutes.
#   bash <(curl -s https://raw.githubusercontent.com/ZLEUNGNC/Reel-store/reel-source/source/kit/setup.sh)
set -e; W=${W:-/home/claude}; mkdir -p $W/chk; cd $W/chk
[ -d Reel-store ] || git clone -q --depth 60 --single-branch --branch reel-source https://github.com/ZLEUNGNC/Reel-store
cd Reel-store/source; npm ci --no-audit --no-fund >/dev/null 2>&1; pip install -q --break-system-packages numpy scipy soundfile pyloudnorm pillow faster-whisper 2>&1 | tail -1
(cd core && bash build.sh); mkdir -p build/tmp build/voice build/stills finished /tmp/s
[ "$1" = "videos" ] && { [ -d $W/qr ] || git clone -q --depth 1 --single-branch --branch quant-reels https://github.com/ZLEUNGNC/Reel-store $W/qr; }   # about 9 GB: only when videos have to go up
node core/render.mjs check QQ440 | tail -1; python3 core/precheck.py QQ440 | tail -1; python3 kit/doctor.py
