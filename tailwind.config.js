/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--bg-paper-rgb) / <alpha-value>)',
        sheet: 'rgb(var(--bg-sheet-rgb) / <alpha-value>)',
        recessed: 'rgb(var(--bg-recessed-rgb) / <alpha-value>)',
        ink: {
          primary: 'rgb(var(--ink-primary-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--ink-secondary-rgb) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted-rgb) / <alpha-value>)',
        },
        hairline: 'rgb(var(--border-hairline-rgb) / <alpha-value>)',
        blueprint: {
          DEFAULT: 'rgb(var(--accent-blueprint-rgb) / <alpha-value>)',
          hover: 'rgb(var(--accent-blueprint-hover-rgb) / <alpha-value>)',
        },
        signal: 'rgb(var(--accent-signal-rgb) / <alpha-value>)',
        forest: 'rgb(var(--status-available-rgb) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        'studio-sm': '6px',
        'studio-md': '10px',
      },
    },
  },
  plugins: [],
}