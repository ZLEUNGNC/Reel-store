import itertools, math, random
from collections import deque
M = [(3, 2), (3, 1), (1, 1), (3, 3), (2, 1), (2, 4), (3, 4), (2, 2), (4, 3), (1, 3), (4, 2), (1, 4)]
def across(gone):
    q = [(1, c) for c in range(1, 5) if (1, c) not in gone]; s = set(q)
    while q:
        a, b = q.pop()
        for u in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
            if 1 <= u[0] <= 4 and 1 <= u[1] <= 4 and u not in gone and u not in s: s.add(u); q.append(u)
    return any(a == 4 for a, b in s)
check('QQ28', 'days it works', [d for d in range(13) if across(set(M[:d]))], [0, 1, 2, 3, 4, 5])
def ring(n): return min((bin(m).count('1') for m in range(1 << n) if all((m >> i & 1) ^ (m >> (i + 1) % n & 1) ^ (m >> (i + 2) % n & 1) for i in range(n))), default=None)
check('QQ54', 'rings of 12 and 13', (ring(12), ring(13)), (4, 13))
a = math.radians(30); L = 1 / math.cos(a) + math.tan(a) + (2 * math.pi - 2 * a - math.pi / 2) + 1; check('QQ55', 'walk', L, 6.4, .005); check('QQ55', 'full circle', 1 + 2 * math.pi, 7.28, .005); check('QQ55', 'degrees round the circle', math.degrees(2 * math.pi - 2 * a - math.pi / 2), 210, 1e-6)
R = 1 / math.cos(a); pts = [(R, 0)] + [(math.cos(a + t), math.sin(a + t)) for t in [k * (2 * math.pi - 2 * a - math.pi / 2) / 400 for k in range(401)]]; e = pts[-1]; pts.append((e[0] + e[1] * -1 * 1, e[1] + e[0] * 1)); check('QQ55', 'reaches every road (3,600 angles)', all(max(x * math.cos(t) + y * math.sin(t) for x, y in [(0, 0)] + pts) >= .9999 for t in [math.radians(k / 10) for k in range(3600)]), True)
def ghost(seq, n=10):
    s = set(range(1, n + 1))
    for d in seq:
        s.discard(d)
        if not s: return True
        s = {x + k for x in s for k in (-1, 1) if 1 <= x + k <= n}
    return False
sq = list(range(2, 10)) + list(range(9, 1, -1)); check('QQ61', 'that plan works, doors', (ghost(sq), len(sq)), (True, 16))
def least(n):   # shortest plan, small corridors
    d = {frozenset(range(1, n + 1)): 0}; q = deque(d)
    while q:
        s = q.popleft()
        for k in range(1, n + 1):
            r = s - {k}
            if not r: return d[s] + 1
            r = frozenset(x + j for x in r for j in (-1, 1) if 1 <= x + j <= n)
            if r not in d: d[r] = d[s] + 1; q.append(r)
check('QQ61', 'nothing shorter works', least(10), 16)
bad = lambda s: any(s[i] == s[i + k] == s[i + 2 * k] for k in range(1, len(s)) for i in range(len(s) - 2 * k)); check('QQ63', 'longest', max(n for n in range(3, 11) if any(not bad(s) for s in itertools.product('RG', repeat=n))), 8); check('QQ63', 'RRGGRRGG is fine, ways for 9', (bad('RRGGRRGG'), 2 ** 9), (False, 512))
F = [0, 2, 5, 6, 7, 10]; best = 99
for m in range(16):
    go = [0] + [F[i + 1] for i in range(4) if m >> i & 1] + [10]; bk = [0] + [F[i + 1] for i in range(4) if not m >> i & 1] + [10]; best = min(best, max(b - a for r in (go, bk) for a, b in zip(r, r[1:])))
check('QQ133', 'longest jump', best, 5); check('QQ133', 'every other one', (max(5 - 0, 7 - 5, 10 - 7), max(2 - 0, 6 - 2, 10 - 6)), (5, 4))
def rows(T): return [c for c in itertools.combinations(T, 3) if (c[1][0] - c[0][0]) * (c[2][1] - c[0][1]) == (c[1][1] - c[0][1]) * (c[2][0] - c[0][0])]
T = [(0, 0), (0, 4), (1, 2), (2, 0), (2, 2), (2, 4), (3, 2), (4, 0), (4, 4)]; sq_ = [(x, y) for x in (0, 2, 4) for y in (0, 2, 4)]; A, B_ = set(map(frozenset, rows(sq_))), rows(T); check('QQ161', 'square, then after moving two', (len(A), len(B_)), (8, 10)); mv = lambda c: frozenset({(1, 2): (0, 2), (3, 2): (4, 2)}.get(p, p) for p in c); N_ = {mv(c) for c in B_}; check('QQ161', 'lost, new', (len(A - N_), len(N_ - A)), (2, 4))
def queens(n=8):
    seen = 0; res = []
    def go(r, p):
        nonlocal seen; seen += 1
        if r == n: res.append(tuple(p)); return
        for c in range(n):
            if all(c != q and abs(c - q) != r - i for i, q in enumerate(p)): go(r + 1, p + [c])
    go(0, []); return res, seen
