# SQL Queries, Operators & Functions

**Our story.** The data is safe in tables. Now the questions begin. "Who earns the most? How many teachers are in each department?" The principal asks, and Imran answers with SELECT.

This topic is about reading data with SELECT. We use the school's staff table for most examples:

```text
EMP
EmpID | Name  | Dept  | Salary | Bonus
1     | Arun  | Maths | 50000  | 10
2     | Nisha | Music | 30000  | 20
3     | Amit  | Maths | 60000  | NULL
4     | Sita  | Music | 40000  | 30
5     | Pooja | Sport | 35000  | NULL
```

## Order of a SELECT query

**You write:** SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY

**The DBMS runs:** **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY**

![The order is FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.](img/select-order.svg)

This one order explains many exam questions:

- A column alias made in SELECT **cannot** be used in WHERE, because WHERE runs first.
- The alias **can** be used in ORDER BY, because ORDER BY runs last.
- An aggregate like AVG cannot be used in WHERE, because groups are not made yet.

```sql
SELECT Name, Salary * 12 AS Annual FROM EMP WHERE Annual > 500000;       -- error
SELECT Name, Salary * 12 AS Annual FROM EMP WHERE Salary * 12 > 500000;  -- correct
```

> Q: Why can ORDER BY use an alias, but WHERE cannot?
>
> WHERE runs **before** SELECT makes the alias. ORDER BY runs **after** it.

## SELECT, DISTINCT and alias

- `SELECT ALL` keeps duplicates. This is the **default**.
- `SELECT DISTINCT Dept` gives Maths, Music, Sport.
- `SELECT DISTINCT Dept, City` removes a row only when the **whole pair** repeats.
- An alias can be written with or without AS: `Name AS EmpName` or `Name EmpName`. Use double quotes if it has a space: `Name AS "Emp Name"`.
- The column used in WHERE need not appear in SELECT.

> Q: What is the default: SELECT ALL or SELECT DISTINCT?
>
> **SELECT ALL.** Duplicates are kept.

## WHERE and logical operators

Order of working: **NOT first, then AND, then OR**.

```sql
WHERE Dept = 'Maths' OR Dept = 'Music' AND Salary > 35000
```

This means: Maths (any salary), **or** Music with salary above 35000. The result is Arun, Amit and Sita. Use brackets when you want OR first.

![The Music and salary conditions are joined by AND first. Then OR adds all of Maths.](img/and-before-or.svg)

"Not equal to" is `<>` in standard SQL. `!=` also works in most systems.

**De Morgan's rules:**

- NOT (A AND B) = NOT A OR NOT B
- NOT (A OR B) = NOT A AND NOT B

> Q: Write NOT (A OR B) in another way.
>
> **NOT A AND NOT B.**

## BETWEEN and IN

- `Salary BETWEEN 30000 AND 50000` **includes both ends**. It means `>= 30000 AND <= 50000`.
- The smaller value must come first. `BETWEEN 50000 AND 30000` gives **no rows**.
- `Dept IN ('Music', 'Sport')` means `Dept = 'Music' OR Dept = 'Sport'`.

> **Trap with NOT IN:** if the list has a NULL, `NOT IN` gives **no rows**, because the comparison with NULL is UNKNOWN.

> Q: Does BETWEEN 30000 AND 50000 include 50000?
>
> **Yes.** Both ends are included.

> Q: City NOT IN ('Gaya', NULL). How many rows come?
>
> **None**, because of the NULL in the list.

## LIKE

**Problem:** the principal remembers only that the second letter of the name is "a".

![In the pattern _a%, the first place is any one letter, the second is a, and the rest can be anything.](img/like-pattern.svg)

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

> Q: Which names match '%a_': Ravi, Meena, Kamal?
>
> Only **Kamal**. Its second-last letter is a.

> Q: What does LIKE '___' find?
>
> Text with **exactly 3** characters.

## Finding NULL

Write `Bonus IS NULL` or `Bonus IS NOT NULL`. `Bonus = NULL` never finds anything.

`WHERE City <> 'Patna'` also misses rows where City is NULL.

> Q: How do we find teachers who have no bonus value?
>
> `WHERE Bonus IS NULL`. Writing `= NULL` finds nothing.

## ORDER BY

