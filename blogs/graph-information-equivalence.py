"""Math & AI Lab: deterministic educational demonstration, not a trained GNN."""
N = 3
original = [(0, 1), (0, 2)]  # A -> B, A -> C
reversed_edges = [(v, u) for u, v in original]
removed = original[:1]

def adjacency(edges, symmetric=False):
    matrix = [[0] * N for _ in range(N)]
    for u, v in edges:
        matrix[u][v] = 1
        if symmetric:
            matrix[v][u] = 1
    return matrix

def score(edges, symmetric=False):
    # Every node sends a feature of 1. Return the incoming sums.
    M = adjacency(edges, symmetric)
    return tuple(sum(row[j] for row in M) for j in range(N))

if __name__ == "__main__":
    for name, variant in [("Reverse", reversed_edges), ("Remove A-C", removed)]:
        print(name)
        for mode in (False, True):
            print("  symmetric" if mode else "  directed ", score(original, mode), "->", score(variant, mode))
    assert score(original) == (0, 1, 1)
    assert score(reversed_edges) == (2, 0, 0)
    assert score(original, True) == score(reversed_edges, True) == (2, 1, 1)
    assert score(removed, True) == (1, 1, 0)
    print("All four example checks passed.")
