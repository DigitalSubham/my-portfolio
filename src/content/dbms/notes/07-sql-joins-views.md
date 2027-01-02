# SQL Joins, Subqueries, Views & Database Objects

**Our story.** Staff names are in one table and department names are in another. The principal wants one neat list. Imran must bring the two tables together.

Data is kept in many tables. Joins and subqueries bring it together. We use these tables:

```text
EMP                            DEPT
eid | name  | dno  | sal       dno | dname | loc
1   | Asha  | 10   | 30000     10  | Music | Patna
2   | Arun  | 20   | 40000     20  | Sport | Gaya
3   | Nisha | 10   | 50000     30  | Maths | Patna
4   | Amit  | 20   | 35000
5   | Sohan | NULL | 20000
```

Sohan has no department. The new Maths department has no teacher yet.

## Types of SQL joins

**Problem:** Sohan is a new teacher without a department. Should his name be in the list or not? The type of join decides.

![INNER keeps only the middle, LEFT the whole left circle, RIGHT the whole right circle, and FULL OUTER both.](img/sql-joins.svg)

| Join | What it gives | Rows here |
|---|---|---|
| INNER JOIN | Only matching rows | 4 |
| LEFT JOIN | All left rows + matches | 5 (Sohan with NULL) |
| RIGHT JOIN | All right rows + matches | 5 (Maths with NULL) |
| FULL OUTER JOIN | Everything from both sides | 6 |
| CROSS JOIN | Every pair | 5 × 3 = 15 |
| SELF JOIN | A table joined with itself | – |

```sql
SELECT e.name, d.dname
FROM emp e LEFT JOIN dept d ON e.dno = d.dno;
```

`JOIN` alone means INNER JOIN. `LEFT JOIN` and `LEFT OUTER JOIN` are the same. MySQL has no FULL OUTER JOIN; we make it with LEFT JOIN UNION RIGHT JOIN.

**Three ways to match a common column**

| Way | The dno column with SELECT * |
|---|---|
| `JOIN dept d ON e.dno = d.dno` | Shown **twice** |
| `JOIN dept USING (dno)` | Shown once |
| `NATURAL JOIN dept` | Shown once |

> **Be careful with NATURAL JOIN:** it matches **every** column with the same name. If both tables also have a column called `name`, it will match that too.

**Self join:** find each employee's manager. Use two different aliases.

![The Principal is the manager of Arun and Nisha. All three are rows of the same staff table.](img/self-join.svg)

```sql
SELECT s.name, m.name AS manager
FROM staff s JOIN staff m ON s.mgr = m.sid;
```

A person whose mgr is NULL will not appear. Use LEFT JOIN to keep them.

> Q: We want all departments, even those with no teacher. Query: emp ? JOIN dept.
>
> **RIGHT** JOIN, because dept is on the right.

> Q: Table A has 4 rows and B has 6. How many rows in a CROSS JOIN?
>
> 4 × 6 = **24**.

## ON and WHERE in an outer join

This is a favourite exam trap.

- A condition in **ON** decides what matches. Unmatched left rows still **stay**, with NULL.
- A condition in **WHERE** runs after the join. It **removes** rows, including the NULL ones.

```sql
SELECT e.name, d.dname FROM emp e LEFT JOIN dept d
  ON e.dno = d.dno AND d.loc = 'Patna';     -- 5 rows, all employees stay

SELECT e.name, d.dname FROM emp e LEFT JOIN dept d
  ON e.dno = d.dno WHERE d.loc = 'Patna';   -- 2 rows: Asha and Nisha
```

![With the condition in ON, all 5 names stay. With the condition in WHERE, only Asha and Nisha are left.](img/on-where.svg)

**Find rows without a match:** departments with no employees.

```sql
SELECT d.dname FROM dept d LEFT JOIN emp e ON d.dno = e.dno
WHERE e.eid IS NULL;      -- Maths
```

> Q: After a LEFT JOIN, what does WHERE right_table.id IS NULL find?
>
> Left rows that have **no match**.

## Subqueries

**Problem:** "Who earns more than the average?" First we need the average. That is one question inside another.

![The inner query gives 35000. The outer query then compares each salary with it.](img/subquery.svg)

A subquery is a query inside another query.

| Type | Returns | Use with |
|---|---|---|
| Single-row | One value | `=`, `>`, `<` |
| Multi-row | Many values | `IN`, `ANY`, `ALL` |
| Correlated | Depends on the outer row | Often with `EXISTS` |

**Single-row:** who earns more than the average? The average is 35000.

```sql
SELECT name FROM emp WHERE sal > (SELECT AVG(sal) FROM emp);   -- Arun, Nisha
```

If you use `=` and the subquery gives more than one row, the query **fails with an error**.

**IN, ANY and ALL**

| Written | Means |
|---|---|
| `= ANY` or `= SOME` | Same as **IN** |
| `<> ALL` | Same as **NOT IN** |
| `> ANY` | Greater than the **smallest** |
| `> ALL` | Greater than the **largest** |
| `< ANY` | Less than the **largest** |
| `< ALL` | Less than the **smallest** |

