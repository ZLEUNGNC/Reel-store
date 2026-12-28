"""The 6 that took the place of repeats in b3: QQ1 119 195 157 297 172"""
import itertools
from collections import deque
# QQ1 rooms, row by row: S you, F fire (starts in 2 squares), # wall, E way out. The only gap between the halves is (row 3, col 0), counting from 0
M1 = ['S..FF.', '..#...', '...##.', '.##.##', '......', '.....E']
def spread(st):
    d = {q: 0 for q in st}; Q = deque(st)
    while Q:
        y, x = Q.popleft()
        for a, b in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            q = (y + a, x + b)
            if 0 <= q[0] < 6 and 0 <= q[1] < 6 and M1[q[0]][q[1]] != '#' and q not in d: d[q] = d[y, x] + 1; Q.append(q)
    return d
you1, fire1 = spread([(0, 0)]), spread([(0, 3), (0, 4)])
check('QQ1', 'way out: you, fire. gap: you, fire', (you1[5, 5], fire1[5, 5], you1[3, 0], fire1[3, 0]), (10, 13, 3, 6))
def makes(w):   # can you still get out after waiting w minutes?
    if fire1[0, 0] <= w: return False
    now = {(0, 0)}
    for t in range(w + 1, w + 40):
        now = {(y + a, x + b) for y, x in now for a, b in ((0, 1), (1, 0), (0, -1), (-1, 0)) if (y + a, x + b) in fire1 and (t < fire1[y + a, x + b] or ((y + a, x + b) == (5, 5) and t == fire1[5, 5]))}
        if (5, 5) in now: return True
    return False
check('QQ1', 'waiting 0 1 2 3 4', [makes(w) for w in range(5)], [True, True, True, False, False])
check('QQ1', 'one gap', [q for q in you1 if q[0] == 3], [(3, 0)] if (3, 3) not in you1 or you1[3, 3] < 5 else [(3, 0), (3, 3)])
# QQ119 words top to bottom: WRT WRF ER ETT RFTT
W119 = ['WRT', 'WRF', 'ER', 'ETT', 'RFTT']; check('QQ119', 'only alphabet that works', [''.join(p) for p in itertools.permutations('WERTF') if [[p.index(c) for c in w] for w in W119] == sorted([p.index(c) for c in w] for w in W119)], ['WERTF'])
# QQ195 crates 28 37 40 42 70 87 89. Left 89 70 37, right 28 40 42 87. The usual way: 89 L, 87 R, 70 R, 42 L, 40 L, 37 R, 28 L
C195 = [28, 37, 40, 42, 70, 87, 89]; a = b = 0
for c in sorted(C195, reverse=True): a, b = (a + c, b) if a <= b else (a, b + c)
check('QQ195', 'total, usual way, best, the split', (sum(C195), abs(a - b), min(abs(sum(C195) - 2 * sum(q)) for r in range(8) for q in itertools.combinations(C195, r)), 89 + 70 + 37, 28 + 40 + 42 + 87), (393, 5, 1, 196, 197))
# QQ157 dry = 1. Pieces: top left 3, top right 2, middle 2, bottom left 3, bottom right 2. Counting rows and columns from 0: square (2,4) makes 5, squares (2,1) (3,2) (4,2) make 6
G157 = ['11001', '10001', '00110', '01000', '11011']; D157 = {(y, x) for y in range(5) for x in range(5) if G157[y][x] == '1'}
def pieces(D):
    D = set(D); out = []
    while D:
        Q = [D.pop()]; P = set(Q)
        while Q:
            y, x = Q.pop()
            for q in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if q in D: D.discard(q); P.add(q); Q.append(q)
        out.append(P)
    return out
P157 = sorted(pieces(D157), key=min); wet = [(y, x) for y in range(5) for x in range(5) if (y, x) not in D157]; val = {q: max(map(len, pieces(D157 | {q}))) for q in wet}
check('QQ157', 'pieces, best, where, the 5', ([len(p) for p in P157], max(val.values()), [q for q in wet if val[q] == 6], val[2, 4]), ([3, 2, 2, 3, 2], 6, [(2, 1), (3, 2), (4, 2)], 5))
tch = {q: [len(p) for p in P157 if any(abs(q[0] - y) + abs(q[1] - x) == 1 for y, x in p)] for q in wet}; check('QQ157', 'touching both 3s, touching 3 pieces', ([q for q in wet if tch[q].count(3) > 1], [q for q in wet if len(tch[q]) > 2]), ([], []))
# QQ297 top 4 1 2, bottom 5 _ 3. Moves: 5 right, 4 down, 1 left, 2 left, 3 up
def nxt(s):
    g = s.index(0)
    for i in range(6):
        if abs(i // 3 - g // 3) + abs(i % 3 - g % 3) == 1: q = list(s); q[g], q[i] = q[i], 0; yield tuple(q), s[i]
s0 = (4, 1, 2, 5, 0, 3); d = {s0: [[]]}; Q = deque([s0]); goal = (1, 2, 3, 4, 5, 0)
while Q:
    s = Q.popleft()
    for q, c in nxt(s):
        p = [w + [c] for w in d[s]]
        if q not in d: d[q] = p; Q.append(q)
        elif len(d[q][0]) == len(p[0]): d[q] += p
check('QQ297', 'the only shortest way', d[goal], [[5, 4, 1, 2, 3]])
# QQ172 dishes -9 -8 -1 0 5
D172 = [-9, -8, -1, 0, 5]; f172 = lambda p: sum(k * v for k, v in enumerate(p, 1)); check('QQ172', 'best, and the steps', (max(f172(p) for r in range(6) for p in itertools.permutations(D172, r)), f172([5]), f172([0, 5]), f172([-1, 0, 5]), f172([-8, -1, 0, 5]), f172([-9, -8, -1, 0, 5])), (14, 5, 10, 14, 10, -3))
