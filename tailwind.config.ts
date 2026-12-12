import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic tokens — CSS variables hold bare "R G B" triplets, so the
        // rgb(... / <alpha-value>) form makes opacity modifiers work
        // (bg-ink/60, border-gold/40 …). See the naming note in globals.css.
        base: "rgb(var(--base) / <alpha-value>)",      // page background (cream)
        ink: "rgb(var(--ink) / <alpha-value>)",        // dark cocoa surfaces
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        cream: "rgb(var(--cream) / <alpha-value>)",    // primary text on cream
        onInk: "rgb(var(--on-ink) / <alpha-value>)",   // text on dark cocoa
        muted: "rgb(var(--muted) / <alpha-value>)",
        gold: {
          DEFAULT: "rgb(var(--gold) / <alpha-value>)",
          soft: "rgb(var(--gold-soft) / <alpha-value>)",
          deep: "rgb(var(--gold-deep) / <alpha-value>)",
        },
        lacquer: "rgb(var(--lacquer) / <alpha-value>)",
        onAccent: "rgb(var(--on-accent) / <alpha-value>)",
      },
      fontFamily: {
        // Display = Oswald (condensed), body = Montserrat. The `serif` slot is
        // kept so every existing `font-serif` heading picks up the new display
        // face without touching each component.
        serif: ["var(--font-display)", "Oswald", "Impact", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid editorial display sizes
        display: ["clamp(2.75rem, 6vw + 1rem, 6rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(2rem, 4vw + 1rem, 3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.015em" }],
      },
      maxWidth: {
        content: "78rem",
      },
      spacing: {
        section: "clamp(5rem, 10vw, 9rem)",
      },
      letterSpacing: {
        label: "0.22em",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
