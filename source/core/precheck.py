"""python core/precheck.py A01,A02|all   looks for anything that would stop a reel, before any drawing starts.
make.py runs this by itself first. It checks the tools, voice clips, voice timings, every shot of the scene, every sound effect and the music."""
import json, os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PY = sys.executable
def tools():
    bad = [f'{x} is not installed, or not on PATH' for x in ('node', 'ffmpeg', 'ffprobe') if not shutil.which(x)]
    if not os.path.isdir('node_modules'): bad.append('node_modules is missing: run npm ci')
    for m in ('numpy', 'scipy', 'soundfile', 'pyloudnorm'):
        try: __import__(m)
        except Exception: bad.append(f'Python package {m} is missing: run pip install -r requirements.txt')
    return bad
def last(b): b = (b or b'').decode(errors='replace').strip().splitlines(); return b[-1][:300] if b else 'no message'
def check(ids, S, M, W=2):   # {id: [problems]}, empty list = ready to render
    sys.path.insert(0, os.path.join(R, 'core')); import sound
    P = {i: [] for i in ids}; heard = {}
    def music(q):
        if q not in heard:
            try: sound.music(q, 7, 2.0); heard[q] = None
            except (SystemExit, Exception) as e: heard[q] = str(e)
        return heard[q]
    def one(i):
        if i not in S: return [f'no script called {i} in reels/scripts.json']
        if i not in M: return ['it has a script but no scene in reels/def_*.mjs']
        gone = [f for l in S[i]['lines'] for f in l['files'] if not any(os.path.exists(p) for p in (f'voices/fish/{f}.mp3', f'../voices/out/{f}.mp3'))]
        if gone: return [f'{len(gone)} voice clips not recorded: {", ".join(gone[:4])}{" ..." if len(gone) > 4 else ""}']
        if os.path.exists(f'voices/song/{i}.flac'):   # sung reels come with their sound finished
            os.makedirs('build/timing', exist_ok=True); shutil.copy(f'voices/song/{i}.json', f'build/timing/{i}.json'); import soundfile
            a, b = soundfile.info(f'voices/song/{i}.flac').duration, json.load(open(f'voices/song/{i}.json', encoding='utf-8'))['dur']
            if abs(a - b) > .1: return [f'the sound is {a:.1f} s long but the picture is {b:.1f} s, so one of them would be cut off']
        else:
            v = subprocess.run([PY, 'core/voice.py', 'build', i], capture_output=True)
            if v.returncode: return ['voice: ' + last(v.stderr)]
        if 'kok' in json.load(open(f'build/timing/{i}.json', encoding='utf-8'))['src']: return ['voice clips are there but have no word timings: run core/voice.py align']
        d = subprocess.run(['node', 'core/render.mjs', 'dry', i], capture_output=True)
        if d.returncode: return ['scene: ' + last(d.stderr)]
        d = json.loads(d.stdout.decode('utf-8').strip().splitlines()[-1])[i]
        if 'err' in d: return ['scene: ' + d['err']]
        return [d]
    with ThreadPoolExecutor(W) as ex: res = dict(zip(ids, ex.map(one, ids)))
    for i, r in res.items():
        if isinstance(r[0], str): P[i] = r; continue
        P[i] += [f'no sound effect called "{n}"' for n in r[0]['sfx'] if n not in sound.FXS]
        q = r[0]['music'].split('*')[0]
        if q != 'none' and music(q): P[i].append(f'no music called "{q}"')
    return P
if __name__ == '__main__':
    os.chdir(R); bad = tools()
    if bad: sys.exit('\n'.join(bad))
    S = {s['id']: s for s in json.load(open('reels/scripts.json', encoding='utf-8'))}; os.makedirs('build', exist_ok=True); subprocess.run(['node', 'core/render.mjs', 'meta'], check=True); M = json.load(open('build/meta.json', encoding='utf-8'))
    ids = [i for i in S if i in M] if sys.argv[1] == 'all' else sys.argv[1].split(','); P = check(ids, S, M, int(os.environ.get('W') or max(2, (os.cpu_count() or 2) // 2))); n = 0
    for i in ids:
        for x in P[i]: print(i, x)
        n += not P[i]
    print(f'{n} of {len(ids)} reels are ready to render.'); sys.exit(n < len(ids))
