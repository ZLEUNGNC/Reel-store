"""python3 kit/up.py QQ1 QQ2 ..: copies the finished videos into the quant-reels branch and pushes them about 350 MB at a time.
The folder: quant/ for QQ reels, lessons/ (LT LR LB), normal/ (NB), mog/ (mog battles), problems/ (OL two-part problems).
In the cloud the videos come from /tmp/have.json and the branch is the clone in $QR.
On the laptop core/make.py calls auto() after every job (ZL 30 Dec 23:03: upload to GitHub by itself): it uploads the videos that job
made which passed kit/check.py and are already on the branch (a redraw or a new preview) or are listed in gpu/upload.txt (new reels,
once they're cleared to go up). It needs the one-time setup: a clone in ~/quant-reels and a GitHub sign-in (see auto())."""
import sys, json, os, re, shutil, subprocess, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEST = lambda i: 'quant' if i.startswith('QQ') else 'lessons' if i[:2] in ('LT', 'LR', 'LB') else 'normal' if i[:2] in ('NB', 'NR') else 'problems' if i.startswith('OL') else 'mog'
LIMIT = 99.5e6

def upload(files, qr, log=print, pull=False, branch='quant-reels', where=None):
    "files: {id: path}. where: {id: folder}, or DEST's folders. Copies each into its folder in the clone qr and pushes about 350 MB at a time. Returns the ids pushed"
    g = lambda *a: subprocess.run(['git', '-C', qr, *a], capture_output=True, text=True)
    batch, size, done = [], 0, []; spot = lambda i: (where or {}).get(i) or DEST(i); rel = lambda i: spot(i) + '/' + os.path.basename(files[i])
    def push():
        nonlocal batch, size
        if not batch: return
        g('add', '--sparse', '--', *[rel(x) for x in batch]); g('commit', '-q', '-m', 'Reels: ' + ' '.join(batch))
        for k in range(5):
            if pull: g('pull', '-q', '--rebase', 'origin', branch)   # the cloud pushes to this branch too
            r = g('push', '-q', 'origin', branch)
            if r.returncode == 0: log(f"{time.strftime('%H:%M:%S')} pushed {len(batch)} {size // 10**6} MB {' '.join(batch)}"); done.extend(batch); break
            log('push failed ' + r.stderr[-300:]); time.sleep(8 * (k + 1))
        else: raise RuntimeError('gave up pushing ' + ' '.join(batch))
        batch, size = [], 0
    for i, p in files.items():
        s = os.path.getsize(p)
        if s >= LIMIT: log(f'{i} not uploaded: {s / 1e6:.0f} MB is over the 99 MB GitHub takes'); continue
        if size + s > 350e6: push()
        d = os.path.join(qr, *rel(i).split('/')); os.makedirs(os.path.dirname(d), exist_ok=True)
        if not os.path.exists(d) or os.path.getsize(d) != s: shutil.copy(p, d)
        batch.append(i); size += s
    push(); return done

