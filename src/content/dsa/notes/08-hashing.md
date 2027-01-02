# Hashing

**Our story.** There are 1,000 lockers in the school. Meena does not want to search for her bag. Imran gives a rule: "Divide your roll number by 13 and go to the locker with the remainder." Now everybody knows the place at once. But what if two children get the same locker?

**Hashing** changes a key into a place (index) in a table. So we can find data directly.

- **Hash function h(k):** gives the slot for a key.
- **Hash table:** the array that keeps the keys.
- Search, insert and delete: average **O(1)**, worst **O(n)**.

![The key 100 goes into the hash function 100 mod 13 and gets slot 9.](img/hash-idea.svg)

![To find one student in 1,000, linear search needs up to 1,000 checks, binary search 10 and a hash table about 1.](img/hash-vs-search.svg)

> **Past paper (TRE 3):** For quick search, insertion **and** deletion, the best structure is a **hash table**.

**A good hash function:** is quick, spreads keys **evenly**, and always gives the **same** slot for the same key.

## Hash functions

**Problem:** The roll numbers go up to lakhs, but there are only a few slots. We need a rule that makes a big number small.

| Method | How | Example |
|---|---|---|
| **Division** | h(k) = k mod m | 100 mod 13 = **9** |
| **Mid-square** | Square the key, take the middle digits | 4567² = 20857489 → **57** |
| **Folding (shift)** | Cut into parts and add | 123 + 456 + 789 = 1368 → **368** |
| **Folding (boundary)** | Same, but reverse every second part | 123 + 654 + 789 = 1566 → **566** |
| **Multiplication** | ⌊m × (fraction part of k × A)⌋, 0 < A < 1 | k = 40, A = 0.618, m = 100: 24.72 → 0.72 → **72** |

![4567 squared is 20857489, and the two digits in the middle are 57.](img/hash-midsquare.svg)

![Shift folding adds 123, 456 and 789. Boundary folding adds 123, 654 and 789.](img/hash-folding.svg)

- In division, choose m as a **prime number, not near a power of 2**.
- For a string, a simple way is to add the ASCII codes and take mod m.

**Universal hashing:** choose the function **at random** from a family. Two different keys collide with chance at most **1/m**.

**Perfect hashing:** for a **fixed** set of keys. No collision, **O(1) even in the worst case**.

> Q: h(k) = k mod 11. Where does key 50 go?
>
> 50 = 4 × 11 + 6 → slot **6**.

> Q: Fold 12 | 34 | 56 by shift folding and keep the last two digits.
>
> 12 + 34 + 56 = 102 → **02**.

> Q: Table size 64 or 61 for the division method?
>
> **61.** It is prime and not a power of 2.

## Collision

**Problem:** Roll numbers 23 and 43 both get locker 3. Who is right? Both. This will always happen.

![23 and 43 both give 3 in mod 10. 23 is already in slot 3.](img/collision.svg)

![Six of the eight slots are full, so the load factor is 0.75.](img/load-factor.svg)

A **collision** happens when two different keys get the **same slot**.

**Load factor α = n/m** = keys ÷ slots. 30 keys in 40 slots → 0.75.

| | Separate chaining | Open addressing |
|---|---|---|
| Keys are kept | In a linked list outside each slot | **Inside the table** |
| Also called | **Open hashing**, closed addressing | **Closed hashing** |
| α | Can be more than 1 | At most **1** |
| Deletion | Easy | Needs a "deleted" mark |

> **Exam trap:** **Open hashing** = chaining. **Open addressing** = closed hashing. The names are opposite.

> Q: 45 keys are in 60 slots. What is the load factor?
>
> 45 ÷ 60 = **0.75**.

> Q: The load factor is 1.5. Which method is used?
>
> **Chaining.** Open addressing cannot go above 1.

> Q: What is another name of closed hashing?
>
> **Open addressing.**

## Separate chaining

**Problem:** Put a hook on each locker and hang all the bags of that number on it, one after the other.

Each slot points to a list of its keys.

- Average search = **Θ(1 + α)**. Worst O(n), when all keys are in one list.
- Insert at the **head** takes O(1). Then the newest key is first.

*Example:* m = 5, keys 12, 7, 22, 3, 17, inserted at the head. Slot 2: **17 → 22 → 7 → 12**. Slot 3: 3.

![Slot 2 has the chain 17, 22, 7, 12. Slot 3 has only 3.](img/chaining.svg)

> Q: m = 7. Keys 10, 24, 5, 17 come in. Which keys are in the same chain?
>
> 10, 24 and 17 all give **3**. Key 5 is alone.

> Q: When is a search in chaining O(n)?
>
> When **all keys are in one list**.

## Open addressing

**Problem:** Here there are no hooks. If your locker is full, take the next free one. But "next" can be chosen in three ways.

If the slot is full, look at other slots. Here i = 0, 1, 2, …

