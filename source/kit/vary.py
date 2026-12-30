"""The variation engine (ZL 30 Dec 21:43): seven variants of one finished reel, one change each. The prime reel is never touched.
  python3 kit/vary.py DIR QQ501          all seven        python3 kit/vary.py DIR QQ501 2,3,7     only these
DIR is the finished folder (finished/gpu). Or put QQ501V in gpu/queue.txt (QQ501V#2 does it again, QQ501V5 makes only number 5): core/make.py calls run() after drawing.
Many reels (ZL 30 Dec 22:36, "the rest of the 100"): list them in reels/vary_todo.txt and put VARY in gpu/queue.txt (VARY#2 to start it again).
That starts backlog() next to the window's normal jobs, at low priority. It waits whenever anything else is in gpu/queue.txt, skips what is
already made, stops when the disk is nearly full, and ends with the window. Every job starts it again if there is something left.
What it does is written to finished/_variations_log.txt.
Out: DIR/variations/QQ501/QQ501-0-prime.mp4 (a copy) and QQ501-1-mirrored.mp4 ... QQ501-7-brighter.mp4
  1 mirrored    drawn again: the scene and the labels pinned to it swap sides, words still read properly (core/gfx.mjs, VARY=mirror)
  2 speed       1.1x, voice keeps its pitch
  3 zoom        cropped in by 5%
  4 hook-cta    drawn again with the words in reels/vary_hooks.txt (voices/add_vary.py; skipped until those are recorded)
  5 music       same picture, sound mixed again over another bed (MUSIC below)
  6 font        drawn again in a modern sans (VARY=font)
  7 brighter    gamma up
Only number 4 needs somebody to write something. Everything else is code on this computer."""
import glob, json, os, shutil, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'kit')); PY = sys.executable
import teaser
SPEED, ZOOM, GAMMA = 1.1, 1.05, 1.18
MUSIC = [('lofi', 'lofi*.6'), ('house', 'house*.5'), ('heist', 'heist*.6')]   # quant reels: the first one that isn't what the prime reel has
ZOOMS = {'QQ505': 1.02, 'QQ513': 1.02, 'QQ519': 1.02, 'QQ524': 1.02}   # these have words close to the side
MORE = {'calm': ['lofi*.6', 'house*.5', 'heist*.6', 'funk*.5', 'bossa*.6', 'quirky*.5'], 'fun': ['house*.75', 'funk*.8', 'bossa*.85', 'spy*.8', 'trap*.75', 'quirky*.8'], 'mog': ['trap*1', 'house*1', 'dnb*.9']}   # the others: a different one from reel to reel
NAMES = {1: 'mirrored', 2: 'speed', 3: 'zoom', 4: 'hook-cta', 5: 'music', 6: 'font', 7: 'brighter'}
X264_ = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p']; META = ['-movflags', '+faststart', '-map_metadata', '-1', '-metadata', 'comment=variant']
def sh(cmd, **env):
    r = subprocess.run(cmd, cwd=R, capture_output=True, env={**os.environ, **env})
    if r.returncode: raise RuntimeError((r.stderr or r.stdout).decode(errors='replace')[-300:])
    return r.stdout.decode(errors='replace')
def first(p): return next(iter(sorted(glob.glob(p))), None)
def timing(i): return os.path.join(R, 'build', 'timing', f'{i}.json')
def _tease(src, i, out):
    base = i.rstrip('H'); nxt = teaser.chain()[base]; D = os.environ['VARY_DIR']
    b = first(os.path.join(D, '_teaser_src', f'{nxt}-*.mp4')) or first(os.path.join(D, f'{nxt}-*.mp4'))   # the next reel without its own teaser
    T = teaser.probe(src)[0] - json.load(open(timing(i)))['u'][-1]['s'] + .12
    teaser.make(src, timing(i), b, teaser.window(nxt, T), out, i)
def cues(i):
    f = os.path.join(R, 'build', 'tmp', f'{i}.json'); c = sh(['node', 'core/render.mjs', 'cues', i])
    open(f, 'w', encoding='utf-8').write(c); return f
