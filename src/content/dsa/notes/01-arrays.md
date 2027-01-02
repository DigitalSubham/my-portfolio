# Arrays & Basics

## What is a data structure?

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

**ADT (Abstract Data Type):** tells **what** values and operations there are, but not **how** they are made. Stack, queue and list are ADTs.

**Basic operations:** traversal (visit each element once), insertion, deletion, searching, sorting, updating, merging.

> **Past paper (TRE 3):** Encryption is **not** a basic operation on a data structure. Stack, queue and array are all **linear**, so the non-linear answer was "None".

## Array

An **array** stores elements of the **same type** in **side-by-side (contiguous)** memory, under one name.

- In C, the first index is **0** and the last is **size − 1**.
- Any element is reached directly by its index in **O(1)**. This is **random access**.
- To keep **different** types together, use a **structure** (`struct`).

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

Positions are counted from 1, with n elements.

- Insert at position k: **n − k + 1** shifts. (10 elements, position 4 → 7)
- Delete position k: **n − k** shifts. (15 elements, position 6 → 9)
- Average for deletion: **(n − 1)/2**. Average for insertion: **n/2**.

Inserting in a **sorted** array is still O(n). Binary search finds the place fast, but elements must still shift.

## Number of elements

For A[L..U]: **U − L + 1**. For more dimensions, multiply.

- A[−5..15] = 15 + 5 + 1 = **21**
- A[−3..5][2..9] = 9 × 8 = **72**

## Address of an element

Here, **base** = address of the first element and **w** = bytes of one element.

### 1-D array

**Address of A[i] = base + w × (i − L)**

*Example:* A[1..50], base 1000, w = 4. A[10] = 1000 + 4 × 9 = **1036**.

### 2-D array

First find how far we are from the start: **r** = i − first row, **c** = j − first column.

| Order | Stored | Address |
|---|---|---|
| **Row-major** (used by C) | Row after row | base + w × (r × **columns** + c) |
| **Column-major** | Column after column | base + w × (c × **rows** + r) |

*Example:* A[1..4][1..5], base 1000, w = 2. Find A[3][2]. Here r = 2, c = 1.

- Row-major: 1000 + 2 × (2 × 5 + 1) = **1022**
- Column-major: 1000 + 2 × (1 × 4 + 2) = **1012**

In a square matrix, only the **main diagonal** elements have the same address in both orders.

**Going backwards** (address → element): (address − base) ÷ w = number of elements skipped. Divide it by the number of columns: the quotient is r, the remainder is c.

### 3-D array

For size n1 × n2 × n3, with distances e1, e2, e3:

- Row-major: base + w × [(e1 × n2 + e2) × n3 + e3]
- Column-major: base + w × [(e3 × n2 + e2) × n1 + e1]

*Example:* `int a[3][4][5]`, base 1000, w = 4. a[1][2][3]: (1 × 4 + 2) × 5 + 3 = 33 → 1000 + 132 = **1132**.

**Speed in C:** reading row by row is faster than column by column, because C is row-major.

## Sparse and special matrices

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

**Lower triangular stored row by row** (index from 1): elements before A[i][j] = **i(i − 1)/2 + (j − 1)**. For A[5][3]: 10 + 2 = 12. If the index starts from 0, use i(i + 1)/2 + j.

**Tridiagonal stored row by row** (index from 1): position = **2i + j − 2**.

## Arrays and strings in C

- A string ends with the **null character** `'\0'`.
- `char s[] = "HELLO"`: `strlen(s)` = **5**, but `sizeof(s)` = **6**.
- C does **not check** the array limit. Reading `a[10]` in `int a[10]` is **undefined behaviour**.
- `a[i]`, `*(a + i)`, `*(i + a)` and `i[a]` all mean the same.
- An array name cannot be changed: `a++` and `a = b` are **errors**.
- In a 2-D array, only the **first (row) size** may be left empty: `int a[][3]`.
- Missing values become 0: `int a[][3] = {1,2,3,4,5}` has 2 rows and a[1][2] = 0.

| Declaration | Meaning |
|---|---|
| `int *p[10]` | Array of 10 pointers |
| `int (*q)[10]` | One pointer to an array of 10 ints |

**Jagged array:** rows have different lengths. It is made with an array of row pointers, and it saves space.

**Dynamic array** (like C++ `vector`): when full, it **doubles** its size and copies everything. One append can cost O(n), but the average (**amortised**) cost is **O(1)**. Copies for 17 appends starting at size 1: 1 + 2 + 4 + 8 + 16 = **31**.

## Quick revision

- Array: same type, contiguous, O(1) access, O(n) insert and delete.
- Row-major: r × columns + c. Column-major: c × rows + r.
- Count = U − L + 1.
- Sparse: more than half are zeros. Store triplets.
- Tridiagonal: 3n − 2. Triangular: n(n + 1)/2.
- ADT = what, not how.
