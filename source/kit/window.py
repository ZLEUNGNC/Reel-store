"""The variations window (ZL 31 Dec 00:34: "two powershell windows 1 for prime 1 for variations"). gpu/variations.ps1 starts it and starts it again after exit code 3.
Works through reels/vary_todo.txt with kit/vary.py's backlog() and shows what it does, also in finished/_variations_log.txt.
Primes go first: it waits while their window has a job. One run at a time: with another one going (a second window, or one started in the background) it shows that one's progress and takes over when it ends.
With the primes window closed it carries on with the reels that are finished, and fetches new code from GitHub itself.
  python3 kit/window.py DIR      DIR is finished/gpu"""
import json, os, shutil, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import fast, vary, ship
R = vary.R; os.chdir(R); os.makedirs('build/tmp', exist_ok=True); D = os.path.abspath(sys.argv[1]); LOG = os.path.join(os.path.dirname(D), '_variations_log.txt'); ONCE = '--once' in sys.argv
CODE = [os.path.join(R, 'kit', f) for f in ('window.py', 'vary.py', 'ship.py', 'release.py')] + [os.path.join(R, 'gpu', 'variants.txt')]; stamp = lambda fs: [os.path.getmtime(f) if os.path.exists(f) else 0 for f in fs]; ver = stamp(CODE)
def title(t):
    if os.name == 'nt': import ctypes; ctypes.windll.kernel32.SetConsoleTitleW('VARIATIONS' + (': ' + t if t else ''))
def show(l):
    print(l, flush=True)
    if ' reels left' in l: title(l.split(' done, ')[-1].split(',')[0])
def say(m): show(time.strftime('%H:%M:%S ') + m)
def lock():   # is another run going? One that was closed leaves its file behind, untouched
    try:
        if time.time() - os.path.getmtime(vary.LOCKF) < 90: return True
        os.remove(vary.LOCKF)
    except OSError: pass
    return os.path.exists(vary.LOCKF)
def follow():   # show the other run until it ends
    say('Another run of the variations is going (or was closed less than 90 seconds ago). Showing its progress, then taking over.'); at = max(0, os.path.getsize(LOG) - 400) if os.path.exists(LOG) else 0; first = at > 0
    while lock():
        if os.path.exists(LOG):
            with open(LOG, 'rb') as f: f.seek(at); b = f.read()
            b = b[:b.rfind(b'\n') + 1]; at += len(b); ls = b.decode('utf-8', 'replace').splitlines()
            for l in ls[1 if first else 0:]: show('  ' + l)
            first = first and not ls
        time.sleep(3)
def work():
    env = {**os.environ, 'PYTHONIOENCODING': 'utf-8', 'GPU': '1'}
    p = subprocess.Popen([vary.PY, 'kit/vary.py', '--backlog', D], stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding='utf-8', errors='replace', env=env, **({'creationflags': subprocess.BELOW_NORMAL_PRIORITY_CLASS} if os.name == 'nt' else {}))
    with open(LOG, 'a', encoding='utf-8') as f:
        for l in p.stdout: show(l.rstrip()); f.write(l); f.flush()
    return p.wait()
def pull():   # only when the primes window isn't there to do it
    if vary.primes(): return
    subprocess.run(['git', 'checkout', '-q', '--', 'build'], capture_output=True); subprocess.run(['git', 'pull', '-q', '--ff-only'], capture_output=True); subprocess.run(['node', 'core/render.mjs', 'meta'], capture_output=True)
def want():   # what there is to do. The same list again after a run means those can't be made, so they wait until something changes
    return json.dumps([vary.left(D), shutil.disk_usage(D).free > 16e9, stamp(CODE + [os.path.join(R, 'reels', f) for f in ('vary_todo.txt', 'vary_hooks.txt')])])
def main():
    title(''); open(vary.WINDOW, 'w').write('used'); tried = None; sent = 0; quiet = False; fetched = 0
    say('VARIATIONS window. Leave it open. Primes always go first.' + ('' if vary.primes() else ' The primes window is not open, so no new primes will be made.'))
    while True:
        if stamp(CODE) != ver: say('new version of the code, starting again'); return 3
        if time.time() - fetched > 60: fetched = time.time(); pull()
        if lock(): follow(); continue
        w = want(); todo, room = json.loads(w)[:2]; up = ship.waiting(D) and time.time() - sent > 900
        if (todo and w != tried) or up:
            quiet = False; say(f'{len(todo)} reels left' + (f', {len(ship.waiting(D))} videos to upload' if up else '')); sent = time.time(); rc = work(); tried = want()
            if rc: say(f'the run ended with an error ({rc}), see above. Tell Claude.')
        elif not quiet: quiet = True; title('nothing to do'); say(('Nothing to do right now. Waiting for the next finished prime.' if room else 'Waiting for space: less than 16 GB is free on this disk.') + (f' {len(todo)} reels have a variation that could not be made: ' + ', '.join(i for i, _ in todo[:12]) if todo and room else ''))
        if ONCE and quiet: return 0
        time.sleep(1 if ONCE else 10)
if __name__ == '__main__':
    try: sys.exit(main())
    except KeyboardInterrupt: print('Stopped.')
