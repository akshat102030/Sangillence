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
| `src/components/naivisense/NaiviSenseHero.jsx` | Section `#overview` (`<h1>`) — balanced two-column hero with `NaiviSenseBrandMark`, dual CTAs (`#product-overview`, `#book-demo`) wired to shared section scroll navigation, and reduced-motion Framer entrance. |
| `src/components/naivisense/NaiviSenseHeroPreview.jsx` | Conceptual care workspace interface preview framed for the hero right column without fabricated telemetry. |
| `src/components/naivisense/NaiviSenseOverview.jsx` | Section `#product-overview` — product introduction (what/who/problem) and 3 concise value highlight cards. |
| `src/components/naivisense/navigation/NaiviSenseSidebar.jsx` | Connected sticky desktop left-side section navigation inside `.sg-naivisense-shell`. |
| `src/components/naivisense/navigation/NaiviSenseMobileNav.jsx` | Sticky horizontal scrollable section navigation bar below the Sangillence `Navbar` on `< 1024px`. |
| `src/components/naivisense/navigation/useActiveNaiviSenseSection.js` | `IntersectionObserver` reading-zone tracker, manual-click lock, bottom guard, and hash history sync. |
| `src/components/naivisense/navigation/scrollUtils.js` | Shared anchor scroll (`scrollIntoView` + `scroll-margin-top`), reduced-motion check, and hash validator. |
| `src/components/naivisense/WorkflowIntelligence.jsx` | Section `#workflow-intelligence` — six-stage connected care journey (`Child Profile` → `Progress Tracking`), non-diagnostic framing, and spotlight synthesis. |
| `src/components/naivisense/workflow/WorkflowJourney.jsx` | Ordered two-row connected stage grid on `md+` and connected vertical timeline on mobile. |
| `src/components/naivisense/workflow/WorkflowStage.jsx` | Accessible stage node (`<button>`) supporting desktop selection and inline mobile timeline expansion. |
| `src/components/naivisense/workflow/WorkflowStageDetail.jsx` | Selected-stage spotlight showing plain-language explanation, participants, next-stage connection, and illustrative preview. |
| `src/components/naivisense/workflow/WorkflowConnector.jsx` | Horizontal and vertical connector visuals styled with theme tokens. |
| `src/components/naivisense/NaiviSenseCapabilities.jsx` | Section `#capabilities` — three-column responsive capabilities frame. |
| `src/components/naivisense/NaiviSenseProductTour.jsx` | Section `#product-tour` — prominent Tour showcase launching the single interactive `NaiviSenseTour` instance and linking to `#book-demo`. |
| `src/components/naivisense/tour/NaiviSenseTour.jsx` | Controller for the 9-step data-driven Product Tour (`Step 01` → `09`), step bounds, optional completion storage, and `#book-demo` handoff. |
| `src/components/naivisense/tour/TourDialog.jsx` | Accessible portal modal dialog with body scroll lock, Escape/backdrop dismissal, Tab focus trapping, and close focus restoration. |
| `src/components/naivisense/tour/TourProgress.jsx` | Progress bar, step counter (`Step 0X of 09`), and direct step jump controls. |
| `src/components/naivisense/tour/TourStepContent.jsx` | Reduced-motion step renderer displaying grounded copy, conceptual preview frames, and Step 09 closing CTAs. |
| `src/components/naivisense/tour/TourNavigation.jsx` | Modal footer navigation (`Previous`, `Restart`, `Next`, `Finish Tour`). |
| `src/data/naivisense/productTour.js` | Centralized 9-step Product Tour content and `TOUR_COMPLETION_STORAGE_KEY`. |
| `src/components/naivisense/NaiviSenseDemo.jsx` | Section `#book-demo` — two-column Book a Demo experience pairing walkthrough expectations/verified contact info with `DemoRequestForm`. |
| `src/components/naivisense/demo/DemoRequestForm.jsx` | Client-validated form with first-invalid focus, duplicate-submit guard, privacy notice, and truthful state handling. |
| `src/components/naivisense/demo/DemoFormField.jsx` | Accessible label/input/select/textarea wrapper with `aria-invalid`, `aria-describedby`, and character limits. |
| `src/components/naivisense/demo/DemoSubmissionStatus.jsx` | Live `status`/`alert` feedback for submitting, backend confirmation, or missing-backend `mailto:` fallback. |
| `src/services/demoRequestService.js` | Submission adapter (`VITE_DEMO_API_URL` + `AbortController` timeout + truthful `sangillence@gmail.com` fallback). |
| `src/utils/demoFormValidation.js` | Pure field normalization, character limits, options, and validation rules. |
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

## 4. Connected Internal Navigation (Prompt 09)

- Desktop (`>= 1024px`) renders `.sg-naivisense-sidebar` as a sticky column inside `.sg-naivisense-shell` (`top: calc(var(--sg-navbar-height) + var(--sg-space-6))`), stopping cleanly above the shared `Footer`.
- Mobile & tablet (`< 1024px`) transform the sidebar into `.sg-naivisense-mobile-nav`, sticky beneath the Sangillence `Navbar` (`top: var(--sg-navbar-height)`) with horizontal pill scrolling and scroll offsets of `calc(var(--sg-navbar-height) + 3.5rem)`.
- `useActiveNaiviSenseSection` uses a single `IntersectionObserver` (`rootMargin: '-18% 0px -45% 0px'`) with a `scrollend`/timeout click lock and bottom-of-page guard (`book-demo`) so manual scrolling updates active state cleanly while click-navigation does not flicker.
