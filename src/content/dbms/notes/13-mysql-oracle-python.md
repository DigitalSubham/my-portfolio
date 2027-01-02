# MySQL, Oracle, SQL Server & Python–SQL Connectivity

**Our story.** The school app is almost ready. One programmer uses MySQL, another knows Oracle, and a third writes Python. The ideas are the same, but the commands are a little different. The exam loves these small differences.

SQL is a standard, but each DBMS has its own extra commands. This topic covers the ones asked in exams.

## MySQL: database commands

![The server has the databases school, library and hostel. USE school opens one of them, which has the tables student and fees.](img/mysql-tree.svg)

| Work | Command |
|---|---|
| Show all databases | `SHOW DATABASES;` or `SHOW SCHEMAS;` |
| Create a database | `CREATE DATABASE school;` |
| Open a database | `USE school;` |
| See which database is open | `SELECT DATABASE();` |
| Show its tables | `SHOW TABLES;` |
| Show a table's structure | `DESC student;`, `DESCRIBE student;` or `EXPLAIN student;` |
| Show the CREATE statement | `SHOW CREATE TABLE student;` |
| Delete a database | `DROP DATABASE school;` |

> **Exam trap:** `SHOW DATABASES` gives the **list**. `SELECT DATABASE()` gives only the **current** one.

`SHOW COLUMNS FROM student` also shows the structure. `SELECT * FROM student` shows the **data**, not the structure.

> Q: Which command shows the list of all databases, and which shows the one in use?
>
> `SHOW DATABASES;` and `SELECT DATABASE();`

> Q: Does DESC student show the rows?
>
> **No.** It shows the structure. `SELECT * FROM student` shows the rows.

## MySQL: ALTER TABLE

![MODIFY keeps the name and changes only the type. CHANGE gives a new name and a type.](img/modify-change.svg)

| Work | Command |
|---|---|
| Add a column | `ALTER TABLE student ADD city VARCHAR(20);` |
| Change only the type | `ALTER TABLE student MODIFY name VARCHAR(30);` |
| Change the name **and** type | `ALTER TABLE student CHANGE name sname VARCHAR(30);` |
| Change only the name (MySQL 8) | `ALTER TABLE student RENAME COLUMN name TO sname;` |
| Remove a column | `ALTER TABLE student DROP COLUMN city;` |
| Add a primary key | `ALTER TABLE student ADD PRIMARY KEY (roll);` |
| Remove the primary key | `ALTER TABLE student DROP PRIMARY KEY;` |

- **MODIFY** cannot rename a column. **CHANGE** needs the old name, the new name and the type.
- `ALTER COLUMN name VARCHAR(30)` is SQL Server style. It does **not** work in MySQL.

> Q: We want to rename a column and change its type. MODIFY or CHANGE?
>
> **CHANGE.**

## AUTO_INCREMENT

It gives 1, 2, 3… automatically.

```sql
CREATE TABLE item (id INT AUTO_INCREMENT PRIMARY KEY, iname VARCHAR(20));
INSERT INTO item (iname) VALUES ('Pen');        -- id 1
INSERT INTO item VALUES (10, 'Book');           -- id 10
INSERT INTO item (iname) VALUES ('Bag');        -- id 11
```

The next number is always **largest used + 1**.

![Pen gets 1, Book is given 10 by us, and Bag gets 11.](img/auto-increment.svg)

Inserting NULL in this column also gives the next number. Deleted numbers are normally not used again.

> Q: The largest id is 25. A new row is added without an id. What does it get?
>
> **26.**

## MySQL data types

| Type | Point to remember |
|---|---|
| CHAR(n) | n can be up to **255**. Spaces at the end are removed when reading |
| VARCHAR(n) | Keeps spaces at the end. Can be much longer, up to 65,535 bytes in a row |
| DATE | `'YYYY-MM-DD'` |
| DATETIME | Date and time |
| TIMESTAMP | Changes with the time zone; range is 1970 to 2038 |
| YEAR, TIME | Year only, time only |
| INT, DECIMAL, FLOAT | Numbers |

*Example:* store `'RAM  '` (two spaces at the end) in CHAR(10) and VARCHAR(10). LENGTH gives **3** and **5**.

