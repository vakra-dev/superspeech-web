/**
 * Shared Tailwind v3 preset for superspeech apps (web + blog).
 *
 * Design tokens mirror the superspeech design system:
 *  - terracotta `accent` scale (brand accent)
 *  - per-mode dot colors (flash / smart / precise)
 *  - Inter (sans) + JetBrains Mono (mono)
 *
 * Semantic colors (bg/surface/text/border) are exposed as CSS-variable
 * references so the `:root` tokens defined in each app's global CSS remain
 * the single source of truth for light/dark theming.
 *
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        accent: {
          50: "#faf0ec",
          100: "#f4dcd3",
          200: "#e7b5a5",
          300: "#d98d76",
          400: "#cf6f54",
          500: "#c5553d",
          600: "#a8442f",
          700: "#853727",
          800: "#622a1e",
          900: "#4a2118",
          950: "#2b110c",
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          soft: "var(--accent-soft)",
        },
        mode: {
          flash: "#C89434",
          smart: "#C5553D",
          precise: "#4E3A5C",
        },
        // Semantic tokens -> CSS vars (defined in app globals :root, light/dark aware)
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-raised": "var(--surface-raised)",
        "surface-sunk": "var(--surface-sunk)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
        "text-faint": "var(--text-faint)",
        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        success: "var(--success)",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-jbmono)",
          "JetBrains Mono",
          "SF Mono",
          "ui-monospace",
          "monospace",
        ],
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
};
