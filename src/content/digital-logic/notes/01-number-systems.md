# Number systems

**Our story.** It is Science Day at Sunrise School. Imran, the computer teacher, and four students, Ravi, Meena, Amit and Sita, want to build an electronic scoreboard and a quiz machine. A machine knows only ON and OFF. So first they must learn how to write numbers with ON and OFF.

A number system is a way to write numbers. Computers use **binary** because a circuit has two easy states: OFF (0) and ON (1).

## Digital and analog

**Problem:** Meena sings into a microphone. How can a machine, which knows only ON and OFF, keep her voice?

![An analog wave goes smoothly up and down. A digital signal has only two heights.](img/digital-analog.svg)

- **Digital** signals have separate levels, usually 0 and 1. Examples: computer, mobile phone, digital camera.
- **Analog** signals change continuously. Example: human voice.

**Good points of digital:** easy to program, cheap, fast, reliable, easy to design, and less affected by noise.

![A noisy wave comes in, but we can still read 0, 1, 0, 1.](img/noise-digital.svg)

**Weak points:** the real world is analog, so we need converters. One lost bit can change the meaning of a lot of data.

> Q: A mercury thermometer: analog or digital?
>
> **Analog.** The level changes smoothly.

> Q: Why is digital less affected by noise?
>
> There are only two levels. A small noise does not change a 0 into a 1.

## The four main systems

![Five lamps: off, on, off, on, on. They mean 0 1 0 1 1.](img/switch-bits.svg)

![The digits of binary, octal, decimal and hexadecimal in four rows.](img/four-systems.svg)

| System | Base | Digits |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0 to 7 |
| Decimal | 10 | 0 to 9 |
| Hexadecimal | 16 | 0 to 9, then A=10, B=11, C=12, D=13, E=14, F=15 |

- **Base (radix)** = how many digits the system has.
- In base r, the largest digit is **r − 1**. So (1289)₈ is wrong, because 8 and 9 are not octal digits. (1G)₁₆ is also wrong.

> Q: Is (192)₈ a correct number?
>
> **No.** 9 is not an octal digit.

> Q: What is the largest digit in base 7?
>
> **6**

> Q: What does E mean in hexadecimal?
>
> **14**

## Place value

**Problem:** In 555 the same digit 5 has three different values. Why? Because of its **place**.

![1011011 with the weights 64, 32, 16, 8, 4, 2, 1. The sum is 91.](img/place-value.svg)

In base r, the places to the left of the point are r⁰, r¹, r² and so on. To the right they are r⁻¹, r⁻² and so on.

## Any base to decimal

![110.011 with the weights 4, 2, 1, half, quarter and one eighth. The sum is 6.375.](img/fraction-places.svg)

**Multiply each digit by its place value and add.**

- (1011011)₂ = 64 + 16 + 8 + 2 + 1 = **91**
- (1057)₈ = 512 + 0 + 40 + 7 = **559**
- (7A3)₁₆ = 7×256 + 10×16 + 3 = **1955**
- (4302)₅ = 4×125 + 3×25 + 0 + 2 = **577**
- (110.011)₂ = 6 + 0.25 + 0.125 = **6.375**
- (17.24)₈ = 15 + 2/8 + 4/64 = **15.3125**

Binary fraction places: 0.5, 0.25, 0.125, 0.0625.

> Q: (10101)₂ in decimal?
>
> 16 + 4 + 1 = **21**

> Q: (2F)₁₆ in decimal?
>
> 2 × 16 + 15 = **47**

> Q: (0.11)₂ in decimal?
>
> 0.5 + 0.25 = **0.75**

## Decimal to any base

**Whole part:** divide by the base again and again. Read the remainders from **bottom to top**.

*Example:* 500 to octal. 500÷8 = 62 r **4**, 62÷8 = 7 r **6**, 7÷8 = 0 r **7** → **(764)₈**

![500 is divided by 8 three times. The remainders 4, 6, 7 are read from bottom to top: 764.](img/divide-remainders.svg)

**Fraction part:** multiply by the base again and again. Read the whole digits from **top to bottom**.

*Example:* 0.6875 to octal. 0.6875×8 = **5**.5, then 0.5×8 = **4**.0 → **(0.54)₈**

![0.6875 is multiplied by 8 two times. The digits 5 and 4 are read from top to bottom.](img/multiply-fraction.svg)

*Example:* 19.8125 = **(10011.1101)₂**

> Q: Change 25 to binary.
>
> Remainders 1, 0, 0, 1, 1. Read up: **(11001)₂**

> Q: Change 0.625 to binary.
>
> 1.25, 0.5, 1.0 → **(0.101)₂**

## Fractions that never end

![3/8 is 0.011 and it ends. 1/10 is 0.000110011 and it goes on.](img/never-ending.svg)

A decimal fraction ends in binary only if its simplest bottom number is a **power of 2**.

- 0.375 = 3/8 → ends (0.011)
- 0.1 = 1/10 → never ends: 0.0 0011 0011 …
- 0.3 in hexadecimal = 0.4CCC…

