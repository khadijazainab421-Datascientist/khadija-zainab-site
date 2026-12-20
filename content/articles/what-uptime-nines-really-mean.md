---
title: "99.9% uptime sounds perfect. Here's what it means in minutes"
headline: "What *99.9%* really means."
description: "Convert uptime percentages into allowed downtime per month and per year, see how chained services multiply their failures, and learn what to check in an uptime promise."
date: 2025-08-12
issue: 8
section: technology
tags: [uptime, reliability, hosting, maths, infrastructure]
featured: false
cover: { motif: nines, accent: ink }
---

Hosting plans, cloud services and APIs love to promise "99.9% uptime". It sounds like almost perfect. The quickest way to understand what you're really being promised is to turn the percentage into time.

## The conversion

A 365-day year has 8,760 hours, or 525,600 minutes. A 30-day month has 43,200 minutes. Allowed downtime is simply:

<div class="formula">downtime = (1 − uptime) × period
99.9% over a month: 0.001 × 43,200 min = <b>43.2 minutes</b></div>

| Uptime | Per 30-day month | Per year |
|---|---|---|
| 99% ("two nines") | 7 h 12 min | 3.65 days |
| 99.9% ("three nines") | 43.2 min | 8.76 hours |
| 99.95% | 21.6 min | 4.38 hours |
| 99.99% ("four nines") | 4.3 min | 52.6 min |
| 99.999% ("five nines") | 26 seconds | 5.3 min |

Each extra nine cuts the allowed downtime by a factor of ten, and usually costs a lot more to achieve, because it needs redundancy, monitoring and people who can respond at three in the morning.

## Chains multiply failures

Most services depend on other services. If a website needs both its web server *and* its database to be up, and each is independently available 99.9% of the time, the site is only up when both are:

<div class="formula">0.999 × 0.999 = 0.998 → <b>99.8%</b>
(1 − 0.998) × 8,760 h ≈ <b>17.5 hours of downtime a year</b></div>

Two components at three nines give you less than three nines overall. Add a DNS provider, a payment API and a CDN, and the chain gets weaker with each link.

## Redundancy multiplies the other way

Put two independent copies side by side, so the service is down only when *both* fail:

<div class="formula">P(both down) = 0.001 × 0.001 = 0.000001
availability = 1 − 0.000001 = <b>99.9999%</b></div>

The important word is **independent**. Two servers in the same rack, on the same power supply, running the same faulty update, tend to fail together, and the maths above no longer applies.

## Questions to ask about an uptime promise

<ol class="steps">
<li><div><b>Over what period?</b>99.9% per month and 99.9% per year allow the same total but very different worst months.</div></li>
<li><div><b>What counts as down?</b>Is planned maintenance excluded? Does a slow service count, or only a dead one?</div></li>
<li><div><b>Who measures it?</b>The provider's own monitoring, or yours? Run an independent check from outside.</div></li>
<li><div><b>What happens if it's missed?</b>Usually a service credit, which rarely covers what the outage cost you. Plan backups and failover accordingly.</div></li>
</ol>

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Convert the percentage into minutes before you believe it.</p></div>
