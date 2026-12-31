"""ACCESS in gpu/queue.txt: can this computer's saved GitHub sign-in read the private ZLEUNGNC/liferaft and push to it? A dry run: nothing is sent, nothing is kept.
Also says whether its reel-source has the commit this folder is at"""
import os, shutil, stat, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'kit')); import ship
URL = 'https://github.com/ZLEUNGNC/liferaft'; T = os.path.join(R, 'build', 'tmp', 'access')
def g(*a):
    r = subprocess.run(['git', '-c', 'credential.interactive=false', *a], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=120, env={**os.environ, 'GIT_TERMINAL_PROMPT': '0', 'GCM_INTERACTIVE': 'never'}); return r.returncode, (r.stdout + r.stderr).strip()
def run():
    ship.wipe(T); c, o = g('ls-remote', URL, 'refs/heads/reel-source')
    if c or not o: return [f'liferaft: can NOT be read: {o[-250:] or "it has no reel-source branch"}']
    tip = o.split('\t')[0]; out = [f'liferaft: can be read, reel-source is at {tip[:10]}']
    c, o = g('clone', '-q', '--bare', '--depth', '1', '--filter=blob:none', '-b', 'reel-source', URL, T)
    if c: return out + [f'liferaft: can NOT be cloned: {o[-250:]}']
    c, o = g('-C', T, 'push', '--dry-run', 'origin', 'HEAD:refs/heads/access-test'); out.append('liferaft: may push (dry run)' if not c else f'liferaft: may NOT push: {o[-250:]}')
    c, o = g('-C', R, 'rev-parse', 'HEAD'); out.append(f'this folder is at {o[:10]}, ' + ('the same' if o == tip else 'another version than liferaft')); ship.wipe(T); return out
if __name__ == '__main__':
    try:
        for x in run(): print('access:', x, flush=True)
    except Exception as e: print('access: failed:', str(e)[-250:], flush=True)
