# Algorithm Analysis

## What is an algorithm?

An **algorithm** is a step-by-step method to solve a problem, which ends after a limited number of steps.

| Property | Meaning |
|---|---|
| **Input** | Zero or more |
| **Output** | At least one |
| **Definiteness** | Every step is clear, with only one meaning |
| **Finiteness** | It must stop |
| **Effectiveness** | Every step is simple enough to do |

It does **not** need a programming language.

| Algorithm | Program |
|---|---|
| Must stop | May run forever (an operating system) |
| Any language, even English | Written in a programming language |

- **Pseudocode:** simple English-like steps. It does not run on a computer.
- **Flowchart:** oval = start and stop, rectangle = process, **diamond = decision**, parallelogram = input and output.

## A priori and a posteriori

| A priori | A posteriori |
|---|---|
| **Before** running | **After** running |
| Count steps using n | Measure real time and memory |
| Does **not** depend on the machine | Depends on machine, language and compiler |
| Answer like O(n²) | Answer like 2.5 seconds |

## Best, average and worst case

- **Best case:** least time for size n.
- **Worst case:** most time for size n. It is a promise for every input.
- **Average case:** the usual time over all inputs.

*Linear search:* best 1, worst n, average (n + 1)/2.

## Asymptotic notations

| Symbol | Meaning | Like |
|---|---|---|
| **O** (Big-O) | **Upper** bound | ≤ |
| **Ω** (Omega) | **Lower** bound | ≥ |
| **Θ** (Theta) | **Tight** bound (both) | = |
| **o** (little-o) | Strictly smaller | < |
| **ω** (little-omega) | Strictly larger | > |

- **f(n) = O(g(n))** if f(n) ≤ c × g(n) for all n ≥ n₀, for some positive c and n₀.
- Θ is true only if **both** O and Ω are true.
- f = o(g): f/g goes to 0. f = ω(g): f/g goes to infinity.

> **Exam trap:** O does **not** mean worst case and Ω does **not** mean best case. They are bounds and can be used for any case.

> **Past paper (TRE 3):** Big-O gives the **upper bound** of the running time.

**Rules:**

- Drop constants and small terms: 3n² + 5n + 7 = Θ(n²).
- The base of a log does not matter: log₂ n = Θ(log₁₀ n).
- log(n²) = 2 log n = Θ(log n).
- **log(n!) = Θ(n log n)**
- 2ⁿ⁺¹ = O(2ⁿ), but **2²ⁿ is not O(2ⁿ)**. Also 2ⁿ is not Θ(3ⁿ).
- 2^(log₂ n) = n.
- n log n is also O(n²), because O is only an upper bound.

**Properties:** O, Ω, Θ are all reflexive and transitive. Only **Θ is symmetric**. f = O(g) means g = Ω(f).

## Order of growth

**1 < log log n < log n < √n < n < n log n < n² < n³ < n^(log n) < 2ⁿ < 4ⁿ < n! < nⁿ**

- Any power of n beats any power of log n.
- Any exponential beats any power of n.
- **Hard to compare? Take log of both.** n^(log n) → (log n)², and 2ⁿ → n. So 2ⁿ is bigger.

## Time of loops

| Loop | Time |
|---|---|
| `for (i = 0; i < n; i++)` | Θ(n) |
| `for (i = 0; i < n; i += 2)` | Θ(n), runs n/2 times |
| `for (i = 1; i < n; i *= 2)` or `i /= 2` | **Θ(log n)** |
| `for (i = 2; i <= n; i = i * i)` | **Θ(log log n)** |
| `for (i = 1; i * i <= n; i++)` | **Θ(√n)** |
| Two loops, one **after** the other (n and m) | Θ(n + m) |
| Two loops, one **inside** the other | Θ(n²) |
| Outer n, inner doubling | Θ(n log n) |
| Outer i to n, inner `j += i` | Θ(n log n), since n/1 + n/2 + n/3 + … |
| Outer i doubling, inner j < i | **Θ(n)**, since 1 + 2 + 4 + … < 2n |

