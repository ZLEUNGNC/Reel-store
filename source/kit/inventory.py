"""What reel-making files are on this computer, and are they on GitHub too? (ZL 31 Dec 00:23: "clear my laptop of any files like this for making reels in the past").
Only looks: it deletes, moves and uploads nothing. kit/clean.py runs it after its own list. Writes finished/_inventory.txt: every folder with its size,
and for each copy of the factory what GitHub does not have (changed, never added, never pushed). Never opens .env files and never looks in Downloads.
  python3 kit/inventory.py DIR      DIR is finished/gpu"""
import hashlib, json, os, re, subprocess, sys, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'kit'))
PARTS = {'node_modules', '.venv', 'venv', '__pycache__', '.git'}   # programs anyone can fetch again, and git's own store
def walk(top):
    "every file once (a hard link counts once): (path, size)"
    seen = set()
    for at, dirs, files in os.walk(top):
        dirs[:] = [d for d in dirs if not os.path.islink(os.path.join(at, d))]
        for f in files:
            p = os.path.join(at, f)
            try: s = os.stat(p, follow_symlinks=False)
            except OSError: continue
            if s.st_ino and s.st_nlink > 1:
                if (s.st_dev, s.st_ino) in seen: continue
                seen.add((s.st_dev, s.st_ino))
            yield p, s.st_size
def clones(home):
    "folders that hold a copy of one of the reel repositories: the known places, then two levels down in the usual ones (names only, never Downloads)"
    out = []; look = [home] + [os.path.join(home, d) for d in ('Desktop', 'Documents', 'Videos', 'PycharmProjects', os.path.join('OneDrive', 'Desktop'), os.path.join('OneDrive', 'Documents'))]
    for base in look:
        for d in sorted(os.listdir(base)) if os.path.isdir(base) else []:
            p = os.path.join(base, d); c = os.path.join(p, '.git', 'config')
            if d in ('Downloads', 'AppData') or not os.path.isdir(p): continue
            try: ours = os.path.isfile(c) and re.search(r'reel', open(c, encoding='utf-8', errors='replace').read(), re.I)
            except OSError: ours = False
            if ours or re.search(r'reel|simplytk|gpu-factory', d, re.I): out.append(p)
    return out
def git(d, *a): r = subprocess.run(['git', '-C', d, '-c', 'core.quotepath=off', *a], capture_output=True, text=True, encoding='utf-8', errors='replace'); return r.returncode, r.stdout
def shas():
    "checksums and (name, size) of everything in the reel repositories on GitHub now"
    import clean
    S, N = set(), set()
    for repo, b in dict.fromkeys(clean.places() + [('ZLEUNGNC/Reel-store', 'reel-source')]):
        t = json.loads(clean.get(f'https://api.github.com/repos/{repo}/git/trees/{b}?recursive=1'))
        if t.get('truncated'): raise RuntimeError('GitHub only listed part of ' + b)
        for x in t['tree']:
            if x['type'] == 'blob': S.add(x['sha']); N.add((os.path.basename(x['path']), x.get('size')))
    return S, N
def blob(p, crlf=False):
    d = open(p, 'rb').read(); d = d.replace(b'\r\n', b'\n') if crlf else d; return hashlib.sha1(b'blob %d\0' % len(d) + d).hexdigest()
def group(d): q = d.replace(os.sep, '/').split('/'); return '/'.join(q[:4 if q[1:2] == ['finished'] else 3]) or '(top)'
def run(D):
    fin = os.path.dirname(os.path.abspath(D)); out = [time.strftime('%Y-%m-%d %H:%M') + '  LOOKED ONLY, nothing was changed']; mb = lambda n: f'{n / 1e6:9.1f} MB'
    try: S, N = shas()
    except Exception as e: S = N = None; out.append('GitHub could not be asked, so nothing is marked as safe: ' + str(e)[-200:])
    for top in clones(os.path.expanduser('~')):
        size, miss = {}, {}; env = []; tot = 0; isgit = os.path.isdir(os.path.join(top, '.git'))
        for p, s in walk(top):
            rel = os.path.relpath(p, top); parts = rel.split(os.sep); part = next((k for k, q in enumerate(parts[:-1]) if q in PARTS), None)
            g = '/'.join(parts[:part + 1]) if part is not None else group(os.path.dirname(rel))
            a = size.setdefault(g, [0, 0]); a[0] += 1; a[1] += s; tot += s
            if parts[-1].startswith('.env'): env.append(rel); continue
            if part is not None or S is None: continue
            try: ok = (parts[-1], s) in N if s > 5e6 else blob(p) in S or blob(p, True) in S
            except OSError: ok = False
            if not ok: m = miss.setdefault(g, [0, 0, []]); m[0] += 1; m[1] += s; len(m[2]) < 6 and m[2].append(parts[-1])
        out += ['', f'=== {top}   {tot / 1e9:.2f} GB']
        if isgit:
            br = git(top, 'rev-parse', '--abbrev-ref', 'HEAD')[1].strip(); st = git(top, 'stash', 'list')[1].count('\n')
            ahead = git(top, 'rev-list', '--count', '--branches', '--not', '--remotes')[1].strip(); ch = [l for l in git(top, 'status', '--porcelain', '--untracked-files=no')[1].splitlines()]
            out.append(f'    branch {br}, commits not on GitHub (as far as this copy knows): {ahead or "?"}, stashes: {st}, changed files: {len(ch)}'); out += ['      ' + l for l in ch[:12]]
        out += [f'  {mb(v[1])} {v[0]:6d} files  {g}' for g, v in sorted(size.items(), key=lambda x: -x[1][1])]
        if miss: out += ['    not on GitHub:'] + [f"    {mb(v[1])} {v[0]:6d} files  {g}   e.g. {', '.join(v[2])}" for g, v in sorted(miss.items(), key=lambda x: -x[1][1])]
        if env: out.append('    settings files with keys (not opened): ' + ', '.join(env))
    with open(os.path.join(fin, '_inventory.txt'), 'w', encoding='utf-8') as f: f.write('\n'.join(out) + '\n')
    return out
if __name__ == '__main__': run(sys.argv[1]); print('inventory: written to finished/_inventory.txt', flush=True)
