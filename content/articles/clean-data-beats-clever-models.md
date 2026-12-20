---
title: "Clean data beats clever models"
headline: "Clean data _beats_ clever **models.**"
description: "Why consistent dates and categories matter more than algorithm choice, with pandas code to standardise messy CSV fields and three habits that stop the mess at its source."
date: 2025-02-11
issue: 2
section: data-science
tags: [data cleaning, pandas, python, eda, data quality]
featured: true
cover: { motif: table, accent: blue }
---

Look at these five rows from a CSV file:

| date | city |
|---|---|
| 12/01/25 | Lahore |
| 2025-1-12 | lahore |
| Jan 12 | LHR |
| 12.1.2025 | ?? |
| 13-01-2025 | Lhr |

Four of them probably describe the same day and the same city. To a computer they are five different dates and four different cities. Any count, chart or model built on this column starts out wrong.

Data cleaning gets less attention than modelling, but it often decides the result. A simple model on consistent data usually beats a sophisticated model on inconsistent data, because no algorithm can recover meaning the data never captured consistently.

## Fix one: one date format

The goal is a single, unambiguous format. The international standard is **ISO 8601**: `YYYY-MM-DD`.

```python
import pandas as pd

df["date"] = pd.to_datetime(df["date"], dayfirst=True, errors="coerce", format="mixed")
df["date"].isna().sum()   # rows that could not be parsed: inspect them, don't ignore them
df["date"] = df["date"].dt.strftime("%Y-%m-%d")
```

Two details matter:

- **`dayfirst=True`** decides whether `12/01/25` means 12 January or 1 December. Pakistan and the UK write the day first, while the US writes the month first. Choose this based on where the data came from, not the library default.
- **`errors="coerce"`** turns values that can't be parsed into `NaT` instead of crashing. Then you *count* them and look at them. *Added in 2026:* I later used the same approach for numbers in my [sales analysis](/projects/sales-data-analysis/), where some sales and profit values in the raw file weren't clean numbers.

Some values can't be fixed by code. `Jan 12` has no year, so a person who knows the source has to decide.

## Fix two: one spelling per category

```python
city_map = {"lahore": "Lahore", "lhr": "Lahore", "khi": "Karachi", "karachi": "Karachi"}
df["city"] = df["city"].str.strip().str.lower().map(city_map).fillna(df["city"])
df["city"].value_counts()   # check the result
```

Normalise case and whitespace first, then map known variants to one **canonical** value. Keep the mapping in a file or dictionary that the team can review, so it doesn't end up as a one-off edit in a notebook.

`??` isn't a city. It's missing data in disguise. Turn it into a real missing value (`pd.NA`) so it's counted as missing rather than treated as a city called "??".

## Why this beats a cleverer model

<div class="compare">
<div><b>Before cleaning</b>"Lahore" splits into four groups. Each looks small, so a model learns that the city doesn't matter, and the dashboard under-reports Lahore by 75%.</div>
<div><b>After cleaning</b>One Lahore with the full count. The signal is there for any model, even plain logistic regression, to learn from.</div>
</div>

## Three habits that stop the mess at its source

<ol class="steps">
<li><div><b>Set each field's format</b>Decide a format for every field (ISO dates, currency without symbols, cities from a list) and write it down where everyone entering data can see it.</div></li>
<li><div><b>Dropdowns, not free text</b>Any field with a fixed set of values should be a dropdown in the form or spreadsheet. Every free-text box lets in another spelling.</div></li>
<li><div><b>Check a sample weekly</b>Run <code>value_counts()</code> and a null count on new data every week. Catching a new spelling early takes minutes; finding it after a quarterly report takes days.</div></li>
</ol>

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Fix the form before you fix the model.</p></div>
