# Paradigms & P/NP

**Our story.** Sunrise School has many small puzzles every day: check 100 copies quickly, fill a bag for the picnic, make a timetable, find the best bus route. Imran says, "There are only a few ways of thinking. Learn the ways, and each new puzzle looks old."

A **paradigm** is a general way to design an algorithm.

| Way | Idea | Examples |
|---|---|---|
| **Brute force** | Try everything | Linear search, naive string matching |
| **Divide and conquer** | Break, solve, join | Merge sort, quick sort, binary search |
| **Greedy** | Take the best choice now | Prim, Kruskal, Dijkstra, Huffman |
| **Dynamic programming** | Save answers of small problems | 0/1 knapsack, LCS, Floyd-Warshall |
| **Backtracking** | Try, and go back if wrong | N-queens, graph colouring |
| **Branch and bound** | Use a limit to cut bad branches | 0/1 knapsack, travelling salesman |

![Six ways: brute force, divide and conquer, greedy, dynamic programming, backtracking, and branch and bound.](img/paradigms-map.svg)

**Brute force** is simple and always finds the answer, but it is often very slow (2ⁿ or n!).

> Q: Amit forgot the 3-digit number of his lock and tries 000, 001, 002 and so on. Which way is this?
>
> **Brute force.**

## Divide and conquer

**Problem:** 100 copies are too many for one teacher. Two teachers take 50 each, and then they join the marks.

![100 copies are divided into 50 and 50, and the results are combined into one list.](img/divide-conquer.svg)

Three steps: **Divide → Conquer → Combine** (TRE 3: all three are steps).

T(n) = aT(n/b) + f(n), where **a** = number of subproblems.

| Problem | Time |
|---|---|
| Binary search | T(n/2) + 1 → O(log n) |
| Merge sort | O(n log n) |
| **Strassen matrix multiplication** | **7** multiplications → O(n^2.81). The normal way uses 8 → O(n³) |
| Max and min together | **3n/2 − 2** comparisons (n a power of 2). For 16: 22 |
| Closest pair of points | O(n log n) |

![The normal way makes 8 multiplications. Strassen makes 7.](img/strassen.svg)

![Eight numbers in four pairs. The big ones and the small ones are then compared apart.](img/max-min.svg)

> Q: In merge sort, which step does the main work?
>
> **Combine** (the merge).

> Q: And in quick sort?
>
> **Divide** (the partition).

> Q: How many comparisons are needed to find max and min of 8 elements together?
>
> 3 × 4 − 2 = **10**.

## Greedy method

**Problem:** At the feast, Amit always takes the sweet that looks best now and never puts it back. Does he always get the best plate? Sometimes.

Take the **best choice at each step** and never change it. It gives the best answer only when the problem has:

1. **Greedy-choice property**
2. **Optimal substructure** (the best answer is made from best answers of parts)

### Fractional knapsack

![The 50 kg bag takes 10 kg, 20 kg and then 20 of the last 30 kg.](img/fractional-knapsack.svg)

Items can be cut. Take them in order of **value ÷ weight**, highest first. Always best.

*Example:* capacity 50, items (value, weight): (60, 10), (100, 20), (120, 30). Ratios 6, 5, 4. Take the first two, then 20/30 of the third: 60 + 100 + 80 = **240**.

> Q: Capacity 10. Items (value, weight): (40, 5), (30, 10). What is the best value?
>
> Take the first: 40. Then 5/10 of the second: 15. Total = **55**.

### Other greedy problems

![Five classes want one room. Maths, Art and Games are chosen.](img/activity-selection.svg)

![Job A goes in hour 2 and job B in hour 1. Job C finds no place.](img/job-deadline.svg)

![Files 5 and 10 make 15, and then 15 and 20 make 35.](img/optimal-merge.svg)

![Greedy takes 4, 1, 1. The best is 3, 3.](img/coin-fail.svg)

