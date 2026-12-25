"""Band + singers + last lines + effects -> 333.flac, and 333.json with the time of every word."""
import json, os, subprocess, sys, numpy as np, soundfile as sf
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); sys.path.insert(0,os.path.join(H,'..','..','core')); import runpy
from scipy.signal import butter, sosfiltfilt, sosfilt, fftconvolve; from scipy.ndimage import maximum_filter1d, gaussian_filter1d as gs
import pyloudnorm as pl; SR=48000; T='/tmp/song'
raw=json.load(open(f'{T}/333_raw.json')); LEAD=np.load(f'{T}/lead.npy').astype(float); CH=np.load(f'{T}/ch.npy').astype(float); SEND=np.load(f'{T}/send.npy').astype(float)
import make333_clock as K; from band333 import build
W=build(K.tm,K.POS,K.END) if 'noband' not in sys.argv else {k:f'{T}/{k}.wav' for k in ('lo','me','hi','pe')}
from sound import fx, loudest, LV
END=K.tm(K.END); n=int((END+24)*SR); fit=lambda x: np.pad(x,((0,0),(0,max(0,n-x.shape[1]))))[:,:n]
LEAD,CH=fit(LEAD),fit(CH); SEND=fit(SEND[None])[0]; B={}
for k in W: x,_=sf.read(W[k]); B[k]=fit(x.T)
met=pl.Meter(SR); lu=lambda x: met.integrated_loudness(x.T)
def to(x,db): return x*10**((db-lu(x))/20)
# a hall made of noise, brighter for the choir
rg=np.random.default_rng(4); t=np.arange(int(1.9*SR))/SR; IR=np.stack([sosfilt(butter(2,[220/(SR/2),6500/(SR/2)],'band',output='sos'),rg.standard_normal(len(t)))*np.exp(-t*3.6)*np.minimum(1,t/.012) for _ in (0,1)]); IR/=np.sqrt((IR**2).sum(1,keepdims=True)); IR=np.pad(IR,((0,0),(int(.018*SR),0)))
wet=np.stack([fftconvolve(SEND,IR[c])[:n] for c in (0,1)])
band=to(B['lo'],-27)+to(B['me'],-25.5)+to(B['hi'],-28.5)+to(B['pe'],-30); bw=np.stack([fftconvolve(band.mean(0),IR[c])[:n] for c in (0,1)]); band=band+to(bw,lu(band)-13)
vox=to(LEAD,-17); cho=CH*10**((-17-lu(LEAD))/20); wet=to(wet,lu(vox)-12.5)
# the band ducks a little under the singers, more in the speech band
e=np.sqrt(sosfiltfilt(butter(2,6/(SR/2),output='sos'),vox.mean(0)**2).clip(0)); g=1-.38*np.clip(e/np.percentile(e[e>1e-4],70),0,1); mid=sosfiltfilt(butter(2,[700/(SR/2),4200/(SR/2)],'band',output='sos'),band); band=band-mid*(1-g)*1.25-band*(1-g)*.25
y=vox+cho+wet+band*10**(2.2/20)
fade=int((END+.2)*SR); y[:,fade:]*=np.linspace(1,0,y.shape[1]-fade)**3 if y.shape[1]>fade else 1
# last lines, said not sung
import voice as VC
U=[dict(who=u['who'],text=u['text'],s=u['s'],e=u['e'],w=u['w']) for u in raw['U']]
def say(f,role,at,who,text):
    x,tm,al=VC.process(f,role); q_=[]; inb=False
    for z in al['w']:   # stage directions in [brackets] are not words
        inb=inb or z[0].startswith('['); 
        if not inb: q_.append(z)
        if z[0].endswith(']'): inb=False
    al=dict(al,w=q_); st=np.stack([x,x]); st=st*10**((-15.8-lu(np.pad(st,((0,0),(0,max(0,int(.5*SR)-st.shape[1]))))))/20); a=int(at*SR); m=min(st.shape[1],n-a); y[:,a:a+m]+=st[:,:m]; tk=VC.tokens(text); w=[]; c=0
    for k,shown in tk:
        q=al['w'][c:c+k] or [['',al['w'][-1][2],al['dur']]]; a0,a1=tm(q[0][1]),tm(q[-1][2]); c+=k
        for z in range(len(shown)): w.append([round(at+a0+(a1-a0)*z/len(shown),3),round(at+a0+(a1-a0)*(z+1)/len(shown),3)])
    d=len(x)/SR; h=SR//30; e=[float(np.sqrt((x[q*h:(q+1)*h]**2).mean())) for q in range(len(x)//h)]; mx=np.percentile(e,95)+1e-6; U.append(dict(who=who,text=text,s=round(at,3),e=round(at+d,3),w=w,env=[round(min(1,v/mx),2) for v in e])); return at+d
