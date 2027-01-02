# Memory & Storage

Memory is the place where a computer keeps data and programs.

## Memory hierarchy

From **fastest to slowest**:

**Registers → Cache → RAM → SSD / Hard disk → Magnetic tape**

| Going down the list | What happens |
|---|---|
| Speed | Decreases |
| Cost per bit | **Decreases** |
| Size | Increases |
| Access time | Increases |

- **Registers** have the highest cost per bit.
- **Magnetic tape** has the **lowest cost per bit**.

## Primary and secondary memory

| Point | Primary memory | Secondary memory |
|---|---|---|
| Examples | RAM, ROM, cache | Hard disk, SSD, CD, pen drive |
| CPU can use it directly? | **Yes** | No, data first comes to RAM |
| Speed | Fast | Slow |
| Keeps data without power? | RAM and cache: no. ROM: yes | Yes |

- **Volatile:** data is lost when power goes. Examples: **registers, cache, SRAM, DRAM**.
- **Non-volatile:** data stays. Examples: **ROM, flash, hard disk, CD, tape**.

## RAM

RAM = **Random Access Memory**. It is the main memory. "Random access" means any place can be reached in about the same time. It is **volatile**.

| Point | SRAM (Static) | DRAM (Dynamic) |
|---|---|---|
| One bit is kept in | **Flip-flop** made of transistors | **Capacitor** and a transistor |
| Refresh needed | **No** | **Yes**, again and again |
| Speed | Faster | Slower |
| Cost | Higher | Lower |
| Used as | **Cache** | **Main memory** |

> **Exam trap:** SRAM does not need refreshing, but it is still **volatile**.

**Types of DRAM:**

- **SDRAM:** works in step with the system clock.
- **DDR SDRAM:** Double Data Rate. It sends data on **both the rising and falling edges** of the clock.
- DDR → DDR2 → DDR3 → DDR4 → DDR5: each new one is faster.

## Cache memory

Cache is a small, very fast memory between the CPU and RAM. It keeps the data used often, so the CPU **waits less**.

| Level | Size | Speed |
|---|---|---|
| L1 | Smallest | Fastest |
| L2 | Medium | Medium |
| L3 | Largest | Slowest of the three. Usually **shared by all cores** |

Order of speed: registers > L1 > L2 > L3 > RAM.

- **Cache hit:** the data is found in the cache.
- **Cache miss:** it is not found, so the CPU goes to RAM.
- **Hit ratio** = hits ÷ total requests.

**Average access time** = (hit ratio × hit time) + (miss ratio × miss time)

*Example:* hit ratio 0.9, hit 10 ns, miss 100 ns in total.

0.9 × 10 + 0.1 × 100 = 9 + 10 = **19 ns**

**Why does cache work?** Because of **locality of reference**:

- **Temporal:** data used now will probably be used again soon.
- **Spatial:** data near it will probably be used soon.

## Virtual memory

When RAM is not enough, the computer uses a part of the **hard disk or SSD** like extra RAM. So it can run programs bigger than RAM. It is slower than real RAM.

## ROM

ROM = **Read-Only Memory**. It is **non-volatile**. It keeps software that is not changed in normal use, such as the start-up program.

| Type | How it is written | How it is erased |
|---|---|---|
| **Mask ROM** | At the factory | **Never** |
| **PROM** | By the user, **only once** | Never |
| **EPROM** | By the user | **Ultraviolet (UV) light** |
| **EEPROM** | By the user | **Electrically**, byte by byte |
| **Flash** | By the user | Electrically, **in blocks** |

- EEPROM can be rewritten without taking it out of the circuit.
- **Flash memory** is a type of EEPROM. It is used in pen drives, memory cards and SSDs.
- In modern PCs, **BIOS/UEFI** is kept in **flash memory**.
- SDRAM is **not** a ROM. It is RAM.

**CMOS memory** keeps settings such as date, time and boot order. A small **coin battery** keeps it alive when the PC is off.

## Secondary storage

