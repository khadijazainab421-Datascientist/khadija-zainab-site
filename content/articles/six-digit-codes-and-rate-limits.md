---
title: "Why a six-digit 2FA code is enough, and the one thing that makes it so"
headline: "Six digits, *one in a million.*"
description: "A six-digit verification code has a million possibilities. The probability maths of guessing it, with and without attempt limits, how time-based codes work, and the attacks that skip guessing altogether."
date: 2026-05-12
issue: 17
section: cybersecurity
tags: [2fa, authentication, maths, rate limiting, security awareness]
featured: false
cover: { motif: otp, accent: red }
---

Your bank texts you a six-digit code. Six digits feels short when passwords are supposed to be long. Is it really enough?

## The basic odds

Each digit has 10 options, so there are:

<div class="formula">10 × 10 × 10 × 10 × 10 × 10 = 10⁶ = <b>1,000,000 codes</b>
one random guess: 1 in 1,000,000 = 0.0001%</div>

On its own that's not much protection, because computers can guess quickly. What makes it strong is everything *around* the code.

## With an attempt limit

Suppose the login locks after **5** wrong codes. An attacker who already has your password gets at most five guesses:

<div class="formula">P(success) ≈ 5 ÷ 1,000,000 = <b>0.0005%</b></div>

That's about one chance in 200,000.

## Without one

Now imagine a careless system with no limit. Authenticator apps produce a new code every 30 seconds (the **TOTP** standard), and servers often accept the previous and next code too, to allow for clock drift, so about **3 codes** are valid at once. An attacker making 100 guesses a second gets 3,000 guesses per 30-second window:

<div class="formula">per guess: 3 ÷ 1,000,000 = 0.000003
one window: 1 − (1 − 0.000003)³⁰⁰⁰ ≈ <b>0.9%</b>
one hour (360,000 guesses): 1 − (1 − 0.000003)³⁶⁰⁰⁰⁰ ≈ <b>66%</b></div>

The code is the same; only the limit changed, and an hour of guessing turns "one in a million" into "probably". This kind of missing limit has been found and fixed in real services, which is why rate limiting is one of the first things security testers check.

## How the codes are made

A TOTP code isn't random. Your phone and the server share a secret key set up when you scanned the QR code. Every 30 seconds, both compute a cryptographic hash (HMAC) of the secret and the current time step, then shorten the result to six digits. No network is needed, and someone who sees one code learns nothing useful about the next.

## The real threats skip the maths

Attackers rarely guess codes. They get you to hand one over:

<ol class="steps">
<li><div><b>Real-time phishing</b>A fake login page asks for your password and then your code, and passes both to the real site within seconds.</div></li>
<li><div><b>SIM swapping</b>An attacker convinces a mobile operator to move your number to their SIM and receives your SMS codes.</div></li>
<li><div><b>Push fatigue</b>Repeated "Approve this login?" prompts until someone taps yes to make them stop.</div></li>
</ol>

That's why authenticator apps are safer than SMS, and why **passkeys** and hardware security keys are stronger still: they check the website's real address, so a phishing page can't use them. And as [Issue 03](/cybersecurity/is-that-message-real/) puts it: never send a one-time code to anyone who asks for it.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>The code is only as strong as the limit around it, and you never share it.</p></div>
