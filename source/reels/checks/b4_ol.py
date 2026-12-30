"""Two-part harder problems OL01-OL13: every number said in the scripts, worked out again by code."""
import itertools, math, random
from fractions import Fraction as F
random.seed(1); ok = []
def check(name, cond): ok.append((name, bool(cond)))
# OL01 IMO 1988 P6: the examples, and the ladder 112,30 -> 8 -> 2 -> 0
k = lambda a, b: F(a*a + b*b, a*b + 1)
check('OL01 examples', [k(1,1), k(2,8), k(3,27), k(8,30), k(30,112)] == [1, 4, 9, 4, 4])
a, b, K, steps = 112, 30, 4, []
while min(a, b) > 0:
    a, b = max(a, b), min(a, b); a = K*b - a; steps.append(a)
check('OL01 ladder', steps == [8, 2, 0])
check('OL01 brute force: always a square', all(int(math.isqrt(int(k(a,b))))**2 == k(a,b) for a in range(1, 400) for b in range(1, 400) if k(a,b).denominator == 1))
# OL02 windmill: from a hull point with all others on one side it never visits inner dots; from a halving start it visits all
def windmill(P, piv, ang, turns=6):
    seen, A = {piv}, ang
    while A > ang - turns*math.pi:
        best = None
        for j, q in enumerate(P):
            if j == piv: continue
            t = math.atan2(q[1]-P[piv][1], q[0]-P[piv][0])
            # line direction A rotating clockwise (decreasing); it hits q when A == t (mod pi)
            d = (A - t) % math.pi
            if d < 1e-12: d = math.pi
            if best is None or d < best[0]: best = (d, j)
        A -= best[0]; piv = best[1]; seen.add(piv)
    return seen
def side(P, i, A):
    l = r = 0
    for j, q in enumerate(P):
        if j == i: continue
        c = math.cos(A)*(q[1]-P[i][1]) - math.sin(A)*(q[0]-P[i][0]); l += c > 0; r += c < 0
    return l, r
good = bad = True
for _ in range(40):
    P = [(random.random(), random.random()) for _ in range(7)]
    # halving start
    A = 0.123; i = next(i for i in range(7) if side(P, i, A) == (3, 3)); good &= windmill(P, i, A) == set(range(7))
    # hull start: lowest point, horizontal line (all others above)
    h = min(range(7), key=lambda i: P[i][1]); s = windmill(P, h, 0.0)
    from functools import reduce
    def hull(pts):
        pts = sorted(pts); cr = lambda o, a, b: (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0]); lo = []; up = []
        for p in pts:
            while len(lo) >= 2 and cr(lo[-2], lo[-1], p) <= 0: lo.pop()
            lo.append(p)
        for p in reversed(pts):
            while len(up) >= 2 and cr(up[-2], up[-1], p) <= 0: up.pop()
            up.append(p)
        return set(lo[:-1] + up[:-1])
    bad &= {P[j] for j in s} == hull(P)
check('OL02 halving start visits every dot', good); check('OL02 edge start only visits the edge dots', bad)
# OL03 magician: brute force for small decks, always 12 ways
def ways(n):
    c = 0
    for col in itertools.product(range(3), repeat=n):
        if len(set(col)) < 3: continue
        sums = {}
        okk = True
        for x in range(n):
            for y in range(x+1, n):
                if col[x] == col[y]: continue
                miss = 3 - col[x] - col[y]; s = x + y + 2
                if sums.setdefault(s, miss) != miss: okk = False; break
            if not okk: break
        c += okk
    return c
check('OL03 12 ways (decks of 5 to 11)', [ways(n) for n in range(5, 12)] == [12]*7)
# OL04 counters: 2x2 to one in 3 jumps; 3x3 never; colour counts
def solve(S, depth_limit=None, seen=None):
    if seen is None: seen = set()
    if len(S) == 1: return []
    key = frozenset(S)
    if key in seen: return None
    seen.add(key)
    for (x, y) in S:
        for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
            m, t = (x+dx, y+dy), (x+2*dx, y+2*dy)
            if m in S and t not in S and -3 <= t[0] <= 6 and -3 <= t[1] <= 6:
                r = solve((S - {(x,y), m}) | {t}, seen=seen)
                if r is not None: return [((x,y), t)] + r
    return None
two = solve({(0,0),(1,0),(0,1),(1,1)}); check('OL04 2x2 works', two is not None and len(two) == 3)
check('OL04 3x3 impossible (search in a 10x10 window)', solve({(x,y) for x in range(3) for y in range(3)}) is None)
cnt = [sum((x+y) % 3 == c for x in range(3) for y in range(3)) for c in range(3)]; check('OL04 3x3 has 3,3,3 of each colour', cnt == [3,3,3])
# OL05 sphere 1/8, circle 1/4
def unit(d):
    v = [random.gauss(0,1) for _ in range(d)]; n = math.sqrt(sum(t*t for t in v)); return [t/n for t in v]
def contains0(pts):
    # 0 inside simplex iff solving sum l_i p_i = 0 with l >= 0: use sign test with determinants
    d = len(pts[0])
    import numpy as np
    M = np.array(pts).T; M = np.vstack([M, np.ones(len(pts))]); rhs = np.zeros(d+1); rhs[-1] = 1
    l = np.linalg.solve(M, rhs); return (l > 0).all()