> Q: In which type are spaces at the end removed when reading: CHAR or VARCHAR?
>
> **CHAR.**

## MySQL number functions

| Function | Result |
|---|---|
| `MOD(17, 5)` | 2 |
| `MOD(-17, 5)` | **-2** (the sign comes from the **first** number) |
| `MOD(17, -5)` | **2** |
| `ROUND(1458.65, -2)` | 1500 |
| `TRUNCATE(1458.65, -2)` | 1400 |
| `TRUNCATE(8.99, 0)` | 8 |
| `POW(2, 3)` | 8 |
| `SQRT(64)` | 8 |

TRUNCATE(number, places) is a function. TRUNCATE TABLE is a command that removes all rows.

> Q: In MySQL, find MOD(-10, 3) and TRUNCATE(7.89, 1).
>
> **-1** (the sign of the first number) and **7.8**.

## MySQL text functions

![Counting from the end of INFORMATICS, minus 5 is A. Taking three letters gives ATI.](img/substr-negative.svg)

| Function | Result |
|---|---|
| `UCASE('ram')`, `LCASE('RAM')` | RAM, ram |
| `MID('informatics', 3, 4)` | form |
| `SUBSTR('INFORMATICS', -5, 3)` | **ATI** (negative counts from the end) |
| `LEFT('COMPUTER', 3)` | COM |
| `RIGHT('COMPUTER', 3)` | TER |
| `INSTR('COMPUTER', 'PUT')` | 4 |
| `CONCAT('Roll-', 5)` | Roll-5 |
| `CONCAT('Roll-', 5, NULL)` | **NULL** |
| `TRIM(LEADING '*' FROM '**Ram**')` | Ram** |

MID, SUBSTR and SUBSTRING do the same work in MySQL.

*Working of SUBSTR('INFORMATICS', -5, 3):* the last five letters are A T I C S. Take three: **ATI**.

> Q: Find RIGHT('PATNA', 2) and MID('PATNA', 2, 3).
>
> **NA** and **ATN**.

> Q: Find CONCAT('A', NULL, 'B') in MySQL.
>
> **NULL.**

## MySQL date functions

| Function | Gives |
|---|---|
| `CURDATE()` | Today's date |
| `NOW()` | Date and time when the **statement started** |
| `SYSDATE()` | Date and time at that **exact moment** |
| `YEAR(d)`, `MONTH(d)`, `DAY(d)` | Parts as numbers |
| `MONTHNAME('2024-08-15')` | August |
| `DAYNAME('2024-08-15')` | Thursday |
| `DAYOFWEEK(d)` | 1 = Sunday … 7 = Saturday |

In one statement, `NOW(), SLEEP(2), NOW()` shows the **same** time twice. SYSDATE would show a 2-second difference.

> Q: Which one gives only the date: NOW() or CURDATE()?
>
> **CURDATE().**

## Python with MySQL: the steps

**Problem:** the marks are in MySQL, and the program is in Python. How do the two talk? Think of a phone call: dial, talk, listen, hang up.

![Import, connect, make a cursor, execute, fetch or commit, close.](img/python-steps.svg)

1. Import the connector.
2. Connect to the database.
3. Make a cursor.
4. Execute the query.
5. Fetch the rows, or commit the changes.
6. Close the connection.

```python
import mysql.connector

mycon = mysql.connector.connect(
    host="localhost", user="root", password="tiger", database="school")

if mycon.is_connected():
    cur = mycon.cursor()
    cur.execute("SELECT * FROM student")
    for row in cur.fetchall():
        print(row)

mycon.close()
```

- The password can be given as `password=` or `passwd=`. `pwd=` is wrong.
- `mycon.is_connected()` tells whether the connection is working.

> Q: Which object runs the query: the connection or the cursor?
>
> The **cursor**, with `cur.execute()`.

## Fetching rows

| Method | Returns |
|---|---|
| `fetchone()` | The next row as a **tuple**, or **None** if no row is left |
| `fetchmany(n)` | The next n rows as a **list of tuples** |
| `fetchall()` | All **remaining** rows as a **list of tuples** |
| `cur.rowcount` | Number of rows fetched or changed |

The cursor moves **forward**. Rows already fetched do not come again.

