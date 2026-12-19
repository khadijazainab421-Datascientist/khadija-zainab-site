# Secure Signals: Khadija Zainab

Personal technology publication and portfolio: data science, cybersecurity and
technology writing, plus documented projects with reproduced results.
Its illustrated series, **The In-Between**, has its own page at `/the-in-between/`.

This is an **independent project**. It is not connected to Vynex's website,
repositories, backend, database, customer portal or integrations.

## Stack

- **Next.js 16** (App Router) as a fully **static export**: `npm run build` writes plain HTML, CSS and JS to `out/`
- Content in **Markdown + JSON** under `content/`; no database
- **Decap CMS** at `/admin/` for browser-based editing (free and open source; changes are saved as Git commits)
- Self-hosted fonts (Inter Tight, Source Serif 4, IBM Plex Mono); no third-party trackers
- SEO: per-page metadata, canonical URLs, Open Graph images generated at build time,
  `sitemap.xml`, `robots.txt`, RSS (`/feed.xml`), and Person, BlogPosting,
  BreadcrumbList and SoftwareSourceCode structured data

## Develop

```bash
npm install
npm run dev            # http://localhost:3000
npm run check:content  # validate articles and projects
npm run build          # static site in out/
npm run lint && npm run typecheck
```

Requires Node.js 22.

## Deploy (free tier, no domain purchase needed)

**Netlify** (recommended, because the `/admin` editor's GitHub login works through Netlify):

1. Push this repository to GitHub.
2. Netlify → **Add new site → Import an existing project** → choose the repository.
   `netlify.toml` already sets the build command (`npm run build`) and the publish folder (`out`).
3. Optionally rename the site under **Site configuration → Site details**. Then set
   the same address in `content/site.json` → `url` (or set a `SITE_URL` environment variable)
   so canonical URLs and the sitemap point to it.
4. Follow **CONTENT_GUIDE.md → One-time setup** to enable the `/admin` editor.

Any static host (Vercel, Cloudflare Pages, GitHub Pages) can serve `out/` too.

## Writing and editing content

See **[CONTENT_GUIDE.md](CONTENT_GUIDE.md)**.

## Project structure

```
app/                 routes (home, sections, articles, projects, about, tags, feeds, OG images)
components/          UI, illustrations (visuals.tsx) and charts
content/             all editable content
lib/content.ts       content loading, Markdown rendering, table of contents, reading time
lib/data.ts          real results reproduced from the project repositories
public/admin/        Decap CMS editor
scripts/             content checker and new-article starter
```
