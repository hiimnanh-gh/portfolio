# Frontend Architecture Guide (V2 Foundation)

This document defines the modular, multipage frontend architecture for Đào Nguyên Anh's personal portfolio spanning five disciplines:

1. Coding and Software Development (`/development`)
2. Robotics (`/robotics`)
3. Embedded Systems and IoT (`/embedded`)
4. Teaching and Technology Education (`/teaching`)
5. Creative Arts, Music and Filmmaking (`/creative`)

For detailed routing, layout, provider, scroll restoration and Vercel static routing specifications, see [docs/routing.md](./routing.md). For bilingual data schema and privacy rules, see [docs/content-guidelines.md](./content-guidelines.md). For the NA Design System token architecture, fluid typography, discipline accents and Dark/Light themes, see [docs/design-system.md](./design-system.md). For the NA monogram geometry, favicon and interactive brand identity rules, see [docs/brand-identity.md](./brand-identity.md).

---

## 1. Git Workflow

| Branch | Purpose | Deployment |
| --- | --- | --- |
| `dev` | Production branch | Automatically deployed by Vercel to `https://nguyenanh-dev.vercel.app/` |
| `redesign/v2` | Active V2 architecture & redesign development | Development / preview only — **never** pushed directly to `dev` until V2 release sign-off |

Rules:
- All V2 batches happen exclusively on `redesign/v2`.
- Never create a `main` branch, never force push, never merge into `dev` prematurely, and never trigger manual production deployments.

---

## 2. Top-Level Directory Structure

```text
vercel.json                    # Extensionless static HTML routes for Vercel
src/
  main.jsx                     # Minimal React root mount + global stylesheet imports
  app/
    App.jsx                    # Thin shell: AppProviders + RouterProvider + dialog focus wrap
    router.jsx                 # Single module-level createBrowserRouter with route-level lazy loading
    routes/
      routePaths.js            # App re-export of canonical ROUTES & getProjectPath
      routeMetadata.js         # Localized document title, description & canonical link manager
      navigation.js            # Canonical route-key navigation lists
    layouts/
      MainLayout.jsx           # SkipLink, persistent Navbar, single <main>, SiteFooter, ScrollRestoration
      SiteFooter.jsx           # Lightweight shared footer (no global Plotter)
      ProjectLayout.jsx        # Reusable project detail wrapper with reliable /development back link
      layout.css               # Shared shell, footer, Explore menu, PageIntro & feedback styles
    providers/
      AppProviders.jsx         # Composes Language, Theme, Audio, and Toast providers
      LanguageProvider.jsx     # VI/EN state persisted in portfolio_lang
      ThemeProvider.jsx        # dark/light/system infrastructure persisted in portfolio_theme
      AudioProvider.jsx        # Default-off audio preference persisted in portfolio_audio
      ToastProvider.jsx        # Single global Toast region + copyEmail helper
    errors/
      RouteErrorBoundary.jsx   # Localized route & chunk error fallback
      RouteLoading.jsx         # Restrained accessible route loading fallback
  pages/
    home/HomePage.jsx          # / — Hero + 3D motor, 5 disciplines, featured preview, About/Contact links
    about/AboutPage.jsx        # /about — Bio, availability, experience, education, IELTS, leadership
    development/DevelopmentPage.jsx # /development — Filterable catalog (?category=), skills & 3D particles
    robotics/RoboticsPage.jsx  # /robotics — Robotics scope, standalone MotorShowcase & SensorLab
    embedded/EmbeddedPage.jsx  # /embedded — Embedded & IoT journey, topics & SmartHome Ultra link
    teaching/TeachingPage.jsx  # /teaching — Teaching areas, non-summed stats, TeachingRoadmap
    creative/CreativePage.jsx  # /creative — Music, photography, filmmaking, club leadership & interests
    contact/ContactPage.jsx    # /contact — Approved channels, copy email & interactive XY Plotter
    project-detail/ProjectDetailPage.jsx # /projects/:slug — Canonical project dossier & live demo
    not-found/NotFoundPage.jsx # * — Accessible localized 404 interface
  features/                    # Self-contained vertical feature domains
    navigation/
    hero/
    motor-3d/
    projects/
    robot-simulation/
    teaching-roadmap/
    particle-sculpture/
    capabilities/
    education-timeline/
    contact/
    signature-plotter/
    cv-viewer/                 # Preserved generic dialog shell (inactive until V2 CV batch)
    page-transitions/
  shared/                      # Domain-agnostic brand, contexts, route paths, navigation data, UI, motion & hooks
    brand/                     # Router-agnostic NA monogram (BrandMark, BrandLogo, brandGeometry, brand.css)
    contexts/
    routes/                    # Canonical routePaths.js & navigation.js
    ui/
    motion/
    hooks/
    utils/
  content/                     # Modular bilingual content system & selectors
  styles/
    index.css                  # Ordered token/theme/base/utility imports + Tailwind directives + button variants
    tokens/                    # Level 1 primitives & Level 2 semantic spacing + legacy aliases
    themes/                    # light.css, dark.css & route-aware disciplines.css
    base/                      # Document defaults & accessibility/focus/reduced-motion rules
    utilities/                 # Layout containers, grids & fluid typography classes
    studio.css                 # Shared studio layout & base visual rules (consuming NA tokens)
    motion.css                 # Shared motion aliases & reduced-motion safety net
scripts/
  validate-content.mjs         # Native Node.js content integrity & locale parity validator
  validate-design-tokens.mjs   # Native Node.js token parity, contrast & anti-FOUC validator
```

