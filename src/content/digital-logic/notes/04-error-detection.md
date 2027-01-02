# Error detection & correction

Noise can change a 0 to 1, or a 1 to 0, while data is moving. We send **extra bits** to find or correct such errors.

- **Single-bit error:** one bit changes.
- **Burst error:** two or more bits in a small part of the data change.

## Parity bit

One extra bit is added to the data.

- **Even parity:** total number of 1s becomes **even**.
- **Odd parity:** total number of 1s becomes **odd**.

*Example:* 1011001 has four 1s. Even parity bit = **0**. Odd parity bit = **1**.

| Errors | Found by one parity bit? |
|---|---|
| 1, 3, 5 … bits (odd number) | **Yes** |
| 2, 4, 6 … bits (even number) | **No** |

A single parity bit cannot tell **which** bit is wrong, so it cannot correct it.

**Circuit:** parity is made with **XOR gates**.

- Even parity bit P = A ⊕ B ⊕ C. Odd parity bit = (A ⊕ B ⊕ C)'.
- The even-parity checker finds E = A ⊕ B ⊕ C ⊕ P. **E = 1 means error.**
- For n data bits, the generator needs **n − 1** two-input XOR gates. 8 bits need 7.

## Two-dimensional parity

Put data in rows and columns. Add a parity bit to every row and every column.

If one bit is wrong, one row and one column fail. The bit where they **cross** is wrong. So 2-D parity can **correct one-bit errors**.

## Hamming distance

It is the **number of places where two codes are different**. XOR them and count the 1s.

10110110 ⊕ 11011100 = 01101010 → distance = **4**

**d_min** is the smallest distance between any two codes in the set.

| Job | Needs |
|---|---|
| **Detect** s errors | d_min = **s + 1** |
| **Correct** t errors | d_min = **2t + 1** |

*Example:* d_min = 5 → detects up to 4 errors, or corrects up to 2.

## Hamming code

**Richard Hamming** made it. It **corrects one-bit errors**.

**How many check bits?** Smallest p with **2ᵖ ≥ m + p + 1** (m = data bits).

| Data bits m | Check bits p | Total |
|---|---|---|
| 4 | 3 | 7 |
| 8 | 4 | 12 |
| 11 | 4 | 15 |
| 26 | 5 | 31 |

**Where are they?** At positions that are powers of 2: **1, 2, 4, 8, 16**. Data goes in the other positions.

**What does each check?** Write the position as a sum of powers of 2.

- P1 checks 1, 3, 5, 7, 9, 11 …
- P2 checks 2, 3, 6, 7, 10, 11 …
- P4 checks 4, 5, 6, 7, 12 …
- P8 checks 8 to 15

Position 11 = 8 + 2 + 1, so P8, P2 and P1 check it.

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

The (7, 4) code has d_min = 3. Adding one more overall parity bit makes d_min = 4. Then it **corrects 1 error and detects 2** (SEC-DED).

## CRC (Cyclic Redundancy Check)

It uses **modulo-2 division** (XOR, no carry and no borrow).

1. Write the generator as bits. x⁴ + x + 1 = **10011** (write 0 for a missing power).
2. If its highest power is r, add **r zeros** to the data.
3. Divide. The **remainder** (r bits) is the CRC.
4. Send data + CRC.
5. The receiver divides again. **Remainder 0 = accepted.**

*Example:* data 110101, generator 1011. Divide 110101000 by 1011 → remainder **111**. Send **110101111**.

CRC is very good at finding burst errors. It only detects.

## Checksum

1. Add all the data words.
2. Add any carry back to the last bit (wrap around).
3. Turn over the bits. This is the checksum.

*Example:* 0101 + 1100 + 1010 = 11011 → 1011 + 1 = 1100 → checksum = **0011**

The receiver adds everything, including the checksum. All 1s (complement 0) = accepted.

## Detect or correct?

| Method | Detects | Corrects |
|---|---|---|
| Parity | Yes | No |
| 2-D parity | Yes | One bit |
| Checksum, CRC | Yes | No |
| Hamming code | Yes | One bit |

> **Past paper (TRE 3):** Hamming code, CRC and checksum are **all** error-detecting codes. **Gray code is not.**

## Quick revision

- Parity misses an even number of errors.
- Detect s: s + 1. Correct t: 2t + 1.
- Hamming: 2ᵖ ≥ m + p + 1, check bits at 1, 2, 4, 8.
- CRC: add r zeros, divide with XOR, send the remainder.
- Checksum: add, wrap, complement.
