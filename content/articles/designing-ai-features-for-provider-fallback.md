---
title: "Designing AI features that fail gracefully: provider fallback explained"
headline: "AI features that fail *gracefully*"
description: "Why an AI feature shouldn't depend on a single model provider, and how a fallback chain with pause-and-resume keeps an app working through rate limits, outages and missing keys."
date: 2026-11-24
issue: 23
section: technology
tags: [artificial intelligence, software architecture, reliability, explainer]
featured: true
cover: { motif: fallback, accent: blue }
relatedProject: ai-social-workspace
---

If your app calls a single AI provider, your app has a single point of failure. Providers have rate limits, outages, regional restrictions and pricing changes. In my [AI social media workspace](/projects/ai-social-workspace/), the AI layer was designed around one idea: **no single provider should be able to stop the app.**

## The pattern in three outcomes

<ol class="steps">
<li><div><b>Try the primary provider</b>The request goes to the first configured model. Most of the time it succeeds and that's the end of it.</div></li>
<li><div><b>Fall back on failure</b>If the call fails with a rate limit, timeout or server error, the same request goes to the next provider. In this project the chain is Gemini first, then Groq.</div></li>
<li><div><b>Pause instead of crashing</b>If no provider is configured or all of them fail, the task is marked <em>paused</em> and can be resumed later. The user sees a clear status, not an error page.</div></li>
</ol>

## The design decisions that make it work

**A provider-independent interface.** The rest of the app asks for "generate a caption", never "call model X". Each provider sits behind an adapter that returns the same response shape, so changing the order or adding a provider doesn't touch any feature code.

**Know which errors to retry.** Rate limits, timeouts and 5xx errors are worth falling back on. A request that is invalid, or one rejected by a content policy, will usually fail everywhere, so retrying it only wastes time and quota.

**Record usage.** Log which provider served each task and how much it used. Without that, it's hard to explain costs or notice that the primary provider has been failing for a week.

**Keep keys on the server.** API keys are read only by server code, never sent to the browser, never stored in the database and never printed in logs. A fallback chain means more keys, so this matters even more.

## Why "pause" is the underrated part

Crashing loses the user's work and trust. Pausing keeps both: the task, its inputs and its place in the workflow survive, and resuming is one click once a provider is available again. It also makes development easier, since the app runs with no AI keys at all and simply shows tasks as paused.

## Trade-offs

- Different models write differently, so output style can change when a fallback happens. Prompts may need adjusting for each provider.
- Fallback adds latency to the failure path: a timeout on the first provider is time the user waits.
- More providers means more terms of service and data-handling policies to check.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Design the failure path first. The success path takes care of itself.</p></div>
