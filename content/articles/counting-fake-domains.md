---
title: "290 ways to fake a brand: counting look-alike domains"
headline: "290 ways to *fake* a name."
description: "Every one-letter typo of a domain is a possible phishing site. Count them with simple combinatorics, see how look-alike Unicode letters add more, and learn how brands protect themselves."
date: 2027-03-16
issue: 27
section: cybersecurity
tags: [phishing, domains, typosquatting, maths, brand protection]
featured: false
draft: true
cover: { motif: typo, accent: red }
---

Phishing works best when the link *looks* right. The easiest way to look right is to register a domain that's one small slip away from the real one: a missing letter, two letters swapped, one key off. This is called **typosquatting**. How many such names are there? Let's count, using a five-letter brand name, `vynex`, as the example.

## The four kinds of one-letter mistake

For a name of length L using the 26 letters a–z:

| Mistake | Example | How many |
|---|---|---|
| Delete a letter | vyex | L = 5 |
| Swap neighbouring letters | yvnex | L − 1 = 4 |
| Replace a letter | vynez | 25 × L = 125 |
| Insert a letter | vynnex | 26 × (L + 1) = 156 |

<div class="formula">5 + 4 + 125 + 156 = <b>290 one-edit variants</b></div>

A few of these coincide (inserting a "v" before or after the first "v" gives the same "vvynex"), so the number of distinct names is **285**. Still, that's 285 possible fake domains for one five-letter name, **before** counting other endings.

## Multiply by the endings

Each variant can be registered under different top-level domains: `.com`, `.net`, `.pk`, `.co` and many more.

<div class="formula">285 variants × 5 common endings = <b>1,425 names</b></div>

And the real name itself under endings the brand doesn't own (`vynex.co`, `vynex-support.com`) adds more. Nobody can register all of them, which is why defence focuses on the most likely ones and on detection.

## Letters that aren't what they seem

Domain names can contain non-Latin letters. Some look identical to Latin ones: the Cyrillic **а** (U+0430) is visually the same as the Latin **a** (U+0061) in most fonts. These are called **homoglyphs**. In 2017 a security researcher registered a domain written entirely in Cyrillic letters that displayed exactly like a famous brand's name in some browsers.

Browsers responded: when a name mixes scripts or looks deceptive, they show its raw form instead, which starts with `xn--` (called punycode). If you ever see `xn--` in an address you expected to be a familiar brand, stop.

## How brands protect themselves

<ol class="steps">
<li><div><b>Register the obvious variants</b>The most common typos (missing or doubled letters, the main country ending) are cheap to own and point to the real site.</div></li>
<li><div><b>Watch certificate logs</b>Every public HTTPS certificate is recorded in public Certificate Transparency logs. Free tools can alert you when someone gets a certificate for a name close to yours.</div></li>
<li><div><b>Lock down email</b>SPF, DKIM and DMARC records stop others sending email that claims to come from your real domain, which pushes attackers to look-alikes that are easier to spot.</div></li>
<li><div><b>Teach one habit</b>Tell customers you'll never send a login link, and that they should use bookmarks or type the address, the rule from <a href="/cybersecurity/is-that-message-real/">Issue 03</a>.</div></li>
</ol>

## Count your own

```python
import string

def one_edit_variants(name: str) -> set[str]:
    letters = string.ascii_lowercase
    deletes = {name[:i] + name[i+1:] for i in range(len(name))}
    swaps = {name[:i] + name[i+1] + name[i] + name[i+2:] for i in range(len(name) - 1)}
    replaces = {name[:i] + c + name[i+1:] for i in range(len(name)) for c in letters if c != name[i]}
    inserts = {name[:i] + c + name[i:] for i in range(len(name) + 1) for c in letters}
    return (deletes | swaps | replaces | inserts) - {name}

len(one_edit_variants("vynex"))   # 285
```

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>If a name is one slip away, assume someone else already thought of it.</p></div>
