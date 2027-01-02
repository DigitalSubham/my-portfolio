# Codes

**Our story.** The score is ready inside the machine, but it is in binary. People want to see 47, and not 101111. And the team names have letters. So Meena needs **codes**: fixed patterns of bits for digits and letters.

A code is a fixed pattern of bits that stands for a digit, a letter or a symbol.

## Types of codes

![5, A and + go into the computer as bits.](img/code-idea.svg)

![Four boxes: weighted, non-weighted, self-complementing, and codes for letters and signs.](img/code-families.svg)

| Type | Meaning | Examples |
|---|---|---|
| **Weighted** | Each bit place has a fixed value | 8421, 2421, 5421, 4221, 5211, 3321 |
| **Non-weighted** | Places have no fixed value | **Excess-3, Gray** |
| **Self-complementing** | Turning over the bits of d gives the code of 9 − d | **Excess-3, 2421** |
| **Sequential** | Each code = the one before + 1 | 8421, Excess-3 |
| **Alphanumeric** | For letters, digits and symbols | ASCII, EBCDIC, Unicode |

> Q: Is Excess-3 weighted?
>
> **No.**

> Q: Name two self-complementing codes.
>
> **Excess-3 and 2421**

## BCD (8421)

**Problem:** The display has one small box for each digit. So each digit should have its own bits.

![1001 on the seats 8, 4, 2, 1 makes 9.](img/weighted-seats.svg)

![3, 9, 0 and 7 each get 4 bits.](img/bcd-digits.svg)

![16 codes. The first 10 are used, and the last 6 are not.](img/bcd-valid.svg)

Write **each decimal digit** in 4 bits.

- 3907 = 0011 1001 0000 0111
- Valid codes: 0000 to 1001. **Six codes are invalid:** 1010 to 1111.
- The largest value of one BCD digit is **9** (TRE 3).
- BCD needs more bits than binary. 255 = 12 bits in BCD, but 8 bits in binary.

![255 is 8 bits long in binary and 12 bits long in BCD.](img/bcd-longer.svg)

**Packed BCD:** two digits in one byte (49 = 0100 1001). **Unpacked BCD:** one digit in one byte.

![Packed 49 uses one byte. Unpacked 49 uses two bytes.](img/packed-bcd.svg)

**Binary to BCD:** the circuit method is **shift-and-add-3** (double dabble). By hand, first change to decimal. 10110011 = 179 = 0001 0111 1001

> Q: Write 58 in BCD.
>
> **0101 1000**

> Q: Is 1011 a BCD code?
>
> **No.** It is more than 9.

> Q: How many bits does 1000 need in BCD?
>
> 4 digits × 4 = **16 bits**

## BCD addition

Add normally. Then **add 0110 (6)** to a group if:

- its sum is more than 9 (1010 to 1111), **or**
- a carry came out of it.

*Example:* 58 + 67

1. Units: 1000 + 0111 = 1111, more than 9. Add 0110 → write 0101, carry 1.
2. Tens: 0101 + 0110 + 1 = 1100, more than 9. Add 0110 → write 0010, carry 1.
3. Answer: **0001 0010 0101** = 125

![58 + 67 in BCD. Both groups are more than 9, so 6 is added to both. The answer is 125.](img/bcd-add.svg)

We add 6 to jump over the 6 invalid codes.

> Q: 4 + 5 in BCD gives 1001. Do we add 6?
>
> **No.** 9 is a correct code.

> Q: 8 + 9 gives 1 0001. Do we add 6?
>
> **Yes**, because a carry came out. 0001 + 0110 = 0111 → **17**

## Excess-3 (XS-3)

![4 becomes 0111 and 7 becomes 1010.](img/xs3-digits.svg)

**Add 3 to each digit**, then write 4 bits.

- 47 → 7 and 10 → **0111 1010**
- To read it, subtract 3. 1000 1011 0100 → 5, 8, 1 = **581**
- It is **self-complementing**: code of 2 = 0101. Turn it over = 1010 = code of 7. And 2 + 7 = 9.

![Pairs of codes: 0 and 9, 1 and 8, 2 and 7, 3 and 6, 4 and 5. Each pair has opposite bits.](img/xs3-mirror.svg)

**Excess-3 addition:** after adding, if there is a carry, **add 3**. If there is no carry, **subtract 3**.

![If a carry came out, add 3. If not, subtract 3.](img/xs3-correct.svg)

