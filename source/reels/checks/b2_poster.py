import itertools, math
from collections import deque
n = 5; up = [sum(range(1, n - k + 2)) for k in range(1, n + 1)]; down = [sum(range(1, n - 2 * k + 2)) for k in range(1, n + 1) if n - 2 * k + 1 > 0]; check('QQ3', 'up, down', (up, down, sum(up) + sum(down)), ([15, 10, 6, 3, 1], [10, 3], 48))
A, B, C = (0, 0), (1, 0), (.3, .9); L = lambda P, Q, t: (P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t)
def cross(a, b, c, d): x1, y1, x2, y2, x3, y3, x4, y4 = *a, *b, *c, *d; q = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4); t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / q; return L(a, b, t)
ar = lambda a, b, c: abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2; D, E_, F_ = L(B, C, 1 / 3), L(C, A, 1 / 3), L(A, B, 1 / 3); p, q, r = cross(A, D, B, E_), cross(B, E_, C, F_), cross(C, F_, A, D)
check('QQ31', 'share', ar(p, q, r) / ar(A, B, C), 1 / 7, 1e-9)
W = ['.W.W.', '.W...', 'W.W.W', '.W...', '...W.']; wet = {(r, c) for r in range(5) for c in range(5) if W[r][c] == 'W'}; ln = [{(r, c) for c in range(5)} for r in range(5)] + [{(r, c) for r in range(5)} for c in range(5)]
check('QQ76', 'pushes', min(k for k in range(11) for s in itertools.combinations(ln, k) if wet <= set().union(*s)), 3); check('QQ76', 'three on their own', {(1, 1), (2, 0), (4, 3)} <= wet, True); check('QQ76', 'row 3, column 2, column 4', wet <= ln[2] | ln[6] | ln[8], True)
def squares(w, h, best=99):   # fewest whole-metre squares
    H = [0] * w; b = [best]
    def go(k):
        if k >= b[0]: return
        m = min(H)
        if m == h: b[0] = k; return
        i = H.index(m); e = i
        while e < w and H[e] == m: e += 1
        for s in range(min(e - i, h - m), 0, -1):
            for j in range(i, i + s): H[j] += s
            go(k + 1)
            for j in range(i, i + s): H[j] -= s
    go(0); return b[0]
check('QQ165', 'fewest', squares(11, 13, 9), 6); T = [(0, 0, 7), (7, 0, 6), (0, 7, 4), (4, 7, 4), (8, 6, 5), (7, 6, 1)]; g = [[0] * 13 for _ in range(11)]
for x, y, s in T:
    for a in range(x, x + s):
        for b in range(y, y + s): g[b][a] += 1
check('QQ165', 'these 6 fit (x, y, size)', all(v == 1 for r_ in g for v in r_), True); check('QQ165', 'greedy', 1 + 5 + 2, 8)
c = [sum((r + k) % 4 == j for r in range(10) for k in range(10)) for j in range(4)]; check('QQ191', 'spaces of each colour, (row + column) % 4', c, [25, 26, 25, 24])
Q = [(x, y, a, b) for a in range(1, 5) for b in range(0, 5) for x in range(5) for y in range(5) if all(0 <= u < 5 and 0 <= v < 5 for u, v in ((x + a, y + b), (x + a - b, y + b + a), (x - b, y + a)))]; check('QQ233', 'squares, straight ones', (len(Q), sum(b == 0 for *_, b in Q)), (50, 30)); check('QQ233', 'tilted by box size', [sum(b and a + b == s for *_, a, b in Q) for s in (2, 3, 4)], [9, 8, 3])
X, Y = [2, 4, 5, 8, 10], [4, 6, 8, 9]; check('QQ247', 'most', max(2, 0) + 4 + max(5, 6) + 8 + max(10, 9), 30)
def ride(t, i, tr):
    if i >= len(tr[t]): return 0
    v = tr[t][i]; r_ = [ride(t, i + 1, tr)]
    if v in tr[1 - t]: r_.append(ride(1 - t, tr[1 - t].index(v) + 1, tr))
    return v + max(r_)
