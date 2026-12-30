"""How many lines can go to Fish at once? (ZL 30 Dec 23:10). Run by .github/workflows/probe-fish.yml when voices/probe.txt changes: a list of numbers,
one test each. Sends that many lines at the same moment, one try each, and prints how many Fish took, how many it refused (429) and how
long they took. Nothing is saved. Short real lines are used, so a whole test costs about as much as one reel."""
import json, os, statistics as st, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__)); KEY = os.environ.get('FISH_API_KEY', '').strip()
if not KEY: sys.exit('no key')
L = [l for l in json.load(open(os.path.join(H, 'lines.json'), encoding='utf-8')) if 35 <= len(l['text']) <= 60]
def one(l):
    t = time.time(); body = json.dumps({'text': l['text'], 'reference_id': l['voice'], 'format': 'mp3', 'mp3_bitrate': 128, 'latency': 'normal'}).encode()
    try:
        r = urllib.request.urlopen(urllib.request.Request('https://api.fish.audio/v1/tts', data=body, headers={'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json', 'model': os.environ.get('FISH_MODEL', 's3-pro-free')}), timeout=180)
        a = r.read(); return 'ok' if len(a) > 800 else 'empty', time.time() - t, {k: v for k, v in r.headers.items() if 'limit' in k.lower() or 'concurr' in k.lower()}
    except urllib.error.HTTPError as e: return f'HTTP {e.code}', time.time() - t, {'said': e.read()[:160].decode(errors='replace'), **{k: v for k, v in e.headers.items() if 'limit' in k.lower() or 'retry' in k.lower()}}
    except Exception as e: return type(e).__name__, time.time() - t, {}
at = 0
for n in [int(x) for x in open(os.path.join(H, 'probe.txt')).read().split()]:
    t = time.time()
    with ThreadPoolExecutor(n) as ex: r = list(ex.map(one, L[at:at + n]))
    at += n; dt = time.time() - t; c = {}; ok = [x[1] for x in r if x[0] == 'ok']
    for x in r: c[x[0]] = c.get(x[0], 0) + 1
    print(f'{n} at once: {c}, all back in {dt:.0f}s = {len(ok) / dt * 60:.0f} a minute; one line took {st.median(ok) if ok else 0:.1f}s (slowest {max(ok) if ok else 0:.1f}s)', next((x[2] for x in r if x[0] != 'ok'), r[0][2]), flush=True)
    if any(x[0] in ('HTTP 401', 'HTTP 402', 'HTTP 403') for x in r): break
    if c.get('HTTP 429', 0) > n / 2: print('mostly refused, so nothing bigger is tried'); break
    time.sleep(8)
