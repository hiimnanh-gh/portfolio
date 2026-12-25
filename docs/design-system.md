# NA Design System

Design system documentation for **Nguyên Anh — Personal Portfolio V2** (Đào Nguyên Anh: Full-stack Developer & Technology Educator).

> Scope note: This guide documents the implemented V2.04 token architecture, typography, theme system, and reusable visual primitives. There is intentionally no public `/design-system` showcase route in this batch.

---

## 1. Design Philosophy

The **NA Design System** blends **engineering studio precision** with **editorial typography** and **restrained, purposeful motion**:

- **Token-first, CSS-driven:** Theme and discipline styling are driven by CSS custom properties (`:root[data-theme]`, `:root[data-discipline]`) rather than runtime JS style recalculation.
- **High-contrast legibility first:** Both Dark Mode and Light Mode are calibrated mathematically to meet WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3:1` UI boundaries).
- **Restraint over visual noise:** No generic glassmorphism, no purple cyberpunk glow, no floating SaaS cards, and no decorative motion competing with content.
- **Preserved artistic stages:** Engineering visual stages (Hero robotic arm, 3D WebGL2 motor, Ultrasonic Sensor Lab, 3D Particle Viewport, XY Cable Plotter) keep intentional studio artwork colors so their photography, shaders, and telemetry never degrade in Light or Dark mode.

---

## 2. Core Personal Brand

- **Brand owner:** Đào Nguyên Anh (public display name: **Nguyên Anh**).
- **Brand signature:** Deep warm obsidian dark canvases (`#090B10`) and warm drafting vellum light canvases (`#F7F6F2`), paired with a crimson-rose personal brand accent (`#FF3564` dark / `#C41947` light) and cyan technical links (`#35E5F5` dark / `#006D7A` light).
- **Typography voice:** Clean Vietnamese-ready neo-grotesque (`Be Vietnam Pro`), crisp technical telemetry (`JetBrains Mono`), and subtle editorial serif emphasis (`Newsreader`).

---

## 3. Five Discipline Identities

The portfolio spans five disciplines sharing one unified layout, typography, surface hierarchy, and interaction grammar, differentiated only by a restrained route-level accent override:

| Discipline (`data-discipline`) | Routes | Role |
| --- | --- | --- |
| `brand` | `/`, `/about`, `/contact`, `*` | Core personal portfolio identity |
| `coding` | `/development`, `/projects/:slug` (software) | Coding & Software Development |
| `robotics` | `/robotics` | Robotics & 3D mechanical simulations |
| `embedded` | `/embedded`, `/projects/smart-home` | Embedded Systems & IoT |
| `teaching` | `/teaching` | Teaching & Technology Education |
| `creative` | `/creative` | Creative Arts, Music & Filmmaking |

---

## 4. Primitive Palette (`src/styles/tokens/primitives.css`)

All theme colors are defined as space-separated RGB channels (`R G B`) so both pure CSS (`rgb(var(--token-rgb) / 0.16)`) and Tailwind CSS 3.4 `<alpha-value>` utilities share a single source of truth.

### Dark Neutrals
| Token | RGB | Hex | Usage |
| --- | --- | --- | --- |
| `--raw-dark-950-rgb` | `9 11 16` | `#090B10` | Dark primary background & on-accent foreground |
| `--raw-dark-900-rgb` | `16 19 25` | `#101319` | Dark secondary background & base surface |
| `--raw-dark-850-rgb` | `19 23 32` | `#131720` | Dark recessed surface (code, chips, metadata boxes) |
| `--raw-dark-800-rgb` | `25 29 37` | `#191D25` | Dark elevated surface (menus, drawers, dialogs) |
| `--raw-dark-700-rgb` | `38 44 56` | `#262C38` | Dark default border & divider |
| `--raw-dark-600-rgb` | `56 64 80` | `#384050` | Dark scrollbar thumb |
| `--raw-dark-text-rgb` | `245 243 238` | `#F5F3EE` | Dark primary ink |
| `--raw-dark-sec-rgb` | `168 175 188` | `#A8AFBC` | Dark secondary ink |
| `--raw-dark-muted-rgb` | `139 149 167` | `#8B95A7` | Dark muted ink (`5.59:1` on `#191D25`) |

