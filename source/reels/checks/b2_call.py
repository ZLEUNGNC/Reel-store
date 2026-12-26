import itertools, math
from collections import deque
J = [(0, 6, 15), (3, 9, 30), (8, 11, 10), (12, 16, 17), (14, 19, 11)]; fits = lambda c: all(a[1] <= b[0] for a, b in zip(c, c[1:]))
check('QQ66', 'most', max(sum(j[2] for j in c) for k in range(6) for c in itertools.combinations(J, k) if fits(c)), 47); check('QQ66', 'first to finish', (15 + 10 + 17, fits((J[0], J[2], J[3]))), (42, True))
C = dict(A=(4, 3), B=(2, 1), C=(6, 5), D=(1, 1))
def bill(o):
    t = s = 0
    for k in o: t += C[k][0]; s += t * C[k][1]
    return s
check('QQ118', 'best order', min((bill(o), ''.join(o)) for o in itertools.permutations(C)), (82, 'DCAB')); check('QQ118', 'quickest first', bill('DBAC'), 90); check('QQ118', 'cost an hour over hours', [round(C[k][1] / C[k][0], 2) for k in 'DCAB'], [1, .83, .75, .5])
def gain(true, say, o):   # 5 lowest win and get the sixth lowest
    s = sorted(o + [say]); return s[5] - true if sorted(o + [say]).index(say) < 5 else 0
import random; random.seed(4); check('QQ134', 'telling the truth is never worse (20,000 tries)', all(gain(t, t, o) >= gain(t, s, o) for t, s, o in ((random.random(), random.random(), [random.random() for _ in range(12)]) for _ in range(20000))), True)
pay = lambda k, d: 10 * d if d <= k else 10 * k + 100; worst = lambda k: max(pay(k, d) / min(10 * d, 100) for d in range(1, 200)); check('QQ136', 'best plan and how bad it gets', min((worst(k), k) for k in range(60)), (1.9, 9)); check('QQ136', 'buying on day 1', worst(0), 10)
D = dict(A=3, B=7, C=4, D=8, E=7, F=8, G=7, H=6); P = dict(B='A', C='A', D='C', F='BD', G='D'); fin = lambda j: D[j] + max([fin(k) for k in P.get(j, '')] or [0]); check('QQ138', 'finish, all of them added up', (max(map(fin, D)), sum(D.values())), (23, 50)); check('QQ138', 'A C D F, next longest', (3 + 4 + 8 + 8, sorted(map(fin, D))[-2]), (23, 22))
T = [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]; check('QQ153', 'shortest', min((max(c) - min(c), min(c), max(c)) for c in itertools.product(*T)), (4, 20, 24)); check('QQ153', 'mixes', 5 * 4 * 4, 80)
i = [0, 0, 0]; steps = []
while all(i[k] < len(T[k]) for k in range(3)): v = [T[k][i[k]] for k in range(3)]; steps.append((min(v), max(v))); i[v.index(min(v))] += 1
check('QQ153', 'step by step', (steps[:2], min(b - a for a, b in steps)), ([(0, 5), (4, 9)], 4))
know = {'A'}
for h, g in ((1, ('AB', 'EF')), (2, ('BC', 'DE')), (3, ('CD',)), (4, ('FA',))):
    new = set(know)
    for m in g:
        if set(m) & know: new |= set(m)
    know = new
check('QQ180', 'who never hears', set('ABCDEF') - know, {'E'})
R, L = [3, 1, 10, 10, 1], [4, 8, 2, 2, 7]; cost = lambda c: max(L[i] / R[i] for i in c) * sum(R[i] for i in c); check('QQ331', 'cheapest', min((round(cost(c), 2), c) for c in itertools.combinations(range(5), 3)), (30.67, (0, 2, 3))); check('QQ331', 'boxes, a box', (3 + 10 + 10, round(4 / 3, 2)), (23, 1.33))
def calls(n):   # shortest for small groups by search
    s = tuple(1 << i for i in range(n)); full = (1 << n) - 1; d = {s}; k = 0
    while True:
        if any(all(x == full for x in a) for a in d): return k
        d = {tuple(sorted(a[:i] + (a[i] | a[j],) + a[i + 1:j] + (a[i] | a[j],) + a[j + 1:])) for a in d for i in range(n) for j in range(i + 1, n)}; k += 1
check('QQ403', '4 and 5 friends', (calls(4), calls(5)), (4, 6)); kn = {x: {x} for x in 'ABCDEF'}
for a, b in ('EA', 'FA', 'AB', 'CD', 'AC', 'BD', 'EA', 'FA'): kn[a] = kn[b] = kn[a] | kn[b]
check('QQ403', 'these 8 calls work', all(len(v) == 6 for v in kn.values()), True)
V = dict(a=4, b=3, c=2, d=1); piv = dict.fromkeys(V, 0)
for o in itertools.permutations(V):
    t = 0
    for x in o:
        t += V[x]
        if t >= 6: piv[x] += 1; break