![For the list 10, 20, 30: more than ANY means more than 10, and more than ALL means more than 30.](img/any-all.svg)

If the subquery gives no rows, `> ALL` is **TRUE** for everyone, and `> ANY` is **FALSE**.

If the list has a NULL, `> ALL` is never TRUE, so the query gives **no rows**.

**Subquery in FROM (derived table):** the result of a subquery is used like a table. Give it a name.

```sql
SELECT MAX(total) FROM (SELECT dno, SUM(sal) AS total FROM emp GROUP BY dno) t;   -- 80000
```

> **The NOT IN trap:** `WHERE dno NOT IN (SELECT dno FROM emp)` gives **no rows** here. The list has a NULL (Sohan), so the answer is UNKNOWN for Maths. Use **NOT EXISTS**, or add `WHERE dno IS NOT NULL` inside.

> Q: A subquery gives 3 rows and we use =. What happens?
>
> An **error**. Use IN, ANY or ALL for many values.

> Q: The list is 10, 20, 30. Is 25 > ANY? Is 25 > ALL?
>
> > ANY is **true** (more than 10). > ALL is **false** (not more than 30).

## Correlated subquery and EXISTS

A **normal** subquery runs once. A **correlated** subquery uses a column of the outer query, so logically it runs **once for each outer row**.

**Who earns more than the average of their own department?**

```sql
SELECT name FROM emp e
WHERE sal > (SELECT AVG(sal) FROM emp WHERE dno = e.dno);   -- Arun, Nisha
```

![For Asha in department 10, the inner query finds the average of department 10. It runs again for every outer row.](img/correlated.svg)

**EXISTS** checks only whether the subquery gives **at least one row**. It does not look at the values. So `SELECT 1`, `SELECT *` and even `SELECT NULL` work the same. An aggregate without GROUP BY, such as `SELECT MAX(sal)`, always gives one row, so EXISTS is always TRUE with it.

```sql
SELECT dname FROM dept d
WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.dno = d.dno);   -- Maths
```

![Music and Sport have teachers in EMP. Maths has none, so NOT EXISTS returns Maths.](img/not-exists.svg)

**"For all" in SQL** uses NOT EXISTS twice. Students who took all courses = students for whom there is **no** course that they did **not** take.

```sql
SELECT s.sname FROM student s
WHERE NOT EXISTS (
  SELECT 1 FROM course c
  WHERE NOT EXISTS (
    SELECT 1 FROM takes t WHERE t.sid = s.sid AND t.cid = c.cid));
```

> Q: The outer query has 50 rows. Logically, how many times does a correlated subquery run?
>
> **50** times, once for each outer row.

## Highest and Nth highest salary

**Second highest:**

```sql
SELECT MAX(sal) FROM emp WHERE sal < (SELECT MAX(sal) FROM emp);   -- 40000
```

**Nth highest:** count how many different salaries are bigger. For the Nth highest, that count is **N − 1**.

```sql
SELECT DISTINCT sal FROM emp e
WHERE 2 = (SELECT COUNT(DISTINCT sal) FROM emp WHERE sal > e.sal);   -- 3rd highest: 35000
```

> Q: For the 5th highest salary, what number do we write before = (SELECT COUNT(DISTINCT ...))?
>
> **4**, which is N − 1.

## Set operations

| Operator | Gives | Duplicates |
|---|---|---|
| UNION | Rows of both | Removed |
| UNION ALL | Rows of both | **Kept** (faster) |
| INTERSECT | Common rows | Removed |
| EXCEPT (Oracle: MINUS) | In the first but not in the second | Removed |

R = {1, 2, 2, 3} and S = {2, 3, 4}:

- UNION → 1, 2, 3, 4
- UNION ALL → 7 rows
- INTERSECT → 2, 3
- EXCEPT → 1

**Rules:** the number of columns must be the same and their types must be compatible. Column **names need not match**; the first query's names are used. ORDER BY is written only **once, at the end**.

> Q: R has 4 rows and S has 3 rows. How many rows does UNION ALL give?
>
> Always 4 + 3 = **7**. Duplicates are kept.

## Views

**Problem:** a helper needs only the names of the Music teachers, not their salaries. Must Imran make a new table for him?

![The base table has all rows and columns. The view is like a window that shows only eid and name of two rows.](img/view-window.svg)

A view is a **saved query** that works like a table. It is also called a **virtual table**.

```sql
CREATE VIEW music_emp AS SELECT eid, name FROM emp WHERE dno = 10;
```

- It stores only the query, **not the rows**.
- It always shows the latest data of the base table.
- It hides columns and rows, so it gives security.
- It makes long queries simple.

**Which views cannot be updated?** Views with GROUP BY, aggregates, DISTINCT, or set operations. A simple view on one table can be updated, and the change goes to the **base table**.

