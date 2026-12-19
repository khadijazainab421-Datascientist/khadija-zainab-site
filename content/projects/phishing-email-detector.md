---
title: AI Phishing Email Detector
summary: A natural-language-processing classifier that labels emails as phishing or legitimate, trained on 82,486 messages with TF-IDF features and logistic regression.
category: cybersecurity
categories: [cybersecurity, machine-learning]
status: completed
statusNote: A complete learning project. The dataset isn't in the repository because of its size; the README links to its Kaggle source.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/AI-Phishing-Email-Detector
demo: ""
stack: [Python, Pandas, Scikit-learn, TF-IDF, Logistic regression]
role: Sole author
contribution: I wrote the full pipeline (loading, exploration, TF-IDF vectorisation with 5,000 features, train/test split, model training and evaluation) and documented the results.
problem: Phishing emails are still one of the most common ways attacks begin. A filter that scores the text of a message can flag likely phishing before anyone clicks.
features:
  - Explores the dataset first (shape, missing values and class balance)
  - Turns email text into numeric features with a TF-IDF vectoriser (5,000 terms)
  - Trains a logistic-regression classifier on an 80/20 split
  - Reports accuracy, precision, recall and F1 with a full classification report
metrics:
  - { label: Accuracy, value: "98.18%", note: "on a held-out 20% split" }
  - { label: Precision, value: "0.99", note: "phishing class" }
  - { label: Recall, value: "0.98", note: "phishing class" }
  - { label: Emails, value: "82,486", note: "Kaggle phishing email dataset" }
visual: inbox
featured: true
order: 2
---

## Approach

The model never reads an email the way a person does. TF-IDF turns each message into a vector of weighted word frequencies. Words that are common in one email but rare across the whole dataset get the highest weights. A logistic-regression model then learns which weighted terms push a message towards "phishing".

```python
vectorizer = TfidfVectorizer(max_features=5000)
X = vectorizer.fit_transform(df["text_combined"])

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LogisticRegression(max_iter=1000).fit(X_train, y_train)
```

## Results

| Metric | Score |
|---|---|
| Accuracy | 98.18% |
| Precision | 0.99 |
| Recall | 0.98 |
| F1 score | 0.98 |

## Where this fits in security

The model would work as one layer in an email-filtering pipeline: it scores text, and that score sits alongside sender-authentication checks (SPF, DKIM, DMARC), link reputation and user reporting. A text classifier alone can be evaded by attackers who change their wording, so it should not be the only control.

## Next steps

- Show which terms the model weights most heavily, so its decisions can be explained.
- Test on phishing emails from a later time period to see how well the model holds up as attackers' wording changes.
