# DBMS Fundamentals & Architecture

This topic explains what a database is, why we use a DBMS, who uses it, and how it is arranged inside.

## Data, information and metadata

- **Data** is raw facts. Example: `85`, `Ravi`, `Patna`.
- **Information** is data that has been processed so that it means something. Example: "Ravi got 85 marks and came first."
- **Metadata** is data about data. Example: "The Marks column stores whole numbers."

| Item | Type |
|---|---|
| Ravi's marks are 85 | Data |
| A printed report card with total and rank | Information |
| Column RollNo has type INT | Metadata |
| The table STUDENT has 4 columns | Metadata |

The DBMS keeps metadata in the **data dictionary**, also called the **system catalog**.

> **Exam trap:** a student's marks are never metadata. Table names, column types and constraints are metadata.

## What is a database and a DBMS?

- A **database** is an organised collection of related data that can be easily accessed, managed and updated. It can hold text, numbers, images, audio and files.
- A **DBMS** (Database Management System) is the software that creates and manages databases. It sits **between the application programs and the database**.
- **Database system** = database + DBMS + application programs.

Examples of DBMS: MySQL, Oracle, SQL Server, PostgreSQL, DB2, MongoDB, MS Access. Google (a search engine), Java and Windows are not DBMSs.

A database environment has five parts: **hardware, software, data, people and procedures**. Procedures are the rules for using the system, such as when to take a backup.

## Problems with the old file system

Before the DBMS, each program kept its own files. This caused many problems.

| Problem | Simple example |
|---|---|
| Data redundancy | The same address is stored in two files |
| Data inconsistency | The address is changed in one file but not in the other |
| Difficulty in access | A new question needs a new program |
| Data isolation | Data is scattered in different files and formats |
| Integrity problem | The rule "balance must be at least 1000" is hidden in program code and is hard to change |
| Atomicity problem | The system crashes after money leaves account A but before it reaches account B |
| Concurrent access problem | Two clerks update the same balance together and one update is lost |
| Security problem | It is hard to show each user only some of the data |

> **Remember the pair:** the same data in many places is **redundancy**. When those copies do not match, it is **inconsistency**. Redundancy leads to inconsistency.

## Advantages and disadvantages of a DBMS

**Advantages:** controlled redundancy, consistent data, data sharing by many users, security, integrity rules, backup and recovery, and data independence.

**Disadvantages:** higher cost of hardware, software and training, more complexity, and a bigger effect when the system fails.

> **Exam trap:** a DBMS **controls** redundancy. It does not remove all of it. Some duplicate data, such as foreign keys, is needed.

A DBMS supports **many users** at once, so "single-user access only" is not a feature of a DBMS.

**When are ordinary files better?** When the application is small, simple, will not change, and does not need many users at the same time.

## Main functions of a DBMS

- Define the data (create tables and rules)
- Store, change and search the data
- Control access and keep data secure
- Handle many users at the same time
- Back up and recover the data

Compiling a C program or analysing program code is **not** a job of a DBMS.

## Parts inside a DBMS

A DBMS has two big parts: the **query processor** and the **storage manager**.

**Query processor**

| Part | Job |
|---|---|
| DDL interpreter | Reads DDL statements and records the definitions in the data dictionary |
| DML compiler | Translates DML queries into an evaluation plan; it also chooses the cheapest plan |
| Query evaluation engine | Runs the low-level instructions made by the DML compiler |

**Storage manager**

| Part | Job |
|---|---|
| Authorization and integrity manager | Checks user rights and integrity rules |
| Transaction manager | Keeps data correct after failures and during concurrent work |
| File manager | Manages disk space and file structures |
| Buffer manager | Brings data from disk into main memory and decides what to keep there |

The storage manager keeps these on disk: **data files**, the **data dictionary** and **indices**.

> **Exam trap:** the DDL interpreter belongs to the **query processor**, not the storage manager.

## Database users and the DBA

| User | What they do | Example |
|---|---|---|
| Naive user | Uses ready-made forms and apps | Booking a train ticket, using an ATM |
| Application programmer | Writes the programs | A developer making the booking app |
| Sophisticated user | Writes queries directly, without programs | An analyst writing SQL |
| DBA | Controls the whole database | Gives rights, takes backups |

**Duties of the DBA (Database Administrator):**

- Defines the schema
- Decides the storage structure and access method
- Changes the schema or physical organisation when needed
- Grants and revokes access rights
- Does regular maintenance, such as backup and checking performance

**DA and DBA are different.** The Data Administrator (DA) is a manager who decides **policy**, such as which data to keep. The DBA is the technical person who **carries it out**.

## Schema and instance

- **Schema** is the design of the database. It changes rarely. Example: `STUDENT(RollNo, Name, Marks)`.
- **Instance** is the data present at one moment. It changes whenever a row is added, changed or removed.

Think of a school form. The printed blank form is the schema. The filled details are the instance.

