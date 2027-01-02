# ER & EER Model

**Our story.** Sunrise School wants a database. Before making any table, Imran draws the school on paper: who is there, and how they are connected. This drawing is the **Entity-Relationship (ER) model**. **Peter Chen** proposed it in 1976.

![STUDENT with RollNo, Name, Phone and Age is joined to COURSE with CID and Title by the ENROLLS relationship, which has Marks.](img/school-er.svg)

Rectangles are **things**, ellipses are their **details** and the diamond is the **connection**.

## Entity and entity set

- An **entity** is one real thing we store data about: the student Ravi.
- An **entity set** is a group of the same kind of entities: all students.
- An **entity type** is the description: STUDENT with RollNo, Name and City.

> Q: Is "all teachers of the school" an entity or an entity set?
>
> An **entity set**. One teacher is an entity.

## Types of attributes

**Problem:** Imran makes one box for Phone. But Meena's family has three numbers. And should Age be stored, when it changes every year?

Not all attributes are the same:

![Name has parts First and Last, Phone has a double ellipse, and Age is found from DOB.](img/attribute-types.svg)

| Type | Meaning | Example |
|---|---|---|
| Simple (atomic) | Cannot be divided further | Gender |
| Composite | Can be divided into parts | Name → FirstName, LastName |
| Single-valued | Only one value | Date of birth |
| Multivalued | Can have many values | Phone numbers, languages known |
| Stored | Saved in the database | Date of birth |
| Derived | Calculated from another value | Age, from date of birth |
| Key | Identifies an entity | RollNo |
| Descriptive | Belongs to a relationship | Marks or Grade in ENROLLS |
| Complex | Composite and multivalued together | Many degrees, each with college and year |

**Writing a complex attribute:** braces `{ }` mean multivalued and brackets `( )` mean composite. Example: `{Degrees(College, Year)}`.

**NULL** is used when a value does not apply, is missing, or is not known. It does not mean zero.

> Q: What type is each: Phone, Age, Name (first + last)?
>
> Phone is **multivalued**, Age is **derived** and Name is **composite**.

## Symbols in Chen's notation

![The Chen symbols: rectangle, double rectangle, ellipse, double ellipse, dashed ellipse, underlined names, diamond, double diamond, single line and double line.](img/er-symbols.svg)

| Symbol | Meaning |
|---|---|
| Rectangle | Entity set |
| **Double** rectangle | Weak entity set |
| Ellipse | Attribute |
| **Double** ellipse | Multivalued attribute |
| **Dashed** ellipse | Derived attribute |
| Underlined name | Key attribute |
| Dashed underline | Partial key |
| Diamond | Relationship |
| **Double** diamond | Identifying relationship |
| Double line | Total participation |

> **Memory tip:** double rectangle and double diamond go together, because both are about weak entities. A dashed ellipse means the value is not really stored.

> Q: Without looking up: what do a double ellipse and a dashed ellipse mean?
>
> Double = **multivalued** (many values, so two lines). Dashed = **derived**.

## Strong and weak entities

**Problem:** Ravi's guardian is Sunita. Another student's guardian is also Sunita. Which Sunita should the school call?

The name alone is not enough. We must say "the Sunita **of roll number 1**".

![STUDENT is joined to the weak entity GUARDIAN by a double diamond. GUARDIAN has a double rectangle, a double line and a partial key GName.](img/weak-entity.svg)

- A **strong entity** has its own key. STUDENT has RollNo.
- A **weak entity** does not have enough attributes to form its own key. It depends on an **owner** entity. GUARDIAN depends on STUDENT.
- `GName` is the **partial key**, also called the **discriminator**. It separates the weak entities of the **same owner**.
- The relationship joining a weak entity to its owner is the **identifying relationship**. It is usually 1:N, with the owner on the 1 side.
- A weak entity always has **total participation** in it, because it cannot exist without an owner.

Primary key of GUARDIAN = owner's key + partial key = **{RollNo, GName}**.

**In the exam** you will mostly see this same idea as EMPLOYEE and DEPENDENT. There the key is **{EmpID, DepName}**.

> **Exam trap:** every weak entity depends on its owner for existence. But total participation alone does not make an entity weak. A loan must belong to a customer, yet LOAN is strong because it has its own loan number.

