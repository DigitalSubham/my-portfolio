# Arrays, Pointers & Dynamic Memory

**Our story.** The marks app now needs space for many students. Nobody knows how many will join next year. So Ravi learns two things: how to find things by address, and how to ask for memory only when it is needed.

## Arrays

![The array 1 2 0 0 0. Only two values were given and the others became 0.](img/array-five.svg)

![Two rows of three numbers are kept in memory as one line: 1 2 3 4 5 6.](img/array-2d.svg)

An **array** keeps many values of the **same type** side by side. The first index is **0**.

- **One-dimensional:** `int a[5];`
- **Multi-dimensional:** `int m[2][3];` means 2 rows and 3 columns. Stored **row by row**.
- If you give fewer values, the rest become **0**: `int a[5] = {1, 2};` → 1 2 0 0 0.
- C++ does **not** check the index. `a[10]` on a small array is undefined behaviour.
- The size of a normal array must be fixed while compiling.
- An array cannot be copied with `=`. `std::array` and `vector` can.

> **Past paper (TRE 2):** There are **two types** of arrays: one-dimensional and multi-dimensional.

### Array with the range-based for loop

![With int x the array stays 1 2 3. With int &x it becomes 2 3 4.](img/range-for-copy.svg)

```cpp
int main() {
    int a[3] = {1, 2, 3};
    for (int x : a) x = x * 10;        // x is a copy. The array is not changed
    for (int &x : a) x = x + 1;        // & = the real element
    for (int x : a) cout << x;         // prints: 234
}
```

> Q: `int a[4] = {7};` What is a[3]?
>
> **0**

> Q: `for (auto x : a) x = 0;` Does the array become 0?
>
> **No.** x is only a copy. Write `auto &x`.

### Passing an array

![In main the array has 20 bytes. In the function, a is only a pointer of 8 bytes.](img/array-decay.svg)

An array passed to a function becomes a **pointer to its first element**. So the function can change the real array, and `sizeof` inside the function gives the size of a **pointer**. Send the size as another argument.

> Q: A function gets `int a[]` and writes `a[0] = 9;`. Does the real array change?
>
> **Yes.** The function works on the real array.

### Array of objects

`Item a[3];` makes three objects. It needs a **default constructor**. If the class has only `Num(int)`, then write `Num a[3] = {1, 2, 3};`. Just `Num a[3];` is an error.

## Pointers

**Problem:** Ravi cannot carry his house to school. But he can carry its address on a small paper.

![p has the value 1000, and this is the address of x. The value of x is 25.](img/pointer-basic.svg)

A **pointer** stores an **address**.

| Sign | Meaning |
|---|---|
| `&x` | Address of x |
| `*p` | Value at the address in p |
| `p + 1` | Moves by one **full element**, not one byte |
| `p->v` | Member v of the object. Same as `(*p).v` |

`*p.v` is **wrong**, because `.` is done before `*`.

![p is at 10 and p + 1 is at 20. The address goes from 1000 to 1004.](img/pointer-step.svg)

| Name | Meaning |
|---|---|
| **Null pointer** | Points to nothing |
| **Dangling pointer** | Points to memory that is already freed |
| **Wild pointer** | Never given an address |
| **void pointer** | Can hold any address. Must be cast before using `*` |

![A null pointer points to nothing, a dangling one to freed memory, and a wild one goes anywhere.](img/bad-pointers.svg)

### nullptr

- **`nullptr`** (C++11) is the safe null pointer. Its type is `std::nullptr_t`.
- It can be given to any pointer, but **not to an int**.
- With `f(int)` and `f(char*)`: `f(0)` calls the int one, `f(nullptr)` calls the pointer one.

### const and pointers

![Three lines show if *p and p are free or fixed.](img/const-pointer.svg)

Read from **right to left**.

| Code | Can change `*p`? | Can change `p`? |
|---|---|---|
| `const int *p` (same as `int const *p`) | No | Yes |
| `int *const p` | Yes | No |
| `const int *const p` | No | No |

### Reference to a pointer

![With int *p only the copy gets the new address. With int *&p the real pointer gets it.](img/pointer-copy.svg)