N = 40000
check('OL05 circle about 1/4', abs(sum(contains0([unit(2) for _ in range(3)]) for _ in range(N))/N - .25) < .01)
check('OL05 ball about 1/8', abs(sum(contains0([unit(3) for _ in range(4)]) for _ in range(N))/N - .125) < .008)
# OL06 R(3,3) = 6
def mono3(n, col): return any(col[a,b] == col[a,c] == col[b,c] for a, b, c in itertools.combinations(range(n), 3))
E5 = list(itertools.combinations(range(5), 2)); E6 = list(itertools.combinations(range(6), 2))
check('OL06 five can fail (pentagon)', not mono3(5, {(a,b): (b-a) % 5 in (1, 4) for a, b in E5}))
check('OL06 six always works', all(mono3(6, dict(zip(E6, c))) for c in itertools.product((0,1), repeat=15)))
# OL07 1976
def best(n):
    B = [0, 1] + [0]*n
    for m in range(2, n+1): B[m] = max([m] + [B[i]*B[m-i] for i in range(1, m)])
    return B[n]
check('OL07 ten gives 36', best(10) == 36 and 5*5 == 25 and 2**5 == 32)
check('OL07 small cases match the rule', all(best(n) == (3**(n//3) if n % 3 == 0 else 4*3**(n//3-1) if n % 3 == 1 else 2*3**(n//3)) for n in range(5, 60)))
check('OL07 1976 = 3*658 + 2, answer has 315 digits', 1976 == 3*658 + 2 and len(str(2*3**658)) == 315)
# OL08 pentagon: score = sum of squared differences of non-neighbours drops by 2*S*|y|
def score(v): return sum((v[i] - v[(i+2) % 5])**2 for i in range(5))
def move(v, i):
    v = list(v); y = v[i]; v[i-1] += y; v[(i+1) % 5] += y; v[i] = -y; return v
allok = True
for _ in range(3000):
    v = [random.randint(-9, 9) for _ in range(5)]
    if sum(v) <= 0: continue
    for i in range(5):
        if v[i] < 0: allok &= score(v) - score(move(v, i)) == 2*sum(v)*(-v[i])
check('OL08 score drops by 2 x total x |y|', allok)
ex = [2, 3, -4, 1, -1]; ex1 = move(ex, 2)
check('OL08 example first move', ex1 == [2, -1, 4, -3, -1])
OL08 = dict(start=score(ex), after=score(ex1), total=sum(ex))
# OL09 ten numbers
T = [13, 22, 37, 41, 56, 64, 72, 85, 90, 98]
pairs = []
for r in range(1, 6):
    for A in itertools.combinations(T, r):
        rest = [t for t in T if t not in A]
        for r2 in range(1, 6):
            for B in itertools.combinations(rest, r2):
                if sum(A) == sum(B) and A < B: pairs.append((len(A)+len(B), A, B))
pairs.sort(); OL09 = pairs[0]
check('OL09 example exists', bool(pairs))
check('OL09 counts', 2**10 - 1 == 1023 and sum(range(90, 100)) == 945 and 945 - 10 + 1 == 936 and math.comb(90, 10) > 5e12)
# OL10 five random dots always have a convex four
def convex4(q):
    cr = lambda o, a, b: (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])
    for p in itertools.permutations(q):
        s = [cr(p[i], p[(i+1) % 4], p[(i+2) % 4]) > 0 for i in range(4)]
        if all(s) or not any(s): return True
    return False
check('OL10 five dots always', all(any(convex4(c) for c in itertools.combinations([(random.random(), random.random()) for _ in range(5)], 4)) for _ in range(300)))
check('OL10 four can fail', not convex4([(0,0), (4,0), (2,3), (2,1)]))
check('OL10 93 years', 2026 - 1933 == 93)
# OL11 Buffon
hits = sum((lambda c, t: c <= .5*abs(math.sin(t)))(random.random()*.5, random.random()*math.pi) for _ in range(200000))
check('OL11 about 2/pi = 0.64', abs(hits/200000 - 2/math.pi) < .005 and round(2/math.pi, 2) == .64)
check('OL11 355/113 is pi to 6 places', f'{355/113:.6f}' == f'{math.pi:.6f}' and f'{355/113:.7f}' != f'{math.pi:.7f}')
# OL12 five dots on a ball: some closed half holds four (planes through the centre and two dots)
def half4(P):
    import numpy as np
    for a, b in itertools.combinations(range(5), 2):
        n = np.cross(P[a], P[b])
        s = [float(np.dot(n, P[c])) for c in range(5) if c not in (a, b)]
        if sum(x >= -1e-12 for x in s) >= 2 or sum(x <= 1e-12 for x in s) >= 2: return True
    return False
check('OL12 always four', all(half4([unit(3) for _ in range(5)]) for _ in range(2000)))
import numpy as np
tet = [np.array(v)/math.sqrt(3) for v in ((1,1,1), (1,-1,-1), (-1,1,-1), (-1,-1,1))]
check('OL12 pyramid: no half holds all four', all(min(float(np.dot(u, v)) for v in tet) < 0 for u in (np.array(unit(3)) for _ in range(20000))))
# OL13 harmonic grows, squares from 1/4 stay below 1
check('OL13 sums', sum(1/n for n in range(2, 10**6)) > 12 and sum(1/n**2 for n in range(2, 10**6)) < 1)
for n, g in ok: print(('ok   ' if g else 'WRONG ') + n)
print('OL08 example scores', OL08); print('OL09 smallest equal groups', OL09)
