"""python3 kit/draft.py QQ7 QQ74 : estimated word timings for reels whose voices aren't recorded yet, so their scenes can be built. The real ones replace them (kit/ready.py makes those from the clips)"""
import json, os, sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); sys.path[:0]=['core','voices']; from voice import tokens
S={s['id']:s for s in json.load(open('reels/scripts.json'))}; F=set(os.listdir('build/align'))
for i in sys.argv[1:]:
    L=S[i]['lines']; q=next(k for k,l in enumerate(L,1) if l['text'].startswith('Pause the video'))-1; g={k:.34 for k in range(2,len(L)+1)}; g.update({2:.3,q:.5,q+1:.3,q+2:1.0}); t=.1; U=[]
    for k,l in enumerate(L,1):
        t+=g.get(k,0); a=t; W=[]
        for n,shown in tokens(l['text']):
            d=.31*n
            for z in range(len(shown)): W.append([round(t+d*z/len(shown),3),round(t+d*(z+1)/len(shown),3)])
            t+=d+(.5 if shown[-1][-1:] in '.?!' else .22 if shown[-1][-1:] in ',;:' else .02)
        t=W[-1][1]; U.append(dict(s=round(a,3),e=round(t,3),w=W,env=[.6,.9,.7,.4]*int((t-a)*30/4+1))); t+=.07
    json.dump(dict(dur=round(t+1.1,3),u=U,src=['draft']),open(f'build/timing/{i}.json','w')); print(i,round(t+1.1,1),'s, estimated')
