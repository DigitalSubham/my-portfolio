# Application layer protocols

**Our story.** Now we reach the part that people really see. In one day at Sunrise School, Meena opens a website, Mr. Das sends an e-mail, Imran copies a file to the server and a new laptop gets its address. Each job has its own protocol.

The **application layer** is nearest to the user. Two designs:

- **Client–server:** the server is always on, with a fixed address.
- **P2P:** users serve each other. Every new user also **brings upload speed** (self-scaling). Example: **BitTorrent**.

A program sends data through a **socket**. To reach the other program we need its **IP address and port**.

## DNS (port 53)

**Problem:** you remember your friend's name, not the phone number. The phone book gives you the number. What is the phone book of the Internet?

![Root at the top, then .com, .org and .in, then .ac.in and the college.](img/dns-tree.svg)

![The PC asks the local server. The local server asks root, .in and the college, and gives the answer.](img/dns-steps.svg)

**Domain Name System** changes a **name to an IP address**. It is a **distributed** database, made by Paul Mockapetris.

**Levels:** **root** → **TLD** (.com, .in) → **authoritative** server (keeps the real record of a domain). There are **13 root server names** (a to m), run on many machines around the world.

Your computer first asks its **local DNS server** (of the college or ISP). Its address usually comes from DHCP.

| Query | Meaning |
|---|---|
| **Recursive** | "Give me the **full answer**." (host → local server) |
| **Iterative** | "I do not know, **ask that server**." (local server → root → TLD → authoritative) |

With an empty cache: 4 queries + 4 replies = **8 messages**.

**Caching:** answers are kept until the **TTL** ends. If the A record has expired but the record of the authoritative server has not, the local server asks only the authoritative server.

| Record | Holds |
|---|---|
| **A** | IPv4 address |
| **AAAA** | IPv6 address |
| **CNAME** | Another name (alias) |
| **MX** | Mail server |
| **NS** | Name server |
| **PTR** | IP → name (**reverse lookup**, in-addr.arpa) |
| SOA, TXT | Zone details, text |

Reverse name of 203.0.113.25 = `25.113.0.203.in-addr.arpa`.

**UDP** for normal queries. **TCP** for **zone transfer** and for big answers. If TCP 53 is blocked, zone transfers fail, but normal small lookups work.

> Q: A name is changed to an IPv6 address. Which record?
>
> **AAAA**

> Q: The PC asks the local server and wants the full answer. Recursive or iterative?
>
> **Recursive.**

> Q: Why is the second visit to a site faster in DNS?
>
> The answer is in the **cache** until its TTL ends.

## HTTP (port 80) and HTTPS (443)

**HyperText Transfer Protocol** fetches web pages. It runs on TCP and is **stateless**: the server does not remember earlier requests.

### Non-persistent and persistent

![Non-persistent connects again for each object. Persistent connects only once.](img/http-connections.svg)

**RTT** = time to go and come back.

| Type | Connections | Time for 1 page + n images (one by one) |
|---|---|---|
| **Non-persistent** (HTTP/1.0) | New one for **each object** | **2 RTT each** = 2(n + 1) |
| **Persistent** (HTTP/1.1, default) | One for all | 2 + n RTT |
| Persistent + pipelining | One, all requests together | 3 RTT |

**Example:** page + 4 images → non-persistent **10 RTT**, persistent **6 RTT**, pipelining **3 RTT**.

**Example:** page + 10 images, 5 connections at a time → 2 + 2 + 2 = **6 RTT**.

> Q: A page has 5 images. Find the RTTs for non-persistent, persistent and pipelining.
>
> 2 × 6 = **12**, 2 + 5 = **7**, and **3**.

### Methods

| Method | Use |
|---|---|
| **GET** | Read a page. Data shows in the URL |
| **POST** | Send data (forms). Data is in the body |
| **HEAD** | **Only headers**, no body |
| **PUT** | Put or replace a file |
| **DELETE** | Remove |
| OPTIONS, TRACE, CONNECT, PATCH | What is allowed, test, tunnel, change a part |

- **Safe** (only reads): GET, HEAD, OPTIONS, TRACE.
- **Idempotent** (doing it twice = doing it once): all safe methods + **PUT, DELETE**. **POST is neither.**