*Example with 5 rows:*

```python
a = cur.fetchone()      # row 1
b = cur.fetchmany(2)    # rows 2 and 3
c = cur.fetchall()      # rows 4 and 5
print(len(b), len(c))   # 2 2
```

![fetchone takes row 1, fetchmany(2) takes rows 2 and 3, and fetchall takes rows 4 and 5. The cursor never goes back.](img/fetch-rows.svg)

`fetchall()` gives an **empty list** if nothing is left.

For a normal cursor, `rowcount` after SELECT counts only the rows **fetched so far**. After two `fetchone()` calls it is 2, even if the table has 5 rows.

`row[0]` is the first column. Column numbers in Python start from **0**.

> Q: The result has 4 rows. We call fetchone() and then fetchall(). How many rows are in the second answer?
>
> **3**, the remaining rows.

> Q: No row is left. What do fetchone() and fetchall() give?
>
> fetchone gives **None**. fetchall gives an **empty list**.

## Sending values safely

```python
cur.execute("SELECT * FROM student WHERE marks > %s AND name = %s", (60, "Ravi"))
```

- Use **%s** for every value, even for numbers.
- Do not put quotes around %s.
- For one value, write a comma: `(60,)`.
- This protects against SQL injection.

> Q: What is wrong in cur.execute(q, (60))?
>
> The comma is missing. Write `(60,)` to make a tuple.

## Saving changes from Python

**Problem:** the program adds 5 marks and shows no error. Next day the old marks are back. Why?

![Python makes the change, but it only waits. commit() saves it. Closing without commit loses it.](img/commit-python.svg)

```python
cur.execute("UPDATE student SET marks = marks + 5 WHERE roll = %s", (3,))
print(cur.rowcount)     # rows changed
mycon.commit()          # save
```

- INSERT, UPDATE and DELETE need **`commit()`**. Without it, the change is lost when the connection closes.
- The same connection can see its own change before commit.
- `mycon.rollback()` cancels changes that are not committed.
- SELECT does not need commit.

> Q: Does SELECT need commit()?
>
> **No.** Only INSERT, UPDATE and DELETE do.

## Oracle functions

| Function | Meaning |
|---|---|
| `NVL(a, b)` | b if a is NULL |
| `NVL2(a, b, c)` | b if a is **not** NULL, c if it is NULL |
| `DECODE(x, 1, 'One', 2, 'Two', 'Other')` | Works like if-else |
| `TO_CHAR`, `TO_DATE`, `TO_NUMBER` | Change the type |
| `SYSDATE` | Current date and time |

*Example:* Sal = 30000 and Comm = NULL.

- Sal + Comm = NULL
- Sal + NVL(Comm, 0) = **30000**
- NVL2(Comm, Sal + Comm, Sal) = **30000**

If DECODE has no match, it gives the last value (the default). Without a default, it gives NULL. Special point: DECODE treats NULL as equal to NULL.

> Q: Comm is NULL. Find NVL(Comm, 0) and NVL2(Comm, 1, 2).
>
> NVL = **0**. NVL2 = **2**.

> Q: Find DECODE(5, 1, 'One', 2, 'Two').
>
> **NULL.** There is no match and no default.

## Oracle pseudocolumns and sequences

| Name | Meaning |
|---|---|
| ROWID | The **address** of a row. Fastest way to reach it |
| ROWNUM | A number given to rows as they are picked: 1, 2, 3… |
| `seq.NEXTVAL` | Gives the **next** number of a sequence |
| `seq.CURRVAL` | Gives the **current** number again |

- `WHERE ROWNUM = 2` gives **no rows**. The first row must get number 1, it fails the test, and so number 2 never comes.
- `WHERE ROWNUM <= 2` works.
- Use NEXTVAL at least once in the session before CURRVAL.
- A number taken from a sequence is **not returned** by ROLLBACK, so gaps can come.

![The first row gets number 1, fails the test 1 = 2 and is thrown away. The next row gets number 1 again.](img/rownum.svg)

![100 is saved, 110 is rolled back, and the next number is 120.](img/sequence-gap.svg)

