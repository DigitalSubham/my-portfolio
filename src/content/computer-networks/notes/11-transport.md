# Transport layer (TCP/UDP)

**Our story.** The packet has reached the right computer. But on this computer, Ravi has a browser, a game and a music app open together. Which one should get the data? And what if one piece was lost on the way?

The **transport layer** gives **process-to-process** (end-to-end) delivery. It runs only in the **end computers**, not in routers.

Both **TCP and UDP** give two things: delivery to the right process (**ports**) and **error checking** (checksum). Only TCP adds reliability, order, flow control and congestion control.

## Port numbers

**Problem:** the courier has come to the right building. Now he needs the room number.

![The IP address is the building. Ports 80, 25, 53 and 22 are its rooms.](img/ports-building.svg)

![0–1023 well-known, 1024–49151 registered, 49152–65535 for clients.](img/port-ranges.svg)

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

> Q: Give the port: HTTPS, SSH, DNS, SMTP.
>
> **443, 22, 53, 25.**

> Q: Port 50,000 is in which range?
>
> **Dynamic / private.**

## Socket

![Three clients with different addresses or ports use port 80 of one server.](img/socket-four.svg)

![The server calls socket, bind, listen, accept and recv. The client calls socket, connect and send.](img/socket-calls.svg)

**Socket address = IP address + port number**, such as `192.168.1.5:80`.

- **TCP connection** is known by **four** values: source IP, source port, destination IP, destination port. So one server port 80 can serve thousands of clients.
- **UDP socket** is known by **two**: destination IP and port. So all clients' datagrams come to the same socket.
- TCP port 5000 and UDP port 5000 are different. Both can be used together.

**TCP server steps:** `socket()` → `bind()` → `listen()` → **`accept()`** (waits and returns a **new socket** for that client) → `recv()/send()` → `close()`. Client: `socket()` → `connect()`.

> **Past paper (TRE 2):** The endpoint of communication between processes across a network = **socket**.

> Q: Two tabs of one browser open the same site. How does TCP keep them apart?
>
> By different **source ports**.

> Q: Which call gives a new socket for each client?
>
> **accept()**

## UDP

![Source port, destination port, length and checksum, 16 bits each.](img/udp-header.svg)

**User Datagram Protocol:** connectionless, unreliable, **fast**.

**Header = 8 bytes**, four fields of 16 bits: **source port, destination port, length, checksum**.

- Length = header + data. Header `D431 0035 0048 7A1C` → source port 54321, destination port 0x35 = **53 (DNS)**, length 0x48 = 72 → data = 72 − 8 = **64 bytes**.
- Keeps **message boundaries**: one send = one datagram.
- No sequence number, no ACK. Lost datagrams are not sent again. They can arrive out of order.
- Checksum is optional in IPv4.

**Used by:** DNS, DHCP, TFTP, SNMP, RIP, NTP, live voice and video, online games, multicast and broadcast.

> Q: The UDP length field is 108. How much data is there?
>
> 108 − 8 = **100 bytes**.

> Q: One packet of a live cricket video is lost. Should we send it again?
>
> **No.** It would come too late. So UDP is fine.

## TCP

**Transmission Control Protocol:** connection-oriented, **reliable**, full-duplex, **byte stream**.

**Byte stream** means TCP sees data as one flow of bytes. It can cut or join your messages as it likes.

**Reliable** means every byte arrives once, correct and in order, or the program is told that the connection failed. It does not promise speed.

> **Past paper (TRE 2):** TCP is connection-oriented, uses a three-way handshake, and takes data from the application as a single stream → **More than one of the above**.

### TCP header

![Ports, sequence number, acknowledgment number, HLEN, flags, window, checksum, urgent pointer, options.](img/tcp-header.svg)

![Four segments start at 2,401, 3,901, 5,401 and 6,901. The final ACK is 8,401.](img/seq-numbers.svg)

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

> Q: HLEN = 8. Find the header size and the options.
>
> 8 × 4 = **32 bytes**. Options = **12 bytes**.

> Q: A segment has sequence number 1,001 and 500 bytes. Which ACK comes back?
>
> **1,501.**

> Q: Which flag stops a connection at once?
>
> **RST.**

### Connection setup: three-way handshake

**Problem:** on a bad phone line you say "Hello, can you hear me?" before you start the real talk. TCP does this too.

![SYN, then SYN + ACK, then ACK.](img/tcp-handshake.svg)

1. Client → server: **SYN** (seq = x)
2. Server → client: **SYN + ACK** (seq = y, ack = x + 1)
3. Client → server: **ACK** (ack = y + 1)

A SYN **uses one** sequence number even without data. A pure ACK uses none.

**Example:** client ISN = 4,200. First data byte = **4,201**. After 300 bytes the server sends ACK **4,501**.

**SYN flood** attack: many SYNs, but the last ACK never comes. The server's memory fills.

> Q: The client sends SYN with seq = 100. What is the ack number in the reply?
>
> **101.**

> Q: Which flags are set in the second step?
>
> **SYN and ACK.**

