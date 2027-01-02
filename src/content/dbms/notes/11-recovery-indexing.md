# Recovery, Storage, Indexing & Advanced Databases

**Our story.** The power goes off in the middle of fee day. When it comes back, some payments were finished and some were half done. Imran must bring the data back correctly. After that, he must make searching fast, because the school has grown.

This topic covers how a database comes back after a crash, how records are kept and found quickly, and newer types of databases.

## Types of failure

| Failure | What is lost |
|---|---|
| Transaction failure | One transaction stops, due to an error or deadlock |
| System crash | **Main memory** is lost, but the disk is safe. Example: a power cut |
| Disk failure | Data on the disk is lost. A backup is needed |

> Q: The computer restarts after a power cut. Is the data on the disk lost?
>
> **No.** In a system crash only the main memory is lost.

## Log-based recovery

**Problem:** how can the computer remember what it was doing before the power cut? It keeps a diary, called the **log**.

![The change happens in memory, then the log is saved to disk, and the data is saved later.](img/wal.svg)

A **log** is a file where the DBMS writes every change.

| Log record | Meaning |
|---|---|
| `<T start>` | T started |
| `<T, X, 100, 150>` | T changed X from 100 (old) to 150 (new) |
| `<T commit>` | T finished successfully |
| `<T abort>` | T was cancelled |

**Write-Ahead Logging (WAL):** the log record must reach the disk **before** the changed data does. If we crash in between, the log can repair the data.

**Two repair actions:**

- **Undo:** put back the **old** value. Used for transactions that did **not** commit.
- **Redo:** write the **new** value again. Used for transactions that **did** commit.

> **Simple rule:** has `commit` in the log → **redo**. Has `start` but no `commit` → **undo**.

> Q: The log has <T5 start> and <T5, X, 10, 20>, but no commit. Undo or redo? What is X?
>
> **Undo.** X goes back to the old value, **10**.

## Deferred and immediate update

| Point | Deferred update | Immediate update |
|---|---|---|
| When is the database changed? | Only **after commit** | Can be before commit |
| Recovery needs | **Redo only** | **Undo and redo** |
| Log needs | New values | Old and new values |
| Also called | NO-UNDO/REDO | UNDO/REDO |

**Example (immediate update):**

```text
<T1 start>
<T1, X, 10, 50>
<T1 commit>
<T2 start>
<T2, Y, 20, 60>
-- crash --
```

- T1 committed → redo → X = **50**.
- T2 did not commit → undo → Y = **20**.

With deferred update, T2 is simply ignored. Y was never changed on disk.

> Q: Which method never needs undo?
>
> **Deferred** update. The database is changed only after commit.

## Checkpoint

A log can become very long. At a **checkpoint**, the DBMS saves all changes to disk and writes `<checkpoint {active transactions}>`.

After a crash:

- A transaction that **committed before** the checkpoint → do nothing.
- Committed **after** the checkpoint → redo.
- Not committed → undo.

![T1 committed before the checkpoint: nothing to do. T2 and T3 committed after it: redo. T4 had not committed at the crash: undo.](img/undo-redo.svg)

So recovery becomes faster, because the whole log is not read.

> Q: T started before the checkpoint and committed after it. Then a crash came. What to do?
>
> **Redo** T, because it committed after the checkpoint.

## Shadow paging

![The shadow table points to the old page 2. The current table points to the new page 2. Other pages are shared.](img/shadow-paging.svg)

It uses **two page tables**:

- The **shadow** page table never changes during the transaction.
- The **current** page table points to the new pages.

On commit, the current table becomes the new shadow table. On a crash, we go back to the shadow table. **No undo and no redo** are needed.

**Problems:** data gets scattered (fragmentation), old pages must be cleaned up (garbage collection), and it is hard to use with many transactions.

> Q: Which recovery method needs no undo and no redo?
>
> **Shadow paging.**

## File organization

| Type | How records are kept |
|---|---|
| Heap | Anywhere there is space. Insert is fast, search is slow |
| Sequential | Sorted on a search key. Search is fast, but insert is costly because the order must be kept |
| Hash | A hash function gives the block |
| Clustering (multitable) | Records of **two or more related tables** are in the same block. It makes their join fast |

**Blocking factor (bfr)** = number of records in one block = ⌊block size ÷ record size⌋ (unspanned).

