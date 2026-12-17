# Dan Castillo, portfolio

Personal site for Dan Castillo, a Toronto data scientist working across applied machine learning, data engineering and automation, with a background in finance and operations.

**Status: Gate 2 prototype.** This branch rebuilds the site in the "Decision Record" direction approved on Dec 17, 2026. It is not deployed. The previous static site remains on `main` (commit `73102cd`) and is the rollback point.

## Creative concept

Every featured project is written as a decision record: the question, the constraint, the decision, the result and what is still uncertain. The layout is light and editorial, like a research report; figures sit in dark panels. One color (signal teal) marks links and selection. A second color (amber) is reserved for limits such as caps, budgets and targets.

## Stack

- [Astro](https://astro.build) in static output mode. No client framework.
- Content collection in `src/content/work/`, validated by a schema in `src/content.config.ts`. Every record must carry a maturity status and at least one claim with its evidence.
- Self-hosted fonts from Fontsource: Source Serif 4, IBM Plex Sans, IBM Plex Mono (all SIL Open Font License).
- Figures are SVG drawn at build time. A short script adds interaction; a data table under each figure works without JavaScript.

## Local development

Requires Node.js 22 or later.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # writes dist/
npm run preview   # serves dist/
```

## Project structure

```
src/
  content.config.ts      Schema for project records
  content/work/*.md      One file per project record
  data/                  Site facts and published project results
  components/            Header, Footer, RecordRow, StatusLabel, CapFigure
  layouts/Base.astro     Page shell and metadata
  pages/                 Home and project pages
  styles/                Tokens and base styles
public/                  Static files served as-is
docs/                    Content verification register
```

## Updating content

Add or edit a record in `src/content/work/`. Copy numbers from the project repository, name the file and commit in the record's `claims`, and add the claim to `docs/content-verification.md` in the same change. Do not publish a figure whose state is pending or withheld.

## Quality checks run so far

See `docs/content-verification.md` for claims. Gate 2 checks (local preview, Dec 17, 2026): axe-core with WCAG 2.2 AA rules found no violations on either page at 1280 and 390 px; no horizontal page overflow; no console errors; Lighthouse (mobile emulation, local server) scored 99 to 100 on all four categories. Production numbers will be recorded after deployment.

## Not done yet

About, Services, Contact and the remaining record pages; contact form; resume; domain, canonical URLs, Open Graph image and sitemap; redirects from the old `.html` URLs; CI; full documentation set. These belong to Gate 3 and Gate 4.
