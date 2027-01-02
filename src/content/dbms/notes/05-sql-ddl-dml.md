# SQL: DDL, DML, DCL, TCL & Data Types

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

## Types of SQL commands

| Type | Commands | Work |
|---|---|---|
| DDL | CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT | Structure |
| DML | INSERT, UPDATE, DELETE, MERGE | Data |
| DQL | SELECT | Reading data (many books put it in DML) |
| DCL | GRANT, REVOKE | Rights |
| TCL | COMMIT, ROLLBACK, SAVEPOINT | Transactions |

> **Exam traps:** TRUNCATE is **DDL**, not DML. MERGE is **DML**.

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

## DDL: ALTER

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

## DELETE, TRUNCATE and DROP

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

## DML: INSERT

```sql
INSERT INTO student VALUES (1, 'Ravi', 85);
INSERT INTO student (name, roll) VALUES ('Meena', 2);
INSERT INTO student VALUES (3, 'Amit', 70), (4, 'Sita', 90);
INSERT INTO topper SELECT * FROM student WHERE marks > 80;
```

If you leave out a column, it gets its **DEFAULT** value. If there is no default, it gets **NULL**.

## DML: UPDATE

```sql
UPDATE emp SET sal = sal + 1000 WHERE dept = 'IT';
```

- Without WHERE, **every row** is changed.
- All right-hand sides use the **old** values. In standard SQL, `SET a = b, b = a` swaps the two columns. MySQL is an exception: it works from left to right.

## DML: MERGE

MERGE updates a row if it exists, and inserts it if it does not. This is also called **upsert**.

```sql
MERGE INTO stock s
USING newstock n ON (s.item = n.item)
WHEN MATCHED THEN UPDATE SET s.qty = s.qty + n.qty
WHEN NOT MATCHED THEN INSERT (item, qty) VALUES (n.item, n.qty);
```

If stock has P1 = 10 and P2 = 5, and newstock has P2 = 7 and P3 = 4, the result is P1 = 10, P2 = **12**, P3 = **4**.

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

**Understanding NUMBER(5,2):** 5 digits in total, with 2 after the decimal point. So 3 digits are left before the point.

| Value | Result in NUMBER(5,2) |
|---|---|
| 999.99 | Stored. This is the largest value |
| 123.456 | Stored as 123.46, because it is rounded |
| 1000 | **Error**, because 4 digits are needed before the point |

> **Exam trap:** CLOB is for text. BLOB, RAW and BFILE are for binary data.

## Constraints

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

## DCL: GRANT and REVOKE

```sql
GRANT SELECT, INSERT ON emp TO ravi;
REVOKE INSERT ON emp FROM ravi;
GRANT SELECT ON emp TO ravi WITH GRANT OPTION;
```

- Remember: GRANT … **TO**, REVOKE … **FROM**.
- **WITH GRANT OPTION** lets Ravi give that right to others.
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

## Catalog, schema and table

Objects are arranged as **catalog → schema → table**. The top level has **catalogs**, and each catalog has **schemas**. The full name is `catalog.schema.table`.

## TCL: COMMIT, ROLLBACK and SAVEPOINT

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

## Quick revision

- SEQUEL was the first name of SQL.
- TRUNCATE is DDL. MERGE is DML.
- Only DELETE can use WHERE.
- NUMBER(5,2) holds up to 999.99.
- NOT NULL is the only column-level-only constraint.
- SAVEPOINT does not end a transaction. COMMIT and ROLLBACK do.
- db_accessadmin adds or removes users.
