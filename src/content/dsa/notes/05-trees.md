# Trees

A **tree** is a non-linear structure that shows a **hierarchy**. It has one root and **no cycle**.

## Words to know

| Word | Meaning |
|---|---|
| **Root** | The top node |
| **Leaf** (external node) | A node with no child |
| **Internal node** | A node with at least one child |
| **Siblings** | Nodes with the same parent |
| **Ancestors** | Parent, grandparent … up to the root |
| **Degree of a node** | Number of its children |
| **Degree of a tree** | Largest degree of any node |
| **Depth (level) of a node** | Edges from the root to it. Root = 0 |
| **Height of a node** | Edges on the longest path down to a leaf. Leaf = 0 |

- A tree with n nodes has exactly **n − 1 edges**.
- There is exactly **one path** between any two nodes. Remove any edge and it breaks.
- **Forest** = a group of separate trees.

> **Exam trap:** Some questions start the root at level **1**. Then level i has at most 2ⁱ⁻¹ nodes. Always read the question.

## Binary tree

Each node has **at most 2** children. Here height is counted in edges.

| Fact | Formula |
|---|---|
| Most nodes at level i (root = 0) | 2ⁱ |
| Most nodes in height h | 2ʰ⁺¹ − 1 |
| Least nodes in height h | h + 1 |
| Most leaves in height h | 2ʰ |
| Least height with n nodes | ⌊log₂ n⌋ |
| Most height with n nodes | n − 1 |
| **Leaves** | **(nodes with two children) + 1** |
| NULL links with n nodes | **n + 1** |

*Example:* 15 leaves and 10 one-child nodes. Two-child nodes = 14. Total = 15 + 10 + 14 = **39**.

### Types of binary tree

| Type | Meaning |
|---|---|
| **Full / strict / proper** | Every node has **0 or 2** children |
| **Complete** | All levels full except maybe the last, which fills from the **left** |
| **Perfect** | All levels completely full |
| **Skewed (degenerate)** | Each node has one child, like a list. Height n − 1 |
| **Balanced** | Left and right heights differ by **at most 1** at every node |

- Perfect → complete and full. Complete does **not** always mean full.
- Strict tree with L leaves: total nodes = **2L − 1**. Least nodes for height h = 2h + 1.

**m-ary tree** (every internal node has m children): leaves = **(m − 1) × internal + 1**.

### Storing a tree in an array

| | Index starts at 0 | Index starts at 1 |
|---|---|---|
| Left child | 2i + 1 | 2i |
| Right child | 2i + 2 | 2i + 1 |
| Parent | ⌊(i − 1)/2⌋ | ⌊i/2⌋ |

A **complete** tree wastes no space. A right-skewed tree of n nodes needs 2ⁿ − 1 places.

## Traversals

| Name | Order |
|---|---|
| **Preorder** | Root, Left, Right |
| **Inorder** | Left, Root, Right |
| **Postorder** | Left, Right, Root |
| **Level order** | Level by level, left to right |

*Example:* root 50; children 30 and 70; 30 has 20, 40; 70 has 60, 80.

- Preorder: 50 30 20 40 70 60 80
- Inorder: 20 30 40 50 60 70 80
- Postorder: 20 40 30 60 80 70 50
- Level order: 50 30 70 20 40 60 80

The first three use a **stack** (or recursion). Level order uses a **queue**. All take O(n).

> **Past paper (TRE 1, 2):** "**Randomized traversal**" is not a binary tree technique. Preorder, inorder and postorder all are.

### Making the tree from traversals

- **Inorder + preorder**, or **inorder + postorder** → one fixed tree.
- **Preorder + postorder** → not fixed, except for a **strict** tree.

*Example:* Preorder A B D E C F, inorder D B E A C F.

1. First in preorder = root = **A**. (In postorder, the **last** is the root.)
2. In inorder, left of A is D B E and right of A is C F.
3. Left: root B with D and E. Right: root C with right child F.
4. Postorder = **D E B F C A**.

## Binary search tree (BST)

**Left is smaller, right is larger**, at every node.

- **Inorder gives sorted order.**
- Smallest = go left till the end. Largest = go right till the end.
- **Only preorder** (or only postorder) is enough to build a BST, because inorder is the sorted list.
- Search, insert and delete take **O(height)**: average **O(log n)**, worst **O(n)**. Inserting sorted keys makes a chain.

**Deletion:**

1. Leaf → just remove it.
2. One child → the child takes its place.
3. Two children → replace it with the **inorder successor** (smallest on the right) or the **inorder predecessor** (largest on the left).

**Search path check:** after going right from 50, every later key must be more than 50. So 50, 80, 60, **45** is not possible.

> **Past paper (TRE 3):** Values greater than a node are in its **right** subtree. Preorder 15 10 12 11 20 18 16 19 → postorder **11 12 10 16 19 18 20 15**.

### How many trees?

With n nodes: **C(2n, n)/(n + 1)** (Catalan): 1, 2, 5, **14**, **42** for n = 1 to 5.

- This is the number of binary tree **shapes**, and also of BSTs with n different keys. For 4 keys: **14** (TRE 3).
- Binary trees with **labels**: Catalan × n!. For 3 nodes: 5 × 6 = 30.
- BSTs with a **fixed root**: (ways on the left) × (ways on the right).

## AVL tree

