"""Variations as GitHub releases (ZL's pick, 31 Dec: 7 permanent repositories, one release a week in each, deleted after posting). kit/ship.py uses it for lines like
   1|release:ZLEUNGNC/reels-mirrored      in gpu/variants.txt.
A week is the release with tag week-2027-01-04. File names are flat; index.csv in the release says which day and type each one is. A video's link:
   https://github.com/ZLEUNGNC/reels-mirrored/releases/download/week-2027-01-04/QQ501-1-mirrored.mp4
It signs in with what Git already has saved for github.com on this computer, for GitHub only. The sign-in is never written down or printed.
RELEASE in gpu/queue.txt: may this computer's sign-in do that? Only asks, changes nothing.
drop() deletes a finished week. Nothing calls it: ZL hasn't approved an automatic delete."""
import csv, hashlib, io, json, os, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); API, UP = 'https://api.github.com', 'https://uploads.github.com'; KEY = []; SEEN = {}; INDEXED = {}
def key():
    if not KEY:
        r = subprocess.run(['git', '-c', 'credential.interactive=false', 'credential', 'fill'], input='protocol=https\nhost=github.com\n\n', capture_output=True, text=True, timeout=60, env={**os.environ, 'GIT_TERMINAL_PROMPT': '0', 'GCM_INTERACTIVE': 'never'})
        k = dict(l.split('=', 1) for l in r.stdout.splitlines() if '=' in l).get('password')
        if not k: raise RuntimeError('Git has no saved GitHub sign-in here')
        KEY.append(k)
    return KEY[0]
class Refused(RuntimeError):
    def __init__(s, code, text): super().__init__(f'GitHub says {code}: {text}'); s.code = code
def ask(way, url, body=None, path=None, tries=4, heads=None):
    "one request. body: JSON. path: a file to send. None when there is nothing in the answer"
    for n in range(tries):
        H = {'Authorization': 'Bearer ' + key(), 'Accept': 'application/vnd.github+json', 'User-Agent': 'reel-factory'}; f = None
        if path: f = open(path, 'rb'); H.update({'Content-Type': 'video/mp4' if path.endswith('.mp4') else 'text/csv', 'Content-Length': str(os.path.getsize(path))})
        elif body is not None: H['Content-Type'] = 'application/json'
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=f or (json.dumps(body).encode() if body is not None else None), headers=H, method=way), timeout=600) as r:
                if heads is not None: heads.update({k.lower(): v for k, v in r.headers.items()})
                t = r.read(); return json.loads(t) if t else None
        except urllib.error.HTTPError as e:
            t = e.read().decode('utf-8', 'replace'); h = e.headers
            slow = e.code == 429 or e.code == 403 and (h.get('retry-after') or h.get('x-ratelimit-remaining') == '0' or 'rate limit' in t.lower())
            if n == tries - 1 or not (slow or e.code >= 500): raise Refused(e.code, t[-200:])
            time.sleep(min(3600, int(h.get('retry-after') or 0) or (max(5, int(h.get('x-ratelimit-reset') or 0) - time.time()) if h.get('x-ratelimit-remaining') == '0' else 60 * 2 ** n if slow else 5 * (n + 1))))
        except (urllib.error.URLError, OSError) as e:   # the line dropped
            if n == tries - 1: raise RuntimeError('no connection: ' + str(e)[-150:])
            time.sleep(5 * (n + 1))
        finally:
            if f: f.close()
def of(repo, tag, make=True):
    "the week's release, made the first time"
    if (repo, tag) not in SEEN:
        try: r = ask('GET', f'{API}/repos/{repo}/releases/tags/{tag}')
        except Refused as e:
            if e.code != 404: raise
            if not make: return None
            r = ask('POST', f'{API}/repos/{repo}/releases', {'tag_name': tag, 'name': tag.replace('week-', 'Week of '), 'body': 'index.csv lists the files.'}, tries=1)
        SEEN[repo, tag] = r['id']
    return SEEN[repo, tag]
def assets(repo, rid):
    out = {}; n = 1
    while True:
        L = ask('GET', f'{API}/repos/{repo}/releases/{rid}/assets?per_page=100&page={n}'); out.update({a['name']: a for a in L}); n += 1
        if len(L) < 100: return out