**Exact counts:**

- Inner `j < i`: 0 + 1 + … + (n − 1) = **n(n − 1)/2**
- Three loops `k < j < i < n`: n(n − 1)(n − 2)/6. For n = 10: 120.
- `for (i = n; i > 0; i /= 2)` runs **⌊log₂ n⌋ + 1** times. For n = 100: 7.

### Step count

Count how many times each line runs. A loop check runs **one time more** than its body.

```
s = 0;                       // 1
for (i = 0; i < n; i++)      // n + 1
    s = s + a[i];            // n
return s;                    // 1
```

Total = **2n + 3**. Adding two m × n matrices = 2mn + 2m + 1.

## Recurrence relations

A **recurrence** gives the time of a recursive algorithm using smaller sizes.

| Recurrence | Answer | Example |
|---|---|---|
| T(n) = T(n/2) + 1 | **Θ(log n)** | Binary search |
| T(n) = T(n − 1) + 1 | Θ(n) | Factorial |
| T(n) = T(n/2) + n | Θ(n) | |
| T(n) = 2T(n/2) + 1 | Θ(n) | Tree traversal |
| T(n) = 2T(n/2) + n | **Θ(n log n)** | Merge sort |
| T(n) = T(n − 1) + log n | Θ(n log n) | |
| T(n) = T(n − 1) + n | **Θ(n²)** | Quick sort, worst |
| T(n) = 2T(n − 1) + 1 | **Θ(2ⁿ)** | Tower of Hanoi: 2ⁿ − 1 |
| T(n) = n × T(n − 1) | Θ(n!) | |

**Three ways to solve:**

1. **Substitution:** put the value again and again until you see a pattern.
2. **Recursion tree:** draw the calls and add the cost of every level.
3. **Master theorem:** a direct formula.

### Master theorem

For **T(n) = aT(n/b) + f(n)**, where a = number of subproblems and n/b = size of each. Compare f(n) with **n^(log_b a)**.

| Case | If f(n) is | T(n) |
|---|---|---|
| 1 | Smaller | Θ(n^(log_b a)) |
| 2 | Equal | Θ(n^(log_b a) × log n) |
| 3 | Larger (and the regularity condition is true) | Θ(f(n)) |

"Smaller" and "larger" mean by a **power of n**, not only by a log.

- 2T(n/2) + 1: n against 1 → case 1 → Θ(n)
- 4T(n/2) + n²: n² against n² → case 2 → **Θ(n² log n)**
- 8T(n/2) + n²: n³ against n² → case 1 → Θ(n³)
- 2T(n/2) + n²: n against n² → case 3 → Θ(n²)
- 2T(n/2) + n log n → Θ(n log² n), an extended form of case 2

For **T(√n)**, put n = 2ᵐ. T(n) = T(√n) + log n becomes S(m) = S(m/2) + m = Θ(m) = **Θ(log n)**.

## Space complexity

**S(P) = c + Sp**

- **c = fixed part:** code, constants, simple variables.
- **Sp = changing part:** depends on the input. Recursion stack, dynamic memory.

Recursive factorial uses **Θ(n)** stack space. The loop form uses Θ(1).

**Time-space trade-off:** use more memory to save time. *Example:* saving answers in a table (**memoization**) makes Fibonacci Θ(n).

## Amortised analysis

It gives the **average cost of one operation in a long series**, even in the worst case. It does not use probability.

*Example:* an array that doubles when full. One append can cost Θ(n), but n appends cost less than 3n. So each costs **Θ(1) amortised**.

Three methods: **aggregate, accounting, potential**.

## Quick revision

- O upper, Ω lower, Θ both.
- log n < √n < n < n log n < n² < 2ⁿ < n! < nⁿ
- i × 2 → log n. i × i → log log n. i × i ≤ n → √n.
- Binary search log n, merge sort n log n, Hanoi 2ⁿ.
- Master: compare f(n) with n^(log_b a).
