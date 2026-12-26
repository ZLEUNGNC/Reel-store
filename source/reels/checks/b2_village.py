import itertools, math
from collections import deque
from math import comb
check('QQ2', 'all / to the junction / after it', (comb(12, 6), comb(5, 2), comb(7, 3)), (924, 10, 35)); g = {}
for x in range(7):
    for y in range(7): g[x, y] = 0 if (x, y) == (2, 3) else 1 if (x, y) == (0, 0) else g.get((x - 1, y), 0) + g.get((x, y - 1), 0)
check('QQ2', 'routes left', g[6, 6], 574)
def comps(V, E):
    p = {v: v for v in V}
    def f(a):
        while p[a] != a: a = p[a]
        return a
    for a, b in E: p[f(a)] = f(b)
    return len({f(v) for v in V})
R = 'AB BC CA CD DE EF FD FG GH HI IG BJ'.split(); check('QQ69', 'roads that cut somebody off', [r for r in R if comps('ABCDEFGHIJ', [e for e in R if e != r]) > 1], ['CD', 'FG', 'BJ'])
P = [(0, 0), (8, 0), (10, 6), (4, 10), (0, 6)]; ed = list(zip(P, P[1:] + P[:1])); area = abs(sum(a * d - b * c for (a, b), (c, d) in ed)) / 2; edge = sum(math.gcd(abs(a - c), abs(b - d)) for (a, b), (c, d) in ed)
inside = lambda x, y: all((c - a) * (y - b) - (d - b) * (x - a) > 0 for (a, b), (c, d) in ed); check('QQ87', 'area, edge, inside', (area, edge, sum(inside(x, y) for x in range(11) for y in range(11))), (74, 22, 64))
W = dict(AB=4, AC=2, AD=9, AE=1, AG=6, BC=6, BE=7, BF=5, DG=9, EF=4, EG=6, FG=7); best = min((sum(W[e] for e in c), c) for c in itertools.combinations(W, 6) if comps('ABCDEFG', c) == 1); check('QQ122', 'cheapest', best[0], 26); check('QQ122', 'prices', sorted(W[e] for e in best[1]), [1, 2, 4, 4, 6, 9])
W = dict(AB=7, AC=4, AD=9, BD=1, BE=7, BF=4, CD=5, CF=4, DF=6); D = {(a, b): 0 if a == b else 99 for a in 'ABCDEF' for b in 'ABCDEF'}
for e, w in W.items(): D[e[0], e[1]] = D[e[1], e[0]] = w
for k, a, b in itertools.product('ABCDEF', repeat=3): D[a, b] = min(D[a, b], D[a, k] + D[k, b])
odd = [v for v in 'ABCDEF' if sum(v in e for e in W) % 2]; a, b, c, d = odd; pair = min((D[a, b] + D[c, d], (a + b, c + d)), (D[a, c] + D[b, d], (a + c, b + d)), (D[a, d] + D[b, c], (a + d, b + c)))
check('QQ155', 'odd junctions', odd, ['A', 'C', 'E', 'F']); check('QQ155', 'pairs', (pair, D['A', 'C'], D['E', 'F']), ((15, ('AC', 'EF')), 4, 11)); check('QQ155', 'trip', sum(W.values()) + pair[0], 62)
F = sorted({(6, 8), (7, 8), (6, 9), (4, 6), (3, 7), (0, 4), (0, 5), (4, 3)})
def hull(P):
    def half(P):
        h = []
        for p in P:
            while len(h) > 1 and (h[-1][0] - h[-2][0]) * (p[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (p[0] - h[-2][0]) <= 0: h.pop()
            h.append(p)
        return h[:-1]
    return half(P) + half(P[::-1])
h = hull(F); check('QQ166', 'fires, corners', (len(F), sorted(h)), (8, [(0, 4), (0, 5), (4, 3), (6, 9), (7, 8)])); check('QQ166', 'fence', sum(math.dist(a, b) for a, b in zip(h, h[1:] + h[:1])), 19.6, .05)
check('QQ170', 'orders', math.factorial(10) // 32, 113400); check('QQ170', 'small case by hand', sum(all(o.index(2 * i) < o.index(2 * i + 1) for i in range(3)) for o in itertools.permutations(range(6))), 720 // 8)
H = [1, 3, 7, 8, 10, 20, 22]; one = lambda g: min(sum(abs(x - d) for x in g) for d in g); check('QQ174', 'least', min(one(H[:k]) + one(H[k:]) for k in range(1, 7)), 16); check('QQ174', 'the two groups', (one(H[:5]), one(H[5:])), (14, 2))
def loop(tail, ln):
    n = lambda i: i + 1 if i < tail + ln - 1 else tail
    a = b = 0
    while True:
        a = n(a); b = n(n(b))
        if a == b: break
    a = 0
    while a != b: a = n(a); b = n(b)
    return a
check('QQ183', 'always finds the start', all(loop(t, k) == t for t in range(0, 40) for k in range(1, 40)), True)
check('QQ199', 'seconds', (40 / (18 - 10), 60 / (14 - 10), 90 / (20 - 10), (90 - 60) / (20 - 14)), (5, 15, 9, 5))
check('QQ231', 'splits', (5 * 5, 4 * 6, 3 * 7), (25, 24, 21))
def noT(n):   # biggest triangle-free graph, small n by brute force
    E = list(itertools.combinations(range(n), 2)); best = 0
    for m in range(1 << len(E)):
        if bin(m).count('1') > best:
            S = {E[i] for i in range(len(E)) if m >> i & 1}
            if not any({(a, b), (a, c), (b, c)} <= S for a, b, c in itertools.combinations(range(n), 3)): best = len(S)
    return best
check('QQ231', 'rule on small cases', [noT(n) for n in (3, 4, 5, 6)], [n * n // 4 for n in (3, 4, 5, 6)])
St = [(16, 30), (35, 15), (36, 32), (65, 25), (66, 26), (85, 36)]
def trip(c):
    f = 18
    for i in c:
        if St[i][0] > f: return False
        f += St[i][1]
    return f >= 100
check('QQ241', 'fewest stops', min(r for r in range(7) for c in itertools.combinations(range(6), r) if trip(c)), 3); check('QQ241', 'the greedy one', trip((0, 2, 4)), True); check('QQ241', 'how far', (18 + 30, 48 + 32, 80 + 26), (48, 80, 106))
check('QQ302', 'spaces Euler needs, spaces the pipes allow', (9 - 6 + 2, 18 // 4), (5, 4))
T = [(1, 2), (2, 3), (3, 4), (4, 5), (2, 6), (6, 7), (7, 8)]
def far(s):
    d = {s: 0}; q = deque([s])
    while q:
        a = q.popleft()
        for x, y in T + [(y, x) for x, y in T]:
            if x == a and y not in d: d[y] = d[a] + 1; q.append(y)
    return max(d.values())
check('QQ313', 'best hut', min((far(h), h) for h in range(1, 9)), (3, 2)); V = set(range(1, 9)); peel = []
while len(V) > 1: lv = {v for v in V if sum(v in e for e in T if set(e) <= V) <= 1}; peel.append(sorted(lv)); V -= lv
check('QQ313', 'peeled', (peel, V), ([[1, 5, 8], [4, 7], [3, 6]], {2}))
G, C = [4, 8, 7, 3], [7, 5, 4, 5]; t = 0; run = []
for g_, c_ in zip(G, C): t += g_ - c_; run.append(t)
check('QQ371', 'running total', run, [-3, 0, 3, 1]); check('QQ371', 'totals', (sum(G), sum(C)), (22, 21)); check('QQ371', 'starts that work', [s for s in range(4) if all(sum(G[(s + i) % 4] - C[(s + i) % 4] for i in range(k)) >= 0 for k in range(1, 5))], [1])
tri = [(0, 0), (2, 0), (1, math.sqrt(3))]
def dists(p): return sum(abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / 2 for a, b in zip(tri, tri[1:] + tri[:1]))
check('QQ438', 'always 1.73', all(abs(dists((sum(w * c[0] for w, c in zip(ws, tri)), sum(w * c[1] for w, c in zip(ws, tri)))) - 1.73205) < 1e-4 for ws in ((.2, .3, .5), (.9, .05, .05), (1 / 3,) * 3, (.1, .1, .8))), True)
E = [(1, 2), (2, 3), (3, 4), (4, 1), (1, 3), (2, 4), (3, 5), (4, 5)]
def walk(v, left): return not left or any(walk(e[0] + e[1] - v, left - {e}) for e in left if v in e)
check('QQ449', 'starts that work', [v for v in range(1, 6) if walk(v, frozenset(E))], [1, 2]); check('QQ449', 'streets at each junction', [sum(v in e for e in E) for v in range(1, 6)], [3, 3, 4, 4, 2])
