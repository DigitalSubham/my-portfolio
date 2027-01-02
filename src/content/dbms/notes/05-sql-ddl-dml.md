# SQL: DDL, DML, DCL, TCL & Data Types

**Our story.** The design is ready. Imran sits at the computer and types his first commands: make the tables, add the students, correct the mistakes, and give Mr. Das the right to use them.

SQL (Structured Query Language) is the language used to talk to a relational database.

## SQL basics

- IBM first made it in the **System R** project. Its first name was **SEQUEL**.
- It is **declarative**: you say what you want, and the DBMS decides how to get it.
- Keywords are not case-sensitive. `SELECT` and `select` are the same.
- But text values can be case-sensitive: in Oracle and PostgreSQL, 'Ravi' and 'ravi' are different.

| SQL part | Relational algebra |
|---|---|
| WHERE | Selection (σ) |
| SELECT list | Projection (π) |
| FROM with many tables | Cartesian product (×) |

> Q: In Oracle, does WHERE name = 'ravi' find 'Ravi'?
>
> **No.** Keywords are not case-sensitive, but text values are.

## Types of SQL commands

![Five families: DDL for structure, DML for data, DQL for reading, DCL for rights and TCL for saving or cancelling.](img/sql-families.svg)

| Type | Commands | Work |
|---|---|---|
| DDL | CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT | Structure |
| DML | INSERT, UPDATE, DELETE, MERGE | Data |
| DQL | SELECT | Reading data (many books put it in DML) |
| DCL | GRANT, REVOKE | Rights |
| TCL | COMMIT, ROLLBACK, SAVEPOINT | Transactions |

> **Exam traps:** TRUNCATE is **DDL**, not DML. MERGE is **DML**.

> Q: Which family: TRUNCATE, MERGE, GRANT, ROLLBACK?
>
> TRUNCATE = **DDL**, MERGE = **DML**, GRANT = **DCL**, ROLLBACK = **TCL**.

## DDL: CREATE

```sql
CREATE TABLE student (
  roll  INT PRIMARY KEY,
  name  VARCHAR(20) NOT NULL,
  marks INT
);
```

**Copy a table:**

```sql
CREATE TABLE emp_copy AS SELECT * FROM emp;
```

**Copy only the structure** by using a condition that is never true:

```sql
CREATE TABLE emp_empty AS SELECT * FROM emp WHERE 1 = 2;
```

> Q: What does CREATE TABLE x AS SELECT * FROM emp WHERE 1 = 2 copy?
>
> Only the **structure**. The condition is never true, so no row is copied.

## DDL: ALTER

**Problem:** the school forgot the phone column. Must Imran make the table again?

ALTER changes the structure of a table that already exists.

| Work | Statement |
|---|---|
| Add a column | `ALTER TABLE student ADD phone VARCHAR(10);` |
| Remove a column | `ALTER TABLE student DROP COLUMN phone;` |
| Change type in Oracle, MySQL | `ALTER TABLE emp MODIFY sal DECIMAL(10,2);` |
| Change type in SQL Server | `ALTER TABLE emp ALTER COLUMN sal DECIMAL(10,2);` |
| Change type in PostgreSQL | `ALTER TABLE emp ALTER COLUMN sal TYPE DECIMAL(10,2);` |
| Add a constraint | `ALTER TABLE emp ADD CONSTRAINT chk_sal CHECK (sal > 0);` |
| Remove a constraint | `ALTER TABLE emp DROP CONSTRAINT chk_sal;` |

> **Do not mix them:** **ALTER** changes the structure. **UPDATE** changes the data.

> Q: ALTER or UPDATE? (1) Add a column. (2) Change Ravi's marks.
>
> (1) **ALTER**, (2) **UPDATE**.

## DDL: RENAME and COMMENT

In Oracle:

```sql
RENAME emp TO employee;
ALTER TABLE emp RENAME TO employee;
COMMENT ON COLUMN emp.sal IS 'Monthly salary in rupees';
```

The first two lines do the same work, so use only one. A comment is stored in the **data dictionary**.

## DDL commits by itself in Oracle

In Oracle, every DDL statement **commits automatically**, before and after it runs.

```sql
INSERT INTO t VALUES (101);
CREATE TABLE x (a INT);   -- this commits the insert
ROLLBACK;                 -- too late, row 101 stays
```

MySQL also commits automatically at DDL. PostgreSQL does **not**; there, most DDL can be rolled back.

> Q: In Oracle: INSERT a row, then CREATE a table, then ROLLBACK. Is the row still there?
>
> **Yes.** The CREATE already saved it.

## DELETE, TRUNCATE and DROP

**Problem:** Mr. Das wants to clear last year's list. One wrong word, and the whole table will vanish. Which word is safe?

![After DELETE, chosen rows are gone. After TRUNCATE, only the empty table is left. After DROP, nothing is left.](img/delete-truncate-drop.svg)

