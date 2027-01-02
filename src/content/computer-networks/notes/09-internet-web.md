# Internet, web & network tools

**Our story.** The lab works. Now Imran joins it to the outside world. Ravi types the name of a website and a page opens in one second. What happened in that second? And when it does not open, how do we find the fault?

## The Internet

![Tier-1 ISPs are joined together. Below them are regional ISPs, and then local ISPs.](img/isp-tiers.svg)

The Internet is a **network of networks**. It uses **TCP/IP**. **No single organisation owns or controls it.**

- **ISP** (Internet Service Provider) gives the connection.
- **Tier-1 ISPs** are the biggest. They form the backbone and do not pay others for traffic. Then come regional and local ISPs.
- **IXP** (Internet Exchange Point) = a place where many ISPs join and exchange traffic directly.

### Ways to connect

![Two B channels of 64 kbps and one D channel of 16 kbps make 144 kbps.](img/isdn-bri.svg)

![In ADSL the download arrow is thick and the upload arrow is thin.](img/adsl-split.svg)

| Type | Facts |
|---|---|
| **Dial-up** | Telephone line + modem, up to **56 kbps**. Phone is busy |
| **ISDN** | Digital telephone line. **BRI = 2B + D** = 2 × 64 + 16 = **144 kbps** |
| **DSL / ADSL** | Telephone line. Voice and data together. ADSL: **download faster than upload**. Lines end at a **DSLAM** in the exchange |
| **Cable** | TV cable, shared with neighbours. Lines end at a **CMTS** |
| **Fibre (FTTH)** | Fastest and most stable |
| **Satellite (GEO)** | For far places, but **high delay** |
| **Mobile, Wi-Fi** | Wireless |

> Q: Who is the owner of the Internet?
>
> **Nobody.** It is a network of networks.

> Q: You download many films but upload little. Why does ADSL suit you?
>
> Its **download is faster** than its upload.

> Q: What does the D channel of ISDN carry?
>
> **Signals** (control), at 16 kbps.

## World Wide Web

**Problem:** Ravi says, "The Internet is not working," but his e-mail app still gets mail. So what is not working? Only the **web**.

![The web, e-mail, FTP and VoIP are all services on the Internet.](img/internet-services.svg)

![Three pages joined by links.](img/hyperlinks.svg)

The **Internet** is the network. The **WWW** is **one service** on it: pages joined by **hyperlinks** and fetched by **HTTP**. E-mail and file transfer work without the web. Made by **Tim Berners-Lee** at CERN.

> **Past paper (TRE 1):** A collection of **hyperlinked documents** on the Internet = **World Wide Web**.

- **Hypertext:** text with links to other text. **Hypermedia:** links also with images, sound and video.
- **Web page:** one document. **Website:** a group of pages under one domain. **Home page:** the first page of a site.

| Web 1.0 | Web 2.0 | Web 3.0 |
|---|---|---|
| Read only | **Read and write**: blogs, wikis, social media | Semantic web, data that machines understand |

### Static and dynamic pages

![A static file is the same for all. A dynamic page is made from the database for each user.](img/static-dynamic.svg)

![JavaScript checks 10 digits in the browser. PHP checks the database on the server.](img/client-server-script.svg)

| Static | Dynamic |
|---|---|
| Fixed file, **same for everyone** | Made when asked, can be **different for each user** |
| HTML, CSS | PHP, JSP, ASP.NET, Python + database |

- **Client-side script** runs in the **browser** (JavaScript). Example: checking that a mobile number has 10 digits.
- **Server-side script** runs on the **server** (PHP). Example: checking if the number is already in the database.

> Q: Is e-mail a part of the WWW?
>
> **No.** It is a separate service on the Internet.

> Q: You can write comments on a site. Web 1.0 or Web 2.0?
>
> **Web 2.0** (read and write).

> Q: Your result page shows your own marks. Static or dynamic?
>
> **Dynamic.**

> Q: "Password must have 8 letters" appears at once, without loading. Client side or server side?
>
> **Client side** (JavaScript).

## URL

![https is the scheme, then host, port, path, query and fragment.](img/url-parts.svg)

