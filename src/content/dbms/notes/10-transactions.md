# Transactions & Concurrency Control

A **transaction** is a group of operations treated as **one unit of work**. Either everything happens, or nothing happens.

**Example:** send Rs 500 from A to B.

```text
read(A);  A = A - 500;  write(A);
read(B);  B = B + 500;  write(B);
```

- **read(X)** copies X from the database into the transaction's variable.
- **write(X)** copies the variable back to X. The change may stay in a memory buffer first and go to disk later.

## ACID properties

| Property | Meaning | Example | Who takes care |
|---|---|---|---|
| **A**tomicity | All or nothing | Money is not lost if a crash comes after the debit | Transaction / recovery manager |
| **C**onsistency | The database goes from one correct state to another | Total money stays the same | Application programmer |
| **I**solation | Transactions do not disturb each other | Two people cannot book the same seat | Concurrency-control manager |
| **D**urability | Committed changes stay, even after a crash | A booked ticket remains booked | Recovery manager |

The **log** helps atomicity by **undo**, and durability by **redo**.

## States of a transaction

| State | Meaning |
|---|---|
| Active | It is running |
| Partially committed | The **last statement** is done, but the changes are not yet safely permanent |
| Committed | The changes are permanent |
| Failed | It cannot continue normally |
| Aborted | It was rolled back, and the database is restored |

**Paths:**

- Active → Partially committed → Committed
- Active → Failed → Aborted
- Partially committed → Failed (for example, a crash before the log is saved)

After abort, the system can **restart** the transaction (if the problem was hardware or software) or **kill** it (if the program itself has an error).

> A **committed** transaction can never go to failed. "Suspended" is not one of these states.

## Problems when transactions run together

| Problem | What happens |
|---|---|
| Lost update | Two transactions write the same item, and one change is lost |
| Dirty read | Reading data that another transaction has **not committed** |
| Non-repeatable read | The same row is read twice and gives **different values** |
| Phantom read | The same query run twice gives **extra or missing rows** |
| Incorrect summary | A total is calculated while another transaction is changing the values |

**Lost update example:** X = 1000.

1. T1 reads 1000.
2. T2 reads 1000.
3. T1 writes 1000 + 200 = 1200.
4. T2 writes 1000 + 300 = 1300.

Final X = **1300**. It should be 1500. T1's update is lost.

> **Non-repeatable read** is about a changed **row**. **Phantom** is about **new or missing rows**.

## Isolation levels

| Level | Dirty read | Non-repeatable read | Phantom |
|---|---|---|---|
| READ UNCOMMITTED | Possible | Possible | Possible |
| READ COMMITTED | No | Possible | Possible |
| REPEATABLE READ | No | No | Possible |
| SERIALIZABLE | No | No | No |

Each lower row in the table stops one more problem. This is the SQL standard. Some real systems stop more than the standard asks.

## Schedules

A **schedule** is the order in which operations of many transactions run.

- **Serial:** one transaction finishes before the next starts. It is always correct. n transactions have **n!** serial schedules.
- **Non-serial:** the operations are mixed.
- **Serializable:** mixed, but the effect is the same as some serial schedule.

Every serial schedule is serializable. A non-serial schedule **may or may not** be.

**Total number of schedules** for two transactions with m and n operations = (m+n)! / (m! × n!). For 4 and 3 operations: 7!/(4! × 3!) = **35**. Two of these are serial, so **33** are non-serial.

## Conflicting operations

Two operations conflict if **all three** are true:

1. They belong to **different** transactions.
2. They use the **same** data item.
3. At least one is a **write**.

| Pair on the same item | Conflict? |
|---|---|
| Read–Read | **No** |
| Read–Write | Yes |
| Write–Read | Yes |
| Write–Write | Yes |

## Testing conflict serializability

Draw a **precedence graph**:

1. Make one circle for each transaction.
2. For each conflict where Ti's operation comes first, draw Ti → Tj.
3. **No cycle = conflict serializable.** A cycle = not conflict serializable.
4. The serial order comes from following the arrows (topological order).

**Example:** S: R3(A) R1(B) W3(A) R1(A) W1(B) R2(B) W2(A)

- On A: T3 writes before T1 reads → T3 → T1
- On A: T3 before T2's write → T3 → T2
- On A: T1 reads before T2 writes → T1 → T2
- On B: T1 writes before T2 reads → T1 → T2

No cycle. Order: **T3 → T1 → T2**.

If the graph allows more than one order, the schedule is equivalent to more than one serial schedule. Count all the possible orders.

## View serializability

Two schedules are view equivalent if:

1. The same transaction reads the **first** value of each item.
2. Each read gets its value from the **same** write.
3. The same transaction does the **last** write of each item.

- Every conflict-serializable schedule is view serializable. The reverse is not always true.
- A schedule that is view but not conflict serializable always has a **blind write** (a write without reading first).

**Example:** S: R2(X) W1(X) W2(X) W3(X). The graph has T2 → T1 and T1 → T2, so it has a cycle. But T2 reads the first value and T3 writes last. So it is view equivalent to **T2 → T1 → T3**.

Testing conflict serializability is easy. Testing view serializability is **NP-complete**, which means very hard.

## Recoverable schedules

Suppose T2 reads a value written by T1.

| Type | Rule |
|---|---|
| Recoverable | T1 must **commit before** T2 commits |
| Cascadeless | T2 may read only **committed** data |
| Strict | T2 may neither read **nor write** the item until T1 commits or aborts |

