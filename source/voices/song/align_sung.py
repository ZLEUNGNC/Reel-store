"""syllable + phone alignment of a sung clip with pocketsphinx"""
import numpy as np, subprocess, os
from pocketsphinx import Decoder, get_model_path
D=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'fish','')
def load(p,sr):
    if not os.path.exists(p): p=D+p+'.mp3'
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(np.float64)
_d=None
def dec():
    global _d
    if _d is None: _d=Decoder(samprate=16000,lm=None,loglevel='FATAL',beam=1e-300,wbeam=1e-300,pbeam=1e-300,bestpath=False)
    return _d
VW={'AA','AE','AH','AO','AW','AY','EH','ER','EY','IH','IY','OW','OY','UH','UW'}
def _pass(d,names,pcm,phones):
    d.set_align_text(' '.join(names)); d.start_utt(); d.process_raw(pcm,no_search=False,full_utt=True); d.end_utt(); seg=[(w.word,w.start_frame/100,w.end_frame/100+.01) for w in d.seg()]
    if not phones: return seg
    d.set_alignment(); d.start_utt(); d.process_raw(pcm,no_search=False,full_utt=True); d.end_utt(); return [(w.name,w.start/100,(w.start+w.duration)/100,[(p.name,p.start/100,(p.start+p.duration)/100) for p in w]) for w in d.get_alignment()]
def lower(x):
    """the aligner only knows talking voices: high singing is redrawn an octave or so down, same mouth shapes, same timing"""
    import pyworld as pw
    f0,t=pw.harvest(x,16000,f0_floor=60,f0_ceil=1000,frame_period=5.0); f0=pw.stonemask(x,f0,t,16000); v=f0[f0>0]
    if not len(v) or np.median(v)<215: return x
    return pw.synthesize(f0*(150/np.median(v)),pw.cheaptrick(x,f0,t,16000),pw.d4c(x,f0,t,16000),16000,5.0)[:len(x)]
def align(x16,syls):
    """syls: list of phone strings. returns [(start,end,[(ph,s,e)..])]"""
    global _d; x16=lower(x16)
    names=['q'+p.replace(' ','').lower() for p in syls]; pcm=(np.clip(x16/(np.abs(x16).max()+1e-9)*.8,-1,1)*32767).astype(np.int16).tobytes()
    def setup():
        d=dec()
        for n,p in zip(names,syls):
            if d.lookup_word(n) is None: d.add_word(n,p,True)
        return d
    try: out=[w[1:] for w in _pass(setup(),names,pcm,True) if w[0].startswith('q')]; assert len(out)==len(syls); return out
    except Exception: _d=None
    try: W=[w for w in _pass(setup(),names,pcm,False) if w[0].startswith('q')]; assert len(W)==len(syls)
    except Exception:   # no luck: share the loud part out by syllable
        _d=None; h=160; e=np.array([np.sqrt((x16[i*h:(i+1)*h]**2).mean()) for i in range(len(x16)//h)]); on=np.flatnonzero(e>.05*e.max()); a,b=on[0]/100,(on[-1]+1)/100; wt=[.6+.4*len(p.split())/3 for p in syls]; c=np.cumsum([0]+wt)/sum(wt)*(b-a)+a; W=[(n,c[i],c[i+1]) for i,n in enumerate(names)]; print('   shared out:',syls)
    out=[]
    for (n,a,b),p in zip(W,syls):   # inside a syllable: vowels get three times the room of a consonant
        P=p.split(); wt=[3 if q in VW else 1 for q in P]; c=np.cumsum([0]+wt)/sum(wt)*(b-a)+a; out.append((a,b,[(q,c[i],c[i+1]) for i,q in enumerate(P)]))
    return out
