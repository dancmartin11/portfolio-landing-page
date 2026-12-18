# Design system and rationale

Version 2 (Dec 18, 2026). Each decision below names the principle or standard behind it. Where a claim is a hypothesis rather than a finding, it says so.

## 1. The concept: one memorable peak, calm everywhere else

The site has a single signature interaction, the **work map**, and keeps every other section quiet and fast to scan.

| Decision | Principle | Source |
| --- | --- | --- |
| One distinctive interactive element instead of many effects | Von Restorff (isolation) effect: the item that differs is remembered; too many emphasized items compete | [Laws of UX: Von Restorff Effect](https://lawsofux.com/von-restorff-effect/) |
| Put the peak near the top and end on a strong contact band | Peak-end rule: experiences are judged by their most intense moment and their ending | [Laws of UX](https://lawsofux.com/) |
| Detailed case studies over long project lists; three to five strongest projects featured | Recurring pattern in recognized developer portfolios | [Elementor: inspiring developer portfolios](https://elementor.com/blog/inspiring-web-developer-portfolio-examples/) |
| The interaction is about the work itself, not decoration (unlike 3D games or terminal themes) | Aesthetic-usability effect helps only when the design also explains; novelty without information fades (Opinion) | [Laws of UX](https://lawsofux.com/) |

### Why a vector-search map

The work map shows every project placed by the skills it uses, and lets a visitor search it the way a retrieval system would.

- **It is real ML, at small scale.** Each project is a weighted vector of skill tags. The layout is a two-component PCA computed at build time (`src/lib/workspace.ts`). A search becomes a tag vector and projects are ranked by cosine similarity. Faint words show where the strongest tags pull, as in a PCA biplot. The page says plainly that this is not a neural embedding.
- **It answers recruiter and client questions.** "Has he done computer vision?" or "anything with credit risk?" is one click, with a ranked answer (Hick's law: seven example queries, not a long filter panel).
- **It uses a familiar pattern.** A search box with suggestions works like other sites visitors know (Jakob's law).
- **It responds instantly.** Ranking runs in the browser in well under the 400 ms Doherty threshold.
- **Planned work cannot outrank finished work.** Planned projects are drawn as dashed rings and always listed after completed and professional work, with their real similarity score shown.
- **Hypothesis, untested:** visitors will remember "the portfolio you could search like a vector database". This can be checked after launch only through anecdote and enquiries.

## 2. Color

Color psychology research is early-stage and context-bound ([Elliot, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4383146)); blue is associated with competence in marketing studies ([Labrecque and Milne, 2012](https://link.springer.com/doi/10.1007/s11747-010-0245-y)). Color is therefore chosen for legibility and meaning first, association second.

| Token | Value | Job | Contrast |
| --- | --- | --- | --- |
| `--night` | `#070b14` | Hero, work map, closing band. Deep navy reads as finance-grade and lets one accent stand out | Base |
| `--night-ink` | `#e7ecf4` | Text on night | 16.6:1 |
| `--night-muted` | `#8b97ab` | Secondary text on night | 6.7:1 |
| `--electric` | `#22d3ee` | The interactive signal: search, selection, query lines. Used nowhere decorative | 10.9:1 on night |
| `--paper` | `#f7f8fa` | Reading surfaces | Base |
| `--ink` | `#0b1220` | Body text | 17.6:1 |
| `--ink-muted` | `#5b6473` | Secondary text | 5.6:1 |
| `--signal` | `#0e7490` | Links and actions on paper | 5.0:1 |
| `--limit` | `#8a5300` / `#f0b35a` | Caps, budgets, targets only. Gives the decision-record idea a visual meaning | 6.0:1 / 10.6:1 |

Domain colors in the map (finance sky, energy green, vision violet, language pink, data orange) all exceed 6.7:1 on the night surface. Color is never the only cue (WCAG 1.4.1): status is also shown by shape (filled, ring, dashed ring) and in text.

## 3. Typography

| Decision | Reason |
| --- | --- |
| Geist and Geist Mono, one superfamily, two variable files | A contemporary interface sans with a technical, product-company voice; the mono carries data, labels and the search prompt. One family keeps the page coherent and light (2 font files). SIL Open Font License |
| Self-hosted and preloaded | Removes the render-blocking third-party request found in the old site's audit; preload removed a measured layout shift (CLS 0.158 to 0) |
| Tabular figures everywhere | Numbers in tables and metrics align |
| Major-third scale (1.25) on a 17 px base | Clear hierarchy without jumps; the hero heading scales fluidly to 68 px |
| Tight tracking on large headings, normal on body | Large type needs negative tracking to stay compact; body text keeps default spacing for legibility |
| Line length about 65 characters for reading text | Standard measure for comfortable reading |

The earlier serif proposal was dropped after review: it read as academic rather than tech, finance and startup.

## 4. Layout and components

| Decision | Principle |
| --- | --- |
| Night hero and map, day reading sections, night closing band | Law of common region: each surface is one kind of task |
| Big evidence numbers on record cards (USD 2.90M, 90 → 75 kWh, 76.67%, 309 → 59) | Serial position and scanning: a single figure per card is what a skimmer keeps |
| Whole card is the link target; at least 44 px targets elsewhere | Fitts's law; WCAG 2.5.8 target size |
| Linked highlighting between map dots and list rows | Recognition over recall; proximity of label and data |
| Results list collapses non-matches behind "Show the other N projects" | Miller's law and Hick's law: a short ranked list beats fourteen rows |
| Sticky section title in Experience on wide screens | Keeps context while reading a long list |

## 5. Motion

Motion only reports a state change: dot growth on hover or focus, similarity bars filling, a three-cycle pulse on the hero status dot, card lift on hover. All of it is disabled under `prefers-reduced-motion`.

## 6. Accessibility rules

- Target WCAG 2.2 AA. Checked with axe-core on both pages at 1280 and 390 px: no violations.
- The map is an SVG group of real links with accessible names; the same projects are in a plain list next to it, and everything works without JavaScript except the ranking.
- Visible focus outlines in the signal color on every interactive element.
- On phones the map drops its text labels (they would render under 6 px) and the list carries the names.

## 7. Copy rules

- No job-search language. The contact band says "Have a project, a question or an idea? Send me an email."
- No em dashes. Numbers only from repositories or approved sources, logged in `content-verification.md`.
