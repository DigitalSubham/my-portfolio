# Query Processing, Optimization & Advanced SQL

**Our story.** The school now has thousands of students, and the result page takes 20 seconds to open. Nothing is wrong in the SQL. Imran must learn how the DBMS runs a query, and why one way is faster than another.

You write a query. The DBMS must find a fast way to run it. This topic explains how, and then covers advanced SQL.

## Steps of query processing

1. **Parsing and translation:** checks the grammar and names, and changes SQL into relational algebra.
2. **Optimization:** compares different plans and picks the cheapest.
3. **Evaluation:** runs the plan and gives the answer.

![SQL is parsed, then optimized, then evaluated to give the answer.](img/query-steps.svg)

**Two terms:**

- **Evaluation primitive:** one operation together with the method to do it. Example: "select using index I".
- **Evaluation plan:** the full sequence of these primitives.

The optimizer reads **statistics** from the system catalog:

| Symbol | Meaning |
|---|---|
| n_r | Number of rows in r |
| b_r | Number of blocks of r |
| V(A, r) | Number of **different** values of A in r |

> Q: Which step picks the cheapest plan?
>
> **Optimization.**

## Measuring the cost

Reading the disk is the slow part. So cost is measured by disk work.

**Time = (blocks transferred × t_T) + (seeks × t_S)**

- t_T = time to transfer one block
- t_S = time for one seek (moving the disk arm)

**Example:** 600 transfers, 50 seeks, t_T = 0.1 ms, t_S = 4 ms. Time = 600 × 0.1 + 50 × 4 = 60 + 200 = **260 ms**.

The cost of writing the **final** result to disk is not counted.

> Q: 200 transfers, 10 seeks, t_T = 0.1 ms, t_S = 5 ms. Find the time.
>
> 200 × 0.1 + 10 × 5 = 20 + 50 = **70 ms**.

## Ways to select rows

**Problem:** to find one name in a thick register, do you read every page, or look at the index first?

![Linear search reads every block. A B+ tree goes from the root to one leaf and then to the record.](img/access-path.svg)

Let the file have b blocks.

| Method | Cost in blocks |
|---|---|
| Linear search | b |
| Linear search on a key, average | b / 2 |
| Binary search on a sorted file | ⌈log₂ b⌉ |
| B+ tree of height h, key value | h + 1 |
| Secondary B+ tree, n matching rows | h + n (worst case) |

**Example:** a secondary index has height 3, and 40 rows match. Each row may be in a different block. Cost = 3 + 40 = **43**.

> If very many rows match, a secondary index can be **slower** than reading the whole file.

**Two conditions joined by AND** (`A = 5 AND B = 7`) can be solved in three ways:

1. Use one index, for example on A, and check B on each row found.
2. Use one **composite index** on (A, B).
3. Use both indexes, take the record pointers that are **common** to both, and read only those rows.

> Q: A file has 1000 blocks. Find the cost of a linear search and a binary search.
>
> Linear = **1000** (average 500 on a key). Binary = ⌈log₂ 1000⌉ = **10**.

> Q: A B+ tree of height 4, search on a key. What is the cost?
>
> 4 + 1 = **5** blocks.

## External sort-merge

**Problem:** you must sort 5000 answer sheets on a small table. Sort small bundles first, then join the bundles.

![Four small sorted runs are merged into two, and then into one sorted list.](img/sort-merge.svg)

Use it when the table is too big for memory. Let memory have **M** blocks and the table **b** blocks.

1. **Make runs:** read M blocks, sort them in memory and write them back. Number of runs = **⌈b / M⌉**.
2. **Merge:** join **M − 1** runs at a time. One block is kept for the output.
3. Merge passes = **⌈log₍M−1₎(number of runs)⌉**.

**Total transfers = b × (2 × passes + 1)**, without counting the final write.

If b ≤ M, the whole table fits in memory. It is sorted there as one run, and no merging is needed.

**Example 1:** b = 1000, M = 11. Runs = ⌈1000/11⌉ = **91**.

**Example 2:** b = 8000, M = 20. Runs = 400. Each pass merges 19. 400 → 22 → 2 → 1. That is **3 passes**.

**Example 3:** b = 900, M = 10. Runs = 90. Each pass merges 9. 90 → 10 → 2 → 1 = 3 passes. Transfers = 900 × (2 × 3 + 1) = **6300**.

> Q: b = 500 and M = 6. How many runs, and how many are merged at a time?
>
> Runs = ⌈500/6⌉ = **84**. Merged at a time = M − 1 = **5**.

## Join algorithms

