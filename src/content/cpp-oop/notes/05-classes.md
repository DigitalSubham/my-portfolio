# Classes, Objects & Structures

## Two styles of programming

| Procedural (POP), like C | Object-oriented (OOP), like C++ |
|---|---|
| Program is divided into **functions** | Program is divided into **objects** |
| **Top-down** | **Bottom-up** |
| Importance to **steps** | Importance to **data** |
| Data moves freely between functions | Data is **hidden** |
| Hard to add new data and functions | Easy to add |
| C, Pascal, Fortran | C++, Java, Python, C# |

OOP became popular because of the **software crisis**: big programs were late, costly, full of errors and hard to change.

- **First OOP language: Simula 67.** Smalltalk is known as a pure OOP language.
- C++ is **not pure** OOP, because `main()` and other functions can be outside a class.
- **Object-based** language: has objects and data hiding but **no inheritance and no dynamic binding** (example: early Visual Basic, Ada 83).

## Main ideas of OOP

| Idea | Simple meaning |
|---|---|
| **Class** | A plan (blueprint). A user-defined data type |
| **Object** | A real thing made from the class (an **instance**) |
| **Encapsulation** | **Wrapping** data and functions in one unit |
| **Data hiding** | Outside code cannot touch private data |
| **Abstraction** | Show only the **needed** features, hide the details |
| **Inheritance** | New class gets features of an old class. **Reuse** of code |
| **Polymorphism** | One name, **many forms** |
| **Dynamic binding** | Which function runs is decided at **run time** |
| **Message passing** | Objects talk by calling functions |

- **Four pillars:** encapsulation, abstraction, inheritance, polymorphism.
- A class is also called an **Abstract Data Type (ADT)**.
- In `employee.salary(name);` the **object** is employee, the **message** is salary, the **information** is name.
- **Modularity** = dividing a program into small separate parts.
- **Grady Booch:** an object has **state, behaviour and identity**. Major parts of the object model: abstraction, encapsulation, modularity, hierarchy. Minor parts: typing, concurrency, **persistence**.

> **Past paper (TRE 1, 2):** Wrapping of data and functions = **encapsulation**. A **pure** OOP language must support encapsulation, inheritance **and** polymorphism. Reuse of code = **inheritance**. An object is an **instance of its class**.

**Benefits:** reuse, security, easy to maintain, good for big projects. OOP does **not** always run faster.

**Uses:** real-time systems, simulation, object databases, AI and expert systems, CAD/CAM, GUI programs.

## Class and object

```cpp
class Box {
private:
    int len;                       // data member
public:
    void set(int l) { len = l; }   // defined inside = inline
    int area();                    // only declared
};                                 // semicolon is a must
int Box::area() { return len * len; }   // defined outside with ::
int main() {
    Box b;                         // object
    b.set(5);
    cout << b.area();              // prints: 25
}
```

- A class takes **no memory for data**. Memory is given when an **object** is made.
- Each object has its **own copy of data members**. Functions have **one shared copy**.
- A function defined with `Box::` must first be **declared** in the class. If you forget `Box::`, it becomes a normal function and cannot see the members.
- One member function can call another by name only. This is **nesting of member functions**.
- `b = a;` copies all data, member by member. But `a == b` and `a + b` do **not** work until you overload them.
- Objects can be made on the stack (`Box b;`) or the heap (`new Box`). `new` is not needed.

> **Past paper (TRE 2):** "What does a class hold?" Array, data, and data with functions are all true, so the answer was **More than one of the above**. Class members are defined outside using **::**.

## Access specifiers

C++ has **three**: public, private, protected.

| Specifier | Same class | Derived class | Outside, like `main()` |
|---|---|---|---|
| **private** | Yes | No | No |
| **protected** | Yes | Yes | No |
| **public** | Yes | Yes | Yes |

- Default in a **class** = **private**. Default in a **struct** = **public**.
- A **friend** can also use private and protected members.
- They can come in any order and many times.
- Control is **per class, not per object**. A function of `Account` can read the private data of **another** `Account` object.
- Private data is used from outside through public functions: **getter** and **setter**.

## Objects and functions

An object can be passed by value (copy), by reference or by pointer. A function can also return an object.

