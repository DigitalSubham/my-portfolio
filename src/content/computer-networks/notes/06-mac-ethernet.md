# MAC protocols, Ethernet & LAN

**Our story.** Imran asks a question, and the whole class answers together. Nobody can hear anything. So the class needs a rule: raise your hand, or wait for your turn. Computers on one shared line have the same problem.

When many devices share one line, **MAC (Media Access Control)** decides who sends.

## Three groups

![Random access, controlled access and channelization, with their protocols.](img/mac-groups.svg)

| Group | Protocols | Idea |
|---|---|---|
| **Random access** | ALOHA, CSMA, CSMA/CD, CSMA/CA | Anyone can try. All are equal. **Collisions** can happen |
| **Controlled access** | Reservation, polling, token passing | A station sends only when allowed. No collision |
| **Channelization** | FDMA, TDMA, CDMA | The channel is divided |

> Q: In which group can collisions happen?
>
> **Random access.**

> Q: Token passing is in which group?
>
> **Controlled access.**

## ALOHA

**Problem:** two people start to speak at any time they want. How often do they disturb each other?

![In pure ALOHA a frame can be hit by the one before and the one after. In slotted ALOHA only by a frame in the same slot.](img/aloha-vulnerable.svg)

![Slotted ALOHA reaches 36.8% at G = 1. Pure ALOHA reaches 18.4% at G = 0.5.](img/aloha-curve.svg)

Made at the **University of Hawaii** (Norman Abramson) to join islands by radio.

| | Pure ALOHA | Slotted ALOHA |
|---|---|---|
| When to send | **Any time** | Only at the **start of a slot** |
| Vulnerable time | **2 × Tfr** | **Tfr** |
| Throughput S | G × e^(−2G) | G × e^(−G) |
| Maximum | **18.4%** at G = 0.5 | **36.8%** at G = 1 |

Tfr = time to send one frame. G = average number of frames tried in one frame time.

**Example:** 1,000-bit frames, 250 kbps → Tfr = 4 ms. 125 frames per second → G = 0.5. S = 0.184. Successful = 125 × 0.184 ÷ 0.5 ≈ **46 frames per second**.

**Example:** slotted, G = 2 → S = 2 × e^(−2) ≈ **27.1%**.

> Q: Frames of 200 bits at 200 kbps. Find the vulnerable time in pure and in slotted ALOHA.
>
> Tfr = 1 ms. Pure = **2 ms**, slotted = **1 ms**.

> Q: In slotted ALOHA, when may a station send?
>
> Only at the **start of a slot**.

## CSMA: listen before sending

![A has started, but its signal has not reached B. B hears silence and also sends.](img/csma-collision.svg)

![1-persistent sends at once, non-persistent waits a random time, and p-persistent sends with a chance p.](img/persistence.svg)

A station checks if the line is free (**carrier sense**). Collisions can **still** happen, because of **propagation delay**: another station's signal may not have reached yet.

| Type | If the line is free |
|---|---|
| **1-persistent** | Sends **at once**. Keeps listening when busy. Most collisions |
| **Non-persistent** | Sends at once. If busy, **waits a random time**, then checks again |
| **p-persistent** | Sends with **probability p**, waits for the next slot with 1 − p |

### CSMA/CD (collision detection): wired Ethernet

![Listen, send, and if a collision comes: stop, jam, wait a random time and listen again.](img/csma-cd-flow.svg)

![The frame needs 5 microseconds to go and the collision news needs 5 more to come back.](img/min-frame.svg)

1. Listen. If free, send and **keep listening**.
2. If a collision is found, **stop**, send a short **jam signal**.
3. Wait a random time (**binary exponential back-off**) and try again.

**Back-off:** after the n-th collision choose K from **0 to 2^n − 1** (n is at most 10). Wait = K × slot time. In 10 Mbps Ethernet, slot = **51.2 µs**. After 4 collisions, the longest wait = 15 × 51.2 = **768 µs**. After 16 tries, it gives up.

**Minimum frame size:** the station must still be sending when the collision news returns.

**Transmission time ≥ 2 × propagation time**, so **minimum frame = 2 × Tp × bandwidth**.

**Example:** 100 Mbps, 1 km, 2 × 10^8 m/s → Tp = 5 µs. Frame = 10 µs × 100 Mbps = **1,000 bits = 125 bytes**.

> Q: After 3 collisions, K is chosen from which numbers?
>
> **0 to 7** (2^3 − 1).

> Q: 10 Mbps, Tp = 20 µs. Find the minimum frame size.
>
> 2 × 20 µs × 10 Mbps = **400 bits = 50 bytes**.

### CSMA/CA (collision avoidance): Wi-Fi

