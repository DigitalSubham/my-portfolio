# Transport layer (TCP/UDP)

The **transport layer** gives **process-to-process** (end-to-end) delivery. It runs only in the **end computers**, not in routers.

Both **TCP and UDP** give two things: delivery to the right process (**ports**) and **error checking** (checksum). Only TCP adds reliability, order, flow control and congestion control.

## Port numbers

A port is a **16-bit** number: 0 to **65,535** (65,536 values). It names a **program** in a computer.

| Range | Name |
|---|---|
| **0–1023** | **Well-known** (system) |
| **1024–49151** | Registered (user) |
| **49152–65535** | Dynamic / private (ephemeral), for clients |

| Port | Service | Uses |
|---|---|---|
| **20, 21** | FTP (20 data, **21 control**) | TCP |
| **22** | SSH, SFTP | TCP |
| **23** | Telnet | TCP |
| **25** | SMTP (**587** for sending from a mail app) | TCP |
| **53** | DNS | **UDP and TCP** |
| **67, 68** | DHCP (67 server, 68 client) | UDP |
| **69** | TFTP | UDP |
| **80** | HTTP | TCP |
| **110** | POP3 (995 secure) | TCP |
| **123** | NTP | UDP |
| **143** | IMAP (**993** secure) | TCP |
| **161, 162** | SNMP (162 for traps) | UDP |
| **179** | BGP | TCP |
| **443** | HTTPS | TCP (UDP for HTTP/3) |
| **520** | RIP | UDP |
| **3389** | RDP (remote desktop) | TCP |

## Socket

**Socket address = IP address + port number**, such as `192.168.1.5:80`.

- **TCP connection** is known by **four** values: source IP, source port, destination IP, destination port. So one server port 80 can serve thousands of clients.
- **UDP socket** is known by **two**: destination IP and port. So all clients' datagrams come to the same socket.
- TCP port 5000 and UDP port 5000 are different. Both can be used together.

**TCP server steps:** `socket()` → `bind()` → `listen()` → **`accept()`** (waits and returns a **new socket** for that client) → `recv()/send()` → `close()`. Client: `socket()` → `connect()`.

> **Past paper (TRE 2):** The endpoint of communication between processes across a network = **socket**.

## UDP

**User Datagram Protocol:** connectionless, unreliable, **fast**.

**Header = 8 bytes**, four fields of 16 bits: **source port, destination port, length, checksum**.

- Length = header + data. Header `D431 0035 0048 7A1C` → source port 54321, destination port 0x35 = **53 (DNS)**, length 0x48 = 72 → data = 72 − 8 = **64 bytes**.
- Keeps **message boundaries**: one send = one datagram.
- No sequence number, no ACK. Lost datagrams are not sent again. They can arrive out of order.
- Checksum is optional in IPv4.

**Used by:** DNS, DHCP, TFTP, SNMP, RIP, NTP, live voice and video, online games, multicast and broadcast.

## TCP

**Transmission Control Protocol:** connection-oriented, **reliable**, full-duplex, **byte stream**.

**Byte stream** means TCP sees data as one flow of bytes. It can cut or join your messages as it likes.

**Reliable** means every byte arrives once, correct and in order, or the program is told that the connection failed. It does not promise speed.

> **Past paper (TRE 2):** TCP is connection-oriented, uses a three-way handshake, and takes data from the application as a single stream → **More than one of the above**.

### TCP header

**20 to 60 bytes.**

| Field | Bits | Use |
|---|---|---|
| Source port, destination port | 16 each | Programs |
| **Sequence number** | 32 | Number of the **first byte** in this segment |
| **Acknowledgment number** | 32 | Number of the **next byte expected** |
| HLEN | 4 | Header in 4-byte words. 1010 = 10 → **40 bytes**, options = 20 |
| Flags | 6 | See below |
| **Window size** | 16 | Free space in the receiver (rwnd) |
| Checksum | 16 | **Compulsory** |
| Urgent pointer | 16 | Used with URG |

| Flag | Meaning |
|---|---|
| **SYN** | Start a connection |
| **ACK** | Acknowledgment number is valid |
| **FIN** | No more data, close |
| **RST** | **Reset**: stop at once |
| **PSH** | Give data to the program now |
| **URG** | Urgent data |

**Cumulative ACK:** ACK 5,001 means all bytes up to 5,000 have come.

**Example:** file of 6,000 bytes, first byte 2,401, segments of 1,500. Sequence numbers: 2,401, 3,901, **5,401**, 6,901. Final ACK = **8,401**.

### Connection setup: three-way handshake

1. Client → server: **SYN** (seq = x)
2. Server → client: **SYN + ACK** (seq = y, ack = x + 1)
3. Client → server: **ACK** (ack = y + 1)

A SYN **uses one** sequence number even without data. A pure ACK uses none.

**Example:** client ISN = 4,200. First data byte = **4,201**. After 300 bytes the server sends ACK **4,501**.

**SYN flood** attack: many SYNs, but the last ACK never comes. The server's memory fills.

### Closing

Usually four steps: **FIN → ACK → FIN → ACK**. It can be three (FIN, FIN + ACK, ACK). A FIN also uses one sequence number.

