"""The teaser inside a quant reel's end card (ZL, 30 Dec; moved at 15:45 to sit after "And that's about it." and before
"Over 15,000 students..."): over its fast teaser line ("Next problem's already solved. Follow, or
you'll miss how."), the picture cuts to the NEXT reel's final working steps, sped up, no build-up, then a success hit: confetti,
the picture flashes brighter, a shake, and a SOLVED stamp. The sound is the reel's own, mixed again in the new order with one unbroken
music bed (ZL 30 Dec 19:13: the music jumped at the joins), plus a whoosh into the preview and a ding on SOLVED. The teaser line
is subtitled on a blurred box of the preview's own picture, laid over the next reel's sped-up captions (ZL 30 Dec 21:11, 21:19).

Which reels: kit/short/bN/info.json entries with "tease"; the next reel is the one after it in kit/weeks/chain.txt (posting
order), else the next number, and it waits until that one is drawn. core/make.py calls pending() after drawing, on the laptop.
  python3 kit/teaser.py DIR                 do every teased reel in DIR whose next reel is there too
  python3 kit/teaser.py DIR QQ501           just that one
  python3 kit/teaser.py test A.mp4 A.json B.mp4 B.json OUT.mp4   try it on any two finished reels and their timings
The untouched video is kept in DIR/_teaser_src/, so a redraw of either reel is picked up and the teaser is made again."""
import glob, json, os, re, shutil, subprocess, sys, threading
from concurrent.futures import ThreadPoolExecutor
import numpy as np
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'kit')); import fast   # full speed on Windows
W, H, FPS = 1080, 1920, 30
_tl = threading.local()   # make() notes per thread whether the sound was mixed again
JOBS = int(os.environ.get('TEASE_JOBS') or 3)   # previews made side by side on the laptop (ZL 30 Dec 22:51: faster)
SPEED = 3.5            # how much faster the next reel's working plays
HIT = .85              # seconds of success effect at the end
SANS = os.environ.get('VARY') == 'font'   # kit/vary.py, variation 6
FONT = os.path.join(R, 'core', 'fonts', 'Bricolage-800.ttf' if SANS else 'Anton.ttf'); CAPF = os.path.join(R, 'core', 'fonts', 'Bricolage-800.ttf' if SANS else 'lmroman10-bold.otf')

def chain():
    "teased reel -> the reel it teases"
    out, batches = {}, []
    for f in sorted(glob.glob(os.path.join(R, 'kit', 'short', 'b*', 'info.json')), key=lambda p: int(re.sub(r'\D', '', os.path.basename(os.path.dirname(p))) or 0)):
        batches.append(sorted(json.load(open(f, encoding='utf-8')), key=lambda x: int(re.sub(r'\D', '', x['id']))))
    flat = [x for b in batches for x in b]
    f = os.path.join(R, 'kit', 'weeks', 'chain.txt')   # the posting order wins over the numbers (the quant_uk reels QQ527-537 are slotted in between)
    order = [t for l in open(f, encoding='utf-8') if not l.startswith('#') for t in l.split()] if os.path.exists(f) else []
    after = dict(zip(order, order[1:])); placed = set(order); known = {x['id'] for x in flat}
    for k, x in enumerate(flat):
        if not x.get('tease'): continue
        if x['id'] in placed: n = after.get(x['id'])
        else: n = flat[k + 1]['id'] if k + 1 < len(flat) else None
        if n in known: out[x['id']] = n   # not written yet: no preview until it is
    return out

