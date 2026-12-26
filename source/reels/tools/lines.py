"""python3 reels/tools/lines.py QQ49 [QQ365 ...]  ->  /tmp/s/sheet_QQ49.jpg : two pictures for every spoken line, plus the first second, the question, the change of layout and the quip. Times are written on top."""
import json, os, subprocess, sys
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
for i in sys.argv[1:]:
    T = json.load(open(f'{R}/build/timing/{i}.json')); U = T['u']; n = len(U); S = {s['id']: s for s in json.load(open(f'{R}/reels/scripts.json'))}[i]
    ts = [(.5, 'start'), (1.95, 'sign leaving')]
    for k, u in enumerate(U, 1):
        a, b = u['s'], u['e']; d = b - a
        if k == 1: continue
        ts += [(a + .35 * d, f'{k}'), (b - .05, f'{k} end')] if k < n else [(a + .5, f'{k}'), (a + .72 * d, f'{k}')]
        if k == n - 1: ts.insert(-2, (a - .2, 'quip in'))
    ts = sorted({round(t, 2): l for t, l in ts}.items()); arg = ','.join(str(t) for t, _ in ts)
    r = subprocess.run(['node', 'core/render.mjs', 'still', i, arg], cwd=R, capture_output=True, text=True)
    if r.returncode: print(r.stdout[-1500:], r.stderr[-2500:]); continue
    err = '\n'.join(l for l in (r.stdout + r.stderr).splitlines() if 'SKIPPED' in l or 'long line' in l or 'rror' in l)
    if err: print(err)
    w, h, c = 216, 384, 10; rows = -(-len(ts) // c); o = Image.new('RGB', (w * c, (h + 18) * rows), 'white'); d = ImageDraw.Draw(o)
    for q, (t, l) in enumerate(ts):
        f = f'/tmp/s/{i}_{t}.jpg'
        if not os.path.exists(f): f = f'/tmp/s/{i}_{t:g}.jpg'
        im = Image.open(f).convert('RGB').resize((w, h), Image.LANCZOS); x, y = q % c * w, q // c * (h + 18); o.paste(im, (x, y + 18)); d.text((x + 4, y + 3), f'{t:g}s  line {l}', fill='black')
    o.save(f'/tmp/s/sheet_{i}.jpg', quality=90); print(f'/tmp/s/sheet_{i}.jpg', len(ts), 'pictures')
