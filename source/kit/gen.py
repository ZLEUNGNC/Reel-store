"""python3 kit/gen.py b3 : turns the short script files in kit/short/b3/*.txt into reels/quant_b3_STYLE.txt, and writes kit/short/b3/info.json
Short form:   ## 65 A JS | Parking by the cliff | d=scot
              plain line = narrator. '? ...' = the question (the pause line is added after it). 'd: ...' = that voice.
Numbers are written as digits and turned into {words|digits}."""
import re, sys, glob, os, json
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); BN = sys.argv[1] if len(sys.argv) > 1 else 'b3'
F = {'JS': ('JANE STREET', 'Jane Street'), 'OP': ('OPTIVER', 'Optiver'), 'CI': ('CITADEL', 'Citadel'), 'CS': ('CITADEL SECURITIES', 'Citadel Securities'), 'GS': ('GOLDMAN SACHS', 'Goldman Sachs'), 'JP': ('JPMORGAN CHASE', '{J P Morgan|JPMorgan}'), 'MS': ('MORGAN STANLEY', 'Morgan Stanley'), 'GO': ('GOOGLE', 'Google'), 'AM': ('AMAZON', 'Amazon'), 'BB': ('BLOOMBERG', 'Bloomberg'), 'MK': ('MCKINSEY COMPANY', 'McKinsey'), 'BC': ('BCG', '{B C G|BCG}'), 'BA': ('BAIN COMPANY', 'Bain'), 'SI': ('SIG', '{S I G|SIG}'), 'IM': ('IMC TRADING', '{I M C|IMC}'), 'HR': ('HUDSON RIVER TRADING', 'Hudson River Trading'), 'TS': ('TWO SIGMA', 'Two Sigma'), 'JU': ('JUMP TRADING', 'Jump Trading'), 'DR': ('DRW', '{D R W|DRW}'), 'FT': ('FLOW TRADERS', 'Flow Traders'), 'DE': ('D. E. SHAW', '{D E Shaw|D. E. Shaw}'), 'GR': ('G-RESEARCH', '{G Research|G-Research}'), 'QR': ('QRT', '{Q R T|QRT}'), 'XT': ('XTX MARKETS', '{X T X|XTX}'), 'FR': ('FIVE RINGS', 'Five Rings'), 'AK': ('AKUNA CAPITAL', 'Akuna'), 'VI': ('VIRTU FINANCIAL', 'Virtu'), 'TR': ('TOWER RESEARCH CAPITAL', 'Tower Research'), 'P7': ('POINT72', '{Point seventy two|Point72}'), 'MI': ('MILLENNIUM', 'Millennium'), 'BR': ('BLACKROCK', 'BlackRock'), 'BY': ('BARCLAYS', 'Barclays'), 'UB': ('UBS', '{U B S|UBS}'), 'HS': ('HSBC', '{H S B C|HSBC}'), 'CT': ('CITI', 'Citi'), 'DB': ('DEUTSCHE BANK', 'Deutsche Bank'), 'BO': ('BANK OF AMERICA', 'Bank of America'), 'BN': ('BNP PARIBAS', '{B N P Paribas|BNP Paribas}'), 'DL': ('DELOITTE', 'Deloitte'), 'PW': ('PWC', '{P W C|PwC}'), 'EY': ('EY', '{E Y|EY}'), 'KP': ('KPMG', '{K P M G|KPMG}'), 'OW': ('OLIVER WYMAN', 'Oliver Wyman'), 'WQ': ('WORLDQUANT', '{World Quant|WorldQuant}'), 'AQ': ('AQR', '{A Q R|AQR}'), 'SP': ('SQUAREPOINT CAPITAL', 'Squarepoint'), 'MA': ('MAKO', 'Mako'), 'MV': ('MAVEN SECURITIES', 'Maven'), 'MG': ('MAN GROUP', 'Man Group'), 'WI': ('WINTON', 'Winton'), 'NO': ('NOMURA', 'Nomura'), 'MQ': ('MACQUARIE', 'Macquarie'), 'RB': ('ROLAND BERGER', 'Roland Berger'), 'KE': ('KEARNEY', 'Kearney'), 'AC': ('ACCENTURE', 'Accenture'), 'IB': ('IBM', '{I B M|IBM}'), 'SC': ('STANDARD CHARTERED', 'Standard Chartered'), 'OM': ('OLD MISSION', 'Old Mission'), 'DV': ('DA VINCI', 'Da Vinci')}
VO = {'normal': 'calm', 'blueprint': 'calm', 'clay': 'liz', 'village': 'priya', 'comic': 'calm', 'hacker': 'calm', 'paper': 'calm', 'noir': 'deep', 'vase': 'calm', 'poster': 'calm', 'call': None}
P = ['Pause the video, put your answer in the comments, and follow for more puzzles.', 'Pause the video, try it yourself, and follow for more problems.', 'Pause the video, put your answer in the comments, and follow for more problems.', 'Pause the video, try it yourself, and follow for more puzzles.']
END = {'A': "And that's about it. Now lock in, and practise the next one at simplytk.com. Comment SimplyTK for the link.", 'B': "And that's about it. Over {fifteen thousand|15,000} students use simplytk.com for puzzles like this. Comment SimplyTK for the link."}
TEASE = {1: "That's the next problem, solved. Follow to see how.", 2: "Here's the next problem. Answer first, the working's in the next video.", 3: "Next problem, already solved. Can you work out how? Follow.", 4: "Sneak peek of the next problem. Follow for the full solve.", 5: "Coming up next: this problem. Follow so you don't miss how it's done.", 6: "That's the next problem. Follow, and I'll show you how.", 7: "The how drops next. Follow so you don't miss it.", 8: "Next problem's already solved. Follow, or you'll miss how.", 9: "You'll want to see how this one's done. Follow so you don't miss it.", 10: "This is the next problem, the how drops next. Follow so you don't miss it.", 11: "Next up. Follow now, or you'll never know how."}
def tease(bn):   # kit/short/BN/tease.txt: '501 5' = reel QQ501 ends on TEASE[5], over the next reel being solved fast (kit/teaser.py)
    p = f'{R}/kit/short/{bn}/tease.txt'
    return {('QQ' + a.split()[0]): int(a.split()[1]) for a in open(p) if a.strip() and not a.startswith('#')} if os.path.exists(p) else {}
