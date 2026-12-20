---
title: "The 99% accurate alarm that's wrong 99% of the time"
headline: "A *99%* detector, mostly wrong."
description: "When attacks are rare, even a very accurate detector produces mostly false alarms. Work through the base-rate maths with a confusion matrix and Bayes' theorem, and see what actually reduces alert fatigue."
date: 2025-09-16
issue: 9
section: cybersecurity
tags: [base rate, bayes, intrusion detection, maths, alerts]
featured: true
cover: { motif: bayes, accent: red }
---

A vendor tells you their intrusion detector catches **99%** of attacks and wrongly flags only **1%** of normal traffic. It fires an alert. How likely is it that you're really under attack?

Most people say 99%. The honest answer is: it depends on how rare attacks are, and if they're rare, the answer is closer to **1%**.

## Count it out

Say your network sees **1,000,000** events a day, and **100** of them are genuinely malicious, one in every 10,000.

<div class="formula">attacks caught: 99% of 100 = <b>99</b> true alerts
false alarms: 1% of 999,900 = <b>9,999</b> false alerts
total alerts: 99 + 9,999 = 10,098
P(attack | alert): 99 ÷ 10,098 = <b>0.98%</b></div>

About **one alert in a hundred** is real. The detector didn't get worse; there's just so much more normal traffic than attack traffic that 1% of it buries the real attacks.

| | Flagged | Not flagged |
|---|---|---|
| Real attack (100) | 99 | 1 |
| Normal event (999,900) | 9,999 | 989,901 |

Notice that the overall **accuracy** really is 99%: (99 + 989,901) ÷ 1,000,000 = 0.99. Accuracy is a poor guide when one class is rare.

## The formula behind it

This is Bayes' theorem. The probability of an attack *given* an alert depends on three things: how sensitive the detector is, how often it false-alarms, and the **base rate** of attacks:

<div class="formula">P(attack | alert) = P(alert | attack) × P(attack) ÷ P(alert)
P(alert) = 0.99 × 0.0001 + 0.01 × 0.9999 = 0.010098
P(attack | alert) = 0.000099 ÷ 0.010098 ≈ <b>0.0098</b></div>

## What actually helps

The false-positive rate matters far more than it looks. Improve it from 1% to **0.01%** and the same day produces:

<div class="formula">false alarms: 0.01% of 999,900 ≈ 100
P(attack | alert) = 99 ÷ 199 ≈ <b>50%</b></div>

Practical ways to get there:

<ol class="steps">
<li><div><b>Narrow what you watch</b>Raise the base rate by monitoring the places attacks actually happen: logins, admin panels, exposed services.</div></li>
<li><div><b>Combine signals</b>Alert when two independent signals agree, such as a failed-login burst <em>and</em> a new country, so false alarms must coincide too.</div></li>
<li><div><b>Report precision, not accuracy</b>For any detector, ask: of the alerts it raises, what fraction are real? That's the number your analysts live with.</div></li>
</ol>

The same maths applies to medical screening, spam filters and fraud checks. Whenever the thing you're looking for is rare, a positive result needs a second look.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Ask how rare the thing is before you trust the alarm.</p></div>
