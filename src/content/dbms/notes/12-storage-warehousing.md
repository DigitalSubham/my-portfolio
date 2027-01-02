# Storage, Parallel DBs, Warehousing, Mining, XML & Security

**Our story.** Sunrise School now has 50 branches. Imran needs bigger disks, safe copies and many machines. The principal wants reports such as "Which branch grew fastest?" And somebody is trying to break into the system.

This topic covers disks, RAID, parallel databases, analysis of data, XML and security.

## Storage hierarchy

![From top to bottom: cache, main memory, flash, magnetic disk, optical disc, magnetic tape. The top is fast and costly.](img/storage-pyramid.svg)

From fastest and costliest to slowest and cheapest:

**Cache → Main memory → Flash (SSD) → Magnetic disk → Optical disc → Magnetic tape**

| Level | Examples | Called |
|---|---|---|
| Primary | Cache, main memory | |
| Secondary | Flash, magnetic disk | Online storage |
| Tertiary | Optical-disc jukebox, tape | Offline storage |

- **Volatile** (lost when power goes): cache and main memory.
- **Non-volatile** (stays): flash, disk, optical disc and tape.

**Magnetic tape:** cheap and large, used for backup. It has only **sequential access**, so reaching a middle part is slow.

**Flash memory (NAND):** reading is fast. A written page cannot be directly overwritten; a whole block must be **erased** first. Each block can be erased only a limited number of times. **Wear levelling** spreads the writes evenly.

> Q: Which loses its data when the power goes: flash or main memory?
>
> **Main memory.** Flash is non-volatile.

## Magnetic disk

**Problem:** why is a disk so much slower than memory? Because something has to **move**.

![Two platters with the same track marked on both. Together these tracks make a cylinder. The head sits on an arm.](img/disk-parts.svg)

| Part | Meaning |
|---|---|
| Platter | A round plate |
| Track | A circle on a surface |
| Sector | A small part of a track; the smallest unit read or written |
| Cylinder | The **same track number on all surfaces** |
| Head | Reads and writes data |

**Capacity** = surfaces × tracks per surface × sectors per track × bytes per sector.

*Example:* 4 platters = 8 surfaces. 1024 tracks, 512 sectors, 512 bytes. 8 × 1024 × 512 × 512 = 2³¹ bytes = **2 GB**.

**Time to read a block:**

- **Seek time:** moving the arm to the track
- **Rotational latency:** waiting for the sector. On average it is **half** a rotation
- **Transfer time:** reading the data

*Example 1:* 7200 rpm. One rotation = 60/7200 s = 8.33 ms. Average latency = **4.17 ms**.

*Example 2:* seek 8 ms, 6000 rpm, speed 8 MB/s, block 4 KB.

- One rotation = 10 ms, so latency = 5 ms
- Transfer = 4 KB ÷ 8 MB/s ≈ 0.5 ms
- Total ≈ **13.5 ms**

![Of 13.5 ms, 8 ms is seek, 5 ms is latency, and only 0.5 ms is reading.](img/disk-time.svg)

**MTTF** (mean time to failure) of a group of disks = MTTF of one disk ÷ number of disks. 200,000 hours ÷ 50 disks = **4,000 hours**. More disks means some disk fails sooner. That is why RAID is needed.

> Q: A disk turns at 15,000 rpm. Find the average latency.
>
> One rotation = 60/15000 s = 4 ms. Half of it = **2 ms**.

## RAID levels

**Problem:** one disk will fail some day. How can the school still keep working?

![RAID 0 only divides blocks. RAID 1 keeps a full copy. RAID 5 puts parity on a different disk each time.](img/raid.svg)

RAID = Redundant Array of Independent Disks. It uses many disks for speed and safety.

- **Striping** = dividing data among disks (speed)
- **Mirroring** = a full copy (safety)
- **Parity** = extra bits used to rebuild a failed disk (safety with less space)