- **Activity selection:** always take the one that **finishes first** and does not overlap.
- **Job sequencing with deadlines:** take jobs by **highest profit**. Put each in the **latest free slot** before its deadline.
- **Optimal merge pattern:** always merge the **two smallest** files. Sizes 5, 10, 20: 15 + 35 = 50.
- **Coin change:** greedy can fail. Coins 1, 3, 4 for amount 6: greedy 4 + 1 + 1 = 3 coins, best 3 + 3 = **2 coins**.

> Q: Classes are (start, finish): (1, 3), (2, 5), (4, 7), (6, 8). How many fit in one room?
>
> (1, 3), then (4, 7) → **2**.

> Q: Files of size 2, 3 and 4 are merged two at a time. What is the least total?
>
> 2 + 3 = 5, then 5 + 4 = 9 → **14**.

### Huffman coding

**Problem:** The letter "a" comes 45 times and "f" only 5 times. Why should both use the same number of bits?

Gives **short codes to common letters**. Used in data compression. No code is the start of another code (**prefix code**).

Join the **two smallest** frequencies again and again. **Total bits = sum of all the joined values.**

*Example:* frequencies 5, 9, 12, 13, 16, 45.

- 5 + 9 = 14
- 12 + 13 = 25
- 14 + 16 = 30
- 25 + 30 = 55
- 45 + 55 = 100
- Total = 14 + 25 + 30 + 55 + 100 = **224 bits**

![The tree for the letters a to f. The letter a has the code 0, and f has 1100.](img/huffman-tree.svg)

> Q: The codes are 0, 10 and 101. Is this a prefix code?
>
> **No.** 10 is the start of 101.

> Q: The frequencies are 2, 3 and 5. What is the total number of bits?
>
> 2 + 3 = 5, then 5 + 5 = 10 → **15**.

## Dynamic programming (DP)

**Problem:** Meena is asked for 17 × 23 five times in one day. After the first time, she writes the answer in her notebook.

![Without saving, f3 and f2 are calculated again and again. With a notebook, each is done once.](img/dp-overlap.svg)

![Memoization starts from the big problem. Tabulation starts from the small ones.](img/memo-vs-tab.svg)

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

![The table for bag sizes 0 to 5. The last box is 7.](img/knapsack-table.svg)

Take the whole item or leave it. Greedy can **fail** here, so use DP. Time O(n × W).

*Example:* capacity 5, items (weight, value): (2, 3), (3, 4), (4, 5). Best = first two = **7**.

> Q: Capacity 4, items (weight, value): (1, 2), (3, 5), (4, 6). What is the best value?
>
> First two: 2 + 5 = **7**. The third alone gives only 6.

### Longest common subsequence (LCS)

![The full table for ABCBDAB and BDCABA. The yellow boxes give B C B A.](img/lcs-table.svg)

The letters must be in order but need not be side by side.

- Letters same → 1 + the answer on the **diagonal**.
- Letters different → the larger of **top** and **left**.

*Example:* ABCBDAB and BDCABA → length **4** (BCBA). Time O(m × n).

> Q: What is the LCS length of ABCD and ACBD?
>
> ABD or ACD → **3**.

### Matrix chain multiplication

![(AB)C costs 2500, but A(BC) costs 9000.](img/matrix-chain.svg)

Find the best bracket order. Multiplying p × q by q × r costs **p × q × r**. Time O(n³).

*Example:* A 10 × 20, B 20 × 5, C 5 × 30.

- (AB)C = 1000 + 1500 = **2500**
- A(BC) = 3000 + 6000 = 9000

> Q: A 2 × 3, B 3 × 4, C 4 × 5. What is the cost of (AB)C?
>
> 2 × 3 × 4 + 2 × 4 × 5 = 24 + 40 = **64**.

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

![One machine has 0.8. Two machines side by side have 0.96.](img/reliability.svg)

*Optimal BST example:* keys 10, 20 with frequency 3, 7. Root 20: 7 × 1 + 3 × 2 = **13**. Root 10: 3 + 14 = 17.

![With 20 at the root the cost is 13. With 10 at the root it is 17.](img/optimal-bst.svg)

