import type { Config } from "tailwindcss";

/** RGB CSS var → tailwind color (supports opacity via `<alpha-value>`) */
const rgb = (cssVar: string) => `rgb(var(${cssVar}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette (raw — use sparingly, prefer semantic tokens below)
        brand: {
          yellow: rgb("--brand-yellow"),
          orange: rgb("--brand-orange"),
        },
        ink: rgb("--ink"),
        jet: rgb("--jet"),
        paper: rgb("--paper"),

        // Semantic tokens — use these in components
        background: rgb("--background"),
        foreground: rgb("--foreground"),
        muted: {
          DEFAULT: rgb("--muted"),
          foreground: rgb("--muted-foreground"),
        },
        accent: {
          DEFAULT: rgb("--accent"),
          foreground: rgb("--accent-foreground"),
        },
        destructive: {
          DEFAULT: rgb("--destructive"),
          foreground: rgb("--destructive-foreground"),
        },
        border: rgb("--border"),
        ring: rgb("--ring"),
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
