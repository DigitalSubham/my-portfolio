# Internet, Security & File Formats

This topic covers the basic words of the internet, how to stay safe, and common file types.

## Types of networks

A **network** is a group of connected computers that share data and devices.

| Network | Full form | Area |
|---|---|---|
| **PAN** | Personal Area Network | Around one person, such as Bluetooth |
| **LAN** | Local Area Network | Room, **building or campus** |
| **MAN** | Metropolitan Area Network | A city |
| **WAN** | Wide Area Network | Country or world |

Size order: PAN < LAN < MAN < WAN. The **internet** is the biggest WAN.

## Internet, intranet and extranet

| Word | Who can use it |
|---|---|
| **Internet** | Everyone. It is a network of networks |
| **Intranet** | Only the people **inside** one company |
| **Extranet** | The company + **selected outsiders**, such as suppliers |

**ARPANET** (1969) grew into the internet. Full form: **Advanced Research Projects Agency Network**. The US Department of Defense paid for it.

## Internet and WWW

- The **internet** is the network of computers and cables.
- The **World Wide Web (WWW)** is the web pages that we open **using** the internet. **Tim Berners-Lee** proposed it in 1989.

Email also uses the internet, but it is not the web.

| Word | Meaning | Examples |
|---|---|---|
| **Web browser** | Software that opens web pages | Chrome, Firefox, Safari, Edge, Opera |
| **Search engine** | Website that finds information | Google, **Bing**, Yahoo, DuckDuckGo |
| **Web server** | Computer that sends web pages | Apache, Nginx (server software) |
| **Website** | A group of web pages | Wikipedia |
| **Home page** | The first page of a website | |

> **Exam trap:** **Bing** is a search engine, not a browser. **Edge** is the browser.

## URL

URL = **Uniform Resource Locator**. It is the address of a web page.

`https://www.example.com/home.html`

| Part | Name |
|---|---|
| https | **Protocol** |
| www.example.com | **Domain name** |
| /home.html | Path of the page |

**Domain endings:** .com (commercial), .org (organisation), .edu (education), .gov (government), .in (India).

## DNS and addresses

**DNS** (Domain Name System) changes a **name into an IP address**. It is like the contact list of your phone: you choose a name, and it gives the number.

| Address | Size | Example |
|---|---|---|
| **IPv4** | **32 bits** (4 numbers from 0 to 255) | 192.168.1.10 |
| **IPv6** | **128 bits** | 2001:db8::1 |
| **MAC** | **48 bits** | 00:1A:2B:3C:4D:5E |

*How many times bigger is IPv6?* 2¹²⁸ ÷ 2³² = **2⁹⁶** times.

## Protocols and ports

A **protocol** is a set of rules for communication.

| Protocol | Work | Port |
|---|---|---|
| **HTTP** | Web pages | **80** |
| **HTTPS** | Safe (encrypted) web pages | **443** |
| **FTP** | File transfer | 21 (control), 20 (data) |
| **SMTP** | **Sending** email | **25** |
| **POP3** | **Receiving** email; downloads it | 110 |
| **IMAP** | **Receiving** email; keeps it on the server | 143 |
| DNS | Name to IP address | 53 |
| Telnet | Remote login, not safe | 23 |
| SSH | Safe remote login | 22 |

> **Easy way:** **S**MTP = **S**end. POP3 and IMAP = receive.

## Email fields

| Field | Who can see these addresses? |
|---|---|
| **To** | Everyone who gets the mail |
| **CC** (Carbon Copy) | Everyone who gets the mail |
| **BCC** (Blind Carbon Copy) | **Hidden** from the other people |

*Example:* To: Asha, CC: Bina, BCC: Chetan. Bina can see Asha. Asha and Bina **cannot** see Chetan.

## Cookies

**Cookies** are small pieces of text that a website keeps **in your browser**. They remember your login and choices. They are not viruses.

- **Session cookie:** deleted when the browser is closed.
- **Persistent cookie:** stays until its end date.

## Malware

Malware = **Mal**icious soft**ware**. It is harmful software.

| Malware | Main point |
|---|---|
| **Virus** | **Attaches to a file**. It spreads when the file is run |
| **Worm** | Spreads **by itself** through a network. No host file is needed |
| **Trojan horse** | **Looks useful**, but harms secretly. It does not copy itself |
| **Ransomware** | **Locks or encrypts** files and asks for money |
| **Spyware** | Secretly watches you |
| **Keylogger** | Records what you type |
| **Adware** | Shows unwanted advertisements |
| **Rootkit** | Hides deep in the system |

**Some things a virus can do:** delete files, slow the computer and copy itself to other files.

**Time order:** **Creeper (1971) → Elk Cloner (1982) → Brain (1986) → Morris worm (1988)**

## Attacks

These are **methods of attack**, not software:

| Attack | Meaning |
|---|---|
| **Phishing** | A fake email or website that tricks you into giving your password |
| **DoS** (Denial of Service) | Sends too much traffic, so real users cannot use the site |
| **DDoS** | DoS from **many** computers together |
| **Spoofing** | Pretending to be someone else |
| **Sniffing** | Secretly reading data on a network |
| **Brute force** | Trying all possible passwords |

> **Exam trap:** phishing and DoS are **not malware**.

## Protection

| Method | Work |
|---|---|
| **Antivirus** | Finds and removes malware. Keep it updated |
| **Firewall** | Checks and filters network traffic |
| **Backup** | Saves you from ransomware and disk failure |
| **Encryption** | Changes readable text into secret code |
| **Digital signature** | Shows **who sent** a message and that it was **not changed** |
| **CAPTCHA** | Checks whether you are a **human or a bot** |
| **2FA** | Needs two **different** kinds of proof |

**Encryption words:**

- **Plaintext** = readable data
- **Ciphertext** = secret, coded data
- **Encryption:** plaintext → ciphertext
- **Decryption:** ciphertext → plaintext

**Two-factor authentication (2FA)** uses two of these:

1. Something you **know**: password, PIN
2. Something you **have**: phone with OTP, ATM card
3. Something you **are**: fingerprint, face

Password + OTP is 2FA. Password + PIN is **not**, because both are things you know.

## File formats

The letters after the dot are the file **extension**.

| Kind | Extensions |
|---|---|
| Text | .txt, .rtf, .csv |
| Document | .doc, .docx, .odt, .pdf |
| Spreadsheet | .xls, .xlsx |
| Presentation | .ppt, .pptx |
| **Image** | .jpg, .png, .gif, .bmp, **.tiff**, .svg |
| **Audio** | .mp3, .wav, .aac, **.flac**, .wma |
| **Video** | .mp4, .avi, .mkv, .mov, .3gp, .flv |
| Compressed | .zip, .rar |
| Program | .exe, .apk (Android), .bat |

## Lossy and lossless

| Lossy | Lossless |
|---|---|
| Some data is **removed** | **Nothing** is removed |
| File is smaller | File is bigger than lossy |
| **JPEG, MP3**, MP4 video | **PNG, FLAC, ZIP**, GIF |

## Raster and vector images

| Raster (bitmap) | Vector |
|---|---|
| Made of **pixels** | Made of **shapes and maths** |
| Becomes unclear when made big | **Stays sharp** at any size |
| JPEG, PNG, BMP, GIF, TIFF | **SVG**, and usually EPS and AI files |

## Full forms to remember

| Short form | Full form |
|---|---|
| WWW | World Wide Web |
| HTML | HyperText Markup Language |
| HTTP | HyperText Transfer Protocol |
| HTTPS | HyperText Transfer Protocol Secure |
| URL | Uniform Resource Locator |
| ISP | Internet Service Provider |
| IP | Internet Protocol |
| TCP | Transmission Control Protocol |
| SMTP | Simple Mail Transfer Protocol |
| POP | Post Office Protocol |
| IMAP | Internet Message Access Protocol |
| FTP | File Transfer Protocol |
| Wi-Fi | Trade name for wireless LAN |
| OTP | One-Time Password |
| CAPTCHA | Completely Automated Public Turing test to tell Computers and Humans Apart |
| **JPEG** | **Joint Photographic Experts Group** |
| **MPEG** | **Moving Picture Experts Group** |
| **PDF** | **Portable Document Format** |
| PNG | Portable Network Graphics |
| GIF | Graphics Interchange Format |
| BMP | Bitmap |
| SVG | Scalable Vector Graphics |
| CPU | Central Processing Unit |
| GPU | Graphics Processing Unit |
| BIOS | Basic Input/Output System |
| UPS | Uninterruptible Power Supply |
| SMPS | Switched-Mode Power Supply |
| CAD | Computer-Aided Design |

## New technologies

| Name | Simple meaning |
|---|---|
| **AI** (Artificial Intelligence) | Machines doing work that needs human-like thinking |
| **Machine learning** | A part of AI that learns from data |
| **IoT** | Everyday things connected to the internet, such as a smart bulb |
| **Cloud computing** | Using computers and storage over the internet |
| **Blockchain** | Records kept in linked blocks that are very hard to change. Used in Bitcoin |
| **Big data** | Data that is very large and fast |
| **Virtual reality (VR)** | A fully computer-made world |
| **Augmented reality (AR)** | Computer pictures added to the real world |

## Quick revision

- LAN = building. MAN = city. WAN = country or world.
- Extranet = company + selected outsiders.
- DNS: name → IP address.
- IPv4 = 32, IPv6 = 128, MAC = 48 bits.
- HTTP 80, HTTPS 443, SMTP 25.
- BCC is hidden.
- Worm spreads by itself. Trojan looks useful.
- Phishing and DoS are attacks, not malware.
- PNG is lossless. JPEG and MP3 are lossy.
- SVG is a vector format.