> Q: Student 1 has guardians Sunita and Mohan. Student 2 has guardian Sunita. How many rows are in GUARDIAN, and can GName be the primary key?
>
> **3 rows.** GName cannot be the key, because Sunita comes twice. {RollNo, GName} is different in every row.

## Relationship and its degree

A **relationship** connects entities: STUDENT **enrols in** COURSE. **Degree** is the number of entity sets that take part.

![Unary: TEACHER guides TEACHER. Binary: STUDENT enrols in COURSE. Ternary: TEACHER, CLASS and COURSE.](img/degree.svg)

| Degree | Name | School example | Exam example |
|---|---|---|---|
| 1 | Unary or **recursive** | A senior teacher guides another teacher | An employee supervises another employee |
| 2 | Binary | A student enrols in a course | An employee works in a department |
| 3 | Ternary | A teacher teaches a course to a class | A supplier supplies a part to a project |

In a recursive relationship, the same entity set plays two **roles**. In PREREQUISITE, one course plays "course" and the other plays "prerequisite".

**Problem:** Ravi got 85 in Maths. Is 85 written with Ravi or with Maths?

With neither. Ravi has other marks in other courses, and Maths has other students. So Marks stays on the **relationship**.

- In M:N, the attribute must **stay with the relationship**.
- In 1:N, it can move to the **N side**.
- In 1:1, it can move to either side.

> Q: One class has many students (1:N). The relationship has an attribute JoinDate. Where can it move?
>
> To **STUDENT**, the N side. Each student has only one class, so only one JoinDate.

## Cardinality ratio

It tells how many entities can be linked.

![1:1 links one teacher to one class, 1:N links one class to many students, M:N links many students to many courses.](img/cardinality.svg)

| Ratio | Example |
|---|---|
| 1:1 | One principal heads one school |
| 1:N | One class has many students |
| N:1 | Many students are in one class |
| M:N | Students take many courses, and courses have many students |

**Maximum number of links:** let STUDENT have 5 entities and COURSE have 3.

- M:N gives 5 × 3 = **15**.
- When each student can take only one course, the maximum is **5**.
- 1:1 gives the smaller number, **3**.

> Q: There are 6 students and 4 courses. What is the maximum number of links in M:N and in 1:1?
>
> M:N = 6 × 4 = **24**. 1:1 = the smaller number = **4**.

## Participation

**Problem:** every class must have a class teacher. Must every teacher be a class teacher?

![TEACHER has a single line because some teachers have no class. CLASS has a double line because every class has a class teacher.](img/participation.svg)

- **Total (double line):** every entity must take part. Every CLASS has a class teacher. Every loan has a customer.
- **Partial (single line):** some entities may not take part. Some teachers have no class. Some customers have no loan.

**(min, max) notation** writes both together:

- (1, 1) means exactly one.
- (0, N) means zero or many, so participation is partial.
- (1, N) means at least one, so participation is total.

**Shortcut:** min = 0 is partial. Min of 1 or more is total.

In the Elmasri–Navathe style, the pair is written next to the entity it describes. So (1,1) on the EMPLOYEE side of WORKS_FOR means each employee works for exactly one department. (4,N) on the DEPARTMENT side means each department has at least 4 employees.

**Crow's-foot notation**

