# Software & Operating Systems

**Our story.** All parts are joined, and Amit presses the power button. But on one computer there is only a black screen with a few words. "Is it broken?" asks Meena. "No," says Imran. "It has a body, but no one to run it. It needs **software**."

**Hardware** is the part you can touch. **Software** is the set of programs that tells the hardware what to do.

A **program** is a group of instructions that directs the computer.

## Types of software

![System software runs the computer, application software does your work, utility software cleans.](img/software-types.svg)

![User, application, operating system and hardware, one under the other.](img/software-layers.svg)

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

![The driver stands between the OS and the printer.](img/driver-translator.svg)

![Firmware, middleware and bloatware.](img/ware-words.svg)

**Defragmentation** puts the scattered pieces of a file together, so a hard disk reads faster. It is not needed for an SSD.

![Before, the pieces of file A are scattered. After, they are together.](img/defrag.svg)

> Q: Is a device driver system software or application software?
>
> **System software**

> Q: The new printer does not work, but the cable is fine. What may be missing?
>
> The **driver**

> Q: BIOS is an example of what?
>
> **Firmware**

## Cloud services

![IaaS is a plot, PaaS is a ready kitchen, SaaS is ready food.](img/cloud-food.svg)

In cloud computing, we use computers and software **over the internet**.

| Model | You get | You manage | Example |
|---|---|---|---|
| **IaaS** (Infrastructure as a Service) | Virtual machines, storage, network | **OS and applications** | Amazon EC2 |
| **PaaS** (Platform as a Service) | A ready place to build and run apps | Only your app and data | Heroku, Google App Engine |
| **SaaS** (Software as a Service) | **Ready-to-use software** | Only your data and settings | **Google Docs**, Gmail |

> **Easy way:** IaaS = an empty plot with electricity. PaaS = a ready kitchen. SaaS = ready food.

> Q: You use Gmail in the browser. Which model is it?
>
> **SaaS**

> Q: You rent an empty virtual machine and put your own OS on it. Which model?
>
> **IaaS**

## Software licences

![A table of open source, freeware, shareware and proprietary software.](img/licence-doors.svg)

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

![A changed GPL copy must stay GPL. A changed MIT copy may be closed.](img/gpl-mit.svg)

**Richard Stallman** started the **GNU Project** (1983) and the **Free Software Foundation (FSF)** (1985).

**Software piracy** means copying, using or sharing software **without the permission** of its owner. It is against the law.

> Q: You may use it free for 30 days, and then you must pay. Which type?
>
> **Shareware**

> Q: It is free of cost, but you cannot see the code. Which type?
>
> **Freeware**

> Q: Who started the GNU Project?
>
> **Richard Stallman**

## What is an operating system?

![The OS in the middle, with CPU time, memory, files, devices, security and the screen around it.](img/os-jobs.svg)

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

> Q: Is MS Office an operating system?
>
> **No.** It is application software.

> Q: Which part of the OS work decides which program gets the CPU?
>
> **Process management**

## Kernel and shell

![The kernel is in the centre, the shell around it, and the user outside.](img/kernel-shell.svg)

| Kernel | Shell |
|---|---|
| The **core** of the OS | The layer that talks to the **user** |
| Stays in memory | Takes commands and passes them to the kernel |
| Manages CPU, memory and devices | Example: Bash, Command Prompt |

> Q: Which one stays in memory and manages the CPU?
>
> The **kernel**

> Q: Is Bash a kernel or a shell?
>
> A **shell**

## Types of operating system

**Problem:** One computer and many jobs. Who goes first? And for how long?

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

![Three similar jobs are put together and run at night.](img/batch-jobs.svg)

![While program A waits for the disk, program B uses the CPU.](img/multiprogram-wait.svg)

![Users A, B and C get small pieces of time in turn.](img/time-slices.svg)

![Multiprocessing: many CPUs in one computer. Distributed: many computers like one.](img/many-cpus.svg)

**Hard and soft real-time:**

- **Hard:** missing the time is a disaster. Example: airbag.
- **Soft:** a small delay is acceptable. Example: video call.

![Hard: airbag. Soft: video call.](img/hard-soft-time.svg)

> Q: Salary slips of all workers are made in one run at night. Which OS type?
>
> **Batch**

> Q: A pacemaker needs which type?
>
> **Real-time** (hard)

> Q: Two CPUs in one computer. Which type?
>
> **Multiprocessing**

## User interface

![CLI: you type commands. GUI: you click on pictures.](img/cli-gui.svg)

| CLI (Command-Line Interface) | GUI (Graphical User Interface) |
|---|---|
| You **type** commands | You **click** icons and menus |
| Uses less memory | Easy for beginners |
| Example: **MS-DOS**, Linux terminal | Example: Windows, macOS |

> Q: MS-DOS: CLI or GUI?
>
> **CLI**

## Booting

![Power, POST, boot loader, kernel, login.](img/boot-steps.svg)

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

![Cold: it was off. Warm: it was on.](img/cold-warm.svg)

> Q: What does POST mean?
>
> **Power-On Self-Test**

> Q: You click on Restart. Cold or warm booting?
>
> **Warm**

> Q: Where is the kernel loaded?
>
> Into **RAM**

## DOS commands

![Internal commands are in memory. External commands are files on the disk.](img/dos-commands.svg)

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

![COPY is internal, XCOPY and DISKCOPY are external.](img/copy-trap.svg)

> Q: Is FORMAT internal or external?
>
> **External**

> Q: Which command shows the files and folders?
>
> **DIR**

> Q: Which command shows what is inside a text file?
>
> **TYPE**

## File systems

**Problem:** Sita wants to put a film of 5 GB on an empty 32 GB pen drive. The computer says, "The file is too large." How can that be?

![FAT32 does not take a file of 5 GB. NTFS and exFAT do.](img/fat-limit.svg)

![Windows uses NTFS, Linux ext4, macOS APFS, and big pen drives exFAT.](img/fs-owners.svg)

A file system decides how files are kept on a disk.

| OS | File system |
|---|---|
| **Windows 10 and 11** | **NTFS** |
| Old Windows, pen drives | FAT32 (one file must be smaller than 4 GB) |
| Large pen drives | exFAT |
| Linux | ext4 |
| macOS | APFS (earlier HFS+) |

> Q: Why did Sita's film not go in?
>
> The pen drive has **FAT32**. One file must be smaller than 4 GB.

> Q: Which file system does Linux use?
>
> **ext4**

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
