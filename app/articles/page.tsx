import { ArticleCard } from "@/components/Cards";
import { ArticleSearch, type SearchDoc } from "@/components/ArticleSearch";
import { Headline } from "@/components/Headline";
import { formatDate, getAllTags, getArticles, SECTION_IDS, SECTIONS } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Articles: cybersecurity, data science and technology",
  description: "Every article in Secure Signals, including every issue of The In-Between,, searchable by keyword, section and tag: phishing, intrusion detection, pandas, SQL, machine learning, AI and cloud.",
  path: "/articles/",
});

export default function ArticlesPage() {
  const articles = getArticles();
  const featured = articles.filter((a) => a.featured).slice(0, 3);
  const docs: SearchDoc[] = articles.map((a) => ({
    url: a.url, title: a.title, description: a.description, section: a.section, sectionLabel: SECTIONS[a.section].label,
    tags: a.tags, date: a.date, dateLabel: formatDate(a.date), minutes: a.readingMinutes, text: "",
  }));
  return (
    <>
      <div className="wrap page-head">
        <div className="page-head__top"><span className="kicker">The archive</span><span className="mono">{articles.length} articles</span></div>
        <Headline text="Every *issue,* in one place." className="display display-xl" />
        <p className="serif-lede">Search by keyword, or filter by section and tag.</p>
      </div>
      <section className="section--tight">
        <div className="wrap" style={{ display: "grid", gap: "1.2rem" }}>
          <span className="kicker">Featured</span>
          <div className="grid grid-3">{featured.map((a) => <ArticleCard key={a.slug} a={a} headingLevel={2} />)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: "980px" }}>
          <h2 className="display display-m" style={{ marginBottom: "1.5rem" }}>Search the <em>archive</em></h2>
          <ArticleSearch docs={docs} sections={SECTION_IDS.map((id) => ({ id, label: SECTIONS[id].label }))} tags={getAllTags().map((t) => t.tag)} />
        </div>
      </section>
    </>
  );
}
