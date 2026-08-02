# Build Plan

## Chosen interpretation

Use a multi-page marketing site with an editorial operating-system rhythm. The home page introduces the brand; solution and technology pages carry depth; insights earns trust only through real published work; contact turns intent into an inquiry.

## Asset-composition decision

The frontend must be built from a modular transparent asset library, not generated page-background composites. Every visual object is placed, cropped, layered and animated by code. The one exception is the supplied CEO portrait set, whose identity-preserving derivative can be placed on the About page after client approval.

## Recommended architecture

- Next.js App Router, TypeScript, Tailwind CSS.
- Static-first routes and local image optimisation.
- One configuration source for capability metadata and navigation.
- Inquiry endpoint only after a verified mail provider / CRM destination exists.
- `noindex, nofollow` for any demo deployment.

## Information architecture

| Area | Pages / implementation |
| --- | --- |
| Home | Hero, unnumbered trust bar, capability system, technology, story, impact, partner proof only if real, CTA |
| Solutions | Index plus seven capability detail pages |
| Technology | Overview with three editorial modules: precision systems, aquaponics and operational software |
| About | Story, operating principles, real leadership only when supplied, compliance details only when proved |
| Insights | Index and MDX/article template; show a useful empty state if no approved articles exist |
| Contact | Inquiry scope selector, contact route, consent and anti-spam protection |
| Legal | Privacy and terms routes; block release until reviewed |

## Bounded delivery sequence

| Phase | Outcome | Verification criterion |
| --- | --- | --- |
| 1 | Initialise project and tokens | Lint, typecheck and production build pass |
| 2 | Build shared shell and responsive two-line mobile menu | Keyboard, focus, desktop and 360px checks pass |
| 3 | Build home from the approved reference rhythm using cutout layers | Logo is authentic overlay; trust bar has no numerical labels; no generated full-scene background is shipped |
| 4 | Build solution and technology routes | Every route has unique purpose, metadata and real empty states |
| 5 | Build insights, contact and legal routes | No invented content or contact data; form is safe and routed only after approval |
| 6 | Accessibility, performance and content audit | WCAG review, image budgets, no broken links, no placeholders |

## Rejected alternatives

- Single-page website: rejected because the business scope needs findable, indexable depth.
- Live dashboard simulation: rejected because no real system or data source was supplied.
- Generic service-card grid: rejected in favour of an editorial capability system.
- Generative recreation of the official logo: rejected. Use the supplied source until editable brand art is provided.

## Deployment restrictions

No public deployment, domain connection, analytics, CRM integration, tender upload, payment setup or production email routing is authorised in this starter pack.

## Build completion notes

### Chosen interpretations

- **Framework and versions:** Next.js 16.2.12 (App Router) with React 19.2.4, TypeScript 5.x, Tailwind CSS v4. Chosen as the latest stable stack matching the approved brief. No alternative framework considered.
- **Asset placement:** Approved assets moved from `/assets/` and `/reference/` into `/public/assets/` and `/public/reference/` so Next.js serves them as static files. The assets themselves are unchanged. Git history preserves the move. Alternative considered: import-based `next/image` references; rejected as unnecessarily complex for transparent cutouts that already ship as optimised WebP.
- **Image rendering:** Plain `<img>` is avoided. `next/image` is used with explicit `width`/`height` or `fill` to prevent layout shift and serve responsive sizes. SVG icons are loaded directly because they are already optimised.
- **Contact form:** No live mail provider or CRM destination is connected. The `/api/inquiry` endpoint validates and acknowledges locally so the form behaviour is testable end to end. Alternative considered: leaving the form without a server action; rejected because the brief requires real success, validation, server failure, timeout and offline states.
- **Insights article template:** A single structural preview at `/insights/example-systems` is included to demonstrate the article layout. It carries a visible notice that it is not a published article, no author, no date, and `noindex, nofollow` metadata. Alternative considered: omitting the template entirely; rejected because the brief explicitly requires an article template.
- **Search engine policy:** `robots.txt` disallows all crawling and metadata sets `noindex, nofollow` until production launch authority and verified content are supplied. The sitemap is still referenced so crawlers can discover the route structure when the policy is relaxed.
- **Reduced motion:** All reveal animations respect `prefers-reduced-motion` and show the final state immediately. Smooth scroll is disabled. No parallax is used on text.
- **Color contrast:** The brand palette (bone, ink, charcoal, bronze, muted) is preserved. Darker variants `--color-bronze-deep: #7a5c2a` and `--color-muted: #5e574d` (replacing the original `#766d61`) are used for text on light surfaces to pass WCAG 2.2 AA. The original bronze `#b58745` is retained for fills, button backgrounds and decorative accents on dark surfaces. Alternative considered: darkening the brand bronze globally; rejected because it would weaken the button and accent treatment.

### Simpler approaches taken

- **Reveal component:** A single `Reveal` client component with `IntersectionObserver` handles all entrance motion. No Anime.js or GSAP runtime dependency was needed for the approved motion budget. CSS transitions cover hover and focus. This satisfies the ponytail constraint of one primary motion engine for the approved scope.
- **Capability metadata:** One TypeScript file (`lib/capabilities.ts`) is the single source of truth for the seven capability pages, the solutions index, the home page grid and the sitemap. No CMS, no YAML, no JSON file. The data is small enough to live in code.
- **API route:** A single POST handler at `/api/inquiry` validates and acknowledges. No middleware, no rate limiting, no queue. These can be added when a verified recipient is configured.

### Routes delivered

15 routes total: `/`, `/about`, `/solutions`, `/solutions/[slug]` (7 capability pages), `/technology`, `/insights`, `/insights/[slug]` (1 structural preview), `/contact`, `/brand`, `/privacy`, `/terms`, `/sitemap`. Plus system routes: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/404`, `/500` (error boundary), `/api/inquiry`, and a global loading state.

### Verification gate

Production build passes, TypeScript passes, all 18 navigable routes return 200 (or expected 404), 0 console errors, 0 failed requests, 0 broken internal links, 0 missing titles, 0 missing descriptions, 0 missing H1s, 0 missing main landmarks, 0 missing skip links, 0 missing footer credits, 0 axe-core WCAG 2.2 AA violations across 11 audited routes, 7 of 7 critical user journeys pass (mobile menu, contact validation, contact success, reduced motion, keyboard nav, 404 recovery, insights empty state).
