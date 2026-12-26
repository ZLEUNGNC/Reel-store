import itertools, math, heapq, random
from collections import deque
# 65 parking: brute force over every list of favourites
def parks(f, n):
    t = [0] * n
    for a in f:
        while a < n and t[a]: a += 1
        if a == n: return False
        t[a] = 1
    return True
c = sum(parks(f, 5) for f in itertools.product(range(5), repeat=5)); check('QQ65', 'ways', c, 1296); check('QQ65', 'percent', c / 3125 * 100, 41, .6); check('QQ65', '6^5', 6 ** 5, 7776)
# 129 water: smallest highest roof on any route
G = [[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]]
def reach(T):
    if G[0][0] > T: return set()
    s = {(0, 0)}; q = [(0, 0)]
    while q:
        a, b = q.pop()
        for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
            if 0 <= x < 5 and 0 <= y < 5 and G[x][y] <= T and (x, y) not in s: s.add((x, y)); q.append((x, y))
    return s
check('QQ129', 'hours', next(T for T in range(30) if (4, 4) in reach(T)), 16); check('QQ129', 'after 5 h: top row and the first corner', sorted(G[a][b] for a, b in reach(5)), [0, 1, 2, 3, 4, 5]); check('QQ129', 'stuck until 16', len(reach(15)), 6)
# 4 lift
d = {1: 0}; q = deque([1])
while q:
    a = q.popleft()
    for b in (a + 8, a - 5):
        if 1 <= b <= 12 and b not in d: d[b] = d[a] + 1; q.append(b)
check('QQ4', 'presses', d[12], 3)
check('QQ215', 'size of the anchor in litres', 78 / 7.8, 10, .01)
# 197 train: the walk always gives the right count
def train(n, L):
    L = L[:]; L[0] = 1; k = 0
    while True:
        k += 1
        if L[k % n]:
            L[k % n] = 0
            if not L[0]: return k
check('QQ197', 'always counts right', all(train(n, [random.randint(0, 1) for _ in range(n)]) == n for n in range(1, 40) for _ in range(30)), True)
B = [(10, 60), (20, 100), (30, 120)]; check('QQ131', 'best', max(sum(v for _, v in s) for r in range(4) for s in itertools.combinations(B, r) if sum(w for w, _ in s) <= 50), 220)
f = lambda x: math.hypot(30, x) + math.hypot(50, 60 - x); check('QQ209', 'shortest', min(f(x / 1000) for x in range(60001)), 100, .001); check('QQ209', 'straight there first', f(0), 108, .5)
v = lambda t: t * t / 2 / (t - 3); check('QQ234', 'slowest', min(v(3 + k / 1000) for k in range(1, 5945)), 6, .001); check('QQ234', 'at the lake', 40 / (math.sqrt(80) - 3), 6.7, .05); check('QQ234', 'after 5', v(5), 6.25)
check('QQ239', 'minutes until 2.5 m', 120 + (2.5 - 1.5) / 1.5 * 60, 160); check('QQ239', 'leave after', 160 - 36, 124); check('QQ239', 'twelfths of 6 m', [6 * k / 12 for k in (1, 2, 3, 3, 2, 1)], [.5, 1, 1.5, 1.5, 1, .5])
def robots(a, b):   # both walk right slowly, then fast after a parachute
    p = [a, b]; fast = [0, 0]
    for t in range(100000):
        for i in (0, 1):
            if p[i] in (a, b) and p[i] != (a, b)[i]: fast[i] = 1
        if p[0] == p[1]: return True
        for i in (0, 1):
            if fast[i] or t % 2 == 0: p[i] += 1
    return False
check('QQ386', 'they always meet', all(robots(0, k) and robots(k, 0) for k in range(1, 60)), True)
sol = [s for s in itertools.product((0, 1), repeat=9) if [sum(s[max(0, i - 1):i + 2]) for i in range(9)] == [1, 1, 1, 0, 1, 1, 1, 0, 0]]; check('QQ210', 'cracked', [[i + 1 for i, x in enumerate(s) if x] for s in sol], [[2, 6]])
def river():
    S = (3, 3, 0); d = {S: 0}; q = deque([S]); good = lambda r, p: r == 0 or r >= p
    while q:
        r, p, s = u = q.popleft()
        for a, b in ((1, 0), (2, 0), (0, 1), (0, 2), (1, 1)):
            R, P = (r - a, p - b) if s == 0 else (r + a, p + b)
            if 0 <= R <= 3 and 0 <= P <= 3 and good(R, P) and good(3 - R, 3 - P) and (R, P, 1 - s) not in d: d[(R, P, 1 - s)] = d[u] + 1; q.append((R, P, 1 - s))
    return d[(0, 0, 1)]
check('QQ124', 'crossings', river(), 11); check('QQ246', 'empty one gets to', 20 * (1 / 2) / (2 / 3), 15, 1e-9)
