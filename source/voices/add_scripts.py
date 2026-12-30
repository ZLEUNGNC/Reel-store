"""python3 voices/add_scripts.py script_E script_F ... -> adds (or updates) only the reels in those reels/script_*.txt files
in reels/scripts.json and voices/lines.json, and lists their missing clips in voices/todo_scripts.txt.
Every other reel is left exactly as it is (build_lines.py rebuilds everything, so don't use that)."""
import hashlib, json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'voices'))
from build_lines import FISH, ALIAS, CROWD, say
def load(p): return json.load(open(os.path.join(R, p), encoding='utf-8'))
def save(p, d): json.dump(d, open(os.path.join(R, p), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
S = load('reels/scripts.json'); L = load('voices/lines.json'); have = {l['file'] for l in L}; new = []
for stem in sys.argv[1:]:
    for l in open(os.path.join(R, 'reels', stem if stem.endswith('.txt') else stem + '.txt'), encoding='utf-8'):
        l = l.rstrip('\n')
        if l.startswith('# '):
            i, slug, firm, title = [x.strip() for x in l[2:].split('|')]
            new.append({'id': i, 'slug': slug, 'firm': firm, 'title': title, 'voices': {}, 'lines': []})
        elif l.startswith('voices '): new[-1]['voices'] = dict(x.split('=') for x in l[7:].split())
        elif ': ' in l and new:
            w, t = l.split(': ', 1); v = new[-1]['voices'][w]; text = say(t); ln = {'who': w, 'text': t, 'files': []}
            for sub in (CROWD if v == 'crowd' else [ALIAS.get(v, v)]):
                n = f"{sub}_{hashlib.sha1((FISH[sub] + text).encode()).hexdigest()[:12]}"; ln['files'].append(n)
                if n not in have: have.add(n); L.append({'file': n, 'voice': FISH[sub], 'text': text})
            new[-1]['lines'].append(ln)
ids = [r['id'] for r in new]; dup = {i for i in ids if ids.count(i) > 1}
if dup: sys.exit(f'same id twice: {sorted(dup)}')
S = [s for s in S if s['id'] not in set(ids)] + new; save('reels/scripts.json', S); save('voices/lines.json', L)
miss = [f for r in new for l in r['lines'] for f in l['files'] if not os.path.exists(os.path.join(R, 'voices', 'fish', f + '.mp3'))]
print(len(new), 'reels,', len(dict.fromkeys(miss)), 'clips still to record')
if miss: open(os.path.join(R, 'voices', 'todo_scripts.txt'), 'w').write('\n'.join(dict.fromkeys(miss)) + '\n')
