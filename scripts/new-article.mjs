#!/usr/bin/env node
/**
 * Create a new article file with the front matter filled in.
 *   npm run new:article -- "My article title" cybersecurity
 * Section: cybersecurity | data-science | technology (default: technology)
 */
import fs from "node:fs";
import path from "node:path";

const [title, section = "technology"] = process.argv.slice(2);
if (!title) {
  console.error('Usage: npm run new:article -- "Article title" [cybersecurity|data-science|technology]');
  process.exit(1);
}
if (!["cybersecurity", "data-science", "technology"].includes(section)) {
  console.error(`Unknown section "${section}". Use cybersecurity, data-science or technology.`);
  process.exit(1);
}
const slug = title.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 70);
const file = path.join(process.cwd(), "content/articles", `${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`content/articles/${slug}.md already exists.`);
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
const motif = { cybersecurity: "network", "data-science": "bars", technology: "layers" }[section];
const accent = { cybersecurity: "red", "data-science": "blue", technology: "ink" }[section];
fs.writeFileSync(file, `---
title: "${title.replace(/"/g, '\\"')}"
headline: "${title.replace(/"/g, '\\"')}"
description: "One or two sentences that appear in search results and on cards."
date: ${today}
section: ${section}
tags: []
featured: false
draft: true
cover: { motif: ${motif}, accent: ${accent} }
---

Opening paragraph: what the reader will learn and why it matters.

## First section

Write in Markdown. Use \`##\` for sections; they appear in the table of contents.

<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>One memorable takeaway.</p></div>
`);
console.log(`Created content/articles/${slug}.md (draft). Set draft: false when it's ready to publish.`);
