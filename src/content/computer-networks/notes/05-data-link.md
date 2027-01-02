# Data link layer & error control

The **data link layer** moves a **frame** from one device to the **next device**. Services: **framing, physical addressing, flow control, error control, access control**. Finding the route is **not** its job.

Two sublayers: **DLC / LLC** (framing, flow and error control) and **MAC** (sharing a common line).

## Framing

**Framing** means marking where a frame starts and ends.

- **Fixed size:** every frame has the same length, so no marker is needed. Example: **ATM cell, 53 bytes**.
- **Variable size:** a **flag** marks the start and end.

### Byte stuffing (character-oriented)

If the data itself has FLAG or ESC, put an extra **ESC** before it.

Data: `A FLAG B ESC C` → sent as `A ESC FLAG B ESC ESC C`

### Bit stuffing (bit-oriented, used in HDLC)

Flag = **01111110**. After **five 1s in a row**, the sender **always** adds a 0, whatever the next bit is. The receiver removes it.

Data: `01111110111110` → sent as `0111110101111100`

## Errors

- **Single-bit error:** only one bit changes.
- **Burst error:** two or more bits change. **Length** = from the **first** wrong bit to the **last** wrong bit, counting the correct bits between them.

**Example:** wrong bits at positions 5, 7 and 12 → length = 12 − 5 + 1 = **8**.

Both detection and correction need **extra (redundant) bits**. Correction needs more.

| Way to correct | How |
|---|---|
| **ARQ** (backward) | Receiver asks to **send again** |
| **FEC** (forward) | Receiver **corrects by itself**. Good when sending again is slow, such as space or live video |

## Hamming distance

**Hamming distance** = number of places where two words differ. `10110` and `11011` → differ in 3 places → distance 3.

| To do this for up to d errors | Minimum distance needed |
|---|---|
| **Detect** d errors | **d + 1** |
| **Correct** d errors | **2d + 1** |

**Nearest codeword rule:** if codewords are 00000, 01101, 10110, 11011 and we receive 01111, the nearest is 01101 (distance 1). So the data was 01.

## Error detection methods

### 1. Parity check

- **Even parity:** total number of 1s becomes even. **Odd parity:** becomes odd.
- Detects any **odd number** of errors. It **misses an even number** of errors.

**Two-dimensional parity:** parity for every row and column. It can correct 1 bit. It misses **4 errors at the corners of a rectangle**.

### 2. Checksum

Add all the words in **one's complement** (add the carry back). The checksum is the **complement** of the sum. The receiver adds everything. All 1s (complement = 0) means no error.

**Example (4-bit):** data 1001 and 0101. Sum = 1110. Checksum = **0001**. Check: 1110 + 0001 = 1111 → correct.

Used in the **IPv4 header (header only), TCP and UDP** (16 bits). Every router makes the IPv4 checksum again, because TTL changes. **IPv6 has no header checksum.**

### 3. CRC (Cyclic Redundancy Check)

Based on **modulo-2 (XOR) division**. Very good at finding **burst errors**.

1. Generator has n bits → add **n − 1 zeros** to the data.
2. Divide using XOR.
3. The remainder (n − 1 bits) is the CRC. Put it in place of the zeros.
4. The receiver divides again. **Remainder 0 = no error.**

**Example:** data 1101011, generator x^4 + x + 1 = 10011. Add 4 zeros → 11010110000. Remainder = 0011. Sent = **11010110011**.

- A generator of degree r finds **all burst errors of length r or less**.
- Ethernet uses **CRC-32** in the trailer. It is called **FCS**.

## Hamming code (error correction)

It corrects **one** wrong bit. Parity bits sit at positions **1, 2, 4, 8…**

Number of parity bits r: **2^r ≥ m + r + 1** (m = data bits). For 4 data bits, r = 3. For 7 data bits, r = 4.

| Parity bit | Checks positions |
|---|---|
| P1 | 1, 3, 5, 7, 9, 11 |
| P2 | 2, 3, 6, 7, 10, 11 |
| P4 | 4, 5, 6, 7 |
| P8 | 8, 9, 10, 11 |

Checks that fail are added to give the wrong position. If P1 and P4 fail → position 1 + 4 = **5** is wrong. Flip it.

**Reed–Solomon code** corrects **burst** errors: CD, DVD, QR code.

> **Exam trap:** Why do TCP and UDP also have a checksum when every link has a CRC? Because errors can happen **inside a router**, where no link check is done.

## Flow control

