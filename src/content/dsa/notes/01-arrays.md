# Arrays & Basics

**Our story.** Imran, the computer teacher of Sunrise School, is writing a small program to keep the marks of all the students. Ravi, Meena and Amit help him. Mr. Das, the clerk, wants every answer quickly. First they must decide how to keep the marks in memory.

## What is a data structure?

**Problem:** A bag full of loose papers also keeps the marks. But finding one paper takes an hour. The data needs an arrangement.

![Data structures are linear (array, linked list, stack, queue) or non-linear (tree, graph).](img/ds-types.svg)

A **data structure** is a way to organise and store data so that we can use and change it quickly.

| Type | Meaning | Examples |
|---|---|---|
| **Primitive** | Basic types, hold one value | int, char, float, double, pointer |
| **Non-primitive** | Built from primitive types | array, linked list, stack, tree |
| **Linear** | Elements stand in one line | array, linked list, stack, queue |
| **Non-linear** | One element can join many | **tree, graph** |
| **Static** | Size is fixed | array `int a[50]` |
| **Dynamic** | Size can grow or shrink while running | linked list, tree made with malloc |

- **Tree** = parent and child (hierarchy), like folders inside folders.
- **Graph** = many to many, like cities and roads.

![A static array always has 5 seats. A dynamic list adds a chair when it is needed.](img/static-dynamic-size.svg)

**ADT (Abstract Data Type):** tells **what** values and operations there are, but not **how** they are made. Stack, queue and list are ADTs.

![An ADT is like a TV remote. We see the buttons push, pop and top, but not how they work inside.](img/adt-remote.svg)

**Basic operations:** traversal (visit each element once), insertion, deletion, searching, sorting, updating, merging.

> **Past paper (TRE 3):** Encryption is **not** a basic operation on a data structure. Stack, queue and array are all **linear**, so the non-linear answer was "None".

> Q: Folders are kept inside folders. Which structure is it, tree or graph?
>
> **Tree.** It has parent and child.

> Q: Is a stack linear or non-linear?
>
> **Linear.**

> Q: "A stack has push and pop." This does not say array or linked list. What is this description called?
>
> An **ADT** (abstract data type).

## Array

**Problem:** Should Imran make 50 different variables for the marks of 50 students? No. One array with one name is enough.

An **array** stores elements of the **same type** in **side-by-side (contiguous)** memory, under one name.

- In C, the first index is **0** and the last is **size − 1**.
- Any element is reached directly by its index in **O(1)**. This is **random access**.
- To keep **different** types together, use a **structure** (`struct`).

![Five marks stand side by side in memory at addresses 1000, 1004, 1008, 1012 and 1016.](img/array-memory.svg)

| Work | Time |
|---|---|
| Read or change `a[i]` | O(1) |
| Linear search (not sorted) | O(n) |
| Binary search (sorted) | O(log n) |
| Insert or delete in the middle | O(n), because elements shift |

| Good points | Bad points |
|---|---|
| Fast access by index | Fixed size |
| Uses cache well (**spatial locality**) | Insertion and deletion need shifting |
| No extra memory for links | Needs one big free block; some space may be wasted |

> **Past paper (TRE 1, 2, 3):** The main advantage of an array is **random access using an index**. Arrays use **spatial locality**.

### How many elements shift?

**Problem:** Five children sit on a full bench, and a new child must sit in the third place. The others have to move.

![To insert 25 at position 3, the elements 30, 40 and 50 move one place to the right.](img/array-insert.svg)

![When position 2 is deleted, the three elements after it move one place to the left.](img/array-delete.svg)

Positions are counted from 1, with n elements.

- Insert at position k: **n − k + 1** shifts. (10 elements, position 4 → 7)
- Delete position k: **n − k** shifts. (15 elements, position 6 → 9)
- Average for deletion: **(n − 1)/2**. Average for insertion: **n/2**.

Inserting in a **sorted** array is still O(n). Binary search finds the place fast, but elements must still shift.

> Q: An array has 20 elements. We insert one at position 5. How many elements shift?
>
> 20 − 5 + 1 = **16**.

> Q: An array has 20 elements. We delete position 5. How many elements shift?
>
> 20 − 5 = **15**.

> Q: Which place is the worst for insertion?
>
> The **first**. All n elements move.

## Number of elements

For A[L..U]: **U − L + 1**. For more dimensions, multiply.

- A[−5..15] = 15 + 5 + 1 = **21**
- A[−3..5][2..9] = 9 × 8 = **72**

> Q: How many elements are in A[−3..12]?
>
> 12 + 3 + 1 = **16**.

> Q: How many elements are in A[1..6][0..4]?
>
> 6 × 5 = **30**.

## Address of an element

**Problem:** How does the computer find `a[40]` without counting from the start? It uses a small formula.

Here, **base** = address of the first element and **w** = bytes of one element.

### 1-D array

**Address of A[i] = base + w × (i − L)**

*Example:* A[1..50], base 1000, w = 4. A[10] = 1000 + 4 × 9 = **1036**.

> Q: A[0..99], base 2000, each element 2 bytes. Find the address of A[25].
>
> 2000 + 2 × 25 = **2050**.

### 2-D array

**Problem:** The marks are in a table, but memory is one long line. So the table must be cut into pieces. Cut by rows, or by columns?

![Row-major keeps a b c d e f. Column-major keeps a d b e c f.](img/row-column-major.svg)

First find how far we are from the start: **r** = i − first row, **c** = j − first column.

| Order | Stored | Address |
|---|---|---|
| **Row-major** (used by C) | Row after row | base + w × (r × **columns** + c) |
| **Column-major** | Column after column | base + w × (c × **rows** + r) |

*Example:* A[1..4][1..5], base 1000, w = 2. Find A[3][2]. Here r = 2, c = 1.

