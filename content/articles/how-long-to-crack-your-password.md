---
title: "How long would it take to crack your password? Let's do the maths"
headline: "How long to crack *your* password?"
description: "Password strength is a counting problem. Work out the search space, the bits of entropy and the time to crack for common password patterns, and see why length beats symbols."
date: 2025-01-14
issue: 1
section: cybersecurity
tags: [passwords, entropy, maths, authentication, security awareness]
featured: true
cover: { motif: password, accent: red }
---

"Use at least one capital letter, one number and one symbol." Most of us have seen this rule so often that we follow it without asking whether it works. The good news is that password strength isn't a matter of opinion. It's a counting problem, and you can do the maths yourself.

## Step one: count the possibilities

If an attacker knows nothing about your password except its length and which characters it can contain, the number of possible passwords is:

<div class="formula">possible passwords = (characters available) <b>^</b> (length)</div>

| Character set | Characters available |
|---|---|
| Digits only | 10 |
| Lowercase letters | 26 |
| Upper and lowercase | 52 |
| Letters and digits | 62 |
| Everything on the keyboard | 95 |

So an 8-character password of lowercase letters has 26⁸ = **208,827,064,576** possibilities, about 2 × 10¹¹. That sounds like a lot. It isn't.

## Step two: bits of entropy

Security people often describe the same number in **bits**: how many times you'd have to double 1 to reach it.

<div class="formula">bits = length × log₂(characters available)
8 lowercase: 8 × log₂(26) = 8 × 4.70 = <b>37.6 bits</b>
8 of any 95: 8 × log₂(95) = 8 × 6.57 = <b>52.6 bits</b></div>

Every extra bit doubles the attacker's work.

## Step three: divide by the guessing speed

Time to crack depends on how fast an attacker can guess. Online, a website can slow guesses down or lock the account. The dangerous case is **offline**: a database of password hashes has leaked and the attacker tests guesses on their own hardware. Speeds vary enormously with the hashing algorithm, so take **10 billion guesses a second** as an illustrative figure for a fast, unsuitable hash.

| Password | Possibilities | Time to try them all |
|---|---|---|
| 8 lowercase letters | 2.1 × 10¹¹ | about **21 seconds** |
| 8 of any 95 characters | 6.6 × 10¹⁵ | about **7.7 days** |
| 12 lowercase letters | 9.5 × 10¹⁶ | about **110 days** |
| 16 lowercase letters | 4.4 × 10²² | about **138,000 years** |

On average an attacker finds the password halfway through, so halve these times. Look at the pattern, though: adding symbols to 8 characters turns seconds into days, while adding **length** turns days into millennia. Length grows the exponent; symbols only grow the base.

## The catch: humans aren't random

All of this assumes every character is chosen at random. Real passwords aren't. `Password1!` meets every complexity rule and is one of the first things a cracker tries, because attackers start with leaked-password lists and common patterns: a capital at the start, a digit and a symbol at the end, a year, a name.

That's why the maths applies to *random* passwords only. Two practical ways to get real randomness:

<ol class="steps">
<li><div><b>A password manager</b>Let it generate a long random password for every site. You remember one strong master password; it remembers the rest.</div></li>
<li><div><b>Random words for things you type</b>Four words picked at random from a 7,776-word list give 7,776⁴ ≈ 3.7 × 10¹⁵ combinations, about 51.7 bits. Six words give about 77.5 bits. The words must be chosen by dice or a generator, not by you.</div></li>
</ol>

## What websites owe you

The other half of the equation belongs to the site. Storing passwords with a deliberately slow hashing algorithm such as bcrypt or Argon2 cuts the attacker's guessing speed by many orders of magnitude, and rate limits protect the login page. A strong password and a slow hash together are what make the numbers above work in your favour.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Add length, not just symbols, and let a machine pick it.</p></div>
