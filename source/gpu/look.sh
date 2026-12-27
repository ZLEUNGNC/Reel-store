#!/bin/bash
# gpu/look.sh QQ27 [QQ94 ..]: pushes the scene files as they are now and asks the laptop for a check sheet of each reel. Prints where each one will be
cd "$(dirname "$0")/.."; exec 9>/tmp/look.lock; flock 9; N=$(date +%H%M%S)
for q in "$@"; do echo "$q#$N" >> gpu/look.txt; done; git add reels/formats gpu/look.txt; git commit -qm "Check sheets: $*"
for k in 1 2 3; do git pull -q --rebase --autostash origin reel-source 2>/dev/null; git push -q origin HEAD:reel-source 2>/dev/null && break; sleep 2; done
for q in "$@"; do echo "C:\\Users\\sleun\\reel-factory\\source\\finished\\_look\\${q}_$N.txt and .jpg"; done