| Kind | Works with | Examples |
|---|---|---|
| Magnetic | Magnetism | Hard disk, floppy disk, magnetic tape |
| Optical | **Laser light** | CD, DVD, Blu-ray |
| Solid state | Flash chips, no moving parts | SSD, pen drive, memory card |

**How data is reached:**

- **Sequential access:** from the beginning, in order. Only **magnetic tape** works this way.
- **Direct access:** go straight to the place. Examples: hard disk, CD, SSD.

**SSD and hard disk:** an SSD is faster, silent and safer from shocks. A hard disk is cheaper for the same size.

## Optical discs

| Disc | Capacity (one layer) | Laser |
|---|---|---|
| CD | About **700 MB** | Infrared, 780 nm |
| DVD | **4.7 GB** | Red, 650 nm |
| Blu-ray | **25 GB** (two layers: 50 GB) | **Blue-violet, 405 nm** |

A shorter wavelength can read smaller marks, so more data fits.

- **CD-ROM:** read only. **CD-R:** write once. **CD-RW:** write again and again.

*Example:* how many 700 MB CDs are needed for a 4.7 GB DVD? 4.7 GB ÷ 700 MB is more than 6, so we need **7**.

A 3.5-inch floppy disk held **1.44 MB**.

## Hard disk

| Word | Meaning |
|---|---|
| Platter | Round disc inside |
| Track | Circle on the surface |
| Sector | Small part of a track |
| Cylinder | Same track on all surfaces |
| Read/write head | Reads and writes data |

**Capacity = surfaces × tracks × sectors × bytes in a sector**

*Example:* 4 surfaces, 1024 tracks, 64 sectors, 512 bytes.

2² × 2¹⁰ × 2⁶ × 2⁹ = 2²⁷ bytes = 2⁷ × 2²⁰ = **128 MB**

Disk speed is given in **RPM** (Revolutions Per Minute).

## Memory units

| Unit | Equal to |
|---|---|
| 1 bit | One binary digit, 0 or 1 |
| 1 nibble | **4 bits** |
| 1 byte | **8 bits** |
| 1 KB (kilobyte) | 1024 bytes = 2¹⁰ bytes |
| 1 MB (megabyte) | 1024 KB = 2²⁰ bytes |
| 1 GB (gigabyte) | 1024 MB = 2³⁰ bytes |
| 1 TB (terabyte) | 1024 GB = **2⁴⁰ bytes** |
| 1 PB (petabyte) | 1024 TB = 2⁵⁰ bytes |
| 1 EB (exabyte) | 1024 PB = 2⁶⁰ bytes |
| 1 ZB (zettabyte) | 1024 EB = 2⁷⁰ bytes |
| 1 YB (yottabyte) | 1024 ZB = 2⁸⁰ bytes |

**Order:** Kilo → Mega → Giga → Tera → Peta → Exa → Zetta → Yotta.

> Some books add **brontobyte** and **geopbyte** after yottabyte. These are only informal names. They are not official units. After yotta, the official names for powers of ten are **ronna** and **quetta**.

## Conversion sums

**Rule:** to go to a smaller unit, multiply. To go to a bigger unit, divide.

- **2 KB in bits:** 2 × 1024 × 8 = **16,384 bits**
- **1.5 MB in bytes:** 1.5 × 1024 × 1024 = **1,572,864 bytes**
- **Photos of 4 MB in 16 GB:** 16 × 1024 ÷ 4 = **4096 photos**

## Why does a 500 GB disk show less?

The maker counts 1 GB = 10⁹ bytes. Windows counts in 2³⁰ bytes, which is correctly called **GiB** (gibibyte).

500 × 10⁹ ÷ 2³⁰ = about **465.7 GiB**

Nothing is missing. Only the way of counting is different.

## Quick revision

- Registers > cache > RAM > disk > tape in speed.
- Cost per bit is lowest in magnetic tape.
- SRAM = flip-flop, cache. DRAM = capacitor, needs refresh.
- EPROM = UV light. EEPROM = electricity. PROM = once.
- CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB.
- Only tape is purely sequential.
- Nibble = 4 bits. Tera = 2⁴⁰.
