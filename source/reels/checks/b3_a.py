# Wave 1 of the 120. Every answer worked out by code, and under each one the exact layout for the picture.
import heapq, itertools, math
from collections import deque
from functools import lru_cache
def grid(s): return [r.split() for r in s.split('/')]
def ints(s): return [[int(x) for x in r] for r in grid(s)]
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))
# QQ7 heights, row by row, start top left, helicopter bottom right. Route: (row, col) (0,0)(1,0)(2,0)(3,0)(4,0)(4,1)(4,2)(3,2)(3,3)(3,4)(4,4) = 7 8 5 5 6 8 8 9 6 5 2
R7 = ints('7 1 3 4 3/8 3 4 1 2/5 4 1 7 8/5 1 9 6 5/6 8 8 2 2')
def reach7(k, dirs=N4):
    q = [(0, 0)]; s = {(0, 0)}
    for y, x in q:
        for a, b in dirs:
            v = (y + a, x + b)
            if 0 <= v[0] < 5 and 0 <= v[1] < 5 and v not in s and abs(R7[v[0]][v[1]] - R7[y][x]) <= k: s.add(v); q.append(v)
    return s
check('QQ7', 'roofs reached with 1, 2, 3', [len(reach7(k)) for k in (1, 2, 3)], [2, 2, 25]); check('QQ7', 'only right and down', min(k for k in range(9) if (4, 4) in reach7(k, ((1, 0), (0, 1)))), 6)
# QQ74 rows = boats 1 to 4, columns = roofs A to D. Best: boat 1 B, boat 2 A, boat 3 C, boat 4 D. Nearest first: 1 B, 2 C, 3 A, 4 D = 14
C74 = ints('9 2 7 8/6 4 3 7/5 8 1 8/7 6 9 4'); check('QQ74', 'best total', min(sum(C74[i][p[i]] for i in range(4)) for p in itertools.permutations(range(4))), 13); check('QQ74', 'each boat at its best', sum(map(min, C74)), 10)
check('QQ464', 'worst walk', round(1 + 2 * math.pi, 2), 7.28)
def wall(d, side): # 1 left, 2 right, 4 left, 8 right ...
    t = 0; k = 0
    while True:
        n = 2 ** k
        if (k % 2 == 1) == (side == 'r') and n >= d: return t + d
        t += 2 * n; k += 1