### Closing

![FIN, ACK, FIN, ACK, and then the client waits in TIME-WAIT.](img/tcp-close.svg)

Usually four steps: **FIN → ACK → FIN → ACK**. It can be three (FIN, FIN + ACK, ACK). A FIN also uses one sequence number.

- The side that closes **first** waits in **TIME-WAIT** for **2 × MSL**. This lets it resend the last ACK and lets old segments die.
- **LISTEN** = server waiting. **CLOSE-WAIT** = got the other side's FIN, but own program has not closed yet.

> Q: You send "AB" and then "CD" by TCP. Can the other side read "ABCD" in one go?
>
> **Yes.** TCP is a byte stream and does not keep message boundaries.

> Q: MSL = 30 s. How long does the first closer wait?
>
> 2 × 30 = **60 s**.

## Flow control

![3,500 bytes are waiting and 4,500 bytes are free in a buffer of 8,000.](img/rwnd.svg)

Saves the **receiver**. The receiver tells its free buffer space in the **window field (rwnd)**.

**rwnd = buffer − (bytes received − bytes read)**

**Example:** buffer 8,000, received 6,000, read 2,500 → rwnd = 8,000 − 3,500 = **4,500**.

If the window is 0, the sender stops. A **persistence timer** makes it ask again, so that both do not wait for ever.

**Silly window syndrome:** sending very small segments wastes the line. **Nagle's algorithm** (sender) and **Clark's solution** (receiver) fix it.

> Q: Buffer 10,000, received 7,000, read 3,000. Find rwnd.
>
> 10,000 − 4,000 = **6,000**.

> Q: rwnd = 0. What does the sender do?
>
> It **stops**, and asks again when the persistence timer ends.

## Error control

![Segment 2 is lost. Three duplicate ACKs come, and 2 is sent again at once.](img/fast-retransmit.svg)

- Uses **checksum, acknowledgment and retransmission**.
- Send again when: the **timer ends**, or **3 duplicate ACKs** come (**fast retransmit**, without waiting for the timer).
- Out-of-order segments are usually kept until the gap is filled.
- **Timeout** comes from the measured RTT: **EstimatedRTT = 0.875 × old + 0.125 × new sample**. Old 80, samples 120 then 40 → 85, then **79.375 ms**.

> Q: Old RTT = 100 ms, new sample = 180 ms. Find the new estimate.
>
> 0.875 × 100 + 0.125 × 180 = 87.5 + 22.5 = **110 ms**.

## Congestion control

**Problem:** at 10 o'clock everybody takes the same road and nobody can move. If each driver first tries slowly, the road stays open.

![Flow control: the receiver is slow. Congestion control: the router in the middle is crowded.](img/flow-vs-congestion.svg)

![cwnd 12,000, rwnd 9,000. 4,000 are waiting, so 5,000 more can go.](img/sender-limit.svg)

![The window grows to 8. After the loss, Tahoe starts from 1 and Reno from 4.](img/cwnd-graph.svg)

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

> Q: cwnd = 20 and a timeout comes. Find the new ssthresh and cwnd.
>
> ssthresh = **10**, cwnd = **1**.

> Q: ssthresh = 8. Write cwnd for the first 6 rounds.
>
> **1, 2, 4, 8, 9, 10.**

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

> Q: TCP or UDP: (1) bank website, (2) video call, (3) sending a file?
>
> (1) **TCP**, (2) **UDP**, (3) **TCP**.

## Other transport protocols

![In TCP one lost packet makes all streams wait. In QUIC only its own stream waits.](img/quic-streams.svg)

- **SCTP:** reliable, keeps messages, **many streams**, **multihoming** (many IP addresses on each side). Four-way handshake.
- **RTP:** carries live audio and video over UDP. Gives **sequence number and timestamp**. Does **not** reserve bandwidth or promise delivery. **RTCP** sends quality reports.
- **QUIC:** runs over **UDP**, always encrypted (TLS 1.3), quick start, independent streams (one lost packet does not stop the others). Used by **HTTP/3**.

> Q: HTTP/3 runs on which protocol?
>
> **QUIC**, which runs on **UDP**.

## Quality of Service (QoS)

![The leaky bucket gives the same speed always. The token bucket lets saved tokens go in a burst.](img/two-buckets.svg)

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

> Q: Which bucket allows a burst?
>
> The **token** bucket.

> Q: B = 10 Mb, M = 12 Mbps, R = 2 Mbps. Find the burst time.
>
> 10 ÷ (12 − 2) = **1 s**.

## Quick revision

- Port = 16 bits. Socket = IP + port.
- UDP header 8 bytes. TCP header 20–60 bytes.
- SYN, SYN + ACK, ACK. ACK number = next byte expected.
- rwnd saves the receiver. cwnd saves the network. Limit = the smaller.
- Slow start doubles, then +1.
- 3 duplicate ACKs → fast retransmit.
- DNS uses both UDP and TCP on port 53.
- Leaky bucket = constant. Token bucket = burst allowed.
