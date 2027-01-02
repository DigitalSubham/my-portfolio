# Canonical forms

**Our story.** Three judges, A, B and C, sit at the quiz. A team wins the point if two or more judges press YES. Ravi makes the full table of 8 rows. Now he asks, "How do I get an equation from a table?" There are two standard ways.

A Boolean function can be written in two standard ways: **sum of products** and **product of sums**.

## SOP and POS

![SOP is AB + C'D, from the rows with 1. POS is (A + B)(C' + D), from the rows with 0.](img/two-forms.svg)

| | SOP (Sum of Products) | POS (Product of Sums) |
|---|---|---|
| Other name | Disjunctive normal form | Conjunctive normal form |
| Looks like | AB + C'D | (A + B)(C' + D) |
| Made from rows where | F = **1** | F = **0** |
| Circuit | AND–OR, or **NAND–NAND** | OR–AND, or **NOR–NOR** |

![Two AND gates go into one OR gate.](img/sop-circuit.svg)

![Two OR gates go into one AND gate.](img/pos-circuit.svg)

![The same SOP circuit, made only from NAND gates.](img/nand-nand.svg)

> **Past paper (TRE 1):** AB + BC + AC is in **SOP** form.

(A + B')(BC' + D) is **not** POS, because BC' is a product inside a bracket.

**Canonical** means every term has **all the variables**. SOP and POS with missing variables are called **standard (not canonical)** form.

![AB'C + A'BC has all letters in every term. AB + C' does not.](img/canonical-full.svg)

> **Past paper (TRE 1):** the two canonical forms are **Sum of Minterms (SOM)** and **Product of Maxterms (POM)**.

> Q: (A + B)(B' + C): SOP or POS?
>
> **POS**

> Q: Is A + B'C canonical for 3 variables?
>
> **No.** The first term has no B and no C.

> Q: From which rows do we make the POS form?
>
> From the rows where F = **0**.

## Minterms and maxterms

**Problem:** Every child in the class has one roll number. In the same way, every row of the table has one number.

![Row 5 is 101 and m5 is AB'C. Row 6 is 110 and M6 is A' + B' + C.](img/minterm-maxterm.svg)

![A table. m5 is 1 only in row 5, and M6 is 0 only in row 6.](img/one-row-only.svg)

| | Minterm m | Maxterm M |
|---|---|---|
| Type | AND of all variables | OR of all variables |
| Bit 1 is written | A | A' |
| Bit 0 is written | A' | A |
| Value | **1** in only one row | **0** in only one row |

*Example with 3 variables (A is the first bit):*

- m5: 101 → **AB'C**
- M6: 110 → **A' + B' + C**

With 4 variables, A + B' + C + D' → 0101 → **M5**

> Q: Write m3 for A, B, C.
>
> 011 → **A'BC**

> Q: Write M3 for A, B, C.
>
> 011 → **A + B' + C'**

> Q: Which minterm is ABC'D (4 variables)?
>
> 1101 → **m13**

## Facts

- n variables have **2ⁿ** minterms and 2ⁿ maxterms.
- **mᵢ' = Mᵢ**
- Minterms + maxterms of one function = **2ⁿ**. If a 4-variable function has 6 minterms, it has 10 maxterms.
- Sum of **all** minterms = **1**. Product of **all** maxterms = **0**.
- mᵢ·mⱼ = 0, when i and j are different.
- The canonical form is **unique**. The shortest (minimal) form may not be unique.

> Q: A 3-variable function has 3 minterms. How many maxterms does it have?
>
> 8 − 3 = **5**

> Q: What is the sum of all minterms?
>
> **1**

> Q: What is m2·m5?
>
> **0**

## Change one form to the other

![Numbers 0 to 7. 1, 3, 4, 7 are in the minterm list and 0, 2, 5, 6 in the maxterm list.](img/missing-numbers.svg)

Write the **missing numbers** and change the sign.

F(A,B,C) = Σm(1, 3, 4, 7) = **ΠM(0, 2, 5, 6)**

**Complement:** keep the sign and write the missing numbers.

F' = **Σm(0, 2, 5, 6)** = ΠM(1, 3, 4, 7)

![F has the rows 1, 3, 4, 7. F' has the rows 0, 2, 5, 6.](img/complement-f.svg)

- Number of minterms of F' = number of maxterms of F.

> Q: F(A, B) = Σm(0, 3). Write it with ΠM.
>
> **ΠM(1, 2)**

> Q: F(A, B) = Σm(0, 3). Write F' with Σm.
>
> **Σm(1, 2)**

## Expand to canonical form

**SOP:** find all rows where each term is 1.

*Example:* F(A,B,C) = B + A'C'

- B = 1 → rows 2, 3, 6, 7
- A'C' = 1 → rows 0, 2
- F = **Σm(0, 2, 3, 6, 7)** (write 2 only once)

![B covers 2, 3, 6, 7. A'C' covers 0 and 2. Together 0, 2, 3, 6, 7.](img/expand-sop.svg)

**POS:** find all rows where each bracket is 0.

*Example:* F(A,B,C) = (A' + C)(B + C)

- A' + C = 0 → A = 1, C = 0 → rows 4, 6
- B + C = 0 → rows 0, 4
- F = **ΠM(0, 4, 6)**

![A' + C is 0 in the rows 4 and 6. B + C is 0 in the rows 0 and 4.](img/expand-pos.svg)

**Count quickly:** in 4 variables, a term with 2 letters covers 4 rows. AB + C'D covers 4 + 4 − 1 (common row 13) = **7 minterms**.

![A map of 16 cells. AB is one row, C'D is one column, and they cross in cell 13.](img/count-overlap.svg)

> Q: In 3 variables, how many rows does the term A cover?
>
> **4** (rows 4, 5, 6, 7)

> Q: Expand F(A, B) = A + B.
>
> Rows 1, 2, 3 → **Σm(1, 2, 3)**

## Functions to remember (3 variables)

**Problem:** Our three judges: two or more must press YES. Which function is this?

![Sum has the rows 001, 010, 100, 111. Majority has the rows 011, 101, 110, 111.](img/sum-majority.svg)

| Function | Form |
|---|---|
| A ⊕ B ⊕ C (odd number of 1s) | Σm(1, 2, 4, 7) |
| Majority (two or more 1s) = AB + BC + CA | Σm(3, 5, 6, 7) |

These are the **sum** and **carry** of a full adder.

> Q: Write the function for the three judges.
>
> Majority: **AB + BC + CA** = Σm(3, 5, 6, 7)

## Quick revision

- Σm → rows with 1. ΠM → rows with 0.
- Minterm: 1 is plain, 0 is complemented. Maxterm: opposite.
- F to POS: missing numbers.
- F': same sign, missing numbers.
- SOP → NAND–NAND. POS → NOR–NOR.
