import itertools
from collections import deque
cake = lambda n: 1 + n + n * (n - 1) // 2 + n * (n - 1) * (n - 2) // 6; flat = lambda n: 1 + n + n * (n - 1) // 2
check('QQ16', 'pieces after each cut', [cake(n) for n in range(6)], [1, 2, 4, 8, 15, 26]); check('QQ16', 'parts of the blade', [flat(3), flat(4)], [7, 11])
# 25: half of every tablet on each side (C = 1, D = 2)
check('QQ25', 'each side is one C and one D', (sum(.5 for _ in range(2)), sum(.5 for _ in range(2))), (1, 1))
def reach(W): return {abs(sum(a * w for a, w in zip(s, W))) for s in itertools.product((-1, 0, 1), repeat=len(W))}
def upto(W):
    r = reach(W); n = 0
    while n + 1 in r: n += 1
    return n
check('QQ26', 'best four weights', max((upto(W), W) for W in itertools.combinations(range(1, 45), 4)), (40, (1, 3, 9, 27))); check('QQ26', '9 - 3 - 1', 9 - 3 - 1, 5)
def sweets(p):
    s = [p]
    for _ in range(200): p = sorted([x - 1 for x in p if x > 1] + [len(p)], reverse=True); s.append(p)
    return s
s = sweets([15]); check('QQ43', 'first rounds', s[:4], [[15], [14, 1], [13, 2], [12, 2, 1]]); check('QQ43', 'ends at', s[-1], [5, 4, 3, 2, 1]); check('QQ43', 'rounds needed', s.index([5, 4, 3, 2, 1]) > 0, True)
def parts(n, m=99):
    if n == 0: yield []; return
    for k in range(min(n, m), 0, -1):
        for r in parts(n - k, k): yield [k] + r
check('QQ43', 'every start ends there', all(sweets(p)[-1] == [5, 4, 3, 2, 1] for p in parts(15)), True)
S = [3, 1, 4, 4, 5, 2, 2, 6, 3]; L = [1] * 9
for i in range(1, 9):
    if S[i] > S[i - 1]: L[i] = L[i - 1] + 1
M = L[:]
for i in range(7, -1, -1):
    if S[i] > S[i + 1]: M[i] = max(M[i], M[i + 1] + 1)
check('QQ92', 'left to right', L, [1, 1, 2, 1, 2, 1, 1, 2, 1]); check('QQ92', 'then right to left', M, [2, 1, 2, 1, 2, 1, 1, 2, 1]); check('QQ92', 'biscuits', sum(M), 13)
check('QQ92', 'nothing smaller works', min(sum(c) for c in itertools.product((1, 2, 3), repeat=9) if all((S[i] <= S[i + 1] or c[i] > c[i + 1]) and (S[i + 1] <= S[i] or c[i + 1] > c[i]) for i in range(8))), 13)
B = [(3, 6), (7, 2), (4, 7), (5, 3), (2, 4)]
def make(o):
    a = b = 0
    for i in o: a += B[i][0]; b = max(a, b) + B[i][1]
    return b
check('QQ117', 'as they came in', make(range(5)), 28); check('QQ117', 'best', min(make(o) for o in itertools.permutations(range(5))), 24); check('QQ117', 'the rule gives order 5 1 3 4 2', make([4, 0, 2, 3, 1]), 24)
H = [1, 2, 3, 4, 5, 6]; check('QQ162', 'tallest', max(sum(a) for r in range(1, 6) for a in itertools.combinations(H, r) for q in range(1, 6) for b in itertools.combinations(sorted(set(H) - set(a)), q) if sum(a) == sum(b)), 10); check('QQ162', 'towers', (6 + 4, 5 + 3 + 2), (10, 10))
def pizza(P):
    if not P: return 0
    n = len(P); return max(P[i] + pizza([P[(i + k) % n] for k in range(2, n - 1)]) for i in range(n))
