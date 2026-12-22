---
title: "\"Anonymous\" data isn't: how three harmless facts can identify you"
headline: "Three harmless facts, *one person.*"
description: "Removing names doesn't make data anonymous. The maths of why birth date, area and gender single most people out, what a CNIC number reveals, and how k-anonymity and differential privacy help."
date: 2027-01-12
issue: 25
section: data-science
tags: [privacy, anonymisation, differential privacy, maths, data ethics]
featured: true
draft: true
cover: { motif: anon, accent: blue }
---

A hospital wants to share patient records with researchers. It deletes the names, addresses and phone numbers and keeps only what seems harmless: date of birth, postcode, gender and diagnosis. The data is now "anonymous". Except it usually isn't.

## The famous result

In 2000, computer scientist Latanya Sweeney showed that about **87% of people in the United States** could be uniquely identified by just three facts: their 5-digit ZIP code, gender and full date of birth. She had earlier demonstrated the point by matching "anonymous" Massachusetts hospital records with a public voter list and picking out the medical records of the state's governor.

Other well-known cases followed. Researchers matched "anonymous" Netflix movie ratings with public reviews to identify users, and journalists identified a real person from the "anonymous" search history AOL released in 2006.

## Why three facts are enough: the maths

Count the combinations. Birth dates over about 80 years give roughly 365 × 80 = 29,200 possibilities; with two genders that's **58,400 combinations**. Now take an area where 20,000 people live:

<div class="formula">average people per combination = 20,000 ÷ 58,400 ≈ <b>0.34</b></div>

Most combinations are empty and most of the rest hold one person. Using a Poisson approximation, the chance that nobody else in the area shares *your* combination is:

<div class="formula">P(unique) ≈ e^(−0.34) ≈ <b>0.71</b></div>

So around **seven in ten** people are unique on those three facts alone, in an area of 20,000. Add one more column, such as a profession or a phone model, and almost everyone is.

## A local example: the CNIC number

A Pakistani CNIC number looks like a random string, but by widely reported conventions it isn't entirely. The first digit is commonly described as indicating the province or region (for example 3 for Punjab and 4 for Sindh), the first five digits together point to a locality, and the last digit is reported to be odd for men and even for women. NADRA hasn't published the scheme as an official specification, so treat these as conventions, not guarantees.

The lesson for anyone handling data is the same: a column that "isn't the name" can still carry location and gender, and a partially masked CNIC can leak more than it seems.

## Defence 1: k-anonymity

A dataset is **k-anonymous** if every combination of identifying columns is shared by at least *k* people. You get there by coarsening the data:

| Before | After (k-anonymous) |
|---|---|
| 14 March 2001 | 2001 |
| Postcode 54000 | 540xx |
| Age 23 | 20–29 |

The catch: if everyone in a group shares the same sensitive value (all five people in a group have the same diagnosis), the group still leaks it. Coarsening also costs accuracy.

## Defence 2: differential privacy

Instead of publishing exact answers, add carefully sized random noise. For a count, the classic method adds noise from a Laplace distribution with scale 1/ε, where ε (epsilon) is the privacy budget:

<div class="formula">ε = 0.5 → noise scale = 1 ÷ 0.5 = 2 → typical error ≈ <b>±2.8</b>
true count 120 → published count maybe 118, 123, 121…</div>

For statistics about thousands of people, an error of a few is harmless. But the published answer barely changes whether or not any *one* person is in the data: the probabilities differ by at most a factor of e^ε ≈ 1.65. That's a mathematical guarantee no amount of outside data can break, which is why national statistics offices and large tech companies use it.

## A checklist before you share data

<ol class="steps">
<li><div><b>List the quasi-identifiers</b>Dates, locations, ages, gender, job titles, device details: anything that could be matched with another source.</div></li>
<li><div><b>Count the smallest group</b>Group by those columns and find the smallest group size. If it's 1, someone is exposed.</div></li>
<li><div><b>Share less</b>Share aggregates instead of rows where you can, and drop columns nobody needs.</div></li>
</ol>

```python
quasi = ["birth_year", "postcode_prefix", "gender"]
df.groupby(quasi).size().min()   # the k in k-anonymity
```

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Removing the name isn't anonymising. Count the smallest group.</p></div>
