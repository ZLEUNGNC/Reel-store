"""python3 reels/checks/bhp_a.py : works out the answers of QQ365, QQ483 and QQ467 again without using the script's own argument. One line per check: reel, what was checked, True or False."""
import itertools, os, re
from fractions import Fraction as Fr
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); bad = 0
def say(q, what, ok):
    global bad; ok = bool(ok); bad += not ok; print(f'{q}  {what}: {ok}')
# ------------------------------------------------------------------ QQ365. Books of length 1, table edge at 0. s[0] = how far the top book sticks out past the one below it, s[-1] = the bottom one past the table
def edges(s): return [sum(s[i:]) for i in range(len(s))]   # right-hand end of each book, top first
def stands(s, slack=0):   # for every book: the middle of everything from the top down to it has to be over whatever is underneath it (which also has to be under it)
    r = edges(s) + [0]
    return all(sum(x - Fr(1, 2) for x in r[:k]) / k <= r[k] + slack for k in range(1, len(s) + 1))
S4 = [Fr(1, 2), Fr(1, 4), Fr(1, 6), Fr(1, 8)]
for k, name in enumerate(['1 book on its own balances with a half hanging over', '2 books together balance a quarter further out', '3 books: another sixth', '4 books: another eighth']):
    done = [Fr(0)] * (4 - k - 1); s = S4[:k + 1] + done; eps = Fr(1, 10 ** 6)
    more = list(s); more[k] += eps   # the same stack with this book pushed a millionth further
    say('QQ365', name + ', and falls if pushed any further', stands(s) and not stands(more))
say('QQ365', '1/2 + 1/4 + 1/6 + 1/8 is 1.04 books, which is more than 1 book', f'{float(sum(S4)):.2f}' == '1.04' and sum(S4) > 1)
# every stack of four with each book moved by 0, 1/24, 2/24 ... 24/24. Whole numbers only: unit 1/24
g = np.arange(25, dtype=np.int32); a, b, c, d = np.meshgrid(g, g, g, g, indexing='ij'); r = [a + b + c + d, b + c + d, c + d, d, np.zeros_like(a)]
ok = np.ones(a.shape, bool); top = np.zeros_like(a)
for k in range(1, 5): top = top + r[k - 1] - 12; ok &= top <= k * r[k]
best = np.where(ok, r[0], -1); w = np.argwhere(best == best.max())
say('QQ365', f'all {a.size:,} stacks tried in steps of 1/24: the furthest that stands is {best.max()}/24, and only {" ".join(str(Fr(int(x), 24)) for x in w[0])} does it', best.max() == 25 and len(w) == 1 and [Fr(int(x), 24) for x in w[0]] == S4)
from scipy.optimize import linprog
def furthest(n):   # any amount, not just steps: a linear programme
    A = []; B = []
    for k in range(1, n + 1):   # sum over the top k books of (end - 1/2) - k * end of the next one <= 0
        row = [0.0] * n
        for i in range(k):
            for j in range(i, n): row[j] += 1
        for j in range(k, n): row[j] -= k
        A.append(row); B.append(k / 2)
    return -linprog([-1] * n, A_ub=A, b_ub=B, bounds=[(0, 1)] * n).fun