def seconds(p): return float(json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', p], capture_output=True, text=True).stdout)['format']['duration'])
def lengths(text, dur, com=None):
    """tracker.csv's text (UTF-8 with a mark at the start, Windows line ends) with the length column filled in for {id: seconds}.
    com {id: commit}: the version of the code that made it, in a "commit" column that is added if it isn't there (kit/made.py).
    Returns (new text, [ids changed], [ids without a row]). Nothing else in the file changes"""
    import csv, io
    rows = list(csv.reader(io.StringIO(text.lstrip('\ufeff'), newline=''))); n = rows[0].index('length'); seen = set(); ch = []
    if com and 'commit' not in rows[0]: rows = [r + [''] * (len(rows[0]) - len(r)) + ['' if k else 'commit'] if r else r for k, r in enumerate(rows)]
    m = rows[0].index('commit') if com else None
    for r in rows[1:]:
        if r and r[0] in dur:
            seen.add(r[0]); v = f'{round(dur[r[0]])}s'
            if r[n] != v or com and com.get(r[0], r[m]) != r[m]:
                r[n] = v; ch.append(r[0])
                if com: r[m] = com.get(r[0], r[m])
    o = io.StringIO(newline=''); csv.writer(o, lineterminator='\r\n').writerows(rows); return ('\ufeff' if text.startswith('\ufeff') else '') + o.getvalue(), ch, sorted(set(dur) - seen)
def tracker(files, qr, branch='quant-reels', com=None):
    "the lengths of the videos just uploaded, straight into tracker.csv, in a commit of its own (ZL 30 Dec 23:07). Works from the newest tracker each time, so it never undoes somebody else's edit"
    g = lambda *a: subprocess.run(['git', '-C', qr, *a], capture_output=True, text=True); dur = {i: seconds(p) for i, p in files.items()}; f = os.path.join(qr, 'tracker.csv'); err = ''
    for k in range(4):
        r = g('pull', '-q', '--rebase', 'origin', branch)
        if r.returncode: g('rebase', '--abort'); return ['tracker: not updated, could not get the newest one: ' + r.stderr[-160:]]
        if not os.path.exists(f): return ['tracker: there is no tracker.csv in ' + os.path.basename(qr)]
        with open(f, encoding='utf-8', newline='') as h: new, ch, no = lengths(h.read(), dur, com)
        note = [f"tracker: no row yet for {' '.join(no)}"] if no else []
        if not ch: return ['tracker: lengths were right already'] * (len(no) < len(dur)) + note
        with open(f, 'w', encoding='utf-8', newline='') as h: h.write(new)
        g('commit', '-q', '-m', 'Tracker: lengths of ' + ' '.join(ch), '--', 'tracker.csv'); r = g('push', '-q', 'origin', branch)
        if r.returncode == 0: return [f"tracker: length filled in for {' '.join(ch)}"] + note
        err = r.stderr[-160:]; g('reset', '-q', '--keep', 'HEAD~1'); time.sleep(4 * (k + 1))   # somebody pushed in between: take that first, then do it again
    return ['tracker: not updated: ' + err]

def listed():
    "gpu/upload.txt: ids of new reels that may go up as soon as they're made (one or more per line, # for notes)"
    p = os.path.join(R, 'gpu', 'upload.txt')
    return {t for l in open(p, encoding='utf-8') if not l.lstrip().startswith('#') for t in re.split(r'[\s,]+', l.split(' #')[0]) if t} if os.path.exists(p) else set()

def hosts():
    """gpu/host.txt: where new reels go, one line a week, 'week of 4 Jan 2027|repository' (name, or owner/name), newest last -> {week: owner/name}.
    No lines: Reel-store's quant-reels branch, like the older reels"""
    p = os.path.join(R, 'gpu', 'host.txt'); L = [l.split('#')[0].strip() for l in open(p, encoding='utf-8')] if os.path.exists(p) else []
    return {w.strip(): n.strip() if '/' in n else 'ZLEUNGNC/' + n.strip() for w, n in (l.split('|') for l in L if '|' in l)}
def places():
    "reel id -> (its week, or None for the bank; its folder under finished/gpu), exactly as kit/sort.py files it on the laptop (ZL 30 Dec 23:41)"
    import sort
    out = {}
    for top, f in sort.BATCHES.items():
        for i, kind in f().items(): out[i] = (top.split('/', 1)[1] if top.startswith(sort.SORTED + '/') else None, f'{top}/{kind}')
    return out
def week(name, home=None, url=None):
    "the laptop's small clone (no videos) of a new-reels repository, made the first time it is needed. Returns (folder, '') or (None, why not)"
    d = os.path.join(home or os.path.expanduser('~'), name.split('/')[1]); g = lambda *a: subprocess.run(['git', *a], capture_output=True, text=True)
    if not os.path.isdir(os.path.join(d, '.git')):
        r = g('-c', 'credential.interactive=false', 'clone', '-q', '--filter=blob:none', '--no-checkout', '--single-branch', '-b', 'main', url or f'https://github.com/{name}', d)
        if r.returncode: return None, r.stderr[-160:]
        g('-C', d, 'sparse-checkout', 'set', '--no-cone', '/README.md', '/tracker.csv', '/captions.txt'); r = g('-C', d, 'checkout', '-q', 'main')
        if r.returncode: return None, r.stderr[-160:]
    return d, ''
def try_host(home=None, url=None):
    "once per repository: can this computer clone it and push to it with the saved sign-in? Nothing is uploaded. [] when that is already known to work"
    ok = os.path.join(R, 'build', 'tmp', 'host_ok.txt'); known = set(open(ok).read().split()) if os.path.exists(ok) else set(); out = []
    for name in dict.fromkeys(hosts().values()):
        if name in known: continue
        d, why = week(name, home, url)
        if not d: out.append(f'{name}: could not be fetched: {why}'); continue
        r = subprocess.run(['git', '-C', d, '-c', 'credential.interactive=false', 'push', '--dry-run', 'origin', 'main'], capture_output=True, text=True)
        if r.returncode: out.append(f'{name}: this computer may not push to it: {r.stderr[-200:]}'); continue
        open(ok, 'a').write(name + '\n'); out.append(f'{name}: ready, this computer can upload to it')
    return out
def weekly(name, d, files, at, out):
    "to a week's repository, without leaving a second copy of the videos in a clone here (kit/ship.py). Returns the ids that are there"
    import ship
    url = subprocess.run(['git', '-C', d, 'remote', 'get-url', 'origin'], capture_output=True, text=True).stdout.strip(); done = []; L = []
    for i, p in files.items():
        if os.path.getsize(p) >= LIMIT: out.append(f'{i} not uploaded: {os.path.getsize(p) / 1e6:.0f} MB is over the 99 MB GitHub takes')
        else: L.append(i)
    while L:
        part, size = [], 0
        while L and (not part or size + os.path.getsize(files[L[0]]) < ship.BATCH): i = L.pop(0); part.append(i); size += os.path.getsize(files[i])
        try: ship.github(name, {f'{at[i]}/{os.path.basename(files[i])}': files[i] for i in part}, url, 'Reels'); done += part; out.append(f"{time.strftime('%H:%M:%S')} pushed {len(part)} {size // 10**6} MB {' '.join(part)}")
        except Exception as e: out.append(f"{name}: not uploaded: {' '.join(part + L)}: {str(e)[-200:]}"); break
    return done
def commits(files):
    import made; return made.of(os.path.dirname(next(iter(files.values()))), files)
def auto(made, rep, qr=None, home=None):
    """made: {id: path} from this job; rep: kit/check.py's report lines. One-time setup on the laptop (PowerShell):
      cd ~; git clone --filter=blob:none --no-checkout --single-branch -b quant-reels https://github.com/ZLEUNGNC/Reel-store quant-reels
      cd quant-reels; git sparse-checkout set --no-cone /README.md /tracker.csv /captions.txt; git checkout quant-reels; git push --dry-run origin quant-reels
    (the last command opens the GitHub sign-in once; Git keeps it in Windows' credential store)"""
    qr = qr or os.environ.get('QR') or os.path.join(os.path.expanduser('~'), 'quant-reels')
    have = os.path.isdir(os.path.join(qr, '.git'))
    if not have and not hosts(): return ['not set up (no quant-reels clone in ' + qr + ')']
    def ready(d, branch):   # newest state of a clone -> the names of the videos in it
        g = lambda *a: subprocess.run(['git', '-C', d, *a], capture_output=True, text=True, encoding='utf-8')
        g('config', 'user.name', 'reel factory'); g('config', 'user.email', '329737009+ZLEUNGNC@users.noreply.github.com')
        g('config', 'credential.interactive', 'false')   # never wait for a sign-in window in the middle of a job
        g('pull', '-q', '--rebase', 'origin', branch); return {x.rsplit('/', 1)[-1]: x.rsplit('/', 1)[0] for x in g('ls-tree', '-r', '-z', '--name-only', 'HEAD').stdout.split('\0') if '/' in x}   # video -> its folder
    ok = {l.split()[0] for l in rep if l.endswith(' ok')}; L = listed(); out = []; H = hosts(); good = {i: p for i, p in made.items() if i in ok}
    old = ready(qr, 'quant-reels') if have else {}; moved = {}   # a reel stays where it already is, so its link never changes. In a week's repository too: there, because Reel-store is going (31 Dec)
    for name in H:
        d, _ = week(H[name], home); there = ready(d, 'main') if d else {}; moved.update({i: (H[name], there[os.path.basename(p)]) for i, p in good.items() if os.path.basename(p) in there})
    A = {i: p for i, p in good.items() if os.path.basename(p) in old and i not in moved}
    rest = {i: p for i, p in good.items() if i not in A}; jobs = [[A, qr, 'quant-reels', None, 'Reel-store']]
    if not H: A.update({i: p for i, p in rest.items() if i in L})
    elif rest:
        P = places(); to = {}
        for i, p in rest.items():
            w, folder = P.get(i, (None, None)); name = H.get(w) if w else list(H.values())[-1]   # its own week's repository. A reel in the bank goes to the newest one
            if i in moved: name, folder = moved[i]
            if folder and name: to.setdefault(name, {})[i] = folder
            elif i in L: out.append(f"{i} waits on the laptop: {'gpu/host.txt has no repository for the ' + w if w else 'it is in no week and not in the bank (kit/weeks)'}")
        for name, F in to.items():
            d, why = week(name, home); mine = set(F) & L
            if not d:
                if mine: out.append(f"{name} can't be used yet, so these wait on the laptop: {' '.join(sorted(mine))} ({why})")
                continue
            new = ready(d, 'main'); at = {i: new.get(os.path.basename(rest[i])) or F[i] for i in F}   # one that is already there is replaced where it is, so its link never changes
            jobs.append([{i: rest[i] for i in F if os.path.basename(rest[i]) in new or i in L}, d, 'main', at, name])
    for i in sorted(set(made) - {i for J in jobs for i in J[0]}): out.append(f'{i}: kept on the laptop' + ('' if i in ok else ' (its check failed)'))
    for files, d, branch, at, name in jobs:
        if not files: continue
        if at: done = weekly(name, d, files, at, out)
        else:
            done = upload(files, d, log=lambda m: out.append(m), pull=True, branch=branch)
            subprocess.run(['git', '-C', d, 'sparse-checkout', 'reapply'], capture_output=True)   # the copies leave the clone again once they're on GitHub
        out.append(f"{len(done)} of {len(files)} uploaded to GitHub ({name})")
        try: out += tracker({i: files[i] for i in done}, d, branch, commits(files) if at else None)
        except Exception as e: out.append('tracker: not updated: ' + str(e)[-200:])
    return out

if __name__ == '__main__':
    H = json.load(open('/tmp/have.json'))
    todo = sys.argv[1:]
    for i in todo: assert os.path.getsize(H[i]) < LIMIT, (i, os.path.getsize(H[i]))
    upload({i: H[i] for i in todo}, os.environ.get('QR', '/home/claude/qr')); print('ALL DONE', len(todo))
