# Binary arithmetic & complements

**Our story.** The scoreboard must add points when a team is right, and take away points when a team is wrong. So the score can even be less than zero. Ravi asks, "We have only 0 and 1. Where do we put the minus sign?"

This topic is about adding and subtracting in binary, and how a computer stores negative numbers.

## Binary addition

![0 + 0 is 0. 0 + 1 is 1. 1 + 1 is 0 with carry 1. 1 + 1 + 1 is 1 with carry 1.](img/add-rules.svg)

![1101101 + 1011011 with all carries. The sum is 11001000.](img/add-example.svg)

| Sum | Write | Carry |
|---|---|---|
| 0 + 0 | 0 | 0 |
| 0 + 1 | 1 | 0 |
| 1 + 1 | 0 | 1 |
| 1 + 1 + 1 | 1 | 1 |

*Example:* 1101101 + 1011011 = **11001000** (109 + 91 = 200)

> Q: 1011 + 110 = ?
>
> 11 + 6 = 17 → **10001**

## Subtraction, multiplication and division

![1011 × 110 is made from three rows, each one step to the left. The sum is 1000010.](img/multiply-shift.svg)

- **Subtract:** 0 − 1 = 1 with a borrow of 1. Example: 1100010 − 101101 = **110101** (98 − 45 = 53)
- **Multiply:** write shifted copies and add. Example: 1011 × 110 = **1000010** (11 × 6 = 66)
- **Divide:** same as long division. Example: 111011 ÷ 101 = quotient **1011**, remainder **100** (59 ÷ 5 = 11, remainder 4)

An n-bit number × an m-bit number needs up to **n + m bits**. So 8 × 8 bits → 16 bits.

![8 bits times 8 bits gives 16 bits.](img/product-bits.svg)

**Octal and hex:** carry and borrow are 8 and 16.

- (5367)₈ + (2715)₈ = (10304)₈
- (8BAD)₁₆ + (5E9C)₁₆ = (EA49)₁₆
- (A0F3)₁₆ − (3CDE)₁₆ = (6415)₁₆
- (2F)₁₆ × (1A)₁₆ = (4C6)₁₆ (47 × 26 = 1222)

> Q: How many bits can the answer of 4 bits × 4 bits need?
>
> **8 bits**

> Q: 101 × 11 = ?
>
> 5 × 3 = 15 → **1111**

## Complements

**Problem:** A clock shows 10. To go to 7 you can turn back 3 hours, or go forward 9 hours. So to subtract, we can also **add** another number.

![Every bit of 10110100 is turned over. The result is 01001011.](img/ones-flip.svg)

For base r there are two complements:

| Name | How to find it | Binary | Decimal | Octal | Hex |
|---|---|---|---|---|---|
| (r−1)'s | Subtract each digit from r−1 | 1's | 9's | 7's | 15's |
| r's | (r−1)'s + 1 | 2's | 10's | 8's | 16's |

Formula: r's complement of an n-digit number N = **rⁿ − N**.

- 1's complement of 10110100 = **01001011** (turn every bit over)
- 2's complement of 10110100 = 01001011 + 1 = **01001100**
- 10's complement of 5207 = 10000 − 5207 = **4793**
- 8's complement of (3504)₈ = 4273 + 1 = **(4274)₈**
- 16's complement of (3AF)₁₆ = C50 + 1 = **(C51)₁₆**

**Shortcut for 2's complement:** start from the right. Copy up to and including the **first 1**. Turn over all the other bits. 01011000 → **10101000**

![In 01011000 the last four bits 1000 are copied, and the first four are turned over.](img/twos-shortcut.svg)

Taking the 2's complement **two times** gives the same number back.

> **Past paper (TRE 2):** which 4-bit number equals its own 2's complement? **1000**. (0000 also does.)

> Q: 1's complement of 11001?
>
> **00110**

> Q: 2's complement of 0110?
>
> 1001 + 1 = **1010**

> Q: 9's complement of 274?
>
> 999 − 274 = **725**

> Q: 10's complement of 274?
>
> 725 + 1 = **726**

## Signed numbers

**Problem:** Team B has lost 5 points and has −5. The display has only bits, and no place for a minus.

![The first bit is 0 for plus and 1 for minus.](img/sign-bit.svg)

![A wheel of 4-bit numbers in 2's complement. 0 to 7 on one side, −1 to −8 on the other.](img/number-wheel.svg)

The leftmost bit (**MSB**) is the sign: 0 = positive, 1 = negative. Positive numbers look the same in all three methods.

| Method | How −N is made | Range for n bits | 8-bit range | Zeros |
|---|---|---|---|---|
| Sign-magnitude | Change only the sign bit | −(2ⁿ⁻¹−1) to +(2ⁿ⁻¹−1) | −127 to +127 | **Two** |
| 1's complement | Turn over all bits | −(2ⁿ⁻¹−1) to +(2ⁿ⁻¹−1) | −127 to +127 | **Two** |
| **2's complement** | Turn over all bits, add 1 | **−2ⁿ⁻¹ to +(2ⁿ⁻¹−1)** | **−128 to +127** | **One** |

Computers use 2's complement: it has one zero, and the same adder can add and subtract.

16-bit 2's complement range: −32,768 to +32,767.

![A line from −128 to +127 with 0 in the middle.](img/range-line.svg)

**Same bits, different value:** 10000000 is −128 in 2's complement, −127 in 1's complement and −0 in sign-magnitude.

![1000 0000 has three values: −128, −127 and −0.](img/same-bits.svg)

**Read a 2's complement number quickly:** give the MSB a negative weight. 1011 = −8 + 2 + 1 = **−5**

![1011 with the weights −8, 4, 2, 1 gives −5.](img/negative-weight.svg)

*Example:* −100 in 16 bits. +100 = 0064₁₆ → turn over FF9B → add 1 → **(FF9C)₁₆**

*Example:* −200 needs **9 bits**, because 8 bits stop at −128.

> Q: What is 1111 in 4-bit 2's complement?
>
> −8 + 4 + 2 + 1 = **−1**

> Q: Write −6 in 4-bit 2's complement.
>
> 0110 → 1001 + 1 = **1010**

> Q: What is the range of 6 bits in 2's complement?
>
> **−32 to +31**

> Q: Which method has only one zero?
>
> **2's complement**

## Subtraction by complements

![In 2's complement the carry is thrown away. In 1's complement it is added at the end.](img/carry-two-ways.svg)

To find M − N, add M and the complement of N.

| | 2's (or 10's) complement | 1's (or 9's) complement |
|---|---|---|
| **Carry comes out** | Answer is positive. **Drop** the carry | Answer is positive. **Add** the carry to the last bit (end-around carry) |
| **No carry** | Answer is **negative**. Take the 2's complement and put − | Answer is **negative**. Take the 1's complement and put − |

