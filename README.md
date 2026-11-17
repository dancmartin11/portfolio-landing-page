# Dan Castillo — Portfolio

Personal site for a Toronto-based data scientist working across data engineering, applied machine learning, and intelligent automation. It is written for two readers at once: hiring managers and people looking for scoped freelance help. Both sit inside one professional identity.

The site is static HTML, CSS, and JavaScript. There is no framework and no build step.

## Audience

- **Hiring.** AI Engineer, Machine Learning Engineer, Data Scientist, Data Engineer, and Analytics Engineer roles, especially in Toronto financial institutions, fintech, and technology-driven companies.
- **Freelance.** Business automation, data engineering, analytics infrastructure, and practical AI or ML prototypes.

## Site structure

```
portfolio-landing-page/
├── index.html          # Positioning, expertise, featured work, impact
├── work.html           # Case file: one open project, blotter for the rest
├── services.html       # Three scoped service categories
├── about.html          # Background, timeline, skills, principles
├── contact.html        # Direct links and a mailto draft form
├── assets/
│   ├── styles.css      # Design tokens and shared layout
│   ├── main.js         # Menu, reveal, clipboard, contact draft
│   └── favicon.svg
├── docs/
│   ├── content-verification.md
│   └── implementation-summary.md
└── README.md
```

Navigation labels are Home, Projects, Services, About, and Contact. The Projects page stays at `work.html` so existing links do not break.

## Technology

- Semantic HTML5
- One shared stylesheet (`assets/styles.css`)
- One shared script (`assets/main.js`), no runtime dependencies
- Inter and JetBrains Mono from Google Fonts

## Local development

From the repository root:

```bash
python -m http.server 5173
```

Open <http://localhost:5173>.

You can also open `index.html` directly. The contact draft and clipboard button are more reliable over HTTP than `file://`.

## Deployment

This is a static site. Any host that serves the folder as-is will work (Netlify, Cloudflare Pages, GitHub Pages, Azure Static Web Apps, or an internal web server). No build command. Publish the repository root.

Do not deploy from this branch until the content review in `docs/content-verification.md` is accepted.

After a production domain exists:

- Add `<link rel="canonical">` on each page.
- Add absolute `og:url` and `og:image` tags.
- Add `sitemap.xml` and reference it from `robots.txt`.

Those were left out on purpose so the site does not advertise a fictional domain.

## Contact form

There is no form backend. Submitting the form validates the fields in the browser and opens a `mailto:` draft to `danc.martin11@gmail.com`. The page never says the message was sent, because the site cannot know that.

To replace this with a real delivery service later:

1. Choose a provider you control (for example Formspree, Getform, or an Azure Function).
2. In `assets/main.js`, post `FormData` only after validation succeeds.
3. Show the delivered state only when the provider returns success.
4. Add that provider's spam control (honeypot, captcha, or equivalent).
5. Keep the plain email address on the page as a fallback.
6. Do not commit API keys. Use the host's environment or the provider's public form id, and document which one is safe to expose.

## Updating content

Copy lives in the HTML files. Shared header, footer, and calls to action are duplicated on each page and need to be edited together.

When a claim changes, update `docs/content-verification.md` in the same change. Do not publish metrics, client results, or project statuses that are still marked pending or removed.

Projects that are plans (`AI Document Operations Platform`, `Financial Credit Risk Modeling`) should stay labeled that way until there is a working implementation and, if relevant, a real repository link.

## Testing

```bash
node --check assets/main.js
python -m http.server 5173
```

Then check:

- Every primary nav link and in-page project anchor.
- The contact form with empty fields, a bad email, and a valid draft.
- Mobile width: open and close the menu, including Escape.
- Keyboard focus on links, the menu button, and form fields.
- That the contact page does not show a success state before an email is actually delivered.

No Lighthouse score is claimed here. Run one before launch if you want a number.

## Known limitations

- Contact delivery depends on the visitor's email app.
- Mobile navigation needs JavaScript. Footer links still work without it. Desktop navigation does not need JavaScript.
- Header and footer markup is copied across five files.
- Canonical URL, social preview image, sitemap, and a hosted resume file are not set up.
- Some business figures are intentionally absent until they are verified and approved. See the claim register.
- SynchroniCITY is described only in general terms because of a sponsor NDA.
- External fonts are loaded from Google Fonts.

## Later

- Confirm and, if approved, publish withheld outcome figures.
- Add a current resume file and link it from About and Contact.
- Approve any public SynchroniCITY description beyond the generic note.
- Restore the Inveravocados case study only after its figures and delivery claims are confirmed.
- Point the contact form at a verified form service.
- Add canonical URLs, Open Graph image, and a sitemap once the domain is chosen.
- Publish the document-operations platform and credit-risk project only when they exist.
- Consider a small include step if keeping five copies of the header becomes painful.
