"""The band for the twelve days: writes a midi file per section of the orchestra from the same beat map and plays it with FluidR3 GM (MIT licence)."""
import json, os, subprocess, sys, numpy as np, mido
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); from score333 import *
TPQ=960; US=500000   # one second = 1920 ticks
class Part:
    def __init__(s): s.ev=[]; s.pr={}
    def note(s,ch,prog,p,t,d,v):
        if d<=.02 or v<=0: return
        s.pr[ch]=prog; s.ev.append((t,1,ch,int(round(p)),int(np.clip(v,1,127)))); s.ev.append((t+d,0,ch,int(round(p)),0))
    def save(s,f,pan={}):
        m=mido.MidiFile(ticks_per_beat=TPQ); tr=mido.MidiTrack(); m.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=US,time=0))
        for c,p in s.pr.items():
            if c!=9: tr.append(mido.Message('program_change',channel=c,program=p,time=0))
            tr.append(mido.Message('control_change',channel=c,control=10,value=pan.get(c,64),time=0)); tr.append(mido.Message('control_change',channel=c,control=91,value=30,time=0))
        last=0
        for t,on,c,p,v in sorted(s.ev,key=lambda e:(e[0],e[1])): k=int(t*1920); tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=p,velocity=v,time=max(0,k-last))); last=max(last,k)
        m.save(f)
