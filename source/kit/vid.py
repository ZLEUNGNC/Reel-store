"""python3 kit/vid.py | tee /tmp/vid.txt : mechanical check of every file in /tmp/have.json: size, frame rate, sound against picture, length, under 99 MB"""
import json,subprocess,sys,os,re
H=json.load(open('/tmp/have.json')); T=''
LOFI={l.strip() for l in open('reels/lofi.txt') if l.strip() and not l.startswith('#')} if os.path.exists('reels/lofi.txt') else set()   # 15 fps, 540x960 on purpose
for i,p in sorted(H.items(),key=lambda x:x[0]):
    j=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',p],capture_output=True,text=True).stdout or '{}'); b=[]
    st=j.get('streams',[]); v=[x for x in st if x['codec_type']=='video']; a=[x for x in st if x['codec_type']=='audio']
    if not v or not a: print(i,'MISSING',len(v),len(a)); continue
    v=v[0]; dv=float(v['duration']); da=float(a[0]['duration'])
    if (v['width'],v['height'])!=((540,960) if i in LOFI else (1080,1920)): b.append(f"{v['width']}x{v['height']}")
    if v['r_frame_rate']!=('15/1' if i in LOFI else '30/1'): b.append(v['r_frame_rate'])
    if v.get('pix_fmt')!='yuv420p': b.append(v.get('pix_fmt'))
    if abs(dv-da)>.15: b.append(f'picture {dv:.2f}s sound {da:.2f}s')
    if not 30<dv<120: b.append(f'{dv:.0f}s long')
    if os.path.getsize(p)>99e6: b.append('over 99 MB')
    print(i,f"{dv:.1f}s {v['codec_name']}",' | '.join(b) or 'ok')
