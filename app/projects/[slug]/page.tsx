import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard, ProjectCard, StatusTag } from "@/components/Cards";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCharts } from "@/components/ProjectCharts";
import { Motif } from "@/components/visuals";
import { getArticles, getProject, getProjects, PROJECT_CATEGORIES, PROJECT_STATUS, site, SITE_URL } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const p = await getProject((await params).slug);
  if (!p) return {};
  return pageMeta({ title: `${p.title}: ${PROJECT_CATEGORIES[p.category]} project`, description: p.summary, path: p.url, image: `/og/project-${p.slug}.png` });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const p = await getProject((await params).slug);
  if (!p) notFound();
  const all = getProjects();
  const next = all[(all.findIndex((x) => x.slug === p.slug) + 1) % all.length];
  const articles = getArticles().filter((a) => a.relatedProject === p.slug);
  const charts = ProjectCharts({ slug: p.slug });

  return (
    <article>
      <div className="wrap">
        <div className="proj-hero">
          <div style={{ display: "grid", gap: "1.1rem" }}>
            <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/projects/">Projects</Link> / <span aria-current="page">{p.title}</span></nav>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
              <span className="kicker">{p.categories.map((c) => PROJECT_CATEGORIES[c]).join(" · ")}</span>
              <StatusTag status={p.status} />
            </div>
            <h1 className="display display-l">{p.title}</h1>
            <p className="serif-lede">{p.summary}</p>
            <div className="hero__actions">
              {p.repo && <a className="btn btn--ink" href={p.repo} target="_blank" rel="noopener noreferrer"><Icon.github /> View repository</a>}
              {p.repo2 && <a className="btn" href={p.repo2} target="_blank" rel="noopener noreferrer">Build B repository</a>}
              {p.demo && <a className="btn btn--blue" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo <Icon.arrow /></a>}
            </div>
          </div>
          <div className="proj-visual"><Motif motif={p.visual} /></div>
        </div>

        <dl className="facts">
          <div><dt>Status</dt><dd>{PROJECT_STATUS[p.status]}</dd></div>
          <div><dt>My role</dt><dd>{p.role}</dd></div>
          <div><dt>Year</dt><dd>{p.year}</dd></div>
          <div style={{ gridColumn: "span 2" }}><dt>Stack</dt><dd>{p.stack.join(" · ")}</dd></div>
        </dl>
        {p.statusNote && <p className="note-box" style={{ marginTop: "1.2rem" }}>{p.statusNote}</p>}
      </div>

      {p.metrics.length > 0 && (
        <section className="section--tight">
          <div className="wrap grid grid-4">
            {p.metrics.map((m) => <div key={m.label} className="stat"><b>{m.value}</b><span>{m.label}{m.note ? `: ${m.note}` : ""}</span></div>)}
          </div>
        </section>
      )}

      <section className="section--tight">
        <div className="wrap grid grid-2" style={{ alignItems: "start" }}>
          <div style={{ display: "grid", gap: "1rem" }}>
            <span className="kicker kicker--red">01 / The problem</span>
            <p className="body-serif" style={{ fontSize: "1.25rem", lineHeight: 1.5, margin: 0 }}>{p.problem}</p>
            <span className="kicker kicker--blue" style={{ marginTop: "1rem" }}>02 / My contribution</span>
            <p className="body-serif" style={{ fontSize: "1.1rem", lineHeight: 1.55, margin: 0 }}>{p.contribution}</p>
          </div>
          <div>
            <span className="kicker">03 / What it does</span>
            <ul className="feature-list" style={{ marginTop: ".8rem" }}>
              {p.features.map((f, i) => <li key={i}><span>{String(i + 1).padStart(2, "0")}</span>{f}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {charts && (
        <section className="section--tight">
          <div className="wrap" style={{ display: "grid", gap: "1.2rem" }}>
            <span className="kicker">04 / The data, reproduced</span>
            <p className="body-serif" style={{ margin: 0, color: "var(--ink-2)", fontStyle: "italic" }}>These charts come from re-running the repository&rsquo;s own code on its own data.</p>
            {charts}
          </div>
        </section>
      )}

      {p.images.length > 0 && (
        <section className="section--tight">
          <div className="wrap" style={{ display: "grid", gap: "1.2rem" }}>
            <span className="kicker">Screenshots</span>
            <div className={`grid ${p.images.length > 1 ? "grid-2" : ""}`}>
              {p.images.map((img) => (
                <figure key={img.src} style={{ margin: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} loading="lazy" style={{ width: "100%", height: "auto", border: "3px solid var(--ink)", boxShadow: "var(--shadow-sm)", background: "var(--card)" }} />
                  {img.caption && <figcaption className="mono" style={{ marginTop: ".7rem", color: "var(--muted)", fontSize: ".72rem" }}>{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section--tight">
        <div className="wrap"><div className="prose" style={{ maxWidth: "76ch" }} dangerouslySetInnerHTML={{ __html: p.html }} /></div>
      </section>

      {articles.length > 0 && (
        <section className="section" style={{ background: "var(--paper-2)" }}>
          <div className="wrap">
            <div className="section-head"><div className="section-head__top"><span className="kicker">Written about this project</span></div><h2 className="display display-m">From the <em>publication</em></h2></div>
            <div className="grid grid-3">{articles.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: "1rem" }}>
          <span className="kicker">Next project</span>
          <ProjectCard p={next} wide />
        </div>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": p.repo ? "SoftwareSourceCode" : "CreativeWork",
        name: p.title,
        description: p.summary,
        url: `${SITE_URL}${p.url}`,
        ...(p.repo ? { codeRepository: p.repo } : {}),
        programmingLanguage: p.stack.slice(0, 3),
        keywords: p.stack.join(", "),
        creativeWorkStatus: PROJECT_STATUS[p.status],
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: site.name },
      }} />
    </article>
  );
}
