"""Plain copies of finished videos for checking from the cloud (30 Dec): the sorted folder (kit/sort.py) uses hard links, and the
staging tool won't read a hard-linked file. gpu/stage.txt lists reel ids; each one's finished video is copied to <finished>/_stage/
(a real copy, its own file), refreshed when the video changes. Ids taken off the list have their copy removed, so it doesn't fill the disk.
core/make.py runs this after every drawing job, and also copies every video that job made or changed (auto), kept for a day so a
later job (another thread's) can't remove them before they're checked (ZL 30 Dec 22:43). To run it with nothing to draw, queue a cut
variant again (e.g. OL01AB#s2).
  python3 kit/stage.py DIR"""
import glob, json, os, re, shutil, sys, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def want():
    p = os.path.join(R, 'gpu', 'stage.txt')
    return [t for l in open(p, encoding='utf-8') for t in re.split(r'[\s,]+', l.split('#')[0]) if t] if os.path.exists(p) else []
def stage(d, auto=()):
    to = os.path.join(d, '_stage'); os.makedirs(to, exist_ok=True); done = []; keep = set()
    mf = os.path.join(to, '_auto.json'); A = json.load(open(mf)) if os.path.exists(mf) else {}; now = time.time()
    for i in auto: A[i] = now
    A = {i: t for i, t in A.items() if now - t < 86400}; json.dump(A, open(mf, 'w'))
    for i in list(dict.fromkeys(want() + sorted(A))):
        src = next(iter(sorted(glob.glob(os.path.join(d, f'{i}-*.mp4')))), None)
        if not src: continue
        dst = os.path.join(to, os.path.basename(src)); keep.add(os.path.basename(src))
        try:
            if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src) or os.path.getsize(dst) != os.path.getsize(src):
                shutil.copyfile(src, dst + '.part'); os.replace(dst + '.part', dst); shutil.copystat(src, dst); done.append(f'{i}: copied')
        except OSError as e: done.append(f'{i}: not copied ({e.strerror})')
    for f in os.listdir(to):
        if f.endswith('.mp4') and f not in keep:
            try: os.remove(os.path.join(to, f))
            except OSError: pass
    return done
if __name__ == '__main__':
    for x in stage(sys.argv[1]): print('stage:', x)
