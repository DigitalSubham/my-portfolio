# K-maps

A K-map (Karnaugh map) is a table that helps us make a Boolean expression **as short as possible**.

## Basic idea

- n variables need **2ⁿ cells**. 3 variables = 8, 4 variables = 16, 6 variables = 64.
- Rows and columns are in **Gray order: 00, 01, 11, 10**. So neighbouring cells differ in only **one** variable.

**4-variable K-map (A is the first bit):**

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | m0 | m1 | m3 | m2 |
| **01** | m4 | m5 | m7 | m6 |
| **11** | m12 | m13 | m15 | m14 |
| **10** | m8 | m9 | m11 | m10 |

> **Exam trap:** the third row is **11**, not 10. So m12 comes before m8.

In a 3-variable map (A for rows, BC for columns), m7 is in row 1, **third** column.

## Neighbours

- Cells that share a side are neighbours.
- **Edges also touch:** left with right, and top with bottom. m0 and m2 are neighbours. So are m0 and m8.
- **Diagonal cells are not neighbours.**
- In a 4-variable map, each cell has 4 neighbours. m5 has m1, m4, m7 and m13.

## Rules for groups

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

Letters left = **n − k** for a group of 2ᵏ cells. A group of 8 in 5 variables leaves 2 letters.

**Common groups:**

- Four corners (0, 2, 8, 10) = **B'D'**
- Middle four (5, 7, 13, 15) = **BD**
- Top and bottom rows = **B'**

Corners + middle = B'D' + BD = **B ⊙ D** (XNOR).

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

## Don't-care (X)

Some inputs never come, or their output does not matter. Mark them **X**.

- Take X as **1** if it makes a group bigger.
- Otherwise leave it.
- You do **not** have to cover every X.

*Example:* input is a BCD digit. F = 1 for digits 5 to 9. Codes 10 to 15 never come, so they are X.

F = **A + BD + BC**

> **Past paper (TRE 3):** a don't-care shows that the value **does not affect the output**.

## POS from a K-map

1. Group the **0s** (and helpful X).
2. In a sum term, a fixed **0** is written plain and a fixed **1** is written as the complement.
3. Multiply the terms.

*Example:* F(A,B,C) = Σm(0, 1, 2, 3, 7). Zeros are 4, 5, 6.

- 4, 5 → (A' + B)
- 4, 6 → (A' + C)
- F = **(A' + B)(A' + C)**

If the zeros are the four corners, F = **B + D**.

## Prime implicants

| Word | Meaning |
|---|---|
| **Implicant** | Any correct group of 1s |
| **Prime implicant (PI)** | A group that **cannot be made bigger** |
| **Essential prime implicant (EPI)** | A PI that covers a **1 which no other PI covers** |

- Every EPI **must** be in the answer.
- X cells do **not** make a PI essential.
- A function can have **no** EPI. Example: Σm(0, 1, 2, 5, 6, 7) has 6 PIs and 0 EPIs.
- The shortest answer may **not be unique**. Σm(0, 1, 5, 6, 7) = A'B' + AB + B'C, or A'B' + AB + AC.

## When a K-map does not help

XOR of 4 variables makes a **chessboard** pattern. No two 1s are neighbours. So the answer has all **8** minterms.

## Five variables

Use two 4-variable maps: one for A = 0 and one for A = 1. Cells at the **same place** in both maps are neighbours. m3 is a neighbour of m19, because 19 = 3 + 16.

K-maps are good for up to 4 or 5 variables.

## Quine–McCluskey (tabulation) method

A table method for **more variables**. A computer can do it easily.

1. Group minterms by the **number of 1s**. 3 (0011) and 10 (1010) are in the group with two 1s.
2. Combine two terms that differ in **one bit**. Put a dash there. 0101 and 0111 → **01-1**
3. Repeat until nothing combines. Terms left are PIs.
4. Use a chart to choose the EPIs and the fewest other PIs.

Read a term: 1 = plain variable, 0 = complement, - = removed. **1-0-** = **AC'**

## Quick revision

- Order: 00, 01, 11, 10.
- Groups: 1, 2, 4, 8, 16. Edges join. Diagonals do not.
- Bigger group = fewer letters.
- SOP: group 1s. POS: group 0s.
- X: use only if it helps.
- EPI = the only PI covering some 1.
