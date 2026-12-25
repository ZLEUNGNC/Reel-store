"""the loop under 334: 8 beats at 144 a minute is exactly 100 frames, and he fills the outline on the sixth beat. The file holds it three times"""
import os,sys,numpy as np,soundfile as sf; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'..','..','core')); from scipy.signal import butter,sosfilt; import pyloudnorm as pl; from sound import fx
SR=48000; N=160000; B=60/144; y=np.zeros((2,N)); rg=np.random.default_rng(3); T=lambda d: np.arange(int(d*SR))/SR; bp=lambda x,a,b: sosfilt(butter(2,[a/(SR/2),b/(SR/2)],'band',output='sos'),x)
def add(x,t,g=1,pan=0):   # tails wrap round, so the loop has no join
    x=np.asarray(x); i=(int(t*SR)+np.arange(len(x)))%N; np.add.at(y[0],i,x*g*(1-max(0,pan))); np.add.at(y[1],i,x*g*(1+min(0,pan)))
t=T(.32); kick=np.sin(2*np.pi*(48*t+26*(1-np.exp(-t*34))/34*9))*np.exp(-t*11); t=T(.22); clap=bp(rg.standard_normal(len(t)),900,5200)*(np.exp(-t*26)+.6*np.exp(-((t-.012)*300)**2)); t=T(.07); hat=bp(rg.standard_normal(len(t)),7000,15000)*np.exp(-t*70)
def bass(m,d): t=T(d); f=440*2**((m-69)/12); x=sum(np.sin(2*np.pi*f*k*t)/k for k in (1,2,3)); return x*np.exp(-t*3.2)*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def pluck(m,d=.5): t=T(d); f=440*2**((m-69)/12); return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-t*7)*np.minimum(1,t*400)
for b in range(8): add(kick,b*B,.95 if b%2==0 else .7); add(hat,(b+.5)*B,.5,.2); add(hat,(b+.25)*B,.22,-.2); add(hat,(b+.75)*B,.22,.3)
for b in (1,3,5,7): add(clap,b*B,.55)
for b,m,d in ((0,43,.6),(1.5,43,.3),(2,46,.6),(3.5,46,.3),(4,48,.6),(5,50,.9),(6.5,48,.3),(7,46,.5)): add(bass(m-12+12,d*B*1.6),b*B,.34)
for i,m in enumerate((67,70,74,70,67,70,75,70,69,72,75,79,81,82,74,70)): add(pluck(m),i*.5*B,.16,.35 if i%2 else -.35)
# he bursts through the doors on the seventh beat (frame 75), rolls all the way here, fills the outline and goes past. The bell is on the winning frame
W=5*B; D=6*B-N/SR; t=T(W-D+.35)+D; near=(.05+np.exp(-np.maximum(0,W-t)*1.5))*np.minimum(1,(t-D)*12)*np.exp(-np.maximum(0,t-W)*9); add(bp(rg.standard_normal(len(t)),180,1500)*near*(.75+.25*np.sin(2*np.pi*17*t)),D,.42,.1); add(fx('thud'),6*B-.02,.7,.25); add(fx('swish'),6*B-.06,.35,.25); add(fx('whoosh'),W-.16,.8); add(fx('ding'),W,.95)
m=pl.Meter(SR); L=np.concatenate([y,y,y,y],1).T; g=10**((-14-m.integrated_loudness(L))/20); y=np.tanh(y*g*.95)/.95; y=np.clip(y,-.84,.84); y=np.concatenate([y]*3,1); sf.write(f'{H}/334.flac',y.T,SR,subtype='PCM_16'); print(y.shape[1]/SR,'s',round(m.integrated_loudness(y.T),1),'LUFS',round(float(abs(y).max()),2))
