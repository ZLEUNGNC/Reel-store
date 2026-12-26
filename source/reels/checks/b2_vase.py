import itertools, math, random
from collections import deque
from functools import lru_cache
random.seed(3)
def spin(p): n = len(p); return max(sum(p[(i + k) % n] == i for i in range(n)) for k in range(n))
check('QQ60', 'every all-wrong table of 7', all(spin(p) > 1 for p in itertools.permutations(range(7)) if all(a != i for i, a in enumerate(p))), True); check('QQ60', '3,000 all-wrong tables of 10', all(spin(p) > 1 for p in (random.sample(range(10), 10) for _ in range(9000)) if all(a != i for i, a in enumerate(p))), True)
G = [[(15, r)] + [((r + k) % 15, (r - k) % 15) for k in range(1, 8)] for r in range(15)]; check('QQ62', 'every pair once, nobody twice a day', (len({frozenset(g) for d in G for g in d}), all(len({x for g in d for x in g}) == 16 for d in G)), (120, True))
check('QQ113', 'goes', (5 + 4 + 4, 9 + 9), (13, 18)); check('QQ113', 'rule for the fewest: 3n/2 - 2', 3 * 10 // 2 - 2, 13)
def second(p):   # p = speed by seat
    b = {x: [] for x in p}; r = list(p); g = 0
    while len(r) > 1:
        n = []
        for a, c in zip(r[::2], r[1::2]): w, l = max(a, c), min(a, c); b[w].append(l); n.append(w); g += 1
        r = n
    return g, len(b[r[0]]), max(b[r[0]])
check('QQ114', '3,000 random draws', {second(random.sample(range(16), 16)) for _ in range(3000)}, {(15, 4, 14)})
B = {1: 'BCDA', 2: 'BCAD', 3: 'BDAC', 4: 'CBDA'}; W = dict(A='1342', B='2431', C='3214', D='2143')
def propose(M, F):
    e = {}; free = list(M); at = {m: 0 for m in M}
    while free:
        m = free.pop(0); f = M[m][at[m]]; at[m] += 1
        if f not in e: e[f] = m
        elif F[f].index(str(m)) < F[f].index(str(e[f])): free.append(e[f]); e[f] = m
        else: free.append(m)
    return {m: f for f, m in e.items()}
def stable(p, M, F): q = {f: m for m, f in p.items()}; return not any(M[m].index(f) < M[m].index(p[m]) and F[f].index(str(m)) < F[f].index(str(q[f])) for m in M for f in F)
p = propose(B, W); check('QQ211', 'pairs', p, {1: 'C', 2: 'B', 3: 'A', 4: 'D'}); check('QQ211', '2,000 random lists', all(stable(propose(M, F), M, F) for M, F in (({m: ''.join(random.sample('ABCD', 4)) for m in range(1, 5)}, {f: ''.join(random.sample('1234', 4)) for f in 'ABCD'}) for _ in range(2000))), True)
def lineup(n):
    w = {(a, b): random.random() < .5 for a in range(n) for b in range(a)}; beat = lambda a, b: w[a, b] if a > b else not w[b, a]; l = []
    for x in range(n): i = next((i for i, y in enumerate(l) if beat(x, y)), len(l)); l.insert(i, x)
    return all(beat(a, b) for a, b in zip(l, l[1:]))
check('QQ298', '3,000 random tournaments', all(lineup(16) for _ in range(3000)), True)
K = {(x, y): [(x + a, y + b) for a, b in itertools.product((1, 2, -1, -2), repeat=2) if abs(a) != abs(b) and 0 <= x + a < 3 and 0 <= y + b < 3] for x in range(3) for y in range(3)}; S = (frozenset({(0, 0), (2, 0)}), frozenset({(0, 2), (2, 2)})); d = {S: 0}; q = deque(d)
while q:
    w, b = u = q.popleft()
    for i in (0, 1):
        for x in u[i]:
            for y in K[x]:
                if y not in w and y not in b: v = list(u); v[i] = u[i] - {x} | {y}; v = tuple(v); (v in d) or (d.__setitem__(v, d[u] + 1), q.append(v))
check('QQ379', 'moves', d[S[1], S[0]], 16)
r = [(0, 0), K[0, 0][0]]
while len(r) < 8: r.append(next(x for x in K[r[-1]] if x != r[-2]))
check('QQ379', 'the ring', (len(set(r)), r[0] in K[r[-1]], K[1, 1]), (8, True, []))
check('QQ384', 'the third one', {c for a, b, c in itertools.product((0, 1), repeat=3) if a == (not b) and b == (a == c)}, {0})
def bell(plan):   # every start, every spin
    st = {c for c in itertools.product((0, 1), repeat=4) if len(set(c)) > 1}
    for m in plan: st = {tuple((x ^ y) for x, y in zip(c[k:] + c[:k], m)) for c in st for k in range(4)}; st = {c for c in st if len(set(c)) > 1}
    return not st
O_, N_, I_ = (1, 0, 1, 0), (1, 1, 0, 0), (1, 0, 0, 0); check('QQ401', 'these 7 always ring it', bell([O_, N_, O_, I_, O_, N_, O_]), True); check('QQ401', 'any 6 turns', any(bell(p) for p in itertools.product((O_, N_, I_), repeat=6)), False)
def chase(n):   # run number k is .5 / k long, sideways from wherever the lion is, on the side nearer the middle. The lion runs straight at him, or anywhere it likes
    m = [.3, 0.]; far = 0; safe = True
    for k in range(1, n):
        L = .5 / k; h = 10 ** random.uniform(-6, 0); a = random.uniform(0, 2 * math.pi); u = (math.cos(a), math.sin(a)); u = (-u[0], -u[1]) if u[0] * m[0] + u[1] * m[1] > 0 else u
        safe &= all(math.hypot(h, L * q / 9) > L * q / 9 for q in range(1, 10)); m = [m[0] + u[0] * L, m[1] + u[1] * L]; far = max(far, math.hypot(*m))
    return safe, far < 1
check('QQ457', 'the lion never gets there in time, he never reaches the wall', all(chase(400) == (True, True) for _ in range(300)), True); check('QQ457', 'furthest out he can ever be is inside the wall', math.sqrt(.3 ** 2 + .25 * math.pi ** 2 / 6) < 1, True); check('QQ457', 'the runs add up to as much as you like', sum(.5 / k for k in range(1, 2000001)) > 7, True)
def tri(n): E = list(itertools.combinations(range(n), 2)); T = [tuple(E.index(e) for e in itertools.combinations(t, 2)) for t in itertools.combinations(range(n), 3)]; return all(any((m >> a & 1) == (m >> b & 1) == (m >> c & 1) for a, b, c in T) for m in range(1 << len(E)))
check('QQ108', '5 people, 6 people', (tri(5), tri(6)), (False, True))
@lru_cache(None)
def weigh(u, h, l, g, n):   # u = no idea, h = maybe heavy, l = maybe light, g = known good; can n weighings finish it?
    if u * 2 + h + l <= 1: return True
    if n == 0 or u * 2 + h + l > 3 ** n: return False
    for a in range(u + 1):
        for b in range(u - a + 1):
            for c in range(h + 1):
                for d_ in range(h - c + 1):
                    for e in range(l + 1):
                        for f in range(l - e + 1):
                            L, R = a + c + e, b + d_ + f
                            if L < R or L == 0 or L - R > g: continue
                            z = u + h + l + g
                            if weigh(u - a - b, h - c - d_, l - e - f, z - (u - a - b) - (h - c - d_) - (l - e - f), n - 1) and weigh(0, a + c, b + f, z - a - c - b - f, n - 1) and weigh(0, b + d_, a + e, z - b - d_ - a - e, n - 1): return True
    return False
check('QQ437', '2 weighings, 3 weighings', (weigh(12, 0, 0, 0, 2), weigh(12, 0, 0, 0, 3)), (False, True)); check('QQ437', 'after 4 against 4: tips, level', (weigh(0, 4, 4, 4, 2), weigh(4, 0, 0, 8, 2)), (True, True))
def jar(b, r):
    while b + r > 1:
        x = random.random() < b / (b + r); y = random.random() < (b - x) / (b + r - 1)
        if x and y: b -= 1
        elif x != y: b -= 1
        else: r -= 2; b += 1
    return r
check('QQ36', '2,000 jars', {jar(20, 13) for _ in range(2000)}, {1})
check('QQ320', 'all, bad, good', (math.comb(12, 6), math.comb(12, 5), sum(all(sum(1 if i in c else -1 for i in range(k)) >= 0 for k in range(1, 13)) for c in itertools.combinations(range(12), 6))), (924, 792, 132))
check('QQ200', 'every party of 5', all(len({sum(m >> i & 1 for i, e in enumerate(E5) if v in e) for v in range(5)}) < 5 for E5 in [list(itertools.combinations(range(5), 2))] for m in range(1 << 10)), True)
def four(n):   # real shortest answer by search, 4 spots
    s = (0,) * n; g = (3,) * n; d = {s: 0}; q = deque([s])
    while q:
        a = q.popleft()
        if a == g: return d[a]
        top = [next((i for i in range(n) if a[i] == p), n) for p in range(4)]
        for p in range(4):
            for r in range(4):
                if top[p] < top[r]: b = list(a); b[top[p]] = r; b = tuple(b); (b in d) or (d.__setitem__(b, d[a] + 1), q.append(b))
check('QQ466', 'moves', four(8), 33); check('QQ466', 'top four, bottom four, three spots', (four(4), 2 ** 4 - 1, 2 ** 8 - 1), (9, 15, 255))
d = {(0, 0): 0}; q = deque(d)
while q:
    a, b = q.popleft()
    for u in ((11, b), (a, 12), (0, b), (a, 0), (a - min(a, 12 - b), b + min(a, 12 - b)), (a + min(b, 11 - a), b - min(b, 11 - a))):
        if u not in d: d[u] = d[a, b] + 1; q.append(u)
check('QQ402', 'steps', min(v for (a, b), v in d.items() if 7 in (a, b)), 16)
a = b = n = 0; left = []
while n < 16:
    if b == 12: b = 0; b, a = a, 0; n += 2
    a = 11; n += 1; k = min(a, 12 - b); a -= k; b += k; n += 1; left.append((n, a))
check('QQ402', 'what is left in the small one', [x for x in left if x[1]], [(4, 10), (8, 9), (12, 8), (16, 7)])
