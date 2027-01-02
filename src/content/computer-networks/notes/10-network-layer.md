# Network layer, IPv6 & routing

**Our story.** Meena sends a photo from Patna to her uncle in Chennai. Between them are many routers and many roads. Nobody has the full map in hand, and still the photo arrives. This topic shows how.

The **network layer** carries packets from the **source host to the destination host**, across many networks.

| Word | Meaning |
|---|---|
| **Forwarding** | Moving a packet from the input to the right output **inside one router**. Data plane |
| **Routing** | Finding the **full path** through the network. Control plane (OSPF, RIP, BGP) |

![Routing plans the path A, B, D. Forwarding moves a packet from one side of a router to the right exit.](img/forwarding-routing.svg)

> Q: A router reads a packet and sends it out on port 3. Is it routing or forwarding?
>
> **Forwarding.** It is one step inside one router.

## IP service

IP is **connectionless** and **best-effort**. It does **not** promise delivery, order, or no duplicates. Each datagram travels alone, so they may take different paths and arrive out of order. TCP repairs this.

> Q: IP loses a packet. Who sends it again?
>
> **TCP** (not IP). With UDP, the program must do it, or nobody does.

## IPv4 header

Size **20 to 60 bytes** (20 fixed + up to 40 options).

| Field | Bits | Use |
|---|---|---|
| Version | 4 | 4 |
| **HLEN** | 4 | Header length in **4-byte words**. 5 = 20 bytes |
| Service type | 8 | Priority |
| **Total length** | 16 | Header + data. Maximum **65,535** bytes |
| **Identification** | 16 | Same for all fragments of one datagram |
| **Flags** | 3 | **DF** = do not fragment, **MF** = more fragments |
| **Fragment offset** | 13 | Position, in **8-byte units** |
| **TTL** | 8 | Each router makes it 1 less. At 0, the packet is dropped |
| **Protocol** | 8 | **1 ICMP, 2 IGMP, 6 TCP, 17 UDP, 89 OSPF** |
| **Header checksum** | 16 | Checks **only the header** |
| Source, destination address | 32 each | |
| Options | 0–40 bytes | Rare |

![Six rows of 32 bits: version to total length, identification to offset, TTL to checksum, source, destination, options.](img/ipv4-header.svg)

![TTL goes 3, 2, 1, 0. At 0 the packet is dropped and an ICMP message goes back.](img/ttl.svg)

There is **no port number** here (that is TCP/UDP) and **no flow label** (that is IPv6).

**Examples**

- HLEN = 0111 = 7 → header = 28 bytes → options = 8. Total length 500 → data = **472 bytes**.
- First bytes `45 00 05 DC` → version 4, HLEN 5 (20 bytes), total = 0x05DC = 1500 → data = **1,480 bytes**.
- TTL 64, passes 9 routers → arrives as **55**. Only **routers** reduce it.

When TTL becomes 0, the router drops the packet and sends **ICMP Time Exceeded** to the sender. TTL stops packets from going round for ever.

> Q: HLEN = 6. Find the header size and the options.
>
> 6 × 4 = **24 bytes**. Options = **4 bytes**.

> Q: The protocol field is 17. Who gets the data?
>
> **UDP.**

> Q: TTL is 5 and there are 7 routers on the way. What happens?
>
> The **5th router** makes it 0, drops the packet and sends **Time Exceeded**.

## Fragmentation

**Problem:** a big cupboard does not go through the door. You open it into parts, and join them inside. Packets do the same.

![3,980 bytes are cut into three parts with offsets 0, 185 and 370.](img/fragmentation.svg)

**MTU** = the largest packet a link can carry. Ethernet = **1,500 bytes**. A bigger packet is cut into fragments.

- In **IPv4**, the **source or a router** can fragment. Only the **destination joins** them.
- In **IPv6**, only the **source** can fragment.

**Example:** total 4,000 bytes, header 20, MTU 1,500. Data = 3,980. Each fragment carries 1,480.

| Fragment | Data bytes | Offset (÷ 8) | MF |
|---|---|---|---|
| 1 | 0–1479 | **0** | 1 |
| 2 | 1480–2959 | **185** | 1 |
| 3 | 2960–3979 | **370** | **0** |

**Reading a fragment:** offset 100 → first byte = 800. MF = 1 → not the last. MF = 0 and offset 0 → not fragmented.

If **DF = 1** and the packet is too big, the router drops it and sends an ICMP error.

> Q: Offset = 200 and MF = 1. Is it the first, a middle or the last fragment? What is its first byte?
>
> A **middle** one. First byte = 200 × 8 = **1600**.