TZ = {}
ONE = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); TEN = '_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()
def w(n):
    if n < 20: return ONE[n]
    if n < 100: return TEN[n // 10] + (' ' + ONE[n % 10] if n % 10 else '')
    if n < 1000: return ONE[n // 100] + ' hundred' + (' and ' + w(n % 100) if n % 100 else '')
    for q, s in ((10 ** 9, 'billion'), (10 ** 6, 'million'), (1000, 'thousand')):
        if n >= q: r = n % q; return w(n // q) + ' ' + s + ((' and ' if r < 100 else ', ') + w(r) if r else '')
ORD = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth', 'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth'}
def o(n): a = w(n).split(' '); a[-1] = ORD.get(a[-1]) or (a[-1][:-1] + 'ieth' if a[-1].endswith('y') else a[-1] + 'th'); return ' '.join(a)
def num(t):
    keep = []; t = re.sub(r'\{[^}]*\}', lambda m: keep.append(m.group(0)) or f'\x00{chr(97 + len(keep) - 1)}\x00', t)
    def f(m):
        s = m.group(0); po = {'£': 'pound', '$': 'dollar', '€': 'euro'}.get(s[0]); q = s.lstrip('£$€').replace(',', '')
        x = re.match(r'(\d+)(st|nd|rd|th)$', q)
        if x: return '{%s|%s}' % (o(int(x.group(1))), s)
        if '.' in q: a, b = q.split('.'); z = w(int(a)) + ' point ' + ' '.join(ONE[int(c)] for c in b)
        else: z = w(int(q))
        if po: z += ' ' + po + ('' if q == '1' else 's') if not re.fullmatch(r'\d+\.\d\d', q) else ''
        if po and re.fullmatch(r'\d+\.\d\d', q): z = w(int(q[:-3])) + ' ' + po + 's ' + w(int(q[-2:]))
        return '{%s|%s}' % (z, s)
    t = re.sub(r'[£$€]?\d[\d,]*(?:\.\d+)?(?:st|nd|rd|th)?(?<!,)', f, t)
    return re.sub('\x00(.)\x00', lambda m: keep[ord(m.group(1)) - 97], t)
def conv(path):
    st = os.path.basename(path)[:-4]; out = []; cur = None; info = []
    for l in open(path, encoding='utf-8'):
        l = l.strip()
        if not l: continue
        if l.startswith('## '):
            if cur: out += close(cur)
            a, title, vs = [x.strip() for x in l[3:].split('|')]; n, v, fm = a.split(); cur = dict(n=n, v=v, st=st, title=title, vs=vs, fm=fm, L=[])
            info.append(dict(id='QQ' + n, style=st, cta=v, firm=F[fm][0], title=f'{title} #{n}', **({'tease': TZ['QQ' + n]} if 'QQ' + n in TZ else {}))); continue
        cur['L'].append(l)
    out += close(cur); open(f'{R}/reels/quant_{BN}_{st}.txt', 'w', encoding='utf-8').write('\n'.join(out) + '\n'); return info
def close(c):
    st, n = c['st'], c['n']; nar = 'm' if st == 'call' else 'n'; slug = re.sub(r'[^a-z0-9]+', '-', re.sub(r"[’']", '', c['title'].lower())).strip('-') + '-' + n; o_ = [f"# QQ{n} | {slug} | {F[c['fm']][0]} | {c['title']} #{n}", 'voices ' + (('m=priya s=sam l=frgirl ' if st == 'call' else f'n={VO[st]} ') + c['vs']).strip(), f"{nar}: {F[c['fm']][1]} asked this question in a real interview."]; q = 0
    for l in c['L']:
        m = re.match(r'([a-z]): (.*)', l)
        if l.startswith('? '): o_ += [f'{nar}: ' + num(l[2:]), f'{nar}: ' + P[int(n) % 4]]; q += 1
        elif m: o_.append(f'{m.group(1)}: ' + num(m.group(2)))
        else: o_.append(f'{nar}: ' + num(l))
    o_.append(f"{nar}: {END[c['v']]}"); last = o_[-2]
    if 'QQ' + n in TZ: o_.append(f"{nar}: {TEASE[TZ['QQ' + n]]}"); last = o_[-3]
    if q != 1: print('!!', n, 'questions:', q)
    if st != 'call' and last.startswith(nar + ':'): print('!!', n, 'no quip')
    if any('like this' in x.lower() for x in o_[:-2 if 'QQ' + n in TZ else -1]): print('!!', n, 'says like this')
    return o_
if __name__ == '__main__':
    info = []; TZ.update(tease(BN))
    for p in sorted((p for p in glob.glob(f'{R}/kit/short/{BN}/*.txt') if os.path.basename(p)[:-4] in VO)): info += conv(p)
    ids = [i['id'] for i in info]; assert len(ids) == len(set(ids)), 'same number twice'; json.dump(info, open(f'{R}/kit/short/{BN}/info.json', 'w'), indent=0)
    from collections import Counter; print(len(info), Counter((i['style'], i['cta']) for i in info)); print(Counter(i['firm'] for i in info).most_common(60))