**Problem:** to match students with their courses, should we compare every student with every course row?

![For each outer row, the whole inner table is read.](img/nested-loop.svg)

![Both tables are divided by the same hash function, so only parts with the same number are compared.](img/hash-join.svg)

Let r be the **outer** table and s the **inner** table. n = rows, b = blocks.

| Method | Worst-case block transfers |
|---|---|
| Nested-loop join | n_r × b_s + b_r |
| Block nested-loop join | b_r × b_s + b_r |
| Block nested-loop, M buffer blocks | ⌈b_r / (M − 2)⌉ × b_s + b_r |
| Indexed nested-loop join | b_r + n_r × c (c = cost of one index search) |
| Merge join, both already sorted | b_r + b_s |
| Hash join | 3 × (b_r + b_s) |

**Example:** STUDENT has 4000 rows in 200 blocks. ENROLL has 800 blocks. STUDENT is outer.

- Nested loop: 4000 × 800 + 200 = **3,200,200**
- Block nested loop: 200 × 800 + 200 = **160,200**
- With M = 12: ⌈200/10⌉ × 800 + 200 = **16,200**
- Merge join (sorted): 200 + 800 = **1,000**
- Hash join: 3 × 1000 = **3,000**

**Tips:**

- In block nested-loop join, keep the table with **fewer blocks** outside.
- In the simple nested-loop join, calculate the cost **both ways** and take the smaller one. The table with fewer rows outside is not always cheaper.
- If one whole table fits in memory, the cost is only b_r + b_s.
- Merge join and hash join need an **equal (=)** condition.
- For `r.A < s.B`, use nested-loop join.

**How hash join works:** both tables are divided into parts using the same hash function. Matching rows always fall in the same part. The **smaller** table is the **build** input, and the other is the **probe** input.

> Q: b_r = 50 and b_s = 100. Find the cost of a hash join and of a block nested-loop join with r outside.
>
> Hash = 3 × 150 = **450**. Block nested loop = 50 × 100 + 50 = **5050**.

> Q: The condition is r.A < s.B. Can we use a hash join?
>
> **No.** Hash join and merge join need =.

## Materialization and pipelining

![Materialization saves a temporary table on disk. Pipelining passes each row directly to the join.](img/pipelining.svg)

| Materialization | Pipelining |
|---|---|
| Saves each middle result in a temporary table | Passes rows straight to the next operation |
| Always possible | Faster, but not always possible |
| Extra disk work | No temporary table |

**Two types of pipelining:**

- **Demand-driven (lazy, pull):** the upper operation asks for the next row, using `open()`, `next()` and `close()`.
- **Producer-driven (eager, push):** the lower operation sends rows without being asked.

A **blocking operation** must read all its input before giving any output. Examples: **sorting**, and grouping by hashing. Selection is **not** blocking, because it can check one row at a time.

> Q: Is sorting a blocking operation?
>
> **Yes.** It must see all rows before it can give the first one.

## Equivalence rules

Two expressions are equivalent if they always give the same answer.

- σ_(a AND b)(R) = σ_a(σ_b(R))
- R ⋈ S = S ⋈ R (commutative)
- (R ⋈ S) ⋈ T = R ⋈ (S ⋈ T) (associative)
- σ can be moved inside a join if it uses **only one table's columns**
- π_L(E1 ∪ E2) = π_L(E1) ∪ π_L(E2)

> **Trap:** π does **not** move inside set difference: π(E1 − E2) ≠ π(E1) − π(E2).

**Heuristic (rule of thumb) optimization:**

1. Do **selection early**, to reduce rows.
2. Do **projection early**, to reduce columns.
3. Do the join that gives the **smallest result** first.

![Joining first handles 6000 students. Selecting class 9 first leaves only 500 to join.](img/push-selection.svg)

> Q: Which should be done early: selection or join?
>
> **Selection.** It makes the tables smaller before the join.

## Estimating result size

**Equal selection:** rows = n_r / V(A, r).

*Example:* STUDENT has 6000 rows, 12 departments and 4 years. For one department **and** one year: 6000 / (12 × 4) = **125**.

**Natural join on A:** rows = (n_r × n_s) / **larger** of V(A, r) and V(A, s).

*Example:* 1000 × 2000 / max(50, 100) = **20,000**.

**Number of join orders** for n tables = (2(n−1))! / (n−1)!

| n | Orders |
|---|---|
| 3 | 12 |
| 4 | 120 |
| 5 | 1680 |

If we count only **left-deep** trees, the number is n!.

