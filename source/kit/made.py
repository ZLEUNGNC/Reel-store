"""Which version of the code (commit) made each video, so that it can be made again exactly (kept for the archive, ZL 31 Dec).
Primes: finished/gpu/_made.json {"QQ501": {"drawn": commit, "finished": commit}}. finished differs when the preview was made again later.
Variations: variations/<ID>/_made.json {"QQ501-1-mirrored.mp4": commit}, copied into variations/_online.json when they are uploaded.
kit/up.py writes a prime's into the "commit" column of its week's tracker.csv: one commit, or drawn+finished when they differ"""
import json, os, subprocess, threading
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = threading.Lock()
def commit():
    "the version here now. Read as a reel or variation is started, because the factory fetches new code while others are being made"
    r = subprocess.run(['git', '-C', R, 'rev-parse', 'HEAD'], capture_output=True, text=True); return r.stdout.strip() if r.returncode == 0 else ''
def read(p):
    try: return json.load(open(p, encoding='utf-8'))
    except (FileNotFoundError, ValueError): return {}
def note(p, new):
    "adds to the json file p. Entries that are lists of facts themselves are added to, not replaced"
    with L:
        d = read(p)
        for k, v in new.items(): d[k] = {**d.get(k, {}), **v} if isinstance(v, dict) else v
        with open(p + '.new', 'w', encoding='utf-8') as f: json.dump(d, f, indent=0, sort_keys=True)
        os.replace(p + '.new', p)
def of(D, ids):
    "{id: text for the tracker}"
    d = read(os.path.join(D, '_made.json')); out = {}
    for i in ids:
        e = d.get(i, {}); c = [x for x in dict.fromkeys((e.get('drawn'), e.get('finished'))) if x]
        if c: out[i] = '+'.join(c)
    return out
