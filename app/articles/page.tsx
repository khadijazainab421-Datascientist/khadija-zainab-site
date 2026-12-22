import Link from "next/link";
import { ArticleCard } from "@/components/Cards";
import { ArticleSearch, type SearchDoc } from "@/components/ArticleSearch";
import { Headline } from "@/components/Headline";
import { formatDate, getAllTags, getArticles, SECTION_IDS, SECTIONS } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Articles: cybersecurity, data science and technology",
  description: "Every article in Secure Signals, including every issue of The In-Between, sorted into Cybersecurity, Data Science and Technology & Insights, and searchable by keyword and tag.",
  path: "/articles/",
});

export default function ArticlesPage() {
  const articles = getArticles();
  const groups = SECTION_IDS.map((id, i) => ({ ...SECTIONS[id], n: String(i + 1).padStart(2, "0"), list: getArticles({ section: id }) }));
  const docs: SearchDoc[] = articles.map((a) => ({
    url: a.url, title: a.title, description: a.description, section: a.section, sectionLabel: SECTIONS[a.section].label,
    tags: a.tags, date: a.date, dateLabel: formatDate(a.date), minutes: a.readingMinutes, text: "",
  }));
  return (
    <>
      <div className="wrap page-head">
        <div className="page-head__top"><span className="kicker">The archive</span><span className="mono">{articles.length} articles</span></div>
        <Headline text="Every *issue,* sorted by section." className="display display-xl" />
        <p className="serif-lede">Pick a section, or search everything at the bottom of the page.</p>
      </div>

      <nav className="section--tight" aria-label="Article sections">
        <div className="wrap grid grid-3">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className={`cat-tile cat-tile--${g.accent}`}>
              <span className="mono">{g.n} · {g.list.length} articles</span>
              <b>{g.label}</b>
              <span className="cat-tile__lede">{g.lede}</span>
            </a>
          ))}
        </div>
      </nav>

      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`section cat-section${i % 2 ? " cat-section--alt" : ""}`} aria-labelledby={`h-${g.id}`}>
          <div className="wrap">
            <div className="section-head">
              <div className="section-head__top"><span className="kicker">Section {g.n} / {g.list.length} articles</span></div>
              <h2 id={`h-${g.id}`} className="display display-m">{g.label}</h2>
              <Link href={`/${g.id}/`} className="section-head__link">Open section →</Link>
            </div>
            <p className="serif-lede" style={{ marginTop: "-1rem", marginBottom: "2rem" }}>{g.lede}</p>
            <div className="grid grid-3">{g.list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="h-search">
        <div className="wrap" style={{ maxWidth: "980px" }}>
          <h2 id="h-search" className="display display-m" style={{ marginBottom: "1.5rem" }}>Search the <em>archive</em></h2>
          <ArticleSearch docs={docs} sections={SECTION_IDS.map((id) => ({ id, label: SECTIONS[id].label }))} tags={getAllTags().map((t) => t.tag)} />
        </div>
      </section>
    </>
  );
}
