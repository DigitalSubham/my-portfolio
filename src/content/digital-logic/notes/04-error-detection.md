# Error detection & correction

**Our story.** The scoreboard hangs at the far end of the ground. A long wire brings the score to it. Near the wire there is a big motor, and it makes noise. Team A has 11 points, but the board shows 9! How can the board know that something is wrong?

Noise can change a 0 to 1, or a 1 to 0, while data is moving. We send **extra bits** to find or correct such errors.

- **Single-bit error:** one bit changes.
- **Burst error:** two or more bits in a small part of the data change.

![1011 is sent. Noise changes one bit, and 1001 is received.](img/noise-flip.svg)

![One bit is wrong in the first row. Many bits close together are wrong in the second row.](img/single-burst.svg)

## Parity bit

![1011001 has four 1s. The even parity bit is 0 and the odd parity bit is 1.](img/parity-bit.svg)

One extra bit is added to the data.

- **Even parity:** total number of 1s becomes **even**.
- **Odd parity:** total number of 1s becomes **odd**.

*Example:* 1011001 has four 1s. Even parity bit = **0**. Odd parity bit = **1**.

| Errors | Found by one parity bit? |
|---|---|
| 1, 3, 5 … bits (odd number) | **Yes** |
| 2, 4, 6 … bits (even number) | **No** |

![One wrong bit gives three 1s and is caught. Two wrong bits give two 1s and are not caught.](img/parity-miss.svg)

A single parity bit cannot tell **which** bit is wrong, so it cannot correct it.

**Circuit:** parity is made with **XOR gates**.

- Even parity bit P = A ⊕ B ⊕ C. Odd parity bit = (A ⊕ B ⊕ C)'.
- The even-parity checker finds E = A ⊕ B ⊕ C ⊕ P. **E = 1 means error.**
- For n data bits, the generator needs **n − 1** two-input XOR gates. 8 bits need 7.

![A and B go into an XOR gate. The output and C go into a second XOR gate.](img/parity-circuit.svg)

> Q: Data 1101011, even parity. What is the parity bit?
>
> There are five 1s, so the bit is **1**.

> Q: The same data with odd parity?
>
> **0**

> Q: Four bits change on the way. Does parity find it?
>
> **No.** 4 is an even number.

> Q: How many 2-input XOR gates make the parity of 5 bits?
>
> **4**

## Two-dimensional parity

![Row 2 and column 3 are wrong. The bit where they cross is the wrong bit.](img/parity-2d.svg)

Put data in rows and columns. Add a parity bit to every row and every column.

If one bit is wrong, one row and one column fail. The bit where they **cross** is wrong. So 2-D parity can **correct one-bit errors**.

> Q: Only one row fails and no column fails. Is it a one-bit error?
>
> **No.** With one wrong bit, one row **and** one column fail.

## Hamming distance

**Problem:** "Rat" and "cat" differ in one letter, so one small mistake changes one into the other. "Rat" and "dog" are far away from each other.

![Two codes of 8 bits. They are different in 4 places.](img/hamming-distance.svg)

It is the **number of places where two codes are different**. XOR them and count the 1s.

10110110 ⊕ 11011100 = 01101010 → distance = **4**

**d_min** is the smallest distance between any two codes in the set.

| Job | Needs |
|---|---|
| **Detect** s errors | d_min = **s + 1** |
| **Correct** t errors | d_min = **2t + 1** |

![Code A and code B are 3 steps apart. One step from A is still near A.](img/distance-steps.svg)

*Example:* d_min = 5 → detects up to 4 errors, or corrects up to 2.

> Q: Distance between 1100 and 1010?
>
> **2**

> Q: d_min = 7. How many errors can it correct?
>
> 2t + 1 = 7 → **3**

> Q: d_min = 4. How many errors can it detect?
>
> **3**

## Hamming code

**Problem:** Parity says "something is wrong", but not **where**. Can the code show the place?

**Richard Hamming** made it. It **corrects one-bit errors**.

**How many check bits?** Smallest p with **2ᵖ ≥ m + p + 1** (m = data bits).

| Data bits m | Check bits p | Total |
|---|---|---|
| 4 | 3 | 7 |
| 8 | 4 | 12 |
| 11 | 4 | 15 |
| 26 | 5 | 31 |

![4 data bits need 3 check bits, 11 need 4, and 26 need 5.](img/check-bits-count.svg)

**Where are they?** At positions that are powers of 2: **1, 2, 4, 8, 16**. Data goes in the other positions.

![Seven seats: P1, P2, D1, P4, D2, D3, D4.](img/hamming-seats.svg)

**What does each check?** Write the position as a sum of powers of 2.

- P1 checks 1, 3, 5, 7, 9, 11 …
- P2 checks 2, 3, 6, 7, 10, 11 …
- P4 checks 4, 5, 6, 7, 12 …
- P8 checks 8 to 15

