"""python core/make.py A01,A02|all [--force]   script + shots + voice clips -> finished MP4s
Everything is checked first (precheck.py). A reel with a problem is skipped and named straight away, and the rest carry on.
Finished shots are kept in build/shots, so making a reel again only draws the shots that changed. FRESH=1 draws all of it.
Only Fish voice clips are used."""
import json, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
import precheck
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); PY = sys.executable; no = precheck.tools()
if no: sys.exit('\n'.join(no))
CPU = os.cpu_count() or 2
S = {s['id']: s for s in json.load(open('reels/scripts.json', encoding='utf-8'))}; subprocess.run(['node', 'core/render.mjs', 'meta'], check=True); M = json.load(open('build/meta.json')); ids = [i for i in S if i in M] if sys.argv[1] == 'all' else sys.argv[1].split(','); OUT = os.environ.get('OUTDIR', 'finished'); os.makedirs(OUT, exist_ok=True); os.makedirs('build/tmp', exist_ok=True); W = int(os.environ.get('W') or (2 if CPU <= 4 else min(16, CPU // 2)))
def renderer():   # the native renderer must run and draw the same picture as the portable one, else use the portable one
    import numpy as np
    got = {}
    for k in ('native', 'wasm'):
        p = os.path.join('build', 'tmp', f'self_{k}.raw'); r = subprocess.run(['node', 'core/render.mjs', 'self', p], env={**os.environ, 'RAST': k}, capture_output=True)
        got[k] = np.fromfile(p, np.uint8).astype(int) if r.returncode == 0 and os.path.exists(p) else None
    ok = got['native'] is not None and (got['wasm'] is None or abs(got['native'] - got['wasm']).mean() < .5); return 'native' if ok else 'wasm'
def missing(i): return sum(not any(os.path.exists(p) for p in (f'voices/fish/{f}.mp3', f'../voices/out/{f}.mp3')) for l in S[i]['lines'] for f in l['files'])
def one(i):
    t = time.time(); out = f"{OUT}/{i}-{S[i]['slug']}.mp4"
    if os.path.exists(out) and '--force' not in sys.argv: return i, 'already made'
    if missing(i) and not os.environ.get('PREVIEW'): return i, f'SKIPPED: {missing(i)} of its Fish voice clips are missing'
    try:
        subprocess.run([PY, 'core/voice.py', 'build', i], check=True, capture_output=True)
        if 'kok' in json.load(open(f'build/timing/{i}.json'))['src'] and not os.environ.get('PREVIEW'): return i, 'SKIPPED: some of its Fish voice clips are missing'
        c = subprocess.run(['node', 'core/render.mjs', 'cues', i], check=True, capture_output=True, text=True, encoding='utf-8').stdout; open(f'build/tmp/{i}.json', 'w', encoding='utf-8').write(c)
        a = subprocess.run([PY, 'core/sound.py', 'mix', i, f'build/tmp/{i}.json', f'build/tmp/{i}.wav'], check=True, capture_output=True, text=True).stdout.strip()
        if '--sound' not in sys.argv or not os.path.exists(f'build/tmp/{i}.v.mp4'): d = json.loads(subprocess.run(['node', 'core/render.mjs', 'video', i, f'build/tmp/{i}.v.mp4'], check=True, capture_output=True).stdout.decode().strip().splitlines()[-1]); a = f"drew {d['drawn']} of {d['shots']} shots, " + a
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'build/tmp/{i}.v.mp4', '-i', f'build/tmp/{i}.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', '-metadata', f"title={S[i]['title'].replace('*', '')}", out + '.part.mp4'], check=True); os.replace(out + '.part.mp4', out)
        if not os.environ.get('KEEP'): os.remove(f'build/tmp/{i}.v.mp4')   # KEEP=1 then --sound --force remixes the sound without drawing again
        return i, f'{a} {os.path.getsize(out) / 1e6:.1f}MB {time.time() - t:.0f}s'
    except subprocess.CalledProcessError as e: return i, 'FAILED ' + ((e.stderr or b'') if isinstance(e.stderr, (bytes, type(None))) else e.stderr.encode()).decode(errors='replace')[-600:]
if __name__ == '__main__':
    if 'RAST' not in os.environ: os.environ['RAST'] = renderer()
    print(f'{len(ids)} reels, {W} at a time, {os.environ["RAST"]} renderer', flush=True); bad = []; n = 0; todo = [i for i in ids if '--force' in sys.argv or i not in S or not os.path.exists(f"{OUT}/{i}-{S[i]['slug']}.mp4")]
    if todo and not os.environ.get('PREVIEW'):
        t = time.time(); P = precheck.check(todo, S, M, W); bad = [i for i in todo if P[i]]
        for i in bad: print('PROBLEM', i, '; '.join(P[i]), flush=True)
        print(f'Checked {len(todo)} reels in {time.time() - t:.0f}s: {len(todo) - len(bad)} are fine' + (', the others are skipped.' if bad else '.'), flush=True)
    go = [i for i in ids if i not in bad]
    with ThreadPoolExecutor(W) as ex:
        for i, m in ex.map(one, go):
            n += 1; print(f'[{n}/{len(go)}]', i, m, flush=True)
            if m.startswith(('SKIPPED', 'FAILED')): bad.append(i)
    print(f'\n{len(ids) - len(bad)} of {len(ids)} reels are in the "{OUT}" folder.' + (f' Not made: {", ".join(bad)}' if bad else ''))
    sys.exit(1 if bad else 0)
