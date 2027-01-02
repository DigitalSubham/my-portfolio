# C++ Basics & Data Types

**Our story.** Sunrise School wants its own small app for marks, fees and attendance. Imran, the computer teacher, decides to write it in C++. Ravi, Meena and Amit learn the language with him. In this note they write their very first program.

All examples in these C++ notes start with `#include <iostream>` and `using namespace std;`, even when the lines are not shown.

## History

**Problem:** Imran likes C because it is fast. But big programs in C become hard to manage. Bjarne Stroustrup had the same problem in 1979.

![A time line: 1979 C with Classes, 1983 the name C++, 1998 the first standard, then 2011, 2017 and 2020.](img/cpp-history.svg)

- Made by **Bjarne Stroustrup** at **AT&T Bell Laboratories**, USA.
- Started in **1979** as **"C with Classes"**. Renamed **C++ in 1983**. `++` means "one step more than C".
- It took the idea of classes from **Simula 67**, the first object-oriented language.

| Standard | Main new things |
|---|---|
| **C++98** | First ISO standard. Templates, exceptions, STL, namespaces |
| **C++11** | `auto`, `nullptr`, lambda, smart pointers, `enum class`, `override`, `final`, move |
| **C++14** | Small improvements to C++11 |
| **C++17** | `inline` variables, guessing the class template type, `register` removed |
| **C++20** | Concepts, modules, coroutines, ranges |

> **Past paper (TRE 2):** C++ was created by **Bjarne Stroustrup**. (Dennis Ritchie created C.) C++ uses the **bottom-up** approach. A language in which you can create new data types is called **extensible**.

> Q: What was the first name of C++?
>
> **C with Classes.**

> Q: Which language gave the idea of classes?
>
> **Simula 67.**

> Q: Did C++ get its name in 1979 or in 1983?
>
> In **1983**.

## C vs C++

![C++ is almost all of C, plus classes, new, references, overloading, templates, exceptions and namespaces.](img/c-to-cpp.svg)

| C | C++ |
|---|---|
| Procedural | Procedural **and** object-oriented (multi-paradigm) |
| Top-down | Bottom-up |
| `printf`, `scanf` | `cout`, `cin` |
| `malloc`, `free` | `new`, `delete` (malloc also works) |
| No classes, references, overloading, templates, exceptions or namespaces | Has all of these |
| `'A'` is an int | `'A'` is a **char**, so `sizeof('A')` is 1 |

C++ is **almost** a superset of C. Most C programs run in C++, but not all. These are fine in C but an **error in C++**:

| C code | Why C++ refuses it |
|---|---|
| `int *p = malloc(4);` | `void*` needs a cast: `(int*)malloc(4)` |
| `char s[3] = "abc";` | No room for `'\0'` |
| `int class = 5;` | `class`, `this`, `virtual` and `new` are keywords |
| `Day d = 2;` (enum) | An int does not become an enum by itself |
| `const int n;` | A const must get a value at once |
| Calling a function that is not declared | A prototype is needed first |
| `int x; int x;` outside all functions | It is a second definition |

`int f();` means **no arguments** in C++. In older C (up to C17) it means "arguments not told".

> Q: What is `sizeof('A')` in C++, and why?
>
> **1**, because `'A'` is a **char** in C++. In C it is an int.

> Q: `int *p = malloc(4);` is fine in C. Why not in C++?
>
> `void*` needs a **cast** in C++.

## Structure of a program

![A small program. Each line has a note: bring the tools, short names, the start, print Hello, and return 0.](img/program-parts.svg)

Usual order: **include files → class declaration → member function definitions → main()**.

```cpp
#include <iostream>        // header file
using namespace std;       // lets us write cout, not std::cout
int main() {
    cout << "Hello";       // prints: Hello
    return 0;              // 0 = success
}
```

- `main()` must return **int**. `void main()` is accepted only by old compilers such as Turbo C++.
- If `return 0;` is missing in `main`, C++ adds it by itself.
- Comments: `//` for one line, `/* ... */` for many lines. `/* */` comments cannot be nested.
- A variable can be declared **anywhere**. `for (int i = 0; ...)` makes `i` live only inside the loop.

