# Data communication & physical layer

The **physical layer** sends **bits** as signals. This topic explains signals, speed, encoding, modulation, multiplexing and switching.

## Signals

| Analog | Digital |
|---|---|
| Changes smoothly, can have any value | Jumps between fixed levels (0 and 1) |
| Human voice, old radio | Computer data |
| Noise harms it more | Noise harms it less |

Data communication mostly uses **periodic analog** signals and **non-periodic digital** signals. A square wave is made of many sine waves added together (**Fourier analysis**).

### Parts of a sine wave

- **Amplitude:** height of the wave.
- **Period (T):** time for one cycle.
- **Frequency (f):** cycles per second, in hertz. **f = 1 ÷ T**. No change = zero frequency. Instant change = infinite frequency.
- **Phase:** starting position of the wave.
- **Wavelength** = speed ÷ frequency.
- **Bandwidth of a signal** = highest frequency − lowest frequency.

**Examples**

- T = 50 µs → f = 1 ÷ (50 × 10^-6) = **20 kHz**.
- Wi-Fi at 2.4 GHz → wavelength = (3 × 10^8) ÷ (2.4 × 10^9) = **0.125 m**.
- Waves of 3, 5, 9 and 12 kHz → bandwidth = 12 − 3 = **9 kHz**.

In the **frequency domain**, one sine wave is a single spike. Its height is the peak amplitude.

## Bit rate and baud rate

- **Bit rate:** bits sent per second (bps).
- **Baud rate:** signal changes (symbols) per second.
- **Bit rate = baud rate × bits per symbol.**
- With **L** levels, bits per symbol = **log2 L**. 8 levels = 3 bits. 9 levels need 4 bits in practice.
- **Bit interval** = 1 ÷ bit rate. At 4 Mbps it is 0.25 µs.

**Example:** 36 kbps with 6 bits per symbol → 36,000 ÷ 6 = **6,000 baud**.

> **Exam trap:** For network speed, 1 kbps = **1000** bps and 1 Mbps = **10^6** bps (not 1024). Also, 1 byte = 8 bits. A 5 MB file on a 20 Mbps link takes 40 ÷ 20 = **2 s**.

> **Exam trap:** Baud rate is **not always smaller** than bit rate. In Manchester encoding, the baud rate can be **twice** the bit rate.

## Problems while sending

| Problem | Meaning | Cure |
|---|---|---|
| **Attenuation** | Signal becomes weak | **Amplifier** (analog), **repeater** (digital) |
| **Distortion** | Signal changes shape, because different frequencies travel at different speeds | Equalizer |
| **Noise** | Unwanted signal is added | Shielding, fibre |

**Types of noise:** **thermal** (movement of electrons in wire), **induced** (motors, appliances), **crosstalk** (one wire disturbs the next), **impulse** (sudden spike, such as lightning), **intermodulation** (signals of different frequencies mix).

### Decibel and SNR

- **dB = 10 log10 (P2 ÷ P1).** Negative = loss, positive = gain. dB values of many stages are simply **added**.
- **SNR** = signal power ÷ noise power. **SNR in dB = 10 log10 (SNR).**

**Examples:** 100 mW falls to 1 mW → 10 log10 (1/100) = **−20 dB**. Signal 10 mW, noise 1 µW → SNR = 10,000 = **40 dB**.

## Maximum data rate

| Formula | For | Rule |
|---|---|---|
| **Nyquist** | Channel **without noise** | Bit rate = **2 × B × log2 L** |
| **Shannon** | Channel **with noise** | Capacity = **B × log2 (1 + SNR)** |

In Shannon, SNR is the **plain ratio**, not dB. If SNR is almost 0, the capacity is almost 0.

**Examples**

- Nyquist: B = 4 kHz, L = 8 → 2 × 4000 × 3 = **24 kbps**.
- Shannon: B = 2 MHz, SNR = 255 → 2 × 10^6 × log2 256 = **16 Mbps**.
- Both together: B = 500 kHz, SNR = 255. Shannon limit = 4 Mbps. Choose 3 Mbps. Nyquist: 3 × 10^6 = 2 × 500,000 × log2 L → log2 L = 3 → **8 levels**.

