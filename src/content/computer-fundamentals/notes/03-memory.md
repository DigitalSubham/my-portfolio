# Memory & Storage

**Our story.** Sita types the names of 200 children. Suddenly the light goes off. When the computer starts again, all the names are gone! Mr. Das says, "This machine has a bad memory." Imran says, "No. It has **two kinds** of memory, and Sita did not press Save."

Memory is the place where a computer keeps data and programs.

## Memory hierarchy

![Registers, cache, RAM, SSD or disk, and tape. The top is fast and costly, the bottom is slow and cheap.](img/memory-pyramid.svg)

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

> Q: Which one is faster: cache or RAM?
>
> **Cache**

> Q: Which memory has the lowest cost per bit?
>
> **Magnetic tape**

## Primary and secondary memory

| Point | Primary memory | Secondary memory |
|---|---|---|
| Examples | RAM, ROM, cache | Hard disk, SSD, CD, pen drive |
| CPU can use it directly? | **Yes** | No, data first comes to RAM |
| Speed | Fast | Slow |
| Keeps data without power? | RAM and cache: no. ROM: yes | Yes |

- **Volatile:** data is lost when power goes. Examples: **registers, cache, SRAM, DRAM**.
- **Non-volatile:** data stays. Examples: **ROM, flash, hard disk, CD, tape**.

![Registers, cache and RAM forget. ROM, flash, disk and CD keep the data.](img/volatile-split.svg)

> Q: Why were Sita's names lost?
>
> They were only in **RAM**, and RAM is volatile.

> Q: Can the CPU use a hard disk directly?
>
> **No.** The data first comes to RAM.

## RAM

![SRAM holds a bit in a flip-flop. DRAM is like a bucket that leaks.](img/sram-dram.svg)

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

![A clock wave with dots on every rising and falling edge.](img/ddr-edges.svg)

> Q: Which RAM needs refreshing?
>
> **DRAM**

> Q: Is SRAM volatile?
>
> **Yes.**

> Q: What does DDR mean?
>
> **Double Data Rate**

## Cache memory

**Problem:** The cupboard is at the other end of the room. Would you walk there for the same book 20 times?

![The CPU first looks in the cache on the desk, and then in the RAM cupboard.](img/cache-desk.svg)

Cache is a small, very fast memory between the CPU and RAM. It keeps the data used often, so the CPU **waits less**.

| Level | Size | Speed |
|---|---|---|
| L1 | Smallest | Fastest |
| L2 | Medium | Medium |
| L3 | Largest | Slowest of the three. Usually **shared by all cores** |

Order of speed: registers > L1 > L2 > L3 > RAM.

![L1 is a small bar, L2 a longer bar, and L3 the longest.](img/cache-levels.svg)

- **Cache hit:** the data is found in the cache.
- **Cache miss:** it is not found, so the CPU goes to RAM.
- **Hit ratio** = hits ÷ total requests.

**Average access time** = (hit ratio × hit time) + (miss ratio × miss time)

*Example:* hit ratio 0.9, hit 10 ns, miss 100 ns in total.

0.9 × 10 + 0.1 × 100 = 9 + 10 = **19 ns**

![90 requests take 10 ns, 10 requests take 100 ns. The average is 19 ns.](img/average-time.svg)

**Why does cache work?** Because of **locality of reference**:

- **Temporal:** data used now will probably be used again soon.
- **Spatial:** data near it will probably be used soon.

![Temporal: the same page again. Spatial: the next page.](img/locality.svg)

> Q: 80 hits in 100 requests. What is the hit ratio?
>
> **0.8**

> Q: Hit ratio 0.8, hit 10 ns, miss 60 ns in total. What is the average time?
>
> 0.8 × 10 + 0.2 × 60 = 8 + 12 = **20 ns**

> Q: A loop uses the same variable again and again. Which locality is it?
>
> **Temporal**

## Virtual memory

![RAM is full. Parts that are not used now go to the disk and come back later.](img/virtual-memory.svg)

When RAM is not enough, the computer uses a part of the **hard disk or SSD** like extra RAM. So it can run programs bigger than RAM. It is slower than real RAM.

> Q: Where is virtual memory kept?
>
> On the **hard disk or SSD**

## ROM

![Mask ROM, PROM, EPROM, EEPROM and flash, from hard to easy to change.](img/rom-family.svg)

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

