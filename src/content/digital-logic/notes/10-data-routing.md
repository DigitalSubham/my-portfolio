# Data-routing circuits

**Our story.** Four teams sit at four tables, but there is only one big display. Each table has a wire. Which team should be shown now? Sita says, "It is like a railway station. Somebody must move the track."

These circuits choose, send and change the form of data. All are combinational.

## At a glance

![MUX: many lines to one. DEMUX: one line to many. Decoder: code to line. Encoder: line to code.](img/four-circuits.svg)

| Circuit | Inputs → outputs | Simple meaning |
|---|---|---|
| **Multiplexer (MUX)** | 2ⁿ → 1 | Chooses one input |
| **Demultiplexer (DEMUX)** | 1 → 2ⁿ | Sends one input to one of many outputs |
| **Decoder** | n → 2ⁿ | Code to one active line |
| **Encoder** | 2ⁿ → n | Active line to code |

## Multiplexer

![Four tracks I0 to I3. The select lines are 10, so I2 is joined to the output.](img/mux-rail.svg)

![2-to-1, 4-to-1, 8-to-1 and 32-to-1 need 1, 2, 3 and 5 select lines.](img/mux-gate-lines.svg)

Other names: **data selector**, **many-to-one** circuit.

- 2ⁿ inputs need **n select lines**. 8-to-1 needs **3** (TRE 3). 32-to-1 needs 5.
- 4-to-1 MUX: Y = S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3
- S1S0 = 10 → output is **I2**.

**Uses:** data selection, **parallel to serial** change, making Boolean functions.

**Make a big MUX from small ones:** keep dividing and add.

- 16-to-1 from 4-to-1: 4 + 1 = **5**
- 64-to-1 from 4-to-1: 16 + 4 + 1 = **21**

![Four small 4-to-1 MUXes go into one more. Together 5.](img/mux-tree.svg)

**Which MUX can make any n-variable function?**

- 2ⁿ-to-1 MUX, directly
- **2ⁿ⁻¹-to-1 MUX**, with at most one inverter

So any 4-variable function needs only an **8-to-1** MUX.

**Make F(A,B,C) = Σm(1, 2, 6, 7) with a 4-to-1 MUX (A, B as select lines):**

| AB | F when C = 0 | F when C = 1 | Input |
|---|---|---|---|
| 00 | 0 | 1 | I0 = **C** |
| 01 | 1 | 0 | I1 = **C'** |
| 10 | 0 | 0 | I2 = **0** |
| 11 | 1 | 1 | I3 = **1** |