- The side that closes **first** waits in **TIME-WAIT** for **2 × MSL**. This lets it resend the last ACK and lets old segments die.
- **LISTEN** = server waiting. **CLOSE-WAIT** = got the other side's FIN, but own program has not closed yet.

## Flow control

Saves the **receiver**. The receiver tells its free buffer space in the **window field (rwnd)**.

**rwnd = buffer − (bytes received − bytes read)**

**Example:** buffer 8,000, received 6,000, read 2,500 → rwnd = 8,000 − 3,500 = **4,500**.

If the window is 0, the sender stops. A **persistence timer** makes it ask again, so that both do not wait for ever.

**Silly window syndrome:** sending very small segments wastes the line. **Nagle's algorithm** (sender) and **Clark's solution** (receiver) fix it.

## Error control

- Uses **checksum, acknowledgment and retransmission**.
- Send again when: the **timer ends**, or **3 duplicate ACKs** come (**fast retransmit**, without waiting for the timer).
- Out-of-order segments are usually kept until the gap is filled.
- **Timeout** comes from the measured RTT: **EstimatedRTT = 0.875 × old + 0.125 × new sample**. Old 80, samples 120 then 40 → 85, then **79.375 ms**.

## Congestion control

Saves the **network**. The sender keeps a **congestion window (cwnd)**.

**Sender's limit = smaller of (rwnd, cwnd).** Can still send = limit − bytes not yet acknowledged.

**Example:** cwnd 12,000, rwnd 9,000, not acknowledged 4,000 → 9,000 − 4,000 = **5,000 bytes**.

| Phase | cwnd |
|---|---|
| **Slow start** | **Doubles** every RTT: 1, 2, 4, 8… until ssthresh |
| **Congestion avoidance** | **+1** every RTT |
| **Timeout** | ssthresh = half of cwnd, **cwnd = 1** |
| **3 duplicate ACKs** | **Tahoe:** cwnd = 1. **Reno:** cwnd = half (fast recovery) |

**Example (Tahoe):** ssthresh 4. Rounds: 1, 2, 4, 5, 6, 7, 8. Loss at 8 → ssthresh = 4, next: 1, 2, 4, 5.

**Highest speed with a fixed window** = window ÷ RTT. 65,535 bytes at 100 ms = 524,280 ÷ 0.1 ≈ **5.24 Mbps**, even on a 1 Gbps line. The **window scale** option solves this.

> **Exam trap:** **Flow control = receiver is slow. Congestion control = network is crowded.**

### TCP timers

**Retransmission** (no ACK), **persistence** (zero window), **keepalive** (long silence), **TIME-WAIT** (after closing).

## TCP vs UDP

| | TCP | UDP |
|---|---|---|
| Connection | Yes | No |
| Reliable, in order | Yes | No |
| Header | 20–60 bytes | **8 bytes** |
| Speed | Slower | **Faster** |
| Unit | Segment, byte stream | Datagram, messages |
| Flow and congestion control | Yes | No |
| Multicast, broadcast | **No** | **Yes** |
| Used for | Web, e-mail, file, SSH | DNS, DHCP, live media, games |

## Other transport protocols

- **SCTP:** reliable, keeps messages, **many streams**, **multihoming** (many IP addresses on each side). Four-way handshake.
- **RTP:** carries live audio and video over UDP. Gives **sequence number and timestamp**. Does **not** reserve bandwidth or promise delivery. **RTCP** sends quality reports.
- **QUIC:** runs over **UDP**, always encrypted (TLS 1.3), quick start, independent streams (one lost packet does not stop the others). Used by **HTTP/3**.

## Quality of Service (QoS)

Four flow qualities: **reliability, delay, jitter, bandwidth**. Hop count is **not** one.

Live voice cannot bear **jitter**, but a few lost packets are fine. File transfer is the opposite.

| Traffic shaping | How |
|---|---|
| **Leaky bucket** | Output is always at a **constant rate** |
| **Token bucket** | Saved tokens allow a **short burst** |

**Token bucket burst time = B ÷ (M − R).** B = 6 Mb, M = 8 Mbps, R = 2 Mbps → 6 ÷ 6 = **1 s**.

- **IntServ:** reserves for **each flow** using **RSVP**.
- **DiffServ:** marks packets into **classes**. Works better for big networks.

**OSI transport service terms:** **residual error rate** = lost or damaged messages ÷ total sent. **Transfer failure probability** = chance that the promised quality is not met.

> **Past paper (TRE 2, Class 11–12):** Lost or garbled messages as a fraction of the total sent = **residual error rate**. **E-mail** does not need high-speed equipment.

## Quick revision

- Port = 16 bits. Socket = IP + port.
- UDP header 8 bytes. TCP header 20–60 bytes.
- SYN, SYN + ACK, ACK. ACK number = next byte expected.
- rwnd saves the receiver. cwnd saves the network. Limit = the smaller.
- Slow start doubles, then +1.
- 3 duplicate ACKs → fast retransmit.
- DNS uses both UDP and TCP on port 53.
- Leaky bucket = constant. Token bucket = burst allowed.
