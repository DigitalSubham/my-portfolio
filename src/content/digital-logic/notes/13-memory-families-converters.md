# Memory, Logic Families & Converters

**Our story.** The machine works! Now the last jobs. It must keep the names of 60 teams. It must play a real bell sound. And it must hear when people clap. So we need memory, good chips, and a bridge between numbers and sound.

This topic covers memory chips, programmable chips, what gates are made of, and how analog and digital are joined.

## RAM and ROM

![RAM is like a blackboard. ROM is like a printed book.](img/ram-rom.svg)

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

![SRAM keeps the bit in a flip-flop. DRAM keeps it in a bucket that leaks.](img/sram-dram.svg)

| ROM type | Written | Erased |
|---|---|---|
| Mask ROM | At the factory | Never |
| PROM | Once by the user | Never |
| EPROM | By the user | **UV light**, whole chip |
| EEPROM | By the user | Electrically, byte by byte |
| Flash | By the user | Electrically, in **blocks** |

![Mask ROM, PROM, EPROM, EEPROM and flash, from hard to easy to change.](img/rom-family.svg)

> Q: Which memory needs refresh?
>
> **DRAM**

> Q: Which ROM is erased with UV light?
>
> **EPROM**

> Q: Which one is used for cache?
>
> **SRAM**

## Memory size

![A 4K × 8 memory with 12 address lines and 8 data lines.](img/address-data.svg)

**2ⁿ × m** memory has **n address lines** and **m data lines**.

- 4K × 8: 4K = 2¹² → **12** address lines, **8** data lines
- 14 address lines, 8 data lines → 2¹⁴ = **16 KB**
- 64K × 16 bits = 64K × 2 bytes = **128 KB**
- 1 KB = 10 lines, 64 KB = 16 lines, **1 MB = 20 lines**

**Last address = first address + size − 1.** 4 KB from 2000H: 2000H + 1000H − 1 = **2FFFH**.

![4 KB from 2000H to 2FFFH.](img/address-range.svg)

**Size = last − first + 1.** 4000H to 7FFFH = 4000H = **16 KB**.

> Q: How many address lines for 8K × 8?
>
> 8K = 2¹³ → **13**

> Q: A memory has 16 address and 8 data lines. How big is it?
>
> 2¹⁶ = **64 KB**

> Q: 2 KB start at 8000H. What is the last address?
>
> 8000H + 800H − 1 = **87FFH**

## Join memory chips

**Chips needed = (needed size) ÷ (chip size)**

*Example:* 32K × 8 from 8K × 4 → (32 ÷ 8) × (8 ÷ 4) = 4 × 2 = **8 chips**

![Four rows with two chips in each row.](img/eight-chips.svg)

- **Longer word:** put chips side by side with the same address. Two 1K × 4 → 1K × 8.
- **More words:** use a **decoder** to choose a chip. 16K × 8 from 2K × 8 needs 8 chips and a **3-to-8 decoder**.

![Two 1K × 4 chips with the same address. One keeps bits 7 to 4, the other bits 3 to 0.](img/join-word.svg)

![A decoder switches on one of eight chips.](img/join-words.svg)

> Q: How many 1K × 4 chips make 4K × 8?
>
> 4 × 2 = **8**

> Q: Which circuit chooses the chip?
>
> A **decoder**

## ROM as a circuit

![1111 goes into the ROM as an address, and 225 comes out.](img/rom-square.svg)

A ROM can make any truth table. Inputs are the address. Outputs are the stored word.

*Example:* square of a 4-bit number. 16 inputs, largest 225 needs 8 bits → **16 × 8 ROM**.

## Programmable logic devices

![PROM: OR array is free. PAL: AND array is free. PLA: both are free.](img/pld-arrays.svg)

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

![Four inputs choose one of 16 small boxes in a LUT.](img/lut-idea.svg)

> Q: Which one has a fixed OR array?
>
> **PAL**

> Q: How many bits does a 3-input LUT store?
>
> **8**

> Q: A PROM has 4 inputs and 3 outputs. How many bits?
>
> 16 × 3 = **48**

## Logic families

**Problem:** In the shop there are three chips that do the same work. One is very fast but gets hot. One needs very little power. Which one should the team buy?

