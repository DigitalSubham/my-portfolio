# C++ operators & output

## Operators at a glance

| Type | Operators |
|---|---|
| Arithmetic | `+ - * / %` |
| Relational | `< > <= >= == !=` (answer is bool) |
| Logical | `&&` `\|\|` `!` |
| Bitwise | `&` `\|` `^` `~` `<<` `>>` |
| Assignment | `=` `+=` `-=` and others |
| Increment, decrement | `++ --` |
| Conditional (ternary) | `? :` |
| New in C++ | `::` `new` `delete` `<<` and `>>` for streams `.*` `->*` `::*` |

- int ÷ int gives int: `17 / 5` = 3 and `17 % 5` = 2.
- `&&` and `||` stop early when the answer is already known (**short circuit**).
- Words can be used in place of signs: `and`, `or`, `not`, `bitand`, `bitor`, `xor`, `compl`.

**Kinds of expression (by the answer they give):** constant (`15 + 2`), integral (`x + int(2.5)`), float (`x * 2.5`), pointer (`&m`, `ptr + 1`), relational (`x > y`), logical (`x > y && a < b`), bitwise (`x << 2`).

### Precedence (high to low)

`::` → `( ) [ ] . -> x++` → `++x ! ~ * & sizeof new` → `.* ->*` → `* / %` → `+ -` → `<< >>` → `< >` → `== !=` → `&` → `^` → `|` → `&&` → `||` → `?:` and `=`

Assignment and unary operators work **right to left**. Most others work left to right.

## Scope resolution operator `::`

It has these uses:

1. Reach the **global** variable when a local one has the same name.
2. Define a member function **outside** the class: `void Box::show() { }`
3. Reach a static member: `Box::count`
4. Reach a name in a namespace: `std::cout`

```cpp
int x = 10;
int main() {
    int x = 20;
    {
        int x = 30;
        cout << x << " " << ::x;     // prints: 30 10
    }
}
```

`::x` is always the **global** one. It is never the 20 of the outer block.

> **Past paper (TRE 2, Class 11–12):** The same program was asked with `i`. Answer **30, 10**. Members are defined outside a class using **::**.

## `<<` and `>>`

| Operator | With | Name |
|---|---|---|
| `<<` | `cout` | **Insertion** (put to) |
| `>>` | `cin` | **Extraction** (get from) |
| `<<` `>>` | integers | Left shift, right shift |

```cpp
int main() {
    int a = 5;
    cout << "FIRST" << (a << 2) << "SECOND";   // prints: FIRST20SECOND
}
```

Inside the brackets it is a shift: `5 << 2` = 5 × 2² = 20.

- **Left shift by n** = multiply by 2ⁿ. **Right shift by n** = divide by 2ⁿ (drop the decimal).
- `cout << a << b` works as `(cout << a) << b`. Each `<<` returns the same stream. This is called **cascading**.
- `cout << a & b;` is an **error**, because `<<` is done before `&`. Write `cout << (a & b);`
- `cout << (x > y)` also needs brackets.
- `cin >> n >> endl;` is an **error**. `endl` is only for output.

> **Exam trap:** `cout << i++ << " " << i++;` with i = 5. From **C++17** it prints `5 6`. Before C++17 the result was **undefined**.

## char and bool in expressions

```cpp
int main() {
    char c = 'A';
    cout << c + 1 << " " << char(c + 1) << " ";     // 66 B
    bool a = true, b = true;
    cout << a + b + true << " " << (a ^ b) << " ";  // 3 0
    int x = 10, y = 5;
    cout << ((x | y) + (true + false));             // 15 + 1 = 16
    // prints: 66 B 3 0 16
}
```

`char + int` is an **int**. In C++17, `b++` on a **bool** is an error.

> **Past paper (TRE 2):** `p = ((x|y) + (a+b))` with x = 10, y = 5, a = true, b = false gives **16**.

## Ternary operator

`condition ? value1 : value2`. In C++ it can stand on the **left** of `=` if both parts are variables:

