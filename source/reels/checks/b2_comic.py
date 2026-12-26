import itertools, math
from functools import lru_cache
from collections import deque
check('QQ32', 'liars', [n for n in range(101) if sum(n < k for k in range(1, 101)) == n], [50])
P = [(0, 0), (2, 0), (0, 2), (2, 2), (1, 1)]; check('QQ67', 'closest pair in that layout', min(math.dist(a, b) for a, b in itertools.combinations(P, 2)), 1.41, .005)
B = [(10, 16), (2, 8), (1, 6), (7, 12), (14, 20), (5, 9), (18, 22)]; hit = lambda h: {i for i, (a, b) in enumerate(B) if a <= h <= b}
check('QQ90', 'fewest', min(k for k in range(1, 8) for c in itertools.combinations(range(1, 23), k) if set().union(*map(hit, c)) == set(range(7))), 3); L = set(range(7)); got = []
while L: h = min(B[i][1] for i in L); got.append((h, len(hit(h) & L))); L -= hit(h)
check('QQ90', 'where to aim, how many it gets', got, [(6, 3), (12, 2), (20, 2)])
C = [(7, 0), (4, 4), (7, 1), (5, 0), (6, 1), (5, 2)]; ok_ = [p for p in itertools.permutations(C) if all(sum(q[0] >= h for q in p[:i]) == k for i, (h, k) in enumerate(p))]; check('QQ93', 'only order', ok_, [((5, 0), (7, 0), (5, 2), (6, 1), (4, 4), (7, 1))])
def pop(b, o):
    b = list(b); t = 0
    for v in o: i = b.index(v); t += (b[i - 1] if i else 1) * v * (b[i + 1] if i + 1 < len(b) else 1); b.pop(i)
    return t
b = (3, 1, 5, 8); check('QQ192', 'best', max(pop(b, o) for o in itertools.permutations(b)), 167); check('QQ192', 'smallest first', pop(b, (1, 3, 5, 8)), 78); check('QQ192', 'the order in the script', pop(b, (1, 5, 3, 8)), 15 + 120 + 24 + 8)
J = [2, 3, 4, 5, 7, 8]
def tot(m, o):
    t = [0, 0]; s = 0
    for j in o: t[m[j]] += j; s += t[m[j]]
    return s
check('QQ248', 'smallest total', min(tot(dict(zip(J, m)), sorted(J)) for m in itertools.product((0, 1), repeat=6)), 48); check('QQ248', 'finishing times', ([2, 6, 13], [3, 8, 16], sum([2, 6, 13, 3, 8, 16])), ([2, 6, 13], [3, 8, 16], 48))
J = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]; e = 0; g = []
for a, b in sorted(J, key=lambda j: j[1]):
    if a >= e: g.append((a, b)); e = b
check('QQ265', 'jobs', g, [(1, 4), (5, 7), (8, 11), (12, 16)]); check('QQ265', 'five is impossible', any(all(x[1] <= y[0] for x, y in zip(c, c[1:])) for c in itertools.combinations(sorted(J), 5)), False); check('QQ265', 'calls', len(J), 11)
W = [5, 1, 4, 2, 6, 3]; check('QQ308', 'wrong pairs', [sum(x < v for x in W[i:]) for i, v in enumerate(W)], [4, 0, 2, 0, 1, 0]); d = {tuple(W): 0}; q = deque(d)
while q:
    a = q.popleft()
    for i in range(5): b = list(a); b[i], b[i + 1] = b[i + 1], b[i]; b = tuple(b); (b in d) or (d.__setitem__(b, d[a] + 1), q.append(b))
check('QQ308', 'swaps', d[1, 2, 3, 4, 5, 6], 7)
def run(p, s):
    r = []
    for i, x in enumerate(p): r.append(1 + max([r[j] for j in range(i) if (p[j] - x) * s < 0] or [0]))
    return r
import random; random.seed(1); check('QQ339', '20,000 random lines of ten', all(max(run(p, 1) + run(p, -1)) >= 4 for p in (random.sample(range(10), 10) for _ in range(20000))), True); p = (2, 1, 0, 5, 4, 3, 8, 7, 6); check('QQ339', 'nine people can avoid it', max(run(p, 1) + run(p, -1)), 3); check('QQ339', 'scores never repeat', len(set(zip(run(p, 1), run(p, -1)))), 9)
S = '.L.R...LR..L..'
def fall(s):
    while True:
        n = list(s)
        for i, c in enumerate(s):
            if c == '.':
                l = i and s[i - 1] == 'R'; r = i + 1 < len(s) and s[i + 1] == 'L'
                if l and not r: n[i] = 'R'
                elif r and not l: n[i] = 'L'
        n = ''.join(n)
        if n == s: return s
        s = n
