# Sorting & Searching

**Our story.** The results are out. Mr. Das has the answer sheets of 1,000 students in no order. Parents come and ask for one sheet, and the principal wants a merit list. So there are two jobs: searching and sorting.

## Linear search

**Problem:** The sheets are in no order. The only way is to look at them one by one.

![In 1,000 names, linear search may need 1,000 checks, jump search about 62 and binary search 10.](img/search-steps.svg)

Check elements one by one. Works on **any** list: sorted, unsorted or linked.

- Best 1 comparison, worst **n**, average (key present) **(n + 1)/2**.
- **Sentinel search:** put the key at the end of the array. Then the check `i < n` is not needed in the loop. The time is still O(n).

> Q: There are 50 elements and the key is not there. How many comparisons does linear search make?
>
> **50.**

## Binary search

**Problem:** Now the sheets are in order of roll number. Mr. Das opens the middle one and can throw away half of the pile.

Works only on a **sorted** array. Look at the middle and throw away half each time.

`mid = low + (high - low) / 2` (this way does not overflow)

- key > a[mid] → low = mid + 1. key < a[mid] → high = mid − 1. Stop when low > high.
- Best **O(1)**, average and worst **O(log n)**.
- Most elements checked = **⌊log₂ n⌋ + 1**. For 100: 7. For 1000: 10.
- For 15 elements: 1 needs one check, 2 need two, 4 need three, 8 need four.
- Extra space: loop O(1), recursion O(log n).

*Example:* find 23 in [2, 5, 8, 12, 16, 23, 38]. Check 12, then 23. Found in 2 checks.

![The middle is 12. Then only 16, 23 and 38 are left, and the middle is 23.](img/binary-search.svg)

> **Past paper (TRE 3):** The order of binary search is **O(log N)**. It was not in the options, so the answer was "None".

> Q: What is the most number of checks for 500 sorted elements?
>
> ⌊log₂ 500⌋ + 1 = 8 + 1 = **9**.

> Q: The list is not sorted. Can we use binary search?
>
> **No.** Sort first, or use linear search.

## Other searches (sorted data)

![To find 80 between 10 and 90, the first guess is near the end.](img/interpolation.svg)

![Jump from 3 to 12 to 21, and then look one by one in the last block.](img/jump-search.svg)

| Search | Idea | Time |
|---|---|---|
| **Interpolation** | Guess the place from the value | Average **O(log log n)** if evenly spread, worst O(n) |
| **Jump** | Jump √n steps, then search inside the block | **O(√n)** |

Interpolation: pos = low + (key − a[low]) × (high − low) / (a[high] − a[low])

Best block size in jump search = **√n**. For 256 it is 16.

> Q: What is the best block size in jump search for 400 elements?
>
> √400 = **20**.

> Q: The values are evenly spread. Which search takes O(log log n) on average?
>
> **Interpolation** search.

## Words used in sorting

**Problem:** Ravi and Meena both have 80 marks, and Ravi was first in the old list. Must Ravi still be first after sorting?

| Word | Meaning |
|---|---|
| **Stable** | Equal keys keep their old order |
| **In-place** | Needs very little extra memory |
| **Adaptive** | Faster if data is already nearly sorted |
| **Online** | Can sort while data is still coming (insertion sort) |
| **Internal** | All data fits in main memory |
| **External** | Data is too big for memory. Sort small parts (**runs**), then **merge** |

![After a stable sort, Ravi 80 is still before Meena 80.](img/stable-sort.svg)

![Four sorted runs are merged into one sorted file on the disk.](img/external-sort.svg)

**Inversion:** a pair in the wrong order (i < j but a[i] > a[j]). Most = **n(n − 1)/2**. Sorted array = 0.

![In 5 1 4 2 there are four wrong pairs: (5,1), (5,4), (5,2) and (4,2).](img/inversions.svg)

> Q: How many inversions are in [3, 1, 2]?
>
> (3,1) and (3,2): **2**.

> Q: What is the most number of inversions for 6 elements?
>
> 6 × 5 ÷ 2 = **15**.

## Simple sorts

**Problem:** The children of one class must stand in a line by height. There are three simple ways to do it.

All three are O(n²). Example array: [5, 1, 4, 2].

### Bubble sort

![In the first pass, 5 changes places with 1, 4 and 2 and reaches the end.](img/bubble-pass.svg)

Compare **neighbours** and swap if wrong. After pass k, the **k largest** are at the end.

- Passes: [1, 4, 2, 5] → [1, 2, 4, 5]
- Comparisons without a flag = **n(n − 1)/2** always.
- With a "swapped" flag, sorted data takes only one pass: best **O(n)**.
- **Swaps = number of inversions** (here 4).

