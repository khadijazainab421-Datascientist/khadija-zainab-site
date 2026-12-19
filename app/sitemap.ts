import type { MetadataRoute } from "next";
import { getAllTags, getArticles, getProjects, SECTION_IDS, SITE_URL, tagSlug } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();
  const latest = articles[0]?.updated || articles[0]?.date;
  const u = (p: string) => `${SITE_URL}${p}`;
  return [
    { url: u("/"), lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: u("/about/"), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/about/founder/"), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/about/vynex/"), changeFrequency: "monthly", priority: 0.7 },
    { url: u("/projects/"), changeFrequency: "monthly", priority: 0.9 },
    { url: u("/the-in-between/"), lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    { url: u("/articles/"), lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    { url: u("/certifications/"), changeFrequency: "monthly", priority: 0.5 },
    { url: u("/contact/"), changeFrequency: "yearly", priority: 0.4 },
    { url: u("/tags/"), changeFrequency: "weekly", priority: 0.3 },
    ...SECTION_IDS.map((s) => ({ url: u(`/${s}/`), lastModified: latest, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...articles.map((a) => ({ url: u(a.url), lastModified: a.updated || a.date, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...getProjects().map((p) => ({ url: u(p.url), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...getAllTags().map((t) => ({ url: u(`/tags/${tagSlug(t.tag)}/`), changeFrequency: "weekly" as const, priority: 0.3 })),
  ];
}
