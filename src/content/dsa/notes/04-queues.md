# Queues

**Our story.** It is lunch time and the children stand in a line at the school canteen. The one who came first gets food first. In the lab, 30 computers send pages to one printer, and the same rule works there.

## What is a queue?

**Problem:** Amit comes last but wants food first. In a stack he would get it. In a queue he must wait.

![Ravi is at the front and leaves first. New children join at the rear, after Sita.](img/queue-line.svg)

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

> Q: enqueue 4, enqueue 7, dequeue, enqueue 2, dequeue. What is left?
>
> **2.** First 4 went out, then 7.

> Q: At which end do we delete?
>
> At the **front**.

## Linear queue with an array

**Problem:** Two children have left, two places in front are empty, but the program says "no place". Why?

Start with **front = rear = −1**.

- **enqueue:** if `rear == MAX - 1`, overflow. If the queue was empty, set front = 0. Then `Q[++rear] = x`.
- **dequeue:** if empty, underflow. Else take `Q[front]`. If it was the last element, set both to −1. Otherwise front++.
- **Empty:** front == −1, or front > rear (when the indexes are never reset).
- **Number of elements = rear − front + 1**

**Problem:** the places freed at the front are **not used again**. So it can say "overflow" even when there are empty places. We could shift all elements after each delete, but then dequeue becomes O(n).

![Places 0 and 1 are empty, but rear is at the last place 4, so the queue says overflow.](img/linear-waste.svg)

> **Past paper (TRE 2):** For overflow in a linear queue of MAX_SIZE, the key had "More than one": rear = MAX_SIZE − 1 if rear is the **last element**, rear = MAX_SIZE if rear is the **next free place**.

> Q: front = 3 and rear = 8. How many elements are there?
>
> 8 − 3 + 1 = **6**.

> Q: MAX = 10. What is rear when the linear queue is full?
>
> **9.**

## Circular queue (ring buffer)

**Problem:** The canteen now puts its chairs in a circle. After the last chair comes the first chair again, so an empty chair is never wasted.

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

![Empty: front = rear. Full: one place is kept empty. If all were filled, front = rear again.](img/ring-empty-full.svg)

*Example (way 1):* n = 5. Insert 10, 20, 30, 40, 50. Delete two. Insert 60, 70. Now 60 goes to place 0 and 70 to place 1. So **front = 2, rear = 1**, and the queue is full.

![Five places in a circle. 30, 40, 50 are in places 2, 3, 4. New 60 and 70 are in places 0 and 1.](img/circular-queue.svg)

**Uses:** round robin CPU scheduling, keyboard and I/O buffers, traffic lights.

> **Past paper (TRE 1, 2):** Another name for circular queue is **ring buffer**. It is needed to **avoid wasting memory**. Empty condition: front = rear = −1.

> Q: n = 8 and rear = 7. Where does rear go next?
>
> (7 + 1) % 8 = **0**.

> Q: n = 8, one place kept empty, front = 6, rear = 2. How many elements?
>
> (2 − 6 + 8) % 8 = **4**.

> Q: A circular queue of size 10 keeps one place empty. How many elements can it hold?
>
> **9.**

## Queue with a linked list

![front is at 10 and rear is at 30. Nodes leave at the front and join after the rear.](img/queue-linked.svg)

- Keep two pointers. **Insert after rear, delete at front.** Both O(1).
- Insert: `rear->next = t; rear = t;`
- When the last node is deleted, also set **rear = NULL**.
- Overflow only when memory is finished.
- With only a front pointer, enqueue takes O(n).
- With a **circular** list, only the rear pointer is enough, because `rear->next` is the front.
- The front must be at the head. Deleting from the tail of a singly list is O(n).

> Q: The last node is deleted, and only front is set to NULL. What is forgotten?
>
> **rear** must also become NULL.

## Deque (double-ended queue)

**Problem:** A bus has a door in front and a door at the back. Children can get in and get out at both.

![Insert and delete are possible at the front and at the rear.](img/deque-ends.svg)

Insert and delete at **both ends**.

| Type | Insert | Delete |
|---|---|---|
| **Input-restricted** | One end only | Both ends |
| **Output-restricted** | Both ends | One end only |

![Input-restricted: insert at one end, delete at both. Output-restricted: insert at both, delete at one.](img/restricted-deque.svg)