def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''): h.update(b)
    return h.hexdigest()
def put(repo, tag, path, name=None):
    "uploads one file. Returns (its sha256, link) once GitHub has the same size and checksum. One with that name is only replaced after the new one has arrived"
    rid = of(repo, tag); name = name or os.path.basename(path); mine, size = sha(path), os.path.getsize(path); same = lambda a: a.get('state') == 'uploaded' and a['size'] == size and a.get('digest') == 'sha256:' + mine
    rm = lambda a: ask('DELETE', f'{API}/repos/{repo}/releases/assets/{a["id"]}'); send = lambda n: ask('POST', f'{UP}/repos/{repo}/releases/{rid}/assets?name={urllib.parse.quote(n)}', path=path, tries=1); link = f'https://github.com/{repo}/releases/download/{tag}/{name}'
    for n in range(4):
        have = None
        try: a = send(name)
        except (Refused, RuntimeError) as e:
            if isinstance(e, Refused) and e.code not in (422, 403, 429) and e.code < 500 or n == 3: raise
            if not isinstance(e, Refused) or e.code != 422: time.sleep(30 * (n + 1))
            have = assets(repo, rid); a = have.get(name)
            if a is None: continue
            if not same(a):
                if a.get('state') != 'uploaded': rm(a); continue   # half of one, from an upload that was cut off
                if 'new-' + name in have: rm(have['new-' + name])
                b = send('new-' + name)
                if not same(b): rm(b); raise RuntimeError(f'{name}: GitHub has something else than was sent')
                rm(a); a = ask('PATCH', f'{API}/repos/{repo}/releases/assets/{b["id"]}', {'name': name})
        if not same(a): rm(a); raise RuntimeError(f'{name}: GitHub has something else than was sent')
        if sha(path) != mine: raise RuntimeError(f'{name} changed here during the upload')
        return mine, link
def index(repo, tag, rows, every=1800):
    "index.csv of that release: at most twice an hour, because GitHub takes 500 new things an hour. Returns whether it is up to date"
    if not rows or time.time() - INDEXED.get((repo, tag), 0) < every: return False
    p = os.path.join(R, 'build', 'tmp', f'index_{repo.split("/")[1]}_{tag}.csv'); os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8', newline='') as f: w = csv.writer(f); w.writerow(['reel', 'file', 'folder', 'commit', 'bytes', 'sha256', 'link']); w.writerows(sorted(rows))
    put(repo, tag, p, 'index.csv'); INDEXED[repo, tag] = time.time(); os.remove(p); return True
def drop(repo, tag, sure=False):
    "deletes one finished week's release and its tag. Not called by anything. sure=True only with ZL's yes for that week, after its last post is out"
    if not sure or not tag.startswith('week-'): raise RuntimeError('not without a yes')
    rid = of(repo, tag, make=False)
    if rid: ask('DELETE', f'{API}/repos/{repo}/releases/{rid}')
    SEEN.pop((repo, tag), None)
    try: ask('DELETE', f'{API}/repos/{repo}/git/refs/tags/{tag}')
    except Refused as e:
        if e.code not in (404, 422): raise
def test():
    h = {}; ask('GET', f'{API}/user', heads=h); out = [f"signed in, scopes: {h.get('x-oauth-scopes') or 'none listed'}"]
    for n in ('mirrored', 'speed', 'zoom', 'hook', 'music', 'font', 'brighter'):
        try: r = ask('GET', f'{API}/repos/ZLEUNGNC/reels-{n}'); out.append(f"reels-{n}: {'may write' if (r.get('permissions') or {}).get('push') else 'may NOT write'}, {'private' if r['private'] else 'public'}, {'empty' if not r['size'] else 'has files'}")
        except Refused as e: out.append(f'reels-{n}: ' + ("doesn't exist yet" if e.code == 404 else str(e)))
    r = ask('GET', f'{API}/repos/ZLEUNGNC/reels-week-2027-01-04'); out.append(f"reels-week-2027-01-04: {'may write' if (r.get('permissions') or {}).get('push') else 'may NOT write'}"); return out
if __name__ == '__main__':
    try:
        for x in test(): print('release:', x, flush=True)
    except Exception as e: print('release: failed:', str(e)[-250:], flush=True)
