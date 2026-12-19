---
title: Autonomous AI Social Media Workspace
summary: A multi-tenant SaaS for AI-assisted social media operations, covering brand research, strategy generation, a content studio and a content calendar, built in eight controlled phases.
category: ai
categories: [ai, web-development]
status: in-progress
statusNote: Phase 4 of 8. Phases 1–3 are complete and the Phase 4 content studio is in progress. Publishing, background automation, analytics and billing haven't started. Two parallel builds (A and B) are in the repositories as source archives.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/AI-Saas-A
repo2: https://github.com/khadijazainab421-Datascientist/AI-Saas-B
demo: ""
stack: [Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL, Drizzle ORM, Better Auth, Gemini, Groq, Tavily]
role: Product owner, AI-assisted build
contribution: I defined the product, its eight-phase roadmap and the acceptance criteria for each phase, and directed the build. The code was written mainly by AI coding agents and reviewed phase by phase. I'm also comparing two parallel implementations (A and B).
problem: Small businesses know they need consistent social media but can't afford a team to research, plan, write and design it. The goal is a workspace where AI does the groundwork and people stay in control.
features:
  - Email and password authentication, workspaces, membership roles and tenant isolation
  - Provider-independent AI layer with Gemini→Groq fallback, and tasks that pause instead of failing when no provider is configured
  - Website analysis, brand profiles and strategy generation, with web research through Tavily
  - Content editor with version history, caption and idea generation, and a carousel builder
  - Branded SVG graphics, keyless Openverse media search and a content calendar
  - Secrets read only on the server, never stored in the database or exposed to the browser
metrics:
  - { label: Roadmap, value: "4 / 8", note: "phases in progress" }
  - { label: AI providers, value: "2", note: "with automatic fallback" }
visual: phases
featured: true
order: 6
---

## Phased delivery

| Phase | Scope | State |
|---|---|---|
| 1 | Design system, landing page, dashboard shell | Done |
| 2 | Authentication, workspaces, roles, tenant isolation | Done |
| 3 | AI and research engine, brand profiles, strategy, usage tracking | Done |
| 4 | Content creation studio | In progress |
| 5 | Social account connections and publishing | Not started |
| 6 | Background workers and autonomy | Not started |
| 7 | Analytics and billing | Not started |
| 8 | Hardening and launch | Not started |

## Why build it in phases

Each phase ends with a written report covering what was built, what was tested and what is still open, before the next phase starts. The B build keeps a **known-issues** file that includes an unresolved login problem in hosted previews. Recording that openly is part of the method.

## Design idea: AI that fails gracefully

The AI layer doesn't depend on any one provider. If the first model provider fails, the request falls back to the second. If neither is configured, the task **pauses** and can be resumed later instead of crashing. I wrote more about this pattern in [Designing for model fallback](/technology/designing-ai-features-for-provider-fallback/).
