# Queues

## What is a queue?

A **queue** is a linear structure. We insert at the **rear** and delete from the **front**. It is **FIFO: First In, First Out**. This is the same as **LILO** (Last In, Last Out).

*Examples:* a ticket line, a call centre.

| Operation | Work | Time |
|---|---|---|
| **enqueue** | Insert at the rear | O(1) |
| **dequeue** | Delete from the front | O(1) |
| **peek / front** | See the front element, do not remove it | O(1) |
| **isEmpty, isFull** | Check the state | O(1) |
| Search | Look for a value | O(n) |

- **Overflow:** enqueue in a full queue.
- **Underflow:** dequeue from an empty queue.

> **Past paper (TRE 1, 2):** Before **deletion**, check for **underflow**. A queue uses both **FIFO and LILO**.

**Types of queue:** linear, circular, priority, double-ended (deque).

## Linear queue with an array

Start with **front = rear = −1**.

- **enqueue:** if `rear == MAX - 1`, overflow. If the queue was empty, set front = 0. Then `Q[++rear] = x`.
- **dequeue:** if empty, underflow. Else take `Q[front]`. If it was the last element, set both to −1. Otherwise front++.
- **Empty:** front == −1, or front > rear (when the indexes are never reset).
- **Number of elements = rear − front + 1**

**Problem:** the places freed at the front are **not used again**. So it can say "overflow" even when there are empty places. We could shift all elements after each delete, but then dequeue becomes O(n).

> **Past paper (TRE 2):** For overflow in a linear queue of MAX_SIZE, the key had "More than one": rear = MAX_SIZE − 1 if rear is the **last element**, rear = MAX_SIZE if rear is the **next free place**.

## Circular queue (ring buffer)

After the last place, it goes back to place 0. So freed places are **used again**.

**Move:** `rear = (rear + 1) % n` and `front = (front + 1) % n`

There are two common ways. **Read the question to see which one it uses.**

| | Way 1: all n places used | Way 2: one place kept empty |
|---|---|---|
| Start | front = rear = −1 | front = rear = 0 |
| Empty | front == −1 | front == rear |
| Full | (rear + 1) % n == front | (rear + 1) % n == front |
| Most elements | n | **n − 1** |
| Count | (rear − front + n) % n **+ 1** | (rear − front + n) % n |

In way 1, "full" is also written as: (front == 0 and rear == n − 1) **or** (front == rear + 1).

**Why keep one place empty?** If all places were filled, front would be equal to rear again. Then full and empty would look the same.

*Example (way 1):* n = 5. Insert 10, 20, 30, 40, 50. Delete two. Insert 60, 70. Now 60 goes to place 0 and 70 to place 1. So **front = 2, rear = 1**, and the queue is full.

**Uses:** round robin CPU scheduling, keyboard and I/O buffers, traffic lights.

> **Past paper (TRE 1, 2):** Another name for circular queue is **ring buffer**. It is needed to **avoid wasting memory**. Empty condition: front = rear = −1.

## Queue with a linked list

- Keep two pointers. **Insert after rear, delete at front.** Both O(1).
- Insert: `rear->next = t; rear = t;`
- When the last node is deleted, also set **rear = NULL**.
- Overflow only when memory is finished.
- With only a front pointer, enqueue takes O(n).
- With a **circular** list, only the rear pointer is enough, because `rear->next` is the front.
- The front must be at the head. Deleting from the tail of a singly list is O(n).

## Deque (double-ended queue)

Insert and delete at **both ends**.

| Type | Insert | Delete |
|---|---|---|
| **Input-restricted** | One end only | Both ends |
| **Output-restricted** | Both ends | One end only |

- It can work as a **stack** and as a **queue**.
- In a circular array, InsertFront does `front = (front - 1 + n) % n`.
- With a doubly list, all four operations are O(1).
- With a **singly** list, **DeleteRear is O(n)** (TRE 2).
- In C++: `push_front`, `push_back`, `pop_front`, `pop_back`.

**Uses:** palindrome check (compare both ends, n/2 comparisons), sliding window maximum, work-stealing job scheduling.

*Example (TRE 1):*

| Operation | Deque (front → rear) |
|---|---|
| InsertFront(10) | 10 |
| InsertFront(20) | 20 10 |
| InsertRear(30) | 20 10 30 |
| DeleteFront() | 10 30 |
| InsertRear(40) | 10 30 40 |
| InsertRear(10) | 10 30 40 10 |
| DeleteRear() | 10 30 40 |
| InsertRear(15) | **10 30 40 15** |

**Orders that are not possible** when 1, 2, 3, 4 come in this order:

- Input-restricted: 4 2 1 3 and 4 2 3 1
- Output-restricted: 4 1 3 2 and 4 2 3 1

## Priority queue

The element with the **highest priority** leaves first, not the one that came first. If two have the **same priority**, the one that came first leaves first (FIFO).

- **Ascending (min):** the smallest leaves first.
- **Descending (max):** the largest leaves first.
- Sometimes a **smaller number means higher priority**. Read the question.

| Made with | Insert | Delete highest | See highest |
|---|---|---|---|
| Unsorted array | O(1) | O(n) | O(n) |
| Sorted array | O(n) | O(1) | O(1) |
| **Binary heap** | **O(log n)** | **O(log n)** | **O(1)** |

**Uses:** Dijkstra, Prim, Huffman coding, priority CPU scheduling, event simulation, k-th largest element.

> **Past paper (TRE 2):** The best structure for a priority queue is a **binary heap**.

If priority = order of arrival, then "largest first" works like a **stack** and "smallest first" works like a **queue**.

## Queue using two stacks

| Way | enqueue | dequeue |
|---|---|---|
| Costly enqueue | O(n) | O(1) |
| Costly dequeue | O(1) | O(n) at worst, but **O(1) on average (amortised)** |

**Costly dequeue:** push new elements on S1. To delete, pop from S2. If S2 is **empty**, first move **all** of S1 to S2. The top of S2 is the front of the queue.

> **Exam trap:** Move S1 to S2 **only when S2 is empty**. Moving every time gives a wrong order.

## Stack using two queues

| Way | push | pop |
|---|---|---|
| Costly push | O(n) | O(1) |
| Costly pop | O(1) | O(n) |

**Costly pop:** push = normal enqueue in q1. To pop, move all but the last element to q2. That last one is the answer.

> **Past paper (TRE 1):** `push(x) { q1.offer(x); }` is O(1), so here **pop is the costlier** operation.

## Queue or stack?

| Queue | Stack |
|---|---|
| **BFS**, level-order traversal | **DFS**, recursion |
| CPU ready queue, round robin | Undo, Back button |
| Printer spooling | Bracket checking |
| I/O buffers, pipes, asynchronous data transfer | Expression conversion |
| FIFO page replacement | Backtracking |

> **Past paper (TRE 2):** **Balancing of symbols** is not a use of a queue.

## Reversing a queue

- Use a **stack** (queue → stack → queue), or recursion.
- Queue a, b, c, d to d, c, b, a: **3 deletions and 3 additions** (TRE 3). Delete a, b, c, then add c, b, a after d.
- To reverse only the first k: put k elements on a stack, add them back, then move the other n − k elements from front to rear.

## Quick revision

- Insert at rear, delete at front. FIFO = LILO.
- Linear: full when rear = MAX − 1, count = rear − front + 1.
- Circular: full when (rear + 1) % n == front.
- One empty place → holds n − 1.
- Input-restricted = one end for **input**.
- Heap is best for a priority queue.