### From source to running program

![a.cpp goes to the compiler and becomes a.obj. The linker makes a.exe. Then it runs and prints Hello.](img/compile-steps.svg)

Source `.cpp` → (compiler) → object file `.obj` or `.o` → (linker) → `.exe`

Extensions `.cpp`, `.cc` and `.cxx` are all C++ source files. A header you write yourself uses **.h** and is included with quotes: `#include "my.h"`.

> Q: Which tool joins the object files into one program?
>
> The **linker**.

### Types of error

![Syntax and semantic errors come while compiling, linker errors while linking, run-time errors while running. Nobody tells a logical error.](img/error-types.svg)

| Error | Found when | Example |
|---|---|---|
| **Syntax** | Compiling | Missing `;` |
| **Semantic** | Compiling | Using a variable that is not declared |
| **Linker** | Linking | Function is declared and called, but its body is missing |
| **Run-time** | Running | Endless recursion, using a deleted pointer |
| **Logical** | Never reported | Wrong formula, so a wrong answer |

> Q: Ravi writes `avg = a + b / 2;` in place of `(a + b) / 2`. Which error is it?
>
> A **logical** error. The program runs but the answer is wrong.

> Q: Meena forgets one semicolon. Which error?
>
> A **syntax** error.

> Q: A function is declared and called, but it has no body. Which error?
>
> A **linker** error.

### Turbo C++ facts (old DOS compiler)

| Key | Work |
|---|---|
| **Ctrl + F9** | Compile and **run** |
| **Alt + F9** | Compile only |
| **Alt + F5** | See the output screen |
| **F2 / F3** | Save / open |

- It uses `<iostream.h>`, accepts `void main()`, and has **no namespaces**.
- `getch()` reads a key **without** showing it. `getche()` reads it and **shows** it (e = echo). `clrscr()` clears the screen. All three need `<conio.h>`.
- Messages: missing semicolon → **Statement missing ;**, not declared → **Undefined symbol**, wrong header name → **Unable to open include file**, `<conio.h>` forgotten → **Function 'clrscr' should have a prototype**.

> **Past paper (TRE 1):** Compile and run = **Ctrl + F9**. The extension of a user-defined header file is **.h**. "Which message comes if a semicolon is missing?" had the answer **None of the above**, because the text depends on the compiler.

## cin, cout, cerr, clog

![Data comes from the keyboard through cin. cout goes to the screen, clog waits in a buffer and cerr goes at once.](img/stream-objects.svg)

These are **objects**, not keywords and not functions. They are declared in `<iostream>`.

| Object | Class | Use |
|---|---|---|
| `cin` | istream | Input |
| `cout` | ostream | Output |
| `cerr` | ostream | Errors, **not buffered** (shown at once) |
| `clog` | ostream | Log messages, buffered |

> Q: The program may crash soon, and you must see the message. cerr or clog?
>
> **cerr**, because it is not buffered.

> Q: Is `cout` a keyword?
>
> **No.** It is an **object** of class ostream.

## Namespace

**Problem:** There is a Ravi in class 9A and also a Ravi in class 9B. How do we call the right one? We say "9A, Ravi".

![Box A has x = 10 and box B has x = 99. We write A::x and B::x.](img/namespace-boxes.svg)

A **namespace** is a named box for names, so that two same names do not clash.

```cpp
namespace A { int x = 10; }
namespace A { int y = 5; }        // the same box can be opened again
int main() {
    cout << A::x + A::y;          // prints: 15
    return 0;
}
```

- `using namespace std;` brings in all names. `using std::cout;` brings in only `cout`, so `endl` must still be written `std::endl`.
- Namespaces can be nested: `school::office::code`. A short name is allowed: `namespace so = school::office;`
- A namespace without a name can be used only in its own file.
- A **local variable wins** over a name that came from `using namespace`.

> Q: You wrote only `using std::cout;`. Can you now write `endl` alone?
>
> **No.** Write `std::endl`.

## Data types

![Built-in types, user-defined types and derived types in three boxes.](img/type-groups.svg)