*Example:* block = 2048 bytes, record = 120 bytes. bfr = ⌊17.06⌋ = 17. For 10,000 records, blocks = ⌈10000/17⌉ = **589**.

**Searching b blocks:**

- Linear search: average b/2, worst b
- Binary search (sorted file): ⌈log₂ b⌉. For 1000 blocks it is **10**.

> Q: Block = 1000 bytes, record = 150 bytes. Find the blocking factor and the blocks for 60 records.
>
> ⌊1000/150⌋ = **6**. 60/6 = **10** blocks.

> Q: In which file is insert fastest?
>
> **Heap.** The record goes wherever there is space.

## Index basics

**Problem:** a book has 500 pages. Do you read all of them to find "deadlock"? No, you open the index at the back.

![A dense index has an entry for all six keys. A sparse index has one entry for each block: 10, 30 and 50.](img/index-types.svg)

An index is like the index at the back of a book. It is a small file with **(key, pointer)** entries.

| Dense index | Sparse index |
|---|---|
| An entry for **every** search-key value | An entry for only some values, usually one per block |
| Faster search | Smaller size |
| Works on any file | File must be **sorted** on that key |

| Index | Data file sorted on it? | Field | Usually |
|---|---|---|---|
| Primary | Yes | **Key** field | Sparse |
| Clustering | Yes | **Non-key** field (values repeat) | Sparse |
| Secondary | No | Any field | Dense |

A file can have only **one** primary or clustering index, because it can be sorted in only one way. It can have **many** secondary indexes.

> Q: The file is not sorted on Name. Can we make a sparse index on Name?
>
> **No.** A sparse index needs a sorted file. Use a dense (secondary) index.

> Q: How many primary indexes can a file have?
>
> Only **one**.

## Index calculations

**Steps:**

1. Index blocking factor = ⌊block size ÷ entry size⌋
2. Entries: **sparse** = number of data **blocks**. **Dense** = number of **records**.
3. Index blocks = ⌈entries ÷ index blocking factor⌉
4. Access with binary search = ⌈log₂(index blocks)⌉ + **1** (for the data block)

**Example:** 30,000 records of 100 bytes. Block = 1024 bytes. Key = 9 bytes, pointer = 6 bytes.

- Records per block = ⌊1024/100⌋ = 10. Data blocks = 3000.
- Entry = 15 bytes. Entries per block = ⌊1024/15⌋ = 68.
- Dense index: ⌈30000/68⌉ = **442** blocks
- Sparse index: ⌈3000/68⌉ = **45** blocks

> Q: 10,000 records in 1000 blocks, and 50 index entries fit in one block. Find the blocks for a dense and a sparse index.
>
> Dense = 10000/50 = **200**. Sparse = 1000/50 = **20**.

## Multilevel index

If the index itself is big, make an index on the index. Repeat until the top has **one block**.

*Example:* the first level has 442 blocks, and 68 entries fit in a block.

- Level 1: 442 blocks
- Level 2: ⌈442/68⌉ = 7 blocks
- Level 3: ⌈7/68⌉ = 1 block

**3 levels.** To read a record: 3 index blocks + 1 data block = **4** accesses.

![One root block points to 7 blocks, which point to 442 blocks, which point to the data.](img/multilevel-index.svg)

> Q: The index has 4 levels. How many block accesses to read one record?
>
> 4 + 1 = **5**.

## B-tree and B+ tree

Both are **balanced** trees. All leaves are at the **same level**, so every search takes similar time.

| Point | B-tree | B+ tree |
|---|---|---|
| Record pointers | In **all** nodes | Only in **leaf** nodes |
| Keys repeated | No | Yes, some keys are also in upper nodes |
| Leaves linked | No | **Yes**, like a chain |
| Range search | Slower | **Faster** |
| Search may end | At any node | Always at a leaf |

Databases mostly use the **B+ tree**.

![The root has 30 and 50. The leaves 10 20, 30 40 and 50 60 are linked like a chain.](img/bplus-tree.svg)

**Order p** (maximum children of a node):

| | Maximum | Minimum (not the root) |
|---|---|---|
| Children | p | ⌈p/2⌉ |
| Keys | p − 1 | ⌈p/2⌉ − 1 |

For order 5: at most **4** keys and at least **2** keys. The root can have just 1 key.

