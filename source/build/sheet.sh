#!/bin/bash
# bash build/sheet.sh out.jpg ID ID ... : every shot of reels that haven't been rendered yet, on one picture (seconds, not minutes)
O=$1; shift; cd "$(dirname "$0")/.."; L=$(echo "$@" | tr ' ' ','); TW=${TW:-150} COLS=${COLS:-13} node core/render.mjs sheet "$L" >/dev/null || exit 1
python3 - "$O" "$@" <<'P'
import sys
from PIL import Image
im = [Image.open(f'/tmp/s/{i}.jpg') for i in sys.argv[2:]]; c = Image.new('RGB', (max(i.width for i in im), sum(i.height for i in im)), '#15131c'); y = 0
for m in im: c.paste(m, (0, y)); y += m.height
c.save(sys.argv[1], quality=85); print(sys.argv[1], c.size)
P