> Q: Three copies, each with r = 0.5. What is the reliability?
>
> 1 − 0.5³ = **0.875**.

> Q: What is the edit distance from BAT to BALL?
>
> Change T to L, and insert L → **2**.

## Backtracking

**Problem:** Ravi is in a maze. He walks till a wall, comes back to the last turning, and tries the other way.

Build the answer step by step. If a step is wrong, **go back** and try another. It searches the **state-space tree** in **depth-first** order.

- **N-queens:** no two queens in the same row, column or diagonal. Solutions: **4-queens 2**, **8-queens 92**. No solution for 2 or 3.
- **Sum of subsets**, **Hamiltonian cycle**, rat in a maze, knight's tour, sudoku.
- **Graph colouring:** neighbours must have different colours. Fewest colours = **chromatic number**.

![On the first board, the third queen has no safe place. The other two boards are the two solutions.](img/four-queens.svg)

![We want the sum 9 from 5, 6 and 3. The branch with 11 is stopped. 6 + 3 is the answer.](img/state-space.svg)

| Graph | Colours needed |
|---|---|
| Bipartite, even cycle | 2 |
| Odd cycle | 3 |
| Complete Kₙ | n |
| Odd cycle + a centre joined to all | 4 |

![A square needs 2 colours, a pentagon 3, K₄ 4, and a wheel with five outer points 4.](img/colouring.svg)

> Q: How many solutions does the 4-queens problem have?
>
> **2.**

> Q: What is the chromatic number of a triangle?
>
> **3.** It is an odd cycle, and also K₃.

> Q: In which order does backtracking search the tree?
>
> **Depth-first.**

## Branch and bound

**Problem:** We already have an answer of 7. A new road can give at most 5. Should we walk on it?

![The left branch has limit 8, so it is opened. The right one has limit 5, so it is cut.](img/branch-bound.svg)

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

> Q: You want only the best route of the bus. Backtracking, or branch and bound?
>
> **Branch and bound.**

> Q: A node is made, but its children are not made yet. What is it called?
>
> A **live node**.

## P, NP and NP-complete

**Problem:** To solve a big sudoku is hard. But if a friend shows a filled one, we can check it in a minute.

![Solving the sudoku is slow, but checking a filled one is quick.](img/solve-check.svg)

**Polynomial time** = time like n, n², n³ (fast enough). 2ⁿ and n! are not.

| Class | Meaning |
|---|---|
| **P** | Can be **solved** in polynomial time |
| **NP** | A given answer can be **checked** in polynomial time |
| **NP-hard** | At least as hard as every NP problem. May be outside NP |
| **NP-complete** | In **NP and also NP-hard** |

![P is inside NP. NP-complete is the part where NP and NP-hard meet.](img/p-np.svg)

- NP means **Nondeterministic Polynomial**, not "non-polynomial".
- Every P problem is also in NP. Is **P = NP**? Nobody knows.
- If **one** NP-complete problem is solved in polynomial time, then **P = NP**.
- First NP-complete problem: **SAT** (Cook-Levin theorem).
- **Reduction X ≤ₚ Y:** Y is at least as hard as X. If Y is in P, X is in P.

![Problem X is changed into problem Y, and then Y gives the answer.](img/reduction.svg)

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

> Q: Does NP mean "non-polynomial"?
>
> **No.** It means **nondeterministic polynomial**.

> Q: Is sorting in NP?
>
> **Yes.** It is in P, and every P problem is in NP.

> Q: 2-SAT and 3-SAT: which one is in P?
>
> **2-SAT.**

> Q: One NP-complete problem gets a polynomial solution. What follows?
>
> **P = NP.**

## Quick revision

- Divide → conquer → combine.
- Strassen = 7 multiplications.
- Greedy: fractional knapsack. DP: 0/1 knapsack.
- Prim, Kruskal, Dijkstra, Huffman = greedy. Floyd, Bellman-Ford = DP.
- Backtracking = depth-first. 8-queens = 92.
- NP-complete = NP + NP-hard. First = SAT.