> Q: Total 2,000 bytes with header 20, MTU 1,500. How many fragments, and what is the offset of the second?
>
> Data = 1,980 = 1,480 + 500 → **2**. Offset = 1,480 ÷ 8 = **185**.

> Q: Who joins the fragments?
>
> Only the **destination**.

## ICMP

![TTL 1 reaches router 1, TTL 2 reaches router 2, TTL 3 reaches the server.](img/traceroute.svg)

**Internet Control Message Protocol** reports errors and answers queries. It goes inside an IP packet.

| Error messages | Query messages |
|---|---|
| Destination unreachable (3) | **Echo request (8) and reply (0)**: ping |
| Time exceeded (11) | Timestamp |
| Parameter problem (12) | |
| Redirect (5): "use that other router" | |
| Source quench (4): "slow down" (no longer used) | |

**No ICMP error is sent** for: another ICMP error, a fragment that is not the first, a multicast or broadcast packet, or special addresses such as 127.0.0.1.

- **ping** uses echo request and reply. Reply TTL 118 with start 128 → 10 routers on the way back. Ping fails but the website opens → a **firewall blocks ICMP**.
- **traceroute** sends probes with TTL 1, 2, 3… Each router that drops a probe sends **Time Exceeded**, so we learn its address. Linux uses UDP probes, and the destination answers **port unreachable**. Windows tracert uses ICMP echo.

> Q: Which ICMP message comes when TTL becomes 0? And when the host cannot be reached?
>
> **Time Exceeded (11)** and **Destination Unreachable (3)**.

## Ways of delivery

![Unicast to one, multicast to a group, broadcast to all, anycast to the nearest.](img/delivery-ways.svg)

| Type | To |
|---|---|
| **Unicast** | One |
| **Multicast** | A group that joined |
| **Broadcast** | All on the network |
| **Anycast** | The **nearest one** of many with the same address |

- **IGMP:** hosts tell their **local router** which multicast groups they want.
- **PIM dense mode:** sends everywhere, then cuts unwanted branches. **PIM sparse mode:** sends only where asked (uses a meeting point). Older multicast routing: **DVMRP** (distance vector) and **MOSPF** (link state).

> Q: One message goes only to those who joined the "cricket" group. Which type?
>
> **Multicast.**

> Q: A DNS root server has many copies with one address, and you reach the nearest. Which type?
>
> **Anycast.**

## IPv6

**Problem:** 4.3 billion IPv4 addresses are not enough for the phones, watches and bulbs of the whole world. What now?

**128 bits**, written as **8 groups of 4 hex digits** (32 hex digits) with colons. Total 2^128 ≈ 3.4 × 10^38 addresses.

> **Past paper (TRE 1):** Options were 32, 64 and 256 bits. The right size is **128 bits**, so the answer was **None of the above**.

### Short form

![First drop the front zeros, then change the zero groups to two colons.](img/ipv6-short.svg)

1. Remove zeros at the **front** of a group: `0DB8` → `DB8`.
2. Replace **one** run of zero groups by `::`. Use it **only once**.

`2001:0DB8:0000:0000:0008:0800:200C:417A` → `2001:DB8::8:800:200C:417A`

**To expand**, count the groups: `2001:DB8:0:56::A:1` has 6 groups, so `::` = 2 zero groups.

> Q: Make short: `FE80:0000:0000:0000:0001:0000:0000:0005`
>
> **FE80::1:0:0:5**. Use `::` only once, for the longer run.

> Q: Is `2001::5::1` right?
>
> **No.** `::` can come only once.

### Types of IPv6 address

![FFFE is put in the middle of the MAC address and the 7th bit is flipped.](img/ipv6-eui64.svg)

| Type | Prefix |
|---|---|
| Global unicast (public) | 2000::/3 |
| **Link-local** | **FE80::/10** |
| Unique local (private) | FC00::/7 (in use: FD…) |
| **Multicast** | **FF00::/8** |
| **Loopback** | **::1** |
| Unspecified | :: |

**No broadcast in IPv6.** To reach all nodes on the link, use multicast **FF02::1**. All routers: FF02::2.

**Modified EUI-64** makes the last 64 bits from the MAC: put **FFFE** in the middle and flip the 7th bit. `00:1A:2B:3C:4D:5E` → `021A:2BFF:FE3C:4D5E`.

> Q: Which type: FE80::1, FF02::1, ::1?
>
> **Link-local, multicast, loopback.**

### IPv6 header

