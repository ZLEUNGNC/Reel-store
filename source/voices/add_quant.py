"""reels/quant_*.txt -> adds (or updates) just those reels in reels/scripts.json and voices/lines.json. Every other reel is left exactly as it is."""
import glob, hashlib, json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'voices')); from build_lines import FISH, ALIAS, CROWD, say
def load(p): return json.load(open(os.path.join(R, p), encoding='utf-8'))
def save(p, d): json.dump(d, open(os.path.join(R, p), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
S = load('reels/scripts.json'); L = load('voices/lines.json'); have = {l['file'] for l in L}; new = []; cur = None
for f in sorted(glob.glob(os.path.join(R, 'reels', 'quant_*.txt'))):
    for l in open(f, encoding='utf-8'):
        l = l.rstrip('\n')
        if l.startswith('# '): i, slug, firm, title = [x.strip() for x in l[2:].split('|')]; cur = {'id': i, 'slug': slug, 'firm': firm, 'title': title, 'voices': {}, 'lines': []}; new.append(cur)
        elif l.startswith('voices '): cur['voices'] = dict(x.split('=') for x in l[7:].split())
        elif ': ' in l:
            w, t = l.split(': ', 1); v0 = ALIAS.get(cur['voices'][w], cur['voices'][w]); text = say(t); cur['lines'].append({'who': w, 'text': t, 'files': []})
            for v in (CROWD if v0 == 'crowd' else [v0]):   # shouted lines are several voices at once
                n = f"{v}_{hashlib.sha1((FISH[v] + text).encode()).hexdigest()[:12]}"; cur['lines'][-1]['files'].append(n)
                if n not in have: have.add(n); L.append({'file': n, 'voice': FISH[v], 'text': text})
ids = {r['id'] for r in new}; S = [s for s in S if s['id'] not in ids] + new; save('reels/scripts.json', S); save('voices/lines.json', L)
miss = [f for r in new for l in r['lines'] for f in l['files'] if not os.path.exists(os.path.join(R, 'voices', 'fish', f + '.mp3'))]
print(len(new), 'quant reels,', len(miss), 'clips still to record'); (open(os.path.join(R, 'voices', 'todo_quant.txt'), 'w').write('\n'.join(dict.fromkeys(miss)) + '\n') if miss else None)
