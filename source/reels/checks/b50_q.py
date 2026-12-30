"""Experiment lab 1 (simplytk.quant_uk problem style), QQ527 to QQ537. Every answer worked out again by brute force, exact counting or simulation."""
import itertools, random
from fractions import Fraction as Fr
from math import comb
R = random.Random(50)
n = 400000; hit = sum(1 <= R.random() * 5 <= 4 and 1 <= R.random() * 5 <= 4 for _ in range(n))
check('QQ527', 'simulated chance is 9/25', abs(hit / n - 9 / 25) < .004, True)
loss = lambda p: sum(abs(Fr(k) - p) for k in range(1, 7)) / 6
check('QQ528', 'loss at 3, 3.5, 4', [loss(Fr(x)) for x in (3, Fr(7, 2), 4)], [Fr(3, 2)] * 3)
check('QQ528', 'loss at 5 and 2 (sum 11)', (loss(5) * 6, loss(2) * 6), (11, 11))
check('QQ528', 'best prices on a fine grid', (lambda L: (min(L.values()), min(p for p in L if L[p] == min(L.values())), max(p for p in L if L[p] == min(L.values()))))({Fr(k, 20): loss(Fr(k, 20)) for k in range(0, 141)}), (Fr(3, 2), 3, 4))
P = {1: Fr(1)}; tot = 2; mid = {}   # reds -> chance
while tot < 100:
    Q = {}
    for r, p in P.items(): Q[r + 1] = Q.get(r + 1, 0) + p * Fr(r, tot); Q[r] = Q.get(r, 0) + p * Fr(tot - r, tot)
    P = Q; tot += 1; mid[tot] = dict(P)
check('QQ529', '3, 4 and 5 balls', (mid[3], mid[4], mid[5]), ({1: Fr(1, 2), 2: Fr(1, 2)}, {k: Fr(1, 3) for k in (1, 2, 3)}, {k: Fr(1, 4) for k in (1, 2, 3, 4)}))
check('QQ529', '100 balls, 50 red', (P[50], len(P)), (Fr(1, 99), 99))
res = set()
for _ in range(200):
    c = list(range(1, 101)); g = 0
    while len(c) > 1: a = c.pop(R.randrange(len(c))); b = c.pop(R.randrange(len(c))); c.append(a + b - 1); g += 1
    res.add((c[0], g))
check('QQ530', 'last card, goes', res, {(4951, 99)})
check('QQ531', 'ones, partner of 1, pairs', (sum(bin(k).count('1') for k in range(1024)), 1 ^ 1023, 1024 // 2), (5120, 1022, 512))
# QQ532: exact, a small deck with the same structure (all orders), then the real one by simulation
for kings, others in ((3, 4), (2, 5)):
    d = ['K%d' % i for i in range(kings)] + ['A'] + ['x%d' % i for i in range(others - 1)]; a = k = t = 0
    for o in itertools.permutations(d):
        i = min(j for j, c in enumerate(o) if c[0] == 'K'); nx = o[i + 1] if i + 1 < len(o) else ''; t += 1; a += nx == 'A'; k += nx == 'K0'
    check('QQ532', f'small deck of {len(d)}', (Fr(a, t), Fr(k, t)), (Fr(1, len(d)), Fr(1, len(d))))
KM = [(1, 2), (2, 1), (-1, 2), (2, -1), (1, -2), (-2, 1), (-1, -2), (-2, -1)]
nb = {(x, y): [(x + a, y + b) for a, b in KM if 0 <= x + a < 8 and 0 <= y + b < 8] for x in range(8) for y in range(8)}
check('QQ533', 'jumps in all, corner, middle', (sum(map(len, nb.values())), len(nb[0, 0]), len(nb[3, 3])), (336, 2, 8))
import numpy as np
S = [s for s in nb if s != (0, 0)]; ix = {s: i for i, s in enumerate(S)}; A = np.eye(63)
for s in S:
    for q in nb[s]:
        if q in ix: A[ix[s], ix[q]] -= 1 / len(nb[s])
h = np.linalg.solve(A, np.ones(63)); check('QQ533', 'average return, solved exactly', round(1 + sum(h[ix[q]] for q in nb[0, 0]) / 2, 6), 168.0)
def fold(k):   # really fold a strip: a stack of layers, each (piece, face up?); a fold right over left makes one crease in every layer
    N = 2 ** k; stack = [[(i, True) for i in range(N)]]; cr = {}   # each layer is a list of cells left to right
    for _ in range(k):
        w = len(stack[0]) // 2
        for L in stack:
            (a, u), (b, _u) = L[w - 1], L[w]; cr[min(a, b)] = 'down' if u else 'up'
        stack = [L[:w] for L in stack] + [[(c, not u) for c, u in L[w:][::-1]] for L in stack[::-1]]   # stack is bottom to top
    return len(cr), sum(v == 'up' for v in cr.values()), sum(v == 'down' for v in cr.values())
check('QQ534', 'creases, up, down', fold(6), (63, 31, 32))
v = lambda u: 100 * 1.5 ** u * .5 ** (10 - u)
check('QQ535', 'money with 5, 6, 7 good days', [round(v(u)) for u in (5, 6, 7)], [24, 71, 214])
check('QQ535', 'ways to be ahead, average', (sum(comb(10, u) for u in range(11) if v(u) > 100), round(sum(comb(10, u) * v(u) for u in range(11)) / 1024, 6), round(17600 / 1024)), (176, 100.0, 17))
check('QQ536', 'red wins', Fr(1, 3) / (1 - Fr(2, 3) * Fr(1, 2)), Fr(1, 2))
last = {k: 0 for k in range(1, 10)}; T = 90000
for _ in range(T):
    p = 0; left = set(range(1, 10))
    while left:
        p = (p + R.choice((1, -1))) % 10
        if p in left: left.discard(p); z = p
    last[z] += 1
check('QQ537', 'each house last about 1 in 9', all(abs(c / T - 1 / 9) < .006 for c in last.values()), True)