- Row-major: 1000 + 2 × (2 × 5 + 1) = **1022**
- Column-major: 1000 + 2 × (1 × 4 + 2) = **1012**

![Before A[3][2] there are two full rows and one more element, so 11 elements.](img/address-2d.svg)

In a square matrix, only the **main diagonal** elements have the same address in both orders.

**Going backwards** (address → element): (address − base) ÷ w = number of elements skipped. Divide it by the number of columns: the quotient is r, the remainder is c.

> Q: A[1..5][1..4], base 100, w = 1. Find A[2][3] in row-major.
>
> 100 + (1 × 4 + 2) = **106**.

> Q: The same array and element, but in column-major?
>
> 100 + (2 × 5 + 1) = **111**.

> Q: Which order does C use?
>
> **Row-major.**

### 3-D array

![Three pages, each with 4 rows and 5 columns. 33 elements come before a[1][2][3].](img/array-3d.svg)

For size n1 × n2 × n3, with distances e1, e2, e3:

- Row-major: base + w × [(e1 × n2 + e2) × n3 + e3]
- Column-major: base + w × [(e3 × n2 + e2) × n1 + e1]

*Example:* `int a[3][4][5]`, base 1000, w = 4. a[1][2][3]: (1 × 4 + 2) × 5 + 3 = 33 → 1000 + 132 = **1132**.

**Speed in C:** reading row by row is faster than column by column, because C is row-major.

> Q: `int a[2][3][4]`, base 0, w = 1, row-major. What is the address of a[1][1][1]?
>
> (1 × 3 + 1) × 4 + 1 = **17**.

## Sparse and special matrices

**Problem:** Mr. Das keeps a table of absent students. It is almost all zeros. Why should we save thousands of zeros?

![A 4 by 4 matrix with three non-zero values becomes a small table of row, column and value.](img/sparse-triplet.svg)

**Sparse matrix:** most elements are zero. For m × n: **number of zeros > (m × n)/2** (TRE 1).

To save space, keep only the non-zero elements:

- **Triplet form:** (row, column, value). With a header row, k non-zero elements need **(k + 1) × 3** numbers.
- **Linked list form:** each node has row, column, value and link(s).

| Matrix (n × n) | Rule | Most non-zero elements |
|---|---|---|
| **Diagonal** | Zero when i ≠ j | n |
| **Lower triangular** | Zero when i < j | n(n + 1)/2 |
| **Upper triangular** | Zero when i > j | n(n + 1)/2 |
| **Tridiagonal** | Main diagonal and the ones just above and below | **3n − 2** |

![The coloured boxes show which places can be non-zero in diagonal, lower, upper and tridiagonal matrices.](img/special-matrices.svg)

**Lower triangular stored row by row** (index from 1): elements before A[i][j] = **i(i − 1)/2 + (j − 1)**. For A[5][3]: 10 + 2 = 12. If the index starts from 0, use i(i + 1)/2 + j.

**Tridiagonal stored row by row** (index from 1): position = **2i + j − 2**.

> Q: A 10 × 10 matrix has 8 non-zero elements. How many numbers does the triplet form with a header row need?
>
> (8 + 1) × 3 = **27**, in place of 100.

> Q: What is the most non-zero elements in a tridiagonal 6 × 6 matrix?
>
> 3 × 6 − 2 = **16**.

> Q: How many elements can be non-zero in a lower triangular 10 × 10 matrix?
>
> 10 × 11 ÷ 2 = **55**.

## Arrays and strings in C

- A string ends with the **null character** `'\0'`.
- `char s[] = "HELLO"`: `strlen(s)` = **5**, but `sizeof(s)` = **6**.
- C does **not check** the array limit. Reading `a[10]` in `int a[10]` is **undefined behaviour**.
- `a[i]`, `*(a + i)`, `*(i + a)` and `i[a]` all mean the same.
- An array name cannot be changed: `a++` and `a = b` are **errors**.
- In a 2-D array, only the **first (row) size** may be left empty: `int a[][3]`.
- Missing values become 0: `int a[][3] = {1,2,3,4,5}` has 2 rows and a[1][2] = 0.

![HELLO takes six places, because the null character needs one place at the end.](img/string-null.svg)

| Declaration | Meaning |
|---|---|
| `int *p[10]` | Array of 10 pointers |
| `int (*q)[10]` | One pointer to an array of 10 ints |

![On the left, an array of four pointers. On the right, one pointer to an array of four numbers.](img/pointer-arrays.svg)

**Jagged array:** rows have different lengths. It is made with an array of row pointers, and it saves space.

![Three row pointers go to rows of length 5, 2 and 3.](img/jagged.svg)

**Dynamic array** (like C++ `vector`): when full, it **doubles** its size and copies everything. One append can cost O(n), but the average (**amortised**) cost is **O(1)**. Copies for 17 appends starting at size 1: 1 + 2 + 4 + 8 + 16 = **31**.

![The array grows from size 1 to 2, 4 and 8. Each time the old elements are copied.](img/dynamic-doubling.svg)

> Q: `char s[] = "RAVI"`. What are strlen and sizeof?
>
> strlen = **4**, sizeof = **5**.

> Q: What is `2[a]` if a = {5, 6, 7, 8}?
>
> The same as a[2], so **7**.

> Q: A dynamic array has 8 places and all are full. One more is added. How many old elements are copied?
>
> **8.** Then the size becomes 16.

## Quick revision

- Array: same type, contiguous, O(1) access, O(n) insert and delete.
- Row-major: r × columns + c. Column-major: c × rows + r.
- Count = U − L + 1.
- Sparse: more than half are zeros. Store triplets.
- Tridiagonal: 3n − 2. Triangular: n(n + 1)/2.
- ADT = what, not how.
