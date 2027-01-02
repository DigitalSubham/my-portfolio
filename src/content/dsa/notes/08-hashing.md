# Hashing

**Hashing** changes a key into a place (index) in a table. So we can find data directly.

- **Hash function h(k):** gives the slot for a key.
- **Hash table:** the array that keeps the keys.
- Search, insert and delete: average **O(1)**, worst **O(n)**.

> **Past paper (TRE 3):** For quick search, insertion **and** deletion, the best structure is a **hash table**.

**A good hash function:** is quick, spreads keys **evenly**, and always gives the **same** slot for the same key.

## Hash functions

| Method | How | Example |
|---|---|---|
| **Division** | h(k) = k mod m | 100 mod 13 = **9** |
| **Mid-square** | Square the key, take the middle digits | 4567² = 20857489 → **57** |
| **Folding (shift)** | Cut into parts and add | 123 + 456 + 789 = 1368 → **368** |
| **Folding (boundary)** | Same, but reverse every second part | 123 + 654 + 789 = 1566 → **566** |
| **Multiplication** | ⌊m × (fraction part of k × A)⌋, 0 < A < 1 | k = 40, A = 0.618, m = 100: 24.72 → 0.72 → **72** |

- In division, choose m as a **prime number, not near a power of 2**.
- For a string, a simple way is to add the ASCII codes and take mod m.

**Universal hashing:** choose the function **at random** from a family. Two different keys collide with chance at most **1/m**.

**Perfect hashing:** for a **fixed** set of keys. No collision, **O(1) even in the worst case**.

## Collision

A **collision** happens when two different keys get the **same slot**.

**Load factor α = n/m** = keys ÷ slots. 30 keys in 40 slots → 0.75.

| | Separate chaining | Open addressing |
|---|---|---|
| Keys are kept | In a linked list outside each slot | **Inside the table** |
| Also called | **Open hashing**, closed addressing | **Closed hashing** |
| α | Can be more than 1 | At most **1** |
| Deletion | Easy | Needs a "deleted" mark |

> **Exam trap:** **Open hashing** = chaining. **Open addressing** = closed hashing. The names are opposite.

## Separate chaining

Each slot points to a list of its keys.

- Average search = **Θ(1 + α)**. Worst O(n), when all keys are in one list.
- Insert at the **head** takes O(1). Then the newest key is first.

*Example:* m = 5, keys 12, 7, 22, 3, 17, inserted at the head. Slot 2: **17 → 22 → 7 → 12**. Slot 3: 3.

## Open addressing

If the slot is full, look at other slots. Here i = 0, 1, 2, …

| Method | Next slot | Problem |
|---|---|---|
| **Linear probing** | (h(k) + i) mod m | **Primary clustering**: long full runs keep growing |
| **Quadratic probing** | (h(k) + i²) mod m | **Secondary clustering**: keys with the same first slot follow the same path |
| **Double hashing** | (h1(k) + i × h2(k)) mod m | Has **neither**. Best spread |

### Linear probing example

m = 10, h(k) = k mod 10. Insert 23, 43, 13, 27.

- 23 → 3
- 43 → 3 is full → **4**
- 13 → 3, 4 are full → **5**
- 27 → 7

After the last slot, go back to slot 0.

### Quadratic probing example

Same keys:

- 23 → 3
- 43 → 3 is full → 3 + 1 = **4**
- 13 → 3, 4 are full → 3 + 4 = **7**
- 27 → 7 is full → 7 + 1 = **8**

Quadratic probing may **not** check every slot. With m = 10, it can see only 6 slots.

### Double hashing example

m = 11, h1 = k mod 11, h2 = 1 + (k mod 10). Insert 22, 33, 44.

- 22 → 0
- 33 → 0 is full. h2 = 4 → **4**
- 44 → 0 is full. h2 = 5 → **5**

**Rules for h2:** it must **never be 0**, and it should have **no common factor with m**. So m is usually prime. If not, some slots are never checked and a key may find no place.

### Counting probes

Count **every** slot you look at, also the last one. For an unsuccessful search, count the **empty** slot where it stops.

**Chance that the next key goes to a slot:** in linear probing, a key whose first slot is in a full run goes to the empty slot after it. Table of 10 with 2, 3, 4 full: slot 5 gets keys from 2, 3, 4, 5 → chance **4/10**.

## Deletion in open addressing

Do not make the slot empty, because then a search would stop too early. Put a **DELETED** mark (**tombstone**).

- **Search** moves over DELETED and continues.
- **Insertion** can use a DELETED slot.
- Only a truly **empty** slot stops the search.

## Rehashing

When the table becomes too full (α is high), make a **bigger table** (about double, a prime size) and **insert every key again** with the new size. The old places are not valid, because m has changed.

## Uses of hashing

- **Symbol table** in compilers, dictionaries
- **Caches**, database hash index
- Finding duplicates, Rabin-Karp string search
- **Passwords:** only the hash is saved. At login, the entered password is hashed and the two hashes are compared
- Checking files (MD5, SHA)

**Not good for:** sorted order, smallest or largest, and range search. For these, use a balanced tree.

## Quick revision

- Average O(1), worst O(n).
- α = n/m. Chaining: α can be above 1. Open addressing: α ≤ 1.
- Linear → primary clustering. Quadratic → secondary. Double → none.
- Open hashing = chaining.
- h2 is never 0.
- Delete with a tombstone.
