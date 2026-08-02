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
