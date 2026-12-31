"""Variations go online and leave the laptop (ZL 30 Dec 23:57: "straight to github without storing locally, separate repos for each variation, i only store prime locally").
gpu/variants.txt says where, one line for each number of kit/vary.py:   1|github:ZLEUNGNC/reels-mirrored
or, as ZL picked on 31 Dec (7 permanent repositories, one release a week in each: kit/release.py):   1|release:ZLEUNGNC/reels-mirrored
Only some reels, to try it: 1|release:ZLEUNGNC/reels-mirrored|QQ510 QQ511. For releases, a reel that is in no week yet (Reel bank) stays on the laptop until it is.
{week} in a name becomes the Monday of the reel's week, 2027-01-04 (reels in no week: the newest). A number without a line stays on the laptop. No lines: nothing is sent.
For each finished variation: it must pass kit/check.py, it is uploaded, GitHub has to have exactly the same contents, and only then is the
file here deleted. variations/_online.json remembers what is online, so kit/vary.py doesn't make it again. The picture sheets in variations/_check stay.
Nothing is kept from the upload either: it uses an empty copy of the repository in build/tmp that is thrown away.
kit/vary.py's list calls send() after each reel.   python3 kit/ship.py DIR   sends what is waiting"""
import glob, json, os, re, shutil, stat, subprocess, sys, threading, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'kit'))
SET = os.path.join(R, 'gpu', 'variants.txt'); BATCH = 1.0e9; LIMIT = 99.5e6; LOCK = threading.Lock(); NAME = re.compile(r'(\w+)-([1-7])-[a-z-]+\.mp4$')
def lines_():   # number -> (where, only these reels or empty)
    L = [l.split('#')[0].strip() for l in open(SET, encoding='utf-8')] if os.path.exists(SET) else []; L = [l.split('|') for l in L if '|' in l]
    return {int(w[0]): (w[1].strip(), set(w[2].split()) if len(w) > 2 else set()) for w in L}
def places_(): return {k: a for k, (a, _) in lines_().items()}
def weeks_():
    "reel -> the Monday of its week, for the reels that are in one"
    import up, sort
    try: return {i: sort.WEEKS[w] for i, (w, _) in up.places().items() if w in sort.WEEKS}
    except Exception: return {}
def ledger(D):
    p = os.path.join(D, 'variations', '_online.json')
    try: return json.load(open(p, encoding='utf-8'))
    except FileNotFoundError: return {}
def note(D, new):
    p = os.path.join(D, 'variations', '_online.json'); L = ledger(D); L.update(new)
    with open(p + '.new', 'w', encoding='utf-8') as f: json.dump(L, f, indent=0)
    os.replace(p + '.new', p)
def waiting(D):
    "finished variations on this computer that have somewhere to go: [(reel, number, path)]"
    to = lines_(); out = []; W = weeks_() if any(a.startswith('release:') for a, _ in to.values()) else {}
    for p in sorted(glob.glob(os.path.join(D, 'variations', '*', '*.mp4'))) if to else []:
        m = NAME.fullmatch(os.path.basename(p))
        if m and '.part.' not in p and int(m[2]) in to and (not to[int(m[2])][1] or m[1] in to[int(m[2])][1]) and (m[1] in W or not to[int(m[2])][0].startswith('release:')): out.append((m[1], int(m[2]), p))
    return out
def wipe(d):   # git's files are read-only on Windows
    def again(f, p, _): os.chmod(p, stat.S_IWRITE); f(p)
    if os.path.exists(d): shutil.rmtree(d, onerror=again)
def github(repo, files, url=None, what='Variations'):
    "files: {path there: path here}. Uploads them in one commit. Returns {path here: checksum} once GitHub has that commit. A name that is already there is replaced where it is"
    tmp = os.path.join(R, 'build', 'tmp', 'ship_' + re.sub(r'\W', '_', repo)); wipe(tmp); env = {**os.environ, 'GIT_TERMINAL_PROMPT': '0', 'GIT_INDEX_FILE': os.path.join(tmp, 'ship.index')}
    def g(*a, inp=None):
        r = subprocess.run(['git', '-c', 'credential.interactive=false', *a], capture_output=True, text=True, encoding='utf-8', errors='replace', env=env, input=inp)
        if r.returncode: raise RuntimeError(f'git {a[0] if a[0] != "-C" else a[2]}: ' + r.stderr.strip()[-250:])
        return r.stdout.strip()
    try:
        g('clone', '-q', '--bare', '--depth', '1', '--filter=blob:none', url or f'https://github.com/{repo}', tmp); G = lambda *a, **k: g('-C', tmp, *a, **k)
        for k in ('core.compression', 'pack.compression'): G('config', k, '0')
        for k, v in (('user.name', 'reel factory'), ('user.email', 'factory@users.noreply.github.com'), ('gc.auto', '0')): G('config', k, v)
        sha = {p: G('hash-object', '-w', '--no-filters', os.path.abspath(p)) for p in files.values()}
        for n in range(4):
            head = G('ls-remote', 'origin', 'refs/heads/main').split('\t')[0]
            if head: G('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', 'main'); G('read-tree', head)
            at = {x.rsplit('/', 1)[-1]: x for x in (G('ls-tree', '-r', '-z', '--name-only', head).split('\0') if head else []) if x}
            G('update-index', '-z', '--add', '--index-info', inp=''.join(f'100644 {sha[p]}\t{at.get(os.path.basename(p), there)}\0' for there, p in files.items()))
            c = G('commit-tree', G('write-tree', '--missing-ok'), *(['-p', head] if head else []), '-m', what + ': ' + ' '.join(os.path.basename(p)[:-4] for p in files.values()))
            try: G('push', '-q', 'origin', f'{c}:refs/heads/main'); break
            except RuntimeError:   # somebody else pushed in between, or the line dropped
                if n == 3: raise
                time.sleep(6 * (n + 1))
        if G('ls-remote', 'origin', 'refs/heads/main').split('\t')[0] != c: raise RuntimeError('GitHub does not show the upload')   # it only takes a commit whose files all arrived with the right checksums
        return {p: s for p, s in sha.items() if G('hash-object', '--no-filters', os.path.abspath(p)) == s}   # still the same file here
    finally: wipe(tmp)
