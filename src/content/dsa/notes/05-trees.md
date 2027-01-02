# Trees

**Our story.** Sunrise School has a principal. Under the principal there are teachers, and under each teacher there are class monitors. Imran draws this on the board, and it looks like a tree upside down: the root is at the top and the leaves are at the bottom.

A **tree** is a non-linear structure that shows a **hierarchy**. It has one root and **no cycle**.

## Words to know

![A is the root. B and C are siblings. D, E and F are leaves.](img/tree-words.svg)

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

> Q: A tree has 25 nodes. How many edges?
>
> **24.**

> Q: B has children D, E and F. What is the degree of B?
>
> **3.**

> Q: What is the height of a tree that has only the root?
>
> **0**, when we count edges.

## Binary tree

![Level 0 has 1 node, level 1 has 2 and level 2 has 4. In all there are 7 nodes.](img/tree-levels.svg)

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

![Four small trees: full, complete, perfect and skewed.](img/tree-types.svg)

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

> Q: What is the most number of nodes in a binary tree of height 3?
>
> 2⁴ − 1 = **15**.

> Q: A tree has 8 leaves. How many nodes have two children?
>
> **7.**

> Q: A strict binary tree has 10 leaves. How many nodes in all?
>
> 2 × 10 − 1 = **19**.

### Storing a tree in an array

**Problem:** A tree has arrows, but an array has only places. How do we find the children without arrows? By a small sum.

![The tree A B C D E F is kept in places 0 to 5. The children of place 1 are in places 3 and 4.](img/tree-array.svg)

| | Index starts at 0 | Index starts at 1 |
|---|---|---|
| Left child | 2i + 1 | 2i |
| Right child | 2i + 2 | 2i + 1 |
| Parent | ⌊(i − 1)/2⌋ | ⌊i/2⌋ |

A **complete** tree wastes no space. A right-skewed tree of n nodes needs 2ⁿ − 1 places.

> Q: Index starts at 0. Where are the children of place 4?
>
> Places **9** and **10**.

> Q: Index starts at 1. Where is the parent of place 11?
>
> Place **5**.

## Traversals

**Problem:** The principal wants to visit every room of the school once. In which order should the rooms be visited?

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

![The same tree in three orders. Preorder has the root first, inorder in the middle and postorder last.](img/traversals.svg)

![Level order goes floor by floor: 50, then 30 70, then 20 40 60 80.](img/level-order.svg)

The first three use a **stack** (or recursion). Level order uses a **queue**. All take O(n).

> **Past paper (TRE 1, 2):** "**Randomized traversal**" is not a binary tree technique. Preorder, inorder and postorder all are.

### Making the tree from traversals

![A is the root. D B E are on its left and C F are on its right.](img/build-tree.svg)

- **Inorder + preorder**, or **inorder + postorder** → one fixed tree.
- **Preorder + postorder** → not fixed, except for a **strict** tree.

*Example:* Preorder A B D E C F, inorder D B E A C F.

1. First in preorder = root = **A**. (In postorder, the **last** is the root.)
2. In inorder, left of A is D B E and right of A is C F.
3. Left: root B with D and E. Right: root C with right child F.
4. Postorder = **D E B F C A**.

> Q: Preorder is 1 2 3 and inorder is 2 1 3. What is the postorder?
>
> Root 1, left 2, right 3 → **2 3 1**.

> Q: In postorder, where is the root?
>
> It is the **last** one.

> Q: Preorder and postorder are given. Can we always make one tree?
>
> **No**, only if the tree is strict.

## Binary search tree (BST)

**Problem:** Mr. Das keeps the roll numbers so that he can throw away half of them at every question: smaller to the left, larger to the right.

![50 is the root. Smaller keys are on the left and larger keys on the right.](img/bst.svg)

**Left is smaller, right is larger**, at every node.

- **Inorder gives sorted order.**
- Smallest = go left till the end. Largest = go right till the end.
- **Only preorder** (or only postorder) is enough to build a BST, because inorder is the sorted list.
- Search, insert and delete take **O(height)**: average **O(log n)**, worst **O(n)**. Inserting sorted keys makes a chain.

![30 20 40 10 makes a good tree, but 10 20 30 40 makes a chain.](img/bst-chain.svg)

**Deletion:**

1. Leaf → just remove it.
2. One child → the child takes its place.
3. Two children → replace it with the **inorder successor** (smallest on the right) or the **inorder predecessor** (largest on the left).

