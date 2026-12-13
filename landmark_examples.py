"""Generate Math & AI Lab landmark examples v1. Python 3.8+, standard library only.
Run python landmark_examples.py > landmark-examples.csv
"""
import csv
import sys
from itertools import combinations

def examples():
    for n in range(3, 9):
        vertices = range(n)
        path = [(v, v+1) for v in range(n-1)]
        for family, edges in [('path', path), ('cycle', path+[(0,n-1)]),
                              ('star', [(0,v) for v in range(1,n)])]:
            distances = [[0 if a == b else n for b in vertices] for a in vertices]
            for a,b in edges:
                distances[a][b] = distances[b][a] = 1
            for k in vertices:
                for a in vertices:
                    for b in vertices:
                        distances[a][b] = min(distances[a][b], distances[a][k]+distances[k][b])
            for size in (1,2):
                for landmarks in combinations(vertices,size):
                    signatures = [tuple(distances[v][s] for s in landmarks) for v in vertices]
                    local = all(signatures[a] != signatures[b] for a,b in edges)
                    unique = len(set(signatures))
                    ties = [(a,b) for a,b in combinations(vertices,2) if signatures[a]==signatures[b]]
                    yield [family,n,':'.join(map(str,landmarks)),int(local),int(unique==n),
                           unique,len(ties),' '.join(f'{a}:{b}' for a,b in ties)]

if __name__ == '__main__':
    writer = csv.writer(sys.stdout, lineterminator='\n')
    writer.writerow(['family','vertices','landmarks','local','global','distinct_signatures',
                     'tied_pairs','ties'])
    writer.writerows(examples())
