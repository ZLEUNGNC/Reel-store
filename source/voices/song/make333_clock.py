"""beats to seconds for 333"""
import numpy as np
from score333 import *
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
