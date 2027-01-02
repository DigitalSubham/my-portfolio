# Arithmetic circuits

These circuits add, subtract, compare and multiply binary numbers.

## Combinational and sequential circuits

| Combinational | Sequential |
|---|---|
| Output depends only on **present** input | Output depends on present input **and past state** |
| **No memory** | Has memory |
| No clock needed | Usually has a clock |
| Adder, MUX, decoder, encoder | Flip-flop, counter, register |

Every circuit in this topic is **combinational**.

## Half and full adder

| | Half adder | Full adder |
|---|---|---|
| Adds | 2 bits: A, B | 3 bits: A, B, Cin |
| Sum | **A ⊕ B** | **A ⊕ B ⊕ Cin** = Σm(1, 2, 4, 7) |
| Carry | **AB** | **AB + Cin(A ⊕ B)** = AB + BCin + ACin = Σm(3, 5, 6, 7) |

- A half adder's outputs are **Sum and Carry** (TRE 3).
- It needs 1 XOR and 1 AND, or **5 NAND** gates.
- **Full adder = 2 half adders + 1 OR gate.** It needs **9 NAND** gates.
- In place of that OR gate, an XOR also works, because both carries are never 1 together.

*Example:* A = 0, B = 1, Cin = 1 → 2 = 10₂ → Sum 0, Carry 1.

## Half and full subtractor

| | Half subtractor (A − B) | Full subtractor (A − B − Bin) |
|---|---|---|
| Difference | **A ⊕ B** | **A ⊕ B ⊕ Bin** |
| Borrow | **A'B** | **A'B + Bin(A ⊕ B)'** = A'B + A'Bin + BBin = Σm(1, 2, 3, 7) |

**Full subtractor = 2 half subtractors + 1 OR gate.**

In A − B, A is the **minuend** and B is the **subtrahend**.

The difference is the **same** as the sum. Only borrow and carry are different.

*Example:* 0 − 1 → Difference 1, Borrow 1.

> **Easy way:** in the carry formula, change A to **A'** and you get the borrow formula.

## Ripple-carry adder

It is also called a **parallel adder**. Full adders are joined in a line. The carry of one goes to the next.

- n bits need **n full adders**, or 1 half adder + (n − 1) full adders if there is no first carry.
- It is **slow**, because each stage waits for the carry before it.
- Delay = n × (delay of one full adder). 8 bits × 12 ns = **96 ns**.

## Carry look-ahead adder (CLA)

It finds all carries **directly**, without waiting. So it is **faster**, but needs more gates.

- Generate: **Gi = Ai·Bi**
- Propagate: **Pi = Ai ⊕ Bi**
- Carry: **Cᵢ₊₁ = Gi + Pi·Ci**

C1 = G0 + P0C0

C2 = G1 + P1G0 + P1P0C0

- C4 has **5** product terms.
- Its delay is small, but **not zero**. For n bits it grows like **log n**. For a ripple adder it grows like **n**.

*Example:* A = 1011, B = 0110 → G = **0010**, P = **1101**.

## Adder–subtractor

One circuit does both. Each B bit goes through an **XOR gate** with a mode line M. M is also the first carry.

| M | XOR gives | Work |
|---|---|---|
| 0 | B | A + B |
| 1 | B' | A + B' + 1 = **A − B** |

*Example:* 0110 − 0011 → S = 0011, carry = 1.

In subtraction of unsigned numbers: final carry **1** = answer is zero or positive. Carry **0** = answer is negative and is in 2's complement form. 0101 − 0111 gives 1110 with carry 0 → **−2**.

In a chain of full **subtractors**, a final borrow of 1 means A < B.

**Overflow** for signed numbers: V = (carry into MSB) ⊕ (carry out of MSB).

## BCD adder

It adds two decimal digits. If the sum is more than 9, it adds **0110 (6)**.

Correction is needed when: **C = K + Z8Z4 + Z8Z2** is 1. K is the first carry and Z is the first sum.

It uses **two 4-bit adders** and a small correction circuit.

*Example:* 7 + 6 = 1101 → + 0110 → **0001 0011** = 13. For sum 9 (1001), no correction is needed.

## Magnitude comparator

It tells whether A > B, A = B or A < B. Only **one** output is 1 at a time.

**1 bit:**

- A > B: **AB'**
- A < B: **A'B**
- A = B: **A ⊙ B** (XNOR)

**More bits:** start from the **MSB**. The first different bit decides.

*Example:* 1010 and 1001. Bits 3 and 2 are equal. In bit 1, A has 1 and B has 0 → **A > B**.

For n-bit numbers, the truth table has 2²ⁿ rows. In a 2-bit comparator (16 rows), A > B in 6, A < B in 6 and A = B in 4.

## Binary multiplier

For J-bit × K-bit numbers:

- **J × K** AND gates
- **(J − 1)** adders of K bits
- **J + K** bits in the answer

| Size | AND gates | Adders | Answer bits |
|---|---|---|---|
| 2 × 2 | 4 | 2 half adders | 4 |
| 3 × 4 | 12 | 2 four-bit adders | 7 |
| 4 × 4 | 16 | 3 four-bit adders | 8 |

*Example:* 11 × 11 = **1001** (3 × 3 = 9).

## Quick revision

- Sum and difference = XOR.
- Carry = AB. Borrow = A'B.
- Full adder = 2 half adders + OR.
- Ripple = slow. Look-ahead = fast.
- Mode M = 1 → subtract.
- BCD adder adds 6 when the sum is more than 9.
- Equal check = XNOR.
