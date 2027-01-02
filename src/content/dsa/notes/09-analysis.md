# Algorithm Analysis

**Our story.** Ravi and Meena each write a program to find a name in the register. Ravi says, "My program is faster." But his computer is new, and the old computer of Meena is slow. So how can we compare the two programs fairly?

## What is an algorithm?

![A recipe takes rice and water, has clear steps, and gives cooked rice.](img/algo-recipe.svg)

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

![The four shapes of a flowchart with their names.](img/flowchart-shapes.svg)

> Q: "Add some salt." Which property of an algorithm is broken?
>
> **Definiteness.** "Some" is not clear.

> Q: A method never stops. Is it an algorithm?
>
> **No.** It breaks **finiteness**.

## A priori and a posteriori

![Before running, we count the steps. After running, we look at the clock.](img/priori-posteriori.svg)

| A priori | A posteriori |
|---|---|
| **Before** running | **After** running |
| Count steps using n | Measure real time and memory |
| Does **not** depend on the machine | Depends on machine, language and compiler |
| Answer like O(n²) | Answer like 2.5 seconds |

> Q: Ravi uses a stopwatch on his program. Which analysis is this?
>
> **A posteriori.**

> Q: Which one gives the same answer on every computer?
>
> **A priori.**

## Best, average and worst case

![The book is found at the first place, in the middle, or only at the last place.](img/best-worst.svg)

- **Best case:** least time for size n.
- **Worst case:** most time for size n. It is a promise for every input.
- **Average case:** the usual time over all inputs.

*Linear search:* best 1, worst n, average (n + 1)/2.

> Q: Linear search in 99 elements. What is the average number of comparisons, if the key is present?
>
> (99 + 1) ÷ 2 = **50**.

## Asymptotic notations

**Problem:** "The journey takes at most 3 hours." "It takes at least 1 hour." Both can be true. Big-O and Omega speak in the same way.

| Symbol | Meaning | Like |
|---|---|---|
| **O** (Big-O) | **Upper** bound | ≤ |
| **Ω** (Omega) | **Lower** bound | ≥ |
| **Θ** (Theta) | **Tight** bound (both) | = |
| **o** (little-o) | Strictly smaller | < |
| **ω** (little-omega) | Strictly larger | > |

![O is a roof over f(n), Omega is a floor under it, and Theta is both.](img/bounds.svg)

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

> Q: What is Θ of 5n³ + 100n² + 9?
>
> **Θ(n³).**

> Q: Is it true that n = O(n²)?
>
> **Yes.** O is only an upper bound.

> Q: Is it true that n = Θ(n²)?
>
> **No.** n² is not a tight bound of n.

> Q: Is 2ⁿ⁺³ = O(2ⁿ)?
>
> **Yes.** It is 8 × 2ⁿ.

## Order of growth

**Problem:** For 10 students every program is fast. What happens when there are 10 lakh students?

![2ⁿ and n² go up very fast. n log n goes up slowly. n and log n stay low.](img/growth-curves.svg)

![For n = 100, log n is 7 and n² is 10,000, but 2ⁿ has 31 digits.](img/growth-table.svg)

**1 < log log n < log n < √n < n < n log n < n² < n³ < n^(log n) < 2ⁿ < 4ⁿ < n! < nⁿ**

- Any power of n beats any power of log n.
- Any exponential beats any power of n.
- **Hard to compare? Take log of both.** n^(log n) → (log n)², and 2ⁿ → n. So 2ⁿ is bigger.

> Q: Put in order from slow to fast growth: n², log n, n log n, √n.
>
> **log n < √n < n log n < n²**

> Q: Which is larger for big n: n¹⁰⁰ or 2ⁿ?
>
> **2ⁿ.** Any exponential beats any power of n.

## Time of loops

**Problem:** How do we find the time without running the program? We count how many times the inner line runs.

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

![i++ needs 16 rounds to reach 16. Doubling needs only 5 rounds.](img/loop-doubling.svg)

![Loops one after the other give n + m. Loops one inside the other give n × n.](img/loops-after-inside.svg)

**Exact counts:**

