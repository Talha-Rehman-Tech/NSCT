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
        canvas: "#F7F5EE", // Warm Cream primary background
        obsidian: {
          DEFAULT: "#0D0F0C", // Obsidian Black for containers/heroes/cards
          light: "#141712",
          surface: "#1A1E18",
          border: "#252B22"
        },
        surface: {
          DEFAULT: "#FFFFFF",
          card: "#FFFFFF",
          muted: "#EFECE1",
          border: "#E5E2D9"
        },
        lime: {
          DEFAULT: "#C6F432", // Electric Lime brand accent
          hover: "#B6E624",
          soft: "rgba(198, 244, 50, 0.15)",
          dark: "#3B4E04",
          text: "#0D0F0C"
        },
        telemetry: {
          amber: "#F59E0B", // Shaky / Slow pace
          crimson: "#EF4444", // Critical weakness / AI Rescue block
          green: "#10B981" // Mastered
        }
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
