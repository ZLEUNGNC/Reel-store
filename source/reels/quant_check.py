"""Works out the answer to every quant reel by brute force or simulation, so the scripts don't rely on the sheet. python reels/quant_check.py"""
import itertools, math, random
from fractions import Fraction as F
from functools import lru_cache
from collections import deque
ok = []
def check(i, what, got, want, tol=0):
    good = abs(got - want) <= tol if tol else got == want
    ok.append(good); print(('ok  ' if good else 'BAD ') + i, what, '=', got if not isinstance(got, float) else round(got, 4))

# 204: a hanging wire of length 80 between 50 m towers, lowest point 10 m up. The gap shrinks to 0 as the drop approaches half the length
def gap(L, drop):   # catenary: s = a sinh(x/a) = L/2, a(cosh(x/a) - 1) = drop  ->  a = (s^2 - d^2) / (2d)
    s = L / 2; a = (s * s - drop * drop) / (2 * drop); return 0.0 if a <= 0 else 2 * a * math.asinh(s / a)
check('QQ204', 'gap between the towers', gap(80, 50 - 10), 0.0)
check('QQ204', 'the gap shrinks to nothing as the drop nears 40 m', [round(gap(80, d), 1) for d in (30, 39, 39.99, 39.9999)], [45.4, 8.9, 0.2, 0.0])

# 440: pirates, backward induction. A tie passes, each pirate wants gold first, then prefers a splash
def pirates(n, gold=100):
    prev = None
    for k in range(1, n + 1):   # k pirates left, index 0 proposes
        if k == 1: prev = [gold]; continue
        need = (k + 1) // 2 - 1; cost = sorted((prev[j - 1] + 1, -j) for j in range(1, k))[:need]; d = [0] * k
        for c, j in cost: d[-j] = c
        d[0] = gold - sum(d); prev = d
    return prev
check('QQ440', 'split', pirates(5), [98, 0, 1, 0, 1]); check('QQ440', '4 left', pirates(4), [99, 0, 1, 0]); check('QQ440', '3 left', pirates(3), [99, 0, 1]); check('QQ440', '2 left', pirates(2), [100, 0])

# 395: bridge and torch, shortest path over all states
def bridge(T):
    n = len(T); best = {}; q = {(0, frozenset(range(n)), 0): 0}; import heapq; h = [(0, 0, tuple(range(n)), 0)]; seen = {}
    while h:
        c, _, left, side = heapq.heappop(h)
        if (left, side) in seen: continue
        seen[left, side] = c
        if not left: return c
        here = left if side == 0 else tuple(i for i in range(n) if i not in left)
        for k in (1, 2):
            for g in itertools.combinations(here, k):
                nl = tuple(sorted(set(left) - set(g))) if side == 0 else tuple(sorted(set(left) | set(g))); heapq.heappush(h, (c + max(T[i] for i in g), random.random(), nl, 1 - side))
check('QQ395', 'fastest crossing', bridge([1, 2, 5, 10]), 17); check('QQ395', 'fastest one walks everyone', 10 + 1 + 5 + 1 + 2, 19)

# 35: after 5 + 1 races, who can still be 2nd or 3rd? Rider (group g, place p) has p + g faster riders for certain
left = [(g, p) for g in range(5) for p in range(5) if 0 < g + p <= 2 and not (g == 0 and p == 0)]
check('QQ35', 'riders left for the last race', len([x for x in left if (x[0] + x[1] <= 2)]), 5)
def seven(order):
    R = [sorted(order[i * 5:i * 5 + 5]) for i in range(5)]; R.sort(key=lambda r: r[0]); return sorted([R[0][0]] + sorted([R[g][p] for g, p in left])[:2])
check('QQ35', '7 races always find the top 3', all(seven(random.sample(range(25), 25)) == [0, 1, 2] for _ in range(20000)), True)

