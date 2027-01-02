# Network basics, topologies & transmission modes

**Our story.** Sunrise School has bought 30 computers. They are still in boxes. Imran, the computer teacher, must join them so that the office, the library and the lab can share files, one printer and the Internet. Ravi and Meena help him.

## What is a computer network?

**Problem:** Ravi finishes his project in the lab, but the printer is in the office. Must he carry a pen drive every time? No, if the two computers are joined.

A **computer network** is a group of **independent (autonomous)** computers joined together so that they can share data and resources. "Autonomous" means each computer can also work alone.

**Why we connect computers:** share files, printers and Internet; keep copies of data on many machines (**reliability**); save money; talk to each other easily. **Bad side:** viruses spread, data can be stolen, and a failed server affects many people.

### Five parts of data communication

![Ravi sends a message to Meena through a cable or radio. Both follow the same protocol.](img/five-parts.svg)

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

> Q: Ravi sends a photo to Meena by Wi-Fi. What is the message, and what is the medium?
>
> Message = the **photo**. Medium = **radio waves**.

> Q: A video call stops and jumps, because packets come with uneven delay. What is this called?
>
> **Jitter.**

### Protocol

A **protocol** is a set of rules for communication. It has three key elements:

| Element | Meaning |
|---|---|
| **Syntax** | Format: which bits come where |
| **Semantics** | Meaning: what each part means and what action to take |
| **Timing** | When to send and how fast |

Internet standards are made by the **IETF** and published as **RFCs** (Request for Comments).

> Q: "The first 8 bits are the sender's address." Is this syntax, semantics or timing?
>
> **Syntax.** It tells the format.

> Q: The sender is too fast for the receiver. Which key element is wrong?
>
> **Timing.**

## Types of connection

![On the left, two computers have their own link. On the right, three computers share one link.](img/connection-types.svg)

- **Point-to-point:** a link only between two devices.
- **Multipoint (multidrop):** many devices share one link. If they take turns, it is **timeshared**. If they can use it together, it is **spatially shared**.

> Q: Three computers take turns on one cable. What is this connection called?
>
> **Multipoint**, and it is **timeshared**.

## Types of network by area

**Problem:** one school lab and one bank with branches in all of India both have a "network". Are they the same kind?

![PAN is inside LAN, LAN is inside CAN, CAN is inside MAN, and MAN is inside WAN.](img/network-sizes.svg)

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

> Q: Your phone is joined to your earbuds. Which network?
>
> **PAN.**

> Q: A bank joins its branches in Patna, Delhi and Mumbai. Which network?
>
> **WAN.**

> Q: The cable TV network of a city is which type?
>
> **MAN.**

## Client–server and peer-to-peer

![On the left, four computers ask one server. On the right, four computers are all joined to each other.](img/client-server-p2p.svg)

| | Client–server | Peer-to-peer (P2P) |
|---|---|---|
| Roles | Server gives service, clients ask for it | Every computer is **both** client and server |
| Control and backup | Central and easy | No central control |
| Weak point | Server failure stops the service | Security is weak |
| Best for | Large networks | Small networks, about 10 computers |

- **Dedicated server:** does only server work.
- **Non-dedicated server:** a normal workstation that also shares its disk or printer.

> **Past paper (TRE 1):** **Peer-to-peer** is **not** a topology. It tells who serves whom, not how the cables are laid. Ring and bus are topologies.

> Q: 5 computers in a small shop share files, and there is no server. Which model?
>
> **Peer-to-peer.**

> Q: The server of the school goes off and nobody can open the files. Which model has this weak point?
>
> **Client–server.**

## Internet, intranet and extranet

![Intranet is the smallest circle, extranet is around it, and the Internet is around both.](img/intranet-extranet.svg)

| | Who can use it |
|---|---|
| **Internet** | Everyone in the world |
| **Intranet** | Only people **inside** one organisation |
| **Extranet** | The organisation **plus selected outsiders** with login (parents, suppliers) |

All three use the same TCP/IP and web technology. Small **internet** means any two or more networks joined together. Capital **Internet** is the worldwide one.