![A and C are too far to hear each other. Their signals hit at B.](img/hidden-station.svg)

![A sends RTS, B sends CTS to all, C keeps quiet, then data and ACK go.](img/rts-cts.svg)

![B sends to A. C hears it and keeps quiet, although it could send to D.](img/exposed-station.svg)

Wi-Fi cannot detect collisions well, so it **avoids** them in three ways:

- **Interframe space (IFS):** wait a little even if the line is free.
- **Contention window:** then wait a random number of slots.
- **Acknowledgment:** the receiver sends an ACK.

**Hidden station problem:** A and C cannot hear each other, but both can reach B. Both send, and the frames collide at B. Solution: **RTS / CTS**. Other stations that hear CTS set a timer called **NAV** and stay quiet.

**Exposed station problem:** a station stays quiet although it could send safely.

> Q: Every station listens first. Why can collisions still happen?
>
> Because of **propagation delay**. The signal needs time to reach.

> Q: Which problem makes a collision, and which one only wastes time?
>
> Hidden = **collision**. Exposed = **wasted time**.

> Q: What does NAV do?
>
> It is a **timer**. It tells a station how long to stay quiet.

## Controlled access

![On the left, the primary asks each station. On the right, a token moves in a ring.](img/token-poll.svg)

| Method | How |
|---|---|
| **Reservation** | Book a slot first, then send |
| **Polling** | A **primary** controls all. **Poll** = "Do you have data?" (primary wants to **receive**). **Select** = "Get ready, I have data for you" (primary wants to **send**) |
| **Token passing** | A special frame, the **token**, moves around. Only its holder can send |

> Q: The teacher calls each roll number: "Do you have a question?" Which method is like this?
>
> **Polling.**

> Q: The primary wants to send data to a station. Poll or select?
>
> **Select.**

## Channelization

![FDMA gives a frequency, TDMA gives a time, CDMA gives a code.](img/fdma-tdma-cdma.svg)

| | Divides | Needs | Used in |
|---|---|---|---|
| **FDMA** | Frequency | Guard bands | 1G |
| **TDMA** | Time | Synchronisation, guard times | GSM (2G) |
| **CDMA** | Code: all send together | Orthogonal codes | IS-95, 3G |

> Q: In a hall, many pairs talk together, but each pair uses its own language. Which method is like this?
>
> **CDMA.** All speak together with different codes.

## Ethernet (IEEE 802.3)

Made at **Xerox PARC** by **Robert Metcalfe** and David Boggs in 1973. **DIX** = **D**EC, **I**ntel, **X**erox.

### Frame

![Preamble 7, SFD 1, destination 6, source 6, type 2, data 46 to 1,500 and CRC 4 bytes.](img/ethernet-frame.svg)

| Field | Bytes |
|---|---|
| Preamble (for clock) | 7 |
| SFD (start) | 1 |
| **Destination address** | 6 |
| **Source address** | 6 |
| Type / length | 2 |
| **Data + padding** | **46 to 1,500** |
| **CRC (FCS)** | 4 |

- **Minimum frame = 64 bytes, maximum = 1,518 bytes** (preamble and SFD are not counted).
- Less than 46 bytes of data → add **padding**. 30 bytes of data need **16 bytes** of padding.
- The **source** address is always **unicast**. It can never be broadcast or multicast.
- Ethernet is connectionless and gives no acknowledgment.

> Q: The data has only 20 bytes. How much padding?
>
> 46 − 20 = **26 bytes**.

> Q: The data is 1,000 bytes. Find the frame size.
>
> 14 + 1,000 + 4 = **1,018 bytes**.

> Q: Can FF:FF:FF:FF:FF:FF be a source address?
>
> **No.** The source is always unicast.

### Names of Ethernet

![10 means 10 Mbps, Base means baseband and 5 means 500 metres.](img/tenbase5.svg)

**10Base5:** 10 = speed in Mbps, Base = **baseband**, 5 = about **500 m**.

| Name | Speed | Cable |
|---|---|---|
| **10Base5** | 10 Mbps | Thick coaxial, 500 m |
| **10Base2** | 10 Mbps | Thin coaxial, **185 m** (rounded to 200) |
| **10Base-T** | 10 Mbps | Twisted pair, 100 m |
| 10Base-F | 10 Mbps | Fibre |
| **100Base-TX** | 100 Mbps (**Fast Ethernet**) | 2 pairs of Cat 5 |
| **100Base-T4** | 100 Mbps | **4 pairs of Cat 3** |
| 100Base-FX | 100 Mbps | Fibre |
| **1000Base-T** | 1 Gbps (**Gigabit**) | 4 pairs of Cat 5e |
| 10GBase-T | 10 Gbps | Cat 6a |

