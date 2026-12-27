"""python3 kit/heard.py b3 [.86] : what each new clip sounds like against what was written, worst first. Remembers what it has shown in build/tmp"""
import json, os, re, sys, difflib
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
def ids(a):   # QQ1 QQ2, or b3 for a whole batch
    return [i['id'] for i in json.load(open(f'{R}/kit/short/{a[0]}/info.json'))] if a and re.fullmatch(r'b\d+', a[0]) else a
ONE='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); TEN='_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()
def w(n):
    if n<20: return ONE[n]
    if n<100: return TEN[n//10]+(' '+ONE[n%10] if n%10 else '')
    if n<1000: return ONE[n//100]+' hundred'+(' and '+w(n%100) if n%100 else '')
    for q,s in ((10**9,'billion'),(10**6,'million'),(1000,'thousand')):
        if n>=q: r=n%q; return w(n//q)+' '+s+((' and ' if r<100 else ' ')+w(r) if r else '')
def norm(t):
    t=re.sub(r'\{([^|}]*)\|[^}]*\}',r'\1',t).lower().replace("'",'').replace('£','').replace('meter','metre')
    t=re.sub(r'(\d),(?=\d{3})',r'\1',t); t=re.sub(r'(\d+)\.(\d+)',lambda m:w(int(m[1]))+' point '+' '.join(ONE[int(c)] for c in m[2]),t); t=re.sub(r'\d+',lambda m:' '+w(int(m[0]))+' ' if len(m[0])<11 else m[0],t)
    return [x for x in re.sub(r'[^a-z ]',' ',t).split() if x not in ('and','pounds','pound','a')]
S={x['id']:x for x in json.load(open('reels/scripts.json'))}; I=ids([a for a in sys.argv[1:] if not re.fullmatch(r'[\d.]+',a)]); out=[]
done=set(json.load(open('build/tmp/heard_ok.json'))) if os.path.exists('build/tmp/heard_ok.json') else set()
for i in I:
    for k,l in enumerate(S[i]['lines'],1):
        for f in l['files']:
            p=f'build/align/fish_{f}.json'
            if f in done or not os.path.exists(p): continue
            done.add(f); h=json.load(open(p)); a,b=norm(l['text']),norm(h.get('heard','')); r=difflib.SequenceMatcher(None,a,b,autojunk=False).ratio(); d=[(' '.join(a[x:y]),' '.join(b[u:v])) for t,x,y,u,v in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes() if t!='equal']
            out.append((r,i,k,l['who'],l['text'],d))
json.dump(list(done),open('build/tmp/heard_ok.json','w')); out.sort(key=lambda x:x[0]); print(len(out),'clips compared')
for r,i,k,wh,t,d in out:
    if r<float(next((a for a in sys.argv[1:] if re.fullmatch(r'[\d.]+',a)),.86)): print(f'{r:.2f} {i} line {k} {wh}: {t[:90]} >> '+'; '.join(f'"{x}" sounded like "{y}"' for x,y in d)[:170])
