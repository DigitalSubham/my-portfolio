# Data communication & physical layer

**Our story.** The cables are in place. But a cable does not know what "A" or "5" is. It can carry only electricity or light. So how does Ravi's message become a signal, and how fast can it go?

The **physical layer** sends **bits** as signals. This topic explains signals, speed, encoding, modulation, multiplexing and switching.

## Signals

![An analog signal changes smoothly. A digital signal jumps between two levels.](img/analog-digital.svg)

| Analog | Digital |
|---|---|
| Changes smoothly, can have any value | Jumps between fixed levels (0 and 1) |
| Human voice, old radio | Computer data |
| Noise harms it more | Noise harms it less |

Data communication mostly uses **periodic analog** signals and **non-periodic digital** signals. A square wave is made of many sine waves added together (**Fourier analysis**).

### Parts of a sine wave

![Amplitude is the height. Period is the time for one full cycle.](img/sine-parts.svg)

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

> Q: Ravi speaks into a microphone. Is his voice analog or digital?
>
> **Analog.**

> Q: Period = 1 ms. Find the frequency.
>
> 1 ÷ 0.001 = **1000 Hz = 1 kHz**.

> Q: A signal has waves of 100, 300 and 900 Hz. Find its bandwidth.
>
> 900 − 100 = **800 Hz**.

## Bit rate and baud rate

**Problem:** one auto can carry 1 child or 4 children in each trip. The trips are the same, but more children reach school. Signals also work like this.

![The signal has four levels, so each of the five symbols carries two bits.](img/bit-baud.svg)

- **Bit rate:** bits sent per second (bps).
- **Baud rate:** signal changes (symbols) per second.
- **Bit rate = baud rate × bits per symbol.**
- With **L** levels, bits per symbol = **log2 L**. 8 levels = 3 bits. 9 levels need 4 bits in practice.
- **Bit interval** = 1 ÷ bit rate. At 4 Mbps it is 0.25 µs.

**Example:** 36 kbps with 6 bits per symbol → 36,000 ÷ 6 = **6,000 baud**.

> **Exam trap:** For network speed, 1 kbps = **1000** bps and 1 Mbps = **10^6** bps (not 1024). Also, 1 byte = 8 bits. A 5 MB file on a 20 Mbps link takes 40 ÷ 20 = **2 s**.

> **Exam trap:** Baud rate is **not always smaller** than bit rate. In Manchester encoding, the baud rate can be **twice** the bit rate.

> Q: 1000 baud and 16 levels. Find the bit rate.
>
> log2 16 = 4. 1000 × 4 = **4000 bps**.

> Q: How long does a 10 MB file take on a 40 Mbps link?
>
> 10 × 8 = 80 Mb. 80 ÷ 40 = **2 s**.

## Problems while sending

![Attenuation: the signal gets weak. Distortion: it changes shape. Noise: an unwanted signal is added.](img/signal-problems.svg)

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

> Q: On the phone you hear another person's call in the background. Which noise?
>
> **Crosstalk.**

> Q: Lightning makes a sudden spike on the line. Which noise?
>
> **Impulse** noise.

> Q: A signal becomes 10 times weaker. What is the loss in dB? And if 1000 times weaker?
>
> **−10 dB** and **−30 dB**.

> Q: A line has −3 dB, then an amplifier of +7 dB, then −2 dB. Find the total.
>
> −3 + 7 − 2 = **+2 dB**.

## Maximum data rate

![No noise: use Nyquist, 2 × B × log2 L. With noise: use Shannon, B × log2 (1 + SNR).](img/nyquist-shannon.svg)

| Formula | For | Rule |
|---|---|---|
| **Nyquist** | Channel **without noise** | Bit rate = **2 × B × log2 L** |
| **Shannon** | Channel **with noise** | Capacity = **B × log2 (1 + SNR)** |

In Shannon, SNR is the **plain ratio**, not dB. If SNR is almost 0, the capacity is almost 0.

**Examples**

- Nyquist: B = 4 kHz, L = 8 → 2 × 4000 × 3 = **24 kbps**.
- Shannon: B = 2 MHz, SNR = 255 → 2 × 10^6 × log2 256 = **16 Mbps**.
- Both together: B = 500 kHz, SNR = 255. Shannon limit = 4 Mbps. Choose 3 Mbps. Nyquist: 3 × 10^6 = 2 × 500,000 × log2 L → log2 L = 3 → **8 levels**.