P = [8, 9, 8, 6, 1, 1]; check('QQ171', 'most bites', pizza(P), 16); check('QQ171', 'taking the 9 first', 9 + pizza([6, 1, 1]), 15); check('QQ171', 'taking the first 8', 8 + pizza([8, 6, 1]), 16)
d = {10: 0}; q = deque([10])
while q:
    a = q.popleft()
    for b in [a - 1] + ([a // 2] if a % 2 == 0 else []) + ([a // 3] if a % 3 == 0 else []):
        if b >= 0 and b not in d: d[b] = d[a] + 1; q.append(b)
check('QQ276', 'days', d[0], 4); e = lambda n: 0 if n == 0 else 1 + min([e(n - 1)] + ([e(n // 2)] if n % 2 == 0 else []) + ([e(n // 3)] if n % 3 == 0 else [])); check('QQ276', 'halving first', 1 + e(5), 5)
T = [(1, 2), (4, 3), (3, 1)]
def grown(o):
    t = m = 0
    for i in o: t += T[i][0]; m = max(m, t + T[i][1])
    return m
check('QQ283', 'soonest', min(grown(o) for o in itertools.permutations(range(3))), 9); check('QQ283', 'slowest grower first', grown([1, 0, 2]), 9); check('QQ283', 'planting', sum(a for a, _ in T), 8)
check('QQ332', 'moves for 2 crosses', 5 * 2 - 2, 8); check('QQ332', 'spaces at the end', 1 + (8 - 1), 8)
def coins(c): return set(sum(x) for r in range(len(c) + 1) for x in itertools.combinations(c, r)) >= set(range(1, 100))
C = (1, 2, 5, 10, 20, 50); check('QQ398', '7 coins', any(coins(c) for c in itertools.combinations_with_replacement(C, 7) if sum(c) >= 99), False); check('QQ398', 'these 8', coins((1, 1, 2, 5, 10, 10, 20, 50)), True)
def cups(n, k):
    d = {0: 0}; q = deque([0]); F = [sum(1 << i for i in c) for c in itertools.combinations(range(n), k)]
    while q:
        a = q.popleft()
        for f in F:
            if a ^ f not in d: d[a ^ f] = d[a] + 1; q.append(a ^ f)
    return d[2 ** n - 1]
check('QQ405', 'moves', cups(7, 3), 3)
def mould(S):
    S = set(S)
    while True:
        n = {(x, y) for x in range(5) for y in range(5) if (x, y) not in S and sum(((x + a, y + b) in S) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))) >= 2}
        if not n: return len(S)
        S |= n
cells = [(x, y) for x in range(5) for y in range(5)]; check('QQ418', 'any 4 can do it', any(mould(c) == 25 for c in itertools.combinations(cells, 4)), False); check('QQ418', 'the diagonal', mould([(i, i) for i in range(5)]), 25)
from functools import lru_cache
@lru_cache(None)
def chomp(h):   # h = height of each column, chilli at the bottom left; does the player to move win?
    m = [(x, y) for x in range(len(h)) for y in range(h[x])]
    if m == [(0, 0)]: return False
    return any(not chomp(tuple(k if i < x else min(k, y) for i, k in enumerate(h))) for x, y in m if (x, y) != (0, 0))
check('QQ427', 'first player wins on every bar up to 4 by 6', all(chomp((b,) * a) for a in range(1, 7) for b in range(1, 5) if a * b > 1), True)
def flips(s):
    s = tuple(s); d = {s: 0}; q = deque([s])
    while q:
        a = q.popleft()
        if a == tuple(sorted(a)): return d[a]
        for k in range(2, len(a) + 1):
            b = a[:k][::-1] + a[k:]
            if b not in d: d[b] = d[a] + 1; q.append(b)
P = [4, 6, 1, 2, 5, 3]; check('QQ493', 'flips', flips(P), 5); check('QQ493', 'bad joins', [(a, b) for a, b in zip(P, P[1:] + [7]) if abs(a - b) != 1], [(4, 6), (6, 1), (2, 5), (5, 3), (3, 7)])
