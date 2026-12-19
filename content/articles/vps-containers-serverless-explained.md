---
title: "VPS, containers or serverless? A plain-language map of where code runs"
headline: "Where does your code *actually* run?"
description: "Bare metal, virtual private servers, containers and serverless functions explained by what you manage at each layer, with security responsibilities and when to pick each."
date: 2026-12-19
issue: 11
section: technology
tags: [cloud computing, infrastructure, explainer, security]
featured: false
cover: { motif: layers, accent: ink }
---

"Deploy it to the cloud" can mean very different things. The useful question isn't *which provider* but **how much of the stack you manage yourself**. Each layer up, you manage less, have less control, and hand more of the security work to someone else.

## The four layers

### Bare metal: you own the box

A physical server dedicated to you. You choose and manage everything from the hardware up: the operating system, networking, patches and backups.

*Choose it for:* steady heavy workloads, special hardware or strict isolation requirements.

### VPS: you run the operating system

A **virtual private server** is a slice of a physical machine, with its own operating system that only you control. You get root access and responsibility for everything inside: updates, firewall, SSH hardening, backups and monitoring.

*Choose it for:* full control at a predictable monthly cost, long-running services, game servers, databases and trading tools.

### Containers: you ship an image

A container packages your app with its dependencies into an **image** that runs the same way everywhere. A platform (Docker on a VPS, or a managed container service) runs it. You manage the image and its configuration; the platform manages the host.

*Choose it for:* consistent environments from laptop to production, and running many services side by side.

### Serverless: you ship functions

You upload functions, and the platform runs them on demand, scales them, and bills per request. You don't see a server at all.

*Choose it for:* spiky or low traffic, event-driven tasks and static websites. This site, for example, is a fully static build that any static host can serve.

## Security changes with each layer

| Layer | You secure | The provider secures |
|---|---|---|
| Bare metal | Everything, including physical access to the server | The data-centre building |
| VPS | OS patches, firewall, SSH, services, data | Hardware, hypervisor, network |
| Containers | Image contents, dependencies, configuration, secrets | Host OS, orchestration platform |
| Serverless | Your code, dependencies, permissions, data | Everything underneath |

This is the **shared responsibility model**. The line moves, but it never disappears: on every layer, your code, your dependencies and your data remain your job.

## Common mistakes on a VPS

The layer with the most control also has the most room for mistakes:

- Password-based SSH left on: switch to keys and disable root login.
- No firewall: allow only the ports you actually serve.
- No automatic security updates.
- Backups stored on the same server they're meant to protect.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Choose the highest layer that meets your needs. Every layer you manage is one more thing to patch.</p></div>