![A small battery keeps date, time and boot order in CMOS memory.](img/cmos-battery.svg)

> Q: Which ROM is erased with UV light?
>
> **EPROM**

> Q: Which memory is inside a pen drive?
>
> **Flash**

> Q: How many times can the user write a PROM?
>
> **Once**

## Secondary storage

![Magnetic, optical and solid state.](img/three-storages.svg)

| Kind | Works with | Examples |
|---|---|---|
| Magnetic | Magnetism | Hard disk, floppy disk, magnetic tape |
| Optical | **Laser light** | CD, DVD, Blu-ray |
| Solid state | Flash chips, no moving parts | SSD, pen drive, memory card |

**How data is reached:**

- **Sequential access:** from the beginning, in order. Only **magnetic tape** works this way.
- **Direct access:** go straight to the place. Examples: hard disk, CD, SSD.

![On a tape you must pass A to E to reach F. On a disk you go straight to F.](img/tape-or-disk.svg)

**SSD and hard disk:** an SSD is faster, silent and safer from shocks. A hard disk is cheaper for the same size.

> Q: Which storage is only sequential?
>
> **Magnetic tape**

> Q: Which one has no moving parts: SSD or hard disk?
>
> **SSD**

## Optical discs

![Bars for CD 700 MB, DVD 4.7 GB and Blu-ray 25 GB.](img/disc-sizes.svg)

![Three waves. The Blu-ray wave is the shortest.](img/laser-waves.svg)

| Disc | Capacity (one layer) | Laser |
|---|---|---|
| CD | About **700 MB** | Infrared, 780 nm |
| DVD | **4.7 GB** | Red, 650 nm |
| Blu-ray | **25 GB** (two layers: 50 GB) | **Blue-violet, 405 nm** |

A shorter wavelength can read smaller marks, so more data fits.

- **CD-ROM:** read only. **CD-R:** write once. **CD-RW:** write again and again.

*Example:* how many 700 MB CDs are needed for a 4.7 GB DVD? 4.7 GB ÷ 700 MB is more than 6, so we need **7**.

![Seven discs. Six are not enough for 4.7 GB.](img/seven-cds.svg)

A 3.5-inch floppy disk held **1.44 MB**.

> Q: Which disc can be written again and again: CD-R or CD-RW?
>
> **CD-RW**

> Q: Which disc uses a blue-violet laser?
>
> **Blu-ray**

## Hard disk

![A round platter with tracks, a sector and the head.](img/disk-parts.svg)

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

![4 surfaces × 1024 tracks × 64 sectors × 512 bytes.](img/disk-capacity.svg)

Disk speed is given in **RPM** (Revolutions Per Minute).

> Q: 2 surfaces, 1024 tracks, 32 sectors, 512 bytes. What is the capacity?
>
> 2¹ × 2¹⁰ × 2⁵ × 2⁹ = 2²⁵ = **32 MB**

> Q: What is the unit of disk speed?
>
> **RPM**

## Memory units

![8 bits make one byte. 4 bits make one nibble.](img/small-units.svg)

![Steps from KB to YB. Each step is 1024 times bigger.](img/unit-ladder.svg)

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

> Q: How many bytes are in 1 TB?
>
> **2⁴⁰**

> Q: Which is bigger: EB or PB?
>
> **EB**

> Q: How many nibbles are in 3 bytes?
>
> **6**

## Conversion sums

![Multiply by 1024 from GB to MB to KB. Divide to go back.](img/convert-rule.svg)

**Rule:** to go to a smaller unit, multiply. To go to a bigger unit, divide.

- **2 KB in bits:** 2 × 1024 × 8 = **16,384 bits**
- **1.5 MB in bytes:** 1.5 × 1024 × 1024 = **1,572,864 bytes**
- **Photos of 4 MB in 16 GB:** 16 × 1024 ÷ 4 = **4096 photos**

> Q: 4 KB in bytes?
>
> 4 × 1024 = **4096**

> Q: How many songs of 8 MB fit in 4 GB?
>
> 4096 ÷ 8 = **512**

## Why does a 500 GB disk show less?

**Problem:** Amit buys a 500 GB disk, but Windows shows only 465. He wants to go back to the shop!

![The maker counts with 1000, Windows counts with 1024.](img/gb-gib.svg)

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