![Bipolar: RTL, DTL, TTL, ECL, I²L. Unipolar: PMOS, NMOS, CMOS.](img/family-tree.svg)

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

![ECL is like a racing car, TTL like a family car, and CMOS like a bicycle.](img/family-race.svg)

- **Bipolar** uses electrons and holes. **Unipolar** uses only one of them, and has high input impedance.
- **RTL** is the oldest and simplest. **DTL** came next. Both are old now.
- **NMOS** is faster than **PMOS**. CMOS uses both together.
- Standard TTL supply is 5 V ± 5%.
- ECL is fast because its transistors **do not saturate**.
- In ECL, about −0.8 V is HIGH and −1.7 V is LOW.

> Q: Which family is the fastest?
>
> **ECL**

> Q: Which family is best for a battery watch?
>
> **CMOS**, because it needs the least power.

> Q: Is TTL bipolar or unipolar?
>
> **Bipolar**

## Words for logic families

![One gate feeds many gates.](img/fan-out.svg)

| Word | Meaning | Formula |
|---|---|---|
| **Fan-in** | Number of inputs of a gate | |
| **Fan-out** | How many same gates one output can drive | Smaller of IOH ÷ IIH and IOL ÷ IIL |
| **Noise margin** | How much noise is allowed | NMH = VOH − VIH, NML = VIL − VOL |
| **Propagation delay** | Time for the output to change | (tPHL + tPLH) ÷ 2 |
| **Speed–power product** | Lower is better | Delay × power |

![The sender gives more than 4.4 V for 1, and the receiver needs 3.5 V. The gap is 0.9 V.](img/noise-margin.svg)

- Fan-out: 0.4 ÷ 0.04 = 10 and 8 ÷ 0.4 = 20 → **10**
- NMH = 4.4 − 3.5 = **0.9 V**. NML = 1.5 − 0.33 = **1.17 V**
- Delay: (8 + 12) ÷ 2 = **10 ns**
- 10 ns × 10 mW = **100 pJ**

> Q: IOH ÷ IIH = 20 and IOL ÷ IIL = 8. What is the fan-out?
>
> The smaller one: **8**

> Q: tPHL = 6 ns and tPLH = 10 ns. What is the delay?
>
> (6 + 10) ÷ 2 = **8 ns**

> Q: VOH = 2.4 V and VIH = 2.0 V. What is NMH?
>
> **0.4 V**

## Output types

![Totem-pole, open-collector and tri-state.](img/output-types.svg)

| Output | Point |
|---|---|
| **Totem-pole** | Fast. Outputs must **not** be joined together |
| **Open-collector** | Needs a **pull-up resistor**. Outputs can be joined: **wired-AND** |
| **Tri-state** | 0, 1 and **high impedance (Z)** = disconnected. Used in buses |

Two open-collector NAND gates joined: Y = (AB)'(CD)' = **(AB + CD)'**.

![Two NAND outputs are joined on one wire with a pull-up resistor.](img/wired-and.svg)

![Three devices on one bus. Only the keyboard speaks, the others are at Z.](img/tri-state-bus.svg)

> Q: Which output type needs a pull-up resistor?
>
> **Open-collector**

> Q: What is the third state of a tri-state output?
>
> **High impedance (Z)**

## DAC (digital to analog)

**Problem:** The bell sound is kept as numbers. But a speaker needs a voltage that goes up and down.

![A staircase. Each number gives one step of voltage.](img/dac-steps.svg)

Use: play music from a phone.

**Output = input number × step size.** 01100100 = 100 and step 20 mV → **2.0 V**.

Step size = full-scale output ÷ (2ⁿ − 1).

| Type | Point |
|---|---|
| **Binary-weighted** | Each lower bit needs **double** the resistor. 8 bits, MSB 10 kΩ → LSB 2⁷ × 10 = **1.28 MΩ**. Hard to make for many bits |
| **R-2R ladder** | Only **two** resistor values. Easy and accurate |
| **Current steering** | High speed, such as video |

![10, 20, 40 kΩ and so on, up to 1280 kΩ for the last of 8 bits.](img/binary-weighted.svg)

![A ladder made only from the resistors R and 2R.](img/r-2r.svg)

> Q: Step size 10 mV, input 00010100. What is the output?
>
> 20 × 10 = **200 mV**

