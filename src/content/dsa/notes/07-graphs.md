# Graphs

**Our story.** The school bus goes through many villages. Imran draws each village as a circle and each road as a line. Now he can ask good questions: can we reach every village? Which way is the shortest? Which roads are enough?

A **graph** G = (V, E) is a set of **vertices** (nodes) and **edges** (links). It is non-linear and it can have cycles. *Examples:* road maps, social networks, the web.

## Types of graphs

**Problem:** Some roads are one-way, and some are longer than others. One simple drawing is not enough for all maps.

![The same four points as an undirected, directed, weighted and complete graph.](img/graph-types.svg)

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

![Students are on the left and subjects on the right. Lines go only between the two groups.](img/bipartite.svg)

Any two of these make a tree: connected, no cycle, n − 1 edges.

**Subgraph:** some of the vertices and edges. **Spanning subgraph:** has **all** the vertices. **Complement:** has exactly the edges that are missing in G. Its edges = n(n − 1)/2 − E.

> Q: On a social site, A follows B, but B does not follow A. Directed or undirected?
>
> **Directed.**

> Q: A graph has a triangle. Can it be bipartite?
>
> **No.** A triangle is an odd cycle.

> Q: A simple graph has 6 vertices and 9 edges. How many edges are in its complement?
>
> 15 − 9 = **6**.

## Degree and edges

**Problem:** At a party, each child counts the hands that he or she shook. All the counts are added. Can the total be 15?

![The degrees 3, 2, 3, 2 add up to 10, which is two times the 5 edges.](img/degree-sum.svg)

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

> Q: Can the handshake total be 15?
>
> **No.** It is 2E, so it must be even.

> Q: A graph has 10 edges. What is the sum of the degrees?
>
> **20.**

> Q: How many edges does K₆ have?
>
> 6 × 5 ÷ 2 = **15**.

> Q: What is the most number of edges in a simple directed graph with 5 vertices?
>
> 5 × 4 = **20**.

## Walk, trail, path and cycle

**Problem:** The postman must use every road once. The salesman must visit every city once. Is it the same problem?

| Word | Edge repeats? | Vertex repeats? |
|---|---|---|
| **Walk** | Yes | Yes |
| **Trail** | No | Yes |
| **Path** | No | No |
| **Circuit** | Closed trail (starts and ends at the same vertex) | |
| **Cycle** | Closed path (only the first vertex comes again) | |

Every path is a trail. Every cycle is a circuit, but not every circuit is a cycle.

![A B C is a path. A B D A is a cycle. A B D B C is only a walk.](img/walk-path-cycle.svg)

- **Euler circuit:** uses every **edge** once. Possible if connected and **all degrees are even**.
- **Euler path:** possible if 0 or **exactly 2** vertices have odd degree.
- **Hamiltonian cycle:** visits every **vertex** once. There is no easy test (NP-complete).
- **Planar graph** (can be drawn without crossing edges): **V − E + F = 2**. 10 vertices and 15 edges → 7 faces. K₅ and K₃,₃ are not planar.

![On the left, every road is used once. On the right, every city is visited once.](img/euler-hamilton.svg)

![A square with one diagonal has 4 vertices, 5 edges and 3 faces. The outside also counts.](img/planar-faces.svg)

> Q: The degrees are 2, 4, 2, 2, 2 and the graph is connected. Is there an Euler circuit?
>
> **Yes**, all degrees are even.

> Q: The degrees are 3, 3, 2, 2 and the graph is connected. Euler circuit or only an Euler path?
>
> Only an Euler **path**. Exactly two vertices are odd.

> Q: A connected planar graph has 8 vertices and 12 edges. How many faces?
>
> 2 − 8 + 12 = **6**.

## Connectivity

**Problem:** One bridge on the river breaks, and half of the villages are cut off. Which roads are so important?

![C–D is the bridge. C and D are cut vertices.](img/bridge-cut.svg)