| Group | Types |
|---|---|
| **Built-in** | int, char, float, double, bool, void, wchar_t |
| **User-defined** | class, struct, union, enum |
| **Derived** | array, function, pointer, **reference** |

- **bool:** any non-zero value becomes `true` (1), and zero becomes `false` (0). So `bool b = -3;` stores 1. In sums, true counts as 1.
- **wchar_t:** for wide characters, written `L'A'`. It is a keyword in C++.
- **auto:** the compiler finds the type from the value. `auto x;` with no value is an error.
- **Dynamic initialisation:** giving a first value that is known only at run time, such as `float area = 3.14 * r * r;`.

```cpp
int main() {
    auto a = 7 / 2;       // int 3
    auto b = 7 / 2.0;     // double 3.5
    auto c = 'A' + 1;     // int 66
    cout << a << " " << b << " " << c;   // prints: 3 3.5 66
}
```

### Constants

| Way | Point |
|---|---|
| `const int N = 5;` | Has a type, follows scope, must get a value at once |
| `constexpr int M = 5;` | The value must be known **while compiling** |
| `#define N 5` | Only text replacement. No type check |
| `enum { N = 5 };` | Names for int values |

> Q: Which one has no type check: `const int N = 5;` or `#define N 5`?
>
> **`#define`.** It only replaces text.

> Q: What is the type of `auto x = 5 / 2.0;`?
>
> **double**, with value 2.5.

### Storage classes

![A normal variable prints 1 1 1 in three calls. A static variable prints 1 2 3.](img/static-local.svg)

| Word | Meaning |
|---|---|
| `static` | Keeps its value between calls. Starts at 0 |
| `extern` | The variable is defined in another place |
| `register` | Old hint for speed. **Removed in C++17** |
| `mutable` | This member can change even in a const object |
| `auto` | Old meaning "local variable". Since C++11: find the type |

> Q: A function has `static int n = 10; n += 5; cout << n;`. It is called two times. What is printed?
>
> **15** and then **20**.

## Reference

**Problem:** At home Ravi is called "Guddu". Two names, but only one boy. If Guddu gets a sweet, Ravi has it.

![The box a has a second name r. After r = b, the value 8 is copied into a.](img/reference-nickname.svg)

A **reference** is a **second name** for the same variable.

```cpp
int main() {
    int a = 5, b = 8;
    int &r = a;            // r is another name of a
    r = b;                 // copies 8 into a. r does NOT move to b
    b = 20;
    cout << a << " " << b << " " << r;   // prints: 8 20 8
}
```

| Reference | Pointer |
|---|---|
| Must get a variable at once | Can be set later |
| Can never move to another variable | Can point to another variable later |
| Cannot be null | Can be null |
| Used like a normal variable | Needs `*` to get the value |
| `sizeof` gives the size of the variable | `sizeof` gives the size of the pointer |

![A reference is a second name on the same box. A pointer is its own box with an address.](img/reference-pointer.svg)

`int &s = 10;` is an **error**, but `const int &s = 10;` is fine. A const reference can hold a fixed value.

> Q: `int a = 3; int &r = a; r++;` What is a?
>
> **4.** r is another name of a.

> Q: Is `int &r;` allowed?
>
> **No.** A reference must get a variable at once.

## Type casting

![The four casts with one short line for each.](img/four-casts.svg)

| Cast | Use |
|---|---|
| `static_cast<int>(9.9)` | Normal conversion, checked while **compiling** |
| `dynamic_cast<D*>(p)` | Base to derived, checked at **run time**. Gives `nullptr` if wrong |
| `const_cast` | The only one that can **remove const** |
| `reinterpret_cast` | Treats the bits as another type. Risky |

Old forms also work: `(int)9.9` and `int(9.9)`. Going to int **cuts** the decimal part: 9.99 → 9.

> Q: Which cast can remove const?
>
> **`const_cast`.**

> Q: Which cast is checked at run time?
>
> **`dynamic_cast`.**

> Q: What is `int(7.99)`?
>
> **7.** The decimal part is cut.

## The string class

![The word banana with index 0 to 5. substr(1, 3) takes the letters a n a.](img/string-index.svg)

