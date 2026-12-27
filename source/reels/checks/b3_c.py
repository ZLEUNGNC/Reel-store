# Wave 3 of the 120. Exact layouts are in the comments.
import heapq, itertools, math
from collections import Counter, deque
from functools import lru_cache
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))
# QQ468 caves 1 to 6 in a line, tanks in 1 and 6. Start in 3, swim to 4 and back
check('QQ468', 'fewest tunnels', min(2 * (b - a) for a in range(1, 7) for b in range(a, 7) if a - 1 <= 2 and 6 - b <= 2), 2)
# QQ273 reach of the sprinkler at each metre 0 to 12: 4 0 0 2 2 2 1 2 1 1 1 2 1 (0 is broken). Turn on 0, 5, 7, 11
r = [4, 0, 0, 2, 2, 2, 1, 2, 1, 1, 1, 2, 1]; wet = lambda c: all(any(i - r[i] <= x + .5 <= i + r[i] for i in c) for x in range(12)); check('QQ273', '0 5 7 11 works, any 3', (wet((0, 5, 7, 11)), any(wet(c) for c in itertools.combinations(range(13), 3))), (True, False))
# QQ251 strengths 1 4 3 7 4 5, person 4 is the 7
S = [1, 4, 3, 7, 4, 5]; check('QQ251', 'score as it grows', [min(S[a:b]) * (b - a) for a, b in ((3, 4), (3, 5), (3, 6), (2, 6), (1, 6), (0, 6))], [7, 8, 12, 12, 15, 6]); check('QQ251', 'best', max(min(S[a:b]) * (b - a) for a in range(4) for b in range(4, 7)), 15)
side = math.sqrt(9 + 16 - 24 * math.cos(math.radians(150))); check('QQ29', 'side', round(side, 2), 6.77)
def where(s):   # a point 3, 4 and 5 from the corners of a triangle with this side
    x = (9 - 16 + s * s) / (2 * s); y = math.sqrt(9 - x * x); return math.dist((x, y), (s / 2, s * math.sqrt(3) / 2))
check('QQ29', 'the last corner is 5 away', where(side), 5, 1e-9)
ang = lambda a, b, c: round(math.degrees(math.acos((c * c - a * a - b * b) / (2 * a * b)))); check('QQ123', 'between 60 and 70, 70 and 90, 60 and 90', (ang(60, 70, 90), ang(70, 90, 60), ang(60, 90, 70)), (93, 138, 129))
# QQ459 you are at (1,1). Friends at (2,1) (2,2) (3,3) (1,3) (0,2) and one beside you
an = [round(math.degrees(math.atan2(y - 1, x - 1))) for x, y in ((2, 1), (2, 2), (3, 3), (1, 3), (0, 2))]; check('QQ459', 'angles, most in 90 degrees plus the one beside you', (an, max(sum(a <= b <= a + 90 for b in an) for a in an) + 1), ([0, 45, 45, 90, 135], 5))
bad = set()
for a in range(14):
    for b in range(a, 14):
        t = [tuple(sorted(p)) for k in range(1, 14) for p in ((a - k, b), (a, b - k), (a - k, b - k)) if min(p) >= 0]
        if not any(p in bad for p in t): bad.add((a, b))
