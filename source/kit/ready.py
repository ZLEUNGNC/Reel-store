"""python3 kit/ready.py b3 : which reels have every clip recorded and timed. Makes draft timings for the ones that have no scene yet"""
import json, os, re, subprocess, sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
def ids(a):   # QQ1 QQ2, or b3 for a whole batch
    return [i['id'] for i in json.load(open(f'{R}/kit/short/{a[0]}/info.json'))] if a and re.fullmatch(r'b\d+', a[0]) else a
S={x['id']:x for x in json.load(open('reels/scripts.json'))}; I=[{'id':i} for i in ids(sys.argv[1:])]; A=set(os.listdir('build/align')); V=set(f[:-4] for f in os.listdir('voices/fish'))
ok=[]; rec=[]
for i in I:
    F=[f for l in S[i['id']]['lines'] for f in l['files']]
    if all(f'fish_{f}.json' in A for f in F): ok.append(i['id'])
    elif all(f in V for f in F): rec.append(i['id'])
draft=lambda i: not os.path.exists(f'build/timing/{i}.json') or json.load(open(f'build/timing/{i}.json')).get('src')==['draft']
new=[i for i in ok if draft(i)]
if new:
    subprocess.run(['python3','reels/tools/draftmeta.py',','.join(new)],check=True,capture_output=True)
    for i in new:
        r=subprocess.run(['python3','core/voice.py','build',i],capture_output=True,text=True)
        if r.returncode: print(i,r.stderr[-600:])
print(len(ok),'timed;',len(rec),'recorded, not timed;',len(I)-len(ok)-len(rec),'not recorded;','built',len(new),'now'); print('ready:',' '.join(ok))