r, seen = queens(); check('QQ256', 'ways', len(r), 92); check('QQ256', 'layouts looked at', seen, 2000, 100); check('QQ256', 'more than 4 billion', math.comb(64, 8) > 4e9, True)
sqr = {4, 9, 16, 25}; nb = {i: [j for j in range(1, 16) if i != j and i + j in sqr] for i in range(1, 16)}; out = []
def walk(p):
    if len(p) == 15: out.append(p); return
    for j in nb[p[-1]]:
        if j not in p: walk(p + [j])
for i in nb: walk([i])
want = [8, 1, 15, 10, 6, 3, 13, 12, 4, 5, 11, 14, 2, 7, 9]; check('QQ268', 'orders', sorted(out), sorted([want, want[::-1]])); check('QQ268', 'cards with one neighbour', [i for i in nb if len(nb[i]) == 1], [8, 9])
J = [2, 3, 1, 1, 4, 2, 1, 3]; d = {0: 0}; q = deque([0])
while q:
    a = q.popleft()
    for b in range(a + 1, min(7, a + J[a]) + 1):
        if b not in d: d[b] = d[a] + 1; q.append(b)
check('QQ335', 'jumps', d[7], 3); check('QQ335', 'stones 2 and 5 say, furthest after 2 jumps', (J[1], J[4], max(k for k, v in d.items() if v <= 2)), (3, 4, 4)); i = n = 0
while i < 7: i = min(7, i + J[i]); n += 1
check('QQ335', 'always jumping as far as you can', n, 4)
check('QQ357', 'a small map lands on its own point', (lambda x: abs(x - (.2 * x + .3)) < 1e-9)(__import__('functools').reduce(lambda x, _: .2 * x + .3, range(60), 0)), True)
def norm(c): x, y = min(a for a, _ in c), min(b for _, b in c); return tuple(sorted((a - x, b - y) for a, b in c))
def sym(c):
    r = []
    for _ in range(4): c = [(b, -a) for a, b in c]; r += [norm(c), norm([(-a, b) for a, b in c])]
    return min(r)
S = {sym([(0, 0)])}
for _ in range(5): S = {sym(list(c) + [(a + x, b + y)]) for c in S for a, b in c for x, y in ((1, 0), (-1, 0), (0, 1), (0, -1)) if (a + x, b + y) not in c}
def folds(c):   # roll a cube over the shape and see if six different faces touch
    c = set(c); s = next(iter(c)); st = {s: (0, 1, 2, 3, 4, 5)}; q = [s]   # bottom, top, north, south, east, west
    while q:
        p = q.pop(); b, t, n_, s_, e_, w_ = st[p]
        for (x, y), o in (((1, 0), (e_, w_, n_, s_, t, b)), ((-1, 0), (w_, e_, n_, s_, b, t)), ((0, 1), (n_, s_, t, b, e_, w_)), ((0, -1), (s_, n_, b, t, e_, w_))):
            z = (p[0] + x, p[1] + y)
            if z in c and z not in st: st[z] = o; q.append(z)
    return len({v[0] for v in st.values()}) == 6
row = lambda c: max(max(sum((a + k, b) in c and all((a + j, b) in c for j in range(k + 1)) for k in range(6)) for a, b in c), max(sum((a, b + k) in c and all((a, b + j) in c for j in range(k + 1)) for k in range(6)) for a, b in c))
G = [c for c in S if folds(c)]; check('QQ372', 'shapes, that fold', (len(S), len(G)), (35, 11)); check('QQ372', 'by longest row (4, 3, 2)', [sum(row(set(c)) == k for c in G) for k in (4, 3, 2)], [6, 4, 1])
check('QQ373', '4 by 4 field, same rule', max(bin(m).count('1') for m in range(1 << 16) if not any(m >> (r * 4 + c) & 1 and any(0 <= r + a < 4 and 0 <= c + b < 4 and m >> ((r + a) * 4 + c + b) & 1 for a, b in ((0, 1), (1, 0), (1, 1), (1, -1))) for r in range(4) for c in range(4))), 4); check('QQ373', 'tents', (8 // 2) ** 2, 16)
d = {(0, 0): 0}; q = deque(d)
while q:
    x, y = q.popleft()
    for a, b in itertools.product((1, 2, -1, -2), repeat=2):
        u = (x + a, y + b)
        if abs(a) != abs(b) and 0 <= u[0] < 8 and 0 <= u[1] < 8 and u not in d: d[u] = d[x, y] + 1; q.append(u)
check('QQ415', 'jumps', d[7, 7], 6)
A_ = [c for k in (3, 4, 5) for c in itertools.combinations(range(1, 6), k) if len({b - a for a, b in zip(c, c[1:])}) == 1]; check('QQ436', 'ways', (len(A_), sum(b == a + 1 for a, b, *_ in A_)), (7, 6))
check('QQ235', 'climb, stop, total', (2 * (3 + 1) / 2, 3 * 1.5, 2 * 2 + 4.5), (4, 4.5, 8.5)); check('QQ235', 'she has', 3 * 3, 9)
P = [0, 6, 3 + 3 * math.sqrt(3) * 1j]; t = 0; dt = 1e-4
while abs(P[0] - P[1]) > .01: P = [p + dt * (P[(i + 1) % 3] - p) / abs(P[(i + 1) % 3] - p) for i, p in enumerate(P)]; t += dt
check('QQ126', 'seconds', t, 4, .02)