sys.path.insert(0,os.path.join(H,'..')); t=END+.75
for f,role,who,text,gap in (('s333_t1_jack','jack','jack',"That's {three hundred and sixty four|*364*} presents.",.35),('s333_t2_jack','jack','jack','And not one *offer*.',.55),('s333_t5_rp','rp','n','*SimplyTK* has the tests, the HireVues, and a tracker for all *twelve*.',.12),('s333_t6_rp','rp','n','OA prep. HireVue prep. Application tracker. Have a better new year on simplytk.com. Comment *SimplyTK* below for the link.',0)): t=say(f,role,t,who,text)+gap
DUR=t+.75; y=y[:,:int(DUR*SR)]; bed0=int((END+.4)*SR)
# a soft music box carries on under the talking
x=np.zeros_like(y); from sound import bell
for i in range(int((DUR-END-1.2)/.36)): m=[75,79,82,87,84,82,79,82][i%8]; s=bell(m,1)*.05; a=bed0+int(i*.36*SR); s=s[:max(0,x.shape[1]-a)]; x[0,a:a+len(s)]+=s*(.8+.2*(i%2)); x[1,a:a+len(s)]+=s*(1-.2*(i%2))
y+=x
# sing-along mouths: envelope of the lead for each line
m=LEAD.mean(0)
for u in U:
    if 'env' in u: continue
    a,b=int(u['s']*SR),int((u['e']+.1)*SR); h=SR//30; e=[float(np.sqrt((m[a+q*h:a+(q+1)*h]**2).mean())) for q in range((b-a)//h)]; mx=np.percentile(e,90)+1e-6; u['env']=[round(min(1,v/mx),2) for v in e]
fxs=json.load(open(f'{H}/fx333.json')) if os.path.exists(f'{H}/fx333.json') else []
vp=loudest(vox.mean(0))
for q in fxs:
    x=fx(q['n'])*q.get('g',1); x=x*10**((vp+LV.get(q['n'],-11)-3-loudest(fx(q['n'])))/20); a=int(q['t']*SR); x=x[:max(0,y.shape[1]-a)]; y[:,a:a+len(x)]+=x
y=np.tanh(y*.9)/.9; CEIL=.80
for _ in range(5):
    y*=10**((-14-lu(y))/20); e=np.abs(y).max(0); w=240; pk=np.max(np.pad(e,(0,(-len(e))%w)).reshape(-1,w),1); pk=np.maximum.reduce([np.roll(pk,k) for k in (-2,-1,0,1,2)]); gr=np.minimum(1,CEIL/np.maximum(pk,1e-6)); gr=np.convolve(np.pad(gr,3,'edge'),np.ones(7)/7,'valid'); y=y*np.interp(np.arange(len(e)),np.arange(len(gr))*w+w/2,gr)
y=np.clip(y,-.86,.86); sf.write(f'{H}/333.flac',y.T,SR,subtype='PCM_16'); sf.write(f'{T}/lead_only.wav',(vox+cho*0).T[:int(END*SR)],SR); sf.write(f'{T}/band_only.wav',band.T,SR)
json.dump(dict(dur=round(DUR,3),u=[dict(s=round(max(0,u['s']),3),e=round(u['e'],3),w=[[round(a,3),round(b,3)] for a,b in u['w']],env=u['env']) for u in U],src=['fish'],verses=raw['verses'],end=END,beats=[round(K.tm(b),3) for b in range(int(K.END)+1)]),open(f'{H}/333.json','w')); json.dump([dict(who=u['who'],text=u['text']) for u in U],open(f'{H}/333_lines.json','w'),ensure_ascii=False,indent=0)
print('length',round(DUR,1),'song',round(END,1),'loudness',round(lu(y),1),'peak',round(float(np.abs(y).max()),2),'voice over band',round(lu(vox)-lu(band[:,:int(END*SR)]),1),'dB',len(U),'lines')
