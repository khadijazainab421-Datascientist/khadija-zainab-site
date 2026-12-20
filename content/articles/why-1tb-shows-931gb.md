---
title: "Why does a 1 TB drive show 931 GB? Bits, bytes and two kinds of thousand"
headline: "Where did my *69 GB* go?"
description: "A 1 TB drive shows as 931 GB because drive makers count in thousands and many computers in 1,024s. The maths, the units, and how to read storage and speed figures."
date: 2025-05-13
issue: 5
section: technology
tags: [storage, units, maths, networking, explainer]
featured: false
cover: { motif: drive, accent: blue }
---

You buy a 1 TB drive, plug it in, and the computer says **931 GB**. Nothing is missing and nobody cheated you. The drive and the computer are using two different definitions of "thousand".

## Two kinds of thousand

Drive makers use the decimal (SI) meaning, where every prefix is a power of 1,000:

<div class="formula">1 TB = 1,000,000,000,000 bytes = 10¹² bytes</div>

Windows, and plenty of other software, counts in powers of 1,024 (2¹⁰), because that's how memory addresses work, but still writes "GB":

<div class="formula">1 "GB" in Windows = 1,024³ bytes = 1,073,741,824 bytes
10¹² ÷ 1,073,741,824 = <b>931.32</b></div>

Same bytes, different ruler. macOS has used decimal units since 2009, so the same drive shows as 1 TB there.

## The gap grows with every prefix

Each step multiplies by 1,024 instead of 1,000, so the difference compounds:

| Prefix | Decimal | Binary | Gap |
|---|---|---|---|
| kilo | 1,000 | 1,024 | 2.3% |
| mega | 1,000² | 1,024² | 4.6% |
| giga | 1,000³ | 1,024³ | 6.9% |
| tera | 1,000⁴ | 1,024⁴ | 9.1% |

At kilobytes nobody notices. At terabytes it's almost a tenth of the drive. The international standard gives the binary units their own names, **KiB, MiB, GiB and TiB** (kibibyte and so on), so "931 GiB" would be the honest label. Formatting a drive also reserves some space for the file system, so the usable figure is a little lower again.

## Bits are not bytes either

Internet speeds are sold in **bits** per second, while file sizes are in **bytes**. One byte is 8 bits, so:

<div class="formula">100 Mbps ÷ 8 = <b>12.5 MB per second</b> at best
5 GB file: 5,000,000,000 × 8 ÷ 100,000,000 = <b>400 seconds ≈ 6.7 minutes</b></div>

Real downloads are slower than this ideal, because of protocol overhead and whatever else is sharing the connection. Watch the case of the letter: **Mb** is megabits, **MB** is megabytes.

## Why it matters when you buy hosting or storage

<ol class="steps">
<li><div><b>Check the unit in quotas</b>A storage or bandwidth limit of "100 GB" might mean 100 × 10⁹ or 100 × 2³⁰ bytes. The difference is about 7%.</div></li>
<li><div><b>Bandwidth vs transfer</b>Port speed (Mbps or Gbps) is how fast data can move. Monthly transfer (GB or TB) is how much can move. They are different limits.</div></li>
<li><div><b>RAM is binary</b>Memory is almost always sold in binary units, so 16 GB of RAM really is 16 × 2³⁰ bytes.</div></li>
</ol>

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Bits for speed, bytes for size, and always ask which thousand.</p></div>
