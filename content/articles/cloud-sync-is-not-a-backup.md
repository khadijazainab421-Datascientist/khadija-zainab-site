---
title: "\"It's in the cloud\" isn't a backup: the 3-2-1 rule, with the maths"
headline: "Sync is *not* a backup."
description: "A question people ask after losing files: wasn't my cloud folder a backup? Why sync copies mistakes too, what the 3-2-1 rule means, and the maths of why separate copies matter."
date: 2027-03-16
issue: 27
section: technology
tags: [backups, cloud, ransomware, maths, infrastructure]
featured: false
draft: true
cover: { motif: backup, accent: ink }
---

A familiar story on tech forums: someone deletes a folder, or ransomware encrypts their laptop, and they relax because "it's all in the cloud". Then they open the cloud folder and find the same deleted or encrypted files. Their sync service did exactly its job: it copied the change everywhere.

## Sync vs backup

<div class="compare">
<div><b>Sync</b>Keeps every copy <em>the same</em>. Delete or corrupt a file in one place and the change spreads to the others within seconds.</div>
<div><b>Backup</b>Keeps <em>separate, older</em> copies you can go back to. A mistake today doesn't touch yesterday's copy.</div>
</div>

Many sync services keep version history or a recycle bin for a limited time, which helps. But it's a safety net with an expiry date and limits, not a backup plan.

## The 3-2-1 rule

A widely used rule of thumb for backups:

<ol class="steps">
<li><div><b>3 copies of your data</b>The original plus two backups.</div></li>
<li><div><b>2 different kinds of storage</b>For example a laptop drive and an external drive, or a server disk and object storage, so one type of failure can't take both.</div></li>
<li><div><b>1 copy off-site</b>In another building or another provider, safe from fire, theft or a problem at one location.</div></li>
</ol>

A common extension adds **one copy offline or immutable** (it can't be changed or deleted for a set time), which is what defeats ransomware that also attacks connected backups.

## The maths of separate copies

Suppose a drive has about a **2%** chance of failing in a given year. That's an illustrative figure; large drive fleets publish rates in the low single digits.

<div class="formula">one drive, one year:   <b>2%</b>
one drive, five years:  1 − 0.98⁵ ≈ <b>9.6%</b></div>

About one in ten over five years. Now keep copies on separate drives that fail **independently**:

<div class="formula">two copies lost in the same year:   0.02 × 0.02 = <b>0.04%</b>
three copies lost in the same year: 0.02³ = <b>0.0008%</b></div>

Each independent copy cuts the risk by a factor of fifty. The catch is the word **independently**. Two drives in the same laptop bag, the same server or the same synced folder tend to fail *together*: one theft, one fire, one ransomware attack or one accidental "delete all" takes out every copy at once. The "2" and the "1" in 3-2-1 exist to make the copies genuinely independent.

## For websites and servers

The same idea applies to hosting. A snapshot stored on the same server isn't a backup of that server: if the disk fails or the account is compromised, both go together. Keep copies with another provider or location, and keep some that can't be modified.

## The step everyone skips

A backup you've never restored is a hope, not a backup. Every few months, pick a few files (or a whole site) and actually restore them somewhere else. That's when you discover the missing folder, the expired password or the backup job that quietly stopped running.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Three copies, two kinds, one far away, and test the restore.</p></div>
