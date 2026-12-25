"""measures every clip once, two at a time"""
import os, sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from multiprocessing import Pool
from score333 import *; from tune import analyse, call, pm, SR; import glob
def go(q): 
    try: analyse(*q); return None
    except Exception as e: return (q[0],str(e))
J=[(f's333_i{n:02d}_{SG[n-1]}',[p for p,_ in intro(n)[0]]) for n in range(1,13)]+[(f's333_g{k:02d}{t}_{SG[k-1]}',G[k][0]) for k in range(1,13) for t in ('abcde' if k==1 else 'abc')]+[('s333_g01z_jack',G[1][0][1:])]
for v in 'liz priya funny southern scot cock sam jack german mark'.split(): J+=[(f's333_c01_{v}',G[1][0]),(f's333_c05_{v}',G[5][0])]
if __name__=='__main__':
    with Pool(2) as p: print([r for r in p.map(go,J,chunksize=2) if r],len(J))
