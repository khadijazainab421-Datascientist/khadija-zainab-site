import Link from "next/link";
import { AboutNav, Chapter, ChapterNav, Portrait } from "@/components/about/AboutParts";
import { BookCover, EmptyShelf } from "@/components/about/art";
import { Headline } from "@/components/Headline";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { CertList, SkillGrid } from "@/components/Profile";
import { SocialLinks } from "@/components/Social";
import timeline from "@/content/timeline.json";
import { books, dateRange, events, founder, hobbies, monthYear, organisations, places, programmeProgress, type HobbyIcon } from "@/lib/about";
import { courses, credentials, getArticles, getProjects, site, SITE_URL } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About the Founder: Khadija Zainab, founder of Vynex",
  description:
    "Khadija Zainab is a Data Science student, technology enthusiast and the founder of Vynex: her studies, skills, projects, leadership and community work, books, courses, events and travels.",
  path: "/about/founder/",
  type: "profile",
});

const CHAPTERS = [
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "community", label: "Leadership & community" },
  { id: "books", label: "Books" },
  { id: "interests", label: "Interests" },
  { id: "learning", label: "Courses & certifications" },
  { id: "events", label: "Events & places" },
  { id: "connect", label: "Connect" },
];

const KIND_COLOR: Record<string, string> = { project: "var(--red)", education: "var(--blue)", work: "var(--ink)", venture: "var(--paper)", community: "var(--blue-soft)" };
const GROUP_LABEL = { data: "Data", security: "Security", technology: "Technology & delivery" } as const;
const HOBBY_GLYPH: Record<HobbyIcon, string> = { book: "¶", code: "</>", map: "◎", people: "◉◉", camera: "▣", pen: "✎", music: "♪", globe: "◍", spark: "✦" };

