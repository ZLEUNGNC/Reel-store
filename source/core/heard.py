"""python core/heard.py : lists Fish clips whose spoken words don't match the script (uses what core/voice.py align heard)"""
import json, os, re, difflib
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
NUM = {w: str(i) for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())}; NUM.update({w: str(20 + 10 * i) for i, w in enumerate('twenty thirty forty fifty sixty seventy eighty ninety'.split())}); NUM.update(hundred='100', thousand='1000', million='1000000', half='1/2', quarter='1/4', point='.', per='', cent='%', percent='%', pounds='£', pound='£', quid='£')
def norm(t):
    t = t.lower().replace('’', "'").replace('-', ' ').replace(',', '').replace('simply t k', 'simplytk').replace('simply tk', 'simplytk').replace('hire view', 'hirevue').replace('hirevue', 'hirevue').replace('c v', 'cv').replace('o a', 'oa').replace('mum', 'mom').replace('maths', 'math')
    t = re.sub(r'[\d.,/%£$]+', ' ', t); return ''.join(re.findall(r'[a-z]+', ' '.join(w for w in re.findall(r"[a-z']+", t) if w not in NUM and w not in ('and', 'a', 'am', 'pm', 'o'))))   # numbers are left out: they are heard as digits
L = json.load(open('voices/lines.json')); bad = []; n = 0
for l in L:
    f = f"build/align/fish_{l['file']}.json"
    if not os.path.exists(f): continue
    d = json.load(open(f)); n += 1
    if 'heard' not in d: continue
    a, b = norm(l['text']), norm(d['heard']); r = difflib.SequenceMatcher(None, a, b, autojunk=False).ratio() if a or b else 1; w = len(l['text'].split()); wps = w / max(.3, d['dur'])
    if r < .86 or (wps < 1.3 and w > 3) or (wps > 5.6 and w > 4): bad.append((round(r, 2), round(wps, 1), l['file'], l['text'], d['heard'], d['dur']))
bad.sort(); print(n, 'checked,', len(bad), 'to look at')
for q in bad: print(*q[:3], '|', q[3], '|', q[4], '|', q[5])
