"""python3 reels/tools/draftmeta.py QQ49,QQ50 : pauses for reels whose scene isn't written yet, the same ones core/lesson.mjs will ask for, so word timings can be made first"""
import json, os, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); p = f'{R}/build/meta.json'; M = json.load(open(p)); S = {s['id']: s for s in json.load(open(f'{R}/reels/scripts.json'))}
for i in sys.argv[1].split(','):
    L = S[i]['lines']; q = next(k for k, l in enumerate(L, 1) if l['text'].startswith('Pause the video')) - 1; g = {k: .34 for k in range(2, len(L) + 1)}; g.update({2: .3, q: .5, q + 1: .3, q + 2: 1.0})
    if i not in M: M[i] = {'gap': {str(k): v for k, v in g.items()}, 'tail': 1.1}
json.dump(M, open(p, 'w')); print('ok')