> Q: Noiseless channel, 3 kHz, 2 levels. Find the maximum bit rate.
>
> 2 × 3000 × 1 = **6000 bps**.

> Q: B = 1 MHz, SNR = 63. Find the capacity.
>
> 10^6 × log2 64 = **6 Mbps**.

## Delay

**Problem:** a train has 100 coaches. Coming out of the station takes some time, and reaching the next city takes some time. A packet also has these two times.

![Sending 1 ms, travelling 15 ms and waiting 2 ms make 18 ms.](img/delay-parts.svg)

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

> Q: The packet becomes twice as big. Which delay becomes double?
>
> Only the **transmission** delay.

> Q: The link becomes 10 times faster in bps. Does the propagation delay change?
>
> **No.** It depends on distance and signal speed.

## Changing one form to another

| From → To | Method |
|---|---|
| Digital → digital | **Line coding**, block coding, scrambling |
| Analog → digital | **PCM**, delta modulation |
| Digital → analog | **ASK, FSK, PSK, QAM** |
| Analog → analog | **AM, FM, PM** |

### Line coding

![The bits 0 1 0 0 1 1 1 0 drawn in NRZ-L, NRZ-I, Manchester, differential Manchester and AMI.](img/line-codes.svg)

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

> Q: The data is 0000 0000. What is the problem with NRZ?
>
> The line never changes, so the receiver **loses synchronisation**.

> Q: Which code always changes in the middle of a bit?
>
> **Manchester** (and differential Manchester).

> Q: 4B/5B coding and data of 80 Mbps. What is the rate on the line?
>
> 80 × 5 ÷ 4 = **100 Mbps**.

### PCM (voice to digital)

![First measure the wave often, then take the nearest level, then write it in bits.](img/pcm-steps.svg)

Three steps: **sampling → quantising → encoding**.

- **Nyquist sampling rate** = 2 × highest frequency.
- n bits per sample give **2^n levels**. More levels mean less quantisation error, but it never becomes zero.
- Bit rate = sampling rate × bits per sample.

**Example:** telephone voice up to 4 kHz → 8,000 samples × 8 bits = **64 kbps**. Music up to 20 kHz with 16 bits → 40,000 × 16 = **640 kbps**.

> Q: The highest frequency is 10 kHz. Find the sampling rate.
>
> 2 × 10 = **20,000 samples per second**.

> Q: We need 200 levels. How many bits per sample?
>
> 2^7 = 128 is small, 2^8 = 256 is enough: **8 bits**.

### Modulation

![For the bits 1 0 1 1 0, ASK changes height, FSK changes speed and PSK changes the starting point.](img/modulation.svg)

![QPSK has 4 points and 2 bits per symbol. 16-QAM has 16 points and 4 bits per symbol.](img/constellation.svg)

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

> Q: Which method is used: (1) computer data on a radio wave, (2) voice into a computer?
>
> (1) Digital to analog: **ASK, FSK, PSK or QAM**. (2) Analog to digital: **PCM**.

> Q: 1,000 baud with 256-QAM. Find the bit rate.
>
> log2 256 = 8. 1,000 × 8 = **8,000 bps**.

> Q: Amplitude and phase both change. Which modulation?
>
> **QAM.**

## Multiplexing

**Problem:** fifty families need TV, but only one cable comes to the street. How can it carry 200 channels?

**Multiplexing** sends many signals on **one link**. A **MUX** joins them and a **DEMUX** separates them. A **link** is the physical path. A **channel** is the part of the link used by one pair.

| Type | Divides | Signal | Example |
|---|---|---|---|
| **FDM** | Frequency | Analog | Radio, cable TV, 1G phones |
| **WDM** | Wavelength of light | Analog | **Optical fibre** (uses a prism idea; DWDM packs more) |
| **TDM** | Time | **Digital** | T-1 telephone line |
| **CDM** | Code | Digital | CDMA phones |

![FDM gives each user a small band all the time. TDM gives each user the full band for a short time.](img/fdm-tdm.svg)

![Four 4 kHz channels and three 1 kHz gaps make 19 kHz.](img/guard-bands.svg)

**FDM with guard bands:** 4 channels of 4 kHz and 3 gaps of 1 kHz → 16 + 3 = **19 kHz**. Gaps are always one less than the channels.

### TDM

![Synchronous TDM has fixed slots and some are empty. Statistical TDM has no empty slot, but each slot has an address.](img/tdm-types.svg)

