import Link from "next/link";
import { Headline } from "@/components/Headline";
import { getAllTags, tagSlug } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Topics and tags", description: "Browse every topic covered in Secure Signals, from phishing and intrusion detection to pandas, SQL and cloud computing.", path: "/tags/" });

export default function TagsPage() {
  const tags = getAllTags();
  const max = Math.max(...tags.map((t) => t.count));
  return (
    <div className="wrap page-head" style={{ paddingBottom: "4rem" }}>
      <span className="kicker">Index</span>
      <Headline text="Topics & *tags*" className="display display-xl" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem 1.4rem", marginTop: "1.5rem", alignItems: "baseline" }}>
        {tags.map(({ tag, count }) => (
          <Link key={tag} href={`/tags/${tagSlug(tag)}/`} style={{ fontWeight: 900, letterSpacing: "-0.03em", fontSize: `${1.1 + (count / max) * 1.6}rem`, textDecoration: "none" }}>
            #{tag}<sup className="mono" style={{ color: "var(--red-ink)", marginLeft: ".2rem" }}>{count}</sup>
          </Link>
        ))}
      </div>
    </div>
  );
}
