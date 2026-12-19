---
title: Sales Performance Dashboard
summary: An interactive Power BI report on four years of retail sales (2015–2018), with KPI cards, trend, category, region, product and segment views, and slicers.
category: business-intelligence
categories: [business-intelligence, data-science]
status: completed
statusNote: A complete report. The .pbix file and a screenshot are in the repository.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/Sales-Performance-Dashboard
demo: ""
stack: [Power BI, DAX, Data modelling]
role: Sole author
contribution: I designed the report layout, built the data model and DAX measures, and set up the interactive slicers.
problem: Managers need to see sales performance at a glance and drill into it by year, region and category without asking an analyst every time.
features:
  - KPI cards for total customers (793), average sale (230.77) and total orders (≈5K)
  - Sales trend over time from 2015 to 2018
  - Breakdowns by category, region, product and customer segment
  - Year, region and category slicers that filter every visual
metrics:
  - { label: Customers, value: "793", note: "KPI card" }
  - { label: Average sale, value: "230.77", note: "per order line" }
  - { label: Consumer share, value: "50.8%", note: "of sales, by segment" }
visual: dashboard
images:
  - { src: /images/projects/sales-performance-dashboard.png, alt: "Dark Power BI dashboard with orange KPI cards, a sales trend line, category, region, product and segment charts, and year, region and category slicers", caption: "The finished report in Power BI." }
featured: true
order: 5
---

## Design choices

The report is designed to be read **from the top down**: slicers along the top, the headline KPIs beside the time trend, and the breakdowns underneath. A single accent colour on a dark background keeps attention on the numbers.

## What it shows

- The Consumer segment accounts for about half of all sales (1.15M, 50.76%), Corporate for 0.69M and Home Office for 0.42M.
- Technology leads the category breakdown, and the West and East regions lead the regional view.