def lines(i):
    S = {s['id']: s for s in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8'))}
    return [l['text'] for l in S[i]['lines']]

def window(i, T):
    "the stretch of reel i that shows its last working steps: ends where the quip starts, long enough to fill T seconds when sped up"
    t = json.load(open(os.path.join(R, 'build', 'timing', f'{i}.json'))); L = lines(i); u = t['u']
    end = next(k for k, x in enumerate(L) if x.startswith("And that's about it")); quip = end - 1
    pause = next((k for k, x in enumerate(L) if x.startswith('Pause the video')), 1)
    b = u[quip]['s'] - .15; a = max(u[pause]['e'] + .3, b - SPEED * (T - HIT)); return a, b

def probe(p):
    j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', p], capture_output=True, text=True).stdout)
    v = next(s for s in j['streams'] if s['codec_type'] == 'video'); return float(j['format']['duration']), j['format'].get('tags', {})

def frames(p, a, b, n, vf):
    "n frames evenly from a..b of video p, through the ffmpeg filter vf (which sets the size)"
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', p, '-vf', f'fps={n / max(.01, b - a):.4f},{vf}', '-frames:v', str(n), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    w, h = [int(x) for x in re.findall(r'scale=(\d+):(\d+)', vf)[-1]]
    F = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3)
    if len(F) < n: F = np.concatenate([F, np.repeat(F[-1:], n - len(F), 0)])
    return F[:n]

def stream(p, a, b, n, vf, rate=True):   # rate=False: the video's own pictures from a on, none skipped or doubled
    "the same n frames as frames(), read one at a time, so a preview never holds all of them in memory (three run side by side)"
    w, h = [int(x) for x in re.findall(r'scale=(\d+):(\d+)', vf)[-1]]; sz = w * h * 3; last = np.zeros((h, w, 3), np.uint8); k = 0
    pr = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', p, '-vf', (f'fps={n / max(.01, b - a):.4f},' if rate else '') + vf, '-frames:v', str(n), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    try:
        while k < n:
            buf = pr.stdout.read(sz)
            if len(buf) < sz: break
            last = np.frombuffer(buf, np.uint8).reshape(h, w, 3); k += 1; yield last
    finally: pr.stdout.close(); pr.wait()
    for _ in range(n - k): yield last

