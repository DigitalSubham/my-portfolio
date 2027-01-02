# Functional Dependencies & Normalization

**Our story.** Before Imran came, Mr. Das kept everything in one big Excel sheet: student, branch, HOD and course. One HOD changed, and 200 rows had to be corrected. This topic shows how to cut such a table into clean, small tables.

Normalization means dividing a badly designed table into better tables, so that the same fact is not stored again and again.

## Functional dependency (FD)

**Problem:** if I tell you only a roll number, can you tell the name? If I tell you only a name, can you tell the roll number?

![Each roll number goes to one name. But the name Asha goes to two roll numbers, 1 and 3.](img/fd-arrow.svg)

**X → Y** means: if two rows have the same X, they must have the same Y. We say "X determines Y".

- X is the **determinant**.
- Y is the **dependent**.

**Example:** RollNo → Name. One roll number always has one name. But Name → RollNo is wrong, because two students can have the same name.

**Checking a table:**

| A | B | C |
|---|---|---|
| 1 | x | p |
| 1 | x | q |
| 2 | y | p |
| 3 | y | r |

- A → B is satisfied. A = 1 always has x.
- A → C fails. A = 1 has p and q.
- B → A fails. B = y has 2 and 3.

> **Exam trap:** one table can prove that an FD is **false**. It can never prove that it is always true, because new rows may come.

> Q: Rows are (A=1, B=5), (A=2, B=5), (A=1, B=5). Does A → B hold? Does B → A hold?
>
> A → B **holds**. B → A **fails**, because B = 5 has A = 1 and 2.

## Types of FD

![Partial: Name needs only Roll, a part of the key. Transitive: Roll gives Dept, and Dept gives HOD.](img/fd-types.svg)

| Type | Meaning | Example |
|---|---|---|
| Trivial | Right side is inside the left side | {Roll, Name} → Name |
| Non-trivial | Right side is not inside the left side | Roll → Name |
| Partial | A non-prime attribute depends on **part** of a candidate key | (Roll, Course) is the key, but Roll → Name |
| Full | Needs the **whole** key | (Roll, Course) → Grade |
| Transitive | Goes through a middle attribute | Roll → Dept, Dept → HOD |

> Q: The key is (Student, Book). Is Book → Price partial or full?
>
> **Partial.** Price needs only a part of the key.

## Armstrong's axioms

There are three basic rules:

| Rule | Meaning |
|---|---|
| Reflexivity | If Y is inside X, then X → Y |
| Augmentation | If X → Y, then XZ → YZ |
| Transitivity | If X → Y and Y → Z, then X → Z |

Other rules come from these:

| Rule | Meaning |
|---|---|
| Union | X → Y and X → Z give X → YZ |
| Decomposition | X → YZ gives X → Y and X → Z |
| Pseudotransitivity | X → Y and WY → Z give WX → Z |

- **Sound:** the rules never give a wrong FD.
- **Complete:** the rules can give **every** FD that follows.

> **Wrong step to avoid:** from XY → Z, you cannot say X → Z. Only the **right** side can be split.

> Q: From X → Y we write XZ → YZ. Which rule?
>
> **Augmentation.**

> Q: Can we split AB → C into A → C and B → C?
>
> **No.** Only the right side can be split.

## Attribute closure

X⁺ (closure of X) is the set of everything that X can determine.

**Method:** start with X. If the left side of an FD is already in the set, add its right side. Repeat until nothing new comes.

**Example:** R(A,B,C,D,E,G), F = {A → C, BC → D, D → E, G → B}. Find (AB)⁺.

1. Start: A, B
2. A → C: add C
3. BC → D: add D
4. D → E: add E
5. G → B cannot be used, because G is not in the set

(AB)⁺ = **{A, B, C, D, E}**. G is missing, so AB is not a super key.

![Start with A and B, then add C, D and E one by one.](img/closure.svg)

**Use of closure:**

