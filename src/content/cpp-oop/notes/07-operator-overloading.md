# Operator overloading

**Operator overloading** gives an operator a **new meaning for objects** of a class. Example: `c1 + c2` for two complex numbers.

It is **compile-time polymorphism**. The keyword is **`operator`**.

```cpp
class Point {
    int x, y;
public:
    Point(int a, int b) { x = a; y = b; }
    Point operator+(Point p) { return Point(x + p.x, y + p.y); }
    void show() { cout << x << " " << y; }
};
int main() {
    Point a(1, 2), b(3, 4);
    Point c = a + b;        // same as a.operator+(b)
    c.show();               // prints: 4 6
}
```

## Operators that cannot be overloaded

| Operator | Name |
|---|---|
| `::` | Scope resolution |
| `.` | Member access (dot) |
| `.*` | Pointer to member |
| `?:` | Conditional |
| `sizeof` | Size |
| `typeid` | Type information |

Also not: the four C++ casts, `#` and `##`.

These **can** be overloaded: `->`, `[]`, `()`, `new`, `delete`, `,`, `&&`, `||`, `<<`, `>>`.

## Rules

1. Only **old** operators. You cannot make a new one like `**`.
2. **Precedence, associativity** and the **number of operands** do not change.
3. At least **one operand must be user-defined**. You cannot change `2 + 3`.
4. Only `()` can have default arguments.
5. Overloading `==` does **not** give `!=`. (Since C++20 it does.) Overloading `+` does not give `+=`.

## Member function or friend function

| | Member | Friend (non-member) |
|---|---|---|
| **Unary** operator | **0** arguments | **1** argument |
| **Binary** operator | **1** argument | **2** arguments |
| Left operand | Must be an object of this class | Can be another type |

The member has one less, because the left operand comes through **`this`**.

- **Only as member:** `=`, `()`, `[]`, `->`.
- **Usually friend:** `<<` and `>>`, because the left side is `cout` or `cin`.
- `m + 5` can be a member. **`5 + m`** needs a **friend**, because 5 is not an object.

## Unary operators: `-`, `++`, `--`

| Form | Declaration |
|---|---|
| **Prefix** `++c` | `operator++()` |
| **Postfix** `c++` | `operator++(int)`. The `int` is a **dummy**, only to show the difference |

```cpp
class Num {
public:
    int v;
    Num(int x) { v = x; }
    Num& operator++() { ++v; return *this; }                // change, then give
    Num operator++(int) { Num old = *this; ++v; return old; }   // give the old one
};
int main() {
    Num a(5), b(5);
    cout << (++a).v << a.v << (b++).v << b.v;     // prints: 6656
}
```

If only the prefix one is written, `c++` is an error.

## Overloading `<<` and `>>`

```cpp
class Point {
    int x, y;
public:
    Point(int a, int b) { x = a; y = b; }
    friend ostream& operator<<(ostream &out, const Point &p);
    friend istream& operator>>(istream &in, Point &p);      // no const here
};
ostream& operator<<(ostream &out, const Point &p) { return out << "(" << p.x << "," << p.y << ")"; }
istream& operator>>(istream &in, Point &p) { return in >> p.x >> p.y; }
int main() {
    Point a(1, 2), b(3, 4);
    cout << a << "-" << b;          // prints: (1,2)-(3,4)
}
```

It returns the **stream by reference**, so that `cout << a << b` can go on.

## Other operators

| Operator | Return | Why |
|---|---|---|
| `[]` | `int&` | So that `arr[1] = 7;` works |
| `=`, `+=` | `T&` (`*this`) | So that chains work |
| `==`, `<` | `bool` | True or false |
| `()` | Anything | The object is used like a function (**functor**) |

```cpp
class Multiplier {
    int k;
public:
    Multiplier(int n) { k = n; }
    int operator()(int x) { return x * k; }
};
int main() {
    Multiplier twice(2);
    cout << twice(5);           // prints: 10
}
```

**Assignment for a class with a pointer:** check `this != &o`, free the old memory, take new memory, copy, then return `*this`.

Joining two strings with `+` in your own String class: take memory of **len1 + len2 + 1** (1 for `'\0'`).

## Type conversion

| From → to | How |
|---|---|
| Basic type → class | **Constructor** with one argument |
| Class → basic type | **Conversion function** `operator int()` |
| Class → class | Either one of the two |

Conversion function: **member** of the class, **no return type** written, **no arguments**.

```cpp
class Meter {
    int cm;
public:
    Meter(int c) { cm = c; }               // int to Meter
    operator int() { return cm / 100; }    // Meter to int
};
int main() {
    Meter m(350);
    int x = m;
    cout << x << " " << m + 1;       // prints: 3 4
}
```

## Quick revision

- Not overloadable: `::`, `.`, `.*`, `?:`, `sizeof`, `typeid`.
- Member only: `=`, `()`, `[]`, `->`.
- Unary: member 0, friend 1. Binary: member 1, friend 2.
- Postfix has a dummy `int`.
- `<<` and `>>` are friends and return the stream.
- Precedence never changes.
