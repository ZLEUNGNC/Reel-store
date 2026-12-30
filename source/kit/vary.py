"""The variation engine (ZL 30 Dec 21:43): seven variants of one finished quant reel, one change each. The prime reel is never touched.
  python3 kit/vary.py DIR QQ501          all seven        python3 kit/vary.py DIR QQ501 2,3,7     only these
DIR is the finished folder (finished/gpu). Or put QQ501V in gpu/queue.txt (QQ501V#2 does it again, QQ501V5 makes only number 5): core/make.py calls run() after drawing.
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
MUSIC = [('lofi', 'lofi*.6'), ('house', 'house*.5'), ('heist', 'heist*.6')]   # the first one that isn't what the prime reel has
NAMES = {1: 'mirrored', 2: 'speed', 3: 'zoom', 4: 'hook-cta', 5: 'music', 6: 'font', 7: 'brighter'}
X264 = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p']; META = ['-movflags', '+faststart', '-map_metadata', '-1', '-metadata', 'comment=variant']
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
PREVIEW = threading.Lock()   # the preview step holds a gigabyte or two of pictures, so one at a time
def lengths(p):
    j = json.loads(sh(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,duration', '-of', 'json', p]))['streams']; return [float(next(s['duration'] for s in j if s['codec_type'] == t)) for t in ('video', 'audio')]
def one(k, i, prime, src, D, tmp, out):
    fin = lambda a, vf, af: sh(['ffmpeg', '-v', 'error', '-y', '-i', a, *(['-vf', vf] if vf else []), *(['-af', af, '-c:a', 'aac', '-b:a', '256k'] if af else ['-c:a', 'copy']), *(X264 if vf else ['-c:v', 'copy']), *META, out])
    if k == 2: return fin(prime, f'setpts=PTS/{SPEED},fps=30', f'atempo={SPEED}')
    if k == 3: return fin(prime, f'scale={round(1080 * ZOOM / 2) * 2}:{round(1920 * ZOOM / 2) * 2}:flags=lanczos,crop=1080:1920', None)
    if k == 7: return fin(prime, f'eq=gamma={GAMMA}:contrast=1.06', None)
    env = {'VARY_DIR': D, 'VTAG': f'.v{k}'}; j = i
    if k == 5:
        now = (json.load(open(os.path.join(R, 'build', 'tmp', f'{i}.json'))).get('music') or 'quirky').split('*')[0]; env['MUSIC'] = next(m for n, m in MUSIC if n != now); base = src
    else:
        v = os.path.join(tmp, f'{k}.v.mp4'); base = os.path.join(tmp, f'{k}.mp4'); wav = None
        if k == 4:
            j = i + 'H'; s = {q['id']: q for q in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8'))}.get(j)
            if not s: return 'skipped: no new hook in reels/vary_hooks.txt'
            if any(not os.path.exists(os.path.join(R, 'voices', 'fish', f + '.mp3')) for l in s['lines'] for f in l['files']): return 'skipped: its new lines are not recorded yet'
            sh([PY, 'core/voice.py', 'build', j]); wav = os.path.join(tmp, '4.wav'); sh([PY, 'core/sound.py', 'mix', j, cues(j), wav])
        else: env['VARY'] = {1: 'mirror', 6: 'font'}[k]
        sh(['node', 'gpu/draw.mjs', 'video', j, v], **env)
        sh(['ffmpeg', '-v', 'error', '-y', '-i', v, '-i', wav or src, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', *(['-c:a', 'aac', '-b:a', '256k'] if wav else ['-c:a', 'copy']), base])
    t = os.path.join(tmp, f'{k}.t.mp4'); 
    for n in range(2):   # once (30 Dec) the preview's pictures went missing without an error, so the lengths are compared and it is made again
        with PREVIEW: sh([PY, 'kit/vary.py', '--tease', base, j, t], **env)
        a, b = lengths(t)
        if abs(a - b) < .15: return fin(t, None, None)
    raise RuntimeError(f'picture {a:.2f}s and sound {b:.2f}s do not match, tried twice')
def run(i, D, ks=None):
    D = os.path.abspath(D); prime = first(os.path.join(D, f'{i}-*.mp4'))
    if not prime: return [f'{i}: not drawn yet, so there is nothing to vary']
    src = first(os.path.join(D, '_teaser_src', f'{i}-*.mp4')); to = os.path.join(D, 'variations', i); tmp = os.path.join(R, 'build', 'tmp', f'vary_{i}'); os.makedirs(to, exist_ok=True); os.makedirs(tmp, exist_ok=True); done = []
    shutil.copyfile(prime, os.path.join(to, f'{i}-0-prime.mp4')); sh(['node', 'core/render.mjs', 'meta']); sh([PY, 'core/voice.py', 'build', i]); cues(i)
    def go(k):
        t = time.time(); out = os.path.join(to, f'{i}-{k}-{NAMES[k]}.mp4'); part = out[:-4] + '.part.mp4'
        try:
            if k in (1, 5, 6) and not src: return f'{i}-{k}: skipped, the reel without its preview is not in _teaser_src'
            m = one(k, i, prime, src, D, tmp, part)
            if m and m.startswith('skipped'): return f'{i}-{k}: {m}'
            a, b = lengths(part)
            if abs(a - b) >= .15: raise RuntimeError(f'picture {a:.2f}s and sound {b:.2f}s do not match')
            os.replace(part, out); return f'{os.path.basename(out)} ({teaser.probe(out)[0]:.1f}s) made in {time.time() - t:.0f}s'
        except Exception as e: return f'{i}-{k}: FAILED {str(e)[-300:]}'
    with ThreadPoolExecutor(3) as ex: done = list(ex.map(go, ks or range(1, 8)))
    shutil.rmtree(tmp, ignore_errors=True); return done
if __name__ == '__main__':
    if sys.argv[1] == '--tease': _tease(*sys.argv[2:5])
    else:
        for x in run(sys.argv[2], sys.argv[1], [int(q) for q in sys.argv[3].split(',')] if len(sys.argv) > 3 else None): print('variant:', x, flush=True)
