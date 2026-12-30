"""The laptop's tidy folders, inside the finished folder (ZL, 30 Dec 22:55):
  Reel bank/                 every made reel that no week uses yet: quant, lessons, two-part, normal (mog battles and MIT vs Imperial inside it)
  sorted/week of .../Day/    the reels of one week (kit/weeks/YYYY-MM-DD.csv). A reel that goes into a week leaves the bank.
The real files stay at the top of the finished folder, because the drawing card, kit/teaser.py and kit/vary.py work on them there; these
folders hold hard links (no extra space; Windows shows them as normal files). core/make.py runs this after every drawing job.
New batch: add its ids to kit/weeks/bank.txt (ID|quant, lessons, two-part or normal). New week: add its CSV to kit/weeks and a line in WEEKS.
A link is only ever taken away while the real file is still at the top, so a video can't be lost here.
  python3 kit/sort.py DIR        DIR is the finished folder, e.g. finished/gpu"""
import csv, glob, json, os, re, shutil, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def b4():
    "reel id -> its type folder, for batch b4"
    q = [x['id'] for x in json.load(open(os.path.join(R, 'kit', 'short', 'b4', 'info.json'), encoding='utf-8'))]
    rest = [l.split('|')[0] for f in ('captions_more.txt', 'captions_mit.txt') for l in open(os.path.join(R, 'kit', 'short', 'b4', f), encoding='utf-8') if '|' in l and not l.startswith('#')]
    kind = lambda i: 'quant' if i.startswith('QQ') else 'lessons' if i[:2] in ('LT', 'LR', 'LB') else 'two-part' if i.startswith('OL') else 'normal'
    return {i: kind(i) for i in q + rest}
def week(day):
    "reel id -> 'Monday/quant/our style' and so on, from kit/weeks/YYYY-MM-DD.csv (ZL, 30 Dec: a 'week of' folder, day folders, the 4 types, quant split in 2)"
    return lambda: {r['id']: r['folder'] for r in csv.DictReader(open(os.path.join(R, 'kit', 'weeks', day + '.csv'), encoding='utf-8'))}
WEEKS = {'week of 4 Jan 2027': '2027-01-04'}
KINDS = ('quant', 'lessons', 'two-part', 'normal')   # always in the bank, even when one is empty (ZL, 30 Dec 23:05)
BANK = 'Reel bank'; SORTED = 'sorted'
MOVED = {'b4 - 107 reels (30 Dec)': BANK, 'week of 4 Jan 2027': SORTED + '/week of 4 Jan 2027'}   # old folder -> where it is now
def bank():
    "reel id -> folder, for the made reels that aren't in any week"
    ids = b4(); p = os.path.join(R, 'kit', 'weeks', 'bank.txt')
    if os.path.exists(p): ids.update(l.strip().split('|')[:2] for l in open(p, encoding='utf-8') if '|' in l and not l.startswith('#'))
    for i in ids:
        if re.fullmatch(r'8(0[1-9]|1[0-9]|20)', i): ids[i] = 'normal/MIT vs Imperial' if int(i) > 815 else 'normal/mog battles'
    used = {i for w in WEEKS.values() for i in week(w)()}
    return {i: k for i, k in ids.items() if i not in used}
BATCHES = {BANK: bank, **{f'{SORTED}/{n}': week(d) for n, d in WEEKS.items()}}
def same(a, b):
    try: x, y = os.stat(a), os.stat(b); return x.st_ino == y.st_ino and x.st_dev == y.st_dev and x.st_ino != 0
    except OSError: return False
def tidy(d, top, keep=(), stay=()):
    "take away links in top that don't belong there any more (keep = the paths that do), then empty folders. Anything that isn't one of our reels stays."
    keep = {os.path.normcase(os.path.abspath(p)) for p in keep}; bad = []
    for at, _, files in os.walk(top, topdown=False):
        for f in files:
            p = os.path.join(at, f)
            if os.path.normcase(os.path.abspath(p)) in keep or not f.endswith('.mp4') or not os.path.exists(os.path.join(d, f)): continue
            try: os.remove(p)
            except OSError as e: bad.append(f"{f}: couldn't be moved ({e.strerror}; is it open in a player?)")
        try:
            if not os.listdir(at) and os.path.basename(at) not in stay: os.rmdir(at)
        except OSError: pass
    return bad
def sort(d):
    done = []
    for old, new in MOVED.items():   # the first run after the change: rename, or if Windows says no, the links are made again below and the old ones go
        a, b = os.path.join(d, old), os.path.join(d, *new.split('/'))
        if os.path.isdir(a) and not os.path.exists(b):
            try: os.makedirs(os.path.dirname(b), exist_ok=True); os.rename(a, b)
            except OSError: pass
    for name, f in BATCHES.items():
        top = os.path.join(d, *name.split('/')); n = 0; ids = f(); keep = []
        for kind in sorted({*ids.values(), *(KINDS if name == BANK else ())}): os.makedirs(os.path.join(top, *kind.split('/')), exist_ok=True)
        for i, kind in ids.items():
            src = next(iter(sorted(glob.glob(os.path.join(d, f'{i}-*.mp4')))), None)
            if not src: continue
            to = os.path.join(top, *kind.split('/')); os.makedirs(to, exist_ok=True); dst = os.path.join(to, os.path.basename(src)); keep.append(dst)
            try:
                for old in glob.glob(os.path.join(to, f'{i}-*.mp4')):   # an older name for the same reel
                    if old != dst: os.remove(old)
                if not same(src, dst):
                    if os.path.exists(dst): os.remove(dst)
                    try: os.link(src, dst)
                    except OSError: shutil.copy2(src, dst)
                n += 1
            except OSError as e: done.append(f'{i}: not sorted ({e.strerror}; is it open in a player?)')
        done += tidy(d, top, keep, KINDS if name == BANK else ()); done.append(f'{name}: {n} reels')
    for old in MOVED:
        if os.path.isdir(os.path.join(d, old)): done += tidy(d, os.path.join(d, old))
    return done
if __name__ == '__main__':
    for x in sort(sys.argv[1]): print('sorted:', x)
