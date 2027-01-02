# OSI & TCP/IP models

**Our story.** Ravi writes a letter to his cousin in Delhi. He writes, folds, puts it in an envelope and adds the address. The post office takes it from city to city. Nobody does everything; each one does **one job**. A network also divides its work like this, into layers.

## OSI model

![The seven layers from application to physical, with the name of the data unit in each.](img/osi-stack.svg)

**OSI = Open Systems Interconnection**, made by **ISO** (1984). It has **7 layers**. It is a model for study, not a protocol.

| No. | Layer | Main job | Data unit | Device | Protocols |
|---|---|---|---|---|---|
| 7 | **Application** | Services for the user | Message / data | Gateway | HTTP, FTP, SMTP, DNS |
| 6 | **Presentation** | Translate, **encrypt**, **compress** | Data | | JPEG, ASCII, SSL/TLS (often placed here) |
| 5 | **Session** | Start, keep and end a session | Data | | NetBIOS, RPC |
| 4 | **Transport** | **Process to process**, end to end | **Segment** | | TCP, UDP |
| 3 | **Network** | **Routing**, logical address | **Packet** | Router | IP, ICMP |
| 2 | **Data link** | **Node to node**, framing | **Frame** | Switch, bridge | Ethernet, PPP, HDLC |
| 1 | **Physical** | Send bits | **Bit** | Hub, repeater | RS-232 |

**Memory (1 → 7):** **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way.

> **Exam trap:** Read if the question counts from the **top** or the **bottom**. Third from the top = **session**. Third from the bottom = **network**.

> Q: Which layer is 4th from the top? And 4th from the bottom?
>
> **Transport** both times. It is in the middle of 7.

> Q: What is the data unit of layer 2? And of layer 3?
>
> **Frame** and **packet**.

## Work of each layer

**Problem:** Meena opens a website. The page must come to the right **computer**, and then to the right **program**. Which layer does which job?

![Data link works from node to node, network from host to host, and transport from program to program.](img/three-ends.svg)

![The two end computers use all seven layers. The router uses only the lower three.](img/layers-on-path.svg)

### 1. Physical

Cable and pin details, voltage, **bit rate**, bit synchronisation, topology, **simplex/duplex mode**, point-to-point or multipoint. It does **not** add any address.

### 2. Data link

**Framing, physical (MAC) addressing, flow control, error control, access control** (who uses the shared line). It works **hop to hop**. If a packet crosses 3 links, it travels in **3 different frames**.

It adds a **header and a trailer**. The trailer has the error-check bits (CRC).

> Q: A packet crosses 5 links. In how many frames does it travel?
>
> **5** different frames.

### 3. Network

**Logical (IP) addressing, routing, forwarding, fragmentation.** It carries a packet from **source host to destination host**, through many networks. If both computers are on the same link, a network layer is usually not needed.

### 4. Transport

- **Port addressing:** gives the data to the right **program**.
- **Segmentation and reassembly:** breaks the message and joins it again using **sequence numbers**.
- **Connection, flow and error control from end to end.**

Error control is needed here also. Packets can be lost **inside a router**, and no link will notice it.

### 5. Session

![Checkpoints at 0, 200, 400, 600 and 800. The crash is at 870.](img/checkpoints.svg)

- **Dialog control:** whose turn it is (half or full duplex).
- **Synchronisation:** adds **checkpoints**. After a crash, sending starts again from the last checkpoint.

**Example:** checkpoint after every 200 pages, crash at page 870. Last checkpoint = 800. Pages sent again = 801 to 870 = **70 pages**.

> Q: Checkpoint after every 50 pages, and the crash is at page 265. Which pages are sent again?
>
> Last checkpoint = 250. Pages 251 to 265 = **15 pages**.

### 6. Presentation

**Translation** (such as EBCDIC to ASCII), **encryption**, **compression**. It looks at the **format and meaning** of data.

> Q: A photo is made smaller before sending. Which layer?
>
> **Presentation** (compression).

### 7. Application

File transfer (**FTAM** = File Transfer, Access and Management), e-mail, remote login (network virtual terminal), directory service (**X.500**).

> **Past paper (TRE 3):** Routing and forwarding of packets is the job of the **network layer**. It was not in the options, so the answer was **None of the above**.
>
> **Past paper (TRE 2, Class 11–12):** **End-to-end** connectivity from host to host = **transport layer**.

> Q: Which layer does each job: (1) encryption, (2) routing, (3) port number, (4) voltage?
>
> (1) **Presentation**, (2) **network**, (3) **transport**, (4) **physical**.

> Q: How many layers does a router use?
>
> **Three:** physical, data link and network.

## Encapsulation

**Problem:** you put a gift in a box, the box in a packet, and the packet in a courier bag. The other person opens them in the opposite order.

![TCP is added to the data, then IP, then the Ethernet header and CRC.](img/encapsulation.svg)

![14 + 20 + 20 + 1,000 + 4 = 1,058 bytes.](img/header-bytes.svg)

Going down, each layer **adds** its header. This is **encapsulation**. Going up at the receiver, each layer **removes** it. The first to be removed is the **data link** header and trailer, then network, then transport.

