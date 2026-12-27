"""python3 kit/plan.py b3 2027-01-01 normals.csv OUT.csv [per day, 40] : deals a batch into days, 10 normal reels a day at every fifth slot, 8:45 to 21:00 every 15 minutes.
Styles, endings and firms are spread evenly, and neighbours never share a firm or a style if it can be helped. A plan only: this schedules nothing.
normals.csv: day,reel,format,firm,coconut_id,caption  (add a time column value, like 09:00, for one that is already scheduled at that time)"""
import csv, datetime as D, json, os, random, sys
from collections import Counter, defaultdict
random.seed(5); R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); BN,start,nf,out=sys.argv[1:5]; PER=int(sys.argv[5]) if len(sys.argv)>5 else 40; QR=os.environ.get('QR','/home/claude/qr')
B={i['id'] for i in json.load(open(f'{R}/kit/short/{BN}/info.json'))}; Q=[r for r in csv.DictReader(open(QR+'/tracker.csv',encoding='utf-8-sig')) if r['id'] in B]; N=defaultdict(list)
for r in csv.DictReader(open(nf,encoding='utf-8-sig')): N[r['day']].append(r)
f1=lambda s:s.upper().replace('.','').replace('JP MORGAN','JPMORGAN').split()[0] if s and s!='N/A' else ''; st=lambda r:r['format'].split(': ')[-1]
nd=-(-len(Q)//PER); days=[(D.date.fromisoformat(start)+D.timedelta(k)).isoformat() for k in range(nd)]; box=[[] for _ in days]; G=defaultdict(list); random.shuffle(Q)
for r in Q: G[st(r),r['variant']].append(r)
for (s,v),L in sorted(G.items(),key=lambda x:-len(x[1])):
    for r in L: k=min((k for k in range(nd) if len(box[k])<PER),key=lambda k:(sum(st(x)==s for x in box[k])*3+sum(x['variant']==v for x in box[k])*.6+sum(f1(x['firm'])==f1(r['firm']) for x in box[k])*1.5+len(box[k])/PER,random.random())); box[k].append(r)
rows=[]
for day,b in zip(days,box):
    n=N[day]; tot=len(b)+len(n); t0=D.datetime.fromisoformat(day+'T08:45'); T=[(t0+D.timedelta(minutes=15*k)).strftime('%H:%M') for k in range(tot)]; fix={T.index(x['time']):x for x in n if x.get('time') in T}; free=[x for x in n if x.get('time') not in T]
    slots=[k for k in range(0,tot,max(1,tot//max(1,len(n)))) if k not in fix][:len(free)] if free else []; line=[None]*tot
    for k,x in fix.items(): line[k]=x
    for k,x in zip(slots,free): line[k]=x
    hole=[k for k in range(tot) if line[k] is None]
    def cost(o):
        l=line[:]
        for k,x in zip(hole,o): l[k]=x
        return sum((f1(a['firm'])==f1(c['firm'])!='')*10+(st(a)==st(c))*3+(a.get('variant')==c.get('variant'))*.3 for a,c in zip(l,l[1:]))
    best=None
    for _ in range(6):
        o=b[:]; random.shuffle(o); c=cost(o)
        for _ in range(5000):
            i,j=random.sample(range(len(o)),2); o[i],o[j]=o[j],o[i]; q=cost(o)
            if q<=c: c=q
            else: o[i],o[j]=o[j],o[i]
        if best is None or c<best[0]: best=(c,o[:])
    for k,x in zip(hole,best[1]): line[k]=x
    for t,x in zip(T,line): q='variant' in x; rows.append(dict(day=day,time=t,kind='quant' if q else 'normal',reel=x['file'][:-4] if q else x['reel'],format=x['format'].replace('Quant question','Quant'),firm=x['firm'],ending=x['variant'] if q else '',coconut_id='' if q else x['coconut_id'],caption=x['caption']))
    print(day,tot,dict(Counter(x.get('variant','normal') for x in line)),'same firm next to each other',sum(f1(a['firm'])==f1(c['firm'])!='' for a,c in zip(line,line[1:])),'styles',sorted(Counter(st(x) for x in b).values()))
w=csv.DictWriter(open(out,'w',newline='',encoding='utf-8-sig'),fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)
