---
title: Network Intrusion Detection
summary: A random-forest classifier that separates benign network flows from DrDoS DNS reflection-attack traffic, using 15 flow features from 33,925 records.
category: cybersecurity
categories: [cybersecurity, machine-learning]
status: completed
statusNote: A complete learning project. Its perfect score is examined below; it tells us more about the dataset than about the model.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/Network-Intrusion-Detection
demo: ""
stack: [Python, Pandas, Scikit-learn, Random forest]
role: Sole author
contribution: I prepared the dataset, encoded the labels, trained and evaluated the random forest, and wrote up the results.
problem: A DNS reflection attack floods a target with large DNS responses that it never asked for. Telling that traffic apart from normal flows quickly is a core task in network defence.
features:
  - Loads and profiles 33,925 flow records with 15 numeric features (packet counts, sizes, rates and inter-arrival times)
  - Encodes the BENIGN and DrDoS_DNS labels
  - Trains a random-forest classifier on an 80/20 split
  - Reports accuracy and a full classification report
metrics:
  - { label: Accuracy, value: "100%", note: "held-out split, see analysis" }
  - { label: Flow records, value: "33,925", note: "1,128 benign · 32,797 attack" }
  - { label: Features, value: "15", note: "flow statistics" }
visual: network
featured: true
order: 3
---

## Result

On the held-out 20% split, the random forest classified all 6,785 test flows correctly: 219 benign and 6,566 attack.

## Why a perfect score is a signal, not a trophy

When I re-ran the project to build this page, the feature importances explained the result. The five most important features all describe **backward** traffic: packets sent back from the destination. In this dataset, every DrDoS flow has **zero** backward packets, while benign flows average about two. One rule, "no reply traffic means attack", separates the two classes completely.

| Feature (mean) | Benign | DrDoS DNS |
|---|---:|---:|
| Backward packets | 1.98 | 0 |
| Forward packets | 2.09 | 67.69 |
| Forward packets / second | 82.6 | 185,461 |

The data is also heavily imbalanced: about 97% of the records are attacks. So the model is very good at recognising *this capture*, but that doesn't mean it would detect attacks on a different network. Validating it properly would mean:

- testing on traffic captured on a different day or network
- using **stratified** splits and reporting per-class recall, especially for the small benign class
- removing features that leak the label, then checking how much performance falls

I wrote this up as an article: [When 100% accuracy is a warning sign](/cybersecurity/when-100-percent-accuracy-is-a-warning-sign/).
