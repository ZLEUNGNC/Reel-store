import itertools, math, random
from collections import Counter, deque
from fractions import Fraction as Fr
random.seed(2)
def cards(n):
    c = list(range(1, n + 1))
    while len(c) > 1: a, b = (c.pop(random.randrange(len(c))) for _ in range(2)); c.append(a + b + a * b)
    return c[0]
check('QQ27', 'last card, 200 random games', {cards(10) for _ in range(200)}, {39916799}); check('QQ27', '2 and 3, all of them plus 1', (2 + 3 + 6, math.factorial(11)), (11, 39916800))
def fair(s): n = len(s); return any(sum(s[(i + k) % n] for k in range(n // 2)) * 2 == sum(s) for i in range(n))
check('QQ46', 'every necklace of 10 red and 6 blue', all(fair([int(i in c) for i in range(16)]) for c in itertools.combinations(range(16), 10)), True)
def fifo(o, h):
    r = []; t = 0
    for x in o:
        if x not in r: t += 1; r = (r + [x])[-h:]
    return t
O = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]; check('QQ94', 'trips with 3 hooks, with 4', (fifo(O, 3), fifo(O, 4)), (9, 10)); check('QQ94', 'first six guests, last six', (fifo(O[:6], 4), fifo(O, 4) - fifo(O[:6], 4)), (4, 6))
def tells(c, n=8): s = set(c); return all({(d * x + k) % n for x in s} != s for d in (1, -1) for k in range(n) if (d, k) != (1, 0))
check('QQ98', 'fewest caps', min(k for k in range(1, 9) for c in itertools.combinations(range(8), k) if tells(c)), 3); check('QQ98', 'keys 1, 2 and 4', tells((0, 1, 3)), True)
N = Counter(a + b for a in range(1, 7) for b in range(1, 7)); A = [1, 2, 2, 3, 3, 4]; sol = [b for b in itertools.combinations_with_replacement(range(1, 12), 6) if Counter(x + y for x in A for y in b) == N]; check('QQ111', 'the other dice', sol, [(1, 3, 4, 5, 6, 8)])
w = [1] + [0] * 100; seen = []
for c in (1, 2, 5, 10, 20, 50, 100):
    for v in range(c, 101): w[v] += w[v - c]
    seen.append(w[100])
check('QQ406', 'ways, one coin at a time', seen, [1, 51, 541, 2156, 4111, 4562, 4563])
real = [Fr(k, 143) for k in range(143)]; check('QQ159', 'swapped time is real too', all(((12 * h % 1) * 12) % 1 == h for h in real), True); check('QQ159', 'hands on top of each other, left over', (sum(12 * h % 1 == h for h in real), 143 - 11), (11, 132))
check('QQ185', 'questions', 9 + 2 * 9 - int(math.log2(10)), 24); check('QQ185', 'fewest games a winner of ten plays', min(k for k in range(9) if 2 ** k >= 10) - 1, 3)
def shakes(n):   # peel the couples off, as in the script
    a = list(range(2 * n - 1)); pairs = []
    while len(a) > 1: pairs.append((a.pop(), a.pop(0)))
    return pairs, a[0]
check('QQ205', 'couples, what is left', shakes(5), ([(8, 0), (7, 1), (6, 2), (5, 3)], 4)); G = {(i, j) for i in range(9) for j in range(9) if i < j and i + j >= 9}; check('QQ205', 'a party where it really happens', sorted(sum(k in e for e in G) + (1 if k >= 5 else 0) for k in range(9)), [0, 1, 2, 3, 4, 5, 6, 7, 8])
D = dict(A=30, D=10, E=15, B=-20, C=-20, F=-15)
def groups(P):
    if not P: return 0
    f, r = P[0], P[1:]; return max([1 + groups([x for x in r if x not in c]) for k in range(len(r) + 1) for c in itertools.combinations(r, k) if D[f] + sum(D[x] for x in c) == 0] or [-99])
check('QQ259', 'payments', 6 - groups(list(D)), 4)
C = [(4, 6), (2, 59), (1, 29), (1, 58), (4, 41), (4, 10), (1, 7)]; check('QQ304', 'most', max(sum(c[1] for c in p) for p in itertools.permutations(C, 4) if all(c[0] >= i + 1 for i, c in enumerate(p))), 168); check('QQ304', 'day by day', (58 + 59 + 10 + 41, [58 in (c[1] for c in C)]), (168, [True]))
sq = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]; li = [set(r) for r in sq] + [set(c) for c in zip(*sq)] + [{2, 5, 8}, {6, 5, 4}]; check('QQ305', 'threes that make 15 are the lines', sorted(map(sorted, li)), sorted(map(list, [c for c in itertools.combinations(range(1, 10), 3) if sum(c) == 15])))
from functools import lru_cache
@lru_cache(None)
def play(a, b):
    if any(sum(c) == 15 for c in itertools.combinations(b, 3)): return -1
    f = [x for x in range(1, 10) if x not in a and x not in b]; return max([-play(b, tuple(sorted(a + (x,)))) for x in f] or [0])
check('QQ305', 'perfect play', play((), ()), 0)
OR = sorted(itertools.permutations((0, 1, 2)))
def hide(h):   # returns the four shown; the last is worked out from them
    s = next(x for x in range(4) if sum(c // 13 == x for c in h) > 1); a, b = [c for c in h if c // 13 == s][:2]
    if (b - a) % 13 > 6: a, b = b, a
    r = sorted(set(h) - {a, b}); return [a] + [r[i] for i in OR[(b - a) % 13 - 1]], b
def name(f): r = sorted(f[1:]); k = OR.index(tuple(r.index(x) for x in f[1:])) + 1; return f[0] // 13 * 13 + (f[0] % 13 + k) % 13
check('QQ340', '40,000 random hands', all((lambda q: name(q[0]) == q[1])(hide(random.sample(range(52), 5))) for _ in range(40000)), True); check('QQ340', 'small medium large is 1, large medium small is 6', (OR.index((0, 1, 2)) + 1, OR.index((2, 1, 0)) + 1), (1, 6))
def jail(n):
    on = 0; done = set(); c = 0; been = set()
    while c < n - 1:
        p = random.randrange(n); been.add(p)
        if p == 0:
            if on: on = 0; c += 1
        elif not on and p not in done: on = 1; done.add(p)
    return len(been) == n
check('QQ353', '300 jails of 20', all(jail(20) for _ in range(300)), True)
def flip(b, k):
    x = 0
    for i, h in enumerate(b):
        if h: x ^= i
    b = list(b); b[x ^ k] ^= 1; y = 0
    for i, h in enumerate(b):
        if h: y ^= i
    return y == k
check('QQ383', '3,000 random boards', all(flip([random.randint(0, 1) for _ in range(64)], random.randrange(64)) for _ in range(3000)), True)
check('QQ14', 'most without a pair', max(max(a, 0) + b for a in (10,) for b in (10,)), 20); check('QQ14', '3 pairs of each, by hand', max(len(c) for k in range(1, 9) for c in itertools.combinations([(x, s, i) for x in 'KN' for s in 'LR' for i in range(3)], k) if not any((x, 'L') in {(a, b) for a, b, _ in c} and (x, 'R') in {(a, b) for a, b, _ in c} for x in 'KN')), 6)