> Q: You send a form with your password. GET or POST?
>
> **POST.** GET shows the data in the URL.

> Q: Is DELETE safe? Is it idempotent?
>
> Not safe, but **idempotent**. Deleting twice is the same as deleting once.

### Status codes

![1xx information, 2xx success, 3xx redirect, 4xx your mistake, 5xx server's mistake.](img/status-codes.svg)

| Code | Meaning |
|---|---|
| **1xx** | Information |
| **200** OK | Success |
| **301** / **302** | Moved **permanently** / **for now** |
| **304** Not Modified | Use your saved copy |
| **400** Bad Request | Wrong request |
| **401** Unauthorized | Login needed |
| **403** Forbidden | Not allowed, even after login |
| **404** Not Found | No such page |
| **500** | Server error |
| **503** | Server busy or down |

**2xx success, 3xx redirect, 4xx client's mistake, 5xx server's mistake.**

> Q: You typed a wrong page name. Which code?
>
> **404.**

> Q: The site has moved to a new address for ever. Which code?
>
> **301.**

> Q: The server is too busy. Which code?
>
> **503.**

### Request example

URL `http://www.example.org:8080/shop/cart.php?item=42#top` becomes:

```text
GET /shop/cart.php?item=42 HTTP/1.1
Host: www.example.org:8080
```

The part after `#` is **not** sent. The **Host** header is compulsory in HTTP/1.1, so many websites can share one IP address.

> Q: Two websites are on one IP address. How does the server know which one you want?
>
> From the **Host** header.

### Cookies and caching

**Problem:** HTTP forgets you after every page. Then how does a shop site remember your cart?

![The server gives a cookie. The browser sends it back with each request.](img/cookies.svg)

![The proxy asks if the file has changed. The server says 304, and the proxy gives its own copy.](img/http-304.svg)

- **Cookie:** the server sends `Set-Cookie: cart=7781`. The browser sends `Cookie: cart=7781` in each later request. So the server can remember you.
- **Session cookie:** deleted when the browser closes. **Persistent cookie:** has an expiry date. **Third-party cookie:** from another site, such as an advertiser.
- **Proxy / web cache:** keeps copies. It asks with `If-Modified-Since`. If nothing changed, the server replies **304** without the file.

> Q: The server replies 304. Does it send the file?
>
> **No.** The saved copy is used.

### Versions

![HTTP/1.1 and HTTP/2 stand on TCP. HTTP/3 stands on QUIC and UDP.](img/http-versions.svg)

| Version | New thing |
|---|---|
| HTTP/1.0 | New connection for each object |
| **HTTP/1.1** | Persistent connection, Host header |
| **HTTP/2** | Binary, **many streams on one TCP** connection |
| **HTTP/3** | Runs on **QUIC (UDP)** |

> Q: Which version first had many streams on one TCP connection?
>
> **HTTP/2.**

### HTTPS

![DNS, then TCP, then TLS, then HTTP.](img/https-order.svg)

**HTTP inside TLS.** Gives **encryption, integrity and server identity**. It does **not** prove that the owner is honest. A fake site can also have a padlock.

**Order when you open an HTTPS page:** DNS lookup → TCP handshake → TLS handshake → HTTP request.

> Q: A site has a padlock. Is its owner honest?
>
> **Not sure.** The padlock only shows that the line is encrypted and the name is checked.

## FTP (ports 20 and 21)

![The control connection is on port 21 and the data connection is on port 20.](img/ftp-two.svg)

**File Transfer Protocol** uses **two TCP connections**:

| Connection | Port | Life |
|---|---|---|
| **Control** | **21** | Whole session |
| **Data** | **20** | New one for **each file or listing** |

**Example:** 1 LIST + 3 downloads + 1 upload = 5 data + 1 control = **6 connections**.

- Commands go on a separate connection, so FTP is **out-of-band**. HTTP is in-band.
- FTP server **keeps state** (user, current folder). Password goes as **plain text**.
- **Active mode:** server opens the data connection. **Passive mode (PASV):** the **client** opens it to a port the server tells. Good behind a firewall.
- **Anonymous FTP:** public files without an account.

| | Meaning |
|---|---|
| **TFTP** | Simple, **UDP 69**, no login, no folder list. For booting devices. 512-byte blocks |
| **SFTP** | File transfer **inside SSH**, port **22** |
| **FTPS** | FTP with **TLS** |

> Q: You list a folder 2 times and download 3 files. How many TCP connections?
>
> 5 data + 1 control = **6**.

> Q: A computer without a disk starts from the network. FTP or TFTP?
>
> **TFTP** (UDP 69).

## E-mail

| Protocol | Work | Port |
|---|---|---|
| **SMTP** | **Push**: sends mail to the server, and server to server | **25** (587 from a mail app) |
| **POP3** | **Pull**: downloads mail | **110** |
| **IMAP** | **Pull**: reads mail kept on the server | **143** |

**Parts:** user agent (UA, mail program), **MTA** (transfer, SMTP), **MAA** (access, POP3/IMAP).

Path: sender's app → (SMTP) → sender's server → (SMTP) → receiver's server → (POP3/IMAP) → receiver's app. Here there are **2 MTA pairs and 1 MAA pair**. With Gmail in a **browser**, the first step is **HTTPS**, not SMTP.

![Ravi's app to server 1 and server 2 by SMTP. Meena's app takes it by POP3 or IMAP.](img/email-path.svg)

> **Past paper (TRE 1):** When a mail server sends mail to another mail server, it becomes an **SMTP client**. The sender is always the client.
>
> **Past paper (TRE 3):** Protocol used to **send** e-mail = **SMTP**.

**SMTP commands in order:** `EHLO` → `MAIL FROM` → `RCPT TO` → `DATA` → `QUIT`. The message ends with a line having **only a full stop**.

### POP3 vs IMAP

![POP3 brings the mail to one laptop. IMAP keeps it on the server for phone, laptop and tablet.](img/pop-imap.svg)

| POP3 | IMAP |
|---|---|
| Mail is moved to **your device** | Mail stays on the **server** |
| Good for one device | Good for **many devices** |
| No folders on the server | **Folders, search, read/unread** on the server |
| Less server space | More server space |

- POP3 modes: **delete** (remove after download) and **keep** (leave a copy).
- POP3 states: authorisation → transaction → **update**. Mail marked by DELE is removed only **after QUIT**. If the connection breaks before that, the mail is safe.

> Q: You read mail on a phone and on a laptop, and both must look the same. Which protocol?
>
> **IMAP.**

### MIME

![Three bytes are cut into four groups of 6 bits.](img/base64.svg)

SMTP carries only 7-bit ASCII text. **MIME** lets us send images, sound and other languages by changing them to ASCII.

- **Content-Type** = kind of data. **Content-Transfer-Encoding** = how it is encoded, such as base64 or quoted-printable.
- **Base64:** every 3 bytes become 4 characters. 4,500 bytes → 4,500 × 4 ÷ 3 = **6,000 bytes**.

**To, Cc, Bcc:** people in **Bcc** are hidden from others.

> Q: Meena reads her mail in an app. Does it use SMTP?
>
> **No.** Reading is a pull: **POP3 or IMAP**.

> Q: Which command comes first: RCPT TO or MAIL FROM?
>
> **MAIL FROM.**

> Q: A photo of 9,000 bytes is sent in base64. What is the new size?
>
> 9,000 × 4 ÷ 3 = **12,000 bytes**.

## Telnet and SSH

![Telnet sends the password openly. SSH sends it locked.](img/telnet-ssh.svg)

| Telnet | SSH |
|---|---|
| Port **23** | Port **22** |
| **Plain text**: password can be seen | **Encrypted** |
| Old | Used today |

- Telnet uses **NVT** (Network Virtual Terminal), one common character set, so that different computers can work together.
- On the first SSH connection, the client shows the server's **host key**. It proves the server's identity later and helps against a man in the middle.

> Q: Imran manages the server from home. Telnet or SSH?
>
> **SSH**, port 22. It is encrypted.

## DHCP (UDP 67 server, 68 client)

**Problem:** a new student comes to the hostel. The warden gives a room for one year. A new laptop also needs a "room" in the network. Who is the warden?

![Discover, Offer, Request, Ack.](img/dhcp-dora.svg)

![The lease starts at 9:00. At 13:00 the client asks to renew, and at 16:00 it asks any server.](img/dhcp-lease.svg)

**Dynamic Host Configuration Protocol** gives **IP address, mask, gateway and DNS** automatically.

**DORA:** **D**iscover → **O**ffer → **R**equest → **A**ck.

- Discover is a **broadcast**, as the client does not know the server.
- The address is given for a time called a **lease**. The client asks to renew at **50%** (T1), and asks any server at **87.5%** (T2). 8 hours from 09:00 → **13:00** and **16:00**.
- Routers do not pass broadcasts. A **relay agent** carries the request to a server on another subnet.

> Q: The lease is 24 hours and starts at 6:00. When is T1?
>
> 50% = 12 hours → **18:00**.

> Q: Why is Discover a broadcast?
>
> The client does **not know** the server yet.

## SNMP (UDP 161, traps 162)

![The manager asks the agents. An agent sends a trap by itself.](img/snmp.svg)

**Simple Network Management Protocol** watches routers, switches and servers.

| Part | Work |
|---|---|
| **Manager** | Asks and sets (Get, Set) |
| **Agent** | Software in the device |
| **MIB** | List of things that can be read |

**Trap** = message the agent sends **by itself**, such as "link down". v1 and v2c use a plain-text **community string**. **v3** has encryption and login.

> Q: A router tells the manager by itself that a link is down. What is this message?
>
> A **trap** (UDP 162).

## Voice, video and others

![A tracker gives the list of peers. A seeder and two leechers exchange pieces.](img/bittorrent.svg)

| Protocol | Use |
|---|---|
| **SIP** | Starts and ends Internet calls. Starts with **INVITE**, ends with **BYE** |
| **RTP** | Carries voice and video |
| **RTSP** | Remote control for streaming: SETUP, PLAY, PAUSE, **TEARDOWN** (ends) |
| **H.323** | Older set of standards for calls |
| **NTP** | Sets the **clock**, UDP 123 |
| **RDP** | Remote Windows desktop, 3389 |
| **NNTP** | Newsgroups (Usenet), 119 |
| **LDAP** | Directory (users list), 389 |
| **XMPP** | Chat with online status |

**BitTorrent:** **torrent** = all peers sharing one file. **Tracker** = keeps the list of peers. **Seeder** has the full file. **Leecher** is still downloading. Peers take the **rarest piece first**.

> Q: Who starts the call, and who carries the voice: SIP or RTP?
>
> **SIP** starts it. **RTP** carries the voice.

> Q: You have the complete file and still share it. What are you called?
>
> A **seeder**.

## IoT protocols

![A sensor publishes to the broker. The phone and the fan are subscribed and get the message.](img/mqtt.svg)

| | MQTT | CoAP |
|---|---|---|
| Style | **Publish / subscribe** through a **broker** | Request / response, like a small HTTP |
| Runs on | **TCP 1883** (8883 secure) | **UDP 5683** |

In MQTT, a sensor **publishes** to a **topic**. The broker sends it to all who **subscribed**.

> **Past paper (TRE 3):** A protocol made specially for **IoT** devices = **MQTT**.

> Q: Who sends the message to the subscribers in MQTT?
>
> The **broker**.

> Q: Which one runs on UDP: MQTT or CoAP?
>
> **CoAP.**

## Quick revision

- DNS 53, HTTP 80, HTTPS 443, FTP 20/21, SSH 22, Telnet 23, SMTP 25, DHCP 67/68, POP3 110, IMAP 143, SNMP 161.
- A = IPv4, AAAA = IPv6, MX = mail, CNAME = alias, PTR = reverse.
- Non-persistent = 2 RTT for each object.
- 200 OK, 301 permanent, 304 use cache, 403 forbidden, 404 not found, 500 server error.
- SMTP pushes. POP3 and IMAP pull.
- DORA. Lease renew at 50%.
- MQTT = broker, TCP. CoAP = UDP.