### Light Neutrals
| Token | RGB | Hex | Usage |
| --- | --- | --- | --- |
| `--raw-light-50-rgb` | `255 255 255` | `#FFFFFF` | Light card/dialog surface & on-accent foreground |
| `--raw-light-100-rgb` | `247 246 242` | `#F7F6F2` | Warm drafting paper primary background |
| `--raw-light-200-rgb` | `237 237 235` | `#EDEDEB` | Light recessed/secondary surface |
| `--raw-light-300-rgb` | `214 212 204` | `#D6D4CC` | Light default border & hairline |
| `--raw-light-400-rgb` | `184 181 171` | `#B8B5AB` | Light muted hairline reference |
| `--raw-light-text-rgb` | `17 20 26` | `#11141A` | Light primary carbon ink |
| `--raw-light-sec-rgb` | `83 93 108` | `#535D6C` | Light secondary ink |
| `--raw-light-muted-rgb` | `90 99 114` | `#5A6372` | Light muted ink (`5.17:1` on `#EDEDEB`) |

### Functional Status Primitives
- **Light:** Success `#157347`, Warning `#9A5B00`, Danger `#B91C1C`, Info `#1B4965`.
- **Dark:** Success `#4ADE80`, Warning `#FBBF24`, Danger `#F87171`, Info `#7DD3FC`.

---

## 5. Semantic Color Tokens

Defined with 100% key parity across `src/styles/themes/light.css` and `src/styles/themes/dark.css`:

- **Surfaces:** `--color-bg`, `--color-bg-secondary`, `--color-surface`, `--color-surface-elevated`, `--color-surface-recessed`, `--color-surface-inverse`, `--color-overlay`.
- **Typography:** `--color-text`, `--color-text-secondary`, `--color-text-muted`, `--color-text-inverse`, `--color-text-on-accent`, `--color-link`, `--color-link-hover`.
- **Borders & Rules:** `--color-border`, `--color-border-subtle`, `--color-border-strong`, `--color-divider`, `--color-grid-line`.
- **Brand & Active Discipline Accent:** `--color-brand`, `--color-brand-hover`, `--color-brand-active`, `--color-brand-subtle`, `--color-accent`, `--color-accent-hover`, `--color-accent-active`, `--color-accent-subtle`, `--color-on-accent`.
- **Status & Interaction:** `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, `--color-focus`, `--color-selection`, `--color-selection-text`, `--color-disabled`, `--color-placeholder`.
- **Component Tokens (Level 3):** `--button-primary-*`, `--navbar-*`, `--footer-*`, `--dialog-*`.

---

## 6. Dark Theme (`src/styles/themes/dark.css`)

Activated via `html[data-theme="dark"]` with `color-scheme: dark`:

- Primary canvas `#090B10`, surface `#101319`, recessed `#131720`, elevated `#191D25`.
- Primary ink `#F5F3EE` (`17.75:1` on `#090B10`), secondary `#A8AFBC` (`8.93:1`), muted `#8B95A7` (`5.59:1` on elevated).
- Luminous accents pair with `--color-on-accent: #090B10` (never white text on bright dark-mode accents) so accent buttons and badges always exceed `5.57:1`.
- Elevation uses subtle surface stepping + crisp `1px` borders (`#262C38`) rather than glowing shadows.

---

## 7. Light Theme (`src/styles/themes/light.css`)

Activated by default and via `html[data-theme="light"]` with `color-scheme: light`:

