import Link from "next/link";
import { formatDate, pad, PROJECT_CATEGORIES, PROJECT_STATUS, SECTIONS, type ArticleMeta, type ProjectMeta } from "@/lib/content";
import { plainHeadline } from "./Headline";
import { ArticleCover } from "./ArticleCover";
import { Motif } from "./visuals";

export function ArticleMetaLine({ a, withSection = true }: { a: ArticleMeta; withSection?: boolean }) {
  return (
    <div className="acard__meta">
      {withSection && <span style={{ color: a.section === "cybersecurity" ? "var(--red-ink)" : a.section === "data-science" ? "var(--blue)" : "var(--ink)" }}>{SECTIONS[a.section].short}</span>}
      <time dateTime={a.date}>{formatDate(a.date)}</time>
      <span>{a.readingMinutes} min read</span>
    </div>
  );
}

export function ArticleCard({ a, variant = "default", headingLevel = 3 }: { a: ArticleMeta; variant?: "default" | "row" | "lead"; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <Link href={a.url} className={`acard ${variant === "row" ? "acard--row" : ""} ${variant === "lead" ? "acard--lead" : ""}`}>
      <div className="acard__cover"><ArticleCover a={a} compact={variant !== "lead"} strip={variant !== "row"} /></div>
      <div style={{ display: "grid", gap: ".6rem" }}>
        <ArticleMetaLine a={a} />
        <H className="acard__title">{plainHeadline(a.title)}</H>
        <p className="acard__desc">{a.description}</p>
      </div>
    </Link>
  );
}

export function ArticleListItem({ a, n }: { a: ArticleMeta; n?: number }) {
  return (
    <Link href={a.url} className="list-article">
      <span className="list-article__n" aria-hidden>{pad(n ?? a.issue)}</span>
      <div>
        <h3>{a.title}</h3>
        <p>{a.description}</p>
      </div>
      <ArticleMetaLine a={a} />
    </Link>
  );
}

export function StatusTag({ status }: { status: ProjectMeta["status"] }) {
  return <span className={`status status--${status}`}>{PROJECT_STATUS[status]}</span>;
}

export function ProjectCard({ p, wide = false, headingLevel = 3 }: { p: ProjectMeta; wide?: boolean; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <Link href={p.url} className={`pcard ${wide ? "pcard--wide" : ""}`} data-categories={p.categories.join(" ")}>
      <div className="pcard__visual"><Motif motif={p.visual} /></div>
      <div className="pcard__body">
        <div className="pcard__top">
          <span className="kicker">{PROJECT_CATEGORIES[p.category]}</span>
          <StatusTag status={p.status} />
        </div>
        <H className="pcard__title">{p.title}</H>
        <p className="pcard__summary">{p.summary}</p>
        {p.metrics.length > 0 && (
          <div className="pcard__metric">
            {p.metrics.slice(0, wide ? 3 : 2).map((m) => (
              <div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>
            ))}
          </div>
        )}
        <div className="chips">{p.stack.slice(0, wide ? 6 : 4).map((s) => <span key={s} className="chip chip--ghost">{s}</span>)}</div>
      </div>
    </Link>
  );
}
