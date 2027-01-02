# Software & Operating Systems

**Hardware** is the part you can touch. **Software** is the set of programs that tells the hardware what to do.

A **program** is a group of instructions that directs the computer.

## Types of software

| Type | Work | Examples |
|---|---|---|
| **System software** | Runs the computer and manages hardware | Operating system, device drivers, compilers |
| **Application software** | Does a user's task | MS Word, Excel, browser, games |
| **Utility software** | Keeps the computer in good condition | Antivirus, disk clean-up, backup, defragmenter |

- Utility software is usually counted **under system software**.
- Application software does not use the hardware directly. It works **through the operating system**.
- A **spreadsheet**, PowerPoint and Chrome are application software. The Linux **kernel** is system software.

**Useful words:**

| Word | Meaning |
|---|---|
| **Device driver** | Lets the OS control one device, such as a printer. It is **system software** |
| **Firmware** | Software kept in a hardware chip (ROM or flash). Example: **BIOS** |
| **Middleware** | Sits **between** applications and helps them talk to each other |
| **Bloatware** | Unwanted apps already installed on a new phone or laptop |
| **Malware** | Harmful software, such as a virus |

**Defragmentation** puts the scattered pieces of a file together, so a hard disk reads faster. It is not needed for an SSD.

## Cloud services

In cloud computing, we use computers and software **over the internet**.

| Model | You get | You manage | Example |
|---|---|---|---|
| **IaaS** (Infrastructure as a Service) | Virtual machines, storage, network | **OS and applications** | Amazon EC2 |
| **PaaS** (Platform as a Service) | A ready place to build and run apps | Only your app and data | Heroku, Google App Engine |
| **SaaS** (Software as a Service) | **Ready-to-use software** | Only your data and settings | **Google Docs**, Gmail |

> **Easy way:** IaaS = an empty plot with electricity. PaaS = a ready kitchen. SaaS = ready food.

## Software licences

| Type | Free of cost? | Source code given? | Example |
|---|---|---|---|
| **Open source** | Usually, but it **can be sold** | **Yes**. You can see, change and share it | Linux, Firefox, GIMP, VLC |
| **Freeware** | **Yes** | Usually **no** | Adobe Acrobat Reader, Google Chrome |
| **Shareware** | Only for a **trial** | No | WinZip, WinRAR |
| **Proprietary** (closed source) | Usually paid | **No** | Windows, MS Office, Photoshop, macOS |
| **Public domain** | Yes | Nobody claims copyright | **SQLite** |

> **Exam traps:**
> - Open source does **not** mean "no licence". It always has a licence.
> - **Freeware** is free of cost, but you cannot see or change the code.
> - VLC and GIMP are **open source**, not public domain.

**Open-source licences:** GPL, MIT, Apache.

- **GPL is a copyleft licence.** If you change a GPL program and give it to others, you must also give it under the GPL with the source code.
- **MIT** is more relaxed. You can use the code even in closed software, if you keep the licence note.

**Richard Stallman** started the **GNU Project** (1983) and the **Free Software Foundation (FSF)** (1985).

**Software piracy** means copying, using or sharing software **without the permission** of its owner. It is against the law.

## What is an operating system?

An **operating system (OS)** manages the hardware and helps the user and programs to use it. It is the link between the **user and the hardware**.

**Work of an OS:**

- **Process management:** which program gets the CPU
- **Memory management:** which program gets how much RAM
- **File management:** folders, files and permissions
- **Device management:** printer, disk, keyboard
- **Security:** user login and protection
- **User interface:** the way we give commands

> **Not the work of an OS:** compiling a C program. That is done by a compiler.

**Examples:** Windows, Linux, Ubuntu, macOS, Unix, Android, iOS, MS-DOS. MS Office and Oracle are not operating systems.

## Kernel and shell

| Kernel | Shell |
|---|---|
| The **core** of the OS | The layer that talks to the **user** |
| Stays in memory | Takes commands and passes them to the kernel |
| Manages CPU, memory and devices | Example: Bash, Command Prompt |

## Types of operating system

| Type | Main idea | Example of use |
|---|---|---|
| **Batch** | Similar jobs are grouped and run **without the user** | Payroll, old bank work |
| **Multiprogramming** | Many programs are kept in memory. When one waits for I/O, the CPU takes another | CPU does not sit idle |
| **Time-sharing** (multitasking) | Each user gets a **small slice of CPU time** in turn | Many users on one computer |
| **Multiprocessing** | **Two or more CPUs** work together | Servers |
| **Real-time** | Must answer within a **fixed time** | Airbag, pacemaker, rocket |
| **Distributed** | Many connected computers work like **one** | Large systems |
| **Network** | Gives file and printer sharing over a network | Windows Server |
| **Embedded** | Made for one device | Washing machine, smart TV |
| **Mobile** | For phones | Android, iOS |

**Hard and soft real-time:**

- **Hard:** missing the time is a disaster. Example: airbag.
- **Soft:** a small delay is acceptable. Example: video call.

## User interface

| CLI (Command-Line Interface) | GUI (Graphical User Interface) |
|---|---|
| You **type** commands | You **click** icons and menus |
| Uses less memory | Easy for beginners |
| Example: **MS-DOS**, Linux terminal | Example: Windows, macOS |

## Booting

Booting means starting the computer and loading the OS into RAM.

1. Power is switched on.
2. **BIOS/UEFI** runs **POST** (Power-On Self-Test). It checks RAM, keyboard and other parts.
3. The **boot loader** (bootstrap program) starts.
4. The **OS kernel** is loaded into RAM.
5. The login screen comes.

| Cold booting | Warm booting |
|---|---|
| Starting a computer that was **off** | **Restarting** a computer that is already on |
| By the power button | By Restart or Ctrl + Alt + Del in old PCs |

**BIOS** = Basic Input/Output System. **UEFI** is its newer form.

## DOS commands

| Internal commands | External commands |
|---|---|
| Kept inside **COMMAND.COM**, already in memory | Kept as **separate files** on the disk |
| CLS, DIR, COPY, DEL, REN, TYPE, MD, CD, RD, DATE, TIME, VER | **FORMAT, CHKDSK, XCOPY, DISKCOPY**, TREE, ATTRIB, EDIT |

| Command | Work |
|---|---|
| CLS | Clears the screen |
| DIR | Shows files and folders |
| TYPE | Shows what is inside a text file |
| REN | Changes a file name |
| MD, CD, RD | Make, change, remove a directory |
| FORMAT | Prepares a disk. It erases the data |
| CHKDSK | Checks a disk |

> **Exam trap:** **COPY** is internal. **XCOPY** and **DISKCOPY** are external.

## File systems

A file system decides how files are kept on a disk.

| OS | File system |
|---|---|
| **Windows 10 and 11** | **NTFS** |
| Old Windows, pen drives | FAT32 (one file must be smaller than 4 GB) |
| Large pen drives | exFAT |
| Linux | ext4 |
| macOS | APFS (earlier HFS+) |

## Quick revision

- Driver and OS = system software. Word and browser = application software.
- Firmware = software in a chip, such as BIOS.
- Freeware: free, but no code. Shareware: try, then pay.
- GPL = changed copies must also be GPL.
- SQLite = public domain.
- Kernel = core. Shell = user's commands.
- POST is done by BIOS/UEFI.
- Restart = warm booting.
- Windows uses NTFS.
- CHKDSK, FORMAT, XCOPY = external commands.
