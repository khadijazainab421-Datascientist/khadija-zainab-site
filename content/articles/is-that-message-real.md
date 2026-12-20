---
title: "Is that message real? Five signs to check before you click"
headline: "Is that message *real?*"
description: "A practical checklist for spotting phishing emails and texts: the sender, urgency, small slips, unusual requests and login links, plus one habit that defeats most of them."
date: 2025-03-18
issue: 3
section: cybersecurity
tags: [phishing, security awareness, email security, social engineering]
featured: true
cover: { motif: inbox, accent: red }
relatedProject: phishing-email-detector
---

Most cyberattacks on people don't start with clever code. They start with a message, such as an email, a text or a WhatsApp, that asks you to do something *right now*. Phishing works because it exploits ordinary human habits: trusting familiar names, reacting to urgency and clicking the button in front of you.

The good news is that phishing messages leave clues. Here are the five I check every time, followed by the habit that matters more than any of them.

## The five signs

<ol class="steps">
<li><div><b>Sender: the domain doesn't match</b>Look at the address, not the display name. "Northwind Support" can be sent from <code>alerts@northwind-help.co</code>. Check the part after the <code>@</code> carefully: extra words, swapped letters (<code>rn</code> for <code>m</code>) and unusual endings are common.</div></li>
<li><div><b>Urgency: "closes TODAY"</b>Pressure is the attacker's main tool. Deadlines, threats to close your account and "final notices" are there to stop you thinking. Real organisations rarely demand action within hours by email.</div></li>
<li><div><b>Details: small slips</b>"Dear Costumer", odd spacing, the wrong logo colours, a signature that doesn't match the sender. One slip proves nothing, but several together tell you something.</div></li>
<li><div><b>The ask: a code or a password</b>No legitimate service asks you to send a password or a one-time code by email or message. A one-time code is meant for one place: the official app or site <em>you</em> opened.</div></li>
<li><div><b>The link: a login link in an email</b>Hover over it, or long-press on a phone, before tapping. If the address it opens isn't the real domain, don't use it. Even if it looks right, see the rule below.</div></li>
</ol>

## Why these signs work

Each sign targets a different stage of the attack. The **sender** and **details** are where attackers cut corners, because perfect impersonation costs effort. **Urgency** and **the ask** are the parts they can't remove, because the scam only works if you act quickly and hand something over. That's why urgency combined with a request for credentials is the strongest signal of all.

Machine-learning filters pick up similar patterns. *Added in 2026:* when I later trained a [phishing email classifier](/projects/phishing-email-detector/) on 82,486 emails, the model learned from the words in the messages themselves: the vocabulary of urgency, verification and accounts. I explain how in [What a phishing classifier actually learns](/cybersecurity/what-a-phishing-classifier-actually-learns/).

## What to do if you've already clicked

<div class="callout"><span class="mono">If you entered a password</span>
Change it immediately on the real site, opened by typing the address yourself. If you use the same password anywhere else, change it there too. Turn on two-factor authentication, and check your account's recent sign-ins and connected devices.</div>

<div class="callout"><span class="mono">If you shared a one-time code</span>
Contact the service through its official app or number straight away. A code plus a password is often enough to take over an account, so act quickly.</div>

<div class="callout"><span class="mono">At work</span>
Report it to your IT or security team, even if you aren't sure. A fast report can stop the same message from catching colleagues.</div>

## The habit that beats all five signs

You don't need to win a spot-the-difference game every time. You only need one rule:

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Never log in from a link. Type the address yourself.</p></div>

If the message is real, whatever it's about will also be waiting when you open the official app or type the website address yourself. If it isn't there, the message wasn't real.
