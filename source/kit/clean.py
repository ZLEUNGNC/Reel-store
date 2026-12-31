"""Clears posted reels off the laptop (ZL 30 Dec 23:38: "delete videos from my laptop once they are on github AND posted").
A finished video goes only when ALL of this holds:
  1 posted      its name is in gpu/posted.txt (copied from Coconut's published posts), or a tracker.csv says published with a link
  2 kept        its id is in gpu/rebuildable.txt (Archival checked that the liferaft has everything to draw it again), or a file with that name is on
                GitHub now with exactly the same contents (git's own checksum, worked out from the laptop's file)
  3 not needed  its variations are made (reels/vary_todo.txt), its preview of the next reel is made and so is the preview that shows it,
                cut variants of it are made, it isn't waiting in gpu/queue.txt, and it is more than a day old
The sorted folders hold hard links to the same file, so every link goes, the top one last: if one is open in a player the reel stays whole.
The copy of a posted reel without its preview (_teaser_src) goes too, only if the reel is in rebuildable.txt.
Never looks in _stage or _check, and never outside the finished folder. If GitHub doesn't answer, nothing happens.
CLEAN in gpu/queue.txt runs it (CLEAN#2 again). gpu/clean_on.txt holds the file names ZL said yes to, one a line: only those are deleted, and only if all
of the above still holds. Everything else is just listed in finished/_clean.txt. Without that file nothing is deleted.
The word ALL on a line of its own means everything that passes (ZL 31 Dec 01:04: a clean-up every week, Mondays 08:10, from 4 January).
  python3 kit/clean.py DIR      DIR is finished/gpu; the folder above it is looked through as well"""
import csv, glob, hashlib, io, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'kit'))
SKIP = {'_teaser_src', '_stage', '_check', '_look'}; DAY = 86400
rid = lambda name: re.split(r'[-.]', name)[0]
def lines(*p):
    p = os.path.join(R, *p); return [x for x in (l.split('#')[0].strip() for l in open(p, encoding='utf-8')) if x] if os.path.exists(p) else []
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'reel-factory'}), timeout=60) as r: return r.read().decode('utf-8-sig')
def places(): return [('ZLEUNGNC/Reel-store', b) for b in ('quant-reels', 'main', 'older-reels', 'christmas-reels')] + [(n if '/' in n else 'ZLEUNGNC/' + n, 'main') for n in (l.split('|')[-1].strip() for l in lines('gpu', 'host.txt'))]
RELEASES = ['ZLEUNGNC/reels-prime']   # from the week of 11 January 2027 the reels are release files there, one release a week (Archival)
def pages(u):
    for k in range(1, 50):
        L = json.loads(get(f'{u}?per_page=100&page={k}')); yield from L
        if len(L) < 100: return
def released(repo):
    "(file name, (size, 'sha256:...')) of every finished upload in a repository's published releases"
    api = f'https://api.github.com/repos/{repo}/releases'
    try: R_ = [x['id'] for x in pages(api) if not x.get('draft')]
    except urllib.error.HTTPError as e:
        if e.code == 404: return
        raise
    for i in R_:
        for a in pages(f'{api}/{i}/assets'):
            if a['name'].endswith('.mp4') and a.get('state') == 'uploaded' and (a.get('digest') or '').startswith('sha256:'): yield a['name'], (a['size'], a['digest'])
def github():
    "file name -> {(size, checksum)} on GitHub now, and the file names a tracker says are published"
    have, pub = {}, set()
    for repo, branch in dict.fromkeys(places()):
        try: t = json.loads(get(f'https://api.github.com/repos/{repo}/git/trees/{branch}?recursive=1'))
        except urllib.error.HTTPError as e:
            if e.code in (404, 409): continue   # that repository or branch has been deleted (ZL 31 Dec: one week at a time), or is still empty
            raise
        if t.get('truncated'): raise RuntimeError(f'GitHub only listed part of {repo} {branch}')
        paths = {x['path'] for x in t['tree']}
        for x in t['tree']:
            if x['path'].endswith('.mp4'): have.setdefault(os.path.basename(x['path']), set()).add((x['size'], x['sha']))
        if 'tracker.csv' in paths:
            for r in csv.DictReader(io.StringIO(get(f'https://raw.githubusercontent.com/{repo}/{urllib.parse.quote(branch)}/tracker.csv'), newline='')):
                if r.get('status') == 'published' and r.get('link'): pub.add(r['file'])
    for repo in RELEASES:
        for n, b in released(repo): have.setdefault(n, set()).add(b)
    return have, pub