| Point | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Type | DML | DDL | DDL |
| Removes | Selected rows or all rows | All rows | The whole table |
| WHERE allowed | **Yes** | No | No |
| Table remains | Yes | Yes | **No** |
| Can roll back (Oracle) | Yes | No | No |
| Fires DELETE triggers | Yes | No | No |
| Speed | Slower | Faster | Fast |

Think of a notebook:

- **DELETE** rubs out the lines you choose.
- **TRUNCATE** rubs out everything, but the notebook remains.
- **DROP** throws the notebook away.

After `DROP TABLE emp`, the query `SELECT * FROM emp` gives an **error**. After DELETE or TRUNCATE, it gives an empty table.

`DELETE FROM teaches;` is the correct way to remove all rows. `DELETE TABLE` and `DELETE * FROM` are not standard.

> Q: Which one can remove only class 9 students?
>
> **DELETE**, because only DELETE can use WHERE.

> Q: After TRUNCATE TABLE emp, what does SELECT * FROM emp show?
>
> An **empty table**, not an error.

## DML: INSERT

```sql
INSERT INTO student VALUES (1, 'Ravi', 85);
INSERT INTO student (name, roll) VALUES ('Meena', 2);
INSERT INTO student VALUES (3, 'Amit', 70), (4, 'Sita', 90);
INSERT INTO topper SELECT * FROM student WHERE marks > 80;
```

If you leave out a column, it gets its **DEFAULT** value. If there is no default, it gets **NULL**.

> Q: INSERT INTO student (name, roll) VALUES ('Meena', 2). What is in marks?
>
> **NULL**, because marks has no default value.

## DML: UPDATE

**Problem:** the Maths teachers get 1000 more. Imran forgets WHERE. What happens?

```sql
UPDATE emp SET sal = sal + 1000 WHERE dept = 'Maths';
```

- Without WHERE, **every row** is changed.
- All right-hand sides use the **old** values. In standard SQL, `SET a = b, b = a` swaps the two columns. MySQL is an exception: it works from left to right.

> Q: a = 1 and b = 2. After SET a = b, b = a in standard SQL, what are they?
>
> a = **2**, b = **1**. Both sides use the old values.

## DML: MERGE

**Problem:** new books reach the library. Some titles are already in stock, some are new. Can one command handle both?

![P2 is in both tables, so its quantity becomes 12. P3 is new, so it is inserted with 4.](img/merge.svg)

MERGE updates a row if it exists, and inserts it if it does not. This is also called **upsert**.

```sql
MERGE INTO stock s
USING newstock n ON (s.item = n.item)
WHEN MATCHED THEN UPDATE SET s.qty = s.qty + n.qty
WHEN NOT MATCHED THEN INSERT (item, qty) VALUES (n.item, n.qty);
```

If stock has P1 = 10 and P2 = 5, and newstock has P2 = 7 and P3 = 4, the result is P1 = 10, P2 = **12**, P3 = **4**.

> Q: Is MERGE a DDL or a DML command?
>
> **DML**, because it changes data.

## Data types

| Type | Stores | Note |
|---|---|---|
| INT | Whole numbers | |
| DECIMAL(p,s) / NUMERIC(p,s) | **Exact** numbers | Best for money |
| FLOAT, REAL | Approximate numbers | Small rounding errors |
| CHAR(n) | Fixed-length text | Short values are filled with spaces |
| VARCHAR(n), VARCHAR2(n) | Variable-length text | Uses only the space needed |
| DATE | A date | Oracle's DATE also has time up to seconds |
| TIMESTAMP | Date, time and **fractions of a second** | |
| CLOB | Very large **text** | Character data |
| BLOB | Large **binary** data | Images, audio |
| RAW | Small binary data in Oracle | Was the TRE answer for unstructured data |

**CHAR and VARCHAR2:** storing 'RAM' in CHAR(10) uses **10** characters. In VARCHAR2(10) it uses **3**. If the text is longer than the limit, Oracle gives an **error**. It does not cut the text.

![CHAR(10) uses 10 places for RAM. VARCHAR2(10) uses only 3.](img/char-varchar.svg)

![NUMBER(5,2) has 3 digits before the point and 2 after it. The largest value is 999.99.](img/number-5-2.svg)

**Understanding NUMBER(5,2):** 5 digits in total, with 2 after the decimal point. So 3 digits are left before the point.

| Value | Result in NUMBER(5,2) |
|---|---|
| 999.99 | Stored. This is the largest value |
| 123.456 | Stored as 123.46, because it is rounded |
| 1000 | **Error**, because 4 digits are needed before the point |

> **Exam trap:** CLOB is for text. BLOB, RAW and BFILE are for binary data.

> Q: What is the largest value in NUMBER(4,1)?
>
> **999.9**: 4 digits in total, 1 after the point.

> Q: Which type for a student's photo, and which for a very long essay?
>
> Photo = **BLOB**. Essay = **CLOB**.

