# OL14A/B, IMO 1959 problem 1: (21n+4)/(14n+3) never simplifies. Brute force, and every number said in the scripts.
from math import gcd
assert all(gcd(21 * n + 4, 14 * n + 3) == 1 for n in range(0, 200001))
assert (21 * 1 + 4, 14 * 1 + 3) == (25, 17) and (21 * 2 + 4, 14 * 2 + 3) == (46, 31) and all(31 % p for p in range(2, 31))
assert (21 * 10 + 4, 14 * 10 + 3) == (214, 143) and 214 == 2 * 107 and 143 == 11 * 13 and all(107 % p for p in range(2, 107))
for n in range(1000): a, b = 21 * n + 4, 14 * n + 3; assert a - b == 7 * n + 1 and b - 2 * (a - b) == 1
assert 25 - 17 == 8 and 17 - 2 * 8 == 1
print('OL14 ok')
