# Relational Algebra & Calculus

**Our story.** The principal keeps asking questions: "Who earns more than 5000? Which department has no teacher?" Relational algebra is the short, mathematical way to write such questions.

Relational algebra is a set of operations on tables. Every operation takes one or two tables and gives a **new table**. SQL queries are changed into relational algebra inside the DBMS.

We use the school's staff table and its departments:

```text
EMP                          DEPT
EID | Name  | DNo | Sal      DNo | DName
1   | Arun  | 10  | 5000     10  | Maths
2   | Nisha | 20  | 7000     20  | Music
3   | Amit  | 10  | 6000     30  | Sport
4   | Sita  | 40  | 4000
```

## All operators at a glance

| Operator | Symbol | Tables needed | Basic or derived |
|---|---|---|---|
| Selection | σ | 1 | Basic |
| Projection | π | 1 | Basic |
| Rename | ρ | 1 | Basic |
| Union | ∪ | 2 | Basic |
| Set difference | − | 2 | Basic |
| Cartesian product | × | 2 | Basic |
| Intersection | ∩ | 2 | Derived |
| Joins | ⋈ | 2 | Derived |
| Division | ÷ | 2 | Derived |
| Assignment | ← | – | Stores a result in a temporary name |

There are **6 basic operators**. Derived operators can be built from the basic ones, so they add no new power.

> Q: Is intersection a basic operator?
>
> **No.** It is derived: R ∩ S = R − (R − S).

## Selection (σ): choose rows

**Problem:** the principal wants only the teachers who earn more than 5000.

![Selection highlights two full rows. Projection highlights one full column.](img/sigma-pi.svg)

`σ Sal>5000 (EMP)` gives the rows of Nisha and Amit.

- It works like SQL's **WHERE**.
- The number of columns does not change.
- It is commutative: σ_a(σ_b(R)) = σ_b(σ_a(R)).
- Two selections can be joined with AND: σ_a(σ_b(R)) = σ_(a AND b)(R).

> Q: EMP has 4 rows and 4 columns. How many columns are in σ Sal>5000 (EMP)?
>
> **4.** Selection never changes the number of columns.

## Projection (π): choose columns

`π DNo (EMP)` gives 10, 20, 40. The repeated 10 appears once.

- It **removes duplicate rows**, because a relation is a set.
- It works like **SELECT DISTINCT** in SQL. Plain `SELECT DNo` keeps duplicates.
- When projections are nested, only the outer one matters: π_A(π_A,B(R)) = π_A(R). The reverse, π_A,B(π_A(R)), is **wrong**, because B has already been removed.

> **Exam trap:** σ cuts the table **horizontally** (rows). π cuts it **vertically** (columns).

**Together:** names of employees earning more than 5000 = π Name (σ Sal>5000 (EMP)). In SQL: `SELECT DISTINCT Name FROM EMP WHERE Sal > 5000`.

> Q: Sal has the values 5000, 7000, 5000. How many rows does π Sal give?
>
> **2.** The repeated 5000 is removed.

## Rename (ρ)

`ρ E (EMP)` gives EMP the new name E. We need it when a table is joined with **itself**.

> Q: When must we use rename?
>
> When a table is joined with **itself**, so that we can tell the two copies apart.

## Set operations

**Problem:** one list has the cricket players and another has the football players. Who plays both? Who plays only cricket?

![Union colours both circles, intersection colours the middle, and R − S colours only the left part.](img/set-operations.svg)

The two tables must be **union-compatible**:

1. They have the same number of columns.
2. Matching columns have the same (compatible) domain.

Column names need not be the same.

| Operation | Gives |
|---|---|
| R ∪ S | Rows in R or S, without duplicates |
| R ∩ S | Rows in both |
| R − S | Rows in R but not in S |

- R ∩ S = **R − (R − S)**.
- Union and intersection are commutative. **Difference is not**: R − S ≠ S − R.

**Minimum and maximum rows** when R has 8 rows and S has 5:

| Operation | Minimum | Maximum |
|---|---|---|
| R ∪ S | 8 (S is inside R) | 13 (nothing common) |
| R ∩ S | 0 | 5 |
| R − S | 3 | 8 |
| R × S | 40 | 40 |

> Q: R has 6 rows and S has 4. What are the maximum rows in R ∪ S and R ∩ S?
>
> Union: 6 + 4 = **10**. Intersection: the smaller = **4**.

## Cartesian product (×)

![2 names and 3 departments make 6 pairs.](img/product.svg)

It pairs every row of R with every row of S.

- Columns **add**: 3 + 2 = 5.
- Rows **multiply**: 4 × 5 = 20.
- If one table is empty, the product is empty.

> Q: R has 3 columns and 10 rows. S has 4 columns and 5 rows. What is the size of R × S?
>
> Columns 3 + 4 = **7**. Rows 10 × 5 = **50**.

## Joins

**Problem:** EMP has only the department number. The principal wants to see the department **name**.

![Arun and Amit match department 10, Nisha matches 20. Sita with 40 and Sport with 30 have no partner.](img/natural-join.svg)

A join = Cartesian product + a condition.

| Join | What it gives |
|---|---|
| Theta join ⋈θ | Pairs that satisfy any condition (<, >, =, ≠). Equal to σθ(R × S) |
| Equi join | A theta join that uses only `=`. **Both** matching columns stay |
| Natural join ⋈ | Matches all columns with the same name. The common column appears **once** |
| Semi-join ⋉ | Rows of R that have a match in S. Shows **only R's columns** |
| Anti-join ▷ | Rows of R that have **no** match in S |

**EMP ⋈ DEPT** gives 3 rows: Arun–Maths, Nisha–Music and Amit–Maths. Sita is missing, because department 40 does not exist.