check('QQ237', 'bad pairs', sorted(bad), [(0, 0), (1, 2), (3, 5), (4, 7), (6, 10), (8, 13)])
# QQ269 books (width, height): 1x1, 2x3, 2x3, 1x1, 1x1, 1x1, 1x2. Shelves: 1 / 2 / 4 books
bk = [(1, 1), (2, 3), (2, 3), (1, 1), (1, 1), (1, 1), (1, 2)]
@lru_cache(None)
def shelf(i): return 0 if i == 7 else min(max(h for w, h in bk[i:j]) + shelf(j) for j in range(i + 1, 8) if sum(w for w, h in bk[i:j]) <= 4)
check('QQ269', 'best, filling every shelf', (shelf(0), 3 + 3 + 2), (6, 8))
# QQ465 weights 1 4 2 5 2 3 1
B = [1, 4, 2, 5, 2, 3, 1]; check('QQ465', 'cut costs, lowest', ([a + b for a, b in zip(B, B[1:])], min(B[0] + B[i - 1] + B[i] + B[j - 1] + B[j] + B[-1] for i in range(1, 6) for j in range(i + 1, 7))), ([5, 6, 7, 7, 5, 4], 11))
# QQ280 doors A-B A-G B-C B-D B-E B-F B-G C-E. Way: A G B C E B D B F
E = [tuple(x.split('-')) for x in 'A-B A-G B-C B-D B-E B-F B-G C-E'.split()]; nb = {v: [a if b == v else b for a, b in E if v in (a, b)] for v in 'ABCDEFG'}; q = deque((v, frozenset(v), 0) for v in nb); seen = {(v, frozenset(v)) for v in nb}
while True:
    v, got, n = q.popleft()
    if len(got) == 7: break
    for w in nb[v]:
        k = (w, got | {w})
        if k not in seen: seen.add(k); q.append((*k, n + 1))
check('QQ280', 'doors', n, 8); check('QQ280', 'the way in the picture', all(b in nb[a] for a, b in zip('AGBCEBDB', 'GBCEBDBF')) and len(set('AGBCEBDBF')) == 7, True)
@lru_cache(None)
def ways(a, b): return 1 if 0 in (a, b) else ways(a - 1, b) + ways(a, b - 1) + ways(a - 1, b - 1)
check('QQ52', 'corners (1,1) (2,1) (2,2) (3,3) (7,7)', [ways(*p) for p in ((1, 1), (2, 1), (2, 2), (3, 3), (7, 7))], [3, 5, 13, 63, 48639])
# QQ223 roads A-B 1, B-C 2, A-C 3, C-D 4, B-D 5, D-E 6, C-E 7
R = dict(AB=1, BC=2, AC=3, CD=4, BD=5, DE=6, CE=7)
def tree(c):
    g = {x: {x} for x in 'ABCDE'}
    for a, b in c:
        if g[a] is g[b]: return False
        m = g[a] | g[b]
        for x in m: g[x] = m
    return True
check('QQ223', 'cheapest four networks', sorted(sum(R[e] for e in c) for c in itertools.combinations(R, 4) if tree(c))[:4], [13, 14, 14, 14])
fav = {0: 1, 1: 0, 2: 3, 3: 4, 4: 2, 5: 4, 6: 5, 7: 6}; happy = lambda o: all(fav[o[i]] in (o[i - 1], o[(i + 1) % len(o)]) for i in range(len(o)))
check('QQ181', 'most at a table (favourites 0-1 1-0 2-3 3-4 4-2 5-4 6-5 7-6)', max(k for k in range(2, 9) if any(happy(o) for c in itertools.combinations(range(8), k) for o in itertools.permutations(c))), 3)
# QQ286 queue: R G Y R Y G G R Y. Swap places 2 and 8, then 3 and 4, then 6 and 9
t = list('RGYRYGGRY'); wrong = sum(a != b for a, b in zip(t, 'RRRYYYGGG'))
for i, j in ((2, 8), (3, 4), (6, 9)): t[i - 1], t[j - 1] = t[j - 1], t[i - 1]
check('QQ286', 'sorted, how many were wrong', (''.join(t), wrong), ('RRRYYYGGG', 6))
q = ['ABCDEF']; seen = set(q)
for s in q:
    for v in (s[1:] + s[0], s[0] + s[2:] + s[1]):
        if v not in seen: seen.add(v); q.append(v)
check('QQ448', 'orders', len(seen), 720)
def rings(n):
    s = (1,) * n; d = {s: 0}; q = deque(d)
    while q:
        u = q.popleft()
        for k in range(n):
            if k == 0 or (u[k - 1] and not any(u[:k - 1])):
                v = u[:k] + (1 - u[k],) + u[k + 1:]
                if v not in d: d[v] = d[u] + 1; q.append(v)
    return d[(0,) * n]
