"""reels/vary_hooks.txt -> one extra script per reel (id + H: the same reel with a new hook and CTA) in reels/scripts.json, right after the
original, and its new lines in voices/lines.json + voices/todo_vary.txt (GitHub records those when they are pushed). Nothing else changes."""
import copy, hashlib, json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'voices')); from build_lines import FISH, ALIAS, say
P = lambda p: os.path.join(R, p)
S = json.load(open(P('reels/scripts.json'), encoding='utf-8')); L = json.load(open(P('voices/lines.json'), encoding='utf-8')); have = {l['file'] for l in L}
want = {}; cur = None
for l in open(P('reels/vary_hooks.txt'), encoding='utf-8'):
    l = l.strip()
    if not l or l.startswith('#'): continue
    if ': ' in l: k, v = l.split(': ', 1); want[cur][k] = v
    else: cur = l; want[cur] = {}
todo = []
for i, w in want.items():
    a = next(s for s in S if s['id'] == i); b = copy.deepcopy(a); b['id'] = i + 'H'; b['slug'] = a['slug'] + '-new-hook'; b['chips'] = [x.strip() for x in w.get('chips', '').split('|') if x.strip()]
    if not b['chips']: del b['chips']
    if 'over' in w: b['over'] = w['over']
    n = len(b['lines']); c = next((k for k, l in enumerate(b['lines']) if i.startswith('QQ') and l['text'].startswith("And that's about it")), n - 2 if i[:2] in ('LT', 'LR', 'LB') else n - 1)
    for k, key in ((0, 'hook'), (c, 'cta'), (n - 1, 'tease' if i.startswith('QQ') else 'last')):
        if key in w and (key == 'hook' or key == 'cta' or k > c):
            l = b['lines'][k]; v = b['voices'][l['who']]; v = ALIAS.get(v, v); t = say(w[key]); f = f'{v}_{hashlib.sha1((FISH[v] + t).encode()).hexdigest()[:12]}'; l['text'] = w[key]; l['files'] = [f]
            if f not in have: have.add(f); L.append({'file': f, 'voice': FISH[v], 'text': t})
    S = [s for s in S if s['id'] != b['id']]; S.insert(next(n for n, s in enumerate(S) if s['id'] == i) + 1, b)
    todo += [f for l in b['lines'] for f in l['files'] if not os.path.exists(P(f'voices/fish/{f}.mp3'))]
for p, d in (('reels/scripts.json', S), ('voices/lines.json', L)): json.dump(d, open(P(p), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
if todo: open(P('voices/todo_vary.txt'), 'w').write('\n'.join(dict.fromkeys(todo)) + '\n')
print(len(want), 'reels with new words,', len(todo), 'clips still to record')
