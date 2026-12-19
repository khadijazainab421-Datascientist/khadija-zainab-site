---
title: House Price Prediction
summary: A linear-regression model that estimates median home values from 13 neighbourhood features in the classic 506-row Boston housing dataset.
category: machine-learning
categories: [machine-learning, data-science]
status: learning
statusNote: A learning exercise in regression and model evaluation.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/House-Price-Prediction
demo: ""
stack: [Python, Pandas, Scikit-learn, Linear regression]
role: Sole author
contribution: I wrote the loading, the exploration, the train/test split, the model and the evaluation using MAE and R².
problem: Estimating a fair price from measurable features such as rooms, location and local tax rate is a classic regression problem, and a good way to learn to read regression results honestly.
features:
  - Checks the 506 records and 13 features for missing values
  - Fits a linear regression to predict MEDV (median home value in $1,000s)
  - Evaluates with mean absolute error and R² on a held-out 20% split
metrics:
  - { label: MAE, value: "3.19", note: "≈ $3,190 average error" }
  - { label: R² score, value: "0.67", note: "share of variance explained" }
  - { label: Records, value: "506", note: "13 features" }
visual: regression
featured: false
order: 7
---

## Reading the result

An R² of 0.67 means the model explains about two-thirds of the variation in house values in the test set. The other third comes from things it does not capture. The mean absolute error of 3.19 means its predictions are off by about $3,190 on average, on prices that are mostly between $5,000 and $50,000 (the data dates from the 1970s).

The chart on this page shows the actual test-set predictions I reproduced from the repository code. Points on the diagonal are perfect predictions. The model is weakest at the top of the range, where the dataset caps values at 50.

## A note on the dataset

The Boston housing dataset is widely used for teaching, but it is now considered problematic: one of its features was constructed from the racial makeup of each neighbourhood, and scikit-learn has removed it from its built-in datasets. For future regression work I'd use an alternative such as the California housing data.
