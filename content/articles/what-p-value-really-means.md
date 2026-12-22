---
title: "What does p < 0.05 actually mean? A coin, a test and three common mistakes"
headline: "What does *p < 0.05* mean?"
description: "One of the most asked beginner questions in statistics. What a p-value really measures, worked out with 100 coin flips, plus testing many things at once and tiny effects in huge samples."
date: 2027-02-16
issue: 26
section: data-science
tags: [statistics, p-value, hypothesis testing, maths, ab testing]
featured: false
draft: true
cover: { motif: pvalue, accent: blue }
---

"My result has p = 0.03, so there's a 97% chance my idea is right, yes?" No, and it's one of the most common misunderstandings in data science forums. Let's work out what a p-value really is with something everyone understands: a coin.

## The setup

You suspect a coin is biased. You flip it **100 times** and get **60 heads**. Is the coin unfair, or could a fair coin do that by luck?

Start by assuming the boring explanation, called the **null hypothesis**: the coin is fair. Then ask:

> If the coin were fair, how often would 100 flips give a result at least as far from 50 as this one?

That probability is the **p-value**.

## Working it out

With a fair coin, the number of heads follows a binomial distribution. Adding up the chances of 60 or more heads, and of 40 or fewer (equally far from 50 in the other direction):

<div class="formula">P(heads ≥ 60 or ≤ 40 | fair coin) ≈ <b>0.057</b>
P(heads ≥ 61 or ≤ 39 | fair coin) ≈ <b>0.035</b></div>

| Heads in 100 flips | p-value (two-sided) |
|---|---|
| 55 | 0.37 |
| 58 | 0.13 |
| 60 | 0.057 |
| 61 | 0.035 |
| 65 | 0.0035 |

So 60 heads would happen about 5.7% of the time with a perfectly fair coin. By the common 0.05 rule, that's **not** "significant", while 61 heads is. One flip separates the two verdicts, which shows how arbitrary a hard cut-off is.

```python
from scipy.stats import binomtest
binomtest(60, n=100, p=0.5).pvalue   # ≈ 0.057
binomtest(61, n=100, p=0.5).pvalue   # ≈ 0.035
```

## What a p-value is not

<ol class="steps">
<li><div><b>Not the chance the idea is true</b>p = 0.035 does not mean a 96.5% chance the coin is biased. It's the chance of data this extreme <em>if the coin were fair</em>, a different question.</div></li>
<li><div><b>Not the size of the effect</b>A tiny difference can have a tiny p-value if the sample is huge (see below).</div></li>
<li><div><b>Not proof of no effect</b>p = 0.2 doesn't show the coin is fair. It may just mean 100 flips weren't enough to tell.</div></li>
</ol>

## Mistake 1: testing twenty things at once

Test 20 ideas that all do nothing, each at the 0.05 level. The chance that at least one looks "significant" purely by luck is:

<div class="formula">1 − 0.95²⁰ = 1 − 0.358 = <b>0.64</b></div>

A 64% chance of a false discovery. If you test many things, adjust for it (for example by dividing 0.05 by the number of tests) or confirm the winner with fresh data.

## Mistake 2: huge samples, tiny effects

Two website versions, 100,000 visitors each. Version A converts 10.0% of visitors, version B 10.3%. A standard two-proportion test gives **p ≈ 0.026**: "significant". But the difference is 0.3 percentage points. Whether that matters is a business question the p-value can't answer. Report the size of the difference and its margin of error, as in [Issue 13](/data-science/margin-of-error/), not just the p-value.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>A p-value tells you how surprising the data is, not how true or how big the effect is.</p></div>
