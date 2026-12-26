"""Answers for QQ49 and QQ243, worked out without the formula in the script: a second by second walk to the gate, and a search over every place to get into the water.
python3 reels/checks/normal_a.py"""
import math, random
ok = []
def check(i, what, good, got=''):
    ok.append(bool(good)); print(i, '|', what, '|', got, '|', bool(good))

# ---------------- 49: walk to a gate that is part floor and part moving walkway, in steps of 1/50 of a second. You stop once, for `tie` seconds, when `stop` metres are behind you
def trip(route, stop=None, tie=20, walk=1.0, belt=1.0, n=50):
    """route: [(length, is it a walkway)]. Returns (seconds to the gate, metres covered while standing still). Distances are counted in 1/n of a step, so nothing is rounded"""
    ends, a = [], 0
    for L, mov in route: a += L; ends.append((a, mov))
    x, t, left, during, tied = 0.0, 0, 0, 0.0, stop is None
    while x < a - 1e-9:
        mov = next(m for e, m in ends if x < e - 1e-9)
        if not tied and x >= stop - 1e-9: tied, left = True, tie * n
        v = belt * mov + (0 if left else walk); x += v / n; t += 1
        if left: left -= 1; during += v / n
    return t / n, during
R = [(40, False), (60, True), (30, False)]                      # floor, then walkway, then floor again
base, _ = trip(R); tf, mf = trip(R, 10); tw, mw = trip(R, 50)
check('QQ49', 'stopping on the floor costs 20 seconds', abs(tf - base - 20) < .05, round(tf - base, 2))
check('QQ49', 'and you go nowhere while you tie it', abs(mf) < 1e-9, f'{mf:.1f} m')
check('QQ49', 'on the walkway you are carried 20 metres while you tie it', abs(mw - 20) < .05, f'{mw:.1f} m')
check('QQ49', 'walking those 20 metres on the walkway takes 10 seconds', abs(trip([(20, True)])[0] - 10) < .05, trip([(20, True)])[0])
check('QQ49', 'so stopping there costs 10 seconds', abs(tw - base - 10) < .05, round(tw - base, 2))
cost = {p: trip(R, p)[0] - base for p in range(0, 130)}
check('QQ49', 'anywhere on the floor costs the full 20', all(abs(cost[p] - 20) < .05 for p in cost if p < 40 or p >= 100), sorted({round(cost[p], 1) for p in cost if p < 40 or p >= 100}))
check('QQ49', 'the cheapest place to stop is on the walkway', 40 <= min(cost, key=cost.get) < 100, f'{min(cost, key=cost.get)} m, costs {min(cost.values()):.1f} s')
rnd = random.Random(49); worst = 1e9
for _ in range(200):                                             # any speeds, any lengths long enough to finish the lace on
    w, b, tie = rnd.uniform(.5, 2.5), rnd.uniform(.2, 2), rnd.randint(5, 40); f, m = rnd.randint(10, 60), math.ceil(b * tie) + rnd.randint(10, 60); q = dict(tie=tie, walk=w, belt=b)
    worst = min(worst, trip([(f, False), (m, True)], 1, **q)[0] - trip([(f, False), (m, True)], f + 1, **q)[0])
check('QQ49', 'the walkway wins for 200 other speeds and lengths too', worst > 0, f'smallest win {worst:.1f} s')

# ---------------- 243: lifeguard 10 m up the sand, swimmer 20 m out and 30 m along. Sand 7 m/s, water 2 m/s
UP, OUT, ALONG, RUN, SWIM = 10, 20, 30, 7, 2
def route(x): return math.hypot(UP, x), math.hypot(OUT, ALONG - x)
def secs(x): a, b = route(x); return a / RUN + b / SWIM
straight = next(i / 1000 for i in range(60000) if i / 1000 / UP >= (ALONG - i / 1000) / OUT)   # where the straight line between the two crosses the water's edge
check('QQ243', 'straight at them, you get in 10 metres along', abs(straight - 10) < .002, straight)
check('QQ243', 'and swim 28 metres', round(route(straight)[1]) == 28, round(route(straight)[1], 2))
check('QQ243', 'which takes about 16 seconds', round(secs(straight)) == 16, round(secs(straight), 2))
check('QQ243', 'getting in right in front of them takes 14.5 seconds', round(secs(30), 1) == 14.5, round(secs(30), 3))
xs = [i / 1000 for i in range(-20000, 60001)]; best = min(xs, key=secs)
check('QQ243', 'the best place is a little before that', 20 < best < 30, f'{best:.2f} m')
check('QQ243', 'it takes 14.2 seconds', round(secs(best), 1) == 14.2, round(secs(best), 3))
check('QQ243', '"about 24 metres along" is within a metre and still 14.2 seconds (24.5 is closer)', abs(best - 24) < 1 and round(secs(24), 1) == 14.2, f'{secs(24):.3f} s at 24 m, {secs(best):.3f} s at {best:.2f} m')
check('QQ243', 'the time only falls before the best place and only rises after it', all((secs(x + .05) < secs(x)) == (x + .025 < best) for x in xs[::50] if abs(x + .025 - best) > .03))
# nothing beats it: bent routes, tried at random with a corner anywhere on the sand and another anywhere in the water
rnd = random.Random(243); low = 1e9
for i in range(400000):
    s = .5 if i % 2 else 6; x = best + rnd.gauss(0, s); u, v = rnd.random(), rnd.random()
    p = (x * u + rnd.gauss(0, s), -UP * (1 - u)); q = (x + (ALONG - x) * v + rnd.gauss(0, s), OUT * v)
    low = min(low, (math.dist((0, -UP), p) + math.dist(p, (x, 0))) / RUN + (math.dist((x, 0), q) + math.dist(q, (ALONG, OUT))) / SWIM)
check('QQ243', '400,000 crooked routes: none is quicker', low >= secs(best) - 1e-9, round(low, 3))
print(f'{sum(ok)} of {len(ok)} are True')