- If X⁺ has **all** attributes, X is a **super key**.
- If no smaller part of X also does this, X is a **candidate key**.
- To check whether X → Y follows from F, see whether Y is in X⁺.

> Q: R(A,B,C), F = {A → B, B → C}. Find A⁺. Is A a key?
>
> A⁺ = **{A, B, C}**. Yes, A is a candidate key.

## Finding all candidate keys

1. Write the attributes that **never appear on any right side**. They must be in **every** candidate key.
2. Find the closure of this set. If it has everything, it is the **only** candidate key.
3. If not, add other attributes one by one.
4. When you find a key, look for an FD whose right side is in the key. Replace that attribute by the left side, and check again.

**Example 1:** R(A,B,C,D), F = {A → B, B → C, C → A}.

- D is never on a right side, so D is in every key.
- AD⁺ = ABCD, so AD is a key.
- C → A: replace A by C, giving CD. B → C: replace C by B, giving BD.
- Keys: **AD, BD, CD**.

![A, B and C lead to each other in a circle. No arrow comes to D, so D is in every key.](img/key-cycle.svg)

**Example 2:** R(A,B,C,D), F = {AB → C, C → D, D → A}.

- B must be in every key.
- Keys: **AB, BC, BD**. ABD is not a candidate key, because it has an extra attribute.

**Prime attribute:** it is in **at least one** candidate key. In Example 2, all four are prime.

> Q: R(A,B,C,D), F = {A → B, C → D}. Find the candidate key.
>
> A and C are never on a right side. AC⁺ = ABCD. Only key: **AC**.

## Minimal cover

A minimal (canonical) cover is the smallest set of FDs with the same meaning.

1. Make every right side a **single** attribute.
2. Remove extra attributes from the **left** side.
3. Remove FDs that can be obtained from the others.

**Example:** F = {A → BC, B → C, AB → D}

1. Split: A → B, A → C, B → C, AB → D.
2. In AB → D, B is extra, because A → B. So it becomes A → D.
3. A → C comes from A → B and B → C. Remove it.

Answer: **{A → B, B → C, A → D}**.

- An attribute is **extraneous** if removing it changes nothing. To test P in PQ → S, find the closure of the rest, Q⁺. If it has S, then P is extra.
- An FD set can have **more than one** minimal cover.
- **F and G are equivalent** if every FD of F follows from G, and every FD of G follows from F.

> Q: F = {A → B, B → C, A → C}. Which FD is extra?
>
> **A → C**, because it comes from the other two.

## Why we normalize: three anomalies

| Roll | Name | Branch | HOD |
|---|---|---|---|
| 1 | Asha | CSE | Dr Rao |
| 2 | Ravi | CSE | Dr Rao |
| 3 | Meena | ECE | Dr Sen |

| Anomaly | Problem here |
|---|---|
| Insertion | A new branch cannot be added until it has a student |
| Update | If the CSE HOD changes, many rows must be changed. Missing one makes the data inconsistent |
| Deletion | If Meena is deleted, the ECE details are also lost |

**Solution:** make two tables, STUDENT(Roll, Name, Branch) and BRANCH(Branch, HOD).

![In the big table Dr Rao is written twice. After splitting, each HOD is written once in the BRANCH table.](img/split-table.svg)

Normalization does **not** make every query faster. More tables need more joins.

> Q: A new branch cannot be added until a student joins it. Which anomaly?
>
> **Insertion** anomaly.

> Q: The last ECE student leaves, and the HOD's name is lost. Which anomaly?
>
> **Deletion** anomaly.

## First normal form (1NF)

Every cell has **one atomic value**.

| Not in 1NF | In 1NF |
|---|---|
| 101, Raj, "OS, CN" | 101, Raj, OS |
| | 101, Raj, CN |

> Q: The Phone cell has "98350…, 70041…". Is the table in 1NF?
>
> **No.** One cell must have one value.

## Second normal form (2NF)

1NF + **no partial dependency**. Every non-prime attribute must depend on the **whole** of each candidate key.

