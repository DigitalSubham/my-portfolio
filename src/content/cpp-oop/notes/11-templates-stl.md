# Templates, STL & Modern C++

## Templates

A **template** is one pattern that works for **many data types**. This is **generic programming**. It is **compile-time** polymorphism.

### Function template

```cpp
template <class T>                    // typename T is the same
T bigger(T a, T b) { return a > b ? a : b; }
int main() {
    cout << bigger(3, 7) << " " << bigger(2.5, 1.5) << " " << bigger('p', 'c');   // prints: 7 2.5 p
}
```

- The compiler finds T from the values and makes a real function for each type. This is **instantiation**.
- If a template is never used, no function code is made from it.
- `bigger(2, 3.5)` is an **error**: T cannot be both int and double. Write `bigger<double>(2, 3.5)`, or use two types `template <class T1, class T2>`.
- If T is only in the **return type**, you must give it: `convert<int>(7.9)`.
- If a normal function and a template match equally, the **normal function** is used. `f<>(1)` forces the template.
- Each type gets its **own** static variable.

### Class template

```cpp
template <class T>
class Box {
    T item;
public:
    Box(T x) { item = x; }
    T get();
};
template <class T>
T Box<T>::get() { return item; }       // outside: template line again, and Box<T>
int main() {
    Box<int> a(65);
    Box<char> b('A');
    cout << a.get() << b.get();        // prints: 65A
}
```

| Feature | Code |
|---|---|
| Default type | `template <class T = int>`, used as `Box<>` |
| Value as a parameter | `template <int N>`. The value must be a **constant** |
| **Specialisation** | `template <> class Box<char> { }` = special version for one type |
| Guess the type (C++17) | `Box b(5);` gives `Box<int>` |
| Template in a normal class | A member function can be a template. It cannot be virtual |

| Overloading | Template |
|---|---|
| Write a body for each type | Write **one** body |
| Work can be different for each type | Work is the same |

| Macro | Template |
|---|---|
| No type check | Type check |

## STL (Standard Template Library)

Designed by **Alexander Stepanov**. Three main parts: **containers, algorithms, iterators**.

### Containers

| Group | Containers |
|---|---|
| **Sequence** | vector, list, deque, array, forward_list |
| **Associative** (sorted) | set, multiset, map, multimap |
| **Unordered** (hash table) | unordered_set, unordered_map |
| **Container adaptors** | **stack, queue, priority_queue** |

| Container | Main point |
|---|---|
| **vector** | Array that grows. `v[i]` is fast. Insert in the middle is slow |
| **list** | Doubly linked list. Fast insert. **No `[i]`** |
| **deque** | Fast add and remove at both ends |
| **set** | Unique values, sorted |
| **map** | Key and value pairs. Unique keys, **sorted by key** |
| **stack** | LIFO: `push`, `pop`, `top` |
| **queue** | FIFO: `push`, `pop`, `front`, `back` |
| **priority_queue** | `top()` gives the **largest** |

```cpp
int main() {
    vector<int> v = {40, 10, 30};
    v.push_back(20);                       // 40 10 30 20
    sort(v.begin(), v.end());              // 10 20 30 40
    v.insert(v.begin() + 1, 15);           // 10 15 20 30 40
    v.erase(v.begin());                    // 15 20 30 40
    v.pop_back();                          // 15 20 30
    cout << v.front() << " " << v.back() << " " << v.size();   // prints: 15 30 3
}
```

- `v.at(i)` checks the index and **throws out_of_range**. `v[i]` does not check.
- `vector<int> v(3, 7);` is **7 7 7**. `vector<int> v{3, 7};` is **3 7**.
- `m["x"]` in a map **adds the key** with 0 if it is not there. `m["a"] = 8` again only changes the value.
- `pop()` in stack and queue removes but **returns nothing**. Use `top()` or `front()` first.
- `list` has its own `sort()`, because `std::sort` needs random access.

### Algorithms

| Function | Work | Header |
|---|---|---|
| `sort(a, b)` | Small to big | `<algorithm>` |
| `sort(a, b, greater<int>())` | Big to small | + `<functional>` |
| `find`, `count`, `reverse` | As the name says | `<algorithm>` |
| `max_element`, `min_element` | Give an **iterator**, so use `*` | `<algorithm>` |
| `binary_search` | Needs sorted data | `<algorithm>` |
| `accumulate(a, b, 10)` | Sum, starting from 10 | `<numeric>` |