check('QQ247', 'every route', max(ride(0, 0, (X, Y)), ride(1, 0, (X, Y))), 30)
m = lambda s: int(s.split(':')[0]) * 60 + int(s.split(':')[1]); a = [m(t) for t in '9:00 9:10 9:20 9:35 9:40 9:50 10:00'.split()]; d = [m(t) for t in '9:25 9:15 9:55 9:45 10:20 9:58 10:05'.split()]; busy = [sum(x <= t < y for x, y in zip(a, d)) for t in range(540, 621)]; check('QQ258', 'platforms', max(busy), 3); check('QQ258', 'when it is 3', [t for t in range(540, 621) if busy[t - 540] == 3], list(range(580, 585)) + list(range(590, 595)))
def paint(s):
    n = len(s); st = '.' * n; seen = {st: 0}; q = deque([st])
    while q:
        u = q.popleft()
        if u == s: return seen[u]
        for i in range(n):
            for j in range(i + 1, n + 1):
                for c in 'RBG':
                    v = u[:i] + c * (j - i) + u[j:]
                    if v not in seen: seen[v] = seen[u] + 1; q.append(v)
check('QQ303', 'goes', paint('RBRGRBR'), 4)
def siding(o):
    s = []; nx = 1
    for w in o:
        s.append(w)
        while s and s[-1] == nx: s.pop(); nx += 1
    return not s
check('QQ377', '2 4 1 3 works', siding((2, 4, 1, 3)), False); check('QQ377', 'orders that work', sum(siding(p) for p in itertools.permutations((1, 2, 3, 4))), 14)
# 431: the side-swap rule = parity of how many lines you are on the left of; two fields that share an edge differ by exactly one line
check('QQ431', 'neighbours always differ', all((bin(k).count('1') + bin(k ^ 1 << j).count('1')) % 2 for k in range(256) for j in range(8)), True)
S = [(0, c) for c in range(8)] + [(7, c) for c in range(1, 7)]; check('QQ446', 'these 14 are safe', (len(S), any(abs(a - c) == abs(b - d) for (a, b), (c, d) in itertools.combinations(S, 2))), (14, False)); check('QQ446', 'diagonals', len({r + c for r in range(8) for c in range(8)}), 15)
kn = lambda a, b: {abs(a[0] - b[0]), abs(a[1] - b[1])} == {1, 2}; box = [(r, c) for r in range(2) for c in range(4)]; check('QQ450', 'jumps from each square in a 2 by 4 box', [sum(kn(a, b) for b in box) for a in box], [1] * 8); check('QQ450', 'one colour is safe', any(kn(a, b) for a, b in itertools.combinations([(r, c) for r in range(8) for c in range(8) if (r + c) % 2 == 0], 2)), False)
check('QQ456', 'rectangles', sum((9 - w) * (9 - h) for w in range(1, 9) for h in range(1, 9)), 1296); check('QQ456', 'pairs of lines', math.comb(9, 2), 36)
check('QQ494', 'sizes', [n for n in range(3, 40) if (n - 2) ** 3 == 6 * (n - 2) ** 2], [8]); check('QQ494', '3 wide inside', (3 ** 3, 6 * 9), (27, 54))
G = {1: 3, 2: 1, 3: 5, 4: 2, 5: 2, 6: 4}; go = [k for k in G if (lambda s: [s := G[s] for _ in range(20)])(k)]; check('QQ221', 'loop', (lambda f: f)([1, G[1], G[G[1]], G[G[G[1]]], G[G[G[G[1]]]]]), [1, 3, 5, 2, 1]); check('QQ221', 'nobody is free', all(k in G for k in G.values()), True)
check('QQ232', 'pentagons', 720 / (5 * (120 - 108)), 12); check('QQ232', 'Euler, 0 to 40 hexagons', all((5 * 12 + 6 * h) / 3 - (5 * 12 + 6 * h) / 2 + 12 + h == 2 for h in range(41)), True)
def slide():   # 2 by 3 version: can the last two be swapped?
    s = (1, 2, 3, 4, 5, 0); seen = {s}; q = [s]
    while q:
        u = q.pop(); z = u.index(0)
        for k in range(6):
            if abs(z // 3 - k // 3) + abs(z % 3 - k % 3) == 1:
                v = list(u); v[z], v[k] = v[k], v[z]; v = tuple(v)
                if v not in seen: seen.add(v); q.append(v)
    return (1, 2, 3, 5, 4, 0) in seen, len(seen)
check('QQ10', 'small version: swap reachable, half the orders', slide(), (False, 360))