**Example:** ORDER_ITEM(OrderID, ProductID, Qty, ProductName). The key is (OrderID, ProductID). But ProductID → ProductName uses only part of the key. So it is not in 2NF.

**Fix:** ITEM(OrderID, ProductID, Qty) and PRODUCT(ProductID, ProductName).

> If every candidate key has only **one attribute**, a 1NF table is always in 2NF.

> Q: A 1NF table has only one candidate key, RollNo. Is it in 2NF?
>
> **Yes.** A single-column key has no part, so there is no partial dependency.

## Third normal form (3NF)

2NF + **no transitive dependency** of a non-prime attribute.

**Easy test:** for every non-trivial X → A, at least one must be true:

- X is a **super key**, or
- A is a **prime attribute**.

**Example:** Roll → Dept, Dept → HOD. Dept is not a super key and HOD is not prime. So it is not in 3NF.

For most practical databases, **3NF is considered enough**.

> Q: Roll is the key. Roll → Pin and Pin → City. Is it in 3NF?
>
> **No.** City comes through Pin. Make a separate table (Pin, City).

## BCNF

For every non-trivial X → Y, **X must be a super key**. There is no second chance. It is also called 3.5NF.

**In 3NF but not in BCNF:** R(A,B,C), F = {AB → C, C → B}. Keys are AB and AC. C → B is allowed in 3NF because B is prime. But C is not a super key, so it is not BCNF.

> Q: X → A, where X is not a super key but A is prime. Is it allowed in 3NF and in BCNF?
>
> Allowed in **3NF**, not in **BCNF**.

## Finding the highest normal form

![Ask: is every left side a super key? If yes, BCNF. If not, is the right side prime? 3NF. If not, is there no partial dependency? 2NF. Otherwise 1NF.](img/nf-check.svg)

Check every FD in this order:

1. Is every left side a super key? → **BCNF**
2. If not, is the right side prime for each bad FD? → **3NF**
3. If not, is there no partial dependency? → **2NF**
4. Otherwise → **1NF**

| R and its FDs | Keys | Answer | Reason |
|---|---|---|---|
| R(A,B,C,D): AB → C, C → D | AB | 2NF | C → D is transitive |
| R(A,B,C,D): AB → CD, B → C | AB | 1NF | B is part of the key |
| R(A,B,C): AB → C, C → B | AB, AC | 3NF | B is prime |
| R(A,B,C,D): AB → CD, D → A | AB, BD | 3NF | A is prime |

> Q: R(A,B,C), F = {A → B, B → C}. Highest normal form?
>
> The key is A. B → C is transitive, but nothing is partial. So **2NF**.

## Useful facts

![Each higher normal form lies inside the lower one: 1NF, 2NF, 3NF, BCNF, 4NF, 5NF.](img/nf-ladder.svg)

- 5NF → 4NF → BCNF → 3NF → 2NF → 1NF. A higher form always satisfies the lower ones.
- A table with **no non-trivial FD** is always in BCNF.
- A table with only **two attributes** is always in BCNF.
- If **all** attributes are prime, the table is at least in 3NF.
- If every candidate key is a single attribute and the table is in 3NF, it is also in BCNF.
- BCNF removes redundancy caused by **FDs**. Redundancy from **multivalued dependencies** can remain.

> Q: A table has only two columns. What is its normal form?
>
> At least **BCNF**, always.

## Decomposition

**Problem:** we cut one table into two. When we join them again, will we get the same table?

![A table with 2 rows is split on B. After joining, there are 4 rows, and 2 of them are false.](img/lossy-join.svg)

Decomposition means dividing one table into two or more. A good one is **lossless**, and if possible **dependency preserving**.

**Lossless join:** joining the parts gives back exactly the original table. For two parts, the **common attributes must be a super key of at least one part**.

*Example:* R(A,B,C) into R1(A,B) and R2(B,C). The common attribute is B. We need **B → A** or **B → C**.

> **Lossy does not mean fewer rows.** A lossy join gives **extra, false rows**. We lose information because we cannot tell which rows are real.

