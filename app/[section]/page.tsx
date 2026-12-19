import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard, ArticleListItem } from "@/components/Cards";
import { Headline } from "@/components/Headline";
import { getArticles, getProjects, SECTION_IDS, SECTIONS, type SectionId } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { ProjectCard } from "@/components/Cards";

export const dynamicParams = false;
export function generateStaticParams() {
  return SECTION_IDS.map((section) => ({ section }));
}

const HEADLINES: Record<SectionId, string> = {
  cybersecurity: "Stay one click *ahead.*",
  "data-science": "Data, _cleaned_ and **explained.**",
  technology: "How things *actually* work.",
};
const PROJECT_CAT: Record<SectionId, "cybersecurity" | "data-science" | "ai"> = {
  cybersecurity: "cybersecurity", "data-science": "data-science", technology: "ai",
};

export async function generateMetadata({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const s = SECTIONS[section as SectionId];
  if (!s) return {};
  return pageMeta({
    title: `${s.label}: articles, guides and explainers`,
    description: `${s.lede} ${s.topics.join(", ")}. Written by Khadija Zainab.`,
    path: `/${section}/`,
  });
}

export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  if (!SECTION_IDS.includes(section as SectionId)) notFound();
  const id = section as SectionId;
  const s = SECTIONS[id];
  const articles = getArticles({ section: id });
  const lead = articles.find((a) => a.featured) || articles[0];
  const rest = articles.filter((a) => a !== lead);
  const projects = getProjects({ category: PROJECT_CAT[id] }).slice(0, 3);
  const n = SECTION_IDS.indexOf(id) + 1;

  return (
    <>
      <div className="wrap page-head">
        <div className="page-head__top">
          <span className={`kicker ${s.accent === "red" ? "kicker--red" : s.accent === "blue" ? "kicker--blue" : ""}`}>Section 0{n} / {s.label}</span>
          <span className="mono">{articles.length} articles</span>
        </div>
        <Headline text={HEADLINES[id]} className="display display-xl" />
        <p className="serif-lede">{s.lede}</p>
        <div className="chips" aria-label="Topics covered">{s.topics.map((t) => <span key={t} className="chip">{t}</span>)}</div>
      </div>
      <div className="wrap"><hr className="double-rule" /></div>
      <section className="section--tight">
        <div className="wrap" style={{ display: "grid", gap: "3rem" }}>
          {lead && <ArticleCard a={lead} variant="lead" headingLevel={2} />}
          {rest.length > 0 && <div className="grid grid-3">{rest.map((a) => <ArticleCard key={a.slug} a={a} headingLevel={2} />)}</div>}
          {articles.length === 0 && <p className="empty">The first article in this section is on its way.</p>}
        </div>
      </section>
      {projects.length > 0 && (
        <section className="section" style={{ background: "var(--paper-2)" }}>
          <div className="wrap">
            <div className="section-head">
              <div className="section-head__top"><span className="kicker">Related projects</span></div>
              <h2 className="display display-m">From the <em>workbench</em></h2>
              <Link href="/projects/" className="section-head__link">All projects →</Link>
            </div>
            <div className="grid grid-3">{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="wrap">
          <div className="section-head"><div className="section-head__top"><span className="kicker">Everything in {s.label}</span></div></div>
          {articles.map((a) => <ArticleListItem key={a.slug} a={a} />)}
        </div>
      </section>
    </>
  );
}
