# Memory, Logic Families & Converters

This topic covers memory chips, programmable chips, what gates are made of, and how analog and digital are joined.

## RAM and ROM

| RAM | ROM |
|---|---|
| Read and write | Mainly read |
| **Volatile** (data is lost without power) | **Non-volatile** |
| Running programs | Fixed programs, such as start-up code |

| SRAM | DRAM |
|---|---|
| Bit in a **flip-flop** | Bit in a **capacitor** |
| No refresh | Needs **refresh** |
| Fast, costly → **cache** | Slow, cheap, dense → **main memory** |

| ROM type | Written | Erased |
|---|---|---|
| Mask ROM | At the factory | Never |
| PROM | Once by the user | Never |
| EPROM | By the user | **UV light**, whole chip |
| EEPROM | By the user | Electrically, byte by byte |
| Flash | By the user | Electrically, in **blocks** |

## Memory size

**2ⁿ × m** memory has **n address lines** and **m data lines**.

- 4K × 8: 4K = 2¹² → **12** address lines, **8** data lines
- 14 address lines, 8 data lines → 2¹⁴ = **16 KB**
- 64K × 16 bits = 64K × 2 bytes = **128 KB**
- 1 KB = 10 lines, 64 KB = 16 lines, **1 MB = 20 lines**

**Last address = first address + size − 1.** 4 KB from 2000H: 2000H + 1000H − 1 = **2FFFH**.

**Size = last − first + 1.** 4000H to 7FFFH = 4000H = **16 KB**.

## Join memory chips

**Chips needed = (needed size) ÷ (chip size)**

*Example:* 32K × 8 from 8K × 4 → (32 ÷ 8) × (8 ÷ 4) = 4 × 2 = **8 chips**

- **Longer word:** put chips side by side with the same address. Two 1K × 4 → 1K × 8.
- **More words:** use a **decoder** to choose a chip. 16K × 8 from 2K × 8 needs 8 chips and a **3-to-8 decoder**.

## ROM as a circuit

A ROM can make any truth table. Inputs are the address. Outputs are the stored word.

*Example:* square of a 4-bit number. 16 inputs, largest 225 needs 8 bits → **16 × 8 ROM**.

## Programmable logic devices

All have an **AND array** and then an **OR array**. So they give SOP form.

| Device | AND array | OR array |
|---|---|---|
| **PROM** | Fixed | **Programmable** |
| **PAL** | **Programmable** | Fixed |
| **PLA** | **Programmable** | **Programmable** |

- **PLA** = Programmable Logic Array (TRE 3). It is the most flexible of the three.
- **PAL** = Programmable Array Logic. It is simpler and faster than PLA.
- PROM with n inputs makes all **2ⁿ** product terms. 5 inputs, 4 outputs: 32 terms, 32 × 4 = **128 bits**.
- In a PLA, outputs can **share** product terms. Count each different term only once.

| CPLD | FPGA |
|---|---|
| A few PAL-like blocks | Very many small logic blocks |
| Keeps its program without power (usually) | Most use SRAM, so they **load again** at power-on |
| Smaller designs | Large designs |

An FPGA block has **look-up tables (LUT)** and flip-flops. A 4-input LUT stores 2⁴ = **16 bits**.

## Logic families

| Group | Made from | Families |
|---|---|---|
| **Bipolar** | BJT transistors | RTL, DTL, **TTL**, **ECL**, I²L |
| **Unipolar** | MOSFET transistors | PMOS, NMOS, **CMOS** |

| Point | TTL | ECL | CMOS |
|---|---|---|---|
| Full form | Transistor–Transistor Logic | Emitter-Coupled Logic | Complementary MOS |
| Known for | Common use | **Fastest** | **Lowest power** |
| Power | Medium | **Highest** | Very low when not switching |
| Noise margin | Medium | Low | **High** |
| Fan-out | About 10 | High | **Very high** (50 or more) |
| Supply | 5 V | About **−5.2 V** | 3 to 15 V (4000 series) |

- **Bipolar** uses electrons and holes. **Unipolar** uses only one of them, and has high input impedance.
- **RTL** is the oldest and simplest. **DTL** came next. Both are old now.
- **NMOS** is faster than **PMOS**. CMOS uses both together.
- Standard TTL supply is 5 V ± 5%.
- ECL is fast because its transistors **do not saturate**.
- In ECL, about −0.8 V is HIGH and −1.7 V is LOW.