> Q: A table has 8000 rows and 20 different cities. About how many rows for one city?
>
> 8000 / 20 = **400**.

> Q: How many join orders are possible for 3 tables?
>
> (2 × 2)! / 2! = 24 / 2 = **12**.

## Keeping a materialized view fresh

Instead of running the whole query again, we add only the change. This is **incremental maintenance**.

- For v = r ⋈ s, when rows i are inserted into r: new v = **v ∪ (i ⋈ s)**.
- When rows d are deleted from r: new v = v − (d ⋈ s).

> Q: v = r ⋈ s, and we insert rows i into r. What do we add to v?
>
> Only **i ⋈ s**.

## Ranking functions

**Problem:** two students got 90. Both are first. Is the next student second or third?

![Asha and Chetan share rank 1. For Bina, RANK gives 3 and DENSE_RANK gives 2.](img/ranking.svg)

A **window function** calculates over a group of rows but **does not merge them**. Each row stays in the output.

| Name | Score | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|---|
| Asha | 90 | 1 | 1 | 1 |
| Chetan | 90 | 2 | 1 | 1 |
| Bina | 85 | 3 | **3** | **2** |
| Dev | 80 | 4 | 4 | 3 |

- **ROW_NUMBER:** always 1, 2, 3, 4.
- **RANK:** equal scores get the same rank, then it **skips**.
- **DENSE_RANK:** equal scores get the same rank, with **no skip**.

```sql
SELECT name, dept, sal,
  RANK() OVER (PARTITION BY dept ORDER BY sal DESC) AS r
FROM emp;
```

**PARTITION BY** starts again for each department. It does not reduce the number of rows, as GROUP BY does.

To get the top person in each department, put this in a subquery and write `WHERE r = 1` outside. A window function cannot be used directly in WHERE.

**Running total:** `SUM(amt) OVER (ORDER BY day)`. By default, rows with the **same day** are added together. So if day 1 = 100 and day 2 has 50 and 30, **both** day-2 rows show **180**.

> Q: Scores are 95, 95, 95, 80. Find RANK and DENSE_RANK of 80.
>
> RANK = **4**, DENSE_RANK = **2**.

## ROLLUP, CUBE and GROUPING SETS

They give subtotals in one query.

| Written | Groups made | Number |
|---|---|---|
| ROLLUP(a, b) | (a,b), (a), () | n + 1 |
| CUBE(a, b) | (a,b), (a), (b), () | 2ⁿ |
| GROUPING SETS((a),(b)) | Only the ones you list | As listed |

`()` is the grand total. CUBE on 3 columns gives 2³ = **8** groupings. ROLLUP on 3 columns gives **4**.

**Counting output rows:** suppose region has 2 values, product has 3, and all 6 pairs exist.

- ROLLUP: 6 + 2 + 1 = **9 rows**
- CUBE: 6 + 2 + 3 + 1 = **12 rows**

![A table of 2 cities and 3 products. ROLLUP adds city totals and the grand total. CUBE also adds product totals.](img/rollup-cube.svg)

If some pairs do not exist, count only the pairs that are present.

> Q: How many groupings do CUBE and ROLLUP make on 4 columns?
>
> CUBE = 2⁴ = **16**. ROLLUP = 4 + 1 = **5**.

## Recursive queries

**Problem:** before course C3 you must pass C2, and before C2 you must pass C1. How do we find **everything** needed before C3?

![C3 needs C2 and C2 needs C1. Recursion finds that C3 also needs C1.](img/transitive-closure.svg)

Use `WITH RECURSIVE` for data with levels, such as managers, folders or course prerequisites.

```sql
WITH RECURSIVE needs(course, pre) AS (
  SELECT course, pre FROM prereq
  UNION
  SELECT n.course, p.pre FROM needs n JOIN prereq p ON n.pre = p.course
)
SELECT * FROM needs;
```

- First part = the **starting** rows.
- Second part = runs again and again on the new rows.
- It stops when **no new rows** come.
- The repeating part must only **add** rows. So it cannot use things like aggregates or NOT EXISTS on the recursive table. This is called being **monotonic**.

The result is called the **transitive closure**. If C3 needs C2, and C2 needs C1, then C3 also needs C1.

> Q: When does a recursive query stop?
>
> When **no new rows** come.

## Quick revision

- Parse → optimize → evaluate.
- Runs = ⌈b/M⌉, and M − 1 runs are merged at a time.
- Hash join = 3(b_r + b_s). It works only with =.
- Push selection and projection down.
- RANK skips, DENSE_RANK does not.
- CUBE = 2ⁿ groupings. ROLLUP = n + 1.
