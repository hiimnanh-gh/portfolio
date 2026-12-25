# Brand Identity & Navigation Guidelines — NA Connected Identity

Official brand mark, favicon, and global navigation specification for **Nguyên Anh** (Đào Nguyên Anh — Full-stack Developer & Technology Educator).

---

## 1. Logo Concept — "NA — Connected Identity"

The **NA** monogram unites the letters **N** (*Nguyên*) and **A** (*Anh*) through upright, precision-engineered geometric construction rather than font glyphs or generic developer symbols:

- **Letter N:** Two crisp upright structural columns joined by a balanced diagonal beam, featuring a `45°` top-left architectural chamfer (`M6 9 L9 6`).
- **Letter A:** A symmetrical pitched gable with a `5px` flat precision apex plateau and clean negative-space triangular counterform.
- **Contact Node:** A chamfered Electric Cyan pad nestled at the optical heart of the `A` aperture (`x=43.2, y=28.4, w=6.6, h=4.4`), acting both as `A`'s stylized crossbar and as an electronic signal contact point.

The mark remains immediately legible without animation, at `16×16` favicon scale, and in single-color monochrome print.

---

## 2. Brand Geometry (`src/shared/brand/brandGeometry.js`)

- **Coordinate system:** `viewBox="0 0 64 44"` (optical center `x = 32, y = 22`).
- **Outer bounding box:** `x = 6..59` (`53px` wide), `y = 6..38` (`32px` tall).
- **Stroke weight rhythm:** Upright `N` pillars `5.5px`; diagonal `A` legs `~5.8px` perpendicular width; inter-letter channel `5px` (`x = 29..34`).
- **Zero external font or raster dependency:** 100% pure vector `<path>` and `<rect>` primitives.

---

## 3. Logo Variants & Component Usage

All brand components live in `src/shared/brand/` and remain strictly router-agnostic (`Link` wrappers belong in navigation or layout components):

| Component / Variant | Usage Context | Dimensions | Interaction |
| --- | --- | --- | --- |
| `<BrandMark />` | Standalone mark or monochrome print (`tone="monochrome"`) | `46×32` default | Optional (`interactive`) |
| `<BrandLogo variant="navigation" interactive />` | Global Desktop & Tablet Navbar | Mark `44×30` + wordmark | NA → Home transformation + wordmark return roll |
| `<BrandLogo variant="compact" showWordmark={false} />` | Mobile Navbar (`<= 520px`) & Mobile modal header | Mark `38×26` | Static / press feedback |
| `<BrandLogo variant="footer" />` | Persistent `SiteFooter` | Mark `40×28` + wordmark | Static (high-contrast dark surface) |
| `public/favicon.svg?v=4` | Browser tab icon | `64×64` canvas (`0.83×` mark centered at `32, 32`) | Static, no animation |

```jsx
import { Link } from "react-router";
import BrandLogo from "@/shared/brand/BrandLogo";
import { ROUTES } from "@/shared/routes/routePaths";

<Link to={ROUTES.home} className="nav-brand-link" aria-label="Nguyên Anh — Về trang chủ">
  <BrandLogo variant="navigation" interactive name="Nguyên Anh" hoverLabel="Về trang chủ" />
</Link>;
```

---

## 4. Minimum Sizes & Clear Space

- **Minimum digital mark width:** `24px` (UI icon), `16×16px` (favicon inside rounded `#090B10` tile).
- **Minimum lockup clear space:** At least `0.25×` the mark height (`~8px` at navigation scale) around all four sides, with `11px` gap between mark and wordmark.
- **Interactive target area:** Always wrapped in a `>= 44×44px` hit target.

---

## 5. Approved Color Combinations (Light, Dark & Monochrome)

The personal brand identity stays **consistent across all five discipline routes** — the logo never recolors to match the current discipline accent.

| Context | N Pillars & Diagonal | A Gable | Contact Node |
| --- | --- | --- | --- |
| **Light Mode** (`#F7F6F2` / `#FFFFFF`) | `#11141A` (`--color-text`) | `#C41947` (`--color-brand`) | `#006D7A` (`--raw-cyan-light-rgb`) |
| **Dark Mode** (`#090B10` / `#101319`) | `#F5F3EE` (`--color-text`) | `#FF3564` (`--color-brand`) | `#35E5F5` (`--raw-cyan-dark-rgb`) |
| **Footer / Favicon** (fixed dark `#090B10`/`#101319`) | `#F5F3EE` | `#FF3564` | `#35E5F5` |
| **Monochrome** (`tone="monochrome"`) | `currentColor` | `currentColor` | `currentColor` |

Do not apply full-logo gradients, drop-shadow glows, or background pills around the mark.

---

## 6. Favicon Usage (`public/favicon.svg?v=4`)

- Static `64×64` SVG featuring a dark obsidian container (`#090B10`, `rx="14"`, `stroke="#262C38"`) so the mark maintains strong contrast on both Light and Dark browser tabs.
- Linked in `index.html` with cache-buster `/favicon.svg?v=4`.
- Zero animations, zero system fonts, zero external image links.

---

## 7. Signature Logo Animation — Mechanical Home Transformation

Triggered on ancestor `.nav-brand-link:is(:hover, :focus-visible)` using 100% GPU-composited `transform`, `opacity`, and `stroke-dashoffset` (zero JS timers, zero layout shift, instantly interruptible):

1. **Phase 01 (`0–80ms`) — Contact Activation:** The Cyan contact node activates and begins translating `-14.5px` horizontally to optical center (`x = 32`).
2. **Phase 02 (`60–220ms`) — Signal Trace:** A hairline Cyan roof trace (`M14.5 23 L32 6.8 L49.5 23`) sweeps across the roof axis while `N`'s diagonal beam retracts cleanly along its center.
3. **Phase 03 (`100–350ms`) — Mechanical Reconfiguration:** The `A` gable slides `-14.5px` to `x = 32` and widens (`scale(1.42, 0.56)`) into a symmetrical Home roof, while `N`'s left and right pillars slide inward (`scale(0.86, 0.48)`) to form the symmetric left and right walls (`x = 19.5..24.2` and `x = 39.8..44.5`).
4. **Phase 04 (`250–440ms`) — Home Confirmation:** The threshold baseline (`M19.5 36.2 H44.5`) draws between the walls and the Cyan contact node locks at center `(32, 29.5)`.
5. **Phase 05 (Hold & Reverse):** Holds cleanly with zero perpetual scanning/flashing loops; reverses smoothly back to exact resting `NA` geometry on pointer leave or blur.

Simultaneously, the adjacent wordmark (`Nguyên Anh`) rolls cleanly into the localized return-home prompt (`Về trang chủ ↑` / `Back home ↑`) without changing width or exposing duplicate screen-reader text (`aria-hidden="true"`, while the `<Link>` carries `aria-label="Nguyên Anh — Về trang chủ"` / `"Nguyên Anh — Home"`).

---

## 8. Reduced-Motion Fallback

Under `@media (prefers-reduced-motion: reduce)`:

- All geometric SVG transforms and stroke-draw animations are disabled; the mark remains in its crisp resting `NA` geometry.
- Wordmark swap switches cleanly without motion and `:focus-visible` outline remains fully visible (`2px solid var(--color-focus)`).
- Same-route Home click scrolls to top with `behavior: "auto"` instead of `"smooth"`.