### Iterators

An **iterator** works like a pointer that moves over a container. `begin()` = first element. `end()` = **one place after** the last.

Five kinds: **input, output, forward, bidirectional, random access**.

| Container | Iterator |
|---|---|
| vector, deque, array | Random access |
| list, set, map | Bidirectional |
| forward_list, unordered ones | Forward |
| stack, queue, priority_queue | **None** |

## Type traits

These give facts about a **type**, while **compiling**. Header **`<type_traits>`** (C++11).

| Trait | Answer |
|---|---|
| `is_array<int[5]>::value` | 1 (true). For `int` it is 0 |
| `rank<int[3][4][5]>::value` | **3** = number of dimensions. For `int` it is 0 |
| `extent<int[2][7]>::value` | **2** = size of the first dimension |
| `extent<int[2][7], 1>::value` | 7 = size of dimension number 1 |
| `remove_extent` | Removes the first dimension |
| `is_same<int, signed int>::value` | 1 |
| `is_same<char, signed char>::value` | 0 |

`vector<int>`, `std::array` and a **pointer** are not arrays for `is_array`. An array parameter `int a[]` is really a pointer, so the answer is 0.

> **Past paper (TRE 1, 2):** `is_array()` checks whether the given variable is an **array** or not. `rank()` gives the **dimension** of the array.

## Modern C++ (C++11 and later)

| Feature | Meaning |
|---|---|
| `auto` | Compiler finds the type |
| `nullptr` | Null pointer |
| Range `for (int x : v)` | Goes over all elements |
| Lambda | Small function without a name |
| `unique_ptr`, `shared_ptr` | Smart pointers |
| `using Num = int;` | New name for a type. Same as `typedef int Num;` |
| `static_assert(cond, "msg")` | Check while **compiling** |
| `int &&r` | **rvalue reference**: can hold a temporary value |
| `std::move(x)` | Only a cast. It **allows** moving, it does not move by itself |
| `{ }` initialisation | Does not allow loss of data |

`int b = 2.5;` gives 2. But **`int b{2.5};`** is an **error**, because the .5 would be lost.

**Move** is faster than copy: it **takes** the data from a temporary object and does not make a new copy.

### Lambda

`[capture](parameters) -> return type { body }`

| Capture | Meaning |
|---|---|
| `[ ]` | Nothing |
| `[x]` | **Copy** of x, taken when the lambda is made |
| `[&x]` | The real x |
| `[=]` / `[&]` | All by copy / all by reference |

```cpp
int main() {
    int base = 10, count = 0;
    auto addV = [base](int x) { return base + x; };
    auto inc = [&count]() { count++; };
    base = 100;
    inc(); inc();
    cout << addV(5) << " " << count;      // prints: 15 2
}
```

### pair, tuple and std::array

- `pair<string, int> p("Bihar", 38);` → `p.first`, `p.second`. `make_pair(2, 'x')` also works. **tuple** holds many values: `get<0>(t)`.
- `array<int, 4> a;` has a fixed size but **can be copied** with `=`. It has `size()` and `at()`.

## Data structures with classes

Stack with an array: keep `top` private and start it at **−1**. Linked stack:

```cpp
struct Node { int data; Node *next; };
class Stack {
    Node *top = nullptr;
public:
    void push(int x) { Node *t = new Node; t->data = x; t->next = top; top = t; }
    int pop() {
        Node *t = top;              // 1. keep the old top
        int x = t->data;            // 2. keep its value
        top = top->next;            // 3. move top
        delete t;                   // 4. then delete
        return x;
    }
    ~Stack() { while (top) pop(); }   // free all nodes
};
int main() {
    Stack s;
    s.push(1); s.push(2); s.push(3);
    cout << s.pop() << s.pop();       // prints: 32
}
```

Never `delete` the node **before** reading its `next`.

## Quick revision

- Template = generic = compile time. `class T` and `typename T` are the same.
- Same T needs the same type for both arguments.
- STL = containers + algorithms + iterators.
- stack, queue, priority_queue = adaptors, no iterator.
- map: sorted, unique keys. list: no `[]`.
- rank = number of dimensions. extent = size. Header `<type_traits>`.
- `int x{2.5}` is an error.