def releases(D, dest, L, say):
    "one file at a time: up, compared, noted, deleted here"
    import made, release
    name, tag = dest.split(':', 1)[1].split('@')
    for n, (folder, p) in enumerate(L):
        t = time.time(); b = os.path.basename(p); size = os.path.getsize(p); commit = made.read(os.path.join(os.path.dirname(p), '_made.json')).get(b, '')
        try: h, link = release.put(name, tag, p)
        except Exception as e: say(f'ship: {name}: not uploaded, {len(L) - n} stay here: {str(e)[-250:]}'); return
        note(D, {b: {'commit': commit, 'to': dest, 'folder': folder, 'link': link, 'sha256': h, 'size': size, 'at': time.strftime('%Y-%m-%d %H:%M')}})
        try: os.remove(p); gone = 'deleted here'
        except OSError as e: gone = f'could not be deleted here ({e.strerror})'
        say(f'ship: {b} to {link}, {size / 1e6:.0f} MB in {time.time() - t:.0f}s, {gone}')
    try: indexes(D, [dest])
    except Exception as e: say(f'ship: {name}: its index.csv is not up to date yet: {str(e)[-200:]}')
def indexes(D, dests=None, every=1800):
    "each release's own list of its files, from what is noted here"
    import release; by = {}
    for b, e in ledger(D).items():
        if 'sha256' in e: by.setdefault(e['to'], []).append([b.split('-')[0], b, e['folder'], e['commit'], e['size'], e['sha256'], e['link']])
    for d in dests or by: release.index(*d.split(':', 1)[1].split('@'), by.get(d, []), every)
def send(D, reels=None, say=print, urls=None):
    "uploads what is waiting (of these reels) and deletes it here"
    import check, made, up, sort
    with LOCK:
        to = places_(); W = [w for w in waiting(D) if reels is None or w[0] in reels]
        if not W: return
        try: P = up.places()
        except Exception: P = {}
        jobs = {}
        for i, k, p in W:
            n = os.path.basename(p); rep = check.line(n[:-4], p, set())[0]
            bad = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-map', '0', '-c', 'copy', '-f', 'null', '-'], capture_output=True, text=True).stderr.strip()   # is all of the file there?
            if bad: rep += ' | ' + bad[-120:]
            if bad or not rep.endswith(' ok') or os.path.getsize(p) > LIMIT: say(f'ship: {n} stays here, the check says: {rep}'); continue
            wk, folder = P.get(i, (None, up.DEST(i)))
            if to[k].startswith('release:'): jobs.setdefault(f'{to[k]}@week-{sort.WEEKS[wk]}', []).append((folder, p)); continue
            jobs.setdefault(to[k].replace('{week}', sort.WEEKS.get(wk) or max(sort.WEEKS.values())), []).append((f'{folder}/{n}', p))
        for dest, L in jobs.items():
            kind, name = dest.split(':', 1)
            if kind == 'release': releases(D, dest, L, say); continue
            if kind != 'github': say(f'ship: {dest}: only release: and github: work'); continue
            while L:
                part, size = {}, 0
                while L and (not part or size + os.path.getsize(L[0][1]) < BATCH): a, p = L.pop(0); part[a] = p; size += os.path.getsize(p)
                t = time.time()
                try: ok = github(name, part, (urls or {}).get(name))
                except Exception as e: say(f'ship: {name}: not uploaded, {len(part) + len(L)} stay here: {str(e)[-250:]}'); break
                note(D, {os.path.basename(p): {'commit': made.read(os.path.join(os.path.dirname(p), '_made.json')).get(os.path.basename(p), ''), 'to': dest, 'sha': s, 'size': os.path.getsize(p), 'at': time.strftime('%Y-%m-%d %H:%M')} for p, s in ok.items()}); gone = 0
                for p in ok:
                    try: os.remove(p); gone += 1
                    except OSError as e: say(f'ship: {os.path.basename(p)} is online but could not be deleted here ({e.strerror})')
                say(f'ship: {len(ok)} to {name}, {size / 1e6:.0f} MB in {time.time() - t:.0f}s, {gone} deleted here')
if __name__ == '__main__': send(os.path.abspath(sys.argv[1]))
