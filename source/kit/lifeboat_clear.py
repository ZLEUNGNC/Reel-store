"""One-off (ZL 31 Dec 00:34, "Clear it and Reels lifeboat"): deletes Videos/Reels lifeboat, only if every single file in it is in the liferaft
repository right now (branch main, folder "Reels lifeboat") at the same place with the same contents. One difference and nothing is deleted.
Also stops if Windows still starts a program from that folder at sign-in (the "Coconut Auto-Uploader" task), so ZL can be told first.
kit/clean.py runs it when gpu/lifeboat_yes.txt is there. The result goes in finished/_lifeboat.txt."""
import hashlib, os, re, shutil, stat, subprocess, sys, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); NAME = 'Reels lifeboat'; TASK = 'Coconut Auto-Uploader'
def there(url):
    "path inside the folder -> git checksum, from GitHub (names and checksums only, no contents)"
    tmp = os.path.join(R, 'build', 'tmp', 'lifeboat_check')
    def again(f, p, _): os.chmod(p, stat.S_IWRITE); f(p)
    def wipe(): os.path.exists(tmp) and shutil.rmtree(tmp, onerror=again)
    def g(*a):
        r = subprocess.run(['git', '-c', 'credential.interactive=false', *a], capture_output=True, text=True, encoding='utf-8', errors='replace', env={**os.environ, 'GIT_TERMINAL_PROMPT': '0'})
        if r.returncode: raise RuntimeError(r.stderr.strip()[-200:])
        return r.stdout
    wipe()
    try:
        g('clone', '-q', '--bare', '--depth', '1', '--filter=blob:none', '--single-branch', '-b', 'main', url, tmp); out = {}
        for l in g('-C', tmp, 'ls-tree', '-r', '-z', 'main', '--', NAME + '/').split('\0'):
            if l: a, p = l.split('\t', 1); out[p[len(NAME) + 1:]] = a.split()[2]
        return out
    finally: wipe()
def starts():
    "what the sign-in task runs, or '' when there is no such task"
    if os.name != 'nt': return ''
    r = subprocess.run(['schtasks', '/Query', '/TN', TASK, '/XML'], capture_output=True, text=True, errors='replace')
    return '' if r.returncode else ' '.join(re.findall(r'<(?:Command|Arguments|WorkingDirectory)>(.*?)</', r.stdout, re.S)) or 'unreadable'
def sha(p): d = open(p, 'rb').read(); return hashlib.sha1(b'blob %d\0' % len(d) + d).hexdigest()
def work(top, url):
    if not os.path.isdir(top): return 'it is already gone'
    t = starts()
    if t and (NAME.lower() in t.lower() or t == 'unreadable'): return f'STOPPED, nothing deleted: the {TASK} task runs from this folder at sign-in: {t}'
    have = there(url); files = [os.path.join(a, f) for a, _, F in os.walk(top) for f in F]; rel = lambda p: os.path.relpath(p, top).replace(os.sep, '/')
    bad = [rel(p) for p in files if have.get(rel(p)) != sha(p)]
    if bad or not files: return f'STOPPED, nothing deleted: {len(bad)} of {len(files)} files are not the same in the liferaft: ' + ', '.join(bad[:20])
    size = sum(os.path.getsize(p) for p in files); left = []
    for p in files:
        try: os.remove(p)
        except OSError as e: left.append(f'{rel(p)} ({e.strerror})')
    for a, _, _ in os.walk(top, topdown=False):
        try: os.rmdir(a)
        except OSError: pass
    return f'all {len(files)} files are in the liferaft; deleted {len(files) - len(left)}, {size / 1e6:.0f} MB' + (f'; could not delete: {", ".join(left)}' if left else '') + (f'. The {TASK} task runs: {t}' if t else f'. There is no {TASK} task')
def run(D, top=None, url='https://github.com/ZLEUNGNC/liferaft'):
    fin = os.path.dirname(os.path.abspath(D))
    try: m = work(top or os.path.join(os.path.expanduser('~'), 'Videos', NAME), url)
    except Exception as e: m = 'STOPPED, nothing deleted: ' + str(e)[-250:]
    z = os.path.join(fin, '_lifeboat.zip')
    if m.startswith('all ') and os.path.exists(z): os.remove(z); m += '; the zip made for the copy is gone too'
    open(os.path.join(fin, '_lifeboat.txt'), 'w', encoding='utf-8').write(time.strftime('%Y-%m-%d %H:%M  ') + m + '\n'); return m
if __name__ == '__main__': print('lifeboat:', run(sys.argv[1]), flush=True)
