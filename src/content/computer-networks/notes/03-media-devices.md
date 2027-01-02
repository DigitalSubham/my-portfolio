# Transmission media & devices

**Our story.** Imran goes to the market with a list: cables, a switch, a router. The shopkeeper asks, "UTP or STP? Hub or switch?" This topic helps him to choose.

## Types of media

![Guided media are twisted pair, coaxial and fibre. Unguided media are radio, microwave and infrared.](img/media-tree.svg)

- **Guided (wired, bounded):** the signal stays inside a cable. Twisted pair, coaxial, optical fibre.
- **Unguided (wireless, unbounded):** the signal goes through air. Radio, microwave, infrared.

Bandwidth order: **twisted pair < coaxial < optical fibre**.

> Q: Is Wi-Fi guided or unguided?
>
> **Unguided.** The signal goes through air.

## Twisted pair

**Problem:** why do they twist the two wires? It uses more copper.

![Noise reaches both twisted wires equally, so the difference is zero.](img/twisted-pair.svg)

Two insulated copper wires twisted together. Twisting makes noise affect **both wires equally**, so it cancels out. It also reduces **crosstalk**. Connector: **RJ-45** (8 pins, 4 pairs). Telephone wire uses RJ-11.

| UTP | STP |
|---|---|
| No shield | Metal shield around the pairs |
| **Cheap**, light, most used in offices | Costly, thick |
| More noise | Less noise |

| Category | Rated for |
|---|---|
| Cat 3 | 10 Mbps, telephone |
| Cat 5e | 1 Gbps |
| Cat 6 | 1 Gbps to 100 m, **10 Gbps only to about 55 m** |
| Cat 6a | **10 Gbps to 100 m** |

One cable from switch to computer can be at most **100 m**. Two computers on the same switch can have 100 + 100 = **200 m** of cable between them, because the switch sends a fresh signal.

**Straight and crossover cable:** computer to switch = **straight**. Same kind of devices, such as **computer to computer** = **crossover**. New devices adjust by themselves (auto-MDIX).

![A straight cable joins a computer and a switch. A crossover cable joins two computers.](img/straight-crossover.svg)

> Q: The cable goes near big motors in a factory. UTP or STP?
>
> **STP**, because it has a shield. (Fibre is the best of all.)

> Q: The office needs 10 Gbps at 90 m. Cat 6 or Cat 6a?
>
> **Cat 6a.** Cat 6 gives 10 Gbps only to about 55 m.

> Q: Two old computers are joined directly, without a switch. Which cable?
>
> **Crossover.**

## Coaxial cable

![From the centre: copper core, insulation, metal braid, plastic cover.](img/coaxial.svg)

From centre to outside: **copper core → insulation → metal braid (shield) → plastic cover**. The **core carries the signal**. The braid is the shield and the second conductor.

- Used for cable TV (**RG-59**). Connector: **BNC**.
- **75 ohm** for cable TV. **50 ohm** for old Ethernet (RG-58 thin, RG-11 or RG-8 thick).
- Better than UTP against noise, but not fully safe.

> Q: Which part of the coaxial cable stops noise?
>
> The **metal braid** (shield).

## Optical fibre

**Problem:** Ravi looks into a bent fibre and still sees the light at the other end. Why does the light not come out at the bend?

![Light hits the edge of the core again and again and stays inside.](img/fibre-tir.svg)

![Single-mode has one path. Step-index has many sharp paths. Graded-index has smooth curved paths.](img/fibre-modes.svg)

Carries **light**. The light stays inside the **core** by **total internal reflection**. For this, the **core must be denser** (higher refractive index) than the **cladding**.

- Light source: **LED** or **laser**. Receiver: **photodiode**.

| Mode | Core | Use |
|---|---|---|
| **Single-mode** | Very thin (8–10 µm), one path, laser | **Longest distance** |
| **Multimode step-index** | Wide, same density everywhere | Short distance, more distortion |
| **Multimode graded-index** | Density highest at the centre, less at the edge | Less distortion than step-index |

| Good points | Bad points |
|---|---|
| Highest bandwidth | Costly |
| Lowest attenuation (repeater about every 50 km) | Needs skill to install and join |
| **No effect of electrical noise** | Light goes one way, so two-way needs **two fibres** |
| Light, no rust, hard to tap | |

> **Past paper (TRE 1):** Best medium where there is **electrical interference** = **optical fibre**.
>
> **Past paper (TRE 2):** Highest speed = **optical fibre**.

> **Exam trap:** Fibre is "fast" because it carries **more bits per second**. The signal itself moves at about the same speed as in copper.

> Q: The cladding is made denser than the core. What happens?
>
> Total internal reflection stops, so the **light escapes**.

> Q: A cable must go under the sea for 1,000 km. Which fibre?
>
> **Single-mode**, with a laser.

## Wireless media

