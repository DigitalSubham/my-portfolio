# K-maps

**Our story.** The equation of the machine is right, but it is long. More gates cost more money, and the team has only a little. Meena says, "In algebra I never know if it can be shorter." Imran draws a small table and says, "Now you will **see** it."

A K-map (Karnaugh map) is a table that helps us make a Boolean expression **as short as possible**.

## Basic idea

![A truth table with 4 rows becomes a map of 2 × 2 cells. The groups give A + B.](img/kmap-idea.svg)

![2, 3, 4 and 5 variables need 4, 8, 16 and 32 cells.](img/kmap-sizes.svg)

- n variables need **2ⁿ cells**. 3 variables = 8, 4 variables = 16, 6 variables = 64.
- Rows and columns are in **Gray order: 00, 01, 11, 10**. So neighbouring cells differ in only **one** variable.

**4-variable K-map (A is the first bit):**

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | m0 | m1 | m3 | m2 |
| **01** | m4 | m5 | m7 | m6 |
| **11** | m12 | m13 | m15 | m14 |
| **10** | m8 | m9 | m11 | m10 |

![A 4 × 4 map with cell numbers. The third row has 12, 13, 15, 14.](img/kmap-numbers.svg)

> **Exam trap:** the third row is **11**, not 10. So m12 comes before m8.

In a 3-variable map (A for rows, BC for columns), m7 is in row 1, **third** column.

![A map of 3 variables. The first row has m0, m1, m3, m2.](img/kmap-three.svg)

> Q: How many cells for 5 variables?
>
> **32**

> Q: Why is the order 00, 01, 11, 10, and not 00, 01, 10, 11?
>
> So that neighbours differ in only **one** variable (Gray order).

> Q: Where is m10 in a 4-variable map?
>
> 1010: row 10, column 10, the **last cell** of the last row.

## Neighbours

![m5 in the map. Its neighbours m1, m4, m7 and m13 are coloured.](img/kmap-neighbours.svg)

![m0 touches m2 over the side edge, and m8 over the top edge.](img/kmap-wrap.svg)

- Cells that share a side are neighbours.
- **Edges also touch:** left with right, and top with bottom. m0 and m2 are neighbours. So are m0 and m8.
- **Diagonal cells are not neighbours.**
- In a 4-variable map, each cell has 4 neighbours. m5 has m1, m4, m7 and m13.

> Q: Name the 4 neighbours of m0.
>
> **m1, m2, m4, m8**

> Q: Are m0 and m5 neighbours?
>
> **No.** They are diagonal: two bits are different.

## Rules for groups

![A group of 2 and a group of 4 are right. A group of 3 and a diagonal group are wrong.](img/group-rules.svg)

