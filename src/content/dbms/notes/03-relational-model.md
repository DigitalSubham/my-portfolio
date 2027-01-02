# Relational Model, Keys & Constraints

**Our story.** The ER drawing of Sunrise School is ready. Now Imran turns it into **tables**. He must decide which column identifies a student, how two tables are linked, and how to stop wrong data.

The relational model stores data in tables. **E. F. Codd** gave it in 1970.

## Basic terms

| Formal term | Common word |
|---|---|
| Relation | Table |
| Tuple | Row |
| Attribute | Column |
| Domain | Allowed values for a column |
| Degree | Number of **columns** |
| Cardinality | Number of **rows** |
| Relation schema | Table name with its columns |
| Relation instance | The rows present right now |

| Roll | Name | City |
|---|---|---|
| 1 | Asha | Patna |
| 2 | Ravi | Gaya |
| 3 | Meena | Patna |
| 4 | Amit | Ara |

This table has degree **3** and cardinality **4**.

![A table with 3 columns and 4 rows. Degree is 3, cardinality is 4, and one row is a tuple.](img/relation-parts.svg)

- Adding a row changes the **cardinality**.
- Adding a column changes the **degree**.

**Past-paper style:** degree is 4 and cardinality is 3. We add 3 columns and 4 rows. New degree = 7 and new cardinality = 7.

> **Memory tip:** Degree means columns. Cardinality means how many rows we can count.

> Q: The table has 6 columns and 10 rows. We delete 2 rows. What are the degree and the cardinality now?
>
> Degree = **6** (no column changed). Cardinality = **8**.

## Properties of a relation

**Problem:** Mr. Das writes "Cricket, Football" in one cell for Ravi. Later he cannot count the football players. What went wrong?

1. Every value is **atomic**, meaning it cannot be divided. "OS, CN" in one cell is not allowed.
2. No two rows are exactly the same.
3. The order of rows does not matter.
4. The order of columns does not matter, because each column has a name.
5. Column names in a table are different.
6. All values in a column come from the same domain.

> **Real SQL is different:** a SQL table without a key can contain duplicate rows. A formal relation cannot, because it is a **set**.

> Q: We write the same rows in a different order. Is it a new relation?
>
> **No.** The order of rows and columns does not matter.

## All keys with one example

**Problem:** two students are named Ravi Kumar. How will the school know which one paid the fee?

![Candidate keys are a small group inside super keys. One candidate key is chosen as the primary key and the rest are alternate keys.](img/keys-nested.svg)

Take STUDENT(RollNo, AadhaarNo, Email, Name). RollNo, AadhaarNo and Email are each unique.

| Key | Meaning | Example |
|---|---|---|
| Super key | Any set of columns that identifies a row. It may have extra columns | {RollNo}, {RollNo, Name} |
| Candidate key | A super key with **nothing extra** (minimal) | {RollNo}, {AadhaarNo}, {Email} |
| Primary key | The one candidate key we choose | {RollNo} |
| Alternate key | Candidate keys that were not chosen | {AadhaarNo}, {Email} |
| Composite key | A key with two or more columns | {RollNo, CourseID} in ENROLL |
| Foreign key | Refers to a key of another table | DeptID in STUDENT |
| Surrogate key | An artificial number with no real meaning | An auto-generated ID |

**Simple chain:** super keys → remove extras → candidate keys → choose one → primary key. The rest are alternate keys.

- Every candidate key is a super key. But every super key is **not** a candidate key.
- Every relation has at least one super key: **all its columns together**, because no two rows are the same.
- 4 candidate keys means 1 primary key and **3 alternate keys**.
- A **prime attribute** is a part of **any** candidate key. If R(P,Q,S,T,U) has keys {P,Q} and {Q,S}, the prime attributes are P, Q and S. The non-prime ones are T and U.

> Q: Is {RollNo, Name} a candidate key?
>
> **No.** It is only a super key. Name is extra, because RollNo alone is enough.

> Q: A table has 5 candidate keys. How many alternate keys?
>
> **4.** One becomes the primary key.

## Primary key

- A table can have **only one** primary key.
- It can have one or many columns.
- It cannot be repeated, and **no part** of it can be NULL.