Message → segment (TCP) or user datagram (UDP) → packet (datagram) → frame → bits.

**Example:** data 1,000 + TCP 20 + IP 20 + Ethernet header 14 + trailer 4 = **1,058 bytes**.

- **Peer-to-peer processes:** the same layer on two machines talking to each other by a protocol.
- **TPDU:** Tanenbaum's name for the transport unit. It sits inside a packet, which sits inside a frame.
- **Interface:** rules between two layers **in the same machine**.

> Q: Which header is removed first at the receiver?
>
> The **data link** header (and trailer).

> Q: Data 460 bytes + TCP 20 + IP 20 + Ethernet 14 + 4. Find the frame size.
>
> **518 bytes.**

## Four kinds of address

![Specific address finds the person, port finds the program, IP finds the computer, and MAC finds the card on this link.](img/four-addresses.svg)

| Address | Layer | Size | Example |
|---|---|---|---|
| **Physical (MAC)** | Data link | 48 bits | 07:01:02:01:2C:4B |
| **Logical (IP)** | Network | 32 bits (IPv4), 128 (IPv6) | 192.168.1.5 |
| **Port** | Transport | 16 bits | 80 |
| **Specific** | Application | | name@gmail.com, a URL |

**MAC changes at every hop. IP stays the same** from start to end (without NAT). The MAC address is for the next device only. The IP address does not depend on the network hardware.

> Q: The packet goes through 2 routers. Which address changes on the way?
>
> The **MAC** address. IP and port stay the same (without NAT).

## TCP/IP model

Made for ARPANET by the US **Department of Defense (DoD)**. The Internet really uses it.

| TCP/IP (4 layers) | Same as OSI | Protocols |
|---|---|---|
| **Application** | Application + presentation + session | HTTP, FTP, SMTP, DNS, DHCP, SNMP |
| **Transport (host-to-host)** | Transport | TCP, UDP, SCTP |
| **Internet** | Network | IP, ICMP, IGMP, ARP (often placed here) |
| **Network access** (link, host-to-network) | Data link + physical | Ethernet, Wi-Fi, PPP |

Some books (Forouzan, Kurose–Ross) show **5 layers**: they separate physical and data link. There is **no session or presentation layer** in TCP/IP.

![OSI layers 7, 6 and 5 become Application. Layers 2 and 1 become Network access.](img/osi-tcpip.svg)

> **Past paper (TRE 1):** The TCP/IP layer that matches the OSI **transport** layer is **host-to-host**.

### Protocol and layer

| Protocol | Layer |
|---|---|
| HTTP, DNS, FTP, SMTP, RIP (over UDP), BGP (over TCP) | Application |
| TCP, UDP, **SCTP** | Transport |
| IP, **ICMP, IGMP**, **OSPF (directly in IP, protocol number 89)** | Network |
| **HDLC**, PPP, Ethernet | Data link |

A web page goes down like this: **HTTP → TCP → IP → Ethernet**.

> Q: Which three OSI layers are inside the TCP/IP application layer?
>
> **Application, presentation, session.**

> Q: Put the layer: ICMP, DNS, UDP, PPP.
>
> ICMP = **network**, DNS = **application**, UDP = **transport**, PPP = **data link**.

## OSI vs TCP/IP

![OSI: model first, protocols later. TCP/IP: protocols first, model later.](img/osi-vs-tcpip-birth.svg)

| OSI | TCP/IP |
|---|---|
| 7 layers | 4 (or 5) layers |
| **Model first**, protocols later | **Protocols first**, model later |
| Used for study | Used on the Internet |
| Network layer: connection-oriented **and** connectionless | Internet layer: only **connectionless** |
| Transport: only connection-oriented | Transport: **both** (TCP and UDP) |
| Clear difference between service, interface and protocol | Not so clear |

**Kinds of service:** connection-oriented (like a phone call) and connectionless (like a letter). A connectionless service without acknowledgment is called a **datagram service**.

> Q: In which model is the network layer only connectionless?
>
> **TCP/IP.**

## IEEE 802 sublayers

![LLC is one for all LANs. MAC is different for Ethernet, Token Ring and Wi-Fi.](img/llc-mac.svg)

IEEE divides the **data link layer** into two parts:

| Sublayer | Work |
|---|---|
| **LLC** (Logical Link Control), **802.2** | Upper part. **Same for all** LANs. Flow and error control |
| **MAC** (Media Access Control) | Lower part. **Different for each medium.** Addressing and access, such as CSMA/CD |

> **Past paper (TRE 1):** The sublayer that depends on the **type of medium** = **MAC sublayer**.

> Q: We change the lab from cable to Wi-Fi. Which sublayer changes, and which stays?
>
> **MAC** changes. **LLC** stays the same.

## Quick revision

- Bit, frame, packet, segment, message = layers 1, 2, 3, 4, 7.
- Data link = node to node. Network = host to host. Transport = process to process.
- Encryption, compression, translation = **presentation**. Checkpoint, dialog = **session**.
- TCP/IP application = OSI 5 + 6 + 7. Network access = OSI 1 + 2.
- MAC changes at each hop, IP does not.
- LLC = 802.2, common. MAC = depends on the medium.