- Warm drafting paper `#F7F6F2`, crisp card surfaces `#FFFFFF`, recessed `#EDEDEB`, borders `#D6D4CC`.
- Primary ink `#11141A` (`17.05:1` on `#F7F6F2`), secondary `#535D6C` (`6.16:1`), muted `#5A6372` (`5.17:1` on recessed).
- Deepened accents (`#C41947`, `#006D7A`, `#B63E0D`, `#08745B`, `#2857B8`) achieve `>= 4.86:1` against `#F7F6F2` and pair with `--color-on-accent: #FFFFFF` (`>= 5.70:1`).

---

## 8. System Preference Resolution

Managed jointly by the inline bootstrap in `index.html` and `src/app/providers/ThemeProvider.jsx`:

- Supported preferences: `"system"` (default), `"light"`, `"dark"` persisted under `localStorage["portfolio_theme"]`.
- When set to `"system"`, `window.matchMedia("(prefers-color-scheme: dark)")` resolves `resolvedTheme` live and reacts immediately to OS theme changes.
- Explicit `"light"` or `"dark"` overrides OS changes until switched back to `"system"`.
- Malformed or inaccessible `localStorage` falls back safely to `"system"` without crashing.
- Inline synchronous script in `index.html` writes `data-theme`, `data-theme-preference`, `style.colorScheme`, and `<meta name="theme-color">` (`#090B10` dark / `#F7F6F2` light) **before first paint** to prevent FOUC.

---

## 9. Discipline Accent Mapping (`src/styles/themes/disciplines.css`)

`src/app/routes/routeMetadata.js` resolves `discipline` centrally per route (including `/projects/:slug` via `categoryIds`) and sets `html[data-discipline]`.

| Discipline | Light Accent | Light Hover | Light On-Accent | Dark Accent | Dark Hover | Dark On-Accent |
| --- | --- | --- | --- | --- | --- | --- |
| `brand` | `#C41947` | `#A3123A` | `#FFFFFF` | `#FF3564` | `#FF5C82` | `#090B10` |
| `coding` | `#006D7A` | `#00545F` | `#FFFFFF` | `#35E5F5` | `#6DEEF9` | `#090B10` |
| `robotics` | `#B63E0D` | `#943108` | `#FFFFFF` | `#FF702E` | `#FF8E57` | `#090B10` |
| `embedded` | `#08745B` | `#065B47` | `#FFFFFF` | `#42D9AB` | `#6EE5C1` | `#090B10` |
| `teaching` | `#2857B8` | `#1D4291` | `#FFFFFF` | `#82A7FF` | `#A2BEFF` | `#090B10` |
| `creative` | `#C41947` | `#A3123A` | `#FFFFFF` | `#FF3564` | `#FF5C82` | `#090B10` |

---

## 10. Typography Families & Usage

Loaded via `index.html` Google Fonts (`display=swap`) with zero additional font weights added:

- `--font-sans`: `"Be Vietnam Pro"` (`400`, `500`, `600`, `700`) — Primary UI, headings, and Vietnamese-safe body typography.
- `--font-mono`: `"JetBrains Mono"` (`400`, `500`, `600`) — Technical labels, telemetry, indices, code badges, and tabular numerals (`.tabular-nums-mono`).
- `--font-serif`: `"Newsreader"` (italic `400`, `500`) — Selected editorial punctuation and quiet emphasis.

Vietnamese diacritic safety: display and heading classes maintain `line-height >= 1.06` (`>= 1.15` for `h1`–`h3`), restrained negative letter-spacing (`>= -0.045em` on fluid scale), and optical vertical padding (`padding-block: 0.06em`) inside masked lines so characters like `Đ`, `ế`, `ệ`, `ộ`, `ử`, `ữ` never clip.

---

## 11. Responsive Type Scale (`src/styles/tokens/primitives.css`)

Fluid `clamp()` expressions always combine `rem` + `vw` so browser zoom scales typography cleanly:

