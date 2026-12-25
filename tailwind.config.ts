import type { Config } from "tailwindcss";

// All values point at CSS variables defined in src/app/globals.css,
// so the whole design system can be re-themed from one place.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        "surface-solid": "var(--color-surface-solid)",
        brand: {
          DEFAULT: "rgb(var(--color-brand-rgb) / <alpha-value>)",
          hover: "var(--color-brand-hover)",
          soft: "var(--color-brand-soft)",
        },
        ink: "var(--color-ink)",
        body: "var(--color-body)",
        muted: "var(--color-muted)",
        tag: {
          DEFAULT: "var(--color-tag)",
          ink: "var(--color-tag-ink)",
        },
        line: "var(--color-line)",
        letter: "var(--color-letter)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      fontSize: {
        h1: ["var(--fs-h1)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        h2: ["var(--fs-h2)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "card-title": ["var(--fs-card-title)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        lead: ["var(--fs-lead)", { lineHeight: "1.4" }],
        // Named "copy"/"tag-size" so they don't clash with the `body`/`tag` colours
        // (text-body = colour only, text-copy = 18px size only).
        copy: ["var(--fs-body)", { lineHeight: "1.6" }],
        btn: ["var(--fs-btn)", { lineHeight: "1" }],
        "tag-size": ["var(--fs-tag)", { lineHeight: "1.4" }],
      },
      borderRadius: {
        card: "var(--radius-card)",
        btn: "var(--radius-btn)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
      },
      maxWidth: {
        container: "var(--container)",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
