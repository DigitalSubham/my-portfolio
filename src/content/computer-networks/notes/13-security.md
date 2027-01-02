# Network security & cryptography

**Our story.** One morning the school website is closed, a strange e-mail asks Mr. Das for his password, and somebody has changed Amit's marks from 64 to 94. Imran must find out what happened and lock the doors.

## Security goals: CIA

![Confidentiality, integrity and availability at the three corners of a triangle.](img/cia.svg)

| Goal | Meaning | Broken by |
|---|---|---|
| **Confidentiality** | Only the right people can **read** | Snooping, traffic analysis |
| **Integrity** | Only the right people can **change** | Modification, masquerading, replay, repudiation |
| **Availability** | Service is **ready when needed** | Denial of service (DoS) |

Other services:

- **Authentication:** proving who you are.
- **Authorisation:** what you are allowed to do.
- **Non-repudiation:** the sender **cannot later deny** sending.

> **Past paper (TRE 1):** **Full access rights for all users** breaks **integrity**, because anyone can change data.

> Q: (1) Marks were changed. (2) Salary list was read by a student. (3) The website is closed. Which goal is broken in each?
>
> (1) **Integrity**, (2) **confidentiality**, (3) **availability**.

> Q: Ravi says, "I never sent that mail," but he did. Which service stops this?
>
> **Non-repudiation.**

## Attacks

![A passive thief only listens. An active thief changes Rs 100 to Rs 900.](img/passive-active.svg)

![The thief sits between Ravi and the bank.](img/man-in-middle.svg)

![Many infected computers fill the school website, and the real user cannot open it.](img/ddos.svg)

![Many SYNs come but the last ACK never comes.](img/syn-flood.svg)

| Passive attack | Active attack |
|---|---|
| Only **reads or watches** | **Changes** data or harms the system |
| Hard to **detect**, easier to **prevent** (encrypt) | Easier to detect, hard to prevent |
| Eavesdropping, traffic analysis | Masquerade, **replay**, modification, **DoS** |

| Attack | Meaning |
|---|---|
| **Masquerading / spoofing** | Pretending to be someone else |
| **Replay** | Sending a captured message again later |
| **Repudiation** | Denying something you did |
| **Man-in-the-middle** | Sits between two people, reads and changes messages. Stopped by **certificates / authentication**. Basic Diffie–Hellman alone does not stop it |
| **IP spoofing** | False source IP. Replies go to the **false** address |
| **ARP spoofing** | False ARP replies: "the gateway is me" |
| **DNS cache poisoning** | False IP for a real name |
| **DoS** | Makes a service unavailable |
| **DDoS** | DoS from **many machines** (a **botnet** of zombies) |
| **SYN flood** | Many SYNs, no final ACK |
| **Smurf** | Ping to a broadcast address with the victim's IP as source |
| **SQL injection** | Types SQL such as `' OR '1'='1` in a form. Stop it with **parameterised queries** |
| **XSS** (cross-site scripting) | Puts a **script** in a website. It runs in other users' browsers and can steal cookies |
| **CSRF** | Makes your logged-in browser send a request you did not want |
| **Brute force / dictionary** | Tries all passwords / common words |

**Vulnerability** = a weakness. **Exploit** = code that uses it. **Zero-day** = a weakness not yet fixed or not known to the maker.

### Sniffing

A **sniffer** (Wireshark, tcpdump) captures packets. Normally a card accepts only frames for itself, broadcast and its own multicast. In **promiscuous mode** it takes **all**. With a **hub**, everyone's frames arrive. With a **switch**, they do not. Encryption is the real protection.

> **Past paper (TRE 2):** Sniffers can be prevented by a **switched network**.

> Q: Somebody copies your packets but changes nothing. Passive or active?
>
> **Passive.**

> Q: An old "pay Rs 500" message is sent again by a thief. Which attack?
>
> **Replay.**

> Q: How do we stop SQL injection?
>
> With **parameterised queries**.

> Q: In which mode does a card take every frame it sees?
>
> **Promiscuous mode.**

## Tricking people (social engineering)

**Problem:** Mr. Das gets a mail: "Your account will close today! Click here." Should he click?

![A fake mail with a strange address, a hurry and a request for the OTP.](img/phishing.svg)

