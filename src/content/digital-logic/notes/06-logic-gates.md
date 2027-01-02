# Logic gates

**Our story.** The equations are ready on paper. Now the team opens a box of small chips. Each chip has gates inside, and each gate does one simple job. Amit says, "So every rule of our quiz machine becomes a few gates!"

A logic gate is a small circuit that takes one or more bits and gives one output bit.

## All the gates

![The symbols of AND, OR, NOT, NAND, NOR, XOR and XNOR.](img/gate-family.svg)

![AND: all 1 gives 1. NAND: all 1 gives 0. OR: all 0 gives 0. NOR: all 0 gives 1.](img/gate-memory.svg)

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

![XOR is 1 for different inputs. XNOR is 1 for the same inputs.](img/same-different.svg)

> Q: The output is 0 only when all inputs are 1. Which gate?
>
> **NAND**

> Q: Which gate tells that two bits are equal?
>
> **XNOR**

> Q: Which gate gives 1 only when all inputs are 0?
>
> **NOR**

## Truth table size

![1, 2, 3 and 4 inputs give 2, 4, 8 and 16 rows.](img/rows-double.svg)

n inputs → **2ⁿ rows**. A 4-input OR gate has **16** rows (TRE 3), and 15 of them give 1. If there are 64 rows, there are 6 inputs.

> Q: How many rows for 5 inputs?
>
> **32**

> Q: A 3-input AND gate. In how many rows is the output 1?
>
> In **one** row.

## XOR facts

![1000 gives 1, 1100 gives 0, 1011 gives 1, and 1111 gives 0.](img/xor-odd.svg)

- A ⊕ 0 = A
- A ⊕ 1 = A'
- A ⊕ A = 0
- A ⊕ A' = 1
- XOR of many bits is 1 if the number of 1s is **odd**. A 4-input XOR gives 1 in **8** of 16 rows.
- XOR can be written (A + B)(A' + B') or (A + B)(AB)'.
- For 3 inputs, A ⊙ B ⊙ C = **A ⊕ B ⊕ C**, when two XNOR gates are joined one after the other.

**Uses of XOR:** adder, parity, comparing, controlled inverter. It **cannot store** a bit.

> Q: 1 ⊕ 1 ⊕ 1 = ?
>
> Three 1s, an odd number → **1**

> Q: A ⊕ B ⊕ A = ?
>
> A ⊕ A = 0, so **B**

## Gate as a switch

**Problem:** When the quiz is closed, no button should work. How can one wire stop all buttons?

![With C = 0 the AND gate gives 0. With C = 1 the data goes through.](img/and-door.svg)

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

![XOR with 0 gives A. XOR with 1 gives A'.](img/controlled-inverter.svg)

**Make a NOT gate:** NAND(A, A), NAND(A, 1), NOR(A, A), NOR(A, 0), XOR(A, 1) or XNOR(A, 0).

![Both inputs of a NAND or a NOR are joined. The gate works as a NOT.](img/not-from-universal.svg)

> Q: One input of an OR gate is always 1. What is the output?
>
> Always **1**

> Q: What is NAND(A, 1)?
>
> **A'**

> Q: What is XNOR(A, 1)?
>
> **A**

## Universal gates

**Problem:** The shop has only NAND gates. Can the team still build the whole machine?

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

![AND is made from 2 NAND gates, and OR from 3 NAND gates.](img/and-or-from-nand.svg)

![A table of how many NAND or NOR gates make NOT, AND, OR, XOR and XNOR.](img/universal-count.svg)

- A 3-input NAND made from 2-input NANDs needs **3** gates.
- An n-input AND made from 2-input ANDs needs **n − 1** gates. So 8 inputs need 7.

![8 inputs go into 4 AND gates, then 2, then 1. Together 7 gates.](img/and-tree.svg)

**Complete sets:** {NAND}, {NOR}, {AND, NOT} and {OR, NOT} can make everything. **{AND, OR} cannot**, because it cannot make NOT. XOR alone also cannot.

![NAND, NOR, AND with NOT, and OR with NOT can make everything. AND with OR, or XOR alone, cannot.](img/complete-sets.svg)

> **Past paper (TRE 3):** a digital circuit can be made by repeated use of NAND **or** NOR. The answer was "more than one". In TRE 2, the XOR function x'y + xy' needs **4 NAND gates**.

> Q: How many NOR gates make an AND gate?
>
> **3**

> Q: How many 2-input OR gates make a 5-input OR?
>
> **4**

> Q: Is {AND, OR} a complete set?
>
> **No.** It cannot make NOT.

## XOR from 4 NAND gates

![A and B go to G1. G1 goes to G2 and G3. G4 joins them and gives A XOR B.](img/xor-four-nand.svg)

1. G1 = NAND(A, B)
2. G2 = NAND(A, G1)
3. G3 = NAND(B, G1)
4. Y = NAND(G2, G3) = A ⊕ B

With 4 **NOR** gates joined the same way, the output is **XNOR**.

## Bubbled gates

![An OR with circles at the inputs is a NAND. An AND with circles at the inputs is a NOR.](img/bubbled-gates.svg)

A small circle (bubble) means NOT. By De Morgan:

- OR with bubbles at the inputs = **NAND**
- AND with bubbles at the inputs = **NOR**

**IEC box symbols:** & = AND, ≥1 = OR, =1 = XOR, 1 = buffer. A bubble at the output adds NOT.

![Four boxes with the signs &, ≥1, =1 and 1.](img/box-symbols.svg)

> Q: An AND gate with circles at the inputs: which gate is it?
>
> **NOR**

## Which gates are associative?

![For A = 0, B = 0, C = 1 the two NAND circuits give 0 and 1.](img/nand-not-associative.svg)

AND, OR, XOR and XNOR are associative. **NAND and NOR are not:** ((AB)'C)' is different from (A(BC)')'.

All two-input gates here are commutative: A and B can change places.

> Q: Is NOR commutative? Is it associative?
>
> Commutative: **yes**. Associative: **no**.

## Positive and negative logic

![The same wave. In positive logic HIGH is 1, in negative logic HIGH is 0. AND becomes OR.](img/logic-levels.svg)

- **Positive logic:** HIGH voltage = 1, LOW = 0.
- **Negative logic:** HIGH voltage = 0, LOW = 1.

The same circuit changes its name:

- AND ↔ **OR**
- NAND ↔ **NOR**
- XOR ↔ **XNOR**

> Q: A positive-logic NOR gate. What is it in negative logic?
>
> **NAND**

## Read a circuit

Start at the inputs and write the output of each gate.

*Example:* OR(A, B) goes to an AND with C, then AND with D, then AND with E. Output = **(A + B)CDE** (TRE 1).

![A and B go to an OR gate. Then C, D and E are added with three AND gates.](img/read-circuit.svg)

*Example:* NAND(A, B) and C go to a NOR gate. Output = ((AB)' + C)' = **ABC'**

![A and B go to a NAND gate. Its output and C go to a NOR gate.](img/read-circuit-two.svg)

> Q: NOR(A, B) goes to a NOT gate. What is the output?
>
> **A + B**

> Q: AND(A, B) and AND(A, C) go to an OR gate. Write it in a short form.
>
> AB + AC = **A(B + C)**

## Quick revision

- Same inputs give 1 → XNOR. Different inputs give 1 → XOR.
- Universal: NAND and NOR.
- XOR = 4 NAND. XNOR = 4 NOR.
- {AND, OR} is not complete.
- Bubbled OR = NAND. Bubbled AND = NOR.
- Negative logic: AND becomes OR.