1. Group only **1s** (and don't-cares, if they help).
2. Group size must be **1, 2, 4, 8 or 16**. A group of 3 or 6 is wrong.
3. Make each group as **big** as possible.
4. Use as **few** groups as possible.
5. One cell can be in more than one group.
6. Every 1 must be covered.

**Result of a group:** keep the variables that **do not change**. Remove the ones that change.

| Group size | Variables removed | Left in a 4-variable map |
|---|---|---|
| 1 | 0 | 4 |
| 2 (pair) | 1 | 3 |
| 4 (quad) | 2 | 2 |
| 8 (octet) | 3 | 1 |
| 16 | 4 | 0, so F = 1 |

![1, 2, 4, 8, 16 cells leave 4, 3, 2, 1 letters and F = 1.](img/group-letters.svg)

Letters left = **n − k** for a group of 2ᵏ cells. A group of 8 in 5 variables leaves 2 letters.

**Common groups:**

- Four corners (0, 2, 8, 10) = **B'D'**
- Middle four (5, 7, 13, 15) = **BD**
- Top and bottom rows = **B'**

![The four corners are B'D'. The middle four are BD.](img/kmap-corners.svg)

Corners + middle = B'D' + BD = **B ⊙ D** (XNOR).

> Q: Can we make a group of 6 cells?
>
> **No.** Only 1, 2, 4, 8, 16.

> Q: A group of 4 in a 3-variable map leaves how many letters?
>
> 3 − 2 = **1**

> Q: Σm(4, 5, 6, 7) in a 3-variable map?
>
> **A**

## Solved example

F(A,B,C,D) = Σm(1, 3, 4, 5, 9, 11, 12, 13, 14, 15)

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 0 | 1 | 1 | 0 |
| **01** | 1 | 1 | 0 | 0 |
| **11** | 1 | 1 | 1 | 1 |
| **10** | 0 | 1 | 1 | 0 |

- 1, 3, 9, 11 → **B'D**
- 4, 5, 12, 13 → **BC'**
- 12, 13, 14, 15 → **AB**

F = **B'D + BC' + AB**. The group C'D (1, 5, 9, 13) is not needed, because all its cells are already covered.

![The solved map with three groups: B'D, BC' and AB.](img/kmap-solved.svg)

> Q: Simplify F(A, B, C) = Σm(0, 2, 4, 6).
>
> All have C = 0 → **C'**

> Q: Simplify F(A, B, C) = Σm(1, 3, 5, 7).
>
> **C**

## Don't-care (X)

**Problem:** The digit box of the scoreboard gets only 0 to 9. The codes 10 to 15 never come. So what should we write for them?

Some inputs never come, or their output does not matter. Mark them **X**.

- Take X as **1** if it makes a group bigger.
- Otherwise leave it.
- You do **not** have to cover every X.

*Example:* input is a BCD digit. F = 1 for digits 5 to 9. Codes 10 to 15 never come, so they are X.

F = **A + BD + BC**

![The codes 10 to 15 are X. With them the groups A, BD and BC become bigger.](img/kmap-dont-care.svg)

> **Past paper (TRE 3):** a don't-care shows that the value **does not affect the output**.

> Q: Must every X be covered?
>
> **No.** Use it only if it helps.

## POS from a K-map

![The zeros are in the cells 4, 5 and 6. They give (A' + B) and (A' + C).](img/kmap-pos.svg)

1. Group the **0s** (and helpful X).
2. In a sum term, a fixed **0** is written plain and a fixed **1** is written as the complement.
3. Multiply the terms.

*Example:* F(A,B,C) = Σm(0, 1, 2, 3, 7). Zeros are 4, 5, 6.

- 4, 5 → (A' + B)
- 4, 6 → (A' + C)
- F = **(A' + B)(A' + C)**

If the zeros are the four corners, F = **B + D**.

> Q: The zeros are 0, 1, 2, 3 in a 3-variable map. What is F in POS?
>
> A is fixed at 0 → F = **A**

## Prime implicants

| Word | Meaning |
|---|---|
| **Implicant** | Any correct group of 1s |
| **Prime implicant (PI)** | A group that **cannot be made bigger** |
| **Essential prime implicant (EPI)** | A PI that covers a **1 which no other PI covers** |

![A'C and AB are needed. BC is a correct group, but it is not needed.](img/prime-essential.svg)

- Every EPI **must** be in the answer.
- X cells do **not** make a PI essential.
- A function can have **no** EPI. Example: Σm(0, 1, 2, 5, 6, 7) has 6 PIs and 0 EPIs.
- The shortest answer may **not be unique**. Σm(0, 1, 5, 6, 7) = A'B' + AB + B'C, or A'B' + AB + AC.

![Six groups of two in a circle. No group is essential.](img/kmap-cycle.svg)

> Q: A group can still be made bigger. Is it a prime implicant?
>
> **No.**

> Q: Does a 1 covered by only one PI make that PI essential?
>
> **Yes.**

## When a K-map does not help

![The 1s of a 4-variable XOR look like a chessboard.](img/kmap-chess.svg)

XOR of 4 variables makes a **chessboard** pattern. No two 1s are neighbours. So the answer has all **8** minterms.

## Five variables

![Two maps, for A = 0 and A = 1. m3 and m19 are at the same place.](img/kmap-five.svg)

Use two 4-variable maps: one for A = 0 and one for A = 1. Cells at the **same place** in both maps are neighbours. m3 is a neighbour of m19, because 19 = 3 + 16.

K-maps are good for up to 4 or 5 variables.

> Q: Which cell in the second map is a neighbour of m5?
>
> 5 + 16 = **m21**

## Quine–McCluskey (tabulation) method

![0101 and 0111 become 01-1, and this is A'BD.](img/qm-combine.svg)

A table method for **more variables**. A computer can do it easily.

1. Group minterms by the **number of 1s**. 3 (0011) and 10 (1010) are in the group with two 1s.
2. Combine two terms that differ in **one bit**. Put a dash there. 0101 and 0111 → **01-1**
3. Repeat until nothing combines. Terms left are PIs.
4. Use a chart to choose the EPIs and the fewest other PIs.

Read a term: 1 = plain variable, 0 = complement, - = removed. **1-0-** = **AC'**

> Q: Combine 1000 and 1010.
>
> **10-0** = AB'D'

> Q: Can 0011 and 0101 be combined?
>
> **No.** Two bits are different.

## Quick revision

- Order: 00, 01, 11, 10.
- Groups: 1, 2, 4, 8, 16. Edges join. Diagonals do not.
- Bigger group = fewer letters.
- SOP: group 1s. POS: group 0s.
- X: use only if it helps.
- EPI = the only PI covering some 1.
