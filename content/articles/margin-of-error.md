---
title: "How can 1,000 people speak for a whole country? The maths of margin of error"
headline: "1,000 people, *±3.1%.*"
description: "Why a random sample of 1,000 gives a margin of error of about 3 percentage points, why quadrupling the sample only halves it, and why no sample size fixes a biased sample."
date: 2026-01-13
issue: 13
section: data-science
tags: [statistics, sampling, surveys, maths, ab testing]
featured: false
cover: { motif: sample, accent: blue }
---

A survey of 1,000 people says 52% prefer option A. The country has millions of people. How can such a small group tell us anything? And how much should we trust that 52%?

## The formula

For a proportion `p` measured on a **random** sample of `n` people, the 95% margin of error is approximately:

<div class="formula">margin of error ≈ 1.96 × √( p × (1 − p) ÷ n )</div>

The 1.96 comes from the normal distribution: 95% of values fall within 1.96 standard deviations of the mean. The term `p × (1 − p)` is largest when p = 0.5, so survey companies usually quote that worst case:

<div class="formula">n = 1,000: 1.96 × √(0.25 ÷ 1,000) = 1.96 × 0.0158 = <b>0.031 → ±3.1 points</b></div>

## Quadruple the sample to halve the error

The sample size sits under a square root, so improving precision gets expensive fast:

| Sample size | Margin of error (95%, worst case) |
|---|---|
| 100 | ±9.8 points |
| 400 | ±4.9 points |
| 1,000 | ±3.1 points |
| 2,500 | ±2.0 points |
| 10,000 | ±1.0 point |

Going from ±3.1 to ±1.0 means surveying ten times as many people. That's why so many polls stop at about 1,000.

## The surprising part: the population size barely matters

Notice that the formula has no term for the size of the country. As long as the population is much larger than the sample, 1,000 randomly chosen people give about the same precision for a city of 500,000 as for a country of 250 million. A spoonful of soup tells you about the whole pot *if the pot is well stirred*.

## Reading a result properly

Back to the survey: 52% for A, 48% for B, with ±3.1 points. A could really be anywhere from about 49% to 55%, and the margin on the *gap* between two options is larger still. This survey can't confidently say A is ahead. Headlines that declare a winner from a 4-point lead in a sample of 1,000 are overreaching.

The same logic applies to A/B tests on websites: if version B converts at 5.3% and version A at 5.0% on a few hundred visitors each, the difference is probably noise. Work out the margin before declaring a winner.

## What the formula can't fix

The margin of error only measures **random** sampling error. It says nothing about **bias**:

<ol class="steps">
<li><div><b>Who could answer?</b>An online poll only reaches people who are online and saw it.</div></li>
<li><div><b>Who chose to answer?</b>People with strong opinions respond more often.</div></li>
<li><div><b>How was it asked?</b>Leading wording shifts answers in one direction, however many people you ask.</div></li>
</ol>

A biased sample of a million people is still biased; it's just precisely wrong.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Quadruple the sample to halve the error, and no sample size fixes a biased one.</p></div>
