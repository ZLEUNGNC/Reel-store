"""Look at finished videos without watching them:  python core/look.py finished/QQ35-fastest-riders-35.mp4 ...
For each one: length, loudness (should be about -14), what is said in the last 19 seconds, and build/tmp/look-ID.jpg with one picture for every line that is spoken.
python core/look.py --loop finished/334-only-1-percent-can-pause.mp4   how big the jump from the last frame to the first is, next to the jumps either side of it"""
import json, os, subprocess, sys, numpy as np; from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.makedirs(f'{R}/build/tmp', exist_ok=True); raw = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', *a], capture_output=True).stdout
if '--loop' in sys.argv:
    for f in [a for a in sys.argv[1:] if a != '--loop']:
        a = np.frombuffer(raw('-i', f, '-vf', 'scale=270:480', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'), np.uint8).reshape(-1, 480, 270, 3).astype(np.int16); n = len(a); d = [abs(a[(i + 1) % n] - a[i]).mean() for i in range(n)]; print(os.path.basename(f), n, 'frames. Last to first:', round(d[-1], 2), ' either side:', [round(float(x), 2) for x in d[-4:-1] + d[:3]])
    sys.exit()
from faster_whisper import WhisperModel
m = WhisperModel('base.en', device='cpu', compute_type='int8', cpu_threads=min(8, os.cpu_count() or 2))
for f in sys.argv[1:]:
    i = os.path.basename(f).split('-')[0]; T = json.load(open(f'{R}/build/timing/{i}.json')); U = T['u']; d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout); ims = []
    for u in U: r = raw('-ss', f"{min(d - .2, d - T['dur'] + (u['s'] + u['e']) / 2 if u is U[-1] or u is U[-2] else d / T['dur'] * (u['s'] + u['e']) / 2):.2f}", '-i', f, '-frames:v', '1', '-vf', 'scale=216:384', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'); ims.append(Image.frombytes('RGB', (216, 384), r))
    c = 9; o = Image.new('RGB', (216 * c, 384 * -(-len(ims) // c))); [o.paste(x, (216 * (k % c), 384 * (k // c))) for k, x in enumerate(ims)]; o.save(f'{R}/build/tmp/look-{i}.jpg', quality=88)
    l = subprocess.run(['ffmpeg', '-nostats', '-i', f, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; l = json.loads(l[l.rindex('{'):]); a = np.frombuffer(raw('-sseof', '-19', '-i', f, '-ar', '16000', '-ac', '1', '-f', 'f32le', '-'), np.float32)
    s, _ = m.transcribe(a, beam_size=1); print(i, round(d, 1), 's', l['input_i'], 'LUFS |', ' '.join(x.text.strip() for x in s), flush=True)
