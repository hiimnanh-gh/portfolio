# Content Guidelines — Portfolio V2

This document defines the canonical content architecture, localization rules, factual verification standards, and automated validation workflow introduced in **Batch V2.02**.

---

## 1. Folder Architecture (`src/content/`)

```text
src/content/
├── index.js                 # Canonical exports (data, locales, selectors)
├── profile/
│   ├── identity.js          # Full name, display name, nickname, location, titles
│   ├── contact.js           # Approved public contact channels (email, phone, Zalo, GitHub, Facebook)
│   ├── availability.js      # Target roles, work arrangements, hiring status copy
│   └── socialLinks.js       # Ordered public channel list consumed by Contact UI
├── projects/
│   ├── index.js             # Explicit public allowlist (featured + archive)
│   ├── categories.js        # Language-independent category IDs and localized labels
│   ├── emsCad.js            # Featured project #1
│   ├── cinemaManagement.js  # Featured project #2
│   ├── smartHome.js         # Featured project #3
│   ├── devTools.js          # Featured project #4
│   └── archive.js           # Verified archive repositories
├── experience/
│   └── workExperience.js    # Verified professional experience entries
├── education/
│   ├── academic.js          # University education records
│   └── certifications.js    # Language and technical certifications
├── skills/
│   ├── index.js             # 6 canonical categories + 4 sculpture discipline mappings
│   ├── development.js       # Frontend (tiered) & Backend
│   ├── databases.js         # Primary & additional database technologies
│   ├── infrastructure.js    # DevOps & testing tooling
│   ├── artificialIntelligence.js # AI integration & coding-agent workflow
│   └── design.js            # UI/UX & creative web development
├── robotics/
│   └── robotics.js          # Robotics Education & Simulation positioning and boundaries
├── embedded/
│   └── embedded.js          # Embedded Systems & IoT learning trajectory
├── teaching/
│   ├── programs.js          # Distinct teaching, assistance, curriculum and research scopes
│   └── statistics.js        # Verified independent (non-cumulative) metrics
├── creative/
│   ├── music.js             # Music profile for future Creative page
│   ├── photography.js       # Photography profile for future Creative page
│   ├── filmmaking.js        # Student film production roles & tools
│   └── leadership.js        # Club leadership & personal interests
├── locales/
│   ├── index.js             # Locale registry, plain-text interpolation & date formatting
│   ├── vi/                  # Default Vietnamese UI strings (8 domain files)
│   └── en/                  # English UI strings with 1:1 key parity (8 domain files)
└── selectors/
    ├── projectSelectors.js  # Pure selectors for filtering, counting & localizing projects
    └── contentSelectors.js  # Pure selectors for profile, experience, education, skills & teaching
```

---

## 2. Canonical Data Ownership Rules

1. **Single source of truth:** Every factual value (URL, date, email, phone number, project stack, year, team size, score) lives once in its domain module.
2. **Stable machine-readable IDs:** Use lowercase kebab-case identifiers (`ems-cad`, `cinema-management`, `smart-home`, `devtools-suite`). Never use translated titles or array indices as identifiers.
3. **Machine-readable dates:** Store dates as `YYYY` or `YYYY-MM` (`2026-09`, `2024-08`, `null` for ongoing). Derive Vietnamese (`09/2026 — Hiện tại`) and English (`Sep 2026 — Present`) labels through `formatDateRange()` in `src/content/locales/index.js`.
4. **Explicit `null` for unavailable values:** Use `null` when a demo URL, company URL, or team size is unavailable. UI components must never render empty or broken links.
5. **Derived counts only:** Never hardcode project counts in JSX or locale files. Always derive counts from `getProjectCount()` and `getAvailableCategories()`.

---

## 3. Project Schema

```js
{
  id: "project-id",              // Unique stable ID
  slug: "project-id",            // Unique URL-safe slug
  year: 2026,                    // Verified numeric year
  categoryIds: ["frontend"],     // One or more IDs from VALID_PROJECT_CATEGORY_IDS
  featured: true,                // Boolean
  featuredOrder: 1,              // Sequential 1..N when featured, null for archive
  status: "completed",           // "completed" | "in-development"
  type: "personal-project",      // "graduation-project" | "personal-project" | "archive-project"
  role: "frontend-developer",    // Machine-readable role key
  teamSize: 1,                   // Integer or null
  embeddable: false,             // True only when a verified interactive demo supports iframe embed
  visualVariant: "archive-web",  // Maps to ProjectPrint schematic variant
  caption: { code: "CODE", tag: "SHORT TAG" },
  technologies: [],              // Personal / primary verified stack
  systemTechnologies: [],        // Overall team stack when distinct from personal work
  links: {
    github: "https://...",       // Verified URL or null
    demo: null,                  // Verified URL or null
  },
  content: {
    vi: {
      title: "...",
      shortTitle: "...",
      roleLabel: "...",
      typeLabel: "...",
      statusLabel: "...",
      summary: "...",
      contribution: "...",
      challenge: "...",
      attributionNote: null,     // Optional transparency / scope / hardware-status note
      highlights: ["..."],
    },
    en: { /* exact same shape */ },
  },
}
```

