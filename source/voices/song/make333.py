"""Sings the whole twelve days: puts every clip on the tune, plays the band (FluidR3 GM), mixes, writes 333.flac and 333.json (line and word times for the picture).
python make333.py [quick]"""
import json, os, subprocess, sys, numpy as np, soundfile as sf, mido, zlib
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); from score333 import *; from tune import *
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve, resample_poly
R=os.path.dirname(os.path.dirname(H)); rg=np.random.default_rng(333)
# ---------------------------------------------------------------- the clock: beats -> seconds
SEG=[]; V0=[]; cur=0.0; b0=1.0   # one beat before the first strong beat
SEG.append((0,1.0,BPM[0])); POS=[]   # POS: (kind, k, n, beat of its strong beat)
cur=1.0
for n in range(1,13):
    q=BPM[n-1]; V0.append(cur); POS.append(('i',n,n,cur)); SEG.append((cur,cur+8,q)); cur+=8
    for k in range(n,1,-1):
        nt,L=gift(k,n); POS.append(('g',k,n,cur))
        if k==5: s=.60 if n in (5,12) else .74; SEG+=[(cur,cur+4,q*s),(cur+4,cur+8,q*(.86 if n in (5,12) else 1.12))]
        else: SEG.append((cur,cur+L,q))
        cur+=L
    POS.append(('g',1,n,cur))
    if n==12: SEG+=[(cur,cur+2,q*.72),(cur+2,cur+4,q*.52),(cur+4,cur+12,q*.8)]; cur+=12
    else: SEG.append((cur,cur+8,q)); cur+=8
END=cur; bb=np.arange(0,END+20,1/24); sp=np.zeros(len(bb))
for a,b,q in SEG: sp[(bb>=a-1e-9)&(bb<b-1e-9)]=60/q
sp[bb>=END-1e-9]=60/120; ker=np.hanning(13); ker/=ker.sum(); sp=np.convolve(np.pad(sp,6,'edge'),ker,'valid'); tt_=np.concatenate([[0],np.cumsum(sp[:-1]/24)])+.12
tm=lambda b: float(np.interp(b,bb,tt_))
# ---------------------------------------------------------------- voices
QUICK='quick' in sys.argv; TOTAL=tm(END)+16.5; N_=int(TOTAL*SR); LEAD=np.zeros((2,N_)); CH=np.zeros((2,N_)); SEND=np.zeros(N_); U=[]
hp=butter(2,115/(SR/2),'high',output='sos')
def peak(x,f,g,q=1.0):   # one bell of eq
    from math import pi,cos,sin
    A=10**(g/40); w=2*pi*f/SR; al=sin(w)/(2*q); b=np.array([1+al*A,-2*cos(w),1-al*A]); a=np.array([1+al/A,-2*cos(w),1-al/A]); return sosfilt(np.concatenate([b/a[0],a/a[0]])[None],x)
def air(x): return peak(peak(peak(sosfilt(hp,x),260,-1.5,.9),3100,3.2,.8),8500,2.5,.7)
def level(x,db):   # even out loud and soft syllables, then set the loudness of the voiced part
    e=np.sqrt(gs(x**2,int(.012*SR))+1e-12); r=np.sqrt((x[e>.12*e.max()]**2).mean())+1e-9; g=np.clip((e/r),.05,20)**-.45; g=gs(np.where(e>.03*e.max(),g,1.0),int(.006*SR)); y=x*g; e=np.sqrt(gs(y**2,int(.012*SR))+1e-12); r=np.sqrt((y[e>.12*e.max()]**2).mean())+1e-9; y=y/r*10**(db/20); return np.tanh(y*1.6)/1.6
def put(bus,y,pan=0,g=1.0,send=.25,at=0):   # at: sample where y starts
    y=y[max(0,-at):]; at=max(0,at); y=y[:max(0,N_-at)]; z=at+len(y); a=(pan+1)*np.pi/4; bus[0,at:z]+=y*g*np.cos(a)*1.414; bus[1,at:z]+=y*g*np.sin(a)*1.414; SEND[at:z]+=y*g*send
def tuned(clip,syl,notes,**k):   # sings on a short clock of its own; returns the sound and where it starts
    o=notes[0][0][0]-.4; loc=[[(a-o,d,m) for a,d,m in q] for q in notes]; y,S=psola(clip,syl,loc,loc[-1][-1][0]+loc[-1][-1][1]+.4,**k); return y,int(o*SR)