**Counting a join after decomposition:** for each value of the common attribute, multiply its rows in both parts, then add.

**Dependency preserving:** every FD can be checked inside one table, or follows from the FDs in the parts, without a join.

*Example:* R(A,B,C,D), F = {A → B, B → C, C → D}. Dividing into (A,B), (B,C), (C,D) is **both** lossless and dependency preserving.

**A hidden case:** an FD can be preserved even when its two sides are in different tables. R(A,B,C), F = {A → B, B → C, C → A}, divided into (A,B) and (B,C). C and A are not together. But B → A holds in the first table and C → B holds in the second. So C → B → A still gives C → A.

| | 3NF | BCNF |
|---|---|---|
| Lossless always possible | Yes | Yes |
| Dependency preserving always possible | **Yes** | **No** |

**Making 3NF (synthesis):**

1. Find the minimal cover.
2. Make one table for each different left side.
3. If no table contains a candidate key, add one table with a key.
4. Remove a table that is inside another.

**Making BCNF:** take a bad FD X → Y. Divide R into **(X⁺)** and **(X + the remaining attributes)**. Repeat until every part is in BCNF.

> Q: R(A,B,C) with only A → B is divided into (A,B) and (A,C). Is it lossless?
>
> **Yes.** The common attribute A is a key of (A,B).

> Q: Which form always allows dependency preserving: 3NF or BCNF?
>
> **3NF.**

## Multivalued dependency and 4NF

**X →→ Y** means one X has a **set** of Y values, and that set does **not depend on** the other attributes.

| Course | Teacher | Book |
|---|---|---|
| DBMS | Rao | Korth |
| DBMS | Rao | Navathe |
| DBMS | Sen | Korth |
| DBMS | Sen | Navathe |

Teachers and books have no connection, so every teacher is repeated with every book. Course →→ Teacher and Course →→ Book.

![DBMS has two teachers and two books. They are not connected, so the table needs 2 × 2 = 4 rows.](img/mvd.svg)

- Every FD is also an MVD.
- X →→ Y is **trivial** if Y is inside X, or if X and Y together make the whole table.
- **4NF:** for every non-trivial X →→ Y, X is a super key.

**Fix:** CT(Course, Teacher) and CB(Course, Book).

> Roll → Name and Roll → Marks are ordinary FDs. They are not a multivalued problem, because one roll has only one name and one marks value.

> Q: 3 teachers and 4 books for one course, not connected. How many rows in one table? How many after the fix?
>
> One table: 3 × 4 = **12**. Two tables: 3 + 4 = **7**.

## Fifth normal form (5NF)

It is also called **PJNF** (Project-Join Normal Form). It is based on **join dependency**. The table cannot be divided further into smaller tables without losing information, except by using its candidate keys.

> Q: What is the other name of 5NF?
>
> **PJNF**, Project-Join Normal Form.

## All forms in one table

| Form | Removes |
|---|---|
| 1NF | Repeating or multiple values |
| 2NF | Partial dependency |
| 3NF | Transitive dependency |
| BCNF | Any determinant that is not a super key |
| 4NF | Multivalued dependency |
| 5NF | Join dependency |

> Q: Which form removes transitive dependency, and which removes multivalued dependency?
>
> **3NF** and **4NF**.

## Denormalization

It means **adding some redundancy on purpose** to make reading faster, because fewer joins are needed. The price is extra space and harder updates. It is common in data warehouses.

> Q: Why would anyone add redundancy on purpose?
>
> For **faster reading**, because fewer joins are needed.

## Quick revision

- X⁺ has all attributes → X is a super key.
- An attribute never on a right side is in every candidate key.
- 2NF: no partial. 3NF: no transitive. BCNF: every determinant is a super key.
- Two attributes → always BCNF.
- Lossy join gives extra rows.
- 3NF always preserves dependencies. BCNF may not.
- 4NF is about MVD. 5NF is about join dependency.
