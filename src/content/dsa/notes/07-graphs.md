# Graphs

A **graph** G = (V, E) is a set of **vertices** (nodes) and **edges** (links). It is non-linear and it can have cycles. *Examples:* road maps, social networks, the web.

## Types of graphs

| Type | Meaning |
|---|---|
| **Directed (digraph)** | Edges have a direction |
| **Undirected** | Edges have no direction |
| **Weighted** | Each edge has a number (cost, distance) |
| **Simple** | No self-loop, no parallel edges |
| **Multigraph** | Has parallel edges |
| **Pseudograph** | Has self-loops (and maybe parallel edges) |
| **Null** | Vertices but no edges |
| **Trivial** | Only one vertex |
| **Complete (Kₙ)** | Every pair is joined |
| **Regular** | Every vertex has the same degree |
| **Bipartite** | Two groups, edges only between the groups. Has **no odd cycle** |
| **Cyclic / acyclic** | Has a cycle / has no cycle |
| **DAG** | Directed, with no directed cycle |
| **Tree** | Connected, no cycle, **n − 1 edges** |
| **Forest** | Only trees. Edges = vertices − number of trees |
| **Finite / infinite** | Limited / unlimited vertices and edges |

Any two of these make a tree: connected, no cycle, n − 1 edges.

**Subgraph:** some of the vertices and edges. **Spanning subgraph:** has **all** the vertices. **Complement:** has exactly the edges that are missing in G. Its edges = n(n − 1)/2 − E.

## Degree and edges

- **Degree** = number of edges at a vertex. A self-loop counts 2.
- **Handshaking rule:** sum of all degrees = **2E**. So the number of **odd-degree** vertices is always **even**.
- In a directed graph: sum of in-degrees = sum of out-degrees = **E**.

| Word | Meaning |
|---|---|
| **Isolated vertex** | Degree 0 |
| **Pendant vertex** | Degree 1 |
| **Source** | In-degree 0 |
| **Sink** | Out-degree 0 |

| Graph | Edges |
|---|---|
| Undirected simple, at most | **n(n − 1)/2** |
| Directed simple, at most | **n(n − 1)** |
| Complete bipartite K(m, n) | m × n |
| k-regular | n × k / 2 |

*Example:* 12 edges and every degree is 3 → 3n = 24 → **8 vertices**.

**Is a degree list possible? (Havel-Hakimi)** Remove the largest d and subtract 1 from the next d numbers. Repeat. If a negative number comes, it is not possible. *3, 3, 3, 1* → 2, 2, 0 → 1, **−1** → not possible.

## Walk, trail, path and cycle

| Word | Edge repeats? | Vertex repeats? |
|---|---|---|
| **Walk** | Yes | Yes |
| **Trail** | No | Yes |
| **Path** | No | No |
| **Circuit** | Closed trail (starts and ends at the same vertex) | |
| **Cycle** | Closed path (only the first vertex comes again) | |

Every path is a trail. Every cycle is a circuit, but not every circuit is a cycle.

- **Euler circuit:** uses every **edge** once. Possible if connected and **all degrees are even**.
- **Euler path:** possible if 0 or **exactly 2** vertices have odd degree.
- **Hamiltonian cycle:** visits every **vertex** once. There is no easy test (NP-complete).
- **Planar graph** (can be drawn without crossing edges): **V − E + F = 2**. 10 vertices and 15 edges → 7 faces. K₅ and K₃,₃ are not planar.

## Connectivity

- **Connected:** there is a path between every pair.
- **Strongly connected** (directed): every vertex can reach every other vertex.
- **Weakly connected:** connected only if we ignore directions.
- **Cut vertex (articulation point):** removing it breaks the graph.
- **Bridge (cut edge):** removing it breaks the graph. A bridge is in **no cycle**.
- **Cut set:** a smallest group of edges whose removal breaks the graph. No smaller part of it can do this.
- **Vertex connectivity κ ≤ edge connectivity λ ≤ least degree δ.**

## Storing a graph

| | Adjacency matrix | Adjacency list |
|---|---|---|
| Space | **O(V²)** | **O(V + E)** |
| Is there an edge u–v? | **O(1)** | O(degree of u) |
| All neighbours of u | O(V) | O(degree of u) |
| Best for | **Dense** graph | **Sparse** graph |

- Undirected graph → the matrix is **symmetric**. Sum of all entries = 2E.
- Directed graph → **row sum = out-degree, column sum = in-degree**.
- An undirected edge is in **two** lists, so there are **2E** list nodes.
- **Incidence matrix:** V × E. Each column has **two** 1s.

## BFS and DFS

| | BFS (breadth first) | DFS (depth first) |
|---|---|---|
| Uses | **Queue** | **Stack** or recursion |
| Goes | Level by level | As deep as possible, then back |
| Time with list | O(V + E) | O(V + E) |
| Time with matrix | O(V²) | O(V²) |
| Good for | **Shortest path in an unweighted graph**, level order | Cycle check, topological sort, components, bridges |

*Example:* edges 1-2, 1-3, 2-4, 3-4, 4-5. Start at 1, smaller number first.

- BFS: **1 2 3 4 5**
- DFS: **1 2 4 3 5**