![On the left, every vertex can reach all others. On the right, C has no way out.](img/strong-weak.svg)

- **Connected:** there is a path between every pair.
- **Strongly connected** (directed): every vertex can reach every other vertex.
- **Weakly connected:** connected only if we ignore directions.
- **Cut vertex (articulation point):** removing it breaks the graph.
- **Bridge (cut edge):** removing it breaks the graph. A bridge is in **no cycle**.
- **Cut set:** a smallest group of edges whose removal breaks the graph. No smaller part of it can do this.
- **Vertex connectivity κ ≤ edge connectivity λ ≤ least degree δ.**

> Q: Can an edge in a cycle be a bridge?
>
> **No.** There is another way around.

> Q: How many bridges does a tree with 7 vertices have?
>
> **6.** Every edge of a tree is a bridge.

## Storing a graph

**Problem:** The computer cannot see the drawing. We must write the roads as numbers.

![The same graph as a 5 by 5 matrix and as a list of neighbours.](img/matrix-list.svg)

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

> Q: A graph has 1,000 vertices and only 2,000 edges. Matrix or list?
>
> **List.** The graph is sparse.

> Q: An undirected graph has 7 edges. How many 1s are in the matrix?
>
> **14.**

> Q: In a directed graph, what is the sum of row 3?
>
> The **out-degree** of vertex 3.

## BFS and DFS

**Problem:** Ravi lost his bag in a village. He can search all near villages first, or he can follow one road to its end.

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

![BFS goes 1 2 3 4 5 like a wave. DFS goes deep: 1 2 4 3, and then 5.](img/bfs-dfs.svg)

![Vertex 1 is at distance 0, 2 and 3 at distance 1, 4 at distance 2 and 5 at distance 3.](img/bfs-levels.svg)

**DFS edges in a directed graph:**

| Edge | Goes to |
|---|---|
| **Tree** | A new vertex |
| **Back** | An ancestor. It means there is a **cycle** |
| **Forward** | A descendant that is already finished |
| **Cross** | Any other finished vertex |

![Solid lines are tree edges. Dotted lines show a back edge, a forward edge and a cross edge.](img/dfs-edges.svg)

- An undirected graph has only **tree and back** edges.
- In BFS of an undirected graph, the two ends of any edge differ by **at most 1** level.
- A BFS or DFS tree of a connected graph has V − 1 edges.
- Number of components = how many times we must start DFS again.
- **Discovery and finish time:** the clock goes up by 1 when we enter a vertex and when we leave it.

> **Past paper (TRE 3):** Greedy, divide and conquer and dynamic programming are **not** graph traversals. BFS and DFS are.

> Q: You want the fewest roads between two villages, and all roads count the same. BFS or DFS?
>
> **BFS.**

> Q: DFS of a directed graph finds a back edge. What does it tell?
>
> There is a **cycle**.

> Q: We must start DFS 3 times to visit all vertices of an undirected graph. How many components are there?
>
> **3.**

## Topological sort

**Problem:** You cannot wear your shoes before your pants. What is a right order to get dressed?

![Shirt is before Tie, Tie is before Coat, and Pant is before Shoes and Coat.](img/topo-sort.svg)

An order of vertices where every edge u → v has **u before v**. It exists **only for a DAG**. There can be more than one order. Time O(V + E).

**Kahn's method:** take a vertex with **in-degree 0**, write it, remove its edges. Repeat. If some vertices are left, there is a **cycle**.

**DFS method:** write the vertices in the **reverse order of finishing**.

*Example:* A → B, A → C, B → D, C → D. Two orders: A B C D and A C B D.

*Uses:* course order, task scheduling.

> Q: The graph has A → B, B → C and C → A. What is its topological order?
>
> There is **none**, because it has a cycle.

> Q: With which vertex can a topological order start?
>
> With a vertex of **in-degree 0**.

## Spanning tree

**Problem:** The school wants to reach all villages, but repair as few roads as possible.