check('QQ6', 'moves for 1 to 7 rings', [rings(n) for n in range(1, 8)], [1, 2, 5, 10, 21, 42, 85])
check('QQ327', 'cables at each box after adding 1-3 and 2-4', Counter(x for c in ((1, 2), (3, 4), (1, 3), (2, 4)) for x in c), Counter({1: 2, 2: 2, 3: 2, 4: 2}))
# QQ81 cables S-A 4, S-B 9, A-C 8, B-C 2, C-T 7, A-T 20, B-T 12
W = dict(SA=4, SB=9, AC=8, BC=2, CT=7, AT=20, BT=12); routes = [('SA', 'AT'), ('SB', 'BT'), ('SA', 'AC', 'CT'), ('SB', 'BC', 'CT'), ('SA', 'AC', 'BC', 'BT'), ('SB', 'BC', 'AC', 'AT')]
check('QQ81', 'no boost, boost on that route, best', (min(sum(W[e] for e in x) for x in routes), 18 - 9, min(sum(W[e] for e in x) - max(W[e] for e in x) for x in routes)), (18, 9, 4))
# QQ160 bunches 0-1-2, 3-4, 5-6-7-8. Mouldy: 0, 3, 5, 8
bun = [{0, 1, 2}, {3, 4}, {5, 6, 7, 8}]; check('QQ160', 'clean ones if you take out 0, 3, 5, 8', [sum(len(b) for b in bun if not b & ({0, 3, 5, 8} - {m})) for m in (0, 3, 5, 8)], [3, 2, 0, 0])
up = lambda r: all(a < b for a, b in zip(r, r[1:])); a, b = (1, 3, 5, 4), (1, 2, 3, 7); check('QQ476', 'swaps that work', [m for m in itertools.product((0, 1), repeat=4) if up([y if k else x for x, y, k in zip(a, b, m)]) and up([x if k else y for x, y, k in zip(a, b, m)]) and sum(m) <= 1], [(0, 0, 0, 1)])
# QQ225 heights: 2 6 7 5 9 / 5 7 6 8 3 / 7 2 1 1 5 / 9 2 6 7 4 / 8 8 8 5 5. The lake: (3,2) (3,3) (3,4) (4,2), counting rows and columns from 1. It spills at (3,5), height 5
H = [[int(x) for x in s.split()] for s in '2 6 7 5 9/5 7 6 8 3/7 2 1 1 5/9 2 6 7 4/8 8 8 5 5'.split('/')]; h = [(H[y][x], y, x) for y in range(5) for x in range(5) if y in (0, 4) or x in (0, 4)]; lv = {(y, x): v for v, y, x in h}; heapq.heapify(h)
while h:
    l, y, x = heapq.heappop(h)
    for a, b in N4:
        v = (y + a, x + b)
        if 0 <= v[0] < 5 and 0 <= v[1] < 5 and v not in lv: lv[v] = max(l, H[v[0]][v[1]]); heapq.heappush(h, (lv[v], *v))
