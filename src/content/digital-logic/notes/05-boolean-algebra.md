# Boolean algebra

**Our story.** The quiz machine has rules. "The lamp glows if the button is pressed **and** the quiz is open." "The bell rings if the time is over **or** the teacher presses stop." Sita writes the rules as small equations. This is Boolean algebra.

Boolean algebra works with only two values: **0 and 1**. We use it to design logic circuits and make them smaller.

- **George Boole** made it (1854).
- **Claude Shannon** first used it for switching circuits (1938).

![A time line: 1854 George Boole, 1938 Claude Shannon, and today every computer.](img/boole-shannon.svg)

> **Past paper (TRE 1 and 2):** Boolean algebra is used for designing digital computers, in building logic symbols and in circuit theory. The answer was "more than one".

## Three basic operations

![Two switches in one line need both to be pressed. Two switches side by side need only one.](img/and-or-switches.svg)

| Operation | Write | Output is 1 when |
|---|---|---|
| NOT | A' | A is 0 |
| AND | A·B or AB | Both are 1 |
| OR | A + B | Any one is 1 |

**Order:** brackets → **NOT → AND → OR**.

![First the brackets, then NOT, then AND, and last OR.](img/order-of-work.svg)

> Q: A = 1, B = 0, C = 0. Find A + BC'.
>
> BC' = 0·1 = 0, so 1 + 0 = **1**

> Q: Which is done first, AND or OR?
>
> **AND**

## Laws

**Problem:** Sita writes, "The lamp glows if Ravi is here, or if Ravi and Meena are here." Do we need the second part?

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

![The common part AB lies inside A. So A + AB is only A.](img/absorption-venn.svg)

![A'B is the part of B outside A. Together with A it is the full A + B.](img/redundant-venn.svg)

![A + BC needs 2 gates. (A + B)(A + C) needs 3 gates.](img/distributive-gates.svg)

![In AB + A'C + BC the last term is crossed out.](img/consensus-drop.svg)

- A + A = A and A + BC = (A + B)(A + C) are true in Boolean algebra, but **not** in normal algebra.
- There are no powers or multiples: A·A·A + A + A = **A**.
- An **even** number of complements cancels: (((x')')')' = **x**.

> Q: What is A + 1?
>
> **1**

> Q: What is X + XYZ?
>
> **X** (absorption)

> Q: What is P + P'Q?
>
> **P + Q**

> Q: What is B·B·B?
>
> **B**

## De Morgan's theorem

![A NAND gate is the same as an OR gate with circles at its inputs. A NOR gate is the same as an AND gate with circles at its inputs.](img/demorgan-gates.svg)

![Everything outside both circles is coloured in both pictures.](img/demorgan-venn.svg)

**Break the line, change the sign.** AND becomes OR, and OR becomes AND.

- (A + B + C)' = A'B'C'
- Use: to simplify expressions and to change a circuit to **NAND or NOR** gates (TRE 3).

> Q: (A'B)' = ?
>
> **A + B'**

> Q: (X + Y')' = ?
>
> **X'Y**

## Complement and dual

![A table. Only the complement changes the variables, the dual does not.](img/complement-dual.svg)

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

> Q: Dual of A·1 = A?
>
> **A + 0 = A**

> Q: Complement of A + B'C?
>
> **A'(B + C')**

> Q: Dual of A + B'C?
>
> **A(B' + C)**

## Simplify: solved examples

![XY + XY' + X'Y needs many gates. X + Y needs only one.](img/simplify-gates.svg)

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

![A truth table. The columns A + A'B and A + B are the same.](img/quick-check.svg)

**Quick check:** put 0 and 1 in both sides. If any one row is different, they are not equal.

> Q: Simplify AB + AB'.
>
> A(B + B') = **A**

> Q: Simplify (A + B)(A + B').
>
> **A**

> Q: Simplify A'B + AB + A'B'.
>
> B + A'B' = **A' + B**

## Literals

![AB'C has 3 letters, A'B has 2 and C' has 1. Together 6.](img/literal-count.svg)

A **literal** is a variable or its complement, counted **every time** it is written.

AB'C + A'B + C' has 3 + 2 + 1 = **6 literals**.

> Q: How many literals has AB + A'C + BC?
>
> 2 + 2 + 2 = **6**

## Counting functions

![2 inputs make 4 rows, and 4 rows make 16 functions.](img/count-functions.svg)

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

![256 functions of 3 variables. 70 of them are neutral, and 16 of these are self-dual.](img/neutral-selfdual.svg)

> Q: How many Boolean functions can be made with 3 variables?
>
> 2⁸ = **256**

> Q: Is every neutral function self-dual?
>
> **No.** But every self-dual function is neutral.

## Quick revision

- A + AB = A. A + A'B = A + B.
- A + BC = (A + B)(A + C).
- De Morgan: break the line, change the sign.
- Consensus: AB + A'C + BC → drop BC.
- Dual: change signs, 0 and 1, but **not** variables.
- Functions of n variables = 2^(2ⁿ).