An **AVL tree** is a BST that stays **balanced**. Made by Adelson-Velsky and Landis (1962).

**Balance factor = height of left − height of right**. It must be **−1, 0 or +1**.

| Case | New key is in | Fix |
|---|---|---|
| **LL** | Left of left | One **right** rotation |
| **RR** | Right of right | One **left** rotation |
| **LR** | Right of left | Left at the child, then right |
| **RL** | Left of right | Right at the child, then left |

*Examples:* insert 30, 20, 10 → LL → root 20. Insert 30, 10, 20 → LR → root **20** (the middle value).

- Search, insert and delete: **O(log n)** in the worst case.
- Insertion needs at most **2** single rotations. Deletion can need up to **O(log n)**.
- **Least nodes** for height h: N(h) = N(h − 1) + N(h − 2) + 1 → **1, 2, 4, 7, 12, 20, 33** for h = 0 to 6.
- Most height ≈ **1.44 log₂ n**.

## Red-black tree

A BST where each node is red or black:

1. The **root is black**. All NIL leaves are black.
2. A **red node cannot have a red child**.
3. Every path from a node to NIL has the **same number of black nodes** (black height).

A new node is inserted **red**. If it is the root, it becomes **black** (TRE 2).

| After insertion | Fix |
|---|---|
| Parent is black | Nothing |
| Parent red, **uncle red** | **Recolour**: parent and uncle black, grandparent red. Check again from the grandparent |
| Parent red, **uncle black** | **Rotate** and recolour |

- Height ≤ **2 log₂(n + 1)**. Longest path ≤ 2 × shortest path.
- Black height b → at least **2ᵇ − 1** keys.
- Search, insert, delete: O(log n).
- Used in C++ `map` and `set`, Java `TreeMap`, and the Linux CFS scheduler.

| AVL | Red-black |
|---|---|
| More strictly balanced | Less strict |
| Better for **many searches** | Better for **many inserts and deletes** |
| More rotations | Fewer rotations |

## Binary heap

A heap is a **complete binary tree**, usually kept in an array.

- **Max-heap:** parent ≥ children. The largest is at the root.
- **Min-heap:** parent ≤ children. The smallest is at the root.

| Operation | Time |
|---|---|
| See max (max-heap) | O(1) |
| Insert, delete max | O(log n) |
| Find min in a max-heap | O(n), it is in a leaf |
| Search any key | O(n) |
| **Build heap (bottom-up)** | **O(n)** |
| Heap sort | O(n log n) |

- **Insert:** put it at the end, then move it **up**.
- **Delete max:** put the **last** element at the root, then move it **down** (swap with the bigger child).
- **Build:** start from the last internal node (index ⌊n/2⌋ − 1, from 0) and move each down.
- Leaves = ⌈n/2⌉. Height = ⌊log₂ n⌋.

*Example:* build from [4, 10, 3, 5, 1] → **[10, 5, 3, 4, 1]**. Insert 12 → **[12, 5, 10, 4, 1, 3]**. Delete max → [10, 5, 3, 4, 1].

## B-tree and B+ tree

These are search trees with **many keys in one node**. They are short, so they need **fewer disk reads**. Databases use them.

**B-tree of order m** (m = most children):

| | Most | Least |
|---|---|---|
| Children | m | ⌈m/2⌉ (root: 2, if not a leaf) |
| Keys | **m − 1** | **⌈m/2⌉ − 1** (root: 1) |

- All **leaves are at the same level**. Keys in a node are sorted.
- Most keys with height h: **mʰ⁺¹ − 1**.
- **Insertion:** add in a leaf. If it has too many keys, **split** it and send the **middle key up**.

*Example (order 3):* insert 10, 20, 30 → root 20, leaves 10 and 30. Insert 40, 50 → root **20 40**, leaves 10, 30, 50.

| B-tree | B+ tree |
|---|---|
| Data in all nodes | Data **only in leaves** |
| Search may stop early | Search always goes to a leaf |
| Leaves not linked | **Leaves are linked**, so range search is fast |

## Other trees

- **Expression tree:** operands are leaves, operators are inside. Inorder gives infix, preorder gives prefix, postorder gives postfix.
- **Threaded tree:** empty links are used. An empty **right** link points to the **inorder successor**, an empty **left** link to the **inorder predecessor**. Inorder then needs no stack.
- **General tree → binary tree:** left link = **first child**, right link = **next sibling**. For a forest, the roots are joined as siblings.
- **Trie (prefix tree):** one letter per step. Searching a word of length L takes **O(L)**. Used in autocomplete, dictionaries and IP routing (longest prefix match).
- **Huffman tree:** joins the two **smallest** frequencies again and again. Used in data compression.

**Uses of trees:** file systems, syntax trees in compilers, routing tables, database indexes, priority queues.

## Time of all trees

| Tree | Average search | Worst search |
|---|---|---|
| Binary tree | O(n) | O(n) |
| BST | O(log n) | **O(n)** |
| AVL, red-black, B-tree | O(log n) | O(log n) |

## Quick revision

- Edges = n − 1. Leaves = two-child nodes + 1. NULL links = n + 1.
- Inorder of a BST = sorted.
- Preorder + postorder do not fix a tree.
- AVL: −1, 0, +1. Least nodes: 1, 2, 4, 7, 12, 20.
- Red-black: new node red, root black.
- Build heap = O(n).
- B-tree order m: m − 1 keys at most.