**Maximum keys in a B-tree** of order p with h levels = p^h − 1. For order 4 and 3 levels: 4³ − 1 = **63**.

**CLRS book style:** minimum degree t means t − 1 to 2t − 1 keys in a node. For t = 3, that is 2 to 5 keys. The root can have just 1 key. The **minimum** number of keys in a tree with h levels is 2 × t^(h−1) − 1. For t = 3 and 3 levels: 2 × 9 − 1 = **17**.

> Q: Find all marks from 60 to 80. Which tree is better, and why?
>
> **B+ tree**, because its leaves are linked.

> Q: The order is 6. Find the maximum and minimum number of keys (not the root).
>
> Maximum = **5**. Minimum = ⌈6/2⌉ − 1 = **2**.

## Finding the order from block size

**B+ tree internal node:** p pointers and p − 1 keys must fit.

p × P + (p − 1) × K ≤ B

*Example:* B = 1024, P = 6, K = 10. 6p + 10p − 10 ≤ 1024 → 16p ≤ 1034 → p = **64**.

**B+ tree leaf:** pairs of (key, record pointer) and one next pointer.

n × (K + Pr) + P ≤ B

*Example:* B = 1024, K = 10, Pr = 7, P = 6. 17n ≤ 1018 → n = **59**.

**B-tree node:** it also has a record pointer with each key.

p × P + (p − 1) × (K + Pr) ≤ B

> Q: B = 512, P = 6, K = 9. Find the order p of a B+ tree internal node.
>
> 6p + 9(p − 1) ≤ 512 → 15p ≤ 521 → p = **34**.

## Inserting in a B+ tree

![The leaf 10 20 30 is full. Inserting 40 makes two leaves, 10 20 and 30 40, with 30 copied up.](img/bplus-split.svg)

1. Find the correct leaf and insert the key in order.
2. If the leaf is too full, **split** it into two.
3. Leaf split: **copy** the first key of the right leaf up to the parent. It also stays in the leaf.
4. Internal node split: **move** the middle key up. It does not stay below.
5. If the root splits, the tree becomes **one level taller**.

*Small example (at most 3 keys in a node):* the leaf has 10, 20, 30. Insert 40. It splits into [10, 20] and [30, 40], and 30 is copied up as the root.

> Q: In a leaf split, is the key copied or moved up? And in an internal split?
>
> Leaf: **copied**. Internal node: **moved**.

## Hashing

**Problem:** there are 100 lockers. Ravi's locker number is the last two digits of his phone number. He goes straight to it, without any list.

![Key 57 goes through k mod 10 and lands in bucket 7.](img/bucket-hash.svg)

A hash function gives the bucket number directly. Example: h(k) = k mod 10, so key 57 goes to bucket 7.

- Very good for **equal** search (`roll = 57`).
- Not useful for **range** search (`roll > 57`).

**Bucket overflow** happens because of too few buckets, or **skew** (too many records in one bucket).

| Static hashing | Dynamic hashing |
|---|---|
| Number of buckets is fixed | Buckets grow and shrink |
| Long overflow chains when data grows | Few overflows |
| | Examples: extendible, linear, dynamic hashing |

**Extendible hashing** uses a **directory** of pointers.

- **Global depth:** number of bits used by the directory. Directory size = 2^(global depth).
- **Local depth:** number of bits used by one bucket.
- Many directory entries can point to the **same** bucket, when local depth < global depth.

![A directory with 00, 01, 10 and 11. The first two point to the same bucket A, whose local depth is 1.](img/extendible.svg)

When a bucket is full:

- If local depth < global depth → split only the bucket.
- If local depth = global depth → **double the directory**, then split.

**Linear hashing** grows one bucket at a time and needs **no directory**.

> Q: Is hashing good for "marks between 60 and 80"?
>
> **No.** It is good only for = search.

> Q: Global depth is 3. How many entries are in the directory?
>
> 2³ = **8**.

## RAID in short

- **RAID 0:** data is divided among disks (striping). Fast, but no safety.
- **RAID 1:** a full copy on another disk (**mirroring**).
- **RAID 5:** parity is spread over all disks. Usable space = (n − 1) disks. With 5 disks of 2 TB, it is **8 TB**.

The next topic has all the levels.

> Q: RAID 5 with 4 disks of 1 TB. How much space can we use?
>
> (4 − 1) × 1 = **3 TB**.

