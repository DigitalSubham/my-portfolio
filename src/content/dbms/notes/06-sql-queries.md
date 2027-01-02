# SQL Queries, Operators & Functions

This topic is about reading data with SELECT. We use this table for most examples:

```text
EMP
EmpID | Name  | Dept  | Salary | Bonus
1     | Ravi  | IT    | 50000  | 10
2     | Meena | HR    | 30000  | 20
3     | Amit  | IT    | 60000  | NULL
4     | Sita  | HR    | 40000  | 30
5     | Pooja | SALES | 35000  | NULL
```

## Order of a SELECT query

**You write:** SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY

**The DBMS runs:** **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY**

This one order explains many exam questions:

- A column alias made in SELECT **cannot** be used in WHERE, because WHERE runs first.
- The alias **can** be used in ORDER BY, because ORDER BY runs last.
- An aggregate like AVG cannot be used in WHERE, because groups are not made yet.

```sql
SELECT Name, Salary * 12 AS Annual FROM EMP WHERE Annual > 500000;       -- error
SELECT Name, Salary * 12 AS Annual FROM EMP WHERE Salary * 12 > 500000;  -- correct
```

## SELECT, DISTINCT and alias

- `SELECT ALL` keeps duplicates. This is the **default**.
- `SELECT DISTINCT Dept` gives IT, HR, SALES.
- `SELECT DISTINCT Dept, City` removes a row only when the **whole pair** repeats.
- An alias can be written with or without AS: `Name AS EmpName` or `Name EmpName`. Use double quotes if it has a space: `Name AS "Emp Name"`.
- The column used in WHERE need not appear in SELECT.

## WHERE and logical operators

Order of working: **NOT first, then AND, then OR**.

```sql
WHERE Dept = 'IT' OR Dept = 'HR' AND Salary > 35000
```

This means: IT (any salary), **or** HR with salary above 35000. The result is Ravi, Amit and Sita. Use brackets when you want OR first.

"Not equal to" is `<>` in standard SQL. `!=` also works in most systems.

**De Morgan's rules:**

- NOT (A AND B) = NOT A OR NOT B
- NOT (A OR B) = NOT A AND NOT B

## BETWEEN and IN

- `Salary BETWEEN 30000 AND 50000` **includes both ends**. It means `>= 30000 AND <= 50000`.
- The smaller value must come first. `BETWEEN 50000 AND 30000` gives **no rows**.
- `Dept IN ('HR', 'SALES')` means `Dept = 'HR' OR Dept = 'SALES'`.

> **Trap with NOT IN:** if the list has a NULL, `NOT IN` gives **no rows**, because the comparison with NULL is UNKNOWN.

## LIKE

| Sign | Meaning |
|---|---|
| `%` | Any number of characters, even zero |
| `_` | Exactly **one** character |

| Pattern | Finds |
|---|---|
| `'A%'` | Starts with A |
| `'%a'` | Ends with a |
| `'%a%'` | Has a anywhere |
| `'_a%'` | Second letter is a |
| `'%a_'` | Second-last letter is a |
| `'____'` | Exactly 4 characters |

**To search for a real % sign**, use ESCAPE: `LIKE '%!%%' ESCAPE '!'`. Here `!%` means a real percent sign.

**Capital and small letters:** LIKE is case-sensitive in Oracle and PostgreSQL. It is usually not case-sensitive in MySQL.

## Finding NULL

Write `Bonus IS NULL` or `Bonus IS NOT NULL`. `Bonus = NULL` never finds anything.

`WHERE City <> 'Patna'` also misses rows where City is NULL.

## ORDER BY

- The default is **ASC** (smallest first). Use DESC for largest first.
- `ORDER BY Dept, Salary DESC` sorts by Dept (A to Z). Inside the same Dept, higher salary comes first.
- `ORDER BY 2` sorts by the second column in the SELECT list.
- NULLs come **last** in Oracle and PostgreSQL, and **first** in MySQL and SQL Server (for ascending order).

## Aggregate functions

They take many rows and give **one** answer. The five standard ones are **COUNT, SUM, AVG, MAX, MIN**.

| Query on EMP | Answer | Why |
|---|---|---|
| `COUNT(*)` | 5 | Counts rows |
| `COUNT(Bonus)` | 3 | Ignores NULL |
| `COUNT(DISTINCT Dept)` | 3 | Different values |
| `SUM(Bonus)` | 60 | Ignores NULL |
| `AVG(Bonus)` | **20** | 60 ÷ 3, not 60 ÷ 5 |

- Every aggregate **ignores NULL**, except `COUNT(*)`.
- If no row matches, COUNT gives **0**, but SUM, AVG, MAX and MIN give **NULL**.
- Without GROUP BY, an aggregate query still gives **one row**, even if no row matches.
- `SELECT DISTINCT City` shows NULL as one value. `COUNT(DISTINCT City)` does **not** count NULL.
- MAX and MIN also work on text and dates. SUM and AVG need numbers.
- UPPER and ROUND are not aggregates; they work on one row at a time. COMPUTE is not an aggregate function.

## GROUP BY

It makes one group for each different value, and gives **one row per group**.

```sql
SELECT Dept, COUNT(*), AVG(Salary) FROM EMP GROUP BY Dept;
```

```text
IT    | 2 | 55000
HR    | 2 | 35000
SALES | 1 | 35000
```

