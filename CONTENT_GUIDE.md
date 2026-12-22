# Publishing on Secure Signals

Everything on the site comes from the `content/` folder. **You never need to edit
components to publish.** Add or change a file, and every listing, section page,
tag page, the search index, the sitemap, the RSS feed and the social share image
update automatically on the next build.

```
content/
  articles/*.md          one file per article
  projects/*.md          one file per project
  site.json              name, intro, social links, "currently learning"
  certifications.json    certifications
  skills.json            skills and the projects that show them
  timeline.json          the About page timeline
public/images/uploads/   images you upload
```

There are two ways to edit: the **online editor** (no code) or **files on GitHub**.

---

## 1. Using the online editor (`/admin`)

The site includes [Decap CMS](https://decapcms.org), a free, open-source editor. It
saves every change as a commit in your GitHub repository, and the host then
rebuilds the site (about a minute).

### One-time setup (on Netlify, free)

1. `public/admin/config.yml` already points at
   `khadijazainab421-Datascientist/khadija-zainab-site`. If you ever rename or move the
   repository, update the `repo:` line there and commit the change.
2. On GitHub, open **Settings → Developer settings → OAuth Apps → New OAuth App**:
   - Homepage URL: your site address (e.g. `https://secure-signals.netlify.app`)
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   Copy the **Client ID**, then generate and copy a **Client secret**.
3. In Netlify, open your site → **Site configuration → Access & security → OAuth →
   Install provider → GitHub**, and paste the Client ID and secret.
4. Visit `https://YOUR-SITE/admin/` and choose **Login with GitHub**.

### Writing an article

1. **Articles → New Article.**
2. Fill in the title, description, section and tags. For the masthead look, use
   the *Headline* field: `Is that message *real?*` gives the blue highlight,
   `_beats_` gives blue italics, and `**models.**` gives red.
3. Choose a cover illustration and accent colour, or upload a cover image.
4. Write the body. Use **Heading 2** for sections; they become the table of contents.
5. Click **Save**. The article starts in **Drafts**. Move it to **Ready** and click
   **Publish** when you're happy with it.

### Other edits

| To… | Go to… |
|---|---|
| Change social links or email | Profile & settings → Profile and social links |
| Add or verify a certification | Profile & settings → Certifications |
| Add a project | Projects → New Project |
| Feature an article or project | Tick **Featured** on it |
| Add a skill | Profile & settings → Skills |
| Upload a graphic | Any image field, or the **Media** tab |

---

## 2. Editing files directly

Create `content/articles/my-article.md`, or run:

```bash
npm run new:article -- "My article title" cybersecurity
```

### Article front matter

```yaml
---
title: "When 100% accuracy is a warning sign"            # search results + tab title
headline: "When **100%** accuracy is a warning sign"       # optional styled headline
description: "One or two sentences, under 160 characters."
date: 2027-01-15
updated: 2027-02-01          # optional
issue: 12                    # optional, numbered automatically if left out
section: cybersecurity       # cybersecurity | data-science | technology
tags: [intrusion detection, machine learning]
featured: true               # shown first on section pages and the archive
homepage: true               # one of the two articles on the homepage (unmark the old one)
draft: false                 # true = hidden from the live site (used to schedule: the 2027 issues wait as drafts until their month)
cover: { motif: network, accent: red }
coverImage: /images/uploads/my-cover.png   # optional, replaces the illustration
coverAlt: "Description of the image"
relatedProject: network-intrusion-detection  # optional, a file name in content/projects
---
```

Cover illustrations (`motif`): `inbox`, `tfidf`, `table`, `network`, `headers`,
`bars`, `scatter`, `sql`, `layers`, `fallback`, `phases`, `matrix`, `shield`, `correlation`, `password`, `drive`, `birthday`, `median`, `nines`, `bayes`, `simpson`, `rsa`, `sample`, `binary`, `benford`, `otp`, `anon`, `entropy`, `typo`, `inject`.
Accents: `blue`, `red`, `ink`.

**Quote any value that contains a colon followed by a space**, for example
`title: "SQL: the basics"`.

### Building blocks for the body

Standard Markdown works: headings, lists, links, images, tables and code blocks
with syntax highlighting. These styled blocks match the series graphics:

```html
<div class="rule-of-thumb"><span class="mono">Rule of thumb</span><p>Never log in from a link.</p></div>

<div class="callout"><span class="mono">If you clicked</span>Change your password on the real site.</div>

<ol class="steps">
<li><div><b>Sender</b>The domain doesn't match.</div></li>
<li><div><b>Urgency</b>"Closes TODAY".</div></li>
</ol>

<div class="compare">
<div><b>Before</b>…</div>
<div><b>After</b>…</div>
</div>

<figure class="fig"><svg viewBox="0 0 640 200">…</svg><figcaption>Caption</figcaption></figure>
```

Images: put them in `public/images/uploads/` and use
`![Description](/images/uploads/file.png)`. To embed a video, paste its embed
`<iframe>` on its own line.

### Check before publishing

```bash
npm run check:content   # finds YAML mistakes, broken internal links, missing images
npm run build           # builds the whole site into out/
```

---

## Projects

Each project is a file in `content/projects/`. Keep these fields honest:

- `status`: `completed`, `in-progress`, `learning` or `experiment`
- `role` and `contribution`: what *you* did. Say when work was AI-assisted or done with others.
- `metrics`: only numbers the repository or your own runs can show
- `visual`: the card illustration (`shield`, `inbox`, `network`, `churn`,
  `regression`, `sales`, `sql`, `dashboard`, `dashboard-light`, `phases`, `website`, …)

Interactive charts for a project live in `components/ProjectCharts.tsx`, using the
data in `lib/data.ts`.

## Certifications

In `content/certifications.json`, fill in `issuer`, `date`, `credentialId` and
`url` once you have them from the certificate or credential page. Cards show
"Credential link to be added" until `url` is set.

## About pages

The About section has three pages: `/about/` (overview), `/about/vynex/` (What is Vynex?)
and `/about/founder/` (About the Founder). Their content lives in `content/about/`, and each
file appears in /admin under **About pages**:

| To change… | Edit | In /admin |
|---|---|---|
| Your photo, introduction, education, skills map, journey | `content/about/founder.json` | About the Founder |
| Memberships and community roles | `content/about/memberships.json` | Memberships & community |
| Events, conferences and places | `content/about/events.json` | Events & places |
| Books That Shaped My Thinking | `content/about/books.json` | Books |
| Hobbies and interests | `content/about/hobbies.json` | Hobbies & interests |
| The Vynex company page | `content/about/vynex.json` | What is Vynex? |
| Courses and certifications | `content/certifications.json` | Settings → Certifications |
| Timeline | `content/timeline.json` | Settings → Timeline |

Rules the pages follow:

- **Leave a field empty rather than guess.** Empty roles, dates and descriptions are hidden; empty
  books and hobbies show a placeholder.
- **Photograph:** upload it in /admin (About the Founder → Photograph) or put it in
  `public/images/about/` and set `photo.src`, for example `/images/about/khadija.jpg`.
  Until then the page shows a "Photo coming soon" frame.
- **Books:** add only books you've read. A cover image is optional; without one the site draws a
  typographic cover in the house style.
- **Courses vs certifications:** set `kind` to `certification` only for a formally issued credential.
  Everything else is a `course`. Fill in issuer, date, credential ID and link when you have them,
  and set `verified` to `true` only when a certificate or link confirms the details.
- **Skills map:** `practice` means the skill appears in a published project (list the project ids
  in `evidence`); `learning` means you're studying it.
- **Vynex page:** keep it to facts from vynex.pk or that you confirm. Don't add customer numbers,
  uptime figures or certifications unless they're verified.

`npm run check:content` checks these files too: valid JSON, required fields, project ids,
image paths and alt text.
