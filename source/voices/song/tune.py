"""puts a sung clip on the tune: right note, right moment, own voice. Two back ends: Praat overlap-add (psola) and WORLD"""
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import numpy as np, parselmouth as pm, pyworld as pw, os
from parselmouth.praat import call
from align_sung import load, align
from scipy.ndimage import gaussian_filter1d as gs, median_filter
SR=48000
VOW={'AA','AE','AH','AO','AW','AY','EH','ER','EY','IH','IY','OW','OY','UH','UW'}
DIP={'AY','AW','OY','EY','OW'}
CACHE={}
def analyse(f,syls):
    k=(f,' '.join(syls))
    if k in CACHE: return CACHE[k]
    import pickle, hashlib; pk=os.path.join(os.environ.get('SUNGTMP','/tmp/song/an'),hashlib.sha1(repr(k).encode()).hexdigest()[:16]+'.pkl')
    if os.path.exists(pk): CACHE[k]=pickle.load(open(pk,'rb')); return CACHE[k]
    x=load(f,SR); x=x/(np.abs(x).max()+1e-9)*.7; x16=load(f,16000); A=align(x16,syls)
    # tidy: vowel edges per syllable
    S=[]
    for s,e,ph in A:
        vi=[i for i,p in enumerate(ph) if p[0] in VOW]; i=vi[0] if vi else 0; S.append(dict(s=s,vs=ph[i][1],ve=ph[i][2],e=e,ph=[p[0] for p in ph],v=ph[i][0],pp=ph))
    f0,t=pw.harvest(x,SR,f0_floor=60,f0_ceil=1000,frame_period=5.0); f0=pw.stonemask(x,f0,t,SR)
    h=int(SR*.005); en=np.array([np.sqrt((x[i*h:(i+1)*h]**2).mean()+1e-12) for i in range(len(f0))]); en/=en.max(); es=gs(en,2)*(f0>0)
    for s in S:   # the aligner is stingy with weak vowels: grow each one over the loud voiced frames round it
        a,b=int(s['s']/.005),max(int(s['s']/.005)+4,min(len(es),int(s['e']/.005))); w=es[a:b]
        if len(w)<4 or w.max()<=0: continue
        v0,v1=int(s['vs']/.005)-a,int(s['ve']/.005)-a; c=(v0+v1)//2; lo,hi=max(0,v0-6),min(len(w),v1+10); k=lo+int(np.argmax(w[lo:hi])) if hi>lo else c; t=.58*w[k]; l=k
        while l>0 and w[l-1]>t: l-=1
        r=k
        while r<len(w)-1 and w[r+1]>t: r+=1
        first=s['pp'][0]; keep=0 if first[0] in VOW else min(6,int((first[2]-first[1])/.005*.6)); l=max(l,keep); s['vs']=min(s['vs'],(a+l)*.005); s['ve']=max(s['ve'],(a+r+1)*.005); s['ve']=min(s['ve'],s['e'])
    CACHE[k]=(x,S,f0,en); os.makedirs(os.path.dirname(pk),exist_ok=True); pickle.dump(CACHE[k],open(pk+str(os.getpid()),'wb')); os.replace(pk+str(os.getpid()),pk); return CACHE[k]
def plan(f,syls,notes,t0,lead=None):
    """notes: per syllable a list of (start,dur,midi) in seconds (more than one = slur). returns warp points (src,dst) and a target pitch function"""
    x,S,f0,en=analyse(f,syls); D=len(x)/SR; W=[]; n=len(S)
    for i,(s,nt) in enumerate(zip(S,notes)):
        a=nt[0][0]; b=nt[-1][0]+nt[-1][1]; L=b-a; con=max(.0,s['vs']-s['s']); coda=max(0,s['e']-s['ve']); vow=max(.03,s['ve']-s['vs'])
        prev=notes[i-1][-1] if i else None; room=(a-(prev[0]))*.42 if prev else .25   # the consonant sits before the beat and borrows from the last note
        c=min(con,max(.03,room),.17); s['c']=c; s['a']=a; s['b']=b; s['coda']=coda; s['vow']=vow
    for i,s in enumerate(S):
        end=S[i+1]['a']-S[i+1]['c'] if i+1<n and S[i+1]['a']-s['b']<.06 else s['b']   # joined to the next syllable, or let go
        L=max(.05,end-s['a']); cd=min(s['coda'],L*.38,.2); s['dv0']=s['a']; s['dv1']=max(s['a']+.03,end-cd); s['end']=end
        W.append((s['s'],s['a']-s['c'])); W.append((s['vs'],s['a'])); 
        if s['v'] in DIP and s['dv1']-s['dv0']>s['vow']*1.15: W.append((s['vs']+s['vow']*.5,s['dv1']-min(.16,(s['dv1']-s['dv0'])*.36)))   # hold the open half of a diphthong, close it late
        W.append((s['ve'],s['dv1'])); W.append((s['e'],s['end']))
    P=[W[0]]
    for a,b in W[1:]:
        if a>P[-1][0]+.004 and b>P[-1][1]+.004: P.append((a,b))
        elif a>P[-1][0]+.004 and b<=P[-1][1]+.004: P[-1]=(max(a-.004,P[-1][0]),P[-1][1])
    return x,S,f0,en,P
