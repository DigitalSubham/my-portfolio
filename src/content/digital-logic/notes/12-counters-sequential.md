# Counters, Registers & Sequential Design

Registers store data. Counters count clock pulses. Both are made from flip-flops.

## Counters

A counter with N states is called a **MOD-N** counter.

- Flip-flops needed: smallest n with **2ⁿ ≥ N**. MOD-10 needs 4. MOD-25 needs 5.
- Largest count of n bits = **2ⁿ − 1**. 6 bits: 63.
- Unused states = 2ⁿ − N. For MOD-10: 16 − 10 = **6**.
- After the last count, it goes back to 0.

*Example:* a 4-bit up counter is at 1011 (11). After 9 pulses: 20 − 16 = 4 = **0100**.

*Example:* a 4-bit down counter is at 0010. After 5 pulses: 2 − 5 + 16 = 13 = **1101**.

## Ripple and synchronous counters

| Point | Asynchronous (ripple) | Synchronous |
|---|---|---|
| Clock | Only the **first** flip-flop gets the clock | **All** get the same clock |
| Delay | Adds up: **n × tp** | One flip-flop delay + gate delay |
| Speed | Slow | **Fast** |
| Circuit | Simple | More gates |
| Wrong short counts (glitches) | More | Fewer |

> **Common mistake:** some notes say a synchronous counter has **no** delay. It still has the delay of one flip-flop and its gates.

**Fastest clock:**

- Ripple: f = 1 ÷ (n × tp). 5 bits × 20 ns = 100 ns → **10 MHz**
- Synchronous: f = 1 ÷ (tp + gate delay + setup). 20 + 10 + 10 = 40 ns → **25 MHz**

## Up or down in a ripple counter

| Flip-flop edge | Next clock from Q | Next clock from Q' |
|---|---|---|
| **Negative** edge | **Up** | Down |
| **Positive** edge | Down | **Up** |

## Decade (BCD) counter

It counts 0 to 9: **10 states, 4 flip-flops**. Example IC: **7490**.

To make MOD-10 from a 4-bit ripple counter, clear it at 1010. So connect **Q3 and Q1** to a NAND gate, and its output to CLEAR.

## Frequency division

A MOD-N counter divides the clock frequency by **N**. Joined counters **multiply**.

*Example:* 1 MHz → MOD-10 → MOD-5 = 1 MHz ÷ 50 = **20 kHz**.

## Shift registers

A register of n flip-flops stores **n bits**.

| Type | Data in | Data out | Clocks to load 8 bits |
|---|---|---|---|
| SISO | One by one | One by one | 8 |
| **SIPO** | One by one | All together | 8 |
| PISO | All together | One by one | 1 |
| **PIPO** | All together | All together | **1** |

- SIPO = serial to parallel. PISO = parallel to serial.
- Shift left = × 2. Shift right = ÷ 2. 00010110 (22) → left → 00101100 (44).
- **Bidirectional register:** shifts left and right.
- **Universal shift register (74194):** hold, shift right, shift left, parallel load. It needs **2** mode lines.

*Example:* 1011 shifts right with inputs 0, 1, 1 → 0101 → 1010 → **1101**.

## Ring and Johnson counters

Both are shift registers with feedback.

| Point | Ring | Johnson |
|---|---|---|
| Other names | One-hot counter | Twisted ring, switch-tail, walking ring |
| Feedback | Last **Q** → first | Last **Q'** → first |
| States with n flip-flops | **n** | **2n** |
| MOD-12 needs | 12 flip-flops | 6 flip-flops |
| Unused states | 2ⁿ − n | 2ⁿ − 2n |
| Start | 1000 (one 1 must be loaded) | 0000 |

- 4-bit ring: 1000 → 0100 → 0010 → 0001 → 1000
- 3-bit Johnson: 000 → 100 → 110 → 111 → 011 → 001 → 000

## Design a synchronous counter

1. Write the states in order.
2. Choose the flip-flops.
3. Use the **excitation table** to find the inputs.
4. Make the inputs short with K-maps.
5. Draw the circuit.

**Read a given circuit:** put the present state in the input equations. For D flip-flops, the next state = the D values.

*Example:* DA = B, DB = C, DC = A'B'. From 000 → 001 → 011 → 110 → 100 → 000. So it has 5 states.

**Self-starting counter:** if it starts in an unused state, it comes back to the main cycle by itself. **Lockout** means it stays stuck in unused states.

## Moore and Mealy machines

| Point | Moore | Mealy |
|---|---|---|
| Output depends on | **Present state only** | **Present state and input** |
| Output written | Inside the circle (state) | On the arrow, as input/output |
| States needed | Same or more | Same or **fewer** |
| Output changes | Only with the state | Can change at once when the input changes |

Flip-flops for k states: smallest n with 2ⁿ ≥ k. 9 to 16 states need 4.

**Sequence detector:** gives 1 when a pattern comes. For a pattern of n bits: Mealy needs **n** states, Moore needs **n + 1**. For 1101: 4 and 5.

*Example:* find 1010 in 1010101010. With **overlap** = 4 times. Without overlap = 2 times.

## State table and state reduction

- **State table:** shows next state and output for each input.
- **State diagram:** the same as a picture with circles and arrows.
- **Equivalent states:** same outputs and same (or equivalent) next states for every input. Join them into one. Fewer states may need fewer flip-flops.

## Synchronous and asynchronous sequential circuits

- **Synchronous:** state changes only at the **clock edge**.
- **Asynchronous:** no clock. It can be fast, but it is harder to design. It may have **races** (two bits change, and the order is not sure) and hazards.

## Hazards

A hazard is a **wrong short pulse (glitch)**. It comes because signals take paths with **different delays**.

| Type | Output should | But |
|---|---|---|
| **Static-1** | Stay 1 | Goes to 0 for a moment |
| **Static-0** | Stay 0 | Goes to 1 for a moment |
| **Dynamic** | Change once | Changes three or more times |

**Remove it:** add the **consensus term**. AB + A'C has a static-1 hazard when B = C = 1. Add **BC**. The function does not change.

(A + B)(A' + C) has a static-0 hazard when B = C = 0. Multiply by (B + C).

## Quick revision

- MOD-N: 2ⁿ ≥ N.
- Ripple delay adds up. Synchronous is fast.
- Ring = n states. Johnson = 2n.
- SIPO: n clocks. PIPO: 1 clock.
- Moore = state only. Mealy = state + input.
- Hazard = glitch. Add the consensus term.