**DFS edges in a directed graph:**

| Edge | Goes to |
|---|---|
| **Tree** | A new vertex |
| **Back** | An ancestor. It means there is a **cycle** |
| **Forward** | A descendant that is already finished |
| **Cross** | Any other finished vertex |

- An undirected graph has only **tree and back** edges.
- In BFS of an undirected graph, the two ends of any edge differ by **at most 1** level.
- A BFS or DFS tree of a connected graph has V − 1 edges.
- Number of components = how many times we must start DFS again.
- **Discovery and finish time:** the clock goes up by 1 when we enter a vertex and when we leave it.

> **Past paper (TRE 3):** Greedy, divide and conquer and dynamic programming are **not** graph traversals. BFS and DFS are.

## Topological sort

An order of vertices where every edge u → v has **u before v**. It exists **only for a DAG**. There can be more than one order. Time O(V + E).

**Kahn's method:** take a vertex with **in-degree 0**, write it, remove its edges. Repeat. If some vertices are left, there is a **cycle**.

**DFS method:** write the vertices in the **reverse order of finishing**.

*Example:* A → B, A → C, B → D, C → D. Two orders: A B C D and A C B D.

*Uses:* course order, task scheduling.

## Spanning tree

A **spanning tree** joins all the vertices with the fewest edges and no cycle.

- It has **n − 1 edges** (TRE 3).
- Edges to remove = **e − n + 1**.
- Only a **connected** graph has one.
- Number for a complete graph Kₙ = **nⁿ⁻²** (Cayley). K₄: 16. K₅: 125.
- Number for a cycle of n vertices = n.

## Minimum spanning tree (MST)

The spanning tree with the **smallest total weight**. Both methods are **greedy** and give the **same total**.

| | Prim | Kruskal |
|---|---|---|
| Grows | **One tree** from a start vertex | Many small trees that join |
| Takes | The lightest edge going **out of the tree** | The lightest edge of the **whole graph** that makes no cycle |
| Needs | Priority queue | Sorting and **union-find** |
| Time | O(V²) with matrix, O(E log V) with heap | **O(E log E)** = O(E log V) |
| Good for | Dense graphs | Sparse graphs |
| Disconnected graph | Covers only one part | Gives a minimum spanning **forest** |

*Example:* A-C 2, B-C 1, A-B 4, B-D 5, C-D 8.

- Kruskal: B-C (1), A-C (2), reject A-B (cycle), B-D (5). Total = **8**.
- Prim from A: A-C, B-C, B-D. Total = 8.

**Facts:**

- All weights different → the MST is **unique**.
- The lightest edge is in the MST (if weights are different).
- The heaviest edge of a **cycle** is not in the MST. But a heavy **bridge** must be in it.

**Union-find:** `find` gives the root of a group, `union` joins two groups. If two ends have the same root, the edge makes a cycle.

## Shortest paths

| Algorithm | Finds | Negative edges? | Method | Time |
|---|---|---|---|---|
| **BFS** | One source, no weights | – | Queue | O(V + E) |
| **Dijkstra** | One source | **No** | **Greedy** | O(V²), or O((V + E) log V) with heap |
| **Bellman-Ford** | One source | **Yes**, and finds negative cycles | DP | **O(V × E)** |
| **Floyd-Warshall** | **All pairs** | Yes (no negative cycle) | DP | **O(V³)**, space O(V²) |
| **Johnson** | All pairs, sparse graph | Yes | Both | O(V² log V + VE) |
| **A\*** | One pair | No | Uses a guess (heuristic) | – |
| **DAG method** | One source in a DAG | Yes | Relax in topological order | **O(V + E)** |

**Single destination:** reverse every edge, then run a single-source algorithm from the destination.

**Relaxing an edge u → v:** if dist[u] + w is less than dist[v], make dist[v] = dist[u] + w.

**Dijkstra example:** A→B 4, A→C 1, C→B 2, B→D 5, C→D 8. Each time, fix the nearest vertex.

| Fixed | A | B | C | D |
|---|---|---|---|---|
| A | 0 | 4 | 1 | ∞ |
| C | 0 | **3** | 1 | 9 |
| B | 0 | 3 | 1 | **8** |
| D | 0 | 3 | 1 | 8 |

Order: A, C, B, D. Path to D = A → C → B → D = 8.

- **Dijkstra can be wrong with negative edges**, because it never changes a fixed vertex.
- **Bellman-Ford** relaxes all edges **V − 1** times. If one more round still improves something, there is a **negative cycle**.
- An **undirected negative edge** is itself a negative cycle (go and come back).
- **Floyd-Warshall:** D[i][j] = min(D[i][j], D[i][k] + D[k][j]), with **k in the outer loop**.

## Quick revision

- Sum of degrees = 2E. Odd vertices are even in number.
- Most edges: n(n − 1)/2, directed n(n − 1).
- BFS = queue, DFS = stack. Back edge = cycle.
- Topological sort only for a DAG.
- Spanning tree: n − 1 edges, nⁿ⁻² trees in Kₙ.
- Dijkstra greedy, Bellman-Ford V × E, Floyd V³.
