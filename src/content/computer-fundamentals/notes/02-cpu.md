# CPU, Buses & Instruction Cycle

**Our story.** Imran opens the cover of one new computer. "Somewhere here is the brain," he says. Under a small fan there is a flat chip, no bigger than a biscuit. Amit asks, "How can this little thing do all the work?"

The CPU (Central Processing Unit) does the work in a computer. It is called the **brain of the computer**.

## Parts of the CPU

![The CPU with its three parts: ALU, CU and registers.](img/cpu-parts.svg)

![ALU: comparing and sums. CU: decoding and control signals.](img/alu-or-cu.svg)

| Part | Work |
|---|---|
| **ALU** (Arithmetic Logic Unit) | Calculations (+, −, ×, ÷) and logic (AND, OR, NOT, comparing) |
| **CU** (Control Unit) | Fetches and decodes instructions, and sends control signals |
| **Registers** | Very small and very fast storage inside the CPU |

- "Is A greater than B?" is a comparison, so the **ALU** does it.
- **Decoding** an instruction is the work of the **CU**, not the ALU.
- The CU does not process data itself. It only directs the other parts, like a traffic police officer.
- The CPU does **not** store files permanently. That is the work of a hard disk or SSD.

> Q: Who does 15 > 12: the ALU or the CU?
>
> The **ALU**

> Q: Who decodes an instruction?
>
> The **CU**

## Registers

**Problem:** A cook does not run to the store room for every spoon of salt. Some things are kept in the pocket.

![Registers are like a pocket, cache like a desk, RAM like a cupboard, and disk like a store room.](img/register-desk.svg)

![PC has the address of the next instruction. IR has the present instruction.](img/four-registers.svg)

Registers are the **fastest storage** in the computer.

| Register | Holds |
|---|---|
| **PC** (Program Counter) | Address of the **next** instruction |
| **IR** (Instruction Register) | The instruction being done **now** |
| **MAR** (Memory Address Register) | **Address** of the memory place to read or write |
| **MDR / MBR** (Memory Data / Buffer Register) | **Data** coming from or going to memory |
| **ACC** (Accumulator) | Middle results of the ALU |
| **SP** (Stack Pointer) | Address of the **top of the stack** |
| **Flag / Status register** | Small facts about the last result |
| **General-purpose registers** | Any data or address, such as AX and BX |

> **Exam trap:** PC = **address of next** instruction. IR = **current** instruction itself. MAR = **address**. MDR = **data**.

**Common flags:**

- **Zero flag:** the result is 0.
- **Carry flag:** a carry came out.
- **Sign flag:** the result is negative.
- **Overflow flag:** the signed result is too big to fit.

![Four flags: zero, carry, sign and overflow.](img/cpu-flags.svg)

> Q: Which register has the address of the next instruction?
>
> **PC**

> Q: Which one holds data that comes from memory?
>
> **MDR (MBR)**

> Q: The result of 8 − 8 sets which flag?
>
> The **zero flag**

> Q: What does the stack pointer hold?
>
> The address of the **top of the stack**

## Two kinds of control unit

![Hardwired is fast. Microprogrammed is easy to change.](img/control-units.svg)

| Point | Hardwired | Microprogrammed |
|---|---|---|
| Made with | Fixed logic circuits | **Microinstructions** kept in **control memory** |
| Speed | **Faster** | Slower |
| Change | Hard | **Easy** |
| Mostly used in | RISC | CISC |

> Q: Which control unit uses control memory?
>
> **Microprogrammed**

## Buses

![Three buses between CPU and memory: address one way, data both ways, and control.](img/bus-letter.svg)

A bus is a group of wires that carries signals between the parts.

| Bus | Carries | Direction |
|---|---|---|
| **Data bus** | Data and instructions | **Both ways** |
| **Address bus** | Memory or I/O address | **One way**, from the CPU |
| **Control bus** | Signals such as read, write, clock and interrupt | Signals go in both directions |

**System bus** = data bus + address bus + control bus.

Think of a letter: the address bus says **where**, the data bus carries **what**, and the control bus says **what to do**.

