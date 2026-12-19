import Link from "next/link";
import type { ReactNode } from "react";
import { Headline } from "@/components/Headline";
import type { Photo } from "@/lib/about";

const ABOUT_PAGES = [
  { href: "/about/", label: "Overview", n: "00" },
  { href: "/about/vynex/", label: "What is Vynex?", n: "01" },
  { href: "/about/founder/", label: "About the Founder", n: "02" },
] as const;

/** Tabs that link the About overview and its two stories. */
export function AboutNav({ current }: { current: (typeof ABOUT_PAGES)[number]["href"] }) {
  return (
    <nav className="about-nav wrap" aria-label="About pages">
      {ABOUT_PAGES.map((p) => (
        <Link key={p.href} href={p.href} aria-current={p.href === current ? "page" : undefined}>
          <span className="mono">{p.n}</span>
          {p.label}
        </Link>
      ))}
    </nav>
  );
}

/** Numbered chapter list that jumps to each section of a long About page. */
export function ChapterNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  return (
    <nav className="chapters" aria-label={label}>
      <div className="wrap chapters__inner">
        {items.map((c, i) => (
          <a key={c.id} href={`#${c.id}`}><span className="mono">{String(i + 1).padStart(2, "0")}</span>{c.label}</a>
        ))}
      </div>
    </nav>
  );
}

/** Section heading in the publication style: a numbered kicker over a display headline. */
export function Chapter({ id, n, kicker, title, intro, tone }: { id: string; n: number; kicker: string; title: string; intro?: ReactNode; tone?: "red" | "blue" }) {
  return (
    <div className="section-head chapter-head">
      <div className="section-head__top">
        <span className={`kicker ${tone === "red" ? "kicker--red" : tone === "blue" ? "kicker--blue" : ""}`}>{String(n).padStart(2, "0")} / {kicker}</span>
      </div>
      <Headline as="h2" text={title} className="display display-m" id={id} />
      {intro && <p className="serif-lede chapter-head__intro">{intro}</p>}
    </div>
  );
}

/** The founder photograph, or a clearly marked frame until a real photo is uploaded. */
export function Portrait({ photo, name, size = "lg" }: { photo: Photo; name: string; size?: "lg" | "sm" }) {
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <figure className={`portrait portrait--${size}`}>
      <div className="window__bar"><span className="window__dots"><i /><i /><i /></span>{size === "lg" ? "founder.jpg" : "founder"}</div>
      <div className="portrait__img">
        {photo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo.src} alt={photo.alt || name} />
        ) : (
          <div className="portrait__empty" role="img" aria-label={`Photo of ${name} coming soon`}>
            <span className="portrait__initials" aria-hidden>{initials}</span>
            {size === "lg" && <span className="mono">Photo coming soon</span>}
          </div>
        )}
      </div>
    </figure>
  );
}
