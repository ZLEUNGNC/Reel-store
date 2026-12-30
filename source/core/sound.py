"""Original music beds, sound effects and the final mix.
python sound.py mix A01 cues.json out.wav | python sound.py demo style out.wav | python sound.py sfx out.wav"""
import json, os, sys, zlib, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt, sosfiltfilt
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 48000; tau = 2 * np.pi
def T(d): return np.arange(int(d * SR)) / SR
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def env(n, a=.004, r=.03): e = np.ones(n); A = min(n, int(a * SR)); Z = min(n, int(r * SR)); e[:A] *= np.linspace(0, 1, A); e[n - Z:] *= np.linspace(1, 0, Z); return e
def flt(x, f, kind='low', o=2): return sosfilt(butter(o, np.clip(np.array(f) / (SR / 2), 1e-4, .99), kind, output='sos'), x)
rg = np.random.default_rng(7); NOISE = rg.standard_normal(SR * 12)
def nz(d, s=0): n = int(d * SR); o = (s * 7919) % (SR * 3); return NOISE[o:o + n].copy()
C_ = {}
def memo(f):
    def g(*a):
        k = (f.__name__,) + a
        if k not in C_: C_[k] = f(*a)
        return C_[k]
    return g
def harm(f, t, amps, dec=0, det=0): return sum(a * np.sin(tau * f * (k + 1) * (1 + det * k * k) * t) * (np.exp(-dec * (k + 1) * t) if dec else 1) for k, a in enumerate(amps) if f * (k + 1) < 15000)
@memo
def pluck(m, d): t = T(d); f = hz(m); return harm(f, t, [1, .6, .42, .25, .16, .1, .06], 2.6, .0004) * env(len(t), .002, .03)
@memo
def pizz(m, d): t = T(min(d, .5)); return harm(hz(m), t, [1, .45, .2, .1], 8) * env(len(t), .003, .04) + flt(nz(len(t) / SR, m), 1800) * np.exp(-t * 90) * .3
@memo
def marim(m, d): t = T(.6); f = hz(m); return (np.sin(tau * f * t) * np.exp(-t * 7) + .35 * np.sin(tau * f * 3.93 * t) * np.exp(-t * 22) + .12 * np.sin(tau * f * 9.2 * t) * np.exp(-t * 50)) * env(len(t), .001)
@memo
def bell(m, d): t = T(1.6); f = hz(m); return sum(a * np.sin(tau * f * r * t) * np.exp(-t * q) for r, a, q in ((1, .7, 2.2), (2.01, .5, 3), (2.8, .3, 5), (4.2, .2, 7), (5.4, .12, 9))) * env(len(t), .001)
@memo
def ep(m, d): t = T(d + .25); f = hz(m); return np.sin(tau * f * t + 1.3 * np.exp(-t * 6) * np.sin(tau * f * t * 2) + .25 * np.exp(-t * 18) * np.sin(tau * f * 14 * t)) * np.exp(-t * 1.5) * env(len(t), .003, .15)
@memo
def piano(m, d): t = T(d + .5); f = hz(m); return harm(f, t, [1, .55, .38, .22, .16, .1, .07, .04], 1.1 + m * .004, .0003) * env(len(t), .002, .25)
@memo
def bass(m, d): t = T(d); f = hz(m); return np.tanh(1.6 * harm(f, t, [1, .55, .35, .2, .1], .9)) * env(len(t), .004, .04)
@memo
def upright(m, d): t = T(d); f = hz(m); return (harm(f, t, [1, .5, .22, .1], 1.9) + flt(nz(d, m), 900) * np.exp(-t * 60) * .5) * env(len(t), .004, .05)
@memo
def slap(m, d): t = T(d); f = hz(m); x = harm(f, t, [1, .8, .7, .5, .4, .3, .2], 2.4); return np.tanh(1.8 * x) * env(len(t), .002, .03) + flt(nz(d, m), 3000, 'high') * np.exp(-t * 120) * .3
@memo
def sub8(m, d): t = T(d + .15); f = hz(m); return np.tanh(1.7 * np.sin(tau * (f * t + 2.2 * (1 - np.exp(-t * 26)) / 26 * 14))) * np.exp(-t * 1.7) * env(len(t), .003, .08)
@memo
def saw(m, d): t = T(d); f = hz(m); return flt(sum(harm(f * (1 + q), t, [1 / k for k in range(1, 14)]) for q in (-.005, .004)), 2600) * env(len(t), .006, .06) * .5
@memo
def pad(m, d): t = T(d); f = hz(m); return flt(sum(np.sin(p + 0 * t) + harm(f * (1 + q), t + p, [1 / k for k in range(1, 9)]) for q, p in ((-.006, .1), (.005, .7), (0, .3))), 1300) * env(len(t), min(.5, d / 3), min(.5, d / 3)) * .33
@memo
def strings(m, d): t = T(d); f = hz(m); v = 1 + .004 * np.sin(tau * 5.5 * t); ph = np.cumsum(f * v) / SR; return flt(sum(np.sin(tau * k * ph) / k for k in range(1, 12)), 3400) * env(len(t), min(.09, d / 4), min(.12, d / 3)) * .7
@memo
def stac(m, d): return strings(m, min(d, .17)) * np.exp(-T(min(d, .17)) * 7) * 1.4
@memo
def brass(m, d): t = T(d); f = hz(m); b = np.minimum(1, t / .06); return sum(np.sin(tau * f * k * t) / k ** (1.9 - 1.0 * b) for k in range(1, 9)) * env(len(t), .02, .07) * .55
@memo
def organ(m, d): t = T(d); f = hz(m); return sum(a * np.sin(tau * f * r * t) for r, a in ((.5, .5), (1, 1), (2, .6), (3, .3), (4, .35), (6, .12))) * env(len(t), .02, .08) * .4
@memo
def reed(m, d): t = T(d); f = hz(m); return sum(harm(f * (1 + q), t, [1, .7, .55, .3, .28, .14, .1]) for q in (-.004, .004)) * env(len(t), .03, .06) * .33 * (1 + .1 * np.sin(tau * 6 * t))
@memo
def flute(m, d): t = T(d); f = hz(m); return (np.sin(tau * f * t + .25 * np.sin(tau * 5.2 * t)) + .22 * np.sin(tau * 2 * f * t) + flt(nz(d, m), [f * .9, f * 1.3], 'band') * .25) * env(len(t), .04, .07)
@memo
def sq(m, d): t = T(d); return np.sign(np.sin(tau * hz(m) * t)) * env(len(t), .002, .01) * .45 * np.exp(-t * 2.4)
@memo
def tri(m, d): t = T(d); return (2 / np.pi) * np.arcsin(np.sin(tau * hz(m) * t)) * env(len(t), .002, .01)
@memo
def twang(m, d): t = T(d + .3); f = hz(m); return np.tanh(2 * harm(f, t, [1, .8, .5, .45, .3, .25, .15], 1.5)) * env(len(t), .002, .1) * (1 + .25 * np.sin(tau * 6.5 * t)) * .7
@memo
def whis(m, d): t = T(d); f = hz(m) * (1 + .006 * np.sin(tau * 5.6 * t)); return np.sin(tau * np.cumsum(f) / SR) * env(len(t), .05, .08)
@memo
def kick(): t = T(.32); return np.sin(tau * (48 * t + 9.5 * (1 - np.exp(-t * 34)))) * np.exp(-t * 11) + nz(.32) * np.exp(-t * 400) * .25
@memo
def k909(): t = T(.4); return np.tanh(1.8 * np.sin(tau * (45 * t + 7 * (1 - np.exp(-t * 28)))) * np.exp(-t * 8))
@memo
def snare(): t = T(.22); return (np.sin(tau * 190 * t) * np.exp(-t * 30) * .6 + flt(nz(.22, 3), 1400, 'high') * np.exp(-t * 20) * .7)
@memo
def brush(): t = T(.2); return flt(nz(.2, 4), [900, 6000], 'band') * np.exp(-((t - .04) / .05) ** 2) * .5
@memo
def clap(): t = T(.24); x = flt(nz(.24, 5), [900, 4200], 'band'); return x * (sum(np.exp(-np.maximum(0, t - q) * 130) * (t >= q) for q in (0, .012, .024)) * .4 + np.exp(-np.maximum(0, t - .03) * 22) * (t >= .03) * .7)
@memo
def snap(): t = T(.12); return flt(nz(.12, 6), [1600, 5200], 'band') * np.exp(-t * 60) * 1.3 + np.sin(tau * 1750 * t) * np.exp(-t * 90) * .4
@memo
def hat(): t = T(.06); return flt(nz(.06, 8), 7500, 'high') * np.exp(-t * 75) * .6
@memo
def ohat(): t = T(.26); return flt(nz(.26, 9), 6800, 'high') * np.exp(-t * 14) * .5
@memo
def shak(): t = T(.09); return flt(nz(.09, 10), 5200, 'high') * np.sin(np.pi * t / .09) ** 2 * .4
@memo
def rim(): t = T(.06); return (np.sin(tau * 1650 * t) + np.sin(tau * 820 * t)) * np.exp(-t * 95) * .5
@memo
def tom(m): t = T(.45); return np.sin(tau * (hz(m) * t + 2.2 * (1 - np.exp(-t * 18)))) * np.exp(-t * 7)
@memo
def timp(m): t = T(1.1); f = hz(m); return (np.sin(tau * f * t) + .5 * np.sin(tau * f * 1.5 * t) * np.exp(-t * 3)) * np.exp(-t * 3.4) * env(len(t), .003)
@memo
def cym(): t = T(1.8); return flt(nz(1.8, 11), 4200, 'high') * np.exp(-t * 2.6) * .5
@memo
def sleigh(): t = T(.14); return sum(np.sin(tau * f * t + f) for f in (4300, 5200, 6100, 7350, 8200)) * np.exp(-t * 26) * .16 + flt(nz(.14, 12), 6000, 'high') * np.exp(-t * 34) * .25
@memo
def tck(i=0): t = T(.05); return np.sin(tau * (2400 if i else 1900) * t) * np.exp(-t * 160) * .7 + flt(nz(.05, 13), 3000, 'high') * np.exp(-t * 260) * .5
IR = {}
def verb(x, d=1.1, wet=.18):
    if d not in IR: t = T(d); IR[d] = np.stack([flt(nz(d, 20 + c), 5200) * np.exp(-t * 6.2 / d) for c in (0, 1)]) / 18
    return x + wet * np.stack([fftconvolve(x[c], IR[d][c])[:x.shape[1]] for c in (0, 1)])
