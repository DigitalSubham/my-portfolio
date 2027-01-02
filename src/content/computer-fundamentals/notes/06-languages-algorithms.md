# Programming Languages & Algorithms

A computer understands only 0 and 1. This topic explains how our programs reach that form, and how to plan a program.

## Levels of languages

| Level | Example | Main points |
|---|---|---|
| **Machine language** | 10110000 | Only 0s and 1s. **No translator is needed** |
| **Assembly language** | `ADD`, `MOV`, `JMP` | Short words called **mnemonics**. Needs an **assembler** |
| **High-level language** | C, Java, Python, COBOL | Like English. Needs a **compiler or interpreter** |

- Machine and assembly languages are both **low-level** languages.
- Low-level languages are **machine dependent**: a program for one kind of CPU may not run on another.
- High-level programs are easier to move to other computers. This is called **portability**.

**Machine language is:** machine dependent, **difficult** to write, and easy to make errors in. But it runs fast.

## Generations of languages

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

## Translators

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

**Java uses both:** the compiler makes **bytecode**, and the **JVM** runs it.

**JIT (Just-In-Time) compiler:** it changes bytecode into machine code **while the program is running**. So the program becomes faster.

## From source code to a running program

**Preprocessing → Compiling → Linking → Loading**

| Step | Who does it | Work |
|---|---|---|
| 1 | **Preprocessor** | Handles lines with `#`, such as `#include` and `#define` |
| 2 | **Compiler** | Makes the object file |
| 3 | **Linker** | Joins object files and library code into **one executable file** |
| 4 | **Loader** | Brings the executable file from the disk into **RAM** |

Some books show the assembler as a separate step between the compiler and the linker.

> **Do not mix:** the **linker joins**. The **loader loads** into memory.

## Types of errors

| Error | When it is found | Example |
|---|---|---|
| **Syntax error** | While compiling | Missing semicolon in C |
| **Runtime error** | While running | **Dividing by zero** |
| **Logical error** | Program runs, but the answer is **wrong** | Using + in place of − |

- The compiler catches syntax errors.
- The compiler does **not** catch logical errors. They are the hardest to find.
- **Bug** = a mistake in a program. **Debugging** = finding and removing it.

## Algorithm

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

## Pseudocode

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

## Flowchart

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

## Small facts from past papers

- **HTML** is the language a browser uses to show web pages. It is a **markup** language, with CSS for style and JavaScript for action.
- **cout** in C++ means **character output**. It sends output to the screen. `cin` takes input.
- A computer program consists of **algorithms written in a computer language**.

## Quick revision

- Mnemonics belong to assembly language.
- 1GL machine, 2GL assembly, 3GL C and Python, 4GL SQL, 5GL Prolog.
- Compiler = whole program. Interpreter = one line at a time.
- Linker joins, loader loads.
- Preprocess → compile → link → load.
- Divide by zero = runtime error. Wrong formula = logical error.
- Finiteness = the algorithm must end.
- Oval = start/stop, parallelogram = I/O, diamond = decision.