> Q: Which bus goes only one way?
>
> The **address bus**

> Q: Which bus carries the word "read" or "write"?
>
> The **control bus**

## Memory size from address lines

**Problem:** If house numbers can have only two digits, a street can have only 100 houses. In the same way, address lines set the limit of memory.

![1 line gives 2 rooms, 2 give 4, 3 give 8, and 10 give 1024.](img/address-doubling.svg)

With **n** address lines, the CPU can reach **2ⁿ** memory places. In byte-addressable memory, each place holds 1 byte. So the **width of the address bus decides the maximum memory**.

| Address lines | Memory | Example |
|---|---|---|
| 10 | 1 KB | |
| 16 | **64 KB** | Intel 8085 |
| 20 | **1 MB** | Intel 8086 |
| 24 | **16 MB** | Intel 80286 |
| 32 | **4 GB** | Intel 80386 |

**Quick way:** 2¹⁰ = 1K, 2²⁰ = 1M, 2³⁰ = 1G, 2⁴⁰ = 1T. So 2³² = 2² × 2³⁰ = 4G.

**Last address FFFF:** FFFF in hexadecimal is 65,535. Counting starts from 0, so there are 65,536 places = **64K**.

**Memory chip "2K × 8":**

- 2K = 2 × 1024 = 2048 = 2¹¹ places → **11 address lines**
- 8 bits in each place → **8 data lines**

![A 2K × 8 chip with 11 address lines and 8 data lines.](img/chip-2k8.svg)

> Q: How much memory with 20 address lines?
>
> **1 MB**

> Q: A chip is 4K × 8. How many address lines?
>
> 4K = 2¹² → **12**

> Q: How many address lines are needed for 64 KB?
>
> **16**

## Instruction cycle

![Fetch, decode, execute, and then again fetch.](img/instruction-cycle.svg)

Every instruction goes through these steps:

**Fetch → Decode → Execute**

Some books add "store the result" at the end.

**What happens in fetch:**

1. PC → MAR (the address is sent)
2. Memory → MDR (the instruction comes)
3. MDR → IR (it is ready to decode)
4. PC is increased, so that it points to the next instruction

![PC to MAR, memory to MDR, MDR to IR, and PC plus 1.](img/fetch-steps.svg)

> Q: What is the first step of fetch?
>
> **PC → MAR**

> Q: Where is the instruction kept before decoding?
>
> In the **IR**

## Von Neumann and Harvard architecture

![Von Neumann has one memory and one bus. Harvard has two memories and two buses.](img/von-harvard.svg)

| Point | Von Neumann | Harvard |
|---|---|---|
| Memory | **One** memory for instructions and data | **Separate** memories |
| Buses | Same bus | Separate buses |
| Speed | Can be slower, because both wait for one bus | Both can be read together |
| Used in | Normal computers | Many microcontrollers and DSP chips |

Waiting for the single bus is called the **von Neumann bottleneck**. Von Neumann architecture uses the **stored-program concept**.

> Q: Which one has separate memories for instructions and data?
>
> **Harvard**

## RISC and CISC

![RISC: blocks of the same length. CISC: blocks of different length.](img/risc-cisc.svg)

| Point | RISC | CISC |
|---|---|---|
| Full form | Reduced Instruction Set Computer | Complex Instruction Set Computer |
| Instructions | Few and **simple** | Many and **complex** |
| Length | **Fixed** | **Variable** |
| Registers | Many | Fewer |
| Memory access | Only by load and store | By many instructions |
| Control unit | Mostly hardwired | Mostly microprogrammed |
| Example | ARM, MIPS | Intel x86 |

> Q: Is Intel x86 RISC or CISC?
>
> **CISC**

> Q: Which one has a fixed instruction length?
>
> **RISC**

## CPU speed

- **Word size:** number of bits the CPU handles together. A 64-bit word = 64 ÷ 8 = **8 bytes**.
- **Clock speed:** measured in **hertz (Hz)**, such as GHz. 1 GHz = 10⁹ cycles in a second.
- **CPI:** clock cycles needed for one instruction.
- **MIPS:** Million Instructions Per Second.