*Example:* 4 + 3: 0111 + 0110 = 1101, no carry → 1101 − 0011 = **1010**, the code of 7.

> Q: Write 6 in Excess-3.
>
> 6 + 3 = 9 → **1001**

> Q: What is 0011 in Excess-3?
>
> 3 − 3 = **0**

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

> Q: Which digit is 1100 in Excess-3? And in 2421?
>
> Excess-3: **9**. 2421: **6**.

## Gray code

**Problem:** A wheel turns from 7 to 8. In binary all 4 bits must change. If one bit is late, the machine reads a wrong number.

![Eight Gray codes in a circle. Each step changes only one bit.](img/gray-wheel.svg)

In Gray code, the next number changes in **only one bit**. It is also called **reflected binary**, **unit-distance**, **cyclic** or **minimum-error** code.

**Binary to Gray:** copy the first bit. Then XOR each pair of **neighbouring binary bits**.

- 13 = 1101 → 1, 1⊕1=0, 1⊕0=1, 0⊕1=1 → **1011**

![Binary 1101 becomes Gray 1011. The first bit is copied, the others are XOR of two neighbours.](img/bin-to-gray.svg)

**Gray to binary:** copy the first bit. Then XOR the **last binary bit you got** with the next Gray bit.

- Gray 1101011 → **1001101**
- Gray 11010 → 10011 = **19**

![Gray 1101 becomes binary 1001. Each new bit is used for the next one.](img/gray-to-bin.svg)

**3-bit Gray order:** 000, 001, 011, 010, 110, 111, 101, 100

**Uses:** shaft encoders and K-maps. It is **not** used for arithmetic.

*Example:* from 7 to 8, binary changes 4 bits (0111 → 1000), but Gray changes only 1.

![From 7 to 8, binary changes 4 bits and Gray changes 1 bit.](img/gray-jump.svg)

> **Exam trap:** Gray is **not** weighted and does **not** detect errors by itself.

> Q: Binary 1010 to Gray?
>
> 1, 1⊕0=1, 0⊕1=1, 1⊕0=1 → **1111**

> Q: Gray 111 to binary?
>
> 1, 1⊕1=0, 0⊕1=1 → **101**

> Q: Is Gray code used for adding?
>
> **No.**

## Character codes

**Problem:** The quiz machine must show the name "RAVI". How can letters become numbers?

![Digits are at 48 to 57, capital letters at 65 to 90, small letters at 97 to 122.](img/ascii-line.svg)

| Code | Bits | Point |
|---|---|---|
| **ASCII** | 7 bits = 128 characters | '0' = 48, 'A' = 65, 'a' = 97. Extended ASCII: 8 bits = 256 |
| **EBCDIC** | 8 bits | IBM mainframes. Its own table, not like ASCII |
| **Unicode** | UTF-8, UTF-16, UTF-32 | For all languages |

- Small letter = capital letter + **32**. 'm' = 109, so 'M' = 77.
- 'G' = 65 + 6 = **71** = 47₁₆ = 1000111.
- Character '7' = 48 + 7 = 55 = 0110111.

![M is 77 and m is 109. The difference is 32.](img/ascii-case.svg)

**Unicode forms:**

- **UTF-8:** 1 to 4 bytes. ASCII text is already correct UTF-8.
- **UTF-16:** 2 or 4 bytes.
- **UTF-32:** always 4 bytes.

![UTF-8 uses 1 to 4 bytes, UTF-16 uses 2 or 4, and UTF-32 always uses 4.](img/utf-bytes.svg)

> Q: What is the ASCII code of 'C'?
>
> 65 + 2 = **67**

> Q: 'e' = 101. What is 'E'?
>
> 101 − 32 = **69**

> Q: How many characters has 7-bit ASCII?
>
> **128**

## How many bits for a code?

![36 symbols: 5 bits give 32 and are not enough. 6 bits give 64.](img/bits-for-symbols.svg)

For M symbols, find the smallest n with **2ⁿ ≥ M**.

26 letters + 10 digits = 36 symbols. 2⁵ = 32 is not enough, so we need **6 bits**.

> Q: How many bits for 100 symbols?
>
> 2⁷ = 128 → **7 bits**

## Quick revision

- BCD: 10 valid, 6 invalid codes. Correction = +6.
- Excess-3 = digit + 3. Non-weighted, but self-complementing.
- 8421 is weighted, but not self-complementing.
- Gray: one bit changes. First bit is copied.
- ASCII: 'A' = 65, 'a' = 97, '0' = 48.
