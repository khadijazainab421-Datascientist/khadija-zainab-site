---
title: "Reading your website's security headers: a plain-language guide"
headline: "Six headers your website *should* send"
description: "What HSTS, Content-Security-Policy, X-Content-Type-Options, frame protection, Referrer-Policy and Permissions-Policy do, how to check them in two minutes, and what good values look like."
date: 2026-02-17
issue: 14
section: cybersecurity
tags: [web security, http headers, hardening, tls, vulnerability management]
featured: false
cover: { motif: headers, accent: red }
relatedProject: cybershield
---

Every time a browser loads a page, the server sends **response headers** along with it: short instructions the visitor never sees. Some of them are security controls. They tell the browser to always use HTTPS, which scripts it may run, and whether other sites may put your page in a frame.

They're cheap to add and easy to forget. While working on [CyberShield](/projects/cybershield/), a configuration scanner whose rule catalog includes 13 header checks, I learned which ones matter most. Here they are in plain language.

## How to check yours in two minutes

Open your site, press <code>F12</code> to open the developer tools, go to the **Network** tab, reload the page and click the first request. The **Response Headers** section lists everything the server sent. From a terminal you can run:

```bash
curl -sI https://example.com
```

## The six headers

### 1. Strict-Transport-Security (HSTS)

Tells the browser: *for the next N seconds, only ever connect to this site over HTTPS.* Without it, someone on the same public Wi-Fi can intercept the first plain-HTTP request before the redirect to HTTPS.

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

Start with a short `max-age` while testing. Only add `includeSubDomains` once **every** subdomain supports HTTPS, because browsers will refuse to load any that don't.

### 2. Content-Security-Policy (CSP)

A list of allowed sources for scripts, styles, images and frames. If an attacker manages to inject a script, a strict CSP can stop the browser from running it. It's the strongest browser-side defence against cross-site scripting (XSS), and the hardest one to set up.

```http
Content-Security-Policy: default-src 'self'; img-src 'self' data:; frame-ancestors 'none'
```

Deploy it first as `Content-Security-Policy-Report-Only`, watch what would have been blocked, then enforce it.

### 3. X-Content-Type-Options

```http
X-Content-Type-Options: nosniff
```

Stops the browser from guessing a file's type. Without it, an uploaded file labelled as text could be treated as a script.

### 4. Frame protection

```http
Content-Security-Policy: frame-ancestors 'self'
X-Frame-Options: SAMEORIGIN
```

Prevents **clickjacking**, where an attacker loads your page in an invisible frame and tricks people into clicking your buttons. `frame-ancestors` is the modern control. `X-Frame-Options` covers older browsers.

### 5. Referrer-Policy

```http
Referrer-Policy: strict-origin-when-cross-origin
```

Controls how much of the current URL is sent to other sites when someone follows a link. Private details in URLs, such as reset tokens or search terms, shouldn't leak to third parties.

### 6. Permissions-Policy

```http
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Turns off browser features your site doesn't use, so injected or embedded code can't use them either.

## Headers are configuration, not proof

A missing header is a **configuration observation**, not proof that a site can be exploited. That's an important distinction in vulnerability management, and CyberShield's rule catalog keeps the two separate: severity describes how serious a configuration would be if misused, not that an attack is possible. Headers are one layer. They work alongside a valid TLS setup, secure cookies and email-authentication DNS records such as SPF and DMARC.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Add HSTS, nosniff and frame protection today. Plan the CSP carefully.</p></div>
