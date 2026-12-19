import { pad, SECTIONS, type ArticleMeta } from "@/lib/content";
import { Motif } from "./visuals";

/**
 * Editorial cover for an article: the masthead strip from the LinkedIn series
 * above a motif illustration. An uploaded coverImage replaces the motif.
 */
export function ArticleCover({ a, compact = true, strip = true }: { a: ArticleMeta; compact?: boolean; strip?: boolean }) {
  const accent = a.cover.accent === "red" ? "var(--red)" : a.cover.accent === "blue" ? "var(--blue)" : "var(--ink)";
  return (
    <figure style={{ margin: 0, background: "var(--paper)", color: "var(--ink)", position: "relative" }}>
      {strip && <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: compact ? ".55rem .8rem .45rem" : ".9rem 1.2rem .7rem", borderBottom: "3px solid var(--ink)", gap: ".6rem" }}>
        <span style={{ fontWeight: 900, fontSize: compact ? ".8rem" : "clamp(.8rem, 2.6vw, 1.05rem)", textTransform: "uppercase", letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>The In-Between</span>
        <span className="mono" style={{ fontSize: compact ? ".62rem" : "clamp(.6rem, 1.9vw, .72rem)", whiteSpace: "nowrap" }}>
          Issue {pad(a.issue)} / <span style={{ color: accent === "var(--ink)" ? "var(--ink)" : accent }}>{SECTIONS[a.section].short}</span>
        </span>
      </div>}
      <div className="cover-art">
        {a.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.coverImage} alt={a.coverAlt || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
        ) : (
          <Motif motif={a.cover.motif} />
        )}
      </div>
    </figure>
  );
}
