import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getArticles, getProjects, pad, PROJECT_CATEGORIES, SECTIONS, site } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Social share images (1200×630) in the masthead style, written to /og/*.png at build time. */
export function generateStaticParams() {
  return [
    { file: "default.png" },
    ...getArticles().map((a) => ({ file: `${a.slug}.png` })),
    ...getProjects().map((p) => ({ file: `project-${p.slug}.png` })),
  ];
}

const font = (f: string) => fs.readFileSync(path.join(process.cwd(), "lib/og-fonts", f));

function Headline({ text, size }: { text: string; size: number }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|_[^_]+_)/g).filter(Boolean);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", fontSize: size, lineHeight: 1.02, letterSpacing: -3, color: "#121212", fontFamily: "Display", columnGap: 16 }}>
      {parts.flatMap((p, i) => {
        if (p.startsWith("**")) return [<span key={i} style={{ color: "#f2481b" }}>{p.slice(2, -2)}</span>];
        if (p.startsWith("*")) return [<span key={i} style={{ fontFamily: "Serif", background: "#2b3be0", color: "#eee8de", padding: "0 14px 4px", letterSpacing: -1 }}>{p.slice(1, -1)}</span>];
        if (p.startsWith("_")) return [<span key={i} style={{ fontFamily: "Serif", color: "#2b3be0", letterSpacing: -1 }}>{p.slice(1, -1)}</span>];
        return p.trim().split(/\s+/).map((w, j) => <span key={`${i}-${j}`}>{w}</span>);
      })}
    </div>
  );
}

export async function GET(_req: Request, ctx: RouteContext<"/og/[file]">) {
  const { file } = await ctx.params;
  const slug = file.replace(/\.png$/, "");
  let right = "PERSONAL EDITION";
  let headline = site.headline;
  let sub = site.role;
  const article = getArticles().find((a) => a.slug === slug);
  const project = slug.startsWith("project-") ? getProjects().find((p) => `project-${p.slug}` === slug) : undefined;
  if (article) {
    right = `ISSUE ${pad(article.issue)}  /  ${SECTIONS[article.section].short.toUpperCase()}`;
    headline = article.headline;
    sub = article.description;
  } else if (project) {
    right = `PROJECT  /  ${PROJECT_CATEGORIES[project.category].toUpperCase()}`;
    headline = project.title;
    sub = project.summary;
  }
  const size = headline.replace(/[*_]/g, "").length > 34 ? 76 : 96;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#eee8de", padding: "54px 64px 44px", fontFamily: "Display" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 38, letterSpacing: -0.5 }}>THE IN-BETWEEN</span>
          <span style={{ fontFamily: "Mono", fontSize: 22, letterSpacing: 1 }}>{right}</span>
        </div>
        <div style={{ display: "flex", height: 6, background: "#121212", marginTop: 18 }} />
        <div style={{ display: "flex", height: 2, background: "#121212", marginTop: 4 }} />
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center", gap: 26 }}>
          <Headline text={headline} size={size} />
          <div style={{ display: "flex", fontFamily: "Serif", fontSize: 30, color: "#33302c", lineHeight: 1.3, maxWidth: 1000 }}>
            {sub.length > 130 ? sub.slice(0, 127) + "…" : sub}
          </div>
        </div>
        <div style={{ display: "flex", height: 2, background: "#121212" }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontFamily: "Mono", fontSize: 21 }}>
          <span>{site.name.toUpperCase()}</span>
          <span>{site.titles.join("  /  ")}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Display", data: font("inter-tight-latin-900-normal.woff"), weight: 900, style: "normal" },
        { name: "Serif", data: font("source-serif-4-latin-400-italic.woff"), weight: 400, style: "italic" },
        { name: "Mono", data: font("ibm-plex-mono-latin-500-normal.woff"), weight: 500, style: "normal" },
      ],
    },
  );
}
