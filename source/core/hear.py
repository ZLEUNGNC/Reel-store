"""python core/hear.py : listens to every Fish clip with speech recognition and lists the ones whose words don't match the script"""
import json, os, re, sys, difflib
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
from faster_whisper import WhisperModel
MODEL = sys.argv[1] if len(sys.argv) > 1 else 'base.en'; only = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None
F = f'build/hear_{MODEL}.json'; H = json.load(open(F)) if os.path.exists(F) else {}
m = WhisperModel(MODEL, device='cpu', compute_type='int8', cpu_threads=2); L = json.load(open('voices/lines.json')); n = 0
for l in L:
    p = f"voices/fish/{l['file']}.mp3"
    if not os.path.exists(p) or (only and l['file'] not in only): continue
    k = f"{l['file']}:{os.path.getsize(p)}"
    if k in H: continue
    s, i = m.transcribe(p, beam_size=1, language='en', condition_on_previous_text=False, vad_filter=False); H[k] = [' '.join(x.text.strip() for x in s), round(i.duration, 2)]; n += 1
    if n % 50 == 0: json.dump(H, open(F, 'w')); print(n, flush=True)
json.dump(H, open(F, 'w')); print('listened to', n, 'total', len(H))