export default function FounderPage() {
  const f = founder;
  const projects = getProjects();
  const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
  const n = (slug: string) => bySlug[slug];
  const degree = f.education[0];
  const progress = degree ? programmeProgress(degree.start, degree.end) : null;
  const practice = f.skillMap.filter((s) => s.level === "practice");
  const learning = f.skillMap.filter((s) => s.level === "learning");
  const groups = Object.keys(GROUP_LABEL) as (keyof typeof GROUP_LABEL)[];

  return (
    <>
      <AboutNav current="/about/founder/" />

      {/* Founder introduction */}
      <header className="wrap split-hero founder-hero">
        <div className="split-hero__copy">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/about/">About</Link> / <span aria-current="page">About the Founder</span></nav>
          <span className="kicker kicker--blue">About the Founder</span>
          <h1 className="display display-xl founder-hero__name">{f.name}</h1>
          <Headline as="p" text={f.headline} className="display display-s founder-hero__line" />
          <p className="serif-lede">{f.intro}</p>
          <dl className="founder-hero__ids">
            <div><dt className="mono">Founder of</dt><dd><Link href="/about/vynex/">Vynex</Link></dd></div>
            <div><dt className="mono">Studying</dt><dd>{f.academic}</dd></div>
            <div><dt className="mono">Based in</dt><dd>{site.location}</dd></div>
          </dl>
          <div className="chips">{f.interests.map((x, i) => <span key={x} className={`chip ${["chip--blue", "chip--red", "chip--ink"][i % 3]}`}>{x}</span>)}</div>
        </div>
        <div className="founder-hero__portrait">
          <Portrait photo={f.photo} name={f.name} />
          <span className="stage__tag stage__tag--a" aria-hidden>Founder · Vynex</span>
          <span className="stage__tag stage__tag--b" aria-hidden>Data science</span>
        </div>
      </header>

      <ChapterNav items={CHAPTERS} label="Chapters of this page" />

      {/* 01 Education */}
      <section className="section" aria-labelledby="education">
        <div className="wrap">
          <Chapter id="education" n={1} kicker="Education & academic journey" title="Studying the *science* of data." />
          <div className="grid edu">
            {f.education.map((e) => {
              const pr = programmeProgress(e.start, e.end);
              return (
                <article key={e.degree} className="edu__card">
                  <span className="mono">{monthYear(e.start)} – {monthYear(e.end)} · {e.status}</span>
                  <h3>{e.degree}</h3>
                  <p className="body-serif">{e.institution}</p>
                  <div className="edu__bar" role="img" aria-label={`About ${Math.round(pr.pct * 100)}% of the programme's time elapsed`}>
                    <span style={{ width: `${Math.round(pr.pct * 100)}%` }} />
                    {Array.from({ length: pr.years - 1 }, (_, k) => <i key={k} style={{ left: `${((k + 1) / pr.years) * 100}%` }} />)}
                  </div>
                  <div className="edu__years mono">{Array.from({ length: pr.years }, (_, k) => <span key={k} data-on={k + 1 <= pr.year}>Year {k + 1}</span>)}</div>
                  {e.note && <p className="edu__note">{e.note}</p>}
                </article>
              );
            })}
            {f.achievements.length > 0 && (
              <article className="edu__card">
                <span className="mono">Achievements &amp; recognition</span>
                <ul className="honours">
                  {f.achievements.map((a) => (
                    <li key={a.title}>
                      {a.kind && <span className={`honours__kind honours__kind--${a.kind.toLowerCase()}`}>{a.kind}</span>}
                      <b>{a.title}</b>
                      {a.detail && <span className="honours__detail">{a.detail}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>
          <h3 className="display display-s" style={{ margin: "3rem 0 1.2rem" }}>Areas I&rsquo;m <em>exploring</em></h3>
          <div className="grid grid-4">
            {f.exploring.map((x, i) => {
              const ev = x.evidence.filter((s) => bySlug[s]);
              return (
                <article key={x.area} className="explore">
                  <span className="explore__n">{String(i + 1).padStart(2, "0")}</span>
                  <h4>{x.area}</h4>
                  <p className="body-serif">{x.detail}</p>
                  {ev.length > 0 && <p className="mono explore__ev">{ev.map((s, k) => <span key={s}>{k > 0 && " · "}<Link href={bySlug[s].url}>{bySlug[s].title}</Link></span>)}</p>}
                </article>
              );
            })}
          </div>
          {progress && <p className="mono" style={{ marginTop: "1.5rem", color: "var(--muted)" }}>Currently in year {progress.year} of {progress.years}.</p>}
        </div>
      </section>

      {/* 02 Skills */}
      <section className="section" style={{ background: "var(--paper-2)" }} aria-labelledby="skills">
        <div className="wrap">
          <Chapter id="skills" n={2} kicker="Skills & technical interests" title="What I *practise,* what I'm _learning._" intro={<>Solid tags are skills I&rsquo;ve used in published projects. Dashed tags are areas I&rsquo;m studying through courses and haven&rsquo;t yet shown in a project.</>} />
          <div className="skillmap" role="table" aria-label="Skills by area: in practice and learning">
            <div className="skillmap__row skillmap__row--head" role="row">
              <span role="columnheader" className="mono">Area</span>
              <span role="columnheader" className="mono">In practice · {practice.length}</span>
              <span role="columnheader" className="mono">Learning · {learning.length}</span>
            </div>
            {groups.map((g) => (
              <div key={g} className="skillmap__row" role="row">
                <span role="rowheader" className="skillmap__area">{GROUP_LABEL[g]}</span>
                <div role="cell" className="chips">
                  {practice.filter((s) => s.group === g).map((s) => {
                    const ev = (s.evidence || []).filter((e) => bySlug[e]);
                    return <span key={s.name} className="chip chip--ink" title={ev.length ? `Used in: ${ev.map((e) => bySlug[e].title).join(", ")}` : undefined}>{s.name}{ev.length > 0 && <small> ·{ev.length}</small>}</span>;
                  })}
                </div>
                <div role="cell" className="chips">
                  {learning.filter((s) => s.group === g).map((s) => <span key={s.name} className="chip chip--learning" title={s.note}>{s.name}</span>)}
                </div>
              </div>
            ))}
          </div>
          <h3 className="display display-s" style={{ margin: "3rem 0 1.2rem" }}>The full toolkit, with <em>evidence</em></h3>
          <SkillGrid />
        </div>
      </section>

      {/* 03 Journey */}
      <section className="section" aria-labelledby="journey">
        <div className="wrap">
          <Chapter id="journey" n={3} kicker="Professional & entrepreneurial journey" title="Design, consulting, data, *a company.*" />
          <div className="grid" style={{ gridTemplateColumns: "minmax(0, 1.5fr) minmax(0, 1fr)", alignItems: "start" }}>
            <div className="prose" style={{ maxWidth: "62ch" }}>
              <h3 id="how-i-got-here">How I got here</h3>
              <p>
                I didn&rsquo;t start in code. My first job was as a <strong>graphic designer</strong> at EdLink Education &amp; Visa Services, and I then spent more than two and a half years as an <strong>educational consultant</strong> at Study Abroad Network. Design taught me to communicate clearly, and consulting taught me to listen to what people actually need. Both show up in how I present data and in the graphics for this publication.
              </p>
              <p>
                In September 2024 I started a <strong>BS in Data Science</strong>. By mid-2026 I was building projects in public: a SQL analysis of nearly 29,000 orders, Python and Power BI sales reports, and machine-learning models for <Link href={n("customer-churn-prediction")?.url || "/projects/"}>customer churn</Link> and <Link href={n("house-price-prediction")?.url || "/projects/"}>house prices</Link>.
              </p>
              <h3 id="founding-vynex">Founding Vynex</h3>
              <p>{f.journey.why} Read the company&rsquo;s story in <Link href="/about/vynex/">What is Vynex?</Link></p>
              {f.journey.balance && <><h3 id="balance">Studying while building a business</h3><p>{f.journey.balance}</p></>}
              {f.journey.challenges && <><h3 id="challenges">What it&rsquo;s taught me</h3><p>{f.journey.challenges}</p></>}
              <h3 id="why-security">Why cybersecurity</h3>
              <p>
                Security is where data science feels most urgent to me. A model that flags a <Link href={n("phishing-email-detector")?.url || "/projects/"}>phishing email</Link> or <Link href={n("network-intrusion-detection")?.url || "/projects/"}>attack traffic</Link> protects real people. Working on those projects also taught me how easily a security model can look better than it is: my intrusion detector scored 100%, and working out <Link href="/cybersecurity/when-100-percent-accuracy-is-a-warning-sign/">why that was a warning sign</Link> taught me more than the score did.
              </p>
              <p>
                I&rsquo;ve completed cybersecurity coursework including <em>Introduction to Cybersecurity</em> and the <em>Junior Cybersecurity Analyst Career Path</em>. I also led <Link href="/projects/cybershield/">CyberShield</Link>, a platform that checks website security configuration. I set its scope, safety rules and acceptance criteria, and directed AI coding agents through twelve reviewed work packages.
              </p>
              <h3 id="building">Building, and being honest about it</h3>
              <p>
                On this site every project has a status: completed, in progress, learning exercise or experiment. Where AI tools wrote most of the code under my direction, I say so. I&rsquo;d rather show work you can check than make claims you have to take on trust.
                {f.journey.building && <> {f.journey.building}</>}
              </p>
              <h3 id="now">What I&rsquo;m learning now</h3>
              <ul>{site.currentlyLearning.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
            <aside className="aside-sticky" aria-label="Profile summary">
              <div className="window">
                <div className="window__bar"><span className="window__dots"><i /><i /><i /></span>profile.json</div>
                <dl className="window__body" style={{ margin: 0, display: "grid", gap: ".8rem", fontFamily: "var(--f-mono)", fontSize: ".85rem" }}>
                  {[
                    ["founder_of", "Vynex (2023)"],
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
            </aside>
          </div>

          <h3 className="display display-s" style={{ margin: "3.5rem 0 1.5rem" }}>The story so <em>far</em></h3>
          <ol className="timeline">
            {timeline.entries.map((e) => (
              <li key={e.title}>
                <span aria-hidden className="timeline__dot" style={{ background: KIND_COLOR[e.kind] || "var(--ink)" }} />
                <span className="mono" style={{ color: "var(--muted)" }}>{e.when} · {e.kind}</span>
                <h4>{e.link ? <Link href={e.link}>{e.title}</Link> : e.title}</h4>
                <p className="body-serif">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 Leadership & community */}
      <section className="section section--ink" aria-labelledby="community">
        <div className="wrap">
          <Chapter id="community" n={4} kicker="Leadership, memberships & community" title="Showing up for the *community.*" />
          <div className="grid grid-3">
            {organisations.map((o) => (
              <article key={o.name} className={`org org--${o.accent}`}>
                <div className="org__head">
                  <span className="org__mono" aria-hidden>{o.short}</span>
                  <div><h3>{o.name}</h3><span className="mono">{o.kind}</span></div>
                </div>
                <p className="org__membership">{o.membership}{o.since ? ` · since ${o.since}` : ""}</p>
                {o.role && <p className="org__role"><b>Role:</b> {o.role}</p>}
                <ul>{o.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                {o.description && <p className="body-serif">{o.description}</p>}
                {o.url && <a className="section-head__link" href={o.url} target="_blank" rel="noopener noreferrer">Website →</a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 Books */}
      <section className="section" aria-labelledby="books">
        <div className="wrap">
          <Chapter id="books" n={5} kicker="Reading journey" title="Books That *Shaped* My Thinking" />
          {books.length === 0 ? (
            <div className="art-frame" style={{ maxWidth: 820 }}><EmptyShelf /></div>
          ) : (
            <div className="books">
              {books.map((b, i) => (
                <article key={b.title} className="book">
                  <div className="book__cover">
                    {b.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={b.cover} alt={`Cover of ${b.title} by ${b.author}`} loading="lazy" />
                    ) : (
                      <BookCover title={b.title} author={b.author} i={i} />
                    )}
                  </div>
                  <div className="book__body">
                    <span className="mono">{b.author}{b.read ? ` · read ${b.read}` : ""}</span>
                    <h3>{b.title}</h3>
                    <p className="body-serif">{b.summary}</p>
                    {b.lessons.length > 0 && <ul className="feature-list">{b.lessons.map((l, k) => <li key={l}><span>{String(k + 1).padStart(2, "0")}</span>{l}</li>)}</ul>}
                    {b.meaning && <p className="book__meaning"><span className="mono">Why it mattered</span>{b.meaning}</p>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 06 Hobbies */}
      <section className="section" style={{ background: "var(--paper-2)" }} aria-labelledby="interests">
        <div className="wrap">
          <Chapter id="interests" n={6} kicker="Hobbies & personal interests" title="Beyond the *screen.*" />
          {hobbies.length === 0 ? (
            <p className="note-box" style={{ maxWidth: "52ch" }}>A few things I enjoy outside study and work will appear here soon.</p>
          ) : (
            <ul className="hobbies">
              {hobbies.map((h, i) => (
                <li key={h.name} className={`hobby hobby--${["blue", "red", "ink", "card"][i % 4]}`}>
                  <span className="hobby__glyph" aria-hidden>{HOBBY_GLYPH[h.icon] || "✦"}</span>
                  <h3>{h.name}</h3>
                  <p className="body-serif">{h.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 07 Courses & certifications */}
      <section className="section" aria-labelledby="learning">
        <div className="wrap" style={{ display: "grid", gap: "1.5rem" }}>
          <Chapter id="learning" n={7} kicker="Courses & certifications" title="Learning, *on the record.*" intro={<>{credentials.length} certifications and {courses.length} courses. A square seal marks a certification; a round one marks a course. <Link href="/certifications/">See the full list</Link>.</>} />
          <h3 className="display display-s">Certifications</h3>
          <CertList kind="certification" />
          <h3 className="display display-s" style={{ marginTop: "1.5rem" }}>Courses</h3>
          <CertList kind="course" />
        </div>
      </section>

      {/* 08 Events, experiences & places */}
      <section className="section" style={{ background: "var(--paper-2)" }} aria-labelledby="events">
        <div className="wrap">
          <Chapter id="events" n={8} kicker="Travel, events & conferences" title="Events, Experiences & *Places*" />
          <div className="grid grid-2" style={{ alignItems: "start" }}>
            {events.map((e) => (
              <article key={e.title} className="event">
                <div className="event__ticket">
                  <span className="mono">{e.kind}</span>
                  <b>{e.city || "—"}</b>
                  <span className="mono">{e.date ? dateRange(e.date, e.endDate) : "Date to be added"}</span>
                </div>
                <div className="event__body">
                  <h3>{e.title}</h3>
                  {(e.organiser || e.venue) && <p className="mono">{[e.organiser, e.venue].filter(Boolean).join(" · ")}</p>}
                  {e.roles.map((r) => <p key={r} className="event__role">{r}</p>)}
                  {e.description && <p className="body-serif">{e.description}</p>}
                  {e.certificate ? (
                    <a className="section-head__link" href={e.certificate} target="_blank" rel="noopener noreferrer">Certificate →</a>
                  ) : (
                    e.certificateReceived && <p className="mono event__cert">Certificate received</p>
                  )}
                  {e.photos.length > 0 && (
                    <div className="gallery">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {e.photos.map((ph) => <img key={ph.src} src={ph.src} alt={ph.alt} loading="lazy" />)}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
          <h3 className="display display-s" style={{ margin: "3.5rem 0 1.4rem" }}>Places I&rsquo;ve <em>explored</em></h3>
          <ul className="stamps">
            {places.map((p, i) => (
              <li key={p.name} className={`stamp stamp--${["blue", "red", "card", "ink"][i % 4]}`}>
                <span className="stamp__no mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="stamp__kind mono">{p.kind}</span>
                <b>{p.name}</b>
                <span className="stamp__region mono">{p.region}</span>
                {p.note && <p className="body-serif">{p.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 09 Connect */}
      <section className="section" aria-labelledby="connect">
        <div className="wrap" style={{ display: "grid", gap: "1.5rem" }}>
          <Chapter id="connect" n={9} kicker="Contact & social" title="Let’s *talk.*" intro={site.openTo} />
          <SocialLinks />
          <div className="hero__actions">
            <Link className="btn btn--ink" href="/contact/">Get in touch <Icon.arrow /></Link>
            <Link className="btn" href="/about/vynex/">What is Vynex?</Link>
          </div>
        </div>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: `${SITE_URL}/about/founder/`,
        mainEntity: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: f.name,
          ...(f.photo.src ? { image: `${SITE_URL}${f.photo.src}` } : {}),
          jobTitle: f.founderTitle,
          alumniOf: { "@type": "CollegeOrUniversity", name: "Virtual University of Pakistan" },
          memberOf: organisations.map((o) => ({ "@type": "Organization", name: o.name })),
          worksFor: { "@type": "Organization", name: "Vynex", url: "https://www.vynex.pk" },
        },
      }} />
    </>
  );
}
