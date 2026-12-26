import itertools, math
from fractions import Fraction as Fr
check('QQ24', '12 corners, 3 colours', 12 // 3, 4)
def bumps(m):
    a, b, n = -1.0, 0.0, 0   # speeds, wall on the right is mirrored: light one between
    v1, v2 = 1.0, 0.0
    while True:
        if v1 > v2: v1, v2 = ((m - 1) * v1 + 2 * v2) / (m + 1), ((1 - m) * v2 + 2 * m * v1) / (m + 1); n += 1
        elif v2 > 0: v2 = -v2; n += 1
        else: return n
        if v2 > 0 and v1 <= v2: v2 = -v2; n += 1
        if v1 <= v2 and v2 <= 0: return n
check('QQ48', '100 times', bumps(100), 31); check('QQ48', '10,000 times', bumps(10000), 314); check('QQ48', 'each jump, in radiuses', 2 * math.atan(1 / 10), .2, .001)
check('QQ64', 'path', math.pi / 2 * 2, 3.14, .002)
h = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]; w = [min(max(h[:i + 1]), max(h[i:])) - h[i] for i in range(12)]; check('QQ68', 'water', w, [0, 0, 1, 0, 1, 2, 1, 0, 0, 1, 0, 0]); check('QQ68', 'total', sum(w), 6)
R = [(0, 0, 6, 4), (3, 2, 9, 7), (5, -1, 8, 3), (1, 5, 4, 9)]; I = lambda *r: max(0, min(a[2] for a in r) - max(a[0] for a in r)) * max(0, min(a[3] for a in r) - max(a[1] for a in r))
check('QQ88', 'sizes', [I(r) for r in R], [24, 30, 12, 12]); check('QQ88', 'overlaps', sorted([I(a, b) for a, b in itertools.combinations(R, 2) if I(a, b)], reverse=True), [6, 3, 3, 2]); check('QQ88', 'three at once', sum(I(*c) for c in itertools.combinations(R, 3)), 1); check('QQ88', 'covered', sum(any(a <= x < c and b <= y < d for a, b, c, d in R) for x in range(-2, 12) for y in range(-2, 12)), 65)
check('QQ128', 'half empty', 12 * (1 - 1 / math.sqrt(2)), 3.5, .05); check('QQ128', 'time left', 12 / math.sqrt(2), 8.5, .05)
check('QQ207', 'digits in the number of minutes', len(str(int(math.exp(100 - .5772156649)))), 44)
check('QQ240', 'semicircle', 100 ** 2 / math.pi / 2, 1592, .6); check('QQ240', 'rectangle', max(x * (100 - 2 * x) for x in range(51)), 1250); check('QQ240', 'a quarter more', 1591.5 / 1250, 1.25, .03)
dr = lambda a: 30 * (2 - math.sin(a)) / math.cos(a); best = min((dr(math.radians(k / 10)), k / 10) for k in range(0, 890)); check('QQ363', 'angle upstream', best[1], 30, .2); check('QQ363', 'swept', best[0], 52, .1); check('QQ363', 'straight across', dr(0), 60)
def ruler(n, k): return any({b - a for a, b in itertools.combinations((0,) + c + (n,), 2)} >= set(range(1, n + 1)) for c in itertools.combinations(range(1, n), k - 2))
check('QQ400', '5 marks', ruler(13, 5), False); check('QQ400', '6 marks', ruler(13, 6), True); check('QQ400', 'these marks', {b - a for a, b in itertools.combinations((0, 1, 2, 6, 10, 13), 2)} >= set(range(1, 14)), True)
n = 200000; check('QQ441', 'volume', sum((2 * math.sqrt(.25 - z * z)) ** 2 for z in ((i + .5) / n - .5 for i in range(n))) / n, 2 / 3, 1e-6)
def res(E, a, b, N):   # solve a resistor network
    A = [[Fr(0)] * (N + 1) for _ in range(N)]
    for x, y in E: A[x][x] += 1; A[y][y] += 1; A[x][y] -= 1; A[y][x] -= 1
    A[a][N] += 1; A[b][N] -= 1; A[b] = [Fr(0)] * (N + 1); A[b][b] = Fr(1)
    for i in range(N):
        p = next(r for r in range(i, N) if A[r][i]); A[i], A[p] = A[p], A[i]; q = A[i][i]; A[i] = [v / q for v in A[i]]
        for r in range(N):
            if r != i and A[r][i]: q = A[r][i]; A[r] = [u - q * v for u, v in zip(A[r], A[i])]
    return A[a][N]
check('QQ462', 'cube', res([(a, a | 1 << k) for a in range(8) for k in range(3) if not a >> k & 1], 0, 7, 8), Fr(5, 6))
r = 1.0
for _ in range(200): r = 2 + r / (1 + r)
check('QQ472', 'ladder', r, 2.73, .003); check('QQ489', 'area', 3 * math.pi * 25 / 32, 7.4, .05); check('QQ489', '3/8 of 1/4 of 78.5', 78.54 * 3 / 32, 7.4, .05)
H = [1, 8, 6, 2, 5, 4, 8, 3, 7]; check('QQ495', 'most', max((min(H[i], H[j]) * (j - i), i + 1, j + 1) for i in range(9) for j in range(i + 1, 9)), (49, 2, 9))
k = 0; n = 0
while n < 1000:
    k += 1
    if '9' not in str(k): n += 1
check('QQ262', '1,000th floor', k, 1331)
T = [(2, 9, 10), (3, 7, 15), (5, 12, 12), (15, 20, 10), (19, 24, 8)]; f = lambda x: max([z for a, b, z in T if a <= x < b] or [0]); check('QQ428', 'changes', sum(f(x) != f(x - .5) for x in range(1, 30)), 7)
