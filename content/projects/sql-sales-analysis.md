---
title: SQL Sales Analysis
summary: A SQL analysis of a sales database in SQLite, with aggregate KPIs, country rankings and category performance.
category: data-science
categories: [data-science]
status: completed
statusNote: A complete practice project. The queries and results are in the README.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/SQL-Portfolio-Project
demo: ""
stack: [SQL, SQLite, DB Browser for SQLite]
role: Sole author
contribution: I loaded the sales data into SQLite and wrote the analysis queries for order counts, totals, and country and category rankings.
problem: Analysts spend much of their time answering "how much, where, and what" questions directly in the database. This project practises that work on a real-world-sized table.
features:
  - Counts orders and totals sales and profit
  - Ranks the top five countries by sales with GROUP BY, ORDER BY and LIMIT
  - Compares product categories by sales
metrics:
  - { label: Orders, value: "28,989", note: "rows analysed" }
  - { label: Total sales, value: "4.44M", note: "4,444,935.5" }
  - { label: Total profit, value: "799.9K", note: "799,859.47" }
visual: sql
featured: false
order: 8
---

## Sample queries

```sql
SELECT COUNT(*) AS total_orders
FROM sales_data;

SELECT country,
       SUM(sales) AS total_sales
FROM sales_data
GROUP BY country
ORDER BY total_sales DESC
LIMIT 5;
```

## Findings

- 28,989 orders, with total sales of 4,444,935.5 and total profit of 799,859.47
- The **United States** generated the highest sales of any country

The same questions answered in Power BI are in the [Power BI sales dashboard](/projects/sales-dashboard-powerbi/).
