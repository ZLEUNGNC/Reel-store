"""python core/make.py A01,A02|all [--force]   script + shots + voice clips -> finished MP4s
Everything is checked first (precheck.py). A reel with a problem is skipped and named straight away, and the rest carry on.
Finished shots are kept in build/shots, so making a reel again only draws the shots that changed. FRESH=1 draws all of it.
Every reel is drawn in pieces, side by side, so the whole machine is busy even when there is only one reel to make.
Only Fish voice clips are used. A reel with a finished song in voices/song uses that as its sound."""
import json, os, re, shutil, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
import precheck; sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'kit')); import fast   # full speed on Windows
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); PY = sys.executable; no = precheck.tools()
if no: sys.exit('\n'.join(no))
CPU = os.cpu_count() or 2
S = {s['id']: s for s in json.load(open('reels/scripts.json', encoding='utf-8'))}; subprocess.run(['node', 'core/render.mjs', 'meta'], check=True); M = json.load(open('build/meta.json')); ids = [i for i in S if i in M] if sys.argv[1] == 'all' else sys.argv[1].split(','); OUT = os.path.join(os.environ.get('OUTDIR', 'finished'), *(['gpu'] if os.environ.get('GPU') else [])); os.makedirs(OUT, exist_ok=True); os.makedirs('build/tmp', exist_ok=True); W = int(os.environ.get('W') or (2 if CPU <= 4 else min(16, CPU // 2)))
try:   # variants cut from finished reels (kit/cut.py, reels/cuts.txt) aren't drawn: the step after drawing makes them
    sys.path.insert(0, 'kit'); import cut as _cut; CUT = _cut.IDS(); ids = [i for i in ids if i not in CUT]
except Exception: CUT = set()
VARY = [i for i in ids if re.fullmatch(r'[A-Z]*\d+[AB]?V[1-7]*', i)]; TOOLS = {'BENCH': 'bench', 'POWER': 'power', 'GITCLEAN': 'gitclean', 'CLEAN': 'clean', 'ACCESS': 'access', 'LIFEBOAT': 'lifeboat', 'RELEASE': 'release', 'LIFERAFT': 'liferaft'}; BENCH = [k for k in TOOLS if k in ids]; ids = [i for i in ids if i not in VARY and i != 'VARY' and i not in TOOLS]   # QQ501V: seven variants of the finished QQ501 (kit/vary.py)
def renderer():   # the native renderer must run and draw the same picture as the portable one, else use the portable one
    import numpy as np
    got = {}
    for k in ('native', 'wasm'):
        p = os.path.join('build', 'tmp', f'self_{k}.raw'); r = subprocess.run(['node', 'core/render.mjs', 'self', p], env={**os.environ, 'RAST': k}, capture_output=True)
        got[k] = np.fromfile(p, np.uint8).astype(int) if r.returncode == 0 and os.path.exists(p) else None
    ok = got['native'] is not None and (got['wasm'] is None or abs(got['native'] - got['wasm']).mean() < .5); return 'native' if ok else 'wasm'
def missing(i): return sum(not any(os.path.exists(p) for p in (f'voices/fish/{f}.mp3', f'../voices/out/{f}.mp3')) for l in S[i]['lines'] for f in l['files'])
LOFI = {l.strip() for l in open('reels/lofi.txt', encoding='utf-8') if l.strip() and not l.startswith('#')} if os.path.exists('reels/lofi.txt') else set()
BUSY = threading.BoundedSemaphore(W); PIECE = [60.0]; LIMIT = 95e6
def run(cmd, **k):   # never more than W programs at once, however many reels are open
    with BUSY: return subprocess.run(cmd, check=True, capture_output=True, **k)
GPU = threading.BoundedSemaphore(int(os.environ.get('GPUS') or 5)) if os.environ.get('GPU') else None   # GPU=1: the pictures are drawn and saved by the graphics card (gpu/draw.mjs), GPUS reels at a time
MULTI = threading.BoundedSemaphore(3)   # three versions are three videos being saved, and the card saves 12 at most (30 Dec: 18 failed)
def together(i):
    try: import vary; return vary.together(i)
    except Exception as e: print('   ', i, 'its variations will be drawn later:', str(e)[-200:], flush=True); return {}
def draw(i, out):    # the picture: drawn in pieces side by side, then joined
    if GPU:
        for n in range(2):   # if the card can't do it, try once more, then draw it the old way
            try:
                also = {} if n or i in LOFI else together(i)   # its mirrored and other-font versions in the same pass, when its variations are wanted too
                with MULTI if also else GPU: r = json.loads(run(['node', 'gpu/draw.mjs', *(['multi', i, json.dumps({'prime': out, **also})] if also else ['video', i, out])]).stdout.decode().strip().splitlines()[-1])
                return f"drew {r['frames']} pictures on the card in {r['s']:.0f}s ({r['fps']} a second{', with ' + ' and '.join(also) + ' versions' if also else ''}), "
            except (subprocess.CalledProcessError, ValueError, IndexError) as e:
                err = (getattr(e, 'stderr', b'') or b'').decode(errors='replace').strip() or str(e)
                if 'black and white moment' in err: print('   ', i, 'has a black and white moment (the mog battle freeze), so the processor draws it instead: slower, same picture', flush=True); break
                print('   ', i, 'the card could not draw it:', err[-300:], flush=True)
    if os.environ.get('FRESH'): shutil.rmtree(f'build/shots/{i}', ignore_errors=True)   # once, before the pieces start, so they don't delete each other's work
    dur = json.load(open(f'build/timing/{i}.json'))['dur']; n = max(1, round(dur / PIECE[0])); parts = [f'build/tmp/{i}.p{k}.mp4' for k in range(1, n + 1)]
    with ThreadPoolExecutor(n) as ex: R_ = list(ex.map(lambda k: json.loads(run(['node', 'core/render.mjs', 'video', i, parts[k - 1], f'{k}/{n}']).stdout.decode().strip().splitlines()[-1]), range(1, n + 1)))
    with open(f'build/tmp/{i}.txt', 'w') as f: f.write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', f'build/tmp/{i}.txt', '-c', 'copy', out]); keep = {k for r in R_ for k in r['keys']}
    for f in os.listdir(f'build/shots/{i}'):
        if re.fullmatch(r'[0-9a-f]{40}\.mp4', f) and f[:-4] not in keep: os.remove(f'build/shots/{i}/{f}')
    for p in parts: os.remove(p)
    return f"drew {sum(r['drawn'] for r in R_)} of {sum(r['shots'] for r in R_)} shots in {n} piece{'s' if n > 1 else ''}, "
def one(i):
    t = time.time(); out = f"{OUT}/{i}-{S[i]['slug']}.mp4"
    if os.path.exists(out) and '--force' not in sys.argv: return i, 'already made'
    if missing(i) and not os.environ.get('PREVIEW'): return i, f'SKIPPED: {missing(i)} of its Fish voice clips are missing'
    try:
        song = f'voices/song/{i}.flac'; wav = f'build/tmp/{i}.wav'
        if os.path.exists(song): shutil.copy(f'voices/song/{i}.json', f'build/timing/{i}.json'); wav = song; a = 'song'
        else: run([PY, 'core/voice.py', 'build', i])
        if 'kok' in json.load(open(f'build/timing/{i}.json'))['src'] and not os.environ.get('PREVIEW'): return i, 'SKIPPED: some of its Fish voice clips are missing'
        if wav != song:
            c = run(['node', 'core/render.mjs', 'cues', i], text=True, encoding='utf-8').stdout; open(f'build/tmp/{i}.json', 'w', encoding='utf-8').write(c)
            a = run([PY, 'core/sound.py', 'mix', i, f'build/tmp/{i}.json', wav], text=True).stdout.strip()
        if '--sound' not in sys.argv or not os.path.exists(f'build/tmp/{i}.v.mp4'): a = draw(i, f'build/tmp/{i}.v.mp4') + a
        run(['ffmpeg', '-v', 'error', '-y', '-i', f'build/tmp/{i}.v.mp4', '-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', '-metadata', f"title={S[i]['title'].replace('*', '')}", out + '.part.mp4']); os.replace(out + '.part.mp4', out)
        if i in LOFI:   # ZL asked for some reels at 15 fps and half size (reels/lofi.txt)
            run(['ffmpeg', '-v', 'error', '-y', '-i', out, '-vf', 'fps=15,scale=540:960:flags=lanczos', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', '-map_metadata', '0', out + '.part.mp4']); os.replace(out + '.part.mp4', out)
        if os.path.getsize(out) > LIMIT:   # GitHub takes files up to 100 MB. A long reel is saved again in two slow passes that use all of that
            d = json.load(open(f'build/timing/{i}.json'))['dur']; two = ['ffmpeg', '-v', 'error', '-y', '-i', out, '-c:v', 'libx264', '-preset', 'slow', '-b:v', str(int(LIMIT * 8 / d - 270e3)), '-pix_fmt', 'yuv420p', '-passlogfile', f'build/tmp/{i}']
            run([*two, '-pass', '1', '-an', '-f', 'null', os.devnull]); run([*two, '-pass', '2', '-c:a', 'copy', '-movflags', '+faststart', '-map_metadata', '0', out + '.part.mp4']); os.replace(out + '.part.mp4', out)
        if not os.environ.get('KEEP'): os.remove(f'build/tmp/{i}.v.mp4')   # KEEP=1 then --sound --force remixes the sound without drawing again
        return i, f'{a} {os.path.getsize(out) / 1e6:.1f}MB {time.time() - t:.0f}s'
    except subprocess.CalledProcessError as e: return i, 'FAILED ' + ((e.stderr or b'') if isinstance(e.stderr, (bytes, type(None))) else e.stderr.encode()).decode(errors='replace')[-600:]
if __name__ == '__main__':
    if 'RAST' not in os.environ: os.environ['RAST'] = renderer()
    import made; COMMIT = made.commit(); T0 = time.time()   # videos written from now on are this job's: copied and checked at the end (kit/stage.py, kit/check.py)
    print(f'{len(ids)} reel{"s" if len(ids) != 1 else ""}, {os.environ["RAST"]} renderer', flush=True); bad = []; n = 0; todo = [i for i in ids if '--force' in sys.argv or i not in S or not os.path.exists(f"{OUT}/{i}-{S[i]['slug']}.mp4")]
    if todo and not os.environ.get('PREVIEW'):
        t = time.time(); P = precheck.check(todo, S, M, W); bad = [i for i in todo if P[i]]
        for i in bad: print('PROBLEM', i, '; '.join(P[i]), flush=True)
        print(f'Checked {len(todo)} reels in {time.time() - t:.0f}s: {len(todo) - len(bad)} are fine' + (', the others are skipped.' if bad else '.'), flush=True)
    go = [i for i in ids if i not in bad]
    def length(i):
        try: return json.load(open(f'build/timing/{i}.json'))['dur']
        except Exception: return 60
    PIECE[0] = min(60, max(4, sum(length(i) for i in go if i in todo) / W / 2)); print(f'{W} at a time, in pieces of about {PIECE[0]:.0f} seconds', flush=True)   # about two pieces for every core that is used
    with ThreadPoolExecutor(max(1, min(len(go), 2 * W))) as ex:
        for i, m in ex.map(one, go):
            n += 1; print(f'[{n}/{len(go)}]', i, m, flush=True)
            if m.startswith(('SKIPPED', 'FAILED')): bad.append(i)
    try:   # teased quant reels: the next reel's last steps, sped up, over the teaser line (kit/teaser.py), once both are drawn
        sys.path.insert(0, 'kit'); import teaser
        for x in teaser.pending(OUT): print('teaser:', x, flush=True)
    except Exception as e: print('teaser step failed:', str(e)[-300:], flush=True)
    try:   # variants cut from finished reels, music mixed again (kit/cut.py, reels/cuts.txt)
        for x in _cut.pending(OUT): print('cut:', x, flush=True)
    except Exception as e: print('cut step failed:', str(e)[-300:], flush=True)
    if os.environ.get('GPU'):   # the factory's clone fetches only its own branch and never stops to tidy up (same as in gpu/factory.py, for a window that was started before that)
        for k, v in (('remote.origin.fetch', '+refs/heads/reel-source:refs/remotes/origin/reel-source'), ('gc.auto', '0'), ('maintenance.auto', 'false')): subprocess.run(['git', 'config', '--replace-all', k, v], capture_output=True)
    for b in BENCH:   # speed tests on this computer (kit/bench.py, kit/power.py), written to finished/_bench.txt and _power.txt
        try: subprocess.run([PY, f'kit/{TOOLS[b]}.py', OUT])
        except Exception as e: print('bench failed:', str(e)[-300:], flush=True)
    for v in VARY:
        try:
            sys.path.insert(0, 'kit'); import vary
            for x in vary.run(v.split('V')[0], OUT, [int(k) for k in v.split('V')[1]] or None): print('variant:', x, flush=True)
        except Exception as e: print('variation step failed:', str(e)[-300:], flush=True)
    try:   # plain copies of the videos listed in gpu/stage.txt, for checking from the cloud (kit/stage.py)
        import stage, check; MADE = check.made_since(OUT, T0)
        try: made.note(os.path.join(OUT, '_made.json'), {i: {'finished': COMMIT, **({'drawn': COMMIT} if i in todo and i not in bad else {})} for i in MADE} if COMMIT else {})   # which version of the code made it (kit/made.py)
        except Exception as e: print('could not note the code version:', str(e)[-200:], flush=True)
        for x in stage.stage(OUT, MADE): print('stage:', x, flush=True)
    except Exception as e: print('stage step failed:', str(e)[-300:], flush=True); MADE = {}
    try:   # the laptop checks its own work: a short report and picture sheets in finished/_check (kit/check.py)
        if MADE: rep = check.check(OUT, MADE); print(f'check: {sum(l.endswith(" ok") for l in rep)} of {len(rep)} videos ok, report in {OUT}/_check/latest.txt', flush=True)
    except Exception as e: print('check step failed:', str(e)[-300:], flush=True)
    try:   # straight to GitHub: what passed the check and is already there or listed in gpu/upload.txt (kit/up.py auto)
        if os.environ.get('GPU'):
            import up
            for x in up.try_host(): print('github:', x, flush=True)
        if MADE and os.environ.get('GPU'):
            import up
            for x in up.auto(MADE, rep): print('github:', x, flush=True)
    except Exception as e: print('github step failed:', str(e)[-300:], flush=True)
    try:   # a sorted copy of each batch, one folder per type, inside the finished folder (kit/sort.py)
        import sort
        for x in sort.sort(OUT): print('sorted:', x, flush=True)
    except Exception as e: print('sort step failed:', str(e)[-300:], flush=True)
    try:   # the list of variations still to make (reels/vary_todo.txt) carries on in the background, and waits for other jobs
        import vary; x = vary.start(OUT)
        if x: print('variations:', x, flush=True)
    except Exception as e: print('variation list failed:', str(e)[-300:], flush=True)
    print(f'\n{len(ids) - len(bad)} of {len(ids)} reels are in the "{OUT}" folder.' + (f' Not made: {", ".join(bad)}' if bad else ''))
    sys.exit(1 if bad else 0)
