# Sorting & Searching

## Linear search

Check elements one by one. Works on **any** list: sorted, unsorted or linked.

- Best 1 comparison, worst **n**, average (key present) **(n + 1)/2**.
- **Sentinel search:** put the key at the end of the array. Then the check `i < n` is not needed in the loop. The time is still O(n).

## Binary search

Works only on a **sorted** array. Look at the middle and throw away half each time.

`mid = low + (high - low) / 2` (this way does not overflow)

- key > a[mid] → low = mid + 1. key < a[mid] → high = mid − 1. Stop when low > high.
- Best **O(1)**, average and worst **O(log n)**.
- Most elements checked = **⌊log₂ n⌋ + 1**. For 100: 7. For 1000: 10.
- For 15 elements: 1 needs one check, 2 need two, 4 need three, 8 need four.
- Extra space: loop O(1), recursion O(log n).

*Example:* find 23 in [2, 5, 8, 12, 16, 23, 38]. Check 12, then 23. Found in 2 checks.

> **Past paper (TRE 3):** The order of binary search is **O(log N)**. It was not in the options, so the answer was "None".

## Other searches (sorted data)

| Search | Idea | Time |
|---|---|---|
| **Interpolation** | Guess the place from the value | Average **O(log log n)** if evenly spread, worst O(n) |
| **Jump** | Jump √n steps, then search inside the block | **O(√n)** |

Interpolation: pos = low + (key − a[low]) × (high − low) / (a[high] − a[low])

Best block size in jump search = **√n**. For 256 it is 16.

## Words used in sorting

| Word | Meaning |
|---|---|
| **Stable** | Equal keys keep their old order |
| **In-place** | Needs very little extra memory |
| **Adaptive** | Faster if data is already nearly sorted |
| **Online** | Can sort while data is still coming (insertion sort) |
| **Internal** | All data fits in main memory |
| **External** | Data is too big for memory. Sort small parts (**runs**), then **merge** |

**Inversion:** a pair in the wrong order (i < j but a[i] > a[j]). Most = **n(n − 1)/2**. Sorted array = 0.

## Simple sorts

All three are O(n²). Example array: [5, 1, 4, 2].

### Bubble sort

Compare **neighbours** and swap if wrong. After pass k, the **k largest** are at the end.

- Passes: [1, 4, 2, 5] → [1, 2, 4, 5]
- Comparisons without a flag = **n(n − 1)/2** always.
- With a "swapped" flag, sorted data takes only one pass: best **O(n)**.
- **Swaps = number of inversions** (here 4).

### Selection sort

Find the **smallest** and swap it to the front. After pass k, the **k smallest** are at the front.

- Passes: [1, 5, 4, 2] → [1, 2, 4, 5] → same
- Comparisons = n(n − 1)/2 **always**, so the best case is also **O(n²)**.
- At most **n − 1 swaps**. Good when writing is costly.
- **Not stable.**

### Insertion sort

Take the next element and put it in the right place in the sorted left part, like playing cards.

- Passes: [1, 5, 4, 2] → [1, 4, 5, 2] → [1, 2, 4, 5]
- Best **O(n)** when sorted (n − 1 comparisons). Worst O(n²).
- **Shifts = inversions.** Few inversions → almost O(n).
- Best for **small** or **nearly sorted** data. Stable, in-place, online.
- Finding the place by binary search does not help enough. Shifting is still O(n²).

### Shell sort

Insertion sort on elements that are a **gap** apart. The gap becomes smaller until it is **1**. In-place, not stable. Time depends on the gaps.

## Merge sort

**Divide and conquer:** cut in half, sort both halves, **merge**.

- T(n) = 2T(n/2) + n → **O(n log n)** in best, average and worst.
- Needs **O(n)** extra space. **Stable.**
- Merging lists of m and n: at most **m + n − 1** comparisons.
- Bottom-up passes = **⌈log₂ n⌉**. For 20 elements: 5.
- Best for **linked lists** and **external sorting**.

## Quick sort

**Divide and conquer:** choose a **pivot**. Put smaller elements on the left and larger on the right (**partition**). Then sort both sides. The main work is in the partition.

**Lomuto partition** (last element is the pivot):

