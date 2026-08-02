# Tuppaman Website Starter Pack

## Operating mode

Starter-only. This pack is the source of truth for a future build agent. It is **not** a production website, and no deployment, domain connection, analytics, form provider, or public claim is authorised by this pack.

## Reading order

1. `SYSTEM.md`
2. `PRODUCT.md`
3. `BRAND.md`
4. `BUILD_PLAN.md`
5. `CONTENT_PLAN.md`
6. `ASSET_MANIFEST.md`
7. `PROOF.md`

## Exact deliverable

Build a responsive, multi-page Tuppaman marketing website in the approved bone / ink / bronze visual system. It should make an informed visitor understand Tuppaman's agricultural, technology, manufacturing, ICT and delivery capabilities, then start a tender or partnership inquiry.

## Required routes

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Brand, proof, capability overview and primary conversion | Required |
| `/about` | Brand story, operating philosophy and verified company background | Required |
| `/solutions` | Overview of seven service capabilities | Required |
| `/solutions/[slug]` | One focused page for each approved capability | Required |
| `/technology` | Agricultural systems, aquaponics, sensors and CRM/ERP positioning | Required |
| `/insights` | Editorial index, empty state until real articles exist | Required |
| `/insights/[slug]` | Article template only; publish only verified editorial content | Required |
| `/contact` | Tender and partnership inquiry | Required |
| `/brand` | Public brand system and approved downloads | Required |
| `/privacy` | Privacy notice after legal details are supplied | Required before launch |
| `/terms` | Terms / enquiry disclaimer after legal review | Required before launch |
| `/sitemap` | Human-readable route directory | Required |
| `/sitemap.xml`, `/robots.txt` | Search-engine controls | Required |
| `/404`, `/500` | Recovery and failure experiences | Required |

## Identity and asset rules

- `reference/tuppaman-logo-original-screenshot.jpg` is the only supplied identity source.
- Use `assets/logos/tuppaman-primary-transparent.png` for dark-on-light placement. Do not redraw, retype or prompt-generate the logo.
- The supplied screenshot is insufficient for an official editable SVG. Do not claim one exists. Request the original AI/EPS/SVG/PDF artwork before launch.
- The production image system is modular. Use individual transparent cutouts from `assets/objects/` and `assets/people/` as layerable build ingredients. Do not use a generated scene as a final page background.
- `assets/images/` contains retired direction-only scene studies, not production website assets.
- The approved CEO identity is **Tangi Iigonda**. Use only supplied or identity-preserving portraits that are labelled in the asset manifest.
- Design references in `reference/design-directions/` guide hierarchy and rhythm only. Overlay the actual logo asset in production; do not copy logo pixels from those mockups.

## Interaction rules

- Desktop navigation: compact text links; mobile navigation: two horizontal lines, not a three-line hamburger.
- Hero composition is image-first with copy bottom-left or centred low. Do not default to left-copy/right-image sections.
- Use one primary bronze action per page. Secondary actions are outline or underlined links.
- Respect `prefers-reduced-motion`. If motion is used, limit it to parallax image drift and staggered float-up entrances.
- Build to WCAG 2.2 AA contrast and keyboard navigation.

## Factual restrictions

- Do not publish BIPA, NamRA, tender-ready, registration, compliance, production, client, sustainability, staff, or result claims without evidence supplied by Tuppaman.
- Do not invent addresses, founders, legal registration details, phone numbers, social links, sector clients, partner logos, metrics, testimonials, software screenshots or tender awards.
- Do not present generated imagery as real Tuppaman sites, staff or equipment.

## Autonomous execution loop

Implement one route or reusable system at a time, test desktop and mobile, run lint/type/build checks, inspect visual output, record evidence in `PROOF.md`, then commit only intentional work.

## Release gate

Release only after authentic logo artwork, registration/compliance evidence, legal/contact details, destination URLs, real testimonials (if any), privacy terms, inquiry routing, accessibility review and production-domain authority are supplied and verified.