Static runtime assets (`arm-studio.webp`, `favicon.svg`, `share-v2.png`, `robots.txt`, `sitemap.xml`) remain in `public/`. Static PDF assets in `public/` are excluded from V2 `dist/` output and local preview servers via `vite.config.js` until the dedicated V2 CV system is introduced.

---

## 3. Feature Ownership

| Feature Directory | Responsibility | Key Files |
| --- | --- | --- |
| `features/navigation` | Scroll-aware sticky header, interactive NA logo link, DesktopNavigation, ExploreMenu with 5 original SVG discipline previews, accessible modal MobileNavigation, LanguageSwitch, ReadingProgress & coordinated ThemeSwitch | `Navbar.jsx`, `hooks/useNavigationMenu.js`, `components/*`, `styles/*` |
| `features/hero` | Hero art direction, atmospheric lighting, SVG calibration, one-shot entrance & damped parallax, lazy Blueprint contour tracing | `HeroSection.jsx`, `HeroAtmosphere.jsx`, `HeroCalibration.jsx`, `SignalField.jsx`, `useHeroEntrance.js`, `hero-cinematic.css` |
| `features/motor-3d` | Scroll-driven Hero 3D electric motor sequence, standalone Robotics showcase wrapper & shared custom WebGL2 renderer | `DriveSequence.jsx`, `MotorShowcase.jsx`, `drive.js`, `drive.css` |
| `features/projects` | Engineering projects ledger (`Link`-based canonical project URLs + URL-synced filters), schematics, optional quick drawer, live demo iframe | `ProjectsLedger.jsx`, `ProjectDrawer.jsx`, `LiveDemoEmbed.jsx`, `ProjectPrint.jsx`, `ProjectInteractions.jsx`, `projects.css` |
| `features/robot-simulation` | Interactive ultrasonic distance-sensor rover lab, deterministic physics hook, oscilloscope graph | `SensorLab.jsx`, `RoboticsRover.jsx`, `SensorViewport.jsx`, `SensorGraph.jsx`, `useRobotSimulation.js` |
| `features/teaching-roadmap` | Teaching section layout, 3-stage roadmap console, L01–L03 interactive lesson demos | `TeachingLabSection.jsx`, `TeachingRoadmap.jsx`, `LessonIllustration.jsx`, `teaching.css` |
| `features/particle-sculpture` | Custom WebGL2 generative 3D particle sculpture engine, shaders, shapes & controls | `ParticleViewport.jsx`, `ParticleControls.jsx`, `particleEngine.js`, `particleShaders.js`, `particleShapes.js`, `useParticleRenderer.js` |
| `features/capabilities` | Capabilities section composition, 6-category skill matrix and discipline selector | `TechMatrixSection.jsx`, `CapabilitySelector.jsx`, `SkillScope.jsx`, `capabilities.css` |
| `features/education-timeline` | Work experience, academic timeline, architectural blueprint SVG, IELTS band instrument | `EducationSection.jsx`, `EducationTimeline.jsx`, `AcademicIllustration.jsx`, `CredentialDisplay.jsx`, `BandScoreInstrument.jsx`, `useEducationReveal.js`, `education.css` |
| `features/contact` | Contact section, interactive email/copy and approved public contact channels, Hanoi clock | `ContactFooter.jsx`, `ContactAction.jsx`, `contact.css` |
| `features/signature-plotter` | Interactive XY cable plotter mechanism, SVG geometry & manual sketch mode (mounted only on `/contact`) | `Plotter.jsx`, `PlotterControls.jsx`, `PlotterMechanism.jsx`, `PlotterSurface.jsx`, `usePlotter.js`, `plotterGeometry.js`, `plotter.css` |
| `features/cv-viewer` | Modal PDF viewer & download fallback dialog (inactive pending V2 CV batch) | `CvDialog.jsx` |
| `features/page-transitions` | Scroll-reactive copper ribbon chapter separators | `ChapterFlow.jsx`, `chapter-flow.css` |