## Distributed databases

**Problem:** the school opens a branch in Gaya. Should Gaya's data stay in Patna?

![Horizontal: Patna rows and Gaya rows are kept apart. Vertical: names and cities are kept apart, and both parts keep Roll.](img/fragmentation.svg)

Data is kept at many sites connected by a network.

**Fragmentation** means dividing a table:

| Type | Divides | Join back with |
|---|---|---|
| Horizontal | **Rows** (Patna rows in Patna) | Union |
| Vertical | **Columns** (each part keeps the key) | Join |
| Mixed | Both | Both |

**Replication** means keeping copies at many sites.

- Good: reading is faster, and data is available if one site fails.
- Bad: **updates are harder and costlier**. Copies may become inconsistent.

**Transparency** means hiding details from the user:

- **Location:** you need not know **where** data is.
- **Fragmentation:** you need not know that it is divided.
- **Replication:** you need not know that there are copies.

> Q: The names are kept at one site and the marks at another. Which fragmentation?
>
> **Vertical.** Both parts must keep the key.

## Two-phase commit (2PC)

**Problem:** a payment must be saved in Patna **and** in Gaya. What if only one of them saves it?

![The coordinator asks each site to prepare. Sites answer ready or abort. If all are ready it says commit.](img/two-phase-commit.svg)

It makes sure that **all sites commit or all abort**.

1. **Prepare (voting) phase:** the coordinator asks, "Are you ready?" Each site answers **ready** or **abort**.
2. **Commit (decision) phase:** if **all** are ready, the coordinator says commit. Otherwise it says abort.

> **Blocking problem:** if the coordinator fails after every site has said "ready", the sites must **wait** until it returns. Three-phase commit (3PC) tries to reduce this.

2PC (two-phase **commit**) and 2PL (two-phase **locking**) are different things.

> Q: 3 sites say ready and 1 says abort. What is the decision?
>
> **Abort** at all the sites.

## Data warehouse

A data warehouse is a large store of old and new data, used for **analysis and decisions**.

**W. H. Inmon** gave four features: **subject-oriented, integrated, time-variant, non-volatile**. Non-volatile means old data is normally not changed. So "volatile" is wrong.

| OLTP | OLAP |
|---|---|
| Daily work, such as ticket booking | Analysis, such as yearly sales |
| Many short transactions | Fewer, long queries |
| Current data | Historical data |
| Normalized tables | Often denormalized tables |

- **ETL** = Extract, Transform, Load. It brings data into the warehouse.
- **Data mart** = a small warehouse for one department.
- **Star schema** = one fact table in the centre with denormalized dimension tables around it.
- **Snowflake schema** = a star whose dimension tables are normalized.

> Q: OLTP or OLAP? (1) Paying a fee. (2) Comparing fees of the last 5 years.
>
> (1) **OLTP**, (2) **OLAP**.

## NoSQL

NoSQL means "Not Only SQL". It is used for very large or changing data.

| Type | Example |
|---|---|
| Key-value | Redis, DynamoDB |
| Document | MongoDB, CouchDB |
| Column-family (wide-column) | Cassandra, HBase |
| Graph | Neo4j |

**CAP theorem:** a distributed system cannot give all three together: **Consistency, Availability and Partition tolerance**. When the network breaks, it must choose C or A.

![A triangle with Consistency, Availability and Partition tolerance. Only two at one time.](img/cap.svg)

**BASE** = Basically Available, Soft state, Eventual consistency. It is the relaxed partner of ACID.

> Q: Which type of NoSQL is MongoDB, and which is Neo4j?
>
> MongoDB = **document**. Neo4j = **graph**.

## Object-oriented databases

- Data is stored as **objects** with attributes and methods.
- Each object has a system-made **OID** (Object Identifier). It never changes, even if all the values change.
- It supports classes, inheritance and encapsulation.

> Q: All the values of an object change. Does its OID change?
>
> **No, never.**

## Quick revision

- System crash: memory is lost, disk is safe.
- WAL: log first, data later.
- Deferred = redo only. Immediate = undo and redo. Shadow paging = neither.
- Sparse index needs a sorted file.
- B+ tree: record pointers only in leaves, and leaves are linked.
- Order 5: 2 to 4 keys.
- Horizontal = rows, vertical = columns.
- 2PC: prepare, then commit.
