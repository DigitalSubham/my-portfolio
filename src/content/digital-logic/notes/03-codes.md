# Codes

A code is a fixed pattern of bits that stands for a digit, a letter or a symbol.

## Types of codes

| Type | Meaning | Examples |
|---|---|---|
| **Weighted** | Each bit place has a fixed value | 8421, 2421, 5421, 4221, 5211, 3321 |
| **Non-weighted** | Places have no fixed value | **Excess-3, Gray** |
| **Self-complementing** | Turning over the bits of d gives the code of 9 − d | **Excess-3, 2421** |
| **Sequential** | Each code = the one before + 1 | 8421, Excess-3 |
| **Alphanumeric** | For letters, digits and symbols | ASCII, EBCDIC, Unicode |

## BCD (8421)

Write **each decimal digit** in 4 bits.

- 3907 = 0011 1001 0000 0111
- Valid codes: 0000 to 1001. **Six codes are invalid:** 1010 to 1111.
- The largest value of one BCD digit is **9** (TRE 3).
- BCD needs more bits than binary. 255 = 12 bits in BCD, but 8 bits in binary.

**Packed BCD:** two digits in one byte (49 = 0100 1001). **Unpacked BCD:** one digit in one byte.

**Binary to BCD:** the circuit method is **shift-and-add-3** (double dabble). By hand, first change to decimal. 10110011 = 179 = 0001 0111 1001

## BCD addition

Add normally. Then **add 0110 (6)** to a group if:

- its sum is more than 9 (1010 to 1111), **or**
- a carry came out of it.

*Example:* 58 + 67

1. Units: 1000 + 0111 = 1111, more than 9. Add 0110 → write 0101, carry 1.
2. Tens: 0101 + 0110 + 1 = 1100, more than 9. Add 0110 → write 0010, carry 1.
3. Answer: **0001 0010 0101** = 125

We add 6 to jump over the 6 invalid codes.

## Excess-3 (XS-3)

**Add 3 to each digit**, then write 4 bits.

- 47 → 7 and 10 → **0111 1010**
- To read it, subtract 3. 1000 1011 0100 → 5, 8, 1 = **581**
- It is **self-complementing**: code of 2 = 0101. Turn it over = 1010 = code of 7. And 2 + 7 = 9.

**Excess-3 addition:** after adding, if there is a carry, **add 3**. If there is no carry, **subtract 3**.

*Example:* 4 + 3: 0111 + 0110 = 1101, no carry → 1101 − 0011 = **1010**, the code of 7.

## All decimal codes together

| Digit | 8421 | 2421 | 5421 | Excess-3 |
|---|---|---|---|---|
| 0 | 0000 | 0000 | 0000 | 0011 |
| 1 | 0001 | 0001 | 0001 | 0100 |
| 2 | 0010 | 0010 | 0010 | 0101 |
| 3 | 0011 | 0011 | 0011 | 0110 |
| 4 | 0100 | 0100 | 0100 | 0111 |
| 5 | 0101 | 1011 | 1000 | 1000 |
| 6 | 0110 | 1100 | 1001 | 1001 |
| 7 | 0111 | 1101 | 1010 | 1010 |
| 8 | 1000 | 1110 | 1011 | 1011 |
| 9 | 1001 | 1111 | 1100 | 1100 |

## Gray code

In Gray code, the next number changes in **only one bit**. It is also called **reflected binary**, **unit-distance**, **cyclic** or **minimum-error** code.

**Binary to Gray:** copy the first bit. Then XOR each pair of **neighbouring binary bits**.

- 13 = 1101 → 1, 1⊕1=0, 1⊕0=1, 0⊕1=1 → **1011**

**Gray to binary:** copy the first bit. Then XOR the **last binary bit you got** with the next Gray bit.

- Gray 1101011 → **1001101**
- Gray 11010 → 10011 = **19**

**3-bit Gray order:** 000, 001, 011, 010, 110, 111, 101, 100

**Uses:** shaft encoders and K-maps. It is **not** used for arithmetic.

*Example:* from 7 to 8, binary changes 4 bits (0111 → 1000), but Gray changes only 1.

> **Exam trap:** Gray is **not** weighted and does **not** detect errors by itself.

## Character codes

| Code | Bits | Point |
|---|---|---|
| **ASCII** | 7 bits = 128 characters | '0' = 48, 'A' = 65, 'a' = 97. Extended ASCII: 8 bits = 256 |
| **EBCDIC** | 8 bits | IBM mainframes. Its own table, not like ASCII |
| **Unicode** | UTF-8, UTF-16, UTF-32 | For all languages |

- Small letter = capital letter + **32**. 'm' = 109, so 'M' = 77.
- 'G' = 65 + 6 = **71** = 47₁₆ = 1000111.
- Character '7' = 48 + 7 = 55 = 0110111.

**Unicode forms:**

- **UTF-8:** 1 to 4 bytes. ASCII text is already correct UTF-8.
- **UTF-16:** 2 or 4 bytes.
- **UTF-32:** always 4 bytes.

## How many bits for a code?

For M symbols, find the smallest n with **2ⁿ ≥ M**.

26 letters + 10 digits = 36 symbols. 2⁵ = 32 is not enough, so we need **6 bits**.

## Quick revision

- BCD: 10 valid, 6 invalid codes. Correction = +6.
- Excess-3 = digit + 3. Non-weighted, but self-complementing.
- 8421 is weighted, but not self-complementing.
- Gray: one bit changes. First bit is copied.
- ASCII: 'A' = 65, 'a' = 97, '0' = 48.