## Delay

**Total delay = transmission + propagation + queuing + processing**

| Delay | Formula | Depends on |
|---|---|---|
| **Transmission** | Packet size ÷ data rate | Size and bandwidth |
| **Propagation** | Distance ÷ signal speed | Distance only, **not** packet size |
| Queuing | Waiting in the router | Traffic |
| Processing | Checking the header | Router speed |

Signal speed is about **2 × 10^8 m/s** in copper and fibre, and **3 × 10^8 m/s** in vacuum.

**Example:** 1,250 bytes, 10 Mbps, 3,000 km, 2 ms queue. Transmission = 10,000 ÷ 10^7 = 1 ms. Propagation = 3 × 10^6 ÷ (2 × 10^8) = 15 ms. Total = 1 + 15 + 2 = **18 ms**.

**Compression** makes the file smaller, so it takes less time. **Lossless** (ZIP, PNG; methods Huffman, LZW) gives the exact file back. **Lossy** (JPEG, MP3) loses a little quality.

## Changing one form to another

| From → To | Method |
|---|---|
| Digital → digital | **Line coding**, block coding, scrambling |
| Analog → digital | **PCM**, delta modulation |
| Digital → analog | **ASK, FSK, PSK, QAM** |
| Analog → analog | **AM, FM, PM** |

### Line coding

| Code | Idea |
|---|---|
| **NRZ-L** | Level shows the bit |
| **NRZ-I** | A change means 1, no change means 0 |
| **RZ** | **Three** levels: +, −, 0. Returns to zero in the middle of each bit |
| **Manchester** | Always a change in the **middle** of the bit. The direction of change shows 0 or 1. Used in old 10 Mbps Ethernet |
| **Differential Manchester** | Change in the middle is for clock. A change at the **start** means 0, no change means 1. Used in Token Ring |
| **Bipolar AMI** | 0 = zero volt. 1s are + and − by turns |
| **Pseudoternary** | Opposite of AMI: 1 = zero volt, 0s take turns |