**Flow control** limits how much the sender can send before getting an acknowledgment, so that a **slow receiver is not flooded**. Frames lost because the buffer is full → need **flow control**, not error control.

| | Stop-and-Wait | Go-Back-N | Selective Repeat |
|---|---|---|---|
| Frames before ACK | 1 | Many | Many |
| Send window (m-bit number) | 1 | **2^m − 1** | **2^(m − 1)** |
| Receive window | 1 | **1** | **2^(m − 1)** |
| If a frame is lost, resend | That frame | **That frame and all after it** | **Only that frame** |
| Frames out of order | Not kept | Thrown away | **Kept** |

**Example:** m = 5 → Go-Back-N window = **31**, Selective Repeat = **16**.

**Example:** frames 0 to 6 sent, frame 2 lost. Go-Back-N resends 2, 3, 4, 5, 6 = **5 frames**. Selective Repeat = **1 frame**.

**Sequence numbers** repeat after 2^m. With 3 bits, they go 0 to 7. The 20th frame (starting from 0) has number 19 mod 8 = **3**.

### Stop-and-Wait ARQ

- Sender keeps a copy and starts a **timer**. No ACK in time → send again.
- Frames are numbered 0 and 1. The ACK number tells the **next frame expected**. After frame 0, the receiver sends ACK 1.
- **NAK** (negative acknowledgment) = "this frame was bad or missing, send it again". Selective Repeat uses it.
- If the **ACK is lost**, the sender sends frame 0 again. The receiver sees it is a **duplicate**, throws it away and sends ACK 1 again.

### Efficiency

**a = propagation time ÷ transmission time**

- Stop-and-Wait: **U = 1 ÷ (1 + 2a)**
- Sliding window of N frames: **U = N ÷ (1 + 2a)**, at most 1

**Example:** 2 Mbps, 4,000-bit frame, 9 ms one-way delay. Transmission = 2 ms, a = 4.5. U = 1 ÷ 10 = **10%**.

Efficiency is better with **longer frames** and **shorter links**. A **faster link makes it worse**, because the sender waits idle longer compared with its sending time.

**Piggybacking:** sending the ACK **inside a data frame** going the other way. It saves bandwidth.

## Protocols

### HDLC

Bit-oriented, flag 01111110, uses bit stuffing.

| Frame | Use |
|---|---|
| **I-frame** | User data (and piggybacked ACK) |
| **S-frame** | Only flow and error control, no data |
| **U-frame** | Link management |

Modes: **NRM** (a primary commands, secondaries answer) and **ABM** (both sides equal, point-to-point).

### PPP (Point-to-Point Protocol)

**Byte-oriented.** Used between two devices, such as home to ISP.

- **LCP** sets up, tests and closes the link. **NCP** sets up the network layer (**IPCP** for IP).
- **PAP:** sends user name and password as **plain text**. Weak.
- **CHAP:** sends a **challenge**. The user replies with a hash. The **password is never sent**.

PPP replaced **SLIP**. SLIP had no error check, no login and carried only IP.

## MAC address

- **48 bits = 6 bytes = 12 hex digits**, such as `3C-52-82-1A-9F-04`.
- First 24 bits = maker (**OUI**). Last 24 bits = card number. One OUI gives 2^24 = **16,777,216** cards.
- Last bit of the first byte: **0 = unicast, 1 = multicast**. `01:00:5E:…` and `33:33:…` are multicast. `FF:FF:FF:FF:FF:FF` is **broadcast**.

> **Past paper (TRE 2, Class 11–12):** Size of a MAC address = **48 bits**.

## ARP and RARP

| Protocol | Changes |
|---|---|
| **ARP** | IP address → **MAC address** |
| **RARP** | MAC address → **IP address** (old; then BOOTP, now **DHCP** does it) |

- ARP **request = broadcast**. ARP **reply = unicast**.
- If the destination is on **another network**, the computer asks for the MAC address of the **default gateway**, not of the far computer.
- **Gratuitous ARP:** a host asks about **its own IP**, to find a duplicate or tell others its MAC.
- **Proxy ARP:** a router answers for hosts behind it.

## Quick revision

- Bit stuffing: a 0 after five 1s. Byte stuffing: ESC.
- Detect d = distance d + 1. Correct d = 2d + 1.
- Parity misses even errors. CRC is best for bursts. Hamming corrects 1 bit.
- CRC zeros = generator bits − 1.
- GBN window 2^m − 1. SR window 2^(m − 1).
- U = 1 ÷ (1 + 2a).
- PAP = plain password, CHAP = challenge.
- ARP: IP → MAC, request is broadcast.