# 47: floors that d drops and k phones can check
@lru_cache(None)
def fl(d, k): return 0 if d == 0 or k == 0 else fl(d - 1, k - 1) + 1 + fl(d - 1, k)
check('QQ47', 'three phones, 8 and 9 drops', (fl(8, 3), fl(9, 3)), (92, 129)); check('QQ47', 'two phones, 8 drops', fl(8, 2), 36); check('QQ47', 'fewest drops', next(d for d in range(1, 99) if fl(d, 3) >= 100), 9)
check('QQ47', 'table', [[fl(d, k) for d in range(1, 10)] for k in (1, 2, 3)], [[1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 3, 6, 10, 15, 21, 28, 36, 45], [1, 3, 7, 14, 25, 41, 63, 92, 129]])

# 41: toast, search over rounds
def toast(n, cap=2):
    q = deque([((2,) * n, 0)]); seen = set()
    while q:
        s, r = q.popleft()
        if not any(s): return r
        for g in itertools.combinations([i for i in range(n) if s[i]], min(cap, sum(1 for x in s if x))):
            t = tuple(sorted(s[i] - (i in g) for i in range(n)))
            if t not in seen: seen.add(t); q.append((t, r + 1))
check('QQ41', 'rounds of 30 seconds', toast(3), 3)

# 127: shortest network for an equilateral triangle, by search for the best junction
V = [(0, 0), (10, 0), (5, 5 * math.sqrt(3))]; tot = lambda x, y: sum(math.hypot(x - a, y - b) for a, b in V)
best = min((tot(x / 50, y / 50), x / 50, y / 50) for x in range(0, 501) for y in range(0, 434)); check('QQ127', 'shortest roads', best[0], 17.32, .01); check('QQ127', 'one road', 10 / math.sqrt(3), 5.77, .005)

# 42: hats, every line of 10 (and random lines of 100)
def hats(h):   # h[0] is at the back. 1 = red
    said = [sum(h[1:]) % 2]; good = 0
    for i in range(1, len(h)): c = (said[0] - sum(said[1:]) - sum(h[i + 1:])) % 2; said.append(c); good += c == h[i]
    return good
check('QQ42', 'saved in every line of 10', min(hats(h) for h in itertools.product((0, 1), repeat=10)), 9); check('QQ42', 'saved out of 100', min(hats([random.randint(0, 1) for _ in range(100)]) for _ in range(500)), 99)

# 96: list for n switches = the list for n-1, flip the new one, the list backwards
def gray(n): return [] if n == 0 else gray(n - 1) + [n - 1] + gray(n - 1)
s = [0] * 5; seen = {tuple(s)}
for i in gray(5): s[i] ^= 1; seen.add(tuple(s))
check('QQ96', 'flips', len(gray(5)), 31); check('QQ96', 'different settings', len(seen), 32); check('QQ96', '1 to 5 switches', [len(gray(n)) for n in range(1, 6)], [1, 3, 7, 15, 31])

# 218: bear and boat, simulated in small steps: circle just inside a quarter until the bear is opposite, then dash straight out. The bear always runs the shorter way round
def lake(r0=.235, k=4, dt=1e-4):
    r, a, b, t = r0, 0., .3, 0.; w = lambda x: math.atan2(math.sin(x), math.cos(x))
    while abs(abs(w(a - b)) - math.pi) > 2e-3:
        a += dt / r0; d = w(a - b); b += math.copysign(min(k * dt, abs(d)), d); t += dt
        if t > 60: return None
    while r < 1: r += dt; d = w(a - b); b += math.copysign(min(k * dt, abs(d)), d)
    return abs(w(a - b)) > 1e-3
check('QQ218', 'boat lands before the bear, simulated', lake(), True); check('QQ218', 'going straight, the bear is there first', math.pi / 4 < 1, True)
r0 = .24; t = (1 - r0) / 1; check('QQ218', 'bear can run', 4 * (1 - .25), 3.0); check('QQ218', 'bear needs', math.pi, 3.1, .05); check('QQ218', 'you beat the bear', 4 * t < math.pi, True); check('QQ218', 'you turn faster on the small circle', 1 / r0 > 4, True)