![Radio, microwave, infrared, light, ultraviolet, X-ray and gamma, from low to high frequency.](img/spectrum.svg)

![Radio goes in all directions. Microwave goes from dish to dish. Infrared is stopped by a wall.](img/radio-walls.svg)

| | Radio | Microwave | Infrared |
|---|---|---|---|
| Range | 3 kHz – 1 GHz | 1 – 300 GHz | 300 GHz – 400 THz |
| Direction | **All directions** (omnidirectional) | **One direction**, line of sight | Short range, line of sight |
| Walls | Passes through | High ones cannot pass | **Cannot pass** |
| Use | AM/FM radio, TV | Satellite, mobile, Wi-Fi | **TV remote** |

Frequency order: **radio < microwave < infrared < visible light < ultraviolet < X-ray < gamma**.

- **Microwave** uses a **parabolic dish** or **horn** antenna. Towers must be tall because the Earth is curved.
- **Infrared** does not work well in sunlight. As it cannot cross walls, your remote does not change the neighbour's TV.

> **Past paper (TRE 2):** Wireless signals can use radio waves, microwaves and infrared → **More than one of the above**.

### How radio waves travel

![Ground waves follow the Earth, sky waves bounce from the ionosphere, and line-of-sight waves go straight.](img/propagation.svg)

- **Ground propagation:** near the ground, low frequency.
- **Sky propagation:** goes up and **reflects from the ionosphere**. Long distance with low power.
- **Line-of-sight:** straight from antenna to antenna, very high frequency.

> Q: A radio station in another country is heard at night. Which propagation?
>
> **Sky** propagation.

### Satellites

![LEO is the nearest, MEO is in the middle and GEO is the farthest.](img/satellites.svg)

| Orbit | Height | Example |
|---|---|---|
| **LEO** | About 500–2,000 km | **Starlink** |
| **MEO** | About 20,000 km | **GPS** |
| **GEO** | About **36,000 km** | DTH television |

A **GEO** satellite turns with the Earth in 24 hours, so it looks fixed. **Three** GEO satellites cover almost the whole Earth, but not the poles well. Delay up and down = 72,000 km ÷ (3 × 10^8 m/s) = **240 ms**.

**Other media:** **Li-Fi** uses LED light. **Free-space optics** uses laser in open air. **Power-line communication** uses electric wires.

> Q: You press the TV remote in the next room and the TV does not change. Why?
>
> Infrared **cannot pass through walls**.

> Q: Why does a microwave tower stand on a hill?
>
> It needs a clear **line of sight**.

> Q: Your dish antenna never turns. Why?
>
> A **GEO** satellite turns with the Earth, so it looks fixed.

> Q: Which has less delay: LEO or GEO?
>
> **LEO**, because it is nearer.

## Network devices

| Device | OSI layer | Uses | Main job |
|---|---|---|---|
| **Repeater** | 1 Physical | Signal | Makes a weak signal **fresh** |
| **Hub** | 1 Physical | Signal | Sends to **all** ports |
| **Bridge** | 2 Data link | MAC address | Joins two LAN segments |
| **Switch** | 2 Data link | MAC address | Sends only to the **right port** |
| **Router** | 3 Network | **IP address** | Joins **different networks** |
| **Gateway** | Up to 7 | Everything | Joins networks with **different protocols** |

![Hub and repeater are in layer 1, switch and bridge in layer 2, router in layer 3, gateway in the higher layers.](img/device-layers.svg)

### NIC (network card)

Connects a computer to the network. It changes bits to signals, makes frames and has a **48-bit MAC address**. First 24 bits = **maker of the card (OUI, given by IEEE)**. A Wi-Fi card has its own MAC address too.

> Q: A laptop has Wi-Fi and a cable port. How many MAC addresses?
>
> **Two.** Each card has its own.

### Modem

![Digital from the computer becomes analog on the telephone line, and digital again at the other end.](img/modem.svg)

**Mo**dulator + **dem**odulator. Changes **digital to analog** and back, to use a telephone line. A 56K modem = **56 kilobits** per second.

- **DSL modem:** data on the telephone line, above the voice frequencies. You can talk at the same time.
- **Cable modem:** uses the cable TV line, which neighbours share.

> Q: What does "demodulate" do?
>
> It changes **analog back to digital**.

### Repeater

![The amplifier makes a bigger signal with bigger noise. The repeater gives a clean signal.](img/repeater-amplifier.svg)

A repeater **rebuilds the bits**. An **amplifier** makes everything stronger, **noise also**. A repeater cannot filter frames, choose routes or join different protocols.

> Q: Digital signal is weak and noisy. Amplifier or repeater?
>
> **Repeater.** It makes the bits again, without the noise.

### Hub

- **Passive hub:** only joins wires, no power.
- **Active hub:** also makes the signal fresh (a multiport repeater).
- **Intelligent hub:** can also be managed and watched.