**Golden rule:** every column in SELECT must be **inside an aggregate** or **in GROUP BY**.

```sql
SELECT Dept, Name, MAX(Salary) FROM EMP GROUP BY Dept;   -- wrong: Name is neither
```

- All NULL values form **one** group.
- GROUP BY does not promise sorted output. Use ORDER BY for that.

## HAVING

| WHERE | HAVING |
|---|---|
| Filters **rows** | Filters **groups** |
| Runs before GROUP BY | Runs after GROUP BY |
| Cannot use aggregates | Can use aggregates |

```sql
SELECT Dept, COUNT(*) FROM EMP
WHERE Salary > 30000
GROUP BY Dept
HAVING COUNT(*) >= 2;
```

Step 1: WHERE removes Meena. Step 2: the groups are IT 2, HR 1, SALES 1. Step 3: HAVING keeps only **IT | 2**.

> HAVING without GROUP BY treats the whole table as one group.

## Number functions (Oracle)

| Function | Result | Note |
|---|---|---|
| `ROUND(65.726, 1)` | 65.7 | Round to 1 decimal place |
| `ROUND(65.726, -1)` | **70** | Round to the nearest 10 |
| `ROUND(1234.567, -2)` | 1200 | Round to the nearest 100 |
| `ROUND(-2.5)` | -3 | Half goes away from zero |
| `TRUNC(65.76, 1)` | 65.7 | Only cuts, never rounds |
| `CEIL(4.2)` | 5 | Next whole number up |
| `FLOOR(4.8)` | 4 | Next whole number down |
| `CEIL(-4.3)` | **-4** | Up means towards the right on the number line |
| `FLOOR(-4.3)` | **-5** | Down means towards the left |
| `MOD(17, 5)` | 2 | Remainder |
| `POWER(2, 3)` | 8 | 2 × 2 × 2 |
| `SQRT(16)` | 4 | Square root |

**How to read the second number in ROUND:** positive counts places to the right of the point. Negative counts places to the left.

## String functions (Oracle)

Positions start from **1**, not 0.

| Function | Result |
|---|---|
| `UPPER('ram')`, `LOWER('RAM')` | RAM, ram |
| `INITCAP('ram kumar')` | Ram Kumar |
| `LENGTH('RAM')` | 3 |
| `SUBSTR('DATABASE', 3, 4)` | **TABA** (start at 3, take 4) |
| `INSTR('BANANA', 'AN')` | 2 (first place found) |
| `REPLACE('BANANA', 'AN', 'X')` | BXXA |
| `LPAD('42', 5, '0')` | 00042 |
| `RPAD('42', 5, '0')` | 42000 |
| `TRIM('  SQL  ')` | SQL (both sides) |
| `LTRIM`, `RTRIM` | Left side only, right side only |
| `'A' \|\| 'B'` | AB (joins text) |

For `'  SQL  '` with two spaces on each side, LENGTH is 7. After TRIM it is **3**. After RTRIM it is **5**.

UCASE and MID are MySQL names. Standard SQL uses UPPER and SUBSTRING.

## NULL and CASE functions

| Function | Work |
|---|---|
| `NVL(Bonus, 0)` | Gives 0 if Bonus is NULL (Oracle) |
| `COALESCE(a, b, c)` | Gives the first value that is not NULL (standard SQL) |
| `NULLIF(a, b)` | Gives NULL if a = b, otherwise a |

`Salary + Bonus` is NULL if Bonus is NULL. So write `Salary + NVL(Bonus, 0)`.

**CASE works like if-else:**

```sql
SELECT Name,
  CASE WHEN Salary >= 50000 THEN 'High'
       WHEN Salary >= 35000 THEN 'Medium'
       ELSE 'Low'
  END AS Grade
FROM EMP;
```

- It stops at the **first** true condition.
- A NULL value makes each comparison UNKNOWN, so it goes to **ELSE**.
- Without ELSE, the result is NULL.

**DUAL** is Oracle's dummy table with **one row and one column**. It is used to test a function: `SELECT SYSDATE FROM DUAL;`

## Getting only the first few rows

| DBMS | How |
|---|---|
| MySQL, PostgreSQL | `ORDER BY Salary DESC LIMIT 3` |
| SQL Server | `SELECT TOP 3 Name FROM EMP ORDER BY Salary DESC` |
| SQL Server 2012 and later | `ORDER BY Salary DESC OFFSET 0 ROWS FETCH NEXT 3 ROWS ONLY` |
| Oracle 12c, PostgreSQL, standard | `ORDER BY Salary DESC FETCH FIRST 3 ROWS ONLY` |
| Older Oracle | Sort in a subquery, then `WHERE ROWNUM <= 3` outside |

- `LIMIT 2 OFFSET 1` skips 1 row and then gives 2 rows.
- In MySQL, `LIMIT 1, 2` means the same: skip 1, take 2.

> **Oracle trap:** `WHERE ROWNUM <= 3 ORDER BY Salary DESC` is wrong for the top 3. ROWNUM is given **before** sorting, so you get any 3 rows, and then they are sorted.

## Quick revision

- Runs as FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
- NOT, then AND, then OR.
- BETWEEN includes both ends.
- `%` is many characters, `_` is one.
- Aggregates ignore NULL, except COUNT(*).
- WHERE is for rows, HAVING is for groups.
- ROUND(65.726, -1) = 70.
- ASC is the default order.
