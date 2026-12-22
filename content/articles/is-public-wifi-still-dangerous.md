---
title: "Is public Wi-Fi still dangerous? What HTTPS, VPNs and incognito really protect"
headline: "Is café Wi-Fi *still* dangerous?"
description: "A question that comes up again and again online. What someone on the same Wi-Fi can and can't see today, the risks that remain, and what a VPN and incognito mode actually do."
date: 2027-01-12
issue: 25
section: cybersecurity
tags: [wifi, vpn, https, privacy, security awareness]
featured: false
draft: true
cover: { motif: wifi, accent: red }
---

"Is it safe to use the airport Wi-Fi?" "Do I need a VPN at a café?" These are some of the most repeated questions on security forums, and the answers people get are often years out of date. Here's the current picture.

## What changed: almost everything is encrypted now

Ten or fifteen years ago, many websites sent pages and even passwords as plain text. Anyone on the same network with free software could read them. Today almost every site you use loads over **HTTPS**: the connection between your browser and the website is encrypted, and your browser checks the site's certificate to make sure it's talking to the real server.

So on public Wi-Fi, someone watching the network **can't read** your passwords, messages or the pages you load on an HTTPS site.

## What they can still see

<div class="compare">
<div><b>Hidden by HTTPS</b>Page content, what you type, passwords, cookies, the exact page path (for example /account/settings).</div>
<div><b>Often still visible</b>That your device is online, roughly how much data it sends, and usually the <em>site names</em> you visit, from DNS lookups and the name sent when the connection starts.</div>
</div>

Newer technologies such as encrypted DNS hide some of those names, but you shouldn't assume they're always on.

## The risks that remain

<ol class="steps">
<li><div><b>Fake hotspots</b>Anyone can name a network "Airport_Free_WiFi". Ask staff for the real network name.</div></li>
<li><div><b>Fake login pages</b>The sign-in page of a hotspot is a perfect place for a phishing page asking for your email password or card details. A café Wi-Fi never needs your email password.</div></li>
<li><div><b>Certificate warnings</b>If your browser warns that a connection isn't private, stop. Clicking through is the one thing that lets an attacker in the middle undo HTTPS.</div></li>
<li><div><b>Your own device</b>File sharing, open services and missing updates are visible to everyone on the same network, not just the internet. Set the network to "Public" so your laptop stops advertising itself.</div></li>
</ol>

## So what does a VPN do?

A VPN wraps all your traffic in an encrypted tunnel to the VPN company's server. On public Wi-Fi that hides the site names from the local network too. But it doesn't make you anonymous, it doesn't stop phishing or malware, and it **moves your trust** from the café to the VPN company, which can now see the same things the café could. It's a reasonable extra layer on networks you don't trust, not a force field.

## And incognito mode?

Incognito (private) mode only stops *your browser* saving history, cookies and form data **on your device** after you close the window. The Wi-Fi network, your internet provider, your employer's network and the websites themselves see exactly what they would see anyway.

## A quick checklist

- Confirm the network name with staff, and prefer your phone's hotspot for banking or work.
- Never type email or bank passwords into a hotspot sign-in page.
- Treat any certificate warning as a stop sign.
- Keep your device updated and the network set to Public.
- Use a VPN from a provider you trust if you want the site names hidden as well.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>HTTPS protects the content; your habits protect the rest.</p></div>