**Time of one cycle = 1 ÷ clock speed**

*Example:* 2.5 GHz → 1 ÷ (2.5 × 10⁹) = **0.4 ns**.

![A clock wave. One cycle is one full up and down.](img/clock-cycle.svg)

*Quick way:* 1 ÷ 2.5 = 0.4, and GHz gives nanoseconds.

**MIPS = clock speed in MHz ÷ CPI**

*Example:* 2 GHz = 2000 MHz and CPI = 4. MIPS = 2000 ÷ 4 = **500**.

![2000 MHz divided by CPI 4 is 500 MIPS.](img/mips-sum.svg)

> Q: The clock is 4 GHz. How long is one cycle?
>
> 1 ÷ 4 = **0.25 ns**

> Q: 3 GHz and CPI = 2. Find MIPS.
>
> 3000 ÷ 2 = **1500**

> Q: How many bytes are in a 32-bit word?
>
> **4**

## Multi-core processor

![Four cores do four different jobs at the same time.](img/multi-core.svg)

- It has two or more **cores** on one chip.
- Each core can run its own task, so the work is truly **parallel**.
- Each core usually has its own L1 cache.
- Dual-core = 2, quad-core = 4, octa-core = 8.

Two cores do not always make a program two times faster. The program must be able to divide its work.

> Q: How many cores has an octa-core processor?
>
> **8**

## Microprocessor and microcontroller

![A microprocessor is only the CPU. A microcontroller also has RAM, ROM, I/O and a timer.](img/micro-p-c.svg)

| Microprocessor | Microcontroller |
|---|---|
| **CPU on a single chip** | **Computer on a single chip** |
| Memory and I/O are outside | CPU, RAM, ROM, I/O ports and timers are inside |
| Used in PCs | Used in washing machines, remotes and toys |
| Example: Intel 8085, Core i5 | Example: Intel 8051 |

> Q: Which one is inside a TV remote?
>
> A **microcontroller**

> Q: Is Intel 8051 a microprocessor or a microcontroller?
>
> A **microcontroller**

## Generations of microprocessors

![4-bit, 8-bit, 16-bit, 32-bit and 64-bit chips.](img/chip-generations.svg)

These are different from the generations of **computers**.

| Generation | Word size | Example | Maximum memory (exam value) |
|---|---|---|---|
| First (1971) | 4-bit, early 8-bit | 4004, 8008 | 8008: 16 KB |
| Second (about 1974) | 8-bit | **8085**, Motorola 6800 | 64 KB |
| Third (about 1978) | 16-bit | 8086, 80286, Motorola 68000 | **16 MB** |
| Fourth (1980s) | 32-bit | 80386 | 4 GB |
| Fifth (1990s onwards) | 32-bit, then 64-bit | Pentium and later | 4 GB, then 64 GB and more |

> **Past paper (TRE 2, Class 11–12):** the Intel 8085 is a **second**-generation microprocessor. Maximum memory of the third generation is **16 MB** (2²⁴ bytes).

> Q: The 8085 belongs to which generation of microprocessors?
>
> The **second**

## Motherboard

![CPU, RAM, GPU, storage, ports and CMOS battery on one board.](img/motherboard.svg)

The motherboard is the main circuit board. It joins the CPU, RAM, storage and ports.

- **SMPS** changes AC supply into the DC power needed by the parts.
- **GPU** is a processor made for graphics.
- **CMOS battery** keeps the clock and the basic settings alive when the computer is off.

> Q: What does the SMPS do?
>
> It changes **AC into DC**.

## Quick revision

- CPU = ALU + CU + registers.
- PC = next address. IR = current instruction.
- Data bus: two-way. Address bus: one-way.
- 16 lines = 64 KB, 20 lines = 1 MB, 32 lines = 4 GB.
- Fetch: PC → MAR, memory → MDR, MDR → IR.
- Hardwired = fast. Microprogrammed = easy to change.
- Harvard = separate memories.
- RISC = few simple instructions of fixed length.
