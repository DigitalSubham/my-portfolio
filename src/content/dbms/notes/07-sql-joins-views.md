# SQL Joins, Subqueries, Views & Database Objects

Data is kept in many tables. Joins and subqueries bring it together. We use these tables:

```text
EMP                            DEPT
eid | name  | dno  | sal       dno | dname | loc
1   | Asha  | 10   | 30000     10  | HR    | Patna
2   | Ravi  | 20   | 40000     20  | Sales | Gaya
3   | Meena | 10   | 50000     30  | IT    | Patna
4   | Amit  | 20   | 35000
5   | Sohan | NULL | 20000
```

Sohan has no department. IT has no employee.

## Types of SQL joins

| Join | What it gives | Rows here |
|---|---|---|
| INNER JOIN | Only matching rows | 4 |
| LEFT JOIN | All left rows + matches | 5 (Sohan with NULL) |
| RIGHT JOIN | All right rows + matches | 5 (IT with NULL) |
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

```sql
SELECT s.name, m.name AS manager
FROM staff s JOIN staff m ON s.mgr = m.sid;
```

A person whose mgr is NULL will not appear. Use LEFT JOIN to keep them.

## ON and WHERE in an outer join

This is a favourite exam trap.

- A condition in **ON** decides what matches. Unmatched left rows still **stay**, with NULL.
- A condition in **WHERE** runs after the join. It **removes** rows, including the NULL ones.

```sql
SELECT e.name, d.dname FROM emp e LEFT JOIN dept d
  ON e.dno = d.dno AND d.loc = 'Patna';     -- 5 rows, all employees stay

SELECT e.name, d.dname FROM emp e LEFT JOIN dept d
  ON e.dno = d.dno WHERE d.loc = 'Patna';   -- 2 rows: Asha and Meena
```

**Find rows without a match:** departments with no employees.

```sql
SELECT d.dname FROM dept d LEFT JOIN emp e ON d.dno = e.dno
WHERE e.eid IS NULL;      -- IT
```

## Subqueries

A subquery is a query inside another query.

| Type | Returns | Use with |
|---|---|---|
| Single-row | One value | `=`, `>`, `<` |
| Multi-row | Many values | `IN`, `ANY`, `ALL` |
| Correlated | Depends on the outer row | Often with `EXISTS` |

**Single-row:** who earns more than the average? The average is 35000.

```sql
SELECT name FROM emp WHERE sal > (SELECT AVG(sal) FROM emp);   -- Ravi, Meena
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

If the subquery gives no rows, `> ALL` is **TRUE** for everyone, and `> ANY` is **FALSE**.

If the list has a NULL, `> ALL` is never TRUE, so the query gives **no rows**.

**Subquery in FROM (derived table):** the result of a subquery is used like a table. Give it a name.

```sql
SELECT MAX(total) FROM (SELECT dno, SUM(sal) AS total FROM emp GROUP BY dno) t;   -- 80000
```

> **The NOT IN trap:** `WHERE dno NOT IN (SELECT dno FROM emp)` gives **no rows** here. The list has a NULL (Sohan), so the answer is UNKNOWN for IT. Use **NOT EXISTS**, or add `WHERE dno IS NOT NULL` inside.

## Correlated subquery and EXISTS

A **normal** subquery runs once. A **correlated** subquery uses a column of the outer query, so logically it runs **once for each outer row**.

**Who earns more than the average of their own department?**

```sql
SELECT name FROM emp e
WHERE sal > (SELECT AVG(sal) FROM emp WHERE dno = e.dno);   -- Ravi, Meena
```

**EXISTS** checks only whether the subquery gives **at least one row**. It does not look at the values. So `SELECT 1`, `SELECT *` and even `SELECT NULL` work the same. An aggregate without GROUP BY, such as `SELECT MAX(sal)`, always gives one row, so EXISTS is always TRUE with it.

```sql
SELECT dname FROM dept d
WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.dno = d.dno);   -- IT
```

**"For all" in SQL** uses NOT EXISTS twice. Students who took all courses = students for whom there is **no** course that they did **not** take.

```sql
SELECT s.sname FROM student s
WHERE NOT EXISTS (
  SELECT 1 FROM course c
  WHERE NOT EXISTS (
    SELECT 1 FROM takes t WHERE t.sid = s.sid AND t.cid = c.cid));
```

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

## Views

A view is a **saved query** that works like a table. It is also called a **virtual table**.

```sql
CREATE VIEW hr_emp AS SELECT eid, name FROM emp WHERE dno = 10;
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

## WITH clause (CTE)

WITH makes a **temporary named result** for one query. It is called a Common Table Expression.

```sql
WITH avg_sal AS (SELECT dno, AVG(sal) AS a FROM emp GROUP BY dno)
SELECT * FROM avg_sal WHERE a > 37000;
```

It exists **only while that one statement runs**.

**Recursive CTE:** it uses itself again and again until no new rows come.

```sql
WITH RECURSIVE n(x) AS (
  SELECT 1
  UNION ALL
  SELECT x + 1 FROM n WHERE x < 5
)
SELECT SUM(x) FROM n;    -- 1+2+3+4+5 = 15
```

## Index, sequence and synonym

| Object | Work |
|---|---|
| Index | Finds rows **faster**, like the index of a book. It slows insert and update, and uses extra space |
| Sequence | Makes unique numbers automatically |
| Synonym | Another name for a table or view (Oracle) |

**Auto numbers:** `SEQUENCE` in Oracle, `AUTO_INCREMENT` in MySQL, `IDENTITY` in SQL Server.

## Triggers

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

## Procedures and functions

| Procedure | Function |
|---|---|
| Need not return a value | **Must** return a value |
| Called as a statement | Can be used inside an expression or query |
| Used to do work | Used to calculate something |

Both are stored in the database and called by name.

## Cursor

A cursor reads the result of a query **one row at a time**.

Steps: **DECLARE → OPEN → FETCH → CLOSE**

| Attribute | Meaning |
|---|---|
| %FOUND | The last fetch got a row |
| %NOTFOUND | The last fetch got no row |
| %ROWCOUNT | Rows fetched so far |
| %ISOPEN | Is the cursor open? |

- An **implicit** cursor is made by Oracle for normal statements.
- An **explicit** cursor is made by the programmer.

## Embedded and dynamic SQL

- **Embedded SQL:** SQL written inside a language like C. A program variable is written with a colon: `:sal`.
- **Dynamic SQL:** the SQL text is built while the program is **running**. It is checked at run time.
- **Static SQL:** the SQL is fixed when the program is written, so it can be checked early.
- **ODBC** is a standard way for a program to talk to almost any DBMS. **JDBC** does this for Java.

## Quick revision

- FULL OUTER JOIN keeps unmatched rows of both tables.
- A condition in WHERE removes the NULL rows of a LEFT JOIN.
- `= ANY` is IN. `<> ALL` is NOT IN.
- NOT IN with a NULL gives no rows.
- A view is a virtual table.
- WITH makes a temporary result for one query.
- Cursor: DECLARE, OPEN, FETCH, CLOSE.
- A function must return a value.
