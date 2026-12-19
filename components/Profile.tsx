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
  const fill = c.area === "cybersecurity" ? "var(--red)" : c.area === "data" || c.area === "programming" ? "var(--blue)" : "var(--card)";
  const text = fill === "var(--blue)" ? "var(--paper)" : "var(--ink)";
  const n = String(i + 1).padStart(2, "0");
  // A square seal marks a certification, a round one a course, so the two read apart at a glance.
  return (
    <svg className="cert__seal" viewBox="0 0 64 64" aria-hidden>
      {c.kind === "course" ? (
        <>
          <circle cx="33" cy="33" r="27" fill="var(--ink)" />
          <circle cx="29" cy="29" r="27" fill={fill} stroke="var(--ink)" strokeWidth="3" />
        </>
      ) : (
        <>
          <rect x="6" y="6" width="54" height="54" fill="var(--ink)" />
          <rect x="2" y="2" width="54" height="54" fill={fill} stroke="var(--ink)" strokeWidth="3" />
        </>
      )}
      <text x="29" y="38" textAnchor="middle" fontFamily="var(--f-display)" fontWeight="900" fontSize="22" fill={text}>{n}</text>
    </svg>
  );
}

const KIND_LABEL = { certification: "Certification", course: "Course" } as const;

export function CertList({ only, kind }: { only?: "featured"; kind?: Certification["kind"] }) {
  const list = certifications.filter((c) => (!only || c.featured) && (!kind || c.kind === kind));
  return (
    <div className="grid grid-3">
      {list.map((c, i) => {
        const done = c.status === "completed" ? (c.date ? `Completed ${c.date}` : "Completed") : c.status === "in-progress" ? "In progress" : c.date;
        const origin = [c.issuer, done].filter(Boolean).join(" · ");
        return (
          <article key={c.name} className={`cert cert--${c.kind}`}>
            <Seal c={c} i={i} />
            <div>
              <span className={`cert__kind cert__kind--${c.kind}`}>{KIND_LABEL[c.kind]}</span>
              <h3>{c.name}</h3>
              <p>{origin || (c.source ? `Listed on ${c.source}` : "")}</p>
              {c.credentialId && <p>ID {c.credentialId}</p>}
              {c.url ? (
                <p style={{ marginTop: ".5rem" }}><a href={c.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--blue)" }}>Verify credential →</a></p>
              ) : (
                <p className="cert__pending">{c.kind === "course" ? (c.status === "completed" ? "Certificate link to be added" : "Completion to be confirmed") : "Credential link to be added"}</p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
