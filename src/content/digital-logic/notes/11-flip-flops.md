# Flip-flops

A flip-flop is a small memory. It stores **one bit**. It has two stable states, so it is also called a **bistable multivibrator**.

Its two outputs, Q and Q', are always opposite in normal use. **Qn** = present state. **Qn+1** = next state.

## Latch and flip-flop

| Latch | Flip-flop |
|---|---|
| **Level** triggered | **Edge** triggered |
| Output can change all the time the enable is active | Output changes **only at the clock edge** |
| Faster, simpler | Safer in clocked circuits |

## Triggering

| Type | Responds when the clock is |
|---|---|
| Positive level | HIGH (1) |
| **Negative level** | **LOW (0)** |
| Positive edge | Going **0 → 1** |
| Negative edge | Going **1 → 0** |

In a symbol, a **triangle** means edge triggered. A **triangle with a bubble** means negative edge.

> **Past paper (TRE 3):** a negative-level-triggered flip-flop changes when the clock is **negative (LOW)**.

Between clock edges, a flip-flop **keeps** its old value.

## SR latch

| Work | NOR latch | NAND latch (inputs S', R') |
|---|---|---|
| Hold | S = 0, R = 0 | S' = 1, R' = 1 |
| Set (Q = 1) | S = 1, R = 0 | S' = 0, R' = 1 |
| Reset (Q = 0) | S = 0, R = 1 | S' = 1, R' = 0 |
| **Not allowed** | **S = 1, R = 1** (both outputs 0) | **S' = 0, R' = 0** (both outputs 1) |

## The four flip-flops

| Type | Inputs and next state | Equation |
|---|---|---|
| **SR** | 00 hold, 01 reset, 10 set, **11 not allowed** | **Qn+1 = S + R'Qn** (with SR = 0) |
| **JK** | 00 hold, 01 reset, 10 set, **11 toggle** | **Qn+1 = JQn' + K'Qn** |
| **D** | Next state = D | **Qn+1 = D** |
| **T** | 0 hold, 1 toggle | **Qn+1 = T ⊕ Qn** |

- **Toggle** = change to the opposite value.
- D = **Data** or Delay. T = Toggle.
- Only SR has a not-allowed input. JK removes this problem.

*Example:* JK starts at Q = 0. Inputs (1,0), (1,1), (0,0), (1,1), (0,1) → Q = **1, 0, 0, 1, 0**.

## Excitation table

It answers: "Which input do I need for this change?" We use it to **design counters**. X = don't care.

| Qn → Qn+1 | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

## Race-around condition

It happens in a **level-triggered JK** flip-flop when **J = K = 1**. If the clock stays HIGH for a long time, the output toggles again and again.

**Ways to stop it:**

1. Use **edge triggering**.
2. Use a **master–slave** JK flip-flop.
3. Keep the clock pulse shorter than the flip-flop delay: **tp < Δt < T**.

**Master–slave:** two latches in a line. Master works when the clock is 1, slave works when it is 0. So the output changes at the **falling edge**.

## Change one flip-flop into another

| From | To | Connect |
|---|---|---|
| SR | D | S = D, R = D' |
| SR | JK | **S = JQ', R = KQ** |
| SR | T | S = TQ', R = TQ |
| JK | SR | J = S, K = R |
| JK | D | J = D, K = D' |
| JK | T | **J = K = T** |
| D | T | **D = T ⊕ Q** |
| D | JK | D = JQ' + K'Q |
| T | D | **T = D ⊕ Q** |
| T | JK | T = JQ' + KQ |

## Divide the clock by 2

If a flip-flop toggles at every clock, its output frequency is **half**. Three ways:

- JK with J = K = 1
- T with T = 1
- D with D = Q'

*Example:* 10 kHz clock → **5 kHz**.

## Preset and clear

These inputs work **at once**, without the clock. So they are called **asynchronous** inputs. They are stronger than J, K, D or T.

- **Preset (PRE):** makes Q = 1.
- **Clear (CLR):** makes Q = 0.
- If active-low, they work with 0. **Both active together is not allowed.**

## Timing

| Word | Meaning |
|---|---|
| **Setup time** | Input must be steady for this time **before** the clock edge |
| **Hold time** | Input must be steady for this time **after** the clock edge |
| **Propagation delay** | Time from the clock edge to the output change |

*Example:* edge at 100 ns, setup 15, hold 5 → keep D steady from **85 to 105 ns**.

**Fastest clock:** smallest T = flip-flop delay + gate delay + setup time. 12 + 7 + 6 = 25 ns → 1 ÷ 25 ns = **40 MHz**.

## Quick revision

- Latch = level. Flip-flop = edge.
- SR: 11 not allowed. JK: 11 toggles.
- D copies. T = 1 toggles.
- Race-around: JK, level triggered, J = K = 1.
- Toggle = frequency ÷ 2.
- Setup = before. Hold = after.
