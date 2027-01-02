# Arithmetic circuits

**Our story.** Team A has 7 points and wins 6 more. Until now the children added on paper. Now the machine must add. Amit asks, "Can gates do maths?" Imran smiles: "Two gates are enough to start."

These circuits add, subtract, compare and multiply binary numbers.

## Combinational and sequential circuits

![On the left the circuit has only input and output. On the right the output also goes through a memory back to the input.](img/comb-seq.svg)

| Combinational | Sequential |
|---|---|
| Output depends only on **present** input | Output depends on present input **and past state** |
| **No memory** | Has memory |
| No clock needed | Usually has a clock |
| Adder, MUX, decoder, encoder | Flip-flop, counter, register |

Every circuit in this topic is **combinational**.

> Q: Is a decoder combinational or sequential?
>
> **Combinational**

> Q: Is a counter combinational or sequential?
>
> **Sequential**

## Half and full adder

**Problem:** For the last column we add two bits. But in the next columns there is also a carry. So we need to add **three** bits.

![A and B go into an XOR gate for the Sum and into an AND gate for the Carry.](img/half-adder.svg)

![0 + 1 + 1 gives Carry 1 and Sum 0.](img/three-children.svg)

![Two half adders and one OR gate make a full adder.](img/full-adder.svg)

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

> Q: A = 1, B = 1, Cin = 1. What are Sum and Carry?
>
> 3 = 11₂ → **Sum 1, Carry 1**

> Q: How many NAND gates make a full adder?
>
> **9**

> Q: Which gate gives the Sum of a half adder?
>
> **XOR**

## Half and full subtractor

![The same circuit as the half adder, but with a NOT on A before the AND gate.](img/half-subtractor.svg)

| | Half subtractor (A − B) | Full subtractor (A − B − Bin) |
|---|---|---|
| Difference | **A ⊕ B** | **A ⊕ B ⊕ Bin** |
| Borrow | **A'B** | **A'B + Bin(A ⊕ B)'** = A'B + A'Bin + BBin = Σm(1, 2, 3, 7) |

**Full subtractor = 2 half subtractors + 1 OR gate.**

In A − B, A is the **minuend** and B is the **subtrahend**.

The difference is the **same** as the sum. Only borrow and carry are different.

*Example:* 0 − 1 → Difference 1, Borrow 1.

> **Easy way:** in the carry formula, change A to **A'** and you get the borrow formula.

![The formula for carry and the formula for borrow, side by side.](img/borrow-carry.svg)

> Q: A = 0, B = 1, Bin = 1. Find Difference and Borrow.
>
> 0 − 1 − 1 = −2 → **Difference 0, Borrow 1**

> Q: In 9 − 4, which one is the subtrahend?
>
> **4**

## Ripple-carry adder

![Four full adders in a line. The carry goes from right to left.](img/ripple-chain.svg)

It is also called a **parallel adder**. Full adders are joined in a line. The carry of one goes to the next.

- n bits need **n full adders**, or 1 half adder + (n − 1) full adders if there is no first carry.
- It is **slow**, because each stage waits for the carry before it.
- Delay = n × (delay of one full adder). 8 bits × 12 ns = **96 ns**.

![Eight children in a line. Each one waits for the one before.](img/ripple-wait.svg)

> Q: A 16-bit ripple adder, 10 ns for each full adder. What is the delay?
>
> 16 × 10 = **160 ns**

## Carry look-ahead adder (CLA)

**Problem:** In a long line the last child waits the longest. What if the teacher tells everybody at the same time?

![One unit finds all carries and gives them to FA0, FA1, FA2 and FA3 together.](img/look-ahead.svg)

It finds all carries **directly**, without waiting. So it is **faster**, but needs more gates.

- Generate: **Gi = Ai·Bi**
- Propagate: **Pi = Ai ⊕ Bi**
- Carry: **Cᵢ₊₁ = Gi + Pi·Ci**

![1 + 1 makes a carry. 1 + 0 only passes a carry on.](img/generate-propagate.svg)

C1 = G0 + P0C0

C2 = G1 + P1G0 + P1P0C0

- C4 has **5** product terms.
- Its delay is small, but **not zero**. For n bits it grows like **log n**. For a ripple adder it grows like **n**.

![The line of the ripple adder goes up fast. The line of the look-ahead adder stays low.](img/delay-growth.svg)

