import Link from "next/link";
import { AboutNav, Chapter, ChapterNav, Portrait } from "@/components/about/AboutParts";
import { StoreArt, VynexHeroArt } from "@/components/about/art";
import { Headline } from "@/components/Headline";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { founder, vynex } from "@/lib/about";
import { formatDate, site, SITE_URL } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "What is Vynex? The hosting company founded by Khadija Zainab",
  description:
    "Vynex is a hosting and cloud infrastructure company founded in 2023 in Wah Cantt, Pakistan: VPS and Windows RDP servers, e-commerce hosting and support from a team based in Pakistan.",
  path: "/about/vynex/",
});

const CHAPTERS = [
  { id: "what", label: "What Vynex is" },
  { id: "why", label: "Why it exists" },
  { id: "vision", label: "Vision & mission" },
  { id: "services", label: "VPS & RDP" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "approach", label: "Infrastructure & support" },
  { id: "philosophy", label: "Philosophy" },
  { id: "future", label: "What's next" },
];

export default function VynexPage() {
  const v = vynex;
  return (
    <>
      <AboutNav current="/about/vynex/" />

      <header className="wrap split-hero">
        <div className="split-hero__copy">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/about/">About</Link> / <span aria-current="page">What is Vynex?</span></nav>
          <span className="kicker kicker--red">The company / Founded 2023</span>
          <Headline text="What is *Vynex?*" className="display display-xl" />
          <p className="serif-lede">{v.lede}</p>
          <div className="hero__actions">
            <a className="btn btn--ink" href={v.source.url} target="_blank" rel="noopener noreferrer">Visit vynex.pk <Icon.arrow /></a>
            <Link className="btn" href="/about/founder/">Meet the founder</Link>
          </div>
        </div>
        <div className="art-frame"><VynexHeroArt /></div>
      </header>

      <div className="wrap">
        <dl className="facts">
          {v.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      </div>

      <ChapterNav items={CHAPTERS} label="Sections of this page" />

      {/* 01 What Vynex is */}
      <section className="section" aria-labelledby="what">
        <div className="wrap">
          <Chapter id="what" n={1} kicker="What Vynex is" title="Servers you *control,* support you can *reach.*" />
          <div className="grid grid-2" style={{ alignItems: "start" }}>
            <div className="prose">{v.what.map((p) => <p key={p}>{p}</p>)}</div>
            <ul className="service-map" aria-label="What Vynex offers">
              {[["VPS", "Linux & Windows", "blue"], ["RDP", "Windows desktops", "red"], ["Dedicated", "Whole servers", "ink"], ["Colocation", "Your hardware", "card"], ["Email", "Business mailboxes", "card"], ["SSL", "Certificates", "card"]].map(([t, s, c]) => (
                <li key={t} className={`service-map__item service-map__item--${c}`}><b>{t}</b><span>{s}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 02 Why */}
      <section className="section section--ink" aria-labelledby="why">
        <div className="wrap">
          <Chapter id="why" n={2} kicker="Why Vynex was established" title="Premium hosting, *from Pakistan.*" />
          <div className="grid grid-2" style={{ alignItems: "center" }}>
            <p className="body-serif why-text">{v.why.text}</p>
            <blockquote className="pull-quote">
              <p>&ldquo;{v.why.quote}&rdquo;</p>
              <footer className="mono">{v.why.quoteSource}</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 03 Vision & mission */}
      <section className="section" aria-labelledby="vision">
        <div className="wrap">
          <Chapter id="vision" n={3} kicker="Vision & mission" title="Where Vynex is *going.*" intro="In Vynex's own words, from vynex.pk." />
          <div className="grid grid-3 vm">
            {[["Vision", v.vision, "blue"], ["Mission", v.mission, "red"], ["Promise", v.promise, "ink"]].map(([t, text, c], i) => (
              <article key={t} className={`vm__card vm__card--${c}`}>
                <span className="mono">{String(i + 1).padStart(2, "0")} / {t}</span>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 Services */}
      <section className="section" style={{ background: "var(--paper-2)" }} aria-labelledby="services">
        <div className="wrap">
          <Chapter id="services" n={4} kicker="VPS & RDP" title="Two ways to *rent a server.*" intro={<>New to the terms? My article <Link href="/technology/vps-containers-serverless-explained/">VPS, containers or serverless?</Link> explains what you manage at each layer.</>} />
          <div className="grid grid-2">
            {v.services.map((s, i) => (
              <article key={s.id} className="service">
                <div className="service__head">
                  <span className={`service__badge service__badge--${i ? "red" : "blue"}`}>{s.id.toUpperCase()}</span>
                  <div><h3>{s.name}</h3><span className="mono">{s.tag}</span></div>
                </div>
                <p className="body-serif">{s.summary}</p>
                <ul className="feature-list">{s.points.map((p, k) => <li key={p}><span>{String(k + 1).padStart(2, "0")}</span>{p}</li>)}</ul>
                <a className="section-head__link" href={s.url} target="_blank" rel="noopener noreferrer">{s.name} on vynex.pk →</a>
              </article>
            ))}
          </div>
          <div className="board" aria-label="Server locations listed on vynex.pk">
            <div className="board__head mono"><span>Server locations</span><span>{v.tagline}</span></div>
            <ul>{v.locations.map((l) => <li key={l}><span className="board__dot" aria-hidden />{l}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 05 E-commerce */}
      <section className="section" aria-labelledby="ecommerce">
        <div className="wrap">
          <Chapter id="ecommerce" n={5} kicker="E-commerce focus" title="Built for *online stores.*" tone="red" />
          <div className="split-hero" style={{ paddingTop: 0 }}>
            <div className="split-hero__copy">
              <p className="serif-lede">{v.ecommerce.summary}</p>
              <div>
                <span className="kicker">Store platforms</span>
                <div className="chips" style={{ marginTop: ".6rem" }}>{v.ecommerce.platforms.map((p) => <span key={p} className="chip chip--ink">{p}</span>)}</div>
              </div>
              <div>
                <span className="kicker">Payment gateways Vynex helps connect</span>
                <div className="chips" style={{ marginTop: ".6rem" }}>{v.ecommerce.payments.map((p, i) => <span key={p} className={`chip ${i < 2 ? "chip--red" : ""}`}>{p}</span>)}</div>
              </div>
            </div>
            <div className="art-frame"><StoreArt /></div>
          </div>
          <div className="grid grid-4">
            {v.ecommerce.points.map((p, i) => (
              <div key={p.title} className="stat"><b style={{ fontSize: "1.25rem", letterSpacing: "-0.02em" }}><span className="mono" style={{ color: "var(--red-ink)", marginRight: ".4rem" }}>{String(i + 1).padStart(2, "0")}</span>{p.title}</b><span>{p.text}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Approach */}
      <section className="section" style={{ background: "var(--paper-2)" }} aria-labelledby="approach">
        <div className="wrap">
          <Chapter id="approach" n={6} kicker="Infrastructure & customer support" title="From *conversation* to server." intro={v.approach.summary} />
          <ol className="flow-steps">
            {v.approach.steps.map((s) => <li key={s.title}><b>{s.title}</b><span>{s.text}</span></li>)}
          </ol>
          <div className="grid grid-4" style={{ marginTop: "2.5rem" }}>
            {v.approach.principles.map((p) => (
              <div key={p.title} className="principle"><h3>{p.title}</h3><p className="body-serif">{p.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Philosophy */}
      <section className="section" aria-labelledby="philosophy">
        <div className="wrap">
          <Chapter id="philosophy" n={7} kicker="Business philosophy" title="Six values, *one promise.*" />
          <ol className="values">
            {v.values.map((x, i) => (
              <li key={x.title}><span className="values__n">{String(i + 1).padStart(2, "0")}</span><h3>{x.title}</h3><p className="body-serif">{x.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* 08 Future */}
      <section className="section section--ink" aria-labelledby="future">
        <div className="wrap">
          <Chapter id="future" n={8} kicker="Future vision & growth" title="The next *chapters.*" />
          <div className="grid grid-2" style={{ alignItems: "start" }}>
            <p className="body-serif why-text">{v.future.text}</p>
            {v.future.plans.length > 0 && (
              <ol className="flow-steps flow-steps--dark">{v.future.plans.map((p) => <li key={p.title}><b>{p.title}</b><span>{p.text}</span></li>)}</ol>
            )}
          </div>
        </div>
      </section>

      {/* The founder connection */}
      <section className="section" aria-labelledby="founder-link">
        <div className="wrap connection">
          <Portrait photo={founder.photo} name={founder.name} size="sm" />
          <div style={{ display: "grid", gap: "1rem" }}>
            <span className="kicker kicker--blue">The founder</span>
            <h2 id="founder-link" className="display display-m">A data scientist who <em>runs servers.</em></h2>
            <p className="body-serif" style={{ fontSize: "1.15rem", margin: 0 }}>{v.connection}</p>
            <div className="hero__actions">
              <Link className="btn btn--ink" href="/about/founder/">About the founder <Icon.arrow /></Link>
            </div>
          </div>
        </div>
        <p className="wrap mono source-note">
          Company details on this page come from <a href={v.source.url} target="_blank" rel="noopener noreferrer">{v.source.label}</a>, reviewed {formatDate(v.source.reviewed)}. This personal site is separate from the company.
        </p>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "What is Vynex?",
        url: `${SITE_URL}/about/vynex/`,
        mainEntity: {
          "@type": "Organization",
          name: "Vynex",
          url: v.source.url,
          foundingDate: "2023",
          address: { "@type": "PostalAddress", addressLocality: "Wah Cantt", addressCountry: "PK" },
          founder: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: site.name },
        },
      }} />
    </>
  );
}
