# Inheritance

**Our story.** The app has a class Student, a class Teacher and a class Clerk. All of them have a name, an age and a phone number. Ravi has typed the same lines three times. Imran says, "Write them once in Person. The others can inherit them."

**Inheritance** = a new class gets the data and functions of an old class. Its main use is **reuse of code**.

![Teacher is a Person. It gets name and age from Person and adds subject.](img/base-derived.svg)

- Old class = **base**, parent or super class.
- New class = **derived**, child or sub class.
- It shows an **"is-a"** relation: a Car **is a** Vehicle.
- Base = **generalisation** (common things). Derived = **specialisation** (extra things).

Syntax: `class Derived : access Base { ... };`

`extends` is Java, not C++. If you write no access word, a `class` inherits as **private** and a `struct` as **public**.

> **Past paper (TRE 1, 2):** Correct syntax: `class derived_classname : access base_classname { }`. Inheritance is used to **reuse** code.

## Types of inheritance

![Five small drawings: single, multiple, multilevel, hierarchical and hybrid.](img/inheritance-types.svg)

| Type | Shape | Code |
|---|---|---|
| **Single** | A → B | `class B : public A` |
| **Multiple** | A and B → C | `class C : public A, public B` |
| **Multilevel** | A → B → C | B from A, then C from B |
| **Hierarchical** | A → B, A → C | Many children, one parent |
| **Hybrid** | Mix of two or more types | For example, the diamond |

In A → B → C, class B is the **intermediate base class**. Java does not allow multiple inheritance with classes. C++ does.

> Q: Student and Teacher both come from Person. Which type?
>
> **Hierarchical.**

> Q: Grandfather → father → son. Which type?
>
> **Multilevel.**

> Q: `class Copier : public Printer, public Scanner`. Which type?
>
> **Multiple.**

## Modes of inheritance

![A table with the result for public, protected and private inheritance.](img/inherit-modes.svg)

What a base member becomes in the derived class:

| In base | `public` mode | `protected` mode | `private` mode |
|---|---|---|---|
| **public** | public | protected | private |
| **protected** | protected | protected | private |
| **private** | Not accessible | Not accessible | Not accessible |

Easy rule: the member gets the **stricter** of the two.

- **Private** members **are inherited** (they take space in the object) but the derived class **cannot use them directly**. It can use them through public or protected functions of the base.
- **Protected** members can be used in the derived class, but not in `main()`.
- With private inheritance, the base members **stop** there. The next child cannot use them.
- `using Base::hello;` in the public part makes one member public again.

![The child object holds the private money of the parent, but it cannot touch it directly.](img/inherited-private.svg)

```cpp
class Shape {
protected:
    int w, h;
public:
    Shape(int a, int b) { w = a; h = b; }
};
class Rect : public Shape {
public:
    Rect(int a, int b) : Shape(a, b) { }
    int area() { return w * h; }         // protected members can be used here
};
int main() {
    Rect r(4, 5);
    cout << r.area();       // prints: 20
    // r.w = 9;             // not allowed here: w is protected
}
```

> **Past paper (TRE 2):** Members that are inherited but **not accessible** are **private** members.

**Size of a derived object** = base data + own data, with the private base data also counted. Static members are not counted.

> Q: A protected member is inherited in private mode. What does it become?
>
> **Private.**

> Q: `class B : A { };` The word public is not written. Which mode is it?
>
> **Private**, because B is a class.

> Q: Base has 2 ints (one private) and Derived has 1 int. What is sizeof a Derived object?
>
> 3 × 4 = **12**. The private one is also counted.

## Constructors and destructors

**Problem:** A house is built from the ground floor up, and it is broken from the top floor down.

![B D - d b. First the parent and the child are made, then the child and the parent are destroyed.](img/ctor-dtor-order.svg)

**Constructors: base first, then derived. Destructors: derived first, then base.**

```cpp
class Base { public: Base() { cout << "B"; } ~Base() { cout << "b"; } };
class Derived : public Base { public: Derived() { cout << "D"; } ~Derived() { cout << "d"; } };
int main() {
    Derived obj;
    cout << "-";          // prints: BD-db
}
```

| Case | Order of constructors |
|---|---|
| Multilevel A → B → C | A, B, C |
| Multiple `class C : public B, public A` | B, A, C (order **written in the class line**) |
| With a member object | Base, then **member**, then own body |
| With a virtual base | **Virtual base first**, then the others |

Destructors are always in the exact opposite order.

### Passing values to the base constructor

![B obj(1, 2) sends 1 to A and keeps 2.](img/pass-to-base.svg)

Use the **initialiser list**. Each class calls only its own **direct** base.

```cpp
class A { public: A(int x) { cout << "A" << x; } };
class B : public A { public: B(int x, int y) : A(x) { cout << "B" << y; } };
int main() { B obj(1, 2); }        // prints: A1B2
```

