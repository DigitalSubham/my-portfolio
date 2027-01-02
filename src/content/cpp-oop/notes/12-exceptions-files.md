# Exceptions & File Handling

**Our story.** The app is almost ready. But Amit types 0 students, and the average needs a division by zero. Then the light goes off, and all the marks are lost. So the last two lessons are: handle errors, and save the data in a file.

## Exception

**Problem:** A cricketer throws the ball. If a friend catches it, the game goes on. If nobody catches it, the ball breaks a window.

![throw 5 goes to catch, the line with C is skipped, and the program goes on after the catch.](img/try-catch-flow.svg)

An **exception** is a problem that happens **while the program runs**, such as divide by zero or not enough memory. Handling it stops the program from ending suddenly.

| Keyword | Work |
|---|---|
| **try** | Holds the code that **may fail** |
| **throw** | **Sends** the exception |
| **catch** | **Receives** and handles it |

Steps: **find (hit) → throw → catch → handle**.

```cpp
int main() {
    cout << "A";
    try {
        cout << "B";
        throw 5;
        cout << "C";               // never runs
    }
    catch (int e) { cout << "D" << e; }
    cout << "E";                   // prints: ABD5E
}
```

> **Past paper (TRE 2):** Code that may cause abnormal termination is written in the **try** block.

### Rules

![Right: first Derived, then Base. Wrong: Base first, and Derived is never reached.](img/catch-order.svg)

![throw 'x' needs catch (char). throw text needs catch (const char *).](img/catch-types.svg)

- A `try` must have **at least one** `catch` just after it. It can have many.
- The first `catch` that matches is used, from **top to bottom**. Only one runs.
- After the catch, the program goes on **after** the try-catch. It does not go back.
- Types must match. `throw 'x'` is **not** caught by `catch (int)`. There is no char → int change here.
- `throw "text"` is caught by `catch (const char *e)`.
- A base class catch also catches **derived** objects. So write **derived first, base later**. If base is first, the program still compiles (with a warning), but the derived catch never runs.
- **`catch (...)`** catches everything. It must be the **last** one. If not, it is an error. It does not give you the value.
- Catch by **reference**: `catch (Error &e)`. An **abstract** class cannot be caught by value.
- C++ can throw **any type**: int, char, string or object. Java can throw only Throwable objects.
- C++ has **no `finally`** and no checked exceptions.

> Q: `try { throw 2.5; } catch (int) { cout << "I"; } catch (double) { cout << "D"; }` What is printed?
>
> **D**

> Q: Where must `catch (...)` stand?
>
> It must be the **last** one.

> Q: Is there a `finally` in C++?
>
> **No.**

### Rethrow

![check(-3) throws, the inner catch sends it again, and the outer catch handles it.](img/rethrow.svg)

`throw;` alone, inside a catch, sends the **same** exception to the outer handler.

```cpp
void check(int n) {
    try { if (n < 0) throw n; cout << "ok "; }
    catch (int) { cout << "inner "; throw; }
}
int main() {
    try { check(5); check(-3); }
    catch (int e) { cout << "outer " << e; }      // prints: ok inner outer -3
}
```

### Stack unwinding

![a and b were made. When the throw happens, first b and then a is destroyed, and then the catch runs.](img/stack-unwinding.svg)

When an exception leaves a function, the **destructors of its local objects run**, last made first. Objects made with `new` are **not** freed.

If a **constructor** throws, its own destructor does **not** run. But the members that are already made are destroyed.

> Q: A function makes `int *p = new int[100];` and then throws. Is this memory freed by itself?
>
> **No.** Only local objects are destroyed. This is a leak.

### If nobody catches it

![throw, no catch fits, terminate() is called, abort() ends the program.](img/no-catch.svg)

`std::terminate()` is called. It calls `abort()` and the program ends suddenly.

### noexcept

`void f() noexcept;` is a promise that no exception leaves f. If one does, `terminate()` is called. It still compiles.