MODE = {'maj': [0, 2, 4, 5, 7, 9, 11], 'min': [0, 2, 3, 5, 7, 8, 10], 'dor': [0, 2, 3, 5, 7, 9, 10], 'mix': [0, 2, 4, 5, 7, 9, 10], 'hmin': [0, 2, 3, 5, 7, 8, 11], 'phr': [0, 1, 3, 5, 7, 8, 10], 'lyd': [0, 2, 4, 6, 7, 9, 11]}
class Trk:
    def __init__(s, r, bpm, bars, beats=4, swing=0): s.r = r; s.b = 60 / bpm; s.beats = beats; s.bars = bars; s.n = int(bars * beats * s.b * SR); s.x = np.zeros((2, s.n + SR * 3)); s.sw = swing
    def at(s, bar, beat): f = beat % 1; b = np.floor(beat); f = f + s.sw * (.5 - abs(f - .5)) if s.sw else f; return (bar * s.beats + b + f) * s.b
    def add(s, bar, beat, y, g=1, pan=0):
        i = int(s.at(bar, beat) * SR)
        if i >= s.n: return
        s.x[0, i:i + len(y)] += y * g * np.cos((pan + 1) * np.pi / 4) * 1.2; s.x[1, i:i + len(y)] += y * g * np.sin((pan + 1) * np.pi / 4) * 1.2
    def loop(s): y = s.x[:, :s.n].copy(); tail = s.x[:, s.n:]; m = min(tail.shape[1], s.n); y[:, :m] += tail[:, :m]; return y
