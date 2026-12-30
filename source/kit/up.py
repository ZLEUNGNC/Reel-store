"""python3 kit/up.py QQ1 QQ2 ..: copies the finished videos into the quant-reels branch and pushes them about 350 MB at a time.
The folder: quant/ for QQ reels, lessons/ (LT LR LB), normal/ (NB), mog/ (mog battles), problems/ (OL two-part problems).
In the cloud the videos come from /tmp/have.json and the branch is the clone in $QR.
On the laptop core/make.py calls auto() after every job (ZL 30 Dec 23:03: upload to GitHub by itself): it uploads the videos that job
made which passed kit/check.py and are already on the branch (a redraw or a new preview) or are listed in gpu/upload.txt (new reels,
once they're cleared to go up). It needs the one-time setup: a clone in ~/quant-reels and a GitHub sign-in (see auto())."""
import sys, json, os, re, shutil, subprocess, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEST = lambda i: 'quant' if i.startswith('QQ') else 'lessons' if i[:2] in ('LT', 'LR', 'LB') else 'normal' if i.startswith('NB') else 'problems' if i.startswith('OL') else 'mog'
LIMIT = 99.5e6

def upload(files, qr, log=print, pull=False):
    "files: {id: path}. Copies each into its folder in the clone qr and pushes about 350 MB at a time. Returns the ids pushed"
    g = lambda *a: subprocess.run(['git', '-C', qr, *a], capture_output=True, text=True)
    batch, size, done = [], 0, []
    def push():
        nonlocal batch, size
        if not batch: return
        g('add', '--sparse', *sorted(set(DEST(x) for x in batch))); g('commit', '-q', '-m', 'Reels: ' + ' '.join(batch))
        for k in range(5):
            if pull: g('pull', '-q', '--rebase', 'origin', 'quant-reels')   # the cloud pushes to this branch too
            r = g('push', '-q', 'origin', 'quant-reels')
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

def listed():
    "gpu/upload.txt: ids of new reels that may go up as soon as they're made (one or more per line, # for notes)"
    p = os.path.join(R, 'gpu', 'upload.txt')
    return {t for l in open(p, encoding='utf-8') if not l.lstrip().startswith('#') for t in re.split(r'[\s,]+', l.split(' #')[0]) if t} if os.path.exists(p) else set()

def auto(made, rep, qr=None, log=print):
    """made: {id: path} from this job; rep: kit/check.py's report lines. One-time setup on the laptop (PowerShell):
      cd ~; git clone --filter=blob:none --no-checkout --single-branch -b quant-reels https://github.com/ZLEUNGNC/Reel-store quant-reels
      cd quant-reels; git sparse-checkout set --no-cone /README.md /tracker.csv /captions.txt; git checkout quant-reels; git push --dry-run origin quant-reels
    (the last command opens the GitHub sign-in once; Git keeps it in Windows' credential store)"""
    qr = qr or os.environ.get('QR') or os.path.join(os.path.expanduser('~'), 'quant-reels')
    if not os.path.isdir(os.path.join(qr, '.git')): return ['not set up (no quant-reels clone in ' + qr + ')']
    g = lambda *a: subprocess.run(['git', '-C', qr, *a], capture_output=True, text=True)
    g('config', 'user.name', 'reel factory'); g('config', 'user.email', '329737009+ZLEUNGNC@users.noreply.github.com')
    g('config', 'credential.interactive', 'false')   # never wait for a sign-in window in the middle of a job
    g('pull', '-q', '--rebase', 'origin', 'quant-reels')
    hosted = {os.path.basename(x) for x in g('ls-tree', '-r', '--name-only', 'HEAD').stdout.split()}
    ok = {l.split()[0] for l in rep if l.endswith(' ok')}; L = listed(); out = []
    go = {i: p for i, p in made.items() if i in ok and (os.path.basename(p) in hosted or i in L)}
    for i in sorted(set(made) - set(go)): out.append(f'{i}: kept on the laptop' + ('' if i in ok else ' (its check failed)'))
    if go:
        done = upload(go, qr, log=lambda m: out.append(m), pull=True)
        g('sparse-checkout', 'reapply')   # the copies leave the clone again once they're on GitHub
        out.append(f'{len(done)} of {len(go)} uploaded to GitHub')
    return out

if __name__ == '__main__':
    H = json.load(open('/tmp/have.json'))
    todo = sys.argv[1:]
    for i in todo: assert os.path.getsize(H[i]) < LIMIT, (i, os.path.getsize(H[i]))
    upload({i: H[i] for i in todo}, os.environ.get('QR', '/home/claude/qr')); print('ALL DONE', len(todo))
