"""Records missing voice lines with Fish Audio. Run by GitHub (.github/workflows/record-voices.yml), so no laptop is needed.
The key comes from the repository's secret FISH_API_KEY. It is never printed or saved.
Which lines: every file named in voices/todo*.txt that is in voices/lines.json and not yet in voices/fish/."""
import glob, json, os, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, 'fish'); os.makedirs(OUT, exist_ok=True); KEY = os.environ.get('FISH_API_KEY', '').strip(); CAP = int(os.environ.get('CAP') or 1000)
if not KEY: sys.exit('There is no FISH_API_KEY secret in this repository yet. Add it under Settings > Secrets and variables > Actions.')
def describe():
    "voices/describe.txt: one voice id per line (what is it?) or '?words' (search Fish's public library). Answers go in voices/fish/_models.json: public titles and tags only"
    p, out = os.path.join(H, 'describe.txt'), os.path.join(OUT, '_models.json')
    if not os.path.exists(p): return
    have = json.load(open(out, encoding='utf-8')) if os.path.exists(out) else {}
    keep = lambda m: {k: m.get(k) for k in ('_id', 'title', 'description', 'languages', 'tags', 'like_count', 'task_count', 'visibility')}
    for q in [x.strip() for x in open(p, encoding='utf-8') if x.strip()]:
        if q in have: continue
        url = 'https://api.fish.audio/model?' + urllib.parse.urlencode({'page_size': 12, 'page_number': 1, 'title': q[1:], 'sort_by': 'score'}) if q.startswith('?') else 'https://api.fish.audio/model/' + q
        try:
            j = json.loads(urllib.request.urlopen(urllib.request.Request(url, headers={'Authorization': 'Bearer ' + KEY}), timeout=60).read())
            have[q] = [keep(m) for m in j.get('items', [])] if q.startswith('?') else keep(j)
        except Exception as e: have[q] = {'error': str(e)[:200]}
        print('described', q, flush=True)
    json.dump(have, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
import urllib.parse
describe()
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