---

## 4. Experience & Skill Rules

- **Experience schema:** Each entry in `src/content/experience/workExperience.js` stores machine dates (`startDate`, `endDate`), `employmentType`, optional verified `companyUrl`, optional `evaluation`, verified `technologies`, and bilingual `role`, `company`, `summary`, `responsibilities`.
- **Qualitative skill tiers:** Skills are organized into 6 categories (`frontend`, `backend`, `databases`, `devops-testing`, `ai-integration`, `uiux-creative`) using qualitative tiers (`Primary`, `Additional experience`, `Basic`, `Previously used`, `Working stack`). Never introduce percentage progress bars or claim expert mastery for every tool.
- **Expertise vs. learning-in-progress:** Clearly separate established software skills from domains currently being explored (such as Embedded Systems & IoT) and clearly mark browser simulations as simulations rather than physical hardware deployments.
- **Independent statistics:** Verified teaching/curriculum figures (`6` courses, `6` curricula/lesson plans, `20` lessons/slide decks) may overlap and must always be displayed separately without summing and without appending `+`.

---

## 5. Public Content Approval & Privacy Policy

1. **Allowlist only:** A public GitHub repository does not automatically qualify for the portfolio. Add projects only after verifying facts directly from approved source files and READMEs.
2. **Complete exclusion of restricted material:** Never keep unapproved, client-confidential, employer-restricted, or third-party material inside client modules with flags such as `hidden: true`, commented code, or CSS `display: none`. Restricted material must be absent from active V2 source modules and `dist/` build artifacts.
3. **Personal & employer privacy:**
   - Do not publish birth dates, birth years, GPA, student IDs, private records, or unconfirmed certificate titles.
   - Keep unnamed employers and student clubs generic unless explicitly approved.
   - Distinguish personal contributions from team contributions on group projects.
4. **Static documents pending replacement:** Outdated or unverified static PDF files must not be linked from V2 UI and must be excluded from V2 `dist/` output until replaced with an approved V2 version.

---

## 6. Localization Rules

- **Default language:** Vietnamese (`vi`), persisted in `localStorage` under `portfolio_lang`, syncing `document.documentElement.lang`.
- **Zero hardcoded UI ternaries:** Presentation components consume copy from `src/content/locales/{vi,en}/` and selectors rather than inline `lang === "vi" ? ... : ...` checks.
- **Strict key parity:** Every key in `locales/vi/` must exist with the exact same type in `locales/en/`, and vice versa.
- **Safe interpolation:** Use `formatTemplate(template, values)` for dynamic values. Never inject HTML through translated strings.
- **Technology names:** Keep proper technology names (`React`, `WebSocket`, `Spring Boot`, `ESP32`) in standard technical English across both languages while preserving accurate Vietnamese diacritics everywhere.

---

## 7. Common Maintenance Workflows

- **Add a project:**
  1. Verify facts and links directly from the repository.
  2. Create a module in `src/content/projects/` (or append to `archive.js`) matching the schema above.
  3. Register it in `src/content/projects/index.js`.
  4. Run `npm run validate:content` and `npm run build`.
- **Remove a project:**
  1. Remove its export from `src/content/projects/index.js` and delete its project file if no longer approved.
  2. Remove any product-specific artwork or CSS selectors tied exclusively to it.
  3. Re-check sequential `featuredOrder` values (`1..N`) and run `npm run validate:content`, `npm run lint`, and `npm run build`.
- **Update employment status:** Edit `src/content/profile/availability.js`.
- **Update contact details:** Edit `src/content/profile/contact.js` (and `socialLinks.js` if adding/removing an approved channel) and keep `index.html` JSON-LD aligned.
- **Add a certification:** Append to `src/content/education/certifications.js` with verified provider, year, and factual wording without unverified validity claims.
- **Future multipage consumption (Batch V2.03+):** New pages (`/development`, `/robotics`, `/embedded`, `/teaching`, `/creative`, `/about`, `/contact`) should import only the selectors and domain modules they require from `@/content` (or directly from domain submodules such as `@/content/creative/music`) so route-level code splitting remains efficient.

---

## 8. Content Validation

Run before every commit:

```bash
npm run validate:content
```

`scripts/validate-content.mjs` runs natively in Node.js (zero external validation dependencies) and exits non-zero if any check fails: duplicate IDs/slugs, invalid category or skill references, broken featured ordering, invalid URLs or machine dates, VI/EN locale key drift, empty translations, non-cumulative metric violations, selector count mismatches, or missing `public/` asset references.