`int *&r = p;` makes r another name of the pointer p. Pass a pointer this way if the function must change **where it points**.

> **Exam trap:** `void make(int *p) { p = new int(9); }` does **not** change the caller's pointer, because the pointer itself is copied. Use `int *&p`.

> Q: `int x = 8; int *p = &x; *p = *p + 2;` What is x?
>
> **10**

> Q: `int a[] = {4, 6, 9}; int *p = a; cout << *(p + 2);` What is printed?
>
> **9**

> Q: `const int *p = &x;` Is `*p = 5;` allowed? And `p = &y;`?
>
> `*p = 5` is **not** allowed. `p = &y` is allowed.

## C-strings and the string class

**Problem:** Two char arrays both hold "hi", but `==` says they are not the same. Why?

![The two arrays are at different addresses, so == is false. Two string objects compare the letters.](img/compare-strings.svg)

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

![p is at T and p + 1 is at R. Printing p + 1 gives RE.](img/char-pointer.svg)

> Q: `char s[] = "PATNA"; cout << s + 2;` What is printed?
>
> **TNA**

> Q: Is `string s = "Hi" + " there";` right?
>
> **No.** One side must be a string object.

## this pointer

**Problem:** There are 500 student objects, but only one show() function. How does it know whose marks to print?

![a.show() gets the address of a, and b.show() gets the address of b.](img/this-pointer.svg)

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

![With Acc& all three additions go to a, which becomes 6. With Acc only the first one goes to a.](img/chain-calls.svg)

> Q: Can a static function use `this`?
>
> **No.** It has no `this`.

> Q: `void set(int x) { x = x; }` Does the data member x change?
>
> **No.** Both are the parameter. Write `this->x = x;`

## Dynamic memory

**Problem:** If we make an array for 5,000 students, most of it is empty. If we make it for 50, the next child has no place.

![On the stack there are x and the pointer p. p points to the value 25 on the heap.](img/stack-heap.svg)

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

![new int(5) is one int with 5. new int[5] is five ints with garbage. new int[5]() is five zeros.](img/new-forms.svg)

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

> Q: How do you free `int *p = new int[20];`?
>
> **`delete[] p;`**

> Q: What does `new` do when there is no memory?
>
> It throws **`bad_alloc`**.

> Q: Which one calls the constructor, new or malloc?
>
> **new**

### Common mistakes

![p now points to new memory. Nobody has the address of the old one.](img/memory-leak.svg)

| Mistake | Name or result |
|---|---|
| Memory is never deleted, or its address is lost | **Memory leak** |
| Using memory after `delete` | **Dangling pointer**, undefined behaviour |
| `delete` two times on the same memory | **Double delete**, undefined behaviour |
| `delete p` for memory made with `new[]` | Undefined behaviour |

After `delete p;`, the pointer **still has the old address**. So write `p = nullptr;`.

![After new, p points to 9. After delete, it points to freed memory. After p = nullptr, it points to nothing.](img/after-delete.svg)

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

> Q: `int *p = new int(5); int *q = p; delete p;` What is q now?
>
> A **dangling pointer**.

> Q: `p = new int(1); p = new int(2);` What is the problem?
>
> The first memory is lost: a **memory leak**.

### Two-dimensional array with new

![m points to two row pointers, and each of them points to a row of three ints.](img/new-2d.svg)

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

> Q: A 4 × 6 array is made in this way. How many `new` calls?
>
> 4 + 1 = **5**.

### Smart pointers (C++11)

![unique_ptr has one owner, shared_ptr has two owners and a count, weak_ptr only looks.](img/smart-pointers.svg)

They **delete the object by themselves**. They need `<memory>`.

| Type | Meaning |
|---|---|
| `unique_ptr` | **One** owner. Cannot be copied, only moved |
| `shared_ptr` | **Many** owners. Deleted when the last owner goes (it keeps a count) |
| `weak_ptr` | Only looks. Does not own |

> Q: Three shared_ptr own one object, and two of them go away. Is the object deleted?
>
> **No.** One owner is still there.

## Structures with functions

![moveBy gets the real structure and changes it. clear gets only a copy.](img/struct-pass.svg)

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
