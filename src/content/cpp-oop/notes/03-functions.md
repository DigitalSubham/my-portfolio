# Functions in C++

**Our story.** Every week Meena writes the same ten lines to find an average. Imran says, "Write them once, give them a name, and call the name." This named work is a function.

A **function** is a named block of code that does one job. It is written once and used many times.

![Three lines of code: the prototype is a promise, the definition does the work, and the call uses it.](img/function-parts.svg)

| Part | Example |
|---|---|
| **Prototype** (declaration) | `int add(int, int);` |
| **Definition** | `int add(int a, int b) { return a + b; }` |
| **Call** | `add(2, 3)` |

- In C++ a function must be **declared before** it is called. If not, it is a **compile error**.
- In a prototype the parameter **names are optional**. Types are needed.
- If the prototype is there but the body is missing, and the function is called, we get a **linker error** (undefined reference).
- Values in the call are **actual** arguments. Names in the definition are **formal** parameters.

## Three ways to pass values

**Problem:** Meena gives her mark sheet to Amit. If she gives a photocopy, he can spoil only the copy. If she gives the real paper, he can change it.

![By value, a works on a copy. By reference, b is another name of y. By address, c points to z.](img/three-ways.svg)

| Way | Written as | Does the caller's variable change? |
|---|---|---|
| By **value** | `void f(int a)` | **No.** It works on a copy |
| By **reference** | `void f(int &a)` | **Yes** |
| By **address** (pointer) | `void f(int *a)` | **Yes**, using `*a` |

```cpp
void change(int a, int &b, int *c) { a += 10; b += 10; *c += 10; }
int main() {
    int x = 1, y = 2, z = 3;
    change(x, y, &z);
    cout << x << " " << y << " " << z;     // prints: 1 12 13
}
```

- Passing a big object by reference is faster, because nothing is copied.
- **`const string &s`** = no copy **and** the function cannot change it. This is the best way for big objects.
- `void f(int &x)` cannot take `f(5)` or `f(a + 1)`. These are temporary values. `const int &x` can take them.
- C has no reference parameters. C has only value and pointer.

> **Past paper (TRE 2):** `void square(int *x, int *y) { int old = *x; *x = old * --(*y); }` called as `square(&number, &number)` with number = 30. Both pointers point to the **same** variable. So 30 × 29 = **870**.

![The pointers x and y both point to the variable number.](img/same-number.svg)

### Returning a reference

![bigger(x, y) gives y itself, so y becomes 0.](img/return-reference.svg)

The call can then stand on the **left** of `=`.

```cpp
int& bigger(int &a, int &b) { return a > b ? a : b; }
int main() {
    int x = 3, y = 7;
    bigger(x, y) = 0;                 // y becomes 0
    cout << x << " " << y;            // prints: 3 0
}
```

> **Exam trap:** Never return a reference or the address of a **normal local** variable. The variable is destroyed when the function ends. It compiles (with a warning), but using it is **undefined behaviour**. A **static** local variable is safe.

![The function is over and its local x is gone, but the reference still wants to use it.](img/dangling-local.svg)

> Q: `void f(int a, int &b) { a++; b++; }` x = 5, y = 5, then `f(x, y)`. What are x and y?
>
> x = **5** (copy), y = **6** (reference).

> Q: The object is big and the function must not change it. How do you pass it?
>
> By **const reference**: `const T &x`.

> Q: Can `void f(int &x)` be called as `f(10)`?
>
> **No.** 10 is not a variable.

## Inline function

**Problem:** The function has only one short line, but going there and coming back takes more time than the work itself.

An **inline** function asks the compiler to put the function's **body at the place of the call**. So there is no jump and no return, and it runs faster.

```cpp
inline int sq(int x) { return x * x; }
```

- It is only a **request**. The compiler can say no. The program still works.
- Good for **small** functions. If a big function is made inline, the program becomes **larger**.
- A member function written **inside the class** is inline by itself.
- Books say inline may not work if the function has a loop, `switch`, `goto`, a **static variable** or **recursion**.

![In a normal call the program goes to sq and comes back. With inline, x * x is put inside main.](img/inline-paste.svg)

| Inline function | Macro `#define` |
|---|---|
| Handled by the **compiler** | Handled by the **preprocessor** |
| Checks types | No type check |
| Argument is worked out once | Argument can be worked out many times |
| Can use private members, if it is a member | Cannot |

```cpp
#define SQ(x) x * x
inline int sq(int x) { return x * x; }
int main() {
    cout << sq(3 + 1) << " " << SQ(3 + 1);     // prints: 16 7
}
```

The macro becomes `3 + 1 * 3 + 1` = 7.

![sq(3 + 1) gives 16, but the macro SQ(3 + 1) gives 7.](img/macro-trap.svg)

> **Past paper (TRE 2):** The **wrong** statement was "inline functions are very large and complicated". An inline function **speeds up the execution**.

> Q: `#define DBL(x) x + x` What is `3 * DBL(2)`?
>
> 3 * 2 + 2 = **8**, not 12.

> Q: Must the compiler obey the word inline?
>
> **No.** It is only a request.

## Default arguments

**Problem:** At the school shop, "one plate" means the normal plate with two samosas. You say more only if you want something different.

A value that is used when the caller gives none.

```cpp
int volume(int l, int b = 2, int h = 3) { return l * b * h; }
int main() {
    cout << volume(4) << " " << volume(4, 5) << " " << volume(4, 5, 6);   // prints: 24 60 120
}
```

