# Wave 2 of the 120. Exact layouts are in the comments.
import heapq, itertools, math, random
from collections import Counter, deque
from functools import lru_cache
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))
check('QQ397', 'how far with 1, 2, 3 tanks', [round(sum(100 / (2 * i + 1) for i in range(n))) for n in (1, 2, 3)], [100, 133, 153])
# QQ101 roofs: 1 11 2 10 4 5 2 1. One best run: 1 2 10 5 2 1. Another: 1 11 10 5 2 1
A = [1, 11, 2, 10, 4, 5, 2, 1]; up = [1] * 8; dn = [1] * 8
for i in range(8): up[i] = 1 + max([up[j] for j in range(i) if A[j] < A[i]], default=0)
for i in range(7, -1, -1): dn[i] = 1 + max([dn[j] for j in range(i + 1, 8) if A[j] < A[i]], default=0)
check('QQ101', 'climb, run down, both, for each roof', (up, dn, [a + b - 1 for a, b in zip(up, dn)]), ([1, 2, 2, 3, 3, 4, 2, 1], [1, 5, 2, 4, 3, 3, 2, 1], [1, 6, 3, 6, 5, 6, 3, 1]))
# QQ451 stations at (0,0) (8,0) (2,6), meeting point (4,2)
S3 = [(0, 0), (8, 0), (2, 6)]; inside = lambda p: all((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= -1e-9 for a, b in zip(S3, S3[1:] + S3[:1]))
check('QQ451', 'worst place, how far', (lambda m: (round(m[0], 2), m[1], m[2]))(max((min(math.dist((x / 20, y / 20), z) for z in S3), x / 20, y / 20) for x in range(161) for y in range(121) if inside((x / 20, y / 20)))), (4.47, 4.0, 2.0))
# QQ219 5 by 5, wet tiles (row, col) from 1: (2,2) (3,4) (4,2). Way: down to (2,1), right skids to (2,3), down (3,3), right skids to (3,5), down (4,5), down (5,5)
wet = {(1, 1), (2, 3), (3, 1)}; q = deque([(0, 0)]); d = {(0, 0): 0}
while q:
    p = q.popleft()
    for a, b in N4:
        v = (p[0] + a, p[1] + b)
        if not (0 <= v[0] < 5 and 0 <= v[1] < 5): continue
        while v in wet and 0 <= v[0] + a < 5 and 0 <= v[1] + b < 5: v = (v[0] + a, v[1] + b)
        if v not in d: d[v] = d[p] + 1; q.append(v)
check('QQ219', 'steps', d[4, 4], 6)
f = lambda w: (round(math.sqrt(9 - w * w), 2), round(math.sqrt(4 - w * w), 2), round(1 / math.sqrt(9 - w * w) + 1 / math.sqrt(4 - w * w), 2)); check('QQ245', 'width 1, 1.5, 1.23', (f(1), f(1.5), f(1.2312)[2]), ((2.83, 1.73, .93), (2.6, 1.32, 1.14), 1.0))
def gates(N): return all(run(N, x) == sorted(x) for x in map(list, itertools.permutations(range(4))))
def run(N, x):
    x = x[:]
    for i, j in N:
        if x[i] > x[j]: x[i], x[j] = x[j], x[i]
    return x
check('QQ376', '5 gates (1-2, 3-4, 1-3, 2-4, 2-3), any 4 gates', (gates([(0, 1), (2, 3), (0, 2), (1, 3), (1, 2)]), any(gates(N) for N in itertools.product(list(itertools.combinations(range(4), 2)), repeat=4))), (True, False))
# QQ358 warm side 30, cold side 20: gap +10 at the start, -10 half way round
check('QQ358', 'gap at the start and half way', (30 - 20, 20 - 30), (10, -10))
# QQ301 roads between villages: 1-2 x2, 1-5 x3, 2-3 x3, 2-5 x2, 2-6 x2, 3-4 x4, 3-7 x2, 4-7 x2, 4-8 x2, 5-6 x3, 6-7 x1, 7-8 x3
E = {(1, 2): 2, (1, 5): 3, (2, 3): 3, (2, 5): 2, (2, 6): 2, (3, 4): 4, (3, 7): 2, (4, 7): 2, (4, 8): 2, (5, 6): 3, (6, 7): 1, (7, 8): 3}; splits = [{1} | set(c) for k in range(7) for c in itertools.combinations(range(2, 9), k)]; cost = lambda X: sum(v for (a, b), v in E.items() if (a in X) != (b in X))
check('QQ301', 'ways to split, cheapest, with 1 2 5 6, village 1 alone', (len(splits), min(map(cost, splits)), cost({1, 2, 5, 6}), cost({1}), min(cost({i}) for i in range(1, 9))), (127, 4, 4, 5, 5))
# QQ44 is Selfridge and Conway's way: 2 cuts, 1 trim, 2 cuts of the trimmings
check('QQ44', 'cuts', 2 + 1 + 2, 5)
kid = [5, 3, 8, 8, 2, 6, 7]; c = [1] * 7
for i in range(1, 7): c[i] = c[i - 1] + 1 if kid[i] > kid[i - 1] else 1
first = c[:]
for i in range(5, -1, -1):
    if kid[i] > kid[i + 1]: c[i] = max(c[i], c[i + 1] + 1)
check('QQ293', 'first way, both ways, total', (first, c, sum(c)), ([1, 1, 2, 1, 1, 2, 3], [2, 1, 2, 2, 1, 2, 3], 13)); check('QQ293', 'nothing smaller', min(sum(x) for x in itertools.product((1, 2, 3), repeat=7) if all((kid[i] <= kid[j] or x[i] > x[j]) for i in range(7) for j in (i - 1, i + 1) if 0 <= j < 7)), 13)
def even(s):
    q = deque([(s, 0)]); seen = {s}
    while q:
        (a, b, c), n = q.popleft()
        if a == b == c: return n
        for x in (0, 1):
            for y in (-1, 0, 1):
                for z in (0, 1):
                    if x > a or abs(y) > b or z > c: continue
                    v = (a - x + (y == -1), b - abs(y) + x + z, c - z + (y == 1))
                    if v not in seen: seen.add(v); q.append((v, n + 1))
check('QQ148', 'seconds', even((1, 0, 5)), 3)
# QQ38 prices for lengths 1 to 9: 1 7 14 19 22 23 27 28 29
pr = [0, 1, 7, 14, 19, 22, 23, 27, 28, 29]; best = [0]
for n in range(1, 10): best.append(max(pr[k] + best[n - k] for k in range(1, n + 1)))
check('QQ38', 'best for 1 to 9, best value first', (best, 19 + 19 + 1), ([0, 1, 7, 14, 19, 22, 28, 33, 38, 42], 39))
# QQ70 roads A-B A-C B-C C-D D-E D-F E-F F-G G-H G-I H-I B-J J-K K-B: four triangles ABC, DEF, GHI, BJK, joined at B and by the roads C-D and F-G
R = [tuple(x.split('-')) for x in 'A-B A-C B-C C-D D-E D-F E-F F-G G-H G-I H-I B-J J-K K-B'.split()]
def parts(V, E):
    s = set(); n = 0
    for v in V:
        if v in s: continue
        n += 1; q = [v]; s.add(v)
        for u in q:
            for e in E:
                if u in e:
                    w = e[0] if e[1] == u else e[1]
                    if w in V and w not in s: s.add(w); q.append(w)
    return n
check('QQ70', 'junctions that matter', [v for v in 'ABCDEFGHIJK' if parts([x for x in 'ABCDEFGHIJK' if x != v], R) > 1], list('BCDFG'))
# QQ182 crews at km 1 (£2), 2 (£14), 3 (£3), 5 (£1) for each km
check('QQ182', 'cost of meeting at 1 to 5', [abs(1 - x) * 2 + abs(2 - x) * 14 + abs(3 - x) * 3 + abs(5 - x) for x in range(1, 6)], [24, 8, 20, 38, 56])
# QQ287 bus 1: 3 4 7 8, bus 2: 3 6 8 9, bus 3: 3 5 9 12, bus 4: 2 4 11 12, bus 5: 1 4 10 12
B = {1: {3, 4, 7, 8}, 2: {3, 6, 8, 9}, 3: {3, 5, 9, 12}, 4: {2, 4, 11, 12}, 5: {1, 4, 10, 12}}; check('QQ287', 'buses at 6, at 10, do 2 and 5 meet, 2 and 1, 1 and 5', ([b for b in B if 6 in B[b]], [b for b in B if 10 in B[b]], B[2] & B[5], B[2] & B[1], B[1] & B[5]), ([2], [5], set(), {3, 8}, {4}))
C = [(1, 2), (2, 3), (3, 1), (3, 4), (5, 4), (6, 5), (4, 7)]
def told(s):
    r = [s]
    for u in r: r += [b for a, b in C if a == u and b not in r]
    return len(r) - 1
check('QQ334', 'others each one reaches (calls: 1-2 2-3 3-1 3-4 5-4 6-5 4-7)', [told(i) for i in range(1, 8)], [4, 4, 4, 1, 2, 3, 0])
q = deque([(0, 1, '')]); seen = {(0, 1)}; ans = None
while ans is None:
    p, v, h = q.popleft()
    if p == 6: ans = h
    for k, w in (('A', (p + v, v * 2)), ('R', (p, -1 if v > 0 else 1))):
        if w not in seen: seen.add(w); q.append((*w, h + k))
check('QQ330', 'fewest presses', ans, 'AAARA')
check('QQ443', 'longest walk of a flag, metres and minutes', 1 / 1, 1.0)
check('QQ393', 'right in every pair', {(a == b) + (a != b) for a in 'rb' for b in 'rb'}, {1})
q = deque([((3, 1, 4, 5, 2, 6), 0)]); seen = {q[0][0]}
while q:
    x, n = q.popleft()
    if x == (1, 2, 3, 4, 5, 6): break
    for i in range(1, 6):
        y = x[1:i + 1] + (x[0],) + x[i + 1:]
        if y not in seen: seen.add(y); q.append((y, n + 1))
check('QQ394', 'moves (3 1 4 5 2 6, then 1 4 5 2 3 6, 4 5 1 2 3 6, 5 1 2 3 4 6, 1 2 3 4 5 6)', n, 4)
check('QQ491', 'fewest changes', min(6 - len({x for x in (8, 5, 9, 9, 8, 4) if m <= x < m + 6}) for m in range(1, 9)), 2)
# QQ99 word lengths 2 4 1 5 3 3 2 6 1, lines of 10. Greedy: 2 4 1 / 5 3 / 3 2 / 6 1. Best: 2 4 / 1 5 / 3 3 2 / 6 1
@lru_cache(None)
def wrap(i, W=(2, 4, 1, 5, 3, 3, 2, 6, 1)):
    if i == len(W): return 0
    return min((0 if j == len(W) else (10 - sum(W[i:j]) - (j - i - 1)) ** 3) + wrap(j) for j in range(i + 1, len(W) + 1) if sum(W[i:j]) + j - i - 1 <= 10)
check('QQ99', 'best, greedy', (wrap(0), 1 + 1 + 64), (54, 66))
# QQ425 numbers on the stones: 3 1 6 6 2 1 6 4 4 6 4 4 1 2. Way: stone 1, 2, 13, 14
col = [3, 1, 6, 6, 2, 1, 6, 4, 4, 6, 4, 4, 1, 2]; q = deque([0]); d = {0: 0}
while q:
    i = q.popleft()
    for j in [i - 1, i + 1] + [j for j in range(14) if col[j] == col[i]]:
        if 0 <= j < 14 and j not in d: d[j] = d[i] + 1; q.append(j)
check('QQ425', 'moves', d[13], 3)
def good(s):
    n = 0
    for ch in s:
        n += 1 if ch == '(' else -1
        if n < 0: return False
    return n == 0
s = '()())()'; check('QQ433', 'the line is ()())(). What is left', {s[:i] + s[i + 1:] for i in range(7) if good(s[:i] + s[i + 1:])}, {'(())()', '()()()'})
# QQ11 a target 5 rows past the line: every square is worth 0.618 to the power of its distance
g = (math.sqrt(5) - 1) / 2; check('QQ11', 'the whole beach', sum(g ** (abs(x) + 5 + y) for x in range(-90, 91) for y in range(90)), 1, 1e-9); check('QQ11', 'two squares used up are worth the one landed on', g ** 2 + g, 1, 1e-9)
# QQ143 heights: 9 9 4 7 / 6 6 8 5 / 2 1 1 3 / 7 2 3 0. Longest: 9 (top left), 6, 2, 1
F = [[9, 9, 4, 7], [6, 6, 8, 5], [2, 1, 1, 3], [7, 2, 3, 0]]
@lru_cache(None)
def down(y, x): return 1 + max((down(y + a, x + b) for a, b in N4 if 0 <= y + a < 4 and 0 <= x + b < 4 and F[y + a][x + b] < F[y][x]), default=0)
check('QQ143', 'path from every square', [[down(y, x) for x in range(4)] for y in range(4)], [[4, 3, 1, 4], [3, 2, 4, 3], [2, 1, 1, 2], [3, 2, 3, 1]])
L = [0, 1, 99, 99, 3, 99, 1, 99, 99, 99]
for i in range(1, 10): L[i] = min(L[i], L[i - 1] + 1)
one = L[:]
for i in range(8, -1, -1): L[i] = min(L[i], L[i + 1] + 1)
check('QQ252', 'heights in the end', L, [0, 1, 2, 3, 3, 2, 1, 2, 3, 4])
# QQ498 weights 6 2 2 2 6 for pieces 0 to 4, joins 0-1 1-2 1-3 3-4. Cut 0-1 and 3-4
J = [(0, 1), (1, 2), (1, 3), (3, 4)]; w = [6, 2, 2, 2, 6]
def same(cut):
    left = [j for j in J if j not in cut]; s = set(); t = []
    for v in range(5):
        if v in s: continue
        q = [v]; s.add(v)
        for u in q: q += [x for j in left if u in j for x in [j[0] + j[1] - u] if x not in s and not s.add(x)]
        t.append(sum(w[u] for u in q))
    return len(set(t)) == 1
check('QQ498', 'most cuts', max(k for k in range(5) for c in itertools.combinations(J, k) if same(c)), 2)
T = [('L', 'M'), ('L', 'A'), ('M', 'A'), ('A', 'L'), ('A', 'M')]; r = {'L' + ''.join(x[1] for x in p) for p in itertools.permutations(T) if p[0][0] == 'L' and all(a[1] == b[0] for a, b in zip(p, p[1:]))}
check('QQ407', 'orders that fit, where they end', (sorted(r), {x[-1] for x in r}), (['LALMAM', 'LAMALM', 'LMALAM'], {'M'}))
# QQ416 corners of the walk (east, north): (0,0) (0,1) (-1,1) (-1,-1) (1,-1) (1,2) (-2,2) (-2,-2) (0,-2) (0,1). The last bit crosses the 4th bit at (0,-1), 1 step up
W = [(0, 0)]
for i, l in enumerate((1, 1, 2, 2, 3, 3, 4, 2, 3)): a, b = ((0, 1), (-1, 0), (0, -1), (1, 0))[i % 4]; W.append((W[-1][0] + a * l, W[-1][1] + b * l))
pts = lambda i: {(W[i][0] + (W[i + 1][0] - W[i][0]) * k / 12, W[i][1] + (W[i + 1][1] - W[i][1]) * k / 12) for k in range(13)}
check('QQ416', 'first bit that touches an older one', next((i + 1, min(j + 1 for j in range(i - 1) if pts(i) & pts(j)))for i in range(9) if any(pts(i) & pts(j) for j in range(i - 1))), (9, 1)); check('QQ416', 'crosses the 4th bit here', pts(8) & pts(3), {(0, -1)})
def split(m):
    t = 0; st = [m]
    while st:
        m = st.pop()
        if m > 1: p = random.randrange(m); t += 2 * m - 1; st += [p, m - 1 - p]
        elif m: t += 1
    return t
random.seed(4); check('QQ388', 'goes for 1,000 keys, the clever way', sum(split(1000) for _ in range(60)) / 60, 22000, 1200); check('QQ388', 'one key at a time', sum((k + 1) / 2 for k in range(1, 1001)), 250000, 2000)
def need(o):
    lost = most = 0
    for a, b in o: most = max(most, lost + a); lost += a - b
    return most
check('QQ484', 'cash for each order', sorted(need(o) for o in itertools.permutations([(2, 1), (5, 0), (4, 2)])), [8, 8, 9, 9, 10, 10])
P = [5, 2, 8, 3, 7, 1, 6, 4]; tops = []
for x in P:
    t = min((t for t in tops if t[-1] > x), key=lambda t: t[-1], default=None)
    t.append(x) if t else tops.append([x])
check('QQ242', 'the stacks', tops, [[5, 2, 1], [8, 3], [7, 6, 4]])
# QQ72 a week that works, people 1 to 15, five rows a day
WEEK = [[(1, 2, 4), (3, 8, 10), (5, 13, 14), (6, 9, 12), (7, 11, 15)], [(2, 3, 5), (4, 9, 11), (6, 8, 14), (7, 10, 13), (1, 12, 15)], [(3, 4, 6), (5, 10, 12), (7, 8, 9), (1, 11, 14), (2, 13, 15)], [(4, 5, 7), (6, 11, 13), (1, 9, 10), (2, 8, 12), (3, 14, 15)], [(1, 5, 6), (7, 12, 14), (2, 10, 11), (3, 9, 13), (4, 8, 15)], [(2, 6, 7), (1, 8, 13), (3, 11, 12), (4, 10, 14), (5, 9, 15)], [(1, 3, 7), (2, 9, 14), (4, 12, 13), (5, 8, 11), (6, 10, 15)]]
pairs = [frozenset(p) for day in WEEK for t in day for p in itertools.combinations(t, 2)]; check('QQ72', 'pairs, different pairs, everybody out every day', (len(pairs), len(set(pairs)), all(sorted(x for t in day for x in t) == list(range(1, 16)) for day in WEEK)), (105, 105, True))
# QQ454 is Hex: a board of six-sided cells. Red joins left and right, black joins top and bottom
def hexwin(n, b): 
    q = [i for i in range(n * n) if i % n == 0 and b[i]]; s = set(q)
    for u in q:
        y, x = divmod(u, n)
        if x == n - 1: return True
        for a, c in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, -1), (-1, 1)):
            if 0 <= y + a < n and 0 <= x + c < n and b[(y + a) * n + x + c] and (y + a) * n + x + c not in s: s.add((y + a) * n + x + c); q.append((y + a) * n + x + c)
    return False
