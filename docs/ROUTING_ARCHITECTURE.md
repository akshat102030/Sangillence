# Sangillence Routing & Navigation Architecture

## 1. Overview

Application routing is centralized under `src/routes/` and rendered by `App` in `src/App.jsx` inside `<BrowserRouter>` alongside `<ScrollManager />` and `<AppRoutes />`.

All route strings are defined once in `ROUTE_PATHS` (`src/routes/routePaths.js`) and shared across route registration (`src/routes/AppRoutes.jsx`), route group metadata (`src/routes/routeConfig.js`), navbar links (`src/config/navigation.js`), and fallback navigation (`src/pages/NotFoundPage.jsx`).

## 2. Core Files

| File | Responsibility |
| --- | --- |
| `src/App.jsx` | Mounts `<BrowserRouter>`, `<ScrollManager />`, and `<AppRoutes />`. |
| `src/routes/routePaths.js` | Authoritative `ROUTE_PATHS` constants for every active URL pattern. |
| `src/routes/routeConfig.js` | Structured `routeGroups` inventory and `PRESERVE_SCROLL_PATTERNS`. |
| `src/routes/AppRoutes.jsx` | `React.lazy` page imports, `<Suspense fallback={<RouteFallback />}>`, layout groups, redirects, and `*` 404 fallback. |
| `src/routes/ScrollManager.jsx` | Client-side scroll restoration (`#hash`, `POP` back/forward preservation, protected multi-step/exam paths, top-of-page default). |
| `src/routes/RouteFallback.jsx` | Accessible `role="status"` loading indicator for lazy-loaded route transitions. |
| `src/layouts/CorporateLayout.jsx` | Shared layout (`Navbar`, `<main><Outlet /></main>`, `Footer`) for company and upcoming flagship product pages. |
| `src/layouts/SoboLayout.jsx` | Shared layout (`Navbar`, `<main><Outlet /></main>`, `Footer`) for SOBO landing, portal access, school entry, and legacy login. |
| `src/layouts/Layout1.jsx` | Legacy layout retained as a barrel export in `src/layouts/index.js` for backward compatibility. |
| `src/pages/NotFoundPage.jsx` | Accessible theme-aware 404 page rendered inside `CorporateLayout` for unmatched URLs. |
| `src/config/navigation.js` | Desktop and mobile navbar link configuration bound directly to `ROUTE_PATHS`. |

## 3. Verified Route Inventory

### Entry & Redirects

| Path | Behavior | Notes |
| --- | --- | --- |
| `/` (`ROUTE_PATHS.ROOT`) | `<Navigate to="/ai-hackathon" replace />` | Preserves current default landing redirect. |
| `/home` (`ROUTE_PATHS.HOME`) | `<Navigate to="/ai-hackathon" replace />` | Preserves legacy `/home` alias. |

### Corporate Layout (`CorporateLayout`)

Shares the sticky `Navbar` and `Footer`.

| Path | Component | Dynamic Params | Notes |
| --- | --- | --- | --- |
| `/naivisense` | `NaiviSensePage` | — | Flagship NaiviSense product architecture (`productContext` pill in Navbar). |
| `/sobo/archive` | `SoboArchivePage` | — | Dedicated SOBO'25 historical archive (`CorporateLayout`; static path outranks `/sobo/:schoolId`). |
| `/about` | `AboutPage` | — | Company identity & information. |
| `/careers` | `CareersPage` | — | Careers listings. |
| `/contactUs` | `ContactUsPage` | — | Contact page (URL preserved for external links). |
| `/mentorship` | `MentorShipPage` | — | Mentorship showcase; `#courses-section` and links to `/jee-trajectory-predictor`. |
| `/olympiad` | `OlympiadPage` | — | Olympiad overview & champions. |
| `*` | `NotFoundPage` | — | Unknown-route 404 fallback (lowest React Router rank). |

### SOBO Portal Layout (`SoboLayout`) & Standalone Examination / Result Routes