## Three-schema architecture

It is also called the **ANSI/SPARC architecture**. It separates what the user sees from how data is stored.

| Level | Other name | What it describes | How many |
|---|---|---|---|
| External | View level | The part of the data one user group sees | Many |
| Conceptual | Logical level | All tables, columns, relationships and rules | One |
| Internal | Physical level | Files, indexes and how data is stored on disk | One |

So a database with 5 user views has 5 external + 1 conceptual + 1 internal = **7 schemas**.

Actual data exists only at the **internal (physical) level**. The other levels are only descriptions.

**Mappings** connect the levels:

- **External/conceptual mapping** connects a view to the logical design.
- **Conceptual/internal mapping** connects the logical design to storage.

## Data independence

Data independence means we can change one level without changing the level above it.

| Type | What can change | What stays the same | Example |
|---|---|---|---|
| Physical | Internal schema | Conceptual schema | Add an index, move to an SSD, change heap file to hash file |
| Logical | Conceptual schema | External views and programs | Add a new column to a table |

- Physical independence uses the **conceptual/internal mapping**.
- Logical independence uses the **external/conceptual mapping**.

> **Exam point:** **logical** data independence is **harder** to achieve, because programs depend closely on the logical structure.

## Data models

A data model is a way to describe data and its relationships.

| Model | Structure | Key point |
|---|---|---|
| Hierarchical | Tree | Each child has only **one** parent. Example: IBM's IMS |
| Network | Graph | A child can have **many** parents. Uses set types with an owner and members. Example: IDS (the CODASYL DBTG standard) |
| Relational | Tables | Proposed by **E. F. Codd in 1970** |
| Entity-Relationship | Diagram | Used for design |
| Object-oriented | Objects | Data and methods together |
| Object-relational | Tables + objects | Adds new data types and inheritance to the relational model |
| Semi-structured | XML, JSON | Each record can have different fields |

Filing cabinets with folders inside folders are like the **hierarchical** model. "Sequential DBMS" is not a type of DBMS.

## Types of architecture

| Type | How it works | Example |
|---|---|---|
| 1-tier | User, program and database on one computer | MS Access on one PC |
| 2-tier | The client sends SQL directly to the database server | An office program on each clerk's PC |
| 3-tier | Client → application server → database server | A website or mobile app |

In 3-tier, the client shows only the screen. The **business logic** (the working rules) is on the **application server**. It is safer and supports more users.

**By location of data:**

- **Centralised:** all data at one site.
- **Distributed:** data at many connected sites, but it looks like one database to the user.

"Decentralized" was the option marked as *not* a type of database in TRE 2.

## DBMS languages

| Language | Full form | Use |
|---|---|---|
| DDL | Data Definition Language | Defines the structure |
| DML | Data Manipulation Language | Reads and changes data |
| DCL | Data Control Language | Gives and takes back rights |
| TCL | Transaction Control Language | Saves or cancels work |
| SDL | Storage Definition Language | Defines the **internal** schema |
| VDL | View Definition Language | Defines user **views** |

DML has two types:

- **Procedural:** you say **what** you want and **how** to get it. Example: relational algebra.
- **Declarative (non-procedural):** you say only **what** you want. Example: SQL.

## DBMS utilities

Utilities are helper programs for the DBA.

- **Loading:** brings old data files into the database
- **Backup:** makes a copy of the database
- **Reorganisation:** rearranges files for better speed
- **Performance monitoring:** shows how the database is used

"Process organization" is not a DBMS utility.

## Codd's rules

Codd gave rules to decide whether a DBMS is truly relational. They are called "12 rules", but they are numbered 0 to 12, so there are **13**.

| Rule | Name | Meaning |
|---|---|---|
| 0 | Foundation rule | It must manage data using only relational features |
| 1 | Information rule | All information is stored as values in tables |
| 2 | Guaranteed access | Every value can be reached by table name + primary key + column name |
| 3 | Treatment of NULL | Missing data is handled in one standard way |
| 4 | Online catalog | Metadata is also stored in tables |
| 5 | Comprehensive sub-language | One language must do everything, such as SQL |
| 6 | View updating | Views that can be updated in theory must be updatable |
| 7 | High-level insert, update, delete | Work on many rows at once |
| 8 | Physical data independence | Storage changes do not affect programs |
| 9 | Logical data independence | Safe table changes do not affect programs |
| 10 | Integrity independence | Rules are kept in the catalog, not in programs |
| 11 | Distribution independence | Users need not know where data is stored |
| 12 | Non-subversion | No low-level method can break the integrity rules |

## Quick revision

- Metadata is stored in the data dictionary.
- 5 views means 7 schemas.
- Many views, one conceptual schema, one internal schema.
- Logical independence is harder than physical.
- IMS is hierarchical. Codd gave the relational model in 1970.
- In 3-tier, business logic is on the application server.
- A schema changes rarely. An instance changes often.