## Words for logic families

| Word | Meaning | Formula |
|---|---|---|
| **Fan-in** | Number of inputs of a gate | |
| **Fan-out** | How many same gates one output can drive | Smaller of IOH ÷ IIH and IOL ÷ IIL |
| **Noise margin** | How much noise is allowed | NMH = VOH − VIH, NML = VIL − VOL |
| **Propagation delay** | Time for the output to change | (tPHL + tPLH) ÷ 2 |
| **Speed–power product** | Lower is better | Delay × power |

- Fan-out: 0.4 ÷ 0.04 = 10 and 8 ÷ 0.4 = 20 → **10**
- NMH = 4.4 − 3.5 = **0.9 V**. NML = 1.5 − 0.33 = **1.17 V**
- Delay: (8 + 12) ÷ 2 = **10 ns**
- 10 ns × 10 mW = **100 pJ**

## Output types

| Output | Point |
|---|---|
| **Totem-pole** | Fast. Outputs must **not** be joined together |
| **Open-collector** | Needs a **pull-up resistor**. Outputs can be joined: **wired-AND** |
| **Tri-state** | 0, 1 and **high impedance (Z)** = disconnected. Used in buses |

Two open-collector NAND gates joined: Y = (AB)'(CD)' = **(AB + CD)'**.

## DAC (digital to analog)

Use: play music from a phone.

**Output = input number × step size.** 01100100 = 100 and step 20 mV → **2.0 V**.

Step size = full-scale output ÷ (2ⁿ − 1).

| Type | Point |
|---|---|
| **Binary-weighted** | Each lower bit needs **double** the resistor. 8 bits, MSB 10 kΩ → LSB 2⁷ × 10 = **1.28 MΩ**. Hard to make for many bits |
| **R-2R ladder** | Only **two** resistor values. Easy and accurate |
| **Current steering** | High speed, such as video |

## ADC (analog to digital)

Use: record voice, read a temperature sensor. Steps: **sample → hold → quantise → code**.

- **Resolution** = number of bits. 8 bits = 2⁸ = **256 levels**. More bits = better.
- **Sampling rate** = samples in one second. It should be at least **two times** the highest signal frequency (Nyquist rule).

| Type | Time for n bits | Point |
|---|---|---|
| **Flash** | One step | **Fastest**. Used in oscilloscopes. Needs **2ⁿ − 1 comparators** (4 bits: 15) |
| **Successive approximation (SAR)** | **n clocks** | Uses **binary search**. Good speed, very common |
| **Counter (ramp)** | Up to 2ⁿ − 1 clocks | Slow, and time changes with the input |
| **Dual-slope** | Slowest | **Very accurate**, less noise. Used in digital multimeters |
| **Sigma-delta** | Slow to medium | High resolution. Used for audio |

- SAR, 10 bits, 2 MHz → 10 × 0.5 µs = **5 µs**
- Counter, 8 bits, 1 MHz → 255 × 1 µs = **255 µs**

**SAR steps for 10.3 V (4 bits, step 1 V):** try 8 keep, 12 remove, 10 keep, 11 remove → **1010**.

**Quantisation error** with rounding = **± half a step**. Step 20 mV → ±10 mV.

## Multivibrators

| Type | Stable states | Use |
|---|---|---|
| **Astable** | **0** | Makes a clock (square wave) by itself |
| **Monostable** | **1** | One pulse for each trigger (one-shot timer) |
| **Bistable** | **2** | Flip-flop, stores a bit |

## 555 timer

**Astable mode:**

- f = **1.44 ÷ ((R1 + 2R2)C)**
- HIGH time = 0.693(R1 + R2)C, LOW time = 0.693·R2·C
- Duty cycle = (R1 + R2) ÷ (R1 + 2R2). It is always **more than 50%** in the basic circuit.

*Example:* R1 = 2 kΩ, R2 = 4 kΩ, C = 0.01 µF → **14.4 kHz**, duty cycle 6 ÷ 10 = **60%**.

**Monostable mode:** pulse time = **1.1RC**.

## Quick revision

- Address lines: 2ⁿ words. 1 MB = 20 lines.
- PROM: OR. PAL: AND. PLA: both programmable.
- ECL fastest, CMOS lowest power.
- Open-collector = wired-AND. Tri-state = Z.
- Flash ADC: 2ⁿ − 1 comparators. SAR: n clocks.
- Astable 0, monostable 1, bistable 2 stable states.