### Bridge and switch

**Problem:** in the lab, Ravi sends a file to Meena. With a hub, all 30 computers get it. How does a switch send it only to Meena?

![The hub sends the frame to all. The switch sends it only to C.](img/hub-switch.svg)

Both **learn** from the **source** MAC address and forward by the **destination** MAC address.

1. Note the source address and port in the table.
2. Destination in the table on another port → send only there (**forward**).
3. Destination on the same port it came from → drop (**filter**).
4. Destination not in the table, or broadcast → send to all other ports (**flood**).

A **transparent bridge** is one the computers do not know about. Nothing needs to be set on them. A bridge does **not change** the MAC addresses. In a **source-routing bridge** (Token Ring), the sending computer writes the path in the frame.

| Switch method | How |
|---|---|
| **Store-and-forward** | Takes the full frame, checks for errors, then sends |
| **Cut-through** | Sends as soon as it reads the destination address. Faster, but bad frames also pass |
| **Fragment-free** | Waits for the first 64 bytes |

A **Layer-3 switch** can also route between VLANs and subnets using IP addresses.

> **Past paper (TRE 3):** Many computers in the same LAN, each on its own port = **switch**.

> Q: A frame comes on port 2 for a computer that is also on port 2. What does the switch do?
>
> It **drops** the frame (filter).

> Q: Which switching method never passes a frame with an error?
>
> **Store-and-forward.**

### Router

![The MAC addresses change on all three links. The IP addresses stay the same.](img/router-hops.svg)

Chooses the next hop using the **destination IP address** and its **routing table**. On the way:

- The **IP addresses stay the same** (if there is no NAT).
- The **MAC addresses change** at every hop.
- TTL goes down by 1.
- It does **not** pass broadcasts (255.255.255.255) to other networks.

**Default gateway** = the IP address of the router on your own network. Packets for outside go there.

> **Past paper (TRE 3):** The **primary** job of a router is **to connect multiple networks together**. Filtering is the main job of a firewall.

> Q: A packet passes 3 routers. How many times does its MAC address pair change?
>
> **3 times.** There are 4 links, so 4 different pairs.

> Q: TTL is 64 and the packet passes 3 routers. What is the TTL now?
>
> **61.**

### Other devices

![One box at home has a router, a switch, an access point, NAT and DHCP inside.](img/home-router.svg)

- **Gateway** = **protocol converter**. In old Internet documents, a router was also called a gateway.
- **Brouter** = bridge + router. Routes what it can, bridges the rest.
- **Access point** = joins Wi-Fi devices to the wired LAN.
- **Home Wi-Fi router** = router + switch + access point (+ NAT, DHCP, firewall).
- **Media converter** = copper to fibre. **Load balancer** = shares requests among servers. **Multiplexer** = many signals on one link.

> Q: Put the layer: switch, router, hub.
>
> Switch = **2**, router = **3**, hub = **1**.

> Q: The office uses two completely different protocols. Which device joins them?
>
> A **gateway** (protocol converter).

## Collision domain and broadcast domain

- **Collision domain:** area where two signals can hit each other.
- **Broadcast domain:** area that a broadcast reaches.

| Device | Collision domains | Broadcast domains |
|---|---|---|
| Hub, repeater | All ports = **1** | 1 |
| Switch, bridge | **One for each port** | 1 (unless VLANs) |
| Router | One for each port | **One for each port** |

**Example 1:** 3 hubs joined to one switch → **3 collision domains, 1 broadcast domain**.

**Example 2:** A router joins a switch (5 computers + 1 hub) on one side and a hub on the other. Switch side: 5 + 1 (hub) + 1 (router link) = 7. Other side = 1. Total **8 collision, 2 broadcast domains**.

![A router joins a switch with five computers and a hub, and another hub with two computers.](img/collision-domains.svg)

**Hub vs switch speed:** 10 computers on a 100 Mbps hub get about 10 Mbps each. On a switch each can get up to 100 Mbps. A switch is also **safer**, because others do not see your frames.

> Q: 8 computers on one hub. Find the collision and broadcast domains. And with a switch?
>
> Hub: **1 and 1**. Switch: **8 and 1**.

> Q: Which device breaks broadcast domains?
>
> The **router** (or VLANs on a switch).

## Quick revision

- Twisting reduces noise. RJ-45 has 8 pins. Cable limit 100 m.
- Fibre: core denser than cladding, total internal reflection, no electrical noise, fastest.
- Radio = all directions. Microwave = line of sight. Infrared = cannot cross walls.
- Repeater and hub = layer 1. Bridge and switch = layer 2 (MAC). Router = layer 3 (IP). Gateway = different protocols.
- A switch breaks collision domains. A **router breaks broadcast domains**.
- First 24 bits of a MAC address = maker.
