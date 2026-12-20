---
title: "Baseline first: what 80% accuracy really means for churn prediction"
headline: "80% accurate. *Compared with what?*"
description: "A walkthrough of my Telco churn model: why the 73.5% 'nobody leaves' baseline matters, what the confusion matrix shows, and which patterns in the data explain churn before any model does."
date: 2026-08-18
issue: 20
section: data-science
tags: [machine learning, logistic regression, model evaluation, scikit-learn, case study]
featured: true
cover: { motif: matrix, accent: blue }
relatedProject: customer-churn-prediction
---

My [Customer Churn Prediction](/projects/customer-churn-prediction/) model reached **79.91% accuracy** on the 7,043-customer Telco dataset. Before deciding whether that's good, ask one question: *compared with what?*

## The baseline you can't skip

In this dataset, 26.5% of customers churned and 73.5% stayed. A "model" that predicts **"stays"** for every customer, without learning anything, is right about 73.5% of the time on the test set.

So the real improvement isn't 79.91 points. It's about **6.4 points** above a rule that does nothing. Always work out the majority-class baseline first; it puts every later accuracy figure in context.

## Where the 80% comes from

Here's the confusion matrix from re-running the model on its 1,409-customer test set:

| | Predicted: stays | Predicted: churns |
|---|---:|---:|
| **Actually stayed** | 940 | 96 |
| **Actually churned** | 187 | 186 |

Most of the correct answers are customers who stayed, the easy majority. Of the **373 customers who actually churned**, the model caught 186: a **recall of 0.50**. When it flagged someone as a churner, it was right 66% of the time (**precision 0.66**).

For a retention team, those two numbers matter more than accuracy. A model that misses half the customers about to leave has a lot of room to improve.

## What the data says before any model

Exploratory analysis answers part of the business question without any machine learning:

| Contract | Churn rate |
|---|---:|
| Month-to-month | 42.7% |
| One year | 11.3% |
| Two year | 2.8% |

| Tenure (months) | Churn rate |
|---|---:|
| 0–12 | 47.4% |
| 13–24 | 28.7% |
| 25–48 | 20.4% |
| 49–72 | 9.5% |

New customers on month-to-month contracts are the highest-risk group by a wide margin. A retention offer aimed at that group, such as a discount for switching to an annual contract, could be designed from this table alone.

## How I'd improve the model

- **Class weights.** `LogisticRegression(class_weight="balanced")` makes mistakes on the smaller churn class cost more, which usually trades some precision for higher recall.
- **Threshold tuning.** The default cut-off is a probability of 0.5. A retention team might prefer 0.35, accepting more false alarms in exchange for catching more churners.
- **Better encoding.** Label encoding turns categories into 0, 1, 2…, which implies an order that doesn't exist for things like payment method. One-hot encoding avoids that.
- **Scaling.** Monthly and total charges are on very different scales from yes/no fields. Standardising them helps logistic regression converge and compare features fairly.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Report the baseline, the confusion matrix and the metric your users care about, not just accuracy.</p></div>
