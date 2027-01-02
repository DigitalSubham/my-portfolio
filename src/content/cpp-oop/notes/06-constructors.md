# Constructors & destructors

## Constructor

A **constructor** is a special member function that runs **by itself when an object is created**. It gives the data its first values.

- Same **name as the class**.
- **No return type**, not even `void`.
- Can have arguments and default arguments. Can be **overloaded**.
- **Cannot be virtual, static or const.**
- Is not inherited in the normal way.
- We cannot take its address, and we cannot call it again on an old object.
- It is usually **public**. If it is private, outside code cannot create the object.

> **Past paper (TRE 2, Class 11–12):** A constructor is called when **an object is created**.

## Types of constructor

| Type | Example |
|---|---|
| **Default** | `Box()` or `Box(int n = 0)`. Can be called with **no argument** |
| **Parameterized** | `Box(int n)` |
| **Copy** | `Box(const Box &b)` |
| **Dynamic** | Takes memory with `new` inside the constructor |
| **Move** (C++11) | `Box(Box &&b)`. Takes the data from a temporary object |

```cpp
class Box {
    int l, w;
public:
    Box() { l = w = 1; }
    Box(int s) { l = w = s; }
    Box(int a, int b) { l = a; w = b; }
    int area() { return l * w; }
};
int main() {
    Box b1, b2(3), b3(2, 5);
    cout << b1.area() << " " << b2.area() << " " << b3.area();   // prints: 1 9 10
}
```

### Ways to call it

| Code | Meaning |
|---|---|
| `Box b(5);` | **Implicit** call |
| `Box b = Box(5);` | **Explicit** call |
| `Box b = 5;` | 5 is changed into a Box |
| `Box b();` | **Not an object.** It declares a function! |
| `Box b{};` | Object with the default constructor |

**`explicit`** before a constructor stops `Box b = 5;`. But `Box b(5);` still works.

> **Exam trap:** If a class has both `A()` and `A(int n = 0)`, then `A a;` is an **ambiguous** error.

## What the compiler gives free

| If you write | Compiler still gives |
|---|---|
| **No constructor** | Default constructor, copy constructor, `=`, destructor |
| **Any constructor** | **No default constructor.** But copy constructor, `=` and destructor are still given |

- So with only `Box(int)`, the line `Box b;` is an error.
- The free default constructor does **not** set int members to 0 for a local object. They have garbage. `P p{};` or a **global** object gives 0.
- `= default` asks for the free one. `= delete` forbids it, for example to stop copying.

> **Past paper (TRE 2):** If you write none, the compiler gives the **default constructor and the copy constructor** (never a parameterized one).

## Copy constructor

Makes a **new** object from an old one of the same class.

`Box(const Box &old) { ... }`

It runs when:

1. `Box b = a;` or `Box b(a);`
2. An object is passed **by value**.
3. An object is returned **by value** (the compiler may skip this copy).

Since **C++17**, `Box b = Box(5);` makes no copy at all. Only one object is created.

`c = a;` where c **already exists** calls the **assignment operator**, not the copy constructor.

- The argument must be a **reference**. With `Box(Box old)`, making the copy would need the copy constructor again, without end. So the compiler does not allow it.
- Use `const`, so that const objects can also be copied.

### Shallow copy and deep copy

| Shallow (given free) | Deep (you write it) |
|---|---|
| Copies only the **address** in a pointer | Takes **new memory** and copies the value |
| Both objects share one memory | Each has its own |
| Danger: a change shows in both, and **double delete** | Safe |

**Rule of three:** if you write one of these, write all three: **destructor, copy constructor, copy assignment operator**. (With move functions it is the rule of five.)

```cpp
class Buf {
public:
    int *p;
    Buf(int v) { p = new int(v); }
    Buf(const Buf &o) { p = new int(*o.p); }    // deep copy
    ~Buf() { delete p; }
};
int main() {
    Buf a(5);
    Buf b = a;
    *b.p = 9;
    cout << *a.p << " " << *b.p;       // prints: 5 9
}
```

Without our copy constructor, both would show 9.

## Member initialiser list

Values are given **after the colon**, before the body runs.

```cpp
class Rect {
    const int len;
    int wid = 10;                       // default value (C++11)
public:
    Rect(int l) : len(l) { }            // the list
    Rect(int l, int w) : len(l), wid(w) { }
    int area() { return len * wid; }
};
int main() {
    Rect a(3), b(3, 4);
    cout << a.area() << " " << b.area();      // prints: 30 12
}
```

The list is a **must** for:

1. **const** members
2. **reference** members
3. Member objects (or a base class) with **no default constructor**

> **Exam trap:** Members get their values in the order they are **declared in the class**, not the order in the list.

**Delegating constructor (C++11):** one constructor calls another: `Time(int h) : Time(h, 30) { }`. The called one runs first.

**Dynamic initialisation of objects:** the values come at run time, for example from `cin`.

## Destructor

A **destructor** runs by itself when an object **ends**. It frees memory and closes files.

- Name: `~Box()`. No return type, **no arguments**.
- So it **cannot be overloaded**. Only **one** per class.
- It **can be virtual**.
- If you do not write one, the compiler gives one.

| Object | Destroyed when |
|---|---|
| Local | Its block `{ }` ends |
| Temporary | Its full statement ends |
| Static local | Program ends. Created only **once**, at the first visit |
| Global | After `main()` ends. Created **before** `main()` starts |
| Made with `new` | Only when you write **`delete`** |

### Order (asked very often)

**Destroyed in the reverse order of creation.**

```cpp
class A {
    char id;
public:
    A(char c) { id = c; cout << "C" << id; }
    ~A() { cout << "D" << id; }
};
int main() {
    A a('a'), b('b');
    cout << "M";          // prints: CaCbMDbDa
}
```

- An **array** of objects: made from index 0 up, destroyed from the last index down.
- An object inside a loop is made and destroyed in **every** round.
- If a class has a **member object**: the member's constructor runs **first**, then the class's own. The destructor order is the opposite.

```cpp
class Engine { public: Engine() { cout << "E"; } ~Engine() { cout << "e"; } };
class Car {
    Engine eng;
public:
    Car() { cout << "C"; }
    ~Car() { cout << "c"; }
};
int main() { Car x; }      // prints: ECce
```

| Constructor | Destructor |
|---|---|
| Runs when the object is made | Runs when the object ends |
| Can have arguments | No arguments |
| Can be overloaded | Cannot |
| Many in one class | Only one |
| Cannot be virtual | Can be virtual |

## Quick revision

- Constructor: same name, no return type, cannot be virtual.
- Any constructor written by you → no free default constructor.
- Copy constructor takes a **reference**. New object = copy constructor, old object = assignment.
- Pointer member → write a deep copy (rule of three).
- const, reference → initialiser list.
- `A a();` is a function, not an object.
- Destruction is in reverse order. `new` needs `delete`.