The old form `void f() throw(int);` was removed in **C++17**. The empty form `throw()` was removed in C++20.

### Standard exceptions

![exception is at the top. Under it are logic_error, runtime_error, bad_alloc and bad_cast.](img/exception-family.svg)

Base class: **`std::exception`**. Its function **`what()`** gives the message.

| Group | Classes |
|---|---|
| **logic_error** | out_of_range, invalid_argument, length_error, domain_error |
| **runtime_error** | overflow_error, underflow_error, range_error |
| Direct children | **bad_alloc** (new failed), **bad_cast** (dynamic_cast failed) |

```cpp
double divide(int a, int b) {
    if (b == 0) throw runtime_error("divide by zero");
    return (double)a / b;
}
int main() {
    try { cout << divide(7, 2) << " "; cout << divide(5, 0); }
    catch (exception &e) { cout << e.what(); }        // prints: 3.5 divide by zero
}
```

- In C++, `5 / 0` with ints does **not** throw an exception by itself. It is undefined behaviour. You must check and throw.
- **Synchronous** exceptions come from the program's own code (index out of range, overflow). **Asynchronous** ones come from outside (keyboard interrupt). C++ handles only **synchronous** ones.

> Q: `v.at(100)` on a small vector. Which exception comes?
>
> **`out_of_range`**

> Q: Which function gives the message of an exception?
>
> **`what()`**

> Q: Does `10 / 0` with ints throw a C++ exception?
>
> **No.** You must check and throw.

## Files

**Problem:** Variables live only while the program runs. A file stays, even when the computer is off.

![ifstream brings data from marks.txt into the program. ofstream sends data to result.txt.](img/file-classes.svg)

A **file** keeps data after the program ends. Header: **`<fstream>`**.

| Class | Use | Default mode |
|---|---|---|
| **ifstream** | **Read** from a file | `ios::in` |
| **ofstream** | **Write** to a file | `ios::out` |
| **fstream** | Both | `ios::in \| ios::out` |

Two ways to open:

1. Constructor: `ofstream f("a.txt");`
2. Function: `f.open("a.txt");` Good for using one stream with many files, one after another.

Close with `f.close();`. The destructor also closes it.

### File open modes

![The old file has ABC and we write XY. With out the file has XY. With app it has ABCXY.](img/open-modes.svg)

| Mode | Meaning |
|---|---|
| `ios::in` | Read |
| `ios::out` | Write. **Deletes old data** if used alone |
| `ios::app` | **Append**: always writes at the **end** |
| `ios::ate` | Goes to the end when opened, but can write anywhere |
| `ios::trunc` | **Empties** the file (length 0) |
| `ios::binary` | Binary file |

- Join modes with **`|`** (bitwise OR): `f.open("a.txt", ios::in | ios::out);`
- `ofstream` with `ios::ate` only → old data is **still deleted**. Use `app` to keep it.
- `ios::in | ios::out` does **not** empty the file. The file must already exist.
- Turbo C++ only: `ios::nocreate` = fail if the file is **not there**. `ios::noreplace` = fail if it **is** there.

> **Past paper (TRE 1):** `ios::trunc` = **truncate an existing file to zero**. Two or more modes **can** be joined, and `ios::in` and `ios::out` are modes.

> Q: You want to add one line to an old file. Which mode?
>
> **`ios::app`**

> Q: Which sign joins two modes?
>
> **`|`**

> Q: `ofstream f("a.txt");` a.txt has old data. What happens to it?
>
> It is **deleted**.

### Did the file open?

`if (!f)`, `if (!f.is_open())` or `if (f.fail())`.

### Reading and writing text

![The file has 10, 20 and a new line. The eof loop prints 20 two times.](img/eof-trap.svg)

```cpp
int main() {
    ofstream out("note.txt");
    out << "red rose\nblue sky\n";
    out.close();
    ifstream in("note.txt");
    string line;
    int n = 0;
    while (getline(in, line)) n++;      // reads line by line
    cout << n << " lines";              // prints: 2 lines
}
```

