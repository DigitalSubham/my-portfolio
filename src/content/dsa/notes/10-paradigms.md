# Paradigms & P/NP

A **paradigm** is a general way to design an algorithm.

| Way | Idea | Examples |
|---|---|---|
| **Brute force** | Try everything | Linear search, naive string matching |
| **Divide and conquer** | Break, solve, join | Merge sort, quick sort, binary search |
| **Greedy** | Take the best choice now | Prim, Kruskal, Dijkstra, Huffman |
| **Dynamic programming** | Save answers of small problems | 0/1 knapsack, LCS, Floyd-Warshall |
| **Backtracking** | Try, and go back if wrong | N-queens, graph colouring |
| **Branch and bound** | Use a limit to cut bad branches | 0/1 knapsack, travelling salesman |

**Brute force** is simple and always finds the answer, but it is often very slow (2ⁿ or n!).

## Divide and conquer

Three steps: **Divide → Conquer → Combine** (TRE 3: all three are steps).

T(n) = aT(n/b) + f(n), where **a** = number of subproblems.

| Problem | Time |
|---|---|
| Binary search | T(n/2) + 1 → O(log n) |
| Merge sort | O(n log n) |
| **Strassen matrix multiplication** | **7** multiplications → O(n^2.81). The normal way uses 8 → O(n³) |
| Max and min together | **3n/2 − 2** comparisons (n a power of 2). For 16: 22 |
| Closest pair of points | O(n log n) |

## Greedy method

Take the **best choice at each step** and never change it. It gives the best answer only when the problem has:

1. **Greedy-choice property**
2. **Optimal substructure** (the best answer is made from best answers of parts)

### Fractional knapsack

Items can be cut. Take them in order of **value ÷ weight**, highest first. Always best.

*Example:* capacity 50, items (value, weight): (60, 10), (100, 20), (120, 30). Ratios 6, 5, 4. Take the first two, then 20/30 of the third: 60 + 100 + 80 = **240**.

### Other greedy problems

- **Activity selection:** always take the one that **finishes first** and does not overlap.
- **Job sequencing with deadlines:** take jobs by **highest profit**. Put each in the **latest free slot** before its deadline.
- **Optimal merge pattern:** always merge the **two smallest** files. Sizes 5, 10, 20: 15 + 35 = 50.
- **Coin change:** greedy can fail. Coins 1, 3, 4 for amount 6: greedy 4 + 1 + 1 = 3 coins, best 3 + 3 = **2 coins**.

### Huffman coding

Gives **short codes to common letters**. Used in data compression. No code is the start of another code (**prefix code**).

Join the **two smallest** frequencies again and again. **Total bits = sum of all the joined values.**

*Example:* frequencies 5, 9, 12, 13, 16, 45.

- 5 + 9 = 14
- 12 + 13 = 25
- 14 + 16 = 30
- 25 + 30 = 55
- 45 + 55 = 100
- Total = 14 + 25 + 30 + 55 + 100 = **224 bits**

## Dynamic programming (DP)

Use DP when there are:

1. **Overlapping subproblems** (the same small problem comes again)
2. **Optimal substructure**

| Memoization | Tabulation |
|---|---|
| **Top-down**, recursion + saving | **Bottom-up**, fills a table |

| DP | Divide and conquer | Greedy |
|---|---|---|
| Small problems **repeat**, answers are saved | Small problems are separate | One choice, never looks back |

Recursive Fibonacci is exponential. With DP it is **Θ(n)**.

### 0/1 knapsack

Take the whole item or leave it. Greedy can **fail** here, so use DP. Time O(n × W).

*Example:* capacity 5, items (weight, value): (2, 3), (3, 4), (4, 5). Best = first two = **7**.

### Longest common subsequence (LCS)

The letters must be in order but need not be side by side.

- Letters same → 1 + the answer on the **diagonal**.
- Letters different → the larger of **top** and **left**.

*Example:* ABCBDAB and BDCABA → length **4** (BCBA). Time O(m × n).

### Matrix chain multiplication

Find the best bracket order. Multiplying p × q by q × r costs **p × q × r**. Time O(n³).

*Example:* A 10 × 20, B 20 × 5, C 5 × 30.

- (AB)C = 1000 + 1500 = **2500**
- A(BC) = 3000 + 6000 = 9000