| Level | Method | Usable disks out of n | Disk failures it can survive |
|---|---|---|---|
| 0 | Block striping only | n | 0 |
| 1 | Mirroring | n/2 | 1 in each pair |
| 2 | Memory-style error-correcting code | Needs several check disks | 1 |
| 3 | Bit- or byte-level striping + **one parity disk** | n − 1 | 1 |
| 4 | Block striping + **one parity disk** | n − 1 | 1 |
| 5 | Block striping + **parity spread on all disks** | n − 1 | 1 |
| 6 | P + Q (two kinds of parity) | n − 2 | **2** |
| 1+0 | Mirroring and striping | n/2 | 1 in each pair |

*Example:* 8 disks of 4 TB. RAID 6 = (8 − 2) × 4 = **24 TB**. RAID 1+0 = 4 × 4 = **16 TB**.

- In RAID 4, the one parity disk becomes busy on every write. RAID 5 solves this by spreading parity.
- RAID 5 is good when there are many reads. RAID 1 is good when there are many writes, such as log files.
- RAID 2 needs **more** check disks than RAID 3.

> Q: 6 disks of 2 TB. Find the space in RAID 5 and RAID 6.
>
> RAID 5 = 5 × 2 = **10 TB**. RAID 6 = 4 × 2 = **8 TB**.

> Q: Which level survives any two disk failures?
>
> **RAID 6.**

## Buffer manager

The **buffer** is a part of main memory that holds copies of disk blocks.

| Term | Meaning |
|---|---|
| Pinned block | Must **not be written back to disk** now, for example while an update on it is going on |
| Forced output | A block is written to disk even though its space is not needed, for safety after a crash |
| LRU | Removes the block **least recently used** |
| MRU | Removes the block **most recently used** |
| Toss-immediate | Frees a block as soon as its last row has been used |

For repeated scanning of the inner table in a **nested-loop join**, **MRU** is best. The block just used will be needed again only after all the others.

> Q: LRU or MRU for the inner table of a nested-loop join?
>
> **MRU.**

## Keeping records in blocks

![Slots s1, s2 and s3 are at the start of the block. Each slot points to a record at the other end.](img/slotted-page.svg)

- **Fixed-length records:** easy to find, because every record has the same size.
- **Variable-length records:** use a **slotted page**. The block header has an entry (slot) with the place and size of each record. Records can be moved inside the block, and only the **header entry** changes. Outside pointers still work.
- **Unspanned:** a record stays fully in one block. Some space may be wasted.
- **Spanned:** a record can continue in the next block. It is needed when a record is bigger than a block.

> Q: A record moves inside a slotted page. What must change?
>
> Only its **entry in the block header**.

## Bitmap index

It is useful when a column has **few different values**, such as gender or grade. It keeps one bitmap for each value, with **one bit for each record**.

*Size:* 80,000 records and 4 grades. 80,000 × 4 = 320,000 bits = **40,000 bytes**.

*Searching with two conditions* uses AND:

```text
city = Patna :  1 0 1 1 0 1
dept = IT    :  1 1 0 1 0 0
AND          :  1 0 0 1 0 0   -> records 1 and 4
```

![The bitmaps for Patna and IT are joined with AND. Only records 1 and 4 have 1 in both.](img/bitmap.svg)

**Covering index:** it also stores extra columns. Some queries can be answered from the index alone, without reading the table.

> Q: Is a bitmap index good for a phone number column?
>
> **No.** Every value is different. It suits columns with few values.

## Parallel databases

**Problem:** one person checks 1000 answer sheets in 10 days. How long will 10 people take? One day, if nobody has to wait for another.

![Shared memory: all processors use one memory. Shared disk: separate memory, common disks. Shared nothing: each has its own memory and disk.](img/shared-architectures.svg)

Many processors work together.

| Architecture | What is shared | Note |
|---|---|---|
| Shared memory | Memory and disks | Very fast communication, but does not grow well |
| Shared disk | Only disks | If one processor fails, others can continue |
| Shared nothing | **Nothing** | Grows best; used for large systems |
| Hierarchical | A mix | |

**Speedup** = same work, more machines = old time ÷ new time. 120 s becomes 40 s with 4 times the resources: speedup = **3**. Because 3 < 4, it is **sub-linear**.

**Scaleup** = bigger work on a bigger system, in the same ratio = small-system time ÷ big-system time. If 50 s becomes 62.5 s, scaleup = 0.8. The ideal is **1**.

Things that reduce speed: start-up cost, interference (waiting for shared things) and skew (uneven division).

