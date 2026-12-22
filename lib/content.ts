/**
 * Content layer. Everything the site shows comes from /content:
 *   content/articles/*.md   one file per article (front matter + Markdown)
 *   content/projects/*.md   one file per project
 *   content/site.json       name, intro, social links
 *   content/certifications.json, content/skills.json
 * Adding a file is enough: listings, section pages, tag pages, search,
 * the sitemap and the RSS feed all pick it up at build time.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import GithubSlugger from "github-slugger";
import siteJson from "@/content/site.json";
import certJson from "@/content/certifications.json";
import skillsJson from "@/content/skills.json";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "content/articles");
const PROJECTS_DIR = path.join(ROOT, "content/projects");

export const site = siteJson;
export type Site = typeof siteJson;

export const SITE_URL = (process.env.SITE_URL || process.env.URL || siteJson.url).replace(/\/$/, "");

/* ------------------------------------------------------------------ sections */

export const SECTIONS = {
  cybersecurity: {
    id: "cybersecurity",
    label: "Cybersecurity",
    short: "Cyber security",
    accent: "red",
    lede: "Threats, defences and security habits, explained clearly enough to act on.",
    topics: ["Fundamentals", "Threat detection", "Network security", "Vulnerability management", "Security operations", "Incident response", "Awareness"],
  },
  "data-science": {
    id: "data-science",
    label: "Data Science",
    short: "Data science",
    accent: "blue",
    lede: "Python, SQL and machine learning, with honest numbers and worked examples.",
    topics: ["Python", "SQL", "Pandas", "NumPy", "EDA", "Visualisation", "Machine learning", "Case studies"],
  },
  technology: {
    id: "technology",
    label: "Technology & Insights",
    short: "Technology",
    accent: "ink",
    lede: "AI, cloud, infrastructure and how modern software gets built.",
    topics: ["Artificial intelligence", "Cloud computing", "Infrastructure", "Emerging tech", "Explainers", "Opinion"],
  },
} as const;

export type SectionId = keyof typeof SECTIONS;
export const SECTION_IDS = Object.keys(SECTIONS) as SectionId[];

/* ------------------------------------------------------------------ articles */

export type CoverMotif =
  | "inbox" | "table" | "network" | "headers" | "bars" | "scatter"
  | "sql" | "layers" | "fallback" | "phases" | "matrix" | "shield" | "tfidf" | "correlation"
  | "password" | "drive" | "birthday" | "median" | "nines" | "bayes" | "simpson" | "rsa" | "sample" | "binary" | "benford" | "otp" | "anon" | "entropy" | "typo" | "inject";

export interface ArticleMeta {
  slug: string;
  title: string;
  headline: string;
  description: string;
  date: string;
  updated?: string;
  section: SectionId;
  tags: string[];
  featured: boolean;
  /** Shown on the homepage (at most two). */
  homepage: boolean;
  draft: boolean;
  cover: { motif: CoverMotif; accent: "blue" | "red" | "ink" };
  coverImage?: string;
  coverAlt?: string;
  relatedProject?: string;
  readingMinutes: number;
  words: number;
  url: string;
  issue: number;
}

export interface TocItem { id: string; text: string; depth: 2 | 3 }
export interface Article extends ArticleMeta { html: string; toc: TocItem[] }

function readDir(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
}

function toDateString(v: unknown): string {
  if (!v) return "";
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
}

