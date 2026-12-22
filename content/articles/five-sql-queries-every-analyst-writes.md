---
title: "Five SQL queries every analyst writes in their first week"
headline: "Five queries every analyst writes in *week one*"
description: "Counting, totalling, ranking, grouping and checking: the five SQL patterns behind most business questions, shown on a 28,989-order sales table."
date: 2026-06-30
issue: 20
section: data-science
tags: [sql, sqlite, data analysis, tutorial]
featured: false
cover: { motif: sql, accent: blue }
relatedProject: sql-sales-analysis
---

When I analysed a 28,989-order sales table for my [SQL portfolio project](/projects/sql-sales-analysis/), nearly every question came down to five patterns. Learn these five and you can answer most "how much, where and what" questions directly in the database.

All examples use a single table, `sales_data`, with columns such as `country`, `category`, `sales`, `profit` and `order_date`.

## 1. How big is it? `COUNT`

```sql
SELECT COUNT(*) AS total_orders
FROM sales_data;
-- 28,989
```

Always start here. If the count isn't what you expect, stop and find out why before going further.

## 2. How much? `SUM` and `AVG`

```sql
SELECT ROUND(SUM(sales), 2)  AS total_sales,
       ROUND(SUM(profit), 2) AS total_profit,
       ROUND(SUM(profit) * 100.0 / SUM(sales), 1) AS margin_pct
FROM sales_data;
-- 4,444,935.5 | 799,859.47 | ~18.0
```

Note the `100.0`. In many databases, integer division throws away the decimal part, so use a decimal number to keep it.

## 3. Who's on top? `GROUP BY` + `ORDER BY` + `LIMIT`

```sql
SELECT country,
       SUM(sales) AS total_sales
FROM sales_data
GROUP BY country
ORDER BY total_sales DESC
LIMIT 5;
```

This pattern answers "top N by anything". In my data the United States came first.

## 4. Which groups qualify? `HAVING`

`WHERE` filters **rows** before grouping. `HAVING` filters **groups** after aggregating.

```sql
SELECT category,
       SUM(profit) AS total_profit
FROM sales_data
GROUP BY category
HAVING SUM(profit) > 0
ORDER BY total_profit DESC;
```

## 5. Can I trust it? Quality checks

```sql
-- Missing values in key columns
SELECT COUNT(*) - COUNT(sales) AS missing_sales,
       COUNT(*) - COUNT(country) AS missing_country
FROM sales_data;

-- Duplicate order ids
SELECT order_id, COUNT(*) AS n
FROM sales_data
GROUP BY order_id
HAVING COUNT(*) > 1;
```

`COUNT(column)` skips `NULL` values while `COUNT(*)` doesn't, so the difference is the number of missing values. Run checks like these before you share any total.

## Where to go next

Once these feel natural, learn **joins** (combining an orders table with a customers table), **CASE** expressions (grouping values into buckets) and **window functions** (running totals and rankings within groups). The same questions can also be answered visually: I rebuilt this analysis as a [Power BI dashboard](/projects/sales-dashboard-powerbi/).

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Count first. If the row count is wrong, every total built on it is wrong too.</p></div>
