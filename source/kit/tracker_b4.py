"""python3 kit/tracker_b4.py : the rest of batch b4 (lessons, normal reels, mog battles, two-part problems) into tracker.csv, and every
b4 reel (the quant ones too) into captions.txt, on the quant-reels branch ($QR, or /home/claude/qr). Run kit/tracker.py b4 first for the quant rows.
Captions: kit/short/b4/captions_more.txt (ID|caption|tags) and captions_mit.txt (816-820, tags written out)."""
import csv, json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); QR = os.environ.get('QR', '/home/claude/qr')
S = {s['id']: s for s in json.load(open('reels/scripts.json'))}
said = lambda t: re.sub(r'\{[^|}]*\|([^}]*)\}', r'\1', t).replace('*', '')   # as written on screen: 15,000, not fifteen thousand
TAG = {'JPMORGAN CHASE': 'jpmorgan', 'D. E. SHAW': 'deshaw', 'HUDSON RIVER TRADING': 'hrt', 'HRT': 'hrt'}
tag = lambda f: TAG.get(f.upper(), re.sub(r'[^a-z0-9]', '', f.lower()))
CAP = {}
for l in open('kit/short/b4/captions_more.txt', encoding='utf-8'):
    if l.startswith('#') or l.count('|') != 2: continue
    i, c, t = l.rstrip('\n').split('|'); CAP[i] = (c, t.split())
for l in open('kit/short/b4/captions_mit.txt', encoding='utf-8'):
    if '|' in l: i, c = l.rstrip('\n').split('|', 1); CAP[i] = (c, None)
FEAT = dict(NB01='1v1', NB02='OA prep', NB03='CV rater', NB04='Climb', NB05='OA prep', NB06='Climb', NB07='OA prep', NB08='Climb', NB09='OA prep', NB10='CV rater',
            NB11='Climb', NB12='1v1', NB13='Climb', NB14='CV rater', NB15='1v1', NB16='OA prep', NB17='1v1', NB18='Climb', NB19='CV rater')
FEAT.update({'805': 'Climb', '806': 'CV rater', '807': 'OA prep', '808': '1v1', '809': 'Climb', '810': 'OA prep', '816': 'OA leaderboards', '817': 'OA prep', '818': '1v1', '819': 'Mental maths', '820': 'OA prep'})
NBF = {**dict.fromkeys(['NB01', 'NB02', 'NB03'], 'Larping'), **dict.fromkeys(['NB04', 'NB05'], 'Why X skips Y'), **dict.fromkeys(['NB06', 'NB07', 'NB08'], 'Firm merch in the wild'),
       **dict.fromkeys(['NB09', 'NB10', 'NB11'], 'Firms as your X'), **dict.fromkeys(['NB12', 'NB13', 'NB14'], 'Day 1 at the firm'), 'NB15': 'Proud parents', 'NB16': 'Night before the test',
       'NB17': 'SimplyTK feature sketch', 'NB18': 'Play-along OA game', 'NB19': 'Proud parents'}
def row(i):
    s = S[i]; L = [said(l['text']) for l in s['lines']]; c, t = CAP[i]; firm = s['firm']; fmt = cta = feat = ''
    if i[:2] in ('LT', 'LR', 'LB'):
        fmt = 'Lesson series: ' + {'LT': 'quant trader', 'LR': 'quant researcher', 'LB': 'investment banker'}[i[:2]]; feat = 'Interview questions'
    elif i.startswith('NB'): fmt = NBF[i]; feat = FEAT[i]
    elif i.startswith('OL'):
        fmt = 'Two-part problem: part ' + ('1' if i.endswith('A') else '2'); firm = s['firm']
        cta = 'Follow for part 2' if i.endswith('A') else ('B: ' if 'Over' in L[-1] else 'A: ') + L[-1].replace("And that's about it. ", '')
    else: fmt = 'Mog battle' + (': MIT vs Imperial, 15 fps, 540x960' if int(i) >= 816 else ''); feat = FEAT[i]
    if not cta: cta = next((m.group(0) for l in reversed(L) for m in [re.search(r'Comment \w+ (below )?for [^.]*', l)] if m), '')
    if t is None: cap = c
    else:
        ft = '' if firm.lower() in ('firms', '1v1') or ' vs ' in firm or i.startswith('OL') else tag(firm)
        cap = f"{c} #simplytk.com " + ' '.join('#' + z for z in ([ft] if ft else []) + t)
    f = f'build/timing/{i}.json'; d = max(u['e'] for u in json.load(open(f))['u']) + 1.1 if os.path.exists(f) else None
    return dict(id=i, file=f"{i}-{s['slug']}.mp4", format=fmt, variant='', cta=cta, simplytk_feature=feat, firm=firm, length=f'{round(d)}s' if d else '', caption=cap)
ids = [i for i in CAP]
p = QR + '/tracker.csv'; T = list(csv.DictReader(open(p, encoding='utf-8-sig'))); by = {r['id']: r for r in T}; n = 0
for i in ids:
    r = by.get(i) or dict.fromkeys(T[0], ''); r.update(row(i)); r['status'] = r['status'] or 'waiting to be drawn'
    if i not in by: T.append(r); by[i] = r; n += 1
w = csv.DictWriter(open(p, 'w', newline='', encoding='utf-8-sig'), fieldnames=list(T[0])); w.writeheader(); w.writerows(T)
# captions.txt: one block per b4 reel, replacing any older block for the same file
b4 = [x['id'] for x in json.load(open('kit/short/b4/info.json'))] + ids
cp = QR + '/captions.txt'; old = open(cp, encoding='utf-8').read().split('\n\n') if os.path.exists(cp) else []
blocks = {b.strip().split('\n')[0].split('  ')[0]: b.strip() for b in old if b.strip()}
for i in b4:
    r = by[i]; head = r['file'] + (f"  (ending {r['variant']})" if r['variant'] else ''); blocks[r['file']] = head + '\n' + r['caption']
open(cp, 'w', encoding='utf-8').write('\n\n'.join(blocks.values()) + '\n')
print(len(T), 'rows,', n, 'new;', len(b4), 'b4 captions in captions.txt')
