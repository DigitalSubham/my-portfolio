# Stacks & Expressions

## What is a stack?

A **stack** is a linear structure where insertion and deletion happen at **one end**, called the **top**. It is **LIFO: Last In, First Out** (also called FILO).

*Examples:* a pile of plates, the Back button, Undo.

| Operation | Work | Time |
|---|---|---|
| **push(x)** | Put x on the top | O(1) |
| **pop()** | Remove the top element | O(1) |
| **peek() / top()** | See the top, do **not** remove it | O(1) |
| **isEmpty(), isFull()** | Check the state | O(1) |
| Search | Look for a value | O(n) |

- **Overflow:** push on a full stack.
- **Underflow:** pop from an empty stack.

## Making a stack

**With an array** (top starts at −1):

- push: if `top == MAX - 1`, overflow. Else `stack[++top] = x`.
- pop: if `top == -1`, underflow. Else `x = stack[top--]`.
- If top starts at **0** and shows the **next free place**, then full means `top == MAX`.

**With a linked list:** push and pop at the **head**, both O(1). Overflow only when no memory is left (`malloc` returns NULL). If we use the tail with only a head pointer, both become O(n).

**Two stacks in one array:** one grows from the left, the other from the right. Full when **top1 + 1 == top2**. Free places = top2 − top1 − 1. If an array is cut into k fixed parts, one stack can overflow while other parts are still empty.

**Register stack and memory stack:** a register stack is a few CPU registers, so it is very fast but small. A memory stack is a part of RAM, so it is much bigger.

## Which pop orders are possible?

Elements are pushed in a fixed order. Pops can come in between.

- Number of possible orders = **Catalan number = C(2n, n)/(n + 1)**: 1, 2, **5**, **14**, **42** for n = 1 to 5.
- **Quick check:** after a number comes out, the **smaller** numbers still inside must come out in **decreasing** order.

*Example:* push 1 2 3 4 5. Order 4 **2 3** 1 5 is **not possible**: after 4, number 3 is above 2.

## Uses of a stack

- Function calls and recursion (**call stack**)
- Changing and evaluating expressions
- Checking brackets
- Reversing a string, decimal to binary
- Undo and redo, browser Back
- Backtracking, **DFS**

> **Past paper (TRE 1, 2):** Recursion uses a **stack**. Infix to postfix and infix to prefix use a **stack**. **Asynchronous data transfer** uses a queue, not a stack.

## Infix, prefix and postfix

| Form | Operator is | A + B becomes | Other name |
|---|---|---|---|
| **Infix** | Between | `A + B` | |
| **Prefix** | Before | `+AB` | Polish notation |
| **Postfix** | After | `AB+` | **Reverse Polish** notation |

Postfix and prefix need **no brackets** and no precedence rules. So computers evaluate them easily, in one scan.

**Precedence:** `( )` first, then `^`, then `*` and `/`, then `+` and `-`.

**Associativity** (when two operators are equal): `^` goes **right to left**, all others go **left to right**.

- 2 ^ 3 ^ 2 = 2 ^ 9 = **512**
- A / B * C = (A / B) * C

### Quick way by hand

Put brackets in the order of solving. Then move each operator to the end of its bracket (postfix) or to the front (prefix). **Operands never change their order.**

- `A + B * C` → postfix `ABC*+`, prefix `+A*BC`
- `(A + B) * C` → postfix `AB+C*`, prefix `*+ABC`
- `A ^ B ^ C` → postfix `ABC^^`, prefix `^A^BC`
- `a + b * c + (d * e)` → postfix `abc*+de*+` (TRE 1)

### Infix to postfix with a stack

Read from left to right:

1. **Operand** → write it.
2. **`(`** → push it.
3. **`)`** → pop and write until `(`. Remove both brackets.
4. **Operator** → first pop operators with **higher or equal** precedence (stop at `(`), then push it. For `^` on `^`, do **not** pop, just push.
5. At the end, pop everything.

*Example:* `A + B * (C - D) / E`

| Read | Stack | Output |
|---|---|---|
| A | | A |
| + | + | A |
| B | + | A B |
| * | + * | A B |
| ( | + * ( | A B |
| C | + * ( | A B C |
| - | + * ( - | A B C |
| D | + * ( - | A B C D |
| ) | + * | A B C D - |
| / | + / | A B C D - * |
| E | + / | A B C D - * E |
| end | | A B C D - * E / + |

Time = **O(n)**.

### Infix to prefix with a stack

1. Reverse the expression and swap `(` with `)`.
2. Change it to postfix, but now pop only **higher** precedence for left-to-right operators. For `^`, pop an equal one also.
3. Reverse the answer.

### Changing between postfix and prefix

| From | Scan | At an operator |
|---|---|---|
| **Postfix** → infix or prefix | Left to right | Pop two. First popped = **right**, second popped = **left** |
| **Prefix** → infix or postfix | **Right to left** | Pop two. First popped = **left**, second popped = **right** |

Then join them and push the result.

- `*+ab-cd` = (a + b) * (c - d) → postfix `ab+cd-*` (TRE 2)

## Evaluating postfix

Scan left to right. Push numbers. At an operator, pop two: **second popped (operator) first popped**. Push the answer.

*Example:* `5 6 2 + * 12 4 / -`

- 6 + 2 = 8, then 5 × 8 = 40
- 12 / 4 = 3, then 40 − 3 = **37**

For **prefix**, scan from **right to left**. Here the **first** popped is the left operand. `- * 6 3 / 8 2` = 18 − 4 = **14**.

**Is it valid?** With binary operators, **operators = operands − 1**. There must always be two values when an operator comes, and one value at the end.

> **Past paper (TRE 3):** `10 5 + 60 6 / * 8` was printed with one operator missing, so the answer was "None". With a last `-`, it is (15 × 10) − 8 = 142.

## Checking brackets

Push every opening bracket. For a closing bracket, pop and match. It is balanced if everything matches and the stack is **empty** at the end. `{()}[]` is correct. `[(])` and `(()` are wrong. The highest stack size = the deepest nesting.

## Recursion

**Recursion:** a function calls itself. It needs a **base case** to stop. Without it, the stack overflows.

Each call makes a **stack frame** (activation record) with the **return address, parameters and local variables**.

| Recursion | Iteration (loop) |
|---|---|
| Uses more memory (stack) | Uses less memory |
| Usually slower | Usually faster |
| Short code for trees, Hanoi | Good for simple repeats |

Every recursive program can also be written with a loop.

| Type | Meaning |
|---|---|
| **Direct** | f calls f |
| **Indirect (mutual)** | A calls B, B calls A |
| **Tail** | The recursive call is the **last** work |
| **Head** | The call comes **first**, work is done on the way back |
| **Tree** | Two or more calls in one function (Fibonacci) |
| **Nested** | The argument is itself a recursive call: `f(f(n + 11))` |

- `return n * fact(n - 1)` is **not** tail recursion, because the multiplication is left. fact(n) uses **O(n)** stack space.
- Print before the call: 3 2 1. Print after the call: 1 2 3.
- Simple recursive Fibonacci takes exponential time. fib(6) makes **25** calls.

**Tower of Hanoi:** n disks, 3 pegs. Least moves = **2ⁿ − 1**. For 3 disks 7, for 6 disks 63, for 10 disks 1023.

## Quick revision

- Stack = LIFO, one end, all main operations O(1).
- Array stack: empty top = −1, full top = MAX − 1.
- Possible pop orders = Catalan: 1, 2, 5, 14, 42.
- `^` is right to left.
- Postfix: scan left to right. Prefix: scan right to left.
- Hanoi: 2ⁿ − 1.