### Short history

![1969 ARPANET, 1974 TCP, 1983 TCP/IP and DNS, 1991 WWW, 1993 Mosaic.](img/net-history.svg)

| Year | Event |
|---|---|
| **1969** | **ARPANET**, the first network of its kind. First four nodes: UCLA, Stanford (SRI), UC Santa Barbara, Utah (not MIT) |
| 1974 | **Vint Cerf and Bob Kahn** describe TCP |
| **1983** | ARPANET moves to **TCP/IP** (1 January). **DNS** made by Paul Mockapetris |
| 1986 | NSFNET |
| **1991** | **World Wide Web** opened to the public (**Tim Berners-Lee**, who proposed it in 1989) |
| 1993 | **Mosaic** graphical browser (Marc Andreessen, Eric Bina) |

> Q: Parents log in to see marks, but other people cannot. What is it?
>
> An **extranet**.

> Q: Only the teachers can open the staff page, and only inside the school. What is it?
>
> An **intranet**.

> Q: Put in order: WWW, ARPANET, TCP/IP.
>
> **ARPANET (1969) → TCP/IP (1983) → WWW (1991).**

## Bandwidth and throughput

**Problem:** the company promised 100 Mbps, but Imran measures only 60 Mbps. Who is right? Both.

![A road can take 100 cars a minute, but only 60 really pass.](img/bandwidth-throughput.svg)

- **Bandwidth in hertz:** range of frequencies a channel can pass.
- **Bandwidth in bps:** the **highest** rate a link can carry.
- **Throughput:** the rate we **really** get. It is never more than the bandwidth.
- **Bandwidth–delay product** = bandwidth × delay = number of bits that fill the link.

**Example 1:** 18,000 frames a minute, 12,000 bits each. Throughput = 18,000 × 12,000 ÷ 60 = **3.6 Mbps**.

**Example 2:** 100 Mbps link, 15 ms delay. Bits in the link = 100 × 10^6 × 0.015 = **1.5 × 10^6 bits**.

> Q: A link carries 6,000 frames a minute, and each frame has 10,000 bits. Find the throughput.
>
> 6,000 × 10,000 ÷ 60 = **1 Mbps**.

> Q: 10 Mbps link, delay 20 ms. How many bits fill the link?
>
> 10 × 10^6 × 0.02 = **200,000 bits**.

## Topologies

**Problem:** there are 30 computers and one box of cable. In what shape should Imran join them?

![The cables make a star around the hub, but the data goes to everybody, as in a bus.](img/hub-logical.svg)

**Topology** = the way devices are connected.

- **Physical topology:** how cables are laid.
- **Logical topology:** how data moves. The two can be different. Computers joined to a **hub** are a **physical star but a logical bus**, because the hub repeats the signal to everybody.

### Bus

![Four computers hang from one backbone cable with a terminator at each end.](img/topo-bus.svg)

All devices join **one main cable (backbone)** through a **drop line** and a **tap**. **Terminators** at both ends absorb the signal so that it does not bounce back.

- Good: least cable, cheap, easy.
- Bad: a **break in the backbone stops everything**, even between computers on the same side. Collisions increase with traffic. Hard to find a fault.

> Q: The terminators are removed from a bus. What happens?
>
> The signal **bounces back** and disturbs the new signals.

### Star

![Five computers are joined to one switch in the centre. One cable is cut and only that computer stops.](img/topo-star.svg)

Every device has its own cable to a **central hub or switch**. A to B goes through the centre.

- Good: one bad cable affects only **one** device. Easy to add devices and find faults.
- Bad: if the **centre fails, all stop**. Needs more cable than a bus.
- Best choice for a school lab.

> Q: One cable of a star breaks. How many computers stop? And if the switch fails?
>
> Only **one**. If the switch fails, **all** stop.

### Ring

![Five computers in a circle. A token moves in one direction.](img/topo-ring.svg)

Each device joins exactly **two neighbours**, making a closed loop. Data usually moves in **one direction**. Every device has a **repeater** that makes the signal fresh. A **token** decides who may send.