| Method | Next slot | Problem |
|---|---|---|
| **Linear probing** | (h(k) + i) mod m | **Primary clustering**: long full runs keep growing |
| **Quadratic probing** | (h(k) + i²) mod m | **Secondary clustering**: keys with the same first slot follow the same path |
| **Double hashing** | (h1(k) + i × h2(k)) mod m | Has **neither**. Best spread |

![Three tables after linear probing, quadratic probing and double hashing.](img/probing.svg)

### Linear probing example

![Slots 2, 3 and 4 are full. The next key from any of them goes to slot 5, so the group grows.](img/linear-cluster.svg)

m = 10, h(k) = k mod 10. Insert 23, 43, 13, 27.

- 23 → 3
- 43 → 3 is full → **4**
- 13 → 3, 4 are full → **5**
- 27 → 7

After the last slot, go back to slot 0.

> Q: m = 10. Slots 7, 8 and 9 are full, and 0 is free. Where does key 17 go?
>
> 7, 8, 9 are full → back to slot **0**.

### Quadratic probing example

![From slot 3 the next slots are 4, 7 and 2.](img/quadratic-jumps.svg)

Same keys:

- 23 → 3
- 43 → 3 is full → 3 + 1 = **4**
- 13 → 3, 4 are full → 3 + 4 = **7**
- 27 → 7 is full → 7 + 1 = **8**

Quadratic probing may **not** check every slot. With m = 10, it can see only 6 slots.

> Q: m = 11, h(k) = k mod 11. Slots 5 and 6 are full. Where does key 16 go?
>
> 5 is full, 5 + 1 = 6 is full, 5 + 4 = **9**.

### Double hashing example

![33 and 44 both start at slot 0. But 33 jumps 4 places and 44 jumps 5.](img/double-steps.svg)

m = 11, h1 = k mod 11, h2 = 1 + (k mod 10). Insert 22, 33, 44.

- 22 → 0
- 33 → 0 is full. h2 = 4 → **4**
- 44 → 0 is full. h2 = 5 → **5**

**Rules for h2:** it must **never be 0**, and it should have **no common factor with m**. So m is usually prime. If not, some slots are never checked and a key may find no place.

> Q: m = 7, h1 = k mod 7, h2 = 1 + (k mod 5). Slot 3 is full. Where does key 10 go?
>
> h1 = 3 is full. h2 = 1, so slot **4**.

> Q: Why must h2 never be 0?
>
> Then we would look at the **same slot** for ever.

### Counting probes

Count **every** slot you look at, also the last one. For an unsuccessful search, count the **empty** slot where it stops.

**Chance that the next key goes to a slot:** in linear probing, a key whose first slot is in a full run goes to the empty slot after it. Table of 10 with 2, 3, 4 full: slot 5 gets keys from 2, 3, 4, 5 → chance **4/10**.

## Deletion in open addressing

**Problem:** Ravi empties his locker. Now Amit says: "I see an empty locker, so Meena's bag is not here." But it is in the next one!

![If slot 4 is made empty, the search for 13 stops there. With a DELETED mark, it goes on to slot 5.](img/tombstone.svg)

Do not make the slot empty, because then a search would stop too early. Put a **DELETED** mark (**tombstone**).

- **Search** moves over DELETED and continues.
- **Insertion** can use a DELETED slot.
- Only a truly **empty** slot stops the search.

> Q: A search reaches a DELETED slot. Stop or continue?
>
> **Continue.**

> Q: Can a new key be put in a DELETED slot?
>
> **Yes.**

## Rehashing

![With m = 5, the keys 11, 12 and 8 are in 1, 2 and 3. With m = 11, they are in 0, 1 and 8.](img/rehash.svg)

When the table becomes too full (α is high), make a **bigger table** (about double, a prime size) and **insert every key again** with the new size. The old places are not valid, because m has changed.

> Q: Can we copy the keys to the same slot numbers in the bigger table?
>
> **No.** m has changed, so each key must be **hashed again**.

## Uses of hashing

![The typed password is hashed, and this hash is compared with the saved one.](img/password-hash.svg)

- **Symbol table** in compilers, dictionaries
- **Caches**, database hash index
- Finding duplicates, Rabin-Karp string search
- **Passwords:** only the hash is saved. At login, the entered password is hashed and the two hashes are compared
- Checking files (MD5, SHA)

**Not good for:** sorted order, smallest or largest, and range search. For these, use a balanced tree.

> Q: You want all keys between 50 and 90. Is a hash table good?
>
> **No.** Use a balanced tree.

> Q: Two different files give the same MD5 value. What is this called?
>
> A **collision**.

## Quick revision

- Average O(1), worst O(n).
- α = n/m. Chaining: α can be above 1. Open addressing: α ≤ 1.
- Linear → primary clustering. Quadratic → secondary. Double → none.
- Open hashing = chaining.
- h2 is never 0.
- Delete with a tombstone.
