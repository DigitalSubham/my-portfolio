# Linked Lists

A **linked list** is a linear structure made of **nodes**. Each node has **data** and a **link** (address of the next node). Nodes can be anywhere in memory.

```
struct node {
    int data;
    struct node *next;
};
```

This is a **self-referential structure**: it has a pointer to its own type. A node is made with `malloc()` and lives on the **heap** until `free()` is called.

**head** points to the first node. The list is **empty when head == NULL**.

## Types of linked lists

| Type | Links in a node | Last node points to |
|---|---|---|
| **Singly** | next | NULL |
| **Doubly** | prev and next | NULL (first node's prev is also NULL) |
| **Circular singly** | next | **First node** |
| **Circular doubly** | prev and next | First node (and first node's prev = last node) |

- A circular list has **no NULL** link. With only one node: `p->next == p`.
- **XOR list:** one link stores (prev XOR next). It gives two-way travel using the memory of one link. Next address = prev XOR link.

### Header list

A **header node** is an extra first node. It holds no list element (it may keep the count).

- **Grounded header list:** last node → NULL.
- **Circular header list:** last node → header node.
- Benefit: the list pointer is never NULL, so inserting or deleting at the front is not a special case.

## Array or linked list?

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

## Insert and delete in a singly list

**Rule: join the new node first, then change the old link.** Otherwise the rest of the list is lost.

| Work | Steps |
|---|---|
| Insert t at the front | `t->next = head; head = t;` |
| Insert q after p | `q->next = p->next; p->next = q;` |
| Delete the node after p | `t = p->next; p->next = t->next; free(t);` |
| Delete the first node | `t = head; head = head->next; free(t);` |

- Forgetting `free()` → **memory leak**.
- Using p after `free(p)` → **dangling pointer** (undefined behaviour).

## Insert and delete in a doubly list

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

**Insert at the front:** `t->next = head; head->prev = t; head = t;`

| Good (compared with singly) | Bad |
|---|---|
| Travel both ways | Extra memory for prev |
| Delete a given node in O(1) | More links to change |
| Insert before a given node in O(1) | Harder to write |

> **Past paper (TRE 1):** "A doubly linked list is **easier** to implement than a singly linked list" is **false**.

## Time of operations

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

## Reverse a list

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

## Slow and fast pointers

- **Middle node:** slow moves 1 step, fast moves 2. When fast ends, slow is in the middle. For 6 nodes, slow stops at the **4th**.
- **Floyd's cycle finding** (tortoise and hare): if slow and fast **meet**, there is a loop.
- **Start of the loop:** put slow back at head. Move both 1 step at a time. They meet at the start of the loop.

## Reading list code

- Print **before** the recursive call → normal order. Print **after** the call → **reverse** order.
- `while (p != NULL)` visits every node. `while (p->next != NULL)` stops **at** the last node.
- To visit a circular list, use `do { … p = p->next; } while (p != head);`

## Merging two sorted lists

Compare the two front nodes and take the smaller. When one list ends, join the rest without comparing. At most **m + n − 1** comparisons.

## Free nodes and garbage collection

- **AVAIL list** (free-storage list): a list of all unused nodes. New nodes come from it and deleted nodes go back to it.
- **Overflow:** a new node is needed but AVAIL = NULL.
- **Underflow:** deleting from an empty list.
- **Garbage collection:** find nodes that no list uses (**mark**), then return them to AVAIL (**sweep**).

## Uses of linked lists

- Stacks and queues without a fixed size.
- **Polynomials:** one node (coefficient, power, next) for each **non-zero** term. 5x⁴ + 3x² − 7 needs 3 nodes. While adding, drop a term if its coefficient becomes 0.
- Sparse matrices, graph adjacency lists and chaining in hashing.
- **Circular list:** round-robin CPU scheduling, turn-based games, repeating playlists, and the **Josephus** problem (remove every k-th person in a circle).
- **Doubly list:** back and forward in a browser.

**Linked stack:** push and pop at the **beginning**, O(1). **Linked queue:** insert at rear, delete at front, O(1).

## Quick revision

- Empty: head == NULL. One node in a circular list: p->next == p.
- Join first, then move the head.
- Middle insert in a doubly list: 4 links.
- Delete last: singly O(n), doubly with tail O(1).
- Reversal ends with prev as the head.
- Slow and fast meet = loop.