| Path | Layout | Component | Params & Query Contract |
| --- | --- | --- | --- |
| `/sobo` | `SoboLayout` | `SoboLandingPage` | — |
| `/sobo/access` | `SoboLayout` | `SoboPage` | Default `schoolId` fallback (`'SOBO'`) when `:schoolId` is absent. |
| `/sobo/:schoolId` | `SoboLayout` | `SoboPage` | `:schoolId` (e.g., `/sobo/school_a`) configures school-specific SOBO access. |
| `/studentLogin` | `SoboLayout` | `StudentLoginForm` | Legacy URL alias retained with Navbar + Footer (`Announcement` links here). |
| `/sobo/:schoolId/EXAM_PAGE` | Standalone (`none`) | `SoboExamPage` | `:schoolId` + query params forwarded by `SoboPage` (`school`, `name`, `dob`, `rollNo`, `class`, `section`). Rendered chrome-free without corporate Footer distraction. |
| `/student-login` | Standalone (`none`) | `StudentLoginForm` | Direct student result login form. |
| `/student-dashboard/:resultId` | Standalone (`none`) | `StudentDashboard` | `:resultId` loads and renders student cognitive report + downloadable certificate. |

### Independent Programmes (`page-owned`)

| Path | Component | Layout / Behavior |
| --- | --- | --- |
| `/explora` | `ExploraPage` | Self-contained programme page with its own `.explora-navbar` and sections. |
| `/ai-hackathon` | `AiHackathonPage` | Self-contained landing page for AI Synergy Hackathon 2026. |
| `/jee-trajectory-predictor` | `MentorshipTestPage` | Interactive predictor flow; uses `/new/student` flow / mentorship entry points. |
| `/new/student` | `JeePredictionForm` | Standalone JEE prediction registration form. |

## 4. Navigation Configuration Sync

`src/config/navigation.js` imports `ROUTE_PATHS` so every navbar link (`NaiviSense`, `SOBO`, `Mentorship`, `Olympiad`, `About`, `Careers`, `Contact`) and `brandConfig.homePath` (`ROUTE_PATHS.ROOT`) maps to an active route in `AppRoutes.jsx`. Legacy `Home` and `Explora` tabs remain omitted from top navigation while `/`, `/home`, `/ai-hackathon`, and `/explora` stay directly accessible by URL.

## 5. Scroll Restoration (`ScrollManager`)

`ScrollManager` (`src/routes/ScrollManager.jsx`) runs on `pathname`, `hash`, and `navigationType` updates:

1. **Hash links (`#target`):** Smoothly scrolls to `document.getElementById(hash.slice(1))` when found.
2. **Browser Back/Forward (`POP`):** Returns early so browser scroll restoration is preserved.
3. **Protected Flows (`PRESERVE_SCROLL_PATTERNS`):** Skips forced resets on `/sobo/:schoolId/EXAM_PAGE`, `/jee-trajectory-predictor`, and `/student-dashboard/:resultId`.
4. **Standard Forward Transitions:** Resets scroll to `(0, 0)`.

## 6. Code Splitting

`src/routes/AppRoutes.jsx` uses `React.lazy` for page modules inside `<Suspense fallback={<RouteFallback />}>`, keeping heavy Three.js (`SoboLandingPage`), PDF/Canvas/Chart (`StudentDashboard`), and standalone programme bundles split from the initial corporate entry chunk.

## 7. NaiviSense Integration

- `ROUTE_PATHS.NAIVISENSE` (`/naivisense`) is registered inside `AppRoutes.jsx` under `CorporateLayout` with `productContext={{ label: 'NaiviSense', path: ROUTE_PATHS.NAIVISENSE }}`.
- `src/config/navigation.js` exposes the `NaiviSense` desktop/mobile nav link.
- Detailed section architecture is documented in `docs/NAIVISENSE_ARCHITECTURE.md`.

## 8. Deployment & SPA Deep-Link Fallback

- **Vercel (`vercel.json`):** Configured with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`, enabling direct refreshes and deep links for all nested and dynamic routes (`/sobo/school_a`, `/about`, `/student-dashboard/:resultId`, `/sobo/SOBO/EXAM_PAGE`).
- **GitHub Pages note (`package.json`):** `package.json` lists `"homepage": "https://princekr969.github.io/Sangillence"` and `"deploy": "gh-pages -d dist"`. If deploying to GitHub Pages instead of Vercel in the future, static hosting would require an explicit `404.html` redirect shim and matching basename handling; Vercel remains the active SPA rewrite configuration.
