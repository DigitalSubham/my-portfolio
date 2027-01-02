# Polymorphism & virtual functions

**Polymorphism** = poly (many) + morph (form) = **one name, many forms**. It is also called "one interface, multiple methods".

## Two types

| | Compile-time | Run-time |
|---|---|---|
| Decided | While **compiling** | While **running** |
| Other names | **Static**, early binding | **Dynamic**, late binding |
| Done by | Function overloading, operator overloading, **templates** | **Virtual functions** (overriding) |
| Inheritance needed? | No | **Yes** |
| Speed | Faster | A little slower |
| Flexible | Less | More |

**Binding** = joining a function call to the function body that will run.

Another way to group them:

| Name | Example |
|---|---|
| **Ad hoc** | Overloading |
| **Parametric** | Templates |
| **Inclusion (subtype)** | Virtual functions |

> **Past paper (TRE 2):** Compile-time polymorphism can be made using a **template**. In OOP **not all** calls are fixed at compile time. In a procedural language they are.

## Overloading, overriding, hiding

| Overloading | Overriding |
|---|---|
| Same name, **different** parameters | Same name, **same** parameters |
| Same class (same scope) | Base class and derived class |
| No `virtual` needed | Base function must be **virtual** |
| Compile time | Run time |

If the base function is **not** virtual, or the parameters are different, the derived function only **hides** the base one.

## Virtual function

A base pointer can point to a derived object. Which function runs?

- **Not virtual** → decided by the type of the **pointer** → base function.
- **Virtual** → decided by the real **object** → derived function.

```cpp
class Base {
public:
    void who()          { cout << "B"; }     // normal
    virtual void what() { cout << "b"; }     // virtual
};
class Derived : public Base {
public:
    void who()           { cout << "D"; }
    void what() override { cout << "d"; }
};
int main() {
    Derived d;
    Base *p = &d;
    p->who();          // B (type of the pointer)
    p->what();         // d (real object)
    // prints: Bd
}
```

**Needed for run-time polymorphism:** inheritance + virtual function + a call through a **base pointer or reference**. The base class does not have to be abstract. A call through a plain object, `d.what()`, does not need run-time choice.

### Rules

- Write `virtual` only **inside the class**, not in the outside definition.
- Once virtual, it stays virtual in **all** derived classes, even without the word.
- **Cannot be virtual:** constructor, **static** function, normal (non-member) function. A virtual function can still be a friend of **another** class.
- A derived class does **not have to** override a normal virtual function.
- Name, parameters and **const** must be the same. The return type must also match (or be a pointer or reference to a derived class).
- `Derived *q = basePointer;` is an **error** without a cast. The other direction is fine.
- Through a base pointer you can call only functions that the **base** class has.
- `p->Base::show()` switches off the run-time choice and calls the base one.

### override and final (C++11)

- **`override`** at the end asks the compiler to **check** that it really overrides. If not, it is an error. It is optional but safe.
- **`final`** = no more overriding after this.
- Order: `void f() const override;`

### Tricky points

| Case | Result |
|---|---|
| Default argument with a virtual function | Body from the **object**, default value from the **pointer type** |
| Derived version is private, called through a base pointer | It **works**. Access is checked by the pointer type |
| Virtual function called inside a **constructor or destructor** | That class's **own** version runs, not the derived one. If that one is **pure virtual**, it is undefined behaviour |
| Normal base function calls a virtual function | The derived version runs |

## How it works inside: vtable

- The compiler makes one **vtable** (table of addresses of virtual functions) **per class**.
- Each **object** has one hidden pointer, the **vptr**, to this table.
- So a class with virtual functions is bigger by **one pointer**, even if it has many virtual functions.

```cpp
class N { int x; };                                        // 4
class P { int x; virtual void f() { } };                   // 4 + 4 empty + 8 = 16
class Q { int x; virtual void f() { } virtual void g() { } };   // also 16
int main() {
    cout << sizeof(N) << " " << sizeof(P) << " " << sizeof(Q);   // prints: 4 16 16
}
```

(64-bit computer: a pointer is 8 bytes.) The C++ standard does not say that a vtable must be used, but common compilers use it.

## Pure virtual function and abstract class

**Pure virtual function:** ends with **`= 0`**.

```cpp
class Shape {
public:
    virtual double area() = 0;        // pure virtual
    void name() { cout << "Shape "; } // normal functions are allowed
    virtual ~Shape() { }
};
class Square : public Shape {
    double s;
public:
    Square(double x) { s = x; }
    double area() override { return s * s; }
};
int main() {
    Shape *p = new Square(3);
    p->name();
    cout << p->area();          // prints: Shape 9
    delete p;
}
```

A class with **at least one** pure virtual function is an **abstract class**.

| Abstract class can | Abstract class cannot |
|---|---|
| Have data, constructors, normal functions | Have an **object** (`Shape s;` or `new Shape`) |
| Be used as a **pointer or reference** | Be passed or returned **by value** |
| Be a base class | |

- If the derived class does not write **all** the pure virtual functions, it is **also abstract**.
- C++ has **no `abstract` keyword** (Java has).
- A pure virtual function **can** still have a body, written outside the class. It is called as `Shape::draw()`.
- **Interface** = a class with only pure virtual functions. C++ has no `interface` keyword.

> **Past paper (TRE 1, 2):** An abstract class is made by using a **pure virtual function**. It is used as a **base class** with at least one pure virtual function.

## Virtual destructor

`Base *p = new Derived; delete p;`

| Base destructor | Result |
|---|---|
| **Not virtual** | **Undefined behaviour**. Usually only `~Base` runs, so memory can leak |
| **Virtual** | `~Derived`, then `~Base`. Correct |

Rule: if a class has any virtual function, make its destructor virtual.

A destructor can be **pure virtual**, but it must still have a body. A **constructor can never be virtual**, because the object does not exist yet.

## Checking the type at run time (RTTI)

**RTTI** = Run-Time Type Information. It needs a class with at least one virtual function.

| Tool | Use |
|---|---|
| `dynamic_cast<Dog*>(p)` | Gives the pointer, or **nullptr** if p is not a Dog |
| `dynamic_cast<Dog&>(r)` | If wrong, **throws `bad_cast`** |
| `typeid(*p)` | Real type of the object. Header `<typeinfo>` |

Without a virtual function, `typeid(*p)` gives the type of the **pointer's** class.

## C++ and Java

| | C++ | Java |
|---|---|---|
| Functions are virtual | Only with `virtual` | All, except static, final and private |
| Abstract | `= 0` | `abstract` keyword |
| Interface | Class with only pure virtual functions | `interface` keyword |
| Operator overloading | Yes | No |

## Quick revision

- Overloading, operators, templates → compile time. Virtual → run time.
- Normal function → pointer type. Virtual → object type.
- Constructor, static and friend cannot be virtual. Destructor can.
- `= 0` → pure virtual → abstract class → no object.
- One vptr per object, one vtable per class.
- Delete through a base pointer → virtual destructor.
