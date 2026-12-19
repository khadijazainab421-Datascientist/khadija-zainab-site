import Link from "next/link";
import { certifications, getProjects, skillGroups, type Certification } from "@/lib/content";

export function SkillGrid() {
  const titles = Object.fromEntries(getProjects().map((p) => [p.slug, p]));
  return (
    <div className="grid grid-3">
      {skillGroups.map((g) => (
        <section key={g.id} className="skill-group" aria-labelledby={`sk-${g.id}`}>
          <h3 id={`sk-${g.id}`}>{g.label}</h3>
          <ul>
            {g.skills.map((s) => {
              const ev = s.evidence.filter((e) => titles[e]);
              return (
                <li key={s.name}>
                  <span>{s.name}</span>
                  <span className="ev">
                    {ev.length ? (
                      <Link href={titles[ev[0]].url} title={`Used in: ${ev.map((e) => titles[e].title).join(", ")}`}>
                        {ev.length} project{ev.length > 1 ? "s" : ""} →
                      </Link>
                    ) : (
                      s.note || ""
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Seal({ c, i }: { c: Certification; i: number }) {
  const fill = c.area === "cybersecurity" ? "var(--red)" : "var(--blue)";
  return (
    <svg className="cert__seal" viewBox="0 0 64 64" aria-hidden>
      <rect x="6" y="6" width="54" height="54" fill="var(--ink)" />
      <rect x="2" y="2" width="54" height="54" fill={fill} stroke="var(--ink)" strokeWidth="3" />
      <text x="29" y="40" textAnchor="middle" fontFamily="var(--f-display)" fontWeight="900" fontSize="24" fill={c.area === "cybersecurity" ? "var(--ink)" : "var(--paper)"}>{String(i + 1).padStart(2, "0")}</text>
    </svg>
  );
}

export function CertList({ only }: { only?: "featured" }) {
  const list = only ? certifications.filter((c) => c.featured) : certifications;
  return (
    <div className="grid grid-3">
      {list.map((c, i) => (
        <article key={c.name} className="cert">
          <Seal c={c} i={i} />
          <div>
            <h3>{c.name}</h3>
            <p>{[c.issuer, c.date].filter(Boolean).join(" · ") || "Listed on LinkedIn"}</p>
            {c.credentialId && <p>ID {c.credentialId}</p>}
            {c.url ? (
              <p style={{ marginTop: ".5rem" }}><a href={c.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--blue)" }}>Verify credential →</a></p>
            ) : (
              <p style={{ marginTop: ".5rem", fontStyle: "italic", textTransform: "none", fontFamily: "var(--f-serif)", fontSize: ".9rem" }}>Credential link to be added</p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