## Constraints

**Problem:** Mr. Das types age −5, and then the same roll number twice. Who will stop him at midnight?

![The first row is saved. The repeated roll number breaks the primary key and age −5 breaks the CHECK.](img/constraints-gate.svg)

| Constraint | Meaning |
|---|---|
| NOT NULL | A value is required |
| UNIQUE | No repeated values |
| PRIMARY KEY | Unique + not null |
| FOREIGN KEY | Must exist in the parent table |
| CHECK | Must satisfy a condition |
| DEFAULT | Used when no value is given |

UNION is **not** a constraint. It joins the results of two queries.

**Column level and table level**

```sql
CREATE TABLE result (
  roll    INT NOT NULL,             -- column level
  subject VARCHAR(20),
  marks   INT CHECK (marks >= 0),
  PRIMARY KEY (roll, subject)       -- table level
);
```

- A composite key must be written at **table level**.
- **NOT NULL** can be written only at **column level**.
- Writing PRIMARY KEY next to two columns is an error, because a table has only one primary key.

**CHECK and NULL:** a CHECK rejects a row only when the condition is **FALSE**. If age is NULL, then `CHECK (age >= 18)` is UNKNOWN, so the row is **accepted**.

> Q: CHECK (age >= 18) is set. We insert age = NULL. Is the row accepted?
>
> **Yes.** The condition is UNKNOWN. CHECK rejects only FALSE.

> Q: Can NOT NULL be written at table level?
>
> **No**, only at column level.

## DCL: GRANT and REVOKE

**Problem:** Mr. Das should see the fees but not delete them.

![Imran gives SELECT to Mr. Das, who passes it to a new clerk.](img/grant-chain.svg)

```sql
GRANT SELECT, INSERT ON emp TO das;
REVOKE INSERT ON emp FROM das;
GRANT SELECT ON emp TO das WITH GRANT OPTION;
```

- Remember: GRANT … **TO**, REVOKE … **FROM**.
- **WITH GRANT OPTION** lets Mr. Das give that right to others.
- A **role** is a named group of rights. Give the role to many users instead of repeating the same GRANT.

**SQL Server fixed database roles**

| Role | Can do |
|---|---|
| db_owner | Everything in the database |
| db_accessadmin | **Add or remove user access** |
| db_securityadmin | Manage roles and permissions |
| db_ddladmin | Run DDL commands |
| db_datareader | Read all user tables |
| db_datawriter | Insert, update and delete in all user tables |
| db_backupoperator | Back up the database |

**sysadmin** is a **server** role, not a database role.

> Q: What lets a user pass a right to others?
>
> **WITH GRANT OPTION**.

> Q: Which SQL Server role adds or removes user access?
>
> **db_accessadmin**.

## Catalog, schema and table

![One catalog has the schemas exam and fees, and each schema has its own tables.](img/catalog-tree.svg)

Objects are arranged as **catalog → schema → table**. The top level has **catalogs**, and each catalog has **schemas**. The full name is `catalog.schema.table`.

> Q: In library.main.book, which part is the schema?
>
> **main**. The order is catalog, schema, table.

## TCL: COMMIT, ROLLBACK and SAVEPOINT

**Problem:** Imran made five changes. The last two are wrong. Must he cancel all five?

![Insert 3, savepoint s1, insert 4, savepoint s2, delete 1. Rolling back to s1 cancels everything after s1.](img/savepoint.svg)

| Command | Work |
|---|---|
| COMMIT | Saves the changes permanently and ends the transaction |
| ROLLBACK | Cancels the changes and ends the transaction |
| SAVEPOINT s1 | Marks a point inside the transaction |
| ROLLBACK TO s1 | Cancels only the work done **after** s1. The transaction **continues** |
| RELEASE SAVEPOINT s1 | Removes only the marker. It saves nothing and cancels nothing |

**Worked example.** The table already has committed rows 1 and 2.

```sql
INSERT INTO t VALUES (3);
SAVEPOINT s1;
INSERT INTO t VALUES (4);
SAVEPOINT s2;
DELETE FROM t WHERE id = 1;
ROLLBACK TO s1;
COMMIT;
```

`ROLLBACK TO s1` cancels the insert of 4 and the delete of 1. The final rows are **1, 2, 3**. Savepoint s2 is also gone, because it was made after s1.

> Q: Does ROLLBACK TO s1 end the transaction?
>
> **No.** It continues. Only COMMIT or a full ROLLBACK ends it.

## Quick revision

- SEQUEL was the first name of SQL.
- TRUNCATE is DDL. MERGE is DML.
- Only DELETE can use WHERE.
- NUMBER(5,2) holds up to 999.99.
- NOT NULL is the only column-level-only constraint.
- SAVEPOINT does not end a transaction. COMMIT and ROLLBACK do.
- db_accessadmin adds or removes users.
