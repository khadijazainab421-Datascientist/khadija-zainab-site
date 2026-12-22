---
title: "They rise together. That doesn't mean one causes the other"
headline: "They rise *together.*"
description: "Correlation is not causation: why two numbers that move together can both be driven by a hidden third factor, how to tell the difference, and what that means for data science and security dashboards."
date: 2025-04-15
issue: 4
section: data-science
tags: [statistics, correlation, causation, data analysis, eda]
homepage: true
featured: true
cover: { motif: correlation, accent: blue }
---

Plot ice cream sales and sunburn cases month by month and you get two lines that climb together through spring, peak in summer and fall away in autumn. The pattern is real. The obvious conclusion, that one causes the other, is wrong.

Ice cream doesn't burn anyone, and sunburn doesn't make people buy dessert. Both follow a third thing that neither line shows: **summer heat**. More sun means more people outside, more people buying something cold, and more people getting burned.

<figure class="fig">
<img src="/images/articles/the-in-between-issue-04.jpg" alt="The In-Between, Issue 04: two lines, ice cream sales and sunburn cases, rise and fall together through the year. Note: the real cause is summer heat. Rule of thumb: look for the hidden third factor before you act." loading="lazy" />
<figcaption>The Issue 04 graphic. The chart is an illustration, not real data.</figcaption>
</figure>

## What correlation actually tells you

A correlation says that two measurements tend to move together. When one is high, the other is usually high too, or usually low. That's all it says. It doesn't say which one moves first, whether either one pushes the other, or whether something else pushes both.

There are four common reasons two numbers move together:

<ol class="steps">
<li><div><b>A causes B</b>Sometimes the simple story is true. More rain really does make roads more slippery.</div></li>
<li><div><b>B causes A</b>The arrow points the other way. A city with more fire engines at a fire usually has more damage, because big fires get more engines, not because engines cause damage.</div></li>
<li><div><b>A third factor causes both</b>The ice cream and sunburn case. Statisticians call the hidden factor a <em>confounder</em>.</div></li>
<li><div><b>Coincidence</b>Compare enough columns and some will line up by chance. A pattern found by searching hundreds of pairs deserves extra suspicion.</div></li>
</ol>

The data alone often can't tell these apart. You need to think about how the numbers were produced.

## Why it matters in practice

This isn't just a classroom warning. Acting on the wrong explanation wastes money and effort:

- A shop that bans ice cream to reduce sunburn changes nothing except its sales.
- A team that sees "customers who use feature X stay longer" and pushes everyone into feature X may find that loyal customers simply explore more features. The loyalty came first.
- A model trained on a correlated feature can look accurate and then fail when the hidden factor changes. If the weather turns, the ice cream feature stops predicting sunburn.

## The same trap in security data

Security dashboards are full of numbers that rise together. Failed logins, blocked requests and support tickets often all climb at the same time. It's tempting to treat one as the cause of the others, or to call the rise an attack.

Often the hidden factor is simply **volume**. More visitors on a busy day means more of everything: more legitimate logins, more mistyped passwords, more bots, more tickets. Before reacting to a rising count, compare it with the traffic behind it.

<div class="compare">
<div><b>Raw count</b>Failed logins doubled this week. Looks alarming.</div>
<div><b>Rate</b>Traffic also doubled, so the failure rate is unchanged. Nothing new to explain yet.</div>
</div>

A real attack usually shows up as a change in the *rate* or the *pattern*: the same accounts targeted again and again, unusual sources, or failures rising while normal traffic stays flat.

## How to check for the hidden factor

<ol class="steps">
<li><div><b>Ask what else changed</b>Before trusting a correlation, list what could move both numbers: season, time of day, traffic, price, a marketing campaign, a software release.</div></li>
<li><div><b>Hold the suspect steady</b>Compare like with like. Look at ice cream and sunburn only on days with similar temperatures. If the link disappears, temperature was doing the work.</div></li>
<li><div><b>Use rates, not raw counts</b>Divide by the obvious driver, such as visitors, users or hours, so that volume alone can't create the pattern.</div></li>
<li><div><b>Check the order of events</b>A cause has to come before its effect. If B rises before A, "A causes B" is in trouble.</div></li>
<li><div><b>Test it when you can</b>The strongest evidence comes from changing one thing on purpose and comparing with a group where you didn't, such as an A/B test.</div></li>
</ol>

In pandas, the "hold it steady" step can be as simple as grouping before you correlate:

```python
# Overall: the two columns look strongly linked
df[["ice_cream_sales", "sunburn_cases"]].corr()

# Within similar temperatures: does the link survive?
df["temp_band"] = pd.cut(df["max_temp_c"], bins=[0, 15, 25, 35, 50])
df.groupby("temp_band", observed=True)[["ice_cream_sales", "sunburn_cases"]].corr()
```

If the correlation is strong overall but weak inside each temperature band, the bands, not the two columns, were carrying the relationship. This is a quick check rather than proof: it only controls for the factor you thought of. That's why step one, asking what else changed, matters most.

Messy categories can fake or hide a pattern too. See [clean data beats clever models](/data-science/clean-data-beats-clever-models/) from Issue 02.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Look for the hidden third factor before you act.</p></div>