def teased(i): return i in teaser.chain()   # quant reels that end on a preview of the next one
def mux(v, a, out): sh(['ffmpeg', '-v', 'error', '-y', '-i', v, '-i', a, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', *(['-c:a', 'aac', '-b:a', '256k'] if a.endswith('.wav') else ['-c:a', 'copy']), *META, out])
PREVIEW = threading.Lock()   # the preview step holds a gigabyte or two of pictures, so one at a time
def lengths(p):
    j = json.loads(sh(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,duration', '-of', 'json', p]))['streams']; return [float(next(s['duration'] for s in j if s['codec_type'] == t)) for t in ('video', 'audio')]
SLOW = threading.Lock()   # reels the card can't draw (the mog battle freeze) go through the processor, one at a time
def draw(j, k, v, env):
    try: return sh(['node', 'gpu/draw.mjs', 'video', j, v], **env)
    except RuntimeError as e:
        if 'black and white moment' not in str(e): raise
    with SLOW:
        d = os.path.join(R, 'build', 'shots', j); had = set(os.listdir(d)) if os.path.isdir(d) else set(); n = 6; P = [f'{v}.{q}.mp4' for q in range(1, n + 1)]
        with ThreadPoolExecutor(n) as ex: list(ex.map(lambda q: (hold(), sh(['node', 'core/render.mjs', 'video', j, P[q - 1], f'{q}/{n}'], **env)), range(1, n + 1)))
        open(v + '.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in P)); sh(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', v + '.txt', '-c', 'copy', v])
        for f in set(os.listdir(d)) - had: os.remove(os.path.join(d, f))   # the prime's own shots stay
def hold(): pass   # backlog() puts its "wait for the other jobs" here
def one(k, i, prime, src, D, tmp, out):
    cap = int(88e6 * 8 / teaser.probe(prime)[0] / 1000 - 270); X264 = [*X264_, '-maxrate', f'{cap}k', '-bufsize', f'{cap}k']   # under GitHub's 100 MB
    fin = lambda a, vf, af: sh(['ffmpeg', '-v', 'error', '-y', '-i', a, *(['-vf', vf] if vf else []), *(['-af', af, '-c:a', 'aac', '-b:a', '256k'] if af else ['-c:a', 'copy']), *(X264 if vf else ['-c:v', 'copy']), *META, out])
    if k == 2: return fin(prime, f'setpts=PTS/{SPEED},fps=30', f'atempo={SPEED}')
    if k == 3: return fin(prime, f'scale={round(1080 * ZOOMS.get(i, ZOOM) / 2) * 2}:{round(1920 * ZOOMS.get(i, ZOOM) / 2) * 2}:flags=lanczos,crop=1080:1920', None)
    if k == 7: return fin(prime, f'eq=gamma={GAMMA}:contrast=1.06', None)
    env = {'VARY_DIR': D, 'VTAG': f'.v{k}'}; j = i
    if k == 5:
        now = (json.load(open(os.path.join(R, 'build', 'tmp', f'{i}.json'))).get('music') or 'quirky').split('*')[0]; env['MUSIC'] = next(m for n, m in MUSIC if n != now); base = src
        if not teased(i):
            L = [m for m in MORE['mog' if i[0] == '8' else 'fun' if i.startswith('NB') else 'calm'] if m.split('*')[0] != now]; m = L[sum(map(ord, i)) % len(L)]; wav = os.path.join(tmp, '5.wav')
            sh([PY, 'core/sound.py', 'mix', i, os.path.join(R, 'build', 'tmp', f'{i}.json'), wav], MUSIC=m); return mux(prime, wav, out)
    else:
        v = os.path.join(tmp, f'{k}.v.mp4'); base = os.path.join(tmp, f'{k}.mp4'); wav = None
        if k == 4:
            j = i + 'H'; s = {q['id']: q for q in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8'))}.get(j)
            if not s: return 'skipped: no new hook in reels/vary_hooks.txt'
            if any(not os.path.exists(os.path.join(R, 'voices', 'fish', f + '.mp3')) for l in s['lines'] for f in l['files']): return 'skipped: its new lines are not recorded yet'
            sh([PY, 'core/voice.py', 'build', j]); wav = os.path.join(tmp, '4.wav'); sh([PY, 'core/sound.py', 'mix', j, cues(j), wav])
        else: env['VARY'] = {1: 'mirror', 6: 'font'}[k]
        draw(j, k, v, env)
        if not teased(i): return mux(v, wav or prime, out)
        mux(v, wav or src, base)
    t = os.path.join(tmp, f'{k}.t.mp4'); 
    for n in range(2):   # once (30 Dec) the preview's pictures went missing without an error, so the lengths are compared and it is made again
        with PREVIEW: sh([PY, 'kit/vary.py', '--tease', base, j, t], **env)
        a, b = lengths(t)
        if abs(a - b) < .15: return fin(t, None, None)
    raise RuntimeError(f'picture {a:.2f}s and sound {b:.2f}s do not match, tried twice')
def run(i, D, ks=None, ex=None):   # ex: a shared pool (backlog), which gets the futures back instead of the finished list
    D = os.path.abspath(D); prime = first(os.path.join(D, f'{i}-*.mp4'))
    if not prime: return [f'{i}: not drawn yet, so there is nothing to vary']
    src = first(os.path.join(D, '_teaser_src', f'{i}-*.mp4')) if teased(i) else prime; to = os.path.join(D, 'variations', i); tmp = os.path.join(R, 'build', 'tmp', f'vary_{i}'); os.makedirs(to, exist_ok=True); os.makedirs(tmp, exist_ok=True)
    p0 = os.path.join(to, f'{i}-0-prime.mp4')
    if os.path.exists(p0): os.remove(p0)
    try: os.link(prime, p0)   # takes no space
    except OSError: shutil.copyfile(prime, p0)
    sh([PY, 'core/voice.py', 'build', i]); cues(i)
    def go(k):
        hold(); t = time.time(); out = os.path.join(to, f'{i}-{k}-{NAMES[k]}.mp4'); part = out[:-4] + '.part.mp4'
        for n in range(2):
            try:
                if k in (1, 5, 6) and not src: return f'{i}-{k}: skipped, the reel without its preview is not in _teaser_src'
                m = one(k, i, prime, src, D, tmp, part)
                if m and m.startswith('skipped'): return f'{i}-{k}: {m}'
                a, b = lengths(part)
                if abs(a - b) >= .15: raise RuntimeError(f'picture {a:.2f}s and sound {b:.2f}s do not match')
                os.replace(part, out); return f'{os.path.basename(out)} ({teaser.probe(out)[0]:.1f}s) made in {time.time() - t:.0f}s'
            except Exception as e: err = f'{i}-{k}: FAILED {str(e)[-300:]}'
        return err
    ks = ks or range(1, 8)
    if ex: return [ex.submit(go, k) for k in ks]
    with ThreadPoolExecutor(3) as ex: done = list(ex.map(go, ks))
    shutil.rmtree(tmp, ignore_errors=True); return done
def words(p): return [t for l in open(os.path.join(R, p), encoding='utf-8') for t in l.split()] if os.path.exists(os.path.join(R, p)) else []
def busy():   # something else is waiting or being made in the window
    import re
    q = [t for l in open(os.path.join(R, 'gpu', 'queue.txt'), encoding='utf-8') for t in re.split(r'[\s,]+', l) if re.fullmatch(r'[A-Za-z0-9]+(#\w+)?', t) and not t.startswith('VARY')]; return bool(set(q) - set(words('build/tmp/gpu_done.txt')))
def left(D):   # [(reel, [numbers still to make])]. reels/vary_todo.txt: one reel a line, with the numbers if not all seven
    out = []; S = {s['id']: s for s in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8'))}
    for l in open(os.path.join(R, 'reels', 'vary_todo.txt'), encoding='utf-8') if os.path.exists(os.path.join(R, 'reels', 'vary_todo.txt')) else []:
        w = l.split('#')[0].split()
        if not w: continue
        h = S.get(w[0] + 'H'); ready = h and os.path.exists(timing(w[0] + 'H')) and all(os.path.exists(os.path.join(R, 'voices', 'fish', f + '.mp3')) for u in h['lines'] for f in u['files'])
        ks = [k for k in (map(int, w[1]) if len(w) > 1 else range(1, 8)) if not os.path.exists(os.path.join(D, 'variations', w[0], f'{w[0]}-{k}-{NAMES[k]}.mp4')) and (k != 4 or ready)]
        if ks and first(os.path.join(D, f'{w[0]}-*.mp4')): out.append((w[0], ks))
    return out
LOCKF = os.path.join(R, 'build', 'tmp', 'vary_backlog.lock')
def start(D):   # from core/make.py: carry on with the list in the background, unless that is already happening
    if not left(os.path.abspath(D)): return None
    try:
        os.remove(LOCKF) if os.path.exists(LOCKF) and time.time() - os.path.getmtime(LOCKF) > 90 else None
        if os.path.exists(LOCKF): return None
    except OSError: return None
    log = open(os.path.join(os.path.dirname(os.path.abspath(D)), '_variations_log.txt'), 'a', encoding='utf-8')
    subprocess.Popen([PY, 'kit/vary.py', '--backlog', os.path.abspath(D)], cwd=R, stdin=subprocess.DEVNULL, stdout=log, stderr=log, **({'creationflags': subprocess.BELOW_NORMAL_PRIORITY_CLASS} if os.name == 'nt' else {}))
    return 'carrying on with the variations list in the background (finished/_variations_log.txt)'
def backlog(D, ROOM=15e9, AT=int(os.environ.get('VARYS') or 4)):
    global hold
    say = lambda m: print(time.strftime('%H:%M:%S'), m, flush=True); quit_ = threading.Event(); tried = {}
    def beat():
        while not quit_.is_set(): open(LOCKF, 'w').write(str(os.getpid())); quit_.wait(20)
    threading.Thread(target=beat, daemon=True).start(); state = [False]
    def hold():
        while busy():
            if not state[0]: state[0] = True; say('waiting: another job is in the queue')
            time.sleep(5)
        if state[0]: state[0] = False; say('carrying on')
    t0 = time.time(); made = 0; open_ = []
    try:
        with ThreadPoolExecutor(AT) as ex:
            while True:
                hold(); L = [(i, [k for k in ks if tried.get((i, k), 0) < 1]) for i, ks in left(D)]; L = [(i, ks) for i, ks in L if ks]
                if shutil.disk_usage(D).free < ROOM: say('STOPPED: less than 15 GB free on this disk'); break
                if L and len(open_) < 2:   # two reels at a time, so there is always something to hand out
                    i, ks = L[0]
                    for k in ks: tried[i, k] = 1
                    try: r = run(i, D, ks, ex)
                    except Exception as e: say(f'{i}: FAILED {str(e)[-300:]}'); continue
                    if r and isinstance(r[0], str): say(r[0])
                    else: open_.append((i, r, len(L)))
                    continue
                if not open_: break
                for q in open_[:]:
                    if all(f.done() for f in q[1]):
                        for f in q[1]: m = f.result(); made += ' made in ' in m; say(m)
                        shutil.rmtree(os.path.join(R, 'build', 'tmp', f'vary_{q[0]}'), ignore_errors=True); open_.remove(q)
                        try:   # the same report and picture sheet as the window's own jobs (kit/check.py), in variations/_check
                            import check; V = os.path.join(D, 'variations'); rep = check.check(V, {os.path.basename(p)[:-4]: p for p in sorted(glob.glob(os.path.join(V, q[0], '*.mp4'))) if '.part.' not in p}, q[0]); say('check: ' + '; '.join(l for l in rep if not l.endswith(' ok')) if any(not l.endswith(' ok') for l in rep) else f'check: all {len(rep)} ok')
                        except Exception as e: say('check failed: ' + str(e)[-200:])
                        say(f'{q[0]} done, {len(left(D))} reels left, {made} videos in {(time.time() - t0) / 60:.0f} minutes')
                time.sleep(2)
        say(f'finished: {made} videos made, {len(left(D))} reels still have something missing')
    finally:
        quit_.set(); time.sleep(.5)
        if os.path.exists(LOCKF): os.remove(LOCKF)
if __name__ == '__main__':
    if sys.argv[1] == '--tease': _tease(*sys.argv[2:5])
    elif sys.argv[1] == '--backlog': backlog(sys.argv[2])
    else:
        sh(['node', 'core/render.mjs', 'meta'])
        for x in run(sys.argv[2], sys.argv[1], [int(q) for q in sys.argv[3].split(',')] if len(sys.argv) > 3 else None): print('variant:', x, flush=True)
