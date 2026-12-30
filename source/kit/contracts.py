"""python3 kit/contracts.py : rules every reel of a kind must keep, checked by code before recording (ZL's standing rules).
Lessons, mog battles, normal reels and teased quant reels. Prints each break; exits 1 if any."""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
S = {s['id']: s for s in json.load(open('reels/scripts.json', encoding='utf-8'))}
FIRMS = {'JANE STREET', 'OPTIVER', 'CITADEL', 'MILLENNIUM', 'HRT', 'HUDSON RIVER TRADING', 'D. E. SHAW', 'DE SHAW', 'TWO SIGMA', 'JPMORGAN', 'JPMORGAN CHASE', 'J.P. MORGAN', 'MORGAN STANLEY', 'GOLDMAN SACHS', 'BLACKROCK'}
WIT = re.compile(r"^So this (guy|girl|whale|goose) just, like, .+, and we felt the mog, like, all the way across [^,]+, to the point where (I|we) just\.\.\. (I|we) just \*left\*\.$")
NUM = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen']
plain = lambda t: re.sub(r'\{([^|}]*)\|[^}]*\}', r'\1', t).replace('*', '')
bad = []
def no(i, m): bad.append(f'{i}: {m}')
for i, s in S.items():
    L = [l['text'] for l in s['lines']]; P = [plain(t) for t in L]
    if any('like this' in p.lower() for p in P) and not any('use simplytk.com for puzzles like this' in p for p in P[-3:]) and not i.startswith('OL') and not any('problems like this' in p for p in P[-2:]):
        if re.fullmatch(r'(L[TRB]|NB|OL)\d\d[AB]?|8(0[5-9]|1\d|20)', i): no(i, '"like this" outside the ending')
    m = re.fullmatch(r'L([TRB])(\d\d)', i)
    if m:
        k = int(m[2]); job = {'T': 'a quant *trader*', 'R': 'a quant *researcher*', 'B': 'an investment *banker*'}[m[1]]
        want = f'{{Part {NUM[k-1]} of sixteen|Part {k} of 16}} of becoming {job}.'
        if L[0] != want: no(i, f'opener should be: {want}')
        if s['firm'].upper() not in FIRMS: no(i, f'firm {s["firm"]} not in the list')
        if not s['title'].endswith('?'): no(i, 'on-screen question should end with ?')
        if not re.fullmatch(r'Next up: .+[.?] Follow for part \*' + NUM[k] + r'\*\.', L[-1]): no(i, f'last line should be "Next up: ... Follow for part *{NUM[k]}*."')
        if 'Comment *SimplyTK*' not in L[-2]: no(i, 'second last line should ask for the comment')
        if any(f.upper() in plain(' '.join(L[:1])).upper() for f in FIRMS): no(i, 'the voice must not say the firm in the opener')
    if re.fullmatch(r'8(0[5-9]|1\d|20)', i) and 'mog' in s['slug']:
        a, b = [u.strip() for u in s['firm'].split(' vs ')]
        ox = {'Oxford', 'Cambridge'}
        if (a in ox or b in ox) and not ({a, b} - ox) <= {'Imperial', 'LSE', 'Warwick'}: no(i, 'Oxford/Cambridge may only face Imperial, LSE or Warwick')
        if {a, b} in ({'Warwick', "King's"}, {'LSE', "King's"}): no(i, 'no Warwick or LSE vs King\'s')
        if not any(WIT.match(t) for t in L): no(i, 'witness line is not the template')
        if '*Ooooohhhh!*' not in L: no(i, 'no crowd Ooooohhhh!')
        if 'High tier normie. *Chadlite*. That\'s... that\'s a *Chad*!' not in ' '.join(L): no(i, 'no tier call')
        if not L[-1].endswith('Comment *SimplyTK* below for the link.') and not L[-2].endswith('Comment *SimplyTK* below for the link.'): no(i, 'end card should finish "Comment *SimplyTK* below for the link."')
    if re.fullmatch(r'NB\d\d', i):
        if not re.search(r'Comment \*?(SimplyTK|Climb)\*?', ' '.join(L[-2:])): no(i, 'no comment ask at the end')
        if 'Climb' in s['firm'] or 'climb' in s['slug']:
            if 'Comment *Climb* for an invite.' not in L[-1]: no(i, 'Climb reels end "Comment *Climb* for an invite."')
for i, s in S.items():
    L = [l['text'] for l in s['lines']]; P = [plain(t) for t in L]
    if re.fullmatch(r'OL\d\d[AB]', i):
        if i.endswith('A'):
            if 'Can ' not in ' '.join(P[:2]): no(i, 'part one must open with the hook, then "Can you...?" in the first two lines')
            if L[-1] != "Part two has the full solution. Follow so you don't miss it." and not re.fullmatch(r"Part two .+\. Follow so you don't miss it\.", L[-1]): no(i, "part one must end: Part two ... Follow so you don't miss it.")
        else:
            if not L[0].startswith('Part two.'): no(i, 'part two must open "Part two."')
            if not L[-1].endswith('Comment *SimplyTK* for the link.'): no(i, 'part two must end with the SimplyTK comment line')
TZ = {}
for b in sorted(os.listdir('kit/short')):
    f = f'kit/short/{b}/info.json'
    if re.fullmatch(r'b\d+', b) and os.path.exists(f):
        I = sorted(json.load(open(f)), key=lambda x: int(re.sub(r'\D', '', x['id'])));
        for n, x in enumerate(I):
            if x.get('tease') and n + 1 < len(I) and I[n + 1]['style'] == x['style']: no(x['id'], 'teases a reel in the same style')
print('\n'.join(bad) or 'all contracts kept'); sys.exit(bool(bad))
