import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { formatDate, getArticles, SECTIONS } from "@/lib/content";

export const dynamic = "force-static";

/** Full-text search index, generated at build time and fetched by the archive search. */
export function GET() {
  const docs = getArticles().map((a) => {
    const file = ["md", "mdx"].map((e) => path.join(process.cwd(), "content/articles", `${a.slug}.${e}`)).find((f) => fs.existsSync(f));
    const body = file ? matter(fs.readFileSync(file, "utf8")).content : "";
    const text = body.replace(/<[^>]+>/g, " ").replace(/[#*_`>|\-[\]()]/g, " ").replace(/\s+/g, " ").toLowerCase();
    return {
      url: a.url, title: a.title, description: a.description, section: a.section, sectionLabel: SECTIONS[a.section].label,
      tags: a.tags, date: a.date, dateLabel: formatDate(a.date), minutes: a.readingMinutes, text,
    };
  });
  return Response.json(docs);
}