| Function | Work |
|---|---|
| `in >> x` | One word or number. Skips spaces |
| `getline(in, s)` | One line |
| `in.get(ch)` | One character, also space and new line |
| `out.put(ch)` | Writes one character |
| `in.read((char*)&s, sizeof(s))` | Reads a block (**binary**) |
| `out.write((char*)&s, sizeof(s))` | Writes a block (**binary**) |

> **Exam trap:** `while (!in.eof())` runs **one time too many** if there is something, like a new line, after the last value. `eof()` becomes true only **after** a read goes past the end. Use `while (in >> x)`.

> Q: The file has `red rose`. What does `in >> s` read?
>
> Only **`red`**.

### Text and binary files

![The number 12345 takes 5 letters in a text file and 4 bytes in a binary file.](img/text-binary.svg)

| Text | Binary |
|---|---|
| People can read it | Not readable |
| Numbers stored as digits | Same form as in memory |
| `<<`, `>>`, `getline` | `read()`, `write()` |

Do not write objects that have a **pointer** or a `string` with `write()`. Only the address would be saved.

### File pointers

![The get pointer has seekg and tellg. The put pointer has seekp and tellp.](img/get-put-pointers.svg)

| | get pointer (reading) | put pointer (writing) |
|---|---|---|
| **Move** | `seekg()` | `seekp()` |
| **Tell position** | `tellg()` | `tellp()` |

Remember: **g = get, p = put**. Positions start from **0**.

`seekg(distance, from)`: from = `ios::beg` (start), `ios::cur` (now), `ios::end` (end).

| Work | Code |
|---|---|
| 4th record | `f.seekg(3 * sizeof(s));` |
| Go to the end | `f.seekg(0, ios::end);` |
| Number of records | `f.seekg(0, ios::end); n = f.tellg() / sizeof(s);` |
| Change the record just read | `f.seekp(-(int)sizeof(s), ios::cur);` then `write()` |

![Five records in a file. We jump over three and read the fourth.](img/records-in-file.svg)

```cpp
int main() {
    ofstream out("abc.txt"); out << "ABCDEFGH"; out.close();
    ifstream in("abc.txt");
    char ch;
    in.seekg(3);            in.get(ch); cout << ch;      // D
    in.seekg(-2, ios::end); in.get(ch); cout << ch;      // G
    cout << in.tellg();                                  // 7
    // prints: DG7
}
```

![The letters A to H are at places 0 to 7. seekg(3) is D, and two before the end is G.](img/seekg-positions.svg)

**Delete a record:** copy all the other records to a **new file**, then `remove()` the old file and `rename()` the new one. Both functions are in `<cstdio>`.

![Records 1, 2, 3 are in the old file. Only 1 and 3 go to the new file.](img/delete-record.svg)

> Q: The file has `HELLO`. `in.seekg(1); in.get(ch);` What is ch?
>
> **E**

> Q: The size of a file is 400 bytes and one record has 40. How many records?
>
> 400 ÷ 40 = **10**

> Q: Which function tells the place of the put pointer?
>
> **`tellp()`**

### Stream state

![Four boxes: good, eof, fail and bad.](img/stream-states.svg)

| Function | True when |
|---|---|
| `good()` | No problem |
| `eof()` | Read went past the end |
| `fail()` | The last work failed, such as letters in place of a number |
| `bad()` | Serious error |

`clear()` resets the state. Call it before you read again after a failure.

> Q: `cin >> n` wants an int, but the user types `abc`. Which function is true?
>
> **`fail()`**

## Quick revision

- try → throw → catch. `catch (...)` is last.
- Derived catch before base catch.
- `throw;` = send again. Not caught → `terminate()`.
- `what()` gives the message. `new` fails → `bad_alloc`.
- ifstream reads, ofstream writes, fstream does both.
- `app` keeps data, `trunc` empties. Join modes with `|`.
- seekg, tellg = reading. seekp, tellp = writing.
