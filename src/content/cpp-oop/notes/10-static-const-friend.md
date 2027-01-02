# Static, const & friend

## Static data member

There is only **one copy** for the **whole class**. All objects share it.

```cpp
class Student {
    static int count;                 // declaration
public:
    Student() { count++; }
    static int getCount() { return count; }
};
int Student::count = 0;               // definition, outside the class
int main() {
    Student a, b, c;
    cout << Student::getCount();      // prints: 3
}
```

- It must be **defined outside** the class with `::`. If you forget, you get a **linker error**.
- Do not write `static` again in the outside line.
- If no value is given, it is **0**.
- It exists even if **no object** is made. It lives till the program ends.
- It is **not counted** in `sizeof` the object.
- It can be private. Then only members and friends can use it.
- It cannot be given a value in the constructor's initialiser list.
- Inside the class you can give a value only to `static const int MAX = 10;` or, in C++17, to `inline static int n = 0;`.

Use it as `Student::count` or `obj.count`, if it is public.

| Normal data member | Static data member |
|---|---|
| One copy for **each object** | One copy for the **class** |
| Made with the object | Made when the program starts |
| Belongs to the object | Belongs to the class |

**Why not a global variable?** A private static member can be changed only by its own class. Any function can change a global variable.

## Static member function

- Called with the **class name**: `Student::getCount()`. No object is needed. `obj.getCount()` also works.
- It has **no `this` pointer**.
- So it can use only **static members** directly. It can use normal members only through an object that is given to it.
- It **can** be overloaded. It **cannot** be `const` or `virtual`.

| Word `static` used on | Meaning |
|---|---|
| Local variable | Made once, keeps its value between calls |
| Class member | One copy for the class |
| Global variable or function | Can be used only in this file |

**Singleton** = a class with only one object: private constructor + static function.

## const

| Code | Meaning |
|---|---|
| `const int n = 5;` | Value cannot change |
| `const Box b(5);` | **const object** |
| `int get() const;` | **const member function**: cannot change the object |
| `void f(const Box &b)` | f cannot change b |

### const member function

Write `const` **after** the brackets, in the declaration **and** in the definition.

```cpp
class Page {
    int words;
    mutable int views;                 // can change even in a const function
public:
    Page(int w) { words = w; views = 0; }
    int read() const { views++; return words; }
    int seen() const { return views; }
};
int main() {
    const Page p(250);
    p.read(); p.read();
    cout << p.read() << " " << p.seen();     // prints: 250 3
}
```

| Object | const function | Normal function |
|---|---|---|
| Normal object | Can call | Can call |
| **const object** | Can call | **Error** |

- A const function **cannot** change data members. Exceptions: **`mutable`** members and **static** members.
- A const function cannot call a **non-const** function of the same object.
- Two functions that differ **only in const** can both exist (overloading). A const object uses the const one.
- **Cannot be const:** constructor, destructor, static function, friend function.
- `const_cast` can remove const.

## Friend function

A **friend** is **not a member**, but it can use the **private and protected** members.

```cpp
class Beta;                              // told before, so Alpha can name it
class Alpha {
    int a;
public:
    Alpha(int x) { a = x; }
    friend int larger(Alpha p, Beta q);
};
class Beta {
    int b;
public:
    Beta(int x) { b = x; }
    friend int larger(Alpha p, Beta q);  // friend of both classes
};
int larger(Alpha p, Beta q) { return p.a > q.b ? p.a : q.b; }
int main() {
    cout << larger(Alpha(30), Beta(45));       // prints: 45
}
```

- Write `friend` **only inside the class**, not in the definition.
- Call it like a **normal function**: `larger(x, y)`, not `x.larger(y)`.
- It has **no `this`**. So it needs the object as an argument: `p.a`.
- It can be declared in the public or private part. There is no difference.

### Three kinds

| Kind | Code |
|---|---|
| Normal function | `friend void show(Box b);` |
| Member function of **another class** | `friend void Auditor::check(Account &a);` |
| Whole class (**friend class**) | `friend class Car;` All functions of Car get access |

### Friendship is not

| Not | Meaning |
|---|---|
| **Mutual** | If B is a friend of A, A is not a friend of B |
| **Transitive** | A friend of a friend is not a friend |
| **Inherited** | The child of a friend is not a friend |

**Good:** joins two classes, and is needed for `cout << obj`. **Bad:** it weakens **data hiding**. Java has no friend.

## Static and dynamic type checking

- **Static type checking:** types are checked while **compiling**. C++ mostly does this.
- **Dynamic type checking:** types are checked while **running**. C++ has it with `dynamic_cast` and `typeid`.

> **Past paper (TRE 1):** In C++ **both static and dynamic** type checking are allowed, and member functions can be **const**. The answer was **More than one of the above**.

## Quick revision

- Static data: one copy, define outside, starts at 0.
- Static function: no `this`, only static members.
- const object → only const functions.
- `mutable` can change in a const function.
- Friend: not a member, no `this`, called without dot.
- Friendship: not mutual, not transitive, not inherited.
