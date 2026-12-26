"""Answers of QQ323 and QQ380 worked out again from scratch, without the shortcuts the scripts use.
QQ323: two balls are dropped and stepped through time with a very stiff spring between them and the ground, for heavier and heavier basketballs.
QQ380: every day of the week is tried for both guards. Prints one line per check."""
import itertools


def say(reel, what, ok):
    print(f'{reel}  {what}: {bool(ok)}')
    return bool(ok)


# ---------------------------------------------------------------- QQ323 two balls, one bounce
def drop(mass, h=1.0, gap=1e-3, g=10.0, k=4e8, dt=2e-7):
    """Two small balls fall from h with a tiny gap between them. Contacts are springs that give back all the energy.
    mass = how many times heavier the basketball is. Returns (speed at the ground, basketball speed after, tennis speed after, height the tennis ball reaches)."""
    t0 = (2 * h / g) ** .5 * .9995                      # start just above the ground, the fall before that is plain free fall
    y, v = h - g * t0 * t0 / 2, -g * t0                 # basketball (heavy)
    Y, V = y + gap, v                                   # tennis ball (light)
    land = None
    met = False
    kc = k / mass                                       # spring between the two, softer than the ground so the bounces come one after the other
    while True:
        f1 = k * -y if y < 0 else 0.0                   # ground on the basketball, per unit of basketball mass
        s = Y - y
        f2 = kc * -s if s < 0 else 0.0                  # tennis ball on the basketball, per unit of basketball mass
        if land is None and y <= 0:
            land = abs(v)
        a, A = -g + f1 - f2, -g + f2 * mass
        v += a * dt
        V += A * dt
        y += v * dt
        Y += V * dt
        if f2:
            met = True
        if met and not f2 and y > 0 and V > v:
            return land, v, V, Y + V * V / (2 * g)


def drop_exact(mass, h=1.0, g=10.0):
    """The same thing as two separate perfect bounces: energy and momentum are kept, solved by searching, not by a formula."""
    u = (2 * g * h) ** .5
    v1, v2 = u, -u                                      # the basketball has turned round, the tennis ball hasn't
    E, P = mass * v1 * v1 + v2 * v2, mass * v1 + v2
    lo, hi = P / (mass + 1), 1e3 * u                    # the tennis ball ends up faster than the shared speed
    for _ in range(200):
        m = (lo + hi) / 2
        w = (P - m) / mass
        if mass * w * w + m * m < E:
            lo = m
        else:
            hi = m
    return w / u, m / u, m * m / (2 * g) / h


ok = []
land, vb, vt, top = drop(400)
ok.append(say('QQ323', f'stepped through time, basketball 400 times heavier: speeds after are {vb / land:.2f} and {vt / land:.2f} of the landing speed, height {top:.2f} (close to 1, 3 and 9)', abs(vb / land - 1) < .02 and abs(vt / land - 3) < .03 and abs(top - 9) < .2))
rows = [(m, *drop_exact(m)) for m in (10, 100, 1e4, 1e6)]
ok.append(say('QQ323', 'the heavier the basketball, the closer to 9: ' + ', '.join(f'{int(m)}x gives {h:.3f}' for m, _, _, h in rows), all(a[3] < b[3] for a, b in zip(rows, rows[1:])) and abs(rows[-1][3] - 9) < 1e-3))
ok.append(say('QQ323', f'they meet at 2 and split at 2 (split speed {rows[-1][2] - rows[-1][1]:.4f})', all(abs((v2 - v1) - 2) < 1e-6 for _, v1, v2, _ in rows)))
ok.append(say('QQ323', f'basketball still goes up at 1 ({rows[-1][1]:.4f}) and the tennis ball leaves at 3 ({rows[-1][2]:.4f})', abs(rows[-1][1] - 1) < 1e-5 and abs(rows[-1][2] - 3) < 1e-5))
# 3 times the speed, stepped through time against 1 times the speed
def rise(v, g=10.0, dt=1e-6):
    y = 0.0
    while v > 0:
        y += v * dt - g * dt * dt / 2
        v -= g * dt
    return y
ok.append(say('QQ323', f'3 times the speed goes {rise(9) / rise(3):.3f} times as high', abs(rise(9) / rise(3) - 9) < 1e-3))

# ---------------------------------------------------------------- QQ380 lying guards
W = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
LIES = {'first': {'Mon', 'Tue', 'Wed'}, 'second': {'Thu', 'Fri', 'Sat'}}


def could_say(guard, day):
    """Could this guard say 'yesterday was one of my lying days' today?"""
    yesterday = W[W.index(day) - 1]
    sentence_is_true = yesterday in LIES[guard]
    lying_today = day in LIES[guard]
    return sentence_is_true != lying_today


days = {g: [d for d in W if could_say(g, d)] for g in LIES}
ok.append(say('QQ380', f'first guard could say it on {", ".join(days["first"])}', days['first'] == ['Mon', 'Thu']))
ok.append(say('QQ380', f'second guard could say it on {", ".join(days["second"])}', days['second'] == ['Thu', 'Sun']))
both = [d for d in W if all(could_say(g, d) for g in LIES)]
ok.append(say('QQ380', f'both could say it on {", ".join(both)} only', both == ['Thu']))
ok.append(say('QQ380', 'Thursday is a true day for the first guard and a lie for the second', 'Thu' not in LIES['first'] and 'Thu' in LIES['second']))
ok.append(say('QQ380', "the second guard's joke (\"No it isn't. It's Tuesday.\") is two lies on a lying day", 'Thu' in LIES['second'] and both[0] != 'Tue'))
# the same week as every possible pair of true/false statements, to be sure nothing else fits
fits = [d for d in W for a, b in itertools.product([True, False], repeat=2) if a == (W[W.index(d) - 1] in LIES['first']) and b == (W[W.index(d) - 1] in LIES['second']) and a != (d in LIES['first']) and b != (d in LIES['second'])]
ok.append(say('QQ380', f'trying every mix of true and false leaves one day ({", ".join(fits)})', fits == ['Thu']))
print('all right' if all(ok) else 'SOMETHING IS WRONG')
