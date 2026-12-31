"""The laptop checks its own work (ZL 30 Dec 22:43: the checks took a large part of the time). core/make.py runs this after every job
on the videos that job made or changed, and writes into <finished>/_check/:
  latest.txt          the newest report's name, then the report itself: one line per video (size, frame rate, sound against picture,
                      length, under 99 MB) like kit/vid.py
  <stamp>-N.jpg       picture sheets, ten videos each: one row per video, six moments (for a quant reel with a preview, the last
                      one is in the middle of its preview)
So the cloud reads about 1 MB to check a job, and only pulls the videos (from _stage, copied automatically) to put them on GitHub.
  python3 kit/check.py DIR ID...      check those videos in DIR by hand"""
import glob, json, os, re, subprocess, sys, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TW, TH, PER = 180, 320, 10

def lofi():
    p = os.path.join(R, 'reels', 'lofi.txt')
    return {l.strip() for l in open(p, encoding='utf-8') if l.strip() and not l.startswith('#')} if os.path.exists(p) else set()

def probe(p):
    j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', p], capture_output=True, text=True).stdout or '{}')
    return j

def line(i, p, LO):
    "the same checks as kit/vid.py, for one video"
    j = probe(p); st = j.get('streams', []); v = [x for x in st if x['codec_type'] == 'video']; a = [x for x in st if x['codec_type'] == 'audio']
    if not v or not a: return f'{i} MISSING video {len(v)} sound {len(a)}', 0, False
    v = v[0]; dv = float(v.get('duration') or j['format']['duration']); da = float(a[0].get('duration') or dv); b = []
    if (v['width'], v['height']) != ((540, 960) if i in LO else (1080, 1920)): b.append(f"{v['width']}x{v['height']}")
    if v['r_frame_rate'] not in (['15/1'] if i in LO else ['30/1', '33/1'] if i.endswith('-2-speed') else ['30/1']): b.append(v['r_frame_rate'])
    if v.get('pix_fmt') != 'yuv420p': b.append(str(v.get('pix_fmt')))
    if abs(dv - da) > .15: b.append(f'picture {dv:.2f}s sound {da:.2f}s')
    if not (27 if i.endswith('-2-speed') else 30) < dv < 120: b.append(f'{dv:.0f}s long')
    if os.path.getsize(p) > 99e6: b.append('over 99 MB')
    teased = j.get('format', {}).get('tags', {}).get('comment') == 'teased'
    return f"{i} {dv:.1f}s {os.path.getsize(p) / 1e6:.0f}MB{' teased' if teased else ''} " + (' | '.join(b) or 'ok'), dv, teased

def preview_at(i, dur):
    "a moment in the middle of a quant reel's preview: the teaser line's middle word, moved to where the preview sits in the end card"
    try:
        u = json.load(open(os.path.join(R, 'build', 'timing', f'{i}.json')))['u']; w = u[-1]['w']; c1 = u[-2]['w'][3][1] + .1
        return min(dur - .5, c1 + (w[len(w) // 2][0] - u[-1]['s']) + .3)
    except Exception: return dur * .93

def check(d, files, stamp=None):
    "files: {id: path}. Writes the report and sheets into d/_check and returns the report lines"
    from PIL import Image, ImageDraw
    out = os.path.join(d, '_check'); os.makedirs(out, exist_ok=True); stamp = stamp or time.strftime('%Y%m%d-%H%M%S')
    LO = lofi(); rows = []; rep = []
    for i in sorted(files):
        try: l, dur, teased = line(i, files[i], LO)
        except Exception as e: l, dur, teased = f'{i} COULD NOT READ {str(e)[-120:]}', 0, False
        rep.append(l); rows.append((i, files[i], dur, teased))
    tmp = os.path.join(out, '_f.jpg'); sheets = []
    for k in range(0, len(rows), PER):
        part = rows[k:k + PER]; im = Image.new('RGB', (TW * 6, (TH + 22) * len(part)), 'white'); dr = ImageDraw.Draw(im)
        for n, (i, p, dur, teased) in enumerate(part):
            dr.text((4, n * (TH + 22) + 4), i + ('   (last picture: its preview)' if teased else ''), fill='black')
            if not dur: continue
            for m, t in enumerate([dur * f for f in (.04, .22, .42, .62, .82)] + [preview_at(i, dur) if teased else dur * .97]):
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', p, '-frames:v', '1', '-vf', f'scale={TW}:{TH}', tmp])
                if os.path.exists(tmp): im.paste(Image.open(tmp).convert('RGB'), (m * TW, n * (TH + 22) + 22)); os.remove(tmp)
        name = f'{stamp}-{k // PER + 1}.jpg'; im.save(os.path.join(out, name), quality=82); sheets.append(name)
    txt = f'{stamp}.txt'; open(os.path.join(out, txt), 'w', encoding='utf-8').write('\n'.join(rep) + '\n')
    open(os.path.join(out, 'latest.txt'), 'w', encoding='utf-8').write(f'report {txt}\nsheets {" ".join(sheets)}\n\n' + '\n'.join(rep) + '\n')
    for f in os.listdir(out):   # a week of reports is plenty
        q = os.path.join(out, f)
        if f != 'latest.txt' and time.time() - os.path.getmtime(q) > 7 * 86400:
            try: os.remove(q)
            except OSError: pass
    return rep

def made_since(d, t0):
    "id -> path of every finished video in d written at or after t0 (drawn, teased, cut or varied in this job)"
    out = {}
    for p in glob.glob(os.path.join(d, '*.mp4')):
        if p.endswith('.part.mp4') or os.path.getmtime(p) < t0 - 1: continue
        m = re.match(r'([A-Za-z]*\d+[A-Za-z0-9]*?)-', os.path.basename(p))
        if m: out[m.group(1)] = p
    return out

if __name__ == '__main__':
    d, ids = sys.argv[1], sys.argv[2:]
    F = {i: next(iter(sorted(glob.glob(os.path.join(d, f'{i}-*.mp4')))), None) for i in ids}
    for l in check(d, {i: p for i, p in F.items() if p}): print(l)
