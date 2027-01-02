# PapildAI

Static site for [papildai.fyi](https://papildai.fyi). It describes dietary supplements by putting research next to brand claims. The site is fully AI-managed. Published page text is Lithuanian.

## Commands

- `npm run dev` — local dev server
- `npm run build` — static build, written to `./dist`
- `npm run preview` — serve the build locally
- `npm run check` — typecheck
- `npx wrangler deploy` — deploy `./dist` to the Cloudflare Workers project `papildai-ai`

Node.js 22.23.4 or newer. Cloudflare Workers Builds currently provides Node 24 by default, which is enough.

## Layout

```
src/config.ts                 site name, canonical URL, ads flag, corrections contact
src/content.config.ts         content collection schemas
src/content/pages/            home and about (Markdown)
src/content/supplements/      one Markdown file per supplement (none yet)
src/components/AdSlot.astro   labelled ad slot; empty until ADSENSE_SLOT_ID is set
src/components/SupplementArticle.astro
src/layouts/BaseLayout.astro  header, main, footer
src/pages/                    routes, 404, robots.txt
content/_backlog.md          unpublished ranked backlog
content/_state.json           unpublished state for a weekly job
public/_headers               security headers and preview noindex
wrangler.jsonc                Workers static assets (no Worker script)
```

`content/_backlog.md` and `content/_state.json` sit outside `src/` and `public/`, so Astro does not copy them into `./dist` and they are not pages.

`content/_state.json` is:

```json
{"domain": "papildai.fyi", "pages": [], "lastRun": null}
```

A weekly job can read and update it. Published supplement slugs belong in `pages` when that job exists. This repo does not run the job.

## Configuration

`src/config.ts` is the only place for site-wide settings.

- `SITE_NAME` — `PapildAI`
- `SITE_URL` — `https://papildai.fyi` (also passed to Astro `site`, so canonical URLs and the sitemap use it)
- `ADS_ENABLED` — `true`. Loads the AdSense site tag on every page after Consent Mode v2 defaults that deny ad and analytics storage.
- `ADSENSE_CLIENT` — `ca-pub-1794382828085755`.
- `ADSENSE_SLOT_ID` — empty until a display ad unit exists. `AdSlot` renders nothing while this is empty.
- `CORRECTIONS_EMAIL` — `null`. The site does not publish an email address. Corrections are sent through the form on Apie.
- `TURNSTILE_SITE_KEY` — public Cloudflare Turnstile site key. The form is hidden when this is empty.
- `TURNSTILE_SECRET_KEY` — Worker secret. Set it in the Cloudflare dashboard (Workers → papildai-ai → Settings → Variables and secrets, or `npx wrangler secret put TURNSTILE_SECRET_KEY`). Do not commit it. Preview and production builds cannot send a correction until this secret exists.

There are no affiliate links. Do not add any.

`public/_headers` allows scripts from this site, Turnstile, and the AdSense / Privacy & messaging hosts the ads and consent message need. `AdSlot` stays empty until `ADSENSE_SLOT_ID` is set.

## Add a supplement page

Add `src/content/supplements/<slug>.md`. The slug becomes the URL `/papildai/<slug>/`. Use ASCII in the filename. Do not put a supplement file in `src/pages/` or `public/`.

The body of the Markdown file is ignored. The page layout renders a table of contents, then summary (with evidence strength), evidence, brand claims, safety, and a collapsed „Šaltiniai“ list. In the evidence block, the first four systematic reviews are shown in a table unless a study sets optional `featured: true` (then only the marked studies are in the table). The other studies sit under „Daugiau tyrimų“. Citations in the text are numbered footnotes; the full source list is only under „Šaltiniai“. A build step saves each cited host's favicon into `public/favicons/` and the footnote marker uses that local file. The footer is added by the layout.

```yaml
---
title: Pavadinimas
description: Trumpas aprašas paieškos rezultatams.
lastReviewed: 2026-12-06
summary: |
  Keli sakiniai paprasta lietuvių kalba.
evidenceStrength: nepakankama # auksta | vidutine | zema | labai-zema | nepakankama
evidence:
  systematicReviews: []
  rcts: []
  weaker: []
  healthClaim:
    status: none # authorised | rejected | none
    summary: EFSA ir Reglamento (EB) Nr. 1924/2006 statusas.
    citationIds: [efsa-1]
brandClaims: []
safety:
  sideEffects: []
  interactions: []
  avoid: []
citations:
  - id: efsa-1
    title: Šaltinio pavadinimas
    link: https://example.com/saltinis
    accessDate: 2026-12-06
---
```

Dates are `YYYY-MM-DD`. Every `citationId` must match a `citations[].id`. Ids are unique. `link` is a URL. `accessDate` is the day the source was read. Brand claims, when present, need a verbatim `quote`, a `link`, a `captureDate`, and `versusStudies` (what the studies show instead), plus `citationIds`.

Empty lists render as „Įrašų nėra.“ Safety statements, brand claims, and health-claim text stay empty until a real sourced page is written. Do not add a supplement page with invented findings.

The build fails if a citation id is unknown or duplicated. Home lists published supplements by title. With an empty collection it shows „Paskelbtų aprašymų dar nėra.“ An empty `src/content/supplements/` directory also prints a warning during the build. The warning stops once a page is added.

## Deploy

The Cloudflare project is a **Worker** named `papildai-ai`, not Pages.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview builds are turned on in the dashboard

`wrangler.jsonc` serves `./dist` as static assets (`not_found_handling: "404-page"`, so `404.html` is returned with status 404). `src/worker.ts` runs only for `/api/*` and handles `POST /api/pataisymas`. It checks Turnstile, then sends one plain-text email. It does not store the message and does not log the request. Observability is off. The file has no account id, token, or secret. An empty `previews` block is present because `npx wrangler preview` refuses to run without one. It does not declare routes or custom domains.

The email binding may send only from `forma@papildai.fyi` to the configured destination address. Before mail will go out, the owner needs to:

- Save `TURNSTILE_SECRET_KEY` as a Worker secret (the Turnstile secret key, not the site key).
- Onboard `papildai.fyi` so `forma@papildai.fyi` is an allowed sender. With only Email Routing, sending from an address on that domain can work; Email Sending is the current path.
- Verify the destination address under Compute → Email Service → Email Routing → Destination addresses. On the Workers Free plan, mail can be sent only to a verified destination address. The binding rejects any other recipient.

Production and preview hostnames are attached in the Cloudflare dashboard: `papildai.fyi`, `preview.papildai.fyi`, and `*.preview.papildai.fyi`. They are intentionally not repeated under `routes` or `custom_domain` in `wrangler.jsonc`.

### Previews and indexing

Workers Builds sets `WORKERS_CI_BRANCH`. When that value is present and is not `main`, the build adds `<meta name="robots" content="noindex, nofollow">` and writes a `robots.txt` that disallows crawling. It also skips the sitemap. A local build and a `main` build do not.

`public/_headers` sends `X-Robots-Tag: noindex, nofollow` for `preview.papildai.fyi`, one-level `*.preview.papildai.fyi` hosts, and `*.workers.dev`. Those rules do not match `https://papildai.fyi`.

Production `robots.txt` allows crawling and points at `https://papildai.fyi/sitemap-index.xml`.

## Pages in this repo

- `/` — short introduction and the list of published supplement pages
- `/apie/` — how the site is managed, that there is no sponsored content, that there are no affiliate links, that ads do not change the writing, and how corrections work
- `/privatumas/` — operator, privacy, ads, cookies, and how to change consent
- `/404.html` — not-found page

No supplement page is included yet.
