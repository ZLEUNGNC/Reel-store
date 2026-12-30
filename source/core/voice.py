"""Voice track + word timings.  python voice.py align | python voice.py build A01,A02 | all
align: finds when every word is spoken in each clip (cached).  build: trims, paces, joins -> build/voice/ID.wav, build/timing/ID.json"""
import json, os, re, subprocess, sys, glob, numpy as np, soundfile as sf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'voices'))
from build_lines import SAY, ALIAS, CROWD
SR = 48000; B = os.path.join(R, 'build')
for d in ('align', 'voice', 'timing', 'clips'): os.makedirs(os.path.join(B, d), exist_ok=True)
def clip(name):
    for d, p in (('fish', os.path.join(R, 'voices', 'fish', name + '.mp3')), ('fish', os.path.join(R, '..', 'voices', 'out', name + '.mp3')), ('kok', os.path.join(R, 'voices', 'kok', name + '.wav'))):
        if os.path.exists(p) and os.path.getsize(p) > 2000: return p, d
    return None, None
def load(p, af=None):
    a = subprocess.run(['ffmpeg', '-v', 'error', '-i', p] + (['-af', af] if af else []) + ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(a, np.float32).copy()
# display tokens and what is actually said for each
def tokens(text):
    out = []; pos = 0
    for m in list(re.finditer(r'\{([^|}]*)\|([^}]*)\}([^\s]*)', text)) + [None]:
        for w in text[pos:m.start() if m else len(text)].split(): out.append(([w], [w]))
        if m: out.append((m.group(1).split(), (m.group(2) + m.group(3)).split())); pos = m.end()
    res = []
    for spoken, shown in out:
        s = ' '.join(spoken).replace('*', '')
        for a, b in SAY: s = re.sub(a.replace(r'(?= has)', ''), b, s) if 'IT' not in a else re.sub(r'\bIT\b', 'I T', s)
        res.append((max(1, len(s.split())), shown))
    return res
def align_all():
    L = json.load(open(os.path.join(R, 'voices', 'lines.json'), encoding='utf-8')); n = 0
    L = [l for l in L if clip(l['file'])[0] and not os.path.exists(os.path.join(B, 'align', f"{clip(l['file'])[1]}_{l['file']}.json"))]
    if os.environ.get('ONLY'):   # ONLY=801,802 : just these reels' clips
        k = {f for q in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8')) if q['id'] in os.environ['ONLY'].split(',') for x in q['lines'] for f in x['files']}; L = [l for l in L if l['file'] in k]
    if not L: print('every clip already timed'); return
    from faster_whisper import WhisperModel; from faster_whisper.tokenizer import Tokenizer; from faster_whisper.audio import pad_or_trim
    m = WhisperModel('base.en', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('T') or min(8, os.cpu_count() or 2))); tk = Tokenizer(m.hf_tokenizer, False, task=None, language=None)
    for l in L:
        p, d = clip(l['file']);
        if not p: continue
        f = os.path.join(B, 'align', f"{d}_{l['file']}.json")
        if os.path.exists(f): continue
        a = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout; a = np.frombuffer(a, np.float32); dur = len(a) / 16000
        ft = m.feature_extractor(a); nf = ft.shape[-1]; enc = m.encode(pad_or_trim(ft, m.feature_extractor.nb_max_frames)); toks = tk.encode(' ' + l['text'])
        r = m.find_alignment(tk, [toks], enc, min(nf, 3000)); r = r[0] if r and isinstance(r[0], list) else r
        g = m.model.generate(enc, [list(tk.sot_sequence) + [tk.no_timestamps]], beam_size=1, max_length=120)[0].sequences_ids[0]; heard = tk.decode([q for q in g if q < tk.eot]).strip()   # what it sounds like, to catch bad clips
        W = []  # merge sub-tokens back to whitespace words
        for q in r:
            if q['word'].startswith(' ') or not W: W.append([q['word'].strip(), float(q['start']), float(q['end'])])
            else: W[-1][0] += q['word']; W[-1][2] = float(q['end'])
        json.dump({'dur': dur, 'w': W, 'n': len(l['text'].split()), 'heard': heard}, open(f, 'w')); n += 1
        if n % 10 == 0 or n == len(L): print(f'\r{n} of {len(L)} clips timed', end='', flush=True)
    print()
WPS = {'calm': 3.15, 'bro': 4.6, 'toff': 3.7, 'father': 3.0, 'cool': 3.3, 'deep': 2.7, 'grandpa': 2.9, 'rp': 3.55, 'mafia': 3.4, 'german': 3.35, 'germangirl': 3.4, 'southern': 3.4, 'priya': 3.55, 'liz': 3.6, 'cock': 3.6, 'jack': 3.6, 'mark': 3.5, 'pro': 3.5, 'ibra': 3.4, 'uncle': 3.4, 'frwoman': 3.5, 'frman': 3.5, 'frgirl': 3.6, 'miku': 3.7}
def stretch(x, rate, pitch):   # faster or slower without changing pitch; second filter is for ffmpeg builds without rubberband
    for af in (f'rubberband=tempo={rate:.4f}:pitch={pitch:.4f}:formant={"shifted" if pitch != 1 else "preserved"}', f'asetrate={SR * pitch:.0f},aresample={SR},atempo={rate / pitch:.4f}'):
        r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', af, '-f', 'f32le', '-ar', str(SR), '-'], input=x.astype(np.float32).tobytes(), capture_output=True).stdout
        if len(r) > 2000: return np.frombuffer(r, np.float32).copy()
    return x
def process(name, role, keep=.17, slow=False, aura=False, fast=False, lesson=False):   # lesson: the lesson series, every voice at one quicker pace (ZL 30 Dec 19:13: speed them up)   # fast: the teaser line at the end of a quant reel (ZL: brief and fast)   # aura: Renn reels, everyone a touch slower and calmer   # slow: question reels, whoever is talking
    """trim, shorten dead air, pace. returns audio, map(original time -> new time), align"""
    p, d = clip(name); al = json.load(open(os.path.join(B, 'align', f'{d}_{name}.json'))); a = load(p); pk = np.abs(a).max() + 1e-6
    if name.startswith('sung'): return a / (np.abs(a).max() + 1e-9) * .5, (lambda t: t), al
    h = 480; n = len(a) // h; e = np.sqrt((a[:n * h].reshape(n, h) ** 2).mean(1)) / pk; loud = e > .018; i = np.flatnonzero(loud)
    if len(i) == 0: return a, (lambda t: t), al
    s0, s1 = max(0, i[0] - 2), min(n, i[-1] + 6); segs = []; k = s0; q = s0
    while k < s1:   # keep speech, cap silences
        if not loud[k]:
            j = k
            while j < s1 and not loud[j]: j += 1
            L = (j - k) * h / SR; txt = al['w']; mid = (k + j) / 2 * h / SR; prev = next((w[0] for w in reversed(txt) if w[1] < mid), ''); mx = .34 if '...' in prev else .21 if re.search(r'[.?!]"?$', prev) else .13 if re.search(r'[,;:]$', prev) else .1
            if role in ('deep', 'grandpa'): mx *= 1.35
            if lesson: mx *= .7
            if role == 'calm': mx = .5 if re.search(r'[.?!]"?$', prev) else .24 if re.search(r'[,;:]$', prev) else .12   # question reels: room to think
            if slow and role != 'calm': mx = .42 if '...' in prev or re.search(r'[.?!]"?$', prev) else .19 if re.search(r'[,;:]$', prev) else .11
            if role == 'bro': mx = .55 if '...' in prev else .05   # one long breathless sentence, then a dead stop
            if L > mx + .03 and j < s1: half = int(mx / 2 * SR / h); segs.append((q, k + half)); q = j - (int(mx * SR / h) - half)
            k = j
        else: k += 1
    segs.append((q, s1)); out = []; mp = []; T = 0
    for a0, a1 in segs:
        c = a[a0 * h:a1 * h].copy(); f = min(96, len(c) // 4); c[:f] *= np.linspace(0, 1, f); c[-f:] *= np.linspace(1, 0, f); out.append(c); mp.append((a0 * h / SR, a1 * h / SR, T)); T += len(c) / SR
    x = np.concatenate(out); wps = al['n'] / T; tgt = 4.15 if lesson else WPS.get(role, 3.8) * (.92 if slow and role != 'calm' else 1) * (.86 if aura else 1); rate = float(np.clip(tgt * (1.3 if fast else 1) / wps, .8 if aura else .88 if role == 'calm' or slow else .94, 1.45 if fast else 1.38 if lesson else 1.32 if role == 'bro' else 1.2)) if al['n'] > 3 else (.9 if aura else float(np.clip(tgt / wps, .97, 1.08)))
    pitch = 1.0
    if role == 'kid': pitch = 1.30
    if role == 'toff': pitch = 1.17   # the same RP voice, a boarding school size smaller
    if role == 'father': pitch = .84
    if role == 'liznan': pitch, rate = .88, min(rate, 1.0)
    if d == 'kok' and role == 'deep': pitch = .88
    if d == 'kok' and role == 'mafia': pitch = .93
    if d == 'kok' and role == 'grandpa': pitch = .94
    if abs(rate - 1) > .015 or pitch != 1:
        y = stretch(x, rate, pitch); true = len(x) / max(1, len(y)); x = y
    else: true = 1.0
    def tm(t):
        for a0, a1, T0 in mp:
            if t < a0: return T0 / true
            if t <= a1: return (T0 + t - a0) / true
        return T / true
    rms = np.sqrt((x[np.abs(x) > .02 * np.abs(x).max()] ** 2).mean()) + 1e-6; x = x * (.12 / rms); x = np.tanh(x * 1.15) / 1.15; return x, tm, al
FX = {'phone': 'highpass=f=380,lowpass=f=3300,volume=1.5', 'radio': 'highpass=f=300,lowpass=f=4200,acrusher=level_in=1:level_out=1:bits=12:mode=log:aa=1,volume=1.2', 'hall': 'aecho=0.85:0.6:38|71|113:0.22|0.15|0.09', 'cave': 'aecho=0.8:0.7:60|130|210:0.35|0.25|0.16', 'trailer': 'equalizer=f=110:t=q:w=1:g=5,aecho=0.85:0.6:55|95|160:0.2|0.13|0.08', 'tannoy': 'highpass=f=350,lowpass=f=3600,aecho=0.8:0.6:90|180:0.35|0.2', 'boss': 'equalizer=f=120:t=q:w=1:g=6,aecho=0.8:0.6:25|50:0.35|0.2', 'far': 'lowpass=f=2600,aecho=0.8:0.5:45|90:0.25|0.15,volume=0.8'}
def fxd(x, f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', FX[f], '-ac', '1', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True).stdout; return np.frombuffer(r, np.float32).copy()
TEASED = {x['id'] for f in glob.glob(os.path.join(R, 'kit', 'short', 'b*', 'info.json')) for x in json.load(open(f, encoding='utf-8')) if x.get('tease')}; TEASED |= {i + 'H' for i in TEASED}   # (H: the same reel with a new hook and CTA)   # quant reels that end on a teaser line
def build(ids):
    S = {s['id']: s for s in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8'))}; M = json.load(open(os.path.join(B, 'meta.json'))) if os.path.exists(os.path.join(B, 'meta.json')) else {}
    for i in ids:
        s = S[i]; md = M.get(i, {}); fit_ = (md.get('gap') or {}).get('fit'); gap = {int(k): v for k, v in (md.get('gap') or {}).items() if k != 'fit'}; vfx = md.get('vfx') or {}; t = .1; U = []; parts = []; src = set()
        for k, l in enumerate(s['lines'], 1):
            role = s['voices'][l['who']]; gq = gap.get(k, 0); t = max(t, U[-1]['s'] + float(gq[1:])) if isinstance(gq, str) else t + gq; X = []; tmap = None   # '=6' starts this line six seconds after the last one began
            for j, f in enumerate(l['files']):
                x, tm, al = process(f, 'crowd' if role == 'crowd' else role, slow=i.startswith('QQ') and not (i in TEASED and k == len(s['lines'])), aura=i.startswith('RN'), fast=i in TEASED and k == len(s['lines']), lesson=i[:2] in ('LT', 'LR', 'LB') and role != 'crowd'); src.add(clip(f)[1])
                if j == 0: tmap, al0 = tm, al
                X.append(x)
            if len(X) > 1: n = max(map(len, X)) + 2400; y = np.zeros(n); rg = np.random.default_rng(k); [y.__setitem__(slice(o, o + len(x)), y[o:o + len(x)] + x * .5) for x, o in zip(X, [0] + [int(v) for v in rg.integers(200, 2000, len(X) - 1)])]; x = y
            else: x = X[0]
            if role == 'crowd' and re.match(r'\W*[Oo]{3,}h+', l['text']):   # a whole crowd going "ooooohhh": fifteen voices, held and drifting
                rg = np.random.default_rng(k); V = [stretch(q, r, p) for q in X for p, r in ((.86, .62), (1.0, .7), (1.13, .66))]; n = int(1.95 * SR); y = np.zeros(n)
                for v in V:
                    o = int(rg.integers(0, int(.22 * SR))); v = v[:n - o]; f = min(len(v) // 2, int(.35 * SR)); v = v.copy(); v[-f:] *= np.linspace(1, 0, f); y[o:o + len(v)] += v
                r_ = np.sqrt((y ** 2).mean()) + 1e-9; x = np.tanh(y * (.13 / r_)); x = fxd(x, 'hall')[:n]
            fx = vfx.get(str(k)) or vfx.get(l['who'])
            if fx: x = fxd(x, fx)
            W = al0['w']; tk = tokens(l['text']); out = []; c = 0
            for n, shown in tk:
                g = W[c:c + n] or [['', (W[-1][2] if W else 0), al0['dur']]]; a0, a1 = tmap(g[0][1]), tmap(g[-1][2]); c += n
                for z in range(len(shown)): out.append([a0 + (a1 - a0) * z / len(shown), a0 + (a1 - a0) * (z + 1) / len(shown)])
            d = len(x) / SR
            for z in range(len(out)): out[z][0] = max(0, min(out[z][0], d)); out[z][1] = min(d, max(out[z][1], out[z][0] + .05))
            for z in range(1, len(out)): out[z][0] = max(out[z][0], out[z - 1][0] + .03)
            h = SR // 30; e = [float(np.sqrt((x[q * h:(q + 1) * h] ** 2).mean())) for q in range(len(x) // h)]; mx = np.percentile(e, 95) + 1e-6 if e else 1; env = [round(min(1, v / mx), 2) for v in e]
            U.append({'s': round(t, 3), 'e': round(t + d, 3), 'w': [[round(t + a, 3), round(t + b, 3)] for a, b in out], 'env': env}); parts.append((t, x)); nx = s['lines'][k] if k < len(s['lines']) else None; t += d + (.05 if nx and nx['who'] != l['who'] else .07)
        if fit_:   # exact running time: spare seconds are shared out between the lines
            sp = fit_ - t - md.get('tail', .85)
            if sp > 0:
                for z, q in enumerate(U): o = sp * z / (len(U) - 1); q['s'] = round(q['s'] + o, 3); q['e'] = round(q['e'] + o, 3); q['w'] = [[round(a + o, 3), round(b + o, 3)] for a, b in q['w']]; parts[z] = (parts[z][0] + o, parts[z][1])
                t += sp
            else: print(i, f'WARNING: speech is {-sp:.1f}s too long for {fit_}s')
        dur = t + md.get('tail', .85); y = np.zeros(int(dur * SR) + 1)
        for a, x in parts: q = int(a * SR); y[q:q + len(x)] += x[:len(y) - q]
        sf.write(os.path.join(B, 'voice', i + '.wav'), y.astype(np.float32), SR, subtype='PCM_16'); json.dump({'dur': round(dur, 3), 'u': U, 'src': sorted(src)}, open(os.path.join(B, 'timing', i + '.json'), 'w'))
        w = sum(len(u['w']) for u in U); print(i, f'{dur:.1f}s', f'{w / (dur - 1):.2f} w/s', '+'.join(sorted(src)), flush=True)
if __name__ == '__main__':
    if sys.argv[1] == 'align': align_all()
    else: build([s['id'] for s in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8'))] if sys.argv[2] == 'all' else sys.argv[2].split(','))