Position 11 = 8 + 2 + 1, so P8, P2 and P1 check it.

![P1 checks 1, 3, 5, 7. P2 checks 2, 3, 6, 7. P4 checks 4, 5, 6, 7.](img/hamming-checks.svg)

**Make a (7, 4) code for data 1011, even parity**

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Name | P1 | P2 | D1 | P4 | D2 | D3 | D4 |
| Bit | 0 | 1 | 1 | 0 | 0 | 1 | 1 |

- P1 = bits 3 ⊕ 5 ⊕ 7 = 1 ⊕ 0 ⊕ 1 = 0
- P2 = bits 3 ⊕ 6 ⊕ 7 = 1 ⊕ 1 ⊕ 1 = 1
- P4 = bits 5 ⊕ 6 ⊕ 7 = 0 ⊕ 1 ⊕ 1 = 0

Code = **0110011**

**Find the error in received 0100111**

- C1 = bits 1, 3, 5, 7 = 0 ⊕ 0 ⊕ 1 ⊕ 1 = 0
- C2 = bits 2, 3, 6, 7 = 1 ⊕ 0 ⊕ 1 ⊕ 1 = 1
- C4 = bits 4, 5, 6, 7 = 0 ⊕ 1 ⊕ 1 ⊕ 1 = 1

C4 C2 C1 = 110 = **6**, so bit 6 is wrong. Turn it over. If the answer is 000, there is no error.

![In 0100111 the checks C4 and C2 fail. 110 is 6, so bit 6 is turned over.](img/hamming-fix.svg)

The (7, 4) code has d_min = 3. Adding one more overall parity bit makes d_min = 4. Then it **corrects 1 error and detects 2** (SEC-DED).

![Hamming (7, 4) has distance 3. With one more parity bit it has distance 4.](img/sec-ded.svg)

> Q: At which positions are the check bits of a 12-bit Hamming code?
>
> **1, 2, 4, 8**

> Q: The checks give C4 C2 C1 = 011. Which bit is wrong?
>
> **Bit 3**

> Q: How many check bits for 16 data bits?
>
> 2⁵ = 32 ≥ 16 + 5 + 1 = 22 → **5**

> Q: Which check bits look at position 6?
>
> 6 = 4 + 2 → **P4 and P2**

## CRC (Cyclic Redundancy Check)

**Problem:** A burst changes many bits together. Parity can miss it. We need a stronger check.

![r zeros are added to the data, and it is divided by the generator. The remainder is the CRC.](img/crc-flow.svg)

It uses **modulo-2 division** (XOR, no carry and no borrow).

1. Write the generator as bits. x⁴ + x + 1 = **10011** (write 0 for a missing power).
2. If its highest power is r, add **r zeros** to the data.
3. Divide. The **remainder** (r bits) is the CRC.
4. Send data + CRC.
5. The receiver divides again. **Remainder 0 = accepted.**

*Example:* data 110101, generator 1011. Divide 110101000 by 1011 → remainder **111**. Send **110101111**.

![The full division of 110101000 by 1011. The remainder is 111.](img/crc-division.svg)

CRC is very good at finding burst errors. It only detects.

> Q: Write x³ + x + 1 as bits.
>
> **1011**

> Q: The generator has 5 bits. How many zeros do we add?
>
> Highest power 4 → **4 zeros**

> Q: Can CRC correct an error?
>
> **No.** It only detects.

## Checksum

![The sum is 11011. The carry is added to 1011, and 1100 is turned over to 0011.](img/checksum-steps.svg)

1. Add all the data words.
2. Add any carry back to the last bit (wrap around).
3. Turn over the bits. This is the checksum.

*Example:* 0101 + 1100 + 1010 = 11011 → 1011 + 1 = 1100 → checksum = **0011**

The receiver adds everything, including the checksum. All 1s (complement 0) = accepted.

> Q: The receiver adds all words and the checksum and gets 1111. Is it accepted?
>
> **Yes.**

## Detect or correct?

![One parity bit, checksum and CRC only detect. 2-D parity and Hamming code can correct one bit.](img/detect-correct.svg)

| Method | Detects | Corrects |
|---|---|---|
| Parity | Yes | No |
| 2-D parity | Yes | One bit |
| Checksum, CRC | Yes | No |
| Hamming code | Yes | One bit |

> **Past paper (TRE 3):** Hamming code, CRC and checksum are **all** error-detecting codes. **Gray code is not.**

> Q: Which one can correct: CRC or Hamming code?
>
> **Hamming code**

## Quick revision

- Parity misses an even number of errors.
- Detect s: s + 1. Correct t: 2t + 1.
- Hamming: 2ᵖ ≥ m + p + 1, check bits at 1, 2, 4, 8.
- CRC: add r zeros, divide with XOR, send the remainder.
- Checksum: add, wrap, complement.
