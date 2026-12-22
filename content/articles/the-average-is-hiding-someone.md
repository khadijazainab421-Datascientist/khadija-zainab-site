---
title: "The average is hiding someone: mean, median and the worst case"
headline: "The average is hiding *someone.*"
description: "An average delivery time of 2.5 days sounds fine until you see the customer who waited 9. Why the mean misleads, when to use the median, and why the worst case belongs on the report too."
date: 2025-06-17
issue: 6
section: data-science
tags: [statistics, mean, median, maths, eda, pandas]
featured: true
cover: { motif: median, accent: blue }
---

A shop reports its delivery performance: **"Average delivery: 2.5 days."** It sounds fine. Most people would be happy with that. Now look at the ten orders behind the number.

<figure class="fig">
<img src="/images/articles/the-in-between-issue-06.jpg" alt="The In-Between, Issue 06: delivery times for 10 orders plotted as dots. Most took 1 to 3 days, one took 9. Average 2.5 days, median 2 days. Rule of thumb: show the median and the worst case, not only the average." loading="lazy" />
<figcaption>The Issue 06 graphic. The orders are an illustration, not real data.</figcaption>
</figure>

## The ten orders

| Days to deliver | 1 | 2 | 3 | 9 |
|---|---|---|---|---|
| Number of orders | 3 | 5 | 1 | 1 |

Nine orders arrived within three days. One customer waited **nine**.

<div class="formula">mean = (1+1+1+2+2+2+2+2+3+9) ÷ 10 = 25 ÷ 10 = <b>2.5 days</b>
median = middle of the sorted list = <b>2 days</b>
worst case = <b>9 days</b></div>

The average isn't wrong. It just describes nobody: no order took 2.5 days, and the one customer with a real problem has been folded into a number that looks healthy. That customer may well be the one who never orders again.

## Why the mean moves and the median doesn't

The **mean** adds up every value, so one extreme value pulls it toward itself. Take the 9-day order out and the mean drops from 2.5 to about 1.8 days. The **median** only cares about order: sort the values and take the middle one (with ten values, the average of the 5th and 6th). Make the slow order take 9 days or 90 and the median stays at 2.

That makes the median a better answer to "what does a typical customer experience?". But on its own it *also* hides the 9-day order. That's why you need both, plus the worst case.

## The same pattern everywhere

Many real measurements are **skewed**: most values are modest and a few are huge.

<ol class="steps">
<li><div><b>Pay</b>Nine people earn 50,000 rupees a month and one earns 1,000,000. Mean: 1,450,000 ÷ 10 = 145,000. Median: 50,000. The "average salary" is almost three times what nine out of ten people earn.</div></li>
<li><div><b>Page-load times</b>95 requests take 100 ms and 5 take 3,000 ms. Mean: (9,500 + 15,000) ÷ 100 = 245 ms. Median: 100 ms. Neither tells you that one visitor in twenty waits three seconds.</div></li>
<li><div><b>Security logs</b>Failed logins averaged across thousands of accounts look calm, while one account under a password-guessing attack has hundreds. The attack lives in the tail, not the average.</div></li>
</ol>

## Percentiles: the tail, measured

Engineers describe skewed data with **percentiles**. The 50th percentile (p50) is the median. The 95th (p95) is the value 95% of cases stay under, and p99 covers all but the slowest 1%. Reporting p50 alongside p95 or p99, or simply the maximum when there are only a handful of values, shows both the typical case and the worst one.

## In pandas

```python
days = pd.Series([1, 1, 1, 2, 2, 2, 2, 2, 3, 9])

days.mean()                    # 2.5
days.median()                  # 2.0
days.max()                     # 9
days.quantile([0.5, 0.9, 1.0]) # median, 90th percentile, maximum
days.describe()                # count, mean, std, min, quartiles, max
```

`describe()` is a good habit. When the mean sits well above the 50% value, something is stretching the data, and it's worth finding out what before you report an "average".

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Show the median and the worst case, not only the average.</p></div>