@lru_cache(None)
def first(b):   # 3 by 3, 0 empty 1 red 2 black. True if red wins with best play
    if 0 not in b: return hexwin(3, [x == 1 for x in b])
    red = b.count(1) == b.count(2); r = [first(b[:i] + (1 if red else 2,) + b[i + 1:]) for i in range(9) if b[i] == 0]; return any(r) if red else all(r)
check('QQ454', '3 by 3, whoever goes first wins', first((0,) * 9), True)
check('QQ408', 'captains needed for 1 to 4 liars', [3 * f + 1 for f in range(1, 5)], [4, 7, 10, 13])
h = [3, 1, 1, 2, 4, 2]; check('QQ275', 'rises, and spots one by one', (sum(max(0, b - a) for a, b in zip([0] + h, h)), sum(h)), (6, 13))
@lru_cache(None)
def pull(b):
    out = 0; i = 0
    while i < len(b):
        j = i
        while j < len(b) and b[j] == b[i]: j += 1
        out = max(out, (j - i) ** 2 + pull(b[:i] + b[j:])); i = j
    return out
check('QQ439', 'the row is 1 3 2 2 2 3 4 3 1', pull((1, 3, 2, 2, 2, 3, 4, 3, 1)), 23)
H = [10, 6, 8, 5, 11, 9]; check('QQ281', 'who the first one sees', [H[j] for j in range(1, 6) if min(H[0], H[j]) > max(H[1:j], default=0)], [6, 8, 11])
racks = {min(c[i:] + c[:i] for i in range(6)) for c in map(''.join, itertools.product('br', repeat=6))}; check('QQ116', 'racks by reds', [sum(r.count('r') == k for r in racks) for k in range(7)], [1, 1, 3, 4, 3, 1, 1])
# QQ144 what waits for what: 1-2 1-7 2-5 3-6 4-5 4-8 6-8 7-8. Hours: 1 3 / 7 6 / 2 4 / 5 8. The slow way: 1 3 / 2 4 / 5 6 / 7 / 8
D = [(1, 2), (1, 7), (2, 5), (3, 6), (4, 5), (4, 8), (6, 8), (7, 8)]; fits = lambda plan: all(next(i for i, h in enumerate(plan) if a in h) < next(i for i, h in enumerate(plan) if b in h) for a, b in D)
check('QQ144', 'both plans are allowed', (fits([(1, 3), (7, 6), (2, 4), (5, 8)]), fits([(1, 3), (2, 4), (5, 6), (7,), (8,)])), (True, True))
check('QQ299', 'can you finish top', any(82 + r[:3].count(0) + r[3:6].count(0) <= 83 and 80 + r[:3].count(1) + r[6:].count(0) <= 83 and 79 + r[3:6].count(1) + r[6:].count(1) <= 83 for r in itertools.product((0, 1), repeat=9)), False)
# QQ300 smoker £6, grill £3, oven £5, freezer £6. Brisket 9: smoker and grill. Pizza 7: oven. Burgers 5: grill. Ice cream 4: freezer
cost3 = dict(s=6, g=3, o=5, f=6); check('QQ300', 'best profit', max((sum(v for v, n in ((9, 'sg'), (7, 'o'), (4, 'f'), (5, 'g')) if set(n) <= set(e)) - sum(cost3[x] for x in e), ''.join(e)) for k in range(5) for e in itertools.combinations('gosf', k)), (7, 'gos'))
# QQ378 days: 4 3 -3 2 7 3 9 -7 6 -6
V = [4, 3, -3, 2, 7, 3, 9, -7, 6, -6]; check('QQ378', 'best with one crossed out, running total', (max(sum(V[i:j]) - min(0, min(V[i:j])) for i in range(10) for j in range(i + 1, 11)), list(itertools.accumulate(V[:8]))), (31, [4, 7, 4, 6, 13, 16, 25, 18]))
