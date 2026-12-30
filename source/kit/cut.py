"""Variants cut from a finished reel (ZL 30 Dec 19:48: "OL01 just cut out the teenagers bit, go from IMO? to here it is, call this
variant B ... dont delete the old one yet").
reels/cuts.txt, one per line:   NEW SRC LINE [LINE ...]   makes NEW from SRC's finished video without those spoken lines (numbered from 1).
The sound is cut at the quietest moment before and after each dropped line. The picture leaves just before the dropped line's shot
begins and comes back once the next line's caption is up (a held frame keeps the two in step). The sound is mixed again from the voice track and the
effects in the new order, over one unbroken music bed (core/sound.py arrange, as kit/teaser.py does), so the music doesn't jump.
SRC's own video is left as it is. core/make.py runs pending() after every drawing job; put NEW in gpu/queue.txt to make it on its own
(core/make.py skips the drawing for it). The variant goes next to SRC in the sorted folder (kit/sort.py, through captions_more.txt).
  python3 kit/cut.py DIR"""
import glob, json, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, 'kit'))
import teaser

def cuts():
    p = os.path.join(R, 'reels', 'cuts.txt')
    if not os.path.exists(p): return []
    out = []
    for l in open(p, encoding='utf-8'):
        l = l.split('#')[0].split()
        if len(l) >= 3: out.append((l[0], l[1], sorted(int(x) for x in l[2:])))
    return out
IDS = lambda: {c[0] for c in cuts()}

def make(d, new, src, drop):
    a = next(iter(sorted(glob.glob(os.path.join(d, f'{src}-*.mp4')))), None)
    if not a: return f'{new}: {src} is not drawn yet'
    out = a.replace(os.sep + f'{src}-', os.sep + f'{new}-')[:-4] + '-variant-b.mp4'; rec = out + '.json'
    stamp = {'src': os.path.getmtime(a), 'drop': drop, 'v': 1}
    if os.path.exists(out) and os.path.exists(rec) and json.load(open(rec)) == stamp: return None
    u = json.load(open(os.path.join(R, 'build', 'timing', f'{src}.json')))['u']; dur = teaser.probe(a)[0]; keep, pos, vpos = [], 0., 0.
    for k in drop:
        prev = u[k - 2]['w'][-1][1] if k > 1 else 0.; s0 = u[k - 1]['s']; e0 = u[k - 1]['w'][-1][1]; nxt = u[k]['s'] if k < len(u) else dur
        c0 = teaser.quiet(a, prev + .05, s0 + .02); c1 = teaser.quiet(a, e0 + .05, nxt + .02)
        # the sound is cut at c0 and c1; the picture stops before the dropped line's shot starts (shots start just before their line)
        # and starts again once the next line's caption is up, holding a frame to fill the difference, so the two stay in step
        keep.append((pos, c0, vpos, min(c0, s0 - .1))); pos = c1; vpos = max(c1, nxt + .08)
    keep.append((pos, dur, vpos, dur)); tot = sum(q[1] - q[0] for q in keep)
    wav = teaser.remix(src, [q[:2] for q in keep], dur, [], hold=0)
    n = len(keep); vf = ''.join(f'[0:v]trim={vx:.3f}:{vy:.3f},setpts=PTS-STARTPTS,tpad=start_mode=clone:start_duration={vx - x:.3f}:stop_mode=clone:stop_duration={y - vy:.3f}[v{i}];' for i, (x, y, vx, vy) in enumerate(keep)) + ''.join(f'[v{i}]' for i in range(n)) + f'concat=n={n}:v=1:a=0[v]'
    if wav: amap = ['-i', wav]; am = '1:a'
    else:   # no voice track to mix from: cut the finished sound, with tiny fades (the music jumps at the joins)
        vf += ';' + ''.join(f'[0:a]atrim={x:.3f}:{y:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=.03,afade=t=out:st={max(0, y - x - .03):.3f}:d=.03[a{i}];' for i, (x, y, _, _) in enumerate(keep)) + ''.join(f'[a{i}]' for i in range(n)) + f'concat=n={n}:v=0:a=1[a]'; amap = []; am = '[a]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, *amap, '-filter_complex', vf, '-map', '[v]', '-map', am, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-t', f'{tot:.3f}', '-movflags', '+faststart', '-metadata', 'comment=variant', out + '.part.mp4'], check=True)
    os.replace(out + '.part.mp4', out); json.dump(stamp, open(rec, 'w'))
    return f'{new}: {os.path.basename(out)} ({tot:.1f}s, was {dur:.1f}s)' + ('' if wav else ' (sound cut, not mixed again)')

def pending(d):
    done = []
    for new, src, drop in cuts():
        try:
            r = make(d, new, src, drop)
            if r: done.append(r)
        except Exception as e: done.append(f'{new}: FAILED {str(e)[-200:]}')
    return done

if __name__ == '__main__':
    for x in pending(sys.argv[1]): print('cut:', x)
