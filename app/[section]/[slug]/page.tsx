import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCover } from "@/components/ArticleCover";
import { ArticleCard, ProjectCard } from "@/components/Cards";
import { Headline } from "@/components/Headline";
import { JsonLd } from "@/components/JsonLd";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Share } from "@/components/Share";
import { Toc } from "@/components/Toc";
import { formatDate, getArticle, getArticles, getProjects, getRelatedArticles, pad, SECTIONS, site, SITE_URL, tagSlug } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return getArticles().map((a) => ({ section: a.section, slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[section]/[slug]">) {
  const { section, slug } = await params;
  const a = await getArticle(section, slug);
  if (!a) return {};
  return pageMeta({
    title: a.title, description: a.description, path: a.url, type: "article",
    image: `/og/${a.slug}.png`, publishedTime: a.date, modifiedTime: a.updated || a.date, tags: a.tags,
  });
}

export default async function ArticlePage({ params }: PageProps<"/[section]/[slug]">) {
  const { section, slug } = await params;
  const a = await getArticle(section, slug);
  if (!a) notFound();
  const s = SECTIONS[a.section];
  const related = getRelatedArticles(a, 3);
  const project = a.relatedProject ? getProjects().find((p) => p.slug === a.relatedProject) : undefined;
  const url = `${SITE_URL}${a.url}`;

  return (
    <article>
      <ReadingProgress />
      <header className="wrap split-hero">
        <div className="split-hero__copy">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href={`/${a.section}/`}>{s.label}</Link> / <span aria-current="page">Issue {pad(a.issue)}</span>
        </nav>
        <span className={`kicker ${s.accent === "red" ? "kicker--red" : s.accent === "blue" ? "kicker--blue" : ""}`}><Link href="/the-in-between/" style={{ color: "inherit" }}>{site.series}</Link> · Issue {pad(a.issue)} / {s.short}</span>
        <Headline text={a.headline} className="display display-l" />
        <p className="serif-lede" style={{ maxWidth: "52ch" }}>{a.description}</p>
        <div className="acard__meta" style={{ fontSize: ".78rem" }}>
          <span>By <Link href="/about/founder/" style={{ color: "var(--ink)" }}>{site.name}</Link></span>
          <time dateTime={a.date}>{formatDate(a.date)}</time>
          {a.updated && a.updated !== a.date && <span>Updated <time dateTime={a.updated}>{formatDate(a.updated)}</time></span>}
          <span>{a.readingMinutes} min read · {a.words.toLocaleString("en-GB")} words</span>
        </div>
        </div>
        <div className="art-frame article-cover-wrap"><ArticleCover a={a} compact={false} /></div>
      </header>

      <div className="wrap article-layout">
        <div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: a.html }} />
          <hr className="double-rule" style={{ marginTop: "3rem" }} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem 2rem", justifyContent: "space-between", padding: "1.2rem 0" }}>
            <div className="chips" aria-label="Tags">{a.tags.map((t) => <Link key={t} href={`/tags/${tagSlug(t)}/`} className="chip">#{t}</Link>)}</div>
            <Share url={url} title={a.title} />
          </div>
          {project && (
            <aside style={{ marginTop: "1.5rem", display: "grid", gap: "1rem" }} aria-label="Related project">
              <span className="kicker">The project behind this article</span>
              <ProjectCard p={project} wide />
            </aside>
          )}
        </div>
        <aside className="aside-sticky">
          <Toc items={a.toc} />
          <div style={{ borderTop: "4px solid var(--ink)", paddingTop: ".8rem" }}>
            <span className="kicker">Written by</span>
            <p style={{ margin: ".5rem 0 0", fontWeight: 800 }}>{site.name}</p>
            <p className="body-serif" style={{ margin: ".2rem 0 0", fontStyle: "italic", color: "var(--ink-2)" }}>{site.role}</p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section" style={{ background: "var(--paper-2)" }} aria-labelledby="related">
          <div className="wrap">
            <div className="section-head"><div className="section-head__top"><span className="kicker">Keep reading</span></div><h2 id="related" className="display display-m">Related <em>articles</em></h2></div>
            <div className="grid grid-3">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
          </div>
        </section>
      )}

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: a.title,
        description: a.description,
        image: `${SITE_URL}/og/${a.slug}.png`,
        datePublished: a.date,
        dateModified: a.updated || a.date,
        wordCount: a.words,
        keywords: a.tags.join(", "),
        articleSection: s.label,
        inLanguage: "en",
        url,
        mainEntityOfPage: url,
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: site.name, url: `${SITE_URL}/about/` },
        publisher: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: site.name },
        isPartOf: [
          { "@type": "Blog", name: site.publication, url: `${SITE_URL}/articles/` },
          { "@type": "CreativeWorkSeries", name: site.series, url: `${SITE_URL}/the-in-between/` },
        ],
        position: a.issue,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: s.label, item: `${SITE_URL}/${a.section}/` },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      }} />
    </article>
  );
}
