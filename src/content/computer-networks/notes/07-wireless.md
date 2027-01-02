# Wireless & mobile networks

## Wi-Fi (IEEE 802.11)

A wireless LAN. Access method: **CSMA/CA**. Bands: **2.4 GHz, 5 GHz and 6 GHz** (free bands, no licence needed).

| Standard | Name | Band | Maximum speed |
|---|---|---|---|
| **802.11b** | | 2.4 GHz | **11 Mbps** |
| **802.11a** | | **5 GHz** | 54 Mbps |
| **802.11g** | | **2.4 GHz** | 54 Mbps |
| **802.11n** | **Wi-Fi 4** | 2.4 and 5 GHz | 600 Mbps |
| **802.11ac** | **Wi-Fi 5** | 5 GHz | About 6.9 Gbps |
| **802.11ax** | **Wi-Fi 6 / 6E** | 2.4, 5 (6E: also 6 GHz) | About 9.6 Gbps |
| **802.11be** | **Wi-Fi 7** | 2.4, 5, 6 GHz | About 46 Gbps |

2.4 GHz goes farther. 5 GHz is faster but has shorter range.

- **SSID** = name of the Wi-Fi network, up to **32 bytes**. **BSSID** = MAC address of the access point.
- **BSS** (Basic Service Set) = stations in one area, usually with one **access point (AP)**.
- **Ad hoc mode (IBSS)** = devices talk directly, **without an access point**.
- **ESS** (Extended Service Set) = **two or more BSSs** joined through a distribution system (usually a wired LAN).

Wi-Fi security (WEP, WPA, WPA2, WPA3) is in the security topic.

## Bluetooth

Short range, low power, **2.4 GHz**. First standard: **IEEE 802.15.1**. Uses **frequency hopping (FHSS)**: 1,600 hops per second, so each slot = 1 ÷ 1,600 = **625 µs**.

- **Piconet:** 1 primary (master) + at most **7 active** secondaries = 8 devices.
- **Scatternet:** two or more piconets joined by a shared device.

| Class | Power | Range |
|---|---|---|
| 1 | 100 mW | About 100 m |
| **2** | 2.5 mW | About **10 m** |
| 3 | 1 mW | About 1 m |

| Version | Speed |
|---|---|
| 1.x | 1 Mbps (about 723 kbps for the user) |
| **2.0 + EDR** | **3 Mbps** |
| 3.0 + HS | 24 Mbps (by using a Wi-Fi radio) |
| **4.0** | Adds **Bluetooth Low Energy (BLE)**, 1 Mbps |
| **5.0** | BLE **2 Mbps**, or about 4 times the range |

BLE also works in **2.4 GHz** (40 channels). It saves battery in watches and sensors.

> **Past paper (TRE 3):** Maximum data rate of **Bluetooth LE in version 5.0 = 2 Mbps**. Short-range, low-power PAN technology used in IoT = **Bluetooth**.

## Zigbee, NFC, infrared and others

| Technology | Facts |
|---|---|
| **Zigbee** | **IEEE 802.15.4**. Low speed (250 kbps), very low power, **mesh**. Smart homes and sensors |
| **NFC** | 13.56 MHz, a **few centimetres**. Tap to pay. Needs **no line of sight** |
| **RFID** | Radio tags for goods, cards, FASTag |
| **IrDA (infrared)** | Needs **line of sight**, about 1 m. Bluetooth replaced it |
| **WiMAX** | **IEEE 802.16**, city-wide. Worldwide Interoperability for Microwave Access |

**Zigbee devices:** **coordinator** (starts the network, **only one**), **router** (passes messages), **end device** (mostly sleeps).

### Sensor networks and IoT

- **Wireless sensor network (WSN):** many small, cheap, battery nodes. They send data hop by hop to a **sink** (base station).
- **LPWAN** = long range (kilometres), very low power, few bytes: **LoRaWAN, NB-IoT, Sigfox**. Good for farms. Zigbee is **not** LPWAN, as its range is short.

## Cellular networks

The area is divided into **cells**. Each cell has a **base station**. Base stations connect to the **MSC (Mobile Switching Centre)**, which sets up calls, keeps billing records and joins to the telephone network. In GSM the base station is the **BTS** and its controller is the **BSC**.

- **Frequency reuse:** the same channels are used again in far cells. 840 channels with reuse factor 7 → 840 ÷ 7 = **120 channels per cell**.
- **Handoff (handover):** a call moves from one cell to another.
  - **Hard handoff:** break first, then connect.
  - **Soft handoff:** connect first, then break (CDMA).
- **Roaming:** using another operator's network.

### Generations

| | Time | Technology | Access | Main use |
|---|---|---|---|---|
| **1G** | 1980s | **AMPS**, **analog** | FDMA | Voice only, **no SMS** |
| **2G** | 1991 | **GSM**, IS-95, **digital** | TDMA, CDMA | Voice, **SMS** |
| 2.5G | 2000 | **GPRS** | Packet data | Slow Internet |
| 2.75G | 2003 | **EDGE** | | Faster data |
| **3G** | 2001 | **UMTS**, CDMA2000, HSPA | **W-CDMA** | Video call, mobile Internet |
| **4G** | 2009 | **LTE** | **OFDMA** | Fast, **all-IP** |
| **5G** | 2019 | **NR** (New Radio) | OFDMA | Very fast, very low delay, IoT |

### 2G and 2.5G

- **GSM:** carrier of **200 kHz** with **8 time slots** (TDMA + FDMA). Uses a SIM.
- **CDMA (IS-95):** all users share **1.25 MHz** at the same time with different codes.
- **GPRS** is **packet-switched**, "always on". You pay for **data**, not for minutes.
- **SMS** = 140 bytes = 1,120 bits → 1,120 ÷ 7 = **160 characters**. For Hindi (16-bit) it is 70.

### 4G

- **LTE = Long Term Evolution.** Everything is IP packets. No circuit switching.
- **VoLTE = Voice over LTE:** the call goes as IP packets.
- Uses **OFDMA** for download, **SC-FDMA** for upload, and **MIMO** (many antennas).

### 5G

| Use | Meaning |
|---|---|
| **eMBB** | Very fast broadband |
| **URLLC** | Very low delay, very reliable (remote surgery, factory) |
| **mMTC** | A huge number of IoT devices |

Bands: below 6 GHz, and **millimetre wave** (very fast, but short range and blocked by walls). So many **small cells** are needed. **Network slicing** makes many virtual networks on one 5G network.

## Wireless local loop and satellites

- **WLL (Wireless Local Loop):** joins a home to the telephone exchange by **radio, not copper wire**.
- **GPS = MEO**, **Starlink = LEO**, **DTH TV = GEO**.

## Quick revision

- Wi-Fi 802.11, Bluetooth 802.15.1, Zigbee 802.15.4, WiMAX 802.16.
- 802.11a = 5 GHz. 802.11b and g = 2.4 GHz. Wi-Fi 6 = 802.11**ax**.
- Piconet = 1 + 7. Bluetooth slot = 625 µs.
- 1G analog, 2G digital + SMS, 3G UMTS (W-CDMA), 4G LTE (all-IP, OFDMA), 5G NR.
- GSM = 200 kHz, 8 slots. SMS = 160 characters.
- MSC controls base stations. Moving between cells = handoff.