def banner(text, size, fg, bg, pad=28):
    from PIL import Image, ImageDraw, ImageFont
    f = ImageFont.truetype(FONT, size); x0, y0, x1, y1 = f.getbbox(text); w, h = x1 - x0 + pad * 2, y1 - y0 + pad * 2
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im); d.rounded_rectangle([0, 0, w - 1, h - 1], radius=h // 3, fill=bg)
    d.text((pad - x0, pad - y0), text, font=f, fill=fg); return np.asarray(im).astype(np.float32) / 255

def blend(img, rgba, x, y, k=1.0):
    h, w = rgba.shape[:2]; x, y = int(x), int(y); x0, y0 = max(0, x), max(0, y); x1, y1 = min(img.shape[1], x + w), min(img.shape[0], y + h)
    if x1 <= x0 or y1 <= y0: return
    s = rgba[y0 - y:y1 - y, x0 - x:x1 - x]; al = s[..., 3:4] * k
    img[y0:y1, x0:x1] = img[y0:y1, x0:x1] * (1 - al) + s[..., :3] * 255 * al

class Confetti:
    COLS = np.array([[255, 210, 63], [47, 91, 255], [233, 51, 81], [46, 204, 113], [255, 255, 255], [155, 89, 255], [255, 140, 26]], np.float32)
    def __init__(s, t0, n=340, seed=7):
        r = np.random.default_rng(seed); s.t0 = t0; side = r.integers(0, 2, n)
        s.x0 = np.where(side, W * .97, W * .03) + r.normal(0, 25, n); s.y0 = H * .93 + r.normal(0, 30, n)
        ang = np.radians(np.where(side, 180 - r.uniform(55, 80, n), r.uniform(55, 80, n))); sp = r.uniform(1700, 3000, n)
        s.vx, s.vy = np.cos(ang) * sp, -np.sin(ang) * sp; s.c = s.COLS[r.integers(0, len(s.COLS), n)]
        s.w, s.h = r.uniform(20, 36, n), r.uniform(11, 19, n); s.spin = r.uniform(5, 14, n); s.ph = r.uniform(0, 6.3, n)
    def draw(s, img, t):
        dt = t - s.t0
        if dt <= 0: return
        drag = np.exp(-1.6 * dt); x = s.x0 + s.vx * (1 - drag) / 1.6; y = s.y0 + s.vy * (1 - drag) / 1.6 + 900 * dt * dt
        fl = np.abs(np.sin(s.spin * dt + s.ph))
        for k in range(len(x)):
            w = max(2, int(s.w[k] * (.25 + .75 * fl[k]))); h = int(s.h[k]); xi, yi = int(x[k]), int(y[k])
            if -30 < xi < W + 30 and -30 < yi < H + 30: img[max(0, yi):max(0, yi + h), max(0, xi):max(0, xi + w)] = s.c[k]

PIP = .84                 # the next reel plays a little smaller, framed, so it reads as a different reel
CAPS = (1474, 1612)       # where a quant reel's own captions sit (y 1540, plates 1484-1604), in its own pixels

def said(i, t, cut):
    "the teaser line (reel i's last line) as shown words with their times in the preview's own seconds: [(word, start, end)]"
    if not i: return None
    w = t['u'][-1]['w']; out = []; k = 0
    for tok in re.findall(r'(?:\{[^}]*\}|[^\s{])+', lines(i)[-1]):
        spoken = re.sub(r'\{([^|}]*)\|[^}]*\}', r'\1', tok); shown = re.sub(r'\{[^|}]*\|([^}]*)\}', r'\1', tok).replace('*', '')
        n = max(1, len(spoken.split()))
        if k >= len(w): break
        a, e = w[k][0], w[min(k + n, len(w)) - 1][1]; k += n
        out += [(p, a - cut, e - cut) for p in shown.split()]
    return out or None

class Subs:
    """what is being said during the preview (ZL 30 Dec 21:11, 21:19): the next reel's own sped-up captions are covered by a box of
    the same picture, blurred, and the teaser line is written on it in the reel's caption look (Latin Modern bold, white, soft dark
    shadow, each word dim until it is spoken). One sentence at a time, split in two if it won't fit on one line"""
    def __init__(s, words, T, bw, bh, size=54):
        from PIL import Image, ImageDraw, ImageFilter, ImageFont
        maxw = bw - 56; font = lambda z: ImageFont.truetype(CAPF, z)
        f = font(size); sp = f.getlength(' ') * 1.05; wid = lambda c: sum(f.getlength(x[0]) for x in c) + sp * (len(c) - 1)
        def fit(c):
            if wid(c) <= maxw or len(c) == 1: return [c]
            j = min(range(1, len(c)), key=lambda j: max(wid(c[:j]), wid(c[j:]))); return fit(c[:j]) + fit(c[j:])
        sent, cur = [], []
        for x in words:
            cur.append(x)
            if re.search(r'[.?!]["”]?$', x[0]): sent.append(cur); cur = []
        if cur: sent.append(cur)
        chunks = [p for c in sent for p in fit(c)]; s.ch = []
        for n, c in enumerate(chunks):
            z = size
            while z > 30 and sum(font(z).getlength(x[0]) for x in c) + font(z).getlength(' ') * 1.05 * (len(c) - 1) > maxw: z -= 2
            fz = font(z); spz = fz.getlength(' ') * 1.05; x = bw / 2 - (sum(fz.getlength(q[0]) for q in c) + spz * (len(c) - 1)) / 2; masks = []
            for q in c:
                im = Image.new('L', (bw, bh), 0); ImageDraw.Draw(im).text((x, bh / 2 + 2), q[0], font=fz, fill=255, anchor='lm')
                masks.append(np.asarray(im).astype(np.float32) / 255); x += fz.getlength(q[0]) + spz
            allm = Image.fromarray((np.clip(sum(masks), 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(7))
            sh = np.minimum(1, np.asarray(allm).astype(np.float32) / 255 * 1.9)
            end = chunks[n + 1][0][1] - .02 if n + 1 < len(chunks) else T + 1
            s.ch.append((c[0][1] - .04, end, [q[1] for q in c], masks, sh))
        r = 26; yy, xx = np.mgrid[0:bh, 0:bw].astype(np.float32)                       # the box: rounded corners, soft 1.5 px edge
        dx_ = np.maximum(0, np.maximum(r - xx, xx - (bw - 1 - r))); dy_ = np.maximum(0, np.maximum(r - yy, yy - (bh - 1 - r)))
        s.round = np.clip((r - np.hypot(dx_, dy_)) / 1.5 + .5, 0, 1)[..., None]; s.bw, s.bh = bw, bh
    def draw(s, img, x0, y0, t):
        "the blurred box over the old captions, always (from the first frame), and the current words on it"
        from PIL import Image, ImageFilter
        reg = img[y0:y0 + s.bh, x0:x0 + s.bw]
        if reg.shape[:2] != (s.bh, s.bw): return
        wy = np.linspace(0, 1, s.bh, dtype=np.float32)[:, None, None]                    # rebuilt from the picture just above and below the old
        fill = reg[:5].mean(0)[None] * (1 - wy) + reg[-5:].mean(0)[None] * wy           # captions, so no trace of their words is left
        small = Image.fromarray(np.clip(fill, 0, 255).astype(np.uint8)).resize((s.bw // 8, s.bh // 8), Image.BILINEAR).filter(ImageFilter.GaussianBlur(2))
        blur = np.asarray(small.resize((s.bw, s.bh), Image.BICUBIC)).astype(np.float32) * .55
        reg[:] = reg * (1 - s.round) + blur * s.round
        for a, e, starts, masks, sh in s.ch:
            if not a <= t < e: continue
            k = min(1, max(0, (t - a) / .14)); m = sh * k * .9
            reg[:] = reg * (1 - m[..., None]) + np.array([3, 5, 12], np.float32) * m[..., None]
            al = sum(mk * (k * (.36 + .64 * min(1, max(0, (t - st + .05) / .12)))) for mk, st in zip(masks, starts))
            reg[:] = reg * (1 - al[..., None]) + 255 * al[..., None]

def tease_clip(nxt_mp4, a, b, T, words=None):
    "T seconds of picture, frame by frame: the next reel's a..b sped up to T - HIT, then the success hit on its last frame"
    n_run = max(1, int(round((T - HIT) * FPS))); n = int(round(T * FPS))
    fw, fh = int(W * PIP) // 2 * 2, int(H * PIP) // 2 * 2; bw, bh = int(W * 1.06) // 2 * 2, int(H * 1.06) // 2 * 2
    from PIL import Image
    fgs = stream(nxt_mp4, a, b, n_run, f'scale={fw}:{fh}'); bgs = stream(nxt_mp4, a, b, n_run, 'scale=270:480,boxblur=10:2')   # the blurred one small, enlarged per frame
    fx, fy = (W - fw) // 2, H - fh - 90; ox, oy = (bw - W) // 2, (bh - H) // 2
    top = banner('NEXT PROBLEM', 96, (255, 255, 255, 255), (20, 22, 38, 240), 30); stamp = banner('SOLVED', 160, (255, 255, 255, 255), (35, 170, 85, 245), 44)
    conf = Confetti((T - HIT) - .05); cy0, cy1 = int(CAPS[0] * PIP), int(CAPS[1] * PIP); sub = Subs(words, T, fw - 24, cy1 - cy0) if words else None
    for f in range(n):
        t = f / FPS; j = min(f, n_run - 1); dt = t - (T - HIT); k = max(0., dt)
        if f < n_run: fgj = next(fgs); bgj = np.asarray(Image.fromarray(next(bgs)).resize((bw, bh), Image.BICUBIC))
        amp = 30 * np.exp(-5 * k) if dt > 0 else 0       # shake, dying away
        dx, dy = int(amp * np.sin(k * 61)), int(amp * np.cos(k * 47))
        fr = bgj[oy + dy:oy + dy + H, ox + dx:ox + dx + W].astype(np.float32) * .45      # the same picture, blurred and dark, behind
        y0, x0 = fy + dy, fx + dx
        fr[y0 - 8:y0 + fh + 8, x0 - 8:x0 + fw + 8] = 255                                  # white frame round the next reel
        fr[y0:y0 + fh, x0:x0 + fw] = fgj
        if sub: sub.draw(fr, x0 + 12, y0 + cy0, t)                                      # covers the next reel's own captions
        if dt > 0: fr = fr * (1 + .45 * np.exp(-4 * k)) + 60 * np.exp(-6 * k)            # flash brighter, settle
        blend(fr, top, (W - top.shape[1]) / 2 + dx, 70 + dy - (1 - min(1, t / .18)) * 300)
        conf.draw(fr, t)
        if dt > 0: blend(fr, stamp, (W - stamp.shape[1]) / 2, H * .5 - stamp.shape[0] / 2, min(1, k / .12))
        yield np.clip(fr, 0, 255).astype(np.uint8)

def quiet(mp4, a, b):
    "the quietest moment of mp4's sound between a and b seconds (60 ms windows): a safe place to cut between two sentences"
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{a:.3f}', '-t', f'{max(.06, b - a):.3f}', '-i', mp4, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(float); e = (x[:len(x) // 160 * 160].reshape(-1, 160) ** 2).mean(1)
    if len(e) < 6: return (a + b) / 2
    e = np.convolve(e, np.ones(6) / 6, 'valid'); return a + (int(np.argmin(e)) + 3) * .01

def split_at(i, t, mp4):
    "(c1, c3): seconds where the end-card line's first sentence (\"And that's about it.\") ends, and where the rest (\"Over 15,000 students...\") starts"
    L = lines(i); k = next((n for n, x in enumerate(L) if x.startswith("And that's about it")), None)
    if k is None or k >= len(t['u']): return None
    said = re.sub(r'\{([^|}]*)\|[^}]*\}', r'\1', L[k]).replace('*', ''); first = re.split(r'(?<=[.?!])\s', said, maxsplit=1)[0]
    n = len(first.split()); w = t['u'][k]['w']
    if n >= len(w): return None
    c1 = quiet(mp4, w[n - 1][0] + .12, w[n][0] + .04)        # whisper often stretches the last word over the pause
    return c1, quiet(mp4, max(c1 + .02, w[n][0] - .3), w[n][0] + .02)   # ...and back in just before "Over", so the old caption barely shows

FADE, HOLD = .03, .6      # tiny sound fades at each join; the end card holds this long after the last word
def remix(i, segs, dur, extra, hold=None):
    """the reel's sound mixed again from its voice track and effects, cut into segs, with one unbroken music bed under it (core/sound.py).
    None if the voice track or the cues are missing or don't match the video, so make() falls back to cutting the finished sound"""
    try:
        sys.path.insert(0, os.path.join(R, 'core')); import sound
        voice, tj, cues = (os.path.join(R, 'build', *p) for p in (('voice', f'{i}.wav'), ('timing', f'{i}.json'), ('tmp', f'{i}.json')))
        if not os.path.exists(voice): subprocess.run([sys.executable, 'core/voice.py', 'build', i], cwd=R, check=True, capture_output=True)
        if not os.path.exists(cues) or os.path.getmtime(cues) < os.path.getmtime(tj):
            c = subprocess.run(['node', 'core/render.mjs', 'cues', i], cwd=R, check=True, capture_output=True, text=True, encoding='utf-8').stdout; open(cues, 'w', encoding='utf-8').write(c)
        if abs(json.load(open(cues, encoding='utf-8'))['dur'] - dur) > .15: return None
        out = os.path.join(R, 'build', 'tmp', f'{i}.{"teaser" if hold is None else "cut"}{os.environ.get("VTAG", "")}.wav'); sound.mix(i, cues, out, arrange=(segs, HOLD if hold is None else hold, extra)); return out
    except Exception as e: print('teaser: could not mix the sound again for', i, '-', str(e)[-200:], flush=True); return None
def avcc(p):
    "the H.264 settings box of an mp4: two files join without encoding again only if theirs are the same"
    for tail in (False, True):
        with open(p, 'rb') as f:
            if tail: f.seek(max(0, os.path.getsize(p) - 8_000_000))
            d = f.read(8_000_000)
        i = d.find(b'avcC')
        if i >= 4: return d[i - 4:i - 4 + int.from_bytes(d[i - 4:i], 'big')]
    return None

def encoder(mp4, rid):
    "the settings the reel was saved with (gpu/draw.mjs: NVENC on the laptop, x264 elsewhere), so a new end can join it unchanged"
    with open(mp4, 'rb') as f: d = f.read(4_000_000)
    if b'x264 - core' in d: return ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p']
    D = json.load(open(os.path.join(R, 'build', 'timing', f'{rid}.json')))['dur']; CAP = min(60000, int(88e6 * 8 / D / 1000 - 270))
    return ['-c:v', 'h264_nvenc', '-preset', os.environ.get('PRESET') or 'p6', '-tune', 'hq', '-rc', 'vbr', '-cq', os.environ.get('CQ') or '23', '-b:v', '0', '-maxrate', f'{CAP}k',
            '-bufsize', f'{CAP * 2}k', '-spatial-aq', '1', '-temporal-aq', '1', '-rc-lookahead', '20', '-bf', '3', '-profile:v', 'high', '-pix_fmt', 'yuv420p']

def end_only(mp4, rid, c1, c3, cut, raw, clip, wav, tot, out):
    """ZL 30 Dec 23:07: encode only the end again. The reel up to its last keyframe before the preview is copied exactly as drawn; from
    there (the last few seconds before "And that's about it.", the preview, the CTA) is encoded with the reel's own settings and the two
    are joined. Returns False, having used nothing of clip, when that can't be done safely (then the whole reel is encoded, as before)"""
    keys = [float(x.split(',')[0]) for x in subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-skip_frame', 'nokey', '-show_entries', 'frame=pts_time', '-of', 'csv=p=0', mp4],
                                             capture_output=True, text=True).stdout.split() if x.split(',')[0].strip()]
    K = max([k for k in keys if k <= c1 - .02] or [0])
    if K < 1: return False
    enc = encoder(mp4, rid); tmp = [out + x for x in ('.probe.mp4', '.head.mp4', '.end.mp4', '.list.txt')]
    try:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp4, '-frames:v', '1', '-an', *enc, tmp[0]], capture_output=True)
        if r.returncode or avcc(tmp[0]) != avcc(mp4) or avcc(mp4) is None: return False      # this computer can't save it the same way
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp4, '-map', '0:v:0', '-c', 'copy', '-frames:v', str(round(K * FPS)), tmp[1]], check=True)
        fc = (f'[0:v]split=2[va][vb];[va]trim={K:.4f}:{c1:.3f},setpts=PTS-STARTPTS,format=yuv420p[v1];[1:v]format=yuv420p[v2];'
              f'[vb]trim={c3:.3f}:{cut:.3f},setpts=PTS-STARTPTS,format=yuv420p,tpad=stop_mode=clone:stop_duration={HOLD}[v3];[v1][v2][v3]concat=n=3:v=1:a=0[v]')
        cmd = ['ffmpeg', '-v', 'error', '-y', '-i', mp4, *raw, '-filter_complex', fc, '-map', '[v]', '-an', *enc, tmp[2]]
        pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        try:
            for fr in clip: pr.stdin.write(fr.tobytes())
        except BrokenPipeError: pass
        finally: pr.stdin.close()
        if pr.wait(): raise subprocess.CalledProcessError(pr.returncode, cmd)
        if avcc(tmp[2]) != avcc(tmp[1]): raise RuntimeError('the new end was saved differently')
        open(tmp[3], 'w').write(f"file '{os.path.abspath(tmp[1])}'\nfile '{os.path.abspath(tmp[2])}'\n".replace('\\', '/'))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', tmp[3], '-i', wav, '-i', mp4, '-map', '0:v', '-map', '1:a', '-map_metadata', '2', '-c:v', 'copy',
                        '-c:a', 'aac', '-b:a', '256k', '-frames:v', str(round(tot * FPS)), '-t', f'{tot:.3f}', '-metadata', 'comment=teased', '-movflags', '+faststart', out], check=True)
        n = int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip() or 0)
        if abs(n - tot * FPS) > 3: raise RuntimeError(f'{n} pictures where {tot * FPS:.0f} were expected')
        return True
    finally:
        for x in tmp:
            try: os.remove(x)
            except OSError: pass