![50 is deleted. The smallest key on its right side, 60, takes its place.](img/bst-delete.svg)

**Search path check:** after going right from 50, every later key must be more than 50. So 50, 80, 60, **45** is not possible.

> **Past paper (TRE 3):** Values greater than a node are in its **right** subtree. Preorder 15 10 12 11 20 18 16 19 → postorder **11 12 10 16 19 18 20 15**.

### How many trees?

![The five shapes that three nodes can make.](img/five-shapes.svg)

With n nodes: **C(2n, n)/(n + 1)** (Catalan): 1, 2, 5, **14**, **42** for n = 1 to 5.

- This is the number of binary tree **shapes**, and also of BSTs with n different keys. For 4 keys: **14** (TRE 3).
- Binary trees with **labels**: Catalan × n!. For 3 nodes: 5 × 6 = 30.
- BSTs with a **fixed root**: (ways on the left) × (ways on the right).

> Q: Insert 40, 20, 60, 10, 30 in a BST. What is the inorder?
>
> **10 20 30 40 60.** It is always sorted.

> Q: In the same tree, 40 is deleted. Which key can replace it?
>
> Successor **60** or predecessor **30**.

> Q: How many BSTs can be made with 3 different keys?
>
> **5.**

> Q: Keys 1 to 5 and the root must be 3. How many BSTs?
>
> 2 on the left × 2 on the right = **4**.

## AVL tree

**Problem:** The chain is a problem, because search becomes slow. Can the tree repair itself each time it starts to lean?

An **AVL tree** is a BST that stays **balanced**. Made by Adelson-Velsky and Landis (1962).

**Balance factor = height of left − height of right**. It must be **−1, 0 or +1**.

![Each node shows its balance factor. All are 0 or −1, so the tree is AVL.](img/balance-factor.svg)

| Case | New key is in | Fix |
|---|---|---|
| **LL** | Left of left | One **right** rotation |
| **RR** | Right of right | One **left** rotation |
| **LR** | Right of left | Left at the child, then right |
| **RL** | Left of right | Right at the child, then left |

*Examples:* insert 30, 20, 10 → LL → root 20. Insert 30, 10, 20 → LR → root **20** (the middle value).

![30, 20, 10 stand in a straight line. One right rotation makes 20 the root.](img/avl-ll.svg)

![30, 10, 20 make a bend. Two rotations make 20 the root.](img/avl-lr.svg)

- Search, insert and delete: **O(log n)** in the worst case.
- Insertion needs at most **2** single rotations. Deletion can need up to **O(log n)**.
- **Least nodes** for height h: N(h) = N(h − 1) + N(h − 2) + 1 → **1, 2, 4, 7, 12, 20, 33** for h = 0 to 6.
- Most height ≈ **1.44 log₂ n**.

> Q: Insert 10, 20, 30. Which case is it, and which rotation?
>
> **RR**, one **left** rotation. The root becomes 20.

> Q: Insert 10, 30, 20. Which case is it?
>
> **RL.** The root becomes 20.

> Q: The left height is 3 and the right height is 1. Is this allowed in AVL?
>
> 3 − 1 = **+2**, so **no**.

## Red-black tree

**Problem:** AVL repairs very often. For a list that changes all day, Imran wants a tree that is a little less strict.

A BST where each node is red or black:

1. The **root is black**. All NIL leaves are black.
2. A **red node cannot have a red child**.
3. Every path from a node to NIL has the **same number of black nodes** (black height).

![40 is black at the root. 20 is red with black children. 60 is black with a red child.](img/red-black.svg)

A new node is inserted **red**. If it is the root, it becomes **black** (TRE 2).

| After insertion | Fix |
|---|---|
| Parent is black | Nothing |
| Parent red, **uncle red** | **Recolour**: parent and uncle black, grandparent red. Check again from the grandparent |
| Parent red, **uncle black** | **Rotate** and recolour |

![If the uncle is red, we only change colours. If the uncle is black, we rotate.](img/red-black-fix.svg)

- Height ≤ **2 log₂(n + 1)**. Longest path ≤ 2 × shortest path.
- Black height b → at least **2ᵇ − 1** keys.
- Search, insert, delete: O(log n).
- Used in C++ `map` and `set`, Java `TreeMap`, and the Linux CFS scheduler.