```cpp
class Time {
    int h, m;
public:
    void set(int a, int b) { h = a; m = b; }
    void sum(Time x, Time y) {
        m = x.m + y.m;
        h = m / 60 + x.h + y.h;
        m = m % 60;
    }
    void show() { cout << h << ":" << m; }
};
int main() {
    Time a, b, c;
    a.set(2, 45); b.set(3, 30);
    c.sum(a, b);
    c.show();          // prints: 6:15
}
```

## Special kinds of class

| Kind | Meaning | Rules |
|---|---|---|
| **Empty class** | No members | Size is **1 byte**, so that every object has its own address |
| **Nameless (anonymous)** | `class { int x; } obj;` | Allowed. **Cannot have a constructor or destructor** written by you |
| **Local class** | Made inside a function | No **static data members**. Functions must be defined inside. Cannot use normal local variables of the function |
| **Nested class** | Class inside a class | Outside, write `Outer::Inner`. It can use private members of an Outer object, but Outer cannot use private members of Inner |
| **Singleton** | Only **one** object is ever made | Private constructor + a static function that gives the object |

A class **cannot** have an object of itself as a member: `Node next;` is an error. A **pointer** is fine: `Node *next;`.

> **Past paper (TRE 2):** If a class has no name, it is **allowed**, but you cannot write a constructor or a destructor for it. The printed options were "will not have the constructor" and "will not have the destructor", and the BPSC key chose the **destructor** one.

## Structure in C++

In C++, `struct` and `class` are **almost the same**. A struct can have functions, constructors, a destructor, private members, virtual functions and inheritance.

| | struct | class |
|---|---|---|
| Default access of members | **public** | **private** |
| Default inheritance | **public** | **private** |

The default inheritance depends on the **derived** one: `struct D : B` is public, `class D : B` is private.

**C struct vs C++ struct:** a C struct has no data hiding, no member functions, and must be written as `struct Point p;`. In C++, `Point p;` is enough.

`Point p = {1, 2};` works when all members are public and there is no constructor (an **aggregate**). If the members are private, this is an error.

> **Past paper (TRE 1, 2):** In structures members are **public** by default, in classes they are **private** by default.

## Union

All members **share the same memory**. Its size is at least that of the **biggest** member. Only the last stored member is valid.

- Members are **public** by default.
- It can have functions and constructors, but **no virtual functions** and **no inheritance**.
- **Anonymous union:** has no name. Its members are used directly.

```cpp
int main() {
    union { int a; double b; };
    a = 5;   cout << a << " ";
    b = 2.5; cout << b;            // prints: 5 2.5
}
```

## Enum

An **enum** gives names to int values. It starts from **0**, and each next one is **+1**.

```cpp
enum Day { MON, TUE, WED };            // 0, 1, 2
enum class Color { Red = 1, Green, Blue = 5 };   // 1, 2, 5
int main() {
    Day d = WED;
    cout << d + 1 << " ";                              // 3
    cout << static_cast<int>(Color::Green);            // 2
    // prints: 3 2
}
```

| `enum` (old) | `enum class` (C++11) |
|---|---|
| Names go to the outside scope. Two enums cannot share a name | Names stay inside. Use `Color::Red` |
| Changes to int **by itself** | Does **not** change to int. Needs `static_cast` |
| `cout << d` prints a number | `cout << c` is an **error** |

- `Day d = 2;` is an error in C++ (fine in C).
- You can choose the type: `enum class Small : char { A, B };` has size 1. The default for `enum class` is int, size 4.

## Design words

- Order of work: **OOA (analysis) → OOD (design) → OOP (coding)**.
- **UML class diagram:** `+` public, `-` private, `#` protected, `~` package.
- **has-a** = one object inside another (**composition**). A car has an engine.
- **is-a** = inheritance. A sports car is a car.

## Quick revision

- Encapsulation = wrap. Abstraction = show only what is needed.
- Class = plan, no data memory. Object = instance, has memory.
- 3 access specifiers. class → private, struct → public.
- Missing `;` after the class = error.
- Empty class size = 1.
- Nameless class: no constructor or destructor.
- Union: shared memory, no inheritance. `enum class`: no automatic change to int.