- The default is **ASC** (smallest first). Use DESC for largest first.
- `ORDER BY Dept, Salary DESC` sorts by Dept (A to Z). Inside the same Dept, higher salary comes first.
- `ORDER BY 2` sorts by the second column in the SELECT list.
- NULLs come **last** in Oracle and PostgreSQL, and **first** in MySQL and SQL Server (for ascending order).

> Q: ORDER BY Salary, without ASC or DESC. Who comes first?
>
> The **lowest** salary. ASC is the default.

## Aggregate functions

**Problem:** two teachers have no bonus value. Should the average be divided by 5 or by 3?

![Three bonus values, 10, 20 and 30, and two NULLs. The sum is 60 and the average is 20.](img/count-null.svg)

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

> Q: Values are 10, NULL, 20. Find COUNT(*), COUNT(x) and AVG(x).
>
> COUNT(*) = **3**, COUNT(x) = **2**, AVG(x) = 30 ÷ 2 = **15**.

> Q: No row matches. What do COUNT(*) and SUM(Salary) give?
>
> COUNT = **0**, SUM = **NULL**.

## GROUP BY

It makes one group for each different value, and gives **one row per group**.

```sql
SELECT Dept, COUNT(*), AVG(Salary) FROM EMP GROUP BY Dept;
```

![Five staff rows become three groups, with one row for each department.](img/group-by.svg)

```text
Maths | 2 | 55000
Music | 2 | 35000
Sport | 1 | 35000
```

**Golden rule:** every column in SELECT must be **inside an aggregate** or **in GROUP BY**.

```sql
SELECT Dept, Name, MAX(Salary) FROM EMP GROUP BY Dept;   -- wrong: Name is neither
```

- All NULL values form **one** group.
- GROUP BY does not promise sorted output. Use ORDER BY for that.

> Q: A table has 50 rows and 4 different departments. How many rows does GROUP BY Dept give?
>
> **4**, one for each group.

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

Step 1: WHERE removes Nisha. Step 2: the groups are Maths 2, Music 1, Sport 1. Step 3: HAVING keeps only **Maths | 2**.

![5 rows become 4 after WHERE, then 3 groups, then 1 group after HAVING.](img/where-having.svg)

> HAVING without GROUP BY treats the whole table as one group.

> Q: WHERE or HAVING? (1) Salary above 30000. (2) Departments with more than 5 teachers.
>
> (1) **WHERE**, (2) **HAVING**, because it needs COUNT.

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

![On the number line, CEIL moves right and FLOOR moves left, also for negative numbers.](img/ceil-floor.svg)

> Q: Find ROUND(786.45, -1) and TRUNC(786.45, -1).
>
> ROUND = **790**, TRUNC = **780**.

> Q: Find CEIL(-7.8) and FLOOR(-7.2).
>
> CEIL = **-7**, FLOOR = **-8**.

## String functions (Oracle)

Positions start from **1**, not 0.

![In DATABASE, start at the third letter and take four: TABA.](img/substr.svg)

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

> Q: Find SUBSTR('COMPUTER', 4, 3) and INSTR('COMPUTER', 'P').
>
> **PUT** and **4**.

> Q: Find LPAD('7', 3, '0').
>
> **007**.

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

> Q: COALESCE(NULL, NULL, 5, 8) gives?
>
> **5**, the first value that is not NULL.

> Q: NULLIF(4, 4) gives?
>
> **NULL**, because both are equal.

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

![Salaries are sorted from high to low. OFFSET 1 skips Amit, and LIMIT 2 takes Arun and Sita.](img/limit-offset.svg)

> **Oracle trap:** `WHERE ROWNUM <= 3 ORDER BY Salary DESC` is wrong for the top 3. ROWNUM is given **before** sorting, so you get any 3 rows, and then they are sorted.

> Q: In MySQL, what does LIMIT 5, 10 mean?
>
> Skip **5** rows, then take **10**.

## Quick revision

- Runs as FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
- NOT, then AND, then OR.
- BETWEEN includes both ends.
- `%` is many characters, `_` is one.
- Aggregates ignore NULL, except COUNT(*).
- WHERE is for rows, HAVING is for groups.
- ROUND(65.726, -1) = 70.
- ASC is the default order.
