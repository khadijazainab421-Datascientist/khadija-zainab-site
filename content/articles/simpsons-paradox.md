---
title: "Simpson's paradox: when every group says yes and the total says no"
headline: "Every group says *yes.* The total says no."
description: "A treatment can win in every subgroup and still lose overall. Walk through the real kidney-stone study numbers, see why it happens, and learn to check groups before trusting a total."
date: 2025-10-14
issue: 10
section: data-science
tags: [statistics, simpsons paradox, maths, pandas, data analysis]
featured: true
cover: { motif: simpson, accent: blue }
---

Here's a puzzle from a real medical study. Doctors compared two treatments for kidney stones. Treatment A had the higher success rate for small stones. It also had the higher success rate for large stones. And yet, over all patients, **treatment B** had the higher success rate.

That isn't a typo. It's **Simpson's paradox**, and it hides in plenty of everyday data.

## The numbers

These figures are from a 1986 study by Charig and colleagues, published in the *BMJ*, and are a classic teaching example:

| Stone size | Treatment A | Treatment B |
|---|---|---|
| Small | 81 / 87 = **93%** | 234 / 270 = 87% |
| Large | 192 / 263 = **73%** | 55 / 80 = 69% |
| All patients | 273 / 350 = 78% | 289 / 350 = **83%** |

A wins both rows. B wins the total.

## How is that possible?

Look at *who* got each treatment. Treatment A was given mostly to patients with **large** stones (263 of its 350), which are harder to treat. Treatment B was given mostly to **small** stones (270 of 350), which are easier. B's total is high because its patients had easier cases, not because it worked better.

An overall rate is a weighted average of the group rates, and the weights are different for each treatment:

<div class="formula">A overall = (87 × 93% + 263 × 73%) ÷ 350 ≈ <b>78%</b> (weighted toward hard cases)
B overall = (270 × 87% + 80 × 69%) ÷ 350 ≈ <b>83%</b> (weighted toward easy cases)</div>

Stone size is a hidden third factor, a **confounder**, like the summer heat in [Issue 04](/data-science/they-rise-together/). It affects both which treatment was chosen and how well things went.

## Where it shows up

- **Admissions:** a university can admit a higher share of women in every department and a lower share overall, if women apply more often to the most competitive departments.
- **Security:** one filter can look better overall only because it was deployed on the teams that receive the least phishing. Compare within similar teams first.
- **Business:** a sales region can improve in every product line while its total margin falls, because its mix shifted toward low-margin products.

## Check it in pandas

```python
# The total
df.groupby("treatment")["success"].mean()

# Within each group
df.groupby(["stone_size", "treatment"])["success"].mean().unstack()

# How each treatment's patients are spread across the groups
pd.crosstab(df["treatment"], df["stone_size"], normalize="index")
```

If the group results disagree with the total, the last line usually shows why: the groups are mixed in different proportions.

Which answer is right? Here, the subgroup comparison, because stone size clearly influenced both the choice of treatment and the outcome. In general, the decision depends on understanding how the data was produced, not on the numbers alone.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Split the data before you trust the total.</p></div>