```
i = low - 1;
for (j = low; j < high; j++)
    if (a[j] <= pivot) { i++; swap(a[i], a[j]); }
swap(a[i + 1], a[high]);
```

*Example:* [7, 2, 9, 4, 5], pivot 5 → **[2, 4, 5, 7, 9]**. The pivot is now in its final place. One partition makes n − 1 comparisons.

**Hoare partition** (first element is the pivot): one pointer comes from the left and stops at an element ≥ pivot. One comes from the right and stops at an element ≤ pivot. Swap them. When they cross, put the pivot in the middle. *Example:* [50, 70, 20, 90, 40, 10, 60] → [40, 10, 20, **50**, 90, 70, 60].

| Case | When | Time |
|---|---|---|
| Best, average | Pivot near the middle | O(n log n) |
| **Worst** | Pivot always the smallest or largest: **already sorted** data with first or last pivot, or all equal keys (Lomuto) | **O(n²)**, T(n) = T(n − 1) + n |

- **Random pivot** or **median of three** makes the worst case rare.
- In-place, but the recursion stack takes O(log n) on average, O(n) at worst. **Not stable.**

## Heap sort

Build a **max-heap** (O(n)). Then swap the root with the last element, make the heap smaller and repair it. Repeat.

- **O(n log n)** in all cases, **O(1)** extra space.
- Not stable, **not adaptive**.
- Use it when you need a sure O(n log n) with almost no extra memory.

> **Exam trap:** Some notes call heap sort adaptive. It is **not**. Sorted data does not make it faster.

## Sorts that do not compare

| Sort | Idea | Time |
|---|---|---|
| **Counting** | Count each value, then make running totals | O(n + k), k = range |
| **Radix (LSD)** | Sort by units, then tens, then hundreds … | O(d(n + k)), d = digits |
| **Bucket** | Spread into buckets, sort each one | O(n) average if evenly spread, worst O(n²) |

- Counting sort is good for a **small range**, like marks 0 to 100.
- In radix sort, each digit pass **must be stable**. Number of passes = digits in the largest number.

*Radix example:* [170, 45, 75, 90, 802, 24, 2, 66]

- Units: 170, 90, 802, 2, 24, 45, 75, 66
- Tens: 802, 2, 24, 45, 66, 170, 75, 90
- Hundreds: 2, 24, 45, 66, 75, 90, 170, 802

## All sorts together

| Sort | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Bubble (flag) | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | **No** |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | **O(n)** | Yes |
| Quick | O(n log n) | O(n log n) | **O(n²)** | O(log n) | **No** |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | **No** |
| Counting | O(n + k) | O(n + k) | O(n + k) | O(n + k) | Yes |
| Radix | O(d(n + k)) | O(d(n + k)) | O(d(n + k)) | O(n + k) | Yes |

**Not stable:** Selection, Quick, Heap, Shell.

**Limit:** any sort that compares needs at least **Ω(n log n)** comparisons in the worst case. Least number = ⌈log₂(n!)⌉. For 5 elements: **7**.

> **Past paper (TRE 2, 3):** **Merge sort** is a divide-and-conquer algorithm. Heap sort and bubble sort are not.

## String matching

Find a pattern (length m) in a text (length n).

| Method | Idea | Time |
|---|---|---|
| **Naive** | Try every position | O((n − m + 1) × m) |
| **Rabin-Karp** | Compare **hash** values first | Average O(n + m), worst O((n − m + 1) × m) |
| **KMP** | Uses a **prefix table**. Never goes back in the text | **O(n + m)** |
| **Boyer-Moore** | Compares from **right to left**. Uses bad-character and good-suffix rules | Very fast in practice |

**Spurious hit** (Rabin-Karp): the hash is the same but the text is different.

**KMP table π:** for each place, the length of the longest start that is also an end (not the whole part).

| | A | B | A | B | A | C |
|---|---|---|---|---|---|---|
| π | 0 | 0 | 1 | 2 | 3 | 0 |

## Quick revision

- Binary search: sorted only, ⌊log₂ n⌋ + 1 checks.
- Bubble swaps = insertion shifts = inversions.
- Selection: always n(n − 1)/2 comparisons, at most n − 1 swaps.
- Merge: stable, O(n) space. Heap: O(1) space, not stable.
- Quick worst case: sorted data with an end pivot.
- KMP = O(n + m).
