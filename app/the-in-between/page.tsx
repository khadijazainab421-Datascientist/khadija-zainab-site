import Link from "next/link";
import { ArticleCover } from "@/components/ArticleCover";
import { ArticleListItem } from "@/components/Cards";
import { Headline } from "@/components/Headline";
import { JsonLd } from "@/components/JsonLd";
import { getArticles, SECTION_IDS, SECTIONS, site, SITE_URL } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "The In-Between: an illustrated series on data science and cybersecurity",
  description:
    "The In-Between is Khadija Zainab's illustrated series inside Secure Signals: one idea per issue, from phishing and security headers to clean data, SQL and honest model results.",
  path: "/the-in-between/",
});

export default function SeriesPage() {
  // Issue order, oldest first, so the series reads from the beginning.
  const issues = [...getArticles()].sort((x, y) => x.issue - y.issue);
  const first = issues.find((a) => a.issue === 3) ?? issues[0];
  const counts = SECTION_IDS.map((id) => ({ id, label: SECTIONS[id].label, n: issues.filter((a) => a.section === id).length }));

  return (
    <article>
      <header className="wrap split-hero">
        <div className="split-hero__copy">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span aria-current="page">{site.series}</span>
        </nav>
        <span className="kicker kicker--blue">A series in {site.publication}</span>
        <Headline text="The *In-Between.*" className="display display-xl" />
        <p className="serif-lede" style={{ maxWidth: "52ch" }}>
          Data science and cybersecurity are usually taught apart. This series lives in the space between them: one idea
          per issue, explained with a graphic you can read in a minute and an article you can keep.
        </p>
        <div className="acard__meta" style={{ fontSize: ".78rem" }}>
          <span>By <Link href="/about/founder/" style={{ color: "var(--ink)" }}>{site.name}</Link></span>
          <span>{issues.length} issues</span>
          {counts.map((c) => <span key={c.id}>{c.n} {c.label}</span>)}
        </div>
        </div>
        {first && <div className="art-frame article-cover-wrap"><ArticleCover a={first} compact={false} /></div>}
      </header>

      <div className="wrap" style={{ paddingBottom: "4rem" }}>
        <div className="prose">
          <h2 id="what-it-is">What the series is</h2>
          <p>
            <strong>{site.publication}</strong> is where I publish everything: articles, project write-ups and notes.
            <strong> {site.series}</strong> is the illustrated series inside it. It started as a set of graphics for
            LinkedIn, and each issue here is the full version of one of those graphics, with the reasoning, the examples
            and the sources the graphic has no room for.
          </p>
          <p>
            The name comes from where the topics sit. A phishing filter is a data problem. A clean dataset is a security
            control. Most of the interesting questions are in-between.
          </p>

          <h2 id="how-an-issue-works">How an issue works</h2>
          <ol className="steps">
            <li><div><b>One idea</b>Each issue answers a single question, such as &ldquo;is that message real?&rdquo; or &ldquo;why does clean data beat clever models?&rdquo;</div></li>
            <li><div><b>One graphic</b>A cover in the series style: paper, ink, a blue highlight and red callouts. It should make sense on its own.</div></li>
            <li><div><b>The full explanation</b>The article behind the graphic, with steps, examples, and code or figures where they help.</div></li>
            <li><div><b>A rule of thumb</b>Something short enough to remember the next day.</div></li>
          </ol>

          <div className="rule-of-thumb">
            <span className="mono">The promise</span>
            <p>Plain language, real examples, and no results I can&rsquo;t show you how to reproduce.</p>
          </div>

          <h2 id="sections">Three sections</h2>
          <p>
            Issues are filed under <Link href="/cybersecurity/">Cybersecurity</Link>, <Link href="/data-science/">Data Science</Link> or{" "}
            <Link href="/technology/">Technology &amp; Insights</Link>. Many are linked to a <Link href="/projects/">project</Link>,
            so you can see the work behind the writing.
          </p>

          <h2 id="every-issue">Every issue</h2>
        </div>

        <div style={{ marginTop: "1.5rem", maxWidth: "980px" }}>
          {issues.map((a) => <ArticleListItem key={a.slug} a={a} />)}
        </div>

        <p className="body-serif" style={{ marginTop: "2rem" }}>
          New issues appear in the <a href="/feed.xml">RSS feed</a> and in the <Link href="/articles/">archive</Link>, where you can search them all.
        </p>
      </div>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CreativeWorkSeries",
        name: site.series,
        url: `${SITE_URL}/the-in-between/`,
        author: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@type": "Blog", name: site.publication, url: `${SITE_URL}/articles/` },
        hasPart: issues.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${SITE_URL}${a.url}`, position: a.issue })),
      }} />
    </article>
  );
}