But every ending binary fraction also ends in decimal.

> Q: Does 0.75 end in binary?
>
> **Yes.** 0.75 = 3/4, and 4 is a power of 2: 0.11

> Q: Does 0.2 end in binary?
>
> **No.** 0.2 = 1/5, and 5 is not a power of 2.

## Binary, octal and hexadecimal shortcuts

**Problem:** A long number like 10111011001 is hard to read. Can we write it in a shorter way?

![010 111 011 001 becomes 2 7 3 1.](img/group-three.svg)

![0001 1001 0111 0101 becomes 1 9 7 5.](img/group-four.svg)

- **1 octal digit = 3 bits**
- **1 hex digit = 4 bits**

Group from the **binary point**: to the left for the whole part, to the right for the fraction. Add zeros if a group is short.

| Change | Steps | Answer |
|---|---|---|
| (10111011001)₂ to octal | 010 111 011 001 | (2731)₈ |
| (1100101110101)₂ to hex | 0001 1001 0111 0101 | (1975)₁₆ |
| (0.1011)₂ to octal | .101 100 | (0.54)₈ |
| (2754)₈ to hex | 010 111 101 100 → 0101 1110 1100 | (5EC)₁₆ |

For octal ↔ hex, go through **binary**.

![2754 in octal goes to binary, and then to 5EC in hex.](img/octal-hex-bridge.svg)

> **Past paper (TRE 3):** 1234 = (10011010010)₂ = (2322)₈ = (4D2)₁₆. Also, (1011.1101)₂ = 11.8125.

> Q: (11010110)₂ in hex?
>
> 1101 0110 → **(D6)₁₆**

> Q: (375)₈ in binary?
>
> **011 111 101**

## Counting facts

![Eight boxes from 000 to 111. 3 bits give 8 values.](img/count-values.svg)

![1000 lies between 512 and 1024, so it needs 10 bits.](img/bits-needed.svg)

| Question | Rule | Example |
|---|---|---|
| How many values with n digits? | rⁿ | 4 hex digits: 16⁴ = 65,536 |
| Largest n-digit number | rⁿ − 1 | 12 bits: 4095. 3 octal digits: 511 |
| Bits needed for N | Smallest n with 2ⁿ > N | 1000 needs 10 bits |

> Q: How many different values do 5 bits give?
>
> 2⁵ = **32**, from 0 to 31

> Q: How many bits are needed for the number 64?
>
> **7.** 6 bits stop at 63.

## Find the unknown base

![The digits 1, 2, 1 have the weights b squared, b and 1. The base is 6.](img/unknown-base.svg)

Change both sides to decimal and solve.

- (121)_b = 49 → b² + 2b + 1 = 49 → (b + 1)² = 49 → **b = 6**
- √(224)_r = (13)_r → (r + 3)² = 2r² + 2r + 4 → **r = 5**
- x² − 10x + 31 = 0 has roots 5 and 8 in base b. Sum of roots = (10)_b = b = 5 + 8 = **13**

The base must be bigger than every digit in the number.

> Q: (25)_b = 21. Find b.
>
> 2b + 5 = 21 → **b = 8**

## Add and subtract in any base

**Problem:** In base 10 we carry after 9. When do we carry in base 7?

![5 + 6 = 11 = 7 + 4. Write 4 and carry 1.](img/base-carry.svg)

![One borrow is worth 10 in base 10, 8 in base 8 and 2 in base 2.](img/borrow-base.svg)

- **Add:** if the sum is equal to or more than the base, subtract the base and carry 1.
- **Subtract:** when you borrow, you borrow the **base**, not 10.

*Example:* (3465)₇ + (2356)₇. 5+6 = 11 = 7+4 → write 4, carry 1. Go on the same way → **(6154)₇**

*Example:* (4021)₆ − (2345)₆ = **(1232)₆**

> Q: (6)₈ + (5)₈ = ?
>
> 11 = 8 + 3 → **(13)₈**

> Q: (A)₁₆ + (9)₁₆ = ?
>
> 19 = 16 + 3 → **(13)₁₆**

## Unknown digits

![X567 + 2YX5 = 71YX in octal. From the right, X is 4 and then Y is 3.](img/unknown-digits.svg)

> **Past paper (TRE 2):** (X567)₈ + (2YX5)₈ = (71YX)₈. Units: 7+5 = 12 = (14)₈, so **X = 4**, carry 1. Next: 6+4+1 = 11 = (13)₈, so **Y = 3**.

> **Past paper (TRE 2):** (11X1Y)₈ = (12C9)₁₆. In binary: 001 001 011 001 001 = (11311)₈. So **X = 3, Y = 1**.

**Count the 1s quickly:** 16³×9 + 16²×7 + 16×5 + 3 = (9753)₁₆ = 1001 0111 0101 0011 → **nine** 1s.

## Quick revision

- To decimal: multiply by place value and add.
- From decimal: divide for the whole part, multiply for the fraction.
- Octal = 3 bits. Hex = 4 bits.
- n digits in base r: rⁿ values, largest rⁿ − 1.
- Borrow = the base.
