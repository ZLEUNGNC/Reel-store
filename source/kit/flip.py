"""Decides which mirrored versions need a person or Claude, and which can be made without anybody looking (ZL 31 Dec 00:40, the table in the project chat).
  python3 kit/flip.py                 every reel in reels/vary_todo.txt
  python3 kit/flip.py QQ527,LT10      these reels
  python3 kit/flip.py ok QQ527,LT10   their mirrored version has been seen and is right (after a fix, or because nothing was wrong)
Run it when a reel's scene and word timings are finished and before the laptop draws it: it doesn't need the video. Then put the reel in reels/vary_todo.txt, then draw.
If something is noticed on the finished prime instead: write it in reels/flip_prime.txt, run this again, fix, `ok`, and queue IDV1 (IDV#2 remakes all seven after a prime is redrawn).
Takes about 2 seconds a reel, no graphics card.

  script finds it   the prime check wrote it down   known   what happens
  no                no                              -       mirrored without a check
  yes               yes or no                       yes     mirrored without a check
  no                yes                             yes     mirrored without a check. Teach kit/flip.mjs to spot it
  yes               yes or no                       no      waits: look at the pictures, fix the scene if it needs it, then `ok`
  no                yes                             no      waits: the same, and teach kit/flip.mjs to spot it

Files:
  reels/flip_known.txt   the known list. `kind fine` = this kind never needs a look. `ID kind kind...` = seen on this reel and right as it is now. Anything else counts as new
  reels/flip_prime.txt   what the prime check noticed: `ID what could stop making sense when flipped`. One line a reel, written while the prime's pictures are checked
  reels/flip_wait.txt    written by this script: reels whose mirrored version has to wait. kit/vary.py leaves number 1 of these out until they are off the list, and makes the other six
Pictures: /tmp/flip/N.jpg, one row per reel that waits, the moments the script named: the prime above, the mirrored one below."""
import json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F = lambda n: os.path.join(R, 'reels', n)
def lines(n): return [l.split('#')[0].strip() for l in open(F(n), encoding='utf-8') if l.split('#')[0].strip()] if os.path.exists(F(n)) else []
def known():
    kinds, seen = set(), {}
    for l in lines('flip_known.txt'):
        w = l.split()
        if len(w) == 2 and w[1] == 'fine': kinds.add(w[0])
        else: seen.setdefault(w[0], set()).update(w[1:])
    return kinds, seen
def scan(ids):
    d = tempfile.mkdtemp(); out = {}
    def go(i):
        f = os.path.join(d, i + '.json'); r = subprocess.run(['node', 'kit/flip.mjs', i, f], cwd=R, env={**os.environ, 'MULTI': '1'}, capture_output=True, text=True)
        return i, json.load(open(f))[i] if r.returncode == 0 and os.path.exists(f) else [{'k': 'error', 't': 1, 'why': 'could not check: ' + r.stderr[-200:]}]
    with ThreadPoolExecutor(min(4, os.cpu_count() or 2)) as ex:
        for i, L in ex.map(go, ids): out[i] = L
    for l in lines('flip_prime.txt'):
        i, _, why = l.partition(' ')
        if i in out: out[i].append({'k': 'prime', 't': None, 'why': 'the prime check noticed: ' + why})
    return out
kind = lambda x: x['k'].split()[0].rstrip('0123456789')
def new(out):   # {reel: findings that are not on the known list}
    kinds, seen = known(); return {i: [x for x in L if kind(x) not in kinds and kind(x) not in seen.get(i, ())] for i, L in out.items()}
def wait(now, looked):   # keeps the other reels that are already waiting
    keep = [l for l in lines('flip_wait.txt') if l.split()[0] not in looked]; keep += [f"{i}   # {'; '.join(x['why'] for x in L)[:200]}" for i, L in now.items() if L]
    open(F('flip_wait.txt'), 'w', encoding='utf-8').write("# Mirrored versions that wait for a look (kit/flip.py writes this). kit/vary.py leaves out number 1 of these\n" + ''.join(k + '\n' for k in keep))
def pictures(now, out='/tmp/flip', per=5):
    from PIL import Image
    os.makedirs(out, exist_ok=True); [os.remove(os.path.join(out, f)) for f in os.listdir(out)]; T = json.load; rows = []
    def go(i):
        tm = json.load(open(os.path.join(R, 'build', 'timing', i + '.json')))['u']; t = sorted({max(.3, x['t'] or 0) for x in now[i] if x['t']})[:5]; t += [u['e'] - .2 for u in tm[1:-2:2]][:max(0, 6 - len(t))]; t = ','.join(f'{q:.2f}' for q in sorted(t)[:6])
        for m in ('', 'mirror'):
            d = os.path.join(out, m or 'prime'); os.makedirs(d, exist_ok=True); r = subprocess.run(['node', 'kit/still.mjs', i, d, t], cwd=R, env={**os.environ, 'VARY': m}, capture_output=True, text=True)
            if r.returncode: print(i, m or 'prime', 'no picture:', r.stderr[-200:])
        return i
    with ThreadPoolExecutor(min(4, os.cpu_count() or 2)) as ex: rows = [i for i in ex.map(go, now) if all(os.path.exists(os.path.join(out, m, i + '.jpg')) for m in ('prime', 'mirror'))]
    for k in range(0, len(rows), per):
        A = [Image.open(os.path.join(out, m, i + '.jpg')) for i in rows[k:k + per] for m in ('prime', 'mirror')]; w, h = 6 * 180, 320; o = Image.new('RGB', (w * 2 + 10, h * len(rows[k:k + per])))
        for j, a in enumerate(A): a = a.resize((a.width * h // a.height, h)); o.paste(a, (j % 2 * (w + 10), j // 2 * h))
        o.save(os.path.join(out, f'{k // per}.jpg'), quality=88); print(f'{out}/{k // per}.jpg', ' '.join(rows[k:k + per]), '(prime on the left, mirrored on the right)')
if __name__ == '__main__':
    a = sys.argv[1:]; ok = a[:1] == ['ok']; ids = a[ok:] and a[ok].split(',') or [l.split()[0] for l in lines('vary_todo.txt')]; out = scan(ids)
    if ok:
        K, seen = known(); 
        with open(F('flip_known.txt'), 'a', encoding='utf-8') as f:
            for i in ids:
                k = sorted({kind(x) for x in out[i]} - K - seen.get(i, set()) - {'error', 'font'})
                if k: f.write(f"{i} {' '.join(k)}\n")
    now = new(out); wait({i: [x for x in L if kind(x) != 'font'] for i, L in now.items()}, set(ids)); mir = {i: [x for x in L if kind(x) != 'font'] for i, L in now.items()}; mir = {i: L for i, L in mir.items() if L}
    print(f'{len(ids)} reels: {len(ids) - len(mir)} can be mirrored without a check, {len(mir)} wait')
    for i, L in now.items():
        for x in L: print(' ', i, f"{x['t']}s" if x['t'] else '', x['why'][:160])
    if mir and not ok: pictures(mir)