- If the base has **no default constructor**, the derived class **must** call one in the list. If not, it is an error.
- Writing `A(x);` inside the **body** does not work.
- Constructors are not inherited by themselves. `using Base::Base;` (C++11) brings them in.

> Q: C comes from B, and B comes from A. In which order do the constructors run?
>
> **A, B, C**

> Q: And the destructors?
>
> **C, B, A**

> Q: `class D : public Y, public X`. Which constructor runs first?
>
> **Y.** The order in the class line counts.

## Same name in base and derived

![d.show() calls Derived. d.show(7) is an error. d.Base::show(7) calls Base.](img/name-hiding.svg)

If the derived class has a function with the **same name**, it **hides all** base functions of that name, even if the arguments are different. This is **name hiding**.

```cpp
class Base { public: void show(int n) { cout << "Base" << n; } };
class Derived : public Base { public: void show() { cout << "Derived"; } };
int main() {
    Derived d;
    d.show();              // Derived
    d.Base::show(7);       // Base7
    // prints: DerivedBase7
}
```

`d.show(7)` would be an **error**. Two cures: `d.Base::show(7)`, or write `using Base::show;` in Derived.

> Q: Base has `f(int)` and Derived has `f()`. Can we write `d.f(3)`?
>
> **No.** The name f in Derived hides the one in Base.

## Problems in multiple inheritance

**Problem:** The Copier gets show() from the Printer and show() from the Scanner. Now somebody says "show". Which one?

![Copier comes from Printer and Scanner. Both have show, so c.show() is not clear.](img/two-bases-clash.svg)

![Without virtual there are two copies of A. With virtual there is only one.](img/diamond.svg)

**1. Two bases have the same function.** `c.show()` is **ambiguous** (error). Write `c.Printer::show()`.

**2. Diamond problem.** B and C both come from A, and D comes from B and C. Now D has **two copies** of A. So `d.x` is ambiguous.

```text
      A
     / \
    B   C
     \ /
      D
```

**Cure: virtual base class.** Write `virtual` where B and C inherit from A. Now D has only **one copy** of A.

```cpp
class A { public: int x; A() { cout << "A"; } };
class B : virtual public A { public: B() { cout << "B"; } };
class C : public virtual A { public: C() { cout << "C"; } };
class D : public B, public C { public: D() { cout << "D"; } };
int main() {
    D d;
    d.x = 5;               // no confusion now
    cout << d.x;           // prints: ABCD5
}
```

- `virtual public` and `public virtual` are the same.
- The **last class (D)** calls the constructor of A, not B or C. So if D does not name A, A's **default** constructor runs.

> **Past paper (TRE 2):** Virtual inheritance = a way to **avoid multiple copies of the base class** in the child class.

> Q: What is the cure for the diamond problem?
>
> A **virtual base class**.

> Q: In the diamond with virtual, how many times does the constructor of A run?
>
> **Once**, and the last class D calls it.

## Object slicing

![The derived object has a base part and an extra part. Only the base part goes into b.](img/object-slicing.svg)

If you copy a derived object into a **base object**, only the base part is copied. The extra part is **cut off**.

It happens in `Base b = d;` and when passing by value, `void f(Base b)`. Use `Base &` or `Base *` to stop it.

> Q: `void f(Base b)` gets a Derived object. What can you do to stop slicing?
>
> Use **`Base &b`** or `Base *b`.

## final

![class Circle tries to inherit from Shape final, but it is stopped.](img/final-stop.svg)

`class Shape final { };` → no class can inherit from it (C++11). `final` on a **virtual function** → it cannot be overridden again.

## Inheritance or composition

![A room is inside a house and cannot live without it. A player can live without the team.](img/composition-aggregation.svg)

| is-a (inheritance) | has-a (composition) |
|---|---|
| `class Car : public Vehicle` | `class Car { Engine e; };` |
| A car is a vehicle | A car has an engine |

- **Composition:** the part dies with the whole. House and room.
- **Aggregation:** the part can live alone. Team and player.

> Q: "A teacher is a person." Inheritance or composition?
>
> **Inheritance.**

> Q: "A school has a library." Inheritance or composition?
>
> **Composition.**

## C++ and Java

| | C++ | Java |
|---|---|---|
| Keyword | `:` | `extends`, `implements` |
| Multiple inheritance | Yes, with classes | Only with **interfaces** |
| Calling the parent | `Base::show()` | `super.show()` |
| Stop inheritance | `final` after the name | `final` before the class |

> **Past paper (TRE 1):** `class topper : public student { int age; topper(int age) { ... } };` shows **encapsulation and inheritance**.

## Quick revision

- Private members are inherited but not accessible.
- Public mode: no change. Protected mode: public → protected. Private mode: all → private.
- Constructor: base → derived. Destructor: derived → base.
- Multiple bases: order of the class line, not of the list.
- Diamond → virtual base class → one copy.
- Same name in derived hides all base versions.
- Base object = derived object → slicing.
