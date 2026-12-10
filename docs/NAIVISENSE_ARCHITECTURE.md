# NaiviSense Product Page Architecture (Prompt 07)

## 1. Parent-Product Integration

NaiviSense is integrated as a flagship product presented by **Sangillence** inside the shared application router (`src/routes/AppRoutes.jsx`) at `/naivisense` (`ROUTE_PATHS.NAIVISENSE`).

- **Shared Chrome:** Rendered inside `CorporateLayout` with `productContext={{ label: 'NaiviSense', path: ROUTE_PATHS.NAIVISENSE }}`.
- **Single Navbar:** The shared `Navbar` keeps the official Sangillence logo and links while rendering a subtle `NaiviSense` product pill beside the Sangillence brand.
- **Typographic Product Identity:** Because no dedicated NaiviSense logo image asset exists in the repository, `NaiviSenseBrandMark` renders `"Sangillence presents NaiviSense"` cleanly using semantic design tokens.

## 2. File Structure

| File | Responsibility |
| --- | --- |
| `src/pages/NaiviSensePage.jsx` | Page composition mapping `naiviSenseSections`, setting title/meta/canonical, and hosting `.sg-naivisense-layout` structure. |
| `src/data/naivisense/sections.js` | Single source of truth for section IDs, labels, surfaces, brand strings, and metadata (`NAIVISENSE_BRAND`, `naiviSenseSections`, `naiviSenseMeta`). |
| `src/components/naivisense/shared/NaiviSenseSection.jsx` | Reusable semantic section wrapper built on `SectionContainer` with `scroll-margin-top` offset for sticky navigation. |
| `src/components/naivisense/shared/NaiviSenseSectionHeader.jsx` | Consistent heading block wrapping `SectionHeader` with landmark `headingId`. |
| `src/components/naivisense/shared/NaiviSenseBrandMark.jsx` | Typographic `"Sangillence presents NaiviSense"` product identifier. |
| `src/components/naivisense/NaiviSenseHero.jsx` | Section `#overview` (`<h1>`) — balanced two-column hero with `NaiviSenseBrandMark`, dual CTAs (`#product-overview`, `#book-demo`), and reduced-motion Framer entrance. |
| `src/components/naivisense/NaiviSenseHeroPreview.jsx` | Conceptual care workspace interface preview framed for the hero right column without fabricated telemetry. |
| `src/components/naivisense/NaiviSenseOverview.jsx` | Section `#product-overview` — product introduction (what/who/problem) and 3 concise value highlight cards. |
| `src/components/naivisense/WorkflowIntelligence.jsx` | Section `#workflow-intelligence` — ready for Prompt 10 content & workflow refinement. |
| `src/components/naivisense/NaiviSenseCapabilities.jsx` | Section `#capabilities` — three-column responsive capabilities frame. |
| `src/components/naivisense/NaiviSenseProductTour.jsx` | Section `#product-tour` — ready for Prompt 11 interactive product tour. |
| `src/components/naivisense/NaiviSenseDemo.jsx` | Section `#book-demo` — ready for Prompt 12 Book a Demo conversion workflow. |
| `src/components/naivisense/index.js` | Barrel export for NaiviSense sections and shared helpers. |

## 3. Section Order & Stable Anchor IDs

| Order | ID | Label | Surface | Future Prompt |
| --- | --- | --- | --- | --- |
| 1 | `overview` | Overview | `default` | Prompt 08 (Hero & Intro) |
| 2 | `product-overview` | Product Overview | `alt` | Prompt 08 / Verified Content |
| 3 | `workflow-intelligence` | Workflow Intelligence | `default` | Prompt 10 |
| 4 | `capabilities` | Capabilities | `alt` | Verified Capabilities |
| 5 | `product-tour` | Product Tour | `default` | Prompt 11 |
| 6 | `book-demo` | Book a Demo | `alt` | Prompt 12 |

## 4. Preparation for Prompt 09 (Internal Sidebar Navigation)

- Every section receives its `id` and `scroll-margin-top: calc(var(--sg-navbar-height) + var(--sg-space-6))` via `.sg-naivisense-section` in `src/styles/components.css`.
- `naiviSenseSections` matches the exact DOM render order in `NaiviSensePage`.
- `.sg-naivisense-page` + `.sg-naivisense-content` provide clean non-scrolling wrappers without nested scrollbars so Prompt 09 can add the sibling left-side navigation column (`--sg-sidebar-width`) cleanly.
