/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // --- NA Design System Semantic Tokens (Tailwind 3.4 RGB channel + alpha) ---
        bg: "rgb(var(--color-bg-rgb) / <alpha-value>)",
        "bg-secondary": "rgb(var(--color-bg-secondary-rgb) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--color-surface-rgb) / <alpha-value>)",
          elevated: "rgb(var(--color-surface-elevated-rgb) / <alpha-value>)",
          recessed: "rgb(var(--color-surface-recessed-rgb) / <alpha-value>)",
          inverse: "rgb(var(--color-surface-inverse-rgb) / <alpha-value>)",
        },
        primary: "rgb(var(--color-text-rgb) / <alpha-value>)",
        secondary: "rgb(var(--color-text-secondary-rgb) / <alpha-value>)",
        muted: "rgb(var(--color-text-muted-rgb) / <alpha-value>)",
        inverse: "rgb(var(--color-text-inverse-rgb) / <alpha-value>)",
        "on-accent": "rgb(var(--color-on-accent-rgb) / <alpha-value>)",
        default: "rgb(var(--color-border-rgb) / <alpha-value>)",
        subtle: "rgb(var(--color-border-subtle-rgb) / <alpha-value>)",
        strong: "rgb(var(--color-border-strong-rgb) / <alpha-value>)",
        brand: {
          DEFAULT: "rgb(var(--color-brand-rgb) / <alpha-value>)",
          hover: "rgb(var(--color-brand-hover-rgb) / <alpha-value>)",
          active: "rgb(var(--color-brand-active-rgb) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent-rgb) / <alpha-value>)",
          hover: "rgb(var(--color-accent-hover-rgb) / <alpha-value>)",
          active: "rgb(var(--color-accent-active-rgb) / <alpha-value>)",
        },
        focus: "rgb(var(--color-focus-rgb) / <alpha-value>)",
        success: "rgb(var(--color-success-rgb) / <alpha-value>)",
        warning: "rgb(var(--color-warning-rgb) / <alpha-value>)",
        danger: "rgb(var(--color-danger-rgb) / <alpha-value>)",
        info: "rgb(var(--color-info-rgb) / <alpha-value>)",

        // --- Preserved Temporary Legacy Compatibility Aliases ---
        paper: "rgb(var(--bg-paper-rgb) / <alpha-value>)",
        sheet: "rgb(var(--bg-sheet-rgb) / <alpha-value>)",
        recessed: "rgb(var(--bg-recessed-rgb) / <alpha-value>)",
        ink: {
          primary: "rgb(var(--ink-primary-rgb) / <alpha-value>)",
          secondary: "rgb(var(--ink-secondary-rgb) / <alpha-value>)",
          muted: "rgb(var(--ink-muted-rgb) / <alpha-value>)",
        },
        hairline: "rgb(var(--border-hairline-rgb) / <alpha-value>)",
        blueprint: {
          DEFAULT: "rgb(var(--accent-blueprint-rgb) / <alpha-value>)",
          hover: "rgb(var(--accent-blueprint-hover-rgb) / <alpha-value>)",
        },
        signal: "rgb(var(--accent-signal-rgb) / <alpha-value>)",
        forest: "rgb(var(--status-available-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', "system-ui", "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "sans-serif"],
        serif: ['"Newsreader"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        "studio-sm": "var(--radius-sm)",
        "studio-md": "var(--radius-md)",
        "studio-lg": "var(--radius-lg)",
      },
      boxShadow: {
        "na-sm": "var(--shadow-sm)",
        "na-md": "var(--shadow-md)",
        "na-lg": "var(--shadow-lg)",
        "na-overlay": "var(--shadow-overlay)",
      },
    },
  },
  plugins: [],
};
