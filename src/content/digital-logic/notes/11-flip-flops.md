# Flip-flops

**Our story.** In the quiz, Team B presses the button for one second and lets go. The lamp goes off at once! Nobody can see who was first. Ravi says, "The machine must **remember**." The gates until now cannot remember. We need a new part: the flip-flop.

A flip-flop is a small memory. It stores **one bit**. It has two stable states, so it is also called a **bistable multivibrator**.

Its two outputs, Q and Q', are always opposite in normal use. **Qn** = present state. **Qn+1** = next state.

![A flip-flop with a lamp at Q. Q is 1 and Q' is 0.](img/one-bit-memory.svg)

## Latch and flip-flop

![Waves of clock, D, latch and flip-flop. The latch changes many times, the flip-flop only at the clock edge.](img/latch-vs-ff.svg)

| Latch | Flip-flop |
|---|---|
| **Level** triggered | **Edge** triggered |
| Output can change all the time the enable is active | Output changes **only at the clock edge** |
| Faster, simpler | Safer in clocked circuits |

> Q: Which one is level triggered?
>
> The **latch**

## Triggering

![A clock wave with its HIGH level, LOW level, rising edge and falling edge.](img/four-triggers.svg)

| Type | Responds when the clock is |
|---|---|
| Positive level | HIGH (1) |
| **Negative level** | **LOW (0)** |
| Positive edge | Going **0 → 1** |
| Negative edge | Going **1 → 0** |

In a symbol, a **triangle** means edge triggered. A **triangle with a bubble** means negative edge.

![Three boxes: level, positive edge with a triangle, and negative edge with a triangle and a circle.](img/edge-symbols.svg)

> **Past paper (TRE 3):** a negative-level-triggered flip-flop changes when the clock is **negative (LOW)**.

Between clock edges, a flip-flop **keeps** its old value.

> Q: The clock goes from 1 to 0. Which edge is it?
>
> The **negative** edge

> Q: A positive-edge flip-flop. The clock stays HIGH and D changes. Does Q change?
>
> **No.**

## SR latch

**Problem:** Two gates, and each one feeds the other. Once they agree, they hold each other. This is memory!

![Two NOR gates. The output of each one goes back to the input of the other one.](img/nor-latch.svg)

![00 hold, 01 reset, 10 set, 11 not allowed.](img/sr-four-cases.svg)

![Two NAND gates with the inputs S' and R'.](img/nand-latch.svg)

| Work | NOR latch | NAND latch (inputs S', R') |
|---|---|---|
| Hold | S = 0, R = 0 | S' = 1, R' = 1 |
| Set (Q = 1) | S = 1, R = 0 | S' = 0, R' = 1 |
| Reset (Q = 0) | S = 0, R = 1 | S' = 1, R' = 0 |
| **Not allowed** | **S = 1, R = 1** (both outputs 0) | **S' = 0, R' = 0** (both outputs 1) |

> Q: NOR latch: S = 1, R = 0. What is Q?
>
> **1**

> Q: NAND latch: S' = 1, R' = 1. What happens?
>
> **Hold.** Q stays the same.

> Q: Which input is not allowed in the NOR latch?
>
> **S = R = 1**

## The four flip-flops

![SR, JK, D and T, with the special point of each one.](img/four-flip-flops.svg)

![ON, OFF, ON, OFF. Each click changes the state.](img/toggle-pen.svg)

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

![Q starts at 0. After set, toggle, hold, toggle and reset it is 1, 0, 0, 1, 0.](img/jk-trace.svg)

> Q: JK with J = 1, K = 1 and Q = 1. What is the next Q?
>
> **0** (toggle)

> Q: T starts at Q = 0, and T = 1 for 3 clocks. What is Q?
>
> 1, 0, **1**

> Q: D = 0 and Q = 1. What is Q after the clock?
>
> **0**

## Excitation table

It answers: "Which input do I need for this change?" We use it to **design counters**. X = don't care.

| Qn → Qn+1 | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

![To go from 0 to 1, JK needs J = 1 and K can be anything.](img/excitation-idea.svg)

> Q: T flip-flop: 1 → 0. What is T?
>
> **1**

> Q: JK flip-flop: 1 → 1. What are J and K?
>
> **J = X, K = 0**

## Race-around condition

**Problem:** You press the switch of a fan for a long time, and it goes ON, OFF, ON, OFF by itself. In which state will it stop?

![The clock stays HIGH for a long time. Q changes again and again.](img/race-around.svg)

It happens in a **level-triggered JK** flip-flop when **J = K = 1**. If the clock stays HIGH for a long time, the output toggles again and again.

**Ways to stop it:**

1. Use **edge triggering**.
2. Use a **master–slave** JK flip-flop.
3. Keep the clock pulse shorter than the flip-flop delay: **tp < Δt < T**.

**Master–slave:** two latches in a line. Master works when the clock is 1, slave works when it is 0. So the output changes at the **falling edge**.

![The master is open when the clock is 1. The slave is open when the clock is 0.](img/master-slave.svg)

> Q: For which inputs does race-around happen?
>
> **J = K = 1**

> Q: Name two cures.
>
> **Edge triggering** and the **master–slave** flip-flop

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

![With K = J' it is D. With J = K it is T. With J = S and K = R it is SR.](img/jk-becomes.svg)

![Q and T go into an XOR gate, and its output goes to D.](img/d-to-t.svg)

> Q: How do you make a T flip-flop from a JK flip-flop?
>
> Join **J and K** together as T.

> Q: Which gate changes D into T?
>
> **XOR**

## Divide the clock by 2

![The clock wave, and under it Q, with waves of double length.](img/divide-by-two.svg)

If a flip-flop toggles at every clock, its output frequency is **half**. Three ways:

- JK with J = K = 1
- T with T = 1
- D with D = Q'

*Example:* 10 kHz clock → **5 kHz**.

> Q: Three such flip-flops in a line, clock 8 kHz. What is the last output?
>
> 8 ÷ 2 ÷ 2 ÷ 2 = **1 kHz**

## Preset and clear

![Preset from the top makes Q = 1. Clear from the bottom makes Q = 0.](img/preset-clear.svg)

These inputs work **at once**, without the clock. So they are called **asynchronous** inputs. They are stronger than J, K, D or T.

- **Preset (PRE):** makes Q = 1.
- **Clear (CLR):** makes Q = 0.
- If active-low, they work with 0. **Both active together is not allowed.**

> Q: Does CLEAR wait for the clock?
>
> **No.** It is asynchronous.

## Timing

![Setup time before the clock edge, and hold time after it.](img/setup-hold.svg)

| Word | Meaning |
|---|---|
| **Setup time** | Input must be steady for this time **before** the clock edge |
| **Hold time** | Input must be steady for this time **after** the clock edge |
| **Propagation delay** | Time from the clock edge to the output change |

*Example:* edge at 100 ns, setup 15, hold 5 → keep D steady from **85 to 105 ns**.

**Fastest clock:** smallest T = flip-flop delay + gate delay + setup time. 12 + 7 + 6 = 25 ns → 1 ÷ 25 ns = **40 MHz**.

![Flip-flop 12, gate 7 and setup 6 together make 25 ns.](img/fastest-clock.svg)

> Q: Flip-flop delay 10 ns, gate 5 ns, setup 5 ns. What is the fastest clock?
>
> 1 ÷ 20 ns = **50 MHz**

> Q: Is hold time before or after the clock edge?
>
> **After**

## Quick revision

- Latch = level. Flip-flop = edge.
- SR: 11 not allowed. JK: 11 toggles.
- D copies. T = 1 toggles.
- Race-around: JK, level triggered, J = K = 1.
- Toggle = frequency ÷ 2.
- Setup = before. Hold = after.
