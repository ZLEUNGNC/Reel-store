"""Script check, before any scene is built (ZL, 28 Dec: "check every script for missing rules before any scene is built").
python3 kit/rules.py b4            : prints every script not checked yet, with the list of things to look for
python3 kit/rules.py b4 ok QQ1 QQ2 : marks these as checked (the exact words are remembered: change a line and it needs checking again)
kit/ship.sh refuses a reel that isn't marked. Batches up to b3 are let through."""
import hashlib, json, os, re, sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
S={s['id']:s for s in json.load(open('reels/scripts.json'))}
h=lambda i:hashlib.sha1('\n'.join(l['text'] for l in S[i]['lines']).encode()).hexdigest()[:10]
P=lambda b:f'kit/short/{b}/rules_ok.json'
def load(b): return json.load(open(P(b))) if os.path.exists(P(b)) else {}
def missing(ids):
    "ids from batches after b3 whose script hasn't been checked"
    out=[]
    for b in sorted(d for d in os.listdir('kit/short') if re.fullmatch(r'b\d+',d) and int(d[1:])>3):
        ok=load(b); out+=[x['id'] for x in json.load(open(f'kit/short/{b}/info.json')) if x['id'] in ids and ok.get(x['id'])!=h(x['id'])]
    return out
if __name__=='__main__':
    if sys.argv[1]=='gate':
        m=missing(set(sys.argv[2:])); print('scripts not checked for missing rules yet: '+' '.join(m)+'  (python3 kit/rules.py BATCH)' if m else 'scripts checked'); sys.exit(bool(m))
    b=sys.argv[1]; ok=load(b); ids=[x['id'] for x in json.load(open(f'kit/short/{b}/info.json'))]
    if len(sys.argv)>2 and sys.argv[2]=='ok':
        for i in sys.argv[3:]: assert i in ids,i; ok[i]=h(i)
        json.dump(ok,open(P(b),'w'),indent=0); print(len(sys.argv)-3,'marked')
    else:
        print(open('reels/SCRIPT_CHECK.md',encoding='utf-8').read())
        for i in ids:
            if ok.get(i)!=h(i):
                print('\n'+i,S[i].get('slug','')); [print(f"{n}. {re.sub(r'\{[^|}]*\|([^}]*)\}',r'\1',l['text'])}") for n,l in enumerate(S[i]['lines'],1)]
    print(sum(ok.get(i)==h(i) for i in ids),'of',len(ids),'checked')