```cpp
int main() {
    int a = 4, b = 9;
    (a > b ? a : b) = 0;            // the bigger one, b, becomes 0
    cout << a << " " << b;          // prints: 4 0
}
```

## Control statements

| Type | Statements |
|---|---|
| Selection | `if`, `if-else`, `switch` |
| Loop | `for`, `while` (check first), `do-while` (runs **at least once**) |
| Jump | `break`, `continue`, `goto`, `return` |

- `switch` works with int, char and enum. It does **not** work with float or string. Without `break`, it falls into the next case.
- In a `switch`, do not write `int n = 5;` directly under a `case` if more cases follow. The jump would skip it, so C++ gives an **error**. Put `{ }` around that case.
- `float a = b = 12.5;` is an error if `b` was not declared before.

## sizeof for objects

- Only **data members** take space. Functions take **no** space in the object.
- **static** members are not counted.
- The compiler adds empty bytes (**padding**) to line up the data.

```cpp
class P { int a; double b; };       // 4 + 4 empty + 8 = 16
class Q { char c; int d; };         // 1 + 3 empty + 4 = 8
class E { };                        // empty class = 1
int main() {
    cout << sizeof(P) << " " << sizeof(Q) << " " << sizeof(E);   // prints: 16 8 1
}
```

## Pointer to member

| Operator | Use |
|---|---|
| `::*` | **Declares** a pointer to a member: `int Box::*pm = &Box::len;` |
| `.*` | Uses it with an **object**: `b.*pm` |
| `->*` | Uses it with an **object pointer**: `p->*pm` |

## Formatting output

Manipulators change how the output looks. Those that take a value need `<iomanip>`.

| Manipulator | Work | Stays on? |
|---|---|---|
| `endl` | New line **and flush** | – |
| `setw(5)` | **Minimum** width 5 | **Only the next item** |
| `setfill('*')` | Fills empty places | Yes |
| `setprecision(3)` | 3 digits **in total** | Yes |
| `fixed` + `setprecision(3)` | 3 digits **after the point** | Yes |
| `hex`, `oct`, `dec` | Changes the base | Yes |
| `boolalpha` | Prints `true` / `false` | Yes |
| `left`, `right` | Side of the text | Yes |
| `showpos` | Shows `+` | Yes |
| `uppercase` | Capital letters in hex | Yes |

```cpp
int main() {
    cout << setfill('*') << setw(5) << 12 << 34 << " ";     // ***1234
    double d = 3.14159;
    cout << setprecision(3) << d << " " << fixed << d << " ";   // 3.14 3.142
    cout << hex << 255 << " " << oct << 8 << " " << 10;     // ff 10 12
    // prints: ***1234 3.14 3.142 ff 10 12
}
```

- `setw(3)` on `12345` still prints all five digits. Nothing is cut.
- `'\n'` gives a new line but does **not** flush the buffer.

### ios functions for the same work

| Function | Same as |
|---|---|
| `cout.width(6)` | `setw(6)` |
| `cout.fill('#')` | `setfill('#')` |
| `cout.precision(3)` | `setprecision(3)` |
| `cout.setf(ios::showpos)` | switch a flag on |
| `cout.unsetf(ios::showpos)` | switch a flag off |
| `setiosflags( )`, `resetiosflags( )` | on and off, used inside `<<` |
| `cout.put('A')` | prints one character |
| `cout.write("Programming", 7)` | prints the first 7: `Program` |

You can also write your own manipulator:

```cpp
ostream &stars(ostream &os) { return os << "**"; }
int main() {
    cout << stars << 5;       // prints: **5
}
```

### Stream classes

`ios` is the base. `istream` and `ostream` come from it. **`iostream`** comes from both. `ios` is a **virtual base class**, so there is only one copy of it.

## Quick revision

- `::x` = global x. `::` also defines members outside the class.
- `<<` insertion, `>>` extraction.
- Put brackets around `&`, `|`, `^`, `<`, `>` and `?:` when you use them with `cout`.
- `setw` works for one item only. The others stay on.
- `setprecision` alone = total digits. With `fixed` = digits after the point.
- Member functions and static members add nothing to `sizeof`. An empty class has size 1.
