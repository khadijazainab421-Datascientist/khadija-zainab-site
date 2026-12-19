import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/Cards";
import { getAllTags, getArticles, tagSlug } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllTags().map((t) => ({ tag: tagSlug(t.tag) }));
}
const find = (slug: string) => getAllTags().find((t) => tagSlug(t.tag) === slug);

export async function generateMetadata({ params }: PageProps<"/tags/[tag]">) {
  const t = find((await params).tag);
  if (!t) return {};
  return pageMeta({ title: `#${t.tag}`, description: `Articles about ${t.tag} by Khadija Zainab: ${t.count} article${t.count > 1 ? "s" : ""} in The In-Between.`, path: `/tags/${tagSlug(t.tag)}/` });
}

export default async function TagPage({ params }: PageProps<"/tags/[tag]">) {
  const t = find((await params).tag);
  if (!t) notFound();
  const list = getArticles({ tag: t.tag });
  return (
    <>
      <div className="wrap page-head">
        <span className="kicker">Tag · {list.length} article{list.length > 1 ? "s" : ""}</span>
        <h1 className="display display-xl">#<em>{t.tag}</em></h1>
      </div>
      <section className="section--tight" style={{ paddingBottom: "4rem" }}>
        <div className="wrap grid grid-3">{list.map((a) => <ArticleCard key={a.slug} a={a} headingLevel={2} />)}</div>
      </section>
    </>
  );
}