- Inner `j < i`: 0 + 1 + … + (n − 1) = **n(n − 1)/2**
- Three loops `k < j < i < n`: n(n − 1)(n − 2)/6. For n = 10: 120.
- `for (i = n; i > 0; i /= 2)` runs **⌊log₂ n⌋ + 1** times. For n = 100: 7.

![For n = 6, the full square has 36 runs, the triangle has 15 and one loop has 6.](img/nested-loops.svg)

### Step count

Count how many times each line runs. A loop check runs **one time more** than its body.

```
s = 0;                       // 1
for (i = 0; i < n; i++)      // n + 1
    s = s + a[i];            // n
return s;                    // 1
```

Total = **2n + 3**. Adding two m × n matrices = 2mn + 2m + 1.

> Q: How many times does `for (i = 1; i <= 64; i *= 2)` run?
>
> 1, 2, 4, 8, 16, 32, 64 → **7** times.

> Q: Inner loop `j < i`, outer loop n = 20. How many runs of the inner line?
>
> 20 × 19 ÷ 2 = **190**.

> Q: The body of a loop runs 10 times. How many times is the condition checked?
>
> **11** times.

> Q: `for (i = 1; i * i <= 100; i++)` runs how many times?
>
> **10** times.

## Recurrence relations

**Problem:** Merge sort calls itself two times. How do we count steps when the function is inside itself?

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

![16 becomes 8, 4, 2 and 1. Four cuts are needed, and log₂ 16 = 4.](img/halving.svg)

![Each level of the tree costs n, and there are about log n levels.](img/recursion-tree.svg)

**Three ways to solve:**

1. **Substitution:** put the value again and again until you see a pattern.
2. **Recursion tree:** draw the calls and add the cost of every level.
3. **Master theorem:** a direct formula.

### Master theorem

![A scale with leaves on one side and f(n) on the other. The heavy side wins.](img/master-scale.svg)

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

> Q: T(n) = 4T(n/2) + n. Find the time.
>
> n² against n → case 1 → **Θ(n²)**.

> Q: T(n) = 3T(n/3) + n. Find the time.
>
> n against n → case 2 → **Θ(n log n)**.

> Q: T(n) = T(n/2) + n². Find the time.
>
> n⁰ = 1 against n² → case 3 → **Θ(n²)**.

> Q: T(n) = T(n − 1) + 1. Can we use the master theorem?
>
> **No.** The size goes down by 1, not by division. The answer is Θ(n).

## Space complexity

![Recursive fact(4) keeps four frames. The loop keeps only one box.](img/space-stack.svg)

**S(P) = c + Sp**

- **c = fixed part:** code, constants, simple variables.
- **Sp = changing part:** depends on the input. Recursion stack, dynamic memory.

Recursive factorial uses **Θ(n)** stack space. The loop form uses Θ(1).

**Time-space trade-off:** use more memory to save time. *Example:* saving answers in a table (**memoization**) makes Fibonacci Θ(n).

![The Fibonacci numbers 0 1 1 2 3 5 8 13 in a table. Each one is the sum of the last two.](img/memo-table.svg)

> Q: A recursive function calls itself n times, one inside the other. How much stack space?
>
> **Θ(n).**

## Amortised analysis

**Problem:** Mr. Das buys a new cupboard only when the old one is full. That day costs a lot, but what is the cost for each file?

It gives the **average cost of one operation in a long series**, even in the worst case. It does not use probability.

*Example:* an array that doubles when full. One append can cost Θ(n), but n appends cost less than 3n. So each costs **Θ(1) amortised**.

![The costs of nine appends are 1 2 3 1 5 1 1 1 9. The average is below 3.](img/amortised-bars.svg)

Three methods: **aggregate, accounting, potential**.

> Q: Does amortised analysis use probability?
>
> **No.** It is the average over a series of operations.

## Quick revision

- O upper, Ω lower, Θ both.
- log n < √n < n < n log n < n² < 2ⁿ < n! < nⁿ
- i × 2 → log n. i × i → log log n. i × i ≤ n → √n.
- Binary search log n, merge sort n log n, Hanoi 2ⁿ.
- Master: compare f(n) with n^(log_b a).