![Version, traffic class, flow label, payload length, next header, hop limit, source, destination.](img/ipv6-header.svg)

Fixed **40 bytes**, 8 fields: version, traffic class, **flow label**, payload length, next header, **hop limit**, source, destination.

- **Hop limit** = TTL of IPv4.
- **Flow label** (20 bits) marks packets of one flow, such as a video call.
- **Next header** tells what comes next: TCP, UDP or an **extension header** (used in place of options).
- **Payload length** does not count the 40-byte header. Payload 1,200 → packet = **1,240 bytes**.

> Q: The payload length is 500. Find the packet size.
>
> 500 + 40 = **540 bytes**.

> Q: Which IPv6 field does the work of TTL?
>
> **Hop limit.**

### IPv4 vs IPv6

| | IPv4 | IPv6 |
|---|---|---|
| Address | 32 bits, decimal | 128 bits, hex |
| Header | 20–60 bytes | **40 bytes fixed** |
| Header checksum | Yes | **No** |
| Fragmentation | Source and routers | **Source only** |
| Broadcast | Yes | **No** |
| Finding MAC | ARP | **Neighbor Discovery** (ICMPv6) |
| Multicast groups | IGMP | **MLD** (ICMPv6) |
| Address setting | By hand, DHCP | Also automatic (**SLAAC**) |
| IPsec | Optional | Designed in from the start |
| NAT | Common | Not needed |

Both work at the **network layer**. IPv6 is good for IoT because every device can have its own address.

> Q: IPv6 has no ARP. What does this work?
>
> **Neighbor Discovery** (ICMPv6).

### Moving from IPv4 to IPv6

![Dual stack knows both. Tunneling puts IPv6 inside IPv4. Translation changes IPv6 into IPv4.](img/ipv6-moving.svg)

| Method | When |
|---|---|
| **Dual stack** | The device runs **both** |
| **Tunneling** | Two IPv6 sides, **IPv4 in the middle**. The IPv6 packet goes inside an IPv4 packet (protocol 41) |
| **Header translation** | Sender has IPv6 but the **receiver knows only IPv4** |

**Header translation steps:** take the **rightmost 32 bits** of the mapped address as the IPv4 address → **drop the priority** → set service type to 0 → calculate the checksum → **ignore the flow label** → convert extension headers to options → find the header length and total length.

`::FFFF:C000:0221` → C0 = 192, 00 = 0, 02 = 2, 21 = 33 → **192.0.2.33**

> **Past paper (TRE 1):** "The IPv6 flow label is **considered**" is **not** a step. It is **ignored**.

> Q: How many times longer is an IPv6 address than an IPv4 address?
>
> 128 ÷ 32 = **4 times**.

> Q: Two IPv6 offices are joined only by the IPv4 Internet. Which method?
>
> **Tunneling.**

> Q: Change `::FFFF:0A00:0005` to IPv4.
>
> 0A = 10, 00 = 0, 00 = 0, 05 = 5 → **10.0.0.5**.

## Routing table

**Longest prefix match:** if many entries match, the router uses the **longest prefix** (most exact). `0.0.0.0/0` is the **default route**, used when nothing else matches.

**Example:** entries 192.168.0.0/16, **192.168.4.0/22**, 192.168.5.0/24. For 192.168.6.9, /16 and /22 match (4.0–7.255). /24 does not. So **/22** is used.

![For 192.168.6.9, the /16 and /22 match. The /22 is longer, so it wins.](img/longest-prefix.svg)

| Static routing | Dynamic routing |
|---|---|
| Typed by the administrator | Routers learn by themselves |
| No extra traffic, more secure | Uses bandwidth and CPU |
| Does not change after a fault | Changes automatically |
| Small networks | Large networks |

A network with **one exit** (stub network) needs only a static **default route**.

> Q: Entries: 10.0.0.0/8, 10.1.0.0/16, 0.0.0.0/0. Which one is used for 10.1.5.5? And for 8.8.8.8?
>
> 10.1.5.5 → **/16**. 8.8.8.8 → **0.0.0.0/0** (default).

## Routing algorithms

**Problem:** you ask for the way. One man tells only what his neighbour told him. Another shows you the full map. These are the two kinds of routing.

![Distance vector tells its whole table to neighbours. Link state tells its own links to everybody.](img/dv-ls.svg)

![X reaches P through A with cost 7, through B with 9 and through C with 8.](img/distance-vector.svg)

![The link to C is broken. A and B keep raising the distance: 2, 3, 4, 5 … 16.](img/count-to-infinity.svg)