def play(mid,wav,gain=.7): subprocess.run(['fluidsynth','-ni','-q','-g',str(gain),'-r','48000','-O','s24','-R','0','-C','0','-F',wav,'/usr/share/sounds/sf2/FluidR3_GM.sf2',mid],check=True,capture_output=True)
MAJ=(0,4,7); DOM=(0,4,7,10)
def build(tm,POS,END,out='/tmp/song'):
    rg=np.random.default_rng(12); lo,me,hi,pe=Part(),Part(),Part(),Part()   # low end, middle, melody and sparkle, drums
    def hum(): return rg.normal(0,.004)
    def N(P,ch,pr,p,b,d,v): t=tm(b); P.note(ch,pr,p,t+hum(),tm(b+d)-t,v+rg.normal(0,3))
    def D(p,b,v): t=tm(b); pe.note(9,0,p,t+hum(),.25,v)
    def bar(b,beats,root,q,key,n,kind,fill=0):   # one bar of accompaniment
        K=48+key; big=n>=9; r=K+root; r=r-12 if r>K+6 else r
        bs=32 if n not in (9,) else 58
        if kind=='wait': return
        # bass: root on one, fifth on the middle beat
        N(lo,0,bs,r-12 if r-12>=33 else r,b,.9,92 if n<5 else 102)
        if beats==4: N(lo,0,bs,(r-5 if r-5>=33 else r+7),b+2,.9,82)
        if n>=5: N(lo,1,43,r-12 if r-12>=33 else r,b,beats*.95,64 if n<9 else 78)
        off=[1,2] if beats==3 else [1,3]; ch=[r+12+x for x in q]; ch=[c-12 if c>K+21 else c for c in ch]
        for o in off:
            for c in ch: N(me,2,45,c,b+o,.35,70 if n<9 else 80)
            if n>=3: [N(me,3,0,c,b+o,.3,48 if n<7 else 60) for c in ch]
        if n>=2 and kind!='five':   # running harp or celesta
            for i in range(beats*2):
                c=ch[(i*2)%len(ch)]+12*(1+(i%4==3)); N(hi,4,46 if n%2 else 8,c,b+i/2,.45,44 if n<8 else 54)
        if n>=4: [N(me,5,48,c,b,beats*.98,46+2*n) for c in ch]
        if n>=7 and kind=='item': [N(me,6,60,c,b,beats*.9,50+n) for c in ch[:3]]
        # drums
        if n>=2:
            for i in range(beats): D(83,b+i,58 if n<8 else 74)   # sleigh bells
        if n>=4:
            for i in range(beats*2): D(42 if n not in (8,) else 76+(i%2),b+i/2,(40 if i%2 else 56)+(10 if n>8 else 0))
            for o in off: D(38 if n>=6 else 37,b+o,50+2*n)
            D(36,b,84); beats==4 and D(36,b+2,72)
        if n>=10: N(lo,7,47,r,b,.8,84); [N(lo,7,47,r,b+beats-.5+i*.25,.2,62) for i in range(2)]
        if n>=11: [D(38,b+i/4,30+(i%4==0)*22+i*2) for i in range(beats*4)]
        if n==12: [N(me,8,61,c,b+x,.4,72) for c in ch[:3] for x in (0,beats-1)]
    def tune(notes,at,key,n,prog=None):
        lead={1:8,2:71,3:73,4:68,5:71,6:10,7:6,8:13,9:21,10:71,11:72,12:14}[n] if prog is None else prog
        for nt in notes:
            for b,d,s in nt:
                N(hi,10 if lead!=8 else 11,lead,72+key+s,at+b,d*.92,62 if n not in (6,8,12) else 72); n>=5 and N(hi,12,9,84+key+s,at+b,d*.8,46)
                if n>=9: N(me,13,48,60+key+s,at+b,d*.98,66)
    for kind,k,n,at in POS:
        key=KEY[n-1]
        if kind=='i':
            S,_=intro(n); tune([q for _,q in S],at,key,n); bar(at,4,0,MAJ,key,n,'i'); bar(at+4,4,0,MAJ,key,n,'i'); [N(me,2,45,48+key+12+x,at+5,.4,74) for x in (7,11,14,17)]; [N(me,2,45,48+key+12+x,at+6,.4,72) for x in (4,7,12)]
            if n==1: [N(hi,4,46,60+x,at-1+i*.11,.8,58) for i,x in enumerate((0,4,7,12,16,19,24))]
            if n in (6,9,12): D(49,at,92); [N(lo,7,47,43+key+x,at-1+i/8,.12,60+i*6) for i,x in enumerate([0]*8)]   # new key
            continue
        raw,L=gift(k,n); tune(raw if not (k==1 and n==1) else raw[1:],at,key,n)
        if k==1:
            if n==12:   # the big finish
                K=48+key
                for b,q in ((0,(0,4,7,12)),(1,(5,9,12,17)),(2,(0,4,7,12)),(3,(-5,2,5,11))):
                    [N(me,5,48,K+12+x,at+b,.98,92) for x in q]; [N(me,8,61,K+x,at+b,.9,88) for x in q]; N(lo,0,43,K-12+q[0] if K-12+q[0]>30 else K+q[0],at+b,.95,104); N(lo,7,47,K+q[0],at+b,.8,96); D(36,at+b,92)
                for x in (0,4,7,12,16,19): N(me,5,48,K+12+x,at+4,6.6,98); N(me,6,60,K+x,at+4,6.6,84); N(me,14,52,K+12+x,at+4,6.6,86)
                for x in (0,4,7,12): N(me,8,61,K+12+x,at+4,6.4,92)
                N(lo,0,43,K-12,at+4,6.6,110); N(lo,1,58,K-12,at+4,6.6,96); D(49,at+4,118); D(57,at+4,104); [N(lo,7,47,K-12+(x%2)*0,at+4+x/8,.13,78+min(40,x)) for x in range(44)]; [D(38,at+3+i/8,40+i*7) for i in range(8)]
                for i in range(24): N(hi,15,14,K+24+(0,4,7,12)[i%4],at+4+i*.25,.8,74); N(hi,12,9,K+36+(0,7,4,12)[i%4],at+4.12+i*.25,.6,56)
                for b in (9.0,9.5,10.0): [N(me,8,61,K+12+x,at+b,.32,104) for x in (0,4,7)]; D(49 if b==10 else 38,at+b,112); N(lo,7,47,K-12,at+b,.5,112); [N(me,5,48,K+12+x,at+b,.32 if b<10 else 1.2,108) for x in (0,4,7,12,16)]; N(lo,0,43,K-12,at+b,.4 if b<10 else 1.3,114)
                continue
            for b,r,q in ((0,0,MAJ),(1,5,MAJ),(2,0,MAJ),(3,7,DOM)):
                K=48+key; [N(me,2,45,K+12+r-(12 if r>4 else 0)+x,at+b,.4,72+n) for x in q]; N(lo,0,32,K-12+r if K-12+r<44 else K-24+r,at+b,.85,92); n>=4 and D(36,at+b,70); n>=4 and D(42,at+b+.5,46); n>=2 and D(83,at+b,60); n>=5 and [N(me,5,48,K+12+r-(12 if r>4 else 0)+x,at+b,.95,54+2*n) for x in q]
            bar(at+4,4,0,MAJ,key,n,'end')
            if n>=3: [N(hi,4,46,60+key+x,at+5+i*.125,.5,52) for i,x in enumerate((0,4,7,12,7,4,0,4,7,12,16,19))]
        elif k==5:
            K=48+key
            for b,d,q in ((0,2,(0,4,7,12)),(2,2,(2,6,9,12)),(4,4,(-5,2,7,11))):
                [N(me,8,61,K+12+x,at+b,d*.97,88 if n in (5,12) else 78) for x in q[1:]]; [N(me,5,48,K+12+x,at+b,d*.98,84) for x in q]; [N(me,14,52,K+12+x,at+b,d*.98,74) for x in q]; N(lo,0,43,K+q[0]-(12 if K+q[0]>43 else 0),at+b,d*.98,106); N(lo,1,58,K+q[0]-(12 if K+q[0]>43 else 0),at+b,d*.95,84); D(36,at+b,96)
            D(49,at,112); [N(lo,7,47,K-5,at+4+i/8,.12,88-abs(i-10)*2) for i in range(26)]; [N(hi,12,9,K+36+(7,11,14,19)[i%4],at+4+i*.25,.5,50) for i in range(13)]; [N(hi,15,14,K+24+x,at+4,3,72) for x in (7,14)]
            [N(hi,4,46,K+12+x,at+3+i*.09,.5,62) for i,x in enumerate((-5,-1,2,5,7,11,14,17,19,23))]
        elif n<5 or k>=6: L==4 and bar(at,4,7,DOM,key,n,'item'); L==3 and bar(at,3,7 if (n-k)%2==0 or n<5 else 7,DOM,key,n,'item'); k==8 and n>=8 and [D(76+(i%2),at+i/4,70) for i in range(12)]
        elif k==4: bar(at,3,0,MAJ,key,n,'item')
        elif k==3: bar(at,3,5,MAJ,key,n,'item')
        elif k==2: bar(at,4,7,DOM,key,n,'item')
    W={}
    for nm,P,g,pan in (('lo',lo,.8,{1:64,7:64}),('me',me,.7,{2:40,3:88,5:64,6:44,8:84,13:58,14:64}),('hi',hi,.8,{4:92,10:50,11:64,12:78,15:36}),('pe',pe,.8,{})): P.save(f'{out}/{nm}.mid',pan); play(f'{out}/{nm}.mid',f'{out}/{nm}.wav',g); W[nm]=f'{out}/{nm}.wav'
    return W
