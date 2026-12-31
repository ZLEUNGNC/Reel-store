"""One-off (ZL 31 Dec 00:34, "Clear it and Reels lifeboat"): clears the old factory copy, reel-factory, off the laptop. The factory runs from gpu-factory.
Goes: drawing leftovers (build/shots, build/tmp, build/voice, finished/_look), node_modules, and files that git says are exactly as in a commit GitHub has.
Stays: source/.venv and the rest of source/finished (the factory uses both), key files, and anything git doesn't know. Those are named in finished/_oldfiles.txt.
Stops before touching anything if the copy has work of its own, or if it was used in the last day. The .git folder goes last.
kit/clean.py runs it once, when gpu/old_yes.txt is there.   python3 kit/oldfiles.py DIR      DIR is reel-factory/source/finished/gpu"""
import os, stat, subprocess, sys, time
LEFT = ('source/build/shots/', 'source/build/tmp/', 'source/build/voice/', 'source/finished/_look/', 'source/node_modules/')
def run(D, name='reel-factory'):
    fin = os.path.dirname(os.path.abspath(D)); src = os.path.dirname(fin); top = os.path.dirname(src); note = os.path.join(fin, '_oldfiles.txt'); out = [time.strftime('%Y-%m-%d %H:%M')]
    def end(m):
        out.insert(1, m); open(note, 'w', encoding='utf-8').write('\n'.join(out) + '\n'); return m
    def g(*a):
        r = subprocess.run(['git', '-C', top, '-c', 'core.quotepath=off', '-c', 'credential.interactive=false', *a], capture_output=True, text=True, encoding='utf-8', errors='replace')
        if r.returncode: raise RuntimeError(f'git {a[0]}: {r.stderr.strip()[-200:]}')
        return r.stdout
    here = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    if os.path.basename(top) != name or os.path.normcase(here) == os.path.normcase(top) or not os.path.isdir(os.path.join(top, '.git')): return end(f'STOPPED, nothing deleted: {top} is not the old copy')
    try:
        for f in ('FETCH_HEAD', 'index'):
            p = os.path.join(top, '.git', f)
            if os.path.exists(p) and time.time() - os.path.getmtime(p) < 86400 and f == 'FETCH_HEAD': return end('STOPPED, nothing deleted: this copy fetched from GitHub in the last day, so something may still use it')
        if g('stash', 'list').strip(): return end('STOPPED, nothing deleted: it has stashed work')
        g('fetch', '-q', 'origin', 'reel-source'); own = g('rev-list', '--count', 'HEAD', '--branches', '--tags', '--not', 'FETCH_HEAD').strip()
        if own != '0': return end(f'STOPPED, nothing deleted: {own} commits here are not on GitHub')
        tracked = set(filter(None, g('ls-files', '-z').split('\0'))); changed = set(filter(None, g('diff', '--name-only', '-z', 'HEAD').split('\0')))
    except RuntimeError as e: return end('STOPPED, nothing deleted: ' + str(e))
    n = size = 0; kept = []; bad = []
    def rm(p):
        nonlocal n, size
        try:
            s = os.lstat(p); 
            try: os.remove(p)
            except PermissionError: os.chmod(p, stat.S_IWRITE); os.remove(p)
            n += 1; size += s.st_size if s.st_nlink < 2 else 0
        except OSError as e: bad.append(f'{os.path.relpath(p, top)} ({e.strerror})')
    def link(p): return os.path.islink(p) or getattr(os.path, 'isjunction', lambda q: False)(p)
    for at, dirs, files in os.walk(top):
        rel = os.path.relpath(at, top).replace(os.sep, '/'); rel = '' if rel == '.' else rel + '/'
        dirs[:] = [d for d in dirs if rel + d not in ('.git', 'source/.venv') and not link(os.path.join(at, d))]
        if rel == 'source/finished/': dirs[:] = [d for d in dirs if d == '_look']; continue
        for f in files:
            q = rel + f
            if f.startswith('.env') or f == 'env.txt': kept.append(q + ' (keys)')
            elif q.startswith(LEFT) or '/__pycache__/' in q or q in tracked and q not in changed: rm(os.path.join(at, f))
            else: kept.append(q)
    if not bad:
        for at, _, files in os.walk(os.path.join(top, '.git')):
            for f in files: rm(os.path.join(at, f))
    for at, _, _ in os.walk(top, topdown=False):
        r = os.path.relpath(at, top).replace(os.sep, '/')
        if at == top or r.startswith(('source/.venv', 'source/finished')) and not r.startswith('source/finished/_look'): continue
        try: os.rmdir(at)
        except OSError: pass
    os.makedirs(os.path.join(fin, '_look'), exist_ok=True)   # new check sheets go here
    out.extend(['kept, because GitHub may not have them:'] * bool(kept) + ['  ' + k for k in kept] + ['could not be deleted:'] * bool(bad) + ['  ' + b for b in bad])
    return end(f'deleted {n} old files, {size / 1e9:.1f} GB; kept {len(kept)}, could not delete {len(bad)}')
if __name__ == '__main__': print('old files:', run(sys.argv[1]), flush=True)
