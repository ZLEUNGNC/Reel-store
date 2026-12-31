"""The variation engine (ZL 30 Dec 21:43): seven variants of one finished reel, one change each. The prime reel is never touched.
  python3 kit/vary.py DIR QQ501          all seven        python3 kit/vary.py DIR QQ501 2,3,7     only these
DIR is the finished folder (finished/gpu). Or put QQ501V in gpu/queue.txt (QQ501V#2 does it again, QQ501V5 makes only number 5): core/make.py calls run() after drawing.
Many reels (ZL 30 Dec 22:36, "the rest of the 100"): list them in reels/vary_todo.txt and put VARY in gpu/queue.txt (VARY#2 to start it again).
The variations window (gpu/variations.ps1, kit/window.py) works through it with backlog(), at low priority, next to the primes window. Until that window has been
opened once, core/make.py starts it in the background instead. It waits whenever anything else is in gpu/queue.txt, skips what is
already made, stops when the disk is nearly full, and ends with the window. Every job starts it again if there is something left.
What it does is written to finished/_variations_log.txt.
Out: DIR/variations/QQ501/QQ501-0-prime.mp4 (a copy) and QQ501-1-mirrored.mp4 ... QQ501-7-brighter.mp4
  1 mirrored    drawn again: the scene and the labels pinned to it swap sides, words still read properly (core/gfx.mjs, VARY=mirror)
  2 speed       1.1x, voice keeps its pitch. The picture isn't saved again, it runs at 33 a second
  3 zoom        cropped in by 5%
  4 hook-cta    drawn again with the words in reels/vary_hooks.txt (voices/add_vary.py; skipped until those are recorded)
  5 music       same picture, sound mixed again over another bed (MUSIC below)
  6 font        drawn again in a modern sans (VARY=font)
                1 and 6 come from one pass over the scene (gpu/draw.mjs multi), 3 and 7 from one reading of the video
  7 brighter    gamma up
Only number 4 needs somebody to write something. Everything else is code on this computer."""
import glob, json, os, re, shutil, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'kit')); PY = sys.executable
import fast, made as code, teaser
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
def _tease(src, i, out, done=None):
    base = i.rstrip('H'); nxt = teaser.chain()[base]; D = os.environ['VARY_DIR']
    b = first(os.path.join(D, '_teaser_src', f'{nxt}-*.mp4')) or first(os.path.join(D, f'{nxt}-*.mp4'))   # the next reel without its own teaser
    T = teaser.probe(src)[0] - json.load(open(timing(i)))['u'][-1]['s'] + .12
    teaser.make(src, timing(i), b, teaser.window(nxt, T), out, i, done)
def cues(i):
    f = os.path.join(R, 'build', 'tmp', f'{i}.json'); c = sh(['node', 'core/render.mjs', 'cues', i])
    open(f, 'w', encoding='utf-8').write(c); return f
