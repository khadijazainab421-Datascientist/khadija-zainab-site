import Link from "next/link";
import { site, SECTIONS, SECTION_IDS } from "@/lib/content";
import { socialHref } from "./Social";
import { SOCIAL_LABELS, type SocialKey } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <hr className="double-rule" />
        <div className="footer__grid">
          <div>
            <p className="display display-s" style={{ margin: "0 0 .8rem" }}>
              Better data. Smarter decisions. A <em>safer</em> digital world.
            </p>
            <p className="body-serif" style={{ margin: 0, color: "var(--ink-2)" }}>{site.openTo}</p>
          </div>
          <div>
            <h2>Read</h2>
            <ul>
              {SECTION_IDS.map((s) => (
                <li key={s}><Link href={`/${s}/`}>{SECTIONS[s].label}</Link></li>
              ))}
              <li><Link href="/the-in-between/">The In-Between series</Link></li>
              <li><Link href="/articles/">All articles</Link></li>
              <li><Link href="/tags/">Topics &amp; tags</Link></li>
            </ul>
          </div>
          <div>
            <h2>Work</h2>
            <ul>
              <li><Link href="/projects/">Projects</Link></li>
              <li><Link href="/about/founder/">About the founder</Link></li>
              <li><Link href="/about/vynex/">What is Vynex?</Link></li>
              <li><Link href="/certifications/">Certifications</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2>Follow</h2>
            <ul>
              {(Object.keys(SOCIAL_LABELS) as SocialKey[]).map((k) => {
                const href = socialHref(k, (site.socials as Record<string, string>)[k] || "");
                return href ? <li key={k}><a href={href} rel={k === "email" ? undefined : "me noopener noreferrer"} target={k === "email" ? undefined : "_blank"}>{SOCIAL_LABELS[k]}</a></li> : null;
              })}
              <li><a href="/feed.xml">RSS feed</a></li>
            </ul>
          </div>
        </div>
        <hr className="rule" />
        <div className="footer__line mono">
          <span>{site.tagline}</span>
          <span>{site.titles.join("  /  ")}</span>
        </div>
        <p className="mono" style={{ color: "var(--muted)", fontSize: ".68rem", marginTop: "1rem" }}>
          © {year} {site.name}. Writing and original graphics on this site are my own unless stated.
        </p>
      </div>
    </footer>
  );
}
