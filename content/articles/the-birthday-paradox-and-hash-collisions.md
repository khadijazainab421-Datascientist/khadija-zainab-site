---
title: "The birthday paradox: why 23 people are enough, and what it means for hashes"
headline: "23 people, *one* shared birthday."
description: "In a room of 23 people there's a 50.7% chance that two share a birthday. The same maths explains why hash collisions and short IDs clash far sooner than intuition suggests."
date: 2025-06-17
issue: 6
section: cybersecurity
tags: [probability, maths, hashing, cryptography, collisions]
featured: true
cover: { motif: birthday, accent: red }
---

How many people do you need in a room before it's more likely than not that two of them share a birthday? Most people guess somewhere around 180, half of 365. The answer is **23**.

## The calculation

It's easier to work out the chance that *nobody* shares a birthday, then subtract from 1. Ignoring leap years and assuming birthdays are spread evenly:

<div class="formula">first person: 365/365 (any day is fine)
second person: 364/365 (must avoid one day)
third person: 363/365 (must avoid two days)
...
P(no match among n) = 365/365 × 364/365 × … × (365 − n + 1)/365</div>

Multiply those 23 fractions together and you get about 0.493. So the chance of at least one shared birthday is:

<div class="formula">1 − 0.493 = <b>0.507, or 50.7%</b></div>

| People | Chance of a shared birthday |
|---|---|
| 10 | 11.7% |
| 23 | 50.7% |
| 30 | 70.6% |
| 50 | 97.0% |
| 70 | 99.9% |

## Why intuition fails

We imagine *our own* birthday being matched. But the question is about *any* pair. With 23 people there are 23 × 22 ÷ 2 = **253 pairs**, and each pair is another chance for a match. Pairs grow with the square of the number of people, which is why the probability climbs so quickly.

That gives a handy approximation, where N is the number of possible values and n the number of items:

<div class="formula">P(collision) ≈ 1 − e^(−n² ⁄ 2N)
50% chance when n ≈ 1.18 × √N</div>

For birthdays, 1.18 × √365 ≈ 22.5. Close enough.

## The security connection: hash collisions

A hash function turns any input into a fixed-size fingerprint, say b bits long, so there are N = 2ᵇ possible fingerprints. A **collision** is two different inputs with the same fingerprint, and the birthday maths tells you when to expect one by chance:

| Hash or ID size | 50% chance of a collision after about |
|---|---|
| 24 bits (6 hex characters) | 4,800 items |
| 32 bits | 77,000 items |
| 64 bits | 5.1 billion items |
| 128 bits | 2.2 × 10¹⁹ items |

Two lessons follow:

<ol class="steps">
<li><div><b>Collision strength is half the bits</b>Finding <em>any</em> collision in a b-bit hash takes about 2^(b/2) tries, not 2ᵇ. That's why modern signatures use hashes of 256 bits or more, giving about 128 bits of collision resistance.</div></li>
<li><div><b>Short IDs clash early</b>A six-character hex ID looks unique, but after a few thousand records two will probably match. Use long random IDs, or check for duplicates.</div></li>
</ol>

Note that the old MD5 and SHA-1 hashes weren't broken by the birthday bound alone; researchers found shortcuts that make collisions far cheaper still. The birthday bound is the *best* a hash can do, not a guarantee.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Collisions arrive at the square root, not at the total.</p></div>