> Q: How many comparisons does bubble sort without a flag make for 8 elements?
>
> 8 × 7 ÷ 2 = **28**.

> Q: After 2 passes, what is sure?
>
> The **2 largest** elements are in their places.

### Selection sort

![Each pass finds the smallest one and puts it at the front.](img/selection-pass.svg)

Find the **smallest** and swap it to the front. After pass k, the **k smallest** are at the front.

- Passes: [1, 5, 4, 2] → [1, 2, 4, 5] → same
- Comparisons = n(n − 1)/2 **always**, so the best case is also **O(n²)**.
- At most **n − 1 swaps**. Good when writing is costly.
- **Not stable.**

> Q: The data is already sorted. What is the time of selection sort?
>
> Still **O(n²)**.

> Q: What is the most number of swaps for 10 elements?
>
> **9.**

### Insertion sort

![Take 1, then 4, then 2, and put each one in its right place on the left.](img/insertion-pass.svg)

Take the next element and put it in the right place in the sorted left part, like playing cards.

- Passes: [1, 5, 4, 2] → [1, 4, 5, 2] → [1, 2, 4, 5]
- Best **O(n)** when sorted (n − 1 comparisons). Worst O(n²).
- **Shifts = inversions.** Few inversions → almost O(n).
- Best for **small** or **nearly sorted** data. Stable, in-place, online.
- Finding the place by binary search does not help enough. Shifting is still O(n²).

> Q: The list is almost sorted. Which simple sort is the best?
>
> **Insertion sort.**

> Q: How many comparisons for 10 elements that are already sorted?
>
> **9.**

### Shell sort

![With gap 4, 9 is compared with 5 and 8 with 6.](img/shell-gap.svg)

Insertion sort on elements that are a **gap** apart. The gap becomes smaller until it is **1**. In-place, not stable. Time depends on the gaps.

> Q: What must the last gap be?
>
> **1.**

## Merge sort

**Problem:** Two teachers can each sort half of the sheets. Then it is easy to join two sorted piles.

![7 2 9 4 is cut until single elements are left. Then they are merged to 2 4 7 9.](img/merge-sort.svg)

![Only the two front elements are compared, and the smaller one is taken.](img/merge-step.svg)

**Divide and conquer:** cut in half, sort both halves, **merge**.

- T(n) = 2T(n/2) + n → **O(n log n)** in best, average and worst.
- Needs **O(n)** extra space. **Stable.**
- Merging lists of m and n: at most **m + n − 1** comparisons.
- Bottom-up passes = **⌈log₂ n⌉**. For 20 elements: 5.
- Best for **linked lists** and **external sorting**.

> Q: How much extra space does merge sort need for n elements?
>
> **O(n).**

> Q: How many bottom-up passes are needed for 32 elements?
>
> log₂ 32 = **5**.

> Q: What is the worst time of merge sort?
>
> **O(n log n)**, the same as the best.

## Quick sort

**Problem:** Imran says: "Amit, stand here. All shorter children go left, and all taller children go right." Now Amit is in the final place.

**Divide and conquer:** choose a **pivot**. Put smaller elements on the left and larger on the right (**partition**). Then sort both sides. The main work is in the partition.

**Lomuto partition** (last element is the pivot):

```
i = low - 1;
for (j = low; j < high; j++)
    if (a[j] <= pivot) { i++; swap(a[i], a[j]); }
swap(a[i + 1], a[high]);
```

*Example:* [7, 2, 9, 4, 5], pivot 5 → **[2, 4, 5, 7, 9]**. The pivot is now in its final place. One partition makes n − 1 comparisons.

![The pivot is 5. After the partition, 2 4 are on the left and 7 9 on the right.](img/partition.svg)

**Hoare partition** (first element is the pivot): one pointer comes from the left and stops at an element ≥ pivot. One comes from the right and stops at an element ≤ pivot. Swap them. When they cross, put the pivot in the middle. *Example:* [50, 70, 20, 90, 40, 10, 60] → [40, 10, 20, **50**, 90, 70, 60].

| Case | When | Time |
|---|---|---|
| Best, average | Pivot near the middle | O(n log n) |
| **Worst** | Pivot always the smallest or largest: **already sorted** data with first or last pivot, or all equal keys (Lomuto) | **O(n²)**, T(n) = T(n − 1) + n |

![A good pivot cuts 8 into 4 and 4. A bad pivot goes 8, 7, 6, 5.](img/quick-worst.svg)

- **Random pivot** or **median of three** makes the worst case rare.
- In-place, but the recursion stack takes O(log n) on average, O(n) at worst. **Not stable.**