![A square has four roads. Remove any one, and the other three still join all four points.](img/spanning-trees.svg)

A **spanning tree** joins all the vertices with the fewest edges and no cycle.

- It has **n − 1 edges** (TRE 3).
- Edges to remove = **e − n + 1**.
- Only a **connected** graph has one.
- Number for a complete graph Kₙ = **nⁿ⁻²** (Cayley). K₄: 16. K₅: 125.
- Number for a cycle of n vertices = n.

> Q: A connected graph has 10 vertices and 15 edges. How many edges do we remove to get a spanning tree?
>
> 15 − 10 + 1 = **6**.

> Q: How many spanning trees does K₃ have?
>
> 3¹ = **3**.

## Minimum spanning tree (MST)

**Problem:** Each road has a repair cost. Which roads join all villages for the least money?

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

![Both methods choose the edges A-C, B-C and B-D, with total 8.](img/kruskal-prim.svg)

**Facts:**

- All weights different → the MST is **unique**.
- The lightest edge is in the MST (if weights are different).
- The heaviest edge of a **cycle** is not in the MST. But a heavy **bridge** must be in it.

**Union-find:** `find` gives the root of a group, `union` joins two groups. If two ends have the same root, the edge makes a cycle.

![B and C have the same root C. D is alone in another group.](img/union-find.svg)

> Q: The edge weights of a triangle are 3, 5 and 7. What is the weight of its MST?
>
> 3 + 5 = **8**. The 7 is left out.

> Q: Which method uses union-find?
>
> **Kruskal.**

> Q: The graph is dense. Prim or Kruskal?
>
> **Prim.**

## Shortest paths

**Problem:** The bus must reach village D from A. The direct road is not always the shortest.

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

![The old way to B costs 4. The way through C costs 1 + 2 = 3, so we take 3.](img/relax.svg)

**Dijkstra example:** A→B 4, A→C 1, C→B 2, B→D 5, C→D 8. Each time, fix the nearest vertex.

| Fixed | A | B | C | D |
|---|---|---|---|---|
| A | 0 | 4 | 1 | ∞ |
| C | 0 | **3** | 1 | 9 |
| B | 0 | 3 | 1 | **8** |
| D | 0 | 3 | 1 | 8 |

Order: A, C, B, D. Path to D = A → C → B → D = 8.

![The map with the final way in green, and the table that fixes A, C, B and D.](img/dijkstra.svg)

- **Dijkstra can be wrong with negative edges**, because it never changes a fixed vertex.
- **Bellman-Ford** relaxes all edges **V − 1** times. If one more round still improves something, there is a **negative cycle**.
- An **undirected negative edge** is itself a negative cycle (go and come back).
- **Floyd-Warshall:** D[i][j] = min(D[i][j], D[i][k] + D[k][j]), with **k in the outer loop**.

![The cycle has weights 3, −5 and 1. Its total is −1.](img/negative-cycle.svg)

![To go from i to j, we ask if the way through k is cheaper.](img/floyd.svg)

> Q: dist[u] = 7, the edge u → v is 3, and dist[v] = 12. What is the new dist[v]?
>
> 7 + 3 = **10**.

> Q: Some edges are negative, but there is no negative cycle. Which single-source algorithm?
>
> **Bellman-Ford.**

> Q: We want the distances between all pairs of cities. Which algorithm, and what time?
>
> **Floyd-Warshall**, O(V³).

> Q: A graph has 6 vertices. How many times does Bellman-Ford relax all edges?
>
> **5** times.

## Quick revision

- Sum of degrees = 2E. Odd vertices are even in number.
- Most edges: n(n − 1)/2, directed n(n − 1).
- BFS = queue, DFS = stack. Back edge = cycle.
- Topological sort only for a DAG.
- Spanning tree: n − 1 edges, nⁿ⁻² trees in Kₙ.
- Dijkstra greedy, Bellman-Ford V × E, Floyd V³.
