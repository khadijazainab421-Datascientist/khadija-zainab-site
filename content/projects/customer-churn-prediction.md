---
title: Customer Churn Prediction
summary: A logistic-regression model that predicts which telecom customers are likely to leave, built on the 7,043-customer Telco churn dataset.
category: machine-learning
categories: [machine-learning, data-science]
status: completed
statusNote: A complete baseline model. The analysis below shows where it is strong and where it falls short.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/Customer-Churn-Prediction
demo: ""
stack: [Python, Pandas, Matplotlib, Scikit-learn, Logistic regression]
role: Sole author
contribution: I did the data exploration, the churn-distribution chart, the encoding, and the model training and evaluation.
problem: Keeping an existing customer usually costs less than winning a new one. If a company can predict which customers are likely to cancel, it can offer them something before they leave.
features:
  - Profiles 7,043 customers and 20 attributes (contract, tenure, services and charges)
  - Visualises the class balance (73.46% stayed, 26.54% churned)
  - Label-encodes the categorical fields and trains a logistic-regression classifier
  - Evaluates on a held-out 20% split
metrics:
  - { label: Accuracy, value: "79.91%", note: "vs 73.5% always-'stay' baseline" }
  - { label: Customers, value: "7,043", note: "Telco churn dataset" }
  - { label: Churn rate, value: "26.5%", note: "1,869 customers" }
visual: churn
images:
  - { src: /images/projects/churn-distribution.png, alt: "Bar chart of churned versus retained customers, produced by the project's Python script", caption: "The churn-distribution chart produced by the project script." }
featured: true
order: 4
---

## The baseline question

About 73.5% of the customers in the test set did **not** churn. A model that always answered "stays" would therefore be 73.5% accurate without learning anything. The logistic regression reaches **79.91%**, so it adds about 6 points over that baseline.

When I re-ran the model for this page, its confusion matrix on the test set was:

| | Predicted stay | Predicted churn |
|---|---:|---:|
| **Actually stayed** | 940 | 96 |
| **Actually churned** | 187 | 186 |

It found about **half** of the customers who churned (recall 0.50). When it flagged someone, it was right about two times in three (precision 0.66). For a retention team, recall on churners matters more than overall accuracy.

## What the data already says

Before any model, two patterns stand out:

- **Contract type:** 42.7% of month-to-month customers churned, against 11.3% on one-year and 2.8% on two-year contracts.
- **Tenure:** 47.4% churn in the first year, falling to 9.5% after four years.

## Next steps

- Class weighting or threshold tuning to raise recall on churners
- One-hot encoding instead of label encoding for categories with no natural order
- Comparing against tree-based models