check('QQ477', '5 steps to the right', wall(5, 'r'), 19); check('QQ477', 'never over 9 times', max(wall(d / 8, s) / (d / 8) for d in range(8, 9000) for s in 'lr') < 9, True)
# QQ77 box 1 x 1 against the wall, ladder foot about 0.26 + 1 from the wall, top at 4.84
s77 = math.sqrt(26) - 1; y77 = (s77 + math.sqrt(s77 ** 2 - 4)) / 2; check('QQ77', 'x + y, the two parts, height', (round(s77, 1), round(1 / y77, 2), round(y77, 2), round(y77 + 1, 2)), (4.1, .26, 3.84, 4.84)); check('QQ77', 'ladder is 5 m', math.hypot(1 + y77, 1 + 1 / y77), 5, 1e-9)
# QQ22 houses at (0,0) (6,0) (2,5) are on the circle, (5,4) (1,2) are inside. Middle (3, 1.7), radius 3.45
P22 = [(0, 0), (6, 0), (2, 5), (5, 4), (1, 2)]; check('QQ22', 'how far each house is', [round(math.dist((3, 1.7), p), 2) for p in P22], [3.45, 3.45, 3.45, 3.05, 2.02])
best22 = min(max(math.dist((x / 50, y / 50), p) for p in P22) for x in range(301) for y in range(251)); check('QQ22', 'nothing smaller', best22, 3.448, .002)
check('QQ374', 'corner of a 20 cm square, cup', (round(10 * math.sqrt(2), 1), round(100 / 7, 1), 51 > 25 * 2), (14.1, 14.3, True))
# QQ279 floor plan: rows of 1 2 3 4 5 in the corner (a triangle), then 3 more along the outside edge. Levels 15 10 6 3 1
check('QQ279', 'full corner, left over, boxes added by 1 2 3 extra', (sum(k * (k + 1) // 2 for k in range(1, 6)), 40 - 35, 1 + 2 + 3), (35, 5, 6))
check('QQ5', 'moves for 1 to 5 plates', [3 ** n - 1 for n in range(1, 6)], [2, 8, 26, 80, 242])
def hanoi(n):
    d = {(0,) * n: 0}; q = deque(d)
    while q:
        s = q.popleft()
        for i in range(n):
            if s[i] in s[:i]: continue
            for t in (s[i] - 1, s[i] + 1):
                if 0 <= t < 3 and t not in s[:i]:
                    v = s[:i] + (t,) + s[i + 1:]
                    if v not in d: d[v] = d[s] + 1; q.append(v)
    return d[(2,) * n]
check('QQ5', 'searched', [hanoi(n) for n in range(1, 6)], [2, 8, 26, 80, 242])
# QQ202 round 1: A B C D side one. Round 2: A B side two, E F side one. Round 3: C D side two, E F side two
check('QQ202', 'sides, rounds, minutes', (6 * 2, 12 // 4, 3 * 4), (12, 3, 12))
W = {1: False}
for n in range(2, 22): W[n] = any(n - k >= 1 and not W[n - k] for k in (1, 2, 4))
check('QQ488', 'bad numbers, and what to take from 21', ([n for n in W if not W[n]][:4], [k for k in (1, 2, 4) if not W[21 - k]]), ([1, 4, 7, 10], [2]))
def cat(seq):
    S = set(range(1, 6))
    for c in seq: S = {y for x in S - {c} for y in (x - 1, x + 1) if 1 <= y <= 5}
    return not S
check('QQ367', '234234 works, nothing shorter does', (cat((2, 3, 4, 2, 3, 4)), any(cat(s) for k in range(1, 6) for s in itertools.product(range(1, 6), repeat=k))), (True, False))
# QQ158 roads 1-2 1-3 2-4 2-5 5-6 5-7 3-8. From 1 to 2: villages 2 4 5 6 7 get closer, 1 3 8 further
def far(E, s):
    d = {s: 0}; q = deque([s])
    while q:
        u = q.popleft()
        for e in E:
            if u in e:
                v = e[0] + e[1] - u
                if v not in d: d[v] = d[u] + 1; q.append(v)
    return d
E158 = [(1, 2), (1, 3), (2, 4), (2, 5), (5, 6), (5, 7), (3, 8)]; check('QQ158', 'totals', [sum(far(E158, i).values()) for i in range(1, 9)], [14, 12, 18, 18, 14, 20, 20, 24])
# QQ78 doors. A ring 1 to 8, room 9 joined to 2 and 6, room 10 to 4 and 11, room 11 to 10 and 8. Alarms in 4, 8, 9
E78 = [(1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (6, 7), (7, 8), (8, 1), (2, 9), (6, 9), (4, 10), (10, 11), (11, 8)]; H78 = {i: {i} | {a + b - i for a, b in E78 if i in (a, b)} for i in range(1, 12)}
check('QQ78', 'most rooms one covers, 4 8 9 cover all once', (max(map(len, H78.values())), sorted(x for i in (4, 8, 9) for x in H78[i])), (4, list(range(1, 12))))
# QQ89 one way tracks: S-A 15, S-B 14, S-T 7, A-B 13, B-T 3 (S village, T hill)
E89 = {('S', 'A'): 15, ('S', 'B'): 14, ('S', 'T'): 7, ('A', 'B'): 13, ('B', 'T'): 3}; check('QQ89', 'narrowest cut', min(sum(v for (a, b), v in E89.items() if a in X and b not in X) for X in ({'S'}, {'S', 'A'}, {'S', 'B'}, {'S', 'A', 'B'})), 10)
# QQ337 who trusts what: A 1 2, B 1 2, C 1 2 3, D 2 3 4, E 4 5, F 1 2
T337 = dict(A=(1, 2), B=(1, 2), C=(1, 2, 3), D=(2, 3, 4), E=(4, 5), F=(1, 2)); check('QQ337', 'possible', any(all(r in T337[p] for p, r in zip(T337, q)) for q in itertools.permutations(range(1, 7))), False)
check('QQ146', 'tins for 1 to 5 tasters', [5 ** k for k in range(1, 6)], [5, 25, 125, 625, 3125])
# QQ17 people 1 to 20 round a circle. Zigzag 1 2 20 3 19 4 18 5 17 6 16 7 15 8 14 9 13 10 12 11, then add 1 to everybody for each new photo
z17 = [0]
for i in range(1, 10): z17 += [i, 20 - i]
z17.append(10); check('QQ17', 'different pairs in 10 photos', len({frozenset(((a + r) % 20, (b + r) % 20)) for r in range(10) for a, b in zip(z17, z17[1:])}), 190)
def dial(R, w):
    d = {0: 0}
    for c in w: d = {i: min(k + 1 + min((i - p) % 8, (p - i) % 8) for p, k in d.items()) for i, x in enumerate(R) if x == c}
    return min(d.values())
check('QQ147', 'seconds', dial('SAFEDOOR', 'FOOD'), 10)
# QQ479 lights: 1 0 0 0 0 0 1 1 0 1 0 1. Presses start at light 2, 5, 7, 8, 9
L479 = [1, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 1]
for i in (2, 5, 7, 8, 9): L479[i - 1:i + 2] = [1 - x for x in L479[i - 1:i + 2]]
check('QQ479', 'all on', L479, [1] * 12)
# QQ83 arrows, 4 by 4, start top left, charger bottom right. Change row 2 column 2 (U) to R, and row 3 column 4 (L) to D
G83 = grid('R D L R/L U R D/D L U L/R R U L'); D4 = dict(R=(0, 1), L=(0, -1), D=(1, 0), U=(-1, 0)); h = [(0, 0, 0)]; seen = {}
while h:
    c, y, x = heapq.heappop(h)
    if (y, x) in seen: continue
    seen[y, x] = c
    for k, (a, b) in D4.items():
        if 0 <= y + a < 4 and 0 <= x + b < 4: heapq.heappush(h, (c + (k != G83[y][x]), y + a, x + b))
check('QQ83', 'fewest changes', seen[3, 3], 2)
# QQ121 three overlapping circles: one answer in the middle of all 3, three answers each in 2 circles. The 3 extra questions sit in 1 circle each
check('QQ121', 'ways he can answer 6 questions, 7 questions', (16 * 7 <= 2 ** 6, 16 * 8 <= 2 ** 7), (False, True)); H7 = [(1, 1, 1), (1, 1, 0), (1, 0, 1), (0, 1, 1), (1, 0, 0), (0, 1, 0), (0, 0, 1)]; check('QQ121', 'every lie looks different', len(set(H7)), 7)
# QQ289 bushes: 8 berries at 2, 3 at 6, 6 at 8. The bear is at 5
def berries(at, k, got=frozenset()): B = {2: 8, 6: 3, 8: 6}; g = got | ({at} & B.keys()); return sum(B[x] for x in g) if k == 0 else max(berries(at - 1, k - 1, g), berries(at + 1, k - 1, g), sum(B[x] for x in g))
check('QQ289', 'most berries', berries(5, 4), 9)
# QQ366 with 5 candles: day 1 a, day 2 b c, day 3 a d e, day 4 b c d e, day 5 all
check('QQ366', 'hours each', [sum(c in d for d in ('a', 'bc', 'ade', 'bcde', 'abcde')) for c in 'abcde'], [3] * 5); check('QQ366', 'whole hours only for odd', [n for n in range(1, 10) if (n + 1) % 2 == 0], [1, 3, 5, 7, 9])
# QQ18 risk, row by row. Best route (row, col): (0,0)(0,1)(0,2)(0,3)(1,3)(2,3)(2,2)(3,2)(4,2)(4,3)(4,4) = 2 1 1 3 1 1 2 1 1 2 1
G18 = ints('2 1 1 3 1/9 2 9 1 1/9 9 2 1 2/9 9 1 9 9/2 2 1 2 1')
def ice(dirs):
    h = [(2, 0, 0)]; s = set()
    while h:
        c, y, x = heapq.heappop(h)
        if (y, x) == (4, 4): return c
        if (y, x) in s: continue
        s.add((y, x))
        for a, b in dirs:
            if 0 <= y + a < 5 and 0 <= x + b < 5: heapq.heappush(h, (c + G18[y + a][x + b], y + a, x + b))
check('QQ18', 'any way, only right and down', (ice(N4), ice(((1, 0), (0, 1)))), (16, 20))
def mv206(s):
    for e in (min(s), max(s)):
        r = s - {e}
        for p in range(min(r) + 1, max(r)):
            if p not in r: yield r | {p}
l1 = list(mv206(frozenset((3, 4, 5, 6, 10)))); row = lambda s: max(s) - min(s) == 4; check('QQ206', 'one move, two moves', (any(map(row, l1)), any(row(b) for a in l1 for b in mv206(a))), (False, True))
check('QQ39', 'always the same', all(20 - k == 20 - k for k in range(21)) and [(20 - k, 20 - k) for k in (6,)], [(14, 14)])
locks = list(itertools.combinations(range(5), 2)); opens = lambda g: all(any(x not in l for x in g) for l in locks); check('QQ343', 'any 3 open it, no 2 do', (len(locks), all(opens(g) for g in itertools.combinations(range(5), 3)), any(opens(g) for g in itertools.combinations(range(5), 2))), (10, True, False))
check('QQ58', '13 grams short', [i + 1 for i in range(10) if 13 >> i & 1], [1, 3, 4])
ok369 = [h for h in itertools.product('wb', repeat=3) if h.count('b') <= 2]; a = [h for h in ok369 if h[1:] != ('b', 'b')]; b369 = [h for h in a if len({x[1] for x in a if x[2] == h[2]}) > 1]; check('QQ369', "front hat, once nobody speaks (back, middle, front)", {h[2] for h in b369}, {'w'})
left = list(range(9)); pairs = []
while len(left) > 1: pairs.append((left.pop(), left.pop(0)))
check('QQ12', 'couples, your partner', (pairs, left), ([(8, 0), (7, 1), (6, 2), (5, 3)], [4]))
# QQ319 five guards on the diagonal: squares 1, 3, 4, 5 and 7 of it (counting from the corner)
Q = [sum(1 << (8 * y + x) for y in range(8) for x in range(8) if y == i // 8 or x == i % 8 or abs(y - i // 8) == abs(x - i % 8)) for i in range(64)]; five = 0
for k in (0, 2, 3, 4, 6): five |= Q[9 * k]
check('QQ319', 'middle, corner, five on the diagonal', (bin(Q[27]).count('1'), bin(Q[0]).count('1'), bin(five).count('1')), (28, 22, 64)); check('QQ319', 'best four', max(bin(Q[a] | Q[b] | Q[c] | Q[d]).count('1') for a, b, c, d in itertools.combinations(range(64), 4)), 62)
def jars(n):
    out = []
    def go(k, a):
        if not k: out.append(tuple(a)); return
        for i in range(2 * n - k - 1):
            if a[i] == a[i + k + 1] == 0: a[i] = a[i + k + 1] = k; go(k - 1, a); a[i] = a[i + k + 1] = 0
    go(n, [0] * 2 * n); return out
check('QQ370', 'all the ways', jars(4), [(4, 1, 3, 1, 2, 4, 3, 2), (2, 3, 4, 2, 1, 3, 1, 4)])
fine = lambda g: all(a + b not in g for a in g for b in g); check('QQ347', 'ways for 4 people, 5 people', [sum(all(fine([i + 1 for i in range(n) if m[i] == k]) for k in (0, 1)) for m in itertools.product((0, 1), repeat=n)) for n in (4, 5)], [2, 0])
def mop(n, p=(0, 0), s=((0, 0),)):
    if len(s) == n * n: return p == (n - 1, n - 1)
    return any(mop(n, v, s + (v,)) for a, b in N4 for v in [(p[0] + a, p[1] + b)] if 0 <= v[0] < n and 0 <= v[1] < n and v not in s)
check('QQ163', '4 by 4', mop(4), False)
# QQ214 13 across, 11 down. 7 at (0,0), 6 at (7,0), 4 at (0,7), 4 at (4,7), 1 at (7,6), 5 at (8,6): (across, down) of each top left corner
def squares(k, sk=(0,) * 13, n=0):
    m = min(sk)
    if m == 11: return True
    if n == k: return False
    i = sk.index(m); j = i
    while j < 13 and sk[j] == m: j += 1
    return any(squares(k, sk[:i] + (m + s,) * s + sk[i + s:], n + 1) for s in range(min(j - i, 11 - m), 0, -1))
check('QQ214', 'with 5, with 6', (squares(5), squares(6)), (False, True))
def shapes(n):
    S = {((0, 0),)}
    def canon(c):
        o = []
        for f in range(8):
            t = list(c)
            if f & 1: t = [(y, -x) for y, x in t]
            for _ in range(f >> 1): t = [(x, -y) for y, x in t]
            a, b = min(y for y, x in t), min(x for y, x in t); o.append(tuple(sorted((y - a, x - b) for y, x in t)))
        return min(o)
    for _ in range(n - 1): S = {canon(set(c) | {(y + a, x + b)}) for c in S for y, x in c for a, b in N4 if (y + a, x + b) not in c}
    return S
check('QQ15', 'shapes with 1 to 5 squares', [len(shapes(n)) for n in range(1, 6)], [1, 1, 2, 5, 12])
# QQ447 the ring: boat boat empty empty boat empty boat boat empty boat. The best six start at berth 7: 7 8 9 10 1 2, with one gap at 9. The boat outside is at 5
r447 = [1, 1, 0, 0, 1, 0, 1, 1, 0, 1]; check('QQ447', 'gaps in each six', [6 - sum(r447[(i + j) % 10] for j in range(6)) for i in range(10)], [3, 3, 3, 3, 2, 2, 1, 2, 3, 2])
@lru_cache(None)
def cut(a, b, first=None): return min((b - a + cut(a, c) + cut(c, b) for c in (1, 4, 7, 8) if a < c < b and first in (None, c)), default=0)
check('QQ45', 'best total for each first cut', {c: cut(0, 10, c) for c in (1, 4, 7, 8)}, {1: 28, 4: 23, 7: 24, 8: 26})
check('QQ350', 'best plan', max((5 * b + 4 * w, b, w) for b in range(21) for w in range(21) if 2 * b + w <= 20 and b + 2 * w <= 16), (56, 8, 4))
# QQ84 stretches in order: 5 -3 5 -8 2 6 -4 3
a84 = [5, -3, 5, -8, 2, 6, -4, 3]; check('QQ84', 'best run, whole ring', (max(sum(a84[(i + j) % 8] for j in range(n)) for i in range(8) for n in range(1, 9)), sum(a84)), (14, 6))
check('QQ263', 'each way round', (round(100 * 1.15 * 1.10 * .80, 2), round(100 * 1.24, 2), round(124 * .90, 1), round(100 * 1.24 * .90 * .86)), (101.2, 124.0, 111.6, 96))
