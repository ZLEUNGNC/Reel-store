"""LIFERAFT in gpu/queue.txt, once (31 Dec): from now on this folder gets its code from the private ZLEUNGNC/liferaft instead of Reel-store. Changes the address only when
the liferaft can be read with the saved sign-in and has everything this folder has; puts it back when the first fetch from there fails. Both windows can stay open"""
import os, subprocess, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); NEW = os.environ.get('LIFERAFT') or 'https://github.com/ZLEUNGNC/liferaft'; B = 'reel-source'
def g(*a):
    r = subprocess.run(['git', '-C', R, '-c', 'credential.interactive=false', *a], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=300, env={**os.environ, 'GIT_TERMINAL_PROMPT': '0', 'GCM_INTERACTIVE': 'never'}); return r.returncode, (r.stdout + r.stderr).strip()
def run():
    old = g('remote', 'get-url', 'origin')[1]
    if old == NEW: return 'already there: ' + NEW
    c, o = g('fetch', '-q', NEW, f'+refs/heads/{B}:refs/liferaft/{B}')
    if c: return 'NOT changed, the liferaft can not be read: ' + o[-250:]
    if g('merge-base', '--is-ancestor', 'HEAD', f'refs/liferaft/{B}')[0]: return "NOT changed: the liferaft doesn't have this folder's version " + g('rev-parse', '--short', 'HEAD')[1]
    for n in range(5):   # the window's own fetching may hold the settings file for a moment
        c, o = g('remote', 'set-url', 'origin', NEW)
        if not c: break
        time.sleep(2)
    else: return 'NOT changed: ' + o[-200:]
    for n in range(4):
        c, o = g('fetch', '-q', 'origin', B)
        if not c: return f'changed from {old} to {NEW}, now at ' + g('rev-parse', '--short', 'HEAD')[1]
        time.sleep(5)
    g('remote', 'set-url', 'origin', old); return 'put back to ' + old + ', the first fetch failed: ' + o[-200:]
if __name__ == '__main__':
    try: print('liferaft:', run(), flush=True)
    except Exception as e: print('liferaft: failed:', str(e)[-250:], flush=True)