- It can work as a **stack** and as a **queue**.
- In a circular array, InsertFront does `front = (front - 1 + n) % n`.
- With a doubly list, all four operations are O(1).
- With a **singly** list, **DeleteRear is O(n)** (TRE 2).
- In C++: `push_front`, `push_back`, `pop_front`, `pop_back`.

**Uses:** palindrome check (compare both ends, n/2 comparisons), sliding window maximum, work-stealing job scheduling.

![A window of three numbers 2, 12, 3 moves over the array. Its maximum is 12.](img/sliding-window.svg)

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

> Q: InsertRear(5), InsertFront(3), InsertRear(8), DeleteFront(). What is in the deque?
>
> **5 8.**

> Q: In an input-restricted deque, at how many ends can we delete?
>
> At **both** ends.

## Priority queue

**Problem:** In the hospital, Amit had an accident and came third. Will the doctor see him after the child with a cold? No.

![The patients came as Ravi 2, Meena 3, Amit 9, Sita 1. The doctor sees 9, 3, 2, 1.](img/priority-hospital.svg)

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

> Q: Insert 7, 2, 9, 4 in an ascending (min) priority queue. Which leaves first?
>
> **2.**

> Q: Which structure gives O(log n) for both insert and delete?
>
> A **binary heap**.

> Q: The priority queue is a sorted array. What is the time of insert?
>
> **O(n)**.

## Queue using two stacks

**Problem:** Ravi has only piles of plates, but he needs a line. Can two piles work as one line?

![New elements 3 and 4 are on S1. Element 2 is on S2 and goes out next.](img/queue-two-stacks.svg)

| Way | enqueue | dequeue |
|---|---|---|
| Costly enqueue | O(n) | O(1) |
| Costly dequeue | O(1) | O(n) at worst, but **O(1) on average (amortised)** |

**Costly dequeue:** push new elements on S1. To delete, pop from S2. If S2 is **empty**, first move **all** of S1 to S2. The top of S2 is the front of the queue.

> **Exam trap:** Move S1 to S2 **only when S2 is empty**. Moving every time gives a wrong order.

> Q: S1 has 5, 6 (6 on top) and S2 is empty. Now dequeue. What comes out?
>
> Move all to S2, and **5** comes on top and goes out.

> Q: S2 is not empty. Do we move S1 now?
>
> **No.** Just pop from S2.

## Stack using two queues

![1, 2 and 3 move from q1 to q2. The last one, 4, is the answer.](img/stack-two-queues.svg)

| Way | push | pop |
|---|---|---|
| Costly push | O(n) | O(1) |
| Costly pop | O(1) | O(n) |

**Costly pop:** push = normal enqueue in q1. To pop, move all but the last element to q2. That last one is the answer.

> **Past paper (TRE 1):** `push(x) { q1.offer(x); }` is O(1), so here **pop is the costlier** operation.

> Q: push is a simple enqueue. What is the time of pop for n elements?
>
> **O(n).**

## Queue or stack?

![1 2 3 4 go in. A queue gives 1 2 3 4, but a stack gives 4 3 2 1.](img/fifo-lifo.svg)

| Queue | Stack |
|---|---|
| **BFS**, level-order traversal | **DFS**, recursion |
| CPU ready queue, round robin | Undo, Back button |
| Printer spooling | Bracket checking |
| I/O buffers, pipes, asynchronous data transfer | Expression conversion |
| FIFO page replacement | Backtracking |

> **Past paper (TRE 2):** **Balancing of symbols** is not a use of a queue.

> Q: Pages are waiting for one printer. Queue or stack?
>
> **Queue.**

> Q: Does BFS use a queue or a stack?
>
> A **queue**.

## Reversing a queue

![The queue a b c d goes on a stack and comes back as d c b a.](img/reverse-queue.svg)

- Use a **stack** (queue → stack → queue), or recursion.
- Queue a, b, c, d to d, c, b, a: **3 deletions and 3 additions** (TRE 3). Delete a, b, c, then add c, b, a after d.
- To reverse only the first k: put k elements on a stack, add them back, then move the other n − k elements from front to rear.

> Q: The queue is 1 2 3 4 5. Reverse only the first 3. What is the result?
>
> **3 2 1 4 5.**

## Quick revision

- Insert at rear, delete at front. FIFO = LILO.
- Linear: full when rear = MAX − 1, count = rear − front + 1.
- Circular: full when (rear + 1) % n == front.
- One empty place → holds n − 1.
- Input-restricted = one end for **input**.
- Heap is best for a priority queue.