**WITH CHECK OPTION** stops changes that would make a row disappear from the view. Without it, you can insert a row through the view that goes to the base table but is not seen in the view.

`DROP VIEW` removes only the view. The base table and its rows stay safe.

| Normal view | Materialized view |
|---|---|
| Stores no data | Stores the result on disk |
| Always up to date | Can become old; needs a **refresh** |
| Query runs each time | Faster to read |

> Q: We run DROP VIEW music_emp. Are the teachers deleted?
>
> **No.** Only the view goes. The base table is safe.

> Q: Which one stores its result on disk: a view or a materialized view?
>
> A **materialized view**. It needs a refresh.

## WITH clause (CTE)

WITH makes a **temporary named result** for one query. It is called a Common Table Expression.

```sql
WITH avg_sal AS (SELECT dno, AVG(sal) AS a FROM emp GROUP BY dno)
SELECT * FROM avg_sal WHERE a > 37000;
```

It exists **only while that one statement runs**.

![Start with 1 and keep adding 1. The query stops after 5.](img/recursive-cte.svg)

**Recursive CTE:** it uses itself again and again until no new rows come.

```sql
WITH RECURSIVE n(x) AS (
  SELECT 1
  UNION ALL
  SELECT x + 1 FROM n WHERE x < 5
)
SELECT SUM(x) FROM n;    -- 1+2+3+4+5 = 15
```

> Q: The next statement also uses avg_sal. Will it work?
>
> **No.** A CTE lives only for one statement.

## Index, sequence and synonym

| Object | Work |
|---|---|
| Index | Finds rows **faster**, like the index of a book. It slows insert and update, and uses extra space |
| Sequence | Makes unique numbers automatically |
| Synonym | Another name for a table or view (Oracle) |

**Auto numbers:** `SEQUENCE` in Oracle, `AUTO_INCREMENT` in MySQL, `IDENTITY` in SQL Server.

> Q: Does an index make INSERT faster?
>
> **No.** It makes searching faster but insert and update slower.

## Triggers

**Problem:** the principal wants every change of marks to be written in a history table, even if the clerk forgets.

![One UPDATE changes 5 rows. The row trigger fires 5 times and the statement trigger once.](img/trigger.svg)

A trigger is a program that runs **automatically** when INSERT, UPDATE or DELETE happens. You never call it by name.

- **Time:** BEFORE, AFTER or INSTEAD OF (used on views).
- **Row-level (FOR EACH ROW):** runs once for **every changed row**.
- **Statement-level:** runs **once for the whole statement**.

An UPDATE changes 5 rows. A row trigger runs 5 times and a statement trigger runs once. Total = **6**.

| Event | :OLD | :NEW |
|---|---|---|
| INSERT | Empty | New value |
| UPDATE | Value before | Value after |
| DELETE | Old value | Empty |

Uses: keeping a history of changes, checking rules, and updating totals.

> Q: A DELETE removes 8 rows. How many times do a row trigger and a statement trigger run?
>
> Row trigger **8** times, statement trigger **once**.

> Q: In an INSERT trigger, is :OLD available?
>
> It is **empty**. A new row has no old value.

## Procedures and functions

| Procedure | Function |
|---|---|
| Need not return a value | **Must** return a value |
| Called as a statement | Can be used inside an expression or query |
| Used to do work | Used to calculate something |

Both are stored in the database and called by name.

> Q: We want to use it inside SELECT. Procedure or function?
>
> A **function**.

## Cursor

A cursor reads the result of a query **one row at a time**.

Steps: **DECLARE → OPEN → FETCH → CLOSE**

![DECLARE, OPEN, FETCH, CLOSE. The cursor points at one row of the result at a time.](img/cursor.svg)

| Attribute | Meaning |
|---|---|
| %FOUND | The last fetch got a row |
| %NOTFOUND | The last fetch got no row |
| %ROWCOUNT | Rows fetched so far |
| %ISOPEN | Is the cursor open? |

- An **implicit** cursor is made by Oracle for normal statements.
- An **explicit** cursor is made by the programmer.

> Q: Which step actually reads a row?
>
> **FETCH**.

## Embedded and dynamic SQL

- **Embedded SQL:** SQL written inside a language like C. A program variable is written with a colon: `:sal`.
- **Dynamic SQL:** the SQL text is built while the program is **running**. It is checked at run time.
- **Static SQL:** the SQL is fixed when the program is written, so it can be checked early.
- **ODBC** is a standard way for a program to talk to almost any DBMS. **JDBC** does this for Java.

> Q: Which one works for Java programs: ODBC or JDBC?
>
> **JDBC**.

## Quick revision

- FULL OUTER JOIN keeps unmatched rows of both tables.
- A condition in WHERE removes the NULL rows of a LEFT JOIN.
- `= ANY` is IN. `<> ALL` is NOT IN.
- NOT IN with a NULL gives no rows.
- A view is a virtual table.
- WITH makes a temporary result for one query.
- Cursor: DECLARE, OPEN, FETCH, CLOSE.
- A function must return a value.