![Crow's-foot symbols for exactly one, zero or one, one or many, and zero or many.](img/crows-foot.svg)

Read the two marks separately: circle = zero, bar = one, crow's foot = many.

> Q: STUDENT has (0,3) with SPORT. Is participation total or partial, and what does 3 mean?
>
> **Partial**, because min is 0. One student can join at most 3 sports.

## Converting an ER diagram to tables

**Problem:** the drawing is ready, but a DBMS stores only tables. How many tables will Imran need?

| ER part | What to do |
|---|---|
| Strong entity | Make one table |
| Composite attribute | Store only its simple parts |
| Derived attribute | Usually do not store it |
| Multivalued attribute | Make a **separate table** with the owner's key |
| Weak entity | Make one table with owner's key + partial key. No extra table for its identifying relationship |
| M:N relationship | Make a **separate table** with both keys |
| 1:N relationship | Put the key of the 1 side as a foreign key on the **N side** |
| 1:1 relationship | Put a foreign key on the side with **total participation** |
| Ternary relationship | Make a separate table with three keys |

![STUDENT and COURSE are joined by a third table, ENROLLS, with Roll, CID and Marks.](img/mn-to-tables.svg)

**1:N.** One class has many students. Put `ClassNo` in STUDENT. In the exam: put `DeptNo` in EMPLOYEE.

**1:1.** Every class has a class teacher, but many teachers have no class. Put the teacher's ID in **CLASS**, so there are no empty (NULL) places. In the exam: put the manager's `EmpID` in DEPARTMENT.

**Count the tables.** STUDENT has a multivalued Phone. STUDENT and COURSE are M:N. CLASS and STUDENT are 1:N.

1. STUDENT
2. STUDENT_PHONE (multivalued)
3. COURSE
4. ENROLLS (M:N)
5. CLASS

The 1:N relationship needs no table. Total = **5 tables**.

> Q: Now add the weak entity GUARDIAN to this design. How many tables?
>
> **6.** GUARDIAN gets one table. Its identifying relationship gets none.

> Q: STUDENT has RollNo, Name (FirstName, LastName), DOB, derived Age and multivalued Phone. How many columns are in the STUDENT table?
>
> **4**: RollNo, FirstName, LastName, DOB. Age is not stored. Phone goes to a second table.

**Minimum tables for two entities:**

| Relationship | Minimum tables |
|---|---|
| M:N | 3 |
| 1:N | 2 |
| 1:1, partial on both sides | 2 |
| 1:1, total on at least one side | 1 |

> **Why 1?** When participation is total on one side, every entity there has a partner. The two entity sets can be stored together in one table.

## EER model

**Problem:** students and teachers both have an ID and a name. Should Imran write these attributes twice?

No. Put the common part in PERSON. Let STUDENT and TEACHER take it from there. This is **EER (Enhanced ER)**. It adds superclass, subclass and inheritance.

![PERSON with PID and Name is above STUDENT and TEACHER. Going down is specialization and going up is generalization.](img/specialization.svg)

- **Specialization** is top-down. We divide one entity into special groups. ACCOUNT → SAVINGS and CURRENT.
- **Generalization** is bottom-up. We combine similar entities into one. CAR and TRUCK → VEHICLE.
- **Inheritance:** a subclass gets all attributes **and relationships** of its superclass. STUDENT gets PID and Name from PERSON, and adds its own CGPA.

> Q: Imran first made BUS and VAN, and then joined them into VEHICLE. Which process is this?
>
> **Generalization.** It went from the bottom up.

### Two constraints on specialization

| Constraint | Choice 1 | Choice 2 |
|---|---|---|
| Can an entity be in two subclasses? | **Disjoint:** only one | **Overlapping:** more than one |
| Must it be in a subclass? | **Total:** yes | **Partial:** not needed |

These are independent, so there are 2 × 2 = **4 combinations**.

![Disjoint: savings and current are separate circles. Overlapping: one person can be both staff and student.](img/disjoint-overlap.svg)

> Q: Every account must be savings or current, but not both. Which two constraints?
>
> **Disjoint and total.**

> Q: A teaching assistant is an employee and a student at the same time. Which constraint allows this?
>
> **Overlapping.**

### Shared subclass and category

| Term | Meaning | Example |
|---|---|---|
| Shared subclass | Belongs to **all** its superclasses and inherits from all | ENGINEERING_MANAGER is an engineer **and** a manager |
| Category (union type) | Belongs to **one** of several different superclasses | OWNER is a person **or** a bank **or** a company |

**Remember:** shared = **and**. Category = **or**.

### Aggregation

**Problem:** a teacher guides a student on a science project. The school wants to evaluate that **whole guidance**, not only the teacher or the student. But in the ER model, a relationship cannot be connected directly to another relationship.

![A dashed box around TEACHER, GUIDES, STUDENT and PROJECT is joined to EVALUATION through JUDGED.](img/aggregation.svg)

**Aggregation** treats a relationship as one higher-level entity, so that it can join another relationship.

> Q: Why can we not join GUIDES directly to JUDGED?
>
> Both are relationships. A relationship can connect only to entities, so we first make GUIDES a higher-level entity.

## Quick revision

- Weak entity key = owner's key + partial key.
- Double ellipse is multivalued. Dashed ellipse is derived.
- M:N always needs a separate table.
- In 1:N, the foreign key goes on the N side.
- Specialization is top-down, generalization is bottom-up.
- Specialization has 4 constraint combinations.
