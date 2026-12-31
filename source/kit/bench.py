"""Speed tests on the laptop (Optimization thread, 30 Dec): what is slow when a reel or its variants are made? Put BENCH in gpu/queue.txt
(BENCH#2 again; which tests: DO below). Writes finished/_bench.txt. Waits for the variations list to stop first, then takes a few minutes. Changes no reel."""
import glob, json, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); OUT = os.path.abspath(sys.argv[1]); TMP = os.path.abspath('build/tmp/bench'); os.makedirs(TMP, exist_ok=True)
LOG = os.path.join(os.path.dirname(OUT), '_bench.txt'); open(LOG, 'w').close(); NV = 'NUL' if os.name == 'nt' else '/dev/null'
def say(*a):
    l = ' '.join(map(str, a)); print('bench:', l, flush=True)
    with open(LOG, 'a', encoding='utf-8') as f: f.write(l + '\n')
def sh(c, **env):
    r = subprocess.run(c, capture_output=True, text=True, encoding='utf-8', errors='replace', env={**os.environ, **env}); return r.returncode, r.stdout, r.stderr
def n_ff(): return sh(['tasklist', '/fi', 'imagename eq ffmpeg.exe'])[1].count('ffmpeg.exe') if os.name == 'nt' else 0
t = time.time(); calm = 0
while time.time() - t < 480 and calm < 4: calm = calm + 1 if n_ff() == 0 else 0; time.sleep(3)
say(f'waited {time.time() - t:.0f}s, ffmpeg still running: {n_ff()}, processors: {os.cpu_count()}')
def par(n, f):   # n side by side -> seconds
    t = time.time()
    with ThreadPoolExecutor(n) as ex: r = list(ex.map(f, range(n)))
    return time.time() - t, r
N = 600; src = sorted(glob.glob(os.path.join(OUT, '_teaser_src', 'QQ504-*.mp4')) + glob.glob(os.path.join(OUT, 'QQ504-*.mp4')))[0]
def ff(name, n, args, pre=()):
    s, r = par(n, lambda k: sh(['ffmpeg', '-v', 'error', '-y', *pre, '-i', src, '-frames:v', str(N), '-an', *[a.replace('@', str(k)) for a in args]]))
    bad = next((e[-160:].replace('\n', ' ') for c, o, e in r if c), ''); f = os.path.join(TMP, 'x0.mp4'); mb = f' {os.path.getsize(f) / 1e6:.1f}MB' if 'x@.mp4' in ' '.join(args) and os.path.exists(f) else ''
    say(f'{name:34} x{n}: {N * n / s:6.0f} pictures a second in all{mb} {bad}')
out = os.path.join(TMP, 'x@.mp4'); Q = lambda p, *m: ['-c:v', 'h264_nvenc', '-preset', p, '-tune', 'hq', '-rc', 'vbr', '-cq', '23', '-b:v', '0', '-maxrate', '60000k', '-bufsize', '120000k', '-spatial-aq', '1', '-profile:v', 'high', *m]
FULL = ['-temporal-aq', '1', '-rc-lookahead', '20', '-bf', '3', '-pix_fmt', 'yuv420p']; CU = ['-hwaccel', 'cuda', '-hwaccel_output_format', 'cuda']
DO = os.environ.get('BENCH_DO') or 'full'   # video, draw, preview, multi, how, full
if 'video' in DO:
    say('--- reading and saving video'); ff('read on the processor', 1, ['-f', 'null', '-']); ff('read on the card', 1, ['-f', 'null', '-'], CU)
    for n in (1, 3): ff('x264 medium crf18 (filters now)', n, ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out])
    for p in ('p6', 'p5', 'p4', 'p2'): ff(f'card {p} (p6 = reels now)', 1, [*Q(p), *FULL, out])
    ff('card p4, kept on the card', 1, [*Q('p4'), *FULL[:-2], out], CU); ff('card p6, kept on the card', 1, [*Q('p6'), *FULL[:-2], out], CU)
    for n in (3, 6): ff('card p6', n, [*Q('p6'), *FULL, out]); ff('card p4', n, [*Q('p4'), *FULL, out])
    ff('eq + card p4 (brighter)', 1, ['-vf', 'eq=gamma=1.18:contrast=1.06', *Q('p4'), *FULL, out]); ff('zoom + card p4', 1, ['-vf', 'scale=1134:2016:flags=lanczos,crop=1080:1920', *Q('p4'), *FULL, out])