![URL and URN are both inside URI.](img/uri-venn.svg)

**URL** = address of a resource.

`https://shop.example.in:8443/items/list.php?cat=books&page=2#reviews`

| Part | Value |
|---|---|
| **Scheme (protocol)** | https |
| **Host** | shop.example.in |
| **Port** | 8443 (default: HTTP 80, HTTPS 443) |
| **Path** | /items/list.php |
| **Query** | cat=books&page=2 |
| **Fragment** | reviews (a place inside the page, **not sent** to the server) |

**URI** is the general name. **URL** tells **where** it is. **URN** is a permanent **name**, such as `urn:isbn:…`. So every URL is a URI.

**Relative URL:** `..` means go up one folder. From `/docs/guide/intro.html`, the link `../images/logo.png` opens `/docs/images/logo.png`.

> Q: `http://school.in/marks?roll=5#maths`. What is the port, and what is the query?
>
> Port = **80** (default for HTTP). Query = **roll=5**.

> Q: From `/a/b/c.html`, where does `../d.html` go?
>
> **/a/d.html**

## Domain names

![www, cse, college, ac, in. Read from right to left, "in" is the top level.](img/domain-levels.svg)

Read from **right to left**. In `www.cse.college.ac.in`, the **top-level domain (TLD)** is **in**.

| Type | Examples |
|---|---|
| **Generic TLD** | .com (business), .org, .net, .edu, .gov, .mil |
| **Country TLD** | **.in** India, .uk, .us, .jp |
| Second level in India | .ac.in and .edu.in (education), .gov.in, .co.in |

- **.in** is managed by **NIXI** (National Internet Exchange of India).
- **ICANN** manages domain names and IP numbers for the world.
- A domain name is **rented** for a period, not bought for ever. Capital and small letters are the **same**.

> Q: What is the TLD of `www.example.co.in`?
>
> **in**

> Q: Are `SCHOOL.IN` and `school.in` different?
>
> **No**, they are the same.

## Browser and web server

![The first visit goes to the far server. The next visit uses the saved copy.](img/browser-cache.svg)

![Private mode hides you from this computer, but the school, the ISP and the website can still see.](img/incognito.svg)

**Browser** = a **client** program: Chrome, Firefox, Edge, Safari, Opera. First graphical popular browser: **Mosaic**.

| Word | Meaning |
|---|---|
| **Cache** | Saved copies of pages and images. Next visit is faster |
| **Cookie** | Small text saved by a site in the browser. Remembers login or cart |
| **History** | List of pages visited |
| **Bookmark** | Saved address |
| **Extension (add-on)** | Small program that adds a feature |
| **Incognito / private mode** | Does not keep history and cookies **on that computer** after closing. Your school or ISP can **still see** the sites |

**Web server** = a program that sends pages: **Apache, Nginx, Microsoft IIS**. Firefox is a browser, **not** a web server. It listens on port **80 (HTTP)** and **443 (HTTPS)**. One server can hold many websites; the **Host header** tells which one is wanted.

**Search engine** (Google, Bing) finds pages using a **crawler** and an **index**.

### Web hosting

![Shared is one room for many, VPS is your own flat, dedicated is a whole house and cloud is many houses.](img/hosting.svg)

![The main server keeps copies in Delhi, Mumbai and Kolkata. The user takes the nearest one.](img/cdn.svg)

| Type | Meaning |
|---|---|
| **Shared** | Many sites on one server. Cheapest |
| **VPS** | Own virtual machine on a shared server |
| **Dedicated** | The full server is yours |
| **Cloud** | Many servers, grows when needed |

**CDN** (Content Delivery Network) keeps copies in many cities, so the user gets data from a **near** server. **DASH** streaming changes the video quality to match your speed.

> Q: Meena changes her photo on a site, but the old photo still shows. Why?
>
> The browser shows the copy from its **cache**. She should refresh.

> Q: You come back to a shop site and your cart is still full. What remembered it?
>
> A **cookie**.

> Q: On result day, 100 times more people open the site. Which hosting is best?
>
> **Cloud**, because it grows when needed.

## Internet services

