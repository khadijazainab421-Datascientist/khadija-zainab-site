---
title: "Ship big software in small, reviewed phases"
headline: "Big software, *small* phases"
description: "How work packages, acceptance criteria and written completion reports keep larger projects honest, drawn from building a security scanner and an AI SaaS in planned phases."
date: 2026-12-15
issue: 24
section: technology
tags: [software delivery, project management, ai-assisted development, explainer]
featured: true
homepage: true
cover: { motif: phases, accent: ink }
relatedProject: cybershield
---

Two of my projects are much larger than the rest: [CyberShield](/projects/cybershield/), a website security-configuration scanner, and an [AI social media workspace](/projects/ai-social-workspace/). Both were built with AI coding agents doing most of the implementation while I set the scope, the order and the acceptance criteria. Both are planned and delivered in **phases**, and that structure is the main thing I'd recommend to anyone building something bigger than a script.

## Why phases

Large projects tend to fail gradually: features half-finished, nothing fully tested, and nobody sure what actually works. Phases fight that by making "done" small and checkable.

<div class="compare">
<div><b>Without phases</b>"Build the security platform." Progress is a feeling. Testing happens at the end, if at all.</div>
<div><b>With phases</b>"WP4: assets and ownership verification." It's either done and tested, or it isn't.</div>
</div>

## The anatomy of a good work package

<ol class="steps">
<li><div><b>A narrow scope</b>One capability, such as "findings API, triage and history". Narrow enough to review in one sitting.</div></li>
<li><div><b>Acceptance criteria written first</b>What must be true for the package to be accepted: the tests that pass, the behaviour that's demonstrated and the documents that exist.</div></li>
<li><div><b>Boundaries</b>What the package must <em>not</em> do. For CyberShield, a fixed rule: scans only reach public addresses, and the platform never attempts exploitation.</div></li>
<li><div><b>A written completion report</b>What was built, what was tested and what is still open, including the parts that didn't work.</div></li>
</ol>

## Honest reports beat optimistic ones

The most useful document in CyberShield is its completion report, because it lists what is **not** done: a missing retention command, no deployment files yet, and a manual acceptance run that hasn't happened. A report with a clear "incomplete" section is something you can plan from. A report that says everything works is something you have to check yourself.

The AI workspace has the same habit. One of its two builds keeps a known-issues file with an unresolved login problem in hosted previews. Writing it down is what makes it fixable.

## Phases and AI-assisted development

AI coding agents can produce a lot of code quickly. That makes structure **more** important, not less:

- Smaller packages mean smaller diffs, and smaller diffs can actually be reviewed.
- Acceptance criteria give the agent and the reviewer the same definition of done.
- CI on every package (tests, type checks and dependency audits) catches what reading the code misses.
- The human's job moves towards specification, review and judgement: deciding what to build, in what order, and whether it's good enough.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>If you can't say what "done" looks like, the package is too big.</p></div>