**Choosing a key:** in ENROLL(RollNo, CourseID, Grade), one student takes many courses and one course has many students. Neither column is unique alone. So the key is **(RollNo, CourseID)**.

![In ENROLL, roll 1 repeats and course C1 repeats, but each pair of RollNo and CourseID comes only once.](img/composite-key.svg)

> **Exam trap:** looking at a few rows can prove that a column is **not** a key, if it has a repeated value. It can never prove that it **is** a key, because a repeated value may come tomorrow.

> Q: The key is (RollNo, CourseID). Can CourseID be NULL in one row?
>
> **No.** No part of a primary key can be NULL.

## Unique key

| Point | Primary key | Unique key |
|---|---|---|
| How many per table | One | Many |
| NULL allowed | No | Yes |
| Duplicates | Not allowed | Not allowed (for real values) |

In standard SQL and PostgreSQL, a unique column can hold **many NULLs**, because one NULL is not treated as equal to another. SQL Server allows only one NULL in a unique column.

A unique value **can be changed** later, as long as the new value does not clash with another row.

> Q: Email must not repeat, but some students have no email. Primary key or unique key?
>
> **Unique key**, because it allows NULL.

## Foreign key

**Problem:** Mr. Das types department 99 for a new teacher. There is no department 99. How can the DBMS stop him?

![DNo in EMP points to DNo in DEPT. The value 10 repeats and NULL is allowed.](img/foreign-key.svg)

A foreign key connects two tables. It makes sure that the value exists in the other table.

```text
DEPT                 EMP
DNo | DName          EID | Name  | DNo
10  | Maths          1   | Arun  | 10
20  | Music          2   | Nisha | 10
                     3   | Amit  | NULL
```

EMP is the school's staff table. `EMP.DNo` is a foreign key. DEPT is the **parent** (referenced) table. EMP is the **child** (referencing) table.

- A foreign key **can repeat**. Many employees work in department 10.
- A foreign key **can be NULL**, unless we stop it with NOT NULL.
- It must refer to a **primary key or unique** column.
- It can refer to **its own table**. In EMP(EmpID, Name, MgrID), MgrID refers to EmpID.

> Q: Can a foreign key have the same value in many rows?
>
> **Yes.** Many teachers can be in one department.

## Counting super keys

Any set that contains a candidate key is a super key. Every other attribute may be in or out, so it has 2 choices.

**Rule 1: one candidate key.** With n attributes and a key of k attributes: super keys = **2^(n−k)**.

*R(A,B,C,D), key {A}:* 2^(4−1) = **8**.

![Key A must stay. B, C and D can each be in or out, so there are 2 × 2 × 2 = 8 super keys.](img/superkey-count.svg)

**Rule 2: two candidate keys.** Add both counts, then subtract the ones counted twice.

*R(A,B,C,D,E), keys {A} and {B}:*

- With A: 2⁴ = 16
- With B: 2⁴ = 16
- With both A and B: 2³ = 8
- Answer: 16 + 16 − 8 = **24**

*R(A,B,C,D), keys {A,B} and {B,C}:* 2² + 2² − 2¹ = 4 + 4 − 2 = **6**. The common part is {A,B,C}, which leaves only D.

*R(A,B,C,D,E,F), keys {A} and {B,C}:* 2⁵ + 2⁴ − 2³ = 32 + 16 − 8 = **40**.

**Rule 3: single-attribute keys, the quick way.** Count the sets with at least one key.

*R(A,B,C,D), keys {A}, {B}, {C}:* all sets = 16. Sets with no key are {} and {D} = 2. Answer: 16 − 2 = **14**.

*Every attribute of R(A,B,C,D) is a key:* all sets except the empty one = 16 − 1 = **15**.

**Maximum number of candidate keys** with n attributes is C(n, n/2), using the whole number below n/2. For n = 5, C(5,2) = **10**.

> Q: R(A,B,C,D,E) has one candidate key {A,B}. How many super keys?
>
> 2^(5−2) = **8**.

## Integrity constraints

These rules keep the data correct.