check('QQ225', 'water in each square', {k: v - H[k[0]][k[1]] for k, v in lv.items() if v > H[k[0]][k[1]]}, {(2, 1): 3, (2, 2): 4, (2, 3): 4, (3, 1): 3})
check('QQ361', 'left, right, off', (27 // 2, (3 ** 4 - 3) // 2), (13, 39))
def pick(k, A=(3, 4, 6, 5), C=(9, 1, 2, 5, 8, 3)):
    best = ()
    for i in range(k + 1):
        for p in itertools.combinations(A, i):
            for q in itertools.combinations(C, k - i):
                for z in itertools.combinations(range(k), i): x, y = iter(p), iter(q); best = max(best, tuple(next(x) if n in z else next(y) for n in range(k)))
    return best
check('QQ184', 'code', pick(5), (9, 8, 6, 5, 3))
# QQ154 seats: 0 2 | 1 3 | 5 6 | 4 7 | 9 8. Couples 0-1, 2-3, 4-5, 6-7, 8-9. Swap 2 with 1, then 6 with 4
seat = [0, 2, 1, 3, 5, 6, 4, 7, 9, 8]; done = lambda s: all(s[i] // 2 == s[i + 1] // 2 for i in range(0, 10, 2))
def sw(s, i, j): s = s[:]; s[i], s[j] = s[j], s[i]; return s
check('QQ154', 'with 1 swap, with 2', (any(done(sw(seat, i, j)) for i, j in itertools.combinations(range(10), 2)), done(sw(sw(seat, 1, 2), 5, 6))), (False, True))
lapA, lapB = [2, 6, 18, 54], [3, 12, 48, 192]
@lru_cache(None)
def race(n): return min(min(sum(lapA[:k]), sum(lapB[:k])) + (0 if k == n else 5 + race(n - k)) for k in range(1, n + 1))
check('QQ312', 'best, never stopping, stopping every lap', (race(4), sum(lapA), 4 * 2 + 3 * 5), (21, 80, 23))
@lru_cache(None)
def table(n): return 1 if n < 2 else table(n - 1) + sum(table(k) * table(n - 2 - k) for k in range(n - 1))
check('QQ59', '1 to 10 people', [table(n) for n in range(1, 11)], [1, 2, 4, 9, 21, 51, 127, 323, 835, 2188])
c = [1, 0, 0, 0, 0, 0]; hist = [c]
for _ in range(7): c = [c[i - 1] + c[(i + 1) % 6] for i in range(6)]; hist.append(c)
check('QQ345', 'the ring after 2, 3, 5, 6, 7 steps', [hist[k] for k in (2, 3, 5, 6, 7)], [[2, 0, 1, 0, 1, 0], [0, 3, 0, 2, 0, 3], [0, 11, 0, 10, 0, 11], [22, 0, 21, 0, 21, 0], [0, 43, 0, 42, 0, 43]])
P = [(1, 1), (2, 2), (3, 3), (4, 1), (2, 3), (3, 5), (4, 7), (5, 4), (1, 5), (6, 1)]; line = lambda p, q: [z for z in P if (q[0] - p[0]) * (z[1] - p[1]) == (q[1] - p[1]) * (z[0] - p[0])]
check('QQ85', 'best line (rocks: 1,1 2,2 3,3 4,1 2,3 3,5 4,7 5,4 1,5 6,1)', max((line(p, q) for p, q in itertools.combinations(P, 2)), key=len), [(1, 1), (2, 3), (3, 5), (4, 7)])
# QQ187 tiles (left, bottom, right, top): 1 1 3 3, 3 1 4 2, 3 2 4 4, 1 3 2 4, 2 3 3 4
T = [(1, 1, 3, 3), (3, 1, 4, 2), (3, 2, 4, 4), (1, 3, 2, 4), (2, 3, 3, 4)]; dots = Counter(p for a, b, c, d in T for p in ((a, b), (a, d), (c, b), (c, d)))
check('QQ187', 'areas, single dots', ([(c - a) * (d - b) for a, b, c, d in T], sorted(p for p in dots if dots[p] % 2)), ([4, 1, 2, 1, 1], [(1, 1), (1, 4), (4, 1), (4, 4)]))
# QQ296 the flights that matter: here-R 88, here-S 106, R-P 43, P-home 91, S-home 184
check('QQ296', 'one change, two changes', (106 + 184, 88 + 43 + 91), (290, 222))
def patch(have, n):
    reach = 0; add = []; have = sorted(have)
    while reach < n:
        if have and have[0] <= reach + 1: reach += have.pop(0)
        else: add.append(reach + 1); reach += reach + 1
    return add
check('QQ145', 'coins to add', patch([1, 5, 10], 60), [2, 4, 23, 46])
# QQ190 sales each hour: 1 2 1 2 6 7 5 1. Best shifts start at hours 2, 4 and 6
s8 = [1, 2, 1, 2, 6, 7, 5, 1]; check('QQ190', 'best three shifts', max((sum(s8[i] + s8[i + 1] for i in t), tuple(i + 1 for i in t)) for t in itertools.combinations(range(7), 3) if t[1] - t[0] > 1 and t[2] - t[1] > 1), (23, (2, 4, 6)))