SC=[0,2,4,5,7,9,11]
def dia(m,st):   # so many steps up or down the scale
    if m%12 not in SC: return m+(-4 if st<0 else 4)
    o,d=divmod(m,12); i=SC.index(d)+st; return 12*(o+i//7)+SC[i%7]
def sec(notes,at,base,semi=lambda x:x): return [[(tm(at+b),tm(at+b+d)-tm(at+b),base+semi(s)) for b,d,s in nt] for nt in notes]
def sing(clip,syl,notes,db=-18,pan=0,bus=None,dbl=True,send=.25,feel=.22,vib=.3,late=0):
    r=np.random.default_rng(zlib.crc32(f'{clip}{notes[0][0][0]:.2f}'.encode())); y,o=tuned(clip,syl,notes,feel=feel,vib=vib,rng=r); y=level(air(y),db); o+=int(late*SR); bus=LEAD if bus is None else bus; put(bus,y,pan,1.0,send,o)
    if dbl:   # a quiet twin either side, a hair out of tune and late
        for q,(c,d) in enumerate(((-9,.013),(8,.019))): put(bus,np.interp(np.arange(len(y))*2**(c/1200),np.arange(len(y)),y),(-.8,.8)[q],.2,send*.5,o+int(d*SR))
TAKE={1:'zabacdbcdece',2:'aababbcbcbc',3:'ababbcbcbc',4:'abbabcbcb',5:'acbabcac',6:'babacbc',7:'abacbc',8:'abcbc',9:'abac',10:'abc',11:'ab',12:'b'}
words=[]
def mark(who,W,notes,verse,k):   # when each written word is sung
    i=0; w=[]
    for t,c in W: a=notes[i][0][0]; z=notes[i+c-1][-1]; w.append((t,a,z[0]+z[1])); i+=c
    U.append(dict(who=who,text=' '.join(t for t,_,_ in w),s=w[0][1]-.05,e=w[-1][2],w=[[a,b] for _,a,b in w],n=verse,k=k))
CHV=['liz','priya','southern','scot','funny','cock','sam','jack','german','mark']
FIVE=dict(S=([7,9,6,7],['liz','priya','funny']),A=([4,6,2,2],['southern','scot','cock']),T=([0,2,-3,-1],['sam','jack','german','mark']))
LAST=dict(S=([4,5,7,9,4,0,2,0],['liz','priya','funny']),A=([0,2,4,5,0,-5,-1,-5],['southern','scot','cock']),T=([-5,-3,0,0,-5,-8,-5,-8],['sam','jack','german','mark']))
PAN={k:((k-1)%3-1)*.32 for k in range(1,13)}
for kind,k,n,at in POS:
    key=KEY[n-1]; v=SG[(n if kind=='i' else k)-1]
    if kind=='i':
        S,W=intro(n); syl=[p for p,_ in S]; raw=[q for _,q in S]; nt=sec(raw,at,INTRO_OCT[v]+key); sing(f's333_i{n:02d}_{v}',syl,nt,-17.5,PAN[n]*.5); mark(v,W,nt,n,0)
        if n>1 and not QUICK:   # everybody already on stage joins in on "sent to me"
            pool=[SG[j] for j in range(12) if j+1!=n][:]; rg.shuffle(pool)
            for z,(st,u) in enumerate(zip((-2,2,-4),pool)):
                j=SG.index(u)+1; S2,_=intro(j); s3=[p for p,_ in S2]; m=[q for _,q in S2]; o=INTRO_OCT[u]+key; full=[[(tm(at+5+(b-5)),tm(at+b+d)-tm(at+b),o+dia(s,st)) for b,d,s in q] for q in m]; y,off=tuned(f's333_i{j:02d}_{u}',s3,full,vib=.2); a=int((full[-3][0][0]-.09)*SR)-off; y=y[a:].copy(); y[:480]*=np.linspace(0,1,480); put(CH,level(air(y),-25.5 if n<9 else -24),(-.7,.7,0)[z],1,.4,a+off)
        continue
    raw,_=gift(k,n); syl=G[k][0]; W=G[k][1]; t=TAKE[k][n-k]
    if k==1:
        if n==1: syl=syl[1:]; raw=raw[1:]; W=[('An',1)]+W[2:]
        if n==12: raw=raw[:7]+[[(4,6.5,0)]]
        nt=sec(raw,at,48+key); sing(f's333_g01{t}_{v}',syl,nt,-17 if n<12 else -18,0); mark(v if n<12 else '*',W,nt,n,1)
        if n in (10,11,12) and not QUICK:
            for part,(no,vs) in LAST.items():
                for z,u in enumerate(vs): r2=[[(b,d,no[i]) if len(q)==1 else (b,d,no[i] if j==0 else no[i]-(4 if part!='T' else 3)) for j,(b,d,s) in enumerate(q)] for i,q in enumerate(raw)]; sing(f's333_c01_{u}',G[1][0],sec(r2,at,60+key),(-27 if n<12 else -23.5),(-.75,.75,.3,-.3)[z],CH,False,.4,late=.006*z)
        continue
    if k==5:
        nt=sec(raw,at,60+key); sing(f's333_g05{t}_{v}',syl,nt,-17.5,0,vib=.55); mark('*',W,nt,n,5)
        if not QUICK:
            for part,(no,vs) in FIVE.items():
                for z,u in enumerate(vs): sing(f's333_c05_{u}',syl,sec([[(b,d,no[i]) for b,d,s in q] for i,q in enumerate(raw)],at,60+key),-23.5,(-.75,.75,.35,-.35)[z],CH,False,.4,vib=.4,late=.005*z)
        continue
    nt=sec(raw,at,OCT[v]+key); sing(f's333_g{k:02d}{t}_{v}',syl,nt,-17,PAN[k]*.6); mark(v,W,nt,n,k)
    if n>=6 and not QUICK and (n+k)%2==0: sing(f's333_g{k:02d}{t}_{v}',syl,sec([[(b,d,dia(s,-2 if OCT[v]==60 else 2)) for b,d,s in q] for q in raw],at,OCT[v]+key),-26,-PAN[k] or .4,CH,False,.35)
    if n==12 and not QUICK: sing(f's333_g{k:02d}{t}_{v}',syl,sec([[(b,d,s+(12 if OCT[v]==48 else -12)) for b,d,s in q] for q in raw],at,OCT[v]+key),-26,.5,CH,False,.35)
print('voices done',round(TOTAL,1),'s, song ends',round(tm(END),1),flush=True)
json.dump(dict(U=U,verses=[tm(b) for b in V0],end=tm(END),total=TOTAL),open('/tmp/song/333_raw.json','w'))
np.save('/tmp/song/lead.npy',LEAD.astype(np.float32)); np.save('/tmp/song/ch.npy',CH.astype(np.float32)); np.save('/tmp/song/send.npy',SEND.astype(np.float32))
