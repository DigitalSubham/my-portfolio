# Logic gates

A logic gate is a small circuit that takes one or more bits and gives one output bit.

## All the gates

| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

| Gate | Expression | Remember |
|---|---|---|
| NOT | A' | Turns the bit over |
| AND | AB | 1 only if **all** are 1 |
| OR | A + B | 0 only if **all** are 0 |
| NAND | (AB)' | 0 only if all are 1 |
| NOR | (A + B)' | 1 only if all are 0 |
| XOR | AB' + A'B | 1 if inputs are **different** |
| XNOR | AB + A'B' | 1 if inputs are **same** |

- **Basic gates:** AND, OR, NOT.
- **Universal gates:** NAND, NOR.
- **XOR** is also called the **inequality detector**.
- **XNOR** is also called the **equivalence, coincidence or equality detector** gate.

## Truth table size

n inputs → **2ⁿ rows**. A 4-input OR gate has **16** rows (TRE 3), and 15 of them give 1. If there are 64 rows, there are 6 inputs.

## XOR facts

- A ⊕ 0 = A
- A ⊕ 1 = A'
- A ⊕ A = 0
- A ⊕ A' = 1
- XOR of many bits is 1 if the number of 1s is **odd**. A 4-input XOR gives 1 in **8** of 16 rows.
- XOR can be written (A + B)(A' + B') or (A + B)(AB)'.
- For 3 inputs, A ⊙ B ⊙ C = **A ⊕ B ⊕ C**, when two XNOR gates are joined one after the other.

**Uses of XOR:** adder, parity, comparing, controlled inverter. It **cannot store** a bit.

## Gate as a switch

One input is data A. The other input is control C.

| Gate | C = 0 | C = 1 |
|---|---|---|
| AND | 0 | **A** |
| OR | **A** | 1 |
| NAND | 1 | A' |
| NOR | A' | 0 |
| XOR | **A** | **A'** |
| XNOR | A' | A |

So XOR is a **controlled inverter**.

**Make a NOT gate:** NAND(A, A), NAND(A, 1), NOR(A, A), NOR(A, 0), XOR(A, 1) or XNOR(A, 0).

## Universal gates

NAND alone, or NOR alone, can make **every** circuit.

| To make | NAND gates | NOR gates |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| NAND | 1 | 4 |
| NOR | 4 | 1 |
| **XOR** | **4** | 5 |
| **XNOR** | 5 | **4** |

- A 3-input NAND made from 2-input NANDs needs **3** gates.
- An n-input AND made from 2-input ANDs needs **n − 1** gates. So 8 inputs need 7.

**Complete sets:** {NAND}, {NOR}, {AND, NOT} and {OR, NOT} can make everything. **{AND, OR} cannot**, because it cannot make NOT. XOR alone also cannot.

> **Past paper (TRE 3):** a digital circuit can be made by repeated use of NAND **or** NOR. The answer was "more than one". In TRE 2, the XOR function x'y + xy' needs **4 NAND gates**.

## XOR from 4 NAND gates

1. G1 = NAND(A, B)
2. G2 = NAND(A, G1)
3. G3 = NAND(B, G1)
4. Y = NAND(G2, G3) = A ⊕ B

With 4 **NOR** gates joined the same way, the output is **XNOR**.

## Bubbled gates

A small circle (bubble) means NOT. By De Morgan:

- OR with bubbles at the inputs = **NAND**
- AND with bubbles at the inputs = **NOR**

**IEC box symbols:** & = AND, ≥1 = OR, =1 = XOR, 1 = buffer. A bubble at the output adds NOT.

## Which gates are associative?

AND, OR, XOR and XNOR are associative. **NAND and NOR are not:** ((AB)'C)' is different from (A(BC)')'.

All two-input gates here are commutative: A and B can change places.

## Positive and negative logic

- **Positive logic:** HIGH voltage = 1, LOW = 0.
- **Negative logic:** HIGH voltage = 0, LOW = 1.

The same circuit changes its name:

- AND ↔ **OR**
- NAND ↔ **NOR**
- XOR ↔ **XNOR**

## Read a circuit

Start at the inputs and write the output of each gate.

*Example:* OR(A, B) goes to an AND with C, then AND with D, then AND with E. Output = **(A + B)CDE** (TRE 1).

*Example:* NAND(A, B) and C go to a NOR gate. Output = ((AB)' + C)' = **ABC'**

## Quick revision

- Same inputs give 1 → XNOR. Different inputs give 1 → XOR.
- Universal: NAND and NOR.
- XOR = 4 NAND. XNOR = 4 NOR.
- {AND, OR} is not complete.
- Bubbled OR = NAND. Bubbled AND = NOR.
- Negative logic: AND becomes OR.