```sql
CREATE SEQUENCE roll_seq START WITH 100 INCREMENT BY 10;
INSERT INTO stu VALUES (roll_seq.NEXTVAL, 'Asha');   -- 100
INSERT INTO stu VALUES (roll_seq.NEXTVAL, 'Ravi');   -- 110
```

> Q: Does WHERE ROWNUM > 1 give any rows?
>
> **No**, for the same reason: the first row always fails.

## Oracle PL/SQL

![A block has DECLARE (optional), BEGIN (required), EXCEPTION (optional) and END.](img/plsql-block.svg)

PL/SQL = SQL + programming (variables, if, loops).

```sql
DECLARE
  v_sal emp.sal%TYPE;
BEGIN
  SELECT sal INTO v_sal FROM emp WHERE eid = 1;
  DBMS_OUTPUT.PUT_LINE(v_sal);
EXCEPTION
  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('No such employee');
END;
```

| Part | Needed? |
|---|---|
| DECLARE | Optional |
| **BEGIN … END** | **Required** |
| EXCEPTION | Optional |

- **%TYPE:** the variable takes the type of a column.
- **%ROWTYPE:** the variable holds a whole row.
- `:=` gives a value. `=` only compares.

`SELECT … INTO` must return **exactly one row**:

| Rows found | Error |
|---|---|
| 0 | NO_DATA_FOUND |
| More than 1 | TOO_MANY_ROWS |

> Q: SELECT … INTO finds 3 rows. Which error comes?
>
> **TOO_MANY_ROWS.**

> Q: Which one holds a whole row: %TYPE or %ROWTYPE?
>
> **%ROWTYPE.**

## SQL Server

**System databases**

| Database | Work |
|---|---|
| master | Server-level information |
| model | Template for every new database |
| msdb | Scheduled jobs and alerts |
| tempdb | **Temporary** objects; made again at every restart |

**Fixed server roles**

| Role | Can do |
|---|---|
| sysadmin | Everything |
| dbcreator | Create, alter, drop and restore **any database** |
| securityadmin | Manage logins |
| serveradmin | Change server settings |

**IDENTITY(start, step)** gives automatic numbers. `IDENTITY(100, 5)` gives 100, 105, **110**.

**Indexes:**

- **Clustered:** table rows are stored in this order. Only **one** for a table.
- **Nonclustered:** a separate structure. There can be **many** (up to 999).
- A primary key makes a clustered index by default, if the table does not already have one.

![Clustered: the rows themselves are kept in order of Roll. Nonclustered: a separate sorted list of names points to the rows.](img/clustered.svg)

**T-SQL points:**

- Variables start with `@`: `DECLARE @x INT = 5;`
- `TOP 3` gives the first 3 rows.
- `GETDATE()` gives the current date and time.
- `#temp` is a temporary table.
- **GO** is not a T-SQL statement. It is a signal to the tool to send the batch. It does **not** commit.

> Q: IDENTITY(10, 10). What is the third number?
>
> **30**: 10, 20, 30.

> Q: How many clustered indexes can a table have?
>
> Only **one**.

> Q: Which system database is made again at every restart?
>
> **tempdb.**

## Same work in different systems

| Work | MySQL | Oracle | SQL Server |
|---|---|---|---|
| First 3 rows | LIMIT 3 | FETCH FIRST 3 ROWS ONLY | TOP 3 |
| Auto number | AUTO_INCREMENT | SEQUENCE | IDENTITY |
| Replace NULL | IFNULL | NVL | ISNULL |
| Join text | CONCAT() | `\|\|` | `+` |
| Current date and time | NOW() | SYSDATE | GETDATE() |
| Change a type | MODIFY | MODIFY | ALTER COLUMN |

`COALESCE` works in all three.

> Q: Which function for replacing NULL works in MySQL, Oracle and SQL Server?
>
> **COALESCE.**

## Quick revision

- USE opens a database. DESC shows the structure.
- MODIFY = type. CHANGE = name and type.
- MOD takes the sign of the first number in MySQL.
- CONCAT with NULL gives NULL in MySQL.
- fetchone gives a tuple, fetchall gives a list of tuples.
- INSERT, UPDATE and DELETE in Python need commit().
- ROWNUM = 2 gives no rows.
- tempdb is made again at every restart.