def cuts(mp4, t, rid, dur):
    "where make() cuts reel rid: (end of \"And that's about it.\", start of the CTA, end of the CTA), the first two None when there is no place to split"
    c1, c3 = (split_at(rid, t, mp4) if rid else None) or (None, None); cut = max(0, t['u'][-1]['s'] - .12)
    if c1 is not None: cut = quiet(mp4, max(c3 + .5, t['u'][-2]['w'][-1][0] + .12), t['u'][-1]['s'] + .04)   # between the CTA and the teaser line
    return c1, c3, cut
def arranged(rid, c1, c3, cut, dur): T = dur - cut; return remix(rid, [(0, c1), (cut, dur), (c3, cut)], dur, [{'n': 'whoosh', 't': c1 - .06, 'g': .9}, {'n': 'ding', 't': c1 + T - HIT, 'g': .9}])
def sound(mp4, tjson, rid):
    "only the sound make() would give the reel (kit/vary.py number 5: other music under the same picture). None if there is no place to split or nothing to mix from"
    t = json.load(open(tjson)); dur, _ = probe(mp4); c1, c3, cut = cuts(mp4, t, rid, dur); return arranged(rid, c1, c3, cut, dur) if c1 is not None and 0 < c1 <= c3 < cut else None
def shown(done, c1, n):
    "the n pictures of the preview out of a finished reel that was cut in the same places"
    a = int(np.ceil(round(c1, 3) * FPS - 1e-6)); yield from stream(done, (a - .5) / FPS, (a + n - .5) / FPS, n, f'scale={W}:{H}', rate=False)

