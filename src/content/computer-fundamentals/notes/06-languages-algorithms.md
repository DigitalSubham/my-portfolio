# Programming Languages & Algorithms

**Our story.** The computers are running. Now the children want to make their own small program: type two marks, and the computer says which one is bigger. Ravi writes in English on the screen, "Please tell me the bigger one." Nothing happens. In which language must we speak?

A computer understands only 0 and 1. This topic explains how our programs reach that form, and how to plan a program.

## Levels of languages

![Machine language at the bottom, assembly in the middle, high-level at the top.](img/language-levels.svg)

| Level | Example | Main points |
|---|---|---|
| **Machine language** | 10110000 | Only 0s and 1s. **No translator is needed** |
| **Assembly language** | `ADD`, `MOV`, `JMP` | Short words called **mnemonics**. Needs an **assembler** |
| **High-level language** | C, Java, Python, COBOL | Like English. Needs a **compiler or interpreter** |

- Machine and assembly languages are both **low-level** languages.
- Low-level languages are **machine dependent**: a program for one kind of CPU may not run on another.
- High-level programs are easier to move to other computers. This is called **portability**.

![Low-level code runs on one kind of CPU. High-level code can go to many.](img/portability.svg)

**Machine language is:** machine dependent, **difficult** to write, and easy to make errors in. But it runs fast.

> Q: Which language needs no translator?
>
> **Machine language**

> Q: What are the short words like MOV and ADD called?
>
> **Mnemonics**

> Q: Is assembly language low-level or high-level?
>
> **Low-level**

## Generations of languages

![1GL machine, 2GL assembly, 3GL C and Python, 4GL SQL, 5GL Prolog.](img/language-generations.svg)

![3GL says how to do it. 4GL says only what you want.](img/how-or-what.svg)

| Generation | Name | Example |
|---|---|---|
| **1GL** | Machine language | 0s and 1s |
| **2GL** | Assembly language | MOV, ADD |
| **3GL** | High-level, general purpose | FORTRAN, C, C++, Java, **Python** |
| **4GL** | You say **what** you want, not how | **SQL** |
| **5GL** | Based on logic and used in AI | **Prolog** |

**Order:** Machine → Assembly → C → SQL → Prolog.

> **Exam trap:** some notes put Python in 4GL. Python is a general-purpose high-level language, so its usual place is **3GL**.

**Structured programming** means writing a program in clear blocks, using **sequence, decision and loop**, and avoiding `goto`. In the TRE 1 paper, the answer for structured code was **Pascal**.

![Sequence, decision and loop.](img/three-blocks.svg)

> Q: SQL belongs to which generation?
>
> **4GL**

> Q: Which language is an example of 5GL?
>
> **Prolog**

> Q: Name the three blocks of structured programming.
>
> **Sequence, decision and loop**

## Translators

**Problem:** A guest from Japan comes to the school. You can translate the whole speech on paper, or sentence by sentence while the guest speaks.

![Assembler, compiler and interpreter, and what each one changes.](img/three-translators.svg)

![The compiler translates the whole book. The interpreter translates each sentence.](img/book-or-speaker.svg)

| Translator | Changes | Into |
|---|---|---|
| **Assembler** | Assembly language | Machine language |
| **Compiler** | High-level language, the **whole program together** | Object code or machine code |
| **Interpreter** | High-level language, **one statement at a time** | Runs it at once |

The program you write is the **source code**. The translated program is the **object code**.

**Compiler and interpreter**

| Point | Compiler | Interpreter |
|---|---|---|
| Translates | Whole program before running | One statement at a time |
| Errors | Shown together after checking | Stops at the first error it reaches |
| Object file | **Made** | **Not made** |
| Speed of running | Faster | Slower |
| Needed while running? | **No** | **Yes** |
| Example | C, C++ | Python, BASIC (the usual exam examples) |

![The compiler shows two errors together. The interpreter stops at the first one.](img/error-stop.svg)

**Java uses both:** the compiler makes **bytecode**, and the **JVM** runs it.

**JIT (Just-In-Time) compiler:** it changes bytecode into machine code **while the program is running**. So the program becomes faster.

![Java source goes to the compiler, becomes bytecode, and the JVM runs it.](img/java-both.svg)

> Q: Which translator makes an object file?
>
> The **compiler**

> Q: Which translator must be there each time the program runs?
>
> The **interpreter**

> Q: What runs Java bytecode?
>
> The **JVM**

## From source code to a running program

![Preprocess, compile, link and load.](img/build-line.svg)

**Preprocessing → Compiling → Linking → Loading**

