# Transactions & Concurrency Control

**Our story.** It is the last day to pay fees at Sunrise School. Hundreds of parents pay at the same minute. Money must not be lost, and two clerks must not spoil each other's work.

A **transaction** is a group of operations treated as **one unit of work**. Either everything happens, or nothing happens.

**Problem:** Meena's father sends Rs 500 from account A to the school's account B. The power goes after the money leaves A. Where is the Rs 500?

![Rs 500 moves from account A to account B. Both steps must happen, or none.](img/transfer.svg)

As a transaction, the debit is cancelled and the money is back in A. The steps are:

```text
read(A);  A = A - 500;  write(A);
read(B);  B = B + 500;  write(B);
```

- **read(X)** copies X from the database into the transaction's variable.
- **write(X)** copies the variable back to X. The change may stay in a memory buffer first and go to disk later.

## ACID properties

![Atomicity: all or nothing. Consistency: correct to correct. Isolation: no disturbance. Durability: saved for ever.](img/acid.svg)

| Property | Meaning | Example | Who takes care |
|---|---|---|---|
| **A**tomicity | All or nothing | Money is not lost if a crash comes after the debit | Transaction / recovery manager |
| **C**onsistency | The database goes from one correct state to another | Total money stays the same | Application programmer |
| **I**solation | Transactions do not disturb each other | Two people cannot book the same seat | Concurrency-control manager |
| **D**urability | Committed changes stay, even after a crash | A booked ticket remains booked | Recovery manager |

The **log** helps atomicity by **undo**, and durability by **redo**.

> Q: The fee is paid and the screen shows "success". Then the server crashes, but the payment is still there. Which property?
>
> **Durability.**

> Q: Who takes care of isolation?
>
> The **concurrency-control manager**.

## States of a transaction

![Active goes to partially committed and then committed. Active or partially committed can go to failed, and then aborted.](img/txn-states.svg)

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

> Q: The last statement has run, but the log is not yet saved. Which state?
>
> **Partially committed.**

> Q: Can a committed transaction go to failed?
>
> **Never.**

## Problems when transactions run together

**Problem:** two clerks open the same balance, 1000, at the same time. One adds 200 and the other adds 300. Why does the balance become 1300 and not 1500?

![T1 and T2 both read 1000. T1 writes 1200, then T2 writes 1300 over it, so the 200 is lost.](img/lost-update.svg)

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

> Q: T2 reads marks changed by T1. Then T1 rolls back. What is this problem?
>
> **Dirty read.** T2 used a value that was never saved.

> Q: You count the class 9 students twice, and the second time there is one more row. What is it?
>
> A **phantom**. A new row has appeared.

## Isolation levels

| Level | Dirty read | Non-repeatable read | Phantom |
|---|---|---|---|
| READ UNCOMMITTED | Possible | Possible | Possible |
| READ COMMITTED | No | Possible | Possible |
| REPEATABLE READ | No | No | Possible |
| SERIALIZABLE | No | No | No |

Each lower row in the table stops one more problem. This is the SQL standard. Some real systems stop more than the standard asks.

> Q: Which is the lowest level that stops dirty reads?
>
> **READ COMMITTED.**

> Q: Which level stops phantoms?
>
> Only **SERIALIZABLE**.

## Schedules

![Serial: all of T1 and then all of T2. Non-serial: steps of T1 and T2 are mixed.](img/schedule-types.svg)

A **schedule** is the order in which operations of many transactions run.

- **Serial:** one transaction finishes before the next starts. It is always correct. n transactions have **n!** serial schedules.
- **Non-serial:** the operations are mixed.
- **Serializable:** mixed, but the effect is the same as some serial schedule.

Every serial schedule is serializable. A non-serial schedule **may or may not** be.

**Total number of schedules** for two transactions with m and n operations = (m+n)! / (m! × n!). For 4 and 3 operations: 7!/(4! × 3!) = **35**. Two of these are serial, so **33** are non-serial.

> Q: How many serial schedules are possible for 4 transactions?
>
> 4! = **24**.

> Q: T1 has 2 operations and T2 has 2. How many schedules in total?
>
> 4! / (2! × 2!) = **6**. Two of them are serial.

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

> Q: Do R1(A) and W2(B) conflict?
>
> **No.** They use different items.

> Q: Do W1(A) and R1(A) conflict?
>
> **No.** Both belong to the same transaction.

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

![On the left, arrows T3 to T1, T3 to T2 and T1 to T2 make no cycle. On the right, T1 and T2 point to each other, which is a cycle.](img/precedence.svg)

If the graph allows more than one order, the schedule is equivalent to more than one serial schedule. Count all the possible orders.

> Q: S: R1(A) W2(A) W1(A). Is it conflict serializable?
>
> R1 before W2 gives T1 → T2. W2 before W1 gives T2 → T1. There is a cycle, so **no**.