> Q: After one partition we have [3, 1, 4, 9, 7, 8]. Which element can be the pivot?
>
> **4.** All before it are smaller and all after it are larger.

> Q: When is quick sort O(n²)?
>
> When the pivot is always the **smallest or the largest**.

> Q: Is quick sort stable?
>
> **No.**

## Heap sort

![10 is swapped with the last element. Then the heap is repaired and 5 is on the top.](img/heap-sort.svg)

Build a **max-heap** (O(n)). Then swap the root with the last element, make the heap smaller and repair it. Repeat.

- **O(n log n)** in all cases, **O(1)** extra space.
- Not stable, **not adaptive**.
- Use it when you need a sure O(n log n) with almost no extra memory.

> **Exam trap:** Some notes call heap sort adaptive. It is **not**. Sorted data does not make it faster.

> Q: You need a sure O(n log n) and almost no extra memory. Which sort?
>
> **Heap sort.**

## Sorts that do not compare

**Problem:** The marks are only from 0 to 100. Mr. Das can just count how many students got each mark.

| Sort | Idea | Time |
|---|---|---|
| **Counting** | Count each value, then make running totals | O(n + k), k = range |
| **Radix (LSD)** | Sort by units, then tens, then hundreds … | O(d(n + k)), d = digits |
| **Bucket** | Spread into buckets, sort each one | O(n) average if evenly spread, worst O(n²) |

![There are two 0s, one 1 and three 2s, so the sorted list is 0 0 1 2 2 2.](img/counting-sort.svg)

![Six numbers are put in five buckets: 0–9, 10–19 and so on.](img/bucket-sort.svg)

- Counting sort is good for a **small range**, like marks 0 to 100.
- In radix sort, each digit pass **must be stable**. Number of passes = digits in the largest number.

*Radix example:* [170, 45, 75, 90, 802, 24, 2, 66]

- Units: 170, 90, 802, 2, 24, 45, 75, 66
- Tens: 802, 2, 24, 45, 66, 170, 75, 90
- Hundreds: 2, 24, 45, 66, 75, 90, 170, 802

![The list after sorting by units, then tens, then hundreds.](img/radix-sort.svg)

> Q: How many passes does radix sort need for [5, 1234, 77, 810]?
>
> **4**, because the largest number has 4 digits.

> Q: Is counting sort good for numbers from 1 to 100 crore?
>
> **No.** The range is too large.

## All sorts together

![A tree of questions for three elements a, b, c. Each answer is a yes or a no.](img/decision-tree.svg)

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

> Q: Which of these is stable: heap, quick, merge?
>
> **Merge.**

> Q: What is the least number of comparisons, in the worst case, for 4 elements?
>
> ⌈log₂ 24⌉ = **5**.

## String matching

**Problem:** Find the word "Sunrise" in a book of 500 pages. Must we check every letter again and again?

Find a pattern (length m) in a text (length n).

| Method | Idea | Time |
|---|---|---|
| **Naive** | Try every position | O((n − m + 1) × m) |
| **Rabin-Karp** | Compare **hash** values first | Average O(n + m), worst O((n − m + 1) × m) |
| **KMP** | Uses a **prefix table**. Never goes back in the text | **O(n + m)** |
| **Boyer-Moore** | Compares from **right to left**. Uses bad-character and good-suffix rules | Very fast in practice |

**Spurious hit** (Rabin-Karp): the hash is the same but the text is different.

![41 mod 13 is 2. The number 15 also gives 2, so it is a spurious hit.](img/rabin-karp.svg)

**KMP table π:** for each place, the length of the longest start that is also an end (not the whole part).

| | A | B | A | B | A | C |
|---|---|---|---|---|---|---|
| π | 0 | 0 | 1 | 2 | 3 | 0 |

![Five letters match and then C fails. The pattern moves 2 places and ABA is not checked again.](img/kmp.svg)

![The check starts from the last letter. D is not in XMAN, so the pattern jumps 4 places.](img/boyer-moore.svg)

> Q: The text has 10 letters and the pattern has 3. How many positions does the naive method try?
>
> 10 − 3 + 1 = **8**.

> Q: Write the π table of AAAB.
>
> **0 1 2 0**

> Q: Which method compares from right to left?
>
> **Boyer-Moore.**

## Quick revision

- Binary search: sorted only, ⌊log₂ n⌋ + 1 checks.
- Bubble swaps = insertion shifts = inversions.
- Selection: always n(n − 1)/2 comparisons, at most n − 1 swaps.
- Merge: stable, O(n) space. Heap: O(1) space, not stable.
- Quick worst case: sorted data with an end pivot.
- KMP = O(n + m).
