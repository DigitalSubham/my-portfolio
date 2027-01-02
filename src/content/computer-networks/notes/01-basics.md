# Network basics, topologies & transmission modes

## What is a computer network?

A **computer network** is a group of **independent (autonomous)** computers joined together so that they can share data and resources. "Autonomous" means each computer can also work alone.

**Why we connect computers:** share files, printers and Internet; keep copies of data on many machines (**reliability**); save money; talk to each other easily. **Bad side:** viruses spread, data can be stolen, and a failed server affects many people.

### Five parts of data communication

1. **Message**: the data (text, photo, voice)
2. **Sender**
3. **Receiver**
4. **Transmission medium**: the path, such as a cable or radio waves
5. **Protocol**: the rules both sides follow

A router is **not** one of the five.

| List to remember | Items |
|---|---|
| Good data communication needs | **Delivery, accuracy, timeliness, jitter** (jitter = uneven delay between packets) |
| A good network needs | **Performance, reliability, security** |

- **Performance:** measured by throughput and delay.
- **Reliability:** how often it fails, how fast it recovers, and how well it survives a disaster.

### Protocol

A **protocol** is a set of rules for communication. It has three key elements:

| Element | Meaning |
|---|---|
| **Syntax** | Format: which bits come where |
| **Semantics** | Meaning: what each part means and what action to take |
| **Timing** | When to send and how fast |

Internet standards are made by the **IETF** and published as **RFCs** (Request for Comments).

## Types of connection

- **Point-to-point:** a link only between two devices.
- **Multipoint (multidrop):** many devices share one link. If they take turns, it is **timeshared**. If they can use it together, it is **spatially shared**.

## Types of network by area

| Network | Area | Example |
|---|---|---|
| **PAN** | About 10 m, one person | Phone with earbuds or smartwatch. Bluetooth, Zigbee (IEEE **802.15**) |
| **LAN** | Room, floor, building, campus | School lab. Ethernet (**802.3**), Wi-Fi (**802.11**) |
| **CAN** | One campus with many buildings | College network |
| **MAN** | A city | **Cable TV network**, WiMAX (**802.16**), Metro Ethernet |
| **WAN** | Country or world | Network of bank branches, the Internet |

Order of size: **PAN < LAN < CAN < MAN < WAN**.

- A **LAN** is usually owned by one organisation. It is fast and has low delay and few errors.
- A **WAN** usually uses lines **leased from telecom companies**. It costs more and has more delay.
- **WLAN** = a LAN without wires.
- **SAN** (Storage Area Network) = a fast network that joins **servers to storage disks**.
- **VPN** = a private, usually encrypted, network made **over the public Internet**. It is not a separate cable.

> **Past paper (TRE 2, Class 11–12):** Devices on **one floor of a building** are joined by a **LAN**.

## Client–server and peer-to-peer

| | Client–server | Peer-to-peer (P2P) |
|---|---|---|
| Roles | Server gives service, clients ask for it | Every computer is **both** client and server |
| Control and backup | Central and easy | No central control |
| Weak point | Server failure stops the service | Security is weak |
| Best for | Large networks | Small networks, about 10 computers |

- **Dedicated server:** does only server work.
- **Non-dedicated server:** a normal workstation that also shares its disk or printer.

> **Past paper (TRE 1):** **Peer-to-peer** is **not** a topology. It tells who serves whom, not how the cables are laid. Ring and bus are topologies.

## Internet, intranet and extranet

| | Who can use it |
|---|---|
| **Internet** | Everyone in the world |
| **Intranet** | Only people **inside** one organisation |
| **Extranet** | The organisation **plus selected outsiders** with login (parents, suppliers) |

All three use the same TCP/IP and web technology. Small **internet** means any two or more networks joined together. Capital **Internet** is the worldwide one.

### Short history

| Year | Event |
|---|---|
| **1969** | **ARPANET**, the first network of its kind. First four nodes: UCLA, Stanford (SRI), UC Santa Barbara, Utah (not MIT) |
| 1974 | **Vint Cerf and Bob Kahn** describe TCP |
| **1983** | ARPANET moves to **TCP/IP** (1 January). **DNS** made by Paul Mockapetris |
| 1986 | NSFNET |
| **1991** | **World Wide Web** opened to the public (**Tim Berners-Lee**, who proposed it in 1989) |
| 1993 | **Mosaic** graphical browser (Marc Andreessen, Eric Bina) |

## Bandwidth and throughput

- **Bandwidth in hertz:** range of frequencies a channel can pass.
- **Bandwidth in bps:** the **highest** rate a link can carry.
- **Throughput:** the rate we **really** get. It is never more than the bandwidth.
- **Bandwidth–delay product** = bandwidth × delay = number of bits that fill the link.

