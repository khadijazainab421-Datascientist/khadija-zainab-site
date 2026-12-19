import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page-head" style={{ paddingBottom: "6rem" }}>
      <span className="kicker kicker--red">Error 404 / Page not found</span>
      <h1 className="display display-xl">This page is <em>in-between.</em></h1>
      <p className="serif-lede">It may have moved, or the link may be mistyped. A good reminder to check URLs before trusting them.</p>
      <div className="hero__actions">
        <Link href="/" className="btn btn--ink">Back to the front page</Link>
        <Link href="/articles/" className="btn">Search the archive</Link>
      </div>
    </div>
  );
}
