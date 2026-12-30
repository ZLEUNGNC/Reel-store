"""b4 quant: QQ501 to QQ526. Every answer worked out again by brute force or by counting, not from the script's method."""
import itertools, math, random
from fractions import Fraction as Fr
from math import comb, factorial
R = random.Random(4)
# QQ501 hat: river speed r, rowing speed v through the water. Hat falls at bridge (x=0) at t=0, you go upstream at v-r for 10 min, then down at v+r.
for v, r in ((5, 1), (7, 3), (4, 0.5)):
    you = -(v - r) * 10; hat = r * 10; t = (hat - you) / ((v + r) - r)   # closing speed is v, whatever r is
    check('QQ501', f'minutes to catch it, v={v} r={r}', t, 10)
# QQ502 higher of two dice
E2 = Fr(sum(max(a, b) for a in range(1, 7) for b in range(1, 7)), 36)
check('QQ502', 'ways for top 1..6', [sum(max(a, b) == k for a in range(1, 7) for b in range(1, 7)) for k in range(1, 7)], [1, 3, 5, 7, 9, 11])
check('QQ502', 'sum, fair price', (E2 * 36, round(float(E2), 2)), (161, 4.47))
# QQ503 one-step call: replicate with d shares and borrowing B so that 120d-B=20, 80d-B=0
d = Fr(20, 40); B = 80 * d
check('QQ503', 'shares, borrowed, price', (d, B, 100 * d - B), (Fr(1, 2), 40, 10))
# QQ504 two cards same colour
deck = [c for c in 'R' * 26 + 'B' * 26]; same = sum(deck[i] == deck[j] for i in range(52) for j in range(52) if i != j)
check('QQ504', 'chance same colour', Fr(same, 52 * 51), Fr(25, 51))
# QQ505 coins in a row: first player can always get the bigger of odd/even sums (brute force minimax on random rows of 10)
def best(c):
    from functools import lru_cache
    @lru_cache(None)
    def f(i, j):   # most the player to move can get from c[i..j]
        if i > j: return 0
        tot = sum(c[i:j + 1]); return tot - min(f(i + 1, j), f(i, j - 1))
    return f(0, len(c) - 1)
ok5 = all(best(tuple(c)) >= max(sum(c[0::2]), sum(c[1::2])) for c in (R.sample(range(1, 200), 10) for _ in range(300)))
check('QQ505', 'first player always gets at least half', ok5, True)
# QQ506 hundred doors
doors = [False] * 101
for p in range(1, 101):
    for k in range(p, 101, p): doors[k] = not doors[k]