| Service | Use |
|---|---|
| **E-mail** | Both people need **not** be online together |
| **Chat, video call, VoIP** | Both must be online |
| **FTP** | Send files |
| **Newsgroup, blog, wiki, social media** | Share with many |

> Q: Which one needs both people online together: e-mail or a video call?
>
> A **video call**.

## Network commands

![Echo request goes and echo reply comes back. One reply is lost.](img/ping.svg)

![Four routers and then the destination. Router 3 did not answer.](img/tracert.svg)

| Command | Use |
|---|---|
| **ping** | Is the host reachable? Shows **packet loss and round-trip time**. Uses **ICMP** |
| **tracert** (Windows), **traceroute** (Linux, macOS) | Shows every router on the path |
| **ipconfig** (Windows), **ifconfig / ip** (Linux) | Your IP address, mask, gateway |
| **nslookup**, dig | Ask DNS for an IP address |
| **netstat** | Active connections and open ports |
| **arp -a** | ARP table: IP ↔ MAC |
| **route print** (also netstat -r) | Routing table |
| **nmap** | Scans which ports are open |
| **Wireshark, tcpdump** | Capture and read packets |
| **whois** | Who registered a domain |

- Windows ping sends **4** packets and stops. Linux ping goes on until **Ctrl + C**.
- `ipconfig /all` shows the MAC address and DNS. `/release` and `/renew` get a new DHCP address. `/flushdns` clears the DNS cache.
- In tracert, the last line is the destination. Reached at hop 5 → **4 routers** between. `* * *` means that router did not answer. It does **not** prove a break if later hops answer.

> **Past paper (TRE 1):** Ping **summarises packet loss and round-trip delay**. It does **not** check ports. The usual full form is Packet Inter**Net Groper**, not "Generator".

### Finding a fault step by step

![Ping 127.0.0.1, the gateway and 8.8.8.8 work, but the name fails: DNS problem.](img/fault-ladder.svg)

| Test | If it works |
|---|---|
| ping 127.0.0.1 | TCP/IP software is fine |
| ping the gateway | Cable or Wi-Fi is fine |
| ping 8.8.8.8 | Internet connection is fine |
| ping www.example.com | DNS is fine |

If the first three work but the **name fails → DNS problem**.

> Q: Which command shows: (1) your MAC address in Windows, (2) the IP address of a name, (3) open connections?
>
> (1) **ipconfig /all**, (2) **nslookup**, (3) **netstat**.

> Q: Ping: 4 sent, 1 received. What is the loss?
>
> 3 of 4 = **75%**.

> Q: In tracert the destination is at line 8. How many routers are on the way?
>
> **7.**

> Q: 127.0.0.1 works, but the gateway does not. Where do you look?
>
> At the **cable, the Wi-Fi or the local network**.

## Organisations

| Name | Work |
|---|---|
| **W3C** | Web standards (HTML was here, CSS, XML). Started by Tim Berners-Lee |
| **IETF** | Internet protocols, **RFCs** |
| **ICANN** | Domain names and numbers |
| **IANA** | IP blocks, port numbers (part of ICANN) |
| **ISOC** | Internet Society, supports Internet growth |
| **IEEE** | LAN standards (802) |
| **ITU-T** | Telecom standards |

### Network management: FCAPS

![Fault, Configuration, Accounting, Performance, Security.](img/fcaps.svg)

**F**ault (find and repair), **C**onfiguration (settings), **A**ccounting (who used how much), **P**erformance (speed), **S**ecurity.

> Q: Who makes: (1) web standards, (2) RFCs, (3) Wi-Fi and Ethernet standards?
>
> (1) **W3C**, (2) **IETF**, (3) **IEEE**.

> Q: Imran notes how much data each class used this month. Which letter of FCAPS?
>
> **A: Accounting.**

## Quick revision

- Internet = network. WWW = service on it.
- ISDN BRI = 144 kbps. ADSL = download faster.
- URL = scheme, host, port, path, query, fragment.
- .in = NIXI. World = ICANN.
- Static = same for all. Dynamic = made on request. JavaScript = client, PHP = server.
- ping = reachability, tracert = path, nslookup = DNS, netstat = connections, arp -a = MAC table.
- Name fails but IP works → DNS problem.
