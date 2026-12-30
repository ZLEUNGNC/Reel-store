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

def upload(files, qr, log=print, pull=False, branch='quant-reels'):
    "files: {id: path}. Copies each into its folder in the clone qr and pushes about 350 MB at a time. Returns the ids pushed"
    g = lambda *a: subprocess.run(['git', '-C', qr, *a], capture_output=True, text=True)
    batch, size, done = [], 0, []
    def push():
        nonlocal batch, size
        if not batch: return
        g('add', '--sparse', *sorted(set(DEST(x) for x in batch))); g('commit', '-q', '-m', 'Reels: ' + ' '.join(batch))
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
        os.makedirs(os.path.join(qr, DEST(i)), exist_ok=True); d = os.path.join(qr, DEST(i), os.path.basename(p))
        if not os.path.exists(d) or os.path.getsize(d) != s: shutil.copy(p, d)
        batch.append(i); size += s
    push(); return done

def seconds(p): return float(json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', p], capture_output=True, text=True).stdout)['format']['duration'])
def lengths(text, dur):
    """tracker.csv's text (UTF-8 with a mark at the start, Windows line ends) with the length column filled in for {id: seconds}.
    Returns (new text, [ids changed], [ids without a row]). Nothing else in the file changes"""
    import csv, io
    rows = list(csv.reader(io.StringIO(text.lstrip('\ufeff'), newline=''))); n = rows[0].index('length'); seen = set(); ch = []
    for r in rows[1:]:
        if r and r[0] in dur:
            seen.add(r[0]); v = f'{round(dur[r[0]])}s'
            if r[n] != v: r[n] = v; ch.append(r[0])
    o = io.StringIO(newline=''); csv.writer(o, lineterminator='\r\n').writerows(rows); return ('\ufeff' if text.startswith('\ufeff') else '') + o.getvalue(), ch, sorted(set(dur) - seen)
def tracker(files, qr, branch='quant-reels'):
    "the lengths of the videos just uploaded, straight into tracker.csv, in a commit of its own (ZL 30 Dec 23:07). Works from the newest tracker each time, so it never undoes somebody else's edit"
    g = lambda *a: subprocess.run(['git', '-C', qr, *a], capture_output=True, text=True); dur = {i: seconds(p) for i, p in files.items()}; f = os.path.join(qr, 'tracker.csv'); err = ''
    for k in range(4):
        r = g('pull', '-q', '--rebase', 'origin', branch)
        if r.returncode: g('rebase', '--abort'); return ['tracker: not updated, could not get the newest one: ' + r.stderr[-160:]]
        if not os.path.exists(f): return ['tracker: there is no tracker.csv in ' + os.path.basename(qr)]
        with open(f, encoding='utf-8', newline='') as h: new, ch, no = lengths(h.read(), dur)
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

def host():
    "gpu/host.txt: the GitHub repository new reels go to (name, or owner/name). Empty: Reel-store's quant-reels branch, like the older ones"
    p = os.path.join(R, 'gpu', 'host.txt'); L = [l.split('#')[0].strip() for l in open(p, encoding='utf-8')] if os.path.exists(p) else []; n = next((l for l in L if l), '')
    return n if not n or '/' in n else 'ZLEUNGNC/' + n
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
    "once per repository name: can this computer clone it and push to it with the saved sign-in? Nothing is uploaded. None when that is already known to work"
    name = host(); ok = os.path.join(R, 'build', 'tmp', 'host_ok.txt')
    if not name or os.path.exists(ok) and open(ok).read().strip() == name: return None
    d, why = week(name, home, url)
    if not d: return f'{name}: could not be fetched: {why}'
    r = subprocess.run(['git', '-C', d, '-c', 'credential.interactive=false', 'push', '--dry-run', 'origin', 'main'], capture_output=True, text=True)
    if r.returncode: return f'{name}: this computer may not push to it: {r.stderr[-200:]}'
    open(ok, 'w').write(name); return f'{name}: ready, this computer can upload to it'
def auto(made, rep, qr=None, home=None):
    """made: {id: path} from this job; rep: kit/check.py's report lines. One-time setup on the laptop (PowerShell):
      cd ~; git clone --filter=blob:none --no-checkout --single-branch -b quant-reels https://github.com/ZLEUNGNC/Reel-store quant-reels
      cd quant-reels; git sparse-checkout set --no-cone /README.md /tracker.csv /captions.txt; git checkout quant-reels; git push --dry-run origin quant-reels
    (the last command opens the GitHub sign-in once; Git keeps it in Windows' credential store)"""
    qr = qr or os.environ.get('QR') or os.path.join(os.path.expanduser('~'), 'quant-reels')
    if not os.path.isdir(os.path.join(qr, '.git')): return ['not set up (no quant-reels clone in ' + qr + ')']
    def ready(d, branch):   # newest state of a clone -> the names of the videos in it
        g = lambda *a: subprocess.run(['git', '-C', d, *a], capture_output=True, text=True)
        g('config', 'user.name', 'reel factory'); g('config', 'user.email', '329737009+ZLEUNGNC@users.noreply.github.com')
        g('config', 'credential.interactive', 'false')   # never wait for a sign-in window in the middle of a job
        g('pull', '-q', '--rebase', 'origin', branch); return {os.path.basename(x) for x in g('ls-tree', '-r', '--name-only', 'HEAD').stdout.split()}
    ok = {l.split()[0] for l in rep if l.endswith(' ok')}; L = listed(); out = []; name = host(); good = {i: p for i, p in made.items() if i in ok}
    old = ready(qr, 'quant-reels'); A = {i: p for i, p in good.items() if os.path.basename(p) in old}   # a reel stays where it already is, so its link never changes
    rest = {i: p for i, p in good.items() if i not in A}; jobs = [[A, qr, 'quant-reels']]
    if not name: A.update({i: p for i, p in rest.items() if i in L})
    elif rest:
        d, why = week(name, home)
        if d: new = ready(d, 'main'); jobs.append([{i: p for i, p in rest.items() if os.path.basename(p) in new or i in L}, d, 'main'])
        elif set(rest) & L: out.append(f"{name} can't be used yet, so these wait on the laptop: {' '.join(sorted(set(rest) & L))} ({why})")
    for i in sorted(set(made) - {i for f, _, _ in jobs for i in f}): out.append(f'{i}: kept on the laptop' + ('' if i in ok else ' (its check failed)'))
    for files, d, branch in jobs:
        if not files: continue
        done = upload(files, d, log=lambda m: out.append(m), pull=True, branch=branch)
        subprocess.run(['git', '-C', d, 'sparse-checkout', 'reapply'], capture_output=True)   # the copies leave the clone again once they're on GitHub
        out.append(f"{len(done)} of {len(files)} uploaded to GitHub ({'Reel-store' if branch == 'quant-reels' else name})")
        try: out += tracker({i: files[i] for i in done}, d, branch)
        except Exception as e: out.append('tracker: not updated: ' + str(e)[-200:])
    return out

if __name__ == '__main__':
    H = json.load(open('/tmp/have.json'))
    todo = sys.argv[1:]
    for i in todo: assert os.path.getsize(H[i]) < LIMIT, (i, os.path.getsize(H[i]))
    upload({i: H[i] for i in todo}, os.environ.get('QR', '/home/claude/qr')); print('ALL DONE', len(todo))