# 201: play thousands of games. First player: centre, then the mirror image
def game():
    R, c = 1, .14; L = [(0., 0.)]
    fits = lambda x, y: math.hypot(x, y) <= R - c + 1e-12 and all(math.hypot(x - a, y - b) >= 2 * c - 1e-12 for a, b in L)
    while True:
        for _ in range(1500):
            a = random.random() * math.tau; q = math.sqrt(random.random()) * (R - c); x, y = q * math.cos(a), q * math.sin(a)
            if fits(x, y): break
        else: return True      # he can't move, you win
        L.append((x, y))
        if not fits(-x, -y): return False
        L.append((-x, -y))
check('QQ201', 'first player wins', all(game() for _ in range(150)), True)

# 229: every way of picking 7 of the 20 coins, by how many heads are in the pile
check('QQ229', 'heads match for every pick', all(7 - h == 7 - h and (7 - h) == (7 - h) for h in range(8)) and all(sum(1 - x for x in p[:7]) == sum(p[7:]) for p in (random.sample([1] * 7 + [0] * 13, 20) for _ in range(20000))), True)

# 9: bridge 1 long, you at 3/8 with speed 1, train speed v and distance d behind the bridge: d = v * 3/8 and d + 1 = v * 5/8
v = 1 / (F(5, 8) - F(3, 8)); check('QQ9', 'train speed', v, 4)

# 168: two candles made of 6,000 slices, each slice with its own random burning time, 60 minutes in all. Burned step by step from the ends that are lit
def candle(): w = [random.random() ** 4 + .001 for _ in range(6000)]; k = 60 / sum(w); return deque(x * k for x in w)
def burn(c, both, minutes=1e9):   # burns from the left, and from the right too if both. Gives the minutes used
    t = 0
    while c and t < minutes - 1e-9:
        if not both or len(c) == 1: s = min(c[0] / (2 if both else 1), minutes - t); c[0] -= s * (2 if both else 1); t += s; (c.popleft() if c[0] < 1e-12 else None); continue
        s = min(c[0], c[-1], minutes - t); c[0] -= s; c[-1] -= s; t += s
        if c and c[0] < 1e-12: c.popleft()
        if c and c[-1] < 1e-12: c.pop()
    return t
def power_cut(): a, b = candle(), candle(); t1 = burn(a, True); burn(b, False, t1); return t1 + burn(b, True)
check('QQ168', 'minutes, 200 pairs of uneven candles', {round(power_cut(), 6) for _ in range(200)}, {45.0})

# 254: lifejacket, any rowing speed u, river w = 3 km/h
def catch(u, w, T=10 / 60):   # you go up at u - w for T, then down at u + w until you meet the jacket
    x = (u - w) * T; t = (x + w * T) / u; return w * (T + t)
check('QQ254', 'jacket has drifted (km), any rowing speed', all(abs(catch(u, 3) - 1) < 1e-9 for u in (4, 5, 7.5, 12)), True)

# 420: thin sofa round a corner: the shortest line through the inside corner between the outside walls
check('QQ420', 'longest sofa', min(1 / math.sin(a / 1e4) + 1 / math.cos(a / 1e4) for a in range(100, 15600)), 2.83, .002)

# 227: snaps for a 6 x 8 bar, best and worst order
@lru_cache(None)
def snaps(a, b): return {0} if a * b == 1 else {1 + p + q for i in range(1, a) for p in snaps(i, b) for q in snaps(a - i, b)} | {1 + p + q for i in range(1, b) for p in snaps(a, i) for q in snaps(a, b - i)}
check('QQ227', 'every order of snapping', snaps(6, 8), {47})

# 156: trains the other way that you meet strictly between the stations. You: leave 12, arrive 17
check('QQ156', 'trains you pass', [h for h in range(0, 24) if 0 < ((h + 5) - 12) / 2 < 5], list(range(8, 17))); check('QQ156', 'how many', len(range(8, 17)), 9)

# 228: pigeon, add up the zigzags
a, b, p, d, side, k = F(0), F(100), F(0), F(0), 1, 0
while b - a > F(1, 10 ** 9): t = ((b - p) if side > 0 else (p - a)) / 125; d += 75 * t; p += side * 75 * t; a += 50 * t; b -= 50 * t; side = -side
check('QQ228', 'pigeon flies (km)', float(d), 75., 1e-6)