### More DP problems

| Problem | Key point |
|---|---|
| **Multistage graph** | cost(j) = smallest of [edge cost + cost(next)]. Solve from the last stage back |
| **Reliability design** | m copies in parallel: **1 − (1 − r)ᵐ**. Multiply all stages |
| **Optimal BST** | Smallest sum of frequency × level. The most frequent key is **not** always the root |
| **Longest increasing subsequence** | 3, 1, 4, 2, 5 → 3 (like 3, 4, 5). O(n²), or O(n log n) |
| **Edit distance** | Fewest insert, delete, replace. CAT → CUTS = 2. O(m × n) |
| **Coin change (count ways)** | Coins 1, 2, 5 for amount 5 → 4 ways |
| **Travelling salesman** | O(n² × 2ⁿ) with DP |
| **Floyd-Warshall, Bellman-Ford** | Shortest paths |

*Reliability example:* r = 0.8 with 2 copies: 1 − 0.2² = **0.96**.

*Optimal BST example:* keys 10, 20 with frequency 3, 7. Root 20: 7 × 1 + 3 × 2 = **13**. Root 10: 3 + 14 = 17.

## Backtracking

Build the answer step by step. If a step is wrong, **go back** and try another. It searches the **state-space tree** in **depth-first** order.

- **N-queens:** no two queens in the same row, column or diagonal. Solutions: **4-queens 2**, **8-queens 92**. No solution for 2 or 3.
- **Sum of subsets**, **Hamiltonian cycle**, rat in a maze, knight's tour, sudoku.
- **Graph colouring:** neighbours must have different colours. Fewest colours = **chromatic number**.

| Graph | Colours needed |
|---|---|
| Bipartite, even cycle | 2 |
| Odd cycle | 3 |
| Complete Kₙ | n |
| Odd cycle + a centre joined to all | 4 |

## Branch and bound

It finds the **bound** (best possible value) of each node and cuts a node that cannot be better than the best answer so far.

| Backtracking | Branch and bound |
|---|---|
| Depth-first | Breadth-first (FIFO), LIFO or **least cost (LC)** |
| Finds any or all answers | Finds the **best** answer |

**LC** opens the live node with the **lowest estimated cost**.

| Node | Meaning |
|---|---|
| **Live node** | Made, but not all of its children are made yet |
| **E-node** | Being opened right now |
| **Dead node** | Cut, or completely finished |

In branch and bound, the E-node stays the E-node until it is finished. In backtracking, a new child becomes the E-node at once.

## P, NP and NP-complete

**Polynomial time** = time like n, n², n³ (fast enough). 2ⁿ and n! are not.

| Class | Meaning |
|---|---|
| **P** | Can be **solved** in polynomial time |
| **NP** | A given answer can be **checked** in polynomial time |
| **NP-hard** | At least as hard as every NP problem. May be outside NP |
| **NP-complete** | In **NP and also NP-hard** |

- NP means **Nondeterministic Polynomial**, not "non-polynomial".
- Every P problem is also in NP. Is **P = NP**? Nobody knows.
- If **one** NP-complete problem is solved in polynomial time, then **P = NP**.
- First NP-complete problem: **SAT** (Cook-Levin theorem).
- **Reduction X ≤ₚ Y:** Y is at least as hard as X. If Y is in P, X is in P.

| In P | NP-complete (decision form) |
|---|---|
| Sorting, searching | SAT, **3-SAT** |
| Shortest path, MST | Travelling salesman |
| **2-SAT** | Hamiltonian cycle |
| Euler circuit | Clique, vertex cover |
| Fractional knapsack | 0/1 knapsack, subset sum |
| 2-colouring | 3-colouring |

**Halting problem:** "will this program stop?" It is **undecidable**: no algorithm can solve it for all programs. It is NP-hard but not in NP.

> **Past paper (TRE 3):** **Shortest path** is **not** NP-complete. TSP and SAT are.

## Quick revision

- Divide → conquer → combine.
- Strassen = 7 multiplications.
- Greedy: fractional knapsack. DP: 0/1 knapsack.
- Prim, Kruskal, Dijkstra, Huffman = greedy. Floyd, Bellman-Ford = DP.
- Backtracking = depth-first. 8-queens = 92.
- NP-complete = NP + NP-hard. First = SAT.