- EMP ⋉ DEPT gives Arun, Nisha and Amit.
- EMP ▷ DEPT gives Sita.

**If there is no common column**, a natural join becomes the **Cartesian product**.

> Q: EMP has 4 columns and DEPT has 2, and DNo is common. How many columns in an equi join and in a natural join?
>
> Equi join = **6**. Natural join = **5**, because DNo comes once.

## Outer joins

**Problem:** Sita disappeared from the list, because her department does not exist. How do we keep her?

![Left outer keeps the whole left circle, right outer the whole right circle, and full outer keeps both.](img/outer-joins.svg)

They keep unmatched rows and fill the empty places with NULL.

| Join | Keeps unmatched rows of | Rows in our example |
|---|---|---|
| Left outer ⟕ | Left table | 4 (Sita with NULL) |
| Right outer ⟖ | Right table | 4 (Sport with NULL) |
| Full outer ⟗ | Both tables | 5 |

**Quick count:** full outer = matched pairs + unmatched left + unmatched right = 3 + 1 + 1 = 5.

> Q: 8 pairs match, 2 left rows and 3 right rows do not match. How many rows in the full outer join?
>
> 8 + 2 + 3 = **13**.

## Counting rows in a natural join

Let R have 10 rows and S have 6 rows.

| Situation | Number of rows |
|---|---|
| The common column is not a key anywhere | From 0 to 60 |
| The common column is a key of S | At most 10 |
| It is a key of S, **and** R's column is a foreign key with no NULL | **Exactly 10** |

**Columns in a natural join:** R(A,B,C) and S(B,C,D) give A, B, C, D = **4**.

**Duplicates multiply.** If value y appears 2 times in R and 3 times in S, it gives 2 × 3 = 6 rows.

> Q: EMP has 100 rows. DNo is a foreign key with no NULL, and it refers to the key of DEPT. How many rows in EMP ⋈ DEPT?
>
> **Exactly 100.** Each employee matches one department.

## Division (÷)

Use division for questions with the word **"all"** or **"every"**.

**Question:** which students have taken **all** the required courses?

```text
TAKES                 REQ
Student | Course      Course
Asha    | DBMS        DBMS
Asha    | OS          OS
Ravi    | DBMS
Neha    | OS
Neha    | DBMS
```

TAKES ÷ REQ = **{Asha, Neha}**. Ravi has not taken OS.

![Asha and Neha have a tick under both DBMS and OS. Ravi has no tick under OS.](img/division.svg)

- Extra courses do not matter.
- Columns in the answer = columns of R − columns of S. R(W,X,Y,Z) ÷ S(Y,Z) gives (W,X).

**Using basic operators:** R ÷ S = π_A(R) − π_A((π_A(R) × S) − R).

Read it step by step:

1. Pair every student with every required course.
2. Remove the pairs that really exist. The pairs left are missing courses.
3. Students with something missing are removed from the full list.

> Q: "Find the students who play **every** game." Which operator?
>
> **Division.** The word "every" is the clue.

## Finding the maximum without MAX

Basic relational algebra has no MAX. We use a self join.

`π Sal(EMP) − π E1.Sal (σ E1.Sal < E2.Sal (ρE1(EMP) × ρE2(EMP)))`

The second part finds every salary that is smaller than some other salary. Removing those leaves the largest: **7000**.

> Q: Salaries are 4, 7 and 9. Which ones does the second part find?
>
> **4 and 7**, because each is smaller than some other salary. What remains is 9.

## How to solve an expression

![Start with EMP, apply the selection, then the projection on top.](img/expression-tree.svg)

Work from the **innermost bracket outward**.

`π DNo(DEPT) − π DNo(EMP)` → {10, 20, 30} − {10, 20, 40} = **{30}**. This is the department with no employees.

> Q: What does π Name(EMP) − π Name(σ Sal>5000 (EMP)) give?
>
> Everyone minus Nisha and Amit = **Arun and Sita**.

## Relational calculus

**Problem:** one auto driver needs every turn. Another needs only the address. Algebra is the first kind, calculus is the second.

![In TRC the variable is a whole row. In DRC the variable is one value.](img/trc-drc.svg)

| Relational algebra | Relational calculus |
|---|---|
| Procedural: says **how** | Non-procedural: says only **what** |
| Uses operators in steps | Uses a logical condition |

There are two types:

- **Tuple relational calculus (TRC):** the variable stands for a **row**. Example: `{ t | t ∈ EMP ∧ t.Sal > 5000 }`. SQL is close to it.
- **Domain relational calculus (DRC):** the variable stands for a **column value**. Example: `{ <n> | ∃e,d,s (<e,n,d,s> ∈ EMP ∧ s > 5000) }`. **QBE** (Query By Example) is based on it.

**Two signs:** ∃ means "there exists at least one". ∀ means "for all".

**Safe and unsafe expressions:** `{ t | ¬(t ∈ EMP) }` means everything that is not in EMP. That can be infinite, so it is **unsafe**.

**Equal power:** basic relational algebra, safe TRC and safe DRC can express the same queries. This is **Codd's theorem**. A language with at least this power is called **relationally complete**.

Basic algebra cannot do COUNT, SUM or a recursive search. SQL can.

> Q: QBE is based on which calculus?
>
> **Domain** relational calculus (DRC).

> Q: Why is { t | ¬(t ∈ EMP) } unsafe?
>
> Because the answer can be **infinite**: everything that is not in EMP.

## Quick revision

- σ = rows, π = columns without duplicates.
- Basic operators: σ, π, ρ, ∪, −, ×.
- R ∩ S = R − (R − S).
- Equi join keeps both columns. Natural join keeps one.
- "For all" means division.
- No common column: natural join = Cartesian product.
- QBE is based on domain relational calculus.