**Example 1:** 18,000 frames a minute, 12,000 bits each. Throughput = 18,000 × 12,000 ÷ 60 = **3.6 Mbps**.

**Example 2:** 100 Mbps link, 15 ms delay. Bits in the link = 100 × 10^6 × 0.015 = **1.5 × 10^6 bits**.

## Topologies

**Topology** = the way devices are connected.

- **Physical topology:** how cables are laid.
- **Logical topology:** how data moves. The two can be different. Computers joined to a **hub** are a **physical star but a logical bus**, because the hub repeats the signal to everybody.

### Bus

All devices join **one main cable (backbone)** through a **drop line** and a **tap**. **Terminators** at both ends absorb the signal so that it does not bounce back.

- Good: least cable, cheap, easy.
- Bad: a **break in the backbone stops everything**, even between computers on the same side. Collisions increase with traffic. Hard to find a fault.

### Star

Every device has its own cable to a **central hub or switch**. A to B goes through the centre.

- Good: one bad cable affects only **one** device. Easy to add devices and find faults.
- Bad: if the **centre fails, all stop**. Needs more cable than a bus.
- Best choice for a school lab.

### Ring

Each device joins exactly **two neighbours**, making a closed loop. Data usually moves in **one direction**. Every device has a **repeater** that makes the signal fresh. A **token** decides who may send.

- Good: equal chance for all, no collisions.
- Bad: one break can stop the whole ring. Solution: **dual ring**, as in **FDDI**.

### Mesh

Every device has a **dedicated link** to every other device. Dedicated means the link carries traffic only for those two devices.

| For n devices in a full mesh | Formula | n = 8 |
|---|---|---|
| Links (duplex) | **n(n − 1) ÷ 2** | 28 |
| Links (simplex, one-way) | n(n − 1) | 56 |
| Ports on each device | **n − 1** | 7 |
| Total ports | n(n − 1) | 56 |

- Good: **most reliable**, private, no traffic problem.
- Bad: most cable and ports, costly. So it is used only for a few main sites, such as telephone regional offices.
- **Partial mesh:** not every pair is joined. The Internet backbone is like this.

### Tree and hybrid

- **Tree (hierarchical):** stars joined level by level to a **root hub**. If one lower hub fails, only its branch stops. If the root fails, the branches cannot talk to each other.
- **Hybrid:** two or more different topologies together, such as star-ring or star-bus.

### Compare

| Topology | Links for n devices | Remember |
|---|---|---|
| Bus | 1 backbone + n drop lines | Single cable, least cable |
| Star | n | Central device |
| Ring | n | Closed loop, token |
| Mesh | n(n − 1) ÷ 2 | Most reliable, most costly |

> **Past paper (TRE 1):** The topology that needs a **central controller or hub** is **star**.
>
> **Past paper (TRE 2, Class 11–12):** Highest reliability = **mesh**. A **single connection** joining all devices = **bus**.

## Transmission modes

| Mode | Direction | Examples |
|---|---|---|
| **Simplex** | One way only | **Keyboard**, monitor, radio and TV broadcast |
| **Half-duplex** | Both ways, **one at a time** | **Walkie-talkie**, CB radio, push-to-talk intercom |
| **Full-duplex** | Both ways **at the same time** | **Telephone**, video call |

- In half-duplex, the one who sends uses the **whole** channel.
- In full-duplex, the two directions share the link by two separate wires or by dividing the channel.

> **Past paper (TRE 2):** Computer and keyboard = **simplex**.

## Parallel and serial transmission

- **Parallel:** many bits together on many wires. Fast, but costly, so only for **short distances**.
- **Serial:** one bit after another on one wire. Cheap, good for long distances.

| Serial type | How it works |
|---|---|
| **Asynchronous** | Each byte has a **start bit (0)** and a **stop bit (1)**. Gaps between bytes are allowed. Cheap but slower |
| **Synchronous** | Long stream of bits with **no start/stop bits and no gaps**. Faster. Needs matching clocks |
| **Isochronous** | Data arrives at a **fixed rate**. Used for live audio and video |

**Example:** 2400 bps line, 1 start + 8 data + 1 stop = 10 bits per character. Speed = 2400 ÷ 10 = **240 characters per second**. Efficiency = 8 ÷ 10 = **80%**.

## Quick revision

- Protocol = **syntax, semantics, timing**.
- PAN < LAN < MAN < WAN. Cable TV = MAN.
- Full mesh links = **n(n − 1) ÷ 2**, ports per device = n − 1.
- Central hub = star. Backbone and terminator = bus. Token = ring. Most reliable = mesh.
- Keyboard = simplex, walkie-talkie = half-duplex, telephone = full-duplex.
- ARPANET 1969, TCP/IP 1983, WWW 1991.
- Peer-to-peer is a network model, **not** a topology.