| | Distance vector | Link state |
|---|---|---|
| Tells | **Only neighbours** | **All** routers (flooding) |
| What it tells | Its **whole table** | Only about **its own links** |
| Algorithm | **Bellman–Ford** | **Dijkstra** |
| Problem | **Count to infinity**, slow | Needs more memory and CPU |
| Example | **RIP** | **OSPF, IS-IS** |

**Distance vector example:** X has neighbours A (cost 4), B (2), C (6). To P: A says 3, B says 7, C says 2. X gets 4+3 = **7**, 2+7 = 9, 6+2 = 8 → best is **7 through A**.

**Count to infinity:** when a link breaks, two routers keep believing each other's old route, and the distance rises slowly. Cures:

- **Split horizon:** do not tell a route back to the neighbour you learned it from.
- **Poison reverse:** tell it back as **infinity** (16).
- **Hold-down timer:** after a route fails, ignore news of it for some time.
- **Small infinity:** 16 in RIP. Making it bigger makes the problem **worse**.

**Others:** **flooding** (send on every line except the one it came from; needs a hop count to stop) and **hierarchical routing** (divide into regions, smaller tables).

> Q: X has neighbours A (cost 1) and B (cost 5). To P: A says 9, B says 2. Find the best path.
>
> A: 1 + 9 = 10. B: 5 + 2 = 7 → **7 through B**.

> Q: Which algorithm does link state use?
>
> **Dijkstra.**

## Routing protocols

![RIP takes three slow links. OSPF takes four fast links.](img/rip-ospf-path.svg)

![RIP and OSPF work inside an AS. BGP works between two AS.](img/as-igp-egp.svg)

| | RIP | OSPF | EIGRP | BGP |
|---|---|---|---|---|
| Type | Distance vector | Link state | Advanced distance vector (Cisco) | **Path vector** |
| Metric | **Hop count** | **Cost** (bandwidth) | Bandwidth + delay | Policy, AS path |
| Runs on | UDP **520** | IP **89** | IP 88 | TCP **179** |
| Where | Inside an AS | Inside an AS | Inside an AS | **Between AS** |

**Autonomous system (AS)** = networks under **one administration**. **IGP** works inside an AS (RIP, OSPF, IS-IS, EIGRP). **EGP** works between them (**BGP**).

- **RIP:** maximum **15 hops**, 16 = cannot reach. Updates every **30 seconds**. RIPv1 is classful and uses broadcast. **RIPv2** sends the mask, uses multicast **224.0.0.9** and has a password.
- RIP looks only at hops. A path of 3 slow links is chosen over 4 fast links.
- **OSPF:** areas. The **backbone is area 0**. Cisco cost = 100 Mbps ÷ bandwidth. Two 10 Mbps links = 20. Four 100 Mbps links = **4**, so this is better.
- **BGP:** eBGP between different AS, iBGP inside the same AS. Stops loops by **rejecting a route that has its own AS number**.
- **Administrative distance** (Cisco, smaller is trusted more): connected 0, static 1, EIGRP 90, OSPF 110, RIP 120.

> Q: A network is 16 hops away. Can RIP reach it?
>
> **No.** The maximum is 15.

> Q: Which protocol joins two different Internet companies?
>
> **BGP.**

> Q: A router knows the same route from OSPF and from RIP. Which one does it use (Cisco)?
>
> **OSPF** (110 is smaller than 120).

## Congestion and other ideas

![The home agent sends the packets through a tunnel to the moved phone.](img/mobile-ip.svg)

![One controller decides. The switches only move packets.](img/sdn.svg)

- **Choke packet:** the crowded router tells the **source** directly to slow down. **Back-pressure:** each router tells the one before it.
- **Leaky bucket** and **token bucket** are in the transport topic.
- **Mobile IP:** the **home agent** catches packets for the moved host and tunnels them to its **care-of address** in the foreign network.
- **MPLS:** forwards by short **labels**, not by IP lookup.
- **SDN:** separates the **control plane** (a central controller) from the **data plane** (switches). They talk by **OpenFlow**.

> Q: In SDN, where is the brain?
>
> In the **controller** (control plane).

## Quick revision

- IPv4 header 20–60, IPv6 header 40 bytes.
- Offset is in 8 bytes. HLEN is in 4 bytes.
- Protocol numbers: ICMP 1, TCP 6, UDP 17, OSPF 89.
- IPv6: 128 bits, `::` once, no broadcast, no checksum.
- Dual stack, tunneling, header translation.
- RIP = hops, max 15. OSPF = Dijkstra, area 0. BGP = between AS, TCP 179.
- Longest prefix wins.
