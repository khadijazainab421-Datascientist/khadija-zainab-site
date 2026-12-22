---
title: "Benford's law: why 1 is the most common first digit, and how auditors use it"
headline: "Why *1* comes first."
description: "In many real datasets about 30% of numbers start with 1 and fewer than 5% start with 9. The maths of Benford's law, a pandas check you can run, and why a mismatch is a question, not proof of fraud."
date: 2026-04-14
issue: 17
section: data-science
tags: [benfords law, fraud detection, maths, pandas, statistics]
featured: true
cover: { motif: benford, accent: red }
---

Take a long list of real-world numbers: town populations, river lengths, invoice amounts, company revenues. Look only at the **first digit** of each. You might expect each digit from 1 to 9 to appear about 11% of the time. In many datasets, though, **1 leads about 30% of the time** and 9 less than 5%.

## The formula

Benford's law predicts the share of numbers whose first digit is d:

<div class="formula">P(d) = log₁₀(1 + 1/d)
P(1) = log₁₀(2) = <b>30.1%</b>
P(9) = log₁₀(10/9) = <b>4.6%</b></div>

| First digit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Expected share | 30.1% | 17.6% | 12.5% | 9.7% | 7.9% | 6.7% | 5.8% | 5.1% | 4.6% |

## Why it happens

Think of something that grows steadily, such as a balance growing 10% a year. Going from 100 to 200 means doubling, which takes over seven years. Going from 900 to 1,000 is only an 11% rise, about a year. So the number spends far longer with a leading 1 than a leading 9. Data that spreads across **several orders of magnitude** (tens, hundreds, thousands) tends to follow this pattern, because what matters is the ratio, not the absolute size.

## How auditors use it

People who invent numbers tend to spread first digits too evenly, or cluster just under approval limits (lots of claims at 4,900 when sign-off is needed at 5,000). Forensic accountants compare a dataset's first digits against Benford's expectation and investigate where it deviates. The idea is widely used in auditing and has also been applied to checking election and scientific data.

## Run the check in pandas

```python
import numpy as np, pandas as pd

amounts = df["amount"].abs()
amounts = amounts[amounts > 0]
first = amounts.astype(str).str.lstrip("0.").str[0].astype(int)

observed = first.value_counts(normalize=True).sort_index()
expected = pd.Series(np.log10(1 + 1 / np.arange(1, 10)), index=range(1, 10))
pd.DataFrame({"observed": observed, "expected": expected}).round(3)
```

A bar chart of the two columns side by side makes differences easy to see. For a formal test, a chi-square test compares the observed counts with the expected ones.

## When it doesn't apply

<ol class="steps">
<li><div><b>Bounded ranges</b>Adult heights or exam marks out of 100 sit in a narrow band, so they won't follow Benford.</div></li>
<li><div><b>Assigned numbers</b>Phone numbers, ID numbers and postcodes are labels, not quantities.</div></li>
<li><div><b>Set prices and thresholds</b>Prices ending in 99 or fees fixed by policy break the pattern for legitimate reasons.</div></li>
<li><div><b>Small datasets</b>With a few dozen values, random variation can easily look like a deviation.</div></li>
</ol>

A deviation tells you *where to look*. It doesn't tell you what you'll find, and it certainly isn't proof that anyone cheated.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>A strange digit pattern is a question, not a verdict.</p></div>