def teased(i): return i in teaser.chain()   # quant reels that end on a preview of the next one
def mux(v, a, out): sh(['ffmpeg', '-v', 'error', '-y', '-i', v, '-i', a, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', *(['-c:a', 'aac', '-b:a', '256k'] if a.endswith('.wav') else ['-c:a', 'copy']), *META, out])
PREVIEW = threading.Semaphore(3)   # previews side by side
def lengths(p):
    j = json.loads(sh(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,duration', '-of', 'json', p]))['streams']; return [float(next(s['duration'] for s in j if s['codec_type'] == t)) for t in ('video', 'audio')]
SLOW = threading.Lock()   # reels the card can't draw (the mog battle freeze) go through the processor, one at a time
def draw(j, k, v, env):
    try:
        with CARD: return sh(['node', 'gpu/draw.mjs', 'video', j, v], **{'PRESET': 'p4', **env})
    except RuntimeError as e:
        if 'black and white moment' not in str(e): raise
    with SLOW:
        d = os.path.join(R, 'build', 'shots', j); had = set(os.listdir(d)) if os.path.isdir(d) else set(); n = 6; P = [f'{v}.{q}.mp4' for q in range(1, n + 1)]
        with ThreadPoolExecutor(n) as ex: list(ex.map(lambda q: (hold(), sh(['node', 'core/render.mjs', 'video', j, P[q - 1], f'{q}/{n}'], **env)), range(1, n + 1)))
        open(v + '.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in P)); sh(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', v + '.txt', '-c', 'copy', v])
        for f in set(os.listdir(d)) - had: os.remove(os.path.join(d, f))   # the prime's own shots stay
def hold(): pass   # backlog() puts its "wait for the other jobs" here
def own_mirror(i):
    "does the reel's scene lay itself out differently when it is mirrored (process.env.VARY in its file)? Then it can't share a drawing. A file that says 'VARY only moves labels here' can"
    for p in glob.glob(os.path.join(R, 'reels', '**', '*.mjs'), recursive=True):
        t = open(p, encoding='utf-8').read()
        if 'process.env.VARY' in t and 'VARY only moves labels here' not in t and (os.path.basename(p) == f'{i}.mjs' or re.search(rf'\b{i}\b', t)): return True
    return False
def own_font(i):
    "does the reel write its words on sheets it keeps (the exam papers)? Those keep the font they were first written in, so the font version needs its own drawing"
    p = os.path.join(R, 'reels', 'olymp', f'{i}.mjs'); return os.path.exists(p) and bool(re.search(r"_ol05", open(p, encoding='utf-8').read()))
def own(i, k): return own_mirror(i) if k == 1 else own_font(i)
def encoder(dur, bitrate=60000):
    "how numbers 3 and 7 are saved: by the graphics card on the laptop"
    cap = min(bitrate, int(88e6 * 8 / dur / 1000 - 270))   # under GitHub's 100 MB
    if os.name != 'nt': return [*X264_, '-maxrate', f'{cap}k', '-bufsize', f'{cap}k']
    return ['-c:v', 'h264_nvenc', '-preset', 'p4', '-tune', 'hq', '-rc', 'vbr', '-cq', '23', '-b:v', '0', '-maxrate', f'{cap}k', '-bufsize', f'{cap * 2}k', '-spatial-aq', '1', '-temporal-aq', '1', '-rc-lookahead', '20', '-bf', '3', '-profile:v', 'high', '-pix_fmt', 'yuv420p']
def speed(prime, out):   # the pictures are kept as they are and shown 33 a second instead of 30, so only the sound is made again
    sh(['ffmpeg', '-v', 'error', '-y', '-itsscale', f'{1 / SPEED:.13f}', '-i', prime, '-i', prime, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-bsf:v', f'h264_metadata=tick_rate={round(60 * SPEED)}', '-video_track_timescale', '33000', '-af', f'atempo={SPEED}', '-c:a', 'aac', '-b:a', '256k', *META, out])
def filters(i, prime, outs):   # 3 and 7: read once, saved twice
    z = ZOOMS.get(i, ZOOM); F = {3: f'scale={round(1080 * z / 2) * 2}:{round(1920 * z / 2) * 2}:flags=lanczos,crop=1080:1920', 7: f'eq=gamma={GAMMA}:contrast=1.06'}; enc = encoder(teaser.probe(prime)[0])
    sh(['ffmpeg', '-v', 'error', '-y', '-i', prime, '-filter_complex', f'[0:v]split={len(outs)}' + ''.join(f'[a{k}]' for k in outs) + ';' + ';'.join(f'[a{k}]{F[k]}[b{k}]' for k in outs), *[x for k, o in outs.items() for x in ('-map', f'[b{k}]', '-map', '0:a', *enc, '-c:a', 'copy', *META, o)]])
def together(i):
    "core/make.py, about to draw reel i: {'mirror': path, 'font': path}, the versions to draw in the same pass, because its variations are wanted (reels/vary_todo.txt)"
    d = os.path.join(R, 'build', 'tmp', 'multi'); os.makedirs(d, exist_ok=True); out = {}
    for m in MODE.values():
        p = os.path.join(d, f'{i}.{m}.mp4')
        if os.path.exists(p): os.remove(p)   # from an earlier drawing
    from flip import lines; wait = i in {x.split()[0] for x in lines('flip_wait.txt')}   # a mirrored version that needs a look first (kit/flip.py)
    for l in open(os.path.join(R, 'reels', 'vary_todo.txt'), encoding='utf-8'):
        w = l.split('#')[0].split()
        if w and w[0] == i:
            for k, m in MODE.items():
                if not (k == 1 and wait) and (len(w) < 2 or str(k) in w[1]) and not own(i, k): out[m] = os.path.join(d, f'{i}.{m}.mp4')
    return out
def group(ks, i, prime, src, D, tmp, outs):
    "makes the variants ks, which share their work, into outs {number: path}. Gives a reason when one can't be made yet"
    if ks == [2]: return speed(prime, outs[2])
    if set(ks) <= {3, 7}: return filters(i, prime, outs)
    t0 = teaser.probe(prime)[1].get('comment') == 'teased'; tease = lambda k, j, base, *done, **env: ending(k, j, base, outs[k], tmp, *done, VARY_DIR=D, VTAG=f'.v{k}', **env)
    if ks == [5]:
        now = (json.load(open(os.path.join(R, 'build', 'tmp', f'{i}.json'))).get('music') or 'quirky').split('*')[0]; wav = os.path.join(tmp, '5.wav')
        if teased(i):
            m = next(m for n, m in MUSIC if n != now)
            if t0 and sh([PY, 'kit/vary.py', '--sound', src, i, wav], MUSIC=m, VTAG='.v5').strip().endswith('ok'): return mux(prime, wav, outs[5])   # the picture is the prime's, preview and all
            return tease(5, i, src, MUSIC=m)
        L = [m for m in MORE['mog' if i[0] == '8' else 'fun' if i.startswith('NB') else 'calm'] if m.split('*')[0] != now]; m = L[sum(map(ord, i)) % len(L)]
        sh([PY, 'core/sound.py', 'mix', i, os.path.join(R, 'build', 'tmp', f'{i}.json'), wav], MUSIC=m); return mux(prime, wav, outs[5])
    if ks == [4]:
        j = i + 'H'; s = {q['id']: q for q in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8'))}.get(j); v, wav, base = (os.path.join(tmp, x) for x in ('4.v.mp4', '4.wav', '4.mp4'))
        if not s: return 'skipped: no new hook in reels/vary_hooks.txt'
        if any(not os.path.exists(os.path.join(R, 'voices', 'fish', f + '.mp3')) for l in s['lines'] for f in l['files']): return 'skipped: its new lines are not recorded yet'
        sh([PY, 'core/voice.py', 'build', j]); sh([PY, 'core/sound.py', 'mix', j, cues(j), wav]); draw(j, 4, v, {})
        if not teased(i): return mux(v, wav, outs[4])
        mux(v, wav, base); return tease(4, j, base, PRESET='p4')
    # 1 and 6: the scene is worked out once and drawn twice (gpu/draw.mjs multi). core/make.py may have drawn them together with the reel itself
    v = {k: os.path.join(tmp, f'{k}.v.mp4') for k in ks}; ready = {k: os.path.join(R, 'build', 'tmp', 'multi', f'{i}.{MODE[k]}.mp4') for k in ks}
    got = [k for k in ks if os.path.exists(ready[k]) and os.path.getmtime(ready[k]) > os.path.getmtime(src) - 3600 and abs(teaser.probe(ready[k])[0] - teaser.probe(src)[0]) < .15]
    for k in got: v[k] = ready[k]
    need = [k for k in ks if k not in got]; share = [k for k in need if not own(i, k)]
    if share:
        try:
            with CARD: sh(['node', 'gpu/draw.mjs', 'multi', i, json.dumps({MODE[k]: v[k] for k in share})])
        except RuntimeError as e:
            if 'black and white moment' not in str(e): raise
            share = []
    for k in need:
        if k not in share: draw(i, k, v[k], {'VARY': MODE[k]})
    for k in ks:
        if not teased(i): mux(v[k], prime, outs[k]); continue
        base = os.path.join(tmp, f'{k}.mp4'); mux(v[k], src, base); tease(k, i, base, *([prime] if k == 1 and t0 else []), VARY=MODE[k], PRESET='p4')   # p4: as gpu/draw.mjs saves the variations, so the new end fits on
    for k in got: os.remove(ready[k])
MODE = {1: 'mirror', 6: 'font'}; CARD = threading.Semaphore(int(os.environ.get('VARY_GPUS') or 3))
def ending(k, j, base, out, tmp, *done, **env):
    t = os.path.join(tmp, f'{k}.t.mp4')
    for n in range(2):   # once (30 Dec) the preview's pictures went missing without an error, so the lengths are compared and it is made again
        with PREVIEW: sh([PY, 'kit/vary.py', '--tease', base, j, t, *(done if not n else ())], **env)
        a, b = lengths(t)
        if abs(a - b) < .15: return sh(['ffmpeg', '-v', 'error', '-y', '-i', t, '-c', 'copy', *META, out])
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
    def go(g):   # g: numbers that are made together
        hold(); t = time.time(); at = code.commit(); out = {k: os.path.join(to, f'{i}-{k}-{NAMES[k]}.mp4') for k in g}; part = {k: p[:-4] + '.part.mp4' for k, p in out.items()}; name = f"{i}-{'+'.join(map(str, g))}"
        if set(g) & {1, 5, 6} and not src: return [f'{name}: skipped, the reel without its preview is not in _teaser_src']
        for n in range(2):
            try:
                m = group(g, i, prime, src, D, tmp, part)
                if m and m.startswith('skipped'): return [f'{name}: {m}']
                for p in part.values():
                    a, b = lengths(p)
                    if abs(a - b) >= .15: raise RuntimeError(f'picture {a:.2f}s and sound {b:.2f}s do not match')
                for k in g: os.replace(part[k], out[k])
                if at: code.note(os.path.join(to, '_made.json'), {os.path.basename(out[k]): at for k in g})   # which version of the code made it
                return [f'{os.path.basename(out[k])} ({teaser.probe(out[k])[0]:.1f}s) made in {time.time() - t:.0f}s' + (f' with number {g[0]}' if k != g[0] else '') for k in g]
            except Exception as e: err = f'{name}: FAILED {str(e)[-300:]}'
            if len(g) > 1: return [err + ' (trying them one by one)'] + [m for k in g for m in go([k])]
        return [err]
    ks = list(ks or range(1, 8)); G = [g for g in ([k for k in x if k in ks] for x in ((1, 6), (4,), (3, 7), (5,), (2,))) if g]
    if ex: return [ex.submit(go, g) for g in G]
    with ThreadPoolExecutor(3) as ex: done = [m for r in ex.map(go, G) for m in r]
    shutil.rmtree(tmp, ignore_errors=True); return done
def words(p): return [t for l in open(os.path.join(R, p), encoding='utf-8') for t in l.split()] if os.path.exists(os.path.join(R, p)) else []
BEAT, WINDOW = os.path.join(R, 'build', 'tmp', 'primes.beat'), os.path.join(R, 'build', 'tmp', 'variations.window')   # the primes window (gpu/factory.py) touches the first every few seconds; the second is there once the variations window has been used
def primes():   # is the primes window open? No file: a window from before 31 Dec, which doesn't say, so yes
    try: return time.time() - os.path.getmtime(BEAT) < 60
    except OSError: return True
def queued():   # jobs in gpu/queue.txt that aren't finished
    q = [t for l in open(os.path.join(R, 'gpu', 'queue.txt'), encoding='utf-8') if not l.lstrip().startswith('#') for t in re.split(r'[\s,]+', l.split(' #')[0]) if re.fullmatch(r'[A-Za-z0-9]+(#\w+)?', t) and not t.startswith('VARY')]; return set(q) - set(words('build/tmp/gpu_done.txt'))
def busy(): return primes() and bool(queued())   # primes go first. With their window closed nothing would ever finish them, so there is nothing to wait for
def made(D, i, k, online=None):   # finished: here, or already online and deleted here (kit/ship.py)
    import ship; n = f'{i}-{k}-{NAMES[k]}.mp4'; return os.path.exists(os.path.join(D, 'variations', i, n)) or n in (ship.ledger(D) if online is None else online)
def left(D):   # [(reel, [numbers still to make])]. reels/vary_todo.txt: one reel a line, with the numbers if not all seven
    import ship; from flip import lines; wait = {x.split()[0] for x in lines('flip_wait.txt')}   # mirrored versions that need a look first (kit/flip.py)
    online = ship.ledger(D); out = []; open_ = {t.split('#')[0] for t in queued()}; S = {s['id']: s for s in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8'))}
    for l in open(os.path.join(R, 'reels', 'vary_todo.txt'), encoding='utf-8') if os.path.exists(os.path.join(R, 'reels', 'vary_todo.txt')) else []:
        w = l.split('#')[0].split()
        if not w: continue
        h = S.get(w[0] + 'H'); ready = h and os.path.exists(timing(w[0] + 'H')) and all(os.path.exists(os.path.join(R, 'voices', 'fish', f + '.mp3')) for u in h['lines'] for f in u['files'])
        ks = [k for k in (map(int, w[1]) if len(w) > 1 else range(1, 8)) if not made(D, w[0], k, online) and (k != 4 or ready) and (k != 1 or w[0] not in wait)]
        if ks and w[0] not in open_ and first(os.path.join(D, f'{w[0]}-*.mp4')): out.append((w[0], ks))
    return out
LOCKF = os.path.join(R, 'build', 'tmp', 'vary_backlog.lock')
def start(D):   # from core/make.py: carry on with the list in the background, unless that is already happening
    import ship
    if os.path.exists(WINDOW): return None   # they have their own window now
    if not left(os.path.abspath(D)) and not ship.waiting(os.path.abspath(D)): return None
    try:
        os.remove(LOCKF) if os.path.exists(LOCKF) and time.time() - os.path.getmtime(LOCKF) > 90 else None
        if os.path.exists(LOCKF): return None
    except OSError: return None
    log = open(os.path.join(os.path.dirname(os.path.abspath(D)), '_variations_log.txt'), 'a', encoding='utf-8')
    subprocess.Popen([PY, 'kit/vary.py', '--backlog', os.path.abspath(D)], cwd=R, stdin=subprocess.DEVNULL, stdout=log, stderr=log, **({'creationflags': subprocess.BELOW_NORMAL_PRIORITY_CLASS} if os.name == 'nt' else {}))
    return 'carrying on with the variations list in the background (finished/_variations_log.txt)'
def backlog(D, ROOM=15e9, QUEUE=20e9, AT=int(os.environ.get('VARYS') or 5)):
    global hold
    try: os.close(os.open(LOCKF, os.O_CREAT | os.O_EXCL | os.O_WRONLY))   # one at a time
    except FileExistsError: print('another run of the variations is still going', flush=True); return
    say = lambda m: print(time.strftime('%H:%M:%S'), m, flush=True); quit_ = threading.Event(); tried = {}
    def beat():
        while not quit_.is_set(): open(LOCKF, 'w').write(str(os.getpid())); quit_.wait(20)
    threading.Thread(target=beat, daemon=True).start(); state = [False]
    def hold():
        while busy():
            if not state[0]: state[0] = True; say('waiting: another job is in the queue')
            time.sleep(5)
        if state[0]: state[0] = False; say('carrying on')
    n0 = len(left(D)); eta = lambda: (lambda n: f', about {(time.time() - t0) / 60 / (n0 - n) * n:.0f} minutes to go' if 0 < n < n0 - 2 else '')(len(left(D)))
    t0 = time.time(); made = 0; open_ = []; mine = [os.path.join(R, *f.split('/')) for f in ('kit/vary.py', 'kit/ship.py', 'kit/release.py', 'gpu/variants.txt')]; age = lambda: [os.path.getmtime(f) if os.path.exists(f) else 0 for f in mine]; ver = age(); new = lambda: age() != ver   # these files changed: finish what is open and start again with the new one
    import ship; post, look = ThreadPoolExecutor(1), ThreadPoolExecutor(1); sent = []; full = [0]   # uploads, one at a time, and checks, both next to the making
    def send(ids=None):
        try: ship.send(D, ids, say)
        except Exception as e: say('ship failed: ' + str(e)[-300:])
    def finish(i):   # the same report and picture sheet as the window's own jobs (kit/check.py), in variations/_check, before anything leaves
        try: import check; V = os.path.join(D, 'variations'); rep = check.check(V, {os.path.basename(p)[:-4]: p for p in sorted(glob.glob(os.path.join(V, i, '*.mp4'))) if '.part.' not in p}, i); say(f'{i} check: ' + ('; '.join(l for l in rep if not l.endswith(' ok')) or f'all {len(rep)} ok'))
        except Exception as e: say(f'{i} check failed: ' + str(e)[-200:]); return   # stays here until somebody has looked
        sent.append(post.submit(send, [i]))
    try:
        sent.append(post.submit(send))
        with ThreadPoolExecutor(AT) as ex:
            while True:
                hold(); L = [] if new() else [(i, [k for k in ks if tried.get((i, k), 0) < 1]) for i, ks in left(D)]; L = [(i, ks) for i, ks in L if ks]
                if shutil.disk_usage(D).free < ROOM:
                    if any(not f.done() for f in sent): time.sleep(10); continue   # uploads are making room
                    say('STOPPED: less than 15 GB free on this disk'); break
                if L and len(open_) < 3 and any(not f.done() for f in sent) and sum(os.path.getsize(w[2]) for w in ship.waiting(D) if os.path.exists(w[2])) > QUEUE:   # drawing is faster than the internet line (29 Mbps up, ZL 31 Dec)
                    if not full[0]: full[0] = 1; say(f'waiting for uploads: {QUEUE / 1e9:.0f} GB of variations are still to go up')
                    if not open_: time.sleep(10); continue
                elif L and len(open_) < 3:   # three reels at a time, so there is always something to hand out
                    i, ks = L[0]
                    for k in ks: tried[i, k] = 1
                    full[0] = 0
                    try: r = run(i, D, ks, ex)
                    except Exception as e: say(f'{i}: FAILED {str(e)[-300:]}'); continue
                    if r and isinstance(r[0], str): say(r[0])
                    else: open_.append((i, r, len(L)))
                    continue
                if not open_: break
                for q in open_[:]:
                    if all(f.done() for f in q[1]):
                        for m in (m for f in q[1] for m in f.result()): made += ' made in ' in m; say(m)
                        shutil.rmtree(os.path.join(R, 'build', 'tmp', f'vary_{q[0]}'), ignore_errors=True); open_.remove(q)
                        sent.append(look.submit(finish, q[0])); say(f'{q[0]} done, {len(left(D))} reels left, {made} videos in {(time.time() - t0) / 60:.0f} minutes' + eta())
                time.sleep(2)
        look.shutdown(wait=True); post.shutdown(wait=True)
        if not new():
            try: ship.indexes(D, every=0)
            except Exception as e: say('the lists in the releases are not up to date: ' + str(e)[-200:])
        say('starting again with the new version of vary.py' if new() else f'finished: {made} videos made, {len(left(D))} reels still have something missing')
    finally:
        quit_.set(); time.sleep(.5)
        if os.path.exists(LOCKF): os.remove(LOCKF)
    if new(): start(D)
if __name__ == '__main__':
    if sys.argv[1] == '--tease': _tease(*sys.argv[2:6])
    elif sys.argv[1] == '--sound':
        w = teaser.sound(sys.argv[2], timing(sys.argv[3]), sys.argv[3])
        if w: os.replace(w, sys.argv[4])
        print('ok' if w else 'no')
    elif sys.argv[1] == '--backlog': backlog(sys.argv[2])
    else:
        sh(['node', 'core/render.mjs', 'meta'])
        for x in run(sys.argv[2], sys.argv[1], [int(q) for q in sys.argv[3].split(',')] if len(sys.argv) > 3 else None): print('variant:', x, flush=True)