**Dividing a table among disks:**

| Method | Good for |
|---|---|
| Round-robin | Reading the **whole** table; evenly divided |
| Hash | **Equal** search on the dividing column |
| Range | Equal and **range** search; may cause skew |

**Types of parallelism:**

- **Interquery:** many **different** queries run together. It helps to finish more queries.
- **Intraquery:** **one** query is made faster. It has two forms:
  - *Intraoperation:* one operation, such as a sort, is divided among processors
  - *Interoperation:* different operations of the query run together

> Q: A job takes 100 s on 1 machine and 25 s on 4 machines. Find the speedup. Is it linear?
>
> 100/25 = **4**. With 4 machines this is **linear**.

> Q: Queries are like "marks between 60 and 80". Which way of dividing the table is best?
>
> **Range** partitioning.

## Warehouse schema

![The FEES fact table is in the centre, with TIME, STUDENT, BRANCH and FEE TYPE around it.](img/star-schema.svg)

- **Fact table:** the numbers we measure, such as amount and quantity, along with foreign keys.
- **Dimension table:** the details, such as time, item and place.

| Schema | Shape |
|---|---|
| Star | One fact table + denormalized dimensions. Fewer joins |
| Snowflake | Dimensions are **normalized** into more tables. Less repetition, more joins |
| Galaxy (fact constellation) | **Many** fact tables share dimensions |

> Q: Where is the fee amount kept: in the fact table or in a dimension table?
>
> In the **fact table**. It is a number we measure.

## OLAP operations

**Problem:** the principal first wants the total for Bihar, then for each city, then for each school.

![Roll-up goes from school to city to state. Drill-down goes the other way. Slice takes one value and dice takes a small block.](img/olap.svg)

Think of a sales cube with time, place and item.

| Operation | Meaning | Example |
|---|---|---|
| Roll-up | Go to a **bigger** level (less detail) | City → State |
| Drill-down | Go to a **smaller** level (more detail) | Year → Month |
| Slice | Fix **one** dimension | Only year 2025 |
| Dice | Choose values on **two or more** dimensions | 2025 and 2026, in Patna and Gaya |
| Pivot | Rotate the table | Swap rows and columns |

**Number of cuboids** = (levels₁ + 1) × (levels₂ + 1) × … The +1 is for "all". *Example:* levels 3, 2 and 1 give 4 × 3 × 2 = **24**. Without hierarchies, n dimensions give 2ⁿ.

| Server | Stores data in |
|---|---|
| ROLAP | Relational tables |
| MOLAP | Multidimensional arrays; fast |
| HOLAP | A mix of both |

> Q: We go from the year total to month totals. Which operation?
>
> **Drill-down.**

> Q: Two dimensions have 3 and 4 levels. How many cuboids?
>
> (3 + 1) × (4 + 1) = **20**.

## Data mining

Data mining finds **useful hidden patterns** in large data. It is one step of **KDD** (Knowledge Discovery from Data):

Cleaning → Integration → Selection → Transformation → **Data mining** → Pattern evaluation → Knowledge presentation

| Task | Meaning | Labels given? |
|---|---|---|
| Classification | Puts items in **known** classes: safe or risky loan | Yes (supervised) |
| Regression | Predicts a **number** | Yes (supervised) |
| Clustering | Makes groups of similar items | **No** (unsupervised) |
| Association | Finds items bought together | No |
| Outlier detection | Finds unusual items, such as fraud | Usually no |

![Classification puts items into named groups, safe and risky. Clustering finds groups without names.](img/clustering-classification.svg)

**Support and confidence** of the rule X → Y:

- **Support** = transactions with X **and** Y ÷ **all** transactions
- **Confidence** = transactions with X **and** Y ÷ transactions with **X**

*Example:* there are 8 transactions. Bread and milk are together in 5, and bread, milk and butter are together in 3. For {bread, milk} → {butter}: support = 3/8 = **37.5%**, and confidence = 3/5 = **60%**.

![8 transactions: 3 have bread, milk and butter, 2 more have bread and milk. Support is 3 of 8 and confidence is 3 of 5.](img/support-confidence.svg)

**Apriori rule:** if an itemset is frequent, **all its subsets** are frequent. So if one subset is not frequent, drop the bigger set.