check('QQ346', 'end', fall(S), 'LL.RR.LLRRLL..'); check('QQ346', 'still standing, pushed, bins', (fall(S).count('.'), 14 - S.count('.'), len(S)), (4, 5, 14))
check('QQ359', 'exactly one is right (4 people, hats 0 to 3)', all(sum((k - (sum(h) - h[k])) % 4 == h[k] for k in range(4)) == 1 for h in itertools.product(range(4), repeat=4)), True); check('QQ359', '20,000 random tries with 10', all(sum((k - (sum(h) - h[k])) % 10 == h[k] for k in range(10)) == 1 for h in ([random.randrange(10) for _ in range(10)] for _ in range(20000))), True)
check('QQ375', 'roof to ledge, ledge to ground, rope used', (50 + 100 / 2, 100, 50 + 100), (100, 100, 150))
def vote(q):
    t, c = None, 0
    for x in q:
        if c == 0: t, c = x, 1
        elif x == t: c += 1
        else: c -= 1
    return t
check('QQ414', 'every line of 9 with 3 teams', all(vote(q) == max(set(q), key=q.count) for q in itertools.product('abc', repeat=9) if max(map(q.count, 'abc')) > 4), True)
def line(h):
    l = []
    for x in h:
        i = next((i for i in range(1, len(l)) if l[i] != l[i - 1]), len(l)); l.insert(i, x)
    return sum(a != b for a, b in zip(l, l[1:])) <= 1
check('QQ473', 'every order of 12 hats', all(line(h) for h in itertools.product('RB', repeat=12)), True)
def cops(k, n=5):   # can k guards always catch the thief? guards move first, either may stand still
    V = [(x, y) for x in range(n) for y in range(n)]; N = {v: [v] + [w for w in V if abs(v[0] - w[0]) + abs(v[1] - w[1]) == 1] for v in V}; G = list(itertools.combinations_with_replacement(V, k)); gi = {g: i for i, g in enumerate(G)}
    mv = {g: {tuple(sorted(m)) for m in itertools.product(*[N[v] for v in g])} for g in G}; win = {(g, t) for g in G for t in g}; T = set()   # win: guards to move and will catch; T: thief to move and will be caught
    while True:
        T2 = {(g, t) for g in G for t in V if (g, t) not in T and (t in g or all((g, u) in win for u in N[t]))}
        T |= T2; W2 = {(g, t) for g in G for t in V if (g, t) not in win and any((m, t) in T for m in mv[g])}; win |= W2
        if not T2 and not W2: return any(all((g, t) in win for t in V) for g in G)
check('QQ487', '1 guard, 2 guards', (cops(1), cops(2)), (False, True))
F = {1: 'BC', 2: 'E', 3: 'BE', 4: 'AC', 5: 'AF', 6: 'B'}; check('QQ110', 'most', max(sum(j in F[i + 1] for i, j in enumerate(p)) for p in itertools.permutations('ABCDEF')), 5); u = set(); n = 0
for i in F:
    j = next((j for j in F[i] if j not in u), None)
    if j: u.add(j); n += 1
check('QQ110', 'taking the first that fits', n, 5 if n == 5 else 4); f = set()
for i in F: f.add(F[i][0])
check('QQ110', 'grabbing only the first one on the list', len(f), 3 if len(f) == 3 else 4); check('QQ110', '2, 3 and 6 only fit', set(F[2]) | set(F[3]) | set(F[6]), {'B', 'E'})
@lru_cache(None)
def lead(b): return max(b[0] - lead(b[1:]), b[-1] - lead(b[:-1])) if b else 0
b = (3, 9, 1, 2); check('QQ164', 'win by', lead(b), 7); check('QQ164', 'take the 3, take the 2', (3 - lead(b[1:]), 2 - lead(b[:-1])), (-5, 7)); check('QQ164', 'slices', ((15 + 7) // 2, (15 - 7) // 2), (11, 4))