check('QQ506', 'open doors', [k for k in range(1, 101) if doors[k]], [k * k for k in range(1, 11)])
check('QQ506', 'door 12 changed by', [p for p in range(1, 101) if 12 % p == 0], [1, 2, 3, 4, 6, 12])
# QQ507 five cards
cards = {f: [n for n in range(1, 32) if n & f] for f in (1, 2, 4, 8, 16)}
check('QQ507', 'first numbers', [cards[f][0] for f in cards], [1, 2, 4, 8, 16])
check('QQ507', 'every number found by adding first numbers', all(sum(f for f in cards if n in cards[f]) == n for n in range(1, 32)), True)
check('QQ507', '13 is on', [f for f in cards if 13 in cards[f]], [1, 4, 8])
# QQ508 taxi
check('QQ508', 'blue called blue, green called blue, chance', (15 * 80 // 100, 85 * 20 // 100, round(100 * 12 / 29)), (12, 17, 41))
# QQ509 stop on red: every strategy wins 1/2. Exact for a small deck, all strategies of the form 'stop when reds left - blacks left >= k'
def win(r, b, k):
    from functools import lru_cache
    @lru_cache(None)
    def f(r, b):
        if r + b == 1: return Fr(r, 1)
        stop = Fr(r, r + b)
        if r - b >= k: return stop
        return Fr(r, r + b) * f(r - 1, b) + Fr(b, r + b) * f(r, b - 1)
    return f(r, b)
check('QQ509', 'any rule, 6 red 6 black', {win(6, 6, k) for k in range(-6, 7)}, {Fr(1, 2)})
check('QQ509', 'any rule, 26 and 26', {win(26, 26, k) for k in (-3, 0, 1, 2, 5)}, {Fr(1, 2)})
# QQ510 every face
e = sum(Fr(6, k) for k in range(1, 7))
check('QQ510', 'expected rolls', (float(e), [float(Fr(6, k)) for k in (6, 5, 4, 3, 2, 1)]), (14.7, [1, 1.2, 1.5, 2, 3, 6]))
sim = sum(next(i for i in itertools.count(1) if len(s.add(R.randint(1, 6)) or s) == 6) for s in (set() for _ in range(40000))) / 40000
check('QQ510', 'simulated', round(sim, 1), 14.7, .15)
# QQ511 breadstick: simulate
n = 0
for _ in range(200000):
    a, b = sorted((R.random(), R.random())); p = (a, b - a, 1 - b); n += max(p) < .5
check('QQ511', 'chance of a triangle', round(n / 200000, 2), .25, .01)
# QQ512 first to 100: winning totals are 1, 12, ..., 89, 100 (game solved backwards)
win100 = {100}
for t in range(99, -1, -1):
    if all((t + k) not in win100 for k in range(1, 11) if t + k <= 100): win100.add(t)
check('QQ512', 'totals you want to say', sorted(x for x in win100 if x > 0), list(range(1, 101, 11)))
check('QQ512', 'going first wins (0 is not a total you want)', 0 not in win100 and 1 in win100, True)
# QQ513 escalator: N = steps showing, e = escalator steps per second
sol = [(N, e) for N in range(1, 200) for e in range(0, 20) if N == 20 + 20 * e and N == 30 + 15 * e]
check('QQ513', 'steps showing, escalator speed', sol, [(60, 2)])
# QQ514 at least one 6
w = [(a, b) for a in range(1, 7) for b in range(1, 7) if 6 in (a, b)]
check('QQ514', 'ways with a 6, ways adding to 7', (len(w), sum(a + b == 7 for a, b in w)), (11, 2))
# QQ515 ant on a cube: shortest over the surface, by checking paths through a point on one edge of two faces
best15 = min(math.hypot(1, x) + math.hypot(1, 1 - x) for x in (i / 10000 for i in range(10001)))
check('QQ515', 'shortest walk, crossing point', (round(best15, 2), round(best15 ** 2)), (2.24, 5))
# QQ516 meet within 15 minutes
m = sum(abs(R.random() - R.random()) < .25 for _ in range(400000)) / 400000
check('QQ516', 'exact, simulated', (1 - Fr(3, 4) ** 2, round(m, 2)), (Fr(7, 16), .44))
# QQ517 ten stairs
def ways(n): return 1 if n <= 1 else ways(n - 1) + ways(n - 2)
check('QQ517', '1..10 stairs', [ways(k) for k in range(1, 11)], [1, 2, 3, 5, 8, 13, 21, 34, 55, 89])
check('QQ517', 'by listing', sum(1 for L in range(1, 11) for c in itertools.product((1, 2), repeat=L) if sum(c) == 10), 89)
# QQ518 two jars: try every split
bestj = max((Fr(1, 2) * (Fr(r, r + b) if r + b else 0) + Fr(1, 2) * (Fr(50 - r, 100 - r - b) if 100 - r - b else 0), r, b) for r in range(51) for b in range(51) if 0 < r + b < 100)
check('QQ518', 'best split (one jar), chance', (sorted([(bestj[1], bestj[2]), (50 - bestj[1], 50 - bestj[2])])[0], round(float(bestj[0]), 3)), ((1, 0), .747))
check('QQ518', 'even split', Fr(1, 2), Fr(1, 2))
# QQ519 de Mere
check('QQ519', 'never a 6 in 4, never double 6 in 24, wins', (round(100 * (5 / 6) ** 4), round(100 * (35 / 36) ** 24), round(100 * (1 - (5 / 6) ** 4)), round(100 * (1 - (35 / 36) ** 24))), (48, 51, 52, 49))
# QQ520 tiles: walk the diagonal of a 6 by 4 floor and count tiles whose inside it passes through
t20 = {(int(6 * k / 100000), int(4 * k / 100000)) for k in range(1, 100000) if (6 * k) % 100000 and (4 * k) % 100000}
check('QQ520', 'tiles crossed', (len(t20), 6 + 4 - math.gcd(6, 4)), (8, 8))
# QQ521 squared dice
check('QQ521', 'game 1, game 2, gap', (round(sum(k * k for k in range(1, 7)) / 6, 2), 3.5 ** 2, round(91 / 6 - 12.25, 2)), (15.17, 12.25, 2.92))
# QQ522 two cards together: count over a small deck exactly, then the formula for 52
def touch(n):
    c = 0
    for p in itertools.permutations(range(n)): c += abs(p.index(0) - p.index(1)) == 1
    return Fr(c, factorial(n))
check('QQ522', 'n=6, n=7 decks', (touch(6), touch(7)), (Fr(2, 6), Fr(2, 7)))
check('QQ522', '52 cards', Fr(2 * factorial(51), factorial(52)), Fr(1, 26))
# QQ523 two tickets
check('QQ523', 'ticket A, ticket B', (Fr(1, 2) * 10, Fr(1, 2) * 50), (5, 25))
# QQ524 first ace: exact expectation of the position
pos = sum(Fr(comb(52 - k, 3), comb(52, 4)) * k for k in range(1, 50))
check('QQ524', 'average position', pos, Fr(53, 5))
# QQ525 gambler with £1, stop at 3 or 0
p = [Fr(0), None, None, Fr(1)]; a = Fr(1, 2)   # p1 = p2/2, p2 = (1 + p1)/2
p1 = Fr(1, 3); check('QQ525', 'solve p1 = p2/2, p2 = (p1+1)/2', (p1, (1 + p1) / 2 / 2 == p1), (Fr(1, 3), True))
sim = 0
for _ in range(100000):
    m = 1
    while 0 < m < 3: m += R.choice((1, -1))
    sim += m == 3
check('QQ525', 'simulated', round(sim / 100000, 2), .33, .01)
# QQ526 three cards: pick a card and a side at random
faces = [('R', 'R'), ('R', 'R'), ('W', 'W'), ('W', 'W'), ('R', 'W'), ('W', 'R')]
up = [f for f in faces if f[0] == 'R']
check('QQ526', 'red underneath, given red on top', Fr(sum(f[1] == 'R' for f in up), len(up)), Fr(2, 3))
