"""python3 kit/doctor.py : is this workspace set up like the one the reels were made in? One line for each part"""
import json, os, shutil, subprocess, sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); bad=0
def t(n,f):
    global bad
    try: v=f(); ok=v is not False
    except Exception as e: v=str(e)[:120]; ok=False
    bad+=not ok; print('ok  ' if ok else 'BAD ',n,'' if v in (True,False,None) else v)
sh=lambda c:subprocess.run(c,shell=True,capture_output=True,text=True)
t('ffmpeg with rubberband and libx264',lambda:all(x in sh('ffmpeg -hide_banner -version').stdout for x in('rubberband','libx264')))
t('node',lambda:sh('node -v').stdout.strip() or False); t('fast renderer built (core/rast.so)',lambda:os.path.exists('core/rast.so'))
t('node parts',lambda:all(os.path.isdir('node_modules/'+x) for x in('three','webgpu','koffi','@napi-rs/canvas')))
t('python parts',lambda:all(__import__(x) for x in('numpy','scipy','soundfile','pyloudnorm','PIL','faster_whisper')) and True)
def model():
    from faster_whisper import WhisperModel; WhisperModel('base.en',device='cpu',compute_type='int8'); return True
t('speech model for word timings (base.en)',model)
S={s['id']:s for s in json.load(open('reels/scripts.json'))}; q=[i for i in S if i.startswith('QQ')]; F=set(os.listdir('voices/fish'))
t('quant scripts',lambda:len(q)); t('quant reels with every voice clip',lambda:sum(all(f+'.mp3' in F for l in S[i]['lines'] for f in l['files']) for i in q)); t('quant reels with word timings',lambda:sum(os.path.exists(f'build/timing/{i}.json') for i in q))
t('answers checked by code',lambda:sh(f'{sys.executable} reels/checks/run.py').stdout.strip().splitlines()[-1]); t('scene check',lambda:'coin' in sh('node core/render.mjs check QQ27').stdout or sh('node core/render.mjs check QQ27').stdout.strip()[-60:])
t('can push to GitHub (dry run)',lambda:sh('git push --dry-run origin HEAD:reel-source').returncode==0)
print('\nAll good.' if not bad else f'\n{bad} to sort out.')
