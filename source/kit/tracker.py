"""python3 kit/tracker.py b3 : adds or updates a batch in tracker.csv and captions.txt on the quant-reels branch ($QR, or /home/claude/qr).
Captions come from kit/short/b3/captions.txt, one a line:  65|the caption, lowercase, a tease|topic topic   (the firm's tag and #simplytk.com are added here)"""
import csv, json, os, re, subprocess, sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); BN=sys.argv[1]; QR=os.environ.get('QR','/home/claude/qr')
S={s['id']:s for s in json.load(open('reels/scripts.json'))}; I=json.load(open(f'kit/short/{BN}/info.json'))
NAME=dict(normal='Normal',blueprint='Blueprint',clay='Clay',village='Village',hacker='Hacker',poster='Poster',comic='Comic',paper='Paper',noir='Noir',vase='Vase',call='Video call')
TAG={'MCKINSEY COMPANY':'mckinsey','BAIN COMPANY':'bain','JPMORGAN CHASE':'jpmorgan','TOWER RESEARCH CAPITAL':'towerresearch','SQUAREPOINT CAPITAL':'squarepoint','VIRTU FINANCIAL':'virtu','D. E. SHAW':'deshaw'}
CTA={'A':'A: Now lock in, and practise the next one at simplytk.com. Comment SimplyTK for the link.','B':'B: Over 15,000 students use simplytk.com for puzzles like this. Comment SimplyTK for the link.'}
CAP={'QQ'+l.split('|')[0]:(l.split('|')[1],l.rstrip('\n').split('|')[2].split()) for l in open(f'kit/short/{BN}/captions.txt',encoding='utf-8') if l.count('|')==2}
F=json.loads(subprocess.run(['node','-e',"import('%s/reels/def_Q.mjs').then(m=>console.log(JSON.stringify(Object.fromEntries(Object.entries(m.default).map(([k,v])=>[k,v.feats])))))"%R],capture_output=True,text=True).stdout.strip().splitlines()[-1])
p=QR+'/tracker.csv'; T=list(csv.DictReader(open(p,encoding='utf-8-sig'))); by={r['id']:r for r in T}; n=0; bad=[]
for x in I:
    i=x['id']
    if i not in CAP: bad.append(i); continue
    c,t=CAP[i]; f=f'build/timing/{i}.json'; d=max(u['e'] for u in json.load(open(f))['u'])+1.1 if os.path.exists(f) else None
    r=by.get(i) or dict.fromkeys(T[0],''); r.update(id=i,file=f"{i}-{S[i]['slug']}.mp4",format='Quant question: '+NAME[x['style']],variant=x['cta'],cta=CTA[x['cta']],simplytk_feature=', '.join(F.get(i) or []),firm=x['firm'],length=f'{round(d)}s' if d else '',caption=f"{c} #simplytk.com #{TAG.get(x['firm'],re.sub(r'[^a-z0-9]','',x['firm'].lower()))} "+' '.join('#'+z for z in list(dict.fromkeys(['brainteaser']+t+['quant']))[:3]))
    r['status']=r['status'] or 'waiting to be drawn'
    if i not in by: T.append(r); by[i]=r; n+=1
w=csv.DictWriter(open(p,'w',newline='',encoding='utf-8-sig'),fieldnames=list(T[0])); w.writeheader(); w.writerows(T)
from collections import Counter; print(len(T),'rows,',n,'new',Counter(r['variant'] for r in T),'no caption yet:',bad)