| Step | Who does it | Work |
|---|---|---|
| 1 | **Preprocessor** | Handles lines with `#`, such as `#include` and `#define` |
| 2 | **Compiler** | Makes the object file |
| 3 | **Linker** | Joins object files and library code into **one executable file** |
| 4 | **Loader** | Brings the executable file from the disk into **RAM** |

Some books show the assembler as a separate step between the compiler and the linker.

> **Do not mix:** the **linker joins**. The **loader loads** into memory.

![The linker joins files. The loader brings the program from the disk to RAM.](img/linker-loader.svg)

> Q: Who handles `#include`?
>
> The **preprocessor**

> Q: Who joins the library code?
>
> The **linker**

> Q: Who brings the program into RAM?
>
> The **loader**

## Types of errors

![Syntax: no semicolon. Runtime: 10 divided by 0. Logical: wrong sign.](img/three-errors.svg)

| Error | When it is found | Example |
|---|---|---|
| **Syntax error** | While compiling | Missing semicolon in C |
| **Runtime error** | While running | **Dividing by zero** |
| **Logical error** | Program runs, but the answer is **wrong** | Using + in place of − |

- The compiler catches syntax errors.
- The compiler does **not** catch logical errors. They are the hardest to find.
- **Bug** = a mistake in a program. **Debugging** = finding and removing it.

![Bug, find, fix.](img/bug-debug.svg)

> Q: The program runs, but the average is wrong. Which error is it?
>
> A **logical error**

> Q: Which error does the compiler find?
>
> A **syntax error**

## Algorithm

![Boil water, add tea, add milk, stop.](img/algorithm-tea.svg)

An **algorithm** is a step-by-step method to solve a problem. A **program** is an algorithm written in a computer language.

**Properties of a good algorithm:**

| Property | Meaning |
|---|---|
| **Input** | Zero or more inputs |
| **Output** | At least one output |
| **Definiteness** | Every step is clear |
| **Finiteness** | It must **stop after a limited number of steps** |
| **Effectiveness** | Every step can really be done |

It does **not** have to be written in a programming language. Simple English is fine.

**Example:** find the bigger of two numbers.

1. Start
2. Read A and B
3. If A > B, print A. Otherwise print B
4. Stop

> Q: A method never ends. Which property is missing?
>
> **Finiteness**

> Q: Must an algorithm have at least one input?
>
> **No.** Zero inputs are allowed. But it needs at least one **output**.

## Pseudocode

![Algorithm in words, pseudocode, flowchart, and program.](img/three-writings.svg)

Pseudocode writes an algorithm in **simple English-like lines**.

```text
READ A, B
IF A > B THEN
    PRINT A
ELSE
    PRINT B
END IF
```

- It has **no fixed grammar** of any language.
- The computer **cannot run it** directly.

> Q: Can the computer run pseudocode?
>
> **No.**

## Flowchart

![Oval, parallelogram, rectangle and diamond, and what they mean.](img/flow-symbols.svg)

A flowchart is a **picture** of an algorithm.

| Symbol | Name | Use |
|---|---|---|
| **Oval** | Terminal | **Start and stop** |
| **Parallelogram** | Input/Output | Read and print |
| **Rectangle** | Process | Calculation |
| **Diamond** | Decision | Yes or no question |
| **Arrow** | Flow line | Direction |
| **Small circle** | Connector | Joins two parts of a chart |

**Solve a flowchart:** A = 7, B = 12. Is A > B? If yes, print A − B. If no, print B − A.

7 > 12 is **No**, so print 12 − 7 = **5**.

![Start, the question 7 > 12, the answer no, B minus A = 5, stop.](img/flow-solve.svg)

> Q: Which symbol is used for a question?
>
> The **diamond**

> Q: Which symbol is used for printing?
>
> The **parallelogram**

> Q: In the same flowchart, A = 9 and B = 4. What is printed?
>
> 9 > 4 is yes, so 9 − 4 = **5**

## Small facts from past papers

![HTML is the walls, CSS the paint, JavaScript the lights and doors.](img/web-three.svg)

- **HTML** is the language a browser uses to show web pages. It is a **markup** language, with CSS for style and JavaScript for action.
- **cout** in C++ means **character output**. It sends output to the screen. `cin` takes input.
- A computer program consists of **algorithms written in a computer language**.

> Q: Is HTML a programming language or a markup language?
>
> A **markup language**

## Quick revision

- Mnemonics belong to assembly language.
- 1GL machine, 2GL assembly, 3GL C and Python, 4GL SQL, 5GL Prolog.
- Compiler = whole program. Interpreter = one line at a time.
- Linker joins, loader loads.
- Preprocess → compile → link → load.
- Divide by zero = runtime error. Wrong formula = logical error.
- Finiteness = the algorithm must end.
- Oval = start/stop, parallelogram = I/O, diamond = decision.