def make(mp4, tjson, nxt_mp4, nxt_window, out, rid=None, done=None):
    """write out: the reel with the teaser inside its end card (ZL, 30 Dec 15:45): "And that's about it." -> the next reel
    sped up, over the teaser line -> "Over 15,000 students use simplytk.com... Comment SimplyTK for the link." on the end card.
    nxt_window = (a, b) seconds in nxt_mp4. done: the same reel finished before, whose preview is used again (its mirrored version, kit/vary.py). Without a place to split, the teaser goes at the very end, as before."""
    t = json.load(open(tjson)); dur, _ = probe(mp4); _tl.mixed = False; _tl.fast = False; c1, c3, cut = cuts(mp4, t, rid, dur); T = dur - cut
    pics = lambda: shown(done, c1, int(round(T * FPS))) if done and c1 is not None else tease_clip(nxt_mp4, nxt_window[0], nxt_window[1], T, said(rid, t, cut))
    clip = pics()
    enc = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-metadata', 'comment=teased']
    raw = ['-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-']
    if c1 is None or not 0 < c1 <= c3 < cut:
        cmd = ['ffmpeg', '-v', 'error', '-y', '-i', mp4, *raw, '-filter_complex', f'[0:v]trim=0:{cut:.3f},setpts=PTS-STARTPTS,format=yuv420p[h];[1:v]format=yuv420p[t];[h][t]concat=n=2:v=1:a=0[v]',
               '-map', '[v]', '-map', '0:a', *enc, '-c:a', 'copy', '-shortest', out]
    else:
        af = lambda a, b, fin, fout: f'atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS' + (f',afade=t=in:d={FADE}' if fin else '') + (f',afade=t=out:st={max(0, b - a - FADE):.3f}:d={FADE}' if fout else '')
        tot = dur - (c3 - c1) + HOLD
        fc = (f'[0:v]split=2[va][vb];[va]trim=0:{c1:.3f},setpts=PTS-STARTPTS,format=yuv420p[v1];[1:v]format=yuv420p[v2];'
              f'[vb]trim={c3:.3f}:{cut:.3f},setpts=PTS-STARTPTS,format=yuv420p,tpad=stop_mode=clone:stop_duration={HOLD}[v3];[v1][v2][v3]concat=n=3:v=1:a=0[v]')
        wav = arranged(rid, c1, c3, cut, dur) if rid else None
        _tl.mixed = bool(wav)
        if wav:   # the reel's own sound, mixed again in the new order: music runs on under the preview and the CTA (ZL 30 Dec 19:13)
            try:
                if end_only(mp4, rid, c1, c3, cut, raw, clip, wav, tot, out): _tl.fast = True; return T
            except Exception as e: print('teaser: whole reel encoded instead for', rid, '-', str(e)[-200:], flush=True); clip = pics()
            cmd = ['ffmpeg', '-v', 'error', '-y', '-i', mp4, *raw, '-i', wav, '-filter_complex', fc, '-map', '[v]', '-map', '2:a', *enc, '-c:a', 'aac', '-b:a', '256k', '-t', f'{tot:.3f}', out]
        else:     # no voice track to mix from: cut the finished sound instead (the music jumps at the joins)
            fc += (f';[0:a]asplit=3[aa][ab][ac];[aa]{af(0, c1, 0, 1)}[a1];[ab]{af(cut, dur, 1, 1)}[a2];[ac]{af(c3, cut, 1, 0)}[a3];'
                   f'[a1][a2][a3]concat=n=3:v=0:a=1,apad=whole_dur={tot:.3f},afade=t=out:st={tot - HOLD - .2:.3f}:d={HOLD + .2:.3f}[a]')
            cmd = ['ffmpeg', '-v', 'error', '-y', '-i', mp4, *raw, '-filter_complex', fc, '-map', '[v]', '-map', '[a]', *enc, '-c:a', 'aac', '-b:a', '192k', '-t', f'{tot:.3f}', out]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    try:
        for fr in clip: pr.stdin.write(fr.tobytes())
    except BrokenPipeError: pass
    finally: pr.stdin.close()
    if pr.wait(): raise subprocess.CalledProcessError(pr.returncode, cmd)
    return T