| AVL | Red-black |
|---|---|
| More strictly balanced | Less strict |
| Better for **many searches** | Better for **many inserts and deletes** |
| More rotations | Fewer rotations |

> Q: Which colour does a new node get?
>
> **Red.** If it is the root, it becomes black.

> Q: Parent is red and uncle is also red. What is the fix?
>
> **Recolour.**

> Q: There are many searches and few changes. AVL or red-black?
>
> **AVL.**

## Binary heap

**Problem:** The school wants to know only one thing again and again: who has the highest marks now? Full sorting is too much work for this.

![A max-heap with 12 at the root. In the array it is 12 10 8 4 5 3.](img/heap-max.svg)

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

![The array 4 10 3 5 1 becomes the heap 10 5 3 4 1.](img/heap-build.svg)

![12 is put at the end and goes up two times, to the root.](img/heap-insert.svg)

![12 leaves. The last element 3 goes to the root and then down.](img/heap-delete.svg)

*Example:* build from [4, 10, 3, 5, 1] → **[10, 5, 3, 4, 1]**. Insert 12 → **[12, 5, 10, 4, 1, 3]**. Delete max → [10, 5, 3, 4, 1].

> Q: Is [20, 15, 18, 8, 16] a max-heap?
>
> **No.** 15 has the child 16, which is bigger.

> Q: A heap has 9 elements. How many are leaves?
>
> ⌈9/2⌉ = **5**.

> Q: Where is the smallest element of a max-heap?
>
> In one of the **leaves**.

## B-tree and B+ tree

**Problem:** The data of lakhs of students is on the disk, and each disk read is slow. So each node should hold many keys, and the tree should be short.

![A node with 10 20 30 is too full. 20 goes up, and 10 and 30 become two leaves.](img/btree-split.svg)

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

![All data is in the leaves, and each leaf has a link to the next leaf.](img/bplus-leaves.svg)

> Q: What is the most number of keys in a node of a B-tree of order 5?
>
> **4.**

> Q: And the least number of children of an inner node (not the root) of order 5?
>
> ⌈5/2⌉ = **3**.

> Q: Find all roll numbers from 100 to 200. B-tree or B+ tree?
>
> **B+ tree**, because the leaves are linked.

## Other trees

- **Expression tree:** operands are leaves, operators are inside. Inorder gives infix, preorder gives prefix, postorder gives postfix.
- **Threaded tree:** empty links are used. An empty **right** link points to the **inorder successor**, an empty **left** link to the **inorder predecessor**. Inorder then needs no stack.
- **General tree → binary tree:** left link = **first child**, right link = **next sibling**. For a forest, the roots are joined as siblings.
- **Trie (prefix tree):** one letter per step. Searching a word of length L takes **O(L)**. Used in autocomplete, dictionaries and IP routing (longest prefix match).
- **Huffman tree:** joins the two **smallest** frequencies again and again. Used in data compression.

![The tree of (a + b) * (c − d). The signs are inside and the letters are leaves.](img/expression-tree.svg)

![Dotted threads go from 20 to 30 and from 40 to 50, the next keys in inorder.](img/threaded-tree.svg)

![A has children B, C, D. In the binary tree, B is on the left and C and D follow on the right.](img/general-binary.svg)

![The words CAT, CAR and DOG in a trie. CAT and CAR share C and A.](img/trie.svg)

**Uses of trees:** file systems, syntax trees in compilers, routing tables, database indexes, priority queues.

> Q: Which traversal of an expression tree gives postfix?
>
> **Postorder.**

> Q: You type "ca" and the phone shows "cat" and "car". Which tree is this?
>
> A **trie**.

> Q: In a threaded tree, where does an empty right link point?
>
> To the **inorder successor**.

## Time of all trees

| Tree | Average search | Worst search |
|---|---|---|
| Binary tree | O(n) | O(n) |
| BST | O(log n) | **O(n)** |
| AVL, red-black, B-tree | O(log n) | O(log n) |

> Q: In which search tree can the worst search be O(n)?
>
> A simple **BST**, when it becomes a chain.

## Quick revision

- Edges = n − 1. Leaves = two-child nodes + 1. NULL links = n + 1.
- Inorder of a BST = sorted.
- Preorder + postorder do not fix a tree.
- AVL: −1, 0, +1. Least nodes: 1, 2, 4, 7, 12, 20.
- Red-black: new node red, root black.
- Build heap = O(n).
- B-tree order m: m − 1 keys at most.