| Token | Formula | Leading | Tracking |
| --- | --- | --- | --- |
| `--text-display-xl` | `clamp(3rem, 1.8rem + 5.6vw, 8.75rem)` | `1.06` | `-0.045em` |
| `--text-display-lg` | `clamp(2.75rem, 1.7rem + 4.4vw, 7rem)` | `1.06` | `-0.045em` |
| `--text-h1` | `clamp(2.25rem, 1.55rem + 2.8vw, 4.75rem)` | `1.15` | `-0.03em` |
| `--text-h2` | `clamp(1.75rem, 1.35rem + 1.8vw, 3.25rem)` | `1.15` | `-0.03em` |
| `--text-h3` | `clamp(1.375rem, 1.15rem + 0.95vw, 2.25rem)` | `1.35` | `-0.015em` |
| `--text-h4` | `clamp(1.125rem, 1.04rem + 0.45vw, 1.5rem)` | `1.35` | `-0.015em` |
| `--text-lead` | `clamp(1.0625rem, 0.99rem + 0.35vw, 1.3125rem)` | `1.6` | `0em` |
| `--text-body` | `clamp(1rem, 0.98rem + 0.1vw, 1.0625rem)` | `1.6` | `0em` |
| `--text-small` | `0.875rem` | `1.6` | `0em` |
| `--text-label` / `--text-caption` | `0.75rem` | `1.35` | `0.06em` |

Utility classes live in `src/styles/utilities/typography.css` (`.type-display-xl`, `.type-h1`..`.type-h4`, `.type-lead`, `.type-body`, `.type-small`, `.type-label`, `.type-caption`, `.type-editorial`).

---

## 12. Spacing Scale

4px base rhythm (`--space-0` through `--space-40`) plus semantic responsive spacing in `src/styles/tokens/semantic.css`:

- `--page-gutter: clamp(1rem, 5vw, 6.75rem)`
- `--section-space: clamp(3rem, 6vw, 6.5rem)`
- `--section-space-compact: clamp(2rem, 4vw, 4rem)`
- `--content-gap: clamp(1.25rem, 2.4vw, 2.25rem)`
- `--heading-gap: clamp(0.75rem, 1.4vw, 1.25rem)`
- `--card-padding: clamp(1.25rem, 2vw, 1.75rem)`
- `--control-gap: var(--space-3)`

---

## 13. Layout Widths & Gutters

Centralized in `primitives.css` and `src/styles/utilities/layout.css`:

- `--container-max: 1460px` (`.na-container`, `.studio-body`)
- `--container-wide: 1280px` (`.na-container-wide`)
- `--container-reading: 72ch` (`.na-container-reading`)
- `--container-narrow: 680px` (`.na-container-narrow`)
- `--header-height: 64px` (mobile `< 768px`), `68px` (tablet/laptop `>= 768px`), `72px` (desktop `>= 1440px`); `--header-bar-height: calc(var(--header-height) - 1px)`; `--page-top-offset: calc(var(--header-height) + var(--space-4))`
- Reusable helpers: `.na-section`, `.na-section-compact`, `.na-grid-2`, `.na-grid-3`, `.na-grid-12`, `.na-stack`, `.na-cluster`.

---

## 14. Radius Scale

- `--radius-none`: `0px`
- `--radius-xs`: `2px`
- `--radius-sm`: `4px` (Tailwind `rounded-studio-sm`)
- `--radius-md`: `8px` (Tailwind `rounded-studio-md`)
- `--radius-lg`: `12px` (Tailwind `rounded-studio-lg`)
- `--radius-xl`: `18px`
- `--radius-round`: `9999px`

---

## 15. Elevation Scale

- `--shadow-sm` / `shadow-na-sm`: subtle hairline lift
- `--shadow-md` / `shadow-na-md`: dropdowns & floating panels (`ThemeSwitch` menu)
- `--shadow-lg` / `shadow-na-lg`: prominent elevated panels
- `--shadow-overlay` / `shadow-na-overlay`: modal dialogs, project drawer & fullscreen demo overlay

---

## 16. Motion Durations & Easing

