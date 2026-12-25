# Frontend Architecture Guide (V2 Foundation)

This document defines the modular frontend architecture for Đào Nguyên Anh's personal portfolio. It is designed to scale cleanly from the current single-page showcase into a multipage personal site spanning five disciplines:

1. Coding and Software Development
2. Robotics
3. Embedded Systems and IoT
4. Teaching and Technology Education
5. Creative Arts, Music and Filmmaking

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
src/
  main.jsx                 # React root mount + global Tailwind entry (@/styles/index.css)
  app/
    App.jsx                # Thin application shell (language, Toast, dialog focus wrap)
  pages/
    home/
      HomePage.jsx         # Home page composition, section order, and ProjectDrawer state
  features/                # Self-contained vertical feature domains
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
    cv-viewer/             # Preserved generic dialog shell (inactive until V2 CV batch)
    page-transitions/
  shared/                  # Domain-agnostic UI, motion primitives, hooks, and utilities
    ui/
    motion/
    hooks/
    utils/
  content/                 # Modular bilingual content system (profile, projects, experience,
    index.js               # education, skills, robotics, embedded, teaching, creative,
    ...                    # locales/{vi,en}, selectors). See docs/content-guidelines.md.
  styles/
    index.css              # Tailwind directives + semantic CSS custom properties
    studio.css             # Legacy shared studio layout & visual rules
    motion.css             # Shared motion tokens & global reduced-motion safety net
scripts/
  validate-content.mjs     # Native Node.js content integrity & locale parity validator
```

Static runtime assets (`arm-studio.webp`, `favicon.svg`, `robots.txt`, `sitemap.xml`) remain in `public/` and are referenced by root-relative paths. Static PDF assets in `public/` are excluded from V2 `dist/` output and local preview servers via `vite.config.js` until the dedicated V2 CV system is introduced. Empty placeholder directories (such as `src/assets/`) are intentionally omitted until bundled assets exist.

---

## 3. Feature Ownership

| Feature Directory | Responsibility | Key Files |
| --- | --- | --- |
| `features/navigation` | Sticky top header, ScrollSpy, mobile menu, clean-URL `SectionLink` | `Navbar.jsx` |
| `features/hero` | Hero art direction, atmospheric lighting, SVG calibration, one-shot entrance & damped parallax, lazy Blueprint contour tracing | `HeroSection.jsx`, `HeroAtmosphere.jsx`, `HeroCalibration.jsx`, `SignalField.jsx`, `useHeroEntrance.js`, `hero-cinematic.css` |
| `features/motor-3d` | Scroll-driven 3D electric motor sequence & custom WebGL2 renderer | `DriveSequence.jsx`, `drive.js`, `drive.css` |
| `features/projects` | Engineering projects ledger, data-driven featured project spotlight, project schematics, filters, project drawer, live demo iframe | `ProjectsLedger.jsx`, `ProjectDrawer.jsx`, `LiveDemoEmbed.jsx`, `ProjectPrint.jsx`, `ProjectInteractions.jsx`, `projects.css` |
| `features/robot-simulation` | Interactive ultrasonic distance-sensor rover lab, deterministic physics hook, oscilloscope graph | `SensorLab.jsx`, `RoboticsRover.jsx`, `SensorViewport.jsx`, `SensorGraph.jsx`, `useRobotSimulation.js` |
| `features/teaching-roadmap` | Teaching section layout, 3-stage roadmap console, L01–L03 interactive lesson demos | `TeachingLabSection.jsx`, `TeachingRoadmap.jsx`, `LessonIllustration.jsx`, `teaching.css` |
| `features/particle-sculpture` | Custom WebGL2 generative 3D particle sculpture engine, shaders, shapes & controls | `ParticleViewport.jsx`, `ParticleControls.jsx`, `particleEngine.js`, `particleShaders.js`, `particleShapes.js`, `useParticleRenderer.js` |
| `features/capabilities` | Capabilities section composition and discipline selector | `TechMatrixSection.jsx`, `CapabilitySelector.jsx`, `SkillScope.jsx`, `capabilities.css` |
| `features/education-timeline` | Work experience, academic timeline, architectural blueprint SVG, IELTS band instrument | `EducationSection.jsx`, `EducationTimeline.jsx`, `AcademicIllustration.jsx`, `CredentialDisplay.jsx`, `BandScoreInstrument.jsx`, `useEducationReveal.js`, `education.css` |
| `features/contact` | Contact section, interactive email/copy and approved public contact channels, Hanoi clock | `ContactFooter.jsx`, `ContactAction.jsx`, `contact.css` |
| `features/signature-plotter` | Interactive XY cable plotter mechanism, SVG geometry & manual sketch mode | `Plotter.jsx`, `PlotterControls.jsx`, `PlotterMechanism.jsx`, `PlotterSurface.jsx`, `usePlotter.js`, `plotterGeometry.js`, `plotter.css` |
| `features/cv-viewer` | Modal PDF viewer & download fallback dialog | `CvDialog.jsx` |
| `features/page-transitions` | Scroll-reactive copper ribbon chapter separators | `ChapterFlow.jsx`, `chapter-flow.css` |

---

## 4. Allowed Dependency Directions

Dependencies must remain acyclic (zero circular imports):

```mermaid
flowchart TD
  main["src/main.jsx"] --> app["src/app"]
  app --> pages["src/pages/*"]
  app --> shared["src/shared/*"]
  app --> content["src/content/*"]
  app --> features["src/features/*"]
  pages --> features
  pages --> shared
  pages --> styles["src/styles/*"]
  features --> shared
  features --> content
