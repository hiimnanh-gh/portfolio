import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const errors = [];
const warnings = [];

function readText(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required file: ${relPath}`);
    return "";
  }
  return fs.readFileSync(fullPath, "utf8");
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function extractDeclarations(css) {
  const clean = stripCssComments(css);
  const map = new Map();
  const re = /(--[a-z0-9-]+)\s*:\s*([^;{}]+);/gi;
  let match;
  while ((match = re.exec(clean)) !== null) {
    map.set(match[1].trim(), match[2].trim());
  }
  return map;
}

function extractBlockMap(css) {
  const clean = stripCssComments(css);
  const blocks = [];
  const re = /([^{}]+)\{([^{}]+)\}/g;
  let match;
  while ((match = re.exec(clean)) !== null) {
    const selector = match[1].trim().replace(/\s+/g, " ");
    const decls = extractDeclarations(match[2]);
    if (decls.size > 0) {
      blocks.push({ selector, decls });
    }
  }
  return blocks;
}

function extractVarReferences(text) {
  const refs = [];
  const re = /var\(\s*(--[a-z0-9-]+)/gi;
  let match;
  while ((match = re.exec(text)) !== null) {
    refs.push(match[1].trim());
  }
  return refs;
}

function walkFiles(dir, extensions, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, extensions, acc);
    } else if (extensions.includes(path.extname(entry.name))) {
      acc.push(full);
    }
  }
  return acc;
}

function parseRgbTriple(value) {
  const m = value.match(/^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})$/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function resolveTokenValue(name, env, stack = new Set()) {
  if (stack.has(name)) {
    return { error: `Circular token reference detected involving ${name}` };
  }
  if (!env.has(name)) {
    return { error: `Unresolved token reference: ${name}` };
  }
  stack.add(name);
  let val = env.get(name);
  const varRe = /var\(\s*(--[a-z0-9-]+)\s*(?:,[^)]+)?\)/gi;
  let safety = 0;
  while (varRe.test(val) && safety < 16) {
    safety += 1;
    val = val.replace(varRe, (_, refName) => {
      const resolved = resolveTokenValue(refName, env, new Set(stack));
      if (resolved.error) {
        throw new Error(resolved.error);
      }
      return resolved.value;
    });
  }
  return { value: val.trim() };
}

function relativeLuminance([r, g, b]) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(rgbA, rgbB) {
  const l1 = relativeLuminance(rgbA);
  const l2 = relativeLuminance(rgbB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function getRgbChannel(tokenName, env) {
  const resolved = resolveTokenValue(tokenName, env);
  if (resolved.error) throw new Error(resolved.error);
  const rgb = parseRgbTriple(resolved.value);
  if (!rgb) {
    throw new Error(`Expected RGB triple for ${tokenName}, got "${resolved.value}"`);
  }
  return rgb;
}

// 1. Load core NA Design System stylesheets
const primitivesCss = readText("src/styles/tokens/primitives.css");
const lightCss = readText("src/styles/themes/light.css");
const darkCss = readText("src/styles/themes/dark.css");
const disciplinesCss = readText("src/styles/themes/disciplines.css");
const semanticCss = readText("src/styles/tokens/semantic.css");
const indexCss = readText("src/styles/index.css");
const indexHtml = readText("index.html");
const themeContextJs = readText("src/shared/contexts/themeContext.js");
const themeProviderJsx = readText("src/app/providers/ThemeProvider.jsx");

const primitivesTokens = extractDeclarations(primitivesCss);
const lightTokens = extractDeclarations(lightCss);
const darkTokens = extractDeclarations(darkCss);
const semanticTokens = extractDeclarations(semanticCss);
const disciplineBlocks = extractBlockMap(disciplinesCss);

// 2. Verify required semantic tokens exist in BOTH Light and Dark themes + 100% key parity
const REQUIRED_THEME_TOKENS = [
  "--color-bg",
  "--color-bg-secondary",
  "--color-surface",
  "--color-surface-elevated",
  "--color-surface-recessed",
  "--color-surface-inverse",
  "--color-overlay",
  "--color-text",
  "--color-text-secondary",
  "--color-text-muted",
  "--color-text-inverse",
  "--color-text-on-accent",
  "--color-link",
  "--color-link-hover",
  "--color-border",
  "--color-border-subtle",
  "--color-border-strong",
  "--color-divider",
  "--color-brand",
  "--color-brand-hover",
  "--color-brand-active",
  "--color-brand-subtle",
  "--color-accent",
  "--color-accent-hover",
  "--color-accent-active",
  "--color-accent-subtle",
  "--color-on-accent",
  "--color-success",
  "--color-warning",
  "--color-danger",
  "--color-info",
  "--color-focus",
  "--color-selection",
  "--color-selection-text",
  "--color-grid-line",
  "--shadow-sm",
  "--shadow-md",
  "--shadow-lg",
  "--shadow-overlay",
  "--navbar-background",
  "--navbar-background-scrolled",
  "--navbar-text",
  "--footer-background",
  "--footer-text",
  "--dialog-background",
  "--dialog-backdrop",
];

for (const token of REQUIRED_THEME_TOKENS) {
  if (!lightTokens.has(token)) {
    errors.push(`Light theme missing required semantic token: ${token}`);
  }
  if (!darkTokens.has(token)) {
    errors.push(`Dark theme missing required semantic token: ${token}`);
  }
}

for (const token of lightTokens.keys()) {
  if (!darkTokens.has(token)) {
    errors.push(`Dark theme missing parity token declared in light.css: ${token}`);
  }
}
for (const token of darkTokens.keys()) {
  if (!lightTokens.has(token)) {
    errors.push(`Light theme missing parity token declared in dark.css: ${token}`);
  }
}

// 3. Verify temporary compatibility aliases
const REQUIRED_LEGACY_ALIASES = [
  "--bg-paper",
  "--bg-sheet",
  "--bg-recessed",
  "--ink-primary",
  "--ink-secondary",
  "--ink-muted",
  "--border-hairline",
  "--accent-blueprint",
  "--accent-signal",
  "--status-available",
  "--gutter",
  "--technical",
  "--studio-black",
  "--orange",
];

for (const alias of REQUIRED_LEGACY_ALIASES) {
  if (!semanticTokens.has(alias)) {
    errors.push(`semantic.css missing legacy compatibility alias: ${alias}`);
  }
}

// 4. Verify all 6 discipline accent mappings exist for BOTH Light and Dark
const REQUIRED_DISCIPLINES = [
  "brand",
  "coding",
  "robotics",
  "embedded",
  "teaching",
  "creative",
];

const REQUIRED_DISCIPLINE_KEYS = [
  "--color-accent-rgb",
  "--color-accent-hover-rgb",
  "--color-accent-active-rgb",
  "--color-on-accent-rgb",
  "--color-link-rgb",
  "--color-link-hover-rgb",
];

function findDisciplineDecls(theme, discipline) {
  const target = `[data-theme="${theme}"][data-discipline="${discipline}"]`;
  const block = disciplineBlocks.find((b) => b.selector.includes(target));
  return block ? block.decls : null;
}

for (const theme of ["light", "dark"]) {
  for (const discipline of REQUIRED_DISCIPLINES) {
    const decls = findDisciplineDecls(theme, discipline);
    if (!decls) {
      errors.push(`disciplines.css missing selector for ${theme} / ${discipline}`);
      continue;
    }
    for (const key of REQUIRED_DISCIPLINE_KEYS) {
      if (!decls.has(key)) {
        errors.push(`disciplines.css (${theme}/${discipline}) missing ${key}`);
      }
    }
  }
}

// 5. Verify circular references & WCAG 2.2 AA contrast across Light & Dark and all 6 disciplines
const contrastSummary = [];

for (const theme of ["light", "dark"]) {
  const themeMap = theme === "light" ? lightTokens : darkTokens;
  const baseEnv = new Map([
    ...primitivesTokens,
    ...themeMap,
    ...semanticTokens,
  ]);

  // Check for circular or dangling references in theme + semantic maps
  for (const key of baseEnv.keys()) {
    try {
      resolveTokenValue(key, baseEnv);
    } catch (err) {
      errors.push(`[${theme}] ${err.message}`);
    }
  }

  // Core neutral & semantic text contrast pairs (AA >= 4.5:1)
  const neutralPairs = [
    ["text on bg", "--color-text-rgb", "--color-bg-rgb", 4.5],
    ["text on surface", "--color-text-rgb", "--color-surface-rgb", 4.5],
    ["text on elevated", "--color-text-rgb", "--color-surface-elevated-rgb", 4.5],
    ["secondary on bg", "--color-text-secondary-rgb", "--color-bg-rgb", 4.5],
    ["secondary on surface", "--color-text-secondary-rgb", "--color-surface-rgb", 4.5],
    ["muted on bg", "--color-text-muted-rgb", "--color-bg-rgb", 4.5],
    ["muted on recessed", "--color-text-muted-rgb", "--color-surface-recessed-rgb", 4.5],
    ["muted on elevated", "--color-text-muted-rgb", "--color-surface-elevated-rgb", 4.5],
    ["inverse text on inverse surface", "--color-text-inverse-rgb", "--color-surface-inverse-rgb", 4.5],
    ["brand on bg", "--color-brand-rgb", "--color-bg-rgb", 4.5],
    ["success on surface", "--color-success-rgb", "--color-surface-rgb", 4.5],
    ["warning on surface", "--color-warning-rgb", "--color-surface-rgb", 4.5],
    ["danger on surface", "--color-danger-rgb", "--color-surface-rgb", 4.5],
    ["info on surface", "--color-info-rgb", "--color-surface-rgb", 4.5],
  ];

  for (const [label, fgTok, bgTok, minRatio] of neutralPairs) {
    try {
      const ratio = contrastRatio(
        getRgbChannel(fgTok, baseEnv),
        getRgbChannel(bgTok, baseEnv)
      );
      contrastSummary.push({ scope: theme, label, ratio });
      if (ratio < minRatio) {
        errors.push(
          `WCAG AA contrast fail [${theme} / ${label}]: ${ratio.toFixed(2)}:1 < ${minRatio}:1`
        );
      }
    } catch (err) {
      errors.push(`[${theme} / ${label}] ${err.message}`);
    }
  }

  // Per-discipline accent & on-accent contrast checks
  for (const discipline of REQUIRED_DISCIPLINES) {
    const discDecls = findDisciplineDecls(theme, discipline);
    if (!discDecls) continue;
    const discEnv = new Map([...baseEnv, ...discDecls]);
    const discPairs = [
      ["accent on bg", "--color-accent-rgb", "--color-bg-rgb", 4.5],
      ["accent on surface", "--color-accent-rgb", "--color-surface-rgb", 4.5],
      ["on-accent on accent", "--color-on-accent-rgb", "--color-accent-rgb", 4.5],
      ["link on surface", "--color-link-rgb", "--color-surface-rgb", 4.5],
    ];
    for (const [label, fgTok, bgTok, minRatio] of discPairs) {
      try {
        const ratio = contrastRatio(
          getRgbChannel(fgTok, discEnv),
          getRgbChannel(bgTok, discEnv)
        );
        contrastSummary.push({ scope: `${theme}/${discipline}`, label, ratio });
        if (ratio < minRatio) {
          errors.push(
            `WCAG AA contrast fail [${theme}/${discipline} ${label}]: ${ratio.toFixed(2)}:1 < ${minRatio}:1`
          );
        }
      } catch (err) {
        errors.push(`[${theme}/${discipline} ${label}] ${err.message}`);
      }
    }
  }
}

// 6. Verify all CSS custom property references across src/ resolve to a declared token
const allSrcFiles = walkFiles(path.join(ROOT, "src"), [".css", ".jsx", ".js"]);
const declaredAll = new Set([
  ...primitivesTokens.keys(),
  ...lightTokens.keys(),
  ...darkTokens.keys(),
  ...semanticTokens.keys(),
]);

for (const file of allSrcFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (file.endsWith(".css")) {
    for (const key of extractDeclarations(content).keys()) {
      declaredAll.add(key);
    }
  }
  // Also recognize CSS variables set inline via style={{ "--foo": ... }} or setProperty("--foo", ...)
  const inlineDeclRe = /["'](--[a-z0-9-]+)["']\s*(?::|,)/gi;
  let m;
  while ((m = inlineDeclRe.exec(content)) !== null) {
    declaredAll.add(m[1]);
  }
}

const KNOWN_RUNTIME_CSS_VARS = new Set([
  "--tw-bg-opacity",
  "--tw-text-opacity",
  "--tw-border-opacity",
  "--probe",
  "--pct",
  "--rover-w",
  "--stage",
  "--roadmap-progress",
  "--timeline-progress",
  "--tilt-x",
  "--tilt-y",
  "--spot-x",
  "--spot-y",
  "--card-delay",
  "--px",
  "--py",
  "--pulse-delay",
  "--line-delay",
  "--bar-delay",
  "--mag-x",
  "--mag-y",
  "--cred-rx",
  "--cred-ry",
  "--sheen-x",
  "--sheen-y",
  "--lens-x",
  "--lens-y",
  "--hero-rig-x",
  "--hero-rig-y",
  "--grid-x",
  "--grid-y",
  "--light-x",
  "--light-y",
  "--roll",
  "--copy-fill",
  "--delay",
  "--mx",
  "--my",
  "--shift",
  "--travel",
  "--row-delay",
  "--ep-delay",
]);

for (const file of allSrcFiles) {
  const content = fs.readFileSync(file, "utf8");
  const clean = file.endsWith(".css") ? stripCssComments(content) : content;
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  for (const ref of extractVarReferences(clean)) {
    if (!declaredAll.has(ref) && !KNOWN_RUNTIME_CSS_VARS.has(ref)) {
      errors.push(`Undefined CSS custom property reference ${ref} in ${rel}`);
    }
  }
}

// 7. Verify @import order in src/styles/index.css (all @import before @tailwind)
const firstTailwindIdx = indexCss.indexOf("@tailwind");
const lastImportIdx = indexCss.lastIndexOf("@import");
if (firstTailwindIdx !== -1 && lastImportIdx > firstTailwindIdx) {
  errors.push("src/styles/index.css has @import statement after @tailwind directive");
}

// 8. Verify anti-FOUC bootstrap consistency between index.html, themeContext.js & ThemeProvider.jsx
const storageKeyRe = /["'](portfolio_theme)["']/;
if (!storageKeyRe.test(indexHtml)) {
  errors.push('index.html inline theme bootstrap missing "portfolio_theme" storage key');
}
if (!storageKeyRe.test(themeContextJs)) {
  errors.push('src/shared/contexts/themeContext.js missing "portfolio_theme" storage key');
}
if (!indexHtml.includes("#090B10") || !indexHtml.includes("#F7F6F2")) {
  errors.push("index.html anti-FOUC meta theme-color values must match #090B10 (dark) and #F7F6F2 (light)");
}
if (!themeContextJs.includes("#090B10") || !themeContextJs.includes("#F7F6F2")) {
  errors.push("themeContext.js THEME_META_COLORS must match #090B10 (dark) and #F7F6F2 (light)");
}
if (!themeProviderJsx.includes("THEME_META_COLORS")) {
  errors.push("ThemeProvider.jsx must synchronize meta[name=theme-color] via THEME_META_COLORS");
}
if (!indexHtml.includes("prefers-color-scheme: dark")) {
  errors.push("index.html anti-FOUC script must query (prefers-color-scheme: dark)");
}

// 9. Report results
const minContrast = contrastSummary.reduce(
  (min, item) => (item.ratio < min.ratio ? item : min),
  { scope: "none", label: "none", ratio: Infinity }
);

if (warnings.length > 0) {
  console.warn("Design token validation warnings:");
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`Design token validation FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("NA Design System validation PASSED.");
console.log(
  `  - Primitives: ${primitivesTokens.size} tokens | Light/Dark parity: ${lightTokens.size}/${darkTokens.size} tokens`
);
console.log(
  `  - Disciplines: ${REQUIRED_DISCIPLINES.length} x 2 themes verified | Legacy aliases: ${REQUIRED_LEGACY_ALIASES.length} verified`
);
console.log(
  `  - WCAG 2.2 AA contrast pairs checked: ${contrastSummary.length} (lowest: ${minContrast.ratio.toFixed(2)}:1 on ${minContrast.scope} ${minContrast.label})`
);
console.log(
  `  - Anti-FOUC bootstrap consistency & undefined CSS var scan (${allSrcFiles.length} files): 0 issues`
);
