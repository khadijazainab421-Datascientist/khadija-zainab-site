import Link from "next/link";
import { Headline } from "@/components/Headline";
import { CertList, SkillGrid } from "@/components/Profile";
import { SocialLinks } from "@/components/Social";
import { getArticles, getProjects, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import timeline from "@/content/timeline.json";

export const metadata = pageMeta({
  title: "About Khadija Zainab: Data Science student in Pakistan",
  description: "Khadija Zainab is a BS Data Science student at Virtual University of Pakistan, working on machine learning, data analytics, Power BI and cybersecurity, and the founder of Vynex.",
  path: "/about/",
  type: "profile",
});

const KIND_COLOR: Record<string, string> = { project: "var(--red)", education: "var(--blue)", work: "var(--ink)" };

export default function AboutPage() {
  const projects = getProjects();
  const n = (slug: string) => projects.find((p) => p.slug === slug);
  return (
    <>
      <div className="wrap page-head">
        <span className="kicker">About / {site.name}</span>
        <Headline text="Somewhere *in-between* data and security." className="display display-xl" />
      </div>

      <section className="section--tight">
        <div className="wrap grid" style={{ gridTemplateColumns: "minmax(0, 1.5fr) minmax(0, 1fr)", alignItems: "start" }}>
          <div className="prose" style={{ maxWidth: "62ch" }}>
            <p style={{ fontSize: "1.35rem", lineHeight: 1.5 }}>
              I&rsquo;m Khadija Zainab, a Data Science student at the <strong>Virtual University of Pakistan</strong>, based in Wah Cantonment. I&rsquo;m interested in two questions that turn out to be closely related: <em>what is this data really saying?</em> and <em>how could this system be misused?</em>
            </p>
            <h2 id="journey">How I got here</h2>
            <p>
              I didn&rsquo;t start in code. My first job was as a <strong>graphic designer</strong> at EdLink Education &amp; Visa Services, and I then spent more than two and a half years as an <strong>educational consultant</strong> at Study Abroad Network. Design taught me to communicate clearly, and consulting taught me to listen to what people actually need. Both show up in how I present data and in the graphics for this publication.
            </p>
            <p>
              In September 2024 I started a <strong>BS in Data Science</strong>. By mid-2026 I was building projects in public: a SQL analysis of nearly 29,000 orders, Python and Power BI sales reports, and machine-learning models for <Link href={n("customer-churn-prediction")?.url || "/projects/"}>customer churn</Link> and <Link href={n("house-price-prediction")?.url || "/projects/"}>house prices</Link>.
            </p>
            <h2 id="security">Why cybersecurity</h2>
            <p>
              Security is where data science feels most urgent to me. A model that flags a <Link href={n("phishing-email-detector")?.url || "/projects/"}>phishing email</Link> or <Link href={n("network-intrusion-detection")?.url || "/projects/"}>attack traffic</Link> protects real people. Working on those projects also taught me how easily a security model can look better than it is: my intrusion detector scored 100%, and working out <Link href="/cybersecurity/when-100-percent-accuracy-is-a-warning-sign/">why that was a warning sign</Link> taught me more than the score did.
            </p>
            <p>
              I&rsquo;ve completed cybersecurity coursework including <em>Introduction to Cybersecurity</em> and the <em>Junior Cybersecurity Analyst Career Path</em>. I also led <Link href="/projects/cybershield/">CyberShield</Link>, a platform that checks website security configuration. I set its scope, safety rules and acceptance criteria, and directed AI coding agents through twelve reviewed work packages.
            </p>
            <h2 id="building">Building, and being honest about it</h2>
            <p>
              On this site every project has a status: completed, in progress, learning exercise or experiment. Where AI tools wrote most of the code under my direction, I say so. I&rsquo;d rather show work you can check than make claims you have to take on trust. I&rsquo;m also the founder of Vynex, a technology and IT services business. This site is my personal space, separate from the company.
            </p>
            <h2 id="now">What I&rsquo;m learning now</h2>
            <ul>{site.currentlyLearning.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>

          <aside style={{ display: "grid", gap: "1.5rem", position: "sticky", top: "6rem" }} aria-label="Profile summary">
            <div className="window">
              <div className="window__bar"><span className="window__dots"><i /><i /><i /></span>profile.json</div>
              <dl className="window__body" style={{ margin: 0, display: "grid", gap: ".8rem", fontFamily: "var(--f-mono)", fontSize: ".85rem" }}>
                {[
                  ["studying", "BS Data Science, Virtual University of Pakistan (2024–2028)"],
                  ["based_in", site.location],
                  ["focus", "Machine learning · Analytics · Cybersecurity"],
                  ["tools", "Python · SQL · Pandas · Scikit-learn · Power BI"],
                  ["projects", `${projects.length} documented`],
                  ["writing", `${getArticles().length} articles`],
                  ["open_to", "Internships · Collaborations"],
                ].map(([k, v]) => (
                  <div key={k}><dt style={{ color: "var(--red-ink)" }}>{k}:</dt><dd style={{ margin: 0 }}>{v}</dd></div>
                ))}
              </dl>
            </div>
            <Link href="/contact/" className="btn btn--ink" style={{ justifySelf: "start" }}>Get in touch</Link>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="timeline">
        <div className="wrap">
          <div className="section-head"><div className="section-head__top"><span className="kicker">Timeline</span></div><h2 id="timeline" className="display display-m">The story so <em>far</em></h2></div>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, borderLeft: "4px solid var(--ink)", marginLeft: ".6rem" }}>
            {timeline.entries.map((e) => (
              <li key={e.title} style={{ position: "relative", padding: "0 0 2rem 2rem" }}>
                <span aria-hidden style={{ position: "absolute", left: "-.85rem", top: ".1rem", width: "1.3rem", height: "1.3rem", borderRadius: "50%", background: KIND_COLOR[e.kind], border: "3px solid var(--ink)" }} />
                <span className="mono" style={{ color: "var(--muted)" }}>{e.when} · {e.kind}</span>
                <h3 style={{ margin: ".2rem 0 .3rem", fontSize: "1.35rem", letterSpacing: "-0.02em" }}>{e.link ? <Link href={e.link}>{e.title}</Link> : e.title}</h3>
                <p className="body-serif" style={{ margin: 0, color: "var(--ink-2)", maxWidth: "60ch" }}>{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="skills" style={{ background: "var(--paper-2)" }} aria-labelledby="h-skills">
        <div className="wrap">
          <div className="section-head"><div className="section-head__top"><span className="kicker">Skills</span></div><h2 id="h-skills" className="display display-m">Toolkit, with <em>evidence</em></h2></div>
          <SkillGrid />
        </div>
      </section>

      <section className="section" aria-labelledby="h-certs">
        <div className="wrap" style={{ display: "grid", gap: "2rem" }}>
          <div className="section-head" style={{ marginBottom: 0 }}><div className="section-head__top"><span className="kicker">Certifications</span></div><h2 id="h-certs" className="display display-m">Credentials</h2></div>
          <CertList />
          <hr className="double-rule" />
          <SocialLinks />
        </div>
      </section>
    </>
  );
}