> Q: How many different resistor values has an R-2R ladder?
>
> **2**

## ADC (analog to digital)

**Problem:** The microphone gives a smooth voltage. The machine needs numbers.

![Sample, hold, quantise and code.](img/adc-steps.svg)

Use: record voice, read a temperature sensor. Steps: **sample → hold → quantise → code**.

- **Resolution** = number of bits. 8 bits = 2⁸ = **256 levels**. More bits = better.
- **Sampling rate** = samples in one second. It should be at least **two times** the highest signal frequency (Nyquist rule).

![With many points we can see the wave. With few points we cannot.](img/sampling-rate.svg)

| Type | Time for n bits | Point |
|---|---|---|
| **Flash** | One step | **Fastest**. Used in oscilloscopes. Needs **2ⁿ − 1 comparators** (4 bits: 15) |
| **Successive approximation (SAR)** | **n clocks** | Uses **binary search**. Good speed, very common |
| **Counter (ramp)** | Up to 2ⁿ − 1 clocks | Slow, and time changes with the input |
| **Dual-slope** | Slowest | **Very accurate**, less noise. Used in digital multimeters |
| **Sigma-delta** | Slow to medium | High resolution. Used for audio |

![The voltage goes to many comparators at the same time, and then to an encoder.](img/flash-adc.svg)

![Three bars: flash is very short, SAR is short, counter is long.](img/adc-speed.svg)

- SAR, 10 bits, 2 MHz → 10 × 0.5 µs = **5 µs**
- Counter, 8 bits, 1 MHz → 255 × 1 µs = **255 µs**

**SAR steps for 10.3 V (4 bits, step 1 V):** try 8 keep, 12 remove, 10 keep, 11 remove → **1010**.

![8 is kept, 12 is removed, 10 is kept, 11 is removed.](img/sar-steps.svg)

**Quantisation error** with rounding = **± half a step**. Step 20 mV → ±10 mV.

![The real value jumps to the nearest step.](img/quantisation.svg)

> Q: How many comparators has a 3-bit flash ADC?
>
> 2³ − 1 = **7**

> Q: How many clocks does a 12-bit SAR ADC need?
>
> **12**

> Q: The highest signal frequency is 5 kHz. What is the smallest sampling rate?
>
> **10 kHz** (10,000 samples in one second)

> Q: Which ADC is used in a digital multimeter?
>
> **Dual-slope**

## Multivibrators

![Astable changes all the time. Monostable gives one pulse. Bistable stays in its state.](img/three-vibrators.svg)

| Type | Stable states | Use |
|---|---|---|
| **Astable** | **0** | Makes a clock (square wave) by itself |
| **Monostable** | **1** | One pulse for each trigger (one-shot timer) |
| **Bistable** | **2** | Flip-flop, stores a bit |

> Q: A flip-flop is which multivibrator?
>
> **Bistable**

> Q: Which one makes a clock?
>
> **Astable**

## 555 timer

**Astable mode:**

- f = **1.44 ÷ ((R1 + 2R2)C)**
- HIGH time = 0.693(R1 + R2)C, LOW time = 0.693·R2·C
- Duty cycle = (R1 + R2) ÷ (R1 + 2R2). It is always **more than 50%** in the basic circuit.

*Example:* R1 = 2 kΩ, R2 = 4 kΩ, C = 0.01 µF → **14.4 kHz**, duty cycle 6 ÷ 10 = **60%**.

![HIGH for a longer time and LOW for a shorter time.](img/timer-wave.svg)

**Monostable mode:** pulse time = **1.1RC**.

![One short trigger gives one long pulse.](img/one-shot.svg)

> Q: R1 = R2 in astable mode. What is the duty cycle?
>
> 2 ÷ 3 = about **67%**

> Q: R = 10 kΩ and C = 100 µF in monostable mode. How long is the pulse?
>
> 1.1 × 10000 × 0.0001 = **1.1 s**

## Quick revision

- Address lines: 2ⁿ words. 1 MB = 20 lines.
- PROM: OR. PAL: AND. PLA: both programmable.
- ECL fastest, CMOS lowest power.
- Open-collector = wired-AND. Tri-state = Z.
- Flash ADC: 2ⁿ − 1 comparators. SAR: n clocks.
- Astable 0, monostable 1, bistable 2 stable states.