def draw(i, save, k=0, **env):
    c, o, e = sh(['node', 'gpu/draw.mjs', 'video', i, os.path.join(TMP, f'd{k}.mp4') if save not in ('null', 'none') else '-'], SAVE=save, FRAMES=str(N), TIMES='1', **env)
    try: return json.loads(o.strip().splitlines()[-1])
    except Exception: return {'fps': 0, 'start': (e or o)[-200:], 's': 0, 'ms': ''}
def smi(stop, out):   # how busy the card is: drawing, saving, reading
    while not stop.is_set(): out.append(sh(['nvidia-smi', '--query-gpu=utilization.gpu,utilization.encoder,utilization.decoder,clocks.gr,power.draw,memory.used', '--format=csv,noheader,nounits'])[1].strip()); stop.wait(1.5)
import threading
if 'draw' in DO:
    say('--- drawing')
    for i in ('QQ504', 'QQ512', 'OL05A', 'NB06'):
        for save, what in (('none', 'drawn, not sent on'), ('null', 'sent to ffmpeg, not saved')): r = draw(i, save); say(f'{i} {what:26} x1: {r["fps"]:5} a second, {r["start"]}s to start, ms a picture {r["ms"]}')
    for save, p in (('none', ''), ('null', ''), ('gpu', 'p6'), ('gpu', 'p4')):
        for n in (3, 6, 10):
            stop, U = threading.Event(), []; th = threading.Thread(target=smi, args=(stop, U)); th.start(); s, r = par(n, lambda k: draw('QQ512', save, k, **({'PRESET': p} if p else {}))); stop.set(); th.join()
            say(f'QQ512 {save} {p} x{n}: {sum(q["fps"] for q in r):5} a second in all, {s:.0f}s with starting, ms {r[0]["ms"]}, card (draw% save% read% MHz W MB): {U[len(U) // 2] if U else ""}')
if 'preview' in DO:
    say('--- the preview step'); sys.path.insert(0, 'kit'); import teaser
    w = teaser.window('QQ505', 5.5); b = sorted(glob.glob(os.path.join(OUT, '_teaser_src', 'QQ505-*.mp4')))[0]; t = time.time(); n = sum(1 for _ in teaser.tease_clip(b, *w, 5.5, None)); say(f'preview pictures: {n} in {time.time() - t:.1f}s')
if 'multi' in DO:   # the reel, its mirrored and its other-font version from one pass over the scene, against the same three drawn one after the other
    say('--- three versions in one pass')
    def many(i, k):
        c, o, e = sh(['node', 'gpu/draw.mjs', 'multi', i, json.dumps({m: os.path.join(TMP, f'm{k}{m}.mp4') for m in ('prime', 'mirror', 'font')})], FRAMES=str(N), TIMES='1')
        try: return json.loads(o.strip().splitlines()[-1])
        except Exception: return {'fps': 0, 'ms': (e or o)[-300:], 'start': 0, 'sameScene': 0}
    for i in ('QQ504', 'QQ512', 'OL05A', 'NB05'): one, m = draw(i, 'gpu'), many(i, 0); say(f'{i} x1: one version {one["fps"]} pictures a second, three together {m["fps"]} in all, started in {m["start"]}s, font scene the same in {m["sameScene"]} of {N}, ms {m["ms"]}')
    MIX = ['QQ504', 'NB05', 'QQ520', 'OL05A', 'QQ509', 'NB12']
    for n in (2, 3, 4, 6):
        stop, U = threading.Event(), []; th = threading.Thread(target=smi, args=(stop, U)); th.start(); s, r = par(n, lambda k: many(MIX[k], k)); stop.set(); th.join()
        say(f'three versions x{n} side by side: {3 * N * n / s:4.0f} pictures a second with starting, {sum(q["fps"] for q in r)} without, ms {r[0]["ms"]}, card (draw% save% read% MHz W MB): {U[len(U) // 2] if U else ""}')