say('QQ365', f'moved by any amount, the furthest is {furthest(4):.4f} with 4 books and {furthest(3):.4f} with 3', abs(furthest(4) - 25 / 24) < 1e-9 and furthest(3) < 1)
# the failed try in the picture: four equal steps start to fall before the top book is past the edge
d_ = max(Fr(i, 1000) for i in range(1001) if stands([Fr(i, 1000)] * 4)); say('QQ365', f'four equal steps can only be {float(d_)} each, so the top book gets to {float(4 * d_)}, not past the edge', 4 * d_ < 1)
# ------------------------------------------------------------------ QQ483. Lights 0 to 8, left to right and top to bottom. Only light 4 is on
def plus(i): y, x = divmod(i, 3); return [i] + [j for j in range(9) if abs(j // 3 - y) + abs(j % 3 - x) == 1]
FL = [sum(1 << j for j in plus(i)) for i in range(9)]; START = 1 << 4
def after(P, s=START):
    for i in P: s ^= FL[i]
    return s
win = [P for n in range(10) for P in itertools.combinations(range(9), n) if after(P) == 0]
say('QQ483', f'all 512 ways to press tried: {len(win)} turns everything off, presses {win[0]}', len(win) == 1 and win[0] == (1, 3, 4, 5, 7))
seen = {START: 0}; now = [START]
while now:   # every position that can be reached, fewest presses first
    nxt = []
    for s in now:
        for f in FL:
            if s ^ f not in seen: seen[s ^ f] = seen[s] + 1; nxt.append(s ^ f)
    now = nxt
say('QQ483', f'fewest presses from "only the middle on" to "all off", by trying every route: {seen[0]}', seen[0] == 5)
say('QQ483', 'the order never matters (all 120 orders of the five end dark)', all(after(p) == 0 for p in itertools.permutations(win[0])))
hit = [sum(i in plus(p) for p in win[0]) for i in range(9)]
say('QQ483', f'times each light is flipped {hit}: corners 2, sides 2, middle 5', hit == [2, 2, 2, 2, 5, 2, 2, 2, 2])
say('QQ483', 'pressing only the middle turns it off and leaves the four sides on', after([4]) == sum(1 << i for i in (1, 3, 5, 7)))
# ------------------------------------------------------------------ QQ467. 8 by 8 without two opposite corners. White = row + column even
SQ = [(r_, c_) for r_ in range(8) for c_ in range(8) if (r_, c_) not in ((0, 0), (7, 7))]; red = lambda q: (q[0] + q[1]) % 2 == 1; IN = set(SQ)
T = [(q, p) for q in SQ for p in ((q[0], q[1] + 1), (q[0] + 1, q[1])) if p in IN]
say('QQ467', f'62 squares are left and 31 x 2 = 62', len(SQ) == 62 and 31 * 2 == 62)
say('QQ467', f'all {len(T)} places for a tile cover one red and one white', all(red(q) != red(p) for q, p in T))
say('QQ467', 'both missing corners are white, which leaves 32 reds and 30 whites', not red((0, 0)) and not red((7, 7)) and sum(map(red, SQ)) == 32 and len(SQ) - 32 == 30)
def tilings(H):   # H: [cases, 64] true where a square has to be covered. Goes square by square, remembering which of the next eight are taken already. Counts the ways to cover each case exactly
    n = H.shape[0]; W = np.zeros((n, 256), np.int64); W[:, 0] = 1; m = np.arange(256); R_ = np.arange(n)
    for i in range(64):
        X = np.zeros_like(W); need = H[:, i]; taken = (m & 1) == 1; right = H[:, i + 1] if i % 8 < 7 else np.zeros(n, bool); down = H[:, i + 8] if i < 56 else np.zeros(n, bool)
        X[:, m[taken] >> 1] += W[:, taken] * need[:, None]                       # already covered by an earlier tile
        free = m[~taken]; X[:, free >> 1] += W[:, free] * (~need)[:, None]        # a hole: nothing to do
        X[:, (free >> 1) | 128] += W[:, free] * (need & down)[:, None]            # a tile downwards
        s = free[(free & 2) == 0]; X[:, (s >> 1) | 1] += W[:, s] * (need & right)[:, None]   # a tile to the right
        W = X
    return W[:, 0]
full = np.ones((1, 64), bool); say('QQ467', f'the counting works: a full 8 by 8 board can be tiled in {tilings(full)[0]:,} ways', tilings(full)[0] == 12988816)
cut = full.copy(); cut[0, 0] = cut[0, 63] = False; say('QQ467', f'ways to cover the floor with the two corners gone, every arrangement counted: {tilings(cut)[0]}', tilings(cut)[0] == 0)
prs = [(q, p) for i, q in enumerate(SQ) for p in SQ[i + 1:]]; H = np.repeat(cut, len(prs), 0)
for i, (q, p) in enumerate(prs): H[i, q[0] * 8 + q[1]] = H[i, p[0] * 8 + p[1]] = False
W = tilings(H); left = [x for x, k in zip(prs, W) if k]
say('QQ467', f'30 tiles do fit, and in every one of those {int(W.sum()):,} layouts the two squares left over are both red', len(left) > 0 and all(red(q) and red(p) for q, p in left))
# the layouts drawn in the reel
try: src = open(os.path.join(HERE, '..', 'formats', 'b2_poster_a.mjs'), encoding='utf-8').read()
except OSError: src = ''
L = re.findall(r"'((?:\d\d[hv] ?){30})'", src)
for i, l in enumerate(L):
    got = [x for t in l.split() for x in ((int(t[0]), int(t[1])), (int(t[0]) + (t[2] == 'v'), int(t[1]) + (t[2] == 'h')))]; rest = sorted(IN - set(got))
    say('QQ467', f'layout {i + 1} drawn in the reel: 30 tiles, none on top of another, none off the floor, left over {rest}', len(set(got)) == 60 and set(got) <= IN and all(map(red, rest)))
print('all good' if not bad else f'{bad} FALSE')