def pitch_curve(S,notes,tt,x,f0,P,feel=.22,vib=.30,rng=None):
    """midi target over time tt"""
    rng=rng or np.random.default_rng(1); ev=[q for nt in notes for q in nt]; m=np.zeros(len(tt)); m[:]=ev[0][2]
    for k,(a,d,n) in enumerate(ev):
        if k==0: continue
        p=ev[k-1][2]; gl=min(.075,.35*d,.35*ev[k-1][1]); c=a-.012; w=1/(1+np.exp(-(tt-c)/(gl/6))); m=m*(1-w)+n*w if False else np.where(tt>c-gl*2,np.where(tt<c+gl*2,p+(n-p)*w,n),m)
    # a small overshoot and slow vibrato on long notes
    for k,(a,d,n) in enumerate(ev):
        i=(tt>=a)&(tt<a+d); u=tt[i]-a
        if d>.38: g=np.clip((u-.16)/.22,0,1)*np.clip((d-u)/.08,0,1); m[i]+=vib*g*np.sin(2*np.pi*(5.5+.25*rng.standard_normal())*u+rng.random()*6.28)
        if k and abs(n-ev[k-1][2])>1: m[i]+=np.sign(n-ev[k-1][2])*.22*np.exp(-u/.035)*(u>.01)
    # the singer's own wobble, a little of it
    src=np.interp(tt,[b for a,b in P],[a for a,b in P]); fi=np.clip((src/.005).astype(int),0,len(f0)-1); v=f0[fi]>0; lm=np.where(v,69+12*np.log2(np.maximum(f0[fi],1)/440),np.nan)
    for (a,d,n) in ev:
        i=np.flatnonzero((tt>=a)&(tt<a+d)&v)
        if len(i)>6: med=np.nanmedian(lm[i]); dv=np.clip(lm[i]-med,-2.5,2.5); dv=dv-gs(dv,40); m[i]+=feel*dv
    return m,v,src
def psola(f,syls,notes,total,**k):
    x,S,f0,en,P=plan(f,syls,notes,0); s0,d0=P[0]; s1,d1=P[-1]; snd=pm.Sound(x,SR); dur=len(x)/SR
    vf=f0[f0>0]; lo=max(60,np.percentile(vf,3)*.75); hi=min(1000,np.percentile(vf,97)*1.35)
    man=call(snd,'To Manipulation',.005,float(lo),float(hi)); dt=call('Create DurationTier','d',0,dur)
    for (a,b),(c,d) in zip(P,P[1:]): r=float(np.clip((d-b)/(c-a),.05,12)); call(dt,'Add point',a+.0002,r); call(dt,'Add point',c-.0002,r)
    tt=np.arange(d0,d1,.005); m,v,src=pitch_curve(S,notes,tt,x,f0,P,**k); pt=call('Create PitchTier','p',0,dur)
    last=-1
    for s_,m_ in zip(src,m):
        if s_>last+.0015: call(pt,'Add point',float(s_),float(440*2**((m_-69)/12))); last=s_
    call([pt,man],'Replace pitch tier'); call([dt,man],'Replace duration tier'); y=call(man,'Get resynthesis (overlap-add)').values[0]
    # position: the first s0 seconds were left at rate r0
    r0=(P[1][1]-P[0][1])/(P[1][0]-P[0][0]); off=int((s0*np.clip(r0,.05,12))*SR); y=y[off:off+int((d1-d0+.06)*SR)]; out=np.zeros(int(total*SR)); a=int(d0*SR); q=y[max(0,-a):]; a=max(a,0); q=q[:len(out)-a]; fd=min(240,len(q)//4); q=q.copy(); q[:fd]*=np.linspace(0,1,fd); q[-fd*4:]*=np.linspace(1,0,fd*4) if len(q)>fd*4 else 1; out[a:a+len(q)]=q; return out,S
def world(f,syls,notes,total,**k):
    x,S,f0,en,P=plan(f,syls,notes,0); FP=5.0; t=np.arange(len(f0))*FP/1000; key=('w',f)
    if key not in CACHE: CACHE[key]=(pw.cheaptrick(x,f0,t,SR),pw.d4c(x,f0,t,SR))
    sp,ap=CACHE[key]; d0,d1=P[0][1],P[-1][1]; tt=np.arange(d0,d1,FP/1000); m,v,src=pitch_curve(S,notes,tt,x,f0,P,**k); fi=np.clip(src/.005,0,len(f0)-1.001); i0=fi.astype(int); w=(fi-i0)[:,None]
    SP=np.exp(np.log(sp[i0]+1e-14)*(1-w)+np.log(sp[np.minimum(i0+1,len(f0)-1)]+1e-14)*w); AP=ap[i0]*(1-w)+ap[np.minimum(i0+1,len(f0)-1)]*w; F=np.where(v,440*2**((m-69)/12),0.0)
    y=pw.synthesize(F,SP.copy(order='C'),AP.copy(order='C'),SR,FP); out=np.zeros(int(total*SR)); a=int(d0*SR); q=y[max(0,-a):]; a=max(0,a); q=q[:len(out)-a]; out[a:a+len(q)]=q; return out,S
