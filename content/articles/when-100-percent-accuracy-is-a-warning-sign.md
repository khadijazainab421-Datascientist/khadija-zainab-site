---
title: "When 100% accuracy is a warning sign: lessons from a DrDoS detector"
headline: "When **100%** accuracy is a warning sign"
description: "My random-forest intrusion detector classified every test flow correctly. Here's why that result says more about the dataset than the model, and how to validate a security model properly."
date: 2026-07-14
issue: 19
section: cybersecurity
tags: [intrusion detection, machine learning, network security, model validation, ddos]
featured: true
cover: { motif: network, accent: red }
relatedProject: network-intrusion-detection
---

In my [Network Intrusion Detection](/projects/network-intrusion-detection/) project, a random forest learned to separate normal traffic from **DrDoS DNS** attack traffic. On the held-out test set it got every flow right: 100% accuracy and precision, recall and F1 all 1.00.

In security machine learning, a perfect score should make you suspicious. Here's what I found when I looked closer.

## The attack in one paragraph

In a **DNS reflection and amplification** attack (DrDoS), the attacker sends small DNS queries to many open resolvers, with the *victim's* address forged as the source. Each resolver sends a much larger reply to the victim. The victim receives a flood of traffic it never asked for, from servers that are doing nothing wrong themselves.

<figure class="fig">
<svg viewBox="0 0 640 200" role="img" aria-label="Diagram: attacker sends spoofed queries to DNS resolvers, which send large replies to the victim">
<rect x="10" y="80" width="110" height="44" fill="var(--ink)"/><text x="65" y="107" text-anchor="middle" class="t" fill="var(--paper)">ATTACKER</text>
<g fill="var(--card)" stroke="var(--ink)" stroke-width="3"><rect x="250" y="20" width="110" height="40"/><rect x="250" y="82" width="110" height="40"/><rect x="250" y="144" width="110" height="40"/></g>
<g class="t" fill="var(--ink)" text-anchor="middle"><text x="305" y="45">resolver</text><text x="305" y="107">resolver</text><text x="305" y="169">resolver</text></g>
<g stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 5"><line x1="120" y1="102" x2="250" y2="40"/><line x1="120" y1="102" x2="250" y2="102"/><line x1="120" y1="102" x2="250" y2="164"/></g>
<g stroke="var(--red)" stroke-width="7"><line x1="360" y1="40" x2="510" y2="102"/><line x1="360" y1="102" x2="510" y2="102"/><line x1="360" y1="164" x2="510" y2="102"/></g>
<rect x="510" y="76" width="120" height="52" fill="var(--red)" stroke="var(--ink)" stroke-width="3"/><text x="570" y="107" text-anchor="middle" class="t" fill="var(--ink)">VICTIM</text>
<text x="130" y="195" class="t" fill="var(--blue)">small, spoofed queries</text><text x="400" y="195" class="t" fill="var(--red-ink)">large replies</text>
</svg>
<figcaption>DNS reflection: small spoofed queries in, amplified replies out.</figcaption>
</figure>

## What the model actually used

When I re-ran the project, I looked at the random forest's **feature importances**. The top five features all measure *backward* traffic, the packets flowing back the other way:

| Feature | Importance |
|---|---:|
| backward packets per second | 22.6% |
| total backward packets | 18.4% |
| backward packet length (mean) | 15.7% |
| total backward packet length | 15.3% |
| backward inter-arrival time (mean) | 12.2% |

Then I compared the averages for each class:

| | Benign | DrDoS DNS |
|---|---:|---:|
| Backward packets | 1.98 | **0** |
| Forward packets | 2.09 | 67.69 |
| Forward packets / second | 82.6 | 185,461 |

**Every attack flow in this dataset has zero backward packets.** That makes sense: the flood is one-way. But it also means one simple rule, "no reply traffic means attack", separates the classes perfectly. The forest didn't need to learn anything subtle about DNS amplification.

## Three reasons not to trust the 100%

<ol class="steps">
<li><div><b>The task is too easy</b>When one feature separates the classes on its own, any model scores perfectly. That doesn't mean it can recognise attacks that look different.</div></li>
<li><div><b>Class imbalance</b>About 97% of the 33,925 records are attacks (32,797 vs 1,128 benign). A model that always answers "attack" would already be about 97% accurate, so accuracy hides how well the small benign class is handled.</div></li>
<li><div><b>One capture, one split</b>Training and test rows come from the same capture, split at random. Real networks differ: other protocols, other times of day, other attacks. A random split from one capture says little about a different network.</div></li>
</ol>

## How I'd validate it properly

- **Stratified splits** with `train_test_split(..., stratify=y)`, so the small benign class is represented fairly in both sets.
- **Report per-class recall**, especially for benign traffic. False alarms are what wear out security teams.
- **Ablation:** drop the backward-traffic features and retrain. If performance collapses, the model was depending on one shortcut.
- **Out-of-distribution testing:** evaluate on traffic from a different day or dataset, such as other attack types in the same family of datasets.
- **Compare with a baseline rule.** If `backward_packets == 0` matches the model, the model isn't adding anything yet.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>When a security model scores 100%, investigate the data before you celebrate.</p></div>

## Why this is still a useful project

Finding the shortcut *is* the lesson. Knowing why a model succeeds is as important as the score, and in security, a model that has only learned a shortcut can fail quietly in production. This project taught me to check feature importances, class balance and how the data was split before reporting a score. I now do that on every model.