def posted(): return {x if x.endswith('.mp4') else x + '.mp4' for x in lines('gpu', 'posted.txt')}
def sha(p, release=False):
    h = hashlib.sha256() if release else hashlib.sha1(b'blob %d\0' % os.path.getsize(p))
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''): h.update(b)
    return ('sha256:' if release else '') + h.hexdigest()
def same(p, size, blobs):
    "is one of GitHub's copies exactly this file? (git's checksum for files in a branch, sha256 for release files)"
    B = {b[1] for b in blobs if b[0] == size}; rel = {b for b in B if b.startswith('sha256:')}
    return bool(rel) and sha(p, True) in rel or bool(B - rel) and sha(p) in B
def needed(D):
    "reel id -> why it has to stay for now"
    import teaser, vary, cut
    why = {}
    if not lines('reels', 'vary_todo.txt'): raise RuntimeError('reels/vary_todo.txt is empty, so it is not known which reels still need variations')
    for l in lines('reels', 'vary_todo.txt'):
        w = l.split(); ks = [int(k) for k in w[1]] if len(w) > 1 else range(1, 8)
        no = [k for k in ks if not vary.made(D, w[0], k)]
        if no: why[w[0]] = f"{len(no)} variation{'s' * (len(no) > 1)} still to make"
    made = lambda n: bool(glob.glob(os.path.join(D, '_teaser_src', f'{n}-*.mp4.json'))); nxt = teaser.chain()
    for f in glob.glob(os.path.join(R, 'kit', 'short', 'b*', 'info.json')):
        for x in json.load(open(f, encoding='utf-8')):
            if x.get('tease') and not made(x['id']): why.setdefault(x['id'], 'its preview of the next reel is still to make')
    for n, m in nxt.items():
        if not made(n): why.setdefault(m, f'{n} still has to show it in its preview')
    for c in cut.cuts():
        if not glob.glob(os.path.join(D, f'{c[0]}-*.mp4')): why.setdefault(c[1], f'{c[0]} is still to be cut from it')
    done = set(vary.words('build/tmp/gpu_done.txt'))
    for l in lines_raw('gpu', 'queue.txt'):
        for t in l:
            if t not in done: why.setdefault(re.sub(r'V[1-7]*$', '', t.split('#')[0]), 'it is in the queue')
    return why
def lines_raw(*p):   # queue.txt uses # inside its words (QQ27#2), so notes are only lines that start with it
    return [re.split(r'[\s,]+', l.split(' #')[0].strip()) for l in open(os.path.join(R, *p), encoding='utf-8') if l.strip() and not l.lstrip().startswith('#')]
