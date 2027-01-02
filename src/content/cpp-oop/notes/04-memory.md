# Arrays, Pointers & Dynamic Memory

## Arrays

An **array** keeps many values of the **same type** side by side. The first index is **0**.

- **One-dimensional:** `int a[5];`
- **Multi-dimensional:** `int m[2][3];` means 2 rows and 3 columns. Stored **row by row**.
- If you give fewer values, the rest become **0**: `int a[5] = {1, 2};` → 1 2 0 0 0.
- C++ does **not** check the index. `a[10]` on a small array is undefined behaviour.
- The size of a normal array must be fixed while compiling.
- An array cannot be copied with `=`. `std::array` and `vector` can.

> **Past paper (TRE 2):** There are **two types** of arrays: one-dimensional and multi-dimensional.

### Array with the range-based for loop

```cpp
int main() {
    int a[3] = {1, 2, 3};
    for (int x : a) x = x * 10;        // x is a copy. The array is not changed
    for (int &x : a) x = x + 1;        // & = the real element
    for (int x : a) cout << x;         // prints: 234
}
```

### Passing an array

An array passed to a function becomes a **pointer to its first element**. So the function can change the real array, and `sizeof` inside the function gives the size of a **pointer**. Send the size as another argument.

### Array of objects

`Item a[3];` makes three objects. It needs a **default constructor**. If the class has only `Num(int)`, then write `Num a[3] = {1, 2, 3};`. Just `Num a[3];` is an error.

## Pointers

A **pointer** stores an **address**.

| Sign | Meaning |
|---|---|
| `&x` | Address of x |
| `*p` | Value at the address in p |
| `p + 1` | Moves by one **full element**, not one byte |
| `p->v` | Member v of the object. Same as `(*p).v` |

`*p.v` is **wrong**, because `.` is done before `*`.

| Name | Meaning |
|---|---|
| **Null pointer** | Points to nothing |
| **Dangling pointer** | Points to memory that is already freed |
| **Wild pointer** | Never given an address |
| **void pointer** | Can hold any address. Must be cast before using `*` |

### nullptr

- **`nullptr`** (C++11) is the safe null pointer. Its type is `std::nullptr_t`.
- It can be given to any pointer, but **not to an int**.
- With `f(int)` and `f(char*)`: `f(0)` calls the int one, `f(nullptr)` calls the pointer one.

### const and pointers

Read from **right to left**.

| Code | Can change `*p`? | Can change `p`? |
|---|---|---|
| `const int *p` (same as `int const *p`) | No | Yes |
| `int *const p` | Yes | No |
| `const int *const p` | No | No |

### Reference to a pointer

`int *&r = p;` makes r another name of the pointer p. Pass a pointer this way if the function must change **where it points**.

> **Exam trap:** `void make(int *p) { p = new int(9); }` does **not** change the caller's pointer, because the pointer itself is copied. Use `int *&p`.

## C-strings and the string class

| `char a[]` | `string s` |
|---|---|
| Ends with `'\0'` | Takes care of itself |
| Fixed size | Grows by itself |
| `a = "hi";` after declaring is an **error**. Use `strcpy` | `s = "hi";` is fine |
| `a == b` compares **addresses** | `s == t` compares **letters** |
| Joining: `strcat` | Joining: `+` |

`"Hi" + " there"` is an **error**: both are char arrays. At least **one side must be a string object**.

`char *s = "Patna";` is **not valid** since C++11. Write `const char *s = "Patna";`.

`cout << p` with a `char *p` prints the **whole text** from that place, not the address.

```cpp
int main() {
    char s[] = "TRE";
    char *p = s;
    cout << p + 1 << " " << *p << " " << p[2] << " " << *p + 1;   // prints: RE T E 85
}
```

> **Past paper (TRE 1):** `char s3[12] = s1 + " " + s2;` with char arrays gives an **error**.

## this pointer

Inside a member function, **`this`** holds the **address of the object** that called it.

| Use | Example |
|---|---|
| Member and parameter have the same name | `this->x = x;` |
| Chain calls | `return *this;` |
| Check if it is the same object | `if (this == &other)` |

- `this` is **not** there in **static** functions and **friend** functions.
- You cannot change it: `this = &other;` is an error.
- In a const function of class X, its type is `const X*`.

