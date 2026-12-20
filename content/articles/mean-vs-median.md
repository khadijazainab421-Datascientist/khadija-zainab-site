---
title: "Mean vs median: why the average salary can describe nobody"
headline: "The average that describes *nobody.*"
description: "One extreme value can drag the mean far from where most data sits. Worked examples with salaries and page-load times, plus when to use the median and percentiles instead."
date: 2025-07-15
issue: 7
section: data-science
tags: [statistics, maths, eda, pandas, data analysis]
featured: false
cover: { motif: median, accent: blue }
---

Ten people work in a small office. Nine earn 50,000 rupees a month and the owner earns 1,000,000. What's the average pay?

<div class="formula">mean = (9 × 50,000 + 1,000,000) ÷ 10
     = 1,450,000 ÷ 10
     = <b>145,000</b></div>

The "average" is almost three times what nine out of ten people actually earn. It's arithmetically correct and practically useless as a description of a typical person.

## The median: the middle value

Sort the values and take the middle one. With ten values, it's the average of the 5th and 6th, both 50,000:

<div class="formula">median = <b>50,000</b></div>

The owner's pay could double or fall by half and the median wouldn't move. That's the key difference: the **mean** uses every value's size, so one extreme value can drag it a long way. The **median** only cares about order, so it resists outliers.

## When the data is skewed

Many real-world measurements are **skewed**: most values are modest and a few are huge. Income, house prices, file sizes, order values and the number of followers per account all behave this way. For skewed data, the median usually describes the typical case better, and the gap between mean and median is itself a useful signal that something is stretching the distribution.

## The tech version: page-load times

Suppose 100 requests to a website take these times:

<div class="formula">95 requests at 100 ms, 5 requests at 3,000 ms
mean = (95 × 100 + 5 × 3,000) ÷ 100 = <b>245 ms</b>
median = <b>100 ms</b>
99th percentile = <b>3,000 ms</b></div>

Here the mean is misleading in a different way. It suggests everyone waits about a quarter of a second, when really most people get a fast page and **one in twenty** waits three seconds. That's why engineers report **percentiles** such as p50 (the median), p95 and p99: they show both the typical experience and the slow tail.

The same idea is useful in security monitoring. A spike in the 99th percentile of login attempts per account can reveal an attack that an average across all accounts hides completely.

## In pandas

```python
df["pay"].mean()      # pulled up by outliers
df["pay"].median()    # the middle value
df["pay"].describe()  # count, mean, std, min, quartiles, max
df["load_ms"].quantile([0.5, 0.95, 0.99])
```

`describe()` is a good habit: if the mean is far above the 50% value, look for a long tail before you report an "average".

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Report the median, then check the tail.</p></div>
