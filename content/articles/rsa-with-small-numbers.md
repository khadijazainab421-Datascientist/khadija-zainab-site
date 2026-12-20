---
title: "How the padlock works: RSA encryption with numbers small enough to check"
headline: "Encryption you can do *by hand.*"
description: "Build a complete RSA key pair from two small primes, encrypt and decrypt a number step by step, and see why the same maths is secure when the primes are hundreds of digits long."
date: 2025-11-18
issue: 11
section: cybersecurity
tags: [cryptography, rsa, maths, encryption, python]
featured: false
cover: { motif: rsa, accent: red }
---

The padlock in your browser relies on public-key cryptography: a **public key** that anyone can use to lock a message, and a **private key** that only its owner can use to open it. RSA is the classic example, and its core fits on one page.

We'll use tiny numbers so every step can be checked with a calculator or a line of Python.

## Step 1: pick two primes

<div class="formula">p = 61, q = 53
n = p × q = <b>3233</b></div>

`n` will be part of both keys.

## Step 2: compute φ(n)

<div class="formula">φ(n) = (p − 1) × (q − 1) = 60 × 52 = <b>3120</b></div>

This number must stay secret. Anyone who knows it can work out the private key.

## Step 3: choose the public exponent e

Pick `e` with no common factor with 3120. We'll use **e = 17**.

**Public key: (n = 3233, e = 17)**

## Step 4: find the private exponent d

`d` is the number that "undoes" `e`, modulo 3120:

<div class="formula">e × d ≡ 1 (mod 3120)
17 × 2753 = 46,801 = 15 × 3120 + 1 ✓
d = <b>2753</b></div>

**Private key: (n = 3233, d = 2753)**

## Step 5: encrypt and decrypt

To encrypt a message `m = 65`, raise it to the power `e` and keep the remainder after dividing by `n`:

<div class="formula">c = 65¹⁷ mod 3233 = <b>2790</b>
m = 2790²⁷⁵³ mod 3233 = <b>65</b> ✓</div>

Python's three-argument `pow` does modular exponentiation efficiently:

```python
n, e, d = 3233, 17, 2753
c = pow(65, e, n)    # 2790
m = pow(c, d, n)     # 65
pow(e, -1, 3120)     # 2753, the modular inverse (Python 3.8+)
```

## Why it's secure (when the numbers are big)

Everything an attacker needs to find `d` comes from φ(n), and φ(n) needs `p` and `q`. So breaking RSA comes down to **factoring n**. Our n = 3233 falls instantly: try primes up to √3233 ≈ 56.9 and you hit 53. Real RSA keys use an `n` of 2048 bits or more, a number over 600 digits long, and no known method running on ordinary computers can factor numbers like that in any practical time.

## Don't use this in real life

This is "textbook RSA", and it's insecure in practice even with huge keys. The same message always encrypts to the same result, and the bare maths can be manipulated. Real systems add randomised **padding** (such as OAEP), and modern TLS mainly uses RSA or elliptic-curve keys to **sign** certificates while a separate key exchange creates the session keys. Libraries like OpenSSL handle these details; writing your own almost always introduces a weakness.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Understand the maths, then let a trusted library do the crypto.</p></div>
