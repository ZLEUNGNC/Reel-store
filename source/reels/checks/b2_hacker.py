import itertools, math, heapq
from functools import lru_cache
def door(s):
    seen = {s}; q = [s]
    while q:
        a = q.pop()
        for i, j, k in ((0, 1, 2), (0, 2, 1), (1, 2, 0)):
            if a[i] and a[j]:
                b = list(a); b[i] -= 1; b[j] -= 1; b[k] += 2; b = tuple(b)
                if b not in seen: seen.add(b); q.append(b)
    return any(sorted(x)[:2] == [0, 0] for x in seen)
check('QQ37', 'door opens', door((13, 15, 17)), False); check('QQ37', 'a case that works', door((1, 4, 2)), True); check('QQ37', 'gaps', (15 - 13, 17 - 15, 17 - 13), (2, 2, 4))
N = range(1, 101); check('QQ40', 'missing', [(a, b) for a in N for b in N if a < b and sum(N) - a - b == 5000 and sum(x * x for x in N) - a * a - b * b == 337050], [(20, 30)]); check('QQ40', 'totals', (sum(N), sum(x * x for x in N)), (5050, 338350))
check('QQ140', 'code', ''.join(map(str, next(itertools.islice(itertools.permutations(range(1, 8)), 999, None)))), '2436571')
F = [sum('11' not in format(i, f'0{n}b') for i in range(2 ** n)) for n in range(1, 11)]; check('QQ151', 'safe ways', F, [2, 3, 5, 8, 13, 21, 34, 55, 89, 144])
def pat(p, used, n):
    t = 1 if n >= 4 else 0
    for q in range(9):
        if q in used: continue
        a, b = divmod(p, 3); c, d = divmod(q, 3)
        if (a + c) % 2 == 0 and (b + d) % 2 == 0 and ((a + c) // 2 * 3 + (b + d) // 2) not in used: continue
        t += pat(q, used | {q}, n + 1)
    return t
c = [pat(k, frozenset({k}), 1) for k in range(9)]; check('QQ194', 'corner, side, middle, all', (c[0], c[1], c[4], sum(c)), (38042, 43176, 64240, 389112))
K = {1: (6, 8), 2: (7, 9), 3: (4, 8), 4: (3, 9, 0), 5: (), 6: (1, 7, 0), 7: (2, 6), 8: (1, 3), 9: (2, 4), 0: (4, 6)}; v = {k: 1 for k in K}; T = [10]; two = None
for _ in range(6): v = {k: sum(v[j] for j in K[k]) for k in K}; T.append(sum(v.values())); two = two or dict(v)
check('QQ253', 'totals', T, [10, 20, 46, 104, 240, 544, 1256]); check('QQ253', 'keys after one jump', two, {1: 2, 2: 2, 3: 2, 4: 3, 5: 0, 6: 3, 7: 2, 8: 2, 9: 2, 0: 2})
h = [1, 1, 2, 3, 5]; heapq.heapify(h); j = []
while len(h) > 1: a = heapq.heappop(h) + heapq.heappop(h); j.append(a); heapq.heappush(h, a)
check('QQ260', 'joins', j, [2, 4, 7, 12]); check('QQ260', 'flashes', sum(j), 25); check('QQ260', 'S O H E L', 5 * 1 + 3 * 2 + 2 * 3 + 4 + 4, 25)
on = [1] * 16
for p in range(16):
    for q in range(16):
        if q // 4 == p // 4 or q % 4 == p % 4: on[q] ^= 1
check('QQ325', 'all off', on, [0] * 16)
P = [13, 1, 5, 19, 15, 13, 2, 18, 2, 3]; one = lambda s: max([0] + [s[j] - s[i] for i in range(len(s)) for j in range(i + 1, len(s))]); S = [(one(P[:k]) + one(P[k:]), k, one(P[:k]), one(P[k:])) for k in range(1, 10)]; check('QQ333', 'best cut', max(S)[0], 34); check('QQ333', 'cut after the 19', (one(P[:4]), one(P[4:])), (18, 16)); check('QQ333', 'one trade', one(P), 18)
D = [{(r, c), (r, c + 1)} for r in range(5) for c in range(4)] + [{(r, c), (r + 1, c)} for r in range(4) for c in range(5)]
def match(cells):   # biggest number of pairs that don't overlap
    L = [p for p in cells if sum(p) % 2 == 0]; m = {}
    def go(p, seen):
        for q in ((p[0] + 1, p[1]), (p[0] - 1, p[1]), (p[0], p[1] + 1), (p[0], p[1] - 1)):
            if q in cells and q not in seen:
                seen.add(q)
                if q not in m or go(m[q], seen): m[q] = p; return True
        return False
    return sum(go(p, set()) for p in L)
cells = {(r, c) for r in range(5) for c in range(5)}; light = {p for p in cells if sum(p) % 2}; check('QQ362', 'light squares, all hit, pairs that fit', (len(light), all(d & light for d in D), match(cells)), (12, True, 12))
low = [(a, b, c) for a in range(1, 5) for b in range(1, 5) for c in range(1, 5) if (a + b + c) % 4 == 0]; codes = low + [tuple(x + 4 for x in t) for t in low]
check('QQ364', 'codes', (len(low), len(codes)), (16, 32)); check('QQ364', 'always opens', all(any(sum(x == y for x, y in zip(t, c)) >= 2 for c in codes) for t in itertools.product(range(1, 9), repeat=3)), True); check('QQ364', 'high ones add up to a multiple of 4 too', all(sum(c) % 4 == 0 for c in codes), True)
def pile(good, lies):   # chips one at a time; a bad tester says whatever 'lies' says
    P = []; k = 0
    for i, g in enumerate(good):
        if not P: P.append(i); continue
        t = P[-1]; says = g if good[t] else lies >> k & 1; k += 1
        if says: P.append(i)
        else: P.pop()
    return good[P[-1]]
check('QQ387', 'top one is always good (9 chips)', all(pile(g, l) for g in itertools.product((0, 1), repeat=9) if sum(g) > 4 for l in range(256)), True)
# 389: the walk from the top right on every small grid, and the count for 100 by 100
check('QQ389', 'most', 100 + 100 - 1, 199)
def walk(G, x):
    r, c, n = 0, len(G[0]) - 1, 0
    while r < len(G) and c >= 0:
        n += 1
        if G[r][c] == x: return True, n
        if G[r][c] > x: c -= 1
        else: r += 1
    return False, n
W = [[(max(0, 0) + (46 if r + c < 4 else 48 if r + c >= 4 else 0)) for c in range(5)] for r in range(5)]; check('QQ389', 'worst 5 by 5 takes 9', walk(W, 47), (False, 9))
def spiral():
    x = y = 0; dx, dy = 1, 0; n = 1; yield 0, 0
    while True:
        for _ in range(2):
            for _ in range(n): x += dx; y += dy; yield x, y
            dx, dy = -dy, dx
        n += 1
def hunt(s, v):
    for t, (a, b) in enumerate(spiral(), 1):
        if a + b * t == s + v * t: return True
check('QQ396', 'always found', all(hunt(s, v) for s in range(-6, 7) for v in range(-6, 7)), True)
x = y = 0; dx, dy = 0, 1; tr = [(0, 0)]
for k in range(4):
    for ch in 'GGGLGRGGL':
        if ch == 'G': x += dx; y += dy
        elif ch == 'L': dx, dy = -dy, dx
        else: dx, dy = dy, -dx
    tr.append((x, y))
check('QQ422', 'after each time round', tr, [(0, 0), (-1, 5), (-6, 4), (-5, -1), (0, 0)])
def sure(ps): return all(any(a in g and b in g for a, b in ps) for g in itertools.combinations(range(8), 4))
al = list(itertools.combinations(range(8), 2)); check('QQ455', 'groups of 3, 3, 2', sure([p for g in ((0, 1, 2), (3, 4, 5), (6, 7)) for p in itertools.combinations(g, 2)]), True); check('QQ455', 'pairs', len(al), 28); check('QQ455', 'any 6 pairs are enough', any(sure(c) for c in itertools.combinations(al, 6)), False)
check('QQ471', 'spent, profit', (100 + 7 - 10, 100 - 97), (97, 3)); check('QQ471', 'always 100 back', all(p + max(100 - p, 0) - max(p - 100, 0) == 100 for p in range(0, 300)), True)
C = [4, 3, 2, 5, 6, 7, 2, 5, 5]
@lru_cache(None)
def big(n): return 0 if n == 0 else max([-1] + [int(str(big(n - c) or '') + str(d)) if big(n - c) >= 0 else -1 for d, c in enumerate(C, 1) if c <= n])
def brute(n):
    b = -1
    def go(s, left):
        nonlocal b
        if left == 0: b = max(b, int(s)); return
        for d, c in enumerate(C, 1):
            if c <= left: go(s + str(d), left - c)
    go('', n); return b
check('QQ474', 'biggest', brute(9), 7772); check('QQ474', 'keys that cost 2, 3', ([i + 1 for i, c in enumerate(C) if c == 2], [i + 1 for i, c in enumerate(C) if c == 3]), ([3, 7], [2]))