```

Rules:
- `src/shared/*` **must never** import from `src/features/*`, `src/pages/*`, or `src/app/*`.
- `src/content/*` **must remain pure data** with zero component or DOM dependencies.
- `src/pages/*` compose features; features **must never** import from `src/pages/*` or `src/app/*`.
- Cross-feature imports are restricted to explicit one-way composition dependencies (`hero → motor-3d`, `teaching-roadmap → robot-simulation`, `capabilities → particle-sculpture`, `capabilities → education-timeline`, `contact → signature-plotter`, `contact → page-transitions`, and shared `SectionLink` from `navigation`).

---

## 5. Import Conventions & Alias Configuration

`@` maps to `src/` in both `vite.config.js` and `jsconfig.json`.

- **Cross-domain imports:** Always use the `@/` alias:
  ```js
  import ScanText from "@/shared/motion/ScanText";
  import ActionLabel from "@/shared/ui/ActionLabel";
  import SensorLab from "@/features/robot-simulation/SensorLab";
  ```
- **Intra-feature / local sibling imports:** Always use relative paths (`./`):
  ```js
  import HeroAtmosphere from "./HeroAtmosphere";
  import "./hero-cinematic.css";
  ```
- **Avoid eager barrel exports for heavy graphics or modals:** Do not create feature `index.js` files that re-export WebGL engines or lazy-loaded modals (`ProjectDrawer`, `drive.js`, `particleEngine.js`). Direct module paths keep Rollup/Vite code-splitting boundaries intact and prevent circular dependencies. Pure data barrels such as `src/content/index.js` remain lightweight and DOM-free.

---

## 6. CSS Ownership & Cascade Order

Feature styles live beside their feature components (`hero-cinematic.css`, `drive.css`, `projects.css`, `teaching.css`, `capabilities.css`, `education.css`, `plotter.css`, `contact.css`, `chapter-flow.css`). Global foundation styles live in `src/styles/`:

1. `src/styles/index.css` (imported in `src/main.jsx`) — Tailwind layers and core design tokens.
2. `src/features/motor-3d/drive.css` & `src/features/hero/hero-cinematic.css` (imported via `HeroSection`).
3. `src/styles/studio.css` & `src/styles/motion.css` (imported in `HomePage.jsx` immediately after `HeroSection` to preserve the exact pre-refactor cascade order).
4. Remaining section stylesheets loaded in page order (`chapter-flow`, `projects`, `teaching`, `education`, `capabilities`, `plotter`, `contact`).

Do not move `studio.css` ahead of `HeroSection` without auditing selector specificity overrides between `studio.css`, `drive.css`, and `hero-cinematic.css`.

---

## 7. Lazy-Loading Boundaries

Active dynamic code-splitting boundaries are strictly preserved to keep initial JS lightweight:

| Owner | Lazy Module | Trigger |
| --- | --- | --- |
| `src/pages/home/HomePage.jsx` | `@/features/projects/ProjectDrawer` | User opens any project dossier |
| `src/features/motor-3d/DriveSequence.jsx` | `./drive` | Deferred past first paint (`requestIdleCallback` / scroll / pointer intent) |
| `src/features/particle-sculpture/useParticleRenderer.js` | `./particleEngine` | Deferred until viewport mount / capability interaction |

---

## 8. WebGL & Animation Engine Lifecycle

Every continuous GPU or `requestAnimationFrame` system (`drive.js`, `particleEngine.js`, `useRobotSimulation.js`, `useHeroEntrance.js`, `SignalField.jsx`, `ChapterFlow.jsx`, `usePlotter.js`) must obey these invariants:

1. **Offscreen suspension:** Stop rendering loops via `IntersectionObserver` when scrolled out of view.
2. **Hidden-tab suspension:** Pause loops on `document.visibilitychange` (`document.hidden === true`) and resume without delta-time jumps.
3. **Reduced motion:** Honor `prefers-reduced-motion: reduce` with immediate static states and `0` continuous loops.
4. **DPR caps & cleanup:** Clamp canvas DPR (`<= 1.5` mobile / `<= 1.75–2.0` desktop), cancel all `requestAnimationFrame` handles, disconnect observers, remove listeners, and call WebGL `dispose()` on unmount.
5. **No per-frame React re-renders:** Mutate DOM refs, Canvas contexts, WebGL uniforms, or CSS custom properties directly inside animation frames.

---

## 9. Conventions for Creating New Features & Future V2 Pages

### Adding a Feature
1. Create `src/features/<feature-kebab-name>/`.
2. Keep flat files for small features (2–6 files); introduce `components/`, `hooks/`, `engine/`, `utils/`, or `styles/` subdirectories only when a feature grows beyond ~8 files.
3. Scope all feature CSS selectors under the feature's root section ID or unique class prefix.
4. Use `PascalCase.jsx` for React components, `camelCase.js` for hooks/utilities/engines (`use*.js` for hooks), and `kebab-case.css` for stylesheets.

### Adding a Future Page (V2 Multipage Roadmap)
When routing is introduced in a later V2 batch:
1. Create `src/pages/<page-name>/<PageName>Page.jsx` (e.g., `src/pages/robotics/RoboticsPage.jsx`, `src/pages/embedded/EmbeddedPage.jsx`, `src/pages/creative/CreativePage.jsx`).
2. Add or consume domain content modules under `src/content/` following [docs/content-guidelines.md](./content-guidelines.md) and validate via `npm run validate:content`.
3. Lazy-load non-home page components inside `src/app/App.jsx` (or `src/app/routes.jsx`) so the Home initial bundle never absorbs secondary page bundles.
4. Reuse `Navbar`, `CvDialog`, `Toast`, `ScanText`, `RevealSection`, and `ActionLabel` from `@/features/*` and `@/shared/*`.

---

## 10. Known Technical Debt (Tracked for Later Batches)

1. **Global `studio.css` coupling:** `src/styles/studio.css` still holds shared base styles for `Navbar`, `Hero`, `Projects`, `Teaching`, `Capabilities`, and `Contact` alongside feature CSS overrides. Gradually migrate remaining section rules into feature CSS before introducing new V2 layouts.
2. **Cross-feature micro-interaction sharing:** `SensorLab.jsx` (`robot-simulation`) currently imports `MagneticButton` and `ResetRewindIcon` from `@/features/projects/ProjectInteractions`. Promote generic interaction primitives to `src/shared/ui/` in a future cleanup batch.
3. **Unused modules currently preserved:**
   - `src/shared/hooks/useAnimationVisibility.js` & `src/shared/hooks/useScrollMotion.js` (reusable V2 hooks currently unreferenced by existing components).
   - `src/features/cv-viewer/CvDialog.jsx` (generic modal PDF viewer shell inactive while the V2 CV system is pending replacement).
4. **Repository maintenance items outside V2.01 scope:** Unused `pdf-lib` devDependency in `package.json` and large CV PDF size (`2.09 MiB`), intentionally untouched in this architecture batch.
