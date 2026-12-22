---
title: "What a phishing classifier actually learns"
headline: "What a phishing classifier *actually* learns"
description: "Inside a TF-IDF and logistic-regression phishing detector trained on 82,486 emails: how text becomes numbers, what 98% accuracy means, and why precision and recall matter more."
date: 2026-09-15
issue: 23
section: cybersecurity
tags: [phishing, machine learning, nlp, scikit-learn, email security]
featured: true
cover: { motif: tfidf, accent: red }
relatedProject: phishing-email-detector
---

My [AI Phishing Email Detector](/projects/phishing-email-detector/) scored 98.18% accuracy on emails it hadn't seen during training. That sounds impressive, and it's worth understanding what is behind the number. This article goes through the pipeline step by step, then explains what the results do and don't tell us.

## Step 1: Turning email text into numbers

A model can't read. It needs numbers. **TF-IDF** (term frequency × inverse document frequency) gives each word a score for each email:

- **Term frequency:** how often the word appears in *this* email.
- **Inverse document frequency:** how rare the word is across *all* emails.

A word like "the" appears everywhere, so its weight is close to zero. A word like "verify" that appears often in a few emails gets a high weight in those emails. With `max_features=5000`, each email becomes a vector of 5,000 weights, one for each of the 5,000 most frequent terms in the dataset.

```python
from sklearn.feature_extraction.text import TfidfVectorizer

vectorizer = TfidfVectorizer(max_features=5000)
X = vectorizer.fit_transform(df["text_combined"])   # shape: (82486, 5000)
```

## Step 2: A linear decision

Logistic regression learns one weight per term. Terms that appear more often in phishing emails get positive weights, and terms more common in legitimate mail get negative ones. For a new email, the model adds up its TF-IDF scores multiplied by the learned weights and turns the total into a probability between 0 and 1.

That simplicity is useful: the model is fast and its reasoning can be **inspected**. You can list the terms with the largest weights and check that they make sense. That's the next step for this project.

## Step 3: Reading the results

| Metric | Score | What it answers |
|---|---|---|
| Accuracy | 98.18% | How many emails were labelled correctly overall? |
| Precision | 0.99 | When it says "phishing", how often is it right? |
| Recall | 0.98 | Of all the phishing emails, how many did it catch? |
| F1 | 0.98 | The balance between precision and recall |

In security, **precision and recall pull against each other**:

<div class="compare">
<div><b>Low precision</b>Legitimate emails end up in quarantine. Users stop trusting the filter and start digging through the spam folder, which is where phishing waits.</div>
<div><b>Low recall</b>Phishing reaches the inbox. Each miss is a chance for someone to hand over a password.</div>
</div>

A precision of 0.99 and recall of 0.98 on held-out data is a strong result for a simple model. Accuracy is also meaningful here because the dataset is roughly balanced between the two classes. On a heavily imbalanced dataset it wouldn't be, as I found in [another project](/cybersecurity/when-100-percent-accuracy-is-a-warning-sign/).

## What the score doesn't tell you

- **Time.** Attackers change their wording. A model trained on last year's phishing can miss this year's. A fair test trains on older emails and tests on newer ones.
- **Adversaries.** A word-based model can be tricked by swapping words, using images instead of text, or hiding text with HTML. The score comes from a test set; it doesn't show robustness against someone trying to evade the model.
- **Context.** The text is only one signal. Real filters combine it with sender authentication (SPF, DKIM, DMARC), link reputation, attachment scanning and user reports.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>A model is one layer of defence, not the whole of it.</p></div>

## Try it yourself

The code is [on GitHub](https://github.com/khadijazainab421-Datascientist/AI-Phishing-Email-Detector). The dataset is too large for the repository, but the README links to its Kaggle source. Good first extensions are adding n-grams (`ngram_range=(1, 2)`), printing the most heavily weighted terms, and comparing against a naive Bayes classifier.