def drops(bed, c, i):   # def.drop = 'renn*.6': on shots whose camera has the word aura, the normal bed cuts out and this track plays instead, carrying on where it left off
    if not c.get('drop') or not c.get('aura'): return bed
    dst, dg = (c['drop'].split('*') + ['1'])[:2]; W = []
    for a, b in sorted(c['aura']):
        if W and a - W[-1][1] < .35: W[-1][1] = max(W[-1][1], b)
        else: W.append([a, b])
    n = bed.shape[1]; tot = sum(b - a for a, b in W) + 1; ph = music(dst, i, tot) * float(dg); mask = np.zeros(n); f = int(.06 * SR); cur = 0; out = bed.copy()
    for a, b in W:
        s, e = int(a * SR), min(n, int(b * SR)); L = e - s
        if L <= 0: continue
        m = np.ones(L); k = min(f, L // 2); m[:k] = np.linspace(0, 1, k); m[L - k:] = np.linspace(1, 0, k); mask[s:e] = np.maximum(mask[s:e], m)
        out[:, s:e] += ph[:, cur:cur + L] * m; cur += L
    out -= bed * mask; return out
def music(style, seed, dur):
    mf = os.path.join(R, 'assets', 'music', style + '.flac')   # a real track (assets/music/NAME.flac, 48 kHz stereo): played from the start, looped if the reel is longer, at the same loudness as the made-up beds
    if os.path.exists(mf):
        x, _ = sf.read(mf, dtype='float32'); x = x.T if x.ndim == 2 else np.stack([x, x]); n = int(dur * SR); x = np.tile(x, (1, n // x.shape[1] + 1))[:, :n]
        return x * (.1 / max(1e-6, float(np.sqrt((x ** 2).mean()))))
    r = np.random.default_rng(zlib.crc32(f'{style}{seed}'.encode())); ri = lambda a, b: int(r.integers(a, b + 1)); ch = lambda *a: a[int(r.integers(len(a)))]; root = ri(43, 54); wet = .18; D = 1.1
    def sc(mode, deg, oct_=0): m = MODE[mode]; return root + m[deg % 7] + 12 * (deg // 7 + oct_)
    def chord(mode, d, n=3): return [sc(mode, d + 2 * k) for k in range(n)]
    def motif(n, lo=0, hi=7): v = [ri(lo, hi)]; [v.append(int(np.clip(v[-1] + ch(-2, -1, -1, 1, 1, 2, 3, -3), lo, hi))) for _ in range(n - 1)]; return v
    if style in ('heist', 'spy'):
        b = Trk(r, ri(104, 126), 8, swing=.3); M = 'hmin' if style == 'spy' else 'dor'; P = ch([0, 0, 3, 4], [0, 5, 3, 4], [0, 0, 5, 4]); mo = motif(5, 0, 6); ins = ch(marim, pizz, ep)
        for q in range(8):
            d = P[(q // 2) % 4]; walk = [0, 2, 4, ch(5, 3, 6)] if q % 2 else [0, 4, 2, 1]
            for k in range(4): b.add(q, k, upright(sc(M, d + walk[k], -1), b.b * .9), .75)
            for k in (1, 3): b.add(q, k, snap(), .5, .2)
            for k in range(8): b.add(q, k / 2, brush() if k % 2 else hat(), .22, -.3)
            b.add(q, 0, kick(), .35)
            if q % 2 == 0: [b.add(q, 1.5 + i * .5, ins(sc(M, d + mo[i], 1), .3), .34, .35) for i in range(ri(3, 5))]
            if q % 4 == 3: [b.add(q, 2.5, brass(n + 12, .22), .16, -.35) for n in chord(M, d, 4)]
    elif style == 'funk':
        b = Trk(r, ri(100, 114), 8, swing=.08); M = ch('dor', 'mix'); P = ch([0, 0, 3, 0], [0, 3, 0, 4], [0, 6, 3, 0]); pat = sorted(r.choice(np.arange(1, 16), ri(5, 7), replace=False))
        for q in range(8):
            d = P[(q // 2) % 4]; b.add(q, 0, slap(sc(M, d, -1), b.b * .5), .7); [b.add(q, p / 4, slap(sc(M, d + ch(0, 0, 4, 7, 6), -1), b.b * .22), .55) for p in pat]
            for p in (0, 1.75, 2.5): b.add(q, p, kick(), .8)
            for p in (1, 3): b.add(q, p, snare(), .55); b.add(q, p, clap(), .25)
            for p in range(16): b.add(q, p / 4, hat(), .28 if p % 4 == 2 else .15, .25)
            for p in (.5, 1.25, 2.75, 3.5): [b.add(q, p, pluck(n + 12, .12), .16, -.4) for n in chord(M, d, 4)]
    elif style in ('lofi', 'sad'):
        b = Trk(r, ri(76, 88) if style == 'lofi' else ri(66, 74), 8, swing=.2); M = ch('min', 'dor') if style == 'lofi' else 'min'; P = ch([5, 3, 0, 4], [0, 5, 2, 6], [3, 4, 2, 5]); mo = motif(6, 2, 9); wet = .3
        for q in range(8):
            d = P[q % 4]; [b.add(q, 0, (ep if style == 'lofi' else piano)(n + 12, b.b * 3.4), .2, (i - 1.5) * .25) for i, n in enumerate(chord(M, d, 4))]; b.add(q, 0, upright(sc(M, d, -1), b.b * 1.8), .55); b.add(q, 2.5, upright(sc(M, d + 4, -1), b.b), .4)
            if style == 'lofi': [b.add(q, p, kick(), .6) for p in (0, 2.5)]; [b.add(q, p, snare(), .3) for p in (1, 3)]; [b.add(q, p / 2, hat(), .16, .3) for p in range(8)]
            if q % 2: [b.add(q, i * .5 + .5, (ep if style == 'lofi' else piano)(sc(M, mo[i], 2), b.b), .17, .3) for i in range(6)]
    elif style in ('orch', 'epic'):
        b = Trk(r, ri(112, 132), 8); M = ch('min', 'hmin'); P = ch([0, 5, 2, 6], [0, 0, 5, 4], [0, 3, 5, 4]); os_ = ch([0, 2, 4, 2], [0, 4, 7, 4], [0, 4, 2, 4]); wet = .35; D = 2.0
        for q in range(8):
            d = P[(q // 2) % 4]
            for p in range(8): b.add(q, p / 2, stac(sc(M, d + os_[p % 4], 1), b.b / 2), .5, -.25); b.add(q, p / 2, stac(sc(M, d, 0), b.b / 2), .5, .25)
            b.add(q, 0, timp(sc(M, d, -1)), .7); b.add(q, 3.5, timp(sc(M, d, -1)), .35)
            if style == 'epic' or q % 2 == 0: [b.add(q, 0, brass(n, b.b * 2.8), .16, (i - 1) * .4) for i, n in enumerate(chord(M, d, 3))]
            if style == 'epic': [b.add(q, p, k909(), .6) for p in (0, 1.5, 2.5)]
            if q % 4 == 3: b.add(q, 3, cym(), .25)
    elif style == 'trap':
        b = Trk(r, ri(136, 150), 8); M = ch('min', 'phr', 'hmin'); P = ch([0, 0, 5, 4], [0, 5, 3, 4], [0, 1, 0, 6]); mo = motif(8, 0, 8); ins = ch(bell, marim, pluck, piano)
        for q in range(8):
            d = P[(q // 2) % 4]; [b.add(q, p, sub8(sc(M, d, -1), b.b * 1.4), .75) for p in ((0, 1.5, 2.75) if q % 2 else (0, 2.5))]; b.add(q, 2, clap(), .55); b.add(q, 2, snare(), .3)
            for p in range(8): b.add(q, p / 2, hat(), .28, .2)
            if q % 2: [b.add(q, 3 + p / 8, hat(), .12 + p * .02, .2) for p in range(8)]
            [b.add(q, i / 2, ins(sc(M, d + mo[i], 2), .4), .2, -.3) for i in range(8) if (i + q) % 3 != 1]
    elif style == 'phonk':   # drift phonk: cowbell riff, dirty 808, hard drums
        b = Trk(r, ri(134, 142), 8); root = ri(41, 46); M = 'phr'; mo = ch([0, 0, 3, 0, 5, 3, 1, 0], [0, 3, 0, 1, 0, 5, 4, 1], [0, 0, 1, 0, 3, 4, 3, 1]); fill = ch([7, 5, 4, 3], [5, 4, 3, 1]); D = .7; wet = .12
        def cow(m, d): t = T(.34); f = hz(m); return np.tanh(2.2 * flt(np.sign(np.sin(tau * f * t)) + np.sign(np.sin(tau * f * 1.5 * t)) * .8, [f * .9, min(9000, f * 6)], 'band')) * np.exp(-t * 11) * env(len(t), .001, .04) * .7
        def dirt(m, d): return np.tanh(3.2 * sub8(m, d)) * .8
        for q in range(8):
            d = (0, 0, 5, 1)[(q // 2) % 4]
            for p in (0, .75, 2, 2.75) if q % 2 == 0 else (0, 1.5, 2, 3.25): b.add(q, p, k909(), 1); b.add(q, p, dirt(sc(M, d, -1), b.b * .7), .62)
            for p in (1, 3): b.add(q, p, clap(), .75); b.add(q, p, snare(), .5)
            for p in range(16): b.add(q, p / 4, hat(), .34 if p % 2 == 0 else .16, .2)
            for p in (.5, 2.5): b.add(q, p, ohat(), .22, .25)
            for i in range(8):
                n = fill[i - 4] if q % 4 == 3 and i > 3 else mo[i]
                if not (i % 4 == 3 and q % 2 == 0): b.add(q, i / 2, cow(sc(M, d + n, 2), .3), .5, -.15)
                if i in (2, 5): b.add(q, i / 2 + .25, cow(sc(M, d + n, 2), .3), .3, .2)
            if q % 4 == 0: b.add(q, 0, pad(sc(M, 0, 0), b.b * 15), .16)
        b.x = np.tanh(b.x * .85)
    elif style in ('house', 'club'):
        b = Trk(r, ri(120, 126), 8); M = ch('min', 'dor'); P = ch([0, 5, 3, 4], [0, 2, 5, 6], [5, 6, 0, 0]); st = ch((.5, 1.25, 2, 2.75, 3.5), (0, .75, 1.5, 2.5, 3.25)); ins = ch(piano, organ, saw)
        for q in range(8):
            d = P[(q // 2) % 4]
            for p in range(4): b.add(q, p, k909(), .85); b.add(q, p + .5, ohat(), .28, .2); b.add(q, p + .5, bass(sc(M, d, -1), b.b * .4), .6)
            for p in (1, 3): b.add(q, p, clap(), .5)
            for p in range(16): b.add(q, p / 4, shak(), .16, -.3)
            for p in st: [b.add(q, p, ins(n + 12, .2), .14, (i - 1) * .3) for i, n in enumerate(chord(M, d, 4))]
    elif style == 'techno':
        b = Trk(r, ri(128, 136), 8); M = 'phr'; mo = [ch(0, 0, 0, 1, 7, 3) for _ in range(16)]
        for q in range(8):
            for p in range(4): b.add(q, p, k909(), 1); b.add(q, p + .5, ohat(), .3)
            for p in range(16): b.add(q, p / 4, saw(sc(M, mo[p], -1), b.b * .2), .34); b.add(q, p / 4, hat(), .12, .3)
            if q % 2: b.add(q, 1, clap(), .4); b.add(q, 3, clap(), .4)
            if q % 4 == 0: b.add(q, 0, pad(sc(M, 0, 1), b.b * 15), .3)
    elif style == 'chip':
        b = Trk(r, ri(140, 164), 8); M = ch('min', 'maj', 'mix'); P = ch([0, 5, 3, 4], [0, 6, 5, 4], [0, 3, 4, 4]); mo = motif(8, 4, 11); wet = .05
        for q in range(8):
            d = P[(q // 2) % 4]; a = chord(M, d, 3)
            for p in range(16): b.add(q, p / 4, sq(a[p % 3] + 12, b.b * .23), .16, -.35)
            for p in range(8): b.add(q, p / 2, tri(sc(M, d, -1) + (12 if p % 2 else 0), b.b * .4), .6)
            [b.add(q, i / 2, sq(sc(M, mo[(i + q) % 8], 1), b.b * .4), .2, .3) for i in range(8) if (i * 3 + q) % 4]
            for p in (0, 2): b.add(q, p, kick(), .6)
            for p in (1, 3): b.add(q, p, snare(), .35)
    elif style in ('quirky', 'doc'):
        b = Trk(r, ri(104, 120) if style == 'quirky' else ri(88, 98), 8, swing=.12 if style == 'quirky' else 0); M = ch('maj', 'mix', 'lyd'); P = ch([0, 3, 4, 0], [0, 5, 3, 4], [0, 1, 4, 0]); mo = motif(7, 0, 7); wet = .28; lead = ch(flute, marim, pizz) if style == 'quirky' else flute
        for q in range(8):
            d = P[(q // 2) % 4]; b.add(q, 0, pizz(sc(M, d, -1), .4), .8); b.add(q, 2, pizz(sc(M, d + 4, -1), .4), .65)
            for p in (1, 3): [b.add(q, p, pizz(n + 12, .3), .26, (i - 1) * .35) for i, n in enumerate(chord(M, d, 3))]
            if style == 'doc': [b.add(q, p / 2, pluck(sc(M, d + [0, 2, 4, 7, 9, 7, 4, 2][p], 1), .5), .12, .4) for p in range(8)]
            else: b.add(q, 1.5, rim(), .2, .3); b.add(q, 3, rim(), .25, .3); [b.add(q, p, shak(), .2, -.3) for p in (0, 1, 2, 3)]
            if q % 2 == 0 or style == 'quirky': [b.add(q, i / 2 + .5 * (q % 2), lead(sc(M, mo[i] + (d if q % 4 > 1 else 0), 2 if lead is not flute else 1), b.b * .45), .2, .2) for i in range(ri(3, 6))]
    elif style in ('tense', 'horror'):
        b = Trk(r, ri(92, 108) if style == 'tense' else ri(64, 72), 8); M = 'phr' if style == 'horror' else 'min'; wet = .4; D = 2.4
        for q in range(8):
            if style == 'tense': [b.add(q, p, tck(p % 2), .3, .15) for p in range(4)]; [b.add(q, p / 2, stac(sc(M, [0, 0, 1, 0][q // 2], -1), .2), .45) for p in range(8)]
            b.add(q, 0, pad(sc(M, [0, 0, 5, 1][q // 2], -1), b.b * 4.2), .5); b.add(q, 0, timp(sc(M, 0, -1)), .5)
            if q % 2: b.add(q, ch(1, 2, 2.5), bell(sc(M, ch(1, 4, 7, 8), 2), 1), .12, ch(-.5, .5))
            if style == 'horror': b.add(q, 2, strings(sc(M, ch(7, 8), 1), b.b * 2), .12, .4)
    elif style == 'xmas':
        b = Trk(r, ri(112, 128), 8, swing=.16); M = 'maj'; P = ch([0, 3, 4, 0], [0, 5, 1, 4], [0, 4, 3, 4]); mo = motif(8, 0, 9); wet = .3
        for q in range(8):
            d = P[(q // 2) % 4]; [b.add(q, p / 2, sleigh(), .4 if p % 2 == 0 else .22, .25) for p in range(8)]; b.add(q, 0, upright(sc(M, d, -1), b.b), .6); b.add(q, 2, upright(sc(M, d + 4, -1), b.b), .5)
            for p in (1, 3): [b.add(q, p, pluck(n + 12, .25), .16, -.3) for n in chord(M, d, 3)]
            [b.add(q, i / 2, bell(sc(M, mo[(i + (q // 4) * 2) % 8] + (d if q % 2 else 0), 2), .6), .17, .1) for i in range(8) if (i + q) % 4 != 3]
    elif style in ('march', 'stadium', 'show'):
        b = Trk(r, {'march': ri(108, 118), 'stadium': ri(92, 102), 'show': ri(126, 138)}[style], 8, swing=.15 if style == 'show' else 0); M = ch('maj', 'mix'); P = ch([0, 3, 0, 4], [0, 0, 3, 4], [0, 5, 3, 4]); mo = motif(6, 0, 7); wet = .3; D = 1.7
        for q in range(8):
            d = P[(q // 2) % 4]
            if style == 'march': [b.add(q, p / 4, snare(), .3 if p % 4 == 0 else .12) for p in (0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 13, 14, 15)]; [b.add(q, p, brass(sc(M, d + (4 if p == 2 else 0), -1), .3), .4) for p in (0, 2)]
            elif style == 'stadium': [b.add(q, p, k909(), .9) for p in (0, .5, 2, 2.5)]; [b.add(q, p, clap(), .8, z) for p in (1, 3) for z in (-.5, .5)]; [b.add(q, p, organ(n + 12, .3), .14) for p in (0, 1.5, 2, 3.5) for n in chord(M, d, 3)]
            else: [b.add(q, k, upright(sc(M, d + [0, 2, 4, 5][k], -1), b.b * .8), .65) for k in range(4)]; [b.add(q, p, hat(), .3) for p in (0, 1, 1.66, 2, 3, 3.66)]; [b.add(q, p, snare(), .3) for p in (1, 3)]
            if q % 2 or style != 'stadium': [b.add(q, i / 2, brass(sc(M, mo[i] + (d if q % 4 > 1 else 0), 1), b.b * .42), .2, .25) for i in range(6) if (i + q) % 3 != 2]
            if q % 4 == 0: b.add(q, 0, cym(), .3)
    elif style == 'western':
        b = Trk(r, ri(96, 108), 8); M = 'min'; P = ch([0, 0, 6, 5], [0, 5, 6, 0]); mo = motif(6, 2, 9); wet = .4; D = 2.0
        for q in range(8):
            d = P[(q // 2) % 4]; [b.add(q, p, twang(sc(M, d + k, 0), .4), .32, -.2) for p, k in ((0, 0), (1.5, 4), (2, 7), (3, 4))]; [b.add(q, p, rim(), .3, .3) for p in (0, .75, 1, 2, 2.75, 3)]; b.add(q, 0, timp(sc(M, d, -1)), .4)
            if q % 2 == 0: [b.add(q, i * .75, whis(sc(M, mo[i], 2), b.b * .7), .16, .1) for i in range(5)]
    elif style == 'surf':   # tremolo guitar, walking bass, a beach party drum beat
        b = Trk(r, ri(152, 166), 8); M = 'min'; P = ch([0, 0, 5, 4], [0, 3, 0, 4]); mo = motif(8, 0, 7); wet = .34; D = 1.5
        for q in range(8):
            d = P[(q // 2) % 4]; [b.add(q, k, bass(sc(M, d + (0, 0, 2, 4)[k], -1), b.b * .8), .5) for k in range(4)]
            [b.add(q, i * .5, twang(sc(M, mo[(i + q % 2 * 3) % 8] + (d if q % 4 > 1 else 0), 1), b.b * .42), .3 if i % 2 == 0 else .22, -.12) for i in range(8) if (i * 3 + q) % 7]
            [b.add(q, 1 + .5 * k, twang(n + 12, .14), .1, .35) for k in (0, 4) for n in chord(M, d, 3)]
            b.add(q, 0, kick(), .7); b.add(q, 2, kick(), .6); b.add(q, 1, snare(), .5); b.add(q, 2.5, snare(), .34); b.add(q, 3, snare(), .5); [b.add(q, k * .5, hat(), .22, .25) for k in range(8)]
        b.add(0, 0, cym(), .2)
    elif style in ('bossa', 'folk', 'sea', 'waltz'):
        tr = style != 'bossa'; b = Trk(r, {'bossa': ri(118, 132), 'folk': ri(150, 176), 'sea': ri(130, 150), 'waltz': ri(150, 170)}[style], 12 if tr else 8, 3 if tr else 4); M = ch('maj', 'min') if style != 'sea' else ch('dor', 'maj'); P = ch([0, 3, 4, 0], [0, 5, 3, 4]); mo = motif(6, 0, 8); wet = .25; ld = {'bossa': flute, 'folk': reed, 'sea': reed, 'waltz': bell}[style]
        for q in range(b.bars):
            d = P[(q // 2) % 4]
            if tr: b.add(q, 0, upright(sc(M, d, -1), b.b * .9), .6); [b.add(q, p, (reed if style == 'folk' else pluck)(n + 12, .16), .12, -.3) for p in (1, 2) for n in chord(M, d, 3)]; [b.add(q, i, ld(sc(M, mo[(i + q * 2) % 6] + (d if q % 2 else 0), 1 if ld is reed else 2), b.b * .9), .16, .2) for i in range(3) if (i + q) % 4]; b.add(q, 0, kick(), .3)
            else: [b.add(q, p, upright(sc(M, d + k, -1), b.b * .8), .55) for p, k in ((0, 0), (1.5, 4), (2, 4), (3.5, 0))]; [b.add(q, p, pluck(n + 12, .2), .13, -.25) for p in (0, .75, 1.5, 2.5, 3.25) for n in chord(M, d, 4)]; [b.add(q, p / 4, shak(), .18, .3) for p in range(16)]; [b.add(q, p, rim(), .2) for p in (0, .75, 1.5, 2.5, 3)]; [b.add(q, .5 + i * .5, flute(sc(M, mo[i] + d, 1), b.b * .45), .15, .2) for i in range(6) if q % 2 and i % 4 != 3]
    elif style in ('church', 'choir'):
        b = Trk(r, ri(78, 92), 8); M = ch('maj', 'min'); P = ch([0, 3, 4, 0], [0, 4, 5, 3]); wet = .5; D = 2.8; mo = motif(4, 2, 8)
        for q in range(8): d = P[q % 4]; [b.add(q, 0, organ(n, b.b * 3.9), .2, (i - 1.5) * .3) for i, n in enumerate([sc(M, d, -1)] + chord(M, d, 3))]; [b.add(q, i, organ(sc(M, mo[(i + q) % 4], 1), b.b * .9), .15) for i in range(4)]
    elif style == 'wave':
        b = Trk(r, ri(98, 112), 8); M = 'min'; P = ch([0, 5, 2, 6], [5, 6, 0, 0], [0, 3, 5, 6]); wet = .28; mo = motif(5, 2, 9)
        for q in range(8):
            d = P[(q // 2) % 4]; [b.add(q, p / 4, saw(sc(M, d + [0, 0, 7, 0, 4, 0, 7, 0][p % 8], -1), b.b * .2), .3) for p in range(16)]; [b.add(q, p, k909(), .75) for p in (0, 2)]; [b.add(q, p, snare(), .5) for p in (1, 3)]; [b.add(q, p / 2, hat(), .16, .2) for p in range(8)]; [b.add(q, 0, pad(n + 12, b.b * 4), .22, (i - 1) * .4) for i, n in enumerate(chord(M, d, 3))]
            if q % 2 == 0: [b.add(q, i * .75, saw(sc(M, mo[i], 2), b.b * .6), .09, .3) for i in range(5)]
    elif style == 'dnb':
        b = Trk(r, ri(166, 176), 8); M = ch('min', 'dor'); P = ch([0, 5, 3, 4], [0, 0, 5, 6])
        for q in range(8):
            d = P[(q // 2) % 4]; [b.add(q, p, k909(), .85) for p in (0, 2.5)]; [b.add(q, p, snare(), .6) for p in (1, 3)]; b.add(q, 3.75, snare(), .22); [b.add(q, p / 2, hat(), .26, .2) for p in range(8)]; [b.add(q, p, sub8(sc(M, d + k, -1), b.b * 1.2), .5) for p, k in ((0, 0), (1.5, 0), (2.5, 4))]; [b.add(q, 0, pad(n + 12, b.b * 4), .2, (i - 1) * .4) for i, n in enumerate(chord(M, d, 4))]; [b.add(q, p, pluck(sc(M, d + ch(4, 7, 9), 2), .2), .13, -.3) for p in (.5, 1.75, 3)]
    else: raise SystemExit('music style? ' + style)
    L = verb(b.loop(), D, wet); L = flt(L, 40, 'high'); L = flt(L, 11000); L /= np.sqrt((L ** 2).mean()) + 1e-9; n = int(dur * SR); k = int(np.ceil(n / L.shape[1])); return np.tile(L, k)[:, :n] * .1
# ---- sound effects
def tone(f0, f1, d, dec=0, sh='sin'): t = T(d); f = f0 * (f1 / f0) ** (t / d); p = tau * np.cumsum(f) / SR; x = np.sin(p) if sh == 'sin' else np.sign(np.sin(p)) * .5 if sh == 'sq' else 2 * ((p / tau) % 1) - 1; return x * np.exp(-dec * t) * env(len(t), .003, min(.05, d / 4))
def seq(*p): n = max(int(a * SR) + len(x) for a, x in p); y = np.zeros(n); [y.__setitem__(slice(int(a * SR), int(a * SR) + len(x)), y[int(a * SR):int(a * SR) + len(x)] + x) for a, x in p]; return y
def band(d, a, b, s=0): return flt(nz(d, s), [a, b], 'band')
def sweep(d, f0, f1, s=0, q=.5):   # moving band-pass noise
    n = int(d * SR); x = nz(d, s); K = 24; y = np.zeros(n); h = n // K
    for i in range(K + 1): f = f0 * (f1 / f0) ** (i / K); w = np.maximum(0, 1 - np.abs(np.arange(n) - i * h) / h); y += flt(x, [f * (1 - q * .5), f * (1 + q)], 'band') * w
    return y
KIT = next((k + '/' for k in (os.path.join(R, '..', '..', '07-sound', 'sfx-kit'), os.path.join(R, 'sfx-kit'), os.path.join(R, 'sfx-kit')) if os.path.isdir(k)), '')
def kit(n):
    for p in (os.path.join(R, 'sfx', n + '.wav'), KIT + n + '.wav'):
        if os.path.exists(p): x, sr = sf.read(p); x = x if x.ndim == 1 else x.mean(1); return np.interp(np.arange(0, len(x) / sr, 1 / SR), np.arange(len(x)) / sr, x)
FXS = {
 'whoosh': lambda: kit('whoosh'), 'swish': lambda: kit('swish'), 'pop': lambda: kit('pop'), 'ding': lambda: kit('ding'), 'tick': lambda: kit('tick'), 'click': lambda: kit('click'), 'thud': lambda: kit('low_thud'), 'boom': lambda: kit('sub_boom'), 'riser': lambda: kit('riser'), 'crash': lambda: kit('crash'), 'clack': lambda: kit('wood_clack'), 'flatline': lambda: kit('flatline') * .5, 'swoop': lambda: kit('ui_swoop'),
 'paper': lambda: seq((0, sweep(.13, 2500, 6000, 1) * env(int(.13 * SR), .02, .05)), (.12, sweep(.1, 5000, 2600, 2) * env(int(.1 * SR), .01, .05))) * .7, 'cards': lambda: seq(*[(i * .045, band(.03, 1800, 6500, i) * np.exp(-T(.03) * 120) * 1.2) for i in range(10)]), 'count': lambda: seq(*[(i * .055, tone(1500 + i * 45, 1500 + i * 45, .03, 60) * .5) for i in range(11)]), 'boing': lambda: tone(180, 420, .4, 6) * (1 + .6 * np.sin(tau * 19 * T(.4))) * .7,
 'wrong': lambda: seq((0, tone(196, 190, .16, 1, 'saw') * .4), (.2, tone(147, 139, .38, 2, 'saw') * .45)), 'right': lambda: seq((0, bell(79, 1) * .4), (.09, bell(86, 1) * .45)), 'cash': lambda: seq((0, band(.05, 1500, 5000) * .7), (.07, bell(91, 1) * .4), (.09, bell(96, 1) * .35), (.2, band(.1, 3000, 8000, 3) * np.exp(-T(.1) * 30) * .4)), 'cheer': lambda: verb(np.stack([crowdn(2.4, 1)] * 2), 1.1, .3)[0] * .9, 'boo': lambda: flt(sum(tone(150 + i * 13, 120 + i * 11, 1.4, .5, 'saw') for i in range(7)), 700) * .16, 'gasp': lambda: sweep(.38, 700, 2600, 4) * np.sin(np.pi * T(.38) / .38) ** .7 * .9, 'laugh': lambda: seq(*[(i * .13, flt(tone(300 - i * 9, 240 - i * 9, .09, 4, 'saw'), 1500) * .4 + band(.09, 600, 2400, i) * .2) for i in range(7)]),
 'roll': lambda: seq(*[(i * .042, snare() * (.12 + .02 * i)) for i in range(26)]), 'cym': lambda: cym() * .9, 'badum': lambda: seq((0, tom(45) * .6), (.14, tom(41) * .6), (.34, snare() * .4), (.34, cym() * .8)), 'gong': lambda: sum(np.sin(tau * f * T(2.6)) * np.exp(-T(2.6) * q) for f, q in ((98, .9), (147, 1.2), (211, 1.6), (303, 2.4), (417, 3), (560, 4))) * .28, 'bell': lambda: bell(74, 1) * .6, 'church': lambda: bell(55, 1) * .8, 'knock': lambda: seq(*[(i * .17, np.sin(tau * 210 * T(.09)) * np.exp(-T(.09) * 60) + band(.09, 300, 1500, i) * np.exp(-T(.09) * 80) * .8) for i in range(3)]), 'door': lambda: seq((0, tone(300, 520, .25, 1, 'saw') * .08), (.28, np.sin(tau * 95 * T(.25)) * np.exp(-T(.25) * 20) + band(.25, 200, 1400, 2) * np.exp(-T(.25) * 40))), 'lift': lambda: seq((0, bell(76, 1) * .5), (.28, bell(72, 1) * .45)), 'alarm': lambda: seq(*[(i * .24, tone(980 if i % 2 else 760, 980 if i % 2 else 760, .22, 0, 'sq') * .35) for i in range(6)]), 'siren': lambda: np.sin(tau * np.cumsum(700 + 260 * np.sin(tau * 1.1 * T(1.8))) / SR) * .35 * env(int(1.8 * SR), .1, .3), 'buzz': lambda: seq((0, tone(150, 150, .22, 0, 'sq') * .4), (.32, tone(150, 150, .22, 0, 'sq') * .4)), 'ring': lambda: seq(*[(i * .05, tone(1320 if i % 2 else 1100, 1320 if i % 2 else 1100, .05) * .35) for i in range(16)]), 'msg': lambda: seq((0, bell(84, 1) * .35), (.08, bell(91, 1) * .3)),
 'type': lambda: seq(*[(i * .075 + (i * 37 % 11) * .003, band(.03, 900, 5200, i) * np.exp(-T(.03) * 130) * .9) for i in range(9)]), 'stamp': lambda: seq((0, np.sin(tau * 85 * T(.22)) * np.exp(-T(.22) * 22) * 1.2), (0, band(.12, 400, 3500, 3) * np.exp(-T(.12) * 45))), 'splash': lambda: sweep(.7, 3500, 600, 5, .9) * np.exp(-T(.7) * 5) * 1.3, 'wind': lambda: sweep(1.8, 350, 750, 6) * np.sin(np.pi * T(1.8) / 1.8) * .9, 'fire': lambda: seq((0, band(1.2, 200, 1400, 7) * .25), *[(.09 * i + (i * 31 % 7) * .01, band(.02, 1500, 6000, i) * .7) for i in range(12)]), 'rain': lambda: band(2.0, 2200, 8000, 8) * .2 * env(2 * SR, .2, .5), 'thunder': lambda: flt(nz(2.2, 9), 190) * np.exp(-T(2.2) * 1.7) * 3.2, 'bark': lambda: seq(*[(i * .24, flt(tone(520, 240, .11, 8, 'saw'), 1900) * .8 + band(.11, 500, 2600, i) * np.exp(-T(.11) * 30) * .5) for i in range(2)]), 'baa': lambda: flt(tone(430, 380, .75, .8, 'saw') * (1 + .8 * np.sin(tau * 9.5 * T(.75))), [350, 2400], 'band') * .75, 'quack': lambda: seq(*[(i * .2, flt(tone(420, 300, .13, 5, 'saw'), [600, 2600], 'band') * 1.2) for i in range(2)]), 'chimp': lambda: seq(*[(i * .15, flt(tone(420 + i * 70, 640 + i * 80, .1, 2, 'saw'), [400, 3000], 'band') * .8) for i in range(6)]), 'moan': lambda: flt(tone(170, 110, .8, 1, 'saw'), 700) * .5,
 'glitch': lambda: seq(*[(i * .035, (tone(200 * (1 + i * 13 % 7), 300, .03, 0, 'sq') if i % 2 else band(.03, 800, 7000, i)) * .4) for i in range(9)]), 'rewind': lambda: sweep(.75, 5200, 900, 2, .5) * .6 + tone(1800, 300, .75, 0, 'saw') * .12 * (1 + np.sin(tau * 23 * T(.75))), 'zap': lambda: tone(2400, 160, .28, 6, 'saw') * .5, 'level': lambda: seq(*[(i * .075, sq(m, .14) * .6) for i, m in enumerate((72, 76, 79, 84))]), 'over': lambda: seq(*[(i * .17, sq(m, .2) * .6) for i, m in enumerate((67, 63, 60, 55))]), 'hit': lambda: seq((0, k909()), (0, band(.14, 500, 4200, 4) * np.exp(-T(.14) * 35) * 1.2)), 'coin': lambda: seq((0, sq(83, .08) * .6), (.075, sq(88, .3) * .6)), 'shutter': lambda: seq((0, band(.02, 1500, 7000) * 1.1), (.06, band(.03, 1200, 6000, 2) * .9)), 'beep': lambda: tone(1000, 1000, .11) * .5, 'beep2': lambda: tone(1500, 1500, .4) * .5, 'heart': lambda: seq((0, tone(62, 45, .16, 12)), (.2, tone(56, 42, .18, 12) * .8)) * 1.4, 'clock': lambda: seq(*[(i * .5, tck(i % 2)) for i in range(4)]), 'scrib': lambda: seq(*[(i * .07, sweep(.06, 2600, 4600 + i * 100, i) * env(int(.06 * SR), .01, .02) * .6) for i in range(7)]), 'squeak': lambda: tone(900, 1700, .16, 3) * .4, 'chew': lambda: seq(*[(i * .17, band(.08, 300, 2600, i) * np.exp(-T(.08) * 40) * .9) for i in range(4)]), 'train': lambda: flt(nz(2.0, 3), 420) * env(2 * SR, .5, .7) * 1.5 + seq(*[(i * .33, band(.06, 200, 1500, i) * .5) for i in range(5)] + [(1.95, np.zeros(2400))])[:2 * SR], 'horn': lambda: (tone(311, 311, .5, 0, 'saw') + tone(392, 392, .5, 0, 'saw')) * .2, 'whistle': lambda: (tone(2300, 2350, .45) * (1 + .5 * np.sin(tau * 28 * T(.45)))) * .4, 'slot': lambda: seq(*[(i * .06, bell(72 + (i * 5) % 17, 1) * .2) for i in range(12)]), 'spark': lambda: seq(*[(i * .05, bell(84 + [0, 4, 7, 12, 16, 19][i], 1) * .22) for i in range(6)]), 'wah': lambda: seq(*[(i * .32, flt(brass(m, .3 if i < 3 else .8), 1500) * .8 * (1 if i < 3 else 1)) for i, m in enumerate((58, 57, 56, 55))]), 'scratch': lambda: seq((0, sweep(.14, 900, 4200, 3, .3)), (.13, sweep(.2, 4200, 500, 4, .3))) * .9, 'plane': lambda: flt(nz(2.2, 5), 700) * env(int(2.2 * SR), .8, .9) * 1.1, 'sleigh': lambda: seq(*[(i * .16, sleigh() * 1.1) for i in range(8)]), 'gull': lambda: seq(*[(i * .3, tone(1300, 900, .2, 2, 'saw') * .16) for i in range(3)]), 'goat': lambda: flt(tone(560, 470, .6, .8, 'saw') * (1 + .9 * np.sin(tau * 13 * T(.6))), [500, 2800], 'band') * .7, 'slide': lambda: tone(1500, 320, .55, 0) * .4, 'slideup': lambda: tone(320, 1500, .45, 0) * .4, 'punch': lambda: seq((0, tone(120, 50, .16, 14) * 1.3), (0, band(.07, 700, 3800, 2) * np.exp(-T(.07) * 60))), 'gavel': lambda: seq(*[(i * .24, np.sin(tau * 320 * T(.12)) * np.exp(-T(.12) * 50) + band(.05, 800, 3000, i).tolist().__len__() * 0 + 0) for i in range(2)]), 'crack': lambda: seq(*[(i * .05, band(.04, 900, 6000, i) * np.exp(-T(.04) * 90) * 1.2) for i in range(5)]), 'steam': lambda: band(.9, 2500, 9000, 6) * np.exp(-T(.9) * 3) * .45, 'engine': lambda: flt(tone(70, 130, 1.4, 0, 'saw'), 420) * .8 * env(int(1.4 * SR), .1, .4), 'bubble': lambda: seq(*[(i * .09, tone(320 + i * 60, 640 + i * 80, .07, 6) * .5) for i in range(6)]), 'fanfare': lambda: seq(*[(a, sum(brass(m + k, d) for k in (0, 4, 7)) * .22) for a, m, d in ((0, 60, .12), (.15, 60, .12), (.3, 60, .12), (.45, 65, .6))]), 'drop': lambda: tone(1100, 420, .12, 8) * .6, 'vault': lambda: seq((0, band(.5, 150, 900, 3) * .5), (.5, np.sin(tau * 60 * T(.6)) * np.exp(-T(.6) * 7) * 1.3)), 'rumble': lambda: flt(nz(1.8, 4), 120) * env(int(1.8 * SR), .3, .6) * 2.4, 'sting': lambda: seq((0, sum(brass(m, .9) for m in (48, 54, 60, 63)) * .26), (0, timp(36) * .8)), 'end': lambda: seq((0, pluck(67, .5) * .35), (.1, pluck(71, .5) * .35), (.2, pluck(74, .5) * .35), (.32, bell(79, 1) * .35)), 'chalk': lambda: seq(*[(i * .11, sweep(.07, 1800, 3400, i, .4) * env(int(.07 * SR), .008, .03) * .8) for i in range(5)]), 'snore': lambda: band(.8, 150, 700, 3) * np.sin(np.pi * T(.8) / .8) * (1 + .8 * np.sin(tau * 27 * T(.8))) * .8, 'oar': lambda: sweep(.5, 1500, 500, 2, .9) * np.sin(np.pi * T(.5) / .5) * .9, 'shush': lambda: band(.5, 2500, 7500, 2) * np.sin(np.pi * T(.5) / .5) * .5,
}
def crowdn(d, s): return sum(flt(nz(d, s + i), [400 + i * 260, 900 + i * 420], 'band') * (1 + .4 * np.sin(tau * (1.1 + i * .7) * T(d) + i)) for i in range(5)) * np.minimum(1, T(d) / .15) * np.exp(-np.maximum(0, T(d) - d * .45) * 2.2) * .5
FXS['gavel'] = lambda: seq(*[(i * .24, np.sin(tau * 320 * T(.12)) * np.exp(-T(.12) * 50) + band(.12, 800, 3000, i) * np.exp(-T(.12) * 90) * .7) for i in range(2)])
def _pl(f, d=.9, k=5): t = T(d); return (np.sin(tau * f * t) + .35 * np.sin(tau * 2 * f * t) * np.exp(-t * 6) + .15 * np.sin(tau * 3.01 * f * t) * np.exp(-t * 10)) * np.exp(-t * k) * np.minimum(1, t / .004)
FXS['harp'] = lambda: seq(*[(i * .055, _pl(392 * 2 ** (n / 12)) * .6) for i, n in enumerate([0, 4, 7, 9, 12, 16, 19, 24])])
FXS['sad'] = lambda: seq(*[(i * .3, _pl(f, 1.0, 3) * .7) for i, f in enumerate([392, 349.2, 311.1, 233.1])])
FXS['owl'] = lambda: seq(*[(o, np.sin(tau * (330 * T(d) + 9 * np.sin(np.pi * T(d) / d) / tau * 6)) * np.sin(np.pi * T(d) / d) ** .7) for o, d in ((0, .2), (.32, .5))])
FXS['creak'] = lambda: (lambda t: np.sign(np.sin(tau * np.cumsum(38 + 30 * np.sin(np.pi * t / .8)) / SR)) * .25 * np.sin(np.pi * t / .8) + band(.8, 500, 1500, 3) * .3 * (np.sin(tau * np.cumsum(38 + 30 * np.sin(np.pi * t / .8)) / SR) > .6))(T(.8))
FXS['splat'] = lambda: np.sin(tau * np.cumsum(180 * np.exp(-T(.35) * 9) + 45) / SR) * np.exp(-T(.35) * 13) + band(.35, 300, 2400, 8) * np.exp(-T(.35) * 20) * .8
FXS['slidedown'] = lambda: np.sin(tau * np.cumsum(1100 * np.exp(-T(.7) * 2.2) + 160) / SR) * np.minimum(1, T(.7) / .03) * np.minimum(1, (.7 - T(.7)) / .08) * .6
FXS['drum'] = lambda: seq(*[(i * .16, (np.sin(tau * 190 * T(.14)) * np.exp(-T(.14) * 32) + band(.14, 1200, 6000, i) * np.exp(-T(.14) * 45) * .6) * (1 if i % 4 == 0 else .55)) for i in range(8)])
FXS['typefast'] = lambda: seq(*[(i * .062 + (i % 3) * .008, band(.03, 1800, 6000, i) * np.exp(-T(.03) * 130)) for i in range(11)])
FXS['crowd'] = lambda: band(1.8, 250, 1800, 21) * np.sin(np.pi * T(1.8) / 1.8) ** .8 * (.75 + .25 * np.sin(tau * 5.3 * T(1.8)))
# somebody gets mogged: one deep drum, a dark horn sinking under it, a dry rattle. Made here from scratch.
def _mogged():
    t = T(2.3); dr = (np.sin(tau * (41 * t + 5.5 * (1 - np.exp(-t * 16)))) * np.exp(-t * 2.4) * 1.3 + flt(nz(2.3, 31), 260) * np.exp(-t * 7) * 2.2); bend = 2 ** (-.9 * np.clip(t - .25, 0, 1.2) / 12)
    ho = sum(a * np.tanh(1.6 * np.sin(tau * np.cumsum(f * bend) / SR) + .5 * np.sin(tau * 2 * np.cumsum(f * bend) / SR)) for f, a in ((69.3, .5), (103.8, .34), (110, .26), (138.6, .16))); ho = flt(ho, 720) * np.minimum(1, t / .05) * np.exp(-np.maximum(0, t - .5) * 1.7) * .8
    ra = flt(nz(2.3, 33), [3800, 9000], 'band') * (np.sin(tau * 27 * t) > .3) * np.exp(-((t - .55) / .33) ** 2) * .3
    return np.tanh(1.3 * (dr + ho + ra)) * env(len(t), .001, .3)
FXS['mogged'] = lambda: kit('mogged') if os.path.exists(os.path.join(R, 'sfx', 'mogged.wav')) else _mogged()   # the owner's own sound
FXS['rankup'] = lambda: seq((0, np.sin(tau * np.cumsum(np.linspace(160, 620, int(.28 * SR))) / SR) * .35 * np.exp(-T(.28) * 2)), (.2, k909() * .9), (.2, bell(74, 1) * .3), (.2, bell(81, 1) * .25))
FXS['clink'] = lambda: seq(*[(o, sum(k * np.sin(tau * f * T(.5)) * np.exp(-T(.5) * d) for f, k, d in ((2450 * q, 1, 11), (3910 * q, .6, 15), (6120 * q, .35, 22)))) for o, q in ((0, 1), (.09, 1.09))])
FXS['clap'] = lambda: seq(*[(i * .062 + (i * 37 % 11) * .004, band(.09, 900 + (i * 53 % 7) * 130, 4200, i) * np.exp(-T(.09) * 48) * (.5 + (i * 29 % 10) * .05)) for i in range(22)])
def _horse():   # a whinny that shakes and falls, then two hooves
    t = T(1.05); f = 1150 * np.exp(-t * .85) * (1 + .13 * np.sin(tau * 12.5 * t)) * np.minimum(1, .62 + t * 3); p = np.cumsum(f) / SR; x = flt(sum(np.sin(tau * k * p) / k for k in (1, 2, 3, 4)), [450, 3600], 'band') * np.minimum(1, t / .05) * np.minimum(1, (1.05 - t) / .3) * (.75 + .25 * np.sin(tau * 12.5 * t))
    return seq((0, x), (.95, rim() * .9), (1.1, rim() * .7))
FXS['horse'] = _horse
QUIET = {'tick': .5, 'click': .5, 'count': .45, 'type': .5, 'paper': .6, 'cards': .7, 'whoosh': .55, 'swish': .55, 'swoop': .5}
@memo
def fx(n):
    if n not in FXS: raise SystemExit('sound? ' + n)
    x = np.asarray(FXS[n](), float); return x / (np.abs(x).max() + 1e-9) * .5 * QUIET.get(n, .8)
CEIL = float(os.environ.get('CEIL', .74))   # peak ceiling before the AAC encoder
def lufs(x): import pyloudnorm as pl; return pl.Meter(SR).integrated_loudness(x.T)
# how loud each effect is, in dB against the voice's loudest 400 ms (levels from 07-sound/mix_reel.py, the rest sorted next to them)
LV = {}
for db, names in ((-1, 'mogged'), (-7, 'rankup'), (-3, 'boom thunder gong'), (-6, 'thud crash punch stamp gavel vault church hit'), (-9, 'whoosh sting fanfare badum cheer wrong horn siren train plane splash crack rumble alarm laugh gasp boo zap over glitch clack door drop roll cym shutter bark quack goat baa chimp whistle wah level'), (-11, 'riser right spark cash coin boing squeak scratch slide slideup bubble slot lift bell engine buzz ring moan snore gull sleigh oar flatline rewind'), (-13, 'ding pop swish swoop paper cards fire wind rain steam count beep beep2 msg chew heart chalk knock'), (-16, 'tick click clock type scrib')):
    for q in names.split(): LV[q] = db
def loudest(x):
    w = int(.4 * SR); x = np.asarray(x, float)
    if len(x) <= w: return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    c = np.cumsum(np.concatenate([[0], x ** 2])); return 20 * np.log10(np.sqrt((c[w:] - c[:-w]).max() / w) + 1e-9)
def arranged(x, segs, hold, fade=.03):
    "x (last axis = time) cut into the pieces segs [(a, b) seconds], joined with tiny fades, then hold seconds of silence"
    out = []
    for a, b in segs:
        p = x[..., int(round(a * SR)):int(round(b * SR))].copy(); f = min(int(fade * SR), p.shape[-1] // 2)
        if f: r = np.linspace(0, 1, f); p[..., :f] *= r; p[..., -f:] *= r[::-1]
        out.append(p)
    return np.concatenate(out + [np.zeros(x.shape[:-1] + (int(hold * SR),))], -1)
def mix(i, cues, out, arrange=None):
    """arrange = (segs, hold, extra): the voice and effects are cut into those pieces (kit/teaser.py: the teaser sits inside the end card),
    and the music is laid fresh under the new order, so it runs on without a jump (ZL 30 Dec 19:13: the music cut at the preview and the CTA). extra: effects at new times"""
    c = json.load(open(cues)); v, _ = sf.read(os.path.join(R, 'build', 'voice', i + '.wav')); n = int(c['dur'] * SR); v = np.pad(v, (0, max(0, n - len(v))))[:n] * (0 if os.environ.get('NOVOICE') else 1); m = os.environ.get('MUSIC') or c.get('music') or 'quirky'; st, gain = (m.split('*') + ['1'])[:2]; bed = np.zeros((2, n))
    if np.abs(v).max() > 0: v = v * 10 ** ((-17.8 - lufs(np.stack([v, v]))) / 20)   # same voice level in every reel, so music and effects always sit the same way under it
    s = np.zeros((2, n + SR * 4))
    vp = loudest(v) if np.abs(v).max() > 0 else -14
    def put(q):   # one effect into s, at the level LV gives it against the voice
        x = fx(q['n']); x = x * 10 ** ((vp + LV.get(q['n'], -11) - loudest(x)) / 20) * min(1.4, q.get('g', 1)); k = int(max(0, q['t']) * SR); p = ((zlib.crc32(q['n'].encode()) % 7) - 3) * .08; s[0, k:k + len(x)] += x * (1 - p) if k + len(x) <= s.shape[1] else 0; s[1, k:k + len(x)] += x * (1 + p) if k + len(x) <= s.shape[1] else 0
    for q in c['sfx']: put(q)
    if arrange:
        segs, hold, extra = arrange; v = arranged(v, segs, hold); s = arranged(s, segs, hold); n = len(v); c = {**c, 'dur': (n + .5) / SR}; s = np.pad(s, ((0, 0), (0, SR * 4)))
        for q in extra: put(q)
    bed = np.zeros((2, n))
    if st != 'none':
        bed = (music(st, i, c['dur']) * float(gain) if arrange else drops(music(st, i, c['dur']) * float(gain), c, i)); e = np.sqrt(sosfiltfilt(butter(2, 5 / (SR / 2), output='sos'), v ** 2).clip(0)); duck = 1 - .42 * np.clip(e / .06, 0, 1); bed = bed * duck * .42; a = int(.05 * SR); bed[:, :a] *= np.linspace(0, 1, a); z = int(.5 * SR); bed[:, -z:] *= np.linspace(1, 0, z)
    TJ = os.path.join(R, 'build', 'timing', i + '.json'); SL = next((x['lines'] for x in json.load(open(os.path.join(R, 'reels', 'scripts.json'), encoding='utf-8')) if x['id'] == i), [])
    for u, l in zip(json.load(open(TJ))['u'] if os.path.exists(TJ) and not arrange else [], SL):   # the bed makes way for sung lines
        if l['files'][0].startswith('sung'): a0, a1 = int(max(0, u['s'] - .15) * SR), int((u['e'] + .1) * SR); bed[:, a0:a1] *= .0
    for q in ([] if arrange else c['sfx']):   # the beat cuts out while somebody's getting mogged, then drops back in
        if q['n'] == 'mogged': a0, a1 = int(max(0, q['t'] - .02) * SR), int((q['t'] + 1.5) * SR); bed[:, a0:a1] *= .04
    rest = bed + s[:, :n]
    if np.abs(v).max() > 0:   # words stay clear: wherever somebody talks, music and effects are held 10 dB under the voice in the speech band (300 Hz to 5 kHz); deep booms keep their weight
        from scipy.ndimage import maximum_filter1d
        H = 480; bp = butter(2, [300 / (SR / 2), 5000 / (SR / 2)], 'band', output='sos'); fr = lambda x: np.sqrt(np.add.reduceat(sosfiltfilt(bp, x) ** 2, np.arange(0, n, H)) / H)
        ev = maximum_filter1d(fr(v), 25); er = maximum_filter1d(np.maximum(fr(rest[0]), fr(rest[1])), 9); g = np.where(ev > .012, np.clip(ev * 10 ** (-10 / 20) / (er + 1e-6), .28, 1), 1.); g = np.convolve(np.pad(g, 6, 'edge'), np.hanning(13) / np.hanning(13).sum(), 'valid')
        rest = rest * np.interp(np.arange(n), np.arange(len(g)) * H + H / 2, g)
        for _ in range(3):   # busy reels: the voice is at least 6 dB over everything else overall
            gap = lufs(np.stack([v, v])) - lufs(rest)
            if gap < 6: rest *= 10 ** ((gap - 6.3) / 20)
    y = np.stack([v, v]) + rest
    for _ in range(5):
        g = 10 ** ((-14 - lufs(y)) / 20); y = y * g; e = np.maximum(np.abs(y[0]), np.abs(y[1])); w = 240; pk = np.max(np.pad(e, (0, (-len(e)) % w)).reshape(-1, w), 1); pk = np.maximum.reduce([np.roll(pk, k) for k in (-2, -1, 0, 1, 2)]); gr = np.minimum(1, CEIL / np.maximum(pk, 1e-6)); gr = np.convolve(np.pad(gr, 3, 'edge'), np.ones(7) / 7, 'valid'); y = y * np.interp(np.arange(len(e)), np.arange(len(gr)) * w + w / 2, gr)
    y = np.clip(y, -CEIL * 1.06, CEIL * 1.06); sf.write(out, y.T.astype(np.float32), SR, subtype='PCM_16'); return lufs(y), 20 * np.log10(np.abs(y).max())
if __name__ == '__main__':
    if sys.argv[1] == 'mix': print(sys.argv[2], 'LUFS %.1f peak %.1f' % mix(*sys.argv[2:5]))
    elif sys.argv[1] == 'demo': x = music(sys.argv[2], 'demo', 12); sf.write(sys.argv[3], x.T, SR); print(sys.argv[2], np.abs(x).max())
    elif sys.argv[1] == 'sfx':
        bad = []
        for k in FXS:
            x = fx(k)
            if not np.isfinite(x).all() or np.abs(x).max() < .02: bad.append(k)
        print(len(FXS), 'effects, bad:', bad)
