import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--bg-canvas)",
        surface: {
          DEFAULT: "var(--bg-surface)",
          card: "var(--bg-surface)",
        },
        elevated: {
          DEFAULT: "var(--bg-elevated)",
          text: "var(--text-elevated)",
        },
        primary: {
          DEFAULT: "var(--text-primary)",
        },
        muted: "var(--text-muted)",
        subtle: "var(--border-subtle)",
        lime: {
          DEFAULT: "var(--accent-lime)",
          hover: "#B6E624",
          soft: "rgba(198, 244, 50, 0.15)",
          dark: "#0D0F0C",
        },
        alert: {
          amber: "var(--alert-amber)",
          crimson: "var(--alert-crimson)",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        "editorial": "0 2px 10px rgba(13, 15, 12, 0.04), 0 10px 30px rgba(13, 15, 12, 0.03)",
        "editorial-dark": "0 10px 40px rgba(0, 0, 0, 0.6)",
        "rescue-glow": "0 0 25px rgba(239, 68, 68, 0.25)",
        "lime-glow": "0 0 25px rgba(198, 244, 50, 0.3)"
      }
    },
  },
  plugins: [],
};
export default config;