| Name | Meaning |
|---|---|
| **Phishing** | Fake e-mail or site to steal passwords |
| **Spear phishing** | Aimed at **one person or company** |
| **Whaling** | Aimed at a **big boss** |
| **Smishing** | By **SMS** |
| **Vishing** | By **voice call** |
| **Pharming** | Right address typed, but DNS sends you to a **fake site** |
| **Shoulder surfing** | Watching you type the PIN |
| **Tailgating** | Following someone through a locked door |
| **Dumpster diving** | Searching the waste |

> Q: A call comes: "I am from the bank, tell me your OTP." What is this attack?
>
> **Vishing** (voice).

> Q: You type the right address but a fake site opens. What is it?
>
> **Pharming.**

## Malware

![A virus joins a file, a worm goes by itself through the network, and a Trojan looks useful.](img/malware-types.svg)

| Type | Meaning |
|---|---|
| **Virus** | Joins a file or program, **copies itself**, needs the user to run it |
| **Worm** | Copies itself through the **network without help** |
| **Trojan horse** | Looks useful, but is harmful. Does **not copy itself** |
| **Ransomware** | Locks files and asks for money (WannaCry) |
| **Spyware / keylogger** | Watches you / records keys |
| **Adware** | Shows unwanted advertisements |
| **Rootkit** | Hides itself and gives full control |
| **Logic bomb** | Works only when a **condition** is met (a date, a name removed) |
| **Backdoor** | Secret way in |

**Kinds of virus:** boot sector, file, **macro** (documents), **polymorphic** (changes its own code each time, so antivirus cannot find a pattern), stealth (hides).

Famous: **Creeper** (first, 1971), **Morris worm** (1988), **ILOVEYOU** (2000, a worm), Stuxnet, Mirai (botnet).

> **Past paper (TRE 2, Class 11–12):** A virus can damage data, damage programs and clone itself → **More than one of the above**. Illegal entry to computer files = **hacking**.

**Antivirus** finds known **signatures**, so it must be updated. A **spam filter** can sometimes stop a good mail (false positive).

**Hackers:** **white hat** (ethical, with permission), **black hat** (criminal), **grey hat** (no permission, but not to harm).

> Q: A "free game" secretly steals passwords but does not copy itself. What is it?
>
> A **Trojan horse**.

> Q: All your files are locked and money is asked. What is it?
>
> **Ransomware.**

> Q: A program deletes all files on 1 April. What is it?
>
> A **logic bomb**.

## Cryptography

![HELLO becomes KHOOR with a key, and becomes HELLO again with a key.](img/encryption.svg)

- **Plaintext** → **encryption** → **ciphertext** → **decryption** → plaintext.
- **Cryptography** = making ciphers. **Cryptanalysis** = breaking them. **Cryptology** = both.
- **Kerckhoffs's principle:** the method can be public. **Only the key** must be secret.
- **Steganography** = **hiding** the message, such as inside a picture. Cryptography hides only the meaning.

### Old ciphers

![Each letter of ZEBRA goes 3 steps ahead: CHEUD.](img/caesar.svg)

![SECURITY is written up and down and read row by row.](img/rail-fence.svg)

| Cipher | Type | Example |
|---|---|---|
| **Caesar (key 3)** | **Substitution** (letter changes) | ZEBRA → **CHEUD** |
| **Playfair, Vigenère** | Substitution | |
| **Rail fence** | **Transposition** (place changes) | SECURITY → S C R T + E U I Y = **SCRTEUIY** |

> Q: Encrypt CAT with Caesar, key 3.
>
> **FDW**

> Q: Encrypt NETWORK with a rail fence of 2 rows.
>
> N T O K + E W R = **NTOKEWR**

### Symmetric and asymmetric

**Problem:** Ravi and Meena want one secret key. But how can he send the key to her? If a thief sees the key, everything is open.

![Symmetric has one key for both. Asymmetric has a public key and a private key.](img/two-key-types.svg)