function countWords(md: string) {
  return md
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

const showDrafts = process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

let articleCache: { meta: ArticleMeta; body: string }[] | null = null;

function loadArticles() {
  if (articleCache) return articleCache;
  const raw = readDir(ARTICLES_DIR).map((file) => {
    const src = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
    const { data, content } = matter(src);
    const slug = (data.slug as string) || file.replace(/\.mdx?$/, "");
    const section = (data.section as SectionId) || "technology";
    if (!SECTIONS[section]) throw new Error(`Article ${file}: unknown section "${section}"`);
    const words = countWords(content);
    const meta: ArticleMeta = {
      slug,
      title: String(data.title),
      headline: String(data.headline || data.title),
      description: String(data.description || ""),
      date: toDateString(data.date),
      updated: toDateString(data.updated) || undefined,
      section,
      tags: ((data.tags as string[]) || []).map((t) => String(t).toLowerCase()),
      featured: Boolean(data.featured),
      homepage: Boolean(data.homepage),
      draft: Boolean(data.draft),
      cover: {
        motif: (data.cover?.motif as CoverMotif) || "layers",
        accent: (data.cover?.accent as "blue" | "red" | "ink") || (SECTIONS[section].accent as "blue" | "red" | "ink"),
      },
      coverImage: data.coverImage || undefined,
      coverAlt: data.coverAlt || undefined,
      relatedProject: data.relatedProject || undefined,
      readingMinutes: Math.max(1, Math.round(words / 220)),
      words,
      url: `/${section}/${slug}/`,
      issue: Number(data.issue) || 0,
    };
    return { meta, body: content };
  });
  const visible = raw
    .filter((a) => showDrafts || !a.meta.draft)
    .sort((a, b) => (a.meta.date === b.meta.date ? b.meta.issue - a.meta.issue : a.meta.date < b.meta.date ? 1 : -1));
  // Articles without an explicit issue number get the next free number, oldest first.
  let next = Math.max(0, ...visible.map((a) => a.meta.issue));
  visible
    .slice()
    .reverse()
    .forEach((a) => { if (!a.meta.issue) a.meta.issue = ++next; });
  articleCache = visible;
  return visible;
}

export function getArticles(filter?: { section?: SectionId; tag?: string; featured?: boolean }): ArticleMeta[] {
  return loadArticles()
    .map((a) => a.meta)
    .filter((a) => !filter?.section || a.section === filter.section)
    .filter((a) => !filter?.tag || a.tags.includes(filter.tag))
    .filter((a) => filter?.featured === undefined || a.featured === filter.featured);
}

export async function getArticle(section: string, slug: string): Promise<Article | null> {
  const found = loadArticles().find((a) => a.meta.slug === slug && a.meta.section === section);
  if (!found) return null;
  const { html, toc } = await renderMarkdown(found.body);
  return { ...found.meta, html, toc };
}

export function getAllTags() {
  const counts = new Map<string, number>();
  for (const a of getArticles()) for (const t of a.tags) counts.set(t, (counts.get(t) || 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tag, count]) => ({ tag, count }));
}

