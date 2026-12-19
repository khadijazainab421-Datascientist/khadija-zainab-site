---
title: Sales Data Analysis
summary: An exploratory analysis of 51,290 global retail orders in Python, covering sales and profit by category, region and year.
category: data-science
categories: [data-science]
status: completed
statusNote: A complete exploratory analysis, with a notebook and a script.
year: 2026
repo: https://github.com/khadijazainab421-Datascientist/Sales-Data-Analysis
demo: ""
stack: [Python, Pandas, Matplotlib, Jupyter]
role: Sole author
contribution: I cleaned and type-converted the data, did the aggregations, and made the category and regional charts.
problem: A business needs to know which product lines and regions actually earn money, not only which ones sell the most.
features:
  - Converts the sales and profit columns to numbers safely (invalid values are coerced rather than crashing the script)
  - Totals sales and profit across 51,290 orders and 21 fields
  - Ranks categories by sales and regions by profit
  - Exports bar charts for reporting
metrics:
  - { label: Total sales, value: "7.84M", note: "across 2011–2014" }
  - { label: Total profit, value: "1.47M", note: "≈ 18.7% margin" }
  - { label: Orders, value: "51,290", note: "21 fields" }
visual: sales
images:
  - { src: /images/projects/sales-by-category.png, alt: "Bar chart of total sales by product category", caption: "Sales by category, from the project's Matplotlib output." }
  - { src: /images/projects/profit-by-region.png, alt: "Bar chart of total profit by region", caption: "Profit by region." }
featured: true
order: 6
---

## Findings

- **Office Supplies** had the highest total sales (2.79M), ahead of Technology (2.64M) and Furniture (2.41M).
- The **Central** region was the most profitable (311K profit), well ahead of North (195K) and North Asia (166K).
- Annual sales rose every year, from 1.38M in 2011 to 2.67M in 2014.

## Approach

```python
df = pd.read_csv("sales_data.csv", encoding="latin1")
df["sales"] = pd.to_numeric(df["sales"], errors="coerce")
df["profit"] = pd.to_numeric(df["profit"], errors="coerce")

df.groupby("category")["sales"].sum().sort_values(ascending=False)
df.groupby("region")["profit"].sum().sort_values(ascending=False)
```

`errors="coerce"` matters here: some values in the raw file are not clean numbers, and coercing them to `NaN` lets them be counted and inspected instead of stopping the analysis.
