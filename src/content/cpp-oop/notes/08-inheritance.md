# Inheritance

**Inheritance** = a new class gets the data and functions of an old class. Its main use is **reuse of code**.

- Old class = **base**, parent or super class.
- New class = **derived**, child or sub class.
- It shows an **"is-a"** relation: a Car **is a** Vehicle.
- Base = **generalisation** (common things). Derived = **specialisation** (extra things).

Syntax: `class Derived : access Base { ... };`

`extends` is Java, not C++. If you write no access word, a `class` inherits as **private** and a `struct` as **public**.

> **Past paper (TRE 1, 2):** Correct syntax: `class derived_classname : access base_classname { }`. Inheritance is used to **reuse** code.

## Types of inheritance

| Type | Shape | Code |
|---|---|---|
| **Single** | A → B | `class B : public A` |
| **Multiple** | A and B → C | `class C : public A, public B` |
| **Multilevel** | A → B → C | B from A, then C from B |
| **Hierarchical** | A → B, A → C | Many children, one parent |
| **Hybrid** | Mix of two or more types | For example, the diamond |

In A → B → C, class B is the **intermediate base class**. Java does not allow multiple inheritance with classes. C++ does.

## Modes of inheritance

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

## Constructors and destructors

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

Use the **initialiser list**. Each class calls only its own **direct** base.

```cpp
class A { public: A(int x) { cout << "A" << x; } };
class B : public A { public: B(int x, int y) : A(x) { cout << "B" << y; } };
int main() { B obj(1, 2); }        // prints: A1B2
```

- If the base has **no default constructor**, the derived class **must** call one in the list. If not, it is an error.
- Writing `A(x);` inside the **body** does not work.
- Constructors are not inherited by themselves. `using Base::Base;` (C++11) brings them in.

## Same name in base and derived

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

## Problems in multiple inheritance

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

## Object slicing

If you copy a derived object into a **base object**, only the base part is copied. The extra part is **cut off**.

It happens in `Base b = d;` and when passing by value, `void f(Base b)`. Use `Base &` or `Base *` to stop it.

## final

`class Shape final { };` → no class can inherit from it (C++11). `final` on a **virtual function** → it cannot be overridden again.

## Inheritance or composition

| is-a (inheritance) | has-a (composition) |
|---|---|
| `class Car : public Vehicle` | `class Car { Engine e; };` |
| A car is a vehicle | A car has an engine |

- **Composition:** the part dies with the whole. House and room.
- **Aggregation:** the part can live alone. Team and player.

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
