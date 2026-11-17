# Implementation summary

Branch: `feat/portfolio-modernization-2026`

`main` was not modified, merged, or deployed. The previous site remains on `main`.

## What changed

The five-page static site was rewritten in place. The dark fintech visual system (tokens, type, surfaces, chips, and the accent) stays. The information architecture is now a single professional profile with two paths: hiring and freelance.

- Home leads with the Toronto positioning, three expertise areas, the three walkthrough records, and qualitative impact. Decorative production dashboards and the logo strip are gone.
- Projects (`work.html`) is a case file. One record is open. The blotter holds the other seven. A short walk moves through Arrendamex, the complaints classifier, and the LoRA lab.
- Services is three scoped offers. Package prices, week-count promises, and the comparison matrix are gone.
- About follows the career sequence from financial administration through operations, data science, and current AI study, and separates tools in use from tools being learned.
- Contact serves both audiences. The form opens an email draft after validation. It does not report a successful send.

## Case file

Approved interaction, implemented in `work.html`, `assets/styles.css`, and `initCasefile()` in `assets/main.js`. No new dependency.

- The page opens on Arrendamex when there is no hash. A hash such as `#lora` opens that record and does not get rewritten until the visitor chooses something else.
- Three steps sit on the open record: Problem, What I built, What is true. "Read the engineering" is a second layer for the stack, the limits, and a repository link when one exists. It is injected as a control only when JavaScript runs, so it is not a dead button in the no-JS page.
- "Walk through three" resets the step to Problem and moves Arrendamex, then the complaints classifier, then the LoRA lab, then back. If the open record is outside those three, the first press goes to Arrendamex.
- Filters (AI / ML, data engineering, automation, financial analytics) are secondary. A record can sit in more than one. If the open record is filtered out, the first remaining record is selected with `replaceState`.
- Arrow keys, Home, and End move the blotter. Enter opens the engineering notes. On a phone the list is the screen until a row is chosen; Back and Escape return to the list. Escape on a desktop closes the engineering notes. Escape still closes the mobile menu first.
- Without JavaScript the filters, steps, and engineering button stay hidden, and all eight records remain in the page in blotter order.
- The LoRA comparison is two labeled figures from the published lab (about 79% and about 77%, under 1% of parameters, about three quarters less persistent training memory). It is not a chart.
- Homepage featured work points at the same three records. The document-operations concept stays on the projects page as Planning.

Wording on the visible pages was tightened in the same pass (fewer slogan lines, no em dashes in titles or dates). The facts in `content-verification.md` were not changed. The homepage headline is now "Finance problems, then the system that carries them." That replaces the earlier slogan. It does not add a claim.

## Architectural decisions

- No React, Next.js, Tailwind, or new runtime libraries. The site stays one CSS file and one JS file so it can be hosted as static files.
- `work.html` was kept as the projects URL. Only the visible label changed to Projects.
- Header and footer remain duplicated in each HTML file. A build step would remove that duplication and was not worth adding for five pages.
- Open Graph title, description, and type are set. Canonical URLs, `og:url`, `og:image`, and a sitemap are omitted until a real domain exists.
- A `Person` JSON-LD block on the homepage points at GitHub and LinkedIn. It does not invent a website URL.
- The mobile menu uses the `hidden` attribute and `aria-expanded`. Escape closes it and returns focus to the button. Reduced motion shows content immediately instead of waiting on the scroll animation.
- Project metrics that appear on the site for the complaints classifier and the LoRA lab were taken from those public GitHub READMEs. The LoRA student ID in that README was not copied here.

## Contact behavior

`assets/main.js` used to call `preventDefault` and show “Message sent” with no request. That path was removed.

The form now:

- Validates name, email, inquiry type, and message.
- Associates errors with fields and a summary banner.
- Disables the button with “Opening email…” while the draft is created.
- Sets `window.location.href` to a `mailto:` link.
- Tells the visitor the site did not send the message.

A provider integration is documented in the README and is not stubbed with a fake endpoint or key.

## Content held back

See `content-verification.md` for the full register. The important holds:

- Arrendamex hours saved.
- Grupo Toka MAPE and the MXN recovery figure.
- Inveravocados case study.
- SynchroniCITY architecture, data, and repository.
- Resume file.
- Anything that would imply the document platform or credit-risk project already exists.

## Pending decisions

1. Approve or keep withholding the Arrendamex time saving and the Grupo Toka MAPE and recovery figures.
2. Decide whether SynchroniCITY may be described with any technical detail.
3. Confirm whether the Inveravocados study should return, and with which numbers.
4. Add a current resume file if it should be public.
5. Choose a production domain, then add canonical URLs, a social image, and a sitemap.
6. Choose a form provider if mailto is not enough.
7. Confirm Power BI and Streamlit wording if either should move between the “active use” and “project / coursework” groups.
8. Confirm whether English and Spanish should be listed again.

## Verification performed

Earlier pass, before the case file:



- `node --check assets/main.js` passed.
- A local HTML parse checked one `h1` per page, landmark elements, unique ids, and local links. No broken internal links.
- Browser checks at about 1280px and 390px: homepage, projects anchor, services FAQ, about, and contact.
- Empty contact submit showed field errors and did not claim delivery.
- A valid submit showed “Your email app should open with a draft” and did not show “Message sent”.
- Phone menu opened, moved focus into the menu, and Escape restored the closed state.
- No horizontal overflow on the measured desktop or phone widths.
- Not submitted to the W3C validator. No Lighthouse run, so no score is claimed.

## Not done

- No merge to `main`.
- No deployment.
- No pull request.

Case-file pass, after the interaction was built:

- `node --check assets/main.js` passed.
- Desktop, about 1280px: the blotter and one record sit side by side. "Walk through three" moved from Arrendamex to the complaints classifier and updated the URL. "What is true" and "Read the engineering" revealed the 58% note and the public repository link. The data-engineering filter left only Arrendamex and replaced the hash. ArrowDown moved selection to the complaints classifier. Enter opened its engineering notes. The open title fit inside the viewport.
- Phone, 390px: `#lora` opened the record with Back, and the list was hidden. "What is true" showed the two LoRA figures stacked. Back returned to the list and kept `#lora`. No horizontal overflow on either width.
- Homepage featured links are `#arrendamex`, `#complaints`, and `#lora`.
- The contact form was not submitted again, so no new email draft was opened.
- Claims in `content-verification.md` were not edited.
