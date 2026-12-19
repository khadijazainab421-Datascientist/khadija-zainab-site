---
title: Lifemation AI Website
summary: A multi-page Flask website for an AI-automation consultancy, with service, solution and case-study pages and a working contact form that sends email.
category: web-development
categories: [web-development]
status: completed
statusNote: A complete website, prepared for deployment with a Procfile.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/lifemation-ai
demo: ""
stack: [Python, Flask, Jinja2, Flask-Mail, HTML, CSS, JavaScript]
role: Sole author
contribution: I built the Flask routes, the Jinja template system, the page content and styling, and the email contact form, and prepared the app for deployment.
problem: An AI-services business needs a clear website that explains its services, shows its approach and turns visitors into enquiries.
features:
  - Ten pages on a shared base template (home, services, solutions, case studies, about, contact and service detail pages)
  - Contact form that sends enquiries by email through Flask-Mail over TLS
  - Mail credentials loaded from environment variables, not hard-coded
  - Procfile and pinned requirements for deployment
metrics:
  - { label: Pages, value: "10", note: "Jinja templates" }
  - { label: Framework, value: "Flask 3.1", note: "Python" }
visual: website
images:
  - { src: /images/projects/lifemation-ai.webp, alt: "Home page of the Lifemation AI website", caption: "Home page, running locally." }
featured: true
order: 10
---

## Structure

```
app.py               routes + contact form handler
templates/base.html  shared layout
templates/*.html     page templates
static/css, js       styling and interaction
Procfile             deployment entry point
```

## Security detail

The contact form reads its SMTP username and password from environment variables loaded with `python-dotenv`, and `.env` is excluded from the repository, so no credentials appear in the code.
