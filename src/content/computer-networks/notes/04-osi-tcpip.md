# OSI & TCP/IP models

## OSI model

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

## Work of each layer

### 1. Physical

Cable and pin details, voltage, **bit rate**, bit synchronisation, topology, **simplex/duplex mode**, point-to-point or multipoint. It does **not** add any address.

### 2. Data link

**Framing, physical (MAC) addressing, flow control, error control, access control** (who uses the shared line). It works **hop to hop**. If a packet crosses 3 links, it travels in **3 different frames**.

It adds a **header and a trailer**. The trailer has the error-check bits (CRC).

### 3. Network

**Logical (IP) addressing, routing, forwarding, fragmentation.** It carries a packet from **source host to destination host**, through many networks. If both computers are on the same link, a network layer is usually not needed.

### 4. Transport

- **Port addressing:** gives the data to the right **program**.
- **Segmentation and reassembly:** breaks the message and joins it again using **sequence numbers**.
- **Connection, flow and error control from end to end.**

Error control is needed here also. Packets can be lost **inside a router**, and no link will notice it.

### 5. Session

- **Dialog control:** whose turn it is (half or full duplex).
- **Synchronisation:** adds **checkpoints**. After a crash, sending starts again from the last checkpoint.

**Example:** checkpoint after every 200 pages, crash at page 870. Last checkpoint = 800. Pages sent again = 801 to 870 = **70 pages**.

### 6. Presentation

**Translation** (such as EBCDIC to ASCII), **encryption**, **compression**. It looks at the **format and meaning** of data.

### 7. Application

File transfer (**FTAM** = File Transfer, Access and Management), e-mail, remote login (network virtual terminal), directory service (**X.500**).

> **Past paper (TRE 3):** Routing and forwarding of packets is the job of the **network layer**. It was not in the options, so the answer was **None of the above**.
>
> **Past paper (TRE 2, Class 11–12):** **End-to-end** connectivity from host to host = **transport layer**.

## Encapsulation

Going down, each layer **adds** its header. This is **encapsulation**. Going up at the receiver, each layer **removes** it. The first to be removed is the **data link** header and trailer, then network, then transport.

Message → segment (TCP) or user datagram (UDP) → packet (datagram) → frame → bits.

**Example:** data 1,000 + TCP 20 + IP 20 + Ethernet header 14 + trailer 4 = **1,058 bytes**.

- **Peer-to-peer processes:** the same layer on two machines talking to each other by a protocol.
- **TPDU:** Tanenbaum's name for the transport unit. It sits inside a packet, which sits inside a frame.
- **Interface:** rules between two layers **in the same machine**.

## Four kinds of address

| Address | Layer | Size | Example |
|---|---|---|---|
| **Physical (MAC)** | Data link | 48 bits | 07:01:02:01:2C:4B |
| **Logical (IP)** | Network | 32 bits (IPv4), 128 (IPv6) | 192.168.1.5 |
| **Port** | Transport | 16 bits | 80 |
| **Specific** | Application | | name@gmail.com, a URL |

**MAC changes at every hop. IP stays the same** from start to end (without NAT). The MAC address is for the next device only. The IP address does not depend on the network hardware.

## TCP/IP model

Made for ARPANET by the US **Department of Defense (DoD)**. The Internet really uses it.

| TCP/IP (4 layers) | Same as OSI | Protocols |
|---|---|---|
| **Application** | Application + presentation + session | HTTP, FTP, SMTP, DNS, DHCP, SNMP |
| **Transport (host-to-host)** | Transport | TCP, UDP, SCTP |
| **Internet** | Network | IP, ICMP, IGMP, ARP (often placed here) |
| **Network access** (link, host-to-network) | Data link + physical | Ethernet, Wi-Fi, PPP |

Some books (Forouzan, Kurose–Ross) show **5 layers**: they separate physical and data link. There is **no session or presentation layer** in TCP/IP.

> **Past paper (TRE 1):** The TCP/IP layer that matches the OSI **transport** layer is **host-to-host**.

### Protocol and layer

| Protocol | Layer |
|---|---|
| HTTP, DNS, FTP, SMTP, RIP (over UDP), BGP (over TCP) | Application |
| TCP, UDP, **SCTP** | Transport |
| IP, **ICMP, IGMP**, **OSPF (directly in IP, protocol number 89)** | Network |
| **HDLC**, PPP, Ethernet | Data link |

A web page goes down like this: **HTTP → TCP → IP → Ethernet**.

## OSI vs TCP/IP

| OSI | TCP/IP |
|---|---|
| 7 layers | 4 (or 5) layers |
| **Model first**, protocols later | **Protocols first**, model later |
| Used for study | Used on the Internet |
| Network layer: connection-oriented **and** connectionless | Internet layer: only **connectionless** |
| Transport: only connection-oriented | Transport: **both** (TCP and UDP) |
| Clear difference between service, interface and protocol | Not so clear |

**Kinds of service:** connection-oriented (like a phone call) and connectionless (like a letter). A connectionless service without acknowledgment is called a **datagram service**.

## IEEE 802 sublayers

IEEE divides the **data link layer** into two parts:

| Sublayer | Work |
|---|---|
| **LLC** (Logical Link Control), **802.2** | Upper part. **Same for all** LANs. Flow and error control |
| **MAC** (Media Access Control) | Lower part. **Different for each medium.** Addressing and access, such as CSMA/CD |

> **Past paper (TRE 1):** The sublayer that depends on the **type of medium** = **MAC sublayer**.

## Quick revision

- Bit, frame, packet, segment, message = layers 1, 2, 3, 4, 7.
- Data link = node to node. Network = host to host. Transport = process to process.
- Encryption, compression, translation = **presentation**. Checkpoint, dialog = **session**.
- TCP/IP application = OSI 5 + 6 + 7. Network access = OSI 1 + 2.
- MAC changes at each hop, IP does not.
- LLC = 802.2, common. MAC = depends on the medium.