- Durations: `--duration-instant` (`80ms`), `--duration-fast` (`150ms`), `--duration-normal` (`240ms`), `--duration-slow` (`400ms`), `--duration-reveal` (`650ms`), `--duration-cinematic` (`1000ms`).
- Curves: `--ease-standard` (`cubic-bezier(0.4, 0, 0.2, 1)`), `--ease-enter` (`cubic-bezier(0.16, 1, 0.3, 1)`), `--ease-exit` (`cubic-bezier(0.4, 0, 1, 1)`), `--ease-emphasized` (`cubic-bezier(0.2, 0, 0, 1)`), `--ease-mechanical` (`cubic-bezier(0.22, 1, 0.36, 1)`), `--ease-linear` (`linear`).
- Theme transitions are opt-in: `ThemeProvider` applies `html[data-theme-transition="true"]` for `240ms` **only** on explicit user toggle and never on first paint or under `prefers-reduced-motion: reduce`.

---

## 17. Z-Index Conventions

| Token | Value | Layer |
| --- | --- | --- |
| `--z-base` | `0` | Normal document flow |
| `--z-content` | `1` | Elevated section content / chapter ribbons |
| `--z-decoration` | `2` | Reticles, registration brackets |
| `--z-sticky` | `20` | Sticky columns / panels |
| `--z-navigation` | `40` | Persistent sticky Navbar (`.mast`) |
| `--z-dropdown` | `50` | `Explore` menu, `ThemeSwitch` panel, mobile menu |
| `--z-overlay` | `58` | Fullscreen & modal backdrops |
| `--z-modal` | `60` | Dialogs, ProjectDrawer, Fullscreen Canvas/Demo |
| `--z-toast` | `70` | Global status Toast & Skip Link |

---

## 18. Shared Component Variants

