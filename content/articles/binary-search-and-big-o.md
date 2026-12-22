---
title: "Find one name among a million in 20 steps: binary search and Big O"
headline: "A million names, *20 steps.*"
description: "Linear search vs binary search, why log₂ of a million is about 20, and how Big O notation predicts whether code that's fast today will still be fast with a hundred times more data."
date: 2026-03-17
issue: 16
section: technology
tags: [algorithms, big o, maths, python, databases]
featured: false
cover: { motif: binary, accent: blue }
---

You have a sorted list of one million names and you want to know whether "Zainab" is in it. How many names do you have to check?

## The slow way: check every name

Start at the top and compare each name in turn. In the worst case you check all **1,000,000**. Double the list and the work doubles. This is **linear search**, written O(n): the work grows in proportion to n, the number of items.

## The fast way: halve the list each time

Because the list is sorted, you can open it in the middle. If the middle name comes after "Zainab" alphabetically, the answer must be in the first half; otherwise it's in the second. One comparison throws away half the list. Repeat:

<div class="formula">1,000,000 → 500,000 → 250,000 → 125,000 → … → 1
number of halvings = log₂(1,000,000) ≈ <b>19.93 → 20 steps</b></div>

This is **binary search**, O(log n). Its real power shows as the data grows:

| Items (n) | Linear search, worst case | Binary search, worst case |
|---|---|---|
| 1,000 | 1,000 | 10 |
| 1,000,000 | 1,000,000 | 20 |
| 1,000,000,000 | 1,000,000,000 | 30 |

A thousand times more data costs binary search just **ten more steps**.

## Big O in one table

Big O describes how work grows with input size, ignoring constant details:

| Growth | Example | n = 1,000,000 |
|---|---|---|
| O(log n) | binary search, database index lookup | ~20 |
| O(n) | reading every row once | 1,000,000 |
| O(n log n) | good sorting algorithms | ~20,000,000 |
| O(n²) | comparing every item with every other | 1,000,000,000,000 |

At a rough 100 million simple operations per second, the O(n log n) job takes about **0.2 seconds** and the O(n²) job about **10,000 seconds, nearly 2.8 hours**. Same data, same computer.

## In practice

```python
import bisect

names = sorted(all_names)            # sort once: O(n log n)
i = bisect.bisect_left(names, "Zainab")
found = i < len(names) and names[i] == "Zainab"   # O(log n)

# For repeated membership checks, a set is usually simplest:
name_set = set(all_names)            # average O(1) lookups
"Zainab" in name_set
```

The same idea runs underneath databases: an **index** keeps values sorted in a tree, so a lookup touches a handful of pages instead of scanning the whole table. A query that's instant on 1,000 test rows and painfully slow on 10 million real ones is usually missing an index.

There's a security twist, too. Password-hashing algorithms such as bcrypt are made **deliberately slow**, and the exponential growth from [Issue 01](/cybersecurity/how-long-to-crack-your-password/) is what makes brute-forcing a long password hopeless. Sometimes you want the work to grow quickly, as long as it's the attacker doing it.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Ask how the work grows, not how fast it is today.</p></div>
