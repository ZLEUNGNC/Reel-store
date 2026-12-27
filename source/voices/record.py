"""Records missing voice lines with Fish Audio. Run by GitHub (.github/workflows/record-voices.yml), so no laptop is needed.
The key comes from the repository's secret FISH_API_KEY. It is never printed or saved.
Which lines: every file named in voices/todo*.txt that is in voices/lines.json and not yet in voices/fish/."""
import glob, json, os, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, 'fish'); os.makedirs(OUT, exist_ok=True); KEY = os.environ.get('FISH_API_KEY', '').strip(); CAP = int(os.environ.get('CAP') or 1000)
if not KEY: sys.exit('There is no FISH_API_KEY secret in this repository yet. Add it under Settings > Secrets and variables > Actions.')
want = {x for f in glob.glob(os.path.join(H, 'todo*.txt')) for x in open(f, encoding='utf-8').read().split()}
L = [l for l in json.load(open(os.path.join(H, 'lines.json'), encoding='utf-8')) if l['file'] in want and not os.path.exists(os.path.join(OUT, l['file'] + '.mp3'))][:CAP]; stop = []; bad = []
def make(l):
    body = json.dumps({'text': l['text'], 'reference_id': l['voice'], 'format': 'mp3', 'mp3_bitrate': 128, 'latency': 'normal'}).encode()
    for n in range(7):
        if stop: return
        try:
            a = urllib.request.urlopen(urllib.request.Request('https://api.fish.audio/v1/tts', data=body, headers={'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json', 'model': os.environ.get('FISH_MODEL', 's3-pro-free')}), timeout=180).read()
            if len(a) < 800: raise ValueError('empty clip')
            open(os.path.join(OUT, l['file'] + '.mp3'), 'wb').write(a); print('made', l['file'], flush=True); return
        except urllib.error.HTTPError as e:
            if e.code in (401, 402, 403): stop.append({401: 'Fish rejected the key', 402: 'the Fish account is out of credit', 403: 'Fish refused access'}[e.code]); return
            err = f'HTTP {e.code}'
            if e.code in (400, 422): break
        except Exception as e: err = type(e).__name__
        time.sleep(3 * (n + 1))
    bad.append((l['file'], err))
print(len(L), 'lines to record'); 
with ThreadPoolExecutor(4) as ex: list(ex.map(make, L))
if bad: print('failed:', bad)
if stop: sys.exit(stop[0])
sys.exit(1 if bad else 0)