![Ravi locks with Meena's public key. Meena opens with her private key.](img/public-key-secret.svg)

![Ravi signs with his private key. Everybody checks with his public key.](img/signature-keys.svg)

| | Symmetric (secret key) | Asymmetric (public key) |
|---|---|---|
| Keys | **One same key** | A **pair**: public + private |
| Speed | **Fast**, for big data | Slow, for small data and keys |
| Problem | **Sharing the key safely** | Slow |
| Keys for n users | **n(n − 1) ÷ 2** | **2n** |
| Examples | **DES, 3DES, AES, Blowfish, IDEA, RC4** | **RSA, ECC, Diffie–Hellman, ElGamal, DSA** |

25 teachers, one secret key for each pair → 25 × 24 ÷ 2 = **300 keys**. 100 users with key pairs → **200 keys**.

| Want | Use |
|---|---|
| **Secret message** | **Receiver's public key** to encrypt, **receiver's private key** to decrypt |
| **Digital signature** | **Sender's private key** to sign, **sender's public key** to check |

The private key cannot be worked out from the public key.

> **Past paper (TRE 1):** For a secret message, the private key that decrypts it is kept by the **receiver**.

> Q: 10 people, one secret key for each pair. How many keys? And with key pairs?
>
> 10 × 9 ÷ 2 = **45**. With pairs: **20**.

> Q: Meena wants to send a secret to Ravi. Which key does she use?
>
> **Ravi's public key.**

### DES and AES

![DES has 56 bits, 3DES up to 168 and AES up to 256.](img/aes-des.svg)

![ECB gives the same result for the same block. CBC gives a different result each time.](img/ecb-cbc.svg)

| | Block | Key | Rounds |
|---|---|---|---|
| **DES** | **64** bits | **56** bits (64 with parity) | **16** (Feistel) |
| **3DES** | 64 | 112 or 168 | 48 |
| **AES** | **128** | **128 / 192 / 256** | **10 / 12 / 14** |

- **DES** is weak because the key is short. It was broken by trying all keys in 1998.
- AES-128 has 2^128 ÷ 2^56 = **2^72** times more keys than DES.
- **Block cipher** works on blocks (DES, AES). **Stream cipher** works bit by bit or byte by byte (**RC4**). IDEA has a 128-bit key.
- **Modes:** **ECB** gives the same output for the same block (weak). **CBC** mixes each block with the one before.

> Q: AES with a 192-bit key. How many rounds?
>
> **12.**

> Q: What is the block size of AES? And of DES?
>
> **128** and **64** bits.

### RSA

![p = 7, q = 11, n = 77, φ = 60, e = 13, d = 37.](img/rsa-steps.svg)

Safe because it is very hard to **factor a big number** into two primes.

1. Choose primes p and q. **n = p × q**.
2. **φ(n) = (p − 1)(q − 1)**.
3. Choose e with no common factor with φ(n).
4. Find d so that **e × d mod φ(n) = 1**.
5. Public key (e, n). Private key d.
6. Encrypt: **C = M^e mod n**. Decrypt: **M = C^d mod n**.

**Example 1:** p = 13, q = 17 → n = **221**, φ = 12 × 16 = **192**.

**Example 2:** p = 7, q = 11, e = 13 → φ = 60. 13 × 37 = 481 = 8 × 60 + 1 → **d = 37**.

**Example 3:** e = 3, n = 55, M = 8 → 512 mod 55 = **17**.

> Q: p = 3, q = 11, e = 7. Find n, φ and d.
>
> n = **33**, φ = 2 × 10 = **20**. 7 × 3 = 21 = 20 + 1 → d = **3**.

> Q: With the same key, encrypt M = 2.
>
> 2^7 = 128. 128 mod 33 = **29**.

### Diffie–Hellman

![Alice and Bob send 8 and 5, and both calculate the same key, 4.](img/diffie-hellman.svg)

Two people make the **same secret key** over an open line. The key itself is **never sent**. It is for **key exchange**, not for encrypting messages. It does **not check identity**, so a man in the middle is possible.

**Example:** p = 11, g = 2. Alice a = 3 → 2^3 mod 11 = 8. Bob b = 4 → 2^4 mod 11 = 5. Key: 5^3 mod 11 = **4**, and 8^4 mod 11 = **4**.

**ECC** gives the same safety as RSA with a **much smaller key** (256-bit ECC ≈ 3072-bit RSA). Good for phones.

> Q: Ravi hides a message inside a photo. Cryptography or steganography?
>
> **Steganography.**

> Q: p = 7, g = 3, a = 2, b = 4. Find the shared key.
>
> A = 9 mod 7 = 2, B = 81 mod 7 = 4. Key = 4^2 mod 7 = **2**, and 2^4 mod 7 = **2**.

## Hash, MAC and digital signature

![Fees 500 and Fees 600 give totally different digests.](img/hash.svg)

![A certificate shows the owner, the public key and the signature of the CA.](img/certificate.svg)

**Hash function:** makes a **fixed-size** digest from any message. **One way**: you cannot get the message back. No key. Two different messages should not give the same digest (**collision resistant**).

| Hash | Digest |
|---|---|
| **MD5** | 128 bits (broken) |
| **SHA-1** | 160 bits (broken) |
| **SHA-256** | 256 bits |

- **Salt:** a random value added to each password before hashing. Same passwords then get different hashes.
- **MAC / HMAC:** hash with a **shared secret key**. Gives **integrity + authentication**, but not secrecy and not non-repudiation (both sides have the key).

**Digital signature:** hash the message, then sign the hash with the **sender's private key**.

| Gives | Does not give |
|---|---|
| Authentication, integrity, **non-repudiation** | **Confidentiality** |

For both secrecy and signature: **sign with your own private key, encrypt with the receiver's public key**.

**Digital certificate (X.509):** joins a **public key with its owner**, signed by a **CA (Certifying Authority)**. It **never** has the private key. In India, CAs get a licence from the **CCA (Controller of Certifying Authorities)**.

> Q: Can we get the password back from its hash?
>
> **No.** A hash is one way.

> Q: Does a digital signature hide the message?
>
> **No.** It gives authentication, integrity and non-repudiation, not secrecy.

> Q: Which key is never inside a certificate?
>
> The **private** key.

## Authentication

![You know: password. You have: phone. You are: finger.](img/two-factor.svg)

![The user gets a TGT from the AS, a service ticket from the TGS, and shows it to the server.](img/kerberos.svg)

| Factor | Example |
|---|---|
| Something you **know** | Password, PIN |
| Something you **have** | Phone (OTP), smart card |
| Something you **are** | Fingerprint, face |

**Two-factor** = two **different** kinds. Password + PIN is not two-factor.

**Kerberos:** login with tickets. **AS** checks you and gives a **TGT** → show it to the **TGS** → get a service ticket → show it to the server.

> Q: ATM card + PIN. Is this two-factor?
>
> **Yes.** Card = have, PIN = know.

> Q: Fingerprint + face. Is this two-factor?
>
> **No.** Both are "something you are".

## Security protocols

| Protocol | Layer | Use |
|---|---|---|
| **PGP**, S/MIME | Application | Secure **e-mail** |
| **SSL / TLS** | Above transport | HTTPS. SSL by **Netscape**. All SSL versions are now unsafe. TLS 1.3 is the latest |
| **IPsec** | **Network** | VPN |
| **WPA2, WPA3** | Data link | Wi-Fi |

**TLS handshake:** ClientHello → ServerHello → certificate → key exchange → encrypted data. The public key is used only to make a shared key. After that, fast symmetric encryption is used.

![ClientHello, ServerHello with certificate, key exchange, and then locked data.](img/tls-handshake.svg)

### IPsec

![Transport mode protects only the data. Tunnel mode protects the whole packet and adds a new IP header.](img/ipsec-modes.svg)

| | AH | ESP |
|---|---|---|
| Authentication and integrity | Yes | Yes |
| **Encryption** | **No** | **Yes** |

| Mode | Protects |
|---|---|
| **Transport** | Only the data. Host to host |
| **Tunnel** | The **whole packet**, with a new header. **Gateway to gateway (VPN)** |

> Q: You need encryption. AH or ESP?
>
> **ESP.**

> Q: Two offices are joined through the Internet. Which mode?
>
> **Tunnel** mode.

### VPN

![An encrypted tunnel goes through the public Internet from Patna to Gaya.](img/vpn.svg)

A safe tunnel through the Internet. **Site-to-site:** joins two offices. **Remote access:** joins one user. Protocols: **IPsec, L2TP, PPTP (old), OpenVPN, WireGuard**. SNMP is **not** a VPN protocol. L2TP has no encryption of its own.

> Q: One teacher works from home and joins the school network. Which type of VPN?
>
> **Remote access.**

### Wi-Fi security

| | Encryption |
|---|---|
| **WEP** | RC4. Very weak |
| **WPA** | **TKIP** |
| **WPA2** | **AES (CCMP)** |
| **WPA3** | AES + **SAE**, which stops offline password guessing |

> Q: Why does TLS use both kinds of encryption?
>
> Public key to **share a key safely**, then symmetric because it is **fast**.

> Q: Put from weak to strong: WPA2, WEP, WPA3, WPA.
>
> **WEP → WPA → WPA2 → WPA3.**

## Firewall

**Problem:** the school has a gate and a guard. The guard has a list: who can come in and who cannot. What is the guard of a network?

![The firewall lets outsiders go to the DMZ, but not to the LAN.](img/firewall-dmz.svg)

![A forward proxy works for the users. A reverse proxy works for the servers.](img/two-proxies.svg)

![IDS only warns. IPS stands in the path and stops the traffic.](img/ids-ips.svg)

A **firewall** allows or blocks traffic by rules, between the inside network and the Internet.

| Type | Checks |
|---|---|
| **Packet filter (stateless)** | IP, port and protocol of **each packet alone** |
| **Stateful** | Also **remembers connections** |
| **Circuit-level gateway** | Only the **TCP connection setup**, not the content |
| **Application gateway / proxy** | **Content**, URL, user login |
| **Next-generation** | Deep inspection + intrusion prevention |

It **cannot** stop an attack between two computers **inside** the LAN, or traffic that does not pass through it. A simple firewall cannot see a virus in an attachment.

- **ACL (access list):** rules are read from the top, the **first match** is used. If nothing matches, the packet is **denied** (implicit deny).
- **DMZ:** a separate zone for **public servers**, between the Internet and the LAN.
- **Forward proxy:** works for users. Hides their IP, caches, blocks sites. **Reverse proxy:** works for servers.
- **IDS:** only **warns**. **IPS:** stands in the path and **blocks**.
- **Signature-based** IDS finds known attacks. **Anomaly-based** can find new ones, but gives more false alarms.
- **Honeypot:** a fake system to trap attackers.

**nmap SYN scan:** SYN + ACK = port **open**. RST = **closed**. No reply = **filtered**.

> Q: A student's computer attacks another computer in the same lab. Can the firewall at the gate stop it?
>
> **No.** The traffic does not pass through it.

> Q: ACL: 1. deny 10.0.0.5, 2. permit all. What happens to 10.0.0.5?
>
> It is **denied**. The first match is used.

> Q: Where should the school web server be: LAN or DMZ?
>
> **DMZ.**

## Cyber crime and law

- **Cyber stalking** = following and threatening someone online again and again. **Cyber bullying, identity theft** are others.
- **Be safe:** strong passwords, updates, backup. **Never tell an OTP** to anyone, even a "bank officer". Report at **1930** or cybercrime.gov.in.

**IT Act, 2000** came into force on **17 October 2000**. It gives legal value to electronic records and signatures. Amended in 2008.

| Section | About |
|---|---|
| 43 | Damage to a computer without permission (pay compensation) |
| 65 | Changing computer source documents |
| **66** | Computer-related offences (hacking) |
| **66C** | **Identity theft** (password, e-signature) |
| **66D** | Cheating by pretending to be someone |
| 66E | Breaking privacy (private images) |
| **66F** | **Cyber terrorism** |
| **67** | Obscene material |

**CERT-In** handles cyber incidents in India.

> Q: Somebody uses your password and name. Which section of the IT Act?
>
> **66C** (identity theft).

> Q: A bank officer asks for your OTP on the phone. What do you do?
>
> **Never tell it.** Report at **1930**.

## Quick revision

- CIA = Confidentiality, Integrity, Availability.
- Passive = only listens. Active = changes.
- Virus needs a file, worm does not, Trojan does not copy itself.
- Secret message → receiver's public key. Signature → sender's private key.
- DES 64/56/16. AES 128 and 10/12/14 rounds.
- Secret keys for n people = n(n − 1) ÷ 2.
- Hash = one way, fixed size. Signature gives no secrecy.
- AH = no encryption, ESP = encryption. Tunnel mode = VPN.
- IDS warns, IPS blocks. WPA2 = AES.
- 66C = identity theft.
