#!/usr/bin/env node
/**
 * Validates every article and project before a build:
 *   npm run check:content
 * Catches YAML mistakes, missing fields, unknown sections/categories,
 * broken internal links and images that don't exist.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const errors = [];
const warn = [];
const SECTIONS = ["cybersecurity", "data-science", "technology"];
const CATEGORIES = ["cybersecurity", "machine-learning", "data-science", "business-intelligence", "ai", "web-development", "automation"];
const STATUSES = ["completed", "in-progress", "learning", "experiment"];
const MOTIFS = ["tfidf", "inbox", "table", "network", "headers", "bars", "scatter", "sql", "layers", "fallback", "phases", "matrix", "shield", "correlation", "password", "drive", "birthday", "median", "nines", "bayes", "simpson", "rsa", "sample", "binary", "benford", "otp", "anon", "entropy", "typo", "inject"];

const read = (dir) => fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f)).map((f) => [f, path.join(dir, f)]) : [];
const articles = [], projects = [];

for (const [f, p] of read(path.join(root, "content/articles"))) {
  try {
    const { data, content } = matter(fs.readFileSync(p, "utf8"));
    const slug = data.slug || f.replace(/\.mdx?$/, "");
    if (!/^[a-z0-9-]+$/.test(slug)) errors.push(`${f}: slug "${slug}" should use only lowercase letters, numbers and hyphens`);
    for (const k of ["title", "description", "date", "section"]) if (!data[k]) errors.push(`${f}: missing "${k}"`);
    if (data.section && !SECTIONS.includes(data.section)) errors.push(`${f}: section must be one of ${SECTIONS.join(", ")}`);
    if (data.cover?.motif && !MOTIFS.includes(data.cover.motif)) errors.push(`${f}: cover.motif must be one of ${MOTIFS.join(", ")}`);
    if (data.description && data.description.length > 200) warn.push(`${f}: description is ${data.description.length} chars (aim for under 160 for search results)`);
    articles.push({ f, slug, section: data.section, content, data });
  } catch (e) { errors.push(`${f}: ${e.reason || e.message} (line ${e.mark?.line + 1}). Tip: wrap values containing ": " in quotes.`); }
}
for (const [f, p] of read(path.join(root, "content/projects"))) {
  try {
    const { data, content } = matter(fs.readFileSync(p, "utf8"));
    for (const k of ["title", "summary", "category", "status"]) if (!data[k]) errors.push(`${f}: missing "${k}"`);
    if (data.category && !CATEGORIES.includes(data.category)) errors.push(`${f}: category must be one of ${CATEGORIES.join(", ")}`);
    if (data.status && !STATUSES.includes(data.status)) errors.push(`${f}: status must be one of ${STATUSES.join(", ")}`);
    for (const img of data.images || []) {
      if (!fs.existsSync(path.join(root, "public", img.src))) errors.push(`${f}: image not found: public${img.src}`);
      if (!img.alt) errors.push(`${f}: image ${img.src} needs alt text`);
    }
    projects.push({ f, slug: data.slug || f.replace(/\.mdx?$/, ""), content });
  } catch (e) { errors.push(`${f}: ${e.reason || e.message} (line ${e.mark?.line + 1}). Tip: wrap values containing ": " in quotes.`); }
}

// Internal links
const valid = new Set(["/", "/about/", "/projects/", "/articles/", "/certifications/", "/contact/", "/tags/", "/feed.xml", "/the-in-between/", "/about/founder/", "/about/vynex/", ...SECTIONS.map((s) => `/${s}/`)]);
articles.forEach((a) => valid.add(`/${a.section}/${a.slug}/`));
projects.forEach((p) => valid.add(`/projects/${p.slug}/`));
for (const doc of [...articles, ...projects]) {
  for (const m of doc.content.matchAll(/(?:\]\(|href=")(\/[^)"#\s]*)/g)) {
    const link = m[1];
    if (link.startsWith("/images/")) { if (!fs.existsSync(path.join(root, "public", link))) errors.push(`${doc.f}: missing image ${link}`); continue; }
    if (!valid.has(link) && !link.startsWith("/tags/")) errors.push(`${doc.f}: broken internal link ${link}`);
  }
}
for (const a of articles) if (a.data.relatedProject && !projects.some((p) => p.slug === a.data.relatedProject)) errors.push(`${a.f}: relatedProject "${a.data.relatedProject}" does not exist`);

// Courses, certifications and About-page data
const readJson = (rel) => {
  try { return JSON.parse(fs.readFileSync(path.join(root, rel), "utf8")); }
  catch (e) { errors.push(`${rel}: not valid JSON (${e.message})`); return null; }
};
const projectIds = new Set(projects.map((p) => p.slug));
const imageOk = (rel, src, alt, what) => {
  if (!src) return;
  if (!fs.existsSync(path.join(root, "public", src))) errors.push(`${rel}: ${what} not found: public${src}`);
  if (alt !== undefined && !alt) errors.push(`${rel}: ${what} ${src} needs alt text`);
};
const certs = readJson("content/certifications.json");
for (const c of certs?.certifications || []) {
  if (!c.name) errors.push("content/certifications.json: an entry has no name");
  if (!["certification", "course"].includes(c.kind)) errors.push(`content/certifications.json: "${c.name}" kind must be "certification" or "course"`);
  if (c.verified && !c.url && !c.credentialId) warn.push(`content/certifications.json: "${c.name}" is marked verified but has no credential link or ID`);
}
const founderData = readJson("content/about/founder.json");
if (founderData) {
  if (!founderData.name) errors.push("content/about/founder.json: missing name");
  imageOk("content/about/founder.json", founderData.photo?.src, founderData.photo?.alt, "photo");
  if (!founderData.photo?.src) warn.push("content/about/founder.json: no photograph yet (the page shows a placeholder)");
  for (const s of [...(founderData.skillMap || []), ...(founderData.exploring || [])])
    for (const e of s.evidence || []) if (!projectIds.has(e)) errors.push(`content/about/founder.json: "${s.name || s.area}" points at unknown project "${e}"`);
  for (const s of founderData.skillMap || []) if (!["practice", "learning"].includes(s.level)) errors.push(`content/about/founder.json: "${s.name}" level must be practice or learning`);
}
for (const o of readJson("content/about/memberships.json")?.organisations || []) if (!o.name || !o.membership) errors.push(`content/about/memberships.json: each organisation needs a name and membership`);
const ev = readJson("content/about/events.json");
for (const e of ev?.events || []) {
  if (!e.title || !e.city) errors.push(`content/about/events.json: each event needs a title and city`);
  if (!Array.isArray(e.roles)) errors.push(`content/about/events.json: "${e.title}" roles must be a list`);
  if (e.certificate && e.certificate.startsWith("/") && !fs.existsSync(path.join(root, "public", e.certificate))) errors.push(`content/about/events.json: certificate not found: public${e.certificate}`);
  for (const ph of e.photos || []) imageOk("content/about/events.json", ph.src, ph.alt ?? "", "photo");
}
for (const b of readJson("content/about/books.json")?.books || []) {
  if (!b.title || !b.author || !b.summary) errors.push(`content/about/books.json: "${b.title || "a book"}" needs a title, author and summary`);
  imageOk("content/about/books.json", b.cover, undefined, "cover");
}
const ICONS = ["book", "code", "map", "people", "camera", "pen", "music", "globe", "spark"];
for (const h of readJson("content/about/hobbies.json")?.hobbies || []) if (!ICONS.includes(h.icon)) errors.push(`content/about/hobbies.json: "${h.name}" icon must be one of ${ICONS.join(", ")}`);
readJson("content/about/vynex.json");

warn.forEach((w) => console.warn("⚠ " + w));
if (errors.length) { errors.forEach((e) => console.error("✕ " + e)); console.error(`\n${errors.length} problem(s) found.`); process.exit(1); }
console.log(`✓ ${articles.length} articles, ${projects.length} projects, ${certs?.certifications?.length ?? 0} courses and certifications, and the About pages look good.`);
