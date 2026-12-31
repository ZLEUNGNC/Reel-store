"""The GPU factory: takes jobs from GitHub and does them on this computer's graphics card. gpu/factory.ps1 starts it. How it all fits together: gpu/README.md
gpu/look.txt   QQ27#1   draw a check sheet (two pictures for every spoken line) and run the label check. These always go first
               QQ27#same   draw 8 moments the old way and the new way and say how far apart they are
gpu/queue.txt  QQ27     draw the finished video, with sound. QQ27#2 draws it again
What's done is remembered in build/tmp, so stopping and starting again carries on where it was."""
import json, os, re, shutil, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); OUT = os.environ.get('OUTDIR') or 'finished'; LOOK = os.path.join(OUT, '_look'); os.makedirs(LOOK, exist_ok=True); os.makedirs('build/tmp', exist_ok=True); ONCE = '--once' in sys.argv
LOCK = threading.Lock(); LOG = os.path.join(OUT, '_gpu_log.txt')
def say(m):
    with LOCK:
        l = time.strftime('%H:%M:%S') + '  ' + m; print(l, flush=True)
        with open(LOG, 'a', encoding='utf-8') as f: f.write(l + '\n')
def read(p): return [t for l in open(p, encoding='utf-8') if not l.lstrip().startswith('#') for t in re.split(r'[\s,]+', l.split(' #')[0]) if re.fullmatch(r'[A-Za-z0-9]+(#\w+)?', t)] if os.path.exists(p) else []   # a line starting with # is a note, not reels (30 Dec: one was drawn as 12 reels)
class Done:
    def __init__(s, p): s.p = p; s.k = set(read(p)); s.busy = set()
    def new(s, want): return [t for t in dict.fromkeys(want) if t not in s.k and t not in s.busy]
    def add(s, t):
        with LOCK: s.k.add(t); s.busy.discard(t); open(s.p, 'a', encoding='utf-8').write(t + '\n')
looks, reels = Done('build/tmp/gpu_look_done.txt'), Done('build/tmp/gpu_done.txt')
# Only this branch, and no tidying up. The clone used to fetch every branch, finished videos too (30 GB by 30 Dec), and git's own tidying then rewrote all of that and held up the jobs for half an hour
for k, v in (('remote.origin.fetch', '+refs/heads/reel-source:refs/remotes/origin/reel-source'), ('gc.auto', '0'), ('maintenance.auto', 'false')): subprocess.run(['git', 'config', '--replace-all', k, v], capture_output=True)
def pull():
    subprocess.run(['git', 'checkout', '-q', '--', 'build'], capture_output=True); r = subprocess.run(['git', 'pull', '-q', '--ff-only'], capture_output=True, text=True)
    if r.returncode: subprocess.run(['git', 'fetch', '-q', '--depth', '1', 'origin', 'reel-source'], capture_output=True); r = subprocess.run(['git', 'reset', '-q', '--hard', 'origin/reel-source'], capture_output=True, text=True)
    return r.returncode == 0
def look(t):
    i = t.split('#')[0]; name = t.replace('#', '_'); q = time.time(); tmp = f'build/tmp/look_{name}'; shutil.rmtree(tmp, ignore_errors=True)
    try:
        if not os.path.exists(f'build/timing/{i}.json'): subprocess.run([sys.executable, 'core/voice.py', 'build', i], capture_output=True)
        r = subprocess.run(['node', 'gpu/draw.mjs', *(['same', i, '8'] if t.endswith('#same') else ['sheet', i, tmp])], capture_output=True, text=True, encoding='utf-8', timeout=180); txt = r.stdout.strip() if not r.returncode else 'COULD NOT DRAW IT\n' + (r.stderr or r.stdout)[-2500:]
        if os.path.exists(f'{tmp}/sheet_{i}.jpg'): shutil.move(f'{tmp}/sheet_{i}.jpg', f'{LOOK}/{name}.jpg')
    except Exception as e: txt = 'COULD NOT DRAW IT\n' + str(e)[-1500:]
    if t.endswith('#same'):   # one line a reel, all in one file
        with LOCK, open(f'{LOOK}/_same.txt', 'a', encoding='utf-8') as f: f.write(' | '.join([i] + [l.split('average ')[1].split(' of')[0] for l in txt.splitlines() if 'average ' in l]) + ('' if 'average ' in txt else txt[-300:].replace('\n', ' ')) + '\n')
        shutil.rmtree(tmp, ignore_errors=True); looks.add(t); return
    with open(f'{LOOK}/{name}.part', 'w', encoding='utf-8') as f: f.write(txt + '\n')
    os.replace(f'{LOOK}/{name}.part', f'{LOOK}/{name}.txt'); shutil.rmtree(tmp, ignore_errors=True); looks.add(t); say(f'Check sheet {t} in {time.time() - q:.0f}s' + (' (it did not work, see the .txt)' if txt.startswith('COULD') else ''))
def draw(ts):   # one group of reels, through core/make.py: sound, pictures on the card, both joined
    ids = list(dict.fromkeys(t.split('#')[0] for t in ts)); say(f'Drawing {len(ids)}: {", ".join(ids)}'); q = time.time()
    p = subprocess.Popen([sys.executable, 'core/make.py', ','.join(ids), '--force'], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding='utf-8', errors='replace', env={**os.environ, 'GPU': '1', 'OUTDIR': OUT})
    for l in p.stdout:
        if l.strip(): say('  ' + l.rstrip())
    p.wait()
    for t in ts: reels.add(t)
    say(f'{len(ids)} finished in {(time.time() - q) / 60:.1f} minutes' + ('' if p.returncode == 0 else ', but something above was not made'))
def beat():   # tells the variations window (kit/window.py) that this one is open
    while True:
        try: open('build/tmp/primes.beat', 'w').write(str(os.getpid()))
        except OSError: pass
        time.sleep(10)
threading.Thread(target=beat, daemon=True).start()
if os.name == 'nt': import ctypes; ctypes.windll.kernel32.SetConsoleTitleW('PRIMES')
say('PRIMES window. The GPU factory is running. Leave this window open.'); pool = ThreadPoolExecutor(3); worker = None; quiet = 0; fails = 0
while True:
    ok = pull(); fails = 0 if ok else fails + 1
    if fails == 5: say("Can't reach GitHub at the moment. Still trying.")
    for t in looks.new(read('gpu/look.txt')): looks.busy.add(t); pool.submit(look, t)
    if worker is None or not worker.is_alive():
        n = reels.new(read('gpu/queue.txt'))[:15]
        if n: reels.busy.update(n); worker = threading.Thread(target=draw, args=(n,), daemon=True); worker.start(); quiet = 0
        elif not quiet and not looks.busy: say('Nothing to do right now. Waiting for the next job.'); quiet = 1
    if ONCE and not looks.busy and (worker is None or not worker.is_alive()) and not reels.new(read('gpu/queue.txt')): break
    time.sleep(4)