```cpp
class Acc {
    int v = 0;
public:
    Acc& add(int k) { v += k; return *this; }     // & = returns the same object
    int get() { return v; }
};
int main() {
    Acc a;
    a.add(1).add(2).add(3);
    cout << a.get();          // prints: 6
}
```

If `add` returned `Acc` (without `&`), the second `add` would work on a **copy**. Then `a` would have only 1.

## Dynamic memory

Memory taken **while the program runs**, from the **heap** (also called the **free store**).

| Code | Meaning |
|---|---|
| `new int` | One int. Value is **garbage** |
| `new int()` | One int = **0** |
| `new int(25)` | One int = **25** |
| `new int[25]` | An **array of 25** ints |
| `new int[5]()` | 5 ints, all 0 |
| `new int[5]{1, 2}` | 1 2 0 0 0 |
| `delete p;` | Frees **one** object |
| `delete[] p;` | Frees an **array** |

The size in `new int[n]` can be a run-time value.

### new vs malloc

| new | malloc |
|---|---|
| **Operator** | **Library function** (`<cstdlib>`) |
| **Calls the constructor** | Does not |
| Returns the correct type | Returns `void*`. C++ needs a cast |
| Finds the size itself | You give the bytes |
| If it fails: throws **`std::bad_alloc`** | If it fails: returns **NULL** |
| Freed with `delete` (calls the **destructor**) | Freed with `free` (does not) |
| Can be **overloaded** | Cannot |

`new (nothrow) int[n]` returns a **null pointer** when it fails, in place of throwing.

> **Past paper (TRE 1, 2):** `delete` on a **NULL pointer** is safe. The program **compiles and runs successfully**. `delete` is for a single object, `delete[]` is for an array. `new` is an operator and calls the constructor.

### Common mistakes

| Mistake | Name or result |
|---|---|
| Memory is never deleted, or its address is lost | **Memory leak** |
| Using memory after `delete` | **Dangling pointer**, undefined behaviour |
| `delete` two times on the same memory | **Double delete**, undefined behaviour |
| `delete p` for memory made with `new[]` | Undefined behaviour |

After `delete p;`, the pointer **still has the old address**. So write `p = nullptr;`.

```cpp
int main() {
    int n = 4, sum = 0;
    int *a = new int[n];
    for (int i = 0; i < n; i++) a[i] = i * i;
    for (int i = 0; i < n; i++) sum += a[i];
    cout << sum;            // prints: 14
    delete[] a;
}
```

### Two-dimensional array with new

```cpp
int main() {
    int rows = 2, cols = 3;
    int **m = new int*[rows];
    for (int i = 0; i < rows; i++) m[i] = new int[cols];
    m[1][2] = 6;
    cout << m[1][2];                              // prints: 6
    for (int i = 0; i < rows; i++) delete[] m[i];    // rows first
    delete[] m;                                      // then the main array
}
```

Count the `new` calls: rows + 1. There must be the same number of `delete[]` calls.

### Smart pointers (C++11)

They **delete the object by themselves**. They need `<memory>`.

| Type | Meaning |
|---|---|
| `unique_ptr` | **One** owner. Cannot be copied, only moved |
| `shared_ptr` | **Many** owners. Deleted when the last owner goes (it keeps a count) |
| `weak_ptr` | Only looks. Does not own |

## Structures with functions

A structure can be passed by value (copy) or by reference.

```cpp
struct Point { int x, y; };
void moveBy(Point &p, int d) { p.x += d; p.y += d; }   // changes the real one
void clear(Point p) { p.x = 0; }                        // changes only a copy
int main() {
    Point a = {1, 2};
    moveBy(a, 3);
    clear(a);
    cout << a.x << "," << a.y;       // prints: 4,5
}
```

## Quick revision

- An array becomes a pointer when passed.
- `p->v` = `(*p).v`.
- `this` = address of the calling object. Not in static or friend functions.
- `new` calls the constructor and throws `bad_alloc`. `malloc` does neither.
- `new[]` goes with `delete[]`. `delete` on null is safe.
- After `delete`, the pointer is dangling.
- `new int(5)` = one int with value 5. `new int[5]` = five ints.