- Good: equal chance for all, no collisions.
- Bad: one break can stop the whole ring. Solution: **dual ring**, as in **FDDI**.

> Q: How many neighbours does each device have in a ring?
>
> Exactly **two**.

### Mesh

![Five computers, each joined to the other four by its own cable. Ten links in all.](img/topo-mesh.svg)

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

> Q: Full mesh of 6 devices. Find the links and the ports on each device.
>
> Links = 6 × 5 ÷ 2 = **15**. Ports = **5**.

> Q: A full mesh has 45 links. How many devices?
>
> n(n − 1) = 90 → **10** devices.

### Tree and hybrid

![A root hub is joined to two hubs, and each hub is joined to three computers.](img/topo-tree.svg)

- **Tree (hierarchical):** stars joined level by level to a **root hub**. If one lower hub fails, only its branch stops. If the root fails, the branches cannot talk to each other.
- **Hybrid:** two or more different topologies together, such as star-ring or star-bus.

> Q: The lab is a star and the office is a ring. They are joined together. What is it?
>
> A **hybrid** topology.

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

> Q: Computers are joined to a hub. Name the physical and the logical topology.
>
> Physical = **star**. Logical = **bus**.

## Transmission modes

**Problem:** Imran speaks on a walkie-talkie and says "over" at the end. Why does he never say "over" on a phone?

![Keyboard to computer is one way. Walkie-talkie is both ways by turns. Phone is both ways together.](img/transmission-modes.svg)

| Mode | Direction | Examples |
|---|---|---|
| **Simplex** | One way only | **Keyboard**, monitor, radio and TV broadcast |
| **Half-duplex** | Both ways, **one at a time** | **Walkie-talkie**, CB radio, push-to-talk intercom |
| **Full-duplex** | Both ways **at the same time** | **Telephone**, video call |

- In half-duplex, the one who sends uses the **whole** channel.
- In full-duplex, the two directions share the link by two separate wires or by dividing the channel.

> **Past paper (TRE 2):** Computer and keyboard = **simplex**.

> Q: Printer sends "paper finished" to the computer, and the computer sends pages to the printer, but not together. Which mode?
>
> **Half-duplex.**

> Q: FM radio is which mode?
>
> **Simplex.**

## Parallel and serial transmission

![Parallel sends 8 bits together on 8 wires. Serial sends them one after another on 1 wire.](img/serial-parallel.svg)

![A start bit 0, eight data bits and a stop bit 1.](img/async-frame.svg)

- **Parallel:** many bits together on many wires. Fast, but costly, so only for **short distances**.
- **Serial:** one bit after another on one wire. Cheap, good for long distances.

| Serial type | How it works |
|---|---|
| **Asynchronous** | Each byte has a **start bit (0)** and a **stop bit (1)**. Gaps between bytes are allowed. Cheap but slower |
| **Synchronous** | Long stream of bits with **no start/stop bits and no gaps**. Faster. Needs matching clocks |
| **Isochronous** | Data arrives at a **fixed rate**. Used for live audio and video |

**Example:** 2400 bps line, 1 start + 8 data + 1 stop = 10 bits per character. Speed = 2400 ÷ 10 = **240 characters per second**. Efficiency = 8 ÷ 10 = **80%**.

> Q: 9600 bps line: 1 start, 8 data and 1 stop bit. How many characters in one second?
>
> 9600 ÷ 10 = **960**.

> Q: Which serial type is used for live video?
>
> **Isochronous.** The data must come at a fixed rate.

## Quick revision

- Protocol = **syntax, semantics, timing**.
- PAN < LAN < MAN < WAN. Cable TV = MAN.
- Full mesh links = **n(n − 1) ÷ 2**, ports per device = n − 1.
- Central hub = star. Backbone and terminator = bus. Token = ring. Most reliable = mesh.
- Keyboard = simplex, walkie-talkie = half-duplex, telephone = full-duplex.
- ARPANET 1969, TCP/IP 1983, WWW 1991.
- Peer-to-peer is a network model, **not** a topology.