- **Buttons (`src/styles/index.css`):** `.btn-primary`, `.btn-secondary`, `.btn-outline`, `.btn-ghost` — all enforce `min-height: 44px`, semantic token backgrounds/borders, and high-contrast focus rings.
- **Theme Switcher (`src/shared/ui/ThemeSwitch/ThemeSwitch.jsx`):**
  - `variant="menu"`: compact `44x44` disclosure button in Navbar with keyboard navigation (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`) and automatic focus restoration.
  - `variant="segmented"`: 3-button segmented control (`System` / `Light` / `Dark`) in `SiteFooter`.
- **Feedback & Layout:** `PageIntro`, `Toast`, `RouteLoading`, `RouteErrorBoundary`, `ProjectLayout`.

---

## 19. Focus & Interaction States (`src/styles/base/accessibility.css`)

- Consistent `:focus-visible` `2px solid var(--color-focus)` with `3px` offset across links, buttons, controls, and dialogs.
- `.skip-link` becomes visibly anchored at top-left on keyboard focus (`z-index: var(--z-toast)`).
- Touch targets meet `>= 44x44px` on interactive controls.
- Full `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` support.

---

## 20. Accessibility Requirements

- WCAG 2.2 AA text contrast (`>= 4.5:1`) verified statically by `npm run validate:design` and dynamically in real Chrome across Light & Dark themes.
- Full keyboard navigation for Navbar, Explore menu, `ThemeSwitch`, filters, dialogs, and footer controls.
- Valid ARIA attributes (`aria-expanded`, `aria-controls`, `aria-checked`, `aria-pressed`, `role="radiogroup"`/`"radio"`, `aria-live="polite"`).
- Readable and non-overlapping at `200%` zoom and across `320px` to `1920px` viewports.

---

## 21. How to Add a Semantic Color

1. Add the raw RGB channel in `src/styles/tokens/primitives.css`:
   ```css
   --raw-amber-light-rgb: 146 64 14;
   --raw-amber-dark-rgb: 251 191 36;
   ```
2. Declare the semantic token in **both** `src/styles/themes/light.css` and `src/styles/themes/dark.css` (maintaining 100% parity):
   ```css
   --color-highlight-rgb: var(--raw-amber-light-rgb);
   --color-highlight: rgb(var(--color-highlight-rgb));
   ```
3. Optionally expose it in `tailwind.config.js`:
   ```js
   highlight: "rgb(var(--color-highlight-rgb) / <alpha-value>)"
   ```
4. Run `npm run validate:design` to verify parity, circularity, and contrast.

---

## 22. How to Create a Theme-Aware Component

Use semantic Tailwind classes or semantic CSS variables — never raw hex literals for UI chrome:

```jsx
export function InfoCard({ title, children }) {
  return (
    <section className="rounded-studio-md border border-default bg-surface p-6 text-primary shadow-na-sm">
      <h2 className="type-h4 text-primary">{title}</h2>
      <div className="mt-2 type-small text-secondary">{children}</div>
    </section>
  );
}
```

---

## 23. How to Add a New Discipline Accent

1. Add dark and light RGB accent primitives (`default`, `hover`, `active`) to `src/styles/tokens/primitives.css`.
2. Add both `:root[data-theme="light"][data-discipline="<id>"]` and `:root[data-theme="dark"][data-discipline="<id>"]` blocks to `src/styles/themes/disciplines.css`.
3. Map the route to `discipline: "<id>"` in `src/app/routes/routeMetadata.js`.
4. Add `"<id>"` to `REQUIRED_DISCIPLINES` in `scripts/validate-design-tokens.mjs` and run `npm run validate:design`.

---

## 24. How to Preserve Intentional Artwork Colors

When styling fixed dark photography, WebGL stages, or technical blueprints (Hero arm, 3D motor, Sensor Lab, Particle Viewport, XY Plotter, architectural blueprint plate):

- Consume `--artwork-*` constants (`--artwork-studio-black`, `--artwork-blueprint-navy`, `--artwork-navy-deep`, `--artwork-text`, `--artwork-ivory`, `--artwork-orange`).
- **Never** use theme-switching `--color-bg` or `--bg-paper` as foreground text inside a permanently dark artwork container (in Dark Mode `--color-bg` becomes `#090B10`, producing dark-on-dark text).

---

## 25. How to Test Both Themes

1. Static validation:
   ```powershell
   npm.cmd run validate:design
   npm.cmd run validate:content
   npm.cmd run lint
   npm.cmd run build
   ```
2. Local preview check (`npm.cmd run preview`):
   - Test `System`, `Light`, and `Dark` via both Navbar `ThemeSwitch` (`menu`) and Footer `ThemeSwitch` (`segmented`).
   - Emulate OS `prefers-color-scheme: dark` and `light` in DevTools and cold-reload to confirm zero FOUC.
   - Verify active WebGL2 canvases (3D motor, Particle Viewport), Sensor Lab, and XY Plotter keep running cleanly across theme toggles.

---

## 26. Known Temporary Legacy Aliases (`src/styles/tokens/semantic.css`)

Preserved temporarily so existing V1/V2.03 features stay seamlessly theme-aware until each discipline page is redesigned in V2.05–V2.14:

| Legacy Token / Tailwind Class | Maps To Semantic Token |
| --- | --- |
| `--bg-paper`, `bg-paper` | `--color-bg`, `bg-bg` |
| `--bg-sheet`, `bg-sheet` | `--color-surface`, `bg-surface` |
| `--bg-recessed`, `bg-recessed` | `--color-surface-recessed`, `bg-surface-recessed` |
| `--ink-primary`, `text-ink-primary` | `--color-text`, `text-primary` |
| `--ink-secondary`, `text-ink-secondary` | `--color-text-secondary`, `text-secondary` |
| `--ink-muted`, `text-ink-muted` | `--color-text-muted`, `text-muted` |
| `--border-hairline`, `border-hairline` | `--color-border`, `border-default` |
| `--accent-blueprint`, `text-blueprint` | `--color-link`, `text-accent` |
| `--accent-signal`, `text-signal` | `--color-accent`, `text-accent` |
| `--status-available`, `bg-forest` | `--color-success`, `bg-success` |
| `--gutter`, `--technical`, `--studio-black`, `--orange` | `--page-gutter`, `--font-mono`, `--artwork-studio-black`, `--artwork-orange` |
