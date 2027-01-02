# MAC protocols, Ethernet & LAN

When many devices share one line, **MAC (Media Access Control)** decides who sends.

## Three groups

| Group | Protocols | Idea |
|---|---|---|
| **Random access** | ALOHA, CSMA, CSMA/CD, CSMA/CA | Anyone can try. All are equal. **Collisions** can happen |
| **Controlled access** | Reservation, polling, token passing | A station sends only when allowed. No collision |
| **Channelization** | FDMA, TDMA, CDMA | The channel is divided |

## ALOHA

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

## CSMA: listen before sending

A station checks if the line is free (**carrier sense**). Collisions can **still** happen, because of **propagation delay**: another station's signal may not have reached yet.

| Type | If the line is free |
|---|---|
| **1-persistent** | Sends **at once**. Keeps listening when busy. Most collisions |
| **Non-persistent** | Sends at once. If busy, **waits a random time**, then checks again |
| **p-persistent** | Sends with **probability p**, waits for the next slot with 1 − p |

### CSMA/CD (collision detection): wired Ethernet

1. Listen. If free, send and **keep listening**.
2. If a collision is found, **stop**, send a short **jam signal**.
3. Wait a random time (**binary exponential back-off**) and try again.

**Back-off:** after the n-th collision choose K from **0 to 2^n − 1** (n is at most 10). Wait = K × slot time. In 10 Mbps Ethernet, slot = **51.2 µs**. After 4 collisions, the longest wait = 15 × 51.2 = **768 µs**. After 16 tries, it gives up.

**Minimum frame size:** the station must still be sending when the collision news returns.

**Transmission time ≥ 2 × propagation time**, so **minimum frame = 2 × Tp × bandwidth**.

**Example:** 100 Mbps, 1 km, 2 × 10^8 m/s → Tp = 5 µs. Frame = 10 µs × 100 Mbps = **1,000 bits = 125 bytes**.

### CSMA/CA (collision avoidance): Wi-Fi

Wi-Fi cannot detect collisions well, so it **avoids** them in three ways:

- **Interframe space (IFS):** wait a little even if the line is free.
- **Contention window:** then wait a random number of slots.
- **Acknowledgment:** the receiver sends an ACK.

**Hidden station problem:** A and C cannot hear each other, but both can reach B. Both send, and the frames collide at B. Solution: **RTS / CTS**. Other stations that hear CTS set a timer called **NAV** and stay quiet.

**Exposed station problem:** a station stays quiet although it could send safely.

## Controlled access

| Method | How |
|---|---|
| **Reservation** | Book a slot first, then send |
| **Polling** | A **primary** controls all. **Poll** = "Do you have data?" (primary wants to **receive**). **Select** = "Get ready, I have data for you" (primary wants to **send**) |
| **Token passing** | A special frame, the **token**, moves around. Only its holder can send |

## Channelization

| | Divides | Needs | Used in |
|---|---|---|---|
| **FDMA** | Frequency | Guard bands | 1G |
| **TDMA** | Time | Synchronisation, guard times | GSM (2G) |
| **CDMA** | Code: all send together | Orthogonal codes | IS-95, 3G |

## Ethernet (IEEE 802.3)

Made at **Xerox PARC** by **Robert Metcalfe** and David Boggs in 1973. **DIX** = **D**EC, **I**ntel, **X**erox.

### Frame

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

### Names of Ethernet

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

## Token Ring and FDDI

| | Token Ring | FDDI |
|---|---|---|
| Standard | **IEEE 802.5** | ANSI |
| Speed | 4 or 16 Mbps | **100 Mbps** |
| Medium | Twisted pair | **Fibre, two rings** (opposite directions) |
| Coding | Differential Manchester | 4B/5B with NRZ-I |

**Token Bus** is IEEE 802.4.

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

## Switch learning

A switch learns the **source** MAC address, **never the destination**.

**Example:** empty table. A is on port 1, B on 2, C on 3, D on 4.

| Frame | Learns | Action |
|---|---|---|
| A → C | A = 1 | C not known → **flood** |
| C → A | C = 3 | Send to port 1 |
| B → A | B = 2 | Send to port 1 |
| A → D | Nothing new | D not known → **flood** |
| D → B | D = 4 | Send to port 2 |

## Spanning Tree Protocol (STP)

Two switches joined by two cables make a **loop**. Broadcasts then go round for ever (**broadcast storm**). STP **blocks** some ports by software, so no loop remains. Cables are not removed. If the main link fails, the blocked port opens.

The switch with the **lowest bridge ID** becomes the **root bridge**.

## VLAN

A **VLAN** divides one switch into separate logical LANs. Each VLAN is a **separate broadcast domain**.

- Two VLANs need a **router or Layer-3 switch** to talk, even on the same switch. One router with one trunk link for all VLANs is called **router-on-a-stick**.
- **Access port** = one VLAN (for a computer). **Trunk port** = many VLANs (switch to switch).
- **802.1Q tag** = 4 bytes. VLAN number = 12 bits → 4,096 values. Usable = **4,094** (1 to 4094).

## Quick revision

- Pure ALOHA 18.4%, slotted 36.8%.
- CSMA/CD = Ethernet. CSMA/CA = Wi-Fi.
- Minimum frame = 2 × Tp × bandwidth. Ethernet minimum = **64 bytes**, maximum = **1,518**.
- Data field = 46 to 1,500 bytes.
- Poll = primary receives. Select = primary sends.
- 802.3 Ethernet, 802.5 Token Ring, 802.11 Wi-Fi, 802.15 Bluetooth, 802.16 WiMAX.
- STP stops loops. VLAN makes separate broadcast domains.