*Example:* 1010110 − 1000100 (86 − 68). 1010110 + 0111100 = **1** 0010010 → drop the carry → **0010010** = 18

*Example:* 1000100 − 1010110. 1000100 + 0101010 = 1101110, no carry → **−0010010** = −18

![No carry, then the complement of 1101110 is 0010010. The answer is −18.](img/no-carry-negative.svg)

*Example with 10's complement:* 72532 − 03250 = 72532 + 96750 = **1**69282 → **69282**. The opposite, 3250 − 72532, gives no carry → **−69282**

> Q: 1001 − 0100 with 2's complement?
>
> 1001 + 1100 = **1** 0101 → drop the carry → **0101** = 5

> Q: There is no carry in 1's complement subtraction. Is the answer plus or minus?
>
> **Minus.** Take the 1's complement and put −.

## Overflow

**Problem:** Team A has +100 points and wins 60 more. The display shows −96! What happened?

![A glass is full at +127. 120 fits in, but 160 runs over.](img/overflow-glass.svg)

**Overflow** means the answer is too big for the given bits.

For **signed** numbers, overflow happens when:

- two **positive** numbers give a negative answer, or
- two **negative** numbers give a positive answer.

![Plus and plus that give minus is overflow. Minus and minus that give plus is overflow. Plus and minus is never overflow.](img/overflow-rule.svg)

Test: **V = (carry into MSB) XOR (carry out of MSB)**. If V = 1, there is overflow.

*Example:* +100 + 60 in 8 bits = 10100000, which reads −96. This is overflow, because the limit is +127.

> **Exam traps:**
> - Numbers with **opposite signs never overflow**.
> - For signed numbers, a carry out alone is **not** overflow.
> - For **unsigned** numbers, a carry out **does** mean the answer is too big.

> Q: In 4 signed bits, does 0101 + 0100 overflow?
>
> **Yes.** 5 + 4 = 9, but the limit is +7. The answer 1001 shows minus.

> Q: Can +90 + (−120) overflow in 8 bits?
>
> **No.** Opposite signs never overflow.

## Sign extension and shifts

![1011 becomes 11111011. The value is still −5.](img/sign-extension.svg)

![11010100 moved two places to the right. A logical shift puts 00 in front, an arithmetic shift puts 11.](img/two-shifts.svg)

- **Sign extension:** to use more bits, copy the **sign bit** to the left. 1011 → 1111**1011** (still −5)
- **Logical shift:** fill the empty place with 0.
- **Arithmetic right shift:** fill the empty place with the **sign bit**. 11010100 (−44) shifted right 2 places = **11110101** (−11)
- Left shift by 1 = multiply by 2. Right shift by 1 = divide by 2.

> Q: Extend 0110 to 8 bits.
>
> **00000110.** The sign bit is 0.

> Q: 00001100 is moved one place to the left. What is the value?
>
> 12 × 2 = **24**

## Bitwise operations

![AND with 0 clears, OR with 1 sets, XOR with 1 turns the bit over.](img/bit-masks.svg)

Work on each pair of bits separately.

| Operation | Use |
|---|---|
| **AND** with 0 | Makes the bit 0 (clear) |
| **OR** with 1 | Makes the bit 1 (set) |
| **XOR** with 1 | Turns the bit over (toggle) |

- 1010 AND 1100 = **1000** (TRE 3)
- 10110110 XOR 11011011 = 01101101
- 10100101 XOR 00001111 = 10101010 (only the lower 4 bits turn over)
- NOT x = **−x − 1** in 2's complement. So NOT of +45 is −46.

> Q: 1100 OR 1010 = ?
>
> **1110**

> Q: 1100 XOR 1010 = ?
>
> **0110**

> Q: What is NOT 7 in 2's complement?
>
> −7 − 1 = **−8**

## Floating point

![The sign has 1 bit, the exponent 8 bits and the mantissa 23 bits. −6.5 is shown as an example.](img/float-parts.svg)

Very large numbers and fractions are stored like scientific notation: **sign, exponent, mantissa**.

In the IEEE 754 single format (32 bits): 1 sign bit, **8 exponent bits** (bias 127) and **23 mantissa bits**. The double format has 64 bits: 1, 11 (bias 1023) and 52.

> Q: How many bits has the mantissa in the single format?
>
> **23**

> Q: What is the bias in the single format?
>
> **127**

## Quick revision

- 2's complement = turn over + 1.
- 8-bit 2's complement: −128 to +127.
- Only 2's complement has one zero.
- Carry out: drop it in 2's, add it in 1's.
- No carry = negative answer.
- Opposite signs never overflow.