*Example:* L2 = {AB, AC, AD, BC, BD, CE}.

1. **Join** pairs with the same first item: ABC, ABD, ACD, BCD.
2. **Prune:** ACD needs CD, and BCD needs CD. CD is not in L2, so remove both.
3. Left: **ABC and ABD**.

> Q: We group students by similar marks, without any labels. Which task?
>
> **Clustering** (unsupervised).

> Q: Out of 10 bills, 4 have a pen and 2 have both a pen and a notebook. Find the support and confidence of pen → notebook.
>
> Support = 2/10 = **20%**. Confidence = 2/4 = **50%**.

## XML

XML stores data with your own tags. It is **semi-structured**.

```xml
<library>
  <book year="2019"><title>DBMS</title><price>450</price></book>
  <book year="2021"><title>C</title><price>300</price></book>
</library>
```

![library is the root. It has two books, and each book has a title and a price.](img/xml-tree.svg)

**Well-formed XML** follows the basic grammar:

- Exactly **one root** element
- Every start tag has an end tag (an empty element can be written as `<br/>`)
- Tags are properly nested and case-sensitive
- Attribute values are in quotes

**Valid XML** = well-formed + follows a DTD or XML Schema.

| DTD | XML Schema (XSD) |
|---|---|
| Older and simple | More powerful |
| No real data types for elements, only text | Types such as integer and date |
| Not written in XML | Written in XML |

- **XPath** finds parts of XML. `/library/book[price > 400]/title` gives the title **DBMS**.
- **XQuery** is a full query language for XML. It uses **FLWOR**: for, let, where, order by, return.

In XPath, `/` goes one level down, `//` searches at any level, and `@year` reads an attribute.

> Q: A file has two root elements. Is it well-formed?
>
> **No.** There must be exactly one root.

> Q: Can a document be valid but not well-formed?
>
> **No.** Valid means well-formed **and** following a DTD or schema.

## Object databases

| Object-oriented DBMS | Object-relational DBMS |
|---|---|
| Adds **storage** to an object-oriented language | Adds **object features** to a relational DBMS |
| Example: ObjectDB | Examples: Oracle, PostgreSQL |

Object-relational systems have user-defined types, inheritance, arrays and nested tables.

> Q: PostgreSQL is object-oriented or object-relational?
>
> **Object-relational.**

## Database security

**Problem:** Ravi types something strange in the password box, and the screen shows every user. How?

![The typed text makes the WHERE condition always true, so all users are shown. A parameter stops this.](img/sql-injection.svg)

**Ways to control access:**

| Type | Who decides |
|---|---|
| Discretionary (DAC) | The **owner** gives rights with GRANT and REVOKE |
| Mandatory (MAC) | The **system**, using levels such as Top Secret, Secret, Confidential, Unclassified |
| Role-based (RBAC) | Rights are given to **roles** |

**Bell–LaPadula model** (keeps secrets safe):

- **No read up:** you cannot read data above your level.
- **No write down:** you cannot write data to a level below yours. (This is the star property.)

![A person at Secret level cannot read Top Secret and cannot write to Confidential.](img/bell-lapadula.svg)

**SQL injection:** an attacker types SQL in a form.

```sql
SELECT * FROM users WHERE uname = 'ravi' AND pwd = '' OR '1' = '1';
```

AND runs before OR, and `'1' = '1'` is always true. So **all rows** are returned.

**Protection:** use **parameterised queries** (prepared statements), check the input, and give each program only the rights it needs.

**Encryption** changes data into a secret form. Passwords should be stored as salted **hashes**, not as plain text.

> Q: What is the best protection against SQL injection?
>
> **Parameterised queries** (prepared statements).

> Q: The owner of a table gives rights with GRANT. DAC or MAC?
>
> **DAC.**

## Quick revision

- Average latency = half a rotation.
- RAID 5: n − 1 disks usable. RAID 6: n − 2, and it survives 2 failures.
- MRU is best for the inner table of a nested-loop join.
- Shared nothing grows best.
- Roll-up = less detail. Drill-down = more detail.
- Support divides by all. Confidence divides by X.
- Classification has labels. Clustering does not.
- No read up, no write down.
