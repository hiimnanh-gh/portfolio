# Routing, Layouts & Providers Guide (Batch V2.03)

This document describes the client-side routing architecture, shared layouts, application providers, scroll restoration, WebGL route cleanup and Vercel SPA rewrite configuration for Đào Nguyên Anh's multipage portfolio.

---

## 1. Routing Technology

- **Library:** `react-router` (`^8.5.5`, modern data-router APIs compatible with React 19 and Vite 8).
- **History mode:** Browser history via `createBrowserRouter` and `RouterProvider` — clean URLs only (no `HashRouter`).
- **Router creation:** Defined once at module scope in `src/app/router.jsx` outside React render cycles. Changing language, theme, audio or toast state never recreates the router or remounts the active route tree.

---

## 2. Official Route Map & Ownership

| Path | Page Module | Lazy-loaded | Primary Ownership |
| --- | --- | --- | --- |
| `/` | `src/pages/home/HomePage.jsx` | Eager (fast initial LCP) | Hero + 3D motor sequence (`drive.js` dynamic), 5-discipline directory, featured projects summary, About/Contact entry points |
| `/about` | `src/pages/about/AboutPage.jsx` | Yes | Personal intro, employment availability, work experience, CMC University (degree pending), IELTS 6.0, student club leadership & interests |
| `/development` | `src/pages/development/DevelopmentPage.jsx` | Yes | Public project catalog (`?category=` synced via `URLSearchParams`), qualitative 6-category skill matrix, 3D particle sculpture (`particleEngine.js` dynamic) |
| `/robotics` | `src/pages/robotics/RoboticsPage.jsx` | Yes | Robotics education & simulation scope, honest limitations, standalone 3D electric motor showcase (`MotorShowcase` reusing `drive.js`), interactive `SensorLab` |
| `/embedded` | `src/pages/embedded/EmbeddedPage.jsx` | Yes | Embedded Systems & IoT learning journey, C/C++/Arduino/ESP32/STM32 topics, software/firmware vs physical hardware note, `SmartHome Ultra` link |
| `/teaching` | `src/pages/teaching/TeachingPage.jsx` | Yes | Programming instruction & curriculum development areas, independent non-summed stats (`6`, `6`, `20`), 3-stage `TeachingRoadmap`, link to Robotics sensor lab |
| `/creative` | `src/pages/creative/CreativePage.jsx` | Yes | Music, photography, student filmmaking roles, student music club leadership & personal interests |
| `/contact` | `src/pages/contact/ContactPage.jsx` | Yes | Approved public contact channels (Email + Copy toast, Phone, Zalo, GitHub, Facebook) and interactive XY Cable `Plotter` |
| `/projects/:slug` | `src/pages/project-detail/ProjectDetailPage.jsx` | Yes | Canonical public project dossier wrapped in `ProjectLayout`, direct-entry support, on-demand `LiveDemoEmbed` for `devtools-suite`, localized not-found state for unknown slugs |
| `*` | `src/pages/not-found/NotFoundPage.jsx` | Yes | Accessible localized client-side 404 interface preserving the requested URL |