---

## 4. Allowed Dependency Directions

Dependencies remain strictly acyclic (zero circular imports):

```mermaid
flowchart TD
  main["src/main.jsx"] --> app["src/app"]
  app --> pages["src/pages/*"]
  app --> features["src/features/*"]
  app --> shared["src/shared/*"]
  app --> content["src/content/*"]
  pages --> appLayouts["src/app/layouts & routes"]
  pages --> features
  pages --> shared
  pages --> content
  features --> shared
  features --> content
  shared --> content
```

Rules:
- `src/shared/*` **must never** import from `src/features/*`, `src/pages/*`, or `src/app/*`.
- `src/content/*` **must remain pure data** with zero component or DOM dependencies.
- `src/features/*` **must never** import from `src/pages/*` or `src/app/*` (shared contexts and route constants are consumed from `src/shared/contexts/` and `src/shared/routes/`).
- `src/pages/*` compose features and route layouts (`ProjectLayout`) cleanly.

---

## 5. Import Conventions & Lazy-Loading Boundaries

`@` maps to `src/` in both `vite.config.js` and `jsconfig.json`.

- **Cross-domain imports:** Always use `@/` (e.g., `@/shared/contexts/languageContext`, `@/shared/routes/routePaths`, `@/features/motor-3d/MotorShowcase`).
- **Intra-feature imports:** Always use relative paths (`./`).
- **Route-level and engine-level code splitting:**
  - All secondary routes (`/about`, `/development`, `/robotics`, `/embedded`, `/teaching`, `/creative`, `/contact`, `/projects/:slug`, `*`) are lazy-loaded in `src/app/router.jsx`.
  - Heavy graphics and simulations (`drive.js`, `particleEngine.js`, `SensorLab`) remain behind dynamic import boundaries so `/` never fetches unrelated heavy modules.

---

## 6. CSS Ownership & Cascade Order

1. `src/styles/index.css`, `src/styles/studio.css`, and `src/styles/motion.css` load in `src/main.jsx` so global tokens, base layout containers, and Navbar rules are available on every route.
2. `src/app/layouts/layout.css` loads via `MainLayout.jsx` for the persistent footer, Explore disclosure menu, `PageIntro`, `ProjectLayout`, and feedback cards.
3. Feature stylesheets (`drive.css`, `hero-cinematic.css`, `projects.css`, `teaching.css`, `capabilities.css`, `education.css`, `plotter.css`, `contact.css`, `chapter-flow.css`) remain colocated with their features and split automatically into route-level CSS chunks by Vite.

---

## 7. WebGL & Animation Engine Lifecycle

Every continuous GPU or `requestAnimationFrame` system (`drive.js`, `DriveSequence.jsx`, `MotorShowcase.jsx`, `particleEngine.js`, `useParticleRenderer.js`, `useRobotSimulation.js`, `useHeroEntrance.js`, `SignalField.jsx`, `ChapterFlow.jsx`, `usePlotter.js`) enforces:

1. Offscreen suspension via `IntersectionObserver`.
2. Hidden-tab suspension via `document.visibilitychange`.
3. `prefers-reduced-motion: reduce` support with zero idle animation loops.
4. DPR clamping (`<= 1.5` mobile / `<= 1.75–2.0` desktop) and full listener/observer/rAF cleanup on route unmount.
5. Explicit WebGL resource disposal (`deleteBuffer`, `deleteVertexArray`, `deleteProgram`, and `WEBGL_lose_context.loseContext()`) so repeated route transitions never accumulate WebGL contexts.

---

## 8. Known Technical Debt (Tracked for Later Batches)

1. **Global `studio.css` coupling:** Core tokens, header heights, and Dark/Light surfaces in `src/styles/studio.css` were migrated to the NA Design System in V2.04; remaining feature-specific Navbar/Hero rules will be retired incrementally during V2.05–V2.14.
2. **Cross-feature micro-interaction sharing:** `SensorLab.jsx` (`robot-simulation`) still imports `MagneticButton` and `ResetRewindIcon` from `@/features/projects/ProjectInteractions`. Promote generic interaction primitives to `src/shared/ui/` in a later cleanup batch.
3. **Preserved inactive modules:** `src/features/cv-viewer/CvDialog.jsx`, `src/features/projects/ProjectDrawer.jsx`, `src/shared/hooks/useAnimationVisibility.js`, and `src/shared/hooks/useScrollMotion.js` remain available for future batches.
4. **Repository maintenance outside V2.03 scope:** Unused `pdf-lib` devDependency and legacy `public/Nguyen_Anh_CV.pdf` (excluded from V2 builds) remain untouched until the dedicated CV batch.
