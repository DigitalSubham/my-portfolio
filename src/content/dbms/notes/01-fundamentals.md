# DBMS Fundamentals & Architecture

**Our story.** Sunrise School keeps everything in paper files. Ravi and Meena study there. Mr. Das works in the office. Imran is hired to move the school to a computer database. We will follow this one school in our examples.

## Problems with the old file system

**Problem:** Ravi moves to a new house and tells the bus office. Next month his fee letter goes to the **old** address. Why?

Because his address was written in three files, and only one was changed.

![On the left, the admission, fee and bus files each hold Ravi's address and do not match. On the right, all offices use one DBMS and the address is stored once.](img/files-vs-dbms.svg)

That is only one problem. The file system had eight:

| Problem | At Sunrise School |
|---|---|
| Data redundancy | The same address is stored in three files |
| Data inconsistency | The three addresses do not match |
| Difficulty in access | "Who lives near the station?" needs a new program |
| Data isolation | Data is scattered in files of different formats |
| Integrity problem | The rule "fee cannot be negative" is hidden in many programs and is hard to change |
| Atomicity problem | The computer stops after money leaves one account, before it reaches the other |
| Concurrent access problem | Two clerks change the same balance together and one change is lost |
| Security problem | It is hard to show each person only some of the data |

> **Remember the pair:** many copies = **redundancy**. Copies that do not match = **inconsistency**. The first leads to the second.

> Q: Names are stored in both the library file and the exam file, and they match. Is this redundancy or inconsistency?
>
> Only **redundancy**. It becomes inconsistency when the copies do not match.

> Q: The pass mark is written inside 20 programs. Changing it means changing all 20. Which problem is this?
>
> The **integrity problem**. In a DBMS, the rule is written once, as a constraint.

## Data, information and metadata

**Problem:** Mr. Das finds a paper with only `85` on it. Is it marks, a fee or a roll number?

- **Data** is raw facts: `85`, `Ravi`, `Patna`.
- **Information** is processed data that has meaning: "Ravi got 85 marks and came first."
- **Metadata** is data about data: "The Marks column stores whole numbers."

![Marks are raw data. After adding and ranking them, we get information: Ravi came first.](img/data-to-information.svg)

The DBMS keeps metadata in the **data dictionary**, also called the **system catalog**.

> **Exam trap:** a student's marks are never metadata. Table names, column types and constraints are metadata.

> Q: Data, information or metadata? (1) Column RollNo has type INT. (2) Ravi's marks are 85. (3) A report card with total and rank.
>
> (1) **Metadata**, (2) **data**, (3) **information**.

## What is a database and a DBMS?

Imran puts all the files in one place and adds software to look after them.

- A **database** is an organised collection of related data that can be easily accessed, managed and updated. It can hold text, numbers, images, audio and files.
- A **DBMS** (Database Management System) is the software that creates and manages databases. It sits **between the application programs and the database**.
- **Database system** = database + DBMS + application programs.

Examples of DBMS: MySQL, Oracle, SQL Server, PostgreSQL, DB2, SQLite, MongoDB, MS Access. Google (a search engine), Java and Windows are **not** DBMSs.

A database environment has five parts: **hardware, software, data, people and procedures**. Procedures are the rules for using it, such as when to take a backup.

**Jobs of a DBMS:**

- Define data (create tables and rules)
- Store, change and search data
- Control access and keep data secure
- Handle many users at the same time
- Back up and recover data

> Q: Is compiling a C program a job of a DBMS?
>
> **No.** A compiler does that. Analysing program code is also not a DBMS job.

## Advantages and disadvantages of a DBMS

**Problem:** the principal asks Imran, "Why should I pay for this?"

| Good | Bad |
|---|---|
| Controlled redundancy, consistent data | Higher cost of hardware, software and training |
| Many users can share data | More complex |
| Security and integrity rules | If it fails, everyone is affected |
| Backup and recovery | |
| Data independence | |

> **Exam trap:** a DBMS **controls** redundancy. It does not remove all of it. Some repeated data, such as foreign keys, is needed.

"Single-user access only" is not a feature of a DBMS. It supports **many users**.

> Q: A small shop has one user and a simple list that will not change. Does it need a DBMS?
>
> **No.** Ordinary files are better when the work is small, simple, fixed and has one user.

## Parts inside a DBMS

**Problem:** Imran types one line of SQL. Who reads it, and who brings the data from the disk?

![SQL goes to the query processor, then to the storage manager, then to the disk.](img/inside-dbms.svg)

**1. Query processor: understands the query**

| Part | Job |
|---|---|
| DDL interpreter | Reads DDL and records the definitions in the data dictionary |
| DML compiler | Turns a DML query into an evaluation plan and chooses the cheapest plan |
| Query evaluation engine | Runs the low-level instructions made by the DML compiler |

**2. Storage manager: looks after the disk**

| Part | Job |
|---|---|
| Authorization and integrity manager | Checks user rights and integrity rules |
| Transaction manager | Keeps data correct after failures and during concurrent work |
| File manager | Manages disk space and file structures |
| Buffer manager | Brings data from disk into main memory and decides what to keep there |

On the disk it keeps **data files**, the **data dictionary** and **indices**.

> Q: Is the DDL interpreter part of the storage manager?
>
> **No.** It belongs to the **query processor**. This is a common exam trap.

> Q: Which part brings data from disk into main memory?
>
> The **buffer manager**.

## Database users and the DBA

**Problem:** Ravi checks his result on a phone. Imran changes the tables. Should both have the same power?

| User | What they do | Example |
|---|---|---|
| Naive user | Uses ready-made forms and apps | Ravi checking his result, a person using an ATM |
| Application programmer | Writes the programs | The developer of the school app |
| Sophisticated user | Writes queries directly, without programs | An analyst writing SQL |
| DBA | Controls the whole database | Imran |

**Duties of the DBA (Database Administrator):**

- Defines the schema and changes it when needed
- Decides the storage structure and access method, and changes the physical organisation when needed
- Grants and revokes access rights
- Does regular maintenance: backup and checking performance

**DA and DBA are different.** The Data Administrator (DA) is a manager who decides **policy**, such as which data to keep. The DBA is the technical person who **carries it out**.

> Q: A passenger books a train ticket in an app. Which type of user?
>
> A **naive user**. The passenger only fills in a ready-made form.

## Schema and instance

**Problem:** a new student joins today. Did the database design change?

No. Think of the admission form. The **blank printed form** is the schema. The **filled details** are the instance.

![The schema is a blank table with only headings. The instance is the same table filled with today's rows.](img/schema-instance.svg)

- **Schema** is the design: `STUDENT(RollNo, Name, Marks)`. It changes **rarely**. Another name is **intension**.
- **Instance** is the data present at one moment. It changes **whenever a row changes**. Another name is **extension** or database state.

> Q: We add a new column Email to STUDENT. Does the schema or only the instance change?
>
> The **schema**, because the design has changed. Adding a new *row* changes only the instance.

## Three-schema architecture

**Problem:** the teacher needs marks, the fee clerk needs fees and a parent needs one child's result. Should each get a separate database?

No. Keep **one** database and give each person a different **view**.

![Many views at the external level, one conceptual level below, and one internal level at the bottom where the real data is stored.](img/three-schema.svg)

| Level | Other name | What it describes | How many |
|---|---|---|---|
| External | View level | The part of the data one user group sees | Many |
| Conceptual | Logical level | All tables, columns, relationships and rules | One |
| Internal | Physical level | Files, indexes and how data is stored on disk | One |

It is also called the **ANSI/SPARC architecture**. Actual data exists only at the **internal (physical) level**. The other levels are only descriptions.

> Q: A database has 5 user views. How many schemas does it have in total?
>
> 5 external + 1 conceptual + 1 internal = **7**.

## Data independence

**Problem:** Imran moves the database to a faster SSD. Must every school program be rewritten?

No. **Data independence** means we can change one level without changing the level above it.

| Type | What can change | What stays the same | Example | Mapping used |
|---|---|---|---|---|
| Physical | Internal schema | Conceptual schema | Add an index, move to an SSD, change heap file to hash file | Conceptual/internal |
| Logical | Conceptual schema | External views and programs | Add a new column to a table | External/conceptual |

> **Exam point:** **logical** data independence is **harder** to achieve, because programs depend closely on the logical structure.

> Q: Physical or logical? (1) Create an index on Marks. (2) Add a column Email.
>
> (1) **Physical**, (2) **logical**.

## Data models

**Problem:** in what shape should the school's data be kept: a tree, a graph or tables?

![Hierarchical model as a tree, network model as a graph, relational model as a table.](img/data-models.svg)

| Model | Structure | Key point |
|---|---|---|
| Hierarchical | Tree | Each child has only **one** parent. Example: IBM's IMS |
| Network | Graph | A child can have **many** parents. Uses set types with an owner and members. Example: IDS (the CODASYL DBTG standard) |
| Relational | Tables | Proposed by **E. F. Codd in 1970** |
| Entity-Relationship | Diagram | Used for design |
| Object-oriented | Objects | Data and methods together |
| Object-relational | Tables + objects | Adds new data types and inheritance to the relational model |
| Semi-structured | XML, JSON | Each record can have different fields |

> Q: A filing cabinet has folders inside folders. Which model is it like?
>
> **Hierarchical**, because it is a tree.

> Q: Which is not a type of DBMS: relational, network, sequential or hierarchical?
>
> **Sequential.**

## Types of architecture

**Problem:** parents open the school app at home. Should their phones talk directly to the database?

No. It is safer to keep a server in between.

![1-tier has everything on one computer, 2-tier has a client and a database server, 3-tier adds an application server in the middle.](img/tiers.svg)

| Type | How it works | Example |
|---|---|---|
| 1-tier | User, program and database on one computer | MS Access on one PC |
| 2-tier | The client sends SQL directly to the database server | An office program on each clerk's PC |
| 3-tier | Client → application server → database server | A website or mobile app |

In 3-tier, the client shows only the screen. The **business logic** (the working rules) is on the **application server**. It is safer and supports more users.

**By location of data:**

- **Centralised:** all data at one site.
- **Distributed:** data at many connected sites, but it looks like one database to the user.

![Centralised data is at one site used by all. Distributed data is at Patna, Gaya and Ara, connected together.](img/central-distributed.svg)

"Decentralized" was the option marked as *not* a type of database in TRE 2.

> Q: In 3-tier, where is the rule "late fee = Rs 50" kept?
>
> On the **application server**. It is business logic.

## DBMS languages

**Problem:** Imran creates tables, Mr. Das adds rows and the principal wants to control who sees what. Each job has its own type of command.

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

Telling an auto driver every turn is procedural. Saying only "station" is declarative.

> Q: Is SQL procedural or declarative?
>
> **Declarative.** You say what you want, and the DBMS finds how to get it.

## DBMS utilities

Utilities are helper programs for the DBA.

- **Loading:** brings old data files into the database
- **Backup:** makes a copy of the database
- **Reorganisation:** rearranges files for better speed
- **Performance monitoring:** shows how the database is used

> Q: On the first day, Imran must bring the old CSV files into the new tables. Which utility?
>
> The **loading** utility. ("Process organization" is not a DBMS utility.)

## Codd's rules

**Problem:** every company says, "Our DBMS is relational." How do we check?

Codd gave rules for this. They are called "12 rules", but they are numbered 0 to 12, so there are **13**.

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

> Q: To find Ravi's marks we give STUDENT, RollNo 1 and Marks. Which rule is this?
>
> Rule 2, **guaranteed access**.

> Q: A program uses a low-level method and adds a row that breaks the rules. Which rule is broken?
>
> Rule 12, **non-subversion**.

## Quick revision

- Metadata is stored in the data dictionary.
- 5 views means 7 schemas.
- Many views, one conceptual schema, one internal schema.
- Logical independence is harder than physical.
- IMS is hierarchical. Codd gave the relational model in 1970.
- In 3-tier, business logic is on the application server.
- A schema changes rarely. An instance changes often.