export function tagSlug(tag: string) {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getRelatedArticles(a: ArticleMeta, n = 3) {
  return getArticles()
    .filter((o) => o.slug !== a.slug)
    .map((o) => ({ o, score: o.tags.filter((t) => a.tags.includes(t)).length * 2 + (o.section === a.section ? 1 : 0) }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || (x.o.date < y.o.date ? 1 : -1))
    .slice(0, n)
    .map((x) => x.o);
}

/* ------------------------------------------------------------------ markdown */

export async function renderMarkdown(md: string): Promise<{ html: string; toc: TocItem[] }> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypePrettyCode, { theme: "github-light", keepBackground: false })
    .use(rehypeStringify)
    .process(md);
  const html = String(file)
    // Open external links safely in a new tab.
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
    // Wrap tables so they scroll on small screens.
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");

  const toc: TocItem[] = [];
  const slugger = new GithubSlugger();
  const withoutCode = md.replace(/```[\s\S]*?```/g, "");
  for (const m of withoutCode.matchAll(/^(##|###)\s+(.+)$/gm)) {
    const text = m[2].replace(/[*_`]/g, "").replace(/\[(.*?)\]\(.*?\)/g, "$1").trim();
    toc.push({ id: slugger.slug(text), text, depth: m[1].length as 2 | 3 });
  }
  return { html, toc };
}

/* ------------------------------------------------------------------ projects */

export const PROJECT_CATEGORIES = {
  cybersecurity: "Cybersecurity",
  "machine-learning": "Machine learning",
  "data-science": "Data science",
  "business-intelligence": "Business intelligence",
  ai: "AI products",
  "web-development": "Web development",
  automation: "Automation",
} as const;
export type ProjectCategory = keyof typeof PROJECT_CATEGORIES;

export const PROJECT_STATUS = {
  completed: "Completed",
  "in-progress": "In progress",
  learning: "Learning exercise",
  experiment: "Experiment",
} as const;
export type ProjectStatus = keyof typeof PROJECT_STATUS;

export type ProjectVisualKey =
  | "shield" | "inbox" | "network" | "churn" | "regression" | "sales" | "sql"
  | "dashboard" | "dashboard-light" | "phases" | "website";

export interface ProjectMeta {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  status: ProjectStatus;
  statusNote?: string;
  year: number;
  repo?: string;
  repo2?: string;
  demo?: string;
  stack: string[];
  role: string;
  contribution: string;
  problem: string;
  features: string[];
  metrics: { label: string; value: string; note?: string }[];
  visual: ProjectVisualKey;
  images: { src: string; alt: string; caption?: string }[];
  featured: boolean;
  order: number;
  url: string;
}
export interface Project extends ProjectMeta { html: string }

let projectCache: { meta: ProjectMeta; body: string }[] | null = null;

function loadProjects() {
  if (projectCache) return projectCache;
  projectCache = readDir(PROJECTS_DIR)
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8"));
      const slug = (data.slug as string) || file.replace(/\.mdx?$/, "");
      const meta: ProjectMeta = {
        slug,
        title: data.title,
        summary: data.summary || "",
        category: data.category,
        categories: data.categories || [data.category],
        status: data.status || "completed",
        statusNote: data.statusNote,
        year: Number(data.year) || new Date().getFullYear(),
        repo: data.repo || undefined,
        repo2: data.repo2 || undefined,
        demo: data.demo || undefined,
        stack: data.stack || [],
        role: data.role || "",
        contribution: data.contribution || "",
        problem: data.problem || "",
        features: data.features || [],
        metrics: data.metrics || [],
        visual: data.visual || "website",
        images: data.images || [],
        featured: Boolean(data.featured),
        order: Number(data.order) || 99,
        url: `/projects/${slug}/`,
      };
      return { meta, body: content };
    })
    .sort((a, b) => a.meta.order - b.meta.order);
  return projectCache;
}

export function getProjects(filter?: { featured?: boolean; category?: ProjectCategory }): ProjectMeta[] {
  return loadProjects()
    .map((p) => p.meta)
    .filter((p) => filter?.featured === undefined || p.featured === filter.featured)
    .filter((p) => !filter?.category || p.categories.includes(filter.category));
}

export async function getProject(slug: string): Promise<Project | null> {
  const p = loadProjects().find((x) => x.meta.slug === slug);
  if (!p) return null;
  const { html } = await renderMarkdown(p.body);
  return { ...p.meta, html };
}

/* ------------------------------------------------------------------ profile data */

export interface Certification {
  name: string;
  /** "certification": a formally issued credential. "course": a course or training programme. */
  kind: "certification" | "course";
  issuer: string; date: string; credentialId: string; url: string;
  /** "completed", "in-progress", or empty while not yet confirmed. */
  status?: "completed" | "in-progress" | "";
  area: string; verified: boolean; featured: boolean;
  /** Where the entry comes from, e.g. "LinkedIn". Shown until issuer and date are filled in. */
  source?: string;
}
/** Every entry, certifications and courses together. */
export const certifications = certJson.certifications as Certification[];
export const credentials = certifications.filter((c) => c.kind === "certification");
export const courses = certifications.filter((c) => c.kind === "course");

export interface SkillGroup { id: string; label: string; skills: { name: string; evidence: string[]; note?: string }[] }
export const skillGroups = skillsJson.groups as SkillGroup[];

/* ------------------------------------------------------------------ helpers */

export function formatDate(d: string) {
  if (!d) return "";
  return new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}