Needs `<string>`. Take `string s = "banana";`

| Code | Result |
|---|---|
| `s.length()` or `s.size()` | 6 (no `'\0'` counted) |
| `s + "!"` | `banana!` (joins) |
| `s.substr(1, 3)` | `ana` (start at 1, take **3 letters**) |
| `s.find("an")` | 1. If not found: `string::npos` |
| `s.rfind('a')` | 5 (searches from the end) |
| `s.insert(0, "a ")` | Puts text at a place |
| `s.erase(0, 2)` | Removes 2 letters from 0 |
| `s.replace(0, 2, "X")` | Replaces 2 letters from 0 |
| `s == t`, `s < t` | Compares like a dictionary |
| `s.compare(t)` | 0 if equal, negative if s comes first |
| `s.at(10)` | Checks the index and **throws out_of_range** |
| `s[10]` | Does **not** check |
| `s.c_str()` | Gives a C-style `const char*` |
| `s.empty()` | true if there is no letter |

`sizeof` of `char a[] = "C++"` is **4**, because `'\0'` is counted. `strlen(a)` is 3.

### Reading text

![In "Ram Kumar", cin takes Ram. getline takes the space and Kumar.](img/cin-getline.svg)

| Code | What it reads |
|---|---|
| `cin >> s` | One **word**. Skips spaces before it, stops at a space |
| `getline(cin, s)` | The full line, with spaces |
| `cin.getline(buf, 10)` | At most **9** letters + `'\0'` |
| `cin.getline(buf, 20, ' ')` | Stops at a space, and removes that space |
| `cin.get(ch)` | One character, **even a space** |

If the input is `Ram Kumar`, then `cin >> a; getline(cin, b);` gives a = `Ram` and b = ` Kumar` (6 letters, with the space).

> **Past paper (TRE 2):** To read one character we write `cin.get(ch)`. The options had only `get(ch)` without `cin`, so the answer was **None of the above**.

> Q: `string s = "computer"; cout << s.substr(3, 3);` What is printed?
>
> **`put`**: start at index 3 and take 3 letters.

> Q: The user types `Amit Raj`. What does `cin >> s` store?
>
> Only **`Amit`**.

> Q: `s.at(50)` and `s[50]` on a short string: which one throws an exception?
>
> **`s.at(50)`**

## Header files

![string.h becomes cstring, and math.h becomes cmath.](img/header-rename.svg)

| Turbo C++ | Standard C++ | Has |
|---|---|---|
| iostream.h | `<iostream>` | cin, cout |
| iomanip.h | `<iomanip>` | setw, setprecision, setfill |
| fstream.h | `<fstream>` | File classes |
| string.h | `<cstring>` | strlen, strcpy, strcmp, strcat |
| ctype.h | `<cctype>` | toupper, tolower, isalpha, isdigit |
| math.h | `<cmath>` | sqrt, pow, fabs |
| stdlib.h | `<cstdlib>` | rand, malloc, exit, atoi |
| – | `<string>` | The string class |

Rule for C headers: **drop `.h` and put `c` in front**. `<cstring>` and `<string>` are two different headers.

- Turbo C++ only: `strupr()` = capitals, `strlwr()` = small letters, `strrev()` = reverse, `strcmpi()` = compare, ignoring capital and small.
- Turbo C++ `random(n)` gives **0 to n − 1**. So `random(5) + 10` gives **10 to 14**. The standard way is `rand() % 5 + 10`.

![The five possible values 10, 11, 12, 13 and 14.](img/random-range.svg)

> Q: Which header has `setw`?
>
> **`<iomanip>`**

> Q: Turbo C++: what can `random(6) + 1` give?
>
> **1 to 6**, like a dice.

## Quick revision

- Stroustrup, Bell Labs, 1979 C with Classes, 1983 C++, first ISO standard 1998.
- C++ is not a perfect superset of C.
- `cout` is an object, not a keyword. `cerr` is not buffered.
- A reference must be set at once and never moves.
- `dynamic_cast` is checked at run time. `const_cast` removes const.
- `cin >>` reads one word. `getline` reads a line.
- Ctrl + F9 = run, Alt + F9 = compile.
