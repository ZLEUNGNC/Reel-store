#!/bin/bash
# kit/ship.sh "QQ1 QQ2" "message": final timing, full check and every frame (a few at a time, memory is short), commit, add the good ones to the card's queue, push
cd "$(dirname "$0")/.."; IDS=$1; OK=""
python3 kit/rules.py gate $IDS || exit 1   # every script is checked for missing rules first
node core/render.mjs meta | tail -1; set -- "$1" "$2"; MSG=$2
set -- $IDS
while [ $# -gt 0 ]; do G="${@:1:3}"; shift $(( $# < 3 ? $# : 3 )); C=$(echo $G | tr ' ' ','); for i in $G; do python3 core/voice.py build $i >/dev/null 2>&1; done; W=1 python3 core/precheck.py $C > /tmp/pre.txt 2>&1; for i in $G; do if grep -E "^(PROBLEM )?$i\b" /tmp/pre.txt | grep -qv "ready"; then grep -E "$i\b" /tmp/pre.txt | head -2 | cut -c1-300; continue; fi; E=$(NODE_OPTIONS=--max-old-space-size=1500 node reels/tools/every.mjs $i 2>&1); echo "$E" | grep -q "every frame fine" && OK="$OK $i" || echo "$i $E" | cut -c1-400; done; grep -E "reels? (are|is) ready" /tmp/pre.txt | tail -1; done
exec 9>/tmp/look.lock; flock 9
for i in $OK; do grep -qx "$i" gpu/queue.txt || echo $i >> gpu/queue.txt; git add build/timing/$i.json; done
for i in $OK; do grep -l "\b$i\b" reels/formats/*.mjs | xargs git add; done   # only finished scene files: the writers may be halfway through others
git add assets/logos gpu/queue.txt build/meta.json build/align; git commit -qm "$MSG"
for k in 1 2 3; do git fetch -q origin reel-source; git merge -q --no-edit origin/reel-source; git push -q origin HEAD:reel-source 2>/dev/null && break; sleep 3; done
git log origin/reel-source --oneline -1; echo "sent: $(echo $OK | wc -w) of $(echo $IDS | wc -w). In the card's queue: $(grep -c QQ gpu/queue.txt)"
