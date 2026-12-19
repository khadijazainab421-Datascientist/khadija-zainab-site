"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export interface SearchDoc {
  url: string; title: string; description: string; section: string; sectionLabel: string;
  tags: string[]; date: string; dateLabel: string; minutes: number; text: string;
}

function score(d: SearchDoc, terms: string[]) {
  let s = 0;
  for (const t of terms) {
    const title = d.title.toLowerCase();
    if (title.includes(t)) s += 8;
    if (d.tags.some((x) => x.includes(t))) s += 5;
    if (d.description.toLowerCase().includes(t)) s += 3;
    if (d.text.includes(t)) s += 1;
    else if (!title.includes(t) && !d.description.toLowerCase().includes(t)) return 0;
  }
  return s;
}

/** Client-side full-text search over /search-index.json, generated at build time. */
export function ArticleSearch({ docs, sections, tags }: { docs: SearchDoc[]; sections: { id: string; label: string }[]; tags: string[] }) {
  const [q, setQ] = useState("");
  const [section, setSection] = useState("all");
  const [tag, setTag] = useState("");
  const [index, setIndex] = useState<SearchDoc[] | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (p.get("q")) setQ(p.get("q") || "");
    if (p.get("tag")) setTag(p.get("tag") || "");
    if (p.get("section")) setSection(p.get("section") || "all");
  }, []);

  useEffect(() => {
    if (!q || index) return;
    fetch("/search-index.json").then((r) => r.json()).then(setIndex).catch(() => setIndex(docs));
  }, [q, index, docs]);

  const results = useMemo(() => {
    const pool = (index || docs).filter((d) => (section === "all" || d.section === section) && (!tag || d.tags.includes(tag)));
    const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
    if (!terms.length) return pool;
    return pool.map((d) => ({ d, s: score(d, terms) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.d);
  }, [q, section, tag, index, docs]);

  return (
    <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "minmax(0, 1fr)" }}>
      <form className="search-box" role="search" onSubmit={(e) => e.preventDefault()} id="search">
        <label htmlFor="q">Search</label>
        <input id="q" type="search" placeholder="phishing, pandas, SQL, cloud…" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
      </form>
      <div className="filters" role="group" aria-label="Filter by section" style={{ marginBottom: 0 }}>
        {[{ id: "all", label: "All sections" }, ...sections].map((s) => (
          <button key={s.id} type="button" aria-pressed={section === s.id} onClick={() => setSection(s.id)}>{s.label}</button>
        ))}
      </div>
      <div className="chips" aria-label="Filter by tag">
        {tags.slice(0, showAll ? tags.length : 14).map((t) => (
          <button key={t} type="button" className={`chip ${tag === t ? "chip--ink" : ""}`} onClick={() => setTag(tag === t ? "" : t)} aria-pressed={tag === t} style={{ cursor: "pointer" }}>#{t}</button>
        ))}
        {tags.length > 14 && (
          <button type="button" className="chip chip--ghost" style={{ cursor: "pointer" }} onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Fewer tags" : `+${tags.length - 14} more`}
          </button>
        )}
      </div>
      <p className="mono" aria-live="polite" style={{ margin: 0, color: "var(--muted)" }}>
        {results.length} {results.length === 1 ? "article" : "articles"}{q ? ` for “${q}”` : ""}{tag ? ` tagged #${tag}` : ""}
      </p>
      <div>
        {results.map((d) => (
          <Link key={d.url} href={d.url} className="list-article list-article--search">
            <div>
              <span className="kicker" style={{ color: d.section === "cybersecurity" ? "var(--red-ink)" : d.section === "data-science" ? "var(--blue)" : undefined }}>{d.sectionLabel}</span>
              <h3 style={{ marginTop: ".3rem" }}>{d.title}</h3>
              <p>{d.description}</p>
            </div>
            <div className="acard__meta"><time dateTime={d.date}>{d.dateLabel}</time><span>{d.minutes} min</span></div>
          </Link>
        ))}
        {results.length === 0 && <p className="empty">Nothing matches yet. Try a broader word.</p>}
      </div>
    </div>
  );
}
