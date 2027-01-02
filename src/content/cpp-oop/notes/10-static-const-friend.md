# Static, const & friend

**Our story.** The principal asks three things of the app. How many students are there in all? Can we lock a mark sheet so that nobody changes it? And can the auditor look into the private accounts? The answers are static, const and friend.

## Static data member

**Problem:** If each student keeps their own count, each one says "1". There must be one board for the whole school.

![Three objects with their own names, and one count = 3 for all.](img/static-board.svg)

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

![A long bar for the static member, from start to end. Short bars for the objects.](img/static-life.svg)

**Why not a global variable?** A private static member can be changed only by its own class. Any function can change a global variable.

> Q: 5 objects are made. How many copies of a static member are there?
>
> **One.**

> Q: You forgot the line `int Student::count;` outside the class. Which error comes?
>
> A **linker** error.

> Q: What is the first value of a static int if you give none?
>
> **0**

## Static member function

![obj.get() gets the address of obj as this. Student::getCount() has no this.](img/static-no-this.svg)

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

![Two calls of getObject() give the same one object.](img/singleton.svg)

> Q: Can a static function print the normal member `name` directly?
>
> **No.** It has no object, so no `this`.

> Q: Can we call `Student::getCount()` when no object is made?
>
> **Yes.**

## const

| Code | Meaning |
|---|---|
| `const int n = 5;` | Value cannot change |
| `const Box b(5);` | **const object** |
| `int get() const;` | **const member function**: cannot change the object |
| `void f(const Box &b)` | f cannot change b |

### const member function

![A normal object can call both functions. A const object can call only the const one.](img/const-calls.svg)

![In a const Page, words cannot change, but the mutable member views can.](img/mutable-counter.svg)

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

> Q: `const Box b(5); b.set(7);` set() is a normal function. What happens?
>
> An **error**. A const object can call only const functions.

> Q: Where do you write const: `const int get()` or `int get() const`?
>
> **`int get() const`**, after the brackets.

> Q: Which word lets a member change in a const function?
>
> **`mutable`**

## Friend function

**Problem:** Your locker is private. But you can give one key to a friend that you trust.

![The friend function show(b) can read the private len of Box.](img/friend-key.svg)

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

![larger() is a friend of Alpha and Beta, so it can read a = 30 and b = 45.](img/friend-of-two.svg)

### Three kinds

| Kind | Code |
|---|---|
| Normal function | `friend void show(Box b);` |
| Member function of **another class** | `friend void Auditor::check(Account &a);` |
| Whole class (**friend class**) | `friend class Car;` All functions of Car get access |

### Friendship is not

![Three drawings. Friendship does not go back, does not go on to the next one and does not go to the child.](img/friend-not.svg)

| Not | Meaning |
|---|---|
| **Mutual** | If B is a friend of A, A is not a friend of B |
| **Transitive** | A friend of a friend is not a friend |
| **Inherited** | The child of a friend is not a friend |

**Good:** joins two classes, and is needed for `cout << obj`. **Bad:** it weakens **data hiding**. Java has no friend.

> Q: show() is a friend of Box. Do we call `b.show()` or `show(b)`?
>
> **`show(b)`**. A friend is not a member.

> Q: A is a friend of B, and B is a friend of C. Is A a friend of C?
>
> **No.** Friendship is not transitive.

## Static and dynamic type checking

- **Static type checking:** types are checked while **compiling**. C++ mostly does this.
- **Dynamic type checking:** types are checked while **running**. C++ has it with `dynamic_cast` and `typeid`.

> **Past paper (TRE 1):** In C++ **both static and dynamic** type checking are allowed, and member functions can be **const**. The answer was **More than one of the above**.

> Q: `int x = "hello";` When is this mistake found?
>
> While **compiling**: static type checking.

## Quick revision

- Static data: one copy, define outside, starts at 0.
- Static function: no `this`, only static members.
- const object → only const functions.
- `mutable` can change in a const function.
- Friend: not a member, no `this`, called without dot.
- Friendship: not mutual, not transitive, not inherited.