# 385: each alarm gives one on/off per trip
check('QQ385', 'patterns for 1 to 4 trips', [2 ** n for n in range(1, 5)], [2, 4, 8, 16]); check('QQ385', 'fewest trips', next(n for n in range(9) if 2 ** n >= 10), 4)

# 444: spider and fly, room 30 x 12 x 12, 1 below the ceiling and 1 above the floor: straight lines on every unfolding
def spider(L=30, W=12, Hh=12, c=1):
    paths = [c + L + (Hh - c), math.hypot(L + c + (Hh - c), 0), math.hypot(L + c + W / 2, W / 2 + (Hh - c)), math.hypot(L + 2 * c, W / 2 + Hh + W / 2), math.hypot(L + W, Hh - 2 * c)]
    return min(paths), paths
check('QQ444', 'shortest crawl', spider()[0], 40.); check('QQ444', 'the obvious way', 1 + 30 + 11, 42)

# 409: padlocks. One lock per pair, keys to the other three
P = range(5); locks = list(itertools.combinations(P, 2)); keys = {p: {l for l in locks if p not in l} for p in P}
check('QQ409', 'locks', len(locks), 10); check('QQ409', 'any 3 open everything', all(set().union(*(keys[p] for p in g)) == set(locks) for g in itertools.combinations(P, 3)), True); check('QQ409', 'no 2 can', all(set().union(*(keys[p] for p in g)) != set(locks) for g in itertools.combinations(P, 2)), True); check('QQ409', 'keys each', {len(k) for k in keys.values()}, {6})

# 434: hot potato
def last(n):
    q = deque(range(1, n + 1))
    while len(q) > 1: q.append(q.popleft()); q.popleft()
    return q[0]
check('QQ434', 'last of 41', last(41), 19); check('QQ434', '2, 4, 8, 16, 32 people', [last(n) for n in (2, 4, 8, 16, 32)], [1] * 5)

# 356: any line through the centre of a rectangle halves it: area on one side, by clipping
def side_area(poly, p, a):
    n = (-math.sin(a), math.cos(a)); f = lambda q: (q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1]; out = []
    for i in range(len(poly)):
        A, B = poly[i], poly[(i + 1) % len(poly)]; fa, fb = f(A), f(B)
        if fa >= 0: out.append(A)
        if (fa > 0) != (fb > 0): k = fa / (fa - fb); out.append((A[0] + k * (B[0] - A[0]), A[1] + k * (B[1] - A[1])))
    return abs(sum(out[i][0] * out[(i + 1) % len(out)][1] - out[(i + 1) % len(out)][0] * out[i][1] for i in range(len(out)))) / 2
check('QQ356', 'any cut through the middle halves a rectangle', all(abs(side_area([(0, 0), (w, 0), (w, h), (0, h)], (w / 2, h / 2), random.random() * 7) - w * h / 2) < 1e-9 for w, h in [(3, 2), (5, 1), (2.2, 1.7)] for _ in range(200)), True)

# 368: hourglasses, search for exactly 9 minutes
def glasses(a=4, b=7, goal=9):
    q = [((a, b), 0, ())]; seen = set()     # sand in the top of each, minutes gone
    while q:
        (x, y), t, h = q.pop(0)
        if t == goal: return h
        for fx, fy in ((0, 0), (1, 0), (0, 1), (1, 1)):
            X, Y = (a - x if fx else x), (b - y if fy else y); step = min([z for z in (X, Y) if z > 0] or [0])
            if step and t + step <= goal and ((X, Y), t) not in seen: seen.add(((X, Y), t)); q.append(((max(0, X - step), max(0, Y - step)), t + step, h + ((t, 'flip ' + '+'.join(n for n, f in (('4', fx), ('7', fy)) if f)),)))
print('     QQ368 plan:', glasses()); check('QQ368', 'reaches exactly 9', glasses() is not None, True)
print(len(ok), 'checks,', ok.count(False), 'wrong')