![One framing bit and 24 voices of 8 bits make a frame of 193 bits.](img/t1-frame.svg)

- **Synchronous TDM:** every input has a **fixed slot**. An empty slot is wasted.
- **Statistical TDM:** slots are given **only when needed**. So each slot must carry an address.
- One full round of slots makes a **frame**.
- Link rate = n × input rate. Output slot is n times **shorter**. Three inputs of 1 kbps with 1 bit each: slot = 1 ms ÷ 3 = **0.33 ms**.
- **Pulse stuffing:** adds dummy bits to a slower input so that rates match.

**T-1 line:** 24 voice channels × 8 bits + 1 framing bit = 193 bits. 193 × 8,000 = **1.544 Mbps**. (**E-1** is 2.048 Mbps with 32 channels.)

**Example with a framing bit:** 4 sources of 64 kbps, 8 bits each per frame + 1 bit. Frames = 8,000 per second. Rate = 33 × 8,000 = **264 kbps**.

> **Past paper (TRE 2):** In TDM, time slots are grouped into **frames**.

> Q: 10 inputs, but usually only 3 have data. Which TDM is better?
>
> **Statistical** TDM.

> Q: Why does each statistical slot need an address?
>
> The place of the slot no longer tells **whose data** it is.

### Spread spectrum

![The signal jumps to a new frequency in each time slot.](img/fhss.svg)

It uses **more** bandwidth than needed, to fight noise and spying.

- **FHSS:** the carrier keeps **hopping** to new frequencies. Used in **Bluetooth**.
- **DSSS:** each bit is replaced by a chip code. Used in **802.11b**.
- **CDMA:** all stations send together on the same band. Each has its own **orthogonal code** (Walsh code), so the receiver can pick out one.

**Inverse multiplexing** is the opposite idea: **one** connection is spread over **many** paths to get more speed.

> Q: 5 channels of 10 kHz with guard bands of 2 kHz. Find the total bandwidth.
>
> 50 + 4 × 2 = **58 kHz**.

> Q: Different colours of light in one fibre: which multiplexing?
>
> **WDM.**

> Q: Which spread spectrum does Bluetooth use?
>
> **FHSS** (frequency hopping).

## Switching

**Problem:** for a marriage, you can book the whole road, or your cars can go in the normal traffic. Telephone and Internet make these two different choices.

| | Circuit | Message | Packet |
|---|---|---|---|
| Path | **Dedicated**, reserved | No fixed path | No dedicated path |
| Unit | Continuous stream | Whole message | Small packets |
| Store-and-forward | No | **Yes** | **Yes** |
| Example | Landline telephone | Telegram | **Internet** |
| Weak point | Wastes the line in silence | Slow, needs big storage | Delay can change, packets may be lost |

![Circuit switching uses one booked path. Packet switching uses many paths.](img/circuit-packet.svg)

![Setup, transfer and teardown.](img/circuit-phases.svg)

**Circuit switching has 3 phases:** setup → data transfer → teardown. Resources are reserved in setup and freed in teardown.

**Example:** 1 Mbps link, each user needs 100 kbps → circuit switching supports only **10 users**. Packet switching supports more, because users are not active all the time.

### Two kinds of packet switching

![Datagrams can take different paths. In a virtual circuit all packets follow one path.](img/datagram-vc.svg)

![5 bytes of header and 48 bytes of data.](img/atm-cell.svg)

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

> Q: You are silent on a landline call. Can others use your circuit?
>
> **No.** It is reserved for you, so it is wasted.

> Q: 2 Mbps link, and each user needs 200 kbps. How many users with circuit switching?
>
> 2000 ÷ 200 = **10**.

> Q: Packets come in the wrong order. Datagram or virtual circuit?
>
> **Datagram.**

> Q: 4,000 bits go over 2 links of 1 Mbps with store-and-forward. Find the delay (only transmission).
>
> 2 × 4 ms = **8 ms**.

## Quick revision

- f = 1 ÷ T. Bit rate = baud × bits per symbol.
- Nyquist (no noise) = 2B log2 L. Shannon (noise) = B log2 (1 + SNR).
- Propagation delay does **not** depend on packet size.
- ASK, FSK, PSK, QAM = digital to analog. PCM = analog to digital.
- FDM and WDM are analog. TDM is digital. Slots make a frame.
- T-1 = 1.544 Mbps. ATM cell = 53 bytes.
- Telephone = circuit, telegram = message, Internet = packet.