A long run of the same bit in NRZ causes two problems: **loss of synchronisation** and **baseline wandering** (the receiver's average level drifts). Manchester solves both but needs more bandwidth.

- **Scrambling** (B8ZS, HDB3) replaces long runs of zeros.
- **Block coding 4B/5B:** 4 bits are sent as 5 bits. So 100 Mbps data needs 100 × 5 ÷ 4 = **125 Mbps** on the line.

### PCM (voice to digital)

Three steps: **sampling → quantising → encoding**.

- **Nyquist sampling rate** = 2 × highest frequency.
- n bits per sample give **2^n levels**. More levels mean less quantisation error, but it never becomes zero.
- Bit rate = sampling rate × bits per sample.

**Example:** telephone voice up to 4 kHz → 8,000 samples × 8 bits = **64 kbps**. Music up to 20 kHz with 16 bits → 40,000 × 16 = **640 kbps**.

### Modulation

**Modulation** means putting data on a high-frequency **carrier** wave. Reasons: smaller antenna, many signals can share the medium, and the signal travels farther.

| Name | What changes |
|---|---|
| **ASK** / AM | Amplitude |
| **FSK** / FM | Frequency |
| **PSK** / PM | Phase |
| **QAM** | Amplitude **and** phase |

- **QPSK** = 2 bits per symbol.
- **64-QAM** = 6 bits per symbol. 5 Mbaud gives 5 × 6 = **30 Mbps**.
- **AM** bandwidth = **2 × audio bandwidth**. 4 kHz audio needs 8 kHz.
- **Baseband:** digital signal sent directly, uses the whole channel (Ethernet). **Broadband:** signal is modulated, many channels share one cable (cable TV).

## Multiplexing

**Multiplexing** sends many signals on **one link**. A **MUX** joins them and a **DEMUX** separates them. A **link** is the physical path. A **channel** is the part of the link used by one pair.

| Type | Divides | Signal | Example |
|---|---|---|---|
| **FDM** | Frequency | Analog | Radio, cable TV, 1G phones |
| **WDM** | Wavelength of light | Analog | **Optical fibre** (uses a prism idea; DWDM packs more) |
| **TDM** | Time | **Digital** | T-1 telephone line |
| **CDM** | Code | Digital | CDMA phones |

**FDM with guard bands:** 4 channels of 4 kHz and 3 gaps of 1 kHz → 16 + 3 = **19 kHz**. Gaps are always one less than the channels.

### TDM

- **Synchronous TDM:** every input has a **fixed slot**. An empty slot is wasted.
- **Statistical TDM:** slots are given **only when needed**. So each slot must carry an address.
- One full round of slots makes a **frame**.
- Link rate = n × input rate. Output slot is n times **shorter**. Three inputs of 1 kbps with 1 bit each: slot = 1 ms ÷ 3 = **0.33 ms**.
- **Pulse stuffing:** adds dummy bits to a slower input so that rates match.

**T-1 line:** 24 voice channels × 8 bits + 1 framing bit = 193 bits. 193 × 8,000 = **1.544 Mbps**. (**E-1** is 2.048 Mbps with 32 channels.)

**Example with a framing bit:** 4 sources of 64 kbps, 8 bits each per frame + 1 bit. Frames = 8,000 per second. Rate = 33 × 8,000 = **264 kbps**.

> **Past paper (TRE 2):** In TDM, time slots are grouped into **frames**.

### Spread spectrum

It uses **more** bandwidth than needed, to fight noise and spying.

- **FHSS:** the carrier keeps **hopping** to new frequencies. Used in **Bluetooth**.
- **DSSS:** each bit is replaced by a chip code. Used in **802.11b**.
- **CDMA:** all stations send together on the same band. Each has its own **orthogonal code** (Walsh code), so the receiver can pick out one.

**Inverse multiplexing** is the opposite idea: **one** connection is spread over **many** paths to get more speed.

## Switching

| | Circuit | Message | Packet |
|---|---|---|---|
| Path | **Dedicated**, reserved | No fixed path | No dedicated path |
| Unit | Continuous stream | Whole message | Small packets |
| Store-and-forward | No | **Yes** | **Yes** |
| Example | Landline telephone | Telegram | **Internet** |
| Weak point | Wastes the line in silence | Slow, needs big storage | Delay can change, packets may be lost |

**Circuit switching has 3 phases:** setup → data transfer → teardown. Resources are reserved in setup and freed in teardown.

**Example:** 1 Mbps link, each user needs 100 kbps → circuit switching supports only **10 users**. Packet switching supports more, because users are not active all the time.

### Two kinds of packet switching

| | Datagram | Virtual circuit |
|---|---|---|
| Setup | No | **Yes** |
| Address in packet | Full destination address | Short **VC number** (DLCI in Frame Relay, VPI/VCI in ATM) |
| Route | Each packet may go a different way | All packets follow **one path** |
| Order | May change | Stays the same |
| Example | Internet (IP) | **X.25, Frame Relay, ATM** |

- **ATM cell** = **53 bytes** = 5 header + 48 data.
- **Store-and-forward delay** = number of links × (packet size ÷ rate). 8,000 bits over 3 links of 2 Mbps = 3 × 4 = **12 ms**.
- **Crossbar switch** needs n × m crosspoints. 20 × 30 = **600**.

## Quick revision

- f = 1 ÷ T. Bit rate = baud × bits per symbol.
- Nyquist (no noise) = 2B log2 L. Shannon (noise) = B log2 (1 + SNR).
- Propagation delay does **not** depend on packet size.
- ASK, FSK, PSK, QAM = digital to analog. PCM = analog to digital.
- FDM and WDM are analog. TDM is digital. Slots make a frame.
- T-1 = 1.544 Mbps. ATM cell = 53 bytes.
- Telephone = circuit, telegram = message, Internet = packet.