## View serializability

Two schedules are view equivalent if:

1. The same transaction reads the **first** value of each item.
2. Each read gets its value from the **same** write.
3. The same transaction does the **last** write of each item.

- Every conflict-serializable schedule is view serializable. The reverse is not always true.
- A schedule that is view but not conflict serializable always has a **blind write** (a write without reading first).

**Example:** S: R2(X) W1(X) W2(X) W3(X). The graph has T2 → T1 and T1 → T2, so it has a cycle. But T2 reads the first value and T3 writes last. So it is view equivalent to **T2 → T1 → T3**.

Testing conflict serializability is easy. Testing view serializability is **NP-complete**, which means very hard.

> Q: A schedule is view serializable but not conflict serializable. What must it have?
>
> A **blind write**: a write without reading first.

## Recoverable schedules

**Problem:** Mr. Das prints a receipt from a payment that is not yet saved. Then the payment is cancelled. What about the receipt?

![Strict is inside cascadeless, and cascadeless is inside recoverable.](img/recoverable-nested.svg)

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

> Q: W1(A) R2(A) C2 C1. Is it recoverable?
>
> **No.** T2 read from T1 but committed first.

## Locks

- **Shared lock (S):** for reading. Many transactions can hold it together.
- **Exclusive lock (X):** for reading and writing. Only one can hold it.

| | S requested | X requested |
|---|---|---|
| **S held** | Allowed | Wait |
| **X held** | Wait | Wait |

> Q: T1 holds a shared lock on A. T2 wants to read A, and T3 wants to write A. Who must wait?
>
> **T3.** Reading can be shared, writing cannot.

## Two-phase locking (2PL)

Each transaction has two phases:

1. **Growing:** it can take locks but cannot release any.
2. **Shrinking:** it can release locks but cannot take any.

The **lock point** is the moment it gets its **last** lock. Transactions can be ordered by their lock points.

![The number of locks goes up in the growing phase, reaches the lock point, and goes down in the shrinking phase.](img/two-phase.svg)

![Basic 2PL releases locks slowly, rigorous holds all till commit, and conservative takes all at the start.](img/two-phase-types.svg)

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

> Q: Lock A, Lock B, Unlock A, Lock C. Is it 2PL?
>
> **No.** There is a Lock after an Unlock.

> Q: Which type of 2PL has no deadlock?
>
> **Conservative** 2PL, because it takes all locks before starting.

## Timestamp ordering

**Problem:** at a bank counter, everyone gets a token number. The DBMS can also give tokens instead of locks.

![The transaction with TS 9 has already written X. The older one with TS 5 comes too late to read it and is rolled back.](img/timestamp.svg)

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

> Q: TS(T) = 5, R-TS(X) = 8, W-TS(X) = 3. T wants to write X. What happens?
>
> T is **rolled back**, because a younger transaction (8) has already read X.

## Other methods

- **Validation (optimistic):** it assumes conflicts are rare. Phases: **read → validation → write**. Good when most transactions only read.
- **Multiversion (MVCC):** keeps old versions of data. Readers do not have to wait for writers.

Timestamp, validation and multiversion timestamp methods do not depend on locks.

> Q: Most users only read. Which method suits them?
>
> **Validation** (optimistic), because conflicts are rare.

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

![IS on the database, IS on the area and S on file F. Locks are taken from top to bottom.](img/lock-tree.svg)

> Q: Which lock means "whole item in S, and some parts inside in X"?
>
> **SIX.**

## Deadlock

**Problem:** Ravi has the pen and wants the paper. Meena has the paper and wants the pen. Nobody gives first. What now?

![T1 holds A and wants B. T2 holds B and wants A. They wait in a circle.](img/deadlock.svg)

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

![Wait-die: older waits, younger dies. Wound-wait: younger is wounded, younger waits.](img/wait-die.svg)

A rolled-back transaction keeps its **old timestamp**. It becomes older with time, so it does not starve.

**Timeout** is a simple method: if a transaction waits too long, roll it back.

> Q: The wait-for graph has T1 → T2 → T3 → T1. Is there a deadlock?
>
> **Yes**, because there is a cycle. One of them must be rolled back.

> Q: An old transaction asks for an item held by a young one. What happens in wait-die and in wound-wait?
>
> Wait-die: the old one **waits**. Wound-wait: the **young one is rolled back**.

## Quick revision

- Last statement done = partially committed.
- Only Read–Read has no conflict.
- No cycle in the precedence graph = conflict serializable.
- View but not conflict serializable = has a blind write.
- Strict ⊂ cascadeless ⊂ recoverable.
- Strict 2PL holds X locks till the end. Rigorous holds all.
- Conservative 2PL and timestamp ordering have no deadlock.
- In both wait-die and wound-wait, the younger one is rolled back.
