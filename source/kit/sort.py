"""A tidy copy of each batch inside the finished folder (ZL, 30 Dec: "sort all 107 into 1 separate folder in gpu, then in that folder
separate folders for the 4 types"). The real files stay where they are, because the drawing card and kit/teaser.py work on them there;
the sorted folder holds hard links (no extra space; Windows shows them as normal files). core/make.py runs this after every drawing job,
so a redraw or a new teaser is picked up by itself.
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
BATCHES = {'b4 - 107 reels (30 Dec)': b4, 'week of 4 Jan 2027': week('2027-01-04')}
def same(a, b):
    try: x, y = os.stat(a), os.stat(b); return x.st_ino == y.st_ino and x.st_dev == y.st_dev and x.st_ino != 0
    except OSError: return False
def sort(d):
    done = []
    for name, f in BATCHES.items():
        top = os.path.join(d, name); n = 0; ids = f()
        for kind in sorted(set(ids.values())): os.makedirs(os.path.join(top, *kind.split('/')), exist_ok=True)
        for i, kind in ids.items():
            src = next(iter(sorted(glob.glob(os.path.join(d, f'{i}-*.mp4')))), None)
            if not src: continue
            to = os.path.join(top, *kind.split('/')); os.makedirs(to, exist_ok=True); dst = os.path.join(to, os.path.basename(src))
            try:
                for old in glob.glob(os.path.join(to, f'{i}-*.mp4')):   # an older name for the same reel
                    if old != dst: os.remove(old)
                if not same(src, dst):
                    if os.path.exists(dst): os.remove(dst)
                    try: os.link(src, dst)
                    except OSError: shutil.copy2(src, dst)
                n += 1
            except OSError as e: done.append(f'{i}: not sorted ({e.strerror}; is it open in a player?)')
        done.append(f'{name}: {n} reels')
    return done
if __name__ == '__main__':
    for x in sort(sys.argv[1]): print('sorted:', x)