**Strict ⊂ Cascadeless ⊂ Recoverable.** Strict is the strongest.

**Cascading rollback:** T1 fails, and T2 must also be rolled back because it read T1's data. Then T3, and so on.

| Schedule | Type | Reason |
|---|---|---|
| W1(A) R2(A) C2 C1 | **Not recoverable** | T2 read from T1 but committed first |
| W1(A) R2(A) C1 C2 | Recoverable only | T2 read uncommitted data |
| W1(A) W2(A) C1 C2 | Cascadeless, not strict | No dirty read, but T2 overwrote before C1 |
| W1(A) C1 R2(A) W2(A) C2 | Strict | T2 waited for the commit |

Recoverability and serializability are **different** ideas. A schedule can have one without the other.

## Locks

- **Shared lock (S):** for reading. Many transactions can hold it together.
- **Exclusive lock (X):** for reading and writing. Only one can hold it.

| | S requested | X requested |
|---|---|---|
| **S held** | Allowed | Wait |
| **X held** | Wait | Wait |

## Two-phase locking (2PL)

Each transaction has two phases:

1. **Growing:** it can take locks but cannot release any.
2. **Shrinking:** it can release locks but cannot take any.

The **lock point** is the moment it gets its **last** lock. Transactions can be ordered by their lock points.

*Check a sequence:* if you see any Lock **after** an Unlock, it is not 2PL.

**Lock conversion:** upgrade (S → X) is allowed only in the **growing** phase. Downgrade (X → S) is allowed only in the **shrinking** phase.

| Type | Rule | Cascading rollback? | Deadlock? |
|---|---|---|---|
| Basic 2PL | Two phases | Possible | Possible |
| Strict 2PL | Holds all **X** locks until commit or abort | No | Possible |
| Rigorous 2PL | Holds **all** locks until commit or abort | No | Possible |
| Conservative (static) 2PL | Takes all locks **before starting** | Possible | **No** |

> 2PL guarantees **conflict serializability**. It does not prevent deadlock. Only conservative 2PL is free from deadlock.

Not every conflict-serializable schedule can be made by 2PL.

## Timestamp ordering

Every transaction gets a timestamp TS when it starts. An **older** transaction has a **smaller** TS. Each item X has:

- **R-TS(X):** largest timestamp that read X
- **W-TS(X):** largest timestamp that wrote X

| Operation by T | Rolled back if |
|---|---|
| read(X) | TS(T) < W-TS(X) (a younger one already wrote it) |
| write(X) | TS(T) < R-TS(X), **or** TS(T) < W-TS(X) |

A rolled-back transaction restarts with a **new** timestamp.

**Advantage:** there is no waiting, so **no deadlock**. But a transaction may restart many times (starvation).

**Thomas' write rule:** if TS(T) < W-TS(X), but no younger transaction has read X, then the old write is simply **ignored**. T continues. It allows some schedules that are view serializable but not conflict serializable.

## Other methods

- **Validation (optimistic):** it assumes conflicts are rare. Phases: **read → validation → write**. Good when most transactions only read.
- **Multiversion (MVCC):** keeps old versions of data. Readers do not have to wait for writers.

Timestamp, validation and multiversion timestamp methods do not depend on locks.

## Lock size (granularity)

A lock can be on the database, a file, a page or a row.

- **Small locks (row):** more users can work together, but there are more locks to manage.
- **Big locks (table):** easy to manage, but fewer users can work together.

**Intention locks** tell others that a smaller part inside is locked.

| Lock | Meaning |
|---|---|
| IS | Some smaller parts will be locked in S |
| IX | Some smaller parts will be locked in X |
| S | The whole item is locked for reading |
| SIX | The whole item in S, and some parts inside in X |
| X | The whole item is locked for writing |

To read **all** records of file F, take **IS** on the database and its area, and **S** on F. Locks are taken from **top to bottom** and released from bottom to top.

## Deadlock

T1 holds A and waits for B. T2 holds B and waits for A. Both wait forever.

Four conditions must be true together for a deadlock:

1. **Mutual exclusion:** only one can use the item at a time.
2. **Hold and wait:** it holds one item and waits for another.
3. **No preemption:** an item cannot be taken away by force.
4. **Circular wait:** each one waits for the next, in a circle.

**Detection:** draw a **wait-for graph**. Ti → Tj means Ti waits for Tj. **A cycle means deadlock.** Then one transaction, the **victim**, is rolled back.

**Prevention using timestamps** (older = smaller TS):

| Scheme | Older asks a younger one | Younger asks an older one |
|---|---|---|
| **Wait-die** | Older **waits** | Younger **dies** (rolled back) |
| **Wound-wait** | Older **wounds** the younger one (the younger is rolled back) | Younger **waits** |

> **How to remember:** the name tells what the **older** asker does first. Wait-die: the older waits. Wound-wait: the older wounds. In both, the **younger** one is rolled back.

A rolled-back transaction keeps its **old timestamp**. It becomes older with time, so it does not starve.

**Timeout** is a simple method: if a transaction waits too long, roll it back.

## Quick revision

- Last statement done = partially committed.
- Only Read–Read has no conflict.
- No cycle in the precedence graph = conflict serializable.
- View but not conflict serializable = has a blind write.
- Strict ⊂ cascadeless ⊂ recoverable.
- Strict 2PL holds X locks till the end. Rigorous holds all.
- Conservative 2PL and timestamp ordering have no deadlock.
- In both wait-die and wound-wait, the younger one is rolled back.