Rules:

1. Give defaults from **right to left**. `f(int a = 1, int b)` is an **error**.
2. Write the default only **once**, usually in the prototype.
3. You cannot skip a middle one: `volume(4, , 6)` is an error.
4. The default can be an expression or a global variable. It is worked out at **each call**.

![Three calls of volume. The missing values are filled from the right with 2 and 3.](img/default-args.svg)

> Q: `int f(int a, int b = 5, int c = 1) { return a * b + c; }` Find `f(2)` and `f(2, 3)`.
>
> f(2) = 2 × 5 + 1 = **11**, f(2, 3) = 2 × 3 + 1 = **7**.

> Q: Is `void g(int x = 1, int y);` right?
>
> **No.** Defaults must start from the right.

## Function overloading

**Problem:** "Open" the door, "open" the book, "open" the file. One word, and we know the meaning from the thing after it.

![show(5), show(2.5) and show(1, 2) go to three different functions with the same name.](img/overload-pick.svg)

**Same name, different parameter list.** The compiler picks the right one while compiling (static binding).

The lists must differ in the **number**, **type** or **order** of parameters.

| Pair | Allowed? |
|---|---|
| `f(int)` and `f(double)` | Yes |
| `f(int)` and `f(int, int)` | Yes |
| `f(int, char)` and `f(char, int)` | Yes |
| `f(int)` and `f(int*)` | Yes |
| `f(char*)` and `f(const char*)` | Yes |
| `int f()` and `double f()` | **No.** Return type alone is not enough |
| `f(int)` and `f(const int)` | **No.** Same for the caller |
| `f(int)` and `f(Num)` where `typedef int Num;` | **No.** Same type |

### How the compiler chooses

![Four steps: exact match, promotion, standard conversion, user-defined conversion.](img/match-ladder.svg)

**Exact match → promotion (char, short, bool → int; float → double) → standard conversion → user-defined conversion.**

- `show('A')` with `show(int)` and `show(double)` → calls **int** and gets 65.
- `show(5.5)` with `show(int)` and `show(float)` → **ambiguous error**. 5.5 is a double, and both changes are equally good. Write `show(5.5f)`.
- `f(int)` and `f(int, int = 0)` → `f(5)` is **ambiguous**.
- `f(int)` and `f(int&)` → `f(a)` is **ambiguous**.

**Name mangling:** the compiler gives each overloaded function a different hidden name, made from its parameter types. `extern "C"` turns this off, so that C code can use the function.

![One compiler changes f(int) to _Z1fi and f(double) to _Z1fd.](img/name-mangling.svg)

> Q: There are `f(int)` and `f(double)`. Which one does `f('B')` call?
>
> **f(int)**, by promotion.

> Q: Can `int area(int)` and `float area(int)` be together?
>
> **No.** Only the return type is different.

> Q: There are `f(long)` and `f(double)`. What happens with `f(5)`?
>
> **Ambiguous error.** int → long and int → double are equally good.

## Recursion

![power(3, 2) calls power(3, 1), and this calls power(3, 0). Then 1, 3 and 9 come back.](img/power-calls.svg)

A function that **calls itself**. It needs a **base case** to stop.

```cpp
int power(int b, int e = 2) {
    if (e == 0) return 1;             // base case
    return b * power(b, e - 1);
}
int main() {
    cout << power(3) << " " << power(2, 5);    // prints: 9 32
}
```

- Each call uses space on the **stack**. If the base case is never reached, the stack gets full: **stack overflow**, usually seen as a **segmentation fault**.
- **Mutual (indirect) recursion:** A calls B, and B calls A.
- With a **reference** parameter, all calls share the same variable.

```cpp
void f(int &n) {
    if (n == 0) return;
    n--;
    f(n);
    cout << n << " ";
}
int main() {
    int x = 3;
    f(x);
    cout << x;          // prints: 0 0 0 0
}
```

> **Past paper (TRE 1):** `factorial(a)` that calls `a * factorial(a + 1)` never reaches its base case. Answer: **segmentation fault**.

![The calls with n = 3, 2, 1, 0 all use the same variable x, which is 0 at the end.](img/shared-ref-recursion.svg)

> Q: `int f(int n) { if (n == 0) return 0; return n + f(n - 1); }` Find f(4).
>
> 4 + 3 + 2 + 1 + 0 = **10**.

> Q: What is missing if a recursion never stops?
>
> The **base case**.

## Function pointer

![fp points to the code of add. With brackets it is a pointer to a function. Without brackets it is a function that returns a pointer.](img/function-pointer.svg)

Holds the address of a function.

```cpp
int add(int a, int b) { return a + b; }
int main() {
    int (*fp)(int, int) = add;
    cout << fp(2, 3) << " " << (*fp)(4, 5);    // prints: 5 9
}
```

`int *fp(int, int)` **without** the brackets is a function that returns a pointer.

> Q: Which one is a function pointer: `int (*p)(int)` or `int *p(int)`?
>
> **`int (*p)(int)`**

## Quick revision

- Value = copy. Reference and pointer = change the real variable.
- `const &` = fast and safe.
- Inline is a request, good for small functions. Body inside the class = inline.
- Defaults go from right to left, and only once.
- Overloading needs a different parameter list. Return type does not count.
- No base case = stack overflow.
