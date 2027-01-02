# Linked Lists

**Our story.** The school is planning a picnic. Names are added and cancelled every hour. With an array, Mr. Das must move many names each time. So Imran shows the children another way: each name holds the address of the next name.

A **linked list** is a linear structure made of **nodes**. Each node has **data** and a **link** (address of the next node). Nodes can be anywhere in memory.

![A node has two parts: the data 85 and the link 2040, which is the address of the next node.](img/node-parts.svg)

```
struct node {
    int data;
    struct node *next;
};
```

This is a **self-referential structure**: it has a pointer to its own type. A node is made with `malloc()` and lives on the **heap** until `free()` is called.

**head** points to the first node. The list is **empty when head == NULL**.

## Types of linked lists

**Problem:** Should each child know only the next child, or also the one before? This decides the type.

![A singly list goes one way and ends at NULL. A doubly list goes both ways. In a circular list, the last node points to the first.](img/list-types.svg)

| Type | Links in a node | Last node points to |
|---|---|---|
| **Singly** | next | NULL |
| **Doubly** | prev and next | NULL (first node's prev is also NULL) |
| **Circular singly** | next | **First node** |
| **Circular doubly** | prev and next | First node (and first node's prev = last node) |

- A circular list has **no NULL** link. With only one node: `p->next == p`.
- **XOR list:** one link stores (prev XOR next). It gives two-way travel using the memory of one link. Next address = prev XOR link.

### Header list

![A header node with n = 3 stands before the nodes 10, 20 and 30.](img/header-list.svg)

A **header node** is an extra first node. It holds no list element (it may keep the count).

- **Grounded header list:** last node → NULL.
- **Circular header list:** last node → header node.
- Benefit: the list pointer is never NULL, so inserting or deleting at the front is not a special case.

> Q: Which list has no NULL link at all?
>
> A **circular** list.

> Q: In a doubly list, what is the prev of the first node?
>
> **NULL.**

> Q: You are at the last node and want to go back one step. Which list is good?
>
> A **doubly** list.

> Q: The header list is empty. Is the list pointer NULL?
>
> **No.** It still points to the header node.

## Array or linked list?

**Problem:** Meena wants the 40th name at once. Amit wants to add names at the front all day. They need different structures.

![An array is like seats side by side. A linked list is like a treasure hunt, where each clue gives the next place.](img/array-vs-list.svg)

| Point | Array | Linked list |
|---|---|---|
| Memory | Contiguous | Anywhere |
| Size | Fixed | Grows and shrinks |
| Get the i-th element | **O(1)** | O(n) |
| Insert at the front | O(n) | **O(1)** |
| Extra memory | None | One link per node |
| Cache use | Good | Poor |
| Binary search | Yes | **Not useful**, no direct access to the middle |

*Memory example:* 100 ints of 4 bytes with 8-byte links need 100 × (4 + 8) = **1200 bytes**. An array needs only 400.

> Q: Meena often needs the i-th element. Which one should she use?
>
> **Array**, because access is O(1).

> Q: Amit inserts at the front again and again. Which one is better?
>
> **Linked list**, because it is O(1).

> Q: 50 ints of 4 bytes, links of 8 bytes. How much memory does a singly list need?
>
> 50 × 12 = **600 bytes**.

## Insert and delete in a singly list

**Problem:** Ravi changes the head first and loses the whole list! In which order should he change the links?

![First the new node 5 points to the old head. Then head moves to 5.](img/list-insert-front.svg)

![First q points to 30. Then p points to q.](img/list-insert-middle.svg)

**Rule: join the new node first, then change the old link.** Otherwise the rest of the list is lost.

| Work | Steps |
|---|---|
| Insert t at the front | `t->next = head; head = t;` |
| Insert q after p | `q->next = p->next; p->next = q;` |
| Delete the node after p | `t = p->next; p->next = t->next; free(t);` |
| Delete the first node | `t = head; head = head->next; free(t);` |

![p jumps over the node t to 30, and then t is freed.](img/list-delete.svg)

- Forgetting `free()` → **memory leak**.
- Using p after `free(p)` → **dangling pointer** (undefined behaviour).

> Q: Ravi writes `p->next = q; q->next = p->next;`. What goes wrong?
>
> q now points to **itself**, and the rest of the list is lost.

> Q: You remove a node but do not call `free()`. What is this called?
>
> A **memory leak**.

## Insert and delete in a doubly list

![The new node t gets links to p and r, and then p and r get links to t. Four links change.](img/doubly-insert.svg)

**Insert t between p and r** needs **4** link changes:

```
t->prev = p;  t->next = r;
p->next = t;  r->prev = t;
```

**Delete x from the middle:**

```
x->prev->next = x->next;
x->next->prev = x->prev;
free(x);
```

![The next of 10 goes to 30, and the prev of 30 goes to 10. The node x is out.](img/doubly-delete.svg)

**Insert at the front:** `t->next = head; head->prev = t; head = t;`

| Good (compared with singly) | Bad |
|---|---|
| Travel both ways | Extra memory for prev |
| Delete a given node in O(1) | More links to change |
| Insert before a given node in O(1) | Harder to write |

> **Past paper (TRE 1):** "A doubly linked list is **easier** to implement than a singly linked list" is **false**.

> Q: How many links change when a node is inserted in the middle of a doubly list?
>
> **4.**

> Q: And when a middle node is deleted?
>
> **2** links: one in the node before and one in the node after.

## Time of operations

**Problem:** Mr. Das keeps a tail pointer, but deleting the last name is still slow. Why?

![In a singly list we must walk to the second-last node. In a doubly list, prev gives it in one step.](img/delete-last.svg)

| Operation | Singly (head only) | Singly (head + tail) | Doubly (head + tail) |
|---|---|---|---|
| Insert at front | O(1) | O(1) | O(1) |
| Insert at end | **O(n)** | O(1) | O(1) |
| Delete first | O(1) | O(1) | O(1) |
| Delete last | O(n) | **O(n)** | **O(1)** |
| Search, or reach the k-th node | O(n) | O(n) | O(n) |

- Deleting the last node of a singly list needs the **second-last** node. So a tail pointer does not help.
- To reach the k-th node, follow **k − 1** links.
- Searching a **sorted** linked list is still O(n).
- Joining two lists of m and n nodes with only head pointers: **O(m)**.
- **Circular list with a pointer to the last node:** `last->next` is the first node. So insert at front, insert at end and delete first are all **O(1)**. Two such lists join in O(1).
- **Circular doubly list:** `head->prev` is the last node, so insertion at the end is O(1).

![The pointer last is at 40, and last → next is the first node 10.](img/circular-last.svg)

> Q: A singly list has head and tail. Which is O(n): insert at end or delete last?
>
> **Delete last.**

> Q: How many links do you follow to reach the 8th node?
>
> **7.**

## Reverse a list

**Problem:** The picnic bus is going back, so the list must be in the opposite order. Can we turn the arrows without a new list?

Use three pointers. Time O(n), extra space O(1).

```
prev = NULL;  curr = head;
while (curr != NULL) {
    next = curr->next;
    curr->next = prev;
    prev = curr;
    curr = next;
}
head = prev;
```

At the end curr is NULL and **prev is the new head**. For 10 → 20 → 30 → 40, after 2 rounds prev is at 20 and curr is at 30.

![At the start all arrows go right. After two rounds, the first two are turned. At the end all arrows go left.](img/list-reverse.svg)

> Q: At the end of the loop, which pointer is the new head?
>
> **prev.** curr is NULL.

> Q: Why do we save `next` before we change `curr->next`?
>
> Otherwise we **lose the rest** of the list.

## Slow and fast pointers

**Problem:** Ravi must find the middle name without counting the list first.

![For 6 nodes, slow goes 1, 2, 3, 4 and fast goes 1, 3, 5, end. Slow stops at 4.](img/slow-fast.svg)

![The list goes 1, 2, 3, 4, 5, 6 and then back to 3. Fast will meet slow inside the loop.](img/floyd-loop.svg)

- **Middle node:** slow moves 1 step, fast moves 2. When fast ends, slow is in the middle. For 6 nodes, slow stops at the **4th**.
- **Floyd's cycle finding** (tortoise and hare): if slow and fast **meet**, there is a loop.
- **Start of the loop:** put slow back at head. Move both 1 step at a time. They meet at the start of the loop.

> Q: A list has 7 nodes. Where does slow stop?
>
> At the **4th** node.

> Q: Fast reaches NULL. Is there a loop?
>
> **No.**

## Reading list code

- Print **before** the recursive call → normal order. Print **after** the call → **reverse** order.
- `while (p != NULL)` visits every node. `while (p->next != NULL)` stops **at** the last node.
- To visit a circular list, use `do { … p = p->next; } while (p != head);`

> Q: The list is 1 → 2 → 3. A recursive function calls itself first and prints after. What is the output?
>
> **3 2 1.**

> Q: You need the last node. Which condition is right, `p != NULL` or `p->next != NULL`?
>
> **`p->next != NULL`.** It stops at the last node.

## Merging two sorted lists

![The lists 10, 40, 50 and 20, 30 become 10, 20, 30, 40, 50.](img/merge-lists.svg)

Compare the two front nodes and take the smaller. When one list ends, join the rest without comparing. At most **m + n − 1** comparisons.

> Q: Lists of 5 and 4 nodes are merged. What is the most number of comparisons?
>
> 5 + 4 − 1 = **8**.

## Free nodes and garbage collection

**Problem:** Empty chairs are kept in a store room. A new child takes a chair from there, and an old chair goes back there.

![The AVAIL list keeps free nodes. malloc takes one and free gives one back.](img/avail-list.svg)

- **AVAIL list** (free-storage list): a list of all unused nodes. New nodes come from it and deleted nodes go back to it.
- **Overflow:** a new node is needed but AVAIL = NULL.
- **Underflow:** deleting from an empty list.
- **Garbage collection:** find nodes that no list uses (**mark**), then return them to AVAIL (**sweep**).

> Q: AVAIL = NULL and you need a new node. What is this called?
>
> **Overflow.**

## Uses of linked lists

- Stacks and queues without a fixed size.
- **Polynomials:** one node (coefficient, power, next) for each **non-zero** term. 5x⁴ + 3x² − 7 needs 3 nodes. While adding, drop a term if its coefficient becomes 0.
- Sparse matrices, graph adjacency lists and chaining in hashing.
- **Circular list:** round-robin CPU scheduling, turn-based games, repeating playlists, and the **Josephus** problem (remove every k-th person in a circle).
- **Doubly list:** back and forward in a browser.

![The polynomial 5x⁴ + 3x² − 7 is kept in three nodes: 5 and 4, 3 and 2, −7 and 0.](img/polynomial.svg)

![Six children stand in a circle and every second one goes out: 2, 4, 6, 3, 1. Child 5 stays.](img/josephus.svg)

**Linked stack:** push and pop at the **beginning**, O(1). **Linked queue:** insert at rear, delete at front, O(1).

> Q: How many nodes are needed for 4x⁵ + 2x − 9?
>
> **3**, one for each non-zero term.

> Q: The CPU gives each program a turn and then starts again. Which list fits?
>
> A **circular** list.

## Quick revision

- Empty: head == NULL. One node in a circular list: p->next == p.
- Join first, then move the head.
- Middle insert in a doubly list: 4 links.
- Delete last: singly O(n), doubly with tail O(1).
- Reversal ends with prev as the head.
- Slow and fast meet = loop.
