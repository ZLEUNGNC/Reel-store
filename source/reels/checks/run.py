import glob, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import common
for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'b[0-9]*_*.py'))): exec(compile(open(f, encoding='utf-8').read(), f, 'exec'), {'__name__': 'x', 'check': common.check})
print(len(common.ok), 'checks,', common.ok.count(False), 'wrong')
