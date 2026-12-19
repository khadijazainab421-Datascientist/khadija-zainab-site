import Link from "next/link";
import { Headline } from "@/components/Headline";
import { HeroStage } from "@/components/HeroStage";
import { ArticleCard, ArticleListItem, ProjectCard } from "@/components/Cards";
import { CertList, SkillGrid } from "@/components/Profile";
import { SocialLinks } from "@/components/Social";
import { Icon } from "@/components/icons";
import { certifications, getArticles, getProjects, pad, SECTIONS, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ path: "/" });

function SectionHead({ kicker, title, href, linkLabel, id }: { kicker: string; title: string; href?: string; linkLabel?: string; id: string }) {
  return (
    <div className="section-head">
      <div className="section-head__top"><span className="kicker">{kicker}</span></div>
      <Headline as="h2" text={title} className="display display-m" />
      {href && <Link href={href} className="section-head__link" aria-describedby={id}>{linkLabel} →</Link>}
      <span id={id} className="sr-only">{title.replace(/[*_]/g, "")}</span>
    </div>
  );
}

export default function Home() {
  const projects = getProjects();
  const featuredProjects = projects.filter((p) => p.featured);
  const articles = getArticles();
  // Featured articles lead each section, newest first.
  const byFeatured = (list: ReturnType<typeof getArticles>) => [...list.filter((a) => a.featured), ...list.filter((a) => !a.featured)];
  const cyber = byFeatured(getArticles({ section: "cybersecurity" }));
  const data = byFeatured(getArticles({ section: "data-science" }));
  const latest = articles[0];

  const ticker = [...SECTIONS.cybersecurity.topics, ...SECTIONS["data-science"].topics, ...SECTIONS.technology.topics];

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <span className="kicker reveal">
              <span>{site.name}</span><span className="sep">/</span><span>Personal edition</span>
              {latest && (<><span className="sep">/</span><span style={{ color: "var(--red-ink)" }}>Issue {pad(latest.issue)} out now</span></>)}
            </span>
            <Headline text={site.headline} className="display display-xl reveal reveal-2" />
            <p className="serif-lede reveal reveal-3">{site.intro}</p>
            <div className="hero__actions reveal reveal-3">
              <Link href="/projects/" className="btn btn--ink">See what I&rsquo;ve built <Icon.arrow /></Link>
              <Link href="/the-in-between/" className="btn">Read The In-Between</Link>
            </div>
            <div className="hero__meta mono">
              <span>BS Data Science · Virtual University of Pakistan</span>
              <span>{site.location}</span>
            </div>
          </div>
          <HeroStage />
        </div>
      </section>

      <div className="ticker" aria-hidden>
        <div className="ticker__track">{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>

      <section className="section--tight">
        <div className="wrap grid grid-4">
          <div className="stat"><b>{projects.length}</b><span>projects documented, from first exercises to a 2,000-test platform</span></div>
          <div className="stat"><b>{articles.length}</b><span>articles across security, data and technology</span></div>
          <div className="stat"><b>{certifications.length}</b><span>courses and certifications in security, data and programming</span></div>
          <div className="stat"><b>82,486</b><span>emails analysed by my phishing classifier</span></div>
        </div>
      </section>

      <section className="section" aria-labelledby="h-projects">
        <div className="wrap">
          <SectionHead id="h-projects" kicker="Selected work" title="Things I've *built.*" href="/projects/" linkLabel="All projects" />
          <div className="grid grid-3">
            {featuredProjects.map((p, i) => <ProjectCard key={p.slug} p={p} wide={i === 0} />)}
          </div>
        </div>
      </section>

      <section className="section section--ink" aria-labelledby="h-cyber">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head__top"><span className="kicker">Section 01 / {SECTIONS.cybersecurity.label}</span></div>
            <h2 id="h-cyber" className="display display-m">Stay one click <em>ahead.</em></h2>
            <Link href="/cybersecurity/" className="section-head__link">All cybersecurity →</Link>
          </div>
          <div className="grid grid-2" style={{ alignItems: "start" }}>
            {cyber[0] && <ArticleCard a={cyber[0]} variant="lead" />}
            <div style={{ display: "grid", gap: "1.6rem" }}>
              {cyber.slice(1, 4).map((a) => <ArticleCard key={a.slug} a={a} variant="row" />)}
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="h-data">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head__top"><span className="kicker">Section 02 / {SECTIONS["data-science"].label}</span></div>
            <h2 id="h-data" className="display display-m">Data, <em className="plain">cleaned</em> and <strong>explained.</strong></h2>
            <Link href="/data-science/" className="section-head__link">All data science →</Link>
          </div>
          <div className="grid grid-3">
            {data.slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="h-latest">
        <div className="wrap grid" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
          <SectionHead id="h-latest" kicker="Latest publications" title="Fresh off the *press.*" href="/articles/" linkLabel="Archive & search" />
          <div>{articles.slice(0, 6).map((a) => <ArticleListItem key={a.slug} a={a} />)}</div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper-2)" }} aria-labelledby="h-skills">
        <div className="wrap">
          <SectionHead id="h-skills" kicker="Toolkit" title="Skills, with the *receipts.*" href="/about/#skills" linkLabel="Full profile" />
          <p className="serif-lede" style={{ marginTop: "-1rem", marginBottom: "2rem" }}>Each skill links to the projects where I&rsquo;ve used it.</p>
          <SkillGrid />
        </div>
      </section>

      <section className="section" aria-labelledby="h-certs">
        <div className="wrap" style={{ display: "grid", gap: "2rem" }}>
          <SectionHead id="h-certs" kicker="Certifications" title="Credentials" href="/certifications/" linkLabel="All courses & certifications" />
          <CertList only="featured" />
          <div className="rule-of-thumb">
            <span className="mono">Rule of thumb</span>
            <p>Never log in from a link. Type the address yourself.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="h-connect">
        <div className="wrap" style={{ display: "grid", gap: "1.4rem" }}>
          <hr className="double-rule" />
          <h2 id="h-connect" className="display display-m">Let&rsquo;s <em>connect.</em></h2>
          <p className="serif-lede">{site.openTo}</p>
          <SocialLinks />
        </div>
      </section>
    </>
  );
}