def pending(d, only=None):
    "every teased reel in folder d whose next reel is drawn; keeps the untouched one in d/_teaser_src and redoes it if either changes"
    src = os.path.join(d, '_teaser_src'); os.makedirs(src, exist_ok=True); done = []; jobs = []
    def find(i): return next(iter(sorted(glob.glob(os.path.join(d, f'{i}-*.mp4')))), None)
    for n, m in chain().items():
        if only and n not in only: continue
        a, b = find(n), find(m)
        if not a or not b: continue
        keep = os.path.join(src, os.path.basename(a)); rec = keep + '.json'
        if probe(a)[1].get('comment') != 'teased': shutil.copy2(a, keep)                        # a fresh draw: keep it as the source
        elif not os.path.exists(keep): continue
        stamp = {'v': 6, 'src': os.path.getmtime(keep), 'next': os.path.getmtime(b if probe(b)[1].get('comment') != 'teased' else os.path.join(src, os.path.basename(b)))}
        old = json.load(open(rec)) if os.path.exists(rec) else {}
        if os.path.exists(a) and {k: old.get(k) for k in stamp} == stamp: continue
        nb = b if probe(b)[1].get('comment') != 'teased' else os.path.join(src, os.path.basename(b))   # the next reel's own picture, not its teaser
        T = probe(keep)[0] - json.load(open(os.path.join(R, 'build', 'timing', f'{n}.json')))['u'][-1]['s'] + .12
        if not 1.5 < T < 9: done.append(f'{n}: SKIPPED, its last line is {T:.1f}s from the end (timings and video differ?)'); continue
        jobs.append((n, m, a, keep, nb, stamp, rec, T))
    def one(job):
        n, m, a, keep, nb, stamp, rec, T = job
        try:
            tl = make(keep, os.path.join(R, 'build', 'timing', f'{n}.json'), nb, window(m, T), a + '.part.mp4', n)
            os.replace(a + '.part.mp4', a); json.dump({**stamp, 'mixed': getattr(_tl, 'mixed', False)}, open(rec, 'w')); return f'{n} -> {m} ({tl:.1f}s)'
        except Exception as e: return f'{n}: FAILED {str(e)[-200:]}'
    with ThreadPoolExecutor(max(1, JOBS)) as ex: done += list(ex.map(one, jobs))
    return done

if __name__ == '__main__':
    if sys.argv[1] == 'test':
        A, AJ, B, BJ, OUT = sys.argv[2:7]; t = json.load(open(AJ)); dur, _ = probe(A); T = dur - t['u'][-1]['s'] + .12
        tb = json.load(open(BJ)); u = tb['u']; b = u[-2]['s'] - .15; a = max(u[2]['e'], b - SPEED * (T - HIT))
        print('teaser', round(T, 2), 's, next reel', round(a, 1), 'to', round(b, 1)); make(A, AJ, B, (a, b), OUT); print('wrote', OUT)
    else:
        for x in pending(sys.argv[1], set(sys.argv[2:]) or None): print('teaser:', x)
