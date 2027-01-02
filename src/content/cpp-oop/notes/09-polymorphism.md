# Polymorphism & virtual functions

**Our story.** Imran says "Report!" to three people. The teacher brings the marks, the clerk brings the fees, and the driver brings the bus book. One word, but each one does their own work. This is polymorphism.

**Polymorphism** = poly (many) + morph (form) = **one name, many forms**. It is also called "one interface, multiple methods".

![speak() goes to a dog, a cat and a cow. They say bark, meow and moo.](img/many-forms.svg)

## Two types

![A line with two points. Overloading and templates are fixed while compiling, virtual functions while running.](img/binding-time.svg)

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

> Q: Operator overloading: compile-time or run-time?
>
> **Compile-time.**

> Q: What is another name of late binding?
>
> **Dynamic** binding.

## Overloading, overriding, hiding

![Calc has add(int) and add(int, int). Dog writes speak() again, as in Animal.](img/overload-override.svg)

| Overloading | Overriding |
|---|---|
| Same name, **different** parameters | Same name, **same** parameters |
| Same class (same scope) | Base class and derived class |
| No `virtual` needed | Base function must be **virtual** |
| Compile time | Run time |

If the base function is **not** virtual, or the parameters are different, the derived function only **hides** the base one.

> Q: Same name, same parameters, one in the base and one in the derived class, and the base one is virtual. What is it?
>
> **Overriding.**

> Q: `f(int)` and `f(int, int)` in one class. What is it?
>
> **Overloading.**

## Virtual function

**Problem:** There is a closed box with the label "Animal". Inside is a Dog. Should C++ believe the label, or look into the box?

![p->who() is normal and prints B. p->what() is virtual and prints d.](img/base-pointer.svg)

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

> Q: Can a constructor be virtual?
>
> **No.** But a destructor can.

> Q: Base has `virtual void f()` and Derived writes `void f()` without virtual. Is it virtual in Derived?
>
> **Yes.** Once virtual, always virtual.

> Q: The base function is `virtual void f() const`. Derived writes `void f() override`. What happens?
>
> An **error**. The const is missing, so it does not override.

### override and final (C++11)

- **`override`** at the end asks the compiler to **check** that it really overrides. If not, it is an error. It is optional but safe.
- **`final`** = no more overriding after this.
- Order: `void f() const override;`

### Tricky points

![The body comes from the real object. The default value comes from the pointer type.](img/default-virtual-trap.svg)

![The base part is ready, but the derived part is not made yet.](img/ctor-no-virtual.svg)

| Case | Result |
|---|---|
| Default argument with a virtual function | Body from the **object**, default value from the **pointer type** |
| Derived version is private, called through a base pointer | It **works**. Access is checked by the pointer type |
| Virtual function called inside a **constructor or destructor** | That class's **own** version runs, not the derived one. If that one is **pure virtual**, it is undefined behaviour |
| Normal base function calls a virtual function | The derived version runs |

> Q: Base: `virtual void f(int x = 1)` prints B and x. Derived: `void f(int x = 2)` prints D and x. `Base *p = new Derived; p->f();` What is printed?
>
> **D** and **1**. Body from the object, default from the pointer.

## How it works inside: vtable

**Problem:** How does the program find the right function while it is running? It keeps a small phone book for each class.

![The pointer goes to the object, its vptr goes to the vtable, and the vtable gives the function.](img/virtual-call.svg)

![Two Dog objects use one Dog vtable. The Cat object uses the Cat vtable.](img/vtable-two.svg)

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

![Without virtual the object has 4 bytes. With one or two virtual functions it has 16.](img/vptr-size.svg)

> Q: A class has 10 virtual functions. How many vptrs are in each object?
>
> **One.**

> Q: 5 objects of one class with virtual functions. How many vtables?
>
> **One** for the class.

## Pure virtual function and abstract class

**Problem:** Draw a "shape". You cannot, until somebody says circle or square. So Shape is only an idea.

![Shape has area() = 0 and no object. Square and Circle write their own area.](img/abstract-shape.svg)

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

> Q: What makes a class abstract?
>
> At least one **pure virtual function** (`= 0`).

> Q: `Shape *p;` Is it allowed if Shape is abstract?
>
> **Yes.** Only objects are not allowed.

> Q: Derived does not write one of the two pure virtual functions. Can we make its object?
>
> **No.** It is also abstract.

## Virtual destructor

![Without virtual, usually only ~Base runs. With virtual, ~Derived and then ~Base run.](img/virtual-destructor.svg)

`Base *p = new Derived; delete p;`

| Base destructor | Result |
|---|---|
| **Not virtual** | **Undefined behaviour**. Usually only `~Base` runs, so memory can leak |
| **Virtual** | `~Derived`, then `~Base`. Correct |

Rule: if a class has any virtual function, make its destructor virtual.

A destructor can be **pure virtual**, but it must still have a body. A **constructor can never be virtual**, because the object does not exist yet.

> Q: `Base *p = new Derived; delete p;` Which destructor must be virtual?
>
> The one of **Base**.

## Checking the type at run time (RTTI)

![dynamic_cast asks: is it a Dog? If yes, it gives the pointer. If no, it gives nullptr.](img/rtti-check.svg)

**RTTI** = Run-Time Type Information. It needs a class with at least one virtual function.

| Tool | Use |
|---|---|
| `dynamic_cast<Dog*>(p)` | Gives the pointer, or **nullptr** if p is not a Dog |
| `dynamic_cast<Dog&>(r)` | If wrong, **throws `bad_cast`** |
| `typeid(*p)` | Real type of the object. Header `<typeinfo>` |

Without a virtual function, `typeid(*p)` gives the type of the **pointer's** class.

> Q: dynamic_cast to a **reference** fails. What happens?
>
> It throws **`bad_cast`**.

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