def plan(D):
    "(what can go: [(id, size, [paths, the top one last])], what stays though it is posted: [(name, why)])"
    top = os.path.dirname(D); have, pub = github(); P = pub | posted(); want = {}; now = time.time()
    for n in P: want.setdefault(rid(n), []).append(n)
    why = needed(D); groups = {}; again = {w for l in lines('gpu', 'rebuildable.txt') for w in l.split()}
    for at, dirs, files in os.walk(top):
        dirs[:] = [d for d in dirs if d not in SKIP]
        for f in files:
            if f.endswith('.mp4') and '.part.' not in f and rid(f) in want:
                p = os.path.join(at, f); s = os.stat(p); groups.setdefault((s.st_dev, s.st_ino) if s.st_ino else p, [s, []])[1].append(p)
    go, stay = [], []
    for s, paths in groups.values():
        paths.sort(key=lambda p: (-p.count(os.sep), p)); i = rid(os.path.basename(paths[-1])); name = os.path.relpath(paths[-1], top)
        if not any(os.path.basename(p) in P or re.search(r'-0-prime\.mp4$', p) for p in paths): continue   # a variation, or another reel with the same number
        blobs = {b for n in want[i] for b in have.get(n, ())}
        safe = i in again
        if not blobs and not safe: stay.append((name, 'not on GitHub, and not on the list of reels that can be drawn again')); continue
        if not safe and s.st_size not in {b[0] for b in blobs}: stay.append((name, 'another version than the one on GitHub')); continue
        if i in why: stay.append((name, why[i])); continue
        if now - s.st_mtime < DAY: stay.append((name, 'made less than a day ago')); continue
        if s.st_nlink > len(paths): stay.append((name, 'it has a link in another folder, so deleting it would free nothing')); continue
        if not safe and not same(paths[-1], s.st_size, blobs): stay.append((name, 'another version than the one on GitHub')); continue
        go.append((i, s.st_size, paths))
    # the reel as it was before its preview was put in: goes with the reel, unless the reel before it still needs its picture for variations
    import teaser
    before = {m: n for n, m in teaser.chain().items()}; stuck = {rid(os.path.basename(n)) for n, _ in stay}
    for p in glob.glob(os.path.join(D, '_teaser_src', '*.mp4')):
        i = rid(os.path.basename(p)); s = os.stat(p)
        if i in want and i in again and i not in why and i not in stuck and before.get(i) not in why and now - s.st_mtime >= DAY and s.st_nlink < 2: go.append((i, s.st_size, [p]))
    return sorted(go), sorted(stay)
def clear(go, top):
    done, bad = [], []
    for i, size, paths in go:
        name = os.path.relpath(paths[-1], top)
        try:
            for p in paths: os.remove(p)
            done.append((name, size))
        except OSError as e: bad.append((name, f'could not be deleted ({e.strerror}; is it open in a player?)'))
    return done, bad
def run(D):
    D = os.path.abspath(D); top = os.path.dirname(D); yes = set(lines('gpu', 'clean_on.txt')); gb = lambda L: f'{sum(x[1] for x in L) / 1e9:.1f} GB'
    try: go, stay = plan(D)
    except Exception as e: out = [f'STOPPED, nothing deleted: {str(e)[-300:]}']; go = stay = None
    if go is not None:
        now = [g for g in go if 'ALL' in yes or os.path.basename(g[2][-1]) in yes]; later = [g for g in go if g not in now]
        if now:
            done, bad = clear(now, top); stay += bad; out = [f'deleted {len(done)} posted videos, {gb(done)}; {len(later)} more could go, not approved yet, {gb(later)}']; L = [f'{s / 1e6:7.1f} MB  {n}' for n, s in done]
            if done:
                with open(os.path.join(top, '_clean_log.txt'), 'a', encoding='utf-8') as f: f.writelines(f"{time.strftime('%Y-%m-%d %H:%M')}  {l.strip()}\n" for l in L)
        else: out = [f'LIST ONLY, nothing deleted: {len(go)} posted videos could go, {gb(go)}']; L = [f'{s / 1e6:7.1f} MB  {os.path.relpath(p[-1], top)}' for _, s, p in go]
        out += L + [f'{len(stay)} posted videos stay for now:'] + [f'  {n}: {w}' for n, w in stay]
    with open(os.path.join(top, '_clean.txt'), 'w', encoding='utf-8') as f: f.write(time.strftime('%Y-%m-%d %H:%M') + '\n' + '\n'.join(out) + '\n')
    return out
if __name__ == '__main__':
    for x in run(sys.argv[1])[:1]: print('clean:', x, flush=True)
    try:
        if not os.path.exists(os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), '_inventory.txt')): import inventory; inventory.run(sys.argv[1]); print('clean: old reel-making files listed in finished/_inventory.txt (nothing deleted)', flush=True)
    except Exception as e: print('clean: inventory failed:', str(e)[-300:], flush=True)
    try:   # the old factory copy, once (kit/oldfiles.py)
        import oldfiles; top = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(sys.argv[1]))))
        if os.path.exists(os.path.join(R, 'gpu', 'old_yes.txt')) and os.path.isdir(os.path.join(top, '.git')): print('old files:', oldfiles.run(sys.argv[1]), flush=True)
    except Exception as e: print('old files failed:', str(e)[-300:], flush=True)
