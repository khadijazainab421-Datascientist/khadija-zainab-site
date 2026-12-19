---
title: CyberShield
summary: A multi-tenant web application that verifies who owns a website, then runs 40 safe configuration checks covering TLS, security headers, cookies, DNS and content, and reports the findings with evidence.
category: cybersecurity
categories: [cybersecurity, web-development]
status: in-progress
statusNote: Phase 1 (work packages WP0–WP12) is implemented and tested. It has not been deployed, and the manual acceptance run on a real domain is still to do.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/Shield-project
demo: ""
stack: [Python 3.11, FastAPI, Celery, PostgreSQL, Redis, Alembic, Next.js, TypeScript, GitHub Actions]
role: Product owner and project lead
contribution: I defined the product, its safety boundaries and its 12 work packages, then directed the build and reviewed and merged it. Most of the code was written by AI coding agents working to those specifications, and I accepted each package through pull requests, CI results and written review reports.
problem: Small organisations often run websites with expired certificates, missing security headers or weak email-authentication records, and have no simple, safe way to find out. Many scanners also probe sites their users don't own.
features:
  - Ownership verification by DNS TXT record or HTTP file before any assessment runs
  - 40 rule-based checks in 6 groups (HTTPS, TLS, headers, cookies, DNS, content), each with evidence, remediation and verification steps
  - Severity levels and a provisional posture score, labelled as provisional and clearly separated from proof of exploitability
  - Finding triage (open, in progress, false positive, resolved, accepted) with history
  - PDF security-assessment reports kept in private storage
  - Organisations, four roles and an append-only audit log
  - Every check goes through one guarded outbound path, and private, loopback and link-local addresses are refused by design
metrics:
  - { label: Configuration rules, value: "40", note: "in 6 groups, catalog v1.0.0" }
  - { label: Backend tests, value: "1,820", note: "97% statement coverage" }
  - { label: Frontend tests, value: "270", note: "lint, type check and build clean" }
visual: shield
featured: true
order: 1
---

## What it is

CyberShield checks a website's **configuration**, not its vulnerabilities. A finding records something observed, such as "TLS 1.0 is accepted" or "no DMARC record", together with the evidence captured. The platform never attempts exploitation, and its documentation says plainly that a severity rating is not proof that anything can be exploited.

## How a scan works

1. An organisation adds an asset (a public hostname) and proves it owns it with a DNS TXT record or an HTTP file.
2. A worker runs the fixed rule set through a single outbound path that refuses non-public address ranges.
3. Every check emits a **rule id plus structured evidence**. The finding's title, description and remediation come from a versioned rule catalog, so each finding can be traced to the exact text that described it.
4. Findings feed a dashboard, a triage workflow and a PDF report.

## Rule catalog at a glance

| Group | Rules | Covers |
|---|---:|---|
| HTTPS | 3 | HTTPS availability, HTTP→HTTPS redirects |
| TLS | 12 | certificate validity, chain, key strength, protocol versions, cipher suites |
| Headers | 13 | HSTS, CSP, framing, mixed content and others |
| Cookies | 3 | cookie attributes (informational) |
| DNS | 7 | SPF, DMARC, CAA, DNSSEC |
| Content | 2 | `security.txt`, directory listing |

## Honest status

Phase 1 is complete as code: authentication, organisations, ownership verification, the scanner, findings, dashboard, PDF reports and the web console. The project's own completion report lists what is **not** done: notifications, the audit-log viewer, the retention command, deployment files, and the manual acceptance run on a domain I control. It is a work in progress, documented as one.

## What I learned

- How to **define safety boundaries first**: what the tool must never do, and the code that enforces it.
- Writing work packages with acceptance criteria and reviewing delivery against them.
- Why security tooling has to be careful with its wording. "Observed configuration" and "exploitable vulnerability" are different claims.
