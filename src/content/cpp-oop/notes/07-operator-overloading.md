# Operator overloading

**Our story.** The app can add two marks: 40 + 35. Meena now wants to add two Time objects or two Points in the same easy way, with `+`. But C++ says, "I know + only for numbers." So she must teach it.

**Operator overloading** gives an operator a **new meaning for objects** of a class. Example: `c1 + c2` for two complex numbers.

It is **compile-time polymorphism**. The keyword is **`operator`**.

![The point 1, 2 plus the point 3, 4 gives 4, 6. a + b is the same as a.operator+(b).](img/plus-points.svg)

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

![Six red boxes: scope, dot, dot star, ternary, sizeof and typeid.](img/not-overloadable.svg)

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

> Q: Which of these cannot be overloaded: `[]`, `.`, `->`, `+`?
>
> **`.`** (the dot)

> Q: Can `new` be overloaded?
>
> **Yes.**

## Rules

1. Only **old** operators. You cannot make a new one like `**`.
2. **Precedence, associativity** and the **number of operands** do not change.
3. At least **one operand must be user-defined**. You cannot change `2 + 3`.
4. Only `()` can have default arguments.
5. Overloading `==` does **not** give `!=`. (Since C++20 it does.) Overloading `+` does not give `+=`.

> Q: Amit makes `operator**` for power. Will it work?
>
> **No.** You cannot make a new operator.

> Q: You overload `+` and `*` for a class. Which one is done first in `a + b * c`?
>
> **`*`.** Precedence never changes.

## Member function or friend function

![In a member, a comes as this and b is the only argument. In a friend, both come as arguments.](img/member-friend-args.svg)

| | Member | Friend (non-member) |
|---|---|---|
| **Unary** operator | **0** arguments | **1** argument |
| **Binary** operator | **1** argument | **2** arguments |
| Left operand | Must be an object of this class | Can be another type |

The member has one less, because the left operand comes through **`this`**.

- **Only as member:** `=`, `()`, `[]`, `->`.
- **Usually friend:** `<<` and `>>`, because the left side is `cout` or `cin`.
- `m + 5` can be a member. **`5 + m`** needs a **friend**, because 5 is not an object.

![m + 5 works with a member. 5 + m needs a friend, because 5 has no functions.](img/five-plus-m.svg)

> Q: Binary `-` is written as a friend. How many arguments?
>
> **2**

> Q: Unary `-` is written as a member. How many arguments?
>
> **0**

> Q: Can `=` be overloaded by a friend function?
>
> **No.** It must be a member.

## Unary operators: `-`, `++`, `--`

![++a changes 5 to 6 and gives 6. a++ keeps the old 5 and gives it, and a becomes 6.](img/prefix-postfix.svg)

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

> Q: Which one is `operator++(int)`: prefix or postfix?
>
> **Postfix.** The int is a dummy.

## Overloading `<<` and `>>`

![The left side is cout, so a friend function is used. It gives cout back.](img/stream-friend.svg)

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

> Q: Why does `operator<<` return `ostream&`?
>
> So that `cout << a << b` can go on.

> Q: Why is there no `const` on the Point in `operator>>`?
>
> Input **changes** the object.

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

![5 goes into the object twice, where k is 2, and 10 comes out.](img/functor.svg)

**Assignment for a class with a pointer:** check `this != &o`, free the old memory, take new memory, copy, then return `*this`.

![Five steps: check if it is the same object, free, take, copy and return.](img/assign-steps.svg)

Joining two strings with `+` in your own String class: take memory of **len1 + len2 + 1** (1 for `'\0'`).

![ABC and DE take 3 + 2 places, and one more for the null character.](img/string-join.svg)

> Q: An object `tax` is used as `tax(500)`. Which operator is overloaded?
>
> **`()`**. Such an object is a **functor**.

> Q: "Bihar" and "Patna" are joined in your own String class. How much memory is needed?
>
> 5 + 5 + 1 = **11**

## Type conversion

**Problem:** The app keeps length in Meter objects, but the printer wants an int. Who changes one into the other?

![The constructor changes int to Meter. operator int changes Meter to int.](img/conversion-ways.svg)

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

> Q: `Meter m = 5;` Which function does this work?
>
> The **constructor** with one argument.

> Q: What is the return type written before `operator double()`?
>
> **None.** It is not written.

## Quick revision

- Not overloadable: `::`, `.`, `.*`, `?:`, `sizeof`, `typeid`.
- Member only: `=`, `()`, `[]`, `->`.
- Unary: member 0, friend 1. Binary: member 1, friend 2.
- Postfix has a dummy `int`.
- `<<` and `>>` are friends and return the stream.
- Precedence never changes.
