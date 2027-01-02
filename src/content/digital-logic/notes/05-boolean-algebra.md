# Boolean algebra

Boolean algebra works with only two values: **0 and 1**. We use it to design logic circuits and make them smaller.

- **George Boole** made it (1854).
- **Claude Shannon** first used it for switching circuits (1938).

> **Past paper (TRE 1 and 2):** Boolean algebra is used for designing digital computers, in building logic symbols and in circuit theory. The answer was "more than one".

## Three basic operations

| Operation | Write | Output is 1 when |
|---|---|---|
| NOT | A' | A is 0 |
| AND | A·B or AB | Both are 1 |
| OR | A + B | Any one is 1 |

**Order:** brackets → **NOT → AND → OR**.

## Laws

| Law | OR form | AND form |
|---|---|---|
| Identity | A + 0 = A | A·1 = A |
| Null | A + 1 = 1 | A·0 = 0 |
| Idempotent | A + A = A | A·A = A |
| Complement | A + A' = 1 | A·A' = 0 |
| Involution | (A')' = A | |
| Commutative | A + B = B + A | AB = BA |
| Associative | (A + B) + C = A + (B + C) | (AB)C = A(BC) |
| Distributive | **A + BC = (A + B)(A + C)** | A(B + C) = AB + AC |
| **Absorption** | **A + AB = A** | **A(A + B) = A** |
| Redundant complement | **A + A'B = A + B** | A(A' + B) = AB |
| **De Morgan** | **(A + B)' = A'B'** | **(AB)' = A' + B'** |
| **Consensus** | **AB + A'C + BC = AB + A'C** | (A + B)(A' + C)(B + C) = (A + B)(A' + C) |

- A + A = A and A + BC = (A + B)(A + C) are true in Boolean algebra, but **not** in normal algebra.
- There are no powers or multiples: A·A·A + A + A = **A**.
- An **even** number of complements cancels: (((x')')')' = **x**.

## De Morgan's theorem

**Break the line, change the sign.** AND becomes OR, and OR becomes AND.

- (A + B + C)' = A'B'C'
- Use: to simplify expressions and to change a circuit to **NAND or NOR** gates (TRE 3).

## Complement and dual

| | Complement F' | Dual |
|---|---|---|
| Change + and · | Yes | Yes |
| Change 0 and 1 | Yes | Yes |
| Change the **variables** (A to A') | **Yes** | **No** |

*Example:* F = X(Y'Z' + YZ)

- Complement: X' + (Y + Z)(Y' + Z')
- Dual: X + (Y' + Z')(Y + Z)

If an equation is true, its **dual equation is also true**. But an expression and its dual are usually not equal.

Keep brackets: the dual of A + BC is **A(B + C)**.

## Simplify: solved examples

1. AB + A(B + C) + B(B + C) = AB + AC + B + BC = **B + AC**
2. (A + B)(A + B') = A + BB' = **A**
3. A + ABC + A'BC = A + A'BC = **A + BC**
4. XY + XY' + X'Y = X + X'Y = **X + Y**
5. (A + B)(A' + C) = **AC + A'B** (the term BC is consensus, so it drops)
6. A'B'C' + A'B'C + A'BC + ABC = **A'B' + BC**

**From past papers (TRE 2):**

- (X + Y + XY)(X + Z) = (X + Y)(X + Z) = **X + YZ**
- AB + AB' + A'C + AC = A + C → it does not depend on **B**
- A'C + A'B + AB'C + BC = **C + A'B**
- x + x'y = **x + y**, x + xy = **x**, x(x + y) = **x**

**Quick check:** put 0 and 1 in both sides. If any one row is different, they are not equal.

## Literals

A **literal** is a variable or its complement, counted **every time** it is written.

AB'C + A'B + C' has 3 + 2 + 1 = **6 literals**.

## Counting functions

For n variables:

| What | Formula | n = 2 | n = 3 | n = 4 |
|---|---|---|---|---|
| Rows in the truth table | 2ⁿ | 4 | 8 | 16 |
| **All functions** | 2^(2ⁿ) | **16** | **256** | 65,536 |
| Self-dual functions | 2^(2ⁿ⁻¹) | 4 | **16** | 256 |
| Neutral functions | Choose half of the rows | 6 | **70** | 12,870 |

- **Self-dual:** the function is equal to its own dual. Examples: AB + BC + CA, and A ⊕ B ⊕ C.
- **Neutral:** it has as many 1s as 0s.
- Every self-dual function is neutral. But every neutral function is **not** self-dual.
- The complement of a self-dual function is also self-dual.

## Quick revision

- A + AB = A. A + A'B = A + B.
- A + BC = (A + B)(A + C).
- De Morgan: break the line, change the sign.
- Consensus: AB + A'C + BC → drop BC.
- Dual: change signs, 0 and 1, but **not** variables.
- Functions of n variables = 2^(2ⁿ).
