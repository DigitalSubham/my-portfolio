# Canonical forms

A Boolean function can be written in two standard ways: **sum of products** and **product of sums**.

## SOP and POS

| | SOP (Sum of Products) | POS (Product of Sums) |
|---|---|---|
| Other name | Disjunctive normal form | Conjunctive normal form |
| Looks like | AB + C'D | (A + B)(C' + D) |
| Made from rows where | F = **1** | F = **0** |
| Circuit | AND–OR, or **NAND–NAND** | OR–AND, or **NOR–NOR** |

> **Past paper (TRE 1):** AB + BC + AC is in **SOP** form.

(A + B')(BC' + D) is **not** POS, because BC' is a product inside a bracket.

**Canonical** means every term has **all the variables**. SOP and POS with missing variables are called **standard (not canonical)** form.

> **Past paper (TRE 1):** the two canonical forms are **Sum of Minterms (SOM)** and **Product of Maxterms (POM)**.

## Minterms and maxterms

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

## Facts

- n variables have **2ⁿ** minterms and 2ⁿ maxterms.
- **mᵢ' = Mᵢ**
- Minterms + maxterms of one function = **2ⁿ**. If a 4-variable function has 6 minterms, it has 10 maxterms.
- Sum of **all** minterms = **1**. Product of **all** maxterms = **0**.
- mᵢ·mⱼ = 0, when i and j are different.
- The canonical form is **unique**. The shortest (minimal) form may not be unique.

## Change one form to the other

Write the **missing numbers** and change the sign.

F(A,B,C) = Σm(1, 3, 4, 7) = **ΠM(0, 2, 5, 6)**

**Complement:** keep the sign and write the missing numbers.

F' = **Σm(0, 2, 5, 6)** = ΠM(1, 3, 4, 7)

- Number of minterms of F' = number of maxterms of F.

## Expand to canonical form

**SOP:** find all rows where each term is 1.

*Example:* F(A,B,C) = B + A'C'

- B = 1 → rows 2, 3, 6, 7
- A'C' = 1 → rows 0, 2
- F = **Σm(0, 2, 3, 6, 7)** (write 2 only once)

**POS:** find all rows where each bracket is 0.

*Example:* F(A,B,C) = (A' + C)(B + C)

- A' + C = 0 → A = 1, C = 0 → rows 4, 6
- B + C = 0 → rows 0, 4
- F = **ΠM(0, 4, 6)**

**Count quickly:** in 4 variables, a term with 2 letters covers 4 rows. AB + C'D covers 4 + 4 − 1 (common row 13) = **7 minterms**.

## Functions to remember (3 variables)

| Function | Form |
|---|---|
| A ⊕ B ⊕ C (odd number of 1s) | Σm(1, 2, 4, 7) |
| Majority (two or more 1s) = AB + BC + CA | Σm(3, 5, 6, 7) |

These are the **sum** and **carry** of a full adder.

## Quick revision

- Σm → rows with 1. ΠM → rows with 0.
- Minterm: 1 is plain, 0 is complemented. Maxterm: opposite.
- F to POS: missing numbers.
- F': same sign, missing numbers.
- SOP → NAND–NAND. POS → NOR–NOR.
