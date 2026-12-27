"""python3 kit/moments.py OUT.jpg QQ1 QQ2 .. : eight moments of each finished video, one row each. Needs /tmp/have.json and /tmp/vid.txt"""
import os; os.makedirs("/tmp/f",exist_ok=True)
import sys,json,subprocess
from PIL import Image, ImageDraw
H=json.load(open('/tmp/have.json')); out,ids=sys.argv[1],sys.argv[2:]; dur={l.split()[0]:float(l.split()[1][:-1]) for l in open('/tmp/vid.txt')}
W,Hh=248,330
o=Image.new('RGB',(W*8,(Hh+12)*len(ids)),'white'); d=ImageDraw.Draw(o)
for n,i in enumerate(ids):
    D=dur[i]
    for k,f in enumerate((.12,.18,.33,.38,.48,.55,.61,.73)):
        p=f'/tmp/f/h{n}_{k}.jpg'; subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{D*f:.2f}','-i',H[i],'-frames:v','1','-vf',f'crop=1080:1437:0:60,scale={W}:{Hh}',p]); o.paste(Image.open(p),(k*W,n*(Hh+12)+12))
    d.text((3,n*(Hh+12)),i,fill='black')
o.save(out,quality=88)