Canonical route constants and `getProjectPath(slug)` (backed by React Router's `generatePath`) live in `src/shared/routes/routePaths.js` and are re-exported at `src/app/routes/routePaths.js`.

### Legacy Single-Page Hash Compatibility

`MainLayout` translates known legacy single-page hash links using `navigate(target, { replace: true })` so previously shared bookmarks continue working without polluting history:

- `/#hero` → `/`
- `/#works` → `/development`
- `/#capabilities` → `/development`
- `/#teaching` → `/teaching`
- `/#sensor-lab` → `/robotics`
- `/#contact` → `/contact`

Accessibility anchors (`#main-content`) and unknown fragments are never intercepted.

---

## 3. Application Entry Flow

```text
src/main.jsx
  ├── Imports global CSS (@/styles/index.css, studio.css, motion.css)
  └── Renders <StrictMode><App /></StrictMode>
        └── src/app/App.jsx
              └── <AppProviders>
                    ├── LanguageProvider
                    ├── ThemeProvider
                    ├── AudioProvider
                    └── ToastProvider (+ single global <Toast />)
                          └── <RouterProvider router={router} />
                                └── MainLayout (<SkipLink />, <Navbar />, <main><Outlet /></main>, <SiteFooter />, <ScrollRestoration />)
```

---

## 4. Shared Layouts

### `MainLayout` (`src/app/layouts/MainLayout.jsx`)
- Renders one skip-to-content link (`#main-content`), one persistent `<Navbar />`, one `<main id="main-content" tabIndex={-1}>`, and one lightweight `<SiteFooter />`.
- Never mounts the heavy XY Cable `Plotter` globally.
- Synchronizes localized document `<title>`, `<meta name="description">`, `<link rel="canonical">`, and `<html lang>` on route or language changes while guaranteeing strictly one description and one canonical tag.
- Moves focus to `<main id="main-content">` (`preventScroll: true`) only when `location.pathname` changes (never on initial load, language/theme toggle, or `?category=` updates).
- Renders a subtle non-blocking loading bar during lazy chunk fetches (`navigation.state === "loading"`).

### `ProjectLayout` (`src/app/layouts/ProjectLayout.jsx`)
- Rendered inside `MainLayout`'s `<Outlet />` (never creates a second `<main>` landmark).
- Provides a reliable Back-to-projects `<Link to="/development">` that always works for direct-entry visitors rather than calling `navigate(-1)`.
- Displays consistent reading width (`max-w-[1120px]`) and sequential Previous / Next public project pagination.

---

## 5. Provider Hierarchy, Custom Hooks & Storage Keys

Context definitions and hooks live in `src/shared/contexts/` so feature modules consume them without importing `src/app/` and without triggering React Fast Refresh ESLint warnings.

| Provider (`src/app/providers/`) | Hook (`src/shared/contexts/`) | Storage Key | Default | Responsibilities |
| --- | --- | --- | --- | --- |
| `LanguageProvider` | `useLanguage()` | `portfolio_lang` | `"vi"` | Bilingual VI/EN state (`normalizeLang`, `getLocale`, `getProfileView`), updates `<html lang>`, preserves active route and query params |
| `ThemeProvider` | `useTheme()` | `portfolio_theme` | `"system"` | Tracks `"dark" \| "light" \| "system"`, observes `prefers-color-scheme` with cleanup, sets `<html data-theme>` and `data-theme-preference` |
| `AudioProvider` | `useAudio()` | `portfolio_audio` | `"false"` | Optional interface cues. Web Audio starts only on a user gesture. The Creative piano has separate controls. |
| `ToastProvider` | `useToastActions()`, `useCopiedEmail()`, `useToastContext()` | None | `""` | Single global `<Toast />` region, `copyEmail()` helper, timer cleanup, split action/state contexts to prevent app-wide re-renders |

---

## 6. Scroll Restoration

`MainLayout` mounts React Router's `<ScrollRestoration getKey={(loc) => loc.pathname} />`:

- Forward navigation to a new pathname begins at the top (`y = 0`).
- Browser Back and Forward restore the previous route's scroll position.
- Query-only changes such as `/development?category=frontend` share the same `pathname` key, so filtering does not unexpectedly reset scroll position.
- Language and theme switches do not alter route history or force scroll to top.

---

## 7. Project Slug Resolution & Route Error Handling

- `/projects/:slug` resolves `getProjectBySlug(slug)` and `localizeProject(raw, lang)` directly from `src/content/`.
- Only approved public projects from V2.02 are resolvable; restricted or unknown slugs display a localized Project Not Found state inside `ProjectLayout` without redirecting silently.
- `RouteErrorBoundary` (`src/app/errors/RouteErrorBoundary.jsx`) catches unexpected route render errors and lazy-chunk failures, showing localized Retry, Reload, and Return Home actions without exposing raw stack traces, internal file paths, or environment variables.

---

## 8. Lazy-Loading Strategy & WebGL Route Cleanup

- Non-home routes are loaded dynamically via `lazy` route definitions in `src/app/router.jsx`.
- Heavy rendering engines (`drive.js`, `particleEngine.js`, `SensorLab`) remain behind secondary dynamic imports so visiting `/` never loads particle, sensor-lab, education, or plotter bundles.
- Every WebGL2 and Canvas subsystem (`DriveSequence`, `MotorShowcase`, `drive.js`, `useParticleRenderer`, `particleEngine.js`, `useRobotSimulation`, `usePlotter`, `SignalField`, `ChapterFlow`) cleans up on unmount:
  - Cancels `requestAnimationFrame` handles and timers.
  - Disconnects `IntersectionObserver`, `ResizeObserver`, and `MutationObserver` instances.
  - Removes window/document/pointer listeners and aborts pending async imports.
  - Deletes GPU buffers, VAOs, shader programs, and calls `gl.getExtension("WEBGL_lose_context")?.loseContext()` so repeated route transitions never accumulate WebGL contexts.

---

## 9. How to Extend the Multipage App

1. **Create a new page:** Add `src/pages/<name>/<Name>Page.jsx` with one `<h1>` (using `PageIntro` or a dedicated heading) and localized copy from `src/content/locales/{vi,en}/`.
2. **Register the route:** Add the canonical constant to `src/shared/routes/routePaths.js` and register a `lazy` child route in `src/app/router.jsx`.
3. **Add route metadata:** Add VI/EN title and description entries in `src/content/locales/{vi,en}/pages.js` and map the path in `src/app/routes/routeMetadata.js`.
4. **Add navigation links:** Add the entry to `src/app/routes/navigation.js` / `src/features/navigation/Navbar.jsx` and run `npm run validate:content`, `npm run lint`, and `npm run build`.

---

## 10. Vercel SPA Rewrites

`vercel.json` configures a safe extension-excluding SPA rewrite for Vite:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    {
      "source": "/((?!assets/|.*\\.[a-zA-Z0-9]+$).*)",
      "destination": "/index.html"
    }
  ]
}
```

- Deep links (`/about`, `/development`, `/robotics`, `/embedded`, `/teaching`, `/creative`, `/contact`, `/projects/:slug`, unknown extensionless routes) serve `/index.html` so React Router renders the matched page or client-side 404 UI.
- Static assets (`/assets/*`, `/favicon.svg`, `/robots.txt`, `/sitemap.xml`, `/arm-studio.webp`) bypass the rewrite and retain their native MIME types.
- Missing static files with extensions (including excluded `/Nguyen_Anh_CV.pdf`) are **not** rewritten to `/index.html` and return HTTP 404.

---

## 11. Known Limitations & Future Batches

- Client-side `NotFoundPage` renders a localized 404 interface for unknown extensionless routes, while static SPA hosting serves `/index.html` with HTTP 200; server-side HTTP 404 status or prerendering belongs to a later SEO/deployment batch (V2.18).
- Document metadata updates dynamically in the browser; per-route static Open Graph tags and prerendering belong to Batch V2.18.
- `ThemeProvider` exposes infrastructure (`data-theme`, `portfolio_theme`, `useTheme`) without full visual dark/light palette tokens yet (deferred to Batch V2.04/V2.05).

## 12. Interface sounds (V2.15)

The navbar waveform toggles short synthesized cues for internal navigation, disclosures and selections. Restoring the preference never plays audio. Hiding the document or muting closes the context. Mark independent instruments with `data-ui-silent` to exclude them.
