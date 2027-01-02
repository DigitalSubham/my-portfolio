# ER & EER Model

The Entity-Relationship (ER) model is a drawing of the database made before creating tables. **Peter Chen** proposed it in 1976.

## Entity and entity set

- An **entity** is one real thing we store data about. Example: the student Ravi.
- An **entity set** is a group of the same kind of entities. Example: all students.
- An **entity type** is the description: STUDENT with RollNo, Name and City.

## Strong and weak entities

- A **strong entity** has its own key. Example: EMPLOYEE has EmpID.
- A **weak entity** does not have enough attributes to form its own key. It depends on an **owner** entity.

**Example:** DEPENDENT stores an employee's family members. Two employees can each have a child named Asha. So DepName alone cannot identify a dependent. We need the owner's key too.

Primary key of DEPENDENT = **{EmpID, DepName}**.

- `DepName` is the **partial key**, also called the **discriminator**. It separates the weak entities of the **same owner**.
- The relationship joining a weak entity to its owner is the **identifying relationship**.
- A weak entity always has **total participation** in it, because it cannot exist without an owner.

> **Exam trap:** every weak entity depends on its owner for existence. But total participation alone does not make an entity weak. A loan must belong to a customer, yet LOAN is strong because it has its own loan number.

## Types of attributes

| Type | Meaning | Example |
|---|---|---|
| Simple (atomic) | Cannot be divided further | Age, Gender |
| Composite | Can be divided into parts | Name → FirstName, LastName |
| Single-valued | Only one value | Date of birth |
| Multivalued | Can have many values | Phone numbers, languages known |
| Stored | Saved in the database | Date of birth |
| Derived | Calculated from another value | Age, from date of birth |
| Key | Identifies an entity | RollNo |
| Descriptive | Belongs to a relationship | Grade in ENROLLS |
| Complex | Composite and multivalued together | Many degrees, each with college and year |

**Writing a complex attribute:** braces `{ }` mean multivalued and brackets `( )` mean composite. Example: `{Degrees(College, Year)}`.

**NULL** is used when a value does not apply, is missing, or is not known.

## Symbols in Chen's notation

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

## Relationship and its degree

A **relationship** connects entities. Example: STUDENT **enrols in** COURSE.

**Degree** is the number of entity sets that take part.

| Degree | Name | Example |
|---|---|---|
| 1 | Unary or **recursive** | An employee supervises another employee |
| 2 | Binary | A student enrols in a course |
| 3 | Ternary | A supplier supplies a part to a project |

In a recursive relationship, the same entity set plays two **roles**. In PREREQUISITE, one course plays "course" and the other plays "prerequisite".

**Where can a relationship's attribute go?**

- In 1:1, it can move to either side.
- In 1:N, it can move to the **N side**.
- In M:N, it must **stay with the relationship**. Grade depends on both the student and the course.

## Cardinality ratio

It tells how many entities can be linked.

| Ratio | Example |
|---|---|
| 1:1 | One principal heads one school |
| 1:N | One department has many employees |
| N:1 | Many employees work in one department |
| M:N | Students take many courses, and courses have many students |

**Maximum number of links:** let STUDENT have 5 entities and COURSE have 3.

- M:N gives 5 × 3 = **15**.
- When each student can take only one course, the maximum is **5**.
- 1:1 gives the smaller number, **3**.

## Participation

- **Total (double line):** every entity must take part. Every loan must have a customer.
- **Partial (single line):** some entities may not take part. A customer may have no loan.

**(min, max) notation** writes both together:

- (1, 1) means exactly one.
- (0, N) means zero or many, so participation is partial.
- (1, N) means at least one, so participation is total.

If min = 0, participation is partial. If min is 1 or more, it is total. In the Elmasri–Navathe style, the pair is written next to the entity it describes. So (1,1) on the EMPLOYEE side of WORKS_FOR means each employee works for exactly one department.

**Crow's-foot notation**

| Symbol | Meaning |
|---|---|
| Two bars | Exactly one |
| Circle and bar | Zero or one |
| Bar and crow's foot | One or many |
| Circle and crow's foot | Zero or many |

## Converting an ER diagram to tables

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

**Example 1 (1:N):** one department has many employees. Put `DeptNo` in EMPLOYEE.

**Example 2 (1:1):** every department must have a manager, but most employees are not managers. Put the manager's `EmpID` in DEPARTMENT. This avoids many NULLs.

**Example 3 (count the tables):** STUDENT has a multivalued Phone. STUDENT and COURSE are M:N. DEPARTMENT and STUDENT are 1:N.

1. STUDENT
2. STUDENT_PHONE (multivalued)
3. COURSE
4. ENROLLS (M:N)
5. DEPARTMENT

The 1:N relationship needs no table. Total = **5 tables**.

**Example 4 (columns):** STUDENT has RollNo, composite Name (FirstName, LastName), DOB, derived Age and multivalued Phone. The main table has RollNo, FirstName, LastName and DOB = **4 columns**. Phone goes to a second table.

**Minimum tables for two entities:**

| Relationship | Minimum tables |
|---|---|
| M:N | 3 |
| 1:N | 2 |
| 1:1, partial on both sides | 2 |
| 1:1, total on at least one side | 1 |

> **Why 1?** When participation is total on one side, every entity there has a partner. The two entity sets can be stored together in one table.

## EER model

EER means Enhanced ER. It adds superclass, subclass and inheritance.

- **Specialization** is top-down. We divide one entity into special groups. ACCOUNT → SAVINGS and CURRENT.
- **Generalization** is bottom-up. We combine similar entities into one. CAR and TRUCK → VEHICLE.
- **Inheritance:** a subclass gets all attributes and relationships of its superclass. STUDENT gets PID and Name from PERSON, and adds its own CGPA.

**Two constraints on specialization**

| Constraint | Choice 1 | Choice 2 |
|---|---|---|
| Can an entity be in two subclasses? | **Disjoint:** only one | **Overlapping:** more than one |
| Must it be in a subclass? | **Total:** yes | **Partial:** not needed |

These are independent, so there are 2 × 2 = **4 combinations**.

- A person who is both employee and student: **overlapping**.
- Every account must be savings or current, but not both: **disjoint and total**.

**Shared subclass and category**

| Term | Meaning | Example |
|---|---|---|
| Shared subclass | Belongs to **all** its superclasses and inherits from all | ENGINEERING_MANAGER is an engineer **and** a manager |
| Category (union type) | Belongs to **one** of several different superclasses | OWNER is a person **or** a bank **or** a company |

**Aggregation** treats a relationship as one higher-level entity, so that it can join another relationship. Example: an instructor guides a student on a project, and we want to evaluate that whole guidance. We aggregate the relationship and connect it to EVALUATION.

> **Why aggregation?** In the ER model, a relationship cannot be directly connected to another relationship.

## Quick revision

- Weak entity key = owner's key + partial key.
- Double ellipse is multivalued. Dashed ellipse is derived.
- M:N always needs a separate table.
- In 1:N, the foreign key goes on the N side.
- Specialization is top-down, generalization is bottom-up.
- Specialization has 4 constraint combinations.