check('QQ410', 'times each one makes the difference', list(piv.values()), [10, 6, 6, 2])
def mud(n, k):   # which minute the k with food work it out
    W = [w for w in itertools.product((0, 1), repeat=n) if any(w)]; me = tuple(int(i < k) for i in range(n)); r = 1
    while True:
        sure = lambda w, i: len({v[i] for v in W if all(v[j] == w[j] for j in range(n) if j != i)}) == 1 and w[i] == 1
        off = tuple(sure(me, i) for i in range(n))
        if any(off): return r, off == tuple(bool(x) for x in me)
        W = [w for w in W if not any(sure(w, i) for i in range(n))]; r += 1
check('QQ125', 'minute, and only those three (8 on the call)', mud(8, 3), (3, True)); check('QQ125', 'with 1 and 2', (mud(6, 1)[0], mud(6, 2)[0]), (1, 2))
boss = {2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 3, 8: 4, 9: 4}; ok_ = [c for k in range(10) for c in itertools.combinations(range(1, 10), k) if not any(boss.get(x) in c for x in c)]; check('QQ311', 'most', max(map(len, ok_)), 6); check('QQ311', 'who', [c for c in ok_ if len(c) == 6], [(1, 5, 6, 7, 8, 9)]); check('QQ311', 'by row', max(1 + 4, 2 + 2), 5)
E = 'Ann-Bo Bo-Cy Cy-Di Di-Ed Ed-Fay Fay-Ann Cy-Gus Gus-Hal Hal-Ed'.split(); N = sorted({x for e in E for x in e.split('-')}); check('QQ71', 'guests, seats that work', (len(N), sum(all((m >> N.index(a) & 1) != (m >> N.index(b) & 1) for a, b in (e.split('-') for e in E)) for m in range(256))), (8, 0)); lp = 'Gus Cy Bo Ann Fay Ed Hal'.split(); check('QQ71', 'the loop of seven', all(f'{a}-{b}' in E or f'{b}-{a}' in E for a, b in zip(lp, lp[1:] + lp[:1])), True)
def grill(need, cap=3):
    best = 99
    for m in itertools.product(range(cap + 1), repeat=len(need)):
        s = c = 0
        for a, b in zip(m, need):
            s += a - b; c += 2 * (a > 0) + s
            if s < 0: break
        else: best = min(best, c)
    return best
check('QQ328', 'cheapest', grill((3, 2, 4, 1)), 9)
O = 'BCABACCADADBCA'
def van(o, rule):
    h = []; n = 0
    for i, x in enumerate(o):
        if x not in h:
            n += 1
            if len(h) == 3: h.remove(rule(h, o, i))
            h.append(x)
    return n
nxt = lambda h, o, i: max(h, key=lambda x: (o[i + 1:] + x).index(x) if x in o[i + 1:] else 99); old = lambda h, o, i: min(h, key=lambda x: o[:i].rindex(x)); check('QQ310', 'looking ahead, looking back', (van(O, nxt), van(O, old)), (5, 7)); check('QQ310', 'when D comes up: drop', (nxt(list('BCA'), O, 8), old(list('BCA'), O, 8)), ('C', 'B'))
def fewest(o):
    st = {(): 0}
    for x in o:
        n = {}
        for h, c in st.items():
            if x in h: k = [(h, c)]
            elif len(h) < 3: k = [(tuple(sorted(h + (x,))), c + 1)]
            else: k = [(tuple(sorted([y for y in h if y != z] + [x])), c + 1) for z in h]
            for a, b in k: n[a] = min(n.get(a, 99), b)
        st = n
    return min(st.values())
check('QQ310', 'fewest of all', fewest(O), 5)
I = [2, 5, 4, 7, 1, 3, 8]; b = []
for x in I:
    k = next((k for k in range(len(b)) if b[k] + x <= 10), None)
    if k is None: b.append(x)
    else: b[k] += x
check('QQ115', 'in that order, total', (len(b), sum(I)), (4, 30)); check('QQ115', 'three full bags', (8 + 2, 7 + 3, 5 + 4 + 1), (10, 10, 10))
Pj = [(1, 4), (4, 1), (10, 1), (12, 1), (9, 9), (6, 6), (4, 1)]; best = 0
for o in itertools.permutations(Pj, 3):
    m = 3
    for a, g_ in o:
        if m >= a: m += g_
    best = max(best, m)
check('QQ445', 'most', best, 22); check('QQ445', 'only one to begin with', [p for p in Pj if p[0] <= 3], [(1, 4)]); check('QQ445', '3, 7, 13, 22', (3 + 4, 7 + 6, 13 + 9), (7, 13, 22))
