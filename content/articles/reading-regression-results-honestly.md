---
title: "R² = 0.67: reading regression results honestly"
headline: "R² = 0.67. *Now what?*"
description: "What MAE and R² mean in plain language, how an actual-vs-predicted plot shows where a model fails, and why the Boston housing dataset is better treated as a lesson than a benchmark."
date: 2026-10-13
issue: 22
section: data-science
tags: [regression, machine learning, model evaluation, data visualization, ethics]
featured: false
cover: { motif: scatter, accent: red }
relatedProject: house-price-prediction
---

My [House Price Prediction](/projects/house-price-prediction/) model, a linear regression on 13 neighbourhood features, finished with **MAE 3.19** and **R² 0.67**. Those two numbers are where most regression write-ups stop. Here's how to read them, and what a single chart adds.

## MAE: the typical error, in real units

**Mean absolute error** is the average distance between prediction and truth, in the same units as the target. Prices here are in thousands of dollars, so MAE 3.19 means predictions are off by about **$3,190** on average.

Is that good? It depends on the scale. Most homes in this dataset are valued between $5,000 and $50,000 (it dates from the 1970s), so a $3,190 error is significant: about 15% of the median value of $21,200.

## R²: how much variation is explained

**R²** compares the model against the simplest possible prediction, the average price. An R² of 0.67 means the model explains about **two-thirds** of the variation in prices. The remaining third comes from things the 13 features don't capture, or relationships a straight line can't represent.

R² doesn't mean "67% accurate", and on its own it doesn't tell you *where* the model fails.

## The chart that shows it

Plotting predicted values against actual values for the 102 test homes makes the weak spots visible:

<figure class="fig">
<svg viewBox="0 0 420 300" role="img" aria-label="Sketch of an actual versus predicted plot: points follow the diagonal in the middle range but fall below it at the high end">
<line x1="40" y1="260" x2="400" y2="260" stroke="var(--ink)" stroke-width="2"/><line x1="40" y1="20" x2="40" y2="260" stroke="var(--ink)" stroke-width="2"/>
<line x1="40" y1="260" x2="400" y2="20" stroke="var(--ink)" stroke-dasharray="6 5"/>
<g fill="var(--blue)"><circle cx="110" cy="205" r="5"/><circle cx="130" cy="200" r="5"/><circle cx="150" cy="180" r="5"/><circle cx="170" cy="175" r="5"/><circle cx="190" cy="160" r="5"/><circle cx="200" cy="150" r="5"/><circle cx="220" cy="140" r="5"/><circle cx="240" cy="130" r="5"/><circle cx="260" cy="112" r="5"/></g>
<g fill="var(--red)"><circle cx="370" cy="80" r="6"/><circle cx="380" cy="95" r="6"/><circle cx="90" cy="255" r="6"/></g>
<text x="300" y="60" class="t" fill="var(--red-ink)">capped at 50: under-predicted</text>
<text x="400" y="285" text-anchor="end" class="t" fill="var(--ink)">actual</text><text x="46" y="16" class="t" fill="var(--ink)">predicted</text>
</svg>
<figcaption>Simplified sketch. The <a href="/projects/house-price-prediction/">project page</a> has the interactive chart with all 102 real test predictions.</figcaption>
</figure>

Two patterns appear:

- **The top end is under-predicted.** The dataset caps prices at 50, so the most expensive homes are all recorded as 50 and the straight line can't reach them.
- **Some predictions go below zero.** One cheap home was predicted at about −6. A linear model has no idea that prices can't be negative.

Both suggest next steps: try a model that captures non-linear effects (tree-based models), predict the logarithm of the price, or treat the capped values separately.

## The dataset is a lesson too

The Boston housing data is a teaching classic, but it's no longer considered appropriate as a benchmark. One of its features was engineered from the proportion of Black residents in each town, built on assumptions about segregation and house prices. scikit-learn removed it from its built-in datasets for this reason.

I've kept the project because the regression skills are real, and because recognising a problematic dataset is also part of data-science practice. For new work I'd use an alternative such as the California housing data.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Plot predicted against actual values before you report R².</p></div>