if 'how' in DO:   # what makes three drawing programs with ffmpeg next to them slower than three without: Windows saving power, the pipe, or the saving itself?
    N = 400; say('--- does p4 look worse than p6? (against the finished reel, 1 = the same)')
    for i in ('QQ504', 'QQ502', 'QQ520'):
        f = glob.glob(os.path.join(OUT, '_teaser_src', f'{i}-*.mp4'))[0]
        for p in ('p6', 'p4'):
            o = os.path.join(TMP, f'q{p}.mp4'); sh(['ffmpeg', '-v', 'error', '-y', '-ss', '8', '-i', f, '-frames:v', '300', '-an', *Q(p), *FULL, o])
            e = sh(['ffmpeg', '-y', '-i', o, '-ss', '8', '-i', f, '-frames:v', '300', '-lavfi', 'ssim', '-f', 'null', '-'])[2]; say(f'{i} {p}: SSIM {e.split("All:")[-1].split()[0]}, {os.path.getsize(o) / 1e6:.1f} MB for 10 seconds')
    say('--- three versions in one pass, mirrored and font saved with p4')
    def many(i, k, **env):
        c, o, e = sh(['node', 'gpu/draw.mjs', 'multi', i, json.dumps({m: os.path.join(TMP, f'm{k}{m}.mp4') for m in ('prime', 'mirror', 'font')})], FRAMES=str(N), TIMES='1', **env)
        try: return json.loads(o.strip().splitlines()[-1])
        except Exception: return {'fps': 0, 'ms': (e or o)[-300:], 'start': 0}
    for n, env in ((2, {}), (2, {'FULL': '1'}), (3, {'FULL': '1'}), (4, {'FULL': '1'})):
        stop, U = threading.Event(), []; th = threading.Thread(target=smi, args=(stop, U)); th.start(); s, r = par(n, lambda k: many(['QQ504', 'NB05', 'QQ520', 'QQ509'][k], k, **env)); stop.set(); th.join()
        say(f'x{n} {env}: {sum(q["fps"] for q in r)} a second, ms {r[0]["ms"]}, card (draw% save% read% MHz W MB): {U[len(U) // 2] if U else ""}')
    say('--- power saving and the pipe')
    for save in ('none', 'null', 'gpu'):
        for name, env in (('as now', {}), ('full speed', {'FULL': '1'}), ('full speed + tcp', {'FULL': '1', 'WIRE': 'tcp'})) if save != 'none' else (('as now', {}), ('full speed', {'FULL': '1'})):
            s, r = par(3, lambda k: draw(['QQ504', 'NB05', 'QQ520'][k], save, k, **env)); say(f'x3 {save:5} {name:17}: {sum(q["fps"] for q in r):4} a second, ms {r[0]["ms"]} {r[0]["start"] if not r[0]["fps"] else ""}')
if 'full' in DO:   # three versions in one pass, three reels side by side: which part of full speed helps, and does it hold at the low priority of the variations list?
    say('--- full speed'); LOW = {'creationflags': subprocess.BELOW_NORMAL_PRIORITY_CLASS} if os.name == 'nt' else {}
    def many(i, k, low, env):
        r = subprocess.run(['node', 'gpu/draw.mjs', 'multi', i, json.dumps({m: os.path.join(TMP, f'm{k}{m}.mp4') for m in ('prime', 'mirror', 'font')})], capture_output=True, text=True, encoding='utf-8', errors='replace', env={**os.environ, 'FRAMES': str(N), 'TIMES': '1', **env}, **(LOW if low else {}))
        try: return json.loads(r.stdout.strip().splitlines()[-1])
        except Exception: return {'fps': 0, 'ms': (r.stderr or r.stdout)[-300:]}
    for name, n, low, env in (('as before', 3, 0, {'FULL': '0'}), ('full speed', 3, 0, {}), ('full speed, low priority', 3, 1, {}), ('full speed, higher priority', 3, 0, {'FULL': 'prio'}), ('full speed + tcp', 3, 0, {'WIRE': 'tcp'}), ('full speed', 4, 0, {})):
        s, r = par(n, lambda k: many(['QQ504', 'NB05', 'QQ520', 'QQ509'][k], k, low, env)); say(f'x{n} {name}: {sum(q["fps"] for q in r)} a second, {3 * N * n / s:.0f} with starting, ms {r[0]["ms"]}')
    import sys as _s; _s.path.insert(0, 'kit')
    for f in ('0', '1'):
        r = subprocess.run([sys.executable, '-c', "import sys, glob, time; sys.path.insert(0, 'kit'); import fast, teaser; t = time.time(); n = sum(1 for _ in teaser.tease_clip(sys.argv[1], *teaser.window('QQ505', 5.5), 5.5, None)); print(n, 'preview pictures in', round(time.time() - t, 1), 's')", glob.glob(os.path.join(OUT, '_teaser_src', 'QQ505-*.mp4'))[0]], capture_output=True, text=True, env={**os.environ, 'FULL': f}); say(f'full speed {f}:', r.stdout.strip() or r.stderr[-200:])
say('done')
