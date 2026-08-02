# Asset Manifest

| Asset | Source / method | Status | Intended use | Restrictions |
| --- | --- | --- | --- | --- |
| `reference/tuppaman-logo-original-screenshot.jpg` | User supplied screenshot | Source reference | Brand verification | Do not publish as a web logo; request editable original |
| `assets/logos/tuppaman-primary-transparent.png` | Deterministic crop and background removal from supplied screenshot | Derivative preview | Light backgrounds | Preserve proportions; replace if original vector arrives |
| `assets/logos/tuppaman-primary-on-white.png` | Deterministic treatment from source screenshot | Derivative preview | Office docs / light fallback | Not an editable vector |
| `assets/logos/tuppaman-reversed-on-charcoal.png` | Deterministic colour treatment | Derivative preview | Dark fallback | Confirm gold/white treatment with client |
| `assets/logos/tuppaman-wolf-symbol-transparent.png` | Deterministic crop from source screenshot | Exploratory | Favicon / app icon exploration | Confirm it is authorised as a standalone mark |
| `assets/images/*.png` | AI generated scene studies | Retired from production asset set | Direction only | Do not ship as page backgrounds |
| `assets/people/tangi-iigonda-ceo-suit-cutout.png` | Identity-preserving edit of supplied CEO photos | Production candidate | About / leadership layer | Tangi Iigonda only; obtain final client approval before publishing |
| `assets/objects/*.png` | AI-generated, reviewed transparent object cutouts | Production candidate | Code-composed page layers | Not evidence of Tuppaman ownership, facilities or deployed products |
| `assets/webp/objects/*.webp` | Optimised derivatives preserving alpha | Production delivery | Next.js visual layers | Keep PNG masters; use declared dimensions |
| `assets/webp/people/*.webp` | Optimised identity-preserving CEO derivatives | Production candidate | About / leadership | Client approval required before publication |
| `assets/icons/*.svg` | Deterministically constructed coherent line icons | Production candidate | Solution navigation and metadata | One stroke system; decorative use must be hidden from assistive technology |
| `reference/design-directions/*.png` | AI generated website section references | Direction only | Build reference | Numbered trust frame and fake testimonial frame were excluded; do not lift generated logo pixels |
| `reference/html/` | Hand-built responsive HTML/CSS/JS reference | Build reference | Next.js implementation baseline | Do not ship as the final application |

## Responsive derivatives for build agent

Create WebP/AVIF derivatives during the build from each master PNG. Keep transparent alpha, provide 2x device-pixel-ratio variants where useful, and preserve the master PNGs in this pack. Never overwrite them.

## Production asset catalogue

| Master asset | Role | Suggested page use |
| --- | --- | --- |
| `assets/objects/soil-moisture-probe.png` | Transparent hardware cutout | Farming, irrigation, hero detail |
| `assets/objects/inline-irrigation-water-meter.png` | Transparent hardware cutout | Trust strip, water visibility |
| `assets/objects/irrigation-solenoid-valve.png` | Transparent hardware cutout | Precision irrigation |
| `assets/objects/solar-pump-controller.png` | Transparent hardware cutout | Climate-smart systems |
| `assets/objects/solar-water-pump-assembly.png` | Transparent product group | Impact and farming |
| `assets/objects/modular-aquaponics-grow-bed.png` | Transparent system cutout | Technology and agro-processing |
| `assets/objects/nutrient-dosing-manifold.png` | Transparent system cutout | Aquaponics and precision systems |
| `assets/objects/animal-feed-pellets-and-sack.png` | Transparent material cutout | Animal feed and manufacturing |
| `assets/objects/feed-processing-auger.png` | Transparent machinery cutout | Agro-processing |
| `assets/objects/precision-farming-drone.png` | Transparent hardware cutout | Agricultural technology |
| `assets/objects/rugged-farm-operations-tablet.png` | Transparent interface device | CRM/ERP and operational visibility |
| `assets/objects/farm-edge-computing-unit.png` | Transparent ICT hardware | ICT and sensor connectivity |
| `assets/objects/agricultural-sensor-test-board.png` | Transparent prototype cutout | R&D and sensing |
| `assets/objects/soil-research-sample-kit.png` | Transparent research group | R&D and insights |
| `assets/objects/consulting-notebook-and-plans.png` | Transparent editorial group | Consulting and training |
| `assets/objects/agricultural-supply-crates.png` | Transparent supply group | Goods and services |
| `assets/objects/wolf-head-portrait.png` | Conceptual transparent wolf | About and story |
| `assets/objects/wolf-standing-profile.png` | Conceptual transparent wolf | Hero or transition |
| `assets/objects/wolf-sculptural-howling.png` | Conceptual sculptural motif | Dark menu, footer or material accent |
| `assets/people/tangi-iigonda-ceo-suit-cutout.png` | Identity-preserving CEO portrait | About page lead portrait |
| `assets/people/tangi-iigonda-ceo-standing-suit-cutout.png` | Identity-preserving CEO portrait | Leadership card or brand page |
| `assets/images/hero-engineered-fields.png` | Coloured scene master | Home hero only |
| `assets/images/technology-aquaponics-system.png` | Coloured scene master | Technology backdrop or cropped panel |
| `assets/images/impact-climate-smart-site.png` | Coloured scene master | Impact section |
| `assets/images/brand-story-wolf-portrait.png` | Coloured scene master | About editorial option |
| `assets/images/contact-operations-yard.png` | Coloured scene master | Final inquiry banner |

Every raster master above has a matching WebP derivative under `assets/webp/` except the original CEO source photographs, which remain in `reference/ceo-originals/` and must never be used as generated assets.

The transparent masters are compositing assets. They can sit on bone, paper or charcoal sections. The coloured scene masters are intentional full-colour exceptions for the hero, technology, impact, story and final CTA, and should receive palette-controlled overlays in the build.

## Missing assets

- Authentic editable logo source (SVG, AI, EPS or vector PDF).
- Confirmed favicon instruction.
- Final client approval of CEO portrait treatment and any fuller CEO biography.
- Real farm, production, hardware or project photography.
- Proof documents for registrations and compliance.
- Approved partner logos and testimonial permissions.