| Constraint | Rule | Example of breaking it |
|---|---|---|
| Domain | The value must be of the allowed type and range | Age = 'abc', or 200 |
| Key | Key values cannot repeat | Two students with Roll 1 |
| Entity integrity | No part of a primary key is NULL | Roll = NULL |
| Referential integrity | A foreign key must match an existing parent value or be NULL | DNo = 99 when there is no department 99 |

Normalization is a design method. It is **not** an integrity constraint.

> Q: Which constraint is broken? (1) Marks = 'good' in a number column. (2) RollNo is NULL. (3) DNo = 99, but there is no such department.
>
> (1) **Domain**, (2) **entity integrity**, (3) **referential integrity**.

## Which operations can break referential integrity?

| Operation | Parent (DEPT) | Child (EMP) |
|---|---|---|
| Insert | Always safe | **Can break** |
| Delete | **Can break** | Always safe |
| Update the key | **Can break** | **Can break** |

Think of it simply: removing a parent can leave an orphan child. Adding a child may point to a parent that does not exist.

> Q: We delete a teacher from EMP. Can it break the link with DEPT?
>
> **No.** Deleting a child row is always safe.

## Referential actions

**Problem:** the school closes the Music department. What should happen to the two teachers who point to it?

![CASCADE deletes the teachers too, SET NULL empties the link, SET DEFAULT puts a default value, and NO ACTION refuses the delete.](img/referential-actions.svg)

What should happen when a parent row is deleted or its key is changed?

| Action | Result |
|---|---|
| CASCADE | Child rows are also deleted or updated |
| SET NULL | The child's foreign key becomes NULL |
| SET DEFAULT | The child's foreign key becomes its default value |
| RESTRICT / NO ACTION | The change is refused with an error |

If nothing is written, the default is **NO ACTION**. The delete is refused when child rows exist.

**CASCADE can travel.** If DEPT → EMP → DEPENDENT all use CASCADE, deleting one department deletes its employees, and then the dependents of those employees. Count rows in **all** the tables.

Each action can be chosen separately: `ON DELETE SET NULL ON UPDATE CASCADE`.

> Q: Nothing is written after the foreign key. We delete a department that has teachers. What happens?
>
> The delete is **refused**. The default is NO ACTION.

## NULL and three-valued logic

**Problem:** Amit was absent, so his marks are NULL. Did he get less than 33? The honest answer is "we do not know".

![FALSE is lowest, UNKNOWN is in the middle and TRUE is highest. AND takes the lowest and OR takes the highest.](img/three-values.svg)

NULL means "not known" or "not present". It is not zero and not an empty string in standard SQL.

SQL has three truth values: **TRUE, FALSE and UNKNOWN**. Comparing anything with NULL gives UNKNOWN, even `NULL = NULL`.

| A | B | A AND B | A OR B |
|---|---|---|---|
| TRUE | UNKNOWN | UNKNOWN | TRUE |
| FALSE | UNKNOWN | FALSE | UNKNOWN |
| UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN |

NOT UNKNOWN is also **UNKNOWN**.

> **Easy way:** AND takes the lowest and OR takes the highest, where FALSE < UNKNOWN < TRUE.

- `5 + NULL` gives NULL.
- WHERE keeps a row only if the condition is **TRUE**. UNKNOWN rows are dropped.
- So `WHERE Sal > 4000 OR Sal <= 4000` still misses the rows where Sal is NULL.
- To find NULL, write `Sal IS NULL`, never `Sal = NULL`.

> Q: What is (5 = NULL) OR (2 = 2)?
>
> UNKNOWN OR TRUE = **TRUE**.

> Q: Marks has 40, 20 and NULL. How many rows does WHERE Marks < 33 give?
>
> **1** row (20). The NULL row is UNKNOWN, so it is dropped.

## Quick revision

- Degree = columns, cardinality = rows.
- Candidate key = minimal super key.
- One primary key per table, and it has no NULL.
- A foreign key can repeat and can be NULL.
- Super keys with one key of size k: 2^(n−k).
- Deleting a child row and inserting a parent row are always safe.
- FALSE AND UNKNOWN = FALSE. TRUE OR UNKNOWN = TRUE.