*Example:* A = 1011, B = 0110 → G = **0010**, P = **1101**.

> Q: A = 1, B = 1. Is it generate or propagate?
>
> **Generate** (G = 1, P = 0)

> Q: G = 0, P = 1, carry in = 1. What is the next carry?
>
> 0 + 1·1 = **1**

## Adder–subtractor

![B goes through an XOR gate with M. M also goes into the adder as the first carry.](img/adder-subtractor.svg)

One circuit does both. Each B bit goes through an **XOR gate** with a mode line M. M is also the first carry.

| M | XOR gives | Work |
|---|---|---|
| 0 | B | A + B |
| 1 | B' | A + B' + 1 = **A − B** |

*Example:* 0110 − 0011 → S = 0011, carry = 1.

In subtraction of unsigned numbers: final carry **1** = answer is zero or positive. Carry **0** = answer is negative and is in 2's complement form. 0101 − 0111 gives 1110 with carry 0 → **−2**.

![6 − 3 gives carry 1, so the answer is plus. 5 − 7 gives carry 0, so the answer is minus.](img/sub-carry-sign.svg)

In a chain of full **subtractors**, a final borrow of 1 means A < B.

**Overflow** for signed numbers: V = (carry into MSB) ⊕ (carry out of MSB).

> Q: What is M for a subtraction?
>
> **1**

> Q: Which gate turns B over when M = 1?
>
> **XOR**

## BCD adder

It adds two decimal digits. If the sum is more than 9, it adds **0110 (6)**.

Correction is needed when: **C = K + Z8Z4 + Z8Z2** is 1. K is the first carry and Z is the first sum.

It uses **two 4-bit adders** and a small correction circuit.

*Example:* 7 + 6 = 1101 → + 0110 → **0001 0011** = 13. For sum 9 (1001), no correction is needed.

![7 + 6 = 1101. It is more than 9, so 0110 is added. The answer is 0001 0011.](img/bcd-adder-steps.svg)

> Q: 5 + 3 in a BCD adder. Is 6 added?
>
> **No.** 8 is not more than 9.

> Q: How many 4-bit adders are in a BCD adder of one digit?
>
> **2**

## Magnitude comparator

**Problem:** At the end the machine must say who has won. So it must compare two scores.

It tells whether A > B, A = B or A < B. Only **one** output is 1 at a time.

**1 bit:**

- A > B: **AB'**
- A < B: **A'B**
- A = B: **A ⊙ B** (XNOR)

![AB' means A is bigger. XNOR means equal. A'B means A is smaller.](img/compare-bit.svg)

**More bits:** start from the **MSB**. The first different bit decides.

*Example:* 1010 and 1001. Bits 3 and 2 are equal. In bit 1, A has 1 and B has 0 → **A > B**.

![1010 and 1001 are compared from the left. The third bit is different.](img/compare-msb.svg)

For n-bit numbers, the truth table has 2²ⁿ rows. In a 2-bit comparator (16 rows), A > B in 6, A < B in 6 and A = B in 4.

> Q: Compare A = 0111 and B = 1000.
>
> The first bit is different: **A < B**

> Q: How many rows has the truth table of a 3-bit comparator?
>
> 2⁶ = **64**

## Binary multiplier

![Two bits × two bits. Four AND gates in a square.](img/multiplier-grid.svg)

For J-bit × K-bit numbers:

- **J × K** AND gates
- **(J − 1)** adders of K bits
- **J + K** bits in the answer

| Size | AND gates | Adders | Answer bits |
|---|---|---|---|
| 2 × 2 | 4 | 2 half adders | 4 |
| 3 × 4 | 12 | 2 four-bit adders | 7 |
| 4 × 4 | 16 | 3 four-bit adders | 8 |

![2 × 2 needs 4 AND gates, 3 × 4 needs 12, and 4 × 4 needs 16.](img/multiplier-sizes.svg)

*Example:* 11 × 11 = **1001** (3 × 3 = 9).

> Q: How many AND gates for a 5 × 3 multiplier?
>
> **15**

> Q: How many bits has its answer?
>
> 5 + 3 = **8**

## Quick revision

- Sum and difference = XOR.
- Carry = AB. Borrow = A'B.
- Full adder = 2 half adders + OR.
- Ripple = slow. Look-ahead = fast.
- Mode M = 1 → subtract.
- BCD adder adds 6 when the sum is more than 9.
- Equal check = XNOR.