With a **switch and full-duplex** links, there are **no collisions**, so CSMA/CD is **not used**. 10 Gigabit Ethernet is full-duplex only.

> Q: What does DIX stand for?
>
> **DEC, Intel, Xerox.**

> Q: What does T mean in 100Base-TX?
>
> **Twisted pair.**

> Q: Which has longer cable: 10Base5 or 10Base2?
>
> **10Base5** (500 m). 10Base2 has 185 m.

## Token Ring and FDDI

![Two rings in opposite directions. If one breaks, the other works.](img/token-fddi.svg)

| | Token Ring | FDDI |
|---|---|---|
| Standard | **IEEE 802.5** | ANSI |
| Speed | 4 or 16 Mbps | **100 Mbps** |
| Medium | Twisted pair | **Fibre, two rings** (opposite directions) |
| Coding | Differential Manchester | 4B/5B with NRZ-I |

**Token Bus** is IEEE 802.4.

> Q: Why does FDDI have two rings?
>
> If one breaks, the **other** keeps the network working.

## IEEE 802 standards

| Number | For |
|---|---|
| **802.1D** | **Spanning Tree** (bridges) |
| **802.1Q** | **VLAN** tag |
| **802.1X** | Login before the port opens (port-based access control, with a **RADIUS** server) |
| **802.2** | LLC |
| **802.3** | **Ethernet** |
| 802.4 | Token Bus |
| **802.5** | **Token Ring** |
| **802.11** | **Wi-Fi** |
| **802.15** | PAN (Bluetooth, Zigbee) |
| **802.16** | **WiMAX** |

> Q: Match: 802.3, 802.5, 802.11, 802.15.
>
> **Ethernet, Token Ring, Wi-Fi, PAN (Bluetooth).**

## Switch learning

**Problem:** a new switch comes out of the box. It knows nobody. How does it learn who sits where?

![A, B, C and D are on ports 1, 2, 3 and 4 of a switch.](img/switch-learning.svg)

A switch learns the **source** MAC address, **never the destination**.

**Example:** empty table. A is on port 1, B on 2, C on 3, D on 4.

| Frame | Learns | Action |
|---|---|---|
| A → C | A = 1 | C not known → **flood** |
| C → A | C = 3 | Send to port 1 |
| B → A | B = 2 | Send to port 1 |
| A → D | Nothing new | D not known → **flood** |
| D → B | D = 4 | Send to port 2 |

> Q: The table is empty. D sends to A. What does the switch learn, and what does it do?
>
> It learns **D = port 4**. It does not know A, so it **floods**.

## Spanning Tree Protocol (STP)

![Three switches in a loop make a storm. STP blocks one port and the loop is gone.](img/spanning-tree.svg)

Two switches joined by two cables make a **loop**. Broadcasts then go round for ever (**broadcast storm**). STP **blocks** some ports by software, so no loop remains. Cables are not removed. If the main link fails, the blocked port opens.

The switch with the **lowest bridge ID** becomes the **root bridge**.

> Q: Bridge IDs are 30, 10 and 20. Which one is the root bridge?
>
> The one with ID **10** (the lowest).

## VLAN

**Problem:** staff and students are on the same switch. How can Imran keep them apart without buying a new one?

![One switch is divided into VLAN 10 for staff and VLAN 20 for students.](img/vlan.svg)

A **VLAN** divides one switch into separate logical LANs. Each VLAN is a **separate broadcast domain**.

- Two VLANs need a **router or Layer-3 switch** to talk, even on the same switch. One router with one trunk link for all VLANs is called **router-on-a-stick**.
- **Access port** = one VLAN (for a computer). **Trunk port** = many VLANs (switch to switch).
- **802.1Q tag** = 4 bytes. VLAN number = 12 bits → 4,096 values. Usable = **4,094** (1 to 4094).

> Q: One switch has 3 VLANs. How many broadcast domains?
>
> **3.**

> Q: The link between two switches carries 5 VLANs. Access or trunk port?
>
> **Trunk.**

## Quick revision

- Pure ALOHA 18.4%, slotted 36.8%.
- CSMA/CD = Ethernet. CSMA/CA = Wi-Fi.
- Minimum frame = 2 × Tp × bandwidth. Ethernet minimum = **64 bytes**, maximum = **1,518**.
- Data field = 46 to 1,500 bytes.
- Poll = primary receives. Select = primary sends.
- 802.3 Ethernet, 802.5 Token Ring, 802.11 Wi-Fi, 802.15 Bluetooth, 802.16 WiMAX.
- STP stops loops. VLAN makes separate broadcast domains.