![A MUX with the inputs C, C', 0 and 1. A and B are the select lines.](img/mux-function.svg)

A MUX can make any circuit, so it is **functionally complete** (with 0 and 1 as inputs).

> Q: How many select lines has a 16-to-1 MUX?
>
> **4**

> Q: S1S0 = 01 in a 4-to-1 MUX. Which input goes out?
>
> **I1**

> Q: How many 2-to-1 MUXes make a 4-to-1 MUX?
>
> 2 + 1 = **3**

> Q: What is the smallest MUX for any 3-variable function (one inverter allowed)?
>
> **4-to-1**

## Demultiplexer

![One letter comes in. Select 10 sends it to Y2 only.](img/demux-post.svg)

![A MUX at one end and a DEMUX at the other end of one wire.](img/mux-demux-line.svg)

Other names: **data distributor**, **one-to-many** circuit.

- 1-to-8 DEMUX: 1 data input, **3 select lines**, 8 outputs.
- Use: **serial to parallel** change.
- D = 1, S1S0 = 10 → Y2 = 1. So Y3Y2Y1Y0 = **0100**.
- 1-to-64 from 1-to-8: 1 + 8 = **9**.

> Q: Which circuit changes serial data into parallel data?
>
> **DEMUX**

> Q: How many select lines has a 1-to-16 DEMUX?
>
> **4**

## Decoder

**Problem:** The machine gives the code 10. But on the board, one of four team lamps must glow. Which circuit opens the code?

![The code 10 goes into a 2-to-4 decoder. Only the lamp Y2 glows.](img/decoder-lamps.svg)

n inputs give up to **2ⁿ** outputs. Only **one** output is active. Uses: choosing a memory location, and displays.

- 4-to-16 decoder with input 1011 → **Y11** is active.
- Each output is one **minterm**. So decoder + **OR gate** makes any function.
- If **enable** = 0, no output is active.
- **Decoder with enable = DEMUX.** Give the data to the enable input.

![Data goes into the enable pin of a decoder and comes out at one output.](img/decoder-demux.svg)

**Active-low outputs:** the chosen output is **0** and the others are 1. Input 011 → 11110111. For active-low outputs, use a **NAND** gate to make the function.

![Input 3. Active-high gives 00001000, active-low gives 11110111.](img/active-low.svg)

**Full adder from a 3-to-8 decoder:**

- Sum = OR of outputs 1, 2, 4, 7
- Carry = OR of outputs 3, 5, 6, 7

![A 3-to-8 decoder and two OR gates, one for Sum and one for Carry.](img/decoder-full-adder.svg)

**Bigger decoders:**

- 4-to-16 from 2-to-4: 1 + 4 = **5**
- 4-to-16 from 3-to-8: **2** (the extra input goes to the enables, through one inverter)

![One 2-to-4 decoder switches on one of four others.](img/decoder-tree.svg)

> Q: How many outputs has a decoder with 5 inputs?
>
> **32**

> Q: Enable = 0. How many outputs are active?
>
> **None**

> Q: Active-high 2-to-4 decoder, input 11. What is Y3Y2Y1Y0?
>
> **1000**

## Encoder

**Problem:** A child presses the key 5. The machine cannot read "5". It needs 101.

![Key 5 is pressed. The 8-to-3 encoder gives 101.](img/encoder-keypad.svg)

Use: keyboard (key to code). It does the opposite of a decoder. 8-to-3 encoder: D5 active → **101**.

4-to-2 encoder: **A1 = Y3 + Y2, A0 = Y3 + Y1**

With only 2-to-1 MUXes, a 4-to-2 encoder needs **2** (one for each output).

**Problems of a simple encoder:**

1. If two inputs are active, the output is wrong. Y1 and Y2 together give 11.
2. "No input" and "Y0 active" both give 00. A **valid bit** solves this.

![Two keys together give a wrong code. No key gives the same code as Y0.](img/encoder-trouble.svg)

**Priority encoder:** if many inputs are active, the **highest priority** input wins.

For Y3 as highest: **A1 = Y3 + Y2, A0 = Y3 + Y2'Y1**. Input 0110 → Y2 wins → **10**.

![Y2 and Y1 are both 1. Y2 is higher and wins.](img/priority-queue.svg)

> Q: 8-to-3 encoder, D6 is active. What is the output?
>
> **110**

> Q: 4-to-2 priority encoder, Y3 highest. Y3Y2Y1Y0 = 1011. What is the output?
>
> Y3 wins → **11**

## Seven-segment display

![The digit 8 with the names a to g on its seven parts.](img/seven-seg-names.svg)

It shows digits with 7 LEDs named a to g: **a** top, **b** top right, **c** bottom right, **d** bottom, **e** bottom left, **f** top left, **g** middle.

| Digit | Segments ON | Count |
|---|---|---|
| 0 | a b c d e f | 6 |
| 1 | b c | 2 |
| 2 | a b d e g | 5 |
| 3 | a b c d g | 5 |
| 4 | b c f g | 4 |
| 5 | a c d f g | 5 |
| 6 | a c d e f g | 6 |
| 7 | a b c | 3 |
| 8 | all | 7 |
| 9 | a b c d f g | 6 |

![The digits 0 to 9 on a seven-segment display.](img/seven-seg-digits.svg)

| Type | Common pin | Segment glows with | Decoder IC |
|---|---|---|---|
| **Common anode** | +VCC | **0** (LOW) | 7447 |
| **Common cathode** | Ground | **1** (HIGH) | 7448 |

![Common anode glows with 0. Common cathode glows with 1.](img/anode-cathode.svg)

Digit 1 on common anode: a b c d e f g = **1001111**.

With don't-cares, segment a = **A + C + BD + B'D'**.

> **Past paper (TRE 1):** a railway station clock uses a **seven-segment decoder**.

> Q: Which digit uses only the segments b and c?
>
> **1**

> Q: Which segment is OFF in the digit 0?
>
> **g**

> Q: Common cathode: which value makes a segment glow?
>
> **1**

## Code converters

**Binary to Gray:** G3 = B3, and G2 = B3 ⊕ B2, G1 = B2 ⊕ B1, G0 = B1 ⊕ B0.

![B3 goes straight to G3. G2 and G1 are made by XOR gates.](img/gray-converter.svg)

**Gray to binary:** B3 = G3, and B2 = B3 ⊕ G2, B1 = B2 ⊕ G1, B0 = B1 ⊕ G0. Gray 1101 → **1001**.

Both need **n − 1** XOR gates. For 4 bits: 3.

**BCD (ABCD) to Excess-3 (WXYZ):**

- W = A + BC + BD
- X = B'C + B'D + BC'D'
- Y = CD + C'D'
- Z = D'

![0101 goes in, 0011 is added, and 1000 comes out.](img/bcd-xs3-box.svg)

> Q: How many XOR gates for an 8-bit binary to Gray converter?
>
> **7**

## Quick revision

- MUX = many to one. DEMUX = one to many.
- Select lines = log₂(inputs).
- MUX: parallel → serial. DEMUX: serial → parallel.
- Decoder outputs = minterms.
- Decoder + enable = DEMUX.
- Priority encoder: highest input wins.
- Common anode glows with 0.
